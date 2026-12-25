/* =====================================================================
   READING CLOSELY: four short exercises and a word list.
   #play.word    The poet's word: one word is missing from a line, and three are offered
   #play.turn    Where does it turn?: choose the line in the whole poem, then compare it with the guide's choice (#play.turn.<id>)
   #play.ends    First and last: an opening, and four endings to choose from (#play.ends.all shows all fifteen)
   #play.shades  Four shades: four words from weakest to strongest, then the one that fits a line
   #words.<id>   Words to know: a poem's hard words, with room for the pupil's own version in any language
   Content: src/content/word-play.js and each poem's glossary. Saved: U.notes.words.<id>.<word> and U.notes.turnSay.<id>; best scores with the other games. State: V.wd.
   ===================================================================== */
Object.assign(SPOT,{
 word1:`<path class="b" d="M8 24H34M84 24H112M8 40H70"/><path class="r" d="M40 12H78V30H40Z" stroke-dasharray="5 4"/><path class="b" d="M10 60L42 56L45 74L13 78ZM52 58H82V76H52ZM92 56L116 60L113 78L90 74Z"/><path class="r" d="M67 54C67 46 62 42 59 36M54 41L59 35L65 39M58 67H76"/><path class="b" d="M20 68L36 66M98 66L108 68"/>`,
 turn9:`<path class="b" d="M20 8H78V88H20ZM30 20H66M30 30H60M30 40H66"/><path class="r" d="M30 52H58C84 52 104 40 104 24M96 31L104 22L112 32"/><path class="b" d="M30 64H62M30 74H54"/><circle class="r" cx="30" cy="52" r="3"/>`,
 ends:`<path class="b" d="M60 20C46 10 26 10 10 16V80C26 74 46 74 60 84C74 74 94 74 110 80V16C94 10 74 10 60 20V84"/><path class="r" d="M20 28H46M20 36H40"/><path class="r" d="M74 58H100M80 66H100"/><path class="b" d="M48 34C62 38 62 54 72 56" stroke-dasharray="3 5"/>`,
 shades:`<path class="r" d="M8 66L14 30M20 66L26 30M32 66L38 30" style="stroke-opacity:.45"/><path class="r" d="M46 66L50 30L56 66L60 30L64 62" style="stroke-opacity:.75"/><path class="r" d="M74 66L77 28L81 66L85 28L89 66L93 28L97 66L101 28L105 66L109 28"/><path class="b" d="M6 74H112M100 82L112 74L100 66M20 10L34 14L30 22L16 18ZM34 14L42 20L30 22"/>`,
 wlist:`<path class="b" d="M22 8H92V88H22ZM22 28H92M52 8V88"/><path class="b" d="M30 18H44M30 40H45M30 54H42M30 68H45"/><path class="r" d="M60 40C64 36 68 44 72 40S80 36 84 40M60 54C64 50 68 58 72 54S78 50 80 54M60 68C64 64 68 72 72 68"/><path class="r" d="M84 76L106 46L113 51L92 81L83 84Z"/>`
});
Object.assign(SPOT_WASH,{
 word1:`<path class="wr" d="M42 14H80V32H42Z"/><path class="wb" d="M12 62L44 58L47 76L15 80ZM94 58L118 62L115 80L92 76Z"/><path class="wy" d="M54 60H84V78H54Z"/>`,
 turn9:`<path class="wy" d="M22 10H80V46H22Z"/><path class="wb" d="M22 56H80V90H22Z"/>`,
 ends:`<path class="wy" d="M12 18C28 12 48 12 60 22V84C48 76 28 76 12 82Z"/><path class="wb" d="M62 22C76 12 96 12 112 18V82C96 76 76 76 62 86Z"/>`,
 shades:`<path class="wr" d="M44 30H64V68H44ZM72 28H112V68H72Z"/>`,
 wlist:`<path class="wy" d="M54 30H94V90H54Z"/><path class="wb" d="M24 10H94V28H24Z"/>`
});
V.wd=V.wd||{};
const wdLine=(p,n)=>allLines(p)[n-1]||"";
const wdSrc=(p,l)=>`<p class="note wd-src">‘${esc(p.title)}’, line ${esc(l)}</p>`;
const wdEnd=(kick,h,score,n,line,again,act,more)=>`${shHead(kick,h)}<div class="d-win">${dStars(score,n)}<p class="d-hand">${score} of ${n} first time.</p><p>${line}</p><div class="row" style="justify-content:center;margin-top:10px"><button type="button" class="btn pri" data-act="${act}">${again}</button>${more||""}</div></div>`;

/* ---------- the poet's word ---------- */
function wdOneNew(){const byPoem=new Set();const L=shuffle(WORD_ONE.map((_,i)=>i)).filter(i=>{const p=WORD_ONE[i][0];if(byPoem.has(p))return false;byPoem.add(p);return true}).slice(0,8);
  V.wd.o={n:0,score:0,pick:null,base:L.length,qs:L.map(i=>({i,opts:shuffle([WORD_ONE[i][3]].concat(WORD_ONE[i][4]))}))}}
function wdOneView(){if(!V.wd.o)wdOneNew();const Z=V.wd.o;
  if(Z.n>=Z.qs.length)return wdEnd("Games · words","The poet’s word",Z.score,Z.base,"To use this in an essay, pick one word and say what a plainer word would have lost.","Eight more words","wdOneNew",`<button type="button" class="btn" data-go="play.shades">Four shades</button>`);
  const Q=Z.qs[Z.n],[pid,l,q,w,,why]=WORD_ONE[Q.i],p=POEM(pid),at=q.indexOf(w),done=Z.pick!==null,plain=(p.text.gloss||[])[l-1];
  const slot=done?`<span class="wd-slot in${Z.pick===w?"":" fix"}">${esc(w)}</span>`:`<span class="wd-slot"><span class="sr">missing word</span></span>`;
  return `${shHead(`Games · words · ${dCount(Z,"line")}`,"The poet’s word","One word has come unstuck. All three would make sense, but only one is the poet’s. Which one, and why?")}
  <div class="gm"><div class="wd-one"><blockquote class="wd-q">${esc(q.slice(0,at))}${slot}${esc(q.slice(at+w.length))}</blockquote>${wdSrc(p,l)}
   ${plain&&!done&&S.show===1?`<details class="wd-pl"><summary>A clue: the line in plain English</summary><p>${esc(plain)}</p></details>`:""}
   <div class="wd-opts" role="group" aria-label="Three words">${Q.opts.map(o=>`<button type="button" class="wd-w${done?(o===w?" ok":o===Z.pick?" bad":" dim"):""}" data-act="wdOne" data-v="${esc(o)}"${done?' aria-disabled="true"':""}>${esc(o)}</button>`).join("")}</div>
   ${done?`<div class="wd-why" id="sh-msg" tabindex="-1"><p><b>${Z.pick===w?"Yes.":`The poet wrote ‘${esc(w)}’.`}</b> ${esc(why)}</p>${S.show===3?`<p class="muted">Could you defend ‘${esc(Z.pick===w?Q.opts.find(o=>o!==w):Z.pick)}’? What would the line gain, and what would it lose?</p>`:""}<div class="row"><button type="button" class="btn pri" data-act="wdOneNext">${Z.n===Z.qs.length-1?"Finish":"Next line"}</button>${keepBtn(pid,q,String(l))}<button type="button" class="btn" data-go="poem.${pid}">Open the poem</button></div></div>`:""}</div>
   <aside class="gm-a">${emb(pid)}</aside></div>`}
ACT.wdOne=b=>{const Z=V.wd.o;if(Z.pick!==null)return;const Q=Z.qs[Z.n];Z.pick=b.dataset.v;if(Z.pick===WORD_ONE[Q.i][3]){if(!Q.again)Z.score++}else dAgain(Z,Q);rerender();shFocus()};
ACT.wdOneNext=()=>{const Z=V.wd.o;Z.n++;Z.pick=null;if(Z.n>=Z.qs.length)shSave("word",Z.score);rerender();window.scrollTo(0,0)};
ACT.wdOneNew=()=>{wdOneNew();rerender();window.scrollTo(0,0)};

/* ---------- where does it turn? ---------- */
function wdTurnView(a){const p=POEM(a)||POEM(V.wd.tp)||POEM(S.lastPoem)||POEMS[0];V.wd.tp=p.id;const T=V.wd.t||(V.wd.t={}),pick=T[p.id]||0,L=allLines(p),also=TURN_ALSO[p.id]||[],main=p.turn.l;
  const near=n=>Math.abs(pick-n)<=1,hit=!pick?"":near(main)?"main":(also.find(x=>near(x[0]))||[])[0]||"no";let n=0;const nx=POEMS[(POEMS.indexOf(p)+1)%15];
  const mark=k=>!pick?"":(k===main?" tn":also.some(x=>x[0]===k)?" ta":"")+(k===pick?" mine":"");
  return `${shHead("Games · structure","Where does it turn?","Somewhere the feeling, the time or the speaker’s mind changes. Read the poem, then tap the line where you think it happens.")}
  <div class="wd-t"><div class="wd-poem${L.length>22?" long":""}" role="group" aria-label="${esc(p.title)}: tap a line">${p.text.stanzas.map(s=>`<div class="wd-st">${s.map(x=>{n++;return `<button type="button" class="wd-l${mark(n)}" data-act="wdTurn" data-n="${n}" aria-pressed="${pick===n}"><i>${n%5===0||mark(n)?n:""}</i><span>${esc(x)}</span></button>`}).join("")}</div>`).join("")}</div>
  <aside class="wd-ta"><label>The poem<select class="inp" data-ch="wdTurnP">${POEMS.map(x=>`<option value="${x.id}"${x===p?" selected":""}>${esc(x.title)}</option>`).join("")}</select></label>
   ${pick?`<div id="sh-msg" tabindex="-1"><p><b>${hit==="main"?"That is where this guide hears it too.":hit==="no"?"This guide hears it somewhere else.":"A good place, and you could argue for it."}</b>${hit==="no"?` If you can say what changes at line ${pick}, keep your answer.`:""}</p></div>
    <div class="wd-tw"><p><i>Line ${main}</i> <b>${esc(p.turn.w)}</b> ${esc(p.turn.why)}</p>${also.map(([k,t])=>`<p${hit===k?"":' data-d="2"'}><i>Line ${k}</i> ${esc(t)}</p>`).join("")}</div>${toneSVG(p)}
    ${ta("notes.turnSay."+p.id,`At first …, but from line ${pick} …`,2,"Say what changes")}
    <div class="row"><button type="button" class="btn pri" data-go="play.turn.${nx.id}">Next poem</button><button type="button" class="btn" data-act="wdTurnX">Choose again</button><button type="button" class="btn" data-go="poem.${p.id}">Open the poem</button></div>`
   :`<div class="wd-look">${spot("turn9")}<p><b>Signs of a turn:</b> words such as ‘but’, ‘yet’, ‘still’ and ‘since then’; a change of tense; a new person; a question; a much shorter sentence.</p></div>`}</aside></div>`}
ACT.wdTurn=b=>{const p=V.wd.tp;if(V.wd.t[p])return;V.wd.t[p]=+b.dataset.n;const P=dPlay();P.turn=Object.assign(P.turn&&typeof P.turn==="object"?P.turn:{},{[p]:1});save();rerender();const m=$("#sh-msg"),r=m.getBoundingClientRect();m.focus({preventScroll:true});if(r.top>innerHeight*.7||r.top<100)window.scrollBy({top:r.top-160,behavior:dQuiet()?"auto":"smooth"})};
ACT.wdTurnX=()=>{delete V.wd.t[V.wd.tp];rerender()};
CH.wdTurnP=t=>go("play.turn."+t.value);

/* ---------- first and last ---------- */
const wdOpen=p=>allLines(p).slice(0,ENDS[p.id][0]),wdClose=p=>allLines(p).slice(-ENDS[p.id][1]);
const wdLs=L=>L.map(x=>`<span>${esc(x)}</span>`).join("");
function wdEndsNew(){V.wd.e={n:0,score:0,pick:null,base:8,qs:shuffle(POEMS).slice(0,8).map(p=>({p:p.id,opts:shuffle([p.id].concat(shuffle(dNear(p,2)).slice(0,1),shuffle(POEMS.filter(x=>x!==p).map(x=>x.id)))
    .filter((x,i,A)=>A.indexOf(x)===i).slice(0,3))}))}}
function wdEndsView(b){
  if(b==="all")return `${dBack}<header class="head"><p class="kick">Structure</p><h2 class="h2">First and last</h2><p class="lede">How each poem opens, how it closes, and what has changed on the way. Comparing two endings is a quick way into a comparison of two poems.</p></header>
   <div class="wd-all"><div class="wd-ah" aria-hidden="true"><span>It opens</span><span>What has changed</span><span>It closes</span></div>${POEMS.map(p=>`<section class="wd-ar"><h3>${emb(p.id)}<button type="button" class="link" data-go="poem.${p.id}">${esc(p.title)}</button></h3><p class="wd-lp">${wdLs(wdOpen(p))}</p><p class="wd-ch">${cover(esc(ENDS[p.id][2]),"What has changed? Say it, then tap")}</p><p class="wd-lp">${wdLs(wdClose(p))}</p></section>`).join("")}</div>
   <p style="margin-top:16px"><button type="button" class="btn" data-go="play.ends">Match them as a game</button></p>`;
  if(!V.wd.e)wdEndsNew();const Z=V.wd.e;
  if(Z.n>=Z.qs.length)return wdEnd("Games · structure","First and last",Z.score,Z.base,"Now choose two poems. Which ending is more hopeful, and which words tell you?","Eight more","wdEndsNew",`<button type="button" class="btn" data-go="play.ends.all">All fifteen, side by side</button>`);
  const Q=Z.qs[Z.n],p=POEM(Q.p),done=Z.pick!==null;
  return `${shHead(`Games · structure · ${dCount(Z,"poem")}`,"First and last","The left-hand page has the opening of a poem. Which ending belongs on the right?")}
  <div class="wd-bk${done?" shut":""}"><div class="wd-pgl"><p class="wd-lp">${wdLs(wdOpen(p))}</p>${done?`<p class="wd-ttl">${emb(p.id)}<span><b>${esc(p.title)}</b><i>${esc(p.poet)}</i></span></p>`:""}</div>
   <div class="wd-pgr" role="group" aria-label="Three endings">${Q.opts.map(id=>`<button type="button" class="wd-e${done?(id===Q.p?" ok":id===Z.pick?" bad":" dim"):""}" data-act="wdEnds" data-v="${id}"${done?' aria-disabled="true"':""}><span class="wd-lp">${wdLs(wdClose(POEM(id)))}</span>${done&&id!==Q.p?`<i>${esc(POEM(id).title)}</i>`:""}</button>`).join("")}</div></div>
  ${done?`<div class="wd-why" id="sh-msg" tabindex="-1"><p><b>${Z.pick===Q.p?"Yes.":"Not that one."}</b> ${esc(ENDS[Q.p][2])}</p><div class="row"><button type="button" class="btn pri" data-act="wdEndsNext">${Z.n===Z.qs.length-1?"Finish":"Next poem"}</button></div></div>`:`<p style="margin-top:14px"><button type="button" class="link" data-go="play.ends.all">See all fifteen, side by side</button></p>`}`}
ACT.wdEnds=b=>{const Z=V.wd.e;if(Z.pick!==null)return;const Q=Z.qs[Z.n];Z.pick=b.dataset.v;if(Z.pick===Q.p){if(!Q.again)Z.score++}else dAgain(Z,Q);rerender();shFocus()};
ACT.wdEndsNext=()=>{const Z=V.wd.e;Z.n++;Z.pick=null;if(Z.n>=Z.qs.length)shSave("ends",Z.score);rerender();window.scrollTo(0,0)};
ACT.wdEndsNew=()=>{wdEndsNew();rerender();window.scrollTo(0,0)};

/* ---------- four shades ---------- */
/* a crayon scribble: more strokes, closer together, for a stronger word */
const wdScrib=k=>{const n=[5,9,15,24][k],w=152/n;let d="M4 62";for(let i=0;i<n;i++)d+=`L${(4+w*(i+.55)).toFixed(1)} ${(8+dRnd(i,k)*9).toFixed(1)}L${(4+w*(i+1)).toFixed(1)} ${(66-dRnd(i,k+7)*9).toFixed(1)}`;return `<svg class="wd-sc k${k}" viewBox="0 0 160 74" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" pathLength="100"/></svg>`};
function wdShNew(){const L=shuffle(SHADES.map((_,i)=>i)).slice(0,5);V.wd.s={n:0,score:0,L,base:5};wdShQ()}
function wdShQ(){const Z=V.wd.s;Z.slots=[null,null,null,null];Z.bank=Z.n<Z.L.length?shuffle([0,1,2,3]):[];if(Z.bank.join()==="0,1,2,3")Z.bank.reverse();Z.tries=0;Z.set=false;Z.pick=null;Z.last=-1;Z.msg="Tap the weakest word first."}
function wdShView(){if(!V.wd.s)wdShNew();const Z=V.wd.s,N=Z.L.length;
  if(Z.n>=N)return wdEnd("Games · words","Four shades",Z.score,N,"Before you write ‘sad’ or ‘angry’, ask how sad, and what kind of angry.","Five more sets","wdShNew",`<button type="button" class="btn" data-go="hedging">More careful words</button>`);
  const X=SHADES[Z.L[Z.n]],p=POEM(X.p);
  return `${shHead(`Games · words · set ${Z.n+1} of ${N}`,"Four shades","Four words for one feeling, from pale to dark. Put them in order, then choose the shade that fits a line.")}
  <h3 class="h3 wd-h">${esc(X.t)}</h3>
  <div class="wd-sh" role="group" aria-label="From weakest to strongest">${Z.slots.map((v,k)=>v===null?`<div class="wd-s"><i>${["weakest","","","strongest"][k]}</i></div>`:Z.set?`<button type="button" class="wd-s on${Z.pick!==null?(v===X.a?" ok":v===Z.pick?" bad":" dim"):""}" data-act="wdShFit" data-v="${v}"${Z.pick!==null?' aria-disabled="true"':""}>${wdScrib(k)}<b>${esc(X.w[v][0])}</b><span>${esc(X.w[v][1])}</span></button>`:`<button type="button" class="wd-s on${Z.last===k?" new":""}" data-act="wdShOff" data-k="${k}" aria-label="Take back ${esc(X.w[v][0])}">${wdScrib(k)}<b>${esc(X.w[v][0])}</b></button>`).join("")}</div>
  ${Z.set?`<div class="wd-fit"><p class="wd-ask">${Z.first?"In order, first time.":"In order."} Which shade fits this line? Tap it above.</p><blockquote class="wd-q">${esc(X.q)}</blockquote>${wdSrc(p,X.l)}</div>
    ${Z.pick!==null?`<div class="wd-why" id="sh-msg" tabindex="-1"><p><b>${Z.pick===X.a?`Yes, ‘${esc(X.w[X.a][0])}’.`:`This guide would choose ‘${esc(X.w[X.a][0])}’.`}</b> ${esc(X.why)}</p><div class="row"><button type="button" class="btn pri" data-act="wdShNext">${Z.n===N-1?"Finish":"Next set"}</button><button type="button" class="btn" data-go="poem.${X.p}">Open the poem</button></div></div>`:""}`
  :`<div class="wd-bank" role="group" aria-label="Words to place">${Z.bank.filter(v=>!Z.slots.includes(v)).map(v=>`<button type="button" class="wd-w" data-act="wdShOn" data-v="${v}">${esc(X.w[v][0])}${S.show===1||Z.tries?`<small>${esc(X.w[v][1])}</small>`:""}</button>`).join("")}</div><p class="d-msg" id="sh-msg" tabindex="-1" aria-live="polite">${esc(Z.msg)}</p>`}`}
ACT.wdShOn=b=>{const Z=V.wd.s,k=Z.slots.indexOf(null);if(k<0)return;Z.slots[k]=+b.dataset.v;Z.last=k;Z.msg=["Tap the weakest word first.","A little stronger?","Stronger again.","And the strongest."][Math.min(3,Z.slots.filter(x=>x!==null).length)];
  if(!Z.slots.includes(null)){Z.tries++;const wrong=Z.slots.filter((v,i)=>v!==i).length;
    if(!wrong){Z.set=true;Z.first=Z.tries===1}
    else if(Z.tries>=3){Z.slots=[0,1,2,3];Z.set=true;Z.first=false}
    else{Z.slots=Z.slots.map((v,i)=>v===i?v:null);Z.last=-1;Z.msg=wrong===2?"Two of them need to swap. The meanings may help.":"Not quite. The ones in the right place have stayed."}}
  rerender();const n=Z.set?$(".wd-fit"):$(".wd-bank .wd-w");if(n){n.tabIndex=n.tabIndex<0?-1:n.tabIndex;n.focus({preventScroll:true})}};
ACT.wdShOff=b=>{const Z=V.wd.s;Z.slots[+b.dataset.k]=null;Z.last=-1;rerender();const n=$(".wd-bank .wd-w");n&&n.focus({preventScroll:true})};
ACT.wdShFit=b=>{const Z=V.wd.s;if(Z.pick!==null)return;Z.pick=+b.dataset.v;if(Z.pick===SHADES[Z.L[Z.n]].a&&Z.first)Z.score++;rerender();shFocus()};
ACT.wdShNext=()=>{const Z=V.wd.s;Z.n++;if(Z.n>=Z.L.length)shSave("shades",Z.score);wdShQ();rerender();window.scrollTo(0,0)};
ACT.wdShNew=()=>{wdShNew();rerender();window.scrollTo(0,0)};

{const _v=shelfView;shelfView=(a,b)=>a==="word"?wdOneView():a==="turn"?wdTurnView(b):a==="ends"?wdEndsView(b):a==="shades"?wdShView():_v(a,b)}

/* ---------- words to know ---------- */
Object.assign(SECTION,{words:"anth"});Object.assign(TABOF,{words:"ko"});
const wdKey=w=>w.toLowerCase().replace(/[^a-z0-9]+/g,"_");
VIEWS.words=a=>{const p=POEM(a)||POEM(S.lastPoem)||POEMS[0];S.lastPoem=p.id;const L=allLines(p),G=Object.entries(p.gloss||{}),all=S.show>1||V.wd.more,mine=(U.notes.words||{})[p.id]||{};
  const at=w=>{const r=new RegExp("(^|[^a-z])"+w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z]|$)"),i=L.findIndex(l=>r.test(l.toLowerCase()));return i+1};
  const rows=G.filter(([w,m])=>all||m[1]).sort((x,y)=>(at(x[0])||99)-(at(y[0])||99)),rest=G.length-rows.length,n=rows.filter(([w])=>String(mine[wdKey(w)]||"").trim()).length;
  return `<header class="head"><p class="kick">Words to know</p><h2 class="h2">Words to know</h2><p class="lede">The hard words in each poem, in the order you meet them. Write your own version beside each one, in any language you like.</p></header>
  <div class="wd-bar"><label>The poem<select class="inp" data-ch="wdWordsP">${POEMS.map(x=>`<option value="${x.id}"${x===p?" selected":""}>${esc(x.title)}</option>`).join("")}</select></label><button type="button" class="tog" data-act="wdHide" aria-pressed="${!!V.wd.hide}">Hide the meanings</button><button type="button" class="btn" data-act="xPrint">Print the list</button><button type="button" class="btn" data-go="poem.${p.id}">Open the poem</button><span class="note">${n} of ${rows.length} in your own words</span></div>
  <div class="wd-list">${rows.map(([w,m])=>{const l=at(w);return `<section class="wd-r"><h3>${esc(w)}${l?`<i>line ${l}</i>`:""}</h3><p class="wd-in">${l?esc(L[l-1]):""}</p><p class="wd-m">${V.wd.hide?`<button type="button" class="link" data-act="wdPeek" data-m="${esc(m[0])}">Say it, then tap to check</button>`:esc(m[0])}</p>${ta("notes.words."+p.id+"."+wdKey(w),"Your version",1,"Your own version of "+w)}</section>`}).join("")}</div>
  ${rest>0?`<p style="margin-top:12px"><button type="button" class="btn sm" data-act="wdMore">Show ${rest} easier word${rest===1?"":"s"}</button></p>`:""}`};
CH.wdWordsP=t=>go("words."+t.value);
ACT.wdHide=()=>{V.wd.hide=!V.wd.hide;rerender()};ACT.wdMore=()=>{V.wd.more=true;rerender()};
ACT.wdPeek=b=>{const s=document.createElement("span");s.textContent=b.dataset.m;s.tabIndex=-1;b.replaceWith(s);s.focus({preventScroll:true})};
