function boot(){
  buildItems();buildIndex();
  try{R.style.setProperty("--today",JSON.stringify(new Date().toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}).replace(/,/g,"")))}catch(e){}
  $(".bar-in").insertAdjacentHTML("beforeend",'<span class="mobtools" id="mobtools"></span><button type="button" class="tog ttog" data-act="ttog" aria-expanded="false" aria-controls="tools">More</button>');
  $("#tabs").innerHTML=tabsHTML(false);
  $("#menu").innerHTML=menuHTML();
  {const k=$("#col-knot");if(k)k.innerHTML=KNOT.replace('id="crayon"','id="crayon2"').replace('url(#crayon)','url(#crayon2)').replace('<svg class="knot"','<svg class="knot" aria-hidden="true" focusable="false"')}
  applySettings();render(false);
}
boot();
})();
