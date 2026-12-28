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
