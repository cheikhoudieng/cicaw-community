import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = resolve(ROOT, 'dist');
const BUCKET = String(process.env.R2_BUCKET || 'cicaw-sdui').trim();
const PUBLIC_BASE = String(process.env.COMMUNITY_CDN_BASE || 'https://plugins.cicaw.com/community')
  .trim()
  .replace(/\/+$/, '');
const DRY_RUN = process.env.DRY_RUN === '1';

function sha256Buffer(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function walk(dir) {
  const out = [];
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function isVersionedArtifact(rel) {
  return (
    /^plugins\/[^/]+\/[^/]+\/plugin\.js$/.test(rel) ||
    /^templates\/[^/]+\/[^/]+\/template\.json$/.test(rel) ||
    /^templates\/[^/]+\/[^/]+\/cover\.(?:png|jpg|jpeg|webp)$/.test(rel)
  );
}

function contentTypeFor(rel) {
  if (rel.endsWith('.js')) return 'application/javascript; charset=utf-8';
  if (rel.endsWith('.json')) return 'application/json; charset=utf-8';
  if (rel.endsWith('.png')) return 'image/png';
  if (rel.endsWith('.jpg') || rel.endsWith('.jpeg')) return 'image/jpeg';
  if (rel.endsWith('.webp')) return 'image/webp';
  return 'application/octet-stream';
}

function putObject(file, rel, cacheControl) {
  const key = `community/${rel}`;
  const contentType = contentTypeFor(rel);
  if (DRY_RUN) {
    console.log(`[dry-run] PUT ${BUCKET}/${key} (${contentType}, ${cacheControl})`);
    return;
  }
  console.log(`Uploading ${key} (${contentType})`);
  execFileSync(
    'npx',
    [
      '--yes',
      'wrangler@4',
      'r2',
      'object',
      'put',
      `${BUCKET}/${key}`,
      '--file',
      file,
      '--content-type',
      contentType,
      '--cache-control',
      cacheControl,
      '--remote',
    ],
    { stdio: 'inherit' }
  );
}

async function checkRemoteImmutability(rel, localHash) {
  const url = `${PUBLIC_BASE}/${rel}`;
  const res = await fetch(url, { method: 'GET' });
  if (res.status === 404) return 'upload';
  if (!res.ok) {
    throw new Error(`Impossible de vérifier ${url} (HTTP ${res.status})`);
  }
  const remoteBuf = Buffer.from(await res.arrayBuffer());
  const remoteHash = sha256Buffer(remoteBuf);
  if (remoteHash === localHash) {
    console.log(`SKIP (unchanged immutable) ${rel} [${localHash.slice(0, 12)}]`);
    return 'skip';
  }
  throw new Error(
    `REFUS d'écrasement : ${rel} existe déjà avec un contenu différent!\n` +
      `  Remote sha256 : ${remoteHash}\n` +
      `  Local  sha256 : ${localHash}\n` +
      `  => Incrémente la version SemVer dans registry.json, meta.json/template.json et plugin.js.`
  );
}

const allFiles = walk(DIST)
  .map((file) => ({
    file,
    rel: relative(DIST, file).replace(/\\/g, '/'),
  }))
  .filter(({ rel }) => rel !== '_headers');

const versioned = allFiles.filter(({ rel }) => isVersionedArtifact(rel));
const mutable = allFiles.filter(({ rel }) => !isVersionedArtifact(rel) && rel !== 'registry.json');
const indexEntry = allFiles.find(({ rel }) => rel === 'registry.json');

// 1. Check all immutable artifacts before uploading anything
const toUploadVersioned = [];
for (const entry of versioned) {
  const localHash = sha256Buffer(readFileSync(entry.file));
  const action = await checkRemoteImmutability(entry.rel, localHash);
  if (action === 'upload') toUploadVersioned.push(entry);
}

// 2. Upload new immutable versioned artifacts first
for (const entry of toUploadVersioned) {
  putObject(entry.file, entry.rel, 'public, max-age=31536000, immutable');
}

// 3. Upload mutable latest aliases
for (const entry of mutable) {
  putObject(entry.file, entry.rel, 'public, max-age=300, stale-while-revalidate=600');
}

// 4. Upload registry.json last so it never references unpublished files
if (indexEntry) {
  putObject(indexEntry.file, indexEntry.rel, 'public, max-age=300, stale-while-revalidate=600');
}

console.log(
  `Publish complete — ${toUploadVersioned.length} new immutable artifact(s), ${versioned.length - toUploadVersioned.length} unchanged skipped.`
);
