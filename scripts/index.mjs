import {readFileSync, writeFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const read = path => readFileSync(path,'utf8')
const pool = runInNewContext(read('snapshot.js')+';snapshot')
const art = runInNewContext(read('art.js')+';art')
const tribes = new Set(pool.cards.filter(c=>c.gold==null).flatMap(c=>c.r))
const sources = JSON.parse(read('resources/sources.json'))
for(const [name,status,url,kind] of sources) assert(["Creator","Platform"].includes(kind) && name && status && (!url || new URL(url).protocol==='https:'))
const references={
  builds:['战棋小酒馆 · S15 builds','https://niumadiruan.com/zh/comps'],
  patch:['Blizzard · 37.2.2 changes','https://hearthstone.blizzard.com/en-us/news/24323167'],
  season:['Blizzard · S15 rules','https://hearthstone.blizzard.com/en-us/news/24316976/'],
  combat:['Tavern Seer · Positioning','https://tavernseer.com/guides/battlegrounds-positioning'],
  strategy:['HSReplay · Fundamentals (2020)','https://articles.hsreplay.net/2020/04/15/battlegrounds-guide-april-2020/'],
  rules:['Hearthstone Wiki · Rules','https://hearthstone.wiki.gg/wiki/Battlegrounds'],
  freeze:['Blizzard · Freezing spells','https://news.blizzard.com/en-us/article/24008697/28-2-patch-notes']
}
const guides = []
for(const [type,fields] of Object.entries({
  Compositions:['Cards','Type','Difficulty','Pace','Overview','Roles','Board','Timewarps','Enter','Transition','Example','Position','Exit','Refs'],
  Techniques:['Cards','Decision','Example','Limit','Practice','Answer','Refs'],
  Mechanics:['Trigger','Application']
})){
  for(const block of read('knowledge/'+type.toLowerCase()+'.md').split(/^# /m).slice(1)){
    const [title,...lines] = block.trim().split('\n')
    assert(title && !guides.some(g=>g.title===title))
    const body = Object.fromEntries(lines.map(line=>line.split(/: (.*)/)))
    assert.equal(lines.length,fields.length,title)
    assert.deepEqual(Object.keys(body),fields,title)
    assert(Object.values(body).every(Boolean))
    const cards = body.Cards?.split(' | ') || []
    for(const name of cards) assert(pool.cards.some(c=>c.name===name),name)
    let composition
    if(type==='Compositions'){
      const roles=body.Roles.split(' | '),board=body.Board.split(' | '),timewarps=body.Timewarps.split(' | ')
      assert(tribes.has(body.Type)||body.Type==='Menagerie',title)
      assert.equal(roles.length,cards.length,title)
      assert.equal(board.length,7,title)
      assert.equal(timewarps.length,2,title)
      for(const name of timewarps)assert(name.startsWith('Timewarped ')&&art[name],name)
      for(const name of board)assert(pool.cards.some(c=>c.name===name&&c.gold==null)||
        (timewarps.includes(name)&&art[name][1].startsWith('MINION')),name)
      composition={tribe:body.Type,difficulty:body.Difficulty,pace:body.Pace,overview:body.Overview,roles,board,timewarps}
      for(const field of ['Type','Difficulty','Pace','Overview','Roles','Board','Timewarps'])delete body[field]
    }
    const refs=body.Refs?.split(' ')||[]
    for(const key of refs)assert(Object.hasOwn(references,key),title+' · '+key)
    const practice=body.Practice?{question:body.Practice,answer:body.Answer}:null
    for(const field of ['Cards','Refs','Practice','Answer'])delete body[field]
    guides.push({type,title,body,cards,refs,practice,composition})
  }
  assert(guides.some(g=>g.type===type))
}
const heroes=JSON.parse(read('knowledge/heroes.json'))
for(const {name} of pool.heroes){
 const plan=heroes[name]
 assert(plan?.opening && plan.timing && plan.builds.length,name)
 for(const title of plan.builds)assert(guides.some(g=>g.composition&&g.title===title),title)
}
writeFileSync('catalog.js','const catalog = '+JSON.stringify({guides,heroes,sources,references,patch:'37.2.2',date:pool.date.slice(0,10)})+'\n')
