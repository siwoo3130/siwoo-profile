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
const { profile, persona, prompts, works, notices } = CONTENT;
document.title = `時雨 · ${profile.title}`;
$('meta[name="description"]').content = profile.description;
$(".topline").textContent = profile.title;
$(".mast-right > .eyebrow").textContent = `${profile.english} / CREATIVE NOTES`;
$(".margin-note").textContent = profile.marginNote;
$("#creator-label").textContent = `CREATOR · ${profile.name}`;
$("#creator-name").textContent = profile.name;
$(".intro").textContent = profile.intro;
$(".tags").replaceChildren(...profile.tags.map((tag) => element("li", "", tag)));
$("#persona-name").textContent = persona.name;
$(".persona-title p").textContent = persona.label;
$(".persona-desc").textContent = persona.description;
$(".footer strong").textContent = `時雨 / ${profile.english}`;

const personaImage = $("#persona-image");
const personaURL = safeURL(persona.image);
if (personaURL) {
  personaImage.src = personaURL;
  personaImage.alt = persona.alt;
  personaImage.classList.remove("is-placeholder");
  personaImage.addEventListener(
    "error",
    () => {
      personaImage.src = "assets/images/persona-placeholder.svg";
      personaImage.alt = "페소캐 이미지 준비 중";
      personaImage.classList.add("is-placeholder");
    },
    { once: true },
  );
}

// 02. 이미지와 기록 카드. 같은 SVG 파일을 썸네일·상세 화면에서 재사용합니다.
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

const dialog = $("#record-dialog");
let lastTrigger = null;

function openRecord(record, trigger) {
  lastTrigger = trigger;
  $("#record-title").textContent = record.title;
  $("#record-category").textContent = record.category;
  $("#record-date").textContent = [record.date || "제작일 미입력", record.example ? "예시" : ""]
    .filter(Boolean)
    .join(" · ");
  $("#record-text").textContent = record.text;
  $("#record-art").replaceChildren(art(record, "", true));
  $(".dialog-hint").hidden = !record.example;
  $(".copy-status").textContent = "";
  dialog.showModal();
}

function card(record) {
  const button = element("button", "card");
  button.type = "button";
  button.setAttribute("aria-label", `${record.title} 상세 보기`);
  button.append(
    art(record, "thumb"),
    element("h3", "", record.title),
    element("small", "", record.example ? "제작이력 예시" : record.date || record.category),
  );
  button.addEventListener("click", () => openRecord(record, button));
  return button;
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
fill("#prompt-preview", prompts.slice(0, 3).map(card), "아직 등록된 제작이력이 없습니다.");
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
      link.append(element("p", "", item.title));
      return link;
    }
    const list = element("div", "mini-news");
    list.append(notice(item));
    return list;
  }),
  "아직 등록된 공지사항이 없습니다.",
);

const rendered = new Set(["home"]);
function renderPanel(id) {
  if (rendered.has(id)) return;
  if (id === "prompts") {
    fill("#prompt-records", prompts.map(card), "아직 등록된 제작이력이 없습니다.");
    $("#prompt-example-note").hidden = !prompts.some((record) => record.example);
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
    $("#work-example-note").hidden = !works.some((work) => work.example);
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

// 05. 상세 보기와 복사. 복사가 차단된 환경에서는 직접 복사할 문장을 선택합니다.
$(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    dialog.close();
});
dialog.addEventListener("close", () => lastTrigger?.focus());
$(".copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("#record-text").textContent);
    $(".copy-status").textContent = "문장을 복사했어요.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("#record-text"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $(".copy-status").textContent = "선택된 문장을 직접 복사해 주세요.";
  }
});
