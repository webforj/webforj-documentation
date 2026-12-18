---
sidebar_position: 7
title: Varjot
title_meta: Shadow tokens for Java web app styling
description: >-
  Luo elementeille kerroksellisuutta DWC:n box-shadow-asteikolla xs:stä 2xl:ään.
  Varjot mukautuvat automaattisesti vaaleaan ja tummaan tilaan.
_i18n_title_hash: dde98fa66ef8081029ffb8f24d643c89
_i18n_description_hash: 7df2812ce68443fa138e9f5942ad4039
_i18n_hash: 423494230ee54caa83fec778e905871b
---
Varjostusominaisuudet lisäävät varjotehosteita elementin kehän ympärille. Varjostukset merkitsevät käyttöliittymässä päällekkäin olevia kohteita.

Varjostukset sopeutuvat automaattisesti sekä vaaleisiin että tummiin teemoihin, ja ne näyttävät voimakkaammilta tummassa tilassa paremman näkyvyyden saavuttamiseksi.

### Esimerkki {#example}

```css
.element {
  box-shadow: var(--dwc-shadow-xl);
}
```

### Muuttujat {#variables}

| **Muuttuja**       | **Kuvaus**                           |
|--------------------|---------------------------------------|
| `--dwc-shadow-xs`  | Erittäin pieni varjo (1 kerros)      |
| `--dwc-shadow-s`   | Pieni varjo (2 kerrosta)             |
| `--dwc-shadow-m`   | Keskikokoinen varjo (3 kerrosta, oletus) |
| `--dwc-shadow-l`   | Suuri varjo (4 kerrosta)             |
| `--dwc-shadow-xl`  | Erittäin suuri varjo (5 kerrosta)   |
| `--dwc-shadow-2xl` | Kaksois-erittäin suuri varjo (6 kerrosta) |
| `--dwc-shadow`     | `var(--dwc-shadow-m)`                |

<dwc-doc-shadows></dwc-doc-shadows>
