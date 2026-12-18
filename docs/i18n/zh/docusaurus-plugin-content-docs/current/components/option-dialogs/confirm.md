---
title: 确认
title_meta: 'Java confirm dialog with yes, no and cancel'
sidebar_position: 5
description: 显示一个阻塞式 ConfirmDialog，支持最多三个选项、可配置的按钮组、消息类型和超时行为。
_i18n_title_hash: 70d9be9b139893aa6c69b5e77e614311
_i18n_description_hash: 3497e05e5e9c7e757580110cb1043e55
_i18n_hash: 0d5432d42be98a19b1a6938b306b0442
---
<DocChip chip='shadow' />
<DocChip chip='since' label='24.02' />
<JavadocLink type="foundation" location="com/webforj/component/optiondialog/ConfirmDialog" top='true'/>

`ConfirmDialog` 是一个模态对话框，旨在允许用户从最多 3 个选项中选择一个。该对话框会阻止应用程序执行，直到用户与之交互或因超时而关闭。

<!-- INTRO_END -->

## Usages {#usages}

`ConfirmDialog` 提供了一种方法来询问用户确认或在多个选项之间选择，例如 `Yes/No` 或 `OK/Cancel`，确保他们承认并确认自己的操作。

<ComponentDemo
path='/webforj/confirmdialogconstructor'
files={['src/main/java/com/webforj/samples/views/optiondialog/confirm/ConfirmDialogConstructorView.java']}
height='350px'
/>

## Types {#types}

### Option type {#option-type}

`ConfirmDialog` 支持以下选项类型，这些类型决定对话框中显示的按钮：

1. **`OK`**：显示 `OK` 按钮。
2. **`OK_CANCEL`**：显示 `OK` 和 `Cancel` 按钮。
3. **`ABORT_RETRY_IGNORE`**：显示 `Abort`、`Retry` 和 `Ignore` 按钮。
4. **`YES_NO_CANCEL`**：显示 `Yes`、`No` 和 `Cancel` 按钮。
5. **`YES_NO`**：显示 `Yes` 和 `No` 按钮。
6. **`RETRY_CANCEL`**：显示 `Retry` 和 `Cancel` 按钮。
7. **`CUSTOM`**：显示自定义按钮，如所指定。

### Message type {#message-type}

`ConfirmDialog` 支持以下消息类型。当您配置类型时，对话框在消息旁边显示一个图标，并且对话框的主题根据 webforJ 设计系统规则进行更新。

1. `PLAIN`：不显示图标，使用默认主题。
2. `ERROR`：在消息旁边显示错误图标，应用错误主题。
3. `QUESTION`：在消息旁边显示问号图标，使用主主题。
4. `WARNING`：在消息旁边显示警告图标，应用警告主题。
5. `INFO`：在消息旁边显示信息图标，使用信息主题。

在下面的示例中，代码配置了一个类型为 `CUSTOM` 的确认对话框，具有自定义标题和消息。

<ComponentDemo
path='/webforj/confirmdialogoptions'
files={['src/main/java/com/webforj/samples/views/optiondialog/confirm/ConfirmDialogOptionsView.java']}
height='350px'
/>

## Result {#result}

`ConfirmDialog` 根据用户与对话框的交互返回结果。此结果指示用户单击了哪个按钮或对话框是否因超时而关闭。

:::important
结果将从 `show()` 方法返回，或从等效的 `OptionDialog` 方法返回，如下所示。
:::

`ConfirmDialog.Result` 枚举包括以下可能的结果：

1. **`OK`**：用户单击了 `OK` 按钮。
2. **`CANCEL`**：用户单击了 `CANCEL` 按钮。
3. **`YES`**：用户单击了 `YES` 按钮。
4. **`NO`**：用户单击了 `NO` 按钮。
5. **`ABORT`**：用户单击了 `ABORT` 按钮。
6. **`RETRY`**：用户单击了 `RETRY` 按钮。
7. **`IGNORE`**：用户单击了 `IGNORE` 按钮。
8. **`FIRST_CUSTOM_BUTTON`**：用户单击了第一个自定义按钮。
9. **`SECOND_CUSTOM_BUTTON`**：用户单击了第二个自定义按钮。
10. **`THIRD_CUSTOM_BUTTON`**：用户单击了第三个自定义按钮。
11. **`TIMEOUT`**：对话框超时。
12. **`UNKNOWN`**：未知结果，通常用作默认或错误状态。

```java showLineNumbers
if (result == ConfirmDialog.Result.FIRST_CUSTOM_BUTTON) {
  OptionDialog.showMessageDialog("更改已丢弃", "已丢弃", "明白了");
} else {
  OptionDialog.showMessageDialog(
    "更改已保存", "已保存", "明白了", MessageDialog.MessageType.INFO);
}
```

## Default button {#default-button}

`ConfirmDialog` 允许您指定一个默认按钮，该按钮在对话框显示时被预选。这样可以通过按 <kbd>Enter</kbd> 键快速确认建议的操作，从而提高用户体验。

```java showLineNumbers
ConfirmDialog dialog = new ConfirmDialog(
  "你确定吗？", "确认", ConfirmDialog.OptionType.YES_NO);
dialog.setDefaultButton(Button.SECOND); // 第二个按钮
dialog.show();
```

## Buttons text {#buttons-text}

您可以使用 `setButtonText(ConfirmDialog.Button button, String text)` 方法配置按钮的文本。

```java showLineNumbers
ConfirmDialog dialog = new ConfirmDialog(
  "你确定吗？", "确认", ConfirmDialog.OptionType.CUSTOM);
dialog.setButtonText(ConfirmDialog.Button.FIRST, "绝对");
dialog.setButtonText(ConfirmDialog.Button.SECOND, "不");
dialog.show();
```

## HTML processing {#html-processing}

默认情况下，确认对话框会处理和渲染 HTML 内容。您可以通过配置它以显示原始文本而关闭此功能。

```java showLineNumbers
ConfirmDialog dialog = new ConfirmDialog(
  "<b>你确定吗？</b>", "确认",
  ConfirmDialog.OptionType.YES_NO, ConfirmDialog.MessageType.QUESTION);
dialog.setRawText(true);
dialog.show();
```

## Timeout {#timeout}

`ConfirmDialog` 允许您设置超时持续时间，超时后对话框会自动关闭。此功能对不需要用户立即交互的非关键确认或操作非常有用。

您可以使用 `setTimeout(int timeout)` 方法为对话框配置超时。超时持续时间以秒为单位。如果在指定时间内没有用户交互，对话框将自动关闭。

```java showLineNumbers
ConfirmDialog dialog = new ConfirmDialog(
    "你确定吗？", "确认", ConfirmDialog.OptionType.YES_NO);
dialog.setDefaultButton(Button.SECOND);
dialog.setTimeout(3);
ConfirmDialog.Result result = dialog.show();

switch (result) {
  case TIMEOUT:
    OptionDialog.showMessageDialog(
        "你花了太长时间来决定", "超时", "明白了",
        MessageDialog.MessageType.WARNING);
    break;
  case YES:
    OptionDialog.showMessageDialog(
        "你点击了是", "是", "明白了",
        MessageDialog.MessageType.INFO);
    break;
  default:
    OptionDialog.showMessageDialog(
        "你点击了否", "否", "明白了",
        MessageDialog.MessageType.INFO);
    break;
}
```

## Best practices {#best-practices}

1. **清晰简洁的提示**：确保提示消息清晰地解释用户被要求确认的操作。避免模糊性。
2. **适当的选项类型**：选择与操作上下文相匹配的选项类型。对于简单的是/否决策，使用直接选项。对于更复杂的情况，提供额外的按钮，如“取消”，以允许用户在不做选择的情况下退回。
3. **逻辑默认按钮**：设置一个与最可能或推荐的用户操作对齐的默认按钮，以简化决策过程。
4. **一致的主题**：确保对话框和按钮主题与应用程序的设计一致，以提供一致的用户体验。
5. **合理使用超时**：为非关键确认设置超时，确保用户有足够的时间阅读和理解提示。
6. **减少过度使用**：谨慎使用确认对话框，以避免用户沮丧。仅保留关键操作需要明确用户确认时使用。
