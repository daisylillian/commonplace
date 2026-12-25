/* =====================================================================
   THE INDEX OF IMAGES (#images, #images.<k>) and SORTING THE SLIPS (#play.slips, #play.slips.<days ago>), 25 Dec 2026.
   Content in src/content/images.js. An index page lists sixteen images; each heading gathers the lines that share one, and the
   pupil decides whether it brings people closer or keeps them apart before reading one possible answer.
   The daily puzzle hides four headings behind sixteen slips. The date chooses it, so a whole class gets the same one. A slip is
   never dealt if it would also fit another of the day's headings. Progress is dPlay().slips["<day>"] (under U.notes.play).
   ===================================================================== */
const IMG=k=>IMAGES.find(x=>x.k===k);
const imgPoems=X=>[...new Set(X.l.map(l=>l[0]))];
SECTION.images="anth";TABOF.images="themes";V.img=V.img||{};
VIEWS.images=k=>{const X=IMG(k);return X?imgPage(X):`<header class="head"><p class="kick">Images</p><h2 class="h2">Images</h2><p class="lede">Sixteen images that turn up in more than one poem. A shared image gives you something to compare: ask what each poet uses it for.</p></header>
  <div class="im-ix">${IMAGES.slice().sort((a,b)=>a.n<b.n?-1:1).map(x=>`<button type="button" class="im-e" data-go="images.${x.k}">${spot("im-"+x.k)}<span><b>${esc(x.n)}</b><i>${imgPoems(x).length} poems, ${x.l.length} lines</i></span></button>`).join("")}</div>
  <p class="im-day"><button type="button" class="btn pri" data-go="play.slips">Today’s puzzle: Sorting the slips</button><span>Sixteen lines, four headings. Put each slip where it belongs.</span></p>`};
function imgPage(X){const i=IMAGES.indexOf(X),st=V.img[X.k]=V.img[X.k]||{},nx=IMAGES[(i+1)%IMAGES.length],A=POEM(X.cmp[0]),B=POEM(X.cmp[1]),done=X.l.filter((_,j)=>st[j]).length;
  return `<p class="d-back"><button type="button" class="btn sm" data-go="images">← All sixteen images</button></p>
  <div class="im-pg"><div class="im-l"><div class="im-t">${spot("im-"+X.k)}<h2 class="h2" data-place="Images: ${esc(X.n)}">${esc(X.n)}</h2></div><p class="lede">${esc(X.says)}</p>
    <p class="ix-see">See also ${X.see.map(s=>`<button type="button" class="link" data-go="images.${s}">${esc(IMG(s).n.toLowerCase())}</button>`).join(", ")}</p>
    <div class="im-w"><h3 class="h3">Compare two of them</h3><p class="note">Try ‘${esc(A.title)}’ with ‘${esc(B.title)}’, or choose your own two.</p>
     ${ta("notes.images."+X.k,`In ‘${A.title}’, the … suggests … , whereas in ‘${B.title}’ …`,3,"Your comparison of "+X.n.toLowerCase())}
     <button type="button" class="showm" data-act="showModel" data-lab="Compare with a model sentence" aria-expanded="false">Compare with a model sentence</button><p class="lmodel" hidden>${esc(X.cmp[2])}</p></div></div>
   <div class="im-r"><p class="im-ask">In each line, does the image bring people <b class="t">closer</b> or keep them <b class="a">apart</b>? Decide, then read one answer. <span>${done} of ${X.l.length}</span></p>
    <ol class="im-ls">${X.l.map(([p,n,q,w,r],j)=>{const P=POEM(p),s=st[j];return `<li class="${s?"on "+w:""}">${emb(p)}<div><blockquote>“${esc(q)}”</blockquote><p class="im-src"><button type="button" class="link" data-go="poem.${p}">${esc(P.title)}</button>, line ${n}</p>
      ${s?`<p class="im-a" tabindex="-1"><b class="${w}">One reading: ${w==="t"?"closer":"apart"}.</b> ${esc(r)}${s!==w?` <i>You said ${s==="t"?"closer":"apart"}. If the line can bear it, that is an argument worth making.</i>`:""}</p>`
        :`<div class="row"><button type="button" class="btn sm" data-act="imgSay" data-k="${X.k}" data-j="${j}" data-v="t">Closer</button><button type="button" class="btn sm" data-act="imgSay" data-k="${X.k}" data-j="${j}" data-v="a">Apart</button></div>`}</div>${keepBtn(p,q,n)}</li>`}).join("")}</ol>
    <p class="im-nx"><button type="button" class="btn" data-go="images.${nx.k}">Next: ${esc(nx.n)}</button></p></div></div>`}
ACT.imgSay=b=>{const {k,j,v}=b.dataset;V.img[k][j]=v;rerender();const a=$$("#main .im-ls li")[+j],t=a&&$(".im-a",a);t&&t.focus({preventScroll:true})};
/* on a poem's Pairs leaf: the images it shares, and with how many others */
function imgOf(id){const L=IMAGES.filter(x=>x.l.some(l=>l[0]===id));
  return L.length?`<p class="im-of"><span>Images it shares with other poems</span> ${L.map(x=>`<button type="button" class="chip" data-go="images.${x.k}">${esc(x.n)}</button>`).join(" ")}</p>`:""}

/* ---------- the daily puzzle ---------- */
const slDay=(ago=0)=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)-ago};
const SL_ONE=20812;                                    /* 25 December 2026 is number 1 */
const slNo=day=>day-SL_ONE+1;
/* a small seeded generator, so that everyone who opens the page on one day is dealt the same slips */
function slRng(seed){let a=(seed*2654435761)>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const slMix=(L,r)=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};
/* would this slip also belong under that heading? */
function slFits(s,h){const N=allLines(POEM(s[0])).length;return h.t==="poem"?s[0]===h.k:h.k==="first"?s[1]===1:h.k==="last"?s[1]===N:h.k==="spoken"?h.l.some(l=>l[0]===s[0]&&l[1]===s[1]):h.has.test(s[2])}
function slDeal(day){
  for(let t=0;t<400;t++){const r=slRng(day*1000+t);
    /* which kinds of heading: always two images and one way of writing; the fourth is a whole poem or a third image */
    const im=slMix(IMAGES,r).slice(0,3).map(x=>({t:"image",k:x.k,n:x.n,why:x.says,l:x.l,has:x.has})),wy=slMix(SLIP_WAYS,r)[0],P=slMix(POEMS,r)[0];
    const H=[im[0],im[1],{t:"way",k:wy.k,n:wy.n,why:wy.why,l:wy.l,has:wy.has},r()<.6?{t:"poem",k:P.id,n:"All from ‘"+P.title.replace(/ – .*/,"")+"’",why:P.idea,l:P.page.moments.map(m=>[P.id,m.ln[0],m.q.split(" / ")[0]]).concat(P.anchors.map(a=>[P.id,parseInt(a[1]),a[0].split(" / ")[0]]))}:im[2]];
    const S=[],seen=new Set();let ok=true;
    for(const h of H){const c=slMix(h.l,r).filter(l=>{const key=l[0]+l[1];return l[2].length<=62&&!seen.has(key)&&H.every(o=>o===h||!slFits(l,o))}),pick=[],ps={};
      for(const l of c){const key=l[0]+l[1];if(seen.has(key))continue;if(h.t!=="poem"&&(ps[l[0]]||0)>=1&&c.length>5)continue;ps[l[0]]=(ps[l[0]]||0)+1;seen.add(key);pick.push(l);if(pick.length===4)break}
      if(pick.length<4){ok=false;break}pick.forEach(l=>S.push({h:H.indexOf(h),p:l[0],n:l[1],q:l[2].replace(/[,;:–\s]+$/,"")}))}
    if(ok)return {H,S,order:slMix(S.map((_,i)=>i),r)}}
  return null}
function slState(day){V.sl=V.sl||{};if(V.sl[day])return V.sl[day];const D=slDeal(day),P=dPlay();if(!P.slips||typeof P.slips!=="object")P.slips={};
  const [d,h]=String(P.slips[day]||"|").split("|");return V.sl[day]=Object.assign({day,sel:[],done:[...(d||"")].map(Number).filter(n=>n<4),h:h||"",msg:"",hint:-1},D)}
function slSave(G){const P=dPlay();P.slips[G.day]=G.done.join("")+"|"+G.h.slice(0,24);const K=Object.keys(P.slips).sort((a,b)=>b-a);K.slice(8).forEach(k=>delete P.slips[k]);save()}
const slShare=G=>`Sorting the slips no. ${slNo(G.day)}: ${G.h.includes("x")?`four headings in ${G.h.length} goes`:"four headings, not one slip out of place"} ${[...G.h].map(c=>c==="o"?"☞":"✳").join("")}`;
function slView(b){
  const ago=Math.min(6,Math.max(0,parseInt(b)||0)),G=slState(slDay(ago)),won=G.done.length===4,left=G.order.filter(i=>!G.done.includes(G.S[i].h));
  const when=ago===0?"Today’s":ago===1?"Yesterday’s":new Date(Date.now()-ago*864e5).toLocaleDateString("en-GB",{weekday:"long"})+"’s";
  const row=h=>{const H=G.H[h];return `<div class="sl-row${G.fresh===h?" new":""}"><h3>${H.t==="image"?`<button type="button" class="link" data-go="images.${H.k}">${esc(H.n)}</button>`:esc(H.n)}</h3><ul>${G.S.filter(s=>s.h===h).map(s=>`<li>“${esc(s.q)}”${H.t==="poem"?"":` <span>${esc(POEM(s.p).title)}</span>`}</li>`).join("")}</ul></div>`};
  const past=`<p class="sl-past"><span>${ago?"":"Missed one?"}</span> ${[0,1,2,3,4,5,6].filter(n=>n!==ago).map(n=>`<button type="button" class="link" data-go="play.slips${n?"."+n:""}">${n===0?"Today":n===1?"Yesterday":new Date(Date.now()-n*864e5).toLocaleDateString("en-GB",{weekday:"long"})}</button>`).join(" ")}</p>`;
  return `<p class="d-back"><button type="button" class="btn sm" data-go="recall">← Games</button></p>
  <header class="head"><p class="kick">${when} puzzle, no. ${slNo(G.day)}</p><h2 class="h2">Sorting the slips</h2><p class="lede">${won?"All sixteen are back under their headings.":"Someone has shaken the book, and sixteen slips have fallen out. They belong under four headings, four to each. Find four that go together."}</p></header>
  <div class="sl-done">${G.done.map(row).join("")}</div>
  ${won?`<div class="sl-won"><p class="d-hand">${G.h.includes("x")?`${G.h.length} goes. ${G.h.length<=6?"A tidy desk.":"Every slip home in the end."}`:"Not one slip out of place."}</p>
     <p class="sl-share" id="sl-share">${esc(slShare(G))}</p><div class="row"><button type="button" class="btn pri" data-act="slCopy">Copy that line</button>${ago<6?`<button type="button" class="btn" data-go="play.slips.${ago+1}">Try ${ago===0?"yesterday’s":"an older one"}</button>`:""}<button type="button" class="btn" data-go="play.odd">Odd one out</button></div>
     ${slUse(G)}</div>`
   :`<div class="sl-g" role="group" aria-label="Slips">${left.map(i=>{const s=G.S[i],on=G.sel.includes(i);return `<button type="button" class="pslip${on?" on":""}${G.shake&&G.shake.includes(i)&&!dQuiet()?" no":""}" style="--r:${[-1.2,.8,-.5,1.4,-.9,.4][i%6]}deg" data-act="slPick" data-i="${i}" aria-pressed="${on}">${esc(s.q)}</button>`}).join("")}</div>
     <p class="d-msg" id="sh-msg" tabindex="-1" aria-live="polite">${esc(G.msg)}</p>
     <div class="row"><button type="button" class="btn pri" data-act="slTry"${G.sel.length===4?"":' aria-disabled="true"'}>File these four</button><button type="button" class="btn" data-act="slClear">Put them back</button><button type="button" class="btn" data-act="slMixUp">Shuffle</button><button type="button" class="btn" data-act="slHint">Show me a heading</button></div>`}
  ${past}`}
/* the short writing task at the end: two lines that share a heading */
function slUse(G){const h=G.H.findIndex(x=>x.t==="image"),L=G.S.filter(s=>s.h===h),a=L[0],b=L.find(s=>s.p!==a.p)||L[1];
  return `<div class="sl-use"><h3 class="h3">Now use two of them</h3><p>${esc(G.H[h].n)}: “${esc(a.q)}” (${esc(POEM(a.p).title)}) and “${esc(b.q)}” (${esc(POEM(b.p).title)}). What does each poet use it for?</p>${ta("notes.images."+G.H[h].k,"Both poets use … , but …",2,"Your sentence")}<p><button type="button" class="link" data-go="images.${G.H[h].k}">See every line under this heading</button></p></div>`}
const slG=()=>slState(slDay(Math.min(6,Math.max(0,parseInt(ROUTE.b)||0))));
ACT.slPick=b=>{const G=slG(),i=+b.dataset.i;G.shake=null;G.fresh=-1;if(G.sel.includes(i))G.sel=G.sel.filter(x=>x!==i);else if(G.sel.length<4)G.sel.push(i);else{G.msg="Four at a time. Put one back first.";rerender();return}
  G.msg="";const on=G.sel.includes(i);b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on));b.classList.remove("no");const t=$("#main [data-act=slTry]");t&&(G.sel.length===4?t.removeAttribute("aria-disabled"):t.setAttribute("aria-disabled","true"));const m=$("#sh-msg");if(m)m.textContent=""};
ACT.slTry=()=>{const G=slG();if(G.sel.length!==4){G.msg="Choose four slips first.";rerender();return}
  const c=[0,0,0,0];G.sel.forEach(i=>c[G.S[i].h]++);const top=Math.max(...c),h=c.indexOf(top);
  if(top===4){G.done.push(h);G.h+="o";G.sel=[];G.shake=null;G.fresh=h;G.hint=-1;G.msg=`Yes. ${G.H[h].n}.`;if(G.done.length===3){const l=[0,1,2,3].find(x=>!G.done.includes(x));G.done.push(l);G.h+="o"}
    slSave(G);if(G.done.length===4){dBump("slipsN");if(!dQuiet()&&typeof alPetals==="function")alPetals(10)}}
  else{G.h+="x";G.shake=G.sel.slice();G.msg=top===3?"Three of those belong together. One is a stranger.":top===2&&c.filter(x=>x===2).length===2?"Two and two: you have found half of two headings.":"Those don’t share a heading. Look at what the words have in common.";slSave(G)}
  rerender();const m=$("#sh-msg")||$("#sl-share");m&&m.focus&&m.focus()};
ACT.slClear=()=>{const G=slG();G.sel=[];G.shake=null;G.msg="";rerender()};
ACT.slMixUp=()=>{const G=slG();G.order=shuffle(G.order);G.shake=null;rerender()};
ACT.slHint=()=>{const G=slG(),L=[0,1,2,3].filter(h=>!G.done.includes(h));G.hint=G.hint>=0&&L.includes(G.hint)?G.hint:L[0];G.shake=null;G.msg="One of the headings is: "+G.H[G.hint].n+".";rerender();shFocus()};
ACT.slCopy=()=>{const t=slShare(slG()),ok=()=>toast("Copied"),no=()=>{const e=$("#sl-share"),r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r);toast("Press Ctrl and C to copy it")};
  try{navigator.clipboard.writeText(t).then(ok,no)}catch(e){no()}};
{const _v=shelfView;shelfView=(a,b)=>a==="slips"?slView(b):_v(a,b)}
/* the Games page and the title page open with today's */
function slToday(){const G=slState(slDay()),n=G.done.length;return `<button type="button" class="sl-td" data-go="play.slips"><span class="sl-fan" aria-hidden="true"><i></i><i></i><i></i></span><span><i>Today’s puzzle, no. ${slNo(G.day)}</i><b>Sorting the slips</b><span>${n===4?"Done. Yesterday’s is still open.":n?`${n} of 4 headings found. Carry on.`:"Sixteen lines have fallen out of the book. Four headings, four slips to each."}</span></span></button>`}
{const _r=VIEWS.recall;VIEWS.recall=(a,b)=>_r(a,b).replace('<div class="gtop">','<div class="gtop">'+slToday())}
todayQuick=()=>["play.slips","Today’s puzzle","Sorting the slips: sixteen lines, four headings"];
