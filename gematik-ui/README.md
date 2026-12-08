# gematik-ui-local 0.3.0

Inoffizielle, frameworkunabhängige Übergangsbibliothek auf Basis von Material Design 3. Kein offizielles gematik-Paket. Sie ersetzt das frühere Carbon-Styling im EU-Webportal, bis die offizielle gematik Komponentenbibliothek verfügbar ist. Keine Carbon-Definitionen übernommen.

## Farben und Werte

- Farbschema: mit den Material Color Utilities 0.3.0 (Google, Apache-2.0) aus der Seed-Farbe #2B6CB0 erzeugt. Das ist gematik Blau 01 (RGB 43/108/176) aus dem gematik E-Rezept Markenleitfaden (Februar 2025), Seite 5. Variante Tonal Spot, Light, Kontraststufe 0. Ergebnis zum Beispiel Primary #39608F, Surface #F8F9FF.
- Typografie, Formen, Button-Größen und Elevation: Werte der Material 3 Spezifikation, Schrift Roboto.
- Font theme Bold nutzt den CSS-Standardwert 700. Abweichende interne Schriftwerte gehören nicht in die öffentliche Basis.
- Das Farbschema ist eine öffentliche Annäherung an das gematik Design. Interne Builds können über dieselben `--gem-*` Variablen ein anderes Farbschema legen, ohne Komponenten zu ändern.

Die Version der Material Color Utilities ist exakt auf 0.3.0 fixiert. Eine andere Version kann andere Farbwerte liefern. Bei abweichender installierter Version bricht der Generator ab. Ein Upgrade erfordert eine bewusste Neugenerierung und Prüfung der Farbänderungen.

Öffentliche Farbquelle: [gematik E-Rezept Markenleitfaden, Februar 2025](https://www.gematik.de/media/gematik/Medien/Newsroom/Mediaservice/E-Rezept/gematik_Markenleitfaden_E-Rezept_web_20250206.pdf).
Der Seed wird unabhängig vom Designexport verarbeitet. Die öffentliche Verfügbarkeit des Leitfadens ersetzt keine Freigabe zur Veröffentlichung der Anwendung und ihrer Assets.

## Befehle

`npm ci` ist nur für `generate` und `check` nötig. Tests und Einbindung brauchen keine Abhängigkeiten.

| Befehl | Zweck |
|---|---|
| `npm run generate` | Abgeleitete Dateien neu erzeugen |
| `npm run check` | Fehlschlag, wenn abgeleitete Dateien veraltet sind |
| `npm test` | Farbschema-, Generator- und Paketprüfungen |

## Verzeichnisse

| Pfad | Herkunft | Bearbeitung |
|---|---|---|
| `styles/color-light.css` | von `scripts/generate-color-theme.mjs` aus der Seed-Farbe erzeugt | `npm run generate` |
| `styles/typography.css`, `components/styles.js` | von `scripts/generate.mjs` erzeugt | `npm run generate` |
| `styles/typescale.css`, `shape.css`, `font-theme.css`, `button-sizes.css`, `elevation.css` | Material 3 Spezifikation | manuell |
| `styles/components.css` | manuell, nur Tokens, keine Farbliterale | manuell |
| `components/index.js`, `*.d.ts` | manuell | manuell |
| `scripts/`, `tests/` | manuell | manuell |

## Einbindung

Paketexporte:

| Export | Inhalt |
|---|---|
| `gematik-ui-local` | `gem-button`, `gem-card`, `openDialog`, `notify`, `toggleChip`, `componentStyles` |
| `gematik-ui-local/styles` | `componentStyles`: Komponenten, Größen und Typografie als String für Shadow DOM |
| `gematik-ui-local/ui-light.css` | Light-Theme und Komponenten (empfohlen) |
| `gematik-ui-local/theme-light.css` | nur Tokens |

Im EU-Webportal erfolgt die Einbindung zentral über `angular.json` (`ui-light.css`) und `frontend/src/design-system/index.ts` (Shadow-DOM-Styles). Fachkomponenten importieren das Paket nicht direkt.

```html
<body class="gem-ui">
  <gem-button variant="filled" size="medium">Weiter</gem-button>
  <label class="gem-field">
    <span class="gem-field-label">Versichertennummer</span>
    <input name="insurance" required aria-describedby="insurance-help" />
    <small id="insurance-help" class="gem-supporting-text">Nur fiktive Testdaten.</small>
  </label>
  <button class="gem-button" data-size="small" type="submit">Prüfen</button>
</body>
```

`gem-button` ist ein Custom Element mit nativem Button im Shadow DOM: `variant` (filled, outlined, text, elevated), `size` (xsmall, small, medium, large, xlarge), `disabled`, `aria-label`. Es ist kein Formular-Submitter. Für Formulare `<button class="gem-button">` mit `data-variant` und `data-size` verwenden.

CSS-Klassen auf nativen Elementen: `gem-button`, `gem-field`, `gem-field-label`, `gem-field-control`, `gem-supporting-text`, `gem-choice`, `gem-switch`, `gem-menu`, `gem-menu-item`, `gem-card`, `gem-dialog`, `gem-actions`, `gem-nav`, `gem-progress`, `gem-snackbar`, `gem-chip` sowie `gem-text-<rolle>-<größe>` für die 15 Typescale-Rollen.

## Vorläufige Annahmen

- Hover, Pressed, Focus und Disabled nutzen M3-State-Layer (8, 10 und 16 Prozent) und sind vorläufig.
- Das Token `add-ons-section-background` entspricht `surface-container-low`. Dafür gibt es keine M3 Vorgabe.
- Textfeld: Label statisch über dem Feld, kein Floating Label.
- Checkbox und Radio: native Controls mit `accent-color`, Darstellung je Browser leicht unterschiedlich.
- Dialog, Navigation, Snackbar, Progress und Chips sind funktionale Annäherungen.
- Keine Schriftdateien und keine Icons enthalten. Roboto muss lokal installiert sein oder lizenzkonform eingebunden werden, sonst Arial. Keine CDN-Aufrufe.
- Keine vollständige WCAG- oder BITV-Prüfung. Die Tests prüfen Kontraste der wichtigsten Farbpaare (Text mindestens 4,5:1, Outline mindestens 3:1).

Die offizielle gematik Komponentenbibliothek soll dieses Paket später ersetzen. Die `--gem-*` Variablennamen und die Klassen sind die Austauschschnittstelle.