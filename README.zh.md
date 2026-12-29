# DeepSeek Harness 偏左铺满聊天

[English](README.md) | 简体中文

[![npm 版本](https://img.shields.io/npm/v/dsh-full-width-chat.svg)](https://www.npmjs.com/package/dsh-full-width-chat)
[![MIT 许可证](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![示意预览：正文与输入框偏左铺开，右侧为悬浮会话面板留出空间](docs/preview.png)

> 示意预览，不是实际私人会话截图。

一个无第三方依赖的 DeepSeek Harness 小插件：让主会话从中间面板左侧铺开，同时在右侧为 DSH 内置的悬浮会话面板（环境、上下文、子智能体等卡片）预留一条安全带。

## 为什么需要它

- 利用中间面板左侧原本空出的区域，不再让正文窄窄地居中。
- 正常桌面宽度下，为内置悬浮会话面板留出完整位置，避免挡住正文和输入框。
- 左侧栏、右侧边栏或窗口宽度变化时自动重排。
- 只影响主会话；嵌套会话、其他页面、顶部栏、主题和侧边栏都保持原样。
- 不发起模型请求、不联网、不收集数据、不保存设置。

## 安装

在 DSH 的 **插件** 页面搜索 `dsh-full-width-chat`，或从 npm 安装：

```sh
dsh plugin --profile desktop add dsh-full-width-chat
```

如果你使用其他 DSH 配置，把 `desktop` 换成对应名称即可。社区目录收录后，也可以直接在 dsh-market 的 **Discover** 页面安装。

本地开发时，可在 DSH 的 **插件 → 添加插件** 中选择插件目录，或用同一条 `dsh plugin ... add` 命令传入本地路径。

## 使用

打开 **插件** 页面，找到 **偏左铺满聊天**，启用或停用即可。启用后对当前 DSH 配置中的全部会话立即生效；停用后会恢复 DSH 默认的自适应宽度以及此前保存的宽度偏好。

不需要设置任何配置项。

## 布局细节

正文列保留原本的左侧 32 px 内边距，输入框保留左侧 16 px 内边距。正常桌面宽度下，右侧预留 304 CSS px，足以容纳 DSH 的 280 px 悬浮会话面板、8 px 右侧边距以及额外间隔。

只要正文还能保持至少 400 px 宽（中间面板至少 768 px），右侧就保持完整预留；更窄时预留会平滑收缩，优先保证正文可读。启用期间内置的拖宽手柄会隐藏，不再可拖动。

插件只调整主会话的宽度变量和输入框布局，不修改 DSH 安装目录、会话数据、模型设置、凭证或其他插件。

## 兼容性

已在 Windows 桌面版 DeepSeek Harness `0.4.0-rc.1` 上开发和验证；其他 DSH 版本尚未测试。

## 卸载

在 **插件** 页面停用或删除 **偏左铺满聊天** 即可。移除插件后会立即恢复 DSH 原有布局，不需要额外清理数据。

## 源码结构

| 文件 | 用途 |
| --- | --- |
| `client.js` | 浏览器端插件：向 `shell.overlay` 槽位注册一个零尺寸样式贡献 |
| `index.js` | bundle 所需的空 Host 端入口 |
| `cordis.patch.yml` | 插入插件条目 |
| `locale/*.json` | 插件管理页的标题与说明 |
| `icon.svg` | 插件图标 |
| `screenshots.json` | 社区市场的预览图声明 |

## 许可证

[MIT](LICENSE) © Drin111
