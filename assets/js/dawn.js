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
    "image": "assets/images/characters/model-lee-doyeon.webp",
    "prompt": "A breathtakingly beautiful young woman, extremely long white hair tied into a high ponytail with a luxurious black silk ribbon hair tie, long flowing ponytail cascading down her back, abundant soft bangs partially covering her forehead, vivid clear blue eyes, delicate pure-white eyelashes, porcelain-white skin with a subtle rosy undertone, an almost translucent complexion, graceful and delicate body lines, an ethereal and elegant appearance, soft feminine features, naturally proportioned figure, refined and graceful posture, small height,\n\nHAIRSTYLE DETAILS:\nhigh ponytail, black silk ribbon hair accessory, beautifully tied black ribbon bow, long white ponytail flowing naturally behind her, soft loose strands framing her face,\n\nCOLOR PALETTE:\ncool color palette, predominantly cool-toned coloring, icy blue undertones, soft cyan highlights, pale blue and silver color grading, cool-toned skin shading, subtle bluish shadows, cool white highlights, desaturated cool tones, blue-tinted ambient lighting, soft aqua reflections on skin and clothing, harmonious blue color palette, crisp and refreshing atmosphere, avoid warm tones, no orange or yellow color cast)"
  },
  {
    "id": "cha-subin",
    "name": "차수빈",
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
    "image": "assets/images/characters/model-yeon-hwi.webp",
    "prompt": "boy, solo, male focus, 1.5::adult male, slender masculine body, natural body proportions::, 1.7::short hair, straight hair, center-parted hair, parted bangs::, 1.6::cheek-length sidelocks, blunt-cut sidelocks, face-framing hair::, 1.5::short back hair, tapered nape, exposed ears, exposed neck::, 1.3::sleek hair, natural hair volume, fine loose strands between eyes::, 1.8::pitch-black hair, void-black hair, light-absorbing hair::, 1.3::thin luminous amber outlines along hair strands, subtle gravitational lensing along hair edges::, 1.6::pitch-black irises, glowing amber ring around pupil, eclipse-like eyes::, 1.2::tiny stars embedded within black hair, cosmic void texture::, 1.1::subtle dark violet hair tips::, pale skin, 1.3::expressionless, enigmatic gaze, handsome face, refined masculine features::, otherworldly beauty,"
  },
  {
    "id": "yeon-hwi-ts",
    "name": "연휘(TS Ver)",
    "image": "assets/images/characters/model-yeon-hwi-ts.webp",
    "prompt": "girl, solo, 1.6::adult woman, slender body, natural body proportions::, 1.8::blunt bob, blunt bangs, chin-length hair, perfectly straight hair, sharp even hair ends::, 1.5::sleek hair, symmetrical haircut, neat bangs::, 1.8::pitch-black hair, void-black hair, light-absorbing hair::, 1.3::thin luminous amber outlines along hair strands, subtle gravitational lensing along hair edges::, 1.6::pitch-black irises, glowing amber ring around pupil, eclipse-like eyes::, 1.2::tiny stars embedded within black hair, cosmic void texture::, 1.1::subtle dark violet hair tips::, pale skin, 1.3::expressionless, enigmatic gaze, delicate facial features::, otherworldly beauty,"
  },
  {
    "id": "atoka-derin",
    "name": "아토카 데린",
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
    "image": "assets/images/characters/model-phoebe.png",
    "prompt": "1girl, solo, adult woman, androgynous beauty, tall, long legs, slender build, pale porcelain skin, sharp delicate jawline, soft muted rose lips,\n(one short perfectly straight smooth black horn on right side of forehead, like a small sharp cone, horn length one third of her head height, tip level with the top of her head:1.6), (exactly two thin silver bands near the base of the horn:1.4),\n(one tiny broken black horn stump on left forehead, snapped off near the base, flat top, barely rising above her bangs:1.5),\n(small patches of iridescent pastel blue and pink scales below broken horn and beside outer corner of left eye:1.2),\n(vivid rose pink eyes:1.4), (solid black four-pointed star-shaped pupils:1.5), long eyelashes, winged eyeliner, straight dark eyebrows,\n(chin-length straight dark navy-indigo bob:1.4), blunt wispy bangs, hair tucked behind left ear,\n(three small silver ring piercings on outer ear rim, one long straight silver bar earring on earlobe:1.3)\n\nblack single-button tailored suit jacket, white collared dress shirt, black necktie, silver tie clip, black tailored trousers, black leather dress shoes, black fingerless gloves, black nail polish,\n(long black coat draped over shoulders like a cape, wide open to show lining:1.4), (deep magenta plum satin lining with crisp metallic silver floral damask pattern:1.5)"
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
 originalTrigger=document.activeElement;
 const img=image(src,alt,"original-image");img.loading="eager";
 $("#original-body").replaceChildren(img);
 originalViewer.showModal();originalViewer.scrollTop=0;$("#original-close").focus();
}
$("#original-close").onclick=()=>originalViewer.close();
originalViewer.addEventListener("close",()=>{originalTrigger?.focus();});
originalViewer.addEventListener("click",e=>{if(e.target===originalViewer)originalViewer.close();});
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
function showGift(g){const body=node("div","detail-content");body.append(node("p","note","From. "+g.creator+" · "+g.date));const pics=node("div","detail-images");g.images.forEach(i=>pics.append(imageFigure(i.image,i.alt,i.alt)));body.append(pics);show("받은 선물",body);}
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
function renderModel(m){
 const card=node("article","glass character-card model-card");
 card.append(image(m.image,m.name+" 대표 이미지",m.portraitCrop?"model-portrait-crop":""));
 const txt=node("div","card-text"),details=node("details","persona-copy-option model-copy-option");
 const summary=node("summary","button copy-button"),ripple=node("span","copy-ripple"),label=node("span","","레퍼런스 복사하기");
 ripple.setAttribute("aria-hidden","true");label.setAttribute("aria-live","polite");
 append(summary,ripple,label);
 const manual=node("div","manual-copy"),textarea=node("textarea");textarea.value=m.prompt;textarea.readOnly=true;textarea.rows=6;textarea.setAttribute("aria-label",m.name+" 레퍼런스 프롬프트");
 append(manual,node("p","","자동 복사가 제한된 환경입니다. 아래 내용을 길게 눌러 전체 선택 후 복사해 주세요."),textarea);
 let timer;
 summary.addEventListener("click",async e=>{
  e?.preventDefault?.();
  if(details.open){details.open=false;return;}
  if(summary.dataset.pending==="true")return;
  clearTimeout(timer);summary.dataset.copied="false";summary.dataset.pending="true";label.textContent="복사 중…";
  try{
   if(await copyText(m.prompt,true)){summary.dataset.copied="true";label.textContent="복사완료";timer=setTimeout(()=>{summary.dataset.copied="false";label.textContent="레퍼런스 복사하기";},2000);}
   else{details.open=true;label.textContent="레퍼런스 복사하기";}
  }finally{summary.dataset.pending="false";}
 });
 append(details,summary,manual);append(txt,node("h2","",m.name),details);
 if(m.sheets?.length){const sheets=node("div","model-sheet-links");sheets.append(action("레퍼런스 시트 바로가기",()=>showModelSheets(m),"button secondary model-sheet-button"));txt.append(sheets);}
 card.append(txt);return card;
}
const orderModels=list=>[...list].sort((a,b)=>(a.id==="lee-doyeon"?0:1)-(b.id==="lee-doyeon"?0:1)||a.name.localeCompare(b.name,"ko-KR")||a.id.localeCompare(b.id));
function renderCharacters(type){const out=$("#character-list");out.replaceChildren();$("#model-persona-note").hidden=type!=="model";if(type==="model"){orderModels(models).forEach(m=>out.append(renderModel(m)));if(!models.length)out.append(node("p","empty","아직 등록된 캐릭터가 없습니다."));return;}characters.forEach(c=>{const card=node("article","glass character-card");const b=action("",()=>showProfile(c),"tile");b.append(image(c.image,c.name));const txt=node("div","card-text");append(txt,node("small","",c.number),node("h2","",c.name),c.cardCaption?node("p","",c.cardCaption):null);append(b,txt);card.append(b);out.append(card);});}
function renderReferences(type){const out=$("#reference-list");out.classList.toggle("private-grid",type==="private");out.replaceChildren();references.filter(r=>type==="private"?r.promptPrivate:!r.promptPrivate).forEach(r=>{const card=node("article","glass reference-card");const b=action("",()=>showReference(r),"tile");b.append(image(r.cover||r.images?.[0]?.src,r.title));const txt=node("div","card-text");append(txt,node("small","",r.number),node("h2","",r.title),r.promptPrivate?node("p","",r.created?"작성일 "+r.created:"프롬프트 비공개"):null);if(!r.promptPrivate&&pendingRemakes.has(r.id))txt.append(node("p","remake-status","리메이크 예정"));b.append(txt);card.append(b);out.append(card);});if(!out.children.length)out.append(node("p","empty","등록된 레퍼런스가 없습니다."));}
function renderGifts(){const out=$("#gift-list");gifts.forEach(g=>{const card=node("article","glass gift-card");const b=action("",()=>showGift(g),"tile");b.append(image(g.images[0].image,g.images[0].alt,"gift-cover"));const txt=node("div","card-text");append(txt,node("h2","","From. "+g.creator),node("p","",g.date+(g.images.length>1?" · "+g.images.length+"장":"")));b.append(txt);card.append(b);out.append(card);});}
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
