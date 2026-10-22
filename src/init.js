function boot(){
  buildItems();buildIndex();
  try{R.style.setProperty("--today",JSON.stringify(new Date().toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}).replace(/,/g,"")))}catch(e){}
  $(".bar-in").insertAdjacentHTML("beforeend",'<span class="mobtools" id="mobtools"></span><button type="button" class="tog ttog" data-act="ttog" aria-expanded="false" aria-controls="tools">More</button>');
  $("#tabs").innerHTML=tabsHTML(false);
  $("#menu").innerHTML=TABS.map((g,i)=>`<div class="mg"><p class="mg-h">${["The poems","The unseen","Writing and the exam","Yours"][i]}</p>${g.map(([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}">${l}<small>${t}</small></button>`).join("")}</div>`).join("")+`<div class="mg"><p class="mg-h">About the book</p>${ABOUT_LINKS.map(([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}">${l}<small>${t}</small></button>`).join("")}</div>`;
  {const k=$("#col-knot");if(k)k.innerHTML=TIE_SVG}
  applySettings();render(false);
}
boot();
})();
