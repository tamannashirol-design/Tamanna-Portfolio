(function(){
  function run(){[].forEach.call(document.querySelectorAll('#cvpage .mxsplit'),function(g){var f=g.querySelector('.sfr'),sd=g.querySelector('.mxside');sd.style.height=innerWidth<=820?'':f.offsetHeight+'px'})}
  var tm;function lazy(){clearTimeout(tm);tm=setTimeout(run,60)}
  [].forEach.call(document.querySelectorAll('#cvpage .mxsplit img'),function(i){i.addEventListener('load',lazy)});
  addEventListener('resize',lazy);addEventListener('load',lazy);addEventListener('hashchange',function(){setTimeout(run,100);setTimeout(run,600)});run();
})();
