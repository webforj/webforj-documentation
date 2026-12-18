---
title: Toast
title_meta: Java toast notifications with actions and stacking
sidebar_position: 140
description: 使用 Toast 组件显示临时通知，并通过 Toast.show 或 open 配置显示时长、主题和位置。
_i18n_title_hash: 5109e5186f58eddfd59aab2a43505faf
_i18n_description_hash: 9d9e6834c4851439947bd51b14cc7ff7
_i18n_hash: 3cec744fd7d9d3a5070abe11525a3b65
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-toast" />
<DocChip chip='since' label='24.10' />
<JavadocLink type="toast" location="com/webforj/component/toast/Toast" top='true'/>

`Toast` 是一种小型临时通知，用于向用户反馈某项操作或事件。Toast 会显示成功确认、警告或错误等消息，不会中断当前工作流程，并会在指定时间后自动消失。

<!-- INTRO_END -->

`Toast.show()` 方法会创建一个 `Toast`，将其添加到 `Frame`，并通过一行代码显示出来。传入参数即可配置要显示的 `Toast`：

```java
Toast.show("Operation completed successfully!", Theme.SUCCESS);
```

如果需要更精细地控制组件，也可以使用标准构造函数创建 `Toast`，再调用 `open()` 方法显示它。

```java
Toast toast = new Toast("Operation completed successfully!", 3000, Theme.SUCCESS, Placement.TOP);
toast.open();
```

:::tip 自动清理
通过 `Toast.show()` 显示的 `Toast` 会在关闭后自动销毁。通过构造函数创建的 `Toast` 不会自动销毁，因此不再需要时请调用 `close()`。
:::

<ComponentDemo
path='/webforj/toast'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

:::info 默认行为
与其他组件不同，`Toast` 不需要显式添加到 `Frame` 等容器中。调用 `open()` 方法时，`Toast` 会自动附加到第一个应用 `Frame`。
:::

Toast 用途广泛，可提供适时且不打扰用户的实时反馈。例如：

- **实时反馈**：用于表单提交、数据保存或错误等操作。
- **可自定义主题**：区分成功、错误、警告或信息类消息。
- **灵活的放置位置**：可在屏幕的不同区域显示通知，而不中断用户的工作流程。

## 持续时间 {#duration}

你可以根据需要配置 `Toast` 通知，使其在指定时间后消失，或一直显示在屏幕上，直到用户将其关闭。可以使用 `setDuration()` 方法自定义持续时间，也可以直接向构造函数或 `show()` 方法传入持续时间参数。

:::info 默认持续时间
默认情况下，`Toast` 会在 5000 毫秒后自动关闭。
:::

```java
Toast toast = new Toast("Sample Notification");
toast.setDuration(10000);
toast.open();
```

### 持续显示的 Toast {#persistent-toasts}

将持续时间设为负数即可创建持续显示的 `Toast`。这类 `Toast` 通知不会自动关闭，适用于重要警报，或需要用户进行交互或确认的情况。

:::caution
使用持续显示的 `Toast` 通知时请务必谨慎，并确保用户能够关闭通知。用户确认通知或完成所需交互后，调用 `close()` 方法隐藏 `Toast`。
:::

```java
Toast toast = new Toast("Operation completed successfully!", -1, Theme.SUCCESS, Placement.TOP);
toast.open();
```

## 放置位置 {#placement}

使用 webforJ 的 `Toast` 组件，你可以根据应用的设计和可用性需求，选择通知在屏幕上的显示位置。默认情况下，`Toast` 通知显示在屏幕底部中央。

你可以使用 `setPlacement` 方法设置 Toast 通知的 `placement`，并通过 `Toast.Placement` 枚举指定以下值之一：

- **BOTTOM**：将通知放置在屏幕底部中央。
- **BOTTOM_LEFT**：将通知放置在屏幕左下角。
- **BOTTOM_RIGHT**：将通知放置在屏幕右下角。
- **CENTER**：将通知放置在屏幕中央。
- **TOP**：将通知放置在屏幕顶部中央。
- **TOP_LEFT**：将通知放置在屏幕左上角。
- **TOP_RIGHT**：将通知放置在屏幕右上角。

这些选项让你可以根据应用的设计和可用性需求，控制 `Toast` 通知的放置位置。

```java
Toast toast = new Toast("Sample Notification");
toast.setPlacement(Toast.Placement.TOP_LEFT);
toast.open();
```

<ComponentDemo
path='/webforj/toastplacement'
files={['src/main/java/com/webforj/samples/views/toast/ToastPlacementView.java']}
height='600px'
/>

自定义 `Toast` 通知的放置位置，可以确保用户在不同的应用、屏幕布局和使用场景下，都能以合适的方式接收信息。

## 堆叠 {#stacking}

`Toast` 组件可以同时显示多条通知，并根据各自的放置位置垂直堆叠。较新的通知会出现在靠近放置边缘的位置，并将较早的通知向外推开。即使当前有很多内容需要关注，这也能确保用户不会错过重要信息。

## 操作与交互 {#actions-and-interactivity}

默认情况下，`Toast` 通知不需要用户交互，但 webforJ 允许你添加按钮或其他交互元素，让它们不只是简单的通知，还能发挥更多作用。

<ComponentDemo
path='/webforj/toastcookies'
files={['src/main/java/com/webforj/samples/views/toast/ToastCookiesView.java']}
height='350px'
/>

添加这类交互功能后，用户无需离开当前屏幕即可处理任务并执行操作，让 `Toast` 通知成为有价值的交互与沟通渠道。

## 样式 {#styling}

与其他 webforJ 组件一样，你可以使用主题为 `Toast` 通知设置样式，向用户提供有关所显示信息类型的重要背景信息，并在整个应用中保持一致的风格。你可以在创建 Toast 时设置主题，也可以使用 `setTheme()` 方法。

```java
Toast toast = new Toast("Sample Notification", Theme.INFO);
```

```java
Toast toast = new Toast("Sample Notification");
toast.setTheme(Theme.INFO);
```

### 自定义主题 {#custom-themes}

除了使用内置主题外，你还可以为 `Toast` 通知创建自定义主题。这能带来更个性化、更符合品牌风格的用户体验，并让你完全掌控 `Toast` 的整体样式。

若要为 `Toast` 添加自定义主题，可以定义自定义 CSS 变量来修改组件外观。以下示例展示了如何使用 webforJ 创建带有自定义主题的 `Toast`。

:::info 定位 `Toast`
由于 `Toast` 不位于 DOM 中的特定位置，因此可以使用 CSS 变量对其进行定位。这些变量可以轻松地为所有 Toast 通知应用一致的自定义样式。
:::

<ComponentDemo
path='/webforj/toasttheme'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastThemeView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

<TableBuilder name="Toast" />
