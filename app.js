const MAP = [
  {
    id: "money",
    branch: "money",
    title: "赚什么钱",
    href: "#money",
    leaves: [
      { title: "趋势收益", href: "#money" },
      { title: "震荡收益", href: "#money" },
      { title: "套利高低估值", href: "#money" },
      { title: "高频与网格", href: "#money" },
      { title: "Alpha加Beta", href: "#money" },
    ],
  },
  {
    id: "pick",
    branch: "pick",
    title: "选股",
    href: "#pick",
    leaves: [
      { title: "白马股", href: "#pick" },
      { title: "成长营收利润", href: "#pick" },
      { title: "规模市值股本", href: "#pick" },
      { title: "价值PB_PS_PE", href: "#pick" },
      { title: "质量ROE_ROA", href: "#pick" },
      { title: "逆向三因子", href: "#rule-ff" },
      { title: "Alpha191价量", href: "#pick" },
    ],
  },
  {
    id: "timing",
    branch: "time",
    title: "择时",
    href: "#timing",
    leaves: [
      { title: "趋向跟踪", href: "#timing" },
      { title: "反趋向转折", href: "#timing" },
      { title: "压力支撑通道", href: "#timing" },
      { title: "量价确认", href: "#timing" },
      { title: "市场情绪", href: "#timing" },
    ],
  },
  {
    id: "rules",
    branch: "rule",
    title: "已写规则",
    href: "#rules",
    leaves: [
      { title: "双均线", href: "#rule-ma" },
      { title: "KDJ交叉", href: "#rule-kdj" },
      { title: "MA加RSI", href: "#rule-rsi" },
      { title: "能量ARBRCRVR", href: "#rule-energy" },
      { title: "布林带", href: "#rule-boll" },
      { title: "低估值月调", href: "#rule-value" },
      { title: "板块轮动", href: "#rule-sector" },
      { title: "大小盘轮动", href: "#rule-size" },
    ],
  },
  {
    id: "check",
    branch: "check",
    title: "怎么验收",
    href: "#check",
    leaves: [
      { title: "回测流程", href: "#check" },
      { title: "夏普与回撤", href: "#check" },
      { title: "分位与IC", href: "#pick" },
      { title: "模拟盘半年", href: "#check" },
    ],
  },
  {
    id: "masters",
    branch: "master",
    title: "大佬思考",
    href: "#masters",
    leaves: [
      { title: "乌江望月", href: "#master-wujiang" },
      { title: "跟随赚钱效应", href: "#master-quotes" },
      { title: "没有固定模式", href: "#master-quotes" },
      { title: "节点重仓", href: "#master-frame" },
      { title: "刀要快", href: "#master-frame" },
      { title: "写成框架", href: "#master-frame" },
    ],
  },
];

function renderMap() {
  const root = document.getElementById("mindmap");
  const rows = MAP.map((branch) => {
    const leaves = branch.leaves
      .map(
        (leaf) =>
          `<a class="map-node" href="${leaf.href}" data-label="${leaf.title}">${leaf.title}</a>`
      )
      .join("");
    return `<div class="map-row" data-branch="${branch.branch}">
      <a class="map-branch" href="${branch.href}">${branch.title}</a>
      <div class="map-leaves">${leaves}</div>
    </div>`;
  }).join("");
  root.innerHTML = `<div class="map">
    <a class="map-root" href="#map">量化策略</a>
    <div class="map-branches">${rows}</div>
  </div>`;
}

function setupNav() {
  const nav = document.getElementById("nav");
  const links = [...document.querySelectorAll(".toc a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 120) current = section;
    }
    links.forEach((link) => {
      link.classList.toggle("is-active", current && link.getAttribute("href") === `#${current.id}`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupSearch() {
  const input = document.getElementById("search");
  const items = [
    ...document.querySelectorAll("[data-search]"),
  ];
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    items.forEach((item) => {
      const hay = `${item.dataset.search || ""} ${item.textContent}`.toLowerCase();
      const hit = !q || hay.includes(q);
      item.classList.toggle("is-hit", Boolean(q) && hit);
      item.classList.toggle("is-dim", Boolean(q) && !hit);
    });
  });
}

function setupReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-in");
      });
    },
    { threshold: 0.16 }
  );
  document.querySelectorAll(".section, .card").forEach((el) => io.observe(el));
}

renderMap();
setupNav();
setupSearch();
setupReveal();
