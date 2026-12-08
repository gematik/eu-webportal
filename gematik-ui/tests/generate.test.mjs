import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { generateAll, renderStylesModule, renderTypography } from '../scripts/generate.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('generated files are up to date', () => {
  for (const [path, content] of Object.entries(generateAll())) {
    assert.equal(read(path), content, `${path} is outdated, run npm run generate`);
  }
});

test('typography provides one class per typescale role', () => {
  const css = renderTypography(read('styles/typescale.css'));
  const classes = [...css.matchAll(/^\.gem-text-([a-z-]+) \{/gm)].map((m) => m[1]);
  assert.equal(classes.length, 15);
  assert.ok(classes.includes('headline-small'));
  assert.ok(classes.includes('body-large'));
  assert.throws(() => renderTypography(':root {}'), /No typescale roles/);
});

test('button sizes define five sizes with medium as default', () => {
  const css = read('styles/button-sizes.css');
  for (const size of ['xsmall', 'small', 'medium', 'large', 'xlarge']) {
    assert.match(css, new RegExp(`\\.gem-button\\[data-size='${size}'\\] \\{\\n  --gem-btn-height: \\d+px;`));
  }
  assert.match(css, /^\.gem-button,\n\.gem-button\[data-size='medium'\] \{$/m);
});

test('styles module exports the component CSS as a string', async () => {
  assert.match(renderStylesModule(['a{}', 'b{}']), /export const componentStyles = "a\{\}\\nb\{\}";/);
  const { componentStyles } = await import('../components/styles.js');
  assert.match(componentStyles, /\.gem-button \{/);
  assert.match(componentStyles, /--gem-btn-tracking/);
  assert.match(componentStyles, /\.gem-text-title-large \{/);
});

test('generated styles module includes the gematik copyright header', () => {
  const stylesModule = renderStylesModule([]);
  assert.match(
    stylesModule,
    /^\/\*\n \* Copyright \(Change Date see Readme\), gematik GmbH/,
  );
  assert.match(
    stylesModule,
    /For additional notes and disclaimer from gematik and in case of changes/,
  );
});
