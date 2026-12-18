// Guide bookmarks retain the original title keys. Notes are independent of stars.
const notebook=JSON.parse(localStorage.getItem('notebook.v1')||'{}')
let noteFilter='',noteQuery='',activeNote='',bookRows=[]
const starLabel=on=>on?'★ Saved':'☆ Save'
function saveControl(type,title,url='',detail=''){
 const key=type+':'+(url||title)
 return `<button class="saveItem" data-key="${attr(key)}" data-type="${type}" data-title="${attr(title)}" data-url="${attr(url)}" data-detail="${attr(detail)}" onclick="toggleItem(this)">${starLabel(notebook[key]?.star)}</button>`
}
function writeNote(key,item){
 const next={...notebook}
 if(item)next[key]={...item,updated:Date.now()}
 else delete next[key]
 try{localStorage.setItem('notebook.v1',JSON.stringify(next))}
 catch{alert('Could not save to local storage. Copy your note before leaving.');return false}
 if(item)notebook[key]=next[key]
 else delete notebook[key]
 return true
}
function toggleItem(button){
 const {key,type,title,url,detail}=button.dataset
 const item=notebook[key]||{type,title,url,detail}
 const star=!item.star
 if(!writeNote(key,star||item.text?{...item,star}:null))return
 for(const el of document.querySelectorAll('.saveItem'))if(el.dataset.key===key)el.textContent=starLabel(star)
 button.textContent=starLabel(star)
}
function notebookRows(){
 const rows=new Map(Object.entries(notebook))
 for(const title of saved){
  const key='Guide:'+title
  rows.set(key,{...rows.get(key),title,type:'Guide',star:true})
 }
 return Array.from(rows,([key,item])=>({key,...item})).sort((a,b)=>(b.updated||0)-(a.updated||0))
}
function notebookPage(){
 main.innerHTML=`<div class="row"><h1>Personal Notebook</h1><small>Saved on this Mac</small><button class="push" onclick="newNote()">+ New note</button></div>
 <div class="split book"><section class="directory"><div class="guideTools">
 <select aria-label="Notebook category" onchange="noteFilter=this.value;drawBook()">${selectOptions(['Note','Guide','Hero','Card','Publication'],noteFilter,'All entries')}</select>
 <input type="search" placeholder="Search titles and notes" aria-label="Search notebook" value="${attr(noteQuery)}" oninput="noteQuery=this.value;drawBook()"></div>
 <div id="bookList"></div></section><section id="notePage"></section></div>`
 drawBook()
}
function drawBook(){
 bookRows=notebookRows().filter(r=>(!noteFilter||noteFilter===r.type)&&[r.title,r.text,r.detail].join(' ').toLowerCase().includes(noteQuery.trim().toLowerCase()))
 if(!bookRows.some(r=>r.key===activeNote))activeNote=bookRows[0]?.key||''
 $('#bookList').innerHTML=bookRows.map((r,i)=>`<button class="quick ${r.key===activeNote?'on':''}" onclick="activeNote=bookRows[${i}].key;drawBook()">
 <small>${r.star?'★ ':''}${r.type}</small><b>${esc(r.title||'Untitled note')}</b></button>`).join('')||'<p>No entries</p>'
 const r=bookRows.find(x=>x.key===activeNote)
 if(!r){
  $('#notePage').innerHTML=noteQuery||noteFilter?'<p>No matches. Clear the search or choose All entries.</p>':'<h2>Start your notebook</h2><p>Save a guide, hero, Explorer card or digest story, or create a note about a decision you want to revisit.</p>'
  return
 }
 const guide=catalog.guides.findIndex(g=>g.title===r.title)
 const jump=r.type==='Guide'&&guide>=0?`lesson(${guide})`:r.type==='Hero'?'openHeroes(this.dataset.name)':r.type==='Card'?'explore(this.dataset.name,0)':''
 const link=jump?`<button data-name="${attr(r.title)}" onclick="${jump}">Open ${r.type.toLowerCase()} ↗</button>`:r.type==='Publication'&&r.url.startsWith('https://')?`<a href="${attr(r.url)}">Open publication ↗</a>`:''
 $('#notePage').innerHTML=`<div class="row"><small>${r.type}</small>${link}<button class="push" onclick="$('#removePrompt').hidden=false">Remove</button></div>
 <div class="row removePrompt" id="removePrompt" hidden>Remove this entry and its notes?
 <button onclick="removeNote()">Confirm removal</button><button onclick="this.parentElement.hidden=true">Cancel</button></div>
 ${r.type==='Note'?`<input id="noteTitle" aria-label="Note title" placeholder="Untitled note" value="${attr(r.title)}" oninput="editNote()">`:`<h2>${esc(r.title)}</h2>`}
 ${r.detail?`<p>${esc(r.detail)}</p>`:''}
 <textarea id="noteText" aria-label="Personal notes" placeholder="What did you notice? What would you try next time?" oninput="editNote()">${esc(r.text||'')}</textarea>
 <small id="noteStatus" role="status">Changes save automatically</small>`
}
function newNote(){
 const key='Note:'+crypto.getRandomValues(new Uint32Array(4)).join('-')
 if(!writeNote(key,{title:'',text:'',type:'Note'}))return
 noteFilter=noteQuery=''
 activeNote=key
 notebookPage()
 $('#noteTitle').focus()
}
function editNote(){
 const r=bookRows.find(x=>x.key===activeNote)
 const title=r.type==='Note'?$('#noteTitle').value:r.title
 const item={...r,title,text:$('#noteText').value}
 delete item.key
 if(r.type==='Guide')delete item.star
 const ok=writeNote(activeNote,item)
 $('#noteStatus').textContent=ok?'Saved locally':'Unable to save'
 if(ok){
  r.title=title
  r.text=item.text
  $('#bookList .on b').textContent=title||'Untitled note'
 }
}
function removeNote(){
 const r=bookRows.find(x=>x.key===activeNote)
 if(!writeNote(activeNote,null))return
 if(r.type==='Guide'){
  saved.delete(r.title)
  localStorage.setItem('saved',JSON.stringify([...saved]))
 }
 drawBook()
}

function openNote(key){
 activeNote=key
 noteFilter=noteQuery=''
 show(2)
}
