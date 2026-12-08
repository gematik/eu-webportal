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

class ExampleForm extends LitElement {
  static override styles = designSystemStyles;
  static override properties = { preview: { state: true } };
  declare private preview: string;

  constructor() {
    super();
    this.preview = '';
  }

  protected override render() {
    return html`
      <form @submit=${this.showPreview}>
        <label class="gem-field">
          <span>Titel für eine Beispielanwendung</span>
          <input name="title" type="text" required pattern=".*\\S.*" />
        </label>
        <div class="gem-actions">
          <button type="submit" class="gem-button" data-size="small">Vorschau anzeigen</button>
        </div>
      </form>
      <p role="status">${this.preview ? `Vorschau: ${this.preview}` : ''}</p>
    `;
  }

  private showPreview(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    this.preview = String(new FormData(form).get('title') ?? '').trim();
  }
}

customElements.define('portal-example-form', ExampleForm);
