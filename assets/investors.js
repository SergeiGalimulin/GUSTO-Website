(()=>{
const el=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2,minimumFractionDigits:2}).format(n)+' $';
function draw(){
 const [a,v,p,r]=['amount','valuation','profit','rate'].map(id=>el(id).valueAsNumber);
 el('pct').textContent=r+'%';
 const valid=[a,v,p,r].every(Number.isFinite)&&v>=.01&&a>=0&&a<=v&&p>=0&&p<=1e12&&v<=1e12;
 el('metrics').hidden=!valid;
 el('err').textContent=valid?'':'Проверьте поля. Оценка должна быть положительной и не меньше вложения. Допустимы суммы от 0 до 1 трлн долларов.';
 if(!valid){el('annual').textContent='—';return}
 const share=a/v,pool=p*r/100,annual=pool*share;
 el('annual').textContent=money(annual);
 el('pool').textContent=money(pool);
 el('share').textContent=(share*100).toLocaleString('ru-RU',{maximumSignificantDigits:6})+'%';
 el('yield').textContent=a?(annual/a*100).toLocaleString('ru-RU',{maximumFractionDigits:3})+'%':'—';
 el('dist').style.width=(p?r:0)+'%';
 el('out').textContent=p?'Выплатить '+r+'%':'Прибыль равна нулю';
 el('kept').textContent=p?'Оставить '+(100-r)+'%':'';
}
['amount','valuation','profit','rate'].forEach(id=>el(id).oninput=draw);
el('quick').onclick=e=>{if(e.target.tagName==='BUTTON'){el('amount').value=e.target.textContent;draw()}};
el('zero').onclick=()=>{el('rate').value=0;draw()};
el('reset').onclick=()=>{document.querySelectorAll('#calc input').forEach(n=>n.value=n.defaultValue);draw()};
draw();
if(!el('events'))return;
const btns=[...el('events').querySelectorAll('button')];
function demo(i){
 btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 el('topic').textContent=i?'Школа организаторов':'Знакомство с GUSTO';
 el('code').textContent='Код приглашения · '+(i?'TEAM-02':'MEET-01');
 const data=i?[['Приглашены',12],['Прошли обучение',9],['Провели встречу',4]]:[['Переходы по ссылке',120],['Записались',48],['Посетили встречу',36],['Запросили материалы',21]];
 el('bars').innerHTML=data.map(([label,n])=>'<div>'+label+'<b>'+n+'</b></div><span style="width:'+100*n/data[0][1]+'%"></span>').join('');
}
btns.forEach((b,j)=>b.onclick=()=>demo(j));demo(0);
el('save').onclick=()=>{
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([['GUSTO · Вопросы к команде','Как прошёл пилот и сколько точек работает?','Какие расходы учтены в прибыли?','Кто владеет технологиями и аппаратами?','Кто эмитент и как проверить документы?','Какие права, комиссии и риски у инвестора?','Как принимается решение о выплатах?','Как выйти из проекта и что произойдёт при новом выпуске акций?','На каких условиях можно организовать встречу?'].join(String.fromCharCode(10))],{type:'text/plain;charset=utf-8'}));
 link.download='GUSTO-questions.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
};
})();