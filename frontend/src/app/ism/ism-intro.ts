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

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Einstiegsseite fuer die Einloesung europaeischer E-Rezepte. */
@Component({
  selector: 'app-ism-intro',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-labelledby="intro-heading">
      <h1 id="intro-heading" class="gem-text-headline-large">E-Rezept-Einlösung</h1>
      <p class="gem-text-title-large">
        Einlösung von europäischen E-Rezepten über das Apothekenportal
      </p>
      <a class="gem-button" data-size="medium" routerLink="/patientensuche/suche"
        >Patientensuche starten <span aria-hidden="true">→</span></a
      >
    </section>
  `,
  styles: `
    :host {
      display: block;
      max-width: var(--portal-content-width);
      margin-inline: auto;
    }
    h1 {
      margin: 0;
    }
    p {
      margin: 0.5rem 0 0;
      color: var(--gem-m3-schemes-on-surface-variant);
    }
    a {
      margin-top: 7rem;
    }
    @media (max-width: 40rem) {
      h1 {
        font-size: var(--gem-typescale-static-headline-small-size);
        line-height: var(--gem-typescale-static-headline-small-line-height);
      }
      p {
        font-size: var(--gem-typescale-static-body-large-size);
        line-height: var(--gem-typescale-static-body-large-line-height);
      }
      a {
        margin-top: 4rem;
      }
    }
  `,
})
export class IsmIntro {}
