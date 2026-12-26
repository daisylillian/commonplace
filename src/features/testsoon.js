/* =====================================================================
   I HAVE A TEST SOON (#soon): a fifteen-minute session for one poem, any poem, or the unseen.
   Four steps after choosing: a Do Now (five quick questions, about 4 minutes), cover and recall
   (four quotations, about 5), one model paragraph (about 3), and one next step (about 3).
   The session itself lives in V.soon; the only things kept are under U.notes.soon
   (last: what was revised and how it went; line: the pupil's own note for next time).
   ===================================================================== */
const SOON_STEPS=[["Do Now",4],["Cover and recall",5],["One model",3],["Next step",3]];
function soonNotes(){if(!U.notes.soon||typeof U.notes.soon!=="object")U.notes.soon={};return U.notes.soon}
const soonPick=a=>a[Math.floor(Math.random()*a.length)];
const soonStart=q=>{const w=q.split(" ");return w.slice(0,Math.min(3,Math.max(1,w.length-2))).join(" ")};
/* one Do Now question about poem p, of kind t */
function soonQ(p,t){const P=p.page;
  if(t==="mcq"&&P.check.length){const i=Math.floor(Math.random()*P.check.length),c=P.check[i];return {pid:p.id,q:c.q,a:c.o[c.a]+(c.why?". "+c.why:""),item:"chk."+p.id+"."+i}}
  if(t==="turn"&&p.turn&&p.turn.l)return {pid:p.id,q:`Where does ‘${p.title}’ turn? Give the line or the words.`,a:`Line ${p.turn.l}: ‘${p.turn.w}’. ${p.turn.why||""}`.trim()};
  if(t==="heads"&&p.heads&&p.heads.length)return {pid:p.id,q:`Which of the five big ideas does ‘${p.title}’ sit with most strongly?`,a:p.heads.map(k=>HEAD(k).name+" "+HEAD(k).sub).join("; ")+"."};
  if(t==="poet")return {pid:p.id,q:`Who wrote ‘${p.title}’, and roughly when?`,a:`${p.poet}, published ${p.pub}.`};
  const an=soonPick(p.anchors);return {pid:p.id,q:`Finish the line from ‘${p.title}’: “${soonStart(an[0].replace(/ \/ /g," "))} …”`,a:`“${an[0].replace(/ \/ /g," / ")}” (line ${an[1]})`}}
function soonNew(k){const Z={k,step:0,dn:[],shown:false,got:{},rc:{},qs:[],model:null};
  if(k==="uns"){
    const ms=shuffle(METHOD).slice(0,3);
    Z.dn=ms.map(m=>({q:`Step ${m.n} of the Method is ‘${m.t}’. What question does it ask?`,a:`${m.ask} ${m.q.split(". ")[0]}.`}))
      .concat(shuffle(PITFALLS).slice(0,2).map(x=>({q:`Examiners warn against this: “${x.x}” What should you do instead?`,a:x.fix})));
    Z.qs=METHOD.slice(0,6).map(m=>({cue:`Step ${m.n} · ${m.t}`,q:m.ask,method:true}));
    const us=UNSEEN.filter(u=>visible(u)&&u.models&&u.models.length);const u=us.length?soonPick(us):null;
    if(u)Z.model={u:u.id,q:u.q271,m:u.models[Math.min(S.show-1,u.models.length-1)]};
  }else{
    const one=POEM(k);
    if(one){Z.dn=shuffle(["mcq","turn","heads","poet","anchor"]).map(t=>soonQ(one,t));
      Z.qs=shuffle(one.anchors).slice(0,4).sort((x,y)=>parseInt(x[1])-parseInt(y[1])).map(a=>({pid:one.id,q:a[0],l:a[1]}))}
    else{const ps=shuffle(POEMS);Z.dn=ps.slice(0,5).map(p=>{const d=soonQ(p,soonPick(["mcq","turn","heads","anchor","anchor"]));if(d.item)d.q=`‘${p.title}’: ${d.q}`;return d});
      Z.qs=ps.slice(5,9).map(p=>{const a=soonPick(p.anchors);return {pid:p.id,q:a[0],l:a[1]}})}
    const mp=one||soonPick(POEMS.filter(p=>p.page&&p.page.write.models.length));const W=mp.page.write;
    Z.model={pid:mp.id,q:W.q,m:W.models[Math.min(S.show-1,W.models.length-1)],fix:W.fix};
  }
  V.soon=Z;return Z}
const soonName=k=>k==="uns"?"unseen poetry":k==="any"?"any of the fifteen":"‘"+POEM(k).title+"’";
function soonChoose(){const N=soonNotes(),L=N.last&&typeof N.last==="object"?N.last:null;
  return `${L&&(L.k==="uns"||L.k==="any"||POEM(L.k))?`<p class="d-soon-last">Last time: ${esc(soonName(L.k))}${L.score?`, ${esc(L.score)} first time`:""}.${N.line?` You wrote <span class="d-hand">“${esc(N.line)}”</span>`:""}</p>`:""}
  <h3 class="d-soon-h">What is the test on?</h3>
  <div class="d-soon-pick">
    <button type="button" class="d-soon-any" data-act="soonGo" data-k="any"><b>Any of the fifteen</b><span>A mixed Do Now across the anthology: good for Section B, when you don’t know which poem is printed.</span></button>
    <button type="button" class="d-soon-any un" data-act="soonGo" data-k="uns"><b>Unseen poetry</b><span>The Method, the traps examiners warn about, and one model answer.</span></button>
  </div>
  <p class="d-soon-or">Or one poem:</p>
  <div class="d-soon-poems">${POEMS.map(p=>`<button type="button" class="d-soon-p" data-act="soonGo" data-k="${p.id}">${emb(p.id)}<span><b>${esc(p.title)}</b><i>${esc(p.poet)}</i></span>${U.studied[p.id]?'<span class="d-soon-tick" aria-label="studied">✓</span>':""}</button>`).join("")}</div>`}
function soonBody(Z){const s=Z.step;
  if(s===1)return `<p class="d-soon-sub">Answer each one in your head or on paper first. Then reveal the answers and be honest with yourself.</p>
   <ol class="d-soon-dn">${Z.dn.map((d,i)=>`<li><p>${esc(d.q)}</p>${Z.shown?`<p class="d-soon-a">${esc(d.a)}</p><span class="seg d-soon-mk" role="group" aria-label="How did you do on question ${i+1}?">${segBtns("soonDn",Z.got[i]===undefined?"":Z.got[i],[[1,"Got it"],[0,"Not yet"]]).replace(/data-v=/g,`data-i="${i}" data-v=`)}</span>`:""}</li>`).join("")}</ol>
   <div class="row"><button type="button" class="btn${Z.shown?"":" pri"}" data-act="soonShow" aria-expanded="${Z.shown}">${Z.shown?"Hide the answers":"Reveal the answers"}</button></div>`;
  if(s===2)return `<p class="d-soon-sub">${Z.k==="uns"?"Say the six questions of the Method, in order. Tap to check each one.":"Say the whole quotation aloud from its first words. Then tap to check, and mark it."}</p>
   <ul class="d-soon-qs">${Z.qs.map((q,i)=>{const P=q.pid&&POEM(q.pid);const open=Z.rev[i];
     return `<li class="d-soon-q${Z.rc[i]===1?" ok":Z.rc[i]===0?" no":""}">${P?`<span class="d-soon-qe">${emb(P.id)}</span>`:""}<div>
      <p class="d-soon-cue">${q.method?esc(q.cue):`‘${esc(P.title)}’ · line ${esc(q.l)} · begins “${esc(soonStart(q.q.replace(/ \/ /g," ")))} …”`}</p>
      ${open?`<blockquote class="d-soon-bq">${q.method?esc(q.q):esc(q.q).replace(/ \/ /g,"<br>")}</blockquote>
        <div class="row"><span class="seg" role="group" aria-label="Did you know it?">${segBtns("soonRc",Z.rc[i]===undefined?"":Z.rc[i],[[1,"Knew it"],[0,"Not yet"]]).replace(/data-v=/g,`data-i="${i}" data-v=`)}</span>${P?keepBtn(P.id,q.q,q.l):""}</div>`
      :`<button type="button" class="cover d-soon-cover" data-act="soonRev" data-i="${i}">Say it, then tap to check</button>`}</div></li>`}).join("")}</ul>`;
  if(s===3){const M=Z.model;if(!M)return `<p class="d-soon-sub">No model is ready for this one yet.</p>`;
    if(M.u){const u=UN(M.u);return `<p class="d-soon-sub">Read it once, slowly. Notice where the writer puts the idea: first, before any quotation.</p>
      <p class="d-soon-mq"><b>28.1</b> ${esc(M.q)}</p><div class="d-soon-model"><p class="mono">‘${esc(u.title)}’ · ${esc(u.poet)} · ${esc(M.m.level)}${M.m.word?" · "+esc(M.m.word):""}</p><p>${esc(M.m.text)}</p></div>
      <p class="note">It is one model, not the only way: you could write a different, equally good answer.</p>`}
    const P=POEM(M.pid),m=M.m,ss=m.parts.flatMap(x=>x.s);
    return `<p class="d-soon-sub">Read it once, slowly. The notes in the margin say what each sentence is doing; that is the part to copy, not the words.</p>
     <p class="d-soon-mq"><b>Section B</b> ${esc(M.q)}</p>
     <div class="d-soon-model"><p class="mono">${esc(m.level)} · ${esc(m.word)}</p>${ss.map(([t,r])=>`<p class="d-soon-s"><span>${esc(t)}</span>${r?`<i class="d-hand">${esc(r)}</i>`:""}</p>`).join("")}</div>
     ${M.fix&&S.show<3?`<p class="note"><b>To lift it:</b> ${esc(M.fix)}</p>`:""}`}
  /* next step */
  const missQ=Z.dn.filter((d,i)=>Z.got[i]===0).map(d=>d.pid),missR=Z.qs.filter((q,i)=>Z.rc[i]===0);
  const weak=missR[0]||null,wp=weak&&weak.pid?POEM(weak.pid):(missQ[0]?POEM(missQ[0]):null);
  let next;
  if(Z.k==="uns")next=`<p class="d-soon-next"><b>Your next step:</b> ${missR.length?"the Method is not quite automatic yet. Read the six steps once more on the Method page, then try one":"the Method is in your head, so use it. Read one"} unseen poem cold, against the clock if you can.</p>
     <div class="row"><button type="button" class="btn pri" data-go="cold">Read a poem cold</button><button type="button" class="btn" data-go="method">The Method</button><button type="button" class="btn" data-go="hedging">Hedging bank</button></div>`;
  else if(wp)next=`<p class="d-soon-next"><b>Your next step:</b> go back to ‘${esc(wp.title)}’. ${weak?`Explode the line you missed, “${esc(weak.q.replace(/ \/ /g," / "))}”, then`:"Read it once aloud, then"} play the ransom note game to test it again tomorrow.</p>
     <div class="row"><button type="button" class="btn pri" data-go="poem.${wp.id}">Open ‘${esc(wp.title)}’</button>${weak?`<button type="button" class="btn" data-act="explode" data-p="${wp.id}" data-l="${parseInt(weak.l)||""}" data-q="${esc(weak.q)}">${IC.burst} Explode it</button>`:""}<button type="button" class="btn" data-go="play.ransom">Ransom note</button></div>`;
  else if(!Object.keys(Z.got).length&&!Object.keys(Z.rc).length)next=`<p class="d-soon-next"><b>Your next step:</b> you haven’t marked any answers yet, so there is nothing to go on. Go back to the four quotations: say each one, tap to check, then be honest.</p>
     <div class="row"><button type="button" class="btn pri" data-act="soonStep" data-n="2">Cover and recall</button></div>`;
  else next=`<p class="d-soon-next"><b>Your next step:</b> nothing slipped, so test yourself harder. Write one comparison paragraph from memory in ten minutes, with no notes open, then check it against the model.</p>
     <div class="row"><button type="button" class="btn pri" data-go="write">Write a paragraph</button><button type="button" class="btn" data-go="recall">Games</button></div>`;
  const tot=Z.dn.length+Z.qs.length,ok=Object.values(Z.got).filter(v=>v===1).length+Object.values(Z.rc).filter(v=>v===1).length;
  return `${Object.keys(Z.got).length+Object.keys(Z.rc).length?`<p class="d-soon-score">${dStars(ok,tot)}<span>${ok} of ${tot} first time</span></p>`:""}${next}
   <label class="d-soon-line"><span>One line for next time: what will you do first?</span><input type="text" class="inp" maxlength="140" autocomplete="off" data-store="notes.soon.line" value="${esc(soonNotes().line||"")}"></label>
   <p class="note">Kept in this browser, and shown when you next open this page.</p>`}
VIEWS.soon=(a)=>{
  if(a&&a!==(V.soon&&V.soon.k)&&(a==="any"||a==="uns"||POEM(a)))soonNew(a);
  if(!a)V.soon=null;
  const Z=V.soon;
  const head=`<header class="head d-soon-head"><p class="d-soon-kick d-hand">Fifteen minutes, one step at a time</p><h2 class="h2">I have a test soon</h2>
    <p class="lede">${Z?`Revising ${esc(soonName(Z.k))}. Four short steps: remember, recall, look at a model, then decide what to do next.`:"Choose what the test is on. Then four short steps: a Do Now, cover and recall, one model paragraph, and one next step."}</p></header>`;
  if(!Z)return head+soonChoose();
  if(!Z.rev)Z.rev={};
  if(!Z.step)Z.step=1;
  const dots=`<ol class="d-soon-dots" aria-label="The four steps">${SOON_STEPS.map((x,i)=>`<li><button type="button" class="${i+1===Z.step?"on":i+1<Z.step?"done":""}" data-act="soonStep" data-n="${i+1}" aria-current="${i+1===Z.step?"step":"false"}"><b>${i+1}</b> ${x[0]}</button></li>`).join("")}</ol>`;
  return head+`<div class="d-soon">
    <div class="d-soon-top">${dots}<div class="d-soon-clock">${clockHTML("soon",15,"",true)}</div></div>
    <section class="d-soon-card"><span class="d-tape" aria-hidden="true"></span>
      <h3 class="d-soon-h" id="d-soon-h" tabindex="-1">${Z.step}. ${SOON_STEPS[Z.step-1][0]} <small>about ${SOON_STEPS[Z.step-1][1]} minutes</small></h3>
      ${soonBody(Z)}
      <div class="row d-soon-nav"><button type="button" class="btn" data-act="soonStep" data-n="${Z.step-1}">${Z.step>1?"← Back":"← Choose again"}</button>${Z.step<4?`<button type="button" class="btn pri" data-act="soonStep" data-n="${Z.step+1}">Next: ${SOON_STEPS[Z.step][0]} →</button>`:`<button type="button" class="btn pri" data-act="soonAgain">Another fifteen minutes</button>`}</div>
    </section></div>`;
};
function soonFocus(){const h=$("#d-soon-h");if(h)h.focus({preventScroll:true});const c=$(".d-soon");if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView({block:"start"})}
ACT.soonGo=b=>{soonNew(b.dataset.k);go("soon."+b.dataset.k);if(!T||T.id!=="soon")T={id:"soon",left:900,running:false}};
ACT.soonStep=b=>{const n=+b.dataset.n,Z=V.soon;if(!Z)return;if(n<1){V.soon=null;go("soon");return}
  Z.step=Math.min(4,n);if(Z.step===4){const ok=Object.values(Z.got).filter(v=>v===1).length+Object.values(Z.rc).filter(v=>v===1).length,seen=Object.keys(Z.got).length+Object.keys(Z.rc).length;
    soonNotes().last={k:Z.k,at:new Date().toISOString().slice(0,10),score:seen?ok+" of "+(Z.dn.length+Z.qs.length):""};save()}
  rerender();soonFocus()};
ACT.soonShow=b=>{V.soon.shown=!V.soon.shown;rerender();const x=$('[data-act="soonShow"]');x&&x.focus()};
ACT.soonDn=b=>{const Z=V.soon,i=+b.dataset.i,v=+b.dataset.v;const first=Z.got[i]===undefined;Z.got[i]=v;const d=Z.dn[i];if(first&&d.item&&ITEMS[d.item])mark(d.item,v===1);rerender();const x=$(`[data-act="soonDn"][data-i="${i}"][data-v="${v}"]`);x&&x.focus()};
ACT.soonRev=b=>{const i=+b.dataset.i;V.soon.rev[i]=true;rerender();const x=$(`[data-act="soonRc"][data-i="${i}"]`);x&&x.focus()};
ACT.soonRc=b=>{const i=+b.dataset.i;V.soon.rc[i]=+b.dataset.v;rerender();const x=$(`[data-act="soonRc"][data-i="${i}"][data-v="${b.dataset.v}"]`);x&&x.focus()};
ACT.soonAgain=()=>{const k=V.soon?V.soon.k:"any";soonNew(k);V.soon.step=1;T={id:"soon",left:900,running:false};rerender();soonFocus()};
