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

import { LitElement, html } from 'lit';
import { designSystemStyles } from '../../design-system';

const ENTRIES = ['Anwendungskatalog', 'Formularvorlagen', 'Navigationshilfe', 'Portalhandbuch'];

class ExampleList extends LitElement {
  static override styles = designSystemStyles;
  static override properties = { filter: { state: true } };
  declare private filter: string;

  constructor() {
    super();
    this.filter = '';
  }

  protected override render() {
    const matches = ENTRIES.filter((entry) => entry.toLowerCase().includes(this.filter));
    return html`
      <label class="gem-field">
        <span>Einträge filtern</span>
        <input
          type="search"
          @input=${(event: Event) => {
            this.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
          }}
        />
      </label>
      <p role="status">
        ${matches.length ? `Treffer: ${matches.length}` : 'Keine passenden Einträge.'}
      </p>
      <ul>
        ${matches.map((entry) => html`<li>${entry}</li>`)}
      </ul>
    `;
  }
}

customElements.define('portal-example-list', ExampleList);
