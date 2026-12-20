"use strict";

// 화면 동작 전용 파일입니다. 글과 이미지 변경은 content.js에서 합니다.
const $ = (selector) => document.querySelector(selector);
const element = (tag, className = "", text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

function safeURL(value) {
  if (!value) return null;
  try {
    const url = new URL(value, document.baseURI);
    const localFile = location.protocol === "file:" && url.protocol === "file:";
    return ["https:", "http:"].includes(url.protocol) || localFile ? url.href : null;
  } catch {
    return null;
  }
}

// 01. 메인 소개와 공통 머리말
const { profile, personas, gifts = [], works, notices } = CONTENT;
document.title = `時雨 · ${profile.title}`;
$('meta[name="description"]').content = profile.description;
$(".topline").textContent = profile.title;
$(".mast-right > .eyebrow").textContent = `${profile.english} / CREATIVE NOTES`;
$(".margin-note").textContent = profile.marginNote;
$("#creator-name").textContent = profile.displayName;
$(".intro").textContent = profile.intro;
$(".tags").replaceChildren(...profile.tags.map((tag) => element("li", "", tag)));
$(".footer strong").textContent = `時雨 / ${profile.english}`;

// 페소캐 가로 목록: 터치·방향키·버튼으로 이동하며 자동 전환하지 않습니다.
const track = $("#persona-track");
const dots = $(".persona-dots");
let personaIndex = 0;
personas.forEach((person, index) => {
  const slide = element("article", "persona-slide");
  slide.setAttribute("role", "group");
  slide.setAttribute("aria-roledescription", "슬라이드");
  slide.setAttribute("aria-label", `${index + 1} / ${personas.length}: ${person.name}`);
  const picture = element("div", "persona-portrait");
  const img = element("img");
  img.src = safeURL(person.image) || "assets/images/persona-placeholder.svg";
  img.alt = person.alt;
  img.width = 1024;
  img.height = 1536;
  img.draggable = false;
  picture.append(img);
  const copy = element("div", "persona-copy");
  const number = element("div", "section-no");
  number.setAttribute("aria-hidden", "true");
  number.append(element("strong", "", "02"), document.createTextNode("PERSONA"), element("span"));
  const title = element("div", "persona-title");
  title.append(element("h2", "", person.name), element("p", "", person.label));
  const description = element("div", "persona-desc");
  if (person.subtitle) description.append(element("strong", "persona-subtitle", person.subtitle));
  description.append(element("p", "", person.description));
  copy.append(number, title, description);
  slide.append(picture, copy);
  track.append(slide);
  const dot = element("button", "persona-dot");
  dot.type = "button";
  dot.setAttribute("aria-label", `${person.name} 보기`);
  dot.addEventListener("click", () => goPersona(index));
  dots.append(dot);
});
function syncPersona() {
  if (!track.clientWidth) return;
  personaIndex = Math.max(
    0,
    Math.min(personas.length - 1, Math.round(track.scrollLeft / track.clientWidth)),
  );
  [...dots.children].forEach((dot, index) =>
    dot.setAttribute("aria-current", String(index === personaIndex)),
  );
  $("#persona-prev").disabled = personaIndex === 0;
  $("#persona-next").disabled = personaIndex === personas.length - 1;
  $("#persona-status").textContent =
    `${personaIndex + 1} / ${personas.length} · ${personas[personaIndex].name}`;
}
function goPersona(index) {
  const target = Math.max(0, Math.min(index, personas.length - 1));
  track.scrollTo({
    left: target * track.clientWidth,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}
$("#persona-prev").addEventListener("click", () => goPersona(personaIndex - 1));
$("#persona-next").addEventListener("click", () => goPersona(personaIndex + 1));
track.addEventListener("scroll", syncPersona, { passive: true });
track.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  goPersona(personaIndex + (event.key === "ArrowRight" ? 1 : -1));
});
syncPersona();

// 02. 메인 분류 썸네일
function art(record, className = "", eager = false) {
  const box = element("div", className);
  const image = element("img");
  const fallback = "assets/images/mood.svg";
  image.src = safeURL(record.image) || fallback;
  image.alt = record.alt || record.title;
  image.width = 240;
  image.height = 190;
  image.loading = eager ? "eager" : "lazy";
  image.decoding = "async";
  image.addEventListener(
    "error",
    () => {
      image.src = fallback;
      image.alt = `${record.title} · 이미지 준비 중`;
    },
    { once: true },
  );
  box.append(image);
  return box;
}

function fill(selector, nodes, emptyText) {
  $(selector).replaceChildren(...(nodes.length ? nodes : [element("p", "empty-state", emptyText)]));
}

function notice(item) {
  const details = element("details");
  const summary = element("summary");
  summary.append(
    element("span", "badge", item.pinned ? "고정" : "소식"),
    document.createTextNode(item.title),
  );
  details.append(summary, element("p", "", item.text));
  return details;
}

// 03. 메인은 최근 기록 일부만 표시합니다. 전체 목록은 해당 탭을 열 때 만듭니다.
// 메인에서는 대표 분류 두 개로 제작이력에 진입합니다.
const journalCategories = [
  {
    title: "페르소나",
    category: "character",
    image: "assets/images/siwoo-greeting.png",
    alt: "손을 흔드는 시우",
  },
  {
    title: "일러스트형 프롬프트",
    category: "illustration",
    image: "assets/images/ref003-oblique.webp",
    alt: "사선에서 본 착석 인물화",
  },
];
fill(
  "#prompt-preview",
  journalCategories.map((category) => {
    const button = element("button", "card");
    button.type = "button";
    button.append(art(category, "thumb"), element("h3", "", category.title));
    button.setAttribute("aria-label", `${category.title} 제작이력 보기`);
    button.addEventListener("click", () => {
      activate("prompts", { focus: true, historyMode: true });
      applyJournalFilter(category.category);
      $(".tabs").scrollIntoView({ block: "nearest" });
    });
    return button;
  }),
  "",
);

// 제작이력 공통 폼: 내용은 records.js 한 곳에서 관리합니다.
function journalDetail(title, hint, body, open = false) {
  const details = element("details", "journal-detail");
  details.open = open;
  const summary = element("summary");
  summary.append(element("span", "", title), element("small", "", hint));
  details.append(summary, body);
  return details;
}
function promptBlock(block) {
  const box = element("section", "prompt-block");
  const header = element("div", "prompt-block-head");
  const button = element("button", "copy", "복사");
  button.type = "button";
  button.setAttribute("aria-label", `${block.title} 복사`);
  const status = element("span", "copy-status");
  status.setAttribute("role", "status");
  const pre = element("pre");
  pre.tabIndex = 0;
  const code = element("code", "", block.text);
  pre.append(code);
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.text);
      status.textContent = "복사했어요.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "선택된 문장을 직접 복사해 주세요.";
    }
  });
  header.append(element("h4", "", block.title), button);
  box.append(header, pre, status);
  return box;
}
function journalEntry(record) {
  const entry = element("article", "journal-entry");
  entry.id = `journal-${record.id}`;
  entry.dataset.category = record.category;
  const header = element("header", "journal-title");
  const heading = element("h3", "", record.title);
  heading.id = `title-${record.id}`;
  entry.setAttribute("aria-labelledby", heading.id);
  header.append(element("span", "reference-number", record.number), heading);
  const idea = element("div", "journal-body journal-idea");
  idea.append(element("h4", "", "시작된 아이디어"), element("p", "", record.idea));
  const materials = element("div", "journal-body");
  const gallery = element("div", "journal-media");
  for (const item of record.images) {
    const figure = element("figure");
    const link = element("a");
    link.href = safeURL(item.src);
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", `${item.caption} 원본 보기`);
    const image = element("img");
    image.src = safeURL(item.src);
    image.alt = item.alt;
    image.loading = "lazy";
    image.decoding = "async";
    link.append(image);
    figure.append(link, element("figcaption", "", item.caption));
    gallery.append(figure);
  }
  materials.append(gallery);
  if (record.materialNote) materials.append(element("p", "journal-note", record.materialNote));
  const prompts = element("div", "journal-body");
  if (record.promptNote) prompts.append(element("p", "journal-note", record.promptNote));
  if (!record.promptPrivate) prompts.append(...record.blocks.map(promptBlock));
  entry.append(
    header,
    journalDetail("제작일지", "시작된 아이디어", idea, true),
    journalDetail("관련 자료", `${record.images.length}개의 이미지`, materials),
    journalDetail("프롬프트", record.promptPrivate ? "비공개" : "블록별 복사", prompts),
  );
  return entry;
}
// 대표 이미지 카드 + HTML 기본 팝오버. 별도의 열기/닫기 이벤트는 필요하지 않습니다.
function journalCard(record) {
  const entry = journalEntry(record);
  const item = element("article", "journal-item");
  item.dataset.category = record.category;
  if (!("popover" in HTMLElement.prototype)) {
    item.classList.add("journal-item-fallback");
    item.append(entry);
    return item;
  }
  const card = element("button", "journal-card");
  card.type = "button";
  card.setAttribute("popovertarget", entry.id);
  card.setAttribute("aria-haspopup", "dialog");
  const cover = record.images.find((image) => image.src === record.cover) || record.images[0];
  card.append(
    art({ title: record.title, image: cover?.src, alt: cover?.alt || record.title }, "journal-cover"),
    element("span", "journal-card-number", record.number),
    element("h3", "", record.title),
  );
  entry.classList.add("journal-popover");
  entry.setAttribute("popover", "auto");
  entry.setAttribute("role", "dialog");
  const close = element("button", "journal-close", "×");
  close.type = "button";
  close.setAttribute("popovertarget", entry.id);
  close.setAttribute("popovertargetaction", "hide");
  close.setAttribute("aria-label", "제작이력 닫기");
  close.setAttribute("autofocus", "");
  const header = entry.querySelector(".journal-title");
  const title = header.querySelector("h3");
  const titleGroup = element("div", "journal-popup-title");
  titleGroup.append(title, element("small", "journal-byline", "siwoo · 時雨"));
  header.append(titleGroup, close);
  for (const details of entry.querySelectorAll("details")) details.open = true;
  item.append(card, entry);
  return item;
}
$("#journal-list").replaceChildren(...JOURNAL_RECORDS.map(journalCard));

function applyJournalFilter(category) {
  const allowed = ["all", "character", "illustration"];
  const selected = allowed.includes(category) ? category : "all";
  let visibleCount = 0;
  for (const entry of document.querySelectorAll(".journal-item")) {
    entry.hidden = selected !== "all" && entry.dataset.category !== selected;
    if (!entry.hidden) visibleCount += 1;
  }
  for (const button of document.querySelectorAll("[data-journal-filter]")) {
    button.setAttribute("aria-pressed", String(button.dataset.journalFilter === selected));
  }
  $("#journal-count").textContent = `${visibleCount}개의 기록`;
  $("#journal-empty").hidden = visibleCount > 0;
}
for (const button of document.querySelectorAll("[data-journal-filter]")) {
  button.addEventListener("click", () => applyJournalFilter(button.dataset.journalFilter));
}
applyJournalFilter("all");
fill(
  "#work-preview",
  works.slice(0, 2).map((work) => {
    const row = element("div", "mini-work");
    const text = element("div");
    text.append(element("strong", "", work.title), element("small", "", work.platform));
    row.append(
      element("div", "work-cover", "/"),
      text,
      element("span", "badge", work.status || "투고"),
    );
    return row;
  }),
  "아직 등록된 투고작이 없습니다.",
);

const orderedNotices = [...notices].sort((a, b) => Number(b.pinned) - Number(a.pinned));
fill(
  "#notice-preview",
  orderedNotices.slice(0, 3).map((item) => {
    if (item.pinned) {
      const link = element("a", "notice-pin", "고정 공지");
      link.href = "#notices";
      link.dataset.tab = "notices";
      link.append(element("p", "", item.text));
      return link;
    }
    const list = element("div", "mini-news");
    list.append(notice(item));
    return list;
  }),
  "아직 등록된 공지사항이 없습니다.",
);

// 받은 선물: 작품과 제작자 출처를 함께 표시하고 원본 비율로 확대합니다.
const giftDialog = $("#gift-dialog");
$("#gift-close").addEventListener("click", () => giftDialog.close());
giftDialog.addEventListener("click", (event) => {
  if (event.target === giftDialog) {
    const rect = giftDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) giftDialog.close();
  }
});

function giftMeta(gift) {
  const meta = element("div", "gift-meta");
  const byline = [gift.creator, gift.handle].filter(Boolean).join(" · ");
  if (byline) meta.append(element("p", "", "보내주신 분 · " + byline));
  if (gift.date) meta.append(element("p", "", "받은 날짜 · " + gift.date));
  if (gift.thanks) meta.append(element("p", "gift-thanks", gift.thanks));
  const source = safeURL(gift.url);
  if (source) {
    const link = element("a", "text-link gift-source", "원본 보기");
    link.href = source;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    meta.append(link);
  }
  return meta;
}
function giftCard(gift) {
  const card = element("article", "gift-card");
  const imageURL = safeURL(gift.image);
  const button = element("button", "gift-thumbnail");
  button.type = "button";
  button.setAttribute("aria-label", gift.title + " 확대 보기");
  button.disabled = !imageURL;
  button.append(art(gift, "gift-cover"));
  button.addEventListener("click", () => {
    if (typeof giftDialog.showModal !== "function") {
      window.open(imageURL, "_blank", "noopener,noreferrer");
      return;
    }
    $("#gift-dialog-title").textContent = gift.title;
    $("#gift-full-image").src = imageURL;
    $("#gift-full-image").alt = gift.alt || gift.title;
    $("#gift-dialog-meta").replaceChildren(giftMeta(gift));
    giftDialog.showModal();
  });
  card.append(button, element("h3", "", gift.title), giftMeta(gift));
  return card;
}
function renderGifts() {
  const sorted = [...gifts].sort((a, b) =>
    String(b.date || "").localeCompare(String(a.date || ""))
  );
  $("#gift-count").textContent = `${sorted.length}개의 선물`;
  fill("#gift-list", sorted.map(giftCard), "아직 등록된 선물이 없습니다.");
}
const rendered = new Set(["home"]);
function renderPanel(id) {
  if (rendered.has(id)) return;
  if (id === "prompts") {
    // 제작이력은 아래 공통 렌더러가 한 번만 만듭니다.
  } else if (id === "gifts") {
    renderGifts();
  } else if (id === "works") {
    const rows = works.map((work) => {
      const row = element("tr");
      for (const value of [work.title, work.platform, work.date || "미입력"])
        row.append(element("td", "", value));
      const cell = element("td");
      const url = safeURL(work.url);
      if (url) {
        const link = element("a", "", "작품 보기");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        cell.append(link);
      } else cell.textContent = "등록 예정";
      row.append(cell);
      return row;
    });
    if (!rows.length) {
      const row = element("tr");
      const cell = element("td", "empty-state", "아직 등록된 투고작이 없습니다.");
      cell.colSpan = 4;
      row.append(cell);
      rows.push(row);
    }
    $("#work-rows").replaceChildren(...rows);
    const workNote = $("#work-example-note");

    if (workNote) {
      workNote.hidden = !works.some((work) => work.example);
    }
  } else if (id === "notices") {
    fill("#notice-list", orderedNotices.map(notice), "아직 등록된 공지사항이 없습니다.");
  }
  rendered.add(id);
}

// 04. 탭: 주소 공유, 뒤로 가기, 방향키·Home·End 지원
const links = [...document.querySelectorAll(".tabs a")];
const panels = [...document.querySelectorAll(".panel")];
$(".tabs").setAttribute("role", "tablist");
for (const link of links) {
  link.setAttribute("role", "tab");
  link.setAttribute("aria-controls", link.hash.slice(1));
}
for (const panel of panels) {
  panel.setAttribute("role", "tabpanel");
  panel.tabIndex = 0;
}

function activate(id, { focus = false, historyMode = false } = {}) {
  if (!panels.some((panel) => panel.id === id)) id = "home";
  renderPanel(id);
  for (const panel of panels) panel.hidden = panel.id !== id;
  for (const link of links) {
    const selected = link.hash === `#${id}`;
    link.setAttribute("aria-selected", String(selected));
    link.tabIndex = selected ? 0 : -1;
    if (focus && selected) link.focus();
  }
  if (historyMode && location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
}

for (const [index, link] of links.entries()) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    activate(link.hash.slice(1), { historyMode: true });
  });
  link.addEventListener("keydown", (event) => {
    const destinations = {
      ArrowRight: (index + 1) % links.length,
      ArrowLeft: (index + links.length - 1) % links.length,
      Home: 0,
      End: links.length - 1,
    };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    activate(links[destinations[event.key]].hash.slice(1), { focus: true, historyMode: true });
  });
}
for (const link of document.querySelectorAll("[data-tab]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    activate(link.dataset.tab, { focus: true, historyMode: true });
    $(".tabs").scrollIntoView({ block: "nearest" });
  });
}
window.addEventListener("popstate", () => activate(location.hash.slice(1)));
window.addEventListener("hashchange", () => {
  if (panels.some((panel) => panel.id === location.hash.slice(1))) activate(location.hash.slice(1));
});
activate(location.hash.slice(1));
