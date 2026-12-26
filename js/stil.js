/* Gestaltung: Mondtor, Dampf, sanfte Bewegung. Ohne diese Datei bleibt die Seite voll bedienbar. */
{
const $=i=>document.getElementById(i),root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KURVE='cubic-bezier(.16,1,.3,1)';

/* ---------- Kopfzeile und aktiver Menüpunkt beim Scrollen ---------- */
const kopf=$('kopf'),links=[...document.querySelectorAll('#kopf nav a')];let y0=scrollY;
function rolle(){const y=Math.max(0,scrollY);kopf.classList.toggle('oben',y<40);if(y<120)kopf.classList.remove('weg');else if(Math.abs(y-y0)>8)kopf.classList.toggle('weg',y>y0);if(Math.abs(y-y0)>8||y<120)y0=y;
 let a='';for(const s of document.querySelectorAll('main>section'))if(s.getBoundingClientRect().top<innerHeight*.45)a=s.id;links.forEach(l=>l.hash==='#'+a?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'))}
addEventListener('scroll',rolle,{passive:true});rolle();
kopf.addEventListener('focusin',()=>kopf.classList.remove('weg'));

/* ---------- Schuppenmuster läuft über die Abschnittsgrenzen durch (Kachel 44px) ---------- */
const baender=[...document.querySelectorAll('.band')],naht=()=>{const o=baender[0].getBoundingClientRect().top;baender.map(b=>(b.getBoundingClientRect().top-o)%44).forEach((v,i)=>baender[i].style.setProperty('--naht',-v+'px'))};
const mass=new ResizeObserver(naht);baender.forEach(b=>mass.observe(b));

/* ---------- Foto-Kacheln ---------- */
const kacheln=[...document.querySelectorAll('.kachel')],auf=k=>kacheln.forEach(x=>x.classList.toggle('auf',x===k));
kacheln.forEach(k=>{k.addEventListener('click',()=>auf(k));k.addEventListener('focusin',()=>auf(k));if(matchMedia('(hover:hover)').matches)k.addEventListener('pointerenter',()=>auf(k))});

/* ---------- Buffet-Summe pulsiert bei Änderung ---------- */
const impuls=e=>{if(!still)e.animate({scale:[1,1.12,1]},{duration:450,easing:'ease'})};
new MutationObserver(()=>impuls($('bsumme'))).observe($('bsumme'),{childList:true});

if(!still){
 /* Mondtor: einmal je Besuch, blockiert nichts */
 let neu=true;try{neu=!sessionStorage.getItem('cm-tor');sessionStorage.setItem('cm-tor','1')}catch{}
 if(neu&&scrollY<5&&!location.hash){const t=document.createElement('div');t.id='tor';t.setAttribute('aria-hidden','true');t.innerHTML='<i></i>';document.body.append(t);root.classList.add('einlass');setTimeout(()=>{t.remove();root.classList.remove('einlass')},2600)}

 /* Karte: Zeilen kommen beim Wechsel der Kategorie nacheinander */
 document.addEventListener('karte',()=>[...$('liste').children].slice(0,16).forEach((l,i)=>l.animate({opacity:[0,1],transform:['translateY(14px)','none']},{duration:500,delay:i*28,easing:KURVE,fill:'backwards'})));

 /* Sanftes Einblenden */
 const sicht=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('da');sicht.unobserve(x.target)}}),{rootMargin:'0px 0px -8%'});
 document.querySelectorAll('.kopfzeile,.kacheln,.buffet>div:not(.buffetbild),.vorteile,.kontakt>div,.marke').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)return;e.classList.add('sanft');sicht.observe(e)});
 document.addEventListener('focusin',e=>e.target.closest('.sanft')?.classList.add('da'));

 /* Fotos wandern im Rahmen leicht mit */
 const bilder=[...document.querySelectorAll('.rahmen img')],zug=()=>bilder.forEach(b=>{const r=b.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;b.style.translate=`0 ${((r.top+r.height/2)/innerHeight-.5)*-5}%`});addEventListener('scroll',zug,{passive:true});zug();

 /* Dampf über dem Essen (WebGL, kleine Auflösung, nur wenn sichtbar) */
 const c=$('dampf'),gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});
 if(gl){const p=gl.createProgram(),teil=(a,q)=>{const s=gl.createShader(a);gl.shaderSource(s,q);gl.compileShader(s);gl.attachShader(p,s)};
  teil(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  teil(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 g;uniform float t;
  float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p.yx+19.19);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float w(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
  void main(){vec2 u=gl_FragCoord.xy/g,p=vec2(u.x*g.x/g.y,u.y);float q=w(vec2(p.x*2.2,p.y*1.1-t*.13));
  float f=w(vec2(p.x*3.+q*1.6,p.y*1.3-t*.2));float m=smoothstep(.2,.5,u.y)*smoothstep(1.,.6,u.y)*smoothstep(0.,.3,u.x)*smoothstep(1.,.7,u.x);
  float s=smoothstep(.46,.86,f)*m*.5;gl_FragColor=vec4(vec3(.96,.95,.93)*s,s);}`);
  gl.linkProgram(p);if(gl.getProgramParameter(p,gl.LINK_STATUS)){gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
   const G=gl.getUniformLocation(p,'g'),T=gl.getUniformLocation(p,'t');let vor=0;
   const mass=()=>{c.width=Math.max(2,Math.ceil(c.clientWidth*.4));c.height=Math.max(2,Math.ceil(c.clientHeight*.4));gl.viewport(0,0,c.width,c.height);gl.uniform2f(G,c.width,c.height)};mass();addEventListener('resize',mass);
   const takt=t=>{requestAnimationFrame(takt);if(t-vor>33&&scrollY<innerHeight){vor=t;gl.uniform1f(T,t/1000+9);gl.drawArrays(gl.TRIANGLES,0,3)}};requestAnimationFrame(takt)}}
}

}
