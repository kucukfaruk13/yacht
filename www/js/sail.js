/* YACHT — saatlik yelken yarışı fiziği.
   Koordinatlar metre; kuzey = -y. Açılar radyan, 0 = kuzey, saat yönü pozitif.
   Rüzgâr yönü "geldiği yön"dür (0 = kuzeyden eser, tekneyi güneye iter). */
(function(){
'use strict';
const D=Math.PI/180,TAU=Math.PI*2;
const wrap=a=>{a=(a+Math.PI)%TAU;if(a<0)a+=TAU;return a-Math.PI};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function rngOf(seed){let h=2166136261>>>0;for(const ch of String(seed)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}
 return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}

/* Hız tablosu: rüzgâra göre açı (derece) → verim */
const POLAR=[[0,0],[34,0],[40,.42],[45,.7],[60,.82],[90,.97],[110,1],[135,.93],[160,.82],[180,.76]];
function polar(deg){if(deg<=34)return 0;for(let i=1;i<POLAR.length;i++){const[a1,v1]=POLAR[i],[a0,v0]=POLAR[i-1];if(deg<=a1)return v0+(v1-v0)*(deg-a0)/(a1-a0)}return POLAR[POLAR.length-1][1]}
/* Rüzgâr açısına göre en iyi yelken (bom) açısı */
const bestBoom=deg=>clamp(deg*.55-15,5,85);
const boomOf=s=>5+80*clamp(s,0,1);
const sheetFor=boom=>clamp((boom-5)/80,0,1);
/* Yanal kuvvet: orsada en çok, pupada yok */
const sideF=deg=>Math.max(0,Math.cos(deg*.75*D));

const SPEED=5.07;       // knot → oyun içi m/sn çarpanı (yarış temposu)
const HIKE=17;           // tam ağırlık verince azalan yatma (derece)
const CAPSIZE=999;       // sade sürüm: alabora yok

function makeCourse(seed){const R=rngOf('course'+seed),m=R()<.5?-1:1,j=()=>Math.round((R()-.5)*16);
 /* 3 şamandıralı kısa parkur: hiçbir ayak rüzgâra tam karşı değil, zikzak gerekmez */
 return{
  start:{x1:-60,x2:60,y:0},
  marks:[{x:m*-105+j(),y:-48+j(),name:'1. şamandıra'},{x:m*38+j(),y:-128+j(),name:'2. şamandıra'},{x:m*108+j(),y:-38+j(),name:'3. şamandıra'}],
  finish:{x1:-60,x2:60,y:0},
  R:22}}
function makeWind(seed){const R=rngOf('wind'+seed);const p=[R()*TAU,R()*TAU,R()*TAU,R()*TAU];const base=(R()-.5)*16*D,tws=10.5+R()*2;
 const gusts=[];for(let i=0;i<6;i++)gusts.push({x:(R()-.5)*600,y:-500+R()*700,r:55+R()*45,k:2+R()*2,ph:R()*TAU});
 const W={base,tws,gusts,
  dir(t){return base+6*D*Math.sin(TAU*t/41+p[0])+2*D*Math.sin(TAU*t/13+p[1])},
  spd(t){return tws+2*Math.sin(TAU*t/29+p[2])+.8*Math.sin(TAU*t/9+p[3])},
  /* rüzgâr alanları rüzgâr yönünde sürüklenir, parkur boyunca döner */
  gustPos(g,t){const d=W.dir(t),v=4.5;let gy=g.y+Math.cos(d)*v*t,gx=g.x+Math.sin(d)*-v*t*0;gy=((gy+600)%800+800)%800-600;return{x:gx,y:gy}},
  at(x,y,t){let s=W.spd(t),gu=0;for(const g of gusts){const q=W.gustPos(g,t),dx=x-q.x,dy=y-q.y,d2=(dx*dx+dy*dy)/(g.r*g.r);if(d2<1){const f=(1-d2)*(1-d2)*(.75+.25*Math.sin(t*.7+g.ph));gu=Math.max(gu,g.k*f)}}return{d:W.dir(t),s:s+gu,g:gu}}};
 return W}

function makeBoat(x,y){return{x,y,h:0,v:0,heel:0,sheet:.35,w:0,rud:0,cap:0,leg:0,fin:0,trail:[],twa:0,eff:1,trimD:0,hf:1,tws:0,gust:0,inIrons:false}}

/* Bir adım: b tekne, W rüzgâr, t yarış saati (sn), dt (sn) */
function step(b,W,t,dt){const w=W.at(b.x,b.y,t);b.tws=w.s;b.gust=w.g;
 const a=wrap(w.d-b.h),deg=Math.abs(a)/D,ws=a>=0?1:-1;b.twa=a;
 if(b.cap>0){b.cap-=dt;b.v*=Math.pow(.2,dt);b.heel+=(70-b.heel)*Math.min(1,dt*3);if(b.cap<=0){b.cap=0;b.heel=8;b.v=0}
  b.x+=Math.sin(b.h)*b.v*dt;b.y-=Math.cos(b.h)*b.v*dt;return b}
 if(b.autoS!==false)b.sheet+=(sheetFor(bestBoom(deg))-b.sheet)*Math.min(1,dt*2.5);
 const boom=boomOf(b.sheet),best=bestBoom(deg),d=boom-best;
 const eff=d>0?Math.exp(-(d/30)*(d/30)):Math.exp(-(d/52)*(d/52));b.eff=eff;b.trimD=d;
 const load=d<0?1+(-d)/60:Math.exp(-(d/18)*(d/18));
 const hb=38*Math.pow(w.s/12,2)*sideF(deg)*load*(deg<34?.25:1);
 if(b.autoW!==false)b.w=clamp(ws*(hb-10)/HIKE,-1,1);const heelT=hb-HIKE*b.w*ws;b.heel+=(heelT-b.heel)*Math.min(1,dt*2.2);
 const ah=b.heel;const hf=ah>15?Math.max(.22,1-(ah-15)/30):ah<-6?Math.max(.4,1-(-6-ah)/20):1;b.hf=hf;
 if(ah>CAPSIZE){b.cap=3.2;b.v*=.3;return b}
 const P=polar(deg);b.inIrons=deg<34;
 const vt=.55*w.s*P*eff*hf*SPEED*.5144;
 const tau=vt>b.v?1.7:(b.inIrons?1.6:2.6);b.v+=(vt-b.v)*Math.min(1,dt/tau);
 /* dümen: hızlıyken çevik, yavaşken hantal; dümen basılıyken hafif fren */
 const vref=6*SPEED*.5144,turn=(32+58*Math.min(1,b.v/vref))*D;b.h=wrap(b.h+b.rud*turn*dt);if(b.rud)b.v*=1-.12*dt;
 b.x+=Math.sin(b.h)*b.v*dt;b.y-=Math.cos(b.h)*b.v*dt;
 return b}

/* Parkur ilerlemesi: dönülecek şamandıra ve bitiş */
function advance(b,C){if(b.fin)return false;
 if(b.leg<C.marks.length){const m=C.marks[b.leg];if(Math.hypot(b.x-m.x,b.y-m.y)<C.R){b.leg++;return'mark'}return false}
 const f=C.finish;if(b.y>f.y&&b.py<=f.y&&b.x>f.x1&&b.x<f.x2){b.fin=1;return'fin'}return false}
function target(b,C){return b.leg<C.marks.length?C.marks[b.leg]:{x:(C.finish.x1+C.finish.x2)/2,y:C.finish.y+10,name:'Bitiş çizgisi'}}
/* Sıralama için kalan mesafe (yaklaşık) */
function remain(b,C){if(b.fin)return-1;const pts=[];for(let i=b.leg;i<C.marks.length;i++)pts.push(C.marks[i]);pts.push({x:0,y:C.finish.y});let d=0,px=b.x,py=b.y;for(const p of pts){d+=Math.hypot(p.x-px,p.y-py);px=p.x;py=p.y}return d}

/* Otomatik pilot (botlar ve ayar testleri için). skill 0..1 */
function autopilot(b,W,C,t,skill,mem){const w=W.at(b.x,b.y,t),tg=target(b,C);const brg=Math.atan2(tg.x-b.x,-(tg.y-b.y));
 const rel=wrap(w.d-brg);let want=brg;const CH=(44+(1-skill)*12)*D;
 if(Math.abs(rel)<CH){mem.tack=mem.tack||(rel>=0?1:-1);const hA=wrap(w.d-mem.tack*CH);
  /* layline: diğer kontra ile hedefe gidebiliyorsa dön */
  if(-mem.tack*rel>8*D+(1-skill)*.35&&(t-(mem.tt||-99))>6)mem.tack=-mem.tack,mem.tt=t;
  want=wrap(w.d-mem.tack*CH)}
 else if(Math.abs(rel)>165*D&&b.leg>=C.marks.length){want=brg}
 const err=wrap(want-b.h);b.rud=Math.abs(err)<3*D?0:err>0?1:-1;
 const deg=Math.abs(wrap(w.d-b.h))/D;const noise=(1-skill)*24*Math.sin(t*.9+(mem.ph||0));
 b.sheet=sheetFor(bestBoom(deg)+noise+(w.g>2?6*skill:0));
 const ws=wrap(w.d-b.h)>=0?1:-1;const hb=38*Math.pow(w.s/12,2)*sideF(deg);b.w=clamp(ws*(hb-10)/HIKE*(.35+.65*skill),-1,1)}

function advise(b,W,C,t,mem){const tmp=Object.assign({},b);autopilot(tmp,W,C,t,1,mem);const w=W.at(b.x,b.y,t),tg=target(b,C),brg=Math.atan2(tg.x-b.x,-(tg.y-b.y));
 let want=brg;const rel=wrap(w.d-brg);if(Math.abs(rel)<44*D)want=wrap(w.d-(mem.tack||1)*44*D);return{want,sheet:tmp.sheet,zig:Math.abs(rel)<44*D}}
window.SAIL={SPEED,advise,D,wrap,clamp,polar,bestBoom,boomOf,sheetFor,makeCourse,makeWind,makeBoat,step,advance,target,remain,autopilot,CAPSIZE,HIKE};
})();
