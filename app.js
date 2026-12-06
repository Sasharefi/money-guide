(() => {
const $=id=>document.getElementById(id), key='sasharefi-tracker-v1';
let data={goal:'Моя мечта',amount:120000,checked:Array(100).fill(false)};
try{const d=JSON.parse(localStorage.getItem(key));if(d&&typeof d.goal==='string'&&Number.isFinite(d.amount)&&d.amount>0&&d.amount<=1e12&&Array.isArray(d.checked)&&d.checked.length===100){data={goal:d.goal.slice(0,80),amount:d.amount,checked:d.checked.map(Boolean)}}}catch{}
const rub=n=>new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:2}).format(n);
$('goal').value=data.goal;$('amount').value=data.amount;
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{$('status').textContent='Браузер не разрешает сохранить прогресс. Распечатайте трекер, чтобы не потерять отметки.'}}
function render(){const count=data.checked.filter(Boolean).length;const valid=$('amount').validity.valid&&Number($('amount').value)>0;$('goal-title').textContent=data.goal.trim()||'Моя цель';$('cell-value').textContent=valid?'Клеточка = '+rub(data.amount/100):'Укажите сумму цели';$('saved').textContent=valid?rub(data.amount*count/100):'—';$('percent').textContent=count+'%';$('print').disabled=!valid;[...$('grid').children].forEach((b,i)=>{b.setAttribute('aria-pressed',String(data.checked[i]));b.setAttribute('aria-label','Шаг '+(i+1)+(valid?', '+rub(data.amount/100):''))})}
for(let i=0;i<100;i++){const b=document.createElement('button');b.type='button';b.addEventListener('click',()=>{data.checked[i]=!data.checked[i];render();save()});$('grid').appendChild(b)}
$('goal').addEventListener('input',e=>{data.goal=e.target.value;render();save()});$('amount').addEventListener('input',e=>{if(e.target.validity.valid&&Number(e.target.value)>0){data.amount=Number(e.target.value);save()}render()});
$('reset').addEventListener('click',()=>{data.checked.fill(false);render();save();$('status').textContent='Отметки сброшены.'});$('print').addEventListener('click',()=>{if($('amount').reportValidity())window.print()});
function progress(){const h=document.documentElement;const max=h.scrollHeight-innerHeight;document.querySelector('.reading-progress').style.width=(max>0?scrollY/max*100:0)+'%'}addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);render();progress();
})();
