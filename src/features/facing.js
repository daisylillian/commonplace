/* =====================================================================
   FACING PAGES (#face.<a>.<b>): any two of the fifteen side by side, with a thread drawn between the lines that answer each
   other. The threads come from what the guide already holds: first and last lines, each poem's turn, the claims in WEAVE that
   are true of both, and every image the two poems share (IMAGES). On a phone each poem shows only the lines round the thread.
   The pupil's note for each pair is U.notes.face.<a>_<b>.
   WRITE BACK (#reply.<id>) and SPOT THE UPGRADE (#play.upgrade): content in src/content/voices.js.
   ===================================================================== */
SECTION.face="anth";TABOF.face="pairs";SECTION.reply="anth";TABOF.reply="poems";V.face=V.face||{};
function faceThreads(A,B){const out=[],N=p=>allLines(p).length,put=(k,t,la,qa,lb,qb,x)=>out.push(Object.assign({k,t,a:[la,qa],b:[lb,qb]},x||{}));
  const LA=allLines(A),LB=allLines(B),find=(L,q)=>L.findIndex(l=>l.includes(q.split(" / ")[0]))+1;
  put("first","First lines",1,LA[0],1,LB[0],{say:"What does each opening make you expect?"});
  put("turn","Where they turn",A.turn.l,A.turn.w,B.turn.l,B.turn.w,{say:"What changes here in each poem, and which change is sharper?",ra:A.turn.why,rb:B.turn.why});
  put("last","Last lines",N(A),LA[N(A)-1],N(B),LB[N(B)-1],{say:"Which ending is more settled? What makes you say so?"});
  const key=WEAVE[A.id+"-"+B.id]?A.id+"-"+B.id:B.id+"-"+A.id,W=WEAVE[key],flip=W&&!WEAVE[A.id+"-"+B.id];
  if(W)W.c.filter(c=>c.s==="ab").forEach((c,i)=>{const qa=flip?c.qb:c.qa,qb=flip?c.qa:c.qb,la=find(LA,qa),lb=find(LB,qb);if(la&&lb)put("w"+i,c.t.replace(/\.$/,""),la,qa,lb,qb,{say:"True of both. How does each poet do it differently?",long:true})});
  IMAGES.forEach(X=>{const a=X.l.find(l=>l[0]===A.id),b=X.l.find(l=>l[0]===B.id);if(a&&b)put("i-"+X.k,X.n,a[1],a[2],b[1],b[2],{say:X.says,ra:a[4],rb:b[4],img:X.k})});
  return out}
const facePair=(a,b)=>{const A=POEM(a)||POEM(S.lastPoem)||POEMS[0];let B=POEM(b);if(!B||B===A){const r=rankPartners(A.id,"")[0];B=r?r.p:POEMS.find(p=>p!==A)}return [A,B]};
VIEWS.face=(a,b)=>{const [A,B]=facePair(a,b),T=faceThreads(A,B),cur=T.find(t=>t.k===V.face.k)||T[0];V.face.k=cur.k;
  const sel=(side,p,o)=>`<select class="inp" id="fc-${side}" data-ch="facePick" data-side="${side}" aria-label="${side==="a"?"Left":"Right"} poem">${POEMS.map(x=>`<option value="${x.id}"${x===p?" selected":""}${x===o?" disabled":""}>${esc(x.title)}</option>`).join("")}</select>`;
  const col=(side,p,[ln,q])=>{let n=0;return `<div class="fc-p ${side}" tabindex="0" role="region" aria-label="‘${esc(p.title)}’"><p class="fc-by">${esc(p.poet)}, ${esc(String(p.year||p.pub||""))}</p>${p.text.stanzas.map(st=>`<div class="fc-st">${st.map(l=>{n++;const on=n===ln,near=Math.abs(n-ln)<=2,Q=q.split(" / ")[0].replace(/[,;:]$/,"");return `<p class="fc-l${on?" on":""}${near?" near":""}" data-n="${n}"><i>${n%5===0||on?n:""}</i><span>${on&&l.includes(Q)?esc(l).replace(esc(Q),`<b>${esc(Q)}</b>`):esc(l)}</span></p>`}).join("")}</div>`).join("")}</div>`};
  const id="notes.face."+A.id+"_"+B.id;
  return `<header class="head"><p class="kick">Two poems at once</p><h2 class="h2">Facing pages</h2><p class="lede">Choose any two poems, then a thread. The lines that answer each other come level, and the thread shows you where a comparison could start.</p></header>
  <div class="fc-bar">${sel("a",A,B)}<button type="button" class="btn sm" data-act="faceSwap" aria-label="Swap the two poems">Swap</button>${sel("b",B,A)}</div>
  <div class="fc-th" role="group" aria-label="Threads">${T.map(t=>`<button type="button" class="chip${t.long?" long":""}" data-act="faceTh" data-k="${t.k}" aria-pressed="${t===cur}">${esc(t.t)}</button>`).join("")}</div>
  <div class="fc" id="fc">${col("a",A,cur.a)}<div class="fc-gut" aria-hidden="true"></div>${col("b",B,cur.b)}<svg class="fc-svg" aria-hidden="true"><path class="fa"/><path class="fb"/><circle class="ca" r="4"/><circle class="cb" r="4"/></svg></div>
  <section class="fc-say"><div><h3 class="h3">${esc(cur.t)}</h3><p>${esc(cur.say)}</p>${cur.ra?`<button type="button" class="showm" data-act="showModel" data-lab="Read one note on each" aria-expanded="false">Read one note on each</button><div class="lmodel" hidden><p><b>${esc(A.title)}.</b> ${esc(cur.ra)}</p><p><b>${esc(B.title)}.</b> ${esc(cur.rb)}</p></div>`:""}</div>
   <div>${ta(id,`Both poets … , but in ‘${A.title}’ … whereas in ‘${B.title}’ …`,3,"What the two lines show together")}<div class="row"><button type="button" class="btn pri" data-act="planPair" data-a="${A.id}" data-b="${B.id}">Plan an essay on this pair</button>${cur.img?`<button type="button" class="btn" data-go="images.${cur.img}">More on ${esc(cur.t.toLowerCase())}</button>`:""}</div></div></section>`};
/* the thread: red from the left-hand line, blue from the right, meeting in the gutter */
function faceDraw(first){const f=$("#fc");if(!f||!f.offsetParent)return;const s=$(".fc-svg",f),R0=f.getBoundingClientRect(),phone=matchMedia("(max-width:820px)").matches;s.setAttribute("viewBox",`0 0 ${R0.width} ${R0.height}`);
  const pt=side=>{const c=$(".fc-p."+side,f),l=$(".fc-l.on b",c)||$(".fc-l.on span",c);if(!l)return null;const r=l.getClientRects()[0]||l.getBoundingClientRect(),k=c.getBoundingClientRect(),y=Math.max(k.top+6,Math.min(k.bottom-6,r.top+r.height/2))-R0.top;return phone?[7,r.top+r.height/2-R0.top]:[side==="a"?Math.min(r.right+7,k.right)-R0.left:Math.max(r.left-7,k.left)-R0.left,y]};
  const a=pt("a"),b=pt("b");if(!a||!b)return;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
  $(".fa",s).setAttribute("d",phone?`M${a}V${my}`:`M${a}C${a[0]+(mx-a[0])*.7} ${a[1]} ${mx-20} ${my-(b[1]-a[1])*.12-8} ${mx} ${my}`);
  $(".fb",s).setAttribute("d",phone?`M${b}V${my}`:`M${b}C${b[0]-(b[0]-mx)*.7} ${b[1]} ${mx+20} ${my+(b[1]-a[1])*.12+8} ${mx} ${my}`);
  [["ca",a],["cb",b]].forEach(([c,p])=>{const e=$("."+c,s);e.setAttribute("cx",p[0]);e.setAttribute("cy",p[1])});
  if(first&&!dQuiet())$$("path",s).forEach(p=>{const n=p.getTotalLength();p.style.transition="none";p.style.strokeDasharray=n;p.style.strokeDashoffset=n;p.getBoundingClientRect();p.style.transition="stroke-dashoffset .7s ease-in-out";p.style.strokeDashoffset=0;setTimeout(()=>{p.style.strokeDasharray=p.style.transition=""},760)})}
AFTER.face=()=>{$$("#fc .fc-p").forEach(c=>{const l=$(".fc-l.on",c);if(l)c.scrollTop=l.offsetTop-c.clientHeight*.42;c.addEventListener("scroll",()=>requestAnimationFrame(()=>faceDraw()),{passive:true})});
  requestAnimationFrame(()=>faceDraw(true));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>faceDraw())};
window.addEventListener("resize",()=>{if(ROUTE.v==="face")faceDraw()});
ACT.faceTh=b=>{V.face.k=b.dataset.k;rerender();const n=$(`#main [data-act=faceTh][data-k="${b.dataset.k}"]`);n&&n.focus({preventScroll:true});const f=$("#fc"),r=f.getBoundingClientRect();if(r.top>innerHeight*.45)window.scrollBy({top:r.top-innerHeight*.3,behavior:dQuiet()?"auto":"smooth"})};
CH.facePick=t=>{const [A,B]=facePair(ROUTE.a,ROUTE.b),v=t.value;go(t.dataset.side==="a"?`face.${v}.${B.id===v?A.id:B.id}`:`face.${A.id===v?B.id:A.id}.${v}`)};
ACT.faceSwap=()=>{const [A,B]=facePair(ROUTE.a,ROUTE.b);go(`face.${B.id}.${A.id}`)};

/* ---------- Write back ---------- */
VIEWS.reply=a=>{const p=POEM(a)||POEM(S.lastPoem)||POEMS[0],R=REPLY[p.id],id="notes.reply."+p.id,x=POEMS[(POEMS.indexOf(p)+1)%15],has=String(getPath(id)||"").trim();
  return `<p class="d-back"><button type="button" class="btn sm" data-go="poem.${p.id}.write">← ${esc(p.title)}</button></p>
  <header class="head"><p class="kick">‘${esc(p.title)}’</p><h2 class="h2" data-place="Write back: ${esc(p.title)}">Write back</h2><p class="lede">Most of these poems have somebody in them who never gets to answer. Write as ${esc(R.as)}. To do it well you have to decide what the speaker has left out.</p></header>
  <div class="rp"><div class="rp-l"><div class="rp-pic">${plate(p.id,{alt:PLATE_ALT[p.id]})}</div><h3 class="h3">Before you begin</h3><ul>${R.ask.map(q=>`<li>${esc(q)}</li>`).join("")}</ul>
    <h3 class="h3">Borrow some of the poem’s words</h3><p>${R.use.map(q=>`<button type="button" class="chip rp-u" data-act="replyUse" data-q="${esc(q)}">${esc(q)}</button>`).join(" ")}</p><p class="note">Tap one to add it to your letter.</p></div>
   <div class="rp-r"><div class="rp-paper"><p class="rp-to">To ${esc(R.to)}</p>${ta(id,R.start+" …",11,"Your letter")}<p class="rp-from">from ${esc(R.as)}</p></div>
    <div class="row">${has?"":`<button type="button" class="btn" data-act="replyStart">Borrow a first line</button>`}<button type="button" class="btn" data-act="replyPrint">Print the letter</button><button type="button" class="btn" data-go="reply.${x.id}">Next: ${esc(x.title)}</button></div>
    <h3 class="h3">Then turn it into a point</h3><p class="note">Your letter is a reading of the poem. Say it as one sentence you could use in an essay.</p>${ta("notes.replyPoint."+p.id,"The speaker never tells us … , which suggests …",2,"One sentence for an essay")}</div></div>`};
function replyAdd(t){const p=POEM(ROUTE.a)||POEM(S.lastPoem)||POEMS[0],e=$("#main .rp-paper textarea");if(!e)return;const s=e.selectionStart,v=e.value,at=document.activeElement===e||s?s:v.length,pre=v.slice(0,at),sp=pre&&!/\s$/.test(pre)?" ":"";e.value=pre+sp+t+v.slice(at);e.dispatchEvent(new Event("input",{bubbles:true}));e.focus();const c=at+sp.length+t.length;e.setSelectionRange(c,c)}
ACT.replyUse=b=>replyAdd(b.dataset.q);
ACT.replyStart=b=>{const p=POEM(ROUTE.a)||POEM(S.lastPoem)||POEMS[0];replyAdd(REPLY[p.id].start);b.hidden=true};
ACT.replyPrint=()=>{const e=$("#main .rp-paper textarea");if(!e.value.trim()){toast("Write a line first");e.focus();return}let c=$(".rp-copy");if(!c){c=document.createElement("div");c.className="rp-copy";e.after(c)}c.textContent=e.value;
  R.classList.add("print-letter");setTimeout(()=>{try{window.print()}catch(x){toast("Use your browser’s print button")}setTimeout(()=>R.classList.remove("print-letter"),400)},60)};

/* ---------- Spot the upgrade ---------- */
function upNew(){V.up={L:shuffle(UPGRADES.map((_,i)=>i)).slice(0,7).map(i=>({i,flip:Math.random()<.5})),n:0,pick:null,why:null,score:0}}
function upView(){if(!V.up)upNew();const G=V.up,N=G.L.length;
  if(G.n>=N){shSave("upgrade",G.score);return `${shHead("Scrapbook · sentences","Spot the upgrade",`${G.score} of ${N} with the right reason. Now do it to one of your own.`)}
    <div class="up-own"><p>Take a sentence from your last essay. Write it out, then write it again and give it one of these:</p><ul>${Object.values(UP_WHY).map(w=>`<li>${esc(w.replace(/^It /,"").replace(/^./,c=>c.toUpperCase()))}.</li>`).join("")}</ul>${ta("notes.upgrade.before","The sentence as it was",2,"The sentence as it was")}${ta("notes.upgrade.after","The upgrade",3,"The upgraded sentence")}
    <div class="row"><button type="button" class="btn pri" data-act="upNew">Seven more</button><button type="button" class="btn" data-go="play.grade">Guess the grade</button><button type="button" class="btn" data-go="write.drc">Draft, revise, compare</button></div></div>`}
  const {i,flip}=G.L[G.n],U0=UPGRADES[i],opts=flip?["s","w"]:["w","s"],titles=U0.p.map(x=>"‘"+POEM(x).title+"’").join(" and ");
  const whys=V.up.opts&&V.up.optsFor===i?V.up.opts:(V.up.optsFor=i,V.up.opts=shuffle([U0.r].concat(shuffle(Object.keys(UP_WHY).filter(k=>k!==U0.r&&!(U0.r==="effect"&&k==="change")&&!(U0.r==="change"&&k==="embed")&&!(U0.r==="focus"&&(k==="embed"||k==="change"))&&!(U0.r==="perhaps"&&k==="embed")&&!(U0.r==="context"&&k==="embed")&&!(U0.r==="compare"&&k==="embed")&&!(U0.r==="effect"&&k==="embed")&&!(U0.r==="embed"&&k==="effect"))).slice(0,2))));
  return `${shHead(`${titles} · ${G.n+1} of ${N}`,"Spot the upgrade",U0.q?`The question: ${esc(U0.q)} Which sentence is doing more work?`:"Two sentences make the same point. Which one is doing more work?")}
  <div class="up-two">${opts.map(o=>`<button type="button" class="up-s${G.pick?(o==="s"?" ok":G.pick==="w"?" bad":" dim"):""}" data-act="upPick" data-v="${o}"${G.pick?' aria-disabled="true"':""}>${esc(U0[o])}</button>`).join("")}</div>
  ${G.pick?`<div class="up-why" id="sh-msg" tabindex="-1"><h3 class="h3">${G.pick==="s"?"Yes. What makes it stronger?":"The other one. What makes it stronger?"}</h3><div class="up-w">${whys.map(k=>`<button type="button" class="up-o${G.why?(k===U0.r?" ok":k===G.why?" bad":""):""}" data-act="upWhy" data-v="${k}"${G.why?' aria-disabled="true"':""}>${esc(UP_WHY[k])}</button>`).join("")}</div>
     ${G.why?`<p class="up-n">${esc(U0.n)}</p><button type="button" class="btn pri" data-act="upNext">${G.n===N-1?"Finish":"Next pair"}</button>`:""}</div>`:""}`}
ACT.upPick=b=>{const G=V.up;if(G.pick)return;G.pick=b.dataset.v;rerender();shFocus()};
ACT.upWhy=b=>{const G=V.up;if(G.why)return;G.why=b.dataset.v;if(G.pick==="s"&&G.why===UPGRADES[G.L[G.n].i].r)G.score++;rerender();const n=$("#main [data-act=upNext]");n&&n.focus()};
ACT.upNext=()=>{const G=V.up;G.n++;G.pick=G.why=null;rerender();window.scrollTo(0,0)};
ACT.upNew=()=>{upNew();rerender();window.scrollTo(0,0)};
{const _v=shelfView;shelfView=(a,b)=>a==="upgrade"?upView():_v(a,b)}
