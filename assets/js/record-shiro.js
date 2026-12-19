// Shiro's public persona and image-only journal record.
const SHIRO_PERSONA = {
  name: "시로",
  label: "SHIRO",
  subtitle: "",
  description: "세계관을 호령하는 버그 리포터",
  image: "assets/images/shiro-greeting-transparent.webp",
  alt: "붉은 리본을 달고 기지개를 켜는 실버 태비 고양이 시로",
};
CONTENT.personas.push(SHIRO_PERSONA);
JOURNAL_RECORDS.push({
  id: "shiro",
  number: "REF.008",
  title: "시로 · 세계관을 호령하는 버그 리포터",
  category: "character",
  idea: "세계관을 호령하는 버그 리포터",
  images: [{
    src: SHIRO_PERSONA.image,
    caption: "",
    alt: SHIRO_PERSONA.alt,
  }],
  promptPrivate: true,
  promptNote: "프롬프트 비공개",
  blocks: [],
});
