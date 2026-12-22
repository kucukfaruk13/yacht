import json,sys
from playwright.sync_api import sync_playwright
o=json.load(open('/home/claude/bots/bots.json'))['out']
def boat(id,name,kind,len_,**k):
    b=dict(id=id,name=name,kind=kind,len=len_,color='#ffffff',decks=1,eng=dict(n=2,hp=500,mult=1),year=2024,builder='Tuzla Yat Tersanesi',amen=[],staff=['kaptan','makinist'],up=dict(motor=2,gear=2),pm=1,cond=96,loc=None,home='bodrum',trip=None,paid=20000000);b.update(k);return b
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    c=b.new_context(viewport={'width':430,'height':932},device_scale_factor=3,has_touch=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/ytest/index.html');g.wait_for_timeout(500)
    B=[boat('b1','Mavi Rüya','superyat',45,decks=3,amen=['jakuzi','bar','havuz','spa','restoran','sinema'],staff=['kaptan','makinist','hostes','guvenlik'],paid=1600000000),boat('b2','Yakamoz','motoryat',26,decks=2,amen=['jakuzi','bar','fly'],paid=90000000),boat('b3','Ege Rüzgârı','gulet',24,color='#d48a3c'),boat('b4','Poyraz','balikci',9,color='#27ae60',eng=dict(n=1,hp=70,mult=1.3),paid=450000)]
    g.evaluate("""B=>{const s=__T.newSave('Kaptan','bodrum');s.tut=99;s.tutG=99;s.cash=48250000;s.gems=140;s.boats=B;s.streak={d:1,last:new Date().toISOString().slice(0,10)};s.uid='me';localStorage.setItem('yacht.v2',JSON.stringify(s));localStorage.setItem('yacht.set',JSON.stringify({acct:{p:'google',t:1}}));localStorage.setItem('yacht.tos','1')}""",B)
    g.reload();g.wait_for_timeout(6800);g.screenshot(path='store/r0.png');g.click('#playBtn');g.wait_for_timeout(2000);g.evaluate("()=>__E('closeModal()')")
    g.evaluate("""o=>{window.__o=o;__E(`(()=>{const o=window.__o;Net.board=o.map(x=>Object.assign(cleanPlayer(x.d,x.uid),{t:x.d.t})).sort((a,b)=>b.wealth-a.wealth);for(const x of o)for(const s of x.slots){const mid=s.col.split('/')[1];(Net.slots[mid]=Net.slots[mid]||{})[s.id]={uid:x.uid,nick:x.nick,b:cleanBoat(s.x.b),away:0,vip:false}}
      for(const b of S.boats.slice(0,3)){for(let sec=1;sec<9;sec++){let f=null;try{f=freeSlot('bodrum',sec,b)}catch(e){}if(f){b.loc={mid:'bodrum',sec,slot:f.id,price:berthPrice('bodrum',b.len)};b.home='bodrum';reindex();break}}}})()`)}""",o)
    print(g.evaluate("()=>__E('JSON.stringify(S.boats.map(b=>b.loc))')"))
    g.wait_for_timeout(1500);g.screenshot(path='store/r1.png')
    g.click('.tab:has-text("Teknelerim"), [data-a=tab]:has-text("Teknelerim")');g.wait_for_timeout(1200);g.screenshot(path='store/r2.png')
    g.evaluate("()=>__E(\"openBoat('b1','genel')\")");g.wait_for_timeout(1800);g.screenshot(path='store/r3.png')
    g.evaluate("()=>__E(\"enterMarina('bodrum',S.boats[0].loc.sec)\")");g.wait_for_timeout(2500);g.screenshot(path='store/r4.png')
    g.click('[data-a=tab]:has-text("Tersane")');g.wait_for_timeout(1500);g.screenshot(path='store/r5.png')
    g.click('[data-a=tab]:has-text("Sosyal")');g.wait_for_timeout(300);g.evaluate("()=>__E(\"Net.state='online';Net.uid='me';S.uid='me';LBT='servet';openSheet(sBoard,[],{size:'full'})\")");g.wait_for_timeout(1000);g.screenshot(path='store/r6.png')
    print(er[:3]);b.close()
from PIL import Image
W=Image.new('RGB',(7*300,650))
for i in range(7):W.paste(Image.open(f'store/r{i}.png').convert('RGB').resize((300,650)),(i*300,0))
W.save('store/r.jpg')
