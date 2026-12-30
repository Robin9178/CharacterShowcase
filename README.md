# 知更鸟 Robin · 晴歌 — Character Showcase

《崩坏：星穹铁道》知更鸟（Robin）、SP 形态「知更鸟·晴歌」与《绝区零》联动知更鸟的单角色编辑式展示站。

- 线上站点：https://robin9178.github.io/CharacterShowcase/
- 仓库地址：https://github.com/Robin9178/CharacterShowcase
- 旧站（未改动）：https://robin9178.github.io/Robin/

## 页面

| 页面 | 内容 |
| --- | --- |
| `index.html` | 全屏首屏、角色名、短台词、「听她唱歌」入口 |
| `character.html` | 本体「知更鸟」：人物关系、四语配音、角色弧线、战斗机制、专属光锥、相关影像与立绘 |
| `character-sp.html` | SP「知更鸟·晴歌」：记忆命途、气氛值与三只忆灵、Fever、专属光锥与相关影像 |
| `zzz-robin.html` | 《绝区零》3.4 联动知更鸟：以太·防护、音擎「星韵流彩」、时装与官方影像 |
| `music.html` | 7 首官方 / 官方影像相关曲目 + 5 首同人曲目的官方与平台外链；10 首歌词可展开，来源逐首标注；不托管音频、不内嵌播放器 |
| `gallery.html` | 23 张图片，按星铁本体 / 星铁 SP / 绝区零联动分组，支持筛选与灯箱 |
| `merchandise.html` | 19 条官方商品（16 条淘宝 + 3 条米游铺补充）、芬达联名套装与粘土人；不含广告，全部为参考价 |
| `sources.html` | 逐图、逐歌曲、逐条补充事实与周边条目的来源、访问日期、冲突取舍与致谢 |
| `console.html` | 站主专属控制台（不在公开导航中；未解锁访问会自动返回首页） |
| `haavk.html` | 控制台内 HAAVK 哈夫克企业档案（冷蓝企业风；需解锁；含企业概览、设施、Relink、数据看板、员工入口与 4886 合作标识） |
| `employees.html` | 控制台内「年度优秀员工」：知更鸟与狗鳖档案（需解锁；狗鳖简介暂未开放） |
| `404.html` | 静态 404 页，含返回首页与导航 |

## 技术

纯静态 HTML / CSS / JavaScript，无框架、无构建工具、无音频文件。全部资源为相对路径，可直接部署在 GitHub Pages 子路径下。字体使用系统衬线字体栈，不依赖外部字体或 CDN。图片为 WebP（单张 ≤ 500 KB），页面使用原生懒加载与无障碍属性。

## 本地预览

直接用浏览器打开 `index.html`，或启动任意静态服务器：

```bash
python -m http.server 8000
# 打开 http://127.0.0.1:8000/
```

## 图片目录

- `assets/images/`：30 张 WebP；本体 11 张（`robin-*`、`lc-nightglow`）、SP 10 张（`sp-*`、`lc-rise-and-sing`）、绝区零联动 5 张（`zzz-*`）、周边 2 张（`merch-impression-*`）、彩蛋 1 张（`wangnidi.webp`，特别鸣谢隐藏图片弹层）、HAAVK 档案 1 张（`haavk-goubie.webp`，年度优秀员工「狗鳖」；CC0）
- 图片尺寸与逐图来源见 `sources.html#images`；画廊按 `assets/images/` 相对路径引用

## 后续替换 / 新增图片（5 步以内）

1. 把新图片转为 WebP（建议宽度 ≤ 1800 px、单张 ≤ 500 KB），保持文件名覆盖 `assets/images/` 下对应文件，或使用新文件名。
2. 如使用新文件名，在 `gallery.html` 中找到对应 `<button class="tile" ...>`，修改其中的 `data-full`、`data-width`、`data-height`、`data-alt` 和 `<img src>`；`data-source` 指向 `sources.html` 中对应图片行。
3. 在 `sources.html` 找到对应图片行（`id="img-01"` … `id="img-29"`）更新文件名 / 来源页面 / 访问日期；新增图片则复制一行并顺延编号，同时在 `gallery.html` 添加对应按钮。
4. 在 `character.html` / `character-sp.html` / `zzz-robin.html` / `index.html` 中如引用了该图，同步替换路径。
5. 提交并推送到 `main`，等待 GitHub Pages 自动重新构建（通常 1–2 分钟）。

## 音乐说明

- 歌曲只提供官方页面与平台外链（QQ 音乐 / 网易云音乐 / Bilibili / 米哈游与 HoYoverse 官方公告），全部 `target="_blank"` 且 `rel="noopener noreferrer"`；同人曲目明确标注“非官方”。
- 站点不包含音频文件与自动播放器；《琴瑟和鸣》按站主要求作为纯音乐处理，不展开歌词。
- 《在最美丽的一天》仅出现在官方角色故事文本中，未找到官方发行音源，因此不列为可跳转曲目；详情见 `sources.html#songs` 与 `music.html` 页脚说明。

## 来源与致谢

- 逐项来源、访问日期与冲突说明见 `sources.html`；图片版权与歌词版权由站主处理。
- 致谢与游戏名单见 `sources.html#credits`。
- HAAVK 企业档案与员工档案的来源见 `sources.html#facts`（F-24 – F-32）与 `sources.html#img-30`；边牧图来自 PublicDomainPictures（Karen Arnold，CC0），经 Wikimedia Commons 获取。
- `haavk.html`、`employees.html` 与 `console.html` 均需在隐藏入口输入 DB4886 解锁后访问，不在公开导航与 sitemap 中。

## 缺失项（待站主补充官方链接后收录）

- 小不点猫猫系列、知更鸟·晴歌 1/7 手办：未取得官方商品页与官方定价，未写入页面。
- 部分曲目缺少官方 Bilibili 投稿或网易云条目，已在音乐页与来源页标注来源边界。


### HAAVK 方块（俄罗斯方块）

- 页面：`game-tetris.html`（控制台内离线小游戏，入口位于 `haavk.html` 的「员工福利」区块与 `console.html` 控制台）。
- 功能：七种方块、旋转/踢墙、左右移动、软降/硬降、消行计分、等级与速度递增、暂停/重新开始、游戏结束、下一块预览；键盘与移动端触屏按钮。
- 离线：内联 CSS/JS，无外部 CDN、字体、图片、API 或音频；最高分仅保存在本机 `localStorage`。
- 访问：沿用控制台 `sessionStorage` 解锁守卫；未解锁直接访问会跳回 `index.html`；`noindex`。


### 2026-12-30 HAAVK 蓝白主题与军需页

- 新增 `assets/css/haavk-blue.css`：HAAVK 体系蓝白主题（主蓝 #2362af，深蓝 Hero/页脚，白色内容区块），在 haavk/employees/equipment 页加载；game-tetris 内联同步蓝白覆盖。
- 新增 `assets/images/haavk-mark.svg`：统一站内 HAAVK 标识，用于 haavk、employees、equipment、game-tetris 与 console 的 HAAVK 卡片（官方 Logo 文件未取得，待站主确认）。
- 新增 `equipment.html`（HAAVK 军需）：6 个分类标签、2 件已核实装备（Hvk-2 防弹衣、H09 防暴头盔，来源 GameGrids）、哈夫币游戏内标价、演示购买按钮（不接支付）。
- `haavk.html`：新增模块总览（10 个可点击入口）、哈夫克高层（德穆兰、哈德森，F-33/F-34）、蓝白化改造、统一标识。
- `sources.html`：补充 F-33–F-36，补充事实总数 36 条。
