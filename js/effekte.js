/* Reiter, Gerichte-Vorschlag, Kacheln, Tusche-Aufdeckung und Versionswechsel. Ideen aus der 21st.dev-Sammlung (navbar, ink-reveal, 3d-card), hier schlank nachgebaut. */
{
const $=i=>document.getElementById(i),root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches,maus=matchMedia('(hover:hover)').matches;

/* ---------- Reiter: Linie mit Raute gleitet zum Ziel ---------- */
const nav=document.querySelector('#kopf nav'),links=[...nav.querySelectorAll('a')],zeiger=document.createElement('i'),raute=document.createElement('i');zeiger.className='zeiger';raute.className='raute';nav.append(zeiger,raute);nav.classList.add('mit-zeiger');
let ueber=null;function zeige(){const a=ueber||links.find(l=>l.hasAttribute('aria-current'));zeiger.style.opacity=raute.style.opacity=a?1:0;if(!a)return;const b=Math.min(a.offsetWidth,a.offsetWidth>110?84:a.offsetWidth),x=a.offsetLeft+(a.offsetWidth-b)/2;zeiger.style.transform=`translateX(${x}px) scaleX(${b/100})`;raute.style.transform=`translateX(${x+b/2}px) rotate(45deg)`}
links.forEach(l=>{l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){ueber=l;zeige()}});l.addEventListener('focus',()=>{ueber=l;zeige()});l.addEventListener('blur',()=>{ueber=null;zeige()})});nav.addEventListener('pointerleave',()=>{ueber=null;zeige()});
new MutationObserver(zeige).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current']});addEventListener('resize',zeige);document.fonts.ready.then(zeige);

/* Kategorien direkt aus dem Reiter "Karte" öffnen */
const klappe=document.createElement('div');klappe.className='klappe';klappe.innerHTML=KARTE.map(k=>`<button type="button" data-ziel="${k.id}">${k.name}</button>`).join('');links[0].after(klappe);
const auf=j=>nav.classList.toggle('offen',j);let zu;addEventListener('scroll',()=>auf(false),{passive:true});
[links[0],klappe].forEach(e=>{e.addEventListener('pointerenter',()=>{clearTimeout(zu);auf(true)});e.addEventListener('pointerleave',()=>zu=setTimeout(()=>auf(false),160))});
nav.addEventListener('focusin',e=>auf(e.target===links[0]&&e.target.matches(':focus-visible')||klappe.contains(e.target)));nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget))auf(false)});nav.addEventListener('keydown',e=>{if(e.key==='Escape'){auf(false);links[0].focus();auf(false)}});
klappe.onclick=e=>{const b=e.target.closest('button');if(!b)return;auf(false);b.blur();$('kats').querySelector(`[data-kat="${b.dataset.ziel}"]`).click();$('karte-liste').scrollIntoView()};

/* ---------- Gericht vorschlagen: Namen laufen durch, eines bleibt stehen ---------- */
const haupt=KARTE.filter(k=>k.beilage).flatMap(k=>k.liste);let dreht=false,letztes=null;
$('vorschlag').onclick=()=>{if(dreht)return;let g;do g=haupt[Math.floor(Math.random()*haupt.length)];while(g===letztes);letztes=g;dreht=true;const k=$('karte-liste');k.classList.add('wuerfelt');const kopf=k.querySelector('.katkopf');kopf.setAttribute('aria-live','off');
 const fertig=()=>{$('suche').value=g.nr;$('suche').dispatchEvent(new Event('input'));kopf.setAttribute('aria-live','polite');$('kattitel').textContent='Unser Vorschlag: '+g.name;$('katinfo').textContent='';k.classList.remove('wuerfelt');dreht=false;if(!still)document.dispatchEvent(new Event('karte'))};
 if(still){fertig();return}let i=0;const lauf=()=>{if(++i>14){fertig();return}$('kattitel').textContent=haupt[Math.floor(Math.random()*haupt.length)].name;setTimeout(lauf,45+i*i*.9)};lauf()};

if(!still){
 /* ---------- Kacheln neigen sich zur Maus ---------- */
 if(maus)document.querySelectorAll('.kachel').forEach(k=>{k.addEventListener('pointermove',e=>{const r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;k.style.setProperty('--ry',((x-.5)*7).toFixed(2)+'deg');k.style.setProperty('--rx',((.5-y)*7).toFixed(2)+'deg');k.style.setProperty('--lx',x*100+'%');k.style.setProperty('--ly',y*100+'%')});k.addEventListener('pointerleave',()=>['--rx','--ry'].forEach(v=>k.style.removeProperty(v)))});

 /* ---------- Fotos erscheinen wie mit dem Tuschepinsel aufgedeckt ---------- */
 const klecks=(c,x,y,r,s)=>{const g=c.createRadialGradient(x,y,r*.35,x,y,r);g.addColorStop(0,'#000');g.addColorStop(.7,'#000d');g.addColorStop(1,'#0000');c.fillStyle=g;c.beginPath();for(let i=0;i<=36;i++){const a=i/36*Math.PI*2,w=r*(.82+.12*Math.sin(a*3+s)+.07*Math.sin(a*5+s*2.1)+.04*Math.sin(a*7+s*.7));c.lineTo(x+Math.cos(a)*w,y+Math.sin(a)*w)}c.fill()};
 function decke(f){const cv=f.querySelector('.tusche'),b=cv.width,h=cv.height,c=cv.getContext('2d');c.globalCompositeOperation='destination-out';
  /* Pinselstrich in drei Zügen von oben nach unten */
  const st=[],N=30;for(let i=0;i<N;i++){const q=i/(N-1),z=q*3,n=Math.min(2,Math.floor(z)),l=z-n;st.push({x:b*(n%2?1-l:l),y:h*(.17+.33*n+.05*Math.sin(l*7)),t:i*38,s:i*1.9,r:Math.max(b,h)*(.24+.07*Math.sin(i*2.3))})}
  const t0=performance.now();const m=t=>{let da=false;for(const p of st){const q=(t-t0-p.t)/650;if(q<=0){da=true;continue}if(p.f)continue;if(q<1)da=true;else p.f=1;klecks(c,p.x,p.y,p.r*(1-Math.pow(1-Math.min(1,q),3)),p.s)}
   if(da)requestAnimationFrame(m);else cv.animate({opacity:[1,0]},{duration:350}).onfinish=()=>cv.remove()};requestAnimationFrame(m)}
 const sicht=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;sicht.unobserve(x.target);const i=x.target.querySelector('img'),los=()=>decke(x.target);i.complete?los():(i.addEventListener('load',los,{once:true}),i.addEventListener('error',los,{once:true}))}),{threshold:.25});
 document.querySelectorAll('.galerie figure,.buffetbild').forEach(f=>{const r=f.getBoundingClientRect();if(r.top<innerHeight)return;const cv=document.createElement('canvas');cv.className='tusche';cv.width=Math.ceil(r.width/2);cv.height=Math.ceil(r.height/2);const c=cv.getContext('2d');c.fillStyle=getComputedStyle(root).getPropertyValue(f.matches('.buffetbild')?'--grund':'--tief');c.fillRect(0,0,cv.width,cv.height);f.append(cv);sicht.observe(f)});
}

/* ---------- Schuppen leuchten unter dem Zeiger auf ---------- */
if(maus)document.querySelectorAll('.band').forEach(b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--gx',e.clientX-r.left+'px');b.style.setProperty('--gy',e.clientY-r.top+'px')}));
}
