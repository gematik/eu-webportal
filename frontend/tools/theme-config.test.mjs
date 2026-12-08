/*
 * Copyright (Change Date see Readme), gematik GmbH
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * ******
 *
 * For additional notes and disclaimer from gematik and in case of changes
 * by gematik, find details in the "Readme" file.
 */

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const { scripts } = read('package.json');
const { build, serve } = read('angular.json').projects['eu-webportal'].architect;
const PUBLIC_STYLES = ['node_modules/gematik-ui-local/ui-light.css', 'src/styles.scss'];
const INTERNAL_STYLES = [
  PUBLIC_STYLES[0],
  '../gematik-ui/internal/theme-light.css',
  PUBLIC_STYLES[1],
];

function buildOptions(names) {
  return names.reduce(
    (options, name) => ({ ...options, ...build.configurations[name] }),
    build.options,
  );
}

test('default builds and development servers use only the public theme', () => {
  assert.equal(build.defaultConfiguration, 'production');
  assert.equal(serve.defaultConfiguration, 'development');
  for (const name of ['production', 'development']) {
    const options = buildOptions([name]);
    assert.deepEqual(options.styles, PUBLIC_STYLES);
    assert.ok(options.assets.some((asset) => asset.input === 'ism/public/generated'));
    assert.ok(!JSON.stringify(options).includes('internal'));
  }
});

test('every public-data entry point generates its dataset before Angular starts', () => {
  for (const command of [
    'start',
    'build',
    'start:gematik-design',
    'build:gematik-design',
    'start:watermark-center',
    'start:watermark-right',
  ]) {
    assert.equal(scripts[`pre${command}`], 'npm run ism:generate', command);
  }
  assert.equal(
    scripts['build:gematik-design'],
    'ng build --configuration production,gematik-design',
  );
});

test('restricted builds overlay the public theme and use separate output directories', () => {
  const design = buildOptions(['production', 'gematik-design']);
  assert.deepEqual(design.styles, INTERNAL_STYLES);
  assert.equal(design.outputPath, 'dist/eu-webportal-gematik-design');
  assert.ok(design.assets.some((asset) => asset.input === 'ism/public/generated'));

  const internal = buildOptions(['gematik-design', 'internal']);
  assert.deepEqual(internal.styles, INTERNAL_STYLES);
  assert.equal(internal.outputPath, 'dist/eu-webportal-internal');
  assert.ok(internal.assets.some((asset) => asset.input === 'ism/internal/generated'));
  assert.ok(!internal.assets.some((asset) => asset.input === 'ism/public/generated'));
  assert.equal(
    scripts['build:internal'],
    'npm run ism:generate:internal && ng build --configuration gematik-design,internal',
  );
});

test('development server configurations select the same restricted themes and datasets', () => {
  assert.equal(
    serve.configurations['gematik-design'].buildTarget,
    'eu-webportal:build:development,gematik-design',
  );
  assert.equal(
    serve.configurations.internal.buildTarget,
    'eu-webportal:build:gematik-design,internal',
  );
});

test('watermark start configurations only set the logo placement so every theme can add them', () => {
  for (const placement of ['watermark-center', 'watermark-right']) {
    assert.deepEqual(serve.configurations[placement], {
      define: { PORTAL_LOGO_PLACEMENT: `'${placement}'` },
    });
    assert.equal(
      scripts[`start:${placement}`],
      `ng serve --configuration development,${placement}`,
    );
  }
});
