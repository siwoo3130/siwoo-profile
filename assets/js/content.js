// 여기에서 소개, 이미지, 제작이력, 투고작, 공지 내용을 수정합니다.
// image: assets/images/파일명.webp 또는 https:// 이미지 주소
// url: 실제 작품 링크. 빈 문자열이면 링크를 표시하지 않습니다.
// example: 실제 기록으로 교체할 때 false로 변경합니다.
// 줄바꿈은 문자열 안에 \n으로 입력합니다. 항목 추가는 { ... }를 쉼표로 연결합니다.
const CONTENT = {
  // 01. 메인 왼쪽 — 시우 소개
  profile: {
    name: "시우",
    english: "SIWOO",
    title: "시우라는 페이지",
    description: "시우의 프로필과 페소캐 소개, 이미지 프롬프트 제작이력, 받은 선물, 투고 리스트와 공지사항.",
    marginNote: "시우의 제작과 그 기록들",
    intro: "글과 아이디어에서 시작되어\n나와 나의 이야기를 엮는 사람",
    tags: ["글", "아이디어", "제작", "캐릭터"],
    displayName: "시우 / siwoo / 時雨",
  },
  // 02. 메인 오른쪽 — 가로로 넘기는 페소캐
  personas: [
    {
      name: "시우",
      label: "SIWOO",
      subtitle: "새벽비의 연금술사",
      description: "흩어진 기록과 관계를 엮고,\n이야기를 다듬는 연금술사.",
      image: "assets/images/siwoo-greeting.png",
      alt: "웃으며 손을 흔들어 인사하는 시우",
    },
    {
      name: "윤시현",
      label: "YOON SIHYEON",
      subtitle: "",
      description: "새벽녘을 방랑하는 소년",
      image: "assets/images/sihyeon-greeting.png",
      alt: "무표정하게 한 손을 들어 무심하게 인사하는 윤시현",
    },
  ],
  // 받은 선물: 실제 받은 작품만 등록합니다. 공개 가능한 이미지와 제작자 정보 사용.
  // { image, alt, creator: "닉네임", date: "YYYY.MM.DD" }
  gifts: [
    {
      "image": "assets/images/gifts/gift-001-01.webp",
      "alt": "Da_roming@X에게 받은 나비 테마 일러스트 1",
      "creator": "Da_roming@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-001-02.webp",
      "alt": "Da_roming@X에게 받은 나비 테마 일러스트 2",
      "creator": "Da_roming@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-001-03.webp",
      "alt": "Da_roming@X에게 받은 나비 테마 일러스트 3",
      "creator": "Da_roming@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-001-04.webp",
      "alt": "Da_roming@X에게 받은 나비 테마 일러스트 4",
      "creator": "Da_roming@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-001-05.webp",
      "alt": "Da_roming@X에게 받은 나비 테마 일러스트 5",
      "creator": "Da_roming@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-002-01.webp",
      "alt": "inging_gye@X에게 받은 레트로 다이너 일러스트",
      "creator": "inging_gye@X",
      "date": "2026.12.19"
    },
    {
      "image": "assets/images/gifts/gift-003-01.webp",
      "alt": "Evanescent_043@X에게 받은 바다와 갈매기 일러스트 1",
      "creator": "Evanescent_043@X",
      "date": "2026.12.19"
    },
    {
      "image": "assets/images/gifts/gift-003-02.webp",
      "alt": "Evanescent_043@X에게 받은 바다와 갈매기 일러스트 2",
      "creator": "Evanescent_043@X",
      "date": "2026.12.19"
    },
    {
      "image": "assets/images/gifts/gift-004-01.webp",
      "alt": "Siyeon_iii@X에게 받은 달빛과 은빛 늑대 캐릭터 일러스트",
      "creator": "Siyeon_iii@X",
      "date": "2026.12.19"
    },
    {
      "image": "assets/images/gifts/gift-005-01.webp",
      "alt": "inging_gye@X에게 받은 회전목마 일러스트",
      "creator": "inging_gye@X",
      "date": "2026.12.18"
    },
    {
      "image": "assets/images/gifts/gift-006-01.webp",
      "alt": "Siyeon_iii@X에게 받은 강아지와 카페 일러스트",
      "creator": "Siyeon_iii@X",
      "date": "2026.12.16"
    },
    {
      "image": "assets/images/gifts/gift-007-01.webp",
      "alt": "kyy_pup@X에게 받은 은발 캐릭터 SD 일러스트 1",
      "creator": "kyy_pup@X",
      "date": "2026.12.15"
    },
    {
      "image": "assets/images/gifts/gift-007-02.webp",
      "alt": "kyy_pup@X에게 받은 은발 캐릭터 SD 일러스트 2",
      "creator": "kyy_pup@X",
      "date": "2026.12.15"
    },
    {
      "image": "assets/images/gifts/gift-008-01.webp",
      "alt": "illee_1_@X에게 받은 스파클러 일러스트 1",
      "creator": "illee_1_@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-008-02.webp",
      "alt": "illee_1_@X에게 받은 스파클러 일러스트 2",
      "creator": "illee_1_@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-008-03.webp",
      "alt": "illee_1_@X에게 받은 스파클러 일러스트 3",
      "creator": "illee_1_@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-009-01.webp",
      "alt": "day_endz@X에게 받은 꽃을 든 은발 캐릭터 일러스트",
      "creator": "day_endz@X",
      "date": "2026.12.16"
    },
    {
      "image": "assets/images/gifts/gift-010-01.webp",
      "alt": "_x_s_kiss_in@X에게 받은 별과 날개 테마 일러스트",
      "creator": "_x_s_kiss_in@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-011-01.webp",
      "alt": "Yuram_0iDa@X에게 받은 크리스마스 일러스트",
      "creator": "Yuram_0iDa@X",
      "date": "2026.12.20"
    },
    {
      "image": "assets/images/gifts/gift-012-01.webp",
      "alt": "SC_01_030@X에게 받은 베이스 기타를 연주하는 윤세현 일러스트",
      "creator": "SC_01_030@X",
      "date": "2026.12.21"
    },
    {
      "image": "assets/images/gifts/gift-012-02.webp",
      "alt": "SC_01_030@X에게 받은 마이크로 노래하는 윤세현 일러스트",
      "creator": "SC_01_030@X",
      "date": "2026.12.21"
    },
    {
      "image": "assets/images/gifts/gift-012-03.webp",
      "alt": "SC_01_030@X에게 받은 산타 모자를 쓴 윤세현 일러스트",
      "creator": "SC_01_030@X",
      "date": "2026.12.21"
    },
    {
      "image": "assets/images/gifts/gift-012-04.webp",
      "alt": "SC_01_030@X에게 받은 손하트를 만드는 윤세현 일러스트",
      "creator": "SC_01_030@X",
      "date": "2026.12.21"
    },
    {
      "image": "assets/images/gifts/gift-013-01.webp",
      "alt": "Yang_gaeng_S2@X에게 받은 붉은 꽃과 검은 장발 캐릭터 일러스트",
      "creator": "Yang_gaeng_S2@X",
      "date": "2026.12.21"
    },
    {
      "image": "assets/images/gifts/gift-014-01.webp",
      "alt": "inging_gye@X에게 받은 작전판 앞의 윤세현 일러스트",
      "creator": "inging_gye@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-015-01.webp",
      "alt": "_x_s_kixx_in@X에게 받은 나침반을 띄운 윤세현 일러스트",
      "creator": "_x_s_kixx_in@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-016-01.webp",
      "alt": "CRT_file@X에게 받은 별자리와 겨울 의상의 캐릭터 일러스트",
      "creator": "CRT_file@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-017-01.webp",
      "alt": "day_endz@X에게 받은 산타 모자와 빨간 전화기의 은발 캐릭터 일러스트",
      "creator": "day_endz@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-018-01.webp",
      "alt": "dawn_new_mo0n@X에게 받은 눈 내리는 거리에서 투명 우산을 든 SD 캐릭터 일러스트 1",
      "creator": "dawn_new_mo0n@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-018-02.webp",
      "alt": "dawn_new_mo0n@X에게 받은 눈 내리는 거리에서 투명 우산을 든 SD 캐릭터 일러스트 2",
      "creator": "dawn_new_mo0n@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-018-03.webp",
      "alt": "dawn_new_mo0n@X에게 받은 눈 내리는 거리에서 투명 우산을 든 SD 캐릭터 일러스트 3",
      "creator": "dawn_new_mo0n@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-018-04.webp",
      "alt": "dawn_new_mo0n@X에게 받은 눈 내리는 거리에서 투명 우산을 든 SD 캐릭터 일러스트 4",
      "creator": "dawn_new_mo0n@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-019-01.webp",
      "alt": "Yang_gaeng_S2@X에게 받은 팥죽을 건네는 한복 차림의 캐릭터 일러스트",
      "creator": "Yang_gaeng_S2@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-020-01.webp",
      "alt": "Pinangil@X에게 받은 GAME OVER 팻말을 든 캐릭터 일러스트",
      "creator": "Pinangil@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-021-01.webp",
      "alt": "kyy_pup@X에게 받은 2027 풍선을 든 SD 캐릭터 일러스트",
      "creator": "kyy_pup@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-021-02.webp",
      "alt": "kyy_pup@X에게 받은 일출을 배경으로 소원을 비는 캐릭터 일러스트 1",
      "creator": "kyy_pup@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-021-03.webp",
      "alt": "kyy_pup@X에게 받은 일출을 배경으로 소원을 비는 캐릭터 일러스트 2",
      "creator": "kyy_pup@X",
      "date": "2026.12.22"
    },
    {
      "image": "assets/images/gifts/gift-022-01.webp",
      "alt": "SC_03_003@X에게 받은 헤드폰을 목에 걸고 카페에 앉아 있는 은발 캐릭터 일러스트 1",
      "creator": "SC_03_003@X",
      "date": "2026.12.23"
    },
    {
      "image": "assets/images/gifts/gift-022-02.webp",
      "alt": "SC_03_003@X에게 받은 헤드폰을 목에 걸고 카페에 앉아 있는 은발 캐릭터 일러스트 2",
      "creator": "SC_03_003@X",
      "date": "2026.12.23"
    },
    {
      "image": "assets/images/gifts/gift-023-01.webp",
      "alt": "reve_zzx@X에게 받은 시우의 겨울 네 컷 사진 일러스트 1",
      "creator": "reve_zzx@X",
      "date": "2026.12.23"
    },
    {
      "image": "assets/images/gifts/gift-023-02.webp",
      "alt": "reve_zzx@X에게 받은 시우의 겨울 네 컷 사진 일러스트 2",
      "creator": "reve_zzx@X",
      "date": "2026.12.23"
    },
    {
      "image": "assets/images/gifts/gift-023-03.webp",
      "alt": "reve_zzx@X에게 받은 시우의 겨울 네 컷 사진 일러스트 3",
      "creator": "reve_zzx@X",
      "date": "2026.12.23"
    },
    {
      "image": "assets/images/gifts/gift-023-04.webp",
      "alt": "reve_zzx@X에게 받은 시우의 겨울 네 컷 사진 일러스트 4",
      "creator": "reve_zzx@X",
      "date": "2026.12.23"
    },
    {
      "image": "assets/images/gifts/gift-024-01.webp",
      "alt": "dammoire_04@X에게 받은 눈 내리는 거리에서 작은 정장 차림 SD 캐릭터를 안고 걷는 일러스트",
      "creator": "dammoire_04@X",
      "date": "2026.12.23"
    },
    {
      "image": "assets/images/gifts/gift-025-01.webp",
      "alt": "mem3zi@X에게 받은 크리스마스 선물 일러스트",
      "creator": "mem3zi@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-026-01.webp",
      "alt": "Saeony@X에게 받은 푸른 잠옷과 크리스마스 조명 일러스트",
      "creator": "Saeony@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-027-01.webp",
      "alt": "lshdi03@X에게 받은 정장 차림의 은발 캐릭터 일러스트 1",
      "creator": "lshdi03@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-027-02.webp",
      "alt": "lshdi03@X에게 받은 정장 차림의 은발 캐릭터 일러스트 2",
      "creator": "lshdi03@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-028-01.jpeg",
      "alt": "dammoire_04@X에게 받은 꽃을 든 흰 정장 차림의 윤세현 일러스트 1",
      "creator": "dammoire_04@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-028-02.jpeg",
      "alt": "dammoire_04@X에게 받은 꽃을 든 흰 정장 차림의 윤세현 일러스트 2",
      "creator": "dammoire_04@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-028-03.jpeg",
      "alt": "dammoire_04@X에게 받은 꽃을 든 흰 정장 차림의 윤세현 일러스트 3",
      "creator": "dammoire_04@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-028-04.jpeg",
      "alt": "dammoire_04@X에게 받은 꽃을 든 흰 정장 차림의 윤세현 일러스트 4",
      "creator": "dammoire_04@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-029-01.jpeg",
      "alt": "sc_03_005@X에게 받은 크리스마스 트리와 선물 배경의 안경을 쓴 캐릭터 일러스트",
      "creator": "sc_03_005@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-030-01.jpeg",
      "alt": "SC_03_003@X에게 받은 소파에 앉은 검은 정장 차림의 윤세현 1 일러스트",
      "creator": "SC_03_003@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-030-02.jpeg",
      "alt": "SC_03_003@X에게 받은 소파에 앉은 검은 정장 차림의 윤세현 2 일러스트",
      "creator": "SC_03_003@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-030-03.jpeg",
      "alt": "SC_03_003@X에게 받은 천문대에서 별을 바라보는 윤세현 1 일러스트",
      "creator": "SC_03_003@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-030-04.jpeg",
      "alt": "SC_03_003@X에게 받은 천문대에서 별을 바라보는 윤세현 2 일러스트",
      "creator": "SC_03_003@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-030-05.jpeg",
      "alt": "SC_03_003@X에게 받은 천문대에서 별을 바라보는 윤세현 3 일러스트",
      "creator": "SC_03_003@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-030-06.jpeg",
      "alt": "SC_03_003@X에게 받은 꽃다발과 반지를 건네는 윤세현 1 일러스트",
      "creator": "SC_03_003@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-030-07.jpeg",
      "alt": "SC_03_003@X에게 받은 꽃다발과 반지를 건네는 윤세현 2 일러스트",
      "creator": "SC_03_003@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-031-01.jpeg",
      "alt": "SC_01_030@X에게 받은 흰 헤드폰을 착용한 윤세현 일러스트",
      "creator": "SC_01_030@X",
      "date": "2026.12.24"
    },
    {
      "image": "assets/images/gifts/gift-032-01.webp",
      "alt": "_x_s_kixx_in@X에게 받은 겨우살이 아래에서 양손을 올린 SD 캐릭터 일러스트 1",
      "creator": "_x_s_kixx_in@X",
      "date": "2026.12.25"
    },
    {
      "image": "assets/images/gifts/gift-032-02.webp",
      "alt": "_x_s_kixx_in@X에게 받은 겨우살이 아래에서 양손을 올린 SD 캐릭터 일러스트 2",
      "creator": "_x_s_kixx_in@X",
      "date": "2026.12.25"
    },
    {
      "image": "assets/images/gifts/gift-033-01.webp",
      "alt": "_x_s_kixx_in@X에게 받은 꽃과 나비 사이의 윤세현 일러스트 1",
      "creator": "_x_s_kixx_in@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-033-02.webp",
      "alt": "_x_s_kixx_in@X에게 받은 꽃과 나비 사이의 윤세현 일러스트 2",
      "creator": "_x_s_kixx_in@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-034-01.webp",
      "alt": "dammoire_04@X에게 받은 눈 덮인 대나무숲에서 흰 강아지들과 함께하는 윤세현 일러스트 1",
      "creator": "dammoire_04@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-034-02.webp",
      "alt": "dammoire_04@X에게 받은 눈 덮인 대나무숲에서 흰 강아지들과 함께하는 윤세현 일러스트 2",
      "creator": "dammoire_04@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-035-01.webp",
      "alt": "NoA_SaCom@X에게 받은 꽃으로 장식된 새장 속 윤세현 SD 일러스트",
      "creator": "NoA_SaCom@X",
      "date": "2026.12.30"
    },
    {
      "image": "assets/images/gifts/gift-036-01.png",
      "alt": "_x_s_kixx_in@X에게 받은 빛나는 꽃과 나비 사이의 윤세현 정장 초상 일러스트 1",
      "creator": "_x_s_kixx_in@X",
      "date": "2026.12.29"
    },
    {
      "image": "assets/images/gifts/gift-036-02.png",
      "alt": "_x_s_kixx_in@X에게 받은 빛나는 꽃과 나비 사이의 윤세현 정장 초상 일러스트 2",
      "creator": "_x_s_kixx_in@X",
      "date": "2026.12.29"
    },
    {
      "image": "assets/images/gifts/gift-037-01.webp",
      "alt": "_x_s_kixx_in@X에게 받은 스파클러를 들고 마주 보는 윤세현과 이도연 일러스트",
      "creator": "_x_s_kixx_in@X",
      "date": "2026.12.30"
    },
    {
      "image": "assets/images/gifts/gift-038-01.webp",
      "alt": "leed0yeon_arden@X에게 받은 장미 장식 배경의 검은 정장 차림 윤세현 초상 일러스트 1",
      "creator": "leed0yeon_arden@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-038-02.webp",
      "alt": "leed0yeon_arden@X에게 받은 장미 장식 배경의 검은 정장 차림 윤세현 초상 일러스트 2",
      "creator": "leed0yeon_arden@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-039-01.webp",
      "alt": "ON_seo1@X에게 받은 윤세현과 이도연의 웨딩 일러스트 1",
      "creator": "ON_seo1@X",
      "date": "2026.12.27"
    },
    {
      "image": "assets/images/gifts/gift-039-02.webp",
      "alt": "ON_seo1@X에게 받은 윤세현과 이도연의 웨딩 일러스트 2",
      "creator": "ON_seo1@X",
      "date": "2026.12.27"
    },
    {
      "image": "assets/images/gifts/gift-040-01.webp",
      "alt": "inging_gye@X에게 받은 선글라스와 파란 막대사탕을 든 윤세현 일러스트 1",
      "creator": "inging_gye@X",
      "date": "2026.12.29"
    },
    {
      "image": "assets/images/gifts/gift-040-02.webp",
      "alt": "inging_gye@X에게 받은 선글라스와 파란 막대사탕을 든 윤세현 일러스트 2",
      "creator": "inging_gye@X",
      "date": "2026.12.29"
    },
    {
      "image": "assets/images/gifts/gift-040-03.webp",
      "alt": "inging_gye@X에게 받은 선글라스와 파란 막대사탕을 든 윤세현 일러스트 3",
      "creator": "inging_gye@X",
      "date": "2026.12.29"
    },
    {
      "image": "assets/images/gifts/gift-041-01.webp",
      "alt": "SC_02_025@X에게 받은 밤바다 위 천문실에 서 있는 윤세현 일러스트",
      "creator": "SC_02_025@X",
      "date": "2026.12.30"
    },
    {
      "image": "assets/images/gifts/gift-042-01.webp",
      "alt": "geom_bean@X의 당도 초과 — 이도연에게 딸기 케이크를 먹여 주는 윤세현 일러스트",
      "creator": "geom_bean@X",
      "date": "2026.12.29"
    },
    {
      "image": "assets/images/gifts/gift-043-01.jpeg",
      "alt": "mem3zi@X에게 받은 푸른 눈물에서 꽃이 피어나는 윤세현 일러스트",
      "creator": "mem3zi@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-044-01.webp",
      "alt": "leed0yeon_arden@X에게 받은 카페에서 노트북과 음료를 함께하는 윤세현과 이도연 일러스트 1",
      "creator": "leed0yeon_arden@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-044-02.webp",
      "alt": "leed0yeon_arden@X에게 받은 카페에서 노트북과 음료를 함께하는 윤세현과 이도연 일러스트 2",
      "creator": "leed0yeon_arden@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-044-03.webp",
      "alt": "leed0yeon_arden@X에게 받은 카페에서 노트북과 음료를 함께하는 윤세현과 이도연 일러스트 3",
      "creator": "leed0yeon_arden@X",
      "date": "2026.12.28"
    },
    {
      "image": "assets/images/gifts/gift-045-01.webp",
      "video": "assets/images/gifts/gift-045-01.mp4",
      "alt": "Atoka_derin@X에게 받은 새벽비의 연금술사 시우 영상",
      "creator": "Atoka_derin@X",
      "date": "2026.12.27"
    },
    {
      "image": "assets/images/gifts/gift-046-01.webp",
      "alt": "Seol_On_Meow@X에게 받은 푸른 한복 차림으로 복주머니를 건네는 새해 선물 일러스트",
      "creator": "Seol_On_Meow@X",
      "date": "2026.12.31"
    },
    {
      "image": "assets/images/gifts/gift-047-01.webp",
      "alt": "SC_02_009@X에게 받은 2027년의 문을 열고 손을 내미는 윤세현 새해 일러스트",
      "creator": "SC_02_009@X",
      "date": "2026.12.31"
    },
    {
      "image": "assets/images/gifts/gift-048-01.webp",
      "alt": "SC_02_023@X에게 받은 전도양양(前途洋洋) — 별빛 아래 푸른 한복을 입은 윤세현 새해 일러스트",
      "creator": "SC_02_023@X",
      "date": "2026.12.31"
    }
  ],
  // 04. 투고 리스트
  works: [
    {
      title: "준비 중",
      platform: "투고처 미입력",
      date: "미입력",
      url: "",
      example: true,
      status: "준비 중",
    },
  ],
  // 05. 공지사항
  notices: [
    {
      title: "고정 공지사항",
      pinned: true,
      text: "안내사항\n\n【AI사용】\n■ 캐릭터 레퍼런스는 Pixai와 ChatGPT로 병행하여 진행합니다.\n■ 그 외의 모든 작업은 ChatGPT를 통해 진행됩니다.\n\n【트위터】\n■ 현 계정에서 투고계를 나눌 예정입니다.\n■ 이별은 블락으로 부탁드립니다.\n\n【기타】\n■ 모든 작업은 0세 실세님께서 잠들 때 진행이라 다소 느립니다.\n■ 성별은 슈뢰딩거의 고양이입니다. 추측하지 말아주세요.",
      example: false,
    },
  ],
};
