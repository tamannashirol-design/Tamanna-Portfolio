// homepage: quietly fetch the tile images into the browser cache (no layout or layer changes)
(function(){
  var done=false;
  function warm(){
    if(done||!document.body.classList.contains('wf'))return;done=true;
    var urls=[].slice.call(document.querySelectorAll('#fld .t img')).map(function(i){return i.getAttribute('src')});
    (function next(k){if(k>=urls.length)return;var im=new Image();im.decoding='async';im.onload=im.onerror=function(){setTimeout(function(){next(k+1)},60)};im.src=urls[k]})(0);
  }
  function arm(){setTimeout(warm,1500)}
  if(document.readyState==='complete')arm();else addEventListener('load',arm);
  addEventListener('hashchange',function(){setTimeout(warm,300)});
})();
