/* =====================================================================
   VIEWS
   ===================================================================== */

/* ---------- title page ---------- */
/* ---------- title page pieces: the begun line, cut-paper slips, the two door drawings ---------- */
function begunText(iso){let d=new Date((iso||"")+"T12:00:00");if(isNaN(d))d=new Date();const n=d.getDate();const suf=(n%100>10&&n%100<14)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th");
  return `Begun on the ${n}<sup>${suf}</sup> day of ${d.toLocaleDateString("en-GB",{month:"long"})}, ${d.getFullYear()}`}
function slipsHTML(lines){let k=0;return lines.map(l=>l.split(" ").map(w=>{k++;const r=(((k*37)%9)-4)*.38;return `<span class="slip" style="--r:${r.toFixed(2)}deg" aria-hidden="true">${esc(w)}</span>`}).join(" ")).join("<br>")}
const STAR='<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l2.9 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.3 5.7 21l1.6-7.1L1.9 9.1l7.2-.7Z" fill="currentColor"/></svg>';
/* the Section B door: the two people the thread ties together (22 Dec 2026) */
const DOOR_TIE='<svg class="knot tie emb" viewBox="0 0 480 150"><g class="em-w"><path class="wr" transform="translate(-86 8) scale(1.5)" d="M73 10C87 10 95 18 95 28C95 33 101 38 103 42C98 44 101 50 98 57C92 63 86 58 84 66C83 74 85 80 86 87H69C73 68 72 54 70 42C66 28 66 14 73 10Z"/><path class="wb" transform="translate(386 8) scale(1.5)" d="M52 10C38 10 31 18 31 28C31 33 25 38 23 42C28 44 25 50 28 57C34 63 41 58 43 66C44 74 42 80 41 87H56C52 68 53 54 56 42C60 28 59 14 52 10Z"/></g><g filter="url(#cp-crayon)"><g transform="translate(-86 8) scale(1.5)"><path class="r" pathLength="1" d="M70 6C84 7 92 15 92 26C92 31 98 36 100 39C101 41.4 98.4 42 96 42C97.4 45 95 46 96 48.4C97.2 51 94 52 95 55.4C95 60.6 88 60.4 83 59C78 62 78 72 83 85M70 6C63 12 64 30 68 44C71 56 69 68 66 85"/><path class="r" pathLength="1" d="M94 32c-2 2-4 2-6 .4M92.6 37.6c-2.4 4-3 6.4-.2 7.4 3-1 2.4-3.4.2-7.4Z"/></g><g transform="translate(386 8) scale(1.5)"><path class="b" pathLength="1" d="M50 6C36 7 28 15 28 26C28 31 22 36 20 39C19 41.4 21.6 42 24 42C22.6 45 25 46 24 48.4C22.8 51 26 52 25 55.4C25 60.6 32 60.4 37 59C42 62 42 72 37 85M50 6C57 12 56 30 52 44C49 56 51 68 54 85"/><path class="b" pathLength="1" d="M26 32c2 2 4 2 6 .4"/></g><path class="r" pathLength="1" d="M72 74C104 82 120 34 164 32C206 30 216 78 244 90C276 104 294 62 268 44C240 26 206 58 224 90C238 114 282 112 308 98C330 86 336 66 356 62"/><path class="b" pathLength="1" d="M408 74C376 82 352 110 308 98C270 88 264 50 236 40C204 30 184 66 208 88C234 110 268 82 252 48C238 22 196 26 170 52C152 70 140 92 118 96"/></g></svg>';
const KNOT='<svg class="knot" viewBox="0 0 480 150"><defs><filter id="crayon" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></defs><g filter="url(#crayon)"><path class="r" pathLength="1" d="M6 118C60 120 92 46 150 40C204 35 222 92 258 104C298 116 316 66 282 46C246 26 202 70 226 104C244 130 300 128 336 110C380 88 420 70 474 72"/><path class="b" pathLength="1" d="M474 30C420 28 388 96 330 104C278 111 258 58 222 46C182 33 164 84 198 104C234 124 278 80 254 46C236 20 186 22 152 40C110 62 60 80 6 78"/></g></svg>';
const BLACKOUT='<svg class="blackout" viewBox="0 0 460 156"><g class="bo"><rect x="10" y="10" width="120" height="13" rx="2"/><rect x="176" y="10" width="274" height="13" rx="2"/><rect x="10" y="35" width="290" height="13" rx="2"/><rect x="356" y="35" width="64" height="13" rx="2"/><rect x="10" y="60" width="58" height="13" rx="2"/><rect x="134" y="60" width="316" height="13" rx="2"/><rect x="10" y="85" width="380" height="13" rx="2"/><rect x="10" y="110" width="176" height="13" rx="2"/><rect x="238" y="110" width="212" height="13" rx="2"/><rect x="10" y="135" width="244" height="13" rx="2"/><rect x="310" y="135" width="66" height="13" rx="2"/></g><path class="thread" d="M168 22L310 36M322 50L132 62M100 76L196 112M226 122L270 134"/><text x="153" y="22" text-anchor="middle">you</text><text x="328" y="47" text-anchor="middle">have</text><text x="101" y="72" text-anchor="middle">never</text><text x="212" y="122" text-anchor="middle">read</text><text x="282" y="147" text-anchor="middle">this.</text><ellipse class="ring" cx="101" cy="66" rx="32" ry="13" transform="rotate(-5 101 66)"/></svg>';

/* ---------- title page ---------- */
/* once a pupil has opened a few poems, the line of the day leans towards the ones they have not opened yet, so all fifteen get a turn */
function lotdPick(){const all=lotdPool(),day=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,1))/DAY);
  const seen=(U.notes&&U.notes.seen&&typeof U.notes.seen==="object")?U.notes.seen:{},opened=POEMS.filter(p=>seen[p.id]).length;
  const fresh=opened>=2?all.filter(r=>POEM(r.p)&&!seen[r.p]):[],P=fresh.length?fresh:all;
  const L=P[((day*7+(V.lotdOff||0))%P.length+P.length)%P.length];return fresh.length?Object.assign({fresh:true},L):L}
ACT.lotdNext=()=>{V.lotdOff=(V.lotdOff||0)+1;rerender()};
/* the ex libris: ways into the book, like Hereafter's */
function waysHTML(){
  const rb=U.notes&&U.notes.ribbon,cont=rb&&rb.h&&VIEWS[String(rb.h).split(".")[0]]?rb:null;
  const W=[];
  if(cont)W.push([cont.h,"Continue where you left off",cont.t||"Back to your ribbon",1]);
  W.push(["poems","Meet the poems","The fifteen, one at a time: read each one cold first",!cont]);
  W.push(["cold","Read an unseen","A poem you’ve never seen, then question 28.1"]);
  if(VIEWS.soon)W.push(["soon","I have a test soon","Fifteen minutes: a Do Now, cover and recall, one next step"]);
  W.push(["steps","Step by step","A calmer route: one job at a time"]);
  return W.slice(0,4).map(([h,b,t,pri])=>`<button type="button" class="way${pri?" pri":""}" data-go="${esc(h)}"><b>${b}</b><span>${esc(t)}</span></button>`).join("");
}
VIEWS.home=()=>{
  const studied=POEMS.filter(p=>U.studied[p.id]).length;
  const L=lotdPick(),LP=ANY(L.p);
  const due=dueItems().length,ny=notYet().length;
  const hint={1:"Must know: the core first, with plain English beside each poem and sentence frames to start you off.",2:"Useful: more notes, and models that show what the next level looks like.",3:"Stretch: everything, including readings in debate and thesis-led frames."}[S.show]+(S.year==="10"?" Year 10: timed tasks stay hidden.":" Year 11: your review queue and timed tasks are on.");
  if(!S.begun){S.begun=new Date().toISOString().slice(0,10);save()}
  return `<section class="tp">
    <div class="tp-board">
      <div class="tp-spine" aria-hidden="true"><span>Commonplace</span><i></i><span>Book</span></div>
      ${keepsakes()}
      <div class="who bookplate${S.chosen?"":" fresh"}">
        <svg class="bp-glyph" viewBox="0 0 48 40" aria-hidden="true" focusable="false"><path d="M3 21c5-1 9-1 13-1h21c2 0 3 1 3 2.4S39 25 37 25H26m11 0c1.7 0 2.7 1 2.7 2.3S38.7 30 37 30H26m10 0c1.5 0 2.4.9 2.4 2.1S37.5 34.3 36 34.3H24c-6 0-10-2.4-13-5.2-2.2-2-4.6-2.6-8-2.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 20c2-3 5-6 9-7.4 2-.7 3.6.8 2.6 2.8L25 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path class="bp-star" d="M39 4v8M35 8h8M36.2 5.2l5.6 5.6M41.8 5.2l-5.6 5.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <p class="exl"><button type="button" class="link" data-go="play.flyleaf" title="Your bookplate, inside the cover">${plateArt()?emb(plateArt()):""}<span>${plateX().n&&plateX().n.trim()?"Ex libris "+esc(plateX().n.trim()):"Ex libris: write your name"}</span></button></p>
        <p class="bp-start">Start here</p>
        <div class="ways">${waysHTML()}</div>
        <p class="q">Who’s reading?</p>
        <div class="row"><span class="seg" role="group" aria-label="Class">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span></div>
        <div class="bp-show"><span class="lab" id="bp-show">How much to show</span><span class="seg" role="group" aria-labelledby="bp-show">${segBtns("setShow",S.show,[[1,"Must know"],[2,"Useful"],[3,"Stretch"]])}</span></div>
        <p class="hint">${hint}</p>
        <p class="bp-sw"><button type="button" class="btn sm" data-sw-open>Save or move my work</button></p></div>
    </div>
    <div class="tp-leaf">
      <p class="tp-begun"><span class="bg">${begunText(S.begun)}</span><span class="ed">New edition</span></p>
      <div class="tp-k"><span class="kick">AQA GCSE English Literature</span><span class="kick" style="color:var(--ink-3)">Paper 2 · Sections B and C</span></div>
      <h1>Common<i>place</i></h1>
      <p class="sub">The fifteen <em>Love and Relationships</em> poems, the unseen poem you will meet on the day, and one way of reading that works on both.</p>
      <figure class="lotd" style="margin:0"><span class="mono">Line of the day</span>
        <blockquote class="slips" aria-label="${esc(L.q.replace(/ \/ /g," "))}">${slipsHTML(L.q.split(" / "))}${STAR}</blockquote>
        <figcaption class="src">‘${esc(LP.title)}’ · ${esc(LP.poet)} · line${/[–-]/.test(L.l)?"s":""} ${esc(L.l)}${L.fresh?` · <button type="button" class="lotd-new" data-go="poem.${L.p}" title="You haven’t opened this poem yet">new to you</button>`:""}</figcaption>
        <div class="row" style="margin-top:12px"><button type="button" class="btn sm pri" data-act="explode" data-p="${L.p}"${L.m?` data-u="${L.m}"`:` data-l="${parseInt(L.l)}"`}>${IC.burst} Explode it</button>${keepBtn(L.p,L.q,L.l)}<button type="button" class="btn sm" data-act="lotdNext">Another line</button></div></figure>
      ${threeToday()}
      ${fifteenHTML()}
    </div>
  </section>
  <div class="doors">
    <button type="button" class="door" data-go="poems"><span class="tab">Section B · 30 marks</span>
      <span class="door-art" aria-hidden="true">${DOOR_TIE}</span>
      <h2>Love and Relationships</h2>
      <p>Fifteen poems, 1816 to 2007. One is printed on the paper; you bring the second from memory.</p>
      <div class="prog" aria-label="${studied} of 15 studied">${POEMS.map(p=>`<i class="${U.studied[p.id]?"on":""}${p.text?" full":""}" title="${esc(p.title)}${U.studied[p.id]?" · studied":""}">${p.n}</i>`).join("")}</div>
      <span class="mono">15 full poem pages · ${studied} studied</span>
    </button>
    <button type="button" class="door un" data-go="unseen"><span class="tab">Section C · 24 + 8 marks</span>
      <span class="door-art" aria-hidden="true">${BLACKOUT}</span>
      <h2>Unseen</h2>
      <p>Two poems you have never read: argue about the first, then compare the poets’ methods across both.</p>
      <div class="prog">${UNSEEN_SETS.map((s,i)=>`<i class="${visible(UN(s.a))?"full":""}" title="${esc([s.a,s.b].map(UN).filter(Boolean).map(u=>u.title).join(" and "))}">${i+1}</i>`).join("")}</div>
      <span class="mono">${UNSEEN_SETS.length} paired sets · ${UNSEEN.length} unseen poems</span>
    </button>
  </div>
  <div class="strip sbstrip"><p class="k">Working towards a 4? Go step by step.</p>
    <div class="steps6">${SB_PAGES.map(P=>`<span${sbDone(P.id)===3?' class="done"':""}><b>${P.n}</b>${P.t}</span>`).join("")}</div>
    <button type="button" class="btn pri" data-go="steps">${IC.stairs} Step by step</button></div>
  <div class="strip"><p class="k">Meeting a poem for the first time? Read it downwards.</p>
    <div class="steps6">${METHOD.map(m=>`<span><b>${m.n}</b>${esc(m.t)}</span>`).join("")}</div>
    <button type="button" class="btn pri" data-go="method">The Method</button></div>
  ${S.year==="11"?`<section class="home-sec"><div class="queue"><span class="big tabular">${due}</span><div><p class="h3">${due===1?"line":"lines"} due for review</p><p class="muted">${ny?`${ny} in <em>what I don’t know yet</em>. `:""}Games add lines to your queue; each comes back just before you would forget it. Switch on <em>Recall</em> in the bar to hide key words anywhere on the site.</p></div><div class="row"><button type="button" class="btn pri" data-act="startGame" data-g="queue">Review now</button><button type="button" class="btn" data-go="method">Timed Method</button><button type="button" class="btn" data-go="mock">Mock</button></div></div></section>`:
  `<section class="home-sec"><p class="lede">Year 10 starts with the Method at <em>Learn</em> speed, then meets the poems one at a time: read each one cold first, then explode it.</p></section>`}
  <section class="home-sec whynote"><span class="hand" aria-hidden="true">☞</span><div><p class="kick">Why ‘Commonplace’?</p><p>A <i>locus communis</i>, a common place, was a heading under which a reader gathered lines worth reusing. Erasmus told schoolboys to keep such a book; John Locke published his method for indexing one in 1706. This one is indexed under five heads, Intimacy, Distance, Power, Family and Memory, and it fills with whatever you keep.</p></div></section>
  <section class="home-sec"><div class="row"><p class="muted" style="flex:1 1 280px">Teaching? Classroom puts a Do Now, an explosion board, the turn line or a timer on the board, sized for the back row.</p><button type="button" class="btn" data-go="classroom">Open Classroom</button></div></section>`;
};

/* ---------- anthology: poems ---------- */
function cardHTML(p){
  const P=p.pair?POEM(p.pair[0]):null;
  return `<article class="card${U.studied[p.id]?" done":""}" style="--hc:var(--th-${(p.heads[0]||"p").toLowerCase()})">
   ${U.studied[p.id]?`<span class="gstar" title="Studied">${STAR}</span>`:""}
   <div class="ct"><span class="pn">P${p.n}</span><span class="row" style="gap:3px">${hds(p.heads)}</span></div>
   <div class="c-t"><h3><button type="button" data-go="poem.${p.id}">${esc(p.title)}${p.sub?`<small>${esc(p.sub)}</small>`:""}</button></h3>${emb(p.id,"c-emb")}</div>
   <p class="by">${esc(p.poet)}${alYear(p.pub)?" · "+alYear(p.pub):""}</p>
   <p class="idea">${cover(esc(p.idea),"The idea: tap to reveal")}</p>
   <details class="c-more"><summary>Key lines${P?" and a partner":""}</summary>
   <dl data-d="2"><dt>Voice</dt><dd>${esc(p.voice)}</dd><dt>Shape</dt><dd>${esc(p.shape)}</dd><dt>Context</dt><dd>${esc(p.context)}</dd></dl>
   <ul class="anch c-anch">${p.anchors.map((a,i)=>{const u=unitFor(p.id,parseInt(a[1]));const k=u?u.k:"";return `<li${i>2?' data-d="2"':""}><span class="aq">“${gapText(a[0],k)}”</span><span title="Line ${esc(a[1])}">${esc(a[1])}</span><button type="button" class="exa" data-act="explode" data-p="${p.id}"${u?` data-u="${u.id}"`:` data-a="${i}"`} aria-label="Explode “${esc(a[0])}”" title="Explode">${IC.burst}</button></li>`}).join("")}</ul>
   ${P?`<p class="pairl">Pairs well with <button type="button" data-go="poem.${P.id}">${esc(P.title)}</button><span data-d="2">: ${esc(p.pair[1])}</span></p>`:""}
   ${p.dont?`<p class="dont" data-d="2">✗ ${esc(p.dont)}</p>`:""}
   <p class="str" data-d="3"><b>Stretch</b>${esc(p.stretch)}</p>
   </details>
   <button type="button" class="btn sm c-open" data-go="poem.${p.id}" aria-label="Open ‘${esc(p.title)}’">Open the poem${U.studied[p.id]?" · studied ✓":""}</button>
  </article>`;
}
function specimens(){
  return `<div class="spec">${POEMS.map(p=>`<button type="button" class="sp-t${U.studied[p.id]?" done":""}" data-go="poem.${p.id}" style="--hc:var(--th-${p.heads[0].toLowerCase()})">${U.studied[p.id]?`<span class="gstar">${STAR}</span>`:""}${plate(p.id,{cls:"one"})}<span class="sp-l"><b>${esc(p.title)}</b><i>${esc(p.poet.split(" ").pop())} · ${p.pub}</i><span class="row" style="gap:3px;justify-content:center">${hds(p.heads)}</span></span></button>`).join("")}</div>
   <p class="note" style="margin-top:10px">One picture for each poem, in anthology order. Say what is happening in it before you open the poem. A gold star marks a poem you have studied.</p>`;
}
/* index of first lines, as at the back of an old anthology: alphabetical, under letters. The poem and poet can be covered, so
   it doubles as a quick test: whose first line is this? */
function firstLines(){
  const L=POEMS.filter(p=>p.text&&p.text.stanzas.length).map(p=>({p,l:p.text.stanzas[0][0].replace(/[,–\s:;-]+$/,"")})).sort((a,b)=>a.l.toLowerCase()<b.l.toLowerCase()?-1:1);
  const cov=!!V.flCov,open=V.flOpen||{};let at="";
  return `<div class="row"><button type="button" class="tog" data-act="flCover" aria-pressed="${cov}">Cover the titles</button><span class="note">${cov?"Whose first line is it? Say it, then tap to check.":"The old way to find a poem when you remember how it starts."}</span></div>
   <ol class="fl-ix">${L.map(({p,l})=>{const c=l[0].toUpperCase(),nw=c!==at;at=c;const hid=cov&&!open[p.id];
    return `<li${nw?` data-c="${c}"`:""}><button type="button" ${hid?`data-act="flOpen" data-p="${p.id}"`:`data-go="poem.${p.id}"`}><span class="fl-l">${esc(l)}</span><span class="fl-dots" aria-hidden="true"></span><span class="fl-t${hid?" hid":""}">${hid?"<span>Who wrote this?</span>":`${esc(p.title)}, <i>${esc(p.poet.split(" ").slice(-1)[0])}</i>`}</span><span class="fl-n mono">P${p.n}</span></button></li>`}).join("")}</ol>`;
}
ACT.flCover=()=>{V.flCov=!V.flCov;V.flOpen={};rerender()};
ACT.flOpen=b=>{(V.flOpen=V.flOpen||{})[b.dataset.p]=true;rerender()};
VIEWS.poems=()=>{
  const grp=S.pg,vw=S.pv;
  let body="";
  if(vw==="map")body=constellation();
  else if(vw==="spec")body=specimens();
  else if(vw==="first")body=firstLines();
  else if(grp==="head")body=HEADS.map(h=>{const strong=POEMS.filter(p=>p.mx[h.k]===2),part=POEMS.filter(p=>p.mx[h.k]===1);return `<div class="gh"><span class="hd on" data-k="${h.k}">${h.k}</span><h3>${h.name} <i style="font-weight:400">${h.sub}</i></h3><span class="mono muted">${h.latin} · ${strong.length} strong · ${part.length} partial</span></div><div class="cards">${strong.map(cardHTML).join("")}</div>${part.length?`<p class="mono muted" style="margin:12px 0 6px">Usable, partial</p><div class="cards" data-d="2">${part.map(cardHTML).join("")}</div>`:""}`}).join("");
  else if(grp==="era")body=ERAS.map(e=>`<div class="gh"><h3>${e.k}</h3><span class="mono muted">${esc(e.name)}${e.note?" · "+esc(e.note):""}</span></div><div class="cards">${e.ids.map(id=>cardHTML(POEM(id))).join("")}</div>`).join("");
  else body=`<div class="cards">${POEMS.map(cardHTML).join("")}</div>`;
  return `<header class="head"><p class="kick">Section B · Love and Relationships</p><h2 class="h2">Fifteen poems</h2><p class="lede">${esc(BIG_QUESTION)}</p></header>
   <div class="filters"><div class="frow"><span class="lab">Show as</span><span class="seg" role="group" aria-label="Show as">${segBtns("setPV",vw,[["cards","Cards"],["spec","Pictures"],["map","Constellation"],["first","First lines"]])}</span>
   ${vw==="cards"?`<span class="lab lab-2">Group by</span><span class="seg" role="group" aria-label="Group by">${segBtns("setPG",grp,[["order","Anthology order"],["head","Theme"],["era","Era"]])}</span>`:""}<button type="button" class="btn sm frow-go" data-go="timeline">Open the timeline</button></div>
   <p class="note"${vw==="first"?" hidden":""}>Each card has the poem’s main idea; its key lines are folded underneath. ${IC.burst} explodes a line, with model notes.</p><p class="note thkey"${vw==="first"?" hidden":""}><span>The tags show its strongest themes:</span>${HEADS.map(h=>`<span>${hds([h.k])} ${h.name.toLowerCase()}</span>`).join("")}</p></div>
   <div style="margin-top:14px">${body}</div>`;
};

/* ---------- anthology: poem page ---------- */
VIEWS.poem=(a)=>{
  const id=POEM(a)?a:(POEM(S.lastPoem)?S.lastPoem:"wwtp");const p=POEM(id);S.lastPoem=id;save();
  const i=POEMS.indexOf(p),prev=POEMS[i-1],next=POEMS[i+1];
  const nav=`<span class="row" style="gap:4px">${prev?`<button type="button" class="btn sm" data-go="poem.${prev.id}" title="${esc(prev.title)}">← P${prev.n}</button>`:""}${next?`<button type="button" class="btn sm" data-go="poem.${next.id}" title="${esc(next.title)}">P${next.n} →</button>`:""}</span>`;
  if(V.cold[id]&&visible(p))return coldPage(p,nav);
  const head=`<header class="ph"><span class="num">${p.n}</span><div><h2>${esc(p.title)}${p.sub?`<small>${esc(p.sub)}</small>`:""}</h2>
    <p class="meta"><span>${esc(p.poet)} · ${esc(p.life)} · published ${p.pub}</span><span class="row" style="gap:3px">${hds(p.heads)}</span>${p.text?rightsBadge(p):""}</p></div>
    <span class="ph-emb">${emb(p.id)}</span>
    <div class="acts">${p.text?`<button type="button" class="tog" data-go="slow.${id}">Read it slowly</button>`:""}${p.text&&U.studied[id]?`<button type="button" class="tog" data-act="cold" data-p="${id}">Cold read</button>`:""}<button type="button" class="tog" data-act="markStudied" data-p="${id}" aria-pressed="${!!U.studied[id]}">${U.studied[id]?"Studied ✓":"Mark as studied"}</button>${nav}</div></header>`;
  if(!p.page)return head+cardPage(p);
  const ban=(!U.studied[id]&&visible(p))?`<div class="coldban"><p><b>First time here?</b> Read it cold: no title, no poet, no notes. <span>Every anthology poem gets to be an unseen once.</span></p><button type="button" class="btn pri" data-act="cold" data-p="${id}">Read it cold</button><button type="button" class="btn sm" data-act="markStudied" data-p="${id}">Skip</button></div>`:"";
  return head+ban+`${sideBar(id)}<div class="pg lf-pg" data-side="${V.side[id]||"poem"}"><div class="pcol">${poemCard(p)}</div><div class="panels">${fullPanels(p)}</div></div>`;
};
function fullPanels(p){
  const P=p.page,id=p.id,T=p.text;
  const partner=P.pairs[0]?POEM(P.pairs[0].id):null;
  /* one key line is open at a time; the rest are a list to pick from */
  const momOn=V.mom[id]===undefined?(P.moments[0]||{}).id:V.mom[id];
  const mom=m=>{const on=momOn===m.id,plain=(m.methods||[]).slice(0,2).join(" · ");return `<div class="mom${on?" on":""}"${m.must?"":' data-d="2"'} data-m="${m.id}"><div class="mom-h" data-act="momOpen"><blockquote>${gapQ(m.q,m.k)}</blockquote>
    <button type="button" class="mom-t" data-act="momOpen" aria-expanded="${on}" aria-label="${esc("Line "+m.l+": "+m.q.replace(/ \/ /g," "))}"><span class="mom-l">${m.ln.length>1?"ll.":"l."} ${esc(m.l)}</span><i aria-hidden="true"></i></button></div>
    <div class="mom-b"${on?"":" hidden"}>${m.methods.length?`<p class="mom-m">${esc(m.methods.join(", "))}${m.must&&S.show>1?" <span>· must know</span>":""}</p>`:""}
    ${m.ann&&m.ann!==plain?`<p class="m-ann">${esc(m.ann)}</p>`:""}
    <div class="row"><button type="button" class="btn pri sm" data-act="explode" data-p="${id}" data-m="${m.id}"><span class="ast" aria-hidden="true">✳</span> Explode</button><button type="button" class="btn sm" data-act="showLines" data-p="${id}" data-ln="${m.ln.join(",")}">Show on the poem</button>${keepBtn(id,m.q,m.l)}</div>${rvHTML(m.rv)}</div></div>`};
  MCQ["chk."+id]=P.check.map((c,i)=>Object.assign({id:"chk."+id+"."+i,order:shuffle(c.o.map((_,j)=>j))},c));
  const models=P.write.models;const W=p.whole||{};
  const nMust=P.moments.filter(m=>m.must).length;
  const why=[["4",1],["56",2],["7",3],["89",3]].filter(([k])=>P.form.why[k]);
  return `
  <section class="panel">${panelHead("whole","The whole poem first",1)}
    ${plateFig(p)}
    <p class="note" style="margin-bottom:8px">Before any quotation: what happens, who speaks, how it feels, and the big idea. <span class="aotag">AO1</span></p>
    <dl class="facts wholefacts"><dt>What happens</dt><dd>${cover(esc(W.happens||""),"Say it, then tap to check")}</dd><dt>Voice</dt><dd>${esc(W.voice||"")}</dd><dt>Tone</dt><dd>${esc(W.tone||"")}</dd><dt>Big idea</dt><dd><b>${cover(esc(W.idea||""),"The big idea: tap to reveal")}</b></dd></dl>
    ${voiceSVG(id)}
    ${W.frame?`<p style="margin-top:10px"><span class="frame">Say it yourself: ${esc(W.frame)}</span></p>${ta("notes."+id+".whole",W.frame,2,"The big idea in your own words")}`:""}</section>
  <section class="panel">${panelHead("turn","The turn",1)}
    ${toneSVG(p)}
    <div class="tones">${P.turn.stanzas.map((s,i)=>`<div><b>${i+1}. ${esc(s.tone)}</b>${s.note?cover(esc(s.note),"Tap to reveal"):`<span class="muted">${esc(s.time)}</span>`}</div>`).join("")}</div>
    ${turnSVG(p)?`<div style="margin-top:14px">${turnSVG(p)}</div>`:""}
    <ul style="margin:6px 0 0;padding-left:1.1rem;font-size:.95rem">${P.turn.turns.map(t=>`<li><b>Line ${t.line}</b>: ${esc(t.label)}</li>`).join("")}</ul>
    ${T.tense?`<div class="row" style="margin-top:10px"><button type="button" class="btn sm" data-act="ptOn" data-p="${id}" data-k="tense">Mark the time on the poem</button></div>`:""}</section>
  <section class="panel">${panelHead("moments","Key moments",1)}
    <p class="note" style="margin-bottom:8px">${nMust} must-know quotation${nMust===1?"":"s"}${P.moments.length>nMust?`; ${S.show>1?"all "+P.moments.length+" are here":"switch Show to Useful for all "+P.moments.length}`:""}. Tap one to open it. <span class="ast" aria-hidden="true">✳</span> explodes a line; <span aria-hidden="true">☞</span> keeps it. Help fades from Guided to Alone.</p>
    <div class="mlist">${P.moments.map(mom).join("")}</div></section>
  <section class="panel">${panelHead("aos","Language, structure, form and context",1)}${aoPanels(p)}</section>
  <section class="panel" data-d="2">${panelHead("form","Form and structure",2)}
    <dl class="facts">${P.form.facts.map(f=>`<dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd>`).join("")}</dl>
    <div class="silbox"><p class="kick">The shape on the page</p>${silSVG(p)}</div>
    ${why.length?`<div class="why"><span class="mono" style="color:var(--navy)">Why this form?</span>${why.map(([k,d],i)=>`<p${d>1?` data-d="${d}"`:""}${i?' style="margin-top:6px"':""}>${d===2?'<span class="lvl">Useful</span> ':d>2?'<span class="lvl">Stretch</span> ':""}${esc(P.form.why[k])}</p>`).join("")}</div>`:""}
    ${T.rhyme||PATTERNS[id]||T.stress?`<div class="row" style="margin-top:10px">${T.rhyme?`<button type="button" class="btn sm" data-act="ptOn" data-p="${id}" data-k="rhyme">Show rhyme letters</button>`:""}${PATTERNS[id]?`<button type="button" class="btn sm" data-act="ptOn" data-p="${id}" data-k="pat">Trace a pattern</button>`:""}${T.stress?`<button type="button" class="btn sm" data-act="ptOn" data-p="${id}" data-k="stress" data-d="3">Show stresses</button>`:""}</div>`:""}${BEATS.some(x=>x.p===id)?`<p style="margin-top:10px"><button type="button" class="btn sm" data-go="play.beat.${id}">Tap the beat of a few lines</button> <button type="button" class="btn sm" data-go="play.stage.${id}">Who is speaking to whom?</button></p>`:`<p style="margin-top:10px"><button type="button" class="btn sm" data-go="play.stage.${id}">Who is speaking to whom?</button></p>`}</section>
  <section class="panel">${panelHead("context","Context (AO3)",1)}
    <div class="ctx">
      ${P.context.portrait&&typeof BYRON!=="undefined"?`<figure class="portrait" style="margin:0"><img alt="Portrait of Lord Byron in profile, chin resting on his hand, wearing a red cloak" src="data:image/jpeg;base64,${BYRON}" width="120" height="120"><figcaption>${esc(P.context.portrait.cap)}</figcaption></figure>`:""}
      ${P.context.must.map(c=>`<div class="it"><h4>${esc(c.t)}</h4><p>${esc(c.x)}</p></div>`).join("")}
      ${P.context.useful.map(c=>`<div class="it" data-d="2"><h4>${esc(c.t)}</h4><p>${esc(c.x)}</p></div>`).join("")}
      ${P.context.stretch.map(c=>`<div class="it" data-d="3"><h4>${esc(c.t)} ${lvlChip(3)}</h4><p>${esc(c.x)}</p></div>`).join("")}
      ${typeof DYK!=="undefined"&&DYK[id]?`<aside class="dyk" aria-label="Did you know?"><p class="kick">Did you know?</p><p>${esc(DYK[id])}</p></aside>`:""}
      ${P.context.onoff?`<div class="box" data-d="2"><p class="kick">Context on, context off</p><p style="margin:6px 0">Write about <em>${esc(P.context.onoff.q)}</em> using methods only (AO2). Then add one sentence of context that changes the reading.</p>
        ${ta("notes."+id+".ao2","AO2 only: what do the words and their arrangement do?",2,"AO2 sentence")}${ta("notes."+id+".ao3","One sentence of context that changes the reading",2,"AO3 sentence")}
        <details class="more" style="margin-top:8px"><summary>Compare with a model</summary><p><b>AO2:</b> ${esc(P.context.onoff.ao2)}</p><div class="vs" style="margin-top:8px"><div class="no"><b>✗ Bolted on</b>${esc(P.context.onoff.bolted)}</div><div class="yes"><b>✓ Changes the reading</b>${esc(P.context.onoff.changes)}</div></div><p class="note" style="margin-top:6px">Section C is the same: it has no marks for context.</p></details></div>`:""}
    </div></section>
  ${P.readings?`<section class="panel" data-d="3">${panelHead("readings","Readings in debate",3)}
    <p class="situ" style="font-size:1.1rem;margin-bottom:10px">${esc(P.readings.question)}</p>
    <div class="debate">${["a","b"].map(k=>{const r=P.readings[k];return `<div><p class="mono" style="color:var(--navy)">Reading ${k.toUpperCase()}</p><h4>${esc(r.t)}</h4><p>${esc(r.x)}</p><ul>${r.ev.map(e=>`<li>${esc(e)}</li>`).join("")}</ul></div>`}).join("")}</div>
    ${ta("notes."+id+".debate","Which reading has more evidence? Argue with one of them.",3,"Your judgement")}${id==="wwtp"?sbModel("mdl-read",READ_M,"Compare with a model judgement"):""}</section>`:""}
  <section class="panel">${panelHead("pairs","Pairs",1)}
    ${partner?pairVenn(id,partner.id):""}
    <div class="pairs3">${P.pairs.filter(x=>POEM(x.id)).map(x=>{const B=POEM(x.id);return `<div class="pr"><p class="mono" style="color:var(--navy)">${esc(x.rank)} · P${B.n}</p><h4>${esc(B.title)} <span class="muted" style="font-size:.8em">${esc(B.poet)}</span></h4>
      <p><b>Similar:</b> ${esc(x.sim)}</p><p><b>Different:</b> ${esc(x.diff)}</p>${x.frame?`<p class="frame">${esc(x.frame)}</p>`:""}${ta("notes."+id+".pair"+x.id,"Complete the comparison sentence",2,"Comparison sentence")}
      ${id==="wwtp"&&SB_CMP[x.id]?sbModel("mdl-pr-"+x.id,SB_CMP[x.id],"Compare with a model sentence"):""}
      <div class="row"><button type="button" class="btn sm" data-go="poem.${B.id}">Open P${B.n}</button><button type="button" class="btn sm" data-act="drill" data-a="${id}" data-b="${B.id}">Run as a 28.2 drill</button></div></div>`}).join("")}</div>
    <p style="margin-top:10px"><button type="button" class="btn sm" data-go="face.${p.id}">See two poems on facing pages</button> <button type="button" class="btn sm" data-go="pairs">More partners in Pairs</button></p>${imgOf(p.id)}</section>
  ${(p.facts||[]).length||p.secret?`<section class="panel">${panelHead("facts","Did you know?",1)}${factsHTML(p)}</section>`:""}
  <section class="panel">${panelHead("check","Check yourself",1)}${mcqHTML(MCQ["chk."+id],"chk."+id)}<p class="note" style="margin-top:8px">Answers feed your review queue in Games.</p></section>
  <section class="panel">${panelHead("write","Write",1)}
    ${P.write.q?`<div class="qbox" style="margin-top:0"><span class="mono">Section B practice · 30 marks · ${EXAM.B.mins} minutes</span>${esc(P.write.q)}</div><p class="note" style="margin-top:6px">${esc(P.write.note)}</p>`:""}
    <div class="row" style="margin:12px 0"><button type="button" class="btn pri" data-act="planFrom" data-p="${id}">Plan it in Write</button><button type="button" class="btn" data-go="reply.${id}">Write back to the speaker</button>${models.length>1?`<button type="button" class="tog" data-act="allModels" data-p="${id}" aria-pressed="${!!V.showAllModels[id]}">Show every model</button>`:""}</div>
    <div class="models">${models.map(m=>modelHTML(m,V.showAllModels[id],id)).join("")}</div>
    ${P.write.fix?`<p class="why" style="margin-top:10px"><span class="mono" style="color:var(--navy)">What lifts it</span> ${esc(P.write.fix)}</p>`:""}
    ${models.length&&POEM(P.write.partner)?`<p class="note" style="margin-top:8px">Models compare with ‘${esc(POEM(P.write.partner).title)}’. Grades are a guide to the quality of one paragraph, not a mark for a whole answer.</p>`:""}</section>${nextStepHTML(p)}`;
}
function cardPage(p){
  const ranks=rankPartners(p.id,"").slice(0,3);
  return `<div class="pg"><div class="pcol">${poemCard(p)}<div class="box inbrief" style="margin-top:14px"><span class="ib-emb">${emb(p.id)}</span><p class="kick">In brief</p><p style="margin-top:6px">${cover(esc(p.brief),"In brief: tap to reveal")}</p></div></div>
   <div class="panels">
    <section class="panel"><div class="ph3"><h3>The idea</h3>${lvlChip(1)}</div><p class="situ">${cover(esc(p.idea),"The idea: say it, then tap to check")}</p>
      <dl class="facts" style="margin-top:12px"><dt>Voice</dt><dd>${esc(p.voice)}</dd><dt>Shape</dt><dd>${esc(p.shape)}</dd></dl></section>
    <section class="panel"><div class="ph3"><h3>Three anchors</h3>${lvlChip(1)}</div><div class="mlist">${p.anchors.map((a,i)=>{const X=(ANCH_X[p.id]||[])[i]||{};return `<div class="mom"><blockquote>“${gapText(a[0],X.k)}”</blockquote><div class="mt"><span class="mono muted">Line ${esc(a[1])}</span></div>${X.ann?`<p class="m-ann">${esc(X.ann)}</p>`:""}<div class="row"><button type="button" class="btn pri sm" data-act="explode" data-p="${p.id}" data-a="${i}">${IC.burst} Explode</button>${keepBtn(p.id,a[0],a[1])}</div></div>`}).join("")}</div>
      <p class="note" style="margin-top:8px">If the words won’t come: quote one exact fragment, name one image without quoting, state the opening → ending movement, connect it to another poem.</p></section>
    <section class="panel"><div class="ph3"><h3>Context (AO3)</h3>${lvlChip(1)}</div><p>${esc(p.context)}</p>${p.dont?`<p class="dont box" style="margin-top:10px">✗ ${esc(p.dont)}</p>`:""}</section>
    <section class="panel"><div class="ph3"><h3>Pairs</h3>${lvlChip(1)}</div>${ranks[0]?pairVenn(p.id,ranks[0].p.id):""}<div class="pairs3">${ranks.map(r=>`<div class="pr"><p class="mono" style="color:var(--navy)">P${r.p.n}${r.sp?" · strong pair":r.rt?" · less obvious route":""}</p><h4>${esc(r.p.title)}</h4>${r.sp||r.rt?`<p><b>Shared:</b> ${esc((r.sp||r.rt).idea)} · <b>Difference:</b> ${esc((r.sp||r.rt).diff)}</p>`:`<p>${esc(r.why.join("; ")||"shares a theme")}</p>`}<div class="row"><button type="button" class="btn sm" data-go="poem.${r.p.id}">Open P${r.p.n}</button></div></div>`).join("")}</div></section>
    <section class="panel" data-d="3"><div class="ph3"><h3>Stretch</h3>${lvlChip(3)}</div><p class="situ">${esc(p.stretch)}</p>${ta("notes."+p.id+".stretch","Your answer",3,"Stretch answer")}${STRETCH_M[p.id]?sbModel("mdl-st-"+p.id,STRETCH_M[p.id],"Compare with a model answer"):""}</section>
    <section class="panel"><div class="empty"><b>Full page to come</b>When the text of ‘${esc(p.title)}’ is added, this page gains the poem itself, the situation and the turn, key moments to explode line by line, readings in debate and levelled models.</div></section>
   </div></div>`;
}
function coldPage(p,nav){
  const id=p.id;const un=(U.meth[id]&&U.meth[id].u)||1;
  return `<header class="ph"><span class="num">?</span><div><h2>Cold read</h2><p class="meta"><span>Title, poet and notes hidden. Run the Method, steps 1 to 5.</span></p></div><span></span><div class="acts"><button type="button" class="btn pri" data-act="reveal" data-p="${id}">Reveal title and notes</button>${nav}</div></header>
   ${sideBar("cold","The Method")}<div class="pg lf-two" data-side="${V.side.cold||"poem"}"><div class="pcol">${poemCard(p,{cold:true,unlock:un})}</div><div class="panels">${methodSteps(id,{limit:5,cold:true})}</div></div>`;
}

/* ---------- the Method ---------- */
function methodSteps(pid,o){
  o=o||{};const lim=o.limit||6;const m=U.meth[pid]||(U.meth[pid]={});const un=Math.max(1,m.u||1);const p=ANY(pid);const L=allLines(p);
  const models=POEM(pid)?POEM(pid).page.method:(UN(pid)&&UN(pid).first?UN(pid).first.map(x=>x.ans):METH_M[pid]);const hideT=ROUTE.v==="cold"&&V.hideTitle||(ROUTE.v==="poem"&&V.cold[pid]);
  const lineSel=(path,lab)=>`<label class="row" style="gap:6px"><span class="lab">${lab}</span><select class="inp" id="${fid(path)}" data-ch="lineSel" data-path="${path}"><option value="">line…</option>${L.map((t,i)=>`<option value="${i+1}"${String(getPath(path))===String(i+1)?" selected":""}>${i+1}: ${esc(t.length>34?t.slice(0,34)+"…":t)}</option>`).join("")}</select></label>`;
  return `<div class="msteps">`+METHOD.slice(0,lim).map(s=>{
    const locked=s.n>un;const path=`meth.${pid}.s${s.n}`;
    let extra="";
    if(s.n===3)extra=lineSel(`meth.${pid}.turn`,"The turn is at");
    if(s.n===5&&PATTERNS[pid])extra=`<div class="m5"><p class="note">Trace a pattern on the poem, then look at its shape:</p><div class="row">${PATTERNS[pid].map(x=>`<button type="button" class="chip pchip" data-act="patOn" data-p="${pid}" data-v="${x.k}" aria-pressed="${!!(ptState(pid).pat&&(V.pat[pid]||PATTERNS[pid][0].k)===x.k)}" style="--pc:var(--${x.c})"><i aria-hidden="true"></i>${esc(x.name)}</button>`).join("")}</div>${silSVG(p)}</div>`;
    if(s.n===6)extra=`<div class="row">${[["open","Opening"],["turnq","Turn"],["end","Ending"]].map(([k,l])=>{const v=getPath(`meth.${pid}.${k}`);return `<span class="row" style="gap:4px">${lineSel(`meth.${pid}.${k}`,l)}${v?`<button type="button" class="btn sm pri" data-act="explode" data-p="${pid}" data-l="${v}">${IC.burst} Explode</button>`:""}</span>`}).join("")}</div>`;
    const md=models&&models[s.n-1]&&!(s.n===1&&hideT)?sbModel(`mdl-m-${pid}-${s.n}`,models[s.n-1],"Compare with a worked example"):"";
    return `<div class="ms${locked?" locked":""}" id="ms-${s.n}"><span class="n">${s.n}</span><div><p class="s">${s.s}</p><h3>${esc(s.t)}</h3>
      <div class="body mbody"><p>${esc(s.q)}</p><p class="ask">${esc(s.ask)}</p>
      <p class="frame">${esc(s.frame)}</p><p class="stretch" data-d="3">Stretch: ${esc(s.stretch)}</p>${extra}${ta(path,s.frame,2,s.t)}${md}
      ${s.n===un&&s.n<lim?`<div><button type="button" class="btn sm pri" data-act="mNext" data-p="${pid}">Next step</button></div>`:""}</div></div></div>`}).join("")+`</div>`+
    (un>=lim?`<div class="row" style="margin-top:12px">${o.cold?`<button type="button" class="btn pri" data-act="reveal" data-p="${pid}">Reveal title and notes</button>`:""}<button type="button" class="btn sm" data-act="mReset" data-p="${pid}">Start again</button></div>`:"");
}
ACT.patOn=b=>{const id=b.dataset.p,st=ptState(id);const same=st.pat&&(V.pat[id]||PATTERNS[id][0].k)===b.dataset.v;st.pat=!same;V.pat[id]=b.dataset.v;rerender()};
VIEWS.method=()=>{
  const sp=V.m==="timed"&&!timedOn()?"learn":V.m;
  const pocket=`<div class="pocket" aria-label="Pocket card: the six steps">${METHOD.map(m=>`<div><b>${m.n}</b><span>${esc(m.t)}</span><i>${esc(m.ask)}</i></div>`).join("")}</div>`;
  let body="";
  if(sp==="learn"){
    const p=POEM(V.mLearn)||POEM(S.lastPoem)||POEM("wwtp"),pid=p.id,mOn=V.mStep===undefined?1:V.mStep;
    body=`<div class="frow" style="margin:6px 0 14px"><label class="lab" for="m-learn">Worked on</label><select class="inp" id="m-learn" data-ch="mLearn">${POEMS.map(x=>`<option value="${x.id}"${x.id===pid?" selected":""}>${esc(x.title)} · ${esc(x.poet)}</option>`).join("")}</select></div>${sideBar("method","The steps","notes")}<div class="pg lf-two" data-side="${V.side.method||"notes"}"><div class="pcol">${poemCard(p)}</div><div class="panels"><div class="msteps msl">${METHOD.map((s,i)=>`<div class="ms${mOn===s.n?" on":""}" id="ms-${s.n}"><span class="n">${s.n}</span><div><h3><button type="button" data-act="mStep" data-v="${s.n}" aria-expanded="${mOn===s.n}">${esc(s.t)}</button></h3><p class="s">${s.s}</p><div class="msl-b"${mOn===s.n?"":" hidden"}><p>${esc(s.q)}</p><p class="ask">${esc(s.ask)}</p><p class="frame">${esc(s.frame)}</p>
      <details class="wk-more" open><summary>See step ${s.n} worked on real poems</summary><div class="wk"><b>Worked on ‘${esc(p.title)}’ (anthology)</b>${esc(p.page.method[i]||"")}</div>${s.unseen?`<div class="wk wk2"><b>The same step on an unseen poem</b>${esc(s.unseen)}</div>`:""}${s.anth&&pid!=="fol"?`<div class="wk wk3" data-d="2"><b>And on ‘Follower’</b>${esc(s.anth)}</div>`:""}</details><p class="stretch" data-d="3">Stretch: ${esc(s.stretch)}</p>
      ${s.n===5?`<div class="m5">${silSVG(p)}</div>`:""}
      ${s.n===6?`<div class="row"><button type="button" class="btn sm pri" data-act="explode" data-p="${pid}" data-l="1">${IC.burst} Explode the opening</button>${p.turn&&p.turn.l?`<button type="button" class="btn sm pri" data-act="explode" data-p="${pid}" data-l="${p.turn.l}">${IC.burst} Explode the turn</button>`:""}<button type="button" class="btn sm pri" data-act="explode" data-p="${pid}" data-l="${allLines(p).length}">${IC.burst} Explode the ending</button></div>`:""}</div></div></div>`).join("")}</div>
      <div class="box" style="margin-top:16px"><p class="kick">Then write</p><p style="margin-top:6px">Turn step 4 into a thesis and steps 5–6 into paragraphs: <span class="frame">The poem seems to suggest … . At first … ; later, … . By the end, … .</span></p><div class="row" style="margin-top:8px"><button type="button" class="btn sm" data-go="u271">Write a 28.1 answer</button><button type="button" class="btn sm" data-go="write">Plan a Section B answer</button></div></div></div></div>`;
  }else{
    const pid=V.mPoem;const p=ANY(pid)||POEM("wwtp");
    body=`<div class="frow" style="margin:6px 0 14px"><span class="lab">Poem</span><select class="inp" id="m-poem" data-ch="mPoem">${methPoems().map(x=>`<option value="${x.id}"${x.id===p.id?" selected":""}>${esc(x.title)}${UN(x.id)?" (unseen sample)":""}</option>`).join("")}</select>
      ${sp==="timed"?clockHTML("mplan",EXAM.C.split[0][1],"Steps 1–6: planning time for 28.1 (advice)"):""}</div>
      ${sideBar("method2","The steps")}<div class="pg lf-two" data-side="${V.side.method2||"poem"}"><div class="pcol">${poemCard(p,{cold:!!UN(p.id),unlock:(U.meth[p.id]&&U.meth[p.id].u)||1})}</div><div class="panels">${methodSteps(p.id)}
      ${sp==="timed"?`<div class="box" style="margin-top:16px"><p class="kick">Then write · 28.1</p>${clockHTML("mwrite",EXAM.C.split[1][1],"Writing time for 28.1 (advice)")}${ta("meth."+p.id+".write","Your answer",8,"28.1 answer")}</div>`:""}</div></div>`;
  }
  return `<header class="head"><p class="kick">For any poem met for the first time</p><h2 class="h2">The Method</h2><p class="lede">Six steps that take you from the surface of a poem down to its methods. Go slowly with the anthology poems; go faster with an unseen one. At step 6, exploding a line does the close work.</p></header>
   <p class="rule">${esc(METHOD_RULE)}</p>
   ${depthSVG()}
   <div class="filters"><div class="frow"><span class="lab">Speed</span><span class="seg" role="group" aria-label="Speed">${segBtns("mSpeed",sp,[["learn","Learn"],["practise","Practise"]].concat(timedOn()?[["timed","Timed"]]:[]))}</span>
   <span class="note">${{learn:"Each step explained, then worked on the poem you choose.",practise:"Any poem; steps open one at a time, each with a worked example to compare.",timed:"Steps 1–6 in 7 minutes, then write for 26."}[sp]}</span></div></div>
   <div style="margin-top:16px">${body}</div>
   <section class="home-sec"><p class="kick">Pocket card</p>${pocket}<p class="note">The same six steps are the exam reminder: jot the numbers at the top of your answer booklet. Classroom shows this card full-screen.</p></section>`;
};

/* ---------- quotes ---------- */
function quoteBank(){
  const nq=t=>String(t||"").toLowerCase().replace(/[‘’“”"'.,;:!?…\/–-]/g," ").replace(/\s+/g," ").trim();
  /* a core line is one of the poem's anchors (3–5 a poem): ☆ on the card, as Hereafter's ★ and Tidings' ❦ */
  return POEMS.flatMap(p=>{const M=p.page.moments,T=M.map(m=>nq(m.q)),core=new Set();
    /* each anchor marks one line: the same words if the bank has them, else the shortest line that holds them, else the first it sits inside */
    (p.anchors||[]).forEach(an=>{const a=nq(an[0]);if(!a)return;let i=T.indexOf(a);if(i<0){const h=T.map((t,k)=>[t,k]).filter(([t])=>t.includes(a)).sort((x,y)=>x[0].length-y[0].length)[0];i=h?h[1]:T.findIndex(t=>t&&a.includes(t))}if(i>=0)core.add(i)});
    return M.map((m,i)=>({p:p.id,q:m.q,l:m.l,heads:m.heads,methods:m.methods,must:m.must,m:m.id,k:m.k,rv:m.rv,core:core.has(i)}))});
}
VIEWS.quotes=()=>{
  const f=V.qf;const all=quoteBank();
  /* the commonest methods as pills (and the one chosen); search finds the rest */
  const mc={};all.forEach(x=>x.methods.forEach(m=>{mc[m]=(mc[m]||0)+1}));const methods=Object.keys(mc).filter(m=>mc[m]>=4||m===f.m).sort();
  const list=all.filter(x=>(!f.p||x.p===f.p)&&(!f.h||x.heads.includes(f.h))&&(!f.m||x.methods.includes(f.m))&&(!f.s||(x.q+" "+POEM(x.p).title+" "+x.methods.join(" ")).toLowerCase().includes(f.s.toLowerCase()))&&(!f.kept||isKept(x.p,x.q))&&(!f.core||x.core));
  return `<header class="head"><p class="kick">The quotation bank</p><h2 class="h2">Quotes</h2><p class="lede">Each poem has three to five anchors, marked ☆: learn those first, then add more. A short, exact reference beats a long, misremembered one. Every quotation explodes, with model notes.</p></header>
   <div class="filters">
    <div class="frow"><label class="lab" for="q-s">Search</label><input class="inp" style="max-width:340px" id="q-s" data-in="qs" value="${esc(f.s||"")}" placeholder="a word, a poem or a method"></div>
    <details class="qfil"${matchMedia("(max-width:700px)").matches&&!(f.p||f.h||f.m||V.qfil)?"":" open"}><summary>Filter by poem, theme or method</summary>
    ${qPills("Poem","qp",f.p,[["","All fifteen"]].concat(POEMS.map(p=>[p.id,p.title])))}
    ${qPills("Theme","qh",f.h,[["","Any theme"]].concat(HEADS.map(h=>[h.k,h.name])))}
    ${qPills("Method","qm",f.m,[["","Any method"]].concat(methods.map(m=>[m,m])))}</details>
    <div class="frow qpills"><span class="lab">Show</span><span class="qp-o"><button type="button" class="chip" data-act="qcore" aria-pressed="${!!f.core}" title="The anchor lines: the ones that answer the most questions">☆ Core lines only</button><button type="button" class="chip" data-act="qkept" aria-pressed="${!!f.kept}">Kept only</button>${f.p||f.h||f.m||f.s||f.kept||f.core?`<button type="button" class="link" data-act="qclear">Clear filters</button>`:""}</span></div>
   </div>
   <p class="mono muted" style="margin-top:14px" id="q-count">${list.length} quotation${list.length===1?"":"s"}${S.recall?" · Recall is on: tap a gap to check":""}</p>
   ${(()=>{const card=(x,inF)=>{const P=POEM(x.p);return `<div class="qc${isKept(x.p,x.q)?" kept":""}${inF===true?" inf":""}" style="--hc:var(--th-${x.heads[0].toLowerCase()})">${inF===true?"":`<span class="qc-emb">${emb(x.p)}</span>`}<blockquote><span>${gapText(x.q,x.k)}</span></blockquote><p class="src">${x.core?`<span class="qc-core" title="Core line: one of the poem’s anchors">☆<span class="sr"> Core line</span></span>`:""}${inF===true?"Line":`‘${esc(P.title)}’, line`} ${esc(x.l)}</p><p class="qc-m">${hds(x.heads)}<span>${esc(x.methods.join(", "))}</span></p>
     <div class="row"><button type="button" class="btn sm pri" data-act="explode" data-p="${x.p}"${x.m?` data-m="${x.m}"`:` data-a="${x.a}"`}>${IC.burst} Explode</button><button type="button" class="btn sm" data-go="poem.${x.p}" title="Open the poem">Read it</button>${keepBtn(x.p,x.q,x.l)}<button type="button" class="btn sm" data-act="copy" data-t="${esc("“"+x.q.replace(/ \/ /g," / ")+"” (‘"+P.title+"’, line "+x.l+")")}">Copy</button></div>${rvHTML(x.rv)}</div>`};
     if(!list.length)return `<div class="empty"><b>No matches</b>Try another word, or clear the filters.</div>`;
     const filtered=f.p||f.h||f.m||f.s||f.kept||f.core;
     if(filtered)return `<div class="qcards">${list.map(card).join("")}</div>`;
     /* no filter: one fold per poem, so the bank is fifteen lines long until you open one */
     return `<div class="qfolds">${POEMS.map(P=>{const L=list.filter(x=>x.p===P.id);if(!L.length)return "";
       return `<details class="qfold"${(V.qOpen||S.lastPoem)===P.id?" open":""} data-p="${P.id}"><summary><span class="qf-emb">${emb(P.id)}</span><span class="qf-t"><b>${esc(P.title)}</b><span>${esc(P.poet)} · ${L.length} quotation${L.length===1?"":"s"}</span></span></summary><div class="qcards">${L.map(x=>card(x,true)).join("")}</div></details>`}).join("")}</div>`})()}`;
};

/* ---------- unseen: read cold ---------- */
VIEWS.cold=(a)=>{
  if(a&&ANY(a))V.coldPick=a;
  const lv=x=>["Accessible","Moderate","Challenging"].indexOf(x.level),opts=UNSEEN.filter(visible).sort((x,y)=>lv(x)-lv(y)).concat(POEMS);
  const p=ANY(V.coldPick)&&visible(ANY(V.coldPick))?ANY(V.coldPick):opts[0];
  const sp=V.coldSpeed==="timed"&&timedOn()?"timed":"practise";
  const titleShown=!V.hideTitle;const un=(U.meth[p.id]&&U.meth[p.id].u)||1;
  return `<header class="head"><p class="kick">Section C · first meeting</p><h2 class="h2">Read cold</h2><p class="lede">Run the Method on a poem you haven’t studied. There is no context panel here, because Section C has no marks for context. Patterns open at step 5, notes at step 6.</p></header>
   <div class="filters"><div class="frow"><span class="lab">Poem</span><select class="inp" id="cold-p" data-ch="coldP">${opts.map((x,i)=>`<option value="${x.id}"${x.id===p.id?" selected":""}>${V.hideTitle?"Poem "+(i+1)+(UN(x.id)?" · "+esc(x.level.toLowerCase()):" · anthology"):esc(x.title)+(UN(x.id)?" · "+esc(x.level.toLowerCase()):"")}</option>`).join("")}</select>
     <button type="button" class="tog" data-act="hideTitle" aria-pressed="${V.hideTitle}">Hide the title</button>
     ${timedOn()?`<span class="lab">Speed</span><span class="seg" role="group" aria-label="Speed">${segBtns("coldSpeed",sp,[["practise","Practise"],["timed","Timed"]])}</span>`:""}</div>
     ${sp==="timed"?clockHTML("cold",EXAM.C.split[0][1],"Steps 1–6 in 7 minutes of planning (advice)"):""}</div>
   ${sideBar("rc","The Method")}<div class="pg lf-two" data-side="${V.side.rc||"poem"}" style="margin-top:16px"><div class="pcol">${titleShown?`<p class="h3" style="margin-bottom:8px">${esc(p.title)} <span class="muted" style="font-size:.7em">${esc(p.poet)}</span></p>`:`<p class="mono muted" style="margin-bottom:18px">Title hidden</p>`}${poemCard(p,{cold:true,unlock:un})}
     ${UN(p.id)&&Object.keys(p.glossary||{}).length?`<details class="more" style="margin-top:10px"><summary>Glossary (as the exam paper would give)</summary><p>${Object.entries(p.glossary).map(([w,g])=>`<b>${esc(w)}</b>: ${esc(g[0])}`).join(" · ")}</p></details>`:""}</div>
   <div class="panels">${methodSteps(p.id)}
     ${UN(p.id)?`<div class="box" style="margin-top:16px" data-d="2"><p class="kick">After the Method</p><p style="margin-top:6px">${cover(esc(p.situation),"Check your situation: tap to reveal")}</p>${voiceSVG(p.id)}<p class="note" style="margin-top:6px">Turn: line ${p.turn.line}, ${esc(p.turn.label)}.</p><div class="row" style="margin-top:8px">${p.q271?`<button type="button" class="btn sm pri" data-act="u271Pick" data-u="${p.id}">Write 28.1</button>`:""}<button type="button" class="btn sm" data-act="setPick" data-s="${p.set}">28.2 with its pair</button>${p.kin.map(k=>`<button type="button" class="btn sm" data-act="kinPlan" data-u="${p.id}" data-k="${k}">Compare with its kin: ${esc(POEM(k).title)}</button>`).join("")}</div></div>`:""}</div></div>`;
};

/* ---------- anthology: poems ---------- */
function constellation(){
  const cx=400,cy=330,r=232;const pos={};
  POEMS.forEach((p,i)=>{const a=(-90+i*24)*Math.PI/180;pos[p.id]={x:cx+r*Math.cos(a),y:cy+r*Math.sin(a),a}});
  const edge=(e,c)=>`<line class="${c}" x1="${pos[e.a].x}" y1="${pos[e.a].y}" x2="${pos[e.b].x}" y2="${pos[e.b].y}"><title>${esc(POEM(e.a).title)} ↔ ${esc(POEM(e.b).title)}: ${esc(e.idea)} (${esc(e.diff)})</title></line>`;
  return `<div class="const"><svg viewBox="0 0 800 660" role="img" aria-label="Constellation of the fifteen poems. Solid lines join the six strong pairs; dashed lines show less obvious routes.">
   ${ROUTES.map(e=>edge(e,"e2")).join("")}${STRONG_PAIRS.map(e=>edge(e,"e1")).join("")}
   ${POEMS.map(p=>{const o=pos[p.id];const lx=cx+(r+30)*Math.cos(o.a),ly=cy+(r+30)*Math.sin(o.a);const anc=Math.abs(lx-cx)<20?"middle":(lx>cx?"start":"end");
     return `<g class="nd${p.text?" full":""}" role="link" tabindex="0" data-go="poem.${p.id}" aria-label="P${p.n} ${esc(p.title)}"><circle cx="${o.x}" cy="${o.y}" r="15"/><text class="nn" x="${o.x}" y="${o.y+3.5}" text-anchor="middle">${p.n}</text><text x="${lx}" y="${ly+5}" text-anchor="${anc}">${esc(p.title)}</text></g>`}).join("")}
  </svg></div>
  <div class="legend"><span><svg viewBox="0 0 30 10"><line x1="0" y1="5" x2="30" y2="5" stroke="currentColor" stroke-width="2.5"/></svg>Strong pair</span><span><svg viewBox="0 0 30 10"><line x1="0" y1="5" x2="30" y2="5" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/></svg>Less obvious route</span></div>
  `;
}
ACT.setPV=b=>{S.pv=b.dataset.v;save();rerender()};
ACT.setPG=b=>{S.pg=b.dataset.v;save();rerender()};

/* ---------- anthology: poem page ---------- */
ACT.cold=b=>{const id=b.dataset.p;V.cold[id]=!V.cold[id];render(false)};
function panelHead(id,title,d){return `<div class="ph3" id="pn-${id}"><h3>${title}</h3>${lvlChip(d)}</div>`}
const MODEL_D={A:1,B:2,C:3};
function modelHTML(m,all,pid){
  const ann=m.k==="A"&&S.show===1;
  const id="mdl-"+(pid?pid+"-":"")+m.k;const d=all?0:(MODEL_D[m.k]||1);
  return `<div class="model${ann?" ann":""}"${d>1?` data-d="${d}"`:""}><div class="mh"><b>Model ${m.k}</b><span class="chip">${esc(m.level)} · ${esc(m.word)}</span><span class="chip">${esc(m.shape)}</span><button type="button" class="btn sm" data-act="annot">${ann?"Hide labels":"Show labels"}</button><button type="button" class="btn sm" data-act="hear" data-k="text" data-t="${id}">${IC.hear} Hear</button></div>
   <div id="${id}">${m.parts.map(pt=>`<div class="blk">${pt.h?`<h5>${esc(pt.h)}</h5>`:""}<p>${pt.s.map(s=>`<span class="sn">${esc(s[0])}<span class="tag">${esc(s[1])}</span></span>`).join(" ")}</p></div>`).join("")}</div></div>`;
}
ACT.annot=b=>{const m=b.closest(".model");m.classList.toggle("ann");b.textContent=m.classList.contains("ann")?"Hide labels":"Show labels"};
ACT.allModels=b=>{const k=b.dataset.p;V.showAllModels[k]=!V.showAllModels[k];rerender()};
ACT.jump=b=>{if(leafGo(b.dataset.k))return;const el=document.getElementById("pn-"+b.dataset.k);if(!el)return;const d=el.closest("details");if(d)d.open=true;el.scrollIntoView({behavior:S.calm?"auto":"smooth"})};
ACT.ptOn=b=>{const st=ptState(b.dataset.p);st[b.dataset.k]=!st[b.dataset.k];rerender();const pc=$("#poem-"+b.dataset.p);if(pc&&window.innerWidth<1020)pc.scrollIntoView({behavior:S.calm?"auto":"smooth"})};
ACT.planFrom=b=>{const P=POEM(b.dataset.p);if(!P){go("write");return}planFor(b.dataset.p);if(!U.plan.partner)U.plan.partner=(P.page&&P.page.write&&P.page.write.partner)||"";save();go("write")};
ACT.drill=b=>{V.u272set="drill";V.drillA=b.dataset.a||"wwtp";V.drill=b.dataset.b;go("u272")};

/* cold read */
ACT.reveal=b=>{const id=b.dataset.p;V.cold[id]=false;U.studied[id]=true;save();render(false)};

/* ---------- the Method ---------- */
CH.lineSel=t=>{setPath(t.dataset.path,t.value);rerender()};
ACT.mNext=b=>{const m=U.meth[b.dataset.p]||(U.meth[b.dataset.p]={});m.u=(m.u||1)+1;save();rerender()};
ACT.mReset=b=>{U.meth[b.dataset.p]={u:1};save();rerender()};
const methPoems=()=>[...POEMS,...UNSEEN.filter(visible)];
/* Learn: one step open at a time; the numbers in the drawing open them too */
ACT.mStep=b=>{const n=+b.dataset.v;V.mStep=V.mStep===n||(V.mStep===undefined&&n===1&&b.closest(".ms"))?0:n;if(!b.closest(".ms")){V.mStep=n;V.side.method="notes"}rerender();const m=$("#ms-"+n);if(m&&V.mStep){const r=m.getBoundingClientRect();if(r.top<80||r.top>innerHeight*.6)m.scrollIntoView({block:"start",behavior:S.calm?"auto":"smooth"})}};
ACT.mSpeed=b=>{V.m=b.dataset.v;rerender()};
CH.mPoem=t=>{V.mPoem=t.value;rerender()};

/* ---------- pairs ---------- */
VIEWS.pairs=()=>{
  const a=V.pairNamed,h=V.pairHead;const A=POEM(a);
  const ranks=rankPartners(a,h).slice(0,5);
  return `<header class="head"><p class="kick">Section B · choose the comparator</p><h2 class="h2">Pairs</h2><p class="lede">Pick the named poem and the question’s focus. The ranking is a shortlist, not an answer: the exact question decides.</p></header>
   <div class="filters"><div class="frow"><span class="lab">Named poem</span><select class="inp" id="pair-named" data-ch="pairNamed">${POEMS.map(p=>`<option value="${p.id}"${p.id===a?" selected":""}>P${p.n} ${esc(p.title)}</option>`).join("")}</select></div>
    <div class="frow"><span class="lab">Focus</span><span class="seg" role="group" aria-label="Focus">${segBtns("pairHead",h,[["","Any"]].concat(HEADS.map(x=>[x.k,x.name])))}</span></div></div>
   <section class="home-sec pair-top" style="margin-top:22px">${ranks[0]?`<div><p class="kick">The strongest match</p>${pairVenn(a,ranks[0].p.id)}</div>`:""}
      <div class="box"><p class="kick">Is it a strong pair? Four tests</p><div class="checks" style="margin-top:8px">${ROUTE_TEST.map((t,i)=>`<label><input type="checkbox" id="rt-${i}"> ${esc(t)}</label>`).join("")}</div><p style="margin-top:8px"><b>One “no”? Choose another poem.</b></p>
        <p class="note" style="margin-top:8px">✗ Weak reasons: ${REJECT.join(" · ")}.</p></div></section>
   <p class="kick" style="margin-top:26px">The shortlist</p>
   <div class="rank rank2">${ranks.map((r,i)=>{const info=r.sp||r.rt;return `<div class="rk"><span class="r">${i+1}</span><div><h4>${esc(r.p.title)}</h4><p class="muted" style="font-size:.95rem">${esc(r.p.poet)} ${hds(r.p.heads)}</p>
      ${info?`<p style="margin-top:6px"><b>Shared idea:</b> ${esc(info.idea)}<br><b>Productive difference:</b> ${esc(info.diff)}</p>`:`<div class="side" style="margin-top:6px"><div><span class="mono">${esc(A.title)}</span>${esc(A.idea)}</div><div><span class="mono">${esc(r.p.title)}</span>${esc(r.p.idea)}</div></div>`}
      <p class="note" style="margin-top:4px">Why: ${esc(r.why.join("; ")||"shares a theme")}${r.meth.length?" · compare by method: "+esc(r.meth.join(", ")):""}</p></div>
      <div class="row rk-go"><button type="button" class="btn sm" data-go="face.${a}.${r.p.id}">Side by side</button><button type="button" class="btn sm" data-act="planPair" data-a="${a}" data-b="${r.p.id}">Plan</button></div></div>`}).join("")}
      <div class="rk-try"><p class="kick">Try it · June 2024</p><p style="margin-top:6px">The question named ‘Neutral Tones’ and asked about powerful feelings about love. Three poems to test: ‘When We Two Parted’ (grief, not a bitter lesson), ‘Winter Swans’ (repair, not decay) and ‘Porphyria’s Lover’ (passion turned into possession).</p><button type="button" class="btn sm" style="margin-top:8px" data-act="try2024">Load it</button></div></div>
      <div class="box" data-d="2" style="margin-top:20px"><p class="kick">Compare by method</p><p class="note">When theme recall stalls.</p><table class="t" style="margin-top:6px"><tbody>${BY_METHOD.map(r=>`<tr><th scope="row">${esc(r.m)}</th><td>${r.items.map(([id,n])=>`<b>${esc(POEM(id).title)}</b>: ${esc(n)}`).join("<br>")}</td></tr>`).join("")}</tbody></table></div>${oddPairHTML()}`;
};
/* unlikely pairs (src/content/odd-pairs.js): one at a time, at Stretch */
function oddPairHTML(){const i=(V.oddP||0)%ODD_PAIRS.length,X=ODD_PAIRS[i],k=X.a+"_"+X.b,col=(id,q)=>`<div>${emb(id)}<h4>${esc(POEM(id).title)}</h4><p>‘${esc(q)}’</p></div>`;
  return `<section class="home-sec odp" data-d="3" id="odp"><h3 class="ghub-h">Pairs nobody expects</h3><p class="ghub-d">In the exam, a safer partner is usually wiser. These are for practice in finding an argument where there doesn’t seem to be one.</p>
   <div class="odp-b"><div class="odp-p">${col(X.a,X.qa)}${col(X.b,X.qb)}</div><div class="odp-w"><h4 class="h3" tabindex="-1">${esc(X.ask)}</h4>${ta("notes.oddp."+k,"Two sentences, with both poems in each",4,"Your argument")}
    ${V.oddA===k?`<p><b>One way to argue it.</b> ${esc(X.arg)}</p>`:""}<div class="row">${V.oddA===k?"":`<button type="button" class="btn" data-act="oddShow" data-k="${k}">Show one way to argue it</button>`}<button type="button" class="btn" data-act="oddNext">Another pair</button><button type="button" class="btn" data-go="face.${X.a}.${X.b}">Side by side</button></div></div></div></section>`}
ACT.oddNext=()=>{V.oddP=(V.oddP||0)+1;rerender();const h=$("#odp .odp-w h4");h&&h.focus({preventScroll:true})};
ACT.oddShow=b=>{V.oddA=b.dataset.k;rerender()};
CH.pairNamed=t=>{V.pairNamed=t.value;rerender()};
ACT.pairHead=b=>{V.pairHead=b.dataset.v;rerender()};
ACT.try2024=()=>{V.pairNamed="nt";V.pairHead="I";rerender()};
ACT.planPair=b=>{planFor(b.dataset.a,b.dataset.b);go("write")};

/* ---------- themes ---------- */
VIEWS.themes=()=>{
  const h=HEAD(V.themeHead)||HEADS[0];
  const strong=POEMS.filter(p=>p.mx[h.k]===2),part=POEMS.filter(p=>p.mx[h.k]===1);
  const pairs=STRONG_PAIRS.concat(ROUTES).filter(e=>POEM(e.a).mx[h.k]>0&&POEM(e.b).mx[h.k]>0);
  const cell=v=>v===2?'<span class="dotf" title="strong route"></span><span class="sr">strong</span>':v===1?'<span class="doto" title="usable, partial"></span><span class="sr">partial</span>':"";
  return `<header class="head"><p class="kick">Five heads, as a commonplace book was indexed</p><h2 class="h2">Themes</h2><p class="lede">${esc(BIG_QUESTION)}</p></header>
   <p class="im-of" style="border:0;padding:0;margin:14px 0 0"><button type="button" class="btn" data-go="images">The index of images</button></p>
   <div class="thumbs" role="group" aria-label="Choose a theme">${HEADS.map(x=>`<button type="button" class="thumb" data-act="themeHead" data-v="${x.k}" aria-pressed="${x.k===h.k}"><b>${x.k} · ${x.name}</b><i>${x.sub} · ${x.latin}</i></button>`).join("")}</div>
   <div class="grid2" style="margin-top:18px;align-items:start">
     <div><p class="kick">The strongest poems for this theme</p><div class="mlist" style="margin-top:6px">${strong.map(p=>`<div class="mom th-p">${emb(p.id)}<p><button type="button" data-go="poem.${p.id}" class="h3" style="font-size:1.3rem">${esc(p.title)}</button></p><p class="muted">${esc(p.idea)}</p></div>`).join("")}</div>
       ${part.length?`<p class="kick" style="margin-top:14px" data-d="2">Usable for part of an answer</p><p data-d="2">${part.map(p=>`<button type="button" class="chip" data-go="poem.${p.id}">P${p.n} ${esc(p.title)}</button>`).join(" ")}</p>`:""}</div>
     <div style="display:grid;gap:14px"><div class="box"><p class="kick">Pairs inside this theme</p>${pairs.length?`<ul class="th-pairs">${pairs.map(e=>`<li><b>${esc(POEM(e.a).title)} ↔ ${esc(POEM(e.b).title)}</b><span>${esc(e.idea)}: <i>${esc(e.diff)}</i></span></li>`).join("")}</ul>`:`<p class="note">No named pairs sit wholly inside this theme; use the matrix.</p>`}</div>
       <div class="box" data-d="3"><p class="kick">Stretch questions</p><ul style="margin:8px 0 0;padding-left:1.1rem">${CLUSTER_STRETCH.map(q=>`<li>${esc(q)}</li>`).join("")}</ul></div></div>
   </div>
   <section class="home-sec"><p class="kick">Every poem against every theme</p><div class="scrollx"><table class="t mx"><thead><tr><th>P</th><th>Poem · poet</th>${HEADS.map(x=>`<th title="${x.name}"><span class="mx-n">${x.name}</span><span class="mx-k" aria-hidden="true">${x.k}</span></th>`).join("")}</tr></thead><tbody>${POEMS.map(p=>`<tr><td class="mono">P${p.n}</td><td><button type="button" data-go="poem.${p.id}">${esc(p.title)}</button> <span class="muted">· ${esc(p.poet.split(" ").pop())}</span></td>${HEADS.map(x=>`<td>${cell(p.mx[x.k])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
   <p class="note">● strong choice · ○ usable for part of an answer · blank: don’t force it</p></section>`;
};
ACT.themeHead=b=>{V.themeHead=b.dataset.v;rerender()};

/* ---------- quotes ---------- */
let qsT=0;IN.qs=t=>{V.qf.s=t.value;clearTimeout(qsT);qsT=setTimeout(()=>{rerender();const i=$("#q-s");if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)};
/* one-tap filters, Hereafter's way: a row of pills for poem, theme and method */
const qPills=(lab,act,cur,opts)=>`<div class="frow qpills" role="group" aria-label="${esc(lab)}"><span class="lab">${esc(lab)}</span><span class="qp-o">${opts.map(([k,l])=>`<button type="button" class="chip" data-act="${act}" data-v="${esc(k)}" aria-pressed="${(cur||"")===k}">${esc(l)}</button>`).join("")}</span></div>`;
ACT.qp=b=>{V.qf.p=b.dataset.v;rerender()};ACT.qm=b=>{V.qf.m=b.dataset.v;rerender()};
ACT.qcore=()=>{V.qf.core=!V.qf.core;rerender()};ACT.qclear=()=>{V.qf={p:"",h:"",m:"",s:"",kept:false,core:false};rerender()};
ACT.qh=b=>{V.qf.h=b.dataset.v;rerender()};ACT.qkept=()=>{V.qf.kept=!V.qf.kept;rerender()};

/* ---------- now use it: one sentence after every game, so recall turns into writing (from Hereafter) ---------- */
const USE_IT={which:"Pick one quotation you named. Write: ‘In [poem], the poet presents … through ‘…’, which suggests …’",
 finish:"Write the two lines you finished as one quotation, then say what the second line adds to the first.",
 gap:"Take the word you had to find. Write one sentence on why the poet chose that word and not a plainer one.",
 first:"Say the stanza aloud from memory. Then write one sentence on how it feels and which word does the most work.",
 order:"Name the turn: which stanza changes the feeling, and what changes? Start ‘At first …, but by …’",
 queue:"Choose the line you found hardest. Write it out, then one sentence on what it shows."};
function useItHTML(type){const t=USE_IT[type]||USE_IT.which;return `<div class="useit"><p class="useit-h">Now use it</p><p class="frame">${esc(t)}</p>${ta("notes.use."+type,"One sentence",2,"Now use it")}<p class="note">Optional. No marks: one sentence is enough.</p></div>`}

/* ---------- recall ---------- */
const GAMES=[
 ["which","Which poem?","All fifteen: name the poem from a quotation."],
 ["finish","Finish the line","Choose the next line of the poem you’re on."],
 ["gap","Fill the gap","Type the missing word in a key moment."],
 ["first","First letters","A stanza as first letters: say it, then check."],
 ["order","Stanza order","Put a poem’s stanzas back in order."],
 ["queue","Review today","Questions that are due, from every game."]
];
/* the hub on the sister sites' layout (Set C part 2, 12 Dec 2026): three named groups, each game with one line saying what it trains, Review today first */
/* every game, once: [heading, what it is for, [{k: a recall game} or {go, s: its spot picture}]]. Review today and today's puzzle stand above them; things to make are in the Scrapbook */
const GHUB=()=>[["Learn the lines","So that the second poem is in your head on the day.",[{go:"play.heart",s:"heart",t:"By heart",d:"One line loses its words a few at a time, until you can write it."}].concat(["which","finish","gap","first","order"].map(k=>{const g=GAMES.find(x=>x[0]===k);return {k,t:g[1],d:g[2]}}).concat({go:"play.ransom",t:"Ransom note",d:"A cut-out quotation: whose is it?"}))],
 ["Read closely","What one word does, and where a poem changes.",[{go:"play.word",s:"word1",t:"The poet’s word",d:"Three words fit the line. Which did the poet choose?"},{go:"play.margins",s:"margins",t:"Arguments in the margins",d:"Two readers disagree about every poem. Whose side are you on?"},{go:"play.shades",t:"Four shades",d:"Four words for one feeling, from pale to dark."},{go:"play.turn",s:"turn9",t:"Where does it turn?",d:"Find the line where the poem changes its mind."},{go:"play.ends",t:"First and last",d:"An opening line. Which ending belongs to it?"},{go:"play.beat",s:"beat",t:"Tap the beat",d:"Tap where your voice leans, listen, then ask why the rhythm changes."}]],
 ["Know the poems","Who speaks in each one, and which belong together.",[{go:"play.stage",s:"stage",t:"Who is speaking to whom?",d:"Put the other person on the stage, or off it."},{go:"play.match",t:"Emblem match",d:"Six crayon drawings, six titles."},{go:"play.odd",t:"Odd one out",d:"Four lines, and one is from another poem."},{go:"play.thread",t:"The red thread",d:"Pin the pairs, and spot the two poems that do not belong."},{go:"play.mm",t:"Matchmaker",d:"Find a partner, then say what they share."},{go:"play.weave",t:"Weave a comparison",d:"Six claims make a piece of cloth."}]],
 ["Judge the writing","Mark it, mend it, argue with it.",[{go:"play.upgrade",t:"Spot the upgrade",d:"Two sentences, one point. Which does more, and why?"},{go:"play.grade",t:"Guess the grade",d:"A model paragraph. Is it a 4, a 6 or an 8?"},{go:"quotes.weigh",t:"Weigh the evidence",d:"A claim that is too simple: which line argues back?"},{go:"quotes.clinic",t:"Interpretation clinic",d:"Rewrite a sentence that says too much."},{go:"drills",s:"signpost",t:"Practise for Section B",d:"Plans, partners and first sentences."}]]];
function newGame(type){
  let list=[];const must=S.show===1;
  if(type==="which")list=shuffle(Object.values(ITEMS).filter(i=>i.type==="which"&&(!must||i.must))).slice(0,8);
  const gp=POEM(V.gp)?V.gp:S.lastPoem;const GP=POEM(gp)||POEMS[0];
  if(type==="finish"){const ok=must?new Set(GP.page.moments.filter(m=>m.must).flatMap(m=>m.ln)):null;list=shuffle(Object.values(ITEMS).filter(i=>i.type==="finish"&&i.p===GP.id&&(!ok||!ok.size||ok.has(i.n)||ok.has(i.n+1)))).slice(0,8)}
  if(type==="gap")list=shuffle(Object.values(ITEMS).filter(i=>i.type==="gap"&&(!must||i.must))).slice(0,6);
  if(type==="first")list=GP.text.stanzas.map((s,i)=>ITEMS["fls."+GP.id+"."+i]).slice(0,6);
  if(type==="order")list=[{id:"order."+GP.id,type:"order",p:GP.id}];
  if(type==="queue")list=shuffle(dueItems()).slice(0,12);
  if(type==="shaky"){const L=(shakyBy().find(x=>x.p.id===V.shP)||{L:[]}).L.slice(0,8);
    /* "Which poem?" gives itself away if every answer is the same, so lines from other poems are mixed in */
    list=shuffle(L.concat(L.some(i=>i.type==="which")?shuffle(Object.values(ITEMS).filter(i=>i.type==="which"&&i.ans!==V.shP&&(!must||i.must))).slice(0,Math.max(3,L.length)):[]))}
  V.game={type,list,base:list.length,again:[],i:0,res:[],done:false,opts:null,order:[],ans:null};
}
/* the lines still being missed, gathered under their poems, worst first */
const SHAKY_WHAT={which:["naming the poem","When a line comes back, say which word gives its poem away."],finish:["what comes next","Read the pair of lines aloud three times, then come back to them."],gap:["the key word","Say why the poet chose that word. A reason makes it stick."],mcq:["what a line means","Open the poem and read it slowly before you try again."],first:["whole stanzas","Learn two lines at a time, from the end of the stanza backwards."]};
function shakyBy(){const M={};notYet().forEach(it=>{const id=it.type==="which"?it.ans:it.p,p=POEM(id);if(p)(M[id]=M[id]||{p,L:[]}).L.push(it)});
  return Object.values(M).map(x=>{const c={};x.L.forEach(i=>c[i.type]=(c[i.type]||0)+1);x.k=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];return x}).sort((a,b)=>b.L.length-a.L.length)}
ACT.shaky=b=>{V.shP=b.dataset.p;newGame("shaky");rerender();window.scrollTo(0,0)};
/* these three are played on one poem at a time, so they say which */
const G_POEM=["finish","first","order"];
CH.gamePoem=t=>{V.gp=t.value;newGame(V.game.type);rerender()};
ACT.gameEnd=()=>{V.game=null;rerender();window.scrollTo(0,0)};
ACT.startGame=b=>{newGame(b.dataset.g);if(ROUTE.v!=="recall")go("recall");else{window.scrollTo(0,0);rerender();}};
function qOptions(it){
  if(it.type==="which"){const others=shuffle(POEMS.filter(p=>p.id!==it.ans)).slice(0,3).map(p=>p.id);return shuffle([it.ans,...others]).map(id=>({v:id,t:POEM(id).title}))}
  if(it.type==="finish"){const L=allLines(POEM(it.p));const others=shuffle(L.filter(l=>l!==it.ans&&l!==it.q)).slice(0,3);return shuffle([it.ans,...others]).map(t=>({v:t,t}))}
  if(it.type==="mcq"){return shuffle(it.o.map((t,j)=>({v:String(j),t})))}
  return null;
}
function gameHTML(){
  const g=V.game;if(!g)return"";
  if(!g.list.length)return `<div class="qz"><p class="ask">Nothing is due right now.</p><p class="muted">Play any game and the lines you meet join your queue. Each comes back after 1, 3, 7 and 14 days while you keep getting it right.</p></div>`;
  const dots=`<div class="dots">${g.list.map((x,i)=>`<i class="${i<g.res.length?(g.res[i]?"ok":"no"):(i===g.i?"cur":"")}"></i>`).join("")}</div>`;
  if(g.done){const n=g.res.slice(0,g.base).filter(Boolean).length;return `<div class="qz">${dots}<p class="ask">${n} of ${g.base} first time</p><p class="muted">${n===g.base?"Every one. They will come back in a few days, to check that they have stuck.":"The ones you missed will be waiting in Review today."}</p><div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="startGame" data-g="${g.type}">Play again</button><button type="button" class="btn" data-act="startGame" data-g="queue">Review today</button></div>${useItHTML(g.type)}</div>`}
  const it=g.list[g.i];const answered=g.ans!==null;
  if(!g.opts)g.opts=qOptions(it);
  let inner="";
  if(it.type==="which"){inner=`<p class="mono">Which poem?</p><p class="qq">“${esc(it.q)}”</p><p class="note">Line ${esc(it.l)}</p>`+optsHTML(g,it.ans)+(answered&&dMeans(POEM(it.ans),it.q,it.l)?`<p class="fb">${esc(dMeans(POEM(it.ans),it.q,it.l))}</p>`:"")}
  else if(it.type==="finish"){inner=`<p class="mono">Finish the line · ‘${esc(POEM(it.p).title)}’, line ${it.n}</p><p class="qq">${esc(it.q)}</p><p class="ask" style="font-size:1.1rem">What comes next?</p>`+optsHTML(g,it.ans)}
  else if(it.type==="mcq"){inner=`<p class="mono">Check yourself</p><p class="ask">${esc(it.q)}</p>`+optsHTML(g,String(it.a))+(answered?`<p class="fb">${esc(it.why)}</p>`:"")}
  else if(it.type==="gap"){const blank=it.q.replace(new RegExp("\\b"+it.word+"\\b"),"§");const [pre,post]=blank.split("§");
    inner=`<p class="mono">Fill the gap · line ${esc(it.l)}</p><p class="qq">${esc(pre)}<input class="gapin" id="gap-in" aria-label="Missing word" autocomplete="off" ${answered?"disabled":""} value="${esc(g.typed||"")}">${esc(post)}</p>
      ${answered?`<p class="fb">${g.res[g.i]?"Yes":"The word is"}: <b>${esc(it.word)}</b></p>`:`<div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="gapCheck">Check</button><button type="button" class="btn sm" data-act="gapHint">First letter</button></div>`}`}
  else if(it.type==="first"){const st=POEM(it.p).text.stanzas[it.s];
    inner=`<p class="mono">First letters · stanza ${it.s+1}</p><div class="fl">${st.map(l=>esc(l.replace(/([A-Za-z])[a-z’'\-]*/g,"$1"))).join("<br>")}</div>
      ${g.reveal?`<div class="poem" style="margin-top:12px">${st.map(l=>`<div>${esc(l)}</div>`).join("")}</div>`+(answered?"":`<div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="selfMark" data-ok="1">I knew it</button><button type="button" class="btn" data-act="selfMark" data-ok="0">Not yet</button></div>`):`<div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="flReveal">Say it, then reveal</button></div>`}`}
  else if(it.type==="order"){const OS=POEM(it.p).text.stanzas;if(!g.shuf)g.shuf=shuffle(OS.map((_,i)=>i));
    inner=`<p class="mono">Stanza order</p><p class="ask">Tap the opening lines in the order the stanzas come.</p><div class="order">${g.shuf.map(s=>{const k=g.order.indexOf(s);return `<button type="button" class="${k>=0?"on":""}" data-act="orderPick" data-s="${s}" ${answered?"disabled":""}><span class="o">${k>=0?k+1:""}</span>${esc(OS[s][0])} …</button>`}).join("")}</div>${answered?`<p class="fb">${g.res[g.i]?"Right order.":"The order runs: "+OS.map(s=>"‘"+s[0]+"’").join(" → ")}</p>`:""}`}
  return `<div class="qz">${dots}<div style="margin-top:12px">${inner}</div>${answered?`<div class="row" style="margin-top:14px"><button type="button" class="btn pri" data-act="gNext">${g.i===g.list.length-1?"Finish":"Next"}</button></div>`:""}</div>`;
}
function optsHTML(g,right){const answered=g.ans!==null;return `<div class="opts" style="margin-top:10px">${g.opts.map(o=>`<button type="button" class="opt${answered&&o.v===right?" right":""}${answered&&o.v===g.ans&&o.v!==right?" wrong":""}" data-act="gPick" data-v="${esc(o.v)}" ${answered?"disabled":""}>${esc(o.t)}</button>`).join("")}</div>${answered?"":`<p class="note opt-k">On a keyboard, press 1 to ${g.opts.length} to choose and Enter to go on.</p>`}`}
/* a line you miss comes back once at the end of the round; the score is for first tries */
function gAnswer(ok){const g=V.game;const it=g.list[g.i];g.res[g.i]=ok;if(!ok&&g.base>1&&!g.again.includes(it.id)){g.again.push(it.id);g.list.push(it)}mark(it.id,ok);rerender()}
ACT.gPick=b=>{const g=V.game;const it=g.list[g.i];g.ans=b.dataset.v;const right=it.type==="mcq"?String(it.a):it.ans;gAnswer(g.ans===right)};
ACT.gapCheck=()=>{const g=V.game;const it=g.list[g.i];const v=($("#gap-in").value||"").trim().toLowerCase().replace(/[^a-z’']/g,"");g.typed=$("#gap-in").value;g.ans=v;gAnswer(v===it.word.toLowerCase())};
ACT.gapHint=()=>{const it=V.game.list[V.game.i];const i=$("#gap-in");i.placeholder=it.word[0]+"…";i.focus()};
ACT.flReveal=()=>{V.game.reveal=true;rerender()};
ACT.selfMark=b=>{V.game.ans=b.dataset.ok;gAnswer(b.dataset.ok==="1")};
ACT.orderPick=b=>{const g=V.game;const s=+b.dataset.s;const k=g.order.indexOf(s);if(k>=0)g.order.splice(k,1);else g.order.push(s);if(g.order.length===g.shuf.length){g.ans="x";gAnswer(g.order.join()===g.shuf.map((_,i)=>i).join())}else rerender()};
ACT.gNext=()=>{const g=V.game;g.i++;g.ans=null;g.opts=null;g.reveal=false;g.typed="";g.shuf=null;g.order=[];if(g.i>=g.list.length){g.done=true;g.i=g.list.length-1}rerender()};
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="gap-in"){e.preventDefault();ACT.gapCheck()}
  /* 1 to 4 choose an answer, Enter goes on */
  else if(ROUTE.v==="recall"&&V.game&&!V.game.done&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!$("dialog[open]")&&!(e.target.matches&&e.target.matches("input,textarea,select"))){
    if(/^[1-6]$/.test(e.key)){const o=$$("#main .qz .opt")[+e.key-1];if(o&&!o.disabled){e.preventDefault();o.click()}}
    else if(e.key==="Enter"&&!(e.target.closest&&e.target.closest("button,a,summary"))){const n=$('#main [data-act="gNext"]');if(n){e.preventDefault();n.click()}}}});
VIEWS.recall=(a)=>{
  if(a==="queue"&&(!V.game||V.game.type!=="queue"))newGame("queue");
  const due=dueItems().length,ny=notYet();
  /* a game in play has the page to itself */
  if(V.game){const g=GAMES.find(x=>x[0]===V.game.type)||(V.game.type==="shaky"?["queue","Shaky lines"]:["queue","Review today"]),n=V.game.list.length,cur=POEM(V.gp)?V.gp:POEM(S.lastPoem)?S.lastPoem:POEMS[0].id;
    return `<p class="d-back"><button type="button" class="btn sm" data-act="gameEnd">← All the games</button></p>
    <header class="head"><p class="kick">Games · ${V.game.list[V.game.i]&&V.game.i>=V.game.base?"one you missed":n?`${V.game.i+1} of ${V.game.base}`:"nothing due"}</p><h2 class="h2" data-place="${g[1]}">${g[1]}</h2></header>
    <div class="gm">${gameHTML()}<aside class="gm-a">${spot(g[0])}${G_POEM.includes(V.game.type)?`<label>Play it on<select class="inp" data-ch="gamePoem">${POEMS.map(p=>`<option value="${p.id}"${p.id===cur?" selected":""}>${esc(p.title)}</option>`).join("")}</select></label>`:""}</aside></div>`}
  return `<header class="head"><p class="kick">The second poem is recalled, not read</p><h2 class="h2">Games</h2><p class="lede">In Section B the second poem has to come from memory. Ten minutes on three different days will help more than half an hour on one.${S.show===1?" At Must know, the games use only the most important quotations.":""}</p></header>
   <div class="gtop"><button type="button" class="sl-td rv-td${due?" due":""}" data-act="startGame" data-g="queue" aria-pressed="${!!(V.game&&V.game.type==="queue")}">${spot("queue")}<span><i>${due?`${due} waiting`:"Nothing waiting"}</i><b>Review today</b><span>${due?"Lines you have met before, back for another look.":"Lines you play come back here after 1, 3, 7 and 14 days."}</span></span></button></div>
   <div class="ghub">${GHUB().map(([h,d,L],gi)=>`<section class="ghub-g" aria-labelledby="gh-${gi}"><h3 class="ghub-h" id="gh-${gi}">${esc(h)}</h3><p class="ghub-d">${esc(d)}</p><div class="ghub-l">${L.map(g=>`<button type="button" class="game gstub" ${g.k?`data-act="startGame" data-g="${g.k}" aria-pressed="${!!(V.game&&V.game.type===g.k)}"`:`data-go="${g.go}"`}>${spot(g.k||g.s||g.go.split(".")[1])}<b>${esc(g.t)}</b><span>${esc(g.d)}</span></button>`).join("")}</div></section>`).join("")}</div>
   <section class="home-sec shk"><h3 class="ghub-h">What is still shaky</h3>${ny.length?`<p class="ghub-d">${ny.length===1?"One line":ny.length+" lines"} you have missed and not yet got right twice. ${SHAKY_WHAT[shakyBy()[0].k][1]}</p><div class="shk-l">${shakyBy().map(x=>`<section>${emb(x.p.id)}<div><h4>${esc(x.p.title)}</h4><p>${x.L.length} shaky ${x.L.length===1?"line":"lines"}${x.L.length>1?", mostly":":"} ${SHAKY_WHAT[x.k][0]}</p><details><summary>See ${x.L.length===1?"it":"them"}</summary><ul>${x.L.map(it=>`<li>${esc(it.q||("Stanza "+((it.s||0)+1)+", from memory"))}</li>`).join("")}</ul></details></div><button type="button" class="btn sm" data-act="shaky" data-p="${x.p.id}">Practise ${x.L.length===1?"it":"these"}</button></section>`).join("")}</div>`:`<p class="note">Nothing yet. Lines you miss are gathered here under their poems until you get them right twice.</p>`}</section>`;
};

/* ---------- write (Section B planner) ---------- */
VIEWS.write=()=>{
  /* guard every saved choice: a plan may name an unseen poem (planned from Read cold) or an old id, and a theme may leave no partner */
  const P=U.plan&&typeof U.plan==="object"?U.plan:(U.plan={});const named=P.named&&POEM(P.named)?P.named:"wwtp";const A=POEM(named);const head=P.head&&HEADS.some(x=>x.k===P.head)?P.head:"";
  let ranks=rankPartners(named,head).slice(0,4);if(!ranks.length)ranks=rankPartners(named,"").slice(0,4);
  const partner=P.partner&&POEM(P.partner)&&P.partner!==named?P.partner:(ranks[0]?ranks[0].p.id:POEMS.find(x=>x.id!==named).id);const B=POEM(partner);
  const sv=S.show;
  const structure={
   1:`<p><b>Linked blocks.</b> Write about ${esc(A.title)}, then ${esc(B.title)}, then a short paragraph drawing them together. Put a comparison connective at each join.</p><ol class="wr-steps"><li><b>Poem A</b> two or three points</li><li><b>Join</b> ‘Similarly,’ or ‘In contrast,’</li><li><b>Poem B</b> two or three points</li><li><b>Both</b> one similarity, one difference</li></ol>`,
   2:`<p><b>From linked blocks to integrated.</b> The same argument, two ways:</p><div class="side" style="margin-top:8px"><div><span class="mono">Linked blocks</span><p>Byron’s grief stays in silence (A). Similarly, Hardy’s memory stays fixed (B). Both last, but one is still sad and one is bitter.</p></div><div><span class="mono">Integrated</span><p>Both speakers are held by a memory, but Byron’s ‘silence’ keeps the grief raw, whereas Hardy’s fixed pond turns it into a rule.</p></div></div>`,
   3:`<p><b>Integrated, thesis-led.</b> Every paragraph is one comparative idea with both poems inside it. Compare outcomes, not just themes; track how each ending revises its opening.</p><p style="margin-top:6px"><b>Then make it conceptual.</b> Let the comparison generate the argument. Go beyond ‘both… but’: say what the difference shows.</p>`
  }[sv];
  const models=(A.page&&A.page.write&&A.page.write.models)||[];
  const mt=(k,l,ph)=>`<div class="mv-f"><label for="${fid("plan."+k)}">${esc(l)}</label>${ta("plan."+k,ph,2,l)}</div>`;
  const mv=i=>`<div class="move"><h4>Point ${i}</h4>${mt(`m${i}.idea`,"One idea about both poems","Both speakers …")}<div class="grid2" style="gap:8px">${mt(`m${i}.a`,A.title,"A short quotation, and the method")}${mt(`m${i}.b`,B.title,"A short quotation, and the method")}</div>${mt(`m${i}.d`,"The difference, and why it matters","However, …")}</div>`;
  return `<header class="head"><p class="kick">Section B · ${EXAM.B.marks} marks · ${EXAM.B.aos}</p><h2 class="h2">Write</h2><p class="lede">Compare the printed poem with one from memory. Integrated or linked blocks both work; there is no compulsory alternating formula.</p></header>
   ${(Q=>{const q=Q[(+P.qi||0)%Q.length]||[EXAM.B.real.q,EXAM.B.real.src];return `<div class="qbox wr-q"><span class="mono">${esc(q[1])}</span><span>${esc(q[0])}</span>${Q.length>1?`<button type="button" class="btn sm" data-act="plQ">Another question</button>`:""}</div>`})(planQs(A))}
   <div class="timebar">${EXAM.B.split.map(([l,m])=>`<span style="flex:${m}">${l} ${m}</span>`).join("")}</div><p class="note" style="margin-top:4px">${EXAM.B.mins} minutes is advice, not an AQA rule.</p>
   <div class="plan">
    <div class="pbox"><p class="kick">1 · Focus</p><h3>The question</h3>
      <label class="lab" for="pl-named">Named poem</label><select class="inp" id="pl-named" data-ch="plNamed">${POEMS.map(p=>`<option value="${p.id}"${p.id===named?" selected":""}>P${p.n} ${esc(p.title)}</option>`).join("")}</select>${planKept(named)}
      <label class="lab" for="${fid("plan.focus")}">Focus: underline the exact idea</label><input class="inp" id="${fid("plan.focus")}" data-store="plan.focus" value="${esc(P.focus||"")}" placeholder="e.g. powerful feelings about love">
      <span class="lab">Nearest theme</span><span class="seg" role="group" aria-label="Nearest theme">${segBtns("plHead",head,[["","Any"]].concat(HEADS.map(x=>[x.k,x.name])))}</span></div>
    <div class="pbox"><p class="kick">2 · Choose</p><h3>The comparator</h3>
      <div class="mlist">${ranks.map(r=>`<label class="checks" style="padding:6px 0;border-bottom:1px solid var(--rule-2)"><span style="display:flex;gap:10px;align-items:flex-start"><input type="radio" name="partner" value="${r.p.id}" data-ch="plPartner"${r.p.id===partner?" checked":""}><span><b>P${r.p.n} ${esc(r.p.title)}</b><br><span class="note">${esc((r.sp||r.rt)?(r.sp||r.rt).diff:r.why.join("; "))}</span></span></span></label>`).join("")}</div>
      <p class="note">Not sure? Put two or three through the four tests in Pairs.</p></div>
    <div class="pbox"><p class="kick">3 · Plan</p><h3>The thesis</h3>
      <p class="frame">Both present … as … , but ${esc(A.poet.split(" ").pop())} … , whereas ${esc(B.poet.split(" ").pop())} … .</p>
      ${ta("plan.thesis","Your comparative thesis",3,"Thesis")}<p class="stretch" data-d="2">Stretch words: appears · perhaps · although · increasingly</p></div>
   </div>
   <div class="box" style="margin-top:20px"><p class="kick">The shape of your answer</p><div class="wr-shape">${threadsSVG()}<div>${structure}</div></div></div>
   <div class="moves" style="margin-top:20px">${[1,2,3].map(mv).join("")}</div>
   <div class="grid2" style="margin-top:20px;align-items:start">
    <div class="box"><p class="kick">Check</p><div class="checks" style="margin-top:8px">${["Both poems substantial","Exact focus sustained","Methods linked to meaning","Comparison visible","Context only where it sharpens the reading"].map((t,i)=>`<label><input type="checkbox" id="pc-${i}" data-ch="plCheck" data-i="${i}"${(P.checks||[])[i]?" checked":""}> ${t}</label>`).join("")}</div>
      <p class="stretch" style="margin-top:8px" data-d="3">Stretch: compare outcomes, not just themes. Track how endings revise openings.</p></div>
    <div class="box timed"><p class="kick">Time it</p>${clockHTML("secB",EXAM.B.mins,"Plan 4 · write 35 · check 3")}${ta("plan.essay","Write here, or on paper",8,"Your answer")}</div>
   </div>
   <section class="home-sec"><div class="row"><p class="kick" style="flex:1">Levelled models</p>${models.length>1?`<button type="button" class="tog" data-act="allModelsW" aria-pressed="${!!V.showAllModels.w}">Show every model</button>`:""}</div>
    ${models.length?`<div class="models">${models.map(m=>modelHTML(m,V.showAllModels.w)).join("")}</div><p class="note">Practice question: ${esc(A.page.write.q)}</p>`:`<div class="empty"><b>Models to come</b>Levelled models arrive with each poem’s full page. </div>`}</section>`;
};
/* one plan for each named poem: the one in hand is U.plan, the rest wait in U.notes.plans */
/* PLAN_EACH moves a pupil's existing plan into U.notes.plans when they change poem (Daisy's yes, 25 Dec 2026). Do not switch it
   off again: the plans waiting there would be hidden from the pupils who wrote them. */
const PLAN_EACH=true;
/* anything worth keeping in a plan: words typed or a box ticked, not only the poems chosen */
const planWrote=P=>Object.keys(P||{}).some(k=>!["named","partner","head","qi"].includes(k)&&JSON.stringify(P[k]||"").replace(/"[a-z]+":|[{}[\]",:]|null|false/g,"").trim());
const planPoem=P=>P&&P.named&&POEM(P.named)?P.named:"wwtp";
function planKept(cur){if(!PLAN_EACH)return "";const all=U.notes.plans&&typeof U.notes.plans==="object"?U.notes.plans:{},L=POEMS.filter(p=>p.id!==cur&&planWrote(all[p.id]));
  return `<p class="note pl-kept">Each poem keeps its own plan.${L.length?` You have also started: ${L.map(p=>`<button type="button" class="link" data-act="plOpen" data-p="${p.id}">${esc(p.title)}</button>`).join(", ")}.`:""}</p>`}
ACT.plOpen=b=>{planFor(b.dataset.p);rerender()};
function planFor(id,partner){if(!PLAN_EACH){if(!U.plan||typeof U.plan!=="object")U.plan={};if(id&&id!==U.plan.named)U.plan.partner="";if(id)U.plan.named=id;if(partner)U.plan.partner=partner;save();return}
  const P=U.plan&&typeof U.plan==="object"?U.plan:(U.plan={}),old=planPoem(P);
  if(id&&id!==old){const all=U.notes.plans&&typeof U.notes.plans==="object"?U.notes.plans:(U.notes.plans={});if(planWrote(P))all[old]=Object.assign({},P,{named:old});U.plan=Object.assign({},all[id]||{},{named:id});delete all[id]}
  if(partner)U.plan.partner=partner;save()}
/* past papers first, then practice questions, for one poem */
const planQs=p=>{const x=xBItems();return x.past.filter(q=>q.poem===p.id&&!q.unv).map(q=>[q.q,"AQA, "+q.tag]).concat(x.hyp.filter(q=>q.poem===p.id).map(q=>[q.q,"Practice question"]),p.page.write.q?[[p.page.write.q,"Practice question, with models on the poem’s Write page"]]:[])};
ACT.plQ=()=>{const P=U.plan;P.qi=(+P.qi||0)+1;save();rerender()};
CH.plNamed=t=>{planFor(t.value);rerender()};
ACT.plHead=b=>{U.plan.head=b.dataset.v;U.plan.partner="";save();rerender()};
CH.plPartner=t=>{U.plan.partner=t.value;save();rerender()};
CH.plCheck=t=>{U.plan.checks=U.plan.checks||[];U.plan.checks[+t.dataset.i]=t.checked;save()};
ACT.allModelsW=()=>{V.showAllModels.w=!V.showAllModels.w;rerender()};

/* ---------- AO guide ---------- */
VIEWS.ao=()=>`<header class="head"><p class="kick">What the marks reward</p><h2 class="h2">AO guide</h2><p class="lede">Examiners judge the whole response, choose the best-fitting level, then place the mark within it. The AO totals show weighting, not a checklist. Levels are not GCSE grades.</p></header>
  <div class="aos" style="margin-top:20px">${AOS.map(a=>`<div class="ao"><b>${a.k}</b><span class="w">${esc(a.w)}</span><h4>${esc(a.h)}</h4><p>${esc(a.x)}</p></div>`).join("")}</div>
  <section class="home-sec"><p class="kick">Section B (30) and 28.1 (24) · level ladder</p>
   <div class="ladder"><div class="lr h"><span>Level</span><span>Sect. B</span><span class="u">28.1</span><span>Main quality</span></div>${LADDER_B.map(l=>`<div class="lr"><span class="l">${l.lv}</span><span class="tabular">${l.b}</span><span class="tabular u">${l.u}</span><span><span class="w">${l.word}.</span> ${esc(l.q)}<br><span class="note">Section B comparison: ${esc(l.cmp)}</span></span></div>`).join("")}</div>
   <p class="note">Section B also assesses comparison and AO3; 28.1 assesses AO1 and AO2 only.</p></section>
  <section class="home-sec"><p class="kick">28.2 (8) · AO2 only</p><div class="ladder c3"><div class="lr h"><span>Level</span><span>Marks</span><span>Main quality</span></div>${LADDER_272.map(l=>`<div class="lr"><span class="l">${l.lv}</span><span class="tabular">${l.m}</span><span>${esc(l.q)}</span></div>`).join("")}</div></section>
  <section class="home-sec"><p class="kick">Context that earns AO3 · attach it to the argument</p><div class="vs"><div class="no"><b>✗ Bolted on</b>“Women had few rights in 1912.”</div><div class="yes"><b>✓ Changes the meaning</b>The farmer has “hardly heard her speak”: Mew shows a marriage in which only the husband gets a voice.</div></div></section>
  <section class="home-sec"><p class="kick">Move upwards</p><p class="lede">Replace naming with explanation; explain how evidence supports your interpretation; develop an argument about the question. For comparison, explain the significance of the link: both use nature, but one presents reunion while the other sustains emotional distance.</p>
   <div class="grid3" style="margin-top:10px">${[["References, not quotas","A short phrase or an accurate paraphrase can work."],["Meaning before label","choice → meaning → the question"],["Structure = development","Opening, turn, ending; shifts in role, time, pronoun."],["Context illuminates","If it can’t attach to the argument, leave it out."],["Choose for the question","Familiarity alone isn’t a reason."],["Revise all fifteen","Don’t predict the named poem."]].map(([h,x])=>`<div class="box"><b>${h}.</b> ${x}</div>`).join("")}</div>
   <p class="note">${esc(EXAM.numbering)} Paraphrased from AQA mark schemes and examiners’ reports; not official wording.</p></section>`;

/* ---------- unseen: bank ---------- */
VIEWS.unseen=()=>{
  const f=V.uf||(V.uf={});
  const list=UNSEEN.filter(u=>(!f.h||u.heads.includes(f.h))&&(!f.d||u.difficulty===f.d));
  const uc=u=>`<article class="uc"><div class="c-t"><div><h3>${esc(u.title)}</h3><p class="uc-by">${esc(u.poet)}${u.pub?" · "+esc(u.pub):""}</p></div>${emb(u.id,"c-emb")}</div><p>${esc(u.situation)}</p>
    <p class="uc-m"><b>${esc(u.difficulty)}</b> · ${esc(u.form)}</p>
    ${u.kin.length?`<p class="kin">Links to the anthology: ${u.kin.map(k=>`<button type="button" data-go="poem.${k}" title="${esc(u.kinWhy[k]||"")}">${esc(POEM(k).title)}</button>`).join(", ")}${u.kinWhy[u.kin[0]]?`<span class="note" data-d="2">${esc(u.kinWhy[u.kin[0]])}</span>`:""}</p>`:""}
    <div class="row uc-go">${visible(u)?`<button type="button" class="btn pri sm" data-act="coldPick" data-u="${u.id}">Read it cold</button>${u.q271?`<button type="button" class="btn sm" data-act="u271Pick" data-u="${u.id}">Question 28.1</button>`:""}<button type="button" class="btn sm" data-act="setPick" data-s="${u.set}">Question 28.2</button>`:`<span class="note">Text appears once permission is confirmed.</span>`}</div></article>`;
  return `<header class="head"><p class="kick">Section C · Unseen poetry</p><h2 class="h2">Unseen</h2><p class="lede">Work out what the poem means first, then show how its choices make that meaning. Listing techniques does neither.</p></header>
   <div class="facts5"><div><b>35 + 10</b><span>minutes (advice)</span></div><div><b>2</b><span>unseen poems</span></div><div><b>2</b><span>questions: do both</span></div><div><b>24 + 8</b><span>marks</span></div><div><b>0</b><span>marks for context</span></div></div>
   <div class="filters"><div class="frow"><span class="lab">Theme</span>${[["","All"]].concat(HEADS.map(h=>[h.k,h.name])).map(([k,l])=>`<button type="button" class="chip" data-act="uh" data-v="${k}" aria-pressed="${(f.h||"")===k}">${l}</button>`).join("")}</div>
    <div class="frow"><span class="lab">Difficulty</span>${["","Accessible","Moderate","Challenging"].map(d=>`<button type="button" class="chip" data-act="ud" data-v="${d}" aria-pressed="${(f.d||"")===d}">${d||"Any"}</button>`).join("")}</div></div>
   ${UNSEEN_SETS.map(set=>{const us=list.filter(u=>u.set===set.id);if(!us.length)return "";const n=set.id.replace(/^s0?/,"");const filt=f.h||f.d;return `<details class="qfold ufold"${filt||set.id===V.u272set?" open":""}><summary><span class="qf-emb">${emb(us[0].id)}</span><span class="qf-t"><b>${n?`Pair ${esc(n)}`:"Sample pair"}: ${us.map(u=>"‘"+esc(u.title)+"’").join(" and ")}</b><span>${esc(set.idea||"")}${set.pending?" · one poem for now":""}</span></span></summary><div class="ucards">${us.map(uc).join("")}</div></details>`}).join("")||`<div class="empty"><b>No match</b>Clear the filters.</div>`}
   <p class="note" style="margin-top:18px">Texts are reproduced with permission for use in this guide.</p>`;
};
ACT.uh=b=>{V.uf.h=b.dataset.v;rerender()};ACT.ud=b=>{V.uf.d=b.dataset.v;rerender()};
ACT.coldPick=b=>{V.coldPick=b.dataset.u;go("cold")};
ACT.u271Pick=b=>{V.u271=b.dataset.u;go("u271")};
ACT.setPick=b=>{V.u272set=b.dataset.s;go("u272")};

/* ---------- unseen: read cold ---------- */
CH.coldP=t=>{V.coldPick=t.value;rerender()};
ACT.hideTitle=()=>{V.hideTitle=!V.hideTitle;rerender()};
ACT.coldSpeed=b=>{V.coldSpeed=b.dataset.v;rerender()};
ACT.kinPlan=b=>{const u=UN(b.dataset.u);planFor(b.dataset.k);U.plan.focus=u.situation;save();toast("Section B practice: the anthology poem from memory");go("write")};

/* ---------- unseen: 28.1 ---------- */
VIEWS.u271=()=>{
  const opts=UNSEEN.filter(u=>visible(u)&&u.q271);const u=UN(V.u271)&&visible(UN(V.u271))&&UN(V.u271).q271?UN(V.u271):opts[0];
  const sv=S.show;const m=U.meth[u.id]||{};
  const frames={1:["The speaker feels … about … .","At the start, the poet uses ‘…’, which suggests … because … .","Later, the poem shifts when … .","By the end, … ."],2:["The poem presents … as … .","The word ‘…’ suggests … , which shows … .","This changes when … : the tone becomes … .","The ending … , which leaves the reader with … ."],3:["The poet presents … as … , though this is complicated by … .","The poem’s form enacts this: … .","By the end, … ."]}[sv];
  const models=u.models||[];
  const sel=U.self["271."+u.id];
  return `<header class="head"><p class="kick">Section C · ${EXAM.C1.marks} marks · ${EXAM.C1.aos} · ≈${EXAM.C1.mins} minutes</p><h2 class="h2">28.1</h2><p class="lede">One poem. A coherent argument about the whole poem, with 3–4 significant methods explained through what they mean here.</p></header>
   <div class="filters"><div class="frow"><span class="lab">Poem</span><select class="inp" id="u271-p" data-ch="u271P">${opts.map(x=>`<option value="${x.id}"${x.id===u.id?" selected":""}>${esc(x.title)}</option>`).join("")}</select></div></div>
   <div class="qbox"><span class="mono">28.1 · practice</span>${esc(u.q271)}</div>
   <p class="note" style="margin-top:8px">Want to see a whole answer? <button type="button" class="link" data-go="umodels">One unseen pair, answered at grades 3, 5, 7 and 9</button></p>
   ${sideBar("u271","Your answer")}<div class="pg lf-two" data-side="${V.side.u271||"poem"}" style="margin-top:18px"><div class="pcol">${poemCard(u,{cold:true,study:true})}</div>
   <div class="panels">
    <section class="panel"><div class="ph3"><h3>Your Method notes</h3></div>${[1,2,3,4,5,6].some(n=>m["s"+n])?`<dl class="facts">${METHOD.map(s=>m["s"+s.n]?`<dt>${s.n} · ${esc(s.t)}</dt><dd>${esc(m["s"+s.n])}</dd>`:"").join("")}</dl>`:`<p class="note">No notes yet. Run the Method first; your notes carry over here.</p>`}<p style="margin-top:8px"><button type="button" class="btn sm" data-act="coldPick" data-u="${u.id}">Run the Method on this poem</button></p></section>
    <section class="panel"><div class="ph3"><h3>Thesis test</h3></div><div class="checks">${["Answers the question?","Covers the whole poem?","Specific?","Can you support it?"].map((t,i)=>`<label><input type="checkbox" id="tt-${i}"> ${t}</label>`).join("")}</div><p class="note" style="margin-top:6px">An overall point before methods helps; a significant image beats a label.</p></section>
    <section class="panel"><div class="ph3"><h3>Write</h3>${sv>1?`<span class="lvl">${SHOWNAME[sv]}</span>`:""}</div>
      <ul style="margin:0 0 10px;padding-left:1.1rem">${frames.map(f=>`<li class="frame">${esc(f)}</li>`).join("")}</ul>${sv===3?`<p class="note" style="margin-bottom:8px">Ready for a blank page? Ignore the frames and write from the question alone.</p>`:""}
      ${clockHTML("u271",EXAM.C1.mins,"About 35 minutes (advice)")}${ta("u271."+u.id,"Your answer",10,"28.1 answer")}</section>
    <section class="panel"><div class="row"><h3 class="h3" style="flex:1">Levelled models</h3><button type="button" class="tog" data-act="allModels271" aria-pressed="${!!V.showAllModels.u271}">Show both</button></div>
      <div class="models" style="margin-top:10px">${models.map((x,i)=>`<div class="model"${i&&!V.showAllModels.u271?' data-d="2"':""}><div class="mh"><b>${esc(x.level)}</b>${x.word?`<span class="chip">${esc(x.word)}</span>`:""}<button type="button" class="btn sm" data-act="hear" data-k="text" data-t="m271-${i}">${IC.hear} Hear</button></div><p id="m271-${i}">${esc(x.text)}</p></div>`).join("")}</div></section>
    <section class="panel"><div class="ph3"><h3>Where does yours sit?</h3></div><div class="ladder c3"><div class="lr h"><span>Level</span><span>Marks</span><span>Main quality</span></div>${LADDER_B.map(l=>`<button type="button" class="lr${sel===l.lv?" pick":""}" style="width:100%;text-align:left" data-act="self" data-k="271.${u.id}" data-v="${l.lv}"><span class="l">${l.lv}</span><span class="tabular">${l.u}</span><span><b>${l.word}.</b> ${esc(l.q)}</span></button>`).join("")}</div></section>
   </div></div>`;
};
CH.u271P=t=>{V.u271=t.value;rerender()};
ACT.allModels271=()=>{V.showAllModels.u271=!V.showAllModels.u271;rerender()};
ACT.self=b=>{U.self[b.dataset.k]=+b.dataset.v;save();rerender()};

/* ---------- unseen: 28.2 trainer ---------- */
const CTX_RX=/\b(victorian|regency|edwardian|romantic (era|period|movement|poets?)|romanticism|society|century|1[789]\d\d|20\d\d|at the time|back then|in those days|his wife|her husband|biograph\w*|his life|her life|was written|women (had|were|could)|men (had|were|could)|history|historical|emma)\b/i;
const METHOD_RX=/\b(repeat\w*|repetition|image\w*|metaphor\w*|simile\w*|personif\w*|rhym\w*|rhythm\w*|metre|meter|stanza\w*|lines?|words?|verbs?|nouns?|adjectives?|adverbs?|pronouns?|tense|structure\w*|form|endings?|ends?|opening|begins?|title|tone|contrast\w*|juxtapos\w*|enjamb\w*|caesura|refrain|anaphora|imperatives?|questions?|exclamation\w*|punctuation|dash\w*|sounds?|alliterat\w*|sibilan\w*|lists?|comparative|superlative|symbol\w*|semantic|address\w*|voice|speakers?|short\w*|syntax|sentences?|couplet|quatrains?|octaves?|turn|volta|monologue|diction|phrases?|coinage|invented)\b/i;
const CMP_RX=/\b(both|whereas|while|whilst|similarly|in contrast|however|unlike|like|but|differ\w*|same|equally|on the other hand|instead)\b/i;
function driftCheck(text,names){
  const sents=(text||"").replace(/\s+/g," ").match(/[^.!?]+[.!?]*/g)||[];
  return sents.map(s=>s.trim()).filter(Boolean).map(s=>{
    const flags=[];let cls="good";
    if(CTX_RX.test(s)){flags.push("Context: no marks in 28.2");cls="warn"}
    const hasM=METHOD_RX.test(s),hasC=CMP_RX.test(s);
    if(!hasM){flags.push("Content? Name the method");cls="warn"}
    else if(!hasC&&!names.every(n=>s.toLowerCase().includes(n.toLowerCase()))){flags.push("Add the other poem");if(cls==="good")cls=""}
    if(hasM&&hasC&&cls==="good")flags.push("Methods compared");
    return {s,flags,cls};
  });
}
VIEWS.u272=()=>{
  const drill=V.u272set==="drill";
  const set=drill?null:(UNSEEN_SETS.find(s=>s.id===V.u272set&&!s.pending)||UNSEEN_SETS[0]);
  let A,B,q,methodsA,methodsB,idea,names;
  if(drill){A=POEM(V.drillA)||POEM("wwtp");B=POEM(V.drill)||POEM((A.page.pairs[0]||{}).id)||POEM("nt");const pr=A.page.pairs.find(x=>x.id===B.id);idea=pr?pr.sim.replace(/^Both (speakers |poems )?/,"").replace(/\.$/,""):"love and loss";
    q=`In both ‘${A.title}’ and ‘${B.title}’ the speakers ${pr?"present related feelings about love":"explore love"}. What are the similarities and/or differences between the methods the poets use?`;
    methodsA=["imagery","repetition","cyclical structure","pronouns","rhyme","tense","address"];methodsB=["imagery","form","ending","voice","contrast","structure","address"];names=[A.poet.split(" ").pop(),B.poet.split(" ").pop()]}
  else{A=UN(set.a);B=UN(set.b);q=set.q272;methodsA=set.methods.A;methodsB=set.methods.B;idea=set.idea;names=[A.poet.split(" ").pop(),B.poet.split(" ").pop()]}
  const key=drill?"drill_"+B.id:set.id;const st=U.u272[key]||(U.u272[key]={});
  const results=V.drift===key?driftCheck([st.a,st.b,st.c].filter(Boolean).join(" "),names):null;
  const chips=(side,list)=>list.map(x=>`<button type="button" class="chip" data-act="m272" data-k="${key}" data-side="${side}" data-v="${esc(x)}" aria-pressed="${st["m"+side]===x}">${esc(x)}</button>`).join(" ");
  const sel=U.self["272."+key],ab=V.u272ab==="B"?"B":"A";
  return `<header class="head"><p class="kick">Section C · ${EXAM.C2.marks} marks · ${EXAM.C2.aos} · ≈${EXAM.C2.mins} minutes</p><h2 class="h2">28.2</h2><p class="lede">The question gives you the shared idea: spend the time on methods. One or two developed comparisons, both poems in each.</p></header>
   <div class="filters"><div class="frow"><span class="lab">Practise with</span><span class="seg" role="group" aria-label="Choose a pair">${segBtns("set272",V.u272set,[["s00","Sample set"],["drill","Anthology drill"]])}</span>
    ${drill?`<select class="inp" id="drill-b" data-ch="drillB" aria-label="Partner poem">${A.page.pairs.filter(x=>POEM(x.id)).map(x=>`<option value="${x.id}"${x.id===B.id?" selected":""}>P${A.n} + P${POEM(x.id).n} ${esc(POEM(x.id).title)}</option>`).join("")}</select><span class="note">Crossing over: two anthology poems as a methods-only drill, from memory.</span>`:""}</div></div>
   <div class="qbox"><span class="mono">28.2 · practice</span>${esc(q)}</div>
   ${drill?`<div class="side" style="margin-top:16px"><div><span class="mono">Poem A</span><b>${esc(A.title)}</b><p>${esc(A.idea)}</p><p class="note">Anchors: ${A.anchors.map(x=>"“"+esc(x[0])+"”").join(" · ")}</p></div><div><span class="mono">Poem B</span><b>${esc(B.title)}</b><p>${esc(B.idea)}</p><p class="note">Anchors: ${B.anchors.map(x=>"“"+esc(x[0])+"”").join(" · ")}</p></div></div>`:
   `${sideBar("u272","Your answer")}<div class="pg lf-two u2-pg" data-side="${V.side.u272||"poem"}" style="margin-top:18px"><div class="pcol"><div class="seg u2-ab" role="group" aria-label="Which poem">${[["A",A],["B",B]].map(([k,p])=>`<button type="button" data-act="u272ab" data-v="${k}" aria-pressed="${ab===k}">${k} · ${esc(p.title)}</button>`).join("")}</div>${poemCard(ab==="A"?A:B,{cold:true,study:true})}</div><div class="panels">`}
   <div class="msteps" style="margin-top:20px">
    <div class="ms"><span class="n">1</span><div><h3>The idea is given</h3><p class="muted" style="margin-top:4px">Shared idea: <b>${esc(idea)}</b>. Don’t explain it again. What is poem B’s attitude to it?</p></div></div>
    <div class="ms"><span class="n">2</span><div><h3>A method in poem A</h3><div class="row" style="margin:8px 0">${chips("A",methodsA)}</div>${ta(`u272.${key}.a`,"How it works here: method → meaning",3,"Poem A method")}</div></div>
    <div class="ms"><span class="n">3</span><div><h3>A method in poem B</h3><div class="row" style="margin:8px 0">${chips("B",methodsB)}</div>${ta(`u272.${key}.b`,"How it works here: method → meaning",3,"Poem B method")}</div></div>
    <div class="ms"><span class="n">4</span><div><h3>Compare</h3><p class="frame" style="margin:6px 0">Both poets … ; however, … · Whereas … , … · The same method has a different effect: …</p><div class="row" style="margin-bottom:8px">${["Both poets","Similarly,","Whereas","In contrast,"].map(c=>`<button type="button" class="chip" data-act="insConn" data-k="${key}" data-v="${c}">${c}</button>`).join("")}</div>${ta(`u272.${key}.c`,"Your comparison",5,"Comparison")}
      <div class="row" style="margin-top:8px"><button type="button" class="btn pri" data-act="drift" data-k="${key}">Drift check</button>${clockHTML("u272",EXAM.C2.mins,"")}</div>
      ${results?`<div class="drift" aria-live="polite">${results.length?results.map(r=>`<p class="${r.cls}">${esc(r.s)} ${r.flags.map(f=>`<span class="chip">${esc(f)}</span>`).join("")}</p>`).join(""):`<p class="warn">Nothing to check yet.</p>`}<p class="note">The check looks for method words, comparison and context. It is a prompt, not a mark.</p></div>`:""}</div></div>
   </div>
   ${drill?"":"</div></div>"}
   ${(set?set.model:DRILL_M[B.id])?`<section class="home-sec"><details class="more"><summary>Model comparison</summary><div class="model" style="margin-top:8px"><p id="m272">${esc(set?set.model:DRILL_M[B.id])}</p><button type="button" class="btn sm" data-act="hear" data-k="text" data-t="m272">${IC.hear} Hear</button></div></details></section>`:""}
   <section class="home-sec"><p class="kick">Where does yours sit?</p><div class="ladder c3"><div class="lr h"><span>Level</span><span>Marks</span><span>Main quality</span></div>${LADDER_272.map(l=>`<button type="button" class="lr${sel===l.lv?" pick":""}" style="width:100%;text-align:left" data-act="self" data-k="272.${key}" data-v="${l.lv}"><span class="l">${l.lv}</span><span class="tabular">${l.m}</span><span>${esc(l.q)}</span></button>`).join("")}</div></section>`;
};
ACT.u272ab=b=>{V.u272ab=b.dataset.v;rerender()};
ACT.set272=b=>{V.u272set=b.dataset.v;V.drift=null;rerender()};
CH.drillB=t=>{V.drill=t.value;V.drift=null;rerender()};
ACT.m272=b=>{const st=U.u272[b.dataset.k]||(U.u272[b.dataset.k]={});st["m"+b.dataset.side]=st["m"+b.dataset.side]===b.dataset.v?"":b.dataset.v;save();$$(`[data-act="m272"][data-side="${b.dataset.side}"]`).forEach(x=>x.setAttribute("aria-pressed",String(st["m"+b.dataset.side]===x.dataset.v)))};
ACT.insConn=b=>{const t=$("#"+fid(`u272.${b.dataset.k}.c`));if(!t)return;t.value=(t.value?t.value.replace(/\s*$/," "):"")+b.dataset.v+" ";setPath(t.dataset.store,t.value);t.focus()};
ACT.drift=b=>{V.drift=b.dataset.k;save();rerender()};

/* ---------- unseen: toolkit, hedging, pitfalls ---------- */
VIEWS.toolkit=()=>{
  const g=V.tkg||"";const s=(V.tk||"").toLowerCase();
  const list=TOOLKIT.filter(t=>(!g||t.g===g)&&(!s||(t.t+" "+t.d+" "+t.ex).toLowerCase().includes(s)));
  return `<header class="head"><p class="kick">One toolkit for both sections</p><h2 class="h2">Toolkit</h2><p class="lede">Name the choice, then ask what it does. Tap a term for an example from the anthology and what it does there.</p></header>
   <div class="filters"><div class="frow"><label class="lab" for="tk-s">Find</label><input class="inp" style="max-width:300px" id="tk-s" data-in="tks" value="${esc(V.tk||"")}" placeholder="e.g. caesura"></div>
    <div class="frow"><span class="lab">Group</span>${["",...new Set(TOOLKIT.map(t=>t.g))].map(x=>`<button type="button" class="chip" data-act="tkg" data-v="${x}" aria-pressed="${g===x}">${x||"All"}</button>`).join("")}</div></div>
   ${[...new Set(list.map(t=>t.g))].map(G=>`<section class="tk-sec"><h3 class="tk-h">${esc(G)}</h3><div class="tk">${list.filter(t=>t.g===G).map(t=>`<details class="term"${list.length<4?" open":""}><summary><b>${esc(t.t)}</b><span>${esc(t.d)}</span></summary><p class="ex">${esc(t.ex)} <button type="button" class="tk-p" data-go="poem.${t.p}">${esc(POEM(t.p).title)}</button></p><p><b>What it does:</b> ${esc(t.does)}</p>
     <div class="ws"><span class="bad">✗ Naming only: “${esc(t.weak)}”</span><span class="ok">✓ With its effect: “${esc(t.strong)}”</span></div></details>`).join("")}</div></section>`).join("")||`<div class="empty" style="margin-top:14px"><b>No match</b>Try another word.</div>`}
   <p class="note" style="margin-top:14px">Naming a method without its effect earns little. Use a term when it explains the meaning.</p>`;
};
let tkT=0;IN.tks=t=>{V.tk=t.value;clearTimeout(tkT);tkT=setTimeout(()=>{rerender();const i=$("#tk-s");if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)};
ACT.tkg=b=>{V.tkg=b.dataset.v;rerender()};
VIEWS.hedging=()=>`<header class="head"><p class="kick">Tentative language for meeting a poem cold</p><h2 class="h2">Hedging bank</h2><p class="lede">There is no single hidden meaning to find. Any reading you can support from the words will do. Tap a phrase to copy it.</p></header>
  <div class="hedge">${HEDGES.map(h=>`<div><h3>${esc(h.h)}</h3>${h.items.map(x=>`<button type="button" data-act="copy" data-t="${esc(x)}">${esc(x)}</button>`).join("")}</div>`).join("")}</div>
  <section class="home-sec"><p class="kick">Tone words · sharper than ‘happy’ or ‘sad’</p><p class="lede">tender · reflective · uneasy · defiant · resigned · playful · wistful · melancholy · regretful · bitter · elegiac · exultant</p></section>`;
VIEWS.pitfalls=()=>`<header class="head"><p class="kick">From examiners’ reports</p><h2 class="h2">Pitfalls</h2><p class="lede">The mistakes that cost marks. Say how you would fix each one, then open it to check.</p></header>
  <div class="slipl">${PITFALLS.map(p=>`<details class="slipd"><summary><span class="x2">✗ ${esc(p.x)}</span></summary><p class="ok2">✓ ${esc(p.fix)}</p><p class="note">${esc(p.from)}</p></details>`).join("")}</div>`;

/* ---------- unseen: mock ---------- */
VIEWS.mock=()=>{
  if(!timedOn())return `<header class="head"><p class="kick">Section C · timed</p><h2 class="h2">Mock</h2></header><div class="empty" style="margin-top:18px"><b>Timed tasks are switched off</b>Learn the Method first. When you are ready for the full 45 minutes, switch them on here.<button type="button" class="btn pri" data-act="setTimed">Switch on timed tasks</button></div>`;
  /* any complete pair can be the mock; the sample pair (s00) keeps its old answer boxes (mock.s1.*) so nothing written before is lost */
  const sets=UNSEEN_SETS.filter(s=>!s.pending&&UN(s.a)&&UN(s.b)),set=sets.find(s=>s.id===V.mockSet)||sets[0];const A=UN(set.a),B=UN(set.b);
  const mk=set.id==="s00"?"s1":set.id,sk=set.id==="s00"?"":"_"+set.id,pn=s=>s.id.replace(/^s0?/,"")||"0";
  return `<header class="head"><p class="kick">Section C · ${EXAM.C.mins} minutes · 28.1 then 28.2</p><h2 class="h2">Mock</h2><p class="lede">The whole of Section C, both questions, against the clock. Read the 28.2 question before poem B.</p></header>
   <div class="mk-pick"><p class="lab">Which pair?</p><div class="row">${sets.map(s=>`<button type="button" class="chip" data-act="mockSet" data-s="${s.id}" aria-pressed="${s===set}" >${pn(s)==="0"?"Sample pair":"Pair "+esc(pn(s))}</button>`).join("")}<button type="button" class="btn sm" data-act="mockSet" data-s="?">✳ Surprise me</button></div>
     <p class="note">${sets.length} pairs to choose from. In the exam the question is all you get, so look at what links the pair only after you have written.</p>
     <details class="more"><summary>What links ${pn(set)==="0"?"the sample pair":"pair "+esc(pn(set))}?</summary><p>${esc(set.idea||"")}</p></details></div>
   <div class="timebar" style="margin-top:16px">${EXAM.C.split.map(([l,m])=>`<span style="flex:${m}">${l} ${m}</span>`).join("")}</div>
   <div style="margin-top:12px">${clockHTML("mock",EXAM.C.mins,"45 minutes for both questions",true)}</div>
   <div class="qbox"><span class="mono">28.1 · 24 marks</span>${esc(A.q271)}</div>
   <div class="pg" style="margin-top:14px"><div class="pcol">${poemCard(A,{cold:true})}</div><div>${ta("mock."+mk+".a","28.1 answer",14,"28.1 answer")}</div></div>
   <div class="qbox"><span class="mono">28.2 · 8 marks</span>${esc(set.q272)}</div>
   <div class="pg" style="margin-top:14px"><div class="pcol">${poemCard(B,{cold:true})}</div><div>${ta("mock."+mk+".b","28.2 answer",8,"28.2 answer")}</div></div>
   <section class="home-sec"><p class="kick">Self-assessment</p><div class="grid2"><div><p class="mono muted">28.1 level</p><div class="row">${LADDER_B.map(l=>`<button type="button" class="chip" data-act="self" data-k="mock271${sk}" data-v="${l.lv}" aria-pressed="${U.self["mock271"+sk]===l.lv}">${l.lv} · ${l.word}</button>`).join("")}</div></div><div><p class="mono muted">28.2 level</p><div class="row">${LADDER_272.map(l=>`<button type="button" class="chip" data-act="self" data-k="mock272${sk}" data-v="${l.lv}" aria-pressed="${U.self["mock272"+sk]===l.lv}">${l.lv} · ${l.m}</button>`).join("")}</div></div></div>
   <p class="note" style="margin-top:8px">Compare with the models in 28.1 and 28.2 when you’ve finished.</p></section>`;
};

ACT.mockSet=b=>{let s=b.dataset.s;if(s==="?"){const ids=UNSEEN_SETS.filter(z=>!z.pending&&UN(z.a)&&UN(z.b)&&z.id!==V.mockSet).map(z=>z.id);s=ids[Math.floor(Math.random()*ids.length)]||"s00"}V.mockSet=s;rerender()};

/* ---------- my commonplace book ---------- */
VIEWS.book=()=>{
  const by={};U.saved.forEach(s=>{(by[s.p]=by[s.p]||[]).push(s)});
  const exKeys=[];Object.keys(U.ex).forEach(pid=>{const o=U.ex[pid]||{};Object.keys(o).forEach(sub=>{if(o[sub]&&typeof o[sub]==="object"&&Object.values(o[sub]).some(v=>v&&String(v).trim()))exKeys.push(pid+"."+sub)})});
  return `<header class="head"><p class="kick">Kept by you</p><h2 class="h2">My commonplace book</h2><p class="lede">The lines you have kept, the words you have collected and the quotations you have exploded, with your notes beside them. It lives in this browser only, so copy it out now and then.</p></header>
   <div class="row" style="margin-top:14px"><button type="button" class="btn pri" data-act="copyBook">Copy everything</button><span class="note">${U.saved.length} kept line${U.saved.length===1?"":"s"} · ${U.words.length} word${U.words.length===1?"":"s"} · ${exKeys.length} explosion${exKeys.length===1?"":"s"}</span></div>
   <div class="book"><div>${U.saved.length?Object.keys(by).map(pid=>{const p=ANY(pid);return `<div class="gh"><h3>${esc(p?p.title:pid)}</h3><span class="mono muted">${esc(p?p.poet:"")}</span></div>`+by[pid].map(s=>`<div class="entry" style="--t:${((s.id.length*7)%5-2)*.28}deg"><span class="en-tape" aria-hidden="true"></span><blockquote><span>${esc(s.q).replace(/ \/ /g," / ")}</span></blockquote><p class="mono muted">${s.l?"Line "+esc(s.l):""}</p>${ta("bookNotes."+s.id.replace(/[^\w]/g,"_"),"Why keep it? What does it do?",2,"Note")}<div class="row"><button type="button" class="btn sm" data-act="unkeep" data-id="${esc(s.id)}">Remove</button>${p?`<button type="button" class="btn sm" data-go="${UN(pid)?"cold."+pid:"poem."+pid}">Open</button>`:""}</div></div>`).join("")}).join(""):`<div class="empty"><b>Nothing kept yet</b>Tap the hand ☞ beside any line of a poem, or Keep on any quotation, and it lands here.</div>`}
     ${exKeys.length?`<div class="gh"><h3>Explosions</h3></div><ul style="padding-left:1.1rem">${exKeys.map(k=>{const [pid,mid]=k.split(".");const u=ANY(pid)?unitById(pid,mid):null;return `<li>${u?`<button type="button" class="chip" data-act="explode" data-p="${pid}" data-u="${mid}">${esc(u.q)}</button> <span class="mono muted">${esc(ANY(pid).title)}</span>`:esc(k)}</li>`}).join("")}</ul>`:""}</div>
   <div><div class="gh" style="margin-top:0"><h3>My words</h3></div><p class="note">Add the meaning in your home language, if that helps.</p>
     <div class="words">${U.words.map((w,i)=>`<div class="word"><b>${esc(w.w)}</b><span class="def">${esc(w.m)}</span><input class="inp" id="wh-${i}" data-in="wordHome" data-i="${i}" value="${esc(w.h||"")}" placeholder="my language" aria-label="Meaning in my language for ${esc(w.w)}"><button type="button" class="btn sm" data-act="delWord" data-i="${i}">Remove</button></div>`).join("")||`<p class="note">Tap a dotted word in a poem, then Add to my words.</p>`}</div>
     <div class="box" style="margin-top:12px;display:grid;gap:8px"><p class="kick">Add a word</p><input class="inp" id="nw-w" placeholder="word"><input class="inp" id="nw-m" placeholder="meaning"><input class="inp" id="nw-h" placeholder="in my language (optional)"><button type="button" class="btn sm" style="justify-self:start" data-act="newWord">Add the word</button></div></div></div>`;
};
ACT.unkeep=b=>{U.saved=U.saved.filter(s=>s.id!==b.dataset.id);save();rerender()};
ACT.delWord=b=>{U.words.splice(+b.dataset.i,1);save();rerender()};
IN.wordHome=t=>{U.words[+t.dataset.i].h=t.value;saveSoon()};
ACT.newWord=()=>{const w=$("#nw-w").value.trim();if(!w)return;U.words.push({w,m:$("#nw-m").value.trim(),h:$("#nw-h").value.trim()});save();rerender()};
ACT.copyBook=()=>{
  const lines=["MY COMMONPLACE BOOK",""];
  U.saved.forEach(s=>{const p=ANY(s.p);lines.push(`“${s.q}” (${p?p.title:s.p}${s.l?", line "+s.l:""})`);const n=U.bookNotes[s.id.replace(/[^\w]/g,"_")];if(n)lines.push("  "+n)});
  if(U.words.length){lines.push("","MY WORDS");U.words.forEach(w=>lines.push(`${w.w}: ${w.m}${w.h?" · "+w.h:""}`))}
  const w=gtText();if(w)lines.push(w);
  copyText(lines.join("\n"));
};

/* ---------- classroom ---------- */
/* boards in four groups; most follow the poem chosen at the top, so every board works for all fifteen */
const BOARDS=[["donow","Do Now","Start"],["call","Cold call","Start"],["quote","A line","Teach"],["explode","Explode a line","Teach"],["turn","The turn","Teach"],["method","Method card","Teach"],["pair","Pair board","Teach"],["model","Model paragraphs","Teach"],["essay","Model essays","Teach"],["unseen","Unseen poem","Teach"],["hinge","Hinge question","Check"],["debate","Debate line","Check"],["exit","Exit ticket","Check"],["timer","Timer","Time"]];
const CLS_POEM=["donow","quote","explode","turn","hinge","debate","exit","model"];
const CLS_LENS=[["m","Meaning"],["i","Imagery"],["f","Feeling"],["a","Writer’s aims"],["l","Link"]];
/* We have read (the sister sites' "We have read up to"): the poems the class has been taught. Boards offer only those, so nothing spoils a poem still to come. Empty means all fifteen. */
const clsTaught=()=>{const t=(V.clsT||[]).filter(id=>POEM(id));return t.length?POEMS.filter(p=>t.includes(p.id)):POEMS};
const clsPoem=()=>{const T=clsTaught(),ok=id=>T.some(p=>p.id===id);return ok(V.clsP)?POEM(V.clsP):ok(S.lastPoem)?POEM(S.lastPoem):T[0]};
/* a Do Now for any poem: who and when, finish the line, the turn, the idea, and one line from another poem */
function doNow(p){
  if(p.id==="wwtp"&&typeof DONOW!=="undefined")return DONOW;
  const A=p.anchors||[],a0=A[0],w0=a0?a0[0].split(" "):[],cut=Math.max(1,Math.ceil(w0.length/2));
  const o=POEMS[(p.n+4)%POEMS.length],oa=(o.anchors||[])[1]||(o.anchors||[])[0];
  const t=p.page.turn.turns[0];
  return [
   {q:`Who wrote ‘${p.title}’, and when did the poet live?`,a:`${p.poet} (${p.life})`},
   a0?{q:`Finish the quotation: ‘${w0.slice(0,cut).join(" ")} …’`,a:`‘${a0[0]}’ (line ${a0[1]})`}:null,
   t?{q:"Where does the poem turn, and what changes?",a:`Line ${t.line}: ${t.label}`}:null,
   {q:"What is the big idea of the poem, in one sentence?",a:p.idea},
   oa?{q:`From memory: which poem is this from? ‘${oa[0]}’`,a:`‘${o.title}’, ${o.poet}`}:null
  ].filter(Boolean)}
VIEWS.classroom=()=>{
  const b=V.cls,P=clsPoem();let body="";
  const poemPick=CLS_POEM.includes(b)?`<div class="row cls-top cls-pick"><label class="lab" for="cls-p">Poem</label><select class="inp" id="cls-p" data-ch="clsP">${clsTaught().map(x=>`<option value="${x.id}"${x.id===P.id?" selected":""}>${esc(x.title)} · ${esc(x.poet)}</option>`).join("")}</select></div>`:"";
  if(b==="donow"){const D=doNow(P);body=`<p class="kick">Do Now · ‘${esc(P.title)}’</p><ol class="dn">${D.map(d=>`<li><span>${esc(d.q)}</span>${V.dnA?`<span class="a">${esc(d.a)}</span>`:""}</li>`).join("")}</ol><div class="row"><button type="button" class="btn" data-act="dnA">${V.dnA?"Hide answers":"Show answers"}</button>${clockHTML("donow",5,"",true)}</div>`}
  else if(b==="quote"||b==="explode"){const M=P.page.moments,m=M.find(x=>x.id===V.clsQ)||M[0];
    const pick=`<div class="row cls-top"><select class="inp" id="cls-q" data-ch="clsQ" aria-label="Choose a quotation">${M.map(x=>`<option value="${x.id}"${x.id===m.id?" selected":""}>${esc(x.q)}</option>`).join("")}</select></div>`;
    body=b==="quote"?`${pick}<p class="bq">${esc(m.q).replace(/ \/ /g,"<br>")}</p><p class="cap">‘${esc(P.title)}’ · ${esc(P.poet)} · line${m.ln.length>1?"s":""} ${esc(m.l)}</p>${m.rv?`<details class="cls-rv"><summary>Two readings to argue about</summary><div class="side"><p>${esc(m.rv.a)}</p><p>${esc(m.rv.b)}</p></div></details>`:""}`:
      `${pick}<div class="corner"><div class="c tl" title="Meaning">${IC.m}</div><div class="c tr" title="Imagery">${IC.i}</div><div class="cq">${esc(m.q).replace(/ \/ /g,"<br>")}</div><div class="c bl" title="Feeling">${IC.f}</div><div class="c br" title="Writer’s aims">${IC.a}</div><div class="chain">${IC.l} Link: whole poem · context · another poem</div></div><p class="cap">We are exploding the quote. ‘${esc(P.title)}’, line ${esc(m.l)}.</p>
      <div class="row cls-lens"><span class="lab">Model notes</span>${CLS_LENS.map(([k,l])=>`<button type="button" class="chip" data-act="clsLens" data-k="${k}" aria-pressed="${!!(V.clsLens||{})[k]}">${l}</button>`).join("")}<button type="button" class="btn sm" data-act="clsLensAll">${CLS_LENS.every(([k])=>(V.clsLens||{})[k])?"Hide all five":"All five"}</button></div>
      ${CLS_LENS.some(([k])=>(V.clsLens||{})[k])?`<div class="cls-notes">${CLS_LENS.filter(([k])=>(V.clsLens||{})[k]&&m.lens[k]).map(([k,l])=>`<div class="cn-${k}"><b>${IC[k]} ${l}</b><p>${esc(m.lens[k])}</p></div>`).join("")}</div>`:""}`}
  else if(b==="turn"){const p=P;body=`<p class="bt">‘${esc(p.title)}’: where does it turn?</p>${toneSVG(p)}<div class="tones">${p.page.turn.stanzas.map((s,i)=>`<div><b>${i+1}. ${esc(s.tone)}</b>${esc(s.time)}</div>`).join("")}</div>${turnSVG(p)}<ul style="font-size:1.2rem">${p.page.turn.turns.map(t=>`<li><b>Line ${t.line}</b>: ${esc(t.label)}</li>`).join("")}</ul>`}
  else if(b==="method")body=`<p class="bt">The Method</p><div class="pocket">${METHOD.map(m=>`<div><b>${m.n}</b><span>${esc(m.t)}</span><i>${esc(m.ask)}</i></div>`).join("")}</div><p class="rule">${esc(METHOD_RULE)}</p>`;
  else if(b==="pair"){const tg=clsTaught().map(p=>p.id),PL=STRONG_PAIRS.map((x,i)=>[x,i]).filter(([x])=>tg.includes(x.a)&&tg.includes(x.b)),cur=PL.find(([,i])=>i===V.clsPair)||PL[0];const e=cur?cur[0]:STRONG_PAIRS[0];const A=POEM(e.a),B=POEM(e.b);
    body=`<div class="row cls-top"><select class="inp" id="cls-pair" data-ch="clsPair" aria-label="Choose a pair">${(PL.length?PL:STRONG_PAIRS.map((x,i)=>[x,i])).map(([x,i])=>`<option value="${i}"${x===e?" selected":""}>P${POEM(x.a).n} ↔ P${POEM(x.b).n} · ${esc(x.idea)}</option>`).join("")}</select></div>
      <p class="bt">${esc(e.idea)}</p>${pairVenn(e.a,e.b)}<div class="side" style="font-size:1.15rem">${[A,B].map(p=>`<div><span class="mono">P${p.n} · ${esc(p.poet)}</span><b class="h3">${esc(p.title)}</b><p>${esc(p.idea)}</p><ul class="anch">${p.anchors.map(a=>`<li>“${esc(a[0])}”</li>`).join("")}</ul></div>`).join("")}</div><p class="cap">Productive difference: ${esc(e.diff)}</p>`}
  else if(b==="unseen"){const u=UNSEEN.find(x=>x.id===V.clsU)||UNSEEN[0],st=V.clsUs||0,F=u.first||[];
    const S2=(()=>{const s=UNSEEN_SETS.find(z=>!z.pending&&(z.a===u.id||z.b===u.id));if(!s)return null;const o=UNSEEN.find(z=>z.id===(s.a===u.id?s.b:s.a));return o?{model:s.model,q272:s.q272,pb:o}:null})();
    body=`<div class="row cls-top"><select class="inp" id="cls-u" data-ch="clsU" aria-label="Choose an unseen poem">${UNSEEN.map(x=>`<option value="${x.id}"${x.id===u.id?" selected":""}>${esc(x.title)} · ${esc(x.poet)}</option>`).join("")}</select></div>
      <div class="cls-un"><div class="cls-un-poem"><p class="bt">${esc(u.title)}</p><p class="cap">${esc(u.poet)}</p>${u.stanzas.map(z=>`<p class="cls-st">${z.map(esc).join("<br>")}</p>`).join("")}</div>
      <div class="cls-un-steps"><p class="kick">The Method, one step at a time</p><ol class="dn">${F.slice(0,st).map(f=>{const M=METHOD.find(m=>m.n===f.s)||{};return `<li><span><b>${esc(M.t||"Step "+f.s)}</b> ${esc(f.ask)}</span>${V.clsUa?`<span class="a">${esc(f.ans)}</span>`:""}</li>`}).join("")}</ol>
      <div class="row">${st<F.length?`<button type="button" class="btn pri" data-act="clsUNext">${st?"Next step":"Begin: step 1"}</button>`:`<span class="note">All six steps done. Now write the first sentence of a 28.1 answer.</span>`}${st?`<button type="button" class="btn" data-act="clsUA">${V.clsUa?"Hide model answers":"Show model answers"}</button>`:""}${(u.models||[]).length?`<button type="button" class="btn" data-act="clsUM">${V.clsUm?"Hide the model 28.1 paragraphs":"Model 28.1 paragraphs"}</button>`:""}${S2&&S2.model?`<button type="button" class="btn" data-act="clsU2">${V.clsU2?"Hide the 28.2 model":"Model 28.2 comparison"}</button>`:""}</div>
      ${V.clsUm?`<div class="cls-um">${u.models.map(x=>`<div><b>${esc(x.level)}${x.word?" · "+esc(x.word):""}</b><p>${esc(x.text)}</p></div>`).join("")}</div>`:""}
      ${V.clsU2&&S2&&S2.model?`<div class="cls-um"><div><b>28.2 · ‘${esc(u.title)}’ and ‘${esc(S2.pb.title)}’</b>${S2.q272?`<p class="note">${esc(S2.q272)}</p>`:""}<p>${esc(S2.model)}</p></div></div>`:""}</div></div>`}
  else if(b==="hinge"){const C=P.page.check;const i=(V.clsH||0)%Math.max(1,C.length),c=C[i];const hk=P.id+"."+i;if(c&&(!V.clsHo||V.clsHo.k!==hk))V.clsHo={k:hk,o:shuffle(c.o.map((_,j)=>j))};
    body=c?`<p class="kick">Hinge question ${i+1} of ${C.length} · ‘${esc(P.title)}’</p><p class="bt">${esc(c.q)}</p><ol class="cls-hinge" type="A">${V.clsHo.o.map((j,n)=>`<li class="${V.clsHa&&j===c.a?"right":""}"><b>${"ABCD"[n]}</b><span>${esc(c.o[j])}</span></li>`).join("")}</ol>
      <p class="note">Everyone shows a letter on their fingers or whiteboard at once. Then reveal.</p>
      <div class="row"><button type="button" class="btn pri" data-act="clsHA">${V.clsHa?"Hide the answer":"Reveal the answer"}</button><button type="button" class="btn" data-act="clsHN">Next question</button></div>${V.clsHa?`<p class="cls-why">${esc(c.why)}</p>`:""}`:`<p class="note">No questions for this poem yet.</p>`}
  else if(b==="debate"){const R=P.page.readings;
    body=R?`<p class="kick">Debate line · ‘${esc(P.title)}’</p><p class="bt">${esc(R.question)}</p>
      <div class="cls-line"><span>${esc(R.a.t)}</span><input type="range" min="0" max="10" step="1" value="${V.clsLine==null?5:V.clsLine}" data-in="clsLine" aria-label="Where does the class stand?"><span>${esc(R.b.t)}</span></div>
      <p class="note">Stand on the line, or move the marker to where the class sits. Then hear the strongest case for each end.</p>
      <div class="row"><button type="button" class="btn" data-act="clsDA">${V.clsDa?"Hide the cases":"Show both cases"}</button></div>
      ${V.clsDa?`<div class="side cls-cases">${["a","b"].map(k=>`<div><b class="h3">${esc(R[k].t)}</b><p>${esc(R[k].x)}</p><ul class="anch">${R[k].ev.map(q=>`<li>“${esc(q)}”</li>`).join("")}</ul></div>`).join("")}</div>`:""}`:`<p class="note">No debate written for this poem yet.</p>`}
  else if(b==="exit"){const W=P.whole||{};
    body=`<p class="kick">Exit ticket · ‘${esc(P.title)}’</p><div class="cls-321"><div><b>3</b><span>words for how the speaker feels, from start to end</span></div><div><b>2</b><span>quotations you would use, and the one word in each to zoom in on</span></div><div><b>1</b><span>question you still have about the poem</span></div></div>
      ${W.frame?`<p class="cls-frame">Or finish this sentence: <i>${esc(W.frame)}</i></p>`:""}
      <div class="row"><button type="button" class="btn" data-act="clsXA">${V.clsXa?"Hide a model":"Show a model"}</button></div>
      ${V.clsXa?`<div class="cls-why"><p><b>3:</b> ${P.page.turn.stanzas.map(s=>esc(s.tone)).slice(0,3).join(", ")}</p><p><b>2:</b> ${P.page.moments.filter(m=>m.must).slice(0,2).map(m=>`‘${esc(m.q)}’${m.k?` (zoom: ‘${esc(m.k)}’)`:""}`).join("; ")}</p><p><b>1:</b> ${esc(P.stretch||"Your own question.")}</p></div>`:""}`}
  else if(b==="model"){const Wr=P.page.write,M=Wr.models,k=Math.min(V.clsMk||0,Math.max(0,M.length-1)),x=M[k];
    body=x?`<p class="kick">Model paragraphs · ‘${esc(P.title)}’</p><p class="cls-mq">${esc(Wr.q)}</p>
      <div class="row">${M.map((y,j)=>`<button type="button" class="chip" data-act="clsMk" data-v="${j}" aria-pressed="${j===k}">Model ${y.k}</button>`).join("")}<button type="button" class="btn sm" data-act="clsMg">${V.clsMg?"Hide the grade":"Reveal the grade"}</button><button type="button" class="btn sm" data-act="clsMl">${V.clsMl?"Hide the labels":"Show what each sentence does"}</button></div>
      <div class="cls-model${V.clsMl?" ann":""}">${x.parts.map(pt=>`<p>${pt.s.map(z=>`<span class="sn">${esc(z[0])}${z[1]?`<span class="tag">${esc(z[1])}</span>`:""}</span>`).join(" ")}</p>`).join("")}</div>
      ${V.clsMg?`<p class="cls-why"><b>${esc(x.level)}${x.word?" · "+esc(x.word):""}</b>${k===0&&Wr.fix?`<br>To lift it: ${esc(Wr.fix)}`:""}</p>`:`<p class="note">Guess the grade first: what makes you think so? Then reveal.</p>`}`:`<p class="note">No model paragraphs for this poem yet.</p>`}
  else if(b==="essay"){const k=Math.min(V.clsEg||0,MODELS_B.length-1),m=MODELS_B[k],a=xAnnotate(m.text);
    body=`<p class="kick">Model essays · Section B · teacher-written</p><p class="cls-mq">${esc(m.q.replace(/\s*\([^)]*\)$/,""))}</p>
      <div class="row">${MODELS_B.map((y,j)=>`<button type="button" class="chip" data-act="clsEg" data-v="${j}" aria-pressed="${j===k}">${V.clsEh?"Essay "+"ABCD"[j]:"Grade "+esc(y.g)}</button>`).join("")}<button type="button" class="btn sm" data-act="clsEh">${V.clsEh?"Show the grades":"Hide the grades"}</button></div>
      <div class="row">${["AO1","AO2","AO3","CMP"].map(t=>`<button type="button" class="tog x-tg" data-t="${t}" data-act="xAo" data-k="${t}" aria-pressed="${!!V.xAo[t]}">${X_AO_NAME[t]}${a.counts[t]?` <b>${a.counts[t]}</b>`:""}</button>`).join("")}</div>
      <article class="model x-model cls-essay">${a.html}</article>
      <div class="row"><button type="button" class="btn" data-act="clsEl">${V.clsEl?"Hide":"What would lift it?"}</button></div>${V.clsEl?`<p class="cls-why"><b>Grade ${esc(m.g)}</b><br>${esc(m.lift)}</p>`:""}
      <p class="note">${esc(MODELS_NOTE)}</p>`}
  else if(b==="timer")body=`<p class="bt">Timer</p><div class="row cls-top">${[5,7,10,26,35,42,45].map(m=>`<button type="button" class="chip" data-act="clsMin" data-v="${m}" aria-pressed="${V.clsMin===m}">${m} min</button>`).join("")}</div><div class="tm">${clockHTML("cls",V.clsMin||10,"",true)}<svg class="tm-th" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 20C90 4 170 36 260 20S430 6 520 20S700 34 780 20S930 8 996 20"/></svg></div><p class="note">7 plan and 26 write for 28.1 · 42 for Section B · 45 for Section C: department figures.</p>`;
  const groups=[...new Set(BOARDS.map(x=>x[2]||"More"))];
  return `<header class="head cls-top"><p class="kick">For the board</p><h2 class="h2">Classroom</h2><p class="lede">Sized to read from the back of the room. Choose a poem once and every board follows it. Board mode hides everything else; press Escape to leave it.</p>
     <div class="row"><button type="button" class="btn pri" data-act="boardMode">Board mode</button><button type="button" class="btn" data-act="fullscreen">Full screen</button><button type="button" class="btn" data-act="clsCopy">Copy text</button><button type="button" class="btn" data-act="clsPrint">Print</button></div><details class="cls-read"${(V.clsT||[]).length?" open":""}><summary>We have read: ${(V.clsT||[]).length?`${clsTaught().length} of 15 poems`:"all fifteen poems"}</summary><div class="row" role="group" aria-label="Poems the class has read"><button type="button" class="chip" data-act="clsT" data-v="" aria-pressed="${!(V.clsT||[]).length}">All fifteen</button>${POEMS.map(p=>`<button type="button" class="chip" data-act="clsT" data-v="${p.id}" aria-pressed="${(V.clsT||[]).includes(p.id)}">${esc(p.title)}</button>`).join("")}</div><p class="note">Boards only offer the poems you tick, so nothing spoils a poem still to come.</p></details></header>
   <button type="button" class="btn sm board-exit" data-act="boardMode">Leave board mode</button>
   <div class="cls"><nav aria-label="Boards" class="cls-nav">${groups.map(g=>`<p class="cls-g">${esc(g)}</p>${BOARDS.filter(x=>(x[2]||"More")===g).map(([k,l])=>`<button type="button" data-act="clsB" data-v="${k}" aria-pressed="${b===k}">${l}</button>`).join("")}`).join("")}<p class="cls-g">On paper</p><button type="button" data-go="sheets">Sheets to print</button></nav><div class="board" id="board">${poemPick}${body}</div></div>`;
};
CH.clsP=t=>{V.clsP=t.value;V.clsQ=null;V.clsLens={};V.clsMk=0;V.clsMg=false;V.clsH=0;V.clsHa=false;V.clsDa=false;V.clsXa=false;V.dnA=false;S.lastPoem=t.value;save();rerender();const s=$("#cls-p");s&&s.focus()};
ACT.clsT=b=>{const v=b.dataset.v;let t=(V.clsT||[]).slice();if(!v)t=[];else if(t.includes(v))t=t.filter(x=>x!==v);else t.push(v);V.clsT=t;V.clsQ=null;V.clsH=0;V.clsHa=false;V.clsDa=false;V.clsXa=false;V.dnA=false;rerender()};
CH.clsU=t=>{V.clsU=t.value;V.clsUs=0;V.clsUa=false;V.clsUm=false;rerender()};
ACT.clsUM=()=>{V.clsUm=!V.clsUm;rerender()};ACT.clsU2=()=>{V.clsU2=!V.clsU2;rerender()};
ACT.clsEg=b=>{V.clsEg=+b.dataset.v;V.clsEl=false;rerender()};ACT.clsEh=()=>{V.clsEh=!V.clsEh;rerender()};ACT.clsEl=()=>{V.clsEl=!V.clsEl;rerender()};
ACT.clsLens=b=>{V.clsLens=V.clsLens||{};V.clsLens[b.dataset.k]=!V.clsLens[b.dataset.k];rerender()};
ACT.clsLensAll=()=>{const all=CLS_LENS.every(([k])=>(V.clsLens||{})[k]);V.clsLens={};if(!all)CLS_LENS.forEach(([k])=>V.clsLens[k]=true);rerender()};
ACT.clsUNext=()=>{V.clsUs=(V.clsUs||0)+1;rerender()};ACT.clsUA=()=>{V.clsUa=!V.clsUa;rerender()};
ACT.clsHA=()=>{V.clsHa=!V.clsHa;rerender()};ACT.clsHN=()=>{V.clsH=(V.clsH||0)+1;V.clsHa=false;rerender()};
ACT.clsDA=()=>{V.clsDa=!V.clsDa;rerender()};
ACT.clsMk=b=>{V.clsMk=+b.dataset.v;V.clsMg=false;rerender()};ACT.clsMg=()=>{V.clsMg=!V.clsMg;rerender()};ACT.clsMl=()=>{V.clsMl=!V.clsMl;rerender()};ACT.clsXA=()=>{V.clsXa=!V.clsXa;rerender()};
IN.clsLine=t=>{V.clsLine=+t.value};
ACT.clsB=b=>{V.cls=b.dataset.v;rerender()};
CH.clsQ=t=>{V.clsQ=t.value;rerender()};CH.clsPair=t=>{V.clsPair=+t.value;rerender()};
ACT.dnA=()=>{V.dnA=!V.dnA;rerender()};
ACT.clsMin=b=>{V.clsMin=+b.dataset.v;T={id:"cls",left:V.clsMin*60,running:false};rerender()};
ACT.boardMode=()=>{if(R.dataset.board!==undefined)delete R.dataset.board;else{R.dataset.board="";toast("Press Escape to leave board mode")}const e=document.activeElement;if(!e||!e.getClientRects().length){const x=$$("#main .bd-c button,#main .cls-board button,#main button").find(b=>b.getClientRects().length);x&&x.focus({preventScroll:true})}};
ACT.clsCopy=()=>{const b=$("#board");if(b)copyText(b.innerText.replace(/\n{3,}/g,"\n\n").trim())};
ACT.clsPrint=()=>{R.classList.add("print-board");setTimeout(()=>{try{window.print()}catch(e){toast("Printing isn’t available here: use your browser’s print option")}setTimeout(()=>R.classList.remove("print-board"),400)},60)};
ACT.fullscreen=()=>{const el=$("#board");try{const p=el.requestFullscreen?el.requestFullscreen():null;if(p&&p.catch)p.catch(()=>toast("Full screen isn’t available here: try Board mode"))}catch(e){toast("Full screen isn’t available here: try Board mode")}};

/* ---------- help ---------- */
/* How to use: three quick steps, a filter, and collapsible groups (laid out like Hereafter's guide). Each item can open its page. */
const HELP=[
 ["Start here",[
  ["Say who’s reading.","Choose Year 10 or 11 on the title page or in Settings. Year 10 hides timed tasks until you switch them on.",""],
  ["Show","sets how much is on the page: Must know, then + Useful, then + Stretch. It changes the sentence frames, how much help the explosion gives, which models you see and how essays are shaped. Nothing is hidden for good: more appears as you go up.",""],
  ["Step by step","(the button with the stairs) is a calmer route: one poem, five short steps, plain English, Hear it, sentence starters and three ticks per step. Press it again to return to the full site.","steps"],
  ["Settings","has quick set-ups (First time through, Revising, Plain and steady), Recall, First reading, text size, a colour overlay, Lighting (Daylight or Lamplight), line and letter spacing, High contrast, Bigger buttons and more.",""],
  ["The Menu","lists every page. On a computer the same pages run along the top.",""],
  ["Your trail","runs along the top of each page once you have opened two: the places you have just been. Tap one to go back to the same place on the page; Clear starts again.",""]]],
 ["Reading a poem",[
  ["Explode any line.","Tap ${IC.burst} beside a line, or on any quotation, to open the five lenses (meaning, imagery, feeling, the writer’s aims, links) with a model note for each. The arrows move through the poem without closing the box.","poems"],
  ["Read it slowly","gives you one stanza at a time beside the poem’s crayon picture, which is drawn as you read. The arrow keys turn the page. Tap a line to keep it.","slow.fol"],
  ["Keep a line.","Tap the hand ☞ beside a line, or Keep on a quotation, and it goes into My notebook with room for your own note.","book"],
  ["Reading tools","sit above each poem: Plain English, Words (dotted words have meanings), Notes in the margin, Patterns (a set of words traced through the poem), Rhyme, Time and Stresses.","poems"],
  ["First reading","opens a poem you haven’t studied as a cold read: title, poet and notes hidden, so you meet it as you would an unseen poem.","cold"],
  ["Beyond the lenses","sits under every explosion: what the line helps prove, the lines before and after it connects to, the method named, and an Into writing model. At Stretch it adds two readings and a question to argue.","poems"],
  ["Set it moving","plays each poem’s picture once, and says which line it is acting out.","poem.er"],
  ["Margins","shows two made-up earlier readers arguing about a line. Take a side and give a reason.","play.margins"],
  ["Who is speaking to whom?","puts the speaker and the other person on a small stage, and shows the words that prove where they stand.","play.stage"],
  ["Tap the beat","lets you tap the strong syllables of a few lines, hear them, and see what the rhythm does.","play.beat"],
  ["Readings","are labelled as readings. Under each key quotation, a second reading argues with the first: decide which has more evidence.","quotes"]]],
 ["Revising",[
  ["Recall","hides key words in quotations and covers answers on every page. Say it first, then tap to check.",""],
  ["Games","has every game in the guide: some to learn the lines, some to know the poems and some to judge the writing. Lines you miss come back in Review today after 1, 3, 7 and 14 days, and are listed under their poems at the bottom of the page.","recall"],
  ["By heart","takes one quotation and rubs out a few more words each time, until you can write it from memory.","play.heart"],
  ["Facing pages","puts any two poems side by side and draws a thread between the lines that answer each other.","face"],
  ["Images","gathers lines from different poems under sixteen headings (water, birds, hands …), so you can compare what each poet does with the same picture.","images"],
  ["Sorting the slips","is a new puzzle every day: sixteen lines, four hidden headings, the same for everybody.","play.slips"],
  ["Quotes","is the quotation bank, with Weigh the evidence (which line argues back?) and the Interpretation clinic (rewrite a sentence that says too much).","quotes"],
  ["Organisers","give one printable page per poem, or test yourself with the quotations hidden.","ko"],
  ["I have a test soon","is fifteen minutes: a Do Now, cover and recall, one model and one next step.","soon"],
  ["The revision planner","spaces every poem out before the exam: meet it, then pull it back from memory a few days later.","planner"],
  ["Resources","is a shelf of videos, websites, podcasts and practice, chosen by your teacher.","resources"],
  ["The timeline","puts the fifteen poets’ lives and the poems’ dates side by side, with the context that changes how a line reads.","timeline"]]],
 ["Writing and the exam",[
  ["The Method","is six steps for meeting any poem, from the surface down. Learn it on any of the fifteen, practise it with a worked example for each step, then time it.","method"],
  ["Write","has a practice question and a separate saved plan for each poem, sentence frames, model paragraphs at three grades, and Draft, revise, compare.","write"],
  ["The Exam room","has the paper at a glance, past and practice questions, four full model answers and grade routes.","exam"],
  ["Practise","is a set of short exercises for Section B: the poems to know best, a five-minute plan, choosing a partner, first sentences, building a paragraph, context, and marking an answer with its grade hidden. There is one for Section C too: 28.2 in ten minutes.","drills"],
  ["The poems to know best","shows which few poems to learn by heart, so that whichever poem is printed you have a partner for it.","drills.few"],
  ["The patchwork","has a patch for each poem. Choose its partner, write two quotations from memory, and it is sewn in. After two weeks the stitches loosen, so you know when to go back.","ready"],
  ["The day itself","has the evening before, the morning, your own finishing times and what to do if your mind goes blank. It prints.","examday"],
  ["Unseen","has practice pairs for Section C: question 28.1, then 28.2, and a timed mock.","unseen"],
  ["Unseen models","answer one unseen pair at grades 3, 5, 7 and 9, for both 28.1 and 28.2, with the marks tagged.","umodels"],
  ["The AO guide","explains what each assessment objective rewards, with examples from the anthology.","ao"]]],
 ["My notebook and Scrapbook",[
  ["My notebook","holds the lines you kept, the words you collected and your notes. It gathers every sentence you have typed in this guide under its poem, and shows your trail (pages you opened) and the seals you have earned.","book"],
  ["Your own poem","is number sixteen: borrow a move from one of the poets, write a few lines, draw the picture and print it.","sixteen"],
  ["Your bookplate","has your name and a drawing you choose. It is inside the cover, on the flyleaf.","play.flyleaf"],
  ["Scrapbook","is for making things: a blackout poem, a letter back to the poet, postcards. What you make is pasted in, and the secrets of the book are here too.","play"]]],
 ["For teachers",[
  ["Classroom","puts a board on the screen, sized for the back row: Do Now, Cold call, a big quotation, the explosion board, the turn, the Method, a pair, model paragraphs, model essays, an unseen poem, hinge questions, a debate line, an exit ticket, Method bingo and a timer. Choose a poem once and every board follows it.","classroom"],
  ["A whole lesson","runs fifty minutes in six steps on any poem or pair, with the right board, the clock and one instruction each time. The plan prints.","classroom.lesson"],
  ["Sheets to print","makes gap-fills, strips to cut up, a four-box page, a comparison page, cards and bingo for any poem.","sheets"],
  ["Class words","are three words that carry a poem and a set of tasks. Pupils type them on the title page to open the same work.","classroom.words"],
  ["Printing","works on any page from the browser: the toolbar and buttons are left out.",""],
  ["Board mode","hides everything except the board. Press Escape to leave it.","classroom"],
  ["For teachers","is in Step by step: a note for each step, then practical lesson moves for the whole guide.","steps.teachers"]]],
 ["Comfort and access",[
  ["Text and colour","Settings has four text sizes, a colour overlay with a strength slider, Lighting (Daylight or Lamplight), line and letter spacing, High contrast, Bigger buttons and Clear reading (a plainer font).",""],
  ["Reading ruler","is a band that follows your pointer down the page.",""],
  ["Calmer motion","turns the animations off. Your device’s reduced-motion setting does the same.",""],
  ["Hear it","reads a poem or a box aloud in a British English voice. Change its speed in Settings.",""]]],
 ["Your work",[
  ["Saving","Everything you keep, write or tick stays in this browser, on this device and at this web address.",""],
  ["Moving it","Settings › Save or move my work saves it all to one file. Open the site on another computer and bring the file in there.",""]]]];
const HELP_KEYS=[["/","Search everything"],["Esc","Close a box, or leave board mode"],["← →","Move between explosions"],["1 to 4","Choose an answer in a quiz"],["Enter","Go on to the next question"],["?","Open this guide"]];
/* How to use opens over the page you are on (as Hereafter's does), from the header, the Menu, Search or the ? key; old #help links open it too */
const helpHTML=()=>`<div class="dlg-top"><div><p class="kick">A short guide</p><h2 id="hp-title">How to use</h2><p class="note">Three things to do first, then everything else, folded away. Tap a heading to open it.</p></div><button type="button" class="x" data-act="closeHelp">Close</button></div>
  <ol class="hp-quick"><li><b>Choose your year and how much to show.</b> Year 10 or 11, then Must know, + Useful or + Stretch: on the title page, or in the bar at the top.</li><li><b>Pick a way in.</b> Each card on the title page opens one part; the Menu lists every page.</li><li><b>Make it comfortable.</b> Settings has quick set-ups, text size, a colour overlay and calmer motion.</li></ol>
  <label class="hp-search" for="hp-q"><span class="sr-only">Search this guide</span><input type="search" id="hp-q" class="inp" placeholder="Search this guide: explode, recall, overlay…" autocomplete="off"></label><p class="note hp-none" hidden>Nothing matches. Try a shorter word.</p>
  ${HELP.map(([g,items],i)=>`<details class="hp-g"${i===0?" open":""}><summary>${esc(g)} <span class="mono">${items.length}</span></summary><ul>${items.map(([h,t,go])=>`<li><b>${h}</b> ${t}${go?` <button type="button" class="hp-go" data-go="${go}">Open</button>`:""}</li>`).join("")}</ul></details>`).join("")}
  <details class="hp-g"><summary>Keyboard shortcuts <span class="mono">${HELP_KEYS.length}</span></summary><dl class="hp-keys">${HELP_KEYS.map(([k,v])=>`<div><dt>${k.split(" ").map(x=>`<kbd>${x}</kbd>`).join(" ")}</dt><dd>${v}</dd></div>`).join("")}</dl></details>
  <details class="hp-g hp-sec"><summary>Secrets</summary><p>The book hides ${D_FLY.length} secrets. The flyleaf, in the Scrapbook, has a rhyming clue for each one and shows which you have found.</p><button type="button" class="btn sm" data-go="play.flyleaf">Open the flyleaf</button></details>`;
document.addEventListener("input",ev=>{if(ev.target.id!=="hp-q")return;const q=ev.target.value.trim().toLowerCase();let any=false;
  $$("#hdlg .hp-g:not(.hp-sec)").forEach((d,i)=>{let n=0;$$("li,.hp-keys > div",d).forEach(li=>{const m=!q||li.textContent.toLowerCase().includes(q);li.hidden=!m;if(m)n++});d.hidden=!n;d.open=q?n>0:i===0;if(n)any=true});
  const s=$("#hdlg .hp-sec");if(s)s.hidden=!!q;const no=$("#hdlg .hp-none");if(no)no.hidden=any});
document.addEventListener("keydown",e=>{if(e.key==="?"&&!e.ctrlKey&&!e.metaKey&&!/input|textarea|select/i.test((document.activeElement||{}).tagName||"")){e.preventDefault();openHelp()}});
function openHelp(){const d=$("#hdlg");if(d.open)return;d.innerHTML=helpHTML();try{d.showModal()}catch(e){d.setAttribute("open","")}}
ACT.closeHelp=()=>{const d=$("#hdlg");if(d.open)d.close()};

