let studyTab='guides', heroName='Vanessa the Ringleader', heroQuery=''
const attr=value=>esc(value).replaceAll('"','&quot;')
function tabs(active){
 const tab=(label,action)=>`<button aria-pressed="${active===label}" onclick="${action}">${label}</button>`
 return `<div class="studyTabs">${['Compositions','Techniques'].map(t=>tab(t,openGuide(byType(t)[0]))).join('')}${tab('Hero Guides','openHeroes()')}</div>`
}
function openHeroes(name){
 if(name){heroName=name;heroQuery=''}
 studyTab='heroes'
 show(3)
}
function heroList(){
 const query=heroQuery.toLowerCase().trim()
 const hits=data.heroes.filter(h=>[h.name,h.power,h.body,h.duos?'Duos':'',...(catalog.heroes[h.name]?.builds||[])].join(' ').toLowerCase().includes(query))
 return hits.map(h=>`<button class="quick ${h.name===heroName?'on':''}" data-name="${attr(h.name)}" onclick="heroName=this.dataset.name;openHeroes()"><b>${esc(h.name)}</b><small>${esc(h.power)}</small></button>`).join('')||'<p>No matching heroes.</p>'
}
function buildLink(g){
 return `<button class="studyLink" onclick="${openGuide(g)}"><b>${esc(g.title)} ↗</b><small>${esc(g.cards.join(' · '))}</small></button>`
}
function heroPage(){
 const h=data.heroes.find(x=>x.name===heroName)||data.heroes[0]
 heroName=h.name
 const plan=catalog.heroes[h.name],old=snapshot.heroes.find(x=>x.name===h.name)
 const changed=old&&(old.body!==h.body||old.cost!==h.cost||old.power!==h.power)
 const builds=(plan?.builds||[]).map(title=>guides.find(g=>g.title===title))
 return `<div class="split"><section class="directory"><div class="guideTools">
 <b>Hero Guides · ${data.heroes.length}</b>
 <input type="search" aria-label="Find hero" placeholder="Hero, power, build or Duos" value="${attr(heroQuery)}" oninput="heroQuery=this.value;$('#guideList').innerHTML=heroList()"></div>
 <div id="guideList" class="heroList">${heroList()}</div></section>
 <div class="reading"><div class="row"><h1>${esc(h.name)}</h1>${saveControl('Hero',h.name)}</div>
 <section class="heroPower">${illustration(h.id||art[h.name]?.[0])}<div>
 <small>${h.duos?'Duos only · ':''}${h.hp} Health · ${h.armor} Armor · Base values</small>
 <h2>${esc(h.power)} ${h.cost==null?'':' · '+h.cost+' Gold'}</h2><p>${esc(h.body)}</p></div></section>
 ${plan?`<section class="studyText"><small>Editorial guide · Patch ${patch}</small>
 ${changed?'<p class="caution">The loaded power has changed. Check the current text before using this plan.</p>':''}
 <h2>Opening plan</h2><p>${esc(plan.opening)}</p><h2>Timing & pitfalls</h2><p>${esc(plan.timing)}</p></section>
 <div class="row"><h2>Builds to explore</h2></div>
 ${builds.map(buildLink).join('')}`:'<p>No editorial guide yet for this hero.</p>'}</div></div>`
}
function selectOptions(values,current,empty){
 return [`<option value="">${empty}</option>`,...values.map(v=>`<option value="${attr(v)}" ${v===current?'selected':''}>${esc(v)}</option>`)].join('')
}
