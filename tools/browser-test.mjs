import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
  const slugs=['direction-shutter','headway-window','platform-scope','last-train'];
  const tags=slugs.map(slug=>'mica-'+slug);
  const snapshots=[];
  for(const setting of [{width:1024,height:840,reducedMotion:'no-preference'},{width:390,height:840,reducedMotion:'reduce',hasTouch:true}]){
    const page=await browser.newPage({viewport:{width:setting.width,height:setting.height},reducedMotion:setting.reducedMotion,hasTouch:Boolean(setting.hasTouch)});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',res=>{if(res.status()>=400)errors.push(res.status()+' '+res.url());});
    assert.equal((await page.goto(origin+'/')).status(),200);
    for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    for(const slug of slugs){
      const tag='mica-'+slug;
      assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
      const el=page.locator(tag);
      await el.locator('svg').waitFor();
      assert.deepEqual(await page.evaluate(names=>names.filter(k=>customElements.get(k)),tags),[tag]);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.evaluate(()=>{
        window.events=[];document.addEventListener('mica-change',e=>events.push({detail:e.detail,target:e.target.localName,composed:e.composed,bubbles:e.bubbles}));
      });
      if(slug==='direction-shutter'){
        const outbound=el.getByRole('radio',{name:'Outbound'});
        const inbound=el.getByRole('radio',{name:'Inbound'});
        await inbound.focus();
        if(setting.hasTouch){
          const session=await page.context().newCDPSession(page);
          const {x,y,width,height}=await el.locator('.drag').boundingBox();
          const viewY=y+height*.49,start=x+width*.18;
          await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:start,y:viewY}]});
          for(let i=1;i<=8;i++)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:start+width*.58*i/8,y:viewY}]});
          await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
          await session.detach();
          assert(await outbound.isChecked());
          assert.equal(await el.locator('.blade').getAttribute('transform'),'translate(257 0) skewY(0)');
        }else{
          await el.evaluate(e=>{
            const root=e.shadowRoot,blade=root.querySelector('.blade'),rain=root.querySelector('.rain'),pulse=root.querySelector('.pulse');
            window.stages=[];
            const watch=new MutationObserver(()=>stages.push([blade.getAttribute('transform'),rain.getAttribute('transform'),Number(pulse.style.opacity)]));
            watch.observe(blade,{attributes:true});setTimeout(()=>watch.disconnect(),900);
          });
          if(process.env.MICA_QA)snapshots.push(await el.locator('svg').screenshot());
          await page.keyboard.press('ArrowRight');
          assert(await outbound.isChecked());
          if(process.env.MICA_QA){await page.waitForTimeout(215);snapshots.push(await el.locator('svg').screenshot());}
          await page.waitForTimeout(830);
          const stages=await page.evaluate(()=>window.stages);
          const pos=s=>Number(s.match(/translate\(([-+\d.e]+)/)[1]);
          assert(stages.some(e=>pos(e[0])<-2),'take-up moves against direction first');
          assert(stages.some(e=>pos(e[0])>260),'travel overshoots before settling');
          assert(stages.some(e=>e[2]>.65),'contact glow peaks after travel');
          assert(stages.some(e=>e[1]!=='translate(0 0)'),'water shears during travel');
          assert.equal(await el.locator('.blade').getAttribute('transform'),'translate(257 0) skewY(0)');
          if(process.env.MICA_QA)snapshots.push(await el.locator('svg').screenshot());
          const {x,y,width,height}=await el.locator('.drag').boundingBox();
          await page.mouse.move(x+width*.78,y+height*.5);
          await page.mouse.down();
          await page.mouse.move(x+width*.17,y+height*.5,{steps:8});
          await page.mouse.up();
          assert(await inbound.isChecked());
          assert.deepEqual((await page.evaluate(()=>events)).at(-1).detail,{direction:'inbound'});
          await page.waitForTimeout(510);
          let pointerId;
          await el.locator('.drag').evaluate(node=>node.addEventListener('pointerdown',e=>{window.pid=e.pointerId;},{once:true}));
          await page.mouse.move(x+width*.22,y+height*.5);await page.mouse.down();
          await page.mouse.move(x+width*.76,y+height*.5,{steps:6});
          pointerId=await page.evaluate(()=>window.pid);
          await el.locator('.drag').dispatchEvent('pointercancel',{pointerId});
          await page.mouse.up();
          assert(await inbound.isChecked());
          assert.equal((await page.evaluate(()=>events)).length,2);
        }
        assert.deepEqual((await page.evaluate(()=>events))[0],{detail:{direction:'outbound'},target:tag,bubbles:true,composed:true});
        const count=await page.evaluate(()=>events.length);
        await el.evaluate(e=>e.value='outbound');
        assert.equal(await page.evaluate(()=>events.length),count,'programmatic updates are silent');
      }
      if(slug==='headway-window'){
        const range=el.getByRole('slider',{name:'Departure time window'});
        await range.focus();await range.press('End');
        assert.equal(await range.getAttribute('aria-valuetext'),'60 minutes');
        assert.equal(await el.locator('.active').count(),7);
        assert.deepEqual((await page.evaluate(()=>events))[0].detail,{minutes:60,matches:[4,9,16,24,31,43,54]});
      }
      if(slug==='platform-scope'){
        for(const name of ['Platform A','Platform B','Platform C']){
          const box=el.getByRole('checkbox',{name});
          await box.focus();await box.press('Space');
        }
        assert.equal(await el.locator('[data-live]').count(),0);
        assert.deepEqual((await page.evaluate(()=>events)).at(-1).detail,{platforms:[],mask:0});
      }
      if(slug==='last-train'){
        const toggle=el.getByRole('button',{name:'Show last train only'});
        if(setting.hasTouch)await toggle.tap();else{await toggle.focus();await toggle.press('Enter');}
        assert.equal(await toggle.getAttribute('aria-pressed'),'true');
        assert.deepEqual((await page.evaluate(()=>events))[0].detail,{lastOnly:true});
        if(setting.reducedMotion==='reduce')assert.equal(await el.locator('.routine').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
      }
    }
    assert.deepEqual(errors,[]);
    console.log('Mica Rain '+setting.width+' px ('+setting.reducedMotion+'): gallery, 4 isolated routes, real gestures, committed state and reduced-motion parity');
    await page.close();
  }
  if(process.env.MICA_QA){
    const board=await browser.newPage({viewport:{width:1480,height:510}});
    const labels=['Inbound glass at rest','Wet laminate traveling','Outbound selected and settled'];
    await board.setContent('<style>*{box-sizing:border-box}body{background:#182a34;color:#edf3df;margin:0;padding:32px;font:16px/1.5 system-ui}main{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}figure{margin:0;background:#273d49;border:1px solid #8cd1b984;padding:9px;border-radius:14px}img{width:100%;display:block;border-radius:9px}figcaption{margin:8px 3px;color:#cde2d7}h1,p{margin:.2em 0 .8em}</style><h1>Mica Rain · directional glass study</h1><p>Actual Chromium frames after using the native direction control.</p><main>'+snapshots.map((b,i)=>'<figure><img src="data:image/png;base64,'+b.toString('base64')+'"><figcaption>'+labels[i]+'</figcaption></figure>').join('')+'</main>');
    await board.screenshot({path:process.env.MICA_QA,fullPage:true});
  }
}finally{await browser?.close();server.close();}
