(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const d=document,b=d.body;b.classList.add('pre');
const i=d.createElement('div');i.id='intro';const l=d.createElement('div');l.id='il';
l.innerHTML='Tamanna Shirol'.split('').map((c,k)=>'<span style="--i:'+k+'">'+(c==' '?'&nbsp;':c)+'</span>').join('');
d.body.append(i,l);
const place=()=>{const w=l.offsetWidth,h=l.offsetHeight;l.style.transform='translate('+((innerWidth-w)/2)+'px,'+((innerHeight-h)/2)+'px)'};
place();
function go(){const t=d.getElementById('logo').getBoundingClientRect();const s=t.width/l.offsetWidth;
 l.style.transform='translate('+t.left+'px,'+(t.top-(l.offsetHeight*s-t.height)/2)+'px) scale('+s+')';i.classList.add('go');b.classList.add('lgh');b.classList.remove('pre');setTimeout(()=>{b.classList.remove('lgh');l.style.visibility='hidden'},1130);
 setTimeout(()=>{l.remove();i.remove()},1600)}
setTimeout(go,1500);setTimeout(()=>{if(l.isConnected)go()},4000)})();
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// count-up
document.querySelectorAll('[data-c]').forEach(el=>{const t=+el.dataset.c,d=+el.dataset.d||0;
 const run=()=>{if(rm){el.textContent=t.toFixed(d);return}const s=performance.now();(function f(n){const p=Math.min((n-s)/1400,1);el.textContent=(t*(1-Math.pow(1-p,3))).toFixed(d);if(p<1)requestAnimationFrame(f)})(s)};
 el.textContent=t.toFixed(d);const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){run();io.disconnect()}});io.observe(el)});
// chip
const chip=document.getElementById('chip');
addEventListener('pointermove',e=>{chip.style.left=e.clientX+'px';chip.style.top=e.clientY+'px'});
document.querySelectorAll('.stage,.ex-card').forEach(s=>s.addEventListener('click',e=>{e.preventDefault();if(s.dataset.ext)window.open(s.dataset.ext,'_blank','noopener');else if(s.dataset.href)location.hash=s.dataset.href}));
addEventListener('mouseover',e=>{const t=e.target.closest&&e.target.closest('.stage,.ex-card,[data-chip]');if(t&&!document.body.classList.contains('gal')){chip.textContent=t.dataset.chip||'view case study';chip.classList.add('on')}else chip.classList.remove('on')});
document.addEventListener('mouseleave',()=>chip.classList.remove('on'));
// tuck pop-outs behind the screen until hover
function tuck(){document.querySelectorAll('.stage').forEach(st=>{const fr=st.querySelector('.frame');if(!fr)return;const fx=fr.offsetLeft+fr.offsetWidth/2,fy=fr.offsetTop+fr.offsetHeight/2;
 st.querySelectorAll('.pop').forEach((p,i)=>{const pi=p.firstElementChild;pi.style.setProperty('--bx',(fx-(p.offsetLeft+p.offsetWidth/2))+'px');pi.style.setProperty('--by',(fy-(p.offsetTop+p.offsetHeight/2))+'px');pi.style.setProperty('--td',(i*70)+'ms')})})}
tuck();if(window.ResizeObserver){const ro=new ResizeObserver(tuck);document.querySelectorAll('.stage').forEach(x=>ro.observe(x))}addEventListener('hashchange',()=>setTimeout(tuck,50));addEventListener('resize',tuck);addEventListener('load',tuck);if(document.fonts)document.fonts.ready.then(tuck);
// parallax
const stages=[...document.querySelectorAll('.stage')];let mx=0,my=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function tick(){if(!rm&&!document.body.classList.contains('wf')){const vh=innerHeight;stages.forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;const p=(r.top+r.height/2-vh/2)/vh;
 s.querySelectorAll('.pop').forEach(el=>{const d=+el.dataset.d;el.style.transform=`translate(${mx*d}px,${p*d*-1+my*d*.5}px)`})})}
 requestAnimationFrame(tick)}tick();

