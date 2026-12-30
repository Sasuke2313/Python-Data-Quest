// ---------- 🌴 LA JUNGLA BAJA: proyectos, prueba técnica disfrazada ----------
// 7 proyectos: 2 de 3 rondas, 3 de 5 rondas, 2 de 7 rondas
// Ganas el proyecto ganando la mayoría de rondas contra la máquina
// Cierre predeterminado: 🧱 bloques (amigable, rondas cortas)

const PROYECTOS_BAJA=[
{nombre:'1. La tienda del rio',cliente:'Una tienda quiere saber si el rio le conviene.',rondas:[
E('R1 Carga cacerias.csv en df y muestra cuántas filas trae',T("import pandas as pd⏎df=pd.read_csv('cacerias.csv')⏎print(len(df))"),''),
E('R2 Filtra solo el rio y guárdalo en rio',T("rio=df[df['territorio']=='rio']⏎print(len(rio))"),''),
E('R3 ¿Cuántas presas suma el rio? Muestra el total',T("print(rio['presas'].sum())"),''),
]},
{nombre:'2. El promedio del cazador',cliente:'Un cazador quiere saber si caza arriba del promedio.',rondas:[
E('R1 Carga cacerias.csv y muestra el promedio de presas',T("import pandas as pd⏎df=pd.read_csv('cacerias.csv')⏎print(df['presas'].mean())"),''),
E('R2 Filtra cacerías con presas mayores a 12',T("buenas=df[df['presas']>12]⏎print(len(buenas))"),''),
E('R3 Muestra la cacería más grande',T("print(df['presas'].max())"),''),
]},
{nombre:'3. Qué territorio vende más',cliente:'El jefe quiere el ranking de territorios.',rondas:[
E('R1 Carga cacerias.csv y muestra las primeras 3 filas',T("import pandas as pd⏎df=pd.read_csv('cacerias.csv')⏎print(df.head(3))"),''),
E('R2 Agrupa por territorio y suma presas en total',T("total=df.groupby('territorio')['presas'].sum()⏎print(total)"),''),
E('R3 Ordena total de mayor a menor',T("print(total.sort_values(ascending=False))"),''),
E('R4 ¿Cuánto suma todo junto? Muestra total.sum()',T("print(total.sum())"),''),
E('R5 Muestra el promedio por territorio',T("print(df.groupby('territorio')['presas'].mean())"),''),
]},
{nombre:'4. Selva contra pantano',cliente:'Dos socios discuten qué territorio rinde más.',rondas:[
E('R1 Carga cacerias.csv y filtra la selva en selva',T("import pandas as pd⏎df=pd.read_csv('cacerias.csv')⏎selva=df[df['territorio']=='selva']"),''),
E('R2 Muestra cuánto suma la selva',T("print(selva['presas'].sum())"),''),
E('R3 Filtra el pantano y muestra cuánto suma',T("pantano=df[df['territorio']=='pantano']⏎print(pantano['presas'].sum())"),''),
E('R4 En la selva, filtra presas mayores a 10',T("print(len(selva[selva['presas']>10]))"),''),
E('R5 Muestra el promedio de la selva',T("print(selva['presas'].mean())"),''),
]},
{nombre:'5. El esfuerzo no miente',cliente:'Quieren saber dónde se trabaja más.',rondas:[
E('R1 Carga esfuerzo.csv en df y muestra cuántas filas trae',T("import pandas as pd⏎df=pd.read_csv('esfuerzo.csv')⏎print(len(df))"),''),
E('R2 Muestra el esfuerzo total',T("print(df['esfuerzo'].sum())"),''),
E('R3 Agrupa por territorio y suma esfuerzo',T("print(df.groupby('territorio')['esfuerzo'].sum())"),''),
E('R4 Filtra esfuerzo mayor a 6 y cuenta',T("print(len(df[df['esfuerzo']>6]))"),''),
E('R5 Muestra el esfuerzo promedio',T("print(df['esfuerzo'].mean())"),''),
]},
{nombre:'6. Auditoría de cacerías',cliente:'Auditoría: nada de números inventados.',rondas:[
E('R1 Carga cacerias.csv y muestra las columnas',T("import pandas as pd⏎df=pd.read_csv('cacerias.csv')⏎print(df.columns)"),''),
E('R2 Cuenta cacerías por territorio',T("print(df['territorio'].value_counts())"),''),
E('R3 Muestra la cacería más chica',T("print(df['presas'].min())"),''),
E('R4 Filtra presas menores a 8',T("chicas=df[df['presas']<8]⏎print(len(chicas))"),''),
E('R5 De esas chicas, ¿cuánto suman?',T("print(chicas['presas'].sum())"),''),
E('R6 Ordena todo de mayor a menor presas',T("print(df.sort_values('presas',ascending=False))"),''),
E('R7 Muestra solo las primeras 5 de ese orden',T("print(df.sort_values('presas',ascending=False).head(5))"),''),
]},
{nombre:'7. El informe final',cliente:'Informe pa la junta: todo junto y claro.',rondas:[
E('R1 Carga cacerias.csv y muestra el total de presas',T("import pandas as pd⏎df=pd.read_csv('cacerias.csv')⏎print(df['presas'].sum())"),''),
E('R2 Agrupa por territorio, suma y guarda en total',T("total=df.groupby('territorio')['presas'].sum()⏎print(total)"),''),
E('R3 Ordena total de mayor a menor',T("print(total.sort_values(ascending=False))"),''),
E('R4 Filtra rio con presas mayores a 12',T("rio=df[(df['territorio']=='rio')&(df['presas']>12)]⏎print(len(rio))"),''),
E('R5 Muestra cuánto suma ese rio filtrado',T("print(rio['presas'].sum())"),''),
E('R6 Muestra el promedio general',T("print(df['presas'].mean())"),''),
E('R7 Cierre: muestra cuántas cacerías hubo en total',T("print(len(df))"),''),
]},
];

let junglaActiva=null; // {i, ronda, ganadas, perdidas}
let rival=null, timerRival=null;
window.junglaModo='bloques'; // cierre predeterminado en la jungla

function junglaHechas(){return (progreso.jungla&&progreso.jungla.baja)||[];}

function pintarJungla(){
  const hechas=junglaHechas();
  let html='<p class="nota">Prueba técnica disfrazada: un proyecto, varias rondas, contra la máquina. Gana la mayoría.</p>';
  html+='<h3>🌴 Jungla baja · clásica 🧱 ('+hechas.length+'/7 proyectos)</h3>';
  PROYECTOS_BAJA.forEach((p,i)=>{
    html+='<button class="misionJungla" onclick="empezarProyecto('+i+')">'
      +(hechas.includes(i)?'✅ ':'')+p.nombre+' · '+p.rondas.length+' rondas<br><small>'+p.cliente+'</small></button>';
  });
  html+='<h3>🌴 Jungla alta · IA 🤖</h3>';
  html+='<p class="nota">🚧 En construcción. Primero domina la baja, pitón.</p>';
  $('junglaInfo').innerHTML=html;
}

function empezarProyecto(i){
  junglaActiva={i,ronda:0,ganadas:0,perdidas:0};
  cerrarPanel('jungla');
  document.body.classList.add('enJungla');
  let barra=$('btnMapa');while(barra.parentElement&&barra.parentElement.children.length<6)barra=barra.parentElement;
  barra.id='barraMenu';barra.style.display='none';
  let titulo=document.querySelector('h1');
  if(titulo){while(titulo.parentElement&&titulo.parentElement.children.length<4)titulo=titulo.parentElement;titulo.id='barraTitulo';titulo.style.display='none';}
  if(!$('btnSalirJungla')){
    const b=document.createElement('button');
    b.id='btnSalirJungla';b.textContent='🌴 SALIR DE LA JUNGLA';
    b.onclick=salirJungla;$('duelo').prepend(b);
  }
  if(innerWidth<900){$('ladoRival').style.width='88vw';$('ladoJugador').style.width='88vw';}
  $('duelo').style.display='flex';
  $('ladoJugador').insertBefore($('juego'),$('ladoJugador').querySelector('.barraDuelo'));
  $('rival').width=$('juego').width;
  $('rival').height=$('juego').height;
  alert('🌴 '+PROYECTOS_BAJA[i].nombre+'\n'+PROYECTOS_BAJA[i].cliente);
  empezarRonda();
  pausado=true;$('btnPausa').textContent='▶';
  $('duelo').scrollIntoView({behavior:'smooth',block:'start'});
}

function empezarRonda(){
  const p=PROYECTOS_BAJA[junglaActiva.i];
  const m=p.rondas[junglaActiva.ronda];
  ejercicio=m;
  iniciarEjercicio();
  $('tituloNivel').textContent='🌴 '+p.nombre+' · ronda '+(junglaActiva.ronda+1)+'/'+p.rondas.length
    +' · tú '+junglaActiva.ganadas+' - '+junglaActiva.perdidas+' máquina';
  arrancarRival(m);
}

function arrancarRival(m){
  rival={serpiente:[{x:8,y:6},{x:7,y:6},{x:6,y:6}],dir:{x:1,y:0},
    indice:0,tokens:m.tokens,comidas:[],cola:m.tokens.map((t,i)=>({token:t,orden:i}))};
  for(let k=0;k<8;k++)soltarComidaRival();
  clearInterval(timerRival);
  timerRival=setInterval(moverRival,320);
  dibujarRival();pintarBarras();
}

function soltarComidaRival(){
  if(!rival.cola.length)return;
  const item=rival.cola.shift();let c;
  do{c={x:1+Math.floor(Math.random()*(COLS-2)),y:1+Math.floor(Math.random()*(FILAS-2))};}
  while(rival.serpiente.some(s=>s.x===c.x&&s.y===c.y)||rival.comidas.some(s=>s.x===c.x&&s.y===c.y));
  rival.comidas.push({x:c.x,y:c.y,token:item.token,orden:item.orden});
}

function moverRival(){
  if(!rival||pausado)return;
  const meta=rival.comidas.find(c=>c.orden===rival.indice);
  const cabeza=rival.serpiente[0];
  let opciones=[[1,0],[-1,0],[0,1],[0,-1]]
    .filter(([dx,dy])=>!(dx===-rival.dir.x&&dy===-rival.dir.y))
    .filter(([dx,dy])=>{const nx=cabeza.x+dx,ny=cabeza.y+dy;
      return nx>=0&&ny>=0&&nx<COLS&&ny<FILAS&&!rival.serpiente.some(s=>s.x===nx&&s.y===ny);});
  if(!opciones.length){rival.serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];rival.dir={x:1,y:0};dibujarRival();return;}
  if(meta&&Math.random()>0.18){
    opciones.sort((a,b)=>(Math.abs(cabeza.x+a[0]-meta.x)+Math.abs(cabeza.y+a[1]-meta.y))
                         -(Math.abs(cabeza.x+b[0]-meta.x)+Math.abs(cabeza.y+b[1]-meta.y)));
  }else opciones.sort(()=>Math.random()-0.5);
  rival.dir={x:opciones[0][0],y:opciones[0][1]};
  const nueva={x:cabeza.x+rival.dir.x,y:cabeza.y+rival.dir.y};
  rival.serpiente.unshift(nueva);
  const i=rival.comidas.findIndex(c=>c.x===nueva.x&&c.y===nueva.y);
  let crecio=false;
  if(i>=0){
    if(rival.comidas[i].orden===rival.indice){
      rival.indice++;rival.comidas.splice(i,1);soltarComidaRival();crecio=true;
      if(rival.indice>=rival.tokens.length){terminarRondaJungla(false);return;}
    }else{
      rival.comidas[i].x=1+Math.floor(Math.random()*(COLS-2));
      rival.comidas[i].y=1+Math.floor(Math.random()*(FILAS-2));
    }
  }
  if(!crecio)rival.serpiente.pop();
  dibujarRival();pintarBarras();
}

function dibujarRival(){
  const cv=$('rival');if(!cv||!rival)return;
  const ctx=cv.getContext('2d'),celda=cv.width/COLS;
  ctx.fillStyle='#f5f0e1';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.strokeStyle='rgba(0,0,0,.15)';
  for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*celda,0);ctx.lineTo(x*celda,cv.height);ctx.stroke();}
  for(let y=0;y<=FILAS;y++){ctx.beginPath();ctx.moveTo(0,y*celda);ctx.lineTo(cv.width,y*celda);ctx.stroke();}
  ctx.font='bold '+Math.max(11,celda*0.42)+'px monospace';
  ctx.textAlign='center';ctx.textBaseline='middle';
  rival.comidas.forEach(c=>{
    ctx.fillStyle=c.orden===rival.indice?'#d500f9':'#333';
    ctx.fillText(c.token==='⏎'?'↵':c.token,(c.x+0.5)*celda,(c.y+0.5)*celda);
  });
  rival.serpiente.forEach((s,i)=>{
    ctx.fillStyle=i===0?'#111':'#6a1b9a';
    ctx.fillRect(s.x*celda+2,s.y*celda+2,celda-4,celda-4);
  });
}

function pintarBarras(){
  if(!rival||!ejercicio)return;
  $('barraRival').style.width=(rival.indice/rival.tokens.length*100)+'%';
  $('barraJugador').style.width=(indice/ejercicio.tokens.length*100)+'%';
}

function terminarRondaJungla(gane){
  clearInterval(timerRival);timerRival=null;
  if(gane)junglaActiva.ganadas++;else junglaActiva.perdidas++;
  const p=PROYECTOS_BAJA[junglaActiva.i];
  alert((gane?'✅ Ronda tuya':'🤖 Ronda de la máquina')
    +'\nMarcador: tú '+junglaActiva.ganadas+' - '+junglaActiva.perdidas+' máquina');
  junglaActiva.ronda++;
  if(junglaActiva.ronda<p.rondas.length){empezarRonda();return;}
  // Fin del proyecto
  const ganoProyecto=junglaActiva.ganadas>junglaActiva.perdidas;
  if(ganoProyecto){
    progreso.jungla=progreso.jungla||{baja:[],alta:[]};
    if(!progreso.jungla.baja.includes(junglaActiva.i))progreso.jungla.baja.push(junglaActiva.i);
    ganarTokens(20);guardar();pintarSaldo();
    alert('🌴 ¡Proyecto ganado! La prueba técnica es tuya. +20 tokens');
  }else alert('🤖 La máquina se quedó el proyecto. Otra vez, pitón.');
  junglaActiva=null;rival=null;
  $('duelo').style.display='none';
  document.querySelector('main').insertBefore($('juego'),$('controles'));
  iniciarEjercicio();
}
// Salir de la jungla: la máquina desaparece y tu tablero vuelve a su lugar
function salirJungla(){
  if(!junglaActiva)return;
  clearInterval(timerRival);timerRival=null;
  junglaActiva=null;rival=null;
  document.body.classList.remove('enJungla');
  if($('barraMenu'))$('barraMenu').style.display='';
  if($('barraTitulo'))$('barraTitulo').style.display='';
  $('ladoRival').style.width='';$('ladoJugador').style.width='';
  $('duelo').style.display='none';
  document.querySelector('main').insertBefore($('juego'),$('controles'));
  iniciarEjercicio();
}
