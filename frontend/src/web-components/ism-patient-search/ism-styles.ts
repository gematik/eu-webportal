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

import { css } from 'lit';
import { designSystemStyles } from '../../design-system';

/**
 * Gemeinsame Basis der ISM-Komponenten. Komponenten-CSS kommt aus dem Designsystem,
 * Design Tokens werden aus dem Dokument-Theme in den Shadow DOM vererbt.
 */
export const ismStyles = [
  designSystemStyles,
  css`
    :host {
      color: var(--gem-m3-schemes-on-surface);
      font-family: var(--gem-font-theme-static-font-plain), Arial, sans-serif;
      font-size: var(--gem-typescale-static-body-large-size);
      line-height: var(--gem-typescale-static-body-large-line-height);
      letter-spacing: var(--gem-typescale-static-body-large-tracking);
    }
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }
    summary:focus-visible {
      outline: 3px solid var(--gem-m3-schemes-primary);
      outline-offset: 3px;
    }
    [role='alert'] {
      color: var(--gem-m3-schemes-error);
    }
  `,
];
