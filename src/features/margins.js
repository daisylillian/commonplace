/* ================= THE MARGINS (25 Dec 2026) =================
   Two made-up earlier readers disagree in the margins of the fifteen poems (src/content/margins.js): Winifred Page in pencil,
   and R. in blue, who writes back. The pupil takes a side and says why, which is the start of an argued reading.
   On a poem page: the Margins tool (ptState.marg). On a page of their own: #play.margins, and #play.margins.<poem>. For a
   class: the Take sides board. Saved: U.notes.marg.<poem>_<n> ("w", "r" or "n") and U.notes.margSay.<poem>_<n>. */
Object.assign(SPOT,{margins:`<path class="b" d="M26 6H94V90H26ZM40 6V90"/><path class="b" d="M50 20H84M50 30H78M50 50H84M50 60H72M50 74H82"/><path class="r" d="M4 40L20 24L25 29L9 45L2 47ZM17 27L22 32"/><path class="b" d="M118 52L102 68L97 63L113 47ZM97 63L95 70L102 68"/><path class="r" d="M46 34C56 38 70 32 80 36"/>`});
Object.assign(SPOT_WASH,{margins:`<path class="wy" d="M42 8H96V92H42Z"/><path class="wr" d="M6 42L22 26L27 31L11 47Z"/><path class="wb" d="M120 54L104 70L99 65L115 49Z"/>`});
V.mg=V.mg||{};
const MG_ALL=Object.keys(MARGINS).flatMap(p=>MARGINS[p].map((m,i)=>({p,i,k:p+"_"+i})));
const mgLine=(pid,q)=>allLines(POEM(pid)).findIndex(l=>l.includes(q))+1;
const mgPick=k=>{const m=U.notes.marg;return m&&typeof m==="object"&&["w","r","n"].includes(m[k])?m[k]:""};
const mgCount=()=>MG_ALL.filter(x=>mgPick(x.k)).length;
const MG_SIDE=[["w","With Winifred"],["r","With R."],["n","With neither"]];
const mgHand=(who,t)=>`<p class="arg-${who}">${esc(t)} <i>${who==="w"?"W. P.":"R."}</i></p>`;
const mgStart={w:"I agree with Winifred, because the word ‘…’ …",r:"I agree with R., because the word ‘…’ …",n:"I would say …, because the word ‘…’ …"};
function mgBody(x,open){const m=MARGINS[x.p][x.i],k=x.k,s=mgPick(k);
  return `${mgHand("w",m[1])}${open||s?`${mgHand("r",m[2])}<div class="arg-side"><span class="seg" role="group" aria-label="Whose side are you on?">${MG_SIDE.map(([v,l])=>`<button type="button" data-act="mgSide" data-k="${k}" data-v="${v}" aria-pressed="${s===v}">${l}</button>`).join("")}</span></div>${s?`<div class="arg-y">${ta("notes.margSay."+k,mgStart[s],2,"Your reason, in one sentence")}</div>`:""}`:`<button type="button" class="btn sm arg-o" data-act="mgOpen" data-k="${k}">Somebody wrote back</button>`}`}
/* under a line of the poem, when the Margins tool is on */
let mgMemo={};
function mgAt(p,n){if(!MARGINS[p.id])return "";if(!mgMemo[p.id])mgMemo[p.id]=MARGINS[p.id].map(m=>mgLine(p.id,m[0]));const i=mgMemo[p.id].indexOf(n);if(i<0)return "";const x={p:p.id,i,k:p.id+"_"+i};return `<div class="arg" id="arg-${x.k}">${mgBody(x,V.mg[x.k])}</div>`}
ACT.mgOpen=b=>{V.mg[b.dataset.k]=1;const k=b.dataset.k;rerender();const s=$(`[data-act="mgSide"][data-k="${k}"]`);s&&s.focus({preventScroll:true})};
ACT.mgSide=b=>{const {k,v}=b.dataset;if(!U.notes.marg||typeof U.notes.marg!=="object")U.notes.marg={};const was=mgPick(k);if(was===v)delete U.notes.marg[k];else U.notes.marg[k]=v;V.mg[k]=1;save();rerender();
  const s=$(`[data-act="mgSide"][data-k="${k}"][data-v="${v}"]`);s&&s.focus({preventScroll:true});if(!was&&mgCount()===MG_ALL.length)toast("You have taken a side in all thirty. The margins are yours now.")};

/* ---------- a page of arguments ---------- */
function mgView(b){const at=POEM(b)?b:"";
  if(!at){const n=mgCount();return `${shHead("Games · readings","Arguments in the margins","Winifred Page, who used to own this book, wrote in it in pencil. Somebody who signed only ‘R.’ wrote back in blue. They disagree about every poem. Read both, take a side, and give your reason.")}
   <p class="note">Both readers are made up. ${n?`You have taken a side in ${n} of ${MG_ALL.length}.`:"The arguments are worth having."}</p>
   <div class="arg-list">${POEMS.map(p=>`<button type="button" data-go="play.margins.${p.id}">${emb(p.id)}<b>${esc(p.title)}</b><span class="arg-w">${esc(MARGINS[p.id][0][1])}</span><i>${MARGINS[p.id].map((_,i)=>({w:"with Winifred",r:"with R.",n:"with neither"})[mgPick(p.id+"_"+i)]||"").filter(Boolean).join(", ")||"not read yet"}</i></button>`).join("")}</div>`}
  const p=POEM(at),nx=POEMS[(POEMS.indexOf(p)+1)%15];
  return `${dBackTo("play.margins","All the arguments")}<header class="head"><p class="kick">Arguments in the margins</p><h2 class="h2">${esc(p.title)}</h2><p class="lede">${esc(p.poet)}. Read the line first and decide what you think. Then see what two other readers made of it.</p></header>
   <div class="arg-pg">${MARGINS[at].map((m,i)=>{const n=mgLine(at,m[0]),L=allLines(p);return `<section class="arg-c"><blockquote>${n>1?`<span class="arg-c0">${esc(L[n-2])}</span>`:""}<span>${esc(L[n-1])}</span></blockquote><p class="note">Line ${n}</p><div class="arg">${mgBody({p:at,i,k:at+"_"+i},V.mg[at+"_"+i])}</div></section>`}).join("")}</div>
   <div class="row" style="margin-top:20px"><button type="button" class="btn pri" data-go="play.margins.${nx.id}">Next poem</button><button type="button" class="btn" data-act="mgPoem" data-p="${at}">Read the whole poem</button></div>
   <p class="note" data-d="2" style="margin-top:12px">In an essay, a second reading like this can sit beside your own: “Some readers may see …, but the word ‘…’ suggests …”</p>`}
const dBackTo=(h,t)=>`<p class="d-back"><button type="button" class="link" data-go="${h}">← ${t}</button></p>`;
ACT.mgPoem=b=>{ptState(b.dataset.p).marg=true;go("poem."+b.dataset.p)};
{const _v=shelfView;shelfView=(a,b)=>a==="margins"?mgView(b):_v(a,b)}

/* ---------- for a class: hands up for each side ---------- */
function mgBoard(){const p=clsPoem(),i=(V.mgB||0)%MARGINS[p.id].length,m=MARGINS[p.id][i],T=V.mgT||(V.mgT={w:0,r:0}),n=mgLine(p.id,m[0]);
  const col=(w,t)=>`<section>${mgHand(w,t)}<div class="arg-v"><button type="button" class="btn" data-act="mgVote" data-v="${w}" aria-label="Add a hand for ${w==="w"?"Winifred":"R."}">Hands up: ${T[w]}</button></div></section>`;
  return `<div class="row cls-top cls-pick"><label class="lab" for="cls-p">Poem</label><select class="inp" id="cls-p" data-ch="clsP">${clsTaught().map(x=>`<option value="${x.id}"${x.id===p.id?" selected":""}>${esc(x.title)} · ${esc(x.poet)}</option>`).join("")}</select></div>
   <p class="bt">${esc(allLines(p)[n-1])}</p><p class="cap">‘${esc(p.title)}’, line ${n}</p><div class="arg-b">${col("w",m[1])}${V.mgR?col("r",m[2]):`<section class="arg-wait"><button type="button" class="btn pri" data-act="mgReply">Show the reply</button></section>`}</div>
   <p class="cls-why">Take a side, and give one word from the line as your reason. Then argue the other side.</p><div class="row"><button type="button" class="btn" data-act="mgNext">Another argument</button></div>`}
ACT.mgVote=b=>{V.mgT[b.dataset.v]++;rerender();const x=$(`[data-act="mgVote"][data-v="${b.dataset.v}"]`);x&&x.focus({preventScroll:true})};
ACT.mgReply=()=>{V.mgR=1;rerender();const x=$('[data-act="mgVote"][data-v="r"]');x&&x.focus({preventScroll:true})};
ACT.mgNext=()=>{V.mgB=((V.mgB||0)+1)%2;V.mgR=0;V.mgT=null;rerender()};
CW_BOARD.sides=mgBoard;BOARDS.splice(BOARDS.findIndex(b=>b[0]==="pair"),0,["sides","Take sides","Teach"]);
