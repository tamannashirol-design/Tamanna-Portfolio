// data center page: size stacked images to the text height, match science steps to image height
(function(){
  function run(){
    var ctx=document.querySelector('#dcpage .dcctx'),sci=document.querySelector('#dcpage .dcsci');
    if(ctx){var stk=ctx.querySelector('.dcstk'),l=ctx.children[0];
      var fr=[].slice.call(stk.querySelectorAll('.sfr'));
      if(innerWidth<=820||!l.offsetHeight){fr.forEach(function(f){f.style.width='';f.parentNode.style.width=''})}
      else{var ims=fr.map(function(f){return f.querySelector('img')}),r=ims.map(function(i){return i.naturalWidth/i.naturalHeight||1.3});
        var caps=[].reduce.call(stk.querySelectorAll('.evcap'),function(a,c){return a+c.offsetHeight+10},0)+18*(fr.length-1);
        var avail=l.offsetHeight-caps,den=r.reduce(function(a,x){return a+1/x},0),cw=parseFloat((getComputedStyle(ctx).gridTemplateColumns.split(' ')[1]||''))||stk.clientWidth,w=Math.min(cw,stk.clientWidth,avail/den);
        w=Math.max(180,Math.floor(w));fr.forEach(function(f){f.style.width=w+'px';f.parentNode.style.width=f.offsetWidth+'px'});var d=stk.offsetHeight-l.offsetHeight;if(Math.abs(d)>2){w=Math.min(cw,Math.max(180,Math.floor(w-d/den)));fr.forEach(function(f){f.style.width=w+'px';f.parentNode.style.width=f.offsetWidth+'px'})}}}
    if(sci){var st=sci.querySelector('.dcsteps'),f=sci.querySelector('.sfr');
      st.style.height=innerWidth<=820?'':f.offsetHeight+'px'}
  }
  var tm;function lazy(){clearTimeout(tm);tm=setTimeout(run,60)}
  [].forEach.call(document.querySelectorAll('#dcpage .dcstk img,#dcpage .dcsci img'),function(i){i.addEventListener('load',lazy)});
  addEventListener('resize',lazy);addEventListener('hashchange',function(){setTimeout(run,100);setTimeout(run,600)});addEventListener('load',lazy);run();
})();
