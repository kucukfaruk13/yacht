from playwright.sync_api import sync_playwright
from PIL import Image
svg=open('store/icon.svg').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1024,'height':1024})
    g.set_content('<style>*{margin:0}svg{display:block;width:1024px;height:1024px}</style>'+svg);g.screenshot(path='store/i.png');b.close()
im=Image.open('store/i.png').convert('RGB');im.save('store/icon-1024.png');im.resize((512,512),Image.LANCZOS).save('store/icon-512.png')
t=Image.new('RGB',(700,300),'#ddd');t.paste(im.resize((280,280)),(10,10));t.paste(im.resize((120,120)),(320,90));t.paste(im.resize((60,60)),(470,120));t.save('store/t.png')
