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

import { designSystemStyles } from '.';

describe('designSystemStyles', () => {
  it('should provide the component classes used by the Shadow DOM components', () => {
    const { cssText } = designSystemStyles;
    for (const selector of [
      '.gem-button',
      ".gem-button[data-size='small']",
      ".gem-button[data-variant='outlined']",
      ".gem-button[data-variant='text']",
      '.gem-field',
      '.gem-field-label',
      '.gem-field-control',
      '.gem-supporting-text[data-error]',
      '.gem-choice',
      '.gem-menu',
      '.gem-menu-item',
      '.gem-text-headline-large',
      '.gem-text-title-medium',
    ]) {
      expect(cssText).toContain(selector);
    }
  });

  it('should inherit design tokens from the document theme instead of redefining them', () => {
    expect(designSystemStyles.cssText).toContain('var(--gem-m3-schemes-primary)');
    expect(designSystemStyles.cssText).not.toMatch(/--gem-m3-schemes-primary\s*:/);
  });
});
