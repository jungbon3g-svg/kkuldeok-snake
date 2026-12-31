/* 새 게임들의 영어 내용 */
const FRUITS={apple:['apples','사과'],banana:['bananas','바나나'],orange:['oranges','오렌지'],strawberry:['strawberries','딸기'],watermelon:['watermelons','수박'],peach:['peaches','복숭아'],pear:['pears','배'],lemon:['lemons','레몬']};
const NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten'],KNUM=['','한','두','세','네','다섯','여섯'];
const many=(n,f)=>`${NUM[n]} ${n>1?FRUITS[f][0]:f}`,cap=s=>s[0].toUpperCase()+s.slice(1),koMany=w=>Object.entries(w).map(([f,n])=>`${FRUITS[f][1]} ${KNUM[n]} 개`).join(', ');
/* 과일 가게 주문: {t 문장, w 담을 것} */
const ORDERS=[[],[],
 [['I\'d like three lemons and two peaches, please.',{lemon:3,peach:2}],['Can I get one watermelon and four strawberries?',{watermelon:1,strawberry:4}],['I need two pears, one apple, and one banana.',{pear:2,apple:1,banana:1}],['Could I have five strawberries for my cake?',{strawberry:5}],['I\'m looking for two oranges and two lemons.',{orange:2,lemon:2}],['We are making juice, so we need four oranges.',{orange:4}],['Give me a pair of pears, please.',{pear:2}],['I want one of each: an apple, a pear, and a peach.',{apple:1,pear:1,peach:1}],['My monkey friends want three bananas and one apple.',{banana:3,apple:1}],['I\'ll take two watermelons for the party.',{watermelon:2}],['Three peaches and three strawberries, please.',{peach:3,strawberry:3}],['Do you have lemons? I\'ll take four.',{lemon:4}],['I don\'t like apples. Two bananas and a pear, please.',{banana:2,pear:1}],['I bought one peach yesterday. Today I want three.',{peach:3}]],
 [['I want half a dozen strawberries, please.',{strawberry:6}],['I have two kids, and each of them wants an orange.',{orange:2}],['I was going to buy three apples, but make it four.',{apple:4}],['Two lemons, please. Actually, add one more.',{lemon:3}],['I need the yellow fruit that monkeys love. Three, please.',{banana:3}],['I\'d like the same number of pears and peaches, two each.',{pear:2,peach:2}],['Something big and green, but red on the inside. Just one.',{watermelon:1}],['Anything sour is fine. Give me two.',{lemon:2}],['I\'ll have five peaches. On second thought, only two.',{peach:2}],['There are four of us, and everyone wants a pear.',{pear:4}],['No oranges today. Three apples and a banana instead.',{apple:3,banana:1}],['I\'d like two apples and twice as many strawberries.',{apple:2,strawberry:4}],['I only have enough money for one peach and one lemon.',{peach:1,lemon:1}],['One orange for me and two for my sister, please.',{orange:3}]]];
{const K=Object.keys(FRUITS);for(const f of K)for(let n=1;n<=5;n++)ORDERS[0].push([`${cap(many(n,f))}, please.`,{[f]:n}]);
 const T=['Can I have A and B, please?','I want A and B.','A and B, please.'];for(let i=0;i<24;i++){const a=K[i%8],b=K[(i+1+(i>>3)*2)%8],n=1+i%3,m=1+(i*2+1)%3;ORDERS[1].push([cap(T[i%3].replace('A',many(n,a)).replace('B',many(m,b))),{[a]:n,[b]:m}])}}
/* 가게에서 쓰는 말: 손님이 고맙다고 한 뒤 아이가 따라 말함 */
const SHOPTALK=[rows(`You're welcome!|천만에요!
Have a nice day!|좋은 하루 보내세요!
See you!|또 만나요!
Bye bye!|안녕히 가세요!
Hello!|안녕하세요!
Here you are!|여기 있어요!`),rows(`You're welcome!|천만에요!
Can I help you?|도와드릴까요?
Anything else?|더 필요한 것 있으세요?
Thank you for coming!|와 주셔서 감사합니다!
Here is your change.|거스름돈 여기 있어요.
Have a great day!|좋은 하루 보내세요!`),rows(`Would you like a bag?|봉투 드릴까요?
That will be five dollars.|오 달러입니다.
Please come again!|또 오세요!
Enjoy your fruit!|과일 맛있게 드세요!
They are fresh today.|오늘 아주 싱싱해요.
Sorry to keep you waiting.|기다리게 해서 죄송해요.
Let me put them in a bag.|봉투에 담아 드릴게요.`),rows(`Would you like a receipt?|영수증 드릴까요?
These are on sale today.|오늘 할인하고 있어요.
Is there anything else you need?|더 필요하신 것 있으세요?
I'm afraid we're out of grapes.|죄송하지만 포도가 다 떨어졌어요.
Will that be cash or card?|현금인가요, 카드인가요?
Thanks for your patience.|기다려 주셔서 감사합니다.
Let me know if you change your mind.|마음이 바뀌면 말씀해 주세요.`)];
const SHOPSAY=['Thank you!','Thank you so much!','Perfect! Thanks!','Oh, that is not right.','Hmm, please check again.'];
/* 개구리 철자 */
const HOPS=[['cat','dog','pig','cow','bee','bus','bear','fish','duck','frog','star','moon','cake'],['lion','tiger','apple','horse','sheep','whale','bread','pizza','train','house','clock','mouse','chair','tree','milk'],null,null];
/* 아이템: [영어, 뜻] */
const ITEMSAY={bomb:['Boom!','펑!'],snow:['Freeze!','꼼짝 마!'],glasses:['Look closely!','자세히 봐요!'],wand:['Abracadabra!','수리수리 마수리!'],star:['Double points!','점수가 두 배!'],heart:['One more heart!','하트 하나 더!'],shield:['You are safe!','이제 안전해요!'],rocket:['Blast off!','발사!'],magnet:['Come here!','이리 와!'],gift:['Surprise!','깜짝 선물!'],clock:['Take your time!','천천히 해요!'],giant:['I am so big!','나는 엄청 커요!'],rain:['It is raining snacks!','간식 비가 내려요!'],ghost:['I am a ghost!','나는 유령이에요!']};
const gameVoices=()=>{const s=new Set([...SHOPSAY,'Your turn!','Player one!','Player two!','It is a match!']);for(const c of'ABCDEFGHIJKLMNOPQRSTUVWXYZ')s.add(c+'.');NUM.slice(1).forEach(n=>s.add(n));for(const f in FRUITS)s.add(f);ORDERS.flat().forEach(o=>s.add(o[0]));SHOPTALK.flat().forEach(o=>s.add(o[0]));OPP.forEach(o=>s.add(o[0]));RIDDLE[3].forEach(o=>s.add(o[1]));if(window.bigVoices)bigVoices().forEach(t=>s.add(t));for(const k in ITEMSAY)s.add(ITEMSAY[k][0]);return[...s]};
