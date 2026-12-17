// Run this from a folder where Playwright and axe-core resolve.
// node /path/to/ui-check.cjs /path/to/engine-bundle/templates/engine/verify/ui-check.mjs
const path=require('path'),{spawnSync}=require('child_process'),fs=require('fs');
if(!process.argv[2])throw Error('Pass the path of the GWStack ui-check.mjs script.');
const targets=[...new Set(require('./ui-report.json').map(x=>x.target))];
const args=[path.resolve(process.argv[2]),...targets.map(x=>path.resolve(__dirname,x)),'--widths','390,1440','--max-tabs','350'];
const result=spawnSync(process.execPath,args,{stdio:'inherit',windowsHide:true});
if(result.error)throw result.error;
process.exitCode=result.status??1;
