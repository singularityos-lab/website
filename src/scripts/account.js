const answerLimit = 15000;
const base = (import.meta.env.PUBLIC_DEVELOPER_API ?? '').replace(/\/$/, '');
const storeKey = 'sinty-developer-session';
const secretKey = 'sinty-developer-binding';
const organizationKey = 'sinty-developer-organization';

export class Unreachable extends Error {}

export function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs ?? {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
    else if (key === 'class') node.className = value;
    else if (value === true) node.setAttribute(key, '');
    else node.setAttribute(key, String(value));
  }
  for (const child of children.flat(Infinity)) {
    if (child === undefined || child === null || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

export const configured = () => base !== '';

export function session() {
  try {
    return JSON.parse(sessionStorage.getItem(storeKey) ?? 'null');
  } catch {
    return null;
  }
}

function keep(value) {
  if (value) sessionStorage.setItem(storeKey, JSON.stringify(value));
  else sessionStorage.removeItem(storeKey);
}

export async function api(method, path, body, options = {}) {
  const headers = {};
  const current = session();
  if (current?.token) headers.Authorization = `Bearer ${current.token}`;
  let payload;
  if (body !== undefined) {
    if (options.text) {
      headers['Content-Type'] = 'text/plain';
      payload = body;
    } else {
      headers['Content-Type'] = 'application/json';
      payload = JSON.stringify(body);
    }
  }
  let response;
  let raw;
  const limit = options.text ? undefined : AbortSignal.timeout(answerLimit);
  try {
    response = await fetch(base + path, { method, headers, body: payload, signal: limit });
    raw = await response.text();
  } catch {
    if (limit?.aborted) throw new Unreachable(`The developer service at ${base} did not answer in ${answerLimit / 1000} seconds.`);
    throw new Unreachable(`The developer service at ${base} cannot be reached.`);
  }
  let data = null;
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = { message: raw };
    }
  }
  if (response.status === 401 && current) keep(null);
  return { ok: response.ok, status: response.status, data: data ?? {} };
}

export function problem(result) {
  const data = result.data ?? {};
  const message = typeof data.error === 'object' ? data.error?.message : data.message;
  return message || `The service answered ${result.status}.`;
}

export function lastOrganization() {
  try {
    return localStorage.getItem(organizationKey) ?? '';
  } catch {
    return '';
  }
}

// The organization of the session in use, once it is known.
let current = '';

const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');

// The page keeps a secret and sends its digest, so a sign-in code is worth
// nothing in another page.
export async function signIn({ organization = current || lastOrganization(), level, link, again, remember = true } = {}) {
  const secret = hex(crypto.getRandomValues(new Uint8Array(24)));
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret));
  const query = new URLSearchParams({ return: location.href.split('#')[0], organization, binding: hex(digest) });
  if (level) query.set('level', String(level));
  if (link) query.set('link', link);
  if (link || again) query.set('again', 'yes');
  const checked = await api('GET', `/v1/auth/check?${new URLSearchParams({ organization })}`);
  if (!checked.ok) throw new Error(problem(checked));
  sessionStorage.setItem(secretKey, secret);
  if (!link && remember) {
    try {
      localStorage.setItem(organizationKey, organization);
    } catch {}
  }
  location.assign(`${base}/v1/auth/login?${query}`);
}

export function organizationForm(title, submitLabel, options = {}) {
  return form(title, [
    field('Organization address', h('input', { name: 'organization', required: true, autocomplete: 'url', autocapitalize: 'none', spellcheck: 'false',
      placeholder: 'id.example.com', value: options.link ? '' : lastOrganization() }),
      'The address of the Sinty account you use at work or for your own projects. On a Sinty computer it is in Settings, Accounts.'),
  ], submitLabel, (data) => signIn({ ...options, organization: data.get('organization').trim() }));
}

async function signInPanel(failed) {
  const options = await api('GET', '/v1/auth/options');
  const personal = options.ok ? options.data.personal : '';
  const open = !options.ok || options.data.enrollment !== false;
  const panel = h('div', { class: 'acct-split' }, organizationForm('With your organization', 'Continue'));
  if (personal) {
    panel.append(h('div', { class: 'acct-form' },
      h('h3', {}, 'With a personal account'),
      h('p', { class: 'acct-hint' }, `For people who publish on their own. The account is kept at ${personal.replace(/^https?:\/\//, '')}${open ? ', and you can create one there' : ''}.`),
      h('div', { class: 'acct-actions' }, button('Continue', () => signIn({ organization: personal, remember: false })))));
  }
  return [
    ...(failed ? [notice('error', 'Sign-in failed', failed)] : []),
    h('section', { class: 'acct-section' },
      h('h2', {}, open ? 'Sign in or join' : 'Sign in'),
      ...(open ? [] : [notice('info', 'Not taking new members yet', 'The developer program is closed to new members for now. If you are already a member, sign in as usual.')]),
      h('p', { class: 'acct-empty' }, `You sign in with the Sinty account you already have.${open ? ' The first time, this also creates your developer account.' : ''}`),
      panel,
      h('p', { class: 'acct-hint' },
        'Your organization has no Sinty account server yet? ', h('a', { href: '/developer/distribute/organizations/' }, 'Set one up'),
        '. You lost access to an account? ', h('a', { href: '/developer/distribute/organizations/#get-back-in' }, 'Get back in'), '.')),
  ];
}

export async function signOut() {
  if (session()) await api('POST', '/v1/auth/logout').catch(() => {});
  keep(null);
  location.reload();
}

async function finishSignIn() {
  const fragment = new URLSearchParams(location.hash.slice(1));
  const code = fragment.get('code');
  const refused = fragment.get('error');
  if (!code && !refused) return null;
  history.replaceState(null, '', location.pathname + location.search);
  if (refused) return `Sign-in did not finish: ${refused}.`;
  const binding = sessionStorage.getItem(secretKey) ?? '';
  sessionStorage.removeItem(secretKey);
  let result = await api('POST', '/v1/auth/session', { code, binding });
  for (let i = 0; result.status === 202 && i < 60; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    result = await api('POST', '/v1/auth/session', { code, binding });
  }
  if (result.status === 202) return 'Your organization did not answer in time.';
  if (!result.ok) return `Sign-in did not finish: ${problem(result)}`;
  keep(result.data);
  return null;
}

export function notice(kind, title, text, ...actions) {
  return h('div', { class: `acct-notice acct-${kind}`, role: kind === 'error' ? 'alert' : 'status' },
    h('h2', {}, title),
    text ? h('p', {}, text) : null,
    actions.length ? h('div', { class: 'acct-actions' }, actions) : null);
}

export function button(label, onclick, solid = false) {
  return h('button', { type: 'button', class: solid ? 'btn btn-solid' : 'btn', onclick }, label);
}

export function stepUp(result, root) {
  if (result.status === 403 && result.data?.error === 'step_up_required') {
    const level = result.data.level ?? 3;
    root.querySelectorAll('.acct-again').forEach((node) => node.remove());
    const again = level > 2
      ? notice('warn', 'Confirm on a Sinty device', 'This action needs a recent sign-in confirmed on one of your Sinty devices.',
        button('Sign in again', () => signIn({ level, again: true }), true))
      : notice('warn', 'Sign in again first', 'This changes how your account opens, so it needs a sign-in from the last minutes. You come back to this page.',
        button('Sign in again', () => signIn({ level, again: true }), true));
    again.classList.add('acct-again');
    root.prepend(again);
    again.scrollIntoView({ block: 'nearest' });
    return true;
  }
  return false;
}

export function report(root, result, done) {
  root.querySelectorAll('.acct-result').forEach((node) => node.remove());
  if (!result.ok && stepUp(result, root)) return;
  const node = result.ok
    ? h('p', { class: 'acct-result acct-ok', role: 'status' }, done)
    : h('p', { class: 'acct-result acct-fail', role: 'alert' }, problem(result));
  root.prepend(node);
}

export function field(label, input, hint) {
  const id = input.id || `f-${Math.random().toString(36).slice(2, 9)}`;
  input.id = id;
  return h('div', { class: 'acct-field' },
    h('label', { for: id }, label),
    input,
    hint ? h('p', { class: 'acct-hint' }, hint) : null);
}

export function form(title, fields, submitLabel, onsubmit) {
  const node = h('form', { class: 'acct-form' },
    title ? h('h3', {}, title) : null,
    fields,
    h('div', { class: 'acct-actions' }, h('button', { type: 'submit', class: 'btn btn-solid' }, submitLabel)));
  node.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = node.querySelector('button[type=submit]');
    submit.disabled = true;
    try {
      await onsubmit(new FormData(node), node);
    } catch (error) {
      node.prepend(h('p', { class: 'acct-result acct-fail', role: 'alert' }, error.message));
    } finally {
      submit.disabled = false;
    }
  });
  return node;
}

export function table(headings, rows, empty) {
  if (!rows.length) return h('p', { class: 'acct-empty' }, empty);
  return h('div', { class: 'acct-table-wrap' },
    h('table', { class: 'acct-table' },
      h('thead', {}, h('tr', {}, headings.map((heading) => h('th', { scope: 'col' }, heading)))),
      h('tbody', {}, rows.map((row) => h('tr', {}, row.map((cell, i) => h('td', { 'data-label': headings[i] || undefined }, cell)))))));
}

export const when = (seconds) =>
  seconds ? new Date(Number(seconds) * 1000).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '';

export const list = (data, name) => (Array.isArray(data) ? data : Array.isArray(data?.[name]) ? data[name] : []);

export function param(name) {
  return new URLSearchParams(location.search).get(name) ?? '';
}

export async function teamsOf() {
  const result = await api('GET', '/v1/teams');
  return result.ok ? list(result.data, 'teams') : [];
}

export function teamPicker(teams, chosen, onchange) {
  const select = h('select', { name: 'team', onchange: (event) => onchange(event.target.value) },
    teams.map((team) => h('option', { value: team.id, selected: team.id === chosen }, `${team.name || team.id} (${team.role})`)));
  const node = field('Team', select);
  node.classList.add('acct-picker');
  return node;
}

export async function start(root, render, options = {}) {
  root.replaceChildren(h('p', { class: 'acct-empty', role: 'status' }, 'Loading'));
  if (!configured()) {
    root.replaceChildren(notice('info', 'The developer account is not open yet',
      'You cannot sign up yet. The documentation already describes how signing, review and publishing will work.',
      h('a', { class: 'btn', href: '/developer/distribute/how-apps-reach-users/' }, 'How apps reach users')));
    return;
  }
  try {
    const health = await api('GET', '/v1/health');
    if (!health.ok) throw new Unreachable(`The developer service answered ${health.status}.`);
    const failed = await finishSignIn();
    if (options.public) {
      root.replaceChildren();
      await render(root, null);
      return;
    }
    if (!session()) {
      root.replaceChildren(...await signInPanel(failed));
      return;
    }
    const me = await api('GET', '/v1/me');
    if (!me.ok) {
      root.replaceChildren(...await signInPanel(problem(me)));
      return;
    }
    current = me.data.organization;
    root.replaceChildren(...(failed ? [notice('error', 'Sign-in failed', failed)] : []), identity(me.data), ...warnings(me.data));
    if (options.enrolled && !me.data.enrolled) {
      root.append(notice('info', 'Join the developer program first',
        'Accept the agreements and set your public name in Membership.',
        h('a', { class: 'btn btn-solid', href: '/developer/account/membership/' }, 'Membership')));
      return;
    }
    const content = h('div', { class: 'acct-content' });
    root.append(content);
    await render(content, me.data);
  } catch (error) {
    if (!(error instanceof Unreachable)) throw error;
    root.replaceChildren(notice('error', 'The developer service is unreachable', error.message,
      button('Try again', () => start(root, render, options)),
      h('a', { class: 'btn', href: '/developer/support/status/' }, 'System status')));
  }
}

function identity(me) {
  const name = me.profile?.name || 'New developer';
  const level = me.strong ? 'confirmed on a Sinty device' : 'signed in';
  return h('div', { class: 'acct-who' },
    h('p', {}, h('strong', {}, name), `, ${me.label}, ${level}`),
    button('Sign out', () => signOut()));
}

export const day = (seconds) => new Date(Number(seconds) * 1000).toLocaleDateString('en-GB', { dateStyle: 'long' });

// What somebody has to see on every page: it can be stopped only in time.
function warnings(me) {
  const out = [];
  const act = (method, path) => async () => {
    const done = await api(method, path);
    if (done.ok) location.reload();
    else out[0]?.parentElement?.prepend(notice('error', 'Not done', problem(done)));
  };
  for (const r of me.recoveries ?? []) {
    out.push(r.side === 'owner'
      ? notice('warn', 'Somebody is recovering this account', `${r.label} will open it on ${day(r.effective)}. If that is not you, refuse it now.`,
        button('Refuse', act('DELETE', `/v1/me/recoveries/${r.id}`), true))
      : notice('info', 'Your account is on its way back', `This sign-in opens it on ${when(r.effective)}. The owners were told by mail and can refuse until then.`,
        button('Give up', act('DELETE', `/v1/me/recoveries/${r.id}`))));
  }
  for (const s of me.signins ?? []) {
    if (Number(s.ends)) out.push(notice('warn', 'A sign-in is being removed', `${s.label} stops opening this account on ${day(s.ends)}.`,
      button('Keep it', act('POST', `/v1/me/signins/${s.id}/keep`), true)));
  }
  for (const t of me.transfers ?? []) {
    if (t.state !== 'accepted') continue;
    const what = t.app || `the team ${t.team_name || t.team}`;
    out.push(notice('warn', t.side === 'giving' ? `You are giving away ${what}` : `You are receiving ${what}`,
      `${t.name || t.target} at ${t.organization} takes over ${t.reviewed ? 'on' : 'after our review, not before'} ${day(t.effective)}.`,
      button('Cancel the transfer', act('DELETE', `/v1/transfers/${t.code}`))));
  }
  return out;
}
