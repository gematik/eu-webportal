import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const pkg = JSON.parse(read('package.json'));
const ENTRY_POINTS = ['theme-light.css', 'ui-light.css'];

function exportTargets(value) {
  return typeof value === 'string' ? [value] : Object.values(value).flatMap(exportTargets);
}

function cssImports(path, seen = new Set()) {
  if (seen.has(path)) {
    return seen;
  }
  seen.add(path);
  for (const [, target] of read(path).matchAll(/@import\s+['"]([^'"]+)['"]/g)) {
    cssImports(new URL(target, new URL(path, root)).href.slice(root.href.length), seen);
  }
  return seen;
}

function publicSources() {
  const inFolder = (folder) => readdirSync(new URL(folder, root)).map((name) => `${folder}${name}`);
  return [...ENTRY_POINTS, ...inFolder('styles/'), ...inFolder('components/'), ...inFolder('scripts/')];
}

test('all package exports resolve to public files', () => {
  for (const target of exportTargets(pkg.exports)) {
    assert.ok(existsSync(new URL(target, root)), `missing export target ${target}`);
    assert.doesNotMatch(target, /internal/, `export ${target} points to internal files`);
  }
  for (const entry of pkg.files) {
    assert.ok(existsSync(new URL(entry, root)), `missing published file ${entry}`);
    assert.doesNotMatch(entry, /internal|tokens|reference/, `published entry ${entry}`);
  }
});

test('all css imports of the entry points resolve inside the public package', () => {
  for (const entry of ENTRY_POINTS) {
    for (const path of cssImports(entry)) {
      assert.ok(existsSync(new URL(path, root)), `${entry} imports missing ${path}`);
      assert.ok(!path.startsWith('internal/') && !path.startsWith('..'), `${entry} imports ${path}`);
    }
    assert.ok(cssImports(entry).has('styles/color-light.css'), `${entry} lacks the color scheme`);
  }
});

test('public sources contain no design kit data or internal references', () => {
  for (const path of publicSources()) {
    const content = read(path);
    assert.doesNotMatch(content, /figma/i, `${path} mentions the design kit export`);
    assert.doesNotMatch(content, /internal\//, `${path} references internal files`);
  }
});

test('button shadow stays valid inside the combined box-shadow list', () => {
  const css = read('styles/components.css');
  assert.match(css, /box-shadow:\s*inset 0 0 0 1px var\(--gem-btn-border\),\s*var\(--gem-btn-shadow\)/);
  for (const [, value] of css.matchAll(/--gem-btn-shadow:\s*([^;]+);/g)) {
    assert.notEqual(value.trim(), 'none', 'none would invalidate the outline border');
  }
});

test('manually written component styles use tokens instead of literal colors', () => {
  for (const path of ['styles/components.css', 'styles/elevation.css']) {
    const css = read(path).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b/i, `${path} contains a hex color`);
    assert.doesNotMatch(css, /\b(?:rgb|rgba|hsl|hsla)\(/i, `${path} contains a color function`);
  }
});