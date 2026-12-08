// 生成 README 用的四张动态 SVG（横幅和流水线，各有中文和英文版）。
// 用法：node tools/make-svg.mjs
// GitHub 的 README 不能跑脚本，动效全部写在 SVG 自带的 <style> 里。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "assets");
const FONT = `Bahnschrift, 'DIN Alternate', 'Segoe UI', 'Microsoft YaHei', 'PingFang SC', sans-serif`;
const MONO = `Consolas, Menlo, 'Microsoft YaHei', 'PingFang SC', monospace`;
const C = { bg: "#05050d", panel: "#0a0c1c", line: "#1f2b5a", cyan: "#00f0ff", pink: "#ff2a6d", yellow: "#fcee0a", text: "#dbe6ff", mute: "#8493c0" };

const T = {
  zh: {
    who: "Simon Shi // AI 应用 + 数据科学",
    h1: ["我给 AI 代理写规格，", "再验收它们交回来的每一个数字。"],
    size: 54,
    run: "真实运行记录：AI 学习站",
    stages: ["写规格", "代理执行", "脚本自检", "人工验收", "发布"],
    logs: [
      "AGENTS.md 写清每张知识卡要有什么：逻辑、图解、延伸问题、常见错误说法",
      "DeepSeek 按规格整理 32 场机考、639 道选择题",
      "node tools/check.js --require all → 0 错误，11 警告",
      "独立做题，核对公式、手算和图；三轮验收，第三轮修了 36 处公式",
      "build → verify → deploy，2026-12-09 上线"
    ],
    stats: [["32", "场机考"], ["639", "道题"], ["137", "张知识卡"], ["0", "自检错误"]]
  },
  en: {
    who: "Simon Shi // AI applications + data science",
    h1: ["I write the spec for AI agents,", "then check every number they hand back."],
    size: 50,
    run: "A real run: AI study site",
    stages: ["Spec", "Agents run", "Self-check", "Review", "Ship"],
    logs: [
      "AGENTS.md defines every card: reasoning, a diagram, follow-ups, common wrong claims",
      "DeepSeek drafts 32 exam sessions and 639 questions to the spec",
      "node tools/check.js --require all → 0 errors, 11 warnings",
      "Questions re-solved by hand; three review rounds, 36 formulas fixed in the third",
      "build → verify → deploy, live since 2026-12-09"
    ],
    stats: [["32", "exam sessions"], ["639", "questions"], ["137", "cards"], ["0", "check errors"]]
  }
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function banner(t) {
  const W = 1200, H = 400, hz = 276;
  let grid = "";
  for (let j = -16; j <= 16; j++) grid += `<line x1="${600 + j * 30}" y1="${hz}" x2="${600 + j * 190}" y2="${H}"/>`;
  let rows = "";
  for (let i = 0; i < 6; i++) rows += `<line class="row" style="animation-delay:-${(i * 0.5).toFixed(1)}s" x1="0" y1="${hz}" x2="${W}" y2="${hz}"/>`;
  let stars = "";
  for (let s = 0; s < 60; s++) {
    const x = ((Math.sin(s * 91.7) * 0.5 + 0.5) * W).toFixed(0), y = ((Math.sin(s * 47.3) * 0.5 + 0.5) * (hz - 10)).toFixed(0);
    stars += `<rect class="star" style="animation-delay:-${(s % 7) * 0.4}s" x="${x}" y="${y}" width="2" height="2" fill="${s % 5 ? C.cyan : C.pink}"/>`;
  }
  const lines = (cls, fill) => t.h1.map((l, i) => `<text class="h ${cls}" x="56" y="${160 + i * (t.size + 14)}" font-size="${t.size}" fill="${fill}">${esc(l)}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(t.h1.join(" "))}">
<style>
.h{font:700 ${t.size}px ${FONT}}
.who{font:17px ${MONO}}
.row{stroke:${C.cyan};stroke-width:1;animation:row 3s cubic-bezier(.55,0,1,.45) infinite}
@keyframes row{from{transform:translateY(0);opacity:.05}to{transform:translateY(${H - hz}px);opacity:.5}}
.star{animation:tw 2.8s ease-in-out infinite alternate}
@keyframes tw{from{opacity:.15}to{opacity:.8}}
.ga{animation:ga 6s steps(1) infinite;opacity:0}
.gb{animation:gb 6s steps(1) infinite;opacity:0}
@keyframes ga{0%,100%{opacity:0}2%{opacity:.9;transform:translate(-6px,0)}4%{opacity:.9;transform:translate(5px,2px)}6%{opacity:0}51%{opacity:.9;transform:translate(-4px,0)}53%{opacity:0}}
@keyframes gb{0%,100%{opacity:0}3%{opacity:.9;transform:translate(6px,0)}5%{opacity:.9;transform:translate(-5px,-2px)}7%{opacity:0}52%{opacity:.9;transform:translate(4px,0)}54%{opacity:0}}
.caret{animation:bl 1s steps(2) infinite}
@keyframes bl{50%{opacity:0}}
.scan{animation:scan 5s linear infinite}
@keyframes scan{from{transform:translateY(-40px)}to{transform:translateY(${H}px)}}
</style>
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.bg}"/><stop offset="1" stop-color="${C.pink}" stop-opacity=".13"/></linearGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cyan}" stop-opacity="0"/><stop offset="1" stop-color="${C.cyan}" stop-opacity=".1"/></linearGradient>
<pattern id="sl" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#fff" opacity=".035"/></pattern>
<filter id="glow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<rect width="${W}" height="${hz}" fill="url(#sky)"/>
${stars}
<g stroke="${C.cyan}" stroke-opacity=".18">${grid}</g>
${rows}
<line x1="0" y1="${hz}" x2="${W}" y2="${hz}" stroke="${C.pink}" stroke-width="1.5"/>
<text x="56" y="62" font-size="24" font-weight="700" font-family="${FONT}" fill="${C.text}" letter-spacing="4">SIMON<tspan fill="${C.pink}">/</tspan>SHI</text>
<text class="who" x="56" y="92" fill="${C.cyan}">${esc(t.who)}</text>
${lines("ga", C.cyan)}${lines("gb", C.pink)}
<g filter="url(#glow)">${lines("", C.text)}</g>
<rect class="caret" x="56" y="${160 + t.size + 36}" width="16" height="6" fill="${C.cyan}"/>
<rect class="scan" width="${W}" height="40" fill="url(#beam)"/>
<rect width="${W}" height="${H}" fill="url(#sl)"/>
<path d="M0 0H1180L1200 20V${H}H20L0 ${H - 20}Z" fill="none" stroke="${C.cyan}" stroke-opacity=".6"/>
</svg>
`;
}

function pipeline(t) {
  const W = 1200, H = 330, y = 110, x0 = 140, dx = 230, D = 15; // D 秒一轮，每步 3 秒
  const pct = (n) => (n * 20) + "%";
  let stations = "", logs = "", kf = "";
  t.stages.forEach((s, i) => {
    const x = x0 + i * dx;
    stations += `<g class="st s${i}"><rect x="${x - 13}" y="${y - 13}" width="26" height="26" transform="rotate(45 ${x} ${y})" fill="${C.bg}" stroke-width="2"/>` +
      `<text x="${x}" y="${y + 52}" text-anchor="middle" font-size="19" font-weight="600" font-family="${FONT}">${esc(s)}</text></g>`;
    logs += `<text class="log l${i}" x="64" y="212" font-size="17" font-family="${MONO}" fill="${C.text}"><tspan fill="${C.pink}">&gt; </tspan>${esc(t.logs[i])}</text>`;
    // 站点：到达前是暗色，当前是黄色，走过后是青色
    kf += `.s${i}{animation:s${i} ${D}s steps(1) infinite}` +
      `@keyframes s${i}{0%{stroke:${C.line};fill:${C.mute}}${pct(i)}{stroke:${C.yellow};fill:${C.yellow}}${i < 4 ? pct(i + 1) + `{stroke:${C.cyan};fill:${C.cyan}}` : ""}}` +
      `.l${i}{animation:l${i} ${D}s steps(1) infinite;opacity:0}` +
      `@keyframes l${i}{0%{opacity:0}${pct(i)}{opacity:1}${i < 4 ? pct(i + 1) + "{opacity:0}" : ""}}`;
  });
  // 令牌：每步停留，再滑到下一站
  let tok = "@keyframes tok{", fill = "@keyframes fill{";
  for (let i = 0; i < 5; i++) {
    tok += `${i * 20}%,${i * 20 + 15}%{transform:translateX(${i * dx}px)}`;
    fill += `${i * 20}%,${i * 20 + 15}%{width:${i * dx}px}`;
  }
  tok += `100%{transform:translateX(${4 * dx}px)}}`; fill += `100%{width:${4 * dx}px}}`;
  const stats = t.stats.map((s, i) => {
    const x = 64 + i * 280;
    return `<text x="${x}" y="292" font-size="40" font-weight="700" font-family="${FONT}" fill="${i === 3 ? C.pink : C.cyan}">${s[0]}</text>` +
      `<text x="${x + 22 + s[0].length * 22}" y="290" font-size="15" font-family="${FONT}" fill="${C.mute}">${esc(s[1])}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(t.stages.join(" → "))}">
<style>
${kf}
${tok}${fill}
.tok{animation:tok ${D}s cubic-bezier(.6,0,.2,1) infinite}
.fill{animation:fill ${D}s cubic-bezier(.6,0,.2,1) infinite}
.st rect{fill:${C.bg}}
.st text{stroke:none}
.live{animation:bl 1.2s steps(2) infinite}
@keyframes bl{50%{opacity:.2}}
</style>
<path d="M1 1H1180L1199 20V${H - 1}H20L1 ${H - 20}Z" fill="${C.panel}" stroke="${C.cyan}"/>
<rect class="live" x="64" y="26" width="9" height="9" fill="${C.yellow}"/>
<text x="84" y="36" font-size="15" font-family="${MONO}" fill="${C.yellow}">${esc(t.run)}</text>
<line x1="1" y1="54" x2="1199" y2="54" stroke="${C.line}"/>
<line x1="${x0}" y1="${y}" x2="${x0 + 4 * dx}" y2="${y}" stroke="${C.line}" stroke-width="2"/>
<rect class="fill" x="${x0}" y="${y - 1}" width="0" height="2" fill="${C.cyan}"/>
${stations}
<g class="tok"><rect x="${x0 - 8}" y="${y - 8}" width="16" height="16" transform="rotate(45 ${x0} ${y})" fill="${C.yellow}"/></g>
<line x1="1" y1="182" x2="1199" y2="182" stroke="${C.line}" stroke-dasharray="5 5"/>
${logs}
<line x1="1" y1="238" x2="1199" y2="238" stroke="${C.line}"/>
${stats}
</svg>
`;
}

fs.mkdirSync(out, { recursive: true });
for (const lang of ["zh", "en"]) {
  fs.writeFileSync(path.join(out, `banner-${lang}.svg`), banner(T[lang]));
  fs.writeFileSync(path.join(out, `pipeline-${lang}.svg`), pipeline(T[lang]));
}
console.log("wrote 4 svg files to", out);
