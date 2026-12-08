# 电动工具知识库

> 实验室七个知识库（六个查询库 + 一个考核库）的源文件目录与离线门户：型号 / 标准 / 方法 / 设备 / 记录 / 案例 / 题库，卡片进入各分库首页，全部数据离线内置。
>
> 正本（原文 / 原图 / 构建脚本）：`Documents\lifeOS\数字化\实验室管理\知识库\`
> 上线包：`company\power-tool-knowledgeBase\`（Pages 站）与 `company\gongchengbu\knowledge\`（工程部 App 内嵌），均由本目录构建，**只含查询数据、路径全英文、不带原文**

---

## 一、这是什么

把实验室多年积累的六类查询资料和一个考核库整理成**可离线使用**的静态知识库：既有统一的查询门户（一个搜索框跨库检索），也有每个库各自的 `index.html` 首页、阅读器 / 查询页和单文件 Markdown（供离线检索与 RAG 使用）。

- **对外显示名**：电动工具知识库
- **数据规模**：10895 条产品型号（34 个有数据品牌 / 45 个品牌 JSON / 35 个已覆盖图谱品牌） + 2144 条标准目录 + 3601 条委托记录 + 598 条测试方法/用例（216 SQL 用例 + 324 大纲项 + 35 大纲 + 23 企标方法，其中 60 条来自两门培训课程）+ 125 台设备 + 93 条失效案例；另含三科知识点库（安规 1000 / EMC 1039 / 可靠性 1000，共 3039）与离线考试网（45 题 / 100 分随机抽卷）
- **离线可用**：原文、卡片、图片、查询数据全部随站点打包，拷到手机没网也能查
- **无后台依赖**：纯静态文件，部署在 Cloudflare Pages

> 命名区分：**电动工具知识库**（本项目，七库查询与考核站）与 **电动工具行业新闻**（`power-tools-news`，每日采集行业资讯的站点）是两个独立项目，请勿混淆。历史资料里的「工程部」「工程部数字化」等字样为旧称或真实路径记录，现已按新命名体系更新展示文案；`company\gongchengbu\knowledge\` 为工程部站点的上线包路径，与 `company\power-tool-knowledgeBase\` 同源同结构。

---

## 二、六个查询库 + 一个考核库

| 库 | 目录 | 核心数据 | 用途 |
|---|---|---|---|
| 竞品型号库 | `电动工具竞品型号库/` | 10895 条型号 / 34 个有数据品牌 / 45 个品牌 JSON / 35 个已覆盖图谱品牌，产品图与缩略图 | 选型对比、按型号查规格、安规判定前参数确认 |
| 测试标准与认证库 | `电动工具测试标准与认证知识库/` | 2144 条标准目录、25 张限值速查卡、974 篇全文路径 | 查条款限值、确认标准版本、标准全文检索 |
| 测试方法与用例库 | `电动工具测试方法与用例库/` | 598 条（216 SQL 用例 + 324 大纲项 + 35 大纲 + 23 企标方法；课程补充 60 条）、4 套测试方案 | 测前查方法、按产品找用例、减少漏项 |
| 测试设备与工装能力库 | `电动工具测试设备与工装能力库/` | 125 台设备、19 台外校、10 条工装、39 张编号照片 | 设备选型、校准提醒、CNAS/CMA 评审取证 |
| 测试记录库 | `电动工具测试记录知识库/` | 3601 单委托 / 3803 台样品（2024–2026） | 查不合格、查超期、查型号历史 |
| 失效案例库 | `电动工具测试失效案例库/` | 93 条案例（含失效现象/原因/规避措施） | 失效检索与归口分析 |
| 测试知识题库与考试网 | `电动工具测试知识题库/` | 安规 1000 / EMC 1039 / 可靠性 1000 个知识点；45 题 100 分随机考试 | 岗位技能考核、分级抽卷、答案解析 |

前六个是查询库，最后一个是考核库。**2026-12-08 起七个分库统一采用「`index.html` 是首页，查询页 / 考试网 / 原文 / 数据是首页上的链接」结构**：根目录 `index.html` 的七张卡片进入各分库首页，分库首页再进入各自的查询页、阅读器与原文；每个子目录仍保留自己的 `README.md`，含数据来源、字段口径、目录说明和实测统计，深入某个库时先看它。六个分库首页由 `_脚本/build_kb_homepages.py` 生成，竞品型号库首页仍由库内 `电动工具爬虫/build_homepage_intro.py` 生成。

---

## 三、目录结构

```
知识库/
├── index.html                 统一查询门户 + 七库入口卡片（主页）
├── query/data/                统一查询页的数据源（跨库检索）
├── assets/                    站点样式与脚本（css / js）
├── _脚本/                     站点与查询数据构建脚本（见下）
├── 电动工具竞品型号库/         型号数据、图片、爬虫与查询知识库
├── 电动工具测试标准与认证知识库/  标准目录、速查卡、OCR 全文
├── 电动工具测试方法与用例库/    方法与用例结构化数据、测试方案
├── 电动工具测试设备与工装能力库/ 设备台账、外校、工装、编号照片
├── 电动工具测试记录知识库/      三年测试台账主数据与分析
├── 电动工具测试失效案例库/      失效案例与归因
└── 电动工具测试知识题库/        安规/EMC/可靠性知识点库 + 考试网站
```

上线包结构（两个目标完全一致，由 `_脚本/build_deploy_kb.py` 生成，约 1.3 万个文件 / 约 100 MB）：

```text
上线目录/
├── index.html                 统一门户（内嵌跨库检索）+ 七库入口卡片
├── query/data/                四个查询数据 js（models / records / standards / cases）
├── assets/                    样式、品牌数据、品牌 logo
├── models/                    竞品库首页 + query.html + data/ + images/（缩略图 p/、首页所用 src/）
├── standards/                 标准库首页 + data/ + safety-cards.html + offline/（查询走根首页 ?scope=stds）
├── methods/                   方法库首页 + query.html + data/ + solutions.html + offline/
├── equipment/                 设备库首页 + query.html + data/ + offline/
├── records/                   记录库首页 + query.html + data/ + CSV 明细 + offline/
├── cases/                     案例库首页 + query.html + data/ + offline/
└── exam/                      题库首页 + site/ 考试网站 + 三科知识点 JSON
```

> 各库 `index.html` 是首页，`query.html` 是查询页；竞品首页实际引用的 logo / 横幅 / 少量产品图按引用复制到 `models/images/src/`。原文（标准全文 / OCR / 清洗稿 / 速查卡片 md / 型号总表 xlsx 等）只留在正本，不进上线包；速查卡里的「查看全文」链接已改为纯文本标签。

---

## 四、查询入口

- **统一门户**：根目录 `index.html` 仍是聚合门户，顶部搜索框支持型号 / 报告编号 / 标准号 / 任意关键词，输入即出结果；点标签可浏览某个库的全部数据；下方七张卡片进入各分库首页。
- **快捷查询**：门户提供 `?scope=models` / `records` / `stds` / `cases` 等参数直达对应库。
- **分库首页（2026-12-08 起）**：七个分库均有自己的 `index.html`，查询页 / 考试网是首页上的普通链接，不再把查询页本身当首页；竞品库首页三段式（集团商标 / 独立品牌 / 品牌总览）保持不变，只新增返回门户、查询数据、型号数据、库说明与 Excel 入口。
- **各库独立页**：正本各子库自带的 `查询.html`（标准库 2144 条目录查询；题库另设知识点查询 `查询.html`，考试仍走 `考试网站/index.html`）与 `查询知识库/` 下的单文件 md；上线包中它们对应英文路径 `models|standards|methods|equipment|records|cases/index.html` 与 `*/offline/`，原文目录不带过去。
- **品牌墙**：首页默认态「按品牌浏览全部型号」展开后显示 30 个品牌的 logo 卡片（`assets/logo/` + `assets/data/brands.js`），点卡片直接筛该品牌型号；logo 由 `build_site_data.py` 从 `电动工具竞品型号库/图片数据/brands/` 归集。查询数据 `query/data/models.js` 已同步为 10895 行 / 34 个有数据品牌，品牌墙 30 个 logo 卡片是旧 `brands.js` 口径，二者不要混为一谈。
- **单文件 Markdown**：每个库各有一份查询知识库 md，供离线全文检索与 RAG 使用。

---

## 五、构建与更新

所有脚本在 `_脚本/` 和 `query/data/` 下，均在项目根目录执行：

| 脚本 | 作用 |
|---|---|
| `python _脚本/build_query_kb_all.py` | 刷新四库单文件查询知识库 md（型号 / 标准 / 记录 / 案例，幂等） |
| `python _脚本/build_kb_homepages.py` | 重建六个分库统一首页（竞品库首页仍由库内 `build_homepage_intro.py` 生成） |
| `python _脚本/build_site_data.py` | 重建 `assets/data/*.js` 与品牌 logo 汇总 |
| `python _脚本/build_standard_fulltext.py` | 生成标准全文路径与全文索引 |
| `python _脚本/build_deploy_kb.py` | **上线包构建**：从正本生成两个英文路径上线目录（七库首页 + 查询页 + 查询数据 + 首页所需图片，`--dry-run` 先看清单） |
| `python _脚本/sync_knowledge_all.py --only power-tool` | 仅构建 Pages 上线目录（自动转发到 `build_deploy_kb.py`，不会拷回原文） |
| `python _脚本/sync_knowledge_all.py --only gongchengbu` | 仅构建工程部站点内嵌目录（同样转发） |
| `python _脚本/_check_links.py --root <上线目录>` | 体检该目录首页与六库查询页的站内链接（应为 0 缺失） |

> `_build_portal.py`、`_fix_images.py`、`_fix_portal_links.py`、`_analyze_gaps.py` 是历史一次性补丁，不要重复执行（`_build_portal.py` 是纯字符串 replace，二次运行会静默无效果）。

各子库内部还有自己的数据流水线（爬虫、OCR、表格解析等），见各自 README。

**标准库 OCR**：按 `电动工具测试标准与认证知识库/00_索引/OCR计划.md` 分阶段续跑，实时进度用 `python _脚本/kb_ocr_plan.py --status` 查看（需用带 fitz 的 Python 环境）。OCR 数值不可直接当权威引用。

**生成上线包**：用 `build_deploy_kb.py` 从正本构建到 `company\power-tool-knowledgeBase\`（Pages 站，推送后由 GitHub Actions 部署到 `power-tool-knowledgebase`）与 `company\gongchengbu\knowledge\`（工程部 App 内嵌）。两个上线目录只含查询数据、分库首页与首页所需图片、路径全英文；改动只在正本做，不要直接改上线目录，下次构建会覆盖。

```powershell
cd C:\Users\Administrator\Documents\lifeOS\数字化\实验室管理\知识库\_脚本
python build_deploy_kb.py --dry-run          # 先看清单
python build_deploy_kb.py                    # 生成两个上线目录
python _check_links.py --root "C:\Users\Administrator\Documents\lifeOS\company\power-tool-knowledgeBase"
python sync_knowledge_all.py --only power-tool     # 等价转发，兼容旧命令
```

**注入到测试助手 App**：型号库是 `company\tool-test-assistant` 的唯一数据源，用 App 侧的 `tools/inject_kb.py` 生成 320px 缩略图与 1024px 大图（详见该仓库 README 第十一节），不由本目录推送。

---

## 六、维护约定

- 展示标题、页脚、README 中的品牌字样统一为「电动工具知识库」。
- 业务数据（设备台账、委托记录等历史字段）里的原始表述保持原样，以免事实失真。
- 新增资料先落在对应子库，再跑构建脚本刷新查询数据与单文件 md，最后用 `build_deploy_kb.py` 重建两个上线包。
- 安规/可靠性/EMC 知识点库或考试网改动后，必须同步 `电动工具测试知识题库/README.md` 与本 README 的规模、目录与变更记录。
- 各子库 README 的「最后更新」日期随实际改动维护。

<!-- CHG-20261124 -->
## 标准全文清洗与查询数据统一（2026-11-24）
- 对 `电动工具测试标准与认证知识库/05_全文清洗` 的 1954 篇标准全文做了 AI + 本地规则清洗（数字/标准号/条款号保持原样）。
- 全文按类型合并为 **15 份分类文档**，放在 `电动工具测试标准与认证知识库/查询知识库/全文分类/`，附 `索引.md`；每篇用 `<a id="锚点">` + `## 标题` 定位，`standards.js` 的「查看全文」链接已指向这些锚点（原 `全文/` 目录已删）。
- 查询数据源统一：主页 `query/data/*.js` 与库内 `查询数据/*.js` 对齐，竞品型号 **8790**、标准编目 **2144**（旧主文档的 5999/2658 已刷新）。
- 首页 `index.html` 的「标准全文目录」改指向 `全文分类/索引.md`；标准库的 `查询.html` 已删除（检索走首页顶部 `?scope=stds`）。
- `安规标准知识库.html` 内 47 处 `全文/` 旧链接已改指新分类文档锚点。
- 2026-11-25 更正：以上为当时的正本状态；上线包现在不带 `全文分类/` 与 `查询.html`，全文入口只在正本（上线包见第三节结构）。
<!-- /CHG-20261124 -->

<!-- CHG-MOBILE-20261124 -->
## 手机版适配 + Pages 部署修复（2026-11-24）
- **全站手机版**：新增 `assets/css/app-mobile.css` + `assets/js/app-mobile.js`，给 8 个 HTML（首页 + 7 个子页）注入底部「首页/型号/标准/方法/设备/记录/案例」七库快捷导航、安全区避让、窄屏顶栏防竖排、搜索框上下堆叠、表格横滚、图片自适应。手机视口 390px 实测：导航/高亮正常、横向溢出 0。
- **Pages 部署修复**：`02_安全标准.md`（40MB）、`01_标准化管理.md`（17.7MB）超过 Cloudflare Pages 25MiB 单文件上限导致部署失败（线上长期旧版）。已按 `## 篇名` 拆为 `02_安全标准-1..7.md`、`01_标准化管理-1..3.md`（均 <6MB，也低于同步脚本 8MB 上限），并同步修正 `standards.js`（两处）、`安规标准知识库.html`、`index.html`、`索引.md` 的所有锚点引用。
- **约定**：全文分类的单文件必须 <8MB（同步脚本 `MAX_FILE`），超过就按 `##` 篇名拆分并改引用；改动在源目录做后跑 `python _脚本/sync_knowledge_all.py --only power-tool`。GitHub Actions 报 Cloudflare Rate limited（10429）时用本机 wrangler `pages deploy . --project-name=power-tool-knowledgebase --commit-dirty=true` 直传。
<!-- /CHG-MOBILE-20261124 -->

<!-- CHG-EXAM-20261203 -->
## 安规/可靠性知识点库与在线考试网补记（2026-12-03）
- **安规知识点库**：`电动工具测试知识题库/知识点库-安规.json`，1000 个，12 域，pending 12；废止 GB 3883.1-2008/2005 引用已改为 GB/T 3883.1-2014，裸课件依据已补标准号+条款，机器校验 0 问题；留档见 `电动工具测试知识题库/_脚本/安规知识点库核销报告.md`。
- **可靠性知识点库**：`电动工具测试知识题库/知识点库-可靠性测试.json`，1000 个，8 域，pending 156；贴近电动工具/园林工具/锂电工具/电池包/充电器/机电产品，废止 JB/T 10321-2002 升为 2013；留档见 `电动工具测试知识题库/_脚本/可靠性知识点库核销报告.md`。
- **电动工具知识考试网**：`电动工具测试知识题库/考试网站/index.html`，纯静态、电脑手机可用；科目安规/EMC/可靠性，级别实验员/初级/中级/高级；每次随机抽 45 题（单选 30×2 + 多选 10×2 + 简答 5×4），满分 100；交卷自动评分、查看答案解析、只看错题。`exam-data.js` 仅导出 `verify=ok` 知识点，由 `_脚本/build_exam_data.py` 生成并写成纯 ASCII Unicode 转义，兼容本地 `file://` 旧浏览器。
<!-- /CHG-EXAM-20261203 -->

<!-- CHG-HOMEPAGES-20261208 -->
## 七库首页架构与查询数据同步（2026-12-08）
- 根目录 `index.html` 改为聚合门户：保留统一查询区，七张卡片的主按钮全部进入对应分库 `index.html`；标题与统计同步为「七个知识库 / 10895 条产品型号 / 34 个有数据品牌 / 3039 个知识点」。
- 六个分库（标准 / 记录 / 案例 / 方法 / 设备 / 题库）新增统一首页，结构为 hero + 数据概览 + 入口与原文 + CTA；`index.html` 是首页，查询页 / 考试网 / 数据文件是首页上的链接。竞品型号库首页三段式结构未改，只在导航新增 `← 知识库首页`、`查询数据`、`型号数据`、`库说明`、`品牌图谱 Excel`。
- `query/data/models.js` 已从 `电动工具竞品型号库/查询数据/models.js` 同步为 10895 行 / 34 个有数据品牌；品牌墙 `assets/data/brands.js` 仍为 30 个 logo 卡片，属旧口径，后续如需对齐需重跑 `build_site_data.py` 并补齐新品牌 logo。
- 设备库首页原先生成的 `_脚本/fixture_rows.xlsx` 链接不存在（该文件只是 README 中的可选回填表）；已改指实际存在的 `电动工具测试知识库_字段模板.xlsx`（含工装夹具回填 sheet）。
- 终检：门户 + 7 个分库共 8 页，静态 `href/src` 检查 254 条、跳过 4 个 JS 模板变量，真实断链 0；Edge 桌面 1440×900 / 手机 390×844 共 8 组视口渲染零控制台错误、零横向溢出；七张卡片主按钮均指向对应分库首页。
<!-- /CHG-HOMEPAGES-20261208 -->

<!-- CHG-DEPLOY-20261208 -->
## 七库首页同步到两个上线包（2026-12-08）
- `build_deploy_kb.py` 已按七库首页架构调整：七库 `index.html` 落到 `models|standards|methods|equipment|records|cases|exam/index.html`，查询页落到 `*/query.html`（标准库查询仍走根首页 `?scope=stds`），题库落到 `exam/site/`，三科知识点 JSON 与两份核销报告一并入包。
- 竞品首页实际引用的 91 个唯一图片（logo / 集团商标 / 横幅 / 4 张产品图）按引用复制到 `models/images/src/`，路径由 `图片数据/` 改写为 `images/src/`；不再把整个原图目录带进上线包。
- 安规速查卡 `safety-cards.html` 中 47 条指向 `全文分类/` 的断链改为纯文本标签，保留标准名与条款信息。
- `power-tool-knowledgeBase` 与 `gongchengbu/knowledge` 已同步；终检：power-tool 16 个 HTML / 271 条站内链接，gongchengbu 17 个 HTML / 272 条站内链接（多出的 `query/index.html` 是 `content-index.js` 仍引用的历史页，保留），两边断链均为 0、根首页七张卡片，旧长说明与「试试这些」已清除。
- 因全量重写约 1.3 万文件耗时，本次 `power-tool` 用已构建完成的 `gongchengbu/knowledge` 做哈希差异补齐（比对 12882 个文件、复制 30 个）；后续正常构建仍直接跑 `build_deploy_kb.py`。
<!-- /CHG-DEPLOY-20261208 -->
