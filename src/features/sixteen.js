/* ================= THE SIXTEENTH POEM (25 Dec 2026) =================
   #sixteen: a page for the pupil's own poem, set in type as the fifteen are, with a crayon picture they draw themselves.
   Left: a move to borrow from one of the poems (src/content/sixteen.js) and somewhere to write. Right: the page as it will
   print. Saved: U.notes.p16 (the lines, as before) and U.notes.p16x {t title, by name, m move, why, d drawing}. The drawing
   is a list of strokes: a crayon (b r y n), a width (1 line, 2 side of the crayon), then whole-number points. */
const S16_W=320,S16_H=200,S16_MAX=14000,S16_C=[["b","Blue"],["r","Red"],["y","Yellow"],["n","Navy"]];
const s16X=()=>{const x=U.notes.p16x;return x&&typeof x==="object"&&!Array.isArray(x)?x:(U.notes.p16x={})};
const s16D=()=>{const d=s16X().d;return Array.isArray(d)?d.filter(s=>typeof s==="string"&&/^[bryn][12](?: \d+,\d+)+$/.test(s)):[]};
const s16T=()=>String(U.notes.p16||"");
const s16Move=()=>SIXTEEN.find(m=>m[0]===s16X().m)||null;
function s16Path(s){const P=s.slice(3).split(" ").map(q=>q.split(",").map(Number));if(P.length===1)return `M${P[0]}l.1 .1`;
  let d=`M${P[0]}`;for(let i=1;i<P.length-1;i++)d+=`Q${P[i]} ${(P[i][0]+P[i+1][0])/2},${(P[i][1]+P[i+1][1])/2}`;return d+`L${P[P.length-1]}`}
const s16Stroke=s=>`<path class="l-${s[0]} k${s[1]}" d="${s16Path(s)}"/>`;
const s16Svg=(o)=>`<svg class="plate s16-svg" viewBox="0 0 ${S16_W} ${S16_H}" ${o&&o.pad?`id="s16-pad" role="img" aria-label="Your drawing. Drag on it to draw."`:`aria-hidden="true"`} focusable="false"><g class="s16-w">${s16D().filter(s=>s[1]==="2").map(s16Stroke).join("")}</g><g class="s16-l">${s16D().filter(s=>s[1]==="1").map(s16Stroke).join("")}</g></svg>`;
function s16Lines(){const L=s16T().replace(/\s+$/,"").split("\n");while(L.length&&!L[0].trim())L.shift();return L}
function s16Page(){const X=s16X(),L=s16Lines(),has=L.some(l=>l.trim());let n=0;
  return `<p class="s16-n" aria-hidden="true">16</p><h3 class="s16-t${X.t?"":" ghost"}">${esc(X.t||"Your title")}</h3><p class="s16-by${X.by?"":" ghost"}">${esc(X.by||"your name, initials or a pen name")}</p>
   <div class="s16-po${L.length>16?" long":""}">${has?L.map(l=>{if(!l.trim())return `<span class="s16-gap"></span>`;n++;return `<span><i>${n%5===0?n:""}</i>${esc(l)}</span>`}).join(""):`<span class="ghost"><i></i>Your lines appear here as you write them.</span>`}</div>`}
VIEWS.sixteen=()=>{const X=s16X(),M=s16Move(),L=s16Lines().filter(l=>l.trim()).length;dEgg("x.p16",true);
  const pen=V.s16||(V.s16={c:"b",w:1});
  return `<header class="head"><p class="kick">Poems · number sixteen</p><h2 class="h2">Your own poem</h2><p class="lede">Borrow one move from a poet, write a few lines, and draw a picture for them. Trying a method yourself is a quick way to see why a poet chose it.</p></header>
  <div class="s16"><div class="s16-a">
   <section><h3><span>1</span>Borrow a move</h3>
    <select class="inp" data-ch="s16M" aria-label="A move to borrow"><option value="">Choose a poet’s move</option>${SIXTEEN.map(m=>`<option value="${m[0]}"${M===m?" selected":""}>${esc(m[1])} (${esc(POEM(m[0]).poet.split(" ").pop())})</option>`).join("")}</select>
    ${M?`<div class="s16-m">${emb(M[0])}<div><p>${esc(M[2])}</p><p class="s16-q">“${esc(M[3])}” <i>${esc(POEM(M[0]).title)}</i></p>${S.show===1&&!s16T().trim()?`<p>A first line, if you want one: <button type="button" class="link" data-act="s16Start">${esc(M[4])}</button></p>`:""}${S.show===3?`<p><b>A harder rule:</b> ${esc(M[5])}</p>`:""}</div></div>`:`<p class="row"><button type="button" class="btn sm" data-act="s16Any">Choose one for me</button></p>`}</section>
   <section><h3><span>2</span>Write it</h3><div class="s16-f"><label>Title<input class="inp" data-in="s16" data-k="t" maxlength="70" value="${esc(X.t||"")}" autocomplete="off"></label><label>By<input class="inp" data-in="s16" data-k="by" maxlength="40" value="${esc(X.by||"")}" autocomplete="off"></label></div>
    ${ta("notes.p16","Four lines is enough. Leave an empty line to start a new stanza.",7,"Your poem")}</section>
   <section><h3><span>3</span>Explain one choice</h3>${ta("notes.p16x.why",M?`I borrowed ‘${M[1].toLowerCase()}’ because … The word ‘…’ in line … makes the reader …`:"In line … I chose the word ‘…’ because …",3,"One choice you made, and what it does")}
    <p class="note" data-d="2">This is the sentence you write about other poets in the exam. It is easier once you have had to choose a word yourself.</p></section>
  </div>
  <div class="s16-b"><div class="s16-pens" role="group" aria-label="Crayons"><b class="s16-dr">Draw it</b>${S16_C.map(([c,l])=>`<button type="button" class="s16-c c-${c}" data-act="s16C" data-c="${c}" aria-pressed="${pen.c===c}" aria-label="${l} crayon" title="${l}"><i></i></button>`).join("")}<button type="button" class="tog" data-act="s16Wd" aria-pressed="${pen.w===2}" title="Lay colour with the side of the crayon">Shade</button><button type="button" class="tog" data-act="s16U">Undo</button><button type="button" class="tog" data-act="s16X">Clear</button></div>
   <article class="s16-page" id="s16-page"><div class="s16-pic">${s16Svg({pad:1})}<p class="s16-hint"${s16D().length?" hidden":""}>Draw here with a finger or the mouse</p></div><div id="s16-txt">${s16Page()}</div></article>
   <div class="row"><button type="button" class="btn pri" data-act="s16Print">Print the page</button><button type="button" class="btn" data-go="poems">Back to the fifteen</button></div>
   <p class="note">Your poem and drawing stay on this device with your other work.</p></div></div>`};
SECTION.sixteen="anth";TABOF.sixteen="poems";
const s16Fresh=()=>{const t=$("#s16-txt");if(t)t.innerHTML=s16Page()};
IN.s16=t=>{s16X()[t.dataset.k]=t.value;save();s16Fresh()};
document.addEventListener("input",()=>{if(ROUTE.v==="sixteen")setTimeout(s16Fresh)});
CH.s16M=t=>{s16X().m=t.value;save();rerender();const s=$('[data-ch="s16M"]');s&&s.focus({preventScroll:true})};
ACT.s16Any=()=>{s16X().m=shuffle(SIXTEEN)[0][0];save();rerender()};
ACT.s16Start=()=>{const M=s16Move();if(!M)return;U.notes.p16=M[4]+"\n";save();rerender();const t=$('#main textarea');if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length)}};
ACT.s16C=b=>{V.s16.c=b.dataset.c;$$(".s16-c").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))};
ACT.s16Wd=b=>{V.s16.w=V.s16.w===2?1:2;b.setAttribute("aria-pressed",String(V.s16.w===2))};
const s16Redraw=()=>{const s=$("#s16-pad");if(s)s.outerHTML=s16Svg({pad:1});const h=$(".s16-hint");if(h)h.hidden=!!s16D().length};
ACT.s16U=()=>{const d=s16D();if(!d.length)return;d.pop();s16X().d=d;save();s16Redraw()};
ACT.s16X=()=>{const was=s16D();if(!was.length)return;V.s16was=was;s16X().d=[];save();s16Redraw();toastUndo("Drawing cleared","s16Re")};
ACT.s16Re=()=>{if(!V.s16was)return;s16X().d=V.s16was;V.s16was=null;save();s16Redraw();toast("Drawing back")};
ACT.s16Print=()=>{R.classList.add("print-six");setTimeout(()=>{try{window.print()}catch(x){toast("Use your browser’s print button")}setTimeout(()=>R.classList.remove("print-six"),400)},60)};
/* drawing: the stroke grows on the page as it is made, and is saved when the crayon lifts */
{let cur=null;const at=(s,e)=>{const r=s.getBoundingClientRect();return [Math.round(Math.max(0,Math.min(S16_W,(e.clientX-r.left)/r.width*S16_W))),Math.round(Math.max(0,Math.min(S16_H,(e.clientY-r.top)/r.height*S16_H)))]};
 document.addEventListener("pointerdown",e=>{const s=e.target.closest&&e.target.closest("#s16-pad");if(!s||e.button)return;if(s16D().join("").length>S16_MAX){toast("The page is full. Undo a little to make room");return}e.preventDefault();const pen=V.s16||{c:"b",w:1},p=at(s,e);
  cur={s,id:e.pointerId,str:pen.c+pen.w+" "+p,last:p,el:document.createElementNS("http://www.w3.org/2000/svg","path")};cur.el.setAttribute("class","l-"+pen.c+" k"+pen.w);cur.el.setAttribute("d",s16Path(cur.str));$(pen.w===2?".s16-w":".s16-l",s).append(cur.el);const h=$(".s16-hint");if(h)h.hidden=true;try{s.setPointerCapture(e.pointerId)}catch(x){}});
 document.addEventListener("pointermove",e=>{if(!cur||e.pointerId!==cur.id)return;const p=at(cur.s,e);if(Math.hypot(p[0]-cur.last[0],p[1]-cur.last[1])<3)return;cur.last=p;cur.str+=" "+p;cur.el.setAttribute("d",s16Path(cur.str))});
 const end=e=>{if(!cur||e.pointerId!==cur.id)return;const d=s16D();d.push(cur.str);s16X().d=d;cur=null;save()};document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end)}
