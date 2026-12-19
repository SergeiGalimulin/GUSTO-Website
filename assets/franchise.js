const byId=id=>document.getElementById(id);
function update(){
 const kz=byId('market').value==='kz', n=Number(byId('count').value), d=Number(byId('cups').value);
 const fx=kz?467.52/83.7233:1, price=kz?700:160, cost=40*fx, fixed=10000*fx, cap=n*5000*(kz?467.52:83.7233);
 const money=x=>Math.round(x).toLocaleString('ru-RU')+(kz?' ₸':' ₽');
 const rev=d*n*price, variable=d*n*(cost+price*.11), month=(rev-variable)*30-fixed*n, year=(rev-variable)*365-fixed*n*12;
 byId('unit').textContent='Порция 350 мл — '+money(price)+'. Ингредиенты и упаковка — '+cost.toFixed(2).replace('.',',')+(kz?' ₸':' ₽')+'.';
 byId('fixed').textContent='В месяц на аппарат закладываем аренду '+money(5000*fx)+', электричество '+money(3000*fx)+' и обслуживание '+money(2000*fx)+'.';
 byId('result').innerHTML=Number.isSafeInteger(n)&&n>0?'Операционный результат за 30 дней<b>'+money(month)+'</b>'+[['Оборудование',money(cap)],['Выручка за 30 дней',money(rev*30)],['Расходы за 30 дней',money(variable*30+fixed*n)],['Годовая выручка',money(rev*365)],['Результат за год',money(year)],['Результат за год / цена оборудования',Math.round(year/cap*100)+'%'],['Простая окупаемость',(cap/month).toFixed(1).replace('.',',')+' мес.']].map(([a,b])=>'<div class="pair"><span>'+a+'</span><strong>'+b+'</strong></div>').join(''):'Укажите целое число аппаратов от 1.';
}
byId('calc').addEventListener('input',update);update();
byId('region').onclick=()=>byId('exclusive').checked=true;
byId('request').onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(e.target);
 if(!data.has('Интерес к эксклюзивности'))data.set('Интерес к эксклюзивности','Нет');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['\ufeffФраншиза GUSTO — предварительная заявка\n'+Array.from(data,([k,v])=>k+': '+v).join('\n')],{type:'text/plain;charset=utf-8'}));
 a.download='GUSTO-franchise.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};