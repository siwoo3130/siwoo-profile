// Yoon Sehyeon: persona and shared GPT / PixAI character prompt.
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
  "promptNote": "2026.12.29 갱신 · v2.0. GPT·PixAI 공용 외형과 기본 의상 프롬프트를 분리했습니다. 화풍과 구도는 별도 지정합니다.",
  "blocks": [
    {
      "title": "캐릭터 외형 프롬프트 v2.0 (GPT·PixAI 공용)",
      "text": "1boy, solo, adult_male, handsome, mature_male,\ntall_male, athletic_build, broad_shoulders,\nbalanced_oval_face, softly_tapered_jawline,\nsubtly_rounded_chin, straight_nose,\npale_cool_ivory_skin, faint_blush,\n\n(narrow_almond-shaped_eyes:1.3),\nhalf-closed_eyes, fine_eyelashes,\nnaturally_arched_eyebrows,\n(muted_cool_blue_eyes:1.3),\nlanguid_gaze, subtle_closed-mouth_smile,\n\n(waist-length_straight_black_hair:1.3),\ncharcoal_gray_highlights,\n(asymmetrical_side-parted_layered_bangs:1.3),\nhair_part_on_viewer's_right,\nbangs_swept_toward_viewer's_left,\ncurved_central_fringe_lock,\ntapered_temple_strands,\npartially_exposed_forehead, both_eyes_visible,\n\n(low_ponytail:1.4), ponytail_at_nape,\n(four_thin_black_elastic_hair_ties:1.3),\ntightly_stacked_hair_ties,\ncontinuous_straight_ponytail,\nuniform_ponytail_thickness,\nponytail_over_character's_right_shoulder"
    },
    {
      "title": "기본 의상 프롬프트 (검은색 3피스 정장)",
      "text": "black_three-piece_suit, tailored_black_jacket,\nblack_waistcoat, white_dress_shirt,\nblack_necktie, silver_tie_bar,\nsilver_compass_rose_lapel_brooch,\nlayered_silver_chains, white_pocket_square"
    }
  ]
});
