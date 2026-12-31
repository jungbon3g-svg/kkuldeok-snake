/* 1. 과일 가게: 손님의 영어 주문을 듣고 알맞게 담아 줌 */
GAMES.push({id:'shop',name:'과일 가게',desc:'영어 주문을 듣고 과일을 담아요',music:false,
 icon(g,w,h){g.fillStyle='#ffd9a8';g.fillRect(0,0,w,h);critter(g,'bear',92,104,92,1,1);critter(g,'rabbit',188,112,82,1,0);g.lineWidth=5;g.strokeStyle=INK;inked(g,'#b9743c',()=>g.rect(-10,158,w+20,80));food(g,'apple',270,138,62);food(g,'banana',322,140,62);for(let i=0;i<9;i++)inked(g,i%2?'#fffaf0':'#e8475f',()=>{g.moveTo(i*40,-6);g.lineTo(i*40,30);g.arc(i*40+20,30,20,Math.PI,0,true);g.lineTo(i*40+40,-6);g.closePath()})},
 make(A){
  const F=Object.keys(FRUITS),KIND=Object.keys(FUR),N=6;let L={},cust=null,queue=[],done=0,basket=[],fly=[],stars=0,last=-1,open=true,press=-1,pressT=0,over=false;
  const nextLook=()=>{let k;do k=Math.random()*KIND.length|0;while(k===last||queue.some(q=>q.k===k));last=k;return{k,shirt:Math.random()*6|0}};
  for(let i=0;i<3;i++)queue.push(nextLook());
  const me_={can:k=>k!=='heart'||cust&&cust.heart<3,ready:()=>cust&&cust.st==='wait',items:{
   wand:['주문한 과일이 저절로 담겨요!',()=>{basket=[];fly=[];Object.entries(cust.order[1]).forEach(([f,n])=>{for(let i=0;i<n;i++){const k=F.indexOf(f);fly.push({f,x0:L.gx+(k%4+.5)*L.w,y0:L.gy+((k>>2)+.5)*L.h,p:0,i:basket.length});basket.push({f})}});A.undo(takeBack)}],
   glasses:['주문을 그림으로 보여줘요!',()=>{cust.miss=Math.max(1,cust.miss)}],heart:['손님 하트가 가득 찼어요!',()=>{cust.heart=3;cust.wait=0;cust.mood=1}],clock:['손님이 천천히 기다려 줘요!',()=>A.give('clock',25)],star:['이번 손님은 하트가 두 배!',()=>A.give('star',99)],gift:['코인 5개를 받았어요!',()=>{A.bonus+=5}]},peek:()=>({cust,basket,L,F,done,stars}),size(){const land=W>H;L.land=land;L.top=A.top+6;
     if(land){L.cw=W*.5;L.cy=H*.7;L.s=Math.min(H*.3,W*.17);L.cx=L.cw*.4;L.bx=L.cw*.5;L.by=Math.min(H-34,L.cy+34);const gw=W-L.cw-20,gh=H-A.top-A.bot-6;L.cols=4;L.w=gw/4;L.h=Math.min(gh/2,L.w*1.1);L.gx=L.cw+8;L.gy=A.top+(gh-L.h*2)/2}
     else{L.cw=W;L.gw=Math.min(W-20,740);L.w=L.gw/4;L.h=Math.min(L.w*1.02,(H-A.bot)*.17);L.cols=4;L.gx=(W-L.gw)/2;L.gy=H-A.bot-L.h*2-4;L.cy=L.gy-Math.max(62,H*.085);L.s=Math.min(W*.36,(L.cy-A.top)*.46,260);L.cx=W*.4;L.bx=W*.5;L.by=L.cy+34}
     L.f=Math.min(L.w,L.h)*.62},
   step(dt){
    pressT-=dt;if(!cust&&!over){const q=queue.shift();queue.push(nextLook());const o=fresh('shop',ORDERS[LV()]);cust={...q,x:-L.s,st:'in',t:0,mood:0,order:o,heart:3,wait:0,miss:0};basket=[];fly=[]}
    if(!cust)return;const c=cust;c.t+=dt;
    if(c.st==='in'){c.x+=(L.cx-c.x)*Math.min(1,dt*5);if(Math.abs(c.x-L.cx)<3){c.x=L.cx;c.st='wait';c.t=0;const lv=LV();A.ask(lv<2?c.order[0]:'?',lv<2?(lv===0?koMany(c.order[1]):'주문대로 담아 주세요'):'잘 듣고 담아 주세요',c.order[0]);A.act('Here you are!',serve)}}
    else if(c.st==='wait'){if(!A.has('clock'))c.wait+=dt;const lim=[60,45,45,50][LV()];if(c.heart>1&&c.wait>lim/3*(4-c.heart)){c.heart--}}
    else if(c.st==='happy'){if(c.t>(micOK?9:2.2)&&!A.hold){c.st='out';c.t=0}}
    else if(c.st==='out'){c.x+=dt*(W*.9+200);if(c.x>L.cw+L.s*1.2||c.t>1.4){cust=null;done++;if(done>=N){over=true;const st=stars>=15?3:stars>=10?2:1;A.finish({stars:st,text:`손님 ${N}명에게 과일을 팔았어요.`,score:stars,unit:'받은 하트',more:stars/2})}}}
    for(const q of fly){q.p=Math.min(1,q.p+dt*3.4)}
   },
   down(x,y){
    if(!cust||cust.st!=='wait')return;
    const i=Math.floor((x-L.gx)/L.w),j=Math.floor((y-L.gy)/L.h);if(x>=L.gx&&y>=L.gy&&i<L.cols&&j<2&&i>=0){const f=F[j*4+i];press=j*4+i;pressT=.15;
      if(basket.length>=8){A.toast('바구니가 가득 찼어요',1);return}const slot=basket.length;basket.push({f});A.undo(takeBack);fly.push({f,x0:L.gx+(i+.5)*L.w,y0:L.gy+(j+.5)*L.h,p:0,i:slot});sfx.pop();const n=basket.filter(q=>q.f===f).length;voice(LV()<2?NUM[n]:f);A.float(L.gx+(i+.5)*L.w,L.gy+j*L.h+8,LV()<2?NUM[n]:f,24);return}
    const k=basket.findIndex((q,i)=>{const p=slotAt(i);return Math.hypot(p.x-x,p.y-y)<L.f*.4});if(k>=0)takeBack(k)
   },
   draw(g){
    // 벽과 천막
    g.fillStyle='#ffe2b8';g.fillRect(0,0,W,H);g.fillStyle='#ffd49b';for(let x=0;x<W;x+=64)g.fillRect(x,0,32,L.cy);
    const aw=Math.max(44,W/12),ah=A.top*.62;g.lineWidth=4;g.strokeStyle=INK;for(let i=0;i*aw<W;i++)inked(g,i%2?'#fffaf0':'#e8475f',()=>{g.moveTo(i*aw,-6);g.lineTo(i*aw,ah);g.arc(i*aw+aw/2,ah,aw/2,Math.PI,0,true);g.lineTo(i*aw+aw,-6);g.closePath()});
    // 기다리는 손님
    const hy=L.cy-L.s*.72;queue.slice(0,2).reverse().forEach((q,r)=>{const i=1-r;g.globalAlpha=.95;critter(g,KIND[q.k],L.cx+L.s*(1.02+i*.78),hy+L.s*.16-i*4,L.s*(.7-i*.08),0,q.shirt,A.t+i)});g.globalAlpha=1;
    if(cust){const c=cust,b=c.st==='in'||c.st==='out'?Math.abs(Math.sin(c.t*11))*9:c.st==='happy'?Math.abs(Math.sin(c.t*8))*12:Math.sin(A.t*2)*2;critter(g,KIND[c.k],c.x,hy-b,L.s,c.mood,c.shirt,A.t,c.st==='happy');
      if(c.st==='wait'){for(let i=0;i<3;i++){g.save();g.translate(c.x-L.s*.32+i*L.s*.32,hy-L.s*(KIND[c.k]==='rabbit'?1.12:.82));g.scale(L.s/110,L.s/110);g.lineWidth=4;inked(g,i<c.heart?'#f2668b':'#fffaf0',()=>{g.moveTo(0,12);g.bezierCurveTo(-24,-4,-10,-20,0,-8);g.bezierCurveTo(10,-20,24,-4,0,12)});g.restore()}
        if(c.miss){const it=Object.entries(c.order[1]).flatMap(([f,n])=>Array(n).fill(f)),z=Math.min(L.s*.34,(L.cw-L.cx-L.s*.6)/Math.min(4,it.length)),rowsN=Math.ceil(it.length/4),bw=Math.min(4,it.length)*z+18,bx=Math.min(c.x+L.s*.6,L.cw-bw-6),by=hy-L.s*.62;inked(g,'#fffaf0',()=>g.roundRect(bx,by,bw,rowsN*z+16,14));it.forEach((f,i)=>food(g,f,bx+9+z*(i%4+.5),by+8+z*((i>>2)+.5),z*.9))}}}
    // 계산대와 바구니
    g.lineWidth=5;g.strokeStyle=INK;inked(g,'#c98548',()=>g.rect(-10,L.cy,(L.land?L.cw:W)+(L.land?0:20),H-L.cy+20));inked(g,'#e0a262',()=>g.rect(-10,L.cy-10,(L.land?L.cw+4:W+20),20));
    const bw=Math.min(L.cw*.72,340);inked(g,'#f3d08b',()=>{g.moveTo(L.bx-bw/2,L.by-22);g.lineTo(L.bx+bw/2,L.by-22);g.lineTo(L.bx+bw/2-16,L.by+24);g.lineTo(L.bx-bw/2+16,L.by+24);g.closePath()});g.lineWidth=2.5;g.strokeStyle='#b9843f';for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(L.bx+i*bw/8,L.by-18);g.lineTo(L.bx+i*bw/8.6,L.by+21);g.stroke()}g.strokeStyle=INK;
    basket.forEach((q,i)=>{const fl=fly.find(z=>z.i===i&&z.p<1);const p=slotAt(i);if(fl){const e=fl.p;food(g,q.f,fl.x0+(p.x-fl.x0)*e,fl.y0+(p.y-fl.y0)*e-Math.sin(e*Math.PI)*70,L.f)}else food(g,q.f,p.x,p.y,L.f*.82)});
    // 과일 상자
    if(L.land){g.fillStyle='#b8e0cf';g.fillRect(L.cw,ah+aw/2,W-L.cw,H);g.lineWidth=5;g.beginPath();g.moveTo(L.cw,L.cy-10);g.lineTo(L.cw,H);g.stroke()}
    F.forEach((f,i)=>{const x=L.gx+(i%4)*L.w,y=L.gy+(i>>2)*L.h,p=press===i&&pressT>0?4:0;g.lineWidth=4;g.strokeStyle=INK;inked(g,'#a9693a',()=>g.roundRect(x+4,y+4+p,L.w-8,L.h-8,12));g.save();g.beginPath();g.roundRect(x+6,y-L.h*.2+p,L.w-12,L.h*.92,8);g.clip();food(g,f,x+L.w*.3,y+L.h*.34+p,L.f*.82);food(g,f,x+L.w*.7,y+L.h*.34+p,L.f*.82);food(g,f,x+L.w*.5,y+L.h*.5+p,L.f);g.restore();inked(g,'#d99a5b',()=>g.roundRect(x+4,y+L.h*.68+p,L.w-8,L.h*.32-4,[4,4,12,12]));if(LV()===1||LV()===0)A.text(g,f,x+L.w/2,y+L.h*.83+p,A.fit(g,f,L.w-16,Math.min(18,L.h*.2)),'#fffaf0',null)});
   }};
  const slotAt=i=>{const n=Math.max(basket.length,4),bw=Math.min(L.cw*.62,290),st=Math.min(bw/n,L.f*.8);return{x:L.bx+(i-(basket.length-1)/2)*st,y:L.by-24}};
  function takeBack(k=basket.length-1){if(!basket.length)return;basket.splice(k,1);fly=[];tone(420,260,.12,'triangle',.12);if(!basket.length)A.undo(null)}
  function serve(){
   const c=cust;if(!c||c.st!=='wait')return;const have={};for(const q of basket)have[q.f]=(have[q.f]||0)+1;const w=c.order[1],ok=Object.keys({...have,...w}).every(f=>have[f]===w[f]);
   if(!basket.length){A.toast('과일을 먼저 담아 주세요',1.2);return}
   if(ok){c.st='happy';c.t=0;c.mood=1;{const x2=A.has('star');stars+=c.heart*(x2?2:1);if(x2)A.spend('star')}A.act(null);A.score(`손님 ${done+1}/${N}`);sfx.win();A.puff(c.x,L.cy-L.s,['#f2668b','#ffc93c','#fffaf0'],22,300);A.float(c.x,L.cy-L.s*1.5,'+'+'♥'.repeat(c.heart),30);const th=pick(SHOPSAY.slice(0,3)),t=fresh('shoptalk',SHOPTALK[LV()]);A.ask(th,'고마워요! 이제 가게 주인처럼 대답해요',th);setTimeout(()=>{if(cust===c&&A.on&&mode==='arc'){A.say(t[0],t[1],3.5);if(micOK)voice(t[0])}},1300)}
   else{c.miss++;c.mood=2;c.heart=Math.max(1,c.heart-1);tone(300,200,.25,'triangle',.16);basket=[];fly=[];A.undo(null);A.reveal(c.order[0]);$('aKo').textContent='그림을 보고 다시 담아 봐요';voice(pick(SHOPSAY.slice(3))).then(()=>{if(cust===c&&c.st==='wait'&&mode==='arc'&&!A.hold)voice(c.order[0])});setTimeout(()=>c.mood=0,1600)}
  }
  A.score(`손님 0/${N}`);return me_;
 }});
