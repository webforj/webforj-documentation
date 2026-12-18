---
sidebar_position: 1
title: Jerarquía de rutas
title_meta: Organize Java routes into parent-child trees
hide_giscus_comments: true
description: >-
  Organiza las rutas de webforJ en árboles padre-hijo con rutas de vista, rutas
  de layout, outlets y componentes anidados.
_i18n_title_hash: 9efa0a285cc1eb30cf7a63d79dc97170
_i18n_description_hash: 7382223dd1bfaa572d36732205d62653
_i18n_hash: 4bfc9c9d46d57c866c67a2baaf2e3c3a
---
<!-- vale off -->
import DocCardList from '@theme/DocCardList';

<!-- vale on -->

# Jerarquía de rutas

Las rutas están organizadas en una estructura jerárquica de árbol que permite a los desarrolladores definir diseños, gestionar vistas y renderizar componentes de manera dinámica en varias partes de la aplicación.

Los conceptos clave que encontrarás al construir una aplicación webforJ enrutada incluyen:

- **Jerarquía de Rutas**: Organiza las rutas en estructuras de padre-hijo para un desarrollo de UI modular.
- **Tipos de Rutas**: Las rutas se clasifican como **Rutas de Vista** o **Rutas de Diseño**, cada una con un propósito diferente.
- **Rutas Anidadas**: Las rutas pueden estar anidadas entre sí, permitiendo que los componentes padres rendericen componentes hijos en salidas designadas.
- **Salidas**: Componentes donde las vistas hijas se inyectan dinámicamente en los diseños de los padres.
- **Diseños**: Rutas especiales que envuelven componentes hijos sin contribuir a la URL, proporcionando elementos de UI compartidos como encabezados, pies de página o barras laterales.

## Temas {#topics}

<DocCardList className="topics-section" />
