// resilience: if an image fails to load (slow host, dropped request), retry it a few times
(function(){
  function arm(i){
    if(i._rt)return;i._rt=0;
    i.addEventListener('error',function(){
      var u=i.getAttribute('src')||'';if(!u||u.indexOf('data:')===0||i._rt>=4)return;
      var base=u.split('?r=')[0];i._rt++;
      setTimeout(function(){i.src=base+'?r='+i._rt+Date.now()%1000},700*i._rt);
    });
    if(i.complete&&i.naturalWidth===0&&i.getAttribute('src')&&i.currentSrc)i.dispatchEvent(new Event('error'));
  }
  function all(){[].forEach.call(document.images,arm)}
  all();addEventListener('load',all);addEventListener('hashchange',function(){setTimeout(all,200)});
})();
