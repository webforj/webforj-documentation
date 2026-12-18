---
title: Button
title_meta: 'Java button with icons, themes and click events'
sidebar_position: 15
description: 使用 webforJ 的 Button 组件触发点击操作，了解主题、尺寸、前缀和后缀图标以及禁用状态。
_i18n_title_hash: 87b7760f14fbff78d8819291f36ab9a0
_i18n_description_hash: c583543628d123061cd0f7d65f964bea
_i18n_hash: a4311bdb0cb2be768804e79cc05fd539
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-button" />
<DocChip chip='since' label='23.02' />
<JavadocLink type="foundation" location="com/webforj/component/button/Button" top='true'/>

`Button` 是一种可点击的元素，按下时会触发操作。它可以显示文本、图标，或两者的组合。按钮支持多种视觉主题和尺寸；在长时间运行的操作期间，或不满足某些条件时，可以将按钮禁用以防止交互。

<!-- INTRO_END -->

## 用途 {#usages}

`Button` 类是一种用途广泛的组件，常用于需要触发用户交互和操作的各种场景。以下是应用中可能需要按钮的一些典型场景：

1. **提交表单**：按钮常用于提交表单数据。例如，在应用中可以使用：

  > - “提交”按钮，将数据发送到服务器
  > - “清除”按钮，移除表单中已有的信息


2. **用户操作**：按钮用于允许用户在应用中执行特定操作。例如，可以使用以下按钮：

  > - “删除”，开始删除选中的项目
  > - “保存”，保存对文档或页面所做的更改。

3. **确认对话框**：出于各种目的构建的 [`Dialog`](../components/dialog) 组件中常会包含按钮，用来提供选项，让用户确认或取消操作，或执行你所使用的 [`Dialog`](../components/dialog) 中内置的其他功能。

4. **交互触发器**：按钮可以作为应用中交互或事件的触发器。用户点击按钮后，可以启动复杂操作或触发动画、刷新内容或更新显示。

5. **导航**：按钮可用于导航，例如在应用中的不同部分或页面之间切换。导航按钮可以包括：

  > - “下一页” - 将用户带到当前应用或页面的下一页或下一部分。
  > - “上一页” - 将用户带回应用或所在部分的上一页。
  > - “返回” 将用户带回应用或所在页面的起始部分。

以下示例展示了用于提交表单和清除输入内容的按钮：

<ComponentDemo
path='/webforj/button'
files={['src/main/java/com/webforj/samples/views/button/ButtonView.java']}
height='300px'
/>

## 为按钮添加图标 <DocChip chip='since' label='24.11' /> {#adding-icons-to-buttons-docchip-chipsince-label2411-}

在按钮中加入图标可以大幅提升应用的设计效果，让用户能够快速识别屏幕上可执行的操作。 [`Icon`](./icon.md) 组件提供了丰富的图标供你选择。

使用 `setPrefixComponent()` 和 `setSuffixComponent()` 方法，可以灵活设置 `Icon` 显示在按钮文本之前还是之后。或者，也可以使用 `setIcon()` 方法在文本之后、按钮的 `suffix` 插槽之前添加 `Icon`。

<!-- Add this back in once Icon has been merged -->
<!-- Refer to the [Icon component](../components/icon) page for more information on configuring and customizing icons. -->

:::tip
默认情况下，`Icon` 会继承按钮的主题和尺寸。
:::

以下示例展示了文本分别位于图标左侧和右侧的按钮，以及仅包含图标的按钮：

<ComponentDemo
path='/webforj/buttonicon'
files={['src/main/java/com/webforj/samples/views/button/ButtonIconView.java']}
height='200px'
/>

### 名称 {#names}

`Button` 组件使用名称来实现无障碍访问。如果没有显式设置名称，则会使用 `Button` 的标签。不过，有些图标没有标签，只显示图标等非文本元素。在这种情况下，使用 `setName()` 方法可以确保创建的 `Button` 组件符合无障碍标准。

## 禁用按钮 {#disabling-a-button}

与许多其他组件一样，可以禁用按钮组件，向用户表明某项操作尚不可用或不再可用。禁用的按钮会降低不透明度，并且适用于所有按钮主题和尺寸。

<ComponentDemo
path='/webforj/buttondisable'
files={['src/main/java/com/webforj/samples/views/button/ButtonDisableView.java']}
/>

可以在代码中的任意时刻使用 <JavadocLink type="foundation" location="com/webforj/component/HasEnable" code='true'>setEnabled(boolean enabled)</JavadocLink> 函数禁用按钮。为了进一步简化操作，也可以使用内置的 <JavadocLink type="foundation" location="com/webforj/component/button/Button" code='true' suffix='#setDisableOnClick(java.lang.Boolean)'>setDisabledOnClick(boolean enabled)</JavadocLink> 函数，在按钮被点击时将其禁用。

在某些情况下，点击按钮会触发长时间运行的操作。在应用处理该操作期间禁用按钮，可以避免用户多次点击，尤其是在高延迟环境中。

:::tip
点击后禁用按钮不仅有助于优化操作处理，还能免去开发者自行实现这一行为的需要，因为此方法经过了优化，可减少往返通信。
:::

## 样式设置 {#styling}

### 主题 {#themes}

`Button` 组件内置了 <JavadocLink type="foundation" location="com/webforj/component/button/ButtonTheme">14 种不同的主题 </JavadocLink>，无需使用 CSS 即可快速设置样式。这些主题是预定义的样式，可应用于按钮以改变其外观和视觉呈现方式。它们提供了一种快速且一致的方式，可自定义整个应用中按钮的外观。

虽然各种主题各有许多适用场景，但以下是一些示例：

  - **危险**：最适合用于后果严重的操作，例如清除已填写的信息或永久删除帐户/数据。
  - **默认**：适用于应用中无需特别强调的常规操作，例如切换设置。
  - **主要**：适合作为页面上的主要“行动号召”，例如注册、保存更改或转到下一页。
  - **成功**：适用于直观呈现应用中某项操作成功完成的状态，例如表单提交或注册流程完成。操作成功后，可以通过编程方式应用成功主题。
  - **警告**：适用于提示用户即将执行可能存在风险的操作，例如离开包含未保存更改的页面。这些操作的影响通常小于使用危险主题的操作。
  - **灰色**：适用于不太显眼的操作，例如次要设置或页面的补充性操作，而非主要功能的一部分。
  - **信息**：适用于向用户提供补充说明信息。

以下示例展示了应用每种受支持主题的按钮：<br/>

<ComponentDemo
path='/webforj/buttonthemes'
files={['src/main/java/com/webforj/samples/views/button/ButtonThemesView.java']}
height='350px'
/>

### 尺寸 {#expanses}
以下 <JavadocLink type="foundation" location="com/webforj/component/Expanse"> 尺寸值 </JavadocLink> 可用于快速设置样式，无需使用 CSS。你可以借此调整 Button 的尺寸，而无需显式设置任何样式。除了简化样式设置之外，这也有助于在应用中创建并保持统一的外观。默认的 `Button` 尺寸为 `Expanse.MEDIUM`。

不同尺寸通常适用于不同场景：
  - **较大**的尺寸适合需要吸引注意力、突出功能，或对应用或页面核心功能至关重要的按钮。
  - **中等**尺寸是按钮的默认尺寸，应作为标准尺寸。这类按钮的功能重要性应与类似组件相当。
  - **较小**的尺寸适用于在应用中不承担核心行为、主要起补充或实用作用，而非用户交互重要组成部分的按钮。这包括仅使用图标、用于实用目的的 `Button` 组件。

以下是 `Button` 组件支持的各种尺寸：<br/>

<ComponentDemo
path='/webforj/buttonexpanses'
files={['src/main/java/com/webforj/samples/views/button/ButtonExpansesView.java']}
height='200px'
/>

<TableBuilder name="Button" />

## 最佳实践 {#best-practices}

为确保使用 `Button` 组件时获得最佳用户体验，请考虑以下最佳实践：

1. **使用恰当的文本**：为 `Button` 组件中的文本选择清晰简洁的措辞，明确说明按钮的用途。

2. **采用合适的视觉样式**：考虑 `Button` 的视觉样式和主题，确保其与应用的设计保持一致。例如：
  > - “取消” `Button` 组件应使用合适的主题或 CSS 样式，确保用户清楚自己是否要取消操作
  > - “确认” `Button` 的样式应与“取消”按钮不同，但同样应足够醒目，让用户知道这是一项特殊操作。

3. **高效处理事件**：高效处理 `Button` 事件，并向用户提供适当的反馈。请参阅[事件](../building-ui/events)，了解高效添加事件处理行为的方法。

4. **测试与无障碍访问**：在不同场景下测试 Button 的行为，例如按钮被禁用或获得焦点时，确保用户体验流畅。
遵循无障碍指南，确保所有用户都能使用 `Button`，包括依赖辅助技术的用户。
