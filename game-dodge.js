/* 9. 탄막 피하기: 총알 사이로 우주선을 움직여 글자를 차례로 모으면 별빛이 나가 대장을 맞힘 */
const DODGEW=[null,null,null,rows(`adventure|모험
treasure|보물
dinosaur|공룡
butterfly|나비
universe|우주
champion|우승자
mountain|산
science|과학
library|도서관
elephant|코끼리
password|비밀번호
festival|축제
volcano|화산
gravity|중력
museum|박물관
captain|선장
thunder|천둥
diamond|다이아몬드
mystery|수수께끼
victory|승리`)];
GAMES.push({id:'dodge',name:'탄막 피하기',desc:'총알을 피하며 글자를 모아요',music:true,
 icon(g,w,h){g.fillStyle='#1f2a5c';g.fillRect(0,0,w,h);g.fillStyle='#fff3c4';for(let i=0;i<24;i++)ball(g,(i*97)%w,(i*61)%h,1.8);g.lineWidth=4;g.strokeStyle=INK;for(let r=0;r<3;r++)for(let i=0;i<11;i++){const a=.35+i*.25+r*.12,q=62+r*44,x=180+Math.cos(a)*q,y=40+Math.sin(a)*q;if(Math.hypot(x-180,y-172)<44)continue;shot9(g,x,y,8,['#ff6f91','#ffd43b','#6fd3ff'][r])}ufo(g,180,40,40,'#9a6be0',0);ship9(g,180,176,30,0)},
 make(A){
  const l=LV(),EASE=[.6,.8,1,1.12][l],MAXH=[5,4,3,3][l],COL=['#ff6f91','#ffd43b','#6fd3ff','#9be36f','#ff9d4d'],BCOL=['#9a6be0','#43a06b','#e8475f','#2c9aa8','#f39a2d'],BN=['보라 우주선','초록 우주선','빨강 우주선','바다 우주선','황금 우주선'];
  let F={},u=1,stage=1,st=0,P={x:0,y:0,inv:0,tilt:0},Z=[],Ls=[],Tk=[],K=[],boss={x:0,y:0,t:0,hit:0},hp=MAXH,bub=2,words=3,wi=0,word='',mean='',got=[],T=0,letT=1,itT=9,pt=[],pats=[],drag=null,score=0,graze=0,over=false,used=0,FX=[],todo=null,hits=0,wt=0,restT=0;
  function size(){const o=F.w?{...F}:null;F.w=Math.min(W,W>H?H*1.25:560);F.x=(W-F.w)/2;F.y=0;F.h=H;u=Math.sqrt(F.w*F.h)/560;F.top=A.top+(W>H?40:64)*u;if(o){const m=q=>{q.x=F.x+(q.x-o.x)/o.w*F.w;q.y=q.y/o.h*F.h};m(P);for(const q of[...Z,...Tk,...K])m(q);Ls=[]}else{P.x=W/2;P.y=H*.78}boss.y=F.top}
  function begin(s){stage=s;words=s<3?3:s<7?4:5;st=1;A.hearts(hp);hud();A.toast(`${s}단계 ${BN[(s-1)%5]}`,1.6);sfx.boss();next()}
  const hud=()=>A.score(`${score}점`);
  function next(){let w;if(l===3)w=fresh('dodge',DODGEW[3]);else{const L=l<2?HOPS[l]:Object.keys(WORDS).filter(x=>x.length>4&&x.length<9&&/^[a-z]+$/.test(x));const x=fresh('dodge',L.map(q=>[q]))[0];w=[x,WORDS[x]||'']}
   word=w[0];mean=w[1];got=[...word].map(()=>true);const n=l<2?word.length:Math.min(word.length,l===2?3:4),ix=mix([...word].map((_,i)=>i));for(const i of l<2?[...word].map((_,i)=>i):ix.slice(0,n))got[i]=false;ask(true);Tk=[];letT=1.2;
   const S=[[['ring'],['rain'],['ring','rain']],[['fan'],['wall'],['fan','wall']],[['spiral'],['rain','fan'],['spiral','fan'],['spiral','wall']],[['flower'],['fan','rain'],['flower','fan'],['flower','ring']],[['laser'],['laser','ring'],['spiral','fan'],['laser','flower']]][(stage-1)%5];pats=[...S[Math.min(wi,S.length-1)]];if(stage>5&&pats.length<3)pats.push(pick(['rain','fan','ring','wall','side']));pt=pats.map((_,i)=>({k:pats[i],t:1.2+i*.7,n:0,a:rand(0,6)}))}
  const need=()=>got.indexOf(false),ask=v=>{A.ask([...word].map((c,i)=>got[i]?c.toUpperCase():i===need()?'?':'_').join(' '),l<2?`${mean}: ${word.toUpperCase()}`:`${mean}, 빈 글자를 모아요`,word,!v)};
  const sh=(x,y,a,v,c,o={})=>{if(Z.length<420)Z.push({x,y,vx:Math.cos(a)*v*u,vy:Math.sin(a)*v*u,c,r:6.5*u,g:0,t:0,...o})};
  const dens=()=>EASE*(l?1.28:1.05)*(1+(stage-1)*.055+wi*.06);
  function fire(q,dt){q.t-=dt;if(q.t>0)return;const D=dens(),x=boss.x,y=boss.y,a=Math.atan2(P.y-y,P.x-x),v=118*(.8+EASE*.2)*(1+(stage-1)*.03);q.n++;tone(520,320,.04,'sine',.015);
   if(q.k==='ring'){q.t=1.75/D;const n=Math.round(15*D);q.a+=.2;for(let i=0;i<n;i++)sh(x,y,q.a+i*TAU/n,v,COL[q.n%5])}
   else if(q.k==='fan'){q.t=1.35/D;const n=Math.round(2+1.6*D)*2-1;for(let i=0;i<n;i++)sh(x,y,a+(i-(n-1)/2)*.2,v*1.35,'#ff6f91')}
   else if(q.k==='rain'){q.t=.19/D;sh(F.x+rand(.02,.98)*F.w,A.top-10,Math.PI/2+rand(-.12,.12),v*rand(.85,1.3),'#6fd3ff')}
   else if(q.k==='spiral'){q.t=.135/D;q.a+=.37;for(let i=0;i<2;i++)sh(x,y,q.a+i*Math.PI,v,COL[i+1])}
   else if(q.k==='wall'){q.t=2.7/D;const n=Math.round(F.w/(30*u)),gap=clamp((q.lg===undefined?n/2:q.lg)+pick([-1,1])*rand(2,4),1,n-5)|0,w=4-(l>2?1:0)+(l?0:1);q.lg=gap;for(let i=0;i<=n;i++)if(i<gap||i>=gap+w)sh(F.x+i*F.w/n,A.top-10,Math.PI/2,v*.8,'#ff9d4d')}
   else if(q.k==='flower'){q.t=1.5/D;const n=Math.round(11*D);for(let i=0;i<n;i++)for(const s of[-1,1])sh(x,y,i*TAU/n+q.n*.13,v*.95,s>0?'#ff6f91':'#9be36f',{w:s*.55})}
   else if(q.k==='side'){q.t=.75/D;const s=pick([-1,1]);sh(s<0?F.x:F.x+F.w,rand(F.top+60*u,H*.95),s<0?rand(-.2,.2):Math.PI+rand(-.2,.2),v*.85,'#9be36f')}
   else if(q.k==='laser'){q.t=2.3/D;const n=stage>5?2:1;for(let i=0;i<n;i++)Ls.push({x:clamp(i?rand(F.x+30,F.x+F.w-30):P.x+rand(-20,20),F.x+24,F.x+F.w-24),t:0,w:30*u})}}
  function hit(){if(P.inv>0||!st||restT>0)return;if(A.has('shield')){A.spend('shield');P.inv=1.5;clear9(120*u);sfx.item();return}hp--;hits++;P.inv=[2.6,2.2,1.8,1.6][l];A.hearts(Math.max(0,hp));clear9(150*u);A.puff(P.x,P.y,['#ff6f91','#ffd43b'],20,300);tone(260,90,.3,'square',.1);
   if(hp<=0){st=0;drag=null;setTimeout(()=>{if(A.game!==G||over)return;A.mission(()=>{used++;hp=Math.max(2,MAXH-1);A.hearts(hp);Z=[];Ls=[];P.inv=3;bub=Math.max(1,bub);st=1;ask(false);A.toast('다시 출발!',1.3)},()=>end(false))},600)}}
  function clear9(r){for(const z of Z)if(Math.hypot(z.x-P.x,z.y-P.y)<r){z.off=true;if(Math.random()<.3)A.puff(z.x,z.y,z.c,1,60)}FX.push({k:'wave',x:P.x,y:P.y,r,t:.4})}
  function bubble(){if(!st||bub<=0||restT>0)return;bub--;clear9(2000);Ls=[];P.inv=Math.max(P.inv,1);sfx.gulp()}
  function complete(){score+=50+stage*5;wi++;boss.hit=1;Z.forEach(z=>A.bits.length<120&&A.puff(z.x,z.y,'#ffe14d',1,80));Z=[];Ls=[];Tk=[];FX.push({k:'beam',t:.8});sfx.win();voice(word);A.toast(cap(word)+'!',1.6);A.puff(boss.x,boss.y,['#ffc93c','#ff6f91','#fff'],30,360);hud();restT=1.7;
   if(wi>=words){st=2;restT=0;setTimeout(()=>{if(A.game===G)end(true)},1700);return}todo=()=>A.quiz('우주 정거장! 맞히면 도움을 받아요',v=>{if(v===2){if(hp<MAXH){hp++;A.hearts(hp);A.toast('하트 +1',1.3)}else{bub=Math.min(4,bub+1);A.toast('방울 +1',1.3)}}else if(v){A.give('shield',99);A.toast('방패를 얻었어요',1.3)}P.inv=1.5;next()})}
  function end(ok){if(over)return;over=true;const s=ok?used?1:hits<=1?3:2:wi>=2?1:0;if(ok)A.done('dodge',stage,s,10);score+=graze+(ok?hp*20:0);A.finish({stars:s,title:ok?`${stage}단계를 이겼어요!`:'',text:`낱말 ${wi}개를 모으고, 총알 ${graze}개를 아슬아슬하게 피했어요.${ok&&stage<10?' 다음 단계가 열렸어요!':''}`,score,unit:'점수',more:5+wi*2+stage})}
  const bb=()=>({x:F.x+F.w-50,y:H-54,r:36});
  const G={noFloat:true,rest(){drag=null},items:{shield:['한 번 막아 줘요!',()=>A.give('shield',99)],heart:['하트가 하나 늘었어요!',()=>{hp=Math.min(MAXH,hp+1);A.hearts(hp)}],snow:['총알이 느려져요!',()=>A.give('snow',7)],magnet:['글자가 따라와요!',()=>A.give('magnet',9)],bomb:['총알이 모두 터져요!',()=>{clear9(2000);Ls=[]}],gift:['방울을 하나 얻었어요!',()=>{bub=Math.min(4,bub+1)}]},
   peek:()=>({P,Z,Ls,Tk,K,F,u,boss,word,got,need,hp,bub,st,wi,words,stage,bubble,bb,restT}),size,
   step(dt){
    if(todo&&(restT-=dt)<=0){const f=todo;todo=null;restT=0;f();return}for(const f of FX)f.t-=dt;FX=FX.filter(f=>f.t>0);if(boss.hit>0)boss.hit-=dt;boss.t+=dt;boss.x=W/2+Math.sin(boss.t*.6)*F.w*.27;boss.y=F.top+Math.sin(boss.t*1.3)*7*u;P.tilt*=.88;if(st!==1||over)return;if(P.inv>0)P.inv-=dt;
    const kx=(keys.has('ArrowRight')||keys.has('d'))-(keys.has('ArrowLeft')||keys.has('a')),ky=(keys.has('ArrowDown')||keys.has('s'))-(keys.has('ArrowUp')||keys.has('w'));if(kx||ky)go(kx*300*u*dt,ky*300*u*dt);if(todo)return;T+=dt;
    for(const q of pt)fire(q,dt);const slow=A.has('snow')?.45:1;
    for(const z of Z){z.t+=dt;if(z.w){const c=Math.cos(z.w*dt*slow),s=Math.sin(z.w*dt*slow);[z.vx,z.vy]=[z.vx*c-z.vy*s,z.vx*s+z.vy*c];if(z.t>2.2)z.w=0}z.x+=z.vx*dt*slow;z.y+=z.vy*dt*slow;const d=Math.hypot(z.x-P.x,z.y-P.y);if(d<z.r*.75+4*u){z.off=true;hit();if(st!==1)break}else if(!z.g&&d<z.r+19*u){z.g=1;graze++;if(graze%5===0)tone(1400,1800,.04,'sine',.03)}}
    Z=Z.filter(z=>!z.off&&z.x>F.x-20&&z.x<F.x+F.w+20&&z.y>A.top-70&&z.y<H+20);
    for(const b of Ls){b.t+=dt*slow;if(b.t>1.05&&b.t<1.5&&Math.abs(P.x-b.x)<b.w*.42+3*u)hit()}Ls=Ls.filter(b=>b.t<1.65);if(st!==1)return;
    if((letT-=dt)<=0){const n=word[need()];if(n){const has=Tk.some(t=>t.c===n),dec=l>1&&Math.random()<.5&&has;letT=l>1?1.15:1.5;if(!has||dec){let c=n;if(dec)do c=pick([...'abcdefghilmnoprstuvwy']);while(word.includes(c));Tk.push({c,x:F.x+rand(.12,.88)*F.w,y:F.top+40*u,t:rand(0,6),x0:0})}}}
    for(const t of Tk){t.t+=dt;t.y+=74*u*dt;t.x+=Math.sin(t.t*2)*26*u*dt;const d=Math.hypot(t.x-P.x,t.y-P.y);if((A.has('magnet')||d<54*u)&&t.c===word[need()]){t.x+=(P.x-t.x)*dt*4;t.y+=(P.y-t.y)*dt*4}if(d<31*u){t.off=true;const i=need();if(t.c===word[i]){got[i]=true;score+=10;tone(600+i*80,900+i*80,.12,'triangle',.13);A.puff(t.x,t.y,'#ffe14d',10,200);hud();ask(false);if(need()<0){complete();return}voice(t.c.toUpperCase()+'.')}else{tone(240,200,.12,'triangle',.1);A.float(t.x,t.y-20,'이 글자는 아니에요',18)}}}Tk=Tk.filter(t=>!t.off&&t.y<H+30);
    if((itT-=dt)<=0){itT=rand(12,17);const L=Object.keys(G.items).filter(k=>!A.has(k)&&(k!=='heart'||hp<MAXH)&&(k!=='gift'||bub<4));K.push({k:pick(L),x:F.x+rand(.15,.85)*F.w,y:F.top+30*u,t:0})}for(const k of K){k.t+=dt;k.y+=62*u*dt;if(Math.hypot(k.x-P.x,k.y-P.y)<36*u){k.off=true;A.item(k.k,k.x,k.y)}}K=K.filter(k=>!k.off&&k.y<H+30)},
   down(x,y,e){if(!st)return;const b=bb();if(Math.hypot(x-b.x,y-b.y)<b.r+8){bubble();return}if(!drag)drag={id:e?e.pointerId:0,x,y}},move(x,y,e){if(!drag||e&&e.pointerId!==drag.id)return;go((x-drag.x)*1.25,(y-drag.y)*1.25);drag.x=x;drag.y=y},up(x,y,e){if(drag&&(!e||e.pointerId===drag.id))drag=null},
   draw(g){
    const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#141a40');k.addColorStop(1,['#3a2f7a','#1f5a5a','#6a2a4a','#1f4a7a','#6a4a1f'][(stage-1)%5]);g.fillStyle=k;g.fillRect(0,0,W,H);g.fillStyle='#fff3c4';for(let i=0;i<50;i++){g.globalAlpha=.25+i%4*.12;ball(g,(i*137.5)%W,(i*89.3+A.t*(14+i%5*12))%H,1+i%3*.6)}g.globalAlpha=1;if(F.w<W-4){g.fillStyle='#0b0e28a0';g.fillRect(0,0,F.x,H);g.fillRect(F.x+F.w,0,F.x+2,H)}
    for(const b of Ls){if(b.t<1.05){g.globalAlpha=.25+.25*Math.sin(b.t*26);g.fillStyle='#ff5f7f';g.fillRect(b.x-b.w/2,A.top-10,b.w,H);g.globalAlpha=1}else{const w=b.w*Math.min(1,(1.65-b.t)*6);g.fillStyle='#ff9fb6';g.fillRect(b.x-w/2,A.top-10,w,H);g.fillStyle='#fff';g.fillRect(b.x-w/4,A.top-10,w/2,H)}}
    for(const f of FX)if(f.k==='beam'){const w=Math.sin(f.t/.8*Math.PI)*34*u;g.lineCap='round';for(const[c,q]of[['#ffc93c',1],['#fffbe0',.5]]){g.strokeStyle=c;g.lineWidth=Math.max(1,w*q);g.beginPath();g.moveTo(P.x,P.y-20*u);g.lineTo(boss.x,boss.y);g.stroke()}}else{g.globalAlpha=f.t*2;g.strokeStyle='#bfe9fb';g.lineWidth=8;g.beginPath();g.arc(f.x,f.y,Math.min(f.r,W)*(1-f.t*1.6),0,TAU);g.stroke();g.globalAlpha=1}
    g.strokeStyle=INK;ufo(g,boss.x+(boss.hit>0&&!calm?Math.sin(A.t*60)*7:0),boss.y,34*u,st===2?'#8f8aa0':BCOL[(stage-1)%5],boss.hit>0?2:1);for(let i=0;i<words;i++)heart9(g,boss.x+(i-(words-1)/2)*17*u,boss.y-41*u,i<words-wi?5.5*u:0.01);
    for(const t of Tk){const y=t.y+Math.sin(t.t*4)*3,s=20*u,ok=l<2&&t.c===word[need()];g.lineWidth=3;g.strokeStyle=INK;if(ok){g.fillStyle='#ffe14d50';ball(g,t.x,y,s*1.6)}inked(g,'#fffaf0',()=>g.roundRect(t.x-s,y-s,s*2,s*2,8*u));A.text(g,t.c.toUpperCase(),t.x,y+1,28*u,'#c93b66',null)}
    for(const q of K)g.drawImage(itemPic(q.k),q.x-22*u,q.y-22*u,44*u,44*u);
    if(st!==2&&!(P.inv>0&&Math.floor(A.t*14)%2)){ship9(g,P.x,P.y,21*u,P.tilt,A.t);}if(A.has('shield')){g.strokeStyle='#8fc0ff';g.lineWidth=4;g.beginPath();g.arc(P.x,P.y,32*u,0,TAU);g.stroke()}
    for(const z of Z)shot9(g,z.x,z.y,z.r,z.c);if(st===1){g.fillStyle='#fff';ball(g,P.x,P.y,4.5*u);g.strokeStyle='#e8475f';g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,5.5*u,0,TAU);g.stroke()}
    if(st){const b=bb();g.globalAlpha=bub?.95:.4;g.lineWidth=4;g.strokeStyle='#dff5ff';g.fillStyle='#6fc3f0a0';g.beginPath();g.arc(b.x,b.y,b.r,0,TAU);g.fill();g.stroke();g.fillStyle='#fff';ball(g,b.x-12,b.y-14,6);A.text(g,'방울',b.x,b.y-2,18);A.text(g,'x'+bub,b.x,b.y+18,17,'#ffe14d');g.globalAlpha=1}
   }};
  function go(dx,dy){if(!st)return;P.x=clamp(P.x+dx,F.x+12,F.x+F.w-12);P.y=clamp(P.y+dy,F.top+20*u,H-16);P.tilt=clamp(P.tilt+dx*.03,-.5,.5)}
  size();A.stages('dodge','탄막 피하기','글자를 모두 모으면 별빛이 나가요. 가운데 하얀 점만 안 맞으면 돼요',10,begin);return G;
 }});
function shot9(g,x,y,r,c){g.fillStyle='#ffffff';ball(g,x,y,r*1.28);g.fillStyle=c;ball(g,x,y,r);g.fillStyle='#ffffffd0';ball(g,x,y,r*.42)}
function ship9(g,x,y,r,tilt,t=0){g.save();g.translate(x,y);g.rotate(tilt||0);g.scale(r/30,r/30);g.lineWidth=4.5;g.strokeStyle=INK;g.lineJoin='round';inked(g,'#ffb03a',()=>{g.moveTo(-8,22);g.lineTo(0,38+Math.sin(t*30)*5);g.lineTo(8,22);g.closePath()});for(const q of[-1,1])inked(g,'#3568c9',()=>{g.moveTo(q*10,0);g.lineTo(q*32,22);g.lineTo(q*9,20);g.closePath()});inked(g,'#fffaf0',()=>{g.moveTo(0,-36);g.quadraticCurveTo(18,-10,12,24);g.lineTo(-12,24);g.quadraticCurveTo(-18,-10,0,-36)});inked(g,'#6cc4ea',()=>g.arc(0,-13,6,0,TAU),3);g.restore()}
function ufo(g,x,y,r,c,mood){g.save();g.translate(x,y);g.scale(r/40,r/40);g.lineWidth=5;g.strokeStyle=INK;g.lineJoin='round';inked(g,'#bfe9fb',()=>{g.arc(0,-6,27,Math.PI,0);g.closePath()});g.fillStyle='#7bd66f';ball(g,0,-12,14);for(const q of[-1,1]){g.fillStyle='#fff';ball(g,q*6,-14,5);g.fillStyle=INK;if(mood===2){g.lineWidth=2;g.beginPath();g.moveTo(q*6-3,-17);g.lineTo(q*6+3,-11);g.moveTo(q*6+3,-17);g.lineTo(q*6-3,-11);g.stroke();g.lineWidth=5}else ball(g,q*6,-13,2.4)}inked(g,c,()=>g.ellipse(0,6,54,17,0,0,TAU));g.fillStyle='#ffe14d';for(const q of[-34,-12,12,34])ball(g,q,9,4);g.restore()}
