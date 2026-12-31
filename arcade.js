/* 놀이터 공통: 게임 고르기, 점수판, 말하기 버튼, 결과, 그림 도구.
   코인, 영어 단계, 타이머, 목소리, 미션은 index.html의 것을 함께 씀 */
const GAMES=[];
/* 아이템 그림: 가운데가 0,0 이고 반지름 50 안에 그림 */
const ITEMART={
 bomb:['#ffb3c4',g=>{inked(g,'#4a4458',()=>g.arc(-3,7,24,0,TAU));g.beginPath();g.moveTo(12,-12);g.quadraticCurveTo(18,-30,30,-24);g.stroke();g.fillStyle='#ffc93c';g.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10,r=i%2?5:12;g.lineTo(31+Math.cos(a)*r,-24+Math.sin(a)*r)}g.closePath();g.fill();g.fillStyle='#ffffff90';ball(g,-12,-1,6)}],
 snow:['#bfe9fb',g=>{g.strokeStyle='#2f7bb8';g.lineWidth=6;for(let i=0;i<3;i++){g.save();g.rotate(i*Math.PI/3);g.beginPath();g.moveTo(0,-31);g.lineTo(0,31);for(const q of[-1,1]){g.moveTo(-9,q*27);g.lineTo(0,q*17);g.lineTo(9,q*27)}g.stroke();g.restore()}}],
 glasses:['#d9f2c0',g=>{g.lineWidth=6;for(const q of[-16,16])inked(g,'#ffffffc0',()=>g.arc(q,3,13,0,TAU),6);g.beginPath();g.moveTo(-4,1);g.quadraticCurveTo(0,-4,4,1);g.moveTo(-29,0);g.lineTo(-35,-10);g.moveTo(29,0);g.lineTo(35,-10);g.stroke();g.fillStyle=INK;ball(g,-14,4,5);ball(g,18,4,5)}],
 wand:['#d9c9fb',g=>{g.lineWidth=14;g.beginPath();g.moveTo(-25,28);g.lineTo(6,-3);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=7;g.beginPath();g.moveTo(-25,28);g.lineTo(6,-3);g.stroke();g.strokeStyle=INK;g.lineWidth=4;star5(g,13,-11,21)}],
 star:['#fff3b8',g=>{g.lineWidth=5;star5(g,0,0,34);Arc.text(g,'x2',0,3,22,INK,null)}],
 heart:['#ffe1ea',g=>{inked(g,'#f2668b',()=>{g.moveTo(0,30);g.bezierCurveTo(-56,-6,-24,-44,0,-15);g.bezierCurveTo(24,-44,56,-6,0,30)});g.fillStyle='#ffffff90';ball(g,-14,-10,6)}],
 shield:['#fffaf0',g=>inked(g,'#3568c9',()=>{g.moveTo(0,-32);g.lineTo(27,-20);g.quadraticCurveTo(26,18,0,34);g.quadraticCurveTo(-26,18,-27,-20);g.closePath()})],
 rocket:['#a9c8ff',g=>{g.rotate(.6);inked(g,'#ffb03a',()=>{g.moveTo(-9,18);g.lineTo(0,38);g.lineTo(9,18);g.closePath()});for(const q of[-1,1])inked(g,'#e8475f',()=>{g.moveTo(q*11,2);g.lineTo(q*23,22);g.lineTo(q*9,18);g.closePath()});inked(g,'#fffaf0',()=>{g.moveTo(0,-37);g.quadraticCurveTo(20,-12,11,19);g.lineTo(-11,19);g.quadraticCurveTo(-20,-12,0,-37)});inked(g,'#6cc4ea',()=>g.arc(0,-7,7,0,TAU))}],
 magnet:['#d5ece2',g=>{g.lineCap='butt';for(const[c,w]of[[INK,24],['#e8475f',15]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-18,-24);g.lineTo(-18,4);g.arc(0,4,18,Math.PI,0,true);g.lineTo(18,-24);g.stroke()}g.fillStyle='#fffaf0';g.fillRect(-25.500,-25,15,11);g.fillRect(10.500,-25,15,11)}],
 gift:['#ffd9a8',g=>{inked(g,'#9775fa',()=>g.rect(-26,-10,52,36));inked(g,'#b49bff',()=>g.rect(-31,-20,62,14));g.fillStyle='#ffc93c';g.fillRect(-6,-20,12,46);for(const q of[-1,1])inked(g,'#ffc93c',()=>g.ellipse(q*11,-28,11,7,q*.4,0,TAU))}],
 clock:['#ffe58a',g=>{inked(g,'#fffaf0',()=>g.arc(0,0,30,0,TAU));g.lineWidth=5;g.beginPath();g.moveTo(0,-19);g.lineTo(0,0);g.lineTo(13,8);g.stroke()}],
 giant:['#c5f0a8',g=>{g.lineWidth=5;inked(g,'#ff8a3a',()=>{g.moveTo(0,-34);g.lineTo(27,-4);g.lineTo(12,-4);g.lineTo(12,30);g.lineTo(-12,30);g.lineTo(-12,-4);g.lineTo(-27,-4);g.closePath()})}],
 rain:['#ffd6e2',g=>{for(const[x,y,c]of[[-16,-14,'#9ad46a'],[14,-20,'#fffaf0'],[0,6,'#ff8fb0'],[-20,20,'#ffd43b'],[22,16,'#b48be8']])inked(g,c,()=>g.arc(x,y,11,0,TAU),4)}],
 ghost:['#b9b3e8',g=>{inked(g,'#fffaf0',()=>{g.moveTo(-23,28);g.lineTo(-23,-6);g.arc(0,-6,23,Math.PI,0);g.lineTo(23,28);g.lineTo(12,19);g.lineTo(0,28);g.lineTo(-12,19);g.closePath()});g.fillStyle=INK;ball(g,-9,-6,4);ball(g,9,-6,4);g.beginPath();g.ellipse(0,6,5,7,0,0,TAU);g.fill()}]};
const star5=(g,x,y,r)=>inked(g,'#ffc93c',()=>{for(let i=0;i<10;i++){const a=i*TAU/10-Math.PI/2,q=i%2?r*.48:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()});
const itemPics={},itemPic=k=>itemPics[k]=itemPics[k]||sprite(120,g=>{g.lineJoin=g.lineCap='round';g.strokeStyle=INK;g.lineWidth=5;inked(g,ITEMART[k][0],()=>g.arc(0,0,50,0,TAU));g.lineWidth=4.5;g.strokeStyle=INK;g.save();ITEMART[k][1](g);g.restore()});
Arc=(()=>{
  const A={on:false,game:null,hold:false,music:false,t:0,bits:[],floats:[],bonus:0,top:90,bot:90};
  /* 게임 고르기 화면 */
  A.menu=()=>{
    A.stop();goHome();show('home',false);mode='menu';paint();
    const l=[{id:'snake',name:'꿀떡뱀',desc:'먹고 커져서 보스를 이겨요',icon:snakeIcon,go:()=>{show('menu',false);goHome()}},...GAMES.map(q=>({...q,go:()=>gate(()=>A.start(q))}))];
    $('games').replaceChildren(...l.map(q=>{const b=document.createElement('button'),c=shopPic('g'+q.id,360,220,g=>{g.lineJoin=g.lineCap='round';q.icon(g,360,220)});const n=document.createElement('b');n.textContent=q.name;const d=document.createElement('small');d.textContent=q.desc;b.dataset.game=q.id;b.append(c,n,d);b.onclick=()=>{wake();sfx.pop();q.go()};return b}));
    $('menuCoin').textContent=save.coins;$('menuLv').textContent=`영어 ${LV()+1}단계`;show('menu',true);$('menu').scrollTop=0;show('resumeBtn',!!resumeRun);if(resumeRun)$('resumeBtn').textContent=`꿀떡뱀 이어 하기 (크기 ${resumeRun.lv})`;tick();
  };
  A.stop=()=>{A.clearItem();A.unhear();hush();if(A.game&&A.game.end)A.game.end();A.on=false;A.game=null;show('arc',false);show('aOver',false);show('aPick',false);for(const i of['qz','cd'])if($(i))show(i,false)};
  A.start=q=>{
    if(A.game&&A.game.end)A.game.end();loadG();loadVox(LV());wake();A.q=q;A.on=true;A.hold=false;A.bits=[];A.floats=[];A.bonus=0;A.t=0;A.buffs={};A.used=0;itT=rand(6,9);A.clearItem();buffs();A.music=!!q.music;mode='arc';letGo();
    for(const i of['menu','home','hud','aOver','overSheet'])show(i,false);show('arc',true);A.ask('','');A.score('');A.hearts(0);A.act(null);A.unhear();show('aSay',false);
    fitArc();A.game=q.make(A);if(A.game.size)A.game.size();
  };
  const fitArc=()=>{const s=H<520;A.top=s?64:W<600?146:92;A.bot=s?66:96};
  addEventListener('resize',()=>{if(A.on){fitArc();A.game&&A.game.size&&A.game.size()}});
  /* 위쪽 문제 칸 */
  let heard='';
  A.ask=(en,ko,say,quiet)=>{$('aEn').textContent=en;$('aKo').textContent=ko;heard=say||en;show('aHear',!!heard);$('aAsk').classList.toggle('long',en.length>34);show('aAsk',!!(en||ko));if(heard&&!quiet)voice(heard)};
  A.reveal=en=>{$('aEn').textContent=en;$('aAsk').classList.toggle('long',en.length>34)};
  $('aHear').onclick=()=>{wake();if(!A.hold)voice(heard)};
  A.score=t=>{$('aScore').textContent=t;show('aScore',t!=='')};
  A.hearts=n=>{$('aHearts').innerHTML='<svg width="22" height="20" viewBox="0 0 22 20"><path d="M11 19C-7 7 4-4 11 4c7-8 18 3 0 15z" fill="#f2668b" stroke="#3a1f3d" stroke-width="2"/></svg>'.repeat(n);$('aHearts').setAttribute('aria-label',`하트 ${n}개`);show('aHearts',n>0)};
  A.undo=f=>{show('aUndo',!!f);$('aUndo').onclick=()=>{if(f&&mode==='arc'&&!A.hold)f()}};
  A.act=(label,f)=>{A.undo(null);show('aBtn',!!label);if(label){$('aBtn').textContent=label;$('aBtn').onclick=()=>{if(mode==='arc'&&!A.hold)f()}}};
  let toastT=0;A.toast=(s,sec=2)=>{$('aToast').classList.remove('item');$('aToast').textContent=s;$('aToast').classList.add('show');toastT=sec};
  /* 따라 말하기 버튼: 안 해도 되지만 하면 코인을 더 받음 */
  let sayWord='',sayT=0;
  A.say=(t,ko='',sec=7)=>{if(!micOK)return;A.unhear();sayWord=t;sayT=sec+4;$('aSayT').textContent=t;$('aSayK').textContent=ko||'눌러서 따라 말하면 코인 +2';$('aSay').className='';show('aSay',true)};
  A.unhear=()=>{if(A.hold){stopEar();A.hold=false}$('aSay').classList.remove('on')};
  A.noSay=()=>{A.unhear();show('aSay',false)};
  $('aSay').onclick=()=>{
    if(mode!=='arc'||A.hold||$('aSay').className==='ok')return;wake();const w=sayWord;A.hold=true;$('aSay').className='on';$('aSayK').textContent='천천히 말해요. 듣고 있어요!';let ok=false;const lim=[.6,.65,.7,.7][LV()];
    listen(all=>ok=all.some(h=>score(h,w)>=lim),(h,err)=>{A.hold=false;if(w!==sayWord||!A.on)return;
      if(ok){$('aSay').className='ok';$('aSayK').textContent='잘했어요! 코인 +2';A.bonus+=2;sfx.item();sayT=1.4}
      else{$('aSay').className='';if(BLOCK.includes(err)){micOK=false;show('aSay',false);A.toast('마이크가 꺼졌어요');return}$('aSayK').textContent=h?`"${h}"로 들렸어요. 한 번 더!`:'잘 안 들렸어요. 한 번 더!';sayT=10}});
  };
  /* 떠다니는 아이템: 게임이 G.items={이름:[한글 효과, 쓰기]} 를 주면 가끔 나타나고, 누르면 씀 */
  let itT=9,it=null;const itB=$('aItem'),itC=itB.getContext?itB:itB.querySelector('canvas');
  A.buffs={};A.has=k=>A.buffs[k]>0;A.give=(k,t)=>{A.buffs[k]=Math.max(A.buffs[k]||0,t);buffs()};A.spend=k=>{A.buffs[k]=0;buffs()};
  let bKey='';const buffs=()=>{$('arc').classList.toggle('two',!!$('turns')&&!$('turns').hidden);const l=Object.keys(A.buffs).filter(k=>A.buffs[k]>0),key=l.join();if(key!==bKey){bKey=key;$('aBuff').replaceChildren(...l.map(k=>{const s=document.createElement('span'),c=document.createElement('canvas'),b=document.createElement('b');c.width=c.height=72;c.getContext('2d').drawImage(itemPic(k),0,0,72,72);s.append(c,b);s.dataset.k=k;return s}))}for(const s of $('aBuff').children){const t=A.buffs[s.dataset.k];s.lastChild.textContent=t>90?'':Math.ceil(t)}show('aBuff',l.length>0)};
  A.item=(k,x,y)=>{const f=A.game&&A.game.items&&A.game.items[k];if(!f)return;const e=ITEMSAY[k];sfx.item();tone(700,1400,.18,'triangle',.1);A.puff(x,y,[ITEMART[k][0],'#ffc93c','#fffaf0'],16,260);A.toast('',2.2);{const b=document.createElement('b'),t=document.createElement('span');b.textContent=e[0];b.lang='en';t.textContent=f[0];$('aToast').replaceChildren(b,t);$('aToast').classList.add('item');$('aToast').dataset.g=A.q.id}voice(e[0]);A.used=(A.used||0)+1;f[1](x,y)};
  A.clearItem=()=>{it=null;later=null;show('aItem',false)};
  itB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(mode!=='arc'||A.hold||locked||!it)return;wake();const q=it;A.clearItem();itT=rand(13,20);if(A.game.ready&&!A.game.ready()){later=q.k;sfx.item();A.puff(q.x,q.y,'#ffc93c',12,220)}else A.item(q.k,q.x,q.y)});let later=null;
  const itemStep=dt=>{const G=A.game;for(const k in A.buffs)if(A.buffs[k]>0&&A.buffs[k]<90){A.buffs[k]-=dt;if(A.buffs[k]<=0)A.buffs[k]=0}buffs();if(!G.items||G.noFloat){return}if(later&&G.ready()){const k=later;later=null;A.item(k,W/2,H*.42);return}
    if(!it){if((itT-=dt)<=0&&(!G.ready||G.ready())){const l=Object.keys(G.items).filter(k=>!A.has(k)&&(!G.can||G.can(k)));if(!l.length){itT=4;return}let k=pick(l);if(l.length>1)while(k===A.lastItem)k=pick(l);A.lastItem=k;const d=Math.random()<.5?1:-1;it={k,d,x:d>0?-50:W+50,y0:A.top+(H-A.top-A.bot)*rand(.16,.5),y:0,t:0};const c=itC.getContext('2d');c.clearRect(0,0,150,150);c.drawImage(itemPic(k),0,0,150,150);itB.setAttribute('aria-label',G.items[k][0]);show('aItem',true)}}
    if(it){it.t+=dt;it.x+=it.d*(W+100)/8.5*dt;it.y=it.y0+Math.sin(it.t*2.6)*22;itB.style.transform=`translate(${it.x-37}px,${it.y-37}px) rotate(${Math.sin(it.t*3)*8}deg)`;if(it.x<-60||it.x>W+60){A.clearItem();itT=rand(9,14)}}};
  /* 하트를 다 쓰면 영어 미션을 말로 통과해야 이어 함 */
  A.mission=(pass,quit)=>{A.noSay();if(!micOK){quit();return}hush();openMission(1,()=>{mode='arc';show('arc',true);pass()},()=>{mode='arc';show('arc',true);quit()});show('arc',false)};
  A.finish=({stars,title,text,score:sc,unit,more})=>{
    if(mode==='over')return;A.noSay();A.act(null);mode='over';A.clearItem();const id='g_'+A.q.id,old=save.best[id]||0,rec=sc>old;if(rec)save.best[id]=sc;const c=Math.round((8+stars*9+(more||0))*purse())+A.bonus;save.coins+=c;save.xp+=10+stars*5;store();
    $('aTitle').textContent=title||['다시 해 볼까요?','잘했어요!','아주 잘했어요!','최고예요!'][stars];$('aText').textContent=text||'';$('aStars').innerHTML=[1,2,3].map(i=>`<svg width="58" height="56" viewBox="-30 -30 60 58"><path d="M0-26 8-9 26-7 13 6 16 24 0 15-16 24-13 6-26-7-8-9Z" fill="${i<=stars?'#ffc93c':'#e9dfd0'}" stroke="#3a1f3d" stroke-width="4" stroke-linejoin="round"/></svg>`).join('');$('aStars').setAttribute('aria-label',`별 ${stars}개`);
    $('aNum').textContent=sc;$('aUnit').textContent=unit;$('aBest').textContent=save.best[id];$('aCoin').textContent=c;$('aLv').textContent=`영어 ${LV()+1}단계 바꾸기`;show('arc',false);show('aOver',true);if(stars)sfx.win();
  };
  $('aAgain').onclick=()=>gate(()=>A.start(A.q));$('aMenu').onclick=$('homeMenu').onclick=$('overMenu').onclick=()=>A.menu();$('aLv').onclick=()=>openLevel(()=>{$('aLv').textContent=`영어 ${LV()+1}단계 바꾸기`});
  $('aPause').onclick=()=>pause();$('menuLv').onclick=()=>openLevel(()=>{$('menuLv').textContent=`영어 ${LV()+1}단계`});$('menuBook').onclick=openBook;$('menuTime').onclick=()=>$('timeBtn').onclick();
  /* 고르기 창 */
  A.choose=(title,list,cb)=>{mode='arcwait';$('aPickT').textContent=title;$('aPicks').replaceChildren(...list.map((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{show('aPick',false);mode='arc';sfx.pop();cb(i)};return b}));show('aPick',true)};
  /* 손가락 */
  const at=(e,k)=>{if(mode!=='arc'||A.hold||locked||!A.game)return;const f=A.game[k];if(f)f(e.clientX,e.clientY,e)};
  cv.addEventListener('pointerdown',e=>{if(mode==='arc'){e.preventDefault();wake()}at(e,'down')});addEventListener('pointermove',e=>at(e,'move'));addEventListener('pointerup',e=>at(e,'up'));
  A.step=dt=>{
    if(toastT>0&&(toastT-=dt)<=0)$('aToast').classList.remove('show');if(A.hold)return;A.t+=dt;if(sayT>0&&(sayT-=dt)<=0)show('aSay',false);
    if(A.game){itemStep(dt);if(A.game)A.game.step(dt)}
    for(const b of A.bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=500*dt;b.t-=dt}A.bits=A.bits.filter(b=>b.t>0);for(const f of A.floats){f.y-=46*dt;f.t-=dt}A.floats=A.floats.filter(f=>f.t>0);
  };
  A.puff=(x,y,col,n=12,sp=220)=>{if(calm)n=Math.min(n,4);for(let i=0;i<n;i++){const a=rand(0,TAU),v=rand(.3,1)*sp;A.bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:rand(.35,.75),c:Array.isArray(col)?pick(col):col,r:rand(3,8)})}};
  A.float=(x,y,s,size=26)=>A.floats.push({x:clamp(x,60,W-60),y,s,size,t:1.3});
  A.draw=()=>{
    const g=cx;g.setTransform(DPR,0,0,DPR,0,0);g.lineJoin=g.lineCap='round';if(A.game)A.game.draw(g);
    for(const b of A.bits){g.globalAlpha=clamp(b.t*3,0,1);g.fillStyle=b.c;ball(g,b.x,b.y,b.r)}g.globalAlpha=1;for(const f of A.floats){g.globalAlpha=clamp(f.t*2,0,1);A.text(g,f.s,f.x,f.y,f.size)}g.globalAlpha=1;
  };
  A.font=s=>`${s}px Jua,"Apple SD Gothic Neo","Malgun Gothic",sans-serif`;
  A.text=(g,s,x,y,size,fill='#fffaf0',line=INK)=>{g.font=A.font(size);g.textAlign='center';g.textBaseline='middle';if(line){g.lineWidth=size*.26;g.strokeStyle=line;g.strokeText(s,x,y)}g.fillStyle=fill;g.fillText(s,x,y)};
  A.fit=(g,s,w,max)=>{g.font=A.font(max);const m=g.measureText(s).width;return m>w?Math.max(11,max*w/m):max};
  /* 낱말 그림은 한 번 그려 두고 씀 */
  const pics={};A.pic=(g,w,x,y,s)=>{const c=pics[w]=pics[w]||(FOOD[w]?foodPic(w):pic('word',w));g.drawImage(c,x-s/2,y-s/2,s,s)};
  const foodPic=w=>{const c=document.createElement('canvas');c.width=c.height=200;const g=c.getContext('2d');g.lineJoin=g.lineCap='round';food(g,w,100,100,170);return c};
  return A;
})();

/* ---------- 그림 도구 ---------- */
const inked=(g,fill,path,lw)=>{g.beginPath();path();g.fillStyle=fill;g.fill();if(lw!==0){g.lineWidth=lw||g.lineWidth;g.strokeStyle=INK;g.stroke()}};
/* 과일 가게 과일. s는 지름 */
const FOOD={
 apple(g){inked(g,'#e8475f',()=>{g.moveTo(0,-26);g.bezierCurveTo(-52,-46,-52,34,-16,42);g.quadraticCurveTo(0,36,16,42);g.bezierCurveTo(52,34,52,-46,0,-26)});g.fillStyle='#ffffff80';g.beginPath();g.ellipse(-22,-8,6,12,.4,0,TAU);g.fill();g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(0,-40,7,-46);g.stroke();inked(g,'#5bb36a',()=>g.ellipse(18,-41,13,6,-.4,0,TAU))},
 banana(g){inked(g,'#ffd43b',()=>{g.moveTo(-34,-36);g.quadraticCurveTo(-32,34,38,26);g.quadraticCurveTo(46,20,40,12);g.quadraticCurveTo(0,14,-18,-38);g.closePath()});g.lineWidth=3;g.beginPath();g.moveTo(-26,-28);g.quadraticCurveTo(-16,20,34,20);g.stroke();inked(g,'#8a5a2b',()=>g.rect(-35,-44,17,9),4)},
 orange(g){inked(g,'#f39a2d',()=>g.arc(0,4,38,0,TAU));g.fillStyle='#ffffff80';g.beginPath();g.ellipse(-15,-10,10,6,-.6,0,TAU);g.fill();g.fillStyle='#d97a12';for(const[x,y]of[[8,14],[-8,22],[18,-2]]){ball(g,x,y,2.4)}inked(g,'#2f8f55',()=>g.ellipse(9,-36,14,6,-.35,0,TAU))},
 strawberry(g){inked(g,'#ef4f63',()=>{g.moveTo(0,46);g.bezierCurveTo(-58,8,-40,-34,0,-22);g.bezierCurveTo(40,-34,58,8,0,46)});g.fillStyle='#ffe58a';for(const[x,y]of[[-18,-4],[14,-6],[0,12],[-10,24],[14,20],[26,4],[-28,8]]){g.beginPath();g.ellipse(x,y,2.6,4,0,0,TAU);g.fill()}inked(g,'#43a06b',()=>{for(let i=0;i<11;i++){const a=Math.PI+i*Math.PI/10,r=i%2?26:10;g.lineTo(Math.cos(a)*r*1.1,-24+Math.sin(a)*r*.6+(i%2?0:10))}g.closePath()})},
 watermelon(g){inked(g,'#2f8f55',()=>{g.arc(0,-14,46,0,Math.PI);g.closePath()});g.fillStyle='#d5f0c0';g.beginPath();g.arc(0,-13,39,0,Math.PI);g.fill();g.fillStyle='#f0566c';g.beginPath();g.arc(0,-13,34,0,Math.PI);g.fill();g.fillStyle=INK;for(const[x,y]of[[-16,-3],[0,-4],[16,-3],[-8,8],[8,8]]){g.beginPath();g.ellipse(x,y,2.4,4,0,0,TAU);g.fill()}},
 peach(g){inked(g,'#ffb199',()=>{g.moveTo(0,-26);g.bezierCurveTo(-54,-40,-48,36,0,42);g.bezierCurveTo(48,36,54,-40,0,-26)});g.fillStyle='#ff8f8f90';ball(g,16,8,18);g.lineWidth=3;g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(-10,2,-2,24);g.stroke();g.lineWidth=5;inked(g,'#5bb36a',()=>g.ellipse(-15,-34,15,7,.5,0,TAU));inked(g,'#5bb36a',()=>g.ellipse(15,-34,15,7,-.5,0,TAU))},
 pear(g){inked(g,'#c5d94a',()=>{g.moveTo(0,-34);g.bezierCurveTo(-24,-34,-12,-6,-28,6);g.bezierCurveTo(-46,40,-14,46,0,44);g.bezierCurveTo(14,46,46,40,28,6);g.bezierCurveTo(12,-6,24,-34,0,-34)});g.fillStyle='#ffffff80';g.beginPath();g.ellipse(-16,18,5,10,.2,0,TAU);g.fill();g.beginPath();g.moveTo(0,-34);g.lineTo(4,-47);g.stroke();inked(g,'#5bb36a',()=>g.ellipse(17,-41,11,5,-.2,0,TAU))},
 lemon(g){inked(g,'#ffe45c',()=>{g.moveTo(-46,4);g.quadraticCurveTo(-36,2,-30,-10);g.bezierCurveTo(-14,-36,18,-34,30,-10);g.quadraticCurveTo(36,2,46,4);g.quadraticCurveTo(36,8,30,18);g.bezierCurveTo(16,42,-16,40,-30,18);g.quadraticCurveTo(-36,8,-46,4)});g.fillStyle='#ffffffa0';g.beginPath();g.ellipse(-10,-10,10,5,-.5,0,TAU);g.fill()}};
function food(g,k,x,y,s){g.save();g.translate(x,y);g.scale(s/100,s/100);g.lineWidth=5;g.strokeStyle=INK;FOOD[k](g);g.restore()}
/* 동물 손님. s는 머리 크기, mood: 0 보통 1 기쁨 2 시무룩 */
const FUR={bear:'#b07a4c',cat:'#f5b04c',dog:'#f3d6a4',rabbit:'#ffffff',panda:'#ffffff',pig:'#ffb3c4',fox:'#ee8440',frog:'#8fce6a',tiger:'#ffb13d',penguin:'#3d4a6e'},SHIRT=['#e8475f','#3568c9','#43a06b','#ffc93c','#9775fa','#2c9aa8'];
function critter(g,k,x,y,s,mood=0,shirt=0,t=0,arms=0){
  g.save();g.translate(x,y);g.scale(s/100,s/100);g.lineWidth=5.5;g.strokeStyle=INK;const f=FUR[k],ear=fn=>{for(const q of[-1,1]){g.save();g.scale(q,1);fn();g.restore()}};
  // 몸
  inked(g,SHIRT[shirt%SHIRT.length],()=>{g.moveTo(-34,40);g.bezierCurveTo(-52,60,-54,96,-50,120);g.lineTo(50,120);g.bezierCurveTo(54,96,52,60,34,40);g.closePath()});
  ear(()=>{g.save();g.translate(44,64);g.rotate(arms?-2.3-Math.sin(t*9)*.25:-.25);inked(g,f,()=>g.roundRect(-9,0,18,44,9));g.restore()});
  // 귀
  if(k==='rabbit')ear(()=>{inked(g,f,()=>g.ellipse(20,-62,11,34,.12,0,TAU));g.fillStyle='#ffb3c4';g.beginPath();g.ellipse(20,-60,5,22,.12,0,TAU);g.fill()});
  else if(k==='cat'||k==='fox')ear(()=>inked(g,f,()=>{g.moveTo(16,-36);g.lineTo(44,-66);g.lineTo(48,-18);g.closePath()}));
  else if(k==='pig')ear(()=>inked(g,'#ff93ab',()=>{g.moveTo(14,-40);g.lineTo(44,-54);g.lineTo(42,-20);g.closePath()}));
  else if(k==='frog')ear(()=>inked(g,f,()=>g.arc(25,-38,17,0,TAU)));
  else if(k==='penguin'){}
  else if(k!=='dog')ear(()=>inked(g,k==='panda'?'#3b3547':f,()=>g.arc(36,-36,16,0,TAU)));
  inked(g,f,()=>g.ellipse(0,0,52,46,0,0,TAU));
  if(k==='dog')ear(()=>inked(g,'#b5713a',()=>g.ellipse(48,2,14,30,-.25,0,TAU)));
  if(k==='panda')ear(()=>{g.fillStyle='#3b3547';g.beginPath();g.ellipse(21,-4,13,16,.5,0,TAU);g.fill()});
  if(k==='penguin'){g.fillStyle='#fff';ear(()=>{g.beginPath();g.ellipse(17,8,22,26,0,0,TAU);g.fill()})}
  if(k==='fox'){g.fillStyle='#fff6e6';ear(()=>{g.beginPath();g.ellipse(24,22,22,17,-.4,0,TAU);g.fill()})}
  if(k==='tiger'){g.lineWidth=5;for(const q of[-12,0,12]){g.beginPath();g.moveTo(q,-43+Math.abs(q)*.2);g.lineTo(q*.8,-28);g.stroke()}ear(()=>{g.beginPath();g.moveTo(50,6);g.lineTo(37,8);g.moveTo(48,18);g.lineTo(36,17);g.stroke()})}
  if(k==='bear'||k==='tiger'||k==='dog'){g.fillStyle=k==='bear'?'#e6c49a':'#fff6e6';g.beginPath();g.ellipse(0,18,20,15,0,0,TAU);g.fill()}
  // 얼굴
  const ey=k==='frog'?-38:-4,ex=k==='frog'?25:20,bl=Math.sin(t*1.3+shirt*2)>.985;ear(()=>{g.fillStyle=k==='panda'?'#fff':INK;if(mood===1){g.strokeStyle=k==='panda'?'#fff':INK;g.lineWidth=5;g.beginPath();g.arc(ex,ey+3,7,Math.PI+.2,-.2);g.stroke();g.strokeStyle=INK}else if(bl){g.fillRect(ex-7,ey,14,3)}else{ball(g,ex,ey,6.5);g.fillStyle=k==='panda'?INK:'#fff';ball(g,ex+2,ey-2,k==='panda'?3:2.4)}g.fillStyle='#ff8fa680';ball(g,35,14,7)});
  g.lineWidth=4.5;if(k==='pig'){inked(g,'#ff93ab',()=>g.ellipse(0,14,15,11,0,0,TAU));g.fillStyle=INK;ball(g,-5,14,2.6);ball(g,5,14,2.6)}else if(k==='penguin')inked(g,'#f39a2d',()=>{g.moveTo(-9,8);g.lineTo(9,8);g.lineTo(0,19);g.closePath()});else if(k!=='frog'){g.fillStyle=INK;g.beginPath();g.ellipse(0,10,6,4.4,0,0,TAU);g.fill()}
  const my=k==='pig'?29:k==='penguin'?25:20;g.beginPath();if(mood===1){g.moveTo(-11,my);g.quadraticCurveTo(0,my+20,11,my);g.closePath();g.fillStyle='#c93b66';g.fill();g.stroke()}else if(mood===2){g.arc(0,my+11,8,Math.PI+.4,-.4);g.stroke()}else{g.arc(0,my-2,8,.3,Math.PI-.3);g.stroke()}
  g.restore();
}
function snakeIcon(g,w,h){g.fillStyle='#8fcab5';g.fillRect(0,0,w,h);g.fillStyle='#ffffff30';for(let x=0;x<w;x+=80)for(let y=(x/80%2)*55;y<h;y+=110)g.fillRect(x,y,80,55);const s=SKINS[save.skin],seg=[];for(let k=0;k<13;k++)seg.push({x:230-k*17,y:118+Math.sin(k*.6)*34});for(const[x,y,c]of[[300,60,'#ff9fb6'],[320,150,'#ffd43b'],[60,50,'#9ad46a']]){g.lineWidth=5;g.strokeStyle=INK;inked(g,c,()=>g.ellipse(x,y,15,13,0,0,TAU))}drawSnake(g,{x:248,y:112,a:-.15,r:30,look:s,seg,bulge:[],mouth:.7,blink:1,safe:0,magT:0})}
