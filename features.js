function portraitCard(c,skins=''){
 const hero=!!c.power, spell=c.gold!=null
 const type=hero?(c.duos?'Duos only':'Hero'):c.r.join(' / ')
 const id=c.id||art[c.name]?.[0]
 const stats=hero?c.hp+' HP · '+c.armor+' Armor':spell?c.gold+' Gold':c.a+' / '+c.h
 return `<article class="portrait">
 <div class="scene">${illustration(id,true)}</div>
 <div class="cardStats">
 <span>${hero?'Hero':'T'+Number(c.t)}</span><b>${esc(stats)}</b></div>
 <div class="caption"><h3>${esc(c.name)}</h3>
 <em>${hero?esc(c.power)+(c.cost==null?'':' · '+Number(c.cost)+' Gold')+(c.duos?' · Duos only':''):esc(type)}</em>
 <p>${esc(c.body||'No ability')}</p>${skins}
 <div class="row cardActions">${hero?`<button data-name="${attr(c.name)}" onclick="openHeroes(this.dataset.name)">Strategy ↗</button>`:''}${saveControl(hero?'Hero':'Card',c.name)}</div></div></article>`
}
function tile(c){
 const spell=c.gold!=null
 return `<div class="columns record"><strong>T${+c.t}</strong><b>${esc(c.name)}</b><em>${esc(c.r.join(' / '))}</em><span>${spell?+c.gold+' Gold':+c.a}</span><span class="health">${spell?"—":+c.h}</span><span>${esc(c.body||'—')}</span></div>`
}
function table(head,rows){
 const cells=(row,tag)=>'<tr>'+row.map(v=>'<'+tag+'>'+esc(v)+'</'+tag+'>').join('')+'</tr>'
 return '<table><thead>'+cells(head,'th')+'</thead><tbody>'+rows.map(r=>cells(r,'td')).join('')+'</tbody></table>'
}
function renderHeroes(){
 const needle=q.trim().toLowerCase()
 const list=data.heroes.filter(h=>[h.name,h.power,h.body,h.form,h.duos?'Duos':'',...h.skins.concat(h.variants).map(s=>s.name)].join(' ').toLowerCase().includes(needle))
 $('#count').textContent=list.length+' heroes · '+list.reduce((n,h)=>n+h.skins.length+h.variants.length,0)+' skins · Base armor may vary by lobby'
 function names(skins){
  return '<ul>'+skins.map(s=>'<li>'+esc(s.name)+'<small>'+esc([s.rarity,s.artist].filter(Boolean).join(' · '))+'</small></li>').join('')+'</ul>'
 }
 ordered(list,[['name','Hero',h=>h.name],['hp','HP',h=>h.hp],['armor','Armor',h=>h.armor],['power','Power',h=>h.power],['cost','Gold',h=>h.cost??-1],['skins','Skins',h=>h.skins.length+h.variants.length]])
 if(!list.length){$('#list').innerHTML='<p>No matching heroes or skins.</p>';return}
 $('#list').innerHTML=list.map(h=>{
  const open=needle&&[h.form||'',...h.skins.concat(h.variants).map(s=>s.name)].some(x=>x.toLowerCase().includes(needle))
  const skins=h.skins.length+h.variants.length
  const disclosure=skins?`<details ${open?'open':''}><summary>${skins} skins</summary>
  <div class="skins">${names(h.skins)}${h.variants.length?'<em>'+esc(h.form)+' · Alternate form</em>'+names(h.variants):''}</div></details>`:'<small>—</small>'
  return portraitCard(h,disclosure)
 }).join('')
}
const terms=[
['Composition building','阵容构筑','Build','炉指导、酒馆连线、HSReplay','Combine a source of resources, a way to turn them into stats, and units that use those stats well.','核心 (core) is the piece your plan depends on. 挂件 (support) helps it work.'],
['Direction recognition','找方向','Build','JeefHS, Shadybunny','Identify which strategy your current board and shop can support. A payoff without a reliable trigger is only a possibility.','An out (出路) is a useful hit. Name several outs before rolling.'],
['Early-game curves','升本节奏','Economy','JeefHS, ItsBen321','A leveling curve is the sequence of turns on which you upgrade the Tavern. The right curve depends on your hero and shop.','跳本 means leveling ahead of the usual curve. 留本 means staying on the current tier.'],
['Tempo management','战力与节奏','Economy','JeefHS, XQN','Tempo is the combat strength you can field now. Buy tempo when delaying an upgrade would save enough health to buy another turn.','稳血 means stabilizing. 贪 means taking an immediate risk for future value.'],
['Economy management','经济运营','Economy','DogDog, Zorgo','Plan purchases, sales and refreshes around a Gold budget. With 6 Gold, refreshing once can cost you a second standard recruit.','理财 refers to units that return resources when played or sold.'],
['Composition transitions','转型','Build','JeefHS, BeterBabbit','A pivot replaces one strategy with another. Keep your strongest attackers while testing the new engine in weaker slots.','A full pivot (大转型) replaces most of the board in a short window.'],
['Scaling engines','成长体系','Build','BeDarkx、天天卡牌攻略组','An engine repeatedly generates stats or resources. A Gem producer supplies the fuel, while Gem upgrades increase each application.','身材 means attack and health. 成长速度 is how quickly those stats increase.'],
['APM techniques','电表、倒转','Economy','XQN, JeefHS','APM means actions per minute. In a cycling composition, faster buying, playing and selling creates more triggers before the timer ends.','电表 describes rapid cycling. 倒转 describes a loop that replenishes enough resources to keep cycling.'],
['Combat positioning','站位','Combat','Shadybunny, JeefHS','Order your attackers and Taunts to influence trades. Put a small attacker before a large one to clear a shield first.','破盾 means removing Divine Shield. 防狂战 means protecting key units from adjacent damage.'],
['Counterplay','针对、决赛变阵','Combat','牛马帝阮、r/BobsTavern','Adapt to a specific opponent. In the last fight, replacing a future scaling piece with an immediate answer can win a trade.','A tech card (针对牌) solves a particular matchup.'],
['Unusual interactions','特殊机制','Combat','大大怪怪怪将军','Look for cases where trigger order, available slots or targeting changes the expected result.','卡格子 means running out of board space. A full board can waste part of a multi-summon effect.'],
['Meta understanding','版本理解','Study','HSReplay、天天卡牌攻略组','The meta is the mix of strategies players commonly use and succeed with in a patch. Compare results within similar rating ranges.','热门 means popular. 强势 means strong. Pick rate and average placement measure different things.'],
['Hero-specific strategy','英雄玩法','Study','JeefHS, HSReplay','Adjust your usual plan to the hero power. For a paid power, budget its cost before deciding which Tavern tier you can afford.','技能曲线 is a turn sequence built around using a hero power efficiently.'],
['Match review','复盘','Study','Firestone, HDT','Revisit a decision using the information available at that turn. Compare the likely outcomes of leveling, buying and rolling.','A low roll (脸黑) means poor luck. Check whether a safer line existed before blaming the shop.']
]
