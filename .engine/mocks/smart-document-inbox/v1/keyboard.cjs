// Follow sequential Tab order through an approval with no pointer events.
const {chromium}=require('playwright'),path=require('path'),{pathToFileURL}=require('url'),assert=require('assert/strict');
(async()=>{
 const b=await chromium.launch();
 try{
 const p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href+'?v=b');
 let keys=0;
 const goto=async s=>{
  for(let i=0;i<180;i++){
   if(await p.evaluate(s=>document.activeElement.matches(s),s))return;
   await p.keyboard.press('Tab');keys++;
   assert(await p.evaluate(()=>{let e=document.activeElement;return e===document.body||getComputedStyle(e).outlineStyle!=='none'||getComputedStyle(e.parentElement).boxShadow!=='none'}));
  }
  throw Error('Cannot reach '+s)
 };
 for(const [k,v] of [['ref','INV-1042'],['total','1650.00']]){
  await p.keyboard.press('Alt+i');assert.equal(await p.evaluate(()=>document.activeElement.dataset.k),k);await p.keyboard.type(v);
 }
 await p.keyboard.press('Control+Enter');await goto('[data-do="approved"]');await p.keyboard.press('Enter');
 assert.equal(await p.locator('#dialogTitle').textContent(),'Invoice approved');
 console.log('PASS Desk keyboard approval, Tab presses:',keys)
 }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
