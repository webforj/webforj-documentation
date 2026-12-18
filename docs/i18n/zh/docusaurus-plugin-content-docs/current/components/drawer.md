---
title: Drawer
title_meta: 'Java drawer: slide-in panels from any screen edge'
sidebar_position: 35
description: 使用 Drawer 组件从屏幕任意边缘滑入面板，适用于侧边导航、筛选菜单、设置和可堆叠弹出层。
_i18n_title_hash: 9b1ed2cbe56f7a315f0a365d2b97cb59
_i18n_description_hash: fc75a6f36c6e353c8e95c2bfccbdec37
_i18n_hash: c04ddb6b8576656535eb1fa09ea587e3
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-drawer" />
<DocChip chip='since' label='24.00' />
<JavadocLink type="drawer" location="com/webforj/component/drawer/Drawer" top='true'/>

`Drawer` 组件在 webforJ 中创建一个从屏幕边缘滑出的面板，显示附加内容而不离开当前视图。它通常用于侧边导航、过滤菜单、用户设置或需要临时出现的紧凑通知，而不干扰主界面。

<!-- INTRO_END -->

## 堆叠 {#stacking}

当多个抽屉被打开时，抽屉会自动堆叠，使其成为空间受限界面的灵活选择。

下面的示例展示了这种行为在 [`AppLayout`](../components/app-layout) 组件中的表现。由汉堡菜单触发的导航抽屉内置于 [`AppLayout`](../components/app-layout) 中，而底部的欢迎弹出窗口使用了一个独立的 `Drawer` 实例。两者共存并独立堆叠，演示了如何将抽屉集成到布局组件中或作为独立元素使用。

<ComponentDemo
path='/webforj/drawerwelcome'
frame='mobile'
files={[
  'src/main/java/com/webforj/samples/views/drawer/DrawerWelcomeView.java',
  'src/main/frontend/css/drawer/drawerWelcome.css',
]}
/>

## 自动聚焦 {#autofocus}

`Drawer` 组件支持自动聚焦功能，当 `Drawer` 打开时，默认设置焦点到第一个可聚焦元素上。这提高了可用性，让用户直接关注第一个可操作元素。

<ComponentDemo
path='/webforj/drawerautofocus'
files={['src/main/java/com/webforj/samples/views/drawer/DrawerAutoFocusView.java']}
height='600px'
/>

<!-- 示例 -->

## 标签 {#label}

`setLabel()` 方法可以为 `Drawer` 内的内容提供一个有意义的描述。当设置了标签时，辅助技术如屏幕阅读器可以宣布它，帮助用户理解 `Drawer` 的目的而不需要查看其视觉内容。

```java
Drawer drawer = new Drawer();
drawer.setLabel("任务管理器");
```

:::tip 描述性标签
使用简洁和描述性的标签，反映 `Drawer` 的目的。避免使用“菜单”或“面板”等通用术语，而应该使用更具体的名称。
:::

## 尺寸 {#size}

要控制 `Drawer` 的尺寸，可以为 CSS 自定义属性 `--dwc-drawer-size` 设置一个值。这个值设置了抽屉的宽度（用于左右放置）或高度（用于上下放置）。

您可以使用任何有效的 CSS 单位来定义该值，如百分比、像素或 vw/vh，使用 Java 或 CSS：

```java
// Java
drawer.setStyle("--dwc-drawer-size", "40%");
```

```css
/* CSS */
dwc-drawer {
  --dwc-drawer-size: 40%;
}
```

为了防止 `Drawer` 变得过大，可以同时使用 `--dwc-drawer-max-size`：

```java
// Java
drawer.setStyle("--dwc-drawer-size", "40%");
drawer.setStyle("--dwc-drawer-max-size", "800px");
```

```css
/* CSS */
dwc-drawer {
  --dwc-drawer-size: 40%;
  --dwc-drawer-max-size: 800px;
}
```

## 放置 {#placement}

`setPlacement()` 方法控制 `Drawer` 在视口中的出现位置。

可用的放置选项：

<!-- vale off -->
- **顶部**: 将抽屉放置在视口的顶部边缘。
- **顶部中心**: 将抽屉水平居中对齐在视口的顶部。
- **底部**: 将抽屉放置在视口的底部。
- **底部中心**: 将抽屉水平居中对齐在视口的底部。
- **左侧**: 将抽屉放置在视口的左边缘。
- **右侧**: 将抽屉放置在视口的右边缘。
<!-- vale on -->

<ComponentDemo
path='/webforj/drawerplacement'
files={['src/main/java/com/webforj/samples/views/drawer/DrawerPlacementView.java']}
height='600px'
/>

## 事件处理 {#event-handling}

`Drawer` 组件会发出生命周期事件，可以用于在抽屉开关状态变化时触发应用程序逻辑。

支持的事件：

- `DrawerOpenEvent`: 当抽屉完全打开时触发。
- `DrawerCloseEvent`: 当抽屉完全关闭时触发。

您可以为这些事件附加监听器，以便在 `Drawer` 状态变化时运行逻辑。

```java
Drawer drawer = new Drawer();

drawer.addOpenListener(e -> {
  // 处理抽屉打开事件
});

drawer.addCloseListener(e -> {
  // 处理抽屉关闭事件
});
```

## 示例: 联系人选择器 {#example-contact-picker}

`Drawer` 组件可在不干扰当前视图的情况下展示附加内容。此示例在底部中央放置一个抽屉，包含一个可滚动的联系人列表。

每个联系人显示一个头像、姓名、位置和操作按钮，以便快速访问详细信息或进行交流。这种方法非常适合构建紧凑的工具，如联系人选择器、设置面板或通知。

<ComponentDemo
path='/webforj/drawercontact'
files={[
  'src/main/java/com/webforj/samples/views/drawer/DrawerContactView.java',
  'src/main/resources/css/drawer/drawerContact.css',
]}
height='600px'
/>

## 示例: 任务管理器 {#example-task-manager}

此示例使用 `Drawer` 作为任务管理器。您可以添加任务、勾选已完成的任务并清除已完成的项目。`Drawer` 的底部包含与任务列表交互的表单控件，当达到 50 个任务时，“添加任务” [`Button`](../components/button) 将禁用。

<ComponentDemo
path='/webforj/drawertask'
files={[
  'src/main/java/com/webforj/samples/views/drawer/DrawerTaskView.java',
  'src/main/frontend/css/drawer/drawer-task-view.css',
]}
height='600px'
/>

## 样式 {#styling}

<TableBuilder name="Drawer" />
