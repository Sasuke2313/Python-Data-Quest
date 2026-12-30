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
0:{icono:'🥚',titulo:'El Nido',texto:'Acabas de salir del huevo. Eres una pitón bola de 1.2 metros y el mundo está lleno de datos que nadie ha ordenado. Las pitones no persiguen: esperan, eligen y tragan entero. Tú vas a hacer lo mismo con el código. Come cada pedazo en orden, ejecútalo, y luego tipealo de memoria, porque lo que no tragas no es tuyo.'},
5:{icono:'🐼',titulo:'pandas',texto:'Saliste de El Nido. Aquí viven los pandas, y con ellos las tablas: ventas, precios, países, todo revuelto en archivos que las empresas guardan sin limpiar. Un economista sin pandas cuenta a mano. Tú vas a aprender a leer esas tablas, filtrarlas y resumirlas, empezando como mapache, que ni panda es, hasta volverte panda gigante.'},
25:{icono:'🐀',titulo:'La Madriguera',texto:'Bajo tierra viven las ratas, cientos, iguales, en fila. Contarlas una por una es de humanos. Con numpy te las comes todas de una sentada: promedios, desviaciones y correlaciones sin perseguir a nadie.'},
35:{icono:'🌳',titulo:'El Banyán',texto:'Sube. Desde las ramas se ve todo el claro y entiendes en un vistazo lo que en el suelo tardarías horas. Eso es graficar: convertir una tabla en algo que un jefe entiende en tres segundos.'},
45:{icono:'🌊',titulo:'El Mekong',texto:'Llegaste al río grande. Por aquí bajan los datos de todas las bases, y quien sabe consultar en SQL elige su presa sin mojarse. Ya eres reticulada. A cazar.'}
};
const DATASETS=[
{archivo:'precio_presa.csv',materia:'📈 Economía de la jungla',nombre:'territorio',numero:'precio',valores:['rio','selva','pantano','claro','raiz','poza'],min:18,max:32},
{archivo:'escasez.csv',materia:'📈 Economía de la jungla',nombre:'mes',numero:'escasez',valores:['ene','feb','mar','abr','may','jun'],min:3,max:8},
{archivo:'trueque.csv',materia:'📈 Economía de la jungla',nombre:'dia',numero:'trueque',valores:['lun','mar','mie','jue','vie','sab'],min:16,max:21},
{archivo:'calor.csv',materia:'📊 Estadística de rastros',nombre:'territorio',numero:'calor',valores:['rio','selva','pantano','claro','raiz','poza'],min:24,max:36},
{archivo:'presas_por_caceria.csv',materia:'📊 Estadística de rastros',nombre:'cazadora',numero:'presas',valores:['pitón','boa','coral','cascabel','mazacuata','bejuquilla'],min:0,max:12},
{archivo:'lluvia.csv',materia:'📊 Estadística de rastros',nombre:'mes',numero:'milimetros',valores:['ene','feb','mar','abr','may','jun'],min:0,max:180},
{archivo:'cacerias_madriguera.csv',materia:'🏢 Administración de la madriguera',nombre:'madriguera',numero:'cacerias',valores:['orilla','tronco','piedra','raiz','arena','sombra'],min:80,max:400},
{archivo:'reserva.csv',materia:'🏢 Administración de la madriguera',nombre:'reserva',numero:'presas_guardadas',valores:['ratón','rana','ave','lagarto','pez','conejo'],min:10,max:300},
{archivo:'gasto_energia.csv',materia:'🏢 Administración de la madriguera',nombre:'actividad',numero:'energia',valores:['acechar','esperar','tragar','digerir','mudar','huir'],min:500,max:9000},
{archivo:'mordidas.csv',materia:'⚰️ Actuaría del veneno',nombre:'territorio',numero:'mordidas',valores:['rio','selva','pantano','claro','raiz','poza'],min:20,max:250},
{archivo:'riesgo.csv',materia:'⚰️ Actuaría del veneno',nombre:'especie',numero:'riesgo',valores:['pitón','boa','coral','cascabel','mazacuata','bejuquilla'],min:800,max:12000},
{archivo:'serpientes_viejas.csv',materia:'⚰️ Actuaría del veneno',nombre:'territorio',numero:'retiradas',valores:['rio','selva','pantano','claro','raiz','poza'],min:1000,max:9000}
];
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
