(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('y').textContent=new Date().getFullYear();

// nav
const nav=document.getElementById('nav');
const onScroll=()=>nav.classList.toggle('scrolled',scrollY>30);
addEventListener('scroll',onScroll,{passive:true});onScroll();

// headline words
const h1=document.querySelector('h1.split');
h1.querySelectorAll('.w').forEach((w,i)=>w.style.transitionDelay=(.15+i*.12)+'s');
requestAnimationFrame(()=>h1.classList.add('on'));

// reveals
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=((i%4)*.08+(el.closest('.hero')?.9:0))+'s';io.observe(el)});
io.observe(document.getElementById('timeline'));

// card spotlight
document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{
  const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px');
}));

// terminal
const lines=[
 ['$ aegarion scan --target app.client.io',''],
 ['[recon] 214 endpoints mapped',''],
 ['[assess] auth bypass on /api/v2/export','w'],
 ['[assess] secrets exposed in build logs','w'],
 ['[harden] patches verified, retesting…',''],
 ['[ok] 0 critical findings remaining ✓','ok']];
const pre=document.getElementById('termText');let started=false;
const type=async()=>{
  for(const [t,c] of lines){
    const s=document.createElement('span');if(c)s.className=c;pre.appendChild(s);
    for(const ch of t){s.textContent+=ch;await new Promise(r=>setTimeout(r,reduce?0:18))}
    pre.appendChild(document.createTextNode('\n'));await new Promise(r=>setTimeout(r,reduce?0:380));
  }
  const k=document.createElement('span');k.className='caret';pre.appendChild(k);
};
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting&&!started){started=true;type();o.disconnect()}},{threshold:.4}).observe(document.getElementById('term'));

// network canvas
const cv=document.getElementById('net'),ctx=cv.getContext('2d');
let W,H,pts=[],mouse={x:-9999,y:-9999};const dpr=Math.min(devicePixelRatio||1,2);
const size=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.round(Math.min(110,W*H/14000));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,hot:Math.random()<.07}))};
const draw=()=>{
  ctx.clearRect(0,0,W,H);
  for(const p of pts){
    const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);
    if(d<200){p.x+=dx/d*.6;p.y+=dy/d*.6}
    p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
  }
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<140){const hot=a.hot||b.hot;ctx.strokeStyle=hot?`rgba(255,91,46,${.35*(1-d/140)})`:`rgba(160,168,178,${.14*(1-d/140)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  }
  for(const p of pts){ctx.fillStyle=p.hot?'#FF5B2E':'rgba(200,206,214,.55)';ctx.beginPath();ctx.arc(p.x,p.y,p.hot?2.2:1.3,0,7);ctx.fill()}
  if(!reduce)requestAnimationFrame(draw);
};
addEventListener('resize',size);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
cv.parentElement.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-9999});
size();draw();
})();
