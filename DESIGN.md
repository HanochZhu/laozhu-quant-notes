# DESIGN.md

> 一本摊开的量化笔记本：先看脑图，再顺着分支读规则。

## 1. Visual Theme & Atmosphere

**Style**: 奶油编辑（Cream Editorial）
**Keywords**: 纸质、笔记、克制、层级、可检索、中文阅读、暖灰、朱红点缀
**Tone**: 个人学习笔记站，安静、清楚、可回看
**Feel**: 像把飞书里的量化脑图誊到一本排好版的笔记本上

**Interaction Tier**: L2 流畅交互
**Dependencies**: CSS only + IntersectionObserver

## 2. Color Palette & Roles

```css
:root {
  --bg: #ece7de;
  --surface: #fffdf8;
  --surface-alt: #f6f1e8;
  --surface-hover: #efe8db;
  --border: #d5d0c7;
  --border-hover: #2a2a2a;
  --text: #1a1a1a;
  --text-secondary: #5c564f;
  --text-tertiary: #8a837a;
  --accent: #c4491d;
  --accent-hover: #9d3512;
  --bg-rgb: 236, 231, 222;
  --accent-rgb: 196, 73, 29;
  --success: #2f6f4e;
  --error: #a33b32;
  --warning: #b5811a;
  --branch-money: #c4491d;
  --branch-pick: #3d6b8c;
  --branch-time: #2f6f4e;
  --branch-rule: #6b4c9a;
  --branch-check: #8a5a12;
  --branch-master: #8c3d4a;
}
```

**Color Rules:**
- 所有颜色通过 CSS 变量引用
- 同一区块只用一个分支色
- 强调色只用于链接、当前导航和主按钮

## 3. Typography Rules

**Font Stack:**
```css
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;700&family=JetBrains+Mono:wght@400;500&display=swap');
```

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|------|------|------|--------|-------------|----------------|
| Hero H1 | Noto Serif SC | 40px | 700 | 1.3 | 0.02em |
| Section H2 | Noto Serif SC | 28px | 700 | 1.4 | 0.02em |
| H3 | Noto Sans SC | 18px | 700 | 1.5 | 0.02em |
| Body | Noto Sans SC | 16px | 400 | 1.8 | 0.02em |
| Label | Noto Sans SC | 13px | 500 | 1.5 | 0.04em |
| Mono/Code | JetBrains Mono | 14px | 400 | 1.6 | 0 |

**Typography Rules:**
- 中文字族在前，西文字族作 fallback
- 正文不小于 16px，行高不低于 1.7
- NEVER use: Inter-only, Comic Sans, 纯系统默认无中文字族

**Text Decoration:**
- Hero h1: 无渐变、无投影
- Section h2: 无渐变、无投影

## 4. Component Stylings

### Buttons
```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid var(--border-hover);
  background: var(--text);
  color: var(--surface);
  border-radius: 999px;
  font: 500 15px/1 "Noto Sans SC", sans-serif;
  cursor: pointer;
}
.btn:hover { background: var(--accent); border-color: var(--accent); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.btn:disabled { opacity: 0.45; cursor: not-allowed; }
```

### Cards
```css
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px 22px;
}
.card:hover { border-color: var(--border-hover); background: var(--surface-hover); }
.card:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
```

### Navigation
```css
.nav {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(var(--bg-rgb), 0.92);
  border-bottom: 1px solid var(--border);
}
.nav.is-scrolled { box-shadow: 0 8px 24px rgba(26, 26, 26, 0.06); }
```

### Links
```css
a { color: var(--accent); text-decoration: none; }
a:hover { color: var(--accent-hover); text-decoration: underline; }
a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
```

### Tags / Badges
```css
.tag {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--surface-alt);
  color: var(--text-secondary);
  font-size: 13px;
}
```

### Mind map nodes
```css
.map-node {
  border: 1px solid var(--border);
  background: var(--surface);
  border-radius: 12px;
  min-height: 44px;
  padding: 8px 12px;
}
.map-node:hover, .map-node.is-active {
  border-color: var(--accent);
  background: var(--surface-hover);
}
```

## 5. Layout Principles

**Container:**
- Max width: 1120px
- Padding: 24px
- Narrow variant (text-heavy): 760px

**Spacing Scale:**
- Section padding: 72px 0
- Component gap: 16px
- Card internal padding: 20px 22px

**Grid:**
```css
.layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 32px;
}
.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
```

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | 无阴影，1px 边框 | 正文卡片、表格 |
| Subtle | 0 8px 24px rgba(26,26,26,0.06) | 吸顶导航滚动后 |
| Elevated | 0 16px 40px rgba(26,26,26,0.08) | 脑图面板 |

## 7. Animation & Interaction

**Motion Philosophy**: 只用 opacity 和 transform，服务阅读，不抢内容
**Tier**: L2

### Dependencies
```html
<!-- no GSAP -->
```

### Base Setup
```js
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
```

### Entrance Animation
```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
.reveal { animation: fadeUp 0.5s ease both; }
```

### Scroll Behavior
```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("is-in");
  });
}, { threshold: 0.16 });
```

### Hover & Focus States
```css
.map-node:hover, .toc a:hover, .btn:hover { transition: 0.18s ease; }
.map-node:focus-visible, .toc a:focus-visible, .search:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
```

### Special Effects
- 点击脑图节点，滚动到对应章节并高亮
- 搜索框过滤章节和策略卡片
- 导航随滚动标记当前章节

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```

## 8. Do's and Don'ts

### Do
- 先展示脑图全貌，再展开各分支笔记
- 保留飞书原文里的规则、门槛和未写完之处
- 中文长文保持 16px 以上和 1.8 行高
- 表格在窄屏改为卡片堆叠
- 提供搜索和目录，方便回看
- 页脚写明学习笔记、不构成投资建议

### Don't
- ❌ 不把回测收益写成投资承诺
- ❌ 不使用霓虹暗黑科技风
- ❌ 不在正文使用渐变字
- ❌ 不用纯色块冒充图表
- ❌ 不把飞书登录链接当成公开资料入口
- ❌ 不把选手公开倍数写成可复制的策略年化
- ❌ 不把不同来源的账户数字合并成单一口径
- ❌ 不在移动端制造横向滚动
- ❌ 不用小于 44px 的点击热区

## 9. Responsive Behavior

**Breakpoints:**
| Name | Width | Key Changes |
|------|-------|-------------|
| Desktop | > 960px | 左侧目录 + 右侧正文，脑图左右展开 |
| Tablet | 641-960px | 目录收到顶部，卡片两列变一列 |
| Mobile | < 640px | 单列阅读，脑图改为可折叠分支 |

**Touch Targets:** minimum 44px
**Collapsing Strategy:** 目录改成横向滚动条；脑图分支默认可展开

```css
@media (max-width: 960px) {
  .layout { grid-template-columns: 1fr; }
  .toc { position: static; display: flex; overflow-x: auto; gap: 8px; }
}
@media (max-width: 640px) {
  .cards { grid-template-columns: 1fr; }
  h1 { font-size: 32px; }
}
```
