(function(){
  var v=document.getElementById('demoVid');if(!v)return;
  var PLAY='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>';
  var PAUSE='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>';
  var play=document.getElementById('vcPlay'),bar=document.getElementById('vcBar'),cur=document.getElementById('vcCur'),dur=document.getElementById('vcDur'),spd=document.getElementById('vcSpeed'),host=v.closest('.hv');
  var speeds=[1,1.5,2],si=0,drag=false;
  function fmt(s){if(!isFinite(s))return'0:00';var m=Math.floor(s/60),x=Math.floor(s%60);return m+':'+(x<10?'0':'')+x}
  function sync(){var p=v.paused;play.innerHTML=p?PLAY:PAUSE;play.setAttribute('aria-label',p?'Play video':'Pause video');host.classList.toggle('is-paused',p)}
  function toggle(){if(v.paused){var r=v.play();if(r&&r.catch)r.catch(function(){})}else v.pause()}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause()}
  v.style.cursor='pointer';
  play.addEventListener('click',function(e){e.stopPropagation();toggle()});
  v.addEventListener('click',toggle);v.addEventListener('play',sync);v.addEventListener('pause',sync);
  v.addEventListener('loadedmetadata',function(){dur.textContent=fmt(v.duration)});
  if(v.readyState>=1)dur.textContent=fmt(v.duration);
  v.addEventListener('timeupdate',function(){if(!drag)bar.value=v.duration?v.currentTime/v.duration*1000:0;cur.textContent=fmt(v.currentTime);bar.setAttribute('aria-valuetext',fmt(v.currentTime)+' of '+fmt(v.duration))});
  bar.addEventListener('pointerdown',function(){drag=true});bar.addEventListener('pointerup',function(){drag=false});
  bar.addEventListener('input',function(){if(v.duration)v.currentTime=bar.value/1000*v.duration});
  bar.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){v.currentTime=Math.min(v.duration,v.currentTime+5);e.preventDefault()}if(e.key==='ArrowLeft'){v.currentTime=Math.max(0,v.currentTime-5);e.preventDefault()}});
  spd.addEventListener('click',function(){si=(si+1)%speeds.length;v.playbackRate=speeds[si];spd.textContent=speeds[si]+'x';spd.setAttribute('aria-label','Playback speed: '+speeds[si]+'x')});
  sync();
})();
