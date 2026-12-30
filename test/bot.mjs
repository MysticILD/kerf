import { loadMap } from './replay-run.js'; import { Game } from '../src/core/game.js'; import { Bot } from '../src/core/bot.js'; import { halfJump } from '../src/core/chart.js';
const R='/home/user/ref/SimSaber/';
for (const [m,ds] of [['2b69a (As It Was - Taddus)',['Easy','Normal','Hard']],['testData/Bang/map',['Easy','Normal','Hard','Expert','ExpertPlus']],['testData/motion/map',['Easy','Hard','Expert','ExpertPlus']]]) for (const n of ds) for (const hz of [72,90,120]) {
  const {info,d,chart}=loadMap(R+m,'Standard',n); const g=new Game(chart,{njs:d.njs,half:halfJump(d.njs,info.bpm,d.offset),height:1.8,noFail:true}); const b=new Bot(chart,1.8);
  const why={}; for(let t=-1;t<chart.last+1;t+=1/hz){ g.step(t,[b.pose(0,t),b.pose(1,t)],b.head,t); for(const e of g.events) if(e.type==='bad') why[e.why]=(why[e.why]||0)+1; g.events.length=0;} g.finish();
  console.log(m.slice(0,14),n,hz,'njs',d.njs,'n',chart.counts.notes,JSON.stringify([g.tally.cut,g.tally.bad,g.tally.miss,g.tally.bomb,g.tally.wall]),(g.percent*100).toFixed(1)+'%','combo',g.maxCombo,JSON.stringify(why));
}
