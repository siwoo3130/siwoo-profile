JOURNAL_RECORDS.push({
  "id": "croquis",
  "number": "REF-004",
  "title": "CROQUIS — Chiaroscuro v2.1",
  "category": "illustration",
  "idea": "지피티에서는 크로키의 감성으로,\nPixai에선 데셍의 감성으로.",
  "images": [
    {
      "src": "assets/images/ref016-croquis-sehyun.webp",
      "caption": "GPT 출력예시 | 모델 윤세현",
      "alt": "흰 셔츠 차림의 윤세현이 양팔을 머리 뒤로 올린 사선 로우 앵글 흑연 크로키"
    },
    {
      "src": "assets/images/ref016-croquis-pixai.webp",
      "caption": "PixAI 출력예시 | 모델 임의지정",
      "alt": "PixAI 데셍 출력 예시"
    },
    {
      "src": "assets/images/ref016-croquis-public.jpg",
      "caption": "CROQUIS v2.1 · 공개 배포용 프롬프트 이미지",
      "alt": "CROQUIS v2.1 영문 GPT 프롬프트 전문"
    }
  ],
  "cover": "assets/images/ref016-croquis-sehyun.webp",
  "promptPrivate": false,
  "hideEngineLabel": true,
  "blocks": [
    {
      "title": "GPT · 영문 마스터 프롬프트",
      "text": "CROQUIS — CHIAROSCURO v2.1\nRAW GRAPHITE GESTURE STUDY\nCreated by siwoo · 時雨\n\n01 / MODEL & IDENTITY\nUse the newly attached character reference as the sole identity source. Reset all previous models for every new run. Preserve the face, expression, eye shape, hairstyle, hair length, scars, markings, piercings and distinctive nonhuman features. Infer a plausible adult body only when the reference does not show it. Never mix models.\n\n02 / POSE & COMPOSITION\nOne adult character standing naturally, both hands resting behind the head, elbows bent and spread outward. Hands may be naturally hidden. Keep shoulder rotation, elbow articulation, torso proportions and joint alignment anatomically plausible. Use a three-quarter oblique side view, subtle low-angle perspective and moderate foreshortening. Vertical 2:3, waist-up, ending at the trouser waistband. Outer elbows may be cropped. Prioritize the face and torso over fully visible arms.\n\n03 / WARDROBE & FORM\nA fitted, opaque white long-sleeved dress shirt with its top button undone, and black trousers visible only at the waistband. Remove jackets, vests, ties and unrelated accessories while preserving identity-defining accessories. Suggest the chest, shoulders, ribcage, waist and obliques through natural fabric tension, directional folds and light. No excessive muscular exaggeration or unnecessary exposure.\n\n04 / RAW GRAPHITE CROQUIS\nAn authentic unfinished 60–90-second gesture study on warm ivory sketchbook paper, using loose 2B–6B graphite. Retain overlapping searching lines, visible construction axes, repeated preliminary contours, broken edges, irregular pencil pressure, partial erasure ghosts and unfinished peripheral details. Block in hair with gestural masses and a few sweeping strokes rather than individual strands. Keep the face recognizable without polishing it. Leave open paper and incomplete marks.\n\n05 / CHIAROSCURO\nUse a single strong directional light to illuminate the upper torso. Shape the chest, shoulder and waist with broad graphite smudges, vigorous irregular hatching and deep angular shadow masses beneath the arms and along the neck and flank. Leave highlights as exposed paper. Convey elegant decadence and quiet confidence through pose, gaze, fabric and contrast, while preserving the character's personality.\n\n06 / QUALITY CONTROL\nCheck identity, anatomical coherence, arm occlusion, framing, shirt tension and lighting. Correct anatomy without cleaning the drawing. Reject polished anime lineart, uniformly traced outlines, smooth digital shading, detailed individual hair strands, decorative artificial sketch filters and fully rendered fabric. If the image looks finished, simplify it back into gesture, construction lines and broad tonal masses.\n\nOUTPUT\nOne unfinished monochromatic graphite croquis, 2:3 portrait. No text, signature or decorative frame in the artwork."
    },
    {
      "title": "PixAI 프롬프트",
      "text": "masterpiece, solo, adult,\n\n[CHARACTER_APPEARANCE],\n\n(raw_graphite_croquis:1.5), (unfinished_gesture_drawing:1.5), (60-90_second_gesture_study:1.3), traditional_pencil_sketch, warm_ivory_sketchbook_paper, monochrome,\n\n(standing_naturally:1.2), (both_hands_resting_behind_head:1.4), elbows_bent_outward, naturally_hidden_hands, anatomically_correct_shoulder_rotation, natural_torso_curvature, (three-quarter_oblique_side_view:1.3), subtle_low_angle, moderate_foreshortening, waist-up, partially_cropped_elbows, vertical_2:3_composition,\n\n(fitted_opaque_white_long-sleeved_dress_shirt:1.3), top_button_undone, black_trouser_waistband, natural_body_proportions, natural_fabric_tension, directional_fabric_folds,\n\n(rough_overlapping_graphite_lines:1.5), (visible_construction_lines:1.4), repeated_preliminary_contours, broken_edges, irregular_pencil_pressure, loose_2B-6B_graphite_strokes, partial_erasure_ghosts, incomplete_peripheral_details, loosely_blocked_hair_masses, simplified_recognizable_facial_features,\n\n(chiaroscuro:1.5), (single_strong_directional_light:1.4), illuminated_upper_torso, broad_graphite_smudges, vigorous_irregular_crosshatching, deep_angular_shadow_masses, exposed_paper_highlights,\n\nelegant_decadence, quiet_confidence, character-specific_expression, spontaneous_pencil_work, intentionally_unfinished_sketch, authentic_traditional_drawing, open_negative_space"
    }
  ]
});
