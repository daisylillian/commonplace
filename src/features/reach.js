/* ================= ALWAYS IN REACH (22 Dec 2026) =================
   Phones and tablets (wherever the tabs fold into the Menu): once the header has scrolled away, a slim strip holds the Menu (with the page's name), Search and Top.
   Menu goes up to the real menu; closing it again without choosing goes back to the same place on the page.
   Wider screens: the tabs and tools stay put (the header is pinned by its brand row's height) and a Top button appears after a screen or so. Nothing is stored. */
const RC_MQ=matchMedia("(max-width:1100px),(max-height:480px)");
{const el=document.createElement("div");el.className="reach";el.id="reach";el.hidden=true;el.setAttribute("role","group");el.setAttribute("aria-label","Menu, search and top of page");
 el.innerHTML='<button type="button" class="rc-menu" data-reach="menu"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6H21M3 12H21M3 18H21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="rc-m">Menu</span><span class="rc-now"></span></button>'+
  '<button type="button" class="rc-ib" data-reach="search" aria-label="Search"><svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12.8 12.8 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>'+
  '<button type="button" class="rc-ib rc-top" data-reach="top" aria-label="Back to the top"><svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 3H16M10 18V7M5 11.5L10 6.5L15 11.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="rc-t">Top</span></button>';
 document.body.append(el);
 const bar=()=>$(".bar"),btn=()=>$("#menu-btn"),menu=()=>$("#menu"),seen=e=>!!e&&e.getClientRects().length>0,find=()=>[...document.querySelectorAll('[data-act="openSearch"]')].find(seen);
 const still=()=>S.calm||matchMedia("(prefers-reduced-motion:reduce)").matches;
 let tk=0,from=null,back=false;
 const sync=()=>{tk=0;const b=bar();if(!b)return;const slim=RC_MQ.matches,m=menu(),show=slim?b.getBoundingClientRect().bottom<=0&&!(m&&!m.hidden):scrollY>innerHeight*1.4;
  if(show){const has=seen(btn()),n=el.querySelector(".rc-now"),t=$(".mb-now").textContent||"This page";if(n.textContent!==t)n.textContent=t;
   el.toggleAttribute("data-nomenu",!has);el.querySelector('[data-reach="search"]').hidden=!find();
   el.querySelector(".rc-menu").setAttribute("aria-label",has?"Menu. This page: "+t:"Back to the top of "+t)}
  if(el.hidden===show)el.hidden=!show};
 const soon=()=>{if(!tk){tk=1;requestAnimationFrame(sync)}};
 window.addEventListener("scroll",soon,{passive:true});window.addEventListener("resize",soon);window.addEventListener("hashchange",soon);
 el.addEventListener("click",e=>{const x=e.target.closest("[data-reach]");if(!x)return;e.stopPropagation();const k=x.dataset.reach;
  if(k==="search"){const f=find();if(f)f.click();return}
  if(k==="menu"&&seen(btn())){from=scrollY;window.scrollTo({top:0,behavior:"instant"});btn().click();back=false;return}
  window.scrollTo({top:0,behavior:still()?"auto":"smooth"});const m=$("#main");if(m)try{m.focus({preventScroll:true})}catch(_){}});
 /* closed with the Menu button or Escape, nothing chosen: back to where they were */
 const onBtn=e=>!!(e.target instanceof Element&&e.target.closest("#menu-btn"));
 window.addEventListener("pointerdown",e=>{back=onBtn(e)},true);
 window.addEventListener("keydown",e=>{back=e.key==="Escape"||((e.key==="Enter"||e.key===" ")&&onBtn(e))},true);
 const m0=menu();if(m0)new MutationObserver(()=>setTimeout(()=>{if(m0.hidden){if(from!=null&&back){const y=from;window.scrollTo({top:y,behavior:"instant"});sync();const b=el.querySelector(".rc-menu");if(!el.hidden)b.focus({preventScroll:true})}from=null}soon()},0)).observe(m0,{attributes:true,attributeFilter:["hidden"]})}
/* how much of the header goes out of sight before it sticks: everything above the tabs (or above the Menu button where the tabs are folded away) */
function headPin(h){const t=[$("#tabs"),$("#menu-btn")].find(e=>e&&e.getClientRects().length);if(!h||!t)return 0;return Math.max(0,Math.round(t.getBoundingClientRect().top-h.getBoundingClientRect().top)-7)}

/* ---------- Next step at the foot of the main pages; a poem page makes its own (nextStepHTML) ---------- */
const NEXT_PAGE={
 poems:[["Meet one you have not read","Read it cold first, as an unseen.",'data-go="cold"'],["Find a pair","Which poems argue best together.",'data-go="pairs"']],
 pairs:[["Plan a comparison","Turn a pair into an answer.",'data-go="write"'],["Compare by theme","The fifteen poems, theme by theme.",'data-go="themes"']],
 themes:[["Find a pair","Two poems for the same theme.",'data-go="pairs"'],["Learn the quotations","Three lines from each poem.",'data-go="quotes"']],
 quotes:[["Test yourself on them","Finish the line, fill the gap.",'data-go="recall"'],["Plan a comparison","Put two of them side by side.",'data-go="write"']],
 play:[["Learn the quotations","Three lines from each poem.",'data-go="quotes"'],["Test yourself","Short games on all fifteen.",'data-go="recall"']],
 timeline:[["Find a pair","Old poem, new poem: what has changed?",'data-go="pairs"'],["The fifteen poems","Open any one of them.",'data-go="poems"']],
 ko:[["Test yourself","Short games on all fifteen.",'data-go="recall"'],["Past questions","Pick one and plan it.",'data-go="pastq"']],
 recall:[["Learn the ones you missed","The lines worth knowing by heart.",'data-go="quotes"'],["Plan a comparison","Use what you remembered.",'data-go="write"']],
 write:[["See a model answer","The same moves, in full paragraphs.",'data-go="models"'],["Past questions","Pick another and plan it.",'data-go="pastq"']],
 method:[["Try it on an unseen poem","Read one cold, step by step.",'data-go="cold"'],["Try it on the anthology","Any of the fifteen.",'data-go="poems"']],
 unseen:[["Read one cold","One poem, no notes, the Method beside you.",'data-go="cold"'],["Toolkit","What to look for, and what to call it.",'data-go="toolkit"']],
 cold:[["Answer a 28.1 question","One poem, 24 marks.",'data-go="u271"'],["Toolkit","What to look for, and what to call it.",'data-go="toolkit"']],
 u271:[["Compare it with a second poem","Question 28.2, 8 marks.",'data-go="u272"'],["Pitfalls","The mistakes that cost marks.",'data-go="pitfalls"']],
 u272:[["See a model","A comparison of methods, in full.",'data-go="umodels"'],["Sit a mock","Both unseen questions, against the clock.",'data-go="mock"']],
 toolkit:[["Use it on a poem","Read one cold.",'data-go="cold"'],["Hedging bank","Ways to say perhaps.",'data-go="hedging"']],
 hedging:[["Use one in an answer","One poem, 24 marks.",'data-go="u271"'],["Pitfalls","The mistakes that cost marks.",'data-go="pitfalls"']],
 pitfalls:[["Answer a 28.1 question","One poem, 24 marks.",'data-go="u271"'],["See the models","Answers that avoid them.",'data-go="umodels"']],
 umodels:[["Write your own","One poem, 24 marks.",'data-go="u271"'],["Sit a mock","Both unseen questions, against the clock.",'data-go="mock"']],
 mock:[["Compare with a model","See the same moves in full.",'data-go="umodels"'],["Pitfalls","Check your answer for these.",'data-go="pitfalls"']],
 exam:[["Past questions","Pick one and plan it.",'data-go="pastq"'],["See a model answer","What the marks look like on the page.",'data-go="models"']],
 pastq:[["Plan a comparison","Choose your second poem first.",'data-go="write"'],["See a model answer","The same moves, in full paragraphs.",'data-go="models"']],
 models:[["Plan your own","Two poems, one argument.",'data-go="write"'],["Grade routes","How an answer moves up.",'data-go="routes"']],
 routes:[["Plan a comparison","Try the next move up.",'data-go="write"'],["Examiners say","What helped, and what did not.",'data-go="feedback"']],
 feedback:[["Plan a comparison","Put the advice to use.",'data-go="write"'],["See a model answer","The same moves, in full paragraphs.",'data-go="models"']],
 ao:[["See a model answer","The AOs at work.",'data-go="models"'],["Plan a comparison","Two poems, one argument.",'data-go="write"']],
 book:[["Test yourself on your lines","Short games on what you have kept.",'data-go="recall"'],["Plan a comparison","Use two of the lines you kept.",'data-go="write"']],
 resources:[["The fifteen poems","Open any one of them.",'data-go="poems"'],["The Method","One way to meet any poem.",'data-go="method"']]};
function pageNext(r){const m=$("#main .view"),o=NEXT_PAGE[r.v];if(!o||!m||m.querySelector(".nextstep"))return;
  const [a,b]=o;m.insertAdjacentHTML("beforeend",`<section class="nextstep pg-next"><p class="ns-h">Next step</p><div class="ns-row"><button type="button" class="ns-go" ${a[2]}><b>${esc(a[0])}</b><span>${esc(a[1])}</span></button><button type="button" class="ns-go ns-2" ${b[2]}><b>Or: ${esc(b[0])}</b><span>${esc(b[1])}</span></button></div></section>`)}
/* paper is white and cannot be tapped: print in the light colours, and open the folds on the exam pages (elsewhere, what is open on the screen is what prints) */
{let was=null,shut=[];window.addEventListener("beforeprint",()=>{was=R.getAttribute("data-theme");R.setAttribute("data-theme","light");shut=["exam","ao","method","examday"].includes(ROUTE.v)?$$("#main details:not([open])"):[];shut.forEach(d=>d.open=true)});
 window.addEventListener("afterprint",()=>{if(was)R.setAttribute("data-theme",was);else R.removeAttribute("data-theme");shut.forEach(d=>d.open=false);shut=[]})}
