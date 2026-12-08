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

// Framework-independent wrappers around native HTML. No network or runtime dependencies.
import { componentStyles } from './styles.js';

export { componentStyles };

// The first entry of each list is the default.
const BUTTON_VARIANTS = ['filled', 'outlined', 'text', 'elevated'];
const BUTTON_SIZES = ['medium', 'xsmall', 'small', 'large', 'xlarge'];
const CARD_VARIANTS = ['outlined', 'filled', 'elevated'];

let sharedSheet;

function attachComponentStyles(root) {
  if ('adoptedStyleSheets' in root && typeof CSSStyleSheet === 'function') {
    sharedSheet ??= new CSSStyleSheet();
    if (sharedSheet.cssRules.length === 0) {
      sharedSheet.replaceSync(componentStyles);
    }
    root.adoptedStyleSheets = [sharedSheet];
    return;
  }
  const style = document.createElement('style');
  style.textContent = componentStyles;
  root.append(style);
}

function allowed(value, values) {
  return values.includes(value) ? value : values[0];
}

/**
 * Button with a native <button> in Shadow DOM. Not a form submitter:
 * use <button class="gem-button" type="submit"> inside forms.
 */
export class GemButton extends HTMLElement {
  static observedAttributes = ['variant', 'size', 'disabled', 'aria-label'];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open', delegatesFocus: true });
    attachComponentStyles(root);
    const host = document.createElement('style');
    host.textContent = ':host { display: inline-block; max-width: 100%; }';
    this.control = document.createElement('button');
    this.control.type = 'button';
    this.control.className = 'gem-button';
    this.control.append(document.createElement('slot'));
    root.append(host, this.control);
  }

  connectedCallback() {
    this.sync();
  }

  attributeChangedCallback() {
    this.sync();
  }

  get disabled() {
    return this.hasAttribute('disabled');
  }

  set disabled(value) {
    this.toggleAttribute('disabled', Boolean(value));
  }

  focus(options) {
    this.control.focus(options);
  }

  click() {
    this.control.click();
  }

  sync() {
    this.control.dataset.variant = allowed(this.getAttribute('variant'), BUTTON_VARIANTS);
    this.control.dataset.size = allowed(this.getAttribute('size'), BUTTON_SIZES);
    this.control.disabled = this.disabled;
    const label = this.getAttribute('aria-label');
    if (label) {
      this.control.setAttribute('aria-label', label);
    } else {
      this.control.removeAttribute('aria-label');
    }
  }
}

/** Light DOM card container, styled by the global .gem-card rules. */
export class GemCard extends HTMLElement {
  static observedAttributes = ['variant'];

  connectedCallback() {
    this.classList.add('gem-card');
    this.sync();
  }

  attributeChangedCallback() {
    this.sync();
  }

  sync() {
    this.dataset.variant = allowed(this.getAttribute('variant'), CARD_VARIANTS);
  }
}

for (const [name, constructor] of [
  ['gem-button', GemButton],
  ['gem-card', GemCard],
]) {
  if (!customElements.get(name)) {
    customElements.define(name, constructor);
  }
}

/** Opens a native modal dialog, which provides focus trapping, Escape and focus restoration. */
export function openDialog(dialog) {
  if (!(dialog instanceof HTMLDialogElement)) {
    throw new TypeError('Expected a native <dialog> element');
  }
  if (!dialog.open) {
    dialog.showModal();
  }
}

/** Shows a message in a live region such as .gem-snackbar[role="status"]. */
export function notify(element, message) {
  element.textContent = message;
  element.hidden = false;
}

/** Toggles aria-pressed on a chip button and returns the new state. */
export function toggleChip(button) {
  const next = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(next));
  return next;
}
