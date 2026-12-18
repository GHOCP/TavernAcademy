const order=[5,0,1,3,4,6,2]
const pages=['Explorer','Wiki','Notebook','Intelligence','News','Home','Resources']
const {sources,patch}=catalog
const guides=catalog.guides.filter(g=>g.type!=='Mechanics')
$('nav').innerHTML=order.map(i=>`<button onclick="show(${i})">${pages[i]}</button>`).join('')

const saved=new Set(JSON.parse(localStorage.getItem('saved')||'[]'))

function preview(g){
 const i=catalog.guides.indexOf(g)
 return `<button class="guide" onclick="lesson(${i})">
 <em class="eyebrow">${g.type} · ${esc(g.creator?.patch||patch)}</em>
 <b>${esc(g.title)}</b><span>${esc(Object.values(g.body)[0])}</span>
 <small>${saved.has(g.title)?'★ Saved':'Read guide'} →</small></button>`
}
function grid(items){
 return '<div class="grid">'+items.map(preview).join('')+'</div>'
}
// Keep the weekly check's flat registry, but show a creator once across platforms.
function sourceGroups(){
 const groups=[], creators=new Map()
 sources.forEach(([name,info,url,kind],index)=>{
  let group=kind==='Creator'?creators.get(name):null
  if(!group){
   group={name,kind,index,accounts:[]}
   groups.push(group)
   if(kind==='Creator')creators.set(name,group)
  }
  const [platform,...note]=kind==='Creator'?info.split(' · '):[info]
  group.accounts.push({platform,note:note.join(' · '),url})
 })
 return groups
}
function source({name,kind,accounts}){
 const link=(label,url)=>url?'<a href="'+esc(url).replaceAll('"','&quot;')+'">'+esc(label)+' ↗</a>':esc(label)
 if(kind==='Platform')return `<p>${link(name,accounts[0].url)} · ${esc(accounts[0].platform)}</p>`
 return `<div class="creator"><b>${esc(name)}</b><div class="row">${accounts.map(({platform,note,url})=>
  `<span class="account">${link(platform,url)}${note?' <small>· '+esc(note)+'</small>':''}</span>`
 ).join('')}</div></div>`
}
const byType=t=>guides.filter(g=>g.type===t)
const openGuide=g=>'lesson('+catalog.guides.indexOf(g)+')'
let selected=0
function patchEntry(item,pattern){
 const [subject,...details]=item.split(' · ')
 const names=subject.split(' excluded for powers')[0].match(pattern)||[]
 const frames=names.map(name=>illustration(cardInfo(name)[0],true)).join('')
 return `<article class="change">
 ${frames?`<div class="changeArt">${frames}</div>`:''}
 <p><strong>${esc(subject)}</strong>${details.map(text=>`<span>${esc(text)}</span>`).join('')}</p></article>`
}
function patchNews(){
 const groups=Object.entries(changes),pattern=cardPattern()
 return `<div class="patchLayout">
 <aside class="patchIndex"><b>Patch ${patch}</b><small>10 Dec 2026 · Season 15</small>
 ${groups.map(([title,items],i)=>`<button onclick="document.getElementById('patch-${i}').scrollIntoView()">${esc(title)}<span>${items.length}</span></button>`).join('')}
 <a href="https://hearthstone.blizzard.com/en-us/news/24323167">Blizzard patch notes ↗</a></aside>
 <div>${groups.map(([title,items],i)=>`<section class="patchGroup" id="patch-${i}">
 <h2>${esc(title)}</h2><div class="changeGrid">${items.map(item=>patchEntry(item,pattern)).join('')}</div></section>`).join('')}</div></div>`
}
function patchSummary(){
 const returning=changes['Returning to the Tavern']
 return `<section class="news"><h2>News <small>版本资讯</small></h2>
 <div><em>PATCH ${patch}</em><small>10 Dec 2026 · Season 15</small>
 <h3>Returning to the Tavern</h3>
 <div class="changeArt">${returning.map(name=>illustration(cardInfo(name)[0],true)).join('')}</div>
 <p>${returning.map(esc).join(' · ')}</p>
 <button onclick="show(4)">Read all patch notes →</button></div></section>`
}
const digestBridge=window.webkit?.messageHandlers?.digest
let digestReport=null,lastDigestRaw=null,digestError=false
let digestDates=[],digestHistoryOpen=false,archivedDigest=null,pendingEdition='',archiveError=''
function drawDigest(){
 if(page===5)$('#digest').innerHTML=digestPanel()
}
function toggleDigestHistory(){
 digestHistoryOpen=!digestHistoryOpen
 drawDigest()
}
function chooseDigest(date){
 archiveError=''
 if(!date||date===digestReport?.date){
  pendingEdition=''
  archivedDigest=null
  digestHistoryOpen=false
 }else{
  pendingEdition=date
  digestBridge?.postMessage(date)
 }
 drawDigest()
}
const baseGuides=catalog.guides.slice()
let lastBuilds='',buildError=false
function loadCreatorBuilds(raw){
 if(raw===lastBuilds)return
 try{
  const additions=creatorGuides(JSON.parse(raw),baseGuides,snapshot,art)
  const title=guides[selected].title
  catalog.guides.splice(baseGuides.length,Infinity,...additions)
  guides.splice(0,Infinity,...catalog.guides.filter(g=>g.type!=='Mechanics'))
  selected=Math.max(0,guides.findIndex(g=>g.title===title))
  buildError=false
  lastBuilds=raw
 }catch{
  buildError=true
  lastBuilds=''
  drawDigest()
  return
 }
 if(page===5)main.innerHTML=dashboard()
 if(page===3&&studyTab==='guides')lab(3)
}
function digestBuildLinks(item){
 if(!Array.isArray(item.builds))return ''
 return item.builds.map(b=>{
  const guide=guides.find(g=>g.creator?.url===item.url&&g.title===b?.title)
  return guide?buildLink(guide):''
 }).join('')
}
function digestPanel(){
 const report=archivedDigest||digestReport
 const dates=[...new Set([...(digestReport?[digestReport.date]:[]),...digestDates])].sort().reverse()
 const history=digestHistoryOpen?`<div class="digestHistory">
 <small>${dates.length} saved edition${dates.length===1?'':'s'} · Shanghai dates</small>
 <div class="row">${dates.map(date=>`<button aria-pressed="${date===report?.date}" onclick="chooseDigest('${date}')">${date}${date===digestReport?.date?' · Latest':''}</button>`).join('')}</div></div>`:''
 const week=report?.cadence==='weekly'?digestWindow(report.date):null
 const period=week?`Creator publications · ${week.start} – ${week.end} · Shanghai dates`:'Previous daily edition'
 const heading=`<div class="row homeTitle"><h1>Weekly Digest <small>每周简报</small></h1>
 <small class="push">${report?report.date+' · ':''}${archivedDigest?'Archive':'Mondays at 09:00 Shanghai'}</small>
 ${archivedDigest?'<button onclick="chooseDigest()">Latest</button>':''}
 <button aria-expanded="${digestHistoryOpen}" onclick="toggleDigestHistory()">History ${digestHistoryOpen?'▴':'▾'}</button></div>${history}`
 const warning=(buildError?'<p>Could not load creator compositions.</p>':'')+(digestError?'<p>Could not read the latest digest.</p>':'')+
  (archiveError?`<p>Could not read the edition for ${esc(archiveError)}.</p>`:'')
 if(!report)return heading+(warning||'<p>Each Monday we review creator publications from the previous Monday through Sunday.</p>')
 const stories=report.items.map(item=>`<article>
 <div class="row"><small>${esc(item.source)} · ${esc(item.platform)} · ${item.published}</small>${saveControl('Publication',item.title,item.url,item.source+' · '+item.platform+' · '+item.published+' — '+item.note)}</div>
 <h3><a href="${esc(new URL(item.url).href)}">${esc(item.title)} ↗</a></h3>
 <p>${esc(item.note)}</p>${digestBuildLinks(item)}</article>`)
 const rest=stories.length>2?`<details><summary>Show ${stories.length-2} more</summary>${stories.slice(2).join('')}</details>`:''
 return heading+'<p class="digestPeriod">'+period+'</p>'+stories.slice(0,2).join('')+rest+
  (report.coverage?`<p>${esc(report.coverage)}</p>`:'')+warning
}
function receiveDigest(raw,dates=[],requested='read'){
 if(requested!=='read'){
  if(requested!==pendingEdition)return
  pendingEdition=''
  try{
   const edition=parseDigest(raw)
   if(edition.date!==requested)throw Error('Wrong edition')
   archivedDigest=edition
   digestHistoryOpen=false
  }catch{archiveError=requested}
  drawDigest()
  return
 }
 const validDates=dates.filter(date=>/^\d{4}-\d{2}-\d{2}$/.test(date))
 if(raw===lastDigestRaw&&validDates.join()===digestDates.join())return
 digestDates=validDates
 lastDigestRaw=raw
 digestError=false
 try{
  if(raw)digestReport=parseDigest(raw)
  else digestError=!!digestReport
 }catch{digestError=true}
 drawDigest()
}
if(digestBridge)window.setInterval(()=>{if(page===5||page===3)digestBridge.postMessage('read')},30000)

function dashboard(){
 return `<div class="desk"><div class="homeFeed">
 <section id="digest" aria-live="polite">${digestPanel()}</section>
 <section><div class="row homeTitle"><h1>Compositions <small>阵容</small></h1></div>
 ${byType('Compositions').map(g=>`<button class="quick" onclick="${openGuide(g)}"><b>${esc(g.title)}</b><span>${g.cards.map(esc).join(' · ')}</span></button>`).join('')}</section>
 </div>${patchSummary()}</div>`
}
let guideQuery=''
function guideList(type,query){
 const needle=query.trim().toLowerCase().replaceAll('’',"'")
 const hits=byType(type).filter(g=>[g.title,g.creator?.source,...g.cards,...Object.values(g.body),...Object.values(g.composition||{})].join(' ').toLowerCase().replaceAll('’',"'").includes(needle))
 if(!hits.length)return '<p>No matches in '+type+'. Try a shorter name.</p>'
 const button=g=>`<button class="quick ${g===guides[selected]?'on':''}" onclick="lesson(${catalog.guides.indexOf(g)},true)">${esc(g.title)}${g.creator?'<small>'+esc(g.creator.source)+'</small>':''}</button>`
 if(type!=='Compositions')return hits.map(button).join('')
 const tribes=[...new Set(hits.map(g=>g.composition.tribe))].sort()
 return tribes.map(tribe=>{
  const builds=hits.filter(g=>g.composition.tribe===tribe)
  return `<h2>${esc(tribe)} <small>${builds.length}</small></h2>`+builds.map(button).join('')
 }).join('')
}
function filterGuides(value){
 guideQuery=value
 $('#guideList').innerHTML=guideList(guides[selected].type,value)
 $('#guideList').scrollTop=0
}
function guideDirectory(g){
 return `<section class="directory"><div class="guideTools">
 <input type="search" id="guideQuery" aria-label="Filter ${g.type}" placeholder="${g.composition?'Filter by type, creator, build or card':'Filter techniques by name or card'}"  oninput="filterGuides(this.value)">
 </div><div id="guideList">${guideList(g.type,guideQuery)}</div></section>`
}
function compositionIntro(g){
 const {tribe,difficulty,overview,roles,board,timewarps}=g.composition
 function piece(name,caption=''){
  const card=data.cards.find(c=>c.name===name)
  const id=card?.id||art[name]?.[0]
  const label=esc(name).replaceAll('"','&quot;')
  const content=illustration(id,true)+'<b>'+esc(name)+'</b>'+(caption?'<small>'+esc(caption)+'</small>':'')
  const attr=`class="buildCard mention" data-name="${label}"`
  return card?`<button ${attr} onclick="explore(this.dataset.name,0)">${content}</button>`:
   `<div ${attr}>${content}</div>`
 }
 const steps=[['Enter','When to start'],['Transition','Build up'],['Position','Positioning'],['Exit','When to pivot']]
 return `<div class="buildSheet">
  <div class="buildMeta"><b>${esc(tribe)}</b><span>Difficulty · ${esc(difficulty)}</span><span>Editorial guide · Patch ${esc(g.creator?.patch||patch)}</span></div>
  <div class="buildTop">
   <section><h2>Game plan <small>玩法简介</small></h2><p>${esc(overview)}</p></section>
   <section><h2>Core cards <small>核心组件</small></h2><div class="buildRow">${g.cards.map((n,i)=>piece(n,roles[i])).join('')}</div></section>
  </div>
  <section><h2>Example board <small>成型阵容 · Left to right</small></h2>
   <div class="buildRow boardRow">${board.map(n=>piece(n)).join('')}</div>
   <p>${esc(g.body.Example)}</p>
  </section>
  <section><h2>Timewarp picks <small>机制推荐 · If offered</small></h2>
   <div class="warpRow">${timewarps.map(n=>`<div>${piece(n)}<p>${esc(art[n][2])}</p></div>`).join('')}</div>
  </section>
  <section><h2>Playing the build <small>运营思路</small></h2>
   ${steps.map(([field,label])=>`<div class="step"><em>${label}</em><span>${esc(g.body[field])}</span></div>`).join('')}
  </section>
 </div>`
}
function intelligence(){
 const g=guides[selected]
 const related=g.composition?[]:guides.filter(other=>other!==g&&other.cards.some(name=>g.cards.includes(name)))
  .sort((a,b)=>Number(a.type===g.type)-Number(b.type===g.type)).slice(0,3)
 const links=g.refs.map(key=>{
  const [label,url]=catalog.references[key]
  return `<a href="${url}">${esc(label)} ↗</a>`
 })
 const background=`<div class="guideRefs"><small>Background</small>${links.join('')}<a href="https://hearthstonejson.com/">Card data ↗</a></div>`
 const header=`<div class="split">${guideDirectory(g)}<div class="reading">
 <div class="row heading"><h1>${esc(g.title)}</h1><button class="push" id="save" onclick="bookmark(${catalog.guides.indexOf(g)})">${saved.has(g.title)?'★ Saved':'☆ Save'}</button></div>`
 const c=g.creator
 const credit=c?`<section class="studyText"><small>Creator recommendation · ${esc(c.published)}</small>
 <h2><a href="${attr(c.url)}">${esc(c.source)} · ${esc(c.platform)} ↗</a></h2>
 <p>${esc(c.recommendation)}</p><small>Source · ${esc(c.evidence)}</small></section>`:''
 if(g.composition)return header+credit+compositionIntro(g)+background+'</div></div>'
 const practice=g.practice?`<section class="practice"><h2>Practice · 实战练习</h2>
 <p>${esc(g.practice.question)}</p><details><summary>Check your answer</summary><p>${esc(g.practice.answer)}</p></details></section>`:''
 return `${header}
 <small>Intelligence / ${g.type} · Editorial guide · Patch ${patch} · Card snapshot ${catalog.date}</small>
 <section>${Object.entries(g.body).map(([label,body])=>`<div class="step"><em>${label}</em><span>${esc(body)}</span></div>`).join('')}</section>
 ${practice}
 ${background}
 ${panel('Example cards · Loaded pool',g.cards.map((name,j)=>{
 const card=data.cards.find(c=>c.name===name)
 return card?`<button class="core" onclick="explore(guides[${selected}].cards[${j}],0)">${tile(card)}</button>`:'<p>'+esc(name)+' · Outside loaded pool</p>'
 }).join(''))}
 <p>Examples assume standard cards and rules. Check the active tribes and any updated card text before committing.</p>
 ${related.length?'<h2>Related lessons</h2>'+grid(related):''}</div></div>`
}
function lab(i){
 if(i===5){
  archivedDigest=null
  digestHistoryOpen=false
  pendingEdition=archiveError=''
  main.innerHTML=dashboard()
  digestBridge?.postMessage('read')
 }
 if(i===3){
  digestBridge?.postMessage('read')
  const heroes=studyTab==='heroes'
  main.innerHTML=tabs(heroes?'Hero Guides':guides[selected].type)+(heroes?heroPage():intelligence())
  if(!heroes)$('#guideQuery').value=guideQuery
  const dir=$('#guideList'), active=$('#guideList .on')
  if(active&&active.offsetTop+active.offsetHeight>dir.clientHeight)dir.scrollTop=active.offsetTop-dir.clientHeight/2
 }
 if(i===6)drawDirectory()
}
function bookmark(i){
 const key=catalog.guides[i].title
 if(saved.has(key))saved.delete(key)
 else saved.add(key)
 localStorage.setItem('saved',JSON.stringify([...saved]))
 $('#save').textContent=saved.has(key)?'★ Saved':'☆ Save'
}
function lesson(i,keepFilter=false){
 if(!keepFilter)guideQuery=''
 const guide=catalog.guides[i]
 if(guide.type==='Mechanics'){
  show(1)
  picked.add('Mechanics')
  drawTerms(terms.findIndex(t=>t[7]===guide))
  return
 }
 studyTab='guides'
 selected=guides.indexOf(guide)
 show(3)
}
function explore(name,k){
 q=name
 kind=k
 tier=0
 race=''
 show(0)
}
function searchAll(){
 const needle=$('#global').value.trim().toLowerCase()
 const results=$('#results')
 results.hidden=!needle
 main.hidden=!!needle
 window.scrollTo(0,0)
 if(!needle)return
 const matches=x=>JSON.stringify(x).toLowerCase().includes(needle)
 function group(label,items,render){
  const hits=items.filter(matches)
  return hits.length?'<h2>'+label+' · '+hits.length+'</h2>'+hits.map(item=>render(item,items.indexOf(item))).join(''):''
 }
 const line=(title,action)=>`<button class="line" onclick="${action}"><small>→</small>${esc(title)}</button>`
 results.innerHTML=group('Intelligence',guides,preview)+
 group('Wiki',terms,(t,i)=>line(t[0]+' · '+t[1],`show(1);drawTerms(${i})`))+
 group('Notebook',notebookRows(),r=>line(r.title||'Untitled note',`openNote(decodeURIComponent('${encodeURIComponent(r.key).replaceAll("'","%27")}'))`))+
 group('Resources',sourceGroups(),source)+
 group('Cards',data.cards,(c,i)=>line(c.name,`explore(data.cards[${i}].name,0)`))+
 group('Hero Guides',data.heroes,(h,i)=>line(h.name,`openHeroes(data.heroes[${i}].name)`))||
 '<p>No results. Try a shorter name or a bilingual term.</p>'
}
$('#global').oninput=searchAll

let pendingDirectory=null
function loadDirectory(rows){
 sources.splice(0,sources.length,...rows)
 if(page===6)drawDirectory()
}
function drawDirectory(){
 const groups=sourceGroups()
 main.innerHTML='<h1>Resources</h1><p>Weekly digest sources · Each creator platform is checked separately. Other platforms provide background.</p><div id="editor"><button onclick="editSource()">+ Add source</button></div><p id="directoryStatus" role="status"></p>'+
 ['Creator','Platform'].map(kind=>{
  const rows=groups.filter(g=>g.kind===kind).map(g=>`<div class="sourceRow">${source(g)}
   <div class="row">${kind==='Creator'?`<button onclick="editSource(${g.index},false,true)">+ Platform</button>`:''}
   <button onclick="editSource(${g.index})">Edit</button><button onclick="editSource(${g.index},true)">Delete</button></div></div>`).join('')
  return panel(kind+'s',rows||'<p>No sources</p>')
 }).join('')
}
function updatedSources(index,rows){
 const current=sources[index]
 if(!current)return [...sources,...rows]
 const rest=sources.filter((s,i)=>i!==index&&!(current[3]==='Creator'&&s[3]==='Creator'&&s[0]===current[0]))
 rest.splice(index,0,...rows)
 return rest
}
function accountFields({platform='',note='',url=''}={}){
 const attr=v=>esc(v).replaceAll('"','&quot;')
 return `<div class="accountFields row">
  <input required name="platform" aria-label="Platform or description" placeholder="Platform" value="${attr(platform)}">
  <input name="note" aria-label="Account or verification note" placeholder="Handle or verification note (optional)" value="${attr(note)}">
  <input type="url" name="link" aria-label="HTTPS link" placeholder="HTTPS link (optional)" value="${attr(url)}">
  <button type="button" class="removeAccount">Remove</button></div>`
}
function editSource(index=-1,remove=false,add=false){
 if(pendingDirectory)return
 const group=sourceGroups().find(g=>g.index===index)
 const {name='',kind='Creator',accounts=[{}]}=group||{}
 const status=$('#directoryStatus')
 status.textContent=''
 const prompt=kind==='Creator'?`Delete ${esc(name)} and all linked platforms from weekly checks?`:`Delete ${esc(name)} from weekly checks?`
 $('#editor').innerHTML=`<form id="sourceForm">${remove?prompt:`
  <div class="row"><select name="kind" aria-label="Type"><option>Creator</option><option>Platform</option></select>
  <input required name="sourceName" aria-label="Name" placeholder="Name"></div>
  <div id="accounts">${accounts.map(accountFields).join('')}</div>
  <button type="button" id="addAccount">+ Add platform</button>`}
  <div class="row"><button type="submit">${remove?'Confirm delete':'Save'}</button>
  <button type="button" onclick="drawDirectory()">Cancel</button></div></form>`
 const form=$('#sourceForm')
 if(!remove){
  const type=form.elements.kind, list=$('#accounts')
  form.elements.sourceName.value=name
  type.value=kind
  function refreshFields(){
   const creator=type.value==='Creator'
   type.disabled=list.children.length>1
   $('#addAccount').hidden=!creator
   for(const row of list.children){
    row.querySelector('[name=platform]').placeholder=creator?'Platform':'Description'
    row.querySelector('[name=note]').hidden=!creator
    row.querySelector('button').hidden=list.children.length===1
   }
  }
  type.onchange=refreshFields
  list.onclick=e=>{
   if(!e.target.matches('.removeAccount'))return
   e.target.closest('.accountFields').remove()
   refreshFields()
  }
  $('#addAccount').onclick=()=>{
   list.insertAdjacentHTML('beforeend',accountFields())
   refreshFields()
   list.lastElementChild.querySelector('input').focus()
  }
  refreshFields()
  if(add)$('#addAccount').click()
 }
 form.scrollIntoView({block:'center'})
 form.onsubmit=e=>{
  e.preventDefault()
  if(remove)return saveDirectory(updatedSources(index,[]))
  const type=form.elements.kind.value, title=form.elements.sourceName.value.trim()
  if(!title)return status.textContent='Enter a name.'
  if(type==='Creator'&&sourceGroups().some(g=>g.kind===type&&g.index!==index&&g.name===title))
   return status.textContent='This creator already exists. Use + Platform on their entry.'
  const rows=[]
  for(const row of form.querySelectorAll('.accountFields')){
   const [platform,note,url]=Array.from(row.querySelectorAll('input'),field=>field.value.trim())
   if(!platform||(url&&(!/^https:\/\//i.test(url)||!URL.canParse(url))))return status.textContent='Enter a platform or description and an optional HTTPS link.'
   const info=type==='Creator'&&note?platform+' · '+note:platform
   const link=url?new URL(url).href:''
   if(rows.some(r=>r[1]===info&&r[2]===link))return status.textContent='Remove the duplicate account before saving.'
   rows.push([title,info,link,type])
  }
  saveDirectory(updatedSources(index,rows))
 }
}
function saveDirectory(rows){
 if(pendingDirectory)return
 pendingDirectory=rows
 const bridge=window.webkit?.messageHandlers?.directory
 if(bridge)bridge.postMessage(rows)
 else directorySaved(false)
}
function directorySaved(ok){
 const rows=pendingDirectory
 pendingDirectory=null
 if(ok)loadDirectory(rows)
 if(page===6)$('#directoryStatus').textContent=ok?'Saved':'Could not save. Open the workspace app and check folder permissions.'
}
