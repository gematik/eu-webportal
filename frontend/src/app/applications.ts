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

import { InjectionToken } from '@angular/core';

export interface PortalApplication {
  readonly name: string;
  readonly route: `/${string}`;
}

interface ExampleApplication extends PortalApplication {
  readonly element: `portal-${string}`;
  readonly load: () => Promise<unknown>;
}

export const EXAMPLE_APPLICATION = new InjectionToken<ExampleApplication>('Example application');
export const exampleApplications: readonly ExampleApplication[] = [
  {
    name: 'Formular mit Vorschau',
    route: '/beispiele/formular',
    element: 'portal-example-form',
    load: () => import('../web-components/examples/example-form'),
  },
  {
    name: 'Filterbare Liste',
    route: '/beispiele/liste',
    element: 'portal-example-list',
    load: () => import('../web-components/examples/example-list'),
  },
  {
    name: 'Detailansicht',
    route: '/beispiele/details',
    element: 'portal-example-details',
    load: () => import('../web-components/examples/example-details'),
  },
  {
    name: 'Bestätigungsdialog',
    route: '/beispiele/dialog',
    element: 'portal-example-confirmation',
    load: () => import('../web-components/examples/example-confirmation'),
  },
];

export const applications: readonly PortalApplication[] = [
  { name: 'Internationale Patientensuche', route: '/patientensuche' },
  ...exampleApplications,
];
