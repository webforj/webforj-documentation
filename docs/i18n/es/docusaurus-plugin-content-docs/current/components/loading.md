---
title: Cargando
title_meta: Java loading overlay with spinner and backdrop
sidebar_position: 65
description: >-
  Superpón un contenedor padre con el componente Loading para bloquear la
  interacción durante tareas asíncronas y personalizar el fondo y el indicador
  de carga.
_i18n_title_hash: 16bfbf9c462762cf1cba4134ec53c504
_i18n_description_hash: 3153465ac2b1548f475a4d7a7b420ad0
_i18n_hash: 6e4493f64eb29033ed8a5d594accdb33
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-loading" />
<DocChip chip='since' label='24.10' />
<JavadocLink type="loading" location="com/webforj/component/loading/Loading" top='true'/>

El componente `Loading` muestra una superposición en un componente o área específica, señalando que una operación está en progreso y bloqueando temporalmente la interacción. Funciona bien para tareas como la carga de datos, cálculos o procesos en segundo plano. Para procesos globales de toda la aplicación, el componente [`BusyIndicator`](../components/busyindicator) cubre toda la interfaz.

<!-- INTRO_END -->

Inicializar un componente `Loading` sin ninguna configuración adicional muestra un spinner sobre su contenido padre. Pasa un mensaje, como en el ejemplo a continuación, cuando el proceso necesita más contexto.

<ComponentDemo
path='/webforj/loadingdemo'
files={[
  'src/main/java/com/webforj/samples/views/loading/LoadingDemoView.java',
  'src/main/frontend/css/loadingstyles/loadingdemo.css',
]}
height='300px'
/>

## Alcance {#scoping}

El componente `Loading` en webforJ puede limitarse a un contenedor padre específico, como un `Div`, asegurando que solo bloquee la interacción del usuario dentro de ese elemento. Por defecto, el componente `Loading` es relativo a su padre, lo que significa que se superpone al componente padre en lugar de a toda la aplicación.

Para limitar el componente `Loading` a su padre, simplemente añade el componente `Loading` al contenedor padre. Por ejemplo, si lo añades a un `Div`, la superposición de carga se aplica solo a ese `Div`:

```java
Div parentDiv = new Div();
parentDiv.setStyle("position", "relative");
Loading loading = new Loading();
parentDiv.add(loading);
loading.open();  // Loading solo bloqueará la interacción dentro de parentDiv
```

## Fondo {#backdrop}

El componente `Loading` en webforJ te permite mostrar un fondo para bloquear la interacción del usuario mientras un proceso está en curso. Por defecto, el componente habilita el fondo, pero tienes la opción de desactivarlo si es necesario.

Para el componente `Loading`, el fondo es visible por defecto. Puedes habilitarlo explícitamente o desactivarlo utilizando el método `setBackdropVisible()`:

```java
Loading loading = new Loading();
loading.setBackdropVisible(false);  // Desactiva el fondo
loading.open();
```
:::info Fondo desactivado
Incluso cuando desactivas el fondo, el componente `Loading` continúa bloqueando la interacción del usuario para asegurar que el proceso subyacente se complete sin interrupciones. El fondo simplemente controla la superposición visual, no el comportamiento de bloqueo de interacción.
:::

## `Spinner` {#spinner}

El componente `Loading` en webforJ incluye un `Spinner` que indica visualmente que una operación en segundo plano está en progreso. Puedes personalizar este spinner con varias opciones, incluido su tamaño, velocidad, dirección, tema y visibilidad.

Aquí tienes un ejemplo de cómo puedes personalizar el spinner dentro de un componente `Loading`:

<ComponentDemo
path='/webforj/loadingspinnerdemo'
files={[
  'src/main/java/com/webforj/samples/views/loading/LoadingSpinnerDemoView.java',
]}
height='300px'
/>

## Casos de uso {#use-cases}
- **Recuperación de Datos**
   Al recuperar datos de un servidor o API, el componente `Loading` superpone una sección específica de la UI, como una tarjeta o formulario, para informar a los usuarios que el sistema está trabajando en segundo plano. Esto es ideal cuando deseas mostrar el progreso en solo una parte de la pantalla sin bloquear toda la interfaz.

- **Carga de Contenido en Tarjetas/Secciones**
   El componente `Loading` se puede limitar a áreas específicas de una página, como tarjetas individuales o contenedores. Esto es útil cuando deseas indicar que una sección particular de la UI todavía se está cargando mientras permites a los usuarios interactuar con otras partes de la página.

- **Envíos Complejos de Formularios**
   Para envíos de formularios más largos donde la validación o el procesamiento lleva tiempo, el componente `Loading` proporciona retroalimentación visual a los usuarios, asegurándoles que su entrada está siendo procesada activamente.

## Estilización {#styling}

<TableBuilder name="Loading" />
