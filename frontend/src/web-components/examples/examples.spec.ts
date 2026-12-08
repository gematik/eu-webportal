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

import type { LitElement } from 'lit';
import './example-form';
import './example-list';
import './example-details';
import './example-confirmation';

async function mount(tag: string) {
  const element = document.createElement(tag) as LitElement;
  document.body.append(element);
  await element.updateComplete;
  return { element, root: element.shadowRoot! };
}

describe('standalone example applications', () => {
  afterEach(() => document.body.replaceChildren());

  it('previews the submitted title as text, not markup', async () => {
    const { element, root } = await mount('portal-example-form');
    root.querySelector('input')!.value = ' <b>Beispiel</b> ';
    root.querySelector('form')!.requestSubmit();
    await element.updateComplete;
    expect(root.querySelector('[role=status]')?.textContent).toBe('Vorschau: <b>Beispiel</b>');
    expect(root.querySelector('b')).toBeNull();
  });

  it('filters entries without case sensitivity and announces an empty result', async () => {
    const { element, root } = await mount('portal-example-list');
    const field = root.querySelector('input')!;
    field.value = ' KATALOG ';
    field.dispatchEvent(new Event('input'));
    await element.updateComplete;
    expect([...root.querySelectorAll('li')].map((item) => item.textContent)).toEqual([
      'Anwendungskatalog',
    ]);
    field.value = 'XYZ';
    field.dispatchEvent(new Event('input'));
    await element.updateComplete;
    expect(root.querySelector('li')).toBeNull();
    expect(root.querySelector('[role=status]')?.textContent).toContain('Keine passenden Einträge');
  });

  it('displays the details belonging to the selected template', async () => {
    const { element, root } = await mount('portal-example-details');
    expect(root.querySelector('h2')?.textContent).toBe('Kurznotiz');
    const select = root.querySelector('select')!;
    select.value = 'Checkliste';
    select.dispatchEvent(new Event('change'));
    await element.updateComplete;
    expect(root.querySelector('h2')?.textContent).toBe('Checkliste');
    expect(root.querySelector('dd')?.textContent).toBe('5');
  });

  it('only completes the example after explicit confirmation', async () => {
    const { element, root } = await mount('portal-example-confirmation');
    const trigger = root.querySelector('button')!;
    const dialog = root.querySelector('dialog')!;
    dialog.showModal = vi.fn();
    dialog.close = vi.fn();
    const [cancel, confirm] = dialog.querySelectorAll('button');
    trigger.click();
    expect(dialog.showModal).toHaveBeenCalledOnce();
    cancel.click();
    expect(dialog.close).toHaveBeenCalledOnce();
    expect(root.querySelector('[role=status]')?.textContent).toBe('Vorgang offen.');
    trigger.click();
    confirm.click();
    await element.updateComplete;
    expect(root.querySelector('[role=status]')?.textContent).toBe('Vorgang abgeschlossen.');
    trigger.click();
    await element.updateComplete;
    expect(root.querySelector('[role=status]')?.textContent).toBe('Vorgang offen.');
  });
});
