/* Mağaza sürümü köprüsü: gerçek satın alma (App Store / Google Play) ve ödüllü reklam (AdMob). Web sürümünde yüklenmez. */
(function(){
 window.YACHT_APP=true;
 var C=window.Capacitor,P=(C&&C.Plugins)||{},plat=C&&C.getPlatform?C.getPlatform():'web';
 var SKUS=['g80','g500','g1200','g3000','vip30','uvip30','spd3','spd7','spd30'],PRICE={};
 /* AdMob hesabı açılınca bu iki kimlik gerçekleriyle değişir; şu an Google'ın resmi test reklamları */
 var ADS={test:true,ios:'ca-app-pub-3940256099942544/1712485313',android:'ca-app-pub-3940256099942544/5224354917'};
 function prices(){var N=P.NativePurchases;if(!N)return Promise.resolve();return N.getProducts({productIdentifiers:SKUS,productType:'inapp'}).then(function(r){((r&&r.products)||[]).forEach(function(p){if(p.identifier&&p.priceString)PRICE[p.identifier]=p.priceString})}).catch(function(){})}
 window.YachtStore={price:function(s){return PRICE[s]||''},buy:function(sku){var N=P.NativePurchases;if(!N||SKUS.indexOf(sku)<0)return Promise.resolve(false);
  return N.purchaseProduct({productIdentifier:sku,productType:'inapp',quantity:1,isConsumable:true,autoAcknowledgePurchases:true}).then(function(t){if(!t||!t.transactionId)return false;if(plat==='android'&&String(t.purchaseState)!=='1')return false;return{ok:true,tx:t.transactionId}}).catch(function(){return false})}};
 var ready=null;
 function init(){var A=P.AdMob;if(!A)return Promise.reject();if(ready)return ready;
  ready=A.requestConsentInfo().then(function(i){if(i&&i.isConsentFormAvailable&&i.status==='REQUIRED')return A.showConsentForm();return i}).then(function(i){if(i&&i.canRequestAds===false)throw 0;return A.initialize({maxAdContentRating:'ParentalGuidance'})});
  ready.catch(function(){ready=null});return ready}
 window.YachtAds={showRewarded:function(){var A=P.AdMob;if(!A)return Promise.resolve(false);
  return init().then(function(){return new Promise(function(res){var won=false,done=false,L=[];
   function fin(v){if(done)return;done=true;L.forEach(function(l){Promise.resolve(l).then(function(h){h&&h.remove&&h.remove()})});res(v)}
   L.push(A.addListener('onRewardedVideoAdReward',function(){won=true}));
   L.push(A.addListener('onRewardedVideoAdDismissed',function(){setTimeout(function(){fin(won)},300)}));
   L.push(A.addListener('onRewardedVideoAdFailedToShow',function(){fin(false)}));L.push(A.addListener('onRewardedVideoAdFailedToLoad',function(){fin(false)}));
   A.prepareRewardVideoAd({adId:ADS[plat]||ADS.android,isTesting:ADS.test,npa:true}).then(function(){return A.showRewardVideoAd()}).catch(function(){fin(false)})})}).catch(function(){return false})}};
 setTimeout(prices,3000);
})();
