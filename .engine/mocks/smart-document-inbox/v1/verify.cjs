// Run beside index.html with Playwright and axe-core on NODE_PATH.
const {chromium}=require('playwright'),{pathToFileURL}=require('url'),path=require('path'),assert=require('assert/strict'),fs=require('fs');
const url=pathToFileURL(path.join(__dirname,'index.html')).href;
(async()=>{
 const browser=await chromium.launch(),report=[],errors=[];
 let p;
 async function test(title,variant,fn,width=1440,query=''){
  if(process.env.ONLY && !new RegExp(process.env.ONLY).test(title))return;
  let ps=[];
  p=await browser.newPage({viewport:{width,height:width<750?844:900},reducedMotion:'reduce'});
  p.setDefaultTimeout(4800);
  p.on('pageerror',e=>ps.push(e.stack));
  p.on('console',m=>{if(m.type()==='error')ps.push(m.text())});
  try{await p.goto(url+'?v='+variant+query);await fn();assert.deepEqual(ps,[]);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));report.push(title);console.log('PASS',title)}
  catch(e){errors.push(title);console.log('FAIL',title,ps,e.message.slice(0,800));await p.screenshot({path:path.resolve(process.env.TEMP||'.','folio-failed-'+errors.length+'.png')})}
  finally{await p.close()}
 }
 const L=s=>p.locator(s).first(),click=async a=>{let modal=await L('dialog').isVisible();let prefix=modal?'dialog ':'';await L(prefix+'[data-do="'+a+'"]:visible').click()},fill=(k,v)=>L('[data-k="'+k+'"]').fill(v),shows=async s=>{await p.getByText(s,{exact:false}).first().waitFor({state:'visible'})},check=async(k,v)=>assert.equal(await L('[data-k="'+k+'"]').inputValue(),v);
 for(let v of ['a','b','c','d'])for(let w of [1440,390])await test('Alpine '+v+' '+w,v,async()=>{
  if(v==='a'||v==='d'){await click('pick:1');if(v==='d'&&w===1440&&await L('.inspector').isVisible())await click('open:1')}
  if(w===390){await click('mobile:Document');await click('plus');await click('fit');await click('mobile:Fields')}
  await click('approve');await shows('Resolve before approval');await click('close');
  await fill('ref','INV-1042');if(v==='c')await click('confirmfield:ref');
  await fill('total','1650.00');if(v==='c')await click('confirmfield:total');
  await click('approve');await click('approved');await shows('Invoice approved');await click('close');await check('total','1650.00');await p.reload();if(v==='a'||v==='d'){if(w<750)await click('menu');await click('nav:Records');await click('pick:1');if(await L('.inspector').isVisible())await click('open:1')}await check('ref','INV-1042')
 },w);
 await test('J01 approval, J22 export and repeat download','a',async()=>{
 await click('pick:2');await click('approve');await click('approved');await click('exportone');await click('generate');await shows('Package ready');
 let download=async()=>{let file=p.waitForEvent('download');await click('download:0');return fs.readFileSync(await (await file).path())};
 let first=await download();assert.equal(first.slice(0,2).toString(),'PK');await click('nav:Exports');assert.deepEqual(first,await download());
 let contents=await p.evaluate(bytes=>{let data=fflate.unzipSync(Uint8Array.from(bytes));return [Object.keys(data).length,JSON.parse(fflate.strFromU8(data['invoices.json']))[0].data.total,fflate.strFromU8(data['line_items.csv']).split('\r\n').length]},[...first]);assert.deepEqual(contents,[4,'1525.50',4]);
 await click('export');await shows('Previously exported');await L('#repeats').check();await click('generate');await shows('EXP-003')
 });
 await test('J03 amount override','a',async()=>{await click('pick:5');await click('explain');await click('reason:explain');await shows('A reason is required');await L('#reason').fill('Confirmed printed amount');await click('reason:explain');await click('approve');await click('approved');await click('close');await check('total','1150.00')});
 await test('J04 manual reference','a',async()=>{await click('upload');await click('samples');await L('[name=example][value="5"]').check();await click('examples');await shows('Manual entry available');await click('open:31');await fill('vendor','Elm Services');await click('absent');await fill('date','2026-11-04');await L('[data-k=currency]').selectOption('CAD');await fill('total','450.00');await click('ack');await click('approve');await click('approved');await shows('Invoice approved')});
 await test('J05 split and invalid range','a',async()=>{await click('upload');await click('samples');await L('[name=example][value="3"]').check();await click('examples');await L('#report').waitFor();await p.waitForTimeout(1600);await click('open:31');await click('more');await click('split');await L('#ranges').fill('1-3, 3-12');await click('dosplit');await shows('without gaps');await L('#ranges').fill('1-3, 4-5, 6-12');await click('dosplit');await click('open:34');await click('mobile:Document');await shows('Page 6 of 12')},390);
 await test('J08 retry','a',async()=>{await click('pick:4');await click('retry');await shows('Ready for review');await click('approve');await shows('Approve this record?')});
 await test('J10 link, undo and line item','b',async()=>{await click('evidence:total');await click('region');await L('#coord0').fill('300');await click('setbox');await click('inspect:total');await click('undo');await click('tab:Lines');await click('addline');await fill('line.3.name','Delivery');await click('save');await click('tab:Lines');await check('line.3.name','Delivery')});
 await test('J11 private draft and shared save','b',async()=>{await fill('vendor','Personal draft');await click('account');await click('user:1');await check('vendor','Alpine Supply Co.');await click('account');await click('user:0');await check('vendor','Personal draft');await click('save');await click('account');await click('user:1');await check('vendor','Personal draft')});
 await test('J12 reconcile conflict','b',async()=>{await L('#usevendor').selectOption('Use team');await click('reconcile');await click('save');await check('vendor','Alpine Supply Group');await check('total','1650.00')},1440,'&state=conflict');
 await test('J15 duplicate, reopen','a',async()=>{await click('nav:Needs attention');await click('pick:11');await click('compare');await click('duplicate');await shows('Linked to');await click('restore');await L('#reason').fill('Needs another check');await click('reason:reopen');await shows('Possible duplicate')});
 await test('J17 revision preserved','a',async()=>{await click('nav:Records');await click('pick:25');await click('revise');await fill('total','1350.00');await click('explain');await L('#reason').fill('Supplier correction');await click('reason:explain');await click('approve');await click('approved');await click('close');await click('tab:History');await click('history:0');await shows('1,500.00')});
 await test('J18 hold, resume, reject and reopen','c',async()=>{await click('hold');await L('#reason').fill('Wait for PO');await click('reason:hold');await click('restore');await click('reject');await L('#reason').fill('Wrong type');await click('reason:reject');await click('restore');await L('#reason').fill('Correct PDF');await click('reason:reopen');await shows('Invoice number')});
 await test('J19 trash and restore','a',async()=>{await click('pick:1');await click('more');await click('trash');await click('trashnow');await click('nav:Trash');await click('pick:1');await click('restore');await click('nav:Inbox');await shows('Alpine Supply Co.')});
 await test('J20 line search and saved filter','a',async()=>{await L('#search').fill('ergonomic chair');await shows('Line match');await click('saveview');await L('#viewname').fill('My chairs');await click('saveviewnow');await click('nav:Records');await click('saved:3');await shows('Northstar Office');assert.equal(await p.locator('.row').count(),1)});
 await test('J21 next in queue','b',async()=>{await click('open:2');await click('approve');await click('approved');await click('next');await check('vendor','Forma Studio')});
 await test('S09 export retry','a',async()=>{await click('generate');await shows('Package unavailable');await click('export');await click('generate');await shows('Package ready')},390,'&state=exporterror');
 await test('J26 reconnect','b',async()=>{await fill('vendor','Edited offline');await click('save');await click('online');await p.reload();await check('vendor','Edited offline')},390,'&state=offline');
 const sample=async n=>{await click('upload');await click('samples');await L('[name=example][value="'+n+'"]').check();await click('examples');await L('#report').waitFor();await p.waitForTimeout(1650);await click('open:31')};
 await test('J06 zero value','a',async()=>{await sample(9);await click('ack');await click('approve');await click('approved');await shows('Invoice approved')});
 await test('J06 credit note','a',async()=>{await sample(8);await click('approve');await click('approved');await shows('Invoice approved');assert.match(await L('dialog').innerText(),/-\$250/)});
 await test('J07 ambiguity','a',async()=>{await sample(7);await click('resolve');await L('#actualDate').fill('2026-04-12');await click('resolvenow');await check('date','2026-04-12');await click('approve');await shows('Approve this record?')});
 await test('J09 risk thresholds','b',async()=>{await click('confirmfield:ref');await click('confirmfield:date');await click('confirmfield:sub');await click('ack');await shows('Ready for your approval')},1440,'&state=confidence');
 await test('J13 another reviewer approved','a',async()=>{await click('approve');await shows('Already approved');await click('close');assert(await L('[data-k=vendor]').isDisabled())},1440,'&state=race');
 await test('J14 file and S02 invalid content','a',async()=>{
 let buf=await p.screenshot();let upload=async name=>{await click('upload');await L('#files').setInputFiles([{name,mimeType:'image/png',buffer:buf},{name:'bad.pdf',mimeType:'application/pdf',buffer:Buffer.from('invalid contents')}]);await click('process');await shows('Choose a PDF, JPEG or PNG.')};
 await upload('sample.png');await p.waitForTimeout(1500);await click('open:31');await L('canvas').waitFor();await click('back');await upload('copy.png');await shows('Identical file')
 });
 await test('J16 possible duplicate','b',async()=>{await shows('Possible duplicate');await click('ack');await shows('Ready for your approval')},390,'&state=possible');
 await test('J24 refresh outdated selection','a',async()=>{await click('generate');await shows('Package unavailable');await click('export');await click('generate');await shows('Package ready')},1440,'&state=stale');
 await test('J25 cancel job','a',async()=>{await click('pick:6');await click('canceljob');await p.waitForTimeout(1400);await shows('Cancelled')});
 await test('Reset and switch designs','c',async()=>{await fill('ref','CUSTOM');await click('account');await click('reset');await click('resetnow');await check('ref','INV-1O42');await click('design');await p.locator('a[href="compare.html"]').click();await L('a[href="index.html?v=b"]').click();await shows('Alpine Supply Co.')});
 await browser.close();console.log(JSON.stringify({passed:report.length,errors}));process.exitCode=errors.length?1:0
})().catch(e=>{console.error(e);process.exit(1)})
