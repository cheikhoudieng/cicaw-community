import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SEMVER_RE = /^\d+\.\d+\.\d+$/;
const FORBIDDEN_PATTERNS = [
  /\beval\s*\(/,
  /\bnew\s+Function\s*\(/,
  /\bBroadcastChannel\b/,
  /\bindexedDB\b/,
  /\bXMLHttpRequest\b/,
  /\bimportScripts\b/,
];

function readJson(relPath) {
  const full = resolve(ROOT, relPath);
  assert.ok(existsSync(full), `Fichier manquant : ${relPath}`);
  return JSON.parse(readFileSync(full, 'utf8'));
}

const registry = readJson('registry.json');
assert.equal(registry.schemaVersion, 1, 'registry.schemaVersion doit être 1');
assert.ok(Array.isArray(registry.plugins), 'registry.plugins doit être un tableau');
assert.ok(Array.isArray(registry.templates), 'registry.templates doit être un tableau');

const seenPlugins = new Set();
for (const entry of registry.plugins) {
  assert.match(entry.slug, SLUG_RE, `Slug plugin invalide : ${entry.slug}`);
  assert.ok(!seenPlugins.has(entry.slug), `Slug plugin dupliqué : ${entry.slug}`);
  seenPlugins.add(entry.slug);
  assert.match(entry.version, SEMVER_RE, `Version semver invalide pour plugin ${entry.slug}`);

  const metaPath = `${entry.path}/meta.json`;
  const meta = readJson(metaPath);
  assert.equal(meta.slug, entry.slug, `meta.slug mismatch pour ${entry.slug}`);
  assert.equal(meta.id, entry.id, `meta.id mismatch pour ${entry.slug}`);
  assert.equal(meta.version, entry.version, `meta.version mismatch pour ${entry.slug}`);
  if (entry.visibility !== undefined) {
    assert.ok(['public', 'private'].includes(entry.visibility), `visibility invalide pour ${entry.slug}`);
  }
  if (meta.visibility !== undefined) {
    assert.equal(meta.visibility, entry.visibility ?? 'public', `meta.visibility mismatch pour ${entry.slug}`);
  }

  const entryFull = resolve(ROOT, entry.entry);
  assert.ok(existsSync(entryFull), `Point d'entrée manquant : ${entry.entry}`);
  const code = readFileSync(entryFull, 'utf8');
  for (const rx of FORBIDDEN_PATTERNS) {
    assert.ok(!rx.test(code), `Pattern interdit (${rx}) détecté dans ${entry.entry}`);
  }

  const mod = await import(pathToFileURL(entryFull).href);
  const manifest = mod.default;
  assert.ok(manifest && typeof manifest === 'object', `${entry.entry} doit exporter un objet default`);
  assert.equal(manifest.manifestVersion, 1, `${entry.entry}: manifestVersion doit être 1`);
  assert.equal(manifest.id, entry.id, `${entry.entry}: manifest.id doit correspondre à registry.json`);
  assert.equal(manifest.version, entry.version, `${entry.entry}: manifest.version doit correspondre à registry.json`);
  console.log(`PASS plugin ${entry.slug}@${entry.version}`);
}

const seenTemplates = new Set();
for (const entry of registry.templates) {
  assert.match(entry.slug, SLUG_RE, `Slug template invalide : ${entry.slug}`);
  assert.ok(!seenTemplates.has(entry.slug), `Slug template dupliqué : ${entry.slug}`);
  seenTemplates.add(entry.slug);
  assert.match(entry.version, SEMVER_RE, `Version semver invalide pour template ${entry.slug}`);

  const tpl = readJson(entry.manifest);
  assert.equal(tpl.slug, entry.slug, `template.slug mismatch pour ${entry.slug}`);
  assert.equal(tpl.version, entry.version, `template.version mismatch pour ${entry.slug}`);
  assert.equal(tpl.schema_version, 1, `template.schema_version doit être 1 dans ${entry.slug}`);
  assert.ok(Array.isArray(tpl.pages) && tpl.pages.length > 0, `pages doit contenir au moins 1 page dans ${entry.slug}`);
  const enabledPluginIds = new Set(
    (Array.isArray(tpl.plugins) ? tpl.plugins : [])
      .filter((pl) => pl && typeof pl === 'object' && pl.enabled !== false && typeof pl.plugin_id === 'string')
      .map((pl) => pl.plugin_id)
  );
  const referencedPlugins = new Set();
  function collectExtPlugins(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) collectExtPlugins(item);
      return;
    }
    if (typeof node.type === 'string' && node.type.startsWith('ext:')) {
      const m = /^ext:([a-z0-9_.-]+\/[a-z0-9_.-]+)#[A-Za-z0-9]+$/.exec(node.type);
      if (m) referencedPlugins.add(m[1]);
    }
    if (node.data) collectExtPlugins(node.data);
    if (node.children) collectExtPlugins(node.children);
  }
  for (const page of tpl.pages) {
    assert.match(
      String(page?.tree?.type || ''),
      /^(?:[A-Z][A-Za-z0-9]*|ext:[a-z0-9_.-]+\/[a-z0-9_.-]+#[A-Z][A-Za-z0-9]*)$/,
      `page.tree.type doit être un composant PascalCase ou ext:<plugin_id>#<Comp> dans ${entry.slug}`
    );
    collectExtPlugins(page.tree);
  }
  for (const pid of referencedPlugins) {
    assert.ok(
      enabledPluginIds.has(pid),
      `Plugin '${pid}' référencé dans pages[].tree mais absent ou désactivé dans plugins[] de ${entry.slug}`
    );
  }

  if (tpl.collections !== undefined) {
    assert.ok(Array.isArray(tpl.collections), `collections doit être un tableau dans ${entry.slug}`);
    const validReadAccess = new Set(['public', 'authenticated', 'private']);
    const validWriteAccess = new Set(['admin', 'public_append']);
    for (const col of tpl.collections) {
      assert.match(String(col?.slug || ''), SLUG_RE, `Slug collection invalide dans ${entry.slug}: ${col?.slug}`);
      if (col.read_access !== undefined) {
        assert.ok(
          validReadAccess.has(col.read_access),
          `read_access invalide ('${col.read_access}') pour collection '${col.slug}' dans ${entry.slug} (attendu: public|authenticated|private)`
        );
      }
      if (col.write_access !== undefined) {
        assert.ok(
          validWriteAccess.has(col.write_access),
          `write_access invalide ('${col.write_access}') pour collection '${col.slug}' dans ${entry.slug} (attendu: admin|public_append)`
        );
      }
      assert.ok(
        Array.isArray(col?.schema?.fields),
        `schema.fields doit être un tableau pour collection '${col.slug}' dans ${entry.slug}`
      );
    }
  }

  assert.ok(tpl.included_sections && typeof tpl.included_sections === 'object', `included_sections manquant dans ${entry.slug}`);
  assert.ok(Array.isArray(tpl.parameters), `parameters doit être un tableau dans ${entry.slug}`);
  if (entry.cover !== undefined) {
    assert.match(String(entry.cover), /\.(?:png|jpg|jpeg|webp)$/i, `cover doit être .png/.jpg/.jpeg/.webp pour ${entry.slug}`);
    assert.ok(existsSync(resolve(ROOT, entry.cover)), `Fichier cover manquant : ${entry.cover}`);
  }
  if (entry.preview_image_url !== undefined) {
    assert.match(String(entry.preview_image_url), /^https:\/\//, `preview_image_url doit commencer par https:// pour ${entry.slug}`);
  }
  console.log(`PASS template ${entry.slug}@${entry.version}`);
}

console.log(`OK — ${registry.plugins.length} plugin(s), ${registry.templates.length} template(s) validés.`);
