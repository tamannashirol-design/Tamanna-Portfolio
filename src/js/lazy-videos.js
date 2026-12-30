// perf: videos on hidden pages never load; they start loading ~1 screen before they scroll into view
(function(){
  if(!window.IntersectionObserver)return;
  var vs=[].slice.call(document.querySelectorAll('video'));
  var pre=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var v=e.target;v.preload=v.hasAttribute('controls')?'metadata':'auto';pre.unobserve(v)}})},{rootMargin:'0px 0px 1200px 0px'});
  vs.forEach(function(v){pre.observe(v)});
  var ap=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(!v.dataset.userPaused&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var r=v.play();if(r&&r.catch)r.catch(function(){})}}else v.pause()})},{threshold:.25});
  /* data-ap="0.75" = start playing only once 75% of the video is on screen (stops when it has mostly scrolled away) */
  var apLate=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target,need=parseFloat(v.getAttribute('data-ap'));if(e.intersectionRatio>=need||(e.isIntersecting&&e.intersectionRect.height>=innerHeight*.7)){if(!v.dataset.userPaused&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var r=v.play();if(r&&r.catch)r.catch(function(){})}}else if(e.intersectionRatio<.25)v.pause()})},{threshold:[0,.25,.5,.6,.7,.75,.8,.9,1]});
  vs.forEach(function(v){if(!v.hasAttribute('data-ap'))return;if(parseFloat(v.getAttribute('data-ap')))apLate.observe(v);else ap.observe(v)});
})();
