// Public archive only. Do not import participant profiles from dawn.js.
const DATA=(()=>{
const characters = [
 {id:"sehyeon",number:"SC-001",name:"윤세현",cardCaption:"사장컴퍼니 특수사업부 4기",image:"assets/images/characters/sc-001.jpeg",profile:[["나이","20대 후반"],["신장","194cm"],["소속","사장 컴퍼니"],["사원번호","SC-04-012"]],idCard:"assets/images/characters/sc-001-id.webp",sheets:[["일반 레퍼런스 시트","assets/images/characters/sc-001-sheet.webp"],["SD 레퍼런스 시트","assets/images/characters/sc-001-sd.webp"]],summary:"사장 컴퍼니 특수사업부 4기.\n흑색 허리까지 내려오는 머리카락을 로우형 포니테일로 묶고, 벽안과 훤칠한 키를 가진 사내.\n\n서늘서늘한 표정의 소유자. 매사 나른한 미소를 짓는다. 상대를 늘 존중하는 존댓말 캐릭터. 화를 잘 내지 못하지만, 화를 낼 땐 침착하게 조곤조곤 말하는 편이다. 팬서비스에는 익숙하게 대처한다.\n일이 없으면 보통 조용한 곳에 쉬고 있으나, 요즘은 같이 다니는 이의 곁에 있다고.\n\n좋아하는 것은 배구, 운동, 독서.\n싫어하는 것은 카메라.",pastLabel:"과거 기록 · 전직 배구선수 (OH, 왼손 공격수)",past:"전직 배구선수. 포지션은 OH. 왼손 공격수.\n실업팀 배구선수인 부모의 뒤를 따라 배구를 시작하였으며, 국제 대회에 입상 경력이 있다. 파파라치를 피하다 왼팔을 다쳐 은퇴한 이력이 있다.\n이후 기나긴 재활 치료 후 퇴원. 배구팀 코치직을 제안받았으나, 사생팬의 과도한 집착으로 관두게 된다."},
 {id:"sihyeon",number:"SC-003",name:"윤시현",image:"assets/images/characters/sc-003.png",profile:[["나이","20대 초반"],["신장","192cm"],["소속","■■대학교 배구부"]],summary:"■■대학교 배구부 소속 배구선수. 포지션은 OP. 오른손 공격수.\n\n윤세현의 남동생.\n어깨선까지 내려오는 레이어드 형태의 은발과 백안을 가진 사내. 대학교 배구부 배구선수이며, 포지션은 OP. 집안 분위기에 따라 배구를 시작하였지만, 본인은 취미로 남기려는 분위기다.",past:"누나인 지현과 달리 형의 부상 및 은퇴로 인해 배구선수라는 진로에 회의감을 느끼고 있다. 이로 인해 누나와 자주 갈등을 일으킨다."},
 {id:"siwoo",number:"SC-004",name:"시우",image:"assets/images/characters/sc-004.png",profile:[["나이","불명"],["성별","미상"],["신장","150cm"],["소속","미상"]],caption:"기억을 잇고 기록하는 연금술사."}
];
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

 const sizes={"assets/images/ref013-cinematic-twilight-pixai.webp":[930,1536],"assets/images/ref013-cinematic-twilight-sehyeon.webp":[921,1536],"assets/images/ref012-character-osechi-pixai.webp":[930,1536],"assets/images/ref011-walking-sehyeon-v2.webp":[971,1619],"assets/images/ref054-night-sky-window.webp":[921,1536],"assets/images/ref053-night-sky-lake.webp":[921,1536],"assets/images/ref052-fireworks-gpt.webp":[683,2048],"assets/images/ref052-fireworks-pixai.webp":[1104,1824],"assets/images/ref051-starry-meadow-sehyeon.webp":[683,2048],"assets/images/ref051-starry-meadow-jihyeon.webp":[683,2048],"assets/images/ref051-starry-meadow-sihyeon.webp":[683,2048],"assets/images/ref051-starry-meadow-pixai.webp":[1104,1824],"assets/images/ref019-geometry-shadow-sehyeon.webp":[1536,864],"assets/images/ref019-geometry-shadow-pixai.webp":[1888,1056],"assets/images/ref018-coastal-breeze-sehyeon.webp":[1086,1448],"assets/images/ref018-coastal-breeze-public.webp":[1440,2235],"assets/images/sef005-to-leed0yeon-arden.webp":[1000,563],"assets/images/ref016-croquis-sehyun.webp":[1024,1536],"assets/images/ref016-croquis-pixai.webp":[1104,1824],"assets/images/ref016-croquis-public.jpg":[1600,3010],"assets/images/ref017-my-only-queen-composition.jpeg":[1000,749],"assets/images/ref011-sketch.webp":[1000,750],"assets/images/ref015-nightscape-sihyun.jpg":[1440,3120],"assets/images/ref015-nightscape-sehyun.jpg":[1440,3120],"assets/images/ref015-nightscape-public.png":[1800,4879],"assets/images/ref009-sketch.webp":[1000,749],"assets/images/ref014-morning-gpt-62.webp":[1024,1536],"assets/images/ref014-morning-gpt-63.webp":[1024,1536],"assets/images/ref008-sketch.webp":[1000,749],"assets/images/ref012-noir-gpt-01.webp":[1672,941],"assets/images/ref012-noir-gpt-02.webp":[1671,941],"assets/images/characters/sc-001.jpeg":[496,638],"assets/images/characters/sc-001-id.webp":[900,1200],"assets/images/characters/sc-001-sheet.webp":[1500,1000],"assets/images/characters/sc-001-sd.webp":[1500,1000],"assets/images/characters/sc-003.png":[496,638],"assets/images/characters/sc-004.png":[496,638],"assets/images/gifts/gift-001-01.webp":[1104,1824],"assets/images/gifts/gift-001-02.webp":[1104,1824],"assets/images/gifts/gift-001-03.webp":[1104,1824],"assets/images/gifts/gift-001-04.webp":[1104,1824],"assets/images/gifts/gift-001-05.webp":[1104,1824],"assets/images/gifts/gift-002-01.webp":[1160,1536],"assets/images/gifts/gift-003-01.webp":[503,831],"assets/images/gifts/gift-003-02.webp":[554,831],"assets/images/gifts/gift-004-01.webp":[806,1332],"assets/images/gifts/gift-005-01.webp":[1070,808],"assets/images/gifts/gift-006-01.webp":[1070,714],"assets/images/gifts/gift-007-01.webp":[529,529],"assets/images/gifts/gift-007-02.webp":[529,529],"assets/images/gifts/gift-008-01.webp":[864,1152],"assets/images/gifts/gift-008-02.webp":[864,1152],"assets/images/gifts/gift-008-03.webp":[864,1152],"assets/images/gifts/gift-009-01.webp":[832,1216],"assets/images/gifts/gift-010-01.webp":[1254,1254],"assets/images/gifts/gift-011-01.webp":[912,1332],"assets/images/gifts/gift-012-01.webp":[1408,1408],"assets/images/gifts/gift-012-02.webp":[1536,1015],"assets/images/gifts/gift-012-03.webp":[1015,1536],"assets/images/gifts/gift-012-04.webp":[1408,1408],"assets/images/gifts/gift-013-01.webp":[1448,1086],"assets/images/gifts/gift-014-01.webp":[1232,1632],"assets/images/gifts/gift-015-01.webp":[1104,1824],"assets/images/gifts/gift-016-01.webp":[859,1536],"assets/images/gifts/gift-017-01.webp":[1216,832],"assets/images/gifts/gift-018-01.webp":[1024,1024],"assets/images/gifts/gift-018-02.webp":[1024,1024],"assets/images/gifts/gift-018-03.webp":[1024,1024],"assets/images/gifts/gift-018-04.webp":[1024,1024],"assets/images/gifts/gift-019-01.webp":[864,1152],"assets/images/gifts/gift-020-01.webp":[1216,832],"assets/images/gifts/gift-021-01.webp":[1024,1024],"assets/images/gifts/gift-021-02.webp":[1632,1232],"assets/images/gifts/gift-021-03.webp":[1408,1408],"assets/images/gifts/gift-022-01.webp":[960,1280],"assets/images/gifts/gift-022-02.webp":[960,1280],"assets/images/gifts/gift-023-01.webp":[512,1536],"assets/images/gifts/gift-023-02.webp":[512,1536],"assets/images/gifts/gift-023-03.webp":[512,1536],"assets/images/gifts/gift-023-04.webp":[512,1536],"assets/images/gifts/gift-024-01.webp":[1378,1354],"assets/images/gifts/gift-025-01.webp":[1236,933],"assets/images/gifts/gift-026-01.webp":[929,1536],"assets/images/gifts/gift-027-01.webp":[832,1216],"assets/images/gifts/gift-027-02.webp":[832,1216],"assets/images/gifts/gift-028-01.jpeg":[1408,1408],"assets/images/gifts/gift-028-02.jpeg":[1408,1408],"assets/images/gifts/gift-028-03.jpeg":[1408,1408],"assets/images/gifts/gift-028-04.jpeg":[1408,1408],"assets/images/gifts/gift-029-01.jpeg":[634,1047],"assets/images/gifts/gift-030-01.jpeg":[960,1280],"assets/images/gifts/gift-030-02.jpeg":[960,1280],"assets/images/gifts/gift-030-03.jpeg":[960,1280],"assets/images/gifts/gift-030-04.jpeg":[960,1280],"assets/images/gifts/gift-030-05.jpeg":[960,1280],"assets/images/gifts/gift-030-06.jpeg":[960,1280],"assets/images/gifts/gift-030-07.jpeg":[960,1280],"assets/images/gifts/gift-031-01.jpeg":[1408,1408],"assets/images/gifts/gift-032-01.webp":[612,1011],"assets/images/gifts/gift-032-02.webp":[612,1011],"assets/images/gifts/gift-033-01.webp":[1408,1408],"assets/images/gifts/gift-033-02.webp":[1408,1408],"assets/images/gifts/gift-034-01.webp":[1632,1232],"assets/images/gifts/gift-034-02.webp":[1632,1232],"assets/images/gifts/gift-035-01.webp":[1051,1536],"assets/images/gifts/gift-036-01.png":[612,612],"assets/images/gifts/gift-036-02.png":[612,612],"assets/images/gifts/gift-037-01.webp":[734,972],"assets/images/gifts/gift-038-01.webp":[1274,841],"assets/images/gifts/gift-038-02.webp":[1274,841],"assets/images/gifts/gift-039-01.webp":[1115,841],"assets/images/gifts/gift-039-02.webp":[1114,841],"assets/images/gifts/gift-040-01.webp":[1115,841],"assets/images/gifts/gift-040-02.webp":[1115,841],"assets/images/gifts/gift-040-03.webp":[1114,841],"assets/images/gifts/gift-041-01.webp":[1160,1536],"assets/images/gifts/gift-042-01.webp":[1504,841],"assets/images/gifts/gift-043-01.jpeg":[1236,933],"assets/images/gifts/gift-044-01.webp":[1276,841],"assets/images/gifts/gift-044-02.webp":[1275,841],"assets/images/gifts/gift-044-03.webp":[1275,841],"assets/images/gifts/gift-045-01.webp":[910,512],"assets/images/gifts/gift-046-01.webp":[1104,1824],"assets/images/gifts/gift-047-01.webp":[1152,1744],"assets/images/gifts/gift-048-01.webp":[1232,1632]};
 const asset=src=>[src,...(sizes[src]||[900,1500])];
 const images=r=>r.images.map(i=>[...asset(i.src),i.caption||i.alt||r.title]);
 function reference(r){
   const priv=Boolean(r.promptPrivate||!/^REF-[0-9]+$/.test(r.number));
   const p=priv?[]:engineVariants(r).flatMap(fmt=>fmt.variants.map(v=>[
     /^PixAI/i.test(v.title)||/^GPT/i.test(v.title)?v.title:fmt.engine+' · '+v.title,v.text,v.note||''
   ]));
   return {id:r.number,t:r.title,d:r.created||'',idea:r.idea||'',im:images(r),cov:Math.max(0,r.images.findIndex(i=>i.src===r.cover)),priv,pl:r.privateLabel||'프롬프트 비공개자료',p};
 }
 function person(c){
   const record=JOURNAL_RECORDS.find(r=>r.id===c.id);
   let p=[];
   if(['siwoo','sehyeon'].includes(c.id)&&record&&!record.promptPrivate){
     const all=record.blocks.map(b=>b.text).join('\n\n');
     if(all)p.push([record.gptPrompt?'PixAI 버전':record.blocks[0].title,all]);
     if(record.gptPrompt)p.push(['GPT 버전',record.gptPrompt]);
   }
   const sh=(c.sheets||[]).map(([label,url])=>[label,...asset(url)]);
   if(c.idCard)sh.unshift(['신분증',...asset(c.idCard)]);
   return {id:c.id,n:c.name,no:c.number,im:asset(c.image),f:(c.profile||[]),s:c.summary||c.caption||'',pl:c.pastLabel||'과거 기록',past:c.past||'',sh,p:p.length?p:undefined};
 }
 const rows=JOURNAL_RECORDS.filter(r=>r.category==="illustration").map(reference).sort((a,b)=>b.id.localeCompare(a.id));
 return {refs:rows.filter(r=>!r.priv),priv:rows.filter(r=>r.priv),chars:characters.map(person),notices,
   gifts:CONTENT.gifts.map(g=>[...asset(g.image),g.creator,g.date,g.alt||g.creator,g.video||''])};
})();

function mediaURL(path){
 if(/^assets\/images\/[a-z0-9_./-]+$/i.test(path)&&!path.includes('..'))return path;
 if(/^https:\/\//i.test(path))return new URL(path).href.replaceAll('"','%22').replaceAll("'",'%27');
 return '';
}
