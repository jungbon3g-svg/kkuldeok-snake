/* 큰 게임 공통: 영어 문제 창, 고르기 카드, 단계 고르기, 단계 기록 */
const PLN=[['Space rock','우주 돌',.042],['Moon','달',.056],['Mercury','수성',.073],['Mars','화성',.094],['Venus','금성',.117],['Earth','지구',.142],['Neptune','해왕성',.17],['Uranus','천왕성',.2],['Saturn','토성',.234],['Jupiter','목성',.272],['Sun','태양',.315]];
/* 크기 순서와 사실은 NASA 태양계 자료 기준 */
const PFACT=[PLN.map(p=>[p[0]==='Space rock'?'It is a space rock!':['Moon','Sun'].includes(p[0])?`It is the ${p[0]}!`:`It is ${p[0]}!`,p[1]+'!']),rows(`Space rocks can be very small.|우주 돌은 아주 작을 수도 있어요
The Moon goes around the Earth.|달은 지구 둘레를 돌아요
Mercury is the smallest planet.|수성은 가장 작은 행성이에요
Mars is the red planet.|화성은 붉은 행성이에요
Venus is very hot.|금성은 아주 뜨거워요
We live on Earth.|우리는 지구에 살아요
Neptune is cold and blue.|해왕성은 차갑고 파래요
Uranus is a cold planet.|천왕성은 추운 행성이에요
Saturn has big rings.|토성에는 큰 고리가 있어요
Jupiter is the biggest planet.|목성은 가장 큰 행성이에요
The Sun is a star.|태양은 별이에요`),rows(`Shooting stars are small space rocks burning in the sky.|별똥별은 하늘에서 타는 작은 우주 돌이에요
It takes about three days to fly to the Moon.|달까지 날아가는 데 사흘쯤 걸려요
Mercury is the closest planet to the Sun.|수성은 태양에서 가장 가까운 행성이에요
Mars looks red because of its rusty soil.|화성은 녹슨 흙 때문에 붉게 보여요
Venus is the hottest planet.|금성은 가장 뜨거운 행성이에요
Most of the Earth is covered with water.|지구는 대부분 물로 덮여 있어요
Neptune is the farthest planet from the Sun.|해왕성은 태양에서 가장 먼 행성이에요
Uranus spins on its side.|천왕성은 옆으로 누워서 돌아요
Saturn's rings are made of ice and rock.|토성의 고리는 얼음과 돌로 되어 있어요
Jupiter's red spot is a giant storm.|목성의 붉은 점은 거대한 폭풍이에요
The Sun gives us light and heat.|태양은 우리에게 빛과 열을 줘요`),rows(`Many space rocks travel between Mars and Jupiter.|많은 우주 돌이 화성과 목성 사이를 돌아요
The Moon shines because it reflects sunlight.|달은 햇빛을 반사해서 빛나요
One year on Mercury is only 88 days long.|수성의 1년은 88일밖에 안 돼요
Mars has the tallest volcano in the solar system.|화성에는 태양계에서 가장 높은 화산이 있어요
Venus is hotter than Mercury because its thick air traps heat.|금성은 두꺼운 공기가 열을 가둬서 수성보다 뜨거워요
Earth is the only planet where we have found life.|지구는 생명이 발견된 유일한 행성이에요
Neptune has the fastest winds in the solar system.|해왕성에는 태양계에서 가장 빠른 바람이 불어요
Uranus takes 84 years to go around the Sun.|천왕성은 태양을 한 바퀴 도는 데 84년이 걸려요
Saturn is less dense than water.|토성은 물보다 밀도가 낮아요
More than one thousand Earths could fit inside Jupiter.|목성 안에는 지구가 천 개도 넘게 들어가요
Sunlight takes about eight minutes to reach the Earth.|햇빛이 지구에 닿는 데 8분쯤 걸려요`)];
/* 우주 문제: 질문|답|틀린 답|틀린 답|질문 뜻 */
const SPQ=[[],rows(`Which planet do we live on?|Earth|Mars|Saturn|우리는 어느 행성에 살아요?
Which planet has big rings?|Saturn|Mercury|Mars|큰 고리가 있는 행성은?
Which planet is red?|Mars|Neptune|Earth|붉은 행성은?
Which planet is the biggest?|Jupiter|Mars|Earth|가장 큰 행성은?
Which planet is the smallest?|Mercury|Jupiter|Saturn|가장 작은 행성은?
Which one is a star?|The Sun|The Moon|Mars|별은 어느 것일까요?
What goes around the Earth?|The Moon|The Sun|Venus|지구 둘레를 도는 것은?`),rows(`Which planet is the closest to the Sun?|Mercury|Neptune|Earth|태양에서 가장 가까운 행성은?
Which planet is the farthest from the Sun?|Neptune|Mars|Venus|태양에서 가장 먼 행성은?
Which planet is the hottest?|Venus|Uranus|Mars|가장 뜨거운 행성은?
Which planet spins on its side?|Uranus|Earth|Jupiter|옆으로 누워서 도는 행성은?
What are Saturn's rings made of?|ice and rock|fire|clouds|토성의 고리는 무엇으로 되어 있나요?
Which is bigger, Earth or Mars?|Earth|Mars|They are the same.|지구와 화성 중 어느 것이 더 큰가요?
What covers most of the Earth?|water|sand|ice|지구의 대부분을 덮고 있는 것은?
Which planet is bigger than Saturn?|Jupiter|Uranus|Venus|토성보다 큰 행성은?`),rows(`Why does the Moon shine?|It reflects sunlight.|It is on fire.|It is a star.|달은 왜 빛날까요?
Why is Venus hotter than Mercury?|Its air traps heat.|It is closer to the Sun.|It has no air.|금성은 왜 수성보다 뜨거울까요?
How long does sunlight take to reach the Earth?|about eight minutes|about eight days|less than one second|햇빛이 지구까지 오는 데 얼마나 걸리나요?
Why does Mars look red?|because of its rusty soil|because it is very hot|because of its red plants|화성은 왜 붉게 보일까요?
What is Jupiter's red spot?|a giant storm|a deep lake|a tall mountain|목성의 붉은 점은 무엇일까요?
Which planet has the tallest volcano?|Mars|Neptune|Jupiter|가장 높은 화산이 있는 행성은?
Where do many space rocks travel?|between Mars and Jupiter|inside the Sun|under the sea|많은 우주 돌은 어디를 돌까요?
How long is one year on Mercury?|88 days|365 days|84 years|수성의 1년은 얼마나 길까요?`)];
/* 카드에 쓰는 낱말: [영어, 뜻] */
const BIGSAY={moon:['Moon','달'],boomerang:['Boomerang','부메랑'],shoes:['Shoes','신발'],power:['Power','힘'],candy:['Candy','사탕'],cake:['Cake','케이크'],ice:['Ice cream','아이스크림'],soda:['Soda','탄산음료'],honey:['Honey','꿀'],ant:['Ant','개미'],mouse:['Mouse','생쥐'],beetle:['Beetle','딱정벌레'],snail:['Snail','달팽이'],king:['King ant','왕개미']};
const BIGLINE=['What is this?','Here comes the boss!','Level up!','You win!','Next wave!','Upgrade!','Black hole!','Shake it!','Change it!','Supernova!','Combo!','Watch out!','Treasure!','The wave is over!','Build your castle!','Run and dodge!','Match the planets!'];
var bigVoices=()=>{const s=new Set(BIGLINE);for(const k of['Snow.','Bomb.','Heart.','Clock.'])s.add(k);DODGEW[3].forEach(w=>s.add(w[0]));for(const k in BIGSAY)s.add(BIGSAY[k][0]+'.');PLN.forEach(p=>{s.add(p[0]+'.');s.add(spaceAsk(p[0]))});PFACT.flat().forEach(f=>s.add(f[0]));SPQ.flat().forEach(q=>{s.add(q[0]);s.add(q[1])});return[...s]};
const spaceAsk=p=>`Where is ${p==='Space rock'?'the space rock':['Moon','Sun'].includes(p)?'the '+p:p}?`;
(()=>{
 const A=Arc,box=(id,html)=>{const d=document.createElement('div');d.className='sheet';d.id=id;d.hidden=true;d.innerHTML=`<div class="card">${html}</div>`;$('aPick').after(d)};
 box('qz',`<p id="qzT"></p><div id="qzQ"><button id="qzHear" aria-label="다시 듣기">${$('aHear').innerHTML}</button><b id="qzE" lang="en"></b></div><p id="qzK"></p><div id="qzP"></div><div id="qzO" lang="en"></div><p id="qzN" role="status"></p><div id="qzB"><button class="soft" id="qzMic"></button><button class="big" id="qzGo">계속</button></div>`);
 box('cd',`<h2 id="cdT"></h2><p id="cdS"></p><div id="cdL"></div><button class="quit" id="cdX">다른 게임 고르기</button>`);
 const wordPic=(w,n=130)=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');g.lineJoin=g.lineCap='round';A.pic(g,w,n/2,n/2,n*.92);return temp(c)};
 function make(space){
  const l=LV();
  if(space){if(!l){const p=pick(PLN.slice(1)),o=mix([p,...some(PLN.slice(1),2,p)]);return{t:spaceAsk(p[0]),k:p[1]+'을(를) 찾아요',ans:p[0],say:p[0]+'.',opts:o.map(q=>q[0]),pics:o.map(q=>planetPic(PLN.indexOf(q)))}}
   const q=fresh('space',SPQ[l]);return{t:q[0],k:q[4],late:l>1,ans:q[1],say:q[1],opts:mix(q.slice(1,4))}}
  const r=Math.random();
  if(!l){const w=fresh('qz0',EASY.map(w=>[w]))[0],o=mix([w,...some(EASY,2,w)]);if(r<.7)return{t:askWord(w),k:WORDS[w]+' 그림을 찾아요',ans:w,opts:o,pics:o.map(x=>wordPic(x))};return{t:'What is this?',k:'이것은 무엇일까요?',pic:wordPic(w,200),ans:w,opts:o}}
  if(l===1&&r<.3){const L=Object.keys(WORDS),w=fresh('qz1',L.map(w=>[w]))[0];return{t:'What is this?',k:'이것은 무엇일까요?',pic:wordPic(w,200),ans:w,end:WORDS[w],opts:mix([w,...some(L,2,w)])}}
  if(l===2&&r<.2){const o=fresh('qzo',OPP);return{t:oppAsk(o[0]),k:'반대말을 골라요',ans:o[1],end:o[4],opts:mix(o.slice(1,4))}}
  if(l>1&&r<.5){const q=fresh('qzr',RIDDLE[l]);return{t:q[0],k:'무엇을 말하는 걸까요?',ans:q[1],end:q[4],opts:mix([q[1],...(l===2?q.slice(2,4):some(RIDDLE[3],2,q).map(z=>z[1]))])}}
  if(r<.72&&FILL[l]&&FILL[l].length){const f=fresh('qzf',FILL[l]),full=f[0].replace('___',f[1]);return{t:f[0],k:f[4],mute:true,ans:f[1],say:full,full,opts:mix(f.slice(1,4))}}
  const a=fresh('qza',ASKS[l]);return{t:a[0],k:a[4],late:l>1,ans:a[1],opts:mix(a.slice(1,4))}}
 let no=0,busy=false;
 /* 맞히면 cb(2), 두 번째에 맞히면 cb(1), 못 맞히면 cb(0) */
 A.quiz=(title,cb,space)=>{
  const q=A.q9=make(space),me9=++no;let miss=0,end=false;busy=false;mode='arcwait';A.noSay();if(A.game&&A.game.rest)A.game.rest();
  $('qzT').textContent=title;$('qzE').textContent=q.t;$('qzE').className=q.t.length>40?'long':'';$('qzK').textContent=q.late?'잘 읽고 골라 봐요':q.k;$('qzN').textContent='';show('qzB',false);show('qzHear',!q.mute);$('qzP').replaceChildren(...(q.pic?[q.pic]:[]));$('qzO').className=q.pics?'pics':'';
  const live=()=>me9===no&&!$('qz').hidden;
  const out=v=>{if(!live()||busy)return;show('qz',false);hush();mode='arc';sfx.pop();cb(v)};
  $('qzHear').onclick=()=>{wake();if(!busy)voice(end?q.say||q.ans:q.t)};
  $('qzGo').onclick=()=>out(end===1?miss?1:2:0);
  $('qzO').replaceChildren(...q.opts.map((o,i)=>{const b=document.createElement('button');if(q.pics){b.append(q.pics[i]);b.setAttribute('aria-label',o)}else b.textContent=o;b.onclick=()=>{
   if(end||b.disabled)return;const ok=o===q.ans;
   if(ok||miss){end=ok?1:2;for(const x of $('qzO').children)x.disabled=true;$('qzO').children[q.opts.indexOf(q.ans)].className='ok';if(!ok)b.className='no';if(ok)sfx.win();else tone(300,200,.25,'triangle',.16);
     if(q.full)$('qzE').textContent=q.full;$('qzK').textContent=q.late||!q.end?q.k:q.k+' '+q.end;$('qzN').textContent=ok?miss?'맞았어요!':'한 번에 맞았어요!':`정답은 ${q.ans}`;show('qzHear',true);show('qzB',true);const s=q.say||q.ans;voice(s);
     show('qzMic',micOK);$('qzMic').textContent='따라 말하면 코인 +2';$('qzMic').disabled=false;
     if(ok)setTimeout(()=>{if(live()&&!busy&&!locked&&!$('qzMic').dataset.used)out(miss?1:2)},2600);delete $('qzMic').dataset.used;
     $('qzMic').onclick=()=>{if(busy)return;busy=true;$('qzMic').dataset.used=1;hush();$('qzMic').textContent='듣고 있어요. 천천히 말해요';$('qzGo').disabled=true;let good=false;const lim=[.6,.65,.7,.7][LV()],w=q.full||q.ans;
       listen(all=>good=all.some(h=>score(h,w)>=lim),(h,err)=>{busy=false;$('qzGo').disabled=false;if(!live())return;if(good){A.bonus+=2;sfx.item();$('qzMic').textContent='잘했어요! 코인 +2';$('qzMic').disabled=true}else if(BLOCK.includes(err)){micOK=false;show('qzMic',false)}else $('qzMic').textContent=h?`"${h}"로 들렸어요. 한 번 더!`:'잘 안 들렸어요. 한 번 더!'})}}
   else{miss=1;b.disabled=true;b.className='no';tone(320,240,.2,'triangle',.14);$('qzN').textContent='아쉬워요! 한 번 더 골라 봐요';if(q.late)$('qzK').textContent=q.k}};return b}));
  show('qz',true);$('qz').firstChild.scrollTop=0;if(!q.mute)voice(q.t)};
 /* 카드 고르기: [{pic,en,ko,tag,say,off}] */
 A.cards=(title,sub,list,cb,quit)=>{mode='arcwait';A.noSay();if(A.game&&A.game.rest)A.game.rest();$('cdT').textContent=title;$('cdS').textContent=sub||'';show('cdS',!!sub);show('cdX',!!quit);$('cdX').onclick=()=>A.menu();$('cdL').className='';
  const t0=performance.now();
  $('cdL').replaceChildren(...list.map((c,i)=>{const b=document.createElement('button'),k=document.createElement('canvas'),d=document.createElement('span'),e=document.createElement('b'),s=document.createElement('small');temp(k);k.width=k.height=100;k.getContext('2d').drawImage(c.pic,0,0,100,100);e.textContent=c.en;e.lang='en';s.textContent=c.ko;d.append(e,s);b.append(k,d);if(c.tag){const g=document.createElement('i');g.textContent=c.tag;b.append(g)}b.disabled=!!c.off;b.onclick=()=>{if(performance.now()-t0<350)return;show('cd',false);mode='arc';sfx.item();if(c.say)voice(c.say);cb(i)};return b}));show('cd',true)};
 /* 단계 고르기. 깬 단계까지 열리고 별이 남음 */
 const rec=()=>save.gx=save.gx||{};
 A.open=id=>rec()[id]||1;A.done=(id,s,st,max)=>{const g=rec();g[id]=Math.max(g[id]||1,Math.min(max,s+1));const k=id+'_s',m=g[k]=g[k]||{};m[s]=Math.max(m[s]||0,st);store()};
 A.stages=(id,title,sub,n,cb)=>{mode='arcwait';const op=A.open(id),m=rec()[id+'_s']||{};$('cdT').textContent=title;$('cdS').textContent=sub;show('cdS',true);show('cdX',true);$('cdX').onclick=()=>A.menu();$('cdL').className='stg';
  $('cdL').replaceChildren(...Array.from({length:n},(_,i)=>{const b=document.createElement('button'),s=i+1,lock=s>op;b.disabled=lock;b.className=s===op?'now':'';b.innerHTML=lock?'<svg width="26" height="30" viewBox="0 0 26 30"><path d="M7 13V9a6 6 0 0 1 12 0v4" fill="none" stroke="#3a1f3d" stroke-width="4"/><rect x="3" y="13" width="20" height="15" rx="4" fill="#3a1f3d"/></svg>':`<b>${s}</b><small>${[1,2,3].map(k=>`<svg width="15" height="15" viewBox="-30 -30 60 58"><path d="M0-26 8-9 26-7 13 6 16 24 0 15-16 24-13 6-26-7-8-9Z" fill="${k<=(m[s]||0)?'#ffc93c':'#fffaf0'}" stroke="#3a1f3d" stroke-width="5" stroke-linejoin="round"/></svg>`).join('')}</small>`;b.setAttribute('aria-label',lock?`${s}단계 잠김`:`${s}단계`);b.onclick=()=>{show('cd',false);mode='arc';sfx.pop();cb(s)};return b}));show('cd',true)};
})();
/* 행성 그림 (얼굴 있음) */
const planetPics=[],planetPic=i=>planetPics[i]=planetPics[i]||sprite(280,g=>{
 const R=100;g.lineJoin=g.lineCap='round';g.lineWidth=7;g.strokeStyle=INK;const disc=c=>inked(g,c,()=>g.arc(0,0,R-4,0,TAU)),clipd=f=>{g.save();g.beginPath();g.arc(0,0,R-8,0,TAU);g.clip();f();g.restore()},blob=(c,l)=>{g.fillStyle=c;for(const[x,y,r,s=1]of l){g.beginPath();g.ellipse(x,y,r,r*s,0,0,TAU);g.fill()}};
 const n=PLN[i][0];
 if(n==='Sun'){inked(g,'#ff9d2e',()=>{for(let k=0;k<32;k++){const a=k*TAU/32,r=k%2?112:136;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()});disc('#ffd43b');clipd(()=>blob('#ffe98a',[[-30,-40,50,.7]]))}
 else if(n==='Space rock'){inked(g,'#a58f7e',()=>{for(const[k,r]of[96,88,97,84,94,98,86,95,90].entries()){const a=k*TAU/9;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()});blob('#84705f',[[-45,-40,20,.8],[48,-48,14,.8],[52,48,20,.8],[-50,52,12,.8]])}
 else if(n==='Moon'){disc('#f4efd8');clipd(()=>blob('#d8d0b2',[[-50,-45,24],[40,-60,16],[62,30,22],[-60,42,16],[6,74,18]]))}
 else if(n==='Mercury'){disc('#b9aba0');clipd(()=>blob('#988a80',[[-50,-50,26,.7],[56,-34,20,.7],[36,64,26,.7],[-66,30,14]]))}
 else if(n==='Mars'){disc('#e2683f');clipd(()=>{blob('#c04c2a',[[-40,-48,42,.4],[54,42,46,.4],[-56,56,30,.4]]);blob('#fff1e6',[[0,-98,40,.4]])})}
 else if(n==='Venus'){disc('#f2c879');clipd(()=>{g.strokeStyle='#dba250';g.lineWidth=13;for(const y of[-62,-34,44,72]){g.beginPath();g.moveTo(-100,y);g.bezierCurveTo(-40,y-24,30,y+24,100,y-6);g.stroke()}})}
 else if(n==='Earth'){disc('#3f8fe0');clipd(()=>{blob('#55b564',[[-52,-46,42,.7],[-64,34,26,1.2],[52,-52,34,.6],[60,46,40,.7]]);blob('#ffffffd0',[[0,-98,50,.35],[0,99,44,.3],[-6,-70,28,.25],[40,8,24,.2]])})}
 else if(n==='Neptune'){disc('#3b57d0');clipd(()=>{blob('#2a3fa3',[[-46,-46,30,.5]]);g.strokeStyle='#7f97f5';g.lineWidth=8;for(const y of[-66,52,72]){g.beginPath();g.moveTo(-80,y);g.quadraticCurveTo(0,y+14,80,y-4);g.stroke()}})}
 else if(n==='Uranus'){disc('#93e0e2');clipd(()=>blob('#c2f3f2',[[-40,-46,40,.6]]));g.save();g.rotate(1.25);g.beginPath();g.ellipse(0,0,128,26,0,.25,Math.PI-.25);g.lineWidth=13;g.stroke();g.lineWidth=5;g.strokeStyle='#e9ffff';g.stroke();g.restore()}
 else if(n==='Saturn'){disc('#eccb84');clipd(()=>{g.fillStyle='#d9ac5c';for(const y of[-66,-38,56,80])g.fillRect(-100,y,200,12)});g.save();g.rotate(-.3);g.beginPath();g.ellipse(0,18,130,34,0,.12,Math.PI-.12);g.lineWidth=27;g.stroke();g.lineWidth=15;g.strokeStyle='#ffe9b8';g.stroke();g.restore()}
 else if(n==='Jupiter'){disc('#eebf93');clipd(()=>{g.fillStyle='#c9824f';for(const[y,h]of[[-78,16],[-44,20],[42,18],[74,14]])g.fillRect(-100,y,200,h);g.fillStyle='#fff0dc';g.fillRect(-100,-22,200,8);blob('#d9512f',[[54,50,24,.6]])})}
 const y=n==='Saturn'?-22:n==='Uranus'?-8:-4,dark=n==='Neptune';for(const q of[-1,1]){g.fillStyle=dark?'#fff':INK;ball(g,q*32,y,11);g.fillStyle=dark?INK:'#fff';ball(g,q*32+3,y-3,4);g.fillStyle='#ff7f9f80';ball(g,q*54,y+20,11)}g.strokeStyle=dark?'#fff':INK;g.lineWidth=6;g.beginPath();g.arc(0,y+10,13,.25,Math.PI-.25);g.stroke()});
