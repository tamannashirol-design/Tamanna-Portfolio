(function(){
  var SEL='#seedspage .swide img,#evpage .swide img,#rtpage .swide img,#gspage .swide img,#cxpage .swide img,#cvpage .swide img,#iopage .swide img,#hypage .swide img,#dcpage .swide img,#cvpage .cvw>figure:only-child .sfr img,#iopage .cvw>figure:only-child .sfr img,#hypage .cvw>figure:only-child .sfr img,#dcpage .cvw>figure:only-child .sfr img,#seedspage img.shimg,#evpage img.shimg,#rtpage img.shimg,#gspage img.shimg,#cxpage img.shimg,#cvpage img.shimg,#iopage img.shimg,#hypage img.shimg,#dcpage img.shimg';
  var imgs=[].slice.call(document.querySelectorAll(SEL));
  imgs.forEach(function(img){
    var sw=img.closest('.swide');
    if(sw){var n=sw.nextElementSibling;if(n&&n.classList.contains('evcap'))sw.appendChild(n)}
  });
  function reset(img,root,frame){root.classList.remove('cap-fit','cap-col');frame.style.width='';img.style.height='';img.style.width='';img.style.objectFit='';img.style.maxHeight=''}
  function fit(img){
    var hero=img.classList.contains('shimg');
    var root=hero?img:(img.closest('.swide')||img.closest('figure')),frame=hero?img:(img.closest('.sfr')||img);
    reset(img,root,frame);
    return; /* full column width, captions below */
    if(!img.naturalWidth||innerWidth<700)return;
    var host=hero?img.parentElement:root,W=host.clientWidth,r=img.naturalWidth/img.naturalHeight,cap=Math.min(innerHeight*.8,760),Hf=W/r;
    if(Hf<=cap+2)return;
    if(hero){
      if((Hf-cap)/Hf<=.12){img.style.width='100%';img.style.height=cap+'px';img.style.objectFit='cover'}
      else{img.style.width='auto';img.style.height=cap+'px'}
      return;
    }
    var wi=Math.round(cap*r)+(frame===img?0:2);
    root.classList.add('cap-fit');frame.style.width=wi+'px';
    if(frame!==img)img.style.width='100%';
    var c=root.querySelector(':scope>.evcap,:scope>figcaption');
    if(c&&W-wi<170)root.classList.add('cap-col');
  }
  function all(){imgs.forEach(function(i){if(i.offsetParent!==null||i.getClientRects().length)fit(i)})}
  imgs.forEach(function(i){i.addEventListener('load',function(){fit(i)});if(i.complete)fit(i)});
  var tm;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(all,150)});
  addEventListener('hashchange',function(){setTimeout(all,50)});
})();
