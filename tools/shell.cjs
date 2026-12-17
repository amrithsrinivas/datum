// Maintenance-only. All output is static and can be sampled without a browser.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path'), fs=require('node:fs');
const {shell:atlas}=require('../atlas.json');
const {shell:checks}=require('../verification/component-checks.json');
const tokens=require('../tokens/resolved.json');
const root=path.resolve(__dirname,'..');
const directory=path.join(root,'reference','shell');
const capture=process.argv.includes('--capture');

async function compare(p,actual,file,regions=[]){
  if(capture){
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,actual);
    return;
  }
  const expected=fs.readFileSync(file);
  if(actual.equals(expected))return;
  const error=await p.evaluate(async ({images,regions})=>{
    const [a,b]=await Promise.all(images.map(async base64=>{
      const img=new Image();
      img.src='data:image/png;base64,'+base64;
      await img.decode();
      const canvas=document.createElement('canvas');
      canvas.width=img.width;canvas.height=img.height;
      const ctx=canvas.getContext('2d');
      ctx.drawImage(img,0,0);
      return ctx;
    }));
    const {width,height}=a.canvas;
    if(width!==b.canvas.width||height!==b.canvas.height)return Infinity;
    let worst=0;
    for(const box of [[0,0,width,height],...regions]){
      const x=a.getImageData(...box).data,y=b.getImageData(...box).data;
      let sum=0;
      for(let i=0;i<x.length;i++)sum+=Math.abs(x[i]-y[i]);
      worst=Math.max(worst,sum/(x.length*.75));
    }
    return worst;
  },{images:[actual,expected].map(i=>i.toString('base64')),regions});
  assert(error<checks.referenceMeanError,path.basename(file)+' changed by '+error);
}

async function skin(open,browser){
  const [w,h]=atlas.cellLogical;
  const rows=1+Math.max(...Object.values(atlas.rows).flatMap(r=>Object.values(r)));
  const p=await open(browser,w*atlas.columns,h*rows,{deviceScaleFactor:atlas.scale});
  await p.evaluate(atlas=>{
    document.body.replaceChildren();
    document.body.className='';
    document.body.style='margin:0;display:block;background:transparent';
    const style=document.createElement('style');
    style.textContent='.dt .dial i:after{display:none}.dt .grip{margin:0}.dt .slider{margin:0}';
    document.head.append(style);
    const [w,h]=atlas.cellLogical;
    const classes={fastener:'fastener',indent:'indent',perforation:'perforation',machining:'machining',
      thumb:'alloy-thumb',glass:'display optical',slotCompact:'indent short',faderGrip:'slider grip',
      plate:'fitted',emphasis:'fitted emphasis',bezel:'bezel',dial:'dial'};
    function cell(id,part,index,theme,tint){
      const surface=document.createElement('div');
      surface.className='dt';
      surface.dataset.theme=theme;surface.dataset.tint=tint;
      const x=(index%atlas.columns)*w,y=Math.floor(index/atlas.columns)*h;
      surface.style='background:transparent;position:absolute;display:grid;place-items:center;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
      const layer=document.createElement('div');
      layer.className=classes[id];
      layer.style.width=part.size[0]+'px';
      layer.style.height=part.size[1]+'px';
      if(id==='dial')layer.append(document.createElement('i'));
      surface.append(layer);
      document.body.append(surface);
    }
    for(const [id,v] of Object.entries(atlas.parts))cell(id,v,v.index,'steel','blue');
    for(const [finish,tints] of Object.entries(atlas.rows)){
      for(const [tint,row] of Object.entries(tints)){
        for(const [id,v] of Object.entries(atlas.variants))cell(id,v,row*atlas.columns+v.column,finish,tint);
      }
    }
  },atlas);
  const out=await p.screenshot({omitBackground:true,animations:'disabled'});
  const cells=Array.from({length:atlas.columns*rows},(_,i)=>[
    i%atlas.columns*w*atlas.scale,Math.floor(i/atlas.columns)*h*atlas.scale,w*atlas.scale,h*atlas.scale]);
  await compare(p,out,path.join(root,atlas.texture),cells);
  await p.close();
}

// Measure the painted surface beneath each label, including the grain and reflection.
async function contrast(p,panel,variant){
  const spans=await panel.evaluate(el=>{
    const origin=el.getBoundingClientRect();
    const data=[];
    for(const selector of ['h2','h2 small','.scale span','.optical .legend','#motionMode','#distance']){
      for(const label of el.querySelectorAll('.emphasis '+selector)){
        const range=document.createRange();
        range.selectNodeContents(label.firstChild);
        const {x,y,width,height}=range.getBoundingClientRect();
        const color=getComputedStyle(label).color.match(/[0-9.]+/g).map(Number);
        data.push({selector,color,box:[Math.round(x-origin.x),Math.round(y-origin.y),Math.floor(width),Math.floor(height)]});
      }
    }
    return data;
  });
  const style=await p.addStyleTag({content:'#instrumentParts .emphasis :is(h2,.scale span,.legend,.digital){visibility:hidden}'});
  const bg=await panel.screenshot({animations:'disabled'});
  await style.evaluate(el=>el.remove());
  const results=await p.evaluate(async({spans,png})=>{
    const img=new Image();
    img.src='data:image/png;base64,'+png;
    await img.decode();
    const canvas=document.createElement('canvas');
    canvas.width=img.width;canvas.height=img.height;
    const c=canvas.getContext('2d');
    c.drawImage(img,0,0);
    const luma=rgb=>[.2126,.7152,.0722].reduce((l,w,i)=>{
      const x=rgb[i]/255;
      return l+w*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
    },0);
    return spans.map(({selector,color,box})=>{
      const text=luma(color),pixels=c.getImageData(...box).data;
      let min=Infinity;
      for(let j=0;j<pixels.length;j+=4){
        const b=luma(pixels.subarray(j,j+3));
        min=Math.min(min,(Math.max(b,text)+.05)/(Math.min(b,text)+.05));
      }
      return {selector,min};
    });
  },{spans,png:bg.toString('base64')});
  assert.equal(results.length,8);
  for(const {selector,min} of results)assert(min>=4.5,variant+' '+selector+' contrast '+min);
}

async function specimens(open,browser){
  const bounds={};
  for(const scale of checks.scales){
    const p=await open(browser,1100,805,{deviceScaleFactor:scale});
    const panel=p.locator('#instrumentParts');
    for(const finish of checks.finishes)for(const tint of checks.tints){
      await p.click('#'+finish);
      await p.click('[data-choice="'+tint+'"]');
      await p.mouse.move(0,0);
      const expected=tokens[finish].semantic.shell[tint];
      const data=await panel.evaluate(el=>{
        const {x,y}=el.getBoundingClientRect();
        const part=e=>{
          const r=e.getBoundingClientRect();
          return {type:e.className,rect:[r.x-x,r.y-y,r.width,r.height]};
        };
        const css=getComputedStyle(el);
        return {
          parts:[...el.querySelectorAll('.fitted,.fastener,.indent,.machining,.perforation,.bezel,.display,.meter,.light-strip,.dial,.slider,.swatch,.switch input,.readout')].map(part),
          colors:['tint','panel','labelBase','ink','secondary','focus','dial'].map(k=>[k,css.getPropertyValue('--dt-shell-'+k).trim()])
        };
      });
      for(const [k,v] of data.colors)assert.equal(v,expected[k],finish+' '+tint+' '+k);
      if(!bounds.parts)bounds.parts=data.parts;
      assert.deepEqual(data.parts,bounds.parts,'Geometry moved for '+finish+' '+tint);
      const out=await panel.screenshot({animations:'disabled'});
      if(scale===1)await contrast(p,panel,finish+' '+tint);
      const regions=data.parts.map(({rect:[x,y,w,h]})=>[Math.floor(x*scale),Math.floor(y*scale),Math.ceil(w*scale),Math.ceil(h*scale)]);
      await compare(p,out,path.join(directory,finish+'-'+tint+'@'+scale+'x.png'),regions);
    }
    await p.close();
  }
  bounds.order='left, top, width, height in logical pixels from the enclosure origin';
  const file=path.join(directory,'bounds.json');
  if(capture)fs.writeFileSync(file,JSON.stringify(bounds,null,2)+'\n');
  else assert.deepEqual(bounds,JSON.parse(fs.readFileSync(file)));
}

async function behavior(open,browser){
  const p=await open(browser,1280,800,{colorScheme:'light'});
  const key='datum-catalog-theme', tintKey=key+'.tint';
  const choose=t=>p.click('[data-choice="'+t+'"]');
  const check=async(finish,tint)=>{
    assert.equal(await p.getAttribute('body','data-theme'),finish);
    assert.equal(await p.getAttribute('body','data-tint'),tint);
    assert.equal(await p.getAttribute('#tints [aria-pressed=true]','data-choice'),tint);
    assert.equal(await p.getAttribute('#themes [aria-pressed=true]','id'),finish);
  };
  await check('steel','blue');
  assert.equal(await p.evaluate(()=>localStorage.length),0);
  await choose('rose');
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),null);
  await p.reload();await check('steel','rose');
  for(const f of checks.finishes)for(const t of checks.tints){
    await p.click('#'+f);await choose(t);await p.reload();await check(f,t);
  }
  await p.evaluate(k=>localStorage.setItem(k,'bad'),key);
  await p.reload();await check('steel','pearl');
  await p.click('#aluminum');
  await p.evaluate(k=>localStorage.setItem(k,'bad'),tintKey);
  await p.reload();await check('aluminum','blue');
  await p.evaluate(k=>localStorage.removeItem(k),tintKey);
  await p.reload();await check('aluminum','blue');
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),tintKey),null);
  await p.focus('#stroke');await p.keyboard.press('ArrowRight');
  await p.click('[data-model=marine]');await p.click('#faster');
  await choose('graphite');await p.click('#steel');
  assert.equal(await p.inputValue('#stroke'),'65');
  assert.equal(await p.innerText('#speed'),'45');
  assert.equal(await p.innerText('#housingName'),'Marine blue');
  await p.click('#home');await check('steel','graphite');
  await p.evaluate(()=>location.hash='materials');
  await p.locator('#pairs').waitFor();
  assert.equal(await p.locator('#pairs .pair').count(),8);
  assert.deepEqual(await p.evaluate(([k,t])=>[localStorage.getItem(k),localStorage.getItem(t)],[key,tintKey]),['steel','graphite']);
  await p.evaluate(()=>location.hash='assembly');
  await p.locator('#assembly').waitFor();
  await p.click('#run');
  await p.waitForFunction(()=>document.getElementById('distance').value!=='64.0');
  await p.click('#run');
  await p.focus('#stroke');await p.keyboard.press('End');
  assert.equal(await p.innerText('#distance'),'100.0');
  assert.equal(await p.locator('#assembly .lit').count(),10);
  for(const {value,max,lit,visible} of checks.lightStrip){
    const result=await p.evaluate(({value,max})=>{
      const b=document.querySelector('#assembly .bezel');
      Datum.level(b,value,max);
      return [b.querySelectorAll('.lit').length,!b.querySelector('.light-strip').hidden,!b.querySelector('.meter').hidden];
    },{value,max});
    assert.deepEqual(result,[lit??0,visible,visible]);
  }
  await p.click('#home');
  assert.equal(await p.locator('#assembly .lit').count(),6);
  await p.evaluate(()=>location.hash='contexts');
  await p.click('#gainMute');
  assert.equal(await p.innerText('#gainValue'),'0');
  assert(await p.isDisabled('#gain'));
  await p.click('#gainMute');
  assert.equal(await p.innerText('#gainValue'),'72');
  await p.click('#largerType');
  assert.equal(await p.locator('.reading article').evaluate(e=>getComputedStyle(e).fontSize),'17px');
  await p.click('.touch-sample label:nth-of-type(2)');
  assert.equal(await p.innerText('#taskCount'),'2 / 3');
  await p.click('#taskUndo');
  assert.equal(await p.innerText('#taskCount'),'1 / 3');
  await p.evaluate(()=>location.hash='assembly');
  await p.locator('#assembly').waitFor();
  await p.setViewportSize({width:320,height:820});
  await p.focus('#stroke');await p.keyboard.press('End');
  await p.evaluate(()=>{
    document.querySelector('#instrumentParts .emphasis h2').firstChild.data='Ausfahrposition der Kolbenstange';
    document.querySelector('#instrumentParts .viewing h2').firstChild.data='Ansichtseinstellungen';
    const labels=[...document.querySelectorAll('#instrumentParts h2,#instrumentParts .mono,#instrumentParts .switch,#distance')];
    const sizes=labels.map(e=>parseFloat(getComputedStyle(e).fontSize));
    labels.forEach((e,i)=>e.style.fontSize=sizes[i]*2+'px');
  });
  assert(await p.locator('#instrumentParts').evaluate(el=>[el,...el.querySelectorAll('h2,.digital,.switch,.rate,.fitted')]
      .every(node=>node.scrollWidth<=node.clientWidth+1 && node.scrollHeight<=node.clientHeight+1)), 'Large translated labels at 320');
  assert.equal(await p.locator('#instrumentParts .fastener:visible').count(),0);
  assert.equal(await p.innerText('#distance'),'100.0');
  await p.setViewportSize({width:1280,height:800});
  await p.reload();
  await p.emulateMedia({forcedColors:'active',reducedMotion:'reduce'});
  assert.equal(await p.locator('#assembly .light-strip').isVisible(),false);
  assert(await p.locator('#tints .swatch').evaluateAll(els=>els.every(e=>getComputedStyle(e,':after').content.includes(e.getAttribute('aria-label')))));
  assert.equal(await p.locator('#assembly .fastener:visible').count(),0);
  await p.focus('#stroke');await p.keyboard.press('Home');
  assert.equal(await p.innerText('#distance'),'0.0');
  await p.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('blocked')}});
  await p.reload();await choose('pearl');await check('steel','pearl');
  await p.reload();await check('steel','graphite');
  await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('denied')}}));
  await p.reload();await check('steel','blue');
  await choose('rose');await check('steel','rose');
  await p.close();
}

module.exports=async(open,browser)=>{
  await behavior(open,browser);
  await skin(open,browser);
  await specimens(open,browser);
  console.log('Shell verified across eight palettes, linked readings, appearance storage, atlas and matched crops.');
};
