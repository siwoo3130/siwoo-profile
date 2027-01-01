'use strict';
// Keep manual preferences separate from the browser language recorded on first visit.
const locale = (() => {
  const choiceKey = 'siwoo.language.manual', initialKey = 'siwoo.language.initial';
  const codes=new Map([['ko','ko'],['kr','ko'],['ja','ja'],['jp','ja'],['en','en']]);
  const valid=code=>codes.get(String(code).toLowerCase().split('-')[0])||'';
  function read(key) {
    for(const storage of ['localStorage','sessionStorage']){
      try {const value=valid(window[storage].getItem(key)); if(value)return value} catch {}
    }
    return '';
  }
  function save(key,value){
    for(const storage of ['localStorage','sessionStorage']){
      try{window[storage].setItem(key,value)}catch{}
    }
  }
  const preferred=read(choiceKey);
  let initial=read(initialKey);
  if(!initial && !preferred){
    initial=valid(navigator.language)||'ko';
    save(initialKey,initial);
  }
  let lang=preferred||valid(new URLSearchParams(location.search).get('lang'))||initial||'ko';
  document.documentElement.lang=lang;
  return {
    get code(){return lang},
    select(code){
      lang=valid(code)||'ko';
      save(choiceKey,lang);
      document.documentElement.lang=lang;
    },
    url(hash){
      const url=new URL(location.pathname,location.origin);
      url.searchParams.set('lang',lang);
      url.hash=hash;
      return url.href;
    }
  };
})();
const labels={
'【시네마틱: 황혼】':['【シネマティック：黄昏】','【Cinematic: Twilight】'],
'같은 황혼, 서로 다른 이야기.':['同じ黄昏、異なる物語。','The same twilight, different stories.'],
'캐릭터가 영화의 장르를 결정합니다.':['キャラクターが映画のジャンルを決めます。','The character defines the film’s genre.'],
'언어 선택':['言語を選択','Choose language'],
'주 메뉴':['メインメニュー','Main menu'],
'캐릭터':['キャラクター','Characters'],
'레퍼런스':['リファレンス','References'],
'선물':['ギフト','Gifts'],
'공지':['お知らせ','Notices'],
'밤하늘 시리즈':['夜空シリーズ','Night Sky'],
'장면 이동':['作品の切り替え','Slideshow controls'],
'자동 전환 재생':['自動再生を開始','Play slideshow'],
'자동 전환 일시정지':['自動再生を一時停止','Pause slideshow'],
'프롬프트 열기':['プロンプトを見る','View prompt'],
'캐릭터 페르소나 바로 복사하기':['キャラクター設定をすぐにコピー','Quick copy · Character prompts'],
'공개 작품의 빈칸에 본인 프롬프트를 입력해 복사할 수 있습니다.':['公開作品の入力欄に自分のプロンプトを入れて、完成した内容をコピーできます。','Fill in the blanks in a public prompt, then copy the result.'],
'제목, 번호로 찾기':['タイトル・番号で検索','Search by title or number'],
'레퍼런스 찾기':['リファレンスを検索','Search references'],
'전체':['すべて','All'],
'빈칸 채우기':['入力欄あり','Customizable'],
'비공개형':['非公開','Private'],
'리메이크 예정':['リメイク予定','Remake planned'],
'찾은 레퍼런스가 없어요. 다른 말로 찾아보세요.':['該当する作品がありません。別のキーワードで検索してください。','No matches. Try another title or number.'],
'닫기':['閉じる','Close'],
'직접 복사하기':['手動でコピー','Copy manually'],
'아래 내용을 길게 눌러 전체 선택 후 복사해 주세요.':['下のテキストを長押しし、すべて選択してコピーしてください。','Press and hold the text below, select all, then copy.'],
'직접 복사할 내용':['コピーする内容','Text to copy'],
'복사했어요':['コピーしました','Copied'],
'링크 복사':['リンクをコピー','Copy link'],
'공유':['共有','Share'],
'선택한 버전의 원문만 공유돼요. 입력한 내용은 포함되지 않아요.':['選んだバージョンの原文だけを共有します。入力内容は含まれません。','The link shares the original version you selected. Your entries stay private.'],
'프롬프트 비공개자료':['このプロンプトは非公開です。','This prompt is private.'],
'작성일':['作成日','Created'],
'프롬프트 버전':['プロンプトの種類','Prompt version'],
'GPT 프롬프트':['GPT プロンプト','GPT prompt'],
'PixAI 프롬프트':['PixAI プロンプト','PixAI prompt'],
'GPT · English Public Prompt':['GPT · 公開用（英語）','GPT · English public prompt'],
'PixAI 버전 프롬프트':['PixAI プロンプト','PixAI prompt'],
'GPT · 공개용 프롬프트':['GPT · 公開用プロンプト','GPT · Public prompt'],
'GPT · 영문 마스터 프롬프트':['GPT · 英語版マスタープロンプト','GPT · English master prompt'],
'GPT 버전 프롬프트':['GPT プロンプト','GPT prompt'],
'본인 프롬프트를 입력하세요. 비워 둔 칸은 원문 그대로 복사됩니다.':['ご自身のプロンプトを入力してください。空欄の部分は原文のままコピーされます。','Enter your own prompt. Leave a field blank to keep its original placeholder.'],
'본인 캐릭터의 외형 프롬프트를 입력하세요':['キャラクターの外見を入力してください','Describe your character’s appearance'],
'직접 입력':['ここに入力','Enter your text'],
'이 버전은 원문을 복사해 사용하세요.':['このバージョンは原文をコピーしてお使いください。','Copy the original prompt to use this version.'],
'프롬프트 미리보기':['プロンプトのプレビュー','Prompt preview'],
'채운 프롬프트 복사':['入力済みのプロンプトをコピー','Copy customized prompt'],
'원문 프롬프트 복사':['元のプロンプトをコピー','Copy original prompt'],
'캐릭터 외형':['キャラクターの外見','Character appearance'],
'의상 및 신발 (선택)':['衣装と靴（任意）','Outfit and footwear (optional)'],
'표정 (선택)':['表情（任意）','Expression (optional)'],
'동반 캐릭터 (선택)':['一緒に登場するキャラクター（任意）','Companion (optional)'],
'캐릭터 외형, 의상 및 신발, 표정':['外見、衣装、靴、表情','Appearance, outfit, footwear and expression'],
'캐릭터 외형정보 및 의상':['キャラクターの外見と衣装','Character appearance and outfit'],
'자세':['ポーズ','Pose'],
'스테인드글라스 디자인':['ステンドグラスのデザイン','Stained glass design'],
'캐릭터 외형 및 의상':['キャラクターの外見と衣装','Character appearance and outfit'],
'캐릭터 및 의상정보':['キャラクターと衣装の詳細','Character and outfit details'],
'캐릭터 외형정보':['キャラクターの外見の詳細','Character appearance details'],
'PixAI Tsubaki 3.5 테스트 기반 · v1.1 · 특정 LoRA 불필요 · 네거티브 프롬프트 미사용':['PixAI Tsubaki 3.5 でテスト済み · v1.1 · 特定の LoRA は不要 · ネガティブプロンプトなし','Tested with PixAI Tsubaki 3.5 · v1.1 · No specific LoRA required · No negative prompt used'],
'PixAI는 개선안이 나오는대로 업데이트 하겠습니다.':['PixAI 版は改良でき次第、更新します。','I’ll update the PixAI version when the revision is ready.'],
'나이':['年齢','Age'],'성별':['性別','Gender'],'신장':['身長','Height'],'소속':['所属','Affiliation'],'사원번호':['社員番号','Employee ID'],
'과거 기록':['経歴','Background'],'대표 이미지':['メイン画像','portrait'],
'받은 선물':['いただいたギフト','Gifts received'],
'별자리':['星座','Constellations'],'목록':['一覧','List'],'전체 하늘 보기':['星空全体を見る','View full sky'],
'보내 주신 분 찾기':['贈り主を検索','Find a contributor'],'보내 주신 분':['贈り主','Contributors'],
'이전 별자리':['前の星座','Previous'],'다음 별자리':['次の星座','Next'],
'이 별자리 링크':['星座のリンクをコピー','Copy constellation link'],
'선물 더 보기':['もっと見る','Show more gifts'],'전체 하늘':['星空全体','Full sky'],
'끌어서 이동하고, 이름을 누르면 그 별자리로 갑니다':['ドラッグで移動し、名前を押すとその星座に移ります。','Drag to move. Select a name to visit its constellation.'],
'확대':['拡大','Zoom in'],'축소':['縮小','Zoom out'],'그 이름으로 받은 선물이 없어요.':['その名前のギフトは見つかりませんでした。','No gifts found for that name.'],
'이분이 주신 다른 선물':['この方からのほかのギフト','More from this contributor'],
'공개 후 링크 복사 가능':['公開後にコピーできます','Available after publishing'],
'공지사항':['お知らせ','Notices'],
'AI 사용 안내':['AI の使用について','How I use AI'],
'트위터 교류 안내':['X（Twitter）での交流について','Connecting on X (Twitter)'],
'공개 프롬프트 이용 안내':['公開プロンプトの利用について','Using public prompts'],
'기타 안내':['その他のお知らせ','Other notes'],
'캐릭터 및 일러스트 프롬프트는 ChatGPT를 통해 선작업한 후 PixAI용으로 변환합니다.':['キャラクターやイラストのプロンプトは、まず ChatGPT で作成し、その後 PixAI 用に変換しています。','I write character and illustration prompts in ChatGPT first, then adapt them for PixAI.'],
'프롬프트의 구성 및 구조에 따라 PixAI용 버전이 생략될 수 있습니다.':['プロンプトの構成によっては、PixAI 版を用意しないことがあります。','Some prompts may not have a PixAI version because of how they’re structured.'],
'그 외의 모든 작업은 ChatGPT를 통해 진행됩니다.':['そのほかの作業はすべて ChatGPT で行っています。','I use ChatGPT for everything else.'],
'AI 플랫폼 채팅 관련 제작, 소비, 로그 공유 | 일상 | 프롬프트 제작 | 짤 제작 등':['AI チャットの制作や利用、ログの共有、日常のこと、プロンプトや画像の制作など。','I create and use AI chats, share chat logs, post about daily life, and make prompts and images.'],
'이별은 블락 + 뮤트 부탁드립니다.':['お別れの際はブロックとミュートをお願いします。','If you’d like to part ways, please block and mute me.'],
'플랫폼 투고관련 안내계정: sigure_archive@X':['各プラットフォームへの投稿のお知らせは sigure_archive@X でご覧ください。','For updates on platform posts, follow sigure_archive@X.'],
'공개 프롬프트는 비상업적 용도에 한해 이용 및 수정이 가능합니다.':['公開プロンプトの使用・改変は、非営利目的に限ります。','You may use and modify public prompts for noncommercial purposes only.'],
'공개 프롬프트에서 영감을 얻어 창작하거나 변형하는 것은 자유롭게 가능합니다.':['公開プロンプトから着想を得て、自由に創作・アレンジしていただけます。','Feel free to draw inspiration from public prompts and create your own variations.'],
'출처 표기는 자유입니다.':['クレジット表記は任意です。','Credit is optional.'],
'유상 재배포 및 판매는 금지합니다.':['有償での再配布および販売は禁止です。','You may not sell prompts or redistribute them for a fee.'],
'유사한 프롬프트 및 결과물이 있을 수 있습니다.':['似たプロンプトや生成結果が存在する場合があります。','Similar prompts and outputs may exist.'],
'모든 작업은 0세 실세님께서 잠들 때 진행이라 다소 느립니다.':['わが家の実力者（0歳）が寝ている間に作業しているので、少し時間がかかります。','I work while the tiny boss of the house (age zero) is asleep, so things take a little time.'],
'성별은 슈뢰딩거의 고양이입니다. 추측하지 말아주세요.':['性別はシュレーディンガーの猫です。推測はご遠慮ください。','My gender is Schrödinger’s cat. Please don’t guess.']
};
function languageText(ko,ja,en){
  return (locale.code==='ja'?ja:locale.code==='en'?en:ko)||ko;
}
function tr(key){
  const row=Object.hasOwn(labels,key)?labels[key]:[];
  return languageText(key,row[0],row[1]);
}
function languagePicker(){
  return `<label class="langpick"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3C7 7 7 17 12 21 17 17 17 7 12 3Z"/></svg><select aria-label="언어 선택"><option value="ko" lang="ko" aria-label="한국어">KR</option><option value="ja" lang="ja" aria-label="日本語">JP</option><option value="en" lang="en" aria-label="English">EN</option></select></label>`;
}
// Only interface nodes are eligible. Prompt text, field values, notes and names are never translated here.
const uiKeys=new WeakMap();
function translateUI(root){
  function bind(el,attr='textContent'){
    let keys=uiKeys.get(el);
    if(!keys){keys={};uiKeys.set(el,keys)}
    const key=keys[attr]??(attr==='textContent'?el.textContent:el.getAttribute(attr));
    if(!key||!Object.hasOwn(labels,key))return;
    keys[attr]=key;
    if(attr==='textContent'){if(el.textContent!==tr(key))el.textContent=tr(key)}
    else el.setAttribute(attr,tr(key));
  }
  root.querySelectorAll('nav a,.dock p,.dock a,.sc .bt,#h-c,#refs h2,#refs h2+p,.gh h2,.sw button,#more,.top p,#skyx,#notices h2,#manual h2,#manual p,#manual button,#dlg-x,.tabs button,.slot label,.slotContext,.share-note,#maker .none,.info dt,.info .none').forEach(el=>bind(el));
  root.querySelectorAll('[aria-label]:not([data-go]):not([data-gift]):not(.rotator)').forEach(el=>bind(el,'aria-label'));
  root.querySelectorAll('[placeholder]').forEach(el=>bind(el,'placeholder'));
  root.querySelectorAll('.langpick select').forEach(el=>el.value=locale.code);
  root.querySelectorAll('[data-shot]').forEach(el=>{
    const n=Number(el.dataset.shot)+1;
    el.setAttribute('aria-label',languageText(n+'번째 그림',n+'枚目','Image '+n));
  });
  root.querySelectorAll('[data-more]').forEach(el=>{
    const date=el.getAttribute('aria-label').split(' ')[0];
    el.setAttribute('aria-label',date+' · '+tr('선물'));
  });
}
