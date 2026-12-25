/* Funktion: Karte, Buffet-Rechner, Öffnungszeiten. Gestaltung und Bewegung stecken in stil.js. */
{
const $=i=>document.getElementById(i),eur=c=>(c/100).toFixed(2).replace('.',',')+'\u00a0€';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* ---------- Karte einlesen ---------- */
const alle={};
KARTE.forEach(k=>k.liste=k.g.trim().split('\n').map(z=>{const [nr,name,text,preis,kenn]=z.split('|');
 return alle[nr]={nr,name,text,c:Math.round(parseFloat(preis.replace(',','.'))*100),kenn:kenn?kenn.split(','):[]}}));

let kat=KARTE[0].id;
const zeile=g=>`<li class="gericht"><span class="nr">${g.nr}</span><div class="was"><b>${esc(g.name)}</b>${g.text?`<span>${esc(g.text)}</span>`:''}${g.kenn.length?`<details><summary aria-label="Allergene und Zusatzstoffe zu ${esc(g.name)}">${g.kenn.join(', ')}</summary><p>${g.kenn.map(x=>KENNUNG[x]).join(', ')}</p></details>`:''}</div><em>${eur(g.c)}</em></li>`;
$('kats').innerHTML=KARTE.map(k=>`<button type="button" data-kat="${k.id}">${k.name}</button>`).join('');
function zeigKarte(){const q=$('suche').value.trim().toLowerCase();let titel,info='',l;
 if(q){const w=q.split(/\s+/);l=Object.values(alle).filter(g=>w.every(x=>g.nr.toLowerCase()===x||(g.name+' '+g.text).toLowerCase().includes(x)));titel=l.length===1?'1 Gericht gefunden':l.length?l.length+' Gerichte gefunden':'Nichts gefunden';if(!l.length)info='Versuchen Sie es mit einer Zutat, zum Beispiel Ente, Tofu oder Ananas.'}
 else{const k=KARTE.find(k=>k.id===kat);titel=k.name;info=k.info||(k.beilage?'Mit Reis. Andere Beilagen gegen Aufpreis.':'');l=k.liste}
 $('kattitel').textContent=titel;$('katinfo').textContent=info;$('liste').innerHTML=l.map(zeile).join('');
 $('kats').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(!q&&b.dataset.kat===kat)))}
function waehle(id){kat=id;$('suche').value='';zeigKarte();const b=$('kats').querySelector(`[data-kat="${id}"]`),r=$('kats');r.scrollTo({left:b.offsetLeft-r.offsetLeft-(r.clientWidth-b.offsetWidth)/2,behavior:'smooth'});document.dispatchEvent(new Event('karte'))}
$('kats').onclick=e=>{const b=e.target.closest('button');if(b)waehle(b.dataset.kat)};
$('suche').oninput=zeigKarte;

/* ---------- Foto-Kacheln ---------- */
document.querySelectorAll('.kachel').forEach(k=>{const d=KARTE.find(x=>x.id===k.dataset.kat);k.querySelector('small').textContent=`${d.liste.length} Gerichte ab ${eur(Math.min(...d.liste.map(g=>g.c)))}`;
 k.querySelector('button').onclick=()=>{waehle(d.id);$('karte-liste').scrollIntoView()}});

/* ---------- Buffet ---------- */
const BUFFET={mittag:{e:1350,k:850,z:[['Dienstag bis Samstag','11:30 bis 14:30 Uhr']]},abend:{e:1890,k:1190,z:[['Montag bis Samstag','17:30 bis 22:00 Uhr'],['Sonn- und Feiertage','11:30 bis 22:00 Uhr']]}};
const gast={e:2,k:0};let art='abend';
function buffet(){const b=BUFFET[art];document.querySelectorAll('[data-art]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.art===art)));
 $('bpreis').textContent=eur(b.e);$('bkind').textContent=eur(b.k);$('bzeiten').innerHTML=b.z.map(z=>`<li><span>${z[0]}</span><span>${z[1]}</span></li>`).join('');
 $('n-e').textContent=gast.e;$('n-k').textContent=gast.k;$('bsumme').textContent=eur(gast.e*b.e+gast.k*b.k)}
document.querySelectorAll('[data-art]').forEach(x=>x.onclick=()=>{art=x.dataset.art;buffet()});
document.querySelectorAll('[data-gast]').forEach(x=>x.onclick=()=>{const k=x.dataset.gast;gast[k]=Math.max(k==='e'?1:0,Math.min(40,gast[k]+ +x.dataset.d));buffet()});

/* ---------- Öffnungszeiten ---------- */
const TAGE=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function status(){const j=new Date(),t=j.getDay(),m=j.getHours()*60+j.getMinutes(),[a,z]=ZEITEN[t],auf=m>=a&&m<z;
 const s=auf?`Jetzt geöffnet, bis ${hm(z)} Uhr`:m<a?`Öffnet heute um ${hm(a)} Uhr`:`Geschlossen, morgen ab ${hm(ZEITEN[(t+1)%7][0])} Uhr`;
 document.querySelectorAll('.status').forEach(e=>{e.textContent=s;e.classList.toggle('auf',auf)});
 $('zeiten').innerHTML=[1,2,3,4,5,6,0].map(i=>`<li${i===t?' class="heute"':''}><span>${TAGE[i]}</span><span>${hm(ZEITEN[i][0])} bis ${hm(ZEITEN[i][1])}</span></li>`).join('')}

/* ---------- Fenster ---------- */
const RECHT={Impressum:'Chinesische Mauer Restaurant\nInhaber: Xiao\nAltonaer Str. 9, Ecke Wilhelm-Sollmann-Str.\n50737 Köln-Longerich\n\nTelefon: 0221 945 897 40\n\nEntwurf. Vor der Veröffentlichung fehlen noch: vollständiger Name, E-Mail-Adresse und Umsatzsteuer-ID.',
 Datenschutz:'Ihr Browser merkt sich nur für die Dauer des Besuchs, dass die Eröffnungsanimation schon gezeigt wurde. Diese Seite lädt keine Schriften, Karten oder Bilder von fremden Servern und sendet keine Daten ab.\n\nEntwurf. Muss vor der Veröffentlichung geprüft und ergänzt werden.',
 'Allergene und Zusatzstoffe':Object.entries(KENNUNG).filter(([k])=>k!=='13').sort(([a],[b])=>isNaN(b)-isNaN(a)||(isNaN(a)?a.localeCompare(b):a-b)).map(([k,v])=>k+' = '+v).join('\n')+'\n\nAngaben von der bisherigen Speisekarte. Bei Allergien bitte im Restaurant nachfragen: 0221 945 897 40.'};
document.querySelectorAll('[data-recht]').forEach(b=>b.onclick=()=>{$('rtitel').textContent=b.dataset.recht;$('rtext').textContent=RECHT[b.dataset.recht];$('rdlg').showModal()});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-zu]'))d.close()}));

zeigKarte();buffet();status();setInterval(status,60000);
}
