'use strict';
// All examples are local. Model material and shell preference have separate state.
(() => {
  const stroke=$('stroke'), velocity=$('velocity'), display=$('travelMeter').closest('.bezel');
  const materials={silver:'Satin silver',graphite:'Graphite',marine:'Marine blue',rose:'Rose'};
  let position=64, direction=1, running=false, frame, previous;
  function draw() {
    const mm=position.toFixed(1);
    stroke.value=position;
    stroke.setAttribute('aria-valuetext',mm+' millimetres');
    $('distance').value=mm;
    Datum.level(display,position,100);
    $('motionMode').textContent=running ? (direction>0?'Extending':'Retracting') : 'Manual';
    const shift=position*279/166;
    const x=235-shift;
    $('rod').setAttribute('transform','translate('+(14-shift)+' 0)');
    $('witness').setAttribute('d','M'+x+' 95V174M235 95V165');
    $('measureLine').setAttribute('d','M'+x+' 101H235');
    $('rodTick').setAttribute('x',x);
    $('measureText').setAttribute('x',235-shift/2);
    $('measureText').textContent=mm+' mm';
  }
  function tick(now) {
    if(!running)return;
    position+=direction*velocity.value*Math.min(.1,(now-previous)/1000);
    if(position>=100||position<=0){
      direction*=-1;
      position=Math.min(100,Math.max(0,position));
    }
    previous=now;
    draw();
    frame=requestAnimationFrame(tick);
  }
  function play(on) {
    running=on;
    cancelAnimationFrame(frame);
    $('run').firstElementChild.textContent=on?'Ⅱ  Pause':'▶  Run cycle';
    if(on){
      previous=performance.now();
      frame=requestAnimationFrame(tick);
    }
    draw();
  }
  function rate(v) {
    velocity.value=v;
    velocity.dispatchEvent(new Event('sync'));
    $('speed').value=velocity.value;
    $('slower').disabled=velocity.value===velocity.min;
    $('faster').disabled=velocity.value===velocity.max;
  }
  function housing(id) {
    $('housingPaint').setAttribute('fill','var(--dt-'+id+')');
    $('housingName').value=materials[id];
    for(const b of $('housing').children)press(b,b.dataset.model===id);
  }
  for(const [id,label] of Object.entries(materials)){
    const b=swatch(label,id,()=>housing(id));
    b.dataset.model=id;
    if(id==='graphite')b.style.setProperty('--sample-ink','white');
    $('housing').append(b);
  }
  function guides() {
    $('dimensions').style.display=$('showDims').checked?'':'none';
    $('axisLine').style.display=$('showAxis').checked?'':'none';
  }
  function reset() {
    direction=1;
    position=64;
    rate(40);housing('silver');
    $('showDims').checked=$('showAxis').checked=true;
    guides();play(false);
  }
  $('run').onclick=()=>play(!running);
  $('home').onclick=reset;
  stroke.oninput=()=>{position=+stroke.value;play(false)};
  velocity.oninput=()=>rate(velocity.value);
  $('slower').onclick=()=>rate(+velocity.value-5);
  $('faster').onclick=()=>rate(+velocity.value+5);
  $('showDims').onchange=$('showAxis').onchange=guides;
  addEventListener('hashchange',()=>{if(running && $('assembly').hidden)play(false)});
  document.addEventListener('visibilitychange',()=>{if(running && document.hidden)play(false)});
  reset();

  for(const finish of ['steel','aluminum']){
    for(const tint of tintNames){
      const cell=node('div','dt pair'),panel=node('div','fitted emphasis');
      cell.dataset.theme=finish;
      cell.dataset.tint=tint;
      panel.append(node('span','mono',titleCase(finish)+' / '+titleCase(tint)),node('i','fastener'));
      const bezel=node('div','bezel'),glass=node('div','display optical','64.0 mm');
      bezel.append(glass);
      cell.append(panel,bezel);
      $('pairs').append(cell);
    }
  }
  function monitor() {
    const v=$('gainMute').checked?0:+$('gain').value;
    $('gainValue').value=v;
    $('gain').disabled=$('gainMute').checked;
    Datum.level(document.querySelector('#contexts .bezel'),v,100);
  }
  $('gain').oninput=$('gainMute').onchange=monitor;
  monitor();
  let fontSize=15;
  function resizeText(delta) {
    fontSize+=delta;
    document.querySelector('.reading article').style.fontSize=fontSize+'px';
    $('smallerType').disabled=fontSize<=13;
    $('largerType').disabled=fontSize>=21;
  }
  $('largerType').onclick=()=>resizeText(2);
  $('smallerType').onclick=()=>resizeText(-2);
  const checks=all('.touch-sample input'),history=[];
  function report() {
    $('taskCount').value=checks.filter(i=>i.checked).length+' / '+checks.length;
    $('taskUndo').disabled=!history.length;
  }
  checks.forEach(i=>i.onchange=()=>{history.push(i);report()});
  $('taskUndo').onclick=()=>{
    const i=history.pop();
    i.checked=!i.checked;
    if(!history.length)i.focus();
    report();
  };
  all('.fastener,.indent,.machining,.perforation').forEach(el=>el.setAttribute('aria-hidden','true'));
})();
