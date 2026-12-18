import {readFileSync,writeFileSync} from 'node:fs'
const raw=JSON.parse(readFileSync(process.argv[2]))
const index=new Map()
for(const c of raw){
 if(c.set!=='BATTLEGROUNDS')continue
 if(!c.name||!['MINION','BATTLEGROUND_SPELL','SPELL','HERO','HERO_POWER','WEAPON','LOCATION'].includes(c.type)||c.battlegroundsSkinParentId||c.battlegroundsNormalDbfId)continue
 const score=(c.isBattlegroundsPoolMinion||c.isBattlegroundsPoolSpell||c.battlegroundsHero?50:10)+(c.battlegroundsPremiumDbfId?5:0)-c.id.length/100
 if(index.get(c.name)?.score>=score)continue
 const info=[c.type.replace('_',' '),c.techLevel?'Tier '+c.techLevel:null,c.races?.join('/'),c.attack!=null&&c.health!=null?c.attack+'/'+c.health:null,c.armor!=null?c.armor+' Armor':null,c.cost!=null&&(c.type.endsWith('SPELL')||c.battlegroundsTimewarpCard||c.type==='HERO_POWER')?c.cost+' Gold':null].filter(Boolean).join(' · ')
 index.set(c.name,{score,row:[c.id,info,(c.text||'').replace(/<[^>]+>|\[x\]|\$/g,'').replace(/\s+/g,' ')]})
}
writeFileSync('art.js','const art = '+JSON.stringify(Object.fromEntries([...index].map(([name,v])=>[name,v.row])))+'\n')
