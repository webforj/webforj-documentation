---
title: "craftforJ configuration"
title_meta: "Configure the craftforJ development tool"
sidebar_label: "Configuration"
sidebar_position: 8
description: "Every craftforJ property for webforj.conf or application.properties, with its type and default, and what changes when you turn each feature off."
---

craftforJ is configured in `webforj.conf`. The property names are the same on [Spring](/docs/integrations/spring/overview), so set them in `application.properties` if that's where your configuration lives.

## Required properties {#required-properties}

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| **`webforj.debug`** | Boolean | `false` | Enables debug mode. craftforJ requires it |
| **`webforj.devtools.craftforj.enabled`** | Boolean | `false` | Enables craftforJ |

Both properties must be enabled. See [Security](/docs/craftforj/security#two-required-settings) for why craftforJ requires two settings rather than one

## Access {#access}

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| **`webforj.devtools.craftforj.hosts-allowed`** | List or String | loopback only | Client addresses allowed beyond the machine running the app |

By default, only a browser on the same machine as the app can reach craftforJ. To allow other machines, list their addresses. An entry ending in `*` matches a prefix, and a single `*` removes the restriction entirely

```ini title="webforj.conf"
webforj.devtools.craftforj.hosts-allowed = ["192.168.1.42", "10.0.0.*"]
```

:::warning A wildcard allows anyone who can reach your app
craftforJ reads and writes your project sources. Only use `*` on a network where you're certain who can reach the port, such as a container that only you use. Never use it on a shared network.
:::

## Project root {#project-root}

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| **`webforj.devtools.project-root`** | String | detected | The directory your sources live in |

craftforJ determines where your project is from how the app was started. Unusual project layouts and some container setups defeat that detection. If [App info](/docs/craftforj/app-info) reports the wrong project root, set it here

```ini title="webforj.conf"
webforj.devtools.project-root = "/home/me/projects/my-app"
```

On Spring, set the same key in `application.properties`.

:::info Renamed in 26.03
This setting was previously `webforj.devtools.craftforj.project-root`. The old key still works as a fallback, but it's deprecated and logs a warning when used. If both keys are set, `webforj.devtools.project-root` takes precedence.
:::

## Feature flags {#feature-flags}

Each of these is enabled by default. Turning one off narrows what craftforJ is allowed to do.

| Property | Turning it off removes |
|----------|------------------------|
| **`webforj.devtools.craftforj.source-changes`** | Writing property changes back to Java, and changing route access |
| **`webforj.devtools.craftforj.stylesheet-changes`** | Saving themes and styles into your stylesheet |
| **`webforj.devtools.craftforj.ai.enabled`** | The AI assistant |
| **`webforj.devtools.craftforj.ai.freeform-changes`** | The assistant writing Java of its own |

Turning off a flag turns the feature off for everyone using that app. The craftforJ settings are per developer and can only narrow further, so a developer can't switch a capability back on that the app switched off.

:::info Features you turn off stay visible
When a flag is off, the control remains in craftforJ and is marked as unsupported by the connected app.
:::

:::warning In production
Leave `webforj.devtools.craftforj.enabled` unset. See [Security](/docs/craftforj/security#in-production) for the full checklist.
:::
