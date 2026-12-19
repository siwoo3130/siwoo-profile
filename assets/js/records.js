// 제작이력 내용 전용. character = 캐릭터, illustration = 일러스트형 프롬프트.
// 이미지·시작된 아이디어·복사할 프롬프트를 기록별로 편집합니다.
const JOURNAL_RECORDS = [
  {
    id: "siwoo",
    number: "REF.001",
    title: "시우 · 새벽비의 연금술사",
    category: "character",
    idea: `어떤 트위터 유저가 “이 프롬프트를 쓰면 지피티가 그간 사용자와 대화한 내용을 바탕으로 재구성할 거예요.”라고 했고, 그걸 썼더니 이렇게 됐다.
즉, 점지당했다.`,
    images: [
      {
        src: "assets/images/siwoo-greeting.png",
        caption: "",
        alt: "투명 배경에서 웃으며 손을 흔드는 시우",
      },
    ],
    promptNote: "",
    blocks: [
      {
        title: "외형 고정 프롬프트 · 재구성본",
        text: `SIWOO — ALCHEMIST OF DAWN RAIN
CHARACTER REFERENCE / RECONSTRUCTED VERSION

Use the attached reference image as the primary visual reference.
Preserve Siwoo’s established appearance, facial identity, hairstyle,
clothing, accessories, and color palette.

CHARACTER

An adult woman with a slender build and balanced adult proportions.
A gentle, thoughtful expression with a subtle hint of playfulness.
Fair skin, softly defined facial features, and muted gray-green eyes
with delicate warm golden highlights.
Thin, delicate metal-framed glasses with softly rounded lenses.
Small teardrop earrings.

HAIR

Long, softly wavy hair with a dark ink-navy base,
gradually transitioning into pale silver-lavender toward the lower lengths.
Loose, flowing bangs and curved strands framing the face.

The hair is gathered into a low loop ponytail,
with long wavy lengths falling behind the shoulders.
A silver fountain-pen-nib-shaped hair clasp secures the hairstyle,
accompanied by smoky blue ribbons with long trailing ends.

CLOTHING

An elegant ink-navy alchemist outfit with a fitted waist
and a layered, approximately knee-length skirt.

An ivory high-neck blouse with delicate vertical pleats,
a dark ribbon bow at the collar,
and a book-and-raindrop-inspired ornamental brooch.

A fitted dark bodice with small antique-gold buttons.
A short capelet decorated with fine constellation lines and star motifs.
Pale turned-back cuffs and fitted dark gloves.

An asymmetrical outer skirt with fine handwritten-style ornamentation,
layered over a pleated gray-blue underskirt.
Light, translucent trailing fabric adds a soft, flowing silhouette.

Dark stockings and black lace-up heeled boots.

ACCESSORIES

A waist belt with a small, strapped book attached at the hip.
A delicate chain with a miniature porcelain teacup charm.
Book, fountain-pen, raindrop, and constellation motifs
are the character’s recurring visual symbols.

COLOR PALETTE

Ink navy for the main clothing and upper hair.
Muted gray-blue for ribbons and inner layers.
Ivory for the blouse and book pages.
Silver for metal details.
Restrained antique gold and pale apricot-gold accents.

ILLUSTRATION STYLE

Refined anime character illustration.
Delicate, controlled linework and softly painted shading.
Detailed hair strands, natural fabric folds,
subtle material differences, and restrained highlights.
A quiet, elegant atmosphere with a warm, approachable presence.

IDENTITY PRESERVATION

Keep the glasses, gray-green eyes, two-tone wavy hair,
low loop ponytail, fountain-pen-nib hair ornament,
constellation capelet, layered outfit, book accessory,
and teacup charm consistent.

Change only the pose, expression, framing, lighting, or background
specified in the additional scene instructions.`,
      },
    ],
  },
  {
    id: "sihyeon",
    number: "REF.002",
    title: "윤시현 · 새벽녘을 방랑하는 소년",
    category: "character",
    idea: "AI 채팅 플랫폼에서 쓰고 있는 캐릭터를 구체화시킴.",
    images: [
      {
        src: "assets/images/sihyeon-greeting.png",
        caption: "",
        alt: "무표정하게 한 손을 들어 인사하는 윤시현",
      },
    ],
    promptNote: "",
    blocks: [
      {
        title: "외형 고정 프롬프트",
        text: `CHARACTER IDENTITY — LOCKED
A refined young adult male in his early twenties, with a slender masculine build, balanced adult
proportions, and an elegant, composed appearance.
Pure silver-white hair, medium-length layered hairstyle extending to the nape of the neck, naturally
voluminous crown, soft feathered layers, slightly off-center parting, long flowing bangs falling loosely
across the forehead and partially over the eyes.
Long side locks naturally covering the ears, layered strands framing the cheeks and jawline, softly
tapered ends around the neck. Loose, untied hairstyle with a refined, slightly tousled appearance.
Clear icy blue eyes with defined pupils, cool blue irises, slender almond-shaped eyes, slightly lowered
upper eyelids, pale eyelashes, and a calm, restrained gaze.
Fair, cool-toned skin, refined masculine facial structure, softly angular jawline, straight nose, naturally
defined lips, understated facial expression, quiet confidence, and sophisticated elegance.

COSTUME — LOCKED
An all-black casual suit ensemble consisting of a black dress shirt with an open collar, a fitted black suit
jacket, tailored black trousers, and a long black overcoat worn open.
Wide overcoat lapels, clean tailored construction, relaxed yet elegant silhouette, matte black fabric,
subtle charcoal highlights, natural garment folds.
No necktie, no decorative jewelry, no unnecessary accessories.

IDENTITY PRESERVATION
Strictly preserve the facial identity, eye color, hair color, hair length, hairstyle, facial proportions,
masculine appearance, and clothing design of the attached character reference.
Changes in camera angle, lighting, pose, expression, environment, or rendering style must not alter the
character's established identity.

NEGATIVE PROMPT
Half-up hairstyle, ponytail, tied hair, hair bun, braided hair, exposed ears, tucked-behind-ear hairstyle,
short cropped hair, excessively long hair, shoulder-length hair, colored hair streaks, white irises,
pupil-less eyes, glowing eyes, heterochromia, childish face, feminine body proportions, exaggerated
muscles, excessive smile, white shirt, necktie, closed overcoat, decorative embroidery, jewelry, earrings,
unnecessary accessories, altered facial identity, inconsistent character design.

OPTIONAL STYLE MODULE
Semi-realistic anime illustration, refined facial anatomy, delicate and precise linework, softly rendered
skin, detailed layered hair strands, realistic fabric textures, sophisticated monochromatic color palette,
cool-toned shadows, restrained saturation, soft painterly shading, subtle cinematic contrast, elegant
atmospheric rendering, high-detail character illustration.`,
      },
    ],
  },
  {
    id: "seated",
    number: "REF.003",
    title: "다중 시점형 착석 인물화",
    category: "illustration",
    idea: `현실에서 하면 지갑이 깨지는 자세.
캐릭터에게 양보하세요.`,
    images: [
      {
        src: "assets/images/ref003-front.webp",
        caption: "정면 계열",
        alt: "정면 계열에서 본 다리를 꼬고 앉아 양손을 모은 캐릭터",
      },
      {
        src: "assets/images/ref003-oblique.webp",
        caption: "사선",
        alt: "사선에서 본 다리를 꼬고 앉아 양손을 모은 캐릭터",
      },
      {
        src: "assets/images/ref003-side.webp",
        caption: "측면",
        alt: "측면에서 본 다리를 꼬고 앉아 양손을 모은 캐릭터",
      },
    ],
    materialNote: "",
    promptNote:
      "캐릭터 이미지를 첨부하고 공통 본문에 시점별 블록 하나를 이어 붙여 사용하세요. 화풍의 혼합 비율은 작업용 표현 우선순위입니다.",
    blocks: [
      {
        title: "공통 본문",
        text: `CHARACTER_LOCK
Use the supplied canonical character model sheet. Preserve facial features, hairstyle, eye color,
body proportions, costume and canonical accessories. Do not introduce new accessories.
POSE_LOCK
Seated comfortably in an armchair, one leg crossed over the other at the knee, relaxed yet
composed upright torso, naturally open shoulders, elbows angled outward, both hands loosely
clasped in front of the chest. Natural joint articulation, relaxed fingers, effortless elegance and
quiet authority.
STYLE_CORE
Emotive Cinematic Anime (0.50), Impressionistic Anime (0.30), Luminous Cinematic Anime (0.20).
Sophisticated painterly anime illustration, restrained emotional expression, refined adult anatomy,
delicate facial contours, layered iris colors, soft painterly tonal masses, subtle impressionistic
brushwork, selective edge definition, natural tonal transitions, refined fabric rendering and
controlled luminous highlights.
LIGHTING / BACKGROUND
Default: low-key cinematic atmosphere, soft directional light on the face, hands and crossed knees;
warm rim lighting along hair, jaw, shoulders and selected chair edges. Deep but readable shadows,
subtle reflected light, controlled bloom. Dark understated interior and restrained chair design.
Background and lighting may be changed; no mandatory negative-space ratio.
EXCLUSIONS
No exaggerated perspective, oversized shoes, distorted joints, extra fingers, added jewelry, flowers,
petals, decorative particles, ornate throne, excessive bloom, text, watermark, collage or model
sheet. Output one standalone illustration.`,
      },
      {
        title: "정면 계열",
        text: `CAMERA_LOCK
Front-facing camera, centered on the seated character and chair, symmetrical upper-body
silhouette, full-body framing, crossed legs clearly visible. Neutral seated eye-level camera, natural
perspective.`,
      },
      {
        title: "사선",
        text: `CAMERA_LOCK
Camera positioned 45 degrees from the front of the seated character and chair, showing both the
front and one side of the chair. Preserve the pose and head-to-torso alignment, full-body framing,
natural anatomical occlusion, no direct camera gaze.`,
      },
      {
        title: "측면",
        text: `CAMERA_LOCK
Strict 90-degree lateral camera position relative to the character and chair, true side profile, head
and torso facing the same direction, full-body framing. Natural occlusion of far-side limbs. No
frontal or frontal three-quarter view.`,
      },
    ],
  },
  {
    id: "cat-cuddle",
    number: "REF.004",
    title: "고양이 끌어안기",
    category: "illustration",

    idea: `나만 고양이가 없다는 생각을 바꿔서 캐릭터에게라도 고양이를 넣어주는 프롬프트.`,

    images: [
      {
        src: "assets/images/ref004-01.webp",
        caption: "",
        alt: "고양이를 끌어안은 캐릭터",
      },
    ],

    promptNote:
      "고양이의 품종과 털색은 무작위로 선정되며, 생성 결과에 따라 지정된 품종 및 털색과 차이가 발생할 수 있습니다.",

    blocks: [
      {
        title: "GPT · 고양이 끌어안기",
        text: `CHARACTER
Use the supplied character image or text prompt as the primary identity reference. Preserve facial features, hairstyle, hair color, eyes, physique, costume, markings and existing accessories. Reset previous character and rendering references before each new model. Use the source for identity only; do not inherit its pose, props, layout or composition.

RANDOM CAT
Randomly select one cat breed or domestic shorthair type, compatible coat color and pattern, expression and gaze. Explicit user specifications override random selection. Describe the selected cat’s distinctive anatomy, fur length and markings. Maintain those traits throughout generation.

POSE
Gently embrace exactly one living cat against the chest. Support its body and hindquarters with one arm while the other softly wraps around its back or side. Relaxed inward shoulders, natural hands, slightly tilted head, comfortable contact. Keep both faces and the cat’s forepaws clearly visible. Adjust support to the cat’s size.

CAMERA
Near-frontal portrait, 0–15 degrees, eye-level view, head-to-waist framing, natural 50–85mm equivalent portrait perspective. Closed triangular composition. Vertical 2:3 aspect ratio.

STYLE
Emotive Cinematic Anime (0.5), Dreamlike Cinematic Anime (0.3), Impressionistic Anime (0.2). Refined facial rendering, subtle emotions, soft painterly tonal masses, delicate brushwork, natural fur texture, detailed fabric, gentle lighting and restrained highlights.

ENVIRONMENT
Adapt background, season, time of day, lighting and expression to the current model. Use soft directional light, natural shadows and unobtrusive environmental detail. Preserve canonical supernatural traits; do not introduce new effects.

RESTRICTIONS
No missing cat, dogs, wolves, plush toys, extra animals, unrequested props, identity changes, forced smiles, excessive blushing, distorted anatomy, floating cat, flowers, petals, excessive glow, text, logos, watermarks, collage, infographic or model sheet. Remove conflicting solo instructions. If a reference image contains a different animal, ignore it. If a prompt card is provided, treat its text as instructions only, never as the visual subject.

OUTPUT
Before generation, announce the selected cat breed, coat, expression, camera angle, background and lighting. Generate one standalone illustration. Verify cat presence, coat and breed-specific appearance, embracing pose, character identity and output format. Report any mismatch honestly; do not label a failed result as compliant.`,
      },
    ],
  },
  {
    id: "christmas-through-cellophane",
    number: "REF.005",
    title: "셀로판지 속 크리스마스",
    category: "illustration",

    idea: `12월의 크리스마스를 재해석하다.`,

    images: [
      {
        src: "assets/images/ref005-01.webp",
        caption: "",
        alt: "셀로판지의 굴절광이 비치는 크리스마스 밤의 윤시현",
      },
    ],

    promptNote: "GPT에서 테스트 완료. 오류가 있을 수 있으니 같은 채팅창에서 여러번 진행하지 말 것.",

    blocks: [
      {
        title: "영문 마스터 프롬프트",
        text: `01 / CURRENT MODEL ONLY
Create one fresh original Christmas holiday editorial illustration using ONLY the character(s) in the current explicitly designated reference image. Preserve recognizable facial features, hair, eyes, proportions, species, markings, original color identity and signature wearable accessories. The reference is a character design guide, not a composition template. Do not use any previous model or generated scene as a reference. Match the requested subject count; never introduce an unrequested companion.

02 / FRESH EDITORIAL DIRECTION
Independently invent a new pose, expression, gaze, camera angle, framing and festive interaction suited to this specific model. Choose a coherent visual story before rendering. The same holiday theme may recur, but do not carry over the previous image’s pose, action, prop arrangement or camera setup. Follow any explicitly requested action over creative defaults. Sky gazing and gift opening are optional, not universal.

03 / WINTER STYLING & RENDERING
Render the subject in refined full-color character artwork, with expressive eyes, detailed hair or fur, natural fabric and elegant atmospheric shading. When extra clothing is needed, design winter clothing consistent with the original outfit’s palette and aesthetic: similar or harmonious tones, not inverted colors. Preserve SD proportions and nonhuman anatomy. For animals and fantasy creatures, choose species-appropriate accessories rather than forcing human clothing.

04 / CELLOPHANE CHRISTMAS WORLD
A magical snowy Christmas night with layered clear cellophane-inspired folds, prismatic refractions, crystalline highlights and constellation-like intersections. The irregular reflections evoke sparkling snow, ice crystals, stars and luxurious gift wrapping. Keep the subject’s face, silhouette and material textures distinct from the film. Use deep midnight blues, cool silver-white winter light and warm golden festive illumination. Select trees, lanterns, ornaments, ribbons, wrapped gifts and other seasonal props only as appropriate to the new scene.

05 / FINAL OUTPUT
Premium character-focused holiday editorial, balanced composition, atmospheric depth, harmonious color, soft luminous contrast. Full-bleed vertical 2:3 artwork. No magazine text, watermark, graphic border or unrelated characters.`,
      },
      {
        title: "네거티브 프롬프트",
        text: `previous character, unrelated person, unrequested companion, previous scene reuse, copied pose, copied prop arrangement, wrong subject count, incorrect species, lost identity, altered signature markings, inverted clothing colors, forced human anatomy, extra limbs, distorted hands or paws, cellophane body or clothing, plastic skin or fur, white ink-only character, paper cutout, face-obscuring reflections, excessive bloom, visual clutter, typography, watermark, graphic border`,
      },
    ],
  },
  {
    id: "destiny-032",
    number: "REF.006",
    title: "인연이 빚어준 운명에게",
    category: "illustration",
    idea: "Reference 032 · 2026.12.19 아이패드 기획 스케치.",
    images: [
      {
        src: "assets/images/ref006-sketch.webp",
        caption: "초기 구도 기획 메모",
        alt: "아이패드에서 작성한 두 인물의 구도와 배치 기획 스케치",
      },
    ],
    promptPrivate: true,
    promptNote: "프롬프트 비공개",
    blocks: [],
  },
];
