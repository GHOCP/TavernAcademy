// Each topic line is followed by English | Chinese | meaning | example | related entry.
const entries = `
#Economy
Roll / Refresh|刷牌、D牌|Replace the current shop with a new offer, usually for one Gold. Set a stopping point before you start. At 4 Gold a single refresh still leaves a normal purchase. At 3 Gold you need another source of Gold to act on the new shop.|With 3 Gold left, rolling means you need a sale to afford a standard minion.|Freeze
Freeze|冻结、锁牌|Keep the shop for the next recruit phase. Count the offers you actually want. Carrying one useful pair into next turn may also leave several weak cards occupying space that could have held new offers.|Lock a pair overnight when buying it now would cost a valuable unit.|Pair
Float|空过费用、剩费|End the turn with unspent Gold that will normally disappear.|One Gold left can buy a refresh, but rolling away a shop you need is worse than floating.|Roll / Refresh
Token|衍生物、衍生随从|An extra minion created by another effect.|An extra body created in the Tavern can be sold. A token summoned only in combat usually disappears afterward.|Economy unit
Economy unit|理财、经济牌|A purchase that returns resources through cards, Gold or extra bodies.|Buying for 3 and later selling two bodies for 1 each leaves a net cost of 1.|Token
Cycle|过牌、买卖|Buy, play and sell a card for its effect rather than keeping its body.|Play a Battlecry in your last slot, collect its buff and sell it for the next purchase.|Flex slot
Tavern tier|酒馆等级、本数|Your shop level, which determines the normal range of cards offered.|A higher tier unlocks new cards but also keeps lower tiers in the mix.|Early-game curves
Power level|跳本、速本|Spend aggressively on Tavern upgrades at the expense of immediate strength.|If you expect a weak opponent, you might skip buying and upgrade twice in quick succession.|Tempo management
Pair|对子|Two matching copies held in anticipation of a third. Count the price of keeping the second copy. A pair held in hand ties up Gold and space, while a pair on board can block a stronger standalone unit.|Keeping a weak pair takes up board or hand space while you wait.|Triple
Triple|三连、碰|Three matching normal copies usually combine into a Golden minion. Check the reward tier before playing the Golden card. Leveling first can improve the Discover, but merging two bodies may weaken your board if you cannot refill the slot.|Hold the Golden card until after upgrading to improve the usual Discover reward.|Discover
Discover|发现|Choose one card from a set of offered options, usually three.|A triple played on Tier 4 normally offers a Tier 5 choice.|Triple
Triple into six|碰六|Use a triple reward to look for a Tier 6 minion.|Finish the triple on Tier 4, level to 5, then play the Golden card.|Triple
Shared pool|公共卡池|Players draw from a limited supply of normal recruitable minion copies.|Several opponents buying the same key minion can make it harder to roll into.|Contested
#Build
Board|场面、战团|The minions currently fielded, including their stats, abilities and order.|A board with six units has room for one more purchase without a sale.|Flex slot
Flex slot|活位、过牌位|A replaceable board position used for cycling or situational cards.|Keep six long-term units and use the seventh slot for Battlecries.|Cycle
Carry|主力、大哥|A unit responsible for a large share of your combat strength.|A single enormous attacker can carry early fights but is vulnerable to Venomous.|Tall
Enabler|启动牌、启动器|A piece that makes another effect possible or repeatable.|A steady source of Blood Gems enables effects triggered by playing Gems.|Payoff
Payoff|收益牌、受益者|A card that converts another action into value.|A minion that grows on each purchase needs several purchases before it pays off.|Enabler
Core|核心|The pieces whose removal would stop a composition from working.|Sell a replaceable attacker before selling your only source of scaling.|Composition building
Pivot|转型、变阵|Switch the main plan as stronger options appear. Mark which units can stay for the next fight. Replace the weakest slot first and hold the old engine until the new one has both a trigger and a payoff.|Keep large temporary units while building a different engine around them.|Composition transitions
Out|出路、关键补牌|A remaining card or sequence that could improve your position enough to survive or win.|If several different Taunts save a matchup, you have more outs than a single specific triple.|Direction recognition
Force|硬玩、硬凑|Commit to a build before the shop gives enough support.|Repeatedly rolling for one tribe while passing stronger options is forcing.|Contested
Contested|同行、抢牌|Multiple players are looking for the same limited pieces.|Two opponents showing the same tribe is a clue. Check whether they actually need your core.|Shared pool
Menagerie|混合流、光牙流|A mixed-type board that benefits from using different minion types.|A buff that hits one of each type reaches more targets on a mixed board.|Wide
Tall|单核、大身材|Concentrate strength on one or two large bodies.|One huge carry may beat many small attackers but lose to one efficient trade.|Wide
Wide|铺场、全场成长|Spread combat strength across multiple bodies.|Buffing six attackers by +2 Attack adds 12 potential Attack across their first swings.|Tall
Infinite|无限、倒转|A resource loop that can sustain repeated actions until the timer intervenes.|A cycle that refunds its purchases shifts the bottleneck from Gold to time.|APM techniques
#Combat
Tech card|针对牌、对策牌|A situational unit selected to answer a particular opponent.|Add a cheap shield breaker for a final duel instead of keeping a long-term engine.|Counterplay
Scam|碰瓷、剧毒流|Community shorthand for trading into much larger units using special effects.|A small Venomous unit can remove a huge unshielded carry.|Venomous
Cleave|狂战、溅射|An attack that also damages units adjacent to its target.|Move fragile support units away from the minion opponents are likely to hit.|Taunt
Bumper|破盾怪、垫刀|A small attacker sent first to remove a shield or absorb an effect.|A 1/1 hits a shielded Taunt before your biggest attacker swings.|Divine Shield
Trade|交换、换怪|The exchange of minions or combat resources during a fight.|A unit that removes two enemy bodies before dying makes a two-for-one trade.|Value trade
Value trade|赚交换、白吃|An exchange where your attacker survives after removing the opposing unit.|A 5/6 can attack a plain 4/5 and survive on 2 Health.|Trade
Lethal|斩杀、致死|Enough damage to eliminate a player, accounting for armor and applicable limits.|At 7 Health with 2 Armor, 8 incoming damage leaves you alive at 1.|Play for top four
Snipe|狙击、精准击杀|Remove a key target before it generates expected value.|An early attack kills an exposed support unit before the first Deathrattle.|Combat positioning
Board lock|卡格子、满场|A full board prevents a summon or recruit from fitting.|If a dying unit frees one slot and tries to summon three bodies, two may be lost.|Deathrattle
#Keywords
Battlecry|战吼|An effect normally activated when you play the minion from hand. Separate playing from summoning. Playing Alleycat creates a Cat through its Battlecry. A summoned copy of Alleycat usually supplies only the original body.|A combat summon alone does not activate its Battlecry.|Cycle
Deathrattle|亡语|An effect triggered when a minion dies. A separate effect can trigger the ability while its owner stays alive. In that case the owner still occupies a slot, which can change how many summons fit.|A summon Deathrattle needs free board space when it resolves.|Board lock
Avenge|复仇|Triggers after the indicated number of other friendly minions die while the source is present in combat. Count likely deaths before the source is exposed. Two small bodies and a Reborn body can provide more progress than three large defenders that survive the fight.|Avenge (3) needs three friendly deaths. Protect the source until then.|Token
Rally|集结|Triggers when the minion attacks. Being attacked does not count as attacking. A Taunt on your Rally source can make it die before it contributes, especially when the enemy opens.|Put a key Rally early to improve its chance of attacking before it dies.|Windfury
Taunt|嘲讽、墙|Normally forces enemy attacks toward minions with Taunt. Two Taunts split the possible targets. Adding a second one can protect a carry or let the opponent bypass the specific defender you wanted hit first.|A lone Taunt at the edge exposes only one neighbor to a direct cleave hit.|Cleave
Divine Shield|圣盾|Prevents the first instance of damage and then disappears. Think in hits. Absorbing a 60-Attack swing saves far more Health than absorbing a 1-Attack token. Inspect likely first targets when positioning.|A small hit can remove a shield just as effectively as a large one.|Bumper
Reborn|复生|Returns a minion once after death, normally with 1 Health. The second body can die again and advance Avenge. Check for competing summons before relying on that extra death.|An open slot is needed for the returning body.|Board lock
Venomous|烈毒|Destroys the first minion this unit damages, then wears off. If the opposing carry has Divine Shield, arrange a smaller hit first. Otherwise the shield may absorb your only chance to deal damage before your attacker dies.|Divine Shield can prevent the damage needed for the kill.|Scam
Windfury|风怒|Allows a second attack in the same attack turn if the attacker can still fight. Extra Attack has value on both swings only if the first trade leaves the attacker alive. A Health buff crossing that survival threshold can double the number of attacks.|A surviving Rally attacker can trigger again on its second swing.|Rally
Magnetic|磁力|Attach a Magnetic minion to a compatible host to combine stats and effects.|Place it immediately to the left of a friendly Mech to attach it.|Carry
Blood Gem|鲜血宝石、宝石|A spell that buffs a minion, with its effect improved by certain cards. Separate the number of casts from the value of each Gem. Timewarped Jazzer improves future Health gains, so triggering it earlier changes the return on every later cast.|Improving each Gem by 1 Attack adds 5 more Attack over five applications.|Scaling engines
Spellcraft|塑造法术|Produces temporary spells. Check the card text for how long each effect lasts.|Use temporary combat buffs before the fight where you need them.|Tempo management
#Study
High roll|天胡、胡了|An unusually favorable series of random outcomes.|Finding a key engine on your first eligible shop is a high roll.|Low roll
Low roll|脸黑、天谴|An unusually poor outcome from random offers or combat.|Missing several useful hits can be unlucky even when the decision to roll was sound.|Match review
RNG|随机性、运气|Random outcomes such as shop offers and attack targets.|Two identical starting boards can finish differently after a random first target.|Expected value
Expected value|期望值、EV|The probability-weighted average of possible outcomes. A line with a 25% chance of gaining 12 stats and otherwise gaining zero averages 3 stats. A guaranteed 3 has the same average but a different chance of surviving this fight.|A 25% chance of 8 Gold and otherwise 0 has an expected value of 2 Gold.|Variance
Variance|波动、方差|How widely outcomes spread around their average.|Guaranteed 2 Gold and a 25% chance of 8 have equal means but different risk.|Expected value
MMR|匹配分、分数|Matchmaking rating. Visible rating and internal matchmaking values can differ.|Compare results from similar rating brackets before copying a strategy.|Meta understanding
Play for top four|保四、苟分|Favor survival and placement over the chance of winning outright.|Spend on immediate upgrades while low on Health instead of chasing a late engine.|Lethal
Cap|上限、阵容上限|The strength a strategy could reach with enough time and pieces.|A higher-cap pivot may still be wrong with only one fight left.|Pivot
Ghost|幽灵、尸体|A previously eliminated player's board used as an opponent.|A ghost may offer a leveling window, but inspect its last known strength first.|Power level
#Keywords
Resilient|坚韧、减伤|When this minion is attacked, halve the incoming damage and round up. The direction of the attack matters.|A 7-Attack enemy deals 4 when it swings into your Resilient defender. If your defender attacks that enemy, budget for the full 7 in return.|Taunt
Mission|任务、随从任务|A minion tracks a stated objective for a single reward. Read the verb and the threshold separately before estimating completion time.|Greymist Infiltrator needs to deal 15 damage. Taking a large hit alone makes no progress. Raise its Attack or help it survive for a second swing.|Rally
Activate|主动、激活|A player-controlled ability with a printed activation cost. Reserve that amount when deciding what to buy during recruitment.|With 4 Gold, a normal purchase and a 1-Gold activation fit together. Refresh first and you may need a sale to do both.|Economy management
Bonus Keyword|额外关键词|A defined group of abilities used by effects that grant or count keywords. The eligible set can change between seasons.|In Season 15 Resilient replaced Stealth in this pool. If an effect counts different keywords, a second copy of Taunt adds no new kind.|Resilient
Start of Combat|战斗开始时|Effects in this window resolve before ordinary attacks. A minion can contribute here even if it never gets to swing.|Humming Bird adds Attack across your side for the fight. Count how many bodies can use the extra Attack when comparing it with one larger minion.|Rally
End of turn|回合结束|These effects check the board as recruitment ends. Buying a source and leaving it in hand usually misses that trigger.|If you need to sell a unit, compare the outgoing stats with the total buff the new source can distribute before combat.|Scaling engines
#Combat
Overkill damage|伤害溢出|Damage beyond what is required to remove a target. Excess Attack often has little value against a board full of small bodies.|A 60-Attack hit into a 2-Health summon spends 58 extra damage. Use a small opener if a Taunt makes that first target predictable.|Bumper
Oversummon|超召、溢出召唤|A summon attempt exceeds the available board slots. Some effects explicitly reward these failed summons.|If one slot opens and three bodies would appear, two can overflow. Catacomb Crasher rewards that overflow, while Avenge needs actual deaths.|Board lock
Attack order|攻击顺序|The side with more minions normally opens combat. Equal counts leave the opener uncertain. Each side cycles through eligible attackers from left to right.|Selling down to six against seven can cost the first swing. Check whether your leading Rally survives an enemy opener before making that sale.|Combat positioning
Cleave buffer|防狂战、垫位|A low-value neighbor placed beside a likely target to absorb adjacent damage. A buffer trades board space for protection.|Put a lone Taunt on the edge, a spent Battlecry beside it and your engine third. A cleave centered on that Taunt misses the engine.|Cleave
Shield reset|补盾、刷新圣盾|An effect that grants Divine Shield again after it breaks. A shield applied to an already shielded target usually adds no extra layer.|Compare a reset before and after the first enemy hit. Only the later timing can absorb a second hit on the same unit.|Divine Shield
Breakpoint|临界值、斩杀线|The smallest change in stats that alters an outcome. Evaluate the exact attack and target instead of counting raw stats alone.|A 10-Health defender dies to 10 Attack. One more Health can buy a second trade, while another point of Attack may change nothing.|Value trade
Backline|后排|The late attackers, often protected because they reward earlier deaths or summons. Their position delays their attacks but does not prevent enemy targeting.|Place an Avenge source behind expendable attackers. Check whether a cleave into a nearby Taunt can still reach it.|Avenge
#Economy
Roll budget|搜牌预算|Gold available for refreshing after reserving purchases, upgrades and ability costs. Count only sales you are willing to make.|With 8 Gold and two intended 3-Gold buys you can refresh twice. A third refresh gives up one purchase unless another resource appears.|Roll / Refresh
Opportunity cost|机会成本|The value of the best alternative you give up. Include delayed upgrades and board space as well as the purchase price.|A speculative pair can delay leveling by a turn. Compare the chance of completing it with the earlier access to higher tiers.|Pair
Effective cost|实际花费|Gold paid minus resources recovered within the decision window. A delayed payout cannot fund an immediate purchase.|Alleycat and its Cat can return two Gold through sales. The net cost is one, but you still need the initial three Gold and enough space.|Economy unit
Banked Gold|存钱、储备金币|Spendable resources held for a later turn in cards or effects. Ordinary unused Gold usually disappears when recruitment ends.|Keep Tavern Coin when spending it now buys no useful action. Next turn it may let you buy immediately after leveling.|Float
Double buy|双买|A recruitment turn that takes two useful offers together. It often preserves tempo when an upgrade would leave too little Gold to buy.|At 5 Gold, selling one disposable body funds two standard purchases. Check the final board size before committing.|Tempo management
Shop buff|酒馆加成|Extra stats applied to Tavern offers. Some buffs affect only the current shop, while others improve future refreshes.|Read the duration before refreshing. Buy an important buffed offer first if the bonus will disappear with the current shop.|Freeze
#Build
Vertical scaling|单核成长、集中养大|Concentrating repeated buffs on one or two important bodies. This works best when their abilities let them use the extra stats multiple times.|A protected Windfury carry can spend extra Attack twice. A single Venomous trade can also remove most of the investment.|Tall
Horizontal scaling|全队成长、群体增益|Distributing repeated buffs over many bodies. Count eligible recipients that will remain on the board after cycling.|A +2/+2 buff on five permanent targets adds 10 Attack and 10 Health. Ignore the sixth target if you will sell it immediately.|Wide
Tempo spike|战力爆发|A large immediate increase in combat strength. Its value depends on what the next opponent can punish.|Completing a triple may free a slot and deliver a strong Discover. Refill the empty slot before assuming the board got stronger.|Triple
Dead draw|无效牌、废牌|A card with no useful role in the current decision window, even if it would be valuable in another composition.|A powerful scaling reward with no trigger left this turn may be dead when the next loss is lethal.|Payoff
Win condition|制胜条件、吃鸡点|A specific route to beating the remaining boards. Identify what must change for that route to work.|If one huge Taunt absorbs every meaningful attack, a Venomous answer may change the fight sooner than another round of small buffs.|Counterplay
#Duos
Pass|传递、传牌|Move a card to your partner through the portal. Budget the transfer cost alongside the purchase and check their hand space.|A pair on your partner’s board can make a passed third copy worth more than a small upgrade on your own side. Confirm they still want it.|Triple
Portal|传送门|The Duos interface for inspecting your partner’s position and transferring cards. Use it before deciding which offers are expendable.|Check both your partner’s board and hand before rolling away a potential triple. Leave enough time to return and position your own board.|Pass
`.trim().split('\n')
let group
for(const line of entries){
 if(line.startsWith('#')){group=line.slice(1);continue}
 const [name,cn,body,example,link]=line.split('|')
 terms.push([name,cn,group,'',body,example,link])
}
// Merge overlapping keyword definitions so each term has one search result.
for(const guide of catalog.guides.filter(g=>g.type==='Mechanics')){
 const [name,cn]=guide.title.split(' / ')
 let term=terms.find(t=>t[0]===name)
 if(!term){
  term=[name,cn,'Mechanics','',guide.body.Trigger,guide.body.Application,'Deathrattle']
  terms.push(term)
 }
 term[7]=guide
}
const belongsTo=(term,topic)=>term[2]===topic||(topic==='Mechanics'&&!!term[7])
terms.sort((a,b)=>a[0].localeCompare(b[0]))
const trail=[]
const topics=[...new Set(['Mechanics',...terms.map(t=>t[2])])].sort()
let picked=new Set()
function toggleTopic(topic){
 if(!topic)picked.clear()
 else if(picked.has(topic))picked.delete(topic)
 else picked.add(topic)
 drawTerms()
}
function tutorial(){
 picked.clear()
 trail.length=0
 return `<p>${terms.length} entries · English / 中文 · Community terminology varies by region.</p>
 <div class="row"><input type="search" id="termSearch" placeholder="Search a term, slang or creator · 搜索术语" oninput="drawTerms()"><div class="row tags" id="topics"></div><button onclick="resetWiki()">Clear</button></div>
 <div id="alphabet"></div><div class="wiki"><div id="directory"></div><section id="entry"></section></div>`
}
function resetWiki(){
 $('#termSearch').value='';picked.clear()
 drawTerms()
}
function drawTerms(selected,restore=false){
 const needle=$('#termSearch').value.trim().toLowerCase()
 $('#topics').innerHTML=['',...topics].map(t=>`<button aria-pressed="${t?picked.has(t):!picked.size}" onclick="toggleTopic('${t}')">${t||'All'} <small>${terms.filter(x=>!t||belongsTo(x,t)).length}</small></button>`).join('')
 const hits=terms.filter(t=>(!picked.size||[...picked].some(topic=>belongsTo(t,topic)))&&JSON.stringify(t).toLowerCase().includes(needle))
 const best=hits.find(t=>t.slice(0,2).some(v=>v.toLowerCase()===needle))||hits.find(t=>t.slice(0,2).some(v=>v.toLowerCase().includes(needle)))||hits[0]
 const id=selected??terms.indexOf(best)
 const letters=[...new Set(hits.map(t=>t[0][0]))]
 $('#alphabet').innerHTML=letters.map(l=>`<button onclick="browse(${terms.indexOf(hits.find(t=>t[0][0]===l))})">${l}</button>`).join('')+'<small>'+hits.length+' results</small>'
 $('#directory').innerHTML=hits.map(t=>{
 const i=terms.indexOf(t)
 return `<button id="word${i}" class="${i===id?'on':''}" onclick="browse(${i})">${esc(t[0])}<small>${esc(t[1])}</small></button>`
 }).join('')
 const view=$('#entry')
 if(!hits.length){view.innerHTML='No matches. Try another spelling or clear the topic filter.';return}
 if(!restore)trail.length=0
 const [name,cn,original,source,body,example,target,guide]=terms[id]
 const category=guide&&!picked.has('Keywords')?'Mechanics':original
 const related=[...new Set([terms.find(t=>t[0]===target),...terms.filter(t=>t[6]===name),...terms.filter(t=>belongsTo(t,category))])].filter(t=>t&&t!==terms[id]).slice(0,4)
 const examples=guide?Object.values(guide.body).join(' '):''
 const cards=guide||original==='Keywords'?[
  ...data.cards.filter(c=>examples.includes(c.name)),
  ...data.cards.filter(c=>!examples.includes(c.name)&&c.body.toLowerCase().includes(name.toLowerCase()))
 ].slice(0,3):[]
 const save=guide?`<button id="save" class="push" onclick="bookmark(${catalog.guides.indexOf(guide)})">${saved.has(guide.title)?'★ Saved':'☆ Save'}</button>`:''
 const mechanic=guide?`<h4>Trigger</h4><p>${esc(guide.body.Trigger)}</p><h4>Application</h4><p>${esc(guide.body.Application)}</p>`:''
 view.innerHTML=`<div class="row">${trail.length?'<button onclick="wikiBack()">← Back</button>':''}<button class="chip" onclick="picked=new Set(['${category}']);drawTerms(${id})"># ${category}</button>${save}</div><h2>${esc(name)}</h2><em>${esc(cn)}</em>
 ${original==='Mechanics'?'':`<p>${esc(body)}</p><h4>In play</h4><p>${esc(example)}</p>`}
 ${mechanic}
 ${cards.length?'<h4>From the cardpool</h4><div class="wikiCards">'+cards.map(c=>`<article>${illustration(c.id||art[c.name]?.[0])}<b>${esc(c.name)} · T${Number(c.t)}</b><p>${esc(c.body)}</p></article>`).join('')+'</div>':''}
 <h4>See also</h4>${related.map(t=>`<button onclick="browse(${terms.indexOf(t)})">${esc(t[0])} ↗</button>`).join(' ')}
 ${source?'<h4>Suggested resources</h4>'+esc(source):''}`
 view.dataset.id=id
 view.scrollTop=0
 const b=$('#word'+id),dir=$('#directory')
 if(b.offsetTop<dir.scrollTop||b.offsetTop+b.offsetHeight>dir.scrollTop+dir.clientHeight)dir.scrollTop=b.offsetTop
}
function browse(id){
 if(+$('#entry').dataset.id===id)return
 trail.push([+$('#entry').dataset.id,$('#termSearch').value,[...picked]])
 if(!$('#word'+id)){$('#termSearch').value='';picked.clear()}
 drawTerms(id,true)
}
function wikiBack(){
 const [id,q,t]=trail.pop()
 $('#termSearch').value=q
 picked=new Set(t)
 drawTerms(id,true)
}
