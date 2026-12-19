// Shiro's public persona and public prompt journal record.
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
  promptPrivate: false,
  promptNote: "프롬프트 공개 · 레퍼런스 기반 재구성본",
  blocks: [
  {
    "title": "외형 고정 프롬프트 · 재구성본",
    "text": "SHIRO — WORLD'S STRONGEST BUG REPORTER\nCHARACTER REFERENCE / RECONSTRUCTED VERSION\n\nUse the attached Shiro reference as the primary visual authority. Preserve Shiro’s established feline identity and appearance across every illustration.\n\nCHARACTER\nA fluffy long-haired silver tabby cat with soft silver-gray and charcoal tabby markings, a pale white muzzle, chest ruff and paws, a small pink nose, rounded expressive face, upright triangular ears, and a thick, flowing plume-like tail.\nPreserve the exact iris color and markings of the supplied Shiro reference; do not substitute a different eye color. Maintain a natural feline body with four paws and one tail.\n\nACCESSORY\nA signature deep red ribbon bow tied at the neck, with a small golden bell. Preserve the ribbon design and bell unless explicitly instructed otherwise.\n\nART DIRECTION\nRefined, expressive anime-inspired digital illustration, finely layered soft fur, gentle highlights, lively feline expressions and clear silhouettes. Match the reference proportions and facial expression style. For mascot illustrations, adapt expressions and gestures naturally without changing the character’s identity.\n\nIDENTITY LOCK\nNo humanization, extra limbs, duplicated paws or tails, different breed, altered eye color, unrequested accessories, or costume changes. Keep gestures anatomically plausible. For transparent greeting assets, isolate Shiro against a transparent background with clean fur edges and no unnecessary props."
  }
],
});
