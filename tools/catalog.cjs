// Maintainer-only offline verification. Run with --capture to refresh specimens.
const {chromium}=require("playwright");
const path=require("node:path"),fs=require("node:fs"),assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url");
const root=path.resolve(__dirname,'..'),ref=path.join(root,"reference");
const url=pathToFileURL(path.join(ref,"index.html")).href;
const {families}=require("../verification/component-checks.json");
const capture=process.argv.includes('--capture');
const sections=['assembly','bench','materials','contexts',...families,'assets'];
const errors=[];
async function open(browser,w,h,extra={}){
  const p=await browser.newPage({viewport:{width:w,height:h},offline:true,...extra});
  p.setDefaultTimeout(5000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>errors.push(r.url()));
  p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))errors.push(r.url())});
  await p.goto(url);
  await p.evaluate(()=>document.fonts.ready);
  assert(await p.evaluate(()=>['Datum','DatumMono'].every(font=>[...document.fonts].some(f=>f.family===font&&f.status==='loaded'))));
  return p;
}
async function show(p,id){
  await p.evaluate(id=>{location.hash=id},id);
  await p.locator('#'+id).waitFor({state:'visible'});
  await p.evaluate(()=>document.querySelector("main").scrollTop=0);
}
async function specimens(browser,scale){
  const p=await open(browser,1100,1040,{deviceScaleFactor:scale});
  const bounds={};
  for(const theme of ['aluminum','steel']){
    await p.click('#'+theme);
    await p.mouse.move(0,0);
    await p.waitForTimeout(230);
    for(const id of sections){
      await show(p,id);
      const el=p.locator('#'+id);
      const box=await el.boundingBox();
      const name=theme+'/'+id+'@'+scale+'x.png';
      assert(box.height<880 && box.width>790,id);
      const parts=await el.evaluate(s=>{
        const {x,y}=s.getBoundingClientRect();
        return [...s.querySelectorAll('.key,.dial,.display,.meter,.switch input,.field,.slider,.chip,.table,.notice,.tabs,.splitter,.plot,.empty,.spec,.panel,.draft,.check input,.node,.readout,.badge,.menu,.sheet,.paper,.fitted,.fastener,.indent,.bezel,.light-strip,.machining,.perforation,.shell-bank,.pair')].filter(e=>e.offsetWidth>0).map(e=>{
          const r=e.getBoundingClientRect();
          return {name:e.id||e.getAttribute('aria-label')||e.textContent.trim().slice(0,28),type:e.className,rect:[r.x-x,r.y-y,r.width,r.height]};
        });
      });
      if(theme==='aluminum')bounds[id]=parts;
      else assert.deepEqual(parts,bounds[id], 'Finish changes geometry for '+id);
      if(capture)await el.screenshot({path:path.join(ref,name),animations:'disabled'});
    }
  }
  await p.close();
  return bounds;
}
async function matchedKeys(browser){
  const p=await open(browser,960,642,{deviceScaleFactor:2});
  const rects=require('../reference/bounds.json').rectangles;
  const cases=['bone','resin','metal','marine','rose','signal','rest','down','latched','focus','disabled','compact'];
  await p.evaluate(({cases,rects})=>{
    const sheet=document.createElement('div');
    sheet.className='deck';
    sheet.style='position:fixed;inset:0;z-index:20';
    cases.forEach((name,i)=>{
      const [x,y,w]=rects[name];
      const b=document.createElement('button');
      b.className='key '+(['','black','metal','blue','pink','signal'][i]??'metal');
      b.style='position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px';
      if(['compact','down'].includes(name))b.classList.add(name);
      if(name==='focus'){b.style.outline='2px solid var(--dt-focus)';b.style.outlineOffset='3px'}
      if(name==='latched')b.setAttribute('aria-pressed','true');
      if(name==='disabled')b.disabled=true;
      const label=document.createElement('span');
      label.textContent=i<6?name[0].toUpperCase()+name.slice(1):'Preview';
      b.append(label);sheet.append(b);
    });
    document.body.append(sheet);
  },{cases,rects});
  for(const theme of ['aluminum','steel']){
    await p.evaluate(t=>document.body.dataset.theme=t,theme);
    await p.waitForTimeout(250);
    for(const name of cases){
      const [x,y,width,height]=rects[name];
      const file=path.join(ref,'states',theme,name+'.png');
      const output=await p.screenshot({clip:{x,y:Math.round(y*2)/2,width,height}});
      if(capture){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,output)}
      else {
        // Compare rendered pixels, independent of the browser's PNG compression.
        const delta=await p.evaluate(async ([a,b])=>{
          async function pixels(src){
            const img=new Image();img.src='data:image/png;base64,'+src;await img.decode();
            const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;
            const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
            return ctx.getImageData(0,0,img.width,img.height).data;
          }
          const x=await pixels(a),y=await pixels(b);
          if(x.length!==y.length)return 255;
          let sum=0;
          for(let i=0;i<x.length;i++)if(i%4!==3)sum+=Math.abs(x[i]-y[i]);
          return sum/(x.length*.75);
        },[output.toString('base64'),fs.readFileSync(file).toString('base64')]);
        assert(delta<6,theme+' '+name+' changed by '+delta);
      }
    }
  }
  await p.close();
}
async function appearance(browser){
  const p=await open(browser,1280,800,{colorScheme:'light'});
  const key='datum-catalog-theme';
  const check=async finish=>{
    assert.equal(await p.getAttribute('body','data-theme'),finish);
    assert.equal(await p.getAttribute('#'+finish,'aria-pressed'),'true');
    assert.equal(await p.evaluate(()=>getComputedStyle(document.body).getPropertyValue('--dt-finish').trim()),finish);
  };
  await check('steel');
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),null);
  for(const finish of ['aluminum','steel']){
    await p.click('#'+finish);
    await p.emulateMedia({colorScheme:finish==='steel'?'light':'dark'});
    await p.reload();await check(finish);
  }
  await p.evaluate(k=>localStorage.setItem(k,'unknown'),key);
  await p.reload();await check('steel');
  await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('unavailable')}}));
  await p.reload();await check('steel');
  await p.click('#aluminum');await check('aluminum');
  await p.close();
}
async function behavior(browser){
  const p=await open(browser,1280,800);
  await show(p,'bench');
  const start=p.locator('#start'),box=await start.boundingBox();
  assert.equal(box.height,32);
  assert.equal(await p.isChecked('#sound'),false);
  const y=()=>start.locator('span').evaluate(e=>e.getBoundingClientRect().top);
  const top=await y();
  await p.mouse.move(box.x+20,box.y+12);await p.mouse.down();await p.waitForTimeout(120);
  assert.equal(await y()-top,2);
  assert.deepEqual(await start.boundingBox(),box);
  await p.mouse.move(50,50);await p.mouse.up();await p.waitForTimeout(180);
  assert.equal(await p.innerText('#cycles'),'000');assert.equal(await y(),top);
  await start.focus();await p.keyboard.press("Space");assert.equal(await p.innerText('#cycles'),'001');
  await p.keyboard.press("Enter");assert.equal(await p.innerText('#cycles'),'002');
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.mouse.move(box.x+20,box.y+12);await p.mouse.down();await p.waitForTimeout(85);
  assert.equal(await y(),top);await p.mouse.up();
  await p.click('#finishes button.black');assert(await start.evaluate(b=>b.classList.contains('black')));
  await show(p,'adjustment');
  await p.focus('#fader');await p.keyboard.press('Home');await p.keyboard.press('ArrowRight');
  assert.equal(await p.inputValue('#exact'),'1');
  await p.click('#aluminum');assert.equal(await p.inputValue('#exact'),'1');
  const dial=await p.locator('#adjustment .dial').boundingBox();
  await p.mouse.move(dial.x+40,dial.y+40);await p.mouse.down();await p.mouse.move(dial.x+40,dial.y-45);
  assert.equal(await p.inputValue('#exact'),'51');
  await p.keyboard.press('Escape');await p.mouse.up();assert.equal(await p.inputValue('#exact'),'1');
  await show(p,'selection');await p.click('#chip');assert.equal(await p.getAttribute('#chip','aria-pressed'),'false');
  await show(p,'inputs');await p.fill('#width','56');assert.equal(await p.getAttribute('#width','aria-invalid'),'false');
  await show(p,'overlays');await p.focus('#launch');await p.keyboard.press('Enter');await p.keyboard.press('Escape');
  assert(await p.locator('#launch:focus').count());
  await show(p,'data');await p.click('#sort');assert((await p.innerText('#rows tr.selected')).includes('Collar'));
  await show(p,'navigation');await p.focus('#front');await p.keyboard.press('ArrowRight');assert.equal(await p.getAttribute('#back','aria-selected'),'true');
  await show(p,'system-states');await p.click('#empty button');assert((await p.innerText('#empty')).includes('available'));
  for(const w of [320,390,768,960,1280]){
    await p.setViewportSize({width:w,height:820});
    for(const id of sections){
      await show(p,id);
      assert(await p.evaluate(id=>[document.body,document.querySelector('main'),document.getElementById(id)].every(e=>e.scrollWidth<=e.clientWidth+1),id),w+' '+id);
    }
  }
  await p.close();
  const touch=await open(browser,390,844,{hasTouch:true,isMobile:true});
  for(const el of await touch.locator('#tints button,#housing button').all()){
    const {width,height}=await el.boundingBox();
    assert(width>=44 && height>=44,'Swatch touch target');
  }
  await touch.tap('[data-choice="pearl"]');
  assert.equal(await touch.getAttribute('body','data-tint'),'pearl');
  await show(touch,'bench');
  assert((await touch.locator('#start').boundingBox()).height>=44);
  await touch.tap('#start');assert.equal(await touch.innerText('#cycles'),'001');
  await touch.close();
}
(async()=>{
 const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'});
 try{
   await require('./shell.cjs')(open,browser);
   await appearance(browser);
   await behavior(browser);
   await matchedKeys(browser);
   for(const scale of [1,2]){
     const bounds=await specimens(browser,scale);
     const name=path.join(ref,'states','bounds@'+scale+'x.json');
     if(capture)fs.writeFileSync(name,JSON.stringify({scale,order:'left, top, width, height in logical pixels',sections:bounds},null,2)+'\n');
     else assert.deepEqual(JSON.parse(fs.readFileSync(name)).sections,bounds);
   }
   assert.deepEqual(errors,[]);
   console.log('Offline catalog passed. Two finishes, two scales, five widths, touch, keyboard, cancellation, reduced motion and state preservation.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
