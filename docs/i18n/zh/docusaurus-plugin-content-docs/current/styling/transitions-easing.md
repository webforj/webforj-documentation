---
sidebar_position: 10
title: 过渡与缓动
title_meta: Transition and easing tokens in webforJ
description: 使用统一的 DWC 时长令牌和 cubic-bezier 缓动曲线，为 UI 变化添加动画，打造自然流畅的过渡效果。
_i18n_title_hash: 69a0b34a7d2c7891737bf58cf112d3c3
_i18n_description_hash: 1ac2b00435c458a52a4b623472fb3b34
_i18n_hash: d99ffb6e3feed9642c483aab7b42d227
---
过渡变量用于在您的应用程序中提供一致的动画持续时间。它们控制动画完成所需的时间。

### 示例 {#example}

```css
.element {
  transition: background-color var(--dwc-transition-slow);
}
```

### 变量 {#variables}

| **变量**                    | **默认值**                    |
|---------------------------|--------------------------------|
| `--dwc-transition-x-slow` | `1000ms`                      |
| `--dwc-transition-slow`   | `300ms`                       |
| `--dwc-transition-medium` | `250ms`                       |
| `--dwc-transition-fast`   | `150ms`                       |
| `--dwc-transition-x-fast` | `100ms`                       |
| `--dwc-transition`        | `var(--dwc-transition-medium)` |

<dwc-doc-transitions></dwc-doc-transitions>

---

## 缓动 {#easing}

缓动变量定义了值随时间的变化方式，使过渡感觉更加自然。

### 示例 {#example-1}

```css
.element {
  transition: transform var(--dwc-transition) var(--dwc-ease-inOutBack);
}
```

### 标准缓动 {#standard-easings}

这些是大多数组件使用的通用缓动曲线：

| **变量**      | **立方贝塞尔**                      |
|--------------|----------------------------------|
| `--dwc-ease` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--dwc-ease-out` | `cubic-bezier(0, 0, 0.2, 1)` |
| `--dwc-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` |
| `--dwc-ease-outGlide` | `cubic-bezier(0.32, 0.72, 0, 1)` |

### 扩展缓动 {#extended-easings}

| **变量**         | **立方贝塞尔**                      | **测试链接**                                     |
|-----------------|----------------------------------|------------------------------------------------|
| `--dwc-ease-inQuad` | `cubic-bezier(0.55, 0.085, 0.68, 0.53)` | [测试它](https://cubic-bezier.com/#0.55,0.085,0.68,0.53) |
| `--dwc-ease-outQuad` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | [测试它](https://cubic-bezier.com/#0.25,0.46,0.45,0.94) |
| `--dwc-ease-inOutQuad` | `cubic-bezier(0.455, 0.03, 0.515, 0.955)` | [测试它](https://cubic-bezier.com/#0.455,0.03,0.515,0.955) |
| `--dwc-ease-inCubic` | `cubic-bezier(0.55, 0.055, 0.675, 0.19)` | [测试它](https://cubic-bezier.com/#0.55,0.055,0.675,0.19) |
| `--dwc-ease-outCubic` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | [测试它](https://cubic-bezier.com/#0.215,0.61,0.355,1) |
| `--dwc-ease-inOutCubic` | `cubic-bezier(0.645, 0.045, 0.355, 1)` | [测试它](https://cubic-bezier.com/#0.645,0.045,0.355,1) |
| `--dwc-ease-inQuart` | `cubic-bezier(0.895, 0.03, 0.685, 0.22)` | [测试它](https://cubic-bezier.com/#0.895,0.03,0.685,0.22) |
| `--dwc-ease-outQuart` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | [测试它](https://cubic-bezier.com/#0.165,0.84,0.44,1) |
| `--dwc-ease-inOutQuart` | `cubic-bezier(0.77, 0, 0.175, 1)` | [测试它](https://cubic-bezier.com/#0.77,0,0.175,1) |
| `--dwc-ease-inQuint` | `cubic-bezier(0.755, 0.05, 0.855, 0.06)` | [测试它](https://cubic-bezier.com/#0.755,0.05,0.855,0.06) |
| `--dwc-ease-outQuint` | `cubic-bezier(0.23, 1, 0.32, 1)` | [测试它](https://cubic-bezier.com/#0.23,1,0.32,1) |
| `--dwc-ease-inOutQuint` | `cubic-bezier(0.86, 0, 0.07, 1)` | [测试它](https://cubic-bezier.com/#0.86,0,0.07,1) |
| `--dwc-ease-inExpo` | `cubic-bezier(0.95, 0.05, 0.795, 0.035)` | [测试它](https://cubic-bezier.com/#0.95,0.05,0.795,0.035) |
| `--dwc-ease-outExpo` | `cubic-bezier(0.19, 1, 0.22, 1)` | [测试它](https://cubic-bezier.com/#0.19,1,0.22,1) |
| `--dwc-ease-inOutExpo` | `cubic-bezier(1, 0, 0, 1)` | [测试它](https://cubic-bezier.com/#1,0,0,1) |
| `--dwc-ease-inCirc` | `cubic-bezier(0.6, 0.04, 0.98, 0.335)` | [测试它](https://cubic-bezier.com/#0.6,0.04,0.98,0.335) |
| `--dwc-ease-outCirc` | `cubic-bezier(0.075, 0.82, 0.165, 1)` | [测试它](https://cubic-bezier.com/#0.075,0.82,0.165,1) |
| `--dwc-ease-inOutCirc` | `cubic-bezier(0.785, 0.135, 0.15, 0.86)` | [测试它](https://cubic-bezier.com/#0.785,0.135,0.15,0.86) |
| `--dwc-ease-inBack` | `cubic-bezier(0.36, 0, 0.66, -0.56)` | [测试它](https://cubic-bezier.com/#0.36,0,0.66,-0.56) |
| `--dwc-ease-outBack` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | [测试它](https://cubic-bezier.com/#0.34,1.56,0.64,1) |
| `--dwc-ease-inOutBack` | `cubic-bezier(0.68, -0.6, 0.32, 1.6)` | [测试它](https://cubic-bezier.com/#0.68,-0.6,0.32,1.6) |

---

## 减少运动 {#reduced-motion}

webforJ 尊重用户的“减少运动”无障碍偏好。当在操作系统级别启用时，webforJ 会自动禁用所有组件中的非必要动画。无需Java代码。

:::info 操作系统级别的减少运动设置
用户启用该偏好的位置：

- **Windows 10/11**: 设置 > 无障碍 > 显示 > 在 Windows 中显示动画
- **macOS**: 系统设置 > 辅助功能 > 显示 > 减少运动
- **iOS**: 设置 > 辅助功能 > 动作 > 减少运动
- **Android**: 设置 > 辅助功能 > 移除动画
:::
