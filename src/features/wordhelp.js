/* ================= WORD HELP (25 Dec 2026) =================
   After a page is drawn, the first use of a hard word in each part of it gets a dotted line, the same as the dotted words in a poem.
   Press it for a plain meaning, and to put it in My words. Words: src/content/word-help.js and the terms in glossary.js.
   Left alone: poems, quotations, headings, anything already a control, and the pages where a meaning would give an answer away.
   Settings, Word help, turns it off (S.wh). Nothing is saved but the setting and the words a pupil keeps. */
const WHP=(()=>{const M={},skip=new Set(["speaker","tone","tense","dialogue","repetition","rhythm","imagery","open ending","short sentences (syntax)","turn (volta)","end rhyme","couplet"]);
  TERMS.forEach(t=>{const k=t.t.toLowerCase();if(!skip.has(k)){M[k]=[t.t,t.d];if(!/s$/.test(k)&&!/y$/.test(k))M[k+"s"]=[t.t,t.d]}});const v=TERMS.find(t=>/volta/.test(t.t));if(v)M.volta=["volta",v.d];
  WORD_HELP.forEach(([f,d])=>f.split("|").forEach(w=>{M[w]=[w,d]}));
  const L=Object.keys(M).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&"));
  return {M,re:L.length?new RegExp("(?<![A-Za-z’-])("+L.join("|")+")(?![A-Za-z-]|’[a-z])","i"):null}})();
const WHP_NOT="button,a,summary,label,h1,h2,h3,h4,textarea,select,blockquote,svg,script,.poem,.whp-pop,.kick,.lede,.frame,.bq,.mono,.btn,.chip,.sr,.cv,[contenteditable],[data-nowh]";
const WHP_PAGES=new Set(["play","classroom","class","book","home","help","words","toolkit","recall","lesson","sheets","quotes","mock","resources","teachers","ko"]);
function whpMark(root){if(!S.wh||!WHP.re||!root||WHP_PAGES.has(ROUTE.v)||S.recall)return;
  const seen=new Map(),tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.data.length>5&&!n.parentElement.closest(WHP_NOT)?1:2}),N=[];let n;while(n=tw.nextNode())N.push(n);
  for(let t of N){const box=t.parentElement.closest(ROUTE.v==="poem"?"details,section,.box":"details")||root;let S0=seen.get(box);if(!S0){S0=new Set([...box.querySelectorAll(".whp")].map(b=>b.dataset.k));seen.set(box,S0)}
    let from=0;for(;;){const m=WHP.re.exec(t.data.slice(from));if(!m)break;const k=WHP.M[m[1].toLowerCase()],i=from+m.index,q=t.data.lastIndexOf("‘",i),e=t.data.lastIndexOf("’",i);
      /* a word inside quotation marks belongs to the poem */
      if(S0.has(k[0])||q>e){from=i+m[1].length;continue}
      S0.add(k[0]);const w=t.splitText(i),rest=w.splitText(m[1].length),b=document.createElement("button");b.type="button";b.className="whp";b.dataset.act="whp";b.dataset.k=k[0];b.setAttribute("aria-expanded","false");w.replaceWith(b);b.append(w);t=rest;from=0}}}
const whpShut=()=>{const p=$(".whp-pop");if(p)p.remove();const b=$('.whp[aria-expanded="true"]');if(b)b.setAttribute("aria-expanded","false");return b};
ACT.whp=b=>{if(whpShut()===b)return;const w=b.textContent,k=WHP.M[w.toLowerCase()];if(!k)return;b.setAttribute("aria-expanded","true");
  b.insertAdjacentHTML("afterend",`<span class="wpop whp-pop" role="status"><span><b>${esc(w.toLowerCase())}</b> ${esc(k[1])}</span><button type="button" class="btn sm" data-act="addWord" data-w="${esc(k[0])}" data-m="${esc(k[1])}">Add to my words</button></span>`);
  const p=b.nextElementSibling,a=b.getBoundingClientRect(),r=p.getBoundingClientRect(),x=Math.max(10,Math.min(a.left,document.documentElement.clientWidth-r.width-10)),up=a.bottom+r.height+10>innerHeight&&a.top>r.height+140;
  p.style.left=(p.offsetLeft+x-r.left)+"px";p.style.top=(p.offsetTop+(up?a.top-r.height-6:a.bottom+6)-r.top)+"px"};
document.addEventListener("click",e=>{if($(".whp-pop")&&!e.target.closest(".whp,.whp-pop"))whpShut()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$(".whp-pop")){const b=whpShut();b&&b.focus()}});
/* pages are redrawn whole or in part, so watch the page rather than every place that draws */
let whpT=0;const whpGo=()=>{whpT=0;const m=$("#main .view");try{whpMark(m)}catch(e){console.error(e)}whpEye.takeRecords()};
const whpEye=new MutationObserver(L=>{if(!whpT&&L.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.matches(".whp,.whp-pop,.wpop"))))whpT=requestAnimationFrame(whpGo)});
whpEye.observe($("#main")||document.body,{childList:true,subtree:true});
