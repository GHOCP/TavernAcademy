import {existsSync,readdirSync,mkdirSync,readFileSync,writeFileSync,renameSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import parseDigest from '../digest.js'

const report=parseDigest(readFileSync(0,'utf8'),{publishing:true})
const latest=new URL('../resources/digest.json',import.meta.url)
const archive=new URL('digests/',latest)
const previous=existsSync(latest)?parseDigest(readFileSync(latest,'utf8')):null

function save(file,edition){
 const tmp=new URL(file.href+'.'+process.pid+'.tmp')
 writeFileSync(tmp,JSON.stringify(edition,null,2)+'\n')
 renameSync(tmp,file)
}
mkdirSync(archive,{recursive:true})
const dated=date=>new URL(date+'.json',archive)
// Recompute from dated editions so correcting an issue replaces its guides.
const editions=new Map()
if(previous)editions.set(previous.date,previous)
for(const name of readdirSync(archive).sort()){
 if(!/^\d{4}-\d{2}-\d{2}\.json$/.test(name)||name===report.date+'.json')continue
 const old=parseDigest(readFileSync(new URL(name,archive),'utf8'))
 editions.set(old.date,old)
}
editions.set(report.date,report)
const items=[...editions.values()].sort((a,b)=>a.date.localeCompare(b.date))
 .flatMap(e=>e.items.filter(item=>'builds' in item))
const library=new URL('creator-builds.json',latest)
if(items.length){
 const load=name=>runInNewContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8')+';'+name)
 parseDigest.creatorGuides(items,load('catalog').guides,load('snapshot'),load('art'))
}
if(previous&&!existsSync(dated(previous.date)))save(dated(previous.date),previous)
save(dated(report.date),report)
if(items.length||existsSync(library))save(library,items)
if(!previous||report.date>=previous.date)save(latest,report)
console.log('Published',report.date,report.items.length,'items')
