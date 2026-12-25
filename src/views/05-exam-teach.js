/* ================= EXAM ROOM AND TEACHER VIEWS =================
   exam, pastq, models, routes, feedback, ko, teachers, resources.
   Work saved by these views lives under U.notes.pq.<id> (plans) and U.self (ticks), nowhere else.
   Data: EXAM, AOS, LADDER_*, PASTQ_*, HYPO_B, GRADE_ROUTES, FEEDBACK, MODELS_B, STRETCH (exam.js), TEACH, TEACH_RES (teachers.js), PUPIL_RES (resources.js). */

V.xq=V.xq||{poem:"",theme:"",kind:"all"};
V.xOpen=V.xOpen||{};
V.xPlan=V.xPlan||"B";
V.xGrade=V.xGrade||"5";
V.xAo=V.xAo||{AO1:true,AO2:true,AO3:true,CMP:false};
V.xTest=V.xTest||"off";

const xHead=(kick,title,lede)=>`<header class="head"><p class="kick">${kick}</p><h2 class="h2">${title}</h2><p class="lede">${lede}</p></header>`;
const X_EXAM_LINKS=[["exam","Exam room","Marks, timings, the three questions"],["drills","Practise","Short exercises for the comparison"],["ready","The patchwork","A partner ready for every poem"],["examday","The day itself","The evening before, and your timings"],["pastq","Past questions","Real and practice questions, with a plan scaffold"],["models","Model answers","One question, four grades"],["routes","Grade routes","Concrete moves, one grade at a time"],["feedback","Examiners say","What goes wrong and the fix"],["ko","Organisers","One page per poem"]];
const xLinks=cur=>`<nav class="x-links" aria-label="More in the exam room">${X_EXAM_LINKS.filter(l=>l[0]!==cur).map(l=>`<button type="button" class="x-link" data-go="${l[0]}"><b>${l[1]}</b><span>${l[2]}</span></button>`).join("")}</nav>`;
const xTape=(txt,tilt)=>`<span class="x-slip" style="--r:${tilt||-2}deg">${txt}</span>`;
const xPoemName=id=>{const p=POEM(id);return p?p.title:id};

/* ---------- exam room at a glance ---------- */
VIEWS.exam=()=>{
  const B=EXAM.B,C1=EXAM.C1,C2=EXAM.C2,C=EXAM.C;
  const plan=V.xPlan==="C"?C:B, tot=plan.split.reduce((n,x)=>n+x[1],0);
  const names=V.xPlan==="C"?["x-b1","x-b2","x-b3","x-b4","x-b5"]:["x-b1","x-b2","x-b3"];
  const q3=(t,rows)=>`<div class="x-qc"><h3>${t}</h3><dl>${rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl></div>`;
  return xHead("Paper 2 · Poetry","Exam room","Two sections and three questions: the anthology in Section B, unseen poems in Section C. Here is the whole shape.")+
  `<section class="home-sec"><p class="kick">The three questions</p>
   <div class="x-three">
    <div class="x-qcard x-t1"><span class="x-tape" aria-hidden="true"></span><p class="mono">Section B · anthology</p><p class="x-big">${B.marks}<small> marks</small></p>
      <p class="x-stem">${esc(B.stem)}</p><dl><dt>Poems</dt><dd>One named, one you choose</dd><dt>Marks</dt><dd>${esc(B.aos)}</dd><dt>Suggested time</dt><dd>${B.mins} minutes</dd></dl>
      <p class="note">Comparison is part of the task. AO3 (context) is worth 6.</p></div>
    <div class="x-qcard x-t2"><span class="x-tape" aria-hidden="true"></span><p class="mono">Section C · ${esc(C1.name)} · unseen</p><p class="x-big">${C1.marks}<small> marks</small></p>
      <p class="x-stem">${esc(C1.stem)}</p><dl><dt>Poems</dt><dd>One unseen poem</dd><dt>Marks</dt><dd>${esc(C1.aos)}</dd><dt>Suggested time</dt><dd>${C1.mins} minutes</dd></dl>
      <p class="note">No context marks. Read it, then argue about how it is made.</p></div>
    <div class="x-qcard x-t3"><span class="x-tape" aria-hidden="true"></span><p class="mono">Section C · ${esc(C2.name)} · unseen</p><p class="x-big">${C2.marks}<small> marks</small></p>
      <p class="x-stem">${esc(C2.stem)}</p><dl><dt>Poems</dt><dd>The first unseen poem and a second</dd><dt>Marks</dt><dd>${esc(C2.aos)}</dd><dt>Suggested time</dt><dd>${C2.mins} minutes</dd></dl>
      <p class="note">Methods only: how the poets write, not what they say.</p></div>
   </div>
   <p class="note">${esc(EXAM.numbering)} The timings are advice, not an AQA rule.</p></section>

   <section class="home-sec"><p class="kick">Minutes planner</p>
    <div class="x-plan"><div class="row"><span class="seg" role="group" aria-label="Which section">${segBtns("xPlan",V.xPlan,[["B","Section B · "+B.mins+" min"],["C","Section C · "+C.mins+" min"]])}</span></div>
     <div class="x-bar" role="img" aria-label="${plan.split.map(s=>s[0]+" "+s[1]+" minutes").join(", ")}">${plan.split.map((s,i)=>`<span class="${names[i]}" style="flex:${s[1]}"><b>${s[1]}</b></span>`).join("")}</div>
     <ol class="x-split">${plan.split.map((s,i)=>`<li class="${names[i]}"><b>${esc(s[0])}</b><span>${s[1]} min</span></li>`).join("")}</ol>
     <p class="note">${tot} minutes in all. Short on time? Shorten the writing, never the plan.</p>
     ${clockHTML("x-exam-"+V.xPlan,tot,"Practise it: one timer for the whole section",true)}</div></section>

   <section class="home-sec x-check"><p class="kick">Before you finish</p>
    <p class="note">Six questions to ask in the last few minutes, from what examiners reward. Tick them in your head, then fix the one that fails.</p>
    <ol class="list">${EXAM.check.map(c=>`<li>${esc(c)}</li>`).join("")}</ol></section>

   <section class="home-sec"><p class="kick">How the three differ</p>
    <div class="scrollx"><table class="t x-tab"><thead><tr><th></th><th>Section B</th><th>${esc(C1.name)}</th><th>${esc(C2.name)}</th></tr></thead><tbody>
     <tr><th scope="row">Poems</th><td>Anthology: 2, compared</td><td>Unseen: 1</td><td>Unseen: 2, compared</td></tr>
     <tr><th scope="row">Marks</th><td>${B.marks}</td><td>${C1.marks}</td><td>${C2.marks}</td></tr>
     <tr><th scope="row">AOs</th><td>${esc(B.aos)}</td><td>${esc(C1.aos)}</td><td>${esc(C2.aos)}</td></tr>
     <tr><th scope="row">Time</th><td>${B.mins} min</td><td>${C1.mins} min</td><td>${C2.mins} min</td></tr>
     <tr><th scope="row">Quotations</th><td>From memory</td><td>Poem is in front of you</td><td>Both poems in front of you</td></tr>
     <tr><th scope="row">The win</th><td>An argument that runs through both poems</td><td>A reading that follows the poem</td><td>Methods set side by side</td></tr>
    </tbody></table></div></section>

   <section class="home-sec"><p class="kick">What each objective asks</p>
    <div class="grid3">${AOS.map(a=>`<div class="box x-ao"><p class="mono">${esc(a.k)} · ${esc(a.h)}</p><p class="note">${esc(a.w)}</p><p>${esc(a.x)}</p></div>`).join("")}</div></section>

   <section class="home-sec"><p class="kick">Where next</p>${xLinks("exam")}</section>`;
};
ACT.xPlan=b=>{V.xPlan=b.dataset.v;rerender()};

/* ---------- past and practice questions ---------- */
function xBItems(){
  const past=PASTQ_B.map(q=>({id:"b"+q.y+"-"+q.poem,kind:"past",tag:q.series,q:q.q,poem:q.poem,unv:q.note==="unverified",partners:((POEM(q.poem)||{}).pairs||[]).map(x=>x.w)}));
  const hyp=HYPO_B.map(q=>({id:q.id,kind:"hyp",tag:"Practice "+q.id,q:q.q,poem:q.poem,partners:q.partners||[]}));
  return {past,hyp};
}
VIEWS.pastq=()=>{
  const f=V.xq,{past,hyp}=xBItems();
  const fits=it=>(!f.poem||it.poem===f.poem)&&(!f.theme||((POEM(it.poem)||{}).heads||[]).includes(f.theme));
  const showC=!f.poem&&!f.theme&&(f.kind==="all"||f.kind==="c");
  const P=(f.kind==="all"||f.kind==="past")?past.filter(fits):[],H=(f.kind==="all"||f.kind==="hyp")?hyp.filter(fits):[];
  const item=it=>{const p=POEM(it.poem),open=V.xOpen[it.id];
    return `<article class="x-pq${open?" on":""}"><button type="button" class="x-pqb" data-act="xPlanQ" data-id="${it.id}" aria-expanded="${!!open}">${emb(it.poem,"x-emb")}<span class="x-pqf"><b>${esc(qTopic(it.q))}</b><span>‘${esc(p.title)}’ · ${esc(it.tag)}</span></span><i aria-hidden="true"></i></button>
     ${open?`<div class="x-pqx"><p class="x-qt">${esc(it.q)}</p>${xScaffold(it)}<p><button type="button" class="link" data-go="poem.${it.poem}">Open ‘${esc(p.title)}’</button></p></div>`:""}</article>`};
  /* reported but unconfirmed papers sit in their own fold, so they are never read as AQA's wording */
  const unv=(L,html)=>L.length?`<details class="x-unv"><summary><span>Not yet confirmed</span><small>${L.length} reported paper${L.length===1?"":"s"}: the topic as reported after the exam, not AQA’s printed wording</small></summary><div class="x-pqs">${html}</div></details>`:"";
  const cqi=(q,i)=>{const id="c"+q.y+"-"+i,open=V.xOpen[id];
    return `<article class="x-pq${open?" on":""}"><button type="button" class="x-pqb" data-act="xPlanQ" data-id="${id}" aria-expanded="${!!open}"><span class="x-pqf"><b>${esc(qTopic(q.q))}</b><span>${q.poems.map(esc).join(" and ")} · ${esc(q.series)}</span></span><i aria-hidden="true"></i></button>
     ${open?`<div class="x-pqx"><p class="x-qt">${esc(q.q)}</p><p class="note">24 + 8 marks. 8-mark focus: ${esc(q.focus2)}.</p>`:""}
     ${open?`<div class="x-scaf"><p class="mono">Plan for 28.1</p><div class="grid2">${[["read","What happens, and who is speaking?"],["claim","My one-sentence answer to the question"],["pts","Three points, each with a short quotation and a method"]].map(r=>`<label>${esc(r[1])}${ta("notes.pq."+id+"."+r[0],"",3,r[1])}</label>`).join("")}</div></div></div>`:""}</article>`};
  const cAll=PASTQ_C.map((q,i)=>[q,i]),cq=cAll.filter(([q])=>q.note!=="unverified").map(([q,i])=>cqi(q,i)).join("")+unv(cAll.filter(([q])=>q.note==="unverified"),cAll.filter(([q])=>q.note==="unverified").map(([q,i])=>cqi(q,i)).join(""));
  return xHead("Section B and C","Past questions","The shape of the question stays the same; only the poem and the focus change. Plan one a week and your first move gets quicker.")+
  `<div class="filters">
    <div class="frow"><span class="lab">Show</span><span class="seg" role="group" aria-label="Kind of question">${segBtns("xKind",f.kind,[["all","All"],["past","Past, Section B"],["hyp","Practice"],["c","Past, Section C"]])}</span></div>
    <div class="frow"><span class="lab">Poem</span><select class="inp" id="x-poem" data-ch="xPoem" aria-label="Filter by poem"><option value="">Any poem</option>${POEMS.map(p=>`<option value="${p.id}"${p.id===f.poem?" selected":""}>P${p.n} ${esc(p.title)}</option>`).join("")}</select></div>
    <div class="frow"><span class="lab">Theme</span><span class="row">${[["","Any"]].concat(HEADS.map(h=>[h.k,h.name])).map(([k,l])=>`<button type="button" class="chip" data-act="xTheme" data-v="${k}" aria-pressed="${f.theme===k}">${esc(l)}</button>`).join("")}</span></div>
   </div>
   <p class="note x-n">${esc(PASTQ_NOTE)}</p>
   ${P.length?`<section class="home-sec"><p class="kick">Past papers · Section B</p><div class="x-pqs">${P.filter(it=>!it.unv).map(item).join("")}</div>${unv(P.filter(it=>it.unv),P.filter(it=>it.unv).map(item).join(""))}</section>`:""}
   ${H.length?`<section class="home-sec"><p class="kick">Practice questions · Section B</p><p class="note">${esc(HYPO_NOTE)}</p><div class="x-pqs">${H.map(item).join("")}</div></section>`:""}
   ${showC?`<section class="home-sec"><p class="kick">Past papers · Section C</p><p class="note">${esc(PASTQ_C_NOTE)}</p><div class="x-pqs">${cq}</div></section>`:""}
   ${(!P.length&&!H.length&&!showC)?`<div class="empty"><b>Nothing here</b>No question matches that poem and theme together. Try “Any” for one of them.</div>`:""}`;
};
/* the few words that change from question to question: what the poets present */
function qTopic(q){const m=String(q).match(/(?:present(?:ed|s)?|about|explores?|describes?|expresses?)\s+(.+?)(?:\s+in\s+(?:‘|this poem|the poem|one)|[?.](?:\s|$)|$)/i);const t=(m?m[1]:q).replace(/^the (?:poet|speaker)’s (feelings|attitudes?|thoughts)/,"$1");return t[0].toUpperCase()+t.slice(1)}
function xScaffold(it){
  const nm=xPoemName(it.poem),pk=getPath("notes.pq."+it.id+".pw")||"";
  const rows=[["focus","The focus, in my own words","What is this question really asking about?"],["a","Poem 1: ‘"+nm+"’","Two short quotations and what each does"],["b","Poem 2: my partner","Two short quotations and what each does"],["claim","My one-sentence answer","Both poems present … but …"]];
  const ps=it.partners.map(id=>({id,sim:((POEM(it.poem).pairs||[]).find(x=>x.w===id)||{}).sim||"",p:POEM(id)})).filter(x=>x.p);
  return `<div class="x-scaf"><p class="mono">Pick a partner</p>
   <div class="x-partners">${ps.map(x=>`<button type="button" class="x-pt" data-act="xPartner" data-id="${it.id}" data-v="${x.id}" aria-pressed="${pk===x.id}">${emb(x.id,"x-emb")}<span><b>${esc(x.p.title)}</b>${x.sim?`<small>${esc(x.sim)}</small>`:""}</span></button>`).join("")||`<p class="note">Use the Pairs page to choose.</p>`}</div>
   <p class="note">Test it: can you explain the focus in both poems, with two references each? If not, swap.${pk?` Chosen: <b>${esc(xPoemName(pk))}</b>.`:""}</p>
   <div class="grid2">${rows.map(r=>`<label>${esc(r[1])}${ta("notes.pq."+it.id+"."+r[0],r[2],3,r[1])}</label>`).join("")}</div></div>`;
}
ACT.xKind=b=>{V.xq.kind=b.dataset.v;rerender()};
CH.xPoem=t=>{V.xq.poem=t.value;rerender()};
ACT.xTheme=b=>{V.xq.theme=b.dataset.v;rerender()};
ACT.xPlanQ=b=>{const was=V.xOpen[b.dataset.id];V.xOpen={[b.dataset.id]:!was};rerender()};
ACT.xPartner=b=>{const p="notes.pq."+b.dataset.id+".pw";setPath(p,getPath(p)===b.dataset.v?"":b.dataset.v);save();rerender()};

/* ---------- model answers ---------- */
const X_AO_NAME={AO1:"AO1 · interpretation",AO2:"AO2 · methods",AO3:"AO3 · context",CMP:"Comparison"};
function xAnnotate(text){
  const counts={AO1:0,AO2:0,AO3:0,CMP:0};
  /* walk paragraph by paragraph so tags never straddle a break */
  return {html:text.split(/\n\s*\n/).map(par=>{
    const ps=par.split(/((?:\s?\[(?:AO[123]|CMP)\])+)/);let h="";
    for(let i=0;i<ps.length;i+=2){
      const s=ps[i],tg=(ps[i+1]||"").match(/AO[123]|CMP/g)||[];
      tg.forEach(t=>counts[t]++);
      if(!s.trim()&&!tg.length)continue;
      const on=tg.filter(t=>V.xAo[t]);
      h+=`<span class="x-s${on.length?" on":""}"${on.length?` data-t="${on[0]}"`:""}>${esc(s)}</span>${tg.map(t=>`<sup class="x-tag${V.xAo[t]?" on":""}" data-t="${t}">${t==="CMP"?"cmp":t.toLowerCase()}</sup>`).join("")}`;
    }
    return `<p>${h}</p>`}).join(""),counts};
}
VIEWS.models=()=>{
  const gs=MODELS_B.map(m=>m.g),m=MODELS_B.find(x=>x.g===V.xGrade)||MODELS_B[0],i=MODELS_B.indexOf(m),nx=MODELS_B[i+1];
  const a=xAnnotate(m.text),words=m.text.replace(/\[[A-Z0-9]+\]/g,"").split(/\s+/).filter(Boolean).length;
  return xHead("Section B · one question, four answers","Model answers","The same question answered at grades 3, 5, 7 and 9. Switch on the tags to see where each mark comes from.")+
  `<div class="qbox"><span class="mono">The question · ${esc(m.q.match(/\(([^)]+)\)$/)?m.q.match(/\(([^)]+)\)$/)[1]:"")}</span>${esc(m.q.replace(/\s*\([^)]*\)$/,""))}</div>
   <div class="filters x-mctl">
    <div class="frow"><span class="lab">Grade</span><span class="seg" role="group" aria-label="Choose a grade">${segBtns("xGrade",m.g,gs.map(g=>[g,"Grade "+g]))}</span></div>
    <div class="frow"><span class="lab">Highlight</span><span class="row">${["AO1","AO2","AO3","CMP"].map(t=>`<button type="button" class="tog x-tg" data-t="${t}" data-act="xAo" data-k="${t}" aria-pressed="${!!V.xAo[t]}">${X_AO_NAME[t]}${a.counts[t]?` <b>${a.counts[t]}</b>`:""}</button>`).join("")}</span></div>
   </div>
   <div class="x-two"><article class="model x-model" aria-label="Grade ${m.g} model"><div class="mh"><b>Grade ${m.g}</b><span class="chip">${words} words</span><span class="chip">${emb(m.poem,"x-emb sm")} ${esc(xPoemName(m.poem))} + ${esc(xPoemName(m.w))}</span></div>${a.html}</article>
   <aside class="x-lift">${xTape(nx?"What lifts it":"The ceiling",-2)}<p>${esc(m.lift)}</p>${nx?`<button type="button" class="btn sm pri" data-act="xGrade" data-v="${nx.g}">See grade ${nx.g}</button>`:""}</aside></div>
   <p class="note x-n">${esc(MODELS_NOTE)}</p>
   <section class="home-sec">${xLinks("models")}</section>`;
};
ACT.xGrade=b=>{V.xGrade=b.dataset.v;rerender()};

/* ---------- Section C model answers (MODELS_C, content/models-c.js): 28.1 and 28.2 at four grades ---------- */
VIEWS.umodels=()=>{
  if(!MODELS_C.length)return xHead("Section C","Unseen model answers","Coming soon.");
  const m=MODELS_C.find(x=>x.g===V.ucGrade)||MODELS_C[0],i=MODELS_C.indexOf(m),nx=MODELS_C[i+1],k=V.ucQ==="2"?"2":"1";
  const A=UN(m.a),B=UN(m.b),set=UNSEEN_SETS.find(s=>(s.a===m.a&&s.b===m.b)||(s.a===m.b&&s.b===m.a))||{};
  const text=k==="1"?m.t1:m.t2,a=xAnnotate(text),words=text.replace(/\[[A-Z0-9]+\]/g,"").split(/\s+/).filter(Boolean).length;
  const tags=k==="1"?["AO1","AO2"]:["AO2","CMP"];
  return xHead("Section C · two questions, four answers","Unseen model answers","The same unseen pair answered at grades 3, 5, 7 and 9: first 28.1 on one poem, then 28.2 comparing the two. Switch on the tags to see where each mark comes from.")+
  `<div class="filters x-mctl">
    <div class="frow"><span class="lab">Question</span><span class="seg" role="group" aria-label="Choose a question">${segBtns("ucQ",k,[["1","28.1 · 24 marks"],["2","28.2 · 8 marks"]])}</span></div>
    <div class="frow"><span class="lab">Grade</span><span class="seg" role="group" aria-label="Choose a grade">${segBtns("ucGrade",m.g,MODELS_C.map(x=>[x.g,"Grade "+x.g]))}</span></div>
    <div class="frow"><span class="lab">Highlight</span><span class="row">${tags.map(t=>`<button type="button" class="tog x-tg" data-t="${t}" data-act="xAo" data-k="${t}" aria-pressed="${!!V.xAo[t]}">${X_AO_NAME[t]}${a.counts[t]?` <b>${a.counts[t]}</b>`:""}</button>`).join("")}</span></div>
   </div>
   <div class="qbox"><span class="mono">${k==="1"?"28.1 · AO1 12 · AO2 12":"28.2 · AO2 only"}</span>${esc(k==="1"?(A.q271||""):(set.q272||""))}</div>
   <div class="row" style="margin:12px 0 14px">${A?`<button type="button" class="btn sm" data-act="u271Pick" data-u="${A.id}">Read ‘${esc(A.title)}’</button>`:""}${k==="2"&&B?`<button type="button" class="btn sm" data-go="u272">Read both on 28.2</button>`:""}</div>
   <div class="x-two"><article class="model x-model" aria-label="Grade ${m.g} model"><div class="mh"><b>Grade ${m.g}</b><span class="chip">${words} words</span><span class="chip">${esc(A?A.title:"")}${k==="2"&&B?" + "+esc(B.title):""}</span></div>${a.html}</article>
   <aside class="x-lift">${xTape(nx?"What lifts it":"The ceiling",-2)}<p>${esc(m.lift)}</p>${nx?`<button type="button" class="btn sm pri" data-act="ucGrade" data-v="${nx.g}">See grade ${nx.g}</button>`:""}</aside></div>
   <p class="note x-n">Teacher-written models, not AQA exemplars. Grade labels describe the quality of writing, not a guaranteed mark. Section C rewards AO1 and AO2 only: no context. Tags: [AO1] interpretation and evidence · [AO2] language, form and structure · [CMP] comparison.</p>`;
};
ACT.ucGrade=b=>{V.ucGrade=b.dataset.v;rerender()};
ACT.ucQ=b=>{V.ucQ=b.dataset.v;rerender()};
ACT.xAo=b=>{V.xAo[b.dataset.k]=!V.xAo[b.dataset.k];rerender()};

/* ---------- grade routes: a climbing ladder ---------- */
const xTickKey=(r,i)=>"gr."+r.from+"-"+r.to+"."+i;
VIEWS.routes=()=>{
  const rs=GRADE_ROUTES,steps=rs.map((r,n)=>{
    const done=r.moves.filter((_,i)=>U.self[xTickKey(r,i)]).length;
    return `<section class="x-rung" style="--n:${n}" ${n===2?'data-d="3"':n===1?'data-d="2"':""}><div class="x-rh"><span class="x-gr"><b>${esc(r.from)}</b><i aria-hidden="true">→</i><b>${esc(r.to)}</b></span><div><h3>${esc(r.title)}</h3><p class="mono">${done} of ${r.moves.length} moves tried</p></div></div>
     <ol class="x-moves">${r.moves.map((mv,i)=>`<li><label><input type="checkbox" data-ch="xTick" data-k="${xTickKey(r,i)}"${U.self[xTickKey(r,i)]?" checked":""}><span>${esc(mv)}</span></label></li>`).join("")}</ol>
     <div class="grid2 x-ba"><div class="x-bef"><p class="mono">Before</p><p>${esc(r.before)}</p></div><div class="x-aft"><p class="mono">After</p><p>${esc(r.after)}</p></div></div></section>`}).join("");
  return xHead("Section B","Grade routes","You do not jump a grade; you climb it one move at a time. Tick a move when you have used it in your own writing.")+
  `<div class="x-ladder">${steps}</div><p class="note x-n">${esc(LADDER_NOTE)}</p><section class="home-sec">${xLinks("routes")}</section>`;
};
CH.xTick=t=>{U.self[t.dataset.k]=t.checked?1:0;save();rerender()};

/* ---------- examiners say ---------- */
VIEWS.feedback=()=>{
  const row=(f,i)=>`<details class="slipd" data-d="${f.d}"><summary><span class="x2">✗ ${esc(f.x)}</span>${U.self["fb."+i]?'<span class="slip-me">mine</span>':""}</summary><p class="ok2">✓ ${esc(f.fix)}</p><label class="x-me"><input type="checkbox" data-ch="xTick" data-k="fb.${i}"${U.self["fb."+i]?" checked":""}><span>I have done this</span></label></details>`;
  const mine=FEEDBACK.filter((_,i)=>U.self["fb."+i]).length;
  return xHead("What the markers keep writing","Examiners say","Sixteen common slips. Say the fix, then open the row to check. Mark the ones you make, and fix those first.")+
  `<p class="note x-n">The Show switch at the top sets how many appear. Ticked so far: ${mine}.</p>
   <div class="slipl">${FEEDBACK.map(row).join("")}</div>
   <section class="home-sec" data-d="2"><p class="kick">Stretch: moves that mark you out</p>
    <div class="x-str">${STRETCH.map((s,i)=>`<div class="x-st" style="--r:${(i%3)-1}deg"><span class="x-tape" aria-hidden="true"></span><h4>${esc(s.t)}</h4><p>${esc(s.how)}</p></div>`).join("")}</div></section>
   <section class="home-sec">${xLinks("feedback")}</section>`;
};

/* ---------- knowledge organisers ---------- */
function xGap(q){let n=0;return q.split(" ").map(w=>{const c=w.replace(/[^A-Za-z’']/g,"");if(c.length>3){n++;if(n%2===0)return w.replace(/[A-Za-z’']+/,m=>"_".repeat(Math.min(m.length,9)))}return w}).join(" ")}
const xHide=(html,label)=>V.xTest==="off"?html:`<span class="x-t"><button type="button" class="x-cv" data-act="xRev" aria-label="Tap to check">${label}</button><button type="button" class="x-cx" data-act="xRev" hidden>${html}</button></span>`;
VIEWS.ko=(a)=>{
  const p=POEM(a);
  const picker=`<div class="x-kopick" role="group" aria-label="Choose a poem">${POEMS.map(q=>`<button type="button" class="x-kp" data-go="ko.${q.id}" aria-pressed="${q.id===a}" style="--pc:${esc(q.colour||"var(--navy)")}">${emb(q.id,"x-emb")}<b>${esc(q.title)}</b><small>P${q.n} · ${esc(q.poet.split(" ").pop())}</small></button>`).join("")}</div>`;
  if(!p)return xHead("One page per poem","Knowledge organisers","Pick a poem. You get one page you can print on a single sheet of A4, or test yourself on with the quotations hidden.")+picker+`<div class="empty"><b>Choose a poem</b>Its organiser will appear here.</div>`;
  S.lastPoem=p.id;
  const i=POEMS.indexOf(p),prev=POEMS[(i+14)%15],next=POEMS[(i+1)%15];
  const hide=V.xTest;
  const terms=(typeof TERMS!=="undefined"?TERMS.filter(t=>t.p===p.id):[]).slice(0,5);
  const methods=[...new Set((p.explode||[]).flatMap(e=>e.methods||[]))].slice(0,5);
  const ctx=(p.ao.find(s=>s.ao==="AO3")||{pts:[]}).pts.filter(x=>(x.d||1)===1).slice(0,2);
  const anchors=p.anchors.map(([q,l])=>`<li>${xHide(cover("“"+esc(q)+"”"),hide==="w"?esc(xGap(q)):"“…”")} <span class="mono">l.${esc(l)}</span></li>`).join("");
  const cv=(t,label)=>hide==="all"?xHide(t,label||"…"):t;
  return `<div class="x-kobar"><span class="seg" role="group" aria-label="Read or test">${segBtns("xTest",V.xTest,[["off","Read"],["q","Test: quotes"],["w","Test: gaps"],["all","Test: all"]])}</span><div class="row"><button type="button" class="btn sm" data-go="ko.${prev.id}">← ${esc(prev.title)}</button><button type="button" class="btn sm" data-go="ko.${next.id}">${esc(next.title)} →</button><button type="button" class="btn sm" data-go="words.${p.id}">Words to know</button><button type="button" class="btn sm pri" data-act="xPrint">Print this page</button></div></div>
  <details class="x-picker"${p?"":" open"}><summary>All fifteen organisers</summary>${picker}</details>
  <article class="x-ko" id="x-ko" style="--pc:${esc(p.colour||"var(--navy)")}" aria-label="Knowledge organiser: ${esc(p.title)}">
   <header class="x-koh"><div>${emb(p.id,"x-koemb")}</div><div><p class="mono">Knowledge organiser · P${p.n} of 15${hide!=="off"?" · test copy":""}</p><h2 class="x-kot">${esc(p.title)}</h2><p class="x-kop">${esc(p.poet)}, ${esc(p.life)} · first published ${esc(p.pub)}${p.book?" in <i>"+esc(p.book)+"</i>":""} · ${esc(p.era)}</p></div><div class="x-kohd">${hds(p.heads,true)}<small>${p.heads.map(k=>esc(HEAD(k).name)).join(" · ")}</small></div></header>
   <div class="x-kogrid">
    <section class="x-kob x-w2"><h3>In a sentence</h3><p>${cv(esc(p.whole.happens))}</p><p><b>Big idea:</b> ${cv(esc(p.whole.idea))}</p></section>
    <section class="x-kob"><h3>Anchor quotations</h3><ul class="x-qs">${anchors}</ul></section>
    <section class="x-kob"><h3>Form and structure</h3><dl>${p.formfacts.map(f=>`<dt>${esc(f[0])}</dt><dd>${cv(esc(f[1]))}</dd>`).join("")}</dl></section>
    <section class="x-kob"><h3>Tone and turn</h3><p>${cv(esc(p.whole.tone))}</p><p><b>The turn, line ${p.turn.l}:</b> ${cv("“"+esc(p.turn.w)+"” "+esc(p.turn.why))}</p></section>
    <section class="x-kob"><h3>Context that matters</h3>${ctx.map(c=>`<p><b>${esc(c.h||"Context")}.</b> ${cv(esc(c.t))}</p>`).join("")||"<p>Context for this poem is on its poem page.</p>"}</section>
    <section class="x-kob"><h3>Pairs well with</h3><ul class="x-pl">${(p.pairs||[]).slice(0,3).map(x=>`<li><b>${esc(xPoemName(x.w))}</b> ${cv(esc(x.idea))}</li>`).join("")}</ul></section>
    <section class="x-kob"><h3>Key terms</h3>${terms.length?`<dl>${terms.map(t=>`<dt>${esc(t.t)}</dt><dd>${cv(esc(t.d))}</dd>`).join("")}</dl>`:`<p>${methods.map(m=>`<span class="chip">${esc(m)}</span>`).join(" ")||"See the glossary."}</p>`}</section>
   </div>
   <footer class="x-kof">Commonplace · AQA Love and relationships · a revision aid, with readings labelled as readings</footer>
  </article>`;
};
ACT.xTest=b=>{V.xTest=b.dataset.v;rerender()};
ACT.xRev=b=>{const w=b.closest(".x-t");if(w)[...w.children].forEach(c=>{c.hidden=!c.hidden})};
ACT.xPrint=()=>{try{window.print()}catch(e){toast("Use your browser’s print option")}};

/* ---------- teachers ---------- */
/* Teacher notes live in one place on every site: Step by step's teacher notes (Daisy, 12 Dec 2026). The lesson moves that were
   this page now fold in there (sbTeachers calls teachMoves); #teachers opens that page. */
const teachMoves=()=>`<div class="x-jump" role="navigation" aria-label="Jump to a section">${TEACH.map(t=>`<button type="button" class="chip" data-act="xJump" data-k="${t.k}">${esc(t.h.split(":")[0])}</button>`).join("")}</div>
   <div class="x-tgrid">${TEACH.map((t,n)=>`<details class="x-tc" id="x-t-${t.k}"${n<2?" open":""}><summary><span class="x-tn">${n+1}</span><span><b>${esc(t.h)}</b><small>${esc(t.note||"")}</small></span></summary>
     <ul>${t.items.map(it=>`<li><b>${esc(it.t)}</b> ${esc(it.how)}</li>`).join("")}</ul></details>`).join("")}</div>
   ${TEACH_RES.map((g,n)=>`<section class="home-sec"><details class="x-tc x-tres"><summary><span class="x-tn">${["✂","☞","§","✳"][n]||"·"}</span><span><b>${esc(g.h)}</b><small>${esc(g.note||g.items.length+" ideas")}</small></span></summary>
    <div class="x-rcs">${g.items.map((it,i)=>`<article class="x-rc" style="--r:${((i+n)%3)-1}deg"><span class="x-tape" aria-hidden="true"></span><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p>${g.h.indexOf("AQA")===0?`<button type="button" class="btn sm" data-act="copy" data-t="${esc(it.t)}">Copy name</button>`:""}</article>`).join("")}</div></details></section>`).join("")}
   <section class="home-sec"><p class="kick">On this site</p><div class="row"><button type="button" class="btn sm" data-go="classroom">Classroom</button><button type="button" class="btn sm" data-go="ko">Print an organiser</button><button type="button" class="btn sm" data-go="pastq">Past questions</button><button type="button" class="btn sm" data-go="resources">Pupils’ resources</button></div></section>`;
VIEWS.teachers=()=>VIEWS.steps("teachers");
ACT.xJump=(b,ev)=>{ev.preventDefault();const d=document.getElementById("x-t-"+b.dataset.k);if(d){d.open=true;d.scrollIntoView({block:"start",behavior:S.calm?"auto":"smooth"})}};

/* ---------- resources: the pupils' shelf (PUPIL_RES, content/resources.js), laid out like Hereafter's ---------- */
const resURL=it=>it.url||(it.yt?(it.yt.indexOf("l:")===0?"https://www.youtube.com/playlist?list="+it.yt.slice(2):"https://www.youtube.com/watch?v="+it.yt.slice(2)):"");
const RES_ART={watch:'<rect x="14" y="20" width="92" height="56" rx="6"/><path d="M52 36l22 12-22 12z"/><path d="M40 84h40"/>',
  read:'<path d="M60 28c-12-8-30-9-44-5v52c14-4 32-3 44 5 12-8 30-9 44-5V23c-14-4-32-3-44 5zM60 28v52"/>',
  listen:'<path d="M22 64V54a38 38 0 0 1 76 0v10"/><rect x="16" y="60" width="16" height="24" rx="5"/><rect x="88" y="60" width="16" height="24" rx="5"/>',
  practise:'<path d="M30 16h50l14 14v58H30z"/><path d="M80 16v14h14"/><path d="M42 50l8 8 16-18M42 74h36"/>'};
const resArt=k=>`<svg class="rs-art" viewBox="0 0 120 100" aria-hidden="true" focusable="false"><g filter="url(#cp-crayon)">${RES_ART[k]||""}</g></svg>`;
function resItem(sh,it){const href=resURL(it),p=it.poem&&POEM(it.poem),lv=it.d3?' data-d="3"':it.d2?' data-d="2"':"";
  const tag=`${p?`<span class="chip">${esc(p.title)}</span>`:""}${it.d3?lvlChip(3):it.d2?lvlChip(2):""}`;
  if(sh.id==="watch"&&it.yt)return `<article class="rs-v"${lv}><a class="rs-screen" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${esc(it.t)} on YouTube (opens in a new tab)"><span class="rs-pb" aria-hidden="true"></span><span class="mono">${it.yt.indexOf("l:")===0?"Playlist":"Video"} · YouTube ↗</span></a><div class="rs-vi"><p class="mono">${esc(it.src||"")}</p><h4>${esc(it.t)}</h4><p>${esc(it.d||"")}</p><div class="row">${tag}</div></div></article>`;
  return `<li${lv}><a class="rs-row" href="${esc(href)}" target="_blank" rel="noopener noreferrer"><span><span class="mono">${esc(it.src||"")}</span><b>${esc(it.t)}</b><span class="rs-d">${esc(it.d||"")}</span></span><span class="rs-go" aria-hidden="true">↗</span></a><span class="row">${tag}</span></li>`}
/* the shelf's ways into this book: rows that open a page here, marked with the manicule */
function resHere(s){const H=s.here||[];if(!H.length)return "";
  return `<div class="rs-here"><p class="rs-here-h"><span aria-hidden="true">☞</span> In this book</p><ol class="rs-rows">${H.map(it=>`<li><button type="button" class="rs-row" data-go="${esc(it.go)}"><span><b>${esc(it.t)}</b><span class="rs-d">${esc(it.d)}</span></span><span class="rs-go" aria-hidden="true">→</span></button></li>`).join("")}</ol></div>`}
VIEWS.resources=()=>{
  const all=PUPIL_RES.reduce((n,s)=>n+s.items.length,0);
  return `<header class="head rs-head"><div><p class="kick">Beyond the book</p><h2 class="h2">Resources</h2><p class="lede">${all?"Videos, websites, podcasts and places to practise, chosen by your teacher. You don’t need all of it: start with one.":"Four ways to revise: something to watch, read, listen to or practise. For now each one opens a page in this book; videos and websites will join them when your teacher has chosen them."}</p></div>
    ${all?`<dl class="rs-stats">${PUPIL_RES.map(s=>`<div><dt>${s.items.length+(s.here||[]).length}</dt><dd>${esc(s.lab)}</dd></div>`).join("")}</dl>`:""}</header>
   ${all?`<nav class="rs-nav" aria-label="Shelves">${PUPIL_RES.map(s=>`<button type="button" class="chip" data-act="rsJump" data-k="${s.id}">${esc(s.lab)} <b>${s.items.length}</b></button>`).join("")}</nav>`:`<div class="rs-two">${PUPIL_RES.map(s=>`<section class="rs-pick">${resArt(s.id)}<h3>${esc(s.lab)}</h3><ol class="rs-rows">${(s.here||[]).map(it=>`<li><button type="button" class="rs-row" data-go="${esc(it.go)}"><span><b>${esc(it.t)}</b><span class="rs-d">${esc(it.d)}</span></span><span class="rs-go" aria-hidden="true">→</span></button></li>`).join("")}</ol></section>`).join("")}</div>`}
   ${!all?"":PUPIL_RES.map((s,n)=>`<section class="home-sec rs-sec" id="rs-${s.id}"><details class="rs-shelf"${s.items.length||n===0?" open":""}><summary>${resArt(s.id)}<span><span class="kick">${esc(s.lab)}</span><b>${esc(s.h)}</b><small>${s.items.length?`${s.items.length} ${s.items.length===1?"resource":"resources"}`:"Links coming soon"}${(s.here||[]).length?` · ${s.here.length} in this book`:""}</small></span></summary>
     <div class="rs-body"><p class="note">${esc(s.d)}</p>${s.items.length?(s.id==="watch"&&s.items.some(it=>it.yt)?`<div class="rs-vids">${s.items.map(it=>resItem(s,it)).join("")}</div>`:`<ol class="rs-rows">${s.items.map(it=>resItem(s,it)).join("")}</ol>`):`<p class="rs-soon">Your teacher will add ${esc(s.soon)} here.</p>`}${resHere(s)}</div></details></section>`).join("")}
   ${all?`<p class="note rs-fine">Links open in a new tab. Outside sites are not part of this book: tell your teacher if one has moved.</p>`:""}`;
};
ACT.rsJump=(b,ev)=>{if(ev)ev.preventDefault();const s=document.getElementById("rs-"+b.dataset.k);if(!s)return;const d=$("details",s);if(d)d.open=true;s.scrollIntoView({block:"start",behavior:S.calm?"auto":"smooth"})};
