/* ================= READ IT SLOWLY (25 Dec 2026) =================
   #slow.<poem>: one stanza at a time in large type beside the poem's plate, which is drawn a layer at a time as the reading
   goes on (src/core/02-plates.js). Quiet by design: no notes, no marks, one question to hold. Tap a line to keep it. At the
   end the whole picture stands, and the pupil says what it has left out (U.notes.slow.<id>, already in the saved-work rules). */
V.slow=V.slow||{};
/* the poem in helpings: its stanzas, with one long stanza broken where the sentences end */
function slowParts(p){let n=0;const out=[];
  p.text.stanzas.forEach((st,si)=>{const L=st.map(t=>({t,n:++n}));if(L.length<=10){out.push({s:si+1,L});return}
    let cur=[];L.forEach((l,i)=>{cur.push(l);const left=L.length-i-1;if((cur.length>=4&&/[.;:!?]\s*$/.test(l.t)&&(left===0||left>2))||cur.length>=8&&left>2){out.push({s:si+1,L:cur});cur=[]}});if(cur.length)out.push({s:si+1,L:cur})});
  return out}
const SLOW_ASK=["Who is speaking, and to whom?","What can you see?","Which word would you keep?","What is the speaker not saying?","What do you expect next?","Read it again, more slowly. What did you miss?","How close do these people seem?","Which sound stays with you?"];
/* how many layers of the plate belong to this helping: by stanza, or shared out evenly where the poem is one or two long stanzas */
function slowLayers(p,parts,i){const L=PLATE[p.id]||[],last=i>=parts.length-1;if(last)return L.length;const by=new Set(L.map(x=>x[0])).size;
  return by>2?L.filter(x=>x[0]<=parts[i].s).length:Math.max(1,Math.round((i+1)*L.length/parts.length))}
VIEWS.slow=a=>{
  const p=POEM(a)||POEM(S.lastPoem)||POEMS[0];S.lastPoem=p.id;const parts=slowParts(p),end=parts.length,i=Math.min(V.slow[p.id]||0,end);
  const nL=i===end?99:slowLayers(p,parts,i),was=i===0||i===end?0:slowLayers(p,parts,i-1),tl=p.turn&&p.turn.l;
  const pic=plate(p.id,{alt:PLATE_ALT[p.id]}).replace(/<g class="pl" data-s="\d+" style="--i:(\d+)">/g,(m,k)=>+k>=nL?m.replace('class="pl"','class="pl" data-off'):+k>=was&&i<end&&V.slowDir!==-1?m.replace('class="pl"','class="pl now"'):m);
  const dots=`<div class="sl-dots" aria-hidden="true">${parts.map((_,k)=>`<i class="${k<i?"ok":k===i?"cur":""}"></i>`).join("")}</div>`;
  const top=`<div class="sl-top"><button type="button" class="link" data-go="poem.${p.id}">Leave</button><p><b>${esc(p.title)}</b> ${esc(p.poet)}</p>${dots}</div>`;
  if(i===end){const id="notes.slow."+p.id,x=POEMS[(POEMS.indexOf(p)+1)%15];
    return `<section class="sl sl-end">${top}<div class="sl-pic">${pic}<p class="sl-mv"><span class="pl-say" aria-live="polite"></span>${plMvBtn(p.id)}</p></div><div class="sl-txt"><h2 class="h2" data-place="${esc(p.title)}, read slowly">What has the picture left out?</h2><p class="lede">A picture can only show some of a poem. Name one thing the words do that the drawing can’t.</p>${ta(id,"The drawing shows … , but the poem …",3,"What the picture left out")}
      <div class="row"><button type="button" class="btn pri" data-go="poem.${p.id}.whole">Open the notes</button><button type="button" class="btn" data-act="slowGo" data-n="0">Read it again</button><button type="button" class="btn" data-go="slow.${x.id}">Next poem</button></div></div></section>`}
  const P=parts[i],turn=tl&&P.L.some(l=>l.n===tl)&&i>0;
  return `<section class="sl">${top}<div class="sl-pic">${pic}</div><div class="sl-txt"><h2 class="sr" data-place="${esc(p.title)}, read slowly">‘${esc(p.title)}’, a stanza at a time</h2><div class="sl-st" id="sl-st">${P.L.map(l=>{const k=isKept(p.id,l.t);return `<button type="button" class="sl-l${k?" kept":""}" data-act="slowKeep" data-q="${esc(l.t)}" data-l="${l.n}" aria-pressed="${k}" title="${k?"Kept: tap to put it back":"Tap to keep this line"}">${esc(l.t)}</button>`}).join("")}</div>
    <p class="sl-ask">${turn?"Something changes here. What?":i===0?SLOW_ASK[0]:SLOW_ASK[1+(i+POEMS.indexOf(p))%(SLOW_ASK.length-1)]}</p>
    <div class="row sl-go">${i?`<button type="button" class="btn" data-act="slowGo" data-n="${i-1}">Back</button>`:""}<button type="button" class="btn pri" data-act="slowGo" data-n="${i+1}">${i===end-1?"The whole picture":"Next lines"}</button><button type="button" class="btn sm" data-act="hear" data-k="text" data-t="sl-st">${IC.hear} Hear it</button></div>
    <p class="note">Tap a line to keep it.</p></div></section>`};
ACT.slowGo=b=>{const id=POEM(ROUTE.a)?ROUTE.a:S.lastPoem,n=+b.dataset.n;V.slowDir=n>(V.slow[id]||0)?1:-1;V.slow[id]=n;ACT.stopSpeak();rerender();const t=$("#main .sl-go .pri,#main .sl-end h2");if(t){if(t.tagName==="H2")t.tabIndex=-1;t.focus({preventScroll:true})}
  const s=$("#main .sl");if(s&&s.getBoundingClientRect().top<0)s.scrollIntoView()};
ACT.slowKeep=b=>{const id=POEM(ROUTE.a)?ROUTE.a:S.lastPoem;toggleKeep(id,b.dataset.q,b.dataset.l);const on=isKept(id,b.dataset.q);b.classList.toggle("kept",on);b.setAttribute("aria-pressed",String(on))};
document.addEventListener("keydown",e=>{if(ROUTE.v!=="slow"||!["ArrowRight","ArrowLeft"].includes(e.key)||e.target.matches("input,textarea,select"))return;const B=$$("#main .sl-go [data-act=slowGo]"),b=e.key==="ArrowRight"?B[B.length-1]:B.length>1?B[0]:null;if(b){e.preventDefault();b.click()}});
SECTION.slow="anth";TABOF.slow="poems";
/* the picture on a poem page, at the head of its first leaf */
const plateFig=p=>PLATE[p.id]?`<figure class="pl-fig"><button type="button" class="pl-b" data-act="plBig" aria-expanded="false" aria-label="Make the picture larger">${plate(p.id,{alt:PLATE_ALT[p.id]})}</button><figcaption><span class="pl-say" aria-live="polite">Read the poem a stanza at a time while its picture is drawn, or watch the picture act out one line.</span><span class="row"><button type="button" class="btn sm pri" data-go="slow.${p.id}">Read it slowly</button>${plMvBtn(p.id)}</span></figcaption></figure>`:"";
ACT.plBig=b=>{const on=b.closest(".pl-fig").classList.toggle("big");b.setAttribute("aria-expanded",String(on));b.setAttribute("aria-label",on?"Make the picture smaller":"Make the picture larger")};

/* ---------- keepsakes: each poem studied leaves something tucked under the ribbons of the title page's endpaper ---------- */
function keepsakes(){const on=POEMS.filter(p=>U.studied[p.id]);
  return `<div class="kps" role="group" aria-label="Keepsakes">${on.length?`<div class="kps-g">${POEMS.map((p,i)=>U.studied[p.id]?`<button type="button" class="kp" style="--r:${[-6,4,-3,7,-5,3,-8,5][i%8]}deg" data-go="poem.${p.id}" aria-label="Keepsake from ‘${esc(p.title)}’" title="From ‘${esc(p.title)}’">${emb(p.id)}</button>`:"").join("")}</div>`:""}<p class="kps-n">${on.length===15?"All fifteen, tucked in.":on.length?`${on.length} of 15 tucked in`:"Every poem you study leaves something here."}</p></div>`}

/* ---------- three for today: one shaky, one new, one quick ---------- */
const QUICK=[["play.odd","Odd one out","Which line comes from another poem?"],["play.grade","Guess the grade","Read one paragraph and decide."],["quotes.weigh","Weigh the evidence","Which line argues back?"],["play.match","Emblem match","Which drawing belongs to which poem?"],["quotes.clinic","Interpretation clinic","Mend a sentence that says too much."],["play.weave","Weave a comparison","Thread two poems together."]];
function threeToday(){
  const day=Math.floor(Date.now()/864e5),due=dueItems().length,ny=notYet(),out=[];
  if(due)out.push(["recall.queue",`${due} line${due===1?"":"s"} to bring back`,"Just before you would forget them"]);
  else if(ny.length){const it=ny[day%ny.length],P=POEM(it.p||it.ans);out.push([P?"poem."+P.id+".moments":"recall","A line that slipped",P?`From ‘${P.title}’: find it again`:"Try it again"])}
  else{const seen=POEMS.filter(p=>U.studied[p.id]),P=seen.length?seen[day%seen.length]:null;if(P)out.push(["poem."+P.id+".check",`Check ‘${P.title}’`,"A short quiz on one you know"])}
  const nw=POEMS.filter(p=>!U.studied[p.id]);if(nw.length){const P=nw[day%nw.length];out.push(["slow."+P.id,`Read ‘${P.title}’ slowly`,"One you haven’t studied yet"])}else{const P=POEMS[day%15];out.push(["slow."+P.id,`Read ‘${P.title}’ again`,"Slowly, with the picture"])}
  const Q=todayQuick(day);out.push(Q);
  if(out.length<3){const u=UNSEEN.filter(visible);out.splice(1,0,["cold."+u[day%u.length].id,"Meet an unseen poem","Read it cold, with the Method beside you"])}
  return `<section class="t3" aria-labelledby="t3-h"><p class="t3-h" id="t3-h">Three for today <span>about ten minutes</span></p><ol>${out.slice(0,3).map(([h,b,t])=>`<li><button type="button" data-go="${esc(h)}"><b>${esc(b)}</b><span>${esc(t)}</span></button></li>`).join("")}</ol></section>`}
let todayQuick=day=>QUICK[day%QUICK.length];
