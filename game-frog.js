/* 3. 폴짝 개구리: 알파벳 연잎을 차례로 밟아 낱말을 완성함 */
GAMES.push({id:'frog',name:'폴짝 개구리',desc:'알파벳을 밟아 낱말을 만들어요',music:true,
 icon(g,w,h){g.fillStyle='#4fa9c9';g.fillRect(0,0,w,h);g.strokeStyle='#ffffff50';g.lineWidth=5;for(const[x,y]of[[40,40],[300,60],[160,190],[330,180]]){g.beginPath();g.arc(x,y,20,.3,2.4);g.stroke()}[['C',70,150],['A',180,110],['T',292,70]].forEach(([c,x,y])=>lily(g,x,y,46,c));froggy(g,70,140,34,0)},
 make(A){
  const N=4,l=LV(),pool=l<2?HOPS[l].map(w=>[w,WORDS[w]]):l===2?SPELL.filter(w=>w.length<9).map(w=>[w,WORDS[w]]):RIDDLE[3].map(r=>[r[1],r[4],r[0]]);
  let word,i=0,rowsA=[],frog={x:0,y:0,h:0},jump=null,cam=0,hearts=3,n=0,miss=0,cur=0,st='go',t=0,base=0,gap=120,sink=null,auto=0,wt=0;
  const lt=r=>r.i<word[0].length?word[0][r.i]:'';
  function setup(){word=fresh('frog',pool);i=0;st='go';rowsA=[];const w=word[0];base=frog.y;for(let k=0;k<w.length;k++){const al='abcdefghijklmnopqrstuvwxyz'.split(''),wr=some([...new Set(l<2?al:[...w,...'aeiourstln'])],2,w[k]);rowsA.push({i:k,y:base-(k+1)*gap,ph:rand(0,6),sp:(k%2?1:-1)*[.35,.5,.7,.8][l],pads:mix([w[k],...wr]).map(c=>({c,gone:0}))})}
   show_();voice(l===3?word[2]:w);A.score(`${n}/${N}`)}
  function show_(){const w=word[0],up=w.toUpperCase(),s=[...up].map((c,k)=>k<i||l===0?c:'_').join(' ');A.reveal(s);$('aAsk').classList.toggle('long',w.length>7);$('aKo').textContent=l===3?word[2]:l===0&&i<w.length?`${word[1]}, 다음 글자는 ${w[i].toUpperCase()}`:word[1]}
  const padX=(r,k)=>{const m=Math.min(W,620),q=m/3;return W/2+(k-1)*q*.94+Math.sin(wt*r.sp+r.ph)*Math.min(26,q*.1)},rad=()=>Math.min(W/7.6,gap*.42,54);
  const right=()=>rowsA[i]?rowsA[i].pads.findIndex(p=>p.c===lt(rowsA[i])):-1,G={can:k=>k!=='heart'||hearts<4,ready:()=>st==='go'&&!jump&&i<word[0].length-1,items:{
   rocket:['저절로 두 칸 날아가요!',()=>{auto=2}],shield:['한 번 틀려도 안 빠져요!',()=>A.give('shield',99)],glasses:['맞는 연잎이 반짝여요!',()=>A.give('glasses',10)],heart:['하트가 하나 늘었어요!',()=>{hearts++;A.hearts(hearts)}],snow:['연잎이 멈췄어요!',()=>A.give('snow',12)],gift:['코인 5개를 받았어요!',()=>{A.bonus+=5}]},peek:()=>({r:rowsA[i],i,st,cam,padX,word,n,miss,jump,sink,lt}),size(){const o=gap;gap=clamp((H-A.top-A.bot)/4.2,84,150);for(const r of rowsA)r.y=base-(r.i+1)*gap;if(!jump){const r=rowsA[i-1];frog.y=r?r.y:base}cam=frog.y-(H-A.bot-gap*.75)},
   step(dt){
    t+=dt;if(!A.has('snow'))wt+=dt;if(auto>0&&st==='go'&&!jump&&!sink){const r=rowsA[i];if(!r)auto=0;else{auto--;jump={p:0,x0:frog.x,y0:frog.y,y:r.y,r,k:right()};A.puff(frog.x,frog.y-cam+20,['#ffb03a','#ffc93c'],14,240);tone(300,1200,.25,'sawtooth',.05)}}if(jump){jump.p+=dt*2.9;const p=Math.min(1,jump.p),tx=jump.r?padX(jump.r,jump.k):jump.x;frog.x=jump.x0+(tx-jump.x0)*p;frog.y=jump.y0+(jump.y-jump.y0)*p;frog.h=Math.sin(p*Math.PI);if(p>=1){const j=jump;jump=null;frog.h=0;land(j)}}
    else if(st==='go'&&i>0){frog.x=padX(rowsA[i-1],cur)}
    if(sink&&(sink.t-=dt)<=0)sink=null;for(const r of rowsA)for(const p of r.pads)if(p.gone)p.gone=Math.min(1,p.gone+dt*3);
    if(st==='done'&&!jump&&t>(micOK?7:2.4)){if(n>=N)A.finish({stars:miss<=1?3:miss<=5?2:1,text:`낱말 ${N}개를 완성했어요. 물에 빠진 횟수는 ${miss}번이에요.`,score:Math.max(5,N*25-miss*5),unit:'점수'});else setup()}
    cam+=((frog.y-(H-A.bot-gap*.75))-cam)*Math.min(1,dt*4);
   },
   down(x,y){if(st!=='go'||jump||sink)return;const r=rowsA[i];if(!r)return;let k=-1,b=1e9;r.pads.forEach((p,q)=>{if(p.gone)return;const d=Math.hypot(padX(r,q)-x,r.y-cam-y);if(d<b){b=d;k=q}});if(k<0||b>rad()*1.45)return;jump={p:0,x0:frog.x,y0:frog.y,y:r.y,r,k};tone(380,760,.16,'sine',.14)},
   draw(g){
    g.fillStyle='#4fa9c9';g.fillRect(0,0,W,H);g.strokeStyle='#ffffff38';g.lineWidth=4;for(let y=-((cam%90)+90)%90-90;y<H+90;y+=90)for(let x=0;x<W+120;x+=130){const o=Math.sin(A.t+x+Math.round((y+cam)/90)*3)*10;g.beginPath();g.arc(x+(Math.round((y+cam)/90)%2?60:0)+o,y,16,.3,2.5);g.stroke()}
    const bank=(y,top)=>{const s=y-cam;g.lineWidth=5;g.strokeStyle=INK;inked(g,'#9ad46a',()=>{g.ellipse(W/2,s,Math.min(W*.46,300),gap*.42,0,0,TAU)});g.fillStyle='#7cc063';g.beginPath();g.ellipse(W/2,s+4,Math.min(W*.36,240),gap*.27,0,0,TAU);g.fill();for(const q of[-1,1])for(const e of[.3,.38]){const x=W/2+q*Math.min(W*e,300*e*2);inked(g,q>0?'#ffb3c4':'#ffe58a',()=>g.arc(x,s-6*(e>.35?1:-2),7,0,TAU),3)}};
    bank(base);const goal=base-(word[0].length+1)*gap;bank(goal);{const gy=goal-cam-gap*.1;if(st!=='done'){if(WORDS[word[0]])A.pic(g,word[0],W/2,gy-10,gap*.66);else A.text(g,'?',W/2,gy-6,gap*.5)}else{if(WORDS[word[0]])A.pic(g,word[0],W/2+rad()*1.6,gy-10,gap*.7);A.text(g,cap(word[0])+'!',W/2,gy-gap*.75,A.fit(g,word[0]+'!!',W*.8,44))}}
    const R=rad();for(const r of rowsA)r.pads.forEach((p,k)=>{const s=1-p.gone;if(s<=0)return;const y=r.y-cam;if(y<-60||y>H+60)return;if(r.i===i&&st==='go'&&A.has('glasses')&&p.c===lt(r)){g.strokeStyle='#fff27a';g.lineWidth=6+Math.sin(A.t*8)*3;g.beginPath();g.ellipse(padX(r,k),y,R*1.18,R,0,0,TAU);g.stroke()}g.globalAlpha=(r.i===i&&st==='go'||r.i<i?1:.62)*s;lily(g,padX(r,k),y+Math.sin(A.t*2+k+r.i)*2,R*(.7+.3*s)*(r.i===i&&st==='go'?1+Math.sin(A.t*4)*.025:1),r.i<i&&p.c!==lt(r)?'':p.c.toUpperCase(),r.i<i&&p.c===lt(r)?'#ffe58a':'#6cc07a');g.globalAlpha=1});
    if(sink){g.strokeStyle='#fff';g.lineWidth=4;for(const q of[0,.25]){const p=clamp(1-sink.t+q,0,1);g.globalAlpha=1-p;g.beginPath();g.ellipse(sink.x,sink.y-cam,20+p*46,10+p*24,0,0,TAU);g.stroke()}g.globalAlpha=1}
    if(!sink||sink.t<.45)froggy(g,frog.x,frog.y-cam-8-frog.h*gap*.5,R*.62*(1+frog.h*.18),frog.h);
   }};
  function land(j){
   if(j.back)return;if(!j.r){st='done';t=0;n++;A.score(`${n}/${N}`);sfx.win();A.puff(frog.x,frog.y-cam-20,['#ffc93c','#f2668b','#fffaf0'],24,320);const w=word[0];A.reveal(cap(w)+'!');$('aKo').textContent=word[1];voice(w);A.say(w,word[1]+', 따라 말하면 코인 +2',4);return}
   const c=j.r.pads[j.k];if(c.c===lt(j.r)){i++;cur=j.k;tone(520,780,.1,'sine',.12);A.puff(frog.x,frog.y-cam,'#c9f0ff',7,130);A.float(frog.x+rad()*1.1,frog.y-cam+6,c.c.toUpperCase(),34);voice(c.c.toUpperCase()+'.');show_();
     if(i>=word[0].length){setTimeout(()=>{const go=()=>{if(!A.on||A.game!==G)return;if(mode!=='arc'||A.hold||locked){setTimeout(go,300);return}jump={p:0,x0:frog.x,y0:frog.y,x:W/2-(WORDS[word[0]]?rad()*.8:0),y:base-(word[0].length+1)*gap}};go()},650)}}
   else if(A.has('shield')){A.spend('shield');c.gone=.01;const r=rowsA[i-1];jump={p:0,x0:frog.x,y0:frog.y,y:r?r.y:base,r:null,k:cur,x:r?padX(r,cur):W/2,back:true};A.toast('방패가 막았어요!',1.2);sfx.item()}
   else{c.gone=.01;miss++;hearts--;sink={t:1,x:frog.x,y:frog.y};A.puff(frog.x,frog.y-cam,'#c9f0ff',20,280);tone(300,90,.35,'sine',.2);const r=rowsA[i-1];frog.y=r?r.y:base;frog.x=r?padX(r,cur):W/2;A.hearts(hearts);
     if(hearts<=0)A.mission(()=>{hearts=3;A.hearts(3);A.toast('다시 폴짝!',1.4)},()=>A.finish({stars:n>=2?1:0,text:`낱말 ${n}개를 완성했어요.`,score:n*25,unit:'점수'}));else{A.toast('풍덩! 다른 글자예요',1.3);voice(l===3?word[0]:word[0])}}
  }
  frog.x=W/2;G.size();setup();G.size();A.hearts(3);show('aHear',true);A.ask('','',l===3?word[2]:word[0]);show('aAsk',true);show_();return G;
 }});
function lily(g,x,y,r,c,col='#6cc07a'){g.lineWidth=Math.max(3,r*.09);g.strokeStyle=INK;g.fillStyle='#2b7c9c80';g.beginPath();g.ellipse(x+3,y+r*.2,r,r*.82,0,0,TAU);g.fill();inked(g,col,()=>{g.moveTo(x,y);g.ellipse(x,y,r,r*.84,0,-1.05,TAU-1.5);g.closePath()});g.strokeStyle='#ffffff50';g.lineWidth=2.5;for(const a of[.3,1.3,2.4,3.5]){g.beginPath();g.moveTo(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.52);g.lineTo(x+Math.cos(a)*r*.85,y+Math.sin(a)*r*.7);g.stroke()}g.strokeStyle=INK;if(c)Arc.text(g,c,x,y+2,r*1.05)}
function froggy(g,x,y,r,h){g.save();g.translate(x,y);g.scale(r/40,r/40);g.lineWidth=5;g.strokeStyle=INK;for(const q of[-1,1]){g.save();g.scale(q,1);inked(g,'#7fc35a',()=>g.ellipse(30,20+h*16,11,20+h*8,-.5+h*.4,0,TAU));inked(g,'#7fc35a',()=>g.ellipse(20,34+h*10,12,7,0,0,TAU));g.restore()}inked(g,'#8fce6a',()=>g.ellipse(0,8,33,29,0,0,TAU));g.fillStyle='#e3f5c8';g.beginPath();g.ellipse(0,20,20,13,0,0,TAU);g.fill();for(const q of[-1,1]){inked(g,'#8fce6a',()=>g.arc(q*17,-20,13,0,TAU));g.fillStyle='#fff';ball(g,q*17,-21,8);g.fillStyle=INK;ball(g,q*17,-22,4.5)}g.beginPath();g.arc(0,2,13,.25,Math.PI-.25);g.stroke();g.fillStyle='#ff8fa6a0';ball(g,-24,4,5);ball(g,24,4,5);g.restore()}
