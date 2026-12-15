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
    description: "시우의 프로필과 페소캐 소개, 이미지 프롬프트 제작이력, 투고 리스트와 공지사항.",
    marginNote: "시우의 창작과 캐릭터에 관한 기록",
    intro: "글과 캐릭터를 만드는 사람\n이곳에 나와 나의 이야기를 모읍니다.",
    tags: ["창작", "캐릭터", "이미지"],
  },
  // 02. 메인 오른쪽 — 페소캐 소개
  persona: {
    name: "페소캐 · 이미지 예정",
    description: "캐릭터 소개를 담을 자리",
    image: "",
    alt: "페소캐 이미지",
    label: "PERSONA",
  },
  // 03. 프롬프트 제작이력
  prompts: [
    {
      id: "scene",
      title: "장면 프롬프트",
      category: "장면",
      image: "assets/images/scene.svg",
      text: "청보랏빛 새벽의 도시. 건물 사이로 작은 불빛이 남아 있고, 하늘에는 첫 빛이 번진다. 차분한 분위기와 넓은 공간감으로 표현해 줘.",
      alt: "장면 프롬프트 배치 확인용 그림",
      date: "",
      example: true,
    },
    {
      id: "expression",
      title: "표정 프롬프트",
      category: "표정",
      image: "assets/images/expression.svg",
      text: "참고 이미지의 인물과 의상을 유지해 줘. 눈가에 힘을 풀고 입꼬리만 살짝 올린 자연스러운 미소를 표현해 줘. 얼굴을 가슴 위까지 담아 줘.",
      alt: "표정 프롬프트 배치 확인용 그림",
      date: "",
      example: true,
    },
    {
      id: "mood",
      title: "분위기 프롬프트",
      category: "분위기",
      image: "assets/images/mood.svg",
      text: "노을이 사라지는 시간, 옆모습을 보여 주는 인물. 낮은 채도의 보랏빛과 부드러운 역광으로 조용한 분위기를 만들어 줘.",
      alt: "분위기 프롬프트 배치 확인용 그림",
      date: "",
      example: true,
    },
  ],
  // 04. 투고 리스트
  works: [
    {
      title: "작품명 · 예시 1",
      platform: "투고처 미입력",
      date: "미입력",
      url: "",
      example: true,
      status: "예시",
    },
    {
      title: "작품명 · 예시 2",
      platform: "투고처 미입력",
      date: "미입력",
      url: "",
      example: true,
      status: "예시",
    },
  ],
  // 05. 공지사항
  notices: [
    {
      title: "페이지 이용 안내 · 예시",
      pinned: true,
      text: "소개와 제작이력, 투고 작품을 이 페이지에서 확인할 수 있습니다. 현재 표시된 기록은 디자인을 확인하기 위한 예시입니다.",
      example: true,
    },
    {
      title: "업데이트 소식 · 예시",
      pinned: false,
      text: "실제 공지사항이 정해지면 이 자리에 내용을 입력합니다.",
      example: true,
    },
  ],
};
