// PYTHON DATA QUEST - 5 niveles engordados: guiado, mezclado y solo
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
E('SOLO: recorre [5, 6] e imprime cada uno',['numeros','=','[','5',',','6',']','⏎','for','n','in','numeros',':','⏎','⇥','print','(','n',')'],'5\n6',true)]}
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
// Devuelve tema elegido
function tema(){return TEMAS[progreso.tema]||TEMAS.clasico;}
// Devuelve fondo elegido
function fondo(){return FONDOS[progreso.fondo]||FONDOS.cuadricula;}
// Llena selectores tema fondo
function llenarSelectores(){
const st=$('selTema'),sf=$('selFondo');st.innerHTML='';sf.innerHTML='';
Object.keys(TEMAS).forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=TEMAS[k].nombre;st.appendChild(o);});
Object.keys(FONDOS).forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=FONDOS[k].nombre;sf.appendChild(o);});
st.value=progreso.tema||'clasico';sf.value=progreso.fondo||'cuadricula';
st.onchange=()=>{progreso.tema=st.value;guardar();dibujar();};
sf.onchange=()=>{progreso.fondo=sf.value;guardar();dibujar();};
}

let audioCtx=null;
// Reproduce un tono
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
// Sonido al comer
function sonidoComer(){tono(880,.05);}
// Sonido de error
function sonidoError(){tono(160,.12,'sawtooth');}
// Sonido de acierto
function sonidoAcierto(){[659,880].forEach((f,i)=>tono(f,.07,'square',i*.06));}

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
// Guarda progreso local nube
function guardar(){
localStorage.setItem('pdq_progreso',JSON.stringify(progreso));
if(usuario&&db)db.collection('progreso').doc(usuario.uid).set({pythonDataQuest:progreso},{merge:true}).catch(()=>{});
}

const cv=$('juego'),ctx=cv.getContext('2d'),COLS=16,FILAS=12,CELDA=40;
let serpiente,dir,dirNueva,comidas,indice,vidas,timer,ejercicio,pausado=false;
// Busca celda sin ocupar
function celdaLibre(){
const prohibidas=new Set();
for(let i=0;i<=4;i++)prohibidas.add((serpiente[0].x+dir.x*i)+','+(serpiente[0].y+dir.y*i));
while(true){const c={x:Math.floor(Math.random()*COLS),y:Math.floor(Math.random()*FILAS)};
if(!serpiente.some(s=>s.x===c.x&&s.y===c.y)&&!comidas.some(s=>s.x===c.x&&s.y===c.y)&&!prohibidas.has(c.x+','+c.y))return c;}
}
// Prepara ejercicio actual
function iniciarEjercicio(){
if(progreso.ejercicio>=NIVELES[progreso.nivel].ejercicios.length)progreso.ejercicio=0;
ejercicio=NIVELES[progreso.nivel].ejercicios[progreso.ejercicio];
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};
vidas=3;comidas=[];
$('tituloNivel').textContent=NIVELES[progreso.nivel].nombre+' ('+(progreso.ejercicio+1)+'/'+NIVELES[progreso.nivel].ejercicios.length+')';
$('mision').textContent='🎯 '+ejercicio.mision;
$('salida').textContent='';
if(ejercicio.solo){
indice=ejercicio.tokens.length;pausado=true;
$('tipeo').style.display='flex';$('txtTipeo').value='';$('txtTipeo').focus();
$('cajaCodigo').textContent='# sin ayuda, tiéalo de cero';
$('vidas').textContent='✍️';$('siguiente').textContent='Solo tipeo';
}else{
indice=0;pausado=false;$('tipeo').style.display='none';
ejercicio.tokens.forEach((t,i)=>{const c=celdaLibre();comidas.push({x:c.x,y:c.y,token:t,orden:i});});
pintarCaja();
}
$('btnPausa').textContent=pausado?'▶':'⏸';
pintarNiveles();
clearInterval(timer);timer=setInterval(mover,220);dibujar();
}
// Junta pedazos comidos
function codigoArmado(){
return ejercicio.tokens.slice(0,indice)
.map(t=>t==='⏎'?'\n':t==='⇥'?'    ':t).join(' ')
.replace(/ ([(),:\[\]])/g,'$1').replace(/([(]) /g,'$1').replace(/\n /g,'\n');
}
// Actualiza caja y HUD
function pintarCaja(){
const caja=$('cajaCodigo');
caja.textContent=(codigoArmado()||'# tu código se arma aquí').replace(/\n/g,' ⏎ ');
caja.scrollLeft=caja.scrollWidth;
$('vidas').textContent='❤️'.repeat(vidas);
$('siguiente').textContent=indice<ejercicio.tokens.length?'Siguiente: '+ejercicio.tokens[indice]:'¡Completo! Ejecutando...';
}
// Mueve serpiente un paso
function mover(){
if(pausado)return;
dir=dirNueva;
const cabeza={x:serpiente[0].x+dir.x,y:serpiente[0].y+dir.y};
if(cabeza.x<0||cabeza.y<0||cabeza.x>=COLS||cabeza.y>=FILAS||serpiente.some(s=>s.x===cabeza.x&&s.y===cabeza.y)){
vidas--;sonidoError();pintarCaja();
if(vidas<=0){alert('Te estrellaste. Otra vez.');iniciarEjercicio();return;}
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};dibujar();return;
}
serpiente.unshift(cabeza);
const i=comidas.findIndex(c=>c.x===cabeza.x&&c.y===cabeza.y);
if(i>=0){
if(comidas[i].orden===indice){indice++;comidas.splice(i,1);sonidoComer();
if(indice>=ejercicio.tokens.length)setTimeout(ejecutar,350);}
else{vidas--;sonidoError();const c=celdaLibre();comidas[i].x=c.x;comidas[i].y=c.y;
if(vidas<=0){alert('Ese pedazo no iba. Otra vez.');iniciarEjercicio();return;}}
pintarCaja();
}else serpiente.pop();
dibujar();
}
// Dibuja fondo del tablero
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
// Dibuja serpiente y pedazos
function dibujar(){
dibujarFondo();
ctx.font='bold 15px Arial';ctx.textAlign='center';
comidas.forEach(c=>{
ctx.fillStyle=c.orden===indice?tema().siguiente:'#888';
ctx.beginPath();ctx.roundRect(c.x*CELDA+2,c.y*CELDA+8,CELDA-4,24,8);ctx.fill();
ctx.fillStyle='#000';ctx.fillText(c.token,c.x*CELDA+CELDA/2,c.y*CELDA+25);
});
serpiente.forEach((s,i)=>{
ctx.fillStyle=tema().colores[i%tema().colores.length];
ctx.beginPath();ctx.roundRect(s.x*CELDA+3,s.y*CELDA+3,CELDA-6,CELDA-6,12);ctx.fill();
if(i===0){ctx.fillStyle=tema().ojos;
const ex=s.x*CELDA+CELDA/2+dir.x*8,ey=s.y*CELDA+CELDA/2+dir.y*8;
[[-8,-8],[8,8]].forEach(o=>{ctx.beginPath();ctx.arc(ex+(dir.y?o[0]:0),ey+(dir.x?o[1]:0),4,0,7);ctx.fill();});}
});
}
// Pausa o reanuda juego
function alternarPausa(){
pausado=!pausado;
$('btnPausa').textContent=pausado?'▶':'⏸';
if(pausado){dibujar();ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,cv.width,cv.height);
ctx.fillStyle='#ffd600';ctx.font='bold 40px Arial';ctx.textAlign='center';
ctx.fillText('PAUSA',cv.width/2,cv.height/2);}
}
$('btnPausa').onclick=alternarPausa;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!pausado)alternarPausa();});
// Cambia dirección serpiente
function girar(x,y){if(dir.x!==-x||dir.y!==-y)dirNueva={x,y};}
document.addEventListener('keydown',e=>{
if(e.target.tagName==='TEXTAREA'){
if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('btnRevisar').click();}
return;
}
const k=e.key.toLowerCase();
if(k==='arrowup'||k==='w'){girar(0,-1);e.preventDefault();}
if(k==='arrowdown'||k==='s'){girar(0,1);e.preventDefault();}
if(k==='arrowleft'||k==='a'){girar(-1,0);e.preventDefault();}
if(k==='arrowright'||k==='d'){girar(1,0);e.preventDefault();}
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
let pyodide=null;
// Corre código en Python
async function ejecutar(){
if(ejercicio.solo){$('salida').textContent='Este es solo tipeo, pica REVISAR.';return;}
if(indice<ejercicio.tokens.length){$('salida').textContent='Te faltan pedazos. Sigue comiendo.';return;}
$('salida').textContent='Cargando Python...';
if(!pyodide)pyodide=await loadPyodide();
let salida='';pyodide.setStdout({batched:s=>salida+=s+'\n'});
try{
await pyodide.runPythonAsync(codigoArmado());
$('salida').textContent=salida||'(no imprimió nada)';
if(salida.trim()===ejercicio.espera){
sonidoAcierto();
$('salida').textContent+='\n✅ ¡Correcto! Ahora tiéalo tú.';
pausado=true;$('btnPausa').textContent='▶';
$('tipeo').style.display='flex';
$('txtTipeo').value='';$('txtTipeo').focus();
}else{sonidoError();$('salida').textContent+='\n❌ Se esperaba: '+ejercicio.espera;}
}catch(err){sonidoError();$('salida').textContent='❌ '+err.message.split('\n').slice(-2).join('\n');}
}
// Quita espacios para comparar
function normalizar(s){return s.replace(/\s+/g,' ').replace(/ ([(),:\[\]])/g,'$1').trim();}
$('btnRevisar').onclick=()=>{
if(normalizar($('txtTipeo').value)!==normalizar(codigoArmado())){
sonidoError();$('salida').textContent='❌ Casi. Compáralo con la caja de abajo.';return;
}
sonidoAcierto();
progreso.ejercicio++;
if(progreso.ejercicio>=NIVELES[progreso.nivel].ejercicios.length){
if(!progreso.hechos.includes(progreso.nivel))progreso.hechos.push(progreso.nivel);
progreso.nivel=Math.min(progreso.nivel+1,NIVELES.length-1);progreso.ejercicio=0;
alert('¡Nivel pasado! 🐍');
}
guardar();iniciarEjercicio();
};
// Dibuja botones de niveles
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
