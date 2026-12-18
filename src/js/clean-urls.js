/* Clean links: shows /atlastax/ instead of /#atlastax.
   Everything else on the site still thinks in "#names", so this file translates:
   __rt()  -> which page we are on, as '#name' ('' = homepage)
   __goto('#name') -> go to that page and update the address bar */
(function(){
var T=/*TITLES*/{},HOME='Tamanna Shirol \u00b7 Product Designer';
var R=['about','explorations','gallery','ybg','portfolio','atlastax','onvero','seeds','evergreen','root','gangsters','cardohex','cultivar','inspire','hydrip','datacenter'];
function slugFromPath(){var p=location.pathname.replace(/index\.html$/,'').replace(/^\/+|\/+$/g,'');return R.indexOf(p)>-1?p:''}
function slugFromHash(){var h=location.hash.replace(/^#/,'');return R.indexOf(h)>-1?h:''}
window.__rt=function(){var s=slugFromPath()||slugFromHash();return s?'#'+s:''};
var last=window.__rt();
/* keep the browser tab title right, however the page was changed */
var ps=history.pushState;history.pushState=function(){ps.apply(this,arguments);document.title=T[window.__rt().slice(1)]||HOME};
/* old links like /#atlastax get quietly turned into /atlastax/ */
if(!slugFromPath()&&slugFromHash())history.replaceState(null,'','/'+slugFromHash()+'/');
function fire(from,to){last=to;document.title=T[to.slice(1)]||HOME;try{dispatchEvent(new HashChangeEvent('hashchange',{oldURL:location.origin+'/'+(from||''),newURL:location.origin+'/'+(to||'')}))}catch(e){dispatchEvent(new Event('hashchange'))}}
window.__goto=function(h){h=(h||'').replace(/^#/,'');if(R.indexOf(h)<0)h='';var from=window.__rt();if(('#'+h)===from||(!h&&!from))return;
 history.pushState(null,'',h?'/'+h+'/':'/');fire(from,h?'#'+h:'')};
addEventListener('popstate',function(){var to=window.__rt();if(to!==last)fire(last,to)});
document.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href').slice(1);if(R.indexOf(h)<0)return;
 e.preventDefault();window.__goto(h)},true);
})();
