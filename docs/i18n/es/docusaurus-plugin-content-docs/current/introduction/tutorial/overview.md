---
title: Descripción general
title_meta: Java web app tutorial with Spring Boot
description: >-
  Sigue un tutorial de seis pasos para crear una aplicación de gestión de
  clientes con webforJ y Spring Boot, añadiendo enrutamiento, vinculación de
  datos y diseño.
hide_giscus_comments: true
_i18n_title_hash: 3b878279a04dc47d60932cb294d96259
_i18n_description_hash: f70c3af39a72655b0a92dd46905d7b89
_i18n_hash: afa15cff5443cd3aab487ad1c8e8b0de
---
Este tutorial paso a paso te guía a través del proceso de construcción de una aplicación de gestión de clientes utilizando webforJ y Spring Boot. Te enseña cómo crear una interfaz moderna y fácil de usar para ver, agregar y editar datos de clientes.

Cada paso introduce nuevos conceptos y resulta en una aplicación de Spring Boot ejecutable (JAR). Puedes lanzar tu aplicación localmente usando Maven e interactuar con ella en un navegador web. Con esta configuración, obtienes un ciclo de desarrollo rápido con empaquetado de frontend y un modelo de despliegue listo para producción, utilizando el servidor embebido de Spring Boot.

No se necesita experiencia previa en Spring Boot o webforJ, pero deberías tener un conocimiento básico de Java y Maven para aprovechar al máximo este tutorial. Este tutorial cubrirá conceptos de Spring a medida que surjan, pero aquellos interesados en una comprensión más profunda de Spring pueden visitar la [documentación principal de Spring](https://spring.io/learn) y la documentación de Spring sobre [Spring Boot](https://docs.spring.io/spring-boot/index.html).

## Conceptos del tutorial {#tutorial-concepts}

La primera parte del tutorial se dedica a [la configuración del proyecto](/docs/introduction/tutorial/project-setup) para preparar tu entorno de Spring Boot + webforJ. Luego, los siguientes pasos introducen nuevas características y avanzan tu proyecto. Siguiendo, obtendrás una comprensión clara de cómo evoluciona una aplicación a medida que implementas características.

Cada paso tiene una aplicación ejecutable correspondiente disponible en GitHub:

| Paso | Documentación | GitHub |
| ----- | ----- | ----- |
| 1 | [Creando una Aplicación Básica](/docs/introduction/tutorial/creating-a-basic-app)                               | [Aplicación del Paso 1](https://github.com/webforj/webforj-tutorial/tree/main/1-creating-a-basic-app)
| 2 | [Trabajando con Datos](/docs/introduction/tutorial/working-with-data)                                     | [Aplicación del Paso 2](https://github.com/webforj/webforj-tutorial/tree/main/2-working-with-data)
| 3 | [Routing y Compuestos](/docs/introduction/tutorial/routing-and-composites)                           | [Aplicación del Paso 3](https://github.com/webforj/webforj-tutorial/tree/main/3-routing-and-composites)
| 4 | [Observadores y Parámetros de Ruta](/docs/introduction/tutorial/observers-and-route-parameters)           | [Aplicación del Paso 4](https://github.com/webforj/webforj-tutorial/tree/main/4-observers-and-route-parameters)
| 5 | [Validación y Vinculación de Datos](/docs/introduction/tutorial/validating-and-binding-data)                 | [Aplicación del Paso 5](https://github.com/webforj/webforj-tutorial/tree/main/5-validating-and-binding-data)
| 6 | [Integrando un Diseño de Aplicación](/docs/introduction/tutorial/integrating-an-app-layout)                     | [Aplicación del Paso 6](https://github.com/webforj/webforj-tutorial/tree/main/6-integrating-an-app-layout)

## Requisitos previos {#prerequisites}

Deberías tener las siguientes herramientas/recursos en tu máquina de desarrollo:

- Java 21 o 25
- Maven
- Un IDE de Java
- Git (recomendado pero no obligatorio)

:::info requisitos previos de webforJ
Consulta el [artículo de requisitos previos](/docs/introduction/prerequisites) para obtener una descripción más detallada de las herramientas necesarias para tu entorno de desarrollo.
:::

<DocCardList className="topics-section" />
