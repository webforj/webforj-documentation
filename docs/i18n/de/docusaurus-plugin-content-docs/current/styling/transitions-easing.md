---
sidebar_position: 10
title: Übergänge und Easing
title_meta: Transition and easing tokens in webforJ
description: >-
  Animieren Sie UI-Änderungen mit konsistenten DWC-Dauer-Tokens und
  cubic-bezier-Easing-Kurven für natürlich wirkende Übergänge.
_i18n_title_hash: 69a0b34a7d2c7891737bf58cf112d3c3
_i18n_description_hash: 1ac2b00435c458a52a4b623472fb3b34
_i18n_hash: d99ffb6e3feed9642c483aab7b42d227
---
Übergangsvariablen werden verwendet, um konsistente Animationsdauern in Ihrer App bereitzustellen. Sie steuern, wie lange eine Animation benötigt, um abzuschließen.

### Beispiel {#example}

```css
.element {
  transition: background-color var(--dwc-transition-slow);
}
```

### Variablen {#variables}

| **Variable**              | **Standardwert**               |
|---------------------------|--------------------------------|
| `--dwc-transition-x-slow` | `1000ms`                      |
| `--dwc-transition-slow`   | `300ms`                       |
| `--dwc-transition-medium` | `250ms`                       |
| `--dwc-transition-fast`   | `150ms`                       |
| `--dwc-transition-x-fast` | `100ms`                       |
| `--dwc-transition`        | `var(--dwc-transition-medium)` |

<dwc-doc-transitions></dwc-doc-transitions>

---

## Easing {#easing}

Easing-Variablen definieren, wie sich Werte über die Zeit ändern, wodurch Übergänge natürlicher wirken.

### Beispiel {#example-1}

```css
.element {
  transition: transform var(--dwc-transition) var(--dwc-ease-inOutBack);
}
```

### Standard-Easings {#standard-easings}

Dies sind die allgemeine Easing-Kurven, die von den meisten Komponenten verwendet werden:

| **Variable** | **Cubic Bezier** |
|-------------|------------------|
| `--dwc-ease` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--dwc-ease-out` | `cubic-bezier(0, 0, 0.2, 1)` |
| `--dwc-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` |
| `--dwc-ease-outGlide` | `cubic-bezier(0.32, 0.72, 0, 1)` |

### Erweiterte Easings {#extended-easings}

| **Variable** | **Cubic Bezier** | **Testlink** |
|-------------|------------------|---------------|
| `--dwc-ease-inQuad` | `cubic-bezier(0.55, 0.085, 0.68, 0.53)` | [Testen](https://cubic-bezier.com/#0.55,0.085,0.68,0.53) |
| `--dwc-ease-outQuad` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | [Testen](https://cubic-bezier.com/#0.25,0.46,0.45,0.94) |
| `--dwc-ease-inOutQuad` | `cubic-bezier(0.455, 0.03, 0.515, 0.955)` | [Testen](https://cubic-bezier.com/#0.455,0.03,0.515,0.955) |
| `--dwc-ease-inCubic` | `cubic-bezier(0.55, 0.055, 0.675, 0.19)` | [Testen](https://cubic-bezier.com/#0.55,0.055,0.675,0.19) |
| `--dwc-ease-outCubic` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | [Testen](https://cubic-bezier.com/#0.215,0.61,0.355,1) |
| `--dwc-ease-inOutCubic` | `cubic-bezier(0.645, 0.045, 0.355, 1)` | [Testen](https://cubic-bezier.com/#0.645,0.045,0.355,1) |
| `--dwc-ease-inQuart` | `cubic-bezier(0.895, 0.03, 0.685, 0.22)` | [Testen](https://cubic-bezier.com/#0.895,0.03,0.685,0.22) |
| `--dwc-ease-outQuart` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | [Testen](https://cubic-bezier.com/#0.165,0.84,0.44,1) |
| `--dwc-ease-inOutQuart` | `cubic-bezier(0.77, 0, 0.175, 1)` | [Testen](https://cubic-bezier.com/#0.77,0,0.175,1) |
| `--dwc-ease-inQuint` | `cubic-bezier(0.755, 0.05, 0.855, 0.06)` | [Testen](https://cubic-bezier.com/#0.755,0.05,0.855,0.06) |
| `--dwc-ease-outQuint` | `cubic-bezier(0.23, 1, 0.32, 1)` | [Testen](https://cubic-bezier.com/#0.23,1,0.32,1) |
| `--dwc-ease-inOutQuint` | `cubic-bezier(0.86, 0, 0.07, 1)` | [Testen](https://cubic-bezier.com/#0.86,0,0.07,1) |
| `--dwc-ease-inExpo` | `cubic-bezier(0.95, 0.05, 0.795, 0.035)` | [Testen](https://cubic-bezier.com/#0.95,0.05,0.795,0.035) |
| `--dwc-ease-outExpo` | `cubic-bezier(0.19, 1, 0.22, 1)` | [Testen](https://cubic-bezier.com/#0.19,1,0.22,1) |
| `--dwc-ease-inOutExpo` | `cubic-bezier(1, 0, 0, 1)` | [Testen](https://cubic-bezier.com/#1,0,0,1) |
| `--dwc-ease-inCirc` | `cubic-bezier(0.6, 0.04, 0.98, 0.335)` | [Testen](https://cubic-bezier.com/#0.6,0.04,0.98,0.335) |
| `--dwc-ease-outCirc` | `cubic-bezier(0.075, 0.82, 0.165, 1)` | [Testen](https://cubic-bezier.com/#0.075,0.82,0.165,1) |
| `--dwc-ease-inOutCirc` | `cubic-bezier(0.785, 0.135, 0.15, 0.86)` | [Testen](https://cubic-bezier.com/#0.785,0.135,0.15,0.86) |
| `--dwc-ease-inBack` | `cubic-bezier(0.36, 0, 0.66, -0.56)` | [Testen](https://cubic-bezier.com/#0.36,0,0.66,-0.56) |
| `--dwc-ease-outBack` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | [Testen](https://cubic-bezier.com/#0.34,1.56,0.64,1) |
| `--dwc-ease-inOutBack` | `cubic-bezier(0.68, -0.6, 0.32, 1.6)` | [Testen](https://cubic-bezier.com/#0.68,-0.6,0.32,1.6) |

---

## Reduzierte Bewegung {#reduced-motion}

webforJ respektiert die "Bewegung reduzieren"-Zugänglichkeitspräferenz des Benutzers. Wenn sie auf Betriebssystemebene aktiviert ist, deaktiviert webforJ automatisch nicht wesentliche Animationen in allen Komponenten. Es ist kein Java-Code erforderlich.

:::info OS-Ebene Einstellungen für reduzierte Bewegung
Wo Benutzer die Präferenz aktivieren:

- **Windows 10/11**: Einstellungen > Erleichterung des Zugangs > Anzeige > Animationen in Windows anzeigen
- **macOS**: Systemeinstellungen > Bedienungshilfen > Anzeige > Bewegung reduzieren
- **iOS**: Einstellungen > Bedienungshilfen > Bewegung > Bewegung reduzieren
- **Android**: Einstellungen > Bedienungshilfen > Animationen entfernen
:::
