# Voxel Odyssey · 方块旅人

纯前端 Three.js 3D 冒险游戏，开箱即用，无需构建步骤。

## 运行方式

### 1. 本地运行

在仓库根目录或 `Voxel-Odyssey/` 目录下启动任意静态服务器：

```bash
python3 -m http.server 8765
```

- 如果在仓库根目录启动，浏览器访问：`http://127.0.0.1:8765/Voxel-Odyssey/`（会自动跳转至 `Voxel-Odyssey/dist/`）
- 如果在 `Voxel-Odyssey/` 目录启动，浏览器访问：`http://127.0.0.1:8765/`

### 2. GitHub Pages 在线访问

如果仓库开启了 GitHub Pages，可直接访问：

`https://harryge1234.github.io/ielts-journey/Voxel-Odyssey/`

## 目录说明

- `dist/`：游戏运行时代码与 3D 资源（`index.html`、`game.js`、`assets/`、`vendor/` 等）
- `tests/`：Node.js 自动化测试脚本（`music.mjs`、`polyfork.mjs`、`terrain.mjs`）
- `*.py`、`valley.blend`：场景与模型生成脚本及 Blender 工程文件

## 最新玩法与语言

- 首次启动默认英语；可切换中文，保留用户已保存的语言偏好。
- 地刺：踩中后预警 0.85 秒，弹出 0.65 秒，再冷却 2.4 秒。
- 火焰地板：安全 3 秒、预警 1.1 秒、喷发 1.5 秒，循环运行。
- 陷阱可跳跃、绕行或闪避；盾牌不能抵挡地面伤害。小地图以橙色标记，激活时变红。
- 每关目标放置 8–18 处陷阱，避开出生点、任务交互点、河道及灯塔；空间不足时减少数量。
- 更完整的英文运行说明见 `dist/README.txt`。

## 验证

在 `Voxel-Odyssey/` 目录运行：

```bash
node tests/traps.mjs
node tests/terrain.mjs
node tests/polyfork.mjs
node tests/music.mjs
```
