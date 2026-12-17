(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PLAY='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>';
  var PAUSE='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>';
  document.querySelectorAll('#atpage video:not([controls]):not([data-custom]),#hypage .hyvid video').forEach(function(v){
    var host=v.parentElement,name=v.getAttribute('aria-label')||'video';
    if(getComputedStyle(host).position==='static')host.style.position='relative';
    var b=document.createElement('button');b.type='button';b.className='vbtn';
    function sync(){var p=!v.paused;b.innerHTML=p?PAUSE:PLAY;b.setAttribute('aria-label',(p?'Pause: ':'Play: ')+name)}
    function toggle(){if(v.paused){delete v.dataset.userPaused;var r=v.play();if(r&&r.catch)r.catch(function(){})}else{v.dataset.userPaused='1';v.pause()}}
    b.addEventListener('click',function(e){e.stopPropagation();toggle()});
    v.addEventListener('click',toggle);v.addEventListener('play',sync);v.addEventListener('pause',sync);
    host.appendChild(b);sync();
    if(reduce)v.dataset.userPaused='1';
  });
  if(!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
      if(e.isIntersecting&&e.intersectionRatio>=.4){if(!v.dataset.userPaused){var r=v.play();if(r&&r.catch)r.catch(function(){})}}else v.pause()})},{threshold:.4});
    var steps=[].slice.call(document.querySelectorAll('#atpage .yb-steps .flow-vid')),seen=new Map();
    var one=new IntersectionObserver(function(es){es.forEach(function(e){seen.set(e.target,e.intersectionRatio)});
      var best=null,top=.5;steps.forEach(function(v){var r=seen.get(v)||0;if(r>top){top=r;best=v}});
      steps.forEach(function(v){if(v!==best)v.pause();else if(!v.dataset.userPaused&&v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}})},{threshold:[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1]});
    document.querySelectorAll('#atpage .flow-vid').forEach(function(v){(steps.indexOf(v)<0?io:one).observe(v)});
    var pre=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.preload='auto';pre.unobserve(e.target)}})},{rootMargin:'0px 0px 1200px 0px'});
    document.querySelectorAll('#atpage .flow-vid').forEach(function(v){pre.observe(v)});
  }
})();
