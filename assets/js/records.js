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
    promptNote:
      "최초 생성에 사용한 원문은 남아 있지 않습니다. 아래는 시우의 외형을 바탕으로 재구성한 프롬프트입니다. 함께 첨부하는 이미지를 기준으로 사용하세요.",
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
    promptNote: "윤시현_프롬프트.pdf의 외형 고정 프롬프트 v1.0. 캐릭터 이미지와 함께 사용합니다.",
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
        src: "assets/images/ref010-front.webp",
        caption: "정면 계열",
        alt: "정면 계열에서 본 다리를 꼬고 앉아 양손을 모은 캐릭터",
      },
      {
        src: "assets/images/ref010-oblique.webp",
        caption: "사선",
        alt: "사선에서 본 다리를 꼬고 앉아 양손을 모은 캐릭터",
      },
      {
        src: "assets/images/ref010-side.webp",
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
];
