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
import type { FlagDisplay } from '../web-components/ism-patient-search/flag-display';

type LogoPlacement = 'header' | 'watermark-center' | 'watermark-right';

/**
 * Set by the watermark start configurations in angular.json. Other builds do not
 * define it, so typeof avoids a ReferenceError and keeps the default below.
 */
declare const PORTAL_LOGO_PLACEMENT: LogoPlacement | undefined;

export const webappSettings: Readonly<{ flagDisplay: FlagDisplay; logoPlacement: LogoPlacement }> =
  {
    flagDisplay: 'auto',
    logoPlacement: typeof PORTAL_LOGO_PLACEMENT === 'undefined' ? 'header' : PORTAL_LOGO_PLACEMENT,
  };

export const WEBAPP_SETTINGS = new InjectionToken('webappSettings', {
  factory: () => webappSettings,
});
