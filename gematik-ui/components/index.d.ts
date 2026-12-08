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

export { componentStyles } from './styles.js';

export type GemButtonVariant = 'filled' | 'outlined' | 'text' | 'elevated';
export type GemButtonSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
export type GemCardVariant = 'outlined' | 'filled' | 'elevated';

/** Button with a native button in Shadow DOM. Not a form submitter. */
export declare class GemButton extends HTMLElement {
  static observedAttributes: string[];
  disabled: boolean;
}

/** Light DOM card container. */
export declare class GemCard extends HTMLElement {
  static observedAttributes: string[];
}

export declare function openDialog(dialog: HTMLDialogElement): void;
export declare function notify(element: HTMLElement, message: string): void;
export declare function toggleChip(button: HTMLElement): boolean;

declare global {
  interface HTMLElementTagNameMap {
    'gem-button': GemButton;
    'gem-card': GemCard;
  }
}
