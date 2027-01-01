"use strict";
(() => {
const $ = s => document.querySelector(s);
const node = (tag, cls, value) => { const n=document.createElement(tag); if(cls)n.className=cls; if(value!=null)n.textContent=value; return n; };
const append = (parent, ...children) => {parent.append(...children.filter(Boolean)); return parent;};
const link = (text,href,cls) => { const a=node("a",cls,text);a.href=href;return a;};
const action = (text,fn,cls="button") => {const b=node("button",cls,text);b.type="button";b.addEventListener("click",fn);return b;};
const image = (src,alt="",cls="") => {const n=node("img",cls); n.src=src;n.alt=alt;n.loading="lazy";return n;};
const find = id => JOURNAL_RECORDS.find(r=>r.id===id);
const characters = [
 {id:"sehyeon",number:"SC-001",name:"윤세현",cardCaption:"사장컴퍼니 특수사업부 4기",image:"assets/images/characters/sc-001.jpeg",profile:[["나이","20대 후반"],["신장","194cm"],["소속","사장 컴퍼니"],["사원번호","SC-04-012"]],idCard:"assets/images/characters/sc-001-id.webp",sheets:[["일반 레퍼런스 시트","assets/images/characters/sc-001-sheet.webp"],["SD 레퍼런스 시트","assets/images/characters/sc-001-sd.webp"]],summary:"사장 컴퍼니 특수사업부 4기.\n흑색 허리까지 내려오는 머리카락을 로우형 포니테일로 묶고, 벽안과 훤칠한 키를 가진 사내.\n\n서늘서늘한 표정의 소유자. 매사 나른한 미소를 짓는다. 상대를 늘 존중하는 존댓말 캐릭터. 화를 잘 내지 못하지만, 화를 낼 땐 침착하게 조곤조곤 말하는 편이다. 팬서비스에는 익숙하게 대처한다.\n일이 없으면 보통 조용한 곳에 쉬고 있으나, 요즘은 같이 다니는 이의 곁에 있다고.\n\n좋아하는 것은 배구, 운동, 독서.\n싫어하는 것은 카메라.",pastLabel:"과거 기록 · 전직 배구선수 (OH, 왼손 공격수)",past:"전직 배구선수. 포지션은 OH. 왼손 공격수.\n실업팀 배구선수인 부모의 뒤를 따라 배구를 시작하였으며, 국제 대회에 입상 경력이 있다. 파파라치를 피하다 왼팔을 다쳐 은퇴한 이력이 있다.\n이후 기나긴 재활 치료 후 퇴원. 배구팀 코치직을 제안받았으나, 사생팬의 과도한 집착으로 관두게 된다."},
 {id:"sihyeon",number:"SC-003",name:"윤시현",image:"assets/images/characters/sc-003.png",profile:[["나이","20대 초반"],["신장","192cm"],["소속","■■대학교 배구부"]],summary:"■■대학교 배구부 소속 배구선수. 포지션은 OP. 오른손 공격수.\n\n윤세현의 남동생.\n어깨선까지 내려오는 레이어드 형태의 은발과 백안을 가진 사내. 대학교 배구부 배구선수이며, 포지션은 OP. 집안 분위기에 따라 배구를 시작하였지만, 본인은 취미로 남기려는 분위기다.",past:"누나인 지현과 달리 형의 부상 및 은퇴로 인해 배구선수라는 진로에 회의감을 느끼고 있다. 이로 인해 누나와 자주 갈등을 일으킨다."},
 {id:"siwoo",number:"SC-004",name:"시우",image:"assets/images/characters/sc-004.png",profile:[["나이","불명"],["성별","미상"],["신장","150cm"],["소속","미상"]],caption:"기억을 잇고 기록하는 연금술사."}
];
const models = [
  {
    "id": "lee-doyeon",
    "name": "이도연",
    "owner": "leed0yeon_arden@X",
    "image": "assets/images/characters/model-lee-doyeon.webp",
    "prompt": "A breathtakingly beautiful young woman, extremely long white hair tied into a high ponytail with a luxurious black silk ribbon hair tie, long flowing ponytail cascading down her back, abundant soft bangs partially covering her forehead, vivid clear blue eyes, delicate pure-white eyelashes, porcelain-white skin with a subtle rosy undertone, an almost translucent complexion, graceful and delicate body lines, an ethereal and elegant appearance, soft feminine features, naturally proportioned figure, refined and graceful posture, small height,\n\nHAIRSTYLE DETAILS:\nhigh ponytail, black silk ribbon hair accessory, beautifully tied black ribbon bow, long white ponytail flowing naturally behind her, soft loose strands framing her face,\n\nCOLOR PALETTE:\ncool color palette, predominantly cool-toned coloring, icy blue undertones, soft cyan highlights, pale blue and silver color grading, cool-toned skin shading, subtle bluish shadows, cool white highlights, desaturated cool tones, blue-tinted ambient lighting, soft aqua reflections on skin and clothing, harmonious blue color palette, crisp and refreshing atmosphere, avoid warm tones, no orange or yellow color cast)"
  },
  {
    "id": "cha-subin",
    "name": "차수빈",
    "owner": "Cha_Subin_@X",
    "image": "assets/images/characters/model-cha-subin.webp",
    "prompt": "adult male,White hair, black-gray eyes, Korean-style hairstyle, messy soft hair, curtain bangs, parted bangs, see-through bangs, wispy bangs, forehead visible, hair between eyes, closed mouth, predatory gaze, condescending look, contemptuous gaze, toned muscles, masculine appearance, exactly two small dark moles in total, one small dark mole on the ear on the viewer's left, one small dark mole on the side of the neck on the viewer's right, no moles anywhere else\n\n기본정장\nmale style,Blouse, black suit jacket, black tie, formal office wear, neat and professional attire",
    "sheets": [
      [
        "상반신 레퍼런스 시트",
        "assets/images/characters/model-cha-subin-sheet-face.webp"
      ],
      [
        "전신 레퍼런스 시트",
        "assets/images/characters/model-cha-subin-sheet-full.webp"
      ]
    ]
  },
  {
    "id": "yeon-hwi",
    "name": "연휘",
    "owner": "kyy_pup@X",
    "image": "assets/images/characters/model-yeon-hwi.webp",
    "prompt": "boy, solo, male focus, 1.5::adult male, slender masculine body, natural body proportions::, 1.7::short hair, straight hair, center-parted hair, parted bangs::, 1.6::cheek-length sidelocks, blunt-cut sidelocks, face-framing hair::, 1.5::short back hair, tapered nape, exposed ears, exposed neck::, 1.3::sleek hair, natural hair volume, fine loose strands between eyes::, 1.8::pitch-black hair, void-black hair, light-absorbing hair::, 1.3::thin luminous amber outlines along hair strands, subtle gravitational lensing along hair edges::, 1.6::pitch-black irises, glowing amber ring around pupil, eclipse-like eyes::, 1.2::tiny stars embedded within black hair, cosmic void texture::, 1.1::subtle dark violet hair tips::, pale skin, 1.3::expressionless, enigmatic gaze, handsome face, refined masculine features::, otherworldly beauty,"
  },
  {
    "id": "yeon-hwi-ts",
    "name": "연휘(TS Ver)",
    "owner": "kyy_pup@X",
    "image": "assets/images/characters/model-yeon-hwi-ts.webp",
    "prompt": "girl, solo, 1.6::adult woman, slender body, natural body proportions::, 1.8::blunt bob, blunt bangs, chin-length hair, perfectly straight hair, sharp even hair ends::, 1.5::sleek hair, symmetrical haircut, neat bangs::, 1.8::pitch-black hair, void-black hair, light-absorbing hair::, 1.3::thin luminous amber outlines along hair strands, subtle gravitational lensing along hair edges::, 1.6::pitch-black irises, glowing amber ring around pupil, eclipse-like eyes::, 1.2::tiny stars embedded within black hair, cosmic void texture::, 1.1::subtle dark violet hair tips::, pale skin, 1.3::expressionless, enigmatic gaze, delicate facial features::, otherworldly beauty,"
  },
  {
    "id": "atoka-derin",
    "name": "아토카 데린",
    "owner": "Atoka_derin@X",
    "image": "assets/images/characters/model-atoka-derin.webp",
    "portraitCrop": true,
    "prompt": "(외형)\n\nLong white hair tied in a low ponytail, blue eyes, languid eyes.1boy\n\n옷\n\ndark navy blue futuristic science researcher uniform, elegant high-neck fitted uniform jacket, tailored silhouette, long sleeves, structured shoulders, asymmetrical short cape draped over one shoulder, short flowing half-cape, silver-edged cape hem, fitted waist, elegant dark navy trousers, sleek black boots, refined futuristic academic aesthetic\n\n장식\n\nintricate silver geometric embroidery, quantum physics inspired patterns, delicate atomic orbital symbols, tiny silver star ornaments, cobalt blue crystal decorations, metallic silver buttons, elegant silver chains, small pointed star brooch, constellation embroidery, glowing blue gemstone accents, intricate mathematical symbols, subtle holographic details, delicate celestial motifs",
    "sheets": [
      [
        "외형 및 의상 레퍼런스 시트",
        "assets/images/characters/model-atoka-derin-sheet.webp"
      ]
    ]
  },
  {
    "id": "phoebe",
    "name": "피비",
    "owner": "SC_02_025@X",
    "image": "assets/images/characters/model-phoebe.png",
    "prompt": "1girl, solo, adult woman, androgynous beauty, tall, long legs, slender build, pale porcelain skin, sharp delicate jawline, soft muted rose lips,\n(one short perfectly straight smooth black horn on right side of forehead, like a small sharp cone, horn length one third of her head height, tip level with the top of her head:1.6), (exactly two thin silver bands near the base of the horn:1.4),\n(one tiny broken black horn stump on left forehead, snapped off near the base, flat top, barely rising above her bangs:1.5),\n(small patches of iridescent pastel blue and pink scales below broken horn and beside outer corner of left eye:1.2),\n(vivid rose pink eyes:1.4), (solid black four-pointed star-shaped pupils:1.5), long eyelashes, winged eyeliner, straight dark eyebrows,\n(chin-length straight dark navy-indigo bob:1.4), blunt wispy bangs, hair tucked behind left ear,\n(three small silver ring piercings on outer ear rim, one long straight silver bar earring on earlobe:1.3)\n\nblack single-button tailored suit jacket, white collared dress shirt, black necktie, silver tie clip, black tailored trousers, black leather dress shoes, black fingerless gloves, black nail polish,\n(long black coat draped over shoulders like a cape, wide open to show lining:1.4), (deep magenta plum satin lining with crisp metallic silver floral damask pattern:1.5)"
  },
  {
    "id": "dongbaek",
    "name": "동백",
    "owner": "_dayyyy__@X",
    "image": "assets/images/characters/model-dongbaek.webp",
    "prompt": "1 beautiful woman, solo, exquisite feminine beauty, flawless porcelain-white translucent skin, small delicate face with a slim V-shaped jawline, petite refined nose with a high elegant bridge, soft natural lips, large deep almond-shaped eyes with slightly elongated outer corners, deep black irises, long delicate eyelashes, clear and captivating gaze, pure, graceful, elegant and mysterious aura. Extremely long, straight pastel pink hair flowing gracefully below the waist, soft pale pink hue, subtle silky shine, delicate fine strands, naturally flowing and gently floating hair, light and airy see-through bangs softly covering the forehead, long face-framing side locks gently framing both sides of the face. Exquisite and delicate facial features, slender feminine facial proportions, harmonious facial symmetry, soft natural facial shading, beautifully detailed almond-shaped eyes, intricately rendered eyelashes, highly detailed individual hair strands, soft and refined facial contours, ethereal feminine elegance, delicate and dreamy beauty."
  },
  {
    "id": "byeoldal",
    "name": "별달",
    "owner": "starmoon425@X",
    "image": "assets/images/characters/model-byeoldal.webp",
    "prompt": "1girl, silver-white hair with soft, voluminous waves, slightly tousled and naturally curved ends, long layered bangs framing the face, large round bright yellow-green eyes with a clear and gentle gaze, fair skin, a small rounded face, soft and delicate facial features, a subtle warm smile, faint rosy cheeks, a gentle, innocent, cheerful, and cozy atmosphere, overall cute and soft appearance, a delicate star and crescent moon hair accessory on the right side.\n\n[정장 의상]\nwhite collared blouse, black necktie, clean and neat black short blazer with subtle buckles, black single-layer flared mini skirt with soft gathers, mid-thigh length, not tight, black belt with delicate chain, crescent moon and star charms, white ankle socks, black formal loafers"
  },
  {
    "id": "ibi",
    "name": "이비",
    "owner": "snow_evy@X",
    "image": "assets/images/characters/model-ibi.webp",
    "prompt": "masterpiece, best quality, ultra-detailed, high-end semi-realistic anime illustration, sophisticated character portrait, beautiful facial rendering, 1girl, solo, adult woman, vertical 9:16 composition,\n\n[Appearance]\n\n2.5::extremely long jet-black hair, waist-length hair, voluminous soft wavy hair, layered hairstyle, wispy full bangs, silky glossy black hair, delicate face-framing strands::,\n\n2::pale lavender-gray eyes, refined cat-like eyes, slightly half-lidded eyes, luminous jewel-like irises, long thick black eyelashes, delicate lower eyelashes, dark eyebrows::,\n\n2::porcelain-white skin, flawless fair complexion, luminous glossy skin, soft translucent skin shading::,\n\ndelicate feminine facial features, softly defined jawline, small elegant nose, glossy rose-pink lips, subtle rosy blush, slender feminine waist, graceful collarbones, naturally feminine body proportions,\n\n[Outfit & Accessories]\n\n2::luxurious black military dress uniform jacket, intricate silver embroidery, silver braided aiguillettes, silver shoulder epaulettes, metallic silver buttons, silver military insignia, elegant silver piping::,\n\nunbuttoned military jacket, asymmetrically draped jacket, one exposed shoulder, relaxed off-shoulder styling,\n\n1.8::white fitted spaghetti-strap crop top, smooth slightly glossy fabric, subtle natural fabric folds, slightly exposed midriff::,\n\n[Pose & Expression]\n\nfront-facing composition, looking directly at viewer, waist-up portrait, slightly tilted head, relaxed shoulders, calm and alluring expression, soft half-lidded gaze, slightly parted lips, effortless elegance,\n\n[Background & Lighting]\n\nmuted olive-green military interior, simple industrial wall panels, warm directional sunlight, diagonal sunlight across the background, natural cast shadows, cinematic lighting, delicate facial highlights, glossy hair reflections, soft ambient shadows,\n\n[Art Style]\n\n2::high-end semi-realistic anime art, refined digital painting, delicate anime facial anatomy, exceptionally detailed eyes, realistic hair rendering, smooth gradient shading, luminous skin highlights, sophisticated color palette::,\n\nluxurious editorial portrait, sharp facial details, dimensional lighting, polished illustration, elegant and mysterious atmosphere, ultra-high resolution"
  },
  {
    "id": "onda",
    "name": "온다",
    "owner": "rainy_day011@X",
    "image": "assets/images/characters/model-onda.webp",
    "prompt": "1girl, solo, (adult woman:1.2), androgynous, very long black hair, loose wet-looking hair strands, messy hair falling over shoulders, hair between eyes, forehead showing, dark blue eyes, half-lidded eyes, sharp eyes, thick eyelashes, brown eyeshadow, pale skin, thin eyebrows, (feminine face:1.1), slim jawline, (healthy female body:1.1), soft body lines, graceful, slender fingers.\n\n[표정]\nclosed mouth, (faint smile:1.1), calm polite expression"
  },
  {
    "id": "lee-gangdol",
    "name": "이강돌",
    "owner": "gangdol_lee@X",
    "image": "assets/images/characters/model-lee-gangdol.webp",
    "prompt": "1man, 194cm, 20-year-old Korean boy,late 20s, athletic muscular build, (broad shoulders:1.2), thick neck, mature handsome masculine face, (strong defined jawline:1.2), angular jaw, straight thick eyebrows, high nose bridge, very short curly hair, up bangs, platinum blonde hair, (two tiny cute horns:1.4), (short stubby rounded white horns:1.3), small nubs peeking through hair, (heterochromia:1.3), (green left eye, blue right eye:1.2), (detailed eyes:1.2), natural lips, bright smile, one tiny mole under lower lip, even skin tone, relaxed-fit trousers, high contrast, masterpiece, best quality, absurdres, depth of field"
  },
  {
    "id": "shinwol",
    "name": "신월",
    "owner": "dawn_new_mo0n@X",
    "image": "assets/images/characters/model-shinwol.webp",
    "prompt": "masterpiece, best quality, polished modern anime illustration, breathtakingly beautiful woman, captivating beauty, aristocratic refined facial features, arrogant and haughty expression, faintly raised lips, sharp upturned eyes, pale silver-gray eyes, piercing disdainful gaze, long voluminous wavy deep navy-blue hair with striking golden-yellow highlights and streaks, wearing a tailored black formal business suit, crisp white dress shirt, single silver crescent moon drop earring on her right ear, clearly visible earring, exquisite rendering, intricate hair strands"
  },
  {
    "id": "shasha",
    "name": "사샤",
    "owner": "SC_04_040@X",
    "image": "assets/images/characters/model-shasha.webp",
    "prompt": "adult, male wild cat beastfolk, solo. His only ears are two very tall, wide, rounded animal ears on top of his head, tawny in front, with black backs marked by a single white patch. A long tawny tail with black spots and rings. blonde short hair, Choppy hair, curtained hair, pale gray droopy eyes, no human ears",
    "sheets": [
      [
        "전신 턴어라운드",
        "assets/images/characters/model-shasha-sheet.png"
      ]
    ]
  },
  {
    "id": "euak",
    "name": "으악",
    "owner": "SC_01_059@X",
    "image": "assets/images/characters/model-euak.webp",
    "prompt": "soft red hair, forehead horn, one horn, soft red horn, solid black eyes, (solid black sclera:1.5), (completely black eyes:1.5), tsurime, wild untamed hair, short hair, (black mouth:1.5), (no teeth:1.5), wide smile, open mouth,\n\nblack asymmetrical tailored blazer, sharp wide lapels, long uneven blazer hem, slightly oversized black suit jacket, The button is undone white dress shirt, A disheveled black tie, unbuttoned collar, high-waisted black dress trousers, asymmetrical layered side panels, silver buckle details, small crimson brooch, subtle red accents, elegant rebellious uniform, stylish disheveled formalwear, slim silhouette, black leather dress shoes"
  },
  {
    "id": "seorin",
    "name": "서린",
    "owner": "_x_s_kixx_in@X",
    "image": "assets/images/characters/model-seorin.webp",
    "prompt": "성숙한 여성, 갸름하고 부드러운 얼굴형, 살짝 뾰족한 턱, 다크 그레이 어깨까지 닿는 단발, 풍성한 웨이브 펌, 자연스럽게 헝클어진 머리, 눈가를 덮는 긴 앞머리, 얼굴을 감싸는 웨이브, 여러 방향으로 말린 머리, 길고 살짝 올라간 눈매, 채도 낮은 연보라색 나른하게 반쯤 감긴 눈, 길고 섬세한 속눈썹, 자연스럽고 완만한 눈썹, 작고 섬세한 코, 자연스러운 분홍빛 입술, 밝고 매끄러운 피부, 뺨과 코 주변의 은은한 홍조, 작고 심플한 은색 귀걸이, 나른하고 차분한 분위기, 세련되고 중성적인 이미지, 168cm의 키, 풍만하고 둥근 가슴, 도드라진 쇄골, 여성스러운 늘씬한 몸매"
  },
  {
    "id": "seoyeon",
    "name": "서연",
    "owner": "MMN_0302@X",
    "image": "assets/images/characters/model-seoyeon.webp",
    "prompt": "oversized black double-breasted coat, wide lapels, relaxed dropped shoulders, loose sleeves, mid-thigh length coat, worn open, naturally flowing coat, crisp white collared button-up shirt, black necktie, black pleated skirt, knee-length skirt, plain white knee-high socks, black polished leather loafers, slightly chunky soles, elegant neat corporate uniform, relaxed oversized silhouette, full-body view, all clothing details clearly visible\n\n1girl, solo, cute woman, waist-length straight black hair, middle part, curtained hair, forehead, large round gentle eyes, deep black eyes, soft droopy eyes, puppy-like eyes, innocent and sweet appearance, adorable facial features, small button nose, cute and charming appearance, petite height, small stature, semi-realistic anime art, delicate thin lineart, soft painterly rendering, muted low-saturation colors, realistic facial anatomy"
  },
  {
    "id": "ireum",
    "name": "이름",
    "owner": "N_ame_444@X",
    "image": "assets/images/characters/model-ireum.webp",
    "prompt": "1boy, handsome adult man, black hair, black eyes, half-up hairstyle, loose bangs, tired eyes, droopy eyelids, 1.5::round glasses::, (1.5::beauty mark below lower lip), semi-realistic anime art, delicate thin lineart, soft painterly rendering, muted low-saturation colors, realistic facial anatomy, broad shoulders, lean physique, lean muscle definition, narrow waist, Submissive,\n\n[의상]\nblack suit jacket, white long-sleeved collared dress shirt, black necktie, black long dress trousers, black formal shoes"
  },
  {
    "id": "mijeong",
    "name": "미정",
    "owner": "SC_04_040@X",
    "image": "assets/images/characters/model-mijeong.webp",
    "prompt": "1.9::masterpiece, best quality, highly detailed anime illustration, elegant mature anime art style, sophisticated character design, refined lineart, beautiful cel shading::,\n\n1.9::one main character, consistent character design, identical character appearance, adult character proportions, approximately 7.5 to 8 heads tall, naturally proportioned head size, tall and slender body, elongated limbs, long legs, well-defined body silhouette, anatomically balanced proportions::,\n\n2::1boy, 성인 남성::,\n\n1.8::풍성한 은백색 머리카락, 차가운 백금빛의 흰 머리, 층이 풍부한 레이어드 헤어, 머리 위쪽의 자연스러운 볼륨, 양옆으로 부드럽게 뻗치는 옆머리, 이마와 눈썹을 부분적으로 덮는 불규칙한 앞머리, 목과 어깨까지 내려오는 긴 뒷머리::,\n\n1.7::크고 둥근 회청색 눈동자, 선명한 청록색과 주황색의 눈동자 포인트, 섬세한 속눈썹, 차분하고 살짝 무표정한 눈매::,\n\n1.8::얼굴 왼쪽에 그려진 선명한 붉은색 문양, 이마 왼쪽에서 시작해 눈썹 위쪽을 세로로 가로지르는 짧은 붉은 점선, 왼쪽 눈 아래쪽에서 볼 중앙 방향으로 이어지는 붉은색 가로 점선, 볼 중앙 부근에 위치한 짧은 붉은 세로 점선, 얼굴 위에 직접 그려진 독특한 붉은색 점선 문양, 가늘고 선명한 붉은색 선, 문양의 위치와 방향 및 형태 고정::,\n\n1.9::머리 위에 솟아 있는 한 쌍의 검은색 뾰족한 악마형 뿔, 길고 매끄럽게 위쪽으로 휘어진 뿔, 뿔 끝부분에 은은하게 반짝이는 무지개빛 광택, 뿔의 고정된 위치와 형태 유지::,\n\n1.9::몸 뒤쪽에서 이어지는 하나의 길고 유연한 문어 촉수 꼬리, 전체적으로 짙은 차콜 블랙과 검은색, 촉수 안쪽은 선명한 청록색, 촉수 안쪽을 따라 규칙적으로 배열된 둥근 빨판, 빨판의 은색 테두리와 청록색 중심부, 끝부분이 안쪽으로 둥글게 말리는 형태, 매끄럽고 광택이 있는 촉수 표면::,\n\n1.9::캐릭터의 오른쪽 옆에 항상 함께 등장하는 작은 미니 해양 생물 캐릭터, 본체와 구별되는 독립적인 작은 마스코트, 둥글고 커다란 아이보리색 구형 머리, 작은 청록색 눈, 머리 아래에 달린 작고 짧은 청록색 문어 형태의 몸체, 짧은 촉수 형태의 팔다리, 귀엽고 단순한 실루엣, 본체와 별개의 캐릭터로 유지::,\n\n1.7::메인 캐릭터는 성숙하고 우아한 애니메이션 비율, 현실적인 성인 체형 구조, 길고 가느다란 다리, 길게 뻗은 팔, 자연스럽게 균형 잡힌 머리와 신체 비율, 세련된 애니메이션 캐릭터 일러스트 스타일::,\n\n1.6::작은 해양 마스코트만 귀여운 치비 비율, 커다랗고 둥근 머리, 아주 작은 몸체, 짧고 작은 촉수 형태의 팔다리, 메인 캐릭터와 명확하게 구분되는 독립적인 외형::,\n\n1.8::일관된 딥 에메랄드 그린, 다크 틸, 차콜 블랙, 아이보리 및 앤티크 골드 색상 팔레트, 조화로운 색상 배색::,\n\n1.9::luxurious black tailored jacket, deep charcoal black color, elegantly fitted waistline, precise tailoring, asymmetrical diagonal front closure, overlapping diagonal double-breasted front panels, a few understated antique silver ornamental frog buttons, smooth premium formal suiting fabric with a subtle sheen::,\n\n1.6::one small antique silver brooch on the left chest, a single delicate silver chain attached to one side of the waist, one short silver tassel, minimal and refined metallic embellishments::,\n\n1.8::sharp tailored lapels, long-sleeved black jacket, subtle ivory white shirt cuffs peeking out from the sleeves, crisp white formal dress shirt, neatly knotted black necktie::,\n\n1.9::dark black tailored trousers, slim straight-leg silhouette, long clean trouser lines, sharply pressed center creases, polished black leather lace-up dress shoes with a subtle sheen::,\n\n1.7::minimalist luxury black formalwear, restrained antique silver accents, elegant sophisticated asymmetrical tailoring::"
  },
  {
    "id": "uowang",
    "name": "우오왕",
    "owner": "SC_04_026@X",
    "image": "assets/images/characters/model-uowang.png",
    "prompt": "[CHARACTER] A handsome 25-year-old man, 182cm tall, with a slender, elongated physique. Clear, fair skin and a soft facial appearance. Slightly drooping eyes with deep dark gray irises. Dark black hair with a deep teal gradient at the ends. Medium-length hair slightly covering the nape. A natural side-parted hairstyle, with one side of the front hair casually swept back."
  },
  {
    "id": "crt",
    "name": "CRT",
    "owner": "SC_03_005@X",
    "image": "assets/images/characters/model-crt.webp",
    "prompt": "solo, 1man, adult male humanoid, 220cm tall,\n[Head]\n(object head:1.6),\n(proportionate CRT monitor head:1.4),\n(CRT monitor replacing entire human head:1.6),\n(featureless curved black glass screen:1.5),\nvintage silver-gray metallic casing,\npurple digital glitches, lavender static, scanlines,\nscratches, small cracks, ventilation slits,\ncontrol buttons, purple power button, barcode sticker,\nno human facial features, no hair, no human ears,\n[Body]\n(natural human neck:1.5),\nfair skin, prominent Adam's apple, thick neck,\nbroad shoulders, muscular V-shaped physique,\nthick muscular torso,\n(extremely large pectoral muscles:1.7),\n(full rounded masculine pectorals:1.6),\n(forward-projecting muscular chest:1.5),\nwide ribcage, defined pectoral separation,\n[Clothing]\n(naturally draped clothing:1.4),\n(non-clinging fabric:1.4),\ntailored black suit jacket, white dress shirt, black necktie,\n[Style]\nKorean webtoon manhwa style,\nsemi-realistic illustration, sharp lineart,\nhighly detailed, masterpiece, best quality"
  },
  {
    "id": "moon-heeun",
    "name": "문희운",
    "owner": "inging_gye@X",
    "image": "assets/images/characters/model-moon-heeun.webp",
    "prompt": "[Character]\n1girl, solo, 23-year-old Korean woman, 172cm tall, slender feminine figure, C-cup breasts, slim waist, long legs, pale skin, cat-like face, almond-shaped eyes, slightly upturned eyes, vivid crimson red eyes, long eyelashes, straight nose, defined jawline, elegant lips, cool expression, (bob cut:1.4), straight hair, blunt bangs, (black hair:1.3), (white inner hair:1.2),\n\n[Accessories]\n(a single silver couple ring with a small lavender heart gem, worn only on her left ring finger:1.3), no additional rings,\n\n[Outfit]\n(oversized black men's-style suit jacket:1.5), relaxed boxy silhouette, slightly dropped shoulders, long loose sleeves, classic notched lapels, single-breasted design, unbuttoned jacket, matte black suiting fabric, (oversized white long-sleeve button-up dress shirt:1.5), classic pointed collar, loosely fitted shirt, (untucked white shirt:1.5), shirt hem hanging naturally over the trousers, subtle natural fabric wrinkles, (classic solid black necktie:1.5), long straight necktie, slightly relaxed tie knot, (low-rise black wide-leg tailored trousers:1.4), loose baggy silhouette, relaxed straight wide legs, slightly pooled trouser hems, (chunky black leather derby shoes:1.4), thick black lug soles, rounded square toes"
  },
  {
    "id": "uren",
    "name": "우렌",
    "owner": "OOO_ren0@X",
    "image": "assets/images/characters/model-uren.webp",
    "prompt": "auburn hair, very long hair, waist-length hair, fully loose hair, completely untied hair, long flowing wavy hair, soft natural waves, loose cascading curls, voluminous flowing hair, hair falling freely over both shoulders, hair cascading down the back, naturally flowing hair strands, middle-parted hair, curtain bangs, long face-framing bangs, loose forehead strands, hair ribbon as decoration."
  },
  {
    "id": "cell",
    "name": "셀",
    "owner": "izdfa8@X",
    "image": "assets/images/characters/model-cell.webp",
    "prompt": "1boy, mature male, adult man, sharp masculine facial features, defined jawline, black hair, deep side part, voluminous asymmetrical bangs swept to one side, long bangs partially covering one eye, stray hairs framing the face, messy layered hair, single side braid, one thick braid, braid draped over left shoulder, braid down to waist, vivid pink eyes, narrowed eyes, half-closed eyes, slightly upturned eyes, relaxed smirk, one-sided smirk, sly smile, mature demeanor, composed and aloof aura, calm effortless charisma, sophisticated adult charm\n\n[옷]\ntailored black suit, structured black two-button blazer with notched lapels, crisp white dress shirt, slim black silk necktie, matching black tailored trousers, black leather belt with silver buckle, polished black leather dress shoes"
  },
  {
    "id": "illi",
    "name": "일리",
    "owner": "SC_03_003@X",
    "image": "assets/images/characters/model-illi.webp",
    "prompt": "1girl, solo, 성인 여성, (매우 창백한 우유빛 파스텔 하늘색 머리:1.4), 길고 풍성한 웨이브 머리, 가르마, 앞머리 없음, 회색 아몬드형 눈, 긴 속눈썹, 흰 피부, 홍조 띤 볼, 섬세한 타원형 얼굴, 작은 코, 윤기 나는 빨간 입술, 슬렌더한 체형"
  },
  {
    "id": "mukrin",
    "name": "묵린",
    "owner": "dbgus0716@X",
    "image": "assets/images/characters/model-mukrin.webp",
    "prompt": "1man, solo, adult male, late twenties to early thirties, tall, handsome mature man, masculine elegance, refined appearance, naturally fair healthy skin, defined masculine facial structure, sharp jawline, straight prominent nose bridge, 1.2::long narrow eyes, sharply defined eyes, slightly upturned outer corners::, 1.3::deep amber golden irises, calm penetrating gaze, naturally round human pupils::, nonchalant expression, composed aloof demeanor, quiet confidence, 1.3::deep ink-black hair, waist-length long hair, silky straight hair, glossy smooth texture, high ponytail, long flowing ponytail, simple black hair tie::, neatly arranged crown, soft natural bangs slightly covering eyebrows, long face-framing strands on both sides, 1.2::broad shoulders, large skeletal frame, tall athletic physique, moderately defined muscles, naturally muscular male model build::, large hands, long slender fingers, prominent knuckles, subtle visible veins, elegant masculine hands, realistic anatomy, natural proportions, intricate facial details"
  },
  {
    "id": "ato",
    "name": "아토",
    "owner": "Atoka_Lie@X",
    "image": "assets/images/characters/model-ato.webp",
    "prompt": "1boy, exceptionally beautiful young man, delicate and fragile-looking masculine appearance, ethereal beauty, soft and gentle facial features, pale porcelain skin, slender physique, delicate body frame, narrow shoulders, elegant slender neck, light pale platinum blonde hair, extremely long silky platinum blonde hair reaching below the waist, soft flowing hair, naturally loose layered hairstyle, loosely tied low ponytail at the nape of the neck, low-tied long hair, long delicate side locks cascading over his shoulders, wispy face-framing strands, soft airy bangs, pale sky-blue eyes, clear translucent light blue iris, gentle drooping eyes, delicate eyelashes, one eye completely covered with clean white medical bandages, neatly wrapped bandage covering one eye, slightly messy loose hair strands, faintly melancholic expression, fragile and innocent appearance, quiet mysterious aura, graceful and elegant atmosphere"
  },
  {
    "id": "debi",
    "name": "데비",
    "owner": "Dev_H666@X",
    "image": "assets/images/characters/model-debi.webp",
    "prompt": "solo, male, slender body, 1.5::curled black goat horns::,\nred eyes, narrow eyes, 1.5::glasses::, messy bangs covering eyebrows, 1.5::floor-length black hair::, sharp pointed teeth, multiple ear piercings, 1.5::human ears::,\ndemon tail, 1.5::disheveled oversized black suit::, loose-fitting black suit jacket, loosely worn black necktie, white chunky ugly sneakers,"
  },
  {
    "id": "bulu",
    "name": "부루",
    "owner": "bulu_ovo@X",
    "image": "assets/images/characters/model-bulu.png",
    "prompt": "[외형]\n1boy, male, slender, silver beige hair, electric periwinkle inner hair, long hair, high half-up ponytail, voluminous fluffy hair, thick layered bangs, softly parted fluffy fringe, long wispy bangs partially covering eyebrows, irregular flowing front strands, heavily layered side hair, multiple feathered side layers, voluminous face-framing layers, cheek-length short side layers, long flowing side locks, wispy strands framing both cheeks, long flowing ponytail, visible electric periwinkle inner hair, pale icy blue eyes, vertical slit pupils, relaxed almond-shaped eyes, calm indifferent gaze, subtle ennui, pair of symmetrical black dragon horns growing from both sides of the crown, thick horn bases, upward-curving horns, slightly inward-curved tips, smooth solid horns, sharp tapered tips, (black scale tattoo on neck:1.5), (intricate overlapping reptilian scales:1.4), (individual curved scale-shaped ink patterns:1.4), (dense black scale-pattern tattoo:1.5), (detailed black ink linework:1.3), (dark scale-shaped shading:1.3),\n\n[복장] \nwhite dress shirt, 1.5::black necktie::, loosened necktie, black leather trench coat, black leather gloves, single black leather strap across the chest, one horizontal chest strap, single silver metal buckle,\n\n[꼬리] \nlong black dragon tail, thick muscular tail, black reptilian scales, pointed tail tip"
  },
  {
    "id": "ganam",
    "name": "가남",
    "owner": "SC_05_008",
    "image": "assets/images/characters/model-ganam.png",
    "prompt": "(1boy:1.3), (solo:1.3), (adult man:1.3), late 20s, male focus,\n(breathtakingly handsome:1.5), (korean webtoon male lead, manhwa style:1.4), (slim sharp jawline:1.4), high straight nose, (sharp upturned narrow eyes:1.3), long eyelashes, dark eyes, flawless pale skin,\n(red mohawk:1.6), (tall spiked bright red hair strip along center of head:1.5), (shaved sides:1.5),\n(black sunglasses lowered on nose, eyes visible above sunglasses:1.4),\n(perverted grin:1.6), (lecherous smug expression:1.5), (wide crooked smile, teeth showing:1.4), (heavy blush across cheeks and nose:1.4), (leering gaze:1.4), one eyebrow raised, sweat drop, comedic,\nbroad shoulders, long neck, prominent adam's apple, fit muscular build"
  }
];
// SC-002 윤지현 및 시로는 보류. 기존 원문 레퍼런스 데이터 수정 없음.
// Legacy records awaiting remake; remove an ID when its replacement is approved.
const pendingRemakes=new Set(["neo-noir-portrait","morning-portrait"]);
const references = JOURNAL_RECORDS.filter(r=>r.category==="illustration").slice().sort((a,b)=>Number(b.number.match(/\d+/)?.[0])-Number(a.number.match(/\d+/)?.[0]));
// 새 REF/SEF 번호는 리메이크 이후 확정. 기존 웹사이트 번호 및 프롬프트 원문 보존.
const groups = new Map();
CONTENT.gifts.forEach((g,i)=>{const key=g.date+"|"+g.creator.toLowerCase();if(!groups.has(key))groups.set(key,{creator:g.creator,date:g.date,images:[],order:i});const group=groups.get(key);group.images.push(g);group.order=i;});
const gifts=[...groups.values()].sort((a,b)=>b.date.localeCompare(a.date)||b.order-a.order);
const notices=[
  {
    "title": "AI 사용 안내",
    "text": "■ 캐릭터 및 일러스트 프롬프트는 ChatGPT를 통해 선작업한 후 PixAI용으로 변환합니다.\n\n■ 프롬프트의 구성 및 구조에 따라 PixAI용 버전이 생략될 수 있습니다.\n\n■ 그 외의 모든 작업은 ChatGPT를 통해 진행됩니다."
  },
  {
    "title": "트위터 교류 안내",
    "text": "■ AI 플랫폼 채팅 관련 제작, 소비, 로그 공유 | 일상 | 프롬프트 제작 | 짤 제작 등\n\n■ 이별은 블락 + 뮤트 부탁드립니다.\n\n■ 플랫폼 투고관련 안내계정: sigure_archive@X"
  },
  {
    "title": "공개 프롬프트 이용 안내",
    "text": "■ 공개 프롬프트는 비상업적 용도에 한해 이용 및 수정이 가능합니다.\n\n■ 공개 프롬프트에서 영감을 얻어 창작하거나 변형하는 것은 자유롭게 가능합니다.\n\n■ 출처 표기는 자유입니다.\n\n■ 유상 재배포 및 판매는 금지합니다.\n\n■ 유사한 프롬프트 및 결과물이 있을 수 있습니다."
  },
  {
    "title": "기타 안내",
    "text": "■ 모든 작업은 0세 실세님께서 잠들 때 진행이라 다소 느립니다.\n\n■ 성별은 슈뢰딩거의 고양이입니다. 추측하지 말아주세요."
  }
];
let toastTimer;
const toast=message=>{const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2000);};
function legacyCopy(text){
 let ta;
 try{
   if(typeof document.execCommand!=="function")return false;
   ta=node("textarea");ta.value=text;ta.readOnly=true;
   ta.style.cssText="position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;font-size:16px;pointer-events:none";
   ($("#detail").open?$("#detail"):document.body).append(ta);
   ta.focus({preventScroll:true});ta.select();ta.setSelectionRange(0,text.length);
   return Boolean(document.execCommand("copy"));
 }catch{return false;}finally{ta?.remove();}
}
async function copyText(text,quiet=false){
 if(!text){toast("복사할 프롬프트가 없습니다.");return false;}
 // Try synchronously while the tap still grants clipboard access (iOS/WebViews).
 let copied=legacyCopy(text);
 if(!copied){
   let timer;
   try{if(navigator.clipboard&&window.isSecureContext){
     copied=await Promise.race([navigator.clipboard.writeText(text).then(()=>true),new Promise(resolve=>{timer=setTimeout(()=>resolve(false),1400);})]);
   }}catch{}finally{clearTimeout(timer);}
 }
 if(copied){if(!quiet)toast("프롬프트를 복사했어요.");return true;}
 if(!quiet)toast("복사할 수 없습니다. 프롬프트를 열어 직접 복사해 주세요.");
 return false;
}
const copyTimers=new Map();
async function copyQuick(id,recordId,event){
 const button=$("#"+id),label=$("#"+id+"-label"),details=$("#"+id+"-details"),manual=$("#"+id+"-manual"),name=characters.find(c=>c.id===recordId)?.name||"프롬프트 복사하기";
 event?.preventDefault?.();
 if(details.open){details.open=false;label.textContent=name;return;}
 if(button.dataset.pending==="true")return;
 button.dataset.pending="true";
 if(event&&event.detail&&typeof button.getBoundingClientRect==="function"){const r=button.getBoundingClientRect();button.style.setProperty("--ripple-x",((event.clientX-r.left)/r.width*100)+"%");button.style.setProperty("--ripple-y",((event.clientY-r.top)/r.height*100)+"%");}else if(button.style.setProperty){button.style.setProperty("--ripple-x","50%");button.style.setProperty("--ripple-y","50%");}
 clearTimeout(copyTimers.get(id));button.dataset.copied="false";label.textContent="복사 중…";
 const text=allPrompt(find(recordId));
 try{
   if(!(await copyText(text,true))){
     manual.value=text;details.open=true;label.textContent=name;return;
   }
   button.dataset.copied="true";label.textContent="복사완료";
   copyTimers.set(id,setTimeout(()=>{button.dataset.copied="false";label.textContent=name;},2000));
 }finally{button.dataset.pending="false";}
}
function copyFeedbackButton(text,title,onFail){
 const label=node("span","",title),ripple=node("span","copy-ripple");
 label.setAttribute("aria-live","polite");ripple.setAttribute("aria-hidden","true");
 let timer;
 const button=action("",async()=>{
  if(button.dataset.pending==="true")return;
  clearTimeout(timer);button.dataset.pending="true";button.dataset.copied="false";label.textContent="복사 중…";
  try{
   if(await copyText(text,true)){
    button.dataset.copied="true";label.textContent="복사완료";
    timer=setTimeout(()=>{button.dataset.copied="false";label.textContent=title;},2000);
   }else{label.textContent=title;if(onFail)onFail();else toast("복사가 제한됩니다. 프롬프트를 직접 복사해 주세요.");}
  }finally{button.dataset.pending="false";}
 },"button copy-button detail-copy-button");
 append(button,ripple,label);return button;
}
function promptActions(record,parent){if(!record||record.promptPrivate||!record.blocks?.length)return;for(const block of record.blocks){const d=node("details","prompt-block");const sum=node("summary","",block.title);append(d,sum,block.note?node("p","note",block.note):null,node("pre","",block.text),copyFeedbackButton(block.text,block.title+" 복사"));parent.append(d);}}
const allPrompt=record=>record?.blocks?.map(b=>b.text).join("\n\n")||"";
// Shared chooser for Sehyeon's home shortcut and character profile.
function sehyeonPromptChoices(record,home=false){
 const row=node("div","reference-engine-buttons"),manual=node("div","manual-copy");
 manual.hidden=true;
 const ta=node("textarea");ta.readOnly=true;ta.rows=7;ta.setAttribute("aria-label","윤세현 프롬프트 직접 복사");
 append(manual,node("p","","자동 복사가 제한됩니다. 아래 프롬프트를 길게 눌러 전체 선택 후 복사해 주세요."),ta);
 for(const [engine,text] of [["PixAI",allPrompt(record)],["GPT",record?.gptPrompt]]){
  const title=home?"윤세현 · "+engine+" 버전":engine+" 버전 복사";
  if(!text)continue;
  const button=copyFeedbackButton(text,title,()=>{ta.value=text;ta.setAttribute("aria-label",title+" · 직접 복사");manual.hidden=false;});
  if(home)button.setAttribute("aria-label","윤세현 "+engine+" 버전 복사");
  row.append(button);
 }
 // Do not display a stale manual fallback after another version is copied.
 row.addEventListener("click",()=>{manual.hidden=true;});
 return append(node("div","sehyeon-prompt-choices"),row,manual);
}
function sehyeonPromptChooser(record){
 const details=node("details","persona-copy-option");
 const summary=node("summary","button copy-button","프롬프트 복사");
 summary.setAttribute("aria-label","윤세현 프롬프트 버전 선택");
 return append(details,summary,sehyeonPromptChoices(record));
}

const dialog=$("#detail"); let trigger;
function show(title,body){if(!dialog.open)trigger=document.activeElement;$("#detail-title").textContent=title;$("#detail-body").replaceChildren(body);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$("#detail-close").focus();}
$("#detail-close").onclick=()=>dialog.close();
dialog.addEventListener("close",()=>{trigger?.focus();});
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
const originalViewer=$("#original-viewer");
let originalTrigger;
function showOriginal(src,alt){
 $("#original-title").textContent="원본 보기";
 originalTrigger=document.activeElement;
 const img=image(src,alt,"original-image");img.loading="eager";
 $("#original-body").replaceChildren(img);
 originalViewer.showModal();originalViewer.scrollTop=0;$("#original-close").focus();
}
$("#original-close").onclick=()=>originalViewer.close();
originalViewer.addEventListener("close",()=>{
 const video=$("#original-body").querySelector("video");
 if(video){video.pause();video.removeAttribute("src");video.load();$("#original-body").replaceChildren();}
 originalTrigger?.focus();
});
originalViewer.addEventListener("click",e=>{if(e.target===originalViewer)originalViewer.close();});
function showOriginalVideo(item){
 $("#original-title").textContent="영상 재생";
 originalTrigger=document.activeElement;
 const video=node("video","original-image original-video");
 video.controls=true;video.playsInline=true;video.preload="none";video.poster=item.image;
 video.setAttribute("aria-label",item.alt);
 $("#original-body").replaceChildren(video);
 originalViewer.showModal();originalViewer.scrollTop=0;$("#original-close").focus();
 video.src=item.video;
 video.play().catch(()=>{/* Controls remain available if autoplay is blocked. */});
}
function giftVideoFigure(item){
 const figure=node("figure");
 function videoLink(text){const a=link(text,item.video);a.addEventListener("click",e=>{e.preventDefault();showOriginalVideo(item);});return a;}
 const cover=videoLink("");cover.append(image(item.image,item.alt));
 append(figure,cover,append(node("figcaption"),node("span","",item.alt),videoLink("크게 보기 · 영상 재생")));
 return figure;
}
function originalLink(text,src,alt){
 const a=link(text,src);a.addEventListener("click",e=>{e.preventDefault();showOriginal(src,alt);});return a;
}
function imageFigure(src,alt,caption){const f=node("figure");const img=image(src,alt);const a=originalLink("",src,alt);a.append(img);append(f,a,append(node("figcaption"),node("span","",caption||""),originalLink("원본 보기",src,alt)));return f;}
function showIdCard(c){
 const body=node("div","detail-content id-card-viewer"),img=image(c.idCard,c.name+" 신분증","id-card-image");
 img.loading="eager";
 append(body,action("‹ 프로필 돌아가기",()=>showProfile(c),"button secondary"),img);
 show(c.name+" · 신분증",body);
}
function showProfile(c){
 const body=node("div","detail-content"), top=node("div","profile-detail"), info=node("div"), dl=node("dl","profile-list");
 c.profile.forEach(([k,v])=>append(dl,node("dt","",k),node("dd","",v)));
 append(info,node("h3","",c.name+" · "+c.number),dl,c.caption?node("p","profile-text",c.caption):null);
 const a=node("div","actions");const rec=find(c.id);
 let manual;
 if(c.id==="sehyeon"&&rec?.gptPrompt){a.append(sehyeonPromptChooser(rec));}
 else if(rec?.blocks?.length){const text=allPrompt(rec);manual=node("div","manual-copy profile-manual-copy");manual.hidden=true;const ta=node("textarea");ta.value=text;ta.readOnly=true;ta.rows=7;ta.setAttribute("aria-label",c.name+" 프롬프트");append(manual,node("p","","자동 복사가 제한됩니다. 아래 프롬프트를 길게 눌러 전체 선택 후 복사해 주세요."),ta);a.append(copyFeedbackButton(text,"프롬프트 복사",()=>{manual.hidden=false;}));}
 if(c.id==="sehyeon"&&c.idCard)a.append(action("신분증 보기",()=>showIdCard(c),"button secondary"));
 info.append(a);append(top,image(c.image,c.name+" 대표 이미지"),info);append(body,top,manual);
 if(c.summary) append(body,node("h3","","소개글"),node("p","profile-text",c.summary));
 if(c.past){const history=node("details","prompt-block profile-history");append(history,node("summary","",c.pastLabel||"과거 기록"),node("p","profile-text",c.past));body.append(history);}
 if(c.sheets?.length){const sheets=node("div","model-sheet-links");sheets.append(action("외형 레퍼런스 시트 바로가기",()=>showModelSheets(c,()=>showProfile(c)),"button secondary model-sheet-button"));body.append(sheets);}
 show(c.name,body);
}
function referenceExamples(items){
 const area=node("div","reference-examples"),stage=node("div","detail-images reference-example-stage");
 let index=0,start=null;
 const status=node("p","model-sheet-status");status.setAttribute("aria-live","polite");
 function display(n){index=(n+items.length)%items.length;const i=items[index];stage.replaceChildren(imageFigure(i.src,i.alt,i.caption));status.textContent=(index+1)+" / "+items.length;}
 area.append(stage);
 if(items.length>1){
  append(area,append(node("div","model-sheet-controls"),action("‹ 이전",()=>display(index-1),"button secondary"),status,action("다음 ›",()=>display(index+1),"button secondary")));
  stage.addEventListener("touchstart",e=>{const t=e.touches?.[0];start=t?{x:t.clientX,y:t.clientY}:null;},{passive:true});
  stage.addEventListener("touchend",e=>{const t=e.changedTouches?.[0];if(start&&t){const dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.3)display(index+(dx<0?1:-1));}start=null;},{passive:true});
  stage.addEventListener("touchcancel",()=>{start=null;},{passive:true});
 }
 display(0);return area;
}
function engineVariants(r){
 const blocks=r.blocks||[],gpt=blocks.filter(b=>!/^PixAI/i.test(b.title)),pix=blocks.filter(b=>/^PixAI/i.test(b.title));
 const formats=[];
 if(gpt.length){
  let variants=gpt.map(b=>({title:b.title,text:b.text,note:b.note}));
  // Common text is required with exactly one camera-angle variant.
  if(r.id==="seated"&&gpt.length>1)variants=gpt.slice(1).map(b=>({title:b.title,text:gpt[0].text+"\n\n"+b.text,note:b.note}));
  formats.push({engine:"GPT",variants});
 }
 if(pix.length)formats.push({engine:"PixAI",variants:pix.map(b=>({title:b.title,text:b.text,note:b.note}))});
 return formats;
}
function referenceCopyPanel(r){
 const section=node("section","reference-section reference-copy-section"),row=node("div","reference-engine-buttons");
 append(section,node("h3","","프롬프트 복사하기"),row);
 const manual=node("div","manual-copy reference-manual");manual.hidden=true;
 const ta=node("textarea");ta.readOnly=true;ta.rows=8;ta.setAttribute("aria-label","직접 복사할 프롬프트");
 append(manual,node("p","","자동 복사가 제한됩니다. 아래 프롬프트를 길게 눌러 전체 선택 후 복사해 주세요."),ta);
 function copyVariant(v,title){return copyFeedbackButton(v.text,title,()=>{ta.value=v.text;manual.hidden=false;});}
 for(const fmt of engineVariants(r)){
  const name=fmt.engine+" 버전";
  if(fmt.variants.length===1){const v=fmt.variants[0];row.append(copyVariant(v,name));if(v.note)section.append(node("p","reference-engine-note",v.note));}
  else{
   const group=node("details","reference-engine-options"),summary=node("summary","button",name),choices=node("div","reference-variant-buttons");
   fmt.variants.forEach(v=>{const item=node("div","reference-variant");item.append(copyVariant(v,v.title));if(v.note)item.append(node("p","reference-engine-note",v.note));choices.append(item);});
   append(group,summary,choices);row.append(group);
  }
 }
 section.append(manual);
 return section;
}
function showReference(r){
 const body=node("div","detail-content");
 const date=r.created?node("p","reference-date","작성일 "+r.created):null;
 if(r.promptPrivate){
  const pics=node("div","detail-images");(r.images||[]).forEach(i=>pics.append(imageFigure(i.src,i.alt,i.caption)));
  append(body,pics,date,r.idea?node("p","profile-text",r.idea):null,node("p","profile-text",r.privateLabel||"프롬프트 비공개자료"));
 }else{
  append(body,date);
  if(pendingRemakes.has(r.id))body.append(node("p","remake-status","리메이크 예정"));
  const comment=node("section","reference-section reference-comment");
  append(comment,node("h3","","코멘트"),node("p","profile-text",r.idea||""),r.promptNote?node("p","reference-engine-note",r.promptNote):null);body.append(comment);
  const examples=(r.images||[]).filter(i=>!/프롬프트 이미지/.test(i.caption||""));
  if(examples.length){const section=node("section","reference-section");append(section,node("h3","","출력 예시 그림"),referenceExamples(examples));body.append(section);}
  body.append(referenceCopyPanel(r));
 }
 show(r.title,body);
}
function showGift(g){const body=node("div","detail-content");body.append(node("p","note","From. "+g.creator+" · "+g.date));const pics=node("div","detail-images");g.images.forEach(i=>pics.append(i.video?giftVideoFigure(i):imageFigure(i.image,i.alt,i.alt)));body.append(pics);show("받은 선물",body);}
function tile(src,alt,title,sub,fn){const b=action("",fn,"tile");append(b,image(src,alt),node("span","",title),sub?node("small","",sub):null);return b;}
function showModelSheets(m,back){
 const body=node("div","detail-content model-sheet-viewer"),stage=node("div","detail-images model-sheet-stage"),controls=node("div","model-sheet-controls"),status=node("p","model-sheet-status");
 status.setAttribute("aria-live","polite");let index=0,start=null;
 function display(n){index=(n+m.sheets.length)%m.sheets.length;const [title,src]=m.sheets[index];status.textContent=title+" · "+(index+1)+" / "+m.sheets.length;stage.replaceChildren(imageFigure(src,m.name+" "+title,title));}
 const prev=action("‹ 이전",()=>display(index-1),"button secondary"),next=action("다음 ›",()=>display(index+1),"button secondary");
 append(controls,prev,status,next);append(body,back?action("‹ 프로필 돌아가기",back,"button secondary"):null,stage,m.sheets.length>1?controls:null);
 stage.addEventListener("touchstart",e=>{const t=e.touches?.[0];start=t?{x:t.clientX,y:t.clientY}:null;},{passive:true});
 stage.addEventListener("touchend",e=>{const t=e.changedTouches?.[0];if(start&&t){const dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.3)display(index+(dx<0?1:-1));}start=null;},{passive:true});
 stage.addEventListener("touchcancel",()=>{start=null;},{passive:true});
 display(0);show(m.name+" · 레퍼런스 시트",body);
}
// Model ID-photo framing: preserve original assets, crop only the card preview.
const modelPhotoFrames={"debi":["210%","50%","0%"],"phoebe":["320.000%","49.902%","2%"],"dongbaek":["330.323%","50.391%","2%"],"byeoldal":["320.000%","49.805%","2%"],"ibi":["181.867%","49.413%","2%"],"onda":["194.857%","50.147%","2%"],"lee-gangdol":["257.101%","50.169%","2%"],"shinwol":["330.667%","49.899%","-4%"],"shasha":["262.564%","49.805%","2%"],"euak":["246.389%","49.718%","2%"],"seorin":["284.444%","49.805%","2%"],"seoyeon":["315.077%","49.805%","2%"],"ireum":["325.079%","49.609%","2%"],"mijeong":["315.077%","48.145%","2%"],"uren":["149.153%","51.477%","0%"]};
function renderModel(m){
 const card=node("article","glass character-card model-card");
 const photo=image(m.image,m.name+" 대표 이미지",m.portraitCrop?"model-portrait-crop":"");
 const frame=modelPhotoFrames[m.id];
 if(frame){
  const viewport=node("div","model-id-photo");
  viewport.style.setProperty("--photo-width",frame[0]);
  viewport.style.setProperty("--photo-center",frame[1]);
  viewport.style.setProperty("--photo-top",frame[2]);
  viewport.append(photo);card.append(viewport);
 }else{card.append(photo);}
 const txt=node("div","card-text"),details=node("details","persona-copy-option model-copy-option");
 const summary=node("summary","button copy-button"),ripple=node("span","copy-ripple"),label=node("span","","프롬프트 복사하기");
 ripple.setAttribute("aria-hidden","true");label.setAttribute("aria-live","polite");
 append(summary,ripple,label);
 const manual=node("div","manual-copy"),textarea=node("textarea");textarea.value=m.prompt;textarea.readOnly=true;textarea.rows=6;textarea.setAttribute("aria-label",m.name+" 프롬프트");
 append(manual,node("p","","자동 복사가 제한된 환경입니다. 아래 내용을 길게 눌러 전체 선택 후 복사해 주세요."),textarea);
 let timer;
 summary.addEventListener("click",async e=>{
  e?.preventDefault?.();
  if(details.open){details.open=false;return;}
  if(summary.dataset.pending==="true")return;
  clearTimeout(timer);summary.dataset.copied="false";summary.dataset.pending="true";label.textContent="복사 중…";
  try{
   if(await copyText(m.prompt,true)){summary.dataset.copied="true";label.textContent="복사완료";timer=setTimeout(()=>{summary.dataset.copied="false";label.textContent="프롬프트 복사하기";},2000);}
   else{details.open=true;label.textContent="프롬프트 복사하기";}
  }finally{summary.dataset.pending="false";}
 });
 append(details,summary,manual);const meta=node("div","model-meta");append(meta,node("h2","","모델명: "+m.name),node("p","model-owner","오너: "+(m.owner?.trim()||"—")));append(txt,meta,details);
 if(m.sheets?.length){const sheets=node("div","model-sheet-links");sheets.append(action("레퍼런스 시트 바로가기",()=>showModelSheets(m),"button secondary model-sheet-button"));txt.append(sheets);}
 card.append(txt);return card;
}
const orderModels=list=>[...list].sort((a,b)=>(a.id==="lee-doyeon"?0:1)-(b.id==="lee-doyeon"?0:1)||a.name.localeCompare(b.name,"ko-KR")||a.id.localeCompare(b.id));
function renderCharacters(type){const out=$("#character-list");out.replaceChildren();$("#model-persona-note").hidden=type!=="model";if(type==="model"){orderModels(models).forEach(m=>out.append(renderModel(m)));if(!models.length)out.append(node("p","empty","아직 등록된 캐릭터가 없습니다."));return;}characters.forEach(c=>{const card=node("article","glass character-card");const b=action("",()=>showProfile(c),"tile");b.append(image(c.image,c.name));const txt=node("div","card-text");append(txt,node("small","",c.number),node("h2","",c.name),c.cardCaption?node("p","",c.cardCaption):null);append(b,txt);card.append(b);out.append(card);});}
function renderReferences(type){const out=$("#reference-list");out.classList.toggle("private-grid",type==="private");out.replaceChildren();references.filter(r=>type==="private"?r.promptPrivate:!r.promptPrivate).forEach(r=>{const card=node("article","glass reference-card");const b=action("",()=>showReference(r),"tile");b.append(image(r.cover||r.images?.[0]?.src,r.title));const txt=node("div","card-text");append(txt,node("small","",r.number),node("h2","",r.title),r.promptPrivate?node("p","",r.created?"작성일 "+r.created:"프롬프트 비공개"):null);if(!r.promptPrivate&&pendingRemakes.has(r.id))txt.append(node("p","remake-status","리메이크 예정"));b.append(txt);card.append(b);out.append(card);});if(!out.children.length)out.append(node("p","empty","등록된 레퍼런스가 없습니다."));}
function renderGifts(){const out=$("#gift-list");gifts.forEach(g=>{const card=node("article","glass gift-card");const b=action("",()=>showGift(g),"tile");b.append(image(g.images[0].image,g.images[0].alt,"gift-cover"));const txt=node("div","card-text");append(txt,node("h2","","From. "+g.creator),node("p","",g.date+(g.images.some(i=>i.video)?" · 영상":"")+(g.images.length>1?" · "+g.images.length+(g.images.some(i=>i.video)?"개":"장"):"")));b.append(txt);card.append(b);out.append(card);});}
function renderHome(){const rc=$("#recent-refs"),gc=$("#recent-gifts"),nc=$("#recent-notices");references.slice(0,3).forEach(r=>rc.append(tile(r.cover||r.images[0].src,r.title,r.title,r.number,()=>showReference(r))));gifts.slice(0,3).forEach(g=>gc.append(tile(g.images[0].image,g.images[0].alt,g.creator,g.date,()=>showGift(g))));notices.slice(0,3).forEach(n=>nc.append(noticeDetails(n,true)));const sehyeon=find("sehyeon");$("#quick-sehyeon-copy").append(sehyeonPromptChoices(sehyeon,true));$("#quick-siwoo-copy-manual").value=allPrompt(find("siwoo"));$("#quick-siwoo-copy").onclick=e=>copyQuick("quick-siwoo-copy","siwoo",e);}
function noticeDetails(n,compact=false){const card=node("details",compact?"notice-accordion notice-compact":"glass notice notice-accordion");const summary=node("summary","notice-summary",n.title);append(card,summary,append(node("div","notice-content"),node("p","",n.text)));return card;}
function renderNotices(){notices.forEach(n=>$("#notice-list").append(noticeDetails(n)));}
function setupHeroCarousel(){
 const heroImage=$("#hero-image"),heroName=$("#hero-name"),heroNumber=$("#hero-number"),heroProfile=$("#hero-profile"),toggle=$("#hero-toggle");
 const dots=characters.map((c,i)=>$("#hero-dot-"+i));
 const media=typeof window.matchMedia==="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null;
 let index=0,playing=!media?.matches,timer=null;
 function showSlide(n){index=(n+characters.length)%characters.length;const c=characters[index];heroImage.src=c.image;heroImage.alt=c.name+" 대표 이미지";heroName.textContent=c.name;heroNumber.textContent=c.number;heroProfile.setAttribute("aria-label",c.name+" 프로필 보기");dots.forEach((dot,i)=>dot.setAttribute("aria-pressed",String(i===index)));}
 function schedule(){if(timer!==null)clearInterval(timer);timer=playing?setInterval(()=>{if(!$("#home").hidden&&!$("#detail").open&&!document.hidden)showSlide(index+1);},5000):null;toggle.textContent=playing?"Ⅱ":"▶";toggle.setAttribute("aria-label",playing?"자동 넘김 정지":"자동 넘김 재생");}
 dots.forEach((dot,i)=>dot.addEventListener("click",()=>{showSlide(i);schedule();}));
 toggle.addEventListener("click",()=>{playing=!playing;schedule();});
 heroProfile.addEventListener("click",()=>showProfile(characters[index]));
 schedule();
}
function route(){let hash=location.hash.slice(1)||"home";if(hash==="characters-user")hash="characters-model";if(hash==="prompts")hash="references";if(hash==="gifts")hash="gallery";if(hash==="works")hash="notices";let page=hash.split("-")[0];if(!["home","characters","references","gallery","notices"].includes(page))page="home";document.querySelectorAll("[data-page]").forEach(p=>p.hidden=p.id!==page);document.querySelectorAll("[data-nav]").forEach(a=>{const active=a.dataset.nav===page;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});if(page==="characters"||page==="references"){const filter=hash.split("-")[1]||(page==="characters"?"siwoo":"public");document.querySelectorAll("#"+page+" [data-filter]").forEach(a=>{const active=a.dataset.filter===filter;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});if(page==="characters")renderCharacters(filter);else renderReferences(filter);}window.scrollTo(0,0);}
renderHome();renderGifts();renderNotices();route();setupHeroCarousel();window.addEventListener("hashchange",route);
})();
