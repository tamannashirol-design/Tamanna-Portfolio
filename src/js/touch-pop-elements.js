// touch screens: pop the floating elements out when the card scrolls into view
(function(){
  if(!matchMedia('(hover: none)').matches||!window.IntersectionObserver)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('seen',e.isIntersecting)})},{threshold:.55});
  document.querySelectorAll('.stage').forEach(function(st){io.observe(st)});
})();
