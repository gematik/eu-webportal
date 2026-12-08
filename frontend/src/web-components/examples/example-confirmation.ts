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
import { createRef, ref } from 'lit/directives/ref.js';
import { designSystemStyles } from '../../design-system';

class ExampleConfirmation extends LitElement {
  static override styles = designSystemStyles;
  static override properties = { completed: { state: true } };
  declare private completed: boolean;
  private readonly dialog = createRef<HTMLDialogElement>();

  constructor() {
    super();
    this.completed = false;
  }

  protected override render() {
    return html`
      <p>Schließen Sie einen Mustervorgang nach Rückfrage ab.</p>
      <button
        class="gem-button"
        data-size="small"
        type="button"
        @click=${() => {
          if (this.completed) this.completed = false;
          else this.dialog.value!.showModal();
        }}
      >
        ${this.completed ? 'Erneut beginnen' : 'Vorgang abschließen'}
      </button>
      <p role="status">${this.completed ? 'Vorgang abgeschlossen.' : 'Vorgang offen.'}</p>
      <dialog class="gem-dialog" ${ref(this.dialog)} aria-labelledby="confirm-title">
        <h2 id="confirm-title">Mustervorgang abschließen?</h2>
        <div class="gem-actions">
          <button
            type="button"
            class="gem-button"
            data-variant="outlined"
            data-size="small"
            autofocus
            @click=${() => this.dialog.value!.close()}
          >
            Abbrechen
          </button>
          <button
            type="button"
            class="gem-button"
            data-size="small"
            @click=${() => {
              this.dialog.value!.close();
              this.completed = true;
            }}
          >
            Bestätigen
          </button>
        </div>
      </dialog>
    `;
  }
}

customElements.define('portal-example-confirmation', ExampleConfirmation);
