// Yoon Sehyeon: persona and engine-specific character prompts.
CONTENT.personas.push({
  "name": "윤세현",
  "label": "YOON SEHYEON",
  "subtitle": "",
  "description": "윤시현의 형",
  "image": "assets/images/sehyeon-portrait-20261227.webp",
  "alt": "검은색 3피스 정장을 입고 나른한 미소를 짓는 윤세현"
});
JOURNAL_RECORDS.push({
  "id": "sehyeon",
  "number": "REF.002",
  "title": "윤세현",
  "category": "character",
  "idea": "윤시현의 형. 윤세현의 헤어스타일, 벽안, 나른한 인상과 검은색 정장을 반영한 캐릭터 프롬프트 기록.",
  "images": [
    {
      "src": "assets/images/sehyeon-portrait-20261227-revised.png",
      "caption": "",
      "alt": "입사 후 스타일로 개정된 윤세현 정장 초상"
    }
  ],
  "promptPrivate": false,
  "promptNote": "2026.12.29 갱신 · PixAI는 기존 외형·기본 의상, GPT는 외형·기본 의상·B화풍 v2.0 통합 버전입니다. 구도는 별도 지정합니다.",
  "gptPrompt": "[CHARACTER — YOON SEHYEON]\nAn adult male in his late twenties, 194 cm tall, with a naturally athletic build and broad shoulders. Handsome, refined masculine features, a balanced oval face with a softly tapered jaw and subtly rounded chin, a straight nose, and pale cool-neutral ivory skin with faint natural blush. Narrow almond-shaped half-lidded eyes with finely drawn lashes, naturally arched eyebrows, muted blue irises (#83A4D5) and black pupils. A calm, languid gaze and subtle closed-mouth smile.\nHis very long, straight near-black hair (#19191F) reaches his waist. Neutral charcoal-gray highlights. Asymmetrical side-parted layered bangs, part on the viewer's right in a frontal view, swept toward the viewer's left, a curved central fringe lock and tapered temple strands, partially exposed forehead, both eyes visible. A low ponytail gathered at the nape, held by exactly four thin black elastic loops stacked tightly together in one compact band, not a long wrap. The continuous straight ponytail retains its thickness and may rest over his right shoulder (viewer left).\n\n[DEFAULT OUTFIT]\nA tailored black three-piece suit with black jacket and waistcoat, crisp white dress shirt, black necktie, silver tie bar, silver compass-rose lapel brooch with layered silver chains, and white pocket square. Black tailored trousers and black dress shoes when visible. Follow any explicitly requested alternative clothing.\n\n[RENDERING — B STYLE v2.0 | NEUTRAL HIGH-CONTRAST INK MANHWA]\nDraw the character from the outset as a hand-drawn 2D anime character, not a semi-realistic portrait converted afterward. Preserve his characteristic anime facial geometry, natural adult proportions, eye shape, subtly rounded chin, recognizable hair silhouette, and specified colors. Use organic variable-weight tapered ink strokes, broad solid black ink masses balanced by clean light areas, crisp flat angular cel shadows, controlled selective fine crosshatching, sculpted hair highlights with fine strands, delicate eyelid and lash linework, and clear fabric folds. Use neutral graphite and gray hair/clothing highlights, natural ivory skin undertones, restrained local blush, and neutral gray shadows. Keep the blue iris color distinct; no overall blue or cyan cast. No realistic facial sculpting, photographic skin texture, 3D, heavy airbrush, or SD proportions. Keep character-specific features and the requested lighting, pose, composition and scene. Do not automatically import other characters, outfits or props.",
  "blocks": [
    {
      "title": "캐릭터 외형 프롬프트 v2.0 (PixAI)",
      "text": "1boy, solo, adult_male, handsome, mature_male,\ntall_male, athletic_build, broad_shoulders,\nbalanced_oval_face, softly_tapered_jawline,\nsubtly_rounded_chin, straight_nose,\npale_cool_ivory_skin, faint_blush,\n\n(narrow_almond-shaped_eyes:1.3),\nhalf-closed_eyes, fine_eyelashes,\nnaturally_arched_eyebrows,\n(muted_cool_blue_eyes:1.3),\nlanguid_gaze, subtle_closed-mouth_smile,\n\n(waist-length_straight_black_hair:1.3),\ncharcoal_gray_highlights,\n(asymmetrical_side-parted_layered_bangs:1.3),\nhair_part_on_viewer's_right,\nbangs_swept_toward_viewer's_left,\ncurved_central_fringe_lock,\ntapered_temple_strands,\npartially_exposed_forehead, both_eyes_visible,\n\n(low_ponytail:1.4), ponytail_at_nape,\n(four_thin_black_elastic_hair_ties:1.3),\ntightly_stacked_hair_ties,\ncontinuous_straight_ponytail,\nuniform_ponytail_thickness,\nponytail_over_character's_right_shoulder"
    },
    {
      "title": "기본 의상 프롬프트 (검은색 3피스 정장)",
      "text": "black_three-piece_suit, tailored_black_jacket,\nblack_waistcoat, white_dress_shirt,\nblack_necktie, silver_tie_bar,\nsilver_compass_rose_lapel_brooch,\nlayered_silver_chains, white_pocket_square"
    }
  ]
});
