  window.goatcounter={path:function(){return location.pathname+location.hash}};
  addEventListener('hashchange',function(){
    if(window.goatcounter&&goatcounter.count)goatcounter.count({path:location.pathname+location.hash});
  });
  