/* =====================================================================
   PRACTICE FOR SECTION B. #drills is a list of short exercises, each on its own page (#drills.plan, .partner, .thesis, .build,
   .context, .mark). #ready is the patchwork: for each of the fifteen poems, choose a partner and write two of its quotations
   from memory, and its patch is sewn in. #examday is the page for the evening before and the day itself.
   Content: src/content/drills.js, and each poem's own model paragraphs (page.write.models).
   Saved: U.notes.ready.<id>={w:partner,q:[two quotations],t:when} and U.notes.thesis.<a>_<b>. Everything else is in V.dr.
   ===================================================================== */
Object.assign(SECTION,{drills:"exam",ready:"exam",examday:"exam"});Object.assign(TABOF,{drills:"exam",ready:"exam",examday:"exam"});
SUB.exam.splice(1,0,["drills","Practise"],["ready","The patchwork"]);
V.dr=V.dr||{};
Object.assign(SPOT,{
 plan5:`<circle class="b" cx="56" cy="50" r="34"/><path class="b" d="M56 16V7M47 6H65M82 27L89 20M56 22v5M84 50h-5M56 78v-5M28 50h5"/><path class="r" d="M56 50V26M56 50L74 34M56 26C64 26 70 29 74 34"/><path class="r" d="M96 86L100 72L114 46L120 50L107 76ZM100 72L107 76"/>`,
 signpost:`<path class="b" d="M57 88V8M63 88V8M57 8H63M42 88C50 84 70 84 80 88"/><path class="r" d="M63 14H100L110 22L100 30H63"/><path class="b" d="M57 34H22L12 42L22 50H57M63 54H92L101 61L92 68H63"/><path class="b" d="M72 22h.1M80 22h.1M88 22h.1M30 42h.1M38 42h.1M46 42h.1M72 61h.1M80 61h.1" style="stroke-width:4"/>`,
 nib:`<path class="b" d="M96 6L112 20L72 60L52 66L58 46ZM58 46L72 60M52 66L70 44"/><circle class="b" cx="73" cy="41" r="3"/><path class="r" d="M8 80C14 70 20 72 20 78S28 86 32 78S42 74 44 80S54 86 60 78L52 66"/><path class="b" d="M66 82H112"/>`,
 bricks:`<path class="b" d="M8 86V68H44V86ZM44 86V68H80V86ZM80 86V68H114V86M26 68V50H62V68M62 68V50H96V68"/><path class="r" d="M46 38L78 26L84 42L52 54Z"/><path class="r" d="M60 18V8M50 22L44 14M72 16L76 7"/>`,
 bolt:`<path class="b" d="M10 30L24 22L38 30V48L24 56L10 48ZM38 34H88V44H38M48 34L44 44M58 34L54 44M68 34L64 44M78 34L74 44"/><path class="r" d="M92 24L104 18L116 24V52L104 58L92 52ZM104 31a7 7 0 1 0 .1 0"/><path class="b" d="M12 74H50M70 74H108" stroke-dasharray="7 6"/>`,
 redpen:`<path class="b" d="M12 8H74V84H12ZM24 22H60M24 34H62M24 46H54M24 58H60"/><path class="r" d="M62 74L68 58L102 18L114 28L80 68ZM68 58L80 68M96 25L108 35"/><path class="r" d="M22 72C28 66 32 80 38 72S48 68 52 74"/>`,
 quilt:`<path class="b" d="M12 12H84V84H12ZM36 12V84M60 12V84M12 36H84M12 60H84"/><path class="r" d="M24 18C18 16 16 24 24 30C32 24 30 16 24 18ZM48 42l2 5 5 .4-4 3.6 1.4 5-4.4-3-4.4 3 1.4-5-4-3.6 5-.4ZM66 66L78 78M78 66L66 78"/><path class="r" d="M84 60C98 62 88 40 100 34S114 20 110 8" stroke-dasharray="4 4"/><path class="b" d="M110 8L104 30M110 8a2 4 0 1 0 .1 0"/>`,
 clockpens:`<circle class="b" cx="42" cy="44" r="34"/><path class="b" d="M42 14v5M42 69v5M12 44h5M67 44h5"/><path class="r" d="M42 44V24M42 44L56 54"/><path class="b" d="M88 84V28L93 14L98 28V84ZM88 28H98M88 74H98"/><path class="r" d="M106 84V28L111 14L116 28V84ZM106 28H116M106 74H116"/>`
});
Object.assign(SPOT_WASH,{
 plan5:`<circle class="wb" cx="58" cy="52" r="33"/><path class="wr" d="M58 52V28C66 28 72 31 76 36Z"/>`,signpost:`<path class="wr" d="M65 16H102L112 24L102 32H65Z"/><path class="wb" d="M59 36H24L14 44L24 52H59ZM65 56H94L103 63L94 70H65Z"/>`,
 nib:`<path class="wb" d="M98 8L114 22L74 62L54 68L60 48Z"/>`,bricks:`<path class="wy" d="M10 88V70H116V88ZM28 70V52H98V70Z"/><path class="wr" d="M48 40L80 28L86 44L54 56Z"/>`,bolt:`<path class="wb" d="M12 32L26 24L40 32V36H90V46H40V50L26 58L12 50Z"/><path class="wr" d="M94 26L106 20L118 26V54L106 60L94 54Z"/>`,
 redpen:`<path class="wy" d="M14 10H76V86H14Z"/><path class="wr" d="M64 76L70 60L104 20L116 30L82 70Z"/>`,quilt:`<path class="wr" d="M14 14H38V38H14ZM62 14H86V38H62ZM38 38H62V62H38ZM14 62H38V86H14ZM62 62H86V86H62Z"/><path class="wb" d="M38 14H62V38H38ZM14 38H38V62H14ZM62 38H86V62H62ZM38 62H62V86H38Z"/>`,
 clockpens:`<circle class="wy" cx="44" cy="46" r="33"/><path class="wr" d="M106 30H116V84H106Z"/>`
});

/* ---------- a quotation from memory, checked against the poem ----------
   {k:"ok",l,t} is word for word (capitals and punctuation are let go); {k:"near",l,h} is close, with the poem's own words and the ones that differ marked; {k:"no"}; {k:"short"} */
const drWords=s=>String(s||"").toLowerCase().replace(/[’'‘]/g,"").replace(/[^a-z0-9à-ÿ]+/g," ").trim().split(" ").filter(Boolean);
const drPoem=(()=>{const C={};return p=>C[p.id]||(C[p.id]=allLines(p).flatMap((t,i)=>t.split(/\s+/).map(raw=>({raw,w:drWords(raw).join(""),l:i+1})).filter(x=>x.w)))})();
function drLev(a,b){const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let d=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,d+(a[i-1]===b[j-1]?0:1));d=t}}return m[b.length]}
const drSame=(a,b)=>a===b?0:drLev(a,b)<=(Math.max(a.length,b.length)>6?2:1)&&Math.min(a.length,b.length)>2?.4:.85;
const drTidy=s=>s.replace(/^[“‘"(–—-]+|[.,;:–—"”’)\s-]+$/g,"");
function drCheck(p,text){const P=drPoem(p),raw=String(text||"").trim().split(/[\s/–—-]+/).filter(Boolean),W=raw.map(r=>drWords(r).join("")).filter(Boolean),n=W.length;
  /* hyphens join words in some poems and dashes part them, so compare with both split */
  const Q=P.flatMap(x=>x.raw.split(/[–—-]+/).filter(r=>drWords(r).length).map(r=>({raw:r,w:drWords(r).join(""),l:x.l,x})));
  if(!n||(n===1&&W[0].length<5))return {k:"short"};
  const say=(i,j)=>{const seen=[];for(let k=i;k<j;k++)if(!seen.includes(Q[k].x))seen.push(Q[k].x);return drTidy(seen.map((x,k)=>(k&&x.l!==seen[k-1].l?"/ ":"")+x.raw).join(" "))};
  for(let i=0;i+n<=Q.length;i++)if(W.every((w,k)=>Q[i+k].w===w))return {k:"ok",l:Q[i].l,i,t:say(i,i+n)};
  let best=null;for(let len=Math.max(1,n-2);len<=n+2;len++)for(let i=0;i+len<=Q.length;i++){let d=[...Array(len+1).keys()];for(let a=1;a<=n;a++){const e=[a];for(let b=1;b<=len;b++)e[b]=Math.min(d[b]+1,e[b-1]+1,d[b-1]+drSame(W[a-1],Q[i+b-1].w));d=e}if(!best||d[len]<best.d)best={d:d[len],i,len}}
  if(best&&n>1&&best.d/n<=.5){const have=W.slice();return {k:"near",l:Q[best.i].l,i:best.i,h:Q.slice(best.i,best.i+best.len).map((q,k,L)=>{const at=have.indexOf(q.w),t=k===L.length-1?drTidy(q.raw):q.raw;if(at>=0)have.splice(at,1);return (k&&L[k-1].l!==q.l?"/ ":"")+(at>=0?esc(t):`<mark>${esc(t)}</mark>`)}).join(" ")}}
  return {k:"no"}}
const drSay=(p,r)=>r?`<span class="dr-r ${r.k}" role="status">${r.k==="ok"?`Yes, line ${r.l}: ‘${esc(r.t)}’`:r.k==="near"?`Nearly. Line ${r.l} says ‘${r.h}’. Type it again.`:r.k==="same"?"That is the same place in the poem. Find another.":r.k==="short"?"Two or three words at least, please.":`That is not in ‘${esc(p.title)}’. Try a different line, or ask for a hint.`}</span>`:"";
const drHint=p=>p.anchors.slice(0,5).map(([q])=>`<span>${esc(q.replace(/[A-Za-z’']+/g,w=>w[0]+"\u2009"+"_".repeat(Math.min(6,Math.max(0,w.length-1)))))}</span>`).join("");
const drQuotes=(B,q,r,pre,hint)=>`<div class="dr-qs">${[0,1].map(i=>`<label class="dr-q"><i>${i?"and another":"One quotation"}</i><input class="inp" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-in="${pre}Q" data-i="${i}" value="${esc(q[i]||"")}" aria-label="Quotation ${i+1} from ‘${esc(B.title)}’">${drSay(B,r&&r[i])}</label>`).join("")}</div>
  ${hint?`<div class="dr-h"><p class="note">First letters of some lines worth knowing:</p>${drHint(B)}</div>`:""}`;
const drTwo=(B,q)=>{const r=q.map(t=>drCheck(B,t));if(r[0].k==="ok"&&r[1].k==="ok"&&r[0].l===r[1].l&&Math.abs(r[0].i-r[1].i)<3)r[1]={k:"same"};return r};
/* what this guide thinks of a pair: a strong pair, a route with something to argue, themes they share, or nothing */
function drVerdict(a,b,q){const r=rankPartners(a,"").find(x=>x.p.id===b),A=POEM(a),B=r.p,pw=(A.pairs||[]).find(x=>x.w===b)||(B.pairs||[]).find(x=>x.w===a);
  if(r.sp)return {v:2,t:`A strong pair. Both are about ${esc(r.sp.idea)}; the difference is ${esc(r.sp.diff.replace(" ↔ "," against "))}.`};
  if((q&&q.partners&&q.partners.includes(b))||r.rt||pw)return {v:2,t:"A good choice, with plenty to say about both the likeness and the difference."};
  const n=r.shared.map(k=>HEAD(k).name.toLowerCase());
  return n.length?{v:1,t:`It can work: both poems belong under ${n.join(" and ")}. Be sure you can say how they differ.`}:{v:0,t:"This will be hard work: the guide does not put these two under any of the same themes. You would need a very clear reason."}}
const drPick=(id,cur,act,label)=>`<select class="inp" data-ch="${act}" aria-label="${label}"><option value="">Choose the second poem…</option>${POEMS.filter(p=>p.id!==id).map(p=>`<option value="${p.id}"${p.id===cur?" selected":""}>${esc(p.title)} (${esc(p.poet)})</option>`).join("")}</select>`;
const drBack=`<p class="d-back dr-back"><button type="button" class="btn sm" data-go="drills">← All the exercises</button></p>`;
const drHead=(h,lede)=>`${drBack}<header class="head"><p class="kick">Section B · practice</p><h2 class="h2" data-place="${h}">${h}</h2><p class="lede">${lede}</p></header>`;

/* ---------- the list ---------- */
const DR_LIST=()=>[["few","few","5 minutes","The poems to know best","Choose the few you will know by heart, and see which questions they leave you without a partner for."],
 ["plan","plan5","5 minutes","Five-minute plan","A question you have not chosen. Pick a partner, two quotations and one sentence."],
 ["partner","signpost","3 minutes","Which partner?","The same poem, asked two different ways. The best partner changes."],
 ["thesis","nib","4 minutes","First sentences","Three ways to open one essay. Put them in order, then write your own."],
 ["build","bricks","4 minutes","Build a paragraph","A model paragraph in pieces. What has to come first?"],
 ["context","bolt","3 minutes","Context that counts","Does the fact do some work, or has it only been added on?"],
 ["mark","redpen","5 minutes","Mark it yourself","A whole answer with the grade hidden. What would you give it?"],
 ["sprint","twoleaf","10 minutes","28.2 in ten minutes","Two unseen poems, two methods, two comparisons. For Section C."]];
VIEWS.drills=a=>{const f={plan:drPlan,partner:drPartner,thesis:drThesis,build:drBuild,context:drContext,mark:drMark}[a];if(f)return f();
  const n=POEMS.filter(p=>rdState(p.id)).length;
  return `<header class="head"><p class="kick">Section B · anthology</p><h2 class="h2">Practise</h2><p class="lede">Each one is a small part of comparing two poems and takes a few minutes. You never have to write the whole essay.</p></header>
  <div class="dr-hub"><button type="button" class="dr-big" data-go="ready"><span class="rd-mini" aria-hidden="true">${POEMS.map(p=>`<i class="fab f${p.n%5}${rdState(p.id)?" on":""}" style="--c:${p.colour}"></i>`).join("")}</span><b>The patchwork</b><span>${n?`${n} of 15 sewn in. `:""}Whichever poem is printed, have a partner ready for it, and two quotations.</span></button>
   <ul class="dr-list">${DR_LIST().map(([k,s,m,t,d])=>`<li><button type="button" data-go="drills.${k}">${spot(s)}<span class="dr-m">${m}</span><b>${t}</b><span>${d}</span></button></li>`).join("")}</ul></div>
  <p class="dr-foot"><button type="button" class="btn" data-go="examday">The evening before, and the day itself</button> <button type="button" class="btn" data-go="pastq">Past questions</button> <button type="button" class="btn" data-go="play.upgrade">Spot the upgrade</button></p>`};

/* ---------- the patchwork ---------- */
const rdAll=()=>{const n=U.notes&&U.notes.ready;return n&&typeof n==="object"?n:{}};
const RD_LOOSE=14*DAY;
const rdState=id=>{const r=rdAll()[id];if(!r||!r.t||!POEM(r.w))return "";return Date.now()-r.t>RD_LOOSE?"loose":"on"};
const rdPatch=(p,cur)=>{const st=rdState(p.id),r=rdAll()[p.id],fresh=V.dr.sewn===p.id;
  return `<button type="button" class="rd-p fab f${p.n%5}${st?" "+st:""}${cur?" cur":""}${fresh?" fresh":""}" style="--c:${p.colour}" data-go="ready.${p.id}" ${cur?'aria-current="true"':""} aria-label="‘${esc(p.title)}’: ${st?`sewn in with ‘${esc(POEM(r.w).title)}’${st==="loose"?", working loose":""}`:"not sewn in yet"}">
   <span class="rd-in">${emb(p.id)}<b>${esc(p.title)}</b></span>${st?`<svg class="rd-st" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${fresh?`<mask id="rd-m"><path d="M5 5H95V95H5Z" pathLength="1"/></mask>`:""}<path class="s" d="M5 5H95V95H5Z"${fresh?' mask="url(#rd-m)"':""}/></svg>${st==="loose"?'<svg class="rd-tail" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 2C10 12 2 18 12 22S20 34 32 36"/></svg>':""}${fresh?'<svg class="rd-needle" viewBox="0 0 60 12" aria-hidden="true"><path d="M2 6L46 3.4C56 3 58 5 58 6S56 9 46 8.6Z"/><path class="e" d="M47 6h6"/></svg>':""}`:""}</button>`};
VIEWS.ready=a=>{const A=POEM(a)||POEM(V.dr.rd)||POEMS.find(p=>rdState(p.id)!=="on")||POEMS[0];V.dr.rd=A.id;
  const R=rdAll()[A.id],st=rdState(A.id),D=V.dr["rd-"+A.id]||(V.dr["rd-"+A.id]={w:"",q:["",""]}),redo=D.redo,B=POEM(D.w),n=POEMS.filter(p=>rdState(p.id)).length,loose=POEMS.filter(p=>rdState(p.id)==="loose").length;
  const next=POEMS.slice(POEMS.indexOf(A)+1).concat(POEMS).find(p=>p!==A&&rdState(p.id)!=="on");
  const use={};POEMS.forEach(p=>{const r=rdAll()[p.id];if(rdState(p.id))(use[r.w]=use[r.w]||[]).push(p)});const kit=Object.keys(use).sort((x,y)=>use[y].length-use[x].length);
  const done=st&&!redo,W=done?POEM(R.w):null;
  return `<header class="head"><p class="kick">Section B · anthology</p><h2 class="h2">The patchwork</h2><p class="lede">The exam prints one poem. The other has to come from your memory. Choose a partner for each of the fifteen, write two of its quotations, and the patch is sewn in.</p></header>
  <div class="rd"><div class="rd-l"><div class="rd-q" role="group" aria-label="The fifteen poems">${POEMS.map(p=>rdPatch(p,p===A)).join("")}</div>
   <p class="rd-n"><b>${n} of 15</b> ${n===15&&!loose?"The quilt is finished. Whichever poem is printed, you have somewhere to go.":loose?`${loose} ${loose===1?"patch is":"patches are"} working loose after two weeks. Do ${loose===1?"it":"them"} again to tighten the stitches.`:n?"sewn in.":"Start with any patch you like."}</p></div>
  <section class="rd-t" aria-labelledby="rd-h"><p class="note">If this is the printed poem</p><h3 class="h3" id="rd-h" tabindex="-1">${esc(A.title)}</h3>
   ${done?`<p class="rd-done">Partner: <b>${esc(W.title)}</b></p><ul class="rd-qs">${R.q.map(q=>`<li>‘${esc(q)}’</li>`).join("")}</ul><p>${drVerdict(A.id,W.id).t}</p>
     <div class="row">${next?`<button type="button" class="btn pri" data-go="ready.${next.id}">Next patch: ${esc(next.title)}</button>`:""}<button type="button" class="btn" data-act="rdRedo">${st==="loose"?"Sew it again":"Do it again from memory"}</button><button type="button" class="btn" data-go="face.${A.id}.${W.id}">See the two side by side</button></div>`
   :`<ol class="dr-steps"><li><b>Which poem would you compare it with?</b>${drPick(A.id,D.w,"rdPick","The second poem")}${B?`<p class="dr-v v${drVerdict(A.id,B.id).v}">${drVerdict(A.id,B.id).t}</p>`:""}</li>
     ${B?`<li><b>Two quotations from ‘${esc(B.title)}’, from memory.</b>${drQuotes(B,D.q,D.r,"rd",D.hint)}</li>`:""}</ol>
     ${B?`<div class="row"><button type="button" class="btn pri" data-act="rdSew">Check and sew</button>${D.hint?`<button type="button" class="btn" data-go="poem.${B.id}">Read the poem again</button>`:`<button type="button" class="btn" data-act="rdHint">Give me a hint</button>`}</div>`:""}`}</section></div>
  ${kit.length>1?`<section class="home-sec rd-kit"><p class="kick">What to carry in your head</p><p class="note">${kit.length} partner ${kit.length===1?"poem covers":"poems cover"} ${n} of the fifteen. These are the ones to know best.</p><ul>${kit.map(id=>{const qs=[...new Set(use[id].flatMap(p=>rdAll()[p.id].q))];return `<li><b>${esc(POEM(id).title)}</b><span class="rd-for">for ${use[id].map(p=>esc(p.title)).join(", ")}</span>${qs.map(q=>`<span class="rd-kq">‘${esc(q)}’</span>`).join("")}</li>`}).join("")}</ul><p><button type="button" class="btn sm" data-act="rdPrint">Print this list</button></p></section>`:""}`};
const rdD=()=>V.dr["rd-"+V.dr.rd];
CH.rdPick=t=>{const D=rdD();D.w=t.value;D.q=["",""];D.r=null;D.hint=false;rerender();const i=$("#main [data-in=rdQ]");i&&i.focus()};
IN.rdQ=t=>{rdD().q[+t.dataset.i]=t.value};
ACT.rdHint=()=>{rdD().hint=true;rerender()};
ACT.rdRedo=()=>{const D=rdD();Object.assign(D,{redo:true,w:rdAll()[V.dr.rd].w,q:["",""],r:null,hint:false});rerender();const i=$("#main [data-in=rdQ]");i&&i.focus()};
ACT.rdSew=()=>{const D=rdD(),B=POEM(D.w);D.r=drTwo(B,D.q);
  if(D.r.every(x=>x.k==="ok")){const all=rdAll();all[V.dr.rd]={w:D.w,q:D.r.map(x=>x.t),t:Date.now()};U.notes.ready=all;save();V.dr["rd-"+V.dr.rd]=null;V.dr.sewn=V.dr.rd;rerender();V.dr.sewn=null;const h=$("#rd-h");h&&h.focus({preventScroll:true});if(matchMedia("(max-width:820px)").matches){const q=$(".rd-q");q&&q.scrollIntoView({block:"start",behavior:dQuiet()?"auto":"smooth"})}toast(`${POEMS.filter(p=>rdState(p.id)).length} of 15 sewn in`);return}
  rerender();const bad=D.r.findIndex(x=>x.k!=="ok"),i=$$("#main [data-in=rdQ]")[bad];i&&i.focus()};
ACT.rdPrint=()=>{R.classList.add("print-kit");setTimeout(()=>{try{window.print()}catch(x){toast("Use your browser’s print button")}setTimeout(()=>R.classList.remove("print-kit"),400)},60)};
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches&&e.target.matches("[data-in=rdQ]")){e.preventDefault();ACT.rdSew()}});

/* ---------- five-minute plan ---------- */
const drAsk=q=>{const m=q.match(/^Compare how poets present (.+?) in (‘.+’) and in one other poem/);return m?`Compare how poets present <em>${esc(m[1])}</em> in ${esc(m[2])} and in one other poem from ‘Love and relationships’.`:esc(q)};
function drPlanNew(){const {past,hyp}=xBItems(),L=past.filter(q=>!q.unv).concat(hyp),old=V.dr.plan&&V.dr.plan.i;let i;do{i=L[Math.floor(Math.random()*L.length)]}while(i.id===old);V.dr.plan={i:i.id,it:i,w:"",q:["",""],s:"",r:null,hint:false,done:false}}
/* questions about the pupil's one sentence: only what can be seen for certain */
function drSentence(s,it,A,B){const t=s.toLowerCase(),out=[],nm=p=>[p.title,p.poet.split(" ").pop()].some(x=>t.includes(x.toLowerCase().replace(/[’']/g,"’"))||t.includes(x.toLowerCase())),f=(it.q.match(/present (.+?) in ‘/)||["",""])[1].toLowerCase();
  if(s.trim().split(/\s+/).length<8)out.push("It is very short. Can you add what each poem suggests?");
  if(!nm(A)||!nm(B))out.push("Name both poems or both poets, so that it is clear who thinks what.");
  if(!/\b(but|whereas|while|yet|although|however|unlike)\b/.test(t))out.push("There is no ‘but’, ‘whereas’ or ‘while’. Where do the two poems part company?");
  const key=drWords(f).filter(w=>w.length>4&&!/^(feelings?|ideas?|about|poets?|presents?|attitudes?|their|other|another|strong|people|through|towards)$/.test(w));if(key.length&&!key.some(k=>t.includes(k.slice(0,5))))out.push(`The question is about ${esc(f)}. Use one of its words, or something close to it.`);
  if(/\b(in this essay|i will|i am going to)\b/.test(t))out.push("Cut the part that says an essay is coming, and start with the idea.");
  return out}
function drPlan(){if(!V.dr.plan)drPlanNew();const D=V.dr.plan,it=D.it,A=POEM(it.poem),B=POEM(D.w),done=D.done;
  return `${drHead("Five-minute plan","Plan an answer to a question you did not choose. You do not have to write it.")}
  <div class="dr-pl"><div class="qbox dr-ask"><span class="mono">${esc(it.kind==="past"?it.tag:"Practice question")}</span>${drAsk(it.q)}<p class="dr-em">${emb(A.id)}</p></div>
  <div class="dr-ck">${clockHTML("dplan",5,"",true)}<svg class="tm-th" data-c="dplan" data-m="5" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 20C60 2 90 36 150 20S250 6 300 20S400 36 450 20S560 6 596 20"/></svg></div></div>
  <ol class="dr-steps wide"><li><b>The second poem</b>${drPick(A.id,D.w,"dpPick","The second poem")}${done&&B?`<p class="dr-v v${drVerdict(A.id,B.id,it).v}">${drVerdict(A.id,B.id,it).t}</p>`:""}</li>
   <li><b>Two quotations from it</b> <span class="note">The printed poem will be in front of you, so these are the ones you need by heart.</span>${B?drQuotes(B,D.q,D.r,"dp",D.hint):'<p class="note">Choose the poem first.</p>'}</li>
   <li><b>Your argument, in one sentence</b><textarea class="ta" rows="3" data-in="dpS" aria-label="Your argument in one sentence" placeholder="Both poets … , but … whereas …">${esc(D.s)}</textarea>${done?(()=>{const x=drSentence(D.s,it,A,B);return x.length?`<ul class="dr-say">${x.map(t=>`<li>${t}</li>`).join("")}</ul>`:`<p class="dr-v v2">It names both poems, uses the question and has a turn in it. Could somebody disagree with it? If so, it is an argument.</p>`})():""}</li></ol>
  <div class="row">${B?`<button type="button" class="btn pri" data-act="dpCheck">${done?"Check it again":"Check my plan"}</button>${D.hint?"":`<button type="button" class="btn" data-act="dpHint">Give me a hint</button>`}`:""}${done?`<button type="button" class="btn" data-act="planPair" data-a="${A.id}" data-b="${B.id}">Take this pair to the full planner</button>`:""}<button type="button" class="btn" data-act="dpNew">A different question</button></div>`}
CH.dpPick=t=>{Object.assign(V.dr.plan,{w:t.value,q:["",""],r:null,hint:false,done:false});rerender();const i=$("#main [data-in=dpQ]");i&&i.focus()};
IN.dpQ=t=>{V.dr.plan.q[+t.dataset.i]=t.value};IN.dpS=t=>{V.dr.plan.s=t.value};
ACT.dpHint=()=>{V.dr.plan.hint=true;rerender()};
ACT.dpNew=()=>{drPlanNew();if(T&&T.id==="dplan")T=null;rerender();window.scrollTo(0,0)};
ACT.dpCheck=()=>{const D=V.dr.plan;D.r=drTwo(POEM(D.w),D.q);D.done=true;if(T&&T.id==="dplan")T.running=false;rerender();const s=$(".dr-steps");s&&s.scrollIntoView({block:"nearest"})};

/* ---------- which partner? ---------- */
function drPartNew(){const by={};DRILL_PARTNER.forEach((r,i)=>(by[r.p]=by[r.p]||[]).push(i));const two=shuffle(Object.values(by).filter(x=>x.length>1)).slice(0,2),one=shuffle(Object.values(by).filter(x=>x.length===1)).slice(0,2);
  V.dr.part={L:[...two[0],...one[0],...two[1],...one[1]].map(i=>({i,o:shuffle([0,1,2])})),n:0,pick:null,sc:0}}
function drPartner(){if(!V.dr.part)drPartNew();const G=V.dr.part,N=G.L.length;
  if(G.n>=N)return `${drHead("Which partner?","The poem is only half of the choice. The other half is the word in the question.")}<div class="d-win"><p class="d-hand">${G.sc} of ${N} strong choices first time.</p><p>Before the exam, have two partners ready for every poem: if the question does not suit the first, you still have the second.</p><div class="row"><button type="button" class="btn pri" data-act="ptNew">Another six</button><button type="button" class="btn" data-go="ready">Choose your own partners</button></div></div>`;
  const X=G.L[G.n],Q=DRILL_PARTNER[X.i],A=POEM(Q.p),prev=G.n&&DRILL_PARTNER[G.L[G.n-1].i].p===Q.p,done=G.pick!==null;
  const y=[50,150,250];
  return `${drHead("Which partner?",prev?"The same poem again, but the question has changed. Is it still the same partner?":"One poem is printed. Which of these three would you compare it with, for this question?")}
  <div class="pt${done?" done":""}"><div class="pt-a"><span class="note">${G.n+1} of ${N} · printed poem</span>${emb(A.id)}<b>${esc(A.title)}</b><p class="pt-f">Compare how poets present <em>${esc(Q.f)}</em></p></div>
   <svg class="pt-s" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">${done?X.o.map((k,i)=>{const v=Q.o[k][1];return `<path class="v${v}" d="${v?`M0 150C50 150 40 ${y[i]} 100 ${y[i]}`:`M0 150C26 150 30 ${(150+y[i])/2} 44 ${(150*.4+y[i]*.6)}M44 ${(150*.4+y[i]*.6)}l7 -9M44 ${(150*.4+y[i]*.6)}l9 5`}"/>`}).join(""):""}</svg>
   <div class="pt-b">${X.o.map(k=>{const [w,v,t]=Q.o[k],B=POEM(w);return `<button type="button" class="pt-o v${v}${G.pick===k?" mine":""}" data-act="ptPick" data-v="${k}"${done?' aria-disabled="true"':""}>${emb(w)}<b>${esc(B.title)}</b>${done?`<i>${v===2?"A strong choice":v===1?"It can work, with care":"Hard to make work"}${G.pick===k?" · yours":""}</i><span>${esc(t)}</span>`:`<span>${esc(B.poet)}</span>`}</button>`}).join("")}</div></div>
  ${done?`<div class="row" id="sh-msg" tabindex="-1"><button type="button" class="btn pri" data-act="ptNext">${G.n===N-1?"Finish":"Next question"}</button></div>`:""}`}
ACT.ptPick=b=>{const G=V.dr.part;if(G.pick!==null)return;G.pick=+b.dataset.v;if(DRILL_PARTNER[G.L[G.n].i].o[G.pick][1]===2)G.sc++;rerender();const n=$("#main [data-act=ptNext]");n&&n.focus({preventScroll:true})};
ACT.ptNext=()=>{const G=V.dr.part;G.n++;G.pick=null;rerender();window.scrollTo(0,0)};
ACT.ptNew=()=>{drPartNew();rerender();window.scrollTo(0,0)};

/* ---------- first sentences ---------- */
function drThNew(){const old=V.dr.th?V.dr.th.i:-1;V.dr.seenTh=(V.dr.seenTh||[]).concat(old).slice(-6);const L=DRILL_THESIS.map((_,i)=>i).filter(i=>!V.dr.seenTh.includes(i));V.dr.th={i:L[Math.floor(Math.random()*L.length)],o:shuffle([0,1,2]),got:[]}}
function drThesis(){if(!V.dr.th)drThNew();const G=V.dr.th,X=DRILL_THESIS[G.i],A=POEM(X.a),B=POEM(X.b),done=G.got.length===3,ord=["first","second","third"];
  return `${drHead("First sentences",`Three pupils open the same essay, on ${esc(X.f)} in ‘${esc(A.title)}’ and ‘${esc(B.title)}’. Tap the strongest first, then the next.`)}
  <div class="th"><div class="th-l">${(done?[0,1,2]:G.o).map(k=>{const at=G.got.indexOf(k);return `<button type="button" class="th-s${at>=0?" got":""}${done?" done":""}" data-act="thPick" data-v="${k}"${at>=0||done?' aria-disabled="true"':""}><span class="th-n">${done?k+1:at>=0?at+1:""}</span><span class="th-t">${esc(X.s[k][0])}</span>${done?`<span class="th-y">${at===k?"":`You put this ${ord[at]}. `}${esc(X.s[k][1])}</span>`:""}</button>`}).join("")}</div>
  <div class="th-r"><p class="th-pic" aria-hidden="true">${emb(A.id)}<svg viewBox="0 0 60 40"><path d="M2 24C14 4 26 40 38 18S54 14 58 20"/></svg>${emb(B.id)}</p>${done?`<div class="th-own" id="sh-msg" tabindex="-1"><h3 class="h3">Now yours</h3><p>Same question, same two poems, but your own idea. Say one thing that is true of both, then where they part.</p>${ta("notes.thesis."+X.a+"_"+X.b,"Both … , but … whereas …",3,"Your own first sentence")}<div class="row"><button type="button" class="btn pri" data-act="thNew">Another question</button><button type="button" class="btn" data-act="planPair" data-a="${X.a}" data-b="${X.b}">Plan this essay</button></div></div>`:`<div class="row"><button type="button" class="btn sm" data-act="thNew">A different question</button></div>`}</div></div>`}
ACT.thPick=b=>{const G=V.dr.th,k=+b.dataset.v;if(G.got.includes(k)||G.got.length===3)return;G.got.push(k);if(G.got.length===2)G.got.push([0,1,2].find(x=>!G.got.includes(x)));rerender();if(G.got.length===3){window.scrollTo(0,0);$(".th-l .th-s").focus({preventScroll:true})}else{const n=$("#main .th-s:not(.got)");n&&n.focus({preventScroll:true})}};
ACT.thNew=()=>{drThNew();rerender();window.scrollTo(0,0)};

/* ---------- build a paragraph ---------- */
function drBdNew(id){const lv=S.show===1?"4":S.show===2?"6":"8",old=V.dr.bd&&V.dr.bd.p,p=id?POEM(id):shuffle(POEMS.filter(x=>x.id!==old))[0],ms=p.page.write.models,m=ms.find(x=>String(x.level).includes(lv))||ms[0],s=m.parts.flatMap(x=>x.s);V.dr.bd={p:p.id,lv:m.level,s,o:shuffle(s.map((_,i)=>i)),got:[]}}
function drBuild(){if(!V.dr.bd)drBdNew();const G=V.dr.bd,p=POEM(G.p),w=POEM(p.page.write.partner),N=G.s.length,done=G.got.length===N,same=G.got.filter((k,i)=>k===i).length;
  return `${drHead("Build a paragraph",`A model answer on ‘${esc(p.title)}’${w?` and ‘${esc(w.title)}’`:""}, ${esc(String(G.lv).toLowerCase())}, in ${N} pieces. Tap them in the order you would write them.`)}
  <div class="bd"><section class="bd-w" aria-label="Your paragraph"><h3 class="h3">${done?"The way it was written":"Your paragraph"}</h3>${done?`<ol class="bd-o">${G.s.map((s,i)=>`<li><i>${esc(s[1])}</i>${esc(s[0])}${G.got[i]===i?"":`<span class="note">You had this ${G.got.indexOf(i)<i?"earlier":"later"}.</span>`}</li>`).join("")}</ol>`:`<ol class="bd-o">${G.got.map((k,i)=>`<li class="${i===G.got.length-1?"new":""}"><button type="button" data-act="bdOut" data-v="${k}" title="Take it out">${esc(G.s[k][0])}</button></li>`).join("")}${G.got.length<N?`<li class="bd-e">${["What is this paragraph going to argue?","What would you show us next?"][G.got.length?1:0]}</li>`:""}</ol>`}</section>
   ${done?`<section class="bd-r" id="sh-msg" tabindex="-1"><h3 class="h3">${same===N?"Exactly the same order":`${same} of ${N} in the same place`}</h3><p>${same===N?"Now cover it up and see how much of it you can say.":"Another order can work too. Read yours aloud: does each sentence have what it needs before it?"}</p><p>The words in italics say what job each sentence is doing. Which of those jobs was missing from your last essay?</p><div class="row"><button type="button" class="btn pri" data-act="bdNew">Another paragraph</button><button type="button" class="btn" data-go="poem.${p.id}.write">See all three models</button></div></section>`
   :`<section class="bd-p" aria-label="Sentences to place">${G.o.filter(k=>!G.got.includes(k)).map(k=>`<button type="button" class="bd-s" data-act="bdIn" data-v="${k}">${esc(G.s[k][0])}</button>`).join("")}</section>`}</div>
  ${done?"":`<div class="row"><button type="button" class="btn sm" data-act="bdNew">A different paragraph</button><span class="note">Change the Show level for an easier or harder one.</span></div>`}`}
ACT.bdIn=b=>{const G=V.dr.bd,k=+b.dataset.v;if(G.got.includes(k))return;G.got.push(k);if(G.got.length===G.s.length-1)G.got.push(G.o.find(x=>!G.got.includes(x)));rerender();if(G.got.length===G.s.length)window.scrollTo(0,0);const n=$("#main .bd-s")||$("#main [data-act=bdNew]");n&&n.focus({preventScroll:true})};
ACT.bdOut=b=>{const G=V.dr.bd;G.got=G.got.filter(k=>k!==+b.dataset.v);rerender();const n=$("#main .bd-s");n&&n.focus({preventScroll:true})};
ACT.bdNew=()=>{drBdNew();rerender();window.scrollTo(0,0)};

/* ---------- context that counts ---------- */
function drCxNew(){const y=shuffle(DRILL_CONTEXT.filter(c=>c.ok)).slice(0,4),n=shuffle(DRILL_CONTEXT.filter(c=>!c.ok)).slice(0,4);V.dr.cx={L:shuffle(y.concat(n)),n:0,pick:null,sc:0}}
function drContext(){if(!V.dr.cx)drCxNew();const G=V.dr.cx,N=G.L.length;
  if(G.n>=N)return `${drHead("Context that counts","A fact earns its place when it changes how we read a line.")}<div class="d-win"><p class="d-hand">${G.sc} of ${N}.</p><p>Context is worth 6 of the 30 marks in Section B, and nothing in the unseen questions. One fact that does some work is better than four that do not.</p><div class="row"><button type="button" class="btn pri" data-act="cxNew">Another eight</button><button type="button" class="btn" data-go="ao">The assessment objectives</button></div></div>`;
  const c=G.L[G.n],done=G.pick!==null,right=done&&G.pick===c.ok,p=POEM(c.p);
  return `${drHead("Context that counts","A sentence from an essay. Is the context doing some work, or has it only been added on?")}
  <div class="cx"><p class="cx-e" aria-hidden="true">${emb(p.id)}</p><p class="note">${G.n+1} of ${N} · on ‘${esc(p.title)}’</p><blockquote class="cx-s">${done&&c.ok?esc(c.s).replace(/‘([^’]+(?:’[a-z][^’]*)*)’/g,"<mark>‘$1’</mark>"):esc(c.s)}</blockquote>
  <div class="row">${[[1,"Doing some work"],[0,"Only added on"]].map(([v,l])=>`<button type="button" class="btn${done&&!!v===c.ok?" pri":""}" data-act="cxPick" data-v="${v}"${done?' aria-disabled="true"':""}>${l}</button>`).join("")}</div>
  ${done?`<div class="cx-y" id="sh-msg" tabindex="-1"><p><b>${right?"Yes.":"Look again."}</b> ${esc(c.y)}</p>${c.x?`<p class="cx-x">${esc(c.x)}</p>`:""}<button type="button" class="btn pri" data-act="cxNext">${G.n===N-1?"Finish":"Next sentence"}</button></div>`:""}</div>`}
ACT.cxPick=b=>{const G=V.dr.cx;if(G.pick!==null)return;G.pick=b.dataset.v==="1";if(G.pick===G.L[G.n].ok)G.sc++;rerender();const n=$("#main [data-act=cxNext]");n&&n.focus({preventScroll:true})};
ACT.cxNext=()=>{const G=V.dr.cx;G.n++;G.pick=null;rerender();window.scrollTo(0,0)};
ACT.cxNew=()=>{drCxNew();rerender();window.scrollTo(0,0)};

/* ---------- mark it yourself ---------- */
function drMkNew(){const old=V.dr.mk&&V.dr.mk.g;V.dr.mk={g:shuffle(MODELS_B.map(m=>m.g).filter(g=>g!==old))[0],pick:null}}
function drMark(){if(!V.dr.mk)drMkNew();const G=V.dr.mk,m=MODELS_B.find(x=>x.g===G.g),done=G.pick!==null,off=done?Math.abs(+G.pick-+G.g):0;
  return `${drHead("Mark it yourself","A whole answer, with the grade hidden. Read it once for the argument and once for the detail, then decide.")}
  <div class="mk"><article class="mk-t"><p class="note">${esc(m.q.replace(/\s*\([^)]*\)$/,""))}</p>${m.text.split(/\n\n+/).map(t=>`<p>${esc(t.replace(/\s*\[[A-Z0-9]+\]/g,""))}</p>`).join("")}</article>
  <aside class="mk-a"><h3 class="h3">Before you decide</h3><ul><li>Does the first paragraph argue something, or only name the poems?</li><li>When a method is named, are we told what it does?</li><li>Are the poems compared all the way through, or only at the end?</li></ul>
   <p class="mk-q">What would you give it?</p><div class="seg" role="group" aria-label="Your grade">${MODELS_B.map(x=>`<button type="button" data-act="mkPick" data-v="${x.g}" aria-pressed="${G.pick===x.g}"${done?' aria-disabled="true"':""}>${x.g}</button>`).join("")}</div>
   ${done?`<div class="mk-y" id="sh-msg" tabindex="-1"><p><b>${off===0?`Yes, it was written as a grade ${G.g}.`:off===2?`Close. It was written as a grade ${G.g}.`:`It was written as a grade ${G.g}.`}</b></p><p>${esc(m.lift)}</p><div class="row"><button type="button" class="btn pri" data-act="mkNew">Mark another</button><button type="button" class="btn" data-act="mkSee">See where its marks come from</button></div></div>`:""}</aside></div>`}
ACT.mkPick=b=>{const G=V.dr.mk;if(G.pick!==null)return;G.pick=b.dataset.v;rerender();shFocus()};
ACT.mkNew=()=>{drMkNew();rerender();window.scrollTo(0,0)};
ACT.mkSee=()=>{V.xGrade=V.dr.mk.g;go("models")};

/* ---------- the evening before, and the day ---------- */
const edT=(s,m)=>{const [h,n]=s.split(":").map(Number),t=(h*60+n+Math.round(m))%1440,H=Math.floor(t/60);return `${H%12||12}.${String(t%60).padStart(2,"0")}`};
VIEWS.examday=()=>{const at=V.dr.at||"13:30",x=V.dr.ex?1.25:1,P=[["Section A","the modern text",45],["Section B","two anthology poems",42],["Section C","the unseen poems",45],["To spare","",3]];let m=0;
  return `<header class="head"><p class="kick">Paper 2</p><h2 class="h2">The day itself</h2><p class="lede">A short list for each part of it, and your own finishing times. Print the page and put it in your bag.</p></header>
  <section class="ed-t" aria-labelledby="ed-h"><div class="ed-c"><h3 class="h3" id="ed-h">Your times</h3><label>The paper starts at <input class="inp" type="time" value="${esc(at)}" data-ch="edAt"></label><button type="button" class="tog" data-act="edEx" aria-pressed="${x>1}">25% extra time</button></div>
   <ol class="ed-b">${P.map(([t,d,n],i)=>{const a=m;m+=n*x;return `<li class="b${i}" style="flex:${n}"><b>${t}</b>${i<3?`<span>${d}</span><span class="ed-w">${edT(at,a)} to ${edT(at,m)}</span>`:`<span class="ed-w">until ${edT(at,135*x)}</span>`}</li>`}).join("")}</ol><p class="note">2 hours 15 minutes${x>1?", plus a quarter":""}. How you divide it is up to you: this split is advice.</p></section>
  <div class="ed">${EXAM_DAY.map((s,i)=>`<section class="ed-s s${i}"><h3 class="h3">${esc(s.t)}</h3><p class="note">${esc(s.n)}</p><ul>${s.l.map(l=>`<li>${esc(l)}</li>`).join("")}</ul></section>`).join("")}<div class="ed-p" aria-hidden="true">${spot("clockpens")}</div></div>
  <p class="row"><button type="button" class="btn pri" data-act="edPrint">Print this page</button><button type="button" class="btn" data-go="ready">Partners and quotations</button><button type="button" class="btn" data-go="cold">Read a poem you have never seen</button></p>`};
CH.edAt=t=>{if(/^\d\d:\d\d$/.test(t.value)){V.dr.at=t.value;rerender()}};
ACT.edEx=()=>{V.dr.ex=!V.dr.ex;rerender();const b=$("#main [data-act=edEx]");b&&b.focus()};
ACT.edPrint=()=>{try{window.print()}catch(x){toast("Use your browser’s print button")}};
