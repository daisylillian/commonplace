/* ================= CONTENT ADAPTER =================
   Content lives in src/content/ in the shape set out in docs/CONTENT-SCHEMA.md. The views (ported from the first
   edition of Commonplace) read a "card" layer and a "page" layer on each poem; this piece builds both from the content,
   so the views never need to know which file a field came from. Runs once, after every content file and before the views. */
const lineSpan=l=>{const s=String(l||"").split(/[,;]/)[0].trim();const m=s.match(/^(\d+)\s*[–-]\s*(\d+)$/);if(m){const a=[];for(let n=+m[1];n<=+m[2];n++)a.push(n);return a}return /^\d+$/.test(s)?[+s]:[]};
const firstSentence=t=>{t=String(t||"");const m=t.match(/^.*?[.!?](\s|$)/);return (m?m[0]:t).trim()};
const MODEL_K=["A","B","C","D"];
POEMS.sort((a,b)=>a.n-b.n);
POEMS.forEach(p=>{
  const W=p.whole||{},AO=p.ao||[],D=p.debate||{},M=p.model||{};
  p.life=p.life||"";p.pub=p.pub||"";
  p.anchors=(p.anchors||[]).map(a=>[a[0],String(a[1])]);
  p.text={stanzas:p.stanzas,glossary:p.gloss||{},gloss:p.para||[],source:p.source||"",rhyme:p.rhyme,tense:p.tense,stress:p.stress};
  /* the card layer */
  p.idea=W.idea||"";p.voice=W.voice||"";
  p.shape=((p.formfacts||[]).find(f=>/shape|structure/i.test(f[0]))||[,W.tone||""])[1];
  const ctx=AO.find(s=>s.ao==="AO3");p.context=ctx&&ctx.pts[0]?firstSentence(ctx.pts[0].t):"";
  p.pair=p.pairs&&p.pairs[0]?[p.pairs[0].w,p.pairs[0].idea]:null;
  p.stretch=D.q||"";p.brief=W.happens||"";
  /* the page layer */
  const moments=(p.explode||[]).map((e,i)=>({id:"m"+(i+1),q:e.q,l:String(e.l||""),ln:lineSpan(e.l),must:e.must!==false&&(e.must||i<4),heads:p.heads,methods:e.methods||[],
    lens:{m:e.m,i:e.i,f:e.f,a:e.a,l:e.k},rv:e.rv&&e.rv.a?e.rv:null,arg:e.arg||"",into:e.into||"",st:e.st||"",ann:e.ann||((e.methods||[])[0]?(e.methods||[]).slice(0,2).join(" · "):""),k:e.w||""}));
  const lev=d=>(ctx?ctx.pts:[]).filter(x=>(x.d||1)===d).map(x=>({t:x.h||"Context",x:x.t}));
  p.page={
    situation:{line:[W.happens,W.voice].filter(Boolean).join(" "),frame:W.frame||"The speaker is talking to … about … ."},
    turn:{stanzas:(p.tone||[]).map(t=>({tone:t.w,note:"",time:"line "+t.at,v:t.v,at:t.at})),turns:p.turn&&p.turn.l?[{line:p.turn.l,label:p.turn.w+(p.turn.why?": "+p.turn.why:"")}]:[]},
    form:{facts:p.formfacts||[],why:Object.assign({"4":"","56":"","7":"","89":""},p.formwhy||{})},
    moments,
    context:{must:lev(1),useful:lev(2),stretch:lev(3),portrait:null,onoff:p.onoff||null},
    readings:D.a?{question:D.q,a:{t:D.a.h,x:(D.a.pts||[]).join(" "),ev:D.a.ev||[]},b:{t:D.b.h,x:(D.b.pts||[]).join(" "),ev:D.b.ev||[]}}:null,
    pairs:(p.pairs||[]).map((x,i)=>({id:x.w,rank:["Strongest","Also strong","By contrast"][i]||"Another route",sim:x.sim||x.idea||"",diff:x.diff||"",frame:x.frame||""})),
    check:(p.mcq||[]).map(c=>({q:c.q,o:c.o,a:c.a,why:c.why||""})),
    write:{q:M.q||"",note:"Practice question in the AQA style. Not from a past paper.",partner:M.w||(p.pairs&&p.pairs[0]&&p.pairs[0].w),
      models:(M.paras||[]).map((x,i)=>({k:MODEL_K[i]||String(i+1),level:"Grade "+x.g,word:x.word||["Clear","Thoughtful","Convincing"][i]||"",shape:x.shape||(i?"Integrated":"Linked"),
        parts:[{h:"",s:x.s||(x.t?String(x.t).split(/(?<=[.!?])\s+/).map(t=>[t,""]):[])}]})),fix:M.fix||""},
    method:p.method||[]
  };
  if(p.id==="wwtp"&&typeof BYRON!=="undefined")p.page.context.portrait={cap:"Lord Byron, by Richard Westall, 1813. NPG 4243, © National Portrait Gallery, London."};
});
/* unseen poems: the first edition called the glosses `glossary` and the level `difficulty` */
UNSEEN.forEach(u=>{
  u.glossary=u.glossary||u.gloss||{};u.difficulty=u.difficulty||u.level||"";u.life=u.life||"";u.pub=u.pub||"";
  if(!u.situation&&u.first){const s2=u.first.find(x=>x.s===2);u.situation=s2?s2.ans:""}
  if(!u.turn||!u.turn.label){const s3=(u.first||[]).find(x=>x.s===3);const t=u.turn||{};u.turn={line:t.line||t.l||0,label:t.label||t.w||(s3?firstSentence(s3.ans):""),stanzas:t.stanzas||[]}}
  u.q271=u.q271||u.q1||"";
  if(!u.moments)u.moments=(u.explode||[]).map((e,i)=>({id:"m"+(i+1),q:e.q,l:String(e.l||""),ln:lineSpan(e.l),note:e.note||e.m||"",lens:{m:e.m,i:e.i,f:e.f,a:e.a,l:e.k},methods:e.methods||[],rv:e.rv&&e.rv.a?e.rv:null,arg:e.arg||"",into:e.into||"",st:e.st||"",k:e.w||""}));
  if(!u.models&&u.model1)u.models=u.model1.map(x=>({level:"Grade "+x.g,word:x.word||"",text:x.t}));
  if(!u.kin)u.kin=[];if(!u.kinWhy)u.kinWhy={};u.form=u.form||"";u.heads=u.heads||[];
});
UNSEEN_SETS.forEach(s=>{s.q272=s.q272||s.q2||"";s.model=s.model||s.model2||"";
  if(!s.methods){const g=(s.grid||[]).filter(r=>r&&r[0]);s.methods={A:g.map(r=>r[0]),B:g.map(r=>r[0])}}if(s.b==null||!UNSEEN.some(u=>u.id===s.b))s.pending=true});
/* names the first edition used */
const STRONG_PAIRS=PAIRS,LADDER_272=LADDER_C;
