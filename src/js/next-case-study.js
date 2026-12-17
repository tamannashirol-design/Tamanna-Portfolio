(function(){
var WORK=['#ybg','#portfolio','#atlastax','#onvero'],ALL=['#ybg','#portfolio','#atlastax','#onvero','#cardohex','#root','#datacenter','#evergreen','#cultivar','#hydrip','#inspire','#seeds','#gangsters'];
var box=document.getElementById('nextcs');if(!box)return;var a=box.querySelector('a'),h3=box.querySelector('h3');
function get(){try{return sessionStorage.getItem('csOrigin')}catch(e){return null}}
function set(v){try{sessionStorage.setItem('csOrigin',v)}catch(e){}}
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;if(t.closest('#expl'))set('ex');else if(t.closest('#work,#wf'))set('work')},true);
function render(){var cur=location.hash,o=get();if(ALL.indexOf(cur)<0)return;
 var list=(o==='work'&&WORK.indexOf(cur)>-1)?WORK:(o==='ex'?ALL:(WORK.indexOf(cur)>-1?WORK:ALL));
 var nx=list[(list.indexOf(cur)+1)%list.length],c=document.querySelector('#expl .ex-card[data-href="'+nx+'"]'),CS={'#ybg':'Yerba Buena Gardens','#portfolio':'Active Portfolio Management','#atlastax':'AtlasTax','#onvero':'Onvero'};
 if(!c&&!CS[nx])return;
 a.setAttribute('href',nx);h3.textContent=c?c.querySelector('h3').textContent:CS[nx];
}
addEventListener('hashchange',render);render();
})()