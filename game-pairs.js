/* 4. 짝꿍 카드: 세계 국기와 같은 국기, 나라 이름, 수도의 짝을 찾음. 둘이 번갈아 할 수 있음 */
GAMES.push({id:'pairs',name:'짝꿍 카드',desc:'세계 국기 짝을 찾아요. 둘이서도 돼요',
 icon(g,w,h){g.fillStyle='#b9a3ea';g.fillRect(0,0,w,h);const card=(x,y,a,f,c)=>{g.save();g.translate(x,y);g.rotate(a);g.lineWidth=5;g.strokeStyle=INK;inked(g,c,()=>g.roundRect(-46,-62,92,124,14));f();g.restore()};card(76,116,-.12,()=>{g.fillStyle='#ffd0dc';for(const x of[-22,0,22])for(const y of[-36,-12,12,36])ball(g,x,y,6)},'#f2668b');const F=f=>()=>{g.save();g.beginPath();g.rect(-36,-27,72,54);g.fillStyle='#fff';g.fill();g.save();g.clip();f();g.restore();g.lineWidth=3;g.strokeStyle=INK;g.stroke();g.restore()};card(182,108,.03,F(()=>{const m=new Image,t=g.getTransform();m.onload=()=>{g.save();g.setTransform(t);g.drawImage(m,-34,-25,68,50);g.restore()};m.src=FLAGS[0][7]}),'#fffaf0');card(288,114,.12,F(()=>{g.fillStyle='#000091';g.fillRect(-36,-27,24,54);g.fillStyle='#e1000f';g.fillRect(12,-27,24,54)}),'#fffaf0')},
 make(A){
  const l=LV(),SIZES=[20,30,40],el=document.createElement('div'),tn=document.createElement('div');el.id='pairs';tn.id='turns';tn.hidden=true;tn.innerHTML=[1,2].map(n=>`<i class="g${n}"></i><div class="t${n}"><svg width="30" height="36" viewBox="0 0 30 36"><path d="M15 2a12 12 0 0 0-7 21.500v3.500h14v-3.500A12 12 0 0 0 15 2Z" stroke="#3a1f3d" stroke-width="3"/><path d="M10 31h10" stroke="#3a1f3d" stroke-width="4" stroke-linecap="round"/></svg><span><b></b><small></small></span></div>`).join('');let peekT=0,P=10,cards=[],up=[],found=0,flips=0,two=false,who=0,sc=[0,0],busy=0,over=false,endAt=0;
  // 헷갈리기 쉬운 국기는 한 판에 같이 내지 않음
  function deal(){
  const pool=FLAGS.filter(f=>l<2?f[6]<=(P>12?1:l):l===2||f[3]).map(f=>[f[1],f]),SAME=[['au','nz'],['id','pl'],['ie','it']],got=[];for(let k=0;got.length<P&&k<200;k++){const f=fresh('flags',pool)[1];if(!got.includes(f)&&!SAME.some(q=>q.includes(f[0])&&got.some(x=>q.includes(x[0]))))got.push(f)}
  for(const[,f]of mix([...pool]))if(got.length<P&&!got.includes(f))got.push(f);
  const set=got.map((f,i)=>({i,v:f[1],t:l===3?f[3]:f[1],ko:l===3?`${f[2]}의 수도 ${f[4]}`:f[2],say:flagSay(f,l),a:['flag',f,l===0],b:l===0?['flag',f,true]:['txt',l===3?f[3]:f[1]]}));
  cards=mix(set.flatMap(s=>[{s,f:s.a,v:s.v},{s,f:s.b,v:s.t}]));
  el.replaceChildren(...cards.map(face));size()}
  const size=()=>{const land=W>H&&H<520,wide=!land&&W>=600,gp=cards.length>20?5:8,sx=two&&land?118:0,tp=A.top+(two&&wide?66:0),w=W-20-sx*2-(two&&!land?12:0),h=H-tp-A.bot-6,n=cards.length;tn.className=land?'side':wide?'wide':'slim';if(!n)return;el.style.gap=gp+'px';let b=0,c=4;const box=(k,r)=>{const y=(h-(r-1)*gp)/r,x=Math.min((w-(k-1)*gp)/k,y*1.45,210);return[x,Math.min(y,x*.95)]};for(let k=3;k<=n;k++){if(n%k)continue;const[x,y]=box(k,n/k),q=Math.min(x,y*1.33)*Math.min(y,x*.75);if(q>b){b=q;c=k}}
   const r=n/c,[cw,ch]=box(c,r),tw=cw*c+(c-1)*gp,th=ch*r+(r-1)*gp;Object.assign(el.style,{gridTemplateColumns:`repeat(${c},1fr)`,gridTemplateRows:`repeat(${r},1fr)`,width:tw+'px',height:th+'px',left:(W-tw)/2+'px',top:tp+(h-th)/2+3+'px'});el.classList.toggle('tiny',ch<66||cw<72);el.style.setProperty('--fh',ch-40+'px');
   el.querySelectorAll('.f span').forEach(s=>{const t=s.textContent,m=t.split(' ').sort((x,y)=>y.length-x.length)[0],cp=s.previousSibling;s.style.fontSize=A.fit(cx,cp?t:m,cw-(cw<80?10:18),cp?Math.min(20,cw*.17):Math.min(28,cw*.24,ch*.42))+'px'})};
  const face=(c,k)=>{const b=document.createElement('button'),bk=document.createElement('i'),f=document.createElement('i');bk.className='b';f.className='f';const[t,v,cap_]=c.f;if(t==='flag'){const m=new Image;m.src=v[7];m.alt='';f.append(m)}if(t!=='flag'||cap_){const s=document.createElement('span');s.textContent=t==='flag'?v[1]:v;s.lang='en';f.append(s)}b.append(bk,f);b.setAttribute('aria-label',`${k+1}번 카드`);b.onclick=()=>flip(c,b);c.el=b;return b};
  const names=['분홍','파랑'],lamp=again=>{for(const n of[0,1]){const on=two&&who===n&&!over,d=tn.querySelector('.t'+(n+1));d.classList.toggle('on',on);tn.querySelector('.g'+(n+1)).classList.toggle('on',on);d.querySelector('b').textContent=`${names[n]} ${sc[n]}`;d.querySelector('small').textContent=on?(again?'한 번 더!':'내 차례!'):'기다려요'}el.classList.toggle('w2',two&&who===1)},
   turn=()=>{if(two){A.ask(who?'Player two!':'Player one!',`${names[who]} 차례예요`);A.toast(`${names[who]} 차례!`,1.1);A.score('');lamp()}else A.score(`짝 ${found}/${P}`)};
  function flip(c,b){
   if(mode!=='arc'||A.hold||locked||busy||peekT>0||c.done||up.includes(c)||over)return;up.push(c);b.classList.add('up');b.setAttribute('aria-label',c.f[0]==='flag'?c.s.v+' 국기':c.f[1]);sfx.pop();voice(c.v);if(l===0){A.reveal(c.v);$('aKo').textContent=c.s.ko}if(up.length<2)return;
   flips++;const[a,d]=up;if(a.s===d.s){up=[];a.done=d.done=true;found++;if(A.has('star'))A.bonus+=4;if(two)sc[who]++;const q=a.s;setTimeout(()=>{if(!A.on||A.game!==G)return;for(const z of[a,d])z.el.classList.add(two?(who?'p2':'p1'):'p1');const r=d.el.getBoundingClientRect();A.puff(r.x+r.width/2,r.y+r.height/2,['#ffc93c','#f2668b'],16,240);sfx.item();A.ask(l===3?q.t+'!':q.v+'!',q.ko,q.say);A.say(q.say,'맞았어요! 따라 말하면 코인 +2',7);if(two)lamp(true);else A.score(`짝 ${found}/${P}`)},380);
     if(found>=P){over=true;endAt=micOK?4:2.2}}
   else busy=1.15;
  }
  const G={can:k=>k!=='shield'||two,ready:()=>!busy&&!up.length&&!over&&found<P-1,items:{
   glasses:['모든 카드를 잠깐 보여줘요!',()=>{const l=cards.filter(c=>!c.done);l.forEach(c=>c.el.classList.add('up'));peekT=2.6;busy=0}],
   wand:['짝 하나를 찾아 줘요!',()=>{const c=pick(cards.filter(c=>!c.done)),d=cards.find(q=>q!==c&&q.s===c.s);flip(c,c.el);setTimeout(()=>{if(A.game===G)flip(d,d.el)},450)}],
   star:['코인 두 배! 10초 동안 맞히면 +4',()=>A.give('star',12)],shield:['한 번 틀려도 차례가 안 넘어가요!',()=>A.give('shield',99)],gift:['코인 5개를 받았어요!',()=>{A.bonus+=5}]},P:()=>P,peek:()=>({cards,found,flips,busy,two,sc}),size,step(dt){if(busy>0&&(busy-=dt)<=0){busy=0;for(const c of up){c.el.classList.remove('up');c.el.setAttribute('aria-label','뒤집힌 카드')}up=[];if(two){if(A.has('shield')){A.spend('shield');A.toast('방패! 한 번 더!',1.2)}else{who=1-who;turn()}}}
     if(peekT>0&&(peekT-=dt)<=0){peekT=0;for(const c of cards)if(!c.done&&!up.includes(c))c.el.classList.remove('up')}
     if(over&&endAt>0&&(endAt-=dt)<=0){const x=flips-P;A.finish(two?{stars:3,title:sc[0]===sc[1]?'비겼어요!':`${names[sc[0]>sc[1]?0:1]} 승리!`,text:`분홍 ${sc[0]}개, 파랑 ${sc[1]}개를 찾았어요.`,score:P,unit:'찾은 짝',more:P/2}:{stars:x<=P?3:x<=P*2?2:1,text:`${flips}번 뒤집어서 모두 찾았어요.`,score:Math.max(P,P*10-x*4),unit:'점수',more:P/2})}},
   draw(g){g.fillStyle='#b9a3ea';g.fillRect(0,0,W,H);g.fillStyle='#c6b3ef';const s=90;for(let x=0;x*s<W;x++)for(let y=0;y*s<H;y++)if((x+y)%2)g.fillRect(x*s,y*s,s,s)},
   end(){el.remove();tn.remove()}};
  $('arc').before(tn,el);
  const who_=()=>A.choose('몇 명이 할까요?',['혼자 하기','둘이 번갈아 하기','다른 게임'],i=>{if(i>1){A.menu();return}two=i===1;many_()}),
   many_=()=>A.choose('카드를 몇 장 깔까요?',[...SIZES.map((n,i)=>`${n}장 (${['보통','많이','아주 많이'][i]})`),'뒤로'],i=>{if(i>2){who_();return}P=SIZES[i]/2;tn.hidden=!two;deal();if(two)turn();else{A.ask(l<1?'Find the flags!':l<3?'Find the country names!':'Find the capital cities!',['같은 국기를 찾아요','국기와 나라 이름을 맞춰요','국기와 나라 이름을 맞춰요','국기와 그 나라의 수도를 맞춰요'][l]);turn()}});
  setTimeout(()=>{if(A.game===G)who_()},0);
  return G;
 }});
