function pool(cards){
return cards.filter(c=>((c.isBattlegroundsPoolMinion&&c.type==='MINION')||c.isBattlegroundsPoolSpell)&&!c.isBattlegroundsDuosExclusive).map(c=>({
id:c.id,gold:c.isBattlegroundsPoolSpell?c.cost:undefined,name:c.name,t:c.techLevel,a:c.attack,h:c.health,r:c.isBattlegroundsPoolSpell?['Tavern spell']:(c.races||['Neutral']).map(x=>x==='MECHANICAL'?'Mech':x[0]+x.slice(1).toLowerCase()),body:(c.text||'').replace(/<[^>]+>|\[x\]|\$/g,'').replace(/\s+/g,' ')
})).sort((a,b)=>a.t-b.t||a.name.localeCompare(b.name))}

function heroPool(cards){
 const ids=new Map(cards.map(c=>[c.dbfId,c]))
 const skins=new Map()
 for(const c of cards){
  const id=c.battlegroundsSkinParentId
  if(!id)continue
  if(!skins.has(id))skins.set(id,[])
  skins.get(id).push({name:c.name,artist:c.artist,rarity:c.rarity})
 }
 const formIds={79618:89992,61910:61911}
 return cards.filter(c=>c.battlegroundsHero&&c.type==='HERO').map(c=>{
  const p=ids.get(c.heroPowerDbfId),form=ids.get(formIds[c.dbfId])
  return {id:c.id,name:c.name,duos:!!c.isBattlegroundsDuosExclusive,hp:c.health,armor:c.armor||0,
   power:p?.name||'Power unavailable',cost:p?.hideCost?null:p?.cost,
   body:(p?.text||'').replace(/<[^>]+>|\[x\]|\$/g,'').replace(/\s+/g,' '),
   skins:skins.get(c.dbfId)||[],form:form?.name,variants:skins.get(form?.dbfId)||[]}
 }).sort((a,b)=>a.name.localeCompare(b.name))
}
