(()=>{
const el=id=>document.getElementById(id);
const amount=el('amount'),quick=[...el('quick').querySelectorAll('button')];
// 2027–2029, conditional amounts per dollar invested. Round only for display.
const payments=[0.03072945702009972,0.8604671096179464,0.9075076969194432];
const exitPrice=12.629318778790365;
const number=(n,d=0)=>n.toLocaleString('ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d});
const money=n=>'$'+number(n,2);
function draw(){
 const n=amount.valueAsNumber,ok=Number.isInteger(n)&&n>=100&&n<=1875000&&n%100===0;
 el('err').hidden=ok;
 el('err').textContent=ok?'':'Введите сумму от $100 до $1 875 000 с шагом $100.';
 amount.setAttribute('aria-invalid',String(!ok));
 el('metrics').hidden=el('schedule').hidden=!ok;
 quick.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.amount===n)));
 if(!ok){el('ownership').textContent='—';return}
 el('ownership').textContent=(n*100/9375000).toLocaleString('ru-RU',{maximumFractionDigits:10})+'%';
 el('units').textContent=number(n/100)+' / '+number(n);
 let total=0;
 payments.forEach((v,i)=>{
  total+=n*v;
  el('yr'+i).textContent=money(n*v);
  el('sum'+i).textContent=money(total);
 });
 const value=n*exitPrice;
 el('annual').textContent=money(total);
 el('yield').textContent=number(total/n*100,2)+'%';
 el('valuation').textContent=money(value);
 el('gain').textContent=money(value-n);
 el('proceeds').textContent=money(total+value);
 el('net').textContent=money(total+value-n);
}
amount.addEventListener('input',draw);
quick.forEach(b=>b.onclick=()=>{amount.value=b.dataset.amount;draw()});
draw();

const btns=[...el('events').querySelectorAll('a,button')];
function demo(i){
 btns[1].setAttribute('aria-pressed',String(i===1));
 el('topic').textContent=i?'Школа организаторов':'Знакомство с GUSTO';
 el('code').textContent='Код приглашения · '+(i?'TEAM-02':'MEET-01');
 const data=i?[['Приглашены',12],['Прошли обучение',9],['Провели встречу',4]]:[['Переходы по ссылке',120],['Записались',48],['Посетили встречу',36],['Запросили материалы',21]];
 el('bars').innerHTML=data.map(([label,n])=>'<div>'+label+'<b>'+n+'</b></div><span style="width:'+100*n/data[0][1]+'%"></span>').join('');
}
btns.forEach((b,j)=>b.onclick=()=>demo(j===1&&b.getAttribute("aria-pressed")==="true"?0:j));demo(0);
el('save').onclick=()=>{
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([['GUSTO · Вопросы к команде','Как прошёл пилот и сколько точек работает?','Какие расходы учтены в прибыли?','Кто владеет технологиями и аппаратами?','Кто эмитент и как проверить документы?','Какие права, комиссии и риски у инвестора?','Как принимается решение о выплатах?','Как выйти из проекта и что произойдёт при новом выпуске акций?','На каких условиях можно организовать встречу?'].join(String.fromCharCode(10))],{type:'text/plain;charset=utf-8'}));
 link.download='GUSTO-questions.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
};
})();