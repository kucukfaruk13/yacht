/* YACHT — oyun motoru, arayüz ve çevrim içi senkron */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NF=new Intl.NumberFormat(window.LANG==='en'?'en-US':'tr-TR');
const num=n=>NF.format(Math.round(n||0));
function money(n){n=Math.round(n||0);const a=Math.abs(n),s=n<0?'−':'',f=(v,d)=>v.toLocaleString(window.LANG==='en'?'en-US':'tr-TR',{maximumFractionDigits:d});if(window.LANG==='en'){if(a>=1e15)return s+'₺'+f(a/1e15,2)+'Q';if(a>=1e12)return s+'₺'+f(a/1e12,a>=1e14?0:2)+'T';if(a>=1e9)return s+'₺'+f(a/1e9,a>=1e11?0:2)+'B';if(a>=1e6)return s+'₺'+f(a/1e6,a>=1e8?0:2)+'M';return s+'₺'+NF.format(a)}if(a>=1e15)return s+'₺'+f(a/1e15,2)+' Kt';if(a>=1e12)return s+'₺'+f(a/1e12,a>=1e14?0:2)+' Tn';if(a>=1e9)return s+'₺'+f(a/1e9,a>=1e11?0:2)+' Mr';if(a>=1e6)return s+'₺'+f(a/1e6,a>=1e8?0:2)+' Mn';return s+'₺'+NF.format(a)}
const STORY_EN=[
 {k:'dawn',title:'Sinop · 1998',t:'For forty years your grandfather cast his nets in the wild waters of the Black Sea aboard his wooden boat, Martı.'},
 {k:'night',title:'One night',t:'One night he handed you the helm: "Read the sea, look after your boat. The rest will follow."'},
 {k:'dream',title:'On the horizon',t:'Bodrum, Göcek, Yalıkavak… Superyachts glide past on the horizon. For now, just a dream.'},
 {k:'goal',title:'Your goal',t:'Fish, grow your fleet, build your own yacht at the shipyard. Become a marina partner and honour the sea legacy your grandfather left you.'},
 {k:'fish',title:'Today',t:'Every great fleet starts with a single catch. Ready the nets, captain — the sea is waiting!'}];
const storyArr=()=>LANG==='en'?STORY_EN:STORY;
const TUT_EN=[
 ()=>`Welcome, captain! This is <b>${MARINA[S.home].short}</b>. Martı is anchored in front of the marina for now. Let me show you the game in a few steps.`,
 ()=>`Top right are your money and gems. The green <b>🌱 badge</b> is your rookie bonus: until your wealth reaches ${money(NB_END)}, all your earnings are multiplied.`,
 ()=>'Let\'s go on your first trip. Tap <b>My boats</b> at the bottom.',
 ()=>'Tap <b>Martı</b>.',
 ()=>'Switch to the <b>Trip</b> tab.',
 ()=>'Choose <b>Deep-sea fishing</b>: chasing tuna and swordfish, the best-paying trip. Short trips pay more per minute but need frequent taps; long trips work while you\'re away.',
 ()=>'Martı has set off! It normally takes 1 hour, but your first deep-sea trip is on us: press <b>Finish now</b>, free.',
 ()=>V.mode==='marina'?'In this marina pick any section (the <b>Section</b> buttons at the top), tap any empty <b>small</b> berth and press <b>Place</b>. Don\'t like it? Go back from the top left and pick another cheap marina.':'Your first earnings are in! Now find Martı a home. <b>Tap a cheap 1-2 star marina on the map, then tap an empty small-boat berth and press Place.</b> The Black Sea is rich in fish: income ×1.5.',
 ()=>'Great, Martı is in the marina and earns even while you\'re away. Now upgrade your boat: <b>Fishing gear</b> raises trip earnings by 8% per level.',
 ()=>'This is the <b>Daily wheel</b>: spin it <b>for free</b> once a day to win money and gems. VIPs spin twice a day.',
 ()=>'Every day there are <b>3 daily tasks</b>. Finish them to earn <b>gems and money</b>; completing all three gives a bonus (max 20 gems a day). Claim rewards here.',
 ()=>'<b>Gems</b> finish trips instantly: deep-sea fishing costs only <b>14 gems for the first 5 times</b>, then 1 gem per minute. You start with <b>100 gems</b>; daily tasks give up to 20 a day.',
 ()=>'You\'re ready, captain! Next up: second-hand boats, your own yacht at the shipyard, shares, friends and the Luxury Boutique. Fair winds!'];
/* ================= AYARLAR & ORTAM SESİ ================= */
let SET={};try{SET=JSON.parse(localStorage.getItem('yacht.set')||'{}')}catch(e){}
function saveSet(){try{localStorage.setItem('yacht.set',JSON.stringify(SET))}catch(e){}}
const SND={ctx:null,m:null,started:false,tm:0};
const sndOn=()=>SET.snd!==0;
function sndStart(){if(!sndOn())return;try{if(SND.started){if(SND.ctx.state!=='running')SND.ctx.resume();SND.m.gain.cancelScheduledValues(SND.ctx.currentTime);SND.m.gain.setTargetAtTime(.55,SND.ctx.currentTime,.8);return}
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const c=new AC();SND.ctx=c;const m=c.createGain();m.gain.value=0;m.connect(c.destination);SND.m=m;
 const len=c.sampleRate*6,buf=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);let b0=0,b1=0,b2=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.0526;d[i]=(b0+b1+b2+w*.1848)*.11}}
 const mk=(f,q,type,pan)=>{const s=c.createBufferSource();s.buffer=buf;s.loop=true;s.playbackRate.value=.55+Math.random()*.25;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan||0;g.connect(p);p.connect(m)}else g.connect(m);s.start();return{s,fl,g}};
 SND.waves=mk(480,.6,'lowpass',-.2);SND.foam=mk(2400,.5,'bandpass',.25);SND.wind=mk(340,1.4,'bandpass',0);
 SND.wind.g.gain.value=.12;m.gain.setTargetAtTime(.55,c.currentTime,1.2);SND.started=true;sndSwell();
 document.addEventListener('visibilitychange',()=>{if(!SND.ctx)return;if(document.hidden)SND.ctx.suspend();else if(sndOn())SND.ctx.resume()})}catch(e){console.warn(e)}}
function sndSwell(){if(!SND.started)return;const c=SND.ctx,t=c.currentTime,up=2.2+Math.random()*1.6,down=3.5+Math.random()*2.5,pk=.55+Math.random()*.45;
 const W=SND.waves.g.gain,F=SND.foam.g.gain;W.cancelScheduledValues(t);W.setValueAtTime(W.value,t);W.linearRampToValueAtTime(pk,t+up);W.linearRampToValueAtTime(.12,t+up+down);
 F.cancelScheduledValues(t);F.setValueAtTime(F.value,t);F.linearRampToValueAtTime(.02,t+up*.7);F.linearRampToValueAtTime(pk*.45,t+up+.5);F.linearRampToValueAtTime(.01,t+up+down*.8);
 SND.wind.fl.frequency.setTargetAtTime(260+Math.random()*220,t,3);SND.wind.g.gain.setTargetAtTime(.06+Math.random()*.1,t,4);
 if(Math.random()<.28)setTimeout(sndGull,(up+Math.random()*2)*1000);
 SND.tm=setTimeout(sndSwell,(up+down-.4)*1000)}
function sndGull(){if(!SND.started||!sndOn())return;const c=SND.ctx;let t=c.currentTime+.05;const n=2+Math.floor(Math.random()*3),pan=Math.random()*1.6-.8;
 for(let i=0;i<n;i++){const o=c.createOscillator(),g=c.createGain(),v=c.createOscillator(),vg=c.createGain();o.type='triangle';const f0=1500+Math.random()*500;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*.7,t+.28);v.frequency.value=28;vg.gain.value=40;v.connect(vg);vg.connect(o.frequency);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.04);g.gain.exponentialRampToValueAtTime(.0005,t+.3);let out=g;if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);out=p}o.connect(g);out.connect(SND.m);o.start(t);v.start(t);o.stop(t+.32);v.stop(t+.32);t+=.34+Math.random()*.12}}
function sndToggle(){SET.snd=sndOn()?0:1;saveSet();if(sndOn())sndStart();else if(SND.started){SND.m.gain.setTargetAtTime(0,SND.ctx.currentTime,.3);setTimeout(()=>{if(!sndOn()&&SND.ctx)SND.ctx.suspend()},900)}toast(sndOn()?(LANG==='en'?'Sound on':'Ses açık'):(LANG==='en'?'Sound off':'Ses kapalı'));const b=$('#sndBtn');if(b)b.innerHTML=sndOn()?SPK_ON:SPK_OFF;if(sndOn()&&S&&$('#splash').hidden)musicStart();if(!sndOn())musicStop();if(!$('#modal').hidden&&$('#modalBox .menu'))openMenu();refreshSheet()}
function setLang(l){if(l===LANG)return;SET.lang=l;saveSet();location.reload()}
const APPLE_SVG='<svg class="lg" viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>',GOOGLE_SVG='<svg class="lg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
/* ================= OYUN MÜZİĞİ (sakin, denizsel) ================= */
const MUS={on:false,nx:0,step:0,tm:0,g:null};
const SPK_ON='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M15 9.6a3.4 3.4 0 0 1 0 4.8M17.3 7.5a6.4 6.4 0 0 1 0 9M19.6 5.4a9.4 9.4 0 0 1 0 13.2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>';
const SPK_OFF='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>';
function musicStart(){if(!sndOn())return;sndStart();if(!SND.ctx||MUS.on)return;const c=SND.ctx;MUS.on=true;
 if(SND.waves){SND.waves.g.gain.cancelScheduledValues(c.currentTime);SND.foam.g.gain.cancelScheduledValues(c.currentTime);clearTimeout(SND.tm);SND.waves.g.gain.setTargetAtTime(.12,c.currentTime,2);SND.foam.g.gain.setTargetAtTime(.03,c.currentTime,2);SND.wind.g.gain.setTargetAtTime(.03,c.currentTime,2)}
 if(!MUS.g){MUS.g=c.createGain();MUS.g.gain.value=0;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;MUS.g.connect(lp);
  const dl=c.createDelay(1.5),fb=c.createGain(),wet=c.createGain();dl.delayTime.value=.62;fb.gain.value=.32;wet.gain.value=.28;MUS.g.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(lp);lp.connect(SND.m)}
 MUS.g.gain.setTargetAtTime(.5,c.currentTime,2.5);MUS.nx=c.currentTime+.3;musTick()}
const MCH=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],MPEN=[69,72,74,76,79,81,84];
const mf=n=>440*Math.pow(2,(n-69)/12);
function musNote(f,t,d,type,vol,att){const c=SND.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);g.connect(MUS.g);o.start(t);o.stop(t+d+.05)}
function musTick(){if(!MUS.on||!SND.ctx)return;const c=SND.ctx,beat=60/68;
 while(MUS.nx<c.currentTime+1.2){const t=MUS.nx,bar=Math.floor(MUS.step/8),ch=MCH[bar%4],st=MUS.step%8;
  if(st===0){for(const n of ch){musNote(mf(n),t,beat*8.4,'sine',.05,1.6);musNote(mf(n)*1.003,t,beat*8.4,'triangle',.018,2)}musNote(mf(ch[0]-12),t,beat*4,'sine',.09,.08);}
  if(st===4)musNote(mf(ch[0]-12),t,beat*3.6,'sine',.07,.08);
  if(Math.random()<(st%2?.25:.5)){const n=MPEN[Math.floor(Math.random()*MPEN.length)];musNote(mf(n),t+(Math.random()<.3?beat*.5:0),beat*2.2,'sine',.045,.01);musNote(mf(n)*2,t,beat*.8,'sine',.008,.01)}
  MUS.nx+=beat;MUS.step++}
 MUS.tm=setTimeout(musTick,300)}
function musicStop(){if(!MUS.on)return;MUS.on=false;clearTimeout(MUS.tm);if(MUS.g&&SND.ctx)MUS.g.gain.setTargetAtTime(0,SND.ctx.currentTime,.4)}
function openMenu(){modal(`<h2>Menü</h2><div class="menu"><div class="row2"><button class="btn alt" data-a="album">🐟 Balık albümü</button><button class="btn alt" data-a="streak">📅 Giriş serisi</button></div>${isOwner()?'<button class="btn alt wide" data-a="botrace">🤖 Botlarla test yarışı</button>':''}<button class="btn alt wide" data-a="frcode">👥 Arkadaş ekle</button><button class="btn alt wide" data-a="ach">🏅 Başarımlar${(()=>{const n=achReady().length;return n?` · <b>${n} ödül hazır</b>`:""})()}</button><button class="btn alt wide" data-a="race">⛵ Yelken yarışı · ${Math.max(0,Math.ceil((rWin(rNow()).end-rNow())/60000))} dk kaldı</button>
 <button class="btn alt wide mbtn" data-a="snd">${sndOn()?SPK_ON:SPK_OFF}<span>${sndOn()?'Sesi kapat':'Sesi aç'}</span></button>
 <div class="row2"><button class="btn ${LANG==='tr'?'':'alt'}" data-a="lang" data-l="tr">🇹🇷 Türkçe</button><button class="btn ${LANG==='en'?'':'alt'}" data-a="lang" data-l="en">🇬🇧 English</button></div>
 <button class="btn gold wide" data-a="mclose">▶ Devam et</button></div>`)}
function signIn(next){SIGN_NEXT=next;modal(`<h2>Hesabını bağla</h2><p>Oynamak için bir hesap bağlaman gerekiyor. Böylece ilerlemen telefon değişse de kaybolmaz.</p><div class="menu"><button class="btn acc apple wide" data-a="signin" data-p="apple">${APPLE_SVG} Apple ile devam et</button><button class="btn acc google wide" data-a="signin" data-p="google">${GOOGLE_SVG} Google ile devam et</button></div><p class="muted" style="font-size:12px;margin-top:10px">${window.claude?'Prototip: bu sürümde giriş Claude hesabına bağlanır. App Store sürümünde gerçek Apple ve Google girişi olacak.':'Test sürümü: şimdilik misafir hesabıyla giriliyor. App Store sürümünde gerçek Apple ve Google girişi olacak.'}</p>`)}
let SIGN_NEXT=null;
function cd(sec){sec=Math.max(0,Math.ceil(sec));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return h?`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${m}:${String(s).padStart(2,'0')}`}
function dl(sec){return sec<60?`${sec} sn`:sec<3600?`${Math.round(sec/60)} dk`:`${(sec/3600).toLocaleString('tr-TR',{maximumFractionDigits:1})} sa`}
const now=()=>Date.now();
const YEAR=new Date().getFullYear();
const stars=n=>'★'.repeat(n)+'<span style="opacity:.25">'+'★'.repeat(5-n)+'</span>';
const IC={
 map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
 boat:'<path d="M3 15h18l-2.5 5h-13zM6 15V9h9l3 6M9 9V5h3v4"/>',
 yard:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>',
 bag:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
 locate:'<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
 anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13a7 7 0 0 0 14 0M8 10h8"/>',
 send:'<path d="M4 12h12M12 6l6 6-6 6"/>',
 bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
 gift:'<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 build:'<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 chart:'<path d="M3 21h18M6 17v-5M11 17V7M16 17v-8M20 6l-4-3-5 3-5-2"/>',
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ================= DURUM ================= */
let S=null,MY={};
const bid=()=>'b'+now().toString(36)+Math.random().toString(36).slice(2,6);
function starter(home){return{id:bid(),name:'Martı',kind:'balikci',len:7,color:'#2f80c3',decks:1,eng:{n:1,hp:40,mult:1},year:1998,builder:'Sinop Tekne Atölyesi',st:1,amen:[],staff:[],up:{motor:0,gear:0},pm:1,cond:100,loc:null,home:home||'sinop',trip:null,paid:220000}}
function newSave(nick,home){return{v:2,nick,home,cash:100000,gems:100,boats:[starter(home)],shares:{},lots:{},prod:[],boost:0,offh:0,offv:0,t:now(),created:now(),daily:0,uid:null,stats:{trips:0,earned:0},tut:0,tutG:0}}
function fixSave(s){if(!s||!Array.isArray(s.boats))return null;if(s.tutG==null)s.tutG=99;if(!s.g100){s.g100=1;if((+s.cash||0)<100000)s.cash=100000}s.tech=s.tech&&typeof s.tech==='object'?s.tech:{};s.dock=clamp(+s.dock||0,0,DOCK.length-1);s.vip=+s.vip||0;s.shares=s.shares||{};s.lots=s.lots||{};s.prod=s.prod||[];s.stats=s.stats||{trips:0,earned:0};if(!isFinite(s.cash))s.cash=0;if(!isFinite(s.gems))s.gems=0;if(!isFinite(s.offh))s.offh=0;s.home=MARINA[s.home]?s.home:'sinop';
 const old=(s.v||1)<2;
 s.boats.forEach(b=>{b.amen=(b.amen||[]).filter(a=>AMEN[a]);b.staff=(b.staff||[]).filter(x=>STAFF[x]);b.up=b.up||{motor:0,gear:0};b.eng=b.eng||engineFor(b.kind,b.len,1);delete b.ad;if(b.cond==null)b.cond=100;if(b.len<70&&Array.isArray(b.amen)&&b.amen.includes('helipad')){b.amen=b.amen.filter(x=>x!=='helipad');s.cash=(+s.cash||0)+amenCost(b,'helipad')+(b.heli&&HELI[b.heli]?HELI[b.heli].price:0);b.heli=0;s.heliRef=1}if(b.builder==='Sinop Tekne Atölyesi'&&b.kind==='balikci'&&b.len===7)b.st=1;if(b.kind==='trol'&&b.pm===2.2)b.pm=1.3;
  if(old){const D=DESIGN[b.kind];b.paid=D?hullPrice({kind:b.kind,len:b.len,decks:b.decks||1,eng:'std'}):Math.round(KINDS[b.kind].rate?b.len*b.len*2600:200000)}
  if(!b.paid||!isFinite(b.paid))b.paid=Math.round(b.len*b.len*2600);
  if(!MARINA[b.home])b.home=s.home;if(b.loc&&!MARINA[b.loc.mid])b.loc=null});
 if(old){s.cash=Math.max(15000,Math.min(s.cash,2e6));s.v=2;s.boats.forEach(b=>{if(b.loc)b.loc.price=berthPrice(b.loc.mid,b.len)})}
 return s}
const boatById=id=>S&&S.boats.find(b=>b.id===id);
function secCount(mid){const base=TIER_SECTIONS[MARINA[mid].tier];let mx=base,occ=0;const o=Net.slots[mid];
 if(o)for(const k in o){const n=+String(k).split('-')[0];if(n>mx)mx=n;occ++}
 if(S)for(const b of S.boats)if(b.loc&&b.loc.mid===mid&&b.loc.sec>mx)mx=b.loc.sec;
 const cap=sectionGeom(MARINA[mid],1).count;return Math.max(mx,base)+(occ>cap*(mx-0)*0.6?1:0)+1}
function reindex(){MY={};if(!S)return;for(const b of S.boats)if(b.loc)MY[b.loc.mid+'#'+b.loc.sec+'#'+b.loc.slot]=b}
const LAY={};
function lay(mid,sec){const k=mid+'#'+sec;return LAY[k]||(LAY[k]=genSection(MARINA[mid],sec))}
const boostOn=()=>S&&S.boost>now();
const vipOn=()=>!!(S&&(S.vip>now()||S.uvip>now())),uvipOn=()=>!!(S&&S.uvip>now());
const repCost=b=>Math.round(repairCost(b)*(vipOn()?.5:1)/100)*100;
const prodTime=d=>Math.round(designTime(d)*(vipOn()?.5:1));
function crewMissing(b){const st=b.staff||[];if(AMEN_KINDS.has(b.kind)&&!st.includes('kaptan'))return'kaptan';if(AMEN_KINDS.has(b.kind)&&b.len>=30&&!st.includes('makinist'))return'makinist';return''}
const needCap=b=>!!crewMissing(b);
const needHeli=b=>(b.amen||[]).includes('helipad')&&!(b.heli&&HELI[b.heli]);
const tl=k=>(S&&S.tech&&S.tech[k])||0;
const tUp=k=>1+TECH[k].v*tl(k),tDn=k=>1-TECH[k].v*tl(k);
const dockMax=()=>DOCK[(S&&S.dock)||0].len;
/* Her yatırılan lira aynı oranda kazandırır: büyük tekne küçük tekneden daha az kârlı olmasın (oyuncu geri bildirimi) */
function sizeK(p){return 1}
const staffOn=(b,s)=>{const r=STAFF[s].req;return!r||r.some(a=>b.amen.includes(a))};
const staffFits=(b,s)=>{const st=STAFF[s];if(!st||(st.not||[]).includes(b.kind))return false;if(!st.req)return true;if(!AMEN_KINDS.has(b.kind))return false;return st.req.some(a=>amenOk(b.kind,a)&&AMEN[a].min<=b.len)};
const condOf=b=>b.cond==null?100:clamp(b.cond,0,100);
function boatFame(b){let f=Math.round(b.len/2)+((b.decks||1)-1)*2+(heliOn(b)?HELI[b.heli].fame:0);for(const a of b.amen)f+=AMEN[a].fame;for(const st of b.staff)if(staffOn(b,st))f+=STAFF[st].fame;return f}
function luxFame(){let f=0;for(const k in (S.lux||{})){const L=LUX.find(x=>x.id===k);if(L)f+=L.fame}return f}
function luxValue(){let v=0;for(const k in (S.lux||{})){const L=LUX.find(x=>x.id===k);if(L)v+=L.price}return v}
function totalFame(){if(!S)return 0;let f=luxFame();for(const b of S.boats)f+=boatFame(b);return Math.round(f*tUp('klas'))}
function fameMul(){return 1+.02*fameLevel(totalFame())}
function boatBase(b){const p=b.paid||0;return p*sizeK(p)*KINDS[b.kind].rate*(1+.08*((b.decks||1)-1))}
const heliOn=b=>!!(b.heli&&HELI[b.heli]&&(b.amen||[]).includes('helipad'));
function boatGross(b){let g=boatBase(b),pct=heliOn(b)?HELI[b.heli].pct:0;for(const a of b.amen)pct+=AMEN[a].pct;for(const st of b.staff)if(STAFF[st].inc&&staffOn(b,st))pct+=STAFF[st].inc;return g*(1+pct)*condMul(condOf(b))*tUp('stab')}
/* maaş: bağlıyken gelir %85 arttığı için maaşlar %50 arttı (gelirin ~%5-9'u); tekne kaptansız/pilotsuz gelir getiremiyorsa maaş da kesilmez */
const SAL_K=1.5;function salOf(b){if(needCap(b)||needHeli(b))return 0;const g=boatGross(b);return b.staff.reduce((a,st)=>a+g*STAFF[st].sal,0)*tDn('otomasyon')*ECO*SAL_K}
const boatSal=b=>(b.loc&&!b.trip)?salOf(b):0;
function boatPos(b,assume){if(!assume&&(!b.loc||b.trip))return 0;if(needCap(b)||needHeli(b))return 0;const mid=b.loc?b.loc.mid:b.home;return ECO*nbMul()*fishMul(b)*boatGross(b)*TIER_INC[MARINA[mid].tier]*fameMul()*DOCK_K}
const DOCK_K=1.85;/* marinada bağlıyken kazanç %85 artırıldı */
function boatNet(b){return boatPos(b)*(boostOn()?2:1)-boatSal(b)}
function boatNetIf(b){return boatPos(b,1)*(boostOn()?2:1)-salOf(b)}
function wearMul(b){let m=tDn('malzeme');if(heliOn(b))m*=.7;for(const st of b.staff)if(STAFF[st].wear)m*=STAFF[st].wear;return m}
function wearBoat(b,amt){b.cond=clamp(condOf(b)-amt*wearMul(b),0,100)}
function bizOf(mid,zid){const[sec,i]=zid.split('-').map(Number);const L=lay(mid,sec),z=L.biz[i];if(!z)return null;
 if(z.lot){const key=mid+'|'+zid,bt=(S&&S.lots[key])||Net.lots[key];if(!bt||!BIZ[bt.type])return Object.assign({},z,{empty:true});const v=Math.round(BIZ[bt.type].v*(.5+MARINA[mid].tier*.22)/1e5)*1e5;return Object.assign({},z,{type:bt.type,name:bt.name,v,npc:0,built:1,founder:bt.nick||(S?S.nick:''),price:v/100,div:v/100*DIV_RATE*(BIZ[bt.type].y||1)})}
 return Object.assign({},z,{price:z.v/100,div:z.v/100*DIV_RATE*((BIZ[z.type]&&BIZ[z.type].y)||1)})}
function shareIpm(){let g=0;for(const k in S.shares){const n=S.shares[k];if(!n)continue;const[mid,zid]=k.split('|');const z=bizOf(mid,zid);if(z&&!z.empty)g+=n*z.div}return g}
function totalIpm(){let p=shareIpm()*fameMul(),n=0;for(const b of S.boats){p+=boatPos(b);n+=boatSal(b)}return p*(boostOn()?2:1)-n}
function boatValue(b){return(b.paid||0)*(.55+.3*condOf(b)/100)}
function wealth(){if(!S)return 0;let w=S.cash;for(const b of S.boats){w+=boatValue(b);if(b.loc)w+=(b.loc.price||0)*.5}for(const k in S.shares){const n=S.shares[k];if(!n)continue;const[mid,zid]=k.split('|');const z=bizOf(mid,zid);if(z&&!z.empty)w+=n*z.price}for(const p of S.prod)w+=(p.price||0)*.85;w+=luxValue();return Math.round(w)}
const tripsOf=b=>TRIPS[KINDS[b.kind].trips];
function tripPay(b,tr){/* küçük tekne desteği sadece başlangıç teknesinde: ucuz balıkçılar yatlardan kârlı olmasın */const sb=b.st?clamp(Math.pow(Math.max(1,b.paid||2e6)/2e6,-.5),1,3.5):1;let p=boatGross(b)*(tr.dur/TSCALE)*tr.mult*sb*(b.pm||1);p*=ECO*nbMul()*fishMul(b)*(1+.08*(b.up.gear||0));for(const st of b.staff)if(STAFF[st].trip&&staffOn(b,st))p*=1+STAFF[st].trip;p*=fameMul()*tUp('tahrik')*TRIP_K;return Math.round(p*(boostOn()?2:1))}
const TRIP_K=1.85;/* sefer kazançları %85 artırıldı */
const FAST_S=20*60,SPEED_K=.7,SPEED_PACKS=[[3,'₺59,99'],[7,'₺119,99'],[30,'₺299,99']];function speedOn(){return!!(S&&S.speedUntil&&S.speedUntil>now())}
function fastOn(){return!!(S&&S.created&&(S.playS||0)<FAST_S)}
function tripGems(b,tr){const g=Math.max(1,Math.ceil(tripDur(b,tr)/60));if(tr.id==='acik'){if(!S.freeRush)return 0;if((S.rushN||0)<5)return Math.min(g,14)}return g}
function tripDur(b,tr){let d=tr.dur*60/(1+.12*(b.up.motor||0))/Math.pow(b.eng.mult||1,.5);for(const st of b.staff)if(STAFF[st].tdur)d*=STAFF[st].tdur;d*=tDn('govde');if(fastOn())d*=.35;else if(speedOn())d*=SPEED_K;return Math.max(8,Math.round(d/TSCALE))}
const TSCALE=3,ECO=.056,NB_K=8,NB_W=4e5,NB_E=.62,NB_END=Math.round(NB_W*Math.pow(NB_K,1/NB_E)/1e5)*1e5;
let NBC={t:0,v:1};
function nbAt(w){return clamp(NB_K*Math.pow(Math.max(1,w)/NB_W,-NB_E),1,NB_K)}
function nbMul(){if(!S)return 1;const t=performance.now();if(t-NBC.t<1500)return NBC.v;NBC.t=t;NBC.v=nbAt(wealth());return NBC.v}
const FISH_SEA=1.2,fishSea=mid=>{const m=MARINA[mid];return!!m&&m.lat>41&&m.lon>29};
const fishMul=b=>(KINDS[b.kind].trips==='fish'&&fishSea(b.loc?b.loc.mid:b.home))?FISH_SEA:1;
function baseP(b){if(b.p0)return b.p0;let p=b.paid||50000;const n=((b.up&&b.up.motor)||0)+((b.up&&b.up.gear)||0);for(let i=0;i<n;i++)p/=1.12;return p}
/* 10 güçlendirmenin toplamı her teknede tam 2 tekne parası (motor 1,1 + ekipman 0,9); seviye başına eşit artar: 1/15, 2/15 … 5/15 */
const UP_SHARE={motor:1.1,gear:.9},UP_VAL=.35;
const upCost=(b,k)=>Math.max(1000,Math.round(baseP(b)*UP_SHARE[k]*((b.up[k]||0)+1)/15/1000)*1000);
const usedCap=b=>b.amen.reduce((a,x)=>a+AMEN[x].size,0);
function locText(loc){if(!loc)return'';const L=lay(loc.mid,loc.sec),sl=L.byId[loc.slot];const pier=sl?(sl.pier==='R'?'Mega rıhtım':sl.pier+' iskelesi'):'';return`${MARINA[loc.mid].short} · Bölüm ${loc.sec} · ${pier} ${sl?sl.num:''}`}
function statusOf(b){if(b.trip){if(now()>=b.trip.end)return{k:'ready',t:'Döndü, kazanç hazır'};return{k:'trip',t:b.trip.name}}if(b.loc)return{k:'moor',t:locText(b.loc)};return{k:'anchor',t:'Açıkta · '+MARINA[b.home].short+' açıkları'}}
function fleetValue(){return S.boats.reduce((a,b)=>a+boatValue(b),0)}

/* ================= KAYIT & AĞ ================= */
const LSK='yacht.v2';setInterval(()=>{if(S&&!document.hidden&&$('#splash')&&$('#splash').hidden){S.playS=(S.playS||0)+1;if(S.playS===FAST_S){toast('Hızlı başlangıç bitti; süreler artık normal');refreshSheet()}}},1000);
function loadLocal(){try{const s=localStorage.getItem(LSK);return s?fixSave(JSON.parse(s)):null}catch(e){return null}}
function saveLocal(){if(!S)return;try{localStorage.setItem(LSK,JSON.stringify(S))}catch(e){}}
const Net={state:'connecting',db:null,user:null,uid:null,ro:false,board:[],chat:[],chatNew:false,slots:{},shares:{},lots:{},subs:{},chain:Promise.resolve(),lastSave:0,lastPub:0,pubW:0,saveT:0,pubT:0};
const online=()=>Net.state==='online'&&!Net.ro&&S&&S.uid===Net.uid;
function q(fn){Net.chain=Net.chain.then(fn).catch(netErr);return Net.chain}
function netErr(e){const c=e&&e.code;if(c==='invalid_argument'){if(!Net.ro){Net.ro=true;toast('Bu bağlantıyla sadece izleyebilirsin; ilerlemen bu cihazda saklanıyor.');netChanged()}}else if(c==='revoked'){Net.state='offline';netChanged()}else if(c==='quota_exceeded')toast('Sunucu kotası doldu; ilerlemen bu cihazda saklanıyor.');if(e)console.warn('db',e)}
function firstSnap(ref){return new Promise((res,rej)=>{let done=false,un=null;const to=setTimeout(()=>{if(!done){done=true;try{un&&un()}catch(e){}rej('timeout')}},15000);
 un=ref.onSnapshot(s=>{if(done||s.metadata.fromCache)return;done=true;clearTimeout(to);setTimeout(()=>{try{un()}catch(e){}},0);res(s.exists?s.data():null)},e=>{if(!done){done=true;clearTimeout(to);rej(e)}})})}
async function netInit(){
 const timer=setTimeout(()=>{if(Net.state==='connecting'){Net.state='offline';netChanged()}},12000);
 try{
  const API=(window.claude&&typeof window.claude.use==='function')?window.claude:window.SBDB;if(!API)throw 0;Net.host=API===window.SBDB?'sb':'claude';
  const db=await API.use('db');if(!db)throw 0;
  const user=await API.use('user');const uid=user?await user.id():null;if(!uid)throw 0;
  Net.db=db;Net.user=user;Net.uid=uid;
  let srv;try{srv=await firstSnap(db.doc('data/users/'+uid+'/save'))}catch(e){srv=undefined}
  clearTimeout(timer);
  if(srv===undefined){Net.state='offline';netChanged();return}
  Net.state='online';adopt(srv);subBoard();subChat();checkAdmin();subClub();if(V.mode==='marina')subMarina(V.mid);netChanged();
 }catch(e){clearTimeout(timer);if(Net.state==='connecting'){Net.state='offline';netChanged()}}
}
/* yeni sürüm yayınlanınca telefonda eski dosyalar kalmasın: version.txt değişince sayfayı kendiliğinden yenile */
let verNew=false;function verCheck(){if(!window.YACHT_V||location.protocol==='file:')return;fetch('version.txt?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{t=(t||'').trim();if(t&&t!==window.YACHT_V)verNew=true;verGo()}).catch(()=>{})}
function verGo(){if(!verNew)return;const busy=(typeof SV!=='undefined'&&SV&&SV.raf)||($('#modal')&&!$('#modal').hidden);if(busy&&!document.hidden)return;try{if(S)saveLocal()}catch(e){}location.reload()}
setInterval(verCheck,90000);setTimeout(verCheck,8000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck()});
const WIPE_T=1797972900000;/* 22 Ara 2026 yayın öncesi tam sıfırlama: bu tarihten önce açılmış ve sunucuda kaydı olmayan telefon kayıtları geri yüklenmez */
function adopt(srv){
 if(srv&&srv.reset){try{localStorage.removeItem('yacht.v2')}catch(e){}S=null;Net.db.doc('data/users/'+Net.uid+'/save').delete().catch(()=>{}).finally(()=>setTimeout(()=>location.reload(),300));return}
 let sv=null;try{sv=srv&&srv.s?fixSave(JSON.parse(srv.s)):null}catch(e){}
 if(sv){if(S&&S.uid===Net.uid&&S.t>sv.t){saveServer()}else{const was=!!S;S=sv;S.uid=Net.uid;afterLoad(was,true)}}
 else if(S&&(S.created||0)<WIPE_T){/* sunucuda silinmiş eski hesap: telefondaki eski kaydı geri yükleme, sıfırdan başlat */const same=S.uid===Net.uid;S=null;try{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('yacht')===0&&(same||k!=='yacht.sb')&&k!=='yacht.theme'&&k!=='yacht.lang'&&k!=='yacht.newTok')ks.push(k)}ks.forEach(k=>localStorage.removeItem(k))}catch(e){}setTimeout(()=>location.reload(),200);return}
 else if(S){S.uid=Net.uid;saveServer();publish();for(const b of S.boats)if(b.loc)syncSlot(b)}
 setTimeout(netExtras,1500);
}
function netExtras(){if(!online()||!Net.db||!Net.db.rpc)return;Net.visited=1;Net.db.rpc('log_visit').catch(()=>{Net.visited=0});claimGifts();pollRace();setTimeout(()=>{try{claimRaces()}catch(e){}},2500)}
setInterval(()=>{if(!document.hidden&&!Net.visited)netExtras()},15000);
async function claimGifts(){if(!online()||!Net.db||!Net.db.rpc||Net.gBusy)return;Net.gBusy=1;try{const r=await Net.db.rpc('claim_gifts');if(Array.isArray(r)&&r.length&&S){let c=0,g=0;const notes=[];for(const x of r){c+=Math.max(0,Math.round(+x.cash||0));g+=Math.max(0,Math.round(+x.gems||0));if(x.note)notes.push(String(x.note).slice(0,80))}
 S.cash+=c;S.gems+=g;mark();saveServer();hud();const parts=[c?money(c):'',g?`${g} elmas`:''].filter(Boolean).join(' ve ');
 if($('#modal').hidden)modal(`<div style="text-align:center"><div style="font-size:44px;line-height:1.1" aria-hidden="true">🎁</div><h3>Hediye geldi!</h3><p>${esc(parts)} hesabına eklendi.</p>${notes.map(n=>`<p class="muted">“${esc(n)}”</p>`).join('')}<div class="row end"><button class="btn" data-a="mclose">Harika</button></div></div>`);else toast(`🎁 Hediye: ${parts}`)}}catch(e){}Net.gBusy=0}
setInterval(()=>{if(!document.hidden&&(!Net.slow||Math.random()<.4))claimGifts()},90000);
{let hidAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hidAt=Date.now();return}if(hidAt&&Date.now()-hidAt>10*60000)netExtras();else claimGifts();hidAt=0})}
function saveServer(){if(!online())return;const body={s:JSON.stringify(S),t:S.t,v:1};q(()=>Net.db.doc('data/users/'+Net.uid+'/save').set(body)).then(()=>{Net.lastSave=now()})}
function pubDoc(){const bs=S.boats.slice().sort((a,b)=>b.len-a.len);const top=bs[0];return{nick:S.nick,av:S.av?avClean(S.av):null,fc:Net.fc?'#'+Net.fc:'',fm:totalFame(),lux:Object.keys(S.lux||{}).slice(0,20),fr:(S.fr||[]).slice(0,200),tx:(S.tx||[]).filter(x=>now()-x.t<7*864e5).slice(-30),club:S.club?S.club.name:'',vip:vipOn()?S.vip:0,wealth:wealth(),ipm:Math.round(totalIpm()),n:S.boats.length,top:top?{name:top.name,kind:top.kind,len:top.len}:null,boats:bs.slice(0,24).map(b=>Object.assign(lean(b),{loc:b.loc?{mid:b.loc.mid,sec:b.loc.sec,slot:b.loc.slot}:null,home:b.home})),shares:Object.keys(S.shares).filter(k=>S.shares[k]>0).slice(0,40).map(k=>{const[m,z]=k.split('|');return{m,z,n:S.shares[k]}}),t:now()}}
function publish(){if(!online())return;const d=pubDoc();q(()=>Net.db.doc('players/'+Net.uid).set(d)).then(()=>{Net.lastPub=now();Net.pubW=d.wealth})}
const isStr=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const int=(v,a,b,d)=>{v=Math.round(+v);return isFinite(v)?clamp(v,a,b):d};
function cleanBoat(x){if(!x||typeof x!=='object'||!KINDS[x.kind])return null;const e=x.eng||{};return{id:isStr(x.id,40)||'x',name:isStr(x.name,30)||'Tekne',kind:x.kind,len:clamp(+x.len||8,4,200),color:/^#[0-9a-f]{3,6}$/i.test(x.color)?x.color:'#ffffff',decks:Math.min(int(x.decks,1,5,1),decksMax(x.kind)),eng:{n:int(e.n,1,4,1),hp:int(e.hp,5,200000,100),mult:clamp(+e.mult||1,.5,2)},year:int(x.year,1950,2100,2010),builder:isStr(x.builder,50),amen:Array.isArray(x.amen)?x.amen.filter(a=>amenOk(KINDS[x.kind]?x.kind:'',a)).slice(0,24):[],staff:Array.isArray(x.staff)?x.staff.filter(a=>STAFF[a]).slice(0,12):[],cond:int(x.cond,0,100,100),paid:Math.max(0,+x.paid||0),up:{motor:int(x.up&&x.up.motor,0,5,0),gear:int(x.up&&x.up.gear,0,5,0)},loc:cleanLoc(x.loc),home:MARINA[x.home]?x.home:null,cust:cleanCust(x.cust),heli:int(x.heli,0,3,0)}}
function cleanCust(c){if(!c||typeof c!=='object')return null;return{t:isStr(c.t,16),e:CUST_EMO.includes(c.e)?c.e:'',c:CUST_TXT.includes(c.c)?c.c:'',s:CUST_STR.includes(c.s)?c.s:''}}
function cleanLoc(l){if(!l||!MARINA[l.mid])return null;const sec=int(l.sec,1,400,1);return{mid:l.mid,sec,slot:isStr(l.slot,6)}}
function cleanPlayer(d,uid){return{uid,av:avClean(d.av),nick:cleanTxt(isStr(d.nick,20)||'Kaptan'),fm:Math.max(0,Math.round(+d.fm||0)),lux:Array.isArray(d.lux)?d.lux.filter(k=>LUX.some(x=>x.id===k)).slice(0,20):[],fr:Array.isArray(d.fr)?d.fr.filter(x=>typeof x==='string'&&x.length<200).slice(0,200):[],tx:Array.isArray(d.tx)?d.tx.filter(x=>x&&typeof x.i==='string'&&typeof x.to==='string').map(x=>({i:x.i.slice(0,80),to:x.to.slice(0,200),a:clamp(Math.round(+x.a||0),0,TX_MAX),t:+x.t||0})).slice(-30):[],wealth:Math.max(0,+d.wealth||0),ipm:+d.ipm||0,n:int(d.n,0,999,0),top:d.top&&KINDS[d.top.kind]?{name:isStr(d.top.name,30),kind:d.top.kind,len:clamp(+d.top.len||0,0,200)}:null,vip:(+d.vip||0)>Date.now(),club:isStr(d.club,24),boats:Array.isArray(d.boats)?d.boats.map(cleanBoat).filter(Boolean).slice(0,24):[],shares:Array.isArray(d.shares)?d.shares.filter(x=>x&&MARINA[x.m]&&/^\d+-\d{1,2}$/.test(x.z)).map(x=>({m:x.m,z:x.z,n:int(x.n,0,100,0)})):[]}}
function lean(b){return{heli:b.heli||0,cust:b.cust||null,id:b.id,name:b.name,kind:b.kind,len:b.len,color:b.color,decks:b.decks||1,eng:b.eng,year:b.year,builder:b.builder,amen:b.amen,staff:b.staff,cond:condOf(b),paid:b.paid||0,up:b.up}}
function slotDoc(b){return{uid:Net.uid,nick:S.nick,sec:b.loc.sec,slot:b.loc.slot,b:lean(b),away:b.trip?b.trip.end:0,vip:vipOn()?S.vip:0,t:now()}}
function syncSlot(b){if(!online()||!b.loc)return;const d=slotDoc(b),ref=Net.db.doc(`marinas/${b.loc.mid}/slots/${b.loc.sec}-${b.loc.slot}`);q(()=>ref.set(d))}
async function releaseMine(loc){if(!online()||!loc)return;try{const ref=Net.db.doc(`marinas/${loc.mid}/slots/${loc.sec}-${loc.slot}`),sn=await ref.get();if(sn.exists&&(sn.data()||{}).uid===Net.uid)await q(()=>ref.delete())}catch(e){}}
function evictIdle(dt){if(dt*1000<IDLE_MS)return;let n=0,ref=0;for(const b of S.boats){if(!b.loc)continue;ref+=Math.round((b.loc.price||0)*.5);releaseMine(b.loc);b.loc=null;n++}if(!n)return;S.cash+=ref;reindex();mark();setTimeout(()=>modal(`<h2>Teknelerin marinadan çıkarıldı</h2><p>30 günden uzun süre oyuna girmediğin için ${n} teknen marinadan çıkarıldı ve yerleri başka kaptanlara açıldı. Teknelerin silinmedi; şu an açıkta bekliyorlar.</p><div class="stats"><div class="stat"><small>İade edilen yer bedeli</small><b class="okc">${money(ref)}</b></div><div class="stat"><small>Açıktaki tekne</small><b>${n}</b></div></div><p class="muted">İstediğin marinada boş bir yere dokunarak yeniden bağlayabilirsin.</p><button class="btn wide" data-a="mclose">Tamam</button>`),1500)}
function releaseSlot(loc){if(!online()||!loc)return;const ref=Net.db.doc(`marinas/${loc.mid}/slots/${loc.sec}-${loc.slot}`);q(()=>ref.delete())}
const IDLE_MS=30*864e5;const stale=d=>!!(d&&d.t&&now()-d.t>IDLE_MS);
async function claimDoc(path,make){if(!online())return true;const ref=Net.db.doc(path);
 try{if(typeof ref.acquire==='function'){const r=await ref.acquire({holder:Net.uid,ttlMs:6000});if(!r.acquired)return false}const s=await ref.get();if(s.exists){const d=s.data();if(d&&d.uid&&d.uid!==Net.uid&&!stale(d))return false}await q(()=>ref.set(make()));return true}catch(e){netErr(e);return!!(e&&e.code==='invalid_argument')}}
function writeShare(mid,zid){if(!online())return;const n=S.shares[mid+'|'+zid]||0,ref=Net.db.doc(`marinas/${mid}/shares/${zid}~${Net.uid}`);q(()=>n?ref.set({biz:zid,uid:Net.uid,nick:S.nick,n,t:now()}):ref.delete())}
function subChat(){if(Net.subs.chat||Net.state!=='online')return;banCheck();
 Net.subs.chat=Net.db.collection('chat').orderBy('t','desc').limit(40).onSnapshot(sn=>{
  Net._chatPrev=Net.chat;Net.chat=sn.docs.map(d=>{const x=d.data()||{};return{id:d.id,u:isStr(x.u,200),n:isStr(x.n,20)||'Kaptan',m:isStr(x.m,200),t:+x.t||0,v:x.v===1,f:Math.max(0,Math.round(+x.f||0))}}).filter(x=>x.m);{const ids=new Set(Net.chat.map(x=>x.id)),keep=(Net._chatPrev||[]).filter(x=>x.pend&&!ids.has(x.id)&&now()-x.t<15000);Net.chat=Net.chat.concat(keep)}Net.chat.sort((a,b)=>a.t-b.t);Net._chatPrev=null;
  if(topSheet()==='board'&&LBT==='chat'){updBox('chatBox',Net.chat,'Henüz mesaj yok. İlk yazan sen ol.');refreshSheet()}
  const n=Net.chat.length?Net.chat[Net.chat.length-1].t:0;if(n>(+localStorage.getItem('yacht.chatSeen')||0))Net.chatNew=true;hud();
 },e=>{Net.subs.chat=null;netErr(e)})}
let chatLast=0;
function sendChat(txt){txt=cleanTxt(String(txt||'').trim().slice(0,200));if(!txt)return;if(Net.cfg&&Net.cfg.chat_off)return toast('Sohbet kısa bir süreliğine kapalı');if(Net.banned)return toast('Sohbete yazma iznin kaldırıldı');
 if(!online())return toast('Sohbet için çevrim içi olman gerekiyor');
 if(now()-chatLast<2000)return toast('Biraz yavaş, 2 saniyede bir mesaj');
 chatLast=now();task('chat');const t=now(),id='m'+t.toString(36)+Math.random().toString(36).slice(2,6);
 const msg=Object.assign({u:Net.uid,n:S.nick,m:txt,t,f:totalFame()},vipOn()?{v:1}:{});Net.chat=(Net.chat||[]).concat({id,u:Net.uid,n:S.nick,m:txt,t,v:!!msg.v,f:msg.f,pend:1}).slice(-40);if(topSheet()==='board'&&LBT==='chat')updBox('chatBox',Net.chat,'');
 Net.db.collection('chat').doc(id).set(msg).catch(e=>{Net.chat=(Net.chat||[]).filter(x=>x.id!==id);if(topSheet()==='board'&&LBT==='chat')updBox('chatBox',Net.chat,'');toast('Mesaj gönderilemedi, tekrar dene');netErr(e)});
 const i=$('#chatI');if(i){i.value='';i.focus()}}
/* --- Ün sıralaması --- */
function loadFameBoard(){if(Net.state!=='online'||!Net.db)return;if(Net.boardFT&&now()-Net.boardFT<(Net.slow?180000:60000))return;Net.boardFT=now();
 (Net.db.rpc?Net.db.rpc('board_top',{ord:'fm'}).then(r=>(r&&r.list||[]).map(x=>Object.assign(cleanPlayer(x||{},String(x&&x.uid||'')),{slim:1}))):Net.db.collection('players').orderBy('fm','desc').limit(100).get().then(sn=>sn.docs.map(d=>cleanPlayer(d.data()||{},d.id)))).then(L=>{Net.boardF=L;if(topSheet()==='board'&&LBT==='un')refreshSheet()}).catch(e=>{Net.boardF=null;netErr(e)})}
/* --- Arkadaşlık ve para transferi --- */
const TX_MAX=500000,TX_FEE=.05;
const docKey=u=>String(u).replace(/[^\w-]/g,'_');
const FC_RE=/^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{5}$/;
function myCode(){if(Net.fc)return'#'+Net.fc;ensureCode();return'#…'}
function ensureCode(){if(Net.fc||Net.fcP||Net.state!=='online'||!Net.db||!Net.db.rpc)return;Net.fcP=1;Net.db.rpc('my_friend_code',{}).then(c=>{Net.fcP=0;if(typeof c==='string'&&FC_RE.test(c)){Net.fc=c;publish();if(topSheet()==='board'||topSheet()==='prof')refreshSheet();const el=$('#myFc');if(el)el.textContent='#'+c}}).catch(e=>{Net.fcP=0;netErr(e)})}
function frNick(u){const d=Net.frDocs&&Net.frDocs[u];return d?d.nick:((S.frN||{})[u]||'Kaptan')}
function isFriend(u){const d=Net.frDocs&&Net.frDocs[u];return!!((S.fr||[]).includes(u)&&d&&d.fr.includes(Net.uid))}
function frPoll(){if(!online())return;Net.frT=now();Net.frDocs=Net.frDocs||{};
 Net.db.collection('freq').where('to','==',Net.uid).limit(50).get().then(sn=>{Net.freq=sn.docs.map(d=>{const x=d.data()||{};return{id:d.id,from:isStr(x.from,200),n:isStr(x.n,20)||'Kaptan',t:+x.t||0}}).filter(x=>x.from&&x.from!==Net.uid);const inc=frIncoming();badge('board',(Net.chatNew?1:0)+inc.length);Net.frSeen=Net.frSeen||{};const nw=inc.filter(r=>!Net.frSeen[r.from]);nw.forEach(r=>Net.frSeen[r.from]=1);if(nw.length&&Net.frInit)toast(`📩 ${nw[0].n} seni arkadaş olarak eklemek istiyor · Sosyal › Arkadaş`);Net.frInit=1;if(topSheet()==='board'&&LBT==='arkadas'||topSheet()==='prof')refreshSheet()}).catch(netErr);
 for(const u of (S.fr||[]).slice(0,60))Net.db.doc('players/'+u).get().then(sn=>{if(!sn.exists)return;Net.frDocs[u]=cleanPlayer(sn.data()||{},u);S.frN=S.frN||{};S.frN[u]=Net.frDocs[u].nick;frClaim(u);if(topSheet()==='board'&&LBT==='arkadas')refreshSheet()}).catch(()=>{})}
function frIncoming(){return(Net.freq||[]).filter(r=>!(S.fr||[]).includes(r.from)&&!(S.frNo||[]).includes(r.from))}
function frClaim(u){if(!isFriend(u))return;const d=Net.frDocs[u];S.txGot=S.txGot||[];const mine=d.tx.filter(x=>x.to===Net.uid&&now()-x.t<7*864e5).sort((a,b)=>a.t-b.t);let got=0;
 for(const x of mine){if(S.txGot.includes(x.i))continue;S.txGot.push(x.i);const day=mine.filter(y=>y.t<=x.t&&x.t-y.t<864e5).reduce((a,y)=>a+y.a,0);if(day>TX_MAX||x.a<=0)continue;
  S.cash+=x.a;got+=x.a;S.txIn=(S.txIn||[]).concat({i:x.i,from:u,n:d.nick,a:x.a,t:x.t}).slice(-30);toast(`💸 ${d.nick} sana ${money(x.a)} gönderdi`)}
 if(S.txGot.length>300)S.txGot=S.txGot.slice(-300);if(got){floatTxt('+'+money(got));mark()}}
function addFriend(u,n){if(!online())return toast('Arkadaş eklemek için çevrim içi olmalısın');if(u===Net.uid)return;S.fr=S.fr||[];if(S.fr.includes(u))return;if(S.fr.length>=100)return toast('En fazla 100 arkadaş');S.fr.push(u);S.frN=S.frN||{};S.frN[u]=n||'Kaptan';S.frNo=(S.frNo||[]).filter(x=>x!==u);
 const they=(Net.freq||[]).some(r=>r.from===u)||!!(Net.frDocs&&Net.frDocs[u]&&Net.frDocs[u].fr.includes(Net.uid));Net.db.doc('freq/'+docKey(Net.uid)+'~'+docKey(u)).delete().catch(()=>{});mark();publish();
 if(they){toast('Artık arkadaşsınız! Birbirinize para gönderebilirsiniz.');setTimeout(frPoll,1500);refreshSheet();return}frSend(u,true)}
function frSend(u,first){if(!online())return toast('Çevrim içi olman gerekiyor');S.frSent=S.frSent||{};const nm=frNick(u);toast('İstek gönderiliyor…');
 Net.db.doc('freq/'+docKey(u)+'~'+docKey(Net.uid)).set({to:u,from:Net.uid,n:S.nick,t:now()}).then(()=>{S.frSent[u]=now();mark();toast(`✅ ${nm} kaptana istek gitti. Kabul edince arkadaş olacaksınız.`);refreshSheet();setTimeout(frPoll,1500)}).catch(e=>{toast('❌ İstek gönderilemedi, bağlantını kontrol edip tekrar dene');netErr(e);refreshSheet()})}
function rejectFriend(u){S.frNo=(S.frNo||[]).concat(u).slice(-100);if(online())q(()=>Net.db.doc('freq/'+docKey(Net.uid)+'~'+docKey(u)).delete());mark();refreshSheet()}
function removeFriend(u){S.fr=(S.fr||[]).filter(x=>x!==u);if(online())q(()=>Net.db.doc('freq/'+docKey(u)+'~'+docKey(Net.uid)).delete());mark();publish();refreshSheet();toast('Arkadaş listenden çıkarıldı')}
function txUsed(){return(S.tx||[]).filter(x=>now()-x.t<864e5).reduce((a,x)=>a+x.a,0)}
function txOpen(u){if(!isFriend(u))return toast('Para göndermek için karşılıklı arkadaş olmalısınız');const left=Math.max(0,TX_MAX-txUsed());
 modal(`<h2>💸 ${esc(frNick(u))} kaptana para gönder</h2><p class="muted">Gönderdiğinin %5'i kesinti olarak senden alınır. 24 saatte en fazla ${money(TX_MAX)} gönderebilirsin.</p>
 <div class="row nowrap"><input inputmode="numeric" autocomplete="off" type="number" id="txA" name="txA" aria-label="Gönderilecek tutar" min="1000" step="1000" max="${left}" placeholder="Tutar…" value="${Math.min(100000,left)}"></div>
 <div class="row">${[50000,100000,250000,500000].map(v=>`<button class="btn alt sm" data-a="txq" data-v="${v}" ${v>left?'disabled':''}>${money(v)}</button>`).join('')}</div>
 <dl class="spec" id="txSum"></dl><div class="row end"><button class="btn alt" data-a="mclose">Vazgeç</button><button class="btn gold" data-a="txsend" data-u="${esc(u)}">Gönder</button></div>`);
 const upd=()=>{const a=Math.max(0,Math.round(+$('#txA').value||0)),fee=Math.ceil(a*TX_FEE);$('#txSum').innerHTML=`<dt>Arkadaşına ulaşacak</dt><dd>${money(a)}</dd><dt>Kesinti (%5)</dt><dd class="bad">${money(fee)}</dd><dt>Kasandan çıkacak</dt><dd><b>${money(a+fee)}</b></dd><dt>Bugün kalan hakkın</dt><dd>${money(left)}</dd>`};$('#txA').addEventListener('input',upd);upd()}
function txSend(u){const a=Math.round(+($('#txA')||{}).value||0),fee=Math.ceil(a*TX_FEE),left=TX_MAX-txUsed();
 if(!isFriend(u))return toast('Sadece karşılıklı arkadaşlara para gönderebilirsin');if(!online())return toast('Para göndermek için çevrim içi olmalısın');
 if(a<1000)return toast('En az ₺1.000 gönderebilirsin');if(a>left)return toast('Günlük limit: bugün en fazla '+money(Math.max(0,left))+' gönderebilirsin');if(S.cash<a+fee)return toast('Kasanda yeterli para yok ('+money(a+fee)+' gerekli)');
 S.cash-=a+fee;S.tx=(S.tx||[]).concat({i:docKey(Net.uid).slice(0,24)+'-'+now().toString(36)+Math.random().toString(36).slice(2,5),to:u,a,t:now()}).slice(-40);mark();publish();saveServer();closeModal();floatTxt('-'+money(a+fee));toast(`${frNick(u)} kaptana ${money(a)} gönderildi (kesinti ${money(fee)})`);refreshSheet()}
function frCodeModal(){if(!online())return toast('Arkadaş eklemek için çevrim içi olmalısın');const my=myCode();
 modal(`<h2>👥 Arkadaş ekle</h2><p class="muted">Kodunu arkadaşına gönder ya da onun kodunu yaz. İkiniz de birbirinizi ekleyince arkadaş olursunuz.</p>
 <div class="card" style="text-align:center"><small class="muted">Senin kodun</small><b id="myFc" style="display:block;font-size:32px;letter-spacing:.12em;margin:4px 0 8px" translate="no">${my}</b><div class="row2"><button class="btn alt" data-a="frcopy">📋 Kopyala</button><button class="btn alt" data-a="frshare">📤 Paylaş</button></div></div>
 <label class="lbl" for="frCodeI">Arkadaşının kodu</label><div class="row nowrap"><input autocomplete="off" spellcheck="false" autocorrect="off" autocapitalize="characters" type="text" id="frCodeI" name="frCodeI" aria-label="Arkadaş kodu" maxlength="7" placeholder="#K7P2M"><button class="btn" data-a="frcodego">Ekle</button></div>
 <div class="row end" style="margin-top:12px"><button class="btn alt" data-a="mclose">Kapat</button></div>`)}
async function frByCode(){const raw=String(($('#frCodeI')||{}).value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(!FC_RE.test(raw))return toast('Kod # ve 5 karakterden oluşur (ör. #K7P2M)');
 if(raw===Net.fc)return toast('Bu senin kodun');if(!online())return toast('Çevrim içi olman gerekiyor');
 try{const r=await Net.db.rpc('friend_lookup',{c:raw});if(!r||!r.uid)return toast('Bu kodla bir kaptan bulunamadı');if(r.uid===Net.uid)return toast('Bu senin kodun');const nk=cleanTxt(isStr(r.nick,20)||'Kaptan');
  if((S.fr||[]).includes(r.uid)){closeModal();return toast(nk+' zaten listende')}closeModal();addFriend(r.uid,nk);LBT='arkadas';SOCT='arkadas';openSheet(sBoard,[],{size:'full'})}catch(e){toast('Bağlantı sorunu, tekrar dene')}}
function frCopy(share){const my=myCode();if(!Net.fc)return toast('Kodun hazırlanıyor, birazdan tekrar dene');const txt=`YACHT'ta beni ekle! Arkadaş kodum: ${my}`;if(share&&navigator.share){navigator.share({text:txt}).catch(()=>{});return}
 const done=()=>toast('Kodun kopyalandı: '+my);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(my).then(done,()=>toast('Kodun: '+my));else toast('Kodun: '+my)}
function friendsHTML(){const on=online();if(on&&(!Net.frT||now()-Net.frT>15000))frPoll();
 if(!on)return`<p class="muted">Arkadaşlık ve para transferi için çevrim içi olman gerekiyor.</p>`;
 const inc=frIncoming(),fr=S.fr||[],mutual=fr.filter(isFriend),pend=fr.filter(u=>!isFriend(u));let h=`<div class="card"><div class="row between"><span class="t"><small class="muted">Arkadaş kodun</small><b translate="no" style="font-size:20px;letter-spacing:.06em">${myCode()}</b></span><button class="btn" data-a="frcode">👥 Kodla ekle</button></div></div><p class="muted">Arkadaşının kodunu yazarak ya da sıralamada adına dokunup <b>Arkadaş ekle</b>'ye basarak ekleyebilirsin. Karşılıklı arkadaş olunca birbirinize para gönderebilirsiniz (24 saatte ${money(TX_MAX)}, gönderenden %5 kesinti).</p>`;
 if(inc.length)h+=`<h3>📩 Gelen istekler <small>${inc.length}</small></h3><div class="list">${inc.map(r=>`<div class="li"><span class="av sm2" style="background:${avCol(r.n)}">${esc(r.n.slice(0,1).toUpperCase())}</span><span class="t"><b>${esc(r.n)}</b><small>Seni arkadaş olarak ekledi</small></span><button class="btn sm" data-a="fradd" data-u="${esc(r.from)}" data-n="${esc(r.n)}">Kabul et</button><button class="btn alt sm" data-a="frrej" data-u="${esc(r.from)}">Reddet</button></div>`).join('')}</div>`;
 h+=`<h3>Arkadaşların <small>${mutual.length}</small></h3><div class="list">${mutual.map(u=>{const d=Net.frDocs[u];return`<div class="li"><button class="lnk" data-a="prof" data-u="${esc(u)}"><span class="av sm2" style="background:${avCol(d.nick)}">${esc(d.nick.slice(0,1).toUpperCase())}</span></button><span class="t"><b>${esc(d.nick)}</b><small>${money(d.wealth)} · ★${num(d.fm)}</small></span><button class="btn gold sm" data-a="txopen" data-u="${esc(u)}">💸 Gönder</button></div>`}).join('')||'<p class="muted">Henüz arkadaşın yok.</p>'}</div>`;
 if(pend.length)h+=`<h3>⏳ Bekleyen davetler <small>${pend.length}</small></h3><p class="muted" style="margin:-4px 0 8px">Gönderdiğin istekler. Arkadaşın oyuna girip <b>Sosyal › Arkadaş</b>'ta kabul edince listene geçer.</p><div class="list">${pend.map(u=>{const st=(S.frSent||{})[u];return`<div class="li"><span class="av sm2" style="background:${avCol(frNick(u))}">${esc(frNick(u).slice(0,1).toUpperCase())}</span><span class="t"><b>${esc(frNick(u))}</b><small>${st?'Gönderildi · '+new Date(st).toLocaleString('tr-TR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'Kabul etmesi bekleniyor'}</small></span><button class="btn alt sm" data-a="frresend" data-u="${esc(u)}">↻ Tekrar</button><button class="btn alt sm" data-a="frdel" data-u="${esc(u)}">İptal</button></div>`}).join('')}</div>`;
 const hist=[].concat((S.tx||[]).map(x=>({k:'out',n:frNick(x.to),a:x.a,t:x.t})),(S.txIn||[]).map(x=>({k:'in',n:x.n,a:x.a,t:x.t}))).sort((a,b)=>b.t-a.t).slice(0,10);
 if(hist.length)h+=`<h3>Son transferler</h3><div class="list">${hist.map(x=>`<div class="li"><span class="t"><b>${x.k==='in'?'⬇ '+esc(x.n)+' gönderdi':'⬆ '+esc(x.n)+' kaptana'}</b><small>${new Date(x.t).toLocaleString('tr-TR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</small></span><b class="${x.k==='in'?'okc':'bad'}">${x.k==='in'?'+':'−'}${money(x.a)}</b></div>`).join('')}</div>`;
 return h}
function friendBtns(u,d){if(!Net.uid||u===Net.uid||!online())return'';const mineAdd=(S.fr||[]).includes(u),they=(d.fr||[]).includes(Net.uid)||(Net.freq||[]).some(r=>r.from===u);
 if(mineAdd&&they)return`<div class="row2"><button class="btn gold" data-a="txopen" data-u="${esc(u)}">💸 Para gönder</button><button class="btn alt" data-a="frdel" data-u="${esc(u)}">Arkadaşlıktan çıkar</button></div><small class="muted">✓ Arkadaşsınız</small>`;
 if(mineAdd)return`<div class="row2"><button class="btn alt" disabled>İstek gönderildi</button><button class="btn alt" data-a="frdel" data-u="${esc(u)}">Geri al</button></div>`;
 if(they)return`<div class="row2"><button class="btn" data-a="fradd" data-u="${esc(u)}" data-n="${esc(d.nick)}">İsteği kabul et</button><button class="btn alt" data-a="frrej" data-u="${esc(u)}">Reddet</button></div>`;
 return`<div class="row2"><button class="btn" data-a="fradd" data-u="${esc(u)}" data-n="${esc(d.nick)}">➕ Arkadaş ekle</button></div>`}
/* --- Lüks Butik --- */
function luxBuy(id){const x=LUX.find(y=>y.id===id),T=x&&LUX_TIERS.find(t=>t.id===x.t);if(!x||(S.lux&&S.lux[id]))return;if(wealth()<T.min)return toast(T.name+' henüz kapalı');
 confirmBox(`${x.name} için ${money(x.price)} ödenecek ve ünün ${num(x.fame)} artacak. Satın almak istiyor musun?`,'Satın al',()=>{if(!spend(x.price,x.name))return;S.lux=S.lux||{};S.lux[id]=now();mark();publish();refreshSheet();floatTxt(x.e+' +'+num(x.fame)+' ün');toast(`${x.e} ${x.name} artık koleksiyonunda!`)})}
function luxRow(ids){ids=(ids||[]).filter(k=>LUX.some(x=>x.id===k));if(!ids.length)return'';return`<h3>Koleksiyon</h3><div class="luxrow">${ids.map(k=>{const x=LUX.find(y=>y.id===k);return`<span title="${x.name}">${x.e}<small>${x.name}</small></span>`}).join('')}</div>`}
/* --- Kulüp: herkes görür, ücretsiz katılır; sadece kuran 50 elmas öder --- */
const CLUB_MAX=50;
function clubCol(){return S&&S.club?'club_'+S.club.code:null}
function clubRef(code){return Net.db.doc('clubs/'+code)}
function unsubClub(){for(const k of['club','clubInfo'])if(Net.subs[k]){try{Net.subs[k]()}catch(e){}Net.subs[k]=null}Net.clubMsgs=[];Net.clubInfo=null}
const ROLE_NAME={lider:'Lider',yardimci:'Yardımcı lider',kidemli:'Kıdemli',uye:'Üye'},ROLE_RANK={lider:3,yardimci:2,kidemli:1,uye:0};
function roleOf(inf,u){if(!inf)return'uye';if(u===inf.owner)return'lider';const r=(inf.roles||{})[u];return r==='yardimci'||r==='kidemli'?r:'uye'}
const roleRank=(inf,u)=>ROLE_RANK[roleOf(inf,u)];
function clubMem(u){const inf=Net.clubInfo;if(!inf||inf.owner!==Net.uid||u===Net.uid)return;const m=inf.members.find(x=>x.uid===u);if(!m)return;const r=roleOf(inf,u);
 modal(`<h2>${esc(m.nick)}</h2><p class="muted">Şu an: <b>${ROLE_NAME[r]}</b></p><div class="menu">${['yardimci','kidemli','uye'].map(k=>`<button class="btn alt wide" data-a="clubrole" data-u="${esc(u)}" data-r="${k}" ${k===r?'disabled':''}>${k===r?'✓ '+ROLE_NAME[k]:k==='uye'?'Üye yap':ROLE_NAME[k]+' yap'}</button>`).join('')}<button class="btn alt wide danger" data-a="clubkick" data-u="${esc(u)}">Kulüpten at</button></div><div class="row end" style="margin-top:10px"><button class="btn alt" data-a="mclose">Kapat</button></div>`)}
async function setRole(u,r){const inf=Net.clubInfo;if(!inf||inf.owner!==Net.uid||!online())return toast('Çevrim içi olman gerekiyor');try{const res=await Net.db.rpc('club_set_role',{code:S.club.code,target:u,role:r});if(!res||res.err)return toast('Kaydedilemedi, tekrar dene');if(Net.clubInfo)Net.clubInfo.roles=res.roles||{};closeModal();refreshSheet();const nm=(inf.members.find(x=>x.uid===u)||{}).nick||'Üye';toast(nm+' artık '+ROLE_NAME[r])}catch(e){toast('Kaydedilemedi, tekrar dene')}}
function askYN(t,fn){confirmFn=fn;modal(`<h2>Emin misin?</h2><p>${esc(t)}</p><div class="row2" style="margin-top:12px"><button class="btn alt" data-a="mclose">Hayır</button><button class="btn danger" data-a="mok">Evet</button></div>`)}
function parseClub(id,x){const mem=x&&x.members&&typeof x.members==='object'?x.members:{};return{code:id,name:cleanTxt(isStr(x.name,24)||'Kulüp'),owner:isStr(x.owner,200),ownerNick:isStr(x.ownerNick,20),members:Object.keys(mem).slice(0,CLUB_MAX).map(u=>({uid:u,nick:isStr(mem[u],20)||'Kaptan'})),raw:mem,roles:(x&&x.roles&&typeof x.roles==='object')?x.roles:{}}}
function subClub(){unsubClub();const col=clubCol();if(!col||Net.state!=='online')return;const code=S.club.code;
 Net.subs.clubInfo=clubRef(code).onSnapshot(async sn=>{if(sn.metadata&&sn.metadata.fromCache)return;
  if(!sn.exists){try{const old=await Net.db.doc(col+'/_info').get();if(old.exists){const x=old.data()||{};const mem=x.members||{};await q(()=>clubRef(code).set({name:isStr(x.name,24)||'Kulüp',owner:isStr(x.owner,200),ownerNick:S.nick,members:mem,n:Object.keys(mem).length,t:now()}));return}}catch(e){}
   if(S.club){toast('Kulüp kapatılmış');S.club=null;mark();unsubClub()}refreshClub();return}
  const c=parseClub(code,sn.data()||{});Net.clubInfo=c;
  if(!c.raw[Net.uid]){toast('Kulüpten çıkarıldın');S.club=null;mark();unsubClub()}refreshClub()},netErr);
 Net.subs.club=Net.db.collection(col).orderBy('t','desc').limit(60).onSnapshot(sn=>{const prev=Net.clubMsgs||[];Net.clubMsgs=sn.docs.filter(d=>d.id!=='_info').map(d=>{const x=d.data()||{};return{id:d.id,u:isStr(x.u,200),n:isStr(x.n,20)||'Kaptan',m:isStr(x.m,200),t:+x.t||0,v:x.v===1,f:Math.max(0,Math.round(+x.f||0))}}).filter(x=>x.m);{const ids=new Set(Net.clubMsgs.map(x=>x.id));Net.clubMsgs=Net.clubMsgs.concat(prev.filter(x=>x.pend&&!ids.has(x.id)&&now()-x.t<15000))}Net.clubMsgs.sort((a,b)=>a.t-b.t);refreshClub()},netErr)}
function loadClubs(){if(!online())return;Net.clubsT=now();Net.db.collection('clubs').orderBy('n','desc').limit(60).get().then(sn=>{Net.clubList=sn.docs.map(d=>{const c=parseClub(d.id,d.data()||{});return c}).filter(c=>c.members.length);refreshClub()}).catch(netErr)}
function updBox(id,msgs,empty){const box=document.getElementById(id);if(!box)return false;const atEnd=box.scrollHeight-box.scrollTop-box.clientHeight<60;box.innerHTML=msgs.length?msgs.map(msgHTML).join(''):`<p class="muted pad">${empty}</p>`;msgs.forEach((m,i)=>{const pp=box.children[i]&&box.children[i].querySelector('p');void pp});if(atEnd||msgs.length&&msgs[msgs.length-1].u===Net.uid)box.scrollTop=box.scrollHeight;return true}
function refreshClub(){if(topSheet()==='board'&&LBT==='kulup'){updBox('clubBox',Net.clubMsgs||[],'Kulüpte henüz mesaj yok. Ekibine ilk mesajı sen yaz.');refreshSheet()}}
const CODE_CH='abcdefghjkmnpqrstuvwxyz23456789';
function newCode(){let c='';const a=new Uint32Array(10);crypto.getRandomValues(a);for(const v of a)c+=CODE_CH[v%CODE_CH.length];return c}
async function createClub(){if(S.club)return;const nm=String(($('#clubN')||{}).value||'').trim().slice(0,24);if(nm.length<3)return toast('Kulüp adı en az 3 harf olmalı');if(!online())return toast('Kulüp için çevrim içi olman gerekiyor');if(S.gems<50)return gemShort(50);
 if((Net.clubList||[]).some(c=>c.name.toLocaleLowerCase('tr')===nm.toLocaleLowerCase('tr')))return toast('Bu isimde bir kulüp zaten var');
 const code=newCode();try{await q(()=>clubRef(code).set({name:nm,owner:Net.uid,ownerNick:S.nick,members:{[Net.uid]:S.nick},n:1,t:now(),created:now()}))}catch(e){return toast('Kulüp kurulamadı, tekrar dene')}
 S.gems-=50;S.club={code,name:nm};mark();publish();subClub();loadClubs();refreshSheet();floatTxt('Kulüp kuruldu');toast('Kulüp kuruldu! Artık herkes görebilir ve katılabilir.')}
async function joinClub(code){if(S.club)return toast('Önce şu anki kulübünden ayrıl');if(!online())return toast('Çevrim içi olman gerekiyor');code=String(code||'').replace(/[^a-z0-9]/g,'');if(!code)return;
 let x=null;try{const sn=await clubRef(code).get();x=sn.exists?sn.data():null}catch(e){}if(!x)return toast('Kulüp bulunamadı');
 const mem=Object.assign({},x.members||{});if(Object.keys(mem).length>=CLUB_MAX&&!mem[Net.uid])return toast('Kulüp dolu ('+CLUB_MAX+' kişi)');mem[Net.uid]=S.nick;
 try{await q(()=>clubRef(code).set(Object.assign({},x,{members:mem,n:Object.keys(mem).length,t:now()})))}catch(e){return toast('Katılamadın, tekrar dene')}
 S.club={code,name:isStr(x.name,24)||'Kulüp'};mark();publish();subClub();refreshSheet();toast(S.club.name+' kulübüne katıldın')}
async function leaveClub(kick){const col=clubCol();if(!col)return;const ref=Net.db&&clubRef(S.club.code);
 if(ref&&online()){try{const sn=await ref.get();const x=sn.exists?sn.data():null;if(x){const mem=Object.assign({},x.members||{});const who=kick||Net.uid;delete mem[who];const rl=Object.assign({},x.roles||{});delete rl[who];
  if(!Object.keys(mem).length){for(const m of(Net.clubMsgs||[]))q(()=>Net.db.collection(col).doc(m.id).delete());await q(()=>ref.delete())}else{const ks=Object.keys(mem),ow=x.owner===who?(ks.find(u=>rl[u]==='yardimci')||ks.find(u=>rl[u]==='kidemli')||ks[0]):x.owner;if(ow!==x.owner)delete rl[ow];await q(()=>ref.set(Object.assign({},x,{roles:rl,members:mem,n:Object.keys(mem).length,owner:ow,ownerNick:ow===x.owner?x.ownerNick:mem[ow]})))}}}catch(e){netErr(e)}}
 if(kick){toast('Üye çıkarıldı');return}
 S.club=null;mark();publish();unsubClub();loadClubs();refreshSheet();toast('Kulüpten ayrıldın')}
let clubLast=0;
function sendClub(txt){txt=cleanTxt(String(txt||'').trim().slice(0,200));if(Net.cfg&&Net.cfg.chat_off)return toast('Sohbet kısa bir süreliğine kapalı');if(Net.banned)return toast('Sohbete yazma iznin kaldırıldı');const col=clubCol();if(!txt||!col)return;if(!online())return toast('Çevrim içi olman gerekiyor');if(now()-clubLast<2500)return toast('Biraz yavaş');clubLast=now();
 const t=now(),id='m'+t.toString(36)+Math.random().toString(36).slice(2,6);{const msg=Object.assign({u:Net.uid,n:S.nick,m:txt,t,f:totalFame()},vipOn()?{v:1}:{});Net.clubMsgs=(Net.clubMsgs||[]).concat({id,u:Net.uid,n:S.nick,m:txt,t,v:!!msg.v,f:msg.f,pend:1}).slice(-60);if(topSheet()==='board'&&LBT==='kulup')updBox('clubBox',Net.clubMsgs,'');Net.db.collection(col).doc(id).set(msg).catch(e=>{Net.clubMsgs=(Net.clubMsgs||[]).filter(x=>x.id!==id);if(topSheet()==='board'&&LBT==='kulup')updBox('clubBox',Net.clubMsgs,'');toast('Mesaj gönderilemedi, tekrar dene');netErr(e)})}const i=$('#clubI');if(i){i.value='';i.focus()}
 if(Net.clubMsgs&&Net.clubMsgs.length>=60&&Math.random()<.25){const old=Net.clubMsgs[0].t;Net.db.collection(col).where('t','<',old).limit(15).get().then(sn=>{sn.docs.forEach(d=>{if(d.id!=='_info')q(()=>Net.db.collection(col).doc(d.id).delete())})}).catch(()=>{})}}
function msgHTML(m){if(S&&(S.blk||[]).includes(m.u))return'';m=Object.assign({},m,{n:cleanTxt(m.n)});const mine=m.u===Net.uid;return`<div class="msg${mine?' mine':''}${m.v?' vip':''}"${mine?'':` data-a="msgm" data-u="${esc(m.u)}" data-id="${esc(m.id||'')}" role="button" tabindex="0"`}><span class="av sm2" style="background:${avCol(m.n)}">${esc(String(m.n).slice(0,1).toUpperCase())}</span><div data-notr><b>${esc(m.n)}${m.f?` <span class="chip fmc">★${num(m.f)}</span>`:''}${m.v?' <span class="chip vipc">VIP</span>':''} <small>${new Date(m.t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}</small></b><p>${esc(cleanTxt(m.m))}</p></div></div>`}
function chatSeen(){if(Net.chat.length)localStorage.setItem('yacht.chatSeen',String(Net.chat[Net.chat.length-1].t));Net.chatNew=false}
function boardApply(list){Net.board=(list||[]).map(x=>Object.assign(cleanPlayer(x||{},String(x&&x.uid||'')),{slim:1,t:+x.t||0}));if(topSheet()==='board'||topSheet()==='prof')refreshSheet();hud()}
async function loadBoard(force){if(Net.state!=='online'||!Net.db||!Net.db.rpc)return;const gap=Net.slow?180000:60000;if(!force&&Net.boardT&&now()-Net.boardT<gap)return;Net.boardT=now();try{const r=await Net.db.rpc('board_top',{ord:'wealth'});if(r&&Array.isArray(r.list)){Net.boardMe=r.me||0;boardApply(r.list)}}catch(e){Net.boardT=0;netErr(e)}}
function subBoard(){if(Net.subs.board||Net.state!=='online')return;
 if(!Net.db.rpc){Net.subs.board=Net.db.collection('players').orderBy('wealth','desc').limit(100).onSnapshot(s=>{Net.board=s.docs.map(d=>cleanPlayer(d.data()||{},d.id));if(topSheet()==='board'||topSheet()==='prof')refreshSheet();hud()},e=>{Net.subs.board=null;netErr(e)});return}
 loadBoard(true);const iv=setInterval(()=>{if(!document.hidden)loadBoard()},20000);Net.subs.board=()=>clearInterval(iv)}
function unsubMarina(){for(const k of['slots','shares','lots'])if(Net.subs[k]){try{Net.subs[k]()}catch(e){}Net.subs[k]=null}}
function subMarina(mid){unsubMarina();if(Net.state!=='online')return;const db=Net.db;
 Net.subs.slots=db.collection('marinas/'+mid+'/slots').onSnapshot(s=>{const o={};s.docs.forEach(d=>{const x=d.data()||{},b=cleanBoat(x.b);if(stale(x))return;if(b&&typeof x.uid==='string')o[d.id]={uid:x.uid,nick:isStr(x.nick,20)||'Kaptan',b,away:+x.away||0,vip:(+x.vip||0)>Date.now()}});Net.slots[mid]=o;if(S&&Net.uid)for(const bb of S.boats){if(!bb.loc||bb.loc.mid!==mid)continue;const od=o[bb.loc.sec+'-'+bb.loc.slot];if(od&&od.uid!==Net.uid){bb.loc=null;reindex();mark();toast(`${bb.name} uzun süre kullanılmadığı için yeri başka kaptana geçti; teknen açıkta`)}}dirty=true;LC.inval=true;if(topSheet()==='marina')refreshSheet()},netErr);
 Net.subs.shares=db.collection('marinas/'+mid+'/shares').onSnapshot(s=>{Net.shares[mid]=s.docs.map(d=>{const x=d.data()||{};return{biz:isStr(x.biz,8),uid:isStr(x.uid,200),nick:isStr(x.nick,20)||'Kaptan',n:int(x.n,0,100,0)}});if(topSheet()==='biz')refreshSheet()},netErr);
 Net.subs.lots=db.collection('marinas/'+mid+'/lots').onSnapshot(s=>{s.docs.forEach(d=>{const x=d.data()||{};if(BIZ[x.type])Net.lots[mid+'|'+d.id]={type:x.type,name:isStr(x.name,40)||BIZ[x.type].name,uid:isStr(x.uid,200),nick:isStr(x.nick,20)}});dirty=true;LC.inval=true;if(topSheet()==='marina'||topSheet()==='biz')refreshSheet()},netErr)}
function checkAdmin(){if(!Net.db)return;try{Net.db.collection('feedback').limit(3).get().then(sn=>{Net.admin=!!(sn&&sn.docs&&sn.docs.some(d=>d.id!==Net.uid));if(Net.admin&&topSheet()==='prof')refreshSheet();if(Net.admin&&topSheet()==='board')refreshSheet()}).catch(()=>{Net.admin=false})}catch(e){Net.admin=false}}
let fbLast=0;
async function sendFeedback(){const t=$('#fbI'),k=$('#fbK');const m=String(t&&t.value||'').trim().slice(0,600);if(m.length<4)return toast('Biraz daha yaz (en az 4 harf)');
 if(!online())return toast('Göndermek için çevrim içi olman gerekiyor');if(now()-fbLast<30000)return toast('30 saniyede bir gönderebilirsin');fbLast=now();
 const ref=Net.db.doc('feedback/'+Net.uid);let cur=null;try{const sn=await ref.get();cur=sn.exists?sn.data():null}catch(e){}
 const items=(cur&&Array.isArray(cur.items)?cur.items:[]).slice(-29);items.push({k:k&&k.value==='sikayet'?'sikayet':k&&k.value==='hata'?'hata':'oneri',m,t:now()});
 Net.fbMine=items;await q(()=>ref.set({uid:Net.uid,nick:S.nick,vip:vipOn()?1:0,items,t:now()}));if(t)t.value='';toast('Gönderildi, teşekkürler!');refreshSheet()}
function loadFeedback(){if(!online())return;Net.db.doc('feedback/'+Net.uid).get().then(sn=>{const d=sn.exists?sn.data():null;Net.fbMine=d&&Array.isArray(d.items)?d.items:[];if(topSheet()==='board'&&LBT==='oneri')refreshSheet()}).catch(()=>{});
 if(Net.admin)Net.db.collection('feedback').orderBy('t','desc').limit(100).get().then(sn=>{Net.fbAll=sn.docs.map(d=>{const x=d.data()||{};return{uid:d.id,nick:isStr(x.nick,20)||'Kaptan',vip:!!x.vip,items:Array.isArray(x.items)?x.items.filter(i=>i&&typeof i.m==='string').map(i=>({k:isStr(i.k,10),m:isStr(i.m,600),t:+i.t||0})):[]}});if(topSheet()==='board'&&LBT==='oneri')refreshSheet()}).catch(netErr)}
function netChanged(){hud();if(Net.state==='online')setTimeout(ensureCode,1500);if(topSheet()==='board'||topSheet()==='me')refreshSheet();const s=$('#splashSt');if(s)s.textContent=Net.state==='online'?'LittleBee Games':'Çevrim dışı oynanacak'}
let markT=0;
function mark(){if(!S)return;LC.inval=true;saveLocal();clearTimeout(markT);markT=setTimeout(()=>{saveServer();publish()},2500);dirty=true;hud()}

/* ================= KAMERA & GİRDİ ================= */
const cv=$('#cv');let cx=cv.getContext('2d');let W=1,H=1,DPR=1,dirty=true;
const V={mode:'map',mid:null,sec:1,cam:{x:proj(28.4,38.5)[0],y:proj(28.4,38.5)[1],s:.6},mapCam:null,anim:null,pick:null,hl:null,hlUntil:0,anims:[],hits:[],switchAt:0};
function resize(){const r=$('#stage').getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);DPR=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);clampCam();dirty=true}
function inset(){const sh=$('#sheet');if(!sh.classList.contains('open'))return{r:0,b:0};if(innerWidth>=900)return{r:sh.offsetWidth+24,b:0};return{r:0,b:sh.offsetHeight}}
function updInset(){const i=inset();$('#stage').style.setProperty('--sheetH',i.b+'px');$('#stage').style.setProperty('--sheetR',i.r+'px')}
function camFor(tx,ty,s){const i=inset(),vx=(W-i.r)/2,vy=(64+H-i.b)/2;return{x:tx-(vx-W/2)/s,y:ty-(vy-H/2)/s,s}}
function flyTo(tx,ty,ts,ms){V.anim={from:Object.assign({},V.cam),to:camFor(tx,ty,ts),t0:performance.now(),ms:ms||700};dirty=true}
function stepAnim(t){const a=V.anim;if(!a)return;const k=Math.min(1,(t-a.t0)/a.ms),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;V.cam.s=Math.exp(Math.log(a.from.s)+(Math.log(a.to.s)-Math.log(a.from.s))*e);V.cam.x=a.from.x+(a.to.x-a.from.x)*e;V.cam.y=a.from.y+(a.to.y-a.from.y)*e;if(k>=1)V.anim=null;dirty=true}
function mBox(L){let bot=L.Hb+260;try{const cr=cruisers(L.m.id);if(cr.length){const ln=laneLayout(L,cr);cr.forEach((o,i)=>{bot=Math.max(bot,ln[i].y0+ln[i].h+o.b.len/2+20)})}}catch(e){}return[-305,-125,L.Wb+(L.xn?60:30),bot]}
function limits(){if(V.mode==='map')return{min:Math.min(W/1740,H/720),max:46,b:[30,60,1720,900]};const L=lay(V.mid,V.sec),bx=mBox(L),bw=bx[2]-bx[0],bh=bx[3]-bx[1],mn=Math.max(W/bw,(H-60)/bh)*.8,fit=Math.max(mn,Math.min(W/(L.Wb+40),(H-90)/(L.Hb+110)));return{min:mn,max:16,fit,b:bx}}
function clampCam(){const l=limits();V.cam.s=clamp(V.cam.s,l.min,l.max);const[x0,y0,x1,y1]=l.b;if(V.mode==='marina'){const hw=W/2/V.cam.s,hh=H/2/V.cam.s;V.cam.x=hw*2>=x1-x0?(x0+x1)/2:clamp(V.cam.x,x0+hw,x1-hw);V.cam.y=hh*2>=y1-y0?(y0+y1)/2:clamp(V.cam.y,y0+hh,y1-hh);return}V.cam.x=clamp(V.cam.x,x0,x1);V.cam.y=clamp(V.cam.y,y0,y1)}
const toS=(x,y)=>[(x-V.cam.x)*V.cam.s+W/2,(y-V.cam.y)*V.cam.s+H/2];
const toW=(x,y)=>[(x-W/2)/V.cam.s+V.cam.x,(y-H/2)/V.cam.s+V.cam.y];
function zoomAt(sx,sy,f,noSwitch){const[wx,wy]=toW(sx,sy),l=limits(),ns=clamp(V.cam.s*f,l.min,l.max);V.cam.s=ns;V.cam.x=wx-(sx-W/2)/ns;V.cam.y=wy-(sy-H/2)/ns;clampCam();dirty=true;if(!noSwitch)modeSwitch(sx,sy,f)}
function animZoom(sx,sy,f){const[wx,wy]=toW(sx,sy),l=limits(),ns=clamp(V.cam.s*f,l.min,l.max);V.anim={from:Object.assign({},V.cam),to:{x:wx-(sx-W/2)/ns,y:wy-(sy-H/2)/ns,s:ns},t0:performance.now(),ms:350}}
function modeSwitch(sx,sy,f){const t=performance.now();if(t-V.switchAt<900)return;
 if(V.mode==='map'&&f>1&&V.cam.s>=40){let best=null,bd=110;for(const m of MARINAS){const[x,y]=toS(m.pos[0],m.pos[1]);const d=Math.hypot(x-sx,y-sy);if(d<bd){bd=d;best=m}}if(best){V.switchAt=t;enterMarina(best.id)}}
 }
const P=new Map();let G=null;
function pt(e){const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=pt(e);P.set(e.pointerId,p);V.anim=null;V.follow=null;hideResults();closeFind();
 if(P.size===1)G={k:'pan',x:p.x,y:p.y,sx:p.x,sy:p.y,t:performance.now(),moved:false};else if(P.size===2){const[a,b]=[...P.values()];G={k:'pinch',d:Math.hypot(a.x-b.x,a.y-b.y)||1,mx:(a.x+b.x)/2,my:(a.y+b.y)/2}}});
cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=pt(e);P.set(e.pointerId,p);if(!G)return;
 if(G.k==='pan'&&P.size===1){const dx=p.x-G.x,dy=p.y-G.y;G.x=p.x;G.y=p.y;if(Math.hypot(p.x-G.sx,p.y-G.sy)>7)G.moved=true;if(G.moved){V.cam.x-=dx/V.cam.s;V.cam.y-=dy/V.cam.s;clampCam();dirty=true}}
 else if(G.k==='pinch'&&P.size>=2){const[a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y)||1,mx=(a.x+b.x)/2,my=(a.y+b.y)/2;V.cam.x-=(mx-G.mx)/V.cam.s;V.cam.y-=(my-G.my)/V.cam.s;zoomAt(mx,my,d/G.d);G.d=d;G.mx=mx;G.my=my}});
function pUp(e){if(!P.has(e.pointerId))return;const p=pt(e);P.delete(e.pointerId);if(G&&G.k==='pan'&&!G.moved&&performance.now()-G.t<500)onTap(p.x,p.y);if(P.size===1){const r=[...P.values()][0];G={k:'pan',x:r.x,y:r.y,sx:r.x,sy:r.y,t:0,moved:true}}else if(!P.size)G=null}
cv.addEventListener('pointerup',pUp);cv.addEventListener('pointercancel',e=>{P.delete(e.pointerId);if(!P.size)G=null});
cv.addEventListener('wheel',e=>{e.preventDefault();const p=pt(e);zoomAt(p.x,p.y,Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)))},{passive:false});
cv.addEventListener('dblclick',e=>{const p=pt(e);animZoom(p.x,p.y,2.2)});

/* ================= ÇİZİM DÖNGÜSÜ ================= */
let WAVE=null;function wave(){if(WAVE)return WAVE;const w=document.createElement('canvas');w.width=72;w.height=44;const c=w.getContext('2d');c.strokeStyle='#fff';c.lineWidth=1.6;c.lineCap='round';for(const[x,y]of[[8,12],[44,32]]){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+5,y-4,x+10,y);c.quadraticCurveTo(x+15,y+4,x+20,y);c.stroke()}return WAVE=w}
function drawWaves(c,a,T){const p=c.createPattern(wave(),'repeat');c.save();c.globalAlpha=a;const ox=(-(V.cam.x*V.cam.s)%72+72+T*4)%72,oy=(-(V.cam.y*V.cam.s)%44+44)%44;c.translate(ox-72,oy-44);c.fillStyle=p;c.fillRect(0,0,W+144,H+88);c.restore()}
const PTH={};
function poly2path(poly){const p=new Path2D();poly.forEach(([lo,la],i)=>{const[x,y]=proj(lo,la);i?p.lineTo(x,y):p.moveTo(x,y)});p.closePath();return p}
function smoothPath(poly){const q=poly.map(([lo,la])=>proj(lo,la)),n=q.length,P2=new Path2D();const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let m=mid(q[n-1],q[0]);P2.moveTo(m[0],m[1]);for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],mm=mid(a,b);P2.quadraticCurveTo(a[0],a[1],mm[0],mm[1])}P2.closePath();return P2}
function line2path(pl,P2){pl.forEach(([lo,la],i)=>{const[x,y]=proj(lo,la);i?P2.lineTo(x,y):P2.moveTo(x,y)})}
function paths(){if(PTH.tr)return PTH;
 PTH.tr=new Path2D();for(const poly of[TR_ANATOLIA,TR_THRACE])PTH.tr.addPath(poly2path(poly));
 PTH.cty=COUNTRIES.map(o=>({o,p:poly2path(o.p)}));
 PTH.isl=new Path2D();PTH.islTr=new Path2D();PTH.cy=new Path2D();
 for(const o of ISLANDS)(o.tr?PTH.islTr:o.cy?PTH.cy:PTH.isl).addPath(smoothPath(o.p));
 PTH.lake=new Path2D();for(const o of LAKES)PTH.lake.addPath(smoothPath(o.p));
 PTH.marm=poly2path(SEA_MARMARA);PTH.ege=poly2path(SEA_EGE);
 PTH.trB=new Path2D();for(const b of[TB_GR,TB_BG,TB_GE,TB_AM,TB_NK,TB_IR,TB_IQ,TB_SY])line2path(b,PTH.trB);
 PTH.nbB=new Path2D();for(const b of[B_GR_BG,B_GR_BALK,B_BG_RO,B_BG_BALK,B_RO_BALK.slice(1),B_RO_GE,B_RO_AZ,B_GE_AM,B_GE_AZ,B_AM_NK,B_AM_IR,B_AM_AZ,B_NK_IR,B_AZ_IR,B_IR_IQ,B_IQ_SY,B_IQ_LV,B_SY_LV])line2path(b,PTH.nbB);
 return PTH}
const LC={cv:document.createElement('canvas'),c:null,ok:false,key:'',x:0,y:0,s:0,M:0,t:0,inval:false,hits:[],st:null};LC.c=LC.cv.getContext('2d');
function layKey(){return V.mode+'|'+(V.mode==='marina'?V.mid+'|'+V.sec+'|'+(V.pick||''):'')+'|'+W+'x'+H+'|'+DPR}
function renderStatic(T,M){M=Math.round(M);const w=Math.round((W+2*M)*DPR),h=Math.round((H+2*M)*DPR);if(LC.cv.width!==w||LC.cv.height!==h){LC.cv.width=w;LC.cv.height=h}
 const oW=W,oH=H,oc=cx,oh=V.hits;W=W+2*M;H=H+2*M;cx=LC.c;V.hits=[];cx.setTransform(DPR,0,0,DPR,0,0);let st=null;
 try{st=V.mode==='map'?drawMapStatic(T):drawMarinaStatic(T)}catch(e){console.error(e)}finally{LC.hits=V.hits;V.hits=oh;W=oW;H=oH;cx=oc}
 Object.assign(LC,{ok:true,key:layKey(),x:V.cam.x,y:V.cam.y,s:V.cam.s,M,t:T,inval:false,st})}
function drawScene(T){const s=V.cam.s,k=layKey();let need=!LC.ok||LC.inval||LC.key!==k||LC.s!==s,dx=(LC.x-V.cam.x)*s,dy=(LC.y-V.cam.y)*s;
 if(!need&&(Math.abs(dx)>LC.M||Math.abs(dy)>LC.M))need=true;
 if(!need&&T-LC.t>2&&!G&&!V.anim)need=true;
 if(need){const zooming=LC.ok&&LC.key===k&&LC.s!==s;renderStatic(T,zooming?0:Math.min(260,Math.max(W,H)*.22));dx=0;dy=0}
 const ox=dx-LC.M,oy=dy-LC.M;cx.setTransform(1,0,0,1,0,0);cx.drawImage(LC.cv,Math.round(ox*DPR),Math.round(oy*DPR));cx.setTransform(DPR,0,0,DPR,0,0);
 V.hits=LC.hits.map(h=>({x:h.x+ox,y:h.y+oy,r:h.r,fn:h.fn}));
 if(V.mode==='map')drawMapDyn(T);else drawMarinaDyn(T,ox,oy)}
function covered(){const sh=$('#sheet');return sh.classList.contains('open')&&sh.classList.contains('full')&&innerWidth<900}
function frame(t){requestAnimationFrame(frame);if(SV&&SV.raf)return;stepAnim(t);if(V.mode==='marina')clampCam();if(covered()&&!dirty)return;dirty=false;const T=t/1000;cx.setTransform(DPR,0,0,DPR,0,0);try{drawScene(T)}catch(e){console.error(e)}}
function drawMountain(c,x,y,s,snow){c.fillStyle='#9fb46c';c.beginPath();c.moveTo(x-s,y);c.lineTo(x,y-s*.9);c.lineTo(x+s,y);c.fill();c.fillStyle='#7f9750';c.beginPath();c.moveTo(x,y-s*.9);c.lineTo(x+s,y);c.lineTo(x+s*.15,y);c.fill();if(snow){c.fillStyle='#fff';c.beginPath();c.moveTo(x-s*.22,y-s*.68);c.lineTo(x,y-s*.9);c.lineTo(x+s*.25,y-s*.66);c.lineTo(x+s*.05,y-s*.6);c.closePath();c.fill()}}
let LANDP=null;
function landPolys(){if(LANDP)return LANDP;const list=[TR_ANATOLIA,TR_THRACE,...ISLANDS.map(o=>o.p),...COUNTRIES.map(o=>o.p)];
 LANDP=list.map(pl=>{const q=pl.map(([lo,la])=>proj(lo,la));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of q){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return{q,x0,y0,x1,y1}});return LANDP}
function isLand(x,y){for(const P of landPolys()){if(x<P.x0||x>P.x1||y<P.y0||y>P.y1)continue;const q=P.q;let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const[xi,yi]=q[i],[xj,yj]=q[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}if(c)return true}return false}
const ROUTE={};
function seaRoute(m,a0){const key=m.id+'|'+(a0||0).toFixed(2);if(ROUTE[key])return ROUTE[key];const base=Math.atan2(m.sea[1],m.sea[0])+(a0||0);let best=null;
 for(const da of[0,.3,-.3,.6,-.6,.9,-.9,1.25,-1.25,1.6,-1.6,2,-2,2.5,-2.5,3.1]){const a=base+da,dx=Math.cos(a),dy=Math.sin(a);let t=0;while(t<7&&isLand(m.pos[0]+dx*t,m.pos[1]+dy*t))t+=.25;if(t>=7)continue;
  const st=t+.8;let e=st;while(e<st+46&&!isLand(m.pos[0]+dx*e,m.pos[1]+dy*e))e+=.5;const len=Math.max(0,e-st-1.2);const sc=len-Math.abs(da)*3;if(!best||sc>best.sc)best={x:m.pos[0]+dx*st,y:m.pos[1]+dy*st,dx,dy,len,sc};if(len>=44&&Math.abs(da)<.35)break}
 return ROUTE[key]=best||{x:m.pos[0]+m.sea[0]*2,y:m.pos[1]+m.sea[1]*2,dx:m.sea[0],dy:m.sea[1],len:2,sc:0}}
const TRAFFIC=(()=>{const R=rng('trafik'),a=[];for(let i=0;i<60&&a.length<34;i++){const m=MARINAS[Math.floor(R()*MARINAS.length)],rt=seaRoute(m,0);
 const o={m,rt,off:0,rx:6+R()*12,ry:4+R()*8,w:(.012+R()*.03)*(R()<.5?-1:1),ph:R()*7,len:8+R()*30,col:R()<.8?'#ffffff':pick(R,WORK_COLORS),kind:pick(R,['motoryat','yelkenli','gulet','balikci','katamaran'])};
 let ok=false;for(let k=0;k<4&&!ok;k++){o.off=Math.min(10+R()*26,Math.max(2,rt.len*.55));o.cx=rt.x+rt.dx*o.off;o.cy=rt.y+rt.dy*o.off;ok=!isLand(o.cx,o.cy);for(let j=0;j<28&&ok;j++){const an=j/28*Math.PI*2;if(isLand(o.cx+Math.cos(an)*o.rx*1.2,o.cy+Math.sin(an)*o.ry*1.2)){ok=false;break}}if(!ok){o.rx*=.6;o.ry*=.6}}
 if(ok)a.push(o)}return a})();
function seaDir(b){const m=MARINA[b.loc?b.loc.mid:b.home],a=((hash(b.id)%100)/100-.5)*1.1,[sx,sy]=m.sea;return[sx*Math.cos(a)-sy*Math.sin(a),sx*Math.sin(a)+sy*Math.cos(a)]}
function drawMiniBoat(c,x,y,ang,b,px,wake){c.save();c.translate(x,y);c.rotate(ang);if(wake){const bl=b.len*px,wl=Math.min(10,bl*.45),wv=Math.min(3,bl*.14);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;c.beginPath();c.moveTo(-bl*.5,0);c.lineTo(-bl*.5-wl,-wv);c.moveTo(-bl*.5,0);c.lineTo(-bl*.5-wl,wv);c.stroke()}c.scale(px,px);drawBoatTop(c,b,{px,t:0});c.restore()}
function mountain(c,x,y,h){const w=h*1.12;
 c.fillStyle='rgba(50,90,40,.16)';c.beginPath();c.ellipse(x+w*.12,y,w*.8,h*.11,0,0,7);c.fill();
 c.fillStyle='#93c26c';c.beginPath();c.moveTo(x-w,y);c.lineTo(x,y-h);c.lineTo(x+w,y);c.closePath();c.fill();
 c.fillStyle='#74a856';c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w,y);c.lineTo(x+w*.1,y);c.closePath();c.fill();
 c.fillStyle='#f6f8f3';c.beginPath();c.moveTo(x,y-h);c.lineTo(x-w*.27,y-h*.73);c.lineTo(x-w*.13,y-h*.79);c.lineTo(x-w*.02,y-h*.71);c.lineTo(x+w*.1,y-h*.78);c.lineTo(x+w*.25,y-h*.75);c.closePath();c.fill();
 c.strokeStyle='rgba(70,120,55,.35)';c.lineWidth=Math.max(.6,h*.045);c.beginPath();c.moveTo(x-w*.6,y-h*.1);c.quadraticCurveTo(x-w*.38,y-h*.36,x-w*.14,y-h*.48);c.stroke()}
function town(c,x,y,u,n){c.fillStyle='rgba(60,80,40,.14)';c.beginPath();c.ellipse(x,y+u*.35,u*(1.2+n*.35),u*.45,0,0,7);c.fill();
 for(let i=0;i<n;i++){const hx=x+(i-(n-1)/2)*u*.78,hy=y+((i*7)%3-1)*u*.18,hw=u*.62,hh=u*.5;
  c.fillStyle='#fffdf7';c.fillRect(hx-hw/2,hy-hh,hw,hh);c.fillStyle='#e0614f';c.beginPath();c.moveTo(hx-hw*.62,hy-hh);c.lineTo(hx,hy-hh-u*.38);c.lineTo(hx+hw*.62,hy-hh);c.closePath();c.fill();
  c.fillStyle='#7fb7d8';c.fillRect(hx-hw*.18,hy-hh*.62,hw*.3,hh*.3)}}
let DECO=null;
function deco(){if(DECO)return DECO;const R=rng('deco'),a=[];
 for(const[lo,la,k]of FORESTS){const n=Math.round(26*k);for(let i=0;i<n;i++){const an=R()*7,rr2=Math.sqrt(R())*38*k,x=proj(lo,la)[0]+Math.cos(an)*rr2*1.3,y=proj(lo,la)[1]+Math.sin(an)*rr2;a.push({x,y,s:1.6+R()*1.3,t:R()<.6?'pine':'oak'})}}
 for(const m of MARINAS){for(let i=0;i<4;i++){const[bx,by]=m.pos;a.push({x:bx-m.sea[0]*(6+R()*10)+(R()-.5)*14,y:by-m.sea[1]*(6+R()*10)+(R()-.5)*14,s:1.1+R()*.7,t:'palm'})}}
 DECO=a;return a}
const TR_GREENS=[[27.3,41.4,1.3,'rgba(191,222,144,1)'],[30.2,40.5,1.4,'rgba(184,218,139,1)'],[27.8,38.6,1.5,'rgba(189,221,142,1)'],[29.8,37.6,1.6,'rgba(186,219,139,1)'],[32.5,39.5,2.2,'rgba(193,222,145,1)'],[33.0,37.4,1.6,'rgba(188,220,141,1)'],[35.4,36.9,1.1,'rgba(183,217,137,1)'],[35.5,41.0,1.7,'rgba(178,214,134,1)'],[39.5,40.8,1.7,'rgba(175,212,133,1)'],[36.5,39.3,1.8,'rgba(190,221,143,1)'],[39.5,38.8,1.8,'rgba(186,219,140,1)'],[42.5,39.6,1.9,'rgba(182,217,137,1)'],[41.5,37.6,1.6,'rgba(192,222,144,1)'],[43.8,37.5,1.2,'rgba(180,215,135,1)'],[31.5,41.2,1.2,'rgba(179,215,135,1)']];
function drawMapStatic(T){
 const c=cx,s=V.cam.s,P=paths();
 c.fillStyle='#3aaed3';c.fillRect(0,0,W,H);
 c.save();c.translate(W/2,H/2);c.scale(s,s);c.translate(-V.cam.x,-V.cam.y);
 c.fillStyle='#46c7d8';c.fill(P.ege);
 c.fillStyle='#3fbad6';c.fill(P.marm);
 c.restore();drawWaves(c,.1,T);
 c.save();c.translate(W/2,H/2);c.scale(s,s);c.translate(-V.cam.x,-V.cam.y);
 c.lineJoin='round';c.lineCap='round';
 // kıyı halesi
 const coasts=[P.tr,P.isl,P.islTr,P.cy,...P.cty.map(q=>q.p)];
 c.strokeStyle='rgba(190,242,250,.45)';c.lineWidth=16/s;for(const q of coasts)c.stroke(q);
 c.strokeStyle='rgba(222,250,252,.55)';c.lineWidth=6/s;for(const q of coasts)c.stroke(q);
 // komşu ülkeler ve adalar
 {const GR=['#bcdb8d','#c3e195','#b8d889','#c0de91'];P.cty.forEach((q,i)=>{c.fillStyle=GR[i%4];c.fill(q.p)})}
 c.fillStyle='#bcdb8d';c.fill(P.isl);c.fillStyle='#c0de91';c.fill(P.cy);
 c.strokeStyle='rgba(95,130,70,.7)';c.lineWidth=1/s;for(const q of P.cty)c.stroke(q.p);c.stroke(P.isl);c.stroke(P.cy);
 // Türk adaları
 c.fillStyle='#c0de91';c.fill(P.islTr);c.strokeStyle='rgba(120,150,85,.5)';c.stroke(P.islTr);
 // Türkiye: sade, temiz yeşil; kıyı kuşağı biraz daha canlı
 c.save();c.clip(P.tr);
 c.fillStyle='#bfdd90';c.fill(P.tr);
 for(const[lo,la,r,col]of TR_GREENS){const[x,y]=proj(lo,la),rr=r*Math.abs(proj(lo+1,la)[0]-x),g=c.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,col);g.addColorStop(.6,col.replace(/,[\d.]+\)$/,',.55)'));g.addColorStop(1,col.replace(/,[\d.]+\)$/,',0)'));c.fillStyle=g;c.fillRect(x-rr,y-rr,rr*2,rr*2)}
 c.strokeStyle='rgba(204,230,160,.6)';c.lineWidth=16;c.stroke(P.tr);
 c.restore();
 c.strokeStyle='rgba(118,152,82,.75)';c.lineWidth=1.4/s;c.stroke(P.tr);
 // sınırlar: komşular arası kesikli gri, Türkiye sınırı belirgin
 c.lineCap='butt';
 c.setLineDash([5/s,4/s]);c.strokeStyle='rgba(120,108,86,.75)';c.lineWidth=1.3/s;c.stroke(P.nbB);
 c.setLineDash([]);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=5/s;c.stroke(P.trB);
 c.setLineDash([9/s,5/s]);c.strokeStyle='#b0303e';c.lineWidth=2.4/s;c.stroke(P.trB);c.setLineDash([]);c.lineCap='round';
 c.restore();
 // yazılar
 c.textAlign='center';c.textBaseline='middle';
 c.font=`700 ${clamp(14*Math.sqrt(s/.35),12,30)}px 'Baloo 2',Nunito,sans-serif`;
 c.fillStyle='rgba(255,255,255,.75)';for(const[n,lo,la]of SEAS){const[x,y]=toS(...proj(lo,la));if(x>-100&&x<W+100&&y>-20&&y<H+20)c.fillText(n,x,y)}
 if(s>.26){for(const o of COUNTRIES){if(!o.n||!o.l)continue;const[x,y]=toS(...proj(o.l[0],o.l[1]));if(x<-90||x>W+90||y<-20||y>H+20)continue;c.font=`800 ${o.small?clamp(8*Math.sqrt(s/.4),9,13):clamp(11*Math.sqrt(s/.4),10,18)}px Nunito,system-ui,sans-serif`;c.fillStyle='rgba(58,92,44,.7)';c.fillText(o.n,x,y)}
  {const[x,y]=toS(...proj(33.3,35.08));c.font=`800 ${clamp(10*Math.sqrt(s/.4),9,15)}px Nunito,system-ui,sans-serif`;c.fillStyle='rgba(112,100,78,.72)';c.fillText('KIBRIS',x,y)}}
if(false){for(const[n,lo,la,k]of CITIES){if(k<2&&s<1.1)continue;const[x,y]=toS(...proj(lo,la));if(x>-50&&x<W+50&&y>-20&&y<H+20)c.fillText(n,x,y-16)}}
 if(false){for(const o of LAKES){const q=o.p.reduce((a,v)=>[a[0]+v[0]/o.p.length,a[1]+v[1]/o.p.length],[0,0]);const[x,y]=toS(...proj(q[0],q[1]));if(x>-50&&x<W+50&&y>-20&&y<H+20)c.fillText(o.n,x,y)}}
 return null}
function drawMapDyn(T){const c=cx,s=V.cam.s;c.textAlign='center';c.textBaseline='middle';
 for(const b of TRAFFIC){const a=T*b.w+b.ph,cxk=b.cx,cyk=b.cy,wx=cxk+Math.cos(a)*b.rx,wy=cyk+Math.sin(a)*b.ry;const[x,y]=toS(wx,wy);if(x<-30||x>W+30||y<-30||y>H+30)continue;const ang=Math.atan2(Math.cos(a)*b.ry*b.w,-Math.sin(a)*b.rx*b.w);c.globalAlpha=.85;drawMiniBoat(c,x,y,ang,{id:'t',kind:b.kind,len:b.len,color:b.col,amen:[],staff:[],decks:1},clamp(10+s*3,10,22)/b.len,true);c.globalAlpha=1}
 if(S)for(const b of S.boats){if(!b.trip||now()>=b.trip.end)continue;const m=MARINA[b.loc?b.loc.mid:b.home],p=(now()-b.trip.start)/(b.trip.end-b.trip.start),rt=seaRoute(m,((hash(b.id)%100)/100-.5)*.8),D=Math.min(clamp((b.trip.end-b.trip.start)/60000*2.2,6,45),rt.len),d=Math.sin(Math.PI*p)*D,dx=rt.dx,dy=rt.dy;const[x,y]=toS(rt.x+dx*d,rt.y+dy*d);if(x<-40||x>W+40||y<-40||y>H+40)continue;
  let ang=Math.atan2(dy,dx);if(p>.5)ang+=Math.PI;drawMiniBoat(c,x,y,ang,b,22/b.len,true);c.font='800 11px Nunito,sans-serif';const tw=c.measureText(b.name).width+12;c.fillStyle='#ffc83d';rr(c,x-tw/2,y-26,tw,17,8);c.fill();c.fillStyle='#3d2a00';c.fillText(b.name,x,y-17.5);V.hits.push({x,y,r:20,fn:()=>openBoat(b.id)})}
 drawPins(c,T);
}
function drawPins(c,T){
 const mine={},ready={};if(S)for(const b of S.boats){const mid=b.loc?b.loc.mid:b.home;mine[mid]=(mine[mid]||0)+1;if(b.trip&&now()>=b.trip.end)ready[mid]=(ready[mid]||0)+1}
 const s=V.cam.s,zb=Math.pow(2,Math.round(Math.log2(s))),cell=58/zb,doCluster=zb<=2;
 const vis=[],groups=new Map();
 MARINAS.forEach((m,idx)=>{
  const[wx,wy]=m.pos,[x,y]=toS(wx,wy);
  if(x<-60||x>W+60||y<-60||y>H+60)return;
  if(!doCluster){vis.push({m,idx,x,y});return}
  const k=Math.floor(wx/cell)+':'+Math.floor(wy/cell);
  let g=groups.get(k);if(!g){g=[];groups.set(k,g)}g.push({m,idx,x,y})});
 const placed=[],singles=[];
 if(doCluster)for(const g of groups.values()){
  if(g.length===1){singles.push(g[0]);continue}
  let best=g[0];for(const p of g){const sc=(mine[p.m.id]?20:0)+p.m.tier;if(sc>((mine[best.m.id]?20:0)+best.m.tier))best=p}
  const cxw=g.reduce((a,p)=>a+p.m.pos[0],0)/g.length,cyw=g.reduce((a,p)=>a+p.m.pos[1],0)/g.length;
  const[cxs,cys]=toS(cxw,cyw),r=13+Math.min(6,g.length);
  const anyMine=g.some(p=>mine[p.m.id]),anyReady=g.some(p=>ready[p.m.id]);
  c.fillStyle='rgba(0,30,50,.28)';c.beginPath();c.arc(cxs,cys+2,r+2,0,7);c.fill();
  c.fillStyle=anyMine?'#ffc83d':'#fff';c.beginPath();c.arc(cxs,cys,r,0,7);c.fill();
  c.strokeStyle=TIER_COLOR[best.m.tier];c.lineWidth=3;c.beginPath();c.arc(cxs,cys,r-2,0,7);c.stroke();
  c.fillStyle='#0d2b3a';c.font='900 12px Nunito,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(g.length,cxs,cys+.5);
  placed.push([cxs-r,cys-r,cxs+r,cys+r]);
  V.hits.push({x:cxs,y:cys,r:r+8,fn:()=>animZoom(cxs,cys,3.4)});
  if(anyReady){const by=cys-r-14-Math.abs(Math.sin(T*3))*5;coin(c,cxs,by,11);const ids=g.map(q=>q.m.id);V.hits.push({x:cxs,y:by,r:18,fn:()=>{for(const id of ids)collectAt(id)}})}
 }
 const list=doCluster?singles:vis;
 for(const p of list){const r=p.m.tier>=5?8:p.m.tier>=4?7:6;
  c.fillStyle='rgba(0,30,50,.3)';c.beginPath();c.arc(p.x,p.y+2,r+3,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(p.x,p.y,r+3,0,7);c.fill();
  c.fillStyle=TIER_COLOR[p.m.tier];c.beginPath();c.arc(p.x,p.y,r,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(p.x,p.y,r*.35,0,7);c.fill();
  placed.push([p.x-r-3,p.y-r-3,p.x+r+3,p.y+r+3]);
  V.hits.push({x:p.x,y:p.y,r:22,fn:()=>enterMarina(p.m.id)})}
 // etiketler: her marinanın yeri hatırlanır, çakışmadıkça değişmez
 V.lside=V.lside||{};
 c.font='800 12px Nunito,system-ui,sans-serif';c.textBaseline='middle';c.textAlign='left';
 const ord=list.slice().sort((a,b)=>((mine[b.m.id]?1:0)-(mine[a.m.id]?1:0))||(a.idx-b.idx));
 const hit=(b)=>placed.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);
 const shown=[];
 for(const p of ord){
  const txt=p.m.short,w=c.measureText(txt).width+14,h=21;
  const offs=[[11,-10],[-w-11,-10],[-w/2,11],[-w/2,-33]];
  const prev=V.lside[p.m.id];let chosen=-1,box=null;
  if(prev!=null){const o=offs[prev],b2=[p.x+o[0],p.y+o[1],p.x+o[0]+w,p.y+o[1]+h];if(!hit(b2)){chosen=prev;box=b2}}
  if(chosen<0)for(let i=0;i<offs.length;i++){const o=offs[i],b2=[p.x+o[0],p.y+o[1],p.x+o[0]+w,p.y+o[1]+h];if(!hit(b2)){chosen=i;box=b2;break}}
  if(chosen<0)continue;
  V.lside[p.m.id]=chosen;placed.push(box);shown.push({p,box,w,h,txt})}
 for(const q of shown){const isMine=mine[q.p.m.id];
  c.fillStyle=isMine?'#073b4c':'rgba(255,255,255,.95)';rr(c,q.box[0],q.box[1],q.w,q.h,10);c.fill();
  c.fillStyle=isMine?'#fff':'#0d2b3a';c.fillText(q.txt,q.box[0]+7,q.box[1]+q.h/2+.5)}
 for(const p of list){const n=mine[p.m.id];const r=p.m.tier>=5?8:p.m.tier>=4?7:6;
  if(n){c.fillStyle='#ffc83d';c.beginPath();c.arc(p.x+r+2,p.y-r-2,8,0,7);c.fill();c.fillStyle='#3d2a00';c.font='900 10px Nunito,system-ui,sans-serif';c.textAlign='center';c.fillText(n,p.x+r+2,p.y-r-1.5);c.textAlign='left';c.font='800 12px Nunito,system-ui,sans-serif'}
  if(ready[p.m.id]){const by=p.y-30-Math.abs(Math.sin(T*3))*5;coin(c,p.x,by,11);V.hits.push({x:p.x,y:by,r:18,fn:()=>collectAt(p.m.id)})}}
}
function coin(c,x,y,r){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(x,y+2,r,0,7);c.fill();const g=c.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);g.addColorStop(0,'#ffe58a');g.addColorStop(1,'#f5a623');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#7a4b00';c.font=`900 ${r*1.1}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('₺',x,y+1)}
function occupant(mid,sec,sl){const mb=MY[mid+'#'+sec+'#'+sl.id];if(mb)return{boat:mb,mine:true,vip:vipOn()};const lv=Net.slots[mid]&&Net.slots[mid][sec+'-'+sl.id];if(lv&&lv.uid!==Net.uid&&lv.b&&KINDS[lv.b.kind])return{boat:lv.b,owner:{uid:lv.uid,nick:lv.nick},away:lv.away,live:true,vip:lv.vip};if(sl.npc)return{boat:sl.npc,owner:sl.npc.owner,npc:true};return null}
function boatCenter(sl,b){const d=b.len/2+.6;return[sl.x+Math.cos(sl.dir)*d,sl.y+Math.sin(sl.dir)*d]}
const ROADC={};
const CARR={};
function carRoute(L,RG){const k=L.m.id+'#'+L.sec;if(CARR[k])return CARR[k];const hy=L.Hb/2,A=RG.A,pts=[];
 const near=(x,y)=>{let bi=0,bd=1e9;A.pts.forEach((q,j)=>{const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;bi=j}});return A.d[bi]};
 const dIn=near(RG.XL+6.5,hy+6);let dOut=near(RG.XL+6.5,hy-6);if(dOut<=dIn)dOut+=A.len;dOut+=A.len;
 pts.push([-1400,hy+6],[RG.XL-14,hy+6]);for(let d=dIn;d<=dOut;d+=6){const[x,y]=atDist(A,d%A.len);pts.push([x,y])}pts.push([RG.XL-14,hy-6],[-1400,hy-6]);
 const dd=[0];for(let i=1;i<pts.length;i++)dd.push(dd[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return CARR[k]={pts,d:dd,len:dd[dd.length-1]}}
function drawOverpass(c,L,RG,g){for(const y of g.cross){const x0=RG.X-18,x1=RG.X+18;c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x0+1.5,y-2.2,x1-x0,6.4);
 c.fillStyle='#b9ad92';c.fillRect(x0-5,y-3.4,5,6.8);c.fillRect(x1,y-3.4,5,6.8);c.fillStyle='#9a8f77';for(let k=0;k<4;k++){c.fillRect(x0-5+k*1.25,y-3.4,.5,6.8);c.fillRect(x1+k*1.25,y-3.4,.5,6.8)}
 c.fillStyle='#e6dcc2';c.fillRect(x0,y-3.2,x1-x0,6.4);c.fillStyle='#6f7c85';c.fillRect(x0,y-3.4,x1-x0,.7);c.fillRect(x0,y+2.7,x1-x0,.7);
 c.fillStyle='rgba(255,255,255,.5)';for(let x=x0+2;x<x1;x+=3)c.fillRect(x,y-2.6,.3,5.2)}}
function roadGeom(L){const k=L.m.id+'#'+L.sec;if(ROADC[k])return ROADC[k];
 const X=105,XL=-282,Y0=-96,Y1=L.Hb+50,R=16,c=[];
 const seg=(x0,y0,x1,y1)=>{const n=Math.max(2,Math.ceil(Math.hypot(x1-x0,y1-y0)/12));for(let i=0;i<=n;i++)c.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n])};
 const arc=(cx,cy,a0,a1)=>{for(let i=1;i<=10;i++){const a=a0+(a1-a0)*i/10;c.push([cx+Math.cos(a)*R,cy+Math.sin(a)*R])}};
 seg(XL+R,Y0,X-R,Y0);arc(X-R,Y0+R,-Math.PI/2,0);seg(X,Y0+R,X,Y1-R);arc(X-R,Y1-R,0,Math.PI/2);seg(X-R,Y1,XL+R,Y1);arc(XL+R,Y1-R,Math.PI/2,Math.PI);seg(XL,Y1-R,XL,Y0+R);arc(XL+R,Y0+R,Math.PI,Math.PI*1.5);
 const off=(o)=>{const out=[],n=c.length;for(let i=0;i<n;i++){const a=c[(i-1+n)%n],b=c[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;out.push([c[i][0]-dy/l*o,c[i][1]+dx/l*o])}out.push(out[0]);return out};
 const meas=(pts)=>{const d=[0];for(let i=1;i<pts.length;i++)d.push(d[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return{pts,d,len:d[d.length-1]}};
 const P2=new Path2D();P2.moveTo(XL+R,Y0);P2.lineTo(X-R,Y0);P2.arcTo(X,Y0,X,Y0+R,R);P2.lineTo(X,Y1-R);P2.arcTo(X,Y1,X-R,Y1,R);P2.lineTo(XL+R,Y1);P2.arcTo(XL,Y1,XL,Y1-R,R);P2.lineTo(XL,Y0+R);P2.arcTo(XL,Y0,XL+R,Y0,R);P2.closePath();
 return ROADC[k]={path:P2,A:meas(off(6.5)),B:meas(off(-6.5).reverse()),Y0,Y1,X,XL}}
function atDist(m,d){let lo=0,hi=m.d.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(m.d[mid]<=d)lo=mid;else hi=mid}const a=m.pts[lo],b=m.pts[hi],t=(d-m.d[lo])/((m.d[hi]-m.d[lo])||1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])]}
function cruisers(mid){const out=[];if(!S)return out;
 for(const b of S.boats){if(b.loc||b.home!==mid)continue;out.push({b,mine:true,away:!!b.trip});if(out.length>=10)return out}
 const others=[];for(const d of(Net.board||[])){if(!d||d.uid===Net.uid)continue;for(const b of(d.boats||[])){if(b.loc||b.home!==mid)continue;others.push({b,owner:{uid:d.uid,nick:d.nick},live:true})}}
 others.sort((a,b)=>hash(a.owner.uid+a.b.id)-hash(b.owner.uid+b.b.id));
 for(const o of others){if(out.length>=10)break;out.push(o)}return out}
function laneLayout(L,list){let y=L.Hb+48,bot=L.Hb+14;return list.map(o=>{const B=o.b.len*KINDS[o.b.kind].beam,h=Math.max(16,B*1.6+9),half=o.b.len/2;y=Math.max(y,L.Hb+20+half,bot+half*.8+6);const ln={y0:y,h,x0:0,x1:L.Wb+30};ln.x0=Math.max(182,156+half+h/2+8);if(ln.x1<ln.x0+40)ln.x1=ln.x0+40;bot=y+h+half*.8;y+=h+Math.max(10,KINDS[o.b.kind].beam*o.b.len*.4);return ln})}
function lanePos(ln,b,T){const r=ln.h/2,st=ln.x1-ln.x0,per=2*st+2*Math.PI*r,v=clamp(4+b.len*.12,4,11),ph=(hash(String(b.id))%1000)/1000*per;let d=((T*v+ph)%per+per)%per;
 if(d<st)return[ln.x0+d,ln.y0,0];d-=st;
 if(d<Math.PI*r){const a=-Math.PI/2+d/r;return[ln.x1+Math.cos(a)*r,ln.y0+r+Math.sin(a)*r,a+Math.PI/2]}d-=Math.PI*r;
 if(d<st)return[ln.x1-d,ln.y0+ln.h,Math.PI];d-=st;
 const a=Math.PI/2+d/r;return[ln.x0+Math.cos(a)*r,ln.y0+r+Math.sin(a)*r,a+Math.PI/2]}
function cruisePos(b){const mid=b.home;if(!MARINA[mid])return null;const L=lay(mid,(V.mode==='marina'&&V.mid===mid)?V.sec:1),list=cruisers(mid),i=list.findIndex(o=>o.b.id===b.id);if(i<0)return null;return lanePos(laneLayout(L,list)[i],b,performance.now()/1000)}
function mineBox(c,b,s,T){const B=b.len*KINDS[b.kind].beam,p=Math.max(1,6/s);c.strokeStyle='#ffc83d';c.lineWidth=Math.max(2.5/s,.25);c.setLineDash([]);rr(c,-b.len/2-p,-B/2-p,b.len+2*p,B+2*p,Math.min(B/2+p,8/s));c.stroke()}
function exitPath(L,sl,b){const fx=L.pierEnd+22,c0=boatCenter(sl,b);if(sl.pier==='M')return[c0,[c0[0],c0[1]+b.len*.6],[c0[0]+30,L.Hb+260],[c0[0]+60,L.Hb+460]];let p1;if(sl.pier==='R')p1=[fx,c0[1]];else p1=[c0[0],sl.y+Math.sin(sl.dir)*(sl.len+5)];return[c0,p1,[fx,p1[1]],[fx,L.Hb+7],[fx,L.Hb+130]]}
function along(path,k){let tot=0;const seg=[];for(let i=1;i<path.length;i++){const d=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);seg.push(d);tot+=d}let d=k*tot;for(let i=0;i<seg.length;i++){if(d<=seg[i]||i===seg.length-1){const f=seg[i]?Math.min(1,d/seg[i]):0,a=path[i],b=path[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])]}d-=seg[i]}return[path[0][0],path[0][1],0]}
/* ================= YAYALAR (NPC) ================= */
const PED_LUX=['Vay be, şu yata bak!','Bir gün benim de olacak…','Helikopteri bile var!','Sahibi kim acaba?','Rüya gibi bir yat…','Kaç milyon eder bu?','Havuzu gördün mü?!','Selfie şart! 📸','Bununla Bodrum\'a gidilir!','Kaptan, bizi de alsana!','İşte lüks dediğin bu!','Şu güverteye bak!','Milyarder işi bu…'];
const PED_STD=['Güzel tekne','Balık var mı bugün?','Ne güzel hava','Dondurma alalım mı?','Akşam kafede buluşalım'];
let PEDG={k:null,g:null};
function pedKey(L){let k=L.m.id+'#'+L.sec;for(const z of L.biz){if(z.fixed)continue;const inf=bizOf(L.m.id,z.id);if(inf&&!inf.empty)k+='|'+z.i}return k}
function pedNet(L){const key=pedKey(L);if(PEDG.k===key)return PEDG.g;
 const N=[],idx={},E=[],dest=[];
 const nd=(x,y)=>{const k=Math.round(x*2)+','+Math.round(y*2);if(idx[k]!=null)return idx[k];idx[k]=N.length;N.push({x,y,adj:[]});return idx[k]};
 const ed=(a,b,draw)=>{if(a===b)return;if(N[a].adj.includes(b))return;N[a].adj.push(b);N[b].adj.push(a);E.push([a,b,draw?1:0])};
 const line=(pts,draw)=>{let p=null;for(const q of pts){const n=nd(q[0],q[1]);if(p!=null)ed(p,n,draw);p=n}};
 const RG=roadGeom(L),VX=-9,PX=138,QY=-4,RX=L.Wb-1.6,top=RG.Y0+16,bot=RG.Y1-16;
 const col=L.biz.filter(z=>!z.fixed&&!z.plot).sort((a,b)=>a.y-b.y),plots=L.biz.filter(z=>z.plot);
 const built=z=>{const inf=bizOf(L.m.id,z.id);return!!(inf&&!inf.empty)};
 // yoldan geçiş (yaya geçidi) için iki boşluk
 const cross=[];for(const i of[3,7]){if(col[i]&&col[i-1])cross.push((col[i-1].y+col[i-1].h+col[i].y)/2)}
 const vy=new Set([top,bot,...cross]),py=new Set([RG.Y0-14,L.Hb+80,QY,...cross]);
 for(const z of col)if(built(z)){const cy=z.y+z.h/2;vy.add(cy);ed(nd(VX,cy),nd(z.x,cy),1);dest.push({k:'biz',n:nd(z.x,cy),in:[z.x+10,cy]})}
 const lanes={};for(const z of plots)if(built(z)){const ly=Math.round((z.y+z.h+4)*2)/2,cx=z.x+z.w/2;(lanes[ly]=lanes[ly]||[]).push(cx);ed(nd(cx,ly),nd(cx,z.y+z.h),1);dest.push({k:'biz',n:nd(cx,z.y+z.h),in:[cx,z.y+z.h-8]})}
 for(const ly in lanes){const y=+ly;vy.add(y);line([[VX,y]].concat(lanes[ly].sort((a,b)=>b-a).map(x=>[x,y])),1)}
 line([...vy].sort((a,b)=>a-b).map(y=>[VX,y]),1);
 for(const y of cross){ed(nd(VX,y),nd(RG.X-15,y),1);ed(nd(RG.X-15,y),nd(RG.X+15,y),0);ed(nd(RG.X+15,y),nd(PX,y),0)}
 for(const p of L.piers)py.add(p.y);
 line([...py].sort((a,b)=>a-b).map(y=>[PX,y]),0);
 line([[PX,QY],[205,QY],[320,QY],[RX,QY]],0);
 ed(nd(205,QY),nd(205,-20),1);dest.push({k:'biz',n:nd(205,-20),in:[205,-32]});
 ed(nd(320,QY),nd(320,-18),1);dest.push({k:'biz',n:nd(320,-18),in:[320,-30],car:1});
 for(const p of L.piers){const xs=[...new Set(L.slots.filter(s=>s.pier===p.id).map(s=>s.x))].sort((a,b)=>a-b);line([[PX,p.y],[146,p.y]].concat(xs.map(x=>[x,p.y])),0);
  for(const s of L.slots)if(s.pier===p.id)dest.push({k:'boat',n:nd(s.x,p.y),sl:s,face:s.dir})}
 {const rs=L.slots.filter(s=>s.pier==='R').sort((a,b)=>a.y-b.y);if(rs.length){line([[RX,QY]].concat(rs.map(s=>[RX,s.y])),0);for(const s of rs)dest.push({k:'boat',n:nd(RX,s.y),sl:s,face:Math.PI})}}
 const walk=[];for(let i=0;i<N.length;i++)walk.push(i);
 return(PEDG={k:key,g:{N,E,dest,walk,cross,VX,PX}}).g}
function pedRoute(g,a,b){const n=g.N.length,dist=new Float64Array(n).fill(1e18),prev=new Int32Array(n).fill(-1),done=new Uint8Array(n);dist[a]=0;
 for(let it=0;it<n;it++){let u=-1,bd=1e18;for(let i=0;i<n;i++)if(!done[i]&&dist[i]<bd){bd=dist[i];u=i}if(u<0||u===b)break;done[u]=1;for(const v of g.N[u].adj){const d=bd+Math.hypot(g.N[u].x-g.N[v].x,g.N[u].y-g.N[v].y);if(d<dist[v]){dist[v]=d;prev[v]=u}}}
 if(dist[b]>=1e18)return null;const p=[];for(let u=b;u>=0;u=prev[u])p.push([g.N[u].x,g.N[u].y]);return p.reverse()}
function drawPedPaths(c,L,s){const g=pedNet(L),RG=roadGeom(L);c.lineCap='round';
 c.strokeStyle='#c9b98f';c.lineWidth=6.4;c.beginPath();for(const[a,b,d]of g.E){if(!d)continue;c.moveTo(g.N[a].x,g.N[a].y);c.lineTo(g.N[b].x,g.N[b].y)}c.stroke();
 c.strokeStyle='#eee3c6';c.lineWidth=5;c.stroke();
 if(s>1.4){c.strokeStyle='rgba(180,160,120,.35)';c.lineWidth=.25;c.stroke()}

 c.lineCap='butt'}
function pedSpawn(L){const g=pedNet(L),R=rng(L.m.id+'ped'+L.sec+(Date.now()/6e4|0)),n=Math.min(34,12+g.dest.filter(d=>d.k==='biz').length*2+Math.round(L.slots.length/40));const list=[];
 for(let i=0;i<n;i++){const at=Math.floor(R()*g.N.length);list.push({x:g.N[at].x,y:g.N[at].y,a:0,node:at,path:null,pi:0,st:'idle',until:0,v:2.2+R()*1.1,cl:CLOTH[Math.floor(R()*CLOTH.length)],sk:SKIN[Math.floor(R()*SKIN.length)],ph:R()*6,say:null,sayT:0})}
 return list}
function pedLux(b){return!!b&&(b.len>=30||b.kind==='superyat'||(b.amen||[]).includes('helipad')||(b.amen||[]).includes('havuz')||!!b.heli)}
function pedPlan(p,g,T){const r=Math.random();let d;
 if(r<.45){const bs=g.dest.filter(x=>x.k==='boat'&&(()=>{const oc=occupant(V.mid,V.sec,x.sl);return oc&&!(oc.mine&&oc.boat.trip)&&!(oc.away&&oc.away>now())})());d=bs.length?bs[Math.floor(Math.random()*bs.length)]:null;if(d&&!pedLux(occupant(V.mid,V.sec,d.sl).boat)&&Math.random()<.5){const lx=bs.filter(x=>pedLux(occupant(V.mid,V.sec,x.sl).boat));if(lx.length)d=lx[Math.floor(Math.random()*lx.length)]}}
 if(!d&&r<.8){const bz=g.dest.filter(x=>x.k==='biz');d=bz.length?bz[Math.floor(Math.random()*bz.length)]:null}
 if(!d)d={k:'walk',n:g.walk[Math.floor(Math.random()*g.walk.length)]};
 const path=pedRoute(g,p.node,d.n);if(!path||path.length<2){p.st='idle';p.until=T+1+Math.random()*2;return}
 p.path=path;p.pi=1;p.dest=d;p.st='walk'}
function pedStep(L,T){const key=pedKey(L);if(!V.peds||V.peds.k!==key){V.peds={k:key,list:pedSpawn(L),t:T}}const P=V.peds,dt=Math.min(.1,Math.max(0,T-P.t));P.t=T;const g=pedNet(L);
 for(const p of P.list){
  if(p.st==='walk'){let mv=p.v*dt;while(mv>0&&p.path&&p.pi<p.path.length){const[tx,ty]=p.path[p.pi],dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);if(d<=mv){p.x=tx;p.y=ty;mv-=d;p.pi++}else{p.x+=dx/d*mv;p.y+=dy/d*mv;p.a=Math.atan2(dy,dx);mv=0}}
   if(p.pi>=p.path.length){p.node=p.dest.n;const d=p.dest;
    if(d.k==='biz'){p.st='in';p.until=T+5+Math.random()*9}
    else if(d.k==='boat'){const oc=occupant(V.mid,V.sec,d.sl);p.st='look';p.until=T+3+Math.random()*4;p.a=d.face;if(oc&&pedLux(oc.boat)){p.say=PED_LUX[Math.floor(Math.random()*PED_LUX.length)];p.sayT=T}else if(oc&&Math.random()<.3){p.say=PED_STD[Math.floor(Math.random()*PED_STD.length)];p.sayT=T}}
    else{p.st='idle';p.until=T+1+Math.random()*3}}}
  else if(T>=p.until){p.say=null;pedPlan(p,g,T)}}}
function drawPeds(c,L,T,s,vx0,vy0,vx1,vy1){pedStep(L,T);if(s<1.3)return;const sz=3.4;
 for(const p of V.peds.list){if(p.st==='in')continue;if(p.x<vx0-4||p.x>vx1+4||p.y<vy0-4||p.y>vy1+4)continue;
  c.save();c.translate(p.x,p.y);c.rotate(p.a+Math.PI/2);if(p.st==='walk'){const sw=Math.sin(T*9+p.ph)*sz*.22;c.fillStyle='#2b3440';c.beginPath();c.ellipse(-sz*.13,sw,sz*.09,sz*.15,0,0,7);c.fill();c.beginPath();c.ellipse(sz*.13,-sw,sz*.09,sz*.15,0,0,7);c.fill()}c.restore();
  drawPersonTop(c,p.x,p.y,p.cl,p.sk,sz,p.a+Math.PI/2)}
 if(s<1.6)return;
 for(const p of V.peds.list){if(!p.say||p.st!=='look')continue;if(p.x<vx0-20||p.x>vx1+20||p.y<vy0-20||p.y>vy1+20)continue;const age=T-p.sayT,al=Math.min(1,age*4,Math.max(0,(p.until-T)*2));if(al<=0)continue;
  c.save();c.translate(p.x,p.y);c.scale(1/s,1/s);c.globalAlpha=al;c.font='800 12px Nunito,sans-serif';const tw=c.measureText(p.say).width+16,bh=24,by=-sz*s-14-bh-Math.sin(age*2)*1.5;
  c.fillStyle='rgba(0,0,0,.18)';rr(c,-tw/2+2,by+2,tw,bh,12);c.fill();c.fillStyle='#ffffff';rr(c,-tw/2,by,tw,bh,12);c.fill();c.beginPath();c.moveTo(-5,by+bh-1);c.lineTo(0,by+bh+7);c.lineTo(5,by+bh-1);c.fill();
  c.fillStyle='#0d2b3a';c.textAlign='center';c.textBaseline='middle';c.fillText(p.say,0,by+bh/2+.5);c.restore()}}
function drawMarinaStatic(T){
 const c=cx,s=V.cam.s,L=lay(V.mid,V.sec),lw=1/s,pk=V.pick?boatById(V.pick):null;
 c.fillStyle='#1784bb';c.fillRect(0,0,W,H);drawWaves(c,.14,T);
 c.save();c.translate(W/2,H/2);c.scale(s,s);c.translate(-V.cam.x,-V.cam.y);
 const[vx0,vy0]=toW(0,0),[vx1,vy1]=toW(W,H),RG0=roadGeom(L),top=RG0.Y0-24;
 const LX=-2400;c.fillStyle='#86c266';c.fillRect(LX,-2400,L.Wb+2400-LX,2394);c.fillRect(LX,-6,150-LX,L.Hb+96);
 c.fillStyle='#8fcb6e';c.fillRect(RG0.XL-30,top,150-RG0.XL+30,L.Hb+90-top);c.fillRect(RG0.XL-30,top,L.Wb+200-RG0.XL+30,-6-top);
 c.fillStyle='#ecdcae';c.fillRect(LX,L.Hb+72,144-LX,20);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(LX,L.Hb+90,144-LX,2);
 // anakara: orman ve bağlantı yolu
 const TS=s<.8?76:38;
 for(let x=RG0.XL-60;x>Math.max(vx0-40,-2300);x-=TS)for(let y=Math.floor(Math.max(vy0-30,-2300)/TS)*TS;y<L.Hb+60;y+=TS){const h=hash(L.m.id+'f'+x+','+y)%100;if(h<55)drawTree(c,x+(h%7)*3,y+(h%5)*4,3.6+(h%3)*.6,h%3?'pine':'oak')}
 for(let x=RG0.XL-30;x<L.Wb+200;x+=TS)for(let y=Math.floor(Math.max(vy0-30,-2300)/TS)*TS;y<top-20;y+=TS){if(x<vx0-30||x>vx1+30)continue;const h=hash(L.m.id+'n'+x+','+y)%100;if(h<45)drawTree(c,x+(h%7)*3,y+(h%5)*4,3.6+(h%3)*.6,h%3?'pine':'oak')}
 c.fillStyle='#6b7880';c.fillRect(-2400,L.Hb/2-14,2400+RG0.XL,28);c.fillStyle='#55626b';c.fillRect(-2400,L.Hb/2-12,2400+RG0.XL,24);c.strokeStyle='#ffd54f';c.lineWidth=.8;c.setLineDash([5,5]);c.beginPath();c.moveTo(-2400,L.Hb/2);c.lineTo(RG0.XL,L.Hb/2);c.stroke();c.setLineDash([]);
 c.fillStyle='#3aaedc';c.fillRect(150,0,L.Wb-150,L.Hb);
 c.fillStyle='rgba(255,255,255,.06)';for(let y=20;y<L.Hb;y+=40)c.fillRect(150,y,L.Wb-150,2);
 c.fillStyle='#e7dcc1';c.fillRect(144,-8,8,L.Hb+8);c.fillRect(144,-8,L.Wb-144+14,8);
 c.fillStyle='#efe4c8';c.fillRect(116,top+4,28,L.Hb+88-top);
 {const RG=roadGeom(L);c.lineJoin='round';c.lineCap='butt';
  c.strokeStyle='#6b7880';c.lineWidth=28;c.stroke(RG.path);c.strokeStyle='#55626b';c.lineWidth=24;c.stroke(RG.path);
  c.strokeStyle='#ffd54f';c.lineWidth=.8;c.setLineDash([5,5]);c.stroke(RG.path);c.setLineDash([]);
  for(let y=4;y<L.Hb+28;y+=30){drawTree(c,128,y,4.6,(y/30|0)%3===0?'palm':'oak')}
}
 drawPedPaths(c,L,s);
 c.fillStyle='#ffffff';rr(c,170,-60,70,40,4);c.fill();c.fillStyle='#1e6fd9';c.fillRect(170,-60,70,9);c.fillStyle='#0d2b3a';c.font='800 7px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Marina Ofisi',205,-34);
 c.fillStyle='#6f7c85';rr(c,262,-74,116,56,5);c.fill();c.fillStyle='#8c979e';rr(c,262,-74,116,7,3);c.fill();
 c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=.5;for(let i=1;i<4;i++){c.beginPath();c.moveTo(262,-74+i*14);c.lineTo(378,-74+i*14);c.stroke()}
 for(let i=0;i<10;i++){const px2=268+(i%5)*22,py=-66+Math.floor(i/5)*26;c.save();c.translate(px2,py);c.rotate(Math.PI/2);drawCar(c,0,0,4.4,CLOTH[(i*3)%CLOTH.length],1);c.restore()}
 c.fillStyle='#0d2b3a';c.font='800 7px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Otopark',320,-20)
 for(const z of L.biz){if(z.fixed)continue;if(z.x+z.w<vx0||z.x>vx1||z.y+z.h<vy0||z.y>vy1)continue;const inf=bizOf(V.mid,z.id);drawBizTile(c,z,T,s,inf&&!inf.empty?inf.type:null,inf&&inf.built)}
 for(const z of L.biz){if(!z.fixed)continue;const my=S&&S.shares[V.mid+'|'+z.id];const bx=z.x+z.w-5,by=z.y+5;c.fillStyle=my?'#ffc83d':'#ffffff';c.strokeStyle='#1e6fd9';c.lineWidth=Math.max(lw,.6);c.beginPath();c.arc(bx,by,6,0,7);c.fill();c.stroke();c.fillStyle='#1e6fd9';c.font='900 7px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('₺',bx,by+.4)}
 const e0=L.pierEnd+4,e1=L.pierEnd+40,bw=14;c.fillStyle='#98a6ad';c.fillRect(L.Wb,-8,bw,L.Hb+bw+8);c.fillRect(144,L.Hb,e0-144,bw);c.fillRect(e1,L.Hb,L.Wb+bw-e1,bw);
 if(s>.9){c.fillStyle='#7c8a91';for(let y=-4;y<L.Hb+bw;y+=5){c.beginPath();c.arc(L.Wb+bw,y,2.2,0,7);c.fill()}for(let x=150;x<L.Wb+bw;x+=5){if(x>e0&&x<e1)continue;c.beginPath();c.arc(x,L.Hb+bw,2.2,0,7);c.fill()}}
 for(const p of L.piers){c.fillStyle='#c8915a';c.fillRect(L.x0-2,p.y-1.7,L.pierLen+2,3.4);c.fillRect(144,p.y-1.1,L.x0-144,2.2);if(s>2.6){const S2=SLOT[p.cls];c.fillStyle='#b07c4a';for(let k=0;k<=p.n;k++){const x=L.x0+6+S2.w*k-.25;c.fillRect(x,p.y-4.2,.5,2.6);c.fillRect(x,p.y+1.6,.5,2.6)}}}
 c.fillStyle='#c8915a';c.fillRect(L.Wb-3.2,-8,3.2,L.qn*SLOT.XL.w+34);
 const labels=[],mineList=[],moored=[],animIds=new Set(V.anims.map(a=>a.id));
 for(const sl of L.slots){const cxw=sl.x+Math.cos(sl.dir)*sl.len/2,cyw=sl.y+Math.sin(sl.dir)*sl.len/2,r=sl.len*.6;if(cxw+r<vx0||cxw-r>vx1||cyw+r<vy0||cyw-r>vy1)continue;
  const oc=occupant(V.mid,V.sec,sl);
  if(pk&&!oc&&slotFits(sl.cls,pk.len))continue;
  if(!oc){if(s>3.2){c.save();c.translate(sl.x,sl.y);c.rotate(sl.dir);c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=lw;rr(c,.8,-sl.w/2+.5,sl.len-1.5,sl.w-1,sl.w*.25);c.stroke();c.restore()}continue}
  const b=oc.boat;const away=(oc.mine&&b.trip&&!animIds.has(b.id))||(oc.away&&oc.away>now());
  if(oc.mine&&animIds.has(b.id))continue;
  if(away){c.save();c.translate(sl.x,sl.y);c.rotate(sl.dir);c.setLineDash([2,1.5]);c.strokeStyle=oc.mine?'rgba(255,200,61,.9)':'rgba(255,255,255,.55)';c.lineWidth=Math.max(lw,.35);rr(c,.6,-Math.min(sl.w,b.len*.3)/2,b.len,Math.min(sl.w,b.len*.3),1);c.stroke();c.setLineDash([]);c.restore()}
  else{if(oc.vip){c.save();c.translate(sl.x,sl.y);c.rotate(sl.dir);const vl=Math.min(sl.len,b.len+3),g=c.createLinearGradient(0,0,vl,0);g.addColorStop(0,'rgba(255,200,61,.95)');g.addColorStop(.55,'rgba(255,120,190,.8)');g.addColorStop(1,'rgba(150,110,255,.85)');c.fillStyle=g;rr(c,.4,-sl.w/2+.3,vl-.8,sl.w-.6,sl.w*.25);c.fill();c.strokeStyle='#ffd54f';c.lineWidth=Math.max(lw,.35);c.stroke();c.restore()}
   const[bx,by]=boatCenter(sl,b);c.save();c.translate(bx,by);c.rotate(sl.dir);drawBoatTop(c,b,{px:s,t:T,people:s>5.5});c.restore();if(oc.mine)moored.push({b,x:bx,y:by,dir:sl.dir})}
  const[sx,sy]=toS(...boatCenter(sl,b));
  if(oc.mine)mineList.push({b,sx,sy,sl,ext:(Math.abs(Math.sin(sl.dir))*b.len/2+Math.abs(Math.cos(sl.dir))*b.len*KINDS[b.kind].beam/2)*s});else labels.push({sx,sy,txt:oc.owner?oc.owner.nick:'',sub:b.name,live:oc.live,npc:oc.npc,away});
 }
 c.restore();
 // iskele harfleri
 if(s>.45){c.font='900 11px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';for(const p of L.piers){const[x,y]=toS(L.x0-7,p.y);c.fillStyle='#073b4c';c.beginPath();c.arc(x,y,9,0,7);c.fill();c.fillStyle='#fff';c.fillText(p.id,x,y+.5)}const[x,y]=toS(L.Wb+7,8);c.fillStyle='#073b4c';c.beginPath();c.arc(x,y,9,0,7);c.fill();c.fillStyle='#fff';c.fillText('R',x,y+.5);if(L.xn){const[x2,y2]=toS(L.Wb+14+SLOT.XXL.w/2+1,-16);c.fillStyle='#8a5cf0';c.beginPath();c.arc(x2,y2,9,0,7);c.fill();c.fillStyle='#fff';c.fillText('G',x2,y2+.5)}}
 if(s>1.05){c.font='800 10px Nunito,sans-serif';c.textAlign='center';for(const z of L.biz){if(z.fixed)continue;const[x,y]=toS(z.x+z.w/2,z.y+z.h-1);if(x<-60||x>W+60||y<-20||y>H+40)continue;const inf=bizOf(V.mid,z.id);const t=inf.empty?(z.plot?'Arsa · kur':'Boş arsa · tesis kur'):inf.name;const w=Math.min(c.measureText(t).width+10,z.w*s);c.fillStyle='rgba(255,255,255,.92)';rr(c,x-w/2,y-15,w,14,7);c.fill();c.fillStyle='#0d2b3a';c.fillText(t,x,y-7.5,w-6)}}
 return{labels,mine:mineList,moored};
}
function drawMarinaDyn(T,ox,oy){
 const c=cx,s=V.cam.s,L=lay(V.mid,V.sec),lw=1/s,pk=V.pick?boatById(V.pick):tutPick();
 const st=LC.st||{labels:[],mine:[],moored:[]};
 c.save();c.translate(W/2,H/2);c.scale(s,s);c.translate(-V.cam.x,-V.cam.y);
 const[vx0,vy0]=toW(0,0),[vx1,vy1]=toW(W,H);
 {const RG=roadGeom(L);
  const v=13,gap=95,m=carRoute(L,RG),g=pedNet(L),ofs=0;
  {const n=Math.floor(m.len/gap);for(let i=0;i<n;i++){const d=((T*v+i*gap)%m.len+m.len)%m.len,[x,y,a]=atDist(m,d);
    if(x<vx0-12||x>vx1+12||y<vy0-12||y>vy1+12)continue;c.save();c.translate(x,y);c.rotate(a);drawCar(c,0,0,4.2,CLOTH[(i*5+(ofs?3:0))%CLOTH.length],1);c.restore()}}
  drawOverpass(c,L,RG,g);
 }
 drawPeds(c,L,T,s,vx0,vy0,vx1,vy1);
 const e0=L.pierEnd+4,e1=L.pierEnd+40,bw=14;
 const blink=Math.sin(T*3)>0;c.fillStyle=blink?'#ff3b30':'#7a1d18';c.beginPath();c.arc(e0,L.Hb+7,3,0,7);c.fill();c.fillStyle=blink?'#7a1d18':'#34c759';c.fillStyle=!blink?'#34c759':'#1b5e20';c.beginPath();c.arc(e1,L.Hb+7,3,0,7);c.fill();
 if(pk)for(const sl of L.slots){const cxw=sl.x+Math.cos(sl.dir)*sl.len/2,cyw=sl.y+Math.sin(sl.dir)*sl.len/2,r=sl.len*.6;if(cxw+r<vx0||cxw-r>vx1||cyw+r<vy0||cyw-r>vy1)continue;if(occupant(V.mid,V.sec,sl)||!slotFits(sl.cls,pk.len))continue;c.save();c.translate(sl.x,sl.y);c.rotate(sl.dir);const tg=true,pa=.5+.5*Math.sin(T*5);c.fillStyle=`rgba(40,230,150,${tg?.3+.45*pa:.35+.25*Math.sin(T*4)})`;rr(c,.8,-sl.w/2+.4,sl.len-1.2,sl.w-.8,sl.w*.25);c.fill();if(tg){c.strokeStyle=`rgba(0,200,110,${.6+.4*pa})`;c.lineWidth=Math.max(lw*2.2,.35);c.stroke()}c.restore()}
 for(const m of st.moored){if(m.x<vx0-80||m.x>vx1+80||m.y<vy0-80||m.y>vy1+80)continue;c.save();c.translate(m.x,m.y);c.rotate(m.dir);mineBox(c,m.b,s,T);c.restore()}
 const labels=st.labels.map(l=>Object.assign({},l,{sx:l.sx+ox,sy:l.sy+oy})),mineList=st.mine.map(l=>Object.assign({},l,{sx:l.sx+ox,sy:l.sy+oy})),animIds=new Set(V.anims.map(a=>a.id));
 const cr=cruisers(V.mid),lanes=laneLayout(L,cr);
 cr.forEach((o,i)=>{const b=o.b;if(o.away||animIds.has(b.id))return;const[x,y,an]=lanePos(lanes[i],b,T);
  if(x<vx0-b.len||x>vx1+b.len||y<vy0-b.len||y>vy1+b.len)return;
  const bx=x-Math.cos(an)*b.len*.5,by=y-Math.sin(an)*b.len*.5,wl=b.len*.7;c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=Math.max(lw,.4);c.beginPath();c.moveTo(bx,by);c.lineTo(bx-Math.cos(an-.28)*wl,by-Math.sin(an-.28)*wl);c.moveTo(bx,by);c.lineTo(bx-Math.cos(an+.28)*wl,by-Math.sin(an+.28)*wl);c.stroke();
  c.save();c.translate(x,y);c.rotate(an);drawBoatTop(c,b,{px:s,t:T,people:s>5.5});if(o.mine)mineBox(c,b,s,T);c.restore();
  const[sx,sy]=toS(x,y);
  if(o.mine){mineList.push({b,sx,sy,cruise:1,ext:(Math.abs(Math.sin(an))*b.len/2+Math.abs(Math.cos(an))*b.len*KINDS[b.kind].beam/2)*s});
   if(V.follow&&V.follow.id===b.id&&!V.anim&&!G){if(performance.now()<V.follow.until){const tc=camFor(x,y,V.cam.s);V.cam.x+=(tc.x-V.cam.x)*.12;V.cam.y+=(tc.y-V.cam.y)*.12}else V.follow=null}}
  else{const key='c:'+V.mid+':'+o.owner.uid+':'+b.id;OB[key]={b,owner:o.owner,loc:null,live:true};labels.push({sx,sy,txt:o.owner.nick,sub:b.name,live:true});
   V.hits.push({x:sx,y:sy,r:Math.max(16,b.len*s*.5),fn:()=>{DV='auto';openSheet(sBoat,[{key}],{size:'full'})}})}});
 for(const a of V.anims){if(a.mid!==V.mid||a.sec!==V.sec)continue;const b=boatById(a.id);if(!b)continue;let k=(performance.now()-a.t0)/a.ms;if(k>=1)continue;if(a.dir==='in')k=1-k;const ee=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const[x,y,ang]=along(a.path,ee);c.save();c.translate(x,y);c.rotate(a.dir==='in'?ang+Math.PI:ang);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=Math.max(lw,.4);c.beginPath();c.moveTo(-b.len*.5,0);c.lineTo(-b.len*.5-b.len*.5,-b.len*.18);c.moveTo(-b.len*.5,0);c.lineTo(-b.len*.5-b.len*.5,b.len*.18);if(a.dir!=='in')c.stroke();drawBoatTop(c,b,{px:s,t:T});c.restore()}
 {const n0=V.anims.length;V.anims=V.anims.filter(a=>performance.now()-a.t0<a.ms);if(V.anims.length!==n0)LC.inval=true}
 c.restore();
 // etiketler (çakışma kontrolüyle)
 const grid=new Set(),cell=(x,y)=>Math.floor(x/26)+':'+Math.floor(y/16);
 /* gerçek dikdörtgen çakışması: kaydırırken etiketler yer değiştirip zıplamasın */const rects=[],hit=(x,y,w,h)=>rects.some(q=>q.l<x+w/2+2&&q.r>x-w/2-2&&q.t<y+h+1&&q.b>y-1),put=(x,y,w,h,force)=>{if(!force&&hit(x,y,w,h))return false;rects.push({l:x-w/2,r:x+w/2,t:y,b:y+h});return true};
 c.textAlign='center';c.textBaseline='middle';
 const ins=inset(),vb=H-ins.b,vr=W-ins.r;
 for(const m of mineList){if(m.sx<-20||m.sx>vr+20||m.sy<50||m.sy>vb+20)continue;const pr=Math.max(8,m.ext+4);
  const nm=(m.b.cust&&m.b.cust.e?m.b.cust.e+' ':'')+m.b.name,ready=m.b.trip&&now()>=m.b.trip.end;
  if(m.b.trip&&!m.cruise){/* seferdeki tekne: boş iskele yerinin ortasında tek, sabit kart (isim + kalan süre) */
   c.font='900 12px Nunito,sans-serif';const w1=c.measureText('★ '+nm).width;c.font='800 11px Nunito,sans-serif';const tt=ready?'Kazanç hazır!':'⏱ '+cd((m.b.trip.end-now())/1000),w=Math.max(w1,c.measureText(tt).width)+16,h=34;let y=m.sy-h/2;
   /* sabit sıra: ortası, üstü, altı — kaydırınca değişmez */for(const dy of [0,-(h+6),h+6])if(!hit(m.sx,m.sy-h/2+dy,w,h)){y=m.sy-h/2+dy;break}
   if(put(m.sx,y,w,h)){c.fillStyle='rgba(7,59,76,.92)';rr(c,m.sx-w/2,y,w,h,10);c.fill();c.strokeStyle='#ffc83d';c.lineWidth=1.5;c.stroke();
    c.font='900 12px Nunito,sans-serif';c.fillStyle='#ffc83d';c.fillText('★ '+nm,m.sx,y+11);c.font='800 11px Nunito,sans-serif';c.fillStyle=ready?'#7dffb2':'#ffffff';c.fillText(tt,m.sx,y+24.5)}
   else{/* uzaktan bakınca yer dar: sadece küçük süre rozeti, o da sığmazsa hiç */c.font='800 10px Nunito,sans-serif';const t2=ready?'₺':cd((m.b.trip.end-now())/1000),w3=c.measureText(t2).width+10;if(put(m.sx,m.sy-8,w3,16)){c.fillStyle='rgba(7,59,76,.92)';rr(c,m.sx-w3/2,m.sy-8,w3,16,8);c.fill();c.fillStyle=ready?'#7dffb2':'#fff';c.fillText(t2,m.sx,m.sy+.5)}}
   V.hits.push({x:m.sx,y:m.sy,r:Math.max(20,w/2),fn:()=>ready?collect(m.b.id):openBoat(m.b.id)});
   if(ready){const by=y-16-Math.abs(Math.sin(T*3))*4;coin(c,m.sx,by,12);V.hits.push({x:m.sx,y:by,r:20,fn:()=>collect(m.b.id)})}
   continue}
  c.font='900 12px Nunito,sans-serif';const t='★ '+nm+(m.cruise?' · açıkta':''),w=c.measureText(t).width+14;
  let y=m.sy-pr-14;if(hit(m.sx,y-9,w,18)&&!hit(m.sx,m.sy+pr+14-9,w,18))y=m.sy+pr+14;put(m.sx,y-9,w,18,true);
  c.fillStyle='#ffc83d';rr(c,m.sx-w/2,y-9,w,18,9);c.fill();c.fillStyle='#3d2a00';c.fillText(t,m.sx,y+.5);
  V.hits.push({x:m.sx,y:m.sy,r:Math.max(18,Math.min(pr,60)),fn:()=>openBoat(m.b.id)});
  if(ready){const by=m.sy-pr-36-Math.abs(Math.sin(T*3))*5;coin(c,m.sx,by,13);V.hits.push({x:m.sx,y:by,r:20,fn:()=>collect(m.b.id)})}
  else if(m.b.trip){c.font='800 11px Nunito,sans-serif';const tt='Seferde '+cd((m.b.trip.end-now())/1000),w2=c.measureText(tt).width+12;c.fillStyle='rgba(7,59,76,.9)';rr(c,m.sx-w2/2,m.sy+pr+4,w2,17,8);c.fill();c.fillStyle='#fff';c.fillText(tt,m.sx,m.sy+pr+13)}}
 if(V.hl&&V.hlUntil>now()){const m=mineList.find(q=>q.b.id===V.hl);if(m){const k=1-(V.hlUntil-now())/3200;c.strokeStyle=`rgba(255,93,79,${1-k})`;c.lineWidth=4;c.beginPath();c.arc(m.sx,m.sy,20+k*80,0,7);c.stroke()}}
 const lblMin=1.5,npcMin=3;
 labels.sort((a,b)=>(b.live?1:0)-(a.live?1:0));let nl=0;
 for(const l of labels){if(nl>160)break;if(l.npc&&s<npcMin)continue;if(!l.npc&&s<lblMin)continue;if(l.sx<0||l.sx>vr||l.sy<44||l.sy>vb)continue;c.font='800 11px Nunito,sans-serif';const two=s>7;const t=l.txt,w=Math.max(c.measureText(t).width,two?c.measureText(l.sub).width:0)+12,h=two?30:17,y=l.sy-h-6;if(!put(l.sx,y,w,h))continue;nl++;
  c.fillStyle=l.live?'#ffffff':'rgba(255,255,255,.82)';rr(c,l.sx-w/2,y,w,h,8);c.fill();if(l.live){c.strokeStyle='#ff5d4f';c.lineWidth=1.5;c.stroke()}c.fillStyle='#0d2b3a';c.fillText(t,l.sx,y+8.5);if(two){c.font='700 10px Nunito,sans-serif';c.fillStyle='#5e7a88';c.fillText(l.sub,l.sx,y+21)}}
 // ekran dışı teknelerim
 for(const m of mineList){if(m.sx>=-10&&m.sx<=vr+10&&m.sy>=50&&m.sy<=vb+10)continue;const cxs=vr/2,cys=(50+vb)/2,dx=m.sx-cxs,dy=m.sy-cys,k=Math.min((vr/2-30)/Math.abs(dx||1e-6),((vb-50)/2-30)/Math.abs(dy||1e-6));const x=cxs+dx*k,y=cys+dy*k,a=Math.atan2(dy,dx);
  c.fillStyle='#ff5d4f';c.beginPath();c.arc(x,y,16,0,7);c.fill();c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#fff';c.beginPath();c.moveTo(9,0);c.lineTo(-4,-6);c.lineTo(-4,6);c.fill();c.restore();
  c.font='800 10px Nunito,sans-serif';const t=m.b.name,w=c.measureText(t).width+10;const ly=y+(y>cys?-28:22);c.fillStyle='rgba(255,255,255,.95)';rr(c,x-w/2,ly-8,w,16,8);c.fill();c.fillStyle='#0d2b3a';c.fillText(t,x,ly);V.hits.push({x,y,r:22,fn:()=>focusBoat(m.b.id)})}
}
/* ================= DOKUNMA ================= */
function onTap(x,y){
 for(let i=V.hits.length-1;i>=0;i--){const h=V.hits[i];if(Math.hypot(h.x-x,h.y-y)<=h.r){h.fn();return}}
 if(V.mode!=='marina')return;
 const[wx,wy]=toW(x,y),L=lay(V.mid,V.sec),s=V.cam.s,pk=V.pick?boatById(V.pick):null;
 let best=null;
 for(const sl of L.slots){const dx=wx-sl.x,dy=wy-sl.y;if(Math.abs(dx)>sl.len+8&&Math.abs(dy)>sl.len+8)continue;const u=dx*Math.cos(sl.dir)+dy*Math.sin(sl.dir),v=-dx*Math.sin(sl.dir)+dy*Math.cos(sl.dir);const sw=Math.max(sl.w/2,7/s);if(u>=-2/s&&u<=sl.len+2/s&&Math.abs(v)<=sw){const d=Math.abs(v);if(!best||d<best.d)best={sl,d}}}
 if(best){const sl=best.sl,oc=occupant(V.mid,V.sec,sl);
  if(pk){if(!oc&&slotFits(sl.cls,pk.len))return openSheet(sConfirm,[pk.id,V.mid,V.sec,sl.id]);if(!oc)return toast(`${pk.name}: ${slotWhy(sl.cls,pk.len)}. ${SLOT[slotClassFor(pk.len)].label} yerlerden birini seç.`);return toast('Bu yer dolu, yeşil yanan boş bir yer seç.')}
  if(oc){if(oc.mine)return openBoat(oc.boat.id);const key=V.mid+'#'+V.sec+'#'+sl.id;OB[key]={b:oc.boat,owner:oc.owner,loc:{mid:V.mid,sec:V.sec,slot:sl.id},live:oc.live,npc:oc.npc};DV='auto';return openSheet(sBoat,[{key}],{push:topSheet()==='marina',size:'full'})}
  return openSheet(sSlot,[V.mid,V.sec,sl.id],{push:topSheet()==='marina'})}
 for(const z of L.biz){if(wx>=z.x&&wx<=z.x+z.w&&wy>=z.y&&wy<=z.y+z.h){const inf=bizOf(V.mid,z.id);return inf.empty?openSheet(sLot,[V.mid,z.id],{push:true}):openSheet(sBiz,[V.mid,z.id],{push:topSheet()==='marina'})}}
}

/* ================= GÖRÜNÜM GEÇİŞLERİ ================= */
function enterMarina(mid,sec,keepSheet){
 if(S&&V.mid!==mid)task('visit');
 if(V.mode==='map')V.mapCam=Object.assign({},V.cam);
 V.mode='marina';V.mid=mid;V.sec=sec||1;V.anim=null;
 const L=lay(mid,V.sec),l=limits();V.cam={x:L.Wb/2,y:L.Hb/2,s:l.fit};
 const c=camFor(L.Wb/2+(innerWidth>=900?0:0),L.Hb/2+20,l.fit);V.cam=c;clampCam();
 if(Net.subs.mid!==mid){Net.subs.mid=mid;subMarina(mid)}
 uiMode();if(!keepSheet&&!V.pick)openSheet(sMarina,[mid]);dirty=true;
}
function exitMarina(){V.mode='map';V.pick=null;$('#pickBar').hidden=true;if(V.mapCam)V.cam=V.mapCam;else{const m=MARINA[V.mid];V.cam={x:m.pos[0],y:m.pos[1],s:8}}clampCam();if(topSheet()==='marina'||topSheet()==='confirm')closeSheet();uiMode();dirty=true}
function setSection(n){V.sec=n;const L=lay(V.mid,n),l=limits();V.cam=camFor(L.Wb/2,L.Hb/2+20,l.fit);clampCam();uiMode();if(topSheet()==='marina')renderSheet();dirty=true}
function uiMode(){const mar=V.mode==='marina';$('#crumb').hidden=!mar;$('#searchBox').hidden=mar;$('#secs').hidden=!mar;
 if(mar){const m=MARINA[V.mid],SC=secCount(V.mid);$('#crumbT').textContent=m.name;$('#crumbS').innerHTML=stars(m.tier)+' · Bölüm '+V.sec+'/'+SC;
  let h='';for(let i=1;i<=SC;i++){const n=S?S.boats.filter(b=>b.loc&&b.loc.mid===V.mid&&b.loc.sec===i).length:0;h+=`<button class="sc${i===V.sec?' on':''}" data-a="sec" data-n="${i}">Bölüm ${i}${n?` <i>${n}</i>`:''}</button>`}$('#secs').innerHTML=h;const on=$('#secs .on');if(on)on.scrollIntoView({block:'nearest',inline:'center'})}}
function focusBoat(id){const b=boatById(id);if(!b)return;
 if(!b.loc){if(V.mode!=='marina'||V.mid!==b.home)enterMarina(b.home,1,true);const p=cruisePos(b);if(p)flyTo(p[0],p[1],clamp(95/b.len,3,8));V.follow={id:b.id,until:performance.now()+6000}}
 else{if(V.mode!=='marina'||V.mid!==b.loc.mid||V.sec!==b.loc.sec)enterMarina(b.loc.mid,b.loc.sec,true);const L=lay(b.loc.mid,b.loc.sec),sl=L.byId[b.loc.slot];if(sl){const[x,y]=boatCenter(sl,b);flyTo(x,y,clamp(52/b.len,2,6.5))}}
 V.hl=id;V.hlUntil=now()+3200;dirty=true}
const SDOT={moor:'#14a874',ready:'#ffc83d',trip:'#2f8fe0',anchor:'#8aa0aa'};
function closeFind(){const e=$('#findList');if(e&&!e.hidden){e.hidden=true;e.innerHTML='';if(S)showHint()}}
function toggleFind(){if(!S)return;const e=$('#findList');if(!e)return;
 if(!e.hidden){closeFind();showHint();return}
 const rank={ready:0,trip:1,moor:2,anchor:3};
 const rows=S.boats.slice().sort((a,b)=>(rank[statusOf(a).k]-rank[statusOf(b).k])||(b.len-a.len));
 e.innerHTML=rows.map(b=>{const st=statusOf(b);const sub=st.k==='trip'?'Seferde · <span data-fe="'+b.trip.end+'">'+cd((b.trip.end-now())/1000)+'</span>':esc(st.k==='ready'?'Kazanç hazır · '+money(b.trip.reward):st.k==='moor'?MARINA[b.loc.mid].short:'Açıkta · '+MARINA[b.home].short);
  return`<button class="fchip" data-a="goboat" data-b="${b.id}"><i class="fdot" style="background:${SDOT[st.k]}"></i><span><b>${esc(b.name)}</b><small>${sub} · ${b.len} m</small></span></button>`}).join('');
 e.hidden=false;$('#hint').hidden=true}
function goBoat(id){closeFind();const b=boatById(id);if(!b)return;
 if(b.trip&&now()<b.trip.end){if(V.mode==='marina')exitMarina();const m=MARINA[b.loc?b.loc.mid:b.home];flyTo(m.pos[0],m.pos[1],6);toast(`${b.name} seferde · ${cd((b.trip.end-now())/1000)} sonra döner`);return}
 focusBoat(b.id);toast(`${b.name} · ${statusOf(b).t}`)}

/* ================= AKSİYONLAR ================= */
let OB={},NICKP='',YAW=-.42,YAWH=true,YDRAG=false,YLAST=0,YTT=0;
const dvOf=b=>DV==='auto'?'3d':DV;let DT={},DV='auto',YT='pazar',LBT='chat',SOCT='chat',showNpc=false;
const D={kind:'motoryat',len:18,decks:2,color:'#ffffff',eng:'std',amen:['havuz','bar'],name:''};
function openBoat(id,tab){DV='auto';if(tab)DT[id]=tab;openSheet(sBoat,[{id}],{push:!!topSheet()&&topSheet()!=='boat',size:'full'})}
function sendTrip(id,tid,quiet){const b=boatById(id);if(!b||b.trip)return;if(needCap(b)){DT[b.id]='pers';refreshSheet();return toast(crewMissing(b)==='makinist'?'30 m ve üstü yatlar makinist olmadan kullanılamaz. Önce makinist işe al.':'Kaptan olmadan yat kullanılamaz. Önce kaptan işe al.')}if(needHeli(b)){DT[b.id]='akt';refreshSheet();return toast('Helikopter pistli yatlar helikoptersiz sefere çıkamaz.')}const tr=tripsOf(b).find(t=>t.id===tid);if(!tr)return;if(condOf(b)<15)return toast('Kondisyon çok düşük, önce bakım yaptır');const d=tripDur(b,tr),pay=tripPay(b,tr);wearBoat(b,tr.wear);b.trip={id:tr.id,name:tr.name,start:now(),end:now()+d*1000,reward:pay};S.stats.trips++;if(S.tut===0)S.tut=1;task('trip');
 b.autoTrip=tr.id;animBoat(b,'out');syncSlot(b);mark();if(!quiet)toast(`${b.name} ${tr.name.toLowerCase()} için yola çıktı · ${dl(d)}`);refreshSheet()}
const hasCap=b=>(b.staff||[]).includes('kaptan');
function autoTrips(){if(!S)return;for(const b of S.boats){if(!b.auto||!hasCap(b)||needHeli(b))continue;if(b.trip&&now()>=b.trip.end)collect(b.id,true);if(!b.trip&&condOf(b)>=20){const tr=tripsOf(b).find(t=>t.id===b.autoTrip)||tripsOf(b)[0];sendTrip(b.id,tr.id,true)}}}
function animBoat(b,dir){if(V.mode!=='marina')return;let path=null;if(b.loc&&b.loc.mid===V.mid&&b.loc.sec===V.sec){const L=lay(V.mid,V.sec),sl=L.byId[b.loc.slot];if(sl)path=exitPath(L,sl,b)}else if(!b.loc&&b.home===V.mid){const L=lay(V.mid,V.sec),list=cruisers(V.mid),i=list.findIndex(o=>o.b.id===b.id);if(i>=0){const p=lanePos(laneLayout(L,list)[i],b,performance.now()/1000);path=[[p[0],p[1]],[p[0]+30,p[1]+60],[p[0]+40,L.Hb+420]]}}
 if(path){V.anims.push({id:b.id,path,dir,t0:performance.now(),ms:dir==='in'?3000:4200,mid:V.mid,sec:V.sec});LC.inval=true}}
function collect(id,quiet){const b=boatById(id);if(!b||!b.trip||now()<b.trip.end)return 0;const r=b.trip.reward;S.cash+=r;S.stats.earned+=r;b.trip=null;task('collect');if(S.tut===1)S.tut=2;animBoat(b,'in');syncSlot(b);if(!quiet){floatTxt('+'+money(r));toast(`${b.name} döndü: ${money(r)} kazandın`)}mark();refreshSheet();return r}
function collectAll(){let t=0;for(const b of S.boats)t+=collect(b.id,true)||0;if(t){floatTxt('+'+money(t));toast(`Toplam ${money(t)} toplandı`)}}
function collectAt(mid){let t=0;for(const b of S.boats)if((b.loc?b.loc.mid:b.home)===mid)t+=collect(b.id,true)||0;if(t){floatTxt('+'+money(t));toast(`${MARINA[mid].short}: ${money(t)} toplandı`)}}
function rushCost(b){if(!b.trip)return 0;const g=Math.max(1,Math.ceil((b.trip.end-now())/60000));if(b.trip.id==='acik'){if(!S.freeRush)return 0;if((S.rushN||0)<5)return Math.min(g,14)}return g}
function rush(id){const b=boatById(id);if(!b||!b.trip)return;const g=rushCost(b);if(S.gems<g)return gemShort(g);S.gems-=g;if(b.trip.id==='acik'&&!S.freeRush){S.freeRush=1;toast('İlk açık deniz avın bizden hediye!')}else if(b.trip.id==='acik'&&g<=14&&(S.rushN||0)<5){S.rushN=(S.rushN||0)+1;toast(S.rushN<5?`İndirimli açık deniz hızlandırma · ${5-S.rushN} hakkın kaldı`:'İndirimli hızlandırma hakların bitti; artık dakika başına 1 elmas')}b.trip.end=now();mark();collect(id)}
/* ---- reklam izle → bir teknenin seferini bitir. Mağaza sürümünde window.YachtAds.showRewarded() (AdMob vb.) çağrılır; web'de test reklamı gösterilir ---- */
const AD_DAY=15;
function adLeft(){return S.adD===dayKey()?Math.max(0,AD_DAY-(S.adN||0)):AD_DAY}
function adShow(){if(window.YachtAds&&window.YachtAds.showRewarded)return Promise.resolve(window.YachtAds.showRewarded()).then(r=>!!(r===true||(r&&r.ok)||(r&&r.rewarded))).catch(()=>false);
 return new Promise(res=>{let n=15,done=false;modal(`<h2>📺 Reklam</h2><div class="adbox"><b>Test reklamı</b><small>Mağaza sürümünde burada gerçek reklam oynar.</small><div class="adn" id="adN">15</div></div><div class="row end" style="margin-top:12px"><button class="btn alt" id="adX">Vazgeç</button></div>`);
  const fin=ok=>{if(done)return;done=true;clearInterval(iv);closeModal();res(ok)};const x=$('#adX');if(x)x.onclick=()=>fin(false);
  const iv=setInterval(()=>{n--;const e=$('#adN');if(!e)return fin(false);e.textContent=n;if(n<=0)fin(true)},1000)})}
let adBusy=false;
async function adRush(id){const b=boatById(id);if(!b||!b.trip||adBusy)return;if(!adLeft())return toast('Bugünkü reklam hakların bitti, yarın yenilenir');adBusy=true;
 const ok=await adShow();adBusy=false;const c=boatById(id);if(!ok)return toast('Reklam tamamlanmadı, sefer devam ediyor');if(!c||!c.trip)return;
 if(S.adD!==dayKey()){S.adD=dayKey();S.adN=0}S.adN=(S.adN||0)+1;c.trip.end=now();mark();collect(id);toast(`📺 ${c.name} seferi bitti · bugün ${adLeft()} reklam hakkın kaldı`)}
/* ---- uygulama içi satın alma: mağaza sürümünde window.YachtStore.buy(sku) (App Store / Google Play) ödemeyi alır; web'de ödeme alınmaz ---- */
const SKU={uvip30:{uvip:30},g80:{n:80},g500:{n:500},g1200:{n:1200},g3000:{n:3000},vip30:{vip:30},spd3:{spd:3},spd7:{spd:7},spd30:{spd:30}};
const storeOn=()=>!!(window.YachtStore&&window.YachtStore.buy);
let payBusy=false;
function skuInfo(sku){const P=SKU[sku];if(!P)return null;if(P.uvip)return{n:'ULTRA VIP · 30 gün',p:'₺1.199'};if(P.vip)return{n:'YACHT VIP · 30 gün',p:'₺399'};if(P.spd){const x=SPEED_PACKS.find(z=>z[0]===P.spd);return{n:'Hızlı Kaptan · '+P.spd+' gün',p:x?x[1]:''}}if(P.n){const x=PACKS.find(z=>z[0]===P.n);return{n:P.n+' elmas',p:x?x[1]:''}}return null}
function payAsk(sku){const I=skuInfo(sku);if(!I)return;const lp=window.YachtStore&&window.YachtStore.price&&window.YachtStore.price(sku);if(lp)I.p=lp;confirmFn=()=>payBuy(sku);modal(`<h2>Satın alma onayı</h2><div class="card" style="text-align:center"><b style="font-size:19px">${esc(I.n)}</b><div style="font:900 28px 'Baloo 2',sans-serif;margin-top:6px">${esc(I.p)}</div></div><p>Bu ürünü satın almayı onaylıyor musun?</p><p class="muted" style="font-size:13px">Ödeme App Store veya Google Play üzerinden alınır. Otomatik yenilenmez.</p><div class="row end"><button class="btn alt" data-a="mclose">Vazgeç</button><button class="btn gold" data-a="mok">Onaylıyorum</button></div>`)}
async function payBuy(sku){const P=SKU[sku];if(!P||payBusy)return;
 if(!storeOn())return modal(`<h2>Satın alma</h2><p>Satın alma, oyunun <b>App Store</b> ve <b>Google Play</b> sürümünde açık. Ödeme Apple veya Google üzerinden güvenle alınır.</p><p class="muted">Web sürümünde gerçek parayla satın alma yapılmaz.</p><div class="row end"><button class="btn" data-a="mclose">Tamam</button></div>`);
 payBusy=true;let ok=false;try{const r=await window.YachtStore.buy(sku);ok=!!(r===true||(r&&r.ok))}catch(e){ok=false}payBusy=false;
 if(!ok)return toast('Satın alma tamamlanmadı, ücret alınmadı');
 if(P.n){S.gems+=P.n;floatTxt('+'+P.n+' elmas');toast(`💎 ${P.n} elmas eklendi. Teşekkürler!`)}
 if(P.uvip){S.uvip=Math.max(now(),S.uvip||0)+P.uvip*864e5;for(const b of S.boats)if(b.loc)syncSlot(b);floatTxt('ULTRA VIP!');toast('👑 Ultra VIP 30 gün aktif. Otomatik seferi açık teknelerin sen yokken de çalışır. Teşekkürler!')}
 if(P.vip){S.vip=Math.max(now(),S.vip||0)+P.vip*864e5;for(const b of S.boats)if(b.loc)syncSlot(b);floatTxt('VIP!');toast('👑 VIP 30 gün aktif. Teşekkürler!')}
 if(P.spd){S.speedUntil=Math.max(now(),S.speedUntil||0)+P.spd*864e5;toast(`⚡ Hızlı Kaptan ${P.spd} gün aktif. Teşekkürler!`)}
 S.paid=(S.paid||0)+1;mark();publish();refreshSheet()}
function spend(n,what){if(S.cash<n){toast(`Yetersiz bakiye: ${what} için ${money(n-S.cash)} daha lazım`);return false}S.cash-=n;return true}
function gemShort(g){toast(`${g} elmas gerekiyor`);openSheet(sShop,[],{push:true,size:'full'})}
function startMoor(id){const b=boatById(id);if(!b)return;openSheet(sMoorList,[id],{push:true})}
function pickIn(id,mid){const b=boatById(id);if(!b)return;const lk=marinaLocked(mid,b.len,totalFame());if(lk)return toast(MARINA[mid].name+' kilitli · '+lk);V.pick=id;closeSheet();$('#hint').hidden=true;enterMarina(mid,bestSection(mid,b),true);
 $('#pickBar').hidden=false;$('#pickTxt').innerHTML=`<b>${esc(b.name)}</b> için yer seç · ${money(berthPrice(mid,b.len))}`;dirty=true;toast('Yeşil yanan boş yerlerden birine dokun')}
function bestSection(mid,b){const n=secCount(mid);for(const o of S.boats){if(o!==b&&o.loc&&o.loc.mid===mid&&freeSlot(mid,o.loc.sec,b))return o.loc.sec}for(let s=1;s<=n;s++){if(freeSlot(mid,s,b))return s}return 1}
function slotWhy(cls,len){const a=SLOT_ORDER.indexOf(cls),k=SLOT_ORDER.indexOf(slotClassFor(len));return a<k?`${len} m · sığmaz`:a>k?`Bu yer ${SLOT[cls].label.toLowerCase()} tekneler için`:''}
function freeSlot(mid,sec,b){const L=lay(mid,sec);let best=null;for(const sl of L.slots){if(!slotFits(sl.cls,b.len)||occupant(mid,sec,sl))continue;if(!best||SLOT_ORDER.indexOf(sl.cls)<SLOT_ORDER.indexOf(best.cls))best=sl;if(best.cls===slotClassFor(b.len))break}return best}
function pickAuto(){const b=boatById(V.pick);if(!b)return;let sl=freeSlot(V.mid,V.sec,b),sec=V.sec;if(!sl){const n=secCount(V.mid);for(let s=1;s<=n;s++){sl=freeSlot(V.mid,s,b);if(sl){sec=s;break}}}if(!sl)return toast('Bu marinada uygun boş yer kalmadı');if(sec!==V.sec)setSection(sec);const[x,y]=boatCenter(sl,b);flyTo(x,y,clamp(52/b.len,2,6.5));openSheet(sConfirm,[b.id,V.mid,sec,sl.id])}
function tutLock(mid){return tutActive()&&MARINA[mid].tier>2?'İlk teknen için 1-2 yıldızlı ucuz marinalar':''}
const MB={busy:0,t:0};
async function doMoor(id,mid,sec,slot){if(MB.busy||now()-MB.t<1200)return;MB.busy=1;try{const b0=boatById(id);if(b0&&b0.loc&&b0.loc.mid===mid&&b0.loc.sec===sec&&b0.loc.slot===slot)return;await doMoor0(id,mid,sec,slot);const b1=boatById(id);if(b1&&b1.loc&&topSheet()==='slot')closeSheet()}finally{MB.busy=0;MB.t=now()}}
async function doMoor0(id,mid,sec,slot){const b=boatById(id);if(!b)return;const tl=tutLock(mid);if(tl)return toast(tl+' seçilebilir');const lk=marinaLocked(mid,b.len,totalFame());if(lk)return toast(MARINA[mid].name+' kilitli · '+lk);const L=lay(mid,sec),sl=L.byId[slot];if(!sl)return;if(!slotFits(sl.cls,b.len))return toast(`${b.name}: ${slotWhy(sl.cls,b.len)}`);if(occupant(mid,sec,sl))return toast('Bu yer az önce doldu, başka bir yer seç');const price=berthPrice(mid,b.len);if(S.cash<price)return toast(`Yetersiz bakiye: ${money(price-S.cash)} daha lazım`);
 const old=b.loc;const loc={mid,sec,slot,price};const tmp=Object.assign({},b,{loc});
 const ok=await claimDoc(`marinas/${mid}/slots/${sec}-${slot}`,()=>slotDoc(tmp));if(!ok)return toast('Başka bir kaptan bu yeri az önce aldı');task('moor');
 S.cash-=price;if(old){S.cash+=Math.round((old.price||0)*.5);releaseSlot(old)}b.loc=loc;b.home=mid;if(S.tut<3)S.tut=3;reindex();V.pick=null;$('#pickBar').hidden=true;closeSheet();uiMode();mark();focusBoat(b.id);toast(`${b.name} ${MARINA[mid].short}'a bağlandı`);floatTxt('−'+money(price))}
function unmoor(id){const b=boatById(id);if(!b||!b.loc)return;confirmBox(`${b.name} iskeleden ayrılsın mı? Yer bedelinin yarısı (${money((b.loc.price||0)*.5)}) iade edilir ve pasif gelir durur.`,'Ayrıl',()=>{S.cash+=Math.round((b.loc.price||0)*.5);releaseSlot(b.loc);b.home=b.loc.mid;b.loc=null;reindex();mark();refreshSheet();uiMode()})}
function sellBoat(id){const b=boatById(id);if(!b)return;if(S.boats.length<=1)return toast('Son tekneni satamazsın');const v=Math.round(boatValue(b)+(b.loc?(b.loc.price||0)*.5:0));confirmBox(`${b.name} ${money(v)} karşılığında satılsın mı? Bu geri alınamaz.`,'Sat',()=>{if(b.loc)releaseSlot(b.loc);S.boats=S.boats.filter(x=>x!==b);S.cash+=v;reindex();closeSheet();mark();toast(`${b.name} satıldı: ${money(v)}`)})}
function upgrade(id,k){const b=boatById(id);if(!b||(b.up[k]||0)>=5)return;const c=upCost(b,k);if(!spend(c,'geliştirme'))return;if(!b.p0)b.p0=Math.round(baseP(b));b.up[k]=(b.up[k]||0)+1;task('up');b.paid=(b.paid||0)+c*UP_VAL;syncSlot(b);mark();refreshSheet();toast(k==='motor'?`Motor güçlendi: ${num(totalHp(b))} HP`:'Ekipman geliştirildi')}
function addAmen(id,a){const b=boatById(id);if(!b||!amenOk(b.kind,a)||(b.amen.includes(a)&&!amenMulti(b,a)))return;const A=AMEN[a];if(b.len<A.min)return toast(`${A.name} için en az ${A.min} m boy gerekir`);if(usedCap(b)+A.size>deckCap(b))return toast('Güvertede yer kalmadı');const c=amenCost(b,a);if(!spend(c,A.name))return;b.amen.push(a);b.paid=(b.paid||0)+Math.round(c*.5);syncSlot(b);mark();refreshSheet();toast(`${A.name} kuruldu · gelir +%${Math.round(A.pct*100)}, ün +${A.fame}`)}
function remAmen(id,a){const b=boatById(id);if(!b)return;const ix=b.amen.lastIndexOf(a);if(ix<0)return;b.amen.splice(ix,1);S.cash+=Math.round(amenCost(b,a)*.35);syncSlot(b);mark();refreshSheet()}
function hire(id,s){const b=boatById(id);if(!b||b.staff.includes(s)||!STAFF[s]||!staffFits(b,s))return;if(b.staff.length>=crewOf(b))return toast(`Mürettebat kapasitesi dolu (${crewOf(b)} kişi). Daha uzun tekne daha çok personel alır.`);
 if(!staffOn(b,s))return toast(STAFF[s].name+' için önce gerekli aktiviteyi kur: '+STAFF[s].d);
 if(!spend(staffCost(b,s),STAFF[s].name))return;b.staff.push(s);task('hire');syncSlot(b);mark();refreshSheet();toast(`${STAFF[s].name} işe alındı · +${STAFF[s].fame} ün`)}
function fire(id,s){const b=boatById(id);if(!b)return;b.staff=b.staff.filter(x=>x!==s);syncSlot(b);mark();refreshSheet()}
function repair(id){const b=boatById(id);if(!b)return;const c=repCost(b);if(c<=0)return toast('Tekne zaten bakımlı');if(!spend(c,'bakım'))return;task('repair');b.cond=100;syncSlot(b);mark();refreshSheet();toast(`${b.name} bakımdan çıktı · kondisyon %100`)}
function rushRepair(id){const b=boatById(id);if(!b)return;let g=Math.max(1,Math.ceil((100-condOf(b))/8));if(vipOn())g=Math.ceil(g/2);if(S.gems<g)return gemShort(g);S.gems-=g;task('repair');b.cond=100;syncSlot(b);mark();refreshSheet();toast('Hızlı bakım tamam')}
let BN_FN=null;function askBoatName(sub,fn){BN_FN=fn;modal(`<h2>Teknene isim ver</h2>${sub?`<p class="muted">${esc(sub)}</p>`:''}<input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="bnIn" name="bnIn" aria-label="Tekne adı" maxlength="20" placeholder="ör. Mavi Rüya…"><div class="row end" style="margin-top:12px"><button class="btn alt" data-a="mclose">Vazgeç</button><button class="btn" data-a="bname">Satın al</button></div>`);setTimeout(()=>{const i=$('#bnIn');if(i)i.focus()},60)}
function buyMarket(i,nm){const t=MARKET[i];if(!t)return;S.mk=S.mk||{};if(!spend(t.price,t.name))return;S.mk[i]=(+S.mk[i]||0)+1;const b={id:bid(),name:(nm||'').trim().slice(0,20)||t.name,kind:t.kind,len:t.len,color:t.color,decks:t.decks||1,eng:engineFor(t.kind,t.len,t.mult),year:t.year,builder:t.builder,amen:[],staff:[],up:{motor:0,gear:0},pm:t.pm,cond:60+Math.floor(Math.random()*25),loc:null,home:V.mode==='marina'?V.mid:S.home,trip:null,paid:t.price};S.boats.push(b);if(S.tut<3)S.tut=3;mark();toast(`${b.name} filona katıldı! ${MARINA[b.home].short} açıklarında demirli.`);openBoat(b.id,'genel')}
function designBoat(){const e=ENGINES.find(x=>x.id===D.eng)||ENGINES[1];return{id:'tasarim',name:D.name||'',kind:D.kind,len:D.len,color:D.color,decks:D.decks,eng:engineFor(D.kind,D.len,e.m),year:YEAR,builder:'YACHT Tersanesi, Tuzla',amen:D.amen.slice(),staff:[],cond:100,up:{motor:0,gear:0},paid:designPrice(D)}}
function dMax(k){return k==='superyat'?Math.min(DESIGN[k].max,dockMax()):DESIGN[k].max}
function fixDesign(){const R=DESIGN[D.kind];D.len=clamp(D.len,R.min,dMax(D.kind));D.decks=clamp(D.decks,1,decksMax(D.kind));const b=designBoat();let cap=deckCap(b);D.amen=D.amen.filter(a=>{if(!amenOk(D.kind,a)||AMEN[a].min>D.len||AMEN[a].size>cap)return false;cap-=AMEN[a].size;return true})}
function crewFor(b){const st=[];if(AMEN_KINDS.has(b.kind)){st.push('kaptan');if(b.len>=30)st.push('makinist')}return st}
function boatEst(b){const x=Object.assign({},b,{staff:crewFor(b),home:S.home,loc:null,cond:100,trip:null,up:b.up||{motor:0,gear:0},amen:b.amen||[],heli:(b.amen||[]).includes('helipad')?1:0});const ts=tripsOf(x).map(t=>({t,pay:tripPay(x,t),dur:tripDur(x,t)}));return{pas:boatPos(x,1),ts}}
function estHTML(b){const e=boatEst(b),lo=e.ts[e.ts.length-1],sh=e.ts[0];return`<small class="okc">Pasif gelir ~${money(e.pas)}/dk · ${lo.t.name} ${money(lo.pay)} / ${dl(lo.dur)}</small><small>${sh.t.name} ${money(sh.pay)} / ${dl(sh.dur)}${AMEN_KINDS.has(b.kind)?' · '+(b.len>=30?'kaptan ve makinist':'kaptan')+' gerekli':''}</small>`}
function orderN(kind){return S.boats.filter(b=>b.kind===kind).length+S.prod.filter(p=>!p.done&&p.boat&&p.boat.kind===kind).length}
function orderPrice(d){return Math.round(designPrice(d)*Math.pow(1.3,orderN(d.kind))/1000)*1000}
function build(){fixDesign();{const di=$('#dname');if(di)D.name=di.value}if(!(D.name||'').trim()){toast('Yatına bir isim ver');const di=$('#dname');if(di){di.focus();di.scrollIntoView({block:'center',behavior:'smooth'})}return}if(S.prod.filter(p=>!p.done).length>=2)return toast('Tersanede 2 kızak dolu; önce birini teslim al');const price=orderPrice(D),sec=prodTime(D);if(!spend(price,'yeni yat'))return;const b=designBoat();b.id=bid();b.name=D.name.trim()||pick(Math.random,BOAT_NAMES);b.paid=price;b.home=S.home;b.loc=null;b.trip=null;b.pm=1;S.prod.push({id:'p'+b.id,boat:b,start:now(),end:now()+sec*1000,price});D.name='';YT='uretim';mark();refreshSheet();toast(`${b.name} kızağa kondu · ${dl(sec)} sonra hazır`)}
function speed(pid){const p=S.prod.find(x=>x.id===pid);if(!p)return;const g=Math.max(1,Math.ceil((p.end-now())/45000));if(S.gems<g)return gemShort(g);S.gems-=g;p.end=now();mark();refreshSheet()}
function deliver(pid){const p=S.prod.find(x=>x.id===pid);if(!p||now()<p.end)return;S.prod=S.prod.filter(x=>x!==p);const b=p.boat;b.home=V.mode==='marina'?V.mid:S.home;S.boats.push(b);S.built=(S.built||0)+1;mark();toast(`${b.name} denize indirildi!`);floatTxt('★ '+b.name);openBoat(b.id,'genel')}
function availShares(mid,zid){const z=bizOf(mid,zid);if(!z||z.empty)return 0;const key=mid+'|'+zid,mine=S.shares[key]||0;let others=0;for(const d of(Net.shares[mid]||[]))if(d.biz===zid&&d.uid!==Net.uid)others+=d.n||0;return Math.max(0,100-(z.npc||0)-others-mine)}
function buyShares(mid,zid,n){const z=bizOf(mid,zid);if(!z||z.empty)return;const f=totalFame();if(f<SHARE_FAME)return toast(`Hisse almak için ${SHARE_FAME} ün puanı gerekir (şu an ${f}). Önce tekneni geliştir.`);n=Math.min(n,availShares(mid,zid));if(n<=0)return toast('Satışta hisse kalmadı');const c=Math.round(n*z.price);if(!spend(c,'hisse'))return;const k=mid+'|'+zid;S.shares[k]=(S.shares[k]||0)+n;task('share');writeShare(mid,zid);mark();refreshSheet();toast(`${z.name}: ${n} hisse alındı`)}
function sellShares(mid,zid,n){const z=bizOf(mid,zid),k=mid+'|'+zid;if(!z||!S.shares[k])return;const lot=z.built&&S.lots[k];n=Math.min(n,S.shares[k]-(lot?60:0));if(n<=0)return toast('Kurucu payını (60 hisse) satamazsın');if(!sellShares.ok){confirmBox(`${n} hisse ${money(Math.round(n*z.price*.97))} karşılığında satılsın mı?`,'Sat',()=>{sellShares.ok=1;try{sellShares(mid,zid,n)}finally{sellShares.ok=0}});return}S.shares[k]-=n;S.cash+=Math.round(n*z.price*.97);writeShare(mid,zid);mark();refreshSheet()}
async function buildLot(mid,zid,type){const key=mid+'|'+zid;if(S.lots[key]||Net.lots[key])return toast('Bu arsaya az önce tesis kuruldu');const f=totalFame();if(f<SHARE_FAME*2)return toast(`Tesis kurmak için ${SHARE_FAME*2} ün puanı gerekir (şu an ${f}).`);const v=Math.round(BIZ[type].v*TIER_PRICE[MARINA[mid].tier]/1000)*1000,cost=Math.round(v*.6);if(S.cash<cost)return toast(`Yetersiz bakiye: ${money(cost-S.cash)} daha lazım`);const name=pick(Math.random,BIZ_PRE)+' '+BIZ[type].short;
 const ok=await claimDoc(`marinas/${mid}/lots/${zid}`,()=>({type,name,uid:Net.uid,nick:S.nick,t:now()}));if(!ok)return toast('Başka bir kaptan bu arsayı az önce aldı');S.cash-=cost;S.lots[key]={type,name,nick:S.nick};S.shares[key]=(S.shares[key]||0)+60;writeShare(mid,zid);mark();closeSheet();openSheet(sBiz,[mid,zid]);toast(`${name} açıldı! 60 hissenin sahibi sensin.`)}
function demoGems(n){S.gems+=n;mark();refreshSheet();floatTxt('+'+n+' elmas');toast(`${n} elmas eklendi (demo, ödeme alınmadı)`)}
function boost(min,g){if(S.gems<g)return gemShort(g);S.gems-=g;S.boost=Math.max(now(),S.boost||0)+min*60000;mark();refreshSheet();toast(`2× gelir ${min} dakika boyunca aktif`)}
const dayKey=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const WHEEL=[{t:'₺50 bin',k:'fix',v:5e4,c:'#2bb3a3'},{t:'5 elmas',k:'gem',n:5,c:'#2f8fe0'},{t:'₺100 bin',k:'fix',v:1e5,c:'#ffb703'},{t:'2× gelir 15 dk',k:'boost',m:15,c:'#ff5d4f'},{t:'10 elmas',k:'gem',n:10,c:'#8a5cf0'},{t:'₺200 bin',k:'fix',v:2e5,c:'#14a874'},{t:'25 elmas',k:'gem',n:25,c:'#1e6fd9'},{t:'Hızlı sefer 10 dk',k:'spd',m:10,c:'#e6007e'}];
const WHEEL_W=[22,20,16,12,12,7,4,7];
function wheelCash(m){return Math.max(50000,Math.round(Math.max(0,totalIpm())*m/1000)*1000)}
function spinFree(){return(S.spinD===dayKey()?(S.spinN||0):0)<(vipOn()?2:1)}
const TASKS={trip:{t:'Sefere gönder',n:[2,3,4]},collect:{t:'Sefer kazancı topla',n:[2,3]},repair:{t:'Tekne bakımı yap',n:[1]},visit:{t:'Marina ziyaret et',n:[3,5]},up:{t:'Tekne geliştir',n:[1,2]},hire:{t:'Personel işe al',n:[1]},moor:{t:'Marinaya tekne bağla',n:[1]},chat:{t:'Sohbete mesaj yaz',n:[1]},share:{t:'Hisse satın al',n:[1]},spin:{t:'Çarkı çevir',n:[1]},fish:{t:'Balık tut',n:[2,3,4]}};
function dailyTasks(){const d=dayKey();if(S.dq&&S.dq.d===d)return S.dq;const R=rng(d+'|'+(S.uid||S.created));let ids=Object.keys(TASKS).filter(k=>(k!=='share'||totalFame()>=SHARE_FAME)&&(k!=='chat'||online()));ids=shuffle(R,ids).slice(0,3);
 S.dq={d,b:0,l:ids.map((id,i)=>({id,n:pick(R,TASKS[id].n),p:0,c:0,g:[4,6,7][i]}))};return S.dq}
function task(id,n){if(!S)return;const q=dailyTasks();let ch=false;for(const t of q.l)if(t.id===id&&t.p<t.n){t.p=Math.min(t.n,t.p+(n||1));ch=true;if(t.p>=t.n)toast(`Görev tamam: ${TASKS[id].t} · ödülünü Mağaza'dan al`)}if(ch){saveLocal();hud();if(topSheet()==='shop')refreshSheet()}}
function claimTask(i){const q=dailyTasks(),t=q.l[i];if(!t||t.c||t.p<t.n)return;t.c=1;const m=wheelCash(20);S.gems+=t.g;S.cash+=m;mark();floatTxt('+'+t.g+' elmas');toast(`Görev ödülü: ${t.g} elmas + ${money(m)}`);if(q.l.every(x=>x.c)&&!q.b){q.b=1;S.gems+=3;toast('3 görev tamam! Bonus sandık: +3 elmas')}refreshSheet()}
function dailyAvail(){if(!S)return 0;const q=dailyTasks();return(spinFree()?1:0)+q.l.filter(t=>t.p>=t.n&&!t.c).length}
let WH={a:0,busy:false};
function openWheel(){modal(`<h2>Günlük çark</h2><p class="muted">${spinFree()?'Bugünkü ücretsiz çevirmen hazır.':'Ücretsiz hakkın bitti. Tekrar çevirmek 20 elmas.'}${vipOn()?' VIP: günde 2 ücretsiz.':''}</p><div class="wheelbox"><canvas id="whCv" width="560" height="560"></canvas><i class="whptr"></i></div><p id="whRes" class="whres"></p><details style="margin:0 0 10px;font-size:13px"><summary style="cursor:pointer;padding:6px 0;font-weight:800">Çıkma oranları</summary><div class="muted">${WHEEL.map((w,i)=>`<div class="row between"><span>${w.t}</span><b>%${WHEEL_W[i]}</b></div>`).join('')}</div></details><div class="row"><button class="btn alt" data-a="mclose">Kapat</button><button class="btn${spinFree()?' gold':' gemb'}" id="whBtn" data-a="spin">${spinFree()?'Çevir!':'<i class="gem s"></i>20 · Çevir'}</button></div>`);drawWheel()}
function drawWheel(){const cv=$('#whCv');if(!cv)return;const c=cv.getContext('2d'),r=270,n=WHEEL.length;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,560,560);c.translate(280,280);c.rotate(WH.a);
 for(let i=0;i<n;i++){const a0=-Math.PI/2+i*2*Math.PI/n-Math.PI/n,a1=a0+2*Math.PI/n;c.fillStyle=WHEEL[i].c;c.beginPath();c.moveTo(0,0);c.arc(0,0,r,a0,a1);c.closePath();c.fill();c.strokeStyle='#fff';c.lineWidth=4;c.stroke();
  c.save();const am=(a0+a1)/2,fl=Math.cos(WH.a+am)<0;c.rotate(am+(fl?Math.PI:0));c.fillStyle='#fff';c.font='900 26px Nunito,sans-serif';c.textAlign=fl?'left':'right';c.textBaseline='middle';c.fillText(WHEEL[i].t,fl?-(r-18):r-18,0);c.restore()}
 c.fillStyle='#fff';c.beginPath();c.arc(0,0,46,0,7);c.fill();c.fillStyle='#073b4c';c.font='900 22px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('YACHT',0,1)}
function spin(){if(WH.busy||!S)return;const free=spinFree();if(!free){if(S.gems<20)return gemShort(20);S.gems-=20}if(S.spinD!==dayKey()){S.spinD=dayKey();S.spinN=0}if(free)S.spinN=(S.spinN||0)+1;
 let r=Math.random()*WHEEL_W.reduce((a,b)=>a+b,0),idx=0;for(let i=0;i<WHEEL_W.length;i++){if((r-=WHEEL_W[i])<0){idx=i;break}}
 const n=WHEEL.length,seg=2*Math.PI/n,target=-idx*seg,cur=((WH.a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);let delta=((target-cur)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);delta+=2*Math.PI*5+(Math.random()-.5)*seg*.6;
 const a0=WH.a,t0=performance.now(),ms=4200;WH.busy=true;const b=$('#whBtn');if(b)b.disabled=true;saveLocal();
 const step=t=>{const k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,4);WH.a=a0+delta*e;drawWheel();if(k<1)return requestAnimationFrame(step);WH.busy=false;giveWheel(idx)};requestAnimationFrame(step)}
function giveWheel(i){const w=WHEEL[i];let msg='';if(w.k==='fix'){S.cash+=w.v;S.stats.earned+=w.v;msg=money(w.v)}else if(w.k==='spd'){S.speedUntil=Math.max(now(),S.speedUntil||0)+w.m*60000;msg='⚡ 10 dk seferler %30 daha kısa'}else if(w.k==='cash'){const m=wheelCash(w.m);S.cash+=m;msg=money(m)}else if(w.k==='gem'){S.gems+=w.n;msg=w.n+' elmas'}else if(w.k==='boost'){S.boost=Math.max(now(),S.boost||0)+w.m*60000;msg='2× gelir · 15 dk'}else if(w.k==='vip'){S.vip=Math.max(now(),S.vip||0)+864e5;msg='VIP 1 gün!'}
 mark();task('spin');floatTxt('+'+msg);const r=$('#whRes');if(r)r.textContent='Kazandın: '+msg;const b=$('#whBtn');if(b){b.disabled=false;b.className='btn'+(spinFree()?' gold':' gemb');b.innerHTML=spinFree()?'Tekrar çevir!':'<i class="gem s"></i>20 · Tekrar'}refreshSheet()}
function dailyAmt(){return Math.max(25000,Math.round(Math.max(0,totalIpm())*120/1000)*1000)}
function daily(){if(S.daily===dayKey())return;S.daily=dayKey();const m=dailyAmt();S.gems+=10;S.cash+=m;mark();refreshSheet();floatTxt('+10 elmas');toast(`Günlük hediye: 10 elmas ve ${money(m)}`)}

/* ================= SAYFALAR (ALT PANEL) ================= */
const SH={stack:[],size:'half'};
function topSheet(){const t=SH.stack[SH.stack.length-1];return t?t.fn.key:null}
function openSheet(fn,args,o){closeFind();o=o||{};if(o.push&&SH.stack.length)SH.stack.push({fn,args:args||[],size:o.size});else SH.stack=[{fn,args:args||[],size:o.size}];renderSheet(true)}
function renderSheet(top){const cur=SH.stack[SH.stack.length-1];if(!cur)return closeSheet();const r=cur.fn(...cur.args),sh=$('#sheet'),body=$('#shBody'),st=body.scrollTop;$('#shTitle').textContent=r.title;$('#shSub').innerHTML=r.sub||'';body.innerHTML=r.html;$('#shBack').hidden=SH.stack.length<2;sh.classList.add('open');sh.classList.toggle('full',(cur.size||r.size||([sSlot,sConfirm,sMarina,sBiz,sLot].includes(cur.fn)?'half':'full'))==='full');body.scrollTop=top?0:st;paintMinis(body);if(r.after)r.after(body);$('#hint').hidden=true;requestAnimationFrame(updInset);setTimeout(updInset,320);setTabs();dirty=true}
function refreshSheet(){if(!$('#sheet').classList.contains('open')||!SH.stack.length)return;const ae=document.activeElement;if(ae&&ae.closest&&ae.closest('#shBody')&&(ae.tagName==='INPUT'||ae.tagName==='SELECT'))return liveSheet();renderSheet(false)}
function closeSheet(){SH.stack=[];$('#sheet').classList.remove('open','full');setTimeout(updInset,320);setTabs();showHint();dirty=true}
function backSheet(){SH.stack.pop();renderSheet(true)}
function setTabs(){const t=topSheet();const map={mine:'boats',boat:'boats',yard:'yard',board:'board',prof:'board',shop:'shop'};document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===(map[t]||(t?'':'map'))))}
function liveFind(){const e=$('#findList');if(!e||e.hidden)return;let done=false;e.querySelectorAll('[data-fe]').forEach(el=>{const left=(+el.dataset.fe-now())/1000;if(left<=0)done=true;else el.textContent=cd(left)});if(done){e.hidden=true;toggleFind()}}
function liveSheet(){const body=$('#shBody');if(!body)return;let need=false;body.querySelectorAll('[data-end]').forEach(el=>{const end=+el.dataset.end,st=+el.dataset.st||0,left=(end-now())/1000;if(el.classList.contains('pg')){const i=el.firstElementChild;if(i)i.style.width=clamp(100*(now()-st)/(end-st),0,100)+'%'}else el.textContent=cd(left);if(left<=0&&!el.dataset.done){el.dataset.done=1;need=true}});if(need)setTimeout(refreshSheet,50)}
function paintMinis(root){root.querySelectorAll('canvas[data-mini]').forEach(cvs=>{const b=MINI[cvs.dataset.mini];if(b)paintMini(cvs,b)})}
let MINI={};const reg=b=>{const k='m'+Object.keys(MINI).length;MINI[k]=b;return k};
function paintMini(cvs,b){const w=cvs.clientWidth||84,h=cvs.clientHeight||46,d=Math.min(2,devicePixelRatio||1);cvs.width=w*d;cvs.height=h*d;const c=cvs.getContext('2d');c.setTransform(d,0,0,d,0,0);c.fillStyle='#bfe5f4';c.fillRect(0,0,w,h);const B=b.len*KINDS[b.kind].beam,px=Math.min((w-10)/(b.len*1.06),(h-8)/B);c.translate(w/2,h/2);c.scale(px,px);drawBoatTop(c,b,{px,t:0})}
const shKey=(fn,k)=>(fn.key=k,fn);
let detRaf=0;
function startDet(cvs,get,ref){cancelAnimationFrame(detRaf);if(!cvs._drag){cvs._drag=1;cvs.style.touchAction='pan-y';let st=null;cvs.addEventListener('pointerdown',e=>{if(dvOf(get())!=='3d')return;st={x:e.clientX,y0:YAW,id:e.pointerId}});cvs.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;const dx=e.clientX-st.x;if(Math.abs(dx)>4){YAWH=false;YDRAG=true;YLAST=performance.now();try{cvs.setPointerCapture(e.pointerId)}catch(_){}}YAW=st.y0+dx*.011});const end=()=>{st=null;YDRAG=false;YLAST=performance.now()};cvs.addEventListener('pointerup',end);cvs.addEventListener('pointercancel',end)}const loop=t=>{if(!cvs.isConnected)return;try{drawDet(cvs,get(),t/1000,ref&&ref())}catch(e){console.error(e)}detRaf=requestAnimationFrame(loop)};detRaf=requestAnimationFrame(loop)}
function drawDet(cvs,b0,T,ref){
 const dv=dvOf(b0);
 if(dv==='3d'){const Wc3=Math.max(260,cvs.parentElement.clientWidth),cw3=Wc3,ch3=Math.round(Math.min(360,Math.max(210,Wc3*.62))),d3=Math.min(2,devicePixelRatio||1);if(cvs._w!==cw3||cvs._h!==ch3){cvs._w=cw3;cvs._h=ch3;cvs.width=Math.round(cw3*d3);cvs.height=Math.round(ch3*d3);cvs.style.width=cw3+'px';cvs.style.height=ch3+'px'}const c3=cvs.getContext('2d');c3.setTransform(d3,0,0,d3,0,0);if(!YDRAG&&performance.now()-YLAST>2500&&YTT)YAW+=Math.min(.1,T-YTT)*.32;YTT=T;render3D(c3,cw3,ch3,b0,YAW,T,null,YDRAG,{fitLen:ref||0});return}
 const wrap=cvs.parentElement,Wc=Math.max(260,wrap.clientWidth),b=ref?Object.assign({},b0,{len:ref}):b0,L=b.len,k=KINDS[b.kind],d=Math.min(2,devicePixelRatio||1),mn=ref?0:1;let px,cw,ch,wy=0;
 if(dv==='top'){px=(Wc-24)/(L*1.12);cw=Wc;ch=Math.round(clamp((Wc/1.12)*k.beam*(KINDS[b.kind]&&b.kind==='katamaran'?1.25:1.7)+56,140,Wc<500?230:300))}
 else{cw=Wc;ch=Wc<500?240:320;wy=0}
 if(cvs._w!==cw||cvs._h!==ch){cvs._w=cw;cvs._h=ch;cvs.width=Math.round(cw*d);cvs.height=Math.round(ch*d);cvs.style.width=cw+'px';cvs.style.height=ch+'px'}
 const c=cvs.getContext('2d');c.setTransform(d,0,0,d,0,0);
 if(dv==='top'){const pr=render3D(c,cw,ch,b0,0,T,null,false,{top:true,fitLen:ref||0})||{k:px,ox:cw/2,oy:ch/2};
  const lay2=openLayout(b0);c.font='800 11px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';for(const it of lay2.items){const x=pr.ox+(it.x+it.w/2)*pr.k,y=pr.oy-(it.y+it.h/2)*pr.k-Math.min(14,it.h*pr.k*.5);const t=AMEN[it.id].name,w=c.measureText(t).width+10;c.fillStyle='rgba(255,255,255,.92)';rr(c,x-w/2,y-8,w,16,8);c.fill();c.fillStyle='#0d2b3a';c.fillText(t,x,y)}}
 else{render3D(c,cw,ch,b0,0,T,.1,false,{side:true,fitLen:ref||0})}
}

/* --- Teknelerim --- */
const sMine=shKey(function(){MINI={};const ready=S.boats.filter(b=>b.trip&&now()>=b.trip.end),fv=S.boats.reduce((a,b)=>a+boatValue(b),0);let h='';
 if(ready.length>1)h+=`<button class="btn gold wide" data-a="collectAll">Tümünü topla · ${money(ready.reduce((a,b)=>a+b.trip.reward,0))}</button>`;
 const pr=S.prod.filter(p=>now()>=p.end);if(pr.length)h+=`<button class="card li" data-a="tab" data-t="yard">${ic('yard')}<span class="t"><b>${pr.length} yat tersanede hazır</b><small>Teslim almak için dokun</small></span></button>`;
 h+='<div class="list">'+S.boats.map(boatRow).join('')+'</div>';
 if(S.boats.length===1&&!S.boats[0].loc)h+=`<div class="note">İpucu: Seferlerle para biriktir, teknen için bir marinada yer kirala. Bağlı tekneler sen yokken de pasif gelir getirir.</div>`;
 return{title:'Teknelerim',sub:`${S.boats.length} tekne · Filo değeri ${money(fv)} · Pasif ${money(totalIpm())}/dk`,size:'full',html:h}},'mine');
function boatRow(b){const st=statusOf(b),k=reg(b);let right='',sub=`${KINDS[b.kind].name} · ${b.len} m${needCap(b)?' · <b class="bad">'+(crewMissing(b)==='makinist'?'Makinist yok':'Kaptan yok')+'</b>':''}`;
 if(st.k==='ready')right=`<button class="btn gold sm" data-a="collect" data-b="${b.id}">Topla ${money(b.trip.reward)}</button>`;
 else if(st.k==='trip')right=`${fishCan(b)?`<button class="btn mint sm" data-a="fish" data-b="${b.id}" aria-label="${esc(b.name)} ile balık tut">🎣</button>`:''}<span class="cdw">${ic('send')}<b data-end="${b.trip.end}">${cd((b.trip.end-now())/1000)}</b></span>`;
 else right=`<button class="btn sm" data-a="boat" data-id="${b.id}" data-tab="sefer">Sefere</button>`;
 const pg=st.k==='trip'?`<div class="pg" data-end="${b.trip.end}" data-st="${b.trip.start}"><i style="width:${clamp(100*(now()-b.trip.start)/(b.trip.end-b.trip.start),0,100)}%"></i></div>`:'';
 return`<div class="li"><canvas class="mini" data-mini="${k}"></canvas><button class="t" data-a="boat" data-id="${b.id}"><b>${esc(b.name)}</b><small>${sub}</small><small class="${st.k==='moor'?'okc':''}">${esc(st.t)}</small>${pg}</button>${right}</div>`}

/* --- Tekne detayı --- */
const sBoat=shKey(function(ref){
 const mine=!ref.key;const o=mine?null:OB[ref.key];const b=mine?boatById(ref.id):o&&o.b;if(!b)return{title:'Tekne bulunamadı',html:''};
 const sp=specsOf(b),loc=mine?b.loc:o.loc,tab=mine?(DT[b.id]||'genel'):'genel';
 const own=mine?`<span class="chip me">Senin</span>`:`<button class="li own" data-a="prof" ${o.owner&&o.owner.uid?`data-u="${esc(o.owner.uid)}"`:`data-npc="${esc(o.owner?o.owner.nick:'')}"`}><span class="av sm2" style="background:${avCol(o.owner?o.owner.nick:'?')}">${esc((o.owner?o.owner.nick:'?').slice(0,1).toUpperCase())}</span><span class="t"><b>${esc(o.owner?o.owner.nick:'Bilinmiyor')}</b><small>${o.npc?'NPC kaptan · ':o.live?'Oyuncu · ':''}profili gör</small></span>${ic('back','flip')}</button>`;
 const ipm=mine?boatNet(b):ECO*nbMul()*fishMul(b)*boatGross(b)*TIER_INC[MARINA[loc&&MARINA[loc.mid]?loc.mid:'bodrum'].tier]-boatSal(b);const cnd=condOf(b);
 let h=`<div class="seg sm" role="tablist"><button class="${dvOf(b)==='3d'?'on':''}" data-a="dv" data-v="3d">3B · döndür</button><button class="${dvOf(b)==='top'?'on':''}" data-a="dv" data-v="top">Kuş bakışı</button><button class="${dvOf(b)==='cut'?'on':''}" data-a="dv" data-v="cut">Yan görünüş</button></div><div class="cvwrap"><canvas class="boatcv" data-det="1"></canvas></div>`;
 h+=`<div class="row between">${own}${loc?`<button class="btn alt sm" data-a="${mine?'show':'goslot'}" data-b="${b.id}" data-k="${esc(ref.key||'')}">${ic('locate')}Haritada göster</button>`:mine?`<button class="btn alt sm" data-a="show" data-b="${b.id}">${ic('locate')}Göster</button>`:''}</div>`;
 h+=`<div class="stats"><div class="stat"><small>${mine&&!b.loc?'Bağlıyken ₺/dk':'Gelir ₺/dk'}</small><b class="${(mine&&!b.loc?boatNetIf(b):ipm)>=0?'okc':'bad'}">${money(mine&&!b.loc?boatNetIf(b):ipm)}</b></div><div class="stat"><small>Değer</small><b>${money(mine?boatValue(b):Math.max(1e4,(b.len>30?20000*b.len*b.len:9000*Math.pow(b.len,1.85))))}</b></div><div class="stat"><small>Ün</small><b>${num(boatFame(b))}</b></div></div>
 <div class="row between"><span class="muted">Kondisyon · <b style="color:${condColor(cnd)}">${condLabel(cnd)}</b></span><b>%${Math.round(cnd)}</b></div><div class="pg"><i style="width:${cnd}%;background:${condColor(cnd)}"></i></div>`;
 if(mine){h+=`<div class="seg">${[['genel','Genel'],['sefer','Sefer'],['akt','Aktivite'],['pers','Personel'],['bakim','Bakım']].map(([k2,n])=>`<button class="${tab===k2?'on':''}" data-a="bt" data-b="${b.id}" data-t="${k2}">${n}${k2==='sefer'&&b.trip&&now()>=b.trip.end?' •':''}</button>`).join('')}</div>`}
 const cm=mine?crewMissing(b):'',capWarn=cm?(cm==='makinist'?`<div class="card warn"><div class="row between"><span class="t"><b>Makinist yok</b><small>30 m ve üstü yatlar makinist olmadan sefere çıkamaz ve gelir getirmez.</small></span><button class="btn sm" data-a="hire" data-b="${b.id}" data-x="makinist">Makinist al · ${money(staffCost(b,'makinist'))}</button></div></div>`:`<div class="card warn"><div class="row between"><span class="t"><b>Kaptan yok</b><small>Yatlar kaptan olmadan sefere çıkamaz ve gelir getirmez.</small></span><button class="btn sm" data-a="hire" data-b="${b.id}" data-x="kaptan">Kaptan al · ${money(staffCost(b,'kaptan'))}</button></div></div>`):'';h+=capWarn;
 if(tab==='genel'){
  if(mine){const st=statusOf(b);h+=`<div class="card"><div class="li0"><b>${esc(st.t)}</b><small class="muted">${b.loc?'Yer bedeli '+money(b.loc.price)+' · Gelir çarpanı ×'+TIER_INC[MARINA[b.loc.mid].tier].toLocaleString('tr-TR'):'Açıktayken pasif gelir yok. Bir marinaya bağla.'}</small></div><div class="row">${b.loc?`<button class="btn alt" data-a="moor" data-b="${b.id}">Taşı</button><button class="btn alt" data-a="unmoor" data-b="${b.id}">İskeleden ayrıl</button>`:`<button class="btn" data-a="moor" data-b="${b.id}">${ic('anchor')}Marinaya bağla</button>`}${!b.trip?`<button class="btn mint" data-a="bt" data-b="${b.id}" data-t="sefer">${ic('send')}Sefere gönder</button>`:''}</div></div>`}
  if(mine)h+=`<h3>Geliştirmeler</h3><div class="list">${[['motor','Motor gücü','Her seviye +%15 HP, seferler %12 daha kısa'],['gear',KINDS[b.kind].trips==='fish'?'Av ekipmanı':KINDS[b.kind].trips==='tour'?'Tur konforu':'Charter konforu','Her seviye sefer kazancı +%8']].map(([k2,n,d])=>{const l=b.up[k2]||0;return`<div class="li"><span class="t"><b>${n} · Sv ${l}/5</b><small>${d}</small></span>${l<5?`<button class="btn alt sm" data-a="up" data-b="${b.id}" data-k="${k2}">${money(upCost(b,k2))}</button>`:'<span class="chip">Maks.</span>'}</div>`}).join('')}</div>`;
  if(mine){const pct0=(b.amen||[]).reduce((a,x)=>a+AMEN[x].pct,0)+(heliOn(b)?HELI[b.heli].pct:0),stp=(b.staff||[]).reduce((a,x)=>a+(STAFF[x].inc&&staffOn(b,x)?STAFF[x].inc:0),0),mid=b.loc?b.loc.mid:b.home,fx=(n,v,ok,hint)=>`<div class="li"><span class="t"><b>${n}</b><small>${hint}</small></span><b class="${ok?'okc':'bad'}">${v}</b></div>`,cm=condMul(condOf(b)),nb=nbMul(),fm=fishMul(b),tm=TIER_INC[MARINA[mid].tier],miss=crewMissing(b);
   h+=`<h3>Kazancını etkileyenler</h3><div class="list">${miss?fx(miss==='makinist'?'Makinist':'Kaptan','Eksik',false,'Bu personel olmadan tekne kazanmaz · Personel sekmesi'):''}${fx('Marina','×'+tm.toLocaleString('tr-TR'),b.loc&&tm>=1,b.loc?MARINA[mid].short+' · daha çok yıldızlı marina daha çok kazandırır':'Açıkta: bağlı değilken pasif gelir yok')}${nb>1.001?fx('🌱 Çaylak bonusu','×'+nb.toFixed(1).replace('.',','),true,'Servetin büyüdükçe azalır'):''}${fm>1?fx('🐟 Bol balık bölgesi','×'+fm.toLocaleString('tr-TR'),true,'Karadeniz marinası'):''}${fx('Kondisyon','%'+Math.round(cm*100),cm>=.95,'Düşük kondisyon geliri azaltır · Bakım sekmesi')}${fx('Aktiviteler','+%'+Math.round(pct0*100),pct0>0,'Aktivite sekmesinden ekle')}${fx('Personel','+%'+Math.round(stp*100),stp>0,'Kaptan ve diğer personel geliri artırır')}${fx('Ün seviyesi','×'+fameMul().toFixed(2).replace('.',','),true,'Ünün arttıkça bütün tekneler daha çok kazanır')}${boostOn()?fx('2× gelir','×2',true,'Güçlendirme aktif'):''}</div>`}
  h+=`<h3>Teknik özellikler</h3><dl class="spec">
<dt>Tip</dt><dd>${KINDS[b.kind].name}</dd><dt>Yapım yılı</dt><dd>${b.year} · ${Math.max(0,YEAR-b.year)} yaşında</dd><dt>Tersane</dt><dd>${esc(b.builder)}</dd>
<dt>Boy × en</dt><dd>${sp.L.toLocaleString('tr-TR')} m × ${sp.B.toLocaleString('tr-TR')} m</dd><dt>Su çekimi</dt><dd>${sp.draft.toLocaleString('tr-TR')} m</dd>
<dt>Motor</dt><dd>${b.eng.n>1?b.eng.n+' × ':''}${num(Math.round(b.eng.hp*(1+.15*(b.up.motor||0))))} HP dizel</dd><dt>Toplam güç</dt><dd>${num(sp.hp)} HP${b.up.motor?` <small class="okc">+%${b.up.motor*15}</small>`:''}</dd>
<dt>Azami / seyir hızı</dt><dd>${sp.vmax.toLocaleString('tr-TR')} / ${sp.cruise.toLocaleString('tr-TR')} knot</dd><dt>Yakıt tankı</dt><dd>${num(sp.fuel)} L</dd><dt>Menzil</dt><dd>${num(sp.range)} deniz mili</dd>
<dt>Gros tonaj</dt><dd>${num(sp.gt)} GT</dd><dt>Güverte</dt><dd>${b.decks||1} kat</dd><dt>Kabin / misafir</dt><dd>${sp.cabins} kabin · ${sp.guests} kişi</dd><dt>Mürettebat</dt><dd>${(b.staff||[]).length} / ${sp.crew}</dd>
<dt>Gövde rengi</dt><dd><span class="sw sm" style="background:${esc(b.color)}"></span></dd><dt>Bayrak</dt><dd>Türkiye</dd><dt>Ün katkısı</dt><dd>${num(boatFame(b))} puan</dd></dl>`;
  {const nv=navalOf(b,sp),f1=v=>v.toLocaleString('tr-TR',{maximumFractionDigits:1}),f2=v=>v.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});
  h+=`<h3>Teknik bilgiler</h3><dl class="spec">
<dt>Ağırlık</dt><dd>${num(Math.round(nv.disp))} ton</dd><dt>Gövde tipi</dt><dd>${nv.type}</dd><dt>Tahrik</dt><dd>${nv.prop}</dd><dt>Yakıt tüketimi (seyir)</dt><dd>~${num(Math.round(nv.lph))} L/saat</dd>${mine?`<dt>Klas</dt><dd>${TECH.klas.lv[tl('klas')]}</dd>`:''}</dl>
`}
  if(!mine){h+=`<h3>Aktiviteler</h3>${b.amen.length?'<div class="tags">'+b.amen.map(a=>`<span class="chip">${AMEN[a].name}</span>`).join('')+'</div>':'<p class="muted">Aktivite yok</p>'}<h3>Personel</h3>${b.staff&&b.staff.length?'<div class="tags">'+b.staff.map(s=>`<span class="chip">${STAFF[s].name}</span>`).join('')+'</div>':'<p class="muted">Personel yok</p>'}`}
  else{const cu=b.cust||{};h+=`<h3>Özelleştir <small>deneme</small></h3><div class="card"><label class="lbl">Gövde yazısı</label><input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="cuT" name="cuT" aria-label="Özel yazı" maxlength="16" value="${esc(cu.t||b.name)}"><label class="lbl">Emoji</label><div class="opts emos">${CUST_EMO.map(e=>`<button class="opt ${cu.e===e?'on':''}" data-a="cust" data-b="${b.id}" data-k="e" data-v="${e}">${e}</button>`).join('')}<button class="opt ${!cu.e?'on':''}" data-a="cust" data-b="${b.id}" data-k="e" data-v="">Yok</button></div>
  <label class="lbl">Yazı rengi</label><div class="opts">${CUST_TXT.map(c2=>`<button class="sw ${cu.c===c2?'on':''}" style="background:${c2}" data-a="cust" data-b="${b.id}" data-k="c" data-v="${c2}" aria-label="Yazı rengi"></button>`).join('')}</div>
  <label class="lbl">Gövde şeridi</label><div class="opts">${CUST_STR.map(c2=>`<button class="sw ${(cu.s||'')===c2?'on':''}" style="background:${c2||'repeating-linear-gradient(45deg,#fff 0 4px,#dfe8ec 4px 8px)'}" data-a="cust" data-b="${b.id}" data-k="s" data-v="${c2}" aria-label="${c2?'Şerit rengi':'Şerit yok'}"></button>`).join('')}</div>
  <button class="btn wide" data-a="custsave" data-b="${b.id}">Yazıyı kaydet</button><small class="muted">Görünümü yukarıdaki 3B ekranda parmağınla sağa sola kaydırarak incele.</small></div>`;
  h+=`<button class="btn alt wide" data-a="ilsell" data-b="${b.id}" style="margin-bottom:8px">🌐 yachtımdan.com'da sat</button>`;
  h+=`<button class="btn alt wide danger" data-a="sell" data-b="${b.id}">Tekneyi sat · ${money(boatValue(b)+(b.loc?(b.loc.price||0)*.5:0))}</button>`}
 }
 else if(tab==='sefer'){
  h+=`<div class="card"><div class="row between"><span class="t"><b>Otomatik sefer</b><small class="muted">${hasCap(b)?'Kaptan tekne dönünce kazancı toplar ve aynı rotaya tekrar çıkar (oyun açıkken).':'Önce kaptan işe al.'}</small></span><label class="tog"><input type="checkbox" data-a="auto" data-b="${b.id}" ${b.auto?'checked':''} ${hasCap(b)?'':'disabled'}> ${b.auto?'Açık':'Kapalı'}</label></div></div>`;
  if(b.trip){const ready=now()>=b.trip.end;h+=`<div class="card"><b>${esc(b.trip.name)}</b><small class="muted"> · kazanç ${money(b.trip.reward)}</small>${ready?`<p>Teknen döndü!</p><button class="btn gold wide" data-a="collect" data-b="${b.id}">Topla · ${money(b.trip.reward)}</button>`:`<div class="pg big" data-end="${b.trip.end}" data-st="${b.trip.start}"><i style="width:${clamp(100*(now()-b.trip.start)/(b.trip.end-b.trip.start),0,100)}%"></i></div>${fishCan(b)?`<button class="btn mint wide" data-a="fish" data-b="${b.id}" style="margin:8px 0">🎣 Balık tut · bu seferde 1 hak</button>`:b.trip.fish?'<p class="muted" style="margin:6px 0">🎣 Bu seferin balık hakkını kullandın</p>':''}<div class="row between"><span class="muted">Dönüşe <b data-end="${b.trip.end}">${cd((b.trip.end-now())/1000)}</b></span><button class="btn gemb sm" data-a="rush" data-b="${b.id}">${ic('bolt')}Hemen bitir · ${rushCost(b)?'<i class="gem s"></i>'+rushCost(b):'Ücretsiz'}</button></div>${rushCost(b)?`<button class="btn alt wide adbtn" data-a="adrush" data-b="${b.id}" ${adLeft()?'':'disabled'}>📺 Reklam izle, hemen bitir <small>${adLeft()?adLeft()+' hak kaldı':'yarın yenilenir'}</small></button>`:''}`}</div>`}
  else h+=`${!fastOn()&&speedOn()?`<div class="note spdnote" style="background:#e6fff3">⚡ <b>Hızlı Kaptan</b> aktif: seferler %30 daha kısa</div>`:''}${fastOn()?`<div class="note fastnote" style="background:#fff6dc">⚡ <b>Hızlı başlangıç</b>: oyunun ilk 20 dakikasında bütün seferler %65 daha kısa · ${Math.ceil((FAST_S-(S.playS||0))/60)} dk kaldı</div>`:''}<p class="muted">Bir rota seç, tekneni gönder. Dönünce altın simgesine dokunup kazancı topla.</p><div class="list">${tripsOf(b).map(tr=>`<div class="li"><span class="t"><b>${tr.name}</b><small>${tr.d} · ${dl(tripDur(b,tr))} · hemen bitirme ${tripGems(b,tr)?tripGems(b,tr)+' 💎':'ücretsiz'} · yıpranma %${(tr.wear*wearMul(b)).toFixed(1)}</small></span><button class="btn mint sm" data-a="trip" data-b="${b.id}" data-tr="${tr.id}">${money(tripPay(b,tr))}</button></div>`).join('')}</div>`;
  if(b.loc)h+=`<div class="note">Seferdeyken iskele yeri boş görünür ve pasif gelir durur; dönünce kaldığı yerden devam eder.</div>`;
 }
 else if(tab==='akt'){
  if(!AMEN_KINDS.has(b.kind))h+=`<div class="note">Bu tekne tipine aktivite eklenemez. Havuz, sinema ve parti güvertesi için Tersane'den gulet, yelkenli, motoryat, katamaran ya da süper yat al.</div>`;
  else{const cap=deckCap(b),used=usedCap(b);h+=`<div class="row between"><span class="muted">Güverte alanı</span><b>${used} / ${cap}</b></div><div class="pg"><i style="width:${100*used/Math.max(1,cap)}%"></i></div>`;
   if(b.amen.length)h+=`<h3>Kurulu</h3><div class="list">${[...new Set(b.amen)].map(a=>{const n=b.amen.filter(x=>x===a).length,A=AMEN[a],more=amenMulti(b,a)&&b.len>=A.min&&used+A.size<=cap;return`<div class="li"><span class="t"><b>${A.name}${n>1?` ×${n}`:''}</b><small>Gelir +%${Math.round(A.pct*100*n)} · ün +${A.fame*n} · ${A.size*n} alan</small></span>${amenMulti(b,a)?`<button class="btn sm" data-a="amen" data-b="${b.id}" data-x="${a}" ${more?'':'disabled'} aria-label="${A.name} ekle">+1 · ${money(amenCost(b,a))}</button>`:''}<button class="btn alt sm" data-a="ramen" data-b="${b.id}" data-x="${a}">${n>1?'−1':'Kaldır'}</button></div>`}).join('')}</div>${b.kind==='superyat'?'<div class="note">Süper yatta helikopter pisti dışındaki her aktiviteden 3 taneye kadar kurabilirsin.</div>':''}`;
   h+=`<h3>Kurulabilir</h3><div class="list">${Object.keys(AMEN).filter(a=>!b.amen.includes(a)&&amenOk(b.kind,a)).map(a=>{const A=AMEN[a],why=b.len<A.min?`En az ${A.min} m`:used+A.size>cap?'Yer yok':'';return`<div class="li"><span class="t"><b>${A.name}</b><small>Gelir +%${Math.round(A.pct*100)} · ün +${A.fame} · ${A.size} alan${why?' · '+why:''}</small></span><button class="btn sm" data-a="amen" data-b="${b.id}" data-x="${a}" ${why?'disabled':''}>${money(amenCost(b,a))}</button></div>`}).join('')}</div><div class="note">Aktiviteler kesit ve kuş bakışı çizimde görünür; gelir yalnızca tekne marinaya bağlıyken akar.</div>`;
   if(b.amen.includes('helipad')){const cur=b.heli||0,hasP=(b.staff||[]).includes('pilot');h+=`<h3>Helikopter <small>zorunlu</small></h3>${needHeli(b)?`<div class="card warn"><b class="bad">Bu yat helikoptersiz sefere çıkamaz ve gelir getirmez.</b><p class="muted">Aşağıdan bir helikopter al. Pilot isteğe bağlı; ün kazandırır.</p></div>`:''}${cur?`<div class="card"><b>${HELI[cur].name}</b><small class="muted"> · ${HELI[cur].seats} kişilik</small><p class="muted">Ün +${HELI[cur].fame} · yatın yıpranması %30 daha yavaş${hasP?' · pilotun var':''}</p></div>`:''}<p class="muted">Helikopter para kazandırmaz; ün ve prestij kazandırır, yatın kondisyon kaybını %30 azaltır.</p>
    <div class="list">${HELI.map((H,i)=>{if(!H||i<=cur)return'';return`<div class="li"><span class="t"><b>${H.name}</b><small>${H.d}</small><small>Ün +${H.fame} · yıpranma −%30${cur?' · eskisiyle değiştirilir':''}</small></span><button class="btn sm" data-a="heli" data-b="${b.id}" data-n="${i}" ${S.cash<H.price?'disabled':''}>${money(H.price)}</button></div>`}).join('')||'<p class="okc">En iyi helikoptere sahipsin.</p>'}</div>`}}
 }
 else if(tab==='pers'){const cap=crewOf(b),g=boatGross(b);h+=`<div class="row between"><span class="muted">Mürettebat · boy arttıkça kapasite artar</span><b>${b.staff.length} / ${cap}</b></div><div class="pg"><i style="width:${100*b.staff.length/cap}%"></i></div>`;
  if(b.staff.length)h+=`<h3>Çalışanlar</h3><div class="list">${b.staff.map(x=>{const st=STAFF[x],on=staffOn(b,x);return`<div class="li"><span class="t"><b>${st.name} ${on?'':'<span class="chip">pasif</span>'}</b><small>${st.d} · ün +${st.fame} · maaş ${money(g*st.sal*ECO)}/dk</small></span><button class="btn alt sm" data-a="fire" data-b="${b.id}" data-x="${x}">Çıkar</button></div>`}).join('')}</div>`;
  const free=Object.keys(STAFF).filter(x=>!b.staff.includes(x)&&staffFits(b,x)),ok2=free.filter(x=>staffOn(b,x)),no=free.filter(x=>!staffOn(b,x));
  h+=`<h3>İşe al</h3><div class="list">${ok2.map(x=>{const st=STAFF[x],full=b.staff.length>=cap;return`<div class="li"><span class="t"><b>${st.name}</b><small>${st.d} · ün +${st.fame} · maaş ${money(g*st.sal*ECO)}/dk</small></span><button class="btn sm" data-a="hire" data-b="${b.id}" data-x="${x}" ${full?'disabled':''}>${money(staffCost(b,x))}</button></div>`}).join('')}</div>`;
  if(no.length)h+=`<h3>Kilitli</h3><div class="list">${no.map(x=>{const st=STAFF[x];return`<div class="li"><span class="t"><b>${st.name}</b><small>${st.d}</small></span><span class="chip">kilitli</span></div>`}).join('')}</div>`;
  h+=`<div class="note">Maaşlar yalnızca tekne marinaya bağlıyken ödenir; demirdeyken ya da seferdeyken maaş çıkmaz. Her personel gelir ve <b>ün</b> getirir. Ün arttıkça tüm gelirin artar, lüks marinalar ve hisseler açılır. Kaptan ve makinist her teknede tutulabilir.</div>`}
 else if(tab==='bakim'){const rc=repCost(b);
  h+=`<div class="card"><div class="row between"><span class="t"><b>Kondisyon · ${condLabel(cnd)}</b><small class="muted">Gelir çarpanı ×${condMul(cnd).toFixed(2)} · %15 altında sefere çıkamaz</small></span><b style="color:${condColor(cnd)}">%${Math.round(cnd)}</b></div><div class="pg big"><i style="width:${cnd}%;background:${condColor(cnd)}"></i></div>
  <div class="row">${rc>0?`<button class="btn" data-a="repair" data-b="${b.id}">Bakım yaptır · ${money(rc)}</button><button class="btn gemb" data-a="rrepair" data-b="${b.id}">${ic('bolt')}<i class="gem s"></i>${Math.max(1,Math.ceil((100-cnd)/8))}</button>`:'<span class="chip">Tekne bakımlı</span>'}</div></div>
  <h3>Yıpranma</h3><dl class="spec"><dt>Bağlıyken</dt><dd>%${(COND_MOOR*60*wearMul(b)).toFixed(2)} / saat</dd><dt>Demirdeyken</dt><dd>%${(COND_ANCHOR*60*wearMul(b)).toFixed(2)} / saat</dd><dt>Sefer başına</dt><dd>%${(tripsOf(b)[0].wear*wearMul(b)).toFixed(1)} – %${(tripsOf(b)[tripsOf(b).length-1].wear*wearMul(b)).toFixed(1)}</dd><dt>Makinist</dt><dd>${b.staff.includes('makinist')?'Var · yıpranma yarıya iner':'Yok'}</dd><dt>Temizlik görevlisi</dt><dd>${b.staff.includes('temizlik')?'Var · yıpranma %25 azalır':'Yok'}</dd></dl>
  <div class="note">Eski ve yıpranmış tekne hem az kazandırır hem de değer kaybeder. Makinist ve temizlik görevlisi yıpranmayı yavaşlatır.</div>`}
 const title=b.name;return{title,sub:`${KINDS[b.kind].name} · ${b.len.toLocaleString('tr-TR')} m · ${b.year}`+(loc?' · '+esc(locText(loc)):''),html:h,after:body=>{const c=body.querySelector('canvas[data-det]');if(c)startDet(c,()=>mine?(boatById(b.id)||b):b)}}},'boat');
function avCol(s){return TIER_COLOR[1+hash(String(s))%5]}
/* ================= AVATAR (kişiselleştirilebilir karakter) ================= */
const AVO={
 g:[['e','Erkek'],['k','Kadın']],
 h:[['kisa','Kısa'],['yan','Yana taralı'],['dalga','Dalgalı'],['kivir','Kıvırcık'],['uzun','Uzun'],['topuz','Topuz'],['at','At kuyruğu'],['kel','Kel']],
 hc:[['#1d1b20','Siyah'],['#4a2f22','Koyu kahve'],['#8a5a33','Kumral'],['#e3bd5e','Sarı'],['#b5472b','Kızıl'],['#b9bac4','Gri'],['#ff7eb6','Pembe'],['#4aa3ff','Mavi']],
 e:[['#5b3a1e','Kahve'],['#8a6d2e','Ela'],['#3f8f4a','Yeşil'],['#3a7bd5','Mavi'],['#7d8a96','Gri'],['#222222','Siyah']],
 s:[['#ffe3cf','Açık'],['#f6c9a0','Buğday'],['#e0a878','Esmer'],['#c68650','Bronz'],['#8d5a34','Koyu'],['#5c3a22','Çok koyu']],
 gl:[['','Yok'],['yuv','Yuvarlak'],['kare','Kare'],['gunes','Güneş gözlüğü']],
 hat:[['','Yok'],['kaptan','Kaptan şapkası']],
 bg:[['#7ec8e3','Deniz'],['#ffc83d','Güneş'],['#ff8a7a','Mercan'],['#9b8cff','Lila'],['#59c98b','Yosun'],['#2f4858','Gece']]
};
const AV_DEF={g:'e',h:'kisa',hc:'#4a2f22',e:'#5b3a1e',s:'#f6c9a0',gl:'',hat:'',bg:'#7ec8e3'};
function avClean(a){if(!a||typeof a!=='object')return null;const o={};for(const k in AV_DEF){const v=a[k];o[k]=AVO[k].some(x=>x[0]===v)?v:AV_DEF[k]}return o}
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const m=f<0?0:255,t=Math.abs(f);r=Math.round(r+(m-r)*t);g=Math.round(g+(m-g)*t);b=Math.round(b+(m-b)*t);return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
function avSvg(a){a=avClean(a)||AV_DEF;const k=a.g==='k',H=a.hc,Hd=shade(H,-.28),Hl=shade(H,.22),sk=a.s,skd=shade(sk,-.14),cap=a.hat==='kaptan';let back='',front='';
 /* yüz y=25..71 arası: saç tepesi y≈14'te, alın çizgisi y≈34'te; böylece saç kafayı gerçekten örter */
 const dome=(low)=>`M25.5 ${low} C20 3 80 3 74.5 ${low}`,ln=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w||1.6}" fill="none" stroke-linecap="round"/>`,shine=ln('M34 24 C38 18 45 15.5 52 15.6',Hl,2.4);
 const cs=l=>l.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${H}"/>`).join('');
 if(a.h==='uzun')back=`<path d="M23 44 C16 4 84 4 77 44 C78 58 82 72 80 88 C70 93 30 93 20 88 C18 72 22 58 23 44Z" fill="${Hd}"/>`;
 if(a.h==='dalga')back=`<path d="M23 44 C17 5 83 5 77 44 C82 50 77 55 80 61 C82 68 75 72 70 69 L30 69 C25 72 18 68 20 61 C23 55 18 50 23 44Z" fill="${Hd}"/>`;
 if(a.h==='topuz')back=cap?`<circle cx="50" cy="70" r="27" fill="${Hd}" opacity="0"/><circle cx="76" cy="60" r="8.5" fill="${H}"/>`:`<circle cx="50" cy="10.5" r="10" fill="${H}"/>${ln('M43.5 9 C46 4.5 54 4.5 56.5 9',Hl,1.8)}${ln('M42 15.5 C46 19 54 19 58 15.5',Hd,2)}`;
 if(a.h==='at')back=`<path d="M68 20 C90 18 95 44 86 60 C83 68 78 74 73 76 C77 64 79 50 70 38Z" fill="${H}"/>${ln('M77 28 C87 36 86 52 80 65',Hd,1.8)}<circle cx="73" cy="26" r="3.6" fill="#ff5d4f"/>`;
 if(a.h==='kivir')back=cs([[25,47,8],[75,47,8],[23,37,8.5],[77,37,8.5],[27,26,9.5],[73,26,9.5]]);
 if(a.h!=='kel')back+=`<path d="${dome(47)}Z" fill="${a.h==='uzun'||a.h==='dalga'?Hd:H}"/>`;/* şakakta boşluk kalmasın */
 front={
  kisa:`<path d="${dome(46)} C73.6 41 72 37.5 69 35 C66 37 63.5 36.5 61.5 33.5 C58 37.5 54 37.5 51 33.8 C47.5 37.8 43.5 37.5 40.5 34 C37.5 37 34 37 31 35 C28 37.5 26.4 41 25.5 46Z" fill="${H}"/>${shine}`,
  yan:`<path d="${dome(46)} C73.8 40 71.5 36 68 33.5 C58 38.5 45 37.5 36.5 28.5 C35 33.5 29.5 37 25.5 46Z" fill="${H}"/>${ln('M36.5 28.5 C35.8 24 37 19.5 40 16.5',Hd,1.5)}${ln('M41 28 C49 33 58 33.5 66 30',Hd,1.3)}${ln('M45 18.5 C52 16.5 60 18 65 22.5',Hl,2.2)}`,
  dalga:`<path d="${dome(53)} C72 49 73.5 44 70.5 40 C67.5 40 66 37 65.5 34 C61 38.5 56 37.5 53 32.5 C49 38 42.5 38.5 38.5 34 C37.5 37.5 34 39.5 30 40 C26.5 44 28.5 49 25.5 53Z" fill="${H}"/>${shine}${ln('M57 18 C62 19.5 66.5 23 68.5 28',Hl,1.8)}`,
  kivir:cs([[33,30,8],[41,22,9.5],[50,18.5,9.5],[59,22,9.5],[67,30,8],[43,31,6.5],[50,30,7],[57,31,6.5],[29,38,5],[71,38,5]])+[[36,26],[45,20],[54,19],[63,25],[47,30],[56,31]].map(([x,y])=>ln(`M${x-3} ${y+1} A3.2 3.2 0 1 1 ${x+2.4} ${y+2}`,Hd,1.2)).join(''),
  uzun:`<path d="${dome(62)} C71.5 57 72.5 47 69 40.5 C61 39 55 34 52.5 27.5 C48 35 40 40 31 41 C27.5 47 28.5 57 25.5 62Z" fill="${H}"/>${shine}${ln('M52.5 27.5 C52.6 23 53.5 19 55 16',Hd,1.4)}${ln('M60 20 C66 24 69.5 31 70.5 38',Hl,1.8)}`,
  topuz:`<path d="${dome(45)} C73 38 66 32.5 50 32 C34 32.5 27 38 25.5 45Z" fill="${H}"/>${ln('M38 31.5 C39.5 25 43 20 47 17',Hd,1.2)}${ln('M62 31.5 C60.5 25 57 20 53 17',Hd,1.2)}${ln('M31 30 C33 25 36 21.5 39.5 19',Hl,2)}`,
  at:`<path d="${dome(45)} C73 39 68 33.5 57 31.5 C48 38 36 38.5 30 37.5 C27.8 39.5 26.4 42 25.5 45Z" fill="${H}"/>${ln('M57 31.5 C62 28 67 26.5 72 26',Hd,1.3)}${shine}`,
  kel:cap?'':`<path d="M38 31 C41 28.5 45 27.6 49 27.8" stroke="#fff" stroke-width="2.4" opacity=".45" fill="none" stroke-linecap="round"/>`}[a.h]||'';
 const eye=(x)=>`<ellipse cx="${x}" cy="48" rx="4.6" ry="${k?4:3.6}" fill="#fff"/><circle cx="${x}" cy="48.3" r="2.5" fill="${a.e}"/><circle cx="${x}" cy="48.3" r="1.15" fill="#111"/><circle cx="${x+.9}" cy="47.3" r=".7" fill="#fff"/>`+(k?`<path d="M${x-4.6} 46 L${x-6.2} 44.4 M${x+4.6} 46 L${x+6.2} 44.4" stroke="#222" stroke-width="1.1" stroke-linecap="round"/>`:'');
 const brow=k?`<path d="M36 41.5 Q41 39 46 41" stroke="${Hd}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M54 41 Q59 39 64 41.5" stroke="${Hd}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`:`<path d="M35.5 42 Q41 39.6 46.5 41.6" stroke="${Hd}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M53.5 41.6 Q59 39.6 64.5 42" stroke="${Hd}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 let gl='';if(a.gl==='yuv')gl=`<g fill="none" stroke="#1d1d22" stroke-width="1.8"><circle cx="41" cy="48" r="6.2"/><circle cx="59" cy="48" r="6.2"/><path d="M47.2 47.5 Q50 46 52.8 47.5 M34.8 47 L29 45 M65.2 47 L71 45"/></g>`;
 if(a.gl==='kare')gl=`<g fill="none" stroke="#1d1d22" stroke-width="1.8"><rect x="34" y="43" width="13" height="10" rx="2"/><rect x="53" y="43" width="13" height="10" rx="2"/><path d="M47 47 L53 47 M34 46 L29 44.5 M66 46 L71 44.5"/></g>`;
 if(a.gl==='gunes')gl=`<g stroke="#111" stroke-width="1.5"><path d="M33 43 H48 V50 Q47 55 40.5 55 Q34 55 33 50Z" fill="#1f2a36"/><path d="M52 43 H67 V50 Q66 55 59.5 55 Q53 55 52 50Z" fill="#1f2a36"/><path d="M48 45 L52 45 M33 45 L29 44 M67 45 L71 44" fill="none"/></g><path d="M36 45.5 L41 45.5" stroke="#fff" stroke-width="1.2" opacity=".5"/>`;
 const hat=a.hat==='kaptan'?`<path d="M22 29 C10 22 20 7 50 7 C80 7 90 22 78 29 Z" fill="#fff" stroke="#d7dde3" stroke-width="1"/><path d="M22 27.5 Q50 21 78 27.5 L77 36 Q50 30 23 36Z" fill="#1d3557"/><path d="M25 34.8 Q50 29.5 75 34.8 Q70 41.5 50 41 Q30 41.5 25 34.8Z" fill="#15191f"/><circle cx="50" cy="20" r="5" fill="#ffc83d"/><path d="M50 17 V23 M47.8 19.2 H52.2 M47.2 21.6 Q50 24.6 52.8 21.6" stroke="#7a5200" stroke-width="1" fill="none"/>`:'';
 const body=`<path d="M${k?20:16} 100 C${k?22:18} 80 36 72 50 72 C64 72 ${k?78:82} 80 ${k?80:84} 100 Z" fill="#1d3557"/><path d="M42 72 L50 84 L58 72 Z" fill="#fff"/><path d="M45 74 L50 81 L55 74" fill="none" stroke="#e63946" stroke-width="1.6"/>`;
 return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${a.bg}"/>${back}${body}<rect x="44" y="62" width="12" height="12" rx="4" fill="${skd}"/><circle cx="28" cy="50" r="4.2" fill="${skd}"/><circle cx="72" cy="50" r="4.2" fill="${skd}"/><ellipse cx="50" cy="48" rx="22" ry="${k?23:22.5}" fill="${sk}"/>${front}${brow}${eye(41)}${eye(59)}<path d="M49.3 50 Q48 54.5 50.6 54.8" stroke="${skd}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M43.5 58.5 Q50 63.5 56.5 58.5" stroke="#a2412f" stroke-width="2.2" fill="${k?'#e8737a':'none'}" stroke-linecap="round"/>${k?`<circle cx="35" cy="56" r="3.2" fill="#ff8fa3" opacity=".35"/><circle cx="65" cy="56" r="3.2" fill="#ff8fa3" opacity=".35"/>`:''}${gl}${hat}</svg>`}
/* avatar ya da baş harf: .av kutusunun içi */
function avIn(av,nick){return av?avSvg(av):esc(String(nick||'?').slice(0,1).toUpperCase())}
function avSpan(cls,av,nick){return`<span class="${cls}${av?' hasav':''}" style="background:${av?'transparent':avCol(nick)}">${avIn(av,nick)}</span>`}
let AVE=null;
function avEdit(){AVE=Object.assign({},avClean(S.av)||AV_DEF);avDraw()}
function avDraw(){const row=(k,t)=>`<div class="avrow"><small>${t}</small><div class="avopts">${AVO[k].map(([v,n])=>k==='hc'||k==='e'||k==='s'||k==='bg'?`<button class="avc${AVE[k]===v?' on':''}" data-a="avset" data-k="${k}" data-v="${v}" title="${n}" aria-label="${n}" style="background:${v}"></button>`:`<button class="chipb${AVE[k]===v?' on':''}" data-a="avset" data-k="${k}" data-v="${v}">${n}</button>`).join('')}</div></div>`;
 modal(`<h2>Avatarın</h2><div class="avprev">${avSvg(AVE)}</div><div class="avscroll">${row('g','Cinsiyet')}${row('h','Saç şekli')}${row('hc','Saç rengi')}${row('e','Göz rengi')}${row('s','Ten rengi')}${row('gl','Gözlük')}${row('hat','Şapka')}${row('bg','Arka plan')}</div><div class="row end" style="margin-top:12px"><button class="btn alt" data-a="mclose">Vazgeç</button><button class="btn gold" data-a="avsave">Kaydet</button></div>`)}
function avSet(k,v){if(!AVE||!AVO[k])return;AVE[k]=v;if(k==='g'){if(v==='k'&&['kisa','yan','kel'].includes(AVE.h))AVE.h='uzun';if(v==='e'&&['uzun','topuz','at'].includes(AVE.h))AVE.h='kisa'}const p=$('.avprev');if(p)p.innerHTML=avSvg(AVE);document.querySelectorAll('[data-a="avset"][data-k="'+k+'"]').forEach(b=>b.classList.toggle('on',b.dataset.v===v));if(k==='g')document.querySelectorAll('[data-a="avset"][data-k="h"]').forEach(b=>b.classList.toggle('on',b.dataset.v===AVE.h))}
function avSave(){S.av=avClean(AVE);mark();publish();closeModal();hud();refreshSheet();toast('Avatarın kaydedildi')}


/* --- Marinaya bağlama --- */
const sMoorList=shKey(function(id){const b=boatById(id);if(!b)return{title:'—',html:''};const f=totalFame();
 const list=MARINAS.slice().sort((a,c)=>{const la=marinaLocked(a.id,b.len,f)?1:0,lc=marinaLocked(c.id,b.len,f)?1:0;if(la!==lc)return la-lc;return la?(a.tier-c.tier):((c.tier-a.tier)||(berthPrice(a.id,b.len)-berthPrice(c.id,b.len)))});
 const rows=list.map(m=>{const lk=marinaLocked(m.id,b.len,f),pr=berthPrice(m.id,b.len),poor=S.cash<pr;
  return`<button class="li${lk?' lk':''}" data-a="${lk?'locked':'moorgo'}" data-b="${id}" data-m="${m.id}" data-w="${esc(lk||'')}"><span class="dot" style="background:${TIER_COLOR[m.tier]}"></span><span class="t"><b>${m.short} ${lk?'🔒':''}</b><small>${m.city} · ${TIER_NAME[m.tier]} · gelir ×${TIER_INC[m.tier].toLocaleString('tr-TR')}${KINDS[b.kind].trips==='fish'&&fishSea(m.id)?' · 🐟 bol balık ×1,2':''}</small>${lk?`<small class="bad">Kilitli · ${lk}</small>`:''}</span><b class="${poor&&!lk?'bad':''}">${money(pr)}</b></button>`}).join('');
 const nOpen=list.filter(m=>!marinaLocked(m.id,b.len,f)).length;
 return{title:'Nereye bağlayalım?',sub:`${esc(b.name)} · ${b.len} m · ün ${num(f)} · ${nOpen}/${list.length} marina açık`,size:'full',html:`<p class="muted">Bir marinaya dokun, boş yeri biz bulalım. Ucuz limanlar herkese açık; lüks marinalar büyük tekne ve ün ister.</p><div class="list">${rows}</div><div class="note">Yer bedeli bir kez ödenir, iskeleden ayrılınca yarısı iade edilir. Pahalı marina daha çok misafir çeker: gelir çarpanı yüksektir.</div>`}},'moorlist');
function moorGo(id,mid){const b=boatById(id);if(!b)return;const lk=marinaLocked(mid,b.len,totalFame());if(lk)return toast(MARINA[mid].short+' kilitli · '+lk);
 const pr=berthPrice(mid,b.len);if(S.cash<pr)return toast(`${MARINA[mid].short} için ${money(pr-S.cash)} daha lazım`);
 const n=secCount(mid);let sl=null,sec=1;for(let k=1;k<=n;k++){sl=freeSlot(mid,k,b);if(sl){sec=k;break}}
 if(!sl)return toast('Bu marinada uygun boş yer kalmadı');
 pickIn(id,mid)}
const sSlot=shKey(function(mid,sec,sid){const m=MARINA[mid],L=lay(mid,sec),sl=L.byId[sid],S2=SLOT[sl.cls],nm=`${sl.pier==='R'?'Mega rıhtım':sl.pier==='M'?'Giga rıhtım':sl.pier+' iskelesi'} ${sl.num}`;
 const mine=S.boats.filter(b=>!(b.loc&&b.loc.mid===mid&&b.loc.sec===sec&&b.loc.slot===sid)).sort((a,b)=>(a.loc?1:0)-(b.loc?1:0)||(slotFits(sl.cls,b.len)?1:0)-(slotFits(sl.cls,a.len)?1:0));
 const stH=`<div class="stats" style="margin-top:12px"><div class="stat"><small>Yer tipi</small><b>${S2.label}</b></div><div class="stat"><small>En fazla</small><b>${S2.max} m</b></div><div class="stat"><small>Gelir çarpanı</small><b>×${TIER_INC[m.tier].toLocaleString('tr-TR')}</b></div></div>`;let h='';
 if(occupant(mid,sec,sl))h+=`<div class="note">Bu yer az önce doldu.</div>`;
 else h+=`<h3>Bu yere yerleştirmek ister misin?</h3><div class="list">${mine.map(b=>{const fit=slotFits(sl.cls,b.len),lk=marinaLocked(mid,b.len,totalFame())||tutLock(mid),pr=berthPrice(mid,b.len),why=!fit?slotWhy(sl.cls,b.len):lk?lk:b.trip?'Seferde':'';return`<div class="li"><span class="t"><b>${esc(b.name)}</b><small>${KINDS[b.kind].name} · ${b.len} m${b.loc?' · şu an '+esc(MARINA[b.loc.mid].short):''}</small><small>${why?`<b class="bad">${why}</b>`:'Yer bedeli '+money(pr)}</small></span><button class="btn sm" data-a="domoor" data-b="${b.id}" data-m="${mid}" data-s="${sec}" data-sl="${sid}" ${why||S.cash<pr?'disabled':''}>${why?'—':S.cash<pr?'Para yetmez':b.loc?'Buraya taşı':'Yerleştir'}</button></div>`}).join('')||'<p class="muted">Teknen yok.</p>'}</div>`;
 h+=stH;
 return{title:nm,sub:`${m.name} · Bölüm ${sec}`,html:h}},'slot');
const sConfirm=shKey(function(id,mid,sec,slot){const b=boatById(id),L=lay(mid,sec),sl=L.byId[slot],price=berthPrice(mid,b.len),m=MARINA[mid];const est=ECO*nbMul()*((KINDS[b.kind].trips==='fish'&&fishSea(mid))?FISH_SEA:1)*boatGross(b)*TIER_INC[m.tier]*fameMul()-boatSal(b);
 return{title:'Yer kirala',sub:`${m.name} · Bölüm ${sec}`,html:`<button class="btn wide" data-a="domoor" data-b="${id}" data-m="${mid}" data-s="${sec}" data-sl="${slot}" ${S.cash<price?'disabled':''}>${S.cash<price?'Bakiye yetersiz':'Bağla · '+money(price)}</button>
 <button class="btn alt wide" style="margin:8px 0 12px" data-a="pickin" data-b="${id}" data-m="${mid}">Yerini kendim seçeyim</button>
 <div class="stats"><div class="stat"><small>İskele</small><b>${sl.pier==='R'?'Mega rıhtım':sl.pier} · ${sl.num}</b></div><div class="stat"><small>Yer</small><b>${SLOT[sl.cls].label} ≤${SLOT[sl.cls].max} m</b></div><div class="stat"><small>Pasif gelir</small><b class="okc">${money(est)}/dk</b></div></div>
 <dl class="spec"><dt>Tekne</dt><dd>${esc(b.name)} · ${b.len} m</dd><dt>Marina</dt><dd>${TIER_NAME[m.tier]} · ${stars(m.tier)}</dd><dt>Yer bedeli</dt><dd>${money(price)}</dd><dt>Bakiyen</dt><dd>${money(S.cash)}</dd>${b.loc?`<dt>Eski yer iadesi</dt><dd>${money((b.loc.price||0)*.5)}</dd>`:''}</dl>`}},'confirm');

/* --- Marina --- */
const sMarina=shKey(function(mid){const m=MARINA[mid],L=lay(mid,V.sec);let occ=0,live=0;for(const sl of L.slots){const o=occupant(mid,V.sec,sl);if(o){occ++;if(o.live)live++}}
 const myHere=S.boats.filter(b=>b.loc&&b.loc.mid===mid);
 let h=`<div class="stats"><div class="stat"><small>Bu bölümde yer</small><b>${num(L.slots.length)}</b></div><div class="stat"><small>Boş</small><b class="okc">${num(L.slots.length-occ)}</b></div><div class="stat"><small>Gelir çarpanı</small><b>×${TIER_INC[m.tier].toLocaleString('tr-TR')}</b></div></div>`;
 h+=`<p class="muted">${TIER_NAME[m.tier]} · ${secCount(mid)} bölüm · bölümler dolunca yenisi açılır. ${live?live+' oyuncu teknesi bu bölümde. ':''}Kırmızı çerçeveli etiketler diğer kaptanlar.</p>`;
 h+=`<div class="row2"><button class="btn" data-a="moorhere" data-m="${mid}">${ic('anchor')}Teknemi buraya bağla</button><button class="btn alt" data-a="shares" data-m="${mid}">${ic('chart')}Hissedar ol</button></div>`;
 if(m.tier>=4)h+=`<button class="btn luxbtn wide" data-a="lux">💎 Lüks Butik <small>${m.short}'in en özel mağazaları</small></button>`;
 if(fishSea(mid))h+=`<div class="note">🐟 Bol balık bölgesi: balıkçı ve trol teknelerinin geliri ×1,2.</div>`;
 if(myHere.length)h+=`<h3>Buradaki teknelerin</h3><div class="tags">${myHere.map(b=>`<button class="chip me big" data-a="show" data-b="${b.id}">★ ${esc(b.name)} · B${b.loc.sec} ${esc(b.loc.slot)}</button>`).join('')}</div>`;
 h+=`<div class="card"><div class="row between"><span class="t"><b>Giriş şartı</b><small class="muted">${TIER_MINLEN[m.tier]?'En az '+TIER_MINLEN[m.tier]+' m tekne':'Boy şartı yok'}${TIER_FAME[m.tier]?' · '+TIER_FAME[m.tier]+' ün puanı':''}</small></span><b class="${totalFame()>=TIER_FAME[m.tier]?'okc':'bad'}">Ünün ${num(totalFame())}</b></div></div>`;
 h+=`<h3>Yer fiyatları</h3><div class="prices">${[8,14,24,45].map(L2=>`<div><small>${L2} m tekne</small><b>${money(berthPrice(mid,L2))}</b></div>`).join('')}</div>`;
 return{title:m.name,sub:`${m.city} · <span class="st">${stars(m.tier)}</span> · Bölüm ${V.sec}/${secCount(mid)}`,html:h,after:body=>{const i=body.querySelector('#msq');if(i)i.addEventListener('input',()=>marinaSearch(mid,i.value))}}},'marina');
function marinaSearch(mid,qs){const out=$('#msr');if(!out)return;qs=qs.trim().toLocaleLowerCase('tr');if(qs.length<2){out.innerHTML='';return}const L=lay(mid,V.sec),r=[];for(const sl of L.slots){const o=occupant(mid,V.sec,sl);if(!o)continue;const nick=o.mine?S.nick:(o.owner?o.owner.nick:'');if(nick.toLocaleLowerCase('tr').includes(qs)||o.boat.name.toLocaleLowerCase('tr').includes(qs))r.push({sl,o,nick});if(r.length>=20)break}
 out.innerHTML=r.length?r.map(x=>`<button class="li" data-a="goslot2" data-sl="${x.sl.id}"><span class="t"><b>${esc(x.o.boat.name)}</b><small>${esc(x.nick)}${x.o.npc?' · NPC':''} · ${x.sl.pier==='R'?'Mega rıhtım':x.sl.pier+' iskelesi'} ${x.sl.num}</small></span>${ic('locate')}</button>`).join(''):'<p class="muted">Sonuç yok</p>'}
const CAP={};

/* --- İşletme & hisse --- */
const sShares=shKey(function(mid){const m=MARINA[mid],L=lay(mid,V.sec);const rows=L.biz.map(z=>{const inf=bizOf(mid,z.id);if(inf.empty)return'';const my=S.shares[mid+'|'+z.id]||0,av=availShares(mid,z.id);
  return`<div class="li"><span class="dot" style="background:${BIZ[inf.type].c}"></span><span class="t"><b>${esc(inf.name)}${my?` <span class="chip me">${my} hisse</span>`:''}</b><small>${BIZ[inf.type].name} · değer ${money(inf.v)}</small><small class="okc">1 hisse ${money(inf.div*60)}/saat · hisse ${money(inf.price)} · satışta ${av}</small></span><button class="btn sm" data-a="biz" data-m="${mid}" data-z="${z.id}">Ortak ol</button></div>`}).join('');
 const empt=L.biz.filter(z=>bizOf(mid,z.id).empty);
 let h=`<p class="muted">Bir işletmenin hissesini al, gelirinden payını kazan. Her işletme 100 hisseye bölünür. <b>Hisseler oyun kapalıyken de kazandırır</b>: ilk 12 saat tam, sonraki 12 saat ¼, daha sonrası 1/10. Sık uğra!${totalFame()<SHARE_FAME?` <b class="bad">Hisse için ${SHARE_FAME} ün gerekir (şu an ${num(totalFame())}).</b>`:''}</p><div class="list">${rows}</div>`;
 if(empt.length)h+=`<button class="li" data-a="lot" data-m="${mid}" data-z="${empt[0].id}"><span class="dot dash"></span><span class="t"><b>${empt.length} boş arsa</b><small>Kendi tesisini kur, kurucu ortak ol</small></span>${ic('build')}</button>`;
 return{title:'Hissedar ol',sub:`${m.name} · Bölüm ${V.sec}`,html:h}},'shares');
const sBiz=shKey(function(mid,zid){const z=bizOf(mid,zid),m=MARINA[mid];if(!z||z.empty)return sLot(mid,zid);const k=mid+'|'+zid,my=S.shares[k]||0,av=availShares(mid,zid);
 const holders=(Net.shares[mid]||[]).filter(d=>d.biz===zid&&d.n>0).sort((a,b)=>b.n-a.n);const others=holders.filter(d=>d.uid!==Net.uid).reduce((a,d)=>a+d.n,0);
 const seg=[...(z.npc?[[z.npc,'#90a4ae','Kurucular (NPC)']]:[]),[others,'#2f8fe0','Diğer oyuncular'],[my,'#ff5d4f','Sen'],[av,'#d6e9f0','Satışta']];
 let h=`<div class="bizhead" style="--c:${BIZ[z.type].c}"><canvas class="bizcv" width="10" height="10" data-biz="1"></canvas><div><b>${BIZ[z.type].name}</b><small>${m.name} · Bölüm ${zid.split('-')[0]}${z.built?' · kurucu: '+esc(z.founder):''}</small></div></div>`;
 h+=`<div class="stats"><div class="stat"><small>Şirket değeri</small><b>${money(z.v)}</b></div><div class="stat"><small>Hisse fiyatı</small><b>${money(z.price)}</b></div><div class="stat"><small>Temettü / hisse</small><b class="okc">${money(z.div*60)}/saat</b></div></div>`;
 h+=`<h3>Ortaklık yapısı · 100 hisse</h3><div class="bar">${seg.map(([n,c])=>n>0?`<i style="width:${n}%;background:${c}"></i>`:'').join('')}</div><div class="legend">${seg.map(([n,c,t])=>`<span><i style="background:${c}"></i>${t} ${n}</span>`).join('')}</div>`;
 const gate=totalFame()<SHARE_FAME?`Hisse almak için ${SHARE_FAME} ün puanı gerekir (şu an ${num(totalFame())}).`:'';
 if(gate)h+=`<div class="note">${esc(gate)}</div>`;
 h+=`<div class="card"><div class="row between"><span>Senin payın</span><b>${my} hisse · ${money(my*z.price)}</b></div><small class="muted">Gelirin: ${money(my*z.div*60)}/saat · günde ${money(my*z.div*1440)} · Satışta ${av} hisse</small><small class="okc" style="display:block;margin-top:4px">🕐 Hisseler oyun kapalıyken de kazandırır: ilk 12 saat tam, sonraki 12 saat ¼, daha sonrası 1/10. Sık uğra!</small><div class="row" style="margin-top:10px">${[1,5,10].map(n=>`<button class="btn sm" data-a="buys" data-m="${mid}" data-z="${zid}" data-n="${n}" ${av<n||S.cash<n*z.price?'disabled':''}>${n} al · ${money(n*z.price)}</button>`).join('')}${av>10?`<button class="btn alt sm" data-a="buys" data-m="${mid}" data-z="${zid}" data-n="${Math.min(av,Math.floor(S.cash/z.price))}" ${S.cash<z.price?'disabled':''}>Alabildiğin kadar</button>`:''}</div>${my?`<div class="row" style="margin-top:8px"><button class="btn alt sm" data-a="sells" data-m="${mid}" data-z="${zid}" data-n="1">1 sat</button><button class="btn alt sm" data-a="sells" data-m="${mid}" data-z="${zid}" data-n="${my}">Tümünü sat</button></div>`:''}</div>`;
 h+=`<h3>Hissedarlar</h3><div class="list">${z.npc?`<div class="li"><span class="av sm2" style="background:#90a4ae">K</span><span class="t"><b>Kurucu ortaklar</b><small>NPC</small></span><b>${z.npc}</b></div>`:''}${holders.map(d=>`<button class="li" data-a="prof" data-u="${esc(d.uid)}"><span class="av sm2" style="background:${avCol(d.nick)}">${esc(String(d.nick||'?').slice(0,1).toUpperCase())}</span><span class="t"><b>${esc(d.nick)}</b><small>${d.uid===Net.uid?'Sen':'Oyuncu'}</small></span><b>${d.n}</b></button>`).join('')}${!holders.length&&my?`<div class="li"><span class="av sm2" style="background:#ff5d4f">${esc(S.nick.slice(0,1).toUpperCase())}</span><span class="t"><b>${esc(S.nick)}</b><small>Sen</small></span><b>${my}</b></div>`:''}</div>`;
 if(Net.state!=='online')h+=`<div class="note">Çevrim dışısın: diğer oyuncuların hisseleri görünmüyor.</div>`;
 return{title:z.name,sub:`${BIZ[z.type].name} · ${m.short}`,html:h,after:body=>{const c=body.querySelector('canvas[data-biz]');if(c){const d=Math.min(2,devicePixelRatio||1);c.width=56*d;c.height=56*d;const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);drawBizTile(g,{x:2,y:2,w:52,h:52},0,1,z.type,z.built)}}}},'biz');
const sLot=shKey(function(mid,zid){const m=MARINA[mid];return{title:'Boş arsa',sub:`${m.name} · Bölüm ${zid.split('-')[0]}`,html:`<p class="muted">Arsaya bir tesis kur: şirketin %60'ı (60 hisse) senin olur, kalan 40 hisseyi diğer oyuncular satın alabilir.</p><div class="list">${Object.keys(BIZ).filter(t=>!BIZ[t].special).map(t=>{const v=Math.round(BIZ[t].v*TIER_PRICE[m.tier]/1000)*1000,c=Math.round(v*.6);return`<div class="li"><span class="dot" style="background:${BIZ[t].c}"></span><span class="t"><b>${BIZ[t].name}</b><small>Değer ${money(v)} · senin temettün ${money(60*v/100*DIV_RATE)}/dk</small></span><button class="btn sm" data-a="buildlot" data-m="${mid}" data-z="${zid}" data-t="${t}" ${S.cash<c?'disabled':''}>${money(c)}</button></div>`}).join('')}</div>`}},'lot');

/* --- Tersane --- */
const sYard=shKey(function(){MINI={};const n=S.prod.length;let h=`<button class="webad" data-a="ilan"><span class="wa-l">🌐</span><span><b>yachtımdan.com</b><small>Kaptanlardan ikinci el tekne al, kendi tekneni sat</small></span><span class="wa-go">›</span></button><div class="seg">${[['pazar','Hazır yatlar'],['tasarla','Tasarla'],['uretim',`Üretim${n?' ('+n+')':''}`],['muh','Mühendislik']].map(([k,t])=>`<button class="${YT===k?'on':''}" data-a="yt" data-t="${k}">${t}</button>`).join('')}</div>`;
 if(YT==='tasarla'){fixDesign();const R=DESIGN[D.kind],b=designBoat(),cap=deckCap(b),used=D.amen.reduce((a,x)=>a+AMEN[x].size,0),price=orderPrice(D),tm=prodTime(D),est=ECO*nbMul()*boatGross(b)*TIER_INC[3];
  h+=`<div class="seg sm"><button class="${dvOf(b)==='3d'?'on':''}" data-a="dv" data-v="3d">3B · döndür</button><button class="${dvOf(b)==='top'?'on':''}" data-a="dv" data-v="top">Kuş bakışı</button><button class="${dvOf(b)==='cut'?'on':''}" data-a="dv" data-v="cut">Yan görünüş</button></div><div class="cvwrap"><canvas class="boatcv" data-det="1"></canvas></div>
  <h3>Tip</h3><div class="opts">${Object.keys(DESIGN).map(k=>`<button class="opt ${D.kind===k?'on':''}" data-a="dk" data-k="${k}">${KINDS[k].name}</button>`).join('')}</div>
  <h3>Boy <b id="dlv">${D.len} m</b></h3><input type="range" id="dlen" min="${R.min}" max="${dMax(D.kind)}" step="1" value="${D.len}" aria-label="Boy">${D.kind==='superyat'&&dockMax()<R.max?`<small class="muted">Kuru havuzun en fazla ${dockMax()} m alıyor. 180 m'ye kadar büyütmek için <button class="lnk" data-a="yt" data-t="muh">Mühendislik</button> sekmesine bak.</small>`:D.kind==='superyat'&&D.len>72?'<small class="muted">72 m üstü yatlar sadece 5 yıldızlı marinaların giga rıhtımına bağlanır.</small>':''}
  ${decksMax(D.kind)>1?`<h3>Kat sayısı</h3><div class="opts">${Array.from({length:decksMax(D.kind)},(_,i)=>`<button class="opt ${D.decks===i+1?'on':''}" data-a="dd" data-n="${i+1}">${i+1} kat</button>`).join('')}</div>`:''}
  <h3>Gövde rengi</h3><div class="opts">${HULL_SWATCH.map(c=>`<button class="sw ${D.color===c?'on':''}" style="background:${c}" data-a="dc" data-c="${c}" aria-label="Renk ${c}"></button>`).join('')}</div>
  <h3>Motor</h3><div class="opts">${ENGINES.map(e=>{const en=engineFor(D.kind,D.len,e.m);return`<button class="opt ${D.eng===e.id?'on':''}" data-a="de" data-e="${e.id}">${e.name}<small>${en.n>1?en.n+'×':''}${num(en.hp)} HP</small></button>`}).join('')}</div>
  ${cap?`<h3>Aktiviteler <small id="dcap">${used}/${cap} alan</small></h3><div class="opts" id="dam">${amenOpts(cap,used)}</div>`:`<p class="muted">Balıkçı teknelerinde aktivite alanı yok; av seferleriyle kazanır.${D.kind==='balikci'?' Karadeniz marinalarında gelir ×1,2.':''}</p>`}
  <h3>İsim</h3><input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="dname" name="dname" aria-label="Yat adı" maxlength="20" placeholder="ör. Mavi Rüya…" value="${esc(D.name)}">
  <div class="card"><dl class="spec" id="dsum">${designSum(price,tm,est,b)}</dl></div>
  <button class="btn wide" data-a="build" id="dbuild" ${S.cash<price?'disabled':''}>${S.cash<price?'Bakiye yetersiz · '+money(price):'Üretime başla · '+money(price)}</button><div class="note">Prototipte üretim dakikalar sürer; gerçek oyunda saatler ve günler olacak. Elmasla hızlandırabilirsin.</div>`}
 else if(YT==='muh'){const dk=S.dock||0,nx=DOCK[dk+1];
  h+=`<div class="card"><div class="row between"><span class="t"><b>${DOCK[dk].name}</b><small>${DOCK[dk].d}</small></span><b>${DOCK[dk].len} m</b></div>${nx?`<div class="row between"><span class="t"><b>Sonraki: ${nx.name}</b><small>${nx.d}</small></span><button class="btn sm" data-a="dock" ${S.cash<nx.cost?'disabled':''}>${money(nx.cost)}</button></div>`:'<p class="okc">En büyük havuza sahipsin. 180 m yat yapabilirsin.</p>'}</div>
  <p class="muted">Ar-Ge yatırımları tüm filona etki eder. Her seviye bir öncekinin 4 katı tutar.</p><div class="list">${Object.keys(TECH).map(k=>{const T2=TECH[k],l=tl(k),mx=T2.lv.length-1;return`<div class="li tech"><span class="t"><b>${T2.name} · Sv ${l}/${mx}</b><small>Şu an: <b>${T2.lv[l]}</b>${l<mx?' → '+T2.lv[l+1]:''}</small><small>${T2.eff} / seviye${l?' · toplam '+T2.eff.replace(/[0-9]+/,m=>String(+m*l)):''}</small></span>${l<mx?`<button class="btn alt sm" data-a="tech" data-k="${k}" ${S.cash<techCost(k,l)?'disabled':''}>${money(techCost(k,l))}</button>`:'<span class="chip">Maks.</span>'}</div>`}).join('')}</div>`}
 else if(YT==='pazar'){h+=`<div class="list">${MARKET.map((t,i)=>{const b={id:'mk'+i,name:t.name,kind:t.kind,len:t.len,color:t.color,decks:t.decks||1,eng:engineFor(t.kind,t.len,t.mult),amen:[],staff:[],up:{motor:0,gear:0}};const k=reg(b);return`<div class="li"><canvas class="mini" data-mini="${k}"></canvas><span class="t"><b>${t.name}</b><small>${KINDS[t.kind].name} · ${t.len} m · ${t.year} · ${b.eng.n>1?b.eng.n+'×':''}${num(b.eng.hp)} HP</small>${estHTML(Object.assign({},b,{paid:t.price,pm:t.pm||1}))}</span><button class="btn sm" data-a="buym" data-i="${i}" ${S.cash<t.price?'disabled':''}>${money(t.price)}</button></div>`}).join('')}</div><div class="note">Hazır tekneler hemen teslim edilir, istediğin kadar alabilirsin.</div>`}
 else{h+=S.prod.length?`<div class="list">${S.prod.map(p=>{const k=reg(p.boat),done=now()>=p.end;return`<div class="li"><canvas class="mini" data-mini="${k}"></canvas><span class="t"><b>${esc(p.boat.name)}</b><small>${KINDS[p.boat.kind].name} · ${p.boat.len} m</small>${done?'<small class="okc">Hazır!</small>':`<div class="pg" data-end="${p.end}" data-st="${p.start}"><i style="width:${clamp(100*(now()-p.start)/(p.end-p.start),0,100)}%"></i></div><small><b data-end="${p.end}">${cd((p.end-now())/1000)}</b> kaldı</small>`}</span>${done?`<button class="btn gold sm" data-a="deliver" data-p="${p.id}">Teslim al</button>`:`<button class="btn gemb sm" data-a="speed" data-p="${p.id}">${ic('bolt')}<i class="gem s"></i>${Math.max(1,Math.ceil((p.end-now())/45000))}</button>`}</div>`}).join('')}</div>`:`<p class="muted">Kızakta yat yok. Tasarla sekmesinden yeni bir yat üret.</p>`;h+=`<div class="note">Tersanede aynı anda 2 kızak var.</div>`}
 return{title:'Tersane',sub:`Bakiye ${money(S.cash)}`,html:h,size:'full',after:body=>{const c=body.querySelector('canvas[data-det]');if(c)startDet(c,()=>designBoat(),()=>dMax(D.kind));const r=body.querySelector('#dlen');if(r)r.addEventListener('input',()=>{D.len=+r.value;updDesign()});const nm=body.querySelector('#dname');if(nm)nm.addEventListener('input',()=>{D.name=nm.value})}}},'yard');
function amenOpts(cap,used){return Object.keys(AMEN).filter(a=>amenOk(D.kind,a)).map(a=>{const A=AMEN[a],on=D.amen.includes(a),dis=!on&&(D.len<A.min||used+A.size>cap);return`<button class="opt ${on?'on':''}" data-a="da" data-x="${a}" ${dis?'disabled':''}>${A.name}<small>${D.len<A.min?'≥'+A.min+' m':money(amenCost({kind:D.kind,len:D.len,decks:D.decks,paid:hullPrice(D)},a))+' · ★+'+A.fame}</small></button>`}).join('')}
function designSum(price,tm,est,b){const n=orderN(D.kind);return`<dt>Fiyat</dt><dd>${money(price)}${n?`<small class="muted"> · aynı tipten ${n} teknen var, sipariş +%${Math.round((Math.pow(1.3,n)-1)*100)}</small>`:''}</dd><dt>Üretim süresi</dt><dd>${dl(tm)}</dd><dt>Motor</dt><dd>${b.eng.n>1?b.eng.n+' × ':''}${num(b.eng.hp)} HP</dd><dt>Azami hız</dt><dd>${specsOf(b).vmax.toLocaleString('tr-TR')} knot</dd>${(()=>{const e=boatEst(Object.assign({},b,{paid:price,pm:1}));return`<dt>Tahmini pasif gelir</dt><dd class="okc">${money(e.pas)}/dk</dd>`+e.ts.map(x=>`<dt>${x.t.name}</dt><dd>${money(x.pay)} / ${dl(x.dur)}</dd>`).join('')+(crewFor(b).length?`<dt>Gerekli personel</dt><dd>${crewFor(b).map(k=>STAFF[k].name).join(', ')}</dd>`:'')})()}`}
function updDesign(){fixDesign();const b=designBoat(),cap=deckCap(b),used=D.amen.reduce((a,x)=>a+AMEN[x].size,0),price=orderPrice(D);const e=$('#dlv');if(e)e.textContent=D.len+' m';const am=$('#dam');if(am)am.innerHTML=amenOpts(cap,used);const dc=$('#dcap');if(dc)dc.textContent=used+'/'+cap+' alan';const sm=$('#dsum');if(sm)sm.innerHTML=designSum(price,prodTime(D),ECO*nbMul()*boatGross(b)*TIER_INC[3],b);const bt=$('#dbuild');if(bt){bt.disabled=S.cash<price;bt.textContent=S.cash<price?'Bakiye yetersiz · '+money(price):'Üretime başla · '+money(price)}}

/* --- Sıralama --- */
function rivalWealth(i){const base=1.2e6*Math.pow(2.05,i),mins=(now()-Date.UTC(2026,11,1))/60000;return Math.round(base*(1+Math.max(0,mins)*2e-5)*(1+.03*Math.sin(mins/90+i)))}
function rivals(){return RIVALS.map((n,i)=>({npc:true,nick:n,wealth:rivalWealth(i),fm:Math.round(Math.pow(Math.max(1,rivalWealth(i)),.3)),n:2+Math.floor(i*1.6),top:{name:BOAT_NAMES[(i*7)%BOAT_NAMES.length],kind:i>6?'superyat':i>3?'motoryat':'gulet',len:i>6?34+i*3:16+i*3}}))}
function meEntry(){const bs=S.boats.slice().sort((a,b)=>b.len-a.len);return{uid:Net.uid||'me',me:true,av:S.av||null,nick:S.nick,fm:totalFame(),wealth:wealth(),n:S.boats.length,ipm:totalIpm(),top:bs[0]?{name:bs[0].name,kind:bs[0].kind,len:bs[0].len}:null}}
function boardList(){const src=LBT==='un'&&Net.boardF?Net.boardF:Net.board;let a=(Net.state==='online'?src.filter(d=>d.uid!==Net.uid&&d.nick):[]).map(d=>Object.assign({},d));a.push(meEntry());if(showNpc)a=a.concat(rivals());const key=LBT==='filo'?(x=>x.n||0):LBT==='un'?(x=>x.fm||0):(x=>x.wealth||0);return a.sort((x,y)=>key(y)-key(x))}
function myRank(){if(!S)return 0;const a=boardList();return a.findIndex(x=>x.me)+1}
const sBoard=shKey(function(){const players=Net.state==='online'?Net.board.length:1;
 const RANKT=['servet','un','filo'].includes(LBT);let h=`<div class="seg scroll">${(RANKT?[['servet','💰 Servet'],['un','★ Ün'],['filo','⛵ Filo']]:[['chat','Sohbet'],['kulup','Kulüp'],['arkadas','Arkadaş'],['oneri','Öneri']]).map(([k,t])=>`<button class="${LBT===k?'on':''}" data-a="lbt" data-t="${k}">${t}${k==='chat'&&Net.chatNew?' •':''}</button>`).join('')}</div>`;
 if(LBT==='kulup'){const on=online();if(on&&(!Net.clubsT||now()-Net.clubsT>20000))loadClubs();const list=Net.clubList||[];
  if(!S.club){h+=`<div class="card"><b>Kendi kulübünü kur</b><p class="muted">Kurmak 50 elmas. Kulübün herkese görünür, oyuncular ücretsiz katılır. En fazla ${CLUB_MAX} kişi.</p><input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="clubN" name="clubN" aria-label="Kulüp adı" maxlength="24" placeholder="Kulüp adı (ör. Ege Kaptanları)…" ${on?'':'disabled'}><button class="btn gemb wide" data-a="clubnew" ${on?'':'disabled'}><i class="gem s"></i>50 · Kulüp kur</button></div>
   <h3>Kulüpler <small>${list.length} kulüp</small></h3><div class="list">${list.map(c=>`<div class="li"><span class="av sm2" style="background:${avCol(c.name)}">${esc(c.name.slice(0,1).toUpperCase())}</span><span class="t"><b>${esc(c.name)}</b><small>${c.members.length}/${CLUB_MAX} üye · kurucu ${esc(c.ownerNick||(c.members.find(m=>m.uid===c.owner)||{}).nick||'')}</small></span><button class="btn sm" data-a="clubjoin" data-c="${esc(c.code)}" ${on&&c.members.length<CLUB_MAX?'':'disabled'}>Katıl</button></div>`).join('')||`<p class="muted pad">${on?'Henüz kulüp yok. İlk kulübü sen kur!':'Kulüpleri görmek için çevrim içi ol.'}</p>`}</div>`;
   return{title:'Kulüpler',sub:on?'Katılmak ücretsiz':'Çevrim dışı',html:h}}
  const inf=Net.clubInfo,own=inf&&inf.owner===Net.uid,msgs=Net.clubMsgs||[];
  h+=`<div class="card clubhead"><div class="row between"><span class="t"><b>${esc(S.club.name)}</b><small>${inf?inf.members.length+'/'+CLUB_MAX+' üye':'Yükleniyor…'}${own?' · lider sensin':''}</small></span><span class="chip">Herkese açık</span></div></div>
  ${chestHtml()}${bigFishHtml()}
  <div id="clubBox" class="chat">${msgs.length?msgs.map(msgHTML).join(''):'<p class="muted pad">Kulüpte henüz mesaj yok. Ekibine ilk mesajı sen yaz.</p>'}</div>
  <div class="row nowrap chatbar"><input enterkeyhint="send" spellcheck="false" autocorrect="off" type="text" id="clubI" name="clubI" aria-label="Kulüp mesajı" maxlength="200" placeholder="${on?'Ekibine yaz…':'Çevrim dışısın'}" autocomplete="off" ${on?'':'disabled'}><button class="btn" data-a="clubsend" ${on?'':'disabled'}>${ic('send')}</button></div>
  ${inf?`<h3>Üyeler</h3><div class="list">${inf.members.slice().sort((a,b)=>roleRank(inf,b.uid)-roleRank(inf,a.uid)).map(m=>{const r=roleOf(inf,m.uid);return`<div class="li"><span class="av sm2" style="background:${avCol(m.nick)}">${esc(m.nick.slice(0,1).toUpperCase())}</span><span class="t"><b>${esc(m.nick)} <span class="mrole ${r}">${ROLE_NAME[r]}</span></b></span>${own&&m.uid!==Net.uid?`<button class="btn alt sm" data-a="clubmem" data-u="${esc(m.uid)}">Yönet</button>`:''}</div>`}).join('')}</div>`:''}
  <button class="btn alt wide danger" data-a="clubleave">Kulüpten ayrıl</button>`;
  return{title:S.club.name,sub:'Kulüp sohbeti',html:h,after:body=>{const box=body.querySelector('#clubBox');if(box){msgs.forEach((m,i)=>{const pp=box.children[i]&&box.children[i].querySelector('p');void pp});box.scrollTop=box.scrollHeight}const i=body.querySelector('#clubI');if(i)i.addEventListener('keydown',e=>{if(e.key==='Enter')sendClub(i.value)})}}}
 if(LBT==='arkadas'){h+=friendsHTML();return{title:'Arkadaşlar',sub:online()?'Para gönder, birlikte oyna':'Çevrim dışı',html:h}}
 if(LBT==='oneri'){const on=online(),KN={oneri:'Öneri',sikayet:'Şikayet',hata:'Hata',rapor:'⚑ Bildirim'},fmt=t=>new Date(t).toLocaleString('tr-TR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
  if(Net.fbMine==null&&on){Net.fbMine=[];loadFeedback()}
  h+=`<div class="card"><b>Şikayet ve öneri kutusu</b><p class="muted">Yazdıklarını sadece oyunun yapımcısı görür. Diğer oyuncular göremez.</p><div class="opts" style="margin:8px 0"><select id="fbK" aria-label="Tür"><option value="oneri">Öneri</option><option value="sikayet">Şikayet</option><option value="hata">Hata bildirimi</option></select></div><textarea id="fbI" maxlength="600" rows="4" placeholder="${on?'Ne eklensin, ne düzelsin?':'Göndermek için çevrim içi ol'}" ${on?'':'disabled'}></textarea><button class="btn wide" data-a="fbsend" ${on?'':'disabled'}>Gönder</button></div>`;
  if(Net.fbMine&&Net.fbMine.length)h+=`<h3>Gönderdiklerin</h3><div class="list">${Net.fbMine.slice().reverse().map(i=>`<div class="li"><span class="t"><b>${KN[i.k]||'Öneri'} <small class="muted">${fmt(i.t)}</small></b><small class="fbtxt">${esc(i.m)}</small></span></div>`).join('')}</div>`;
  if(Net.admin){const all=[];for(const d of(Net.fbAll||[]))for(const i of d.items)all.push(Object.assign({nick:d.nick,uid:d.uid,vip:d.vip},i));all.sort((a,b)=>b.t-a.t);
   h+=`<h3>Gelen kutusu <small>${all.length} mesaj · sadece sen görürsün</small></h3><button class="btn alt sm" data-a="fbload">Yenile</button><div class="list">${all.map(i=>`<div class="li"><span class="t"><b>${esc(i.nick)}${i.vip?' <span class="chip vipc">VIP</span>':''} · ${KN[i.k]||'Öneri'} <small class="muted">${fmt(i.t)}</small></b><small class="fbtxt">${esc(i.m)}</small></span></div>`).join('')||'<p class="muted">Henüz mesaj yok.</p>'}</div>`}
  return{title:'Şikayet ve öneri',sub:on?'Sadece yapımcıya gider':'Çevrim dışı',html:h}}
 if(LBT==='chat'){chatSeen();
  const on=Net.state==='online'&&!(Net.cfg&&Net.cfg.chat_off);if(Net.cfg&&Net.cfg.chat_off)h+='<p class="note">Sohbet kısa bir süreliğine kapalı. Birazdan tekrar açılacak.</p>';
  h+=`<div id="chatBox" class="chat">${Net.chat.length?Net.chat.map(msgHTML).join(''):'<p class="muted pad">Henüz mesaj yok. İlk yazan sen ol.</p>'}</div>
  <div class="row nowrap chatbar"><input enterkeyhint="send" spellcheck="false" autocorrect="off" type="text" id="chatI" name="chatI" aria-label="Sohbet mesajı" maxlength="200" placeholder="${on?'Herkese yaz…':'Çevrim dışısın'}" autocomplete="off" ${on?'':'disabled'}><button class="btn" data-a="csend" ${on?'':'disabled'}>${ic('send')}</button></div>
  <div class="note">Genel sohbet tüm oyuncularla ortaktır. Kaba konuşma, kişisel bilgi ve reklam paylaşma.</div>`;
  return{title:'Genel sohbet',sub:on?'<span class="live"></span> Canlı':'Çevrim dışı',html:h,after:body=>{
   const box=body.querySelector('#chatBox');
   if(box){Net.chat.forEach((m,i)=>{const pp=box.children[i]&&box.children[i].querySelector('p');void pp});box.scrollTop=box.scrollHeight}
   const i=body.querySelector('#chatI');if(i)i.addEventListener('keydown',e=>{if(e.key==='Enter')sendChat(i.value)})}}}
 const a=boardList();
 h+=`<div class="row between"><span></span><claude-share></claude-share></div>`;
 h+=`<div class="list board">${a.slice(0,100).map((x,i)=>`<button class="li${x.me?' meRow':''}" data-a="prof" ${x.me?'data-me="1"':x.npc?`data-npc="${esc(x.nick)}"`:`data-u="${esc(x.uid)}"`}><span class="rk r${i+1}">${i+1}</span>${avSpan('av sm2',x.me?S.av:x.av,x.nick)}<span class="t"><b>${esc(x.nick)} ${x.me?'<span class="chip me">Sen</span>':x.npc?'<span class="chip npc">NPC</span>':''}${(x.me?vipOn():x.vip)?' <span class="chip vipc">VIP</span>':''}</b><small>${LBT==='un'?fameTitle(x.fm||0)+' · '+money(x.wealth):(x.n||0)+' tekne · ★'+num(x.fm||0)}</small></span><b class="num">${LBT==='filo'?(x.n||0)+' tekne':LBT==='un'?'★ '+num(x.fm||0):money(x.wealth)}</b></button>`).join('')}</div>`;
 h+=`<div class="note">${Net.state==='online'?'Canlı: '+players+' kaptan kayıtlı. Sıralama her işlemde ve dakikada bir güncellenir. Arkadaşlarını davet etmek için paylaş düğmesini kullan.':'Çevrim dışısın: şu an yalnızca sen görünüyorsun. İnternete bağlanınca canlı sıralamaya katılırsın.'}</div>`;
 if(LBT==='un'&&Net.state==='online')loadFameBoard();
 return{title:LBT==='un'?'Ün sıralaması':LBT==='filo'?'Filo sıralaması':'Servet sıralaması',sub:Net.state==='online'?'<span class="live"></span> Canlı':'Çevrim dışı',html:h,after:body=>{const t=body.querySelector('#npcT');if(t)t.addEventListener('change',()=>{showNpc=t.checked;renderSheet()})}}},'board');

/* --- Profil --- */
const PROF={};
const sProf=shKey(function(who){let d,me=false,npc=false;
 if(who.me){me=true;d=Object.assign(meEntry(),{boats:S.boats.map(b=>Object.assign(lean(b),{loc:b.loc,home:b.home})),shares:Object.keys(S.shares).filter(k=>S.shares[k]>0).map(k=>{const[m,z]=k.split('|');return{m,z,n:S.shares[k]}})})}
 else if(who.npc){npc=true;const i=RIVALS.indexOf(who.npc),R=rng('npc'+who.npc);const r=i>=0?rivals()[i]:{nick:who.npc,wealth:Math.round(2e5+R()*3e6),n:1+Math.floor(R()*3)};const bs=[];for(let k=0;k<Math.min(5,r.n||1);k++){const cls=i>=0?(k===0&&i>6?'XL':pick(R,['M','L','L'])):pick(R,['S','M']);const nb=npcBoat(R,cls,MARINAS[Math.floor(R()*MARINAS.length)],1,'x'+k);bs.push(Object.assign(nb,{loc:null}))}d=Object.assign({},r,{boats:bs,shares:[]})}
 else{const pc=PROF[who.u],fresh=pc&&!pc.loading&&now()-(pc._t||0)<120000;d=fresh?pc:null;if(!d){if(Net.state==='online'&&Net.db&&!(pc&&pc.loading)){PROF[who.u]={nick:'Yükleniyor…',boats:[],shares:[],loading:1};Net.db.doc('players/'+who.u).get().then(s=>{PROF[who.u]=s.exists?Object.assign(cleanPlayer(s.data()||{},who.u),{_t:now()}):{nick:'Kaptan bulunamadı',boats:[],shares:[],_t:now()};refreshSheet()}).catch(netErr)}d=(pc&&!pc.loading?pc:null)||Net.board.find(x=>x.uid===who.u)||PROF[who.u]||{nick:'Kaptan',boats:[],shares:[]}}}
 MINI={};const boats=d.boats||[];
 let h=`<div class="phead">${me?`<button class="avedit" data-a="avedit" aria-label="Avatarını düzenle">${avSpan('av big',S.av,d.nick)}<i>✏️</i></button>`:avSpan('av big',d.av,d.nick)}<div><b>${esc(d.nick)}</b> ${me?'<span class="chip me">Sen</span>':npc?'<span class="chip npc">NPC</span>':'<span class="chip">Oyuncu</span>'}${(me?vipOn():d.vip)?' <span class="chip vipc">VIP</span>':''}${me&&Net.uid&&online()?`<small translate="no">Arkadaş kodun: <b>${myCode()}</b></small>`:''}<small>Sıra #${(boardList().findIndex(x=>me?x.me:npc?x.npc&&x.nick===d.nick:x.uid===who.u)+1)||'—'}</small></div></div>`;
 h+=`<div class="stats"><div class="stat"><small>Servet</small><b>${money(d.wealth)}</b></div><div class="stat"><small>Gelir</small><b class="okc">${d.ipm!=null?money(d.ipm)+'/dk':'—'}</b></div><div class="stat"><small>Tekne</small><b>${d.n||boats.length}</b></div><div class="stat"><small>Ün</small><b>★ ${num(me?totalFame():d.fm||0)}</b></div></div>`;
 if(!me&&!npc&&who.u)h+=friendBtns(who.u,d)+modBtns(who.u,d.nick);
 h+=luxRow(me?Object.keys(S.lux||{}):d.lux);
 if(me){h+=`<h3>Kaptan adın</h3><div class="row nowrap"><input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="nickI" name="nickI" aria-label="Kaptan adı" maxlength="18" value="${esc(S.nick)}"><button class="btn" data-a="nick">Değiştir</button></div><small class="muted">${(S.nickCh||0)<2?'Ücretsiz isim değişikliği: '+(2-(S.nickCh||0))+' hakkın kaldı':'Ücretsiz hakların bitti · değişiklik 100 elmas'}</small>
  <div class="card vipcard"><div class="row between"><span class="t"><b>YACHT VIP</b><small class="muted">${uvipOn()?'👑 Ultra VIP · bitiş: '+new Date(S.uvip).toLocaleDateString('tr-TR'):vipOn()?'Bitiş: '+new Date(S.vip).toLocaleDateString('tr-TR'):'Üye değilsin'}</small></span><button class="btn gold sm" data-a="tab" data-t="shop">${vipOn()?'Uzat':'İncele'}</button></div></div>
    <button class="btn alt wide" data-a="lbt2">Şikayet / öneri gönder</button>`;if(Net.admin)h+=`<div class="card"><b>🧪 Demo araçları</b><small class="muted" style="display:block;margin:2px 0 8px">Sadece sen görürsün (oyunun sahibi).</small><button class="btn gold wide" data-a="demo999">+₺999 trilyon ekle</button></div>`}
 h+=`<h3>Filo</h3><div class="list">${boats.map((b,i)=>{if(!KINDS[b.kind])return'';const k=reg(b);const key=me?'':'p:'+(who.u||who.npc)+':'+i;if(!me)OB[key]={b:Object.assign({amen:[],staff:[],up:{motor:0,gear:0},decks:1},b),owner:{uid:who.u,nick:d.nick},loc:b.loc,npc:npc,live:!npc};return`<button class="li" data-a="${me?'boat':'oboat'}" data-id="${esc(b.id)}" data-k="${esc(key)}"><canvas class="mini" data-mini="${k}"></canvas><span class="t"><b>${esc(b.name)}</b><small>${KINDS[b.kind].name} · ${b.len} m · ${b.year||''}</small><small>${b.loc&&MARINA[b.loc.mid]?esc(locText(b.loc)):'Açıkta'}</small></span></button>`}).join('')||'<p class="muted">Tekne yok</p>'}</div>`;
 const sh=(d.shares||[]).filter(x=>MARINA[x.m]);if(sh.length)h+=`<h3>Hisseler</h3><div class="list">${sh.map(x=>{const z=bizOf(x.m,x.z);return z&&!z.empty?`<button class="li" data-a="biz" data-m="${x.m}" data-z="${x.z}"><span class="dot" style="background:${BIZ[z.type].c}"></span><span class="t"><b>${esc(z.name)}</b><small>${MARINA[x.m].short} · ${x.n} hisse</small></span><b>${money(x.n*z.price)}</b></button>`:''}).join('')}</div>`;
 if(me)h+=`<div class="card"><b>Hesabını koru</b><small class="muted" style="display:block;margin:2px 0 8px">${Net.state==='online'&&!Net.ro?(Net.host==='sb'?'İlerlemen YACHT sunucusunda kayıtlı. Bu cihazda oynadıkça kaybolmaz.':'İlerlemen şu an Claude hesabına bağlı ve bulutta kayıtlı; cihaz değiştirsen de kaybolmaz.'):'Çevrim dışısın: ilerlemen sadece bu cihazda. Hesabını kaybetmemek için çevrim içi oyna.'}</small><div class="row2"><button class="btn acc apple" data-a="acct" data-p="apple"><svg class="lg" viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>Apple ile bağla</button><button class="btn acc google" data-a="acct" data-p="google"><svg class="lg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Google ile bağla</button></div></div>
  <div class="card"><div class="row between"><span>Bağlantı</span><b>${Net.state==='online'?(Net.ro?'Sadece izleme':'Çevrim içi · bulutta kayıtlı'):Net.state==='connecting'?'Bağlanıyor…':'Çevrim dışı · bu cihazda kayıtlı'}</b></div><div class="row between"><span>Arkadaş davet et</span><claude-share></claude-share></div></div><div class="card"><b>Ayarlar</b><div class="row between" style="margin-top:6px"><span>Ortam sesi (dalga, rüzgâr, martı)</span><button class="btn alt sm" data-a="snd">${sndOn()?'🔊 Açık':'🔇 Kapalı'}</button></div><div class="row between" style="margin-top:6px"><span>Tema</span><span class="row">${[['light','☀️ Açık'],['dark','🌙 Koyu'],['auto','📱 Telefon']].map(([k,l])=>`<button class="btn sm ${themeGet()===k?'':'alt'}" data-a="theme" data-v="${k}">${l}</button>`).join('')}</span></div><div class="row between" style="margin-top:6px"><span>Dil / Language</span><span class="row"><button class="btn sm ${LANG==='tr'?'':'alt'}" data-a="lang" data-l="tr">Türkçe</button><button class="btn sm ${LANG==='en'?'':'alt'}" data-a="lang" data-l="en">English</button></span></div></div><button class="btn alt wide danger" data-a="reset">Oyunu sıfırla</button>${Net.host==='sb'?`<button class="btn alt wide danger" data-a="delacct" style="margin-top:8px">Hesabımı kalıcı olarak sil</button>`:''}${(S.blk||[]).length?`<button class="btn alt wide" data-a="blklist" style="margin-top:8px">Engellediklerim (${S.blk.length})</button>`:''}<p class="muted legal" style="text-align:center;margin-top:12px"><a href="kosullar.html" target="_blank" rel="noopener">Kullanım Koşulları</a> · <a href="gizlilik.html" target="_blank" rel="noopener">Gizlilik ve KVKK</a> · <a href="mailto:littlebeegames@gmail.com">İletişim</a></p>`;
 return{title:me?'Profilim':'Kaptan profili',sub:'',size:'full',html:h}},'prof');

/* --- Mağaza --- */
const PACKS=[[80,'₺49,99'],[500,'₺249,99'],[1200,'₺499,99'],[3000,'₺999,99']];
const sLux=shKey(function(){const W=wealth();let h=`<div class="luxhead"><span>💎</span><div><b>Lüks Butik</b><small>Çok zenginler için özel koleksiyon. Para kazandırmaz; ün, prestij ve koleksiyon değeri kazandırır. Aldıkların servetine sayılır.</small></div></div>`;
 for(const T of LUX_TIERS){const open=W>=T.min;h+=`<div class="luxtier ${open?'open':'locked'}" style="--lc:${T.c}"><div class="lt-h"><b>${T.name}</b><small>${open?'✨ Sana açık':'🔒 '+T.d}</small></div><div class="luxgrid">${LUX.filter(x=>x.t===T.id).map(x=>{const own=S.lux&&S.lux[x.id];return`<div class="luxitem${own?' own':''}"><span class="le">${x.e}</span><b>${x.name}</b><small>${x.d}</small><small class="lf">★ +${num(x.fame)} ün</small>${own?'<span class="chip">Koleksiyonunda</span>':`<button class="btn ${open?'gold':'alt'} sm" data-a="luxbuy" data-id="${x.id}" ${open&&S.cash>=x.price?'':'disabled'}>${money(x.price)}</button>`}</div>`}).join('')}</div></div>`}
 return{title:'Lüks Butik',sub:`Servetin ${money(W)}`,html:h}},'lux');
const sShop=shKey(function(){const q=dailyTasks(),sf=spinFree(),W=wealth(),lt=LUX_TIERS.filter(t=>W>=t.min).pop();let h=`<button class="luxcard${lt?' glow':''}" data-a="lux" style="--lc:${lt?lt.c:'#e0b04f'}"><span class="le">💎</span><span><b>Lüks Butik</b><small>${lt?lt.name+' sana açık · ün ve prestij':'Servetin ₺10 milyonu geçince açılır'}</small></span><span class="chev">›</span></button><div class="card gift"><div class="row between"><span class="t"><b>Günlük çark</b><small class="muted">${sf?'Ücretsiz çevirme hazır!':'Yarın yine ücretsiz · şimdi 20 elmas'}</small></span><button class="btn ${sf?'gold':'alt'} sm" data-a="wheel">${sf?'Çevir':'Aç'}</button></div></div>
 <h3 id="tutTasks">Günlük görevler <small>${q.l.filter(t=>t.c).length}/3 · hepsi bitince +3 elmas · günde en fazla 20 elmas</small></h3><div class="list">${q.l.map((t,i)=>`<div class="li"><span class="t"><b>${TASKS[t.id].t} · ${t.p}/${t.n}</b><small>Ödül: ${t.g} elmas + ${money(wheelCash(20))}</small><div class="pg"><i style="width:${100*t.p/t.n}%"></i></div></span>${t.c?'<span class="chip">Alındı</span>':`<button class="btn ${t.p>=t.n?'gold':'alt'} sm" data-a="tclaim" data-i="${i}" ${t.p>=t.n?'':'disabled'}>Al</button>`}</div>`).join('')}</div>`;
 const oc=offCap()/3600,vo=vipOn(),uo=uvipOn();
 h+=`<div class="card vipcard prem ultra"><span class="ribbon">💎 En güçlü üyelik</span><div class="row between"><span class="t"><b class="ptitle">ULTRA VIP</b><small>${uo?'✅ Aktif · bitiş '+new Date(S.uvip).toLocaleDateString('tr-TR'):'30 günlük üyelik · VIP\'nin her şeyi dahil'}</small></span><span class="chip vipc">ULTRA</span></div>
 <ul class="vipl"><li><b>Sen yokken otomatik sefer:</b> oyun kapalıyken <b>12 saat</b> boyunca teknelerin kendiliğinden sefere gidip döner, tıklamana gerek yok</li><li>Otomatik seferi açık ve kaptanı olan bütün tekne ve yatlarda çalışır; bakım gerekince parası kazançtan düşülüp otomatik yapılır</li><li><b>Normal VIP'in bütün özellikleri:</b></li><li>Otomatik para toplama: çevrim dışı <b>12 saat</b> kazanç</li><li>Tekne bakım ve onarımı <b>%50 indirimli</b></li><li>Tersanede yat üretimi <b>2 kat hızlı</b></li><li>Günlük çarkta <b>günde 2 ücretsiz</b> çevirme</li><li>Sohbette renkli, parlayan mesajlar</li><li>İskele yerlerin renkli parlar</li><li>Sıralamada ve profilde <b>VIP rozeti</b></li></ul>
 <div class="pbuy"><div class="pprice"><b>₺1.199</b><small>/ 30 gün · günde ~₺40</small></div><button class="btn pbtn" data-a="pay" data-s="uvip30">${uo?'Uzat':'Satın al'}</button></div><small class="pnote">Ödeme App Store veya Google Play üzerinden alınır. Otomatik yenilenmez.</small></div>`;
 h+=`<div class="card vipcard prem"><span class="ribbon">👑 Sana özel · Açılış fiyatı</span><div class="row between"><span class="t"><b class="ptitle">YACHT VIP</b><small>${uo?'✅ Ultra VIP ile dahil':vo?'✅ Aktif · bitiş '+new Date(S.vip).toLocaleDateString('tr-TR'):'30 günlük kaptan üyeliği'}</small></span><span class="chip vipc">VIP</span></div>
 <ul class="vipl"><li>Otomatik para toplama: çevrim dışı <b>12 saat</b> kazanç</li><li>Tekne bakım ve onarımı <b>%50 indirimli</b></li><li>Tersanede yat üretimi <b>2 kat hızlı</b></li><li>Günlük çarkta <b>günde 2 ücretsiz</b> çevirme</li><li>Sohbette renkli, parlayan mesajlar</li><li>İskele yerlerin renkli parlar</li><li>Sıralamada ve profilde <b>VIP rozeti</b></li></ul>
 <div class="pbuy"><div class="pprice"><b>₺399</b><small>/ 30 gün · günde ~₺13</small></div><button class="btn pbtn" data-a="pay" data-s="vip30">${vo?'Uzat':'Satın al'}</button></div><small class="pnote">Ödeme App Store veya Google Play üzerinden alınır. Otomatik yenilenmez.</small></div>`;
 h+=`<div class="card spdcard prem"><span class="ribbon">⚡ Sana özel</span><div class="row between"><span class="t"><b class="ptitle">Hızlı Kaptan</b><small>${speedOn()?'✅ Aktif · bitiş '+new Date(S.speedUntil).toLocaleDateString('tr-TR'):'Bütün seferler %30 daha kısa'}</small></span><span class="chip spdc">⚡ %30</span></div><ul class="vipl"><li>Bütün teknelerinin seferleri <b>%30 daha kısa</b></li><li>Hemen bitirme de aynı oranda <b>daha az elmas</b> tutar</li><li>Marinadaki pasif gelir aynen devam eder</li></ul><div class="ppacks">${SPEED_PACKS.map(([g,p],i)=>`<button class="ppack${i===SPEED_PACKS.length-1?' best':''}" data-a="pay" data-s="spd${g}">${i===SPEED_PACKS.length-1?'<i>En avantajlı</i>':''}<b>${g} gün</b><span>${p}</span></button>`).join('')}</div><small class="pnote">Ödeme App Store veya Google Play üzerinden alınır. Otomatik yenilenmez.</small></div>`;
 h+=`<h3>Çevrim dışı kazanç</h3><div class="list"><div class="li"><span class="t"><b>Şu anki limit: ${oc} saat</b><small>Sen oyunda yokken bağlı teknelerin bu süre boyunca kazanır</small></span></div><div class="li"><span class="t"><b>12 saat · 7 gün</b><small>Çevrim dışı kazanç limiti iki katına çıkar</small></span><button class="btn gemb sm" data-a="offbuy" data-h="12"><i class="gem s"></i>120</button></div><div class="li"><span class="t"><b>24 saat · 7 gün</b><small>Bir gün boyunca kazanç birikir</small></span><button class="btn gemb sm" data-a="offbuy" data-h="24"><i class="gem s"></i>280</button></div></div>`;
 h+=`<h3>Güçlendirmeler</h3><div class="list"><div class="li"><span class="t"><b>2× gelir · 15 dk</b><small>Pasif gelir ve sefer kazançları ikiye katlanır</small></span><button class="btn gemb sm" data-a="boost" data-m="15" data-g="250"><i class="gem s"></i>250</button></div><div class="li"><span class="t"><b>2× gelir · 1 saat</b><small>${boostOn()?'Aktif: '+cd((S.boost-now())/1000)+' kaldı':'En avantajlı paket'}</small></span><button class="btn gemb sm" data-a="boost" data-m="60" data-g="750"><i class="gem s"></i>750</button></div></div>`;
 h+=`<h3>Elmas paketleri</h3><div class="packs">${PACKS.map(([n,p],i)=>`<button class="pack" data-a="pay" data-s="g${n}"><i class="gem l"></i><b>${num(n)}</b><small>${p}</small>${i===2?'<em>Popüler</em>':''}</button>`).join('')}</div>`;
 h+=`<div class="note">Elmas paketleri App Store ve Google Play üzerinden satılır. Elmas ayrıca günlük görevlerden, çarktan ve yarışlardan kazanılır.</div>`;
 return{title:'Mağaza',sub:`${num(S.gems)} elmasın var`,html:h}},'shop');

/* ================= ARAMA (HARİTA) ================= */
function hideResults(){const r=$('#results');if(r)r.hidden=true}
function doSearch(qs){const out=$('#results');qs=qs.trim().toLocaleLowerCase('tr');if(qs.length<1){out.hidden=true;return}const r=[];
 for(const m of MARINAS)if(m.name.toLocaleLowerCase('tr').includes(qs)||m.city.toLocaleLowerCase('tr').includes(qs))r.push(`<button class="li" data-a="marina" data-m="${m.id}"><span class="dot" style="background:${TIER_COLOR[m.tier]}"></span><span class="t"><b>${m.name}</b><small>${m.city} · ${stars(m.tier)}</small></span></button>`);
 for(const b of S.boats)if(b.name.toLocaleLowerCase('tr').includes(qs))r.push(`<button class="li" data-a="show" data-b="${b.id}">${ic('boat')}<span class="t"><b>★ ${esc(b.name)}</b><small>Senin · ${esc(statusOf(b).t)}</small></span></button>`);
 for(const d of(Net.board||[]))if(d.uid!==Net.uid&&String(d.nick||'').toLocaleLowerCase('tr').includes(qs))r.push(`<button class="li" data-a="prof" data-u="${esc(d.uid)}">${ic('user')}<span class="t"><b>${esc(d.nick)}</b><small>Oyuncu · ${money(d.wealth)}</small></span></button>`);
 if(false)for(const n of RIVALS)if(n.toLocaleLowerCase('tr').includes(qs))r.push(`<button class="li" data-a="prof" data-npc="${esc(n)}">${ic('user')}<span class="t"><b>${esc(n)}</b><small>NPC rakip</small></span></button>`);
 out.innerHTML=r.slice(0,24).join('')||'<p class="muted pad">Sonuç yok</p>';out.hidden=false}

/* ================= HUD, İPUCU, BİLDİRİM ================= */
function hud(){if(!S)return;{const fb=$('#fishBtn');if(fb){const n=S.tutG>=99?fishBoats().length:0;fb.hidden=!n;if(n)fb.innerHTML=`🎣<b>${n}</b>`}}$('#cash').textContent=money(S.cash);const f=totalFame(),fl=fameLevel(f),fn=fameNext(f),fp=fameLevel(f)*fameLevel(f)*FAME_STEP;
 const fe=$('#fame');if(fe){fe.textContent=num(f);$('#fameT').textContent=fameTitle(f)+' · Sv '+fl;$('#fameBar').style.width=clamp(100*(f-fp)/Math.max(1,fn-fp),0,100)+'%'}
 const ipm=totalIpm();$('#ipm').textContent=(ipm>=0?'+':'')+money(ipm)+'/dk';$('#ipm').style.color=ipm<0?'#ffb4a8':'';$('#gems').textContent=num(S.gems);$('#nick').textContent=S.nick;$('#avL').innerHTML=avIn(S.av,S.nick);$('#av').classList.toggle('hasav',!!S.av);$('#av').style.background=S.av?'transparent':avCol(S.nick);
 const rk=myRank();$('#rank').textContent=(Net.state==='online'?(Net.ro?'İzleme · ':'Çevrim içi · '):Net.state==='connecting'?'Bağlanıyor · ':'Çevrim dışı · ')+(rk?'#'+rk+' · ':'')+money(wealth());$('#meBtn').classList.toggle('on',Net.state==='online');
 const nb=nbMul(),nt=$('#nbTag');if(nt){nt.hidden=nb<=1.001;nt.textContent='🌱×'+nb.toFixed(1).replace('.',',')}
 const bo=$('#boost');if(boostOn()){bo.hidden=false;bo.textContent='2× '+cd((S.boost-now())/1000)}else bo.hidden=true;{const rn=$('#rankN');if(rn){const r=myRank();rn.textContent=r?'#'+r:''}}
 const rd=S.boats.filter(b=>b.trip&&now()>=b.trip.end).length,pr=S.prod.filter(p=>now()>=p.end).length;badge('boats',rd);badge('yard',pr);badge('shop',dailyAvail());badge('board',(Net.chatNew?1:0)+(Net.freq?frIncoming().length:0));
 const lowc=S.boats.filter(b=>condOf(b)<30).length;if(lowc&&!V.condWarn){V.condWarn=1;toast(lowc+' teknenin kondisyonu kritik, bakım yaptır')}else if(!lowc)V.condWarn=0}
function badge(t,n){const b=$(`#tabs [data-t="${t}"] .badge`);if(b){b.hidden=!n;b.textContent=n}}
function showHint(){const h=$('#hint'),fl=$('#findList');if(!S||tutActive()||V.pick||(fl&&!fl.hidden)||$('#sheet').classList.contains('open')){h.hidden=true;return}const b=S.boats[0];let t='',a='';
 if(S.tut===0&&b&&!b.trip){t=`<b>${esc(b.name)}</b> marinanın önünde dolaşıyor. Balığa çıkar, para kazan.`;a=`<button class="btn sm" data-a="boat" data-id="${b.id}" data-tab="sefer">Sefere gönder</button>`}
 else if(S.tut===1){const r=S.boats.find(x=>x.trip&&now()>=x.trip.end);t=r?'Teknen döndü! Altın simgesine dokun ya da topla.':'Teknen denizde. Dönünce kazancı topla; bu sırada marinaları gez.';a=r?`<button class="btn gold sm" data-a="collect" data-b="${r.id}">Topla</button>`:''}
 else if(S.tut===2){t=`Demirdeki tekne pasif gelir getirmez. Ucuz bir limanda yer kirala: ${money(berthPrice(S.home,b.len))}`;a=`<button class="btn sm" data-a="moor" data-b="${b.id}">Yer kirala</button>`}
 h.innerHTML=t?`<span>${t}</span>${a}`:'';h.hidden=!t}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;$('#toasts').appendChild(d);setTimeout(()=>{d.style.opacity='0';setTimeout(()=>d.remove(),300)},2800);while($('#toasts').children.length>3)$('#toasts').firstChild.remove()}
function floatTxt(t){const r=$('#cash').getBoundingClientRect(),d=document.createElement('div');d.className='float';d.textContent=t;d.style.left=r.left+'px';d.style.top=(r.bottom+6)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),1200);$('#cash').parentElement.parentElement.classList.remove('pop');void $('#cash').offsetWidth;$('#cash').parentElement.parentElement.classList.add('pop')}
function modal(html){$('#modalBox').innerHTML=html;$('#modal').hidden=false}
let CF2={k:'',t:0};function confirm2(k){if(CF2.k===k&&now()-CF2.t<4000){CF2.k='';return true}CF2={k,t:now()};toast('Emin misin? Onaylamak için tekrar dokun');return false}
function nbInfo(){const nb=nbMul();modal(`<h2>🌱 Çaylak bonusu · ×${nb.toFixed(1).replace('.',',')}</h2><p>Yeni kaptanlara destek: servetin <b>${money(NB_END)}</b> olana kadar bütün sefer ve marina gelirlerin artırılmış olarak gelir.</p><p class="muted">Servetin büyüdükçe bonus yavaş yavaş azalır ve sonra biter. İlk teknelerini hızlıca alırsın; büyük yatlar, işletmeler ve lüks hayat ise emek ister.</p><div class="stats"><div class="stat"><small>Servetin</small><b>${money(wealth())}</b></div><div class="stat"><small>Bonus bitişi</small><b>${money(NB_END)}</b></div></div><div class="row end"><button class="btn" data-a="mclose">Tamam</button></div>`)}
function closeModal(){$('#modal').hidden=true}
let confirmFn=null;function confirmBox(t,ok,fn){confirmFn=fn;modal(`<p>${esc(t)}</p><div class="row end"><button class="btn alt" data-a="mclose">Vazgeç</button><button class="btn" data-a="mok">${esc(ok)}</button></div>`)}

/* ================= EYLEM DAĞITICI ================= */
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const d=el.dataset;
 switch(d.a){
  case'tab':tab(d.t);break;
  case'boat':openBoat(d.id,d.tab);break;
  case'oboat':DV='auto';if(OB[d.k])openSheet(sBoat,[{key:d.k}],{push:true,size:'full'});break;
  case'bt':DT[d.b]=d.t;renderSheet();break;
  case'dv':DV=d.v;renderSheet();break;
  case'auto':{const b=boatById(d.b);if(!b)break;b.auto=!b.auto;mark();toast(b.auto?b.name+': otomatik sefer açık':b.name+': otomatik sefer kapalı');if(b.auto)autoTrips();refreshSheet();break}
  case'heli':{const b=boatById(d.b),n=+d.n;if(!b||!HELI[n]||!b.amen.includes('helipad')||(b.heli||0)>=n)break;if(!spend(HELI[n].price,'helikopter'))break;b.heli=n;b.paid=(b.paid||0)+HELI[n].price*.5;syncSlot(b);mark();refreshSheet();floatTxt('🚁 '+HELI[n].name);toast(`${HELI[n].name} pistte!${(b.staff||[]).includes('pilot')?'':' Uçması için helikopter pilotu al.'}`);break}
  case'cust':{const b=boatById(d.b);if(!b)break;b.cust=b.cust||{};const ti=$('#cuT');if(ti)b.cust.t=ti.value.trim().slice(0,16);b.cust[d.k]=d.v;DV='3d';mark();syncSlot(b);refreshSheet();break}
  case'custsave':{const b=boatById(d.b);if(!b)break;b.cust=b.cust||{};const ti=$('#cuT');b.cust.t=(ti?ti.value:'').trim().slice(0,16);DV='3d';mark();syncSlot(b);refreshSheet();toast('Gövde yazısı kaydedildi');break}
  case'trip':{const b=boatById(d.b),tr=b&&tripsOf(b).find(t=>t.id===d.tr);if(!b||!tr)break;const g=tripGems(b,tr);confirmBox(`${tr.name}: ${dl(tripDur(b,tr))} sürer, dönünce ${money(tripPay(b,tr))} kazanırsın. Hemen bitirmek istersen: ${g?g+' elmas':'ücretsiz (ilk açık deniz avın hediye)'}. Sefere gönderilsin mi?`,'Sefere gönder',()=>sendTrip(d.b,d.tr))}break;
  case'collect':collect(d.b);break;
  case'collectAll':collectAll();break;
  case'rush':rush(d.b);break;case'avedit':avEdit();break;case'fishx':if(FG){if(FG.raf)cancelAnimationFrame(FG.raf);FG.raf=0;FG.stage='done'}closeModal();refreshSheet();break;case'avset':avSet(d.k,d.v);break;case'avsave':avSave();break;case'adrush':adRush(d.b);break;case'pay':payAsk(d.s);break;
  case'fish':openFish(d.b);break;case'botrace':botRace();break;case'ownrace':ownerRace();break;case'achc':claimAch(d.id);break;case'fsell':sellFish(d.f);break;case'chestc':claimChest(d.t);break;case'ach':closeModal();openSheet(sAch,[],{push:!!topSheet()});break;case'fishpull':fishDown();break;case'fbsel':{S.fbait=d.k||'';mark();const bb=$('#fgBait');if(bb)bb.innerHTML=baitChips();break}case'frod':buyRod();break;case'fbbuy':buyBait(d.k);break;case'fdone':if(d.f)flyFish(d.f);closeModal();break;case'bigc':claimBig();break;case'album':closeModal();openSheet(sFish,[],{push:!!topSheet()});break;case'streak':openStreak();break;case'streakclaim':claimStreak();break;case'race':closeModal();openRace();break;case'raceclose':{RACE.open=false;svClose(false);break}case'svgo':svGo();break;case'svlearn':svGo('learn');break;case'goal':goalOpen();break;case'goalclaim':goalClaim();break;case'goalgo':goalGo();break;case'fishnext':{const fb=fishBoats()[0];if(fb)openFish(fb.id);break}
  case'moor':startMoor(d.b);break;
  case'pickin':pickIn(d.b,d.m);break;
  case'moorgo':moorGo(d.b,d.m);break;
  case'locked':toast(MARINA[d.m].short+' kilitli · '+d.w);break;
  case'moorhere':{const b=S.boats.find(x=>!x.loc);if(b)pickIn(b.id,d.m);else toast(S.boats.length?'Bütün teknelerin zaten bağlı':'Önce bir tekne al');break}
  case'shares':openSheet(sShares,[d.m],{push:true});break;
  case'domoor':doMoor(d.b,d.m,+d.s,d.sl);break;
  case'unmoor':unmoor(d.b);break;
  case'show':closeSheet();focusBoat(d.b);break;
  case'goboat':goBoat(d.b);break;
  case'goslot':{const o=OB[d.k];if(o&&o.loc){closeSheet();if(V.mode!=='marina'||V.mid!==o.loc.mid||V.sec!==o.loc.sec)enterMarina(o.loc.mid,o.loc.sec,true);const sl=lay(o.loc.mid,o.loc.sec).byId[o.loc.slot];if(sl){const[x,y]=boatCenter(sl,o.b);flyTo(x,y,clamp(52/o.b.len,2,6.5))}}break}
  case'goslot2':{const sl=lay(V.mid,V.sec).byId[d.sl],o=occupant(V.mid,V.sec,sl);if(sl&&o){const[x,y]=boatCenter(sl,o.boat);flyTo(x,y,clamp(55/o.boat.len,2.2,7))}break}
  case'up':upgrade(d.b,d.k);break;
  case'amen':addAmen(d.b,d.x);break;case'ramen':remAmen(d.b,d.x);break;
  case'hire':hire(d.b,d.x);break;case'fire':{const fb=boatById(d.b),st=STAFF[d.x];confirmBox(`${st?st.name:'Personel'} işten çıkarılsın mı? İşe alırken ödediğin ${fb&&st?money(staffCost(fb,d.x)):'para'} geri gelmez.`,'Evet, çıkar',()=>fire(d.b,d.x))}break;
  case'repair':repair(d.b);break;case'rrepair':rushRepair(d.b);break;case'sell':sellBoat(d.b);break;
  case'yt':YT=d.t;renderSheet(true);break;
  case'dk':D.kind=d.k;D.len=Math.round((DESIGN[d.k].min+DESIGN[d.k].max)/2);if(d.k==='superyat')D.decks=4;else if(d.k==='motoryat')D.decks=2;fixDesign();renderSheet();break;
  case'dd':D.decks=+d.n;fixDesign();renderSheet();break;
  case'dc':D.color=d.c;renderSheet();break;
  case'de':D.eng=d.e;renderSheet();break;
  case'da':{const i=D.amen.indexOf(d.x);if(i>=0)D.amen.splice(i,1);else D.amen.push(d.x);fixDesign();updDesign();el.classList.toggle('on',D.amen.includes(d.x));break}
  case'build':build();break;case'speed':speed(d.p);break;case'deliver':deliver(d.p);break;
  case'buym':askBoatName(MARKET[+d.i]?MARKET[+d.i].name:'',n=>buyMarket(+d.i,n));break;case'nfirst':{const i=$('#nfIn'),v=(i&&i.value||'').trim().slice(0,20);if(!v||v==='Martı'){toast('Teknene yeni bir isim ver');if(i)i.focus();break}const b=S.boats[0];b.name=v;if(b.cust&&b.cust.t==='Martı')b.cust.t='';closeModal();mark();if(b.loc)syncSlot(b);if(online())publish();refreshSheet();if(tutActive())tutRender();toast('Teknenin adı: '+v)}break;
  case'bname':{const i=$('#bnIn'),v=(i&&i.value||'').trim().slice(0,20);if(!v){toast('Teknene bir isim ver');if(i)i.focus();break}closeModal();const f=BN_FN;BN_FN=null;if(f)f(v)}break;
  case'marina':hideResults();$('#q').value='';enterMarina(d.m);break;
  case'sec':setSection(+d.n);break;
  case'biz':openSheet(sBiz,[d.m,d.z],{push:true});break;
  case'lot':openSheet(sLot,[d.m,d.z],{push:true});break;
  case'buys':buyShares(d.m,d.z,+d.n);break;case'sells':sellShares(d.m,d.z,+d.n);break;
  case'buildlot':buildLot(d.m,d.z,d.t);break;
  case'prof':hideResults();openSheet(sProf,[d.me?{me:1}:d.npc?{npc:d.npc}:{u:d.u}],{push:!!topSheet()});break;
  case'fradd':addFriend(d.u,d.n);break;
  case'frrej':rejectFriend(d.u);break;
  case'frdel':removeFriend(d.u);break;
  case'txopen':txOpen(d.u);break;
  case'txq':{const i=$('#txA');if(i){i.value=d.v;i.dispatchEvent(new Event('input'))}break}
  case'txsend':txSend(d.u);break;
  case'acct':modal(`<h2>${d.p==='apple'?' Apple':'Google'} ile giriş</h2><p>Bu prototipte hesabın Claude girişine bağlı ve bulutta saklanıyor; telefonunu değiştirsen de aynı hesapla girince kaldığın yerden devam edersin.</p><p class="muted">App Store sürümünde "Apple ile Giriş Yap" ve "Google ile Giriş Yap" bu düğmeden çalışacak; mevcut ilerlemen o hesaba taşınacak.</p><div class="row end"><button class="btn" data-a="mclose">Tamam</button></div>`);break;
  case'demo999':{if(!Net.admin)break;S.cash+=999e12;mark();publish();saveServer();floatTxt('+₺999 trilyon');toast('Demo: ₺999 trilyon eklendi');refreshSheet();break}
  case'theme':themeSet(d.v);break;case'snd':sndToggle();break;
  case'menu':openMenu();break;case'frcode':closeModal();frCodeModal();break;case'frresend':frSend(d.u);break;case'frcodego':frByCode();break;case'frcopy':frCopy(false);break;case'frshare':frCopy(true);break;
  case'signin':SET.acct={p:d.p,t:Date.now()};saveSet();closeModal();toast((d.p==='apple'?'Apple':'Google')+' hesabı bağlandı');if(SIGN_NEXT){const f=SIGN_NEXT;SIGN_NEXT=null;f()}break;
  case'lang':setLang(d.l);break;
  case'lux':openSheet(sLux,[],{size:'full',push:!!topSheet()});break;
  case'luxbuy':luxBuy(d.id);break;
  case'lbt':LBT=d.t;if(!['servet','un','filo'].includes(d.t))SOCT=d.t;if(d.t==='un')loadFameBoard();if(d.t==='arkadas')frPoll();renderSheet(true);break;
  case'csend':sendChat($('#chatI').value);break;
  case'gempack':break;
  case'wheel':openWheel();break;case'spin':spin();break;case'tclaim':claimTask(+d.i);break;
  case'vipbuy':{break;S.vip=Math.max(now(),S.vip||0)+30*864e5;mark();for(const b of S.boats)if(b.loc)syncSlot(b);publish();refreshSheet();floatTxt('VIP!');toast(d.m==='gem'?'VIP 30 gün aktif':'VIP 30 gün aktif (demo, ödeme alınmadı)');break}
  case'fbsend':sendFeedback();break;
  case'clubnew':createClub();break;case'clubjoin':joinClub(d.c);break;case'clubsend':sendClub($('#clubI').value);break;case'clubleave':askYN('Kulüpten çıkmak istediğine emin misin?',()=>leaveClub());break;case'clubkick':{const nm=((Net.clubInfo&&Net.clubInfo.members.find(x=>x.uid===d.u))||{}).nick||'Bu üye';askYN(nm+' kulüpten atılsın mı?',()=>leaveClub(d.u));break}case'clubmem':clubMem(d.u);break;case'clubrole':setRole(d.u,d.r);break;case'fbload':loadFeedback();break;
  case'ilan':ILT='liste';closeSheet();openSheet(sIlan,[],{size:'full'});break;
  case'ilsell':ILT='ver';ILB=d.b;openSheet(sIlan,[],{size:'full',push:true});break;
  case'ilt':ILT=d.t;if(d.t!=='ver')ILB=null;renderSheet(true);break;
  case'ils':ILS=d.t;renderSheet(true);break;
  case'ilsel':ILB=d.b||null;renderSheet(true);break;
  case'ilpost':ilanPost(d.b);break;
  case'ilcancel':ilanCancel(d.l);break;
  case'ilbuy':ilanBuy(d.l);break;
  case'rank':LBT='servet';closeSheet();openSheet(sBoard,[],{size:'full'});break;
  case'lbt2':LBT='oneri';SOCT='oneri';openSheet(sBoard,[],{size:'full'});break;
  case'dock':{const n=(S.dock||0)+1;if(n>=DOCK.length)break;const c2=DOCK[n].cost;if(S.cash<c2){toast('Bakiye yetersiz');break}S.cash-=c2;S.dock=n;mark();refreshSheet();floatTxt(DOCK[n].name);toast(`${DOCK[n].name} hazır · artık ${DOCK[n].len} m yat yapabilirsin`);break}
  case'tech':{const k=d.k,l=tl(k);if(!TECH[k]||l>=TECH[k].lv.length-1)break;const c2=techCost(k,l);if(S.cash<c2){toast('Bakiye yetersiz');break}S.cash-=c2;S.tech[k]=l+1;mark();refreshSheet();toast(`${TECH[k].name}: ${TECH[k].lv[l+1]}`);break}case'boost':boost(+d.m,+d.g);break;case'daily':daily();break;
  case'offbuy':{const h2=+d.h,g=h2===24?280:120;if(S.gems<g){gemShort(g);break}S.gems-=g;S.offh=now()+7*864e5;S.offv=h2;mark();refreshSheet();toast(`Çevrim dışı kazanç limiti ${h2} saat oldu`);break}
  case'nick':{const v=$('#nickI').value.trim().slice(0,18);if(v.length<2)return toast('En az 2 karakter');if(cleanTxt(v)!==v)return toast('Bu isim uygun değil, başka bir isim seç');if(v===S.nick)return toast('Bu zaten senin adın');const free=Math.max(0,2-(S.nickCh||0));NICKP=v;
   modal(`<h2>İsmini değiştir</h2><p><b>${esc(S.nick)}</b> → <b>${esc(v)}</b></p>${free?`<p>Ücretsiz değişiklik hakkın: <b>${free}</b>. Onaylarsan <b>${free-1}</b> hakkın kalır.</p><p class="muted">Ücretsiz hakların bitince her değişiklik 100 elmas.</p>`:`<p><b>Ücretsiz hakkın bitti.</b> Bu değişiklik <b>100 elmas</b> tutar.</p>`}<p class="muted">Yeni adın sıralamada, sohbette, kulüpte ve marinalarda herkese görünür.</p><div class="row"><button class="btn alt" data-a="mclose">Vazgeç</button><button class="btn${free?'':' gemb'}" data-a="nickok">${free?'Onayla':'<i class="gem s"></i>100 · Onayla'}</button></div>`);break}
  case'nickok':{const v=NICKP;if(!v)break;if((S.nickCh||0)>=2){if(S.gems<100){closeModal();gemShort(100);break}S.gems-=100}S.nickCh=(S.nickCh||0)+1;S.nick=v;NICKP='';closeModal();mark();publish();for(const b of S.boats)if(b.loc)syncSlot(b);toast('Kaptan adın güncellendi');refreshSheet();break}
  case'pickauto':pickAuto();break;
  case'pickcancel':V.pick=null;$('#pickBar').hidden=true;dirty=true;break;
  case'mclose':closeModal();break;case'mok':closeModal();if(confirmFn){const f=confirmFn;confirmFn=null;f()}break;
  case'reset':confirmBox('Tüm ilerlemen silinsin mi? Bu geri alınamaz.','Sıfırla',()=>{for(const b of S.boats)if(b.loc)releaseSlot(b.loc);for(const k in S.shares){const[m,z]=k.split('|');S.shares[k]=0;writeShare(m,z)}const nick=S.nick,uid=S.uid;S=newSave(nick,S.home);S.uid=uid;reindex();closeSheet();mark();toast('Yeni oyun başladı')});break;
  case'start':startNew();break;
  case'msgm':msgMenu(d.u,d.id);break;
  case'rep':repOpen(d.u,d.n,d.id);break;
  case'repsend':repSend(d.u,d.n,d.id);break;
  case'blk':blockU(d.u,d.n);break;
  case'unblk':unblockU(d.u);break;
  case'blklist':blkList();break;
  case'delacct':delAcct();break;
  case'delgo':delGo();break;
  case'delre':location.reload();break;
  case'tosok':if(!($('#tosC')||{}).checked){toast('Devam etmek için kutuyu işaretle');break}try{localStorage.setItem('yacht.tos','1')}catch(e){}closeModal();hideSplash();break;
  case'play':if(tosOk())hideSplash();else tosOpen();break;
 }});
function tab(t){hideResults();if(t==='map'){closeSheet();if(V.mode==='marina')exitMarina();return}if(!S)return;if(t==='board')LBT=SOCT||'chat';if(t==='yard')YT='pazar';const f={boats:sMine,yard:sYard,board:sBoard,shop:sShop}[t];if(f)openSheet(f,[],{size:'full'})}
$('#shBack').addEventListener('click',backSheet);$('#shClose').addEventListener('click',()=>{closeSheet();if(V.pick){V.pick=null;$('#pickBar').hidden=true}});
function setSheetSize(full){const cur=SH.stack[SH.stack.length-1];if(cur)cur.size=full?'full':'half';$('#sheet').classList.toggle('full',full);setTimeout(updInset,320);dirty=true}
$('#shSize').addEventListener('click',()=>setSheetSize(!$('#sheet').classList.contains('full')));
{const sh=$('#sheet');let dg=null;
 const start=e=>{if(innerWidth>=900)return;if(e.target.closest('button')&&e.target.id!=='grab')return;dg={y0:e.clientY,h0:sh.offsetHeight,max:$('#stage').clientHeight-10,id:e.pointerId,moved:false};try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}};
 const move=e=>{if(!dg||e.pointerId!==dg.id)return;const dy=e.clientY-dg.y0;if(Math.abs(dy)>6)dg.moved=true;if(!dg.moved)return;sh.classList.add('drag');sh.style.maxHeight='none';sh.style.height=clamp(dg.h0-dy,90,dg.max)+'px'};
 const end=e=>{if(!dg||e.pointerId!==dg.id)return;const d=dg;dg=null;const dy=e.clientY-d.y0;sh.classList.remove('drag');sh.style.height='';sh.style.maxHeight='';
  if(!d.moved){if(e.currentTarget.id==='grab')setSheetSize(!sh.classList.contains('full'));return}
  const nh=d.h0-dy,full=sh.classList.contains('full');if(nh>d.max*.62)setSheetSize(true);else if(!full&&dy>110)closeSheet();else setSheetSize(false)};
 for(const el of[$('#grab'),sh.querySelector('.sh-head')]){el.addEventListener('pointerdown',start);el.addEventListener('pointermove',move);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}}
$('#findBtn').addEventListener('click',toggleFind);$('#crumbBack').addEventListener('click',exitMarina);$('#meBtn').addEventListener('click',()=>{if(S)openSheet(sProf,[{me:1}])});$('#gemBtn').addEventListener('click',()=>{if(S)openSheet(sShop,[],{size:'full'})});{const sb=$('#sndBtn'),lb=$('#langBtn');if(sb){sb.innerHTML=sndOn()?SPK_ON:SPK_OFF;sb.addEventListener('click',e=>{e.stopPropagation();sndToggle()})}if(lb){lb.textContent=LANG==='en'?'TR':'EN';lb.addEventListener('click',e=>{e.stopPropagation();setLang(LANG==='en'?'tr':'en')})}}$('#nbTag').addEventListener('click',e=>{e.stopPropagation();if(S)nbInfo()});
$('#q').addEventListener('input',e=>doSearch(e.target.value));$('#q').addEventListener('focus',e=>doSearch(e.target.value));
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'&&confirmFn){confirmFn=null;closeModal()}});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='Escape'){if(!$('#modal').hidden)closeModal();else if(SH.stack.length>1)backSheet();else closeSheet()}if(e.key==='+'||e.key==='=')animZoom(W/2,H/2,1.6);if(e.key==='-')animZoom(W/2,H/2,1/1.6)});

/* ================= ZAMANLAYICI ================= */
let lastPeriodic=0;
function decay(sec){if(!S||sec<=0)return;for(const b of S.boats){if(b.trip)continue;const r=(b.loc?COND_MOOR:COND_ANCHOR)*(sec/60);wearBoat(b,r)}}
let autoT=0;function tick(){if(!S)return;if(now()-autoT>3000){autoT=now();try{autoTrips()}catch(e){console.error(e)}}const t=now();let dt=(t-S.t)/1000;S.t=t;decay(Math.min(dt,offCap()));
 if(dt>0){if(dt>30){const ao=offAuto(t-dt*1000,t),cap=Math.min(dt,offCap()),inc0=Math.max(0,offlineInc(cap))+shareOffInc(dt);S.cash+=inc0;S.stats.earned+=inc0;const inc=inc0+ao.cash;if(ao.n)setTimeout(()=>toast(`👑 Ultra VIP: sen yokken ${ao.boats} teknen ${ao.n} sefer yaptı · ${money(ao.cash)}`),1200);if(dt>600&&$('#modal').hidden&&!topSheet()){const rd=S.boats.filter(b=>b.trip&&t>=b.trip.end).length;if(inc>1||rd)setTimeout(()=>welcomeBack(inc,rd,dt),50)}else if(inc>0&&dt>90)toast(`Sen yokken ${money(inc)} kazandın`)}else{const inc=totalIpm()/60*dt;S.cash+=inc;if(inc>0)S.stats.earned+=inc}}
 for(const b of S.boats)if(b.trip&&!b.trip.n&&t>=b.trip.end){b.trip.n=1;toast(`${b.name} döndü · ${money(b.trip.reward)} toplanmayı bekliyor`);dirty=true;showHint()}
 for(const p of S.prod)if(!p.n&&t>=p.end){p.n=1;toast(`${p.boat.name} tersaneden çıktı! Teslim al.`)}
 hud();liveSheet();liveFind();goalTick();if(t-lastPeriodic>30000){lastPeriodic=t;saveLocal();if(online()&&now()-(S.hb||0)>6*3600e3){S.hb=now();for(const b of S.boats)if(b.loc)syncSlot(b)}if(online()&&(!Net.frT||now()-Net.frT>45000))frPoll();if(online()){if(t-Net.lastSave>29000)saveServer();const w=wealth();if(t-Net.lastPub>55000&&Math.abs(w-Net.pubW)>Math.max(1000,Net.pubW*.004))publish()}}}
function offCap(){const base=vipOn()?12:6,ext=(S&&S.offh>now())?(S.offv||12):0;return Math.max(base,ext)*3600}
/* Hisseler oyun kapalıyken de temettü öder: ilk 12 saat tam, 12-24 saat ¼, sonrası 1/10 (en fazla 7 gün) */
function shareOffSec(sec){const H=3600;return Math.min(sec,12*H)+.25*Math.max(0,Math.min(sec,24*H)-12*H)+.1*Math.max(0,Math.min(sec,7*24*H)-24*H)}
function shareOffInc(sec){return shareIpm()*fameMul()*shareOffSec(sec)/60}
/* ULTRA VIP: oyun kapalıyken 12 saate kadar kaptanlı + otomatik seferi açık tekneler sefere gitmeye devam eder */
let OFFAUTO=new Set();
function offAuto(t0,t1){OFFAUTO=new Set();const res={cash:0,n:0,boats:0,rep:0};if(!S||!(S.uvip>t0))return res;const lim=Math.min(t1,t0+12*3600e3,S.uvip);if(lim<=t0)return res;
 for(const b of S.boats){if(!b.auto||!hasCap(b)||needHeli(b))continue;let t=t0,did=0;
  if(b.trip){if(b.trip.end>lim)continue;res.cash+=b.trip.reward;t=b.trip.end;b.trip=null;did++}
  for(let g=0;g<20000;g++){if(condOf(b)<30){const c=repCost(b);if(c>0&&S.cash+res.cash>=c){res.cash-=c;res.rep+=c;b.cond=100}}/* Ultra VIP: bakım da otomatik */if(condOf(b)<20)break;const tr=tripsOf(b).find(x=>x.id===b.autoTrip)||tripsOf(b)[0],d=tripDur(b,tr)*1000,pay=tripPay(b,tr);wearBoat(b,tr.wear);S.stats.trips++;
   if(t+d>lim){b.trip={id:tr.id,name:tr.name,start:t,end:t+d,reward:pay};break}res.cash+=pay;t+=d;did++}
  if(did){res.n+=did;res.boats++;OFFAUTO.add(b.id);syncSlot(b)}}
 S.cash+=res.cash;S.stats.earned+=res.cash;return res}
function offlineInc(sec){let p=0,n=0;for(const b of S.boats){if(OFFAUTO.has(b.id))continue;if(b.loc){if(!b.trip){p+=boatPos(b,1);n+=salOf(b)}else{const away=Math.max(0,Math.min(sec,(b.trip.end-(now()-sec*1000))/1000)),f=1-away/sec;p+=boatPos(b,1)*f;n+=salOf(b)*f}}}let bs=0;if(S.boost>now()-sec*1000){bs=Math.min(sec,(S.boost-(now()-sec*1000))/1000)}return(p*(sec+bs)-n*sec)/60}
/* ================= DENİZ OLAYLARI (oyunda beklerken) ================= */
const SEA_ART={
fish:`<svg class="art" viewBox="0 0 80 60" width="62" height="47" aria-hidden="true"><defs><linearGradient id="fg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe17a"/><stop offset=".55" stop-color="#ffb02e"/><stop offset="1" stop-color="#f07a1a"/></linearGradient><linearGradient id="fg2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9a2a"/><stop offset="1" stop-color="#e2581b"/></linearGradient></defs>
<path d="M60 30 L78 14 Q74 30 78 46 Z" fill="url(#fg2)" stroke="#b9450f" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M30 12 Q40 2 50 12" fill="#ff9a2a" stroke="#b9450f" stroke-width="1.5"/>
<ellipse cx="36" cy="30" rx="27" ry="17" fill="url(#fg1)" stroke="#b9450f" stroke-width="1.8"/>
<path d="M30 22 q4 8 0 16 M38 20 q4 10 0 20 M46 22 q4 8 0 16" fill="none" stroke="#e88a1f" stroke-width="1.4" opacity=".7"/>
<path d="M33 36 q6 8 12 2" fill="#ffcf5a" stroke="#b9450f" stroke-width="1.3"/>
<ellipse cx="26" cy="22" rx="9" ry="4" fill="#fff" opacity=".55" transform="rotate(-18 26 22)"/>
<circle cx="18" cy="27" r="5.2" fill="#fff" stroke="#b9450f" stroke-width="1.2"/><circle cx="17" cy="27" r="2.8" fill="#1d2633"/><circle cx="16" cy="26" r="1" fill="#fff"/>
<path d="M10 34 q3 2 6 0" fill="none" stroke="#b9450f" stroke-width="1.5" stroke-linecap="round"/></svg>
<svg class="splash" viewBox="0 0 80 30" width="70" height="26" aria-hidden="true"><ellipse cx="40" cy="22" rx="26" ry="5" fill="none" stroke="#fff" stroke-width="2.4" opacity=".9"/><ellipse cx="40" cy="22" rx="15" ry="2.8" fill="rgba(255,255,255,.55)"/><circle class="d1" cx="24" cy="12" r="2.6" fill="#fff"/><circle class="d2" cx="56" cy="10" r="2.2" fill="#fff"/><circle class="d3" cx="40" cy="6" r="1.8" fill="#fff"/></svg>`,
bottle:`<svg class="art" viewBox="0 0 70 70" width="60" height="60" aria-hidden="true"><defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f9b6a" stop-opacity=".95"/><stop offset=".45" stop-color="#5fd3a0" stop-opacity=".75"/><stop offset="1" stop-color="#1f7a52" stop-opacity=".95"/></linearGradient></defs>
<ellipse cx="35" cy="58" rx="27" ry="5" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>
<g transform="rotate(-28 35 36)">
<rect x="22" y="22" width="26" height="36" rx="10" fill="url(#bg1)" stroke="#145c3c" stroke-width="1.8"/>
<path d="M29 22 v-8 q0-3 3-3 h6 q3 0 3 3 v8" fill="url(#bg1)" stroke="#145c3c" stroke-width="1.8"/>
<rect x="29.5" y="5" width="11" height="8" rx="2" fill="#b8814a" stroke="#7a4f22" stroke-width="1.4"/><path d="M31 8h8M31 10.5h8" stroke="#8d5d2c" stroke-width="1"/>
<rect x="28" y="30" width="14" height="20" rx="2" fill="#fff4d6" stroke="#c9a66b" stroke-width="1.2"/><path d="M28 34h14M28 46h14" stroke="#c9a66b" stroke-width="1"/><path d="M31 38h8M31 41h6" stroke="#9b7a4a" stroke-width="1" stroke-linecap="round"/>
<rect x="33" y="29" width="4" height="22" fill="#e2463a" opacity=".9"/>
<path d="M26 26 q-1 14 1 26" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>
<circle class="glint" cx="50" cy="16" r="3" fill="#fff"/></svg>`,
gull:`<svg class="art" viewBox="0 0 96 84" width="86" height="75" aria-hidden="true"><defs><radialGradient id="pg1" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#c98a4b"/><stop offset="1" stop-color="#7a4a1f"/></radialGradient></defs>
<g class="wingB"><path d="M44 34 Q30 14 8 16 Q22 26 30 38 Z" fill="#dfe6ea" stroke="#5b6670" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 16 Q14 18 18 22 L12 22 Z" fill="#2b333b"/></g>
<path d="M30 40 Q44 28 64 32 Q76 34 82 38 Q74 44 62 46 Q44 50 30 40 Z" fill="#fff" stroke="#5b6670" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M30 40 L18 36 L22 44 Z" fill="#fff" stroke="#5b6670" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="70" cy="34" r="7.5" fill="#fff" stroke="#5b6670" stroke-width="1.6"/>
<path d="M76 35 L88 37 L76 39.5 Z" fill="#ffc531" stroke="#b47d00" stroke-width="1.2" stroke-linejoin="round"/><circle cx="85" cy="37.6" r="1" fill="#e2463a"/>
<circle cx="71.5" cy="32.5" r="1.7" fill="#1d2633"/>
<g class="wingF"><path d="M48 36 Q40 10 18 4 Q30 20 36 40 Z" fill="#eef2f4" stroke="#5b6670" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 4 Q24 7 27 12 L21 11 Z" fill="#2b333b"/></g>
<path d="M54 46 L52 54 M60 45 L60 53" stroke="#e0a020" stroke-width="2" stroke-linecap="round"/>
<g class="bag"><path d="M52 53 L62 53" stroke="#7a4a1f" stroke-width="2"/><path d="M50 56 Q46 76 57 78 Q68 76 64 56 Q57 52 50 56 Z" fill="url(#pg1)" stroke="#4e2e10" stroke-width="1.6"/><path d="M50 57 Q57 61 64 57" fill="none" stroke="#4e2e10" stroke-width="1.6"/><circle cx="57" cy="68" r="5.5" fill="#ffd34d" stroke="#b47d00" stroke-width="1.3"/><text x="57" y="71" font-size="7.5" font-weight="900" text-anchor="middle" fill="#8a5c00" font-family="system-ui,sans-serif">₺</text><circle cx="49" cy="55" r="3" fill="#ffd34d" stroke="#b47d00" stroke-width="1"/><circle cx="65" cy="55" r="2.6" fill="#ffd34d" stroke="#b47d00" stroke-width="1"/></g></svg>`};
const SEA={next:{fish:0,bottle:0,gull:0},live:[]};
const SEA_DEF={
 fish:{every:60,life:4000,emoji:'🐟',tip:'Balık!'},
 bottle:{every:240,life:6000,emoji:'🍾',tip:'Şişede mesaj!'},
 gull:{every:180,life:6000,emoji:'🐦',tip:'Martı!'}};
function seaOk(){return S&&$('#splash').hidden&&$('#modal').hidden&&!document.hidden&&!tutActive()&&!covered()&&(V.mode==='map'||V.mode==='marina')&&!V.pick}
function seaSpot(){const cvr=cv.getBoundingClientRect(),hb=$('#hud').getBoundingClientRect().bottom,sh=$('#sheet'),shTop=sh.classList.contains('open')?sh.getBoundingClientRect().top:cvr.bottom,y0=Math.max(hb+110,cvr.top+110),y1=Math.min(shTop,cvr.bottom)-110;if(y1-y0<40)return null;
 const g=cv.getContext('2d'),kx=cv.width/cvr.width,ky=cv.height/cvr.height,water=(x,y)=>{try{const d=g.getImageData(Math.round((x-cvr.left)*kx),Math.round((y-cvr.top)*ky),1,1).data;return d[2]>d[0]+60&&d[2]>d[1]+8}catch(e){return false}};
 for(let k=0;k<40;k++){const x=cvr.left+50+Math.random()*(cvr.width-100),y=y0+Math.random()*(y1-y0);if(water(x,y)&&water(x-22,y)&&water(x+22,y)&&water(x,y-22)&&water(x,y+22))return[x,y]}
 return null}
function seaReward(kind){
 if(kind==='fish'){const v=10000;S.cash+=v;S.stats.earned+=v;S.seaN=(S.seaN||0)+1;return'+'+money(v)}
 if(kind==='bottle'){const dk=new Date().toDateString();if(!S.btl||S.btl.d!==dk)S.btl={d:dk,n:0};if(S.btl.n<5){S.btl.n++;S.gems+=1;return'+1 💎 · şişeden elmas çıktı'}const v=25000;S.cash+=v;S.stats.earned+=v;return'+'+money(v)+' · şişeden para çıktı'}
 if(kind==='gull'){const v=Math.max(15000,Math.round(Math.max(0,totalIpm())*3/1000)*1000);S.cash+=v;S.stats.earned+=v;return'+'+money(v)+' · martının kesesi'}}
function seaSpawn(kind){const p=seaSpot();if(!p)return false;const D=SEA_DEF[kind],e=document.createElement('button');e.className='seaev '+kind;e.setAttribute('aria-label',D.tip);
 e.innerHTML=SEA_ART[kind];
 let x=p[0],y=p[1];if(kind==='gull'){const cvr=cv.getBoundingClientRect(),fromL=Math.random()<.5;e.style.setProperty('--dx',(fromL?1:-1)*(cvr.width+120)+'px');x=fromL?cvr.left-60:cvr.right+60;if(!fromL)e.classList.add('rtl')}
 e.style.left=x+'px';e.style.top=y+'px';document.body.appendChild(e);let an=null;if(kind==='gull'){const dx=parseFloat(e.style.getPropertyValue('--dx'));an=e.animate([{transform:'translate(-50%,-50%)'},{transform:`translate(calc(-50% + ${dx}px),-50%)`}],{duration:D.life,easing:'linear',fill:'forwards'})}
 let done=false;const kill=()=>{if(e.parentNode)e.remove()};
 e.addEventListener('pointerdown',ev=>{ev.stopPropagation();ev.preventDefault();if(done)return;done=true;const t=seaReward(kind);mark();hud();floatTxt(t);const m=getComputedStyle(e).transform;if(an)an.cancel();e.style.transform=m;e.animate([{transform:m,opacity:1},{transform:m+' translateY(-30px) scale(1.6)',opacity:0}],{duration:450,easing:'ease-out',fill:'forwards'});setTimeout(kill,460)},{passive:false});
 setTimeout(()=>{if(!done){done=true;e.classList.add('gone');setTimeout(kill,400)}},D.life);return true}
setInterval(()=>{const evs=document.querySelectorAll('.seaev');if(evs.length){const sh=$('#sheet'),top=sh.classList.contains('open')?sh.getBoundingClientRect().top:1e9,bad=!$('#modal').hidden||(S&&tutActive());evs.forEach(e=>{const r=e.getBoundingClientRect();if(bad||r.top+r.height*.3>top)e.remove()})}},250);
setInterval(()=>{if(!seaOk())return;const t=(S.playS||0);for(const k of Object.keys(SEA_DEF)){if(!SEA.next[k])SEA.next[k]=t+(k==='fish'?20:SEA_DEF[k].every*(.6+Math.random()*.4));if(t>=SEA.next[k]){if(seaSpawn(k))SEA.next[k]=t+SEA_DEF[k].every*(k==='fish'?1:.75+Math.random()*.5);else SEA.next[k]=t+5}}},1000);
/* ================= yachtımdan.com — oyuncudan oyuncuya ikinci el ================= */
const ILAN_FEE=.05,ILAN_DESC=20;let ILT='liste',ILS='yeni',ILB=null;
function ilanRange(b){const v=Math.max(1000,boatValue(b));return[Math.round(v*.5/1000)*1000,Math.round(v*3/1000)*1000]}
function ilanParse(id,x){if(!x||x.st!=='open'&&x.st!=='sold')return null;let b=null;try{b=JSON.parse(x.bs)}catch(e){}if(!b||!KINDS[b.kind])return null;
 return{id,uid:isStr(x.uid,80),nick:isStr(x.nick,20)||'Kaptan',price:Math.max(0,+x.price||0),desc:isStr(x.desc,ILAN_DESC),st:x.st,t:+x.t||0,b,buyer:isStr(x.buyer,80),bn:isStr(x.bn,20)}}
function ilanLoad(){if(!online())return;Net.ilanT=now();Net.db.collection('ilan').orderBy('t','desc').limit(150).get().then(sn=>{Net.ilan=sn.docs.map(d=>ilanParse(d.id,d.data())).filter(Boolean);if(topSheet()==='ilan')refreshSheet()}).catch(netErr)}
function ilanClaim(){if(!online()||!S)return;S.ilan=S.ilan||{};S.ilanPaid=S.ilanPaid||{};
 Net.db.collection('ilan').where('uid','==',Net.uid).limit(50).get().then(sn=>{for(const d of sn.docs){const x=ilanParse(d.id,d.data());if(!x||x.st!=='sold'||S.ilanPaid[d.id])continue;
  const net=Math.round(x.price*(1-ILAN_FEE));S.ilanPaid[d.id]=now();S.cash+=net;S.stats.earned+=net;delete S.ilan[d.id];mark();hud();
  toast(`💸 ${x.b.name} yachtımdan.com'da ${x.bn||'bir kaptana'} satıldı: +${money(net)}`);Net.db.doc('ilan/'+d.id).delete().catch(()=>{})}
  if(topSheet()==='ilan')refreshSheet()}).catch(netErr)}
setInterval(()=>{if(S&&online()&&S.ilan&&Object.keys(S.ilan).length)ilanClaim()},45000);
function adoptBoat(x){if(!x||!KINDS[x.kind])return null;const b=JSON.parse(JSON.stringify(x));b.id=bid();b.loc=null;b.trip=null;b.home=S.home;b.name=isStr(b.name,20)||'Tekne';b.up=b.up&&typeof b.up==='object'?b.up:{};
 b.decks=Math.min(b.decks||1,decksMax(b.kind));b.amen=Array.isArray(b.amen)?b.amen.filter(k=>amenOk(b.kind,k)).slice(0,24):[];b.staff=Array.isArray(b.staff)?b.staff.filter(k=>STAFF[k]):[];b.paid=clamp(+b.paid||0,0,1e15);if(b.p0)b.p0=clamp(+b.p0||0,0,1e15);return b}
function ilanPost(id){const b=boatById(id),pi=$('#ilP'),di=$('#ilD');if(!b)return;if(!online())return toast('İlan vermek için çevrim içi olmalısın');
 if(S.boats.length<=1)return toast('Son tekneni satışa koyamazsın');if(b.trip)return toast('Tekne seferde; dönünce ilan verebilirsin');
 const[lo,hi]=ilanRange(b),price=Math.round(+String(pi&&pi.value||'').replace(/[^\d]/g,'')||0),desc=String(di&&di.value||'').replace(/[\r\n\t]/g,' ').trim().slice(0,ILAN_DESC);
 if(!(price>=lo&&price<=hi))return toast(`Fiyat ${money(lo)} ile ${money(hi)} arasında olmalı`);
 confirmBox(`${b.name} yachtımdan.com'da ${money(price)} fiyatla satışa çıkacak. Satılınca %5 komisyon düşülür, eline ${money(price*(1-ILAN_FEE))} geçer. İlan sürerken tekne filonda olmaz.`,'İlanı yayınla',()=>{
  const lid=Net.uid.slice(0,12)+'-'+bid();if(b.loc){S.cash+=Math.round((b.loc.price||0)*.5);releaseSlot(b.loc);b.loc=null}
  const copy=JSON.parse(JSON.stringify(b));S.boats=S.boats.filter(x=>x!==b);S.ilan=S.ilan||{};S.ilan[lid]={b:copy,price,desc,t:now()};reindex();mark();
  Net.db.doc('ilan/'+lid).set({uid:Net.uid,nick:S.nick,st:'open',price,desc,bs:JSON.stringify(copy),t:now()}).then(()=>{toast('İlanın yayında 🌐');ILT='benim';ilanLoad();refreshSheet()})
   .catch(e=>{netErr(e);const r=S.ilan[lid];if(r){S.boats.push(adoptBoat(r.b)||r.b);delete S.ilan[lid];reindex();mark()}toast('İlan yayınlanamadı, tekne geri geldi');refreshSheet()})})}
async function ilanCancel(lid){if(!online())return toast('Çevrim içi olmalısın');const r=S.ilan&&S.ilan[lid];let ok=false;
 try{if(Net.db.rpc){ok=!!(await Net.db.rpc('ilan_cancel',{lid}))}else{const sn=await Net.db.doc('ilan/'+lid).get();const x=sn.exists?sn.data():null;if(x&&x.st==='open'&&x.uid===Net.uid){await Net.db.doc('ilan/'+lid).delete();ok=true}}}catch(e){netErr(e)}
 if(!ok){ilanClaim();return toast('İlan kaldırılamadı: tekne az önce satılmış olabilir')}
 if(r){const nb=adoptBoat(r.b);if(nb){nb.name=r.b.name;S.boats.push(nb)}delete S.ilan[lid]}reindex();mark();toast('İlan kaldırıldı, teknen filona döndü');ilanLoad();refreshSheet()}
async function ilanBuy(lid){const x=(Net.ilan||[]).find(i=>i.id===lid);if(!x||!online())return;if(x.uid===Net.uid)return toast('Kendi ilanını alamazsın');if(S.cash<x.price)return toast(`${money(x.price-S.cash)} daha lazım`);
 confirmBox(`${x.b.name} (${KINDS[x.b.kind].name} · ${x.b.len} m) ${x.nick} kaptandan ${money(x.price)} karşılığında alınsın mı?`,'Satın al',async()=>{if(S.cash<x.price)return toast('Paran yetmiyor');let got=null;
  try{if(Net.db.rpc){got=await Net.db.rpc('ilan_buy',{lid,bnick:S.nick})}else{const ref=Net.db.doc('ilan/'+lid),sn=await ref.get(),d=sn.exists?sn.data():null;if(d&&d.st==='open'&&d.uid!==Net.uid){await ref.set(Object.assign({},d,{st:'sold',buyer:Net.uid,bn:S.nick,bt:now()}));await new Promise(r=>setTimeout(r,900));const s2=await ref.get(),d2=s2.exists?s2.data():null;if(d2&&d2.buyer===Net.uid)got=d2}}}catch(e){netErr(e)}
  const p=got&&ilanParse(lid,got);if(!p){ilanLoad();return toast('Bu tekne az önce satıldı ya da ilan kaldırıldı')}
  const nb=adoptBoat(p.b);if(!nb)return toast('Tekne alınamadı');nb.name=p.b.name;S.cash-=p.price;S.boats.push(nb);reindex();mark();hud();Net.ilan=(Net.ilan||[]).filter(i=>i.id!==lid);
  toast(`⛵ ${nb.name} artık senin! Bir marinaya bağlamayı unutma.`);closeSheet();openBoat(nb.id,'genel')})}
const sIlan=shKey(function(){if(online()&&(!Net.ilanT||now()-Net.ilanT>15000))ilanLoad();S.ilan=S.ilan||{};MINI={};
 const on=online(),all=(Net.ilan||[]).filter(x=>x.st==='open'),others=all.filter(x=>x.uid!==Net.uid),mine=Object.keys(S.ilan);
 let h=`<div class="webbar"><span class="lock">🔒</span><b>yachtımdan.com</b><span class="wb-sub">Kaptandan kaptana ikinci el</span></div>`;
 h+=`<div class="seg">${[['liste',`İlanlar${others.length?' ('+others.length+')':''}`],['ver','İlan ver'],['benim',`İlanlarım${mine.length?' ('+mine.length+')':''}`]].map(([k,t])=>`<button class="${ILT===k?'on':''}" data-a="ilt" data-t="${k}">${t}</button>`).join('')}</div>`;
 if(!on)h+=`<div class="note">yachtımdan.com için çevrim içi olmalısın.</div>`;
 if(ILT==='liste'){const arr=others.slice();if(ILS==='ucuz')arr.sort((a,b)=>a.price-b.price);else if(ILS==='pahali')arr.sort((a,b)=>b.price-a.price);
  h+=`<div class="seg sm">${[['yeni','En yeni'],['ucuz','En ucuz'],['pahali','En pahalı']].map(([k,t])=>`<button class="${ILS===k?'on':''}" data-a="ils" data-t="${k}">${t}</button>`).join('')}</div>`;
  h+=arr.length?`<div class="ilist">${arr.map(x=>{const k='il'+x.id;MINI[k]=x.b;const b=x.b;return`<div class="ilcard"><canvas class="mini" data-mini="${k}"></canvas><div class="ilbody"><div class="row between"><b>${esc(b.name)}</b><b class="ilp">${money(x.price)}</b></div><small class="muted">${KINDS[b.kind].name} · ${b.len} m · ${b.year||''} · Sv ${(b.up&&b.up.motor||0)}/${(b.up&&b.up.gear||0)} · ${esc(x.nick)}</small>${x.desc?`<div class="ildesc">“${esc(x.desc)}”</div>`:''}<button class="btn sm" data-a="ilbuy" data-l="${esc(x.id)}" ${S.cash<x.price?'disabled':''}>${S.cash<x.price?'Para yetmez':'Satın al'}</button></div></div>`}).join('')}</div>`:`<div class="note">Şu an satışta tekne yok. İlk ilanı sen ver!</div>`}
 else if(ILT==='ver'){const b=ILB&&boatById(ILB);
  if(!b){h+=`<p class="muted">Satmak istediğin tekneyi seç. Satılınca fiyatın %5'i yachtımdan.com komisyonu olarak düşülür.</p><div class="list">${S.boats.map(b=>{const k='iv'+b.id;MINI[k]=b;const why=S.boats.length<=1?'Son teknen':b.trip?'Seferde':'';return`<button class="li" data-a="ilsel" data-b="${b.id}" ${why?'disabled':''}><canvas class="mini" data-mini="${k}"></canvas><span class="t"><b>${esc(b.name)}</b><small>${KINDS[b.kind].name} · ${b.len} m · değeri ${money(boatValue(b))}${why?` · <b class="bad">${why}</b>`:''}</small></span></button>`}).join('')}</div>`}
  else{const[lo,hi]=ilanRange(b),def=Math.round(boatValue(b)*1.1/1000)*1000;MINI['ivs']=b;
   h+=`<div class="ilcard"><canvas class="mini" data-mini="ivs"></canvas><div class="ilbody"><b>${esc(b.name)}</b><small class="muted">${KINDS[b.kind].name} · ${b.len} m · değeri ${money(boatValue(b))}</small></div></div>
   <label class="lbl">Fiyat (₺)</label><input autocomplete="off" type="text" inputmode="numeric" id="ilP" name="ilP" aria-label="Satış fiyatı" value="${def}"><small class="muted">${money(lo)} ile ${money(hi)} arası</small>
   <label class="lbl">Açıklama <small class="muted" id="ilC">0/${ILAN_DESC}</small></label><input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="ilD" name="ilD" aria-label="İlan açıklaması" maxlength="${ILAN_DESC}" placeholder="ör. Bakımlı, acil satılık…">
   <div class="ildesc prev" id="ilPrev">Açıklaman burada böyle görünecek</div>
   <div class="row" style="margin-top:12px"><button class="btn alt" data-a="ilsel" data-b="">Geri</button><button class="btn" data-a="ilpost" data-b="${b.id}">İlanı yayınla</button></div>`}}
 else{h+=mine.length?`<div class="ilist">${mine.map(l=>{const r=S.ilan[l],k='im'+l;MINI[k]=r.b;return`<div class="ilcard"><canvas class="mini" data-mini="${k}"></canvas><div class="ilbody"><div class="row between"><b>${esc(r.b.name)}</b><b class="ilp">${money(r.price)}</b></div><small class="muted">Satışta · satılınca eline ${money(r.price*(1-ILAN_FEE))} geçer</small>${r.desc?`<div class="ildesc">“${esc(r.desc)}”</div>`:''}<button class="btn alt sm" data-a="ilcancel" data-l="${esc(l)}">İlanı kaldır</button></div></div>`}).join('')}</div>`:`<div class="note">Satışta teknen yok. "İlan ver" sekmesinden teknelerini başka kaptanlara satabilirsin.</div>`;
  if(on)ilanClaim()}
 return{title:'yachtımdan.com',sub:on?'<span class="live"></span> Canlı ilanlar':'Çevrim dışı',size:'full',html:h,after:body=>{const d=body.querySelector('#ilD'),c=body.querySelector('#ilC'),pv=body.querySelector('#ilPrev');if(d)d.addEventListener('input',()=>{c.textContent=d.value.length+'/'+ILAN_DESC;pv.textContent=d.value?'“'+d.value+'”':'Açıklaman burada böyle görünecek'})}}},'ilan');
function needName(){if(!S||!S.boats[0]||S.boats[0].name!=='Martı'||!$('#splash').hidden)return;if(!$('#modal').hidden)return setTimeout(needName,1500);
 modal(`<h2>Teknene isim ver</h2><p>İlk teknenin adını sen koy. Bu isim marinada ve profilinde görünecek.</p><input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="nfIn" name="nfIn" aria-label="Tekne adı" maxlength="20" placeholder="ör. Yakamoz…"><button class="btn wide" data-a="nfirst" style="margin-top:12px">Kaydet</button>`);setTimeout(()=>{const i=$('#nfIn');if(i)i.focus()},60)}
function afterLoad(wasRunning,fromCloud){for(const b of(S.boats||[])){if(!b||!Array.isArray(b.staff))continue;const bad=b.staff.filter(x=>STAFF[x]&&!staffFits(b,x));if(bad.length){b.staff=b.staff.filter(x=>!bad.includes(x));for(const x of bad)S.cash+=staffCost(b,x);setTimeout(()=>toast(`${b.name}: ${bad.map(x=>STAFF[x].name).join(' ve ')} bu teknede çalışamaz, ücreti iade edildi`),2500)}}for(const b of(S.boats||[]))if(b&&KINDS[b.kind])b.decks=Math.min(b.decks||1,decksMax(b.kind));setTimeout(needName,1200);setTimeout(()=>{if(online())ilanClaim()},4000);const t=now(),dt=(t-S.t)/1000;evictIdle(dt);if(dt>30){const ao=offAuto(t-dt*1000,t),cap=Math.min(dt,offCap()),inc0=Math.max(0,offlineInc(cap))+shareOffInc(dt);S.cash+=inc0;S.stats.earned+=Math.max(0,inc0);const inc=inc0+ao.cash;if(ao.n)setTimeout(()=>toast(`👑 Ultra VIP: sen yokken ${ao.boats} teknen ${ao.n} sefer yaptı · ${money(ao.cash)}`),1500);S.t=t;const rd=S.boats.filter(b=>b.trip&&t>=b.trip.end).length;if(inc>1||rd)welcomeBack(inc,rd,dt)}S.t=t;reindex();hud();showHint();uiMode();if(SH.stack.length)renderSheet();dirty=true;if(wasRunning&&fromCloud)toast('Bulut kaydın yüklendi');if(tutActive())setTimeout(tutStart,1200)}
function welcomeBack(inc,rd,sec){modal(`<h2>Tekrar hoş geldin, kaptan!</h2><p>${dl(Math.round(sec))} boyunca uzaktaydın.</p>${sec>12*3600&&Object.values(S.shares||{}).some(n=>n)?'<p class="muted">📈 Hisselerin 12 saatten sonra daha az kazandırdı. Sık uğra!</p>':''}<div class="stats"><div class="stat"><small>Pasif kazanç</small><b class="okc">${money(inc)}</b></div><div class="stat"><small>Dönen tekne</small><b>${rd}</b></div><div class="stat"><small>Bakiye</small><b>${money(S.cash)}</b></div></div>${rd?'<p class="muted">Dönen teknelerinin kazancını Teknelerim\'den topla.</p>':''}${fishBoats().length?`<p>🎣 Seferdeki <b>${fishBoats().length}</b> teknen balık tutmayı bekliyor.</p>`:''}${streakNext()?'<p>📅 Bugünün giriş ödülü seni bekliyor.</p>':''}<button class="btn wide" data-a="mclose">Devam</button>`)}

/* ================= HİKÂYE GİRİŞİ ================= */
const STORY=[
 {k:'dawn',title:'Sinop · 1998',t:'Deden kırk yıl boyunca Karadeniz\'in hırçın sularında, ahşap teknesi Martı ile ağ attı.'},
 {k:'night',title:'Bir gece',t:'Bir gece dümeni sana bıraktı: "Denizi oku, tekneni koru. Gerisi kendiliğinden gelir."'},
 {k:'dream',title:'Ufukta',t:'Bodrum, Göcek, Yalıkavak… Ufuktan süper yatlar geçiyor. Şimdilik sadece bir hayal.'},
 {k:'goal',title:'Hedefin',t:'Balık tut, tekneni büyüt, tersanede kendi yatını yaptır. Marinalara ortak ol ve dedenden kalan deniz mirasına sahip çık.'},
 {k:'fish',title:'Bugün',t:'Her büyük filo tek bir av ile başlar. Ağları hazırla kaptan, deniz seni bekliyor!'}];
let STY={i:0,t0:0,raf:0,done:null};
function story(done){STY={i:0,t0:performance.now(),raf:0,done};let el=$('#story');if(!el){el=document.createElement('div');el.id='story';el.innerHTML=`<div id="stGate"><div class="sg-in"><small>Bir kaptanın hikâyesi</small><h1>YACHT</h1><b class="sg-tag">Yatların Kaptanı!</b><p>Karadeniz'de küçük bir balıkçı teknesiyle başla, dünyanın en büyük yat filosunu kur.</p><button class="btn gold big" id="stGo">▶ Hikâyeyi izle</button></div></div><canvas id="stCv"></canvas><div class="st-top"><b id="stTitle"></b><span id="stDots"></span></div><div class="st-cap"><p id="stTxt"></p><button class="btn gold" id="stBtn">Devam ›</button></div>`;document.body.appendChild(el);
  $('#stBtn').addEventListener('click',storyNext);el.addEventListener('click',e=>{if(e.target.id==='stCv')storyNext()})}
 el.hidden=false;const gate=$('#stGate');gate.hidden=false;$('#stGo').onclick=()=>{gate.classList.add('out');setTimeout(()=>{gate.hidden=true;gate.classList.remove('out')},400);storyScene();const loop=t=>{STY.raf=requestAnimationFrame(loop);drawStory(t/1000)};STY.raf=requestAnimationFrame(loop)}}
function storyScene(){const s=storyArr()[STY.i];$('#stTitle').textContent=s.title;$('#stDots').innerHTML=STORY.map((_,i)=>`<i class="${i===STY.i?'on':''}"></i>`).join('');$('#stBtn').textContent=STY.i===STORY.length-1?'Kaptan ol ›':'Devam ›';STY.t0=performance.now();$('#stTxt').textContent=''}
function storyNext(){const s=storyArr()[STY.i],shown=Math.floor((performance.now()-STY.t0)/28);if(shown<s.t.length){STY.t0=-1e9;return}
 if(STY.i<STORY.length-1){STY.i++;storyScene();return}
 cancelAnimationFrame(STY.raf);const el=$('#story');el.classList.add('out');setTimeout(()=>{el.hidden=true;el.classList.remove('out')},450);const d=STY.done;STY.done=null;if(d)d()}
const ST_MARTI={id:'st-marti',name:'Martı',kind:'balikci',len:7,color:'#2f80c3',decks:1,eng:{n:1,hp:40,mult:1},year:1998,builder:'',amen:[],staff:[],cond:80,up:{motor:0,gear:0},paid:1};
const ST_FLEET=[{id:'sf1',name:'',kind:'balikci',len:7,color:'#2f80c3',decks:1,eng:{n:1,hp:40,mult:1},year:1998,builder:'',amen:[],staff:[],cond:100,up:{motor:0,gear:0},paid:1,lab:'Martı'},{id:'sf2',name:'',kind:'trol',len:14,color:'#c0392b',decks:1,eng:{n:1,hp:400,mult:1},year:2010,builder:'',amen:[],staff:[],cond:100,up:{motor:0,gear:0},paid:1,lab:'Trol'},{id:'sf3',name:'',kind:'motoryat',len:26,color:'#ffffff',decks:2,eng:{n:2,hp:1800,mult:1},year:2024,builder:'',amen:['jakuzi'],staff:[],cond:100,up:{motor:0,gear:0},paid:1,lab:'Motoryat'},{id:'sf4',name:'',kind:'superyat',len:72,color:'#ffffff',decks:4,eng:{n:2,hp:6000,mult:1},year:2026,builder:'',amen:['havuz','helipad'],staff:[],cond:100,up:{motor:0,gear:0},paid:1,lab:'Süper yat'}];
const ST_YACHT={id:'st-y',name:'',kind:'superyat',len:60,color:'#ffffff',decks:4,eng:{n:2,hp:4000,mult:1},year:2026,builder:'',amen:['havuz','helipad'],staff:[],cond:100,up:{motor:0,gear:0},paid:1};
function drawStory(T){const cv=$('#stCv');if(!cv)return;const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);const sc=storyArr()[STY.i],k=sc.k,wy=h*.58,el=Math.max(0,(performance.now()-STY.t0)/1000);
 const zm=1+Math.min(el,12)*.006;c.translate(w/2,h*.55);c.scale(zm,zm);c.translate(-w/2,-h*.55);
 const night=k==='night'||k==='fish',sky=c.createLinearGradient(0,0,0,wy);
 if(k==='dawn'){sky.addColorStop(0,'#3d3a7a');sky.addColorStop(.6,'#e8829a');sky.addColorStop(1,'#ffc58a')}else if(k==='goal'){sky.addColorStop(0,'#ff9a5a');sky.addColorStop(.55,'#ffd08a');sky.addColorStop(1,'#ffe9c2')}else if(k==='dream'){sky.addColorStop(0,'#6fc3ee');sky.addColorStop(1,'#d9f2fb')}else{sky.addColorStop(0,'#050c24');sky.addColorStop(1,'#1a2f5e')}
 c.fillStyle=sky;c.fillRect(0,0,w,wy+1);
 if(night){const R=rng('stars');for(let i=0;i<90;i++){const x=R()*w,y=R()*wy*.9,a=.4+.6*Math.abs(Math.sin(T*1.3+i));c.fillStyle=`rgba(255,255,255,${a*.8})`;c.fillRect(x,y,1.6,1.6)}c.fillStyle='#fdf6d8';c.beginPath();c.arc(w*.8,wy*.25,Math.min(w,h)*.05,0,7);c.fill();c.fillStyle='rgba(253,246,216,.12)';c.beginPath();c.arc(w*.8,wy*.25,Math.min(w,h)*.11,0,7);c.fill()}
 else{const sx=w*.72,sy=wy*(k==='dawn'?.92:k==='goal'?.72:.3),sr=Math.min(w,h)*.07;const sg=c.createRadialGradient(sx,sy,sr*.5,sx,sy,sr*4);sg.addColorStop(0,'rgba(255,240,190,.55)');sg.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=sg;c.fillRect(0,0,w,wy);c.fillStyle=k==='dawn'?'#ffd27a':k==='goal'?'#fff1c9':'#fff4b8';c.beginPath();c.arc(sx,sy,sr,0,7);c.fill()}
 if(!night){c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<4;i++){const cx2=((T*(6+i*2)+i*w*.37)%(w+240))-120,cy2=wy*(.15+i*.12);for(let j=0;j<4;j++){c.beginPath();c.ellipse(cx2+j*22,cy2+(j%2)*5,30-j*3,11,0,0,7);c.fill()}}
  c.strokeStyle=k==='dawn'?'rgba(60,40,70,.75)':'rgba(40,60,80,.7)';c.lineWidth=1.8;c.lineCap='round';for(let i=0;i<5;i++){const bx2=((T*(28+i*6)+i*137)%(w+80))-40,by2=wy*(.25+.08*((i*3)%5))+Math.sin(T*2+i)*6,fl=Math.sin(T*8+i*2)*4;c.beginPath();c.moveTo(bx2-9,by2-fl);c.quadraticCurveTo(bx2-4,by2-5,bx2,by2);c.quadraticCurveTo(bx2+4,by2-5,bx2+9,by2-fl);c.stroke()}}
 // uzak tepeler
 c.fillStyle=night?'#0d1a38':k==='dawn'?'#5a4a7a':'#8fbf7a';c.beginPath();c.moveTo(0,wy);for(let x=0;x<=w;x+=20)c.lineTo(x,wy-18-Math.sin(x*.01+1)*14-Math.sin(x*.027)*8);c.lineTo(w,wy);c.fill();
 const sea=c.createLinearGradient(0,wy,0,h);if(night){sea.addColorStop(0,'#0f2c55');sea.addColorStop(1,'#061633')}else if(k==='dawn'){sea.addColorStop(0,'#c77d8f');sea.addColorStop(1,'#2a4f7d')}else{sea.addColorStop(0,'#4fb3e0');sea.addColorStop(1,'#1676b0')}c.fillStyle=sea;c.fillRect(0,wy,w,h-wy);
 c.strokeStyle=night?'rgba(255,255,255,.12)':'rgba(255,255,255,.25)';c.lineWidth=1.2;{const ph=(T*.35)%1,base=c.strokeStyle;for(let i=-1;i<9;i++){const f=i+ph;if(f<0)continue;const y=wy+10+f*f*5;if(y>h+4)continue;c.globalAlpha=Math.min(1,f/.8)*Math.min(1,(9-f)/1.2);c.beginPath();for(let x=0;x<=w;x+=22){const yy=y+Math.sin(x*.04+T+i)*1.6;x?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke()}c.globalAlpha=1;c.strokeStyle=base}
 if(k==='dream'){const yp=Math.min(w*.4,520)/60,x=((T*28)%(w+Math.min(w*.4,520)*2))-Math.min(w*.4,520);c.save();c.translate(x,wy-4);c.scale(yp,yp);c.globalAlpha=.92;drawBoatCut(c,ST_YACHT,{px:yp,t:T,ext:true,labels:false});c.restore();c.globalAlpha=1}
 if(k==='dawn'){c.fillStyle='#6d4a2c';c.fillRect(0,wy-6,w*.28,8);for(let i=0;i<4;i++)c.fillRect(w*.28*i/4+6,wy-6,5,28);
  const lx2=w*.9,lh=Math.min(h*.22,150);c.fillStyle='#4a3a5a';c.beginPath();c.moveTo(lx2-26,wy);c.lineTo(lx2+30,wy);c.lineTo(lx2+20,wy-12);c.lineTo(lx2-18,wy-12);c.fill();c.fillStyle='#f4efe6';c.beginPath();c.moveTo(lx2-10,wy-12);c.lineTo(lx2+10,wy-12);c.lineTo(lx2+6,wy-lh);c.lineTo(lx2-6,wy-lh);c.fill();c.fillStyle='#c0392b';for(let q=1;q<4;q++)c.fillRect(lx2-9+q*.8,wy-12-q*lh*.24,18-q*1.6,lh*.08);c.fillStyle='#ffe08a';c.fillRect(lx2-6,wy-lh-10,12,10);c.fillStyle='#3a3046';c.beginPath();c.moveTo(lx2-8,wy-lh-10);c.lineTo(lx2+8,wy-lh-10);c.lineTo(lx2,wy-lh-20);c.fill();
  const ba=T*.9;c.save();c.globalCompositeOperation='lighter';const bg2=c.createLinearGradient(lx2,0,lx2+Math.cos(ba)*w*.5,0);bg2.addColorStop(0,'rgba(255,230,150,.35)');bg2.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=bg2;c.beginPath();c.moveTo(lx2,wy-lh-5);c.lineTo(lx2+Math.cos(ba)*w*.5,wy-lh-5-30);c.lineTo(lx2+Math.cos(ba)*w*.5,wy-lh-5+30);c.fill();c.restore()}
 if(k==='goal'){const F=ST_FLEET,tot=F.reduce((a,b)=>a+Math.sqrt(b.len),0),gap=w*.035,avail=w*.9-gap*(F.length-1);let x=w*.05;F.forEach((b,i)=>{const bw=avail*Math.sqrt(b.len)/tot,pxm=bw/b.len,ap=clamp((el-.4-i*.55)/.6,0,1),e=1-Math.pow(1-ap,3);if(ap>0){c.save();c.globalAlpha=e;c.translate(x+bw/2,wy+Math.sin(T*1.3+i)*1.5+(1-e)*18);c.scale(pxm,pxm);drawBoatCut(c,b,{px:pxm,t:T,labels:false,ext:true});c.restore();c.globalAlpha=e;c.fillStyle='#3b2a12';c.font='700 '+Math.max(11,Math.min(15,w*.032))+'px system-ui';c.textAlign='center';c.fillText(b.lab,x+bw/2,wy+Math.max(28,h*.06));if(i<F.length-1){c.fillStyle='rgba(59,42,18,.55)';c.fillText('›',x+bw+gap/2,wy-8)}c.globalAlpha=1}x+=bw+gap})}
 // Martı
 if(k!=='goal'){const bob=Math.sin(T*1.4)*2,px=Math.min(w*.62/7,h*.3/7),bx=k==='dawn'?w*.48:w*.42;c.save();c.translate(bx,wy+bob);c.rotate(Math.sin(T*1.1)*.02);c.scale(px,px);drawBoatCut(c,ST_MARTI,{px,t:T,labels:false,ext:true});c.restore();
 if(night){const lx=bx+px*1.2,ly=wy-px*2.2+bob;const g=c.createRadialGradient(lx,ly,2,lx,ly,px*5);g.addColorStop(0,'rgba(255,220,120,.55)');g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;c.beginPath();c.arc(lx,ly,px*5,0,7);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.arc(lx,ly,Math.max(3,px*.25),0,7);c.fill()}
 }
 if(k==='fish'){const bx=w*.42,px=Math.min(w*.62/7,h*.3/7);for(let i=0;i<10;i++){const fx=bx+Math.sin(T*.8+i*1.7)*px*4,fy=wy+px*1.5+((i*37)%5)*px*.5+Math.cos(T+i)*4;c.fillStyle='rgba(180,220,255,.65)';c.beginPath();c.ellipse(fx,fy,px*.35,px*.12,Math.sin(T+i)*.2,0,7);c.fill();c.beginPath();c.moveTo(fx-px*.32,fy);c.lineTo(fx-px*.55,fy-px*.12);c.lineTo(fx-px*.55,fy+px*.12);c.fill()}}
 c.setTransform(d,0,0,d,0,0);const vg=c.createRadialGradient(w/2,h*.45,Math.min(w,h)*.35,w/2,h*.45,Math.max(w,h)*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=vg;c.fillRect(0,0,w,h);
 if(el<.7){c.fillStyle=`rgba(5,10,25,${1-el/.7})`;c.fillRect(0,0,w,h)}
 const shown=Math.min(sc.t.length,Math.floor(el/0.028)),tx=$('#stTxt');if(tx&&tx.textContent.length!==shown)tx.textContent=sc.t.slice(0,shown)}

/* ================= ÖĞRETİCİ (zorunlu) ================= */
const TUT=[
 {t:()=>`Hoş geldin kaptan! Burası <b>${MARINA[S.home].short}</b>. Martı şimdilik marinanın önünde demirli. Sana oyunu birkaç adımda tanıtacağım.`,btn:'Başlayalım'},
 {t:()=>`Sağ üstte paran ve elmasların duruyor. Yeşil <b>🌱 rozet</b> çaylak bonusun: servetin ${money(NB_END)} olana kadar bütün kazançların katlanarak gelir.`,sel:()=>'#hud .pill.cash',btn:'Devam'},
 {t:()=>'Hadi ilk seferine çıkalım. Alttaki <b>Teknelerim</b>\'e dokun.',sel:()=>'#tabs [data-t=boats]',wait:()=>topSheet()==='mine'},
 {t:()=>'Listede teknen <b>Martı</b> var, ona dokun.',sel:()=>`#shBody [data-a=boat][data-id="${S.boats[0].id}"]`,wait:()=>topSheet()==='boat'},
 {t:()=>'<b>Sefer</b> sekmesine geç.',sel:()=>'#shBody [data-a=bt][data-t=sefer]',wait:()=>!!document.querySelector('#shBody [data-a=trip][data-tr=acik]')},
 {t:()=>'<b>Açık deniz avı</b>\'nı seç: orkinos ve kılıç peşinde, en kazançlı av. Kısa avlar dakika başına daha çok kazandırır ama sık dokunmak ister; uzun avlar sen yokken çalışır.',sel:()=>!$('#modal').hidden&&$('#modal [data-a=mok]')?'#modal [data-a=mok]':'#shBody [data-a=trip][data-tr=acik]',wait:()=>{const b=S.boats[0];return!!(b.trip&&b.trip.id==='acik')}},
 {t:()=>'Martı açık denize açıldı! Normalde 1 saat sürer ama ilk açık deniz avın bizden hediye: <b>Hemen bitir</b>\'e bas, ücretsiz.',sel:()=>'#shBody [data-a=rush]',wait:()=>!S.boats[0].trip},
 {t:()=>V.mode==='marina'?`Bu marinada istediğin bölümü seç (üstteki <b>Bölüm</b> düğmeleri), <b>küçük</b> tekne yerlerinden istediğin boş birine dokun ve <b>Yerleştir</b>'e bas. Beğenmezsen sol üstten geri çık, başka bir ucuz marina seç.`:`İlk kazancın kasada! Şimdi teknen Martı için bir yuva bul. <b>Haritada 1-2 yıldızlı ucuz bir marinaya dokun, sonra küçük tekne yerlerinden boş birine dokunup Yerleştir'e bas.</b> Karadeniz'de balık bol, gelir ×1,2.`,dyn:()=>V.mode,sel:()=>`#shBody [data-a=domoor][data-b="${S.boats[0].id}"]:not([disabled])`,area:1,on:()=>closeSheet(),btn:()=>V.mode==='marina'?'':'Yakındaki marinayı göster',go:()=>{closeSheet();enterMarina(tutMid())},wait:()=>!!S.boats[0].loc},
 {t:()=>`Harika, Martı artık marinada ve sen yokken de kazanıyor. Şimdi tekneni geliştir: <b>Av ekipmanı</b> her seviyede sefer kazancını %8 artırır.`,on:()=>{closeSheet();openBoat(S.boats[0].id,'genel')},sel:()=>'#shBody [data-a=up][data-k=gear]',wait:()=>(S.boats[0].up.gear||0)>=1,btn:'Sonra',go:()=>tutNext()},
 {t:()=>`Burası <b>Günlük çark</b>: her gün bir kez <b>ücretsiz</b> çevir, para ve elmas kazan. VIP'ler günde 2 kez çevirir.`,on:()=>{openSheet(sShop,[],{size:'full'});setTimeout(()=>{const e=$('#shBody');if(e)e.scrollTop=0},60)},sel:()=>'#shBody .card.gift',btn:'Devam'},
 {t:()=>`Her gün <b>3 günlük görev</b> çıkar. Bitirdiğinde <b>elmas ve para</b> kazanırsın; üçü birden bitince bonus da var (günde en fazla 20 elmas). Ödülünü buradan alırsın.`,on:()=>openSheet(sShop,[],{size:'full'}),sel:()=>'#tutTasks',btn:'Anladım'},
 {t:()=>'<b>Elmaslar</b> seferleri anında bitirir: açık deniz avı ilk <b>5 seferde sadece 14 elmas</b>, sonra her dakika 1 elmas. Başlangıçta <b>100 elmasın</b> var; görevlerden günde 20 elmasa kadar kazanırsın.',sel:()=>'#gemBtn',btn:'Devam'},
 {t:()=>'Hazırsın kaptan! Sırada pazardaki ikinci el tekneler, tersanede kendi yatın, hisseler, arkadaşlar ve Lüks Butik var. İyi rüzgârlar!',btn:'Oyuna başla',go:()=>{closeSheet()}}];
let TU={on:false,iv:0,miss:0};
{const tab=()=>{const t=document.querySelector('#tabs [data-t=boats]');if(t)t.click()},sef=()=>openBoat(S.boats[0].id,'sefer');TUT[3].fix=tab;TUT[4].fix=sef;TUT[5].fix=sef;TUT[6].fix=sef}
function tutActive(){return!!(S&&S.tutG!=null&&S.tutG<99)}
function tutStart(){if(!tutActive())return;const b=S.boats[0];if(b&&b.loc){if(S.tutG<8)S.tutG=8}else if(b&&b.trip&&b.trip.id==='acik'&&S.tutG<6)S.tutG=6;else if(S.tutG>7)S.tutG=7;
 let el=$('#tut');if(!el){el=document.createElement('div');el.id='tut';el.innerHTML=`<div class="tut-ring" id="tutRing"></div><div class="tut-hand" id="tutHand">👆</div><div class="tut-blk" id="tutB0"></div><div class="tut-blk" id="tutB1"></div><div class="tut-blk" id="tutB2"></div><div class="tut-blk" id="tutB3"></div><div class="tut-card" id="tutCard"><div class="tut-av">⚓</div><div class="tut-body"><div class="tut-prog"><i id="tutProg"></i></div><small id="tutStep"></small><p id="tutTxt"></p><button class="btn sm" id="tutBtn"></button></div></div>`;document.body.appendChild(el);
  $('#tutBtn').addEventListener('click',()=>{const st=TUT[S.tutG];if(!st)return;if(st.go)st.go();if(!st.wait)tutNext()})}
 el.hidden=false;TU.on=true;TU.miss=0;tutRender();clearInterval(TU.iv);TU.iv=setInterval(tutTick,200)}
function tutMid(){const b=S.boats[0],f=totalFame(),h=MARINA[S.home];if(!marinaLocked(S.home,b.len,f)&&h.tier<=2)return S.home;let best=null,bd=1e18;for(const m of MARINAS){if(marinaLocked(m.id,b.len,f)||m.tier>2)continue;const d=Math.hypot(m.pos[0]-h.pos[0],m.pos[1]-h.pos[1])+berthPrice(m.id,b.len)/2e4;if(d<bd){bd=d;best=m.id}}return best||S.home}
async function tutMoor(){if(TU.busy)return;TU.busy=true;const b=S.boats[0],mid=tutMid();closeSheet();try{const tried=new Set();for(let k=0;k<6&&!b.loc;k++){let sl=null,sec=1;for(let q2=1;q2<=secCount(mid)&&!sl;q2++){const L=lay(mid,q2);sl=L.slots.find(x=>!tried.has(q2+'-'+x.id)&&slotFits(x.cls,b.len)&&!occupant(mid,q2,x));if(sl)sec=q2}if(!sl)break;tried.add(sec+'-'+sl.id);await doMoor(b.id,mid,sec,sl.id)}}catch(e){console.error(e)}TU.busy=false;if(!b.loc)toast('Bağlanamadı, tekrar dene');else if(mid!==S.home)toast(`${b.name} · ${MARINA[mid].short} marinasına bağlandı`)}
function tutPick(){if(!S||!tutActive()||S.tutG!==7||V.mode!=='marina')return null;const b=S.boats[0];return b&&!b.loc&&!tutLock(V.mid)?b:null}
function tutFree(mid,sec,b){return lay(mid,sec).slots.filter(x=>slotFits(x.cls,b.len)&&!occupant(mid,sec,x))}
function secGlow(b){document.querySelectorAll('#secs .sc').forEach(e=>e.classList.remove('tutglow'));if(!b||V.mode!=='marina')return;for(let i=1;i<=secCount(V.mid);i++){const e=document.querySelector(`#secs .sc[data-n="${i}"]`);if(e&&tutFree(V.mid,i,b).length)e.classList.add('tutglow')}}
setInterval(()=>{if(S&&!tutPick()){const b=V.pick?boatById(V.pick):null;if(b||document.querySelector('#secs .sc.tutglow'))try{secGlow(b)}catch(e){}}},500);
function tutGuide(){const b=tutPick();secGlow(b);if(!b)return;
 const key=V.mid+'|'+V.sec;if(TU.gk===key)return;TU.gk=key;
 let fr=tutFree(V.mid,V.sec,b);if(!fr.length){for(let i=1;i<=secCount(V.mid);i++){if(tutFree(V.mid,i,b).length){TU.gk=null;setSection(i);return}}return}
 fr=fr.slice(0,12);let x=0,y=0;for(const sl of fr){x+=sl.x+Math.cos(sl.dir)*sl.len/2;y+=sl.y+Math.sin(sl.dir)*sl.len/2}x/=fr.length;y/=fr.length;
 if(topSheet()==='marina')closeSheet();const ts=Math.min(limits().max,Math.max(limits().fit||1,2.6));flyTo(x,y+H*.1/ts,ts,800)}
function tutMoorRect(){const b=S.boats[0];if(!b||b.loc)return null;
 if(V.mode==='map'){const m=MARINA[tutMid()];const[x,y]=toS(m.pos[0],m.pos[1]);if(x<0||y<0||x>W||y>H){if(!V.anim)flyTo(m.pos[0],m.pos[1],Math.max(V.cam.s,3),700);return null}const cv0=cv.getBoundingClientRect();return[cv0.left+x-24,cv0.top+y-24,cv0.left+x+24,cv0.top+y+24]}
 if(topSheet()==='marina')closeSheet();if(topSheet())return null;
 const key=V.mid+'|'+V.sec;if(TU.slotK!==key){TU.slotK=key;TU.slot=null;const L=lay(V.mid,V.sec);if(!marinaLocked(V.mid,b.len,totalFame())&&S.cash>=berthPrice(V.mid,b.len))TU.slot=L.slots.find(x=>slotFits(x.cls,b.len)&&!occupant(V.mid,V.sec,x))||null;
  if(!TU.slot){const t=tutMid();if(t!==V.mid){enterMarina(t);return null}}
  else{const sl=TU.slot;flyTo(sl.x+Math.cos(sl.dir)*sl.len/2,sl.y+Math.sin(sl.dir)*sl.len/2,Math.max(V.cam.s,Math.min(limits().max,6)),700)}}
 const sl=TU.slot;if(!sl||occupant(V.mid,V.sec,sl)){TU.slotK=null;return null}if(V.anim)return null;
 const[x,y]=toS(sl.x+Math.cos(sl.dir)*sl.len/2,sl.y+Math.sin(sl.dir)*sl.len/2),r=Math.max(20,sl.len*V.cam.s*.55),cv0=cv.getBoundingClientRect();return[cv0.left+x-r,cv0.top+y-r,cv0.left+x+r,cv0.top+y+r]}
function tutNext(){S.tutG++;TU.miss=0;if(S.tutG>=TUT.length){S.tutG=99;tutEnd();mark();return}saveLocal();tutRender()}
function tutEnd(){TU.on=false;clearInterval(TU.iv);const el=$('#tut');if(el)el.hidden=true;showHint()}
function tutRender(){const st=TUT[S.tutG];if(!st)return;const tf=(LANG==='en'&&TUT_EN[S.tutG])||st.t;if(st.on&&TU.onG!==S.tutG){TU.onG=S.tutG;try{st.on()}catch(e){console.error(e)}}const nm=esc((S.boats[0]&&S.boats[0].name)||'Martı');$('#tutTxt').innerHTML=tf().replace(/Martı/g,nm);$('#tutStep').textContent=`Öğretici · ${S.tutG+1}/${TUT.length}`;{const pg=$('#tutProg');if(pg)pg.style.width=(100*(S.tutG+1)/TUT.length)+'%';const cd=$('#tutCard');if(cd&&TU.anG!==S.tutG){TU.anG=S.tutG;cd.classList.remove('enter');void cd.offsetWidth;cd.classList.add('enter')}}const b=$('#tutBtn'),bt=typeof st.btn==='function'?st.btn():st.btn;b.hidden=!bt;b.textContent=bt||'';TU.dk=st.dyn?st.dyn():null;$('#hint').hidden=true;tutTick()}
function tutTick(){if(!tutActive()){tutEnd();return}const st=TUT[S.tutG];if(!st)return;try{tutGuide()}catch(e){}
 if(st.wait&&st.wait()){tutNext();return}
 if(st.dyn&&st.dyn()!==TU.dk){tutRender();return}
 const ring=$('#tutRing'),card=$('#tutCard'),B=[0,1,2,3].map(i=>$('#tutB'+i)),W=innerWidth,H=innerHeight;
 let t=null;{const q=st.sel&&st.sel();t=q?document.querySelector(q):null}if(t&&t.offsetParent===null)t=null;
 let RR=null;if(t){const r=t.getBoundingClientRect();RR=[r.left,r.top,r.right,r.bottom]}else if(st.rect){try{RR=st.rect()}catch(e){RR=null}}
 if(st.sel&&!RR){TU.miss++;}else TU.miss=0;
 const blockAll=!st.free&&!st.sel&&!st.rect,noBlock=!!st.free;if(st.sel&&!RR&&!st.area&&TU.miss>15){TU.miss=0;if(!$('#modal').hidden&&!$('#modal [data-a=mok]'))closeModal();try{if(st.on)st.on();else if(st.fix)st.fix()}catch(e){}}const hand=$('#tutHand');
 if(t&&TU.sc!==S.tutG){TU.sc=S.tutG;try{t.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}
 let area=false;if(!RR&&st.area){const hb=$('#hud'),tb=$('#tabs');RR=[0,hb?hb.getBoundingClientRect().bottom:0,W,tb?tb.getBoundingClientRect().top:H];area=true;TU.miss=0}
 if(RR){const r={left:RR[0],top:RR[1],right:RR[2],bottom:RR[3]},p=6,x0=Math.max(0,r.left-p),y0=Math.max(0,r.top-p),x1=Math.min(W,r.right+p),y1=Math.min(H,r.bottom+p);if(hand){hand.hidden=!!st.btnOnly;Object.assign(hand.style,{left:Math.min(W-44,(x0+x1)/2+4)+'px',top:Math.min(H-50,y1-6)+'px'})}
  ring.hidden=false;Object.assign(ring.style,{left:x0+'px',top:y0+'px',width:(x1-x0)+'px',height:(y1-y0)+'px'});
  const rects=[[0,0,W,y0],[0,y1,W,H-y1],[0,y0,x0,y1-y0],[x1,y0,W-x1,y1-y0]];B.forEach((b,i)=>{const[a,bb,c,d]=rects[i];Object.assign(b.style,{left:a+'px',top:bb+'px',width:c+'px',height:Math.max(0,d)+'px'});b.hidden=false});
  const mid=(r.top+r.bottom)/2;card.classList.toggle('top',area?false:mid>H*.5);if(area){ring.hidden=true;if(hand)hand.hidden=true}}
else{ring.hidden=true;if(hand)hand.hidden=true;B.forEach((b,i)=>{if((blockAll||(st.sel&&!st.free))&&i===0){Object.assign(b.style,{left:'0px',top:'0px',width:W+'px',height:H+'px'});b.hidden=false}else b.hidden=true});card.classList.toggle('top',!!st.free)}
 if(noBlock){B.forEach(b=>b.hidden=true);if(hand)hand.hidden=true}
 document.querySelector('#tut').classList.toggle('dim',blockAll)}

/* ================= AÇILIŞ ================= */
function hideSplash(){const s=$('#splash');if(!s||s.hidden)return;if(!SET.acct){SET.acct={p:'misafir',t:Date.now()};saveSet()}sndStart();if(S){setTimeout(musicStart,600);setTimeout(needName,900)}s.classList.add('out');setTimeout(()=>{s.hidden=true;cancelAnimationFrame(splRaf)},450);if(!S)story(()=>{if(!S)welcome()})}
function welcome(){modal(`<h2>Hoş geldin, kaptan!</h2><p>1998 model ahşap bir balıkçı teknesiyle açık denizde başlıyorsun. Marina yok, iskele yok — önce balık tutup para biriktireceksin. Yeterli paran olunca ucuz bir limanda yer kiralarsın.</p><label class="lbl">Kaptan adın</label><input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="wNick" name="wNick" aria-label="Kaptan adı" maxlength="18" placeholder="ör. Kaptan Deniz…" value="Kaptan ${Math.floor(1000+Math.random()*9000)}"><label class="lbl">Teknenin adı</label><input autocomplete="off" spellcheck="false" autocorrect="off" type="text" id="wBoat" name="wBoat" aria-label="Tekne adı" maxlength="20" placeholder="ör. Yakamoz…"><label class="lbl">Başlangıç limanın · ucuz marinalardan birini seç</label><select id="wHome">${(()=>{const L=MARINAS.filter(m=>m.tier<=2),def=L[Math.floor(Math.random()*L.length)].id,g=[['🐟 Karadeniz · balık bol, gelir ×1,2',L.filter(m=>fishSea(m.id))],['Diğer kıyılar',L.filter(m=>!fishSea(m.id))]];return g.map(([t,a])=>a.length?`<optgroup label="${t}">${a.map(m=>`<option value="${m.id}" ${m.id===def?'selected':''}>${m.short} · ${m.city} · ${'★'.repeat(m.tier)} · yer ${money(berthPrice(m.id,7))}</option>`).join('')}</optgroup>`:'').join('')})()}</select><small class="muted">Her kaptan farklı bir limandan başlar. Pahalı lüks marinalar daha sonra, büyük teknelerle açılır.</small><button class="btn wide" data-a="start" style="margin-top:14px">Denize aç</button>`);setTimeout(()=>{const i=$('#wNick');if(i)i.select()},50)}
function startNew(){const bn=(($('#wBoat')||{}).value||'').trim().slice(0,20);if(!bn){toast('Teknene bir isim ver');const i=$('#wBoat');if(i){i.focus();i.classList.add('shake');setTimeout(()=>i.classList.remove('shake'),500)}return}setTimeout(musicStart,400);const nick=($('#wNick').value||'').trim().slice(0,18)||'Kaptan',home=MARINA[$('#wHome').value]&&MARINA[$('#wHome').value].tier<=2?$('#wHome').value:'sinop';S=newSave(nick,home);S.boats[0].name=bn;if(Net.state==='online')S.uid=Net.uid;closeModal();reindex();mark();if(Net.state==='online'){saveServer();publish()}const m=MARINA[home];V.cam={x:m.pos[0],y:m.pos[1],s:1.2};clampCam();flyTo(m.pos[0],m.pos[1],3,1400);setTimeout(()=>{enterMarina(home,1);closeSheet();focusBoat(S.boats[0].id)},1600);setTimeout(tutStart,2600);showHint()}
let splRaf=0;
const SPL={t0:0};
function splash(){return;const c=$('#splCv');if(!c)return;const ctx2=c.getContext('2d');
 const yacht={id:'spl',name:'YACHT',kind:'superyat',len:58,color:'#ffffff',decks:4,eng:{n:2,hp:2400,mult:1},year:YEAR,builder:'',amen:['havuz','jakuzi','parti','sinema','spa','bar','helipad'],staff:['kaptan','dj','barmen','pilot'],cond:100,up:{motor:0,gear:0},paid:1e9};
 const R=rng('splash'),birds=[],boats=[];
 for(let i=0;i<7;i++)birds.push({x:R(),y:.1+R()*.22,s:.5+R()*.6,sp:.012+R()*.02,ph:R()*7});
 for(let i=0;i<4;i++)boats.push({x:R(),y:.56+R()*.08,sp:(.004+R()*.006)*(R()<.5?-1:1),len:10+R()*16,col:R()<.6?'#ffffff':pick(R,YACHT_COLORS)});
 SPL.t0=performance.now();
 const loop=t=>{const sp=$('#splash');if(!sp||sp.hidden)return;
  const w=sp.clientWidth,h=sp.clientHeight,d=Math.min(2,devicePixelRatio||1);
  if(c._w!==w||c._h!==h){c._w=w;c._h=h;c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px'}
  const T=(t-SPL.t0)/1000,g=ctx2;g.setTransform(d,0,0,d,0,0);
  const hz=h*.62;
  const sky=g.createLinearGradient(0,0,0,hz);sky.addColorStop(0,'#0b3f63');sky.addColorStop(.45,'#1f7fae');sky.addColorStop(.8,'#8ed0e0');sky.addColorStop(1,'#ffd9a0');
  g.fillStyle=sky;g.fillRect(0,0,w,hz);
  const sy=hz-Math.min(1,T/3)*h*.2-h*.04,sx=w*.74;
  const gl=g.createRadialGradient(sx,sy,h*.04,sx,sy,h*.16);gl.addColorStop(0,'rgba(255,230,170,.55)');gl.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=gl;g.beginPath();g.arc(sx,sy,h*.16,0,7);g.fill();
  g.fillStyle='#ffe9a8';g.beginPath();g.arc(sx,sy,h*.055,0,7);g.fill();
  for(let i=0;i<4;i++){const cx2=((T*6+i*260)%(w+360))-180,cy=h*(.1+i*.055);g.fillStyle='rgba(255,255,255,'+(.13+i*.03)+')';
   g.beginPath();g.ellipse(cx2,cy,70,15,0,0,7);g.ellipse(cx2+40,cy-7,45,12,0,0,7);g.ellipse(cx2-40,cy+3,38,10,0,0,7);g.fill()}
  g.fillStyle='rgba(16,60,78,.5)';g.beginPath();g.moveTo(0,hz);
  for(let x=0;x<=w;x+=18){const yy=hz-28-Math.sin(x*.004+1.2)*22-Math.sin(x*.011)*12;g.lineTo(x,yy)}g.lineTo(w,hz);g.fill();
  g.fillStyle='rgba(12,48,64,.65)';g.beginPath();g.moveTo(0,hz);
  for(let x=0;x<=w;x+=18){const yy=hz-10-Math.sin(x*.007+3)*14-Math.sin(x*.017+1)*7;g.lineTo(x,yy)}g.lineTo(w,hz);g.fill();
  const sea=g.createLinearGradient(0,hz,0,h);sea.addColorStop(0,'#1a8cc0');sea.addColorStop(1,'#0e5f8e');g.fillStyle=sea;g.fillRect(0,hz,w,h-hz);
  g.fillStyle='rgba(255,226,160,.26)';g.beginPath();g.moveTo(sx-h*.05,hz);g.lineTo(sx+h*.05,hz);g.lineTo(sx+w*.13,h);g.lineTo(sx-w*.13,h);g.fill();
  g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.6;
  for(let i=0;i<9;i++){const yy=hz+(h-hz)*(i+.6)/9;g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,yy+Math.sin(x*.02+T*1.4+i)*(2+i*.5));g.stroke()}
  for(const b of boats){const bx=(((b.x+b.sp*T)%1)+1)%1*w,by=hz+(h-hz)*(b.y-.56)/.5*.3+h*.04,px=Math.max(1.2,w*.00055*(18/b.len)*b.len/14);
   g.save();g.translate(bx,by);g.rotate(b.sp>0?0:Math.PI);g.scale(px,px);drawBoatTop(g,{id:'s'+b.len,kind:'motoryat',len:b.len,color:b.col,amen:[],staff:[],decks:1,eng:{n:1,hp:100}},{px,t:T});g.restore()}
  const k=clamp((T-.35)/2.6,0,1),ee=1-Math.pow(1-k,3);
  const bx2=w*(1.45-1.0*ee),by2=h*.775,px2=Math.min(w/(yacht.len*1.3),h*.36/14);
  g.save();g.translate(bx2,by2);g.scale(px2,px2);
  g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=.5;g.beginPath();g.moveTo(yacht.len*.5,0);g.quadraticCurveTo(yacht.len,1.5,yacht.len*1.6,2.4);g.stroke();
  drawBoatCut(g,yacht,{px:px2,t:T,labels:false});g.restore();
  g.fillStyle='rgba(20,110,150,.5)';g.beginPath();g.moveTo(0,by2);for(let x=0;x<=w;x+=10)g.lineTo(x,by2+Math.sin(x*.03+T*2.2)*3);g.lineTo(w,h);g.lineTo(0,h);g.fill();
  const scr=g.createLinearGradient(0,h*.72,0,h);scr.addColorStop(0,'rgba(5,40,62,0)');scr.addColorStop(1,'rgba(5,40,62,.72)');g.fillStyle=scr;g.fillRect(0,h*.72,w,h*.28);
  for(const b of birds){const bx3=(((b.x+b.sp*T)%1.2)-.1)*w,by3=h*b.y+Math.sin(T*1.3+b.ph)*10,sc=b.s*9;
   g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.6;g.beginPath();const f=Math.sin(T*5+b.ph)*.4;
   g.moveTo(bx3-sc,by3+f*sc);g.quadraticCurveTo(bx3-sc*.4,by3-sc*.45,bx3,by3);g.quadraticCurveTo(bx3+sc*.4,by3-sc*.45,bx3+sc,by3+f*sc);g.stroke()}
  splRaf=requestAnimationFrame(loop)};
 splRaf=requestAnimationFrame(loop)}
/* ================= BALIK TUTMA, ALBÜM, GİRİŞ SERİSİ, SAATLİK YARIŞ ================= */
const RAR=[{n:'Sıradan',c:'#8e9aa6',min:1,p:.70,w:.30,sp:3.1},{n:'Nadir',c:'#2f8fe0',min:3,p:.22,w:.21,sp:4.1},{n:'Epik',c:'#9b5cf0',min:10,p:.065,w:.15,sp:5.2},{n:'Efsanevi',c:'#f0a92b',min:0,p:.015,w:.11,sp:6.3}];
const FISH=[
 ['hamsi','Hamsi',0,'#9fb6c8','#6d8aa3','l'],['istavrit','İstavrit',0,'#9db2bd','#d9b84a','n'],['sardalya','Sardalya',0,'#a9bfd0','#5c7d99','l'],['kefal','Kefal',0,'#a4aeb6','#6f7c87','n'],['mezgit','Mezgit',0,'#c9c3b5','#8c8676','n'],
 ['izmarit','İzmarit',0,'#b9b6a8','#54606b','n'],['kupes','Kupes',0,'#c4bb8f','#8d8455','n'],['gumus','Gümüş',0,'#d4dde4','#9aa8b4','l'],['zargana','Zargana',0,'#7fb3a6','#3e7f72','w'],['uskumru','Uskumru',0,'#5f9a8e','#2f5d57','st'],
 ['kolyoz','Kolyoz',0,'#6a9fb0','#36616e','st'],['tirsi','Tirsi',0,'#b7c4cc','#7b8b96','r'],['isparoz','Isparoz',0,'#c8c1a3','#6a6a57','r'],['karagoz','Karagöz',0,'#a8acaf','#2e3338','r'],['sarpa','Sarpa',0,'#c9b46a','#8d7a33','st'],
 ['melanurya','Melanurya',0,'#bfc6cb','#333a40','n'],['cipura','Çipura',0,'#c3c9cc','#d4a637','r'],['levrek','Levrek',0,'#a9b3b9','#5a666e','n'],['barbunya','Barbunya',0,'#e08a7a','#c4573f','n'],['tekir','Tekir',0,'#e69a7c','#d7b44a','n'],
 ['kirlangic','Kırlangıç',0,'#d77a5c','#5aa1d8','n'],['iskorpit','İskorpit',0,'#c5613f','#8a3b25','sp'],['lipsoz','Lipsoz',0,'#d0734f','#9a462d','sp'],['hani','Hani',0,'#c9a27c','#7c5b3d','st'],['gelincik','Gelincik',0,'#a88f78','#6b5644','l'],
 ['caca','Çaça',0,'#b8c7d0','#7f97a6','l'],['aterina','Aterina',0,'#cfdbe2','#8fa7b5','l'],['mirmir','Mırmır',0,'#c7c0a9','#3b3f45','st'],['cinekop','Çinekop',0,'#8fb0c2','#4f7488','n'],['sarigoz','Sarıgöz',0,'#c4bfa0','#d9c041','r'],
 ['lufer','Lüfer',1,'#6fa3b8','#2f6377','n'],['palamut','Palamut',1,'#5e8fb0','#294f6a','st'],['kalkan','Kalkan',1,'#9b8a6d','#5d513c','f'],['sinagrit','Sinagrit',1,'#c98d8f','#8a4f55','r'],['fangri','Fangri',1,'#e2a08a','#b26249','r'],
 ['lahos','Lahos',1,'#8a6f55','#4d3a2a','sp'],['mercan','Mercan',1,'#e88b8b','#c2545a','r'],['dil','Dil balığı',1,'#b39a7c','#715d47','f'],['tranca','Trança',1,'#d9a5a0','#9c5d58','r'],['eskina','Eşkina',1,'#a58b5f','#5e4b2e','n'],
 ['orkinos','Orkinos',2,'#3f6f95','#e2c23a','big'],['kilic','Kılıç balığı',2,'#536f87','#2b3f50','w'],['akya','Akya',2,'#7fa4b5','#3e6273','big'],['sarikuyruk','Sarıkuyruk',2,'#8fb3c2','#e3c13b','big'],['mersin','Mersin balığı',2,'#7a7f86','#43484e','s'],
 ['ay','Ay balığı',3,'#a9b8c4','#6c7f8e','u'],['mavikopek','Mavi köpek balığı',3,'#3c6fa8','#24456b','s'],['manta','Manta vatozu',3,'#2d3e52','#f2f4f6','m'],['devmersin','Dev mersin',3,'#5d636b','#30353a','s'],['altinlufer','Altın lüfer',3,'#f2c94c','#c8901d','n'],
].map(([id,name,r,c,f,s])=>({id,name,r,c,f,s}));
const FISH_BY={};FISH.forEach(x=>FISH_BY[x.id]=x);
function fishSvg(sp,w,ghost){const c=ghost?'#2b3d52':sp.c,f=ghost?'#24344a':sp.f,s=sp.s,gold=!ghost&&sp.r===3;let b='';
 const eye=ghost?'':`<circle cx="80" cy="37" r="3.2" fill="#fff"/><circle cx="80.8" cy="37" r="1.6" fill="#132"/>`;
 if(s==='m'){b=`<path d="M60 18 L104 40 L60 62 L16 40 Z" fill="${c}"/><path d="M60 40 L60 78" stroke="${c}" stroke-width="3"/>${ghost?'':'<path d="M60 26 L92 40 L60 54 L28 40Z" fill="'+f+'" opacity=".25"/><circle cx="74" cy="34" r="2" fill="#fff"/><circle cx="74" cy="46" r="2" fill="#fff"/>'}`}
 else if(s==='u'){b=`<path d="M48 6 L60 26 L40 26Z" fill="${f}"/><path d="M48 74 L60 54 L40 54Z" fill="${f}"/><ellipse cx="58" cy="40" rx="30" ry="24" fill="${c}"/><rect x="24" y="28" width="8" height="24" rx="3" fill="${f}"/>${eye.replace(/80/g,'78')}`}
 else{const rx=s==='l'||s==='w'||s==='s'?40:s==='r'||s==='f'?30:s==='big'?38:35,ry=s==='l'?10:s==='w'?11:s==='s'?13:s==='r'?20:s==='f'?18:s==='big'?17:14,cx=58,tx=cx-rx+4;
  b=`<path d="M${tx} 40 L${tx-18} ${40-ry-4} L${tx-12} 40 L${tx-18} ${40+ry+4}Z" fill="${f}"/>`;
  if(s==='s')b+=`<path d="M56 ${40-ry} L64 ${40-ry-16} L72 ${40-ry}Z" fill="${f}"/>`;else b+=`<path d="M${cx-10} ${40-ry+2} Q${cx} ${40-ry-9} ${cx+12} ${40-ry+3}Z" fill="${f}"/>`;
  b+=`<ellipse cx="${cx}" cy="40" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  if(!ghost)b+=`<ellipse cx="${cx+2}" cy="${40+ry*.45}" rx="${rx*.8}" ry="${ry*.4}" fill="#fff" opacity=".22"/>`;
  if(!ghost&&s==='st')for(let i=0;i<4;i++)b+=`<path d="M${cx-18+i*10} ${40-ry+2} q4 ${ry} 0 ${ry*1.3}" stroke="${f}" stroke-width="2.2" fill="none" opacity=".75"/>`;
  if(!ghost&&s==='sp')for(let i=0;i<6;i++)b+=`<circle cx="${cx-18+(i%3)*14}" cy="${36+Math.floor(i/3)*8}" r="2.4" fill="${f}" opacity=".8"/>`;
  if(s==='w')b+=`<path d="M${cx+rx-2} 39 L${cx+rx+22} 40 L${cx+rx-2} 42Z" fill="${f}"/>`;
  b+=eye.replace(/80\.8/g,String(cx+rx-9.2)).replace(/cx="80"/g,`cx="${cx+rx-10}"`)}
 return`<svg viewBox="0 0 120 80" width="${w}" height="${Math.round(w*.667)}" aria-hidden="true">${gold?'<defs><radialGradient id="gl'+sp.id+'"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="40" rx="58" ry="38" fill="url(#gl'+sp.id+')"/>':''}${b}</svg>`}
const fishCan=b=>!!(b&&b.trip&&now()<b.trip.end&&!b.trip.fish);
function fishBoats(){return S?S.boats.filter(fishCan):[]}
/* ---- balık tutma v2: vuruş + çekme, bölgeler, boy/kilo rekoru, ekipman ---- */
const FREG={hamsi:'K',istavrit:'KME',sardalya:'ME',kefal:'KMEA',mezgit:'KM',izmarit:'MEA',kupes:'EA',gumus:'ME',zargana:'KME',uskumru:'KM',kolyoz:'MEA',tirsi:'KM',isparoz:'EA',karagoz:'EA',sarpa:'EA',melanurya:'EA',cipura:'EA',levrek:'KMEA',barbunya:'MEA',tekir:'KMEA',kirlangic:'ME',iskorpit:'MEA',lipsoz:'EA',hani:'EA',gelincik:'KM',caca:'K',aterina:'KME',mirmir:'EA',cinekop:'KM',sarigoz:'EA',
 lufer:'KME',palamut:'KM',kalkan:'K',sinagrit:'EA',fangri:'EA',lahos:'EA',mercan:'EA',dil:'ME',tranca:'EA',eskina:'EA',
 orkinos:'EA',kilic:'EA',akya:'MEA',sarikuyruk:'EA',mersin:'K',ay:'EA',mavikopek:'EA',manta:'A',devmersin:'K',altinlufer:'KM'};
const FKG={hamsi:[.015,.03],istavrit:[.1,.6],sardalya:[.05,.12],kefal:[.5,4],mezgit:[.1,.5],izmarit:[.05,.2],kupes:[.1,.4],gumus:[.01,.03],zargana:[.2,1],uskumru:[.2,.8],kolyoz:[.3,1.2],tirsi:[.2,1.5],isparoz:[.05,.2],karagoz:[.2,1.5],sarpa:[.2,1.2],melanurya:[.1,.5],cipura:[.3,2.5],levrek:[.5,6],barbunya:[.05,.3],tekir:[.05,.3],kirlangic:[.2,1.5],iskorpit:[.1,.8],lipsoz:[.3,2],hani:[.05,.3],gelincik:[.2,1.5],caca:[.01,.03],aterina:[.01,.03],mirmir:[.1,.8],cinekop:[.2,.6],sarigoz:[.1,.5],
 lufer:[.8,6],palamut:[1,5],kalkan:[2,12],sinagrit:[1,8],fangri:[1,6],lahos:[2,20],mercan:[.5,4],dil:[.2,1.5],tranca:[3,15],eskina:[.5,4],
 orkinos:[30,300],kilic:[20,150],akya:[5,35],sarikuyruk:[5,40],mersin:[10,60],ay:[50,500],mavikopek:[20,120],manta:[50,300],devmersin:[100,600],altinlufer:[6,12]};
const REGN={K:'Karadeniz',M:'Marmara',E:'Ege',A:'Akdeniz'},REGC={K:'#3a6e8f',M:'#2f9bb5',E:'#1f8fd0',A:'#e0803a'};
function regionOf(m){if(!m)return'E';const lo=m.lon,la=m.lat;if((la>=41&&lo>=28.98)||(lo>=29.96&&la>=40.6))return'K';if(la>=40&&la<41.15&&lo>=26.6&&lo<30)return'M';if(lo<28.4||la>=37.2)return'E';return'A'}
const boatRegion=b=>regionOf(b?MARINA[b.loc?b.loc.mid:b.home]:null);
const ROD=[{n:'Bambu olta',tol:1,reel:1},{n:'Karbon olta',tol:1.18,reel:1.08,p:25000},{n:'Profesyonel olta',tol:1.36,reel:1.16,p:250000},{n:'Efsane olta',tol:1.55,reel:1.25,p:1500000}];
const BAIT={k:{n:'Karides yemi',p:40000,pack:5,sh:[-.04,.04,0,0],d:'Nadir balık şansı %22’den %26’ya çıkar'},q:{n:'Kalamar yemi',p:250000,pack:5,sh:[-.055,.03,.02,.005],d:'Nadir, epik ve efsanevi şansı artar'}};
const FTRY=2;
function fkg(id){const r=FKG[id]||[.2,1],u=Math.random();return Math.round((r[0]+(r[1]-r[0])*Math.pow(u,2.2))*1000)/1000}
function fmtKg(w){w=+w||0;return w<1?Math.round(w*1000)+' g':String(w<10?w.toFixed(1):Math.round(w)).replace('.',',')+' kg'}
function regChips(id){return(FREG[id]||'').split('').map(k=>`<b class="rg" style="background:${REGC[k]}" title="${REGN[k]}">${k}</b>`).join('')}
function fsnd(k){if(!sndOn()||!SND.ctx)return;try{const c=SND.ctx,t=c.currentTime;const one=(type,f0,f1,d,v,at)=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.connect(g);g.connect(c.destination);const s=t+(at||0);o.frequency.setValueAtTime(f0,s);o.frequency.exponentialRampToValueAtTime(f1,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.start(s);o.stop(s+d+.02)};
 if(k==='plop')one('sine',520,140,.18,.22);else if(k==='tick')one('square',1500,1150,.025,.025);else if(k==='snap')one('sawtooth',320,60,.25,.16);else if(k==='cast')one('sine',300,900,.22,.1);else if(k==='win'){one('triangle',660,1320,.3,.16);[880,1110,1320,1760].forEach((f,i)=>one('triangle',f,f,.4,.1,.08*(i+1)))}}catch(e){}}
/* titreşim: uygulama sürümünde Capacitor Haptics; Android tarayıcıda navigator.vibrate; iPhone Safari'de (iOS 18+) gizli "switch" kutusu ile dokunsal tık */
let hapEl=null;function iosTick(){try{if(!hapEl){const l=document.createElement('label');l.setAttribute('aria-hidden','true');l.style.cssText='position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;l.appendChild(i);document.body.appendChild(l);hapEl=l}const f=document.activeElement;hapEl.click();const i=hapEl.firstChild;if(f&&f!==i&&f!==document.body&&f.focus)f.focus({preventScroll:true});else i.blur()}catch(e){}}
const buzz=ms=>{try{const n=Array.isArray(ms)?ms.reduce((a,b,i)=>i%2?a:a+b,0):(+ms||20);const H=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Haptics;
 if(H){H.impact({style:n>=80?'HEAVY':n>=35?'MEDIUM':'LIGHT'});return}
 if(navigator.vibrate){navigator.vibrate(ms);return}
 iosTick();if(n>=60)setTimeout(iosTick,90);if(n>=120)setTimeout(iosTick,180)}catch(e){}};
let FG=null;
function rollRar(bk){const sh=(BAIT[bk]||{}).sh||[0,0,0,0],p=RAR.map((x,i)=>Math.max(0,x.p+sh[i])),R0=Math.random()*p.reduce((a,b)=>a+b,0);let a=0;for(let i=3;i>=0;i--){a+=p[i];if(R0<a)return i}return 0}
function baitChips(){S.bait=S.bait||{};return['',...Object.keys(BAIT)].map(k=>{const n=k?(S.bait[k]||0):0;return`<button type="button" class="fb${(S.fbait||'')===k?' on':''}" data-a="fbsel" data-k="${k}" ${k&&!n?'disabled':''}>${k?BAIT[k].n+' ×'+n:'Yemsiz'}</button>`}).join('')}
function openFish(id){const b=boatById(id);if(!fishCan(b))return toast(b&&b.trip&&b.trip.fish?'Bu seferde balık tutma hakların bitti':'Balık tutmak için tekne seferde olmalı');
 if(FG&&FG.raf)cancelAnimationFrame(FG.raf);S.bait=S.bait||{};if(S.fbait&&!(S.bait[S.fbait]>0))S.fbait='';
 const rg=boatRegion(b),left=FTRY-(b.trip.ft||0),t0=performance.now();
 FG={id,rg,stage:'ready',t0,last:t0,P:.2,T:0,hold:false,r:0,msg:'Yemini seç, oltayı at.',burst:0,nb:0,tk:0,raf:0};
 modal(`<button class="fgx" data-a="fishx" aria-label="Kapat">✕</button><h2>🎣 Balık tutma</h2><p class="muted" style="margin:0 0 6px">${REGN[rg]} açıkları · ${ROD[S.rod||0].n} · Hak: <b>${left}/${FTRY}</b></p><div class="fbrow" id="fgBait">${baitChips()}</div>
 <canvas id="fgC" width="640" height="380" style="width:100%;border-radius:14px;display:block;background:#0e5a86;touch-action:none"></canvas>
 <div class="fgm" id="fgM" hidden><div><small>Misina gerginliği</small><div class="fgt"><i id="fgT"></i></div></div><div><small>Balığı çekiş</small><div class="fgp"><i id="fgP"></i></div></div></div>
 <p class="fgmsg" id="fgMsg" aria-live="polite">${FG.msg}</p>
 <button type="button" class="btn gold wide" id="fgB" style="min-height:58px;font-size:19px;touch-action:none;user-select:none;-webkit-user-select:none">Oltayı at</button>`);
 const B=$('#fgB'),up=()=>{if(FG)FG.hold=false};
 B.addEventListener('pointerdown',e=>{e.preventDefault();fishDown()});['pointerup','pointercancel','pointerleave'].forEach(k=>B.addEventListener(k,up));
 B.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)fishDown()}});B.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')up()});
 B.addEventListener('contextmenu',e=>e.preventDefault());
 const step=t=>{if(!FG||FG.stage==='done')return;if($('#modal').hidden||!$('#fgC')){fishAbort();return}fishStep(t);if(FG)FG.raf=requestAnimationFrame(step)};FG.raf=requestAnimationFrame(step)}
function fishAbort(){const f=FG;FG=null;if(!f)return;cancelAnimationFrame(f.raf);if(f.stage!=='ready'&&f.stage!=='done')fishFail(f,'close',true)}
function fishDown(){const f=FG;if(!f)return;const t=performance.now();
 if(f.stage==='ready')return fishCast();
 if(f.stage==='wait'){f.biteAt=Math.max(f.biteAt,t+1200)+500+Math.random()*900;f.msg='Erken! Biraz sabır, şamandırayı izle…';f.early=t;fsnd('plop');return}
 if(f.stage==='bite'){f.stage='reel';f.t1=t;f.hold=true;f.nb=t+900+Math.random()*1200;buzz(40);const m=$('#fgM');if(m)m.hidden=false;return}
 if(f.stage==='reel')f.hold=true}
function fishCast(){const f=FG,b=boatById(f.id);if(!b||!fishCan(b)){closeModal();return}const bk=S.fbait||'';if(bk){if(!(S.bait[bk]>0))return toast('Bu yem bitti');S.bait[bk]--}
 b.trip.ft=(b.trip.ft||0)+1;mark();f.bk=bk;f.r=rollRar(bk);f.stage='wait';f.ct=performance.now();f.biteAt=f.ct+1600+Math.random()*2200;f.msg='Şamandırayı izle… batınca VUR!';
 const bb=$('#fgBait');if(bb)bb.hidden=true;fsnd('cast')}
function fishStep(t){const f=FG,B=$('#fgB'),dt=Math.min(.05,(t-f.last)/1000);f.last=t;
 if(f.stage==='wait'){if(B)B.textContent='Bekle…';if(t>=f.biteAt){f.stage='bite';f.bt=t;f.win=[900,760,640,540][f.r];f.msg='VUR!';buzz(60);fsnd('plop')}}
 else if(f.stage==='bite'){if(B)B.textContent='VUR!';if(t-f.bt>f.win)return fishFail(f,'late')}
 else if(f.stage==='reel'){const st=[.55,.8,1.05,1.3][f.r],rod=ROD[S.rod||0];if(t>f.nb){f.burst=t+450+Math.random()*250;f.nb=t+1300+Math.random()*1500;buzz(70)}
  const bst=t<f.burst,fp=st*(.55+.45*Math.sin((t-f.t1)/1000*1.7+f.r))+(bst?.8*st:0);f.fp=fp;f.bst=bst;
  if(f.hold){f.P+=dt*(.32*rod.reel-.14*fp);f.T+=dt*(.5*fp+.08)/rod.tol;f.tk+=dt;if(f.tk>.09){f.tk=0;fsnd('tick')}}else{f.P-=dt*.1*fp;f.T=Math.max(0,f.T-dt*.7)}
  f.msg=bst?'Balık kaçmaya çalışıyor! Bırak!':f.T>.75?'Misina çok gergin, bırak!':f.hold?'Sar, sar!':'Basılı tut ve sar';
  if(B)B.textContent=f.hold?'Sarıyorsun…':'Basılı tut · sar';
  if(f.T>=1)return fishFail(f,'snap');if(f.P<=0)return fishFail(f,'away');if(f.P>=1)return fishCatch(f);
  const ti=$('#fgT'),pi=$('#fgP');if(ti){ti.style.width=Math.min(100,f.T*100)+'%';ti.style.background=f.T<.55?'#3ddc97':f.T<.8?'#ffc83d':'#ff5d4f'}if(pi)pi.style.width=Math.max(0,f.P*100)+'%'}
 const m=$('#fgMsg');if(m&&m.textContent!==f.msg)m.textContent=f.msg;drawFish2(f,t)}
function drawFish2(f,t){const cv=$('#fgC');if(!cv)return;const c=cv.getContext('2d'),W=cv.width,H=cv.height,el=(t-f.t0)/1000,sy=74;
 let g=c.createLinearGradient(0,0,0,sy);g.addColorStop(0,'#8fd3f4');g.addColorStop(1,'#d9f2fb');c.fillStyle=g;c.fillRect(0,0,W,sy);
 g=c.createLinearGradient(0,sy,0,H);g.addColorStop(0,'#1d86bd');g.addColorStop(1,'#062f4d');c.fillStyle=g;c.fillRect(0,sy,W,H-sy);
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x=120+i*140+Math.sin(el*.6+i)*20,lg=c.createLinearGradient(x,sy,x+60,H);lg.addColorStop(0,'rgba(170,230,255,.13)');lg.addColorStop(1,'rgba(170,230,255,0)');c.fillStyle=lg;c.beginPath();c.moveTo(x-14,sy);c.lineTo(x+24,sy);c.lineTo(x+110,H);c.lineTo(x+30,H);c.fill()}c.restore();
 c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.5;c.beginPath();for(let x=0;x<=W;x+=10){const y=sy+Math.sin(x*.03+el*2)*3;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
 // tekne kenarı ve olta
 c.fillStyle='#f4f6f7';c.beginPath();c.moveTo(0,sy-26);c.lineTo(70,sy-20);c.lineTo(56,sy+12);c.lineTo(0,sy+14);c.fill();c.fillStyle='#b5794a';c.fillRect(0,sy-30,74,6);
 const tipX=150,tipY=8+(f.stage==='reel'&&f.hold?Math.sin(el*40)*2+6:0);c.strokeStyle='#4e342e';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(40,sy-24);c.lineTo(tipX,tipY);c.stroke();c.lineCap='butt';
 if(f.stage==='ready'){c.fillStyle='rgba(255,255,255,.9)';c.font='800 26px Nunito,sans-serif';c.textAlign='center';c.fillText(REGN[f.rg]+' sularında balık var',W/2+40,H*.6);drawSchool(c,el,W,H,f);return}
 const cast=f.ct?Math.min(1,(t-f.ct)/450):1,bx=lerpN(tipX,W*.62,cast),byBase=sy+2;
 if(f.stage==='wait'||f.stage==='bite'){const dip=f.stage==='bite'?14+Math.sin((t-f.bt)/40)*4:Math.sin(el*3)*2,by=cast<1?lerpN(tipY,byBase,cast)-Math.sin(cast*Math.PI)*60:byBase+dip;
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(tipX,tipY);c.quadraticCurveTo((tipX+bx)/2,tipY+20,bx,by-8);c.stroke();
  if(f.stage==='bite'){for(let i=0;i<3;i++){const r=((t-f.bt)/6+i*22)%66;c.strokeStyle=`rgba(255,255,255,${.7*(1-r/66)})`;c.lineWidth=2;c.beginPath();c.ellipse(bx,byBase,r,r*.3,0,0,7);c.stroke()}}
  c.fillStyle='#ff5a4a';c.beginPath();c.arc(bx,by,8,Math.PI,0);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(bx,by,8,0,Math.PI);c.fill();c.fillStyle='#ff5a4a';c.fillRect(bx-1.5,by-18,3,10);
  drawSchool(c,el,W,H,f);if(f.stage==='bite'){c.fillStyle='#fff';c.font='900 54px "Baloo 2",Nunito,sans-serif';c.textAlign='center';c.fillText('VUR!',W/2,H*.58)}return}
 // çekme: balık derinden yukarı gelir
 const fy=lerpN(H-40,sy+50,Math.max(0,f.P)),wob=f.bst?Math.sin(el*30)*26:Math.sin(el*3)*14,fx=W*.55+Math.sin(el*1.6)*80+wob,ang=Math.atan2(sy-fy,tipX-fx);
 const rg=c.createRadialGradient(fx,fy,4,fx,fy,80);rg.addColorStop(0,'rgba(255,255,255,.35)');rg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=rg;c.beginPath();c.arc(fx,fy,90,0,7);c.fill();
 c.strokeStyle=f.T>.8?'#ff8a80':'rgba(255,255,255,.95)';c.lineWidth=f.T>.8?2.6:1.8;c.beginPath();c.moveTo(tipX,tipY);c.quadraticCurveTo(tipX+60,tipY+(1-f.T)*120,fx+20,fy-4);c.stroke();
 c.save();c.translate(fx,fy);c.rotate(Math.sin(el*8)*.15+(f.bst?Math.sin(el*30)*.3:0));const sz=[30,38,48,58][f.r];c.fillStyle='rgba(6,24,40,.7)';c.beginPath();c.ellipse(0,0,sz,sz*.38,0,0,7);c.fill();c.beginPath();c.moveTo(sz*.85,0);c.lineTo(sz*1.45,-sz*.4);c.lineTo(sz*1.45,sz*.4);c.closePath();c.fill();c.restore();
 if(f.bst){c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<8;i++){const a=i/8*7+el*5;c.beginPath();c.arc(fx+Math.cos(a)*(40+i*3),fy+Math.sin(a)*22,3,0,7);c.fill()}}}
function lerpN(a,b,t){return a+(b-a)*t}
function drawSchool(c,el,W,H,f){c.fillStyle='rgba(8,30,50,.35)';for(let i=0;i<6;i++){const x=((el*(18+i*5)+i*130)%(W+80))-40,y=H*.55+i*26+Math.sin(el+i)*8;c.beginPath();c.ellipse(x,y,14,5,0,0,7);c.fill();c.beginPath();c.moveTo(x-12,y);c.lineTo(x-20,y-5);c.lineTo(x-20,y+5);c.fill()}}
function fishFail(f,why,quiet){f.stage='done';cancelAnimationFrame(f.raf);if(FG===f)FG=null;const b=boatById(f.id);if(!b||!b.trip)return;const left=FTRY-(b.trip.ft||0);if(left<=0)b.trip.fish=1;mark();refreshSheet();if(why==='snap')fsnd('snap');buzz(120);if(quiet)return;
 const T={late:['Kaçırdın!','Şamandıra batınca hemen VUR’a basmalısın.'],snap:['Misina koptu!','Balık çırpınınca bırak, sakinleşince yeniden sar.'],away:['Balık kaçtı!','Uzun süre sarmayınca balık uzaklaştı.']}[why]||['Kaçtı!',''];
 modal(`<div style="text-align:center"><div style="font-size:46px" aria-hidden="true">${why==='snap'?'🪢':'💨'}</div><h2>${T[0]}</h2><p>${T[1]}</p><p class="muted">${left>0?`Bu seferde <b>${left}</b> hakkın daha var.`:'Bu seferdeki hakların bitti. Bir sonraki seferde yeniden dene.'}</p><div class="row end">${left>0?`<button class="btn alt" data-a="mclose">Sonra</button><button class="btn gold" data-a="fish" data-b="${b.id}">Tekrar dene</button>`:'<button class="btn" data-a="mclose">Tamam</button>'}</div></div>`)}
function fishCatch(f){f.stage='done';cancelAnimationFrame(f.raf);if(FG===f)FG=null;const b=boatById(f.id);if(!b||!b.trip){closeModal();return}b.trip.fish=1;const R=RAR[f.r];
 let pool=FISH.filter(x=>x.r===f.r&&(FREG[x.id]||'').includes(f.rg));if(!pool.length)pool=FISH.filter(x=>x.r===f.r);const sp=pool[Math.floor(Math.random()*pool.length)];
 S.fish=S.fish||{};const first=!S.fish[sp.id];S.fish[sp.id]=(S.fish[sp.id]||0)+1;{const fs=fstat();fs.total++;fs.r[f.r]++}task('fish');clubFishAdd();
 const kg=fkg(sp.id);S.frec=S.frec||{};const rec=!first&&kg>(S.frec[sp.id]||0);if(kg>(S.frec[sp.id]||0))S.frec[sp.id]=kg;bigFishAdd(sp.id,kg);
 let eff;if(f.r===3){b.trip.end=now();eff='Sefer anında bitti!'}else{b.trip.end=Math.max(now(),b.trip.end-R.min*60000);eff=b.trip.end<=now()?'Sefer bitti!':`Sefer ${R.min} dk kısaldı.`}
 syncSlot(b);mark();refreshSheet();hud();
 const got=FISH.filter(x=>S.fish[x.id]).length;let bonus='';if(got>=FISH.length&&!S.fishDone){S.fishDone=1;S.gems+=200;bonus=`<p class="okc"><b>Albümü tamamladın! +200 elmas</b></p>`;hud()}
 fsnd('win');buzz([30,40,60]);
 modal(`<div class="fcrev" style="text-align:center">${first?'<div class="fnew">YENİ TÜR!</div><br>':''}<div class="fishcard" id="fcCard" style="border-color:${R.c}">${fishSvg(sp,180)}</div><div><span class="rar" style="background:${R.c}">${R.n}</span></div><h2 style="margin:8px 0 2px">${esc(sp.name)}</h2><p style="margin:0"><b>${fmtKg(kg)}</b>${rec?' · <span class="okc">Yeni rekor!</span>':''} · ${REGN[f.rg]}</p><p class="muted">${first?'Albümüne eklendi':'Albümde '+S.fish[sp.id]+' tane'} · ${got}/${FISH.length}</p><p><b>${eff}</b></p>${bonus}<div class="row end"><button class="btn alt" data-a="album">Albüm</button><button class="btn" data-a="fdone" data-f="${first?sp.id:''}">Tamam</button></div></div>`)}
function flyFish(id){const card=$('#fcCard'),sp=FISH_BY[id];if(!card||!sp||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=card.getBoundingClientRect(),tg=$('#fishBtn:not([hidden])')||$('#menuBtn');if(!tg)return;const q=tg.getBoundingClientRect();
 const el=document.createElement('div');el.innerHTML=fishSvg(sp,120);el.style.cssText=`position:fixed;left:${r.left+r.width/2-60}px;top:${r.top+r.height/2-40}px;width:120px;z-index:100;pointer-events:none`;document.body.appendChild(el);
 const dx=q.left+q.width/2-(r.left+r.width/2),dy=q.top+q.height/2-(r.top+r.height/2);el.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-80}px) scale(.8)`,opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.2)`,opacity:.2}],{duration:750,easing:'ease-in'}).onfinish=()=>el.remove()}
function buyRod(){const r=S.rod||0;if(r>=ROD.length-1)return;const R=ROD[r+1];if(S.cash<R.p)return toast('Yeterli paran yok');S.cash-=R.p;S.rod=r+1;mark();hud();floatTxt('-'+money(R.p));toast(R.n+' alındı: misina daha geç kopar, daha hızlı sararsın');refreshSheet()}
function buyBait(k){const B=BAIT[k];if(!B)return;if(S.cash<B.p)return toast('Yeterli paran yok');S.cash-=B.p;S.bait=S.bait||{};S.bait[k]=(S.bait[k]||0)+B.pack;mark();hud();toast(`${B.pack} ${B.n} alındı`);refreshSheet()}
function fishGear(){const r=S.rod||0,R=ROD[r],N=ROD[r+1];S.bait=S.bait||{};
 let h=`<div class="card"><b>🎣 Ekipman</b><div class="list" style="margin-top:6px"><div class="li"><span class="t"><b>${R.n}</b><small>Misina dayanımı ×${String(R.tol).replace('.',',')} · sarma hızı ×${String(R.reel).replace('.',',')}</small></span>${N?`<button class="btn sm ${S.cash>=N.p?'gold':'alt'}" data-a="frod">${N.n} · ${money(N.p)}</button>`:'<span class="chip">En iyi olta</span>'}</div>`;
 for(const k in BAIT){const B=BAIT[k];h+=`<div class="li"><span class="t"><b>${B.n} <small class="muted">×${S.bait[k]||0}</small></b><small>${B.d}</small></span><button class="btn sm ${S.cash>=B.p?'gold':'alt'}" data-a="fbbuy" data-k="${k}">${B.pack} adet · ${money(B.p)}</button></div>`}
 return h+`</div><p class="muted" style="margin:6px 0 0">Yemi balık tutarken seçersin. Her atış bir yem harcar.</p></div>`}
function regionCard(){const got=k=>{const L=FISH.filter(x=>(FREG[x.id]||'').includes(k));return[L.filter(x=>S.fish[x.id]).length,L.length]};
 return`<div class="card"><b>🗺️ Bölgeler</b><p class="muted" style="margin:4px 0 8px">Her denizde farklı balıklar yaşar. Teknen hangi marinadan sefere çıkarsa o bölgenin balıkları tutulur. Albümü bitirmek için dört denize de git.</p><div class="rgrid">${Object.keys(REGN).map(k=>{const[a,n]=got(k);return`<div><b class="rg" style="background:${REGC[k]}">${k}</b> ${REGN[k]} <small class="muted">${a}/${n}</small></div>`}).join('')}</div></div>`}
/* kulüp: haftanın en büyük balığı */
function bigFishAdd(fid,kg){if(S&&S.club&&online()&&Net.db&&Net.db.rpc)Net.db.rpc('club_bigfish_add',{cl:S.club.code,fid,kg,nick:S.nick||'Kaptan'}).then(()=>{Net.bigT=0}).catch(()=>{})}
async function loadBig(force){if(!S||!S.club||!online()||!Net.db||!Net.db.rpc)return;if(!force&&Net.bigT&&now()-Net.bigT<45000)return;Net.bigT=now();try{const r=await Net.db.rpc('club_bigfish',{cl:S.club.code});if(r&&!r.err){Net.big=r;if(topSheet()==='board')refreshSheet()}}catch(e){}}
function bigFishHtml(){if(!Net.db||!Net.db.rpc||!S.club)return'';const c=Net.big;loadBig();if(!c)return'';const top=c.top||[],fn=id=>esc((FISH_BY[id]||{}).name||'Balık');
 let h=`<div class="card"><div class="row between"><b>🏆 Haftanın en büyük balığı</b><span class="muted">ödül 3 💎</span></div><p class="muted" style="margin:4px 0 6px">Kulüpte bu hafta tutulan en ağır balık kazanır. Pazartesi belli olur, kazanan ödülünü buradan alır.</p>`;
 h+=top.length?`<div class="list">${top.map((x,i)=>`<div class="li"><span class="t"><b>${i+1}. ${esc(x.nick||'Kaptan')}</b><small>${fn(x.fid)}</small></span><b>${fmtKg(x.kg)}</b></div>`).join('')}</div>`:'<p class="muted">Bu hafta henüz balık tutulmadı.</p>';
 if(c.last){const me=c.last.uid===Net.uid;h+=`<p class="muted" style="margin-top:8px">Geçen haftanın kazananı: <b>${esc(c.last.nick||'Kaptan')}</b> · ${fn(c.last.fid)} ${fmtKg(c.last.kg)}</p>${me&&!c.claimed?'<button class="btn gold wide" data-a="bigc">3 💎 ödülünü al</button>':''}`}
 return h+'</div>'}
async function claimBig(){if(!S.club||!online())return;try{const r=await Net.db.rpc('club_bigfish_claim',{cl:S.club.code});if(r==='ok'){S.gems+=3;mark();hud();floatTxt('+3 💎');toast('Haftanın en büyük balığı ödülü: 3 elmas')}else toast(r==='done'?'Bu ödülü zaten aldın':r==='notwin'?'Geçen haftanın kazananı sen değilsin':'Ödül alınamadı')}catch(e){toast('Ödül alınamadı, tekrar dene')}loadBig(true)}

const sFish=shKey(function(){S.fish=S.fish||{};const got=FISH.filter(x=>S.fish[x.id]).length;let h=`<div class="row between"><span class="muted">Toplanan</span><b>${got} / ${FISH.length}</b></div><div class="pg"><i style="width:${100*got/FISH.length}%"></i></div><p class="note">${S.fishDone?'Albümü tamamladın, 200 elmas ödülünü aldın.':'50 balığın hepsini topla, <b>200 elmas</b> kazan. Balıkları seferdeki teknelerle tutarsın.'}</p>`+regionCard()+fishGear();{const ex=fishExtras();h+=`<div class="card"><div class="row between"><span class="t"><b>🐟 Balıkçı</b><small>Fazla balıklarını satar. Albüm için her türden 1 tane saklanır. Sıradan ${money(FISH_PRICE[0])} · nadir ${money(FISH_PRICE[1])} · epik ${money(FISH_PRICE[2])} · efsanevi ${money(FISH_PRICE[3])}</small></span><button class="btn ${ex.n?'gold':'alt'} sm" data-a="fsell" ${ex.n?'':'disabled'}>${ex.n?`${ex.n} balık · ${money(ex.v)}`:'Fazla yok'}</button></div></div>`}
 for(let r=0;r<4;r++){const L=FISH.filter(x=>x.r===r),n=L.filter(x=>S.fish[x.id]).length;h+=`<h3 style="color:${RAR[r].c}">${RAR[r].n} <small>${n}/${L.length} · ${r===3?'seferi anında bitirir':'sefer '+RAR[r].min+' dk kısalır'}</small></h3><div class="fgrid">${L.map(x=>{const k=S.fish[x.id]||0;return k>1?`<button type="button" class="fcell sell" data-a="fsell" data-f="${x.id}" style="border-color:${RAR[r].c}" aria-label="${esc(x.name)}: ${k-1} fazlasını ${money((k-1)*FISH_PRICE[r])} karşılığında sat">${fishSvg(x,64)}<small>${esc(x.name)}</small><span class="rgs">${regChips(x.id)}</span>${S.frec&&S.frec[x.id]?`<span class="fkg">${fmtKg(S.frec[x.id])}</span>`:''}<i>×${k}</i><em>sat</em></button>`:`<div class="fcell${k?'':' no'}" style="border-color:${k?RAR[r].c:'transparent'}">${fishSvg(x,64,!k)}<small>${k?esc(x.name):'?'}</small><span class="rgs">${regChips(x.id)}</span>${k&&S.frec&&S.frec[x.id]?`<span class="fkg">${fmtKg(S.frec[x.id])}</span>`:''}</div>`}).join('')}</div>`}
 return{title:'Balık albümü',sub:`${got}/${FISH.length} balık · tamamlayana 200 elmas`,html:h}},'fish');

/* --- 7 günlük giriş serisi --- */
const STREAK=[{t:'30 dk kazanç',k:'cash',m:30,min:50000},{t:'5 elmas',k:'gem',n:5},{t:'1 saat kazanç',k:'cash',m:60,min:100000},{t:'10 elmas',k:'gem',n:10},{t:'2 saat kazanç',k:'cash',m:120,min:250000},{t:'15 elmas',k:'gem',n:15},{t:'30 elmas + 4 saat kazanç',k:'both',n:30,m:240,min:500000}];
const dayStr=(t)=>{const d=new Date(t||Date.now());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function perMinEarn(){let sum=0;const k=fastOn()?.35:speedOn()?SPEED_K:1;for(const b of S.boats){const L=tripsOf(b);if(!L||!L.length)continue;const tr=L.reduce((a,x)=>tripDur(b,x)>tripDur(b,a)?x:a,L[0]),d=tripDur(b,tr);if(d>0)sum+=tripPay(b,tr)/(d/60)*k}return Math.max(0,totalIpm(),sum)}
function streakNext(){S.streak=S.streak||{d:0,last:''};const today=dayStr(),yest=dayStr(Date.now()-864e5);if(S.streak.last===today)return 0;return S.streak.last===yest?(S.streak.d%7)+1:1}
function streakCash(w){return Math.max(w.min,Math.round(perMinEarn()*w.m/1000)*1000)}
function openStreak(){const nx=streakNext(),cur=nx||S.streak.d;const cards=STREAK.map((w,i)=>{const d=i+1,done=nx?d<nx:d<=cur,today=d===nx;return`<div class="skd${done?' done':''}${today?' today':''}"><small>${d}. gün</small><b>${w.k==='gem'?'💎':w.k==='both'?'🎁':'💰'}</b><span>${w.k==='cash'?money(streakCash(w)):w.k==='both'?w.n+' 💎 + '+money(streakCash(w)):w.n+' elmas'}</span>${done?'<i aria-label="alındı">✓</i>':''}</div>`}).join('');
 modal(`<h2>📅 Giriş serisi</h2><p class="muted">Her gün gir, ödüller büyüsün. Bir gün kaçırırsan seri 1. günden başlar.</p><div class="skgrid">${cards}</div>${nx?`<button class="btn gold wide" data-a="streakclaim" style="margin-top:12px">${nx}. gün ödülünü al</button>`:`<p class="okc" style="text-align:center"><b>Bugünün ödülünü aldın.</b> Yarın ${cur%7+1}. gün seni bekliyor.</p><button class="btn wide" data-a="mclose">Tamam</button>`}`)}
function claimStreak(){const nx=streakNext();if(!nx)return openStreak();const w=STREAK[nx-1];let msg='';if(w.k==='cash'){const m=streakCash(w);S.cash+=m;msg=money(m)}else if(w.k==='gem'){S.gems+=w.n;msg=w.n+' elmas'}else{const m=streakCash(w);S.cash+=m;S.gems+=w.n;msg=w.n+' elmas + '+money(m)}
 S.streak={d:nx,last:dayStr(),seen:dayStr()};if(nx===7)S.stk7=(S.stk7||0)+1;mark();hud();floatTxt('+'+msg);toast(`${nx}. gün ödülü: ${msg}`);openStreak()}
function streakCheck(){if(!S||S.tutG<99||SV&&SV.raf||!$('#modal').hidden||topSheet())return;S.streak=S.streak||{d:0,last:''};if(S.streak.seen===dayStr())return;if(!streakNext()){S.streak.seen=dayStr();return}S.streak.seen=dayStr();mark();openStreak()}

/* --- saatlik yelken yarışı: saat içinde istediğin zaman gir, en iyi süren sayılır --- */
const RACE={h:'',off:0,others:{},ch:null,sent:0,board:null,open:false,claimT:0};
const hourKey=t=>{const d=new Date(t);return d.getUTCFullYear()+String(d.getUTCMonth()+1).padStart(2,'0')+String(d.getUTCDate()).padStart(2,'0')+String(d.getUTCHours()).padStart(2,'0')};
const rNow=()=>Date.now()+RACE.off;
/* yarış 3 saatte bir: TR 00-03-06-09-12-15-18-21 (UTC'nin 3'ün katı saatleri) */const RACE_MS=3*36e5;function rWin(t){const hs=Math.floor(t/RACE_MS)*RACE_MS;return{h:hourKey(hs),hs,end:hs+RACE_MS}}
const curWin=rWin;
async function pollRace(){if(!raceOk())return;try{const r=await Net.db.rpc('race_current');if(r&&r.now)RACE.off=r.now-Date.now()}catch(e){}}
setInterval(()=>{if(!document.hidden&&Math.random()<.34)pollRace()},45000);
const raceOk=()=>!!(S&&S.tutG>=99&&online()&&Net.db&&Net.db.rpc&&Net.db.channel&&!(Net.cfg&&Net.cfg.race_off)&&window.SAIL);
function raceTick(){const bar=$('#raceBar');if(!bar)return;if(!raceOk()||SV&&SV.raf){bar.hidden=true;return}const t=rNow(),w=rWin(t);
 if(S.races&&Object.keys(S.races).some(h=>h!==w.h)&&t-RACE.claimT>60000){RACE.claimT=t;claimRaces()}
 if(RACE.h&&RACE.h!==w.h&&!(SV&&SV.raf))raceReset();
 const done=S.races&&S.races[w.h],into=(t-w.hs)/60000,left=Math.ceil((w.end-t)/60000);
 const show=!done&&(into<10||left<=10)||done&&left<=3;bar.hidden=!show;if(show)bar.innerHTML=done?`⛵ Son ${left} dk! <b>Rekorunu geliştir</b>`:`⛵ Yelken yarışı · <b>${left} dk</b> kaldı`}
function raceReset(){if(RACE.ch)try{Net.db.unchannel(RACE.ch)}catch(e){}if(SV&&SV.mode==='tt'&&!SV.raf)svClose(true);Object.assign(RACE,{h:'',others:{},ch:null,board:null})}
function raceSub(h){const ch=Net.db.channel('race-'+h);ch.on('broadcast',{event:'p'},({payload:x})=>{if(x&&x.u&&x.u!==Net.uid&&isFinite(+x.x)&&isFinite(+x.y)){const o=RACE.others[x.u]||{gx:+x.x,gy:+x.y,gh:+x.h||0};Object.assign(o,{n:cleanTxt(String(x.n||'Kaptan').slice(0,18)),x:clamp(+x.x,-2000,2000),y:clamp(+x.y,-2000,2000),h:+x.h||0,l:clamp(x.l|0,0,3),c:/^#[0-9a-f]{6}$/i.test(x.c||'')?x.c:'#ffffff',hl:clamp(+x.hl||0,-60,80),sh:clamp(+x.sh||0,0,1),t:Date.now()});RACE.others[x.u]=o}});ch.subscribe();RACE.ch=ch}
async function loadRaceBoard(){if(!raceOk()||!RACE.h)return;try{RACE.board=await Net.db.rpc('race_board',{hr:RACE.h});if(SV)SV.board=RACE.board;svPanel(true)}catch(e){}}
function openRace(){if(!raceOk())return toast('Yarış için çevrim içi olmalısın');pollRace();const w=rWin(rNow());
 if(RACE.h!==w.h){raceReset();RACE.h=w.h;try{raceSub(w.h)}catch(e){}}
 RACE.open=true;if(!SV||SV.mode!=='tt'||SV.h!==w.h)svOpen({mode:'tt',h:w.h,seed:w.h,title:'Yelken yarışı',prize:'Yarış bitince en hızlılar kazanır: 1. 25 💎 · 2. 15 💎 · 3. 10 💎 · bitiren 3 💎'});else svMount();loadRaceBoard()}
function raceSend(force){if(!RACE.ch||!SV||SV.mode!=='tt'||SV.phase!=='run')return;const t=Date.now();if(!force&&t-RACE.sent<300)return;RACE.sent=t;const b=SV.b;
 try{RACE.ch.send({type:'broadcast',event:'p',payload:{u:Net.uid,n:S.nick,x:Math.round(b.x*10)/10,y:Math.round(b.y*10)/10,h:Math.round(b.h*1000)/1000,l:b.leg,c:SV.col,hl:Math.round(b.heel),sh:Math.round(b.sheet*100)/100}})}catch(e){}}
function raceRender(){}

/* ---- yarış ekranı (saatlik ve bot testi ortak) ---- */
let SV=null;const SV_DUR=180;
const svHash=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};
function svStartPos(W,i){const slot=i!=null?(i-2.5)*24:0,side=slot<=0?1:-1;return{x:slot,y:38,h:SAIL.wrap(W.dir(0)-side*45*SAIL.D)}}
function svReset(){const W=SV.W,p=svStartPos(W,SV.mode==='bot'?3:null),b=SV.b;Object.assign(b,{x:p.x,y:p.y,h:p.h,v:2.5,heel:6,cap:0,leg:0,fin:0,finT:0,sheet:.06,rud:0});SV.trail=[];SV.adv={};SV.cam={x:b.x,y:b.y};SV.res=null;
 SV.bots.forEach((q,i)=>{const pp=svStartPos(W,i<3?i:i+1);Object.assign(q.b,{x:pp.x,y:pp.y,h:pp.h,v:2.5,leg:0,fin:0,finT:0,cap:0,sheet:.06});q.mem={ph:i*1.7}})}
function svOpen(o){if(SV)svClose(true);const C=SAIL.makeCourse(o.seed),W=SAIL.makeWind(o.seed),b=SAIL.makeBoat(0,38);
 const top=S.boats.slice().sort((a,c)=>c.len-a.len)[0];
 SV=Object.assign({C,W,b,t:0,trail:[],cam:{x:0,y:38},keys:{},raf:0,last:0,hud:0,flash:null,phase:'ready',start:0,cdEnd:0,adv:{},col:(top&&/^#[0-9a-f]{6}$/i.test(top.color)&&top.color.toLowerCase()!=='#ffffff')?top.color:'#ff5d4f',bots:[],res:null},o);
 if(o.mode==='bot'){const names=shuffle(rng(Date.now()),BOTN).slice(0,5),sk=[0,.3,.55,.8,.97];SV.bots=names.map((n,i)=>({n:n+' 🤖',b:SAIL.makeBoat(0,0),mem:{},sk:clamp(sk[i]+(Math.random()-.5)*.1,0,1),col:['#2f8fe0','#9b59b6','#16a085','#e67e22','#e84393'][i]}))}
 svReset();svMount();if(o.mode==='bot')svGo()}
function svMount(){let o=$('#raceOv');if(!o){o=document.createElement('div');o.id='raceOv';o.setAttribute('role','dialog');document.body.appendChild(o)}o.setAttribute('aria-label',SV.title);
 o.innerHTML=`<div class="rv-top"><b>⛵ ${esc(SV.title)}</b><span class="sv-clock" id="svClock"></span><button class="ib" data-a="raceclose" aria-label="Yarışı kapat">✕</button></div>
 <div class="sv-stage" id="svStage"><canvas id="svCv" aria-label="Yarış parkuru"></canvas><div class="sv-coach" id="svCoach" aria-live="polite"></div><div class="sv-cd" id="svCd" hidden></div><div class="sv-res" id="svRes" hidden></div></div>
 <div class="sv-inst"><div><small>Hız</small><b id="svSpd">0</b></div><div><small>Süre</small><b id="svTime">0:00</b></div><div><small>En iyin</small><b id="svBest">–</b></div></div>
 <div class="sv-ctl"><button class="sv-rud" id="svL" aria-label="Sola dümen">◀</button><div class="sv-mid">
  <div class="sv-tip" id="svTipBox"></div></div>
  <button class="sv-rud" id="svR" aria-label="Sağa dümen">▶</button></div><div class="rv-prize">${esc(SV.prize)}</div>`;
 
 for(const id of['svL','svR']){const el=$('#'+id),on=e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(x){}SV.keys[id]=1;el.classList.add('on')},off=()=>{SV.keys[id]=0;el.classList.remove('on')};el.addEventListener('pointerdown',on);el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off);el.addEventListener('lostpointercapture',off);el.addEventListener('contextmenu',e=>e.preventDefault())}
 if(!SV.kd){SV.kd=e=>{if(!SV)return;const k=e.key,down=e.type==='keydown';if(k==='ArrowLeft'||k==='a'||k==='A')SV.keys.kl=down?1:0;else if(k==='ArrowRight'||k==='d'||k==='D')SV.keys.kr=down?1:0;else if(down&&(k===' '||k==='Enter')&&(SV.phase==='ready'||SV.phase==='done')){svGo()}else return;e.preventDefault()};addEventListener('keydown',SV.kd);addEventListener('keyup',SV.kd)}
 SV.last=0;cancelAnimationFrame(SV.raf);SV.raf=requestAnimationFrame(svLoop);svTipBox();svPanel(true)}
function svClose(drop){if(!SV)return;cancelAnimationFrame(SV.raf);SV.raf=0;SV.keys={};const o=$('#raceOv');if(o)o.remove();if(drop||SV.mode==='bot'||SV.phase==='run'||SV.phase==='cd'){if(SV.phase==='run'||SV.phase==='cd'){SV.phase='ready';svReset()}if(drop||SV.mode==='bot'){if(SV.kd){removeEventListener('keydown',SV.kd);removeEventListener('keyup',SV.kd)}SV=null}}}
function svGo(kind){if(!SV)return;if(SV.mode==='tt'){const w=rWin(rNow());if(w.h!==SV.h){toast('Yeni yarış başladı, yarış yenilendi');svClose(true);openRace();return}}
 SV.practice=kind==='learn';SV.tut=SV.mode==='tt'&&(SV.practice||!S.raceTut);SV.gustSeen=0;svReset();SV.phase='cd';SV.cdEnd=Date.now()+(SV.tut?4500:3000);svTipBox();svPanel(true)}
function svTipBox(){const el=$('#svTipBox');if(!el||!SV)return;const tut=SV.phase==='ready'?(SV.mode==='tt'&&!S.raceTut):SV.tut;el.innerHTML=tut?'<b>Yeşil oku takip et</b><small>◀ ▶ basılı tut, tekne döner. Yelken kendiliğinden ayarlanır.</small>':'<b>🎯 Sarı halkaya git</b><small>◀ ▶ basılı tut, tekne döner. Şamandıraları sırayla dön.</small>'}
async function svBegin(){SV.phase='run';SV.start=Date.now();svFlash(SV.tut?'Başla! Yeşil oku takip et':'Başla! 1. şamandıraya git');
 if(SV.mode==='tt'&&!SV.practice){const h=SV.h;try{const r=await Net.db.rpc('race_start',{hr:h,nick:S.nick});if(!r||r.err){toast(r&&r.err==='closed'?'Bu yarış kapandı':'Yarış başlatılamadı');if(SV){SV.phase='ready';svReset();svPanel(true)}return}if(r.now)RACE.off=r.now-Date.now();S.races=S.races||{};S.races[h]=1;mark()}catch(e){toast('Bağlantı yok, yarış kaydedilemez');if(SV){SV.phase='ready';svReset();svPanel(true)}}}}
function svLoop(ts){if(!SV)return;SV.raf=requestAnimationFrame(svLoop);const dt=SV.last?Math.min(.05,(ts-SV.last)/1000):0;SV.last=ts;const b=SV.b;
 if(SV.phase==='cd'){const left=SV.cdEnd-Date.now(),cd=$('#svCd');if(cd){cd.hidden=false;cd.textContent=left>0?String(Math.ceil(left/1000)):'BAŞLA!'}if(left<=0)svBegin()}
 else{const cd=$('#svCd');if(cd&&!cd.hidden&&(SV.phase!=='run'||Date.now()-SV.start>700))cd.hidden=true}
 const run=SV.phase==='run',T=run||SV.phase==='done'&&SV.start?(Date.now()-SV.start)/1000:0;SV.t=run?T:(b.finT||0);
 b.rud=(SV.keys.svL||SV.keys.kl?-1:0)+(SV.keys.svR||SV.keys.kr?1:0);
 if(run&&dt>0){for(let i=0;i<2;i++){b.py=b.y;SAIL.step(b,SV.W,T,dt/2);const r=SAIL.advance(b,SV.C);if(r==='mark')svFlash(b.leg<SV.C.marks.length?`✅ ${b.leg}. şamandıra tamam! Sıradaki: ${b.leg+1}. şamandıra`:'✅ Son şamandıra tamam! Şimdi bitiş çizgisine');else if(r==='fin'){svFinish(T);break}}
  if(SV.phase==='run'&&T>SV_DUR){SV.phase='done';SV.res={dnf:1,practice:SV.practice};svFlash('Süre doldu');svPanel(true)}
}
 if(SV.bots.length&&SV.start&&dt>0&&(run||SV.phase==='done')){const TB=(Date.now()-SV.start)/1000;if(TB<=SV_DUR)for(const q of SV.bots){if(q.b.fin)continue;for(let i=0;i<2;i++){q.b.py=q.b.y;SAIL.autopilot(q.b,SV.W,SV.C,TB,q.sk,q.mem);SAIL.step(q.b,SV.W,TB,dt/2);if(SAIL.advance(q.b,SV.C)==='fin'){q.b.finT=TB;break}}}}
 if(run&&ts-(SV.tr||0)>120){SV.tr=ts;SV.trail.push({x:b.x,y:b.y});if(SV.trail.length>45)SV.trail.shift()}
 if(SV.mode==='tt')raceSend();
 svDraw();if(ts-SV.hud>110){SV.hud=ts;svHud()}}
function svFlash(t){if(SV)SV.flash={t,until:Date.now()+2800}}
async function svFinish(T){const b=SV.b;b.finT=T;SV.phase='done';SV.res={t:T,practice:SV.practice};svFlash('Bitirdin!');if(SV.tut&&!S.raceTut){S.raceTut=1;mark()}svPanel(true);
 if(SV.mode==='tt'&&!SV.practice){try{const r=await Net.db.rpc('race_finish',{hr:SV.h});if(!SV)return;if(r&&r.ms){S.rdone=(S.rdone||0)+1;mark();SV.res={t:r.ms/1000,best:r.best/1000,imp:r.improved,rank:r.rank,n:r.n};if(r.improved)rstatBest(r.best)}else SV.res={t:T,err:r&&r.err||'x'}}catch(e){if(SV)SV.res={t:T,err:'net'}}loadRaceBoard();svPanel(true)}
 else svPanel(true)}
function rstatBest(){}
const svTime=s=>{s=Math.max(0,s);const m=Math.floor(s/60),r=s-m*60;return m+':'+(r<10?'0':'')+r.toFixed(1).replace('.',',')};
function svBoardHtml(){const B=SV.board||RACE.board;if(!B)return'<p class="muted" style="color:#cfe3f5">Sıralama yükleniyor…</p>';const top=B.top||[];
 return`<h4>Bu saatin en hızlıları <small>${B.n||0} kaptan</small></h4>${top.length?top.map((x,i)=>`<div class="rv-res${x.me?' me':''}"><b>${i+1}.</b> ${esc(x.nick||'Kaptan')}${i<3?` <span class="chip">${[25,15,10][i]} 💎</span>`:''}<small>${svTime((x.ms||0)/1000)}</small></div>`).join(''):'<p class="muted" style="color:#cfe3f5">Henüz kimse bitirmedi. İlk sen ol!</p>'}${B.my&&!top.some(x=>x.me)?`<div class="rv-res me"><b>${B.myrank}.</b> Sen<small>${svTime(B.my/1000)}</small></div>`:''}`}
function svPanel(force){const box=$('#svRes');if(!box||!SV)return;const ph=SV.phase;svTipBox();if(ph==='cd'||ph==='run'){box.hidden=true;return}
 let h='';const left=Math.max(0,Math.ceil((rWin(rNow()).end-rNow())/60000));
 if(SV.mode==='bot'){const L=[{n:S.nick+' (sen)',ft:SV.b.finT,me:1},...SV.bots.map(q=>({n:q.n,ft:q.b.finT}))].sort((a,c)=>(a.ft||1e9)-(c.ft||1e9));
  h=`<h3>🏁 Test yarışı</h3>${L.map((x,i)=>`<div class="rv-res${x.me?' me':''}"><b>${x.ft?i+1+'.':'—'}</b> ${esc(x.n)}<small>${x.ft?svTime(x.ft):'bitiremedi'}</small></div>`).join('')}<button class="btn gold wide" data-a="svgo" style="margin-top:10px">Tekrar dene</button>`}
 else if(ph==='ready'){h=`<h3>⛵ Yelken yarışı</h3><p class="muted" style="margin:-4px 0 8px;font-size:13px">Yarış 3 saatte bir yenilenir: 00 · 03 · 06 · 09 · 12 · 15 · 18 · 21</p>`+(S.raceTut?`<div class="row2" style="margin-bottom:4px"><button class="btn gold big" data-a="svgo">▶ Başlat</button><button class="btn alt big" data-a="svlearn" style="font-size:15px;padding-left:6px;padding-right:6px;white-space:nowrap">❓ Nasıl yarışılır?</button></div>`:`<button class="btn gold wide big" data-a="svgo">▶ Başlat</button>`)+`${svBoardHtml()}`}
 else if(SV.res&&SV.res.practice){const r=SV.res;h=`<h3>${r.dnf?'⏱ Süre doldu':'🎓 Antrenman bitti!'}</h3>`+(r.dnf?'':`<div class="sv-big">${svTime(r.t||0)}</div>`)+`<p class="sv-lead">Antrenman süresi sıralamaya sayılmaz. Hazırsan gerçek yarışa başla!</p><div class="row2" style="margin-top:6px"><button class="btn gold" data-a="svgo">▶ Gerçek yarış</button><button class="btn alt" data-a="svlearn">↻ Tekrar antrenman</button></div>${svBoardHtml()}`}
 else{const r=SV.res||{};h=`<h3>${r.dnf?'⏱ Süre doldu':'🏁 Bitirdin!'}</h3>`+(r.dnf?'<p class="sv-lead">Parkuru 3 dakikada bitiremedin. Sarı halkalı şamandıraları sırayla dön, tekrar dene!</p>':`<div class="sv-big">${svTime(r.t||0)}</div>`+(r.err?`<p class="sv-lead">${r.err==='fast'?'Süre geçersiz sayıldı.':'Süre kaydedilemedi, bağlantını kontrol et.'}</p>`:r.best?`<p class="sv-lead">${r.imp?'🎉 <b>Yeni rekorun!</b> ':'En iyin: <b>'+svTime(r.best)+'</b> · '}Şu an <b>${r.rank}.</b> sıradasın (${r.n} kaptan).${r.rank<=3?' Saat sonuna kadar yerini koru!':''}</p>`:''))+
  `<div class="row2" style="margin-top:6px"><button class="btn gold" data-a="svgo">↻ Tekrar dene</button><button class="btn alt" data-a="raceclose">Kapat</button></div>${svBoardHtml()}`}
 if(force||box.dataset.h!==h){box.innerHTML=h;box.dataset.h=h}box.hidden=false}
function svHud(){const b=SV.b,T=SV.t;const kn=b.v/(SAIL.SPEED*.5144);$('#svSpd').textContent=(SV.phase==='run'?kn:0).toFixed(1).replace('.',',')+' kn';
 $('#svTime').textContent=SV.phase==='run'?svTime(T):SV.phase==='done'&&b.finT?svTime(b.finT):'0:00';
 const B=SV.board||RACE.board;$('#svBest').textContent=SV.mode==='bot'?'—':B&&B.my?svTime(B.my/1000):'–';
 const ck=$('#svClock');if(ck)ck.textContent=SV.mode==='tt'?Math.max(0,Math.ceil((rWin(rNow()).end-rNow())/60000))+' dk kaldı':'';
 
 let tip='';if(SV.phase==='cd'&&SV.tut)tip='👋 İlk yarışın! ◀ ▶ tuşlarını basılı tutarak tekneyi döndürürsün. Yeşil ok gideceğin yolu gösterecek.';
 else if(SV.phase==='run'){const tg=SAIL.target(b,SV.C),dist=Math.round(Math.hypot(tg.x-b.x,tg.y-b.y)),ad=SAIL.advise(b,SV.W,SV.C,T,SV.adv),err=SAIL.wrap(ad.want-b.h)/SAIL.D;SV.want=SV.tut?ad.want:null;const last=b.leg>=SV.C.marks.length;
  if(b.gust>1.5&&!SV.gustSeen){SV.gustSeen=1;if(SV.tut)svFlash('💨 Koyu alan = sert rüzgâr. İçinden geçince hızlanırsın!')}
  if(SV.flash&&Date.now()<SV.flash.until)tip=SV.flash.t;
  else if(b.inIrons)tip='Rüzgâra tam karşı gidemezsin! Biraz '+(err>0?'▶ sağa':'◀ sola')+' dön';
  else if(SV.tut&&Math.abs(err)>25)tip=(err>0?'▶ Sağa':'◀ Sola')+' dön: yeşil oka doğru';
  else if(SV.tut&&T<9&&b.leg===0)tip='Harika! Yeşil ok seni sarı halkalı şamandıraya götürür';
  else if(b.gust>1.5)tip='💨 Sert rüzgâr, hızlanıyorsun!';
  else tip=last?`🏁 Bitiş çizgisinden geç · ${dist} m`:`🎯 ${tg.name} · ${dist} m`}
 else SV.want=null;
 const co=$('#svCoach');if(co&&co.textContent!==tip)co.textContent=tip;svPanel(false)}
/* çizim */
function svDraw(){const cv=$('#svCv');if(!cv)return;const r=cv.getBoundingClientRect();if(!r.width)return;const dpr=Math.min(2,devicePixelRatio||1),cw=Math.round(r.width*dpr),chh=Math.round(r.height*dpr);if(cv.width!==cw||cv.height!==chh){cv.width=cw;cv.height=chh}
 const c=cv.getContext('2d'),Wd=r.width,Hd=r.height,b=SV.b,T=SV.t,W=SV.W,C=SV.C,D=SAIL.D,wd=W.dir(T);c.setTransform(dpr,0,0,dpr,0,0);
 const k=clamp(Wd/200,1.5,2.8),cam=SV.cam,lx=b.x+Math.sin(b.h)*b.v*2.2,ly=b.y-Math.cos(b.h)*b.v*2.2;cam.x+=(lx-cam.x)*.08;cam.y+=(ly-cam.y)*.08;
 const X=x=>Wd/2+(x-cam.x)*k,Y=y=>Hd*.56+(y-cam.y)*k;
 const g0=c.createLinearGradient(0,0,0,Hd);g0.addColorStop(0,'#1d75ad');g0.addColorStop(1,'#13557f');c.fillStyle=g0;c.fillRect(0,0,Wd,Hd);
 /* ani rüzgâr alanları */
 for(const g of W.gusts){const q=W.gustPos(g,T),sx=X(q.x),sy=Y(q.y),rr=g.r*k;if(sx<-rr||sx>Wd+rr||sy<-rr||sy>Hd+rr)continue;const gr=c.createRadialGradient(sx,sy,0,sx,sy,rr);gr.addColorStop(0,'rgba(4,26,64,.38)');gr.addColorStop(1,'rgba(4,26,64,0)');c.fillStyle=gr;c.beginPath();c.arc(sx,sy,rr,0,7);c.fill()}
 /* rüzgâr çizgileri */
 const dx=-Math.sin(wd),dy=Math.cos(wd),dr=T*9;c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=1.2;c.beginPath();
 for(let i=0;i<70;i++){const sx0=((i*97.13)%1)*360,sy0=((i*57.71+.37)%1)*360;let wx=sx0+dx*dr-cam.x,wy=sy0+dy*dr-cam.y;wx=((wx%360)+360)%360-180;wy=((wy%360)+360)%360-180;const px=Wd/2+wx*k,py=Hd*.56+wy*k;if(px<-20||px>Wd+20||py<-20||py>Hd+20)continue;c.moveTo(px,py);c.lineTo(px+dx*14,py+dy*14)}c.stroke();
 /* başlangıç / bitiş çizgisi */
 const f=C.finish;c.setLineDash([7,6]);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;c.beginPath();c.moveTo(X(f.x1),Y(f.y));c.lineTo(X(f.x2),Y(f.y));c.stroke();c.setLineDash([]);
 for(const fx of[f.x1,f.x2]){c.fillStyle='#fff';c.beginPath();c.arc(X(fx),Y(f.y),5,0,7);c.fill();c.fillStyle=b.leg>=C.marks.length?'#3ddc97':'#ffd166';c.beginPath();c.moveTo(X(fx),Y(f.y)-4);c.lineTo(X(fx),Y(f.y)-22);c.lineTo(X(fx)+13,Y(f.y)-17);c.lineTo(X(fx),Y(f.y)-12);c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(X(fx),Y(f.y));c.lineTo(X(fx),Y(f.y)-22);c.stroke()}
 c.font="800 11px Nunito,sans-serif";c.textAlign='center';c.fillStyle='rgba(255,255,255,.9)';c.fillText(b.leg>=C.marks.length?'BİTİŞ':'BAŞLANGIÇ',X(0),Y(f.y)+16);
 /* parkur rotası */
 {c.setLineDash([2,9]);c.strokeStyle='rgba(255,255,255,.32)';c.lineWidth=2;c.beginPath();c.moveTo(X(0),Y(f.y));for(const m of C.marks)c.lineTo(X(m.x),Y(m.y));c.lineTo(X(0),Y(f.y));c.stroke();c.setLineDash([])}
 /* şamandıralar */
 C.marks.forEach((m,i)=>{const sx=X(m.x),sy=Y(m.y),nx=i===b.leg;if(nx){c.setLineDash([5,5]);c.strokeStyle=`rgba(255,209,102,${.55+.35*Math.sin(performance.now()/260)})`;c.lineWidth=2;c.beginPath();c.arc(sx,sy,C.R*k,0,7);c.stroke();c.setLineDash([])}
  c.fillStyle=i<b.leg?'#9aa7b0':'#ff8a1f';c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(sx,sy,8,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.font="900 10px Nunito,sans-serif";c.fillText(String(i+1),sx,sy+3.5)});
 /* rüzgâra kapalı bölge */
 const rel=Math.abs(SAIL.wrap(wd-b.h))/D;if(rel<75&&!b.cap){const a0=wd-34*D-Math.PI/2,a1=wd+34*D-Math.PI/2;c.fillStyle=rel<34?'rgba(255,90,90,.28)':'rgba(255,90,90,.13)';c.beginPath();c.moveTo(X(b.x),Y(b.y));c.arc(X(b.x),Y(b.y),78,a0,a1);c.closePath();c.fill()}
 /* iz */
 c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();SV.trail.forEach((p,i)=>{i?c.lineTo(X(p.x),Y(p.y)):c.moveTo(X(p.x),Y(p.y))});c.lineTo(X(b.x),Y(b.y));c.stroke();
 /* rakipler */
 const ghosts=SV.mode==='tt'?Object.values(RACE.others).filter(x=>Date.now()-x.t<4000):SV.bots.filter(q=>!q.b.fin).map(q=>({n:q.n,gx:q.b.x,gy:q.b.y,gh:q.b.h,x:q.b.x,y:q.b.y,h:q.b.h,c:q.col,hl:q.b.heel,sh:q.b.sheet,twa:q.b.twa,cap:q.b.cap,bot:1}));
 for(const o of ghosts){if(!o.bot){o.gx+=(o.x-o.gx)*.15;o.gy+=(o.y-o.gy)*.15;o.gh+=SAIL.wrap(o.h-o.gh)*.2}const tw=SAIL.wrap(W.dir(T)-o.gh);svBoat(c,X(o.gx),Y(o.gy),o.gh,o.hl||0,SAIL.boomOf(o.sh||.2),tw>=0?1:-1,1,0,o.c,.62,o.n,0,o.cap)}
 const ws=b.twa>=0?1:-1;if(SV.want!=null&&!b.fin){const ax=Math.sin(SV.want),ay=-Math.cos(SV.want),x0=X(b.x),y0=Y(b.y),L2=86;c.strokeStyle='rgba(61,220,151,.95)';c.lineWidth=3;c.setLineDash([8,6]);c.beginPath();c.moveTo(x0+ax*18,y0+ay*18);c.lineTo(x0+ax*L2,y0+ay*L2);c.stroke();c.setLineDash([]);c.fillStyle='#3ddc97';c.beginPath();c.moveTo(x0+ax*(L2+12),y0+ay*(L2+12));c.lineTo(x0+ax*L2-ay*8,y0+ay*L2+ax*8);c.lineTo(x0+ax*L2+ay*8,y0+ay*L2-ax*8);c.fill()}
 svBoat(c,X(b.x),Y(b.y),b.h,b.heel,SAIL.boomOf(b.sheet),ws,b.eff,b.trimD,SV.col,1,'',b.w,b.cap);
 /* ekran dışındaki hedef için ok */
 const tg=SAIL.target(b,C),tx=X(tg.x),ty=Y(tg.y);if(tx<18||tx>Wd-18||ty<18||ty>Hd-18){const ang=Math.atan2(ty-Hd/2,tx-Wd/2),ex=clamp(Wd/2+Math.cos(ang)*Wd,26,Wd-26),ey=clamp(Hd/2+Math.sin(ang)*Hd,26,Hd-26);c.save();c.translate(ex,ey);c.rotate(ang);c.fillStyle='#ffd166';c.beginPath();c.moveTo(12,0);c.lineTo(-8,-9);c.lineTo(-8,9);c.fill();c.restore();c.fillStyle='#fff';c.font="800 11px Nunito,sans-serif";c.fillText(Math.round(Math.hypot(tg.x-b.x,tg.y-b.y))+' m',ex-Math.cos(ang)*22,ey-Math.sin(ang)*22+4)}
 /* rüzgâr göstergesi */
 const w=W.at(b.x,b.y,T),cx0=Wd-38,cy0=40;c.fillStyle='rgba(3,30,55,.55)';c.beginPath();c.arc(cx0,cy0,28,0,7);c.fill();c.save();c.translate(cx0,cy0);c.rotate(wd+Math.PI);c.fillStyle='#fff';c.beginPath();c.moveTo(0,-20);c.lineTo(8,-4);c.lineTo(2.5,-4);c.lineTo(2.5,18);c.lineTo(-2.5,18);c.lineTo(-2.5,-4);c.lineTo(-8,-4);c.fill();c.restore();
 c.fillStyle=w.g>1.5?'#ffd166':'#fff';c.font="900 12px Nunito,sans-serif";c.fillText(Math.round(w.s)+' kn'+(w.g>1.5?' 💨':''),cx0,cy0+44);c.font="700 9px Nunito,sans-serif";c.fillStyle='rgba(255,255,255,.8)';c.fillText('RÜZGÂR',cx0,cy0+56);
 /* küçük harita */
 const mx=8,my=8,mw=84,mh=64,bx0=-240,bx1=240,by0=-260,by1=70,MX=x=>mx+(x-bx0)/(bx1-bx0)*mw,MY=y=>my+(y-by0)/(by1-by0)*mh;c.fillStyle='rgba(3,30,55,.55)';c.fillRect(mx,my,mw,mh);
 c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1;c.beginPath();c.moveTo(MX(f.x1),MY(f.y));c.lineTo(MX(f.x2),MY(f.y));c.stroke();C.marks.forEach((m,i)=>{c.fillStyle=i===b.leg?'#ffd166':'#ff8a1f';c.beginPath();c.arc(MX(m.x),MY(m.y),2.6,0,7);c.fill()});
 for(const o of ghosts){c.fillStyle='rgba(255,255,255,.65)';c.fillRect(MX(o.gx)-1.5,MY(o.gy)-1.5,3,3)}c.fillStyle='#ff5d4f';c.beginPath();c.arc(MX(clamp(b.x,bx0,bx1)),MY(clamp(b.y,by0,by1)),3,0,7);c.fill()}
function svBoat(c,x,y,h,heel,boom,ws,eff,trimD,col,alpha,name,cw,cap){const D=SAIL.D,L=30,Bm=11*Math.max(.55,Math.cos(Math.min(80,Math.abs(heel))*D));c.save();c.globalAlpha=alpha;c.translate(x,y);
 if(name){c.font="800 10px Nunito,sans-serif";c.textAlign='center';c.fillStyle='#fff';c.fillText(name,0,-24)}
 c.rotate(h);c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(2,3,Bm/2+1,L/2,0,0,7);c.fill();
 c.beginPath();c.moveTo(0,-L/2);c.quadraticCurveTo(Bm/2,-L*.18,Bm/2,L*.12);c.lineTo(Bm*.38,L/2);c.lineTo(-Bm*.38,L/2);c.lineTo(-Bm/2,L*.12);c.quadraticCurveTo(-Bm/2,-L*.18,0,-L/2);c.closePath();c.fillStyle=cap?'#8a99a6':'#fff';c.fill();c.lineWidth=2;c.strokeStyle=col;c.stroke();
 if(heel>4){c.fillStyle='rgba(0,40,70,.22)';c.fillRect(ws>0?-Bm/2:Bm/2-3,-L*.1,3,L*.55)}
 if(!cap){const cx=clamp(cw||0,-1,1)*Bm*.42;c.fillStyle='#ffd166';c.beginPath();c.arc(cx,L*.2,3.3,0,7);c.fill();c.strokeStyle='#5a3d00';c.lineWidth=1;c.stroke()}
 const mxx=0,myy=-L*.14,br=boom*D,Ls=L*.62,ex=mxx-ws*Math.sin(br)*Ls,ey=myy+Math.cos(br)*Ls;
 if(!cap){const ux=(ex-mxx)/Ls,uy=(ey-myy)/Ls;let nx=-uy,ny=ux;if(nx*-ws<0){nx=-nx;ny=-ny}const luff=trimD>9?Math.sin(performance.now()/45)*4:0,bel=3+5*clamp(eff,0,1)+luff,cpx=(mxx+ex)/2+nx*bel,cpy=(myy+ey)/2+ny*bel;
  c.fillStyle='rgba(255,255,255,.93)';c.strokeStyle='rgba(20,40,60,.55)';c.lineWidth=1;c.beginPath();c.moveTo(mxx,myy);c.quadraticCurveTo(cpx,cpy,ex,ey);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#3b2a1a';c.lineWidth=2;c.beginPath();c.moveTo(mxx,myy);c.lineTo(ex,ey);c.stroke()}
 c.fillStyle='#3b2a1a';c.beginPath();c.arc(mxx,myy,2.2,0,7);c.fill();
 if(cap){c.rotate(-h);c.font="900 16px Nunito,sans-serif";c.fillStyle='#ffd166';c.textAlign='center';c.fillText('!',0,5)}
 c.restore()}

function bestTripPay(){let m=0;for(const b of S.boats)for(const tr of tripsOf(b))m=Math.max(m,tripPay(b,tr));return m}
async function claimRaces(){if(!raceOk()||!S.races)return;const t=rNow();for(const h of Object.keys(S.races)){const hs=h[0]==='c'?+h.slice(1):Date.UTC(+h.slice(0,4),+h.slice(4,6)-1,+h.slice(6,8),+h.slice(8,10));if(t<hs+(h[0]==='c'?182000:RACE_MS+305000))continue;
  try{const r=await Net.db.rpc('race_claim',{hr:h});delete S.races[h];mark();if(!r||r.err)continue;
   let g=0,f=0,msg;if(r.fin){rstat().fin++;if(r.rank===1&&r.n>=2)rstat().win++}if(!r.fin){msg='Geçen yarışı bitiremedin. Sıradaki yarışta yine dene!';}else if(r.n<2){g=3;f=.2;msg='Rakip çıkmadı ama yarışı bitirdin.'}else{const k=r.rank;g=k===1?25:k===2?15:k===3?10:3;f=k===1?1:k===2?.6:k===3?.4:.2;msg=`Geçen yelken yarışında ${k}. oldun! (${r.n} kaptan)`}
   const cash=Math.round(bestTripPay()*f/1000)*1000;S.gems+=g;S.cash+=cash;mark();hud();if(g||cash)floatTxt('+'+g+' 💎');toast(`🏁 ${msg}${g?` · ${g} elmas`:''}${cash?' + '+money(cash):''}`)}catch(e){}}}
setInterval(()=>{try{raceTick()}catch(e){}},1000);
setInterval(()=>{try{if(S&&!document.hidden){streakCheck()}}catch(e){}},20000);

/* ================= BAŞARIMLAR, BALIKÇI, KULÜP SANDIĞI ================= */
const FISH_PRICE=[1500,8000,50000,250000];
function fstat(){S.fstat=S.fstat||{total:0,r:[0,0,0,0],sold:0};if(!Array.isArray(S.fstat.r))S.fstat.r=[0,0,0,0];return S.fstat}
function rstat(){S.rstat=S.rstat||{fin:0,win:0};return S.rstat}
function fishExtras(){S.fish=S.fish||{};let n=0,v=0;for(const f of FISH){const k=S.fish[f.id]||0;if(k>1){n+=k-1;v+=(k-1)*FISH_PRICE[f.r]}}return{n,v}}
function sellFish(id){S.fish=S.fish||{};const ids=id?[id]:FISH.map(f=>f.id);let n=0,v=0;for(const i of ids){const f=FISH_BY[i],k=S.fish[i]||0;if(!f||k<2)continue;n+=k-1;v+=(k-1)*FISH_PRICE[f.r];S.fish[i]=1}
 if(!n)return toast('Satılacak fazla balık yok. Albüm için her türden 1 tane saklanır.');S.cash+=v;S.stats.earned+=v;fstat().sold+=n;mark();hud();floatTxt('+'+money(v));toast(`Balıkçıya ${n} balık sattın · ${money(v)}`);refreshSheet()}
/* tema: açık / koyu / telefona göre */
function themeGet(){try{return localStorage.getItem('yacht.theme')||'auto'}catch(e){return'auto'}}
function themeApply(){const t=themeGet(),dk=t==='dark'||t==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',dk);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dk?'#0e1b23':'#073b4c'}
function themeSet(v){try{localStorage.setItem('yacht.theme',v)}catch(e){}themeApply();refreshSheet();toast(v==='dark'?'🌙 Koyu tema açıldı':v==='auto'?'📱 Tema telefonuna göre ayarlanacak':'☀️ Açık tema açıldı')}
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(themeGet()==='auto')themeApply()})}catch(e){}
/* ---- Sıradaki hedef: öğreticiden sonra oyuncuyu adım adım ilerleten görev zinciri ---- */
const GOALS=[
 {t:'3 sefer yap',d:'Teknelerim › teknen › Sefer. Kısa seferler hızlı para getirir.',c:()=>S.stats.trips,n:3,g:1,go:'boats'},
 {t:'Av ekipmanını 2. seviyeye çıkar',d:'Teknene dokun, Genel sekmesinde Av ekipmanı. Her seviye sefer kazancını %8 artırır.',c:()=>Math.max(0,...S.boats.map(b=>(b.up&&b.up.gear)||0)),n:2,g:1,go:'boat0'},
 {t:'İlk balığını tut',d:'Teknen seferdeyken haritanın sol altındaki 🎣 olta tuşuna bas.',c:()=>fstat().total,n:1,g:2,go:'fish'},
 {t:'İkinci tekneni al',d:'Tersane › Hazır yatlar. Her tekne sen yokken de kazanır.',c:()=>S.boats.length,n:2,g:3,go:'yard'},
 {t:'Bir teknene personel al',d:'Teknene dokun › Personel. Personel geliri ve ünü artırır.',c:()=>S.boats.reduce((a,b)=>a+(b.staff||[]).length,0),n:1,g:1,go:'boat0'},
 {t:'Servetini ₺5 Mn yap',d:'Seferlere devam et, kazancını teknelerine yatır.',c:()=>wealth(),n:5e6,g:2,go:'boats'},
 {t:'Bir arkadaş ekle',d:'Menü › Arkadaş ekle. Kodunu arkadaşına gönder, onun kodunu yaz.',c:()=>(S.fr||[]).length,n:1,g:3,go:'frcode'},
 {t:'Yelken yarışını bitir',d:'Yarış açıkken istediğin zaman gir. Yeşil oku takip et, en hızlılar elmas kazanır.',c:()=>S.rdone||0,n:1,g:2,go:'race'},
 {t:'Albüme 10 balık türü ekle',d:'Farklı bölgelerde balık tut. Her bölgenin kendi balıkları var.',c:()=>Object.keys(S.fish||{}).length,n:10,g:2,go:'album'},
 {t:'Bir kulübe katıl ya da kur',d:'Sosyal › Kulüp. Kulüpte sohbet, haftalık sandık ve en büyük balık yarışı var.',c:()=>S.club?1:0,n:1,g:2,go:'club'},
 {t:'Servetini ₺25 Mn yap',d:'Daha büyük ve kârlı tekneler al. Büyük tekneler lüks marinalarda daha çok kazanır.',c:()=>wealth(),n:2.5e7,g:3,go:'yard'},
 {t:'Lüks marinaya tekne bağla',d:'Haritada mor (lüks) ya da kırmızı (ultra lüks) marinalarda yer kirala. Gelir çarpanı çok daha yüksek.',c:()=>S.boats.some(b=>b.loc&&MARINA[b.loc.mid]&&MARINA[b.loc.mid].tier>=4)?1:0,n:1,g:3,go:'map'},
 {t:'Tersanede kendi yatını üret',d:'Tersane › Tasarla. Boyunu, rengini ve aktivitelerini sen seç.',c:()=>S.built||0,n:1,g:3,go:'design'},
 {t:'Bir tesisten hisse al',d:'Marinaya gir, bir dükkâna ya da restorana dokun. Hisseler her dakika temettü öder.',c:()=>Object.values(S.shares||{}).reduce((a,n)=>a+(+n||0),0),n:1,g:2,go:'map'},
 {t:'Servetini ₺100 Mn yap',d:'Filonu büyüt, aktiviteler ekle, ününü artır.',c:()=>wealth(),n:1e8,g:3,go:'yard'},
 {t:'Süper yat sahibi ol',d:'Tersane › Tasarla › Süper yat. Denizlerin en büyüğü!',c:()=>S.boats.some(b=>b.kind==='superyat')?1:0,n:1,g:5,go:'design'},
 {t:'Servetini ₺1 Mr yap',d:'Milyarderler kulübüne hoş geldin.',c:()=>wealth(),n:1e9,g:5,go:'boats'}];
const goalCur=()=>S&&S.tutG>=99?GOALS[S.goal||0]:null;
const goalVal=g=>{try{return Math.max(0,+g.c()||0)}catch(e){return 0}};
const goalDone=g=>!!g&&goalVal(g)>=g.n;
const goalCash=()=>Math.round(Math.max(10000,Math.min(5e8,totalIpm()*15))/1000)*1000;
const fmtN=(v,n)=>n>=1e6?money(Math.min(v,n))+' / '+money(n):Math.min(Math.floor(v),n)+'/'+n;
function goalTick(){const el=$('#goalBtn');if(!el)return;const g=goalCur();if(!g||SV&&SV.raf||V.mode==='marina'||!$('#pickBar').hidden||!$('#results').hidden){el.hidden=true;return}const dn=goalDone(g),h=dn?`🎁 <b>Hedef tamam!</b> Ödülü al`:`🎯 <span>${esc(g.t)}</span><small>${fmtN(goalVal(g),g.n)}</small>`;
 if(el.dataset.h!==h){el.innerHTML=h;el.dataset.h=h}el.classList.toggle('done',dn);el.hidden=false}
function goalOpen(){const g=goalCur();if(!g)return;const v=goalVal(g),dn=v>=g.n,i=(S.goal||0)+1,pc=Math.round(Math.min(1,v/g.n)*100);
 modal(`<h2>${dn?'🎁 Hedef tamamlandı!':'🎯 Sıradaki hedef'}</h2><p class="muted">Hedef ${i} / ${GOALS.length}</p><div class="card"><b style="font-size:18px">${esc(g.t)}</b><p class="muted" style="margin:6px 0 10px">${esc(g.d)}</p><i class="gbar"><em style="width:${pc}%"></em></i><small class="muted">${fmtN(v,g.n)}</small></div>
 <p>Ödül: <b>+${g.g} 💎</b> · <b>+${money(goalCash())}</b></p><div class="row2">${dn?`<button class="btn gold" data-a="goalclaim">Ödülü al</button>`:`<button class="btn" data-a="goalgo">Hadi yapalım</button>`}<button class="btn alt" data-a="mclose">Kapat</button></div>`)}
function goalClaim(){const g=goalCur();if(!goalDone(g))return;const cash=goalCash();S.gems+=g.g;S.cash+=cash;S.stats.earned+=cash;S.goal=(S.goal||0)+1;mark();hud();closeModal();floatTxt('+'+g.g+' 💎');toast(`🎯 Hedef tamam! +${g.g} elmas · +${money(cash)}`);goalTick();
 const nx=goalCur();if(nx)setTimeout(()=>{if($('#modal').hidden&&!topSheet())goalOpen()},900);else setTimeout(()=>modal('<h2>🏆 Tüm hedefler tamam!</h2><p>Gerçek bir deniz imparatorusun kaptan. Yelken yarışlarında ve sıralamada zirveyi koru!</p><button class="btn wide" data-a="mclose">Harika</button>'),900)}
function goalGo(){const g=goalCur();closeModal();if(!g)return;const tab=t=>{const b=document.querySelector('#tabs [data-t='+t+']');if(b)b.click()};
 switch(g.go){case'boats':tab('boats');break;case'boat0':if(S.boats[0])openBoat(S.boats[0].id,'genel');break;case'fish':if(fishBoats().length)$('#fishBtn').click();else{tab('boats');toast('Önce bir balıkçı tekneni sefere gönder')}break;
  case'yard':YT='pazar';tab('yard');break;case'design':tab('yard');setTimeout(()=>{YT='tasarla';refreshSheet()},60);break;case'frcode':frCodeModal();break;case'race':openRace();break;case'album':openSheet(sFish,[]);break;
  case'club':LBT='kulup';SOCT='kulup';openSheet(sBoard,[],{size:'full'});break;default:toast('Haritadan bir marinaya dokun')}}
/* başarımlar: çoğu 1-3 elmas, büyükler 5; para dakikalık kazanca göre, alt sınırlı */
const ACH=[
 ['sefer1','İlk seferler','10 sefer yap',()=>S.stats.trips,10,1,15,30000],['sefer2','Deniz kurdu','100 sefer yap',()=>S.stats.trips,100,2,30,200000],['sefer3','Yaşlı kaptan','500 sefer yap',()=>S.stats.trips,500,3,60,1000000],['sefer4','Efsane kaptan','2.000 sefer yap',()=>S.stats.trips,2000,5,120,5000000],
 ['kazanc1','İlk milyon','Toplam ₺1 Mn kazan',()=>S.stats.earned,1e6,1,15,50000],['kazanc2','Yüz milyon','Toplam ₺100 Mn kazan',()=>S.stats.earned,1e8,2,30,2000000],['kazanc3','Milyarder','Toplam ₺10 Mr kazan',()=>S.stats.earned,1e10,3,60,100000000],
 ['servet1','Servet sahibi','₺10 Mn servete ulaş',()=>wealth(),1e7,1,15,300000],['servet2','Büyük servet','₺1 Mr servete ulaş',()=>wealth(),1e9,3,30,20000000],['servet3','Denizlerin efendisi','₺100 Mr servete ulaş',()=>wealth(),1e11,5,60,1000000000],
 ['balik1','Oltacı','10 balık tut',()=>fstat().total,10,1,15,30000],['balik2','Usta balıkçı','100 balık tut',()=>fstat().total,100,2,30,300000],['balik3','Balık reisi','500 balık tut',()=>fstat().total,500,3,60,2000000],
 ['nadir','Nadir avcısı','10 nadir balık tut',()=>fstat().r[1],10,2,20,150000],['epik','Epik av','5 epik balık tut',()=>fstat().r[2],5,3,30,300000],['efsane','Efsaneyi gördüm','1 efsanevi balık tut',()=>fstat().r[3],1,3,30,500000],
 ['album1','Koleksiyoncu','Albümde 10 tür topla',()=>FISH.filter(x=>(S.fish||{})[x.id]).length,10,1,15,30000],['album2','Meraklı','Albümde 25 tür topla',()=>FISH.filter(x=>(S.fish||{})[x.id]).length,25,2,30,300000],['album3','Tam koleksiyon','Albümde 40 tür topla',()=>FISH.filter(x=>(S.fish||{})[x.id]).length,40,3,45,2000000],
 ['sat','Balıkçı dostu','Balıkçıya 50 balık sat',()=>fstat().sold,50,1,15,50000],
 ['filo1','Küçük filo','3 tekne sahibi ol',()=>S.boats.length,3,1,15,50000],['filo2','Filo patronu','6 tekne sahibi ol',()=>S.boats.length,6,2,30,500000],['filo3','Armada','12 tekne sahibi ol',()=>S.boats.length,12,3,60,5000000],
 ['tur','Her telden','4 farklı tekne türüne sahip ol',()=>new Set(S.boats.map(b=>b.kind)).size,4,2,30,300000],['superyat','Süper yat sahibi','Bir süper yat edin',()=>S.boats.filter(b=>b.kind==='superyat').length,1,3,60,20000000],
 ['marina1','Liman liman','3 farklı marinada tekne bağla',()=>new Set(S.boats.filter(b=>b.loc).map(b=>b.loc.mid)).size,3,1,15,50000],['marina2','Kıyı kıyı','7 farklı marinada tekne bağla',()=>new Set(S.boats.filter(b=>b.loc).map(b=>b.loc.mid)).size,7,2,30,1000000],
 ['hisse1','Ortak','10 hisse sahibi ol',()=>Object.values(S.shares||{}).reduce((a,n)=>a+(+n||0),0),10,1,15,100000],['hisse2','Yatırımcı','100 hisse sahibi ol',()=>Object.values(S.shares||{}).reduce((a,n)=>a+(+n||0),0),100,2,30,1000000],
 ['un1','Tanınan kaptan','Ün seviyesi 5 ol',()=>fameLevel(totalFame()),5,1,15,100000],['un2','Ünlü kaptan','Ün seviyesi 12 ol',()=>fameLevel(totalFame()),12,3,45,3000000],
 ['yaris1','İlk yarış','Yelken yarışını 1 kez bitir',()=>rstat().fin,1,1,15,30000],['yaris2','Rüzgâr ustası','Yelken yarışını 10 kez bitir',()=>rstat().fin,10,2,30,300000],['yaris3','Şampiyon','Yelken yarışını 3 kez kazan',()=>rstat().win,3,3,45,500000],
 ['seri','Sadık kaptan','7 günlük giriş serisini tamamla',()=>S.stk7||0,1,2,30,300000],
].map(([id,t,d,v,n,g,m,min])=>({id,t,d,v,n,g,m,min}));
function achVal(a){try{return+a.v()||0}catch(e){return 0}}
function achCash(a){return Math.max(a.min,Math.round(perMinEarn()*a.m/1000)*1000)}
function achReady(){S.ach=S.ach||{};return ACH.filter(a=>!S.ach[a.id]&&achVal(a)>=a.n)}
function claimAch(id){S.ach=S.ach||{};const a=ACH.find(x=>x.id===id);if(!a||S.ach[id]||achVal(a)<a.n)return;S.ach[id]=1;const c=achCash(a);S.gems+=a.g;S.cash+=c;mark();hud();floatTxt('+'+a.g+' 💎');toast(`Başarım: ${a.t} · ${a.g} elmas + ${money(c)}`);refreshSheet()}
function achCheck(){if(!S||S.tutG<99)return;S.achN=S.achN||{};const r=achReady().filter(a=>!S.achN[a.id]);if(!r.length)return;for(const a of r)S.achN[a.id]=1;mark();toast(r.length>1?`🏅 ${r.length} başarım tamamlandı · Menü › Başarımlar`:`🏅 Başarım tamamlandı: ${r[0].t} · Menü › Başarımlar`);hud()}
const sAch=shKey(function(){S.ach=S.ach||{};const done=ACH.filter(a=>S.ach[a.id]).length,rd=achReady();let h=`<div class="row between"><span class="muted">Tamamlanan</span><b>${done} / ${ACH.length}</b></div><div class="pg"><i style="width:${100*done/ACH.length}%"></i></div>`;
 const row=a=>{const v=Math.min(a.n,achVal(a)),ok=v>=a.n,cl=!!S.ach[a.id];return`<div class="li"><span class="t"><b>${cl?'✅ ':ok?'🏅 ':''}${esc(a.t)}</b><small>${esc(a.d)} · ${cl?'alındı':(a.n>=1e5?money(v)+' / '+money(a.n):num(v)+' / '+num(a.n))}</small>${cl?'':`<div class="pg" style="margin-top:4px"><i style="width:${100*v/a.n}%"></i></div>`}</span>${cl?'':`<button class="btn ${ok?'gold':'alt'} sm" data-a="achc" data-id="${a.id}" ${ok?'':'disabled'}>${a.g} 💎 + ${money(achCash(a))}</button>`}</div>`};
 if(rd.length)h+=`<h3>Ödülü hazır <small>${rd.length}</small></h3><div class="list">${rd.map(row).join('')}</div>`;
 h+=`<h3>Devam edenler</h3><div class="list">${ACH.filter(a=>!S.ach[a.id]&&achVal(a)<a.n).map(row).join('')}</div>`;
 const cl=ACH.filter(a=>S.ach[a.id]);if(cl.length)h+=`<h3>Tamamlananlar</h3><div class="list">${cl.map(row).join('')}</div>`;
 return{title:'Başarımlar',sub:`${done}/${ACH.length} tamamlandı`,html:h}},'ach');
/* kulüp sandığı: haftalık; kulüpçe tutulan balık sayısı, üye başına 8 / 20 / 40 */
const CHEST=[{n:'Bronz',g:2,m:30,min:50000,c:'#c98a4b'},{n:'Gümüş',g:4,m:60,min:100000,c:'#9aa7b3'},{n:'Altın',g:6,m:120,min:200000,c:'#e0b13a'}];
async function loadChest(force){if(!S||!S.club||!online()||!Net.db||!Net.db.rpc)return;if(!force&&Net.chestT&&now()-Net.chestT<45000)return;Net.chestT=now();try{const r=await Net.db.rpc('club_chest',{cl:S.club.code});if(r&&!r.err){Net.chest=r;if(topSheet()==='board')refreshSheet()}}catch(e){}}
function chestHtml(){if(!Net.db||!Net.db.rpc)return'';const c=Net.chest;if(!c){loadChest();return`<div class="card"><b>🧰 Kulüp sandığı</b><p class="muted">Yükleniyor…</p></div>`}loadChest();
 const g=c.goals||[8,20,40],tot=+c.total||0,cl=c.claimed||[],mx=g[2];
 let h=`<div class="card chest"><div class="row between"><b>🧰 Kulüp sandığı <small class="muted">bu hafta</small></b><span class="muted">${num(tot)} balık</span></div><p class="muted" style="margin:4px 0 8px">Kulüpçe seferlerde tutulan balıklar sayılır. Hedefe ulaşınca balık tutmuş her üye ödülünü alır. Pazartesi sıfırlanır. Senin katkın: <b>${num(c.mine||0)}</b></p><div class="pg"><i style="width:${Math.min(100,100*tot/mx)}%"></i></div><div class="list" style="margin-top:8px">`;
 CHEST.forEach((t,i)=>{const ok=tot>=g[i],done=cl.includes(i+1),can=ok&&!done&&(c.mine||0)>0;h+=`<div class="li"><span class="t"><b style="color:${t.c}">${t.n} sandık</b><small>${num(Math.min(tot,g[i]))} / ${num(g[i])} balık · ${t.g} 💎 + ${money(Math.max(t.min,Math.round(perMinEarn()*t.m/1000)*1000))}</small></span>${done?'<span class="chip">Alındı</span>':`<button class="btn ${can?'gold':'alt'} sm" data-a="chestc" data-t="${i+1}" ${can?'':'disabled'}>${ok?((c.mine||0)>0?'Aç':'Önce balık tut'):'Kilitli'}</button>`}</div>`});
 h+=`</div>${(c.top||[]).length?`<p class="muted" style="margin-top:6px">En çok tutanlar: ${c.top.map(x=>esc(x.nick||'Kaptan')+' '+num(x.n)).join(' · ')}</p>`:''}</div>`;return h}
async function claimChest(t){if(!S.club||!online())return;try{const r=await Net.db.rpc('club_chest_claim',{cl:S.club.code,tier:+t});if(r==='ok'){const T=CHEST[t-1],m=Math.max(T.min,Math.round(perMinEarn()*T.m/1000)*1000);S.gems+=T.g;S.cash+=m;mark();hud();floatTxt('+'+T.g+' 💎');toast(`${T.n} sandık açıldı: ${T.g} elmas + ${money(m)}`)}else toast(r==='goal'?'Sandık henüz dolmadı':r==='nofish'?'Ödül için bu hafta en az 1 balık tutmalısın':r==='done'?'Bu sandığı zaten açtın':'Sandık açılamadı')}catch(e){toast('Sandık açılamadı, tekrar dene')}loadChest(true)}
function clubFishAdd(){if(S&&S.club&&online()&&Net.db&&Net.db.rpc)Net.db.rpc('club_fish_add',{cl:S.club.code}).then(()=>{Net.chestT=0}).catch(()=>{})}
setInterval(()=>{try{if(S&&!document.hidden)achCheck()}catch(e){}},15000);

/* --- sahip (sadece geliştiricinin hesabı): test yarışları --- */
const OWNER_UID='3e6ac2a8-a060-42c8-b540-988b342ae8ed';const isOwner=()=>!!(Net&&Net.uid===OWNER_UID);
async function ownerRace(){if(!isOwner())return;if(!online()||!Net.db||!Net.db.rpc)return toast('Çevrim içi olmalısın');try{const r=await Net.db.rpc('race_now_owner');await pollRace();toast(r.already?'Zaten açık bir yarış var':'Yarış açıldı! 1 dk sonra başlıyor');closeModal()}catch(e){toast('Yarış başlatılamadı')}}
const BOTN=['Poyraz','Lodos','Yakamoz','Karayel','Mercan','Fırtına','Pupa','Orkinos'];
function botRace(){if(!isOwner())return;closeModal();svOpen({mode:'bot',h:'bot',seed:'bot'+Date.now(),title:'Test yarışı 🤖',prize:'Test yarışı · sadece sen görüyorsun · ödül yok'})}
/* ---------- UYUM: küfür filtresi, bildir/engelle, hesap silme, koşullar ---------- */
const BAD_STEM=['orospu','orosbu','siktir','sikerim','sikeyim','sikis','sikim','sikik','sikiy','yarrak','yarag','pezevenk','kahpe','kaltak','ibne','gavat','yavsak','serefsiz','gerizekal','amcik','amina','aminak','amın','amcık','amq','amk','fuck','bitch','cunt','whore','nigg','motherf','asshole','pussy'];
const BAD_EXACT=['aq','sik','göt','piç','oç','mk','sg','dick','shit','yarak'];
const trFold=w=>w.toLocaleLowerCase('tr').replace(/[çğöşü]/g,c=>({ç:'c',ğ:'g',ö:'o',ş:'s',ü:'u'}[c])).replace(/[0-9@$]/g,c=>({'0':'o','1':'i','3':'e','4':'a','5':'s','@':'a','$':'s'}[c]||c)).replace(/(.)\1{2,}/g,'$1$1');
function badWord(w){const lw=w.toLocaleLowerCase('tr'),f=trFold(w);if(!f)return false;if(BAD_EXACT.includes(lw)||BAD_EXACT.includes(f.replace(/(.)\1+/g,'$1'))&&!['got','pic','oc'].includes(f))return true;return BAD_STEM.some(st=>f.startsWith(st)||f.replace(/ı/g,'i').startsWith(st)&&!st.startsWith('sik'))}
function cleanTxt(s){s=String(s==null?'':s);return s.replace(/[\p{L}\p{N}@$]+/gu,w=>badWord(w)?'*'.repeat(Math.min(6,w.length)):w)}
function modBtns(u,n){if(!Net.uid||u===Net.uid)return'';const b=(S.blk||[]).includes(u);return`<div class="row" style="margin:6px 0"><button class="btn alt sm" data-a="rep" data-u="${esc(u)}" data-n="${esc(n||'')}">⚑ Bildir</button><button class="btn alt sm" data-a="${b?'unblk':'blk'}" data-u="${esc(u)}" data-n="${esc(n||'')}">${b?'Engeli kaldır':'⛔ Engelle'}</button></div>`}
function msgMenu(u,id){const all=(Net.chat||[]).concat(Net.clubMsgs||[]);const m=all.find(x=>x.id===id&&x.u===u)||{u,n:'Kaptan',m:''};
 modal(`<h2>${esc(cleanTxt(m.n))}</h2>${m.m?`<p class="muted">“${esc(cleanTxt(m.m))}”</p>`:''}<div class="list"><button class="li" data-a="prof" data-u="${esc(u)}"><span class="t"><b>👤 Profili gör</b></span></button><button class="li" data-a="rep" data-u="${esc(u)}" data-n="${esc(m.n)}" data-id="${esc(id||'')}"><span class="t"><b>⚑ Mesajı bildir</b><small>Küfürlü, taciz edici veya uygunsuz</small></span></button><button class="li" data-a="blk" data-u="${esc(u)}" data-n="${esc(m.n)}"><span class="t"><b>⛔ Bu oyuncuyu engelle</b><small>Mesajlarını artık görmezsin</small></span></button></div><div class="row end"><button class="btn alt" data-a="mclose">Kapat</button></div>`)}
let repLast=0;
function repOpen(u,n,id){modal(`<h2>⚑ Bildir</h2><p class="muted">${esc(cleanTxt(n||'Kaptan'))} hakkındaki bildirimin ekibimize gider ve 24 saat içinde incelenir.</p><select id="repK" aria-label="Neden"><option value="kufur">Küfür / hakaret</option><option value="taciz">Taciz / zorbalık</option><option value="spam">Spam / reklam</option><option value="uygunsuz">Uygunsuz isim veya içerik</option><option value="diger">Diğer</option></select><textarea id="repT" maxlength="300" placeholder="İstersen kısaca açıkla (isteğe bağlı)"></textarea><div class="row end"><button class="btn alt" data-a="mclose">Vazgeç</button><button class="btn" data-a="repsend" data-u="${esc(u)}" data-n="${esc(n||'')}" data-id="${esc(id||'')}">Gönder</button></div>`)}
async function repSend(u,n,id){if(!online())return toast('Bildirmek için çevrim içi olmalısın');if(now()-repLast<15000)return toast('Biraz bekle, sonra tekrar dene');repLast=now();
 const all=(Net.chat||[]).concat(Net.clubMsgs||[]);const m=id?all.find(x=>x.id===id):null;const k=($('#repK')||{}).value||'diger',note=String(($('#repT')||{}).value||'').trim().slice(0,300);
 const ref=Net.db.doc('feedback/'+Net.uid);let cur=null;try{const sn=await ref.get();cur=sn.exists?sn.data():null}catch(e){}
 const items=(cur&&Array.isArray(cur.items)?cur.items:[]).slice(-29);items.push({k:'rapor',m:`[${k}] ${n||'Kaptan'}: ${m?'“'+m.m.slice(0,200)+'”':'(profil)'}${note?' · Not: '+note:''}`.slice(0,600),ru:u,mid:id||'',t:now()});
 await q(()=>ref.set({uid:Net.uid,nick:S.nick,vip:vipOn()?1:0,items,t:now()}));closeModal();toast('Bildirimin alındı, teşekkürler. İstersen bu oyuncuyu engelleyebilirsin.')}
function blockU(u,n){if(!u||u===Net.uid)return;S.blk=(S.blk||[]).filter(x=>x!==u).concat(u).slice(-200);S.blkN=S.blkN||{};S.blkN[u]=n||'Kaptan';mark();closeModal();toast('Engellendi. Bu oyuncunun mesajlarını artık görmeyeceksin.');refreshClub();if(topSheet()==='board'&&LBT==='chat')updBox('chatBox',Net.chat||[],'Henüz mesaj yok.');refreshSheet()}
function unblockU(u){S.blk=(S.blk||[]).filter(x=>x!==u);mark();closeModal();toast('Engel kaldırıldı');refreshSheet()}
function blkList(){modal(`<h2>Engellediklerim</h2><div class="list">${(S.blk||[]).map(u=>`<div class="li"><span class="t"><b>${esc(cleanTxt((S.blkN||{})[u]||'Kaptan'))}</b></span><button class="btn alt sm" data-a="unblk" data-u="${esc(u)}">Kaldır</button></div>`).join('')||'<p class="muted">Kimse yok</p>'}</div><div class="row end"><button class="btn alt" data-a="mclose">Kapat</button></div>`)}
function delAcct(){modal(`<h2>Hesabı kalıcı olarak sil</h2><p>Teknelerin, paran, elmasların, mesajların, arkadaşlıkların ve sıralamadaki kaydın sunucudan <b>kalıcı olarak</b> silinir. Bu işlem geri alınamaz.</p><p class="muted">Onaylamak için aşağıya <b>SİL</b> yaz.</p><input type="text" id="delI" autocomplete="off" aria-label="Onay" placeholder="SİL"><div class="row end"><button class="btn alt" data-a="mclose">Vazgeç</button><button class="btn danger" data-a="delgo">Hesabımı sil</button></div>`)}
async function delGo(){const v=String(($('#delI')||{}).value||'').trim().toLocaleUpperCase('tr');if(v!=='SİL'&&v!=='SIL')return toast('Onay için SİL yaz');
 if(Net.state!=='online'||!Net.db||!Net.db.rpc)return toast('Silmek için çevrim içi olmalısın');
 try{const r=await Net.db.rpc('delete_my_account');if(r!=='ok')throw new Error(r)}catch(e){return toast('Silinemedi, internetini kontrol edip tekrar dene')}
 Net.deleted=true;try{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.startsWith('yacht')||k.startsWith('sb-')))ks.push(k)}ks.forEach(k=>localStorage.removeItem(k))}catch(e){}
 modal(`<h2>Hesabın silindi</h2><p>Tüm verilerin sunucudan kaldırıldı. YACHT'u oynadığın için teşekkürler.</p><div class="row end"><button class="btn" data-a="delre">Tamam</button></div>`)}
function tosOk(){try{return localStorage.getItem('yacht.tos')==='1'}catch(e){return true}}
function tosOpen(){modal(`<h2>Hoş geldin kaptan</h2><p>Oynamadan önce lütfen <a href="kosullar.html" target="_blank" rel="noopener">Kullanım Koşulları</a>'nı ve <a href="gizlilik.html" target="_blank" rel="noopener">Gizlilik Politikası ve KVKK Aydınlatma Metni</a>'ni oku.</p><p class="muted">YACHT'ta küfür, hakaret, taciz ve uygunsuz içeriğe tolerans yoktur. Bu tür içerikler silinir, hesaplar kapatılır. Oyundaki para ve elmasların gerçek parayla değeri yoktur, nakde çevrilemez.</p><label class="row nowrap" style="gap:10px;align-items:flex-start;margin:10px 0"><input type="checkbox" id="tosC" style="width:22px;height:22px;flex:none"><span>Kullanım Koşulları'nı okudum ve kabul ediyorum. 13 yaşından küçüksem ebeveynimin iznini aldım.</span></label><div class="row end"><button class="btn gold" data-a="tosok">Kabul et ve başla</button></div>`)}
async function banCheck(){if(!online()||!Net.db||!Net.db.rpc)return;try{Net.banned=!!(await Net.db.rpc('am_banned'))}catch(e){}}

/* --- sunucu ayarları: acil durum düğmeleri ve yavaş mod (panelden) --- */
async function loadCfg(){if(Net.state!=='online'||!Net.db||!Net.db.rpc)return;try{const c=await Net.db.rpc('app_cfg')||{};const was=JSON.stringify(Net.cfg||{});Net.cfg=c;Net.slow=!!c.slow;cfgApply(was!==JSON.stringify(c))}catch(e){}}
function cfgApply(changed){let bar=$('#maintBar');const m=Net.cfg&&Net.cfg.maint;if(m){if(!bar){bar=document.createElement('div');bar.id='maintBar';bar.setAttribute('role','status');document.body.appendChild(bar)}bar.textContent=m;bar.hidden=false}else if(bar)bar.hidden=true;if(changed&&topSheet()==='board')refreshSheet()}
setInterval(()=>{if(!document.hidden)loadCfg()},60000);setTimeout(loadCfg,4000);
function boot(){
 let total=0;for(const m of MARINAS){CAP[m.id]=marinaCapacity(m);total+=CAP[m.id]}const cap=$('#capT');if(cap)cap.textContent=num(Math.round(total/1000))+'K+';
 resize();addEventListener('resize',()=>{resize();updInset()});requestAnimationFrame(frame);splash();
 const loc=loadLocal();if(loc){S=loc;afterLoad(false,false)}
 setInterval(tick,1000);
 netInit();
 let waited=0;const iv=setInterval(()=>{waited+=250;if(Net.state!=='connecting'||waited>=6000){clearInterval(iv);$('#playBtn').disabled=false;$('#playBtn').textContent='▶ Başlat'}},250);
}
boot();
})();
