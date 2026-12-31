<p align="center">
  <a href="https://binkljinokef.github.io/hyperframes/"><img src="docs/assets/banner.svg" alt="hyperframes" width="100%"></a>
</p>

<p align="center"><a href="https://binkljinokef.github.io/hyperframes/"><b>⬆ 使用文档 · Docs</b></a></p>

<div align="center">

# hyperframes · 开源 AI 视频编辑器

**The open-source AI video editor** — 用 Claude Code / Codex / Studio 剪你的素材、重做任意视频：HTML/CSS/GSAP 写帧、Puppeteer 渲染、ffmpeg 合成，一条命令出片。

[![License: Apache 2.0](https://img.shields.io/badge/license-Apache_2.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D22.19-brightgreen)](package.json)
[![keyword](https://img.shields.io/badge/keyword-hyperframes-7c3aed?style=flat-square)](https://github.com/binkljinokef/hyperframes)

</div>

---

## 它是什么

HyperFrames 是**开源的 AI 视频编辑器 / 视频合成引擎**：把视频当成代码写——用 HTML + CSS + GSAP 描述每一帧，
用 Puppeteer 渲染、ffmpeg 编码；也有 Studio 可视化编辑、MCP 与 Agent Skills（Claude Code / Codex 直接调用）。

- **代码即视频**：HTML/CSS/GSAP 帧 → 浏览器渲染 → ffmpeg 出片
- **Agent Skills**：给 Claude Code / Codex / Cursor 用的技能包
- **Studio**：可视化编辑器
- **Registry**：组件 / blocks 市场
- **MCP**：模型上下文协议接入
- **CLI**：`hyperframes` 命令行

## 快速开始

```bash
git clone https://github.com/binkljinokef/hyperframes
cd hyperframes

bun install
bun run build
# 用 CLI
npx hyperframes --help
```

更多见 `docs/` 与 `packages/cli` 的 README。

## 目录

| 路径 | 作用 |
|---|---|
| `packages/` | 核心包：core / engine / cli / producer / studio / studio-server |
| `registry/` | 组件与 blocks（模板） |
| `skills/` · `.claude-plugin/` · `.codex-plugin/` | Agent skills 与插件清单 |
| `docs/` | 文档（含大量配图） |
| `examples/` · `themes/` · `releases/` | 示例 / 主题 / 发布产物 |

## 常见问题

**hyperframes 是什么？** — 开源 AI 视频编辑器：HTML/CSS/GSAP 写帧 + Puppeteer 渲染 + ffmpeg 合成。

**要装什么？** — Node ≥22.19 与 bun；渲染需要 ffmpeg（由依赖带入）。

**能接 Claude Code 吗？** — 能，仓库自带 Agent skills 与插件清单。

## 许可

Apache-2.0，见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
