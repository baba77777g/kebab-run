// Pomiar trudności: bot "rozsądny gracz", życia nie kończą gry, liczymy stracone serca na poziom.
// node narzedzia/trudnosc_bot.js plik seedy poziomy (zwykle uruchamia go trudnosc.py)  (TUNE='{"levelCats":..,"levelSpeed":..}' nadpisuje tabele)
const {chromium}=require('playwright');
const f = process.argv[2]||'game_mobile.html';
const SEEDS = (process.argv[3]||'7').split(',').map(Number);
const LEVELS = (process.argv[4]||'1-26').split(',').flatMap(r=>{ const [a,b]=r.split('-').map(Number); const o=[]; for(let i=a;i<=(b||a);i++) if(i!==16) o.push(i); return o; });
const TUNE = process.env.TUNE ? JSON.parse(process.env.TUNE) : null;
(async()=>{const b=await chromium.launch(); const all={};
 for (const seed of SEEDS){
  const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(s0=>{window.requestAnimationFrame=()=>0; let s=s0; Math.random=()=>{s=(s*16807)%2147483647; return s/2147483647;};}, seed);
  await p.goto('file://'+require('path').resolve(__dirname,'..',f)); await p.waitForTimeout(1000);
  all[seed] = await p.evaluate(([LEVELS,TUNE])=>{
   introSeen=true; canvasXY=e=>[e.x,e.y];
   if (TUNE) Object.assign(CONFIG, TUNE);
   const out={};
   const live=c=>!c.dead && !c.flying && !(c.stunT>0) && !c.nipRoll && !c.bub;
   const nearestCat=()=>{ let t=null,bd=1e9; for(const c of cats){ if(!live(c)) continue; const d=Math.hypot(c.x-player.x,c.y-player.y); if(d<bd){bd=d;t=c;} } return [t,bd]; };
   const nearestOf=a=>{ let t=null,bd=1e9; for(const i of a){ const d=Math.hypot(i.x-player.x,i.y-player.y); if(d<bd){bd=d;t=i;} } return t; };
   const solidTiles=()=>{ const a=[]; for(let y=1;y<H-1;y++) for(let x=1;x<W-1;x++) if(solid[y][x]) a.push({x:x*T+T/2,y:y*T+T/2}); return a; };
   function goal(){
     if (zone) return zone;
     if (cz) return cz;
     if (ruinMode() && ru.phase!=="collect") return null;
     if (milkMode() && (ml.phase==="raft" || ml.phase==="fill")) return null;
     if (bonus) return bonus;
     if (gRat && Math.hypot(gRat.x-player.x,gRat.y-player.y)<90) return gRat;
     if (spearMode() && hotT>0){ const t=nearestOf(solidTiles()); if(t) return t; }
     if (spearMode() && ember) return ember;
     if (!balloonMode() && ball && playT<atkAt()){ let best=null,bd=1e9; for(const t of solidTiles()){ const d=Math.hypot(t.x-ball.x,t.y-ball.y); if(d<bd){bd=d;best=t;} } if (best) return {x:W*T-best.x, y:H*T-best.y}; }
     return nearestOf(items);
   }
   let COUR=1;
   function decide(){
     const g=goal(), sp=CONFIG.playerSpeed*(boostT>0?CONFIG.boostMultiplier:1), cs=cats.filter(live);
     let best=[0,0], bs=-1e9;
     for (let k=0;k<=16;k++){
       const stay=k===16, a=k*Math.PI/8; let minD=1e9, bad=0;
       for (const h of [0.12,0.3,0.55,0.85]){
         const px= stay?player.x:player.x+Math.cos(a)*sp*h, py= stay?player.y:player.y+Math.sin(a)*sp*h;
         if (blocked(px,py,5)) { bad += h<0.2 ? 400 : 40/h; continue; }
         for (const c of cs){
           let cx,cy;
           if (c.leapT>0){ const tt=Math.min(h,c.leapT); cx=c.x+Math.cos(c.la)*CONFIG.leapSpeed*tt; cy=c.y+Math.sin(c.la)*CONFIG.leapSpeed*tt; }
           else { const v=Math.min(c.sp*CONFIG.catSpeedMul,CONFIG.catMaxSpeed)*(c.tiredT>0?0.3:1); const dd=Math.hypot(px-c.x,py-c.y), m=Math.min(dd,v*h), ca=Math.atan2(py-c.y,px-c.x); cx=c.x+Math.cos(ca)*m; cy=c.y+Math.sin(ca)*m; }
           minD=Math.min(minD, Math.hypot(px-cx,py-cy)+h*6);
         }
         const ex=Math.min(px-T,W*T-T-px), ey=Math.min(py-T,H*T-T-py); bad += Math.max(0,24-ex)*0.6+Math.max(0,24-ey)*0.6;
       }
       let sc=Math.min(minD,70)*3-bad;
       if (g){ const gx=g.x-player.x, gy=g.y-player.y, gd=Math.hypot(gx,gy)||1; const w=(zone&&g===zone)?200:(minD>40?60:20)*COUR; sc += stay?0:((Math.cos(a)*gx+Math.sin(a)*gy)/gd)*w; }
       if (sc>bs){ bs=sc; best=stay?[0,0]:[Math.cos(a),Math.sin(a)]; }
     }
     // kot siedzi na kapibarze: uciekaj prosto od kotów
     let rx=0, ry=0, close=false; for (const c of cs){ const d=Math.hypot(player.x-c.x,player.y-c.y); if (d<14){ close=true; } if (d<40){ rx+=(player.x-c.x)/(d+1); ry+=(player.y-c.y)/(d+1); } }
     if (close){ rx += (W*T/2-player.x)*0.004; ry += (H*T/2-player.y)*0.004; const n=Math.hypot(rx,ry); if (n>0 && !blocked(player.x+rx/n*6, player.y+ry/n*6, 5)) best=[rx/n, ry/n]; }
     return best;
   }
   let cur=[0,0];
   dirInput=()=>[cur[0],cur[1],true];
   const prog=()=>[items.map(i=>i.x|0).join(), growCnt, chainN, typeof roofGot!=='undefined'?roofGot:0, milkMode()?ml.clogs+'/'+ml.ammo+'/'+ml.hits:'', ruinMode()?ru.scraps:'', treesLeft()].join('|');
   for (const L of LEVELS){
     reset(); if (L>1){ level=L-1; nextLevelNow(); } trans=null; state="play"; lvlMoved=true;
     lives=50; let hits=0, t=0, cd=0, lastProg=0, pk='', done=false;
     const L26 = L===CONFIG.maxLevel;
     while (t<60*300){
       t++; tAcc+=1/60;
       const k=prog(); if (k!==pk){ pk=k; lastProg=playT; } COUR=1+Math.min(4, Math.max(0,(playT-lastProg)-6)/6);
       if (t%9===0){ cur=decide(); const [c,d]=nearestCat(); if (c && d<28 && boostCD<=0) tryBoost(); }
       const lb=lives, pt=playT; update(1/60); bannerT=Math.max(0,bannerT-1/60);
       if (lives<lb) hits+=lb-lives;
       lives=50; if (state!=="play" && !trans) state="play";
       if (trans || level!==L || (L26 && playT<pt-1)){ done=true; break; }
       cd-=1/60;
       const canThrow=(balloonMode() && chainN>0) || (milkMode() && (ml.phase==="shoot"||ml.phase==="raft"));
       if (canThrow && cd<=0 && spearMode() && sw && sw.k<2 && sw.t>=1 && chainN>0){ throwAt({x:sw.x,y:sw.y}); cd=0.45; } else if (canThrow && cd<=0){ const [c,d]=nearestCat(); const lim=playT>=atkAt()||milkMode()?110:55; if (c && d<lim){ throwAt({x:c.x+(Math.random()-0.5)*16,y:c.y+(Math.random()-0.5)*16}); cd=playT>=atkAt()||milkMode()?0.45:0.9; } }
       if (catnipHeld>0){ const [c]=nearestCat(); if(c) throwAt({x:c.x,y:c.y}); }
     }
     out[L]={h:hits, s:Math.round(t/60), ok:done}; if(!done) out[L].st=(milkMode()?'mleko '+ml.phase+' laczki '+ml.clogs+' amunicja '+ml.ammo+' trafienia '+ml.hits:ruinMode()?'ruiny '+ru.phase+' skrawki '+ru.scraps+' t '+ru.t.toFixed(0)+' fleeT '+ru.fleeT.toFixed(0)+' waitTap '+ru.waitTap+' yarns '+ru.yarns.length+' ending '+ru.ending:'')+' playT '+playT.toFixed(0)+' koty '+cats.length+' items '+items.length;
   }
   return out;
  }, [LEVELS, TUNE]);
  if (errs.length) console.error('BŁĘDY', f, seed, errs.slice(0,3));
  await p.close();
 }
 console.log(JSON.stringify(all));
 await b.close();})();
