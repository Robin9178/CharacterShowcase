# 知更鸟 Robin · 晴歌 — Character Showcase

《崩坏：星穹铁道》知更鸟（Robin）与 SP 形态「知更鸟·晴歌」的单角色编辑式展示站。

- 线上站点：https://robin9178.github.io/CharacterShowcase/
- 仓库地址：https://github.com/Robin9178/CharacterShowcase
- 旧站（未改动）：https://robin9178.github.io/Robin/

## 页面

| 页面 | 内容 |
| --- | --- |
| `index.html` | 全屏首屏、角色名、短台词、「听她唱歌」入口 |
| `character.html` | 本体「知更鸟」角色介绍与战斗机制 |
| `character-sp.html` | SP「知更鸟·晴歌」角色介绍与战斗机制 |
| `music.html` | 6 首歌曲 / PV 的官方外链（不托管音频、不内嵌播放器） |
| `gallery.html` | 13 张图片，按本体 / SP 分组，支持筛选与灯箱 |
| `sources.html` | 逐图、逐歌曲、逐条补充事实的来源与访问日期 |

## 技术

纯静态 HTML / CSS / JavaScript，无框架、无构建工具、无音频文件。全部资源为相对路径，可直接部署在 GitHub Pages 子路径下。字体使用系统衬线字体栈，不依赖外部字体或 CDN。图片为 WebP（单张 ≤ 500 KB），页面使用原生懒加载与无障碍属性。

## 本地预览

直接用浏览器打开 `index.html`，或启动任意静态服务器：

```bash
python -m http.server 8000
# 打开 http://127.0.0.1:8000/
```

## 图片目录

- `assets/images/`：13 张 WebP；本体 7 张（`robin-*`），SP 6 张（`sp-*`）
- 图片尺寸与逐图来源见 `sources.html#images`

## 后续替换 / 新增图片（5 步以内）

1. 把新图片转为 WebP（建议宽度 ≤ 1800 px、单张 ≤ 500 KB），保持文件名覆盖 `assets/images/` 下对应文件，或使用新文件名。
2. 如使用新文件名，在 `gallery.html` 中找到对应 `<button class="tile" ...>`，修改其中的 `data-full`、`data-width`、`data-height`、`data-alt` 和 `<img src>`。
3. 在 `sources.html` 找到对应图片行（`id="img-01"` …）更新文件名 / 来源页面 / 访问日期；新增图片则复制一行并顺延编号，同时在 `gallery.html` 添加对应按钮并保持 `data-source` 指向该行。
4. 在 `character.html` / `character-sp.html` / `index.html` 中如引用了该图，同步替换路径。
5. 提交并推送到 `main`，等待 GitHub Pages 自动重新构建（通常 1–2 分钟）。

## 音乐说明

- 歌曲只提供官方页面外链（QQ 音乐 / Bilibili / 米哈游与 HoYoverse 官方公告），全部 `target="_blank"` 且 `rel="noopener noreferrer"`。
- 站点不包含音频文件与自动播放器。
- 《在最美丽的一天》仅出现在官方角色故事文本中，未找到官方发行音源，因此不列为可跳转曲目；详情见 `sources.html#songs` 与 `music.html` 页脚说明。
