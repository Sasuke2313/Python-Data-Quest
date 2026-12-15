// PYTHON DATA QUEST - 10 niveles: Python base + pandas
// + potenciadores: panda, estrella, escudo + Python precargado
// + serpiente tubo amarillo como el ícono
const $=id=>document.getElementById(id);
const E=(mision,tokens,espera,solo)=>({mision,tokens,espera,solo:!!solo});
const NIVELES=[
{nombre:'1. Hola Mundo',ejercicios:[
E('Imprime Hola Mundo',['print','(',"'Hola Mundo'",')'],'Hola Mundo'),
E('Imprime ventas, con comillas',['print','(',"'ventas'",')'],'ventas'),
E('Imprime un número, sin comillas',['print','(','2026',')'],'2026'),
E('Imprime otro número',['print','(','100',')'],'100'),
E('Imprime tu carrera',['print','(',"'Economia'",')'],'Economia'),
E('Suma dentro del print',['print','(','100','+','200',')'],'300'),
E('SOLO: imprime Python',['print','(',"'Python'",')'],'Python',true)]},
{nombre:'2. Variables',ejercicios:[
E('Guarda x = 5 e imprímela',['x','=','5','⏎','print','(','x',')'],'5'),
E('Guarda ventas = 100 e imprímelas',['ventas','=','100','⏎','print','(','ventas',')'],'100'),
E('Precio por cantidad',['precio','=','50','⏎','cantidad','=','3','⏎','print','(','precio','*','cantidad',')'],'150'),
E('Guarda el país con comillas e imprímelo',['pais','=',"'Mexico'",'⏎','print','(','pais',')'],'Mexico'),
E('Resta con variables',['ventas','=','200','⏎','gastos','=','80','⏎','print','(','ventas','-','gastos',')'],'120'),
E('Cambia el valor: x vale 5 y luego 9',['x','=','5','⏎','x','=','9','⏎','print','(','x',')'],'9'),
E('SOLO: guarda total = 300 e imprímelo',['total','=','300','⏎','print','(','total',')'],'300',true)]},
{nombre:'3. Listas',ejercicios:[
E('Crea la lista ventas e imprímela',['ventas','=','[','100',',','200',']','⏎','print','(','ventas',')'],'[100, 200]'),
E('Imprime el primer elemento',['ventas','=','[','100',',','200',']','⏎','print','(','ventas','[','0',']',')'],'100'),
E('Imprime el segundo elemento',['ventas','=','[','100',',','200',']','⏎','print','(','ventas','[','1',']',')'],'200'),
E('Cuántos elementos hay: len',['ventas','=','[','100',',','200',',','300',']','⏎','print','(','len','(','ventas',')',')'],'3'),
E('Suma de la lista: sum',['ventas','=','[','100',',','200',']','⏎','print','(','sum','(','ventas',')',')'],'300'),
E('Lista de países',['paises','=','[',"'Mexico'",',',"'Peru'",']','⏎','print','(','paises',')'],"['Mexico', 'Peru']"),
E('SOLO: lista precios 10 y 20, imprímela',['precios','=','[','10',',','20',']','⏎','print','(','precios',')'],'[10, 20]',true)]},
{nombre:'4. Condicional',ejercicios:[
E('Si ventas > 100 imprime bien',['ventas','=','150','⏎','if','ventas','>','100',':','⏎','⇥','print','(',"'bien'",')'],'bien'),
E('Si precio < 50 imprime barato',['precio','=','30','⏎','if','precio','<','50',':','⏎','⇥','print','(',"'barato'",')'],'barato'),
E('Si x == 5 imprime cinco',['x','=','5','⏎','if','x','==','5',':','⏎','⇥','print','(',"'cinco'",')'],'cinco'),
E('Mezcla: primer elemento mayor que 50',['ventas','=','[','100',',','200',']','⏎','if','ventas','[','0',']','>','50',':','⏎','⇥','print','(',"'alto'",')'],'alto'),
E('Si total >= 300 imprime meta',['total','=','300','⏎','if','total','>=','300',':','⏎','⇥','print','(',"'meta'",')'],'meta'),
E('Ventas en 80, si es menor que 100 imprime bajo',['ventas','=','80','⏎','if','ventas','<','100',':','⏎','⇥','print','(',"'bajo'",')'],'bajo'),
E('SOLO: si edad > 18 imprime mayor',['edad','=','20','⏎','if','edad','>','18',':','⏎','⇥','print','(',"'mayor'",')'],'mayor',true)]},
{nombre:'5. Ciclo',ejercicios:[
E('Recorre la lista e imprime cada venta',['ventas','=','[','100',',','200',']','⏎','for','v','in','ventas',':','⏎','⇥','print','(','v',')'],'100\n200'),
E('Cuenta del 0 al 2 con range',['for','i','in','range','(','3',')',':','⏎','⇥','print','(','i',')'],'0\n1\n2'),
E('Recorre países',['paises','=','[',"'Mexico'",',',"'Peru'",']','⏎','for','p','in','paises',':','⏎','⇥','print','(','p',')'],'Mexico\nPeru'),
E('Mezcla: imprime cada precio por 2',['precios','=','[','10',',','20',']','⏎','for','p','in','precios',':','⏎','⇥','print','(','p','*','2',')'],'20\n40'),
E('Range del 1 al 3',['for','i','in','range','(','1',',','4',')',':','⏎','⇥','print','(','i',')'],'1\n2\n3'),
E('Recorre tres ventas',['ventas','=','[','10',',','20',',','30',']','⏎','for','v','in','ventas',':','⏎','⇥','print','(','v',')'],'10\n20\n30'),
E('SOLO: recorre [5, 6] e imprime cada uno',['numeros','=','[','5',',','6',']','⏎','for','n','in','numeros',':','⏎','⇥','print','(','n',')'],'5\n6',true)]},
{nombre:'6. Leer CSV',ejercicios:[
E('Importa pandas como pd',['import','pandas','as','pd','⏎','print','(',"'listo'",')'],'listo'),
E('Lee el archivo ventas.csv',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df',')',')'],'4'),
E('Cuántas columnas trae',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','list','(','df','.','columns',')',')'],"['pais', 'ventas']"),
E('Suma todas las ventas',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[',"'ventas'",']','.','sum','(',')',')'],'750'),
E('SOLO: lee el csv e imprime cuántas filas',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df',')',')'],'4',true)]},
{nombre:'7. Ver datos',ejercicios:[
E('Primeras 2 filas con head',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df','.','head','(','2',')',')',')'],'2'),
E('Última fila con tail',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','.','tail','(','1',')','[',"'pais'",']','.','iloc','[','0',']',')'],'Chile'),
E('Tamaño de la tabla: shape',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','.','shape',')'],'(4, 2)'),
E('La venta más alta',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[',"'ventas'",']','.','max','(',')',')'],'300'),
E('SOLO: imprime el shape',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','.','shape',')'],'(4, 2)',true)]},
{nombre:'8. Ver info',ejercicios:[
E('Tipo de la columna ventas',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[',"'ventas'",']','.','dtype',')'],'int64'),
E('Tipo de la columna pais',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[',"'pais'",']','.','dtype',')'],'object'),
E('Cuántos huecos hay',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','.','isna','(',')','.','sum','(',')','.','sum','(',')',')'],'0'),
E('Promedio de ventas',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[',"'ventas'",']','.','mean','(',')',')'],'187.5'),
E('SOLO: imprime el promedio',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[',"'ventas'",']','.','mean','(',')',')'],'187.5',true)]},
{nombre:'9. Filtrar',ejercicios:[
E('Solo México: cuántas filas',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df','[','df','.','pais','==',"'Mexico'",']',')',')'],'2'),
E('Ventas de México sumadas',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[','df','.','pais','==',"'Mexico'",']','[',"'ventas'",']','.','sum','(',')',')'],'400'),
E('Solo Perú',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[','df','.','pais','==',"'Peru'",']','[',"'ventas'",']','.','iloc','[','0',']',')'],'200'),
E('Ventas mayores a 150',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df','[','df','.','ventas','>','150',']',')',')'],'2'),
E('SOLO: suma de México',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[','df','.','pais','==',"'Mexico'",']','[',"'ventas'",']','.','sum','(',')',')'],'400',true)]},
{nombre:'10. Filtrar doble',ejercicios:[
E('México y ventas > 100',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df','[','(','df','.','pais','==',"'Mexico'",')','&','(','df','.','ventas','>','100',')',']',')',')'],'1'),
E('Esa venta cuánto es',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','df','[','(','df','.','pais','==',"'Mexico'",')','&','(','df','.','ventas','>','100',')',']','[',"'ventas'",']','.','sum','(',')',')'],'300'),
E('México o Perú, con |',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df','[','(','df','.','pais','==',"'Mexico'",')','|','(','df','.','pais','==',"'Peru'",')',']',')',')'],'3'),
E('Ventas entre 100 y 200',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df','[','(','df','.','ventas','>=','100',')','&','(','df','.','ventas','<=','200',')',']',')',')'],'3'),
E('SOLO: México y ventas > 100, cuántas',['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'ventas.csv'",')','⏎','print','(','len','(','df','[','(','df','.','pais','==',"'Mexico'",')','&','(','df','.','ventas','>','100',')',']',')',')'],'1',true)]}
];

const TEMAS={
clasico:{nombre:'🟡 Clásico',colores:['#ffd600'],ojos:'red',siguiente:'#00e5ff'},
python:{nombre:'🐍 Python',colores:['#ffd43b','#306998'],ojos:'#fff',siguiente:'#ffd43b'},
arcoiris:{nombre:'🌈 Arcoíris',colores:['#ff1744','#ff9100','#ffea00','#00e676','#2979ff','#d500f9'],ojos:'#000',siguiente:'#ffffff'},
caramelo:{nombre:'🍬 Caramelo',colores:['#ff8fab','#8affd1','#c8a2ff'],ojos:'#333',siguiente:'#ff4081'},
nokia:{nombre:'📟 Nokia',colores:['#0f380f'],ojos:'#9bbc0f',siguiente:'#306230'},
neon:{nombre:'💜 Neón',colores:['#00f5d4','#f15bb5','#fee440'],ojos:'#000',siguiente:'#00f5d4'},
galaxia:{nombre:'🌌 Galaxia',colores:['#7b2ff7','#f107a3','#4cc9f0'],ojos:'#fff',siguiente:'#4cc9f0'},
lava:{nombre:'🌋 Lava',colores:['#ff3d00','#ff9100','#ffd600'],ojos:'#000',siguiente:'#ff9100'},
hielo:{nombre:'🧊 Hielo',colores:['#00acc1','#80deea','#ffffff'],ojos:'#004d40',siguiente:'#00838f'},
bosque:{nombre:'🌲 Bosque',colores:['#66bb6a','#aed581','#33691e'],ojos:'#000',siguiente:'#c0ca33'},
desierto:{nombre:'🏜️ Desierto',colores:['#d84315','#ffb74d','#8d6e63'],ojos:'#000',siguiente:'#bf360c'},
atardecer:{nombre:'🌇 Atardecer',colores:['#ff7043','#ffca28','#ab47bc'],ojos:'#000',siguiente:'#ffca28'},
chicle:{nombre:'🫧 Chicle',colores:['#ff69b4','#ffb6c1','#ff1493'],ojos:'#fff',siguiente:'#ffb6c1'},
oro:{nombre:'👑 Oro',colores:['#ffd700','#b8860b','#fff8dc'],ojos:'#000',siguiente:'#ffd700'},
fantasma:{nombre:'👻 Fantasma',colores:['#eceff1','#b0bec5','#78909c'],ojos:'#000',siguiente:'#eceff1'}
};
const FONDOS={
cuadricula:{nombre:'▦ Cuadrícula',base:'#1a1a2e',linea:'rgba(255,255,255,.12)'},
puntos:{nombre:'⠿ Puntos',base:'#111111',linea:'rgba(255,255,255,.35)'},
papel:{nombre:'📄 Papel',base:'#fdf6e3',linea:'rgba(0,100,200,.25)'},
estrellas:{nombre:'✨ Estrellas',base:'#0b0033',linea:'rgba(255,255,255,.8)'},
cancha:{nombre:'⚽ Cancha',base:'#2e7d32',linea:'rgba(255,255,255,.5)'}
};
function tema(){return TEMAS[progreso.tema]||TEMAS.clasico;}
function fondo(){return FONDOS[progreso.fondo]||FONDOS.cuadricula;}
function llenarSelectores(){
const st=$('selTema'),sf=$('selFondo');st.innerHTML='';sf.innerHTML='';
Object.keys(TEMAS).forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=TEMAS[k].nombre;st.appendChild(o);});
Object.keys(FONDOS).forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=FONDOS[k].nombre;sf.appendChild(o);});
st.value=progreso.tema||'clasico';sf.value=progreso.fondo||'cuadricula';
st.onchange=()=>{progreso.tema=st.value;guardar();dibujar();};
sf.onchange=()=>{progreso.fondo=sf.value;guardar();dibujar();};
}

let audioCtx=null;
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
function sonidoComer(){tono(880,.05);}
function sonidoError(){tono(160,.12,'sawtooth');}
function sonidoAcierto(){[659,880].forEach((f,i)=>tono(f,.07,'square',i*.06));}
function sonidoPoder(){[523,659,784,1046].forEach((f,i)=>tono(f,.08,'square',i*.07));}

let progreso=JSON.parse(localStorage.getItem('pdq_progreso')||'{"hechos":[],"nivel":0,"ejercicio":0,"tema":"clasico","fondo":"cuadricula"}');
const firebaseConfig={apiKey:"AIzaSyDLoXuNOGleHk6xwMpGMAkzBIL3H6qS6oc",authDomain:"sql-journey-7b207.firebaseapp.com",projectId:"sql-journey-7b207",storageBucket:"sql-journey-7b207.firebasestorage.app",messagingSenderId:"871790996919",appId:"1:871790996919:web:97392da49ca11b9e60cc32"};
let auth=null,db=null,usuario=null;
try{
firebase.initializeApp(firebaseConfig);auth=firebase.auth();db=firebase.firestore();
auth.onAuthStateChanged(async u=>{
usuario=u;$('btnLogin').textContent=u?'✅ '+u.displayName.split(' ')[0]:'🔑 ENTRAR CON GOOGLE';
if(u){const d=await db.collection('progreso').doc(u.uid).get();
if(d.exists&&d.data().pythonDataQuest){progreso=d.data().pythonDataQuest;llenarSelectores();iniciarEjercicio();}}
});
}catch(e){}
$('btnLogin').onclick=()=>{
if(!auth)return alert('Espera 2 seg...');
if(usuario){if(confirm('¿Cerrar sesión?'))auth.signOut();return;}
auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e=>alert(e.message));
};
function guardar(){
localStorage.setItem('pdq_progreso',JSON.stringify(progreso));
if(usuario&&db)db.collection('progreso').doc(usuario.uid).set({pythonDataQuest:progreso},{merge:true}).catch(()=>{});
}

let pyodide=null;
const pyodideListo=loadPyodide().then(p=>{
pyodide=p;
const e=$('estadoPython');e.textContent='🐍 Python listo';e.classList.add('listo');
setTimeout(()=>e.style.display='none',3000);
}).catch(()=>{$('estadoPython').textContent='🐍 Python no cargó';});

const cv=$('juego'),ctx=cv.getContext('2d'),COLS=16,FILAS=12,CELDA=40;
let serpiente,dir,dirNueva,comidas,indice,vidas,timer,ejercicio,pausado=false;
let poderes=[],pasos=0,pandaEnPaso=-1,estrellaEnPaso=-1;
let escudoActivo=false,escudoPendiente=false,lentoHasta=0;
function celdaLibre(){
const prohibidas=new Set();
for(let i=0;i<=4;i++)prohibidas.add((serpiente[0].x+dir.x*i)+','+(serpiente[0].y+dir.y*i));
while(true){const c={x:Math.floor(Math.random()*COLS),y:Math.floor(Math.random()*FILAS)};
if(!serpiente.some(s=>s.x===c.x&&s.y===c.y)&&!comidas.some(s=>s.x===c.x&&s.y===c.y)&&!poderes.some(s=>s.x===c.x&&s.y===c.y)&&!prohibidas.has(c.x+','+c.y))return c;}
}
function reiniciarTimer(){
clearInterval(timer);
timer=setInterval(mover,Date.now()<lentoHasta?440:220);
}
function iniciarEjercicio(){
if(progreso.ejercicio>=NIVELES[progreso.nivel].ejercicios.length)progreso.ejercicio=0;
ejercicio=NIVELES[progreso.nivel].ejercicios[progreso.ejercicio];
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};
vidas=3;comidas=[];poderes=[];pasos=0;lentoHasta=0;
escudoActivo=escudoPendiente;escudoPendiente=false;
pandaEnPaso=15+Math.floor(Math.random()*45);
const dado=1+Math.floor(Math.random()*20);
estrellaEnPaso=dado>=10?15+Math.floor(Math.random()*45):-1;
$('tituloNivel').textContent=NIVELES[progreso.nivel].nombre+' ('+(progreso.ejercicio+1)+'/'+NIVELES[progreso.nivel].ejercicios.length+')';
$('mision').textContent='🎯 '+ejercicio.mision;
$('salida').textContent='';
if(ejercicio.solo){
indice=ejercicio.tokens.length;pausado=true;
$('tipeo').style.display='flex';$('txtTipeo').value='';$('txtTipeo').focus();
$('cajaCodigo').textContent='# sin ayuda, tiéalo de cero';
$('vidas').textContent='✍️';$('siguiente').textContent='Solo tipeo';
$('escudo').textContent=escudoActivo?'🛡️':'';
}else{
indice=0;pausado=false;$('tipeo').style.display='none';
ejercicio.tokens.forEach((t,i)=>{const c=celdaLibre();comidas.push({x:c.x,y:c.y,token:t,orden:i});});
pintarCaja();
}
$('btnPausa').textContent=pausado?'▶':'⏸';
pintarNiveles();
reiniciarTimer();dibujar();
}
function codigoArmado(){
return ejercicio.tokens.slice(0,indice)
.map(t=>t==='⏎'?'\n':t==='⇥'?'    ':t).join(' ')
.replace(/ ([(),:\[\]])/g,'$1').replace(/([(]) /g,'$1').replace(/\n /g,'\n');
}
function pintarCaja(){
const caja=$('cajaCodigo');
caja.textContent=(codigoArmado()||'# tu código se arma aquí').replace(/\n/g,' ⏎ ');
caja.scrollLeft=caja.scrollWidth;
$('vidas').textContent='❤️'.repeat(vidas);
$('escudo').textContent=escudoActivo?'🛡️ escudo':'';
$('siguiente').textContent=indice<ejercicio.tokens.length?'Siguiente: '+ejercicio.tokens[indice]:'¡Completo! Ejecutando...';
}
function perderVida(){
if(escudoActivo){escudoActivo=false;sonidoPoder();
$('salida').textContent='🛡️ ¡El escudo te salvó!';pintarCaja();return false;}
vidas--;sonidoError();pintarCaja();
return vidas<=0;
}
function mover(){
if(pausado)return;
dir=dirNueva;pasos++;
if(pasos===pandaEnPaso){const c=celdaLibre();poderes.push({x:c.x,y:c.y,tipo:'panda',expira:Date.now()+8000});}
if(pasos===estrellaEnPaso){const c=celdaLibre();poderes.push({x:c.x,y:c.y,tipo:'estrella',expira:Date.now()+8000});}
poderes=poderes.filter(p=>Date.now()<p.expira);
if(lentoHasta&&Date.now()>=lentoHasta){lentoHasta=0;reiniciarTimer();}
const cabeza={x:serpiente[0].x+dir.x,y:serpiente[0].y+dir.y};
if(cabeza.x<0||cabeza.y<0||cabeza.x>=COLS||cabeza.y>=FILAS||serpiente.some(s=>s.x===cabeza.x&&s.y===cabeza.y)){
if(perderVida()){alert('Te estrellaste. Otra vez.');iniciarEjercicio();return;}
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};dibujar();return;
}
serpiente.unshift(cabeza);
let crecio=false;
const ip=poderes.findIndex(p=>p.x===cabeza.x&&p.y===cabeza.y);
if(ip>=0){
const p=poderes.splice(ip,1)[0];sonidoPoder();crecio=true;
if(p.tipo==='panda'){vidas++;$('salida').textContent='🐼 ¡Panda! +1 vida';}
if(p.tipo==='estrella'){lentoHasta=Date.now()+10000;reiniciarTimer();
$('salida').textContent='⭐ ¡Estrella! Tiempo lento 10 seg';}
pintarCaja();
}
const i=comidas.findIndex(c=>c.x===cabeza.x&&c.y===cabeza.y);
if(i>=0){
if(comidas[i].orden===indice){indice++;comidas.splice(i,1);sonidoComer();crecio=true;
if(indice>=ejercicio.tokens.length)setTimeout(ejecutar,350);}
else{const c=celdaLibre();comidas[i].x=c.x;comidas[i].y=c.y;
if(perderVida()){alert('Ese pedazo no iba. Otra vez.');iniciarEjercicio();return;}}
pintarCaja();
}
if(!crecio)serpiente.pop();
dibujar();
}
function dibujarFondo(){
const f=fondo();
ctx.fillStyle=f.base;ctx.fillRect(0,0,cv.width,cv.height);
ctx.strokeStyle=f.linea;ctx.fillStyle=f.linea;ctx.lineWidth=1;
const tipo=progreso.fondo||'cuadricula';
if(tipo==='cuadricula'||tipo==='papel'){
for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*CELDA,0);ctx.lineTo(x*CELDA,cv.height);ctx.stroke();}
for(let y=0;y<=FILAS;y++){ctx.beginPath();ctx.moveTo(0,y*CELDA);ctx.lineTo(cv.width,y*CELDA);ctx.stroke();}
}else if(tipo==='puntos'){
for(let x=0;x<COLS;x++)for(let y=0;y<FILAS;y++){ctx.beginPath();ctx.arc(x*CELDA+20,y*CELDA+20,2,0,7);ctx.fill();}
}else if(tipo==='estrellas'){
for(let i=0;i<70;i++){const x=(i*97)%cv.width,y=(i*57)%cv.height;ctx.fillRect(x,y,2,2);}
}else if(tipo==='cancha'){
for(let x=0;x<COLS;x+=2){ctx.fillStyle='rgba(255,255,255,.06)';ctx.fillRect(x*CELDA,0,CELDA,cv.height);}
ctx.strokeStyle=f.linea;ctx.lineWidth=3;
ctx.beginPath();ctx.arc(cv.width/2,cv.height/2,70,0,7);ctx.stroke();
ctx.beginPath();ctx.moveTo(cv.width/2,0);ctx.lineTo(cv.width/2,cv.height);ctx.stroke();
}
}
function dibujar(){
dibujarFondo();
ctx.font='bold 15px Arial';ctx.textAlign='center';
comidas.forEach(c=>{
ctx.fillStyle=c.orden===indice?tema().siguiente:'#888';
ctx.beginPath();ctx.roundRect(c.x*CELDA+2,c.y*CELDA+8,CELDA-4,24,8);ctx.fill();
ctx.fillStyle='#000';ctx.fillText(c.token,c.x*CELDA+CELDA/2,c.y*CELDA+25);
});
ctx.font='26px Arial';
poderes.forEach(p=>{
if(p.expira-Date.now()<2000&&Math.floor(Date.now()/250)%2)return;
ctx.fillText(p.tipo==='panda'?'🐼':'⭐',p.x*CELDA+CELDA/2,p.y*CELDA+30);
});
dibujarSerpiente();
}
// Serpiente como la del ícono: tubo continuo, franjas naranjas,
// cabeza grande, ojos rojos y cejas bajas. La lógica sigue por cuadros.
function dibujarSerpiente(){
const p=serpiente.map(s=>({x:s.x*CELDA+20,y:s.y*CELDA+20}));
ctx.lineCap='round';ctx.lineJoin='round';
// sombra
ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=30;
ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q.x,q.y+4):ctx.moveTo(q.x,q.y+4));ctx.stroke();
// cuerpo, de la cola a la cabeza, afinándose hacia la cola
for(let i=p.length-1;i>0;i--){
ctx.strokeStyle=i%3===0?'#ff9100':tema().colores[0];
ctx.lineWidth=30-(i/p.length)*12;
ctx.beginPath();ctx.moveTo(p[i].x,p[i].y);ctx.lineTo(p[i-1].x,p[i-1].y);ctx.stroke();
}
// brillo 3D
ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=8;
ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q.x-5,q.y-7):ctx.moveTo(q.x-5,q.y-7));ctx.stroke();
// cabeza grande
const c=p[0];
ctx.fillStyle=tema().colores[0];
ctx.beginPath();ctx.arc(c.x,c.y,19,0,7);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.4)';
ctx.beginPath();ctx.ellipse(c.x-6,c.y-9,8,5,-.6,0,7);ctx.fill();
// ojos rojos no tan amigables
const px=dir.y,py=dir.x;
[-1,1].forEach(lado=>{
const ex=c.x+dir.x*6+px*8*lado,ey=c.y+dir.y*6+py*8*lado;
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex,ey,6,0,7);ctx.fill();
ctx.fillStyle='red';ctx.beginPath();ctx.arc(ex+dir.x*2,ey+dir.y*2,3.5,0,7);ctx.fill();
ctx.strokeStyle='#5d4037';ctx.lineWidth=3;
ctx.beginPath();ctx.moveTo(ex-px*5*lado-dir.x*4,ey-py*5*lado-dir.y*4);
ctx.lineTo(ex+px*4*lado+dir.x*3,ey+py*4*lado+dir.y*3);ctx.stroke();
});
// sonrisa de cazadora
ctx.strokeStyle='#5d4037';ctx.lineWidth=3;
ctx.beginPath();ctx.arc(c.x+dir.x*10,c.y+dir.y*10,7,0,7);ctx.stroke();
if(escudoActivo){ctx.strokeStyle='#4fc3f7';ctx.lineWidth=3;
ctx.beginPath();ctx.arc(c.x,c.y,24,0,7);ctx.stroke();}
}
function alternarPausa(){
pausado=!pausado;
$('btnPausa').textContent=pausado?'▶':'⏸';
if(pausado){dibujar();ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,cv.width,cv.height);
ctx.fillStyle='#ffd600';ctx.font='bold 40px Arial';ctx.textAlign='center';
ctx.fillText('PAUSA',cv.width/2,cv.height/2);}
}
$('btnPausa').onclick=alternarPausa;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!pausado)alternarPausa();});
function girar(x,y){if(dir.x!==-x||dir.y!==-y)dirNueva={x,y};}
document.addEventListener('keydown',e=>{
if(e.target.tagName==='TEXTAREA'){
// Enter baja de línea. Espacio revisa nomás si el código ya está completo,
// si no, se escribe como espacio normal (import pandas, Hola Mundo)
if(e.key===' '&&normalizar($('txtTipeo').value)===normalizar(codigoArmado())){
e.preventDefault();$('btnRevisar').click();
}
return;
}
const k=e.key.toLowerCase();
if(k==='arrowup'||k==='w'){girar(0,-1);e.preventDefault();}
if(k==='arrowdown'||k==='s'){girar(0,1);e.preventDefault();}
if(k==='arrowleft'||k==='a'){girar(-1,0);e.preventDefault();}
if(k==='arrowright'||k==='d'){girar(1,0);e.preventDefault();}
// En el juego, espacio es pausa / play
if(k===' '||k==='p'){alternarPausa();e.preventDefault();}
if(k==='enter')ejecutar();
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
async function ejecutar(){
if(ejercicio.solo){$('salida').textContent='Este es solo tipeo, pica REVISAR.';return;}
if(indice<ejercicio.tokens.length){$('salida').textContent='Te faltan pedazos. Sigue comiendo.';return;}
if(!pyodide){$('salida').textContent='Cargando Python...';await pyodideListo;}
if(progreso.nivel>=5&&!pyodide._pandas){
$('salida').textContent='🐼 Cargando pandas...';
await pyodide.loadPackage('pandas');
pyodide.FS.writeFile('ventas.csv','pais,ventas\nMexico,100\nPeru,200\nMexico,300\nChile,150\n');
pyodide._pandas=true;
}
let salida='';pyodide.setStdout({batched:s=>salida+=s+'\n'});
try{
await pyodide.runPythonAsync(codigoArmado());
let tabla='';
try{tabla=await pyodide.runPythonAsync("'df' in globals() and df.to_string() or ''");}catch(e){}
$('salida').textContent=(salida||'(no imprimió nada)')+(tabla?'\n'+tabla+'\n':'');
if(salida.trim()===ejercicio.espera){
sonidoAcierto();
$('salida').textContent+='\n✅ ¡Correcto! Ahora tiéalo tú.';
pausado=true;$('btnPausa').textContent='▶';
$('tipeo').style.display='flex';
$('txtTipeo').value='';$('txtTipeo').focus();
}else{sonidoError();$('salida').textContent+='\n❌ Se esperaba: '+ejercicio.espera;}
}catch(err){sonidoError();$('salida').textContent='❌ '+err.message.split('\n').slice(-2).join('\n');}
}
function normalizar(s){return s.replace(/\s+/g,'');}
$('btnRevisar').onclick=()=>{
if(normalizar($('txtTipeo').value)!==normalizar(codigoArmado())){
sonidoError();$('salida').textContent='❌ Casi. Compáralo con la caja de abajo.';return;
}
sonidoAcierto();
escudoPendiente=vidas>=1;
progreso.ejercicio++;
if(progreso.ejercicio>=NIVELES[progreso.nivel].ejercicios.length){
if(!progreso.hechos.includes(progreso.nivel))progreso.hechos.push(progreso.nivel);
progreso.nivel=Math.min(progreso.nivel+1,NIVELES.length-1);progreso.ejercicio=0;
alert('¡Nivel pasado! 🐍');
}
guardar();iniciarEjercicio();
};
function pintarNiveles(){
$('niveles').innerHTML='';
NIVELES.forEach((n,i)=>{
const b=document.createElement('button');b.textContent=i+1;
if(progreso.hechos.includes(i))b.className='hecho';
if(i===progreso.nivel)b.className+=' activo';
b.onclick=()=>{progreso.nivel=i;progreso.ejercicio=0;guardar();iniciarEjercicio();};
$('niveles').appendChild(b);
});
}
llenarSelectores();
iniciarEjercicio();
