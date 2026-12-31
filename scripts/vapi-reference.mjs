import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, rmSync } from 'node:fs';
import { join, basename } from 'node:path';

const [vapiPath, sourceDir, outDir, library, commit] = process.argv.slice(2);
if (!vapiPath || !outDir || !library) {
  console.error('usage: vapi-reference.mjs <file.vapi> <source-dir|-> <out-dir> <library> [commit]');
  process.exit(1);
}

const typeKeyword = /^(?:public\s+)?(?:abstract\s+|sealed\s+|compact\s+)*(class|interface|struct|enum|errordomain)\s+([A-Za-z_][A-Za-z0-9_]*)/;

function walk(dir, found = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, found);
    else if (name.endsWith('.vala')) found.push(path);
  }
  return found;
}

function firstSentence(text) {
  const clean = text.replace(/\s+/g, ' ').trim();
  const end = clean.search(/\.(\s|$)/);
  return end < 0 ? clean : clean.slice(0, end + 1);
}

function summaries(dir) {
  const seen = new Map();
  if (!dir || dir === '-') return seen;
  for (const file of walk(dir)) {
    const lines = readFileSync(file, 'utf8').split('\n');
    let pending = null;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith('/**')) {
        let body = line;
        while (!body.includes('*/') && i + 1 < lines.length) body += '\n' + lines[++i].trim();
        pending = body.replace(/^\/\*\*/, '').replace(/\*\/$/, '').split('\n').map((l) => l.replace(/^\*\s?/, '')).join(' ');
        continue;
      }
      if (!line || line.startsWith('[')) continue;
      const match = line.match(typeKeyword);
      if (match && line.startsWith('public') && pending) {
        const name = match[2];
        seen.set(name, seen.has(name) ? null : firstSentence(pending));
      }
      pending = null;
    }
  }
  return seen;
}

function parse(text) {
  const root = { name: '', types: [], members: [], children: new Map() };
  const stack = [{ kind: 'namespace', node: root, path: [] }];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('/*') || line.startsWith('[')) continue;
    const top = stack[stack.length - 1];
    if (line === '}') {
      stack.pop();
      continue;
    }
    const ns = line.match(/^namespace\s+([A-Za-z0-9_.]+)\s*\{$/);
    if (ns) {
      let node = top.node;
      const path = [...top.path];
      for (const part of ns[1].split('.')) {
        path.push(part);
        if (!node.children.has(part)) node.children.set(part, { name: path.join('.'), types: [], members: [], children: new Map() });
        node = node.children.get(part);
      }
      stack.push({ kind: 'namespace', node, path });
      continue;
    }
    const type = line.match(typeKeyword);
    if (type && line.endsWith('{')) {
      const owner = top.kind === 'namespace' ? top.node : top.type;
      const entry = {
        kind: type[1],
        name: type[2],
        full: [...top.path, ...(top.kind === 'type' ? [top.type.name] : []), type[2]].join('.'),
        declaration: line.slice(0, -1).trim(),
        members: [],
        nested: [],
      };
      if (top.kind === 'namespace') owner.types.push(entry);
      else owner.nested.push(entry);
      stack.push({ kind: 'type', type: entry, path: top.path });
      continue;
    }
    if (line.endsWith('{')) {
      stack.push({ kind: 'other', node: top.node, type: top.type, path: top.path });
      continue;
    }
    if (top.kind === 'type') top.type.members.push(line);
    else if (top.kind === 'namespace') top.node.members.push(line);
  }
  return root;
}

function classify(type, member) {
  const line = member.replace(/^protected\s+/, 'public ');
  if (type.kind === 'enum' || type.kind === 'errordomain') {
    if (/^[A-Z0-9_]+[,;]?$/.test(line)) return 'Values';
  }
  if (/\bsignal\b/.test(line)) return 'Signals';
  if (/\{\s*(owned\s+)?(get|set)/.test(line)) return 'Properties';
  if (/^public\s+const\b/.test(line)) return 'Constants';
  if (/^public\s+delegate\b/.test(line)) return 'Delegates';
  const ctor = new RegExp(`^public\\s+${type.name}(\\.[a-z_0-9]+)?\\s*\\(`);
  if (ctor.test(line)) return 'Constructors';
  if (/^public\s+(class|struct)\b/.test(line)) return 'Methods';
  if (/\(/.test(line)) return 'Methods';
  if (/^public\b/.test(line)) return 'Fields';
  return 'Members';
}

const order = ['Values', 'Constructors', 'Properties', 'Signals', 'Methods', 'Fields', 'Constants', 'Delegates', 'Members'];

function slugOf(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function renderType(type, notes, depth) {
  const out = [];
  out.push(`${'#'.repeat(depth)} ${type.name}`, '');
  out.push('```vala', type.declaration, '```', '');
  const note = notes.get(type.name);
  if (note) out.push(note, '');
  const groups = new Map();
  for (const line of type.members) {
    const group = classify(type, line);
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(group === 'Values' ? line.replace(/[,;]$/, '') : line);
  }
  for (const group of order) {
    if (!groups.has(group)) continue;
    out.push(`**${group}**`, '', '```vala', ...groups.get(group), '```', '');
  }
  for (const nested of type.nested) out.push(...renderType(nested, notes, Math.min(depth + 1, 6)));
  return out;
}

function count(node) {
  let total = node.types.length;
  for (const child of node.children.values()) total += count(child);
  return total;
}

function renderNamespace(node, notes, depth) {
  const out = [];
  if (depth > 2) out.push(`${'#'.repeat(depth - 1)} ${node.name}`, '');
  const functions = node.members.filter((l) => !/^public\s+delegate\b/.test(l));
  const delegates = node.members.filter((l) => /^public\s+delegate\b/.test(l));
  if (functions.length) out.push(`${'#'.repeat(Math.min(depth, 6))} Functions and constants`, '', '```vala', ...functions, '```', '');
  if (delegates.length) out.push(`${'#'.repeat(Math.min(depth, 6))} Delegates`, '', '```vala', ...delegates, '```', '');
  const sorted = [...node.types].sort((a, b) => a.name.localeCompare(b.name));
  for (const type of sorted) out.push(...renderType(type, notes, Math.min(depth, 6)));
  for (const child of [...node.children.values()].sort((a, b) => a.name.localeCompare(b.name))) {
    out.push(...renderNamespace(child, notes, depth + 1));
  }
  return out;
}

const notes = summaries(sourceDir);
const tree = parse(readFileSync(vapiPath, 'utf8'));
const top = tree.children.size === 1 ? [...tree.children.values()][0] : tree;
const vapiName = basename(vapiPath);
const source = commit ? ` at commit \`${commit}\`` : '';
const generated = `Generated from \`${vapiName}\`${source}. Every public type and member is listed with its Vala signature; descriptions come from the documentation comments of the sources where they exist.`;

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const pages = [];
const rootTypes = { ...top, children: new Map(), name: top.name };
if (rootTypes.types.length || rootTypes.members.length) pages.push({ title: top.name, node: rootTypes });
for (const child of [...top.children.values()].sort((a, b) => a.name.localeCompare(b.name))) pages.push({ title: child.name, node: child });

pages.forEach((page, index) => {
  const slug = slugOf(page.title);
  const types = count(page.node);
  const body = [
    '---',
    `title: ${page.title}`,
    `description: Reference of the ${page.title} namespace of ${library}, ${types} public types.`,
    'sidebar:',
    `  order: ${index + 1}`,
    '---',
    '',
    generated,
    '',
    ...renderNamespace(page.node, notes, 2),
  ];
  writeFileSync(join(outDir, `${slug}.md`), body.join('\n'));
  page.slug = slug;
  page.types = types;
});

const overview = [
  '---',
  `title: ${library} reference`,
  `description: Every public type of ${library}, by namespace, generated from ${vapiName}.`,
  'sidebar:',
  '  order: 0',
  '  label: Overview',
  '---',
  '',
  generated,
  '',
  '| Namespace | Public types |',
  '| --- | --- |',
  ...pages.map((page) => `| [${page.title}](./${page.slug}/) | ${page.types} |`),
  '',
];
writeFileSync(join(outDir, 'index.md'), overview.join('\n'));
console.log(`${pages.length} pages, ${pages.reduce((s, p) => s + p.types, 0)} types`);
