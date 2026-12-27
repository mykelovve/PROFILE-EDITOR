// Writes creator-ratings.json from the owner's saved library, so the website suggests the same numbers the owner sees.
// Usage: SKIP=… node tools/sync-ratings.js <folder>   The folder holds the library records as text files, one JSON object per line: {"id":…,"data":…}.
// Only names already in the site's own database go in, with their 24 attributes and AI tendencies. No files, IDs, pictures or other names.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),dir=process.argv[2];if(!dir)throw Error('Give the folder of library records.');
// Names the owner keeps off the site, given at run time so the list is never stored here: SKIP='name|other name'.
if(!process.env.SKIP)throw Error('Set SKIP to the names to leave out.');
const NEVER=RegExp('^('+process.env.SKIP+")(\\s*['(].*)?$",'i');
(async()=>{
  const store={};
  for(const f of fs.readdirSync(dir))for(const line of fs.readFileSync(path.join(dir,f),'utf8').split('\n')){const i=line.indexOf('{');if(i<0)continue;try{const o=JSON.parse(line.slice(i));if(o.id&&o.data&&(!store[o.id]||String(o.updatedAt)>store[o.id].u))store[o.id]={d:o.data,u:String(o.updatedAt)}}catch{}}
  if(Object.keys(store).length<10)throw Error('No library records found there.');
  const b=await chromium.launch(),p=await b.newPage();
  await p.exposeFunction('_q',(last,n)=>Object.entries(store).filter(([k,v])=>v.d.id&&(!last||v.d.id>last)).sort((x,y)=>x[1].d.id<y[1].d.id?-1:1).slice(0,n).map(([id,v])=>({id,d:v.d})));
  await p.exposeFunction('_g',id=>store[id]?.d??null);
  // A stand-in for the page's storage that only reads: nothing is ever written back.
  await p.addInitScript(()=>{const doc=id=>({get:async()=>{const d=await _g(id);return{id,exists:!!d,data:()=>d}},set:async()=>{},delete:async()=>{}});const Q=(last,n)=>({where:(f,o,v)=>Q(v,n),orderBy:()=>Q(last,n),limit:m=>Q(last,m),get:async()=>({docs:(await _q(last,n)).map(x=>({id:x.id,data:()=>x.d}))})});
    window.claude={use:async n=>({db:{doc:x=>doc('S:'+x),collection:()=>({...Q('',1000),doc})},user:{id:async()=>'u',can:async()=>true,canEdit:async()=>true},assets:{list:async()=>({assets:[]}),delete:async()=>{},upload:async()=>({id:'x',url:''})},downloads:{save:async()=>({})}})[n]??null}});
  await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='app.test')return r.abort();const f=path.join(root,u.pathname==='/'?'index.html':decodeURIComponent(u.pathname));
    if(f.endsWith('index.html'))return r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync(f,'utf8').replace(/\}<\/script><\/body><\/html>\s*$/,';window._E=c=>eval(c)}</script></body></html>')});
    return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404,body:''})});
  await p.goto('http://app.test/');
  const E=c=>p.evaluate(x=>window._E(x),c);
  let ready=false;for(let i=0;i<400&&!ready;i++){await p.waitForTimeout(3000);ready=await E("typeof LIBDONE!=='undefined'&&LIBDONE").catch(()=>false)}
  if(!ready)throw Error('The library did not finish loading.');
  const rows=await E("(async()=>{await people;await loadDb();const out=new Map();for(const p of [...list].sort((a,b)=>(b.at||0)-(a.at||0))){if(p.sample||shunned(p.name))continue;for(const name of[p.name,p.was,p.also]){if(!name)continue;const k=nk(name);if(!(dbKeys.has(k)||sdIndex.has(k)))continue;const a=atNow(p);if(!validRatings(a))continue;const r=ratingKey(name)+'|';if(!out.has(r)){const t=p.noai?null:aiNow(p),ai=t&&AI.map((d,i)=>d.id.includes('slot')?null:t[i]??null);out.set(r,{name:name.slice(0,140),era:'',attributes:a.slice(),...(ai&&ai.some(n=>n!==null)?{ai}:{})})}}}return [...out.values()]})()");
  await b.close();
  const keep=rows.filter(r=>!NEVER.test(r.name)).sort((a,b)=>a.name.localeCompare(b.name));
  if(!keep.length)throw Error('No ratings to write.');
  const file=path.join(root,'creator-ratings.json');let old=null;try{old=JSON.parse(fs.readFileSync(file,'utf8')).updates[0]}catch{}
  // Far fewer than last time means the library was not read whole: change nothing.
  if(old&&keep.length<old.rows.length*0.8)throw Error('Only '+keep.length+' of '+old.rows.length+' ratings were found, so the file was left alone.');
  if(old&&JSON.stringify(old.rows)===JSON.stringify(keep))return console.log('unchanged',keep.length);
  const sig=r=>r.attributes.join()+'|'+(r.ai||[]).join(),was=new Map((old?.rows||[]).map(r=>[r.name,sig(r)]));
  fs.writeFileSync(file,JSON.stringify({format:'profile-editor-attributes-v1',updates:[{label:'mykelovve’s ratings',date:new Date().toISOString().slice(0,10),rows:keep}]})+'\n');
  console.log('written',keep.length,'changed or new',keep.filter(r=>was.get(r.name)!==sig(r)).length,'bytes',fs.statSync(file).size);
})();
