---
title: Terminal
title_meta: Java web terminal emulator for the browser
sidebar_position: 126
description: 使用 Terminal 组件嵌入交互式终端模拟器，适用于 Shell、仪表板、调试控制台和远程访问工具。
_i18n_title_hash: 514d8a494f087c0d549b9536c2ef3bd9
_i18n_description_hash: dfc70e8cc93b57d86753ad3e8497a97e
_i18n_hash: 231986360b04eb43ad3b6fecc9f02816
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-terminal" />
<DocChip chip='since' label='24.10' />
<JavadocLink type="terminal" location="com/webforj/component/terminal/Terminal" top='true'/>

`Terminal` 组件是一个交互式终端模拟器，其行为类似于传统系统控制台。它处理文本输出、用户输入、控制序列和屏幕缓冲区，非常适合构建远程访问工具、文本仪表盘、嵌入式命令外壳或调试控制台。

<!-- INTRO_END -->

## 创建终端 {#creating-a-terminal}

:::info 导入终端
要在您的应用中使用 `Terminal` 组件，请确保在您的 pom.xml 中包含以下依赖项。

```xml
<dependency>
  <groupId>com.webforj</groupId>
  <artifactId>webforj-terminal</artifactId>
</dependency>
```
:::

以下示例构建了一个具有输入命令、历史导航和自定义输出的交互式命令外壳。

<ComponentDemo
path='/webforj/terminal'
files={[
  'src/main/java/com/webforj/samples/views/terminal/TerminalView.java',
  'src/main/java/com/webforj/samples/views/terminal/commands/TerminalCommand.java',
  'src/main/java/com/webforj/samples/views/terminal/commands/ClearCommand.java',
  'src/main/java/com/webforj/samples/views/terminal/commands/DateCommand.java',
  'src/main/java/com/webforj/samples/views/terminal/commands/HelpCommand.java',
  'src/main/java/com/webforj/samples/views/terminal/commands/MsgCommand.java',
  'src/main/java/com/webforj/samples/views/terminal/commands/ConfirmCommand.java',
  'src/main/java/com/webforj/samples/views/terminal/commands/TimeCommand.java',
  'src/main/frontend/css/terminal/terminal-view.css',
]}
height='400px'
/>

## 工作原理 {#how-it-works}

终端管理文本单元格的网格，处理传入的字符流，并对用户的输入操作（如输入或选择文本）做出反应。它自动解释控制字符和转义序列，以实现光标移动、颜色变化和屏幕清除。

核心行为包括：

- **数据输入**：向终端写入数据会更新屏幕，处理文本和控制序列。
- **数据输出**：捕获用户的按键并将其作为结构化事件发出。
- **屏幕管理**：维护一个可滚动的历史缓冲区和当前屏幕状态。
- **光标处理**：跟踪文本输入和控制序列响应的光标位置。

终端是有状态的，这意味着它能够正确重构多字节字符，并在分段输入之间保持连续性。

## 向终端发送数据 {#sending-data-to-the-terminal}

数据使用 `write` 和 `writeln` 方法发送到终端：

- `write(Object data)`：将数据发送到终端流中。
- `writeln(Object data)`：发送数据并随后换行。

终端将所有传入数据作为 **UTF-16** 字符串处理。即使输入以碎片化方式到达，它也会自动处理多字节字符。

### 示例 {#example}
```java
terminal.write("echo Hello World\n");
terminal.writeln("Ready.");
```

您还可以附加一个回调，一旦数据块被处理，就会运行该回调：

```java
terminal.write("Long command output", e -> {
  System.out.println("Data processed.");
});
```

## 接收用户输入 {#receiving-user-input}

终端通过两个事件捕获用户生成的输入：

- **数据事件 (`onData`)**：当发生文本输入时触发，发送 Unicode 字符。
- **按键事件 (`onKey`)**：每次按键时触发，包括有关按键代码和修改键的信息，例如 <kbd>Ctrl</kbd> 或 <kbd>Alt</kbd>。

这些事件可以用于将用户输入转发到后端、更新 UI 元素或触发自定义操作。

### 示例 {#example-1}
```java
terminal.onData(event -> {
  String userInput = event.getValue();
  backend.send(userInput);
});

terminal.onKey(event -> {
  if (event.isControlKey() && "C".equals(event.getKey())) {
      backend.send("SIGINT");
  }
});
```

终端捕获的所有用户输入（例如来自 `onData` 事件的输入）都被发出为 UTF-16 字符串。
如果您的后端期望不同的编码（如 UTF-8 字节），您必须手动进行数据转码。

:::info 传统编码
终端 **不支持传统编码**，如 `ISO-8859`。
如果您需要与非 UTF-8 系统兼容，请使用外部转码器（例如 [`luit`](https://linux.die.net/man/1/luit) 或 [`iconv`](https://en.wikipedia.org/wiki/Iconv)）在将数据写入或从终端读取之前对其进行转换。
:::

## 处理大数据流 {#handling-large-data-streams}

由于终端无法立即呈现无限的输入，因此它维护一个内部输入缓冲区。如果该缓冲区增长得太大（默认约为 `50MB`），可能会丢弃新的传入数据以保护系统性能。

为了妥善管理快速数据源，您应实现 **流控制**。

### 基本流控制示例 {#basic-flow-control-example}

在终端完成处理一个数据块之前，请暂停您的后端：

```java
pty.onData(chunk -> {
  pty.pause();
  terminal.write(chunk, result -> {
    pty.resume();
  });
});
```

### 水印流控制示例 {#watermark-flow-control-example}

为更有效的控制，使用高/低水印：

```java
int HIGH_WATERMARK = 100_000;
int LOW_WATERMARK = 10_000;

int bufferedBytes = 0;

pty.onData(chunk -> {
  bufferedBytes += chunk.length;

  terminal.write(chunk, e -> {
    bufferedBytes -= chunk.length;
    if (bufferedBytes < LOW_WATERMARK) {
        pty.resume();
    }
  });

  if (bufferedBytes > HIGH_WATERMARK) {
    pty.pause();
  }
});
```

<ComponentDemo
path='/webforj/serverlogs'
files={['src/main/java/com/webforj/samples/views/terminal/ServerLogsView.java']}
height='400px'
/>

## 自定义 {#customization}

### 终端选项 {#terminal-options}

`TerminalOptions` 类允许您配置行为：

- 光标闪烁。
- 字体设置（系列、大小、粗细）。
- 溯源缓冲区大小。
- 行高和字母间距。
- 可访问性设置（屏幕阅读器模式）。

示例：
```java
TerminalOptions options = new TerminalOptions()
  .setCursorBlink(true)
  .setFontFamily("Courier New, monospace")
  .setFontSize(13)
  .setScrollback(5000);

terminal.setOptions(options);
```

### 终端主题 {#terminal-theme}

您可以使用 `TerminalTheme` 样式化终端，定义：

- 背景和前景颜色。
- 标准 `ANSI` 颜色调色板。
- 光标和选择背景颜色。

示例：
```java
TerminalTheme theme = new TerminalTheme();
theme.setBackground("#1e1e1e");
theme.setForeground("#cccccc");
terminal.setTheme(theme);
```
<ComponentDemo
path='/webforj/terminalthemepicker'
files={['src/main/java/com/webforj/samples/views/terminal/TerminalThemePickerView.java']}
height='500px'
/>

## 支持的序列 {#supported-sequences}

终端支持广泛的标准控制序列，用于光标移动、屏幕更新和文本格式化。

识别的组：

- **`C0` 控制代码**（单字节 7 位命令，`\x00`，`\x1F`，如退格和换行）
- **`C1` 控制代码**（单字节 8 位命令，`\x80`，`\x9F`）
- **`ESC` 序列**（以 `ESC`（`\x1B`）开头，如保存/恢复光标、屏幕对齐）
- **`CSI` 序列**（控制序列导入器 `ESC [` 或 `CSI (\x9B)`，用于滚动、擦除和样式等操作）
- **`DCS` 序列**（设备控制字符串 `ESC P` 或 `DCS (\x90)`）
- **`OSC` 序列**（操作系统命令 `ESC ]` 或 `OSC (\x9D)`，用于设置窗口标题、超链接和颜色）

:::info 处理特殊和自定义序列
一些特殊的序列类型，如 `APC`、`PM` 和 `SOS` 被识别但静默忽略。
如果需要，可以通过集成功能支持自定义序列。
:::

## 样式 {#styling}

<TableBuilder name="Terminal" />
