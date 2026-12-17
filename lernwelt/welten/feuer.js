// Klasse 5 · Fire Island – Stadt auf Felssäulen im Lavameer (nach Seáns Vorlagebild):
// vorne der große Kuppelpalast (Grammar), links der Kuppelturm (Vocabulary), rechts der Turm mit Spitztürmchen (Country & people),
// dahinter die gotische Burg vor dem Vulkan, Brücken zwischen den Säulen, Lavafälle, schwebende Inseln mit Rauch, Drache, Menschen und Orks.
import { dragon, person } from "./tiere.js";
import { fiend, lavaSerpent } from "./meer.js";
export function build(A){
  const { rand, fbm, pick, set, get, fill, walls, disk, ring, cyl, ball, cone, line, topAt, tex, P, noise, stripes, bricks, rings, planks } = A;
  const T = {
    rock: noise(["#2A2224","#33292A","#241C1E","#3C302E","#2E2526"], 8, ["#4A3A36"]),
    rock2: noise(["#3A2E2C","#45383A","#30262A","#4E4040"], 6, ["#5A4844"]),
    basaltS: stripes(["#3E3A40","#35323A","#46424A","#3A363E"], true, "#2A2830"),
    basaltT: rings(["#46424A","#3A363E","#4E4A52","#34303A"]),
    magma: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++) P(g,x,y,pick(["#3A100A","#4A160C","#300C08"]));
      for(let k=0;k<5;k++){ let x=Math.floor(rand()*16), y=Math.floor(rand()*16); for(let s=0;s<9;s++){ P(g,x,y,pick(["#FF7A1A","#FFA030","#FF5A10"])); x=(x+(rand()<.5?1:15))%16; y=(y+(rand()<.5?1:0))%16; } } }),
    lava: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const v=Math.sin(x*.9+y*.35)+Math.sin(y*.8-x*.3)+rand()*.6; P(g,x,y, v>1.2?"#FFE06A":v>.3?"#FFA82A":v>-.6?"#FF6A0A":"#E0480A"); } }),
    lavaSea: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const v=Math.sin(x*.7+y*.45)+Math.sin(y*.9-x*.4)+rand()*.5; P(g,x,y, v>1.5?"#FFB02E":v>.9?"#F0600E":v>0?"#8A2408":"#4A1006"); } }),
    stone: bricks(["#4A3C38","#544440","#42363A","#5A4A44"], "#241A1A", 4, 8),
    stoneD: bricks(["#3A302E","#443836","#342A2A"], "#1A1212", 4, 8),
    trim: tex(g=>{ for(let y=0;y<16;y++) for(let x=0;x<16;x++){ const e=y<2||y>13; P(g,x,y, e?"#2A1E1C":(x%4===0?"#5A4844":"#6A5650")); } }),
    slate: tex(g=>{ for(let y=0;y<16;y++) for(let x=0;x<16;x++){ const r=Math.floor(y/3), off=(r%2)*2; P(g,x,y, y%3===2 ? "#141418" : ((x+off)%4===0 ? "#24242C" : pick(["#2E2E38","#34343E","#2A2A32"]))); } }),
    dome: tex(g=>{ for(let y=0;y<16;y++) for(let x=0;x<16;x++) P(g,x,y, x%5===0 ? "#4A4A56" : pick(["#24242E","#2A2A34","#20202A"])); }),
    gold: noise(["#E8B040","#FFD060","#D89A30","#F5C24A"]),
    win: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const arch = y<6 && Math.hypot(x-7.5,6-y)>5.6; const fr = arch || x<2||x>13||y>13||x===7||x===8||y===9; P(g,x,y, fr?"#2A1E1C":pick(["#FFC05A","#FFD27A","#FFB040","#FFCA6A"])); } }),
    winS: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const fr = x<4||x>11||y<3||y>12||y===7; P(g,x,y, fr?"#3A2C28":pick(["#FFB848","#FFD27A"])); } }),
    door: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const v=y/16; P(g,x,y, rand()<.08 ? "#FFF0C0" : v<.3?"#FFE2A0":v<.7?"#FFC060":"#F09A30"); } }),
    glow: noise(["#FFD27A","#FFB84A","#FFE6A8","#F0A030"], 10, ["#A8642A"]),
    wood: planks(["#5A3A26","#6A4630","#4E3220"], "#2A1A10"), beam: stripes(["#3A2618","#45301E","#2E1E12"], true),
    iron: noise(["#2A2A30","#34343A","#24242A"]),
    rail: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++) P(g,x,y,(y<3||x%5===0)?"#2A2A30":"rgba(0,0,0,0)"); }),
    banner: noise(["#9A1E14","#AA2618","#8A1A10"]),
    winV: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const arch = y<6 && Math.hypot(x-7.5,6-y)>5.6; const fr = arch || x<2||x>13||y>13||x===7||x===8||y===9; P(g,x,y, fr?"#2A1E1C":pick(["#C890FF","#E0B0FF","#B070FF","#D8A0FF"])); } }),
    winR: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const arch = y<6 && Math.hypot(x-7.5,6-y)>5.6; const fr = arch || x<2||x>13||y>13||x===7||x===8||y===9; P(g,x,y, fr?"#2A1E1C":pick(["#FF7A8A","#FF9AA6","#FF5A70","#FFB0B8"])); } }),
    copper: tex(g=>{ for(let y=0;y<16;y++) for(let x=0;x<16;x++) P(g,x,y, x%4===0 ? "#5A1A1A" : pick(["#8A2A22","#9A3428","#7A2018"])); }),
    goldDome: tex(g=>{ for(let y=0;y<16;y++) for(let x=0;x<16;x++) P(g,x,y, x%4===0 ? "#8A5A18" : pick(["#D8A030","#E8B840","#C89028"])); }),
    shelf: tex(g=>{ for(let y=0;y<16;y++) for(let x=0;x<16;x++){ const band=y<2||y>13||y===7||y===8; P(g,x,y, band?pick(["#4A2A1A","#5A3420"]):(x%3===2?"#1A0E08":["#C8413A","#3E63DD","#E9A81C","#3FA34D","#7C5CFF"][((x/3|0)+(y>8?2:0))%5])); } }),
    crystal: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const d=(x+y)%6; P(g,x,y, d===0?"#FFE0F0":d<3?"#FF6AA0":"#C0306A"); } }),
    stem: stripes(["#5A1E36","#6E2644","#4A162C","#7A3050"], true, "#3A1022"), wart: noise(["#8A0E14","#A0161C","#740A10","#B0242A","#960F18"]),
    tentR: tex(g=>{ for(let y=0;y<16;y++) for(let x=0;x<16;x++) P(g,x,y, (Math.floor(x/4)%2) ? "#F2EBE2" : "#C8302A"); }),
    tentY: tex(g=>{ for(let y=0;y<16;y++) for(let x=0;x<16;x++) P(g,x,y, (Math.floor(x/4)%2) ? "#F2EBE2" : "#E8A81C"); }),
    clock: tex(g=>{ for(let x=0;x<16;x++) for(let y=0;y<16;y++){ const d=Math.hypot(x-7.5,y-7.5); P(g,x,y, d>7.4?"rgba(0,0,0,0)": d>6.3?"#C89028":(Math.abs(x-7.5)<.8&&y<8&&y>2)||(Math.abs(y-7.5)<.8&&x>7&&x<12)?"#1A1A1A":"#FFF2D0"); } })
  };
  const blocks = {
    rock:{side:T.rock}, rock2:{side:T.rock2}, basalt:{side:T.basaltS, top:T.basaltT}, magma:{side:T.magma, em:.9},
    lava:{side:T.lava, em:1.3, anim:[.11,.07]}, lavaFall:{side:T.lava, em:1.45, anim:[0,-.5], soft:true},
    stone:{side:T.stone}, stoneD:{side:T.stoneD}, trim:{side:T.trim, top:T.stoneD}, slate:{side:T.slate}, dome:{side:T.dome},
    gold:{side:T.gold, em:.35}, win:{side:T.win, em:1.05}, winS:{side:T.winS, em:.95}, door:{side:T.door, em:.85},
    glow:{side:T.glow, em:1.3}, lamp:{side:T.glow, em:1.5, halo:[0xFFA040,3.2,.55]}, wood:{side:T.wood}, beam:{side:T.beam, top:T.wood},
    iron:{side:T.iron}, rail:{side:T.rail, alpha:.98, cross:true}, banner:{side:T.banner},
    winV:{side:T.winV, em:1.1}, winR:{side:T.winR, em:1.05}, copper:{side:T.copper}, goldDome:{side:T.goldDome, em:.25}, shelf:{side:T.shelf, em:.25},
    crystal:{side:T.crystal, em:1.2, halo:[0xFF5A9A,3,.5]}, stem:{side:T.stem}, wart:{side:T.wart}, tentR:{side:T.tentR}, tentY:{side:T.tentY}, clock:{side:T.clock, em:.5, alpha:.99},
    vlamp:{side:T.glow, em:1.5, halo:[0xB070FF,3.4,.6]}, ylamp:{side:T.glow, em:1.5, halo:[0xFFD040,3.6,.6]}
  };
  const F = A.fine, fs = (x,y,z,t) => F.set(Math.round(x*2),Math.round(y*2),Math.round(z*2),t);
  const W=120, D=96, SEA=0;

  // ---------- Felssäulen ----------
  // Säule: unten schmaler, oben breit wie ein Tafelberg, mit Glutadern und einem Lavafall
  const pillar = (cx,cz,top,r,o={}) => { const bot = o.bot ?? SEA-2;
    for(let y=bot; y<top; y++){ const t=(y-bot)/(top-bot), rr = r*(o.taper ?? (.62+.38*Math.pow(t,.7)));
      for(let x=Math.floor(cx-rr-3); x<=cx+rr+3; x++) for(let z=Math.floor(cz-rr-3); z<=cz+rr+3; z++){
        const a=Math.atan2(z-cz,x-cx), wob = 1 + .18*Math.sin(a*5+cx) + .12*Math.sin(a*11+y*.35+cz) + (fbm(x*.2+y*.07,z*.2)-.5)*.35;
        const d=Math.hypot(x-cx,z-cz); if(d<=rr*wob){ const edge = d>rr*wob-1.3; set(x,y,z, edge && rand()<.05 ? "magma" : (y%6===0 && edge ? "rock2" : (rand()<.25?"rock2":"rock"))); } } }
    // Plattform oben
    for(let x=Math.floor(cx-r-2); x<=cx+r+2; x++) for(let z=Math.floor(cz-r-2); z<=cz+r+2; z++){ if(get(x,top-1,z)) set(x,top-1,z, "stoneD"); }
    // Lavafälle
    for(const [ang, w] of (o.falls||[])){ const fx = Math.round(cx + Math.cos(ang)*(r+.6)), fz = Math.round(cz + Math.sin(ang)*(r+.6));
      for(let y=SEA; y<top-(o.fallDrop??3); y++) for(let k=0;k<w;k++){ const xx=fx+Math.round(-Math.sin(ang)*k), zz=fz+Math.round(Math.cos(ang)*k);
        // an der Wand entlang nach außen schieben, bis Luft ist
        let px=xx, pz=zz; for(let s=0;s<4 && get(px,y,pz) && get(px,y,pz)!=="lavaFall"; s++){ px=Math.round(px+Math.cos(ang)); pz=Math.round(pz+Math.sin(ang)); } set(px,y,pz,"lavaFall"); }
      fallFoot.push([fx,fz]); } };
  const fallFoot = [];

  // ---------- Bausteine ----------
  const windowsRing = (cx,y,cz,r,step=2,wt="win") => { for(let x=Math.floor(cx-r-1);x<=cx+r+1;x++) for(let z=Math.floor(cz-r-1);z<=cz+r+1;z++){ const d=Math.hypot(x-cx,z-cz); if(d<=r+.3 && d>r-.7){ const a=Math.atan2(z-cz,x-cx); if(Math.round(a*r/step*1.0)%2===0){ set(x,y,z,wt); set(x,y+1,z,wt); } } } };
  const towerRound = (cx,y0,cz,r,h,o={}) => { for(let y=y0;y<y0+h;y++) ring(cx,y,cz,r,(xx,yy)=> (yy-y0)%5===4 ? "trim" : "stone");
      for(let y=y0+1;y<y0+h-1;y+=5) windowsRing(cx,y,cz,r,o.wstep||2,o.win||"win");
      disk(cx,y0+h-1,cz,r,"stoneD"); return y0+h; };
  // Kuppel aus Blöcken, mit Rippen und Laterne
  const domeAt = (cx,y0,cz,r,o={}) => { const rib = o.ribs ?? 8;
    for(let yy=0; yy<=r; yy++){ const rr = Math.sqrt(Math.max(0,r*r-yy*yy))*(o.squash||1);
      for(let x=Math.floor(cx-rr-1);x<=cx+rr+1;x++) for(let z=Math.floor(cz-rr-1);z<=cz+rr+1;z++){ const d=Math.hypot(x-cx,z-cz); if(d<=rr+.3 && d>rr-1.3){ const a=Math.atan2(z-cz,x-cx); set(x,y0+yy,z, yy===0 ? "trim" : (Math.abs(Math.sin(a*rib/2))<.05 && yy>1 && yy<r-1 ? (o.rib||"trim") : (o.mat||"dome"))); } } }
    const ty = y0 + Math.round(r*(o.squash||1)) + 1;
    // Laterne obendrauf
    if(o.lantern!==false){ for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]) set(cx+a,ty,cz+b,o.win||"win"); set(cx,ty,cz,"glow"); set(cx,ty+1,cz,o.mat||"dome"); set(cx,ty+2,cz,"gold"); fs(cx,ty+3,cz,"gold"); fs(cx,ty+3.5,cz,o.lamp||"lamp"); return ty+4; }
    return ty; };
  // Spitzturm (gotisch): quadratischer Schaft, spitzer Helm
  const spire = (cx,y0,cz,s,h,helm) => { for(let y=y0;y<y0+h;y++) for(let a=-s;a<=s;a++) for(let b=-s;b<=s;b++){ if(Math.abs(a)!==s&&Math.abs(b)!==s) continue; const c=Math.abs(a)===s&&Math.abs(b)===s;
      set(cx+a,y,cz+b, c ? "stoneD" : ((y-y0)%4===2 && (a===0||b===0) ? "winS" : "stone")); }
    for(let k=0;k<helm;k++){ const rr = Math.max(0, s+1 - k*(s+1)/helm); for(let a=-Math.ceil(rr);a<=Math.ceil(rr);a++) for(let b=-Math.ceil(rr);b<=Math.ceil(rr);b++) if(Math.max(Math.abs(a),Math.abs(b))<=rr+.2 && (Math.max(Math.abs(a),Math.abs(b))>rr-1)) set(cx+a,y0+h+k,cz+b,"slate"); }
    set(cx,y0+h+helm,cz,"gold"); return y0+h+helm; };
  // Mehrgeschossiger Bau mit Arkadenfenstern, Gesimsen und Satteldach
  const hall = (x0,y0,z0,w,d,fl,o={}) => { const x1=x0+w-1, z1=z0+d-1, fh=o.fh||4;
    for(let f=0; f<fl; f++){ const y=y0+f*fh;
      for(let yy=y; yy<y+fh; yy++) for(let x=x0;x<=x1;x++) for(let z=z0;z<=z1;z++){ if(x!==x0&&x!==x1&&z!==z0&&z!==z1) continue;
        const corner=(x===x0||x===x1)&&(z===z0||z===z1), band=yy===y+fh-1;
        let t = corner ? "stoneD" : band ? "trim" : "stone";
        if(!corner && !band && yy>y && yy<y+fh-1){ const along = (z===z0||z===z1) ? x-x0 : z-z0; if(along%3!==0) t = (o.win && f===fl-1) ? o.win : "win"; }
        set(x,yy,z,t); }
      // Balkon-Gesims
      if(f>0) for(let x=x0-1;x<=x1+1;x++){ set(x,y-1,z1+1,"trim"); if(x%2===0) fs(x+.25,y-.25,z1+1.25,"iron"); } }
    const yt=y0+fl*fh; fill(x0,yt-1,z0,x1,yt-1,z1,"stoneD");
    if(o.roof!==false){ const half=Math.ceil(d/2); for(let k=0;k<=half;k++){ for(let x=x0-1;x<=x1+1;x++){ set(x,yt+k,z0-1+k,"slate"); set(x,yt+k,z1+1-k,"slate"); } for(const x of [x0-1,x1+1]) for(let z=z0+k;z<=z1-k;z++) set(x,yt+k,z,"stone"); }
      // Gauben
      for(let x=x0+2;x<x1-1;x+=4){ set(x,yt+1,z1,"winS"); set(x,yt+2,z1-1,"slate"); } }
    return yt; };
  const door = (x,y,z,dz=1) => { set(x,y,z,"door"); set(x,y+1,z,"door"); set(x+1,y,z,"door"); set(x+1,y+1,z,"door"); fs(x+.5,y+2.25,z+dz*.75,"gold"); };
  const lantern = (x,y,z) => { fill(x,y,z,x,y+2,z,"iron"); set(x,y+3,z,"lamp"); };
  const banner = (x,y,z,h) => { for(let k=0;k<h;k++) fs(x,y-k*.5,z,"banner"); fs(x,y-h*.5,z,"gold"); };

  const S = {
    grammar:   {x:60, z:52, col:0xB56CFF, ort:"Ember Palace"},
    vocabulary:{x:24, z:60, col:0xFF4A6A, ort:"Dome Library"},
    country:   {x:98, z:58, col:0xFFE14A, ort:"Ember Market Tower"},
    lesson:    {x:60, z:-6, col:0xFF7A1A, ort:"Lava Trail · Volcano Cathedral"},   // Lernpfad: die Kathedrale vor dem Vulkan (nur sichtbar, wenn freigegeben)
    exam:      {x:5, z:91, r:6, col:0xFFC24A, ort:"Ember Huts · Exam Prep", top:[5, 26, 91], base:12, lift:2, cam:{pos:[29,30,141], look:[7,14,91]}}   // Exam Prep (KA-Vorbereitung): die Holzhütten auf der Felskante
  };

  // ---------- Grammar: großer Kuppelpalast (Gold-Violett) ----------
  { const {x,z}=S.grammar, top=26; pillar(x,z,top,14,{falls:[[Math.PI/2+.25,3],[Math.PI*.15,2],[Math.PI*.85,2]]});
    const y=top; fill(x-12,y-1,z-10,x+12,y-1,z+11,"stoneD");
    hall(x-12,y,z-7,8,11,3,{win:"winV"}); hall(x+5,y,z-7,8,11,3,{win:"winV"});          // Flügel, 3 Geschosse
    const yt = hall(x-5,y,z-8,11,13,4,{roof:false, win:"winV"});                           // Mittelbau, 4 Geschosse
    for(let k=0;k<3;k++) fill(x-3,y-1,z+5+k,x+3,y-1,z+5+k,"stoneD");
    door(x-1,y,z+4); for(const a of [-3,3]){ fill(x+a,y,z+5,x+a,y+3,z+5,"trim"); set(x+a,y+4,z+5,"vlamp"); }
    // Balkone rund um den Mittelbau
    for(const yy of [y+4,y+8,y+12]) for(let a=-6;a<=6;a++){ set(x+a,yy-1,z+5,"trim"); fs(x+a,yy+.25,z+5.75,"iron"); }
    const ty = towerRound(x,yt,z-1.5,4.5,6,{wstep:1.3, win:"winV"}); S.grammar.top=[x, domeAt(x,ty,z-1.5,6,{ribs:12, rib:"gold", win:"winV", lamp:"vlamp"}), z-1.5];
    for(const [a,b] of [[-5,-8],[5,-8],[-5,4],[5,4]]){ const t2 = towerRound(x+a,yt,z+b,1.6,4,{wstep:3, win:"winV"}); domeAt(x+a,t2,z+b,2,{ribs:4, lamp:"vlamp"}); }
    for(const a of [-8,8]) spire(x+a,y+12+3,z-2,1,5,6);
    for(const a of [-10,-6,6,10]) banner(x+a,y+9,z+4.75,8);
    for(const [a,b] of [[-11,9],[11,9],[-6,10],[6,10]]) { fill(x+a,y,z+b,x+a,y+2,z+b,"iron"); set(x+a,y+3,z+b,"vlamp"); }
    S.grammar.base=y; S.grammar.lift=1; S.grammar.cam={pos:[x+20,y+22,z+84], look:[x+15,y+16,z-2]}; }

  // ---------- Vocabulary: schlanker Bibliotheksturm mit Kupferkuppel, rosa Kristallen und Purpurpilzen ----------
  { const {x,z}=S.vocabulary, top=26; pillar(x,z,top,8,{falls:[[Math.PI/2-.2,2]]});
    const y=top; ring(x,y,z,7.5,"trim");
    // Riesenpilze am Rand der Säule
    const fungus = (fx,fy,fz,hh,r) => { fill(fx,fy,fz,fx,fy+hh,fz,"stem"); for(let a=-r;a<=r;a++) for(let b=-r;b<=r;b++){ const d=Math.hypot(a,b); if(d<=r+.3){ set(fx+a,fy+hh+1,fz+b,"wart"); if(d<r-.8) set(fx+a,fy+hh+2,fz+b,"wart"); if(d>r-.8 && rand()<.3) set(fx+a,fy+hh,fz+b,"crystal"); } } };
    fungus(x-6,y,z+3,6,2); fungus(x+6,y,z-4,8,3); fungus(x+5,y,z+5,4,2);
    let t = y;
    for(let k=0;k<3;k++){ for(let yy=t;yy<t+6;yy++) ring(x,yy,z,4.6-k*.5,(xx,y2)=> (y2-t)===5 ? "trim" : ((y2-t)%3===1 ? "shelf" : "stone")); windowsRing(x,t+2,z,4.6-k*.5,1.4,"winR"); t+=6;
      ring(x,t,z,5.8-k*.5,"trim"); for(let a=0;a<18;a++){ const an=a/18*Math.PI*2; fs(x+Math.cos(an)*(6-k*.5),t+.75,z+Math.sin(an)*(6-k*.5),"iron"); } }   // drei Galerien
    S.vocabulary.top=[x, domeAt(x,t,z,4,{ribs:8, mat:"copper", rib:"gold", win:"winR"}), z];
    // schwebende Bücher und Kristalle rund um den Turm
    for(let i=0;i<14;i++){ const an=i/14*Math.PI*2+.3, rr=7+rand()*2, hy=y+6+rand()*14; fs(x+Math.cos(an)*rr,hy,z+Math.sin(an)*rr, i%3===0?"crystal":"shelf"); fs(x+Math.cos(an)*rr+.5,hy,z+Math.sin(an)*rr,"shelf"); }
    door(x-1,y,z+5); for(const a of [-3,3]){ fill(x+a,y,z+6,x+a,y+2,z+6,"iron"); set(x+a,y+3,z+6,"crystal"); }
    S.vocabulary.base=y; S.vocabulary.lift=1; S.vocabulary.cam={pos:[x+30,y+20,z+66], look:[x+15,y+14,z]}; }

  // ---------- Country & people: Markt-Turm mit goldener Kuppel, Uhr, Spitztürmen und bunten Zelten ----------
  { const {x,z}=S.country, top=26; pillar(x,z,top,10,{falls:[[Math.PI/2+.35,3]]});
    const y=top; ring(x,y,z,9.5,"trim");
    // quadratischer Turm
    const s0=4; let t=y;
    for(let yy=y;yy<y+16;yy++) for(let a=-s0;a<=s0;a++) for(let b=-s0;b<=s0;b++){ if(Math.abs(a)!==s0&&Math.abs(b)!==s0) continue; const c=Math.abs(a)===s0&&Math.abs(b)===s0;
      set(x+a,yy,z+b, c ? "stoneD" : (yy-y)%4===3 ? "trim" : ((yy-y)%4===1 && (a+b)%2===0 ? "win" : "stone")); }
    t=y+16; fill(x-s0-1,t,z-s0-1,x+s0+1,t,z+s0+1,"trim");
    // Uhr vorne
    for(let u=-1.5;u<=1.5;u+=.5) for(let v=-1.5;v<=1.5;v+=.5){ if(Math.hypot(u,v)<=1.8) fs(x+u,t-3+v,z+s0+.75, Math.hypot(u,v)>1.4 ? "gold" : (Math.abs(u)<.3&&v>=0)||(Math.abs(v)<.3&&u>=0&&u<1.1) ? "iron" : "glow"); }
    for(const [a,b] of [[-s0,-s0],[s0,-s0],[-s0,s0],[s0,s0]]) spire(x+a,t+1,z+b,0,3,6);
    t = towerRound(x,t+1,z,3,5,{wstep:1.2});
    S.country.top=[x, domeAt(x,t,z,3.6,{ribs:8, mat:"goldDome", rib:"trim", lamp:"ylamp"}), z];
    // bunte Marktzelte rund um den Turm
    const tent = (cx,cz,tt) => { for(let hh=0;hh<3;hh++) for(let a=-(2-hh);a<=2-hh;a++) fill(cx+a,y+2+hh,cz-1,cx+a,y+2+hh,cz+1,tt); for(const [a,b] of [[-2,-1],[2,-1],[-2,1],[2,1]]) fill(cx+a,y,cz+b,cx+a,y+1,cz+b,"beam"); fs(cx,y+.25,cz,"gold"); fs(cx+.5,y+.25,cz,"banner"); };
    tent(x-7,z+3,"tentR"); tent(x+7,z+3,"tentY"); tent(x-6,z-6,"tentY"); tent(x+7,z-5,"tentR");
    // Wimpelketten
    for(const [a0,a1] of [[-7,0],[0,7]]) for(let k=0;k<=8;k++){ const fx=x+a0+(a1-a0)*k/8, fy=y+6-Math.sin(k/8*Math.PI)*1.2; fs(fx,fy,z+6.5, k%2?"tentY":"banner"); }
    for(const a of [-4,4]){ fill(x+a,y,z+8,x+a,y+2,z+8,"iron"); set(x+a,y+3,z+8,"ylamp"); }
    S.country.base=y; S.country.lift=1; S.country.cam={pos:[x+2,y+20,z+70], look:[x+15,y+14,z]}; }

  // ---------- Brücken ----------
  // Brücke von a nach b (Deck + Geländer, darunter Bögen/Streben), sanft durchhängend
  const bridge = (a,b,o={}) => { const n=Math.ceil(Math.hypot(b[0]-a[0],b[2]-a[2])), dx=(b[0]-a[0])/n, dz=(b[2]-a[2])/n, nx=-dz, nz=dx, l=Math.hypot(nx,nz); const px=nx/l, pz=nz/l;
    for(let i=0;i<=n;i++){ const t=i/n, sag = o.arch ? -Math.sin(t*Math.PI)*o.arch : 0, x=a[0]+dx*i, z=a[2]+dz*i, y=Math.round(a[1]+(b[1]-a[1])*t - sag);
      for(const s of [-1,0,1]) set(Math.round(x+px*s), y, Math.round(z+pz*s), o.deck||"wood");
      for(const s of [-1.6,1.6]){ fs(x+px*s, y+1, z+pz*s, "iron"); fs(x+px*s, y+1.5, z+pz*s, "iron"); if(i%2===0) fs(x+px*s, y+.5, z+pz*s, "iron"); }
      if(o.truss && i%3===0){ for(let k=1;k<=o.truss;k++) for(const s of [-1,1]) fs(x+px*s*1.2, y-k*.5, z+pz*s*1.2, "iron"); }
      if(i%6===3 && o.lamps!==false) fs(x+px*1.6, y+2, z+pz*1.6, "lamp"); } };
  const BR = { r:[[S.grammar.x+12,25,S.grammar.z+4],[S.country.x-9,25,S.country.z+4]], l:[[S.vocabulary.x+8,25,S.vocabulary.z+2],[S.grammar.x-12,25,S.grammar.z+5]], f:[[6,11,90],[S.grammar.x-10,25,S.grammar.z+10]] };
  bridge(...BR.r,{truss:5}); bridge(...BR.l,{truss:4}); bridge(...BR.f,{truss:5});
  // Bogen unter den Brücken
  for(const k of ["r","l"]){ const [a,b]=BR[k]; for(let i=0;i<=20;i++){ const t=i/20, x=a[0]+(b[0]-a[0])*t, z=a[2]+(b[2]-a[2])*t, dy=Math.round(Math.sin(t*Math.PI)*5); for(let y=a[1]-6; y<a[1]-6+dy; y++) if(Math.abs(t-.5)<.46) set(Math.round(x),y,Math.round(z),"stoneD"); } }

  // ---------- Vordergrund: Felskante mit Holzhütten (links), Felsen (rechts) ----------
  const ledge = (cx,cz,top,r) => { for(let y=SEA-2;y<top;y++){ const rr=r*(.8+.2*(y-SEA)/(top-SEA)); for(let x=Math.floor(cx-rr-2);x<=cx+rr+2;x++) for(let z=Math.floor(cz-rr-2);z<=cz+rr+2;z++){ const a=Math.atan2(z-cz,x-cx); if(Math.hypot(x-cx,z-cz)<=rr*(1+.2*Math.sin(a*4+y*.3))) set(x,y,z, rand()<.3?"rock2":"rock"); } } };
  ledge(4,92,12,10); ledge(118,90,10,9); ledge(-6,74,16,7);
  const crag = (cx,cz,h,r) => { for(let y=SEA-2;y<h;y++){ const t=(y-SEA)/(h-SEA), rr=r*(1-t*.75); for(let x=Math.floor(cx-rr-2);x<=cx+rr+2;x++) for(let z=Math.floor(cz-rr-2);z<=cz+rr+2;z++){ const an=Math.atan2(z-cz,x-cx); if(Math.hypot(x-cx,z-cz)<=rr*(1+.25*Math.sin(an*3+y*.4+cx))) set(x,y,z, rand()<.04?"magma":rand()<.3?"rock2":"rock"); } } };
  crag(-14,104,26,9); crag(134,102,30,10); crag(126,86,18,6); crag(-18,90,20,6);
  const hut = (x0,y,z0,w,d) => { for(let yy=y;yy<y+4;yy++) for(let x=x0;x<x0+w;x++) for(let z=z0;z<z0+d;z++){ if(x!==x0&&x!==x0+w-1&&z!==z0&&z!==z0+d-1) continue; const c=(x===x0||x===x0+w-1)&&(z===z0||z===z0+d-1); set(x,yy,z, c?"beam":(yy===y+2&&(x+z)%3===0?"winS":"wood")); }
    const half=Math.ceil(d/2)+1; for(let k=0;k<half;k++) for(let x=x0-1;x<=x0+w;x++){ set(x,y+4+k,z0-1+k,"slate"); set(x,y+4+k,z0+d-k,"slate"); } set(x0+1,y,z0+d-1,"door"); set(x0+1,y+1,z0+d-1,"door"); };
  hut(-2,12,88,6,5); hut(6,12,94,5,4);
  lantern(9,12,90);
  // Exam Prep: Fahnenmast mit goldenem Banner bei den Hütten
  fill(12,12,91,12,22,91,"iron"); banner(12.75,22,91,6); banner(13.25,22,91,6);

  // ---------- Burg vor dem Vulkan (Kulisse) ----------
  { const x=60, z=-6, top=50; pillar(x,z,top,22,{taper:1, falls:[[Math.PI/2-.6,2],[Math.PI/2+.7,2]], fallDrop:2});
    const y=top;
    S.lesson.top=[x, y+36, z-2]; S.lesson.base=y; S.lesson.lift=2; S.lesson.cam={pos:[x+26,y+30,z+84], look:[x+14,y+18,z-2]};
    // Kathedrale: langes Schiff mit Strebepfeilern, Querhaus, Fassade mit Rosette, viele Spitztürme
    hall(x-6,y,z-8,13,16,3,{fh:5});
    for(let k=-6;k<=6;k+=3) for(const s of [-1,1]){ const sx=x+s*8; fill(sx,y,z+k,sx,y+10,z+k,"stoneD"); spire(sx,y+11,z+k,0,1,3); }
    spire(x-5,y+15,z+6,2,14,12); spire(x+5,y+15,z+6,2,14,12);                  // Westtürme
    spire(x,y+15,z-2,2,20,16);                                                  // Vierungsturm
    for(const [a,b,h] of [[-12,0,16],[12,0,16],[-16,-8,12],[16,-8,12],[-10,10,10],[10,10,10],[-18,6,9],[18,6,9],[-6,-10,14],[6,-10,14]]) spire(x+a,y,z+b,1,h,6);
    // Rosette in der Fassade
    for(let a=-3;a<=3;a++) for(let b=-3;b<=3;b++){ const d=Math.hypot(a,b); if(d<=3.2) set(x+a,y+11+b,z+8, d>2.4 ? "gold" : (Math.abs(a)===Math.abs(b)||a===0||b===0) ? "stoneD" : "win"); }
    door(x-1,y,z+8); fill(x-1,y,z+8,x+1,y+3,z+8,"door");
    // Mauerring mit Türmen
    for(let a=0;a<48;a++){ const an=a/48*Math.PI*2, wx=Math.round(x+Math.cos(an)*19), wz=Math.round(z+Math.sin(an)*12); if(wz>z+10) continue; fill(wx,y,wz,wx,y+4,wz,"stoneD"); if(a%2===0) set(wx,y+5,wz,"stoneD"); }
    S.castleTop=[x,y+29,z-2]; }
  // Häuser mit Lichtern rund um die Burg (wie im Bild: die Stadt zieht sich den Hang hinauf)
  { const cx=60, cz=-6, y=50; const house = (hx,hz,w,d,fl) => { if(get(hx,y,hz)||get(hx+w-1,y,hz+d-1)) return; hall(hx,y,hz,w,d,fl,{}); };
    for(const [hx,hz,w,d,fl] of [[38,4,5,4,2],[44,10,5,4,2],[73,4,5,4,2],[69,10,5,4,1],[36,-10,4,5,3],[80,-10,4,5,3],[46,-16,5,4,2],[70,-18,5,4,2],[40,-2,4,4,1],[78,-2,4,4,2]]) house(hx,hz,w,d,fl);
    for(let k=0;k<26;k++){ const an=k/26*Math.PI*2, lx=Math.round(cx+Math.cos(an)*20), lz=Math.round(cz+Math.sin(an)*13); if(get(lx,y-1,lz) && !get(lx,y,lz)){ set(lx,y,lz,"iron"); set(lx,y+1,lz,"lamp"); } } }
  // Säulen mit Bauten im Mittelgrund links und rechts, mit Brücken zur Burg
  { pillar(14,10,40,8,{falls:[[Math.PI/2,2]]}); const t1=hall(9,40,6,10,8,3,{}); spire(14,t1+2,10,1,3,6); domeAt(10,40+12,6,2,{ribs:4});
    pillar(108,8,38,8,{falls:[[Math.PI/2+.3,2]]}); const t2=towerRound(108,38,8,4,11,{wstep:1.6}); domeAt(108,t2,8,4.5,{ribs:8});
    bridge([22,39,10],[39,49,0],{truss:4, lamps:true}); bridge([99,37,8],[81,49,0],{truss:4, lamps:true}); }

  // ---------- weitere Säulen mit Bauten an den Seiten ----------
  { pillar(-8,40,30,7,{falls:[[Math.PI/2,2]]}); const t=towerRound(-8,30,40,4,9,{wstep:1.6}); domeAt(-8,t,40,4.2,{ribs:6});
    pillar(128,36,28,7,{falls:[[Math.PI/2+.4,2]]}); hall(123,28,32,10,8,3,{}); spire(128,40,36,1,5,6);
    bridge([-1,30,40],[S.vocabulary.x-8,22,S.vocabulary.z-2],{arch:-2, truss:3, lamps:false});
    bridge([121,28,38],[S.country.x+9,24,S.country.z-2],{arch:-2, truss:3, lamps:false}); }

  // ---------- schwebende Inseln mit Bauten und Rauch ----------
  const smokes = [], flames = [];
  const floater = (cx,cy,cz,r,kind) => { for(let k=0;k<r*2.6;k++){ const rr=(r+1)*Math.pow(1-k/(r*2.6),1.15); disk(cx,cy-k,cz,rr*(1+.15*Math.sin(k*1.7+cx)),(xx,yy,zz)=> rand()<.06 ? "magma" : rand()<.3 ? "rock2" : "rock"); }
    disk(cx,cy,cz,r,"stoneD");
    if(kind==="tower"){ const t=towerRound(cx,cy+1,cz,Math.max(2,r-2.5),8,{wstep:1.5}); spire(cx,t,cz,1,2,6); fill(cx+2,cy+1,cz-2,cx+2,t+4,cz-2,"stoneD"); set(cx+2,t+5,cz-2,"lava"); smokes.push([cx+2.5,t+6,cz-1.5]); flames.push([cx+2.5,t+6,cz-1.5]); }
    else { hall(cx-3,cy+1,cz-2,7,5,2,{}); fill(cx+2,cy+1,cz+1,cx+2,cy+14,cz+1,"stoneD"); set(cx+2,cy+15,cz+1,"lava"); smokes.push([cx+2.5,cy+16,cz+1.5]); flames.push([cx+2.5,cy+16,cz+1.5]); }
    // dünner Lavastrahl nach unten
    for(let y=cy-Math.round(r*2.6); y>cy-r*2.6-18; y--) fs(cx+.25,y,cz+.25,"lavaFall"); };
  floater(-4,62,14,6,"tower"); floater(12,74,-6,5,"hall"); floater(106,68,2,6,"tower"); floater(128,58,18,5,"hall"); floater(-26,52,30,4,"tower");

  // ---------- Vulkan und Landschaft bis zum Horizont ----------
  const Fr = A.far; Fr.cell = 3;
  const VX=60, VZ=-110, VH=112, VR=125;
  const volc = (x,z) => { const d=Math.hypot(x-VX,(z-VZ)*1.05); if(d>VR) return -99; const ridge = Math.sin(Math.atan2(z-VZ,x-VX)*7)*4*Math.min(1,d/30);
    let h = VH*Math.pow(1-d/VR,1.25) + ridge + (fbm(x*.04,z*.04)-.5)*10; if(d<14) h = Math.min(h, VH*Math.pow(1-14/VR,1.25)-6); return h; };
  const crater = (x,z) => Math.hypot(x-VX,(z-VZ)*1.05) < 14;
  const lavaRiv = (x,z) => { const d=Math.hypot(x-VX,z-VZ); if(d<14 || d>VR*.9) return false; const a=Math.atan2(z-VZ,x-VX); return [1.02,1.28,1.45,1.72,1.9,2.12].some(c=>Math.abs(a-c-Math.sin(d*.05)*.06)*d < 2.8); };
  const mts = [[-150,-120,60,70],[270,-120,60,80],[-90,-200,50,60],[220,-210,60,70]];
  A.farTerrain({ x0:-300, x1:W+300, z0:-260, z1:-28, base:-3,
    h:(x,z)=>{ let h = volc(x,z); for(const [mx,mz,r,mh] of mts){ const d=Math.hypot(x-mx,z-mz); if(d<r){ const v=mh*Math.pow(1-d/r,1.2)+(fbm(x*.05,z*.05)-.5)*8; if(v>h) h=v; } } return h; },
    skip:(x,z)=> false,
    top:(x,z)=> crater(x,z) ? "lava" : lavaRiv(x,z) ? (Math.hypot(x-VX,z-VZ)<VR*.6 ? "lava" : "magma") : (rand()<.65 ? "rock" : "basalt"),
    fill:(x,z,y,hc)=> lavaRiv(x,z) && y>=hc-2 ? "magma" : (y%3===0 ? "basalt" : "rock") });
  // Felsrücken links und rechts im Mittelgrund
  A.farTerrain({ x0:-200, x1:W+200, z0:-30, z1:D+40, base:-3,
    skip:(x,z)=> x>-36 && x<W+36,
    h:(x,z)=>{ const e = x<0 ? -x : x-W; return 6 + Math.min(60, e*.35) + (fbm(x*.05,z*.05)-.5)*30; },
    top:()=> rand()<.6 ? "rock" : "basalt", fill:()=> "rock" });

  // ---------- Menschen und Orks ----------
  const cols = [0x8A2A1E,0x2F4A8A,0x5A6A2A,0x6A3A6A,0x9A6A2A];
  // Landefelsen des Drachen frei im Magma vor der Stadt: kantiger Basaltblock mit flacher Kuppe, glühende Risse
  const PR=[68,86], PTOP=9;
  for(let y=SEA-2;y<=PTOP;y++){ const t=(y-SEA)/(PTOP-SEA), rr=10-t*2; for(let x=PR[0]-12;x<=PR[0]+12;x++) for(let z=PR[1]-12;z<=PR[1]+12;z++){ const an=Math.atan2(z-PR[1],x-PR[0]), r=rr*(1+.18*Math.sin(an*5+1)); if(Math.hypot(x-PR[0],z-PR[1])<=r) set(x,y,z, y===PTOP ? (rand()<.5?"basalt":"rock2") : (rand()<.06 ? "magma" : (rand()<.4?"rock2":"rock"))); } }
  const creatures = [
    { ...dragon(), orbit:{c:[60,70,20], r:[86,60], speed:.1, ph:1.2, bob:2, wander:{f:.21, r:.2, y:8, eight:8, dx:12, dz:10, span:22, clear:10}, perch:{pos:[PR[0]+.5, PTOP+1+7.4, PR[1]+.5], dir:[.55,1], period:120, fly:92, land:11, stay:12, takeoff:5, off:30}}, scale:.55, fire:{part:1, at:[12.6,-1.8,0], dir:[1,-.2,0], n:160, rate:140, speed:30, life:1.1, size:2.4, light:1400} }
  ];
  // Dämonen kreisen über der Stadt (frei fliegend, nie durch Gebäude)
  [[.12,0,58,.072,-1],[.1,2.3,66,.068,1],[.14,4.4,50,.076,-1],[.09,5.6,74,.064,1]].forEach(([sp,ph,y,sc,dir])=>creatures.push({ ...fiend({fly:true}),
    orbit:{c:[60,y,34], r:[78,52], speed:sp, dir, ph, bob:2.5, wander:{f:.17+ph*.01, r:.22, y:10, eight:10, dx:14, dz:12, span:22, clear:8}}, scale:sc, noShadow:true }));
  // Magma-Schlangen: suchen sich freie Lavaflächen (Ring ohne Felsen) vor der Stadt
  // freie Lavabahnen (Korridor ohne Felsen) für den Weg von A nach B in Sinuskurve
  // Lavaschlangen: 3 Stück, schnell, Zickzack-Routen durch die gesamte freie Lavafläche (Planer meidet Felsen/Türme, bevorzugt noch nicht befahrene Stellen)
  const SSC=.7, X0=-12, X1=132, Z0=56, Z1=152, GW=X1-X0+1, GH=Z1-Z0+1;
  const solid = new Uint8Array(GW*GH);
  for(let x=X0;x<=X1;x++) for(let z=Z0;z<=Z1;z++){ let b=0; for(let y=SEA-1;y<=SEA+6 && !b;y++) if(get(x,y,z)) b=1; solid[(x-X0)*GH+(z-Z0)]=b; }
  const free = new Uint8Array(GW*GH), RAD=4;
  for(let x=X0+RAD;x<=X1-RAD;x++) for(let z=Z0+RAD;z<=Z1-RAD;z++){ let ok=1; for(let a=-RAD;a<=RAD&&ok;a+=2) for(let b=-RAD;b<=RAD;b+=2) if(solid[(x+a-X0)*GH+(z+b-Z0)]){ ok=0; break; } free[(x-X0)*GH+(z-Z0)]=ok; }
  const isFree = (x,z) => { const xi=Math.round(x)-X0, zi=Math.round(z)-Z0; return xi>=0&&xi<GW&&zi>=0&&zi<GH&&free[xi*GH+zi]===1; };
  const visited = new Uint16Array(GW*GH), vis = (x,z) => { const xi=Math.round(x/3)*3-X0, zi=Math.round(z/3)*3-Z0; return (xi>=0&&xi<GW&&zi>=0&&zi<GH) ? visited[xi*GH+zi] : 99; };
  const mark = (x,z) => { for(let a=-3;a<=3;a++) for(let b=-3;b<=3;b++){ const xi=Math.round(x/3)*3+a-X0, zi=Math.round(z/3)*3+b-Z0; if(xi>=0&&xi<GW&&zi>=0&&zi<GH) visited[xi*GH+zi]++; } };
  let rseed=20260; const rnd = () => (rseed = (rseed*1664525+1013904223)>>>0)/4294967296;
  const freeCells=[]; for(let x=X0;x<=X1;x+=3) for(let z=Z0;z<=Z1;z+=3) if(isFree(x,z)) freeCells.push([x,z]);
  const planRoute = (start, steps, zone) => { let [x,z]=start, th=rnd()*Math.PI*2, ph=rnd()*6.28, pts=[[x,z]]; mark(x,z);
    for(let n=0;n<steps;n++){
      let best=null, bs=-1e9; const kappa=.13*Math.sin(n*.11+ph);           // Grundkurve: S-Schwünge
      for(let d=-1.2; d<=1.2; d+=.1){ const nt=th+d*.55+kappa*.5; let sc=-Math.abs(d)*.6 + (d*kappa>0?.25:0), blocked=false;
        for(const L of [4,9,15,22]){ const px=x+Math.cos(nt)*L, pz=z+Math.sin(nt)*L; if(!isFree(px,pz)){ sc-= (L<10?60:12)*(1-L/30); if(L<10){ blocked=true; break; } } else { sc -= vis(px,pz)*.22*(L>8?1:.4); if(px<zone[0]-10||px>zone[1]+10) sc -= 2.5; } }
        sc += rnd()*.35; if(!blocked && sc>bs){ bs=sc; best=nt; } }
      if(best===null){ for(let q=0;q<16;q++){ const c2=th+Math.PI*2*q/16+.2; if(isFree(x+Math.cos(c2)*4,z+Math.sin(c2)*4) && isFree(x+Math.cos(c2)*8,z+Math.sin(c2)*8)){ best=c2; break; } } if(best===null) break; }   // eingeklemmt: umdrehen, sonst Route hier beenden (kein Sprung)
      let dth=best-th; while(dth>Math.PI) dth-=2*Math.PI; while(dth<-Math.PI) dth+=2*Math.PI; th += Math.max(-.32,Math.min(.32,dth));   // weich einlenken
      const nx=x+Math.cos(th)*3, nz=z+Math.sin(th)*3; if(isFree(nx,nz)){ x=nx; z=nz; } else th+=.5;
      pts.push([x,z]); mark(x,z); }
    // glätten (gleitender Mittelwert) und fein abtasten, in Schlangen-Einheiten (Welt / Maßstab)
    let sm=pts; for(let r=0;r<3;r++) sm=sm.map((p,i)=>{ let sx=0,sz=0,c=0; for(let a=-3;a<=3;a++){ const q=sm[Math.max(0,Math.min(sm.length-1,i+a))]; sx+=q[0]; sz+=q[1]; c++; } return [sx/c,sz/c]; });
    return sm.map(p=>[p[0]/SSC, p[1]/SSC]); };
  const serp = [];
  if(freeCells.length>20) for(let k=0;k<3;k++){ const zone=[X0+(X1-X0)*k/3, X0+(X1-X0)*(k+1)/3], zc=freeCells.filter(c=>c[0]>=zone[0]&&c[0]<=zone[1]); let bestR=null; for(let tries=0;tries<10;tries++){ const st=zc.length?zc[(rnd()*zc.length)|0]:freeCells[(rnd()*freeCells.length)|0], r=planRoute(st, 380, zone); if(!bestR || r.length>bestR.length) bestR=r; if(r.length>=370) break; } serp.push({ route:bestR, k }); }
  // Startzeiten so versetzen, dass die Schlangen über die Zeit möglichst weit auseinander bleiben (nicht aufeinander hocken)
  const SPD=[11,9.5,12.5], NSEG=22, SPSEG=2.6, rinfo = serp.map(({route},k)=>{ const cum=[0]; for(let q=1;q<route.length;q++) cum.push(cum[q-1]+Math.hypot(route[q][0]-route[q-1][0],route[q][1]-route[q-1][1])); const L=cum[cum.length-1]; return {route,cum,L,per:(L+(NSEG-1)*SPSEG+30)/SPD[k]+3}; });
  const headAt = (k,t,off) => { const R=rinfo[k], sH=((((t+off)%R.per)+R.per)%R.per)*SPD[k]; if(sH<=0||sH>=R.L) return null; let lo=0,hi=R.cum.length-1; while(hi-lo>1){ const m=(lo+hi)>>1; if(R.cum[m]<=sH) lo=m; else hi=m; } const f=(sH-R.cum[lo])/Math.max(1e-4,R.cum[hi]-R.cum[lo]), a=R.route[lo], b=R.route[hi]; return [(a[0]+(b[0]-a[0])*f)*SSC,(a[1]+(b[1]-a[1])*f)*SSC]; };
  const offs=[0,0,0];
  if(serp.length===3){ let bestSc=-1; const stepA=rinfo[1].per/18, stepB=rinfo[2].per/18;
    for(let i=0;i<18;i++) for(let j=0;j<18;j++){ const o1=i*stepA, o2=j*stepB; let sc=0, n=0;
      for(let t=0;t<900;t+=6){ const P=[headAt(0,t,0),headAt(1,t,o1),headAt(2,t,o2)]; let m=60; for(let a=0;a<3;a++) for(let b=a+1;b<3;b++) if(P[a]&&P[b]) m=Math.min(m,Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1])); sc+=m; n++; }
      sc/=n; if(sc>bestSc){ bestSc=sc; offs[1]=o1; offs[2]=o2; } } }
  serp.forEach(({route,k})=>creatures.push({ ...lavaSerpent({n:22, route:{pts:route, speed:SPD[k], off:offs[k], vamp:11, vdepth:3, vwl:[62,70,56][k], vph:k*2.1}, phase:k*13}), orbit:{c:[0,SEA+1,0], r:[.001,.001], speed:0, ph:0, yaw:0}, scale:SSC, clearR:0 }));
  window.__serp = serp.map(q=>q.route.length);
  const walkLine = (a,b,o) => { const cx=(a[0]+b[0])/2, cz=(a[2]+b[2])/2, len=Math.hypot(b[0]-a[0],b[2]-a[2])/2-1.5;
    creatures.push({ ...person(o.p), orbit:{c:[cx,(a[1]+b[1])/2+1,cz], r:[len,.001], rot:Math.atan2(b[2]-a[2],b[0]-a[0]), slope:(b[1]-a[1])/(2*len+3), speed:o.speed||.16, ph:o.ph||0, bob:.03, cycle:o.cycle||[22,.6,0]}, scale:o.scale||.17, clearR:0 }); };
  walkLine(...BR.r, {p:{walk:true, shirt:0x8A2A1E}, ph:0});
  walkLine(...BR.r, {p:{walk:true, orc:true, shirt:0x4A3A2A, helm:0x5A5E66}, ph:Math.PI, cycle:[26,.55,6], scale:.19});
  walkLine(...BR.l, {p:{walk:true, shirt:0x2F4A8A, cape:0x6A1A12}, ph:1});
  walkLine(...BR.f, {p:{walk:true, orc:true, shirt:0x3A2A1E}, ph:.4, speed:.08, cycle:[40,.7,3], scale:.19});
  walkLine(...BR.f, {p:{walk:true, shirt:0x5A6A2A}, ph:2.6, speed:.08, cycle:[36,.7,12]});
  walkLine([S.grammar.x-8,25,S.grammar.z+9],[S.grammar.x+8,25,S.grammar.z+9], {p:{walk:true, shirt:0x6A3A6A}, ph:1.5, cycle:[18,.5,4]});
  walkLine([S.country.x-5,25,S.country.z+8],[S.country.x+5,25,S.country.z+8], {p:{walk:true, orc:true, shirt:0x2A3A4A}, ph:.2, cycle:[17,.5,8], scale:.19});
  creatures.push({ ...person({orc:true, tool:true, shirt:0x3A2A1E}), at:[S.grammar.x-9,26,S.grammar.z+7.5], yaw:.4, scale:.19 },
                 { ...person({shirt:0x9A6A2A}), at:[S.country.x-7,26,S.country.z+4.6], yaw:-.6, scale:.17 },
                 { ...person({shirt:0x8A2A1E, hair:0xD8A040}), at:[S.vocabulary.x+2.5,26,S.vocabulary.z+6.5], yaw:-1.4, scale:.17 },
                 { ...person({shirt:0x2A2A30}), at:[2,12,93.5], yaw:-.3, scale:.17 });
  const lavaImg = (() => { const N=256, c=document.createElement("canvas"); c.width=c.height=N; const g=c.getContext("2d"), im=g.createImageData(N,N), G=16, grid=[];
    for(let i=0;i<G*G;i++) grid.push(rand());
    const vn=(x,y)=>{ const xi=Math.floor(x), yi=Math.floor(y), fx=x-xi, fy=y-yi, a=(i,j)=>grid[((j%G+G)%G)*G+((i%G+G)%G)], u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy);
      return a(xi,yi)*(1-u)*(1-v)+a(xi+1,yi)*u*(1-v)+a(xi,yi+1)*(1-u)*v+a(xi+1,yi+1)*u*v; };
    for(let y=0;y<N;y++) for(let x=0;x<N;x++){ const X=x/N*G, Y=y/N*G, w=vn(X*.5+3,Y*.5)*2.5, n=vn(X+w,Y*.6+w*.7)*.6+vn(X*2.2+w,Y*1.6)*.3+vn(X*4.5,Y*4)*.1,
        v = Math.abs(n-.5)*2, hot = 1-Math.min(1,v*1.9), o=(y*N+x)*4;
      const col = hot>.82 ? [255,236,140] : hot>.6 ? [255,176,48] : hot>.38 ? [244,104,14] : hot>.18 ? [178,46,8] : [92,18,6];
      im.data[o]=col[0]; im.data[o+1]=col[1]; im.data[o+2]=col[2]; im.data[o+3]=255; }
    g.putImageData(im,0,0); return c; })();
  const crustImg = (() => { const N=512, c=document.createElement("canvas"); c.width=c.height=N; const g=c.getContext("2d"), im=g.createImageData(N,N), K=46, pts=[];
    // Schollen gruppiert: wo die tiefe Welle hoch ist, treiben Krustenfelder, sonst offene Lava; Schollen unterschiedlich groß
    const field=(x,y)=>Math.sin(x/N*Math.PI*2+1.3)*Math.cos(y/N*Math.PI*2*2-.4)+.6*Math.sin((x+y)/N*Math.PI*2*3+2);
    for(let i=0;i<K;i++){ const x=rand()*N, y=rand()*N; pts.push([x, y, field(x,y)+rand()*.9-.45 < -.15, .55+rand()*.9]); }
    for(let y=0;y<N;y++) for(let x=0;x<N;x++){ let d1=1e9, d2=1e9, id=0;
      for(let i=0;i<K;i++){ let dx=Math.abs(x-pts[i][0]), dy=Math.abs(y-pts[i][1]); if(dx>N/2) dx=N-dx; if(dy>N/2) dy=N-dy; const d=Math.hypot(dx,dy)*pts[i][3]; if(d<d1){ d2=d1; d1=d; id=i; } else if(d<d2) d2=d; }
      const e=d2-d1, o=(y*N+x)*4, molten=pts[id][2], ns=(Math.sin(x*.31+y*.17)+Math.sin(x*.07-y*.29)+rand()*1.2);
      const wob=Math.sin(x*.21+y*.13)*1.3+Math.sin(x*.05-y*.09)*1.6; if(molten || e<2.4+wob*.6){ im.data[o+3]=0; continue; }
      let col; if(e<4.5+wob*.5) col=[255,140,34]; else if(e<7.5+wob) col=[120,34,10]; else { const v = ns>1.2 ? [70,52,48] : ns>.2 ? [48,36,34] : ns>-.8 ? [38,28,27] : [30,22,22]; col = (rand()<.012) ? [210,80,20] : v; }
      im.data[o]=col[0]; im.data[o+1]=col[1]; im.data[o+2]=col[2]; im.data[o+3]=255; }
    g.putImageData(im,0,0); return c; })();
  const bubbles = [[20,120],[100,124],[60,150],[-10,90],[132,96],[40,175],[90,170],[60,108]].map(([x,z])=>({n:7, pos:[x,SEA+1.1,z], dx:0, dy:2.2, dz:0, s0:.6, s1:3.2, color:0xFFB040, opacity:.85, speed:.35, spread:26, add:true}));
  const ft = S.grammar.top;
  return {
    W, D, blocks, spots:S, exposure:1.1, fov:40,
    sky:[[0,"#140404"],[.3,"#3A0E06"],[.55,"#8A2A0C"],[.72,"#E07A2A"],[.86,"#F0A040"],[1,"#5A1606"]], fog:[0x9A3A16,100,400],
    hemi:[0xFFB888, 0x5A1E10, 1.85], sun:{color:0xFFB070, int:1.7, pos:[0,90,-120]}, bloom:[.6,.45,.84],
    lights:[{pos:[VX,VH+10,VZ], color:0xFF6A1A, int:9000, dist:260, flicker:true},
            {pos:[S.grammar.x,30,S.grammar.z+10], color:0xFF9A4A, int:260, dist:30},
            {pos:[S.vocabulary.x,26,S.vocabulary.z+7], color:0xFF9A4A, int:150, dist:22},
            {pos:[S.country.x,28,S.country.z+8], color:0xFF9A4A, int:160, dist:24},
            {pos:[60,4,70], color:0xFF6A1A, int:600, dist:70}],
    planes:[{y:SEA+.86, img:lavaImg, repeat:42, size:1000, em:1.05, anim:[.012,.007]}, {y:SEA+1.04, img:crustImg, cut:.5, repeat:17, size:1000, em:.9, color:0x9A8A86, anim:[.0025,.0016]}],
    particles:[{n:1200, area:[-40,W+40,SEA,60,-20,D+20], vy:2.2, wob:.7, color:0xFF9A3A, size:.3, add:true},
               {n:500, area:[-160,W+160,10,140,-200,-30], vy:3, wob:1, color:0xFF8A2A, size:1, add:true}],
    puffs:[{n:18, pos:[VX,VH-4,VZ], dx:30, dy:80, dz:-10, s0:20, s1:60, color:0x4A3A36, opacity:.6, speed:.03, spread:8},
           {n:10, pos:[VX,VH-6,VZ], dx:0, dy:8, dz:0, s0:40, s1:20, color:0xFF6A1A, opacity:.45, speed:.05, spread:6, add:true},
           ...smokes.map(c=>({n:6, pos:c, dx:8, dy:26, dz:-4, s0:2, s1:10, color:0x3A3030, opacity:.55, speed:.06, spread:1.2})),
           ...flames.map(c=>({n:4, pos:c, dx:0, dy:2.5, dz:0, s0:2.2, s1:1, color:0xFF7A1A, opacity:.7, speed:.6, spread:.3, add:true})),
           ...fallFoot.map(([x,z])=>({n:3, pos:[x,SEA+1,z], dx:2, dy:8, dz:1, s0:3, s1:7, color:0x6A5A54, opacity:.28, speed:.08, spread:2})),
           {n:14, pos:[-20,3,60], dx:150, dy:2, dz:0, s0:16, s1:20, color:0x6A4A40, opacity:.22, speed:.01, spread:30, sz:.6, flat:.35}, ...bubbles],
    bombs:{pos:[VX,VH-10,VZ], n:20, period:12, burst:2.4, life:6, speed:[10,26], up:[30,44], g:-18, size:2.2, glowSize:3.4, color:0xFFC060, glow:0xFF6A1A, floor:20, light:[0xFF7A2A, 4000, 220], biasZ:4},
    erupt:{pos:[VX,VH-12,VZ], period:180, off:150, dur:26, meteors:{n:18, x:[-170,W+170], z:[-250,-130], y:[15,55], from:5, to:19}}, zoomAmt:.62, zoomShift:[0,44,-30],
    creatures,
    home:{pos:[62,84,196], look:[60,46,26]}, homePortrait:{pos:[62,96,236], look:[60,32,30]},
    ui:{bg:"rgba(34,8,4,.9)", border:"#FF9A4A", glow:"rgba(255,110,30,.55)", text:"#FFF1E2", sub:"#E8B48C", accent:"#FFB23A", "accent-ink":"#2A0A04", chip:"rgba(30,8,4,.8)"}
  };
}
