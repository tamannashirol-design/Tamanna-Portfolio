  window.goatcounter={path:function(){return location.pathname}};
  addEventListener('hashchange',function(){
    if(window.goatcounter&&goatcounter.count)goatcounter.count({path:location.pathname});
  });
  