/* =====================================================================
   DELIGHT: the Play shelf (blackout poems, the red thread, ransom notes),
   the manicule hunt and its certificate, the ribbon bookmark, the Cold call board, and a few
   small surprises. Everything kept goes under U.notes (blackout, play, ribbon, p16, cc) and U.eggs
   (h.1–h.7 for the hands; the x.… secrets listed in D_FLY).
   ===================================================================== */

/* ---------- small helpers ---------- */
const D_STAR='<svg class="d-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l2.9 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.3 5.7 21l1.6-7.1L1.9 9.1l7.2-.7Z"/></svg>';
const dRnd=(n,s)=>{let x=Math.sin(n*12.9898+(s||0)*78.233)*43758.5453;return x-Math.floor(x)};   /* deterministic 0–1 */
function dPlay(){if(!U.notes.play||typeof U.notes.play!=="object")U.notes.play={};return U.notes.play}
function dBump(k){const P=dPlay();P[k]=(+P[k]||0)+1;save()}
const dStars=(on,total)=>`<span class="d-stars" role="img" aria-label="${on} gold star${on===1?"":"s"}${total?" out of "+total:""}">${Array.from({length:total||on},(_,i)=>`<span class="d-st${i<on?" on":""}">${D_STAR}</span>`).join("")}</span>`;
const dBack=`<p class="d-back"><button type="button" class="btn sm" data-go="recall">← All the games</button></p>`;
const dBackS=`<p class="d-back"><button type="button" class="btn sm" data-go="play">← Back to the Scrapbook</button></p>`;
/* a missed question comes back at the end of the round until it is right (twice at most); only first tries score */
const dAgain=(Z,Q)=>{const n=(Q.again||0)+1;if(n<=2)Z.qs.push(Object.assign({},Q,{again:n}))};
const dCount=(Z,word)=>Z.qs[Z.n].again?`one you missed`:`${word} ${Z.n+1} of ${Z.base}`;
/* what the guide says a line means, if it is one of the poem's key moments */
const dMeans=(p,q,l)=>{const m=p.page.moments.find(m=>m.q===q||String(m.l)===String(l));return m?m.lens.m:""};

/* ---------- the shelf ---------- */
const D_HANDS=[[1,"home",".tp-begun"],[2,"poems",".head .lede"],[3,"poem",".meta"],[4,"quotes",".head .lede"],[5,"pairs",".head .lede"],[6,"method",".head .lede"],[7,"book",".head .lede"]];
const dFound=()=>D_HANDS.filter(h=>(U.eggs||[]).includes("h."+h[0])).length;

VIEWS.play=(a,b)=>{
  if(a==="blackout")return dBlackoutView(b);
  if(a==="thread")return dThreadView();
  if(a==="ransom")return dRansomView();
  if(a==="cert")return dCertView();
  if(typeof shelfView==="function"){const h=shelfView(a,b);if(h)return h}
  if(typeof flyleafView==="function"&&a==="flyleaf")return flyleafView();
  return scrapView()
};

/* ---------- blackout poem ---------- */
function dBoGet(pid){const s=(U.notes.blackout||{})[pid]||"";const set=new Set();s.split(",").forEach(r=>{if(!r)return;const [x,y]=r.split("-").map(Number);if(isNaN(x))return;for(let i=x;i<=(isNaN(y)?x:y);i++)set.add(i)});return set}
function dBoPut(pid,set){const a=[...set].sort((x,y)=>x-y),out=[];for(let i=0;i<a.length;i++){let j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;out.push(j>i?a[i]+"-"+a[j]:String(a[i]));i=j}
  if(!U.notes.blackout||typeof U.notes.blackout!=="object")U.notes.blackout={};U.notes.blackout[pid]=out.join(",");saveSoon()}
function dBoWords(p){let n=0;return p.text.stanzas.map(st=>st.map(l=>l.split(" ").filter(Boolean).map(w=>({w,i:n++}))))}
function dBoFound(p,set){return p.text.stanzas.length?dBoWords(p).map(st=>st.map(l=>l.filter(x=>!set.has(x.i)).map(x=>x.w).join(" ")).filter(Boolean)).filter(st=>st.length):[]}
function dBlackoutView(pid){
  const p=POEM(pid)||POEM(S.lastPoem)||POEMS[0];const set=dBoGet(p.id);
  return `${dBackS}<header class="head"><p class="kick">Scrapbook · found poetry</p><h2 class="h2">Blackout poem</h2><p class="lede">Tap a word to black it out; tap again to bring it back. The words you leave make a found poem. Your marker strokes keep themselves.</p></header>
  <div class="d-pick" role="group" aria-label="Choose a poem">${POEMS.map(q=>`<button type="button" class="chip" data-go="play.blackout.${q.id}" aria-pressed="${q.id===p.id}">${esc(q.title)}</button>`).join("")}</div>
  <div class="d-bo">
    <div class="d-bo-leaf" id="d-bo" data-p="${p.id}">
      <span class="d-tape" aria-hidden="true"></span>
      <p class="mono">‘${esc(p.title)}’ · ${esc(p.poet)}</p>
      <div class="d-bo-text" role="group" aria-label="Words of the poem. Pressed words are blacked out.">${dBoWords(p).map(st=>`<div class="d-bo-st">${st.map(l=>`<div class="d-bo-ln">${l.map(x=>`<button type="button" class="d-w" data-act="dBo" data-i="${x.i}" aria-pressed="${set.has(x.i)}">${esc(x.w)}</button>`).join(" ")}</div>`).join("")}</div>`).join("")}</div>
    </div>
    <aside class="d-bo-side">
      <div class="row"><button type="button" class="btn pri" data-act="dBoRead">Read what’s left</button><button type="button" class="btn sm" data-act="dBoHear">${IC.hear} Hear it</button></div>
      <div class="row"><button type="button" class="btn sm" data-act="dBoAll">Black out everything</button><button type="button" class="btn sm" data-act="dBoClear">Clear the page</button></div>
      <p class="note">A good way in: black out everything, then tap to rescue only the words you want.</p>
      <div class="d-found" id="d-found" aria-live="polite"></div>
      <div class="d-bo-q" id="d-bo-q" hidden><div class="row"><button type="button" class="btn sm" data-act="dBoCopy">Copy it</button><button type="button" class="btn sm" data-go="play">See it in the Scrapbook</button></div>
       <p><b>What did you leave out, and what did that change?</b> That is also a way of asking what the poet put in.</p>${ta("notes.boWhy."+p.id,"Without the … , the poem sounds …",3,"What you left out, and what that changed")}</div>
    </aside>
  </div>`;
}
function dBoSet(){const leaf=$("#d-bo");return leaf?{leaf,pid:leaf.dataset.p,set:new Set($$(".d-w[aria-pressed=true]",leaf).map(b=>+b.dataset.i))}:null}
ACT.dBo=b=>{const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));const s=dBoSet();dBoPut(s.pid,s.set);if($("#d-found").innerHTML)ACT.dBoRead()};
ACT.dBoAll=()=>{const s=dBoSet();$$(".d-w",s.leaf).forEach(b=>b.setAttribute("aria-pressed","true"));dBoPut(s.pid,dBoSet().set);$("#d-found").innerHTML=""};
/* no confirm(): the artifact frame blocks browser dialogs, so the page clears at once and the toast offers Undo */
ACT.dBoClear=()=>{const s=dBoSet();if(!s.set.size){toast("The page is already clear");return}V.undoBo={pid:s.pid,set:s.set};
  $$(".d-w",s.leaf).forEach(b=>b.setAttribute("aria-pressed","false"));dBoPut(s.pid,new Set());$("#d-found").innerHTML="";toastUndo("Page cleared","undoBo")};
ACT.undoBo=()=>{const u=V.undoBo;if(!u)return;V.undoBo=null;dBoPut(u.pid,u.set);$("#toast").hidden=true;toast("Marker strokes put back");if(ROUTE.v==="play")rerender()};
ACT.dBoRead=()=>{const s=dBoSet();const p=POEM(s.pid);const st=dBoFound(p,s.set);const all=s.set.size===0;
  $("#d-found").innerHTML=all?`<p class="note">Nothing blacked out yet: this is still all ${esc(p.poet)}’s poem.</p>`:!st.length?`<p class="note">Every word is blacked out. Tap a few to rescue them.</p>`:
  `<div class="d-found-slip"><p class="mono">Found in ‘${esc(p.title)}’</p>${st.map(x=>`<p>${x.map(esc).join("<br>")}</p>`).join("")}<p class="d-hand d-sign">you, and ${esc(p.poet)}</p></div>`;
  $("#d-bo-q").hidden=all||!st.length};
ACT.dBoCopy=()=>{const s=dBoSet(),t=dBoFound(POEM(s.pid),s.set).map(x=>x.join("\n")).join("\n\n")+`\n\nfound in ‘${POEM(s.pid).title}’`;try{navigator.clipboard.writeText(t).then(()=>toast("Copied"),()=>toast("Select the poem and copy it"))}catch(e){toast("Select the poem and copy it")}};
ACT.dBoHear=()=>{const s=dBoSet();const st=dBoFound(POEM(s.pid),s.set);speak(st.map(x=>x.join("\n")).join("\n\n")||"Nothing left to read.")};

/* ---------- the red thread ---------- */
function dThreadNew(){const pick=[],used=new Set();shuffle(PAIRS).forEach(x=>{if(pick.length<4&&!used.has(x.a)&&!used.has(x.b)){pick.push(x);used.add(x.a);used.add(x.b)}});
  const spare=shuffle(POEMS.filter(p=>!used.has(p.id))).slice(0,2).map(p=>p.id);
  V.dT={pairs:pick,spare,cards:shuffle([...used,...spare]),done:[],sel:null,miss:0,msg:"",fresh:-1,counted:false}}
const dTpair=(a,b)=>V.dT.pairs.findIndex(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));
const dTof=id=>V.dT.done.find(i=>V.dT.pairs[i].a===id||V.dT.pairs[i].b===id);
function dThreadView(){
  if(!V.dT)dThreadNew();const T=V.dT,win=T.done.length===T.pairs.length;
  if(win&&!T.counted){T.counted=true;dBump("thread")}
  return `${dBack}<header class="head"><p class="kick">Games · comparison</p><h2 class="h2">The red thread</h2><p class="lede">Ten poems are pinned to the board. Eight of them make four pairs, and two are there to mislead you. Tap a poem, then the one it pairs with best.</p></header>
  <div class="d-board" id="d-board"><svg class="d-threads" id="d-threads" aria-hidden="true"></svg>
   ${T.cards.map((id,k)=>{const p=POEM(id),d=dTof(id);const lab=`‘${p.title}’ by ${p.poet}`+(d!==undefined?", tied to ‘"+POEM(V.dT.pairs[d].a===id?V.dT.pairs[d].b:V.dT.pairs[d].a).title+"’":"");
     return `<button type="button" class="d-pc${d!==undefined?" tied":""}${win&&T.spare.includes(id)?" spare":""}" style="--r:${((dRnd(k,3)-.5)*5).toFixed(2)}deg" data-act="dTh" data-id="${id}" aria-pressed="${T.sel===id}" aria-label="${esc(lab)}"${d!==undefined?' aria-disabled="true"':""}><span class="d-pinhead" aria-hidden="true"></span>${emb(id)}<b>${esc(p.title)}</b><span class="mono">${esc(p.poet)}</span></button>`}).join("")}
  </div>
  <p class="d-msg" id="d-msg" aria-live="polite">${T.msg}</p>
  ${T.done.length?`<div class="d-tied"><p class="kick">Threads tied · ${T.done.length} of ${T.pairs.length}</p>${T.done.map(i=>{const x=T.pairs[i];return `<div class="d-tie"><b>‘${esc(POEM(x.a).title)}’ ~ ‘${esc(POEM(x.b).title)}’</b><span>${esc(x.idea)}</span><span class="note">${esc(x.diff)}</span></div>`}).join("")}</div>`:""}
  ${win?`<div class="d-win">${dStars(Math.max(1,4-T.miss),4)}<p class="d-hand">Board finished${T.miss?"":" without a single wrong pin"}.</p><p>‘${T.spare.map(x=>esc(POEM(x).title)).join("’ and ‘")}’ were the two left over.</p>
   ${(()=>{const x=T.pairs[T.done[T.done.length-1]];return `<div class="d-one"><p><b>One sentence before you go.</b> ‘${esc(POEM(x.a).title)}’ and ‘${esc(POEM(x.b).title)}’ share ${esc(x.idea)}. Where do they part?</p>${ta("notes.weave."+x.a+"_"+x.b,"Both … , but …",2,"One sentence with both poems in it")}</div>`})()}<button type="button" class="btn pri" data-act="dThNew">A new board</button></div>`:`<div class="row" style="margin-top:12px"><button type="button" class="btn sm" data-act="dThNew">Shuffle a new board</button></div>`}`;
}
ACT.dTh=b=>{const T=V.dT,id=b.dataset.id;if(dTof(id)!==undefined)return;
  if(!T.sel||T.sel===id){T.sel=T.sel===id?null:id;T.msg=T.sel?`Pinned ‘${esc(POEM(id).title)}’. Now tap its partner.`:"";T.fresh=-1}
  else{const i=dTpair(T.sel,id);const A=POEM(T.sel),B=POEM(id);
    if(i>=0){T.done.push(i);T.fresh=i;T.msg=`Tied. ‘${esc(A.title)}’ and ‘${esc(B.title)}’ share <b>${esc(T.pairs[i].idea)}</b>.`}
    else{const r=PAIRS.concat(ROUTES).find(x=>(x.a===T.sel&&x.b===id)||(x.a===id&&x.b===T.sel));T.miss++;T.fresh=-1;
      T.msg=r?`A real link (${esc(r.idea)}), but each of these has a closer partner on this board.`:T.spare.includes(id)||T.spare.includes(T.sel)?`No. One of those two may not have a partner on this board at all.`:`Not this pair. Who is loved in each one, and what gets in the way?`}
    T.sel=null}
  rerender();const nb=$(`.d-pc[data-id="${id}"]`);nb&&nb.focus()};
ACT.dThNew=()=>{dThreadNew();rerender()};
function dDrawThreads(){const bd=$("#d-board"),sv=$("#d-threads");if(!bd||!sv||!V.dT)return;const R0=bd.getBoundingClientRect();
  sv.setAttribute("viewBox",`0 0 ${R0.width} ${R0.height}`);
  const pin=id=>{const c=$(`.d-pc[data-id="${id}"] .d-pinhead`,bd);const r=c.getBoundingClientRect();return [r.left+r.width/2-R0.left,r.top+r.height/2-R0.top]};
  sv.innerHTML=V.dT.done.map(i=>{const x=V.dT.pairs[i],[x1,y1]=pin(x.a),[x2,y2]=pin(x.b);const d=Math.hypot(x2-x1,y2-y1);let mx=(x1+x2)/2,my=Math.max(y1,y2)+30+d*.18;
    if(Math.abs(x2-x1)<R0.width*.2){const out=mx<R0.width/2?-1:1;mx+=out*(40+d*.3);my=(y1+y2)/2}   /* same column: bow out to the side */
    return `<path class="d-thr${i===V.dT.fresh?" fresh":""}" pathLength="1" d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`}).join("")}
window.addEventListener("resize",()=>{if(ROUTE.v==="play"&&ROUTE.a==="thread"){if(V.dT)V.dT.fresh=-1;dDrawThreads()}});

/* other poems to choose from: any at Must know, ones that share a theme from Useful up */
const dNear=(p,n)=>{const R=shuffle(POEMS.filter(x=>x.id!==p.id));return (S.show>1?R.filter(x=>x.heads.some(h=>p.heads.includes(h))).concat(R):R).filter((x,i,a)=>a.indexOf(x)===i).slice(0,n).map(x=>x.id)};

/* ---------- ransom note ---------- */
function dRansom(text,seed){let k=0;return text.split(" / ").map(line=>line.split(" ").map(w=>`<span class="d-rw">${[...w].map(c=>{k++;const v=Math.floor(dRnd(k,seed)*6);const r=((dRnd(k,seed+1)-.5)*14).toFixed(1);const y=((dRnd(k,seed+2)-.5)*.18).toFixed(2);
  return `<span class="d-rl d-l${v}" style="--r:${r}deg;--y:${y}em">${esc(c)}</span>`}).join("")}</span>`).join(" ")).join("<br>")}
function dRansomNew(){V.dR={n:0,score:0,res:[],base:8,qs:shuffle(POEMS).slice(0,8).map(p=>{const ai=Math.floor(Math.random()*p.anchors.length);return {p:p.id,ai,opts:shuffle([p.id].concat(dNear(p,3))),seed:Math.floor(Math.random()*90)+5}}),pick:null}}
function dRansomView(){
  if(!V.dR)dRansomNew();const Z=V.dR,N=Z.base;
  if(Z.n>=Z.qs.length){const P=dPlay();const best=+P.ransom||0;
    return `${dBack}<header class="head"><p class="kick">Games · quotations</p><h2 class="h2">Ransom note</h2></header>
    <div class="d-win">${dStars(Z.score,N)}<p class="d-hand">${Z.score} of ${N}.${Z.score===N?" Every note returned to its owner.":Z.score>=best&&Z.score?" Your best yet.":""}</p>
    ${(()=>{const M=Z.qs.filter((q,i)=>i<N&&!Z.res[i]);return M.length?`<div class="d-lost"><p>The ones that got away the first time. Keep any you want to learn.</p>${M.map(q=>{const a=POEM(q.p).anchors[q.ai];return `<p><span>‘${esc(a[0])}’ <i>${esc(POEM(q.p).title)}</i></span>${keepBtn(q.p,a[0],a[1])}</p>`}).join("")}</div>`:""})()}
    <div class="row" style="justify-content:center;margin-top:10px"><button type="button" class="btn pri" data-act="dRNew">Eight more notes</button><button type="button" class="btn sm" data-go="quotes">The quotation bank</button></div></div>`}
  const Q=Z.qs[Z.n],p=POEM(Q.p),a=p.anchors[Q.ai];
  return `${dBack}<header class="head"><p class="kick">Games · quotations · ${dCount(Z,"note")}</p><h2 class="h2">Ransom note</h2><p class="lede">Someone has cut a must-know line out of the anthology and stuck it back together. Which poem was it taken from?</p></header>
  <div class="d-rbar">${dStars(Z.score,N)}</div>
  <figure class="d-note"><span class="d-tape" aria-hidden="true"></span><blockquote><span class="sr">${esc(a[0].replace(/ \/ /g," "))}</span><span aria-hidden="true">${dRansom(a[0],Q.seed)}</span></blockquote></figure>
  <div class="d-opts" role="group" aria-label="Which poem?">${Q.opts.map(id=>{const c=Z.pick?(id===Q.p?" ok":id===Z.pick?" bad":""):"";return `<button type="button" class="btn d-opt${c}" data-act="dR" data-id="${id}"${Z.pick?' aria-disabled="true"':""}>${emb(id)}<span>‘${esc(POEM(id).title)}’</span></button>`}).join("")}</div>
  ${Z.pick?`<p class="d-msg" id="d-msg" tabindex="-1">${Z.pick===Q.p?"<b>Yes.</b>":`<b>Not this time.</b> It is from ‘${esc(p.title)}’.`} Line ${esc(a[1])}: “${esc(a[0])}” ${esc(dMeans(p,a[0],a[1]))}${Z.pick===Q.p||(Q.again||0)>1?"":" It will come round again."}</p><div class="row"><button type="button" class="btn pri" data-act="dRNext">${Z.n===Z.qs.length-1?"See your stars":"Next note"}</button></div>`:""}`;
}
ACT.dR=b=>{const Z=V.dR;if(Z.pick)return;const Q=Z.qs[Z.n];Z.pick=b.dataset.id;const ok=Z.pick===Q.p;Z.res[Z.n]=ok;if(ok&&!Q.again)Z.score++;if(!ok)dAgain(Z,Q);rerender();const m=$("#d-msg");m&&m.focus()};
ACT.dRNext=()=>{const Z=V.dR;Z.n++;Z.pick=null;if(Z.n>=Z.qs.length){const P=dPlay();if(Z.score>(+P.ransom||0)){P.ransom=Z.score;save()}}rerender()};
ACT.dRNew=()=>{dRansomNew();rerender()};

/* ---------- the manicule hunt ---------- */
function dHands(){const v=ROUTE.v;const h=D_HANDS.find(x=>x[1]===v);if(!h)return;const root=$("#v-"+v);if(!root||$(".d-mani",root))return;const spot=$(h[2],root);if(!spot)return;
  const got=(U.eggs||[]).includes("h."+h[0]);const b=document.createElement("button");b.type="button";b.className="d-mani"+(got?" got":"");b.dataset.act="dMani";b.dataset.n=h[0];
  b.setAttribute("aria-label",got?"A small pointing hand, already found":"A small pointing hand");b.textContent="☞";spot.append(" ",b)}
ACT.dMani=b=>{const k="h."+b.dataset.n;if(!Array.isArray(U.eggs))U.eggs=[];
  if(U.eggs.includes(k)){toast("You’ve found this one already · "+dFound()+" of 7");return}
  U.eggs.push(k);save();b.classList.add("got","pop");b.setAttribute("aria-label","A small pointing hand, already found");const f=dFound();
  toast(f===7?"7 of 7 manicules found! A certificate waits in the Scrapbook":f+" of 7 manicules found")};

function dCertView(){
  const f=dFound();
  if(f<7)return `${dBackS}<div class="d-locked"><p class="d-hand">This page is still blank.</p><p>${f} of 7 small hands found. ${f?"Keep looking in the margins.":"They point from the margins, if you look small."}</p></div>`;
  const nm=dPlay().name||"";const d=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  return `<div class="d-cert-tools row">${dBackS.replace(/<\/?p[^>]*>/g,"")}<button type="button" class="btn sm pri" data-act="dPrint">Print it</button></div>
  <article class="d-cert">
    <span class="d-tape d-t1" aria-hidden="true"></span><span class="d-tape d-t2" aria-hidden="true"></span>
    <p class="mono">Commonplace · a certificate of noticing</p>
    <h2 class="d-cert-h"><span class="sr">Seven of seven</span><span aria-hidden="true">${dRansom("Seven of seven",11)}</span></h2>
    <p class="d-cert-body">This is to certify that</p>
    <label class="sr" for="d-cert-name">Your name</label><input class="d-cert-name" id="d-cert-name" data-store="notes.play.name" value="${esc(nm)}" placeholder="write your name here" autocomplete="off">
    <p class="d-cert-body">found all seven small hands hidden in the margins of this book, and so has shown the habit every good reader of poetry needs: <em>noticing the small things.</em></p>
    <div class="d-cert-foot"><span class="d-seal">${D_STAR}<span>☞</span></span><p class="d-hand">${esc(d)}</p></div>
    <svg class="d-cert-thread" viewBox="0 0 400 40" aria-hidden="true"><path d="M4 30C60 4 110 40 170 18S280 2 330 26 390 30 396 10"/></svg>
  </article>`;
}
ACT.dPrint=()=>{try{window.print()}catch(e){toast("Use your browser’s print button")}};

/* ---------- after every render ---------- */
function dPost(){try{dHands();dRibbon();dInk();dFlower();dSixteen();dCopyNo()}catch(e){console.error(e)}}
AFTER.play=(a)=>{if(a==="thread")dDrawThreads()};
{const m=document.getElementById("main");if(m&&"MutationObserver" in window)new MutationObserver(dPost).observe(m,{childList:true})}

/* ---------- small surprises ---------- */
/* 1. a gold star sticker when a poem is marked studied */
{const orig=ACT.markStudied;if(orig)ACT.markStudied=(b,e)=>{orig(b,e);if(U.studied[b.dataset.p])dSticker("Studied!")}}
function dSticker(word){const s=document.createElement("div");s.className="d-sticker";s.setAttribute("aria-hidden","true");s.innerHTML=D_STAR+`<span>${esc(word)}</span>`;
  s.style.setProperty("--r",((Math.random()-.5)*24).toFixed(1)+"deg");document.body.append(s);setTimeout(()=>s.remove(),1900)}
/* 2. type the word "commonplace" anywhere (not in a box) and the book turns to night for a moment */
{let buf="",nightT=0;document.addEventListener("keydown",e=>{const t=e.target;if(t&&/input|textarea|select/i.test(t.tagName||"")||e.ctrlKey||e.metaKey||e.altKey||!e.key||e.key.length!==1)return;
  buf=(buf+e.key.toLowerCase()).slice(-11);if(buf!=="commonplace")return;buf="";
  R.setAttribute("data-d-night","");dEgg("x.night");toast("Goodnight, reader.");clearTimeout(nightT);nightT=setTimeout(()=>R.removeAttribute("data-d-night"),7000)})}

/* ---------- the other secrets: x.flower, x.seal, x.p16, x.copy, x.night ---------- */
/* the flyleaf: every secret beyond the hands, each with a pencilled riddle (shown on the Play shelf, #play.flyleaf) */
const D_FLY=[
 ["x.flower","Something pressed","Study five, then visit the fifteen: / a flower is pressed where the poems are seen."],
 ["x.seal","Something tied","Down at the foot, two threads are tied: / untie the knot and look inside."],
 ["x.p16","Something missing","Fifteen poems stand in line; / the sixteenth slot is yours, not mine."],
 ["x.copy","Something numbered","Your own book is numbered by what you keep: / find the number, and tap it to peep."],
 ["x.night","A word said to the dark","Type the book’s own name in the air, / and night will fall for a moment there."],
 ["x.kiss","What Shelley asks","Type the thing the speaker begs at the end: / four letters, and crayon kisses descend."],
 ["x.swans","A pair for life","Type the birds that mate for life, / and watch two glide past the strife."],
 ["x.knell","The knell","On Byron’s page a bell is drawn: / ring it three times for a love that’s gone."],
 ["x.tape","The tape measure","On Armitage’s page, tap the tape: / the distance will unreel and take its shape."],
 ["x.moon","The priceless moon","Type what the bride is worth, not sold, / and a moon will rise in silver and gold."],
 ["x.star","The little star","Beside the name a small star shines: / tap it five times between the lines."],
 ["x.blot","The ink blot","In your own book a blot of ink: / tap it, and see what readers think."],
 ["x.bday","The candle","On the timeline a candle waits / by the next birthday among the dates."],
 ["x.fifteen","All fifteen","Open every poem’s page, / all fifteen, from age to age."],
 ["x.close","The close reader","Weigh the evidence, claim by claim: / five right in a row earns a reader’s name."],
 ["x.volta","The volta","Up twice, down twice, left, right, left, right, then B and A: / the page will turn, the sonnet’s way."],
 ["x.iamb","Da-DUM","Type the foot that walks the line, / and the book’s own name will keep in time."],
 ["x.enjamb","Over the edge","Select a phrase that spills across a break / in any poem, and see the shape you make."],
 ["x.love","Counting love","Type the first word of the cluster’s name, / and count how often the poems say the same."],
 ["x.leaf","Something falling","Something drifts down the title page: / catch it as it falls, at any age."],
 ["x.grey","Neutral tones","Type the name of the poet of the pond, / and watch the colour drain from all beyond."],
 ["x.rove","No more a roving","Open the book past the midnight chime, / and a lord will tell you it is time."],
 ["x.kite","Anchor and kite","One holds, the other flies: / type the one that climbs the skies."],
 ["x.orbit","Out of orbit","Type the path a satellite keeps, / and watch one wrenched into the deep."],
 ["x.vines","Wild vines","Type what grows about the tree / in sonnet twenty-nine, and see."],
 ["x.movie","Fizzy tomorrows","Type what Duffy calls those tomorrows, bright and new, / and the page will turn to an old photograph’s hue."],
 ["x.pulse","The good heart","At the top of the grandfather’s climb, tap the drawing there, / and feel a slow pulse in the air."],
 ["x.morse","Messages","On the page of letters between two lives, / tap the drawing: see what arrives."],
 ["x.furrow","The furrow","On Heaney’s page, tap the drawing once, / and an expert’s line runs straight across."],
 ["x.hare","Shy as a leveret","Type the young hare the farmer names, / and watch it run from all his claims."],
 ["x.suns","Three suns","Type what lights the sky at Eden Rock, three times bright, / and the page will whiten in that light."]
];
const D_X=D_FLY.map(e=>e[0]);
const dXFound=()=>D_X.filter(k=>(U.eggs||[]).includes(k)).length;
function dEgg(k,quiet){if(!Array.isArray(U.eggs))U.eggs=[];if(U.eggs.includes(k))return false;U.eggs.push(k);save();
  const n=dXFound();if(!quiet)setTimeout(()=>toast(n===D_X.length?`All ${n} secrets on the flyleaf found. The book is illuminated: look in Settings`:`${n} of ${D_X.length} secrets on the flyleaf found`),2300);
  if(n===D_X.length&&typeof flyAll==="function")flyAll();return true}
const dQuiet=()=>!!S.calm||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);

/* 1. the ribbon: a red silk bookmark hanging from the top of the page. U.notes.ribbon={h,t,at} */
function dRib(){const r=U.notes.ribbon;return r&&typeof r==="object"&&typeof r.h==="string"&&r.h?r:null}
function dPlace(){if(ROUTE.v==="face"&&typeof facePair==="function"){const [A,B]=facePair(ROUTE.a,ROUTE.b);return A.title.split(" – ")[0]+" and "+B.title.split(" – ")[0]}if(ROUTE.v==="poem")return pname(ROUTE.a||S.lastPoem)||"A poem";if(ROUTE.v==="soon"&&V.soon&&typeof soonName==="function")return "Test soon: "+soonName(V.soon.k);if(ROUTE.v==="steps"){const P=SB_PAGES.find(p=>p.id===ROUTE.a);return P?P.t+(ROUTE.b&&typeof sbName==="function"?": "+sbName(ROUTE.b):""):"Step by step"}const h=$("#main h2");const t=h?(h.dataset.place||h.textContent).replace(/\s+/g," ").trim():"";return (t||ROUTE.v).slice(0,48)}
function dRibbon(){const main=$("#main");if(!main)return;let w=$("#d-rib-w");
  if(!w){w=document.createElement("div");w.id="d-rib-w";w.className="d-rib-w";w.innerHTML='<button type="button" class="d-ribbon" data-act="dRibbon"><span class="sr"></span></button><span class="d-rib-tag" aria-hidden="true"></span>';main.before(w)}
  const b=$(".d-ribbon",w),r=dRib(),home=ROUTE.v==="home",here=!!r&&r.h===ROUTE.key&&!home;
  b.setAttribute("aria-pressed",String(here));
  const lab=home?(r?"Go back to your ribbon: "+r.t:"The ribbon: open a page, then lay it there to keep your place"):here?"Your ribbon is here. Click to lift it":"Lay the ribbon here to keep your place";
  b.setAttribute("aria-label",lab);b.title=home&&r?"Your ribbon is at "+r.t:here?"Your ribbon is here":"Keep my place";
  w.classList.toggle("home",home);w.hidden=R.dataset.board!==undefined&&ROUTE.v==="classroom"}
function dTag(msg){const t=$(".d-rib-tag");if(!t)return;t.textContent=msg;t.classList.add("on");clearTimeout(dTag.t);dTag.t=setTimeout(()=>t.classList.remove("on"),1800)}
ACT.dRibbon=b=>{const r=dRib();
  if(ROUTE.v==="home"){if(r)go(r.h);else toast("Open a page first, then lay the ribbon there");return}
  if(r&&r.h===ROUTE.key){delete U.notes.ribbon;save();dRibbon();toast("Ribbon lifted");return}
  U.notes.ribbon={h:ROUTE.key,t:dPlace(),at:new Date().toISOString()};save();dRibbon();toast("Place kept");dTag(U.notes.ribbon.t);
  if(!dQuiet()){b.classList.remove("sway");void b.offsetWidth;b.classList.add("sway")}};

/* 2. the poem's emblem draws itself in crayon when a poem page opens (not on a redraw of the same page) */
function dInk(){if(ROUTE.v!=="poem")return;const v=$("#v-poem");if(!v||v.classList.contains("still"))return;const sv=$(".ph-emb .emb",v);if(!sv||sv.classList.contains("d-ink"))return;
  if(dQuiet())return;let k=0;$$("path,circle",sv).forEach(el=>{if(el.getAttribute("stroke-dasharray")||el.classList.contains("f"))return;el.setAttribute("pathLength","1");el.style.setProperty("--k",k++)});
  sv.style.setProperty("--n",k);sv.classList.add("d-ink")}

/* 3. a pressed pansy in the margin once five poems are studied ("pansies, that's for thoughts") */
const D_PANSY='<svg viewBox="0 0 64 64" aria-hidden="true"><g class="d-pz"><path class="p1" d="M32 30C22 14 8 18 12 30C14 36 24 36 32 32"/><path class="p1" d="M32 30C42 14 56 18 52 30C50 36 40 36 32 32"/><path class="p2" d="M32 33C20 36 16 50 26 52C32 53 33 42 32 33Z"/><path class="p2" d="M32 33C44 36 48 50 38 52C32 53 31 42 32 33Z"/><path class="p3" d="M32 33C28 44 30 54 32 56C34 54 36 44 32 33Z"/><circle class="eye" cx="32" cy="32" r="2.6"/><path class="stem" d="M32 56C33 60 30 62 26 63"/></g></svg>';
function dFlower(){const v=ROUTE.v;if(v!=="poems"&&v!=="book")return;const root=$("#v-"+v);if(!root||$(".d-flower",root))return;
  if(POEMS.filter(p=>U.studied[p.id]).length<5)return;const got=(U.eggs||[]).includes("x.flower");
  const b=document.createElement("button");b.type="button";b.className="d-flower"+(got?" got":"");b.dataset.act="dFlower";b.setAttribute("aria-label","A pressed flower in the margin");b.setAttribute("aria-expanded","false");b.innerHTML=D_PANSY;root.prepend(b)}
ACT.dFlower=b=>{const open=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(open));let n=b.nextElementSibling;
  if(open){if(!n||!n.classList.contains("d-flower-n")){n=document.createElement("p");n.className="d-flower-n d-hand";n.innerHTML=`“And there is pansies, that’s for thoughts.” <span>Ophelia, in <i>Hamlet</i>. Pressed here for the ${POEMS.filter(p=>U.studied[p.id]).length} poems you have studied: thoughts kept flat between the pages.</span>`;b.after(n)}n.hidden=false;b.classList.add("got");dEgg("x.flower")}
  else if(n&&n.classList.contains("d-flower-n"))n.hidden=true};

/* 4. the sixteenth poem: an empty slot after the fifteen, for the one the pupil writes */
function dSixteen(){if(ROUTE.v!=="poems")return;const root=$("#v-poems");if(!root||$(".d-p16",root))return;const txt=(U.notes.p16||"");
  const d=document.createElement("div");d.className="d-p16";
  d.innerHTML=`<button type="button" class="d-p16-b" data-act="dP16" aria-expanded="${!!txt}"><span class="d-p16-n">16</span><span class="d-p16-t">${txt?"Your poem":"&nbsp;"}</span></button>
   <div class="d-p16-x"${txt?"":" hidden"}><p class="d-hand">Every commonplace book ends with the owner’s own lines.</p><p class="note">Write four lines about someone you love (or have lost, or argue with). Use one method from the fifteen on purpose: a turn, an image that changes, a line that breaks early. Then say which poem taught you it.</p>
   ${ta("notes.p16","Four lines of your own …",5,"Your sixteenth poem")}</div>`;root.append(d)}
ACT.dP16=b=>{const x=b.nextElementSibling;const open=x.hidden;x.hidden=!open;b.setAttribute("aria-expanded",String(open));if(open){dEgg("x.p16");const t=$("textarea",x);t&&t.focus()}};

/* 5. the knot in the footer: untie it to open a short history of commonplace books (the two threads loosen and part) */
const D_HIST=`<p class="d-hand">A short history of the commonplace</p>
 <p><b>The name.</b> A “common place” is a translation of the Latin <i>locus communis</i>: a shared heading under which arguments and examples could be gathered.</p>
 <p><b>The habit.</b> In 1512 Erasmus told students to keep a notebook divided under headings, and to copy into it whatever they read that was worth keeping. Tudor grammar-school pupils were taught to keep one.</p>
 <p><b>The index.</b> John Locke published his own method for indexing a commonplace book, so that a line could be found again years later.</p>
 <p><b>For you.</b> Copy quotations under ideas, such as loss, power or memory, rather than under poems. When a Section B question names an idea, the lines you need are already together.</p>`;
function dSeal(){const k=$("#col-knot");if(!k||$("#d-hist"))return;const h=document.createElement("div");h.id="d-hist";h.className="d-hist";h.hidden=true;h.innerHTML=D_HIST;k.after(h)}
ACT.dSeal=b=>{const h=$("#d-hist"),open=h.hidden;h.hidden=!open;b.setAttribute("aria-expanded",String(open));b.classList.toggle("untied",open);b.setAttribute("aria-label",open?"The threads, untied. Tie them again?":"Two threads tied in a knot. Untie them?");if(open){dEgg("x.seal");h.scrollIntoView({block:"nearest",behavior:dQuiet()?"auto":"smooth"})}};

/* 6. the copy number in the colophon: a roman numeral for the lines kept */
const dRoman=n=>{if(!n)return "nil";let s="";[[1000,"m"],[900,"cm"],[500,"d"],[400,"cd"],[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]].forEach(([v,r])=>{while(n>=v){s+=r;n-=v}});return s};
function dCopyNo(){if(ROUTE.v!=="book")return;const c=$("#v-book .head .kick");if(!c)return;let b=$("#d-copy");
  if(!b){b=document.createElement("button");b.type="button";b.id="d-copy";b.className="d-copy";b.dataset.act="dCopy";c.append(" · ",b)}
  const n=U.saved.length;b.textContent="Copy no. "+dRoman(n)+".";b.setAttribute("aria-label","Copy number "+dRoman(n))}
ACT.dCopy=()=>{const n=U.saved.length;dEgg("x.copy");toast(n?`Copy no. ${dRoman(n)}: one for each of the ${n} line${n===1?"":"s"} you have kept. A commonplace book is numbered by what its owner keeps.`:"Copy no. nil: keep a line with ☞ and the number will change.")};
dSeal();

/* ---------- for teachers: a Cold call board in Classroom ---------- */
const D_CCQ=["Which poem is this from, and who is speaking?","Which single word would you explode first? Why that one?","Is this before or after the poem’s turn? How do you know?","Which other poem would you pair it with, and why?","What is the speaker feeling here? Give one word, then a better one.","Which big idea does it belong to: intimacy, distance, power, family or memory?","What would be lost if this line were cut from the poem?"];
if(typeof BOARDS!=="undefined"&&!BOARDS.some(b=>b[0]==="call"))BOARDS.push(["call","Cold call"]);
function dCC(){if(!V.cc)V.cc={pool:"all",cur:null,shown:false,qi:0,bag:[],name:""};return V.cc}
function dCCDraw(){const C=dCC();const ps=C.pool==="all"?POEMS:C.pool==="studied"?POEMS.filter(p=>U.studied[p.id]):[POEM(C.pool)].filter(Boolean);const pool=(ps.length?ps:POEMS).flatMap(p=>p.anchors.map(a=>[p.id,a[0],a[1]]));
  let x;do{x=pool[Math.floor(Math.random()*pool.length)]}while(pool.length>1&&C.cur&&x[1]===C.cur[1]);C.cur=x;C.shown=false;C.qi=Math.floor(Math.random()*D_CCQ.length)}
function dCCNames(){return String((U.notes.cc&&U.notes.cc.names)||"").split(/\n|,/).map(s=>s.trim()).filter(Boolean)}
function dCCBoard(){const C=dCC();if(!C.cur)dCCDraw();const [pid,q,l]=C.cur,p=POEM(pid),names=dCCNames();
  return `<div class="d-cc">
   <div class="row cls-top"><label class="sr" for="d-cc-pool">Draw from</label><select class="inp" id="d-cc-pool" data-ch="dCCPool"><option value="all"${C.pool==="all"?" selected":""}>All fifteen poems</option><option value="studied"${C.pool==="studied"?" selected":""}>Poems marked studied</option>${POEMS.map(x=>`<option value="${x.id}"${C.pool===x.id?" selected":""}>${esc(x.title)}</option>`).join("")}</select>
     <button type="button" class="btn pri" data-act="dCCNext">Draw another</button><button type="button" class="btn" data-act="dCCQ">Another question</button></div>
   <p class="bq d-cc-q">${esc(q).replace(/ \/ /g,"<br>")}</p>
   <p class="d-cc-ask d-hand">${esc(D_CCQ[C.qi])}</p>
   <div class="row d-cc-src">${C.shown?`<span class="cap">${emb(pid)} ‘${esc(p.title)}’ · ${esc(p.poet)} · line ${esc(l)}</span>`:`<button type="button" class="btn" data-act="dCCShow">Reveal the poem</button>`}</div>
   <div class="d-cc-names cls-top">
     <div class="row"><button type="button" class="btn" data-act="dCCName">Pick a name</button><span class="d-cc-who d-hand" aria-live="polite">${esc(C.name)}</span>${names.length?`<span class="note">${names.length-C.bag.length} left before anyone is picked twice</span>`:""}</div>
     <details${names.length?"":" open"}><summary>Class names</summary><label class="note" for="f-notes-cc-names">One name per line (first names are plenty). Kept in this browser only.</label>${ta("notes.cc.names","Amira\nBen\nCiara …",4,"Class names")}</details>
   </div></div>`}
{const prev=AFTER.classroom;AFTER.classroom=(a,b)=>{if(prev)prev(a,b);if(V.cls==="call"){const bd=$("#board");if(bd)bd.innerHTML=dCCBoard()}}}
const dCCRe=()=>{const bd=$("#board");if(bd)bd.innerHTML=dCCBoard()};
ACT.dCCNext=()=>{dCCDraw();dCCRe()};
ACT.dCCQ=()=>{const C=dCC();C.qi=(C.qi+1)%D_CCQ.length;dCCRe()};
ACT.dCCShow=()=>{dCC().shown=true;dCCRe()};
CH.dCCPool=t=>{const C=dCC();C.pool=t.value;C.cur=null;dCCRe();const s=$("#d-cc-pool");s&&s.focus()};
ACT.dCCName=()=>{const C=dCC(),names=dCCNames();if(!names.length){toast("Add some names first, one per line");const t=$("#f-notes-cc-names");if(t){t.closest("details").open=true;t.focus()}return}let left=names.filter(n=>!C.bag.includes(n));if(!left.length){C.bag=[];left=names}
  C.name=left[Math.floor(Math.random()*left.length)];C.bag.push(C.name);dCCRe();const b=$('[data-act="dCCName"]');b&&b.focus()};
