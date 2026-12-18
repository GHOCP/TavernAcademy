const aliases = {'Last One Standing':'The Last One Standing','Blood Gems':'Blood Gem','Magnetic Satellites':'Satellite','Magnetic Satellite':'Satellite','Cat':'Tabbycat'}
function cardPattern(){
 const names=new Set([...Object.keys(art),...Object.keys(aliases),...data.cards.map(c=>c.name),...data.heroes.map(c=>c.name)])
 const parts=[...names].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replaceAll("'", "['’]"))
 return new RegExp('(?<![a-zA-Z0-9])(?:'+parts.join('|')+')(?![a-zA-Z0-9])','g')
}
function cardInfo(name){
 name=aliases[name]||name
 const c=data.cards.find(c=>c.name===name),h=data.heroes.find(c=>c.name===name)
 const [id,info,text]=art[name]||[]
 if(c)return [c.id||id,'Tier '+c.t+' · '+c.r.join(' / ')+' · '+(c.gold!=null?c.gold+' Gold':c.a+'/'+c.h),c.body]
 if(h)return [h.id||id,h.hp+' HP · '+h.armor+' Armor · '+h.power,h.body]
 return [id,info,text]
}
const showArtwork=false
function illustration(id,lazy=false){
 if(!showArtwork)return '<img class="cardArt" src="card-placeholder.svg" alt="Artwork placeholder">'
 if(!id)return ''
 return `<img class="cardArt" ${lazy?'loading="lazy"':''} src="frames/${encodeURIComponent(id)}.png" alt="Battlegrounds card">`
}
function installViewer(){
 // Newly refreshed cards may not be in the installed artwork set yet.
 document.addEventListener('error',event=>{
  const img=event.target
  if(!showArtwork||!img.classList?.contains('cardArt'))return
  const file=img.getAttribute('src').split('/').pop()
  if(!img.dataset.remote){
   img.dataset.remote='true'
   img.src='https://static.firestoneapp.com/cards/bgs/enUS/512/'+file
  }else if(file.endsWith('.png')){
   img.src='illustrations/'+file.replace(/\.png$/,'.jpg')
  }else{
   img.alt='Artwork unavailable'
  }
 },true)
 const tip=document.createElement('aside')
 tip.id='viewer'
 tip.hidden=true
 document.body.append(tip)
 let last,pattern
 function annotate(root){
  if(root.closest(".gallery"))return
  if(last!==data){last=data;pattern=cardPattern()}
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  const nodes=[]
  while(walk.nextNode())nodes.push(walk.currentNode)
  for(const node of nodes){
   const parent=node.parentElement
   if(!parent.closest('p,.step span,.quick span,.guide span,.core,.record,details summary,#results')||parent.closest('.mention,.news summary'))continue
   const value=node.data,frag=document.createDocumentFragment()
   let start=0
   for(const m of value.matchAll(pattern)){
    const ref=document.createElement('span')
    ref.className='mention'
    ref.textContent=m[0]
    ref.dataset.name=m[0].replaceAll('’',"'")
    frag.append(value.slice(start,m.index),ref)
    start=m.index+m[0].length
   }
   if(start) {frag.append(value.slice(start));node.replaceWith(frag)}
  }
 }
 const observer=new MutationObserver(records=>{
  observer.disconnect()
  tip.hidden=true
  for(const r of records)for(const el of r.addedNodes)if(el.nodeType===1&&el.isConnected)annotate(el)
  observe()
 })
 function observe(){for(const root of [main,$('#results')])observer.observe(root,{childList:true,subtree:true})}
 observe()
 document.addEventListener('mouseover',e=>{
  const target=e.target.closest('.mention')
  tip.hidden=!target
  if(!target)return
  const [id,info,text]=cardInfo(target.dataset.name)
  tip.innerHTML=illustration(id)+'<b>'+esc(target.dataset.name)+'</b><small>'+esc(info||'')+'</small><p>'+esc(text||'')+'</p>'
  const image=tip.querySelector('img')
  if(image&&tip.offsetHeight>innerHeight-16){
   image.style.maxHeight=Math.max(100,image.offsetHeight+innerHeight-tip.offsetHeight-16)+'px'
  }
  const {width,height}=tip.getBoundingClientRect()
  const x=e.clientX+width+26<=innerWidth?e.clientX+18:e.clientX-width-18
  tip.style.left=Math.max(8,x)+'px'
  tip.style.top=Math.max(8,Math.min(innerHeight-height-8,e.clientY+18))+'px'
 })
 document.addEventListener('mouseout',e=>{if(e.target.closest('.mention'))tip.hidden=true})
 window.addEventListener('scroll',()=>tip.hidden=true,true)
}
if(typeof MutationObserver!=='undefined')installViewer()
