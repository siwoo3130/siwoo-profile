JOURNAL_RECORDS.push({
  "id": "editorial-portrait",
  "number": "REF-014",
  "title": "화보:에디토리얼형",
  "category": "illustration",
  "created": "2027.01.02",
  "idea": "모델 잡지의 감성으로.",
  "images": [
    {
      "src": "assets/images/ref014-editorial-sehyeon.webp",
      "caption": "GPT | 모델 윤세현",
      "alt": "화보:에디토리얼형 — 윤세현"
    },
    {
      "src": "assets/images/ref014-editorial-sihyeon.webp",
      "caption": "GPT | 모델 윤시현",
      "alt": "화보:에디토리얼형 — 윤시현"
    },
    {
      "src": "assets/images/ref014-editorial-pixai-sehyeon.webp",
      "caption": "PixAI 환경 | 모델 윤세현",
      "alt": "화보:에디토리얼형 — 윤세현 PixAI 출력"
    }
  ],
  "cover": "assets/images/ref014-editorial-sehyeon.webp",
  "promptPrivate": false,
  "hideEngineLabel": true,
  "blocks": [
    {
      "title": "GPT 프롬프트",
      "text": "[VARIABLE INPUTS]\n[모델명 및 이름 표기 언어 / 캐릭터 외형 프롬프트 / 의상·신발·액세서리 / 자세·손동작·표정·시선 / 소품 / 배경색 / 하단 코멘트 및 표기 언어]\n\nCreate a sophisticated cinematic fashion editorial poster, vertical 3:5 aspect ratio, featuring one character.\n\n[CHARACTER AND PROPORTIONS]\nPreserve the distinct visual identity of the supplied character, including facial features, hairstyle, hair color, iris color, body type and signature characteristics.\nBalanced eight-head adult proportions, natural anatomy, anatomically correct hands and joints, elegant body proportions, regardless of the character's specified height.\nPreserve non-human anatomical characteristics when applicable.\n\n[COMPOSITION]\nFull-body editorial portrait, entire figure visible from head to toes, both feet completely inside the frame.\nFashion editorial photography-inspired composition, refined visual balance, generous negative space, natural and sophisticated posture.\nApply the specified outfit, pose, expression and props.\nEnsure anatomically plausible interactions with all objects, natural weight distribution and physically coherent contact.\n\n[BACKGROUND AND LIGHTING]\nMinimalist seamless studio background, subtle background gradients, cinematic soft directional lighting, gentle structural shadows, restrained rim lighting, naturally grounded cast shadows.\nSelect a sophisticated background color that complements the character's individual color palette.\n\n[TYPOGRAPHY AND LAYOUT]\nPlace the exact specified model name in large, elegant high-contrast serif typography in the upper portion.\nUse typography appropriate to the specified language, including Latin serif, Korean Myeongjo or Japanese Mincho.\nPlace the specified short editorial comment in smaller, refined typography in the lower portion.\nMaintain sufficient margins and negative space.\nDo not obscure the character's face or distinctive features.\nOnly the model name and editorial comment may appear.\n\n[RENDERING]\nDraw the character from the outset as hand-drawn 2D anime animation character art.\nPreserve the current model's unique facial shape, clear line-defined eyes, simple line-defined nose and mouth, balanced face proportions, distinctive hair silhouette, colors and natural body proportions.\nFine tapered locally tinted lines, soft layered painterly colors, gentle structural shadows, restrained rim light and broken hair highlights, subtle illustrated paper texture, lyrical atmospheric depth.\nKeep the anime face clearly drawn, matte and readable, even under complex lighting.\nPreserve model-specific base colors with neutral default color grading.\nNo automatic global blue, cyan, lavender, violet or other color cast.\nLocal colored lighting is permitted when justified by the scene or the specified character palette.\nRetain painterly tonal depth and soft lighting without flattening or desaturating the illustration.\n\n[EXCLUSIONS]\nNo photographic skin texture, no semi-realistic facial sculpting, no 3D rendering, no excessive bloom, no mandatory heavy ink masses or flat cel shading.\nNo anatomical distortions, malformed hands, extra fingers, extra limbs, disconnected joints, physically impossible poses or object interactions.\nNo cropped head or feet. No character identity mixing.\nNo barcodes (including those supplied in the character prompt), QR codes, magazine logos, issue numbers, prices, fictional credits, unrequested text or decorative lettering.\n\n[VARIABLES & DEFAULTS]\nUse the current character only; reset all previous model information. If outfit, pose, expression or background are unspecified, select them to suit the current character. Separate the outfit and style instructions from the supplied character appearance. Preserve canonical accessories unless explicitly overridden. Use the input language for the name and English for the comment by default unless another language is specified. Generate the comment from the model's appearance or confirmed characterization; do not invent backstory. Small deviations in character appearance are acceptable, but never introduce critical anatomy, physical contact, identity, text, or prohibited-element errors. Correct actual defects before delivery."
    },
    {
      "title": "PixAI 프롬프트",
      "text": "masterpiece, best quality, highly detailed, hand-drawn 2D anime illustration,\n\n[모델 외형, 신장, 체형, 의상, 신발, 액세서리 및 표정 프롬프트],\n\n(luxury fashion editorial poster, cinematic magazine portrait, vertical 3:5 composition:1.5),\n\n(solo, full-body portrait, prominent large character occupying most of the central composition, entire figure visible from head to toes, both shoes fully inside frame:1.5),\n(balanced eight-head adult proportions, natural anatomy, elegant body proportions:1.4),\n\n[자세, 시선, 손동작 및 소품 프롬프트],\n\n(natural body posture, natural weight distribution, anatomically correct hands, natural finger placement, physically coherent contact with props and supporting surfaces:1.5),\n\n[스튜디오 배경색 프롬프트],\n\n(minimalist seamless studio backdrop, clearly visible studio floor, subtle seamless tonal transition between backdrop and floor:1.5),\n(soft directional cinematic studio lighting, illuminated floor, gentle structural shadows:1.4),\n(naturally grounded contact shadows, visible separation between character, props and background:1.5),\nrestrained rim lighting, atmospheric depth, refined visual balance,\n\n(fine tapered lineart, soft layered painterly shading:1.4),\n(subtle illustrated paper texture, restrained hair highlights:1.3),\nmatte skin, refined anime facial anatomy,\nneutral color grading, natural local colors,\nsophisticated editorial aesthetic,\n\n(large elegant serif typography at the top:1.5),\n(exact title text \"[모델명]\":1.6),\n\n(small refined typography at the bottom:1.4),\n(exact caption text \"[코멘트]\":1.6),\n\nclean minimalist typography, only two text elements,\nunbranded editorial poster, balanced margins"
    }
  ]
});
