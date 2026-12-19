/* YACHT — Supabase bağlantısı.
   Oyun Claude dışında açıldığında window.claude yerine bunu kullanır.
   Oyunun beklediği doc/collection/where/orderBy/limit/get/set/delete/onSnapshot
   arayüzünü Supabase'deki "docs" tablosunun üstüne kurar. */
(function(){
'use strict';
/* Sunucu adresi uzaktan değiştirilebilir: oyun açılırken GitHub'daki server.json okunur.
   Okunamazsa son bilinen adres, o da yoksa aşağıdaki varsayılan kullanılır. */
const DEF={url:'https://vlmdgshlkovdhlntyuyl.supabase.co',key:'sb_publishable_VtofXQnF4oKJGsEb1CGJpg_K58kd-GN'};
const REMOTE='https://kucukfaruk13.github.io/yacht/server.json';
const okSrv=o=>!!(o&&typeof o.url==='string'&&/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(o.url)&&typeof o.key==='string'&&o.key.length>10&&o.key.length<1000);
let SRV=DEF;try{const c=JSON.parse(localStorage.getItem('yacht.srv')||'null');if(okSrv(c))SRV={url:c.url,key:c.key}}catch(e){}
let srvP=null;
function srvCheck(){if(srvP)return srvP;srvP=(async()=>{try{const ac=typeof AbortController!=='undefined'?new AbortController():null;const tm=setTimeout(()=>{try{ac&&ac.abort()}catch(e){}},2500);
  const r=await fetch(REMOTE+'?t='+Date.now(),{cache:'no-store',signal:ac?ac.signal:undefined});clearTimeout(tm);if(!r.ok)return;const o=await r.json();
  if(okSrv(o)&&(o.url!==SRV.url||o.key!==SRV.key)){SRV={url:o.url,key:o.key};try{localStorage.setItem('yacht.srv',JSON.stringify(SRV))}catch(e){}}}catch(e){}})();return srvP}
let sb=null,uid=null,ready=null,chN=0;

function client(){
  if(!sb)sb=window.supabase.createClient(SRV.url,SRV.key,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'yacht.sb',lock:async(name,timeout,fn)=>await fn()}});
  return sb;
}
function fail(e){
  const x=new Error((e&&e.message)||'db');
  const c=e&&e.code;
  x.code=(c==='42501'||c==='PGRST301'||/row-level security/i.test(x.message))?'permission_denied':'unavailable';
  return x;
}
/* iPhone Safari: istek bazen oturum anahtarı olmadan gidiyor. Reddedilirse oturumu tazeleyip bir kez daha dene. */
async function run(mk){
  let r=await mk();
  if(r&&r.error&&(r.status===401||r.status===403||r.error.code==='42501'||r.error.code==='PGRST301')){
    try{const{data}=await client().auth.refreshSession();if(data&&data.session){try{client().realtime.setAuth(data.session.access_token)}catch(e){}}}catch(e){}
    r=await mk();
  }
  return r;
}
function split(path){const p=String(path).split('/');return{col:p.slice(0,-1).join('/'),id:p[p.length-1]}}
const snapDoc=row=>({exists:!!row,id:row?row.id:null,data:()=>row?row.data:undefined,metadata:{fromCache:false}});
const snapCol=rows=>({docs:(rows||[]).map(r=>({id:r.id,exists:true,data:()=>r.data})),metadata:{fromCache:false}});

/* Canlı dinleme: bir koleksiyonda değişiklik olunca yeniden çek.
   Yük için: koleksiyona göre en az bekleme süresi var, art arda gelen değişiklikler tek çekimde birleşir. */
const GAP=c=>c==='players'?60000:(c==='chat'||/^club_/.test(c))?1500:/^marinas\//.test(c)?3000:1000;
function watch(col,refetch,onEv){
  let dead=false,tm=0,last=0;const gap=GAP(col);
  const run=()=>{if(dead)return;last=Date.now();refetch()};
  const kick=p=>{if(dead)return;if(onEv&&p)onEv(p);if(tm)return;const w=Math.max(250,last+gap-Date.now());tm=setTimeout(()=>{tm=0;if(document.hidden){kick();return}run()},w)};
  run();
  const ch=client().channel('w'+(++chN)+'-'+Math.random().toString(36).slice(2,7))
    .on('postgres_changes',{event:'*',schema:'public',table:'docs',filter:'col=eq.'+col},kick)
    .on('postgres_changes',{event:'DELETE',schema:'public',table:'docs'},p=>{if(!p.old||!p.old.col||p.old.col===col)kick(Object.assign({},p,{eventType:'DELETE'}))})
    .subscribe();
  // bağlantı koparsa yine de yavaşça tazele
  const iv=setInterval(()=>{if(!document.hidden)kick()},Math.max(60000,gap*2));
  return()=>{dead=true;clearTimeout(tm);clearInterval(iv);try{client().removeChannel(ch)}catch(e){}};
}

class Doc{
  constructor(path){const s=split(path);this.col=s.col;this.id=s.id;this.path=path}
  async get(){
    const{data,error}=await run(()=>client().from('docs').select('id,data').eq('col',this.col).eq('id',this.id).maybeSingle());
    if(error)throw fail(error);return snapDoc(data);
  }
  async set(d){
    const t=d&&typeof d.t==='number'&&isFinite(d.t)?Math.round(d.t):Date.now();
    const{error}=await run(()=>client().from('docs').upsert({col:this.col,id:this.id,data:d,owner:uid,t},{onConflict:'col,id'}));
    if(error)throw fail(error);
  }
  async delete(){
    const{error}=await run(()=>client().from('docs').delete().eq('col',this.col).eq('id',this.id));
    if(error)throw fail(error);
  }
  onSnapshot(cb,ecb){return watch(this.col,()=>this.get().then(cb,e=>ecb&&ecb(e)))}
}

const OPS={'==':'eq','!=':'neq','<':'lt','<=':'lte','>':'gt','>=':'gte'};
class Query{
  constructor(col,o){this.col=col;this.o=o||{w:[],ord:null,lim:0}}
  doc(id){return new Doc(this.col+'/'+id)}
  where(f,op,v){return new Query(this.col,Object.assign({},this.o,{w:this.o.w.concat([[f,op,v]])}))}
  orderBy(f,dir){return new Query(this.col,Object.assign({},this.o,{ord:[f,dir||'asc']}))}
  limit(n){return new Query(this.col,Object.assign({},this.o,{lim:n}))}
  async get(){
    const build=()=>{let q=client().from('docs').select('id,data').eq('col',this.col);
    for(const[f,op,v]of this.o.w){
      const m=OPS[op];if(!m)continue;
      const c=f==='t'?'t':(typeof v==='number'?'data->'+f:'data->>'+f);
      q=q[m](c,v);
    }
    if(this.o.ord){const[f,dir]=this.o.ord;q=q.order(f==='t'?'t':'data->'+f,{ascending:dir!=='desc',nullsFirst:false})}
    if(this.o.lim)q=q.limit(this.o.lim);return q};
    const{data,error}=await run(build);if(error)throw fail(error);return snapCol(data);
  }
  onSnapshot(cb,ecb){
    const o=this.o,delta=o.ord&&o.ord[0]==='t'&&o.ord[1]==='desc'&&!o.w.length&&o.lim;
    if(!delta)return watch(this.col,()=>this.get().then(cb,e=>ecb&&ecb(e)));
    /* sohbet gibi zamana göre sıralı listeler: ilk seferde tümü, sonra sadece yeni gelenler */
    let rows=null,full=true;
    const emit=()=>cb(snapCol(rows));
    const fetch=async()=>{try{
      if(full||!rows){const{data,error}=await run(()=>client().from('docs').select('id,data,t').eq('col',this.col).order('t',{ascending:false}).limit(o.lim));if(error)throw error;rows=data||[];full=false}
      else{const mx=rows.reduce((a,r)=>Math.max(a,+r.t||0),0);const{data,error}=await run(()=>client().from('docs').select('id,data,t').eq('col',this.col).gt('t',mx).order('t',{ascending:false}).limit(o.lim));if(error)throw error;
        if(data&&data.length){const m=new Map(rows.map(r=>[r.id,r]));for(const r of data)m.set(r.id,r);rows=[...m.values()].sort((a,b)=>(+b.t||0)-(+a.t||0)).slice(0,o.lim)}else return}
      emit()}catch(e){if(ecb)ecb(fail(e))}};
    return watch(this.col,fetch,p=>{if(p&&p.eventType&&p.eventType!=='INSERT')full=true})}
}

async function signIn(){
  const c=client();
  let{data:{session}}=await c.auth.getSession();
  if(!session){const r=await c.auth.signInAnonymously();if(r.error)throw r.error;session=r.data.session}
  uid=session.user.id;
  try{c.realtime.setAuth(session.access_token)}catch(e){}
  return uid;
}

window.SBDB={
  async use(name){
    if(!window.supabase||!window.supabase.createClient)return null;
    if(!ready)ready=srvCheck().then(signIn).catch(e=>{ready=null;throw e});
    await ready;
    if(name==='db')return{doc:p=>new Doc(p),collection:c=>new Query(c),rpc:async(fn,args)=>{const{data,error}=await run(()=>client().rpc(fn,args||{}));if(error)throw fail(error);return data},channel:n=>client().channel(n,{config:{broadcast:{self:false}}}),unchannel:c=>{try{client().removeChannel(c)}catch(e){}}};
    if(name==='user')return{id:async()=>uid};
    if(name==='srv')return{url:SRV.url};
    return null;
  }
};
})();
