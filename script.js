// PYTHON DATA QUEST - 5 niveles
// Base: progreso y Firebase de SQL Journey, vidas y niveles cortos de Inkto.
// Jueguito, tipeo, jueguito, tipeo. Enter ejecuta en Python real (Pyodide).
const $=id=>document.getElementById(id);
const NIVELES=[
{nombre:'1. Hola Mundo',ejercicios:[
{mision:'Imprime Hola Mundo',tokens:['print','(',"'Hola Mundo'",')'],espera:'Hola Mundo'},
{mision:'Imprime un número, sin comillas',tokens:['print','(','2026',')'],espera:'2026'}]},
{nombre:'2. Variables',ejercicios:[
{mision:'Guarda x = 5 e imprímela',tokens:['x','=','5','⏎','print','(','x',')'],espera:'5'},
{mision:'Precio por cantidad',tokens:['precio','=','50','⏎','cantidad','=','3','⏎','print','(','precio','*','cantidad',')'],espera:'150'}]},
{nombre:'3. Listas',ejercicios:[
{mision:'Crea la lista ventas e imprímela',tokens:['ventas','=','[','100',',','200',']','⏎','print','(','ventas',')'],espera:'[100, 200]'},
{mision:'Imprime el primer elemento',tokens:['ventas','=','[','100',',','200',']','⏎','print','(','ventas','[','0',']',')'],espera:'100'}]},
{nombre:'4. Condicional',ejercicios:[
{mision:'Si ventas > 100 imprime bien',tokens:['ventas','=','150','⏎','if','ventas','>','100',':','⏎','⇥','print','(',"'bien'",')'],espera:'bien'}]},
{nombre:'5. Ciclo',ejercicios:[
{mision:'Recorre la lista e imprime cada venta',tokens:['ventas','=','[','100',',','200',']','⏎','for','v','in','ventas',':','⏎','⇥','print','(','v',')'],espera:'100\n200'}]}
];

// Temas estilo slither.io
const TEMAS={
clasico:{nombre:'🟡 Clásico',tablero:'#1a1a2e',colores:['#ffd600'],ojos:'red',siguiente:'#00e5ff'},
python:{nombre:'🐍 Python',tablero:'#10243e',colores:['#ffd43b','#306998'],ojos:'#fff',siguiente:'#ffd43b'},
arcoiris:{nombre:'🌈 Arcoíris',tablero:'#111111',colores:['#ff1744','#ff9100','#ffea00','#00e676','#2979ff','#d500f9'],ojos:'#000',siguiente:'#ffffff'},
caramelo:{nombre:'🍬 Caramelo',tablero:'#fff0f6',colores:['#ff8fab','#8affd1','#c8a2ff'],ojos:'#333',siguiente:'#ff4081'},
nokia:{nombre:'📟 Nokia',tablero:'#9bbc0f',colores:['#0f380f'],ojos:'#9bbc0f',siguiente:'#306230'}
};
function tema(){return TEMAS[progreso.tema]||TEMAS.clasico;}
function pintarTemas(){
$('temas').innerHTML='';
Object.keys(TEMAS).forEach(k=>{
const b=document.createElement('button');b.textContent=TEMAS[k].nombre;
if((progreso.tema||'clasico')===k)b.className='activo';
b.onclick=()=>{progreso.tema=k;guardar();pintarTemas();dibujar();};
$('temas').appendChild(b);
});
}

// Progreso local + Firebase, mismo proyecto que SQL Journey, campo aparte
let progreso=JSON.parse(localStorage.getItem('pdq_progreso')||'{"hechos":[],"nivel":0,"ejercicio":0,"tema":"clasico"}');
const firebaseConfig={apiKey:"AIzaSyDLoXuNOGleHk6xwMpGMAkzBIL3H6qS6oc",authDomain:"sql-journey-7b207.firebaseapp.com",projectId:"sql-journey-7b207",storageBucket:"sql-journey-7b207.firebasestorage.app",messagingSenderId:"871790996919",appId:"1:871790996919:web:97392da49ca11b9e60cc32"};
let auth=null,db=null,usuario=null;
try{
firebase.initializeApp(firebaseConfig);auth=firebase.auth();db=firebase.firestore();
auth.onAuthStateChanged(async u=>{
usuario=u;$('btnLogin').textContent=u?'✅ '+u.displayName.split(' ')[0]:'🔑 ENTRAR CON GOOGLE';
if(u){const d=await db.collection('progreso').doc(u.uid).get();
if(d.exists&&d.data().pythonDataQuest){progreso=d.data().pythonDataQuest;pintarTemas();iniciarEjercicio();}}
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

// Serpiente con canvas, sin PNG
const cv=$('juego'),ctx=cv.getContext('2d'),COLS=16,FILAS=12,CELDA=40;
let serpiente,dir,dirNueva,comidas,indice,vidas,timer,ejercicio,pausado=false;
function celdaLibre(){
while(true){const c={x:Math.floor(Math.random()*COLS),y:Math.floor(Math.random()*FILAS)};
if(!serpiente.some(s=>s.x===c.x&&s.y===c.y)&&!comidas.some(s=>s.x===c.x&&s.y===c.y))return c;}
}
function iniciarEjercicio(){
ejercicio=NIVELES[progreso.nivel].ejercicios[progreso.ejercicio];
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};
indice=0;vidas=3;pausado=false;$('btnPausa').textContent='⏸️ PAUSA';
$('tipeo').style.display='none';comidas=[];
ejercicio.tokens.forEach((t,i)=>{const c=celdaLibre();comidas.push({x:c.x,y:c.y,token:t,orden:i});});
$('tituloNivel').textContent=NIVELES[progreso.nivel].nombre;
$('mision').textContent='🎯 '+ejercicio.mision;
$('salida').textContent='';pintarCaja();pintarNiveles();
clearInterval(timer);timer=setInterval(mover,220);dibujar();
}
function codigoArmado(){
return ejercicio.tokens.slice(0,indice)
.map(t=>t==='⏎'?'\n':t==='⇥'?'    ':t).join(' ')
.replace(/ ([(),:\[\]])/g,'$1').replace(/([(]) /g,'$1').replace(/\n /g,'\n');
}
function pintarCaja(){
$('cajaCodigo').textContent=codigoArmado()||'# tu código se arma aquí';
$('vidas').textContent='❤️'.repeat(vidas);
$('siguiente').textContent=indice<ejercicio.tokens.length?'Siguiente: '+ejercicio.tokens[indice]:'¡Completo! Enter ▶️';
}
function mover(){
if(pausado)return;
dir=dirNueva;
const cabeza={x:serpiente[0].x+dir.x,y:serpiente[0].y+dir.y};
if(cabeza.x<0||cabeza.y<0||cabeza.x>=COLS||cabeza.y>=FILAS||serpiente.some(s=>s.x===cabeza.x&&s.y===cabeza.y)){
vidas--;pintarCaja();
if(vidas<=0){alert('Te estrellaste. Otra vez.');iniciarEjercicio();return;}
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};dibujar();return;
}
serpiente.unshift(cabeza);
const i=comidas.findIndex(c=>c.x===cabeza.x&&c.y===cabeza.y);
if(i>=0){
if(comidas[i].orden===indice){indice++;comidas.splice(i,1);}
else{vidas--;const c=celdaLibre();comidas[i].x=c.x;comidas[i].y=c.y;
if(vidas<=0){alert('Ese pedazo no iba. Otra vez.');iniciarEjercicio();return;}}
pintarCaja();
}else serpiente.pop();
dibujar();
}
function dibujar(){
ctx.fillStyle=tema().tablero;ctx.fillRect(0,0,cv.width,cv.height);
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

// Pausa: botón, espacio, y sola si te sales de la pestaña
function alternarPausa(){
pausado=!pausado;
$('btnPausa').textContent=pausado?'▶️ SEGUIR':'⏸️ PAUSA';
if(pausado){dibujar();ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,cv.width,cv.height);
ctx.fillStyle='#ffd600';ctx.font='bold 40px Arial';ctx.textAlign='center';
ctx.fillText('PAUSA',cv.width/2,cv.height/2);}
}
$('btnPausa').onclick=alternarPausa;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!pausado)alternarPausa();});

// Flechas, WASD, deslizar y botones
function girar(x,y){if(dir.x!==-x||dir.y!==-y)dirNueva={x,y};}
document.addEventListener('keydown',e=>{
if(e.target.tagName==='TEXTAREA')return;
const k=e.key.toLowerCase();
if(k==='arrowup'||k==='w'){girar(0,-1);e.preventDefault();}
if(k==='arrowdown'||k==='s'){girar(0,1);e.preventDefault();}
if(k==='arrowleft'||k==='a'){girar(-1,0);e.preventDefault();}
if(k==='arrowright'||k==='d'){girar(1,0);e.preventDefault();}
if(k===' '){alternarPausa();e.preventDefault();}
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

// Python de verdad, y luego a tipear
let pyodide=null;
async function ejecutar(){
if(indice<ejercicio.tokens.length){$('salida').textContent='Te faltan pedazos. Sigue comiendo.';return;}
$('salida').textContent='Cargando Python...';
if(!pyodide)pyodide=await loadPyodide();
let salida='';pyodide.setStdout({batched:s=>salida+=s+'\n'});
try{
await pyodide.runPythonAsync(codigoArmado());
$('salida').textContent=salida||'(no imprimió nada)';
if(salida.trim()===ejercicio.espera){
$('salida').textContent+='\n✅ ¡Correcto! Ahora tiéalo tú.';
pausado=true;$('tipeo').style.display='block';
$('txtTipeo').value='';$('txtTipeo').focus();
}else $('salida').textContent+='\n❌ Se esperaba: '+ejercicio.espera;
}catch(err){$('salida').textContent='❌ '+err.message.split('\n').slice(-2).join('\n');}
}
$('btnEjecutar').onclick=ejecutar;
function normalizar(s){return s.replace(/\s+/g,' ').replace(/ ([(),:\[\]])/g,'$1').trim();}
$('btnRevisar').onclick=()=>{
if(normalizar($('txtTipeo').value)!==normalizar(codigoArmado())){
$('salida').textContent='❌ Casi. Compáralo con la caja de arriba.';return;
}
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
pintarTemas();
iniciarEjercicio();
