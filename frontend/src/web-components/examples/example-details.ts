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

const TEMPLATES = [
  { title: 'Kurznotiz', description: 'Erfasst einen Titel und eine kurze Nachricht.', fields: 2 },
  { title: 'Checkliste', description: 'Erfasst einen Titel und mehrere Prüfpunkte.', fields: 5 },
];

class ExampleDetails extends LitElement {
  static override styles = designSystemStyles;
  static override properties = { selected: { state: true } };
  declare private selected: number;

  constructor() {
    super();
    this.selected = 0;
  }

  protected override render() {
    const template = TEMPLATES[this.selected];
    return html`
      <label class="gem-field">
        <span>Beispielvorlage auswählen</span>
        <select
          @change=${(event: Event) => {
            this.selected = (event.target as HTMLSelectElement).selectedIndex;
          }}
        >
          ${TEMPLATES.map((item) => html`<option>${item.title}</option>`)}
        </select>
      </label>
      <section aria-live="polite">
        <h2 class="gem-text-title-large">${template.title}</h2>
        <p>${template.description}</p>
        <dl>
          <dt>Eingabefelder</dt>
          <dd>${template.fields}</dd>
        </dl>
      </section>
    `;
  }
}

customElements.define('portal-example-details', ExampleDetails);
