import base64,os
from playwright.sync_api import sync_playwright
os.makedirs('store/apple',exist_ok=True);os.makedirs('store/google',exist_ok=True)
b64=lambda f:base64.b64encode(open(f,'rb').read()).decode()
F=''.join("@font-face{font-family:%s;src:url(data:font/woff;base64,%s)}"%(n,b64('/home/claude/yacht/fonts/'+f)) for n,f in(('B','baloo.woff'),('N','nunito.woff')))
S=[(3,'Kendi yatını kur','Havuz, sinema, spa… hepsi senin','#0b5fd0','#12a6d6'),(1,'56 marinayı gez','Karadeniz’den Akdeniz’e tüm kıyılar','#0a8f8a','#35c4b4'),(4,'İskeleye bağla','Teknen marinada para kazansın','#5a3fd6','#8f7bff'),(5,'Balıkçıdan yata','Tekne al, tasarla, filonu büyüt','#e0482f','#ff8a5c'),(2,'Seferlere çık','Balık avı, tur ve mavi yolculuk','#0b5fd0','#36b3ff'),(6,'En zengin kaptan ol','Sıralamada zirveye tırman','#123a63','#2b6fb0')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for d,W,H,sw in(('apple',1290,2796,1040),('google',1242,2208,800)):
        g=b.new_page(viewport={'width':W,'height':H})
        for i,(n,t,s,c1,c2) in enumerate(S,1):
            g.set_content(f"""<style>{F}*{{margin:0;box-sizing:border-box}}body{{width:{W}px;height:{H}px;overflow:hidden;background:linear-gradient(160deg,{c1},{c2});text-align:center;color:#fff}}h1{{font:800 {int(W*.108)}px/1.05 B;padding-top:{int(H*.045)}px;letter-spacing:-.01em}}p{{font:800 {int(W*.047)}px/1.25 N;opacity:.95;margin-top:{int(H*.008)}px}}div{{width:{sw+36}px;margin:{int(H*.03)}px auto 0;padding:18px;background:#0a2138;border-radius:92px;box-shadow:0 40px 110px rgba(0,0,0,.35)}}img{{display:block;width:{sw}px;border-radius:76px}}</style><h1>{t}</h1><p>{s}</p><div><img src="data:image/png;base64,{b64(f'store/r{n}.png')}"></div>""")
            g.evaluate("document.fonts.ready");g.wait_for_timeout(250);g.screenshot(path=f'store/{d}/{i}.png')
        g.close()
    g=b.new_page(viewport={'width':1024,'height':500})
    g.set_content(f"""<style>{F}*{{margin:0}}body{{width:1024px;height:500px;overflow:hidden;position:relative;background:#0b67c9}}.a{{position:absolute;inset:0;background:url(data:image/jpeg;base64,{b64('/home/claude/yacht/img/splash.jpg')}) 50% 78%/1024px auto}}h1{{position:absolute;left:0;right:0;top:26px;text-align:center;font:800 128px/1 B;color:#fff;text-shadow:0 5px 0 #0b3f78}}p{{position:absolute;left:0;right:0;top:150px;text-align:center;font:800 46px/1 B;color:#ffd166;-webkit-text-stroke:10px #0b3f78;paint-order:stroke fill}}</style><div class=a></div><h1>YACHT</h1><p>Yatların Kaptanı!</p>""");g.wait_for_timeout(300);g.screenshot(path='store/google/tanitim-1024x500.png');b.close()
from PIL import Image
for d in('apple','google'):
    for i in range(1,7):
        f=f'store/{d}/{i}.png';Image.open(f).convert('RGB').save(f)
W=Image.new('RGB',(6*300+520,650),'white')
for i in range(1,7):W.paste(Image.open(f'store/apple/{i}.png').resize((300,650)),((i-1)*300,0))
W.paste(Image.open('store/google/1.png').resize((250,444)),(1810,0));W.paste(Image.open('store/google/tanitim-1024x500.png').convert('RGB').resize((400,195)),(1810,450));W.save('store/c.jpg')
