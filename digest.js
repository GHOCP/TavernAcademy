// Date-only strings are Shanghai calendar dates. The issue date is exclusive.
function digestWindow(issue){
 const day=86400000, end=Date.parse(issue)
 const before=days=>new Date(end-days*day).toISOString().slice(0,10)
 return {start:before(7),end:before(1)}
}
function parseDigest(raw,{publishing=false}={}){
 const report=JSON.parse(raw)
 const text=value=>typeof value==='string' && value.trim().length>0
 const date=value=>text(value) && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10)===value
 if(!date(report?.date)||!Array.isArray(report.items)||!report.items.length||
    (report.coverage!=null && typeof report.coverage!=='string'))throw Error('Invalid digest')
 // Existing daily editions have no cadence field and remain readable in History.
 if(publishing)report.cadence='weekly'
 const week=report.cadence==='weekly'?digestWindow(report.date):null
 for(const item of report.items){
  if(!date(item?.published)||item.published>report.date||
     ![item.source,item.platform,item.title,item.note,item.url].every(text)||
     new URL(item.url).protocol!=='https:')throw Error('Invalid digest item')
  if(week&&(item.published<week.start||item.published>week.end))
   throw Error('Publication date must be within '+week.start+' through '+week.end+' (Shanghai)')
 }
 return report
}
if(typeof module!=='undefined')module.exports=parseDigest

// The publisher and the app use the same checks before adding a creator guide.
function creatorGuides(items,base,pool,art){
 const text=v=>typeof v==='string'&&v.trim()
 const strings=a=>Array.isArray(a)&&a.length&&a.every(text)
 const titles=new Set(base.map(g=>g.title.trim().toLowerCase()))
 const key=cards=>JSON.stringify([...new Set(cards)].sort())
 const cores=new Set(base.filter(g=>g.composition).map(g=>key(g.cards)))
 const minions=pool.cards.filter(c=>c.gold==null)
 const tribes=new Set(['Menagerie',...minions.flatMap(c=>c.r)])
 const result=[]
 for(const {source,platform,published,url,builds} of items){
  if(![source,platform,published,url].every(text)||new URL(url).protocol!=='https:'||!Array.isArray(builds)||!builds.length)
   throw Error('Missing creator source or builds')
  for(const b of builds){
   const {title,cards,tribe,roles,board,timewarps,difficulty,overview,recommendation,evidence,patch}=b
   const body=Object.fromEntries(['Enter','Transition','Example','Position','Exit'].map(k=>[k,b[k]]))
   if(![title,overview,recommendation,evidence,patch,...Object.values(body)].every(text)||
      !['Easy','Medium','Hard'].includes(difficulty)||!tribes.has(tribe)||['All','Neutral'].includes(tribe)||
      ![cards,roles,board,timewarps].every(strings)||roles.length!==cards.length||
      !cards.every(n=>pool.cards.some(c=>c.name===n))||
      timewarps.length!==2||!timewarps.every(n=>n.startsWith('Timewarped ')&&art[n])||
      board.length!==7||!board.every(n=>minions.some(c=>c.name===n)||(timewarps.includes(n)&&art[n][1].startsWith('MINION'))))
    throw Error('Invalid composition: '+title)
   const name=title.trim().toLowerCase()
   if(titles.has(name)||cores.has(key(cards)))throw Error('Duplicate composition: '+title)
   titles.add(name)
   cores.add(key(cards))
   result.push({type:'Compositions',title,cards,refs:[],body,
    composition:{tribe,roles,board,timewarps,difficulty,overview},
    creator:{source,platform,published,url,patch,recommendation,evidence}})
  }
 }
 return result
}
if(typeof module!=='undefined')module.exports.creatorGuides=creatorGuides
