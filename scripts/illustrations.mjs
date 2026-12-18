import {readFileSync,mkdirSync,writeFileSync,existsSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
const read=file=>readFileSync(file,'utf8')
const files=['snapshot.js','art.js','viewer.js']
const {snapshot,cardPattern,cardInfo}=runInNewContext(files.map(read).join('\n')+'\nconst data=snapshot;({snapshot,cardPattern,cardInfo})')
const ids=new Set([...snapshot.cards,...snapshot.heroes].map(c=>cardInfo(c.name)[0]))
const pattern=cardPattern()
for(const file of ['wiki.js','features.js','catalog.js','changes.js','snapshot.js']){
 for(const [match] of read(file).matchAll(pattern)){
  const id=cardInfo(match.replaceAll('’',"'"))[0]
  if(id)ids.add(id)
 }
}
function validFrame(bytes){
 return bytes.length>32 && bytes.readUInt32BE(0)===0x89504e47 &&
  bytes.readUInt32BE(16)>0 && bytes.readUInt32BE(20)>0 &&
  bytes.toString('ascii',bytes.length-8,bytes.length-4)==='IEND'
}
function cached(path){
 return existsSync(path)&&validFrame(readFileSync(path))
}
if(process.argv[2]==='--check'){
 const missing=[...ids].filter(id=>!cached('frames/'+id+'.png'))
 if(missing.length)throw Error('Missing illustrations: '+missing.join(', '))
 console.log(ids.size,'local illustrations verified')
 process.exit(0)
}
mkdirSync('frames',{recursive:true})
const pending=[...ids]
console.log(ids.size,'illustrations')
async function worker(){
 while(pending.length){
  const id=pending.shift()
  if(!/^[a-zA-Z0-9_]+$/.test(id))throw Error(id)
  const path='frames/'+id+'.png'
  if(cached(path))continue
  try{
   const {stdout}=await promisify(execFile)('curl',['-fsS','--max-time','25','--retry','1','https://static.firestoneapp.com/cards/bgs/enUS/512/'+id+'.png'],{encoding:'buffer'})
   if(!validFrame(stdout))throw Error('invalid')
   writeFileSync(path,stdout)
  }catch{console.log('Missing',id)}
 }
}
await Promise.all(Array.from({length:10},worker))
