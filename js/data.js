/* YACHT — sabit veriler ve üreteçler */
'use strict';
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=typeof seed==='string'?hash(seed):seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function pick(R,a){return a[Math.floor(R()*a.length)]}
function shuffle(R,a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function proj(lon,lat){return[(lon-25.0)*86.4,(43.2-lat)*111]}

/* ---------- COĞRAFYA ---------- */
const TR_ANATOLIA=[
[29.09,41.23],[29.35,41.21],[29.61,41.18],[29.95,41.22],[30.25,41.18],[30.63,41.11],[31.12,41.09],[31.42,41.29],[31.79,41.45],[32.06,41.6],[32.39,41.75],[32.76,41.83],[33.1,41.9],[33.76,41.98],[34.2,41.96],[34.6,41.94],[34.95,42.0],[35.15,42.05],[35.3,41.98],[35.42,41.75],[35.7,41.63],[36.0,41.5],[36.33,41.3],[36.6,41.37],[37.0,41.21],[37.28,41.13],[37.6,41.06],[37.88,40.98],[38.39,40.92],[38.8,40.95],[39.2,41.03],[39.72,41.0],[40.12,40.95],[40.52,41.03],[40.95,41.17],[41.42,41.39],[41.54,41.52],
[42.3,41.45],[42.85,41.5],[43.45,41.11],[43.6,40.62],[43.72,40.14],[44.05,40.0],[44.45,39.72],[44.8,39.65],[44.4,39.42],[44.05,39.38],[44.3,38.62],[44.25,38.1],[44.1,37.9],[44.42,37.72],[44.62,37.4],[44.8,37.15],[44.2,37.22],[43.6,37.25],[42.8,37.33],[42.35,37.1],[41.8,37.08],[41.2,37.09],[40.6,37.11],[40.0,36.88],[39.3,36.7],[38.6,36.73],[37.9,36.68],[37.4,36.66],[36.9,36.76],[36.66,36.52],[36.6,36.22],[36.42,36.08],[36.2,35.92],[35.98,36.0],[35.95,36.12],
[36.05,36.3],[36.17,36.56],[36.23,36.84],[35.95,36.86],[35.78,36.79],[35.5,36.72],[35.37,36.57],[35.05,36.5],[34.9,36.72],[34.64,36.78],[34.3,36.6],[34.05,36.45],[33.88,36.32],[33.55,36.18],[33.2,36.1],[32.84,36.07],[32.5,36.15],[32.3,36.28],[32.0,36.54],[31.7,36.65],[31.39,36.76],[31.0,36.84],[30.7,36.86],[30.62,36.72],[30.57,36.6],[30.5,36.42],[30.33,36.3],[30.15,36.29],[29.9,36.24],[29.64,36.2],[29.41,36.26],[29.22,36.38],[29.12,36.62],[29.02,36.72],[28.94,36.75],[28.8,36.7],[28.63,36.77],[28.45,36.8],[28.27,36.85],[28.13,36.77],[28.03,36.69],[27.9,36.7],[27.69,36.72],[27.5,36.7],[27.35,36.68],[27.6,36.8],[27.9,36.92],[28.2,37.03],[28.05,37.05],[27.8,37.02],[27.6,37.0],[27.43,37.03],[27.33,37.02],[27.25,37.0],[27.22,37.09],[27.29,37.12],[27.45,37.16],[27.6,37.24],[27.5,37.3],[27.3,37.32],[27.26,37.37],[27.22,37.6],[27.25,37.8],[27.26,37.88],[27.1,37.95],[26.95,38.05],[26.79,38.19],[26.7,38.3],[26.55,38.3],[26.4,38.26],[26.3,38.32],[26.26,38.4],[26.4,38.44],[26.6,38.42],[26.76,38.37],[26.95,38.4],[27.14,38.44],[27.0,38.5],[26.85,38.56],[26.75,38.67],[26.8,38.85],[26.88,39.07],[26.75,39.2],[26.69,39.31],[26.8,39.45],[26.92,39.58],[26.75,39.57],[26.6,39.55],[26.42,39.5],[26.34,39.49],[26.2,39.6],[26.1,39.75],[26.07,39.95],[26.2,40.05],[26.41,40.15],[26.69,40.35],[27.0,40.4],[27.3,40.4],[27.6,40.38],[27.79,40.4],[27.9,40.5],[27.97,40.35],[28.3,40.4],[28.6,40.43],[28.88,40.37],[29.0,40.39],[29.13,40.42],[29.04,40.46],[28.92,40.48],[28.8,40.51],[28.76,40.545],[28.9,40.59],[29.1,40.62],[29.27,40.655],[29.6,40.72],[29.92,40.76],[29.6,40.78],[29.35,40.8],[29.25,40.86],[29.09,40.98],[29.03,41.05],[29.06,41.15]];
const TR_THRACE=[[29.07,41.24],[28.95,41.0],[28.63,40.96],[28.25,41.07],[27.9,41.0],[27.51,40.97],[27.2,40.72],[27.11,40.61],[26.9,40.5],[26.67,40.41],[26.45,40.3],[26.2,40.08],[26.22,40.3],[26.5,40.5],[26.7,40.6],[26.4,40.62],[26.08,40.72],[26.32,40.95],[26.36,41.25],[26.63,41.35],[26.5,41.62],[26.36,41.72],[26.8,41.95],[27.3,42.08],[27.6,42.0],[28.03,41.98],[27.98,41.87],[28.1,41.63],[28.66,41.35],[28.9,41.28]];
function trSlice(poly,a,b){const f=p=>poly.findIndex(q=>q[0]===p[0]&&q[1]===p[1]);const i=f(a),j=f(b);if(i<0||j<0)throw new Error('trSlice '+a+' '+b);const o=[];for(let k=i;;k=(k+1)%poly.length){o.push(poly[k]);if(k===j)break}return o}
const rev=a=>a.slice().reverse();
function chain(){const o=[];for(const part of arguments)for(const p of part){const l=o[o.length-1];if(!l||l[0]!==p[0]||l[1]!==p[1])o.push(p)}const f=o[0],l=o[o.length-1];if(o.length>1&&f[0]===l[0]&&f[1]===l[1])o.pop();return o}
/* Türkiye kara sınırları (Türkiye poligonundan kesilir, birebir aynı noktalar) */
const TB_GR=trSlice(TR_THRACE,[26.08,40.72],[26.36,41.72]);
const TB_BG=trSlice(TR_THRACE,[26.36,41.72],[28.03,41.98]);
const TB_GE=trSlice(TR_ANATOLIA,[41.54,41.52],[43.45,41.11]);
const TB_AM=trSlice(TR_ANATOLIA,[43.45,41.11],[44.45,39.72]);
const TB_NK=trSlice(TR_ANATOLIA,[44.45,39.72],[44.8,39.65]);
const TB_IR=trSlice(TR_ANATOLIA,[44.8,39.65],[44.8,37.15]);
const TB_IQ=trSlice(TR_ANATOLIA,[44.8,37.15],[42.35,37.1]);
const TB_SY=trSlice(TR_ANATOLIA,[42.35,37.1],[35.98,36.0]);
/* Komşular arası sınırlar */
const B_GR_BG=[[26.36,41.72],[25.9,41.38],[25.3,41.24],[24.6,41.43],[24.0,41.5],[23.6,41.38],[22.93,41.34]];
const B_GR_BALK=[[22.93,41.34],[22.0,41.15],[21.0,40.85],[20.6,40.08],[20.15,39.65]];
const B_BG_RO=[[28.58,43.74],[27.9,43.98],[27.0,44.12],[26.1,43.7],[25.0,43.7],[24.0,43.75],[23.0,43.85],[22.68,44.2]];
const B_BG_BALK=[[22.68,44.2],[22.36,43.8],[22.5,43.2],[22.9,42.55],[22.95,42.15],[22.93,41.34]];
const B_RO_BALK=[[10,46.5],[14,46],[19,45.6],[21.5,44.6],[22.68,44.2]];
const B_RO_GE=[[40.0,43.38],[41.5,43.25],[42.5,43.2],[44.0,42.7],[45.6,42.5],[46.6,41.85]];
const B_RO_AZ=[[46.6,41.85],[47.8,41.25],[48.6,41.8]];
const B_GE_AM=[[43.45,41.11],[44.2,41.24],[45.0,41.28]];
const B_GE_AZ=[[45.0,41.28],[45.6,41.5],[46.6,41.85]];
const B_AM_NK=[[44.45,39.72],[44.8,39.88],[45.2,39.62],[45.75,39.35],[46.1,38.88]];
const B_AM_IR=[[46.1,38.88],[46.55,38.88]];
const B_AM_AZ=[[46.55,38.88],[46.5,39.5],[45.9,39.95],[45.95,40.3],[45.55,40.95],[45.0,41.28]];
const B_NK_IR=[[44.8,39.65],[45.1,39.35],[45.5,39.05],[46.1,38.88]];
const B_AZ_IR=[[46.55,38.88],[47.0,39.2],[48.0,38.45],[48.9,38.4]];
const B_IR_IQ=[[44.8,37.15],[45.0,36.7],[45.5,35.9],[46.1,35.2],[45.4,34.4],[46.0,33.5],[47.5,32.4],[48.6,30.0]];
const B_IQ_SY=[[42.35,37.1],[41.2,36.6],[41.25,35.6],[40.5,34.4],[38.8,33.37]];
const B_IQ_LV=[[38.8,33.37],[39.3,32.2],[40.4,31.9],[42.0,31.1],[44.7,29.2],[46.5,29.1],[47.7,29.0],[48.6,30.0]];
const B_SY_LV=[[35.97,34.65],[36.45,34.6],[36.6,34.2],[36.0,33.35],[35.8,32.75],[36.85,32.3],[38.8,33.37]];
/* Ülkeler */
const COUNTRIES=[
 {id:'GR',n:'YUNANİSTAN',l:[22.3,39.55],c:'#e9e4cc',p:chain(TB_GR,B_GR_BG,B_GR_BALK,[[20.3,39.3],[20.75,38.95],[21.1,38.35],[21.6,38.25],[21.75,37.9],[21.15,37.65],[21.7,36.85],[22.35,36.45],[22.9,36.5],[23.15,36.45],[22.75,37.55],[23.15,37.9],[23.6,38.0],[24.05,37.65],[24.0,38.15],[23.6,38.55],[22.9,38.85],[22.95,39.35],[23.3,39.15],[22.75,39.95],[22.65,40.4],[22.95,40.62],[23.3,40.25],[23.95,40.0],[23.7,40.3],[24.3,40.15],[23.85,40.4],[24.0,40.7],[24.4,40.94],[25.0,40.95],[25.5,40.88],[25.87,40.85]])},
 {id:'BG',n:'BULGARİSTAN',l:[25.2,42.75],c:'#e6dfcb',p:chain(TB_BG,[[27.85,42.17],[27.7,42.42],[27.47,42.5],[27.73,42.66],[27.9,43.0],[27.92,43.2],[28.47,43.36],[28.58,43.74]],B_BG_RO,B_BG_BALK,rev(B_GR_BG))},
 {id:'RO',n:'ROMANYA',l:[25.4,44.9],c:'#e7e3d3',p:chain(rev(B_BG_RO),[[28.65,44.3],[29.6,44.85],[30.2,45.8],[30.75,46.5],[31.7,46.6],[32.5,46.1],[33.6,46.15],[32.5,45.4],[33.5,44.5],[34.5,44.65],[35.5,45.0],[36.4,45.25],[37.3,45.25],[37.8,44.7],[38.8,44.25],[39.7,43.6]],B_RO_GE,B_RO_AZ,[[47.5,43.0],[47.0,44.5],[47.5,46.0],[49.0,46.6],[52,47],[56,48],[56,62],[10,62]],B_RO_BALK)},
 {id:'BK',n:'',l:null,c:'#e7e3d3',p:chain(B_RO_BALK.slice(1),B_BG_BALK,B_GR_BALK,[[19.4,40.3],[19.45,41.0],[19.45,41.85],[18.5,42.45],[17.0,43.2],[15.5,44.3],[13.8,45.2]])},
 {id:'GE',n:'GÜRCİSTAN',l:[43.6,42.1],c:'#e9e2c8',p:chain(TB_GE,B_GE_AM,B_GE_AZ,rev(B_RO_GE),[[40.5,43.15],[41.1,42.95],[41.5,42.5],[41.67,42.15],[41.78,41.95],[41.65,41.63]])},
 {id:'AM',n:'ERMENİSTAN',l:[45.0,40.45],c:'#e5dfcb',p:chain(TB_AM,B_AM_NK,B_AM_IR,B_AM_AZ,rev(B_GE_AM))},
 {id:'NK',n:'NAHÇIVAN',l:[45.25,39.3],c:'#ebe3c6',small:1,p:chain(TB_NK,B_NK_IR,rev(B_AM_NK))},
 {id:'AZ',n:'AZERBAYCAN',l:[47.6,40.4],c:'#ebe3c6',p:chain(rev(B_AM_AZ),B_AZ_IR,[[48.85,38.75],[49.0,39.2],[49.5,40.2],[50.3,40.4],[49.5,40.6],[48.6,41.8]],rev(B_RO_AZ),rev(B_GE_AZ))},
 {id:'IR',n:'İRAN',l:[47.2,36.9],c:'#e8dec2',p:chain(TB_IR,B_IR_IQ,[[56,30],[56,37],[54,37],[51,36.8],[49.0,37.5]],rev(B_AZ_IR),rev(B_AM_IR),rev(B_NK_IR))},
 {id:'IQ',n:'IRAK',l:[43.3,35.3],c:'#ebe0c0',p:chain(TB_IQ,B_IQ_SY,B_IQ_LV,rev(B_IR_IQ))},
 {id:'SY',n:'SURİYE',l:[38.6,35.4],c:'#ece4c9',p:chain(TB_SY,[[35.92,35.92],[35.78,35.53],[35.88,34.9],[35.97,34.65]],B_SY_LV,rev(B_IQ_SY))},
 {id:'LV',n:'',l:null,c:'#e7e3d3',p:chain(rev(B_SY_LV),[[35.84,34.44],[35.5,33.9],[35.1,33.1],[34.9,32.5],[34.5,31.3],[32.3,31.2],[31.0,31.55],[29.0,30.9],[25.0,31.6],[23.0,32.6],[20.0,32.5],[18.0,30.5],[18.0,18.0],[56,18.0],[56,30]],rev(B_IQ_LV))},
];
const ISLANDS=[
 {n:'Gökçeada',tr:1,p:[[25.68,40.2],[25.78,40.27],[26.0,40.25],[26.05,40.15],[25.9,40.1],[25.72,40.12]]},
 {n:'Bozcaada',tr:1,p:[[26.0,39.86],[26.1,39.87],[26.13,39.8],[26.02,39.79]]},
 {n:'Marmara',tr:1,p:[[27.5,40.65],[27.75,40.63],[27.78,40.56],[27.52,40.58]]},
 {n:'Limni',p:[[25.0,39.95],[25.3,40.03],[25.5,39.88],[25.2,39.82]]},
 {n:'Semadirek',p:[[25.45,40.5],[25.65,40.52],[25.63,40.4],[25.45,40.42]]},
 {n:'Midilli',p:[[26.0,39.25],[26.25,39.38],[26.6,39.37],[26.55,39.2],[26.3,39.05],[26.1,39.1]]},
 {n:'Sakız',p:[[25.95,38.6],[26.17,38.6],[26.2,38.32],[26.0,38.3]]},
 {n:'Sisam',p:[[26.6,37.75],[27.05,37.78],[27.0,37.68],[26.62,37.68]]},
 {n:'İkarya',p:[[26.0,37.65],[26.35,37.62],[26.25,37.55],[26.0,37.58]]},
 {n:'İstanköy',p:[[26.9,36.88],[27.3,36.92],[27.35,36.82],[26.95,36.8]]},
 {n:'Kalimnos',p:[[26.9,37.0],[27.05,37.02],[27.05,36.93],[26.92,36.93]]},
 {n:'Patmos',p:[[26.5,37.35],[26.62,37.37],[26.62,37.28],[26.52,37.28]]},
 {n:'Rodos',p:[[27.7,36.42],[28.0,36.45],[28.25,36.15],[28.1,35.9],[27.85,36.1]]},
 {n:'Girit',p:[[23.6,35.55],[24.5,35.6],[25.5,35.4],[26.3,35.35],[26.2,35.17],[25.2,35.0],[24.2,35.1],[23.55,35.25]]},
 {n:'Kıbrıs',cy:1,p:[[32.3,35.17],[32.95,35.42],[33.5,35.37],[34.0,35.65],[34.57,35.68],[34.1,35.28],[33.9,35.08],[33.6,34.95],[33.1,34.62],[32.5,34.7],[32.27,35.03]]},
 {n:'Büyükada',tr:1,p:[[29.1,40.88],[29.15,40.88],[29.15,40.84],[29.1,40.84]]},
];
const LAKES=[
 {n:'Van Gölü',p:[[42.3,38.65],[42.6,38.8],[43.1,38.78],[43.4,38.5],[43.1,38.35],[42.7,38.35],[42.35,38.45]]},
 {n:'Tuz Gölü',p:[[33.1,38.95],[33.5,38.9],[33.6,38.55],[33.3,38.45],[33.1,38.6]]},
 {n:'Beyşehir',p:[[31.3,37.95],[31.6,37.9],[31.6,37.6],[31.35,37.6]]},
 {n:'Eğirdir',p:[[30.8,38.3],[30.98,38.25],[30.95,37.85],[30.82,37.9]]},
 {n:'İznik',p:[[29.42,40.47],[29.72,40.46],[29.72,40.38],[29.42,40.39]]},
 {n:'Çıldır',p:[[43.2,41.08],[43.33,41.08],[43.33,40.98],[43.2,40.98]]},
];
const SEA_MARMARA=[[29.07,41.24],[28.95,41.0],[28.63,40.96],[28.25,41.07],[27.9,41.0],[27.51,40.97],[27.2,40.72],[27.11,40.61],[26.9,40.5],[26.67,40.41],[26.45,40.3],[26.2,40.08],[26.41,40.15],[26.69,40.35],[27.3,40.4],[27.79,40.41],[27.9,40.5],[27.97,40.35],[28.6,40.43],[28.88,40.37],[29.0,40.36],[29.22,40.41],[29.1,40.52],[29.27,40.65],[29.92,40.76],[29.6,40.78],[29.25,40.86],[29.03,41.05]];
const SEA_EGE=[[8,58],[21.5,58],[26.6,41.7],[27.4,41.25],[28.75,41.2],[28.75,40.0],[30.5,36.9],[33.0,36.3],[36.3,36.6],[36.5,35.4],[48,34],[48,5],[8,5]];
const RIVERS=[
 [[35.95,41.5],[35.5,40.9],[34.9,40.2],[34.3,39.6],[33.6,39.1],[33.2,38.7]],
 [[36.6,41.35],[36.9,40.7],[36.5,40.2],[36.2,39.7],[36.5,39.3]],
 [[39.0,36.8],[38.7,37.5],[38.3,38.3],[38.0,38.9],[39.0,39.4],[39.6,39.6]],
 [[42.3,37.2],[41.5,37.6],[40.6,38.1],[40.0,38.5],[39.6,38.9]],
 [[30.95,41.13],[30.6,40.8],[30.3,40.3],[30.6,39.8],[31.2,39.5]],
];
const PEAKS=[[44.3,39.7,1.5],[41.15,40.85,1.15],[35.45,38.55,1.25],[34.17,38.12,.95],[29.2,40.07,1.05],[31.4,37.25,1.0],[32.9,36.98,1.0],[34.55,37.38,1.1],[35.75,37.75,1.05],[33.5,41.3,.85],[36.6,40.72,.9],[38.6,40.55,1.0],[40.2,39.55,1.0],[42.75,38.95,1.1],[43.35,37.55,1.15],[26.95,39.7,.8],[28.05,38.3,.8],[30.35,36.62,.9],[41.3,39.85,.95],[37.9,38.1,.9],[39.3,38.75,.85],[30.0,39.4,.8],[32.2,39.6,.75]];
const FORESTS=[[29.6,40.8,1.1],[31.4,41.0,1.2],[33.2,41.3,1.1],[35.0,41.4,1.1],[36.8,40.9,1.2],[38.8,40.7,1.1],[40.8,40.8,1.0],[28.9,40.2,.8],[27.6,39.6,.8],[29.9,37.2,.9],[31.4,37.1,.9],[28.6,37.0,.8],[33.0,37.1,.8],[36.2,37.0,.7],[42.2,41.0,.7],[30.2,40.1,.8],[32.2,40.3,.7],[34.6,40.2,.6],[27.9,38.6,.6],[39.0,40.2,.7]];
const CITIES=[['İstanbul',28.97,41.04,3],['Ankara',32.85,39.93,3],['İzmir',27.2,38.44,3],['Antalya',30.72,36.92,2],['Bursa',29.06,40.19,2],['Adana',35.33,37.0,2],['Konya',32.49,37.87,2],['Trabzon',39.72,41.0,1],['Samsun',36.33,41.29,1],['Muğla',28.36,37.21,1],['Van',43.38,38.5,1],['Gaziantep',37.38,37.07,2],['Kayseri',35.48,38.73,1],['Erzurum',41.27,39.9,1],['Diyarbakır',40.23,37.91,1],['Eskişehir',30.52,39.78,1],['Denizli',29.09,37.78,1],['Balıkesir',27.89,39.65,1],['Çanakkale',26.41,40.15,1],['Sinop',35.15,42.02,1],['Mersin',34.64,36.8,1]];
const SEAS=[['KARADENİZ',33.0,42.6],['EGE DENİZİ',25.95,37.55],['AKDENİZ',31.6,35.1],['MARMARA',28.2,40.72]];

/* ---------- MARİNALAR ---------- */
const SEA={N:[0,-1],S:[0,1],W:[-1,0],E:[1,0],SW:[-.71,.71],NW:[-.71,-.71],SE:[.71,.71],NE:[.71,-.71]};
const MARINAS=[
 ['sile','Şile','İstanbul',29.61,41.19,1,'N'],
 ['eregli','Karadeniz Ereğli','Zonguldak',31.42,41.3,1,'N'],
 ['amasra','Amasra','Bartın',32.39,41.76,1,'N'],
 ['sinop','Sinop','Sinop',35.16,42.03,1,'N'],
 ['samsun','Samsun','Samsun',36.33,41.31,2,'N'],
 ['unye','Ünye','Ordu',37.28,41.14,1,'N'],
 ['ordu','Ordu','Ordu',37.88,40.99,1,'N'],
 ['giresun','Giresun','Giresun',38.39,40.93,1,'N'],
 ['trabzon','Trabzon','Trabzon',39.72,41.01,2,'N'],
 ['rize','Rize','Rize',40.52,41.04,1,'N'],
 ['atakoy','Ataköy','İstanbul',28.86,40.96,5,'S'],
 ['kalamis','Kalamış','İstanbul',29.04,40.96,5,'SW'],
 ['beylikduzu','Beylikdüzü','İstanbul',28.63,40.95,3,'S'],
 ['pendik','Pendik','İstanbul',29.25,40.85,3,'S'],
 ['tuzla','Tuzla','İstanbul',29.32,40.81,3,'S'],
 ['yalova','Yalova','Yalova',29.27,40.64,2,'N'],
 ['armutlu','Armutlu','Yalova',28.84,40.57,2,'NW'],
 ['mudanya','Mudanya','Bursa',28.88,40.36,2,'N'],
 ['bandirma','Bandırma','Balıkesir',27.97,40.34,2,'N'],
 ['erdek','Erdek','Balıkesir',27.79,40.41,2,'W'],
 ['tekirdag','Tekirdağ','Tekirdağ',27.51,40.96,2,'S'],
 ['gelibolu','Gelibolu','Çanakkale',26.67,40.4,1,'E'],
 ['canakkale','Çanakkale','Çanakkale',26.41,40.14,2,'W'],
 ['bozcaada','Bozcaada','Çanakkale',26.06,39.84,2,'W'],
 ['kucukkuyu','Küçükkuyu','Çanakkale',26.6,39.54,2,'S'],
 ['akcay','Akçay','Balıkesir',26.92,39.57,2,'S'],
 ['ayvalik','Ayvalık','Balıkesir',26.69,39.3,3,'W'],
 ['dikili','Dikili','İzmir',26.87,39.07,2,'W'],
 ['foca','Foça','İzmir',26.75,38.66,3,'W'],
 ['izmir','İzmir','İzmir',27.14,38.43,3,'W'],
 ['urla','Urla İskele','İzmir',26.76,38.36,3,'N'],
 ['cesme','Çeşme','İzmir',26.29,38.33,5,'W'],
 ['alacati','Alaçatı','İzmir',26.4,38.24,5,'S'],
 ['sigacik','Sığacık','İzmir',26.79,38.18,3,'S'],
 ['kusadasi','Kuşadası','Aydın',27.25,37.86,4,'W'],
 ['didim','Didim','Aydın',27.25,37.37,4,'W'],
 ['gulluk','Güllük','Muğla',27.59,37.24,2,'W'],
 ['yalikavak','Yalıkavak','Muğla',27.29,37.12,5,'NW'],
 ['turgutreis','Turgutreis','Muğla',27.24,37.0,4,'W'],
 ['bodrum','Bodrum','Muğla',27.43,37.02,5,'S'],
 ['datca','Datça','Muğla',27.69,36.71,3,'S'],
 ['bozburun','Bozburun','Muğla',28.03,36.68,2,'S'],
 ['orhaniye','Orhaniye','Muğla',28.13,36.76,3,'S'],
 ['marmaris','Marmaris','Muğla',28.27,36.83,4,'S'],
 ['gocek','Göcek','Muğla',28.94,36.74,5,'S'],
 ['fethiye','Fethiye','Muğla',29.11,36.61,4,'W'],
 ['kalkan','Kalkan','Antalya',29.41,36.25,3,'S'],
 ['kas','Kaş','Antalya',29.64,36.19,3,'S'],
 ['finike','Finike','Antalya',30.15,36.28,2,'S'],
 ['kemer','Kemer','Antalya',30.57,36.59,4,'E'],
 ['antalya','Antalya','Antalya',30.7,36.84,4,'S'],
 ['side','Side','Antalya',31.39,36.75,2,'S'],
 ['alanya','Alanya','Antalya',32.0,36.53,3,'S'],
 ['tasucu','Taşucu','Mersin',33.88,36.31,1,'S'],
 ['mersin','Mersin','Mersin',34.64,36.77,2,'S'],
 ['iskenderun','İskenderun','Hatay',36.17,36.57,1,'W'],
].map(([id,name,city,lon,lat,tier,sea])=>({id,name:name+' Marina',short:name,city,lon,lat,tier,sea:SEA[sea],pos:proj(lon,lat)}));
(function snapMarinas(){
 const lands=[TR_ANATOLIA,TR_THRACE,...ISLANDS.filter(o=>o.tr).map(o=>o.p)].map(pl=>pl.map(([lo,la])=>proj(lo,la)));
 const pip=(pt,pl)=>{let c=false;for(let i=0,j=pl.length-1;i<pl.length;j=i++){const[xi,yi]=pl[i],[xj,yj]=pl[j];if(((yi>pt[1])!==(yj>pt[1]))&&(pt[0]<(xj-xi)*(pt[1]-yi)/(yj-yi)+xi))c=!c}return c};
 for(const m of MARINAS){const p=m.pos;if(lands.some(pl=>pip(p,pl)))continue;let best=1e9,bp=null;
  for(const pl of lands)for(let i=0;i<pl.length;i++){const a=pl[i],b=pl[(i+1)%pl.length],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));const x=a[0]+t*dx,y=a[1]+t*dy,d=Math.hypot(p[0]-x,p[1]-y);if(d<best){best=d;bp=[x,y]}}
  if(bp&&best>0.01){const dx=bp[0]-p[0],dy=bp[1]-p[1],k=(best+0.9)/best;m.pos=[p[0]+dx*k,p[1]+dy*k]}}
})();
const MARINA={};MARINAS.forEach(m=>MARINA[m.id]=m);
const START_PORTS=['sinop','ordu','amasra','giresun','unye','eregli'];

/* Kademe: fiyat (₺/m), gelir çarpanı, kilit (boy, ün), renk, bölüm sayısı */
const TIER_PRICE={1:1750,2:3000,3:5000,4:8000,5:12500};
const TIER_INC={1:1,2:1.15,3:1.35,4:1.65,5:2.1};
const TIER_MINLEN={1:0,2:0,3:0,4:13,5:17};
const TIER_FAME={1:0,2:0,3:15,4:50,5:120};
const TIER_NAME={1:'Balıkçı barınağı',2:'Halk marinası',3:'Orta segment',4:'Lüks marina',5:'Ultra lüks'};
const TIER_COLOR={1:'#7fa7b8',2:'#2bb3a3',3:'#2f8fe0',4:'#8a5cf0',5:'#ff5d4f'};
const TIER_SECTIONS={1:3,2:4,3:5,4:6,5:8};
const TIER_PIERS={1:['S','S','M'],2:['S','S','M','M'],3:['S','M','M','L'],4:['S','M','M','L','L'],5:['M','M','L','L','XL','L']};
const SLOT={S:{len:10,w:5.2,label:'Küçük',max:10},M:{len:18,w:7.6,label:'Orta',max:18},L:{len:30,w:11,label:'Büyük',max:30},XL:{len:72,w:17,label:'Mega',max:72},XXL:{len:180,w:34,label:'Giga rıhtım',max:180}};
const SLOT_ORDER=['S','M','L','XL','XXL'];
function slotClassFor(len){return len<=10?'S':len<=18?'M':len<=30?'L':len<=72?'XL':'XXL'}
function slotFits(cls,len){return cls===slotClassFor(len)}
function berthPrice(mid,len){const m=MARINA[mid];return Math.round(TIER_PRICE[m.tier]*len*(1+len/40)/100)*100}
function marinaLocked(mid,len,fame){const m=MARINA[mid];if(len<TIER_MINLEN[m.tier])return'En az '+TIER_MINLEN[m.tier]+' m tekne';if(fame<TIER_FAME[m.tier])return TIER_FAME[m.tier]+' ün puanı';return null}

/* ---------- TEKNELER ---------- */
const KINDS={
 balikci:{name:'Balıkçı teknesi',beam:.36,hull:'#2f80c3',deck:'#d6a46a',trips:'fish',rate:1/550,sharp:.3,speed:8},
 trol:{name:'Trol teknesi',beam:.32,hull:'#c0392b',deck:'#d6a46a',trips:'fish',rate:1/520,sharp:.3,speed:10},
 gezi:{name:'Gezi teknesi',beam:.32,hull:'#ffffff',deck:'#d6a46a',trips:'tour',rate:1/500,sharp:.32,speed:11},
 gulet:{name:'Gulet',beam:.28,hull:'#d48a3c',deck:'#d9a86c',trips:'charter',rate:1/450,sharp:.34,speed:10},
 yelkenli:{name:'Yelkenli',beam:.3,hull:'#ffffff',deck:'#e9d3ad',trips:'charter',rate:1/500,sharp:.4,speed:8},
 motoryat:{name:'Motoryat',beam:.26,hull:'#ffffff',deck:'#f1ede4',trips:'charter',rate:1/450,sharp:.36,speed:28},
 katamaran:{name:'Katamaran',beam:.52,hull:'#ffffff',deck:'#f1ede4',trips:'charter',rate:1/440,sharp:.3,speed:14},
 superyat:{name:'Süper yat',beam:.18,hull:'#ffffff',deck:'#f1ede4',trips:'charter',rate:1/400,sharp:.3,speed:19},
};
const AMEN_KINDS=new Set(['gulet','yelkenli','motoryat','katamaran','superyat']);
const ENG_PER={balikci:6,trol:18,gezi:20,gulet:16,yelkenli:5.5,motoryat:52,katamaran:14,superyat:62};
function engineFor(kind,len,mult){mult=mult||1;const tot=ENG_PER[kind]*len*mult;const n=(kind==='balikci'||kind==='trol'||kind==='yelkenli'||kind==='gezi')?1:2;return{n,hp:Math.max(10,Math.round(tot/n/5)*5),mult}}
function draftOf(b){return +(b.len*(b.kind==='yelkenli'?.15:b.kind==='katamaran'?.06:b.kind==='superyat'?.065:.08)+.4).toFixed(1)}
function cabinsOf(b){if(b.kind==='balikci'||b.kind==='gezi')return 0;if(b.kind==='trol')return 1;return Math.max(1,Math.round(b.len/(b.kind==='superyat'?5.5:6)))}
function guestCap(b){if(b.kind==='gezi')return Math.round(b.len*3);if(b.kind==='balikci'||b.kind==='trol')return 2;return cabinsOf(b)*2}
function crewOf(b){return 3+Math.floor(b.len/4)}
function deckCap(b){if(!AMEN_KINDS.has(b.kind))return 0;return b.kind==='yelkenli'?Math.floor(b.len/6):Math.floor(b.len/4)+((b.decks||1)-1)*2}
function decksMax(kind){return{motoryat:3,superyat:5}[kind]||1}
function totalHp(b){return Math.round(b.eng.n*b.eng.hp*(1+.15*((b.up&&b.up.motor)||0)))}
function navalOf(b,sp){
 sp=sp||specsOf(b);const k=b.kind,L=sp.L,B=sp.B;
 const lwlK={yelkenli:.86,superyat:.9,motoryat:.86,katamaran:.93,gulet:.82,gezi:.88,trol:.9,balikci:.9}[k]||.88,LWL=L*lwlK;
 const Cb={yelkenli:.38,katamaran:.42,motoryat:.44,superyat:.5,gulet:.5,gezi:.5,trol:.56,balikci:.52}[k]||.5;
 const T=k==='yelkenli'?Math.max(.4,sp.draft*.4):sp.draft*.85,disp=Math.max(.5,Cb*LWL*B*T*1.025*(k==='katamaran'?.55:1));
 const v=sp.cruise*.5144,Fn=v/Math.sqrt(9.81*LWL),hs=1.34*Math.sqrt(LWL*3.281);
 const type=Fn<.4?'Deplasman':Fn<1?'Yarı deplasman':'Kayıcı (planing)';
 const kw=sp.hp*.7457,ptw=kw/disp,lph=kw*.7*.21/.84;
 const prop=k==='yelkenli'?'Yelken + yardımcı dizel, tek şaft':k==='balikci'||k==='trol'?'Tek şaft, sabit pervane':k==='katamaran'?'Çift şaft (her gövdede bir)':k==='superyat'?(L>90?'Dizel-elektrik, çift POD':'Çift şaft, hatvesi ayarlı pervane'):L<20?'Çift IPS POD':'Çift şaft, sabit pervane';
 return{LWL,Cb,disp,Fn,hs,type,kw,ptw,lph,prop}}
function specsOf(b){
 const k=KINDS[b.kind],L=b.len,B=+(L*k.beam).toFixed(1),hp=totalHp(b),lvl=(b.up&&b.up.motor)||0;
 const vmax=+(k.speed*Math.pow(b.eng.mult||1,.35)*(1+.04*lvl)).toFixed(1);
 const cruise=+(vmax*.78).toFixed(1);
 const fuel=Math.round(L*L*(b.kind==='superyat'?8:b.kind==='balikci'?1.2:b.kind==='yelkenli'?.8:3)/10)*10;
 const burn=Math.max(1.5,hp*.12),range=Math.round(fuel/burn*cruise);
 const gt=Math.max(1,Math.round(.0045*L*L*L*k.beam/.26));
 return{L,B,draft:draftOf(b),hp,vmax,cruise,fuel,range,gt,cabins:cabinsOf(b),guests:guestCap(b),crew:crewOf(b)};
}

/* ---------- AKTİVİTE / PERSONEL ---------- */
const AMEN={
 jakuzi:{name:'Jakuzi',pct:.06,base:700000,size:1,min:10,open:1,fame:4},
 bar:{name:'Bar',pct:.08,base:900000,size:2,min:10,open:1,fame:5},
 havuz:{name:'Havuz',pct:.10,base:2000000,size:3,min:14,open:1,fame:8},
 parti:{name:'Parti güvertesi',pct:.15,base:2600000,size:3,min:14,open:1,fame:12},
 helipad:{name:'Helikopter pisti',pct:0,base:9000000,size:4,min:70,open:1,fame:30},
 spor:{name:'Spor salonu',pct:.05,base:800000,size:2,min:18,fame:4},
 sinema:{name:'Sinema',pct:.12,base:2200000,size:3,min:16,fame:10},
 restoran:{name:'Restoran',pct:.12,base:1900000,size:3,min:16,fame:9},
 spa:{name:'Spa',pct:.12,base:2400000,size:2,min:20,fame:11},
 kulup:{name:'Gece kulübü',pct:.25,base:7000000,size:4,min:28,fame:22},
 sauna:{name:'Sauna ve hamam',pct:.09,base:3000000,size:2,min:35,fame:9,sy:1},
 jetski:{name:'Jet ski garajı',pct:.07,base:3500000,size:2,min:35,fame:9,sy:1},
 dalis:{name:'Dalış merkezi',pct:.08,base:4000000,size:2,min:40,fame:10,sy:1},
 cocuk:{name:'Çocuk kulübü',pct:.07,base:2500000,size:2,min:40,fame:7,sy:1},
 beach:{name:'Beach club',pct:.14,base:6000000,size:3,min:45,fame:16,sy:1},
 kort:{name:'Spor kortu',pct:.10,base:8000000,size:4,min:60,open:1,fame:18,sy:1},
 denizalti:{name:'Mini denizaltı',pct:.18,base:40000000,size:4,min:90,fame:40,sy:1},
 fly:{name:'Flybridge',pct:.07,base:1800000,size:0,min:12,fame:6,fly:1,only:['motoryat','superyat']},
};
/* Süper yat donanımlarının gerçekçi fiyatları (ABD doları, 60 m'lik bir süper yat için; ₺ ≈ 43 $) */
const SY_USD={jakuzi:180e3,bar:320e3,havuz:2.2e6,parti:1.1e6,helipad:3.2e6,spor:380e3,sinema:850e3,restoran:1.3e6,spa:1.9e6,kulup:2.6e6,sauna:650e3,jetski:1.4e6,dalis:620e3,cocuk:340e3,beach:3.8e6,kort:2.1e6,denizalti:3.6e6,fly:2.4e6};
const USD_TL=43;
const amenOk=(kind,a)=>!!AMEN[a]&&(!AMEN[a].sy||kind==='superyat')&&(!AMEN[a].only||AMEN[a].only.includes(kind));
const amenMulti=(b,a)=>b.kind==='superyat'&&a!=='helipad'&&a!=='fly'&&b.amen.filter(x=>x===a).length<3;
function amenCost(b,a){if(a==='fly'&&b.kind!=='superyat'){const h=b.paid>0?b.paid:hullPrice({kind:b.kind,len:b.len,decks:b.decks||1,eng:'std'});return Math.round(Math.max(2e6,h*.12)/100000)*100000}if(b.kind==='superyat'&&SY_USD[a]){const sc=a==='denizalti'?Math.pow(Math.max(30,b.len)/60,.25):Math.pow(Math.max(30,b.len)/60,.6);return Math.round(SY_USD[a]*USD_TL*sc/100000)*100000}const A=AMEN[a],ref=b.paid>0?b.paid:(b.kind&&DESIGN[b.kind]?hullPrice({kind:b.kind,len:b.len,decks:b.decks||1,eng:'std'}):0);return Math.round(Math.max(A.base*Math.pow(Math.max(8,b.len)/15,1.6),ref*(A.pct||.06)*.5)/1000)*1000}
const STAFF={
 kaptan:{name:'Kaptan',base:120000,sal:.04,inc:.12,trip:.15,fame:3,all:1,d:'Gelir +%12, sefer kazancı +%15'},
 makinist:{name:'Makinist',base:90000,sal:.03,fame:2,all:1,tdur:.85,wear:.5,d:'Seferler %15 kısa, yıpranma yarıya iner'},
 temizlik:{name:'Temizlik görevlisi',base:40000,sal:.02,inc:.04,fame:1,all:1,wear:.75,d:'Yıpranma %25 azalır'},
 guvenlik:{name:'Güvenlik',base:70000,sal:.025,inc:.06,fame:2,all:1,d:'Gelir +%6'},
 hostes:{name:'Hostes',base:60000,sal:.025,inc:.08,fame:2,all:1,d:'Gelir +%8'},
 asci:{name:'Aşçı',base:80000,sal:.03,inc:.10,fame:3,req:['restoran'],d:'Restoran gerekli'},
 barmen:{name:'Barmen',base:55000,sal:.02,inc:.08,fame:2,req:['bar'],d:'Bar gerekli'},
 dj:{name:'DJ',base:150000,sal:.04,inc:.15,fame:5,req:['parti','kulup'],d:'Parti güvertesi veya gece kulübü gerekli'},
 cankurtaran:{name:'Cankurtaran',base:50000,sal:.02,inc:.06,fame:1,req:['havuz','jakuzi'],d:'Havuz veya jakuzi gerekli'},
 terapist:{name:'Spa terapisti',base:90000,sal:.03,inc:.10,fame:3,req:['spa'],d:'Spa gerekli'},
 operator:{name:'Sinema operatörü',base:45000,sal:.02,inc:.07,fame:2,req:['sinema'],d:'Sinema gerekli'},
 pilot:{name:'Helikopter pilotu',base:300000,sal:.06,fame:8,req:['helipad'],d:'Helikopter pisti gerekli'},
};
function staffCost(b,s){return Math.round(STAFF[s].base*Math.pow(Math.max(8,b.len)/15,1.2)/1000)*1000}
const FAME_STEP=4;
function fameLevel(f){return Math.floor(Math.sqrt(Math.max(0,f)/FAME_STEP))}
function fameNext(f){const l=fameLevel(f)+1;return l*l*FAME_STEP}
const FAME_TITLE=['Çaylak','Tekneci','Kaptan','Usta Kaptan','Filo Sahibi','Armatör','Yat Baronu','Deniz Kralı','Efsane','Ege\'nin Yıldızı','Akdeniz Lordu','Okyanus Kaptanı','Yedi Denizin Hakimi','Deniz İmparatoru','Rüzgârların Efendisi','Ölümsüz Kaptan'];
const FAME_TSTEP=[0,1,2,3,4,5,6,7,8,11,15,20,27,36,48,64];
function fameTitle(f){const l=fameLevel(f);let i=0;for(let k=0;k<FAME_TSTEP.length;k++)if(l>=FAME_TSTEP[k])i=k;return FAME_TITLE[i]}

/* ---------- SEFERLER (dk) ---------- */
const TRIPS={
 fish:[{id:'olta',name:'Kıyıda olta',dur:3,mult:9.52,wear:.6,d:'Sığ sularda kısa av'},{id:'ag',name:'Ağ atma',dur:12,mult:5.47,wear:1.2,d:'Koyda ağ, orta kazanç'},{id:'gece',name:'Gece avı',dur:45,mult:3.22,wear:2.6,d:'Lamba ışığında hamsi ve istavrit'},{id:'acik',name:'Açık deniz avı',dur:180,mult:1.85,wear:7,d:'Orkinos ve kılıç peşinde, uzun yol'}],
 tour:[{id:'koy',name:'Koy turu',dur:5,mult:6.2,wear:.5,d:'Yüzme molalı kısa tur'},{id:'gunbatimi',name:'Gün batımı turu',dur:20,mult:3.56,wear:1.1,d:'Akşam turu, içecek dahil'},{id:'ada',name:'Ada turu',dur:90,mult:1.95,wear:3.5,d:'Tam gün ada gezisi'}],
 charter:[{id:'gunluk',name:'Günlük kiralama',dur:15,mult:5.61,wear:.9,d:'Bir günlük özel kiralama'},{id:'hafta',name:'Hafta sonu charter',dur:60,mult:3.22,wear:2.4,d:'İki gece misafir ağırla'},{id:'mavi',name:'Mavi yolculuk',dur:240,mult:1.85,wear:7.5,d:'Koy koy bir haftalık rota'}],
};
/* Kondisyon */
const COND_MOOR=.25/60, COND_ANCHOR=.5/60;
function condMul(c){return c>=85?1:c>=70?.94:c>=50?.82:c>=30?.6:c>=15?.35:.15}
function condLabel(c){return c>=85?'Mükemmel':c>=70?'İyi':c>=50?'Orta':c>=30?'Yıpranmış':c>=15?'Kötü':'Çürük'}
function condColor(c){return c>=70?'#14a874':c>=40?'#e9a40a':'#e2492f'}
function repairCost(b){return Math.round(Math.max(0,100-(b.cond==null?100:b.cond))/100*(b.paid||100000)*.015/100)*100}

/* ---------- İŞLETMELER ---------- */
const BIZ={
 avm:{name:'AVM',short:'AVM',v:2.5e09,y:0.75,c:'#7e57c2'},
 otel:{name:'Butik otel',short:'Otel',v:3.5e08,y:0.85,c:'#5c6bc0'},
 eglence:{name:'Eğlence merkezi',short:'Eğlence Merkezi',v:1.2e08,y:0.95,c:'#d81b60'},
 lunapark:{name:'Lunapark',short:'Lunapark',v:1.8e08,y:0.9,c:'#e53935'},
 beach:{name:'Beach club',short:'Beach Club',v:1.5e08,y:1.2,c:'#00acc1'},
 yakit:{name:'Yakıt istasyonu',short:'Akaryakıt',v:9e07,y:1.05,c:'#f4511e'},
 tamir:{name:'Tekne tamirhanesi',short:'Tekne Bakım',v:6e07,y:1.1,c:'#607d8b'},
 balik:{name:'Balık restoranı',short:'Balıkçısı',v:4e07,y:1,c:'#039be5'},
 market:{name:'Market',short:'Market',v:2.5e07,y:0.9,c:'#43a047'},
 otopark:{name:'Otopark',short:'Otopark',v:3e07,y:1.3,c:'#1e6fd9'},
 kafe:{name:'Kafe',short:'Kafe',v:8e06,y:1.15,c:'#8d6e63'},
 dondurma:{name:'Dondurmacı',short:'Dondurma',v:4e06,y:1.2,c:'#f06292'},
 wc:{name:'Tuvalet',short:'WC',v:1.5e06,y:1.4,c:'#78909c'},
 villa:{name:'Kiralık villa',short:'Villa',v:4.5e07,y:0.9,c:'#ef6c00',town:1},
 dalis:{name:'Dalış merkezi',short:'Dalış',v:2e07,y:1.1,c:'#c62828',town:1},
 yelken:{name:'Yelken okulu',short:'Yelken Okulu',v:1.5e07,y:1,c:'#0277bd',town:1},
 yatkulup:{name:'Yat kulübü',short:'Yat Kulübü',v:180e6,y:1,c:'#283593',town:1},
 marinaofis:{name:'Marina işletmesi',short:'Marina Ofisi',v:1.2e09,y:0.8,c:'#1e6fd9',special:1},
};
const BIZ_PRE=['Mavi','Dalga','Martı','Lodos','Poyraz','Yakamoz','Ege','Kumsal','İnci','Mercan','Pupa','Rüzgâr','Liman','Fener','Sedef','Gün Işığı'];
const DIV_RATE=.00015; // ×10: 1 hisse kendini ~5 günde öder
const SHARE_FAME=25;

/* ---------- İSİMLER ---------- */
const BOAT_NAMES=['Deniz Kızı','Yakamoz','Poyraz','Lodos','Mavi Rüya','Kuzey Yıldızı','Afrodit','Ege Prensesi','Gün Batımı','Barbaros','Nazar','Sedef','İnci','Mercan','Rüya','Fırtına','Sultan','Yunus','Kalypso','Zeytin Dalı','Lavanta','Kumsal','Altın Koy','Melek','Pupa Yelken','Kuğu','Mehtap','Turkuaz','Bulut','Efsane','Sirius','Kassandra','Lale','Gökçe','Yıldız','Deli Dalga','Aslan','Simurg','Hayal','Sahil'];
const FIRST=['Ahmet','Mehmet','Ayşe','Fatma','Can','Elif','Mert','Zeynep','Emre','Deniz','Burak','Ece','Kerem','Selin','Hakan','Derya','Ozan','Gizem','Tolga','Nil','Serkan','Yasemin','Umut','İpek','Arda','Ceren'];
const RIVALS=['Kaptan Rıza','Selin Akdeniz','Murat Lodos','Defne Yalı','Kemal Poyraz','Ayşe Mercan','Barış Dalga','Ece Yakamoz','Okan Pupa','Zeynep Kıyı','Cem Rota','Nehir Martı'];
const BUILDERS=['Bodrum Ahşap Tersanesi','Tuzla Yat Tersanesi','Antalya Serbest Bölge Tersanesi','Ege Marin Tersanesi','Marmaris Gulet Atölyesi','Yalova Tersaneler Bölgesi'];
const YACHT_COLORS=['#1d2b3a','#2c3e50','#8a99a6','#0d5c63','#b0bec5','#14213d','#5d1a1a'];
const WORK_COLORS=['#2f80c3','#c0392b','#27ae60','#f39c12','#16a085','#d35400','#1e5f8c','#e8e2d0'];
const HULL_SWATCH=['#ffffff','#1d2b3a','#8a99a6','#0d5c63','#2f80c3','#c0392b','#d48a3c','#8d5a35','#14213d','#f1c40f','#e8e2d0','#ec7fb4','#7d3fa3','#bfa6e3'];

/* ---------- PAZAR / TASARIM ---------- */
const MARKET=[
 {kind:'balikci',name:'Fiber balıkçı',len:9,price:450000,year:2011,mult:1.3,pm:1.4,builder:'Ege Marin Tersanesi',color:'#27ae60'},
 {kind:'trol',name:'Trol teknesi',len:14,price:1800000,year:2006,mult:1,pm:1.3,builder:'Yalova Tersaneler Bölgesi',color:'#c0392b'},
 {kind:'gezi',name:'Gezi teknesi',len:16,price:3500000,year:2014,mult:1,pm:1,builder:'Bodrum Ahşap Tersanesi',color:'#ffffff'},
 {kind:'yelkenli',name:'İkinci el yelkenli',len:12,price:4200000,year:2016,mult:1,pm:1,builder:'Ege Marin Tersanesi',color:'#ffffff'},
 {kind:'motoryat',name:'İkinci el motoryat',len:15,price:12000000,year:2013,mult:1,pm:1,builder:'Tuzla Yat Tersanesi',color:'#ffffff',decks:2},
 {kind:'gulet',name:'Ahşap gulet',len:24,price:18000000,year:2009,mult:1,pm:1,builder:'Marmaris Gulet Atölyesi',color:'#d48a3c'},
];
const DESIGN={
 balikci:{min:7,max:18,k:40000,e:1.8},
 motoryat:{min:12,max:30,k:160000,e:1.85},
 yelkenli:{min:10,max:25,k:68000,e:1.8},
 katamaran:{min:12,max:25,k:105000,e:1.8},
 gulet:{min:18,max:32,k:48000,e:1.9},
 superyat:{min:35,max:180,k:450000,e:2},
};
/* ---------- MÜHENDİSLİK: kuru havuz ve Ar-Ge ---------- */
const DOCK=[
 {len:70,cost:0,name:'Yan kızak',d:'Standart tersane kızağı. 70 m\'ye kadar yat inşa edilir.'},
 {len:90,cost:1.5e9,name:'Yüzer havuz',d:'Balast tanklarıyla batırılıp çıkarılan havuz. 90 m\'ye kadar.'},
 {len:110,cost:4e9,name:'Kuru havuz · 110 m',d:'Kapakla kapatılıp suyu pompalanan beton havuz.'},
 {len:130,cost:9e9,name:'Kuru havuz · 130 m',d:'Daha geniş havuz kapağı ve 2 adet köprülü vinç.'},
 {len:155,cost:18e9,name:'Büyük kuru havuz',d:'Kapalı inşa holü; blok blok gövde montajı.'},
 {len:180,cost:35e9,name:'Mega kuru havuz',d:'Dünyanın en büyük yatlarını yapabilen havuz. 180 m.'}];
const TECH={
 govde:{name:'Gövde formu',lv:['Standart form','Optimize su hattı','Bulb burun','CFD ile optimize form','Düşük dirençli tam optimize form'],eff:'Sefer süresi −%5',k:'tdur',v:.05,base:60e6,
  note:'Toplam direnç ≈ sürtünme + dalga direnci. Froude sayısı Fn = V/√(g·L) 0,4\'ü geçince dalga direnci hızla artar; bulb burun pruva dalgasını söndürür.'},
 tahrik:{name:'Tahrik sistemi',lv:['Sabit hatveli pervane','Hatvesi ayarlı pervane (CPP)','Nozullu pervane','Azimut POD','Dizel-elektrik POD'],eff:'Sefer kazancı +%6',k:'trip',v:.06,base:70e6,
  note:'Pervane açık su verimi η₀ = (T·Va)/(2π·n·Q). POD sistemi şaft hattını kaldırır; manevra ve verim artar.'},
 stab:{name:'Stabilizatör',lv:['Yalpa omurgası','Pasif tanklar','Aktif finler','Sıfır hız finleri','Jiroskopik stabilizatör'],eff:'Pasif gelir +%4',k:'inc',v:.04,base:50e6,
  note:'Yalpa periyodu GM\'ye bağlıdır: GM büyükse gemi sert ve hızlı, küçükse yumuşak yalpalar. Misafir konforu charter fiyatını belirler.'},
 malzeme:{name:'Gövde malzemesi',lv:['CTP (fiberglas)','Vinilester sandviç','Alüminyum üst yapı','Çelik gövde + alüminyum üst yapı','Karbon kompozit'],eff:'Yıpranma −%10',k:'wear',v:.10,base:40e6,
  note:'Hafif üst yapı ağırlık merkezini (KG) aşağı çeker; stabilite artar, yakıt tüketimi düşer.'},
 otomasyon:{name:'Makine dairesi otomasyonu',lv:['Manuel izleme','Uzaktan alarm','UMS (insansız makine dairesi)','Kestirimci bakım','Dijital ikiz'],eff:'Personel maaşı −%8',k:'sal',v:.08,base:50e6,
  note:'UMS notasyonu, makine dairesinin belirli saatlerde personelsiz çalışmasına izin verir. Titreşim ve yağ analizi arızayı önceden haber verir.'},
 klas:{name:'Klas ve sertifika',lv:['Klassız','Türk Loydu','RINA','Lloyd\'s Register','DNV'],eff:'Ün +%6',k:'fame',v:.06,base:80e6,
  note:'Klas kuruluşları gemiyi kendi kurallarına göre tasarımdan söküme kadar denetler. Sigorta ve charter için klas şarttır.'},
};
const HELI=[null,
 {name:'Hafif helikopter',seats:4,price:60e6,pct:0,fame:20,d:'Tek motorlu, 4 kişilik. Kısa transferler.'},
 {name:'VIP helikopter',seats:6,price:280e6,pct:0,fame:45,d:'Tek motorlu, deri koltuklu VIP kabin.'},
 {name:'Çift motorlu VIP helikopter',seats:8,price:900e6,pct:0,fame:90,d:'Çift motor, uzun menzil, 8 kişilik lüks kabin.'}];
function techCost(k,l){return TECH[k].base*Math.pow(4,l)}
const ENGINES=[{id:'eko',name:'Ekonomik',m:.7,p:.9},{id:'std',name:'Standart',m:1,p:1},{id:'guc',name:'Güçlü',m:1.4,p:1.15},{id:'yaris',name:'Yarış',m:1.9,p:1.35}];
function hullPrice(d){const D=DESIGN[d.kind];let p=D.k*Math.pow(d.len,D.e);if(d.len>70)p*=Math.pow(d.len/70,.8);p*=1+.15*((d.decks||1)-1);p*=(ENGINES.find(e=>e.id===d.eng)||ENGINES[1]).p;return Math.round(p/1000)*1000}
function designPrice(d){let p=hullPrice(d);const b={len:d.len,kind:d.kind,decks:d.decks,paid:hullPrice(d)};for(const a of d.amen)p+=amenCost(b,a);return Math.round(p/1000)*1000}
function designTime(d){return Math.round(120+d.len*25+Math.max(0,d.len-70)*60+((d.decks||1)-1)*60+d.amen.length*35)}

/* ---------- NPC ---------- */
const NPC_KIND={S:[['balikci',6,9.5,5],['yelkenli',8,10,3],['motoryat',8,10,2]],M:[['motoryat',11,18,5],['yelkenli',11,17,3],['trol',12,16,1],['gezi',13,18,2],['katamaran',12,16,2]],L:[['motoryat',19,30,4],['gulet',19,30,4],['katamaran',17,24,2],['yelkenli',18,26,2]],XL:[['superyat',34,70,1]],XXL:[['superyat',78,150,1]]};
function npcBoat(R,cls,m,sec,sid){
 const opts=NPC_KIND[cls];let tot=0;for(const o of opts)tot+=o[3];let r=R()*tot,o=opts[0];for(const x of opts){if((r-=x[3])<0){o=x;break}}
 const kind=o[0],len=Math.round((o[1]+R()*(o[2]-o[1]))*2)/2;
 const light=kind==='motoryat'||kind==='superyat'||kind==='katamaran'||kind==='yelkenli';
 const color=light?(R()<.72?'#ffffff':pick(R,YACHT_COLORS)):kind==='gulet'?pick(R,['#d48a3c','#b8742f','#8d5a35','#1e5f8c']):pick(R,WORK_COLORS);
 const decks=kind==='superyat'?Math.min(5,3+(len>48?1:0)+(len>62?1:0)):kind==='motoryat'?(len<13?1:len<22?2:3):1;
 const year=1988+Math.floor(Math.pow(R(),.55)*39);
 const b={kind,len,decks};
 const amen=[];
 if(AMEN_KINDS.has(kind)){let cap=deckCap(b);const pool=shuffle(R,Object.keys(AMEN).filter(a=>AMEN[a].min<=len));const want=Math.floor(len/9+R()*1.6);for(const a of pool){if(amen.length>=want)break;if(AMEN[a].size<=cap){amen.push(a);cap-=AMEN[a].size}}}
 const staff=[],crew=crewOf(b),sp=shuffle(R,Object.keys(STAFF));
 for(const s of sp){if(staff.length>=Math.min(crew,1+Math.floor(R()*4)))break;const st=STAFF[s];if(!st.req||st.req.some(a=>amen.includes(a)))staff.push(s)}
 const big=cls==='L'||cls==='XL';
 const owner=big?RIVALS[Math.floor(R()*RIVALS.length)]:pick(R,FIRST)+' '+pick(R,'ABCDEFGHKLMNOPRSTUY'.split(''))+'.';
 return{id:'n-'+m.id+'-'+sec+'-'+sid,name:pick(R,BOAT_NAMES),kind,len,color,decks,eng:engineFor(kind,len,pick(R,[.7,1,1,1.4])),year,builder:pick(R,BUILDERS),amen,staff,cond:55+Math.floor(R()*45),up:{motor:0,gear:0},owner:{npc:true,nick:owner}};
}

/* ---------- MARİNA GEOMETRİSİ ---------- */
function sectionGeom(m,sec){
 const R=rng(m.id+'/'+sec),cls=TIER_PIERS[m.tier];
 const x0=176,pierLen=250+Math.floor(R()*70),pierEnd=x0+pierLen,Wb=pierEnd+52+SLOT.XL.len+4;
 const piers=[];let y=0,prev=null;
 cls.forEach((c,i)=>{const S=SLOT[c];if(prev===null)y=26+S.len;else{const P=SLOT[prev];y+=P.len+Math.max(P.len,S.len)*1.0+S.len+6}prev=c;piers.push({id:'ABCDEFG'[i],cls:c,y,n:Math.floor((pierLen-8)/S.w)})});
 const Hb=Math.round(y+SLOT[prev].len+48);
 const qn=Math.floor((Hb-60)/(SLOT.XL.w+2));
 const xn=m.tier>=5?2:0;
 return{R,x0,pierLen,pierEnd,Wb,Hb,piers,qn,xn,count:piers.reduce((a,p)=>a+p.n*2,0)+qn+xn};
}
function genSection(m,sec){
 const g=sectionGeom(m,sec),R=g.R,slots=[],byId={};
 for(const p of g.piers){const S=SLOT[p.cls];for(const side of[-1,1])for(let k=0;k<p.n;k++){const num=side<0?k+1:p.n+k+1;slots.push({id:p.id+num,pier:p.id,num,cls:p.cls,x:g.x0+8+S.w*(k+.5),y:p.y+side*2.1,dir:side<0?-Math.PI/2:Math.PI/2,w:S.w,len:S.len})}}
 for(let k=0;k<g.qn;k++)slots.push({id:'R'+(k+1),pier:'R',num:k+1,cls:'XL',x:g.Wb-2,y:28+(SLOT.XL.w+2)*(k+.5),dir:Math.PI,w:SLOT.XL.w,len:SLOT.XL.len});
 for(let k=0;k<g.xn;k++)slots.push({id:'M'+(k+1),pier:'M',num:k+1,cls:'XXL',x:g.Wb+14+SLOT.XXL.w/2+1,y:-4+k*(SLOT.XXL.len+12),dir:Math.PI/2,w:SLOT.XXL.w,len:SLOT.XXL.len});
 const occ=.16+m.tier*.035+(sec>3?-.04:0);
 for(const s of slots){byId[s.id]=s;if(R()<occ)npcBoat(R,s.cls,m,sec,s.id)} // sahte tekneler kaldırıldı; R sırası bozulmasın diye üretilip atılıyor
 const must=['avm','dondurma','kafe','lunapark','wc','eglence'];
 let types=shuffle(R,Object.keys(BIZ).filter(t=>!BIZ[t].special&&!BIZ[t].town));
 if(sec===1)types=must.concat(types.filter(t=>!must.includes(t))).slice(0,7);else types=types.slice(0,7);
 types=shuffle(R,types);
 const n=9,gap=8,y0=-70,th=(g.Hb+28-y0-gap*(n+1))/n,biz=[];
 for(let i=0;i<n;i++){
  const y=y0+gap+i*(th+gap);
  if(i<7){const t=types[i];biz.push({id:sec+'-'+i,i,type:t,name:pick(R,BIZ_PRE)+' '+BIZ[t].short,x:14,y,w:70,h:th,v:Math.round(BIZ[t].v*(.5+m.tier*.22)*(.85+R()*.3)/1e5)*1e5,npc:(R(),0)})}
  else biz.push({id:sec+'-'+i,i,lot:true,name:'Boş arsa',x:14,y,w:70,h:th,v:0,npc:0});
 }
 // marina ofisi ve otopark: ikisi de işletme, hissesi alınabilir
 {const i=biz.length;biz.push({id:sec+'-'+i,i,type:'marinaofis',name:m.short+' Marina İşletmesi',x:170,y:-60,w:70,h:40,v:Math.round(BIZ.marinaofis.v*(.4+m.tier*.3)/1e5)*1e5,npc:0,fixed:'ofis'})}
 {const i=biz.length;biz.push({id:sec+'-'+i,i,type:'otopark',name:m.short+' Marina Otoparkı',x:262,y:-74,w:116,h:56,v:Math.round(BIZ.otopark.v*(1+m.tier*.4)/1e5)*1e5,npc:0,fixed:'park'})}
 // yolun içindeki kasaba alanı: arsalar (oyuncular tesis kurar)
 {const cols=[-58,-114,-170,-226],pw=50,yA=-62,yB=g.Hb+24,rows=Math.max(3,Math.floor((yB-yA)/56)),ph=(yB-yA)/rows-8;
  for(const cx of cols)for(let r=0;r<rows;r++){const i=biz.length;biz.push({id:sec+'-'+i,i,lot:true,plot:1,name:'Boş arsa',x:cx-pw/2,y:yA+r*(ph+8),w:pw,h:ph,v:0,npc:0})}}
 return Object.assign(g,{slots,byId,biz,m,sec});
}
function marinaCapacity(m,secs){let c=0;for(let s=1;s<=(secs||TIER_SECTIONS[m.tier]);s++)c+=sectionGeom(m,s).count;return c}

/* ---------- LÜKS BUTİK (çok zenginler için) ---------- */
const LUX_TIERS=[
 {id:'m',name:'Milyoner Butiği',min:1e7,c:'#e0b04f',d:'Servetin ₺10 milyonu geçince açılır'},
 {id:'b',name:'Milyarder Butiği',min:1e9,c:'#a77bff',d:'Servetin ₺1 milyarı geçince açılır'},
 {id:'t',name:'Trilyoner Butiği',min:1e12,c:'#35d6ff',d:'Servetin ₺1 trilyonu geçince açılır'}];
const LUX=[
 {id:'saat',t:'m',e:'⌚',name:'İsviçre saati',price:2e6,fame:6,d:'El yapımı, 50 adet üretilmiş koleksiyon saati'},
 {id:'araba',t:'m',e:'🏎️',name:'İtalyan spor araba',price:9e6,fame:14,d:'V12 motor, marinada herkes sana bakar'},
 {id:'daire',t:'m',e:'🏙️',name:'Boğaz manzaralı daire',price:35e6,fame:30,d:'Bebek\'te terasından tekneleri izle'},
 {id:'tablo',t:'m',e:'🖼️',name:'Ünlü ressamdan tablo',price:120e6,fame:60,d:'Müzayededen alınmış başyapıt'},
 {id:'jet',t:'b',e:'🛩️',name:'Özel jet',price:1.5e9,fame:180,d:'Bodrum\'a 45 dakikada in'},
 {id:'yali',t:'b',e:'🏛️',name:'Boğaz\'da yalı',price:5e9,fame:350,d:'Kendi iskelesi olan tarihi yalı'},
 {id:'futbol',t:'b',e:'⚽',name:'Futbol kulübü',price:2e10,fame:800,d:'Tribünler adını haykırır'},
 {id:'ada',t:'b',e:'🏝️',name:'Özel ada',price:8e10,fame:1600,d:'Ege\'de sadece sana ait bir ada'},
 {id:'uzay',t:'t',e:'🚀',name:'Uzay yolculuğu',price:2e12,fame:4000,d:'Dünyayı yukarıdan gören kaptan'},
 {id:'f1',t:'t',e:'🏁',name:'Formula 1 takımı',price:8e12,fame:9000,d:'Kendi renklerinle yarış'},
 {id:'marinam',t:'t',e:'⚓',name:'Adını taşıyan marina',price:3e13,fame:20000,d:'Haritada senin adınla anılan marina'},
 {id:'gokdelen',t:'t',e:'🌆',name:'Gökdelen',price:1e14,fame:40000,d:'Şehrin silüetinde senin kulen'}];
