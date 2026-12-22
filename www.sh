#!/bin/bash
# Oyunun son halini uygulama paketine kopyalar
set -e; S=${1:-/home/claude/yacht}; D=$(dirname "$0"); rm -rf $D/www; mkdir -p $D/www
cp -r $S/index.html $S/js $S/fonts $S/img $S/kosullar.html $S/gizlilik.html $S/legal.css $S/version.txt $D/www/; [ -f $S/server.json ] && cp $S/server.json $D/www/ || true
cp $D/native.js $D/www/js/native.js
python3 - "$D/www" <<'PY'
import sys,re
w=sys.argv[1];p=w+'/index.html';h=open(p,encoding='utf8').read()
h,n=re.subn(r'(<script src="js/en\.js)',r'<script src="js/native.js"></script>\n\1',h);assert n==1
open(p,'w',encoding='utf8').write(h)
p=w+'/js/game.js';g=open(p,encoding='utf8').read()
def rep(a,b):
    global g
    assert g.count(a)==1,(g.count(a),a);g=g.replace(a,b)
rep("if(!SET.acct){sndStart();return signIn(hideSplash)}","if(!SET.acct){SET.acct={p:'misafir',t:Date.now()};saveSet()}")
rep("function payAsk(sku){const I=skuInfo(sku);if(!I)return;","function payAsk(sku){const I=skuInfo(sku);if(!I)return;const lp=window.YachtStore&&window.YachtStore.price&&window.YachtStore.price(sku);if(lp)I.p=lp;")
open(p,'w',encoding='utf8').write(g)
PY
