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
    number: "REF.003",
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
    id: "destiny-032",
    number: "SEF-001",
    title: "인연이 빚어준 운명에게",
    category: "illustration",
    created: "26.12.19",
    idea: "아이패드 기획 스케치",
    images: [
      {
        src: "assets/images/ref008-sketch.webp",
        caption: "초기 구도 기획 메모",
        alt: "아이패드에서 작성한 두 인물의 구도와 배치 기획 스케치",
      },
    ],
    promptPrivate: true,
    promptNote: "프롬프트 비공개자료",
    privateLabel: "프롬프트 비공개자료",
    blocks: [],
  },
];
