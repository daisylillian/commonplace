/* ================= THE LEAVES OF A POEM PAGE (25 Dec 2026) =================
   The poem stays on the left; on the right the notes are leaves behind thumb-index tabs, one job at a time, instead of one
   long scroll. On a phone there is room for one side only, so a switch turns between The poem and The notes, and a small
   button stays in reach; each side remembers how far down it was. Every leaf is in the page (print shows them all) and
   ‘One long page’ lays them out in a row. Nothing is saved: V only. */
V.mom=V.mom||{};V.leaf=V.leaf||{};V.side=V.side||{};V.sideY=V.sideY||{};
/* [name on the tab, the panels on that leaf, what the next leaf is for] */
const LEAVES=[["whole","Whole poem",["whole"],"what happens, and the big idea"],["turn","The turn",["turn"],"where the feeling changes"],["moments","Key lines",["moments"],"the lines to learn and explode"],["aos","Methods",["aos","form"],"language, structure and form"],["context","Context",["context","facts"],"what changes the reading"],["readings","Readings",["readings"],"two readings that disagree"],["pairs","Pairs",["pairs"],"which poem to compare it with"],["check","Check",["check"],"a short quiz"],["write","Write",["write"],"a question and model paragraphs"]];
const leafOf=k=>{const l=LEAVES.find(x=>x[0]===k||x[2].includes(k));return l?l[0]:""};
const leafPid=()=>POEM(ROUTE.a)?ROUTE.a:S.lastPoem;
const sideBar=(id,lab,first)=>{const s=V.side[id]||first||"poem",n=lab||"The notes";return `<div class="lf-side seg" role="group" aria-label="Poem or ${esc(n.toLowerCase())}" data-id="${id}">${[["poem","The poem"],["notes",n]].map(([k,l])=>`<button type="button" data-act="sideTo" data-v="${k}" aria-pressed="${s===k}">${l}</button>`).join("")}</div>
  <button type="button" class="btn lf-flip" data-act="sideTo" data-v="${s==="poem"?"notes":"poem"}">${s==="poem"?n:"The poem"}</button>`};
function leafPage(){
  const id=leafPid(),box=$("#main .panels");if(!box)return;
  const at=k=>{const h=document.getElementById("pn-"+k);return h&&h.closest("section.panel")};
  const have=LEAVES.filter(l=>l[2].some(at)),shown=have.filter(l=>l[0]!=="readings"||S.show===3);
  let cur=V.leaf[id]||"whole";if(!shown.some(l=>l[0]===cur))cur="whole";
  const ends=$(".nextstep",box);
  const tabs=document.createElement("div");tabs.className="lf-tabs";tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label","Notes on this poem");
  tabs.innerHTML=shown.map(l=>`<button type="button" role="tab" id="lf-t-${l[0]}" aria-controls="lf-${l[0]}" aria-selected="${l[0]===cur}" tabindex="${l[0]===cur?0:-1}" data-act="leaf" data-v="${l[0]}">${l[1]}</button>`).join("");
  box.prepend(tabs);
  have.forEach(l=>{const d=document.createElement("div");d.className="lf";d.id="lf-"+l[0];d.setAttribute("role","tabpanel");d.setAttribute("aria-labelledby","lf-t-"+l[0]);
    l[2].map(at).filter(Boolean).forEach(p=>d.append(p));box.append(d);
    const i=shown.indexOf(l),n=shown[i+1];if(n)d.insertAdjacentHTML("beforeend",`<p class="lf-next"><button type="button" class="link" data-act="leaf" data-v="${n[0]}" data-top="1">Next: ${esc(n[1].replace(/^The turn$/,"the turn"))}</button> <span>${n[3]}</span></p>`)});
  if(ends)box.append(ends);
  box.insertAdjacentHTML("beforeend",`<p class="lf-all"><button type="button" class="link" data-act="leafAll">${V.leafAll?"One leaf at a time":"Show it all as one long page"}</button></p>`);
  leafShow(cur);
}
function leafShow(k){
  const box=$("#main .panels");if(!box)return;box.classList.toggle("lf-long",!!V.leafAll);
  $$(".lf",box).forEach(d=>{d.hidden=!V.leafAll&&d.id!=="lf-"+k});
  $$(".lf-tabs [role=tab]",box).forEach(t=>{const on=t.dataset.v===k;t.setAttribute("aria-selected",String(on));t.tabIndex=on?0:-1;if(on&&t.parentElement.scrollWidth>t.parentElement.clientWidth+2)t.parentElement.scrollLeft=t.offsetLeft-(t.parentElement.clientWidth-t.offsetWidth)/2});
}
/* open the leaf that holds a section; used by the tabs, by links such as #poem.fol.context and by Next step */
function leafGo(k,quiet){
  const l=leafOf(k),box=$("#main .lf-pg");if(!box||!l||!document.getElementById("lf-"+l))return false;
  const id=leafPid();V.leaf[id]=l;leafShow(l);sideSet("notes",true);
  if(!quiet){const t=$("#main .lf-tabs"),y=t.getBoundingClientRect().top,st=parseInt(getComputedStyle(R).getPropertyValue("--stick"))||0;
    if(V.leafAll){const d=document.getElementById("lf-"+l);d.scrollIntoView({behavior:S.calm?"auto":"smooth"})}
    else if(y<st-20||y>innerHeight*.6)window.scrollTo({top:scrollY+y-st-6,behavior:"auto"})}
  return true}
ACT.leaf=b=>{leafGo(b.dataset.v);if(b.dataset.top){const t=document.getElementById("lf-t-"+b.dataset.v);if(t)t.focus({preventScroll:true})}};
ACT.leafAll=()=>{V.leafAll=!V.leafAll;rerender();if(!V.leafAll)leafGo(V.leaf[leafPid()]||"whole")};
ACT.momOpen=(b,e)=>{const m=b.closest(".mom"),id=leafPid(),was=m.classList.contains("on");V.mom[id]=was?"":m.dataset.m;
  $$("#main .mom").forEach(x=>{const on=!was&&x===m;x.classList.toggle("on",on);const y=$(".mom-b",x),t=$(".mom-t",x);if(y)y.hidden=!on;if(t)t.setAttribute("aria-expanded",String(on))});
  if(!was){const r=m.getBoundingClientRect();if(r.top<120||r.bottom>innerHeight)m.scrollIntoView({block:"nearest",behavior:S.calm?"auto":"smooth"})}};
/* left and right move along the tabs, as in any tab list */
document.addEventListener("keydown",e=>{const t=e.target.closest&&e.target.closest(".lf-tabs [role=tab]");if(!t||!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();e.stopPropagation();
  const L=[...t.parentElement.children],i=L.indexOf(t),n=e.key==="Home"?0:e.key==="End"?L.length-1:(i+(e.key==="ArrowRight"?1:-1)+L.length)%L.length;L[n].click();L[n].focus()});
/* poem or notes, on a phone */
function sideSet(v,keepY){const g=$("#main .lf-pg,#main .lf-two"),bar=$("#main .lf-side");if(!g||!bar)return;const id=bar.dataset.id,was=g.dataset.side;V.side[id]=v;if(was===v)return;
  const small=matchMedia("(max-width:1020px)").matches;if(small)V.sideY[id+was]=scrollY;g.dataset.side=v;
  const b=$$("button",bar);b.forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.v===v)));const f=$("#main .lf-flip");if(f){f.dataset.v=v==="poem"?"notes":"poem";f.textContent=b[v==="poem"?1:0].textContent}
  if(g.classList.contains("lf-pg"))leafShow(V.leaf[id]||"whole");
  if(small&&!keepY){const top=scrollY+bar.getBoundingClientRect().top-10;window.scrollTo(0,V.sideY[id+v]!==undefined?V.sideY[id+v]:Math.min(scrollY,top))}}
ACT.sideTo=b=>sideSet(b.dataset.v);

/* Reference pages open as a list of headings: on the views named here every section after the first few folds under its own
   heading (src/styles/15-leaves.css). The number is how many stay open. What you open is remembered for this visit. */
const FOLD_SECS={exam:1,ao:0,themes:0,write:0,pastq:1};
function foldSecs(r){const n=FOLD_SECS[r.v];if(n===undefined)return;const st=V.fold["sec."+r.v]||(V.fold["sec."+r.v]={});
  $$("#main section.home-sec").filter(s=>s.firstElementChild&&s.firstElementChild.matches("p.kick,.row:has(>p.kick:first-child)")).forEach((s,i)=>{if(i<n)return;
    const h=s.firstElementChild,k=h.matches(".kick")?h:$(".kick",h),t=k.textContent,d=document.createElement("details"),sum=document.createElement("summary");
    d.className=s.className+" sf";sum.textContent=t;if(h===k)h.remove();else k.remove();d.append(sum);while(s.firstChild)d.append(s.firstChild);d.open=!!st[t];d.addEventListener("toggle",()=>{st[t]=d.open;if(d.open)requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")))});s.replaceWith(d)})}
/* the corner button is only wanted once the switch itself has gone off the top */
let flipObs=null;
function flipWatch(){if(flipObs)flipObs.disconnect();flipObs=null;const bar=$("#main .lf-side"),f=$("#main .lf-flip");if(!bar||!f||typeof IntersectionObserver==="undefined")return;
  flipObs=new IntersectionObserver(e=>{const x=e[e.length-1];f.classList.toggle("off",x.isIntersecting||x.boundingClientRect.top>0)},{rootMargin:"-46px 0px 0px"});flipObs.observe(bar)}
