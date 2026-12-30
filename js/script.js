window.__pdqArranco=true;
const $=id=>document.getElementById(id);
window.addEventListener('error',e=>{
const b=document.getElementById('estadoBienvenida');
if(b)b.textContent='❌ Error: '+e.message;
});
const E=(mision,tokens,espera,solo)=>({mision,tokens,espera,solo:!!solo});
const IMP=['import','pandas','as','pd','⏎','df','=','pd','.','read_csv','(',"'cacerias.csv'",')','⏎'];
// Parte el código en tokens pa comer: palabras, números, textos y símbolos
const T=s=>s.match(/'[^']*'|==|>=|<=|⏎|⇥|[A-Za-z_]\w*|\d+\.\d+|\d+|\S/g);
const NIVELES=[
{nombre:'1. Hola Mundo',ejercicios:[
E('1.1 Con print, muestra Hola Mundo entre comillas',T("print('Hola Mundo')"),'Hola Mundo'),
E('1.2 Con print, muestra ventas entre comillas',T("print('ventas')"),'ventas'),
E('1.3 Con print, muestra 2026 sin comillas',T("print(2026)"),'2026'),
E('1.4 Muestra el número 100',T("print(100)"),'100'),
E('1.5 Muestra tu carrera: Economia',T("print('Economia')"),'Economia'),
E('1.6 Suma 100 más 200 y muestra el resultado',T("print(100+200)"),'300'),
E('1.7 Resta 200 menos 80 y muestra el resultado',T("print(200-80)"),'120'),
E('SOLO: 1.8 Muestra tu nombre: Chris LC',T("print('Chris LC')"),'Chris LC',true),
E('SOLO: 1.9 Multiplica 50 por 3 y muestra el total',T("print(50*3)"),'150',true),
E('SOLO: 1.10 Muestra la palabra Python',T("print('Python')"),'Python',true)]},
{nombre:'2. Variables',ejercicios:[
E('2.1 Guarda 5 en x con = y muestra x',T("x=5⏎print(x)"),'5'),
E('2.2 Guarda 100 en ventas y muestra ventas',T("ventas=100⏎print(ventas)"),'100'),
E('2.3 Guarda precio 50 y cantidad 3, multiplica y muestra el total',T("precio=50⏎cantidad=3⏎print(precio*cantidad)"),'150'),
E('2.4 Guarda Mexico en pais y muestra pais',T("pais='Mexico'⏎print(pais)"),'Mexico'),
E('2.5 Guarda ventas 200 y gastos 80, muestra lo que queda',T("ventas=200⏎gastos=80⏎print(ventas-gastos)"),'120'),
E('2.6 Guarda x en 5, luego cambia x a 9 y muestra x',T("x=5⏎x=9⏎print(x)"),'9'),
E('2.7 Guarda a en 10 y b en 20, muestra la suma',T("a=10⏎b=20⏎print(a+b)"),'30'),
E('SOLO: 2.8 Guarda edad 20 y muestra edad al doble',T("edad=20⏎print(edad*2)"),'40',true),
E('SOLO: 2.9 Guarda total 300, guarda su mitad en mitad y muestra mitad',T("total=300⏎mitad=total/2⏎print(mitad)"),'150.0',true),
E('SOLO: 2.10 Guarda 300 en total y muestra total',T("total=300⏎print(total)"),'300',true)]},
{nombre:'3. Listas',ejercicios:[
E('3.1 Con corchetes guarda 100 y 200 en la lista ventas y muestra ventas',T("ventas=[100,200]⏎print(ventas)"),'[100, 200]'),
E('3.2 Guarda ventas 100 y 200, con [0] muestra la primera',T("ventas=[100,200]⏎print(ventas[0])"),'100'),
E('3.3 Guarda ventas 100, 200 y 300, con len muestra cuántas trae la lista',T("ventas=[100,200,300]⏎print(len(ventas))"),'3'),
E('3.4 Guarda ventas 100 y 200, muestra la segunda',T("ventas=[100,200]⏎print(ventas[1])"),'200'),
E('3.5 Guarda ventas 100 y 200, con sum muestra la suma de la lista',T("ventas=[100,200]⏎print(sum(ventas))"),'300'),
E('3.6 Guarda Mexico y Peru en paises y muestra paises',T("paises=['Mexico','Peru']⏎print(paises)"),"['Mexico', 'Peru']"),
E('3.7 Guarda ventas 100, 200 y 300, con max muestra la mayor',T("ventas=[100,200,300]⏎print(max(ventas))"),'300'),
E('SOLO: 3.8 Guarda ventas 100, 200 y 300, muestra la suma de la lista',T("ventas=[100,200,300]⏎print(sum(ventas))"),'600',true),
E('SOLO: 3.9 Guarda Mexico y Peru en paises, muestra el primer país',T("paises=['Mexico','Peru']⏎print(paises[0])"),'Mexico',true),
E('SOLO: 3.10 Guarda precios 10 y 20 en precios y muestra precios',T("precios=[10,20]⏎print(precios)"),'[10, 20]',true)]},
{nombre:'4. Condicional',ejercicios:[
E('4.1 Guarda ventas 150, con if si pasan de 100 muestra bien',T("ventas=150⏎if ventas>100:⏎⇥print('bien')"),'bien'),
E('4.2 Guarda precio 30, con if si baja de 50 muestra barato',T("precio=30⏎if precio<50:⏎⇥print('barato')"),'barato'),
E('4.3 Guarda x en 5, con == si x es 5 muestra cinco',T("x=5⏎if x==5:⏎⇥print('cinco')"),'cinco'),
E('4.4 Guarda ventas 100 y 200, si la primera pasa de 50 muestra alto',T("ventas=[100,200]⏎if ventas[0]>50:⏎⇥print('alto')"),'alto'),
E('4.5 Guarda total 300, con >= si llega a 300 o más muestra meta',T("total=300⏎if total>=300:⏎⇥print('meta')"),'meta'),
E('4.6 Guarda ventas 80, si no llegan a 100 muestra bajo',T("ventas=80⏎if ventas<100:⏎⇥print('bajo')"),'bajo'),
E('4.7 Guarda pais Mexico, si pais es Mexico muestra local',T("pais='Mexico'⏎if pais=='Mexico':⏎⇥print('local')"),'local'),
E('SOLO: 4.8 Guarda edad 15, si es menor de 18 muestra menor',T("edad=15⏎if edad<18:⏎⇥print('menor')"),'menor',true),
E('SOLO: 4.9 Guarda ventas 100 y 200, si suman más de 200 muestra bien',T("ventas=[100,200]⏎if sum(ventas)>200:⏎⇥print('bien')"),'bien',true),
E('SOLO: 4.10 Guarda edad 20, si es mayor de 18 muestra mayor',T("edad=20⏎if edad>18:⏎⇥print('mayor')"),'mayor',true)]},
{nombre:'5. Ciclo',ejercicios:[
E('5.1 Guarda ventas 100 y 200, con for v in ventas muestra cada venta',T("ventas=[100,200]⏎for v in ventas:⏎⇥print(v)"),'100\n200'),
E('5.2 Con range(3) muestra del 0 al 2, uno por línea',T("for i in range(3):⏎⇥print(i)"),'0\n1\n2'),
E('5.3 Guarda paises Mexico y Peru, con for p in paises muestra cada país',T("paises=['Mexico','Peru']⏎for p in paises:⏎⇥print(p)"),'Mexico\nPeru'),
E('5.4 Guarda precios 10 y 20, muestra cada precio al doble',T("precios=[10,20]⏎for p in precios:⏎⇥print(p*2)"),'20\n40'),
E('5.5 Con range(1,4) muestra del 1 al 3, uno por línea',T("for i in range(1,4):⏎⇥print(i)"),'1\n2\n3'),
E('5.6 Guarda ventas 10, 20 y 30, muestra cada venta',T("ventas=[10,20,30]⏎for v in ventas:⏎⇥print(v)"),'10\n20\n30'),
E('5.7 Guarda ventas 100 y 200, muestra cada venta más 10',T("ventas=[100,200]⏎for v in ventas:⏎⇥print(v+10)"),'110\n210'),
E('SOLO: 5.8 Muestra del 0 al 4, uno por línea',T("for i in range(5):⏎⇥print(i)"),'0\n1\n2\n3\n4',true),
E('SOLO: 5.9 Guarda numeros 1, 2 y 3, muestra cada número por sí mismo',T("numeros=[1,2,3]⏎for n in numeros:⏎⇥print(n*n)"),'1\n4\n9',true),
E('SOLO: 5.10 Guarda numeros 5 y 6, muestra cada número',T("numeros=[5,6]⏎for n in numeros:⏎⇥print(n)"),'5\n6',true)]},
{nombre:'6. Leer CSV',ejercicios:[
E('6.1 Con import pandas as pd trae pandas y muestra listo',T("import pandas as pd⏎print('listo')"),'listo'),
E('6.2 Trae pandas como pd, con pd.read_csv carga cacerias.csv en df y muestra cuántos registros trae df',[...IMP,...T("print(len(df))")],'24'),
E('6.3 Trae pandas como pd, carga cacerias.csv en df, con iloc[0] muestra el primer territorio',[...IMP,...T("print(df['territorio'].iloc[0])")],'rio'),
E('6.4 Trae pandas como pd, carga cacerias.csv en df, con df.columns muestra los nombres de las columnas',[...IMP,...T("print(list(df.columns))")],"['territorio', 'presas']"),
E('6.5 Trae pandas como pd, carga cacerias.csv en df y muestra la suma de la columna presas',[...IMP,...T("print(df['presas'].sum())")],'312'),
E('6.6 Trae pandas como pd, carga cacerias.csv en df y muestra las presas de la primera cacería',[...IMP,...T("print(df['presas'].iloc[0])")],'12'),
E('6.7 Trae pandas como pd, carga cacerias.csv en df y muestra cuántas columnas trae df',[...IMP,...T("print(len(df.columns))")],'2'),
E('SOLO: 6.8 Trae pandas como pd, carga cacerias.csv en df y muestra el segundo territorio',[...IMP,...T("print(df['territorio'].iloc[1])")],'selva',true),
E('SOLO: 6.9 Trae pandas como pd, carga cacerias.csv en df y muestra las presas de la última cacería',[...IMP,...T("print(df['presas'].iloc[23])")],'10',true),
E('SOLO: 6.10 Trae pandas como pd, carga cacerias.csv en df y muestra el último territorio',[...IMP,...T("print(df['territorio'].iloc[23])")],'rio',true)]},
{nombre:'7. Ver datos',ejercicios:[
E('7.1 Trae pandas como pd, carga cacerias.csv en df, con head(2) muestra cuántas filas son las primeras 2',[...IMP,...T("print(len(df.head(2)))")],'2'),
E('7.2 Trae pandas como pd, carga cacerias.csv en df, con tail(1) muestra el territorio de la última fila',[...IMP,...T("print(df.tail(1)['territorio'].iloc[0])")],'rio'),
E('7.3 Trae pandas como pd, carga cacerias.csv en df, con df.shape muestra el tamaño de df',[...IMP,...T("print(df.shape)")],'(24, 2)'),
E('7.4 Trae pandas como pd, carga cacerias.csv en df y muestra la cacería más grande',[...IMP,...T("print(df['presas'].max())")],'23'),
E('7.5 Trae pandas como pd, carga cacerias.csv en df, con min muestra la cacería más chica',[...IMP,...T("print(df['presas'].min())")],'5'),
E('7.6 Trae pandas como pd, carga cacerias.csv en df y muestra cuántas filas son las primeras 3',[...IMP,...T("print(len(df.head(3)))")],'3'),
E('7.7 Trae pandas como pd, carga cacerias.csv en df y muestra cuántas filas son las últimas 2',[...IMP,...T("print(len(df.tail(2)))")],'2'),
E('SOLO: 7.8 Trae pandas como pd, carga cacerias.csv en df y muestra las presas de la segunda fila',[...IMP,...T("print(df['presas'].iloc[1])")],'8',true),
E('SOLO: 7.9 Trae pandas como pd, carga cacerias.csv en df y muestra el territorio de la segunda fila',[...IMP,...T("print(df['territorio'].iloc[1])")],'selva',true),
E('SOLO: 7.10 Trae pandas como pd, carga cacerias.csv en df y muestra el tamaño de df',[...IMP,...T("print(df.shape)")],'(24, 2)',true)]},
{nombre:'8. Ver info',ejercicios:[
E('8.1 Trae pandas como pd, carga cacerias.csv en df, con dtype muestra el tipo de la columna presas',[...IMP,...T("print(df['presas'].dtype)")],'int64'),
E('8.2 Trae pandas como pd, carga cacerias.csv en df, con dtype muestra el tipo de la columna territorio',[...IMP,...T("print(df['territorio'].dtype)")],'object'),
E('8.3 Trae pandas como pd, carga cacerias.csv en df, con isna muestra cuántos huecos trae df',[...IMP,...T("print(df.isna().sum().sum())")],'0'),
E('8.4 Trae pandas como pd, carga cacerias.csv en df, con mean muestra el promedio de presas',[...IMP,...T("print(df['presas'].mean())")],'13.0'),
E('8.5 Trae pandas como pd, carga cacerias.csv en df y muestra los huecos de la columna presas',[...IMP,...T("print(df['presas'].isna().sum())")],'0'),
E('8.6 Trae pandas como pd, carga cacerias.csv en df, con count muestra cuántos datos trae la columna presas',[...IMP,...T("print(df['presas'].count())")],'24'),
E('8.7 Trae pandas como pd, carga cacerias.csv en df, con median muestra la mediana de presas',[...IMP,...T("print(df['presas'].median())")],'12.5'),
E('SOLO: 8.8 Trae pandas como pd, carga cacerias.csv en df y muestra los huecos de la columna territorio',[...IMP,...T("print(df['territorio'].isna().sum())")],'0',true),
E('SOLO: 8.9 Trae pandas como pd, carga cacerias.csv en df y muestra cuántos datos trae la columna territorio',[...IMP,...T("print(df['territorio'].count())")],'24',true),
E('SOLO: 8.10 Trae pandas como pd, carga cacerias.csv en df y muestra el promedio de presas',[...IMP,...T("print(df['presas'].mean())")],'13.0',true)]},
{nombre:'9. Filtrar',ejercicios:[
E('9.1 Trae pandas como pd, carga cacerias.csv en df, con df[df.territorio==...] filtra rio y muestra cuántas filas quedan',[...IMP,...T("print(len(df[df.territorio=='rio']))")],'7'),
E('9.2 Trae pandas como pd, carga cacerias.csv en df, filtra rio y muestra la suma de sus presas',[...IMP,...T("print(df[df.territorio=='rio']['presas'].sum())")],'101'),
E('9.3 Trae pandas como pd, carga cacerias.csv en df, filtra selva y muestra las presas de su primera cacería',[...IMP,...T("print(df[df.territorio=='selva']['presas'].iloc[0])")],'8'),
E('9.4 Trae pandas como pd, carga cacerias.csv en df y muestra cuántas cacerías pasan de 15 presas',[...IMP,...T("print(len(df[df.presas>15]))")],'8'),
E('9.5 Trae pandas como pd, carga cacerias.csv en df, filtra claro y muestra cuántas filas quedan',[...IMP,...T("print(len(df[df.territorio=='claro']))")],'5'),
E('9.6 Trae pandas como pd, carga cacerias.csv en df, filtra claro y muestra la suma de sus presas',[...IMP,...T("print(df[df.territorio=='claro']['presas'].sum())")],'59'),
E('9.7 Trae pandas como pd, carga cacerias.csv en df y muestra cuántas cacerías bajan de 10 presas',[...IMP,...T("print(len(df[df.presas<10]))")],'8'),
E('SOLO: 9.8 Trae pandas como pd, carga cacerias.csv en df y muestra cuántas cacerías son de 20 presas o más',[...IMP,...T("print(len(df[df.presas>=20]))")],'4',true),
E('SOLO: 9.9 Trae pandas como pd, carga cacerias.csv en df, filtra claro y muestra su promedio de presas',[...IMP,...T("print(df[df.territorio=='claro']['presas'].mean())")],'11.8',true),
E('SOLO: 9.10 Trae pandas como pd, carga cacerias.csv en df, filtra rio y muestra la suma de sus presas',[...IMP,...T("print(df[df.territorio=='rio']['presas'].sum())")],'101',true)]},
{nombre:'10. Filtrar doble',ejercicios:[
E('10.1 Trae pandas como pd, carga cacerias.csv en df, con & entre paréntesis filtra rio y presas > 12, muestra cuántas filas',[...IMP,...T("print(len(df[(df.territorio=='rio')&(df.presas>12)]))")],'4'),
E('10.2 Trae pandas como pd, carga cacerias.csv en df, con & filtra rio y presas > 12, muestra cuánto suma',[...IMP,...T("print(df[(df.territorio=='rio')&(df.presas>12)]['presas'].sum())")],'74'),
E('10.3 Trae pandas como pd, carga cacerias.csv en df, con | filtra rio o selva, muestra cuántas filas',[...IMP,...T("print(len(df[(df.territorio=='rio')|(df.territorio=='selva')]))")],'13'),
E('10.4 Trae pandas como pd, carga cacerias.csv en df y muestra cuántas cacerías están entre 10 y 20 presas',[...IMP,...T("print(len(df[(df.presas>=10)&(df.presas<=20)]))")],'13'),
E('10.5 Trae pandas como pd, carga cacerias.csv en df, filtra rio o claro y muestra cuántas filas',[...IMP,...T("print(len(df[(df.territorio=='rio')|(df.territorio=='claro')]))")],'12'),
E('10.6 Trae pandas como pd, carga cacerias.csv en df, filtra selva y presas > 12, muestra cuántas filas',[...IMP,...T("print(len(df[(df.territorio=='selva')&(df.presas>12)]))")],'2'),
E('10.7 Trae pandas como pd, carga cacerias.csv en df y muestra cuántas cacerías son > 10 y < 20',[...IMP,...T("print(len(df[(df.presas>10)&(df.presas<20)]))")],'10'),
E('SOLO: 10.8 Trae pandas como pd, carga cacerias.csv en df, filtra rio y presas < 12, muestra cuánto suma',[...IMP,...T("print(df[(df.territorio=='rio')&(df.presas<12)]['presas'].sum())")],'15',true),
E('SOLO: 10.9 Trae pandas como pd, carga cacerias.csv en df, filtra selva o pantano y muestra cuánto suman',[...IMP,...T("print(df[(df.territorio=='selva')|(df.territorio=='pantano')]['presas'].sum())")],'152',true),
E('SOLO: 10.10 Trae pandas como pd, carga cacerias.csv en df, filtra rio y presas > 12, muestra cuántas filas',[...IMP,...T("print(len(df[(df.territorio=='rio')&(df.presas>12)]))")],'4',true)]},
{nombre:'11. Cruce del Mekong: WHERE',ejercicios:[
E('11.1 Trae pandas y sqlite3, conecta a jungla.db en con, con read_sql_query trae todo de cacerias a df y muestra cuántas filas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query('SELECT * FROM cacerias',con)⏎print(len(df))"),'24'),
E('11.2 Conecta a jungla.db, trae de cacerias solo donde territorio es rio con WHERE y muestra cuántas filas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query(\"SELECT * FROM cacerias WHERE territorio='rio'\",con)⏎print(len(df))"),'7'),
E('11.3 Conecta a jungla.db, trae rio con presas > 12 usando WHERE y AND, muestra cuántas filas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query(\"SELECT * FROM cacerias WHERE territorio='rio' AND presas>12\",con)⏎print(len(df))"),'4'),
E('11.4 Conecta a jungla.db, trae rio con WHERE y muestra cuánto suman sus presas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query(\"SELECT * FROM cacerias WHERE territorio='rio'\",con)⏎print(df['presas'].sum())"),'101'),
E('11.5 Conecta a jungla.db, trae selva o pantano con WHERE y OR, muestra cuántas filas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query(\"SELECT * FROM cacerias WHERE territorio='selva' OR territorio='pantano'\",con)⏎print(len(df))"),'12'),
E('11.6 Conecta a jungla.db, trae cacerias con presas > 12 y muestra cuántas filas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query('SELECT * FROM cacerias WHERE presas>12',con)⏎print(len(df))"),'12'),
E('11.7 Conecta a jungla.db, trae todo esfuerzo y muestra cuántas filas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query('SELECT * FROM esfuerzo',con)⏎print(len(df))"),'24'),
E('SOLO: 11.8 Conecta a jungla.db, trae claro con WHERE y muestra cuánto suman sus presas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query(\"SELECT * FROM cacerias WHERE territorio='claro'\",con)⏎print(df['presas'].sum())"),'59',true),
E('SOLO: 11.9 Conecta a jungla.db, trae rio o claro con OR y muestra cuántas filas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query(\"SELECT * FROM cacerias WHERE territorio='rio' OR territorio='claro'\",con)⏎print(len(df))"),'12',true),
E('SOLO: 11.10 Conecta a jungla.db, trae rio con presas > 12 y muestra cuántas filas',T("import pandas as pd⏎import sqlite3⏎con=sqlite3.connect('jungla.db')⏎df=pd.read_sql_query(\"SELECT * FROM cacerias WHERE territorio='rio' AND presas>12\",con)⏎print(len(df))"),'4',true)]},
{nombre:'12. Agrupar',ejercicios:[
E('12.1 Trae pandas como pd, carga cacerias.csv en df, con groupby territorio muestra la suma de presas de rio',[...IMP,...T("print(df.groupby('territorio')['presas'].sum()['rio'])")],'101'),
E('12.2 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio con size muestra cuántas filas trae rio',[...IMP,...T("print(df.groupby('territorio').size()['rio'])")],'7'),
E('12.3 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio muestra el promedio de claro',[...IMP,...T("print(df.groupby('territorio')['presas'].mean()['claro'])")],'11.8'),
E('12.4 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio muestra la cacería mayor de selva',[...IMP,...T("print(df.groupby('territorio')['presas'].max()['selva'])")],'18'),
E('12.5 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio muestra la suma de pantano',[...IMP,...T("print(df.groupby('territorio')['presas'].sum()['pantano'])")],'85'),
E('12.6 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio muestra la suma de selva',[...IMP,...T("print(df.groupby('territorio')['presas'].sum()['selva'])")],'67'),
E('12.7 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio muestra cuántas filas trae claro',[...IMP,...T("print(df.groupby('territorio').size()['claro'])")],'5'),
E('SOLO: 12.8 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio muestra la cacería menor de rio',[...IMP,...T("print(df.groupby('territorio')['presas'].min()['rio'])")],'5',true),
E('SOLO: 12.9 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio muestra la suma de claro',[...IMP,...T("print(df.groupby('territorio')['presas'].sum()['claro'])")],'59',true),
E('SOLO: 12.10 Trae pandas como pd, carga cacerias.csv en df, agrupando por territorio muestra la suma de rio',[...IMP,...T("print(df.groupby('territorio')['presas'].sum()['rio'])")],'101',true)]},
{nombre:'13. Ordenar',ejercicios:[
E('13.1 Trae pandas como pd, carga cacerias.csv en df, con sort_values presas muestra la primera',[...IMP,...T("print(df.sort_values('presas')['presas'].iloc[0])")],'5'),
E('13.2 Trae pandas como pd, carga cacerias.csv en df, con ascending=False muestra la primera al revés',[...IMP,...T("print(df.sort_values('presas',ascending=False)['presas'].iloc[0])")],'23'),
E('13.3 Trae pandas como pd, carga cacerias.csv en df, ordenando por territorio muestra el primero',[...IMP,...T("print(df.sort_values('territorio')['territorio'].iloc[0])")],'claro'),
E('13.4 Trae pandas como pd, carga cacerias.csv en df, ordenando por presas muestra la última',[...IMP,...T("print(df.sort_values('presas')['presas'].iloc[23])")],'23'),
E('13.5 Trae pandas como pd, carga cacerias.csv en df, ordenando por territorio muestra el último',[...IMP,...T("print(df.sort_values('territorio')['territorio'].iloc[23])")],'selva'),
E('13.6 Trae pandas como pd, carga cacerias.csv en df, presas al revés, muestra la última',[...IMP,...T("print(df.sort_values('presas',ascending=False)['presas'].iloc[23])")],'5'),
E('13.7 Trae pandas como pd, carga cacerias.csv en df, ordenando por presas muestra la segunda',[...IMP,...T("print(df.sort_values('presas')['presas'].iloc[1])")],'6'),
E('SOLO: 13.8 Trae pandas como pd, carga cacerias.csv en df, ordenando presas al revés muestra el territorio de la mayor',[...IMP,...T("print(df.sort_values('presas',ascending=False)['territorio'].iloc[0])")],'rio',true),
E('SOLO: 13.9 Trae pandas como pd, carga cacerias.csv en df, ordenando por presas muestra el territorio de la menor',[...IMP,...T("print(df.sort_values('presas')['territorio'].iloc[0])")],'rio',true),
E('SOLO: 13.10 Trae pandas como pd, carga cacerias.csv en df, ordenando presas al revés muestra la mayor',[...IMP,...T("print(df.sort_values('presas',ascending=False)['presas'].iloc[0])")],'23',true)]},
{nombre:'14. Nulos',ejercicios:[
E('14.1 Trae pandas como pd, carga nulos.csv en df, con isna muestra cuántos huecos trae df',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(df.isna().sum().sum())"),'1'),
E('14.2 Trae pandas como pd, carga nulos.csv en df, con dropna quita huecos y muestra cuántas filas quedan',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(len(df.dropna()))"),'3'),
E('14.3 Trae pandas como pd, carga nulos.csv en df, con fillna(0) rellena ventas y muestra la suma',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(df['ventas'].fillna(0).sum())"),'550.0'),
E('14.4 Trae pandas como pd, carga nulos.csv en df, rellena ventas con 200 y muestra la suma',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(df['ventas'].fillna(200).sum())"),'750.0'),
E('14.5 Trae pandas como pd, carga nulos.csv en df y muestra cuántas filas trae df',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(len(df))"),'4'),
E('14.6 Trae pandas como pd, carga nulos.csv en df y muestra los huecos de la columna ventas',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(df['ventas'].isna().sum())"),'1'),
E('14.7 Trae pandas como pd, carga nulos.csv en df, quita huecos y muestra la suma de ventas',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(df.dropna()['ventas'].sum())"),'550.0'),
E('SOLO: 14.8 Trae pandas como pd, carga nulos.csv en df, rellena ventas con 100 y muestra la suma',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(df['ventas'].fillna(100).sum())"),'650.0',true),
E('SOLO: 14.9 Trae pandas como pd, carga nulos.csv en df y muestra los huecos de la columna pais',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(df['pais'].isna().sum())"),'0',true),
E('SOLO: 14.10 Trae pandas como pd, carga nulos.csv en df, quita huecos y muestra cuántas filas quedan',T("import pandas as pd⏎df=pd.read_csv('nulos.csv')⏎print(len(df.dropna()))"),'3',true)]},
{nombre:'15. Columnas nuevas',ejercicios:[
E('15.1 Trae pandas como pd, carga ventas.csv en df, crea la columna doble con ventas por 2 y muestra la suma de doble',[...IMP,...T("df['doble']=df['ventas']*2⏎print(df['doble'].sum())")],'1500'),
E('15.2 Trae pandas como pd, carga ventas.csv en df, crea mas10 con ventas más 10 y muestra la suma de mas10',[...IMP,...T("df['mas10']=df['ventas']+10⏎print(df['mas10'].sum())")],'790'),
E('15.3 Trae pandas como pd, carga ventas.csv en df, crea mitad con ventas entre 2 y muestra la suma de mitad',[...IMP,...T("df['mitad']=df['ventas']/2⏎print(df['mitad'].sum())")],'375.0'),
E('15.4 Trae pandas como pd, carga ventas.csv en df, agrega la columna doble y muestra cuántas columnas trae df',[...IMP,...T("df['doble']=df['ventas']*2⏎print(len(df.columns))")],'3'),
E('15.5 Trae pandas como pd, carga ventas.csv en df, crea triple y muestra la suma de triple',[...IMP,...T("df['triple']=df['ventas']*3⏎print(df['triple'].sum())")],'2250'),
E('15.6 Trae pandas como pd, carga ventas.csv en df, crea menos10 y muestra la suma de menos10',[...IMP,...T("df['menos10']=df['ventas']-10⏎print(df['menos10'].sum())")],'710'),
E('15.7 Trae pandas como pd, carga ventas.csv en df, crea doble y muestra el primer valor de doble',[...IMP,...T("df['doble']=df['ventas']*2⏎print(df['doble'].iloc[0])")],'200'),
E('SOLO: 15.8 Trae pandas como pd, carga ventas.csv en df, crea doble y muestra el valor mayor de doble',[...IMP,...T("df['doble']=df['ventas']*2⏎print(df['doble'].max())")],'600',true),
E('SOLO: 15.9 Trae pandas como pd, carga ventas.csv en df, crea mas10 y muestra el promedio de mas10',[...IMP,...T("df['mas10']=df['ventas']+10⏎print(df['mas10'].mean())")],'197.5',true),
E('SOLO: 15.10 Trae pandas como pd, carga ventas.csv en df, crea doble y muestra la suma de doble',[...IMP,...T("df['doble']=df['ventas']*2⏎print(df['doble'].sum())")],'1500',true)]},
{nombre:'16. Resumir',ejercicios:[
E('16.1 Trae pandas como pd, carga ventas.csv en df, con value_counts muestra cuántas veces sale Mexico',[...IMP,...T("print(df['pais'].value_counts()['Mexico'])")],'2'),
E('16.2 Trae pandas como pd, carga ventas.csv en df, con nunique muestra cuántos países distintos hay',[...IMP,...T("print(df['pais'].nunique())")],'3'),
E('16.3 Trae pandas como pd, carga ventas.csv en df y muestra la mediana de ventas',[...IMP,...T("print(df['ventas'].median())")],'175.0'),
E('16.4 Trae pandas como pd, carga ventas.csv en df, con agg muestra la suma de ventas',[...IMP,...T("print(df['ventas'].agg('sum'))")],'750'),
E('16.5 Trae pandas como pd, carga ventas.csv en df y muestra cuántas veces sale Peru',[...IMP,...T("print(df['pais'].value_counts()['Peru'])")],'1'),
E('16.6 Trae pandas como pd, carga ventas.csv en df y muestra cuántas veces sale Chile',[...IMP,...T("print(df['pais'].value_counts()['Chile'])")],'1'),
E('16.7 Trae pandas como pd, carga ventas.csv en df y muestra el promedio de ventas usando agg',[...IMP,...T("print(df['ventas'].agg('mean'))")],'187.5'),
E('SOLO: 16.8 Trae pandas como pd, carga ventas.csv en df y muestra la venta mayor usando agg',[...IMP,...T("print(df['ventas'].agg('max'))")],'300',true),
E('SOLO: 16.9 Trae pandas como pd, carga ventas.csv en df y muestra cuántas ventas distintas hay',[...IMP,...T("print(df['ventas'].nunique())")],'4',true),
E('SOLO: 16.10 Trae pandas como pd, carga ventas.csv en df y muestra cuántas veces sale Mexico',[...IMP,...T("print(df['pais'].value_counts()['Mexico'])")],'2',true)]},
{nombre:'17. Unir tablas',ejercicios:[
E('17.1 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, con merge on pais une en m y muestra cuántas filas trae m',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(len(m))")],'4'),
E('17.2 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra la capital de la primera fila',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(m['capital'].iloc[0])")],'CDMX'),
E('17.3 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra cuántas columnas trae m',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(len(m.columns))")],'3'),
E('17.4 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra cuántas capitales distintas hay',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(m['capital'].nunique())")],'3'),
E('17.5 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra la capital de la segunda fila',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(m['capital'].iloc[1])")],'Lima'),
E('17.6 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra la capital de la última fila',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(m['capital'].iloc[3])")],'Santiago'),
E('17.7 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra la suma de ventas de m',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(m['ventas'].sum())")],'750'),
E('SOLO: 17.8 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra cuántas veces sale CDMX',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(m['capital'].value_counts()['CDMX'])")],'2',true),
E('SOLO: 17.9 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra el tamaño de m',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(m.shape)")],'(4, 3)',true),
E('SOLO: 17.10 Trae pandas como pd, carga ventas.csv en df y paises.csv en p, une por pais en m y muestra cuántas filas trae m',[...IMP,...T("p=pd.read_csv('paises.csv')⏎m=df.merge(p,on='pais')⏎print(len(m))")],'4',true)]},
{nombre:'18. Pivote',ejercicios:[
E('18.1 Trae pandas como pd, carga ventas.csv en df, con pivot_table por pais sumando ventas guarda en t y muestra Mexico',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='sum')⏎print(t['ventas']['Mexico'])")],'400'),
E('18.2 Trae pandas como pd, carga ventas.csv en df, pivote por pais promediando ventas en t, muestra Mexico',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='mean')⏎print(t['ventas']['Mexico'])")],'200.0'),
E('18.3 Trae pandas como pd, carga ventas.csv en df, pivote por pais sumando ventas en t, muestra cuántas filas trae t',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='sum')⏎print(len(t))")],'3'),
E('18.4 Trae pandas como pd, carga ventas.csv en df, pivote por pais sumando ventas en t, muestra Chile',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='sum')⏎print(t['ventas']['Chile'])")],'150'),
E('18.5 Trae pandas como pd, carga ventas.csv en df, pivote por pais sumando ventas en t, muestra Peru',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='sum')⏎print(t['ventas']['Peru'])")],'200'),
E('18.6 Trae pandas como pd, carga ventas.csv en df, pivote por pais con la venta mayor en t, muestra Mexico',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='max')⏎print(t['ventas']['Mexico'])")],'300'),
E('18.7 Trae pandas como pd, carga ventas.csv en df, pivote por pais contando ventas en t, muestra Mexico',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='count')⏎print(t['ventas']['Mexico'])")],'2'),
E('SOLO: 18.8 Trae pandas como pd, carga ventas.csv en df, pivote por pais promediando ventas en t, muestra Chile',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='mean')⏎print(t['ventas']['Chile'])")],'150.0',true),
E('SOLO: 18.9 Trae pandas como pd, carga ventas.csv en df, pivote por pais con la venta menor en t, muestra Mexico',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='min')⏎print(t['ventas']['Mexico'])")],'100',true),
E('SOLO: 18.10 Trae pandas como pd, carga ventas.csv en df, pivote por pais sumando ventas en t, muestra Mexico',[...IMP,...T("t=df.pivot_table(index='pais',values='ventas',aggfunc='sum')⏎print(t['ventas']['Mexico'])")],'400',true)]},
{nombre:'19. Fechas',ejercicios:[
E('19.1 Trae pandas como pd, carga fechas.csv en df, con to_datetime convierte la columna fecha y muestra su tipo',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎df['fecha']=pd.to_datetime(df['fecha'])⏎print(df['fecha'].dtype)"),'datetime64[ns]'),
E('19.2 Trae pandas como pd, carga fechas.csv en df, convierte fecha, con dt.month muestra el mes de la primera',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎df['fecha']=pd.to_datetime(df['fecha'])⏎print(df['fecha'].dt.month.iloc[0])"),'1'),
E('19.3 Trae pandas como pd, carga fechas.csv en df, convierte fecha, con dt.year muestra el año de la última',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎df['fecha']=pd.to_datetime(df['fecha'])⏎print(df['fecha'].dt.year.iloc[2])"),'2026'),
E('19.4 Trae pandas como pd, carga fechas.csv en df, convierte fecha, crea la columna mes, agrupa por mes y muestra la suma de enero',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎df['fecha']=pd.to_datetime(df['fecha'])⏎df['mes']=df['fecha'].dt.month⏎print(df.groupby('mes')['ventas'].sum()[1])"),'300'),
E('19.5 Trae pandas como pd, carga fechas.csv en df, convierte fecha y muestra el mes de la última',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎df['fecha']=pd.to_datetime(df['fecha'])⏎print(df['fecha'].dt.month.iloc[2])"),'2'),
E('19.6 Trae pandas como pd, carga fechas.csv en df, convierte fecha y muestra el año de la primera',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎df['fecha']=pd.to_datetime(df['fecha'])⏎print(df['fecha'].dt.year.iloc[0])"),'2026'),
E('19.7 Trae pandas como pd, carga fechas.csv en df, convierte fecha, con dt.day muestra el día de la primera',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎df['fecha']=pd.to_datetime(df['fecha'])⏎print(df['fecha'].dt.day.iloc[0])"),'5'),
E('SOLO: 19.8 Trae pandas como pd, carga fechas.csv en df y muestra cuántas filas trae df',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎print(len(df))"),'3',true),
E('SOLO: 19.9 Trae pandas como pd, carga fechas.csv en df y muestra la suma de la columna ventas',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎print(df['ventas'].sum())"),'450',true),
E('SOLO: 19.10 Trae pandas como pd, carga fechas.csv en df, convierte fecha y muestra el mes de la primera',T("import pandas as pd⏎df=pd.read_csv('fechas.csv')⏎df['fecha']=pd.to_datetime(df['fecha'])⏎print(df['fecha'].dt.month.iloc[0])"),'1',true)]},
{nombre:'20. Texto',ejercicios:[
E('20.1 Trae pandas como pd, carga ventas.csv en df, con str.upper muestra el primer país en mayúsculas',[...IMP,...T("print(df['pais'].str.upper().iloc[0])")],'MEXICO'),
E('20.2 Trae pandas como pd, carga ventas.csv en df, con str.contains muestra cuántos países traen ex',[...IMP,...T("print(df['pais'].str.contains('ex').sum())")],'2'),
E('20.3 Trae pandas como pd, carga ventas.csv en df, con str.len muestra cuántas letras trae el primer país',[...IMP,...T("print(df['pais'].str.len().iloc[0])")],'6'),
E('20.4 Trae pandas como pd, carga ventas.csv en df, con str.lower muestra el segundo país en minúsculas',[...IMP,...T("print(df['pais'].str.lower().iloc[1])")],'peru'),
E('20.5 Trae pandas como pd, carga ventas.csv en df y muestra cuántas letras trae el segundo país',[...IMP,...T("print(df['pais'].str.len().iloc[1])")],'4'),
E('20.6 Trae pandas como pd, carga ventas.csv en df y muestra el último país en mayúsculas',[...IMP,...T("print(df['pais'].str.upper().iloc[3])")],'CHILE'),
E('20.7 Trae pandas como pd, carga ventas.csv en df y muestra cuántos países traen la letra i',[...IMP,...T("print(df['pais'].str.contains('i').sum())")],'3'),
E('SOLO: 20.8 Trae pandas como pd, carga ventas.csv en df y muestra el primer país en minúsculas',[...IMP,...T("print(df['pais'].str.lower().iloc[0])")],'mexico',true),
E('SOLO: 20.9 Trae pandas como pd, carga ventas.csv en df y muestra cuántas letras trae el último país',[...IMP,...T("print(df['pais'].str.len().iloc[3])")],'5',true),
E('SOLO: 20.10 Trae pandas como pd, carga ventas.csv en df y muestra el primer país en mayúsculas',[...IMP,...T("print(df['pais'].str.upper().iloc[0])")],'MEXICO',true)]},
{nombre:'21. Apply',ejercicios:[
E('21.1 Trae pandas como pd, carga ventas.csv en df, con apply y lambda dobla cada venta y muestra la suma',[...IMP,...T("print(df['ventas'].apply(lambda x:x*2).sum())")],'1500'),
E('21.2 Trae pandas como pd, carga ventas.csv en df, con apply len cuenta letras de cada país y muestra el total',[...IMP,...T("print(df['pais'].apply(len).sum())")],'21'),
E('21.3 Trae pandas como pd, carga ventas.csv en df, con map y lambda suma 10 a cada venta y muestra la suma',[...IMP,...T("print(df['ventas'].map(lambda x:x+10).sum())")],'790'),
E('21.4 Trae pandas como pd, carga ventas.csv en df, parte cada venta a la mitad y muestra la suma',[...IMP,...T("print(df['ventas'].apply(lambda x:x/2).sum())")],'375.0'),
E('21.5 Trae pandas como pd, carga ventas.csv en df, triplica cada venta y muestra la suma',[...IMP,...T("print(df['ventas'].apply(lambda x:x*3).sum())")],'2250'),
E('21.6 Trae pandas como pd, carga ventas.csv en df, resta 10 a cada venta y muestra la suma',[...IMP,...T("print(df['ventas'].map(lambda x:x-10).sum())")],'710'),
E('21.7 Trae pandas como pd, carga ventas.csv en df, dobla cada venta y muestra la primera',[...IMP,...T("print(df['ventas'].apply(lambda x:x*2).iloc[0])")],'200'),
E('SOLO: 21.8 Trae pandas como pd, carga ventas.csv en df, dobla cada venta y muestra la mayor',[...IMP,...T("print(df['ventas'].apply(lambda x:x*2).max())")],'600',true),
E('SOLO: 21.9 Trae pandas como pd, carga ventas.csv en df y muestra cuántas letras trae el primer país',[...IMP,...T("print(df['pais'].apply(len).iloc[0])")],'6',true),
E('SOLO: 21.10 Trae pandas como pd, carga ventas.csv en df, dobla cada venta y muestra la suma',[...IMP,...T("print(df['ventas'].apply(lambda x:x*2).sum())")],'1500',true)]},
{nombre:'22. Duplicados',ejercicios:[
E('22.1 Trae pandas como pd, carga ventas.csv en df, con duplicated en pais muestra cuántos países se repiten',[...IMP,...T("print(df['pais'].duplicated().sum())")],'1'),
E('22.2 Trae pandas como pd, carga ventas.csv en df, con drop_duplicates subset pais muestra cuántas filas quedan',[...IMP,...T("print(len(df.drop_duplicates(subset='pais')))")],'3'),
E('22.3 Trae pandas como pd, carga ventas.csv en df y muestra cuántas filas completas se repiten',[...IMP,...T("print(df.duplicated().sum())")],'0'),
E('22.4 Trae pandas como pd, carga ventas.csv en df, quita filas repetidas y muestra cuántas quedan',[...IMP,...T("print(len(df.drop_duplicates()))")],'4'),
E('22.5 Trae pandas como pd, carga ventas.csv en df y muestra cuántas ventas se repiten',[...IMP,...T("print(df['ventas'].duplicated().sum())")],'0'),
E('22.6 Trae pandas como pd, carga ventas.csv en df, un renglón por venta, muestra cuántas quedan',[...IMP,...T("print(len(df.drop_duplicates(subset='ventas')))")],'4'),
E('22.7 Trae pandas como pd, carga ventas.csv en df, sin países repetidos muestra la suma de ventas',[...IMP,...T("print(df.drop_duplicates(subset='pais')['ventas'].sum())")],'450'),
E('SOLO: 22.8 Trae pandas como pd, carga ventas.csv en df, sin países repetidos muestra cuántos países distintos quedan',[...IMP,...T("print(df.drop_duplicates(subset='pais')['pais'].nunique())")],'3',true),
E('SOLO: 22.9 Trae pandas como pd, carga ventas.csv en df, sin países repetidos muestra la primera venta',[...IMP,...T("print(df.drop_duplicates(subset='pais')['ventas'].iloc[0])")],'100',true),
E('SOLO: 22.10 Trae pandas como pd, carga ventas.csv en df y muestra cuántos países se repiten',[...IMP,...T("print(df['pais'].duplicated().sum())")],'1',true)]},
{nombre:'23. Tipos',ejercicios:[
E('23.1 Trae pandas como pd, carga ventas.csv en df, con astype float pasa ventas a decimal y muestra su tipo',[...IMP,...T("print(df['ventas'].astype(float).dtype)")],'float64'),
E('23.2 Trae pandas como pd, carga ventas.csv en df, con astype str pasa ventas a texto y muestra la primera',[...IMP,...T("print(df['ventas'].astype(str).iloc[0])")],'100'),
E('23.3 Trae pandas como pd, carga ventas.csv en df, con astype int pasa ventas a entero y muestra la suma',[...IMP,...T("print(df['ventas'].astype(int).sum())")],'750'),
E('23.4 Trae pandas como pd, carga ventas.csv en df, pasa pais a texto y muestra su tipo',[...IMP,...T("print(df['pais'].astype(str).dtype)")],'object'),
E('23.5 Trae pandas como pd, carga ventas.csv en df, pasa ventas a decimal y muestra la suma',[...IMP,...T("print(df['ventas'].astype(float).sum())")],'750.0'),
E('23.6 Trae pandas como pd, carga ventas.csv en df, pasa ventas a texto y muestra la última',[...IMP,...T("print(df['ventas'].astype(str).iloc[3])")],'150'),
E('23.7 Trae pandas como pd, carga ventas.csv en df, pasa ventas a decimal y muestra la primera',[...IMP,...T("print(df['ventas'].astype(float).iloc[0])")],'100.0'),
E('SOLO: 23.8 Trae pandas como pd, carga ventas.csv en df y muestra el tipo de la columna ventas sin cambiarla',[...IMP,...T("print(df['ventas'].dtype)")],'int64',true),
E('SOLO: 23.9 Trae pandas como pd, carga ventas.csv en df, pasa ventas a decimal y muestra el promedio',[...IMP,...T("print(df['ventas'].astype(float).mean())")],'187.5',true),
E('SOLO: 23.10 Trae pandas como pd, carga ventas.csv en df, pasa ventas a decimal y muestra su tipo',[...IMP,...T("print(df['ventas'].astype(float).dtype)")],'float64',true)]},
{nombre:'24. Ventanas',ejercicios:[
E('24.1 Trae pandas como pd, carga ventas.csv en df, con rolling(2) promedio móvil, muestra el segundo valor',[...IMP,...T("print(df['ventas'].rolling(2).mean().iloc[1])")],'150.0'),
E('24.2 Trae pandas como pd, carga ventas.csv en df, con rolling(2) suma móvil, muestra el último valor',[...IMP,...T("print(df['ventas'].rolling(2).sum().iloc[3])")],'450.0'),
E('24.3 Trae pandas como pd, carga ventas.csv en df, con cumsum suma acumulada, muestra el último valor',[...IMP,...T("print(df['ventas'].cumsum().iloc[3])")],'750'),
E('24.4 Trae pandas como pd, carga ventas.csv en df, con pct_change cambio porcentual, muestra el segundo valor',[...IMP,...T("print(df['ventas'].pct_change().iloc[1])")],'1.0'),
E('24.5 Trae pandas como pd, carga ventas.csv en df, suma acumulada, muestra el segundo valor',[...IMP,...T("print(df['ventas'].cumsum().iloc[1])")],'300'),
E('24.6 Trae pandas como pd, carga ventas.csv en df, promedio móvil de 2, muestra el último valor',[...IMP,...T("print(df['ventas'].rolling(2).mean().iloc[3])")],'225.0'),
E('24.7 Trae pandas como pd, carga ventas.csv en df, suma móvil de 2, muestra el segundo valor',[...IMP,...T("print(df['ventas'].rolling(2).sum().iloc[1])")],'300.0'),
E('SOLO: 24.8 Trae pandas como pd, carga ventas.csv en df, suma acumulada, muestra el primer valor',[...IMP,...T("print(df['ventas'].cumsum().iloc[0])")],'100',true),
E('SOLO: 24.9 Trae pandas como pd, carga ventas.csv en df, cambio porcentual, muestra el último valor',[...IMP,...T("print(df['ventas'].pct_change().iloc[3])")],'-0.5',true),
E('SOLO: 24.10 Trae pandas como pd, carga ventas.csv en df, suma acumulada, muestra el último valor',[...IMP,...T("print(df['ventas'].cumsum().iloc[3])")],'750',true)]},
{nombre:'25. Exportar',ejercicios:[
E('25.1 Trae pandas como pd, carga ventas.csv en df, con to_csv guarda df en salida.csv sin índice y muestra listo',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print('listo')")],'listo'),
E('25.2 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leer salida.csv y muestra cuántas filas trae',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(len(pd.read_csv('salida.csv')))")],'4'),
E('25.3 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leerlo y muestra sus columnas',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(list(pd.read_csv('salida.csv').columns))")],"['pais', 'ventas']"),
E('25.4 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leerlo y muestra la suma de ventas',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(pd.read_csv('salida.csv')['ventas'].sum())")],'750'),
E('25.5 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leerlo y muestra el primer país',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(pd.read_csv('salida.csv')['pais'].iloc[0])")],'Mexico'),
E('25.6 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leerlo y muestra su tamaño',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(pd.read_csv('salida.csv').shape)")],'(4, 2)'),
E('25.7 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leerlo y muestra el promedio de ventas',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(pd.read_csv('salida.csv')['ventas'].mean())")],'187.5'),
E('SOLO: 25.8 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leerlo y muestra la última venta',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(pd.read_csv('salida.csv')['ventas'].iloc[3])")],'150',true),
E('SOLO: 25.9 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leerlo y muestra cuántas columnas trae',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(len(pd.read_csv('salida.csv').columns))")],'2',true),
E('SOLO: 25.10 Trae pandas como pd, carga ventas.csv en df, guarda en salida.csv, vuelve a leerlo y muestra cuántas filas trae',[...IMP,...T("df.to_csv('salida.csv',index=False)⏎print(len(pd.read_csv('salida.csv')))")],'4',true)]},
{nombre:'26. Proyecto final',ejercicios:[
E('26.1 Trae pandas como pd, carga sucio.csv en df y muestra cuántas filas trae df',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(len(df))"),'5'),
E('26.2 Trae pandas como pd, carga sucio.csv en df, con isna muestra cuántos huecos trae df',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(df.isna().sum().sum())"),'1'),
E('26.3 Trae pandas como pd, carga sucio.csv en df, con dropna quita huecos y muestra cuántas filas quedan',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(len(df.dropna()))"),'4'),
E('26.4 Trae pandas como pd, carga sucio.csv en df, quita huecos y repetidos, muestra la suma de ventas',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(df.dropna().drop_duplicates()['ventas'].sum())"),'550.0'),
E('26.5 Trae pandas como pd, carga sucio.csv en df y muestra cuántas filas completas se repiten',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(df.duplicated().sum())"),'1'),
E('26.6 Trae pandas como pd, carga sucio.csv en df, quita repetidos y muestra cuántas filas quedan',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(len(df.drop_duplicates()))"),'4'),
E('26.7 Trae pandas como pd, carga sucio.csv en df y muestra los nombres de las columnas',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(list(df.columns))"),"['pais', 'ventas']"),
E('SOLO: 26.8 Trae pandas como pd, carga sucio.csv en df, quita huecos y repetidos, muestra cuántas filas quedan',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(len(df.dropna().drop_duplicates()))"),'3',true),
E('SOLO: 26.9 Trae pandas como pd, carga sucio.csv en df, quita huecos y repetidos, muestra el promedio de ventas',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(df.dropna().drop_duplicates()['ventas'].mean())"),'183.33333333333334',true),
E('SOLO: 26.10 Trae pandas como pd, carga sucio.csv en df, quita huecos y repetidos, muestra la suma de ventas',T("import pandas as pd⏎df=pd.read_csv('sucio.csv')⏎print(df.dropna().drop_duplicates()['ventas'].sum())"),'550.0',true)]}
];

// Explicaciones de chamba: una línea por ejercicio, qué te pediría un jefe.
// Máximo 3 renglones en pantalla: unos 130 caracteres por texto.
const EXPL=[
['print muestra resultados en pantalla, es tu forma de ver qué hizo el código.','Las comillas dicen: esto es texto, no un número ni una orden.','Sin comillas es número y Python puede operar con él.','Otro número, misma idea: lo que no lleva comillas se calcula.','Texto guardado tal cual, así se escriben nombres y etiquetas.','Python calcula antes de imprimir, como una calculadora.','Sin ayuda: texto entre comillas dentro del print.'],
['Una variable es una caja con nombre: guardas un dato y lo reutilizas.','En chamba guardarías ventas, precios, totales, con nombre claro.','Así se calcula un ingreso: precio por cantidad, sin calculadora.','Las variables también guardan texto, como un país o un cliente.','Utilidad es ventas menos gastos: tu primera cuenta de negocio.','Puedes reasignar: la caja guarda el último valor que le metas.','Sin ayuda: guarda, luego imprime la caja.'],
['Una lista guarda muchos datos en orden, como una columna de Excel.','Python cuenta desde 0: el primer elemento es el [0].','El [1] es el segundo. Este detalle tumba a medio mundo.','len cuenta elementos: ¿cuántos registros traigo?','sum suma la lista entera sin que sumes a mano.','Las listas también guardan texto: países, clientes, productos.','Sin ayuda: corchetes, comas, y a imprimir.'],
['if decide: si se cumple la condición, hace algo. Así se ponen alertas.','Comparar contra un umbral es lo que hace un reporte diario.','Ojo: == compara, = guarda. Confundirlos es error clásico.','Mezclas lista con condición: el primer dato contra una meta.','>= es mayor o igual: la meta se cumple también empatando.','Detectar ventas bajas a tiempo es literalmente una chamba.','Sin ayuda: condición, dos puntos, sangría.'],
['for repite una orden por cada elemento: adiós copiar y pegar.','range(3) cuenta 0, 1, 2. Sirve pa repetir algo n veces.','Recorrer nombres es lo mismo que recorrer ventas.','Dentro del ciclo operas cada elemento, como subir precios.','range(1,4) empieza en 1 y se detiene antes del 4.','Tres ventas, tres vueltas, cero esfuerzo extra.','Sin ayuda: for, variable, in, lista, dos puntos.'],
['Importar es traer la herramienta. Sin import, Python no conoce pandas.','read_csv abre el archivo de tu jefe y lo deja en df. len cuenta filas.','iloc[0] es la primera fila. Python cuenta desde 0, también en tablas.','Antes de trabajar, revisa qué columnas trae. Nunca asumas.','Sumar una columna entera: en Excel es fórmula, aquí una línea.','La primera venta es iloc[0] sobre la columna ventas.','len(df.columns) cuenta columnas: el ancho de tu tabla.','Sin ayuda: segundo país, iloc[1].','Sin ayuda: última venta, iloc[3].','Sin ayuda: último país, iloc[3].'],
['head te enseña las primeras filas pa ver si el archivo viene bien.','tail es el final del archivo, ahí se esconden los totales raros.','shape es filas por columnas: el tamaño real de tu base.','max encuentra la venta más alta sin ordenar nada.','Sin ayuda: shape, con paréntesis.'],
['dtype dice el tipo de la columna. Si ventas sale object, viene sucia.','object es texto. Los nombres de país siempre son object.','isna marca huecos. Contarlos es el primer paso de limpiar.','mean es el promedio de la columna, directo.','Sin ayuda: columna, punto, mean.'],
['Filtrar es quedarte con las filas que cumplen algo, como en Excel.','Filtras México y sumas: la pregunta más común de un jefe.','iloc[0] agarra la primera fila del resultado.','Filtrar por monto: ventas grandes, clientes VIP, lo que pidan.','Sin ayuda: filtro entre corchetes y luego sum.'],
['& es Y: dos condiciones a la vez. Cada una entre paréntesis.','México y ventas altas: segmentar así es trabajo diario.','| es O: México o Perú, cualquiera de los dos entra.','Entre 100 y 200: dos condiciones unidas por &.','Sin ayuda: paréntesis, &, paréntesis.'],
['groupby junta filas por país y suma cada montón. LA herramienta.','size cuenta filas por grupo: registros por país.','Promedio por grupo: ¿qué país vende mejor en promedio?','El máximo por grupo: la mejor venta de cada país.','Sin ayuda: groupby, columna, sum.'],
['sort_values ordena la tabla. La primera fila es la venta menor.','ascending=False ordena al revés: arriba el mayor, como un top.','También ordena texto, alfabéticamente.','La última fila ordenada es el máximo, otra forma de llegar.','Sin ayuda: sort_values con ascending=False.'],
['Los archivos reales traen huecos. Primero se cuentan, luego se decide.','dropna quita filas incompletas, cuando el hueco no se inventa.','fillna rellena el hueco con 0: como decir no vendió nada.','Rellenar con 200 es suponer un valor típico. Tú decides.','Sin ayuda: dropna y len pa contar las que quedan.'],
['Crear columnas es calcular: doble, impuesto, margen, lo que pidan.','Sumar 10 a toda la columna de una vez, sin ciclo.','Dividir entre 2 toda la columna: porcentajes y mitades.','Contar columnas confirma que la nueva sí se creó.','Sin ayuda: df[corchete] igual a la operación.'],
['value_counts cuenta cada valor: el resumen más pedido.','nunique dice cuántos distintos hay: ¿cuántos países traigo?','La mediana resiste valores extremos mejor que el promedio.','agg aplica un resumen por nombre, útil con varios a la vez.','Sin ayuda: value_counts y el valor entre corchetes.'],
['merge une dos tablas por una columna común, como BUSCARV pero bien.','Ya unidas, cada venta trae su capital. Así se enriquecen datos.','La unión suma columnas: ventas más capital.','Contar distintos confirma que no se duplicó nada raro.','Sin ayuda: merge con on igual a la columna común.'],
['pivot_table es la tabla dinámica de Excel, en código.','El mismo pivote con promedio en vez de suma.','Una fila por país: el resumen que va en la presentación.','Leer un valor del pivote es corchete y corchete.','Sin ayuda: index, values, aggfunc.'],
['Las fechas llegan como texto. to_datetime las vuelve operables.','Ya convertida, .dt.month saca el mes de cada fecha.','Y .dt.year saca el año. Así se agrupa por periodo.','Ventas por mes: la gráfica que todo jefe pide al cierre.','Sin ayuda: convertir primero, luego .dt.month.'],
['.str.upper pasa a mayúsculas: limpiar nombres inconsistentes.','contains busca texto dentro de texto: ¿cuántos traen ex?','len sobre texto cuenta letras, detecta claves mal capturadas.','lower a minúsculas: homogeneizar antes de agrupar.','Sin ayuda: .str.upper y iloc.'],
['apply aplica una función a cada valor. lambda es función chiquita.','apply(len) mide cada texto sin escribir ciclo.','map transforma una columna valor por valor.','Cuando la operación no es simple, lambda la resuelve.','Sin ayuda: apply, lambda, x, dos puntos.'],
['duplicated marca repetidos. En bases reales siempre hay.','drop_duplicates con subset deja un renglón por país.','Filas idénticas completas: el duplicado más descarado.','Quitar duplicados antes de sumar evita contar doble.','Sin ayuda: duplicated y sum pa contarlos.'],
['astype convierte tipos: ventas a decimal, sin sorpresas.','A texto cuando el número es clave o código, no cantidad.','Convertir a entero antes de sumar deja el resultado limpio.','Confirmar el tipo después es hábito de gente cuidadosa.','Sin ayuda: astype(float) y dtype.'],
['rolling es ventana móvil: promedio de los últimos 2.','Suma móvil: tendencia sin ruido de un solo día.','cumsum es acumulado: cuánto llevamos, renglón por renglón.','pct_change es crecimiento porcentual, pan del economista.','Sin ayuda: cumsum y la última fila.'],
['to_csv guarda tu tabla limpia. index=False, sin numeritos de más.','Guardar y volver a leer confirma que quedó bien.','Las columnas guardadas son las que recibirá quien siga.','La suma tras guardar debe coincidir: control de calidad.','Sin ayuda: to_csv, read_csv, len.'],
['Proyecto final: dataset sucio como los de verdad. Primero, su tamaño.','Contar huecos antes de tocar nada.','Quitar huecos y ver cuántas filas sobreviven.','Limpiar y sumar: esto es prueba técnica de contratación.','Sin ayuda: dropna, drop_duplicates, sum. Ya sabes.']
];
// ===== 10 por nivel: tal como están escritos, 7 guiados + 3 solos =====
NIVELES.forEach((n,idx)=>{
EXPL[idx]=(EXPL[idx]||[]).slice(0,10);
while(EXPL[idx].length<10)EXPL[idx].push('Sin ayuda: tipealo de cero, nombres y valores como dice la misión.');
});
// Explicaciones cortas de los ejercicios donde arranca cada mundo
EXPL[0][1]='Las comillas dicen: esto es texto, una etiqueta. Sin comillas es número y Python opera con él. Confundirlos es el primer golpe.';
EXPL[5][0]='pandas se importa como pd, siempre, y la tabla vive en df, corto de DataFrame. Ese par de nombres lo tipeas en todo el mundo.';
EXPL[5][1]='💼 df es tu tabla ya tragada, una fila por cacería. len(df) cuenta las filas. Los grises son NaN: quitan vida. El dropna() verde limpia.';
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
// Solo si nivel actual
const necesitaPandas=()=>progreso.nivel>=5;
let pyodide=null;
// Carga Python con límite y reintento
async function cargarPython(){
const limite=new Promise((_,r)=>setTimeout(()=>r(new Error('tardó más de 40 segundos')),40000));
return Promise.race([
loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'}),
limite]);
}
const pyodideListo=(async()=>{
try{pyodide=await cargarPython();}
catch(e){pyodide=await cargarPython();}
const e=$('estadoPython');e.textContent='🐍 Python listo';e.classList.add('listo');
setTimeout(()=>e.style.display='none',3000);
if(necesitaPandas()){
$('estadoBienvenida').textContent='🐼 Cargando pandas...';
try{await cargarPandas(true);}catch(e){}
}
const b=$('estadoBienvenida');b.textContent='🐍 Todo listo';b.classList.add('listo');
$('btnJugar').disabled=false;
if(!necesitaPandas())setTimeout(()=>cargarPandas(true),1500);
})().catch(err=>{
$('estadoPython').textContent='🐍 Python no cargó';
$('estadoBienvenida').textContent='🐍 No cargó: '+err.message+' · toca pa reintentar';
$('estadoBienvenida').onclick=()=>location.reload();
});
// Carga pandas y archivos
async function cargarPandas(silencioso){
if(!pyodide)await pyodideListo;
if(pyodide._pandas)return;
if(pyodide._cargandoPandas)return pyodide._cargandoPandas;
if(!silencioso)$('salida').textContent='🐼 Cargando pandas...';
pyodide._cargandoPandas=(async()=>{
await pyodide.loadPackage(['pandas','sqlite3']);
await pyodide.runPythonAsync('import pandas as pd');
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
const cv=$('juego'),ctx=cv.getContext('2d'),CELDA=40;
const esAncha=innerWidth>900;
const COLS=esAncha?22:16,FILAS=esAncha?10:12;
cv.width=COLS*CELDA;cv.height=FILAS*CELDA;
let serpiente,dir,dirNueva,comidas,indice,vidas,timer,ejercicio,pausado=true;
let poderes=[],pasos=0,pandaEnPaso=-1,derivadaEnPaso=-1;
let obstaculos=[],crecerPendiente=0,dropnaEnPaso=-1;
let escudoActivo=false,escudoPendiente=false,lentoHasta=0;
let empezado=false,mensajePendiente='',presa=null,rondaConError=false;
let historiaYaMostrada=-1;
// Vidas según el mundo
function vidasDelMundo(){
return 3;
}
// Mini clases que salen como disclaimer, después del disclaimer del mundo
const MINIS={
5:{icono:'🐼',titulo:'Mini clase · 6.1',texto:'Empiezas comiendo mapaches, que aún no son pandas. Aquí las presas son tablas: cacerías, territorios, presas, todo revuelto en archivos que nadie limpió. Pandas es la herramienta pa tragártelas, como Excel pero con código. Por convención se importa como pd, y la tabla va a vivir en \'df\', corto de DataFrame. Acuérdate de ese nombre, lo vas a ver en todo este mundo.'}
};
let miniPendiente=null;
let ejecucionPrevia=null;
// Muestra historia del mundo
function quizaHistoria(){
if(presa||!empezado||progreso.ejercicio!==0)return;
const h=HISTORIAS[progreso.nivel];
if(!h||historiaYaMostrada===progreso.nivel)return;
historiaYaMostrada=progreso.nivel;
miniPendiente=MINIS[progreso.nivel]||null;
$('iconoHistoria').textContent=h.icono;
$('tituloHistoria').textContent=h.titulo;
$('textoHistoria').textContent=h.texto;
$('historia').style.display='flex';
pausado=true;$('btnPausa').textContent='▶';
}
$('btnSaltar').onclick=()=>{
if(miniPendiente){
const m=miniPendiente;miniPendiente=null;
$('iconoHistoria').textContent=m.icono;
$('tituloHistoria').textContent=m.titulo;
$('textoHistoria').textContent=m.texto;
return;
}
$('historia').style.display='none';
pausado=false;$('btnPausa').textContent='⏸';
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
&&!obstaculos.some(s=>s.x===c.x&&s.y===c.y)
&&!prohibidas.has(c.x+','+c.y)
&&(lejos||intentos>80))return c;
}
}
// Reinicia velocidad serpiente
function reiniciarTimer(){const n=progreso.nivel;const base=n<5?240:n<10?200:n<17?180:160;clearInterval(timer);timer=setInterval(mover,Date.now()<lentoHasta?440:base);}
// Actualiza pantalla bienvenida
function pintarBienvenida(){
$('especie').textContent=especie()+(progreso.datasets.length?' · '+progreso.datasets.length+' datasets capturados':'');
if(progreso.hechos.length||progreso.nivel>0||progreso.ejercicio>0)
$('textoBienvenida').textContent='Vas en el nivel '+NIVELES[progreso.nivel].nombre+' · 🪙 '+progreso.tokens+' tokens';
}
$('btnJugar').onclick=()=>{
empezado=true;$('bienvenida').style.display='none';
quizaHistoria();
if($('historia').style.display!=='flex'){pausado=false;$('btnPausa').textContent='⏸';}
};
// Cola de pedazos que esperan fuera del tablero (máximo 8 en pantalla)
let colaTokens=[];
function soltarComida(){
if(!colaTokens.length)return;
const item=colaTokens.shift();
const c=celdaLibre();
comidas.push({x:c.x,y:c.y,token:item.token,orden:item.orden});
}

// Prepara ejercicio actual
function iniciarEjercicio(){
if(!presa&&!(typeof junglaActiva!=='undefined'&&junglaActiva)){
if(progreso.ejercicio>=NIVELES[progreso.nivel].ejercicios.length)progreso.ejercicio=0;
ejercicio=NIVELES[progreso.nivel].ejercicios[progreso.ejercicio];
}
serpiente=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];dir=dirNueva={x:1,y:0};
vidas=vidasDelMundo();comidas=[];poderes=[];obstaculos=[];crecerPendiente=0;pasos=0;lentoHasta=0;rondaConError=false;
// Dropna con dado de 6: 1-2 al cuarto, 3-4 a la mitad, 5-6 a los tres cuartos
const dadoDropna=1+Math.floor(Math.random()*6);
dropnaEnFraccion=dadoDropna<=2?0.25:dadoDropna<=4?0.5:0.75;
dropnaSalio=false;
dropnaEnPaso=-1;
escudoActivo=escudoPendiente;escudoPendiente=false;
pandaEnPaso=15+Math.floor(Math.random()*45);
const dado=1+Math.floor(Math.random()*20);
derivadaEnPaso=dado>=10?15+Math.floor(Math.random()*45):-1;
$('tituloNivel').textContent=presa?'🎯 Presa del día · ronda '+(presa.ronda+1)+'/5 · aciertos '+presa.aciertos:NIVELES[progreso.nivel].nombre+' ('+(progreso.ejercicio+1)+'/'+NIVELES[progreso.nivel].ejercicios.length+')';
$('mision').textContent='🎯 '+ejercicio.mision;
$('explicacion').textContent=(presa||ejercicio.solo||(typeof junglaActiva!=='undefined'&&junglaActiva))?'':('💼 '+((EXPL[progreso.nivel]||[])[progreso.ejercicio]||''));
$('salida').textContent=mensajePendiente;mensajePendiente='';
// SOLO también se juega: nomás sin explicación, sin guía y sin decirte el siguiente pedazo
indice=0;pausado=!empezado;$('tipeo').style.display='none';
colaTokens=ejercicio.tokens.map((t,i)=>({token:t,orden:i}));
for(let i=0;i<8;i++)soltarComida();
if(progreso.nivel>=5)for(let i=0;i<3;i++){const c=celdaLibre();obstaculos.push({x:c.x,y:c.y});}
pintarCaja();
$('codigoGuia').style.display=ejercicio.solo?'none':'';
$('cajaCodigo').style.display=ejercicio.solo?'none':'';
$('siguiente').style.display=ejercicio.solo?'none':'';
$('btnPausa').textContent=pausado?'▶':'⏸';
reiniciarTimer();dibujar();quizaHistoria();
// El código se corre desde ahorita, pa que al comer la última pieza el popup salga luego luego
ejecucionPrevia=correrCodigo(codigoCompleto());
ejecucionPrevia.catch(()=>{});
}
// Arma código ya comido
function codigoArmado(){
return ejercicio.tokens.slice(0,indice).map(t=>t==='⏎'?'\n':t==='⇥'?'    ':t).join(' ').replace(/ ([(),:\[\]])/g,'$1').replace(/([(]) /g,'$1').replace(/\n /g,'\n');
}
// Arma el código completo del ejercicio, comido o no
function codigoCompleto(){
return ejercicio.tokens.map(t=>t==='⏎'?'\n':t==='⇥'?'    ':t).join(' ').replace(/ ([(),:\[\]])/g,'$1').replace(/([(]) /g,'$1').replace(/\n /g,'\n');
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
const io=obstaculos.findIndex(o=>o.x===cabeza.x&&o.y===cabeza.y);
if(io>=0){
obstaculos.splice(io,1);
if(perderVida()){if(presa){terminarRonda(false);return;}alert('Un NaN te contaminó. Otra vez.');iniciarEjercicio();return;}
$('salida').textContent='💥 ¡NaN! Dato faltante, -1 vida';
}
const ip=poderes.findIndex(p=>p.x===cabeza.x&&p.y===cabeza.y);
if(ip>=0){
const p=poderes.splice(ip,1)[0];sonidoPoder();crecio=true;
if(p.tipo==='panda'){vidas++;$('salida').textContent='🐼 ¡Panda! +1 vida';}
if(p.tipo==='derivada'){lentoHasta=Date.now()+10000;reiniciarTimer();$('salida').textContent='∂ ¡Derivada! Bajó la tasa de cambio: tiempo lento 10 seg';}
if(p.tipo==='dropna'){obstaculos=[];$('salida').textContent='🧹 ¡dropna()! Tabla limpia, sin huecos';}
pintarCaja();
}
const i=comidas.findIndex(c=>c.x===cabeza.x&&c.y===cabeza.y);
if(i>=0){
if(comidas[i].orden===indice){indice++;comidas.splice(i,1);soltarComida();sonidoComer();crecio=true;if(progreso.nivel>=5)crecerPendiente++;
// Dropna según el dado de 6: al cuarto, a la mitad o a los tres cuartos de los pedazos
if(!dropnaSalio&&obstaculos.length&&indice>=Math.ceil(ejercicio.tokens.length*dropnaEnFraccion)){dropnaSalio=true;const c=celdaLibre();poderes.push({x:c.x,y:c.y,tipo:'dropna',expira:Date.now()+10000});}
if(indice>=ejercicio.tokens.length){pausado=true;$('btnPausa').textContent='▶';$('salida').textContent='🐍 Ejecutando...';dibujar();setTimeout(ejecutar,150);}}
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
if(!crecio&&crecerPendiente>0){crecerPendiente--;crecio=true;}
if(!crecio)serpiente.pop();
dibujar();
}
// Azar fijo para fondos
function azarFijo(i){const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x);}
// Pinta fondo del tablero
function dibujarFondo(){
const f=fondo(),tipo=progreso.fondo||'cuadricula';
ctx.fillStyle=f.base;ctx.fillRect(0,0,cv.width,cv.height);
ctx.strokeStyle=f.linea;ctx.fillStyle=f.linea;ctx.lineWidth=1;
if(tipo==='cuadricula'||tipo==='papel'){
for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*CELDA,0);ctx.lineTo(x*CELDA,cv.height);ctx.stroke();}
for(let y=0;y<=FILAS;y++){ctx.beginPath();ctx.moveTo(0,y*CELDA);ctx.lineTo(cv.width,y*CELDA);ctx.stroke();}
}else if(tipo==='puntos'){
for(let x=0;x<COLS;x++)for(let y=0;y<FILAS;y++){ctx.beginPath();ctx.arc(x*CELDA+20,y*CELDA+20,2,0,7);ctx.fill();}
}else if(tipo==='estrellas'){
const g=ctx.createLinearGradient(0,0,0,cv.height);
g.addColorStop(0,'#05001a');g.addColorStop(.7,'#1b0640');g.addColorStop(1,'#2a0a4a');
ctx.fillStyle=g;ctx.fillRect(0,0,cv.width,cv.height);
for(let i=0;i<90;i++){
const t=azarFijo(i),x=t*cv.width,y=t*cv.height*.7+(azarFijo(i+500)-.5)*90;
ctx.fillStyle='rgba(200,180,255,'+(.12+azarFijo(i+900)*.25)+')';
ctx.beginPath();ctx.arc(x,y,1.4,0,7);ctx.fill();
}
for(let i=0;i<110;i++){
const x=azarFijo(i+2000)*cv.width,y=azarFijo(i+3000)*cv.height*.88;
const grande=i%22===0,mediana=i%5===0;
ctx.fillStyle='rgba(255,255,255,'+(grande?1:mediana?.85:.45)+')';
ctx.beginPath();ctx.arc(x,y,grande?2.4:mediana?1.6:1,0,7);ctx.fill();
if(grande){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-7,y);ctx.lineTo(x+7,y);ctx.moveTo(x,y-7);ctx.lineTo(x,y+7);ctx.stroke();}
}
ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.arc(cv.width-58,52,24,0,7);ctx.fill();
ctx.fillStyle='#0d0230';ctx.beginPath();ctx.arc(cv.width-44,44,21,0,7);ctx.fill();
ctx.fillStyle='#030d06';
for(let i=0;i<9;i++){const x=i*80-20,r=42+azarFijo(i+7000)*30;ctx.beginPath();ctx.arc(x,cv.height+6,r,Math.PI,0);ctx.fill();}
ctx.fillRect(0,cv.height-14,cv.width,14);
}else if(tipo==='cancha'){
for(let x=0;x<COLS;x+=2){ctx.fillStyle='rgba(255,255,255,.06)';ctx.fillRect(x*CELDA,0,CELDA,cv.height);}
ctx.strokeStyle=f.linea;ctx.lineWidth=3;
ctx.beginPath();ctx.arc(cv.width/2,cv.height/2,70,0,7);ctx.stroke();
ctx.beginPath();ctx.moveTo(cv.width/2,0);ctx.lineTo(cv.width/2,cv.height);ctx.stroke();
}else if(tipo==='selva'){
const g=ctx.createLinearGradient(0,0,0,cv.height);
g.addColorStop(0,'#14532d');g.addColorStop(1,'#071a0e');
ctx.fillStyle=g;ctx.fillRect(0,0,cv.width,cv.height);
ctx.fillStyle='rgba(255,240,170,.07)';
[[60,90],[210,70],[390,110],[540,60]].forEach(([x,ancho])=>{
ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+ancho,0);ctx.lineTo(x+ancho-150,cv.height);ctx.lineTo(x-150,cv.height);ctx.closePath();ctx.fill();
});
const hoja=(x,y,angulo,largo,color)=>{
ctx.save();ctx.translate(x,y);ctx.rotate(angulo);ctx.fillStyle=color;
ctx.beginPath();ctx.ellipse(largo/2,0,largo/2,largo/6,0,0,7);ctx.fill();
ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=2;
ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(largo,0);ctx.stroke();ctx.restore();
};
hoja(-10,-6,.5,190,'rgba(34,120,60,.55)');
hoja(-16,50,.95,150,'rgba(22,90,45,.55)');
hoja(cv.width+10,-6,Math.PI-.5,190,'rgba(34,120,60,.55)');
hoja(cv.width+16,60,Math.PI-.95,150,'rgba(22,90,45,.55)');
hoja(-10,cv.height+8,-.5,170,'rgba(18,75,38,.6)');
hoja(cv.width+10,cv.height+8,Math.PI+.5,170,'rgba(18,75,38,.6)');
ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=1;
for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*CELDA,0);ctx.lineTo(x*CELDA,cv.height);ctx.stroke();}
for(let y=0;y<=FILAS;y++){ctx.beginPath();ctx.moveTo(0,y*CELDA);ctx.lineTo(cv.width,y*CELDA);ctx.stroke();}
}else if(tipo==='arcade'){
ctx.fillStyle='#1a001f';ctx.fillRect(0,0,cv.width,cv.height);
ctx.strokeStyle='rgba(255,0,229,.22)';ctx.lineWidth=1;
for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*CELDA,0);ctx.lineTo(x*CELDA,cv.height);ctx.stroke();}
for(let y=0;y<=FILAS;y++){ctx.beginPath();ctx.moveTo(0,y*CELDA);ctx.lineTo(cv.width,y*CELDA);ctx.stroke();}
for(let i=0;i<60;i++){
const x=Math.floor(azarFijo(i+11000)*COLS)*CELDA+14;
const y=Math.floor(azarFijo(i+12000)*FILAS)*CELDA+14;
ctx.fillStyle=i%4===0?'rgba(255,140,240,.8)':'rgba(255,0,229,.35)';
ctx.fillRect(x,y,i%4===0?7:5,i%4===0?7:5);
}
ctx.fillStyle='rgba(0,0,0,.22)';
for(let y=0;y<cv.height;y+=4)ctx.fillRect(0,y,cv.width,1.6);
}
}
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
obstaculos.forEach(o=>{
ctx.fillStyle='#444';ctx.beginPath();ctx.roundRect(o.x*CELDA+3,o.y*CELDA+8,CELDA-6,24,8);ctx.fill();
ctx.fillStyle='#ff5252';ctx.font='bold 14px Arial';ctx.fillText('NaN',o.x*CELDA+CELDA/2,o.y*CELDA+25);
});
ctx.font='bold 15px Arial';
poderes.forEach(p=>{
if(p.expira-Date.now()<2000&&Math.floor(Date.now()/250)%2)return;
if(p.tipo==='panda'){ctx.font='26px Arial';ctx.fillText('🐼',p.x*CELDA+CELDA/2,p.y*CELDA+30);}
else if(p.tipo==='dropna'){ctx.font='bold 13px Arial';ctx.fillStyle='#69f0ae';ctx.fillText('dropna()',p.x*CELDA+CELDA/2,p.y*CELDA+26);}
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
const enPopup=$('tipeo').style.display==='flex';
// Dentro del popup: espacio revisa, y ya revisado, espacio avanza
if(enPopup){
// Anticheat: Ctrl+V y Ctrl+X no entran en el tipeo
if((e.ctrlKey||e.metaKey)&&['v','x'].includes(e.key.toLowerCase())){
e.preventDefault();e.stopPropagation();sonidoError();
return;
}
if((e.key===' '||e.code==='Space'||e.key==='Enter')&&avanzarPendiente){
e.preventDefault();e.stopPropagation();
$('btnSiguiente').click();
return;
}
if(e.key===' '&&e.target.id==='txtTipeo'&&normalizar($('txtTipeo').value)===normalizar(codigoCompleto())){
e.preventDefault();e.stopPropagation();
$('btnRevisar').click();
return;
}
return;
}
if(e.target.tagName==='TEXTAREA')return;
const k=e.key.toLowerCase();
if(k==='arrowup'||k==='w'){girar(0,-1);e.preventDefault();}
if(k==='arrowdown'||k==='s'){girar(0,1);e.preventDefault();}
if(k==='arrowleft'||k==='a'){girar(-1,0);e.preventDefault();}
if(k==='arrowright'||k==='d'){girar(1,0);e.preventDefault();}
// En el juego: espacio es pausa y play
if(k===' '||k==='p'){alternarPausa();e.preventDefault();}
if(k==='enter')ejecutar();
},true);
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
// Anticheat: en el tipeo no se pega ni se arrastra, se escribe
['paste','drop'].forEach(ev=>$('txtTipeo').addEventListener(ev,e=>{
e.preventDefault();sonidoError();
alert('🚫 Sin pegar, tipealo tú. Así se te queda.');
}));
// Pinta el resultado como terminal: línea por línea, variables y lo que imprimió
function pintarResultado(filas,lineas,tabla){
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let html='';
if(filas&&filas.length){
html='<div class="terminal"><div class="termBarra">🐍 Python · paso a paso</div><pre>';
filas.forEach(f=>{
const codigo=(lineas&&lineas[f.linea-1])?lineas[f.linea-1].trim():'';
if(codigo)html+='<span class="termPrompt">&gt;&gt;&gt;</span> '+esc(codigo)+'\n';
if(f.vars)html+='<span class="termVars">    '+esc(f.vars)+'</span>\n';
if(f.imprimio)html+='<span class="termSalida">'+esc(f.imprimio)+'</span>\n';
});
if(tabla)html+='<span class="termVars">    tu df:</span>\n<span class="termSalida">'+esc(tabla)+'</span>\n';
html+='</pre></div>';
}
if($('resultado'))$('resultado').innerHTML=html;
if($('resultadoTipeo'))$('resultadoTipeo').innerHTML=html;
if(html&&$('codigoGuia'))$('codigoGuia').style.display='none';
}
// Corre el código y devuelve el resultado, sin pintar nada
// Las ejecuciones se forman en fila: si corren dos a la vez,
// comparten el setStdout y la salida sale duplicada
let colaPython=Promise.resolve();
function correrCodigo(codigo){
const p=colaPython.then(()=>correrCodigoReal(codigo));
colaPython=p.catch(()=>{});
return p;
}
async function correrCodigoReal(codigo){
if(!pyodide)await pyodideListo;
if(progreso.nivel>=5||presa)await cargarPandas(true);
// Las tres tablas y la base del río, se crean una sola vez
if((progreso.nivel>=5||presa)&&!pyodide._tablas){
pyodide.FS.writeFile('cacerias.csv','territorio,presas\nrio,12\nselva,8\npantano,15\nclaro,6\nrio,20\nselva,11\npantano,9\nrio,14\nclaro,7\nselva,18\npantano,22\nrio,5\nclaro,16\nselva,10\npantano,13\nrio,23\nclaro,9\nselva,14\npantano,7\nrio,17\nclaro,21\nselva,6\npantano,19\nrio,10\n');
pyodide.FS.writeFile('esfuerzo.csv','territorio,esfuerzo\nrio,4\nselva,6\npantano,5\nclaro,3\nrio,7\nselva,5\npantano,4\nrio,6\nclaro,3\nselva,8\npantano,9\nrio,2\nclaro,6\nselva,4\npantano,5\nrio,8\nclaro,4\nselva,6\npantano,3\nrio,7\nclaro,8\nselva,3\npantano,7\nrio,4\n');
pyodide.FS.writeFile('territorios.csv','territorio,madriguera,calor\nrio,orilla,28\nrio,tronco,27\nrio,piedra,29\nrio,raiz,26\nrio,arena,30\nrio,sombra,25\nrio,poza,27\nselva,helecho,24\nselva,liana,25\nselva,tronco,23\nselva,hojarasca,24\nselva,raiz,22\nselva,claro,26\npantano,lodo,27\npantano,junco,28\npantano,tronco,26\npantano,poza,27\npantano,raiz,25\npantano,sombra,24\nclaro,pasto,29\nclaro,piedra,30\nclaro,arbusto,28\nclaro,tronco,27\nclaro,arena,31\n');
// El río: las mismas tres tablas, ahora como base de datos
await pyodide.runPythonAsync("import sqlite3,pandas as pd\ncon=sqlite3.connect('jungla.db')\nfor t in ['cacerias','esfuerzo','territorios']:\n pd.read_csv(t+'.csv').to_sql(t,con,if_exists='replace',index=False)\ncon.close()");
pyodide._tablas=true;
}
const lineas=codigo.split('\n');
let salida='';pyodide.setStdout({batched:s=>salida+=s+'\n'});
const esPandas=/pandas|read_csv|read_sql|sqlite3|\bdf\b/.test(codigo);
let filasResultado,tablaResultado='';
if(esPandas){
// Camino rápido: sin rastreador, pandas se importa una vez y queda en caché
await pyodide.runPythonAsync('import pandas as pd');
await pyodide.runPythonAsync(codigo);
try{tablaResultado=await pyodide.runPythonAsync("'df' in globals() and df.to_string() or ''");}catch(e){}
filasResultado=lineas.map((l,i)=>({linea:i+1,vars:'',imprimio:i===lineas.length-1?salida.trim():''}));
}else{
// Corre el código con rastreador: anota cada línea y sus variables
pyodide.globals.set('__codigoPDQ',codigo);
const json=await pyodide.runPythonAsync(`
import sys, io, json, contextlib
__filas=[];__buf=io.StringIO();__visto=[0]
def __vars(loc):
    d=[]
    for k,v in loc.items():
        if k.startswith('__'): continue
        if isinstance(v,(int,float,str,bool)) or (isinstance(v,list) and len(v)<=8):
            d.append(f"{k} = {v!r}")
    return ", ".join(d)
def __rastreador(frame,evento,arg):
    if frame.f_code.co_filename!='<pdq>': return None
    if evento in ('line','return') and len(__filas)<60:
        texto=__buf.getvalue();nuevo=texto[__visto[0]:].strip();__visto[0]=len(texto)
        if __filas and nuevo: __filas[-1]['imprimio']=nuevo
        if evento=='line':
            __filas.append({'linea':frame.f_lineno,'vars':__vars(frame.f_locals),'imprimio':''})
    return __rastreador
__ns={}
try:
    with contextlib.redirect_stdout(__buf):
        sys.settrace(__rastreador)
        exec(compile(__codigoPDQ,'<pdq>','exec'),__ns)
finally:
    sys.settrace(None)
globals().update({k:v for k,v in __ns.items() if not k.startswith('__')})
json.dumps({'filas':__filas,'salida':__buf.getvalue()})
`);
const datos=JSON.parse(json);
salida=datos.salida;
filasResultado=datos.filas;
}
return {salida,lineas,filasResultado,tablaResultado};
}
// Muestra el resultado, ya corrido desde que arrancó el ejercicio
async function ejecutar(){
pausado=true;$('btnPausa').textContent='▶';
if(indice<ejercicio.tokens.length){$('salida').textContent='Te faltan pedazos. Sigue comiendo.';pausado=false;$('btnPausa').textContent='⏸';return;}
if(typeof junglaActiva!=='undefined'&&junglaActiva){
clearInterval(timerRival);timerRival=null;
sonidoAcierto();$('salida').textContent='🌴 ¡Le ganaste comiendo! Ahora ármalo con bloques.';
$('codigoGuia').textContent=codigoCompleto();
$('tipeo').style.display='flex';
resultadoPendiente=null;
return;
}
if($('resultado'))$('resultado').innerHTML='';
try{
const r=await (ejecucionPrevia||correrCodigo(codigoArmado()));
ejecucionPrevia=null;
if(r.salida.trim()===ejercicio.espera){
sonidoAcierto();$('salida').textContent='✅ ¡Correcto! Ahora tipéalo tú. Al darle REVISAR sale el paso a paso.';
$('codigoGuia').textContent='';
$('tipeo').style.display='flex';$('txtTipeo').value='';$('txtTipeo').focus();
// El paso a paso y la tabla quedan guardados, no se pintan hasta que el REVISAR salga bien
resultadoPendiente=()=>pintarResultado(r.filasResultado,r.lineas,r.tablaResultado);
}else{sonidoError();pintarResultado(r.filasResultado,r.lineas,r.tablaResultado);$('salida').textContent='❌ Salió: '+(r.salida.trim()||'(nada)')+' · Se esperaba: '+ejercicio.espera;}
}catch(err){sonidoError();alert(err.message);$('salida').textContent='❌ '+err.message;}
}
// Quita espacios pa comparar
function normalizar(s){return s.replace(/\s+/g,'');}
let avanzarPendiente=null;
let resultadoPendiente=null;
$('btnRevisar').onclick=()=>{
if(normalizar($('txtTipeo').value)!==normalizar(codigoCompleto())){
sonidoError();rondaConError=true;alert('❌ Casi. Compáralo con la misión, nombres incluidos.');return;
}
sonidoAcierto();
$('btnRevisar').style.display='none';
$('btnSiguiente').style.display='inline-block';
$('txtTipeo').disabled=true;
$('txtTipeo').blur();
// Ahora sí: sale el paso a paso y la tabla de lo que acabas de tipear
if(resultadoPendiente){resultadoPendiente();resultadoPendiente=null;}
avanzarPendiente=()=>{
$('tipeo').style.display='none';
$('btnRevisar').style.display='inline-block';
$('btnSiguiente').style.display='none';
$('txtTipeo').disabled=false;
pintarResultado([],[]);
progreso.stats.tipeados++;
if(typeof junglaActiva!=='undefined'&&junglaActiva){terminarRondaJungla(true);return;}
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
};
$('btnSiguiente').onclick=()=>{
if(avanzarPendiente){const f=avanzarPendiente;avanzarPendiente=null;f();}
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
// Tablas base del terrario, las mismas de los niveles
const TABLAS_TERRARIO={
'cacerias.csv':{nombre:'territorio',numero:'presas',filas:[['rio',12],['selva',8],['pantano',15],['claro',6],['rio',20],['selva',11],['pantano',9],['rio',14],['claro',7],['selva',18],['pantano',22],['rio',5],['claro',16],['selva',10],['pantano',13],['rio',23],['claro',9],['selva',14],['pantano',7],['rio',17],['claro',21],['selva',6],['pantano',19],['rio',10]]},
'esfuerzo.csv':{nombre:'territorio',numero:'esfuerzo',filas:[['rio',4],['selva',6],['pantano',5],['claro',3],['rio',7],['selva',5],['pantano',4],['rio',6],['claro',3],['selva',8],['pantano',9],['rio',2],['claro',6],['selva',4],['pantano',5],['rio',8],['claro',4],['selva',6],['pantano',3],['rio',7],['claro',8],['selva',3],['pantano',7],['rio',4]]}
};
// Datos reales del archivo
function datosDeArchivo(archivo){
if(TABLAS_TERRARIO[archivo])return TABLAS_TERRARIO[archivo];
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
[...Object.keys(TABLAS_TERRARIO),...progreso.datasets.filter(a=>!TABLAS_TERRARIO[a])].forEach(a=>{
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
Object.keys(TABLAS_TERRARIO).forEach(a=>{
const t=TABLAS_TERRARIO[a];
pyodide.FS.writeFile(a,t.nombre+','+t.numero+'\n'+t.filas.map(f=>f.join(',')).join('\n')+'\n');
});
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

if(matchMedia('(pointer:coarse)').matches){
document.querySelectorAll('button').forEach(b=>{
if(/[⬆⬇⬅➡↑↓←→]/.test(b.textContent))b.style.display='none';
});
}
let toqueGlobal=null;
document.addEventListener('touchstart',e=>{
toqueGlobal=e.touches[0];
},{passive:true});
document.addEventListener('touchmove',e=>{
if(!toqueGlobal||pausado)return;
e.preventDefault();
const dx=e.touches[0].clientX-toqueGlobal.clientX;
const dy=e.touches[0].clientY-toqueGlobal.clientY;
if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
if(Math.abs(dx)>Math.abs(dy))girar(dx>0?1:-1,0);
else girar(0,dy>0?1:-1);
toqueGlobal=e.touches[0];
},{passive:false});

/* ===== Cierre: tipeo, bloques o IA ===== */
(function(){
  const $id=id=>document.getElementById(id);
  const zona=$id('zonaBloques'), banco=$id('bancoBloques'),
    respuesta=$id('respuestaBloques'), txt=$id('txtTipeo'),
    btnRevisar=$id('btnRevisar'), guia=$id('codigoGuia');
  if(!zona||!banco||!respuesta||!txt) return;

  let modo='tipeo', codigoPreparado='', iaBien=true;

  const DISTRACTORES=['df','pd','print','sum','mean','count','groupby',
    'head','sort_values','[',']','(',')',"'rio'","'presas'","'territorio'",'=','+','>'];

  // Parte código en tokens
  function tokenizar(codigo){
    const tokens=[];
    codigo.split('\n').forEach((linea,i,arr)=>{
      const partes=linea.match(/'[^']*'|"[^"]*"|\d+\.?\d*|[A-Za-z_áéíóúñ][\wáéíóúñ]*|==|!=|>=|<=|\+=|-=|\*\*|[^\s]/g)||[];
      partes.forEach(t=>tokens.push(t));
      if(i<arr.length-1 && linea.trim()!=='') tokens.push('\n');
    });
    return tokens;
  }

  // Une tokens en código
  function unir(tokens){
    let s='';
    tokens.forEach(t=>{
      if(t==='\n'){ s=s.trimEnd()+'\n'; return; }
      if(s===''||s.endsWith('\n')||s.endsWith('(')||s.endsWith('[')||s.endsWith('.')) s+=t;
      else if(['.',',',')',']',':',';'].includes(t)) s+=t;
      else s+=' '+t;
    });
    return s;
  }

  // Revuelve arreglo al azar
  function revolver(a){
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }

  // Prepara banco de bloques
  function preparar(){
    const codigo=codigoCompleto().trim();
    if(!codigo||codigo===codigoPreparado) return;
    codigoPreparado=codigo;
    banco.innerHTML=''; respuesta.innerHTML=''; txt.value='';
    const correctos=tokenizar(codigo);
    const extras=revolver(DISTRACTORES.filter(d=>!correctos.includes(d))).slice(0,3);
    revolver(correctos.concat(extras)).forEach(t=>{
      const b=document.createElement('button');
      b.className='bloqueCodigo';
      b.textContent=t==='\n'?'↵':t;
      b.dataset.token=t;
      b.onclick=()=>{
        if(b.classList.contains('usado')) return;
        b.classList.add('usado');
        const copia=document.createElement('button');
        copia.className='bloqueCodigo';
        copia.textContent=b.textContent;
        copia.dataset.token=t;
        copia.onclick=()=>{copia.remove();b.classList.remove('usado');};
        respuesta.appendChild(copia);
      };
      banco.appendChild(b);
    });
  }

  // Mete error tipo IA
  function codigoIA(){
    const codigo=codigoCompleto().trim();
    const cambios=[
      [/>=/,'>'],[/<=/,'<'],[/==/,'='],[/\.mean\(\)/,'.sum()'],
      [/\.sum\(\)/,'.mean()'],[/iloc\[0\]/,'iloc[1]'],
      [/\.head\(\)/,'.tail()'],[/ascending=False/,'ascending=True'],
      [/'presas'/,"'rio'"],[/'rio'/,"'presas'"],
      [/\+/,'-'],[/-/,'+'],[/\*/,'/'],[/\//,'*'],
      [/\bTrue\b/,'False'],[/\bFalse\b/,'True'],
      [/\d+/,n=>String(+n+1)]
    ].filter(([re])=>re.test(codigo));

    // De cada tres, uno bien
    let bolsa=JSON.parse(localStorage.getItem('pdqBolsaIA')||'[]');
    if(!bolsa.length) bolsa=revolver([true,false,false]);
    iaBien=bolsa.pop()||!cambios.length;
    localStorage.setItem('pdqBolsaIA',JSON.stringify(bolsa));

    if(iaBien) return codigo;
    const [re,mal]=cambios[Math.floor(Math.random()*cambios.length)];
    return codigo.replace(re,mal);
  }

  // Muestra modo escogido
  function pintarModo(){
    $id('cierreEleccion').style.display='none';
    $id('cierreTrabajo').style.display='';
    $id('zonaTipeo').style.display=modo==='tipeo'?'':'none';
    zona.style.display=modo==='bloques'?'block':'none';
    $id('zonaIA').style.display=modo==='ia'?'':'none';
    $id('tituloCierre').textContent=
      modo==='ia'?'🤖 Revisa lo que hizo la IA':
      modo==='bloques'?'🧱 Ármalo con bloques':'⌨️ Ahora tipealo tú';
    if(modo==='bloques'){codigoPreparado='';preparar();}
    if(modo==='ia'){
      $id('iaCodigo').textContent=codigoIA();
      $id('iaCorreccion').style.display='none';
      $id('txtIA').value='';
    }
    if(modo==='tipeo') txt.focus();
  }

  $id('btnModoTipeo').onclick=()=>{modo='tipeo';pintarModo();};
  $id('btnModoBloques').onclick=()=>{modo='bloques';pintarModo();};
  $id('btnModoIA').onclick=()=>{modo='ia';pintarModo();};

  $id('btnIABien').onclick=()=>{
    if(!iaBien){alert('❌ Traía error y se te fue. Revísalo otra vez.');return;}
    txt.value=codigoCompleto();
    btnRevisar.click();
  };
  $id('btnIAMal').onclick=()=>{
    if(iaBien){alert('❌ Ese estaba bien. No corrijas lo que no está mal.');return;}
    $id('iaCorreccion').style.display='';
    $id('txtIA').focus();
  };
  /* Antes de tu revisión de siempre, se rellena
     el textarea según el modo y se pinta la salida */
  btnRevisar.addEventListener('click',()=>{
    if(modo==='bloques')
      txt.value=unir([...respuesta.children].map(b=>b.dataset.token));
    if(modo==='ia'&&$id('iaCorreccion').style.display!=='none')
      txt.value=$id('txtIA').value;
    const bien=normalizar(txt.value)===normalizar(codigoCompleto());
    $id('salidaCierre').textContent=bien?ejercicio.espera:
      'Todavía no sale eso. Compara con lo de arriba 🎯';
  },true);

   /* Cada que se abre el popup: elección primero,
     resultado esperado visible todo el rato */
  new MutationObserver(()=>{
    if($id('tipeo').style.display!=='flex') return;
    $id('tituloCierre').textContent='¿Cómo lo cerramos?';
    $id('cierreEleccion').style.display='';
    $id('cierreTrabajo').style.display='none';
    $id('resultadoEsperado').textContent=ejercicio.espera||'🌴 Ronda de jungla';
    if(typeof junglaActiva!=='undefined'&&junglaActiva){modo='bloques';pintarModo();}
    $id('salidaCierre').textContent='(todavía nada)';
    guia.style.display=ejercicio.solo?'none':'';
  }).observe($id('tipeo'),{attributes:true,attributeFilter:['style']});
})();
