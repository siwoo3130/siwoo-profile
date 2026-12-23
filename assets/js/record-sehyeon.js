// Yoon Sehyeon: persona and PixAI visual identity prompt.
CONTENT.personas.push({
  "name": "윤세현",
  "label": "YOON SEHYEON",
  "subtitle": "",
  "description": "윤시현의 형",
  "image": "assets/images/sehyeon-greeting-transparent-v2.webp?v=20261222-smile",
  "alt": "나른한 미소를 지으며 무심하게 한 손을 들어 인사하는 윤세현"
});
JOURNAL_RECORDS.push({
  "id": "sehyeon",
  "number": "REF.002",
  "title": "윤세현",
  "category": "character",
  "idea": "윤시현의 형. PixAI 외형 고정 프롬프트와 기존 정복 디자인을 정리한 기록.",
  "images": [
    {
      "src": "assets/images/sehyeon-greeting-transparent-v2.webp?v=20261222-smile",
      "caption": "",
      "alt": "투명 배경에서 나른한 미소로 무심하게 손을 흔드는 윤세현"
    }
  ],
  "promptPrivate": false,
  "promptNote": "PixAI용 외형 고정 프롬프트 · 기존 LoRA 조합 유지, 현재 정복 및 액세서리 반영 재구성본. 모델 및 설정에 따라 결과가 달라질 수 있습니다.",
  "blocks": [
    {
      "title": "Positive Prompt",
      "text": "[lora:2088752617972679866#2088752618597631174#0.50|], [lora:2087620203952945492#2087620204716308840#0.30|], [lora:1833634586561601012#2044949808474030082#0.20|],\n\nmasterpiece, best quality, 1boy, solo, adult male, handsome man, mid twenties, tall male, 194cm, slender masculine build, balanced body proportions, lean physique, refined facial features, pale skin, half-lidded light blue eyes, subtle asymmetrical smile, relaxed expression,\n\n(very_long_hair:1.3), (straight_hair:1.3), (black_hair:1.3), waist-length hair, (low_ponytail:1.3), sleek straight ponytail, black wrapped hair ties, smooth hair texture, asymmetrical bangs, side-swept bangs, long left sidelock, short right sidelock, partially exposed forehead, visible eyes,\n\nblack tailored suit, black waistcoat, white dress shirt, black necktie, silver tie clip, silver compass-shaped brooch, double draped silver chains, dangling silver chain, white pocket square, black tailored trousers, black leather belt, black oxford shoes,\n\nrefined anime illustration, delicate facial anatomy, detailed hair strands, realistic fabric texture, soft painterly shading, restrained cinematic lighting, sophisticated atmosphere.\n\nAn elegant young adult man with waist-length straight charcoal-black hair (#19191F), gathered into a sleek low ponytail with black wrapped hair ties. His asymmetrical side-swept fringe blends into a longer sidelock on his left, while the right sidelock remains short. His icy blue irises (#83A4D5), relaxed half-lidded gaze and subtle smile convey a languid, sophisticated impression. He wears a tailored black three-piece suit with a white shirt, black necktie and his signature silver compass brooch with two delicate draped chains."
    },
    {
      "title": "Negative Prompt",
      "text": "worst quality, low quality, blurry, bad anatomy, bad hands, extra fingers, missing fingers, extra limbs, distorted face, exaggerated muscles, bodybuilder, oversized pectorals, wide bulky torso, childish face, feminine body proportions, short hair, high ponytail, twin tails, braided hair, hair bun, bubble ponytail, wavy ponytail, excessively thick ponytail, excessively long bangs, hair covering both eyes, symmetrical sidelocks, colored hair streaks, golden eyes, red eyes, heterochromia, glowing eyes, exaggerated smile, open shirt, bare chest, casual clothing, excessive jewelry, earrings, necklace, additional accessories, missing brooch, missing chains, text, watermark"
    }
  ]
});
