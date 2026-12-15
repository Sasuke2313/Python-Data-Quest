const MUNDOS=[
{nombre:'🥚 Mundo 1 · El Nido',secciones:[{nombre:'Python base',desde:0,hasta:4}]},
{nombre:'🐼 Mundo 2 · pandas',secciones:[
{nombre:'🦝 Mapache',desde:5,hasta:9},
{nombre:'🦊 Panda rojo',desde:10,hasta:16},
{nombre:'🐼 Panda gigante',desde:17,hasta:24}]},
{nombre:'🐀 Mundo 3 · La Madriguera',bloqueado:'numpy · próximamente',secciones:[{nombre:'',desde:25,hasta:34}]},
{nombre:'🌳 Mundo 4 · El Banyán',bloqueado:'matplotlib · próximamente',secciones:[{nombre:'',desde:35,hasta:44}]},
{nombre:'🌊 Mundo 5 · El Mekong',bloqueado:'SQL desde Python · próximamente',secciones:[{nombre:'',desde:45,hasta:49}]}
];
const HISTORIAS={
0:{icono:'🥚',titulo:'El Nido',texto:'Acabas de salir del huevo. Eres una pitón bola de 1.2 metros y el mundo está lleno de datos que nadie ha ordenado. Las pitones no persiguen: esperan, eligen y tragan entero. Tú vas a hacer lo mismo con el código. Come cada pedazo en orden, ejecútalo, y luego tiéalo de memoria, porque lo que no tragas no es tuyo.'},
5:{icono:'🐼',titulo:'pandas',texto:'Saliste de El Nido. Aquí viven los pandas, y con ellos las tablas: ventas, precios, países, todo revuelto en archivos que las empresas guardan sin limpiar. Un economista sin pandas cuenta a mano. Tú vas a aprender a leer esas tablas, filtrarlas y resumirlas, empezando como mapache, que ni panda es, hasta volverte panda gigante.'},
25:{icono:'🐀',titulo:'La Madriguera',texto:'Bajo tierra viven las ratas, cientos, iguales, en fila. Contarlas una por una es de humanos. Con numpy te las comes todas de una sentada: promedios, desviaciones y correlaciones sin perseguir a nadie.'},
35:{icono:'🌳',titulo:'El Banyán',texto:'Sube. Desde las ramas se ve todo el claro y entiendes en un vistazo lo que en el suelo tardarías horas. Eso es graficar: convertir una tabla en algo que un jefe entiende en tres segundos.'},
45:{icono:'🌊',titulo:'El Mekong',texto:'Llegaste al río grande. Por aquí bajan los datos de todas las bases, y quien sabe consultar en SQL elige su presa sin mojarse. Ya eres reticulada. A cazar.'}
};
const DATASETS=[
{archivo:'precios_tortilla.csv',materia:'📈 Economía',nombre:'ciudad',numero:'precio',valores:['CDMX','Guadalajara','Monterrey','Puebla','Toluca','Merida'],min:18,max:32},
{archivo:'inflacion.csv',materia:'📈 Economía',nombre:'mes',numero:'inflacion',valores:['ene','feb','mar','abr','may','jun'],min:3,max:8},
{archivo:'tipo_cambio.csv',materia:'📈 Economía',nombre:'dia',numero:'dolar',valores:['lun','mar','mie','jue','vie','sab'],min:16,max:21},
{archivo:'clima.csv',materia:'📊 Estadística',nombre:'ciudad',numero:'temperatura',valores:['CDMX','Guadalajara','Monterrey','Puebla','Toluca','Merida'],min:12,max:36},
{archivo:'calificaciones.csv',materia:'📊 Estadística',nombre:'alumno',numero:'calificacion',valores:['Ana','Luis','Maria','Jorge','Lucia','Pedro'],min:5,max:10},
{archivo:'lluvia.csv',materia:'📊 Estadística',nombre:'mes',numero:'milimetros',valores:['ene','feb','mar','abr','may','jun'],min:0,max:180},
{archivo:'ventas_sucursal.csv',materia:'🏢 Administración',nombre:'sucursal',numero:'ventas',valores:['Norte','Sur','Este','Oeste','Centro','Plaza'],min:80,max:400},
{archivo:'inventario.csv',materia:'🏢 Administración',nombre:'producto',numero:'existencias',valores:['Lapiz','Cuaderno','Pluma','Borrador','Regla','Mochila'],min:10,max:300},
{archivo:'gastos.csv',materia:'🏢 Administración',nombre:'concepto',numero:'gasto',valores:['Renta','Luz','Agua','Internet','Nomina','Transporte'],min:500,max:9000},
{archivo:'siniestros.csv',materia:'⚰️ Actuaría',nombre:'ciudad',numero:'siniestros',valores:['CDMX','Guadalajara','Monterrey','Puebla','Toluca','Merida'],min:20,max:250},
{archivo:'seguros.csv',materia:'⚰️ Actuaría',nombre:'tipo',numero:'prima',valores:['Auto','Vida','Casa','Salud','Viaje','Mascota'],min:800,max:12000},
{archivo:'jubilados.csv',materia:'⚰️ Actuaría',nombre:'estado',numero:'jubilados',valores:['Jalisco','CDMX','Puebla','Veracruz','Yucatan','Chiapas'],min:1000,max:9000}
];
// Genera CSV con semilla
function csvDataset(d,semilla){
let s=semilla;
const azar=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648;};
let csv=d.nombre+','+d.numero+'\n';
d.valores.forEach(v=>{csv+=v+','+(d.min+Math.floor(azar()*(d.max-d.min+1)))+'\n';});
return csv;
}
// Dataset que toca hoy
function presaDeHoy(){
const hoy=new Date();
const semilla=hoy.getFullYear()*10000+(hoy.getMonth()+1)*100+hoy.getDate();
return {dataset:DATASETS[semilla%DATASETS.length],semilla,fecha:hoy.toISOString().slice(0,10)};
}
const TEMAS={
clasico:{nombre:'🟡 Clásico',precio:0,colores:['#ffd600'],ojos:'red',siguiente:'#00e5ff'},
python:{nombre:'🐍 Python',precio:5,colores:['#ffd43b','#306998'],ojos:'#fff',siguiente:'#ffd43b'},
caramelo:{nombre:'🍬 Caramelo',precio:8,colores:['#ff8fab','#8affd1','#c8a2ff'],ojos:'#333',siguiente:'#ff4081'},
chicle:{nombre:'🫧 Chicle',precio:10,colores:['#ff69b4','#ffb6c1','#ff1493'],ojos:'#fff',siguiente:'#ffb6c1'},
bosque:{nombre:'🌲 Bosque',precio:12,colores:['#66bb6a','#aed581','#33691e'],ojos:'#000',siguiente:'#c0ca33'},
hielo:{nombre:'🧊 Hielo',precio:15,colores:['#00acc1','#80deea','#ffffff'],ojos:'#004d40',siguiente:'#00838f'},
desierto:{nombre:'🏜️ Desierto',precio:15,colores:['#d84315','#ffb74d','#8d6e63'],ojos:'#000',siguiente:'#bf360c'},
atardecer:{nombre:'🌇 Atardecer',precio:18,colores:['#ff7043','#ffca28','#ab47bc'],ojos:'#000',siguiente:'#ffca28'},
nokia:{nombre:'📟 Retro',precio:20,colores:['#0f380f'],ojos:'#9bbc0f',siguiente:'#306230'},
arcoiris:{nombre:'🌈 Arcoíris',precio:25,colores:['#ff1744','#ff9100','#ffea00','#00e676','#2979ff','#d500f9'],ojos:'#000',siguiente:'#ffffff'},
neon:{nombre:'💜 Neón',precio:25,colores:['#00f5d4','#f15bb5','#fee440'],ojos:'#000',siguiente:'#00f5d4'},
lava:{nombre:'🌋 Lava',precio:30,colores:['#ff3d00','#ff9100','#ffd600'],ojos:'#000',siguiente:'#ff9100'},
galaxia:{nombre:'🌌 Galaxia',precio:35,colores:['#7b2ff7','#f107a3','#4cc9f0'],ojos:'#fff',siguiente:'#4cc9f0'},
oro:{nombre:'👑 Oro',precio:45,colores:['#ffd700','#b8860b','#fff8dc'],ojos:'#000',siguiente:'#ffd700'},
fantasma:{nombre:'👻 Fantasma',precio:60,colores:['#eceff1','#b0bec5','#78909c'],ojos:'#000',siguiente:'#eceff1'}
};
const FONDOS={
cuadricula:{nombre:'▦ Cuadrícula',precio:0,base:'#1a1a2e',linea:'rgba(255,255,255,.12)'},
puntos:{nombre:'⠿ Puntos',precio:5,base:'#111111',linea:'rgba(255,255,255,.35)'},
papel:{nombre:'📄 Papel',precio:8,base:'#fdf6e3',linea:'rgba(0,100,200,.25)'},
estrellas:{nombre:'🌌 Noche en la selva',precio:12,base:'#0b0033',linea:'rgba(255,255,255,.8)'},
cancha:{nombre:'⚽ Cancha',precio:15,base:'#2e7d32',linea:'rgba(255,255,255,.5)'},
selva:{nombre:'🌿 Selva',precio:15,base:'#0d2818',linea:'rgba(124,252,0,.25)'},
arcade:{nombre:'🕹️ Arcade',precio:20,base:'#1a001f',linea:'rgba(255,0,229,.28)'}
};
// Tema puesto actualmente
function tema(){return TEMAS[progreso.tema]||TEMAS.clasico;}
// Fondo puesto actualmente
function fondo(){return FONDOS[progreso.fondo]||FONDOS.cuadricula;}
// Especie según niveles pasados
function especie(){
const n=progreso.hechos.length;
if(n>=25)return 'Eres una pitón reticulada de 6.5 m';
if(n>=17)return 'Eres una pitón de Birmania de 4 m';
if(n>=10)return 'Eres una pitón de la India de 3 m';
return 'Eres una pitón bola de 1.2 m';
}
let audioCtx=null;
// Toca una nota
function tono(freq,dur,tipo,cuando){
try{
if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
const o=audioCtx.createOscillator(),g=audioCtx.createGain();
o.type=tipo||'square';o.frequency.value=freq;
g.gain.setValueAtTime(.06,audioCtx.currentTime+(cuando||0));
g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+(cuando||0)+dur);
o.connect(g);g.connect(audioCtx.destination);
o.start(audioCtx.currentTime+(cuando||0));o.stop(audioCtx.currentTime+(cuando||0)+dur);
}catch(e){}
}
// Suena al comer
function sonidoComer(){tono(880,.05);}
// Suena al fallar
function sonidoError(){tono(160,.12,'sawtooth');}
// Suena al acertar
function sonidoAcierto(){[659,880].forEach((f,i)=>tono(f,.07,'square',i*.06));}
// Suena al agarrar poder
function sonidoPoder(){[523,659,784,1046].forEach((f,i)=>tono(f,.08,'square',i*.07));}
let progreso=JSON.parse(localStorage.getItem('pdq_progreso')||'{}');
// Rellena lo que falte
function aplicarDefaults(){
progreso=Object.assign({hechos:[],nivel:0,ejercicio:0,tema:'clasico',fondo:'cuadricula',tokens:0,compradosTema:['clasico'],compradosFondo:['cuadricula'],pagados:[],datasets:[],presaCapturada:''},progreso);
progreso.stats=Object.assign({tipeados:0,presasIntentadas:0,presasCapturadas:0,tokensGanados:0,desde:new Date().toISOString().slice(0,10),mundos:{},retosHechos:[]},progreso.stats||{});
if(!progreso.compradosTema.includes(progreso.tema))progreso.compradosTema.push(progreso.tema);
if(!progreso.compradosFondo.includes(progreso.fondo))progreso.compradosFondo.push(progreso.fondo);
}
aplicarDefaults();
// Suma tokens y cuenta
function ganarTokens(n){progreso.tokens+=n;progreso.stats.tokensGanados+=n;}
// Fusiona nube sin regresar
function fusionarProgreso(nube){
const local=progreso;
progreso=Object.assign({},nube,local);
progreso.hechos=[...new Set([...(nube.hechos||[]),...(local.hechos||[])])];
progreso.pagados=[...new Set([...(nube.pagados||[]),...(local.pagados||[])])];
progreso.datasets=[...new Set([...(nube.datasets||[]),...(local.datasets||[])])];
progreso.compradosTema=[...new Set([...(nube.compradosTema||[]),...(local.compradosTema||[])])];
progreso.compradosFondo=[...new Set([...(nube.compradosFondo||[]),...(local.compradosFondo||[])])];
progreso.tokens=Math.max(nube.tokens||0,local.tokens||0);
const avanceLocal=(local.nivel||0)*100+(local.ejercicio||0);
const avanceNube=(nube.nivel||0)*100+(nube.ejercicio||0);
if(avanceNube>avanceLocal){progreso.nivel=nube.nivel;progreso.ejercicio=nube.ejercicio||0;}
aplicarDefaults();
}
const firebaseConfig={apiKey:"AIzaSyDLoXuNOGleHk6xwMpGMAkzBIL3H6qS6oc",authDomain:"sql-journey-7b207.firebaseapp.com",projectId:"sql-journey-7b207",storageBucket:"sql-journey-7b207.firebasestorage.app",messagingSenderId:"871790996919",appId:"1:871790996919:web:97392da49ca11b9e60cc32"};
let auth=null,db=null,usuario=null;
try{
firebase.initializeApp(firebaseConfig);auth=firebase.auth();db=firebase.firestore();
auth.onAuthStateChanged(async u=>{
usuario=u;
if(navigator.onLine)$('btnLogin').textContent=u?'✅ '+u.displayName.split(' ')[0]:'🔑 ENTRAR CON GOOGLE';
if(u){const d=await db.collection('progreso').doc(u.uid).get();
if(d.exists&&d.data().pythonDataQuest){fusionarProgreso(d.data().pythonDataQuest);pintarSaldo();pintarBienvenida();iniciarEjercicio();guardar();}}
});
}catch(e){}
$('btnLogin').onclick=()=>{
if(!navigator.onLine)return alert('Sin conexión. Tu progreso se guarda en el celular.');
if(!auth)return alert('Espera 2 seg...');
if(usuario){if(confirm('¿Cerrar sesión?'))auth.signOut();return;}
auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e=>alert(e.message));
};
// Guarda local y nube
function guardar(){
localStorage.setItem('pdq_progreso',JSON.stringify(progreso));
if(usuario&&db)db.collection('progreso').doc(usuario.uid).set({pythonDataQuest:progreso},{merge:true}).catch(()=>{});
}
const necesitaPandas=()=>progreso.nivel>=5||progreso.hechos.length>=5;
let pyodide=null;
const pyodideListo=loadPyodide(necesitaPandas()?{packages:['pandas']}:{}).then(async p=>{
pyodide=p;
const e=$('estadoPython');e.textContent='🐍 Python listo';e.classList.add('listo');
setTimeout(()=>e.style.display='none',3000);
if(necesitaPandas()){
$('estadoBienvenida').textContent='🐼 Cargando pandas...';
await cargarPandas(true);
}
const b=$('estadoBienvenida');b.textContent='🐍 Todo listo';b.classList.add('listo');
$('btnJugar').disabled=false;
if(!necesitaPandas())setTimeout(()=>cargarPandas(true),1500);
}).catch(()=>{
$('estadoPython').textContent='🐍 Python no cargó';
$('estadoBienvenida').textContent='🐍 Python no cargó, revisa tu conexión';
});
// Carga pandas y archivos
async function cargarPandas(silencioso){
if(!pyodide)await pyodideListo;
if(pyodide._pandas)return;
if(pyodide._cargandoPandas)return pyodide._cargandoPandas;
if(!silencioso)$('salida').textContent='🐼 Cargando pandas...';
pyodide._cargandoPandas=(async()=>{
await pyodide.loadPackage('pandas');
pyodide.FS.writeFile('ventas.csv','pais,ventas\nMexico,100\nPeru,200\nMexico,300\nChile,150\n');
pyodide.FS.writeFile('nulos.csv','pais,ventas\nMexico,100\nPeru,\nMexico,300\nChile,150\n');
pyodide.FS.writeFile('paises.csv','pais,capital\nMexico,CDMX\nPeru,Lima\nChile,Santiago\n');
pyodide.FS.writeFile('fechas.csv','fecha,ventas\n2026-01-15,100\n2026-01-20,200\n2026-02-10,300\n');
pyodide.FS.writeFile('sucio.csv','pais,ventas\nMexico,100\nPeru,\nMexico,100\nChile,150\nPeru,200\n');
const hoy=presaDeHoy();
pyodide.FS.writeFile(hoy.dataset.archivo,csvDataset(hoy.dataset,hoy.semilla));
progreso.datasets.forEach(a=>{
const d=DATASETS.find(x=>x.archivo===a);
if(d)pyodide.FS.writeFile(a,csvDataset(d,12345));
});
pyodide._pandas=true;
})();
return pyodide._cargandoPandas;
}
const cv=$('juego'),ctx=cv.getContext('2d'),COLS=16,FILAS=12,CELDA=40;
let serpiente,dir,dirNueva,comidas,indice,vidas,timer,ejercicio,pausado=true;
let poderes=[],pasos=0,pandaEnPaso=-1,derivadaEnPaso=-1;
let escudoActivo=false,escudoPendiente=false,lentoHasta=0;
let empezado=false,mensajePendiente='',presa=null,rondaConError=false;
let historiaYaMostrada=-1;
// Vidas según el mundo
function vidasDelMundo(){
const n=progreso.nivel;
return n<5?3:n<25?5:n<45?4:5;
}
// Muestra historia del mundo
function quizaHistoria(){
if(presa||!empezado||progreso.ejercicio!==0)return;
const h=HISTORIAS[progreso.nivel];
if(!h||historiaYaMostrada===progreso.nivel)return;
historiaYaMostrada=progreso.nivel;
$('iconoHistoria').textContent=h.icono;
$('tituloHistoria').textContent=h.titulo;
$('textoHistoria').textContent=h.texto;
$('historia').style.display='flex';
pausado=true;$('btnPausa').textContent='▶';
}
$('btnSaltar').onclick=()=>{
$('historia').style.display='none';
if(!ejercicio.solo){pausado=false;$('btnPausa').textContent='⏸';}
};
// Reparte piezas sin esquinas
function celdaLibre(){
const prohibidas=new Set();
for(let i=0;i<=4;i++)prohibidas.add((serpiente[0].x+dir.x*i)+','+(serpiente[0].y+dir.y*i));
let intentos=0;
while(true){
intentos++;
const c={x:1+Math.floor(Math.random()*(COLS-2)),y:1+Math.floor(Math.random()*(FILAS-2))};
const lejos=comidas.every(s=>Math.abs(s.x-c.x)+Math.abs(s.y-c.y)>=3);
if(!serpiente.some(s=>s.x===c.x&&s.y===c.y)
&&!comidas.some(s=>s.x===c.x&&s.y===c.y)
&&!poderes.some(s=>s.x===c.x&&s.y===c.y)
&&!prohibidas.has(c.x+','+c.y)
&&(lejos||intentos>80))return c;
}
}
// Reinicia velocidad serpiente
function reiniciarTimer(){clearInterval(timer);timer=setInterval(mover,Date.now()<lentoHasta?440:220);}
// Actualiza pantalla bienvenida
function pintarBienvenida(){
$('especie').textContent=especie()+(progreso.datasets.length?' · '+progreso.datasets.length+' datasets capturados':'');
if(progreso.hechos.length||progreso.nivel>0||progreso.ejercicio>0)
$('textoBienvenida').textContent='Vas en el nivel '+NIVELES[progreso.nivel].nombre+' · 🪙 '+progreso.tokens+' tokens';
}
$('btnJugar').onclick=()=>{
empezado=true;$('bienvenida').style.display='none';
if(!ejercicio.solo){pausado=false;$('btnPausa').textContent='⏸';}
else $('txtTipeo').focus();
quizaHistoria();
};
// Prepara ejercicio actual
function iniciarEjercicio(){
if(!presa){
if(progreso.ejercicio>=NIVELES[progreso.nivel].ejercicios.length)progreso.ejercicio=0;
ejercicio=NIVELES[progreso.nivel].ejercicios[progreso.ejercicio];
}
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};
vidas=vidasDelMundo();comidas=[];poderes=[];pasos=0;lentoHasta=0;rondaConError=false;
escudoActivo=escudoPendiente;escudoPendiente=false;
pandaEnPaso=15+Math.floor(Math.random()*45);
const dado=1+Math.floor(Math.random()*20);
derivadaEnPaso=dado>=10?15+Math.floor(Math.random()*45):-1;
$('tituloNivel').textContent=presa?'🎯 Presa del día · ronda '+(presa.ronda+1)+'/5 · aciertos '+presa.aciertos:NIVELES[progreso.nivel].nombre+' ('+(progreso.ejercicio+1)+'/'+NIVELES[progreso.nivel].ejercicios.length+')';
$('mision').textContent='🎯 '+ejercicio.mision;
$('explicacion').textContent=presa?'':('💼 '+((EXPL[progreso.nivel]||[])[progreso.ejercicio]||''));
$('salida').textContent=mensajePendiente;mensajePendiente='';
if(ejercicio.solo){
indice=ejercicio.tokens.length;pausado=true;
$('tipeo').style.display='flex';$('txtTipeo').value='';
if(empezado)$('txtTipeo').focus();
$('cajaCodigo').textContent='# sin ayuda, tiéalo de cero';
$('codigoGuia').textContent='';
$('vidas').textContent='✍️';$('siguiente').textContent='Solo tipeo';
$('escudo').textContent=escudoActivo?'🏦':'';
}else{
indice=0;pausado=!empezado;$('tipeo').style.display='none';
ejercicio.tokens.forEach((t,i)=>{const c=celdaLibre();comidas.push({x:c.x,y:c.y,token:t,orden:i});});
pintarCaja();
}
$('btnPausa').textContent=pausado?'▶':'⏸';
reiniciarTimer();dibujar();quizaHistoria();
}
// Arma código ya comido
function codigoArmado(){
return ejercicio.tokens.slice(0,indice).map(t=>t==='⏎'?'\n':t==='⇥'?'    ':t).join(' ').replace(/ ([(),:\[\]])/g,'$1').replace(/([(]) /g,'$1').replace(/\n /g,'\n');
}
// Actualiza barra de código
function pintarCaja(){
const caja=$('cajaCodigo');
caja.textContent=(codigoArmado()||'# tu código se arma aquí').replace(/\n/g,' ⏎ ');
caja.scrollLeft=caja.scrollWidth;
$('vidas').textContent='❤️'.repeat(vidas);
$('escudo').textContent=escudoActivo?'🏦 banco':'';
$('siguiente').textContent=indice<ejercicio.tokens.length?'Siguiente: '+ejercicio.tokens[indice]:'¡Completo! Ejecutando...';
}
// Quita vida o rescata
function perderVida(){
if(escudoActivo){escudoActivo=false;sonidoPoder();$('salida').textContent='🏦 ¡El banco te rescató!';pintarCaja();return false;}
vidas--;sonidoError();pintarCaja();return vidas<=0;
}
// Mueve serpiente un paso
function mover(){
if(pausado)return;
dir=dirNueva;pasos++;
if(pasos===pandaEnPaso){const c=celdaLibre();poderes.push({x:c.x,y:c.y,tipo:'panda',expira:Date.now()+8000});}
if(pasos===derivadaEnPaso){const c=celdaLibre();poderes.push({x:c.x,y:c.y,tipo:'derivada',expira:Date.now()+8000});}
poderes=poderes.filter(p=>Date.now()<p.expira);
if(lentoHasta&&Date.now()>=lentoHasta){lentoHasta=0;reiniciarTimer();}
const cabeza={x:serpiente[0].x+dir.x,y:serpiente[0].y+dir.y};
if(cabeza.x<0||cabeza.y<0||cabeza.x>=COLS||cabeza.y>=FILAS||serpiente.some(s=>s.x===cabeza.x&&s.y===cabeza.y)){
if(perderVida()){if(presa){terminarRonda(false);return;}alert('Te estrellaste. Otra vez.');iniciarEjercicio();return;}
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};dibujar();return;
}
serpiente.unshift(cabeza);
let crecio=false;
const ip=poderes.findIndex(p=>p.x===cabeza.x&&p.y===cabeza.y);
if(ip>=0){
const p=poderes.splice(ip,1)[0];sonidoPoder();crecio=true;
if(p.tipo==='panda'){vidas++;$('salida').textContent='🐼 ¡Panda! +1 vida';}
if(p.tipo==='derivada'){lentoHasta=Date.now()+10000;reiniciarTimer();$('salida').textContent='∂ ¡Derivada! Bajó la tasa de cambio: tiempo lento 10 seg';}
pintarCaja();
}
const i=comidas.findIndex(c=>c.x===cabeza.x&&c.y===cabeza.y);
if(i>=0){
if(comidas[i].orden===indice){indice++;comidas.splice(i,1);sonidoComer();crecio=true;if(indice>=ejercicio.tokens.length)setTimeout(ejecutar,350);}
else{
// Encierro del tablero no castiga
const salidas=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>{
const nx=serpiente[0].x+dx,ny=serpiente[0].y+dy;
return nx>=0&&ny>=0&&nx<COLS&&ny<FILAS&&!serpiente.some(s=>s.x===nx&&s.y===ny);
}).length;
const c=celdaLibre();comidas[i].x=c.x;comidas[i].y=c.y;
if(salidas<=1)$('salida').textContent='😮‍💨 Encierro del tablero, no cuenta.';
else if(perderVida()){if(presa){terminarRonda(false);return;}alert('Ese pedazo no iba. Otra vez.');iniciarEjercicio();return;}
}
pintarCaja();
}
if(!crecio)serpiente.pop();
dibujar();
}
// Azar fijo para fondos
function azarFijo(i){const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x);}
// Pinta fondo del tablero
// (dibujarFondo va intacta aquí)
// Dibuja todo el tablero
function dibujar(){
dibujarFondo();
ctx.font='bold 15px Arial';ctx.textAlign='center';
comidas.forEach(c=>{
const ancho=Math.max(CELDA-4,ctx.measureText(c.token).width+16);
ctx.fillStyle=c.orden===indice?tema().siguiente:'#888';
ctx.beginPath();ctx.roundRect(c.x*CELDA+CELDA/2-ancho/2,c.y*CELDA+8,ancho,24,8);ctx.fill();
ctx.fillStyle='#000';ctx.fillText(c.token,c.x*CELDA+CELDA/2,c.y*CELDA+25);
});
poderes.forEach(p=>{
if(p.expira-Date.now()<2000&&Math.floor(Date.now()/250)%2)return;
if(p.tipo==='panda'){ctx.font='26px Arial';ctx.fillText('🐼',p.x*CELDA+CELDA/2,p.y*CELDA+30);}
else{ctx.font='bold 34px Arial';ctx.fillStyle='#ffd600';ctx.fillText('∂',p.x*CELDA+CELDA/2,p.y*CELDA+32);}
});
dibujarSerpiente();
}
// Dibuja serpiente y ojos
function dibujarSerpiente(){
for(let i=serpiente.length-1;i>=0;i--){
const s=serpiente[i];
ctx.fillStyle=tema().colores[i%tema().colores.length];
ctx.beginPath();ctx.roundRect(s.x*CELDA-1,s.y*CELDA-1,CELDA+2,CELDA+2,10);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.25)';
ctx.beginPath();ctx.roundRect(s.x*CELDA+4,s.y*CELDA+3,CELDA-8,10,5);ctx.fill();
}
const c=serpiente[0],cx=c.x*CELDA+20,cy=c.y*CELDA+20;
const px=dir.y,py=dir.x;
[-1,1].forEach(lado=>{
const ex=cx+dir.x*5+px*9*lado,ey=cy+dir.y*5+py*9*lado;
ctx.fillStyle=tema().ojos;ctx.beginPath();ctx.arc(ex,ey,5,0,7);ctx.fill();
});
if(escudoActivo){ctx.strokeStyle='#4fc3f7';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,24,0,7);ctx.stroke();}
}
// Pausa o reanuda juego
function alternarPausa(){
if(!empezado)return;
pausado=!pausado;$('btnPausa').textContent=pausado?'▶':'⏸';
if(pausado){dibujar();ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle='#ffd600';ctx.font='bold 40px Arial';ctx.textAlign='center';ctx.fillText('PAUSA',cv.width/2,cv.height/2);}
}
$('btnPausa').onclick=alternarPausa;
document.addEventListener('visibilitychange',()=>{
if(document.hidden){guardar();if(empezado&&!pausado)alternarPausa();}
});
window.addEventListener('pagehide',guardar);
// Cambia dirección sin reversa
function girar(x,y){if(dir.x!==-x||dir.y!==-y)dirNueva={x,y};}
document.addEventListener('keydown',e=>{
if(e.target.tagName==='TEXTAREA')return;
const k=e.key.toLowerCase();
if(k==='arrowup'||k==='w'){girar(0,-1);e.preventDefault();}
if(k==='arrowdown'||k==='s'){girar(0,1);e.preventDefault();}
if(k==='arrowleft'||k==='a'){girar(-1,0);e.preventDefault();}
if(k==='arrowright'||k==='d'){girar(1,0);e.preventDefault();}
if(k===' '||k==='p'){alternarPausa();e.preventDefault();}
if(k==='enter')ejecutar();
});
document.addEventListener('keydown',e=>{
if(e.target.id==='txtTipeo'&&e.key===' '&&normalizar($('txtTipeo').value)===normalizar(codigoArmado())){
e.preventDefault();$('btnRevisar').click();
}
});
let toque=null;
cv.addEventListener('touchstart',e=>{toque=e.touches[0];e.preventDefault();},{passive:false});
cv.addEventListener('touchmove',e=>{
e.preventDefault();if(!toque)return;
const dx=e.touches[0].clientX-toque.clientX,dy=e.touches[0].clientY-toque.clientY;
if(Math.abs(dx)<24&&Math.abs(dy)<24)return;
Math.abs(dx)>Math.abs(dy)?girar(Math.sign(dx),0):girar(0,Math.sign(dy));
toque=e.touches[0];
},{passive:false});
document.querySelectorAll('#controles button').forEach(b=>b.onclick=()=>{
({up:()=>girar(0,-1),down:()=>girar(0,1),left:()=>girar(-1,0),right:()=>girar(1,0)})[b.dataset.dir]();
});
// Ejecuta código en Python
async function ejecutar(){
if(ejercicio.solo){$('salida').textContent='Este es solo tipeo, pica REVISAR.';return;}
if(indice<ejercicio.tokens.length){$('salida').textContent='Te faltan pedazos. Sigue comiendo.';return;}
if(!pyodide){$('salida').textContent='Cargando Python...';await pyodideListo;}
if(progreso.nivel>=5||presa)await cargarPandas();
let salida='';pyodide.setStdout({batched:s=>salida+=s+'\n'});
try{
await pyodide.runPythonAsync(codigoArmado());
let tabla='';
try{tabla=await pyodide.runPythonAsync("'df' in globals() and df.to_string() or ''");}catch(e){}
$('salida').textContent=(salida||'(no imprimió nada)')+(tabla?'\n'+tabla+'\n':'');
if(salida.trim()===ejercicio.espera){
sonidoAcierto();$('salida').textContent+='\n✅ ¡Correcto! Ahora tiéalo tú.';
pausado=true;$('btnPausa').textContent='▶';
$('codigoGuia').textContent=codigoArmado();
$('tipeo').style.display='flex';$('txtTipeo').value='';$('txtTipeo').focus();
}else{sonidoError();$('salida').textContent+='\n❌ Se esperaba: '+ejercicio.espera;}
}catch(err){sonidoError();$('salida').textContent='❌ '+err.message.split('\n').slice(-2).join('\n');}
}
// Quita espacios pa comparar
function normalizar(s){return s.replace(/\s+/g,'');}
$('btnRevisar').onclick=()=>{
if(normalizar($('txtTipeo').value)!==normalizar(codigoArmado())){
sonidoError();rondaConError=true;$('salida').textContent='❌ Casi. Compáralo con el código de arriba.';return;
}
sonidoAcierto();$('tipeo').style.display='none';
progreso.stats.tipeados++;
if(presa){terminarRonda(!rondaConError);return;}
escudoPendiente=vidas>=1;
let ganados=0;
const clave=progreso.nivel+'-'+progreso.ejercicio;
if(!progreso.pagados.includes(clave)){progreso.pagados.push(clave);ganados=ejercicio.solo?2:1;}
progreso.ejercicio++;
if(progreso.ejercicio>=NIVELES[progreso.nivel].ejercicios.length){
if(!progreso.hechos.includes(progreso.nivel)){
progreso.hechos.push(progreso.nivel);ganados+=3;
const finMundo={4:'Saliste de El Nido 🥚',9:'Dejaste de ser mapache 🦝',16:'Te volviste panda gigante 🐼',24:'Terminaste pandas, eres reticulada 🐍'};
if(finMundo[progreso.nivel])progreso.stats.mundos[finMundo[progreso.nivel]]=new Date().toISOString().slice(0,10);
}
progreso.nivel=Math.min(progreso.nivel+1,NIVELES.length-1);progreso.ejercicio=0;
alert('¡Nivel pasado! 🐍'+(ganados?'\n🪙 +'+ganados+' tokens':'')+'\n'+especie());
}
if(ganados)mensajePendiente='🪙 +'+ganados+(ganados>1?' tokens':' token');
ganarTokens(ganados);
pintarSaldo();pintarBienvenida();guardar();iniciarEjercicio();
};
// Muestra presa de hoy
function pintarPresa(){
const hoy=presaDeHoy(),d=hoy.dataset;
const ya=progreso.presaCapturada===hoy.fecha;
$('presaInfo').innerHTML='Hoy anda suelto un dataset de '+d.materia+':<br><span class="dataset">'+d.archivo+'</span><br>Columnas: '+d.nombre+', '+d.numero+'<br>'+(ya?'✅ Ya lo capturaste hoy. Vive en tu Terrario.':'Pasa 5 rondas de lo que ya aprendiste.<br>Con 4 aciertos lo capturas y paga 🪙 10.');
$('btnEmpezarPresa').disabled=ya;
}
$('btnEmpezarPresa').onclick=()=>{
const niveles=progreso.hechos.length?progreso.hechos:[0];
let bolsa=[];
niveles.forEach(n=>NIVELES[n].ejercicios.forEach(e=>{if(!e.solo)bolsa.push(e);}));
bolsa.sort(()=>Math.random()-.5);
presa={ronda:0,aciertos:0,ejercicios:bolsa.slice(0,5)};
ejercicio=presa.ejercicios[0];
progreso.stats.presasIntentadas++;guardar();
cerrarPanel('presa');iniciarEjercicio();
};
// Cierra ronda de presa
function terminarRonda(acierto){
if(acierto)presa.aciertos++;
presa.ronda++;$('tipeo').style.display='none';
if(presa.ronda<5){
ejercicio=presa.ejercicios[presa.ronda];
mensajePendiente=acierto?'✅ Acierto':'❌ Esa se te fue';
iniciarEjercicio();return;
}
const hoy=presaDeHoy(),aciertos=presa.aciertos,capturo=aciertos>=4;
presa=null;
if(capturo){
progreso.presaCapturada=hoy.fecha;
progreso.stats.presasCapturadas++;
if(!progreso.datasets.includes(hoy.dataset.archivo))progreso.datasets.push(hoy.dataset.archivo);
ganarTokens(10);
alert('🎯 ¡Capturaste '+hoy.dataset.archivo+'!\n🪙 +10 tokens\nYa vive en tu Terrario 🌿');
}else alert('💨 Se te escapó por hoy.\nAciertos: '+aciertos+' de 5. Mañana hay otra presa.');
pintarSaldo();pintarBienvenida();guardar();iniciarEjercicio();
}
// Datos reales del archivo
function datosDeArchivo(archivo){
if(archivo==='ventas.csv')return {nombre:'pais',numero:'ventas',filas:[['Mexico',100],['Peru',200],['Mexico',300],['Chile',150]]};
const d=DATASETS.find(x=>x.archivo===archivo);
if(!d)return null;
const csv=csvDataset(d,12345).trim().split('\n').slice(1);
return {nombre:d.nombre,numero:d.numero,filas:csv.map(l=>{const p=l.split(',');return [p[0],+p[1]];})};
}
// Reto que toca hoy
function retoActual(){
const archivo=$('selDataset').value,info=datosDeArchivo(archivo);
if(!info)return null;
const tipo=new Date().getDate()%3;
const nums=info.filas.map(f=>f[1]);
if(tipo===0)return {clave:archivo+'-max',pregunta:'¿Cuál es el '+info.numero+' más alto de '+archivo+'?',respuesta:String(Math.max(...nums))};
if(tipo===1)return {clave:archivo+'-min',pregunta:'¿Cuál es el '+info.numero+' más bajo de '+archivo+'?',respuesta:String(Math.min(...nums))};
const prom=nums.reduce((a,b)=>a+b,0)/nums.length;
return {clave:archivo+'-prom',pregunta:'¿Cuál es el promedio de '+info.numero+' en '+archivo+'?',respuesta:String(Math.round(prom*100)/100)};
}
// Pinta terrario y ejemplos
function pintarTerrario(){
const sel=$('selDataset'),previo=sel.value;sel.innerHTML='';
['ventas.csv',...progreso.datasets].forEach(a=>{
const o=document.createElement('option');o.value=a;o.textContent=a;sel.appendChild(o);
});
if(previo&&[...sel.options].some(o=>o.value===previo))sel.value=previo;
const cont=$('ejemplosTerrario');cont.innerHTML='';
const ejemplos=[
['👀 Ver primeras filas',"print(df.head())"],
['🧾 ¿Qué columnas trae?',"print(list(df.columns))"],
['📊 Resumen rápido',"print(df.describe())"],
['🏆 El valor más alto',"print(df.iloc[:, 1].max())"],
['🧮 Agrupar y sumar',"print(df.groupby(df.columns[0])[df.columns[1]].sum())"]
];
ejemplos.forEach(([etiqueta,linea])=>{
const b=document.createElement('button');b.textContent=etiqueta;
b.onclick=()=>{
const base="import pandas as pd\ndf = pd.read_csv('"+sel.value+"')\n";
$('codigoTerrario').value=base+linea;
};
cont.appendChild(b);
});
pintarReto();
}
// Pinta reto del terrario
function pintarReto(){
const reto=retoActual(),cont=$('retoTerrario');
if(!reto){cont.innerHTML='';return;}
const hecho=progreso.stats.retosHechos.includes(reto.clave);
cont.innerHTML='<b>🎯 Reto del terrario</b><br>'+reto.pregunta+'<br>'+(hecho?'✅ Ya lo resolviste. Mañana hay otro.':'Escribe tu código, ejecútalo, y si la salida trae la respuesta paga 🪙 3.')+(hecho?'':'<br><button id="btnRevisarReto">REVISAR RETO</button>');
if(!hecho)$('btnRevisarReto').onclick=()=>{
const salida=$('salidaTerrario').textContent;
if(salida.split(/\s+/).includes(reto.respuesta)){
progreso.stats.retosHechos.push(reto.clave);
ganarTokens(3);sonidoPoder();pintarSaldo();guardar();pintarReto();
alert('🎯 ¡Reto resuelto! La respuesta era '+reto.respuesta+'\n🪙 +3 tokens');
}else{sonidoError();alert('Todavía no. La salida no trae la respuesta, sigue jugando con el dataset.');}
};
}
$('selDataset').onchange=()=>{
$('codigoTerrario').value="import pandas as pd\ndf = pd.read_csv('"+$('selDataset').value+"')\nprint(df)";
$('salidaTerrario').textContent='';
pintarReto();
};
$('btnEjecutarTerrario').onclick=async()=>{
const salida=$('salidaTerrario');salida.textContent='🐍 Ejecutando...';
await cargarPandas();
let texto='';pyodide.setStdout({batched:s=>texto+=s+'\n'});
try{
await pyodide.runPythonAsync($('codigoTerrario').value);
let tabla='';
try{tabla=await pyodide.runPythonAsync("'df' in globals() and df.to_string() or ''");}catch(e){}
salida.textContent=(texto||'(no imprimió nada)')+(tabla?'\n'+tabla:'');
}catch(err){salida.textContent='❌ '+err.message.split('\n').slice(-3).join('\n');}
};
// Pinta historia del jugador
function pintarMiHistoria(){
const s=progreso.stats;
const dato=(etiqueta,valor)=>'<div class="dato"><span>'+etiqueta+'</span><b>'+valor+'</b></div>';
let html=dato('🐍 Especie',especie().replace('Eres una ',''))
+dato('🎯 Niveles pasados',progreso.hechos.length+' de 50')
+dato('✍️ Ejercicios tipeados de memoria',s.tipeados)
+dato('🎯 Presas capturadas',s.presasCapturadas+' de '+s.presasIntentadas+' intentadas')
+dato('🌿 Datasets en tu Terrario',progreso.datasets.length)
+dato('🪙 Tokens ganados en total',s.tokensGanados)
+dato('📅 Jugando desde',s.desde);
html+='<h3>🛤️ Tu camino</h3>';
html+='<div class="momento">Saliste del huevo en El Nido 🥚<small>'+s.desde+'</small></div>';
Object.keys(s.mundos).forEach(m=>{
html+='<div class="momento">'+m+'<small>'+s.mundos[m]+'</small></div>';
});
progreso.datasets.forEach(a=>{
html+='<div class="momento">Capturaste '+a+' 🎯</div>';
});
if(!progreso.hechos.length)html+='<p class="nota">Apenas empieza tu historia. Pasa el nivel 1 y esto se llena solo.</p>';
$('miHistoriaInfo').innerHTML=html;
}
// Pinta estado de Jungla
function pintarJungla(){
const abierta=progreso.hechos.includes(9);
$('junglaInfo').innerHTML=abierta?'🌴 Ya puedes entrar a La Jungla.<br>La cacería contra la máquina llega en la siguiente ronda, pitón de la India.':'🔒 La Jungla está cerrada.<br>Termina el nivel 10, Filtrar doble, pa entrar a cazar contra la máquina.<br>Te faltan '+(10-progreso.hechos.filter(n=>n<10).length)+' niveles.';
}
// Pinta mapa de mundos
function pintarMapa(){
const cont=$('mundos');cont.innerHTML='';
MUNDOS.forEach(m=>{
const div=document.createElement('div');
div.className='mundo'+(m.bloqueado?' bloqueado':'');
const h=document.createElement('h3');h.textContent=m.nombre;div.appendChild(h);
if(m.bloqueado){
const nota=document.createElement('p');nota.className='nota';
nota.textContent='🔒 '+m.bloqueado;div.appendChild(nota);
}
m.secciones.forEach(sec=>{
if(sec.nombre){const h4=document.createElement('h4');h4.textContent=sec.nombre;div.appendChild(h4);}
const camino=document.createElement('div');camino.className='camino';
const niveles=[];
for(let i=sec.desde;i<=sec.hasta;i++)niveles.push(i);
for(let f=0;f<niveles.length;f+=5){
let fila=niveles.slice(f,f+5);
if((f/5)%2===1)fila=fila.reverse();
const divFila=document.createElement('div');divFila.className='fila';
fila.forEach(i=>{
const b=document.createElement('button');
const existe=i<NIVELES.length;
b.className='nodo'+(progreso.hechos.includes(i)?' hecho':'')+(i===progreso.nivel&&!presa?' actual':'');
b.textContent=existe?i+1:'🔒';
b.title=existe?NIVELES[i].nombre:'Próximamente';
b.disabled=!existe;
if(existe)b.onclick=()=>{
presa=null;historiaYaMostrada=-1;
if(i!==progreso.nivel){progreso.nivel=i;progreso.ejercicio=0;}
guardar();cerrarPanel('mapa');iniciarEjercicio();
};
divFila.appendChild(b);
});
camino.appendChild(divFila);
}
div.appendChild(camino);
});
cont.appendChild(div);
});
}
// Actualiza tokens en pantalla
function pintarSaldo(){$('saldo').textContent=progreso.tokens;$('saldoTienda').textContent=progreso.tokens;}
// Pinta temas y fondos
function pintarTienda(){
pintarSaldo();
const lista=(contenedor,datos,comprados,puesto,poner)=>{
const cont=$(contenedor);cont.innerHTML='';
Object.keys(datos).forEach(k=>{
const d=datos[k],tuyo=comprados.includes(k),esPuesto=puesto===k;
const div=document.createElement('div');
div.className='producto'+(esPuesto?' puesto':'');
const muestra=document.createElement('div');muestra.className='muestra';
(d.colores||[d.base]).slice(0,4).forEach(c=>{
const s=document.createElement('span');s.style.background=c;muestra.appendChild(s);
});
const nombre=document.createElement('div');nombre.className='nombre';nombre.textContent=d.nombre;
const b=document.createElement('button');
b.textContent=esPuesto?'Puesto ✓':tuyo?'Poner':'🪙 '+d.precio;
b.disabled=esPuesto||(!tuyo&&progreso.tokens<d.precio);
b.onclick=()=>{
if(!tuyo){progreso.tokens-=d.precio;comprados.push(k);sonidoPoder();}
poner(k);guardar();pintarTienda();dibujar();
};
div.append(muestra,nombre,b);cont.appendChild(div);
});
};
lista('tiendaTemas',TEMAS,progreso.compradosTema,progreso.tema,k=>progreso.tema=k);
lista('tiendaFondos',FONDOS,progreso.compradosFondo,progreso.fondo,k=>progreso.fondo=k);
}
let pausadoPorPanel=false;
// Abre panel y pausa
function abrirPanel(id){
if(id==='mapa')pintarMapa();
if(id==='miHistoria')pintarMiHistoria();
if(id==='tienda')pintarTienda();
if(id==='terrario')pintarTerrario();
if(id==='presa')pintarPresa();
if(id==='jungla')pintarJungla();
$(id).style.display='flex';
if(empezado&&!pausado){pausado=true;pausadoPorPanel=true;$('btnPausa').textContent='▶';}
}
// Cierra panel y reanuda
function cerrarPanel(id){
$(id).style.display='none';
if(pausadoPorPanel&&!ejercicio.solo&&$('tipeo').style.display!=='flex'){pausado=false;$('btnPausa').textContent='⏸';}
pausadoPorPanel=false;
}
$('btnMapa').onclick=()=>abrirPanel('mapa');
$('btnMiHistoria').onclick=()=>abrirPanel('miHistoria');
$('btnTerrario').onclick=()=>abrirPanel('terrario');
$('btnPresa').onclick=()=>abrirPanel('presa');
$('btnJungla').onclick=()=>abrirPanel('jungla');
$('btnTienda').onclick=()=>abrirPanel('tienda');
document.querySelectorAll('button.cerrar').forEach(b=>b.onclick=()=>cerrarPanel(b.dataset.cierra));
pintarSaldo();
pintarBienvenida();
iniciarEjercicio();
