import {mkdtempSync,mkdirSync,copyFileSync,readFileSync,readdirSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'

const cwd=mkdtempSync(join(tmpdir(),'tavern-digest-'))
try{
 for(const folder of ['scripts','resources'])mkdirSync(join(cwd,folder))
 for(const file of ['snapshot.js','catalog.js','art.js','digest.js','scripts/publish-digest.mjs'])copyFileSync(file,join(cwd,file))
 const make=(date,title,published=new Date(Date.parse(date)-86400000).toISOString().slice(0,10))=>JSON.stringify({date,items:[{title,published,source:'Test',platform:'Test',note:'Fixture',url:'https://example.org/'}]})
 const publish=input=>spawnSync(process.execPath,['scripts/publish-digest.mjs'],{cwd,input}).status
 const read=name=>JSON.parse(readFileSync(join(cwd,'resources',name+'.json'),'utf8')).items[0].title
 writeFileSync(join(cwd,'resources/digest.json'),make('2026-12-16','First','2026-12-16'))
 assert.equal(publish(make('2026-12-17','Second')),0)
 assert.equal(read('digests/2026-12-16'),'First')
 assert.equal(publish(make('2026-12-17','Corrected')),0)
 assert.equal(publish(make('2026-12-14','Earlier')),0)
 assert.notEqual(publish('{}'),0)
 for(const published of ['2026-12-13','2026-12-21','2026-12-22']){
  assert.notEqual(publish(make('2026-12-21','Out of range',published)),0)
 }
 assert.equal(read('digest'),'Corrected')
 assert.equal(read('digests/2026-12-17'),'Corrected')
 assert.equal(read('digests/2026-12-14'),'Earlier')
 assert.equal(readdirSync(join(cwd,'resources/digests')).length,3)
 assert.equal(publish(make('2027-01-04','Monday','2026-12-28')),0)
 assert.equal(publish(make('2027-01-04','Sunday','2027-01-03')),0)
 const latest=JSON.parse(readFileSync(join(cwd,'resources/digest.json'),'utf8'))
 assert.equal(latest.cadence,'weekly')
 assert.equal(read('digests/2027-01-04'),'Sunday')
 const g=runInNewContext(readFileSync('catalog.js','utf8')+';catalog.guides[0]')
 const build={...g.composition,...g.body,title:'Test build',patch:'Test',recommendation:'Test tip',evidence:'01:00',cards:g.cards}
 const edition=JSON.parse(make('2027-01-11','Build'))
 edition.items[0].builds=[build]
 assert.notEqual(publish(JSON.stringify(edition)),0) // Same core as bundled guide
 assert.equal(read('digest'),'Sunday')
 build.cards=g.cards.slice(0,2)
 build.roles=build.roles.slice(0,2)
 assert.equal(publish(JSON.stringify(edition)),0)
 const builds=()=>JSON.parse(readFileSync(join(cwd,'resources/creator-builds.json'),'utf8'))
 assert.equal(builds()[0].builds[0].title,'Test build')
 assert.equal(publish(make('2027-01-18','New week')),0)
 assert.equal(builds().length,1)
 build.evidence=''
 assert.notEqual(publish(JSON.stringify(edition)),0)
 assert.equal(builds()[0].builds[0].evidence,'01:00')
 assert.equal(publish(make('2027-01-11','Correction')),0)
 assert.equal(builds().length,0)
}finally{
 rmSync(cwd,{recursive:true,force:true})
}
