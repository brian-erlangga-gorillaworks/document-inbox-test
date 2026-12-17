'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), clone=structuredClone;
const P=new URLSearchParams(location.search), V=['a','b','c','d'].includes(P.get('v'))?P.get('v'):'a', scenario=P.get('state')||'', names={a:'Register',b:'Desk',c:'Guided',d:'Ledger'}, key='folio1-'+V+(scenario?'_'+scenario:'');
document.body.className='v'+V;
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ic=(n,size=17)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[n]||icons.File}</svg>`;
function btn(action,text='',icon='',cls='',label='',attrs=''){return `<button type="button" data-do="${esc(action)}" class="${cls} ${!text?'square':''}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''} ${attrs}>${icon?ic(icon):''}${text}</button>`}
const ib=(a,i,t,c='')=>btn(a,'',i,c,t),pri=(a,t,i='',ex='')=>btn(a,t,i,'primary','',ex),option=(x,y)=>`<option ${x===y?'selected':''}>${esc(x)}</option>`;
const choose=(id,ls,v,label='')=>`<select id="${id}" aria-label="${label||id}">${ls.map(x=>option(x,v)).join('')}</select>`;
const logo=`<svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M2 9a7 7 0 0 1 7-7h22l-5 7H2Zm0 10a7 7 0 0 1 7-7h16l-5 7H2Zm0 10a7 7 0 0 1 7-7h10l-5 7H2Z"/></svg>`;
const brand=()=>btn('design',logo+'<b>Folio</b>','','brand','Folio · Compare designs');
const logos=[
'<path d="M1 23 11 5l3 5-7 13zm9 0 9-16 10 16h-6l-4-7-4 7z"/>',
'<path d="m15 1 4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>',
'<path d="M3 4h11v11H3zm13 0h11v11H16zM3 17h11v10H3z"/><circle cx="21.5" cy="22" r="5.5"/>',
'<path d="M15 1q14 2 13 15T15 29Q2 26 2 15T15 1m-1 4v20l6-10Z" fill-rule="evenodd"/>',
'<path d="M2 22Q3 5 16 6v6Q5 13 9 24zm10 2q-1-11 16-16l-2 8q-6 0-7 8Z"/>',
'<path d="m2 9 13-7 13 7-13 7zm0 4 13 7 13-7v7l-13 8-13-8z"/>',
'<path d="M5 4h7v22H5zm11 0h10L16 14zm0 12 10 10H16z"/>',
'<path d="M3 16q6-18 12 0t12-3" stroke="currentColor" stroke-width="6" fill="none"/>',
'<path d="M15 2v26M2 15h26M6 6l18 18M6 24 24 6" fill="none" stroke="currentColor" stroke-width="5"/>',
'<circle cx="15" cy="15" r="10" fill="none" stroke="currentColor" stroke-width="6"/><path d="M14 6h12v10H14z"/>'];
const colors=['#196353','#5140bf','#ba4326','#1262bd','#a92166','#135387','#106957','#7741a7','#b3540c','#23324c'];
const mark=(i,n=34)=>`<span class="mark" style="--hue:${colors[i%10]};width:${n}px;height:${n}px"><svg aria-hidden="true" viewBox="0 0 30 30" fill="currentColor">${logos[i%10]}</svg></span>`;
let people=['Sarah Chen','James Okafor','Mira Patel'], initials=i=>['SC','JO','MP'][i];
const line=(name,qty,price)=>({name,qty:String(qty),price:String(price),amount:(qty*price).toFixed(2)});
const entities=['Alpine Supply Co.','Northstar Office','Forma Studio','Orbit Logistics','Vale & Co.','Stackwell Systems','Kepler Labs','Wavefront Media','Solstice Energy','Radius Print','Alpine Supply Co.','Studio North','Cedar Furnishings','Summit Freight','Spruce Design','Delta Works','Beacon Labs','Flowline','Evergreen Electric','Porter Press','Canopy Supply','Stellar Office','Mosaic Interiors','Harbour Cargo','Pine & Field','Quarry Goods','Peak Digital','Uplift Works','Focal Electric','Range Shipping'];
function make(i){
let vendor=entities[i%30], id=i+1,total=[1650,1525.5,4820,2184.75,1150,799,950,3260,458.5,2175,1650,1499.95,364,825,670,410,2192.94,541,290.4,175,1330,510,2300,180,1500,420,250,90,740,305][i%30],sub=+(total/1.13).toFixed(2),lines=[line(['Monthly services','Office supplies','Design services','Freight handling'][i%4],1,sub)];
if(i===0||i===10)lines=[line('Modular shelving',2,420),line('Storage bins',6,64.5),line('Delivery & installation',1,233.18)];
if(i===1)lines=[line('Ergonomic office chair',4,250),line('Monitor stands',6,45),line('Delivery',1,80)];
if(i===4){sub=1000;lines=[line('Brand consultation',4,250)]}
let curr=[2,5,8,13,17].includes(i)?'USD':i===11?'EUR':'CAD',ref=['INV-1042','INV-0482','FS-2841','OL-8034','INV-2307','SW-1040','KL-0087','WF-9114','SE-5532','RP-4826','INV-1042'][i]||'INV-'+(1386+i),source={vendor,ref,date:'2026-12-0'+(i%8+1),due:'2026-12-'+String(Math.min(31,16+i)).padStart(2,'0'),po:'PO-'+(8841+i),currency:curr,sub:sub.toFixed(2),tax:(i===4?130:total-sub).toFixed(2),total:total.toFixed(2),discount:'',type:i===26?'Credit note':'Invoice',terms:'Net 15',address:'42 King Street W, Toronto, ON',taxId:'CA 839 220 142',lines,note:''};
let data=clone(source),checks={},state=i===3?'Failed':i===5?'Processing':i===10?'Duplicate':i===6||i===18?'On hold':i<24?'Review':i===29?'Rejected':'Approved';
if(!i){data.ref='INV-1O42';data.total='1850.00';checks={ref:61,total:79}}
if(i===2)checks={date:84};
if([7,9,14,16,21].includes(i))checks={vendor:74,po:88};
return {id,logo:i,source,initial:clone(data),data,checks,state,version:state==='Approved'?1:0,rev:1,by:i%3,pages:1,file:ref+'_'+vendor.split(' ')[0]+(i===10?'_scan':'')+'.pdf',match:i===10?1:null,reason:state==='On hold'?'Waiting for a purchase order':state==='Failed'?'The reader timed out. Your original is safe.':state==='Rejected'?'Statement, not an invoice':'',exported:i===24||i===25,when:'Dec '+(15-i%5),events:['Uploaded by '+people[i%3]],history:[]}
}
function initial(){
let rows=Array.from({length:30},(_,i)=>make(i));
if(scenario==='empty')rows=[];
if(scenario==='worst'){let r=rows[0];r.data.vendor=r.source.vendor='Bäckström & Hernández International Office Equipment and Architectural Interiors Limited';r.data.total='1234567890.78';r.data.lines=Array.from({length:500},(_,i)=>line('Office equipment '+(i+1),1,123.45678))}
if(scenario==='error')rows[0].state='Failed';
if(scenario==='duplicate'){rows[0].state='Duplicate';rows[0].match=11;rows[10].state='Review'}
return {rows,drafts:{},views:{},user:0,packages:[],activity:rows.slice(0,6).map((r,i)=>({id:r.id,msg:['Uploaded a document','Started review','Updated the invoice date','Processing failed','Flagged an inconsistency','Started processing'][i],who:r.by,file:r.file,time:'Dec 16, '+(10-i)+':12 AM'}))}}
const load=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
let db=load()||initial(), view='Inbox', filter='All',q='',sort='Due date',adv={},selected=new Set(),current=1,stage=['b','c'].includes(V)?'review':'list',draft,base,tab='Fields',mobile='Fields',active='ref',zoom=1,angle=0,page=1,overlay='',listPage=0,queue=[],flashTimer,failure=scenario,offline=scenario==='offline',justSaved=false,transient=false,undoBox=null,regionMode=false,wasFocus=null;
const user=()=>people[db.user], byId=id=>db.rows.find(r=>r.id==id), row=()=>byId(current), dk=()=>db.user+'-'+current;
const fmt=(n,c='CAD')=>{if(n===''||n==null||!isFinite(+n))return '—';try{return new Intl.NumberFormat('en-CA',{style:'currency',currency:c,currencyDisplay:'narrowSymbol'}).format(+n)}catch{return String(n)}};
const money=d=>fmt(d.type==='Credit note'?-Math.abs(+d.total):d.total,d.currency);
const date=x=>x&&!isNaN(Date.parse(x+'T12:00:00'))?new Date(x+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'}):'—';
function notify(s){$('#toast').textContent=s;$('#toast').classList.add('on');clearTimeout(flashTimer);flashTimer=setTimeout(()=>$('#toast').classList.remove('on'),3200)}
function persist(){try{localStorage.setItem(key,JSON.stringify(db));return true}catch{notify('Browser storage is full. Download work before resetting.');return false}}
function log(r,msg){let time=new Date().toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});db.activity.unshift({id:r?.id,msg,who:db.user,file:r?.file||'Export history',time});r?.events.unshift(msg+' · '+user()+' · '+time);persist()}
const labels={vendor:'Supplier',type:'Document type',ref:'Invoice number',date:'Invoice date',due:'Due date',currency:'Currency',po:'Purchase order',sub:'Subtotal',tax:'Tax',discount:'Discount',total:'Total',terms:'Payment terms',taxId:'Supplier tax ID',address:'Address',note:'Team note'};
const label=k=>labels[k]||((k||'').startsWith('line')?'Line '+(+k.split('.')[1]+1)+' · '+k.split('.')[2]:k);
const get=(d,k)=>k.startsWith('line.')?d.lines[k.split('.')[1]]?.[k.split('.')[2]]:d[k];
function match(r,d){if(d.distinct)return null;return db.rows.find(x=>x.id!==r.id&&x.state!=='Trashed'&&x.state!=='Linked'&&x.data.type===d.type&&x.data.vendor.trim().toLowerCase()===d.vendor.trim().toLowerCase()&&d.ref&&x.data.ref.trim().toLowerCase()===d.ref.trim().toLowerCase()&&(x.state!=='Duplicate'||x.id===r.match)&&(!r.parent||x.id!==r.parent))}
const digits=d=>['JPY','KRW'].includes(d.currency)?0:['KWD','BHD'].includes(d.currency)?3:2;
function discrepancies(d){
let ds=[],u=10**digits(d),diff=(a,b)=>Math.abs(Math.round(a*u+1e-7)-Math.round(b*u+1e-7))>1;
if(d.sub!==''&&d.tax!==''&&d.total!==''&&diff(+d.sub + +d.tax - +d.discount,+d.total))ds.push('Expected '+fmt(+d.sub + +d.tax - +d.discount,d.currency)+' after tax and discount');
if(d.lines.length&&d.sub!==''&&diff(d.lines.reduce((s,l)=>s+Number(l.amount),0),+d.sub))ds.push('Lines do not match the subtotal');
d.lines.forEach((l,i)=>{if(diff(l.qty*l.price,+l.amount))ds.push('Check line '+(i+1))});return ds}
function issues(r,d){
let out=[],add=(k,t,kind='field')=>out.push({k,t,kind});
for(let k of ['vendor','ref','date','currency','total'])if(!String(d[k]??'').trim()&&!(k==='ref'&&d.internal))add(k,label(k)+' required');
for(let k of ['date','due'])if(d[k]&&(!/^\d{4}-\d{2}-\d{2}$/.test(d[k])||!Number.isFinite(Date.parse(d[k]))||new Date(d[k]).toISOString().slice(0,10)!==d[k]))add(k,'Use a valid YYYY-MM-DD date');
if(d.total!==''&&(!isFinite(+d.total)||+d.total<0||d.type==='Credit note'&&!+d.total))add('total','Enter a valid magnitude');
for(let k of ['tax','total','sub','discount'])if(d[k]!==''&&(!isFinite(+d[k])||((d[k].split('.')[1]||'').length>digits(d))))add(k,'Check '+label(k).toLowerCase()+' precision');
if(d.lines.some(l=>!l.name.trim()||['qty','price','amount'].some(k=>l[k]===''||!isFinite(+l[k]))))add('lines','Complete line items','lines');
for(let [k,c] of Object.entries(r.checks))if(!d.verified?.[k]&&d[k]!==''&&(c<80||c<95&&!['po','terms','address','due'].includes(k)))add(k,label(k)+' · '+c+'% confidence','check');
if(d.ambig) add('date','Confirm currency and date','ambig');
let warn=[...['due','sub','tax'].filter(k=>d[k]==='').map(label),...(!d.lines.length?['No lines']:[]),...(d.total!==''&&+d.total===0?['Zero total']:[]),...Object.keys(r.checks).filter(k=>!d.verified?.[k]&&r.checks[k]>=80&&r.checks[k]<95&&['po','terms','address','due'].includes(k)).map(k=>label(k)+' uncertain')];
if(!d.ref&&db.rows.some(x=>x.id!==r.id&&x.data.vendor===d.vendor&&x.data.date===d.date&&x.data.currency===d.currency&&x.data.total===d.total))warn.push('Possible duplicate');
if(warn.length&&!d.ack)add('warn','Review · '+warn.join(', '),'warn');
let delta=discrepancies(d);if(delta.length&&!d.reason&&!out.some(x=>x.k==='total'&&x.kind==='check'))add('total',delta.join(' · '),'delta');
if((r.match&&!d.distinct)||match(r,d))add('dup','Possible duplicate','dup');
return out}
const status=r=>r.state==='Review'?issues(r,r.data).length?'Needs review':'Ready':r.state;
const style={'Needs review':['warn','CircleAlert'],'Ready':['good','CircleCheck'],Approved:['good','CheckCheck'],Duplicate:['purple','Copy'],Processing:['blue','Loader'],Failed:['bad','TriangleAlert'],'On hold':['neutral','CirclePause'],Rejected:['bad','CircleX'],Linked:['purple','Link'],Trashed:['neutral','Trash2'],Cancelled:['neutral','CircleX']};
function badge(r){let s=status(r),[c,i]=style[s]||style.Ready;return `<span class="pill ${c}">${ic(i,14)}${s}</span>`}
function start(id){current=+id;let r=row();if(!r)return;let stash=db.drafts[dk()];draft=clone(stash?.data||r.data);base=stash?.base??r.rev;tab=mobile='Fields';page=1;angle=0;zoom=1;undoBox=null;regionMode=false;active=issues(r,draft)[0]?.k||'vendor';justSaved=!!stash}
function saveDraft(){if(!editable()||offline)return false;db.drafts[dk()]={base,data:clone(draft)};justSaved=persist();if($('#saveState'))$('#saveState').textContent=justSaved?'Saved privately':'Save failed';return justSaved}
function editable(){return row()&&!row().archived&&['Review','Duplicate'].includes(row().state)}
function seedPack(){
 if(db.packages.length||!byId(25))return;db.packages.push({id:'EXP-001',when:'Dec 15, 9:20 AM',person:1,rows:[byId(25),byId(26)].map(snapshot)})
}


let navs={'Inbox':'Inbox','Needs attention':'CircleAlert','On hold':'Clock3','Records':'Files','Exports':'FileDown','Activity':'History','Archive':'Archive','Trash':'Trash2'};
const inbox=r=>!r.archived&&['Duplicate','Processing','Review','Failed'].includes(r.state),attention=r=>['Failed','Needs review','Duplicate'].includes(status(r));
const inView=(r,n)=>n==='Archive'?r.archived:n==='Trash'?r.state==='Trashed':!r.archived&&(n==='Inbox'?inbox(r):n==='Needs attention'?inbox(r)&&attention(r):n==='Records'?['Linked','Approved','Rejected'].includes(r.state):r.state===n);
function records(n=view){return db.rows.filter(r=>inView(r,n))}
const cls=(b,c='selected')=>b?c:'';
function avatar(){return btn('account',initials(db.user),'','avatar',initials(db.user)+' · Account · '+user())}
function navlink(n,small=false){return btn('nav:'+n,small?'':`<span>${n}</span>${['Inbox','On hold','Needs attention'].includes(n)?'<em>'+records(n).length+'</em>':''}`,navs[n],cls(view===n&&stage!=='review')+' navlink',small?n:'')}
function sidebar(rail=false){return `<aside class="sidebar ${rail?'rail':''}">${brand()}${rail?'':`<button class="workspace" data-do="account"><span class="workmark">${ic('Layers',19)}</span><span>Meridian Studio<small>Accounts payable</small></span>${ic('ChevronsUpDown',15)}</button>`}
<nav aria-label="Workspace">${!rail?'<h3>Workspace</h3>':''}${Object.keys(navs).slice(0,6).map(n=>navlink(n,rail)).join('')}</nav>
${rail?'':`<div class="saved"><h3>Saved views ${ib('saveview','Plus','Save current view')}</h3>${savedViews()}</div>`}
<div class="bottom">${navlink('Archive',rail)}${navlink('Trash',rail)}${btn('keys',rail?'':'Shortcuts','Keyboard','navlink','Keyboard shortcuts')}${rail?avatar():`<button class="person" data-do="account"><span class="avatar">${initials(db.user)}</span><span>${user()}<small>Finance team</small></span>${ic('ChevronsUpDown',16)}</button>`}</div></aside>`}
function views(){return db.views[db.user]??=[{name:'Due this week',view:'Inbox',adv:{to:'2026-12-20'},sort:'Due date'},{name:'Possible duplicates',view:'Inbox',filter:'Duplicate'},{name:'Ready to export',view:'Records',filter:'Unexported'}]}
function savedViews(){return views().map((s,i)=>`<div class="sv">${btn('saved:'+i,'<span>'+esc(s.name)+'</span>',i===0?'CalendarDays':i===1?'Copy':'Bookmark','navlink')}${i>=3?ib('unsave:'+i,'X','Remove saved view'):''}</div>`).join('')}
function head(){
let horiz=V==='b'||V==='d', review=stage==='review';
return `<header class="top">${ib('menu','Menu','Open navigation','phone')}
${horiz?brand()+`<nav class="hnav">${['Inbox','Records','Exports','Activity'].map(n=>btn('nav:'+n,n,navs[n],cls(n===view))).join('')}${ib('menu','Ellipsis','More navigation')}</nav>`:`<div class="crumb">${review?btn('back',esc(view),'ArrowLeft'):ic(navs[view]||'Inbox')+'<span>Workspace</span>'}${ic('ChevronRight',14)}<strong>${review?'Invoice review':view}</strong></div>`}
<div class="spacer"></div>${review&&V==='c'?stepper():''}${ib('keys','Keyboard','Keyboard shortcuts','desk')}${horiz||V==='c'?pri('upload','Upload','Upload'):ib('activity','History','Recent activity')}${horiz?avatar():''}</header>`}
function sorted(){
let rows=records(),test=q.trim().toLowerCase();
rows=rows.filter(r=>{
let d=r.data;
let haystack=[r.file,d.internal,...Object.entries(d).filter(([k])=>k!=='boxes').map(([,v])=>JSON.stringify(v))].join(' ').toLowerCase();
return (!test||test.split(/\s+/).every(part=>haystack.includes(part)))&&
(filter==='All'||filter===status(r)||filter==='Attention'&&attention(r)||filter==='Unexported'&&r.state==='Approved'&&!r.exported||filter==='Drafts'&&db.drafts[db.user+'-'+r.id])&&
(!adv.to||d.due&&d.due<=adv.to)&&(!adv.from||d.due>=adv.from)&&(!adv.currency||adv.currency===d.currency)&&(!adv.type||adv.type===d.type)&&(!adv.by||people[r.by]===adv.by)&&(!adv.low||+d.total>=+adv.low)&&(!adv.high||+d.total<=+adv.high)&&(!adv.status||adv.status===status(r))});
return rows.sort((a,b)=>{let x=a.data,y=b.data;return (sort==='Supplier'?x.vendor.localeCompare(y.vendor):sort==='Latest upload'?b.id-a.id:sort==='Amount'?+y.total- +x.total:sort==='Invoice date'?x.date.localeCompare(y.date):sort==='Status'?status(a).localeCompare(status(b)):(x.due||'z').localeCompare(y.due||'z'))||a.id-b.id})}
function searchbar(hint='Search invoices, suppliers, amounts…'){return `<label class="search">${ic('Search',18)}<input type="search" aria-label="Search invoices" placeholder="${hint}" id="search" value="${esc(q)}"><kbd>/</kbd></label>`}
function tabs(){
let data=records(),ts=view==='Inbox'?['All','Attention','Ready','Processing']:view==='Records'?['All','Unexported','Approved','Rejected','Linked']:['All','Drafts'];
if(!ts.includes(filter))ts.push(filter);
return `<div class="tabs">${ts.map(t=>btn('filter:'+t,`${t==='Attention'?'Needs attention':t==='Ready'?'Ready':t==='All'?'All':t} <em>${data.filter(r=>t==='All'||t==='Attention'&&attention(r)||t==='Drafts'&&db.drafts[db.user+'-'+r.id]||t==='Unexported'&&r.state==='Approved'&&!r.exported||status(r)===t).length}</em>`,'',cls(t===filter))).join('')}</div>`}
function toolbar(){return `<div class="toolbar">${searchbar()}${btn('filters','Filters'+(Object.keys(adv).length?' · '+Object.keys(adv).length:''),'ListFilter','outline')}${btn('sort',esc(sort)+ic('ChevronDown',14),'ArrowUpDown','outline sort')}${ib('saveview','Bookmark','Save view','outline desk')}</div>`}
const empty=(title,body,action='clear',text='Clear filters')=>`<div class="empty">${ic('Inbox',32)}<h2>${title}</h2><p>${body}</p>${btn(action,text,'','outline')}</div>`;
function table(){
let all=sorted(),size=V==='d'?12:10,rows=all.slice(listPage*size,listPage*size+size),sel=selected.size;
if(scenario==='loading'&&failure)return `<div class="skeleton">${Array(9).fill('<p></p>').join('')}${btn('continue','Finish loading','RefreshCw')}</div>`;
if(!all.length)return records().length?empty('No matching invoices','Try a different reference, supplier or date.'):empty('Nothing here yet','Choose a sample to start a review.','upload','Add documents');
let rec=view==='Records';
return `${sel?`<div class="selection"><b>${sel} selected</b>${btn('all','Select all '+all.length)}${rec?pri('export','Export selected','Download'):view==='Inbox'?btn('trashselected','Move to trash','Trash2'):''}${ib('unselect','X','Clear selection')}</div>`:''}
<div class="table" role="region" aria-label="Invoices"><div class="th tr">${check('page',rows.every(r=>selected.has(r.id)),'Select page')}${btn('orderby:Supplier','Supplier','', 'colhead')}<span class="ref">Invoice no.</span>${btn('orderby:Due date',`Due date ${sort==='Due date'?ic('ArrowDown',14):''}`,'','due colhead')}<span class="amount">Amount</span>${btn('orderby:Status','Status','','colhead statuscol')}<span class="uploaded">Uploaded</span><span></span></div>
${rows.map(r=>{let d=r.data;return `<div class="tr row ${cls(selected.has(r.id)||V==='d'&&current===r.id)}" data-row="${r.id}">${check(r.id,selected.has(r.id),'Select '+(d.vendor||r.file))}<button class="supplier" data-do="pick:${r.id}">${mark(r.logo)}<span>${esc(d.vendor||r.file)}${db.drafts[db.user+'-'+r.id]?ic('SquarePen',14):''}<small>${esc(r.file)}${q&&d.lines.some(l=>q.toLowerCase().trim().split(/\s+/).every(part=>l.name.toLowerCase().includes(part)))?' · Line match':''}</small></span></button><span class="ref">${esc(d.ref||d.internal||'—')}</span><span class="due">${date(d.due)}</span><strong class="amount">${money(d)} <small>${esc(d.currency)}</small></strong><span class="statuscol">${rec&&r.state==='Approved'&&r.exported?'<span class="pill neutral">Exported</span>':badge(r)}</span><span class="uploaded">${r.when}</span>${ib('menurow:'+r.id,'Ellipsis','Actions for '+r.file,'dots')}</div>`}).join('')}</div>
<div class="pagination"><span>${listPage*size+1}–${listPage*size+rows.length} of ${all.length} documents</span><div class="spacer"></div>${btn('prevpage','','ChevronLeft','outline','Previous page',listPage?'':'disabled')}<span>${listPage+1} / ${Math.ceil(all.length/size)}</span>${btn('nextpage','','ChevronRight','outline','Next page',(listPage+1)*size<all.length?'':'disabled')}</div>`}
const check=(id,on,t)=>`<input type="checkbox" aria-label="${esc(t)}" data-check="${id}" ${on?'checked':''}>`;
function list(){
let dock=V==='d'&&row()&&sorted().includes(row());
return `<div class="listwrap ${dock?'docked':''}"><section class="listing"><div class="title"><h1>${view} <em>${records().length}</em></h1><div class="spacer"></div>${view==='Records'?pri('export','Export','Download'):view==='Inbox'?`${btn('reviewfirst','Start review','ScanLine','outline')}${V==='a'?pri('upload','Upload','Upload'):''}`:''}</div>${tabs()}${toolbar()}<div id="rows">${table()}</div></section>${dock?inspector():''}</div>`}
function inspector(){
let r=row(),d=r.data;return `<aside class="inspector"><div class="rowline"><h2>Preview</h2><div class="spacer"></div>${ib('closepeek','X','Close preview')}</div><div class="mini">${paper(r,true)}<button class="miniOpen" data-do="open:${r.id}" aria-label="Review selected document"></button></div><div class="rowline">${mark(r.logo,38)}<div><h2>${esc(d.vendor||r.file)}</h2><small>${esc(d.ref)} · ${d.type}</small></div></div>
<div class="info"><span>Status</span>${badge(r)}<span>Due date</span><b>${date(d.due)}</b><span>Total</span><b>${money(d)} ${d.currency}</b></div>
${pri('open:'+r.id,'Open document '+ic('ArrowRight'))}</aside>`}
function stepper(){
let a=queue.length?queue:sorted().map(r=>r.id),pos=a.indexOf(current);
return `<div class="stepper">${btn('prev','','ChevronLeft','','Previous invoice',pos>0?'':'disabled')}<span>${pos<0?'Review':(pos+1)+' of '+a.length}</span>${btn('next','','ChevronRight','','Next invoice')}</div>`}
function queueItem(r){let d=r.data;return `<button class="qitem ${cls(r.id===current)}" data-do="open:${r.id}"><div>${mark(r.logo,29)}<strong>${esc(d.vendor||r.file)}</strong></div><div><span>${esc(d.ref||d.internal||'Manual')}</span><b>${money(d)}</b></div><div>${badge(r)}<small>${r.data.due?'Due '+date(r.data.due):''}</small></div></button>`}
function qpanel(){return `<aside class="queue"><div class="qtop"><div class="rowline"><h2>${esc(view)} <em>${records().length}</em></h2><div class="spacer"></div>${ib('back','Table2','Table view')}</div><div class="rowline">${searchbar('Find invoice')+ib('filters','ListFilter','Filters','outline')}</div></div><div class="qrows" id="rows">${sorted().map(queueItem).join('')||empty('No matches','Clear filters to see more.')}</div></aside>`}


const geom={vendor:[52,41,295,40],type:[401,43,148,32],ref:[392,87,156,25],date:[423,153,126,22],due:[423,180,126,22],po:[423,207,126,22],currency:[423,234,126,22],sub:[393,516,157,24],tax:[393,546,157,24],discount:[393,574,157,23],total:[383,610,165,38],terms:[51,699,170,24],address:[52,83,300,24],taxId:[52,108,230,24]};
function boxOf(k,r=row(),d=draft){
let l=k.split('.'),y=326+(+l[1]%4)*40;
let rect=d?.boxes?.[k];if(rect)return rect;
if(!r?.source||!get(r.source,k))return null;
let xy=geom[k]||({name:[53,y,207,31],qty:[260,y,50,31],price:[317,y,108,31],amount:[426,y,120,31]})[l[2]];
return xy&&[...xy,k.startsWith('line.')?Math.floor(+l[1]/4)+1:1]}
function paper(r,mini=false){
let pg=mini?1:page,sample=r.digest==='example-3'?bundleSample(pg<4?0:pg<6?1:2):null,d=sample?.source||r.source,i=(sample?.logo??r.logo)%10,ink=colors[i],t=(x,y,msg,size=13,wt=450,end=false,c='#243142',max=0)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${wt}" text-anchor="${end?'end':'start'}" fill="${c}" ${max&&String(msg).length*size*.55>max?'textLength="'+max+'" lengthAdjust="spacingAndGlyphs"':''}>${esc(msg)}</text>`;
if(!d)return `<div class="paper filepaper" data-file="${r.id}"><canvas aria-label="Uploaded source page"></canvas>${!mini?hotspots(r):''}</div>`;
let lines=d.lines.slice((pg-1)*4,pg*4),addr=d.address||'Toronto, ON';
return `<div class="paper"><svg role="img" aria-label="${esc(d.vendor+' '+d.ref+', printed total '+d.total+' '+d.currency)}" viewBox="0 0 600 780" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" fill="${ink}">
<g transform="translate(50,40) scale(1.4)" color="${ink}">${logos[i]}</g>${t(99,69,d.vendor,21,740,false,ink,245)}
${t(548,69,d.type.toUpperCase(),26,680,true,ink)}${t(548,104,d.ref,15,590,true)}${t(53,101,addr,12,450,false,'#596472')}${t(53,120,'Tax ID  '+d.taxId,11,450,false,'#596472')}
<path d="M52 137H548" stroke="#d8dee2"/>
${t(53,169,'BILL TO',11,750,false,ink)}${t(53,195,'Meridian Studio Inc.',16,660)}${t(53,218,'185 Spadina Avenue',13)}${t(53,240,'Toronto, ON  M5T 2C6',13)}
${['Invoice date','Due date','PO number','Currency'].map((n,j)=>t(323,169+j*27,n,13,450,false,'#56626d')+t(544,169+j*27,[r.digest==='example-7'?'04/12/2026':date(d.date)+', 2026',d.due?date(d.due)+', 2026':'—',d.po,r.digest==='example-7'?'$':d.currency][j],13,610,true)).join('')}
<rect x="52" y="280" width="496" height="37" rx="3" fill="${ink}"/>${['Description','Qty','Unit price','Amount'].map((n,j)=>t([63,301,417,538][j],304,n,12,600,j!==0,'#fff')).join('')}
${lines.map((l,j)=>[l.name,l.qty,fmt(l.price,d.currency),fmt(l.amount,d.currency)].map((n,k)=>t([62,301,417,538][k],347+j*40,n,13,470,k!==0,'#263244',k===0?185:105)).join('')+`<path d="M52 ${361+j*40}h496" stroke="#dde2e6"/>`).join('')}
${['Subtotal','Tax','Discount'].map((n,j)=>t(310,533+j*30,n,13)+t(539,533+j*30,fmt([d.sub,d.tax,d.discount][j]||0,d.currency),14,520,true)).join('')}
<rect x="298" y="606" width="250" height="46" rx="3" opacity=".09"/>${t(310,635,'Total ('+(r.digest==='example-7'?'$':d.currency)+')',15,700,false,ink)}${t(538,635,fmt(d.total,d.currency),19,750,true,ink,147)}
<path d="M52 677H548" stroke="#dde2e6"/>${t(53,712,'Payment terms: '+d.terms,12,550)}${t(53,736,'Thank you for your business.',12,450,false,'#56626d')}${t(547,736,pg+' / '+r.pages,11,530,true)}
</svg>${mini?'':hotspots(r)}</div>`}
function rectStyle([x,y,w,h]){return `left:${x/6}%;top:${y/7.8}%;width:${w/6}%;height:${h/7.8}%`}
function hotspots(r){
let keys=[...Object.keys(labels),...draft.lines.flatMap((l,i)=>Object.keys(l).map(k=>'line.'+i+'.'+k))];
return keys.map(k=>{let box=boxOf(k);return box&&box[4]===page?`<button data-do="evidence:${k}" aria-label="Show field ${esc(label(k))}" class="hit ${cls(k===active)}" style="${rectStyle(box)}"></button>`:''}).join('')}
function source(){let r=row();return `<section class="source ${cls(mobile==='Document','show')}"><div class="sourceTop"><div class="rowline filename">${ic('FileText',16)}<span title="${esc(r.file)}">${esc(r.file)}</span></div><div class="spacer"></div>
${ib('minus','Minus','Zoom out')}${btn('fit',Math.round(zoom*100)+'%','','zoom',Math.round(zoom*100)+'% · Fit document')}${ib('plus','Plus','Zoom in')}<i></i>${ib('rotate','RotateCw','Rotate')+ib('region','ScanLine','Edit source region',cls(regionMode))+ib('expand','Maximize','Toggle full preview')}</div>
<div class="canvas ${regionMode?'draw':''}"><div class="sheet" style="--zoom:${zoom};--angle:${angle}deg">${paper(r)}</div></div>
<div class="sourceFoot">${btn('pageprev','','ChevronLeft','','Previous page',page===1?'disabled':'')}${btn('pages','Page '+(page+(r.start||0))+' of '+(r.parentPages||r.pages))}${btn('pagenext','','ChevronRight','','Next page',page===r.pages?'disabled':'')}<div class="spacer"></div>${editable()?btn('region',regionMode?'Set coordinates':'Link source','ScanLine'):''}${r.pages>1&&editable()?btn('split','Split','Scissors'):''}</div></section>`}
const field=(k,d=draft)=>{
let value=get(d,k)??'',test=k.startsWith('line.'),r=row(),conf=r.checks[k],low=conf<95&&!d.verified?.[k],attr=`data-k="${k}" aria-label="${label(k)}" ${!editable()?'disabled':''}`,opts=k==='currency'?['','CAD','USD','EUR','GBP','JPY','AUD','KWD','BHD','CHF','INR','CNY','KRW','NZD']:k==='type'?['Invoice','Credit note']:null;
let input=opts?`<select ${attr}>${opts.map(x=>option(x,value)).join('')}</select>`:`<input ${attr} value="${esc(value)}" type="text" ${['date','due'].includes(k)?'placeholder="YYYY-MM-DD" inputmode="text"':''} ${['tax','total','sub','discount'].includes(k)?'inputmode="decimal"':''}>`;
return `<div class="field ${cls(active===k,'active')} ${low?'low':''} ${test||['vendor','address','note'].includes(k)?'wide':''}" data-field="${k}"><div class="fieldlabel"><span>${label(k)}</span>${editable()&&!test?btn('inspect:'+k,d.verified?.[k]?ic('Check',13)+' Verified':r.source?(conf??(97+r.logo%3))+'%':'Manual','','confidence '+(low?'warn':''),(d.verified?.[k]?'Verified':r.source?(conf??(97+r.logo%3))+'%':'Manual')+' · Evidence for '+label(k)):''}</div>${input}${k==='ref'&&!d.ref&&editable()?btn('absent',esc(d.internal||'Absent on source')):''}</div>`};
function issueCard(x,i){
let r=row(),{k,t,kind}=x, print=r.source&&get(r.source,k);
return `<div class="issue"><button class="jump" title="Jump to the next issue with Alt + I" data-do="focus:${k}">${ic('CircleAlert',16)}<span>${esc(t)}</span></button><div>${kind==='check'?btn('confirmfield:'+k,'Confirm'):kind==='delta'?btn('explain','Explain'):kind==='warn'?btn('ack','Acknowledge'):kind==='dup'?btn('compare','Compare'):kind==='lines'?btn('tab:Lines','Edit'):kind==='ambig'?btn('resolve','Confirm'):btn('focus:'+k,'Edit')}</div></div>`}
function block(d=draft){
let ix=issues(row(),d);
return ix.length?`<div class="issues"><strong>${ix.length} ${ix.length===1?'item needs':'items need'} review</strong>${ix.map(issueCard).join('')}</div>`:`<div class="clean">${ic('CircleCheck')} Ready for your approval</div>`}
function guide(){
let r=row(),ix=issues(r,draft),x=ix.find(z=>z.k===active)||ix[0];
if(!x)return block()+'<br>'+fields();
let k=x.k,raw=r.source&&get(r.source,k),can=labels[k]&&x.kind!=='delta';
return `<div class="guide"><div class="rowline"><strong>${ic('ScanSearch',19)} Review issues</strong><span class="spacer"></span><small>${ix.length} remaining</small></div>
<div class="ticks">${ix.map(y=>btn('focus:'+y.k,'','','tick '+cls(y===x),y.t)).join('')}</div>
<h2>${can?'Check '+label(k).toLowerCase():x.kind==='dup'?'Compare invoices':'Resolve exception'}</h2>
<p>${esc(x.t)}. Check the highlighted source before continuing.</p>
${can?((raw&&boxOf(k))?'<div class="sourcecrop"><small>Printed value</small><div>'+crop(r,k)+'</div></div>':'')+field(k)+`<div class="rowline actions">${pri('confirmfield:'+k,'Confirm value','Check')}${btn('inspect:'+k,'View evidence','ScanLine','outline')}</div>`:issueCard(x)}
<div class="guideList">${ix.filter(y=>y!==x).map(y=>btn('focus:'+y.k,esc(y.t)+ic('ChevronRight'),'CircleDashed')).join('')}</div></div>`}
function fields(){return `<div class="fieldgrid">${['vendor','ref','po','date','due','currency','total','sub','tax','discount','type','terms','taxId','address','note'].map(k=>field(k)).join('')}</div>`}
let linePage=0;
function lineFields(){return `<div class="linefields">${draft.lines.slice(linePage*8,linePage*8+8).map((l,j)=>{let i=linePage*8+j;return `<div class="lineentry"><div class="rowline"><b>Item ${i+1}</b><div class="spacer"></div>${editable()?ib('up:'+i,'ArrowUp','Move item up')+ib('down:'+i,'ArrowDown','Move item down')+ib('deleteline:'+i,'Trash2','Remove line'):''}</div><div class="fieldgrid">${Object.keys(l).map(k=>field('line.'+i+'.'+k)).join('')}</div></div>`}).join('')}${draft.lines.length>8?btn('prevlines','Previous')+btn('nextlines','Next'):''}${editable()?btn('addline','Add line','Plus','outline'):''}</div>`}
function timeline(r){return `<div class="timeline">${r.events.map(x=>`<div>${ic('History',16)}${esc(x)}</div>`).join('')}${r.history.map((x,i)=>btn('history:'+i,'Version '+x.version+' · '+money(x.data),'FileClock','outline')).join('')}</div>`}
function editorBody(){
let r=row(),locked=!editable();
if(tab==='History')return timeline(r);
if(tab==='Lines')return lineFields();
if(tab==='Issues')return guide();
return `${!locked?'<div id="flags">'+block()+'</div>':`<div class="locked">${badge(r)} ${esc(r.reason)} ${r.version?'Version '+r.version:''}</div>`}
<div class="rowline sectiontitle"><h3>Invoice details</h3><span class="spacer"></span>${editable()?ib('inspect:'+active,'ScanSearch','Inspect evidence'):''}</div>${fields()}`}
function footer(){
let r=row();
if(!editable())return `<div class="foot">${r.archived?pri('restore','Unarchive'):r.state==='Approved'?btn('revise','New revision','FilePlus2','outline')+pri('exportone','Export','Download'):r.state==='Failed'?pri('retry','Retry','RefreshCw')+btn('manual','Enter manually'):r.state==='Processing'?btn('canceljob','Cancel processing'):pri('restore',r.state==='On hold'?'Resume review':r.state==='Trashed'?'Restore':'Reopen review','RotateCcw')}${ib('more','Ellipsis','More actions','outline')}</div>`;
return `<div class="foot">${ib('more','Ellipsis','More actions','outline')}${btn('save','Save shared','','outline')}<div class="spacer"></div>${pri('approve','Approve','Check','title="Review approval (Ctrl + Enter)" aria-keyshortcuts="Control+Enter"')}</div>`}
function editor(){let r=row(),d=draft;
return `<section class="editor ${cls(mobile==='Fields','show')}">
<div class="editorTitle"><div class="rowline">${mark(r.logo,40)}<div class="edname"><h2>${esc(d.vendor||'Manual entry')}</h2><small>${esc(d.ref||d.internal||'Unnumbered')} ${r.parent?' · Revision':''}</small></div><div class="spacer"></div>${badge(r)}</div>
${offline?btn('online','Offline · Retry saving','CloudOff','bad'):editable()?`<div class="rowline save">${ic('CloudCheck',15)}<span id="saveState" role="status">${justSaved?'Saved privately':'Private draft'}</span><div class="spacer"></div>${btn('hold','Hold','Pause')}${btn('reject','Reject','X')}</div>`:''}</div>
<div class="tabs">${[...(V==='c'&&editable()?['Issues']:[]),'Fields','Lines','History'].map(t=>btn('tab:'+t,t+(t==='Lines'?' ('+d.lines.length+')':''),'',cls(t===tab))).join('')}</div>
<div class="editbody" ${!editable()?'tabindex="0" role="region" aria-label="Invoice values"':''}>${editorBody()}</div>${footer()}</section>`}
function review(){let r=row();if(!r)return list();return `<div class="reviewmain">${V==='a'||V==='d'?`<div class="reviewhead">${btn('back','Back to '+view,'ArrowLeft')}<span class="spacer"></span>${stepper()}</div>`:''}
<div class="mobilebar">${ib('back','ArrowLeft','Back to inbox')}${['Fields','Document'].map(x=>btn('mobile:'+x,x,'',cls(x===mobile))).join('')}${ib('next','ChevronRight','Next invoice')}</div>
<div class="work">${V==='b'?qpanel():''}${source()}<div class="resize" role="separator" aria-label="Panel width"></div>${editor()}</div></div>`}


function historyScreen(){
return `<section class="listing historypage"><div class="title"><h1>${view}</h1><span class="spacer"></span>${view==='Exports'?pri('export','New export','Download'):''}</div>${view==='Exports'?db.packages.map((p,i)=>`<div class="event">${ic('PackageOpen',23)}<div><b>${p.id} · ${p.rows.length} records</b><small>${people[p.person]} · ${p.when} · Package generated</small></div><div class="spacer"></div>${btn('pack:'+i,'Details')+ib('download:'+i,'Download','Download '+p.id,'outline')}</div>`).join('')||empty('No packages','Export approved records.','export','Choose records'):db.activity.map(x=>`<button class="event" data-do="${x.id?'open:'+x.id:'nav:Exports'}"><span class="avatar">${initials(x.who)}</span><div><b>${esc(x.msg)}</b><small>${esc(x.file)} · ${people[x.who]} · ${x.time}</small></div><span class="spacer"></span>${ic('ChevronRight')}</button>`).join('')||empty('No activity','Upload documents to get started.','upload','Upload')}</section>`}
function render(){
let main=$('#app');main.innerHTML=`${V==='a'||V==='c'?sidebar(V==='c'):''}<div class="main">${head()}${stage==='review'?review():['Exports','Activity'].includes(view)?historyScreen():list()}</div>`;document.title='Folio · '+names[V]+' · '+view;drawFiles();
if(stage==='review'&&$('.qitem.selected'))$('.qrows').scrollTop=Math.max(0,$('.qitem.selected').offsetTop-100)}
function init(){
seedPack();if(P.get('view')&&navs[P.get('view')])view=P.get('view');
if(!['Inbox','Records','On hold','Archive','Trash','Needs attention'].includes(view)||P.get('view')||!db.rows.length||scenario==='loading')stage='list';
if(P.get('flow')==='review'&&db.rows.length)stage='review';
if(P.get('flow')==='inbox')stage='list';
start(byId(P.get('id'))?P.get('id'):db.rows[0]?.id);if(V==='c'&&editable())tab='Issues';
render();
if(P.get('dialog'))act(P.get('dialog'));
if(scenario==='race')openReview(2);
if(scenario==='stale'){nav('Records');exportDialog()}
if(scenario==='confidence'){openReview(2);row().checks={ref:79,date:80,po:94,total:95,sub:94};render()}
if(scenario==='lines'){openReview(1);act('tab:Lines')}
if(scenario==='held'){openReview(7)}
if(scenario==='archived'){byId(25).archived=true;nav('Archive')}
if(scenario==='possible'){let x=byId(2);x.data.ref='';x.data.internal='INT-000002';let copy=clone(x);copy.id=31;copy.data.internal='INT-000031';db.rows.unshift(copy);openReview(31)}
if(scenario==='interrupted'){openReview(4);act('canceljob')}

if(['denied','expired','conflict','split','success','loading','exporterror'].includes(scenario))scenarioStart(scenario);
}


const dlg=$('#modal'),item=(a,t,i='',c='')=>btn(a,t,i,'item '+c), input=(id,t,v='',type='text')=>`<label>${t}<input id="${id}" type="${type==='date'?'text':type}" ${type==='date'?'placeholder="YYYY-MM-DD"':''} value="${esc(v)}"></label>`,end=(action,t,icon='',cancel='Cancel')=>`<div class="actions">${btn('close',cancel,'','outline')}${pri(action,t,icon)}</div>`;
const value=id=>$('#'+id)?.value.trim()||'';
function modal(title,body,large=false){
dlg.className=large?'large':'';
dlg.innerHTML=`<div class="modalhead"><h2 id="dialogTitle">${esc(title)}</h2>${ib('close','X','Close dialog')}</div><div class="body">${body}<div role="alert" id="problem"></div></div>`;
if(!dlg.open)dlg.showModal();dlg.scrollTop=0;drawFiles()}
function problem(s){if(dlg.open){$('#problem').textContent=s;$('#problem').scrollIntoView({block:'nearest'})}else notify(s)}
function close(){if(dlg.open){dlg.close();dlg.innerHTML=''}overlay=''}
function nav(n){close();view=n;filter='All';q='';sort='Due date';adv={};stage='list';listPage=0;selected.clear();queue=[];render()}
let savedScroll=0;
function openReview(id){
if(!byId(id))return notify('This invoice is no longer available.');
if(stage==='list'){savedScroll=$('.listing')?.scrollTop||0;queue=sorted().map(r=>r.id)}
if(!queue.length)queue=sorted().map(r=>r.id);
close();linePage=0;stage='review';start(id);if(V==='c'&&editable())tab='Issues';render();
if(['Failed','Processing'].includes(row().state))jobInfo()}
function back(){stage='list';close();render();if($('.listing'))$('.listing').scrollTop=savedScroll}
function move(n){
if(!queue.length)queue=sorted().map(r=>r.id);
let pos=queue.indexOf(current);for(let j=pos+n;j>=0&&j<queue.length;j+=n){
let r=byId(queue[j]);if(r&&inbox(r)&&['Review','Duplicate'].includes(r.state)&&!r.archived)return openReview(r.id)}
modal('Queue complete','<p>There are no more reviews in this direction.</p>'+pri('back','Back to '+view,'ArrowLeft'))}
function modify(k,v){
if(!editable())return;
if(k.startsWith('line.')){let [,i,name]=k.split('.');draft.lines[i][name]=v}
else draft[k]=v;
(draft.verified??={})[k]=true;
if(k==='ref'&&v)delete draft.internal;
if(['ref','vendor','date','type','total','currency'].includes(k)){delete draft.distinct;delete draft.ack}
if(['tax','total','sub','discount','currency','type'].includes(k)||k.startsWith('line.'))delete draft.reason;
delete draft.ack;saveDraft();
if($('#flags'))$('#flags').innerHTML=block();
let badgeEl=$('[data-field="'+k+'"] .confidence');if(badgeEl){badgeEl.textContent='Verified';badgeEl.classList.remove('warn');badgeEl.setAttribute('aria-label','Verified · Evidence for '+label(k))}
$('[data-field="'+k+'"]')?.classList.remove('low');
if(k==='ref'&&!v&&!$('[data-do="absent"]'))$('[data-field="ref"]')?.insertAdjacentHTML('beforeend',btn('absent','Absent on source'));
if(k==='ref'&&v)$('[data-do="absent"]')?.remove();
if(offline&&$('#saveState'))$('#saveState').textContent='Unsaved'
}
function spotlight(k,scroll=true){
active=k;let box=boxOf(k);
if(box&&box[4]!==page){page=box[4];refreshSource()}
$$('.hit').forEach(b=>b.classList.toggle('selected',b.dataset.do==='evidence:'+k));
$$('.field').forEach(b=>b.classList.toggle('active',b.dataset.field===k));
if(scroll&&box)$('.hit.selected')?.scrollIntoView({block:'nearest',inline:'nearest'})}
function focusField(k){
close();active=k;mobile='Fields';tab=k.startsWith('line.')||k==='lines'?'Lines':'Fields';if(k.startsWith('line.'))linePage=Math.floor(+k.split('.')[1]/8);
render();let el=$('[data-k="'+k+'"]');if(el){el.focus({preventScroll:true});el.scrollIntoView({block:'center'})}spotlight(k)}
function refreshSource(){let s=$('.source');if(!s)return;let full=s.classList.contains('full');s.outerHTML=source();if(full)$('.source').classList.add('full');drawFiles()}
function decision(action){
let r=row(),d=draft;
if(offline)return modal('Changes are offline','<p>Keep this tab open. Reconnect to save your draft before continuing.</p>'+end('online','Reconnect'));
if(failure==='race'&&action==='approve'){failure='';r.rev++;r.state='Approved';r.version=1;r.actor=people[1];log(r,'Approved in another session');render();return modal('Already approved','<p>James approved this version first. Your draft is preserved for comparison. The approved record cannot be overwritten.</p>'+end('back','Back to inbox'))}
if(r.rev!==base)return conflict();
if(action==='save'){r.rev++;r.data=clone(d);if(!match(r,d)&&(!r.match||d.distinct))r.state='Review';delete db.drafts[dk()];log(r,'Shared review changes');close();start(current);render();return notify('Changes shared with your team')}
let list=issues(r,d);
if(list.length)return modal('Resolve before approval','<p>Open an item to check it against the document.</p>'+list.map(issueCard).join(''));
modal('Approve this record?',`<p>Confirm the verified data for accounting. Payment is handled separately.</p><div class="info"><span>Supplier</span><b>${esc(d.vendor)}</b><span>Reference</span><b>${esc(d.ref||d.internal)}</b><span>Invoice date</span><b>${esc(d.date)}</b><span>${d.type} total</span><b>${money(d)} ${d.currency}</b></div>${d.reason?'<p>Discrepancy · '+esc(d.reason)+'</p>':''}${r.parent?'<p>This revision will replace the current version. Prior exports remain unchanged.</p>':''}${end('approved','Approve record','Check')}`)}
function approve(){
let r=row();if(!editable()||r.rev!==base||offline||issues(r,draft).length)return decision('approve');
let target=r.parent?byId(r.parent):r;
if(target!==r){target.history.push(clone(snapshot(target)));Object.assign(target,{file:r.file,source:r.source,logo:r.logo,checks:r.checks,pages:r.pages,blob:r.blob,previousExport:target.exported?target.version:target.previousExport});db.rows=db.rows.filter(x=>x!==r)}
delete db.drafts[dk()];Object.assign(target,{data:clone(draft),version:target.version+1,state:'Approved',rev:target.rev+1,exported:false,reason:'',actor:user()});current=target.id;log(target,'Approved version '+target.version+(draft.reason?' · '+draft.reason:''));start(current);render();receipt()}
function receipt(){let r=row();modal('Invoice approved',`<div class="clean">${ic('CircleCheck')} Version ${r.version} saved · Ready to export</div><div class="info"><span>Supplier</span><b>${esc(r.data.vendor)}</b><span>Total</span><b>${money(r.data)} ${r.data.currency}</b></div>${btn('exportone','Export record','Download','outline')}<div class="actions">${btn('close','View record')}${pri('next','Review next','ArrowRight')}</div>`)}
function conflict(){
let r=row(),orig=db.drafts[dk()]?.original||r.source||r.data;
let keys=Object.keys(labels).concat(['lines','boxes']).filter(k=>JSON.stringify(draft[k])!==JSON.stringify(r.data[k]));
modal('Another review was saved',`<p>Choose what to keep. Your private draft is safe.</p>${keys.map(k=>`<div class="packrow"><div><b>${label(k)}</b><small> · Original ${esc(JSON.stringify(orig[k]??'—'))}</small><p>Team · ${esc(JSON.stringify(r.data[k]??'—'))}</p><p>Mine · ${esc(JSON.stringify(draft[k]??'—'))}</p></div>${choose('use'+k,['Use mine','Use team'],'Use mine',label(k))}</div>`).join('')}${editable()?end('reconcile','Apply choices'):end('back','Back to inbox')}`,true)}
function why(a,title){
modal(title,`<p>Team members can see this decision in Activity.</p><label>Reason<textarea id="reason" rows="3" required></textarea></label>${a==='hold'?input('follow','Follow up on (optional)','','date'):''}${end('reason:'+a,title)}`)}
function transition(state,msg){let r=row();r.state=state;r.rev++;if(db.drafts[dk()])db.drafts[dk()].base=r.rev;log(r,msg);close();start(current);render();notify(msg)}
function more(){
let r=row();modal('Document actions',`${editable()?item('hold','Put on hold','Pause')+item('reject','Reject invoice','CircleX')+item('compare','Check for duplicates','Copy')+item('replace','Replace source','RefreshCw')+(r.pages>1?item('split','Split document','Scissors'):'')+item('discard','Discard private draft','Trash2','danger'):''}
${['Rejected','Linked','Approved'].includes(r.state)&&!r.archived?item('archive','Archive record','Archive'):''}
${['Review','Duplicate','Failed','On hold','Cancelled'].includes(r.state)?item('trash','Move to trash','Trash2','danger'):''}
${['On hold','Failed','Cancelled'].includes(r.state)?item('replace','Replace source','RefreshCw'):''}${item('tab:History','View history','History')}${item('back','Return to '+view,'ArrowLeft')}`)}
function compare(){
let r=row(),m=match(r,draft)||byId(r.match);if(!m)return modal('No matching invoice','<p>No other invoice matches this supplier and number. Select an original to link a duplicate manually.</p>'+db.rows.filter(x=>x.id!==current&&x.state!=='Trashed'&&x.state!=='Linked').map(x=>item('against:'+x.id,esc(x.data.vendor+' · '+x.data.ref),'FileText')).join(''));
r.match=m.id;
modal('Compare invoices',`<p>Check both sources before deciding whether this is a new invoice.</p><div class="grid compare">${[r,m].map((x,i)=>`<section><b>${i?'Existing record':'Incoming scan'}</b>${paper(x,true)}<b>${esc(x.data.vendor)}</b><p>${esc(x.data.ref)} · ${money(x.data)}</p>${badge(x)}<p>${x.exported?'Previously exported':'Not exported'}</p></section>`).join('')}</div><div class="actions">${btn('distinct','Keep separate','','outline')}${m.state==='Approved'?btn('linkrevision','Treat as correction','','outline'):''}${pri('duplicate','Mark duplicate','Link')}</div>`,true)}
function revise(){
let r=row(),exists=db.rows.find(x=>x.parent===r.id&&!['Rejected','Trashed'].includes(x.state));if(exists)return openReview(exists.id);
let copy=clone(r);Object.assign(copy,{id:newID(),state:'Review',parent:r.id,version:0,history:[],events:[],exported:false,rev:1});copy.data.distinct=true;db.rows.unshift(copy);log(copy,'Revision started for version '+r.version);openReview(copy.id);notify('Reviewing a revision. The prior approval remains current.')}
function inspect(k){
if(!labels[k]&&!k.startsWith('line.'))k='vendor';
spotlight(k);let box=boxOf(k),r=row(),orig=r.source&&get(r.source,k);
modal(label(k)+' evidence',`<div class="info"><span>Originally extracted</span><b>${esc(get(r.initial||r.data,k)??'—')}</b><span>Current value</span><b>${esc(get(draft,k)||'—')}</b><span>Source</span><b>${box?'Page '+(box[4]+(r.start||0)):'No source linked'}</b></div>${box&&r.source?`<div class="crop">${crop(r,k)}</div>`:''}${item('show:'+k,'Show on document','ScanSearch')}${editable()?item('region','Adjust or draw region','ScanLine')+(undoBox?item('undo','Undo region change','Undo2'):''):''}`)}
function crop(r,k){let box=boxOf(k);if(!box||!r.source)return '';let [x,y,w,h]=box;return paper(r,true).replace('viewBox="0 0 600 780"',`viewBox="${Math.max(0,x-8)} ${Math.max(0,y-7)} ${w+16} ${h+14}"`)}
function region(){
if(!editable())return notify('Start a revision to change evidence.');
if(!labels[active]&&!active.startsWith('line.'))active='vendor';
let b=boxOf(active)||[50,60,150,30,page];
modal('Link source evidence',`<p>Draw a box on the document or enter coordinates on a 600 × 780 page.</p><label>Field${choose('regionKey',[...Object.keys(labels),...draft.lines.flatMap((l,i)=>Object.keys(l).map(k=>'line.'+i+'.'+k))],active)}</label>
<div class="grid">${['Left','Top','Width','Height'].map((t,i)=>input('coord'+i,t,b[i],'number')).join('')}</div>${input('regionpage','Page',page,'number')}<div class="actions">${undoBox?btn('undo','Undo','Undo2'):''}${btn('draw','Draw on page','ScanLine','outline')+pri('setbox','Link region','Check')}</div>`)}
function setBox(box){
let [x,y,w,h,p]=box;if(!box.every(Number.isFinite)||x<0||y<0||w<1||h<1||x+w>600||y+h>780||!Number.isInteger(p)||p<1||p>row().pages)return problem('Keep the region inside a valid page.');
undoBox=clone(draft.boxes||{});(draft.boxes??={})[active]=box;regionMode=false;page=p;saveDraft();close();render();notify('Linked to '+label(active))}


const newID=()=>Math.max(30,...db.rows.map(r=>r.id))+1;
const blank=()=>({...Object.fromEntries(Object.keys(labels).map(k=>[k,''])),type:'Invoice',lines:[]});
const examples=['Office equipment · 3 lines','Misread number and total','Financial discrepancy','12 pages · bundled PDF','Temporary reader error','No automatic match','Corrected invoice','Ambiguous date and currency','Credit note','Zero-value invoice','Duplicate scan','Page two · misplaced total'];
let batch=[],replacement=0;
function upload(replace=false){
replacement=replace?current:0;batch=[];modal(replace?'Replace document':'Upload documents',`<p>Use synthetic documents only. Files stay in this browser.</p><div class="drop" id="drop">${ic('CloudUpload',34)}<b>Drop files here</b><small>PDF, PNG or JPEG · 25 MB each · 500 MB total</small><input aria-label="Choose documents" id="files" type="file" accept=".pdf,.png,.jpg,.jpeg" ${replace?'':'multiple'} hidden>${btn('browse','Choose files','','outline')}</div>${pri('samples','Try sample documents','Files')}<div id="chosen"></div>`)}
function samples(){
modal('Sample documents',`<p>Pick ${replacement?'one document':'one or more cases'} to try. Each upload runs locally.</p><div class="samples">${examples.map((x,i)=>`<label class="check"><input type="${replacement?'radio':'checkbox'}" name="example" value="${i}">${mark(i,29)}<span>${x}</span></label>`).join('')}</div>${end('examples','Upload samples','Upload')}`)}
function example(n){
let r=make([1,0,4,12,3,15,24,9,26,8,10,2][n]);Object.assign(r,{id:newID(),when:'Today',by:db.user,events:[],version:0,exported:false,history:[],rev:1,state:'Review',digest:'example-'+n});
if([0,1,2,4,7,8,9,11].includes(n)){r.source.ref='SMP-'+(2041+n);r.data.ref=n===1?'SMP-2O42':r.source.ref;r.file=r.source.ref+'_'+r.source.vendor.split(' ')[0]+'.pdf'}
if(n===3){r.source.ref=r.data.ref='BUNDLE-12';r.pages=12;r.file='December-bundle.pdf';r.data.vendor='Cedar Furnishings'}
if(n===4){r.fail=true;r.reason='The reader timed out. Retry this document or enter the values manually.'}
if(n===5){r.source.vendor='Elm Services';r.source.ref='';r.source.date='2026-11-04';r.source.due='';r.source.total='450.00';r.source.lines=[];r.source.tax='';r.source.sub='';r.data=blank();r.checks={};r.file='Contractor.jpg'}
if(n===6){r.data.total=r.source.total='1350.00';r.data.sub=r.source.sub='1200.00';r.data.tax=r.source.tax='150.00';r.data.lines=r.source.lines=[line('Service',1,1200)]}
if(n===7){r.checks={};r.data.ambig=true;r.source.date='2026-04-12';r.data.date='2026-12-04';r.data.currency='USD'}
if(n===9){for(let k of ['total','sub','tax'])r.source[k]=r.data[k]='0.00';r.source.lines=r.data.lines=[line('Warranty replacement',1,0)]}
if(n===10){r.match=1;r.data.ref=byId(1)?.data.ref||r.data.ref}
if(n===11){r.pages=2;r.data.boxes={total:[395,517,155,26,1]};r.checks={total:49}}
r.initial=clone(r.data);return r}
const fileCache=new Map();
function storeFile(id,file){
return new Promise((resolve,reject)=>{let dbreq=indexedDB.open('folio-synthetic-v1',1);dbreq.onupgradeneeded=()=>dbreq.result.createObjectStore('files');dbreq.onerror=reject;dbreq.onsuccess=()=>{let transaction=dbreq.result.transaction('files',file?'readwrite':'readonly'),store=transaction.objectStore('files'),op=file?store.put(file,id):store.get(id);op.onsuccess=()=>resolve(op.result);op.onerror=reject}})}
async function drawFiles(){
for(let p of $$('.filepaper')){let r=byId(p.dataset.file),c=p.querySelector('canvas');if(!c||c.dataset.ready)continue;c.dataset.ready=1;
try{let blob=fileCache.get(r.blob)||await storeFile(r.blob);if(!blob)throw Error();
if(r.pdf){let pdf=await pdfjsLib.getDocument({data:await blob.arrayBuffer(),isEvalSupported:false}).promise;let pg=await pdf.getPage((r.start||0)+(p.closest('.sheet')?page:1)),vp=pg.getViewport({scale:1.7});c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise}
else {let bmp=await createImageBitmap(blob);c.width=bmp.width;c.height=bmp.height;c.getContext('2d').drawImage(bmp,0,0)}}
catch{p.innerHTML='<p style="padding:20px;color:#243041">Preview unavailable. Replace the document from More actions.</p>'}}}
async function identify(file){
if(file.size>25000000||!file.size)throw Error('Choose a nonempty file up to 25 MB.');
let bytes=new Uint8Array(await file.arrayBuffer()),hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).join('-');
let r=make(11);Object.assign(r,{id:newID(),state:'Review',vendor:'',file:file.name,data:blank(),source:null,by:db.user,when:'Today',digest:hash,blob:key+hash,events:[]});
if(new TextDecoder().decode(bytes.slice(0,5))==='%PDF-'){
try{let pdf=await pdfjsLib.getDocument({data:bytes,isEvalSupported:false}).promise;r.pages=pdf.numPages;r.pdf=true}catch(e){throw Error(e.name==='PasswordException'?'Choose an unlocked PDF.':'Damaged PDF. Replace this file.')}
if(r.pages>100)throw Error('PDF exceeds 100 pages. Split the file first.')
}else if(bytes[0]===137&&bytes[1]===80||bytes[0]===255&&bytes[1]===216){try{await createImageBitmap(file)}catch{throw Error('Damaged image. Choose another copy.')}}else throw Error('Choose a PDF, JPEG or PNG.');
fileCache.set(r.blob,file);await storeFile(r.blob,file);return r}
function chosen(files=[]){
batch.push(...files);let overflow=batch.length>(replacement?1:100)||batch.reduce((a,b)=>a+b.size,0)>500000000;
$('#chosen').innerHTML=batch.map((f,i)=>`<div class="packrow"><div>${esc(f.name)}</div><span class="spacer"></span>${ib('remove:'+i,'X','Remove '+f.name)}</div>`).join('')+(overflow?'<p class="danger">Remove files to stay within the selection limit.</p>':batch.length?end('process','Upload '+batch.length,'Upload'):'')}
let results=[];
async function ingest(samples){
let items=samples||batch.slice();if(!items.length)return problem('Select a document first.');
results=[];modal('Processing documents','<p>Checking each file independently…</p><div id="processing"></div>');let target=replacement;
for(let f of items){
try{
let r=samples?example(f):await identify(f),existing=db.rows.find(x=>x.digest===r.digest);
if(existing){results.push({id:existing.id,msg:existing.state==='Trashed'?'Already in trash · Restore':'Identical file · Open existing',name:r.file});continue}
if(target){let old=byId(target);r.id=old.id;r.rev=old.rev+1;r.events=old.events;r.parent=old.parent;r.history=old.history;r.oldSource=old.source;r.data=clone(db.drafts[dk()]?.data||old.data);r.checks={};delete db.drafts[dk()];db.rows[db.rows.indexOf(old)]=r}
else{r.id=newID();db.rows.unshift(r)}
r.state='Processing';log(r,target?'Replaced source · retained edits':'Uploaded by '+user());results.push({id:r.id,msg:'Processing',name:r.file});schedule(r.id)}
catch(e){results.push({msg:e.message,name:f.name})}
if($('#processing'))$('#processing').textContent=results.length+' of '+items.length+' checked'}
if(target&&row())start(current);render();if(dlg.open)batchReport()}
function schedule(id){let r=byId(id);r.until=Date.now()+1200;persist();setTimeout(()=>finishJob(id),1250)}
function finishJob(id){let r=byId(id);if(!r||r.state!=='Processing'||(r.until||0)>Date.now())return;
r.state=r.fail?'Failed':match(r,r.data)||r.match?'Duplicate':'Review';delete r.until;log(r,r.fail?'Reader timed out after retries':'Processing complete');
if(stage==='list'||current===id||V==='b'&&!$('input:focus')){if(current===id)start(current);render()}
if(dlg.open&&$('#report'))batchReport();else if(dlg.open&&$('#job')&&current===id)jobInfo()}
function batchReport(){modal('Upload results',`<p id="report">${results.length} files checked. Valid files continue independently.</p>${results.map(x=>{let r=byId(x.id);return `<div class="packrow"><div><strong>${esc(x.name)}</strong><p>${esc(x.msg==='Processing'&&r?(r.state==='Review'&&!r.data.vendor?'Manual entry available':status(r)):x.msg)}</p></div><div class="spacer"></div>${r?btn('open:'+x.id,'Open','ArrowRight','outline'):btn('upload','Replace')}</div>`}).join('')}<div class="actions">${pri('nav:Inbox','Go to inbox')}</div>`)}
function jobInfo(){let r=row();if(r.state==='Processing'){modal('Processing file',`<p id="job">${esc(r.file)} is in progress. You can leave this page.</p>${btn('canceljob','Cancel processing')}${pri('back','Return to inbox')}`);if(!r.until)schedule(current)}
else if(r.state==='Failed')modal('Could not read document',`<p id="job">${esc(r.reason)}</p><div class="actions">${btn('replace','Replace')}${btn('manual','Enter manually')}${pri('retry','Retry','RefreshCw')}</div>`);
else {close();notify('Ready for review')}}
function split(){
let r=row();modal('Split document',`<p>Assign all ${r.pages} pages once, in order. Keep supporting pages with their invoice.</p><div class="thumbs">${Array.from({length:r.pages},(_,i)=>btn('see:'+i,String(i+1),'FileText',cls(i+1===page))).join('')}</div>${input('ranges','Page ranges, separated by commas',r.pages===12?'1-3, 4-5, 6-12':'1, 2-'+r.pages)}<p>The original stays intact. Each range becomes a separate review.</p>${end('dosplit','Create reviews','Scissors')}`)}
function bundleSample(i){let c=make(12+i);c.source.ref=c.data.ref='DEC-'+(901+i);c.checks={};return c}
function doSplit(){
let r=row(),ranges=value('ranges').split(',').map(x=>x.trim().split('-').map(Number)),n=1;
for(let pair of ranges){let [a,b=a]=pair;if(pair.length>2||a!==n||b<a||!Number.isInteger(b))return problem('Use consecutive ranges without gaps or overlaps.');n=b+1}
if(n!==r.pages+1||ranges.length<2)return problem('Include every page exactly once in at least two ranges.');
let children=db.rows.filter(x=>x.bundle===r.id);if(children.some(x=>x.version))return problem('This split is locked after approval.');
r.state='Bundle';r.ranges=ranges;log(r,'Split into '+ranges.length+' invoices');children.forEach(x=>x.archived=true);
results=ranges.map(([a,b=a],i)=>{let c=r.source?bundleSample(i):clone(r);Object.assign(c,{id:newID(),bundle:r.id,start:a-1,parentPages:r.pages,pages:b-a+1,file:r.file+' · pp. '+a+'–'+b,state:'Review',events:[],digest:undefined,when:'Today',data:r.source?c.data:blank()});db.rows.unshift(c);log(c,'Created from '+r.file);return {id:c.id,msg:'Ready for review',name:c.file}});nav('Inbox');batchReport()}
function snapshot(r){return clone({id:r.id,version:r.version,file:r.file,data:r.data,actor:r.actor||people[r.by],source:r.source,checks:r.checks,previous:r.previousExport||null})}
let exportList=[],pendingPack=null;
function exportDialog(one=false){
exportList=(one?[row()]:view==='Records'?sorted().filter(r=>!selected.size||selected.has(r.id)):records('Records')).filter(r=>r?.state==='Approved').map(r=>({id:r.id,v:r.version,repeat:!!r.exported}));
let fresh=exportList.filter(x=>!x.repeat),repeat=exportList.length-fresh.length,changes=fresh.filter(x=>x.v>1).length;
modal('Export approved records',`<p>Download invoice and line-item CSVs, complete JSON and a package manifest. This does not post to accounting.</p><div class="info"><span>First exports</span><b>${fresh.length-changes}</b><span>Corrections</span><b>${changes}</b><span>Previously exported</span><b>${repeat}</b></div>
${repeat?`<label class="check"><input type="checkbox" id="repeats">Include ${repeat} previously exported versions</label>`:''}
${exportList.length?`<div id="exportsummary"></div><div class="actions">${btn('close','Cancel')+pri('generate','Generate ZIP','PackageOpen')}</div>`:'<p>No eligible invoices. Choose an approved record.</p>'+btn('nav:Records','View records','Files')}`);exportSummary()}
function exportSummary(){if(!$('#exportsummary'))return;let a=exportList.filter(x=>!x.repeat||$('#repeats')?.checked);$('#exportsummary').innerHTML=a.map(x=>{let r=byId(x.id);return `<div class="packrow"><div>${esc(r.data.vendor)} · v${r.version}</div><div class="spacer"></div><b>${money(r.data)} ${r.data.currency}</b></div>`}).join('')+`<p>${a.length} included · ${exportList.length-a.length} skipped</p>`;$('[data-do="generate"]').disabled=!a.length}
function generate(){
let a=exportList.filter(x=>!x.repeat||$('#repeats')?.checked);
if(!a.length)return;
if(failure==='exporterror'||failure==='stale'){failure='';return modal('Package unavailable','<p>Generation was interrupted or a version changed. No records were marked exported.</p>'+end('export','Refresh and retry'))}
if(a.some(x=>{let r=byId(x.id);return !r||r.version!==x.v||!!r.exported!==x.repeat||r.state!=='Approved'}))return problem('Eligibility changed. Close and refresh your selection.');
let p={id:'EXP-'+String(db.packages.length+1).padStart(3,'0'),when:new Date().toLocaleString(),person:db.user,rows:a.map(x=>snapshot(byId(x.id)))};
db.packages.unshift(p);a.forEach(x=>{let r=byId(x.id);r.exported=true;r.events.unshift(p.id+' generated by '+user())});log(null,p.id+' generated');selected.clear();render();packageDetails(0)}
function packageDetails(i){let p=db.packages[i];modal(p.id+' · Package ready',`<p>Generated by ${people[p.person]} · ${p.when}</p>${p.rows.map(x=>`<div class="packrow"><div>${esc(x.data.vendor)} · v${x.version}${x.previous?' replaces v'+x.previous:''}</div><span class="spacer"></span><b>${money(x.data)} ${x.data.currency}</b></div>`).join('')}<div class="actions">${btn('nav:Exports','Export history')+pri('download:'+i,'Download ZIP','Download')}</div>`)}
async function download(i){
let p=db.packages[i],csv=rows=>rows.map(a=>a.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n'),fields=['vendor','ref','internal','type','date','due','currency','sub','tax','discount','total','po','terms','note','reason'],hdr=['id','version'],records=clone(p.rows),lines=[[...hdr,'line','description','qty','unitPrice','amount']];
let headers=[[...hdr,'source','reviewer','replaces',...fields]];
for(let x of records){let d=x.data;if(d.type==='Credit note'){for(let k of ['total','sub','tax','discount'])if(d[k]!=='')d[k]=(-Number(d[k])).toFixed(digits(d));for(let l of d.lines)for(let k of ['price','amount'])l[k]=(-Number(l[k])).toFixed(digits(d))}
headers.push([x.id,x.version,x.file,x.actor,x.previous,...fields.map(k=>d[k])]);d.lines.forEach((l,j)=>lines.push([x.id,x.version,j+1,l.name,l.qty,l.price,l.amount]));for(let k of fields)if(!d[k]&&d[k]!==0)d[k]=null}
let blobs={'invoices.csv':csv(headers),'line_items.csv':csv(lines),'invoices.json':JSON.stringify(records,null,2)},hashes={};
for(let [k,v] of Object.entries(blobs))hashes[k]=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',fflate.strToU8(v)))).map(v=>v.toString(16).padStart(2,'0')).join('');
blobs['manifest.json']=JSON.stringify({schema:1,id:p.id,created:p.when,count:p.rows.length,lines:lines.length-1,hashes},null,2);
let bytes=fflate.zipSync(Object.fromEntries(Object.entries(blobs).map(([k,v])=>[k,fflate.strToU8(v)])),{mtime:new Date(2026,0,1)});
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:'application/zip'}));a.download=p.id+'.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}


function act(action){
let [a,b]=action.split(':'),i=Number(b),r=row(),d=draft;
switch(a){
case 'design':return modal('Compare prototypes',`<a class="item" href="compare.html">${ic('LayoutDashboard')} All four designs</a>${Object.keys(names).map(v=>`<a class="item" href="index.html?v=${v}">${v.toUpperCase()} · ${names[v]}</a>`).join('')}${item('reset','Reset this prototype','RotateCcw')}`);
case 'menu':return modal('Meridian Studio',Object.keys(navs).map(n=>navlink(n)).join('')+'<hr>'+savedViews()+item('saveview','Save current view','Bookmark')+item('account',user(),'UserRound')+item('design','Compare designs','LayoutDashboard'));
case 'account':return modal('Finance team','<p>Choose a synthetic reviewer to explore private drafts and shared changes.</p>'+people.map((p,j)=>item('user:'+j,p,j===db.user?'CircleCheck':'UserRound')).join('')+item('logout','Sign out','LogOut')+item('design','Compare prototypes','Layers')+item('reset','Reset sample data','RotateCcw'));
case 'user':db.user=i;persist();close();if(r)start(current);render();return notify('Signed in as '+user());
case 'logout':return modal('Sign out?',end('signout','Sign out'));
case 'signout':return login();
case 'keys':return modal('Keyboard shortcuts',`<div class="info"><span>Search</span><kbd>/</kbd><span>Next / previous review</span><kbd>J / K</kbd><span>Save shared</span><kbd>Ctrl + S</kbd><span>Next unresolved field</span><kbd>Alt + I</kbd><span>Review approval</span><kbd>Ctrl + Enter</kbd><span>Close dialog</span><kbd>Esc</kbd><span>Switch designs</span><kbd>Alt + 1–4</kbd></div>${item('design','Compare prototypes','Layers')}${item('reset','Reset sample data','RotateCcw')}`);
case 'reset':return modal('Reset this variation?','<p>Remove changes to these synthetic examples in this variation only.</p>'+end('resetnow','Reset examples'));
case 'resetnow':localStorage.removeItem(key);return location.replace('index.html?v='+V);
case 'continue':failure='';return render();
case 'nav':return nav(b);
case 'activity':return nav('Activity');
case 'back':return back();
case 'close':return close();
case 'filters':return modal('Filter documents',`<div class="grid">${['status','type','currency','by'].map((k,j)=>`<label>${['Status','Type','Currency','Uploaded by'][j]}${choose(k,['',...[Object.keys(style),['Invoice','Credit note'],[...new Set(db.rows.map(r=>r.data.currency))],people][j]],adv[k])}</label>`).join('')}${input('from','Due from',adv.from,'date')+input('to','Due through',adv.to,'date')+input('low','Minimum amount',adv.low,'number')+input('high','Maximum amount',adv.high,'number')}</div><div class="actions">${btn('clear','Reset')+btn('savefilters','Save view','Bookmark','outline')+pri('apply','Apply filters')}</div>`);
case 'apply':case 'savefilters':{
let newfilters=Object.fromEntries(['status','type','currency','by','from','to','low','high'].map(k=>[k,value(k)]).filter(([,v])=>v));
if((newfilters.low||newfilters.high)&&!newfilters.currency)return problem('Select a currency before comparing amounts.');
if(newfilters.from>newfilters.to||newfilters.low&&newfilters.high&&+newfilters.low>+newfilters.high)return problem('Check the order of the range.');
adv=newfilters;listPage=0;selected.clear();close();stage='list';render();if(a==='savefilters')act('saveview');return}
case 'clear':filter='All';q='';adv={};sort='Due date';listPage=0;selected.clear();close();return render();
case 'filter':filter=b;listPage=0;selected.clear();return render();
case 'saveview':return modal('Save personal view',input('viewname','Name this view')+'<p>Save the search, filters and sort order for your account.</p>'+end('saveviewnow','Save view'));
case 'saveviewnow':if(!value('viewname'))return problem('Enter a name.');views().push({name:value('viewname'),q,adv,filter,sort,view});persist();close();render();return notify('Saved to your views');
case 'saved':{let v=views()[i];nav(v.view);q=v.q||'';filter=v.filter||'All';sort=v.sort||'Due date';adv=v.adv||{};return render()}
case 'unsave':views().splice(i,1);persist();close();return render();
case 'sort':return modal('Sort documents',['Due date','Latest upload','Invoice date','Supplier','Status','Amount'].map(x=>item('orderby:'+x,x,sort===x?'Check':'ArrowUpDown')).join(''));
case 'orderby':if(b==='Amount'&&!adv.currency){act('filters');return problem('Select one currency before sorting by amount.')}sort=b;listPage=0;close();return render();
case 'nextpage':case 'prevpage':listPage+=a==='nextpage'?1:-1;render();return;
case 'all':selected=new Set(sorted().map(x=>x.id));return render();
case 'unselect':selected.clear();return render();
case 'menurow':return modal(byId(i).data.vendor||byId(i).file,item('open:'+i,'Open document','FileText')+item('toggle:'+i,selected.has(i)?'Deselect':'Select document','SquareCheckBig')+item('events:'+i,'View history','History')+(byId(i).state==='Failed'?item('open:'+i,'Resolve failure','RefreshCw'):''));
case 'toggle':selected.has(i)?selected.delete(i):selected.add(i);close();return render();
case 'events':openReview(i);close();tab='History';return render();
case 'closepeek':current=0;return render();
case 'pick':if(V==='d'&&innerWidth>960&&current!==i){start(i);return render()}return openReview(i);
case 'open':return openReview(i);
case 'reviewfirst':{let first=sorted().find(x=>['Review','Duplicate'].includes(x.state));return first?openReview(first.id):notify('No reviews match these filters.')}
case 'prev':case 'next':return move(a==='prev'?-1:1);
case 'tab':close();tab=b;mobile='Fields';return render();
case 'mobile':mobile=b;render();return spotlight(active);
case 'evidence':case 'focus':if(b==='dup')return compare();if(b==='warn')return act('ack');return focusField(b);
case 'confirmfield':if(!get(d,b)?.trim())return problem('Fill in '+label(b)+' first.');(d.verified??={})[b]=true;saveDraft();active=issues(r,d)[0]?.k||b;close();render();spotlight(active);return notify('Value verified');
case 'ack':d.ack=true;saveDraft();close();render();return;
case 'resolve':return modal('Confirm date and currency',input('actualDate','Printed 04/12/2026 · select intended date',d.date,'date')+choose('actualCur',['USD','CAD','AUD'],d.currency,'Confirmed currency')+end('resolvenow','Confirm interpretation'));
case 'resolvenow':d.ambig=false;modify('date',value('actualDate'));modify('currency',value('actualCur'));close();return render();
case 'absent':d.internal='INT-'+String(current).padStart(6,'0');d.verified={...d.verified,ref:true};saveDraft();return render();
case 'inspect':return inspect(b);
case 'show':active=b;mobile='Document';close();render();return spotlight(b);
case 'region':return region();
case 'draw':active=value('regionKey');regionMode=true;mobile='Document';angle=0;close();render();return notify('Drag across the source to link '+label(active));
case 'setbox':active=value('regionKey');return setBox([0,1,2,3].map(j=>Number(value('coord'+j))).concat(+value('regionpage')));
case 'undo':d.boxes=undoBox;undoBox=null;saveDraft();close();return render();
case 'plus':case 'minus':case 'fit':zoom=a==='fit'?1:Math.max(.5,Math.min(3,zoom+(a==='plus'?.25:-.25)));if(a==='fit')angle=0;refreshSource();return spotlight(active);
case 'rotate':angle=(angle+90)%360;return refreshSource();
case 'expand':return $('.source').classList.toggle('full');
case 'pages':return modal('Go to page',Array.from({length:r.pages},(_,j)=>btn('page:'+j,''+(j+1+(r.start||0)),'FileText','outline')).join(''));
case 'see':case 'page':case 'pageprev':case 'pagenext':page=a==='pageprev'?page-1:a==='pagenext'?page+1:i+1;mobile='Document';close();return render();
case 'prevlines':case 'nextlines':linePage=Math.max(0,Math.min(Math.ceil(d.lines.length/8)-1,linePage+(a==='prevlines'?-1:1)));return render();
case 'addline':if(d.lines.length>=500)return notify('500 lines maximum.');d.lines.push(line('',1,0));linePage=Math.floor((d.lines.length-1)/8);delete d.reason;delete d.ack;saveDraft();render();$('.editbody').scrollTop=$('.editbody').scrollHeight;return;
case 'up':case 'down':case 'deleteline':{let j=i+(a==='up'?-1:1);if(a==='deleteline')d.lines.splice(i,1);else if(d.lines[j])[d.lines[i],d.lines[j]]=[d.lines[j],d.lines[i]];delete d.reason;delete d.ack;saveDraft();return render()}
case 'save':case 'approve':return decision(a);
case 'approved':return approve();
case 'more':return more();
case 'discard':return modal('Discard your draft?','<p>Your team’s last shared version will remain unchanged.</p>'+end('discardnow','Discard draft'));
case 'discardnow':delete db.drafts[dk()];persist();close();start(current);return render();
case 'hold':case 'reject':case 'explain':case 'distinct':return why(a,{hold:'Put on hold',reject:'Reject invoice',explain:'Explain discrepancy',distinct:'Keep separate'}[a]);
case 'reason':{
let text=value('reason');if(!text)return problem('A reason is required.');
if(b==='distinct'||b==='explain'){if(b==='distinct'){d.distinct=text;r.match=null}else d.reason=text;saveDraft();close();return render()}
r.reason=text;r.follow=value('follow');return transition(({hold:'On hold',reject:'Rejected',reopen:'Review'})[b],({hold:'On hold',reject:'Rejected',reopen:'Reopened'})[b]+' · '+text)}
case 'restore':if(r.archived){r.archived=false;log(r,'Unarchived');render();return}if(['Rejected','Linked'].includes(r.state))return why('reopen','Reopen review');return transition(r.was||'Review','Returned to review');
case 'archive':r.archived=true;log(r,'Archived');close();render();return notify('Moved to archive');
case 'trash':case 'trashselected':return modal('Move to trash?','<p>Unapproved work can be restored from Trash.</p>'+end(a==='trash'?'trashnow':'trashall','Move to trash'));
case 'trashnow':r.was=r.state;return transition('Trashed','Moved to trash');
case 'trashall':for(let id of selected){let x=byId(id);if(inbox(x)&&x.state!=='Processing'){x.was=x.state;x.state='Trashed';log(x,'Moved to trash')}}selected.clear();close();listPage=0;return render();
case 'compare':return compare();
case 'against':r.match=i;return compare();
case 'duplicate':return transition('Linked','Linked to '+byId(r.match).file);
case 'linkrevision':if(db.rows.some(x=>x.parent===r.match&&x.state==='Review'))return problem('Open the existing revision first.');r.parent=r.match;r.match=null;d.distinct=true;saveDraft();return transition('Review','Revision linked');
case 'revise':return revise();
case 'history':{let h=r.history[i];return modal('Version '+h.version,paper(h,true)+'<p>'+esc(h.file)+' · '+money(h.data)+' · '+esc(h.actor)+'</p>')}
case 'online':offline=false;close();saveDraft();render();return notify('Reconnected');
case 'reconcile':Object.keys(labels).concat(['lines','boxes']).forEach(k=>{if(value('use'+k)==='Use team')d[k]=clone(r.data[k])});base=r.rev;delete d.reason;delete d.ack;saveDraft();close();return render();
case 'upload':case 'replace':return upload(a==='replace');
case 'browse':return $('#files').click();
case 'samples':return samples();
case 'examples':return ingest($$('input[name=example]:checked').map(x=>Number(x.value)));
case 'process':return ingest();
case 'remove':batch.splice(i,1);return chosen();
case 'manual':return transition('Review','Manual review started');
case 'retry':r.fail=false;r.state='Processing';schedule(current);render();return jobInfo();
case 'canceljob':return transition('Cancelled','Processing cancelled');
case 'split':return split();
case 'dosplit':return doSplit();
case 'exportone':case 'export':return exportDialog(a==='exportone');
case 'generate':return generate();
case 'download':return download(i);
case 'pack':return packageDetails(i);
case 'resetdenied':return location.replace('index.html?v='+V);
}}
function login(){modal('Sign in to Meridian Studio','<p>Use a demo account to continue.</p>'+people.map((p,j)=>item('user:'+j,p,'UserRound')).join(''));dlg.querySelector('.square').hidden=true;dlg.dataset.auth='1'}
function scenarioStart(s){
if(s==='conflict'){openReview(1);modify('total','1650.00');row().data.vendor='Alpine Supply Group';row().rev++;persist();return conflict()}
if(s==='expired')return login();
if(s==='denied')return modal('Private draft','<p>Only the reviewer who saved this draft can read it.</p>'+pri('resetdenied','Back to inbox'));
if(s==='split'){let c=example(3);db.rows.unshift(c);openReview(c.id);return split()}
if(s==='success'){openReview(2);return approve()}
if(s==='exporterror'){nav('Records');return exportDialog()}
}
document.addEventListener('click',e=>{
let button=e.target.closest('[data-do]');if(button){act(button.dataset.do);return}
let el=e.target.closest('[data-row]');if(el&&!e.target.closest('input'))act('pick:'+el.dataset.row)
});
document.addEventListener('change',e=>{
let el=e.target;if(el.id==='repeats')return exportSummary();
if(el.id==='files')return chosen([...el.files]);
if(el.dataset.check){let size=V==='d'?12:10;for(let id of el.dataset.check==='page'?sorted().slice(listPage*size,listPage*size+size).map(x=>x.id):[+el.dataset.check])el.checked?selected.add(id):selected.delete(id);$('#rows').innerHTML=table()}});
document.addEventListener('input',e=>{let el=e.target;if(el.id==='search'){q=el.value;listPage=0;selected.clear();let arr=sorted();$('#rows').innerHTML=stage==='review'?arr.map(queueItem).join('')||empty('No matches','Try another search.'):table();if($('.inspector')){if(arr.length){start(arr[0].id);$('.inspector').outerHTML=inspector();drawFiles()}else $('.inspector').remove()}}if(el.dataset.k)modify(el.dataset.k,el.value)});
document.addEventListener('focusin',e=>{if(e.target.dataset.k)spotlight(e.target.dataset.k)});
document.addEventListener('keydown',e=>{
if(e.altKey&&'1234'.includes(e.key)){e.preventDefault();location.href='index.html?v='+'abcd'[+e.key-1];return}
if(dlg.open)return;
if(stage==='review'&&editable()&&e.altKey&&e.key.toLowerCase()==='i'){
 e.preventDefault();let x=issues(row(),draft)[0];if(!x)return notify('No unresolved items. Ctrl + Enter opens approval.');
 if(x.kind==='dup')return compare();
 if(x.kind==='ambig')return act('resolve');
 if(x.kind==='delta')return act('explain');
 if(x.kind==='warn'){act('tab:Fields');$('[data-do="ack"]')?.focus();return}
 focusField(x.k);$('[data-k="'+x.k+'"]')?.select?.();return
}
if(stage==='review'&&editable()&&(e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();return act('approve')}
if(e.key==='Escape'&&$('.source.full'))$('.source').classList.remove('full');
if((e.metaKey||e.ctrlKey)&&e.key==='s'&&stage==='review'&&editable()){e.preventDefault();return act('save')}
if(e.target.matches('input,select,textarea'))return;
if(e.key==='/'){e.preventDefault();if(!$('#search'))nav('Inbox');$('#search').focus()}
if(e.key==='j'||e.key==='k')stage==='review'?move(e.key==='j'?1:-1):act('reviewfirst')});
dlg.addEventListener('cancel',e=>{if(dlg.dataset.auth)e.preventDefault()});dlg.addEventListener('close',()=>{delete dlg.dataset.auth});
document.addEventListener('dragover',e=>e.preventDefault());document.addEventListener('drop',e=>{e.preventDefault();if(!$('#chosen'))upload();chosen(Array.from(e.dataTransfer.files))});
let drag=null;
function point(e,el){let rect=el.getBoundingClientRect();return [Math.round((e.clientX-rect.left)*600/rect.width),Math.round((e.clientY-rect.top)*780/rect.height)]}
document.addEventListener('pointerdown',e=>{
if(e.target.closest('.resize')){e.preventDefault();drag={resize:true};return}
let p=e.target.closest('.draw .paper');if(!p)return;e.preventDefault();p.setPointerCapture(e.pointerId);drag={p,xy:point(e,p)};p.insertAdjacentHTML('beforeend','<div class="boxdrag"></div>')});
document.addEventListener('pointermove',e=>{if(!drag)return;if(drag.resize){let x=V==='c'?e.clientX-70:innerWidth-e.clientX;document.body.style.setProperty('--edit',Math.max(340,Math.min(innerWidth*.49,x))+'px');return}
let [x,y]=drag.xy,[u,v]=point(e,drag.p);drag.rect=[Math.min(x,u),Math.min(y,v),Math.abs(x-u),Math.abs(y-v),page];$('.boxdrag').style.cssText=rectStyle(drag.rect)});
document.addEventListener('pointerup',()=>{if(drag?.rect)setBox(drag.rect);$('.boxdrag')?.remove();drag=null});
init();
db.rows.filter(r=>r.state==='Processing'&&r.until).forEach(r=>setTimeout(()=>finishJob(r.id),Math.max(50,r.until-Date.now()+5)));
