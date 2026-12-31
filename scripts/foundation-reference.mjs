import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const [sdkDocs, catalogPath, outFile, version, date] = process.argv.slice(2);
if (!sdkDocs || !catalogPath || !outFile || !version || !date) {
  console.error('usage: foundation-reference.mjs <sdk-docs-dir> <catalog-index.json> <out.md> <sdk-version> <date>');
  process.exit(1);
}

const docsBase = `https://github.com/mirkobrombin/foundation-lang/blob/v${version}/docs`;

function lead(text) {
  const lines = text.split('\n');
  let inCode = false;
  const paragraph = [];
  for (const line of lines.slice(1)) {
    if (line.startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode || line.startsWith('#')) {
      if (paragraph.length) break;
      continue;
    }
    if (!line.trim()) {
      if (paragraph.length) break;
      continue;
    }
    paragraph.push(line.trim());
  }
  const joined = paragraph.join(' ');
  const end = joined.search(/\.(\s|$)/);
  return (end < 0 ? joined : joined.slice(0, end + 1)).replace(/\|/g, '\\|');
}

function modules(dir) {
  return readdirSync(join(sdkDocs, dir))
    .filter((name) => name.endsWith('.md'))
    .sort()
    .map((name) => {
      const text = readFileSync(join(sdkDocs, dir, name), 'utf8');
      const heading = text.split('\n')[0].replace(/^#\s*/, '');
      const summary = lead(text);
      const named = heading.match(/`([^`]+)`/)?.[1] ?? summary.match(/^`((?:std|foundation)\.[a-z]+)`/)?.[1];
      const label = named ? `\`${named}\`` : heading;
      return `| [${label}](${docsBase}/${dir}/${name}) | ${summary} |`;
    });
}

const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
const latest = new Map();
const compare = (a, b) => {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
};
for (const release of catalog) {
  if (release.yanked) continue;
  const known = latest.get(release.name);
  if (!known || compare(release.version, known.version) > 0) latest.set(release.name, release);
}
const packages = [...latest.values()]
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((p) => `| [\`${p.name}\`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/${encodeURIComponent(p.name)}/${encodeURIComponent(p.version)}.json) | ${p.version} | ${(p.description ?? '').replace(/\|/g, '\\|')} | ${p.targets.length ? p.targets.join(', ') : 'Not declared'} | ${p.license} |`);

const page = [
  '---',
  'title: Foundation reference',
  'description: The standard library and application packages of the Foundation SDK, and every package of the Foundation Registry with its latest version, platforms and licence.',
  'sidebar:',
  '  order: 41',
  '---',
  '',
  `Generated from the documentation of Foundation SDK ${version} and from the catalog of the [Foundation Registry](https://github.com/mirkobrombin/foundation-registry) on ${date}. Each module links to its full page in the SDK documentation; each registry package links to its public catalog record.`,
  '',
  'The language itself is described in the [language reference](' + docsBase + '/language.md) and the compiler in the [compiler guide](' + docsBase + '/compiler.md). The same reference ships inside the SDK, and `foundation-mcp` searches it for coding agents.',
  '',
  '## Standard library',
  '',
  '| Module | What it is |',
  '| --- | --- |',
  ...modules('stdlib'),
  '',
  '## Application packages',
  '',
  'These packages ship with the SDK.',
  '',
  '| Package | What it is |',
  '| --- | --- |',
  ...modules('framework'),
  '',
  '## Registry packages',
  '',
  `${packages.length} packages, each at its latest release that is not yanked. A project pins a release in \`foundation.lock\`, verified by its digest.`,
  '',
  'Registry records include deprecated and compatibility packages. They are not a recommendation for new apps. New Sinty apps use Foundation, SIT and libsinty.',
  '',
  '| Package | Version | What it is | Platforms | Licence |',
  '| --- | --- | --- | --- | --- |',
  ...packages,
  '',
];
writeFileSync(outFile, page.join('\n'));
console.log(`${packages.length} registry packages`);
