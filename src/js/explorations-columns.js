/* explorations: 3 columns on desktop, 2 balanced columns on tablet and phone */
(function(){const g=document.querySelector('#expl .ax-more');if(!g)return;const c=[...g.children],t={};g.querySelectorAll('.ax-tile').forEach(a=>t[a.dataset.href.slice(1)]=a);
const three=c.map(x=>[...x.children].map(a=>a.dataset.href.slice(1))),two=[['inspire','gangsters','datacenter','cardohex'],['cultivar','root','evergreen','hydrip','seeds'],[]];
const m=matchMedia('(max-width:980px)'),lay=()=>(m.matches?two:three).forEach((col,i)=>col.forEach(k=>c[i].appendChild(t[k])));m.addEventListener('change',lay);lay()})();
