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

import { Routes } from '@angular/router';
import { EXAMPLE_APPLICATION, exampleApplications } from './applications';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'EU-Webportal',
    loadComponent: () => import('./home/home').then((module) => module.Home),
  },
  {
    path: 'patientensuche',
    title: 'E-Rezept-Einlösung | EU-Webportal',
    loadComponent: () => import('./ism/ism-intro').then((module) => module.IsmIntro),
  },
  {
    path: 'patientensuche/suche',
    title: 'Internationale Patientensuche | EU-Webportal',
    loadComponent: () => import('./ism/ism-page').then((module) => module.IsmPage),
  },
  {
    path: 'patientensuche/:country',
    title: 'Patientensuche | EU-Webportal',
    loadComponent: () => import('./ism/ism-page').then((module) => module.IsmPage),
  },
  ...exampleApplications.map((application) => ({
    path: application.route.slice(1),
    title: `${application.name} | EU-Webportal`,
    providers: [{ provide: EXAMPLE_APPLICATION, useValue: application }],
    loadComponent: async () => {
      const [host] = await Promise.all([import('./example-page'), application.load()]);
      return host.ExamplePage;
    },
  })),
];
