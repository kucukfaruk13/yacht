/* YACHT — tekne, işletme ve insan çizimleri (birim: metre) */
'use strict';
function rr(c,x,y,w,h,r){r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function hexRgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
function shade(hex,amt){const[r,g,b]=hexRgb(hex),f=amt<0?0:255,p=Math.abs(amt);return`rgb(${Math.round(r+(f-r)*p)},${Math.round(g+(f-g)*p)},${Math.round(b+(f-b)*p)})`}
function isLight(hex){const[r,g,b]=hexRgb(hex);return(r*.299+g*.587+b*.114)>170}
const SKIN=['#f1c27d','#e0ac69','#c68642','#8d5524','#ffdbac'];
const CLOTH=['#ff5d4f','#2f80c3','#ffc83d','#26a69a','#ab47bc','#ff8a65','#ffffff','#1d2b3a','#ec407a','#7cb342'];
const STAFF_COL={kaptan:'#ffffff',makinist:'#ef6c00',hostes:'#1d3557',asci:'#ffffff',barmen:'#2b2b2b',dj:'#6a1b9a',cankurtaran:'#e53935',terapist:'#80cbc4',operator:'#37474f',pilot:'#556b2f'};

function hullPath(c,L,B,cx,cy,sharp){
 const s=cx-L/2,e=cx+L/2,h=B/2;
 c.beginPath();c.moveTo(s,cy-h*.8);c.quadraticCurveTo(s,cy-h,s+L*.1,cy-h);c.lineTo(e-L*sharp,cy-h);
 c.quadraticCurveTo(e-L*sharp*.22,cy-h*.92,e,cy);c.quadraticCurveTo(e-L*sharp*.22,cy+h*.92,e-L*sharp,cy+h);
 c.lineTo(s+L*.1,cy+h);c.quadraticCurveTo(s,cy+h,s,cy+h*.8);c.closePath();
}
function supers(b){
 const L=b.len,B=L*KINDS[b.kind].beam,d=b.decks||1,o=[];
 if(b.kind==='motoryat'){const M=[[-.32,.1,.8],[-.25,.06,.66],[-.19,.0,.52]],mx=L<16?1:L<26?2:3;for(let i=0;i<Math.min(d,mx);i++)o.push({x0:M[i][0]*L,x1:M[i][1]*L,w:B*M[i][2]})}
 else if(b.kind==='superyat'){for(let i=0;i<d;i++)o.push({x0:(-.3+i*.05)*L,x1:(.24-i*.045)*L,w:B*(.8-i*.07)})}
 else if(b.kind==='katamaran'){o.push({x0:-.3*L,x1:.2*L,w:B*.62});if(d>1)o.push({x0:-.18*L,x1:.08*L,w:B*.46})}
 else if(b.kind==='gulet'){o.push({x0:-.14*L,x1:.16*L,w:B*.5});if(d>1)o.push({x0:-.1*L,x1:.07*L,w:B*.4})}
 else if(b.kind==='yelkenli')o.push({x0:-.16*L,x1:.14*L,w:B*.52,low:1});
 else if(b.kind==='balikci')o.push({x0:-.06*L,x1:.14*L,w:B*.56});
 else if(b.kind==='trol')o.push({x0:.04*L,x1:.28*L,w:B*.6});
 else if(b.kind==='gezi')o.push({x0:-.42*L,x1:.28*L,w:B*.86,canopy:1});
 return o;
}
/* Açık güverte bölgeleri ve aktivitelerin yerleşimi (kuş bakışı) */
function openLayout(b){
 const L=b.len,B=L*KINDS[b.kind].beam,sp=supers(b);if(!AMEN_KINDS.has(b.kind)||!sp.length)return{items:[],zones:{}};
 const s0=sp[0],top=sp[sp.length-1];
 const cat=b.kind==='katamaran',zones={aft:{x0:-.45*L,x1:s0.x0-.012*L,w:B*(cat?.66:.6),cap:2,items:[]},bow:{x0:s0.x1+.03*L,x1:(cat?.42:.39)*L,w:B*(cat?.5:.4),cap:cat?0:1,items:[]}};
 if(cat&&sp.length>1){zones.mid={x0:s0.x0+.01*L,x1:sp[1].x0-.01*L,w:s0.w*.8,cap:1,items:[]}}
 if(!top.low)zones.top={x0:top.x0+.015*L,x1:top.x1-.04*L,w:top.w*.8,cap:2,items:[]};
 const pref={helipad:b.kind==='superyat'?['bow','top']:['top','bow'],havuz:['aft','top'],jakuzi:cat?['top','mid','aft']:['bow','top','aft'],parti:['top','aft'],bar:['aft','top'],kort:['top','bow']};
 if(cat){pref.jakuzi=['top','mid','aft'];pref.havuz=['aft','top'];pref.bar=['aft','mid','top']}
 for(const a of b.amen){if(!AMEN[a].open||!pref[a])continue;for(const z of pref[a]){const Z=zones[z];if(Z&&Z.items.length<Z.cap&&Z.x1-Z.x0>1){if(a==='helipad'&&Z.items.length)continue;if(Z.items.includes('helipad'))continue;Z.items.push(a);break}}}
 const items=[];
 for(const k in zones){const Z=zones[k],n=Z.items.length;if(!n)continue;const len=(Z.x1-Z.x0),seg=len/n;Z.items.forEach((a,i)=>{const w=seg*.9,x=Z.x0+seg*i+seg*.05;items.push({id:a,x,y:-Z.w/2,w,h:Z.w,zone:k})})}
 return{items,zones};
}
function drawAmenTop(c,a,x,y,w,h,t,px){
 const lw=1/px,cx=x+w/2,cy=y+h/2;c.lineWidth=lw;
 if(a==='havuz'){c.fillStyle='#e8f6fb';rr(c,x,y,w,h,Math.min(w,h)*.18);c.fill();c.fillStyle='#38b2e6';rr(c,x+w*.08,y+h*.12,w*.84,h*.76,Math.min(w,h)*.14);c.fill();
  c.strokeStyle='rgba(255,255,255,.75)';for(let i=0;i<3;i++){c.beginPath();for(let k=0;k<=10;k++){const X=x+w*(.12+.076*k),Y=y+h*(.3+i*.2)+Math.sin(k*1.3+t*2.4+i)*h*.03;k?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}}
 else if(a==='kort'){c.fillStyle='#e9eef0';rr(c,x,y,w,h,Math.min(w,h)*.08);c.fill();c.fillStyle='#4caf6e';rr(c,x+w*.06,y+h*.08,w*.88,h*.84,Math.min(w,h)*.05);c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=lw*1.4;c.strokeRect(x+w*.12,y+h*.16,w*.76,h*.68);c.beginPath();c.moveTo(cx,y+h*.16);c.lineTo(cx,y+h*.84);c.stroke()}
 else if(a==='jakuzi'){const r=Math.min(w,h)*.44;c.fillStyle='#eef5f7';c.beginPath();c.arc(cx,cy,r*1.12,0,7);c.fill();c.fillStyle='#55cbe0';c.beginPath();c.arc(cx,cy,r,0,7);c.fill();c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<7;i++){const an=i*.9+t*1.3,rr2=r*(.25+.5*((i*37%10)/10));c.beginPath();c.arc(cx+Math.cos(an)*rr2,cy+Math.sin(an)*rr2,r*.09,0,7);c.fill()}}
 else if(a==='parti'){c.fillStyle='#2a1a5e';rr(c,x,y,w,h,Math.min(w,h)*.1);c.fill();const nx=4,ny=3;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const hue=(i*70+j*50+t*140)%360;c.fillStyle=`hsla(${hue},90%,${(i+j+Math.floor(t*3))%2?62:45}%,.9)`;c.fillRect(x+w*(.08+i*.21),y+h*(.12+j*.27),w*.18,h*.22)}c.fillStyle='#111';c.fillRect(x+w*.02,y+h*.35,w*.06,h*.3)}
 else if(a==='bar'){c.fillStyle='#c99a62';rr(c,x,y,w,h,Math.min(w,h)*.12);c.fill();c.fillStyle='#5d3a1e';rr(c,x+w*.1,y+h*.08,w*.8,h*.18,h*.06);c.fill();c.fillStyle='#fafafa';for(let i=0;i<4;i++){c.beginPath();c.arc(x+w*(.2+i*.2),y+h*.4,Math.min(w,h)*.07,0,7);c.fill()}}
 else if(a==='helipad'){const r=Math.min(w,h)*.47;c.fillStyle='#3b4a54';c.beginPath();c.arc(cx,cy,r,0,7);c.fill();c.strokeStyle='#ffd54f';c.lineWidth=r*.08;c.beginPath();c.arc(cx,cy,r*.78,0,7);c.stroke();c.fillStyle='#fff';const k=r*.38;c.fillRect(cx-k,cy-k*1.1,k*.35,k*2.2);c.fillRect(cx+k*.65,cy-k*1.1,k*.35,k*2.2);c.fillRect(cx-k,cy-k*.15,k*2,k*.3)}
}
function drawPersonTop(c,x,y,cl,sk,s,a){a=a||0;c.save();c.translate(x,y);c.rotate(a);
 c.fillStyle='rgba(10,40,60,.22)';c.beginPath();c.ellipse(s*.12,s*.14,s*.34,s*.46,0,0,7);c.fill();
 c.fillStyle=cl;c.beginPath();c.ellipse(0,0,s*.3,s*.44,0,0,7);c.fill();
 c.fillStyle=sk;c.beginPath();c.ellipse(-s*.34,s*.02,s*.11,s*.17,0,0,7);c.fill();c.beginPath();c.ellipse(s*.34,s*.02,s*.11,s*.17,0,0,7);c.fill();
 c.fillStyle=sk;c.beginPath();c.arc(0,-s*.06,s*.21,0,7);c.fill();
 c.fillStyle='rgba(40,28,18,.8)';c.beginPath();c.arc(0,-s*.1,s*.19,0,7);c.fill();
 c.restore()}
function drawTree(c,x,y,s,kind){
 c.fillStyle='rgba(15,45,25,.26)';c.beginPath();c.ellipse(x+s*.3,y+s*.12,s*.75,s*.26,0,0,7);c.fill();
 c.fillStyle='#6b4a2a';c.fillRect(x-s*.09,y-s*.55,s*.18,s*.6);
 if(kind==='pine'){for(let i=0;i<3;i++){const w=s*(.85-i*.2),h=s*.62,ty=y-s*.4-i*s*.42;c.fillStyle=i?'#2f7d3a':'#27692f';c.beginPath();c.moveTo(x,ty-h);c.lineTo(x+w,ty);c.lineTo(x-w,ty);c.closePath();c.fill()}}
 else if(kind==='palm'){c.fillStyle='#8a6a3a';c.save();c.translate(x,y);c.rotate(.08);c.fillRect(-s*.08,-s*1.25,s*.16,s*1.3);c.restore();
  for(let i=0;i<6;i++){const a=i*1.05+.4;c.fillStyle=i%2?'#2f8f45':'#39a552';c.beginPath();c.moveTo(x,y-s*1.22);c.quadraticCurveTo(x+Math.cos(a)*s*.6,y-s*1.5+Math.sin(a)*s*.3,x+Math.cos(a)*s*1.05,y-s*1.1+Math.sin(a)*s*.6);c.quadraticCurveTo(x+Math.cos(a)*s*.55,y-s*1.2+Math.sin(a)*s*.2,x,y-s*1.16);c.fill()}}
 else{c.fillStyle='#2f7d3a';c.beginPath();c.arc(x-s*.36,y-s*.78,s*.45,0,7);c.arc(x+s*.36,y-s*.74,s*.42,0,7);c.arc(x,y-s*1.12,s*.52,0,7);c.fill();
  c.fillStyle='#43a04a';c.beginPath();c.arc(x-s*.12,y-s*1.2,s*.34,0,7);c.arc(x+s*.3,y-s*.95,s*.26,0,7);c.fill()}
}
function drawCar(c,x,y,s,col,dir){
 c.save();c.translate(x,y);if(dir<0)c.scale(1,-1);
 c.fillStyle='rgba(10,20,30,.28)';rr(c,-s*1.05,-s*.42,s*2.1,s*.9,s*.2);c.fill();
 c.fillStyle=col;rr(c,-s,-s*.46,s*2,s*.92,s*.22);c.fill();
 c.fillStyle='rgba(255,255,255,.3)';rr(c,-s*.95,-s*.44,s*1.9,s*.22,s*.14);c.fill();
 c.fillStyle='#22303a';rr(c,-s*.42,-s*.34,s*.8,s*.68,s*.1);c.fill();
 c.fillStyle='#9fd6ef';rr(c,-s*.36,-s*.28,s*.3,s*.56,s*.07);c.fill();rr(c,s*.06,-s*.28,s*.3,s*.56,s*.07);c.fill();
 c.fillStyle='#1b232b';rr(c,-s*.78,-s*.56,s*.3,s*.14,s*.05);c.fill();rr(c,-s*.78,s*.42,s*.3,s*.14,s*.05);c.fill();rr(c,s*.5,-s*.56,s*.3,s*.14,s*.05);c.fill();rr(c,s*.5,s*.42,s*.3,s*.14,s*.05);c.fill();
 c.fillStyle='#ffe9a8';rr(c,s*.92,-s*.34,s*.1,s*.2,s*.04);c.fill();rr(c,s*.92,s*.14,s*.1,s*.2,s*.04);c.fill();
 c.fillStyle='#e05a4a';rr(c,-s*1.02,-s*.34,s*.08,s*.18,s*.03);c.fill();rr(c,-s*1.02,s*.16,s*.08,s*.18,s*.03);c.fill();
 c.restore()}
function guestsOf(b){return Math.min(guestCap(b)+2,4+b.amen.length*3+(b.staff?b.staff.length:0))}

function drawBoatTop(c,b,o){
 const k=KINDS[b.kind]||KINDS.motoryat,L=b.len,B=L*k.beam,px=o.px||4,t=o.t||0,lw=1/px,hull=b.color||k.hull,plen=L*px;
 c.lineJoin='round';
 if(plen<10){c.fillStyle=hull;if(b.kind==='katamaran'){c.fillRect(-L/2,-B/2,L*.85,B)}else{hullPath(c,L,B,0,0,.42);c.fill()}
  if(isLight(hull)){c.lineWidth=lw*.8;c.strokeStyle='rgba(8,50,70,.5)';c.stroke()}else{c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-L*.12,-B*.22,L*.26,B*.44)}return}
 const cat=b.kind==='katamaran',hw=B*.27;
 c.fillStyle='rgba(0,35,60,.2)';c.save();c.translate(L*.02,B*.1);
 if(cat){hullPath(c,L,hw,0,-(B/2-hw/2),.36);c.fill();hullPath(c,L,hw,0,B/2-hw/2,.36);c.fill()}else{hullPath(c,L,B,0,0,k.sharp);c.fill()}c.restore();
 const edge=isLight(hull)?'rgba(30,60,80,.45)':shade(hull,-.35);
 if(cat){c.fillStyle=hull;c.strokeStyle=edge;c.lineWidth=lw;for(const s of[-1,1]){hullPath(c,L,hw,0,s*(B/2-hw/2),.36);c.fill();c.stroke()}
  c.fillStyle=k.deck;rr(c,-.44*L,-B*.42,.72*L,B*.84,B*.06);c.fill();c.stroke();
  if(plen>40){c.strokeStyle='rgba(40,40,40,.35)';c.beginPath();for(let i=0;i<=6;i++){const X=.28*L+i*.022*L;c.moveTo(X,-B*.3);c.lineTo(X,B*.3)}for(let j=-3;j<=3;j++){c.moveTo(.28*L,j*B*.1);c.lineTo(.41*L,j*B*.1)}c.stroke()}}
 else{c.fillStyle=hull;hullPath(c,L,B,0,0,k.sharp);c.fill();c.strokeStyle=edge;c.lineWidth=lw*1.2;c.stroke();
  c.fillStyle=k.deck;hullPath(c,L*.92,B*.8,-L*.012,0,k.sharp*.97);c.fill();
  if(plen>70&&(b.kind==='gulet'||b.kind==='balikci'||b.kind==='trol'||b.kind==='gezi'||b.kind==='yelkenli')){c.strokeStyle='rgba(90,50,20,.16)';c.lineWidth=lw;c.beginPath();for(let i=-3;i<=3;i++){c.moveTo(-.44*L,i*B*.1);c.lineTo(.3*L,i*B*.1)}c.stroke()}}
 const sp=supers(b);
 if(b.kind==='motoryat'){const c0=sp[0],sh0=(x0,x1,w,col,r)=>{c.fillStyle='rgba(0,30,50,.14)';rr(c,x0+L*.008,-w/2+B*.03,x1-x0,w,r);c.fill();c.fillStyle=col;rr(c,x0,-w/2,x1-x0,w,r);c.fill()};
  c.fillStyle='#b5794a';rr(c,-.47*L,-B*.35,c0.x0+.46*L,B*.7,B*.06);c.fill();rr(c,-L/2-.04*L,-B*.34,.05*L,B*.68,B*.05);c.fill();
  if(plen>40&&!b.amen.includes('helipad')){const fx0=c0.x1+.06*L,fx1=c0.x1+.2*L;rr(c,c0.x1+.02*L,-B*.31,.4*L-c0.x1,B*.62,B*.1);c.fill();c.fillStyle='#efe6d6';rr(c,fx1-.025*L,-B*.24,.025*L,B*.48,B*.03);c.fill();rr(c,fx0,-B*.24,fx1-fx0,.7,.2);c.fill();rr(c,fx0,B*.24-.7,fx1-fx0,.7,.2);c.fill();c.fillStyle='#a8693d';rr(c,fx0+.02*L,-B*.12,fx1-fx0-.055*L,B*.24,.3);c.fill()}
  sh0(c0.x0-.015*L,c0.x1+.075*L,c0.w*1.08,'#fbfcfc',c0.w*.22);c.strokeStyle='rgba(20,50,70,.22)';c.lineWidth=lw;c.stroke();
  if(plen>24){c.fillStyle='#24384b';const fx=c0.x1+.075*L;c.beginPath();c.moveTo(fx-.035*L,-c0.w*.42);c.quadraticCurveTo(fx+.005*L,-c0.w*.3,fx+.005*L,0);c.quadraticCurveTo(fx+.005*L,c0.w*.3,fx-.035*L,c0.w*.42);c.lineTo(fx-.02*L,0);c.closePath();c.fill()}
  if(sp[1]){const f=sp[1];sh0(f.x0,f.x1,f.w,'#22303d',f.w*.2);c.fillStyle='#efe6d6';rr(c,f.x0+(f.x1-f.x0)*.42,-f.w*.22,(f.x1-f.x0)*.2,f.w*.44,.3);c.fill()}
  if(sp[2]){const g2=sp[2];sh0(g2.x0,g2.x1,g2.w,'#fbfcfc',g2.w*.2)}
  if(L>12){const dr=Math.max(.3,L*.013),ax=c0.x0+.035*L;c.fillStyle='#f4f5f5';c.strokeStyle='rgba(20,50,70,.3)';for(const yy of[-c0.w*.2,c0.w*.2]){c.beginPath();c.arc(ax,yy,dr,0,7);c.fill();c.stroke()}}
 }else if(b.kind==='motoryat'||b.kind==='superyat'||cat){
  if(!cat){c.fillStyle='#c99a62';rr(c,-.455*L,-B*.36,.15*L,B*.72,B*.08);c.fill()}
  sp.forEach((s,i)=>{c.fillStyle='rgba(0,30,50,.12)';rr(c,s.x0+L*.008,-s.w/2+B*.03,s.x1-s.x0,s.w,s.w*.28);c.fill();
   c.fillStyle='#fbfcfc';rr(c,s.x0,-s.w/2,s.x1-s.x0,s.w,s.w*.28);c.fill();c.strokeStyle='rgba(20,50,70,.22)';c.lineWidth=lw;c.stroke();
   if(i<2&&plen>24){c.fillStyle='#24384b';c.beginPath();c.moveTo(s.x1-.05*L,-s.w*.4);c.quadraticCurveTo(s.x1,-s.w*.32,s.x1,0);c.quadraticCurveTo(s.x1,s.w*.32,s.x1-.05*L,s.w*.4);c.lineTo(s.x1-.035*L,0);c.closePath();c.fill()}});
  const tp=sp[sp.length-1];if(plen>50){c.fillStyle='#3a4a56';rr(c,tp.x1-.07*L,-tp.w*.3,.018*L,tp.w*.6,.006*L);c.fill()}
  if(!cat&&L>12){const dr=Math.max(.35,L*.012),ax=tp.x0+(tp.x1-tp.x0)*.25,tw=tp.x1-tp.x0;c.fillStyle='#22303d';rr(c,tp.x0+tw*.12,-tp.w*.52,tw*.93,tp.w*1.04,tp.w*.2);c.fill();c.fillStyle='#f4f5f5';for(const yy of[-tp.w*.22,tp.w*.22]){c.beginPath();c.arc(ax,yy,dr,0,7);c.fill()}c.fillStyle='#b5794a';rr(c,-L/2-.035*L,-B*.34,.045*L,B*.68,B*.05);c.fill()}
  if(plen>40&&!b.amen.includes('helipad')&&!cat){const fx0=sp[0].x1+.03*L,fx1=sp[0].x1+.15*L;c.fillStyle='#b5794a';rr(c,fx0,-B*.25,fx1-fx0+.02*L,B*.5,B*.05);c.fill();c.fillStyle='#efe6d6';rr(c,fx0,-B*.22,.022*L,B*.44,B*.03);c.fill();rr(c,fx0,-B*.22,fx1-fx0,.6,.2);c.fill();rr(c,fx0,B*.22-.6,fx1-fx0,.6,.2);c.fill()}
 }else if(b.kind==='gulet'){
  sp.forEach((s,i)=>{c.fillStyle=i?'#b98550':'#a8743f';rr(c,s.x0,-s.w/2,s.x1-s.x0,s.w,s.w*.2);c.fill();c.strokeStyle='rgba(60,30,10,.4)';c.lineWidth=lw;c.stroke()});
  c.fillStyle='#f4ecd8';rr(c,-.44*L,-B*.3,.2*L,B*.6,B*.1);c.fill();c.fillStyle='#2f6fa3';for(let i=0;i<3;i++){c.beginPath();c.arc(-.41*L+i*.06*L,-B*.2,B*.06,0,7);c.fill()}
  c.strokeStyle='#5b3a1e';c.lineWidth=Math.max(lw,B*.03);c.beginPath();c.moveTo(L/2,0);c.lineTo(L*.6,0);c.moveTo(.22*L,0);c.lineTo(-.05*L,0);c.moveTo(-.06*L,0);c.lineTo(-.34*L,0);c.stroke();
  c.fillStyle='#4a2f17';for(const X of[.22*L,-.06*L]){c.beginPath();c.arc(X,0,B*.05,0,7);c.fill()}
 }else if(b.kind==='yelkenli'){
  c.fillStyle='#c99a62';rr(c,-.44*L,-B*.28,.24*L,B*.56,B*.1);c.fill();
  const s=sp[0];c.fillStyle='#fbfbfb';rr(c,s.x0,-s.w/2,s.x1-s.x0,s.w,s.w*.4);c.fill();c.strokeStyle='rgba(20,50,70,.25)';c.lineWidth=lw;c.stroke();
  c.fillStyle='#5e7180';for(const sy of[-1,1])rr(c,s.x0+.05*L,sy*s.w*.3-B*.03,.16*L,B*.06,B*.03),c.fill();
  c.strokeStyle='#9aa5ad';c.lineWidth=Math.max(lw,B*.035);c.beginPath();c.moveTo(.12*L,0);c.lineTo(-.24*L,0);c.stroke();
  c.fillStyle='#37474f';c.beginPath();c.arc(.12*L,0,B*.045,0,7);c.fill();
  c.strokeStyle='#444';c.lineWidth=lw;for(const sy of[-1,1]){c.beginPath();c.arc(-.38*L,sy*B*.14,B*.08,0,7);c.stroke()}
 }else if(b.kind==='gezi'){
  const s=sp[0];c.save();rr(c,s.x0,-s.w/2,s.x1-s.x0,s.w,s.w*.1);c.clip();const n=9;for(let i=0;i<n;i++){c.fillStyle=i%2?'#ffffff':'#1e88e5';c.fillRect(s.x0,-s.w/2+i*s.w/n,s.x1-s.x0,s.w/n+.01)}c.restore();
  c.strokeStyle='rgba(0,40,60,.35)';c.lineWidth=lw;rr(c,s.x0,-s.w/2,s.x1-s.x0,s.w,s.w*.1);c.stroke();
 }else{ // balıkçı & trol
  const s=sp[0];c.fillStyle='#7a5a3a';rr(c,-.43*L,-B*.26,.2*L,B*.52,B*.12);c.fill();
  if(plen>40){c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=lw;c.beginPath();for(let i=0;i<5;i++){c.moveTo(-.43*L+i*.05*L,-B*.26);c.lineTo(-.38*L+i*.05*L,B*.26)}c.stroke()}
  c.fillStyle='#fbfbfb';rr(c,s.x0,-s.w/2,s.x1-s.x0,s.w,s.w*.18);c.fill();c.strokeStyle='rgba(20,50,70,.3)';c.lineWidth=lw;c.stroke();
  c.fillStyle=b.kind==='trol'?'#c0392b':'#1e5f8c';rr(c,s.x0+(s.x1-s.x0)*.15,-s.w*.36,(s.x1-s.x0)*.7,s.w*.72,s.w*.14);c.fill();
  c.fillStyle='#ff7043';for(const sy of[-1,1]){c.beginPath();c.arc(-.18*L,sy*B*.3,B*.07,0,7);c.fill()}
  if(b.kind==='trol'){c.strokeStyle='#ffb300';c.lineWidth=Math.max(lw,B*.04);c.beginPath();c.moveTo(-.48*L,-B*.38);c.lineTo(-.42*L,-B*.38);c.lineTo(-.42*L,B*.38);c.lineTo(-.48*L,B*.38);c.stroke()}
 }
 if(plen>38){const lay=openLayout(b);for(const it of lay.items){drawAmenTop(c,it.id,it.x,it.y,it.w,it.h,t,px);if(it.id==='helipad'&&b.heli)drawHeliTop(c,it.x+it.w/2,it.y+it.h/2,Math.min(it.w,it.h)*.42,b.heli,t)}
  if(o.people){const g=guestsOf(b),R=rng(b.id+'p'),z=[];for(const kz in lay.zones){const Z=lay.zones[kz];if(Z.x1-Z.x0>.8)z.push(Z)}if(!z.length)z.push({x0:-.4*L,x1:.3*L,w:B*.5});
   const st=b.staff||[];for(let i=0;i<g+st.length;i++){const Z=z[i%z.length],bx=Z.x0+R()*(Z.x1-Z.x0),by=(R()-.5)*Z.w*.8,ph=R()*6,amp=.4+R()*.6;const X=bx+Math.sin(t*.5+ph)*amp*Math.min(1,(Z.x1-Z.x0)*.2),Y=by+Math.cos(t*.4+ph)*amp*.4;
    drawPersonTop(c,X,Y,i<g?CLOTH[i%CLOTH.length]:(STAFF_COL[st[i-g]]||'#fff'),SKIN[i%SKIN.length],Math.max(.95,Math.min(1.3,L/28)),ph+Math.sin(t*.35+ph)*.5)}}}
 if(o.detail){c.fillStyle='#e30a17';const fx=-L/2-L*.035;c.fillRect(fx,-L*.012,L*.04,L*.026);c.fillStyle='#fff';c.beginPath();c.arc(fx+L*.017,L*.001,L*.007,0,7);c.fill();c.fillStyle='#e30a17';c.beginPath();c.arc(fx+L*.02,L*.001,L*.0058,0,7);c.fill();
  if(plen>120){c.save();c.translate(-L*.475,0);c.rotate(-Math.PI/2);c.fillStyle=isLight(hull)?'#1d3557':'#fff';c.font=`800 ${Math.min(B*.09,1.2)}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(b.name,0,0);c.restore()}}
}

/* ---------- Kesit (yandan) görünüm ---------- */
const HAIR=['#2b1b11','#4a2c18','#8a5a2b','#d8c08a','#1a1a1a','#6d4c2f','#b03a2e'];
function drawPerson(c,x,yf,cl,sk,t,ph,pose,s){
 s=s||1;const sw=Math.sin(t*1.6+ph),bob=pose==='dance'?Math.abs(Math.sin(t*5+ph))*.2:pose==='sit'?0:sw*.035,h=pose==='sit'?.6:1;
 const y=yf-bob,hair=HAIR[Math.floor(Math.abs(ph*7))%HAIR.length],leg='#2b3340';
 c.fillStyle='rgba(20,40,55,.2)';c.beginPath();c.ellipse(x,yf+.03*s,.3*s,.09*s,0,0,7);c.fill();
 if(pose==='sit'){c.fillStyle=leg;rr(c,x-.2*s,y-.52*s,.42*s,.16*s,.07*s);c.fill();rr(c,x+.08*s,y-.5*s,.15*s,.5*s,.06*s);c.fill()}
 else{const k=pose==='dance'?Math.sin(t*5+ph)*.09:sw*.05;c.fillStyle=leg;rr(c,x-.16*s+k,y-.78*s,.13*s,.8*s,.055*s);c.fill();rr(c,x+.03*s-k,y-.78*s,.13*s,.8*s,.055*s);c.fill();
  c.fillStyle='#1b2029';rr(c,x-.19*s+k,y-.08*s,.19*s,.1*s,.04*s);c.fill();rr(c,x+.01*s-k,y-.08*s,.19*s,.1*s,.04*s);c.fill()}
 const ty=y-(.75+.66*h)*s,th=.7*s*h+.06;
 c.fillStyle=cl;rr(c,x-.23*s,ty,.46*s,th,.15*s);c.fill();
 c.fillStyle='rgba(255,255,255,.18)';rr(c,x-.23*s,ty,.46*s,th*.3,.15*s);c.fill();
 c.fillStyle=sk;
 if(pose==='dance'){c.save();c.lineCap='round';c.strokeStyle=sk;c.lineWidth=.12*s;c.beginPath();c.moveTo(x-.2*s,ty+.16*s);c.lineTo(x-.42*s,ty-(.3+Math.sin(t*6+ph)*.22)*s);c.moveTo(x+.2*s,ty+.16*s);c.lineTo(x+.44*s,ty-(.26+Math.cos(t*6+ph)*.22)*s);c.stroke();c.restore()}
 else{rr(c,x-.3*s,ty+.1*s,.1*s,.42*s,.05*s);c.fill();rr(c,x+.2*s,ty+.1*s,.1*s,.42*s,.05*s);c.fill()}
 const hy=ty-.22*s;c.fillStyle=sk;c.beginPath();c.arc(x,hy,.21*s,0,7);c.fill();
 c.fillStyle=hair;c.beginPath();c.arc(x,hy-.03*s,.215*s,Math.PI*1.05,Math.PI*2.1);c.fill();
 c.fillStyle='rgba(30,25,20,.75)';c.beginPath();c.arc(x+.07*s,hy+.02*s,.035*s,0,7);c.fill();
}
function cutGeom(b){
 const L=b.len,fb=.55+L*.055,dr=draftOf(b)*.9,h=clamp(L*.11,1.7,2.6),sp=supers(b);
 const lvl=sp.map((s,i)=>({x0:s.x0,x1:s.x1,y1:-fb-i*h,y0:-fb-(i+1)*h*(s.low?.45:s.canopy?.95:1),low:s.low,canopy:s.canopy}));
 return{L,fb,dr,h,lvl,band:Math.min(1.1,fb*.42)};
}
function cutRooms(b){
 const g=cutGeom(b),L=b.len,rooms=[],am=b.amen.slice(),inter=am.filter(a=>!AMEN[a].open&&!AMEN[a].fly),open=am.filter(a=>AMEN[a].open);
 // alt güverte
 const lx0=-.4*L,lx1=.3*L,ly0=-g.fb+g.band,ly1=Math.min(g.dr*.55,.9);
 const lower=[];const eng=Math.max(.16*L,2.4);
 if(b.kind==='balikci'||b.kind==='trol'){rooms.push({id:'makine',x:lx0,y:ly0,w:eng,h:ly1-ly0,lower:1});rooms.push({id:'ambar',x:lx0+eng,y:ly0,w:lx1-lx0-eng,h:ly1-ly0,lower:1})}
 else{rooms.push({id:'makine',x:lx0,y:ly0,w:eng,h:ly1-ly0,lower:1});
  for(const a of['spa','spor'])if(inter.includes(a)&&b.kind==='superyat'){lower.push(a);inter.splice(inter.indexOf(a),1)}
  let rest=lx1-lx0-eng;const items=lower.slice();const nc=b.kind==='gezi'?0:Math.max(1,Math.min(cabinsOf(b),Math.floor((rest-items.length*3)/3)));for(let i=0;i<nc;i++)items.push('kabin');if(b.kind==='gezi')items.push('depo');
  const w=rest/items.length;items.forEach((a,i)=>rooms.push({id:a,x:lx0+eng+i*w,y:ly0,w,h:ly1-ly0,lower:1}))}
 // üst yapı katları
 const lv=g.lvl;const perLv=lv.map(()=>[]);
 if(lv.length&&AMEN_KINDS.has(b.kind)&&!lv[0].low&&!lv[0].canopy){
  const order=['restoran','sinema','kulup','spa','spor'];
  inter.sort((a,b2)=>order.indexOf(a)-order.indexOf(b2));
  inter.forEach((a,i)=>{const li=lv.length>1?(a==='restoran'?0:1+(i%(lv.length-1))):0;perLv[li].push(a)});
  const bridge=lv.length>1?1:0;perLv[bridge].push('kopru');
  perLv.forEach((p,i)=>{if(!p.filter(x=>x!=='kopru').length)p.unshift(i===0?'salon':i===lv.length-1&&lv.length>2?'salon':'salon')});
  if(open.includes('bar')&&perLv[0].length<3&&b.kind==='superyat'){}
  lv.forEach((l,i)=>{const items=perLv[i].filter(x=>x!=='kopru'),hasB=perLv[i].includes('kopru'),rake=(l.y1-l.y0)*.9,x1=l.x1-rake*.4;const bw=hasB?Math.max(2.2,(x1-l.x0)*.22):0;const w=(x1-l.x0-bw)/Math.max(1,items.length);
   items.forEach((a,j)=>rooms.push({id:a,x:l.x0+j*w,y:l.y0,w,h:l.y1-l.y0,lv:i}));if(hasB)rooms.push({id:'kopru',x:x1-bw,y:l.y0,w:bw+rake*.4,h:l.y1-l.y0,lv:i,front:1})});
 }else if(lv.length&&lv[0].low){rooms.push({id:'salon',x:lv[0].x0,y:lv[0].y0,w:lv[0].x1-lv[0].x0,h:lv[0].y1-lv[0].y0,lv:0,low:1})}
 else if(lv.length&&!lv[0].canopy){rooms.push({id:'kopru',x:lv[0].x0,y:lv[0].y0,w:lv[0].x1-lv[0].x0,h:lv[0].y1-lv[0].y0,lv:0,front:1})}
 // açık alanlar
 const opens=[];if(lv.length&&!lv[0].canopy){const top=lv[lv.length-1];
  const zones=[{k:'aft',x0:-.46*L,x1:lv[0].x0-.01*L,y:-g.fb,cap:2},{k:'top',x0:top.x0+.2,x1:top.x1-(top.y1-top.y0)*.6,y:top.y0,cap:top.low?0:2},{k:'bow',x0:lv[0].x1+.02*L,x1:.4*L,y:-g.fb*1.12,cap:b.kind==='katamaran'?0:1}];
  const pref={helipad:b.kind==='superyat'?['bow','top']:['top','bow'],havuz:['aft','top'],jakuzi:['top','bow','aft'],parti:['top','aft'],bar:['aft','top'],kort:['top','bow']};
  for(const a of open){for(const z of pref[a]){const Z=zones.find(q=>q.k===z);Z.items=Z.items||[];if(Z.items.length<Z.cap&&Z.x1-Z.x0>1.2&&!Z.items.includes('helipad')&&!(a==='helipad'&&Z.items.length)){Z.items.push(a);break}}}
  for(const Z of zones){const it=Z.items||[];if(!it.length&&Z.k==='bow'&&Z.x1-Z.x0>2&&AMEN_KINDS.has(b.kind)&&b.kind!=='katamaran')it.push('sunpad');const w=(Z.x1-Z.x0)/Math.max(1,it.length);it.forEach((a,i)=>opens.push({id:a,x:Z.x0+i*w,w,y:Z.y,zone:Z.k}))}
 }
 return{g,rooms,opens};
}
function hullSidePath(c,b,g){const L=b.len,fb=g.fb,dr=g.dr,bu=fb*1.3,trad=b.kind==='gulet'||b.kind==='balikci'||b.kind==='trol';c.beginPath();
 c.moveTo(-L*.485,-fb);c.lineTo(L*.18,-fb);c.bezierCurveTo(L*.34,-fb,L*.45,-bu*.96,L*.505,-bu);
 if(trad){c.bezierCurveTo(L*.5,-fb*.25,L*.47,dr*.75,L*.34,dr)}else{c.bezierCurveTo(L*.47,-fb*.55,L*.43,dr*.3,L*.32,dr*.82);c.quadraticCurveTo(L*.24,dr,L*.12,dr)}
 c.lineTo(-L*.3,dr);c.bezierCurveTo(-L*.41,dr,-L*.47,dr*.5,-L*.5,-fb*.12);c.lineTo(-L*.485,-fb);c.closePath()}
const ROOM_NAME={kabin:'Kabin',makine:'Makine dairesi',ambar:'Balık ambarı',salon:'Salon',restoran:'Restoran',sinema:'Sinema',spa:'Spa',spor:'Spor salonu',kulup:'Gece kulübü',kopru:'Kaptan köşkü',depo:'Depo',havuz:'Havuz',jakuzi:'Jakuzi',parti:'Parti güvertesi',bar:'Bar',helipad:'Helikopter pisti',sunpad:'Güneşlenme',sauna:'Sauna ve hamam',jetski:'Jet ski garajı',dalis:'Dalış merkezi',cocuk:'Çocuk kulübü',beach:'Beach club',kort:'Spor kortu',denizalti:'Mini denizaltı'};
function drawRoom(c,r,b,t,px,R){
 const {x,y,w,h}=r,fl=y+h,lw=1/px;c.lineWidth=lw;
 const bg={sinema:'#1e2731',kulup:'#22123f',spa:'#e3f4ee',spor:'#e3e8eb',makine:'#d5dade',ambar:'#cfe3ea',kopru:'#eef4f7',restoran:'#fff4df',kabin:'#fbf5ea',salon:'#f7f1e6',depo:'#ece4d6'}[r.id]||'#f6f1e7';
 c.fillStyle=bg;c.fillRect(x,y,w,h);
 const cx=x+w/2;
 switch(r.id){
  case'kabin':{c.fillStyle='#ffffff';rr(c,x+w*.15,fl-.55,w*.7,.42,.08);c.fill();c.fillStyle='#8fb3d9';rr(c,x+w*.15,fl-.6,w*.2,.18,.06);c.fill();c.fillStyle='#b98550';c.fillRect(x+w*.12,fl-.95,.12,.82);if(r.lower){c.fillStyle='#9bd4f2';c.beginPath();c.arc(cx,y+h*.4,Math.min(.25,h*.15),0,7);c.fill();c.strokeStyle='#90a4ae';c.stroke()}break}
  case'makine':{const n=b.eng.n;for(let i=0;i<n;i++){const ex=x+w*(.12+i*(.76/n)),ew=w*.7/n;c.fillStyle='#78909c';rr(c,ex,fl-Math.min(1.1,h*.55),ew,Math.min(1.1,h*.55),.1);c.fill();c.fillStyle='#ef6c00';c.fillRect(ex+ew*.1,fl-Math.min(1.1,h*.55)-.12,ew*.8,.12);c.strokeStyle='#546e7a';c.beginPath();c.moveTo(ex+ew*.5,fl-Math.min(1.1,h*.55));c.lineTo(ex+ew*.5,y+.1);c.stroke()}break}
  case'ambar':{const n=Math.max(3,Math.floor(w/.7));for(let i=0;i<n;i++)for(let j=0;j<2;j++){const fx=x+w*.06+i*(w*.88/n),fy=fl-.2-j*.25;c.fillStyle=j?'#90a4ae':'#b0bec5';c.beginPath();c.ellipse(fx+.2,fy,.22,.09,0,0,7);c.fill();c.beginPath();c.moveTo(fx-.02,fy);c.lineTo(fx-.12,fy-.08);c.lineTo(fx-.12,fy+.08);c.fill()}break}
  case'salon':{c.fillStyle='#4f6d8f';rr(c,x+w*.12,fl-.55,w*.45,.5,.12);c.fill();c.fillStyle='#41597a';rr(c,x+w*.12,fl-.85,w*.08,.8,.05);c.fill();c.fillStyle='#c99a62';c.fillRect(x+w*.62,fl-.35,w*.2,.08);c.fillStyle='#111';if(!r.low)c.fillRect(x+w*.6,y+h*.25,w*.25,h*.22);c.fillStyle='#4caf50';c.beginPath();c.arc(x+w*.9,fl-.45,.22,0,7);c.fill();break}
  case'restoran':{c.fillStyle='#fff';c.fillRect(x+w*.2,fl-.75,w*.6,.08);c.fillStyle='#8d6e63';c.fillRect(x+w*.25,fl-.7,.08,.7);c.fillRect(x+w*.72,fl-.7,.08,.7);c.strokeStyle='#bfa37a';c.beginPath();c.moveTo(cx,y);c.lineTo(cx,y+h*.25);c.stroke();c.fillStyle='#ffd54f';c.beginPath();c.arc(cx,y+h*.28,.15,0,7);c.fill();break}
  case'sinema':{c.fillStyle='#e3f2fd';c.fillRect(x+w*.86,y+h*.15,w*.06,h*.55);c.fillStyle='rgba(227,242,253,.12)';c.beginPath();c.moveTo(x+w*.08,y+h*.25);c.lineTo(x+w*.86,y+h*.12);c.lineTo(x+w*.86,y+h*.72);c.closePath();c.fill();c.fillStyle='#c62828';for(let i=0;i<3;i++){rr(c,x+w*(.15+i*.22),fl-.55,w*.14,.5,.08);c.fill()}break}
  case'spa':{c.fillStyle='#fff';rr(c,x+w*.15,fl-.6,w*.5,.16,.05);c.fill();c.fillStyle='#80cbc4';c.fillRect(x+w*.18,fl-.44,.08,.44);c.fillRect(x+w*.58,fl-.44,.08,.44);c.strokeStyle='rgba(255,255,255,.9)';for(let i=0;i<3;i++){c.beginPath();for(let k=0;k<8;k++){const X=x+w*(.25+i*.15)+Math.sin(k*.9+t*2+i)*.08,Y=fl-.7-k*.12;k?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}c.fillStyle='#43a047';c.beginPath();c.arc(x+w*.85,fl-.4,.25,0,7);c.fill();break}
  case'spor':{c.fillStyle='#455a64';c.fillRect(x+w*.12,fl-.15,w*.35,.15);c.fillRect(x+w*.4,fl-1.1,.08,1);c.fillStyle='#263238';for(let i=0;i<3;i++){c.fillRect(x+w*(.6+i*.1),fl-.5,.05,.5);c.fillRect(x+w*(.6+i*.1)-.08,fl-.5,.2,.08)}break}
  case'kulup':{for(let i=0;i<6;i++){c.fillStyle=`hsla(${(i*60+t*120)%360},90%,60%,.85)`;c.fillRect(x+w*(.05+i*.15),fl-.1,w*.14,.1)}c.fillStyle='#e0e0e0';c.beginPath();c.arc(cx,y+.35,.2,0,7);c.fill();for(let i=0;i<5;i++){const an=t*1.5+i*1.26;c.fillStyle=`hsla(${i*72},90%,65%,.35)`;c.beginPath();c.moveTo(cx,y+.35);c.lineTo(cx+Math.cos(an)*w*.45,y+h*.9);c.lineTo(cx+Math.cos(an+.12)*w*.45,y+h*.9);c.fill()}break}
  case'kopru':{c.fillStyle='#b3e5fc';c.beginPath();c.moveTo(x+w*.45,y+h*.15);c.lineTo(x+w*.92,y+h*.15);c.lineTo(x+w,y+h*.55);c.lineTo(x+w*.45,y+h*.55);c.fill();c.fillStyle='#37474f';c.fillRect(x+w*.4,fl-.8,w*.45,.15);c.strokeStyle='#6d4c41';c.lineWidth=.08;c.beginPath();c.arc(x+w*.55,fl-1.05,.22,0,7);c.stroke();c.lineWidth=lw;break}
  case'depo':{c.fillStyle='#bcaaa4';for(let i=0;i<3;i++)c.fillRect(x+w*(.15+i*.25),fl-.45,w*.18,.45);break}
 }
 c.strokeStyle='rgba(40,60,75,.45)';c.lineWidth=lw;c.strokeRect(x,y,w,h);
}
function drawOpen(c,o,b,t,px,yFloor){
 const {x,w}=o,y=yFloor,lw=1/px;c.lineWidth=lw;
 if(o.id==='havuz'){const d=Math.min(1.3,w*.25);c.fillStyle='rgba(120,200,240,.35)';c.fillRect(x+w*.05,y-d,w*.9,d);c.fillStyle='#3fb6e8';c.beginPath();c.moveTo(x+w*.05,y);for(let k=0;k<=12;k++){c.lineTo(x+w*(.05+k*.075),y-d*.85+Math.sin(k+t*2.5)*.05)}c.lineTo(x+w*.95,y);c.closePath();c.fill();c.strokeStyle='#e1f5fe';c.strokeRect(x+w*.05,y-d,w*.9,d);
  c.fillStyle='#e0ac69';for(let i=0;i<2;i++){c.beginPath();c.arc(x+w*(.3+i*.35)+Math.sin(t+i)*.2,y-d*.85,.18,0,7);c.fill()}}
 else if(o.id==='jakuzi'){const r=Math.min(.9,w*.3);c.fillStyle='#eceff1';rr(c,o.x+w/2-r,y-.75,r*2,.75,.25);c.fill();c.fillStyle='#55cbe0';c.fillRect(o.x+w/2-r*.85,y-.68,r*1.7,.12);c.fillStyle='#fff';for(let i=0;i<5;i++){c.beginPath();c.arc(o.x+w/2-r*.7+i*r*.35,y-.75-((t*1.5+i*.3)%1)*.4,.05,0,7);c.fill()}}
 else if(o.id==='parti'){c.fillStyle='#212121';rr(c,x+w*.05,y-1,w*.18,1,.08);c.fill();c.strokeStyle='#999';c.beginPath();c.moveTo(x,y-2.2);c.quadraticCurveTo(x+w/2,y-1.5,x+w,y-2.2);c.stroke();for(let i=0;i<9;i++){const X=x+w*i/8,Y=y-2.2+Math.sin(i/8*Math.PI)*.65;c.fillStyle=`hsl(${(i*45+t*90)%360},90%,${(i+Math.floor(t*4))%2?65:45}%)`;c.beginPath();c.arc(X,Y,.09,0,7);c.fill()}}
 else if(o.id==='bar'){c.fillStyle='#6d4c41';c.fillRect(x+w*.1,y-1.05,w*.55,1.05);c.fillStyle='#c99a62';c.fillRect(x+w*.08,y-1.12,w*.6,.1);for(let i=0;i<4;i++){c.fillStyle=CLOTH[i+2];c.fillRect(x+w*(.15+i*.1),y-1.4,.08,.28)}}
 else if(o.id==='helipad'){c.fillStyle='#ffd54f';c.fillRect(x+w*.1,y-.06,w*.8,.06);const hx=x+w/2,hy=y-.25;c.fillStyle='#eceff1';c.beginPath();c.ellipse(hx,hy-.55,1.1,.55,0,0,7);c.fill();c.fillStyle='#1d3557';c.beginPath();c.ellipse(hx+.45,hy-.65,.45,.3,0,0,7);c.fill();c.strokeStyle='#90a4ae';c.lineWidth=.12;c.beginPath();c.moveTo(hx-.9,hy-.6);c.lineTo(hx-2.6,hy-.85);c.moveTo(hx-.7,hy);c.lineTo(hx+.9,hy);c.moveTo(hx,hy-1.1);c.lineTo(hx,hy-1.25);c.stroke();c.strokeStyle='#37474f';c.lineWidth=.08;const rot=Math.sin(t*.7)*.6;c.beginPath();c.moveTo(hx-2.2-rot,hy-1.28);c.lineTo(hx+2.2+rot,hy-1.28);c.stroke();c.lineWidth=lw}
 else if(o.id==='sunpad'){c.fillStyle='#f3ead7';rr(c,x+w*.1,y-.3,w*.75,.3,.1);c.fill();c.fillStyle='#ff8a65';rr(c,x+w*.12,y-.45,w*.18,.18,.06);c.fill()}
}
function drawBoatCut(c,b,o){
 const k=KINDS[b.kind],L=b.len,px=o.px,t=o.t||0,lw=1/px,hull=b.color||k.hull;
 const lay=cutRooms(b),g=lay.g,R=rng(b.id+'c');
 // salma & yelken direği arkada
 if(b.kind==='yelkenli'){c.fillStyle=shade(hull,-.4);c.beginPath();c.moveTo(-.05*L,g.dr);c.lineTo(.12*L,g.dr);c.lineTo(.08*L,g.dr+L*.14);c.lineTo(0,g.dr+L*.14);c.closePath();c.fill()}
 // gövde
 hullSidePath(c,b,g);c.fillStyle=hull;c.fill();c.strokeStyle=isLight(hull)?'#8aa1b1':shade(hull,-.4);c.lineWidth=lw*1.5;c.stroke();
 c.save();hullSidePath(c,b,g);c.clip();c.fillStyle=shade(hull,-.12);c.fillRect(-L/2,-g.fb+g.band,L,.08);c.fillStyle='#b23a3a';c.fillRect(-L/2,-.05,L,g.dr+1);c.fillStyle='#1d3557';c.fillRect(-L/2,-.18,L,.13);c.restore();
 // odalar (kesit)
 if(!o.ext){c.save();hullSidePath(c,b,g);c.clip();for(const r of lay.rooms)if(r.lower)drawRoom(c,r,b,t,px,R);c.restore();for(const r of lay.rooms)if(!r.lower)drawRoom(c,r,b,t,px,R)}
 else{const lux=b.kind==='motoryat'||b.kind==='superyat';
  if(L>9){const pr=Math.min(.22,g.fb*.09),py=-g.fb*.42,n=Math.max(3,Math.round(L/5));c.fillStyle=lux?'#1c2b38':'rgba(20,40,60,.75)';for(let i=0;i<n;i++){const X=-.3*L+i*(.55*L/Math.max(1,n-1));c.beginPath();c.arc(X,py,pr,0,7);c.fill()}}
  g.lvl.forEach((l,i)=>{if(l.canopy)return;const hh=l.y1-l.y0,sl=Math.min(hh*.9,(l.x1-l.x0)*.3),top=i===g.lvl.length-1&&g.lvl.length>1&&lux;
   c.fillStyle=top?'#f2f4f5':'#fafbfb';c.beginPath();c.moveTo(l.x0,l.y1);c.lineTo(l.x1,l.y1);c.lineTo(l.x1-sl,l.y0);c.lineTo(l.x0,l.y0);c.closePath();c.fill();c.strokeStyle='#9fb0bc';c.lineWidth=lw*1.2;c.stroke();
   const wy0=l.y0+hh*.22,wy1=l.y0+hh*.68,wx0=l.x0+(l.x1-l.x0)*.06,wx1=l.x1-sl*(1-(.22))-hh*.05;c.fillStyle=lux?'#22384a':'#2c4a63';c.beginPath();c.moveTo(wx0,wy1);c.lineTo(l.x1-sl*.32-hh*.06,wy1);c.lineTo(l.x1-sl*.78,wy0);c.lineTo(wx0,wy0);c.closePath();c.fill();
   c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.moveTo(wx0+(wx1-wx0)*.15,wy1);c.lineTo(wx0+(wx1-wx0)*.25,wy1);c.lineTo(wx0+(wx1-wx0)*.4,wy0);c.lineTo(wx0+(wx1-wx0)*.3,wy0);c.fill();
   c.fillStyle=top?'#26323d':'#e6ebef';c.fillRect(l.x0-.05,l.y0-.16,(l.x1-sl)-l.x0+.3,.16)})}
 // kat döşemeleri & tavan çizgileri
 for(const l of g.lvl){if(l.canopy){c.strokeStyle='#90a4ae';c.lineWidth=.08;for(let i=0;i<5;i++){const X=l.x0+(l.x1-l.x0)*i/4;c.beginPath();c.moveTo(X,l.y1);c.lineTo(X,l.y0);c.stroke()}c.lineWidth=lw;const n=12;for(let i=0;i<n;i++){c.fillStyle=i%2?'#fff':'#1e88e5';c.fillRect(l.x0+(l.x1-l.x0)*i/n,l.y0-.2,(l.x1-l.x0)/n+.01,.2)}continue}
  c.fillStyle='#e6ebef';c.fillRect(l.x0,l.y0-.14,l.x1-l.x0,.14);c.strokeStyle='#90a4ae';c.lineWidth=lw;c.strokeRect(l.x0,l.y0-.14,l.x1-l.x0,.14)}
 c.fillStyle='#d9a86c';c.fillRect(-L/2,-g.fb-.1,L*.86,.1);
 // reklam bandı
 c.fillStyle=isLight(hull)?'#1d3557':'#fff';c.font=`800 ${g.band*.55}px Nunito,sans-serif`;c.textAlign='left';c.textBaseline='middle';c.fillText(b.name,-.46*L,-g.fb+g.band*.5,L*.3);
 // korkuluklar
 c.strokeStyle='rgba(120,140,155,.8)';c.lineWidth=lw;const rail=(x0,x1,y)=>{c.beginPath();c.moveTo(x0,y-1);c.lineTo(x1,y-1);for(let X=x0;X<=x1;X+=Math.max(1,L/25)){c.moveTo(X,y);c.lineTo(X,y-1)}c.stroke()};
 if(g.lvl.length&&!g.lvl[0].canopy){rail(-.47*L,g.lvl[0].x0,-g.fb);const tp=g.lvl[g.lvl.length-1];if(!tp.low)rail(tp.x0,tp.x1-(tp.y1-tp.y0)*.6,tp.y0)}
 // açık alan aktiviteleri
 for(const op of lay.opens)drawOpen(c,op,b,t,px,op.y);
 // direkler, yelkenler, radar
 if(b.kind==='yelkenli'){const mx=.12*L,top=-g.fb-L*1.2;c.strokeStyle='#9aa5ad';c.lineWidth=.12;c.beginPath();c.moveTo(mx,-g.fb);c.lineTo(mx,top);c.stroke();c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.moveTo(mx-.1,top+.5);c.lineTo(mx-.1,-g.fb-1.3);c.lineTo(-.26*L,-g.fb-1.3);c.closePath();c.fill();c.strokeStyle='#cfd8dc';c.lineWidth=lw;c.stroke();c.fillStyle='rgba(245,248,250,.92)';c.beginPath();c.moveTo(mx+.1,top+.9);c.lineTo(.47*L,-g.fb*1.2);c.lineTo(mx+.15,-g.fb-1);c.closePath();c.fill();c.stroke();c.lineWidth=lw}
 if(b.kind==='gulet'){for(const[mx,hh]of[[.22*L,L*.75],[-.06*L,L*.6]]){c.strokeStyle='#5b3a1e';c.lineWidth=.16;c.beginPath();c.moveTo(mx,-g.fb);c.lineTo(mx,-g.fb-hh);c.stroke();c.fillStyle='#f5f0e6';c.fillRect(mx-hh*.35,-g.fb-1.6,hh*.35,.25)}c.lineWidth=.1;c.beginPath();c.moveTo(.5*L,-g.fb*1.28);c.lineTo(.6*L,-g.fb*1.35);c.stroke();c.lineWidth=lw}
 if(b.kind==='balikci'||b.kind==='trol'){const mx=b.kind==='trol'?.32*L:.2*L;c.strokeStyle='#5d4037';c.lineWidth=.1;c.beginPath();c.moveTo(mx,-g.fb);c.lineTo(mx,-g.fb-L*.35);c.stroke();c.fillStyle='#e30a17';c.fillRect(mx,-g.fb-L*.35,.6,.4);c.lineWidth=lw;
  if(b.kind==='trol'){c.strokeStyle='#ffb300';c.lineWidth=.16;c.beginPath();c.moveTo(-.48*L,-g.fb);c.lineTo(-.44*L,-g.fb-2.6);c.lineTo(-.38*L,-g.fb);c.stroke();c.lineWidth=lw}
  c.fillStyle='#8d6e63';rr(c,-.45*L,-g.fb-.6,.18*L,.6,.2);c.fill()}
 if(b.kind==='motoryat'||b.kind==='superyat'){const tp=g.lvl[g.lvl.length-1];const ax=tp.x1-(tp.y1-tp.y0)*1.1;c.fillStyle='#eceff1';c.beginPath();c.moveTo(ax-1.2,tp.y0);c.lineTo(ax-.4,tp.y0-1.3);c.lineTo(ax+.2,tp.y0-1.3);c.lineTo(ax,tp.y0);c.fill();c.fillStyle='#90a4ae';c.beginPath();c.arc(ax-.1,tp.y0-1.55,.3,0,7);c.fill();c.fillStyle='#e30a17';c.fillRect(-.5*L-.9,-g.fb-1.1,.85,.55)}
 // insanlar
 const st=(b.staff||[]).slice(),gN=guestsOf(b);let gi=0;
 const place=(x,yf,cl,pose,i)=>drawPerson(c,x,yf,cl,SKIN[i%SKIN.length],t,i*1.7,pose,Math.min(1,(yf<-g.fb-g.h*2.5?1:1)));
 const staffAt={kopru:'kaptan',makine:'makinist',restoran:'asci',bar:'barmen',parti:'dj',kulup:'dj',spa:'terapist',sinema:'operator',havuz:'cankurtaran',helipad:'pilot'};
 for(const r of (o.ext?[]:lay.rooms)){const s=staffAt[r.id];if(s&&st.includes(s)){place(r.x+r.w*.75,r.y+r.h,STAFF_COL[s],'stand',99);st.splice(st.indexOf(s),1)}
  if(r.id==='makine'||r.id==='ambar'||r.id==='depo'||r.id==='kopru')continue;
  const cap=r.id==='kabin'?1:r.id==='kulup'?4:2;for(let i=0;i<cap&&gi<gN;i++,gi++){const pose=r.id==='kulup'?'dance':r.id==='sinema'||r.id==='kabin'?'sit':'stand';place(r.x+r.w*(.25+i*.22),r.y+r.h-(pose==='sit'&&r.id==='sinema'?.05:0),CLOTH[gi%CLOTH.length],pose,gi)}}
 for(const op of lay.opens){const s=staffAt[op.id];if(s&&st.includes(s)){place(op.x+op.w*.85,op.y,STAFF_COL[s],'stand',98);st.splice(st.indexOf(s),1)}
  const cap=op.id==='parti'?4:op.id==='havuz'?1:op.id==='helipad'?0:2;for(let i=0;i<cap&&gi<gN;i++,gi++)place(op.x+op.w*(.2+i*.18),op.y,CLOTH[gi%CLOTH.length],op.id==='parti'?'dance':'stand',gi)}
 for(const s of st){place(-.42*L+R()*.2*L,-g.fb,STAFF_COL[s]||'#fff','stand',7)}
 if(b.kind==='balikci'||b.kind==='trol'){const kp=o.ext?null:lay.rooms.find(r=>r.id==='kopru');if(kp&&!(b.staff||[]).includes('kaptan'))place(kp.x+kp.w*.6,kp.y+kp.h,'#ffc83d','stand',3);place(-.3*L,-g.fb,'#ff7043','stand',5);if(L>10)place(-.18*L,-g.fb,'#2f80c3','stand',8)}
 if(b.kind==='gezi'){const l=g.lvl[0];for(let i=0;i<Math.min(10,Math.floor((l.x1-l.x0)/1.4));i++)place(l.x0+1+i*1.4,-g.fb,CLOTH[i%CLOTH.length],'sit',i)}
 // etiketler
 if(o.labels){c.font=`800 ${10/px}px Nunito,sans-serif`;c.textAlign='left';c.textBaseline='top';
  for(const r of lay.rooms){if(r.h*px<16||r.w*px<34)continue;const dark=r.id==='sinema'||r.id==='kulup';c.fillStyle=dark?'rgba(255,255,255,.85)':'rgba(20,45,60,.75)';let s=ROOM_NAME[r.id];if(r.id==='makine')s=`${b.eng.n>1?b.eng.n+' × ':''}${NF0(Math.round(b.eng.hp*(1+.15*((b.up&&b.up.motor)||0))))} HP`;c.fillText(s,r.x+3/px,r.y+3/px,r.w-6/px)}
  c.textBaseline='bottom';for(const op of lay.opens){if(op.id==='sunpad')continue;c.fillStyle='rgba(20,45,60,.85)';c.fillText(ROOM_NAME[op.id],op.x+2/px,op.y-(op.id==='helipad'?2.4:op.id==='parti'?2.4:1.6),op.w)}}
}
function NF0(n){return n.toLocaleString('tr-TR')}

/* ---------- Marina işletmeleri ---------- */
function drawBizTile(c,z,t,px,type,built){
 const {x,y,w,h}=z,lw=1/px;
 if(!type){c.fillStyle='rgba(255,255,255,.35)';rr(c,x,y,w,h,4);c.fill();c.setLineDash([3,2]);c.strokeStyle='rgba(30,70,40,.6)';c.lineWidth=Math.max(lw,.5);c.stroke();c.setLineDash([]);c.strokeStyle='rgba(30,70,40,.6)';c.lineWidth=Math.max(lw*2,1.2);c.beginPath();c.moveTo(x+w/2-5,y+h/2);c.lineTo(x+w/2+5,y+h/2);c.moveTo(x+w/2,y+h/2-5);c.lineTo(x+w/2,y+h/2+5);c.stroke();return}
 const col=BIZ[type].c;c.fillStyle='rgba(0,0,0,.12)';rr(c,x+1.5,y+2,w,h,4);c.fill();c.fillStyle='#fbfbf7';rr(c,x,y,w,h,4);c.fill();c.fillStyle=col;rr(c,x,y,w,Math.min(9,h*.25),4);c.fill();c.fillRect(x,y+4,w,Math.min(9,h*.25)-4);
 const cx=x+w*.5,cy=y+h*.58,s=Math.min(w,h)*.34;
 c.save();c.translate(cx,cy);
 switch(type){
  case'lunapark':{c.strokeStyle=col;c.lineWidth=s*.08;c.beginPath();c.arc(0,0,s,0,7);c.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4+t*.4;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*s,Math.sin(a)*s);c.stroke();c.fillStyle=CLOTH[i];c.beginPath();c.arc(Math.cos(a)*s,Math.sin(a)*s,s*.16,0,7);c.fill()}break}
  case'beach':{for(let i=-1;i<=1;i++){const ux=i*s*1.1;for(let k=0;k<6;k++){c.fillStyle=k%2?'#fff':col;c.beginPath();c.moveTo(ux,0);c.arc(ux,0,s*.5,k*Math.PI/3,(k+1)*Math.PI/3);c.fill()}}break}
  case'dondurma':{c.fillStyle='#e0a96d';c.beginPath();c.moveTo(-s*.35,-s*.1);c.lineTo(s*.35,-s*.1);c.lineTo(0,s*.9);c.fill();c.fillStyle=col;c.beginPath();c.arc(0,-s*.25,s*.42,0,7);c.fill();c.fillStyle='#8bc34a';c.beginPath();c.arc(s*.15,-s*.6,s*.2,0,7);c.fill();break}
  case'otopark':{c.fillStyle=col;rr(c,-s*.55,-s*.55,s*1.1,s*1.1,s*.15);c.fill();c.fillStyle='#fff';c.font=`900 ${s*.9}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('P',0,s*.05);for(let i=0;i<3;i++){c.fillStyle=CLOTH[i+1];rr(c,s*.8+i*0,-s*.7+i*s*.5,s*.6,s*.32,s*.08);c.fill()}break}
  case'wc':{c.fillStyle=col;c.font=`900 ${s*.85}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('WC',0,0);break}
  case'eglence':{for(let i=0;i<10;i++){const a=i*Math.PI/5+t*.6;c.strokeStyle=`hsl(${i*36},85%,55%)`;c.lineWidth=s*.1;c.beginPath();c.moveTo(Math.cos(a)*s*.35,Math.sin(a)*s*.35);c.lineTo(Math.cos(a)*s,Math.sin(a)*s);c.stroke()}c.fillStyle=col;c.beginPath();c.arc(0,0,s*.32,0,7);c.fill();break}
  case'avm':case'otel':{c.fillStyle=col;c.fillRect(-s*.9,-s*.6,s*1.8,s*1.2);c.fillStyle='#e3f2fd';for(let i=0;i<4;i++)for(let j=0;j<2;j++)c.fillRect(-s*.75+i*s*.4,-s*.45+j*s*.5,s*.25,s*.3);break}
  case'balik':{c.fillStyle=col;c.beginPath();c.ellipse(0,0,s*.7,s*.35,0,0,7);c.fill();c.beginPath();c.moveTo(s*.6,0);c.lineTo(s*1,-s*.35);c.lineTo(s*1,s*.35);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-s*.4,-s*.08,s*.08,0,7);c.fill();break}
  case'kafe':{c.fillStyle=col;rr(c,-s*.45,-s*.3,s*.8,s*.75,s*.12);c.fill();c.strokeStyle=col;c.lineWidth=s*.1;c.beginPath();c.arc(s*.4,s*.05,s*.2,-1.4,1.4);c.stroke();break}
  case'tamir':{c.strokeStyle=col;c.lineWidth=s*.22;c.beginPath();c.moveTo(-s*.6,s*.6);c.lineTo(s*.3,-s*.3);c.stroke();c.lineWidth=s*.14;c.beginPath();c.arc(s*.45,-s*.45,s*.3,0,5.5);c.stroke();break}
  case'yakit':{c.fillStyle=col;rr(c,-s*.45,-s*.6,s*.7,s*1.2,s*.1);c.fill();c.fillStyle='#fff';c.fillRect(-s*.3,-s*.45,s*.4,s*.3);c.strokeStyle=col;c.lineWidth=s*.1;c.beginPath();c.moveTo(s*.25,-s*.2);c.lineTo(s*.55,0);c.lineTo(s*.55,s*.5);c.stroke();break}
  case'villa':{c.fillStyle='#fbf8f0';c.fillRect(-s*.75,-s*.55,s*1.1,s*.8);c.fillStyle=col;c.beginPath();c.moveTo(-s*.85,-s*.55);c.lineTo(-s*.2,-s*.95);c.lineTo(s*.45,-s*.55);c.fill();c.fillStyle='#4fc3e8';c.fillRect(s*.45,-s*.1,s*.45,s*.6);c.fillStyle='#7fb7d8';c.fillRect(-s*.5,-s*.35,s*.25,s*.25);break}
  case'dalis':{c.fillStyle=col;c.fillRect(-s*.7,-s*.5,s*1.4,s*1);c.strokeStyle='#fff';c.lineWidth=s*.2;c.beginPath();c.moveTo(-s*.7,-s*.5);c.lineTo(s*.7,s*.5);c.stroke();break}
  case'yelken':{c.fillStyle=col;c.beginPath();c.moveTo(-s*.05,-s*.95);c.lineTo(-s*.05,s*.45);c.lineTo(-s*.8,s*.45);c.closePath();c.fill();c.fillStyle='#90caf9';c.beginPath();c.moveTo(s*.08,-s*.7);c.lineTo(s*.08,s*.45);c.lineTo(s*.6,s*.45);c.closePath();c.fill();c.fillStyle='#5d4037';c.fillRect(-s*.9,s*.5,s*1.6,s*.18);break}
  case'yatkulup':{c.strokeStyle=col;c.lineWidth=s*.16;c.lineCap='round';c.beginPath();c.moveTo(0,-s*.6);c.lineTo(0,s*.7);c.moveTo(-s*.4,-s*.25);c.lineTo(s*.4,-s*.25);c.stroke();c.beginPath();c.arc(0,s*.15,s*.55,.2,Math.PI-.2);c.stroke();c.beginPath();c.arc(0,-s*.75,s*.16,0,7);c.stroke();break}
  case'marinaofis':{c.fillStyle='#fff';c.fillRect(-s*.8,-s*.55,s*1.6,s*1.1);c.fillStyle=col;c.fillRect(-s*.8,-s*.55,s*1.6,s*.28);c.fillStyle='#7fb7d8';for(let i=0;i<3;i++)c.fillRect(-s*.6+i*s*.45,-s*.12,s*.3,s*.3);break}
  case'market':{c.strokeStyle=col;c.lineWidth=s*.12;c.beginPath();c.moveTo(-s*.8,-s*.5);c.lineTo(-s*.5,-s*.5);c.lineTo(-s*.3,s*.3);c.lineTo(s*.6,s*.3);c.lineTo(s*.75,-s*.25);c.lineTo(-s*.42,-s*.25);c.stroke();c.fillStyle=col;c.beginPath();c.arc(-s*.2,s*.55,s*.12,0,7);c.arc(s*.5,s*.55,s*.12,0,7);c.fill();break}
 }
 c.restore();
 if(built){c.fillStyle='#ffc83d';c.beginPath();c.arc(x+w-6,y+h-6,3.2,0,7);c.fill()}
}

/* ---------- 3B dönen görünüm (ortografik, ressam algoritması) ---------- */
const CUST_EMO=['⚓','🌊','🐬','🦈','🐙','⭐','❤️','🔥','👑','🇹🇷','☀️','🌙','🦅','🏆'];
const CUST_TXT=['#ffffff','#0d2b3a','#d4a017','#c0392b','#1e6fd9'];
const CUST_STR=['','#d4a017','#0d2b3a','#c0392b','#1e6fd9','#2bb3a3'];
function hexRgb(h){h=String(h||'#ffffff').replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16)||0;return[(n>>16)&255,(n>>8)&255,n&255]}
function v3sub(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
function v3cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function v3dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function v3norm(a){const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}
let G_ZF=-1;
function boat3D(b){
 const k=KINDS[b.kind]||KINDS.motoryat,L=b.len,B=L*k.beam,cat=b.kind==='katamaran',F=[],LABS=[],cust=b.cust||{},kind=b.kind;
 const VREF={balikci:8.5,trol:20,gezi:18,yelkenli:17,katamaran:18,gulet:25,superyat:60,motoryat:20},Hs=VREF[b.kind]||L,FBR={balikci:.12,trol:.11,gezi:.103,yelkenli:.105,katamaran:.103,gulet:.094,superyat:.08},Fb=b.kind==='motoryat'?Math.min(7,Hs*.112):Hs*(FBR[b.kind]||.1),sharp=k.sharp||.33,LW=Hs/20;
 const hullC=hexRgb(b.color||k.hull),deckC=hexRgb(b.kind==='balikci'?'#dde2e6':b.kind==='yelkenli'?'#eeebe4':(k.deck||'#e9d3ad')),stripe=cust.s?hexRgb(cust.s):null;
 let LY=1,OC=null;const add=(pts,col,ctr,o)=>{const f=Object.assign({pts,col,ctr,ly:LY,oc:OC},o||{});F.push(f);return f};let deckF=null,roofF=null;
 const zd=x=>Fb*(1+(kind==='balikci'?.42:kind==='gulet'?.38:.2)*Math.max(0,(x/L+.5-.6)/.4));
 // kuş bakışındaki hullPath ile aynı plan
 const outline=(Lh,Bh,cx,sh)=>{const s=cx-Lh/2,e=cx+Lh/2,h=Bh/2,P=[];
  for(let i=0;i<=3;i++){const t=i/3,x=s+Lh*.1*t*t,y=h*(.8+.2*Math.sin(t*Math.PI/2));P.push([x,y])}
  const xs=e-Lh*sh;for(let i=1;i<=5;i++){const t=i/5;P.push([s+Lh*.1+(xs-s-Lh*.1)*t,h])}
  const c1=[e-Lh*sh*.22,h*.92];for(let i=1;i<=8;i++){const t=i/8,a=(1-t)*(1-t),bb=2*(1-t)*t,cc=t*t;P.push([a*xs+bb*c1[0]+cc*e,a*h+bb*c1[1]])}
  return P};
 const hulls=cat?[{yc:-(B/2-B*.27/2),B:B*.27,sh:.36},{yc:B/2-B*.27/2,B:B*.27,sh:.36}]:[{yc:0,B,sh:sharp}];
 const txt=((cust.e?cust.e+' ':'')+(cust.t||b.name||'')).trim(),tcol=cust.c||(hullC[0]+hullC[1]+hullC[2]>380?'#0d2b3a':'#ffffff');
 hulls.forEach((H,hi)=>{const P=outline(L,H.B,0,H.sh),n=P.length;
  for(const sd of[-1,1])for(let i=0;i<n-1;i++){const a=P[i],c=P[i+1];
   const q=(f0,f1,col)=>add([[a[0],H.yc+sd*a[1]*(.84+.16*f0),zd(a[0])*f0],[c[0],H.yc+sd*c[1]*(.84+.16*f0),zd(c[0])*f0],[c[0],H.yc+sd*c[1]*(.84+.16*f1),zd(c[0])*f1],[a[0],H.yc+sd*a[1]*(.84+.16*f1),zd(a[0])*f1]],col,[(a[0]+c[0])/2,H.yc,zd(a[0])*.5],{sd,hi,hull:1,x0:a[0],x1:c[0]});
   if(stripe){q(0,.6,hullC);q(.6,.76,stripe);q(.76,1,hullC)}else if(cat){q(0,.08,hexRgb('#1f2f5c'));q(.08,1,hullC)}else if(kind==='balikci'){const rr=hullC.map(v=>Math.round(v+(255-v)*.6));q(0,.6,hullC);q(.6,.67,rr);q(.67,1,hullC)}else if(kind==='yelkenli'){q(0,.07,hexRgb('#1f3f8f'));q(.07,.84,hullC);q(.84,.89,[214,196,160]);q(.89,1,hullC)}else if(kind==='gulet'){const cr=[240,230,208],dk=hullC.map(v=>Math.round(v*.72));q(0,.06,[150,32,44]);q(.06,.4,cr);q(.4,.46,dk);q(.46,.73,hullC);q(.73,.76,dk);q(.76,1,hullC)}else q(0,1,hullC)}
  const p0=P[0];add([[p0[0],H.yc-p0[1]*.84,0],[p0[0],H.yc+p0[1]*.84,0],[p0[0],H.yc+p0[1],zd(p0[0])],[p0[0],H.yc-p0[1],zd(p0[0])]],hullC,[p0[0]+1,H.yc,zd(p0[0])/2]);
  const top=[];for(const p of P)top.push([p[0],H.yc-p[1],zd(p[0])]);for(let i=n-1;i>=0;i--)top.push([P[i][0],H.yc+P[i][1],zd(P[i][0])]);const tf=add(top,hullC,[0,H.yc,-10],{top:1,decals:[],bias:cat?0:1e4,ly:2});
  if(!cat){const D=outline(L*.92,H.B*.8,-L*.012,H.sh*.97),dk=[];for(const p of D)dk.push([p[0],-p[1],zd(p[0])+.02]);for(let i=D.length-1;i>=0;i--)dk.push([D[i][0],D[i][1],zd(D[i][0])+.02]);tf.inner={pts:dk,col:deckC};deckF=tf}
  if(txt){const xa=-L*.36,xb=-L*.36+L*.34,zt=kind==='motoryat'?Fb*.27:cat?Fb*.38:kind==='balikci'?Fb*.52:kind==='gulet'?Fb*.7:Fb*.6,zb=kind==='motoryat'?Fb*.06:cat?Fb*.17:kind==='balikci'?Fb*.2:kind==='gulet'?Fb*.49:Fb*.14,hw=H.B/2*.985;
   if(!cat||H.yc<0)LABS.push({sd:-1,hi,x0:xa,x1:xb,o:[xa,H.yc-hw-.03,zt],ex:[1,0,0],ey:[0,.05,-1],w:xb-xa,h:zt-zb,text:txt,col:tcol});
   if(!cat||H.yc>0)LABS.push({sd:1,hi,x0:xa,x1:xb,o:[xb,H.yc+hw+.03,zt],ex:[-1,0,0],ey:[0,-.05,-1],w:xb-xa,h:zt-zb,text:txt,col:tcol})}});
{LY=0;const ln=(p1,p2,col,w)=>F.push({line:[p1,p2],col,w:w*LW,ly:0});const Tm=Math.max(.5,draftOf({kind:b.kind,len:Hs})*(kind==='yelkenli'?.45:.85)),ac=hexRgb(kind==='yelkenli'?'#1f3f8f':cat?'#dfe4e8':kind==='motoryat'||hullC[0]+hullC[1]+hullC[2]<200?'#24313d':'#8f2727'),bt=hullC[0]+hullC[1]+hullC[2]>380?[29,43,58]:[245,245,240];
  hulls.forEach((H,hi)=>{const P=outline(L,H.B,0,H.sh),n=P.length,dep=u=>u<.15?.55+.45*u/.15:u>.72?Math.max(.12,1-(u-.72)/.28*.88):1;
   for(const sd of[-1,1])for(let i=0;i<n-1;i++){const a=P[i],c2=P[i+1],ua=(a[0]+L/2)/L,uc=(c2[0]+L/2)/L,za=-Tm*dep(ua),zc=-Tm*dep(uc),kf=cat?.25:.1;
    add([[a[0],H.yc+sd*a[1]*.84,-Hs*.007],[c2[0],H.yc+sd*c2[1]*.84,-Hs*.007],[c2[0],H.yc+sd*c2[1]*.84,0],[a[0],H.yc+sd*a[1]*.84,0]],bt,[(a[0]+c2[0])/2,H.yc,-Hs*.0035],{uw:1});
    add([[a[0],H.yc+sd*a[1]*kf,za],[c2[0],H.yc+sd*c2[1]*kf,zc],[c2[0],H.yc+sd*c2[1]*.84,-Hs*.007],[a[0],H.yc+sd*a[1]*.84,-Hs*.007]],ac,[(a[0]+c2[0])/2,H.yc,za*.3],{uw:1})}
   const p0=P[0],z0=-Tm*dep(0);add([[p0[0],H.yc-p0[1]*.84,0],[p0[0],H.yc+p0[1]*.84,0],[p0[0],H.yc+p0[1]*.1,z0],[p0[0],H.yc-p0[1]*.1,z0]],hullC,[p0[0]+1,H.yc,z0/2],{uw:1})});
  if(kind==='yelkenli'){const kz=-Tm,kd=Hs*.12;add([[-.06*L,0,kz],[.1*L,0,kz],[.06*L,0,kz-kd],[-.03*L,0,kz-kd]],[40,52,64],null,{two:1});add([[-.4*L,0,-Tm*.3],[-.34*L,0,-Tm*.3],[-.35*L,0,-Tm*1.4],[-.39*L,0,-Tm*1.4]],[40,52,64],null,{two:1})}
  else{const px=-.4*L;ln([px,0,-Tm*.5],[px,0,-Tm*.95],[60,60,60],.15);F.push({pts:(()=>{const r=Math.max(.25,Tm*.28),o=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;o.push([px-.3,Math.cos(a)*r,-Tm*.95+Math.sin(a)*r])}return o})(),col:[205,160,60],two:1,ly:0})}
  const bottom=-Tm*(kind==='yelkenli'?1+Hs*.12/Tm:1),zf0=bottom-Hs*.04;G_ZF=zf0;
  for(const X of[-.25*L,.2*L]){const zk=-Tm*(X>0?.95:1)-(kind==='yelkenli'?L*.12:0)*0;for(const sd of[-1,1]){ln([X,sd*B*.42,zf0],[X,sd*B*.12,Math.max(zk,-Tm)],[58,66,78],.35);ln([X,sd*B*.42,zf0],[X,sd*B*.42,zf0+Hs*.001],[30,36,44],.6)}ln([X,-B*.42,zf0+Hs*.0025],[X,B*.42,zf0+Hs*.0025],[58,66,78],.3)}}
 LY=3;
 if(cat)deckF=add([[-.44*L,-B*.42,Fb*.98],[.28*L,-B*.42,Fb*.98],[.28*L,B*.42,Fb*.98],[-.44*L,B*.42,Fb*.98]],deckC,[0,0,-10],{top:1,bias:-.03,decals:[],ly:2});
 // düz yüzey çıkartması (güverte/çatı üstü)
 const decal=(x0,x1,w,z,col,o)=>{const d=Object.assign({pts:[[x0,-w/2,z],[x1,-w/2,z],[x1,w/2,z],[x0,w/2,z]],col},o||{}),tg=(o&&o.roof&&roofF)?roofF:deckF;if(tg)tg.decals.push(d);else add(d.pts,col,[0,0,-10],{top:1,bias:-.06})};
 const box=(x0,x1,w,z0,h,col,o)=>{o=o||{};const hw=w/2,t=o.taper||.92,v=[[x0,-hw,z0],[x1,-hw,z0],[x1,hw,z0],[x0,hw,z0],[x0,-hw*t,z0+h],[x1-(o.slope||0),-hw*t,z0+h],[x1-(o.slope||0),hw*t,z0+h],[x0,hw*t,z0+h]],ctr=[(x0+x1)/2,0,z0+h/2];
  const pOC=OC;OC=ctr;const f=(ids,x)=>add(ids.map(i=>v[i]),col,ctr,x);f([0,1,5,4],{win:o.win?'s':0});f([3,2,6,7],{win:o.win?'s':0});f([1,2,6,5],{win:o.front?'f':0});f([0,3,7,4],{win:o.win?'b':0});const tf2=f([4,5,6,7],{top:1,col2:o.roof,decals:[]});OC=pOC;return tf2};
 const sp=supers(b),line=(a,c,col,w)=>F.push({line:[a,c],col,w:w*LW,ly:LY});
 let roofZ=Fb;
 const prismX=(x0,x1,y0,y1,z0,hh,col)=>{const v=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z0+hh],[x1,y0,z0+hh],[x1,y1,z0+hh],[x0,y1,z0+hh]],ct=[(x0+x1)/2,(y0+y1)/2,z0+hh/2],pOC=OC;OC=ct;for(const ids of[[0,1,5,4],[3,2,6,7],[1,2,6,5],[0,3,7,4]])add(ids.map(i=>v[i]),col,ct);add([4,5,6,7].map(i=>v[i]),col,ct,{top:1});OC=pOC};
 const Pm=outline(L,B,0,sharp),hyAt=x=>{for(let i=0;i<Pm.length-1;i++){const a=Pm[i],c=Pm[i+1];if(x>=a[0]&&x<=c[0])return a[1]+(c[1]-a[1])*(x-a[0])/Math.max(1e-6,c[0]-a[0])}return B/2},
  hq=(xa,xb,za,zb,col,lean)=>{for(const sd of[-1,1]){const yy=(x,z)=>sd*(hyAt(x)*(.84+.16*z/Fb)+.06);const l=lean||0;add([[xa,yy(xa,za),za],[xb,yy(xb,za),za],[xb+l,yy(xb+l,zb),zb],[xa+l,yy(xa+l,zb),zb]],col,[(xa+xb)/2,0,(za+zb)/2],{ly:1.5})}};
 if(kind==='motoryat'&&!cat){const h=Math.min(3.4,Hs*.074),c0=sp[0],dark=[30,42,56],navy=hexRgb('#1f2b38'),cream=hexRgb('#efe6d6'),teak=hexRgb('#b5794a'),white=hexRgb('#f7f8f8');
  hq(-.34*L,-.08*L,Fb*.3,Fb*.56,dark,Fb*.2);hq(-.03*L,.2*L,Fb*.3,Fb*.56,dark,Fb*.2);
  for(let i=0;i<3;i++){const xa=.27*L+i*.022*L;hq(xa,xa+.016*L,Fb*.7,Fb*.8,dark,0)}
  hq(.36*L,.4*L,Fb*.2,Fb*.48,[70,82,94],0);
  decal(-.47*L,c0.x0-.01*L,B*.7,zd(-.4*L)+.04,teak);
  add([[-L/2-.04*L,-B*.36,.35],[-L/2+.01,-B*.36,.35],[-L/2+.01,B*.36,.35],[-L/2-.04*L,B*.36,.35]],teak,[-L/2,0,-5],{top:1,two:1});
  LY=3;box(c0.x0,c0.x1,c0.w,Fb,h,white,{win:1,front:1,slope:h*.55});
  const rz=Fb+h,rt=h*.13;LY=4;roofF=box(c0.x0-.015*L,c0.x1+.075*L,c0.w*1.08,rz,rt,white,{taper:1,slope:-.03*L});roofZ=rz+rt;
  LY=5;if(sp.length>1){const f=sp[1],fh=h*.46;box(f.x0,f.x1,f.w,roofZ,fh,navy,{taper:.96,slope:fh*.5,roof:hexRgb('#2a3846')});const sz=roofZ+fh;LY=6;
   prismX(f.x0+(f.x1-f.x0)*.42,f.x0+(f.x1-f.x0)*.62,-f.w*.22,f.w*.22,sz,Math.max(.22,h*.16),cream);
   if(sp.length>2){const g2=sp[2];roofF=box(g2.x0,g2.x1,g2.w,sz,fh*.8,white,{taper:.95,slope:fh*.4})}}
  LY=5;{const dr=Hs*.013,ax=c0.x0+.035*L;for(const cy of[-c0.w*.2,c0.w*.2]){prismX(ax-dr*.6,ax+dr*.6,cy-dr*.6,cy+dr*.6,roofZ,dr*.9,[236,238,240]);const o=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2;o.push([ax+Math.cos(a)*dr,cy+Math.sin(a)*dr,roofZ+dr*1.35])}add(o,[248,249,249],[ax,cy,roofZ],{top:1,two:1})}line([ax+dr*2.4,0,roofZ],[ax+dr*2.4,0,roofZ+dr*5.5],[235,238,240],.12)}
  LY=3;if(!b.amen.includes('helipad')){const fx0=c0.x1+.06*L,fx1=c0.x1+.2*L,fz=zd(fx1)+.05,shh=Hs*.015;decal(c0.x1+.02*L,.42*L,B*.62,zd(.25*L)+.04,teak);
   prismX(fx1-L*.025,fx1,-B*.24,B*.24,fz,shh*1.3,cream);prismX(fx0,fx1,-B*.24,-B*.24+.7,fz,shh,cream);prismX(fx0,fx1,B*.24-.7,B*.24,fz,shh,cream);prismX(fx0+.02*L,fx1-.035*L,-B*.12,B*.12,fz,shh*.55,teak)}}
 else if(cat){const white=[248,249,249],glass=[30,44,60],navy=hexRgb('#1f2f5c'),steel=[184,192,200],teak=hexRgb('#b5794a'),grey=[146,154,164];
  const zD=Fb*.98,h=Hs*.083,ib=B/2-B*.27,oc=B/2-B*.135;
  const hy=(H,x)=>{const P=outline(L,H.B,0,H.sh);for(let i=0;i<P.length-1;i++){const a=P[i],c=P[i+1];if(x>=a[0]&&x<=c[0])return a[1]+(c[1]-a[1])*(x-a[0])/Math.max(1e-6,c[0]-a[0])}return H.B/2};
  // gövde yan pencereleri (dış yüz)
  for(const H of hulls){const sd=Math.sign(H.yc)||1,yy=(x,z)=>H.yc+sd*(hy(H,x)*(.84+.16*z/Fb)+.04);
   const W=[[-.22*L,Fb*.45],[.27*L,Fb*.45],[.32*L,Fb*.7],[-.26*L,Fb*.7]];add(W.map(([x,z])=>[x,yy(x,z),z]),glass,[.03*L,H.yc,Fb*.57],{ly:1.5});
   const G2=[[.02*L,Fb*.5],[.06*L,Fb*.5],[.1*L,Fb*.66],[.06*L,Fb*.66]];add(G2.map(([x,z])=>[x,yy(x,z)+sd*.01,z]),[70,98,124],[.06*L,H.yc,Fb*.58],{ly:1.6})}
  // ön file ve çapraz boru
  LY=2;add([[.28*L,-ib,zD-.03],[.45*L,-ib,zD-.03],[.45*L,ib,zD-.03],[.28*L,ib,zD-.03]],grey,[.36*L,0,-10],{top:1,two:1,bias:-.02});
  LY=3;line([.45*L,-oc,zD+.05],[.45*L,oc,zD+.05],steel,.4);
  // arka basamaklar (tik)
  for(const H of hulls)for(let i=0;i<3;i++){const x0=-L/2-.03*L+i*.01*L;prismX(x0,-L/2+.004*L,H.yc-H.B*.3,H.yc+H.B*.3,Fb*(.12+.26*i),Fb*.07,teak)}
  // korkuluklar
  for(const H of hulls){const sd=Math.sign(H.yc)||1,y=H.yc+sd*H.B*.36,rh=Hs*.045;let prev=null;
   for(let x=.2*L;x<=.43*L+1e-6;x+=.0575*L){const z=zd(x),t=[x,y,z+rh];line([x,y,z],t,steel,.07);if(prev)line(prev,t,steel,.08);prev=t}}
  // kabin: beyaz taban, koyu cam bandı, çıkıntılı beyaz çatı
  const cx0=-.2*L,cx1=.18*L,cwd=B*.6;
  LY=3;box(cx0,cx1,cwd,zD,h*.22,white,{});
  LY=4;box(cx0+.008*L,cx1-.004*L,cwd*.97,zD+h*.22,h*.58,glass,{taper:.97,slope:h*.28,roof:glass});
  LY=5;const rz=zD+h*.8;roofF=box(cx0-.02*L,cx1+.012*L,cwd*1.06,rz,h*.16,white,{taper:1,slope:-.012*L});roofZ=rz+h*.16;
  decal(cx0+.04*L,cx0+.075*L,cwd*.16,roofZ+.03,[74,88,104],{roof:1});decal(.1*L,.13*L,cwd*.16,roofZ+.03,[74,88,104],{roof:1});
  // kabin yanı tutamak korkulukları
  for(const sd of[-1,1]){const y=sd*cwd*.52,a=[cx0+.04*L,y,zD+h*.24],c2=[cx1-.06*L,y,zD+h*.24];line([a[0],y,zD],a,steel,.06);line([c2[0],y,zD],c2,steel,.06);line(a,c2,steel,.07)}
  // arka gölgelik + dümen koltuğu
  {const hx0=-.46*L,hx1=-.3*L,hw=B*.32,hz=zD+Hs*.125;LY=4;
   for(const X of[hx0+.012*L,hx1-.006*L])for(const Y of[-hw,hw])line([X,Y,zD],[X,Y,hz],steel,.12);
   prismX(-.41*L,-.37*L,-B*.07,B*.07,zD,Hs*.028,white);prismX(-.415*L,-.405*L,-B*.07,B*.07,zD+Hs*.028,Hs*.04,white);
   LY=6;box(hx0,hx1+.012*L,hw*2.2,hz,Hs*.012,white,{taper:1})}
  // direk ve yelkenler
  {const mx=.07*L,m0=roofZ,m1=roofZ+Hs*.72,tk=[.45*L,0,zD+.05];LY=7;
   line([mx,0,m0],[mx,0,m1],steel,.34);line([mx,0,m1-Hs*.1],tk,steel,.06);
   const ft=[mx-.005*L,-B*.01,m0+Hs*.05],hd=[mx-.005*L,-B*.01,m1-Hs*.03],ck=[-.21*L,-B*.07,m0+Hs*.07];line([mx,0,m0+Hs*.05],[ck[0],ck[1],ck[2]-Hs*.012],steel,.14);
   add([ft,hd,ck],[250,250,248],null,{two:1,alpha:.97});
   const lp=(a,b2,t)=>[a[0]+(b2[0]-a[0])*t,a[1]+(b2[1]-a[1])*t,a[2]+(b2[2]-a[2])*t];
   LY=8;add([ft,ck,lp(ck,hd,.12),lp(ft,hd,.08)],navy,null,{two:1});
   LY=7;const jh=[mx+.004*L,B*.01,m1-Hs*.12],jc=[.13*L,B*.11,m0+Hs*.1];add([tk,jh,jc],[244,245,247],null,{two:1,alpha:.95});
   LY=8;add([jh,jc,lp(jc,tk,.16),lp(jh,tk,.05)],navy,null,{two:1})}
  }
 else if(kind==='motoryat'||kind==='superyat'){const h=Hs*(cat?.083:.045),z0=cat?Fb*.98:Fb;
  if(!cat)decal(-.455*L,-.305*L,B*.72,zd(-.4*L)+.04,hexRgb('#c99a62'));
  const last=sp.length-1;sp.forEach((s,i)=>{LY=3+i;const top=i===last&&sp.length>1;roofF=box(s.x0,s.x1,s.w,z0+i*h,top?h*.8:h,hexRgb(top?'#f4f6f6':'#fbfcfc'),{win:1,front:i<2,slope:i<2?h*.5:h*.15})});
  roofZ=z0+sp.length*h-(sp.length>1?h*.2:0);const tp=sp[sp.length-1];
   LY=3+sp.length;if(!cat&&L>12){const ht=h*.12,hx0=tp.x0+(tp.x1-tp.x0)*.12,hx1=tp.x1+(tp.x1-tp.x0)*.05;roofF=box(hx0,hx1,tp.w*1.04,roofZ,ht,hexRgb('#1d2a37'),{taper:1,roof:hexRgb('#243446')});roofZ+=ht}
    const prism=prismX;
   LY=4+sp.length;if(L>12){const dr=Hs*.012,ax=tp.x0+(tp.x1-tp.x0)*.25;for(const cy of[-tp.w*.22,tp.w*.22]){prism(ax-dr*.7,ax+dr*.7,cy-dr*.7,cy+dr*.7,roofZ,dr*1.1,[242,243,243]);const o=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2;o.push([ax+Math.cos(a)*dr,cy+Math.sin(a)*dr,roofZ+dr*1.5])}add(o,[248,249,249],[ax,cy,roofZ],{top:1,two:1})}line([ax+dr*2.2,0,roofZ],[ax+dr*2.2,0,roofZ+dr*5],[235,238,240],.12)}
   if(!cat){const hw=B/2,wz0=Fb*.36,wz1=Fb*.56,sl=Fb*.25;for(const sd of[-1,1])for(const[xa,xb]of[[-.3*L,-.07*L],[-.03*L,.15*L]]){const y=sd*(hw*(.84+.16*.46)+.05);add([[xa,y,wz0],[xb,y,wz0],[xb+sl,y,wz1],[xa+sl,y,wz1]],[28,42,56],[(xa+xb)/2,0,(wz0+wz1)/2],{ly:1.5})}
    LY=3;add([[-L/2-.035*L,-B*.34,Fb*.07],[-L/2+.01,-B*.34,Fb*.07],[-L/2+.01,B*.34,Fb*.07],[-L/2-.035*L,B*.34,Fb*.07]],hexRgb('#b5794a'),[-L/2,0,-5],{top:1,two:1});
    if(!b.amen.includes('helipad')){const fx0=sp[0].x1+.03*L,fx1=sp[0].x1+.15*L,fz=zd(sp[0].x1)+.05,cr=hexRgb('#efe6d6'),sh=Hs*.014;decal(fx0,fx1+.02*L,B*.5,fz,hexRgb('#b5794a'));prism(fx0,fx0+L*.022,-B*.22,B*.22,fz,sh,cr);prism(fx0,fx1,-B*.22,-B*.22+L*.01,fz,sh,cr);prism(fx0,fx1,B*.22-L*.01,B*.22,fz,sh,cr)}}
  }
 else if(kind==='balikci'){const white=[247,248,248],steel=[176,184,192],dark=[34,38,46],cap=[226,229,232],blue=hexRgb('#4f9fe3'),red=[214,40,40];
  const zD=Fb,h=Hs*.14,w=B*.7,x0=-.04*L,x1=.2*L;LY=3;
  // kıç güverte zemini
  decal(-.47*L,x0-.01*L,B*.78,zd(-.3*L)+.03,[214,218,222]);
  // kaptan köşkü: önde alçak blok, eğimli ön camlar, yan pencereler
  box(x1-.01*L,x1+.07*L,w*.78,zD,h*.32,white,{slope:h*.12});
  box(x0,x1,w,zD,h,white,{slope:h*.32});
  {const gl=[34,52,72],sl=h*.32,tp=.92,hw=w/2,yA=z=>hw*(1-(1-tp)*(z-zD)/h)+.025,za=zD+h*.4,zb=zD+h*.84,n=4,xs0=x0+.025*L,xs1=x1-sl*.84-.012*L,pw=(xs1-xs0)/n;
   for(const sd of[-1,1])for(let i=0;i<n;i++){const a=xs0+i*pw+pw*.1,c2=xs0+(i+1)*pw-pw*.1;add([[a,sd*yA(za),za],[c2,sd*yA(za),za],[c2,sd*yA(zb),zb],[a,sd*yA(zb),zb]],gl,[(a+c2)/2,0,(za+zb)/2],{ly:3.5})}
   const fx=z=>x1-sl*(z-zD)/h+.02,m=3;for(let i=0;i<m;i++){const y0=-hw*.86+i*(hw*1.72/m)+hw*.05,y1=y0+hw*1.72/m-hw*.1;add([[fx(za),y0*(1-(1-tp)*.4),za],[fx(za),y1*(1-(1-tp)*.4),za],[fx(zb),y1*(1-(1-tp)*.84),zb],[fx(zb),y0*(1-(1-tp)*.84),zb]],gl,[x1-sl*.6,0,(za+zb)/2],{ly:3.5})}}
  roofF=box(x0-.01*L,x1-h*.3+.012*L,w*1.04,zD+h,Hs*.012,white,{taper:1});roofZ=zD+h+Hs*.012;
  prismX(x1-h*.36,x1-h*.3,-w*.09,w*.09,roofZ,Hs*.012,red);
  // eğik direk kulesi + radar + ışıklar
  {const bx=x0+.05*L,tw=w*.09,th=Hs*.17,lean=.045*L,z0=roofZ,z1=roofZ+th,v=[[bx,-tw,z0],[bx+.05*L,-tw,z0],[bx+.05*L,tw,z0],[bx,tw,z0],[bx-lean,-tw*.8,z1],[bx-lean+.022*L,-tw*.8,z1],[bx-lean+.022*L,tw*.8,z1],[bx-lean,tw*.8,z1]],ct=[bx,0,(z0+z1)/2],pOC=OC;OC=ct;
   for(const ids of[[0,1,5,4],[3,2,6,7],[1,2,6,5],[0,3,7,4]])add(ids.map(i=>v[i]),white,ct);add([4,5,6,7].map(i=>v[i]),white,ct,{top:1});OC=pOC;
   const tx=bx-lean+.011*L,dr=Hs*.014;prismX(tx-dr,tx+dr,-dr,dr,z1,dr*.8,cap);const o=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;o.push([tx+Math.cos(a)*dr,Math.sin(a)*dr,z1+dr*1.25])}add(o,[240,242,244],[tx,0,z1],{top:1,two:1});
   line([tx,0,z1+dr*1.2],[tx,0,z1+dr*3],dark,.1);
   for(const t of[.45,.75]){const lx=bx+.05*L-(lean)*t+.006*L,lz=z0+th*t;prismX(lx,lx+.012*L,-tw*.5,tw*.5,lz,Hs*.012,cap)}}
  // köşk arkasında iki ağ makarası (eksen yanlara doğru)
  {const r=Hs*.034,cx=x0-r*1.15,yh=w*.36,cyl=(cz)=>{const n=12,ct=[cx,0,cz],pOC=OC;OC=ct;const P=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;P.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}
    for(let i=0;i<n;i++){const a=P[i],c2=P[(i+1)%n];add([[a[0],-yh,a[1]],[c2[0],-yh,c2[1]],[c2[0],yh,c2[1]],[a[0],yh,a[1]]],dark,ct)}
    for(const yy of[-yh-.02,yh+.02]){add(P.map(([x,z])=>[x,yy,z]),cap,ct,{two:1});const P2=P.map(([x,z])=>[cx+(x-cx)*.35,yy+(yy>0?.01:-.01),cz+(z-cz)*.35]);add(P2,[150,156,162],ct,{two:1})}OC=pOC};
   prismX(cx-r*.5,cx+r*.5,-yh*.9,yh*.9,zD,r*.25,[120,126,134]);cyl(zD+r*1.25);cyl(zD+r*3.4)}
  // kıçta mavi tente, ince direkler
  {const tx0=-.47*L,tx1=x0-.1*L,tz=zD+Hs*.13,tw2=B*.4,n=5;
   for(let i=0;i<n;i++){const X=tx0+.01*L+(tx1-tx0-.02*L)*i/(n-1);for(const Y of[-tw2,tw2])line([X,Y,zd(X)],[X,Y,tz],steel,.1)}
   box(tx0-.01*L,tx1+.01*L,tw2*2.12,tz,Hs*.01,blue,{taper:1,roof:blue})}
  // baş: ırgat, makara, tutamak
  {const bz=zd(.38*L);prismX(.33*L,.39*L,-B*.09,B*.09,bz,Hs*.012,[150,156,162]);
   const r=Hs*.018,cx=.36*L;for(const yy of[-B*.06,B*.06]){const P=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;P.push([cx+Math.cos(a)*r,yy,bz+Hs*.012+r+Math.sin(a)*r])}add(P,[190,195,200],[cx,yy,bz],{two:1})}
   const ez=zd(.49*L);prismX(.46*L,.535*L,-B*.03,B*.03,ez,Hs*.01,[160,166,172]);
   const hx=.42*L,hz=zd(hx),hh=Hs*.05;for(const yy of[-B*.07,B*.07])line([hx,yy,hz],[hx,yy,hz+hh],steel,.12);line([hx,-B*.07,hz+hh],[hx,B*.07,hz+hh],steel,.12)}
  }
 else if(kind==='gulet'){const wood=hullC.map(v=>Math.min(255,Math.round(v*1.08+10))),wdk=hullC.map(v=>Math.round(v*.78)),cream=[238,228,206],red=[150,32,44],steel=[184,190,196],glass=[34,48,64],white=[246,244,238];
  const zD=Fb;LY=3;
  // baston ve baş korkuluğu
  {const ez=zd(.5*L);prismX(.47*L,.62*L,-B*.025,B*.025,ez-Hs*.004,Hs*.01,wdk);
   const pts=[[.34*L,B*.2],[.42*L,B*.15],[.5*L,B*.08],[.6*L,B*.02]],rh=Hs*.035;let pv={};
   for(const sd of[-1,1]){let prev=null;for(const[x,y]of pts){const z=zd(Math.min(x,.5*L))+(x>.5*L?-Hs*.004:0),t=[x,sd*y,z+rh];line([x,sd*y,z],t,steel,.07);if(prev)line(prev,t,steel,.08);prev=t}pv[sd]=prev}
   line(pv[-1],pv[1],steel,.08)}
  // uzun ahşap kamara + lombozlar + kırmızı minderler
  const kx0=-.12*L,kx1=.3*L,kw=B*.62,kh=Hs*.045;box(kx0,kx1,kw,zD,kh,wood,{slope:kh*.3,taper:.95,roof:hexRgb('#d9a86c')});const kz=zD+kh;
  for(const sd of[-1,1])for(let i=0;i<4;i++){const cx=kx0+.06*L+i*.075*L,cz=zD+kh*.5,rx=.014*L,rz=kh*.22,y=sd*(kw/2*(1-(1-.95)*.5)+.02),o=[];for(let j=0;j<10;j++){const a=j/10*Math.PI*2;o.push([cx+Math.cos(a)*rx,y,cz+Math.sin(a)*rz])}
   add(o,[214,218,222],[cx,0,cz],{ly:3.5});add(o.map(([x,yy,z])=>[cx+(x-cx)*.72,yy+sd*.01,cz+(z-cz)*.62]),glass,[cx,0,cz],{ly:3.6})}
  for(const[a,c2]of[[.02*L,.12*L],[.17*L,.27*L]]){prismX(a,c2,-kw*.36,kw*.36,kz,Hs*.012,red)}
  // direk, bom (kırmızı yelken kılıfı) ve halatlar
  {const mx=.13*L,m0=kz,m1=kz+Hs*.6,bz=kz+Hs*.075,rope=[214,206,186];LY=6;line([mx,0,m0],[mx,0,m1],cream,.55);prismX(mx-.004*L,mx+.004*L,-.08,.08,m1,Hs*.006,cream);
   line([mx,0,bz],[mx-.24*L,0,bz],cream,.3);prismX(mx-.23*L,mx-.01*L,-Hs*.006,Hs*.006,bz-Hs*.006,Hs*.012,red);
   line([mx,0,m1],[.61*L,0,zd(.5*L)],rope,.07);for(const sd of[-1,1]){line([mx,0,m1*.98],[mx+.02*L,sd*B*.46,zD],rope,.06);line([mx,0,m1],[-.36*L,sd*B*.38,zD+Hs*.11],rope,.06)}}
  // dümen köşkü: ahşap, pencereli, çatıda minder ve bimini
  {const wx0=-.33*L,wx1=-.12*L,ww=B*.66,wh=Hs*.085,sl=wh*.4;LY=3;box(wx0,wx1,ww,zD,wh,wood,{slope:sl,taper:.95,roof:wood});
   const za=zD+wh*.36,zb=zD+wh*.86,yA=z=>ww/2*(1-(1-.95)*(z-zD)/wh)+.025,n=3,xs0=wx0+.015*L,xs1=wx1-sl*.9-.008*L,pw=(xs1-xs0)/n;
   for(const sd of[-1,1])for(let i=0;i<n;i++){const a=xs0+i*pw+pw*.08,c2=xs0+(i+1)*pw-pw*.08;add([[a,sd*yA(za),za],[c2,sd*yA(za),za],[c2,sd*yA(zb),zb],[a,sd*yA(zb),zb]],glass,[(a+c2)/2,0,(za+zb)/2],{ly:3.5})}
   const fx=z=>wx1-sl*(z-zD)/wh+.02;for(let i=0;i<3;i++){const y0=-ww*.42+i*ww*.28+ww*.02,y1=y0+ww*.24;add([[fx(za),y0,za],[fx(za),y1,za],[fx(zb),y1*.96,zb],[fx(zb),y0*.96,zb]],glass,[wx1-sl*.6,0,(za+zb)/2],{ly:3.5})}
   LY=4;roofF=box(wx0-.008*L,wx1-sl+.012*L,ww*1.06,zD+wh,Hs*.01,cream,{taper:1});roofZ=zD+wh+Hs*.01;
   prismX(wx0+.03*L,wx1-sl-.01*L,-ww*.34,ww*.34,roofZ,Hs*.012,red);
   const bz=roofZ+Hs*.065;for(const X of[wx0+.04*L,wx1-sl-.01*L])for(const sd of[-1,1])line([X,sd*ww*.4,roofZ],[X,sd*ww*.42,bz],steel,.08);
   LY=6;box(wx0+.03*L,wx1-sl,ww*.9,bz,Hs*.006,cream,{taper:1,roof:cream})}
  // kıç: tente, beyaz koltuk, ahşap küpeşte
  {const tx0=-.48*L,tx1=-.34*L,tz=zD+Hs*.105,tw=B*.42;LY=3;
   for(const X of[tx0+.01*L,tx1-.004*L])for(const sd of[-1,1])line([X,sd*tw,zd(X)],[X,sd*tw,tz],steel,.08);
   prismX(-.47*L,-.43*L,-B*.28,B*.28,zD,Hs*.016,white);prismX(-.475*L,-.465*L,-B*.28,B*.28,zD+Hs*.016,Hs*.018,white);
   for(const sd of[-1,1]){const y=sd*B*.43,rz=Hs*.038;let prev=null;for(let x=-.48*L;x<=-.13*L;x+=.05*L){const t=[x,y,zd(x)+rz];line([x,y,zd(x)],t,steel,.06);if(prev)line(prev,t,wdk,.16);prev=t}}
   LY=5;box(tx0-.006*L,tx1+.006*L,tw*2.12,tz,Hs*.006,cream,{taper:1,roof:cream})}
  }
 
else if(kind==='yelkenli'){const white=[250,250,250],steel=[184,190,196],glass=[34,56,92],navy=hexRgb('#2357a8'),teak=hexRgb('#c99a62'),hatch=[168,176,184];
  const zD=Fb;LY=3;
  // kokpit tik zemini
  decal(-.47*L,-.21*L,B*.6,zd(-.34*L)+.04,teak);
  // alçak kamara: eğimli ön, iki uzun cam + yuvarlak lombozlar
  const cx0=-.21*L,cx1=.19*L,cw=B*.56,chh=Hs*.05,tp=.86;roofF=box(cx0,cx1,cw,zD,chh,white,{slope:chh*1.4,taper:tp});roofZ=zD+chh;
  {const yA=z=>cw/2*(1-(1-tp)*(z-zD)/chh)+.02,za=zD+chh*.36,zb=zD+chh*.74;
   for(const sd of[-1,1]){for(const[a,c2]of[[-.12*L,-.015*L],[.005*L,.11*L]])add([[a,sd*yA(za),za],[c2,sd*yA(za),za],[c2,sd*yA(zb),zb],[a,sd*yA(zb),zb]],glass,[(a+c2)/2,0,(za+zb)/2],{ly:3.5});
    for(const cx of[-.17*L,.15*L]){const cz=(za+zb)/2,o=[];for(let j=0;j<10;j++){const t=j/10*Math.PI*2;o.push([cx+Math.cos(t)*.014*L,sd*yA(cz),cz+Math.sin(t)*chh*.17])}add(o,glass,[cx,0,cz],{ly:3.5})}}
   for(const[a,c2]of[[-.17*L,-.12*L],[-.02*L,.03*L],[.09*L,.13*L]])decal(a,c2,cw*.32,roofZ+.03,hatch,{roof:1})}
  // direk, bom, yelkenler (ana yelkende çıta çizgileri)
  {const mx=.08*L,m0=roofZ,m1=zD+Hs*1.15,bz=roofZ+Hs*.09,bx=-.31*L,tk=[.47*L,0,zd(.47*L)+Hs*.01];LY=6;
   line([mx,0,m0],[mx,0,m1],steel,.32);prismX(mx-.005*L,mx+.005*L,-.08,.08,m1,Hs*.006,steel);line([mx,0,bz],[bx,0,bz],steel,.24);
   const lu0=[mx-.004*L,0,bz+Hs*.01],lu1=[mx-.004*L,0,m1-Hs*.02],cl=[bx+.01*L,-B*.03,bz+Hs*.012];add([lu0,lu1,cl],[250,250,250],null,{two:1,alpha:.97});
   const lp=(a,b2,t)=>[a[0]+(b2[0]-a[0])*t,a[1]+(b2[1]-a[1])*t,a[2]+(b2[2]-a[2])*t];LY=7;
   for(const t of[.3,.58]){const p1=lp(lu0,lu1,t),p2=lp(cl,lu1,t);line(p1,p2,[196,202,210],.06)}
   LY=6;const jh=[mx+.004*L,0,m1-Hs*.1],jc=[mx-.07*L,B*.13,zD+Hs*.07];add([tk,jh,jc],[246,246,248],null,{two:1,alpha:.96});
   const rope=[160,168,176];line([mx,0,m1],tk,rope,.05);line([mx,0,m1],[-.49*L,0,zd(-.49*L)+Hs*.035],rope,.05);for(const sd of[-1,1])line([mx,0,m1*.97],[mx-.01*L,sd*B*.46,zD],rope,.05)}
  // baş ve kıç korkulukları, yan vardavelalar
  {LY=3;const rh=Hs*.032;
   const bp=[[.4*L,B*.17],[.45*L,B*.09],[.49*L,B*.02]];const pv={};for(const sd of[-1,1]){let prev=null;for(const[x,y]of bp){const z=zd(x),t=[x,sd*y,z+rh];line([x,sd*y,z],t,steel,.07);if(prev)line(prev,t,steel,.08);prev=t}pv[sd]=prev}line(pv[-1],pv[1],steel,.08);
   for(const sd of[-1,1]){let prev=null;for(let x=-.46*L;x<=.36*L;x+=.0911*L){const y=sd*hyAt(x)*.93,z=zd(x),t=[x,y,z+rh];line([x,y,z],t,steel,.05);if(prev)line(prev,t,[200,206,212],.035);prev=t}}
   const sp2=[[-.49*L,B*.3],[-.46*L,B*.4]];for(const sd of[-1,1]){let prev=null;for(const[x,y]of sp2){const z=zd(x),t=[x,sd*y,z+rh*1.1];line([x,sd*y,z],t,steel,.07);if(prev)line(prev,t,steel,.08);prev=t}}
   line([-.49*L,-B*.3,zd(-.49*L)+rh*1.1],[-.49*L,B*.3,zd(-.49*L)+rh*1.1],steel,.08)}
  // kokpit üstünde mavi bimini
  {const b0=-.42*L,b1=-.3*L,bw=B*.33,bzz=zD+Hs*.1;LY=4;
   for(const X of[b0+.006*L,b1-.004*L])for(const sd of[-1,1])line([X,sd*bw,zd(X)],[X+(X>b0+.01*L?-.01*L:.006*L),sd*bw*.96,bzz],steel,.08);
   LY=5;box(b0-.004*L,b1+.008*L,bw*2.12,bzz,Hs*.007,navy,{taper:1,roof:navy,slope:-.006*L})}
  }
 
else if(kind==='gezi'){const s=sp[0],ph=Hs*.117;const z=Fb+ph;
  for(const X of[s.x0,(s.x0+s.x1)/2,s.x1])for(const yy of[-s.w/2,s.w/2])line([X,yy*.96,Fb],[X,yy*.96,z],[200,210,215],.15);
  add([[s.x0,-s.w/2,z],[s.x1,-s.w/2,z],[s.x1,s.w/2,z],[s.x0,s.w/2,z]],[255,255,255],null,{two:1,stripes:9,top:1});roofZ=z;
  for(let i=0;i<5;i++){const X=s.x0+(s.x1-s.x0)*(.12+i*.19);box(X-L*.014,X+L*.014,s.w*.7,Fb,Hs*.025,hexRgb('#8d6e63'),{})}}
 else{decal(-.43*L,-.23*L,B*.52,zd(-.33*L)+.04,hexRgb('#7a5a3a'));const s=sp[0],h=Hs*.13;
  box(s.x0,s.x1,s.w,Fb,h,hexRgb('#fbfbfb'),{win:1,front:1,roof:hexRgb(kind==='trol'?'#c0392b':'#1e5f8c')});roofZ=Fb+h;
  line([(s.x0+s.x1)/2,0,Fb+h],[(s.x0+s.x1)/2,0,Fb+h+Hs*.22],[80,80,80],.18);
  if(kind==='trol'){line([-.46*L,-B*.38,Fb],[-.46*L,-B*.38,Fb+Hs*.18],[255,179,0],.3);line([-.46*L,B*.38,Fb],[-.46*L,B*.38,Fb+Hs*.18],[255,179,0],.3);line([-.46*L,-B*.38,Fb+Hs*.18],[-.46*L,B*.38,Fb+Hs*.18],[255,179,0],.3)}}
 // flybridge: üst yapının tepesine açık dümen güvertesi
 if((kind==='motoryat'||kind==='superyat')&&b.amen&&b.amen.includes('fly')&&sp.length){const tp=sp[sp.length-1];let zt=0;
  for(const f of F){if(f.line||!f.top||!f.pts)continue;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z=0;for(const q of f.pts){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);z=Math.max(z,q[2])}
   if(x1-x0>(tp.x1-tp.x0)*.45&&y1-y0>tp.w*.45&&x0<tp.x1&&x1>tp.x0&&z<Hs*.6)zt=Math.max(zt,z)}
  if(!zt)zt=roofZ;const white=hexRgb('#f7f8f8'),cream=hexRgb('#efe6d6'),teak=hexRgb('#b5794a'),dark=[30,42,56],steel=[200,206,212];
  const fx0=tp.x0-(tp.x1-tp.x0)*.06,fx1=tp.x1-(tp.x1-tp.x0)*.04,fw=tp.w*.96,rh=Hs*(kind==='superyat'?.016:.04),u=Hs*(kind==='superyat'?.012:.03);
  LY=12;const fl=box(fx0,fx1,fw,zt,u*.35,white,{taper:1,roof:teak});
  const z1=zt+u*.35;LY=13;
  prismX(fx0,fx1,-fw/2,-fw/2+u*.25,z1,rh,white);prismX(fx0,fx1,fw/2-u*.25,fw/2,z1,rh,white);prismX(fx1-u*.3,fx1,-fw/2,fw/2,z1,rh*1.15,white);
  const cl=fx1-(fx1-fx0)*.2;LY=14;box(cl-(fx1-fx0)*.1,cl,fw*.42,z1,rh*1.25,white,{taper:.85,slope:rh*.5,front:1});
  prismX(cl-(fx1-fx0)*.17,cl-(fx1-fx0)*.11,-fw*.22,fw*.22,z1,rh*.75,cream);
  const sa=fx0+(fx1-fx0)*.08,sb=fx0+(fx1-fx0)*.45;prismX(sa,sb,-fw*.36,-fw*.36+u*.45,z1,rh*.6,cream);prismX(sa,sb,fw*.36-u*.45,fw*.36,z1,rh*.6,cream);prismX(sa,sa+u*.45,-fw*.36,fw*.36,z1,rh*.6,cream);prismX(sa+(sb-sa)*.3,sb-(sb-sa)*.2,-fw*.16,fw*.16,z1,rh*.45,teak);
  const ht=z1+Hs*(kind==='superyat'?.035:.085),hx0=fx0+(fx1-fx0)*.2,hx1=fx1-(fx1-fx0)*.06;
  for(const xx of[hx0+.1,hx1-.3*u])for(const sd of[-1,1])line([xx,sd*fw*.4,z1],[xx,sd*fw*.4,ht],steel,.14);
  LY=15;roofF=box(hx0,hx1,fw*.9,ht,u*.22,white,{taper:1,roof:hexRgb('#eceff1')});
  const ax=hx0+(hx1-hx0)*.35,dr=Hs*(kind==='superyat'?.01:.022);for(const cy of[-fw*.18,fw*.18]){const o=[];for(let i=0;i<12;i++){const a2=i/12*Math.PI*2;o.push([ax+Math.cos(a2)*dr,cy+Math.sin(a2)*dr,ht+u*.22+dr*.9])}add(o,[248,249,249],[ax,cy,ht],{top:1,two:1})}
  line([ax-dr*2.5,0,ht+u*.22],[ax-dr*2.5,0,ht+u*.22+dr*4],[235,238,240],.12);roofZ=ht+u*.22}
 // aktiviteler: kuş bakışındaki yerlerinde
 const lay=openLayout(b),AC={havuz:'#4fc3e8',jakuzi:'#7fdcf5',bar:'#8d6e63',parti:'#ff7ab8',helipad:'#455a64',kort:'#4caf6e'};
 for(const it of lay.items){const z=(it.zone==='top'?roofZ:(cat?Fb*.98:zd(it.x+it.w/2)))+.08,col=hexRgb(AC[it.id]||'#90a4ae');
  if(it.id==='helipad'){const cx=it.x+it.w/2,r=Math.min(it.w,it.h)*.46,pts=[];for(let i=0;i<16;i++){const a=i/16*Math.PI*2;pts.push([cx+Math.cos(a)*r,Math.sin(a)*r,z])}const tg=(it.zone==='top'&&roofF)?roofF:deckF;if(tg)tg.decals.push({pts,col,ring:1});else add(pts,col,[cx,0,-10],{top:1,bias:-.1,ring:1});
   if(b.heli){const hb=r*.55,hz=z+.05;LY=9;box(cx-hb,cx+hb*.6,r*.42,hz,r*.32,hexRgb(b.heli>=3?'#1d2b3a':b.heli===2?'#ffffff':'#e53935'),{win:1,front:1,taper:.8,slope:r*.12});line([cx-hb,0,hz+r*.25],[cx-hb*2.1,0,hz+r*.3],[60,60,60],.12);
    line([cx-r*.95,-r*.25,hz+r*.42],[cx+r*.95,r*.25,hz+r*.42],[40,40,40],.1);line([cx-r*.25,r*.95,hz+r*.42],[cx+r*.25,-r*.95,hz+r*.42],[40,40,40],.1)}}
  else decal(it.x,it.x+it.w,it.h*.9,z,col,{roof:it.zone==='top'})}
 return{F,L,B,Fb,LABS,zf:G_ZF}}
function render3D(c,cw,ch,b,yaw,T,pitch,drag,opt){
 const side=!!(opt&&opt.side),top=!side&&!!(opt&&opt.top);if(side){yaw=0;pitch=.1}if(top){yaw=0;pitch=Math.PI/2-1e-4}
 const G=boat3D(b),th=pitch==null?.3:pitch,cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(th),st=Math.sin(th);
 const P3=p=>{const X=p[0]*cy-p[1]*sy,Y=p[0]*sy+p[1]*cy;return[X,-p[2]*ct-Y*st,Y*ct-p[2]*st]};
 const R=(opt&&opt.fitLen?Math.max(b.len,opt.fitLen):G.L)*.58,zf=G.zf;
 const fitL=opt&&opt.fitLen?Math.max(b.len,opt.fitLen):0,GF=fitL&&fitL!==b.len?boat3D(Object.assign({},b,{len:fitL})):G;
 const key=b.kind+'|'+(fitL||b.len)+'|'+(b.decks||1)+'|'+cw+'|'+ch+'|'+side+'|'+top;if(render3D._k!==key){let mw=0,y0=1e9,y1=-1e9;const acc=(p,ca,sa)=>{const Y=p[0]*sa+p[1]*ca;return[p[0]*ca-p[1]*sa,-p[2]*ct-Y*st]};
  for(let a=0;a<(side||top?.01:Math.PI*2);a+=Math.PI/8){const ca=Math.cos(a),sa=Math.sin(a);let x0=1e9,x1=-1e9;for(const f of GF.F){for(const p of(f.pts||f.line||[])){const q=acc(p,ca,sa);if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1]}}mw=Math.max(mw,x1-x0)}
  for(let i=0;i<(side||top?0:16);i++){const a=i/16*Math.PI*2,q=acc([Math.cos(a)*R,Math.sin(a)*R,zf],1,0);mw=Math.max(mw,R*2);if(q[1]>y1)y1=q[1];if(q[1]<y0)y0=q[1]}
  const k=Math.min(cw*(top?.94:.9)/mw,ch*(top?.8:.84)/(y1-y0));render3D._k=key;render3D._s={k,oy:ch*.07-y0*k+(ch*.86-(y1-y0)*k)/2}}
 const {k,oy}=render3D._s,ox=cw/2,S2=p=>{const q=P3(p);return[ox+q[0]*k,oy+q[1]*k,q[2]]};
 let WLY=0;if(side){WLY=S2([0,0,0])[1];let g=c.createLinearGradient(0,0,0,WLY);g.addColorStop(0,'#8fd3f4');g.addColorStop(1,'#e3f5fb');c.fillStyle=g;c.fillRect(0,0,cw,WLY);
  c.fillStyle='rgba(255,236,170,.9)';c.beginPath();c.arc(cw*.86,WLY*.22,Math.min(22,WLY*.13),0,7);c.fill();
  c.fillStyle='#b9dc95';c.beginPath();c.moveTo(0,WLY);for(let x=0;x<=cw;x+=16)c.lineTo(x,WLY-7-Math.sin(x*.011+1)*4);c.lineTo(cw,WLY);c.fill();
  g=c.createLinearGradient(0,WLY,0,ch);g.addColorStop(0,'#3db3dc');g.addColorStop(1,'#1677a8');c.fillStyle=g;c.fillRect(0,WLY,cw,ch-WLY)}
 if(top){let g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#33a9db');g.addColorStop(1,'#2593c6');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1.4;for(let r=0;r<Math.ceil(ch/26)+1;r++)for(let q=-1;q<Math.ceil(cw/58)+1;q++){const x=q*58+((r%2)*29)+((T||0)*8)%58,y=r*26+8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+7,y-5,x+14,y);c.quadraticCurveTo(x+21,y+5,x+28,y);c.stroke()}}
 if(!side&&!top){
 const fl=S2([0,-R*1.05,zf])[1]-ch*.06,hz=Math.max(ch*.3,Math.min(ch*.62,fl));
 let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#0b1422');g.addColorStop(1,'#1d2d44');c.fillStyle=g;c.fillRect(0,0,cw,hz);
 c.strokeStyle='rgba(255,255,255,.05)';c.lineWidth=1;for(let x=(cw/2)%46;x<cw;x+=46){c.beginPath();c.moveTo(x,0);c.lineTo(x,hz);c.stroke()}
 g=c.createLinearGradient(0,hz,0,ch);g.addColorStop(0,'#2b3747');g.addColorStop(.5,'#1a222d');g.addColorStop(1,'#0d1218');c.fillStyle=g;c.fillRect(0,hz,cw,ch-hz);
 c.fillStyle='rgba(255,255,255,.06)';c.fillRect(0,hz,cw,2);
 c.save();c.globalCompositeOperation='lighter';for(const sx of[.2,.5,.8]){const x=cw*sx,bg=c.createLinearGradient(x,0,x,ch);bg.addColorStop(0,'rgba(255,244,214,.22)');bg.addColorStop(1,'rgba(255,244,214,0)');c.fillStyle=bg;c.beginPath();c.moveTo(x-cw*.03,0);c.lineTo(x+cw*.03,0);c.lineTo(x+cw*.16,ch);c.lineTo(x-cw*.16,ch);c.closePath();c.fill();c.fillStyle='rgba(255,248,225,.9)';c.beginPath();c.ellipse(x,3,cw*.03,4,0,0,7);c.fill()}c.restore();
 // döner platform
 const ring=[],ring2=[];for(let i=0;i<48;i++){const a=i/48*Math.PI*2;ring.push(S2([Math.cos(a)*R,Math.sin(a)*R,zf]));ring2.push(S2([Math.cos(a)*R,Math.sin(a)*R,zf-R*.06]))}
 const path=ps=>{c.beginPath();ps.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};
 c.fillStyle='#111821';path(ring2);c.fill();
 {let mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;for(const p of ring){mnx=Math.min(mnx,p[0]);mxx=Math.max(mxx,p[0]);mny=Math.min(mny,p[1]);mxy=Math.max(mxy,p[1])}const cx=(mnx+mxx)/2,cyy=(mny+mxy)/2;
  const rg=c.createRadialGradient(cx,cyy-(mxy-mny)*.2,2,cx,cyy,(mxx-mnx)/2);rg.addColorStop(0,'#4a5a6e');rg.addColorStop(.7,'#2c3846');rg.addColorStop(1,'#1c2530');c.fillStyle=rg;path(ring);c.fill();
  c.save();c.shadowColor='rgba(120,200,255,.9)';c.shadowBlur=10;c.strokeStyle='rgba(140,210,255,.85)';c.lineWidth=2;path(ring);c.stroke();c.restore();
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(cx,cyy,(mxx-mnx)*.36,(mxy-mny)*.22,0,0,7);c.fill()}
 }
 const fw=[sy*ct,cy*ct,-st],Ld=v3norm([-.3,-.55,.78]),items=[];
 for(const f of G.F){
  if(top&&f.uw)continue;
  if(f.line){if((side||top)&&f.line.some(q=>q[2]<-.3))continue;const sp=f.line.map(S2);items.push({d:(sp[0][2]+sp[sp.length-1][2])/2-(f.bias0||.3),f,sp});continue}
  let n=v3norm(v3cross(v3sub(f.pts[1],f.pts[0]),v3sub(f.pts[2],f.pts[0])));const cen=[0,0,0];for(const p of f.pts){cen[0]+=p[0];cen[1]+=p[1];cen[2]+=p[2]}cen[0]/=f.pts.length;cen[1]/=f.pts.length;cen[2]/=f.pts.length;
  if(f.ctr&&v3dot(n,v3sub(cen,f.ctr))<0)n=[-n[0],-n[1],-n[2]];
  if(!f.two&&v3dot(n,fw)>=0)continue;
  const sp=f.pts.map(S2);let d=0;for(const p of sp)d+=p[2];d/=sp.length;items.push({d:d+(f.bias||0),f,sp,n})}
 for(const it of items){const f=it.f;it.od=f.oc?S2(f.oc)[2]:it.d}items.sort((a,b)=>((a.f.ly||0)-(b.f.ly||0))||(b.od-a.od)||(b.d-a.d));
 for(const it of items){const f=it.f;
  if(f.line){c.strokeStyle=`rgb(${f.col})`;c.lineWidth=Math.max(1,f.w*k);c.lineCap='round';c.beginPath();it.sp.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();continue}
  const dl=v3dot(it.n||[0,0,1],Ld),sh=.62+.38*Math.max(0,dl)+(f.hull&&dl>.55?.08:0),col=(f.top&&f.col2)?f.col2:f.col;c.fillStyle=`rgba(${Math.min(255,Math.round(col[0]*sh))},${Math.min(255,Math.round(col[1]*sh))},${Math.min(255,Math.round(col[2]*sh))},${f.alpha||1})`;
  c.beginPath();it.sp.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();
  if(f.hull||f.uw){c.strokeStyle=c.fillStyle;c.lineWidth=.8;c.stroke()}else{c.strokeStyle=`rgba(0,0,0,${f.top?.06:.1})`;c.lineWidth=.6;c.stroke()}
  if(f.inner||(f.decals&&f.decals.length)){const pl=(d,c2)=>{const sp2=d.pts.map(S2);const sh2=.72+.28*Math.abs(v3dot(it.n||[0,0,1],Ld));c.fillStyle=`rgb(${Math.round(c2[0]*sh2)},${Math.round(c2[1]*sh2)},${Math.round(c2[2]*sh2)})`;c.beginPath();sp2.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();if(d.ring){c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=Math.max(1,.25*k);c.stroke()}};
   if(f.inner)pl(f.inner,f.inner.col);for(const d of(f.decals||[]))pl(d,d.col)}
  if(f.stripes){const s0=it.sp[0],s1=it.sp[1],s3=it.sp[3];c.save();c.transform(s1[0]-s0[0],s1[1]-s0[1],s3[0]-s0[0],s3[1]-s0[1],s0[0],s0[1]);c.fillStyle='#1e88e5';for(let i=0;i<f.stripes;i+=2)c.fillRect(0,i/f.stripes,1,1/f.stripes);c.restore()}
  if(f.ring){c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=Math.max(1,.25*k);c.beginPath();it.sp.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke()}
  if(f.hull&&G.LABS.length)for(const lb of G.LABS){if(lb.sd!==f.sd||lb.hi!==f.hi||f.x1<lb.x0||f.x0>lb.x1)continue;
   const o=S2(lb.o),ex=S2([lb.o[0]+lb.ex[0],lb.o[1]+lb.ex[1],lb.o[2]+lb.ex[2]]),ey=S2([lb.o[0]+lb.ey[0],lb.o[1]+lb.ey[1],lb.o[2]+lb.ey[2]]),sc=20;
   c.save();c.beginPath();it.sp.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.transform((ex[0]-o[0])/sc,(ex[1]-o[1])/sc,(ey[0]-o[0])/sc,(ey[1]-o[1])/sc,o[0],o[1]);
   let fs=lb.h*sc*.9;c.font=`900 ${fs}px Nunito,'Segoe UI Emoji','Apple Color Emoji',sans-serif`;const tw=c.measureText(lb.text).width;if(tw>lb.w*sc){fs*=lb.w*sc/tw;c.font=`900 ${fs}px Nunito,'Segoe UI Emoji','Apple Color Emoji',sans-serif`}
   c.textBaseline='middle';c.textAlign='left';c.fillStyle=lb.col;c.fillText(lb.text,0,lb.h*sc/2);c.restore()}
  if(f.win){const s0=it.sp[0],s1=it.sp[1],s3=it.sp[3];c.save();c.transform(s1[0]-s0[0],s1[1]-s0[1],s3[0]-s0[0],s3[1]-s0[1],s0[0],s0[1]);c.fillStyle='rgba(36,56,75,.9)';if(f.win==='s')c.fillRect(.05,.34,.9,.38);else c.fillRect(.08,.3,.84,.48);c.restore()}}
  if(side){c.fillStyle='rgba(28,130,190,.62)';c.beginPath();c.moveTo(0,ch);for(let x=0;x<=cw;x+=6)c.lineTo(x,WLY+Math.sin(x*.06+T*2)*1.6);c.lineTo(cw,ch);c.fill();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.4;c.beginPath();for(let x=0;x<=cw;x+=6){const y=WLY+Math.sin(x*.06+T*2)*1.6;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();return}
 if(top)return{k,ox,oy};
 // döndürülebilir olduğunu gösteren şeffaf ok
 {const a=drag?.85:.5,cxx=cw/2,cyy=ch*.8,rx=cw*.36,ry=ch*.1,a0=.16*Math.PI,a1=.84*Math.PI;c.save();c.globalAlpha=a;c.strokeStyle='#ffffff';c.lineWidth=Math.max(4,cw*.012);c.lineCap='round';c.shadowColor='rgba(0,40,70,.35)';c.shadowBlur=6;
  c.beginPath();c.ellipse(cxx,cyy,rx,ry,0,a0,a1);c.stroke();
  const head=(ang,dir)=>{const px=cxx+Math.cos(ang)*rx,py=cyy+Math.sin(ang)*ry,tx=-Math.sin(ang)*rx*dir,ty=Math.cos(ang)*ry*dir,l=Math.hypot(tx,ty)||1,ux=tx/l,uy=ty/l,s=Math.max(12,cw*.04);c.fillStyle='#ffffff';c.beginPath();c.moveTo(px+ux*s,py+uy*s);c.lineTo(px-uy*s*.6,py+ux*s*.6);c.lineTo(px+uy*s*.6,py-ux*s*.6);c.closePath();c.fill()};
  head(a0,-1);head(a1,1);c.restore()}
}

function drawHeliTop(c,x,y,r,lv,t){const col=lv>=3?'#1d2b3a':lv===2?'#ffffff':'#e53935';c.save();c.translate(x,y);
 c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(r*.08,r*.1,r*.55,r*.28,0,0,7);c.fill();
 c.strokeStyle=col;c.lineWidth=r*.1;c.lineCap='round';c.beginPath();c.moveTo(-r*.3,0);c.lineTo(-r*1.05,0);c.stroke();
 c.fillStyle=col;c.beginPath();c.ellipse(0,0,r*.5,r*.26,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=r*.04;c.stroke();
 c.fillStyle='#3d5a73';c.beginPath();c.ellipse(r*.22,0,r*.18,r*.18,0,0,7);c.fill();
 c.rotate(t*6);c.strokeStyle='rgba(40,40,40,.75)';c.lineWidth=r*.07;c.beginPath();c.moveTo(-r*.95,0);c.lineTo(r*.95,0);c.moveTo(0,-r*.95);c.lineTo(0,r*.95);c.stroke();c.restore()}
