/* 5. 벽돌 깨기: 떡 벽돌을 깨면 영어가 나옴. 공을 놓치면 영어 미션을 말로 통과해야 이어 함 */
GAMES.push({id:'brick',name:'벽돌 깨기',desc:'떡 벽돌을 깨면 영어가 나와요',music:true,
 icon(g,w,h){g.fillStyle='#2f4f86';g.fillRect(0,0,w,h);const C=['#ff9fb6','#fffaf0','#9ad46a','#ffd43b','#b48be8'];for(let r=0;r<3;r++)for(let c=0;c<5;c++){if(r===2&&(c===1||c===2))continue;tteok(g,12+c*68,14+r*38,62,32,C[(r*2+c)%5])}Arc.pic(g,'fish',182,30,30);ricecake(g,176,136,15);pestle(g,184,192,130)},
 make(A){
  const l=LV(),COL=['#ff9fb6','#fffaf0','#9ad46a','#ffd43b','#b48be8'],STAGES=3;let S=0,B=[],balls=[],drops=[],pad={x:W/2,w:120,to:W/2},F={},score=0,miss=0,lives=3,goal=null,stuck=true,wide=0,shieldOn=0,cols=6,trail=[],chain=false,lastV=0,stT=0,broke=0,clear=false;
  let shots=[],shotT=0,slowed=false;const sp=()=>clamp(Math.min(W,H)*[.62,.7,.78,.84][l],250,620)*(1+S*.07)*(A.has('snow')?.6:1),speed=()=>{for(const b of balls){const v=Math.hypot(b.vx,b.vy);if(v){b.vx*=sp()/v;b.vy*=sp()/v}}};
  function lay(){const w=Math.min(W,860);F={x:(W-w)/2,w,top:A.top+8,py:H-A.bot-22,r:clamp(w/46,8,12)};const c=F.cols=cols,bw=(w-12)/c,bh=Math.min(bw*.56,(H-A.top-A.bot)*(H<520?.13:.082));for(const b of B){b.w=bw-5;b.h=bh-5;b.x=F.x+6+b.c*bw;b.y=F.top+b.r*bh}pad.w=clamp(w*(l?.25:.32),96,l?170:220)*(wide>0?1.5:1);pad.x=clamp(pad.x,F.x+pad.w/2,F.x+F.w-pad.w/2)}
  const PAT=[(r,c,n)=>r<4,(r,c,n)=>r<5&&(r+c)%2===0||r===2,(r,c,n)=>r<5&&!(r>1&&r<4&&c>0&&c<n-1&&(c+r)%3===0)];
  function build(){cols=W>H?10:6;lay();const n=F.cols;B=[];for(let r=0;r<5;r++)for(let c=0;c<n;c++)if(PAT[S](r,c,n))B.push({r,c,hp:S===2&&r===0?2:1,col:COL[(r*2+c)%5]});
   const pickd=mix([...B]).slice(0,Math.round(B.length*.45));pickd.forEach((b,k)=>{if(l>1&&k%2){b.p=fresh('brickp',PHR[l].flat())}else b.w_=fresh('brick',EASY.map(w=>[w]))[0]});lay();aim();A.score(`${S+1}판 ${score}점`)}
  function aim(){const a=B.filter(b=>b.w_&&!b.dead);goal=a.length?pick(a).w_:null;if(goal)A.ask(cap(goal)+'!',WORDS[goal]+' 벽돌을 깨면 +20점',goal);else if(!l)A.reveal('Good!')}
  function serve(){stuck=true;balls=[{x:pad.x,y:F.py-F.r-9,vx:0,vy:0}];drops=[];shots=[];A.hearts(micOK?0:lives);A.act(null);if(l<2)shieldOn=1;A.toast('눌러서 공 띄우기!',2)}
  const go=()=>{if(!stuck)return;stuck=false;const a=-Math.PI/2+rand(-.5,.5);balls[0].vx=Math.cos(a)*sp();balls[0].vy=Math.sin(a)*sp();tone(400,800,.12,'triangle',.12)};
  function smash(b){if(--b.hp>0){tone(260,240,.08,'square',.05);b.shake=.2;return}b.dead=true;broke++;const x=b.x+b.w/2,y=b.y+b.h/2;A.puff(x,y,[b.col,'#fffaf0'],12,200);sfx.pop();score+=5;const free=A.t-lastV>1.1;
   if(b.p){score+=10;lastV=A.t+1.5;A.ask(b.p[0],b.p[1],b.p[0]);A.say(b.p[0],b.p[1],7)}
   else if(b.w_){const hit=b.w_===goal;score+=hit?20:5;A.float(x,y,b.w_,hit?32:24);if(hit){sfx.item();A.puff(x,y,'#ffc93c',18,300);lastV=A.t;voice(b.w_);A.say(b.w_,WORDS[b.w_]+', 따라 말하면 코인 +2',5);goal=null;stT=1.6}else if(free){lastV=A.t;voice(b.w_)}
     if(b.w_===goal&&!hit)goal=null}
   if(Math.random()<.17&&drops.length<2)drops.push({x,y,k:pick(['giant','lightning','shield','bomb','rocket','snow','magnet','gift'])});if(A.has('bomb')&&!chain){chain=true;A.puff(x,y,['#ff8a3a','#ffc93c'],18,320);tone(160,60,.2,'sawtooth',.06);for(const q of[...B])if(!q.dead&&q!==b&&Math.abs(q.x-b.x)<b.w*1.4&&Math.abs(q.y-b.y)<b.h*1.5){q.hp=1;smash(q)}chain=false}if(goal&&!B.some(q=>!q.dead&&q.w_===goal)){goal=null;stT=1}A.score(`${S+1}판 ${score}점`)}
  function lost(){miss++;drops=[];tone(320,90,.45,'triangle',.18);if(micOK)A.mission(()=>{serve();A.toast('이어서 간다!',1.6)},end);else{lives--;A.hearts(lives);if(lives<=0)end();else serve()}}
  const end=()=>A.finish({stars:S>=2?2:S>=1?1:broke>12?1:0,text:`${S+1}판까지 갔어요. 벽돌 ${broke}개를 깼어요.`,score,unit:'점수',more:Math.min(12,broke/6)});
  const G={noFloat:true,items:{
   giant:['막대가 커졌어요!',()=>{wide=12;lay()}],shield:['공을 한 번 막아 줘요!',()=>{shieldOn=1}],lightning:0,
   bomb:['폭탄 공! 옆 벽돌도 깨져요',()=>A.give('bomb',9)],rocket:['로켓이 저절로 나가요!',()=>{A.give('rocket',7);shotT=0}],snow:['공이 느려져요!',()=>{A.give('snow',9);speed()}],magnet:['공이 막대로 와요!',()=>A.give('magnet',10)],gift:['코인 5개를 받았어요!',()=>{A.bonus+=5}]},peek:()=>({balls,pad,F,B,S,miss,score,stuck,drops}),size(){lay();if(stuck&&balls[0]){balls[0].x=pad.x;balls[0].y=F.py-F.r-9}},
   step(dt){
    if(clear){if((clear-=dt)<=0){clear=false;S++;if(S>=STAGES){S=2;A.finish({stars:miss<=1?3:2,title:'모두 깼어요!',text:`공을 놓친 횟수는 ${miss}번이에요.`,score,unit:'점수',more:12});return}build();serve()}return}
    if(stT>0&&(stT-=dt)<=0&&!goal)aim();if(wide>0&&(wide-=dt)<=0)lay();if(keys.has('ArrowLeft'))pad.to-=620*dt;if(keys.has('ArrowRight'))pad.to+=620*dt;pad.to=clamp(pad.to,F.x+pad.w/2,F.x+F.w-pad.w/2);pad.x+=(pad.to-pad.x)*Math.min(1,dt*22);
    if(stuck){balls[0].x=pad.x;balls[0].y=F.py-F.r-9;if(keys.has(' '))go();return}
    const n=Math.ceil(sp()*dt/7);for(let s=0;s<n;s++)for(const b of balls){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;
      if(b.x<F.x+F.r){b.x=F.x+F.r;b.vx=Math.abs(b.vx)}if(b.x>F.x+F.w-F.r){b.x=F.x+F.w-F.r;b.vx=-Math.abs(b.vx)}if(b.y<F.top-6+F.r){b.y=F.top-6+F.r;b.vy=Math.abs(b.vy)}
      if(b.vy>0&&b.y>F.py-F.r-8&&b.y<F.py+10&&Math.abs(b.x-pad.x)<pad.w/2+F.r){const q=clamp((b.x-pad.x)/(pad.w/2),-1,1),v=sp(),z=B.length<4&&Math.random()<.6&&pick(B),a=z?Math.atan2(z.y+z.h/2-b.y,z.x+z.w/2-b.x):-Math.PI/2+q*1.02;b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.y=F.py-F.r-9;tone(330,420,.07,'sine',.12)}
      if(shieldOn&&b.vy>0&&b.y>F.py+20){b.vy=-Math.abs(b.vy);shieldOn=0;A.puff(b.x,b.y,'#7be0c0',14,240);tone(700,400,.15,'triangle',.12)}
      for(const k of B){if(k.dead)continue;const nx=clamp(b.x,k.x,k.x+k.w),ny=clamp(b.y,k.y,k.y+k.h),dx=b.x-nx,dy=b.y-ny;if(dx*dx+dy*dy<F.r*F.r){if(Math.abs(dx)>Math.abs(dy))b.vx=Math.sign(dx||-b.vx)*Math.abs(b.vx);else b.vy=Math.sign(dy||-b.vy)*Math.abs(b.vy);smash(k);break}}
      if(Math.abs(b.vy)<sp()*.22){b.vy=Math.sign(b.vy||1)*sp()*.3}}
    if(slowed!==A.has('snow')){slowed=A.has('snow');speed()}
    if(A.has('magnet'))for(const b of balls)if(b.vy>0&&b.y>H*.45){const v=Math.hypot(b.vx,b.vy),t=(F.py-b.y)/b.vy,w=clamp((pad.x-b.x)/Math.max(t,.12),-v*.8,v*.8);b.vx+=(w-b.vx)*Math.min(1,dt*5);b.vy=Math.sqrt(Math.max(v*v-b.vx*b.vx,v*v*.2))}
    if(A.has('rocket')&&(shotT-=dt)<=0){shotT=.55;for(const q of[-1,1])shots.push({x:pad.x+q*pad.w*.38,y:F.py-14});tone(900,300,.1,'square',.04)}
    for(const q of shots){q.y-=640*dt;const k=B.find(k=>!k.dead&&q.x>k.x-3&&q.x<k.x+k.w+3&&q.y<k.y+k.h&&q.y>k.y-14);if(k){q.off=true;smash(k)}}shots=shots.filter(q=>!q.off&&q.y>F.top-20);
    for(const k of B)if(k.shake>0)k.shake-=dt;B=B.filter(k=>!k.dead);balls=balls.filter(b=>b.y<H+30);
    trail.push(...balls.map(b=>({x:b.x,y:b.y,t:.25})));for(const q of trail)q.t-=dt;trail=trail.filter(q=>q.t>0);
    for(const d of drops){d.y+=150*dt;if(d.y>F.py-26&&d.y<F.py+22&&Math.abs(d.x-pad.x)<pad.w/2+20){d.got=true;sfx.item();if(d.k==='lightning'){const b=balls[0]||{x:pad.x,y:F.py-20};for(const a of[-1.1,-2])balls.push({x:b.x,y:b.y,vx:Math.cos(a)*sp(),vy:Math.sin(a)*sp()});A.toast('공이 셋!',1);voice(d.k);A.float(d.x,F.py-40,d.k,26)}else A.item(d.k,d.x,F.py-30);lastV=A.t}}drops=drops.filter(d=>!d.got&&d.y<H+30);
    if(!B.length){clear=1.4;sfx.win();A.toast('Great job!',1.4);voice('Great job!');return}if(!balls.length)lost();
   },
   down(x){pad.to=x;if(stuck)go()},move(x,y,e){if(e.pointerType!=='mouse'||W)pad.to=x},
   draw(g){
    const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#2b4579');k.addColorStop(1,'#5d79b8');g.fillStyle=k;g.fillRect(0,0,W,H);g.fillStyle='#ffe9a8';for(let i=0;i<26;i++){g.globalAlpha=.35+.35*Math.sin(A.t*1.5+i*2);ball(g,(i*137.5)%W,(i*89.3)%(H*.95),1.4+i%3*.7)}g.globalAlpha=1;g.fillStyle='#fff3c4';ball(g,W*.84,H*.56,Math.min(W,H)*.09);g.fillStyle='#ffe08a';ball(g,W*.84+8,H*.56-6,Math.min(W,H)*.02);ball(g,W*.84-14,H*.56+12,Math.min(W,H)*.014);
    if(F.w<W){g.fillStyle='#1d315a';g.fillRect(0,0,F.x,H);g.fillRect(F.x+F.w,0,F.x+2,H)}
    for(const b of B){const o=b.shake>0?Math.sin(b.shake*60)*3:0;tteok(g,b.x+o,b.y,b.w,b.h,b.col,b.hp>1);if(b.w_){if(b.w_===goal){g.lineWidth=4;g.strokeStyle='#fff';g.globalAlpha=.5+.5*Math.sin(A.t*6);g.beginPath();g.roundRect(b.x-2+o,b.y-2,b.w+4,b.h+4,b.h*.4);g.stroke();g.globalAlpha=1}A.pic(g,b.w_,b.x+b.w/2+o,b.y+b.h/2,b.h*.92)}if(b.p){g.lineWidth=3;g.strokeStyle=INK;inked(g,'#fff',()=>g.roundRect(b.x+b.w*.24,b.y+b.h*.17,b.w*.52,b.h*.5,b.h*.2),2.5);g.fillStyle=INK;for(const q of[-.13,0,.13])ball(g,b.x+b.w*(.5+q),b.y+b.h*.42,2.4)}}
    if(shieldOn){g.strokeStyle='#7be0c0';g.lineWidth=6;g.beginPath();g.moveTo(F.x+8,F.py+28);g.lineTo(F.x+F.w-8,F.py+28);g.stroke()}
    for(const q of trail){g.globalAlpha=q.t*1.6;g.fillStyle='#ffd0dc';ball(g,q.x,q.y,F.r*q.t*3.4)}g.globalAlpha=1;for(const q of shots){g.fillStyle='#ffc93c';ball(g,q.x,q.y,5);g.fillStyle='#ff8a3a';ball(g,q.x,q.y+8,3)}for(const d of drops){const y=d.y+Math.sin(A.t*6)*2;if(ITEMART[d.k])g.drawImage(itemPic(d.k),d.x-23,y-23,46,46);else A.pic(g,d.k,d.x,y,46)}pestle(g,pad.x,F.py,pad.w);for(const b of balls){if(A.has('bomb')){g.fillStyle='#ff8a3a90';ball(g,b.x,b.y,F.r*1.7+Math.sin(A.t*20)*2)}ricecake(g,b.x,b.y,F.r)}
   }};
  pad.x=pad.to=W/2;build();serve();return G;
 }});
function tteok(g,x,y,w,h,c,hard){g.lineWidth=3.5;g.strokeStyle=INK;inked(g,c,()=>g.roundRect(x,y,w,h,h*.36));g.fillStyle='#ffffff90';g.beginPath();g.roundRect(x+w*.12,y+h*.13,w*.38,h*.14,h*.07);g.fill();if(hard){g.lineWidth=3;g.beginPath();g.moveTo(x+6,y+h*.78);g.lineTo(x+w-6,y+h*.78);g.stroke()}}
function ricecake(g,x,y,r){g.lineWidth=3;g.strokeStyle=INK;inked(g,'#ff8fb0',()=>g.arc(x,y,r,0,TAU));g.fillStyle='#ffffffb0';ball(g,x-r*.3,y-r*.35,r*.26)}
function pestle(g,x,y,w){g.lineWidth=4;g.strokeStyle=INK;inked(g,'#c98548',()=>g.roundRect(x-w*.3,y-6,w*.6,12,5));for(const q of[-1,1])inked(g,'#e6b06c',()=>g.roundRect(q<0?x-w/2:x+w*.2,y-10,w*.3,20,9))}
