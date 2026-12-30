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
