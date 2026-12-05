# WERD Content Map

更新时间：2026-11-25

> 当前迁移（2026-10-04）：用户确认将 Sites 已发布版本 15 的公开内容迁回 GitHub Pages。`/WERD/`、`wealthx.html`、`daxhboard.html` 和 `bio.html` 直接提供页面；WealthX 支持/隐私地址保持已填写的 GitHub 地址，保留 `?lang=` 和 `#privacy`。页面、图片、脚本、28 语言 JSON、社交预览及 sitemap 统一使用 GitHub Pages 托管地址。

> 本次更新（2026-10-15）：保留 GitHub Pages 路由与部署配置，更新 WealthX 产品页与总首页入口。截图来自最新中、英、日 Tips Raw，经 LaunchCanvas 原生设备渲染；其他语言使用英文截图，中文语言组使用中文截图。场景统一称为「场景」，不引入私人/共享场景区分。

> 文案复审（2026-10-15）：对照 WealthX 当前 App 的本地化入口名称，重点打磨英文与日文，核对 28 种语言的场景、分摊、拆分账单、智能流、计划流、预算、目标与对账用词。仅调整既有功能的表达与截图说明；场景不增加私人/共享分类。按用户补充，简繁体将功能名「交易流」统一为「流」，包含正文、关键词、旧文案键与隐私数据清单中的功能称谓；「现金流」及「导入导出流程」保持原义。本轮是源码对照与 AI 编辑审校，尚未经过独立母语者审校。

> 历史说明（2026-07-19）：当时 Sites 为主站，GitHub Pages 首页作为兼容入口。该发布方向已由上述用户决定替代。


> 本次更新（2026-10-26）：主页同级展示 WealthX、SightReader 与 TravelX，保留 WealthX 2026-10-15 页面、截图和 `hub.js` 映射。新增 SightReader、TravelX 中英双语预览页，各保留四个截图位，UI 验收后使用真实 App 界面补图。使用三款 App 当前真实 light/dark AppIcon PNG，WERD favicon 不变。Daxhboard 当前网站营销与隐私内容归档；旧页面内容仍在 Git 历史。SightReader 正式隐私政策待发布；TravelX 网站托管说明使用 GitHub 官方隐私声明，不推断日志或留存。
> 本次更新（2026-10-30）：SightReader 英文与简体中文页面现已发布完整隐私政策，固定入口分别为 `/WERD/sightreader.html#privacy` 与 `/WERD/sightreader-zh-Hans.html#privacy`，政策生效日期为 2026-10-30。首次发布时四个截图位使用了现成 ASC 海报；经用户纠正后，英文与简体中文各四张均已替换为同一发行材料包中的原始 App 截屏，保存在 `assets/sightreader/screenshots/`。随后将通用 CSS 假边框替换为 LaunchCanvas 现有 Apple iPad Pro 13 英寸（M5）Space Black 竖屏官方边框，八张截图合成为扁平 lossless WebP，存入 `assets/sightreader/device-mockups/`。边框开口 x=118,y=124,width=2064,height=2752 与原始 2064×2752 截图逐像素匹配；源截图未缩放、裁切或重绘，App UI 与设备之间仅一层框。乐谱来源及许可、Apple 资源限制显示在网页中；原图路径与哈希见 `assets/sightreader/screenshots/provenance.json`，设备许可来源、屏幕几何及每个输出哈希见 `assets/sightreader/device-mockups/provenance.json`。TravelX 四个截图位仍保留，待其独立 UI 验收后补充。WealthX、首页与 TravelX 页面保持不变。
> 本次更新（2026-10-31）：SightReader 简体中文官网的导航、标题、正文、隐私政策、支持、无障碍文本和图片说明现统一使用 SightReader 品牌，未改产品事实与政策实质。scene02 与 scene05 已替换为品牌更新后的真实 App 截图，并分别按官方 iPad Pro 13 英寸（M5）设备参数生成扁平无损 WebP；scene02 源图为原始 JPEG，scene05 源图为原始 PNG。旧 scene05 JPG 已从当前 Pages 发布树移除，保留在 Git 历史中；空白 scene05 v2 未使用。两张新图的字节、像素、设备边框和输出 SHA-256 见 assets/sightreader/screenshots/provenance.json 与 assets/sightreader/device-mockups/provenance.json。英文页、首页、WealthX、TravelX 与未受影响的简中场景保持不变。


> 手机与深色模式复审（2026-10-15）：日文产品页主标题与分摊标题按手机宽度调整字号，避免 320px 下出现短尾孤行；总首页日文标题同步适配。主页导航、主题切换及页脚链接补足 44px 点击区域。总首页切换主题同步既有 theme 参数，刷新后保留选择；首次访问且没有主题偏好时使用系统外观。保留已确认的中英日截图及明暗版本，其他语言仍使用英文截图。样式文件引用增加版本参数，使浏览器加载本次修订；路由、文案、截图原件与部署配置不变。

> 本次更新（2026-11-01）：SightReader 英文与简体中文页面移除“产品预览／正在准备 App Store 上架”等状态话术和 iPadOS 版本展示；将 SightReader Pro 说明更新为一次性非消耗型购买，并提示适用价格由购买者当前使用的 App Store 商店显示，不列任何固定价格。功能文案按当前 App 界面与 Pro 方案复核；1.0 隐私说明按 Release 实际权限更新（相机用于扫描，麦克风未用于实时跟随），并把修订生效日期更新为 2026-11-01。隐私政策保留完整 11 节内容和既有锚点，仅更新 StoreKit 价格措辞及已核实的数据处理说明，并参考 WealthX 使用可展开的全文格式。本次修订仅涉及 SightReader 双语页面和本内容地图，其余产品页面保持不变。
> 本次更新（2026-11-25）：仅修订 WealthX 隐私政策，保留 `/WERD/wealthx.html?lang=en-US#privacy` 和各语言跳转。改用 Apple StoreKit 购买与恢复说明，移除已经停用的旧账户与计费服务流程；确认本地与私有 iCloud 存储、可选系统权限、受支持版本的文件处理和外部服务请求范围。不改变 App 版本、购买入口或站点发布配置。政策以英文、简体中文和繁体中文呈现；其他非英语语言仍保留产品页面原有语言，政策全文回退到英文并标注。经过审阅的政策文案独立于产品语言包，产品自动翻译不能覆盖它。

## 2026-12-05 官网改进候选（未发布）

- WERD 首页：顶部增加「产品」入口；保留 WealthX 主推，分别提供功能总览和分摊入口；切换语言后，TravelX／SightReader 产品卡会在跳转前提示网页的实际语言。现有产品、个人简介、隐私路由与外观选择不变。
- WealthX：窄屏恢复可换行的分区导航；繁中独立显示 Pro 和 Duo 文案，未提供同语种设备截图时标示示例语言。Duo 使用原有带框且不可点击的图片。28 语区普通 iPhone 图库另行验收，本候选不引入或发布其素材。
- SightReader：英／简中页保留排练定位与 iPadOS 26+ 兼容信息，首页卡片及产品页不使用预览或上架措辞，不新增下载入口；当前 Pro 文案不承诺未验收的双 iPad 联动。区分原版 PDF 与可调整排版的 MusicXML，保留顺序、现有截图与署名、支持和隐私内容。
- TravelX：英／简中页明确 iPhone/iPad 产品预览；以标记为非截图的一天三站合成示意替代首屏及其余空框。保留现有预览索引设置、支持与隐私正文；不新增下载入口，不宣称 Mac、AI 或实时数据已发布。

- 三款产品的现行页面（含 SightReader／TravelX 英文和简中）在页眉下提供统一的 WERD 品牌标记链接（无可见按钮文字或箭头）。使用相对路径返回站点首页，随当前产品页语言和外观选择更新；不影响支持、隐私或商店链接。首页进入 WealthX 和从产品页返回时保留「跟随系统」，不把它替换为已有的深浅色偏好。

> 本次更新（2026-12-05）：Biography 中英文个人简介及经历卡片加入用户确认的 Diageo Site Integrated Planner 现职和进口烈酒分销规划职责；不公开内部指标、业绩、合同或联系信息，不修改其他产品页和站点配置。

## 页面地图

| 页面名称 | URL / route | 所属业务线 | 页面目的 | 主要文案来源 | 视觉资产来源 | 当前状态 | Codex 自动维护 | 是否同步到 Control Center portfolio dashboard |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WERD 产品入口页 | `/WERD/` 或 `index.html` | Portfolio Web Hub | 同级展示 WealthX、SightReader、TravelX，Biography 仅从首页页脚进入 | `index.html` 内嵌中英文文案 | 三款 App light/dark AppIcon（来源记录见 `assets/app-icon-provenance.json`）；WealthX 2026-10-15 hero 图 | active | 可以维护结构和已确认文案；导航变化需确认 | 是 |
| WealthX landing page | `/WERD/wealthx.html` | WealthX | 展示 WealthX 产品定位、功能、FAQ、隐私政策和 App Store CTA | `wealthx.html`、`i18n/en-US.json`、`i18n/zh-Hans.json`；产品事实需回到 WealthX 源文件确认 | `assets/wealthx/20261015/` 中的图标、设备图、社交预览和 `device-assets.json` | active | 仅限已确认事实、格式、链接检查和 i18n 缺口；SEO/隐私/CTA 需确认 | 是 |
| SightReader 英文页 | `/WERD/sightreader.html` | SightReader | 英文产品功能、购买机制、完整隐私政策与支持信息 | 页面内文案；产品事实来自 SightReader 当前源文件与用户确认 | AppIcon；`assets/sightreader/screenshots/` 四张原始 App 截屏 + `assets/sightreader/device-mockups/` 四张 M5 iPad WebP mockup | active | App Store 销售状态不在页面中陈述；功能与购买信息按已核实来源维护 | 是 |
| SightReader 简体中文页 | `/WERD/sightreader-zh-Hans.html` | SightReader | 简体中文产品功能、购买机制、完整隐私政策与支持信息 | 页面内文案；产品事实来自 SightReader 当前源文件与用户确认 | AppIcon；`assets/sightreader/screenshots/` 四张原始 App 截屏 + `assets/sightreader/device-mockups/` 四张 M5 iPad WebP mockup | active | 同上 | 是 |
| TravelX 英文页 | `/WERD/travelx.html` | TravelX | 英文产品预览、支持与当前隐私信息 | `travelx.html`、`assets/travelx.js`、`i18n/travelx/en-US.json` | `assets/travelx/` AppIcon；四个预留截图位 | preview / noindex | 页面语言与主题可切换；网站托管仅引用 GitHub 官方说明 | 是 |
| TravelX 简体中文页 | `/WERD/travelx-zh-Hans.html` | TravelX | 简体中文产品预览、支持与当前隐私信息 | `travelx-zh-Hans.html`、`assets/travelx.js`、`i18n/travelx/zh-Hans.json` | 同上 | preview / noindex | 同上 | 是 |
| Daxhboard 归档说明 | `/WERD/daxhboard.html` | Daxhboard | 为旧链接说明页面已归档，不再展示营销或隐私内容 | `daxhboard.html` | WERD favicon | archived / noindex | 仅维护归档说明；旧版内容保存在 Git 历史 | 否 |
| Personal biography | `/WERD/bio.html` | Personal Branding | 展示 Eric Dai 的个人介绍、经历信号和工作方式 | `bio.html` 内嵌文案；个人事实需用户确认 | 页面当前主要为文本和样式；其他视觉资产待确认 | active | 可维护排版、结构和已确认措辞；个人经历和定位需确认 | 是，作为个人品牌入口 |

| Metro Planner landing page | 待确认 | Metro Planner | 未来展示 Metro Planner 产品定位、平台状态和 CTA | 待确认，应来自 metro-planner 文档或用户确认 | 待确认 | planned | 不可自动创建；需先确认定位、route、资产和 CTA | 是，创建后同步 |
| Other App landing pages | 待确认 | 待确认 | 未来承载其他 App 或项目主页 | 待确认 | 待确认 | planned | 不可自动创建；需先确认项目是否适合公开展示 | 视项目状态决定 |

> WealthX 产品页：常驻文案不标 App 发行版本；Pro 一次买断与月度、年度订阅并列。保留普通 iPhone 首屏，其后仅增加一处 iPhone Duo 预算双栏。合成 Demo 图见 `assets/wealthx/duo/provenance.json`；新增中英文案独立存放于 `i18n/wealthx-product/copy.js` 并随已有语言选择切换，不修改全站 locale、翻译工作流、隐私内容或入口。

## 内容来源规则

- WERD 不直接决定项目优先级；项目优先级来自 `Control Center/Portfolio`。
- WERD 不直接发明 App 功能；App 功能来自对应项目源文件或用户确认。
- WERD 可以维护页面结构、可访问性、静态资源引用和已确认内容的一致性。
- WERD 的 personal branding 内容必须以用户确认为准。

## 当前页面状态

### `index.html`

- 状态：active；2026-10-15 更新 WealthX 入口。
- 当前目的：WERD 产品入口页，同级展示 WealthX、SightReader、TravelX，首页页脚保留 Biography 与 WealthX 隐私链接。
- WealthX 入口：首屏使用 WealthX 当前产品介绍，移除维护者视角的未来入口说明；最新总览完整设备图、当前图标、分摊介绍与直达 `wealthx.html?lang=…#sharing` 的链接。
- 图片契约：`data-product-shot="overview"`，由 `assets/wealthx/20261015/hub.js` 按语言与主题选择图片；中文组 → zh-Hans，日文 → ja，其余 → en-US。

### `wealthx.html`

- 状态：active；2026-10-15 完整页面更新。
- 结构：总览 Hero → 分摊（三步说明与 Pro 范围）→ 六个功能区（预算、流水、对账、洞察、目标、小组件）→ 六项 FAQ → 隐私政策 → App Store CTA。
- 文案：场景是场景，不增加私人或共享类型。分摊用于场景中的项目预算；实际付款由用户在应用外完成。分摊与拆分账单（英文 Split Bill、日文「取引分割」）的用途在 FAQ 中区分。
- 视觉：完整设备图、正常文档流、原生 details FAQ、浅色/深色主题；支持小屏、键盘操作和 reduced-motion。
- 图片：`assets/wealthx/20261015/devices/{topic}.{source-locale}.{theme}.png`；8 个主题 × 中/英/日 × 浅/深 = 48 张。图片来自已制作的真实应用素材，使用 LaunchCanvas 原生渲染；目标配图明确为创建目标界面。
- 语言：28 种文案；中文组使用 zh-Hans 图片，日文使用 ja，其余使用 en-US。每页只请求当前语言/主题图片，首屏优先、其余延迟加载。
- 样式/脚本：`assets/wealthx/20261015/page.css` 和 `page.js`，不改变其他产品的共享脚本。
- SEO：使用无版本号标题和最新 1200×630 社交图，保留 canonical、28 个 hreflang、App Store 地址；SoftwareApplication 和 FAQ 结构化数据与页面一致。
- 隐私：政策事实与各语言内容保留；简繁体数据清单仅同步「流／場景」功能称谓，`#privacy` 仍可直达并展开。政策事实后续可另行对照当前产品核验，本轮未作法律内容改写。
- i18n：新增文案与修改值的 source_hashes 同步记录；未改自动翻译 workflow。新译文尚未经过母语者审校。

### `sightreader.html` 与 `sightreader-zh-Hans.html`

- 状态：双语产品页 active；完整隐私政策已于 2026-10-30 首次正式公开发布并生效，继续通过现有 `#privacy` 锚点访问。
- 当前目的：介绍已核实的产品功能、SightReader Pro 购买机制、支持信息与完整隐私政策；不声明 App Store 当前销售状态或显示固定价格。
- 图片：每页四个实际展示位使用对应语言的原始 App 截屏生成官方 iPad Pro 13 英寸（M5）扁平 WebP mockup；屏幕像素按 1:1 嵌入，原始 JPG 保持不变。署名与边框许可说明在图外显示。来源、几何和 SHA-256 见两份 `assets/sightreader/` provenance 文件。
- 语言切换保留主题偏好；主题默认跟随系统，也可手动选择。

### `travelx.html` 与 `travelx-zh-Hans.html`

- 状态：双语产品预览，保留 `noindex,nofollow`。
- 当前目的：说明地点、每日行程、住宿与当前版本的限制和支持方式。
- 文案：`i18n/travelx/` 的英中 JSON；切换语言不改变主题。
- 托管说明：GitHub Pages 使用 GitHub 官方隐私声明链接；不声明未确认的请求日志或保留期限。
- 截图：每页四个截图位待 UI 验收后补充；旅行计划示意图明确注明并非 App 截图。

### `daxhboard.html`

- 状态：archived / noindex。
- 当前目的：为旧链接说明产品页面已归档，不再展示营销内容或隐私政策。
- 历史：此前页面内容通过 Git 历史保留，不永久删除。

### `bio.html`

- 状态：active。
- 当前目的：个人介绍主页。
- 当前内容：profile、experience signals、operating style、与 WealthX / WERD 的连接。
- 维护注意：个人经历和 public positioning 需要用户确认。

## 自动化维护建议

适合自动化：

- 扫描页面 route 和 title。
- 检查 `data-i18n` key 是否在 locale 文件中存在。
- 检查截图路径是否存在。
- 检查 `docs/Content Map.md` 与实际页面是否一致。

不适合自动化：

- 自动改 SEO 主标题。
- 自动新增产品页。
- 自动发布个人履历变更。
- 自动改隐私政策。
- 自动变更部署配置。

## 全站产品导航（2026-12-05）

- 公开首页、三款产品中英页面及 Biography 使用同一顶部顺序：WERD、WealthX、SightReader、TravelX。产品页原有分区导航保留。
- Biography 不在顶部导航，仅从 WERD 首页页脚进入，独立 URL 保持不变。
