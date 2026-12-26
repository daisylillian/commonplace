/* ================= 28.2 IN TEN MINUTES (25 Dec 2026) =================
   #drills.sprint: two unseen poems and the real shape of question 28.2, cut down to what earns the marks. Read both, choose
   two methods, write one comparison for each, then check them against the guide's own notes on that pair (UNSEEN_SETS grid).
   Sets come easiest first. State: V.spr {k set, m [rows chosen], done, ab}. Saved: U.notes.sprint.<set>_<row>. */
Object.assign(SPOT,{twoleaf:`<path class="b" d="M6 10H50V84H6ZM70 10H114V84H70Z"/><path class="b" d="M14 22H42M14 32H36M14 42H40M78 22H106M78 32H100M78 42H104"/><path class="r" d="M40 58C52 46 68 46 80 58M74 50L81 58L71 60"/><path class="r" d="M80 72C68 80 52 80 40 72M46 80L39 72L49 70"/>`});
Object.assign(SPOT_WASH,{twoleaf:`<path class="wy" d="M8 12H52V86H8Z"/><path class="wb" d="M72 12H116V86H72Z"/>`});
const SPR=()=>UNSEEN_SETS.filter(s=>!s.pending&&(s.grid||[]).length>=4&&s.model2&&UN(s.a)&&UN(s.b)&&visible(UN(s.a))&&visible(UN(s.b)));
const sprSay=(k,i)=>{const n=U.notes.sprint;return n&&typeof n==="object"&&typeof n[k+"_"+i]==="string"?n[k+"_"+i]:""};
const sprDone=()=>SPR().filter(s=>s.grid.some((_,i)=>sprSay(s.id,i).trim().split(/\s+/).length>11)).length;
function sprNew(){const L=SPR(),old=V.spr&&V.spr.k,fresh=L.filter(s=>!s.grid.some((_,i)=>sprSay(s.id,i).trim())&&s.id!==old);V.spr={k:(fresh[0]||shuffle(L.filter(s=>s.id!==old))[0]||L[0]).id,m:[],done:false,ab:"a"}}
/* only what can be seen for certain in a sentence */
function sprNotes(t,A,B){const s=t.toLowerCase().replace(/'/g,"’"),out=[],nm=p=>[p.title,p.poet.split(" ").pop()].some(x=>s.includes(x.toLowerCase().replace(/'/g,"’")));if(!t.trim())return ["Nothing written yet. Even one sentence about both poems is a start."];
  if(t.trim().split(/\s+/).length<14)out.push("Short so far. Say what the method makes a reader think or feel in each poem.");
  if(!nm(A)||!nm(B))out.push("Name both poems or both poets.");
  if(!/\b(but|whereas|while|yet|although|however|unlike|both|similarly|also)\b/.test(s))out.push("Nothing joins the two halves yet. Try ‘whereas’ or ‘both’.");
  if(!/[‘“"][^’”"]{2,}[’”"]/.test(t.replace(/\b’\w/g,"")))out.push("Add a few words from each poem, in quotation marks.");
  return out}
const sprPoem=p=>`<section class="spr-po" data-k="${p.id}"><h3>${esc(p.title)}</h3><p class="note">${esc(p.poet)}</p><div>${allLinesS(p)}</div></section>`;
const allLinesS=p=>{let n=0;return textOf(p).stanzas.map(s=>`<div class="spr-s">${s.map(l=>{n++;return `<p><i>${n%5===0?n:""}</i><span>${esc(l)}</span></p>`}).join("")}</div>`).join("")};
function sprView(){if(!V.spr||!SPR().some(s=>s.id===V.spr.k))sprNew();const Z=V.spr,s=UNSEEN_SETS.find(x=>x.id===Z.k),A=UN(s.a),B=UN(s.b),n=sprDone();
  return `${drBack}<header class="head"><p class="kick">Section C · practice</p><h2 class="h2" data-place="28.2 in ten minutes">28.2 in ten minutes</h2><p class="lede">Question 28.2 is worth 8 marks, all of them for comparing methods. You don’t need an introduction. Two good comparisons will do.</p></header>
  <div class="dr-pl spr-q"><div class="qbox"><span class="mono">28.2 · practice</span>${esc(s.q272||s.q2).replace("[8 marks]","[8\u00a0marks]")}</div><div class="dr-ck">${clockHTML("sprint",10,"",true)}</div></div>
  <div class="spr"><div class="spr-l"><div class="seg spr-ab" role="group" aria-label="Which poem">${[["a",A],["b",B]].map(([k,p])=>`<button type="button" data-act="sprAb" data-v="${k}" aria-pressed="${Z.ab===k}">${esc(p.title)}</button>`).join("")}</div><div class="spr-two" data-ab="${Z.ab}">${sprPoem(A)}${sprPoem(B)}</div></div>
  <div class="spr-r"><ol class="dr-steps"><li><b>Read both, then choose two methods to compare</b><div class="spr-m" role="group" aria-label="Methods">${s.grid.map((g,i)=>`<button type="button" class="chip" data-act="sprM" data-i="${i}" aria-pressed="${Z.m.includes(i)}">${esc(g[0])}</button>`).join("")}</div>${S.show===1&&!Z.m.length?`<p class="note">Not sure? Images are often the easiest to start with. Then try how each poem ends.</p>`:""}</li>
   ${Z.m.map((i,k)=>{const g=s.grid[i],x=Z.done?sprNotes(sprSay(s.id,i),A,B):null;return `<li><b>Compare: ${esc(g[0])}</b>${S.show===1?`<p class="note">‘${esc(A.title)}’ uses … to suggest …, whereas ‘${esc(B.title)}’ …</p>`:""}${ta(`notes.sprint.${s.id}_${i}`,S.show===1?"":"Both poems in every sentence if you can",4,"Comparison "+(k+1))}
     ${x?`${x.length?`<ul class="dr-say">${x.map(t=>`<li>${t}</li>`).join("")}</ul>`:`<p class="dr-v v2">Both poems named, some of their words quoted, and something joining the two.</p>`}<div class="spr-g"><p class="note">What this guide would say</p><p><b>${esc(A.title)}:</b> ${esc(g[1])}</p><p><b>${esc(B.title)}:</b> ${esc(g[2])}</p></div>`:""}</li>`}).join("")}</ol>
   ${Z.m.length?`<div class="row"><button type="button" class="btn pri" data-act="sprCheck">${Z.done?"Check them again":Z.m.length<2?"Check this one":"Check both"}</button><button type="button" class="btn" data-act="sprNew">Two different poems</button></div>`:`<div class="row"><button type="button" class="btn" data-act="sprNew">Two different poems</button></div>`}
   ${Z.done?`<details class="spr-mod"><summary>Compare yours with a whole model answer</summary><p>${esc(s.model2)}</p><p class="note">Written for this guide. Find one thing it does that yours doesn’t, and add that to yours.</p></details>`:""}${n?`<p class="note">You have written about ${n} of ${SPR().length} pairs.</p>`:""}</div></div>`}
ACT.sprAb=b=>{V.spr.ab=b.dataset.v;$(".spr-two").dataset.ab=b.dataset.v;$$(".spr-ab button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))};
ACT.sprM=b=>{const Z=V.spr,i=+b.dataset.i,at=Z.m.indexOf(i);if(at>=0)Z.m.splice(at,1);else{if(Z.m.length===2)Z.m.shift();Z.m.push(i)}Z.done=false;const y=$(".spr-two").scrollTop;rerender();$(".spr-two").scrollTop=y;const t=$(`[data-act="sprM"][data-i="${i}"]`);t&&t.focus({preventScroll:true})};
ACT.sprCheck=()=>{V.spr.done=true;if(T&&T.id==="sprint")T.running=false;const y=$(".spr-two").scrollTop;rerender();$(".spr-two").scrollTop=y;const f=$(".spr-r .dr-say,.spr-r .dr-v");f&&f.scrollIntoView({block:"nearest"})};
ACT.sprNew=()=>{sprNew();if(T&&T.id==="sprint")T=null;rerender();window.scrollTo(0,0)};
{const _d=VIEWS.drills;VIEWS.drills=a=>a==="sprint"?sprView():_d(a)}
