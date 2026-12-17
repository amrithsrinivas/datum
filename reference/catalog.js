'use strict';
const $=id=>document.getElementById(id);
const all=q=>Array.from(document.querySelectorAll(q));
function node(tag,cls,text){
  const n=document.createElement(tag);
  n.className=cls;
  if(text!==undefined)n.textContent=text;
  return n;
}
function key(cls,label,handler){
  const b=node('button','key '+cls);
  b.append(node('span','',label));
  if(handler)b.onclick=handler;
  return b;
}
function press(b,on){b.setAttribute('aria-pressed',on)}
function status(text){$('status').textContent=text}
const sections=all('main section');
const digits=n=>String(n).padStart(2,'0');
sections.forEach((s,i)=>{
  s.classList.add('deck');
  if(s.dataset.group)$('index').append(node('b','legend muted',s.dataset.group));
  const a=node('a','',s.dataset.title);
  a.prepend(node('span','mono muted',digits(i)));
  a.href='#'+s.id;
  $('index').append(a);
  $('jump').add(new Option(s.dataset.title,s.id));
});
function show(){
  const active=sections.find(s=>s.id===location.hash.slice(1))||$('assembly');
  sections.forEach(s=>s.hidden=s!==active);
  all('nav a').forEach(a=>a.hash==='#'+active.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('jump').value=active.id;
  document.querySelector('h1').textContent=active.dataset.title;
  $('serial').textContent=digits(sections.indexOf(active))+'  /  '+digits(sections.length-1);
  $('source').href='../'+(active.dataset.guide || 'components/'+active.id+'.md');
  document.querySelector('main').scrollTop=0;
  status('Ready');
}
$('jump').onchange=e=>location.hash=e.target.value;
window.onhashchange=show;
show();
const tintNames = getComputedStyle(document.body).getPropertyValue('--dt-tints').trim().split(' ');
const titleCase = s => s[0].toUpperCase()+s.slice(1);
function swatch(label, variable, choose) {
  const b = key('swatch','',choose);
  b.setAttribute('aria-label',label);
  b.title = label;
  b.style.setProperty('--sample','var(--dt-'+variable+')');
  return b;
}
for(const id of tintNames){
  const b=swatch(titleCase(id),'tint-'+id,()=>{
    DatumAppearance.chooseTint(id);
    syncFinish();
    status(titleCase(id)+' shell');
  });
  b.dataset.choice=id;
  $('tints').append(b);
}
function syncFinish(){
  $('tintName').textContent=titleCase(DatumAppearance.tint);
  for(const b of $('tints').children)press(b,b.dataset.choice===DatumAppearance.tint);
  for(const name of ['aluminum','steel'])press($(name),DatumAppearance.current===name);
}
syncFinish();
for(const id of ['aluminum','steel'])$(id).onclick=()=>{
  DatumAppearance.choose(id);
  syncFinish();
  status($(id).textContent+' finish');
};
let cycle=0;
function cycles(n){cycle=n;$('cycles').value=String(n).padStart(3,'0');status(n?'Cycle complete':'Ready')}
$('start').onclick=()=>cycles(cycle+1);
$('reset').onclick=()=>cycles(0);
const materials=['Bone','Resin','Metal','Marine','Rose','Signal'];
materials.forEach((name,i)=>{
  const s=node('div','spec'),cls=['','black','metal','blue','pink','signal'][i];
  const hex=getComputedStyle(document.body).getPropertyValue('--dt-'+['bone','resin','metal','marine','rose','signal'][i]).trim().toUpperCase();
  const b=key(cls,name,()=>{status(name+' · '+hex);$('start').className='key '+cls;
    $('materialName').textContent=name;
    for(const [j,el] of all('#cap stop').entries())el.setAttribute('stop-color','color-mix(in srgb,'+hex+','+['white 36%','white 6%','black 6%'][j]+')');
    for(const [j,el] of all('#lip stop').entries())el.setAttribute('stop-color','color-mix(in srgb,'+hex+',black '+[50,20,40][j]+'%)');
    const accent=getComputedStyle(b).color;
    document.querySelector('#cutaway g').setAttribute('fill',accent);
    const edge=all('#cutaway use');
    edge[0].setAttribute('stroke','color-mix(in srgb,'+hex+',black 55%)');
    edge[3].setAttribute('stroke','color-mix(in srgb,'+hex+',white 45%)')});
  b.title='Try '+name+' on Start';s.append(b,node('small','mono muted',hex));
  $('finishes').append(s);
  $('materialList').append(new Option(name,name));
});
['Rest','Hover','Down','Latched','Focus','Disabled'].forEach((state,i)=>{
  const s=node('div','spec');
  const b=key('metal '+state.toLowerCase(),'Preview');
  if(i===3)press(b,true);
  if(i===5)b.disabled=true;
  b.inert=true;
  s.append(b,node('small','mono muted',state));$('states').append(s);
});
let copies=1,proofs=[];
function amount(n){
  copies=Math.min(99,Math.max(1,n));
  $('quantity').value=copies+(copies===1?' copy':' copies');
  $('less').disabled=copies===1;$('more').disabled=copies===99;
}
function queue(){
  $('print').textContent='Local proof queue · '+proofs.reduce((a,b)=>a+b,0)+' copies';
  $('undoPrint').disabled=!proofs.length;
}
amount(1);
$('less').onclick=()=>amount(copies-1);$('more').onclick=()=>amount(copies+1);
$('make').onclick=()=>{proofs.push(copies);queue()};
$('undoPrint').onclick=()=>{proofs.pop();queue()};
function options(open){
  $('options').hidden=!open;$('expand').setAttribute('aria-expanded',open);
  $(open?'pair':'expand').focus();
}
$('expand').onclick=()=>options($('options').hidden);
$('options').onkeydown=e=>{
  if(e.key==='Escape')options(false);
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();$(e.target.id==='pair'?'single':'pair').focus()}
};
$('pair').onclick=()=>{amount(2);options(false)};
$('single').onclick=()=>{amount(1);options(false)};
['Compact','Standard','Touch'].forEach((n,i)=>{
  const s=node('div','spec');s.dataset.density=n.toLowerCase();
  const b=key('metal',n,()=>status(n+' · '+b.offsetHeight+' px'));
  s.append(b,node('span','mono muted',[28,32,44][i]+' px'));$('densities').append(s);
});
$('chip').onclick=e=>{let on=e.currentTarget.getAttribute('aria-pressed')!=='true';press($('chip'),on);$('chip').textContent=on?'✓ Vector':'Vector'};
all('#modes button').forEach(b=>b.onclick=()=>all('#modes button').forEach(other=>press(other,b===other)));
const dial=document.querySelector('#adjustment .dial input');
function level(value){
  const v=Math.round(Math.min(100,Math.max(0,value)));
  for(const input of [dial,$('fader'),$('exact'),$('number')])input.value=v;
  dial.dispatchEvent(new Event('sync'));
  Datum.level($('meter').closest('.bezel'),v,100);
  $('subtract').disabled=!v;$('add').disabled=v===100;
}
dial.oninput=$('fader').oninput=e=>level(+e.target.value);
$('exact').onchange=e=>level(e.target.value===''?+dial.value:+e.target.value);
$('subtract').onclick=()=>level(+dial.value-1);
$('add').onclick=()=>level(+dial.value+1);
$('low').oninput=$('high').oninput=e=>{
  if(+$('low').value>+$('high').value)e.target.value=$(e.target.id==='low'?'high':'low').value;
  $('interval').value=$('low').value+'–'+$('high').value;
};
$('find').oninput=e=>$('matches').textContent=materials.filter(n=>n.toLowerCase().includes(e.target.value.toLowerCase())).join(' · ')||'No matching finishes';
$('width').oninput=e=>{
  const v=Number(e.target.value),valid=Number.isFinite(v)&&v>=1&&v<=100;
  e.target.setAttribute('aria-invalid',!valid);$('rangeError').textContent=valid?'':'Enter a width from 1 to 100 mm.';
};
all('#tabs button').forEach(b=>{
  b.onclick=()=>{
    all('#tabs button').forEach(t=>{t.setAttribute('aria-selected',t===b);t.tabIndex=t===b?0:-1});
    $('layer').textContent=b.id==='front'?'Front · Printed markings':'Back · Mounting points';
    $('layer').setAttribute('aria-labelledby',b.id);
  };
  b.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
      e.preventDefault();const t=$(e.key==='Home'?'front':e.key==='End'?'back':b.id==='front'?'back':'front');t.focus();t.click()
    }
  };
});
let page=1;
function go(n){page=n;$('page').value=n+' / 5';$('prev').disabled=n===1;$('next').disabled=n===5}
$('next').onclick=()=>go(page+1);$('prev').onclick=()=>go(page-1);
const parts=['Pin','Collar','Guide','Body'],widths=[8,12,24,62];
let ascending=true;
function select(i){
  all('#rows tr').forEach((row,j)=>{row.classList.toggle('selected',j===i);row.querySelector('input').checked=j===i});
  $('selected').textContent=parts[i]+' · '+widths[i].toFixed(2)+' mm';
}
parts.forEach((name,i)=>{
  const row=$('rows').insertRow(),label=node('label','check',name),input=node('input');
  input.type='radio';input.name='part';input.onchange=()=>select(parts.indexOf(name));label.prepend(input);row.insertCell().append(label);
  const cell=row.insertCell();cell.textContent=widths[i].toFixed(2)+' mm';cell.className='number';
  row.insertCell().textContent=i===1?'Review':'Pass';
  const b=node('button','',name);b.onclick=()=>select(parts.indexOf(name));$('parts').append(b);
});
select(1);
$('sort').onclick=()=>{
  ascending=!ascending;parts.reverse();widths.reverse();
  $('rows').append(...all('#rows tr').reverse());
  $('sort').parentNode.setAttribute('aria-sort',ascending?'ascending':'descending');
  $('sort').textContent='Width '+(ascending?'↑':'↓');
};
$('progress').oninput=()=>{$('count').value=$('progress').value;Datum.level($('bar').closest('.bezel'),+$('progress').value,25)};
$('progress').oninput();
$('retry').onclick=()=>{$('retryLabel').textContent='Demo sync complete';$('retry').disabled=true};
function dialog(clear){
  $('dialogTitle').textContent=clear?'Clear the proof queue?':'Apply changes?';
  $('confirmText').textContent=clear?'Clear':'Apply';
  $('dialog').returnValue='';
  $('dialog').onclose=()=>{
    if($('dialog').returnValue==='ok'){
      if(clear){proofs=[];queue()}else $('decision').textContent='Changes applied';
    }else if(!clear)$('decision').textContent='Canceled';
  };
  $('dialog').showModal();
}
$('clear').onclick=()=>dialog(true);$('launch').onclick=()=>dialog(false);
$('hint').onfocus=$('hint').onmouseenter=$('hint').onclick=()=>$('tip').hidden=false;
$('hint').onblur=$('hint').onmouseleave=()=>$('tip').hidden=true;
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('tip').hidden=true});
$('openSheet').onclick=()=>$('sheet').hidden=false;$('hideSheet').onclick=()=>$('sheet').hidden=true;
let split=50,origin=50,pointer=null;
function resize(n){
  split=Math.max(25,Math.min(75,n));$('split').style.gridTemplateColumns='minmax(0,'+split+'fr) auto minmax(0,'+(100-split)+'fr)';
  $('sep').setAttribute('aria-valuenow',Math.round(split));$('ratio').value=Math.round(split)+'%';
}
const step=px=>resize(split+px*100/($('split').clientWidth-$('sep').offsetWidth));
$('smaller').onclick=()=>step(-16);$('bigger').onclick=()=>step(16);
$('sep').onpointerdown=e=>{pointer=e.pointerId;origin=split;$('sep').setPointerCapture(e.pointerId)};
$('sep').onpointermove=e=>{if($('sep').hasPointerCapture(e.pointerId))resize(100*(e.clientX-$('split').getBoundingClientRect().left)/$('split').clientWidth)};
$('sep').onpointercancel=()=>resize(origin);
$('sep').onkeydown=e=>{
  if(e.key==='Escape'){resize(origin);if(pointer!==null&&$('sep').hasPointerCapture(pointer))$('sep').releasePointerCapture(pointer)}
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step((e.shiftKey?16:4)*(e.key==='ArrowLeft'?-1:1))}
};
for(let i=1;i<=12;i++)$('channels').append(node('div','mono','Channel '+digits(i)));
$('scrub').oninput=()=>{
  const i=+$('scrub').value;$('cursor').setAttribute('transform','translate('+((i-2)*105)+' 0)');
  $('sample').value=i+' s · '+[20,52,35,81,64][i]+'%';
};
const samples=[
  ['Empty','No drawing yet','Start with a blank drawing or import a file.','Create drawing',6],
  ['Loading','Checking geometry','Reading the drawing…','Cancel',0],
  ['Error','Cannot open drawing','The original is intact. Try the saved copy.','Restore copy',6],
  ['Offline','Working locally','Two edits are waiting to sync.','Reconnect',6],
  ['Onboarding','Your first drawing','Begin with an empty work surface.','Skip hints',0],
  ['Recovery','Newer local version','Both revisions are available.','Keep local',6],
  ['Ready','Drawing available','Changes saved in this example.','Close',0]
];
function simulate(i){
  const [,name,detail,action,next]=samples[i];$('sampleState').className='panel '+(i===0?'draft':'paper');
  $('empty').replaceChildren(node('h2','',name),node('p','',detail),key('signal',action,()=>simulate(next)));
  all('#sim button').forEach((b,j)=>press(b,i===j));
}
samples.forEach(([label],i)=>$('sim').append(key('compact',label,()=>simulate(i))));
simulate(0);
for(const name of 'sun moon mute sound cube down check orbit hand grid minus plus fit reset play pause globe home save code'.split(' ')){
  const a=node('a','mono'),img=node('img');a.href=img.src='../assets/icons/'+name+'.svg';img.alt='';a.append(img,name);$('icons').append(a)
}
$('tone').src='tone.wav';
Datum.mount(document.body);
$('sound').onchange=e=>Datum.setSound(e.target.checked);
level(65);
