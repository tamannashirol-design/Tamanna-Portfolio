/* count-up for case-study stat numbers. "9 of 12" counts the 9; "30→70%" counts from 30 to 70 */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  var sel='[data-count]';
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    var el=e.target,c=el._c;
    cancelAnimationFrame(c.raf);
    var set=function(v){el.textContent=c.pre+v.toFixed(c.dec)+c.post};
    if(!e.isIntersecting){set(c.from);return}
    var t0;c.raf=requestAnimationFrame(function step(t){t0=t0||t;var k=Math.min(1,(t-t0)/1100);set(c.from+(c.to-c.from)*(1-Math.pow(1-k,3)));if(k<1)c.raf=requestAnimationFrame(step)});
  })},{threshold:.6});
  document.querySelectorAll(sel).forEach(function(el){
    if(el.children.length)return;
    var s=el.textContent,range=/^(\d+)(\D*\u2192)(\d+)(.*)$/.exec(s),m;
    if(range){el._c={pre:range[1]+range[2],post:range[4],from:+range[1],to:+range[3],dec:0}}
    else if((m=/^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(s))){el._c={pre:m[1],post:m[3],from:0,to:+m[2],dec:(m[2].split('.')[1]||'').length}}
    else return;
    el.style.fontVariantNumeric='tabular-nums';
    io.observe(el);
  });
})();
