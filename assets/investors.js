(()=>{
const el=id=>document.getElementById(id);
const amount=el('amount'),quick=[...el('quick').querySelectorAll('button')];
function draw(){
 const n=amount.valueAsNumber,ok=Number.isInteger(n)&&n>=100&&n<=1875000&&n%100===0;
 el('err').hidden=ok;
 el('err').textContent=ok?'':'Введите сумму от $100 до $1 875 000 с шагом $100.';
 amount.setAttribute('aria-invalid',String(!ok));
 el('metrics').hidden=!ok;
 if(!ok)el('ownership').textContent='—';
 quick.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.amount===n)));
 if(ok){
 const share=n/9375000, dividend=50000*share;
 el('ownership').textContent=(share*100).toLocaleString('ru-RU',{maximumFractionDigits:10})+'%';
 el('annual').textContent='$'+dividend.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2});
 el('yield').textContent=(dividend/n*100).toLocaleString('ru-RU',{maximumFractionDigits:3})+'%';
 el('packs').textContent=(n/100).toLocaleString('ru-RU');
 el('shares').textContent=n.toLocaleString('ru-RU');
 }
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