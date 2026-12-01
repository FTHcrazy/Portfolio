---
title: Novel 随笔
tagline: 一台只属于你的长篇小说创作工作台——从设定、码字到自查与归档，都在这台机器上完成。
summary: 本地优先的桌面小说创作工作台：码字、设定、自查与 AI 助手都在这台机器上，作品只属于你。
year: 2026
order: 4
featured: false
role: 独立设计与开发
duration: 持续迭代
stack: [Electron, React, TypeScript, SQLite]
tags: [桌面应用, 写作工具, 本地优先, AI 辅助]
cover: media/covers/novel-writer.webp
coverAlt: Novel 随笔封面，纸色网格底上的三栏写作工作台截图与作品标题
demo:
  poster: media/gallery/novel-writer-02-writing.webp
  video: media/demo/novel-writer-02-writing.mp4
  note: 一功能一条短片，点开即看入口与效果。
  clips:
    - poster: media/gallery/novel-writer-01-bookshelf.webp
      video: media/gallery/novel-writer-01-bookshelf.mp4
      note: 书架筛选与排序：点「连载中」「最近更新」，列表即时过滤。
    - poster: media/gallery/novel-writer-02-writing.webp
      video: media/gallery/novel-writer-02-writing.mp4
      note: 从书架「继续写作」进入三栏写作界面。
    - poster: media/gallery/novel-writer-03-entities.webp
      video: media/gallery/novel-writer-03-entities.mp4
      note: 点右栏「要素」卡片，查看角色设定详情。
    - poster: media/gallery/novel-writer-04-outline.webp
      video: media/gallery/novel-writer-04-outline.mp4
      note: 顶部进入大纲工作台，点事件卡看详情。
    - poster: media/gallery/novel-writer-05-pack.webp
      video: media/gallery/novel-writer-05-pack.mp4
      note: 写作页按 Ctrl+Shift+B，打开行囊看境界属性。
    - poster: media/gallery/novel-writer-06-inspiration.webp
      video: media/gallery/novel-writer-06-inspiration.mp4
      note: 顶部打开全局设定中心，跨作品维护设定。
gallery:
  - src: media/gallery/novel-writer-01-bookshelf.webp
    caption: 书架筛选与排序
    video: media/gallery/novel-writer-01-bookshelf.mp4
  - src: media/gallery/novel-writer-02-writing.webp
    caption: 三栏写作界面
    video: media/gallery/novel-writer-02-writing.mp4
  - src: media/gallery/novel-writer-03-entities.webp
    caption: 资料卡设定中心
    video: media/gallery/novel-writer-03-entities.mp4
  - src: media/gallery/novel-writer-04-outline.webp
    caption: 大纲工作台
    video: media/gallery/novel-writer-04-outline.mp4
  - src: media/gallery/novel-writer-05-pack.webp
    caption: 行囊与主角设定
    video: media/gallery/novel-writer-05-pack.mp4
  - src: media/gallery/novel-writer-06-inspiration.webp
    caption: 全局设定中心
    video: media/gallery/novel-writer-06-inspiration.mp4
links:
  - label: 下载 Windows 版
    href: https://github.com/FTHcrazy/Novel/releases/latest/download/Novel.Setup.exe
draft: false
---

## 这是什么

Novel 随笔是一台桌面上的长篇小说创作工作台：写作、设定、自查、AI 辅助和归档都在同一个界面里完成，打开就能写，断网也能写。你的稿子和设定只留在这台机器上，不上传、不托管。

写长篇最怕两件事：一是前面定好的设定写到后面忘了，二是稿子没了。Novel 随笔就是围绕这两件事做的——让设定和正文随时互相印证，让写下的每个字都稳稳留在本机。

## 适合谁

- **连载中的网文作者** 卷章顺序、更新字数、伏笔回收，一屏能看清。
- **世界观复杂的作者** 人物、地点、势力、境界各有卡片，写到哪都能对上。
- **在意稿子安全的人** 未发表的内容不进云端，只存在自己的电脑里。
- **想借 AI 提速、又不想被接管的人** AI 是一个开关，关掉之后写作、设定、自查照样完整。

## 功能一览

### 写作与章节

- **书架** 所有作品在一页，可按连载中 / 已完稿筛选，按最近更新 / 创建时间 / 字数排序，也能网格 / 列表切换和搜索。顶部统计条记着累计字数、今日新增和连续码字，右栏是随书常在的灵感库。
- **三栏写作界面** 左边卷章树，中间正文，右边大纲 / 要素 / 灵感 / 检索 / 工具五个标签页，右栏宽度可以拖。
- **章节与卷** 没有卷会自动建第一卷；拖拽调整章节顺序，放手前先让你确认新旧位置。删掉的章和卷先进回收站。
- **自动保存与恢复** 边写边存，不打断输入法组字，每章都留着多个历史版本。意外退出后重开，会提示从最近的快照恢复，通常只丢很少内容；每章还记着光标和滚动位置，回来接着写。
- **专注与阅读** `F11` 进专注模式，`F12` 切阅读模式；四套主题和正文字体可以换。
- **检索与引导** 全书检索按作品 / 卷 / 章查找；首次使用有六步引导，`F1` 随时调出帮助。
- **导入整本书** 顶栏「导入 TXT / DOCX」，自动识别常见编码，中文旧稿不乱码；按「卷 → 章」切分、滤掉广告行和章节序号，导完就是能接着写的卷章树。

### 设定与世界观

- **资料卡** 正文里选中人名、地名，右键存成角色 / 地点 / 势力 / 物品。
- **正文联动** 命中词在正文里高亮，停一下出速览，点开看详情；改卡名时会问你要不要同步替换正文里的旧名。
- **境界阶梯** 每本书一套境界等级，增删、重排、批量生成、拆分合并都行，也能用预设模板，可导出 JSON / Markdown。
- **大纲与伏笔** 右栏「大纲」记每章梗概，登记和回收伏笔；章节摘要能一句话回填到这里。
- **灵感速记** `Enter` 记一条，`Shift+Enter` 换行，可置顶，也能一键转成伏笔落到当前卷。

### 自查与质检

- **一致性校对** 拿资料卡的人名、别名和境界阶梯核全书，把「李玄 / 李元」这类容易写错的地方分「确定 / 疑似」列出来。
- **敏感词扫描** 内置红线词，也能加自己的词库；结果按词和章节汇总，点一条跳到正文标红处。

这两项都在本机运行，不联网、不消耗模型额度，只提示、不替你改正文——完全不接 AI 也照常可用。

### AI 创作助手

AI 是可选的一层：接入你自己配置的模型服务（OpenAI 兼容接口或 Ollama）就能用；把总开关一关，相关按钮整个消失，其他功能不受影响。

- **续写** 光标停在段落末，点右下角按钮，先确认要发送的范围，正文就逐字往下写；中途可停，插入后还能撤销。
- **润色** 选中一段右键「润色这段文字」，先看预览，再决定替换、重试还是关掉。
- **文本变换** 同样是选中右键，在扩写 / 精简 / 改写 / 换语气 / 转视角里选，满意再落回正文。
- **章节摘要** 章行上点闪电，选本章 / 选中段落 / 最近 3 章，同意提示后生成；一句话梗概回填大纲，长摘要归档，还能「撤销本批次」。
- **设定抽取** 从整章里抽人物等设定，去重后由你勾选才入库。
- **起名** 以本机词库为主，避开本书用过的名字；接了模型还能增强，没接也能用。

### 数据安全

自动保存与历史快照、整包备份与还原、回收站（作品 / 卷 / 章 / 资料卡，约 30 天）、导出整本 / 当前卷 / 当前章 / 设定卡为 TXT。详见下面「数据与安全」。

## 创作生态

Novel 随笔不是只有一个写作框：围绕一部长篇，它把几件常用的事做成一整套工具，彼此对得上，不用来回翻。

- **写作主界面** 书架管书，三栏界面管章，正文、设定、大纲同屏。
- **行囊** 记主角的状态、属性、物品、技能和换装，顶栏按钮或 `Ctrl+Shift+B` 打开。
- **人物关系网络** 把人物放进一张画布，拖手柄连线就能建关系，详情卡里写背景；画好能导出成图片。
- **架空地图** 独立的地图编辑器，用来摆地点、标势力（与作品的绑定还在演进）。
- **全局设定中心** 跨作品复用的设定库，新书不用从零重建世界观。
- **境界体系与灵感库** 境界阶梯管力量等级，灵感库接住闪过的念头。
- **导入导出与备份** 旧稿能导进来，成稿能导出去，整机数据能打包留底。

从定设定、分卷章、码字、自查，到关系图、行囊、地图互相印证，再到导出归档——写长篇时这些数据能彼此对上，你只管往下写。

## 功能演示

一条从零到成稿的路径，也是这个应用最值得看的几段。短片还在录制，先把每一步会看到什么写在这里。

1. **从一本书开始** 点「新建作品」，填书名、挑题材（也可以跳过），进去就是第一章；空白页上只有一句提示：写下第一章。
2. **把旧稿搬进来** 「导入 TXT / DOCX」选好文件，进度走完，一本书的卷和章已经在左边排好，接着写就行。
3. **边写边攒设定** 正文里选中一个人名，右键存成资料卡；之后这个词在正文里一直亮着，鼠标停一下就能看到他是谁。
4. **交给 AI 往下写** 光标停在段尾，点右下角的按钮，先看到「要发送多少字」的确认；确认后文字逐字出现，随时能停，插入后还能撤销。
5. **写完全书自查一遍** 一致性校对把写错的名字列出来，敏感词扫描把可能踩线的词标红；两样都在本机跑，只提示、不改你的字。
6. **收尾与留底** 一键备份整包数据；误删的书、章、资料卡在回收站里等 30 天，随时能捞回来。

## 数据与安全

- **稿子只在你机器上** 作品、设定和正文都存在本机，不上传、不托管，断网照常写。
- **写得稳** 边写边存，定时留历史版本；意外退出后重开，会提示从最近的快照恢复。误删的内容进回收站，约 30 天后才清理。
- **带走也方便** 整包备份一份留存，换机或误操作后按提示还原；成稿导出 TXT，设定导出 JSON / Markdown。
- **AI 用不用你说了算** 没接模型时，自查、起名、检索、备份照样能用；接了模型，凡是会发送内容的操作都先弹确认，明说会把你选定的内容发给第三方模型服务，应用不中转、不存储。

## 开始用

先拿安装包：**[下载 Windows 版](https://github.com/FTHcrazy/Novel/releases/latest/download/Novel.Setup.exe)**，点一下直接下最新一版（`.exe`，约 100 MB），装上就能用。这条链接不发版本号，以后更新了也还是它。

装上打开，先到书架：点「新建作品」起一本新书，或「导入 TXT / DOCX」把旧稿搬进来。写下第一章，边写边建资料卡；需要 AI 时再接入自己的模型服务，不需要就保持关闭。首次使用可以跟着六步引导走，之后随时按 `F1` 查帮助。记得偶尔备份一次。
