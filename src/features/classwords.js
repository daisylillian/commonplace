/* =====================================================================
   CLASS WORDS (#class.<word>-<word>-<word>), and three more boards for the front of the room: Class words, Name the poem
   (the plates), Tug of thread. Also a teacher's note for each poem (src/content/class-notes.js).
   Three words from CLASS_WORDS carry the whole choice, five bits each, so there is no account, link or server:
     1 what the class is working on: a poem (0 to 14), a strong pair (15 to 24) or an unseen pair (25 to 31)
     2 the set of tasks (0 to 7) x 4 + the Show level (0 leaves the pupil's own)
     3 the theme to look for (0 to 5) x 5 + a check figure, so that a wrong or swapped word is caught
   The list a pupil is working through is U.notes.cw = "<words>|<done>", already covered by saved work.
   ===================================================================== */
const CW_SETS=[
 ["Meet it","A first reading, unhurried.",(p,q)=>q?[["face."+p+"."+q,"Read them side by side"],["slow."+p,"Read the first one slowly"],["slow."+q,"Then the second"]]:[["slow."+p,"Read it slowly"],["poem."+p+".whole","What happens, and who speaks"],["poem."+p+".turn","Find where it turns"]]],
 ["Learn the lines","The quotations worth knowing.",(p,q)=>[["poem."+p+".moments","Explode two key lines"],q?["poem."+q+".moments","Two more from the second poem"]:["ko."+p,"One page: read it, cover it, say it"],["play.odd","Odd one out"]]],
 ["Look closely","Methods, and what they do.",(p,q)=>[["poem."+p+".aos","Methods in this poem"],["images","One image, and who else uses it"],["play.upgrade","Spot the upgrade"]]],
 ["Compare","Two poems, one argument.",(p,q)=>[["face."+p+(q?"."+q:""),"Facing pages: choose three threads"],[q&&(WEAVE[p+"-"+q])?"play.weave."+p+"-"+q:"pairs",q&&WEAVE[p+"-"+q]?"Weave the two together":"Test the partner"],["write","Plan the comparison"]]],
 ["Write","One good paragraph.",(p,q)=>[["poem."+p+".write","Read the models"],["write.drc","Draft, revise, compare"],["pitfalls","Check it for these"]]],
 ["Remember","Nothing to read first. Test, then check.",(p,q)=>[["poem."+p+".check","Check yourself"],[q?"poem."+q+".check":"recall",q?"Check the second poem":"A quick game"],["play.slips","Today’s puzzle"]]],
 ["Exam practice","With the clock.",(p,q)=>[["exam","Two minutes: how the paper works"],["write","Plan: four minutes"],["pastq","Choose a past question and answer it"]]],
 ["Make something","Another way in.",(p,q)=>[["reply."+p,"Write back to the speaker"],["play.blackout."+p,"Black it out"],["play.card","Make a revision postcard"]]]
];
const cwSets=()=>UNSEEN_SETS.filter(s=>!s.pending).slice(0,7);
const cwWhat=()=>POEMS.map(p=>[p.title,p.id]).concat(PAIRS.slice(0,10).map(x=>[POEM(x.a).title+" and "+POEM(x.b).title,x.a,x.b]),cwSets().map(s=>["Unseen: "+(UN(s.a)||{}).title+" and "+(UN(s.b)||{}).title,s.a,s.b,"u"]));
const cwCheck=(a,b,t)=>(a*3+b*7+t)%5;
/* the figures are stirred before they become words, so a choice of all noughts isn't the same word three times (13 undoes 5, mod 32) */
const cwMake=(a,set,lv,th)=>{const b=set*4+lv,c=th*5+cwCheck(a,b,th);return [a,(b*5+a*3+9)%32,(c*5+a*7+b*11+20)%32].map(i=>CLASS_WORDS[i])};
/* three words, in order, however they are typed */
function cwRead(s){const w=String(s||"").toLowerCase().split(/[^a-z]+/).filter(Boolean);if(w.length!==3)return null;const n=w.map(x=>CLASS_WORDS.indexOf(x));if(n.some(x=>x<0))return null;
  const a=n[0],un=(x,k)=>((x-k)*13%32+32)%32,b=un(n[1],a*3+9),c=un(n[2],a*7+b*11+20),th=Math.floor(c/5),W=cwWhat()[a];if(!W||th>5||c%5!==cwCheck(a,b,th))return null;
  const set=b>>2,lv=b&3,theme=th?HEADS[th-1]:null;
  const tasks=W[3]?[["cold."+W[1],"Read the first poem cold"],["u271","Answer 28.1 on it"],["u272","Compare the two: 28.2"]]:CW_SETS[set][2](W[1],W[2]);
  return {key:w.join("-"),a,set,lv,th,title:W[0],p:W[1],q:W[2],un:!!W[3],tasks,theme,name:W[3]?"Unseen practice":CW_SETS[set][0]}}
const cwTheme=h=>(h.name+" "+h.sub).toLowerCase();
SECTION.class="";
const cwNow=()=>{const [k,d]=String(U.notes.cw||"").split("|"),C=cwRead(k);return C?Object.assign(C,{done:new Set([...(d||"")].map(Number))}):null};
const cwSave=C=>{U.notes.cw=C?C.key+"|"+[...C.done].join(""):"";save()};
VIEWS.class=a=>{const C=cwRead(a),N=cwNow(),D=C&&N&&N.key===C.key?N.done:new Set();
  if(!C)return `<header class="head"><p class="kick">From your teacher</p><h2 class="h2">Class words</h2><p class="lede">Three words from the board open today’s work.</p></header>${cwForm(a?"Those three don’t fit together. Check the spelling and the order.":"")}`;
  return `<header class="head"><p class="kick">${esc(C.key.split("-").join(" · "))}</p><h2 class="h2" data-place="Class: ${esc(C.name)}">${esc(C.name)}</h2><p class="lede">${esc(C.title)}.${C.theme?` Look for ${esc(cwTheme(C.theme))}.`:""}</p></header>
  <ol class="cw-l">${C.tasks.map(([h,t],i)=>`<li class="${D.has(i)?"ok":""}"><button type="button" data-act="cwGo" data-k="${C.key}" data-i="${i}"><b>${esc(t)}</b><span>${D.has(i)?"Done. Go back to it":i===0?"Start here":"Then this"}</span></button></li>`).join("")}</ol>
  <p class="note">The list stays at the top of the page while you work. Put it away when you have finished.</p>`};
const cwForm=msg=>`<form class="cw-f" data-cw><label for="cw-in">Class words</label><input class="inp" id="cw-in" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="three words from the board"><button class="btn" type="submit">Open</button>${msg?`<p class="note" role="status">${esc(msg)}</p>`:""}</form>`;
document.addEventListener("submit",e=>{const f=e.target.closest("[data-cw]");if(!f)return;e.preventDefault();const v=$("input",f).value.trim();if(!v)return;const C=cwRead(v);go("class."+(C?C.key:"x"))});
ACT.cwGo=b=>{const C=cwRead(b.dataset.k);if(!C)return;const N=cwNow(),i=+b.dataset.i;C.done=N&&N.key===C.key?N.done:new Set();cwSave(C);
  if(C.lv&&S.show!==C.lv&&!N){S.show=C.lv;S.chosen=true;applySettings();save()}
  if(C.theme)V.pairHead=C.theme.k;if(!C.un){V.pairNamed=C.p;S.lastPoem=C.p;if(!C.q){/* the pupil chooses the partner */}else planFor(C.p,C.q)}else{V.u271=C.p;const s=cwSets().find(x=>x.a===C.p);if(s)V.u272set=s.id}
  go(C.tasks[i][0])};
ACT.cwTick=b=>{const C=cwNow(),i=+b.dataset.i;if(!C)return;C.done.has(i)?C.done.delete(i):C.done.add(i);cwSave(C);cwBar();const n=$(`#cw-bar [data-act=cwTick][data-i="${i}"]`);n&&n.focus();if(C.done.size===C.tasks.length&&C.done.has(i))toast("All three done")};
ACT.cwEnd=()=>{cwSave(null);cwBar()};
/* the list at the top of every page while it is being worked through */
function cwBar(){if(R.dataset.board!==undefined&&ROUTE.v!=="classroom")delete R.dataset.board;let n=$("#cw-bar");const C=cwNow();R.classList.toggle("cw-on",!!C);if(!C||ROUTE.v==="class"||ROUTE.v==="classroom"){if(n)n.remove();return}
  if(!n){n=document.createElement("nav");n.id="cw-bar";n.className="cw-bar";n.setAttribute("aria-label","Class list");$("#main").before(n)}
  n.innerHTML=`<button type="button" class="cw-n" data-go="class.${C.key}">${esc(C.name)}</button><ol>${C.tasks.map(([h,t],i)=>`<li class="${C.done.has(i)?"ok":""}"><button type="button" class="cw-tk" data-act="cwTick" data-i="${i}" aria-pressed="${C.done.has(i)}" aria-label="Done: ${esc(t)}"></button><button type="button" data-act="cwGo" data-k="${C.key}" data-i="${i}"${h===ROUTE.key?' aria-current="page"':""}>${esc(t)}</button></li>`).join("")}</ol><button type="button" class="link" data-act="cwEnd">${C.done.size===C.tasks.length?"Finished":"Put away"}</button>`}
/* on a phone a task opens with its own tab in view, not the top of the poem page */
{const _r=render;render=function(k){_r(k);cwBar();const C=!k&&cwNow();if(C&&innerWidth<821&&ROUTE.v==="poem"&&ROUTE.b&&C.tasks.some(t=>t[0]===ROUTE.key)){const t=$("#main .lf-tabs");if(t)window.scrollTo(0,t.getBoundingClientRect().top+scrollY-(parseInt(getComputedStyle(R).getPropertyValue("--stick"))||0)-60)}}}
/* typed into Search, the words open the list too */
{const _s=IN.search;IN.search=t=>{_s(t);const C=cwRead(t.value);if(C)$("#s-res").insertAdjacentHTML("afterbegin",`<button type="button" data-go="class.${C.key}" role="listitem"><span class="k">Class</span><span><span class="t">${esc(C.name)}: ${esc(C.title)}</span><span class="s">Your teacher’s three words</span></span></button>`)}}
/* and on the title page, under Three for today */
{const _t=threeToday;threeToday=()=>_t()+cwForm("")}

/* ---------- three more boards ---------- */
BOARDS.push(["words","Class words","Start"],["name","Name the poem","Start"],["tug","Tug of thread","Check"]);
const cwPick=()=>V.cwP||(V.cwP={a:POEMS.indexOf(clsPoem()),s:0,l:0,t:0});
function cwBoard(){const P=cwPick(),W=cwWhat(),w=cwMake(P.a,P.s,P.l,P.t),C=cwRead(w.join(" ")),opt=(k,L)=>`<select class="inp" data-ch="cwPick" data-k="${k}" aria-label="${{a:"Poem or pair",s:"Tasks",l:"Show",t:"Theme"}[k]}">${L.map(([v,t])=>`<option value="${v}"${v===P[k]?" selected":""}>${esc(t)}</option>`).join("")}</select>`;
  const all=W.map((x,i)=>[i,x[0]]);
  return `<div class="cls-top cw-pick"><select class="inp" data-ch="cwPick" data-k="a" aria-label="Poem or pair">${[["Poems",0,15],["Pairs",15,25],["Unseen",25,32]].map(([g,i,j])=>`<optgroup label="${g}">${all.slice(i,j).map(([v,t])=>`<option value="${v}"${v===P.a?" selected":""}>${esc(t)}</option>`).join("")}</optgroup>`).join("")}</select>
    ${C.un?"":opt("s",CW_SETS.map((x,i)=>[i,x[0]+": "+x[1]]))}${opt("l",[[0,"Show: leave as it is"],[1,"Must know"],[2,"+ Useful"],[3,"+ Stretch"]])}${opt("t",[[0,"No theme"]].concat(HEADS.map((h,i)=>[i+1,h.name])))}</div>
  <p class="kick">Type these three words on the title page, or in Search</p><p class="cw-w">${w.map((x,i)=>`<span style="--r:${[-2,1.4,-1][i]}deg">${x}</span>`).join(" ")}</p>
  <p class="bt cw-t">${esc(C.name)}: ${esc(C.title)}</p><ol class="cw-b">${C.tasks.map(t=>`<li>${esc(t[1])}</li>`).join("")}</ol>${C.theme?`<p class="cap">Look for ${esc(cwTheme(C.theme))}.</p>`:""}
  <p class="note cls-top">The words hold the choice themselves, so nothing is sent anywhere and they never run out. The same choice always gives the same words.</p>`}
CH.cwPick=t=>{cwPick()[t.dataset.k]=+t.value;rerender()};

/* Name the poem: a plate drawn a layer at a time. The fewer layers, the better */
function nameNew(){const T=clsTaught().filter(p=>!V.nm||p.id!==V.nm.p);V.nm={p:(shuffle(T)[0]||POEMS[0]).id,n:1,done:false}}
function nameBoard(){if(!V.nm)nameNew();const N=V.nm,p=POEM(N.p),L=(PLATE[p.id]||[]).length,k=Math.min(N.n,L);
  const pic=plate(p.id,{alt:N.done?PLATE_ALT[p.id]:"A crayon picture, partly drawn"}).replace(/<g class="pl" data-s="\d+" style="--i:(\d+)">/g,(m,i)=>N.done?m:+i>=k?m.replace('class="pl"','class="pl" data-off'):+i===k-1?m.replace('class="pl"','class="pl now"'):m);
  return `<p class="kick">Name the poem</p><p class="bt">${N.done?"‘"+esc(p.title)+"’, "+esc(p.poet):"Which poem is being drawn?"}</p><div class="nm-p">${pic}</div>
  <div class="row">${N.done?"":`${k<L?`<button type="button" class="btn pri" data-act="nmMore">Draw some more</button>`:""}<button type="button" class="btn" data-act="nmShow">Tell us</button>`}<button type="button" class="btn${N.done?" pri":""}" data-act="nmNew">Another</button><span class="note">${N.done?"Now say one thing the picture has left out.":`Part ${k} of ${L}. Name it, then give a line to prove it.`}</span></div>`}
ACT.nmMore=()=>{V.nm.n++;rerender()};ACT.nmShow=()=>{V.nm.done=true;rerender()};ACT.nmNew=()=>{nameNew();rerender()};

/* Tug of thread: two teams, one question at a time; the teacher gives the pull. Four pulls ahead wins */
function tugQ(){const T=clsTaught(),p=shuffle(T)[0],q=shuffle(T.length>1?T.filter(x=>x!==p):T)[0],A=shuffle(p.anchors)[0],w=A[0].split(" / ")[0].split(" "),c=Math.max(2,Math.ceil(w.length*.55)),m=shuffle(p.page.moments)[0],tn=p.page.turn.turns[0];
  const im=shuffle(IMAGES.filter(x=>x.l.some(l=>l[0]===p.id)&&x.l.some(l=>l[0]!==p.id)))[0];
  return shuffle([
   {q:`Which poem is this from? “${m.q.replace(/ \/ /g," / ")}”`,a:`‘${p.title}’, ${/[–,]/.test(m.l)?"lines":"line"} ${m.l}`},
   w.length>3?{q:`Finish the line from ‘${p.title}’: “${w.slice(0,c).join(" ")} …”`,a:`“${A[0].replace(/ \/ /g," / ")}”`}:null,
   tn?{q:`Where does ‘${p.title}’ turn, and what changes?`,a:`Line ${tn.line}: ${tn.label}`}:null,
   im?{q:`Quote a line from ‘${p.title}’ for the index under “${im.n}”.`,a:im.l.filter(l=>l[0]===p.id).map(l=>`“${l[2]}” (line ${l[1]})`).join(", or ")+". Accept any other that fits."}:null,
   q!==p?{q:`One difference between ‘${p.title}’ and ‘${q.title}’, with a word from each.`,a:`Judge it: is it a real difference, and are both quotations exact? ${p.title}: ${p.idea} ${q.title}: ${q.idea}`}:null
  ].filter(Boolean))[0]}
function tugBoard(){const G=V.tug||(V.tug={at:0,q:tugQ(),a:false,n:1,last:0}),win=Math.abs(G.at)>=4,x=300+G.at*52;
  return `<p class="kick">Tug of thread${win?"":` · question ${G.n}`}</p>
  <svg class="tug" viewBox="0 0 600 96" role="img" aria-label="${win?(G.at<0?"Red wins":"Blue wins"):G.at===0?"The knot is in the middle":(G.at<0?"Red":"Blue")+" is ahead by "+Math.abs(G.at)}"><path class="mk" d="M92 30V66M508 30V66M300 38V58"/><g filter="url(#cp-crayon)"><path class="ra" d="M20 48C${x*.35} ${40+(G.last?6:0)} ${x*.7} 56 ${x-12} 48"/><path class="rb" d="M580 48C${580-(580-x)*.35} 56 ${580-(580-x)*.7} 40 ${x+12} 48"/><g class="kn" style="--from:${-(G.last||0)*52}px"><path class="ra" d="M${x-14} 48c4-16 24-14 22 0s-20 14-18 0"/><path class="rb" d="M${x+14} 48c-4 16-24 14-22 0s20-14 18 0"/></g></g></svg>
  ${win?`<p class="bt">${G.at<0?"Red wins.":"Blue wins."}</p><div class="row"><button type="button" class="btn pri" data-act="tugNew">Play again</button></div>`:`<p class="bt tug-q">${esc(G.q.q)}</p>${G.a?`<p class="cls-why">${esc(G.q.a)}</p>`:""}
  <div class="row"><button type="button" class="btn${G.a?"":" pri"}" data-act="tugA">${G.a?"Hide the answer":"Show the answer"}</button><button type="button" class="btn tug-r" data-act="tug" data-v="-1">Red pulls</button><button type="button" class="btn tug-b" data-act="tug" data-v="1">Blue pulls</button><button type="button" class="btn" data-act="tug" data-v="0">Nobody</button></div><p class="note cls-top">Teams confer for a minute, then one voice answers. First to pull the knot past their post wins.</p>`}`}
ACT.tug=b=>{const G=V.tug,v=+b.dataset.v;G.at+=v;G.last=v;G.n++;G.a=false;G.q=tugQ();rerender();G.last=0};ACT.tugA=()=>{V.tug.a=!V.tug.a;V.tug.last=0;rerender()};ACT.tugNew=()=>{V.tug=null;rerender()};

/* the board timer: a red thread that runs out */
setInterval(()=>{const e=$(".tm-th");if(e&&T&&T.id===(e.dataset.c||"cls"))e.style.setProperty("--p",T.left/((+e.dataset.m||V.clsMin||10)*60))},500);

const CW_BOARD={words:cwBoard,name:nameBoard,tug:tugBoard};
const tnote=p=>{const N=TNOTE[p.id];return N?`<dl class="tn"><dt>The usual muddle</dt><dd>${esc(N.muddle)}</dd><dt>Ask</dt><dd>${esc(N.ask)}</dd><dt>Then complicate it</dt><dd>${esc(N.push)}</dd></dl>`:""};
{const _c=VIEWS.classroom;VIEWS.classroom=(a,b)=>{if(a&&BOARDS.some(x=>x[0]===a)&&V.clsFrom!==ROUTE.key){V.cls=a;V.clsFrom=ROUTE.key}
  let h=_c(a,b);const B=CW_BOARD[V.cls];if(B)h=h.replace(/<div class="board" id="board">[^]*$/,()=>`<div class="board" id="board">${B()}</div></div>`);
  else if(CLS_POEM.includes(V.cls)){const p=clsPoem();h=h.replace(/<\/div>\s*$/,()=>`</div><details class="cls-tn"><summary>A note on teaching ‘${esc(p.title)}’</summary>${tnote(p)}</details>`)}
  return h}}
