---
title: 概览
title_meta: Java web app tutorial with Spring Boot
description: 按照六个步骤，使用 webforJ 和 Spring Boot 构建客户管理应用，并添加路由、数据绑定和布局。
hide_giscus_comments: true
_i18n_title_hash: 3b878279a04dc47d60932cb294d96259
_i18n_description_hash: f70c3af39a72655b0a92dd46905d7b89
_i18n_hash: afa15cff5443cd3aab487ad1c8e8b0de
---
本分步教程引导您通过使用 webforJ 和 Spring Boot 构建客户管理应用程序的过程。它教您如何创建一个现代、用户友好的界面，用于查看、添加和编辑客户数据。

每个步骤引入新的概念，并生成一个可运行的 Spring Boot 应用程序（JAR）。您可以使用 Maven 在本地启动您的应用程序，并在 Web 浏览器中与之互动。通过这种设置，您将获得快速的开发周期，前端打包以及使用 Spring Boot 内嵌服务器的生产就绪部署模型。

不需要先前的 Spring Boot 或 webforJ 经验，但您应该对 Java 和 Maven 有基本了解，以便充分利用本教程。该教程将在相关内容中介绍 Spring 概念，但对 Spring 有深入了解兴趣的读者可以访问 [Spring 的主要文档](https://spring.io/learn) 和关于 [Spring Boot 的文档](https://docs.spring.io/spring-boot/index.html)。

## 教程概念 {#tutorial-concepts}

本教程的第一部分专注于 [项目设置](/docs/introduction/tutorial/project-setup)，以准备您的 Spring Boot + webforJ 环境。接下来的步骤将介绍新特性并推动您的项目前进。通过跟随教程，您将清楚了解应用程序如何随着您实现功能而演变。

每个步骤都有相应的可运行应用程序可在 GitHub 上找到：

| 步骤 | 文档 | GitHub |
| ----- | ----- | ----- |
| 1 | [创建基本应用](/docs/introduction/tutorial/creating-a-basic-app)                               | [步骤 1 应用](https://github.com/webforj/webforj-tutorial/tree/main/1-creating-a-basic-app)
| 2 | [处理数据](/docs/introduction/tutorial/working-with-data)                                     | [步骤 2 应用](https://github.com/webforj/webforj-tutorial/tree/main/2-working-with-data)
| 3 | [路由和组合](/docs/introduction/tutorial/routing-and-composites)                           | [步骤 3 应用](https://github.com/webforj/webforj-tutorial/tree/main/3-routing-and-composites)
| 4 | [观察者和路由参数](/docs/introduction/tutorial/observers-and-route-parameters)           | [步骤 4 应用](https://github.com/webforj/webforj-tutorial/tree/main/4-observers-and-route-parameters)
| 5 | [验证和绑定数据](/docs/introduction/tutorial/validating-and-binding-data)                 | [步骤 5 应用](https://github.com/webforj/webforj-tutorial/tree/main/5-validating-and-binding-data)
| 6 | [集成应用布局](/docs/introduction/tutorial/integrating-an-app-layout)                     | [步骤 6 应用](https://github.com/webforj/webforj-tutorial/tree/main/6-integrating-an-app-layout)

## 先决条件 {#prerequisites}

您应该在开发机器上准备以下工具/资源：

- Java 21 或 25
- Maven
- 一个 Java IDE
- Git（推荐但不是必需）

:::info webforJ 先决条件
查看 [先决条件文章](/docs/introduction/prerequisites)，以获取有关开发环境所需工具的更详细概述。
:::

<DocCardList className="topics-section" />
