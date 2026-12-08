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

import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { EXAMPLE_APPLICATION } from './applications';

@Component({
  selector: 'app-example-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 class="gem-text-headline-large">{{ application.name }}</h1>
    <div #mount></div>
    <a class="gem-button" data-variant="outlined" data-size="small" routerLink="/">Zur Übersicht</a>
  `,
  styles: `
    :host {
      display: grid;
      gap: 1.5rem;
      max-width: var(--portal-content-width);
      margin-inline: auto;
    }
    h1 {
      margin: 0;
    }
    a {
      justify-self: start;
    }
  `,
})
export class ExamplePage implements AfterViewInit {
  protected readonly application = inject(EXAMPLE_APPLICATION);
  private readonly mount = viewChild.required<ElementRef<HTMLElement>>('mount');

  ngAfterViewInit(): void {
    this.mount().nativeElement.appendChild(document.createElement(this.application.element));
  }
}
