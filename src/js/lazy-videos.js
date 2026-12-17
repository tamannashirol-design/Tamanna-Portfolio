// perf: videos on hidden pages never load; they start loading ~1 screen before they scroll into view
(function(){
  if(!window.IntersectionObserver)return;
  var vs=[].slice.call(document.querySelectorAll('video'));
  var pre=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var v=e.target;v.preload=v.hasAttribute('controls')?'metadata':'auto';pre.unobserve(v)}})},{rootMargin:'0px 0px 1200px 0px'});
  vs.forEach(function(v){pre.observe(v)});
  var ap=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(!v.dataset.userPaused&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var r=v.play();if(r&&r.catch)r.catch(function(){})}}else v.pause()})},{threshold:.25});
  vs.forEach(function(v){if(v.hasAttribute('data-ap'))ap.observe(v)});
})();
