// Writes src/data/builds.json from the releases of the update feed: node scripts/builds.mjs
import { writeFile } from 'node:fs/promises';

const FEED = 'https://api.github.com/repos/singularityos-lab/sinty-updates/releases?per_page=100';
const CHANNELS = 'https://updates.sinty.dev';
const token = process.env.GITHUB_TOKEN;
const headers = token ? { Authorization: `Bearer ${token}` } : {};

async function json(url, options) {
  const answer = await fetch(url, options);
  if (!answer.ok) throw new Error(`${url} answered ${answer.status}`);
  return answer.json();
}

const releases = [];
for (let page = 1; ; page++) {
  const part = await json(`${FEED}&page=${page}`, { headers });
  releases.push(...part);
  if (part.length < 100) break;
}

const builds = releases.flatMap((release) => {
  const tag = /^v(\d+)(-aarch64)?$/.exec(release.tag_name);
  const image = release.assets.find((asset) => /^sinty-os-v\d+\.img\.xz$/.test(asset.name));
  if (!tag || !image) return [];
  const portable = release.assets.find((asset) => /^sinty-os-portable-v\d+\.img\.xz$/.test(asset.name));
  const [, product, build] = /(\d+) \((\d+[A-Z]\d+)\)/.exec(release.body ?? '') ?? [];
  if (!build) throw new Error(`${release.tag_name} names no build`);
  return [{
    tag: release.tag_name,
    version: `v${tag[1]}`,
    arch: tag[2] ? 'aarch64' : 'x86_64',
    product,
    build,
    date: release.published_at.slice(0, 10),
    image: image.size,
    portable: portable?.size ?? 0,
  }];
});
builds.sort((a, b) => Number(b.version.slice(1)) - Number(a.version.slice(1)) || b.arch.localeCompare(a.arch));

const channels = {};
for (const channel of ['stable', 'canary']) {
  for (const arch of ['x86_64', 'aarch64']) {
    const path = arch === 'aarch64' ? `${channel}/aarch64` : channel;
    const { version } = await json(`${CHANNELS}/${path}/manifest.json`);
    if (!builds.some((build) => build.version === version && build.arch === arch)) throw new Error(`${path} serves ${version}, which has no image`);
    (channels[channel] ??= {})[arch] = version;
  }
}

await writeFile(new URL('../src/data/builds.json', import.meta.url), `${JSON.stringify({ channels, builds }, null, 1)}\n`);
console.log(builds.length, 'builds', JSON.stringify(channels));
