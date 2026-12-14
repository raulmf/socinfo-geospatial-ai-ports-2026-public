// The source slide numbers are also permanent links into the viewer.
const $=id=>document.getElementById(id);
const titles=['IA en el sector marítimo-portuario','GeoIA, asistentes y agentes','Modelos preentrenados de GeoIA','Catálogo de modelos de ArcGIS','Entrenamiento y personalización de modelos','Captura de datos y modelos 3D','Detección de barcos con Sentinel-1','Volumen de graneles sólidos','Predicción con series temporales','Predicción de acumulación de sedimento','IA generativa para trabajar con SIG','Mantenimiento de activos','¿Qué es un agente de IA?','Conocimiento geoespacial y MCP','Creación de un agente en Copilot Studio','Consulta de coordenadas','Conexión a un servidor MCP','Geocodificación con ArcGIS Enterprise','Consulta de datos geográficos','Gracias'];
const demos={3:[['g8','Análisis de imágenes']],4:[[1,'Catálogo']],6:[[2,'Recorrido 3D']],10:[[4,'Batimetría'],[3,'Volumen de sedimento']],11:[['g51','Expresiones'],['g50','Consultas al mapa']],12:[[5,'Inspección de activos']],15:[[6,'Crear agente']],16:[[7,'Probar consulta']],17:[[8,'Configurar MCP']],18:[[9,'Obtener coordenadas']],19:[[10,'Consultar datos']]};
const groups=['Todas','GeoIA','Asistentes','Agentes','Vídeos'];
const group=n=>n<=2||n===20?'SOCINFO':n<=10?'GeoIA':n<=12?'Asistentes':'Agentes';
const pad=n=>String(n).padStart(2,'0');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let filter='Todas',n=0,lastY=0,x=0,y=0;
const film=$('film'),slide=$('slide'),viewer=$('viewer');
function library(){
 $('filters').replaceChildren();
 for(const g of groups){
  let b=document.createElement('button');b.textContent=g;b.setAttribute('aria-pressed',String(g===filter));
  b.onclick=()=>{filter=g;if(location.hash==='#videos'&&g!=='Vídeos')history.replaceState(null,'',location.pathname);library()};$('filters').append(b)
 }
 const q=normalize($('query').value.trim());let count=0,clips=0;
 $('cards').innerHTML=titles.map((title,i)=>{
  const k=i+1,m=demos[k]||[];
  if(filter!=='Todas'&&(filter==='Vídeos'?!m.length:group(k)!==filter))return '';
  if(!normalize([k,title,group(k),...m.map(v=>v[1])].join(' ')).includes(q))return '';
  count++;clips+=m.length;
  return '<a href="#'+k+'"><img src="slides/t'+k+'.jpg" alt="">'+(m.length?'<b>▶ '+m.length+(m.length===1?' vídeo':' vídeos')+'</b>':'')+'<span>'+pad(k)+'</span>'+title+'</a>'
 }).join('');
 $('results').textContent=count?count+(count===1?' diapositiva':' diapositivas')+' · '+clips+(clips===1?' demostración':' demostraciones'):'Sin resultados. Prueba otro término o filtro.';
}
$('query').oninput=library;
function go(k){if(k>=1&&k<=20)location.hash=k}
function stop(){film.pause();film.removeAttribute('src');film.load();film.hidden=true;slide.hidden=false}
function action(text,fn){let b=document.createElement('button');b.textContent=text;b.onclick=fn;$('actions').append(b)}
function play(id,label){
 slide.hidden=true;film.hidden=false;film.src='media/'+id+'.mp4';film.setAttribute('aria-label',label);film.loop=String(id).startsWith('g');
 film.play().catch(()=>{});$('actions').replaceChildren();action('Ver diapositiva',render)
}
function render(){
 stop();let old=n;n=Number(location.hash.slice(1));if(!Number.isInteger(n)||n<1||n>20)n=0;
 if(n&&!old)lastY=window.scrollY;
 viewer.hidden=!n;$('home').hidden=!!n;
 if(!n){
  if(location.hash==='#videos'){filter='Vídeos';$('query').value='';library();$('catalog').scrollIntoView()}
  else if(old)window.scrollTo(0,lastY);
  return
 }
 window.scrollTo(0,0);slide.src='slides/p-'+pad(n)+'.jpg';slide.alt=titles[n-1];$('topic').textContent=slide.alt;
 $('chapter').textContent=group(n);$('count').textContent=pad(n)+' / 20';$('seek').value=n;
 $('prev').disabled=n===1;$('next').disabled=n===20;
 $('actions').replaceChildren();
 for(const [id,label] of demos[n]||[])action('▶ '+label,()=>play(id,label));
 if(n===20)action('Volver a la portada',()=>{lastY=0;location.hash=''})
}
$('back').onclick=e=>{e.preventDefault();location.hash='';requestAnimationFrame(()=>$('catalog').scrollIntoView())};
$('prev').onclick=()=>go(n-1);$('next').onclick=()=>go(n+1);$('seek').oninput=e=>go(+e.target.value);
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
document.addEventListener('keydown',e=>{
 if(!n||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape')return film.hidden?$('back').click():render();
 if(e.key.toLowerCase()==='i')return $('back').click();
 if(e.key.toLowerCase()==='f')return $('full').click();
 if(e.target===film||e.target===$('seek'))return;
 if(['ArrowRight','PageDown'].includes(e.key))go(n+1);
 if(['ArrowLeft','PageUp'].includes(e.key))go(n-1);
 if(e.key==='Home')go(1);if(e.key==='End')go(20)
});
slide.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
slide.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))go(n-Math.sign(dx))};
window.onhashchange=render;library();render();
