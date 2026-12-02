const topics = {
  science: {name:'과학', icon:'🔬', description:'우리 주변의 신기한 원리', questions:[
    ['식물이 햇빛을 이용해 양분을 만드는 과정은?', ['광합성','증발','발효','응결'],0,'식물은 햇빛을 이용하는 광합성으로 양분을 만듭니다.'],
    ['물이 얼면 무엇이 될까요?', ['수증기','얼음','소금','모래'],1,'물은 온도가 내려가 얼면 고체인 얼음이 됩니다.'],
    ['태양계에서 우리가 살고 있는 행성은?', ['화성','금성','지구','목성'],2,'지구는 태양 주위를 도는 행성입니다.'],
    ['사람이 숨을 쉴 때 주로 들이마셔 사용하는 기체는?', ['산소','헬륨','수소','네온'],0,'우리 몸은 호흡을 통해 산소를 사용합니다.'],
    ['자석에 잘 붙는 물질은?', ['나무','유리','철','종이'],2,'철은 자석에 끌리는 대표적인 물질입니다.']
  ]},
  history: {name:'역사', icon:'📜', description:'시간을 거슬러 만나는 이야기', questions:[
    ['한글 창제를 이끈 조선의 왕은?', ['세종대왕','정조','태조','영조'],0,'세종대왕은 백성이 쉽게 글을 쓰도록 훈민정음 창제를 이끌었습니다.'],
    ['조선을 세운 인물은?', ['이순신','이성계','장보고','김유신'],1,'이성계는 1392년에 조선을 세우고 태조가 되었습니다.'],
    ['거북선으로 잘 알려진 조선의 장군은?', ['강감찬','을지문덕','이순신','권율'],2,'이순신 장군은 임진왜란 때 수군을 이끌었습니다.'],
    ['대한민국의 광복절은 언제일까요?', ['3월 1일','5월 5일','8월 15일','10월 9일'],2,'광복절은 1945년 일제의 지배에서 벗어난 것을 기념하는 날입니다.'],
    ['신라의 옛 수도는 오늘날 어느 도시일까요?', ['경주','부산','인천','전주'],0,'경주는 신라의 수도였으며 많은 문화유산이 남아 있습니다.']
  ]},
  geography: {name:'지리', icon:'🌏', description:'지구 곳곳을 탐험해요', questions:[
    ['대한민국의 수도는?', ['서울','대전','제주','광주'],0,'서울은 대한민국의 수도입니다.'],
    ['지구에서 가장 넓은 대양은?', ['대서양','인도양','북극해','태평양'],3,'태평양은 지구에서 가장 넓은 대양입니다.'],
    ['한반도의 동쪽에 있는 바다는?', ['동해','서해','남해','지중해'],0,'한반도 동쪽에는 동해가 있습니다.'],
    ['지도를 볼 때 일반적으로 위쪽은 어느 방향일까요?', ['남쪽','북쪽','동쪽','서쪽'],1,'일반적인 지도는 북쪽을 위로 표시합니다.'],
    ['세계에서 가장 높은 산은?', ['한라산','백두산','에베레스트산','후지산'],2,'에베레스트산은 해발 고도가 세계에서 가장 높은 산입니다.']
  ]}
};
const app = document.querySelector('#app');
let topic, queue, index, missed, answered;
function show(html){ app.innerHTML=html; app.focus(); }
function home(){
  show(`<div class="eyebrow">작은 호기심이 큰 배움으로</div><h1>오늘은 무엇을<br>알아볼까요?</h1><p class="intro">마음에 드는 주제를 골라 가볍게 시작해 보세요.<br>다섯 문제를 풀며 새로운 사실을 발견할 거예요.</p><div class="topics">${Object.entries(topics).map(([key,t])=>`<button class="topic" data-topic="${key}"><span class="icon" aria-hidden="true">${t.icon}</span><h2>${t.name}</h2><p>${t.description}</p><span class="start">5문제 풀기</span></button>`).join('')}</div>`);
  app.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>start(b.dataset.topic)));
}
function start(key, retry){
  if (!retry) { topic=topics[key]; queue=topic.questions.map((_,i)=>i); } else { queue=[...missed]; }
  index=0; missed=[]; question();
}
function question(){
  answered=false; const q=topic.questions[queue[index]];
  show(`<div class="quiz"><button class="back" id="home">← 주제 선택</button><div class="progress-label"><span>${topic.icon} ${topic.name}</span><span>문제 ${index+1} / ${queue.length}</span></div><div class="bar" role="progressbar" aria-label="퀴즈 진행률" aria-valuemin="0" aria-valuemax="${queue.length}" aria-valuenow="${index}"><span style="width:${index/queue.length*100}%"></span></div><section class="panel"><div class="eyebrow">생각해 볼까요?</div><h1>${q[0]}</h1><div class="answers">${q[1].map((a,i)=>`<button class="answer" data-answer="${i}">${a}</button>`).join('')}</div><div id="feedback" aria-live="polite"></div></section></div>`);
  document.querySelector('#home').onclick=home;
  app.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>select(Number(b.dataset.answer)));
}
function select(choice){
  if(answered)return; answered=true; const q=topic.questions[queue[index]]; const correct=choice===q[2]; if(!correct)missed.push(queue[index]);
  app.querySelectorAll('[data-answer]').forEach(b=>{const n=Number(b.dataset.answer); b.disabled=true; if(n===q[2])b.classList.add('correct'); else if(n===choice)b.classList.add('wrong');});
  document.querySelector('#feedback').innerHTML=`<div class="feedback"><strong>${correct?'정답이에요! 🎉':'아쉬워요! 정답은 '+q[1][q[2]]+'이에요.'}</strong><p>${q[3]}</p></div><button class="primary next" id="next">${index===queue.length-1?'결과 보기':'다음 문제'}</button>`;
  document.querySelector('#next').onclick=()=>{index++; if(index<queue.length)question(); else result();};
}
function result(){
  show(`<div class="quiz"><section class="panel"><div class="eyebrow">${topic.icon} ${topic.name} 퀴즈 완료</div><h1>수고했어요!</h1><p class="muted">이번에 맞힌 문제</p><div class="result-score">${queue.length-missed.length} <small style="font-size:1.2rem;color:#98a2b5">/ ${queue.length}</small></div><p>${missed.length?'틀린 문제를 한 번 더 살펴볼까요?':'모든 문제를 맞혔어요. 멋진걸요!'}</p>${missed.map(i=>{const q=topic.questions[i]; return `<div class="review"><strong>${q[0]}</strong><p>정답: ${q[1][q[2]]}</p><p class="muted">${q[3]}</p></div>`}).join('')}<div class="actions">${missed.length?'<button class="primary" id="retry">틀린 문제 다시 풀기</button>':''}<button class="secondary" id="home">주제 선택으로</button></div></section></div>`);
  document.querySelector('#home').onclick=home; const retry=document.querySelector('#retry'); if(retry)retry.onclick=()=>start(null,true);
}
home();
