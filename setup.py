import re,glob,json
from PIL import Image,ImageDraw
p='ios/App/App/Info.plist';s=open(p).read()
s=s.replace('<string>en</string>','<string>tr</string>',1).replace('<string>armv7</string>','<string>arm64</string>')
s=re.sub(r'(<key>UISupportedInterfaceOrientations</key>\s*<array>).*?(</array>)',r'\1\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t\2',s,flags=re.S)
s=s.replace('</dict>\n</plist>','''	<key>ITSAppUsesNonExemptEncryption</key>
	<false/>
	<key>GADApplicationIdentifier</key>
	<string>ca-app-pub-3940256099942544~1458002511</string>
	<key>SKAdNetworkItems</key>
	<array>
		<dict>
			<key>SKAdNetworkIdentifier</key>
			<string>cstr6suwn9.skadnetwork</string>
		</dict>
	</array>
</dict>
</plist>''');open(p,'w').write(s)
p='ios/App/App.xcodeproj/project.pbxproj';s=open(p).read();print('family',set(re.findall(r'TARGETED_DEVICE_FAMILY = [^;]*;',s)),set(re.findall(r'(?:MARKETING_VERSION|CURRENT_PROJECT_VERSION|IPHONEOS_DEPLOYMENT_TARGET|PRODUCT_BUNDLE_IDENTIFIER|CODE_SIGN_STYLE) = [^;]*;',s)))
s=re.sub(r'TARGETED_DEVICE_FAMILY = [^;]*;','TARGETED_DEVICE_FAMILY = 1;',s);open(p,'w').write(s)
p='android/app/src/main/AndroidManifest.xml';s=open(p).read()
s=s.replace('android:exported="true">','android:exported="true"\n            android:screenOrientation="portrait">',1).replace('    </application>','''        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-3940256099942544~3347511713"/>
    </application>''').replace('android:allowBackup="true"','android:allowBackup="false"');open(p,'w').write(s)
p='android/app/build.gradle';s=open(p).read();s,n=re.subn(r'versionCode \d+','versionCode = Integer.parseInt(System.getenv("BUILD_NO") ?: "1")',s);print('vc',n);open(p,'w').write(s)
ic=Image.open('store/icon-1024.png').convert('RGB');ic.save('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png')
def rnd(im,r):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,im.width-1,im.height-1),r,fill=255);o=im.convert('RGBA');o.putalpha(m);return o
for d,sz in dict(mdpi=48,hdpi=72,xhdpi=96,xxhdpi=144,xxxhdpi=192).items():
    b=f'android/app/src/main/res/mipmap-{d}/';rnd(ic,200).resize((sz,sz),Image.LANCZOS).save(b+'ic_launcher.png');rnd(ic,512).resize((sz,sz),Image.LANCZOS).save(b+'ic_launcher_round.png')
    f=int(sz*108/48);ic.resize((f,f),Image.LANCZOS).save(b+'ic_launcher_foreground.png')
def spl(w,h):
    o=Image.new('RGB',(w,h),'#0b5fd0');k=int(min(w,h)*.34);i=rnd(ic,220).resize((k,k),Image.LANCZOS);o.paste(i,((w-k)//2,(h-k)//2),i);return o
for f in glob.glob('ios/App/App/Assets.xcassets/Splash.imageset/*.png')+glob.glob('android/app/src/main/res/drawable*/splash.png'):
    w,h=Image.open(f).size;spl(w,h).save(f)
