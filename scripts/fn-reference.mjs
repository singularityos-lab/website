import { spawnSync } from 'node:child_process';
import {
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { sourceReference } from './fn-source-parser.mjs';

const [sdkRoot, workRoot, outRoot, date, ...specs] = process.argv.slice(2);
if (!sdkRoot || !workRoot || !outRoot || !date || specs.length === 0) {
  console.error('usage: fn-reference.mjs <sdk-root> <work-dir> <out-dir> <YYYY-MM-DD> <repo=source-dir=commit>...');
  process.exit(1);
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('The date must use YYYY-MM-DD.');

const sdk = resolve(sdkRoot);
const work = resolve(workRoot);
const output = resolve(outRoot);
const compiler = join(sdk, 'bin', 'foundationc');
const sourceOnly = process.env.FN_REFERENCE_SOURCE === '1';
const versionResult = sourceOnly ? undefined : spawnSync(compiler, ['--version'], { encoding: 'utf8' });
if (versionResult && versionResult.status !== 0) throw new Error(versionResult.stderr || 'Cannot run foundationc.');
const version = versionResult ? versionResult.stdout.trim().replace(/^foundationc\s+/, '') : '';
// Pagination thresholds: a package page that exceeds either limit is split
// into part pages at declaration (###) boundaries, whichever limit is
// reached first. A single declaration larger than the byte threshold stays
// whole in its own part.
const MAX_PART_DECLARATIONS = 250;
const MAX_PART_BYTES = 120000;
// Bytes reserved in every part for frontmatter, provenance and navigation,
// so that a multi-declaration part file stays within MAX_PART_BYTES.
const PART_HEADER_RESERVE = 4096;
mkdirSync(work, { recursive: true });
mkdirSync(output, { recursive: true });

function walk(dir, found = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path, found);
    else if (entry.isFile()) found.push(path);
  }
  return found;
}

function manifestAt(path) {
  const fields = new Map();
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const match = line.match(/^(name|version|source)\s+(.+)$/);
    if (match) fields.set(match[1], match[2].trim());
  }
  if (!fields.has('name') || !fields.has('version')) {
    throw new Error(`Incomplete package manifest: ${path}`);
  }
  return {
    dir: dirname(path),
    name: fields.get('name'),
    version: fields.get('version'),
    source: fields.get('source') ?? 'src',
  };
}

function packagesIn(root) {
  const excluded = new Set(['tests', 'test', 'demos', 'examples', 'native']);
  return walk(root)
    .filter((path) => path.endsWith('/foundation.package'))
    .filter((path) => !relative(root, dirname(path)).split(sep).some((part) => excluded.has(part)))
    .map(manifestAt)
    .sort((a, b) => a.name.localeCompare(b.name));
}

function slugOf(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function sourceFiles(pkg) {
  const sourceDir = join(pkg.dir, pkg.source);
  if (!statSync(sourceDir).isDirectory()) throw new Error(`Missing source directory: ${sourceDir}`);
  return walk(sourceDir).filter((path) => path.endsWith('.fn'));
}

function transform(raw) {
  const lines = raw.split('\n');
  const packageLine = lines.findIndex((line) => line.startsWith('## Package `'));
  if (packageLine < 0) throw new Error('The SDK reference has no package section.');
  return lines
    .slice(packageLine + 1)
    .map((line) => {
      if (line === '/') return '';
      if (line.startsWith('/ ')) return line.slice(2);
      const heading = line.match(/^(#{3,6})\s+(.*)$/);
      if (heading) return `${heading[1].slice(1)} ${heading[2]}`;
      return line;
    })
    .join('\n')
    .trim();
}

function compatibilityNote(repo, body = '', packageName = '') {
  if (repo === 'sit' && packageName === 'sit.peas') {
    return 'The sit.peas package is a current Foundation binding of libpeas-2 for plugins and .plugin metadata. Vala and libsingularity belong to the previous stack; new apps use Foundation, SIT and libsinty.';
  }
  if (repo !== 'libsinty') return '';
  if (body && !/\b(?:Vala|libsingularity|libpeas)\b/i.test(body)) return '';
  return 'In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.';
}

function normalizeBody(repo, body) {
  if (repo !== 'libsinty') return body;
  let inFence = false;
  return body.split('\n').map((line) => {
    if (line.startsWith('```')) {
      inFence = !inFence;
      return line;
    }
    return inFence ? line : line.replaceAll('org.example.App', 'org.example.app');
  }).join('\n');
}

function provenance(repo, commit, mode) {
  const short = commit.slice(0, 7);
  const method = mode === 'source'
    ? `parsed directly from the .fn sources on ${date}`
    : mode === 'mixed'
      ? `generated on ${date} with Foundation SDK ${version} and the direct source parser for packages the compiler could not process`
      : `parsed with Foundation SDK ${version} on ${date}`;
  return `Generated from the public .fn sources of [${repo}](https://github.com/singularityos-lab/${repo}/tree/${commit}) at commit [\`${short}\`](https://github.com/singularityos-lab/${repo}/commit/${commit}), ${method}. Only exported declarations and their attached // and /// documentation comments are included.`;
}

function byteSize(lines) {
  return Buffer.byteLength(lines.join('\n'), 'utf8');
}

// Split a rendered package body into declaration chunks. A chunk is one
// declaration heading (### `Name`) with its entire content, so a declaration
// is never broken across parts. Headings shallower than the declaration
// level (## Types, ## Functions, ...) are chain headings that open a new
// section; each chunk records the chain headings active when it starts, so a
// part that begins mid-section can repeat them. Lines inside code fences are
// never treated as headings.
function declarationChunks(body) {
  const lines = body.split('\n');
  const headingLevel = (line) => {
    const match = line.match(/^(#{1,6})\s+/);
    return match ? match[1].length : 0;
  };
  let declLevel = 0;
  let inFence = false;
  for (const line of lines) {
    if (line.startsWith('```')) { inFence = !inFence; continue; }
    if (inFence) continue;
    const match = line.match(/^(#{3,6})\s+`/);
    if (match && (!declLevel || match[1].length < declLevel)) declLevel = match[1].length;
  }
  if (!declLevel) return [];
  const chunks = [];
  let chain = [];
  let prefixStart = 0;
  let current = null;
  inFence = false;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (line.startsWith('```')) {
      inFence = !inFence;
      if (current) current.body.push(line);
      continue;
    }
    const level = inFence ? 0 : headingLevel(line);
    if (level === declLevel && line.match(/^#{1,6}\s+`/)) {
      const prefix = current === null ? lines.slice(prefixStart, index) : [];
      current = { prefix, body: [line], chain: chain.map((entry) => entry.line) };
      chunks.push(current);
      continue;
    }
    if (level > 0 && level <= declLevel) {
      chain = chain.filter((entry) => entry.level < level);
      chain.push({ level, line });
      if (current) { current = null; prefixStart = index; }
      continue;
    }
    if (current) current.body.push(line);
  }
  if (current === null && chunks.length > 0 && prefixStart < lines.length) {
    chunks[chunks.length - 1].body.push(...lines.slice(prefixStart));
  }
  return chunks;
}

// Group declaration chunks into parts under the declaration and byte
// thresholds, whichever is reached first. A chunk that alone exceeds the
// byte threshold starts its own part and stays whole. Parts after the first
// repeat the active chain headings when they begin mid-section; `repeated`
// records how many leading lines of the part are such repetitions.
function paginateChunks(chunks, maxDeclarations, maxBodyBytes) {
  const repeatedHead = (chunk) => chunk.chain.flatMap((line) => [line, '']);
  const parts = [];
  let lines = [];
  let declarations = 0;
  let repeated = 0;
  const closePart = () => {
    if (lines.length === 0) return;
    parts.push({ lines, declarations, repeated });
    lines = [];
    declarations = 0;
    repeated = 0;
  };
  for (const chunk of chunks) {
    if (lines.length > 0) {
      const projected = byteSize(lines) + 1 + byteSize([...chunk.prefix, ...chunk.body]);
      if (declarations >= maxDeclarations || projected > maxBodyBytes) closePart();
    }
    let head;
    if (lines.length > 0) {
      head = chunk.prefix;
    } else if (parts.length === 0 || chunk.prefix.length > 0) {
      head = chunk.prefix;
      repeated = 0;
    } else {
      head = repeatedHead(chunk);
      repeated = head.length;
    }
    lines.push(...head, ...chunk.body);
    declarations += 1;
  }
  closePart();
  return parts;
}

for (const spec of specs) {
  const match = spec.match(/^([a-z0-9-]+)=(.+)=([0-9a-f]{7,40})$/);
  if (!match) throw new Error(`Invalid source specification: ${spec}`);
  const [, repo, sourceArg, commit] = match;
  const sourceRoot = resolve(sourceArg);
  const packages = packagesIn(sourceRoot);
  if (packages.length === 0) throw new Error(`No Foundation packages found in ${sourceRoot}`);
  const packageSlugs = new Set(packages.map((pkg) => slugOf(pkg.name)));

  const staging = join(work, `${repo}-staging`);
  const rawDir = join(work, `${repo}-raw`);
  rmSync(staging, { recursive: true, force: true });
  rmSync(rawDir, { recursive: true, force: true });
  mkdirSync(staging, { recursive: true });
  mkdirSync(rawDir, { recursive: true });

  const pages = [];
  const slugs = new Set();
  const warningLines = [];
  for (const pkg of packages) {
    const slug = slugOf(pkg.name);
    if (!slug || slugs.has(slug)) throw new Error(`Duplicate package slug: ${slug}`);

    const rawPath = join(rawDir, `${slug}.md`);
    const result = sourceOnly ? undefined : spawnSync(compiler, ['documentation', pkg.dir, '-o', rawPath], {
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
    });

    let body;
    let declarations;
    let files;
    let mode;
    if (result?.status === 0) {
      body = transform(readFileSync(rawPath, 'utf8'));
      declarations = (body.match(/^###\s+`/gm) ?? []).length;
      files = sourceFiles(pkg).length;
      mode = 'sdk';
    } else {
      const fallback = await sourceReference(pkg);
      body = fallback.body;
      declarations = fallback.declarations;
      files = fallback.files;
      mode = 'source';
      if (!sourceOnly) {
        const detail = (result?.stderr || result?.stdout || String(result?.error || '')).trim().split('\n')[0];
        warningLines.push(`${pkg.name}: SDK documentation unavailable; direct source parser used. ${detail}`);
      }
      for (const warning of fallback.warnings) warningLines.push(`${pkg.name}: ${warning}`);
    }

    body = normalizeBody(repo, body);

    if (declarations === 0) {
      warningLines.push(`${pkg.name}: no public declarations; package omitted`);
      console.log(`${repo}: ${pkg.name} omitted (no public declarations)`);
      continue;
    }
    slugs.add(slug);

    if (body.includes(sourceRoot) || body.includes(work) || warningLines.some((line) => line.includes(sourceRoot) || line.includes(work))) {
      throw new Error(`Local path leaked into the reference of ${pkg.name}`);
    }
    const relDir = relative(sourceRoot, pkg.dir).split(sep).join('/');
    const sourceUrl = `https://github.com/singularityos-lab/${repo}/tree/${commit}/${relDir}`;
    const compat = compatibilityNote(repo, body, pkg.name);
    const sdkNote = mode === 'source' && !sourceOnly
      ? 'This page uses the direct source parser because Foundation SDK documentation could not process this package.'
      : '';
    const description = `Public Foundation API of ${pkg.name}, generated from the .fn sources.`;
    const pageLines = ({ title, pageDescription, order, extra = [], bodyLines = [] }) => ([
      '---',
      `title: ${title}`,
      `description: ${pageDescription}`,
      'sidebar:',
      `  order: ${order}`,
      '---',
      '',
      provenance(repo, commit, mode),
      '',
      ...(compat ? [compat, ''] : []),
      ...(sdkNote ? [sdkNote, ''] : []),
      `[Browse the package sources](${sourceUrl}).`,
      '',
      ...extra,
      ...bodyLines,
      '',
    ]);
    const baseOrder = pages.length + 1;
    const singlePage = pageLines({ title: pkg.name, pageDescription: description, order: baseOrder, bodyLines: [body] }).join('\n');
    const chunks = declarationChunks(body);
    if (chunks.length !== declarations) {
      throw new Error(`Declaration count mismatch for ${pkg.name}: ${declarations} counted, ${chunks.length} chunked`);
    }
    if (declarations <= MAX_PART_DECLARATIONS && Buffer.byteLength(singlePage, 'utf8') <= MAX_PART_BYTES) {
      if (singlePage.includes(sourceRoot) || singlePage.includes(work)) {
        throw new Error(`Local path leaked into the reference of ${pkg.name}`);
      }
      writeFileSync(join(staging, `${slug}.md`), singlePage);
      pages.push({ pkg, slug, declarations, files, sourceUrl, mode });
      console.log(`${repo}: ${pkg.name} (${declarations} declarations, ${files} files, ${mode})`);
      continue;
    }
    // The page exceeds the thresholds: the package route becomes an overview
    // and the body moves into part pages split at declaration boundaries.
    // The body budget reserves the part header plus the newline joining it.
    const parts = paginateChunks(chunks, MAX_PART_DECLARATIONS, MAX_PART_BYTES - PART_HEADER_RESERVE - 1);
    const rebuilt = parts.flatMap((part) => part.lines.slice(part.repeated));
    if (rebuilt.join('\n') !== body) throw new Error(`Pagination integrity check failed for ${pkg.name}`);
    const total = parts.length;
    const partSlug = (index) => `${slug}-part-${String(index).padStart(2, '0')}`;
    const partUrl = (index) => `/developer/reference/${repo}/${partSlug(index)}/`;
    const overviewUrl = `/developer/reference/${repo}/${slug}/`;
    for (let index = 1; index <= total; index++) {
      if (packageSlugs.has(partSlug(index))) throw new Error(`Part page slug collides with a package: ${partSlug(index)}`);
    }
    const overview = pageLines({
      title: pkg.name,
      pageDescription: description,
      order: baseOrder,
      extra: [
        `This package reference is split into ${total} parts. It contains ${declarations} exported declarations from ${files} source files.`,
        '',
        '| Part | Declarations |',
        '| --- | --- |',
        ...parts.map((part, index) => `| [Part ${index + 1}](${partUrl(index + 1)}) | ${part.declarations} |`),
      ],
    }).join('\n');
    if (overview.includes(sourceRoot) || overview.includes(work)) {
      throw new Error(`Local path leaked into the overview of ${pkg.name}`);
    }
    writeFileSync(join(staging, `${slug}.md`), overview);
    let largestPart = 0;
    parts.forEach((part, index) => {
      const number = index + 1;
      const meta = {
        title: `${pkg.name} part ${number} of ${total}`,
        pageDescription: `Public Foundation API of ${pkg.name}, part ${number} of ${total}, generated from the .fn sources.`,
        order: baseOrder + number / (total + 1),
        extra: [
          `Part ${number} of ${total} of the ${pkg.name} reference (${part.declarations} declarations).`,
          '',
          `- [Package overview](${overviewUrl})`,
          ...(number > 1 ? [`- [Previous part](${partUrl(number - 1)})`] : []),
          ...(number < total ? [`- [Next part](${partUrl(number + 1)})`] : []),
          '',
        ],
      };
      const header = pageLines(meta).join('\n');
      if (Buffer.byteLength(header, 'utf8') > PART_HEADER_RESERVE) {
        throw new Error(`Part header of ${pkg.name} part ${number} exceeds the ${PART_HEADER_RESERVE} byte reserve`);
      }
      const text = pageLines({ ...meta, bodyLines: part.lines }).join('\n');
      if (text.includes(sourceRoot) || text.includes(work)) {
        throw new Error(`Local path leaked into ${pkg.name} part ${number}`);
      }
      const partBytes = Buffer.byteLength(text, 'utf8');
      if (partBytes > MAX_PART_BYTES && part.declarations > 1) {
        throw new Error(`${pkg.name} part ${number} has ${partBytes} bytes across ${part.declarations} declarations`);
      }
      largestPart = Math.max(largestPart, partBytes);
      writeFileSync(join(staging, `${partSlug(number)}.md`), text);
    });
    pages.push({ pkg, slug, declarations, files, sourceUrl, mode });
    console.log(`${repo}: ${pkg.name} (${declarations} declarations, ${files} files, ${mode}, split into ${total} parts, largest part ${largestPart} bytes)`);
  }

  if (pages.length === 0) throw new Error(`No public Foundation packages found in ${sourceRoot}`);

  const modes = new Set(pages.map((page) => page.mode));
  const indexMode = modes.size > 1 ? 'mixed' : pages[0].mode;
  const label = repo === 'sit' ? 'SIT' : repo;
  const indexCompat = repo === 'sit' && pages.some((page) => page.pkg.name === 'sit.peas')
    ? compatibilityNote(repo, '', 'sit.peas')
    : compatibilityNote(repo);
  const index = [
    '---',
    `title: ${label} reference`,
    `description: Public Foundation API of ${label}, generated from the .fn sources.`,
    'sidebar:',
    '  order: 0',
    '  label: Overview',
    '---',
    '',
    provenance(repo, commit, indexMode),
    '',
    ...(indexCompat ? [indexCompat, ''] : []),
    'The table lists the packages present in this source snapshot. For released packages and platforms, see [Foundation reference](/developer/develop/foundation-reference/).',
    '',
    '| Package | Exported declarations | Source files |',
    '| --- | --- | --- |',
    ...pages.map(({ pkg, slug, declarations, files }) => (
      `| [\`${pkg.name}\`](./${slug}/) | ${declarations} | ${files} |`
    )),
    '',
  ];
  writeFileSync(join(staging, 'index.md'), index.join('\n'));
  writeFileSync(join(work, `${repo}-warnings.log`), `${warningLines.join('\n')}\n`);

  const destination = join(output, repo);
  rmSync(destination, { recursive: true, force: true });
  mkdirSync(dirname(destination), { recursive: true });
  renameSync(staging, destination);
  rmSync(rawDir, { recursive: true, force: true });
  console.log(`${repo}: ${pages.length} packages written to ${destination}; ${warningLines.length} warnings`);
}
