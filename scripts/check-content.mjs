// 内容检查:`npm run check:content`。在构建前跑,发现问题直接退出码 1。
// 检查文章 frontmatter 的长度和字段、FAQ 数量、各语言译文是否齐全且和英文一致、
// 站内链接 / 官网链接的语言前缀、以及不能出现在对外文案里的说法(见 CLAUDE.md)。
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const postsDir = path.join(root, "src/content/posts");
const LOCALES = ["en", "zh", "zh-Hant", "ja", "ru", "fa", "tr"];
const CJK = new Set(["zh", "zh-Hant", "ja"]);
const CATEGORIES = ["ip-types", "proxies", "gateway", "ai"];

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

/** 对外文案里不能出现的写法(正则,不区分大小写)。 */
const FORBIDDEN = [
  { re: /\bAnBo(?:VPN| VPN)?\b/, why: "品牌写法是 AnboVPN(中文「安泊 VPN」),AnBo / AnBo VPN 是内部简称" },
  { re: /安博/, why: "中文名是「安泊 VPN」,不是「安博」" },
  { re: /翻墙|梯子|科学上网/, why: "不用这类说法" },
  { re: /\b(fixed IP|proxy IP|transparent gateway|home broadband|network exit)\b/i, why: "英文用行业通用说法:Dedicated IP / HTTP/SOCKS5 proxy / Network gateway / ISP residential IP(见 CLAUDE.md 术语表)", only: ["en"] },
  { re: /\b(unblock|bypass|evade|circumvent)\w*/i, why: "不写「解锁 / 绕过 / 规避」这类说法", only: ["en"] },
];

const posts = [];
for (const locale of readdirSync(postsDir)) {
  if (!LOCALES.includes(locale)) {
    err(`posts/${locale}`, `未知的语言目录(允许:${LOCALES.join(", ")})`);
    continue;
  }
  for (const file of readdirSync(path.join(postsDir, locale)).filter((f) => f.endsWith(".md"))) {
    const rel = `posts/${locale}/${file}`;
    // Windows 上 git 的 core.autocrlf 会把工作区检出成 CRLF,先规整成 LF,下面的正则才对得上
    const raw = readFileSync(path.join(postsDir, locale, file), "utf8").replace(/\r\n/g, "\n");
    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) {
      err(rel, "缺少 frontmatter");
      continue;
    }
    let data;
    try {
      data = parse(match[1]);
    } catch (e) {
      err(rel, `frontmatter 不是合法 YAML:${e.message}`);
      continue;
    }
    posts.push({ locale, slug: file.replace(/\.md$/, ""), rel, data, body: match[2] });
  }
}

for (const p of posts) {
  const { rel, data, locale, body } = p;
  const cjk = CJK.has(locale);

  if (!data.term) warn(rel, "没有 term(这篇文章定义的术语,用于 DefinedTerm 结构化数据)");
  if (typeof data.title !== "string") err(rel, "缺少 title");
  if (typeof data.description !== "string") err(rel, "缺少 description");
  if (!CATEGORIES.includes(data.category)) err(rel, `category 必须是 ${CATEGORIES.join(" / ")}`);
  if (!data.pubDate) err(rel, "缺少 pubDate");

  if (typeof data.description === "string") {
    const n = [...data.description].length;
    if (n > 160) err(rel, `description ${n} 字符,不能超过 160`);
    const min = cjk ? 110 : 140;
    if (n < min) warn(rel, `description ${n} 字符,建议至少 ${min}`);
  }
  if (typeof data.title === "string") {
    const n = [...data.title].length;
    const max = cjk ? 34 : 62;
    if (n > max) warn(rel, `title ${n} 字符,加上品牌后缀容易超过搜索结果显示的宽度(建议 ≤ ${max})`);
  }
  // 搜索结果里的完整标题 = 页面标题 + 品牌后缀。Bing 对过短(<55)和过长(>75)的标题都会报问题,中日文 30–50
  if (typeof data.title === "string") {
    const suffix = { en: " | AnboVPN Blog", zh: "｜安泊 VPN 博客", "zh-Hant": "｜安泊 VPN 部落格", ja: "｜AnboVPNブログ", ru: " | Блог AnboVPN", fa: " | وبلاگ AnboVPN", tr: " | AnboVPN Blog" }[locale];
    const total = [...data.title].length + [...(suffix ?? "")].length;
    const [lo, hi] = cjk ? [24, 50] : [50, 75];
    if (total < lo || total > hi) warn(rel, `搜索结果里的完整标题 ${total} 字符,建议 ${lo}–${hi}`);
  }
  const faq = data.faq ?? [];
  if (faq.length < 3) err(rel, `FAQ 至少 3 条,现在 ${faq.length}`);
  for (const [i, item] of faq.entries()) {
    if (!item?.q || !item?.a) err(rel, `FAQ 第 ${i + 1} 条缺 q 或 a`);
  }

  // 正文必须以 H2 开头的章节组织,第一段给结论;至少 3 个 H2
  const prose = body.replace(/```[\s\S]*?```/g, ""); // 代码块里的 # 是注释,不是标题
  const h2 = prose.match(/^## .+$/gm) ?? [];
  if (h2.length < 3) warn(rel, `H2 只有 ${h2.length} 个`);
  if (/^# /m.test(prose)) err(rel, "正文里不要用 H1(标题由 frontmatter 的 title 输出)");

  // GEO:每个 H2 下面的第一段是自包含的简短回答(拉丁文 12–90 词,中日文 24–220 字),不是铺垫
  for (const section of prose.split(/^## /m).slice(1)) {
    const [heading, ...rest] = section.split("\n");
    const firstPara = rest.join("\n").trim().split(/\n\s*\n/)[0] ?? "";
    if (!firstPara || /^[|>`-]|^\d+\./.test(firstPara)) continue; // 紧跟表格 / 列表的小节不检查
    const n = cjk ? [...firstPara.replace(/\s/g, "")].length : firstPara.split(/\s+/).length;
    const [lo, hi] = cjk ? [24, 220] : [12, 90];
    if (n < lo || n > hi) warn(rel, `「${heading.trim().slice(0, 40)}」下第一段 ${n} ${cjk ? "字" : "词"},建议 ${lo}–${hi}(自包含的简短回答)`);
  }

  // 正文图片和文章链接分开检查。支持 Markdown 的普通地址与尖括号地址。
  const prefix = locale === "en" ? "" : `/${locale}`;
  for (const [, image, label, angled, plain] of prose.matchAll(/(!?)\[([^\]\n]*)\]\(\s*(?:<([^>\n]+)>|([^\s)]+))(?:\s+"[^"\n]*")?\s*\)/g)) {
    const href = angled ?? plain;
    if (image) {
      if (!label.trim()) err(rel, `正文配图缺少替代文本:${href}`);
      if (!/^\/figures\/[a-z0-9-]+\.(?:svg|webp|png|jpe?g)$/.test(href)) {
        err(rel, `正文配图必须使用 public/figures 下的静态图片:${href}`);
      } else if (!existsSync(path.join(root, "public", href))) {
        err(rel, `正文配图不存在:${href}`);
      }
      continue;
    }
    // 站内文章链接和官网链接都要带本语言前缀(/ip 例外)。
    if (href.startsWith("/")) {
      const m = href.match(/^(?:\/(zh|zh-Hant|ja|ru|fa|tr))?\/posts\/([^/]+)\/$/);
      if (!m) {
        err(rel, `站内链接格式不对:${href}`);
        continue;
      }
      const linkLocale = m[1] ?? "en";
      if (linkLocale !== locale) err(rel, `站内链接语言前缀不对:${href}(应为 ${prefix || "无前缀"})`);
      if (!posts.some((q) => q.locale === linkLocale && q.slug === m[2])) err(rel, `站内链接指向不存在的文章:${href}`);
    } else if (href.startsWith("https://www.anbolink.com")) {
      const url = new URL(href);
      if (/^\/ip\/?$/.test(url.pathname)) continue;
      const ok = locale === "en" ? !LOCALES.slice(1).some((l) => url.pathname === `/${l}` || url.pathname.startsWith(`/${l}/`)) : url.pathname.startsWith(`${prefix}/`);
      if (!ok) err(rel, `官网链接语言前缀不对:${href}(应为 ${prefix || "无前缀"})`);
    }
  }
  if (/https:\/\/www.anbolink.com\/ip\b/.test(body) && /https:\/\/www.anbolink.com\/(zh|zh-Hant|ja|ru|fa|tr)\/ip\b/.test(body)) {
    err(rel, "/ip 短地址不带语言前缀");
  }

  const text = [data.title, data.description, ...faq.flatMap((f) => [f.q, f.a]), body].join("\n");
  for (const rule of FORBIDDEN) {
    if (rule.only && !rule.only.includes(locale)) continue;
    const hit = text.match(rule.re);
    if (hit) err(rel, `出现「${hit[0]}」:${rule.why}`);
  }
}

// 各语言写哪几篇不要求一致(有的语言只写了一两篇,选题也可以和别的语言不同),
// 所以不再逐篇报「缺译文」,只检查「同一个 slug 的各语言版本」字段一致:category / featured / pubDate 以英文版为准,没有英文版就以第一个版本为准
const bySlug = new Map();
for (const p of posts) bySlug.set(p.slug, [...(bySlug.get(p.slug) ?? []), p]);
for (const versions of bySlug.values()) {
  const base = versions.find((p) => p.locale === "en") ?? versions[0];
  for (const t of versions) {
    if (t === base) continue;
    const baseName = base.locale === "en" ? "英文" : base.locale;
    for (const key of ["category", "featured"]) {
      if ((t.data[key] ?? false) !== (base.data[key] ?? false)) err(t.rel, `${key} 和${baseName}版不一致`);
    }
    if (new Date(t.data.pubDate).getTime() !== new Date(base.data.pubDate).getTime()) err(t.rel, `pubDate 和${baseName}版不一致`);
  }
}
const coverage = LOCALES.map((l) => `${l}:${posts.filter((p) => p.locale === l).length}`).join("  ");
console.log(`ℹ 各语言文章数  ${coverage}(没有文章的语言不会生成页面,也不会出现在语言菜单里)`);
for (const locale of LOCALES) {
  const featured = posts.filter((p) => p.locale === locale && p.data.featured);
  if (featured.length > 1) err(`posts/${locale}`, `featured 每种语言至多一篇,现在 ${featured.length}`);
}

for (const w of warnings) console.warn(`⚠ ${w}`);
for (const e of errors) console.error(`✗ ${e}`);
console.log(`\n检查了 ${posts.length} 篇文章:${errors.length} 个错误,${warnings.length} 个提醒`);
process.exit(errors.length ? 1 : 0);
