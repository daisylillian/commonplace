/* ================= SET IT MOVING (25 Dec 2026) =================
   Each crayon picture can act out one moment of its poem, once, and come back to rest as the drawing it was. Motion is
   stepped at about ten frames a second, like drawings turned by hand, which also keeps the crayon filter cheap.
   PL_MOVE[id] is a list of [layer, selector inside the layer ("" for the whole layer), frames, seconds, delay, options].
   A frame is a transform (a string) or a keyframe object. The words are in src/content/moves.js. Nothing moves under
   Calmer motion or reduced motion: the button is hidden and pointing at a picture does nothing. */
const plRot=(x,y,d,more)=>`translate(${x}px,${y}px) rotate(${d}deg)${more||""} translate(${-x}px,${-y}px)`;
const plSc=(x,y,a,b)=>`translate(${x}px,${y}px) scale(${a},${b===undefined?a:b}) translate(${-x}px,${-y}px)`;
const plTo=(x,y,d,s)=>`translate(${x}px,${y}px) rotate(${d||0}deg) scale(${s===undefined?1:s})`;
const plMany=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const PL_IN=[{opacity:0},{opacity:1}];
const PL_MOVE=(()=>{
  const bell=[0,10,-10,8,-9,7,-6,4,-3,0].map(d=>plRot(240,14,d));
  const hop=(h,n)=>plMany(n*2+1,i=>plTo(0,i%2?-h:0));
  const walk=(x,n)=>plMany(n+1,i=>plTo(x*(1-i/n),i%2?-4:0,i%2?2:-2)).concat(plTo(0,0));
  const sway=(x,y,d,n)=>plMany(n*2+1,i=>plRot(x,y,i===0||i===n*2?0:i%2?d:-d));
  const pulse=plMany(3,()=>[plSc(240,300,1),plSc(240,300,1.03),plSc(240,300,1)]).flat();
  const lean=(x,y,d)=>[plRot(x,y,0),plRot(x,y,d),plRot(x,y,d),plRot(x,y,0)];
  return {
  wwtp:[[2,">*:not(:first-child)",bell,5],[3,">path:last-child",bell,5],[3,">path:first-child",plMany(13,i=>({opacity:i%3===1?1:i%3===2?.45:0})).concat({opacity:1}),5],
    [0,">g:nth-of-type(1)>g",walk(150,10),5],[0,">g:nth-of-type(2)>g",walk(-150,10),5],[0,">path:last-child",[{opacity:0},{opacity:0},{opacity:1}],5],[1,">path",[plTo(0,-14),plTo(0,0)],4]],
  lp:[[1,"",[plTo(-60,6),plTo(10,-4),plTo(-12,3),plTo(0,0)],5],[0,">path:nth-child(3)",[plSc(92,122,1),plSc(92,122,1.1,1.28),plSc(92,122,.95,.9),plSc(92,122,1.08,1.2),plSc(92,122,1)],5],
    [0,">path:nth-child(4)",[plTo(0,0),plTo(34,3),plTo(-6,-2),plTo(26,3),plTo(0,0)],5],[2,"",[plSc(360,214,1),plSc(360,214,1),plSc(360,214,1,1.13),plSc(360,214,1,1.13),plSc(360,214,1)],5],
    [3,">circle",[plTo(0,-30),plTo(0,-12),plTo(0,0)],3.4],[3,">path:nth-of-type(1)",[{opacity:0,strokeDashoffset:60},{opacity:1,strokeDashoffset:0}],2.6,2.2],[3,">path:nth-of-type(2)",[plTo(40,4),plTo(-14,-3),plTo(0,0)],5]],
  porph:[[0,">path:nth-child(2)",plMany(13,i=>plTo(i%2?-14:0,i%2?34:0)).concat(plTo(0,0)),5.5],[0,">path:nth-child(4)",sway(66,252,-5,5),5.5],[1,">path:nth-child(4)",[{opacity:.2},{opacity:1},{opacity:.75},{opacity:1},{opacity:.8},{opacity:1}],5.5],
    [2,"","draw",4.2,.8],[3,"",[plTo(-22,0),plTo(20,-3),plTo(-16,2),plTo(0,0)],5.5]],
  s29:[[2,">path:nth-child(1)","draw",2.4],[2,">path:nth-child(2)",[{transform:plSc(240,270,1,.05),opacity:0},{transform:plSc(240,270,1),opacity:1}],2.4],
    [1,"",sway(242,84,4,4),1.8,2.4],[0,">path:nth-child(2)",sway(242,268,1.4,4),1.8,2.4],[2,"",sway(242,268,3,4),1.8,2.4],
    [3,"",[{transform:plSc(240,190,.15),opacity:0},{transform:plSc(240,184,1.12),opacity:1},{transform:plSc(240,190,1),opacity:1}],1.1,3.7]],
  nt:[[3,"",[{transform:plTo(20,-190,0),opacity:0},{transform:plTo(-10,-140),opacity:1},{transform:plTo(16,-90),opacity:1},{transform:plTo(-8,-40),opacity:1},{transform:plTo(0,0),opacity:1}],5],
    [2,">path:nth-child(2)",[plTo(330,-20),plTo(240,14),plTo(150,-6),plTo(70,10),plTo(0,0)],5],[0,">circle",[{opacity:1},{opacity:.35},{opacity:1}],5],[2,">path:nth-child(1)",[plTo(0,0),plTo(12,0),plTo(-8,0),plTo(0,0)],5]],
  lfy:[[0,">g>g",sway(0,0,7,5),5],[0,">path:nth-of-type(4),>path:nth-of-type(5)",sway(98,200,7,5),5],[1,"",[plTo(-150,40),plTo(-90,10),plTo(-40,22),plTo(0,0)],4],
    [3,">g>*",[{transform:plTo(-20,150,0,.5),opacity:0},{transform:plTo(-20,150,0,.5),opacity:1},{transform:plTo(-60,20,0,.8),opacity:1},{transform:plTo(0,0),opacity:1},{transform:plTo(20,-8),opacity:1},{transform:plTo(0,0),opacity:1}],4,.6],
    [3,">path","draw",3.2,.8],[2,">path:nth-of-type(5)",plMany(9,i=>({opacity:i%2?.6:1})),5],[4,"",[plTo(8,-60),plTo(-6,-30),plTo(4,-12),plTo(0,0)],5]],
  fb:[[1,">g>*",plMany(9,i=>plTo(-190*(1-i/8),i%2?-26:0,i%2?-7:5)).concat(plTo(0,0)),4],[2,"",plMany(9,i=>plTo(-150+i*18.7,i%2?-6:2,i%2?2:-2)).concat(plTo(0,0)),4.6],
    [3,">path:nth-child(3)",[{opacity:0},{opacity:0},{opacity:0},{opacity:0},{opacity:1}],5.4],[3,">path:nth-child(5)","draw",1.6,3.4]],
  wa:[[1,">g:nth-of-type(2)>g",plMany(9,i=>{const t=1-i/8;return `translate(${-330*t}px,${105*t}px) rotate(${i===8?0:i%2?3:-3}deg) scale(${1+.75*t})`}),5],[1,">path","draw",5],
    [2,">*:not(:first-child)",[[-284,80,-50],[-262,24,-30],[-200,-22,-20],[-110,-42,-8],[-36,-28,8],[0,0,40],[14,18,160],[0,0,360]].map(a=>plTo(a[0],a[1])),4.6],[2,">path:first-child","draw",3.4],
    [3,">path:nth-child(-n+2)",[plTo(200,-34),plTo(130,-60),plTo(80,-26),plTo(30,-34),plTo(0,0)],5]],
  er:[[3,">circle:nth-of-type(1)",PL_IN,.7,.3],[3,">circle:nth-of-type(2)",PL_IN,.7,1.3],[3,">circle:nth-of-type(3)",PL_IN,.7,2.3],[3,">path",PL_IN,.6,3],
    [0,">path:nth-child(3)",[plTo(-30,0),plTo(16,2),plTo(-12,-1),plTo(0,0)],5.4],[0,">path:last-child",hop(4,8),5.4],[1,">g>g",lean(0,0,-6),2,3.2],[0,">g>g",lean(0,0,6),2,3.6],
    [4,">path:nth-child(3)",PL_IN,.6,3.3],[4,">path:nth-child(2)",PL_IN,.6,4],[4,">path:nth-child(1)",PL_IN,.6,4.7]],
  fol:[[0,">path:nth-child(4),>path:nth-child(5),>path:nth-child(6)",hop(7,6),5],[0,">path:nth-child(7),>path:nth-child(8),>path:nth-child(9)",[plTo(0,-5)].concat(hop(7,6).slice(1).map((_,i)=>plTo(0,i%2?-7:0))),5],
    [1,"",sway(242,320,2.6,5),5],[2,">g>g",[plTo(-40,0,-14),plTo(-20,-6,-20),plTo(6,0,60),plTo(6,2,66),plTo(6,0,40),plTo(-6,0,-16),plTo(0,0)],5],[2,">path",[{opacity:0},{opacity:0},{opacity:1},{opacity:0},{opacity:1}],5],
    [3,"",[plTo(70,10),plTo(36,-4),plTo(16,6),plTo(0,0)],5]],
  mad:[[2,">path:first-child","draw",4.2],[3,">path:nth-of-type(3),>path:nth-of-type(4)",[plTo(-70,40),plTo(-30,26),plTo(-20,2),plTo(10,-8),plTo(-6,4),plTo(0,0)],5],[3,">g>g",sway(0,0,9,4),5],
    [0,">g>g",lean(0,0,-7),5],[3,">path:last-child",plMany(7,i=>({opacity:i%2?.3:1})),5]],
  bywm:[[1,">path:nth-of-type(3)",plMany(9,i=>plRot(360,66,(i%2?7:-7)*(i===8?0:1))).map((t,i)=>({transform:i===8?"none":t,opacity:i%2?.45:1})),5],[1,">path:nth-of-type(2)",[plSc(360,66,1),plSc(360,66,.45,1),plSc(360,66,1),plSc(360,66,.45,1),plSc(360,66,1)],5],
    [0,">g:nth-of-type(1)>g",[0,-8,3,-10,2,-6,0].map(d=>plTo(0,d%2?0:-3,d)),5],[0,">g:nth-of-type(3)>g",[0,8,-3,10,-2,6,0].map(d=>plTo(0,d%2?0:-3,d)),5],[0,">g:nth-of-type(2)>g",hop(9,5),5],[0,">path:last-child",hop(7.7,5),5],
    [2,">g:nth-of-type(1)>*",[plTo(0,0),plTo(0,-34,-16),plTo(0,0),plTo(0,0),plTo(0,-34,-16),plTo(0,0),plTo(0,0)],4.6],[2,">g:nth-of-type(2)>*",[plTo(0,0),plTo(0,0),plTo(0,-36,-16),plTo(0,0),plTo(0,0),plTo(0,-36,-16),plTo(0,0)],4.6],[3,">path:nth-of-type(2),>path:nth-of-type(3)",[{opacity:.4},{opacity:1},{opacity:.5},{opacity:1}],2]],
  ws:[[2,"",[plTo(-60,0),plTo(-30,0),plRot(262,226,0),plRot(262,226,46," scale(.92,.7)"),plRot(262,226,50," scale(.92,.7)"),plRot(262,226,0),plRot(262,226,-5),plTo(0,0)].map(plMix(262,226)),5],
    [3,"",[plTo(60,0),plTo(30,0),plRot(360,226,0),plRot(360,226,-46," scale(.92,.7)"),plRot(360,226,-50," scale(.92,.7)"),plRot(360,226,0),plRot(360,226,5),plTo(0,0)].map(plMix(360,226)),5],
    [0,">g:nth-of-type(1)>g",[plTo(-14,0),plTo(-14,0),plTo(0,0)],1.6,4],[0,">g:nth-of-type(2)>g",[plTo(26,0),plTo(26,0),plTo(0,0)],1.6,4],[4,">path:nth-child(-n+2)",PL_IN,.7,5.3],[4,">path:last-child",[{opacity:0},{opacity:1}],3,1],
    [0,">path:nth-child(2)",[{transform:plTo(0,0),opacity:1},{transform:plTo(-8,20),opacity:0},{transform:plTo(0,0),opacity:0},{transform:plTo(0,0),opacity:1}],3],[1,">path:last-child",[plTo(-24,0),plTo(16,2),plTo(-8,-1),plTo(0,0)],5.4]],
  ss:[[2,">circle",[{transform:plTo(-10,170),opacity:0},{transform:plTo(-6,120),opacity:1},{transform:plTo(0,0),opacity:1}],3.6],[2,">path",plMany(8,i=>({opacity:i%2?1:.2})),5],
    [3,">*:nth-child(-n+2)",[plTo(-22,0),plTo(-22,0),plTo(-22,0),plTo(0,0),plRot(138,232,4),plTo(0,0)].map(plMix(138,232)),5],[3,">*:nth-child(n+3):nth-child(-n+5)",[plTo(26,0),plTo(26,0),plTo(26,0),plTo(0,0),plRot(188,232,-5),plTo(0,0)].map(plMix(188,232)),5],
    [3,">path:last-child",[{opacity:0},{opacity:0},{opacity:0},{opacity:0},{opacity:1}],5],[0,">path:nth-of-type(9)",plMany(9,i=>({opacity:i%2&&i<6?.35:1})),4]],
  cmg:[[3,">path","draw",4],[3,">g>g",[[-170,212],[-104,174],[-78,136],[-62,114],[-28,70],[-12,32],[0,0]].flatMap(([x,y],i)=>[plTo(x*2.94,y*2.94,i%2?10:-10)]).concat(plTo(0,-10),plTo(0,0)),4.2],
    [4,">path:first-child",[plTo(-40,0),plTo(0,0)],6],[4,">path:nth-child(2)",[plTo(180,20),plTo(110,-6),plTo(50,12),plTo(0,0)],5],[0,"",pulse,2.4,4.4],[2,"",pulse,2.4,4.4],[3,"",pulse,2.4,4.4]]
  }})();
/* a swan or a sitter both glides and tips: put every frame in the one form, so the browser can move between them */
function plMix(x,y){return t=>{const m=t.match(/^translate\((-?[\d.]+)px,(-?[\d.]+)px\) rotate\(0deg\) scale\(1\)$/);return m?`translate(${+m[1]+x}px,${+m[2]+y}px) rotate(0deg) scale(1,1) translate(${-x}px,${-y}px)`:t.includes("scale")?t:t.replace("deg) t","deg) scale(1,1) t")}}
function plStop(svg){(svg._mv||[]).forEach(a=>a.cancel());svg._mv=null}
/* plays once; returns how long it lasts, in milliseconds (0 when nothing may move) */
function plMove(svg,id){
  const M=PL_MOVE[id];if(!svg||!M||dQuiet()||!svg.animate)return 0;plStop(svg);const G=$$("g.pl",svg);svg._mv=[];let end=0;
  M.forEach(([i,sel,fr,dur,wait])=>{const L=G[i];if(!L)return;const els=sel?[...L.querySelectorAll(sel.split(",").map(s=>":scope"+s).join(","))]:[L];
    els.forEach(el=>{let k=fr;
      if(fr==="draw"){const p=el.getTotalLength?el:$("path",el);if(!p)return;const n=Math.ceil(p.getTotalLength()),da=getComputedStyle(p).strokeDasharray;el=p;
        if(da&&da!=="none"){const box=p.getBBox();k=[{clipPath:`inset(0 100% 0 0)`},{clipPath:"inset(-20px -20px -20px -20px)"}];if(box.width<1)return}
        else k=[{strokeDasharray:n+" "+n,strokeDashoffset:n},{strokeDasharray:n+" "+n,strokeDashoffset:0}]}
      else k=fr.map(f=>typeof f==="string"?{transform:f}:f);
      const ms=dur*1000;end=Math.max(end,ms+(wait||0)*1000);
      svg._mv.push(el.animate(k,{duration:ms,delay:(wait||0)*1000,easing:`steps(${Math.max(4,Math.round(ms/95))})`,fill:"backwards"}))})});
  return end}
const plMvBtn=id=>`<button type="button" class="btn sm pl-mv" data-act="plMove" data-p="${id}">Set it moving</button>`;
const plMvSay=id=>{const m=MOVES[id];return `${esc(m.s)} <q>${esc(m.q)}</q>`};
ACT.plMove=b=>{const box=b.closest(".pl-fig,.sl"),svg=box&&$("svg.plate",box),id=b.dataset.p;if(!svg)return;const n=$(".pl-say",box);if(n)n.innerHTML=plMvSay(id);plMove(svg,id);b.textContent="Play it again"};
/* on the page of fifteen pictures, resting the pointer on one sets it going */
document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;const t=e.target.closest&&e.target.closest(".sp-t");if(!t||t._mvOn)return;t._mvOn=1;clearTimeout(plMove.t);plMove.t=setTimeout(()=>{if(t.matches(":hover"))plMove($("svg.plate",t),t.dataset.go.split(".")[1])},260);
  t.addEventListener("pointerleave",()=>{t._mvOn=0;const s=$("svg.plate",t);if(s)plStop(s)},{once:true})});
