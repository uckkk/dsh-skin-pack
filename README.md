# dsh-skin-pack · DSH 皮肤合集（8 套）

[![npm](https://img.shields.io/npm/v/dsh-skin-pack)](https://www.npmjs.com/package/dsh-skin-pack)
[![GitHub](https://img.shields.io/github/stars/uckkk/dsh-skin-pack)](https://github.com/uckkk/dsh-skin-pack)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

DeepSeek Harness Web UI 皮肤合集，**8 套皮肤一键切换**。8 skins for the DeepSeek Harness web UI — switch anytime from the theme picker.

## 皮肤 Skins

| 皮肤 | ID | 风格 |
|---|---|---|
| 🍎 **苹果风 Apple** | `dsh-skin-apple` | 浅色毛玻璃、苹果蓝，简洁通透（默认启用） |
| 🌃 **赛博朋克 Cyberpunk** | `dsh-skin-cyber` | 霓虹黄 × 青色，夜之城质感 |
| ⚔️ **魔兽世界 Warcraft** | `dsh-skin-wow` | 暗黑奇幻、鎏金雕花、羊皮纸文字 |
| 🌌 **极光 Aurora** | `dsh-skin-aurora` | 深空青绿 × 紫罗兰渐变 |
| 🖤 **暗黑金 Black Gold** | `dsh-skin-blackgold` | 纯黑 × 香槟金，奢华极简 |
| 🌸 **樱花 Sakura** | `dsh-skin-sakura` | 浅粉柔光，治愈系 |
| 🖥️ **复古终端 Retro** | `dsh-skin-retro` | 荧光绿黑屏，黑客美学 |
| 🪐 **深空 Deep Space** | `dsh-skin-deepspace` | 深紫 × 天蓝，星云质感 |

## 安装 Install

```sh
dsh plugin --profile web add dsh-skin-pack
# 或桌面端：dsh plugin --profile desktop add dsh-skin-pack
```

安装后默认启用**苹果风**；在主题设置里切换其余 7 套（每套皮肤 = 145 个 `--dsw-*` 设计 token，覆盖背景/文字/品牌色/按钮/状态/代码块/滚动条等全部视觉面）。

## 说明 Notes

- 纯浏览器端皮肤插件（`dsh.client`），不改动任何模型/工具逻辑
- 深色皮肤会自动把浏览器配色方案锁定为 dark
- 换肤即时生效，无需重启（个别布局 token 若缓存，刷新页面即可）

## License

MIT © istone
