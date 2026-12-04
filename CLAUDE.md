# AnboVPN Blog(elenazitha6-rgb.github.io)

AnboVPN 官方博客,Astro 6 静态站,托管 GitHub Pages(<https://elenazitha6-rgb.github.io>),7 种语言,默认英文。
和 monorepo(`anbovpn-monorepo`)是两个独立仓库;品牌、术语、对外承诺的口径都取自 monorepo 的官网 `apps/web`(下面标了出处)。
命令和目录说明见 `docs/DEVELOPMENT.md`(`README.md` 是面向读者的产品介绍和推广页,不写开发说明),这里只记改它时容易踩的约定。

## 品牌

- 对外叫 **AnboVPN**(A 大写、bo 小写、无空格);简体 / 繁体中文界面叫 **安泊 VPN**(不是「安博」)。「AnBo」「AnBo VPN」是内部和应用商店简称,不写进对外文案。`src/site.ts` 的 `brandNameFor(locale)` 统一处理,不要在页面里手写。
- 配色取官网 `anbo-blue` 色阶(主蓝 `#0581fa`),渐变 `#0581fa → #06b0fc → #0bc1ce` 只做装饰、不放文字;白底上的正文链接用第 7 / 8 档(`#0670d6` / `#0560b5`),`#0581fa` 上白字只有 3.8:1 不达标。字体是系统字体栈,不加载网页字体。令牌都在 `src/styles/global.css`,组件里不写死颜色。
- Logo、默认分享图拷自官网 `apps/web/public/brand/`;官网改了 Logo 要同步拷过来(`scripts/make-brand-assets.mjs` 生成页头小图)。
- 这是**官方博客**:文章会提到并链到自家产品,所以不做「广告」标注,但关于页有利益说明(`about.disclosure*`),推广卡(`CtaCard`)放在内容流里;**唯一的悬浮件是首页右上角的推广卡**(`FloatingCta`,2026-12-03 用户要求,见下面「推广卡」一节),不遮挡头条和正文。

## VPN 术语:用各语言行业通用说法,不要从中文直译(硬性)

来源是 monorepo 根 `CLAUDE.md` 的术语表和官网各语言文案(`apps/web/messages/<语言>/`),`npm run check:content` 会拦英文里的旧说法。

| 概念 | en | zh | zh-Hant | ja | ru | fa | tr |
|---|---|---|---|---|---|---|---|
| Dedicated IP | Dedicated IP | 固定 IP | 固定 IP | 専用IP | Выделенный IP | آی‌پی اختصاصی | Özel IP |
| Shared IP | Shared IP | 共享 IP | 共享 IP | 共有IP | Общий IP | آی‌پی اشتراکی | Paylaşımlı IP |
| HTTP/SOCKS5 proxy | HTTP/SOCKS5 proxy | 代理 IP | 代理 IP | HTTP/SOCKS5プロキシ | HTTP/SOCKS5-прокси | پروکسی HTTP/SOCKS5 | HTTP/SOCKS5 proxy |
| Network gateway | Network gateway | 透明网关 | 透明閘道 | ネットワークゲートウェイ | Сетевой шлюз | دروازه شبکه | Ağ geçidi |
| ISP residential IP | ISP residential IP | 家宽 IP | 家寬 IP | ISPレジデンシャルIP | Резидентный IP от провайдера (ISP) | آی‌پی مسکونی ISP | ISP konut IP’si |
| AI-optimized routes | AI-optimized routes | AI 专线优化 | AI 專線優化 | AI向け最適化回線 | Маршруты, оптимизированные для ИИ | مسیرهای بهینه‌شده برای AI | AI için optimize rotalar |
| Data plan | Data plan | 流量套餐 | 流量方案 | データパック | Пакет трафика | بسته حجمی | Veri paketi |

英文里不写 Fixed IP / Proxy IP / Transparent gateway / home broadband / 单独的 exit;其它语言的文章**从英文原文翻译成该语言的行业说法**,不要从中文转译。

## 不能做的对外承诺(取自官网 `apps/web/CLAUDE.md`)

- 不写速度、延迟、可用率、「不限流量」;不点名某个 AI 平台一定可用。固定说法:「各 AI 平台的访问策略由平台自行决定,不保证可用,请遵守各平台的服务条款」。
- 不写「规避风控 / 养号 / 解锁 / 翻墙 / 梯子」,场景只写「适合 / 便于」。
- 不写价格、周期价目、返利金额(价格实时变,链到官网 `/pricing`)。写进文章的产品事实要能在官网当前页面上核对,并写明核对时间(「2026 年 11 月」)。已核对的口径:赠送 10 GB 免费流量(注册时一次、有效期 1 个月);四类 IP 的流量余额各自独立;HTTP/SOCKS5 代理一套凭据两种协议、可选来源 IP 白名单、不支持 SOCKS5 UDP、不开放 25 端口和内网访问、按节点逐台开通;透明网关装在 Debian / Ubuntu(amd64 / arm64)Linux 机器上,一行命令、root 执行,没有路由器固件,整台只走一个地区;AI 专线优化不是单独商品,是固定 IP / 代理的包装。
- 不点名协议实现(sing-box / xray / VLESS / Reality)。不写团队版、席位分配这类还没有的功能。
- 不确定的产品事实先查官网当前页面,别凭记忆写。

## 写文章(GEO 友好,取自 monorepo `apps/blog/CLAUDE.md`)

- 摘要(`description`)就是答案:第一句直接给结论,不铺垫;同时是 meta description,**≤ 160 字符**(中日文 125–160 字,其它 150–160)。
- H2 / H3 写成读者会问的问句,标题下第一段自包含地回答,再展开;能用列表 / 表格 / 步骤就不写长段。
- 数字、版本、日期写明确(「2026 年 11 月」,不写「最近」),并说明信息的核对时间。
- 每篇至少 3 条 FAQ(问句 + 自包含的答案,和正文不重复)。技术性说法链到原始来源(RFC、官方文档)。同一个概念全文用同一个叫法。文章之间互相内链,文末给相关阅读。
- 标题(不含品牌后缀)英文 ≤ 62 字符、中日文 ≤ 34 字;加品牌后缀后别超出搜索结果宽度。

## 多语言(各语言版本是按当地写法各自写的,不是翻译)

- **2026-11-07 用户要求**:「博客站的多语言都翻译过来的,每个都不要一样的风格写法,要符合当地的写法」。所以非英文文章**不从英文翻译**:同一个 slug、同一个主题和同一套产品事实,但每个语言由熟悉当地写作习惯的人(或模型按当地风格)从头写——标题按当地搜索习惯、小节结构 / 顺序 / 例子 / FAQ 问题 / 语气各不相同(日文是 IT 媒体的结论先行 + 注意点,俄文是 Habr 式技术文档,繁体是台灣教學文的循序漸進,土耳其文是「… nedir?」问答体,等等)。不要把英文稿逐句翻译、也不要把简体稿转成繁体。
- 因为不是互译,**不输出 `workTranslation` / `translationOfWork`**,各语言版本的对应关系只靠 hreflang 表达;FAQ 条数、小节数可以不同。必须一致的只有:slug、`category`、`pubDate`、`featured`,以及 `term` 要用该语言的行业通用叫法。
- 各语言共用的事实口径(产品能说什么、不能说什么)以上面「不能做的对外承诺」和「已核对的口径」为准;写新文章 / 改文章前先对照官网当前页面。
- **文章已重新上线(2026-11-10,用户:「我的博客是否可以开放了修改了」)**:2026-11-09 因为「要换域名了」把 15 篇文章(en 5 / zh 5 / 其它 5 种语言各 1)全部加了 `draft: true` 下线;官网换成 anbolink.com 后,2026-11-10 去掉了所有 `draft: true`,正文、`README.md` / `README.zh.md`、`src/site.ts` 的 `officialUrl`、`rehype-official-utm.mjs`、`check-content.mjs`、`markdown.ts` 里指向官网的链接全部改成 `https://www.anbolink.com`(老域名 anbovpn.com 已从必应和 Google 下架,**这里一个老域名链接都不要再放**,也不要在文章里提「从 anbovpn.com 搬来」)。`npm run build` 和 `check:seo` 通过(42 个页面、0 个错误)。`utm_source=anbovpn_blog`、localStorage 键 `anbovpn-blog-locale` 是内部标识,没改。**再次下线**:给各文章 frontmatter 加回 `draft: true` 一行(`category:` 下面)。**博客自己的地址**(`SITE_URL` / `public/CNAME`)没有变,仍是 github.io;换博客自己的域名时要同步 `SITE_URL`、`public/CNAME`、README 里的博客链接并重新提交站长平台。下面关于各语言文章的描述仍然有效。
- **定时发布(滴灌,2026-11-10 用户要求「不要所有文章一发,要按照 SEO 滴灌式的最佳节奏定时发布」)**:重新上线时 15 篇一次全放出去了(当天推送后几分钟内),随即改成按排期发。机制:`src/lib/posts.ts` 的 `getAllPosts` 只收 `pubDate` 不晚于**构建时刻**的文章(晚于的和草稿一样不生成:首页 / 专题 / sitemap / RSS / hreflang / llms.txt 都没有它);`.github/workflows/deploy.yml` 加了每小时第 23 分钟的 `schedule` 构建,文章在 `pubDate` 之后的第一次构建里出现(实际上线时间离 `pubDate` 不超过一小时多一点),发布后自动走原有的 IndexNow 推送。**排期(北京时间,时刻和间隔都是故意不规整的,2026-11-10 用户要求「时间要随机,不要看起来像机器」:不是整点、不固定在同一个钟点、间隔 2–5 天不等,避开周末,同一主题的各语言版本同一时刻)**:11-10(周二)15:42 `dedicated-ip-vs-shared-ip`(en + zh,已上线)→ 11-13(周五)10:26 `isp-residential-ip-explained` → 11-17(周二)14:09 `http-vs-socks5-proxy` → 11-19(周四)16:52 `network-gateway-explained` → 11-24(周二)11:14 `ai-optimized-routes-explained` → 11-27(周五)15:31 `how-data-plans-work`(zh-Hant / ja / ru / fa / tr)。想改节奏就改各文章 frontmatter 的 `pubDate`(同一 slug 的各语言必须一致,`check:content` 会查);以后加新文章也别用整点、别每次固定间隔。
  - **文章之间互相内链**:先发的文章链到后发的文章时,那个地址到点前是 404、`check:seo` 会报站内死链。`src/plugins/rehype-unpublished-links.mjs` 在构建时把指向**还没发布**的文章的站内链接摘成纯文字(判断规则和 `getAllPosts` 一致),到点后的下一次构建自动变回链接,Markdown 不用改。
  - **本地预览未到点的文章**:`INCLUDE_SCHEDULED=1 npm run dev`(或 `INCLUDE_SCHEDULED=1 npm run build`,全部发布时 42 页、`check:seo` 0 错误,已验证)。
  - **首页版式不依赖篇数**(文章会从 1 篇慢慢长到 6 篇):头条是通栏大卡(左图右文),下面是 6 列网格,每 3 篇一行;余 2 篇的最后一行各占一半,余 1 篇的最后一行是通栏横版卡,所以任何篇数都排满、不留空格(`src/pages/[...lang]/index.astro` 的 `cells`)。
  - **推送后站点整站 404 的坑(2026-11-11 踩到)**:仓库 Pages 的 Source 如果是「Deploy from a branch」,每次推送除了我们的 `Deploy to GitHub Pages` 工作流,GitHub 还会并行跑一个自带的 `pages build and deployment`(Jekyll,事件名 dynamic)。两边都往同一个 Pages 发布,**谁后完成谁生效**;Jekyll 那边因为 `_config.yml` 排除了所有内容,发布出来是空站,它后完成时整站就是 404。判断方法:Actions 页同一次推送里同时出现这两个工作流。**已根治(2026-11-24,第二次整站 404 后用户说「你来改」):Pages 的 `build_type` 已用 API 改成 `workflow`(即 Settings → Pages → Source = GitHub Actions),不再有 Jekyll 那一份;`_config.yml` 留着无害。** 如果以后又看到同一次推送里出现 `pages build and deployment`,说明设置被改回去了,重新 `PUT /repos/<owner>/<repo>/pages` `{"build_type":"workflow"}`。以前的临时恢复办法:Actions 页手动 Run workflow(`workflow_dispatch` 不会触发 Jekyll),或等下一个整点的定时构建(`schedule` 同样不触发它)。另外 `indexnow` 任务目前一直失败(不影响发布,工作流整体会显示红叉),原因没查。
  - **注意**:GitHub 对 60 天内没有仓库活动的公开仓库会自动停掉定时工作流;这轮排期只有两周,不会碰到,以后做长期定时发布要定期有提交或在 Actions 页手动重新启用。定时触发可能晚几分钟到几十分钟,所以文章是靠 `pubDate` 之后的下一次整点前后的构建放出来的,不是 `pubDate` 那一刻。每小时构建一次会多占一些 Actions 分钟数(公开仓库免费)。
- **各语言的内容现状(2026-11-09 用户定)**:「先保留中文的,其它都删掉,然后英语重新写几篇」,随后又要求「其它小语种都换个选题写一篇文章」。所以现在是:`en` 和 `zh` 各 5 篇(英文是按英文写法从头重写的,slug、`category`、`pubDate`、`featured` 和中文一致);`zh-Hant` / `ja` / `ru` / `fa` / `tr` **各 1 篇,选题是 `how-data-plans-work`(流量套餐怎么算),和 en / zh 那 5 篇不同**,各自按当地写法写。这 5 种语言原来的 5 篇旧稿和 `README.<语言码>.md` 已删除(旧稿在 git 历史 d17f9a3 及以前,只作参考,要补的话仍按当地写法重写,不要原样恢复)。
- **各语言写哪几篇不必一致**,`check-content` 只检查「同一个 slug 的各语言版本」的 `category` / `featured` / `pubDate` 一致(以英文版为准,没有英文版以第一个版本为准),不再逐篇报缺译文。因为只有一篇,这 5 篇里没有站内相关阅读链接(站内文章链接必须指向同语言里真有的文章);官网链接照常带该语言前缀,术语和说法取自官网该语言的定价页(如 zh-Hant「加油包」、ja「追加パック」、ru「пакет докупки」、fa「بسته افزایشی」、tr「Ek paket」)。
- **语言菜单和官网一致(2026-11-09 用户要求)**:官网的语言菜单是固定的 7 项(English / 简体中文 / 繁體中文 / 日本語 / Русский / فارسی / Türkçe,当前项带 ✓)。本站的菜单仍然只列有内容的语言,但现在 7 种语言都有文章,所以菜单和官网一致;以后任何语言的文章清空,菜单里就会少一项,要保持一致就得给它留至少一篇。语言基础设施(`LOCALES`、`src/i18n/ui/<语言>.ts`、`localePath`)原样保留,往 `src/content/posts/<语言码>/` 放文章,该语言的页面、菜单、sitemap、hreflang 自动出现。
- 页头「专题」菜单、页脚只列**该语言真有文章的分类**(没有文章的分类不生成专题页,链过去是 404,`check:seo` 会查)。**首页头条永远是最新发布的一篇**(2026-11-24 用户:「要显示最新的!」,之前取 `featured` 那篇,结果 11-10 的老文章一直压在头条,新发的反而排在下面);`featured` 只决定头条卡片上有没有「编辑推荐」徽标,不再决定谁当头条。头条是通栏大卡(左图右文),其余文章在下面「最近更新」里按时间从新到旧排成行。
- `how-data-plans-work` 的封面(`public/covers/how-data-plans-work.webp`,2026-11-09 生成)画的是几个独立的蓝色数据容器、一圈每月重置的循环箭头和一个正在补充的小胶囊:对应「各类型余额独立、每月重置、加油包补充」,没有文字、没有红色 / 叉号。提示词按 `core.py::_build_cover_prompt` 的模板,画面基调用 blog-c 的蓝青渐变,和其它 5 张同一套出图方式。
- 英文文章的 `updatedDate` 写重写 / 重新核对的日期;正文里的产品事实要在官网当前页面上逐条核对过(2026-11-09 核对过 `/proxy-ip`、`/gateway`、`/ai`、`/residential-ip`)。

- 语言码同时是文章目录名,区分大小写(繁体是 `zh-Hant`);同一篇文章各语言版本 **slug 相同**。译文的 `pubDate` / `category` / `featured` 必须和英文一致。
- 只显示有内容的语言:没有译文的语言,首页 / 专题 / 文章页 / sitemap / hreflang 都不会出现这一篇;语言菜单里没有对应页面的语言回到该语言首页。**不要擅自加「回退成英文」**。
- 界面文案在 `src/i18n/ui/<语言>.ts`,`en.ts` 是类型来源,其它语言少 key / 多 key 都编译不过;**不要在组件里写死某种语言的文字**。站内地址一律用 `src/i18n/paths.ts` 的 `localePath`,官网链接用 `src/site.ts` 的 `officialLink`,不要手拼 `/zh/...`。
- 新样式用逻辑属性(`margin-inline`、`inset-inline-start`、`text-align: start`),波斯语是从右到左;方向箭头加 `.arrow` 类(RTL 下自动翻转)。
- 新增一种语言要改:`src/i18n/config.ts`、`src/i18n/ui/`(新文件并登记到 `index.ts`,含 `langSuggest` 三条提示文案,用**该语言自己**写)、文章目录;`npm run check` 会指出漏的 key。
- **语言切换(实现在 `src/lib/locale-pref.ts`)**:菜单是普通 `<a hreflang>` 链接,没有脚本也能切;手动选语言会写 localStorage(`anbovpn-blog-locale`,选英文也记),之后打开英文页时 `<head>` 里的内联脚本在渲染前把人带到所选语言;首次访问按 `navigator.languages` 只弹一个可关闭的提示横幅(`LocaleSuggest.astro`),**不自动跳转**。静态站没有中间件 / Cookie 重定向,所以只有客户端这一层;也不做「首次访问按浏览器语言自动跳」。**从搜索引擎点进来的读者不切换语言、也不弹提示(2026-11-29 用户:「从 SEO 进来的不要切换语言啊」)**:搜索引擎已按 hreflang 排了这个语言版本,点进来的就是他要的页面。判断看 `document.referrer` 的主机名(`SEARCH_ENGINE_HOST`,写得宽松,误判只是少跳一次),命中后 `sessionStorage` 记一笔,同一标签页之后点站内别的页面也不跳;跳转脚本里有一份等价的内联实现(`cameFromSearch` 改了要同步),`check:seo` 会查脚本里有 `document.referrer`。referrer 被浏览器剥掉时退回原规则(只有手动选过语言才跳)。
- **语言切换不能影响 SEO(硬约束,`npm run check:seo` 会查)**:发给所有人(含爬虫)的 HTML 完全一样;不用 `<meta http-equiv="refresh">`;跳转脚本只出现在无前缀的英文页(带前缀页、404 里没有);命中爬虫 UA / `navigator.webdriver`、或没手动选过语言,一律不跳;跳转和提示的目标只取这一页 hreflang 里真有的对应版本(不跳 404、不把读者从文章扔到首页)。改这块之后必须 `npm run build && npm run check:seo`。
- 官网各语言路径前缀和本站一致(`/zh`、`/zh-Hant`、`/ja`、`/ru`、`/fa`、`/tr`,英文无前缀);文章里的官网链接要换成该语言的前缀。**例外**:`https://www.anbovpn.com/ip`(终端查 IP 的短地址)不带语言前缀。
- 译文由 AI 起草,没有母语者审过(见 docs/DEVELOPMENT.md 已知限制)。

## 封面图

- 封面由**文章 MCP(`news-mcp`)用的同一个图片模型**生成(nodebyt 网关的 `gpt-image-2`,和 `core.py::_build_cover_prompt` 同一套提示词模板:只画插画、不画任何文字,主体放在中间横带里),画面基调用 MCP 里 `blog-c` 的品牌蓝青渐变(`#0581fa → #0bc1ce`)。图里**没有文字**,所以 7 个语言共用同一张:`public/covers/<slug>.webp`,1200×630(模型出 1254 方图或近 16:9,中心裁成 1200×630,webp 质量 88)。文章没有封面文件时,卡片和头图退回 `CoverArt` 的品牌渐变图形。
- MCP 本身没有「只出图」的工具(出图嵌在 `publish_news` / `update_article_figures` 里,会写生产库草稿),所以直接用同一个网关和模型出图;网关地址和 key 在运行时从 `core.py` 读,**不要复制进本仓库**(生成脚本也不放在本仓库里)。
- 提示词里的画面要和我们的口径一致:AI 专线优化那张用平静的蓝青色、一条平滑的线路,**不要红色 / 叉号 / 被拦住的路径**(会暗示「绕过限制」)。
- **换封面必须换文件名**(`<slug>-v2.webp`)并在文章 frontmatter 的 `cover` 里写出新路径:Telegram / 微信 / X / Facebook 按图片 URL 缓存分享预览,同名覆盖后会长期显示旧图。

## 推广卡

`CtaCard` 的卖点是**三条福利**(2026-11-25 用户:「对,换成福利三条」,之前是官网下载页的四条功能点,觉得和旧卡一个样):① 注册即送 10 GB ② 邀请好友,双方各得 10 GB,无上限 ③ 用邀请码注册,再得 10 GB。标题取官网顶栏(`apps/web/messages/<语言>/shell.json` 的 banner `title` / `sub`)里各语言自己的说法,说明行(只在文末横版卡显示)取自官网 `invite.json` 的术语(流量余额 / 并入当月流量 / 需有生效中的套餐),不要自己改写。数字同时出现在 `cta.features`、`cta.primary`、`cta.inviteHint`(7 种语言),官网改奖励时三处一起改。**不写「共得 20 GB」这类合计**:邀请奖励要并入当月流量(需有生效中的套餐)才能用,合计会让读者以为全部立即可用;sulian-video 写了合计,这里不跟。
版式参考 sulian-video 的站内推广卡(2026-11-25 用户:「推广的卡片参考 sulian-video 的!好看,有效」):品牌头 → 对勾卖点(最后一条「用邀请码注册」加重)→ 邀请码优惠券(`InviteCoupon.astro`,虚线框、大号邀请码、一键复制)→ 通栏渐变主按钮,侧栏竖版和文末 / 首页 / 专题页的横版共用同一套样式。主按钮 `cta.primary` 直达官网注册页(链接已带 `?invite=`),文案是「邀请码注册,再领 10 GB」这类动作句,**不再是「下载」**;点主按钮时还会顺手把邀请码写进剪贴板(2026-11-25 用户要求;`CtaCard.astro` 底部脚本,兜底读者转去客户端 / App 注册、URL 里的 `?invite=` 丢了的情况):普通左键点击等写完(最多 400ms)再跳,修饰键 / 中键保持浏览器默认行为,剪贴板不可用或被拒绝都不拦跳转,也没有提示条(同标签页跳走,看不到)。奖励数字以官网 `/invite` 页为准(是后台配置,会变:早先是被邀请人 5 GB,2026-11-25 核对已是双方各 10 GB,所以这里原来写的 5 GB 过期了;以后改数字前先 `curl https://www.anbolink.com/zh/invite` 看页面原文,别只信摘要)。主按钮渐变两端压在第 7 / 8 档蓝上(白字 ≥ 4.9:1),别换成 `#0581fa` 起头的亮渐变。

**产品优势四项(2026-11-26 用户:「不突出产品的优势吗?住宅 IP、家宽 IP、代理 IP 以及透明网关」)**:光有福利三条,读者不知道产品是什么,所以卡里在品牌头下面加了一块产品优势:住宅 IP / 家宽 IP / 代理 IP / 透明网关(`cta.products`,7 种语言,顺序和 `CtaCard.astro` 的 `PRODUCT_ICONS` 对应)。名称和说明取官网首页与 `/residential-ip` 现行文案(2026-11-26 核对):住宅 IP 与家宽 IP 是**出口属性**,固定 IP / 代理 IP / 透明网关都可选,两类资源和流量余额各自独立,所以别写成「固定 IP 就是家宽 IP」;各语言名称沿用官网首页的叫法(ja「レジデンシャルIP / ISPレジデンシャルIP」、ru「Резидентный IP / ISP-резидентный IP」、fa「آی‌پی مسکونی / آی‌پی مسکونی ISP」、tr「Konut IP’si / ISP konut IP’si」),说明只写官网写了的事实,不写速度、可用率、不点名平台。**侧栏卡不能太高**:右栏是 sticky 的,卡片超过约 520px 会把下面的「本文目录」挤出一屏(第一版 641px 时目录整个看不见;2026-11-26 用户又问「会不会太长了」,英文版 ~595px),所以侧栏版做了这些删减:只放产品名(中文 / 繁体 / 土耳其文 2×2,其它语言排一列,因为英 / 日 / 俄 / 波斯文的名称在 2×2 里会折成三行或拦腰截断),说明只在文末 / 首页 / 专题页的横版卡里显示;**没有副标题**(`cta.sideSubtitle` 已删);福利只留前两条(第三条「用邀请码注册,再得 10 GB」和邀请码券、主按钮是同一句话,横版卡里保留并加重);邀请码券里的奖励说明(`cta.inviteHint`)在侧栏隐藏,主按钮已经写了「再领 10 GB」。收短后实测(1440 宽)中文 / 繁体 408px、土耳其文 434px、英 / 日 / 波斯文 485px、俄文 506px。侧栏再加内容要重新量。**首页的推广卡:右上角悬浮的完整推广卡(2026-12-03 用户:「广告太影响首条信息推荐了,我希望悬浮在右上角」;第一版做成只有一条福利的紧凑小卡,用户又说「它之前的推广的产品优势呢,要一样啊」,所以现在内容和文章页侧栏卡完全一样),取代 11-26 / 11-29 的首页两栏)**:之前首页 ≥1160px 是两栏,右栏放整张竖版推广卡 + 竖排主题列表,头条被挤到约 776px、视线被推广卡抢走。现在首页是**单栏、头条通栏**(`PostCard` 的 `.featured .title` 字号恢复 `clamp(1.6rem, 2.6vw, 2.1rem)`,主题仍是头条上面那排横向标签),推广卡改成 `FloatingCta.astro`:里面就是 `CtaCard variant="side"`(品牌头 / 产品优势四项 / 前两条福利 / 邀请码券 / 主按钮,`placement` 是 `home_float`),只是 `position: fixed` 贴视口右上角(`top: calc(var(--header-h) + 1.25rem)`、右边距 1.25rem、宽 18rem),落在 1120px 内容区右边的空白里,滚动时跟着走;卡片右上角叠一个关闭按钮(`cta.closeFloat`,7 种语言),关掉后写 `sessionStorage`(`anbovpn-blog-float-closed`),本标签页内不再出现,卡片后面有一段 `is:inline` 脚本在首帧前就把它藏起来,不闪;视口很矮时卡片自己滚动(`max-block-size`)。**只有视口 ≥1780px 才有这块空白**(内容区 1120px + 两边各放得下 18rem 卡片和边距,1780 宽时卡片左边离内容区右边约 12px),所以断点是 1780px:更窄的屏幕悬浮卡会压到头条,不显示,头条下面流内的横版卡(`home_banner`)照常显示,同样有产品优势;横版卡在 ≥1780px 用 CSS 隐藏。**这两个断点(`FloatingCta` 的 `@media` 和 index.astro 里 `.cta`)必须一起改。** 2026-12-03 实测:7 种语言在 1780 / 1920 宽下卡片都在内容区右边(波斯文镜像到左边),卡片高 408–506px,在 900 高的视口里放得下;1440 宽卡片不显示、横版卡显示。另:中文首页 `h1` 仍用 `word-break: keep-all` + `overflow-wrap: anywhere`,不把「透明网关」从中间拆成两行。

## SEO 约定(参照 monorepo 官网 / 技术博客记录过的坑)

- sitemap 的 `lastmod` 只用文章自己的更新时间,**固定页面不写**(写成构建时间会让搜索引擎学会忽略这个字段)。
- hreflang 只列真有这个语言版本的页面,`x-default` 指英文。
- 不写没有依据的结构化数据:没有 `aggregateRating`,没有站内搜索所以不声明 `SearchAction`;FAQPage 的问答必须和页面可见内容逐字一致(都来自 frontmatter 的 `faq`)。
- robots.txt 只用一个 `*` 分组,别给具名爬虫(GPTBot 等)单开分组,会绕过 `*` 组里的规则。
- 页面自己写了 `openGraph` 会盖掉默认分享图,没有封面时要显式带默认图(`BaseLayout` 已处理)。
- 官网的 Lighthouse 要求四项 ≥ 90;本站用生产构建实测过四项 100,改动较大(新依赖、大图、阻塞脚本)后要重新跑。
- **多语言站点常见的 SEO 坑,别再踩**(2026-11-07 整理):① hreflang 指向 404 页面,搜索引擎会把整组标记判为不可信——只列真有译文的语言,且必须互链(`npm run check:seo` 会查);② 默认语言的 URL 不能被重定向到另一个形式(canonical、hreflang、sitemap、站内链接统一用带结尾斜杠的地址);③ 结构化数据里不写假新鲜度(`new Date()`、写死的 `lastReviewed`)、不写没有依据的评分和评价;日期用带时区的 ISO 8601;`articleBody` 用纯文本,不要截断的 HTML;④ OG 图只引用真实存在的文件,尺寸写真实尺寸;**换分享图必须换文件名**(Telegram / 微信 / X / Facebook 按图片 URL 缓存预览,同名覆盖后会长期显示旧图);⑤ 空的语言列表页要 noindex 且不进 sitemap(本站目前每种语言都有文章);⑥ IndexNow 的推送记录放在部署目录之外,否则每次部署后全站重推;⑦ 页面里的 FAQ、术语定义和结构化数据必须是同一份数据、逐字一致。
- 术语定义(DefinedTerm):frontmatter 的 `term` 写这篇文章讲清楚的术语(该语言行业通用叫法),定义直接取正文第一个 H2 下的第一段(页面上可见),所以**第一个 H2 的第一段必须是一句自包含的定义**。专题页是 DefinedTermSet。
- 新增 / 修改页面模板后,先 `npm run build` 再 `npm run check:seo`,它检查的是构建产物。

## 技术约定

- Node ≥ 22.12(Astro 7 要求 22.23.4,本机是 22.20,所以用 Astro 6.x);包管理用 npm(CI 里 `npm ci`)。
- 子组件(如 `Icon.astro`)里的元素,父组件的 scoped 样式够不到,要写 `:global()`。
- Markdown 管线用 `markdown.processor: unified({...})`(Astro 6.4 起 `markdown.rehypePlugins` 已弃用)。
- 标题锚点链接对读屏隐藏(不写死英文 aria-label);外链 `rel="noopener"`,不加 `noreferrer`(要让官网统计看到来源,另有 utm 参数)。
- `dist/`、`.astro/`、`.claude/` 不提交。
- 提交说明用中文,沿用 monorepo 的 `feat(…)` / `fix(…)` 写法。
