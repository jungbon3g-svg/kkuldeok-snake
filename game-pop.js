/* 2. 풍선 팡팡: 들려주는 영어를 듣고 알맞은 풍선을 터뜨림 */
GAMES.push({id:'pop',name:'풍선 팡팡',desc:'잘 듣고 맞는 풍선을 터뜨려요',
 icon(g,w,h){g.fillStyle='#8ecdf0';g.fillRect(0,0,w,h);g.fillStyle='#fff';for(const[x,y,r]of[[60,60,26],[90,50,32],[125,62,24],[270,170,28],[305,160,34]])ball(g,x,y,r);[['#f2668b',90,110,'cat'],['#ffc93c',185,90,'apple'],['#9775fa',282,112,'star']].forEach(([c,x,y,p])=>balloon(g,x,y,50,c,()=>Arc.pic(g,p,x,y-2,62)))},
 make(A){
  const N=12,COL=['#f2668b','#ffc93c','#7cc96b','#9775fa','#3fa7d6','#f39a2d'];let B=[],goal=null,n=0,miss=0,combo=0,best=0,wait=.4,extra=0,over=false,spawn=0;
  const word=LV()>1,rad=()=>clamp(Math.min(W/6.4,H/8.2),40,78),clouds=Array.from({length:5},(_,i)=>({x:rand(0,1),y:rand(.05,.6),s:rand(.6,1.3)}));
  function next(){
   const l=LV();if(l<2){const w=fresh('pop',EASY.map(w=>[w]))[0];goal={a:w,ko:WORDS[w],pool:some(EASY,5,w)};A.ask(l?'?':cap(w)+'!',l?'잘 듣고 그림을 찾아요':'어디 있을까요? 풍선을 톡!',w)}
   else if(l===2){if(Math.random()<.5){const o=fresh('popopp',OPP);goal={a:o[1],ko:o[4],pool:[o[2],o[3],...some(OPP.map(q=>q[1]),3,o[1])]};A.ask(oppAsk(o[0]),'반대말 풍선을 터뜨려요')}else{const o=fresh('popr',RIDDLE[2]);goal={a:o[1],ko:o[4],pool:[o[2],o[3],...some(RIDDLE[2].map(q=>q[1]),3,o[1])]};A.ask(o[0],'무엇일까요? 풍선을 터뜨려요')}}
   else{const o=fresh('popr',RIDDLE[3]);goal={a:o[1],ko:o[4],pool:some(RIDDLE[3].map(q=>q[1]),5,o[1])};A.ask(o[0],'설명에 맞는 낱말을 터뜨려요')}
   goal.pool=[...new Set(goal.pool)].filter(q=>q!==goal.a);for(const b of B)if(!goal.pool.includes(b.w)&&b.w!==goal.a)b.old=true;spawn=0;
  }
  const lanes=()=>Math.max(3,Math.min(6,Math.floor(W/(rad()*2.15))));
  function add(){
   const live=B.filter(b=>!b.old),has=live.some(b=>b.w===goal.a),r=rad()*(word?1.08:1),k=lanes(),free=[...Array(k).keys()].filter(i=>!B.some(b=>b.lane===i&&b.y>H-r*2.6));if(!free.length)return;const lane=pick(free);
   const left=goal.pool.filter(q=>!live.some(b=>b.w===q)),w=!has&&(live.length>=1||Math.random()<.5)?goal.a:left.length?pick(left):pick(goal.pool);
   B.push({w,lane,x:(lane+.5)*W/k,y:H+r*1.3,r,c:pick(COL),v:(H/1000+.25)*rand(.85,1.15)*[62,74,58,58][LV()]*(1+n*.02),ph:rand(0,6),wob:0});
  }
  next();A.score(`0/${N}`);
  return{ready:()=>!!goal&&!over,items:{
   bomb:['틀린 풍선이 모두 터져요!',()=>{for(const b of B)if(!goal||b.w!==goal.a){A.puff(b.x,b.y,[b.c,'#fffaf0'],12,300);b.y=-999}B=B.filter(b=>b.y>-900);tone(200,60,.4,'sawtooth',.08)}],
   snow:['풍선이 느려져요!',()=>A.give('snow',9)],glasses:['맞는 풍선이 반짝여요!',()=>A.give('glasses',12)],star:['10초 동안 점수가 두 배!',()=>A.give('star',10)],shield:['한 번 틀려도 괜찮아요!',()=>A.give('shield',99)],gift:['코인 5개를 받았어요!',()=>{A.bonus+=5}]},peek:()=>({B,goal,n,miss}),step(dt){
    if(over)return;if(wait>0&&!goal){if((wait-=dt)<=0)next();}
    if(goal){spawn-=dt;if(spawn<=0){if(B.filter(b=>!b.old).length<Math.min(6,lanes()+2))add();spawn=.55}}
    for(const b of B){b.y-=b.v*dt*(b.old?2.4:1)*(A.has('snow')&&!b.old?.45:1);b.wob=Math.max(0,b.wob-dt)}
    B=B.filter(b=>b.y>A.top-b.r*.6||(b.y>-b.r*2&&b.old));
   },
   down(x,y){
    if(!goal||over)return;const b=[...B].reverse().find(b=>Math.hypot(b.x+Math.sin(A.t*1.4+b.ph)*9-x,(b.y-y)*.92)<b.r*1.12);if(!b)return;
    if(b.w===goal.a){B=B.filter(q=>q!==b);n++;combo++;if(A.has('star'))extra+=10;best=Math.max(best,combo);A.puff(b.x,b.y,[b.c,'#fffaf0','#ffc93c'],24,360);tone(900,120,.12,'square',.07);sfx.pop();A.float(b.x,b.y,combo>2?`${combo}연속!`:'팡!',36);A.score(`${n}/${N}`);const w=goal.a,ko=goal.ko;A.reveal(cap(w)+'!');$('aKo').textContent=ko;voice(w);A.say(w,ko+', 따라 말하면 코인 +2',6);goal=null;wait=micOK?2.6:1.5;for(const q of B)q.old=true;
     if(n>=N){over=true;setTimeout(()=>{const go=()=>{if(!A.on||A.q.id!=='pop')return;if(A.hold||mode!=='arc'){setTimeout(go,400);return}A.finish({stars:miss<=1?3:miss<=4?2:1,text:`틀린 풍선 ${miss}개, 가장 길게 ${best}연속이에요.`,score:Math.max(0,N*10-miss*5+best*2+extra),unit:'점수'})};go()},2600)}}
    else{if(A.has('shield')){A.spend('shield');A.toast('방패가 막았어요!',1.2)}else{miss++;combo=0}b.wob=.5;b.old=true;tone(300,200,.2,'triangle',.14);A.float(b.x,b.y-b.r,b.w,26);if(LV()<2){A.reveal(cap(goal.a)+'!')}voice(goal.a.length&&LV()<2?goal.a:AGAIN)}
   },
   draw(g){
    const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#5fb4e6');k.addColorStop(1,'#d8f1fb');g.fillStyle=k;g.fillRect(0,0,W,H);g.fillStyle='#ffffffd0';for(const c of clouds){const x=((c.x*W+A.t*9*c.s)%(W+260))-130,y=c.y*H,s=c.s;for(const[a,b,r]of[[-34,8,22],[0,0,32],[34,8,24]])ball(g,x+a*s,y+b*s,r*s);g.fillRect(x-36*s,y+6*s,74*s,24*s)}
    g.lineWidth=5;g.strokeStyle=INK;inked(g,'#9ad46a',()=>{g.moveTo(-10,H+10);g.lineTo(-10,H-46);g.quadraticCurveTo(W*.25,H-96,W*.55,H-44);g.quadraticCurveTo(W*.8,H-84,W+10,H-40);g.lineTo(W+10,H+10)});
    for(const b of B){const x=b.x+Math.sin(A.t*1.4+b.ph)*9+(b.wob>0?Math.sin(b.wob*50)*7:0);if(!b.old&&goal&&b.w===goal.a&&A.has('glasses')){g.strokeStyle='#fff27a';g.lineWidth=7+Math.sin(A.t*8)*3;g.beginPath();g.arc(x,b.y,b.r*1.2,0,TAU);g.stroke()}g.globalAlpha=b.old?.45:1;balloon(g,x,b.y,b.r,b.c,()=>{if(word)A.text(g,b.w,x,b.y,A.fit(g,b.w,b.r*1.7,b.r*.52),'#fffaf0');else{g.fillStyle='#fffaf0d9';ball(g,x,b.y,b.r*.7);A.pic(g,b.w,x,b.y,b.r*1.14)}},Math.sin(A.t*2+b.ph)*6);g.globalAlpha=1}
   }};
 }});
function balloon(g,x,y,r,c,inner,sw=0){g.lineWidth=Math.max(3.5,r*.07);g.strokeStyle=INK;g.beginPath();g.moveTo(x,y+r*1.1);g.quadraticCurveTo(x+sw*1.6,y+r*1.6,x+sw*.4,y+r*2.05);g.stroke();inked(g,c,()=>{g.moveTo(x-r*.13,y+r*1.24);g.lineTo(x,y+r*1.02);g.lineTo(x+r*.13,y+r*1.24);g.closePath()});inked(g,c,()=>{g.moveTo(x,y+r*1.12);g.bezierCurveTo(x-r*.75,y+r*.8,x-r*1.02,y+r*.3,x-r*.98,y-r*.1);g.bezierCurveTo(x-r*.95,y-r*1.32,x+r*.95,y-r*1.32,x+r*.98,y-r*.1);g.bezierCurveTo(x+r*1.02,y+r*.3,x+r*.75,y+r*.8,x,y+r*1.12)});inner();g.fillStyle='#ffffffa0';g.beginPath();g.ellipse(x-r*.58,y-r*.55,r*.12,r*.24,.6,0,TAU);g.fill()}
