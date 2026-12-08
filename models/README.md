# 电动工具竞品型号库

> 竞品型号参数库：**45 个品牌 JSON / 10895 条型号** + 产品图，图谱 221 个品牌中 **35 个已入库**；按集团/家族（35 个集团）组织，用来做选型对比和安规判定前的参数确认。
> 页面已拆成两页：`index.html` = **首页**（大标题 + 多品牌横幅 + 集团商标卡片 + 独立品牌区 + **品牌总览 221 品牌平铺可点**）；`查询.html` = **型号查询**（离线，双击即用）。
> 最后更新：2026-12-08（**品牌弹窗升级 + 新版总表落地**：下载文件夹《电动工具品牌集团归属总表 (1).xlsx》新增「国家/地区、主营产品、品牌简介」列（101 条，含创立年份/平台/定位的详版简介），导出为 `型号数据/_品牌集团归属总表.json`（102 品牌，含国家/官网/状态/主营/简介）；`build_homepage_intro.py` 增加 GT_ALIAS 别名映射，把详版简介与主营产品注入 BD（图谱名→总表名以别名对齐，如 STANLEY 史丹利→STANLEY、东成→东成 DongCheng）。**弹窗现在显示：品牌简介 + 主营产品两段正文 + 底部官网地址链接 + 查询数据链接**（`查询.html?q=<lib>`，必须用型号库品牌名 lib 才命中——14 个品牌用图谱英文名搜不到，已改优先 lib；实测 Milwaukee→美沃奇 101 条命中）。终检：BD 221 / 简介 91 / 主营产品 89 / 官网 86 / img 断链 0；Edge 实测弹窗渲染与查询跳转正常）
> 同日集团 Logo 高清替换：Atlas Copco / 宁波大叶 / 浙江博大 BODA 原集团图是 favicon（48×48 / 32×32 / 32×32），已分别换成 Atlas Copco Group 官网 1600×449 PNG、DAYE 官方标识 989×498 JPEG、博大官网 Logo 去噪放大 772×210 PNG；旧 ico 与原噪点图备份在 `图片数据/groups/_低清备份_20261208/`，`_group_logos.json` 已同步。Edge 实测三张卡自然尺寸 1600×449 / 989×498 / 772×210，35 个集团 Logo 零断链，首页 BD 221 / 简介 91 / 主营产品 89 / 官网 86 不变）
> 同日官网入口纠错：`build_homepage_intro.py` 新增 `SITE_FIX` 已核验纠正表，优先级为「品牌真入口 > 已核验纠正 > 总表官网兜底」。修正 IRWIN→irwintools.com、Desoutter→desouttertools.com、HOTO→hototools.com、Steinel→steinel.de、LISTA→listastorage.com；同名异业站 Crescent→crescenttool.com、Lufkin→Crescent 卷尺目录、Wiss→Crescent 剪切目录、Sioux→Snap-on 中国品牌页；Arrow/SK/Goldblatt→arrowtoolgroup.com 对应目录；Cleco→clecotools.com（cleco.com 反爬）；并修正总表把大叶 DAYE 误填成大艺 jsdayi.cn 的错误（改为 daye-group.com）。KRESS/Chicago Pneumatic/fischer/Weller 同步落到地区产品目录。弹窗“官网说明”显示纠正原因；未复核的总表兜底从 46 条降到 27 条；第二轮又逐站核验 27 个品牌，实质改域名 ProTeam→proteam.emerson.com、Atlas Copco→atlascopco.com.cn/zh-cn、SPIT→spitpaslode.fr/en、KEYANG 科本→keyangtools.com，其余 23 个保留原域名并标注「已核验」，总表官网兜底清零。7 个缺口 Logo 已由用户提供并从下载目录落盘为 `logo.LENOX.png`、`logo.Weller.png`、`logo.Bahco.png`、`logo.GearWrench.png`、`logo.Crescent.png`、`logo.Amprobe.png`、`logo.STABILA.png`；其中 6 个在首页 221 品牌内自动引用，Amprobe 不在 221 图谱内仅入库备用。BD 221 / 官网 86 / img 断链 0 不变）
> 同日命名规范化：型号数据 JSON 文件名与 `图片数据/images/<品牌>/` 目录统一为 **国外品牌英文、国内品牌中文**——牧田→Makita、史丹利→Stanley、得伟→DEWALT、安海→Einhell、博世→Bosch、麦太保→Metabo、费斯托→Festool、泛音→FEIN、高壹工机→HiKOKI、喜利得→Hilti、美沃奇→Milwaukee、福莱克斯→FLEX（FLEX 德国品牌，logo/首页早已用英文）；东成与 dongcheng 是**两个不同站点，分开保留**；DCA/DCK/EGO/SKIL 按既有约定保留英文。补采 JSON 已全部并入主数据并归档（17 个，与主数据 100% 重复），**一品牌一个 JSON**。迁移脚本 `电动工具爬虫/migrate_brand_naming.py` + `fix_flex_naming.py`，备份与回滚清单在 `_备份_品牌命名_20261208/`。终检：45 JSON / 10895 条、10760 条 local_image 零失效、缩略图索引 15835 条零失效、查询页 10759 条带图、首页零断链）
> 同日早轮：首页三段式：一集团 / 二独立品牌 / **三品牌总览 221 品牌按集团平铺，点击弹窗看简介**；集团简介整齐键值网格；商标命名规范：**国外品牌英文 `logo.<英文>`、国内品牌中文 `logo.<中文>`**；集团真标 35/35、品牌 logo 41 张；品牌真入口映射扩到 **42 条、首页注入 40/221**；简介 82/221；SKIL/牧田改走官方源站补素材；首页横幅支持 webp 且去重，零断链零占位）
> 上一轮：2026-12-07（「一品牌一爬虫」并发补采：Black+Decker 500 / Craftsman 73 / INGCO 28 / Paslode 3 条；新增 14 张官网首页宣传图、28 个集团商标；修正博世错 logo（原来误抓成 WWF 熊猫图）；首页与查询页拆分）
> 更早：2026-11-23（竞品手工具附件图库收尾：17 品牌 / 9373 型号 / 10806 图，详见「二·补二」）
> 历史快照：2026-11-12（补采安海 Einhell 733 条，国外 10 家全部落地；30 个品牌 logo 按 `logo.<品牌>` 归集；静态门户 `知识库/` 上线）
> 同日晚（七库首页架构）：本库 `index.html` 仍严格保持三段式（集团 / 独立品牌 / 品牌总览），只把顶部导航扩充为 `← 知识库首页`、`首页`、`查询数据`、`型号数据`、`库说明`、`品牌图谱 Excel`；根目录 `index.html` 的七张卡片现在进入各分库首页，根目录 `query/data/models.js` 已同步为 **10895 行 / 34 个有数据品牌**。其余六个分库首页由 `知识库/_脚本/build_kb_homepages.py` 生成，本库首页继续由 `电动工具爬虫/build_homepage_intro.py` 生成，二者互不覆盖。

## 一、这个库是什么

> **当前实测（2026-12-08 弹窗升级 + 命名规范化后）**：45 个品牌 JSON / **10895 条型号**；35 个 images 品牌目录；原图 `图片数据/images/`；缩略图索引 **15835 条**、文件零失效；查询页 `models.js` **10895 行 / 34 品牌 / 10759 条带图**；首页 `BD 221 / 简介 91 / 主营产品 89 / 官网 86 / 总表官网兜底 0 / img 断链 0`。下文表格中的图片数、缩略图数、查询页可显示数为各历史轮次快照，以本行为准。

| 项 | 内容 |
|---|---|
| 数据来源 | 45 个品牌站点/官网产品页：`电动工具爬虫/` 下 `crawler_*.py`（旧）+ `crawl_one_brand.py`（一品牌一爬虫，2026-12-07 起） |
| 型号总数 | **10895 条**（原 8790；本轮新增 Black+Decker 500、Craftsman 73、INGCO 28、Paslode 3，及 SKIL/格力博补采） |
| 组织维度 | **35 个集团/家族**（品牌图谱口径）；库内 34 个品牌文件有数据，图谱 221 品牌中 35 个已覆盖 |
| 子品牌归并 | 泉峰 = 大有 + 福莱克斯 + EGO + SKIL；TTI = 美沃奇 + RYOBI + AEG；SBD = 史丹利 + 得伟；东成集团 = 东成 / DCA / DCK / dongcheng |
| 分类清单 | `型号数据/品牌分类.json`（公司维度，含官网、TTI 归属、待补公司清单） |
| 品牌资料表 | `型号数据/_品牌集团归属总表.json`（102 品牌，源自下载文件夹《电动工具品牌集团归属总表 (1).xlsx》，含国家/官网/官网状态/主营产品/品牌简介；首页品牌弹窗用详版简介与主营产品） |
| 图片 | 原图统一存放 `图片数据/images/<品牌>/`（10885 张，含 `东成系列` 等嵌套目录），品牌 logo 在 `图片数据/brands/logo.<品牌>.*`，**命名规则：国外品牌用英文名（如 `logo.Makita.png`/`logo.FEIN.png`/`logo.HomeDepot.png`），国内品牌用中文名（如 `logo.东成.png`/`logo.宝时得.png`/`logo.泉峰.png`）；DCA/DCK 作为东成子品牌代号保留英文**；缩略图 8784 文件 / 48.6 MB（索引 13057 条，按内容 md5 全局去重，跨品牌同图只存一份），查询页 8569 条型号可显示图片（占 8790 的 97.5%）。**坏图已清零**：修复了下载脚本 JPEG 魔数误判 bug，救回 1384 张误判失败 + 288 张坏图。东成缺图已从 167 降至 141（本地东成系列图库回填 20 + 东成官网 API 重爬 7）；剩余整机缺口 34 个（空压机/角磨机/冲击扳手/钉枪/投线仪等，实测东成官网在售 435 产品中无此品类，无法爬取，见 `型号数据/东成整机缺图清单.csv`）+ 配件 106 个不计缺口；中坚已全部补齐：原缺 37 个型号是当年爬虫只认 `/uploads/image/` 路径、漏掉了官网列表页的 `/uploads/homes/` 封面图，重爬列表页后 95/95 有图（原文件备份为 `.bak`）。全库剩余缺口为东成整机 34 个 + 配件 106 个（见上）。已把最新 `型号数据/`、`图片数据/缩略图库/`、`查询数据/models.js` 导入 `company/gongchengbu`（查询页直接生效）与 `company/tool-test-assistant`（`public/kb/` + 主界面 8,790 条；列表用 320px 缩略图、详情用 1024px 大图，由该仓库 `tools/inject_kb.py` 生成） |
| 用途 | 竞品参数对比、按型号查规格、给测试选样品 |

## 二、目录里有什么

```
型号数据/                        ★ 产品数据：45 个品牌 JSON、品牌分类.json、总表 xlsx、URL 缓存与日志
  _品牌爬虫配置.json             一品牌一爬虫配置（官网/产品页/集团/模式/脚本/logo/输出）
  _并发爬虫结果.json             并发补采逐品牌结果（型号数、图片数、状态、日志）
  _爬虫日志/<品牌>.log           每个品牌一份独立日志
图片数据/                        ★ 图片：images/<品牌>/ 产品原图，brands/ 品牌 logo（logo.<品牌>.*），缩略图库/ 320px WebP 与索引
  brands/_品牌拼接横幅.jpg       首页横幅（各官网首页宣传图拼接，14 品牌）
  groups/<集团名>.<ext>          集团商标（35 个全部真图，0 占位；此前 7 个占位已用 Wikimedia/官网/brands 现有 logo 替换）
  banners/<品牌>.jpg             各官网首页宣传图素材（14 张）
  竞品手工具附件图库/            独立子库：17 品牌 / 9373 型号 / 10806 图（2026-11-23 收尾，详见「二·补二」）
查询数据/models.js              查询.html 的全量数据源（10895 行）
查询知识库/                      单文件查询知识库 md（每库一份）
电动工具爬虫/                    爬虫与构建脚本（本身不再存数据）
  common.py                     OUTPUT_DIR / IMAGE_BASE_DIR 指向上面两个目录
  fetch_missing_images.py       补图：官网直链 -> 图片数据/images/<品牌>/ 并回填 local_image
  build_query_kb.py             重建 models.js + 四库单文件 md
  build_thumbs.py / crawl_brand_logos.py / crawler_*.py
  ── 2026-12-07 新增（见「二·补三」）──
  build_crawler_config.py       生成「一品牌一爬虫」配置
  crawl_one_brand.py            单品牌 worker（Shopify / JSON-LD / 产品列表 + logo + 图片）
  crawl_all_brands.py           并发调度器（每品牌一个独立进程 + 独立日志）
  merge_supplement.py           合并各品牌补采数据进主库 + 补图
  fetch_banner_photos.py        抓各官网首页宣传图 -> 图片数据/banners/
  fetch_group_logos.py          抓集团商标 -> 图片数据/groups/（并修正抓错的品牌 logo）
  build_homepage_intro.py       生成首页 index.html + 把 查询.html 还原成纯查询页
  build_brand_map_excel.py      生成品牌图谱 Excel（集团总表 / 图谱对照 / 缺口 / 全量型号 / 独立品牌区）
  report_missing_assets.py      生成《待补商标与型号清单.md》
index.html                      ★ 首页：品牌图谱（大标题 + 横幅 + 集团商标卡片）
查询.html                       型号查询页（纯查询，离线可用）
待补商标与型号清单.md            ★ 需要人工补的商标图 / 型号清单
电动工具品牌图谱与型号库对照.xlsx  35 集团总表 / 221 图谱品牌对照 / 缺口 / 10895 条全量型号
产品目录/ 竞品信息/ 型号数据库/   历史资料（PDF 目录、年报、早期 xlsx）
```

## 二·补 数据落盘规范（2026-11-12 起）

以后新爬或重爬品牌，数据只填这两个目录，不再用旧的 `output/` 与 `图片库/`：

| 内容 | 落到 | 命名 / 说明 |
|---|---|---|
| 产品 JSON、分类、总表、URL 缓存、日志 | `型号数据/` | `<品牌>_产品数据.json`、`品牌分类.json`、`_XXX_urls.json` |
| 产品原图 | `图片数据/images/<品牌>/` | URL 的 md5 前 12 位 + 扩展名，自动去重 |
| 品牌 logo | `图片数据/brands/` | `logo.<品牌>.<ext>` |

- `common.py` 的 `OUTPUT_DIR` / `IMAGE_BASE_DIR` 已指向这两个目录；新爬虫直接 `from common import OUTPUT_DIR, IMAGE_BASE_DIR` 即可。
- 爬虫跑完执行 `python fetch_missing_images.py` 补齐只有官网直链的图片，并把 `local_image` 回填成相对本库根目录的路径（如 `图片数据/images/Einhell/xxx.jpg`）；失败明细写 `型号数据/_图片下载失败.json`。
- 需要查询页显示图片时再跑 `python build_thumbs.py` 重建缩略图索引。
- 2026-11-12 已把历史 JSON 里 4022 条失效的绝对路径 `local_image` 修成有效相对路径。

## 二·补二 竞品手工具附件图库（2026-11-20 ~ 11-23，已收尾）

独立子库，位置 `图片数据/竞品手工具附件图库/`，与上面 8790 条整机型号库**分开统计**，也不走「二·补」的 `images/<品牌>/` 落盘规范。用途：手工具/附件竞品品牌的型号与图片存档，供测试对标与培训参考（内部使用）。

- **规模（实测）**：17 个有数据品牌，**9373 型号 / 10806 图**（汇总按 `.jpg/.png/.webp` 口径；另有 28 张 `.jpeg`，按图片文件计为 10834 张）。各品牌 `<品牌>_products.json` 引用的图片**全部存在**，无缺图。
- **交付物**：`_汇总.json`、`_说明.md`、`_抽查联系表.jpg`、各品牌 `<品牌>_products.json` + 同名目录原图；爬虫脚本归档在 `_scripts/`（勿再依赖 Temp 目录）。

| 品牌（型号 / 图） | 品牌（型号 / 图） |
|---|---|
| 世达 SATA 4304 / 4184 | 长城精工 2478 / 2478 |
| 宝工 Pro'skit 1162 / 2724 | 史丹利 279 / 272 |
| 田岛 Tajima 204 / 204 | 老A 180 / 180 |
| 易尔拓 YATO 144 / 144 | 乐客 LEUCO 136 / 136 |
| 钢盾 SHEFFIELD 116 / 116 | 兼房 KANEFUSA 88 / 88 |
| 富世华 Husqvarna 62 / 62 | 黄河旋风 53 / 53 |
| 诺顿 Norton 47 / 47 | 波斯 BOSI 43 / 43 |
| 博深 BOSUN 35 / 33 | 凯尼派克 KNIPEX 32 / 32 |
| 黑旋风 HXF 10 / 10 | 捷科 / 绿林 0 / 0（空目录） |

- **当前状态**：已收尾，无爬虫进程；最后写入 2026-11-23 14:15（富世华补跑至 62）。`_汇总.json` 与 `_说明.md` 已刷新到实测值。
- **未跑 / 后续可选**：
  - 世达其余 4 类（网络专供 / 汽车设备 / 个人防护 / 世达臻选）：仅五金工具 199 页跑完；WAF 限速，预计数小时起。
  - 博深全量扩容：需等 WAF 冷却后重抓 4 个分类页 + 60 个详情页，半小时以上。
  - 捷科 JETECH / 绿林 Greener：目录为空，动态加载 / CDN 567 未攻克；富世华建筑站为 SPA 未抓。
- **续跑方式**：改 `_scripts/crawl_sata_v2.py` 第 60 行 `CATS` 后增量跑（已抓型号自动跳过）；跑完执行 `_scripts/summary_comp.py` 重出汇总与联系表。`cleanup_imgs.py` 会按尺寸删图且同时扫描 `供应商图库/`，非必要不要跑。

## 二·补三 一品牌一爬虫 + 首页/查询页拆分（2026-12-07）

### 1）页面结构

| 文件 | 作用 |
|---|---|
| `index.html` | **首页**：大标题（居中）→ 多品牌横幅照片 → 统计平铺 → 集团卡片（**上半部品牌图片铺满，下半部信息介绍，品牌标题居中**）；导航可跳到查询页与 Excel |
| `查询.html` | **型号查询页**：纯查询（搜索、筛选、型号详情、跨库跳转），离线可用，顶部有「首页」入口 |
| `电动工具品牌图谱与型号库对照.xlsx` | 6 个 Sheet：集团总表 / 图谱品牌对照 / 型号库缺口 / 全量型号明细 / 口径与来源 / 独立品牌区 |

首页素材来源：横幅由 `图片数据/banners/<品牌>.jpg`（各官网首页宣传实拍图，14 张）拼接成 `图片数据/brands/_品牌拼接横幅.jpg`；官网只给了企业形象宽条图（如东成握手横幅）时，自动换成该品牌产品图；横幅品牌名在图块下方**居中**。卡片优先用 `图片数据/groups/<集团名>.<ext>` 的**集团商标**（TTI、泉峰、博世集团等 35 个），没有集团图才退回品牌 logo / 产品图。顶部导航（库名 + 首页 / 型号查询 / 品牌图谱 Excel）整体**居中**。

### 2）一品牌一爬虫

```bash
cd 电动工具爬虫
python build_crawler_config.py                       # 生成/刷新 _品牌爬虫配置.json
python crawl_all_brands.py --scope gap --workers 4 --download-images   # 并发跑缺口品牌
python crawl_all_brands.py --brands ECHO,Craftsman --workers 1        # 只重跑指定品牌
python merge_supplement.py --download                # 补采数据合并进主库 + 补图
```

- **一个品牌一个进程**：调度器给每个品牌单独起 `crawl_one_brand.py`（有历史专用脚本的品牌直接跑 `crawler_*.py`），互不覆盖、失败可单独重跑。
- **四种模式**：`legacy`（已有专用脚本）/ `shopify`（`/products.json` 全量）/ `auto`（自动探测 Shopify → JSON-LD → 产品列表页 + 详情页）/ `logo`（只补商标）。
- **产物**：型号 → `型号数据/<品牌>_补采产品数据.json`；图片 → `图片数据/images/<品牌>/`；logo → `图片数据/brands/logo.<品牌>.*`；日志 → `型号数据/_爬虫日志/<品牌>.log`；汇总 → `型号数据/_并发爬虫结果.json`。
- **本轮结果**：15 个缺口品牌并发（5 并发），Black+Decker 500、Craftsman 73、INGCO 28、Paslode 3 条入库；其余 12 个（ECHO / Husqvarna / Kobalt / Husky / HDX / Snap-on / Ridgid / Paslode 部分 / Gardena / Panasonic / Dremel / Werner）官网是 SPA / 反爬 / 无结构化产品页，需人工定位型号目录。

### 3）商标与横幅素材

```bash
python fetch_banner_photos.py --refresh   # 抓 14 个官网首页宣传图 -> 图片数据/banners/
python fetch_group_logos.py --refresh     # 抓 35 个集团商标 -> 图片数据/groups/，并修正抓错的品牌 logo
python build_homepage_intro.py            # 刷新首页 index.html
```

- **集团商标优先**：TTI、泉峰 Chervon、博世集团、牧田、喜利得、费斯托、史丹利百得、东成、宝时得、Husqvarna 等逐个集团从集团官网取真图。
- **7 个占位集团已全部清零（2026-12-07）**：
  - SBD 史丹利百得、WernerCo、Vontier/Fortive：用已落盘的 `groups/<集团名>.png` 真图（此前脚本仍引用旧 `.svg` 导致断链，已同步修 `_group_logos.json` 缓存）。
  - Ingersoll Rand：Wikimedia Commons `Ingersoll Rand logo.svg` 真商标。
  - GreatStar 巨星科技：`en.greatstartools.com` 官网 logo 缩放为 1200×267 PNG。
  - Panasonic / Chervon 泉峰 / 锐奇 KEN：`图片数据/brands/` 已有 `logo.Panasonic.png` / `logo.EGO.png`（泉峰旗下）/ `logo.锐奇.png`，直接复制成 `groups/<集团名>.png`；旧文字占位 SVG 已移入 `_备份_商标_20261207/groups/`（`.bak`）。
  - 重跑 `python build_homepage_intro.py` 后首页 35 个集团卡片全部真图、零断链、零「待人工替换」文字。
- **已修正错误 logo**：`logo.Bosch` 原误抓成 WWF 熊猫宣传图，已换成博世官方标志；Black+Decker / DEWALT / Stanley / Milwaukee 一并重抓。首页曾断链的 `logo.DEWALT.png` / `logo.Hilti.png` / `logo.Einhell.png` 从 `_备份_商标_20261207/brands/` 恢复到 `图片数据/brands/`。

### 4）人工待办

`待补商标与型号清单.md`（由 `report_missing_assets.py` 生成）列出：**抓不到的集团商标 0（已清零）**、缺 logo 的图谱品牌（177，已从备份补回 CRAFTSMAN/DCA/DCK 3 张，本轮又补入 SKIL）、型号仍为空的品牌（185）、规格稀疏需重爬的品牌（5）、本轮并发补采逐品牌结果。剩余缺口主要是官网 SPA/反爬/无结构化产品页，非本地文件可解；补完图后重跑 `build_homepage_intro.py` 即可刷新首页。

## 二·补三·补 集团入口 ≠ 品牌真入口（2026-12-08，重要）

用户指出：集团官网只是入口页（公司简介/品牌导航），**必须找分品牌的真正产品站**才爬得到型号。实测对比：

| 集团入口（无产品目录） | 品牌真入口（有产品目录） | 项 |
|---|---|---|
| `dongcheng.com`（公司简介 + 访问东成/DCA/DCK） | `dongcheng-tool.com`（东成品牌站，直流/交流/测量/气动等九大品类） | 东成 |
| `dongcheng.com` | `dcatools.com`（DCA）、`dcktool.com`（DCK）、`dongchengtool.com`（国际站，无连字符） | 东成子品牌 |
| `stanleyblackanddecker.com`（SBD 集团） | `stanleytools.com`（STANLEY 品牌站，产品目录 `/en-us/products/hand-tools`） | 史丹利 |
| `bosch.com`（集团） | `bosch-professional.com`（专业工具站）/ `boschtools.com`（北美） | 博世 |
| `makita.com`（集团/IR） | `makitatools.com`（产品站） | 牧田 |
| `hilti.group`（集团） | `hilti.com`（产品站） | 喜利得 |
| `ttigroup.com`（集团） | `milwaukeetool.com` / `ryobitools.com` / `aeg-powertools.eu`（三个品牌各自独立） | TTI |
| `chervongroup.com`（集团） | `egopowerplus.com` / `flex-tools.com` / `skil.com`（三个品牌各自独立） | 泉峰 |
| `positecgroup.com`（集团；注意 `positec.com` 是加拿大 POS 公司，非宝时得） | `worx.com` / `worx.cn`（WORX 品牌站） | 宝时得 |
| `globetools.com`（上市主体） | `greenworkstools.com`（品牌站） | 格力博 |
| `husqvarnagroup.com`（集团） | `husqvarna.com`（品牌站） | 富世华 |
| `einhell.com`（集团+品牌门户） | `einhell.de`（纯产品目录） | 安海 |

- **落盘**：`型号数据/_品牌真入口对照.json`（42 条：集团入口/品牌真入口/产品页/备注）、`型号数据/_品牌真入口验证.json`（实测状态与标题；HTTP 200 共 37 条，另 DCA/麦太保/泛音 403、史丹利 000、Black+Decker 429 均为反爬/限流，入口域名本身已核对）。
- **脚本已同步**：`probe_site_assets.py`（logo/banner 探测）与 `probe_brand_sites.py`（型号探测）的 SITES 已把集团入口换成品牌真入口；东成/史丹利/博世/牧田/格力博/FLEX/麦太保/安海等全部改正。
- **效果**：旧域名 `stanleyworks.com` 超时，换成 `stanleytools.com` 后成功抓到 STANLEY 黄底黑字 logo；东成真入口抓到新 banner（1.4MB）。批量补爬 11 个品牌：AEG/EGO/安海/美沃奇/费斯托/格力博/东成抓到 banner，9/10 成功。SKIL 官网 429 限流、牧田产品页 500，浏览器探测均超时；改从官方源站 `prod-obs.skil.com` 与 `makitatools.com` CDN 直接落盘 `logo.SKIL.svg` / `SKIL.jpg`（3840×1700）/ `牧田.webp`（1920×800），并同步 `图片数据/banners/_banner_sources.json` 到 17 条。
- **首页品牌总览已接入真入口**：221 品牌中 **40 个**弹窗新增「品牌官网」可点链接（东成→dongcheng-tool.com、史丹利→stanleytools.com、Bosch→bosch-professional.com、Makita→makitatools.com、Hilti→hilti.com、Craftsman/Dremel/ECHO/Gardena/INGCO/Paslode/Snap-on/Werner、国内 YAT/DEVON/TOPSUN/大艺/得力/博大/锐奇等），其余 181 个为子品牌无独立官网或入口仍在核对。数据由 `build_homepage_intro.py` 从 `型号数据/_品牌真入口验证.json` 内嵌，匹配同时看图谱品牌名与「型号库品牌」列。
- **第二轮 27 个总表官网兜底清零（2026-12-08）**：对 Oreck/Vax/Hoover/Dirt Devil/LENOX/PORTER-CABLE/BOSTITCH/RIDGID/KlauKe/GREENLEE/ProTeam/SPIT/Atlas Copco/SATA/GearWrench/FLUKE/TANOS/SHAPER/BAHCO/ROCKWELL/SHOP-VAC/BeA/WORKPRO/ZARGES/Weather Guard/STABILA/KEYANG 科本逐个检索官网或抓取页面后写入 `SITE_FIX`。**4 个改域名**：ProTeam→`proteam.emerson.com`（proteam.com 非官方入口）、Atlas Copco→`atlascopco.com.cn/zh-cn`（原 group 站是集团营销页）、SPIT→`spitpaslode.fr/en`（原域名是 ITW 品牌地图）、KEYANG 科本→`keyangtools.com`（原 keyang.com 是公司总部站）；其余 23 个确认为品牌产品站并标注「已核验」。403/429/反爬只算站点存在证据，不据此判无官网。重建后 BD 221 / 官网 86 / 总表官网兜底 0 / img 断链 0。
- **首页横幅**：`build_homepage_intro.py` 现在识别 jpg/jpeg/png/webp，按品牌去重（webp 优先）并按重点品牌排序，避免费斯托旧 "Festool SERVICE" 图与新官网图重复；拼接横幅仍为 `图片数据/brands/_品牌拼接横幅.jpg`（2400×380）。`probe_site_assets.py` 保存 banner 时自动回写 `_banner_sources.json`。
- **易混点**：Metabo（德国 `metabo.com`）≠ Metabo HPT（原日立工机 `metabo-hpt.com`）；HiKOKI 原日立工机 2018 改名，老 `hitachi-powertools.*` 是历史域名；AEG 产品目录在 `aeg-powertools.eu/en-eu`，北美无 AEG 产品线。

## 二·补四 官网可达性探测（2026-12-07）

- 脚本 `probe_site_assets.py` 内 `SITES` 共 **126 个官网候选**（品牌 + 集团），用并发 curl 探测首页；结果落盘 `型号数据/_图谱品牌官网可达性.json`（含品牌/官网/HTTP 状态）。
- **可达 84/126（67%）**：HTTP 200 正常 72、403 反爬但站点存活 10（Panasonic/麦太保/Home Depot/Steinel/STABILA/holmatro/KlauKe/steinel/TITAN/WALLY）、429 限流 2（Ingersoll Rand/LEISTER）。
- **不可达 42**：多为域名失效/代理拦截/证书问题（DCA、DCK、博大、史丹利、锐奇、Chervon 旧域、GreatStar 旧域、大量德国小品牌）。403/429 用浏览器或官网 alternate 域仍可抓 logo/banner。
- 注意：图谱 221 品牌并非都有独立官网（多数为集团旗下子品牌），126 个候选是"能对应到独立域名"的那部分；`probe_site_assets.py --only <品牌>` 可用有头 Edge 抓具体站点的 logo/banner。

## 三、现状（实测数字）

> 下方「各品牌参数丰富度 / 字段填充率 / 图片与缩略图」三处统计仍是 **2026-11-10 的 21 品牌 / 5263 条快照**，未含本轮新增品牌；最新条数以本节「品牌覆盖」表和 Excel 汇总页为准。

### 品牌覆盖（公司维度：东成集团单列 + 国内 10 家 + 国外 10 家 = 21 家公司 / 30 个品牌文件）

| 维度 | 公司 | 子品牌（已采） | 条数 |
|---|---|---|---|
| 东成系 | 东成集团 | 东成 / DCA / DCK / dongcheng | 1834 |
| 国内 | 得力集团 | 得力 | 360 |
| 国内 | 泉峰 | 大有 / 福莱克斯 / EGO / SKIL | 808 |
| 国内 | 宝时得 | 威克士 | 113 |
| 国内 | 浙江博大 | 博大 | 147 |
| 国内 | 江苏大艺 | 大艺 | 86 |
| 国内 | 格力博 | 格力博 | 76 |
| 国内 | 锐奇 | 锐奇 | 55 |
| 国内 | 宁波大叶 | 大叶 | 55 |
| 国内 | 浙江亚特 | 亚特 | 68 |
| 国内 | 浙江中坚 | 中坚 | 95 |
| 国外 | 牧田 | 牧田 | 1193 |
| 国外 | SBD | 史丹利 / 得伟 | 1041 |
| 国外 | 博世 | 博世 | 415 |
| 国外 | 麦太保 | 麦太保 | 264 |
| 国外 | 费斯托 | 费斯托 | 228 |
| 国外 | 泛音 | 泛音 | 176 |
| 国外 | TTI | 美沃奇 / RYOBI / AEG | 802 |
| 国外 | 高壹工机 | 高壹工机 | 134 |
| 国外 | 喜利得 | 喜利得 | 107 |
| 国外 | 安海 | 安海（Einhell） | 733 |
| **合计** | **21 家公司** | **30 个品牌文件** | **8790** |

合计 **8790 条 / 21 家公司 / 30 个品牌文件**。东成集团单列，不占国内 10 家名额；福莱克斯 FLEX 归泉峰（国内）；国外第 10 家 **安海 Einhell** 已补采 733 条，泛音因专业创新标杆予以保留，**富世华 Husqvarna** 列为园林机械备选待补公司、未计入十家。

本轮新增/重做（2026-11-12）：

- **安海 Einhell 补采（+733 条）**：集团站 `einhell.com` 无产品目录，改用 `einhell.co.uk` 英文 TYPO3 产品站；`sitemap.xml` → `itemrepoitems` 取 736 个 `/p/<货号>-<slug>/` 产品页，规格在 `id="technical-details"` 的 div 键值表，产品图为 cloudfront CDN 直链；3 个页面失败，URL 清单缓存在 `型号数据/_EINHELL_urls.json`
- **dongcheng**（dongchengtool.com，686 条）：东成英文国际站，与中文站型号可能重叠，按站点单列进东成集团
- **亚特 YAT**（yattool.cn，68 条）：国内 10 家之一，型号 `YT****`，官网未标价
- **东成 B2B 型号归并**：东成 B2B 商城的 639 条均为东成自有型号（非独立电商型号类），并入「东成」并保留 B2B 来源记录，东成 333 → 972
- **大叶**（55）/ **中坚**（95）：官网爬取，均无官网标价
- **按公司维度统一**：`apply_brand_types.py` 回写 `brand` / `brand_type` / `brand_group` / `company`，汇总页与每个公司 sheet 按子品牌分组；21 家公司全部有数据、全部建 sheet
- **子品牌补采（+1251 条）**：
  - 泉峰 **EGO**（egopowerplus.com，24 条）：Magento 站，`/products/?p=N` 翻页，详情用 JSON-LD 取型号/图/描述；属电池户外动力设备（OPE），全系 56V
  - 泉峰 **SKIL**（skil.com，526 条）：Shopify 站，直接 `/products.json?limit=250&page=N` 取全量，含 SKU / 价格(USD) / 图片 / 描述
  - TTI **RYOBI**（ryobitools.com，500 条）：产品 sitemap 约 2834 个 URL（大量套装变体），**限量取前 500**；详情解析 JSON-LD Product + 规格键值表
  - TTI **AEG**（aeg-powertools.eu，201 条）：`/en-eu/sitemap.xml` 取产品页，解析 `<ul class="ct-specifications-list">` 的 `data-specification` 键值，型号取 `ModelVariant` 的 `<h4>`（一个页面可含多个变体）
- **国外第 10 家**：安海 Einhell（德国，独立上市、标准电动工具品牌），2026-11-12 完成补采 733 条
- **品牌官网**：30 个品牌真实官网写入汇总页与各公司 sheet（`型号数据/_品牌官网.json`）

历史新增/重做（2026-11-10）：

- **牧田 Makita**（makita.com.cn，1193 条）：PHP 站必须先访问产品页拿 PHPSESSID；列表页 `?tid=N&page=P` 翻页；**产品图必须带会话下载，且只能取 `.jpg`**（站内 `.png` 是页头 logo，早期误抓 1176 张全一样）
- **泛音 FEIN**（fein.com 英文站，176 条）：走 `en_us/?type=841132` 的 sitemapProMachine；规格在 `id="technical-data"` 区成对 card div
- **福莱克斯 FLEX**（flexpowertools.com，80 条）：Magento SSG，分类页每页 7 条必须 `?p=N` 翻页；统一 24V 平台
- **费斯托 Festool**（festool.com 美国站，228 条）：SPA 但有匿名 JWT + `/api/products/grid` POST 接口（token 1h 有效，已缓存在 `_festool_token.json`）；详情页 SSR HTML 内嵌完整 `technicalData.tableContent`；图片 CDN 慢，用 curl 并行下载
- **格力博 Greenworks 重爬**（greenworkstools.com 美国官方商城，76 条）：原 360 条俄文废数据全部废弃。站点是 Shopify + Cloudflare，requests 403、headless 被识别，**必须用有头 Chrome（headless=False）过盾**；`/collections/all` 只剩 2 个商品，真实目录分散在 51 个分类集合里；详情规格在 `div.feature-item` + `table.product-specifications`

各品牌参数丰富度（有参数 / 有功率 / 有电压 / 有重量）：

| 品牌 | 条数 | 有参数 | 有功率 | 有电压 | 有重量 |
|---|---|---|---|---|---|
| 牧田 | 1193 | 1062 | 672 | 70 | 1047 |
| 得伟 | 593 | 337 | 0 | 228 | 249 |
| 史丹利 | 448 | 213 | 0 | 7 | 51 |
| 博世 | 415 | 393 | 171 | 163 | 272 |
| 得力 | 360 | 84 | 0 | 1 | 0 |
| 东成 | 333 | 202 | 0 | 168 | 17 |
| 麦太保 | 264 | 264 | 0 | 88 | 264 |
| 费斯托 | 228 | 203 | 78 | 57 | 152 |
| 大有 | 178 | 178 | 76 | 21 | 101 |
| 泛音 | 176 | 176 | 110 | 52 | 174 |
| 博大 | 147 | 138 | 0 | 136 | 8 |
| 高壹工机 | 134 | 122 | 22 | 89 | 96 |
| DCA | 113 | 80 | 0 | 22 | 74 |
| 威克士 | 113 | 113 | 39 | 78 | 112 |
| 喜利得 | 107 | 107 | 32 | 79 | 87 |
| 美沃奇 | 101 | 101 | 2 | 56 | 40 |
| 大艺 | 86 | 86 | 22 | 46 | 77 |
| 福莱克斯 | 80 | 80 | 0 | 80 | 77 |
| 格力博 | 76 | 70 | 13 | 71 | 39 |
| DCK | 63 | 61 | 0 | 21 | 58 |
| 锐奇 | 55 | 51 | 32 | 7 | 1 |
| **全表** | **5263** | **4121** | **1269** | **1540** | **2996** |

参数最实在的是博世、麦太保、泛音、牧田、费斯托、喜利得、美沃奇；得力、东成电压功率几乎全空（官网页面本身没写）。

### 字段填充率（5263 条里有多少条真有值）

| 字段 | 有值 | 说明 |
|---|---|---|
| 产品图 | **99%**（5262 条） | local_image 全部指向 `图片数据/` 现存文件 |
| 产品型号 | 98% | 54 条无型号（配件/套装类） |
| 完整规格参数 | 78% | 官网详情页整段抓下来的 |
| 重量 | 56% | |
| 电源类型 | 56% | |
| 空载转速 | 30% | |
| 额定电压/平台电压 | 29% | 充电工具官网多不写额定电压，只标平台电压 |
| 额定功率 | 24% | |
| 冲击频率 | 10% | |
| 转矩 | 8% | |
| 电池容量 | 5% | |
| 冲击能量 | 2% | |
| 价格 | 1%（97 条） | 只有格力博/费斯托部分有 |

### 图片与缩略图（2026-11-10）

- `图片数据/`：7099 张 / 1.6 GB（牧田 1190、费斯托 222、格力博 419、泛音 134、福莱克斯 79）
- `图片数据/缩略图库/`：**分品牌目录** `p/<品牌>/<内容md5前12位>.webp`，5368 张 WebP（320px / q72）/ 28.4 MB，索引 7017 条；同品牌同图多文件名只压一份（实测跨品牌共享为 0，分目录无体积代价）
- 高壹工机 14 张下载截断的源图已重新下载修复；格力博 2 张旧俄文数据残留坏图已删除
- `电动工具爬虫/images` 已删除（866 MB 重复副本），`common.py` 下载目录统一指向 `图片数据/images`
- 全部 21 个品牌 JSON 的 `local_image` 指向 `图片数据/` 实际文件，历史失效路径已修复

## 四、进度

- [x] 30 个品牌文件、8790 条型号按 **21 家公司** 组织（东成集团单列 + 国内 10 + 国外 10，安海已补采 733 条）
- [x] 按公司维度统一：`brand` / `brand_type` / `brand_group` / `company` 回写全部 JSON，`品牌分类.json` 落盘（公司维度）
- [x] 东成 B2B 型号 639 条归并「东成」（非电商型号类）；大叶 55 / 中坚 95 / dongcheng 686 / 亚特 68 入表；福莱克斯归泉峰（国内）
- [x] 子品牌补采：泉峰 EGO 24 / SKIL 526、TTI RYOBI 500 / AEG 201（+1251 条）
- [x] 30 个品牌真实官网写入汇总页与各公司 sheet
- [x] 牧田 1193 / 泛音 176 / 福莱克斯 80 / 费斯托 228（图片齐全率 96%+）
- [x] 格力博换美国官方商城重爬，俄文废数据清除（360 → 76 条真数据）
- [x] 图片去重 + 缩略图增量重建（5367 张 / 28.4 MB，新品牌已入索引）
- [x] **安海 Einhell 补采**：`einhell.co.uk` 736 个 URL，入表 733 条（3 个失败）
- [x] **品牌 logo 补全**：`crawl_brand_logos.py` 按 `logo.<品牌>` 存入 `图片数据/brands`，30 个品牌全部有 logo（含文字徽标兜底）
- [x] **静态门户上线**：`知识库/` 首页、电动工具企业、标准库、测试记录、失效案例、查询入口 6 页
- [ ] **站点查询数据重建**：`build_kb_data.py`（gongchengbu 仓库）重导出查询 JSON
- [ ] 价格字段大多为空，要的话单独抓
- [ ] 缩略图可再压（`--side 240 --quality 65` 可再省一半）
- [x] **查询知识库补齐**：原上传包已改名，用 `build_query_kb.py` 重建为 30 品牌 / 8790 条全量 md 包，并生成单文件合并版
- [x] **竞品手工具附件图库收尾**（2026-11-23）：17 品牌 / 9373 型号 / 10806 图，汇总与说明已刷新，详见「二·补二」
- [x] **首页商标收尾**（2026-12-07）：集团商标缺口 7→0（35 个集团卡片全部真图）；首页零断链、零占位文字；3 张断链品牌 logo（DEWALT / Hilti / 安海）从备份恢复；`待补商标与型号清单.md` 已重跑
- [ ] **剩余缺口（非本地文件可解）**：178 个图谱品牌缺 logo、185 个品牌型号为空、5 个品牌规格稀疏——官网 SPA/反爬/无结构化产品页，需逐个定位型号目录或用有头浏览器，见 `待补商标与型号清单.md`

## 五、怎么重建

```bash
cd 电动工具爬虫

# 1. 重新爬某个品牌（统一在 电动工具爬虫/ 下运行，产物写入 型号数据/ 与 图片数据/）
python crawler_dongcheng.py     # 东成中文站
python build_missing_brands.py  # dongcheng 英文站 + 亚特
python crawl_daye_topsun.py     # 大叶 + 中坚
python crawler_makita.py        # 牧田（先访问首页拿 PHPSESSID；图片取 .jpg 且带会话）
python crawler_fein.py          # 泛音（en_us 产品 sitemap）
python crawler_flex.py          # 福莱克斯（分类页 ?p=N 翻页）
python crawler_festool.py       # 费斯托（Playwright 取 token → grid API → 详情 SSR；图片用 curl）
python crawler_greenworks.py    # 格力博（有头 Chrome 过 CF；51 个集合翻页）
python crawler_ego.py           # 泉峰 EGO（Magento /products/?p=N，JSON-LD）
python crawler_skil.py          # 泉峰 SKIL（Shopify products.json 全量）
python crawler_ryobi.py         # TTI RYOBI（sitemap + JSON-LD，限量 500）
python crawler_aeg.py           # TTI AEG（en-eu sitemap + ct-specifications-list）

# 2. 按公司维度回写 company / brand_type + 生成 品牌分类.json
python apply_brand_types.py

# 3. 汇总成总表（openpyxl 只装在 Python 3.14；本机默认 python 是 3.15，无此包）
& 'C:\Users\Administrator\AppData\Local\Programs\Python\Python314\python.exe' generate_full_excel.py

# 4. 缩略图增量重建（本目录自含）
python build_thumbs.py

# 5. 重建查询知识库 md 包 + 查询数据/models.js（本目录自含）
python build_query_kb.py
```

## 六、用之前必须知道的坑

1. **格力博数据口径彻底换了**：现在是美国官方商城（greenworkstools.com）的 76 个在售/清仓 SKU，字段和界面语言都是英文；`category1` 取集合名，`model` 取 Shopify SKU，价格有 62 条真实值。旧 360 条俄文数据（`G40HT61 Комплект: Кусторез` 那批，电压写 `Нет`）已整体删除，不要再引用。
2. **新五家的字段口径与旧品牌有差异**：
   - 牧田：`power_w` 优先「额定输入功率」，没有则取「最大输出功率」；冲击类工具的「冲击数(ipm)/冲程速度(spm)/轨道转数(opm)」都归入 `冲击频率`
   - 泛音：规格值为英制[公制]双标原文（如 `3.09 [1.40] lbs[kg]`）；同型号不同套装用型号+SKU 尾号区分
   - 福莱克斯：24V 平台统一标 24V，规格表只给功能开关（Yes/No），功率无值；`model` 为 FX 编码
   - 费斯托：`model` 为 art number（如 578367），规格键为英文原文（`Battery voltage (rated voltage)` 等）；63 条 charge/AC 类型未知
   - 格力博：`voltage` 来自 tags/规格里的 24V/40V/60V/80V/82V 识别
3. **费斯托爬虫依赖一次性 token**：`_festool_token.json` 里缓存了匿名 JWT（约 1 小时有效），过期后脚本会自动用 Playwright 重新取；`/api/products/grid` 不带 `authorization: Bearer` 一律 401。
4. **格力博/牧田/费斯托都靠"真浏览器态"**：格力博必须 headless=False 过 Cloudflare（headless 直接挑战页）；牧田图片不带 PHPSESSID 会全返回同一张 logo；费斯托详情走 SSR 无盾但图片 CDN 慢（curl 5-6 秒/张）。
5. **数据是 2026 年 11 月的快照**，官网下架、改型号、改参数都不会自动同步；参数填充率低主要是官网页面本身没写，不是漏爬，判关键参数前最好回官网链接核对。
6. **318 条的「产品型号」列原本是商品 ID**（形如 `东成-1641179325156`），导出时已挪到 `商品ID` 字段并从名称里回解真实型号，但源表里还是错的。
7. **按公司维度组织，别再数品牌数**：东成集团单列（旗下东成 / DCA / DCK / dongcheng 4 个子品牌，不占国内名额）；国内 10 家公司、国外 10 家公司（含安海 Einhell，733 条）；史丹利 + 得伟 = SBD 1 家，泉峰 4 个子品牌、TTI 3 个子品牌。合计 21 家公司 / 30 个品牌文件 / 8790 条；总表是「汇总 + 21 个公司 sheet」。
8. **TTI 归国外**：创科实业依香港法律注册、总部香港（港股 00669），是港资跨国集团，既非大陆本土品牌也不是美国公司；按本库口径（国内 = 大陆本土，国外 = 外资/国际品牌）归【国外】。旗下已采美沃奇 / RYOBI / AEG 三个子品牌，共 1 家公司。
9. **新补采 4 个子品牌的数据口径与手持工具有差异**：EGO 是 OPE（割草机/吹风机/清洗机等），规格只在 JSON-LD 描述文本里（56V / CFM / MPH / 续航），无额定功率；SKIL 是 Shopify，规格在 `description` 非结构化、结构化 `specs` 几乎为空，但有真实 USD 价格；RYOBI sitemap 含 2834 个套装变体，只取前 500 主产品；AEG 规格键为英文原文（`No load speed (rpm)` 等），一个页面常含多个型号变体。四者图片此前未入本地，2026-11-12 起由 `fetch_missing_images.py` 补入 `图片数据/`。
10. **安海数据口径**：产品目录在 `einhell.co.uk`（集团站 `einhell.com` 只有品牌页）；货号取自 `/p/<货号>-<slug>/`，规格键为英文原文、来自 `id="technical-details"` 的 div 键值表；`型号数据/_EINHELL_urls.json` 缓存 736 个产品 URL，重跑可复用；图片为 cloudfront CDN 直链，补采见 `fetch_missing_images.py`。

## 查询知识库（原上传包已改名）

`查询知识库/` 现在**只有一份 md**：`电动工具竞品型号查询知识库.md`（约 1.72 MB）。

内容：口径与字段字典、21 家公司 / 30 个品牌覆盖与完整度、品类与电源分布、**8790 行全量型号表**、同品类跨品牌参数对比、已知问题。原 34 份分册已全部并入这一份。

重建：`cd 电动工具爬虫 && python build_query_kb.py`（重建 `查询数据/models.js` 并刷新四库单文件）；只刷新 md 时用 `cd 知识库/_脚本 && python build_query_kb_all.py --only 电动工具竞品型号库`（务必带 `--only`，否则会重建六库并清掉标准库 `查询知识库/全文分类/`）。

## 单项目查询页

`查询.html` 双击即开，只查本项目（数据在 `查询数据/models.js`，离线可用，10895 行 / 34 个有数据品牌）。数据更新后重跑 `python build_query_kb.py` 即可，不再依赖外部仓库脚本；重建后还需把 `查询数据/models.js` 同步到 `知识库/query/data/models.js`，保持门户查询区与本库一致。

<!-- QUERY-KB-SINGLE -->

## 查询知识库（单文件版，2026-11-12）

原上传包已统一改名为 `查询知识库/`，**目录里只保留一份 md**：`电动工具竞品型号查询知识库.md`（约 1.72 MB）。

- 8790 条型号 / 30 个品牌 / 21 家公司全量表，口径、公司覆盖、品牌完整度、品类分布与跨品牌参数对比。
- 四个库的单文件都由 `知识库/_脚本/build_query_kb_all.py` 生成；数据更新后重跑 `cd 知识库/_脚本 ; python build_query_kb_all.py --only 电动工具竞品型号库` 即刷新（生成器可重复运行，不会重复生成分册）。
- 单文件可离线检索、可直接上传 RAG；标准库因全文太大采用索引式写法，正文按文件内路径回本库取。
