(function(){
const wash=document.getElementById('wfw'),b=document.body,fld=document.getElementById('fld'),cap=document.getElementById('wfc'),dots=document.getElementById('wfd'),nxt=document.getElementById('wfn');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=innerWidth<=560,G=48,TW=340,TH=380,MW=P?340:620,MH=P?420:380,PX=TW+G,PY=TH+G,COLS=9,ROWS=6,OX=PX/2,GW=COLS*PX+OX,GH=ROWS*PY,N=5;
/* phone: case-study tiles are as tall as the others, and as wide as their cover needs, so nothing is cropped */
const WM=[1209,1209,1101,1321].map(v=>P?Math.round(TH*1800/v):MW),HM=P?TH:MH;
const clean=t=>t.replace(/ /g,' ').trim();
const eyebrow=['Product design · Mobile app','Product design · ML dashboard','Product design · Web and mobile','Conversational design · Web app'];
const M=[...document.querySelectorAll('main#work > section.work')].map((s,k)=>{const st=s.querySelector('.stage'),cv=s.querySelector('img.cover');return{href:st.dataset.href||'',img:cv?cv.getAttribute('src'):'',alt:cv?cv.alt:'',h:clean(s.querySelector('h2').textContent),p:clean(s.querySelector('.lead').textContent),e:eyebrow[k]||''}});
const NM=['I turned 100+ free events Gen Z never heard of into an app where showing up earns rewards.','Making “59% accurate” actually mean something, with one dashboard where quant students compare models.','International students file taxes in a system no one explained to them, so I built the app that walks them through it.','Fake “notarios” prey on undocumented immigrants. Onvero connects them to verified legal help.'],LN=['Internship at Yerba Buena Gardens Conservancy, MVP in engineering handoff\n84.8% task success','NYU Tandon Active Portfolio Management VIP\n75 results from 54 models, 5 trainable live','2nd place at the SF State business school pitch\n14 of 15 testers felt less anxious','BRIDGEGOOD UX Design Apprenticeship, showcased at Wells Fargo HQ\nTask success 30% to 70%'];
const LB={'p-root':'Root · mockup','p-building':'Building · rendering','p-filter':'Filter · mockup','p-book':'Book · mockup','p-oakland':'Inspire Oakland','p-cultivar':'Cultivar · mockup','p-chair':'Chair','p-magazine':'Magazine · mockup','p-diffuser':'Diffuser · in situ','p-waterfilter':'Water filter · hero','p-panel':'Panel · rendering','p-billboard':'Billboard · mockup','art-astro':'Astro','art-bow':'Bow','art-catrina':'La Catrina','art-chess':'Chess','art-hands':'Hands','art-jacket':'Jacket','art-jeans':'Jeans','art-killua':'Killua','art-laundry':'Laundry','art-leaves':'Leaves','art-mug':'Mug','art-pencil':'Pencil','art-rapper':'Rapper','art-skeleton':'Skeleton','art-sneakerpaint':'Sneaker paint','art-stool':'Stool','art-tupac':'Tupac','art-wedding':'Wedding'};
const F=['a-xxxpaint','a-capchars','a-bleed','a-hands2','a-tupac2','a-wooden2','a-dragon','a-medusa','a-suitportrait','a-gradcappaint','a-leaves2','a-rainbow','a-cameron2','a-juicexxx2','a-wedding2','a-jordan2','a-jacketblack','a-sfstamp','a-familyportrait','a-catrina2','a-xxxpaint','a-cameron2','a-dragon','a-rainbow','a-jacketpink','a-laundry2','a-jeans2','a-leaves2','a-tupac2','a-wooden2','a-capchars','a-bleed','a-hands2'];
const lbl=f=>LB[f]||f;
const oldCells=[[1,1],[5,2],[1,3],[5,4]],wide=oldCells.map(a=>[a[0]+1,a[1]]),cells=P?wide.map(a=>[a[0]<4?3:5,a[1]]):wide;
const tints=['#f6f0e0','#f3e3b6','#f2cdd5','#cfd8f5','#d5e3d3','#e8d9cc'];
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ctr=(c,r)=>[c*PX+(r%2?OX:0)+TW/2,r*PY+TH/2];
const ORIG={};{let x=0;for(let r=0;r<ROWS;r++)for(let c=0;c<7;c++)if(!oldCells.some(a=>a[0]===c&&a[1]===r))ORIG[c+','+r]=F[x++%F.length]}
/* phone: case-study tiles sit inside the screen, so the art they replace moves to the vacated spots */
if(P)wide.forEach((w,j)=>{const n=cells[j];ORIG[(w[0]-1)+','+w[1]]=ORIG[(n[0]-1)+','+n[1]]});
const SIDE=['a-hands2','a-medusa','a-sfstamp','a-rainbow','a-dragon','a-juicexxx2','a-capchars','a-catrina2','a-bleed','a-tupac2','a-wooden2','a-leaves2','a-cameron2'],sideLast={},sideRow={};
const sideArt=(c,r)=>{const row=new Set(Object.keys(ORIG).filter(q=>q.split(',')[1]==r).map(q=>ORIG[q])),key=c===0?'L':'R';if(c===COLS-1&&sideRow[r])row.add(sideRow[r]);let k=(r*3+(c===0?0:7))%SIDE.length,g=0;while((row.has(SIDE[k])||SIDE[k]===sideLast[key])&&g++<SIDE.length)k=(k+1)%SIDE.length;sideRow[r]=SIDE[k];sideLast[key]=SIDE[k];return SIDE[k]};
const tiles=[],mainTile=[];
/* phone: keep each case-study tile fully inside the screen; mx is its centre */
const HW=innerWidth/(2*Math.max(innerWidth/GW,innerHeight/GH)*1.06),mx=cells.map(([c,r],j)=>{const x=ctr(c,r)[0];if(!P)return x;const d=x-GW/2;return GW/2+Math.sign(d)*Math.min(Math.abs(d),HW-WM[j]/2-G/4)});
let cvPrep=false;function prepCv(){if(cvPrep)return;cvPrep=true;let k=0;(function nx(){if(k>=tiles.length)return;const el=tiles[k++],im=new Image();im.decoding='async';im.src=el.querySelector('img').getAttribute('src');el._im=im;const go2=()=>setTimeout(nx,8);if(im.decode)im.decode().then(go2,go2);else im.onload=im.onerror=go2})()}
setTimeout(prepCv,700);
for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
 const mk=cells.findIndex(a=>a[0]===c&&a[1]===r);let el;
 if(mk>=0&&M[mk]){const m=M[mk];el=document.createElement('div');el.className='t main';
  el.innerHTML='<img src="'+(m.img?esc(m.img):'assets/home-tiles/ml.webp')+'" alt="'+esc(NM[mk]||m.alt)+'" decoding="async">';
  mainTile[mk]=el}
 else{const f=(c>=1&&c<=7)?ORIG[(c-1)+','+r]:sideArt(c,r);el=document.createElement('div');el.className='t';el.innerHTML='<img src="assets/home-tiles/'+f+'.webp" alt="" loading="lazy" decoding="async">';el.dataset.fill='1'}
 const p=ctr(c,r),bi=cells.findIndex((a,j)=>a[1]===r&&M[j]);if(mk>=0&&M[mk])p[0]=mx[mk];else if(bi>=0)p[0]+=mx[bi]-ctr(cells[bi][0],r)[0]+(c<cells[bi][0]?-1:1)*(WM[bi]-TW)/2;el._p=p;const w=mk>=0&&M[mk]?WM[mk]:TW,h=mk>=0&&M[mk]?HM:TH;el._w=w;el._h=h;el.style.left=(p[0]-w/2)+'px';el.style.top=(p[1]-h/2)+'px';if(mk>=0&&M[mk]){el.style.width=w+'px';el.style.height=h+'px'}fld.appendChild(el);tiles.push(el)}
for(let k=0;k<N+1;k++){const d=document.createElement('button');d.type='button';d.setAttribute('aria-label',k===0?'Intro':k===5?'More projects':'Project '+k);d.addEventListener('click',()=>go(k));dots.appendChild(d)}
  let i=(performance.getEntriesByType('navigation')[0]||{}).type==='reload'?0:Math.min(N,Math.max(0,+(sessionStorage.getItem('wfi')||0))),cur={tx:0,ty:0,s:1},busy=false,lockUntil=0;
const T=c=>'translate('+c.tx+'px,'+c.ty+'px) scale('+c.s+')';
const BB=(()=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;cells.forEach(([c,r])=>{const l=c*PX+(r%2?OX:0),t=r*PY;x0=Math.min(x0,l);x1=Math.max(x1,l+MW);y0=Math.min(y0,t);y1=Math.max(y1,t+MH)});return{w:x1-x0,h:y1-y0}})();
function so(){const vw=innerWidth,vh=innerHeight,cov=Math.max(vw/GW,vh/GH)*1.06;if(vw<700)return cov;const base=Math.max(vw/GW,vh/GH)*1.02,fit=Math.min((vh-110)/BB.h,vw*.94/BB.w);return Math.max(Math.min(base*1.04,fit),base)}
function cam(k,sc){const vw=innerWidth,vh=innerHeight,mob=vw<700;
 if(k===0||k===N){const s=so(),c=[GW/2,GH/2];return{s,tx:vw/2-c[0]*s,ty:vh/2-c[1]*s,ay:0,fh:0}}
 const c=mainTile[k-1]._p,W=WM[k-1],H=HM,Fw=P?Math.max(150,Math.min(vw-80,(vh-76-222-64)*W/H)):mob?Math.min(vw*.92,vh*.32*W/H):Math.min(vw*.84,vh*.6*W/H,(vh-264)/.696),s=(sc||1)*Fw/W,fh0=Fw*H/W,ay=(P?Math.max(70,(vh-(fh0+218))/2):(mob?76:74))+(P?0:0)+fh0/2;
 return{s,tx:vw/2-c[0]*s,ty:ay-c[1]*s,ay,fh:fh0}}
function fill(k){const c=cam(k);cap.className=k===0?'intro':k===N?'more':'';
 if(k===0)cap.innerHTML='<h1><span class="ln" style="--l:0"><span>Tamanna is an artist</span></span><span class="ln" style="--l:1"><span>first product designer</span></span><span class="ln" style="--l:2"><span>who turns <span class="bar">barriers</span></span></span><span class="ln" style="--l:3"><span>into <span class="hl">better beginnings.</span></span></span></h1>';
 else if(k===N)cap.innerHTML='<h2 class="mbig"><b>Open to <span>Summer 2027</span></b><b>product design internships</b></h2><div class="mrow"><a class="say" href="mailto:tamanna.shirol@gmail.com">Say hello →</a><a class="more2" href="#explorations">Other explorations →</a></div>';
 else{const m=M[k-1];cap.innerHTML='<div class="n">0'+k+'</div><h2>'+esc(NM[k-1]||'')+'</h2><p'+((LN[k-1]||'').length>120?' class="long"':'')+'>'+esc(LN[k-1]||'')+'</p>'+(m.href?'<a class="go" href="'+esc(m.href)+'">View case study →</a>':'<span class="go" aria-disabled="true">Case study coming soon</span>');cap.style.setProperty('--ct',(c.ay+c.fh/2+4)+'px');cap.style.setProperty('--hw',Math.round(c.s*WM[k-1])+'px')}}
function upd(){[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));nxt.style.visibility=i===N?'hidden':'visible';try{sessionStorage.setItem('wfi',i)}catch(e){}}
/* coming back from a case study: land on that project's slide, not the headline */
window.__wfTo=function(h){const k=M.findIndex(m=>m.href===h);if(k<0||busy)return;i=k+1;layout()};
addEventListener('hashchange',function(e){try{const o=new URL(e.oldURL).hash;if(!location.hash&&o)setTimeout(function(){window.__wfTo(o)},0)}catch(x){}});
function mark(k){fld.classList.toggle('foc',k>0&&k<N);wash.classList.toggle('on',k>0&&k<N);tiles.forEach(t=>t.classList.remove('on','near','hi'));if(k>0&&k<N&&mainTile[k-1])mainTile[k-1].classList.add('on')}
const sstep=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},BASE=tiles.map(t=>t.classList.contains('main')?.3:.09);
let idleOn=false,idleRaf=0,idlePos=null,idleT0=0;
function idleStep(now){if(!idleOn)return;if(!(b.classList.contains('wf')&&!b.classList.contains('gal'))){idleStop(true);return}
 const sov=so(),hw=innerWidth/(2*sov),hh=innerHeight/(2*sov),t=now*.001,ramp=sstep((now-idleT0)/900);
 const px=GW/2+Math.sin(t*.42)*hw*.8+Math.sin(t*.17+1)*hw*.15,py=GH/2+Math.cos(t*.5)*hh*.8+Math.sin(t*.23+2)*hh*.12;idlePos=[px,py];
 tiles.forEach((el,k)=>{const dx=(el._p[0]-px)/PX,dy=(el._p[1]-py)/PY,d=Math.sqrt(dx*dx+dy*dy*.9),dx2=(el._p[0]-(2*GW/2-px))/PX,dy2=(el._p[1]-(2*GH/2-py))/PY,d2=Math.sqrt(dx2*dx2+dy2*dy2*.9),st=Math.max(1-sstep((d-1.15)/.8),1-sstep((d2-1.15)/.8))*ramp,b0=BASE[k];
  el.style.opacity=(b0+(.62-b0)*st).toFixed(3)});
 idleRaf=requestAnimationFrame(idleStep)}
function idleStart(){if(rm||idleOn)return;idleOn=true;idleT0=performance.now();fld.classList.add('rove');idleRaf=requestAnimationFrame(idleStep)}
function idleStop(clear){const was=idleOn;idleOn=false;cancelAnimationFrame(idleRaf);if(clear){tiles.forEach(el=>{el.style.opacity='';el.style.filter=''});if(!busy)fld.classList.remove('rove')}return was}
function layout(){const c=cam(i);cur=c;fld.style.transform=T(c);mark(i);mkOv(i);fill(i);cap.classList.remove('out','up');cap.classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>{const on=()=>cap.classList.add('in');if(b.classList.contains('pre')){const iv=setInterval(()=>{if(!b.classList.contains('pre')){clearInterval(iv);setTimeout(on,200)}},30)}else on()}));upd();if(i===0&&!busy)idleStart();else idleStop(true)}
/* Safari renders the scaled tile layer soft. Once a card has settled, lay a normal-size copy of its image on top so it is drawn at full resolution. */
let ov=null;const ovHost=document.getElementById('wf');
function rmOv(){if(ov){ov.remove();ov=null}}
function mkOv(k){rmOv();if(!(k>0&&k<N)||!ovHost)return;const tl=mainTile[k-1],im=tl&&tl.querySelector('img');if(!im||!im.complete||!im.naturalWidth)return;
 const r=tl.getBoundingClientRect(),w=tl.offsetWidth;if(!w||!r.width)return;const s=r.width/w,cs=getComputedStyle(tl),ci=getComputedStyle(im),el=new Image();
 el.decoding='async';el.alt='';el.setAttribute('aria-hidden','true');el.src=im.currentSrc||im.src;
 el.style.cssText='position:absolute;pointer-events:none;z-index:2;object-fit:cover;opacity:0;transition:opacity .18s ease;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;border-radius:'+(parseFloat(cs.borderTopLeftRadius)*s)+'px;object-position:'+ci.objectPosition;
 ovHost.appendChild(el);ov=el;const show=()=>{if(ov===el)el.style.opacity='1'};if(el.decode)el.decode().then(show,show);else el.onload=show}
function go(n){n=Math.max(0,Math.min(N,n));if(n===i||busy||!(b.classList.contains('wf')&&!b.classList.contains('gal')))return;
 if(rm){i=n;layout();return}
 rmOv();
 const vw=innerWidth,vh=innerHeight,from=cur,to=cam(n),isC=n>0&&n<N;
  if(isC&&i>0&&i<N){busy=true;cap.classList.remove('in');cap.classList.add('out');const tt=mainTile[n-1];tt&&tt.classList.add('on');
  const an=fld.animate([{transform:T(from)},{transform:T(to)}],{duration:850,easing:'cubic-bezier(.65,0,.2,1)'});
  setTimeout(()=>{i=n;fill(n);cap.classList.add('out');upd()},330);
  setTimeout(()=>{tiles.forEach(t=>{if(t!==tt)t.classList.remove('on')});cap.classList.remove('out');requestAnimationFrame(()=>requestAnimationFrame(()=>cap.classList.add('in')))},520);
  an.onfinish=()=>{cur=to;fld.style.transform=T(to);busy=false;lockUntil=performance.now()+120;mkOv(n)};return}
 const wasIdle=idleOn,lastIdle=idlePos;idleStop(false);const fromIntro=false;
 busy=true;fld.dataset.wasfoc=fld.classList.contains('foc')?'1':'0';if(fromIntro){cap.classList.add('up')}else{cap.classList.remove('in');cap.classList.add('out')}fld.classList.remove('foc');wash.classList.remove('on');tiles.forEach(t=>t.classList.remove('on','near','hi'));
 const done=()=>{cur=to;fld.style.transform=T(to);busy=false;lockUntil=performance.now()+260;if(n===0)idleStart();mkOv(n)};
 const showCap=()=>{cap.classList.remove('out');requestAnimationFrame(()=>requestAnimationFrame(()=>cap.classList.add('in')))};
 if(!isC){const w0=[(vw/2-from.tx)/from.s,(vh/2-from.ty)/from.s],w1=[(vw/2-to.tx)/to.s,(vh/2-to.ty)/to.s],sm=so()*1.12,wm=[(w0[0]+w1[0])/2,(w0[1]+w1[1])/2],mid={s:sm,tx:vw/2-wm[0]*sm,ty:vh/2-wm[1]*sm};
  const a=fld.animate([{transform:T(from)},{transform:T(mid),offset:.5},{transform:T(to)}],{duration:1500,easing:'cubic-bezier(.5,0,.25,1)'});
  setTimeout(()=>{i=n;fill(n);upd()},720);setTimeout(()=>mark(n),1000);setTimeout(showCap,1150);a.onfinish=done;return}
 const c=mainTile[n-1]._p,D=3000,t0=performance.now(),sov=so(),cov=[GW/2,GH/2],s0=from.s,s1=to.s,c0=[(vw/2-from.tx)/s0,(vh/2-from.ty)/s0];
 const hw=vw/(2*sov),hh=vh/(2*sov),sg=n%2?1:-1,snap=pt=>{let best=tiles[0],bd=1e18;tiles.forEach(t=>{const d=(t._p[0]-pt[0])**2+(t._p[1]-pt[1])**2;if(d<bd){bd=d;best=t}});return best._p};
 const A=wasIdle&&lastIdle?lastIdle.slice():snap([cov[0]-sg*hw*.55,cov[1]+hh*.5]),Bp=snap([cov[0]+sg*hw*.45,cov[1]-hh*.45]);
 /* first project: backwards zig-zag (BR, BL, TR, project); last project: the same flipped (TL, TR, BL, project) */
 const zz=n===1||n===4,zf=.74,fs=n===4?-1:1,path=zz?[snap([cov[0]+fs*hw*zf,cov[1]+fs*hh*zf]),snap([cov[0]-fs*hw*zf,cov[1]+fs*hh*zf]),snap([cov[0]+fs*hw*zf,cov[1]-fs*hh*zf]),c]:[A,Bp,c];
 const CK=.9,CTH=Math.PI*1.7,cdx=c[0]-cov[0],cdy=(c[1]-cov[1])/CK,CR=Math.hypot(cdx,cdy),CPH=Math.atan2(cdy,cdx);const len=[];let tot=0;for(let q=1;q<path.length;q++){const l=Math.hypot(path[q][0]-path[q-1][0],path[q][1]-path[q-1][1]);len.push(l);tot+=l}
 const E=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cl=x=>Math.max(0,Math.min(1,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
 const base=tiles.map(t=>t.classList.contains('main')?.3:.09),b1=tiles.map(t=>t.classList.contains('main')?.46:.035),pk=tiles.map(t=>t.classList.contains('main')?.98:.7),fromFoc=fld.dataset.wasfoc==='1';
 fld.classList.add('rove');let focOn=false,lt=0,DT=16;const sst=tiles.map(()=>null);
 const smo=(k,v)=>{if(sst[k]==null){const o=parseFloat(tiles[k].style.opacity),b0=base[k];sst[k]=isNaN(o)?0:Math.max(0,Math.min(1,(o-b0)/(.95-b0)))}const dt=DT,r=v>sst[k]?1-Math.exp(-dt/70):1-Math.exp(-dt/260);sst[k]+=(v-sst[k])*r;return sst[k]};
 prepCv();const cvOK=tiles.every(el=>el._im&&el._im.complete&&el._im.naturalWidth>0);const cvs=document.createElement('canvas'),dpr=Math.min(2,window.devicePixelRatio||1),ops=new Float32Array(tiles.length);cvs.width=Math.round(vw*dpr);cvs.height=Math.round(vh*dpr);cvs.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;pointer-events:none';if(cvOK)fld.parentNode.insertBefore(cvs,fld.nextSibling);const cx=cvs.getContext('2d');let hid=false;
 const rr=(x,y,w,h,r)=>{cx.beginPath();cx.moveTo(x+r,y);cx.lineTo(x+w-r,y);cx.arcTo(x+w,y,x+w,y+r,r);cx.lineTo(x+w,y+h-r);cx.arcTo(x+w,y+h,x+w-r,y+h,r);cx.lineTo(x+r,y+h);cx.arcTo(x,y+h,x,y+h-r,r);cx.lineTo(x,y+r);cx.arcTo(x,y,x+r,y,r);cx.closePath()};
 const paint=(sc,tx,ty)=>{cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cvs.width,cvs.height);cx.setTransform(dpr*sc,0,0,dpr*sc,dpr*tx,dpr*ty);
  for(let k=0;k<tiles.length;k++){const o=ops[k];if(o<.004)continue;const el=tiles[k],mn=el.classList.contains('main'),w=el._w,h=el._h,x=el._p[0]-w/2,y=el._p[1]-h/2,sx=x*sc+tx,sy=y*sc+ty;if(sx>vw||sy>vh||sx+w*sc<0||sy+h*sc<0)continue;
   cx.globalAlpha=Math.min(1,o);cx.save();rr(x,y,w,h,mn?26:20);cx.clip();const im=el._im;
   if(!(im&&im.complete&&im.naturalWidth)){cx.fillStyle='#f6f0e0';cx.fillRect(x,y,w,h)}else{const q=Math.max(w/im.naturalWidth,h/im.naturalHeight),dw=im.naturalWidth*q,dh=im.naturalHeight*q;cx.drawImage(im,x+(w-dw)*.5,y+(h-dh)*(mn&&/cover-ybg/.test(im.src)?.2:.3),dw,dh)}
   cx.restore()}cx.globalAlpha=1};
 const step=now=>{const t=Math.min(1,(now-t0)/D);DT=Math.min(64,Math.max(8,now-(lt||now-16)));lt=now;
  /* camera: zoom out to the overview, hold, then zoom into the target */
  let sc,cx,cy,ay;
  if(t<.55){const q=E(cl(t/.2));sc=Math.exp(Math.log(s0)+(Math.log(sov)-Math.log(s0))*q);cx=c0[0]+(cov[0]-c0[0])*q;cy=c0[1]+(cov[1]-c0[1])*q;ay=vh/2}
  else{const q=E(cl((t-.55)/.45));sc=Math.exp(Math.log(sov)+(Math.log(s1)-Math.log(sov))*q);cx=cov[0]+(c[0]-cov[0])*q;cy=cov[1]+(c[1]-cov[1])*q;ay=vh/2+(to.ay-vh/2)*q}
  fld.style.transform=T({tx:vw/2-cx*sc,ty:ay-cy*sc,s:sc});const CAM=[sc,vw/2-cx*sc,ay-cy*sc];
  /* spotlight travels across the static field and lands on the target */
  let u=(zz?0:E(cl(t/.66)))*tot,px=c[0],py=c[1];
  if(zz){const e=sm(cl(t/.58)),th=CPH-fs*CTH*(1-e),rr2=CR*(1+.35*(1-e));px=cov[0]+rr2*Math.cos(th);py=cov[1]+CK*rr2*Math.sin(th)}
  else for(let q=0;q<len.length;q++){if(u<=len[q]||q===len.length-1){const f=Math.min(1,u/(len[q]||1));px=path[q][0]+(path[q+1][0]-path[q][0])*f;py=path[q][1]+(path[q+1][1]-path[q][1])*f;break}u-=len[q]}
  const ramp=Math.max(wasIdle?1:0,sm((t-.1)/.12)),ron=fromFoc?sm(t/.2):1,fade=1-sm((t-.6)/.2),tt=mainTile[n-1];
  tiles.forEach((el,k)=>{const dx=(el._p[0]-px)/PX,dy=(el._p[1]-py)/PY,d=Math.sqrt(dx*dx+dy*dy*.9),dx2=(el._p[0]-(GW-px))/PX,dy2=(el._p[1]-(GH-py))/PY,d2=Math.sqrt(dx2*dx2+dy2*dy2*.9),st0=zz?Math.max((1-sm((d-.45)/1.7))*sm(t/.1),wasIdle?.62*(1-sm((d2-1.15)/.8))*(1-sm(t/.1)):0):Math.max(1-sm((d-1.15)/.8),wasIdle?(1-sm((d2-1.15)/.8))*(1-sm(t/.3)):0)*ramp,st=st0,b0=(base[k]+(b1[k]-base[k])*sm(t/.25))*ron;
   let o=b0+(pk[k]-b0)*st;if(el===tt)o=o+(1-o)*(1-fade);else o*=fade;
   if(cvOK)ops[k]=o;else el.style.opacity=o.toFixed(3)});
  if(cvOK){if(!hid){hid=true;fld.style.visibility='hidden'}paint(CAM[0],CAM[1],CAM[2])}
  if(fromIntro){if(t>=.46&&!cap.classList.contains('out'))cap.classList.add('out');if(t>=.56&&!focOn){focOn=true;i=n;fill(n);cap.classList.remove('up','in');cap.classList.add('out');upd()}}else if(t>=.5&&!focOn){focOn=true;i=n;fill(n);cap.classList.add('out');upd()}
  if(t>=.8&&!fld.classList.contains('foc')){fld.classList.add('foc');tt&&tt.classList.add('on')}
  if(t>=.88&&!wash.classList.contains('on'))wash.classList.add('on');
  if(t>=.9&&cap.classList.contains('out'))showCap();
  if(t<1)requestAnimationFrame(step);else{tiles.forEach(el=>{el.style.opacity='';el.style.filter=''});fld.style.visibility='';if(cvOK)cvs.remove();fld.classList.remove('rove');done()}};
 requestAnimationFrame(step)}
let acc=0,lw=0,hold=false,la=0,low=0,up=0;
addEventListener('wheel',e=>{if(!(b.classList.contains('wf')&&!b.classList.contains('gal')))return;e.preventDefault();const n=performance.now(),d=e.deltaY,ad=Math.abs(d),gap=e.timeStamp-lw;lw=e.timeStamp;
 /* a new swipe is a short break, a change of direction, or the scroll clearly speeding up again */
 const flip=d*la<0&&ad>=4;if(d)la=d;low=Math.min(low,ad);up=ad>=10&&ad>low*1.6?up+1:0;
 if(gap>200){hold=false;acc=0}
 if(busy||n<lockUntil){hold=true;acc=0;low=ad;up=0;return}
 if(hold&&(flip||(gap>80&&ad>=8)||up>=2)){hold=false;acc=0}
 if(hold)return;acc+=d;if(Math.abs(acc)>30){go(i+(acc>0?1:-1));acc=0;hold=true;up=0;low=ad}},{passive:false});
let ty0=null;const wf=document.getElementById('wf');
wf.addEventListener('touchstart',e=>{ty0=e.touches[0].clientY},{passive:true});
wf.addEventListener('touchend',e=>{if(ty0===null)return;const dy=ty0-e.changedTouches[0].clientY;ty0=null;if(Math.abs(dy)>40)go(i+(dy>0?1:-1))},{passive:true});
addEventListener('keydown',e=>{if(!(b.classList.contains('wf')&&!b.classList.contains('gal')))return;if(['ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();go(i+1)}else if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(i-1)}});
nxt.addEventListener('click',()=>go(i+1));
fld.addEventListener('click',e=>{const t=e.target.closest('.t');if(!t||busy)return;const k=mainTile.indexOf(t);
 if(k>=0){if(i===k+1&&M[k].href)location.hash=M[k].href;else go(k+1)}});
addEventListener('resize',()=>{if((innerWidth<=560)!==P){location.reload();return}if((b.classList.contains('wf')&&!b.classList.contains('gal'))&&!busy)layout()});
let lk=b.className.replace(/\b(pre|lgh)\b/g,'').replace(/\s+/g,' ').trim();new MutationObserver(()=>{const k=b.className.replace(/\b(pre|lgh)\b/g,'').replace(/\s+/g,' ').trim();if(k===lk)return;lk=k;if((b.classList.contains('wf')&&!b.classList.contains('gal'))&&!busy)layout()}).observe(b,{attributes:true,attributeFilter:['class']});
document.getElementById('nwork').addEventListener('click',()=>{setTimeout(()=>{if((b.classList.contains('wf')&&!b.classList.contains('gal')))go(1)},40)});
document.getElementById('logo').addEventListener('click',()=>{setTimeout(()=>{if((b.classList.contains('wf')&&!b.classList.contains('gal')))go(0)},40)});
if((b.classList.contains('wf')&&!b.classList.contains('gal')))layout();
})();
