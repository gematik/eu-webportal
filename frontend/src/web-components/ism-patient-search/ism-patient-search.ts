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

import { LitElement, css, html, nothing } from 'lit';
import { createRef, ref } from 'lit/directives/ref.js';
import {
  FieldError,
  IsmField,
  IsmChoiceGroup,
  IsmHelpMedia,
  IsmPatientSearchModel,
  isIsmPatientSearchModel,
  generationErrorMessage,
  validateField,
} from './ism-model';
import { ismStyles } from './ism-styles';

const ERROR_TEXT: Record<FieldError, string> = {
  required: 'Dieses Feld ist ein Pflichtfeld.',
  pattern: 'Die Eingabe entspricht nicht dem erwarteten Format.',
};
const PATIENT_INFORMATION_URL =
  'https://health.ec.europa.eu/ehealth-digital-health-and-care/digital-health-and-care/electronic-cross-border-health-services_en#patient-information-notices-pins-translations-per-country';

/**
 * Zeigt die Patientensuche eines Landes aus dem beim Build erzeugten Modell an.
 * Die Eingaben werden geprüft, aber nicht abgesendet.
 *
 * @attr model-url URL der Modelldatei, z. B. `ism/PL.json`.
 * @slot back Navigation links in der gemeinsamen Aktionszeile.
 */
export class IsmPatientSearch extends LitElement {
  static override properties = {
    modelUrl: { attribute: 'model-url' },
    model: { state: true },
    loadError: { state: true },
    values: { state: true },
    touched: { state: true },
    selections: { state: true },
    privacyConfirmed: { state: true },
    submitted: { state: true },
  };

  static override styles = [
    ismStyles,
    css`
      :host {
        display: block;
      }
      form {
        display: grid;
        gap: 2rem;
      }
      .field-label {
        position: relative;
        display: flex;
        align-items: baseline;
        gap: 0.5rem;
      }
      .field-label label {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .field-info {
        flex-shrink: 0;
      }
      .field-info summary {
        display: grid;
        place-items: center;
        min-width: 1.5rem;
        min-height: 1.5rem;
        border-radius: var(--gem-shape-corner-full);
        color: var(--gem-m3-schemes-primary);
        cursor: pointer;
        list-style: none;
      }
      .field-info summary::-webkit-details-marker {
        display: none;
      }
      /* Vorlaeufig als M3 Rich Tooltip, das Kit liefert dafuer keine aufgeloeste Geometrie. */
      .field-info .hint {
        position: absolute;
        z-index: 1;
        top: 100%;
        left: 0;
        width: min(20rem, 100%);
        padding: 0.75rem 1rem;
        border-radius: var(--gem-shape-corner-medium);
        background: var(--gem-m3-schemes-surface-container);
        color: var(--gem-m3-schemes-on-surface-variant);
        box-shadow: var(--gem-elevation-2);
      }
      fieldset {
        min-width: 0;
        margin: 0;
        padding: 1rem;
        border: 1px solid var(--gem-m3-schemes-outline-variant);
        border-radius: var(--gem-shape-corner-medium);
      }
      fieldset > .gem-field {
        margin-top: 1.5rem;
      }
      .methods {
        display: flex;
        flex-wrap: wrap;
        gap: 0 1rem;
      }
      legend {
        padding-inline: 0.25rem;
        color: var(--gem-m3-schemes-on-surface);
        font-size: var(--gem-typescale-static-title-small-size);
        font-weight: var(--gem-typescale-static-title-small-weight);
        line-height: var(--gem-typescale-static-title-small-line-height);
        letter-spacing: var(--gem-typescale-static-title-small-tracking);
      }
      .original,
      .hint {
        display: block;
        color: var(--gem-m3-schemes-on-surface-variant);
        font-size: var(--gem-typescale-static-body-small-size);
        line-height: var(--gem-typescale-static-body-small-line-height);
        letter-spacing: var(--gem-typescale-static-body-small-tracking);
        overflow-wrap: anywhere;
      }
      .required {
        color: var(--gem-m3-schemes-on-surface);
      }
      .error:empty {
        display: none;
      }
      #search-help {
        width: calc(100% - 32px);
        max-width: none;
      }
      figure {
        margin: 1.5rem 0 0;
      }
      img {
        display: block;
        width: 100%;
        max-width: 100%;
        height: auto;
        border: 1px solid var(--gem-m3-schemes-outline-variant);
        border-radius: var(--gem-shape-corner-extra-small);
      }
      .privacy {
        align-items: flex-start;
      }
      /* Erste Textzeile mittig zur 48 px Zielflaeche der Checkbox ausrichten. */
      .privacy span {
        padding-top: 0.75rem;
      }
      .privacy a {
        color: var(--gem-m3-schemes-primary);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-end;
        gap: 0.5rem;
        margin-block-start: 0.5rem;
      }
      .back-action {
        display: flex;
        margin-inline-end: auto;
      }
      .help-toggle {
        justify-self: start;
      }
      @media (max-width: 40rem) {
        .actions {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .back-action {
          grid-column: 1 / -1;
        }
        .actions button {
          width: 100%;
          padding-inline: 0.5rem;
        }
      }
    `,
  ];

  declare modelUrl: string | null;
  declare model: IsmPatientSearchModel | null;
  declare loadError: string | null;
  declare values: Readonly<Record<number, string>>;
  declare touched: ReadonlySet<number>;
  declare selections: Readonly<Record<number, number>>;
  declare privacyConfirmed: boolean;
  declare private submitted: boolean;
  private readonly helpDialog = createRef<HTMLDialogElement>();
  private loadRequest = 0;

  constructor() {
    super();
    this.modelUrl = null;
    this.model = null;
    this.loadError = null;
    this.values = {};
    this.touched = new Set();
    this.selections = {};
    this.privacyConfirmed = false;
    this.submitted = false;
  }

  protected override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('modelUrl')) {
      void this.load();
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.ownerDocument.addEventListener('click', this.closeOutsideFieldInfo, true);
  }

  override disconnectedCallback(): void {
    this.ownerDocument.removeEventListener('click', this.closeOutsideFieldInfo, true);
    super.disconnectedCallback();
  }

  private readonly closeOutsideFieldInfo = (event: MouseEvent): void => {
    const path = event.composedPath();
    for (const info of this.renderRoot.querySelectorAll<HTMLDetailsElement>('.field-info[open]')) {
      if (!path.includes(info)) {
        info.open = false;
      }
    }
  };

  private async load(): Promise<void> {
    const request = ++this.loadRequest;
    this.model = null;
    this.loadError = null;
    this.values = {};
    this.touched = new Set();
    this.selections = {};
    this.privacyConfirmed = false;
    this.submitted = false;
    if (!this.modelUrl) {
      this.loadError = 'keine Modell-URL angegeben';
      return;
    }
    try {
      const response = await fetch(this.modelUrl);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const model: unknown = await response.json();
      const generationError = generationErrorMessage(model);
      if (generationError !== null) {
        throw new Error(generationError);
      }
      if (!isIsmPatientSearchModel(model)) {
        throw new Error('unbekanntes Modellformat');
      }
      if (request === this.loadRequest) {
        this.model = model;
      }
    } catch (error) {
      if (request === this.loadRequest) {
        this.loadError = error instanceof Error ? error.message : String(error);
      }
    }
  }

  protected override render() {
    if (this.loadError !== null) {
      return html`<p role="alert">Die Suchmaske konnte nicht geladen werden (${this.loadError}).</p>
        <slot name="back"></slot>`;
    }
    if (this.model === null) {
      return html`<p role="status">Suchmaske wird geladen …</p>
        <slot name="back"></slot>`;
    }
    const { fields, helpMedia, choiceGroups = [] } = this.model.patientSearch;
    return html`
      <form novalidate @submit=${this.onSubmit}>
        ${fields.map((field, index) => {
          const groupIndex = choiceGroups.findIndex((group) =>
            group.alternatives.some((alternative) => alternative.fieldIndexes.includes(index)),
          );
          if (groupIndex < 0) {
            return this.renderField(field, index);
          }
          const group = choiceGroups[groupIndex];
          return index === group.alternatives[0].fieldIndexes[0]
            ? this.renderChoice(group, groupIndex, fields)
            : nothing;
        })}
        ${helpMedia.length ? this.renderHelp(helpMedia) : nothing}
        <label class="privacy gem-choice">
          <input
            type="checkbox"
            required
            .checked=${this.privacyConfirmed}
            @change=${(event: Event) => {
              this.privacyConfirmed = (event.target as HTMLInputElement).checked;
              this.submitted = false;
            }}
          />
          <span
            >Ich bestätige, dass ich der EU-Bürgerin/dem EU-Bürger die
            <a href=${PATIENT_INFORMATION_URL} target="_blank" rel="noopener noreferrer"
              >Information über die Datenschutzbestimmungen</a
            >
            im Rahmen der grenzüberschreitenden Behandlung zur Verfügung gestellt habe.</span
          >
        </label>
        <div class="actions">
          <div class="back-action"><slot name="back"></slot></div>
          <button
            class="gem-button"
            data-variant="outlined"
            data-size="small"
            type="button"
            @click=${this.cancelSearch}
          >
            Abbrechen
          </button>
          <button class="gem-button" data-size="small" type="submit" ?disabled=${!this.canSearch()}>
            <span aria-hidden="true">→</span> Patient suchen
          </button>
        </div>
        ${
          this.submitted
            ? html`<p role="status">
                Die Eingaben sind gültig. Dieser Demonstrator sendet keine Suchanfrage ab.
              </p>`
            : nothing
        }
      </form>
    `;
  }

  private renderChoice(group: IsmChoiceGroup, groupIndex: number, fields: readonly IsmField[]) {
    const selected = this.selections[groupIndex];
    const alternative = selected === undefined ? undefined : group.alternatives[selected];
    return html`
      <fieldset>
        <legend>
          Auswahl der
          Identifikationsmethode${(this.model?.patientSearch.choiceGroups?.length ?? 0) > 1 ? ` (${groupIndex + 1})` : ''}
          *
        </legend>
        <div class="methods">
          ${group.alternatives.map(
            (option, index) => html`
              <label class="gem-choice">
                <input
                  type="radio"
                  name=${`choice-${groupIndex}`}
                  value=${index}
                  required
                  .checked=${selected === index}
                  @change=${() => {
                    this.selections = { ...this.selections, [groupIndex]: index };
                    this.submitted = false;
                  }}
                />
                ${option.display}
              </label>
            `,
          )}
        </div>
        ${
          alternative
            ? alternative.fieldIndexes.map((index) => this.renderField(fields[index], index))
            : nothing
        }
      </fieldset>
    `;
  }

  private renderField(field: IsmField, index: number) {
    const id = `field-${index}`;
    const value = this.values[index] ?? '';
    const error = this.touched.has(index) ? validateField(field, value) : null;
    const message = error ? ERROR_TEXT[error] : nothing;
    return html`
      <div class="gem-field">
        <div class="field-label">
          <label class="gem-field-label" for=${id}>
            ${field.description}
            ${field.mandatory ? html`<span class="required" aria-hidden="true">*</span>` : nothing}
            ${
              field.originalDescription
                ? html`<span class="original">${field.originalDescription}</span>`
                : nothing
            }
          </label>
          <details class="field-info" @keydown=${this.onFieldInfoKeydown}>
            <summary aria-label=${`Formatinformationen zu ${field.description}`}>
              <span aria-hidden="true">ⓘ</span>
            </summary>
            <span class="hint" id="${id}-hint">
              ${
                field.pattern
                  ? `Erwartetes Format: ${field.pattern}`
                  : 'Für dieses Feld ist kein Format vorgegeben.'
              }
            </span>
          </details>
        </div>
        <input
          id=${id}
          name=${field.label}
          type="text"
          autocomplete="off"
          ?required=${field.mandatory}
          aria-invalid=${error ? 'true' : 'false'}
          aria-describedby="${id}-hint ${id}-error"
          .value=${value}
          @input=${(event: Event) => this.onInput(index, event)}
          @blur=${() => this.markTouched(index)}
        />
        <p class="error gem-supporting-text" id="${id}-error" role="alert" data-error>${message}</p>
      </div>
    `;
  }

  private renderHelp(media: readonly IsmHelpMedia[]) {
    return html`
      <button
        class="help-toggle gem-button"
        data-variant="text"
        data-size="small"
        type="button"
        aria-haspopup="dialog"
        aria-controls="search-help"
        @click=${() => this.helpDialog.value!.showModal()}
      >
        <span aria-hidden="true">ⓘ</span> Hilfe zur Patientensuche
      </button>
      <dialog
        ${ref(this.helpDialog)}
        id="search-help"
        class="gem-dialog"
        aria-labelledby="help-title"
      >
        <h2 id="help-title" tabindex="-1" autofocus>Hilfe zur Patientensuche</h2>
        ${media.map((item) => this.renderMedia(item))}
        <div class="gem-actions">
          <button
            type="button"
            class="gem-button"
            data-size="small"
            @click=${() => this.helpDialog.value!.close()}
          >
            Schließen
          </button>
        </div>
      </dialog>
    `;
  }

  private renderMedia(media: IsmHelpMedia) {
    const source = new URL(media.file, new URL(this.modelUrl ?? '', document.baseURI));
    return html`
      <figure>
        <img loading="lazy" src=${source.href} alt=${media.description ?? media.name} />
        ${media.description ? html`<figcaption>${media.description}</figcaption>` : nothing}
      </figure>
    `;
  }

  private onFieldInfoKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || !(event.currentTarget instanceof HTMLDetailsElement)) {
      return;
    }
    event.currentTarget.open = false;
    event.currentTarget.querySelector('summary')?.focus();
  }

  private markTouched(index: number): void {
    this.touched = new Set(this.touched).add(index);
  }

  private onInput(index: number, event: Event): void {
    this.values = { ...this.values, [index]: (event.target as HTMLInputElement).value };
    this.submitted = false;
    this.markTouched(index);
  }

  private canSearch(): boolean {
    if (!this.model || !this.privacyConfirmed) {
      return false;
    }
    const { fields, choiceGroups = [] } = this.model.patientSearch;
    if (choiceGroups.some((group, index) => !group.alternatives[this.selections[index]])) {
      return false;
    }
    return fields.every((field, index) => {
      const groupIndex = choiceGroups.findIndex((group) =>
        group.alternatives.some((alternative) => alternative.fieldIndexes.includes(index)),
      );
      const active =
        groupIndex < 0 ||
        choiceGroups[groupIndex].alternatives[this.selections[groupIndex]].fieldIndexes.includes(
          index,
        );
      return !active || validateField(field, this.values[index] ?? '') === null;
    });
  }

  private onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted = this.canSearch();
  }

  private cancelSearch(): void {
    this.dispatchEvent(new CustomEvent('search-cancel', { bubbles: true, composed: true }));
  }
}

if (!customElements.get('ism-patient-search')) {
  customElements.define('ism-patient-search', IsmPatientSearch);
}
