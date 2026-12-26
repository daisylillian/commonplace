/* =====================================================================
   ALMANAC: the third pass. The line of the day (anthology only), rival readings, the timeline of the fifteen,
   Your trail, Weigh the evidence and the interpretation clinic (on Quotes), Draft, revise, compare (on Write),
   the flyleaf of secrets and its finds, and small bits of flair. Everything kept goes under U.notes
   (trail, seen, drc, clinic) and U.eggs (the x.… keys in D_FLY, and x.illum for finding them all).
   ===================================================================== */

/* ---------- small helpers ---------- */
const alLines=id=>{const p=ANY(id);return p?p.stanzas.flat():[]};
const alFind=(id,word)=>{const L=alLines(id);const i=L.findIndex(l=>l.includes(word));return i<0?-1:i};
const alQuote=(id,from,to)=>{const L=alLines(id);return L.slice(from,to+1).map(esc).join("<br>")};
CH.mLearn=t=>{V.mLearn=t.value;rerender();const s=$("#m-learn");s&&s.focus()};

/* ---------- the line of the day: every anchor of the fifteen ---------- */
let AL_POOL=null;
function lotdPool(){if(AL_POOL)return AL_POOL;
  AL_POOL=POEMS.flatMap(p=>(p.anchors||[]).map(a=>{const u=typeof unitFor==="function"?unitFor(p.id,parseInt(a[1])):null;return {p:p.id,q:a[0],l:String(a[1]),m:u?u.id:""}}));return AL_POOL}

/* ---------- rival readings under a key quotation ---------- */
function rvHTML(rv){if(!rv||!rv.a)return "";
  return `<details class="rv"><summary><span class="rv-ic" aria-hidden="true">⇄</span> Two readings</summary><div class="rv-2"><p><span class="rv-k">A</span>${esc(rv.a)}</p><p><span class="rv-k">B</span>${esc(rv.b)}</p></div><p class="rv-ask">Which has more evidence? Find one word that tips it.</p></details>`}

/* ---------- the flyleaf card: what a secret shows when it is found ---------- */
function flyCard(k,title,quote,src,note){
  const isNew=dEgg(k,true);const n=D_X.filter(x=>(U.eggs||[]).includes(x)).length;
  let c=$("#fly-card");if(!c){c=document.createElement("div");c.id="fly-card";c.className="fly-card";c.setAttribute("role","status");document.body.append(c)}
  c.innerHTML=`<span class="d-tape" aria-hidden="true"></span><p class="fly-k">${isNew?`Secret found · ${n} of ${D_X.length}`:"Found again"}</p><h3>${esc(title)}</h3>${quote?`<blockquote>${quote}</blockquote><p class="fly-src">${esc(src||"")}</p>`:""}<p>${note}</p>
    <div class="row"><button type="button" class="btn sm" data-go="play.flyleaf">The flyleaf</button><button type="button" class="btn sm" data-act="flyClose">Close</button></div>`;
  c.hidden=false;c.classList.remove("in");void c.offsetWidth;c.classList.add("in");clearTimeout(flyCard.t);flyCard.t=setTimeout(()=>{c.hidden=true},12000);
  if(isNew&&n===D_X.length)flyAll();
}
ACT.flyClose=()=>{const c=$("#fly-card");if(c)c.hidden=true};
function flyAll(){if((U.eggs||[]).includes("x.illum"))return;U.eggs.push("x.illum");S.illum=true;save();applySettings();alPetals(28);
  setTimeout(()=>{const c=$("#fly-card");if(!c)return;c.innerHTML=`<span class="d-tape" aria-hidden="true"></span><p class="fly-k">Every secret found</p><h3>The illuminated book</h3><p>Medieval scribes laid gold leaf on the pages that mattered most. Yours now has it. Turn it on or off in Settings, under How it looks.</p><div class="row"><button type="button" class="btn sm" data-act="flyClose">Close</button></div>`;c.hidden=false;clearTimeout(flyCard.t);flyCard.t=setTimeout(()=>{c.hidden=true},12000)},1400)}
/* things that fall or float across the page (never when motion is calm) */
function alSpawn(cls,html,n,life,style){if(dQuiet())return;for(let k=0;k<n;k++){const d=document.createElement("div");d.className="al-fx "+cls;d.innerHTML=html;d.setAttribute("aria-hidden","true");Object.assign(d.style,style(k));document.body.append(d);setTimeout(()=>d.remove(),life)}}
const AL_PETAL='<svg viewBox="0 0 20 20"><path d="M10 2C16 6 16 14 10 18C4 14 4 6 10 2Z"/></svg>';
function alPetals(n){alSpawn("al-petal",AL_PETAL,n,6000,k=>({left:(Math.random()*96)+"vw",animationDelay:(Math.random()*1.6)+"s",transform:`rotate(${Math.random()*360}deg)`,width:(10+Math.random()*10)+"px"}))}

/* ---------- the flyleaf: the list of secrets, with riddles ---------- */
/* the bookplate, and as much of the last owner's letter as the secrets found so far have brought out (OWNER) */
function ownerHTML(n){const O=typeof OWNER!=="undefined"?OWNER:null;if(!O)return "";const got=O.letter.filter(x=>n>=x.at),nx=O.letter.find(x=>n<x.at);
  return `<section class="own"><div class="own-plate"><p class="mono">${esc(O.plate[0])}</p><p class="own-name">${esc(O.plate[1])}</p><p>${esc(O.plate[2])}</p></div>
    ${plateHTML()}
    <div class="own-letter"><p class="lab">A letter, in pieces</p>${got.map(x=>`<p class="d-hand">${esc(x.t)}</p>`).join("")}${nx?`<p class="note">${got.length?`The next piece turns up at ${nx.at} secrets.`:"Find one secret and the first piece of the letter turns up."}</p>`:""}<p class="note">${esc(O.note)}</p></div></section>`}
/* the pupil's own plate, under hers: a name and one of the fifteen drawings. U.notes.plate = {n name, e emblem} */
const plateX=()=>{const x=U.notes.plate;return x&&typeof x==="object"&&!Array.isArray(x)?x:{}};
const plateArt=()=>POEM(plateX().e)?plateX().e:"";
function plateHTML(){const X=plateX(),e=plateArt();return `<div class="own-plate mine"><p class="mono">And now to</p><div class="own-pic">${emb(e||"birthday")||emb("fol")}</div><input class="inp own-in" data-in="plateN" maxlength="30" aria-label="Your name for the bookplate" placeholder="your name" autocomplete="off" value="${esc(X.n||"")}"><details><summary>Change the drawing</summary><div class="own-e" role="group" aria-label="Choose a drawing">${POEMS.map(p=>`<button type="button" data-act="plateE" data-v="${p.id}" aria-pressed="${e===p.id}" aria-label="The drawing from ‘${esc(p.title)}’">${emb(p.id)}</button>`).join("")}</div></details><p class="note">Kept on this device. It shows on the title page too.</p></div>`}
IN.plateN=t=>{U.notes.plate=Object.assign({},plateX(),{n:t.value.slice(0,30)});save()};
ACT.plateE=b=>{U.notes.plate=Object.assign({},plateX(),{e:b.dataset.v});save();const p=$(".own-pic");if(p)p.innerHTML=emb(b.dataset.v);$$(".own-e button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))};
function flyleafView(){const got=new Set(U.eggs||[]),n=D_X.filter(x=>got.has(x)).length;
  return `${dBackS}<header class="head"><p class="kick">Pencilled inside the cover</p><h2 class="h2">The flyleaf</h2><p class="lede">The book’s last owner pencilled riddles on the blank page at the front of the book. Each one points to a secret hidden somewhere in these pages. Where a riddle says type, type the word anywhere on a page, or on a phone type it into Search and press Enter. ${n} of ${D_X.length} found${n===D_X.length?": the book is illuminated.":"."}</p></header>
  ${ownerHTML(n)}<ol class="fly-list">${D_FLY.map(([k,t,r],i)=>`<li class="${got.has(k)?"got":""}"><span class="fly-n">${i+1}</span><div><p class="fly-t">${got.has(k)?"✓ "+esc(t):"?"}</p><p class="fly-r">${esc(r).replace(/ \/ /g,"<br>")}</p>${got.has(k)?"":`<details class="fly-w"><summary>A plainer clue</summary><p>${esc(FLY_WARM[k])}</p></details>`}</div></li>`).join("")}</ol>
  <p class="note" style="margin-top:14px">Also hidden: seven small hands (the manicule hunt) and a sealed secret on every poem’s “Did you know?” panel.</p>`}

/* ---------- secrets you type: kiss, swans, priceless ---------- */
{let buf="";document.addEventListener("keydown",e=>{const t=e.target;if(t&&/input|textarea|select/i.test(t.tagName||"")||e.ctrlKey||e.metaKey||e.altKey||!e.key||e.key.length!==1)return;
  buf=(buf+e.key.toLowerCase()).slice(-12);
  if(buf.endsWith("kiss")){buf="";const i=alFind("lp","kissings");alSpawn("al-kiss","<span>x</span>",16,5200,k=>({left:(Math.random()*94)+"vw",animationDelay:(Math.random()*1.2)+"s",fontSize:(1.4+Math.random()*1.6)+"rem"}));
    flyCard("x.kiss","What Shelley asks",i<0?"":alQuote("lp",i,i+1),"‘Love’s Philosophy’, Percy Bysshe Shelley","Every image in the poem is a pair that touches. The argument ends on the one pair that hasn’t yet, and the kiss is still a question.")}
  if(buf.endsWith("swans")){buf="";alSpawn("al-swan",'<svg viewBox="0 0 80 50"><path d="M8 40C20 46 52 46 64 36C70 30 66 22 60 24C54 26 58 34 50 36C40 38 34 30 22 32C14 33 8 36 8 40Z"/><path d="M60 24C58 14 62 6 68 6C72 6 74 10 72 12L66 10"/></svg>',2,9000,k=>({bottom:(4+k*5)+"vh",animationDelay:(k*.6)+"s"}));
    const i=alFind("ws","mate for life");flyCard("x.swans","A pair for life",i<0?"":alQuote("ws",i,i),"‘Winter Swans’, Owen Sheers","Swans are known for staying with one partner. The couple don’t answer in words; their hands answer for them by the end.")}
  if(buf.endsWith("priceless")){buf="";alSpawn("al-moon",'<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="22"/><circle class="al-moon-c" cx="22" cy="24" r="4"/><circle class="al-moon-c" cx="36" cy="36" r="3"/></svg>',1,7000,()=>({}));
    const L=alLines("ss");flyCard("x.moon","The priceless moon",alQuote("ss",L.length-4,L.length-1),"‘Singh Song!’, Daljit Nagra","A shopkeeper who prices everything is asked to price the moon, and for once he won’t.")}
  if(buf.endsWith("kite")){buf="";alSpawn("al-kite",'<svg viewBox="0 0 60 140"><path class="k" d="M30 4L52 30L30 64L8 30Z"/><path class="k2" d="M30 4V64M8 30H52"/><path class="s" d="M30 64C24 84 38 100 28 120C24 128 30 134 26 140"/></svg>',1,7000,()=>({}));
    const i=alFind("mad","Anchor. Kite.");flyCard("x.kite","Anchor and kite",i<0?"":alQuote("mad",i,i),"‘Mother, any distance’, Simon Armitage","Two one-word sentences give the two roles: the mother holds, the son flies. The poem’s last words, ‘to fall or fly’, leave the kite in the air.")}
  if(buf.endsWith("orbit")){buf="";alSpawn("al-orbit",'<span></span>',1,5200,()=>({}));
    const i=alFind("wa","orbit");flyCard("x.orbit","Out of orbit",i<1?"":alQuote("wa",i-1,i),"‘Walking Away’, Cecil Day Lewis","The father remembers his son’s walk to school as if it were a launch into space. ‘Wrenched’ shows how violent the parting felt to him, though the boy was only going to join his friends.")}
  if(buf.endsWith("vines")){buf="";alSpawn("al-vine",'<svg viewBox="0 0 40 400" preserveAspectRatio="none"><path class="v" d="M20 400C4 360 36 330 18 290C2 250 34 220 18 180C4 140 34 110 20 70C10 40 26 20 20 0"/><path class="lf" d="M18 290c-12-4-16-14-14-20 8 2 14 10 14 20ZM18 180c12-4 16-14 14-20-8 2-14 10-14 20ZM20 70c-12-4-16-14-14-20 8 2 14 10 14 20Z"/></svg>',2,6500,k=>(k?{right:"0",transform:"scaleX(-1)"}:{left:"0"}));
    const i=alFind("s29","wild vines");flyCard("x.vines","Wild vines",i<0?"":alQuote("s29",i,i+1),"‘Sonnet 29’, Elizabeth Barrett Browning","Her thoughts grow so thickly round him that they hide the real man. By the end of the sonnet she would rather have him there than think about him.")}
  if(buf.endsWith("movie")){buf="";const m=$("#main");if(m){m.classList.add("al-sepia");setTimeout(()=>m.classList.remove("al-sepia"),5200)}
    const i=alFind("bywm","movie tomorrows");flyCard("x.movie","Fizzy tomorrows",i<0?"":alQuote("bywm",i,i),"‘Before You Were Mine’, Carol Ann Duffy","Duffy pictures her mother as a girl, dreaming of a future like the films. ‘Fizzy’ may suggest excitement that will not last, like the bubbles in a drink.")}
  if(buf.endsWith("leveret")){buf="";alSpawn("al-hare",'<svg viewBox="0 0 90 52"><path d="M6 44C10 30 24 24 40 26C50 27 56 22 62 16C60 8 64 2 68 4C70 6 68 12 66 16C70 12 76 8 78 11C80 14 74 18 70 20C76 22 80 28 78 34C76 40 70 42 64 42L58 46C52 48 40 48 30 46L18 48C12 49 6 48 6 44Z"/><circle class="e" cx="71" cy="25" r="1.6"/></svg>',1,4200,()=>({}));
    const i=alFind("fb","leveret");flyCard("x.hare","Shy as a leveret",i<0?"":alQuote("fb",i,i+1),"‘The Farmer’s Bride’, Charlotte Mew","A leveret is a young hare. The farmer keeps finding animal words for his wife (a hare, a mouse, a leveret), each one tender perhaps, and each one something wild that runs from him.")}
  if(buf.endsWith("suns")){buf="";alSpawn("al-sun","<span></span>",3,5600,k=>({left:(22+k*28)+"vw",animationDelay:(k*.35)+"s"}));const m=$("#main");if(m&&!dQuiet()){m.classList.add("al-white");setTimeout(()=>m.classList.remove("al-white"),4200)}
    const i=alFind("er","three suns");flyCard("x.suns","Three suns",i<0?"":alQuote("er",i,i),"‘Eden Rock’, Charles Causley","No sky has three suns. The light is too bright to be ordinary, which may suggest the Trinity, or simply that this picnic is not quite of this world.")}
})}

/* ---------- secrets you tap: the knell, the tape, the little star, the ink blot ---------- */
{let rings=[];document.addEventListener("click",e=>{const em=e.target.closest&&e.target.closest("#v-poem .ph-emb");if(!em)return;const id=ROUTE.a||S.lastPoem;const now=Date.now();
  if(id==="wwtp"){rings=rings.filter(t=>now-t<2600);rings.push(now);em.classList.remove("al-ring");void em.offsetWidth;em.classList.add("al-ring");
    if(rings.length>=3){rings=[];const i=alFind("wwtp","knell");flyCard("x.knell","The knell",i<1?"":alQuote("wwtp",i-1,i),"‘When We Two Parted’, Lord Byron","A knell is the bell rung for a death. Nobody has died: the bell rings for a love that can’t be mourned in public.")}}
  if(id==="cmg"){alSpawn("al-pulse",'<svg viewBox="0 0 40 36"><path d="M20 34C8 24 2 17 2 10 2 5 6 2 11 2c4 0 7 3 9 6 2-3 5-6 9-6 5 0 9 3 9 8 0 7-6 14-18 24Z"/></svg>',1,4800,()=>({}));const i=alFind("cmg","good heart");flyCard("x.pulse","The good heart",i<0?"":alQuote("cmg",i,i),"‘Climbing My Grandfather’, Andrew Waterhouse","The climb ends on his heart, not on the view from the top. ‘Good’ may describe his kindness as well as his health.")}
  if(id==="lfy"){alSpawn("al-morse",'<span>·−··&ensp;−−−&ensp;···−&ensp;·</span>',1,5600,()=>({}));const i=alFind("lfy","tap out messages");flyCard("x.morse","Messages",i<0?"":alQuote("lfy",i,i),"‘Letters from Yorkshire’, Maura Dooley","‘Tap out’ sounds like Morse code, or a keyboard: two people far apart who stay in touch. The dots and dashes on your screen spell LOVE.")}
  if(id==="fol"){alSpawn("al-furrow",'<span></span><span></span><span></span>',1,5200,()=>({}));const i=alFind("fol","Mapping the furrow");flyCard("x.furrow","The furrow",i<0?"":alQuote("fol",i,i),"‘Follower’, Seamus Heaney","The father’s furrow runs dead straight, ‘exactly’. The child who stumbles behind him cannot yet draw a line like that.")}
  if(id==="mad"){alSpawn("al-tape",'<span></span>',1,4200,()=>({}));const i=alFind("mad","unreeling");flyCard("x.tape","The tape measure",i<0?"":alQuote("mad",i,i+1),"‘Mother, any distance’, Simon Armitage","The tape measures a house and a relationship at once: the further it unreels, the further the son goes from his mother’s hand.")}
})}
{let st=[];document.addEventListener("click",e=>{if(!(e.target.closest&&e.target.closest(".mk-glyph")))return;const now=Date.now();st=st.filter(t=>now-t<4000);st.push(now);
  if(st.length>=5){st=[];alSpawn("al-star",D_STAR,18,4200,k=>({left:(Math.random()*96)+"vw",animationDelay:(Math.random()*1)+"s",width:(12+Math.random()*16)+"px"}));
    setTimeout(()=>flyCard("x.star","The little star","","","‘Asterisk’ comes from the Greek <i>asteriskos</i>, ‘little star’. In this book ✳ marks a line worth exploding, so every star is an invitation to look closer."),300)}},true)}
const AL_BLOT='<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M50 8C46 18 34 10 30 20C26 30 12 24 14 36C16 46 6 50 16 58C24 64 34 56 40 62C44 66 48 62 50 58C52 62 56 66 60 62C66 56 76 64 84 58C94 50 84 46 86 36C88 24 74 30 70 20C66 10 54 18 50 8Z"/></svg>';
function alBlot(){if(ROUTE.v!=="book")return;const root=$("#v-book");if(!root||$(".al-blot",root))return;const b=document.createElement("button");b.type="button";b.className="al-blot"+((U.eggs||[]).includes("x.blot")?" got":"");b.dataset.act="alBlot";b.setAttribute("aria-label","An ink blot on the page");b.innerHTML=AL_BLOT;($(".head",root)||root).append(b)}
ACT.alBlot=b=>{b.classList.add("open");flyCard("x.blot","The ink blot","","","What do you see? A moth, two faces, a heart? What you see in a blot says as much about you as the blot. Poems work a little like that, which is why the exam rewards <i>your</i> interpretation, as long as the words of the poem back it up (AO1).")};

/* ---------- Your trail: where you have been ---------- */
function alTrail(){const t=U.notes.trail;return Array.isArray(t)?t.filter(x=>typeof x==="string"):[]}
function alRecord(){const r=ROUTE;if(!r||r.v==="home")return;const key=r.key;const T=alTrail();if(T[0]&&T[0].split("\t")[0]===key)return;
  const title=(typeof dPlace==="function"?dPlace():r.v).replace(/\t/g," ");U.notes.trail=[key+"\t"+title+"\t"+new Date().toISOString()].concat(T.filter(x=>x.split("\t")[0]!==key)).slice(0,30);
  if(r.v==="poem"&&POEM(r.a)){if(!U.notes.seen||typeof U.notes.seen!=="object")U.notes.seen={};U.notes.seen[r.a]=true;
    if(POEMS.every(p=>U.notes.seen[p.id])&&!(U.eggs||[]).includes("x.fifteen"))setTimeout(()=>{alPetals(14);flyCard("x.fifteen","All fifteen","","","You have opened every poem in the cluster. In 1512 Erasmus told students to read everything once before choosing what to keep. Next, keep the lines you would quote with ☞.")},600)}
  save()}
function alAgo(iso){const d=(Date.now()-new Date(iso))/6e4;if(!(d>=0))return "";if(d<2)return "just now";if(d<60)return Math.round(d)+" min ago";if(d<1440)return Math.round(d/60)+" h ago";const n=Math.round(d/1440);return n===1?"yesterday":n+" days ago"}
function trailHTML(){const T=alTrail().slice(0,10);
  return `<section class="home-sec al-trail"><div class="row"><p class="kick" style="flex:1">Your trail</p>${T.length?`<button type="button" class="btn sm" data-act="alTrailClear">Clear the trail</button>`:""}</div>
   ${T.length?`<p class="note">The last pages you opened, newest first.</p><ol class="trail">${T.map((x,i)=>{const [h,t,at]=x.split("\t");const v=h.split(".")[0];const P=v==="poem"?POEM(h.split(".")[1]):null;
     return `<li style="--i:${i}"><button type="button" data-go="${esc(h)}">${P?`<span class="tr-emb">${emb(P.id)}</span>`:`<span class="tr-dot" aria-hidden="true"></span>`}<span class="tr-t">${esc(t||h)}</span><span class="tr-at">${esc(alAgo(at))}</span></button></li>`}).join("")}</ol>`:`<p class="note">Nothing yet. The pages you open will be listed here.</p>`}
   <p class="note">${POEMS.filter(p=>U.notes.seen&&U.notes.seen[p.id]).length} of 15 poems opened so far.</p></section>`}
ACT.alTrailClear=()=>{U.notes.trail=[];save();rerender()};
{const _b=VIEWS.book;VIEWS.book=(a,b)=>_b(a,b)+trailHTML()}

/* ---------- the timeline of the fifteen ---------- */
const AL_BDAY=Object.fromEntries(Object.entries(BIRTHDAYS).map(([id,[n]])=>[id,[Math.floor(n/100),n%100]]));   /* poets' birthdays, month and day (src/content/year.js) */
const AL_ERAS=[["Romantic",1780,1837],["Victorian",1837,1901],["Edwardian",1901,1914],["Modern",1914,1980],["Contemporary",1980,2030]];
const AL_EVENTS=[
 [1837,"Victoria becomes queen","The Victorian poems are written in an age of strict public manners and private feeling."],
 [1857,"Divorce through the civil courts","The Matrimonial Causes Act: divorce becomes possible without an Act of Parliament, though far easier for husbands than wives."],
 [1882,"Married women may own property","Before the Married Women’s Property Act, a wife’s property passed to her husband. Worth remembering beside ‘The Farmer’s Bride’."],
 [1914,"The First World War","1914 to 1918."],
 [1928,"Votes for women on equal terms","Women gain the vote at 21, the same age as men (some women over 30 could vote from 1918)."],
 [1939,"The Second World War","1939 to 1945."],
 [1969,"The Divorce Reform Act","A marriage can end because it has broken down, without either partner having to be proved at fault."]];
const alYear=s=>{const m=String(s||"").match(/(\d{4})/);return m?+m[1]:null};
function alLife(p){const m=String(p.life||"").match(/(\d{4})(?:\s*[–-]\s*(\d{4}))?/);return m?{b:+m[1],d:m[2]?+m[2]:null}:null}
function alNextBday(){const now=new Date(),y=now.getFullYear();let best=null;Object.entries(AL_BDAY).forEach(([id,[mo,da]])=>{let d=new Date(y,mo-1,da);if(d<new Date(y,now.getMonth(),now.getDate()))d=new Date(y+1,mo-1,da);const n=Math.round((d-new Date(y,now.getMonth(),now.getDate()))/864e5);if(!best||n<best.n)best={id,n,mo,da}});return best}
VIEWS.timeline=()=>{
  const X0=1780,X1=2030,W=1000,x=y=>((y-X0)/(X1-X0)*W);const ord=V.tlOrd||"date";const nb=alNextBday();
  const L=POEMS.map(p=>({p,life:alLife(p),pub:alYear(p.pub)})).sort((a,b)=>ord==="date"?((a.pub||a.life.b+40)-(b.pub||b.life.b+40)):a.p.n-b.p.n);
  const pubs=L.filter(r=>r.pub).map(r=>r.pub),lo=Math.min(...pubs),hi=Math.max(...pubs),after60=pubs.filter(y=>y>=1960).length;
  const rows=L.map((r,i)=>{const {p,life,pub}=r;const end=life.d||new Date().getFullYear();const lit=(U.eggs||[]).includes("x.bday")&&nb&&nb.id===p.id;
    return `<li class="tl-row" style="--i:${i};--pc:${esc(p.colour||"var(--rose)")}"><button type="button" class="tl-lab" data-go="poem.${p.id}"><span class="tl-emb">${emb(p.id)}</span><span><b>${esc(p.title)}</b><span>${esc(p.poet)} · ${esc(p.life)}</span></span></button>
      <div class="tl-track" aria-hidden="true"><span class="tl-life${life.d?"":" alive"}" style="left:${(x(life.b)/10).toFixed(2)}%;width:${((x(end)-x(life.b))/10).toFixed(2)}%"></span>${pub?`<span class="tl-pub${pub>1955?" end":""}" style="left:${(x(pub)/10).toFixed(2)}%"><i>${pub}</i></span>`:""}
      ${nb&&nb.id===p.id?`<button type="button" class="tl-candle${lit?" lit":""}" data-act="alCandle" style="left:${(x(life.b)/10).toFixed(2)}%" aria-label="A candle by ${esc(p.poet)}’s birth year"><svg viewBox="0 0 20 34"><path class="fl" d="M10 2C13 7 13 10 10 12C7 10 7 7 10 2Z"/><path class="wx" d="M6 14H14V32H6Z"/></svg></button>`:""}</div>
      <span class="sr">${esc(p.poet)}, ${esc(p.life)}. ${pub?"Published "+pub+".":""}</span></li>`}).join("");
  const axis=[1800,1850,1900,1950,2000].map(y=>`<span style="left:${(x(y)/10).toFixed(2)}%">${y}</span>`).join("");
  const eras=AL_ERAS.map(([n,a,b],i)=>`<span class="tl-era e${i}${b-a<20?" nar":""}" style="left:${(x(a)/10).toFixed(2)}%;width:${((x(b)-x(a))/10).toFixed(2)}%"><i>${n}</i></span>`).join("");
  const ev=AL_EVENTS.map(([y,t])=>`<span class="tl-ev" style="left:${(x(y)/10).toFixed(2)}%" title="${y}: ${esc(t)}"></span>`).join("");
  return `<header class="head"><p class="kick">Context, told through dates</p><h2 class="h2">The timeline</h2><p class="lede">Fifteen poems written across ${hi-lo} years, from ${lo} to ${hi}. Each line is a poet’s life; each dot is the year the poem first appeared. Tap a poem to open it.</p></header>
   <div class="filters"><div class="frow"><span class="lab">Order</span><span class="seg" role="group" aria-label="Order">${segBtns("tlOrd",ord,[["date","By date"],["order","Anthology order"]])}</span></div></div>
   <div class="tl-wrap"><div class="tl-grid"><div class="tl-bg" aria-hidden="true">${eras}${ev}</div><ol class="tl-rows">${rows}</ol><div class="tl-axis" aria-hidden="true">${axis}</div></div></div>
   <p class="note">Eras are this guide’s rough groupings, not fixed dates. Living poets’ lines run on to today.</p>
   <section class="home-sec"><p class="kick">What the dates tell you</p><ul class="tl-facts">
     <li><b>${pubs.filter(y=>y<1901).length} poems</b> come from the nineteenth century, when the speaker’s feelings often had to be hidden or shaped by strict manners: think of the ‘secret’ in ‘When We Two Parted’.</li>
     <li><b>${after60} poems</b> were published after 1960, and most of these turn from lovers to families: parents, children, grandparents.</li>
     <li>Byron and Shelley were friends and both died young. Their poems are only three years apart.</li></ul></section>
   <section class="home-sec"><p class="kick">Around the poems</p><ol class="tl-evl">${AL_EVENTS.map(([y,t,n])=>`<li><b>${y}</b><span><i>${esc(t)}.</i> ${esc(n)}</span></li>`).join("")}</ol><p class="note">Use context only when it changes how you read a line. A date on its own earns nothing.</p></section>`;
};
ACT.tlOrd=b=>{V.tlOrd=b.dataset.v;rerender()};
ACT.alCandle=b=>{b.classList.add("lit");const nb=alNextBday();if(!nb)return;const p=POEM(nb.id),life=alLife(p);const when=new Date(2000,nb.mo-1,nb.da).toLocaleDateString("en-GB",{day:"numeric",month:"long"});
  flyCard("x.bday","The candle","","",`${esc(p.poet)} was born on ${when} ${life.b}. ${nb.n===0?"That’s today: happy birthday.":nb.n===1?"That’s tomorrow.":`That’s ${nb.n} days from now, the next poet’s birthday in the book.`}`)};
SECTION.timeline="anth";TABOF.timeline="poems";

/* ---------- Quotes: Weigh the evidence and the interpretation clinic ---------- */
const AL_QMODES=[["","The bank"],["weigh","Weigh the evidence"],["clinic","Interpretation clinic"]];
const alQStrip=a=>`<nav class="al-modes" aria-label="Quotes">${AL_QMODES.map(([k,l])=>`<button type="button" class="chip" data-go="quotes${k?"."+k:""}" aria-pressed="${(a||"")===k}">${l}</button>`).join("")}</nav>`;
const alPoemSel=(id,ch,val,all)=>`<label class="lab" for="${id}">Poem</label><select class="inp" id="${id}" data-ch="${ch}">${all?`<option value="all">All fifteen, shuffled</option>`:""}${POEMS.map(p=>`<option value="${p.id}"${val===p.id?" selected":""}>${esc(p.title)}</option>`).join("")}</select>`;
function alWg(){if(!V.wg||!V.wg.list){const pool=WEIGH.map((w,i)=>i).filter(i=>!V.wgP||V.wgP==="all"||WEIGH[i].p===V.wgP);V.wg={list:shuffle(pool),i:0,score:0,streak:0,pick:null}}return V.wg}
function weighView(){const G=alWg(),i=G.list[G.i],w=WEIGH[i];
  const head=`<header class="head"><p class="kick">Argue with a claim</p><h2 class="h2">Weigh the evidence</h2><p class="lede">A reader makes a claim that is too simple. Three lines from the poem: two fit the claim, one argues against it. Find the one that argues against it, and use it to test the claim.</p></header>${alQStrip("weigh")}
   <div class="filters"><div class="frow">${alPoemSel("wg-p","wgP",V.wgP||"all",true)}<span class="mono muted">${G.score} right · streak ${G.streak}</span></div></div>`;
  if(!w)return head+`<div class="box al-done"><p class="bt">${G.score} of ${G.list.length}</p><p>Every claim weighed. ${G.score===G.list.length?"Not one slip.":"Try again, or choose one poem to drill."}</p><button type="button" class="btn pri" data-act="wgNew">Weigh again</button></div>`;
  const P=POEM(w.p);
  return head+`<div class="al-claim"><span class="qc-emb">${emb(w.p)}</span><p class="al-c-k">Claim ${G.i+1} of ${G.list.length} · ‘${esc(P.title)}’</p><p class="al-c-q">“${esc(w.claim)}”</p>
    <p class="note">Which line argues against it?</p><div class="al-opts">${w.o.map((o,j)=>`<button type="button" class="al-opt${G.pick!=null?(j===w.a?" right":j===G.pick?" wrong":""):""}" data-act="wgPick" data-j="${j}"${G.pick!=null?" disabled":""}>‘${esc(o).replace(/ \/ /g," / ")}’</button>`).join("")}</div>
    ${G.pick!=null?`<p class="al-why"><b>${G.pick===w.a?"Yes.":"Not that one."}</b> ${esc(w.why)}</p><div class="row"><button type="button" class="btn pri" data-act="wgNext">Next claim</button></div>`:""}</div>`}
ACT.wgPick=b=>{const G=alWg(),w=WEIGH[G.list[G.i]];if(G.pick!=null)return;G.pick=+b.dataset.j;if(G.pick===w.a){G.score++;G.streak++;if(G.streak>=5)setTimeout(()=>flyCard("x.close","The close reader","","","Five claims in a row, each one answered with the line that argues back. Testing a reading against the text like this is part of what makes an answer ‘critical’, a word the top level of the mark scheme uses."),400)}else G.streak=0;rerender()};
ACT.wgNext=()=>{const G=alWg();G.i++;G.pick=null;rerender()};
ACT.wgNew=()=>{V.wg=null;rerender()};
CH.wgP=t=>{V.wgP=t.value;V.wg=null;rerender();const s=$("#wg-p");s&&s.focus()};
const AL_BOLD=/\b(always|never|clearly|obviously|definitely|proves?|certainly|all|every|wanted|hates?|loves? him|is saying)\b/gi;
function clinicView(){const ids=CLINIC.map((c,i)=>i).filter(i=>!V.clP||V.clP==="all"||CLINIC[i].p===V.clP);const k=Math.min(V.clI||0,ids.length-1),i=ids[k],c=CLINIC[i];const P=POEM(c.p);
  return `<header class="head"><p class="kick">Repair a sentence</p><h2 class="h2">Interpretation clinic</h2><p class="lede">Each patient is a sentence that says too much: a reading stated as fact, a guess at what the poet ‘wanted’, a sweeping ‘always’. Rewrite it so it argues, with a quotation, and still sounds sure of itself.</p></header>${alQStrip("clinic")}
   <div class="filters"><div class="frow">${alPoemSel("cl-p","clP",V.clP||"all",true)}<span class="mono muted">Patient ${k+1} of ${ids.length}</span></div></div>
   <div class="al-patient"><span class="qc-emb">${emb(c.p)}</span><p class="al-c-k">‘${esc(P.title)}’</p><p class="al-bad">${esc(c.bad).replace(AL_BOLD,m=>`<mark>${m}</mark>`)}</p>
    <div class="al-rx">${ta("notes.clinic.c"+i,"Your repaired sentence …",3,"Your repaired sentence")}
     <ul class="al-checks" aria-live="polite"><li data-k="hedge">A tentative word (may, suggests, perhaps)</li><li data-k="quote">A quotation in quotation marks</li><li data-k="bold">No ‘always’, ‘obviously’ or ‘clearly’</li><li data-k="effect">Says what the words do (suggests, shows, makes)</li></ul></div>
    <div class="row"><button type="button" class="btn" data-act="clFix">${V.clFix?"Hide the repair":"Compare with a repair"}</button></div>
    ${V.clFix?`<div class="al-fix"><p><b>One repair:</b> ${esc(c.fix)}</p><p class="note">${esc(c.why)}</p></div>`:""}
    <div class="row al-nav"><button type="button" class="btn sm" data-act="clMove" data-d="-1"${k?"":" disabled"}>← Previous</button><button type="button" class="btn sm pri" data-act="clMove" data-d="1"${k<ids.length-1?"":" disabled"}>Next patient →</button></div></div>`}
function alClCheck(){const t=$(".al-rx textarea");if(!t)return;const v=t.value;const on={hedge:/\b(may|might|could|suggests?|perhaps|possibly|seems?|one reading|arguably|implies)\b/i.test(v),quote:/[‘“'"][^‘’“”'"]{3,}[’”'"]/.test(v),bold:v.trim().length>12&&!/\b(always|never|clearly|obviously|definitely|certainly)\b/i.test(v),effect:/\b(suggests?|shows?|makes?|implies|conveys|creates?|emphasises|presents?|reveals?|hints?)\b/i.test(v)};
  $$(".al-checks li").forEach(li=>li.classList.toggle("on",!!on[li.dataset.k]))}
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest(".al-rx"))alClCheck();if(e.target.closest&&e.target.closest(".drc"))alDrcCount()});
ACT.clFix=()=>{V.clFix=!V.clFix;rerender()};
ACT.clMove=b=>{V.clI=Math.max(0,(V.clI||0)+ +b.dataset.d);V.clFix=false;rerender()};
CH.clP=t=>{V.clP=t.value;V.clI=0;V.clFix=false;rerender();const s=$("#cl-p");s&&s.focus()};
{const _q=VIEWS.quotes;VIEWS.quotes=(a,b)=>{if(a==="weigh")return weighView();if(a==="clinic")return clinicView();return _q(a,b).replace("</header>","</header>"+alQStrip(""))}}
AFTER.quotes=(a)=>{if(a==="clinic")alClCheck()};

/* ---------- Write: Draft, revise, compare ---------- */
const AL_WMODES=[["","Plan an answer"],["drc","Draft, revise, compare"]];
const alWStrip=a=>`<nav class="al-modes" aria-label="Write">${AL_WMODES.map(([k,l])=>`<button type="button" class="chip" data-go="write${k?"."+k:""}" aria-pressed="${(a||"")===k}">${l}</button>`).join("")}</nav>`;
const AL_TASKS=[
 ["Zoom in","Choose one word in your quotation and give it a sentence of its own: what does that word suggest, and why that word and not another?"],
 ["A second reading","Add a sentence that begins ‘Alternatively,’ or ‘However, it could also suggest …’ and offers a different reading of the same quotation."],
 ["Sharper verbs","Swap every ‘shows’ for a more exact verb: suggests, exposes, undercuts, softens, insists, hints."],
 ["The comparison","Add a sentence that links to the other poem with a connective (similarly, whereas, in contrast) and one short quotation from it."],
 ["Context that matters","Add one piece of context that changes how a line reads, not one that sits beside it. Ask: so what does that make the line mean?"],
 ["Cut it down","Cut ten words that do nothing. Look first at sentences that retell the story."]];
function drcView(){const p=POEM(V.drcP)||POEM(S.lastPoem)||POEMS[0],id=p.id,Wr=p.page.write,B=POEM(Wr.partner);const t=AL_TASKS[(V.drcT||0)%AL_TASKS.length];
  const g=k=>(U.notes.drc&&U.notes.drc[id]&&U.notes.drc[id][k])||"";
  return `<header class="head"><p class="kick">One paragraph, three goes</p><h2 class="h2">Draft, revise, compare</h2><p class="lede">Write one paragraph. Improve it with one revision task. Only then look at the models, and name one thing they do that yours doesn’t yet.</p></header>${alWStrip("drc")}
   <div class="filters"><div class="frow">${alPoemSel("drc-p","drcP",id,false)}</div></div>
   <div class="drc">
    <section class="drc-s"><p class="drc-n"><span>1</span> Draft</p><p class="al-c-q">${esc(Wr.q)}</p><p class="note">One paragraph, six to eight sentences: a point, a quotation, a word to zoom in on, what it suggests${B?`, and a link to ‘${esc(B.title)}’`:""}. Ten minutes.</p>${ta(`notes.drc.${id}.d`,"Your paragraph …",8,"Your draft paragraph")}<p class="mono muted drc-wc" data-k="d"></p></section>
    <section class="drc-s"><p class="drc-n"><span>2</span> Revise</p><div class="drc-task"><b>${esc(t[0])}</b><p>${esc(t[1])}</p><button type="button" class="btn sm" data-act="drcT">Another task</button></div>
     <div class="row"><button type="button" class="btn sm" data-act="drcCopy"${g("r")?" disabled":""}>Start from my draft</button></div>${ta(`notes.drc.${id}.r`,"Your revised paragraph …",8,"Your revised paragraph")}<p class="mono muted drc-wc" data-k="r"></p></section>
    <section class="drc-s"><p class="drc-n"><span>3</span> Compare</p>${V.drcM?`<div class="models">${Wr.models.map(m=>modelHTML(m,true)).join("")}</div>`:`<p class="note">Open the models only once you have revised. Look at how each one is built, and keep your own wording.</p>`}
     <div class="row"><button type="button" class="btn${V.drcM?"":" pri"}" data-act="drcM">${V.drcM?"Hide the models":"Compare with the models"}</button></div>
     ${ta(`notes.drc.${id}.c`,"Which model is yours closest to? Name one move it makes that yours doesn’t yet.",3,"Your comparison")}</section>
   </div>`}
function alDrcCount(){$$(".drc-wc").forEach(e=>{const t=$(`textarea[data-store="notes.drc.${(POEM(V.drcP)||POEM(S.lastPoem)||POEMS[0]).id}.${e.dataset.k}"]`);if(!t)return;const v=t.value.trim(),n=v?v.split(/\s+/).length:0,h=(v.match(/\b(may|might|could|suggests?|perhaps|possibly|alternatively)\b/gi)||[]).length,q=(v.match(/[‘“][^’”]{3,}[’”]/g)||[]).length;e.textContent=n?`${n} words · ${q} quotation${q===1?"":"s"} · ${h} tentative word${h===1?"":"s"}`:""})}
ACT.drcT=()=>{V.drcT=(V.drcT||0)+1;rerender()};ACT.drcM=()=>{V.drcM=!V.drcM;rerender()};
ACT.drcCopy=()=>{const id=(POEM(V.drcP)||POEM(S.lastPoem)||POEMS[0]).id;const d=getPath(`notes.drc.${id}.d`)||"";if(!d.trim()){toast("Write a draft first");return}setPath(`notes.drc.${id}.r`,d);rerender()};
CH.drcP=t=>{V.drcP=t.value;V.drcM=false;rerender();const s=$("#drc-p");s&&s.focus()};
{const _w=VIEWS.write;VIEWS.write=(a,b)=>a==="drc"?drcView():_w(a,b).replace("</header>","</header>"+alWStrip(""))}
{const prev=AFTER.write;AFTER.write=(a,b)=>{if(prev)prev(a,b);if(a==="drc")alDrcCount()}}

/* ---------- flair ---------- */
/* a crayon underline draws itself under each new page's title */
/* measured from the words themselves, one stroke under each line, so it ends where the title ends however it wraps */
const AL_UL='<svg class="al-ul" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 8C60 3 120 10 180 6S270 4 297 7"/></svg>';
function alUlLines(h){const L=[],w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(n.parentElement.closest("svg")||!n.textContent.trim())continue;const r=document.createRange();r.selectNodeContents(n);
    for(const b of r.getClientRects()){if(!b.width)continue;const l=L.find(x=>Math.abs(x.b-b.bottom)<b.height/2);if(l){l.l=Math.min(l.l,b.left);l.r=Math.max(l.r,b.right)}else L.push({l:b.left,r:b.right,b:b.bottom})}}
  return L}
function alUlDraw(h){$$(".al-ul",h).forEach(e=>e.remove());let L=alUlLines(h);h.classList.toggle("al-wrap",L.length>1);if(L.length>1)L=alUlLines(h);const o=h.getBoundingClientRect();
  h.insertAdjacentHTML("beforeend",L.map((x,i)=>AL_UL.replace('class="al-ul"',`class="al-ul" style="left:${(x.l-o.left).toFixed(1)}px;top:${(x.b-o.top-5).toFixed(1)}px;width:${(x.r-x.l).toFixed(1)}px;--i:${i}"`)).join(""))}
function alUnder(){const v=$("#main .view");if(!v||v.classList.contains("still"))return;const h=$(".head .h2",v);if(!h||$(".al-ul",h))return;alUlDraw(h)}
/* fonts arriving late, or a new width, move the words: redraw the strokes in place, without drawing them again */
{let t=0;const again=()=>{const h=$("#main .view:not(.still) .head .h2");if(h&&$(".al-ul",h)){h.classList.add("al-ul-still");alUlDraw(h)}};
  addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(again,120)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(again)}
/* a poem card's emblem redraws itself in crayon when you point at it */
document.addEventListener("pointerover",e=>{const c=e.target.closest&&e.target.closest(".card,.qc,.tl-lab");if(!c||dQuiet()||c.dataset.inked)return;const sv=$(".emb",c);if(!sv)return;c.dataset.inked="1";
  $$("path,circle",sv).forEach((el,k)=>{if(el.getAttribute("stroke-dasharray")||el.classList.contains("f"))return;el.setAttribute("pathLength","1");el.style.setProperty("--k",k)});sv.classList.add("al-redraw");setTimeout(()=>{sv.classList.remove("al-redraw");delete c.dataset.inked},1600)});
/* a little rubber stamp when a line is kept */
{const orig=ACT.keep;if(orig)ACT.keep=(b,e)=>{orig(b,e);try{const btn=$(`[data-act="keep"][data-p="${b.dataset.p}"][data-q="${CSS.escape(b.dataset.q)}"]`)||b;if(btn.getAttribute("aria-pressed")!=="true"||dQuiet())return;const r=btn.getBoundingClientRect();
  const s=document.createElement("div");s.className="al-stamp";s.setAttribute("aria-hidden","true");s.innerHTML="<span>☞ kept</span>";s.style.left=(r.left+r.width/2)+"px";s.style.top=(r.top+window.scrollY-6)+"px";document.body.append(s);setTimeout(()=>s.remove(),1400)}catch(err){}}}
/* the reading thread: a red line in the margin that fills as you read down a long page */
let AL_THREAD=null;
{const th=document.createElement("div");th.className="al-thread";th.setAttribute("aria-hidden","true");document.body.append(th);
  const upd=()=>{const h=document.documentElement.scrollHeight-innerHeight;th.style.setProperty("--p",h>400?Math.min(1,scrollY/h).toFixed(3):0)};addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);AL_THREAD=upd}

/* ---------- after every page is drawn ---------- */
function alPost(){try{alRecord();alUnder();alBlot();alDrift();if(AL_THREAD)AL_THREAD()}catch(e){console.error(e)}}
{const m=document.getElementById("main");if(m&&"MutationObserver" in window)new MutationObserver(alPost).observe(m,{childList:true})}

/* ---------- cleverer secrets: the volta, da-DUM, over the edge, counting love, no more a roving ---------- */
/* the Konami code turns the page, as a sonnet turns at its volta */
{const K=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];let k=0;
  document.addEventListener("keydown",e=>{const t=e.target;if(t&&/input|textarea|select/i.test(t.tagName||""))return;const key=e.key.length===1?e.key.toLowerCase():e.key;k=key===K[k]?k+1:(key===K[0]?1:0);
    if(k===K.length){k=0;const m=$("#main");if(m&&!dQuiet()){m.classList.remove("al-volta");void m.offsetWidth;m.classList.add("al-volta");setTimeout(()=>m.classList.remove("al-volta"),1500)}
      flyCard("x.volta","The volta","","","<i>Volta</i> is Italian for ‘turn’. A sonnet turns its argument, often at line 9, and the page just did the same. ‘Sonnet 29’ turns early, on ‘Yet’ in line 5, from thinking of her lover to wanting him there instead.")}})}
/* type "iamb" and the name on the cover keeps the beat: da-DUM */
{let buf="";document.addEventListener("keydown",e=>{const t=e.target;if(t&&/input|textarea|select/i.test(t.tagName||"")||!e.key||e.key.length!==1)return;buf=(buf+e.key.toLowerCase()).slice(-6);
  if(buf.endsWith("iamb")){buf="";const w=$(".mark .wm");if(w&&!dQuiet()){const txt=w.textContent;w.innerHTML=[...txt].map((c,i)=>`<span class="al-beat${i%2?" up":""}" style="--d:${i*.09}s">${esc(c)}</span>`).join("");setTimeout(()=>{w.textContent=txt},2600)}
    flyCard("x.iamb","Da-DUM","","","An iamb is one soft beat and one strong one: da-DUM, like a heartbeat. Five in a line make iambic pentameter, the beat of the sonnet. Say ‘I <b>think</b> of <b>thee</b>’ aloud and you can hear Barrett Browning’s heart in it.")}
  if(buf.endsWith("love")){buf="";const tally=POEMS.map(p=>({p,n:(p.stanzas.flat().join(" ").match(/\blov(e|es|ed|er|ers|ing|ely)\b/gi)||[]).length})).sort((a,b)=>b.n-a.n);const tot=tally.reduce((s,x)=>s+x.n,0),none=tally.filter(x=>!x.n).length;
    flyCard("x.love","Counting love","","",`Across the fifteen poems, ‘love’ and its family (loved, lover, loving…) appear <b>${tot}</b> times, most often in ‘${esc(tally[0].p.title)}’ (${tally[0].n}). <b>${none}</b> of the fifteen never use the word at all. The cluster is called Love and Relationships, but many of its poems show love without naming it.`)}})}
/* select a phrase that runs over a line end: enjambment, done by hand */
{let tm=0;document.addEventListener("selectionchange",()=>{clearTimeout(tm);tm=setTimeout(()=>{if(ROUTE.v!=="poem")return;const s=getSelection();if(!s||s.isCollapsed||String(s).trim().split(/\s+/).length<3)return;
  const a=s.anchorNode&&s.anchorNode.parentElement&&s.anchorNode.parentElement.closest('[id^="L-"]'),b=s.focusNode&&s.focusNode.parentElement&&s.focusNode.parentElement.closest('[id^="L-"]');
  if(!a||!b||a===b)return;if(Math.abs(+a.dataset.n-(+b.dataset.n))!==1||(U.eggs||[]).includes("x.enjamb"))return;
  flyCard("x.enjamb","Over the edge","","","You just carried a phrase over the end of a line. Poets call that <i>enjambment</i> (from the French for ‘straddling’). It can make a line hurry on, or leave a word hanging for a moment before the next line lands.")},700)})}
/* open the book after midnight: Byron, who knew about late nights */
setTimeout(()=>{const h=new Date().getHours();if(h<4&&!(U.eggs||[]).includes("x.rove"))flyCard("x.rove","No more a roving","So, we’ll go no more a roving<br>So late into the night,","Lord Byron, 1817 (not in the anthology)","Byron wrote this at twenty-nine, tired of late nights in Venice. Revision done after midnight is mostly forgotten by morning. Close the book; it will keep your place.")},3500);

/* ---------- Which poem are you? A quiz, for fun (Play) ---------- */
const AL_WHO_Q=[
 ["A rainy Saturday. You…",[["write a long letter by hand",["lfy","wwtp"]],["go for a walk with someone and say nothing",["ws","nt"]],["get the old family photos out",["bywm","er"]],["build a case for staying in bed",["lp","ss"]]]],
 ["Your love language is…",[["persuasion",["lp"]],["quiet loyalty",["fol","wa","cmg"]],["jokes",["ss","bywm"]],["thinking about them constantly",["s29","lfy"]]]],
 ["Pick a place.",[["a frozen pond in winter",["nt","ws"]],["a field at first light",["fol","fb"]],["an empty house and a tape measure",["mad"]],["a picnic on a riverbank",["er"]]]],
 ["Someone is leaving. You…",[["wave until they’re out of sight",["wa","mad"]],["never mention it again, and think about it for ever",["wwtp","nt"]],["write it down",["lfy","s29"]],["pretend it isn’t happening",["lp","ss"]]]],
 ["Choose a colour.",[["grey",["nt","wwtp"]],["polka-dot red",["bywm","ss"]],["leaf green",["s29","cmg","fb"]],["sky blue",["er","wa"]]]],
 ["In a group project you’re…",[["the one everyone follows",["fol"]],["the one who climbs over every obstacle",["cmg","mad"]],["the peacemaker",["ws","er"]],["the one with the best speech",["lp","ss"]]]]];
const AL_WHO_A={
 wwtp:"You keep secrets beautifully and grudges even better. You would rather say nothing than the wrong thing, and then think about it for years.",
 lp:"You can make anything sound like a law of nature if it gets you what you want. Persuasive, musical, and a little too pleased with your own logic.",
 s29:"You think about people so much that your thoughts grow leaves. But you would still rather have them here than in your head.",
 nt:"Unimpressed. You remember exactly what the weather was doing on the day it all went wrong, and you are not letting it go.",
 lfy:"You keep in touch the old-fashioned way and wonder whether other people’s lives are more real than yours. They aren’t. Write back.",
 fb:"You need space, and you notice straight away when people don’t give you any. Quiet, watchful, and nobody’s possession.",
 wa:"You are still waving at the school gate after everyone else has gone in. Letting go is hard; you know it is love anyway.",
 er:"Calm, a little dreamy, fond of a picnic done properly. You believe the people you love are only just across the stream.",
 fol:"You admire the people ahead of you. One day you will turn round and find them following you. Be kind about it.",
 mad:"Practical with a tape measure, poetic about everything else. Ready to leave home, as long as someone is holding the other end.",
 bywm:"You like old photos more than new ones, and you would swap places with someone at nineteen for one night out.",
 ws:"You would rather walk in silence than talk it through, and somehow it is all mended by the end of the walk.",
 ss:"Funny, romantic and terrible at running the shop. Some things are priceless, and you know exactly which.",
 cmg:"Patient, curious and up for a challenge. You would climb a mountain, especially if the mountain were someone you love."};
function whoView(){const W=V.who||(V.who={i:0,sc:{}});const back=`<p class="d-back"><button type="button" class="btn sm" data-go="play">← Back to the Scrapbook</button></p>`;
  if(W.i<AL_WHO_Q.length){const [q,os]=AL_WHO_Q[W.i];
    return `${back}<header class="head"><p class="kick">A quiz, entirely unscientific</p><h2 class="h2">Which poem are you?</h2><p class="lede">Six questions, and your answers choose a poem.</p></header>
     <div class="al-claim who"><p class="al-c-k">Question ${W.i+1} of ${AL_WHO_Q.length}</p><p class="al-c-q">${esc(q)}</p><div class="al-opts">${os.map(([t],j)=>`<button type="button" class="al-opt" data-act="whoPick" data-j="${j}">${esc(t)}</button>`).join("")}</div>
     <div class="who-dots" aria-hidden="true">${AL_WHO_Q.map((_,k)=>`<i class="${k<W.i?"on":""}"></i>`).join("")}</div></div>`}
  if(!W.r){const best=Math.max(...POEMS.map(p=>W.sc[p.id]||0));const top=POEMS.filter(p=>(W.sc[p.id]||0)===best);W.r=top[Math.floor(Math.random()*top.length)].id}
  const p=POEM(W.r);
  return `${back}<header class="head"><p class="kick">A quiz, entirely unscientific</p><h2 class="h2">Which poem are you?</h2></header>
   <div class="who-card" style="--pc:${esc(p.colour||"var(--rose)")}"><span class="d-tape" aria-hidden="true"></span><span class="who-emb">${emb(p.id)}</span><p class="al-c-k">You are…</p><h3>‘${esc(p.title)}’</h3><p class="who-by">${esc(p.poet)}, ${esc(String(p.pub))}</p><p class="who-a">${esc(AL_WHO_A[p.id]||"")}</p>${WHO_FAIR[p.id]?`<div class="who-f"><p class="who-l">‘${esc(WHO_FAIR[p.id][0].replace(/[,.;:]$/,""))}’</p><p>${esc(WHO_FAIR[p.id][1])}</p></div>`:""}
    <div class="row"><button type="button" class="btn pri" data-go="poem.${p.id}">Read your poem</button><button type="button" class="btn" data-act="whoAgain">Ask again</button></div></div>`}
ACT.whoPick=b=>{const W=V.who;const [,os]=AL_WHO_Q[W.i];os[+b.dataset.j][1].forEach(id=>{W.sc[id]=(W.sc[id]||0)+1});W.i++;rerender()};
ACT.whoAgain=()=>{V.who=null;rerender()};
{const _p=VIEWS.play;VIEWS.play=(a,b)=>a==="who"?whoView():_p(a,b)}

/* ---------- the seals of the book: small things done, shown as wax seals in My book ---------- */
function alSeals(){const ex=Object.values(U.ex||{}).some(o=>o&&Object.keys(o).length),seen=POEMS.filter(p=>U.notes.seen&&U.notes.seen[p.id]).length,st=POEMS.filter(p=>U.studied[p.id]).length,
  cl=Object.values(U.notes.clinic||{}).filter(v=>String(v).trim().length>15).length,drc=Object.values(U.notes.drc||{}).some(o=>o&&["d","r","c"].every(k=>String(o[k]||"").trim())),
  fly=D_X.filter(x=>(U.eggs||[]).includes(x)).length,pl=Object.values(dPlay()).some(v=>+v>0);
  return [["✳","First explosion","Explode a line and write in a lens",ex],["☞","Keeper","Keep five lines",U.saved.length>=5],["✓","Five studied","Mark five poems studied",st>=5],["15","All fifteen","Open every poem",seen===15],
   ["⚖","Close reader","Five claims weighed in a row",(U.eggs||[]).includes("x.close")],["✎","Clinician","Repair three sentences",cl>=3],["3","Three goes","Draft, revise and compare one paragraph",drc],["✉\uFE0E","Secret keeper","Find five secrets on the flyleaf",fly>=5],["★","Player","Score in any game",pl]]}
function sealsHTML(){const L=alSeals(),n=L.filter(x=>x[3]).length;
  return `<section class="home-sec al-seals-s"><p class="kick">The seals of the book · ${n} of ${L.length}</p><p class="note">One seal for each of these, once you have done it.</p>
   <ul class="al-seals">${L.map(([g,t,d,on])=>`<li class="${on?"on":""}"><span class="al-seal" aria-hidden="true">${g}</span><b>${esc(t)}</b><span>${esc(d)}</span><span class="sr">${on?"Earned":"Not yet"}</span></li>`).join("")}</ul></section>`}
{const _b=VIEWS.book;VIEWS.book=(a,b)=>{const h=_b(a,b);const i=h.lastIndexOf('<section class="home-sec al-trail">');return i<0?h+sealsHTML():h.slice(0,i)+sealsHTML()+h.slice(i)}}

/* ---------- revision postcards (Play): a quotation on the front, your note on the back ---------- */
/* today's five: chosen by the date from every poem's anchors, the ones with nothing on the back first */
const pcKey=(p,l)=>"c_"+p+"_"+String(l).replace(/[^\w]/g,"_");
function pcFive(){const d=new Date(),day=d.toDateString();if(V.pcDay===day&&V.pc5)return V.pc5;V.pcDay=day;const N=U.notes.cards||{},seed=d.getFullYear()*372+d.getMonth()*31+d.getDate(),blank=c=>String(N[pcKey(c.p,c.l)]||"").trim()?1:0;
  const L=POEMS.flatMap(p=>p.anchors.map(a=>({p:p.id,q:a[0],l:String(a[1])}))).map((c,i)=>[blank(c),dRnd(i+1,seed%997),c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
  const out=[];L.forEach(c=>{if(out.length<5&&!out.some(x=>x.p===c.p))out.push(c)});return V.pc5=out}
const pcSrc=()=>V.pcSrc==="kept"&&U.saved.length?"kept":V.pcSrc==="poem"?"poem":"five";
function alCards(){if(pcSrc()==="five")return pcFive();const kept=U.saved.map(s=>({p:s.p,q:s.q,l:String(s.l||"")})).filter(x=>POEM(x.p));
  const P=POEM(V.pcP)||POEM(S.lastPoem)||POEMS[0];const anch=P.anchors.map(a=>({p:P.id,q:a[0],l:String(a[1])}));
  return V.pcSrc==="kept"&&kept.length?kept:anch}
function cardView(){const L=alCards(),i=((V.pcI||0)%L.length+L.length)%L.length,c=L[i],p=POEM(c.p),key=pcKey(c.p,c.l);const kept=U.saved.length;
  return `<p class="d-back"><button type="button" class="btn sm" data-go="play">← Back to the Scrapbook</button></p>
  <header class="head"><p class="kick">Wish you were here</p><h2 class="h2">Revision postcards</h2><p class="lede">On the back, tell yourself what the line shows and which one word to zoom in on. Five cards a day, and the ones you have not written come first.</p></header>
  <div class="filters"><div class="frow"><span class="lab">From</span><span class="seg" role="group" aria-label="Cards from">${segBtns("pcSrc",pcSrc(),[["five","Today’s five"],["poem","One poem"]].concat(kept?[["kept",`My kept lines (${kept})`]]:[]))}</span>
   ${pcSrc()!=="poem"?"":alPoemSel("pc-p","pcP",p.id,false)}</div></div>
  <div class="pc-wrap"><div class="pc${V.pcFlip?" flip":""}" style="--pc:${esc(p.colour||"var(--rose)")}">
   <div class="pc-face pc-front"><span class="pc-stamp">${emb(p.id)}<i>P${p.n}</i></span><span class="pc-mark" aria-hidden="true"><b>${esc(p.title)}</b><i>line ${esc(c.l)}</i></span>
    <p class="pc-q">${esc(c.q).replace(/ \/ /g,"<br>")}</p><p class="pc-by">‘${esc(p.title)}’ · ${esc(p.poet)}</p></div>
   <div class="pc-face pc-back"><p class="pc-dear">Dear future me,</p>${ta("notes.cards."+key,"What does this line show? Which one word would you zoom in on, and why?",5,"Your note on the back")}<p class="pc-sig">Love, me (revising, ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long"})})</p></div>
  </div></div>
  <div class="row pc-tools"><button type="button" class="btn sm" data-act="pcMove" data-d="-1" aria-label="Previous card">←</button><span class="mono muted">${i+1} of ${L.length}</span><button type="button" class="btn sm" data-act="pcMove" data-d="1" aria-label="Next card">→</button>
   <button type="button" class="btn sm pri" data-act="pcFlip">${V.pcFlip?"Turn to the front":"Turn it over"}</button><button type="button" class="btn sm" data-act="explode" data-p="${c.p}" data-l="${parseInt(c.l)||1}">✳ Explode it</button><button type="button" class="btn sm" data-act="dPrint">Print</button></div>`}
ACT.pcSrc=b=>{V.pcSrc=b.dataset.v;V.pcI=0;V.pcFlip=false;rerender()};
CH.pcP=t=>{V.pcP=t.value;V.pcI=0;V.pcFlip=false;rerender();const s=$("#pc-p");s&&s.focus()};
ACT.pcMove=b=>{V.pcI=(V.pcI||0)+ +b.dataset.d;V.pcFlip=false;rerender()};
ACT.pcFlip=()=>{V.pcFlip=!V.pcFlip;const c=$(".pc");if(c){c.classList.toggle("flip",V.pcFlip);const b=$('[data-act="pcFlip"]');if(b)b.textContent=V.pcFlip?"Turn to the front":"Turn it over";if(V.pcFlip){const t=$(".pc-back textarea");t&&setTimeout(()=>t.focus({preventScroll:true}),500)}}};
{const _p=VIEWS.play;VIEWS.play=(a,b)=>a==="card"?cardView():_p(a,b)}

/* ---------- the season on the title page: a few things drift down (leaves, snow, blossom or seeds); catch one ---------- */
function alSeason(){const m=new Date().getMonth();return m>=8&&m<=10?"leaf":m===11||m<=1?"snow":m<=4?"blossom":"seed"}
const AL_DRIFT={leaf:'<svg viewBox="0 0 24 24"><path d="M12 2C18 6 20 14 12 22C4 14 6 6 12 2Z"/><path class="v" d="M12 4V21"/></svg>',snow:'<svg viewBox="0 0 24 24"><path class="v" d="M12 2V22M3 7L21 17M21 7L3 17"/></svg>',
 blossom:'<svg viewBox="0 0 24 24"><g><circle cx="12" cy="6" r="4"/><circle cx="18" cy="11" r="4"/><circle cx="15" cy="18" r="4"/><circle cx="9" cy="18" r="4"/><circle cx="6" cy="11" r="4"/></g><circle class="c" cx="12" cy="12" r="2.5"/></svg>',seed:'<svg viewBox="0 0 24 24"><path class="v" d="M12 22V10M12 10L6 3M12 10L18 3M12 10L12 2M12 10L4 8M12 10L20 8"/></svg>'};
const AL_CATCH={leaf:["nt","fallen from an ash","‘Neutral Tones’, Thomas Hardy","Hardy’s leaves have already fallen and gone grey before the poem starts: the relationship is over before we arrive."],
 snow:["ws","clouds had given","‘Winter Swans’, Owen Sheers","The weather has spent itself, and the couple walk without talking."],
 blossom:["s29","twine and bud","‘Sonnet 29’, Elizabeth Barrett Browning","Her thoughts grow like vines round a tree. In spring everything buds; in the sonnet she wants the real tree, not the leaves."],
 seed:["er","three suns","‘Eden Rock’, Charles Causley","A summer picnic in a strange, bright light."]};
function alDrift(){if(ROUTE.v!=="home"||dQuiet())return;const v=$("#v-home");if(!v||v.classList.contains("still")||$(".al-drift",v))return;const k=alSeason();
  const box=document.createElement("div");box.className="al-drift al-"+k;
  for(let i=0;i<5;i++){const b=document.createElement("button");b.type="button";b.className="al-dr";b.dataset.act="alCatch";b.setAttribute("aria-label",{leaf:"A falling leaf",snow:"A snowflake",blossom:"A falling blossom",seed:"A drifting seed"}[k]);b.innerHTML=AL_DRIFT[k];
    b.style.left=(8+i*19+Math.random()*8)+"%";b.style.animationDelay=(i*2.6+Math.random()*2)+"s";b.style.animationDuration=(14+Math.random()*8)+"s";b.style.width=(14+Math.random()*10)+"px";box.append(b)}
  v.prepend(box)}
ACT.alCatch=b=>{const k=alSeason(),[id,w,src,note]=AL_CATCH[k];const i=alFind(id,w);b.classList.add("caught");flyCard("x.leaf","Something falling",i<0?"":alQuote(id,i,i),src,note)};

/* type "hardy" and the colour drains out of the page for a moment, like the pond in ‘Neutral Tones’ */
{let buf="";document.addEventListener("keydown",e=>{const t=e.target;if(t&&/input|textarea|select/i.test(t.tagName||"")||!e.key||e.key.length!==1)return;buf=(buf+e.key.toLowerCase()).slice(-6);
  if(buf.endsWith("hardy")){buf="";R.classList.add("al-grey");setTimeout(()=>R.classList.remove("al-grey"),dQuiet()?1500:4500);const i=alFind("nt","were grey");
    flyCard("x.grey","Neutral tones",i<0?"":alQuote("nt",i,i),"‘Neutral Tones’, Thomas Hardy","‘Neutral tones’ are greys: no colour, no warmth. Hardy drains the scene of colour to match a love that has gone cold. Your screen just did the same.")}})}

/* ---------- Classroom: Method bingo ---------- */
if(typeof BOARDS!=="undefined"&&!BOARDS.some(b=>b[0]==="bingo"))BOARDS.splice(BOARDS.findIndex(b=>b[0]==="timer"),0,["bingo","Method bingo","Check"]);
function alBingo(){if(!V.bingo){const T=shuffle(TERMS.slice()).slice(0,16);V.bingo={t:T.map(x=>x.t),on:{}}}return V.bingo}
function bingoBoard(){const B=alBingo();const D=Object.fromEntries(TERMS.map(t=>[t.t,t.d]));
  return `<p class="kick">Method bingo</p><p class="bt">Listen, then tick the methods you can hear</p><p class="note">Read a poem aloud (an unseen works best). Pupils copy the grid, tick a method only when they can quote it, and shout when a line is full.</p>
   <div class="bingo">${B.t.map((t,i)=>`<button type="button" class="bg-c${B.on[i]?" on":""}" data-act="bgTick" data-i="${i}" aria-pressed="${!!B.on[i]}"><b>${esc(t)}</b>${V.bgDef?`<span>${esc(D[t]||"")}</span>`:""}</button>`).join("")}</div>
   <div class="row"><button type="button" class="btn" data-act="bgDef">${V.bgDef?"Hide the definitions":"Show the definitions"}</button><button type="button" class="btn" data-act="bgNew">New card</button><button type="button" class="btn" data-act="dPrint">Print</button></div>`}
ACT.bgTick=b=>{const B=alBingo(),i=+b.dataset.i;B.on[i]=!B.on[i];b.classList.toggle("on",B.on[i]);b.setAttribute("aria-pressed",String(B.on[i]));
  const on=k=>!!B.on[k],lines=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[3,6,9,12]];if(B.on[i]&&lines.some(l=>l.includes(i)&&l.every(on))){toast("Bingo! Now quote each one");alPetals(10)}};
ACT.bgDef=()=>{V.bgDef=!V.bgDef;const bd=$("#board");if(bd)bd.innerHTML=bingoBoard()};
ACT.bgNew=()=>{V.bingo=null;const bd=$("#board");if(bd)bd.innerHTML=bingoBoard()};
{const prev=AFTER.classroom;AFTER.classroom=(a,b)=>{if(prev)prev(a,b);if(V.cls==="bingo"){const bd=$("#board");if(bd)bd.innerHTML=bingoBoard()}}}

/* ---------- the revision planner: spaced and interleaved, from today to the exam ---------- */
function alRp(){if(!U.notes.rp||typeof U.notes.rp!=="object")U.notes.rp={};if(!U.notes.rp.done||typeof U.notes.rp.done!=="object")U.notes.rp.done={};return U.notes.rp}
const alDay=d=>{const x=new Date(d);x.setHours(12,0,0,0);return x};
function alPlan(){const R0=alRp(),today=alDay(new Date());let end=R0.date?alDay(R0.date+"T12:00:00"):null;if(!end||isNaN(end)||end<=today){end=new Date(today);end.setDate(end.getDate()+14)}
  const N=Math.max(3,Math.min(56,Math.round((end-today)/864e5)));const days=Array.from({length:N},()=>[]);
  const order=[];POEMS.forEach(p=>{if(!order.includes(p.id))order.push(p.id);const q=p.pairs&&p.pairs[0]&&p.pairs[0].w;if(q&&!order.includes(q))order.push(q)});
  const span=Math.max(1,Math.floor(N*.6)),gap=Math.max(2,Math.floor(N*.3)),aDay={};
  /* a poem already studied is only recalled; each task goes on the least busy day near where it should fall, so no day piles up */
  const put=(d,t)=>{let b=null;for(let x=Math.max(0,d-1);x<=Math.min(N-1,d+3);x++)if(b===null||days[x].length<days[b].length)b=x;if(days[b].length>=5)for(let x=0;x<N-1;x++)if(days[x].length<days[b].length)b=x;days[b].push(t);return b};
  order.forEach((id,i)=>{const d=Math.min(N-1,Math.floor(i*span/order.length));const p=POEM(id),known=!!U.studied[id]&&!R0.done["learn."+id];aDay[id]=known?d:put(d,["learn."+id,`Meet ‘${p.title}’: read it cold, then explode the turn`,"poem."+id]);
    put(Math.min(N-2,aDay[id]+gap),["recall."+id,`Recall ‘${p.title}’ from memory, then check`,"soon."+id])});
  STRONG_PAIRS.slice(0,Math.min(STRONG_PAIRS.length,Math.ceil(N/4))).forEach((e,i)=>{const d=Math.min(N-2,Math.max(aDay[e.a]||0,aDay[e.b]||0)+1+(i%2));put(Math.max(0,d),["pair."+i,`Compare ‘${POEM(e.a).title}’ and ‘${POEM(e.b).title}’: one paragraph`,"face."+e.a+"."+e.b])});
  for(let d=2;d<N-1;d+=4)days[d].push(["uns."+d,"Read an unseen poem cold (28.1), 30 minutes","cold"]);
  days[N-1].push(["mock","A timed Section C mock: 28.1 and 28.2","mock"]);
  return {today,end,N,days}}
VIEWS.planner=()=>{const R0=alRp(),P=alPlan(),done=R0.done;const all=P.days.flat(),n=all.filter(t=>done[t[0]]).length;
  const dl=d=>{const x=new Date(P.today);x.setDate(x.getDate()+d);return x.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})};
  return `<header class="head"><p class="kick">From today to the exam</p><h2 class="h2">The revision planner</h2><p class="lede">Every poem twice: once to meet it, and again a few days later from memory. Poems you have marked as studied go straight to memory. Unseen practice and comparisons are mixed in.</p></header>
   <div class="filters"><div class="frow"><label class="lab" for="rp-d">Exam date</label><input class="inp" type="date" id="rp-d" data-ch="rpDate" value="${esc(R0.date||"")}" style="max-width:200px"><span class="note">${R0.date?`${P.N} days of revision`:"No date yet, so here are two weeks. Add your exam date to fit the plan to it."}</span></div></div>
   <div class="rp-bar" role="img" aria-label="${n} of ${all.length} tasks done"><i style="width:${all.length?(n/all.length*100).toFixed(1):0}%"></i></div><p class="mono muted">${n} of ${all.length} done</p>
   <ol class="rp">${P.days.map((T,d)=>T.length?`<li class="${d===0?"today":""}"><p class="rp-d"><b>${d===0?"Today":d===1?"Tomorrow":"Day "+(d+1)}</b><span>${dl(d)}</span></p><ul>${T.map(([k,t,h])=>`<li class="${done[k]?"done":""}"><button type="button" class="rp-t" data-act="rpTick" data-k="${esc(k)}" aria-pressed="${!!done[k]}" aria-label="Done: ${esc(t)}"></button><span>${esc(t)}</span><button type="button" class="btn sm" data-go="${esc(h)}">Go</button></li>`).join("")}</ul></li>`:"").join("")}</ol>
   <p class="note">Miss a day? Don’t start again: do today’s list and carry one task over.</p>`};
CH.rpDate=t=>{alRp().date=t.value;save();rerender()};
ACT.rpTick=b=>{const R0=alRp(),k=b.dataset.k;if(R0.done[k])delete R0.done[k];else R0.done[k]=true;save();if(R0.done[k])dSticker("Done!");rerender()};
SECTION.planner="exam";TABOF.planner="exam";
{const _s=VIEWS.soon;VIEWS.soon=(a,b)=>_s(a,b).replace("</header>",`</header><p class="al-plink"><button type="button" class="btn sm" data-go="planner">More than a week to go? Make a revision plan</button></p>`)}
{const _e=VIEWS.exam;if(_e)VIEWS.exam=(a,b)=>_e(a,b).replace("</header>",`</header><p class="al-plink"><button type="button" class="btn sm pri" data-go="planner">Make a revision plan to the exam</button></p>`)}

/* ---------- Guess the grade: one model paragraph, three grades to choose from ---------- */
const AL_GG_N=8;
/* plain-English tells: teaching heuristics drawn from these models, not AQA descriptors */
const AL_GG_TELL={"4":"One point at a time, a quotation, and what it ‘shows’.","6":"Zooms in on a word and explores its effect, with the poems linked.","8":"An argument about the whole poem, weighing what a choice might mean."};
function ggDeal(){const ps=shuffle(POEMS.filter(p=>(p.page.write.models||[]).length>1)).slice(0,AL_GG_N);
  return {r:ps.map(p=>{const M=p.page.write.models,j=Math.floor(Math.random()*M.length);return {p:p.id,j}}),i:0,pick:null,sc:0,ann:false,log:[]}}
function ggView(){const G=V.gg||(V.gg=ggDeal());const back=dBack;
  const head=`<header class="head"><p class="kick">Be the examiner</p><h2 class="h2">Guess the grade</h2><p class="lede">${AL_GG_N} model paragraphs from across the anthology, each written at grade 4, 6 or 8. Read one, decide, then see what gave it away.</p></header>`;
  if(G.i>=G.r.length){const P=dPlay(),best=+P.grade||0;if(G.sc>best){P.grade=G.sc;save()}
    return back+head+`<div class="al-done"><p class="al-c-q">You graded ${G.sc} of ${G.r.length} correctly.${G.sc===G.r.length?" Full marks.":""}</p>${(()=>{const hi=G.log.filter(x=>x[1]>x[0]).length,lo=G.log.filter(x=>x[1]<x[0]).length;return hi+lo?`<p>${[hi?`You were generous to ${hi}`:"",lo?`${hi?"":"You were "}hard on ${lo}`:""].filter(Boolean).join(" and ")}. ${hi>=lo?"A long word or a neat quotation can hide a point that is never explained. Look for what is said about the quotation.":"Plain writing can still carry a strong idea. Look for the argument before the style."}</p>`:""})()}<div class="row"><button type="button" class="btn pri" data-act="ggAgain">Mark a new pile</button></div></div>`}
  const R=G.r[G.i],p=POEM(R.p),M=p.page.write.models,x=M[R.j],g=String(x.level).replace(/\D/g,""),gs=M.map(m=>String(m.level).replace(/\D/g,""));
  const done=G.pick!=null,ann=done&&G.ann;
  return back+head+`<div class="al-claim gg"><span class="qc-emb" aria-hidden="true">${emb(p.id)}</span><p class="al-c-k">Paragraph ${G.i+1} of ${G.r.length} · ‘${esc(p.title)}’ · score ${G.sc}</p>
    <p class="gg-q">${esc(p.page.write.q)}</p>
    <div class="gg-para model${ann?" ann":""}">${x.parts.map(pt=>`<p>${pt.s.map(z=>`<span class="sn">${esc(z[0])}${z[1]?`<span class="tag">${esc(z[1])}</span>`:""}</span>`).join(" ")}</p>`).join("")}</div>
    <div class="gg-opts">${gs.map(v=>`<button type="button" class="al-opt${done&&v===g?" right":done&&v===G.pick?" wrong":""}" data-act="ggPick" data-v="${v}"${done?" disabled":""}><b>Grade ${v}</b></button>`).join("")}</div>
    ${done?`<div class="al-why"><p><b>${G.pick===g?"Yes":"Not quite"}: grade ${g}${x.word?", "+esc(x.word):""}.</b> ${esc(AL_GG_TELL[g]||"")}</p>${g!=="8"&&p.page.write.fix?`<p>${esc(p.page.write.fix)}</p>`:""}
      <div class="row"><button type="button" class="btn sm" data-act="ggAnn">${G.ann?"Hide the labels":"Show what each sentence does"}</button><button type="button" class="btn sm pri" data-act="ggNext">${G.i+1<G.r.length?"Next paragraph":"See your score"}</button></div></div>`:`<p class="note">Read it as an examiner would: what does each sentence do?</p>`}
  </div><p class="note">The grade labels describe the quality of writing in these teacher-written models, not a guaranteed mark. The tells are rules of thumb.</p>`}
ACT.ggPick=b=>{const G=V.gg;if(G.pick!=null)return;const R=G.r[G.i],x=POEM(R.p).page.write.models[R.j];G.pick=b.dataset.v;G.log.push([+String(x.level).replace(/\D/g,""),+G.pick]);if(G.pick===String(x.level).replace(/\D/g,""))G.sc++;rerender()};
ACT.ggAnn=()=>{V.gg.ann=!V.gg.ann;rerender()};
ACT.ggNext=()=>{const G=V.gg;G.i++;G.pick=null;G.ann=false;rerender()};
ACT.ggAgain=()=>{V.gg=ggDeal();rerender()};
{const _p=VIEWS.play;VIEWS.play=(a,b)=>a==="grade"?ggView():_p(a,b)}

/* typed secrets on a phone: type the word into Search and press Enter (search still opens its top result as usual) */
const AL_TYPED=["commonplace","kiss","swans","priceless","iamb","love","hardy","kite","orbit","vines","movie","leveret","suns"];
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||!e.target||e.target.id!=="s-in")return;const w=e.target.value.trim().toLowerCase();if(!AL_TYPED.includes(w))return;
  setTimeout(()=>[...w].forEach(k=>document.dispatchEvent(new KeyboardEvent("keydown",{key:k,bubbles:true}))),350)},true);

/* ---------- Your trail along the top (Hereafter's): the places opened in this visit, newest last, up to six.
   Going back to one returns to the same place on the page; the title page starts a new trail. This visit only, not saved work. ---------- */
const TRAIL=[];let TRAIL_Y=null;
function crumbs(r){
  const n=$("#crumbs");if(!n)return;
  const cur=TRAIL[TRAIL.length-1];if(cur&&cur.key!==r.key)cur.y=V.lastY||0;
  const at=TRAIL.findIndex(x=>x.key===r.key);
  if(r.v==="home")TRAIL.length=0;
  else if(r.v==="steps"){n.hidden=true;n.innerHTML="";return}
  else if(at>=0)TRAIL.length=at+1;
  else if(cur&&r.v==="classroom"&&cur.key.startsWith("classroom"))cur.key=r.key;
  else if(cur&&cur.t===dPlace())cur.key=r.key;   /* the same tool on another poem is still one place */
  else{TRAIL.push({key:r.key,t:dPlace(),y:0});if(TRAIL.length>6)TRAIL.shift()}
  if(TRAIL.length<2){n.hidden=true;n.innerHTML="";return}
  n.hidden=false;
  n.innerHTML=`<span class="tr-h">Your trail</span><ol>${TRAIL.map((x,i)=>i===TRAIL.length-1?`<li><span class="crumb-here" aria-current="page">${esc(x.t)}</span></li>`:`<li><button type="button" class="link" data-act="trailGo" data-k="${i}">${esc(x.t)}</button></li>`).join("")}</ol><button type="button" class="tr-x" data-act="trailClear" title="Clear the trail">Clear</button>`;{const o=n.querySelector("ol");o.scrollLeft=o.scrollWidth}}
ACT.trailGo=b=>{const x=TRAIL[+b.dataset.k];if(!x)return;TRAIL_Y=x.y||0;go(x.key)};
ACT.trailClear=()=>{TRAIL.splice(0,TRAIL.length-1);crumbs(ROUTE)};
addEventListener("scroll",()=>{V.lastY=window.scrollY},{passive:true});
