(function(){
function init(){[].filter.call(document.querySelectorAll('#ybg-content .shot.dev.band'),function(e){var v=e.querySelector('video');return v&&/badges-rare|decision-thumb/.test(v.getAttribute('src')||'')}).forEach(setup)}
function setup(sh){if(sh._w)return;sh._w=1;var v=sh.querySelector('video');
/* the strip copies the video's own top edge on every frame, so it stays in step with the dimming however the video is cut */
sh.style.transition='none';
var c=document.createElement('canvas');c.width=c.height=1;var g=c.getContext('2d',{willReadFrequently:true});
function samp(){if(!v.videoWidth)return;try{g.drawImage(v,0,0,v.videoWidth,4,0,0,1,1);var d=g.getImageData(0,0,1,1).data;sh.style.setProperty('--sb','rgb('+d[0]+','+d[1]+','+d[2]+')')}catch(e){}}
var run=0;function tick(){samp();if(!v.paused&&!v.ended){if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(tick);else requestAnimationFrame(tick)}else run=0}
['play','playing','seeked','loadeddata','timeupdate'].forEach(function(n){v.addEventListener(n,function(){samp();if((n==='play'||n==='playing')&&!run){run=1;tick()}})});samp()}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
window.addEventListener('hashchange',function(){setTimeout(init,300)});
})();
