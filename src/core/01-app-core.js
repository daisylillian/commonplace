const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const R=document.documentElement;
const POEM=id=>POEMS.find(p=>p.id===id);
const UN=id=>UNSEEN.find(u=>u.id===id);
const ANY=id=>POEM(id)||UN(id);
const HEAD=k=>HEADS.find(h=>h.k===k);
const SHOWNAME=["","Must know","Useful","Stretch"];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const DAY=864e5;

/* ---------- storage ----------
   Everything a pupil keeps lives in localStorage under cp- keys, one key per kind of work, so saved work
   (src/features/savedwork.js) can export, import and merge them. Settings: cp-set (one JSON object).
   Work: cp-u-<field>, one JSON value each (U_FIELDS). cp-ver and cp-sw-… are reserved for saved work. */
const U_FIELDS={saved:[],words:[],notes:{},ex:{},rc:{},studied:{},meth:{},plan:{},u271:{},u272:{},mock:{},bookNotes:{},self:{},sbs:{},eggs:[]};
function lsJSON(k){const v=lsGet(k);if(v==null||v==="")return undefined;try{return JSON.parse(v)}catch(e){return undefined}}
function load(){
  const o={S:lsJSON("cp-set")||{},U:{}};
  Object.keys(U_FIELDS).forEach(f=>{const v=lsJSON("cp-u-"+f);if(v!==undefined&&Array.isArray(v)===Array.isArray(U_FIELDS[f]))o.U[f]=v});
  /* the first edition kept everything in one key; bring it across once */
  const old=lsJSON("commonplace.v1");
  if(old&&typeof old==="object"){if(old.S&&!lsGet("cp-set"))o.S=old.S;if(old.U)Object.keys(U_FIELDS).forEach(f=>{if(o.U[f]===undefined&&old.U[f]!==undefined)o.U[f]=old.U[f]})}
  return o}
const STORED=load();
const S=Object.assign({show:1,year:"10",size:"m",ov:"off",ovA:45,clear:false,ruler:false,calm:false,theme:"auto",timed:null,chosen:false,rate:0.95,lastPoem:"wwtp",pg:"order",pv:"cards",first:false,reach:0,cn:true,wh:true,spacing:"normal",contrast:false,big:false},STORED.S||{});
/* settings are only ever short words, numbers or true/false: anything else (say, from an edited file) falls back to its default */
{const D0={show:1,year:"10",size:"m",ov:"off",ovA:45,theme:"auto",rate:0.95,lastPoem:"wwtp",pg:"order",pv:"cards"};Object.keys(S).forEach(k=>{const v=S[k];if(v!=null&&typeof v==="object"||typeof v==="string"&&!/^[\w.:-]{0,40}$/.test(v))S[k]=k in D0?D0[k]:null})}
delete S.aim;
const U=Object.assign(JSON.parse(JSON.stringify(U_FIELDS)),STORED.U||{});
Object.keys(U_FIELDS).forEach(f=>{if(!U[f]||typeof U[f]!=="object")U[f]=JSON.parse(JSON.stringify(U_FIELDS[f]))});
const SAVED_AS={};   /* what each key last held, so only changed keys are written */
function save(){
  const w=(k,v)=>{const s=JSON.stringify(v);if(SAVED_AS[k]!==s){if(lsSet(k,s))SAVED_AS[k]=s}};
  w("cp-set",S);Object.keys(U_FIELDS).forEach(f=>w("cp-u-"+f,U[f]))}
let svT=0;function saveSoon(){clearTimeout(svT);svT=setTimeout(save,300)}
function getPath(path){return path.split(".").reduce((o,k)=>o==null?o:o[k],U)}
function setPath(path,val){const ks=path.split(".");let o=U;for(let i=0;i<ks.length-1;i++){if(!o[ks[i]]||typeof o[ks[i]]!=="object")o[ks[i]]={};o=o[ks[i]]}o[ks[ks.length-1]]=val;saveSoon()}
const fid=path=>"f-"+path.replace(/[^\w-]/g,"-");
const ta=(path,ph,rows,label)=>`<textarea class="ta" id="${fid(path)}" data-store="${esc(path)}" rows="${rows||3}" placeholder="${esc(ph||"")}" aria-label="${esc(label||ph||"Your notes")}">${esc(getPath(path)||"")}</textarea>`;

/* view state kept in memory */
const V={pt:{},cold:{},hit:{},focus:{},exLvl:null,disp:false,game:null,cls:"donow",clsQ:"w9",clsPair:0,qf:{},tk:"",themeHead:"D",u272set:"s00",drill:"nt",coldPick:"",hideTitle:true,m:"learn",mPoem:"wwtp",u271:"voice",pairNamed:"wwtp",pairHead:"",showAllModels:{}};

/* ---------- icons ---------- */
const IC={
 m:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.1 9a3 3 0 1 1 4.7 2.5c-1 .7-1.8 1.3-1.8 2.7V15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><circle cx="12" cy="19" r="1.5" fill="currentColor"/></svg>',
 i:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',
 f:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/></svg>',
 a:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/></svg>',
 l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
 keep:'<svg viewBox="0 0 20 16" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M1.2 4.4h2.7v9.2H1.2Z"/><path d="M3.9 5.3C5.6 4.3 7.4 3.9 9.4 3.9h8.1a1.3 1.3 0 0 1 0 2.6h-4.3a1.2 1.2 0 0 1 0 2.4h-.6a1.15 1.15 0 0 1 0 2.3h-.5a1.1 1.1 0 0 1 0 2.2H6.6c-1.2 0-2-.3-2.7-.9M9.4 3.9c-.6 1.6.3 2.6 2.9 2.6"/></g></svg>',
 kept:'<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M1.2 4.4h2.7v9.2H1.2Z" fill="currentColor"/><path d="M3.9 5.3C5.6 4.3 7.4 3.9 9.4 3.9h8.1a1.3 1.3 0 0 1 0 2.6h-4.3a1.2 1.2 0 0 1 0 2.4h-.6a1.15 1.15 0 0 1 0 2.3h-.5a1.1 1.1 0 0 1 0 2.2H6.6c-1.2 0-2-.3-2.7-.9Z" fill="currentColor" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/><path d="M9.4 3.9c-.6 1.6.3 2.6 2.9 2.6M12.6 8.9h-1.4M12.3 11.2h-1.2" fill="none" style="stroke:var(--leaf)" stroke-width="1" stroke-linecap="round"/></svg>',
 hear:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2Z" fill="currentColor"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
 burst:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2v4.1M8 10.7v4.1M1.2 8h4.1M10.7 8h4.1M3.2 3.2l2.9 2.9M9.9 9.9l2.9 2.9M12.8 3.2 9.9 6.1M6.1 9.9l-2.9 2.9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/></svg>',
 stairs:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 21H18V6H14V10H10V14H6V18H2Z"/><path fill="currentColor" opacity=".55" d="M18 2H22V21H18Z"/></svg>'
};
const LENS=[
 ["m","Meaning","What does the language suggest?","This suggests …"],
 ["i","Imagery","What does it make you picture?","This makes me picture …"],
 ["f","Feeling","What tone, attitude or atmosphere?","The tone here is … because …"],
 ["a","Writer’s aims","Why might the poet write it this way?","The poet may want us to …"],
 ["l","Link","How does it connect to the whole poem, its context or another poem?","This links to … because …"]
];

/* ---------- text helpers ---------- */
function textOf(p){
  if(!p)return null;
  if(p.text)return p.text;
  if(p.stanzas)return {stanzas:p.stanzas,glossary:p.glossary||{},source:p.source};
  return null;
}
const visible=p=>!!textOf(p)&&p.rights!=="pending";
function allLines(p){const t=textOf(p);return t?t.stanzas.flat():[]}
const rightsBadge=p=>p.rights==="pending"?'<span class="badge pend">Permission pending</span>':p.rights==="pd"?'<span class="badge">Public domain</span>':"";
const hds=(arr,on)=>arr.map(k=>`<span class="hd${on?" on":""}" data-k="${k}" title="${esc(HEAD(k).name+" "+HEAD(k).sub)}">${k}</span>`).join("");
const pname=id=>{const p=ANY(id);return p?"‘"+p.title+"’":""};
/* the core layer needs no tag: only Useful and Stretch extras are marked */
const lvlChip=d=>d===1?"":`<span class="lvl">${SHOWNAME[d]}</span>`;

/* ---------- speech ---------- */
let VOICE=null;
function pickVoice(){try{const v=speechSynthesis.getVoices();VOICE=v.find(x=>/en[-_]GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}catch(e){}}
if("speechSynthesis" in window){try{pickVoice();speechSynthesis.addEventListener("voiceschanged",pickVoice)}catch(e){}}
function speak(text){
  if(!("speechSynthesis" in window)){toast("Reading aloud isn’t available in this browser");return}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(!VOICE)pickVoice();if(VOICE)u.voice=VOICE;u.lang=VOICE?VOICE.lang:"en-GB";u.rate=S.rate||.95;
    u.onend=u.onerror=()=>{$("#speaking").hidden=true};$("#speaking").hidden=false;speechSynthesis.speak(u)}catch(e){$("#speaking").hidden=true}
}
let toastT=0;
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true},2200)}
/* undo for the removals pupils regret: a kept line, a cleared blackout page (memory only, the last one) */
function toastUndo(msg,act){act=act||"undoKeep";const t=$("#toast");t.innerHTML=esc(msg)+` <button type="button" class="t-undo" data-act="${act}">Undo</button>`;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true;V.undoKeep=null;V.undoBo=null},6000)}
function copyText(txt){try{navigator.clipboard.writeText(txt).then(()=>toast("Copied"),()=>toast("Select the text and copy it"))}catch(e){toast("Select the text and copy it")}}

/* ---------- timers (one at a time) ---------- */
let T=null;
const fmt=s=>{s=Math.max(0,s|0);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
function clockHTML(id,mins,label,always){
  const run=T&&T.id===id;const left=run?T.left:mins*60;
  return `<div class="row${always?"":" timed"}"><span class="clock${left<60&&run?" low":""}" data-clock="${id}">${fmt(left)}</span><button class="btn sm" data-act="tStart" data-id="${id}" data-m="${mins}">${run&&T.running?"Pause":(run&&T.left<mins*60?"Resume":"Start")} timer</button><button class="btn sm" data-act="tReset" data-id="${id}" data-m="${mins}">Reset</button>${label?`<span class="note">${esc(label)}</span>`:""}</div>`;
}
setInterval(()=>{if(!T||!T.running)return;T.left--;$$(`[data-clock="${T.id}"]`).forEach(c=>{c.textContent=fmt(T.left);c.classList.toggle("low",T.left<60)});if(T.left<=0){T.running=false;toast("Time");$$(`[data-act="tStart"][data-id="${T.id}"]`).forEach(b=>b.textContent="Start timer")}},1000);

/* ---------- recall: items and spaced review ---------- */
const ITEMS={};
function buildItems(){
  /* every poem feeds every game; ids carry the poem so the review queue knows where each came from */
  POEMS.forEach(p=>{const P=p.page,L=allLines(p);
    P.moments.forEach((m,i)=>{const id="wp."+p.id+"."+i;ITEMS[id]={id,type:"which",q:m.q,l:m.l,ans:p.id,must:m.must}});
    L.forEach((t,i)=>{if(i<L.length-1){const id="fl."+p.id+"."+(i+1);ITEMS[id]={id,type:"finish",q:t,ans:L[i+1],n:i+1,p:p.id}}});
    P.moments.forEach(m=>{if(m.k&&new RegExp("(^|[^A-Za-z’'])"+escRe(m.k)+"($|[^A-Za-z’'])").test(m.q)){const id="gap."+p.id+"."+m.id;ITEMS[id]={id,type:"gap",q:m.q,l:m.l,word:m.k,must:m.must,p:p.id}}});
    P.check.forEach((c,i)=>{const id="chk."+p.id+"."+i;ITEMS[id]=Object.assign({id,type:"mcq",p:p.id},c)});
    p.text.stanzas.forEach((s,i)=>{const id="fls."+p.id+"."+i;ITEMS[id]={id,type:"first",s:i,p:p.id}});
  });
}
function mark(id,ok){const r=U.rc[id]||{b:0,d:0,w:0,n:0};r.n++;if(ok){r.b=Math.min(r.b+1,4)}else{r.b=0;r.w++}r.d=Date.now()+[0,1,3,7,14][r.b]*DAY;U.rc[id]=r;saveSoon()}
const dueItems=()=>Object.keys(U.rc).filter(id=>ITEMS[id]&&U.rc[id].d<=Date.now()).map(id=>ITEMS[id]);
const notYet=()=>Object.keys(U.rc).filter(id=>ITEMS[id]&&U.rc[id].w>0&&U.rc[id].b<=1).map(id=>ITEMS[id]);

/* ---------- pairing ---------- */
const pairInfo=(a,b)=>STRONG_PAIRS.find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));
const routeInfo=(a,b)=>ROUTES.find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));
function rankPartners(a,head){
  const A=POEM(a);
  return POEMS.filter(p=>p.id!==a).map(B=>{
    let s=0;const why=[];const sp=pairInfo(a,B.id),rt=routeInfo(a,B.id);
    if(sp){s+=6;why.push("one of the six strong pairs")}
    if(rt){s+=4;why.push("a less obvious pair, with plenty to argue about")}
    if((A.pair&&A.pair[0]===B.id)||(B.pair&&B.pair[0]===a)){s+=2;if(!sp)why.push("suggested on the poem card")}
    if(head){const x=A.mx[head],y=B.mx[head];if(y===0){s-=4}else{s+=x+y;why.push(`${y===2?"a strong":"a partial"} route for ${HEAD(head).name.toLowerCase()}`)}}
    const shared=A.heads.filter(k=>B.heads.includes(k));s+=shared.length;
    const meth=BY_METHOD.filter(r=>r.items.some(i=>i[0]===a)&&r.items.some(i=>i[0]===B.id)).map(r=>r.m);s+=meth.length*.5;
    return {p:B,s,why,sp,rt,meth,shared};
  }).sort((x,y)=>y.s-x.s);
}

/* ---------- settings ---------- */
const HOST_THEME=R.getAttribute("data-theme");
const timedOn=()=>(S.timed===null||S.timed===undefined)?S.year==="11":!!S.timed;
const OVC={off:"transparent",cream:"#FFF1BF",peach:"#FFD2AE",rose:"#FFC3D0",mint:"#C4EFD2",blue:"#BCDDF7",lavender:"#DCCAF5",grey:"#CFCFCF"};
function applySettings(){
  R.dataset.show=S.show;R.dataset.year=S.year;R.dataset.timed=timedOn()?"on":"off";R.dataset.size=S.size;
  if(S.clear)R.dataset.read="clear";else delete R.dataset.read;
  if(S.spacing==="wide"||S.spacing==="wider")R.dataset.spacing=S.spacing;else delete R.dataset.spacing;
  if(S.contrast)R.dataset.contrast="high";else delete R.dataset.contrast;
  if(S.big)R.dataset.tap="large";else delete R.dataset.tap;
  if(S.calm)R.dataset.calm="";else delete R.dataset.calm;if(S.present)R.dataset.present="";else delete R.dataset.present;
  if(S.recall)R.dataset.recall="";else delete R.dataset.recall;
  if(S.illum&&(U.eggs||[]).includes("x.illum"))R.dataset.illum="";else delete R.dataset.illum;
  if(S.theme==="auto"){if(HOST_THEME)R.setAttribute("data-theme",HOST_THEME);else R.removeAttribute("data-theme")}else R.setAttribute("data-theme",S.theme);
  const o=$("#overlay"),on=S.ov!=="off"&&OVC[S.ov];o.hidden=!on;if(on){o.style.setProperty("--ov",OVC[S.ov]);o.style.setProperty("--ov-a",String(S.ovA/100))}
  $("#ruler").hidden=!S.ruler;
  drawTools();save();
}
document.addEventListener("pointermove",e=>{if(S.ruler){$("#ruler").style.top=(e.clientY-23)+"px"}},{passive:true});

/* ---------- bar ---------- */
const SHOWTIP=["","The core layer: plain English, guided help and sentence frames","Adds useful notes, icon prompts and the upgrade models","Everything: stretch notes, readings in debate and thesis-led frames"];
const showBtns=()=>[[1,"Must know"],[2,"+ Useful"],[3,"+ Stretch"]].map(([v,l])=>`<button type="button" data-act="setShow" data-v="${v}" aria-pressed="${S.show===v}" title="${SHOWTIP[v]}">${l}</button>`).join("");
const segBtns=(act,cur,opts)=>opts.map(([v,l])=>`<button type="button" data-act="${act}" data-v="${v}" aria-pressed="${String(cur)===String(v)}">${l}</button>`).join("");

const SHOWHINT={1:"The core first.",2:"More notes, more models.",3:"Argue about it."};
const SRCH_IC=`<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12.8 12.8 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
/* redrawing the toolbar keeps your place in an open Settings panel (on a phone it used to jump to the top; Daisy, 12 Dec 2026) */
function drawTools(){const dp=$("#disp-panel"),sy=dp?dp.scrollTop:0;drawToolsNow();const d2=$("#disp-panel");if(d2&&sy)d2.scrollTop=sy}
function drawToolsNow(){
  const t=$("#tools");const inSteps=!!(ROUTE&&ROUTE.v==="steps");
  t.innerHTML=`
  <span class="grp"><span class="lab" id="lab-show">Show</span><span class="seg" role="group" aria-labelledby="lab-show">${showBtns()}</span><span class="showhint">${SHOWHINT[S.show]}</span></span>
  <button type="button" class="tog s7" id="t-steps" data-act="stepsBtn" aria-pressed="${inSteps}" title="${inSteps?"Leave Step by step for the full site":"A calmer route through Paper 2 poetry, for pupils working towards a 4"}">${IC.stairs}Step by step</button>
  <span class="sp"></span>
  <span class="grp"><span class="lab" id="lab-yr">Class</span><span class="seg" role="group" aria-labelledby="lab-yr">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span></span>
  <button type="button" class="tog" id="t-present" data-act="tglS" data-k="present" aria-pressed="${!!S.present}" title="Larger text for the board">Present</button>
  <button type="button" class="tog" id="t-recall" data-act="setRecall" aria-pressed="${!!S.recall}" title="Hide key words and answers so you can test yourself">Recall</button>
  <button type="button" class="tog srch" data-act="openSearch" title="Search every poem, quotation and term" aria-keyshortcuts="/">${SRCH_IC}<span>Search</span><kbd aria-hidden="true">/</kbd></button>
  <span class="disp"><button type="button" class="tog" data-act="toggleDisp" aria-expanded="${V.disp}" aria-controls="disp-panel">Settings</button>${V.disp?dispPanel():""}</span>
  <button type="button" class="tog" data-go="help" title="Every tool, explained">How to use</button>
`;
  fitHint();fitPanel();
  const mt=$("#mobtools");if(mt)mt.innerHTML=`<button type="button" class="tog s7" data-act="stepsBtn" aria-pressed="${inSteps}">${IC.stairs}Step by step</button><button type="button" class="tog" data-act="setRecall" aria-pressed="${!!S.recall}" data-rc>Recall</button><button type="button" class="tog srch" data-act="openSearch" aria-label="Search">${SRCH_IC}</button>`;
}
/* the hint after Show shows only while the whole toolbar fits on one row, so it never pushes How to use onto a second row (as in the sister books) */
function fitHint(){const t=$("#tools"),h=t&&$(".showhint",t);if(!h)return;h.classList.remove("hint-off");if(!h.offsetWidth)return;
  const tops=[...t.children].filter(e=>e.offsetWidth&&e.offsetHeight>4).map(e=>e.getBoundingClientRect().top);if(Math.max(...tops)-Math.min(...tops)>16)h.classList.add("hint-off")}
/* when Settings sits near the left edge (the toolbar wrapped, on tablets), its panel opens rightwards instead of off the page; it is never taller than the space below it */
function fitPanel(){const p=$("#disp-panel");if(!p)return;p.style.left=p.style.right=p.style.maxHeight="";if(getComputedStyle(p).position==="fixed")return;
  const r=p.getBoundingClientRect();if(r.left<8){p.style.right="auto";p.style.left=(8-p.parentElement.getBoundingClientRect().left)+"px"}
  const room=innerHeight-r.top-12;if(r.top>0&&r.height>room)p.style.maxHeight=Math.max(240,room)+"px"}
addEventListener("resize",()=>{fitHint();fitPanel()},{passive:true});
try{document.fonts&&document.fonts.ready.then(()=>{fitHint();fitPanel()})}catch(e){}
/* the tabs: one row, grouped like Hereafter's (the poems · the unseen · writing and the exam · your book and the classroom) */
const TABS=[[["poems","Poems","The fifteen poems, each with its full page"],["pairs","Pairs","Which poems to compare, and how"],["themes","Themes","The five heads, and an index of shared images"],["quotes","Quotes","Every must-know quotation, to explode and keep"],["ko","Organisers","A one-page knowledge organiser for each poem"],["recall","Games","Quizzes and your review queue"]],
 [["unseen","Unseen","Section C: the practice poems in pairs"],["cold","Read cold","Meet a poem with nothing but the words"]],
 [["method","The Method","Six steps for any poem"],["write","Write","Plan and write a Section B answer"],["exam","Exam room","Past questions, model answers, grade routes"],["ao","AO guide","What earns marks"]],
 [["book","My notebook","The lines and words you have kept"],["play","Scrapbook","Things to make, and things hidden"],["classroom","Classroom","For teachers: boards for the front of the room"]]];
const TABOF={poem:"poems",toolkit:"unseen",u271:"unseen",u272:"unseen",hedging:"unseen",pitfalls:"unseen",mock:"unseen",umodels:"unseen",pastq:"exam",models:"exam",routes:"exam",feedback:"exam"};
const ABOUT_LINKS=[["help","How to use","Every tool, in ten lines"],["steps.teachers","For teachers","Teacher notes, lesson ideas and the boards"],["resources","Resources","Videos and links"]];
const tabsHTML=menu=>TABS.map(g=>g.map(([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}"${menu?"":` title="${t}"`}>${l}${menu?`<small>${t}</small>`:""}</button>`).join("")).join(menu?"":`<span class="tsep" aria-hidden="true"></span>`);
/* the games have #play.… addresses but live on the Games page; these few belong to the Scrapbook */
const SCRAPS=["blackout","card","cert","flyleaf","who"];
function syncTabs(r){const cur=r.v==="play"&&r.a&&!SCRAPS.includes(r.a)?"recall":TABOF[r.v]||r.v;$$("[data-tab]").forEach(b=>b.setAttribute("aria-current",String(b.dataset.tab===cur)));const mb=$("#menu-btn");if(mb){const t=$(`#tabs [data-tab="${cur}"]`);$(".mb-now",mb).textContent=t?t.textContent:r.v==="home"?"Title page":r.v==="steps"?"Step by step":""}}
/* the Menu (Hereafter's): Title page, then one folding group per tab group; each time it opens, the group holding the current page is open and the rest are shut */
const MENU_GROUPS=["Learn the poems","The unseen","Writing and the exam","Yours"];
const mItem=([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}">${l}<small>${t}</small></button>`;
const mGroup=(i,name,items)=>`<div class="mg"><button type="button" class="mg-h" id="mg-h-${i}" data-act="mgTog" aria-expanded="false" aria-controls="mg-l-${i}">${name}</button><div class="mg-l" id="mg-l-${i}" role="group" aria-labelledby="mg-h-${i}" hidden>${items.map(mItem).join("")}</div></div>`;
const menuHTML=()=>`<button type="button" class="ntab m-top" data-tab="home" data-go="home">Title page</button>`+TABS.map((g,i)=>mGroup(i,MENU_GROUPS[i]||"More",g)).join("")+mGroup(TABS.length,"About the book",ABOUT_LINKS);
function mgSet(g,on){const h=g&&g.querySelector(".mg-h"),l=g&&g.querySelector(".mg-l");if(!h||!l)return;h.setAttribute("aria-expanded",String(on));l.hidden=!on}
function mgOpenCurrent(){const m=$("#menu");if(!m)return;const cur=m.querySelector('.mg [aria-current="true"]'),gc=cur&&cur.closest(".mg");m.querySelectorAll(".mg").forEach((g,i)=>mgSet(g,gc?g===gc:i===0))}
function closeMenu(){const m=$("#menu");if(m&&!m.hidden){m.hidden=true;$("#menu-btn").setAttribute("aria-expanded","false")}}
function stepsGo(){if(ROUTE.v==="steps")go(V.full||"home");else go("steps"+(U.sbs.last&&SB_IDS.includes(U.sbs.last)?"."+U.sbs.last:""))}
function syncBar(r){const on=r.v==="steps";$$('[data-act="stepsBtn"]').forEach(b=>{b.setAttribute("aria-pressed",String(on));b.title=on?"Leave Step by step for the full site":"A calmer route through Paper 2 poetry, for pupils working towards a 4"});if(!on)V.full=r.key}
const RECALL_BAN=`<p class="recall-ban"><b>Recall is on.</b> Key words are hidden and answers are covered: say it first, then tap to check. <button type="button" data-act="setRecall">Turn it off</button></p>`;
function dispPanel(){
  return `<div class="disp-panel" id="disp-panel">
   <div class="dp-top"><span class="dp-t">Settings</span><button type="button" class="btn sm" data-act="toggleDisp">Done</button></div>
   <div class="dp-g"><span class="dp-h">Quick set-ups</span><div class="row">${[["first","First time through","Year 10, Must know, First reading on"],["revise","Revising","Year 11, + Useful, timed tasks on"],["plain","Plain and steady","Clear reading, calmer motion"]].map(([k,l,t])=>`<button type="button" class="btn sm" data-act="preset" data-k="${k}" title="${t}">${l}</button>`).join("")}</div><p class="note">Each one changes only what it says. You can change anything afterwards.</p></div>
   <div class="dp-g"><span class="dp-h">Who’s reading</span><span class="seg" role="group" aria-label="Year group">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span></div>
   <div class="dp-g"><span class="dp-h">How much help</span><div class="row dp-tg">
     <button type="button" class="tog" data-act="setRecall" aria-pressed="${!!S.recall}" title="Hide key words and answers so you can test yourself">Recall</button>
     <button type="button" class="tog" data-act="setTimed" aria-pressed="${timedOn()}" title="Show timers, the timed Method and the mock">Timed tasks</button>
     <button type="button" class="tog" data-act="tglS" data-k="first" aria-pressed="${S.first}" title="Poems you have not studied open as a cold read, with notes hidden">First reading</button>
     <button type="button" class="tog" data-act="tglS" data-k="cn" aria-pressed="${S.cn}" title="A short note above poems about violence, control or grief">Content notes</button>
     <button type="button" class="tog" data-act="tglS" data-k="wh" aria-pressed="${S.wh}" title="A dotted line under hard words in the notes: press one for its meaning">Word help</button></div>
     <p class="note">Recall hides key words and covers answers. First reading opens each poem you haven’t studied as a cold read, so you meet it as an unseen first.</p></div>
   <div class="dp-g"><span class="dp-h">How it looks</span>
   <div class="disp-row"><span class="lab">Text size</span><span class="seg" role="group" aria-label="Text size">${segBtns("setSize",S.size,[["s","A−"],["m","A"],["l","A+"],["xl","A++"]])}</span></div>
   <div class="disp-row"><span class="lab">Line and letter spacing</span><span class="seg" role="group" aria-label="Line and letter spacing">${segBtns("setSpacing",S.spacing||"normal",[["normal","Normal"],["wide","Wide"],["wider","Wider"]])}</span></div>
   <div class="disp-row"><span class="lab" id="lab-ov">Colour overlay</span><span class="ov-sw" role="group" aria-labelledby="lab-ov">${Object.keys(OVC).map(k=>`<button type="button" data-act="setOv" data-v="${k}" aria-pressed="${S.ov===k}" aria-label="${k} overlay" title="${k}" style="--sw:${OVC[k]}"></button>`).join("")}</span>
     <label class="row" for="ov-str"><span class="lab">Strength</span><input type="range" id="ov-str" data-in="ovStr" min="10" max="100" step="5" value="${S.ovA}" ${S.ov==="off"?"disabled":""}><output class="mono">${S.ovA}%</output></label></div>
   <div class="disp-row"><span class="lab">Lighting</span><span class="seg" role="group" aria-label="Lighting">${segBtns("setTheme",S.theme,[["auto","Auto"],["light","Daylight"],["dark","Lamplight"]])}</span></div>${(U.eggs||[]).includes("x.illum")?`<div class="disp-row"><span class="lab">Found every secret</span><button type="button" class="tog" data-act="tglS" data-k="illum" aria-pressed="${!!S.illum}" title="Gold leaf on the page: your reward for the flyleaf">Illuminated</button></div>`:""}
   <div class="row dp-tg">
     <button type="button" class="tog" data-act="tglS" data-k="present" aria-pressed="${!!S.present}" title="Larger text for the board">Present</button>
     <button type="button" class="tog" data-act="tglS" data-k="big" aria-pressed="${!!S.big}" title="Larger tap targets">Bigger buttons</button>
     <button type="button" class="tog" data-act="tglS" data-k="contrast" aria-pressed="${!!S.contrast}" title="Black and white, stronger colours, no paper texture">High contrast</button>
     <button type="button" class="tog" data-act="tglS" data-k="clear" aria-pressed="${S.clear}" title="Plainer font, larger text">Clear reading</button>
     <button type="button" class="tog" data-act="tglS" data-k="ruler" aria-pressed="${S.ruler}" title="A band that follows your pointer">Reading ruler</button>
     <button type="button" class="tog" data-act="tglS" data-k="calm" aria-pressed="${S.calm}" title="Turn off animation">Calmer motion</button>
   </div>
   <div class="disp-row"><span class="lab">Hear it: speed</span><span class="seg" role="group" aria-label="Reading speed">${segBtns("setRate",S.rate,[[0.8,"Slower"],[0.95,"Normal"],[1.1,"Faster"]])}</span></div></div>
   <div class="dp-g"><span class="dp-h">Your work</span><div class="row"><button type="button" class="btn sm" data-sw-open>Save or move my work</button></div><p class="note">Your work stays in this browser. Save it to a file to take it to another computer.</p></div>
   <div class="dp-g"><span class="dp-h">About the book</span><div class="row">${ABOUT_LINKS.map(([v,l])=>`<button type="button" class="btn sm" data-go="${v}">${l}</button>`).join("")}</div></div>
  </div>`;
}

/* ---------- routes ---------- */
const VIEWS={},AFTER={};
const SECTION={exam:"exam",pastq:"exam",models:"exam",routes:"exam",feedback:"exam",ko:"anth",teachers:"",resources:"",play:"anth",home:"",poems:"anth",poem:"anth",pairs:"anth",themes:"anth",quotes:"anth",recall:"anth",write:"anth",ao:"anth",unseen:"uns",cold:"uns",u271:"uns",u272:"uns",toolkit:"uns",hedging:"uns",pitfalls:"uns",mock:"uns",umodels:"uns",method:"meth",steps:"step",book:"book",classroom:"cls",help:""};
const SUB={
 exam:[["exam","Exam room"],["pastq","Past questions"],["models","Model answers"],["routes","Grade routes"],["feedback","Examiners say"]],
 uns:[["unseen","The bank"],["cold","Read cold"],["u271","28.1: one poem"],["u272","28.2: compare two"],["toolkit","Toolkit"],["hedging","Hedging bank"],["pitfalls","Pitfalls"],["umodels","Models"],["mock","Mock"]]
};
const SECS=[["anth","poems","Anthology"],["uns","unseen","Unseen"],["meth","method","The Method"],["exam","exam","Exam room"],["book","book","My commonplace book"]];
let LASTVIEW=false,LASTKEY="",ROUTE={v:"home",a:"",b:""};
function parse(){let h="";try{h=decodeURIComponent((location.hash||"").replace(/^#/,""))}catch(e){h=""}h=h||"home";const [v,a,b]=h.split(".");return {v:VIEWS[v]?v:"home",a:a||"",b:b||"",key:h}}
function go(h){if(h==="help"){openHelp();return}if((location.hash||"").replace(/^#/,"")===h)render(false);else location.hash=h}
/* phrase headings (cross-site set B): the first page heading in PHRASES becomes its kicker, and the phrase the heading */
/* the index entry beside a page's name: “Of memory; see also Quotations”, as a commonplace book was indexed (src/content/index-heads.js) */
function ixEntry(t){const X=typeof INDEX_HEADS!=="undefined"?INDEX_HEADS[t]:null;if(!X)return "";
  return `<p class="ix-of"><i data-d="2">${esc(X.of)}.</i> <span class="ix-see">See also ${X.see.map(([v,l])=>`<button type="button" class="link" data-go="${v}">${esc(l)}</button>`).join(", ")}</span></p>`}
function cpPhrase(html){const P=typeof PHRASES!=="undefined"?PHRASES:{};let done=false;
  return html.replace(/<p class="kick">([^]*?)<\/p>(\s*)<h2 class="h2">([^<]*)<\/h2>/,(m,k,sp,t)=>{const ph=P[t.trim()];if(!ph||done)return m;done=true;
    const keep=/^(Section|Paper)\b/.test(k.replace(/<[^>]*>/g,""))?" · "+k:"";return `<p class="kick">${t.trim()}${keep}</p>${ixEntry(t.trim())}${sp}<h2 class="h2 has-ph" data-place="${t.trim()}">${ph}</h2>`})}
/* a redraw replaces the page's HTML, which would drop the keyboard back to the top: remember the control that was in use, and return to it
   (or to its neighbour of the same kind, or to the page's heading) unless the action has already moved the focus somewhere better */
const fAttrs=el=>[...el.attributes].filter(a=>/^data-/.test(a.name)).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join("");
function focusWas(){const e=document.activeElement,m=$("#main");if(!e||e===document.body||!m||!m.contains(e))return null;const t=e.tagName.toLowerCase(),d=fAttrs(e),act=e.dataset.act?`${t}[data-act="${CSS.escape(e.dataset.act)}"]`:"",of=s=>[...m.querySelectorAll(s)].indexOf(e);
  let c=null;try{c=/^(textarea|input)$/.test(t)?[e.selectionStart,e.selectionEnd]:null}catch(x){}
  return {id:e.id,sel:d?t+d:"",at:d?of(t+d):0,act,actAt:act?of(act):0,c}}
function focusBack(k){if(!k||document.activeElement&&document.activeElement!==document.body)return;const m=$("#main"),ok=x=>x&&x.isConnected&&!x.disabled&&x.getClientRects().length?x:null,nth=(s,i)=>{if(!s)return null;const L=[...m.querySelectorAll(s)];return ok(L[i])||ok(L[0])};
  const e=ok(k.id&&document.getElementById(k.id))||nth(k.sel,k.at)||nth(k.act,k.actAt);if(e){e.focus({preventScroll:true});if(k.c&&k.c[0]!==null)try{e.setSelectionRange(k.c[0],k.c[1])}catch(x){}return}
  const h=ok($("#main #sh-msg"))||ok($("#main h2"))||m;if(h){if(!h.hasAttribute("tabindex"))h.tabIndex=-1;h.focus({preventScroll:true})}}
function render(keep){
  if(location.hash==="#help"){try{history.replaceState(null,"","#"+(LASTKEY||"home"))}catch(e){}setTimeout(openHelp,0);if(LASTKEY)return}
  const r=parse();const same=r.key===LASTKEY;const y=window.scrollY;
  if(!same&&T&&!keep&&ROUTE.v!==r.v){T.running=false}
  ROUTE=r;LASTKEY=r.key;
  let html="";try{html=VIEWS[r.v](r.a,r.b)}catch(e){console.error(e);html='<div class="empty"><b>Something went wrong</b>This page could not be drawn. Try the title page.</div>'}
  try{html=cpPhrase(html)}catch(e){console.error(e)}
  /* the way back sits on the same line as the page's small label, so the page itself starts higher */
  html=html.replace(/<p class="d-back[^"]*">(<button[^]*?<\/button>)<\/p>\s*<header class="head"><p class="kick">/,'<header class="head has-back"><p class="kick">$1 ');
  html=html.replace(/‘Sonnet 29 – ‘I think of thee!’’/g,"‘Sonnet 29 – “I think of thee!”’");
  if(S.recall&&!["steps","classroom","help"].includes(r.v))html=RECALL_BAN+html;
  const fw=keep||same?focusWas():null,moved=!fw&&LASTVIEW&&!!focusWas();LASTVIEW=true;
  $("#main").innerHTML=`<div class="view${keep||same?" still":""}" id="v-${r.v}">${html}</div>`;
  subnav(r);syncBar(r);
  if(r.v==="steps")V.sbFrom=r.key;else if(r.v==="home")V.sbFrom=null;
  {const pl=$("#sbpill");if(pl)pl.hidden=!(r.v!=="steps"&&V.sbFrom)}
  syncTabs(r);closeMenu();
  try{foldPanels(r);foldSecs(r);flipWatch()}catch(e){console.error(e)}
  try{AFTER[r.v]&&AFTER[r.v](r.a,r.b)}catch(e){console.error(e)}
  try{crumbs(r)}catch(e){console.error(e)}
  try{pageNext(r)}catch(e){console.error(e)}
  setStick();
  if(keep||same){window.scrollTo(0,y);const w=$(".d-win,.al-done,.up-own");if(w&&!V.won&&!w.closest(".d-tied")){const q=w.getBoundingClientRect();if(q.top<130||q.bottom>innerHeight)window.scrollTo(0,Math.max(0,q.top+scrollY-(innerHeight-Math.min(q.height,innerHeight*.6))/2));w.tabIndex=-1;w.focus({preventScroll:true})}V.won=!!w}
  else if(r.v==="poem"&&r.b&&leafGo(r.b,true))window.scrollTo(0,0);
  else if(r.b&&document.getElementById("pn-"+r.b)){const el=document.getElementById("pn-"+r.b),d=el.closest("details");if(d)d.open=true;el.scrollIntoView()}
  else window.scrollTo(0,0);
  if(TRAIL_Y!==null&&!keep&&!same){const ty=TRAIL_Y;requestAnimationFrame(()=>window.scrollTo(0,ty))}TRAIL_Y=null;
  focusBack(fw);
  /* a new page opened from a control on the old one: start at its heading, as a fresh page would, so a screen reader reads the title */
  if(moved&&(!document.activeElement||document.activeElement===document.body)){const h=$("#main h2,#main h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
}
const rerender=()=>render(true);
function subnav(r){
  const sec=SECTION[r.v],n=$("#subnav");
  if(sec==="step"){n.hidden=false;n.innerHTML=`<span class="sr">Step by step: pages</span>`+[["","Start: choose a poem"],["teachers","Teacher notes"]].map(([k,l])=>`<button type="button" data-go="steps${k?"."+k:""}" aria-current="${(r.a||"")===k}">${l}</button>`).join("");subStrip(n,true);return}
  if(!SUB[sec]){n.hidden=true;n.innerHTML="";return}
  n.hidden=false;
  const crumb=r.v==="poem"?pname(r.a||S.lastPoem):"";
  n.innerHTML=`<span class="sr">${sec==="anth"?"Love and Relationships":"Unseen"}: views</span>`+SUB[sec].map(([v,l])=>`<button type="button" data-go="${v==="poem"?"poem."+(S.lastPoem||"wwtp"):v}" aria-current="${r.v===v}"${v==="mock"?' class="timed"':""}>${l}</button>`).join("")+(crumb?`<span class="crumb">${esc(crumb)}</span>`:"");
  subStrip(n,true);
}
/* on a phone five or more views run on one line that slides sideways (look: .subnav in 13-reach.css); the current one
   starts in the middle, and data-more says which edge has more to come, so that edge fades */
function subStrip(n,centre){
  const c=centre&&n.querySelector('[aria-current="true"]'),mark=()=>{const most=n.scrollWidth-n.clientWidth;n.dataset.more=most<3?"":(n.scrollLeft>2?"l":"")+(n.scrollLeft<most-2?"r":"")};
  if(c)n.scrollLeft+=c.getBoundingClientRect().left-n.getBoundingClientRect().left-(n.clientWidth-c.offsetWidth)/2;
  n.onscroll=mark;mark();
}
window.addEventListener("resize",()=>{const n=$("#subnav");if(n&&!n.hidden)subStrip(n)},{passive:true});
function setStick(){const b=$(".bar");const st=getComputedStyle(b).position==="sticky";const p=st?headPin(b):0;R.style.setProperty("--bar-pin",p+"px");R.style.setProperty("--stick",(st?b.offsetHeight-p+14:60)+"px")}
window.addEventListener("resize",setStick);
window.addEventListener("hashchange",()=>{const fc=$("#fly-card");if(fc)fc.hidden=true;/* a secret found on the last page does not follow you to the next */render(false)});

/* ---------- events ---------- */
const ACT={},IN={},CH={};
document.addEventListener("click",e=>{
  const g=e.target.closest("[data-go]");
  if(g){e.preventDefault();if($("#sdlg").open)$("#sdlg").close();if(g.dataset.go!=="help"&&$("#hdlg").open)$("#hdlg").close();go(g.dataset.go);return}
  const a=e.target.closest("[data-act]");
  if(a&&ACT[a.dataset.act]){ACT[a.dataset.act](a,e);return}
  if(V.disp&&!e.target.closest(".disp")){V.disp=false;drawTools()}
  if(!e.target.closest("#menu,#menu-btn"))closeMenu();
});
document.addEventListener("keydown",e=>{
  if(e.key==="/"&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();ACT.openSearch()}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches('[role="link"][data-go]')){e.preventDefault();go(e.target.dataset.go)}
  if(e.key==="Escape"&&V.disp){V.disp=false;drawTools()}
  if(e.key==="Escape"){const m=$("#menu"),inside=m&&!m.hidden&&m.contains(document.activeElement);closeMenu();if(inside)$("#menu-btn").focus()}
  if(e.key==="Escape"&&R.dataset.board!==undefined){delete R.dataset.board}
});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.store){setPath(t.dataset.store,t.value)}if(t.dataset.in&&IN[t.dataset.in])IN[t.dataset.in](t,e)});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.ch&&CH[t.dataset.ch])CH[t.dataset.ch](t,e)});

ACT.setShow=b=>{S.show=+b.dataset.v;S.chosen=true;V.exLvl=null;V.pt={};applySettings();rerender()};
ACT.setYear=b=>{S.year=b.dataset.v;S.timed=null;S.chosen=true;applySettings();rerender()};
ACT.setTimed=()=>{S.timed=!timedOn();applySettings();rerender()};
ACT.mgTog=b=>mgSet(b.closest(".mg"),b.getAttribute("aria-expanded")!=="true");
ACT.menu=b=>{const m=$("#menu"),open=m.hidden;if(open)mgOpenCurrent();m.hidden=!open;b.setAttribute("aria-expanded",String(open));if(open){const f=m.querySelector("button");f&&f.focus()}};
ACT.preset=b=>{const k=b.dataset.k;
  if(k==="first")Object.assign(S,{year:"10",show:1,first:true,timed:null});
  else if(k==="revise")Object.assign(S,{year:"11",show:2,first:false,timed:true});
  else Object.assign(S,{clear:true,calm:true});
  S.chosen=true;V.disp=false;applySettings();rerender();toast({first:"Set up for a first time through",revise:"Set up for revising",plain:"Plain and steady: clear reading, calmer motion"}[k])};
ACT.toggleDisp=()=>{V.disp=!V.disp;drawTools();if(V.disp){const f=$("#disp-panel button");f&&f.focus()}};
ACT.setSize=b=>{S.size=b.dataset.v;applySettings();setStick()};
ACT.setSpacing=b=>{S.spacing=b.dataset.v;applySettings();setStick()};
ACT.setOv=b=>{S.ov=b.dataset.v;applySettings()};
IN.ovStr=t=>{S.ovA=+t.value;const o=$("#overlay");o.style.setProperty("--ov-a",String(S.ovA/100));t.nextElementSibling.textContent=S.ovA+"%";saveSoon()};
ACT.setTheme=b=>{S.theme=b.dataset.v;applySettings()};
ACT.setRate=b=>{S.rate=+b.dataset.v;applySettings()};
ACT.tglS=b=>{S[b.dataset.k]=!S[b.dataset.k];applySettings();setStick();if(b.dataset.k==="cn"||b.dataset.k==="wh")rerender()};
ACT.ttog=b=>{const t=$("#tools");t.classList.toggle("open");b.setAttribute("aria-expanded",String(t.classList.contains("open")))};
ACT.stopSpeak=()=>{try{speechSynthesis.cancel()}catch(e){}$("#speaking").hidden=true};
ACT.hear=b=>{
  const k=b.dataset.k,id=b.dataset.p;
  if(k==="poem"){const p=ANY(id);speak((p.title?p.title+". ":"")+allLines(p).join("\n"))}
  else if(k==="gloss"){const p=ANY(id);speak(((p&&p.text&&p.text.gloss)||[]).join("\n"))}
  else if(k==="text"){const el=document.getElementById(b.dataset.t);if(el)speak(el.innerText)}
  else if(k==="line"){speak(b.dataset.q)}
};
ACT.tStart=b=>{const id=b.dataset.id,m=+b.dataset.m;if(T&&T.id===id){T.running=!T.running}else{T={id,left:m*60,running:true}}$$(`[data-act="tStart"][data-id="${id}"]`).forEach(x=>x.textContent=(T.running?"Pause":"Resume")+" timer")};
ACT.tReset=b=>{const id=b.dataset.id,m=+b.dataset.m;T={id,left:m*60,running:false};$$(`[data-clock="${id}"]`).forEach(c=>{c.textContent=fmt(T.left);c.classList.remove("low")});$$(`[data-act="tStart"][data-id="${id}"]`).forEach(x=>x.textContent="Start timer")};
ACT.closeDlg=()=>{$("#dlg").close()};
ACT.copy=b=>{copyText(b.dataset.t||b.textContent.trim())};
ACT.markStudied=b=>{const id=b.dataset.p;U.studied[id]=!U.studied[id];save();rerender()};

/* keep lines and quotations */
const keptId=(p,q)=>p+"|"+q;
const isKept=(p,q)=>U.saved.some(s=>s.id===keptId(p,q));
function toggleKeep(p,q,l){const id=keptId(p,q);const i=U.saved.findIndex(s=>s.id===id);if(i>=0){V.undoKeep={item:U.saved[i],i};U.saved.splice(i,1);toastUndo("Removed from your book")}else{U.saved.push({id,p,q,l:l||"",t:Date.now()});toast("Kept in your commonplace book")}save()}
ACT.undoKeep=()=>{const u=V.undoKeep;if(!u)return;V.undoKeep=null;if(!U.saved.some(s=>s.id===u.item.id))U.saved.splice(Math.min(u.i,U.saved.length),0,u.item);save();toast("Put back");rerender()};
ACT.keep=b=>{toggleKeep(b.dataset.p,b.dataset.q,b.dataset.l);const on=isKept(b.dataset.p,b.dataset.q);
  if(b.classList.contains("keep")){b.setAttribute("aria-pressed",String(on));b.innerHTML=on?IC.kept:IC.keep;const ln=b.closest(".ln");ln&&ln.classList.toggle("kept",on)}
  else{b.setAttribute("aria-pressed",String(on));b.textContent=on?"Kept":"Keep";const qc=b.closest(".qc");qc&&qc.classList.toggle("kept",on)}};
const keepBtn=(p,q,l)=>`<button type="button" class="btn sm" data-act="keep" data-p="${p}" data-q="${esc(q)}" data-l="${esc(l||"")}" aria-pressed="${isKept(p,q)}">${isKept(p,q)?"Kept":"Keep"}</button>`;

/* ---------- poem text ---------- */
function ptState(id){if(!V.pt[id])V.pt[id]={gloss:S.show===1,words:true,rhyme:false,tense:false,stress:false,focus:false,ann:false,pat:false};return V.pt[id]}
ACT.pt=b=>{const st=ptState(b.dataset.p);st[b.dataset.k]=!st[b.dataset.k];if(b.dataset.k==="focus")V.focus[b.dataset.p]=0;rerender()};
ACT.focusStep=b=>{const id=b.dataset.p;V.focus[id]=Math.max(0,(V.focus[id]||0)+(+b.dataset.d));rerender()};
/* a dotted word opens its meaning on a slip just under its own line (a long poem's defbar can be off screen on a phone);
   the defbar repeats it for screen readers. Tap the word again, or another word, to move or close the slip. */
ACT.word=b=>{const k=b.dataset.w;const pc=b.closest(".pcard")||document;const pe=b.closest(".poem");if(!pe)return;const pid=pe.id.replace("poem-","");const t=textOf(ANY(pid));const g=(t&&t.glossary||{})[k];if(!g)return;
  const was=b.getAttribute("aria-pressed")==="true";
  $$(".vw[aria-pressed]",pc).forEach(x=>{x.removeAttribute("aria-pressed");x.setAttribute("aria-expanded","false")});$$(".wpop",pc).forEach(x=>x.remove());
  const d=$("#def-"+pid);
  if(was){if(d)d.innerHTML=`<span class="note">Tap a dotted word for its meaning.</span>`;return}
  b.setAttribute("aria-pressed","true");b.setAttribute("aria-expanded","true");
  const w=esc(b.textContent),m=esc(g[0]),add=`<button type="button" class="btn sm" data-act="addWord" data-w="${w}" data-m="${m}">Add to my words</button>`;
  const ln=b.closest(".ln");if(ln)ln.insertAdjacentHTML("beforeend",`<span class="wpop" role="note"><b>${w}</b> ${m} ${add}</span>`);
  if(d)d.innerHTML=`<b>${w}</b> — ${m}${ln?"":` <span style="margin-left:6px">${add}</span>`}`};
ACT.addWord=b=>{const w=b.dataset.w;if(!U.words.some(x=>x.w.toLowerCase()===w.toLowerCase())){U.words.push({w,m:b.dataset.m,h:""});save();toast("Added to your word list")}else toast("Already in your word list")};
ACT.showLines=b=>{const id=b.dataset.p;V.side[id]="poem";V.hit[id]=b.dataset.ln.split(",").map(Number);const st=ptState(id);st.focus=false;rerender();const el=document.getElementById(`L-${id}-${V.hit[id][0]}`);if(el)el.scrollIntoView({block:"center",behavior:S.calm?"auto":"smooth"})};

/* ---------- turn diagram ---------- */
function turnSVG(p){
  const t=textOf(p);if(!t||!t.tense)return"";
  const N=t.tense.length,x0=96,x1=700,w=(x1-x0)/(N-1),Y={P:46,N:92,F:138};
  const X=n=>x0+(n-1)*w;let pts=[];
  for(let n=1;n<=N;n++){pts.push(X(n).toFixed(1)+","+Y[t.tense[n-1]])}
  let lens=0;const seps=[];t.stanzas.forEach((s,i)=>{lens+=s.length;if(i<t.stanzas.length-1)seps.push(lens+.5)});
  const starts=[1];seps.forEach(s=>starts.push(Math.ceil(s)));
  const turns=(p.page&&p.page.turn.turns)||[];
  return `<svg class="turnsvg" viewBox="0 0 720 176" role="img" aria-label="Time line through the poem: lines 1 to 11 remember the past; 12 to 22 are in the present; 23 and 24 look ahead; line 25 returns to the past; 26 to 28 are present; 29 to 32 imagine a future meeting. Turning lines: ${turns.map(x=>x.line+", "+x.label).join("; ")}.">
   <rect class="band" x="${x0-14}" y="${Y.N-16}" width="${x1-x0+28}" height="32"/>
   ${["P","N","F"].map(k=>`<text x="8" y="${Y[k]+4}" font-size="11">${{P:"Past",N:"Now",F:"Imagined"}[k]}</text><line class="grid" x1="${x0-14}" x2="${x1+14}" y1="${Y[k]}" y2="${Y[k]}"/>`).join("")}
   ${seps.map(s=>`<line class="grid" x1="${X(s)}" x2="${X(s)}" y1="18" y2="160"/>`).join("")}
   ${starts.map((s,i)=>`<text class="stz" x="${X(s)+4}" y="14">Stanza ${i+1}</text>`).join("")}
   ${turns.map(x=>`<line class="tk" x1="${X(x.line)}" x2="${X(x.line)}" y1="22" y2="160"/><text class="tl" x="${X(x.line)}" y="172" text-anchor="middle">l.${x.line}</text>`).join("")}
   <polyline class="ln2" points="${pts.join(" ")}"/>
   ${pts.map(pt=>{const [x,y]=pt.split(",");return `<circle class="dot" cx="${x}" cy="${y}" r="2.6"/>`}).join("")}
  </svg>`;
}


