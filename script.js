
const screens = [...document.querySelectorAll('.screen')];

function goTo(id){
  screens.forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
  if(id==='memory') setupMemory();
  if(id==='hearthunt') setupHeartHunt();
  if(id==='quiz') renderQuiz();
}

let memoryStarted=false;
function setupMemory(){
  if(memoryStarted) return;
  memoryStarted=true;
  const photos=['photo_2.jpg','photo_3.jpg','photo_6.jpg'];
  const deck=[...photos,...photos].sort(()=>Math.random()-.5);
  const grid=document.getElementById('memoryGrid');
  let first=null,lock=false,matches=0;
  deck.forEach((src,i)=>{
    const b=document.createElement('button');
    b.className='memory-card';
    b.dataset.src=src;
    b.innerHTML=`<img src="assets/${src}" alt="">`;
    b.onclick=()=>{
      if(lock||b.classList.contains('matched')||b===first)return;
      b.classList.add('flipped');
      if(!first){first=b;return;}
      if(first.dataset.src===b.dataset.src){
        first.classList.add('matched');b.classList.add('matched');
        first=null;matches++;
        document.getElementById('memoryStatus').textContent=`${matches} of 3 matches`;
        if(matches===3)setTimeout(()=>goTo('hearthunt'),700);
      }else{
        lock=true;
        setTimeout(()=>{first.classList.remove('flipped');b.classList.remove('flipped');first=null;lock=false},700);
      }
    };
    grid.appendChild(b);
  });
}

let huntStarted=false;
function setupHeartHunt(){
  if(huntStarted)return;
  huntStarted=true;
  const images=['photo_1.jpg','photo_4.jpg','photo_5.jpg','photo_7.jpg'];
  const grid=document.getElementById('huntGrid');
  let found=0;
  images.forEach((src,i)=>{
    const item=document.createElement('div');
    item.className='hunt-item';
    item.innerHTML=`<img src="assets/${src}" alt="">`;
    grid.appendChild(item);
  });
  const positions=[[18,20],[72,25],[45,72],[78,68],[25,60]];
  positions.forEach((pos,i)=>{
    const target=grid.children[i%grid.children.length];
    const b=document.createElement('button');
    b.className='hidden-heart'; b.textContent='💖';
    b.style.left=pos[0]+'%';b.style.top=pos[1]+'%';
    b.onclick=()=>{
      b.remove();found++;
      document.getElementById('huntStatus').textContent=`${found} of 5 hearts found`;
      if(found===5)setTimeout(()=>goTo('quiz'),600);
    };
    target.appendChild(b);
  });
}

const quiz=[
  {q:'What is AJ’s favorite thing about Tay?',a:['Her smile','Her heart','Her faith','All of the above']},
  {q:'What makes our time together special?',a:['The laughs','The memories','The comfort','All of it']},
  {q:'What is our next adventure?',a:['A random road trip','Cancún','Staying home','Still a surprise']}
];
let qIndex=0;
function renderQuiz(){
  const box=document.getElementById('quizBox');
  const item=quiz[qIndex];
  box.innerHTML=`<h3>${item.q}</h3>`+item.a.map(x=>`<button class="choice">${x}</button>`).join('');
  box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
    qIndex++;
    if(qIndex<quiz.length)renderQuiz();
    else goTo('gallery');
  });
}

let seen=0;
function revealNote(btn,text){
  document.getElementById('galleryNote').textContent=text;
  if(!btn.classList.contains('seen')){
    btn.classList.add('seen');seen++;
    if(seen>=4)document.getElementById('galleryNext').classList.remove('hidden');
  }
}

function finishGame(){
  goTo('final');
  const symbols=['💖','✨','🌸','❤️','🌴'];
  for(let i=0;i<90;i++){
    const e=document.createElement('div');
    e.className='sparkle';
    e.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    e.style.left=Math.random()*100+'vw';
    e.style.fontSize=(12+Math.random()*18)+'px';
    e.style.animationDuration=(3+Math.random()*3)+'s';
    e.style.animationDelay=(Math.random()*.8)+'s';
    document.getElementById('sparkles').appendChild(e);
    setTimeout(()=>e.remove(),7000);
  }
}
