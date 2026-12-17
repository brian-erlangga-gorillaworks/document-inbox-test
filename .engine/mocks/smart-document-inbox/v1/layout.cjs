const {chromium}=require('playwright'),path=require('path'),{pathToFileURL}=require('url'),fs=require('fs');
(async()=>{let b=await chromium.launch(),report=[];
let p=await b.newPage({reducedMotion:'reduce'});
for(let variant of 'abcd'){
 await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href+'?v='+variant);
 await p.evaluate(()=>document.fonts.ready);
 for(let width of [320,375,390,768,1024,1440,1920,2560]){
 await p.setViewportSize({width,height:900});
 let issues=await p.evaluate(()=>{
 let fail=[],root=document.documentElement;
 if(root.scrollWidth>innerWidth+1)fail.push('page overflow');
 for(let s of ['.listing','.editbody','.editor','.main','.table','.foot','.top','.reviewmain','.row','.body','.mobilebar'])for(let el of document.querySelectorAll(s)){let r=el.getBoundingClientRect();if(r.width&&el.scrollWidth>el.clientWidth+2)fail.push([s,el.scrollWidth-el.clientWidth])}
 return fail});
 report.push({variant,width,issues});
 }
}
for(let variant of ['b','a'])for(let width of [390,1440]){
 await p.setViewportSize({width,height:900});
 await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href+'?v='+variant+'&flow=review');
 await p.evaluate(()=>document.fonts.ready);
 await p.keyboard.press('Tab');
 let kb=await p.evaluate(async()=>{
 const visible=e=>e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
 let controls=Array.from(document.querySelectorAll('input,select,button,a[href],textarea')).filter(e=>visible(e)&&!e.disabled);
 let missing=[];for(let el of controls){
 el.focus({preventScroll:true});el.scrollIntoView({block:'center',inline:'nearest'});
 if(document.activeElement!==el||!el.matches(':focus-visible')||getComputedStyle(el).outlineStyle==='none'&&getComputedStyle(el.parentElement).boxShadow==='none')missing.push(el.dataset.do||el.dataset.k||el.id)}
 return {count:controls.length,missing}});
 report.push({variant,width,kb});
}
await b.close();fs.writeFileSync('layout.json',JSON.stringify(report,null,2));console.log(report.filter(x=>x.kb||x.issues.length));})().catch(e=>{console.error(e);process.exit(1)})
