import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = resolve(ROOT, 'dist');
const PUBLIC_BASE = String(process.env.COMMUNITY_CDN_BASE || 'https://plugins.cicaw.com/community').trim().replace(/\/+$/, '');

function sha256File(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex');
}

if (existsSync(DIST)) {
  rmSync(DIST, { recursive: true, force: true });
}
mkdirSync(DIST, { recursive: true });

const registry = JSON.parse(readFileSync(resolve(ROOT, 'registry.json'), 'utf8'));
const builtPlugins = (registry.plugins || []).map((p) => {
  const versionedRel = `plugins/${p.slug}/${p.version}/plugin.js`;
  const latestRel = `plugins/${p.slug}/plugin.js`;
  const srcFile = resolve(ROOT, p.entry);
  const sha256 = sha256File(srcFile);
  for (const rel of [versionedRel, latestRel]) {
    const dst = resolve(DIST, rel);
    mkdirSync(dirname(dst), { recursive: true });
    cpSync(srcFile, dst);
  }
  return {
    ...p,
    entry: versionedRel,
    sha256,
    ...(PUBLIC_BASE ? { url: `${PUBLIC_BASE}/${versionedRel}` } : {}),
  };
});

// Keep private/unlisted template plugins published in R2, but hide them from the public Marketplace registry.json
const publicPlugins = builtPlugins.filter((p) => p.visibility !== 'private' && p.listed !== false);

const builtRegistry = {
  ...registry,
  plugins: publicPlugins,
  templates: (registry.templates || []).map((t) => {
    const versionedRel = `templates/${t.slug}/${t.version}/template.json`;
    const latestRel = `templates/${t.slug}/template.json`;
    const srcFile = resolve(ROOT, t.manifest);
    const sha256 = sha256File(srcFile);
    for (const rel of [versionedRel, latestRel]) {
      const dst = resolve(DIST, rel);
      mkdirSync(dirname(dst), { recursive: true });
      cpSync(srcFile, dst);
    }

    let previewImageUrl =
      typeof t.preview_image_url === 'string' && t.preview_image_url.trim().startsWith('https://')
        ? t.preview_image_url.trim()
        : undefined;

    if (typeof t.cover === 'string' && t.cover.trim()) {
      const coverSrc = resolve(ROOT, t.cover.trim());
      const extMatch = t.cover.trim().toLowerCase().match(/\.(png|jpg|jpeg|webp)$/);
      if (extMatch && existsSync(coverSrc)) {
        const ext = extMatch[1];
        const coverVerRel = `templates/${t.slug}/${t.version}/cover.${ext}`;
        const coverLatestRel = `templates/${t.slug}/cover.${ext}`;
        for (const rel of [coverVerRel, coverLatestRel]) {
          const dst = resolve(DIST, rel);
          mkdirSync(dirname(dst), { recursive: true });
          cpSync(coverSrc, dst);
        }
        if (PUBLIC_BASE) {
          previewImageUrl = `${PUBLIC_BASE}/${coverVerRel}`;
        }
      }
    }

    return {
      ...t,
      manifest: versionedRel,
      sha256,
      ...(previewImageUrl ? { preview_image_url: previewImageUrl } : {}),
      ...(PUBLIC_BASE ? { manifest_url: `${PUBLIC_BASE}/${versionedRel}` } : {}),
    };
  }),
};

writeFileSync(resolve(DIST, 'registry.json'), JSON.stringify(builtRegistry, null, 2) + '\n', 'utf8');
writeFileSync(
  resolve(DIST, '_headers'),
  [
    '/registry.json',
    '  Cache-Control: public, max-age=300, stale-while-revalidate=600',
    '  Access-Control-Allow-Origin: *',
    '',
    '/plugins/*/*/*.js',
    '  Cache-Control: public, max-age=31536000, immutable',
    '  Access-Control-Allow-Origin: *',
    '  Content-Type: application/javascript; charset=utf-8',
    '',
    '/templates/*/*/*.json',
    '  Cache-Control: public, max-age=31536000, immutable',
    '  Access-Control-Allow-Origin: *',
    '',
    '/templates/*/*/cover.*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '  Access-Control-Allow-Origin: *',
    '',
  ].join('\n'),
  'utf8'
);

console.log(`Built dist/ — ${builtRegistry.plugins.length} plugin(s), ${builtRegistry.templates.length} template(s) with sha256.`);
