/* =====================================================================
   SHELF GAMES: Emblem match, Odd one out, Matchmaker (routes #play.match, #play.odd, #play.mm).
   Game state lives in V.sh; best scores go in dPlay().match / .odd / .mm (under U.notes.play).
   ===================================================================== */
const SH_TICK='<svg class="sh-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 13.5l5.5 5.5L21 5"/></svg>';
const shShort=t=>{t=String(t||"").trim();const m=t.match(/^.*?[.!?](\s|$)/);t=(m?m[0]:t).trim();return t.length>150?t.slice(0,147).replace(/\s+\S*$/,"")+"…":t};
const shQ=s=>String(s).replace(/ \/ /g," ");
const shHead=(kick,h,lede)=>`${dBack}<header class="head"><p class="kick">${kick}</p><h2 class="h2">${h}</h2>${lede?`<p class="lede">${lede}</p>`:""}</header>`;
function shBest(k,n){const b=+dPlay()[k]||0;return b?` <b>Best: ${b} of ${n}.</b>`:""}
function shSave(k,score){const P=dPlay();if(score>(+P[k]||0)){P[k]=score;save()}}
/* the answer takes the focus; the page moves only if some of the answer would be out of sight, and only as far as it needs to */
function shFocus(){const m=$("#sh-msg");if(!m)return;m.focus({preventScroll:true});const a=m.closest(".wd-why,.up-why")||m,r=a.getBoundingClientRect(),low=Math.max(r.bottom,...$$(".row",a.parentNode).map(x=>x.getBoundingClientRect().bottom));
  if(low>innerHeight-14)window.scrollBy({top:Math.min(low-innerHeight+18,r.top-150),behavior:dQuiet()?"auto":"smooth"});else if(r.top<120)window.scrollBy(0,r.top-150)}

function shelfView(a,b){
  if(a==="match")return shMatchView();
  if(a==="odd")return shOddView();
  if(a==="mm")return shMmView();
  return "";
}

/* ---------- emblem match ---------- */
function shMatchNew(){const ps=shuffle(POEMS.filter(p=>EMB[p.id]&&p.idea)).slice(0,6).map(p=>p.id);
  V.sh=Object.assign(V.sh||{},{m:{ids:ps,left:shuffle(ps),right:shuffle(ps),done:[],first:{},tries:{},sel:null,shake:null,msg:"Pick a drawing, then the poem it belongs to."}})}
function shMatchView(){
  if(!V.sh||!V.sh.m)shMatchNew();const M=V.sh.m,won=M.done.length===M.ids.length,sc=M.ids.filter(id=>M.first[id]).length;
  if(won&&!M.saved){M.saved=true;shSave("match",sc)}
  const btnE=id=>{const d=M.done.includes(id);return `<button type="button" class="sh-e${M.sel===id?" sel":""}${d?" done":""}" data-act="shMatchPick" data-side="e" data-id="${id}" aria-pressed="${M.sel===id}" aria-label="Drawing for ‘${esc(POEM(id).title)}’${d?", matched":""}"${d?' aria-disabled="true"':""}>${emb(id)}${d?SH_TICK:""}</button>`};
  const btnT=id=>{const d=M.done.includes(id);return `<button type="button" class="sh-t${d?" done":""}${M.shake===id&&!dQuiet()?" shake":""}" data-act="shMatchPick" data-side="t" data-id="${id}"${d?' aria-disabled="true"':""}><b>${esc(POEM(id).title)}</b><span class="mono">${esc(POEM(id).poet)}</span>${d?SH_TICK:""}</button>`};
  return `${shHead("Games · the fifteen","Emblem match","Each poem has a small crayon drawing in this book. Can you tell whose is whose? Tap a drawing, then the title it belongs to.")}
  <div class="d-rbar">${dStars(sc,6)}<span class="mono">${M.done.length} of 6 matched</span></div>
  <div class="sh-cols"><div class="sh-col" role="group" aria-label="Drawings">${M.left.map(btnE).join("")}</div><div class="sh-col" role="group" aria-label="Titles">${M.right.map(btnT).join("")}</div></div>
  <p class="d-msg" id="sh-msg" tabindex="-1" aria-live="polite">${won?"":esc(M.msg)}</p>
  ${M.done.length?`<div class="d-tied"><p class="kick">What the drawings show</p>${M.done.map(id=>{const p=POEM(id);return `<div class="d-tie"><b>${esc(p.title)}</b><span>${esc(EMB_WHY[p.id])}</span></div>`}).join("")}</div>`:""}
  ${won?`<div class="d-win">${dStars(sc,6)}<p class="d-hand">${sc} of 6 first time.${sc===6?" Not one wrong tap.":""}</p><button type="button" class="btn pri" data-act="shMatchNew">New six</button></div>`:`<div class="row" style="margin-top:12px"><button type="button" class="btn sm" data-act="shMatchNew">New six</button></div>`}`;
}
ACT.shMatchPick=b=>{const M=V.sh.m,id=b.dataset.id,side=b.dataset.side;if(M.done.includes(id))return;M.shake=null;
  if(side==="e"){M.sel=M.sel===id?null:id;M.msg=M.sel?"Now tap the title.":"Pick a drawing, then the poem it belongs to.";rerender();const n=$(`.sh-e[data-id="${id}"]`);n&&n.focus();return}
  if(!M.sel){M.msg="Tap a drawing first.";rerender();return}
  const e=M.sel;M.tries[e]=(M.tries[e]||0)+1;
  if(e===id){M.done.push(id);if(M.tries[e]===1)M.first[id]=true;M.sel=null;M.msg=`Yes: ‘${POEM(id).title}’.`}
  else{M.first[e]=false;M.shake=id;M.msg="Not that one. Look at the drawing again.";M.sel=null}
  rerender();const n=$(`.sh-t[data-id="${id}"]`);n&&n.focus()};
ACT.shMatchNew=()=>{shMatchNew();rerender()};

/* ---------- odd one out ---------- */
function shOddNew(){const pool=POEMS.filter(p=>p.anchors.length>=3);
  const qs=shuffle(pool).slice(0,8).map(p=>{const own=shuffle(p.anchors).slice(0,3).map(a=>({p:p.id,q:a[0],l:a[1]}));
    const o=POEM(dNear(p,1)[0]),oa=shuffle(o.anchors)[0];
    const odd={p:o.id,q:oa[0],l:oa[1],odd:true};return {items:shuffle(own.concat([odd])),home:p.id,odd:o.id}});
  V.sh=Object.assign(V.sh||{},{o:{n:0,score:0,res:[],qs,base:qs.length,pick:null}})}
function shOddView(){
  if(!V.sh||!V.sh.o)shOddNew();const Z=V.sh.o,N=Z.base;
  if(Z.n>=Z.qs.length){return `${shHead("Games · quotations","Odd one out")}
    <div class="d-win">${dStars(Z.score,N)}<p class="d-hand">${Z.score} of ${N}.${Z.score===N?" A keen eye for a voice.":""}</p>
    <div class="row" style="justify-content:center;margin-top:10px"><button type="button" class="btn pri" data-act="shOddNew">Eight more rounds</button><button type="button" class="btn sm" data-go="quotes">The quotation bank</button></div></div>`}
  const Q=Z.qs[Z.n];
  return `${shHead(`Games · quotations · ${dCount(Z,"round")}`,"Odd one out","Three of these four lines come from the same poem. One has wandered in from another. Tap the stranger.")}
  <div class="d-rbar">${dStars(Z.score,N)}</div>
  <div class="sh-quotes" role="group" aria-label="Four quotations">${Q.items.map((it,i)=>{const c=Z.pick!==null?(it.odd?" ok":i===Z.pick?" bad":""):"";
    return `<button type="button" class="sh-q${c}" data-act="shOddPick" data-i="${i}"${Z.pick!==null?' aria-disabled="true"':""}><span>“${esc(shQ(it.q))}”</span>${Z.pick!==null?`<span class="mono sh-src">‘${esc(POEM(it.p).title)}’ · line ${esc(it.l)}</span>`:""}</button>`}).join("")}</div>
  ${Z.pick!==null?`<p class="d-msg" id="sh-msg" tabindex="-1">${Q.items[Z.pick].odd?"<b>Yes.</b>":"<b>Not this time.</b>"} Three are from ‘${esc(POEM(Q.home).title)}’; the stranger is from ‘${esc(POEM(Q.odd).title)}’. ${(()=>{const it=Q.items.find(x=>x.odd);return esc(dMeans(POEM(Q.odd),it.q,it.l))})()}</p><div class="row"><button type="button" class="btn pri" data-act="shOddNext">${Z.n===Z.qs.length-1?"See your stars":"Next round"}</button></div>`:""}`;
}
ACT.shOddPick=b=>{const Z=V.sh.o;if(Z.pick!==null)return;const Q=Z.qs[Z.n];Z.pick=+b.dataset.i;const ok=!!Q.items[Z.pick].odd;Z.res[Z.n]=ok;if(ok&&!Q.again)Z.score++;if(!ok)dAgain(Z,Object.assign({},Q,{items:shuffle(Q.items)}));rerender();shFocus()};
ACT.shOddNext=()=>{const Z=V.sh.o;Z.n++;Z.pick=null;if(Z.n>=Z.qs.length)shSave("odd",Z.score);rerender()};
ACT.shOddNew=()=>{shOddNew();rerender()};

/* ---------- matchmaker ---------- */
function shMmNew(){const qs=shuffle(POEMS.filter(p=>(p.pairs||[]).length&&p.pairs.some(x=>POEM(x.w)))).slice(0,8).map(p=>{
    const good=shuffle(p.pairs.filter(x=>POEM(x.w)))[0],bad=shuffle(POEMS.filter(x=>x.id!==p.id&&!p.pairs.some(y=>y.w===x.id)&&!(x.pairs||[]).some(y=>y.w===p.id))).slice(0,3).map(x=>x.id);
    /* the second question: what do they share? two ideas from pairs that have neither poem in them */
    const why=shuffle([good.idea].concat(shuffle(POEMS.filter(x=>x.id!==p.id&&x.id!==good.w).flatMap(x=>(x.pairs||[]).filter(y=>y.w!==p.id&&y.w!==good.w).map(y=>y.idea)).filter((t,i,a)=>t!==good.idea&&a.indexOf(t)===i)).slice(0,2)));
    return {p:p.id,why,ans:good.w,opts:shuffle([good.w].concat(bad)),pair:good}});
  V.sh=Object.assign(V.sh||{},{x:{n:0,score:0,res:[],qs,pick:null,why:null,rs:0}})}
function shMmView(){
  if(!V.sh||!V.sh.x)shMmNew();const Z=V.sh.x,N=Z.qs.length;
  if(Z.n>=N){return `${shHead("Games · comparison","Matchmaker")}
    <div class="d-win">${dStars(Z.score,N)}<p class="d-hand">${Z.score} of ${N}.${Z.score===N?" Every poem found its partner.":""}</p><p>You gave the right reason ${Z.rs} ${Z.rs===1?"time":"times"}. In the exam it is the reason that earns the marks.</p>
    <div class="row" style="justify-content:center;margin-top:10px"><button type="button" class="btn pri" data-act="shMmNew">Eight more matches</button><button type="button" class="btn sm" data-go="pairs">Pairs in the book</button></div></div>`}
  const Q=Z.qs[Z.n],p=POEM(Q.p),pr=Q.pair;
  return `${shHead(`Games · comparison · match ${Z.n+1} of ${N}`,"Matchmaker","Here is one poem. Which of these four would you pair it with in a comparison? Think about what they share.")}
  <div class="d-rbar">${dStars(Z.score,N)}</div>
  <div class="sh-lone">${emb(p.id)}<div><b>‘${esc(p.title)}’</b><span class="mono">${esc(p.poet)}</span></div></div>
  <div class="d-opts" role="group" aria-label="Which poem pairs best?">${Q.opts.map(id=>{const c=Z.pick?(id===Q.ans?" ok":id===Z.pick?" bad":""):"";return `<button type="button" class="btn d-opt${c}" data-act="shMmPick" data-id="${id}"${Z.pick?' aria-disabled="true"':""}>${emb(id)}<span>‘${esc(POEM(id).title)}’</span></button>`}).join("")}</div>
  ${Z.pick?`<div class="d-msg" id="sh-msg" tabindex="-1"><p>${Z.pick===Q.ans?"<b>Yes.</b>":`<b>There is a better one:</b> ‘${esc(POEM(Q.ans).title)}’. ${(()=>{const h=p.heads.filter(k=>POEM(Z.pick).heads.includes(k));return h.length?`You could argue for yours, because both belong under ${esc(HEAD(h[0]).name.toLowerCase())}, but you would have less to say.`:"Yours shares no theme with it in this guide."})()}`} What do the two poems share?</p></div>
   <div class="mm-why" role="group" aria-label="What do they share?">${Q.why.map((t,k)=>`<button type="button" class="up-o${Z.why!==null?(t===pr.idea?" ok":k===Z.why?" bad":""):""}" data-act="shMmWhy" data-v="${k}"${Z.why!==null?' aria-disabled="true"':""}>${esc(t.charAt(0).toUpperCase()+t.slice(1))}</button>`).join("")}</div>
   ${Z.why!==null?`${pr.sim?`<p><b>Alike:</b> ${esc(pr.sim)}</p>`:""}${pr.diff?`<p><b>Different:</b> ${esc(pr.diff)}</p>`:""}<div class="row"><button type="button" class="btn pri" data-act="shMmNext">${Z.n===N-1?"See your stars":"Next match"}</button></div>`:""}`:""}`;
}
ACT.shMmPick=b=>{const Z=V.sh.x;if(Z.pick)return;const Q=Z.qs[Z.n];Z.pick=b.dataset.id;const ok=Z.pick===Q.ans;Z.res[Z.n]=ok;if(ok)Z.score++;rerender();shFocus()};
ACT.shMmWhy=b=>{const Z=V.sh.x;if(Z.why!==null)return;const Q=Z.qs[Z.n];Z.why=+b.dataset.v;if(Q.why[Z.why]===Q.pair.idea)Z.rs++;rerender();const n=$("#main [data-act=shMmNext]");n&&n.focus({preventScroll:true})};
ACT.shMmNext=()=>{const Z=V.sh.x;Z.n++;Z.pick=Z.why=null;if(Z.n>=Z.qs.length)shSave("mm",Z.score);rerender()};
ACT.shMmNew=()=>{shMmNew();rerender()};
