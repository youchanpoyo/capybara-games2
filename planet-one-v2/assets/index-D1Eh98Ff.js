(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e,t=!1;function n(n){!n||document.hidden?e?.pause():(e||(e=new Audio(new URL(new URL(`first-light-BD5G7mtz.mp3`,import.meta.url).href,``+import.meta.url).href),e.loop=!0,e.volume=.55),e.paused&&!t&&(e.error&&e.load(),t=!0,e.play().catch(()=>{}).finally(()=>{t=!1})))}var r=7.8,i=8.4,a=[0,.2,.34,.45,.58,.54,.59,.68],o=[0,130,120,104,89,85,73,60];function s(e,t,n,r){if(e===1)return t===0?n===19?21:19:t===1?22:20;let i=e<=4?120:240,s=t===0?1:t===1?.9:.72,c=Math.ceil(r*o[e]*s/(i*i*a[e]))*12;return n===14?e===5?161:e===6?245:505:n===15||n===16||n===39?e===5?82:e===6?199:466:n>=33&&n<=38?Math.max(n===35?128:67,c*(n===35?1.08:.84)):e<=4&&t===1&&(n===10||n===12)?c*1.1:e===5&&t===2?91:Math.max(23,c*(n===25||n===28?.96:n===24||n===26||n===0?1.1:1))}var c=[[[-13945,-25600],[-13081,-25600],[-13081,-25509],[-13399,-24781],[-13263,-23553],[-13718,-23007],[-13672,-22643],[-13854,-22415],[-13991,-21596],[-13763,-21369],[-13763,-21141],[-13627,-21005],[-12990,-21050],[-12353,-20823],[-12353,-20595],[-12034,-20231],[-12034,-19913],[-11488,-19412],[-11443,-18639],[-11261,-18411],[-10396,-17956],[-9850,-17820],[-9350,-17865],[-9168,-17683],[-8895,-17683],[-8758,-17820],[-8622,-18275],[-8303,-18093],[-7985,-18411],[-7575,-18002],[-7575,-17865],[-7257,-17638],[-6665,-17729],[-6574,-18047],[-5892,-18093],[-5437,-17729],[-5346,-17319],[-5346,-16364],[-5573,-15864],[-5619,-15454],[-5801,-15272],[-5937,-14817],[-6119,-14681],[-6347,-14135],[-6347,-13862],[-6665,-13771],[-6893,-13270],[-7029,-12724],[-6938,-12269],[-7166,-11814],[-7166,-10404],[-7302,-9949],[-7666,-9630],[-7621,-9221],[-7803,-9039],[-7712,-8129],[-7894,-7674],[-8212,-7446],[-8531,-6627],[-9168,-5945],[-9532,-5718],[-9759,-5718],[-10351,-5445],[-11625,-5354],[-12580,-4899],[-13536,-4034],[-13581,-3807],[-14082,-3124],[-14218,-2351],[-14173,-1759],[-13991,-1077],[-13536,-440],[-13536,-76],[-13399,243],[-13490,925],[-13672,1107],[-13718,1335],[-13672,2472],[-13263,3291],[-12262,4383],[-11579,4747],[-11170,5247],[-10715,5520],[-10533,5839],[-10260,6021],[-10032,6385],[-9850,7067],[-9532,7386],[-9350,7795],[-9077,7977],[-8349,8023],[-7302,8387],[-5801,9433],[-5118,9570],[-4982,9706],[-4209,9706],[-3981,9524],[-3299,9479],[-2707,9206],[-2343,8887],[-1797,8751],[-1297,8387],[-705,8205],[205,7568],[933,7386],[1342,7477],[1934,7431],[2571,7750],[2844,7750],[3299,8068],[4209,8159],[4800,8478],[5528,8614],[6210,8023],[6711,7113],[7257,6840],[7484,7022],[7985,7022],[8212,7340],[8667,7431],[8940,7704],[9532,7977],[9896,7977],[9987,7886],[10260,7977],[11079,7932],[11625,8114],[12216,7977],[13172,8159],[13581,7795],[14127,7795],[14355,7613],[14809,7568],[14900,7431],[15446,7204],[15992,7522],[16083,7704],[15992,8614],[16174,8660],[16265,8523],[16402,8023],[16629,7704],[16629,7295],[16493,6885],[16220,6567],[15082,5930],[14309,5793],[13445,5429],[12762,4838],[12580,4383],[12398,4246],[12307,3791],[11989,3291],[11852,2654],[11807,652],[11716,607],[11625,106],[11306,-394],[11261,-713],[10988,-1077],[10806,-1850],[10897,-2760],[11579,-4671],[11989,-5126],[12262,-5763],[13217,-6627],[13536,-7355],[13581,-7992],[13354,-8675],[12626,-9403],[12171,-9630],[11306,-9767],[10715,-9994],[10214,-10267],[9486,-10995],[8167,-11541],[7348,-12360],[6847,-13680],[6620,-13816],[6392,-14180],[6028,-14317],[5892,-14499],[5482,-14726],[4436,-14772],[3708,-14954],[3253,-15227],[2798,-15727],[2525,-15727],[2389,-15864],[2025,-15909],[1797,-16091],[1388,-16136],[432,-16546],[-250,-17638],[-796,-17911],[-1069,-17911],[-1433,-18411],[-1979,-18684],[-2389,-19276],[-2798,-19549],[-3299,-20095],[-3344,-20504],[-3208,-20686],[-2070,-21096],[-1888,-21323],[-1570,-21414],[-1342,-21733],[-978,-21733],[-614,-22006],[-296,-22051],[-205,-22188],[114,-22188],[387,-22415],[1524,-22597],[1797,-22779],[2616,-22870],[2753,-22779],[3299,-22779],[3890,-22370],[4163,-21869],[4163,-21551],[3845,-21096],[3663,-20368],[3208,-20095],[2980,-19776],[2889,-19367],[2434,-19185],[2389,-18957],[2662,-18548],[2662,-17911],[2798,-17774],[2798,-17456],[3071,-17137],[3208,-17137],[3435,-16637],[3344,-16273],[3390,-15818],[3708,-15500],[4027,-15454],[4254,-15272],[5027,-15272],[5846,-15045],[6074,-14772],[6665,-14499],[7257,-13816],[7484,-12997],[8212,-12087],[8622,-11769],[9714,-11359],[10214,-10813],[11124,-10267],[11761,-10222],[11852,-10085],[12307,-10040],[12808,-9812],[12944,-9585],[13536,-9175],[13581,-8948],[13854,-8629],[13991,-8038],[13991,-7355],[13718,-6900],[13718,-6627],[13581,-6400],[12444,-5263],[12216,-4717],[11852,-4307],[11716,-3670],[11397,-3079],[11215,-2214],[11306,-1395],[11807,-440],[11807,-258],[12171,288],[12307,2836],[12808,4155],[13035,4519],[13809,5156],[14400,5384],[15082,5475],[15537,5702],[15674,5884],[16265,6066],[16720,6430],[16902,6931],[17084,7113],[17084,7659],[16993,8023],[16629,8523],[16538,9024],[16265,9342],[16311,9570],[16447,9661],[16493,10025],[17039,10525],[17266,10571],[17676,10889],[17721,11117],[18267,11845],[18768,12163],[19405,12300],[19541,12573],[19860,12755],[20406,13619],[20497,14483],[20042,14756],[20087,15029],[19678,15393],[19587,15712],[19405,15894],[19041,16030],[18768,15985],[18813,16440],[18495,16849],[18040,16895],[17767,16667],[17403,16758],[17312,16576],[16857,16440],[15901,16485],[15401,16394],[14946,16076],[14718,16121],[14400,15757],[14036,15712],[13763,15348],[13308,15439],[12080,15302],[11716,15439],[11488,15666],[11352,15621],[11170,15757],[10669,15712],[10487,15939],[10169,15985],[9850,16531],[9486,16849],[9441,17077],[9168,17122],[9031,16622],[8895,16485],[9031,16258],[8986,15848],[8849,15757],[8713,15302],[8167,14847],[8167,14574],[7985,14438],[7894,13755],[7211,13391],[6938,13482],[6711,13482],[6574,13346],[6256,13391],[5346,12436],[4845,12209],[4845,11890],[4709,11617],[4300,11208],[3799,10980],[3162,10480],[3208,10025],[3663,9615],[3526,9115],[2161,8341],[1797,8341],[1115,8068],[569,8205],[296,8159],[-341,8614],[-1024,8796],[-1524,9160],[-2252,9388],[-3026,9888],[-3526,9934],[-3936,10161],[-5073,10116],[-5255,9979],[-5619,9979],[-6529,9524],[-7257,8887],[-7939,8705],[-8349,8432],[-8622,8478],[-9168,8341],[-9532,8614],[-9623,9115],[-10032,9615],[-10305,10298],[-10487,10480],[-10487,10798],[-10624,11071],[-10624,11845],[-10942,12527],[-10988,13073],[-11215,13482],[-12080,14301],[-12717,15712],[-13126,16121],[-13399,16167],[-13490,16303],[-13854,16394],[-14264,16667],[-14718,17122],[-14809,17395],[-15037,17532],[-15401,18214],[-15446,18806],[-15219,19306],[-14582,19852],[-14400,20307],[-14173,20353],[-13627,20762],[-13263,21627],[-12944,21854],[-12944,22082],[-12717,22309],[-12717,22400],[-13900,22400],[-13991,21627],[-14173,21536],[-14309,21217],[-14718,20990],[-14900,20398],[-15173,20216],[-15310,19898],[-15719,19625],[-15856,19215],[-15992,19124],[-15947,18032],[-15674,17486],[-15264,17213],[-14445,16167],[-13445,15757],[-13035,15348],[-12444,14028],[-11488,13027],[-11352,12300],[-11124,11936],[-10897,10252],[-9941,8705],[-9805,8114],[-9896,7704],[-10305,7204],[-10487,6567],[-10760,6157],[-11079,5975],[-11761,5202],[-12216,5020],[-13035,4110],[-13354,3928],[-13627,3564],[-13809,3064],[-14036,2836],[-14173,1471],[-13945,652],[-13945,106],[-14036,-394],[-14445,-940],[-14673,-1714],[-14582,-3079],[-13945,-4262],[-12762,-5354],[-12125,-5672],[-10032,-6036],[-9759,-6309],[-9259,-6536],[-8804,-7128],[-8485,-8265],[-9213,-9630],[-9259,-10222],[-9122,-10495],[-9304,-10950],[-9486,-11041],[-9441,-11314],[-9623,-11450],[-9759,-11951],[-10123,-12133],[-10260,-12451],[-10624,-12815],[-10942,-12952],[-11670,-12724],[-11716,-12588],[-12216,-12360],[-12489,-11996],[-12990,-11723],[-13126,-11268],[-13081,-10722],[-13263,-10358],[-13672,-10040],[-13809,-9585],[-14127,-9175],[-14355,-9039],[-14900,-9084],[-15037,-8948],[-15264,-9221],[-15810,-9221],[-16038,-9494],[-16311,-9585],[-16584,-9903],[-16948,-10085],[-17585,-10950],[-17585,-11405],[-17858,-11814],[-17721,-12133],[-17812,-12406],[-17767,-12770],[-17949,-12952],[-17812,-13589],[-18358,-14544],[-18540,-14726],[-19132,-14817],[-20633,-14863],[-21088,-15227],[-21361,-15773],[-21316,-16364],[-20724,-16455],[-20679,-16682],[-20406,-16819],[-20269,-17183],[-19541,-18047],[-19223,-18684],[-18586,-19094],[-18586,-19367],[-18358,-19412],[-18040,-19685],[-17949,-20049],[-17721,-20095],[-17539,-20322],[-16993,-20368],[-16675,-20641],[-16356,-20641],[-16129,-20823],[-15810,-20823],[-15537,-20959],[-15537,-21096],[-15219,-21414],[-15219,-21824],[-15037,-22097],[-15128,-22688],[-15355,-23007],[-15355,-23234],[-15264,-23234],[-15310,-23644],[-14809,-24235],[-14400,-24463],[-14400,-24690],[-14127,-24872],[-14218,-25327]],[[11898,8933],[11579,9251],[11306,9342],[11170,9570],[10988,9615],[10897,10480],[11033,10571],[11033,10753],[10715,10980],[10715,11390],[10487,11481],[10442,11754],[10851,12163],[10715,12436],[10760,12936],[10669,13027],[10851,13619],[11079,13664],[11306,13937],[11534,13983],[11716,14165],[12535,14256],[12808,13801],[13217,13573],[14491,13528],[14764,13346],[14855,12891],[14627,12755],[14764,12118],[14582,11890],[14946,11481],[14946,11299],[14764,11117],[14309,11071],[14309,10889],[14082,10616],[14127,10252],[13900,10116],[13627,9706],[12717,9342],[12626,9115],[12398,8978]],[[-15037,-18912],[-15310,-18821],[-15446,-18593],[-15947,-18548],[-16538,-18184],[-16584,-17592],[-16902,-17228],[-17403,-16955],[-17448,-16682],[-17630,-16500],[-17676,-16091],[-17812,-16e3],[-17721,-15545],[-17312,-15318],[-16311,-15272],[-15901,-15591],[-15628,-15500],[-15128,-16182],[-14900,-16227],[-14718,-16591],[-14491,-16728],[-14173,-16546],[-13490,-16546],[-13217,-16773],[-13217,-17319],[-13081,-17456],[-13081,-17638],[-13354,-17820],[-13354,-18184],[-13718,-18366],[-13991,-18684],[-14582,-18912]]],l=[-24e3,-25600,24e3,22400],u=[-800,-800,800,800],d=e=>e.terrain===4?l:e.bounds;function f(e){return e.flatMap(([t,n],r)=>{let[i,a]=e[(r+1)%e.length];return[[(3*t+i)/4,(3*n+a)/4],[(t+3*i)/4,(n+3*a)/4]]})}var p=c.map(f).map(f),m=(e,t,n=0)=>e>=l[0]&&t>=l[1]&&e+n<=l[2]&&t+n<=l[3],h=[[[839,0,6,24],[846,31,14,41],[893,65,17,45],[954,84,21,52],[1006,109,10,22],[1075,87,9,30],[1114,49,3,11]],[[899,98,2,9],[952,121,8,23],[1014,147,12,29],[1061,128,4,10]],[[519,463,2,8],[548,432,13,22],[591,430,26,44],[649,416,18,33],[698,412,21,42],[734,446,5,16],[763,464,1,5]],[[527,394,2,8],[554,374,7,18],[579,391,4,15]],[[0,610,7,24],[46,568,12,39],[81,553,17,40],[109,568,11,32],[150,609,12,22],[183,639,2,10]],[[1124,391,2,9],[1104,445,13,38],[1125,507,19,42],[1167,536,13,27],[1200,557,5,11]],[[362,1200,6,17],[377,1157,11,31],[412,1110,16,35],[446,1105,14,31],[498,1071,20,40],[553,1095,11,26],[589,1085,3,12]],[[330,1138,2,7],[355,1112,9,22],[383,1087,4,8]]].map(e=>{let t=[];for(let n=0;n<e.length-1;n++){let[r,i,a,o]=e[n],[s,c,l,u]=e[n+1],d=Math.hypot(s-r,c-i),f=Math.ceil(d/6);for(let p=0;p<f+ +(n===e.length-2);p++){let e=p/f,n=t.length,m=(a+(l-a)*e)*40,h=(Math.sin(n*1.12)*.19+Math.sin(n*2.36)*.13)*m,g=(i-c)/d,_=(s-r)/d,v=40*(r+(s-r)*e-600)+h*g,y=40*(i+(c-i)*e-640)+h*_,b=m*(1+.12*Math.sin(n*3.75));t.push([v-g*b,y-_*b,v+g*b,y+_*b,(o+(u-o)*e)*(.94+.14*Math.cos(n*1.37))])}}return t}),g=h.map(e=>[...e.map(e=>e.slice(0,2)),...e.map(e=>e.slice(2,4)).reverse()]);function _(e){let t=new Map;for(let n of e)for(let e=0;e<n.length;e++){let[r,i]=n[e],[a,o]=n[(e+1)%n.length];if(i===o)continue;let s=[r,i,o,(a-r)/(o-i)];for(let e=Math.floor(Math.min(i,o)/128);e<=Math.floor(Math.max(i,o)/128);e++){let n=t.get(e);n||t.set(e,n=[]),n.push(s)}}return({x:e,z:n})=>{let r=t.get(Math.floor(n/128));if(!r)return!1;let i=!1;for(let t of r)t[1]>n!=t[2]>n&&e<t[0]+(n-t[1])*t[3]&&(i=!i);return i}}var v=_(p),y=_(g),b={version:`2.0-RC1`,catalog:{7:[{tier:1,width:70,depth:70,seats:20,price:800,height:12,out:1,workHours:3.6,shopHours:1.8,jobG:9,shopG:5,appeal:1},{tier:2,width:80,depth:110,seats:70,price:2850,height:21,out:.96667,workHours:3.95,shopHours:2.15,jobG:9.33333,shopG:5.33333,appeal:1.03},{tier:3,width:120,depth:120,seats:250,price:10330,height:38,out:.93333,workHours:4.3,shopHours:2.5,jobG:9.66667,shopG:5.66667,appeal:1.06},{tier:4,width:140,depth:180,seats:900,price:37800,height:68,out:.9,workHours:4.65,shopHours:2.85,jobG:10,shopG:6,appeal:1.09},{tier:5,width:180,depth:210,seats:3200,price:136530,height:121,out:.86667,workHours:5,shopHours:3.2,jobG:10.33333,shopG:6.33333,appeal:1.12},{tier:6,width:220,depth:250,seats:11500,price:498330,height:216,out:.83333,workHours:5.35,shopHours:3.55,jobG:10.66667,shopG:6.66667,appeal:1.15},{tier:7,width:280,depth:300,seats:42e3,price:1848e3,height:384,out:.8,workHours:5.7,shopHours:3.9,jobG:11,shopG:7,appeal:1.18}]},roads:[{id:0,name:`歩道`,width:5,kph:5,cap:40,Gm:1,terminal:0,access:`ground`,wait:0},{id:1,name:`浮遊路`,width:10,kph:20,cap:180,Gm:5,terminal:0,access:`ground`,wait:.025},{id:2,name:`幹線`,width:20,kph:45,cap:800,Gm:20,terminal:0,access:`ground`,wait:.055},{id:3,name:`高速`,width:35,kph:110,cap:3600,Gm:90,terminal:0,access:`bridge`,wait:.1},{id:4,name:`磁気鉄道`,width:12,kph:180,cap:15e3,Gm:180,terminal:65e3,access:`bridge`,wait:.12},{id:5,name:`掘削軌道`,width:10,kph:140,cap:11e3,Gm:240,terminal:8e4,access:`rock`,wait:.15},{id:6,name:`リニア`,width:14,kph:520,cap:45e3,Gm:620,terminal:45e4,access:`bridge`,wait:.2},{id:7,name:`転移`,width:0,kph:0,cap:2500,Gm:0,terminal:18e5,access:`pair`,wait:.03}],skills:[{id:`yield`,base:1550,growth:1.95,gain:.045,max:16},{id:`settle`,base:350,growth:1.85,gain:.14,max:14},{id:`work`,base:950,growth:1.92,gain:.06,max:16},{id:`shop`,base:850,growth:1.92,gain:.06,max:16},{id:`speed`,base:600,growth:1.9,gain:.12,max:12},{id:`capacity`,base:850,growth:1.9,gain:.17,max:14},{id:`turn`,base:650,growth:1.9,gain:.08,max:14}],seedCash:6e3,landG:1600,firstLandG:5,landStep:8,side:40,work:.09,shop:.14,baseShop:.42,fillHours:.65,special:{baseRatio:.6,growth:1.75,gain:.035,max:10},discount:{baseRatio:.08,growth:1.28,gain:.01,max:10},targetHours:24,knee:70,alpha:.32,factor:7.5,cost:{yield:[1550,3023,5894,11494,22412,43703,85220,166179,324048,631893,1232191,2402772,4685404,9136538,17816249,34741685],settle:[350,648,1198,2217,4100,7585,14032,25958,48023,88842,164356,304059,562509,0xfe100],work:[950,1824,3503,6724,12911,24788,47592,91377,175442,336849,646750,1241759,2384177,4577619,8789028,16874933],shop:[850,1632,3134,6017,11552,22179,42583,81758,156975,301391,578671,1111048,2133211,4095764,7863867,0xe66300],speed:[600,1140,2166,4116,7820,14857,28228,53633,101902,193613,367864,698942],capacity:[850,1615,3069,5831,11078,21047,39989,75980,144361,274285,521141,990168,1881318,3574504],turn:[650,1235,2347,4459,8471,16095,30580,58102,110394,209748,398520,757187,1438655,2733444],S1:[480,840,1470,2573,4502,7879,13787,24128,42223,73890],D1:[64,82,105,135,172,220,282,361,462,591],S2:[1710,2993,5237,9165,16038,28067,49117,85954,150419,263232],D2:[228,292,374,479,613,784,1003,1284,1643,2103],S3:[6198,10847,18982,33218,58131,101729,178025,311543,545201,954101],D3:[827,1058,1354,1734,2219,2840,3635,4653,5955,7623],S4:[22680,39690,69458,121551,212714,372249,651436,1140012,1995021,3491287],D4:[3024,3871,4955,6342,8118,10391,13300,17024,21791,27892],S5:[81918,143357,250874,439030,768302,1344528,2352923,4117615,7205826,0xc06a93],D5:[10923,13981,17896,22906,29320,37530,48038,61488,78705,100742],S6:[298998,523247,915682,1602443,2804275,4907480,8588090,0xe553a6,26301025,46026794],D6:[39867,51029,65318,83606,107016,136980,175335,224428,287268,367703],S7:[1108800,1940400,3395700,5942475,0x9eae64,18198830,31847952,55733916,97534353,0xa2c72be],D7:[147840,189236,242222,310043,396855,507975,650208,832266,1065300,1363584]}},x=[800,3600,22e3,15e4,11e5,84e5,64e6],S=[25,40,65,100,165,270,420],C=[1,5,24,125,320,400,1250,0],w=[0,0,0,0,12e4,16e4,12e5,48e5],T=[[100,7200],[1e3,66e3],[1e4,6e5],[1e5,55e5]],E=.4,D=1.071409143549846,O={yield:[6e3,2.15,16],settle:[900,2.05,14],work:[3200,2.05,16],shop:[2e3,2.05,16],speed:[900,2.25,12],capacity:[1500,2.15,14],turn:[1800,2.15,14],link:[1600,2.45,10],train:[72e3,2.1,10],workshop:[30,1.29,10],local:[1200,2.4,10],relay:[18e3,2.25,10],duet:[24e3,2.3,10]};for(let[e,t]of x.entries()){let n=e+1;O[`S`+n]=[t*.8,1.7,b.special.max],O[`A`+n]=[t*.6,1.65,b.special.max],O[`P`+n]=[t*.2,1.12,b.special.max],O[`I`+n]=[t*.15,1.4,b.special.max]}var k=Object.fromEntries(Object.entries(O).map(([e,[t,n,r]])=>[e,Array.from({length:r},(e,r)=>Math.round(t*n**r))])),A=[1,2,3,15,60,80,200,0],j=[800,4e3,26e3,165e3,98e4,65e5,26e6],ee=[0,0,0,0,85e3,11e4,82e4,36e5],M=Object.fromEntries(Object.entries(k).map(([e,t])=>{let n=Number(e[1])-1,r=Number.isInteger(n)?j[n]/x[n]:{workshop:8,train:.75,speed:1.4,capacity:1.2,turn:1.2,shop:1.25,settle:1.3}[e]??1;return[e,t.map(e=>Math.round(e*r))]})),N=b.roads.map((e,t)=>({...e,Gm:C[t],terminal:w[t]})),te=b.catalog[7].map((e,t)=>({...e,price:x[t]}));function ne(e,t){let n=F(t).seats;return n+Math.round(n*(e.lv[`A`+t[1]]||0)/20)}function re(e){let t=0n;for(let n=1;n<=7;n++){let r=`D`+n;if(Object.hasOwn(e.lv,r)){for(let n of b.cost[r].slice(0,e.lv[r]))t+=BigInt(n);delete e.lv[r]}}let n=BigInt(e.spent);return t>n&&(t=n),e.spent=String(n-t),e.cash=String(BigInt(e.cash)+t),t}var P=!1;function ie(e,t=20){P=e,N[0].width=e?t:b.roads[0].width}var ae=e=>e.slice(1)-1,F=e=>te[ae(e)],oe=e=>N[ae(e)],se=e=>Math.round(e/2.5)*2.5,I=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),L=(e,t)=>({x:e,z:t}),R=(e,t,n)=>L(e.x+(t.x-e.x)*n,e.z+(t.z-e.z)*n),ce=[1,2,2,4,2,.25,2,0],le=e=>ae(e)<4?3:6;function z(e){if(e.parcel&&e.k[0]!==`T`){let t=40*(e.k[0]===`R`?ce[ae(e.k)]:le(e.k));return[t,t]}let[t,n]=e.k[0]==`R`?[oe(e.k).width,oe(e.k).width]:e.k[0]==`T`?[15,15]:[F(e.k).width,F(e.k).depth];return e.r%2?[n,t]:[t,n]}var B=e=>{let t=Math.sin(e*391.77)*87123.456;return t-Math.floor(t)};function ue(e){if(e.parcel&&/^[HWC]/.test(e.k)){let t=+e.k[1];return s(t,`HWC`.indexOf(e.k[0]),e.look??0,F(e.k).seats)*(1+(B(e.seed+17)-.5)*(t>=5?.22:.08))}return e.k[0]==`T`?10:F(e.k).height*(1+(B(e.seed)-.5)*[.1,.1,.16,.2,.24,.3,.3][ae(e.k)])}function de(e){return e<0&&(e=-e-2),L(440+B(e)*180,-580-B(e+1)*100)}function fe(e,t){let n=e+B(t+267)*6.28;return Math.min(.985,.832+.081*Math.sin(3*n+.32)+.057*Math.cos(5*n-.54)+.038*Math.sin(8*n+.48)+.022*Math.sin(17*n)+.013*Math.cos(29*n)+.008*Math.sin(58*n))}var pe=e=>e.terrain===4?-1:e.terrain===3?-3000002-e.seed:e.terrain===2?-e.seed-2:e.seed,me=[[-570,495,286,43,19],[-97,585,114,37,14],[410,565,222,52,23],[905,1180,235,53,26],[1450,1080,135,36,18],[-1500,795,176,59,21]],he=new Map;function ge(e){if(e>-3000002)return me;let t=he.get(e);if(t)return t;t=[];for(let n=0;n<5;n++){let r=B(e+n)*6.28;for(let e=-5;e<=5;e++){if(e===n-2)continue;let i=18+8*Math.cos(e+r),a=Math.sin(r+e*.6)*114,o=[e*129,-1700+a,1760+a,e*152+340,e*184-480][n],s=[670+a,e*154-610,e*140-950,-1580+a,1860+a][n];t.push([o,s,n===1||n===2?66:105,n===1||n===2?110:66,i])}}return he.size>=10&&he.clear(),he.set(e,t),t}function _e(e,t){if(t<=-3000002){let n=B(t)*6.28,r=t%2==0?1:-1,i=r===1?de(t).z:-4800,a=Math.max(0,Math.min(1,(e-i)/410)),o=r*Math.max(550,950+Math.sin(e*.0031+n)*255+105*Math.sin(e*.007+n)+120*Math.sin(e*.001))*a+de(t).x*(1-a),s=(74+22*Math.sin(e*.008+n)+13*Math.cos(e*.014))*Math.max(0,Math.min(1,(e-i)/90,(4800-e)/120));return[o-s,o+s]}let n=t%2==0,r=n?de(t).z:-520,i=Math.max(0,Math.min(1,(e-r)/360)),a=n?de(t).x+720*i*i*(3-2*i)+95*Math.sin((e+300)*.006):-1230+115*Math.sin(e*.005+t)+48*Math.sin(e*.011),o=(48+14*Math.sin(e*.013+t)+7*Math.sin(e*.026))*Math.sqrt(Math.max(0,Math.min(1,(e-r)/105,(1890-e)/120)));return[a-o,a+o]}var V=NaN,ve=new Map;function ye(e,t){if(e!==V){V=e,ve.clear();for(let t of ge(e)){let[e,n,r,i]=t;for(let a=Math.floor((e-r)/240);a<=Math.floor((e+r)/240);a++)for(let e=Math.floor((n-i)/240);e<=Math.floor((n+i)/240);e++){let n=a*1e5+e;ve.has(n)||ve.set(n,[]),ve.get(n).push(t)}}}return ve.get(Math.floor(t.x/240)*1e5+Math.floor(t.z/240))??[]}function be(e,t){if(t===-1)return v(e)?1:y(e)?2:0;if(t<=-3000002&&Math.abs(e.x)<290&&Math.abs(e.z)<245)return 0;let n=de(t);if(t<0){if(e.x>n.x-295&&e.x<n.x+295&&Math.abs(e.z-n.z)<320){let r=(e.x-n.x)/295,i=(e.z-n.z)/320;if(Math.hypot(r,i)<fe(Math.atan2(i,r),t))return 1}if(Math.abs(e.x+780)<220&&Math.hypot(e.x+780,e.z+620+B(t)*130)<220)return 2;if(t<=-3000002?Math.abs(e.x)>295&&Math.abs(e.x)<1650:(t%2==0?e.x>200:e.x<-1020)&&e.z<1890){let[n,r]=_e(e.z,t);if(e.x>n&&e.x<r)return 1}for(let[n,r,i,a]of ye(t,e))if(Math.abs(e.z-r)<a&&((e.x-n)/i)**2+((e.z-r)/a)**2<1)return 2;return 0}return Math.hypot((e.x-n.x)/295,(e.z-n.z)/320)<1?1:Math.hypot(e.x+780,e.z+620+B(t)*130)<220?2:0}function H(e=`Vesper`,t=7,n=0){return Se(e,t,n,!1)}function xe(e=`Vesper`,t=7,n=0){return Se(e,t,n,!0)}function Se(e,t,n,r){let i=[];function a(e,n,r,a){let o=i.length+1;i.push({k:e,x:n,z:r,id:o,r:0,seed:t+o,...a?{b:a,mm:I(L(n,r),a)*1e3,layer:0}:{}})}if(r){let e=72.5+N[0].width/2;a(`H1`,e,0),a(`H1`,-e,0),a(`W1`,0,-e),a(`C1`,0,e);let t=37.5;a(`R1`,-37.5,t,L(t,t)),a(`R1`,t,t,L(t,-37.5)),a(`R1`,t,-37.5,L(-37.5,-37.5)),a(`R1`,-37.5,-37.5,L(-37.5,t))}else{let e=-35-N[0].width/2;a(`H1`,-105,e),a(`H1`,35,e),a(`W1`,-35,e),a(`C1`,105,e),a(`R1`,-210,0,L(210,0))}return{name:e,id:crypto.randomUUID(),seed:t,terrain:1,last:n,play:!0,cash:String(b.seedCash),earned:`0`,spent:`0`,frac:0,age:0,peak:40,high:0,milestones:{},bounds:[-2e3,-2e3,2e3,2e3],next:i.length+1,items:i,cuts:[],stock:{R1:r?1e5:5e5},lv:{},pop:{1:20,2:20},waiting:0,views:[{name:`Hello, World.`,time:n,x:r?37.5:0,z:r?37.5:0,h:1.7,yaw:0,pitch:8,fov:64}],cam:{x:0,z:0,h:330,yaw:32,pitch:39,fov:55},tool:`H1`}}function Ce(e,t,n){let r=H(e,t,n);r.terrain=3,r.urban=!0,r.bounds=[-400,-400,400,400],r.estate={base:[...r.bounds],extra:[]},r.cam.h=485,r.views.push({name:`First Avenue`,time:n,x:-326,z:18,yaw:78,pitch:5,h:7,fov:62});for(let e of r.items)e.parcel=!0,e.b?Object.assign(e,{k:`R3`,x:-360,b:L(360,0),mm:72e4}):(e.x=e.x/35*60,e.z=-100);return r.items[0].look=17,r.items[1].look=18,r.stock={R1:48e4,R3:48e4},r}function we(e,t,n,r=!0){let i=Ce(e,t,n);return i.terrain=4,i.bounds=[...u],i.estate={base:[...u],extra:[]},i.views.push({name:r?`南東の湖畔`:`Southeast lake`,time:n,x:12900,z:16750,h:235,yaw:6,pitch:-3,fov:63},{name:r?`西の分流`:`Western fork`,time:n,x:-9700,z:6790,h:410,yaw:-34,pitch:-14,fov:62},{name:r?`北西の中洲`:`Northwest island`,time:n,x:-10900,z:-9850,h:580,yaw:-20,pitch:-6,fov:62}),i}var Te=1e7;function Ee(e,t){e.last=Math.max(e.last,t-3e4)}var et=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function tt(e,t){let n=t.b,r=n.x-t.x,i=n.z-t.z;return et(((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i))}function nt(e,t){let[n,r]=z(t);return t.b?I(e,R(t,t.b,tt(e,t)))-n/2:Math.hypot(Math.max(0,Math.abs(e.x-t.x)-n/2),Math.max(0,Math.abs(e.z-t.z)-r/2))}function rt(e,[t,n,r,i]){let a=0,o=1;for(let[s,c,l,u]of[[e.x,e.b.x,t,r],[e.z,e.b.z,n,i]]){if(s===c){if(s<l||s>u)return;continue}let e=(l-s)/(c-s),t=(u-s)/(c-s);a=Math.max(a,Math.min(e,t)),o=Math.min(o,Math.max(e,t))}if(a<=o)return[a,o]}function it(e,t){let[n,r]=z(t),[i]=z(e),a=n/2,o=r/2,s=[L(t.x-a,t.z-o),L(t.x+a,t.z-o),L(t.x-a,t.z+o),L(t.x+a,t.z+o)];return{u:tt(t,e),g:rt(e,[t.x-a+1e-4,t.z-o+1e-4,t.x+a-1e-4,t.z+o-1e-4])?-1:Math.min(nt(e,t),nt(e.b,t),...s.map(t=>I(t,R(e,e.b,tt(t,e)))))-i/2}}function at(e,t){let n=e.b.x-e.x,r=e.b.z-e.z,i=t.b.x-t.x,a=t.b.z-t.z,o=n*a-i*r,s=t.x-e.x,c=t.z-e.z;if(!o)return;let l=(s*a-c*i)/o,u=(s*r-c*n)/o;if(l>=0&&l<=1&&u>=0&&u<=1)return[l,u]}var ot=(e,t)=>Math.min(e,t)+`/`+Math.max(e,t);function st(e,t=0){let[n,r]=z(e),i=e.b||e;return[Math.min(e.x,i.x)-n/2-t,Math.min(e.z,i.z)-r/2-t,Math.max(e.x,i.x)+n/2+t,Math.max(e.z,i.z)+r/2+t]}var ct=class{base;excluded;cells=new Map;constructor(e=[],t,n){this.base=t,this.excluded=n,e.forEach(e=>this.add(e))}keys([e,t,n,r]){let i=[];for(let a=Math.floor(e/128);a<=Math.floor(n/128);a++)for(let e=Math.floor(t/128);e<=Math.floor(r/128);e++)i.push(a*65536+e);return i}covered(e,t=0){if(!e.b||I(e,e.b)<500)return this.keys(st(e,t));let n=new Set,r=e.k===`R8`?1:Math.ceil(I(e,e.b)/128);for(let i=0;i<=r;i++){let a=R(e,e.b,i/r),o=e.k===`R8`?a:R(e,e.b,Math.min(1,(i+1)/r));for(let r of this.keys(st({...e,...a,b:o},t)))n.add(r)}return n}add(e){for(let t of this.covered(e)){let n=this.cells.get(t);n||this.cells.set(t,n=[]),n.push(e)}}remove(e){for(let t of this.covered(e)){let n=this.cells.get(t);if(!n)continue;let r=n.indexOf(e);r>=0&&n.splice(r,1),n.length||this.cells.delete(t)}}visible(e,t,n){if(t>6e3||n.length<1024)return n;let r=new Set;for(let n of this.keys([e.x-t,e.z-t,e.x+t,e.z+t]))for(let e of this.cells.get(n)||[])r.add(e);return Array.from(r)}around(e,t=3){let n=this.base?.around(e,t)??new Set;if(this.excluded?.size)for(let e of n)this.excluded.has(e.id)&&n.delete(e);for(let r of this.covered(e,t))this.cells.get(r)?.forEach(e=>n.add(e));return n}};function lt(e,t,n){if(!e.layer||!e.b)return 0;if(e.mm===Math.round(I(e,e.b)*1e3))return e.layer;let r=be(R(e,e.b,t),n);return r===1?1:r===2?-1:0}function ut(e,t,n){if(!e.b){if(!t.b)return;let r=ut(t,e,n);return r&&[r[1],r[0]]}let r=ae(e.k);if(!t.b){if(r>=4&&(t.k[0]!==`T`||ae(t.k)!==r))return;let{g:i,u:a}=it(e,t);if(i>2.50001)return;if(r===7){let n=a<.5?0:1;return I(e,e.b)<12800||I(t,n?e.b:e)>8?void 0:[n,0]}if(lt(e,a,n))return;if(t.k[0]!==`T`&&i>0&&(a===0||a===1)){let[n,r]=z(t),i=a?e.b:e;if(Math.abs(i.x-t.x)>n/2&&Math.abs(i.z-t.z)>r/2)return}return[a,0]}let i=ae(t.k);if(r===7||i===7||(r>=4||i>=4)&&r!==i)return;if(e.curve&&t.curve&&e.stroke!==void 0&&e.stroke===t.stroke)return I(e.b,t)<.001?[1,0]:I(e,t.b)<.001?[0,1]:void 0;let a=at(e,t);if(!a){let n=(z(e)[0]+z(t)[0])/2+1e-6;for(let r of[0,1]){let i=r?e.b:e,o=r?t.b:t;for(let[s,c]of[[r,tt(i,t)],[tt(o,e),r]]){let r=I(R(e,e.b,s),R(t,t.b,c));r<n&&(n=r,a=[s,c])}}}if(!a)return;let[o,s]=a;if(!(lt(e,o,n)!==lt(t,s,n)&&(o!==0&&o!==1||s!==0&&s!==1||I(o?e.b:e,s?t.b:t)>.01)))return[o,s]}function dt(e,t=new ct(e.items)){let n=ft(e,t);for(;;){let e=n.next();if(e.done)return e.value}}function*ft(e,t){let n=new Set(e.cuts),r=new Map,i=[],a=new Map,o=new Map,s=()=>i.push([])-1;function c(e,t){let n=r.get(e);n||r.set(e,n=[]);let i=n.find(e=>Math.abs(e[0]-t)<1e-7);if(i)return i[1];let a=s();return n.push([t,a]),a}function l(e,t,n=0,r=0,a=-1,o=0,s=1){e!=t&&(i[e].push({a:e,b:t,id:n,l:r,k:a,from:o,to:s}),i[t].push({a:t,b:e,id:n,l:r,k:a,from:s,to:o}))}let u=new Map;for(let r of e.items)if(r.b){ae(r.k);for(let i of t.around(r)){if(r===i||n.has(ot(r.id,i.id))||i.b&&i.id<r.id)continue;let t=ut(r,i,pe(e));if(!t)continue;let[d,f]=t;if(i.b)l(c(r,d),c(i,f));else{let e=c(r,d);if(i.k[0]==`T`)u.has(i)||u.set(i,s()),l(e,u.get(i));else if(i.k[0]==`H`){let t=a.get(i)||[];t.push(e),a.set(i,t)}else{let t=o.get(e)||[];t.push(i),o.set(e,t)}}}}for(let[e,t]of r){t.sort((e,t)=>e[0]-t[0]);for(let n=1;n<t.length;n++)l(t[n-1][1],t[n][1],e.id,(t[n][0]-t[n-1][0])*I(e,e.b),ae(e.k),t[n-1][0],t[n][0])}let d=new Map,f=0;for(let[t,n]of a){f++%128==0&&(yield(f-1)/a.size);let r=[];for(let a of new Set(n)){let n=new Set;for(let s=0;s<(F(t.k).seats*.23>40?2:1);s++){let c=r.length,l=[a].map(e=>({n:e,t:0,cost:0,path:[],k:-1})),u=new Set,d=new Set,f=0,p=0;for(;l.length;){l.sort((e,t)=>t.cost-e.cost);let{n:t,t:a,cost:c,path:m,k:h}=l.pop();if(!u.has(t)){u.add(t);for(let e of o.get(t)||[])d.has(e)||(d.add(e),r.push({to:e,edges:m,free:a}),e.k[0]==`W`?f++:p++);if(f>=8&&p>=8)break;for(let r of i[t])if(!u.has(r.b)){let t=oe(`R`+(r.k+1)),i=t?(t.kph?r.l/t.kph/1e3:0)+(h===r.k?0:t.wait/(h<0?1:1+(e.lv.relay||0)*.1)):0;l.push({n:r.b,t:a+i,cost:c+i*(s&&n.has(pt(r))?6:1),path:t?[...m,r]:m,k:t?r.k:h})}}}if(s||F(t.k).seats*.23<=40)break;for(let e of r.slice(c))for(let t of e.edges)n.add(pt(t));if(!n.size)break}}r.sort((e,t)=>e.free-t.free),r.length&&d.set(t,r.filter((e,t)=>!r.slice(0,t).some(t=>t.to===e.to&&(e.free>t.free*3||e.edges.length===t.edges.length&&e.edges.every((e,n)=>pt(t.edges[n])===pt(e))))))}return d}var pt=e=>e.key??=e.id+`@`+ot(e.a,e.b),mt=class{grid;routes;totals={};ids;count(e,t){this.totals[e.k]=(this.totals[e.k]||0)+t*(e.mm||1)}constructor(e,t){this.grid=t?.grid??new ct(e.items);for(let t of e.items)this.count(t,1);this.routes=t?.routes??dt(e,this.grid),this.ids=new Map(e.items.map(e=>[e.id,e]))}patch(e,t,n){for(let e of t.remove){let t=this.ids.get(e.id);this.count(t,-1),this.grid.remove(t),this.routes.delete(t),this.ids.delete(e.id)}for(let e of t.add)this.count(e,1),this.grid.add(e),this.ids.set(e.id,e);let r=[...t.remove,...t.add,...n];for(let e of t.cuts)for(let t of e.split(`/`)){let e=this.ids.get(+t);e&&r.push(e)}let i=this.connected(r),a=e.items.filter(e=>i.has(e)),o=dt({...e,items:a});for(let e of a)this.routes.delete(e);for(let[e,t]of o)this.routes.set(e,t);return{seen:i,patch:o}}connected(e){let t=e.slice(),n=new Set(t);for(;t.length;){let e=t.pop(),[r,i,a,o]=st(e,3);for(let s of this.grid.around(e)){if(n.has(s))continue;let[e,c,l,u]=st(s);e>a||c>o||l<r||u<i||(n.add(s),t.push(s))}}return n}};function ht(e,t,n,r,i){if(n===`R8`)return e;let a=e,o=r+1e-5;for(let s of t.keys([e.x-r-18,e.z-r-18,e.x+r+18,e.z+r+18]))for(let c of t.cells.get(s)||[]){if(!c.b||c.k===`R8`||c.k!==n&&(ae(n)>=4||ae(c.k)>=4))continue;let t=[c,c.b,R(c,c.b,tt(e,c))];for(let n of t){let t=Math.round(n.x/2.5)*2.5,s=Math.round(n.z/2.5)*2.5;if(i&&((t-i.x)*(e.z-i.z)!==(s-i.z)*(e.x-i.x)||I(i,{x:t,z:s})<2.5))continue;let l=I(e,{x:t,z:s}),u=(n===c||n===c.b)&&l<=r?l-r-.1:l;u<o&&(o=u,a=L(t,s))}}return a}var gt=3200,_t=e=>Math.min(2e6,Math.max(7200,e[2]-e[0],e[3]-e[1])*1.5),vt=(e,t)=>et((e+95)*Math.exp(t/174)-95,1,gt),yt=(e,t)=>Math.atan2(t.z-e.z,t.x-e.x),bt=class{axis;start;centre;radius;lastAngle;radians=0;constructor(e,t,n){this.start={...n},this.centre=R(e,t,.5),this.radius=Math.max(1,I(e,t)),this.lastAngle=yt(e,t)}apply(e,t,n,r,i,a,o,s){let c=Math.max(1,I(e,t)),l=R(e,t,.5),u=l.x-this.centre.x,d=l.z-this.centre.z,f=yt(e,t),p=f-this.lastAngle;if(this.radians+=Math.atan2(Math.sin(p),Math.cos(p)),this.lastAngle=f,!this.axis){let e=Math.abs(c-this.radius),t=i?0:Math.abs(this.radians)*Math.min(210,this.radius),n=i?Math.hypot(u,d):Math.abs(d);if(Math.max(e,t,n)<9)return!1;this.axis=e>=t&&e>=n?`zoom`:t>=n?`turn`:i?`pan`:`tilt`}let m=this.start;switch(this.axis){case`zoom`:r?n.fov=et(m.fov*this.radius/c,22,96):n.h=et(m.h*this.radius/c,24,_t(o));break;case`turn`:n.yaw=m.yaw-this.radians*180/Math.PI;break;case`tilt`:{let e=a?-d:d;r?n.h=vt(m.h,e):n.pitch=et(m.pitch-e*.34,2,90);break}case`pan`:{let e=s(this.centre),t=s(l);n.x=et(m.x+e.x-t.x,o[0],o[2]),n.z=et(m.z+e.z-t.z,o[1],o[3])}}return!0}};function xt(e,t,n,r,i){n&&(e.h=vt(e.h,n*r*240));let a=e.yaw*Math.PI/180,o=Math.sin(a),s=Math.cos(a),c=Math.min(2100,130+e.h*1.9)*r;e.x=et(e.x+(t.x*s-t.z*o)*c,i[0],i[2]),e.z=et(e.z+(t.x*o+t.z*s)*c,i[1],i[3])}var St=()=>Math.max(innerWidth,innerHeight),Ct=()=>Math.min(innerWidth,innerHeight),wt=(e,t)=>innerWidth<innerHeight?{x:t,z:innerWidth-e}:{x:e,z:t},Tt=e=>wt(e.clientX,e.clientY),Et=1e3,en=1001,tn=1002,nn=1003,rn=1004,an=1005,on=1006,sn=1007,cn=1008,ln=1009,un=1010,dn=1011,fn=1012,pn=1013,mn=1014,hn=1015,gn=1016,_n=1017,vn=1018,yn=1020,bn=35902,xn=35899,Sn=1021,Cn=1022,wn=1023,Tn=1026,En=1027,er=1028,tr=1029,nr=1030,rr=1031,ir=1033,ar=33776,or=33777,sr=33778,cr=33779,lr=35840,ur=35841,dr=35842,fr=35843,pr=36196,mr=37492,hr=37496,gr=37488,_r=37489,vr=37490,yr=37491,br=37808,xr=37809,Sr=37810,Cr=37811,wr=37812,Tr=37813,Er=37814,ei=37815,ti=37816,ni=37817,ri=37818,ii=37819,ai=37820,oi=37821,si=36492,ci=36494,li=36495,ui=36283,di=36284,fi=36285,pi=36286,mi=2300,hi=2301,gi=2302,_i=2303,vi=2400,yi=2401,bi=2402,xi=3200,Si=`srgb`,Ci=`srgb-linear`,wi=`linear`,Ti=`srgb`,Ei=7680,ea=35044,ta=2e3;function na(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ra(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ia(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function aa(){let e=ia(`canvas`);return e.style.display=`block`,e}var oa={};function sa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ca(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function la(...e){e=ca(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ua(...e){e=ca(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function da(...e){let t=e.join(` `);t in oa||(oa[t]=!0,la(...e))}function fa(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pa={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ma=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ha=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ga=Math.PI/180,_a=180/Math.PI;function va(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ha[e&255]+ha[e>>8&255]+ha[e>>16&255]+ha[e>>24&255]+`-`+ha[t&255]+ha[t>>8&255]+`-`+ha[t>>16&15|64]+ha[t>>24&255]+`-`+ha[n&63|128]+ha[n>>8&255]+`-`+ha[n>>16&255]+ha[n>>24&255]+ha[r&255]+ha[r>>8&255]+ha[r>>16&255]+ha[r>>24&255]).toLowerCase()}function ya(e,t,n){return Math.max(t,Math.min(n,e))}function ba(e,t){return(e%t+t)%t}function xa(e,t,n){return(1-n)*e+n*t}function Sa(e){return 2**Math.floor(Math.log2(e))}function Ca(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function wa(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ca(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ta(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ca(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ea=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ya(this.x,e.x,t.x),this.y=ya(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ya(this.x,e,t),this.y=ya(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ya(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ya(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},eo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:la(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ya(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(no.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(no.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ya(this.x,e.x,t.x),this.y=ya(this.y,e.y,t.y),this.z=ya(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ya(this.x,e,t),this.y=ya(this.y,e,t),this.z=ya(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ya(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ya(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new U,no=new eo,ro=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return da(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(io.makeScale(e,t)),this}rotate(e){return da(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(io.makeRotation(-e)),this}translate(e,t){return da(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},io=new ro,ao=new ro().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oo=new ro().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),so=function(){let e={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=co(e.r),e.g=co(e.g),e.b=co(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=lo(e.r),e.g=lo(e.g),e.b=lo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?wi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ci]:{primaries:t,whitePoint:r,transfer:wi,toXYZ:ao,fromXYZ:oo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:t,whitePoint:r,transfer:Ti,toXYZ:ao,fromXYZ:oo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),e}();function co(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function lo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var uo,fo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{uo===void 0&&(uo=ia(`canvas`)),uo.width=e.width,uo.height=e.height;let t=uo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=uo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ia(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=co(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(co(t[e]/255)*255):t[e]=co(t[e]);return{data:t,width:e.width,height:e.height}}return la(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},po=0,mo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=va(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ho(r[t].image)):e.push(ho(r[t]))}else e=ho(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ho(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(la(`Texture: Unable to serialize Texture.`),{})}var go=0,_o=new U,vo=class e extends ma{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=en,i=en,a=on,o=cn,s=wn,c=ln,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=va(),this.name=``,this.source=new mo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Ea(0,0),this.repeat=new Ea(1,1),this.center=new Ea(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ro,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_o).x}get height(){return this.source.getSize(_o).y}get depth(){return this.source.getSize(_o).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){la(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?la(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Et:e.x-=Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case tn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Et:e.y-=Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case tn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vo.DEFAULT_IMAGE=null,vo.DEFAULT_MAPPING=300,vo.DEFAULT_ANISOTROPY=1;var yo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ya(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ya(this.x,e.x,t.x),this.y=ya(this.y,e.y,t.y),this.z=ya(this.z,e.z,t.z),this.w=ya(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ya(this.x,e,t),this.y=ya(this.y,e,t),this.z=ya(this.z,e,t),this.w=ya(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ya(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends ma{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yo(0,0,e,t),this.scissorTest=!1,this.viewport=new yo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new vo({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=class extends bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends vo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Co=class extends vo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wo=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/To.setFromMatrixColumn(e,0).length(),i=1/To.setFromMatrixColumn(e,1).length(),a=1/To.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(es,e,ts)}lookAt(e,t,n){let r=this.elements;return is.subVectors(e,t),is.lengthSq()===0&&(is.z=1),is.normalize(),ns.crossVectors(n,is),ns.lengthSq()===0&&(Math.abs(n.z)===1?is.x+=1e-4:is.z+=1e-4,is.normalize(),ns.crossVectors(n,is)),ns.normalize(),rs.crossVectors(is,ns),r[0]=ns.x,r[4]=rs.x,r[8]=is.x,r[1]=ns.y,r[5]=rs.y,r[9]=is.y,r[2]=ns.z,r[6]=rs.z,r[10]=is.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=To.set(r[0],r[1],r[2]).length(),o=To.set(r[4],r[5],r[6]).length(),s=To.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Eo.copy(this);let c=1/a,l=1/o,u=1/s;return Eo.elements[0]*=c,Eo.elements[1]*=c,Eo.elements[2]*=c,Eo.elements[4]*=l,Eo.elements[5]*=l,Eo.elements[6]*=l,Eo.elements[8]*=u,Eo.elements[9]*=u,Eo.elements[10]*=u,t.setFromRotationMatrix(Eo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ta,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ta,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},To=new U,Eo=new wo,es=new U(0,0,0),ts=new U(1,1,1),ns=new U,rs=new U,is=new U,as=new wo,os=new eo,ss=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ya(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ya(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ya(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ya(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ya(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ya(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:la(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return as.makeRotationFromQuaternion(e),this.setFromRotationMatrix(as,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return os.setFromEuler(this),this.setFromQuaternion(os,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER=`XYZ`;var cs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ls=0,us=new U,ds=new eo,fs=new wo,ps=new U,ms=new U,hs=new U,gs=new eo,_s=new U(1,0,0),vs=new U(0,1,0),ys=new U(0,0,1),bs={type:`added`},xs={type:`removed`},Ss={type:`childadded`,child:null},Cs={type:`childremoved`,child:null},ws=!0,Ts=!0,Es=class e extends ma{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=va(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new ss,r=new eo,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wo},normalMatrix:{value:new ro}}),this.matrix=new wo,this.matrixWorld=new wo,this.matrixAutoUpdate=ws,this.matrixWorldAutoUpdate=Ts,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(_s,e)}rotateY(e){return this.rotateOnAxis(vs,e)}rotateZ(e){return this.rotateOnAxis(ys,e)}translateOnAxis(e,t){return us.copy(e).applyQuaternion(this.quaternion),this.position.add(us.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_s,e)}translateY(e){return this.translateOnAxis(vs,e)}translateZ(e){return this.translateOnAxis(ys,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ps.copy(e):ps.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ms,ps,this.up):fs.lookAt(ps,ms,this.up),this.quaternion.setFromRotationMatrix(fs),r&&(fs.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(fs),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(ua(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bs),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):ua(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xs),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bs),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,hs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,gs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return da(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ws}static set DEFAULT_MATRIX_AUTO_UPDATE(e){da(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ws=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return da(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ts}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){da(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ts=e}};Es.DEFAULT_UP=new U(0,1,0);var ec=class extends Es{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tc={type:`move`},nc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ec,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ec,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ec,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ec;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ic={h:0,s:0,l:0},ac={h:0,s:0,l:0};function oc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var sc=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,so.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=so.workingColorSpace){return this.r=e,this.g=t,this.b=n,so.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=so.workingColorSpace){if(e=ba(e,1),t=ya(t,0,1),n=ya(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oc(i,r,e+1/3),this.g=oc(i,r,e),this.b=oc(i,r,e-1/3)}return so.colorSpaceToWorking(this,r),this}setStyle(e,t=Si){function n(t){t!==void 0&&parseFloat(t)<1&&la(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:la(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);la(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Si){let n=rc[e.toLowerCase()];return n===void 0?la(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return so.workingToColorSpace(cc.copy(this),e),Math.round(ya(cc.r*255,0,255))*65536+Math.round(ya(cc.g*255,0,255))*256+Math.round(ya(cc.b*255,0,255))}getHexString(e=Si){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=so.workingColorSpace){so.workingToColorSpace(cc.copy(this),t);let n=cc.r,r=cc.g,i=cc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=so.workingColorSpace){return so.workingToColorSpace(cc.copy(this),t),e.r=cc.r,e.g=cc.g,e.b=cc.b,e}getStyle(e=Si){so.workingToColorSpace(cc.copy(this),e);let t=cc.r,n=cc.g,r=cc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ic),this.setHSL(ic.h+e,ic.s+t,ic.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ic),e.getHSL(ac),ic.s===0&&(ic.h=ac.h),ac.s===0&&(ac.h=ic.h);let n=xa(ic.h,ac.h,t),r=xa(ic.s,ac.s,t),i=xa(ic.l,ac.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cc=new sc;sc.NAMES=rc;var lc=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new sc(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},uc=class extends Es{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dc=new U,fc=new U,pc=new U,mc=new U,hc=new U,gc=new U,_c=new U,vc=new U,yc=new U,bc=new U,xc=new yo,Sc=new yo,Cc=new yo,wc=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dc.subVectors(e,t),r.cross(dc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){dc.subVectors(r,t),fc.subVectors(n,t),pc.subVectors(e,t);let a=dc.dot(dc),o=dc.dot(fc),s=dc.dot(pc),c=fc.dot(fc),l=fc.dot(pc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mc)!==null&&mc.x>=0&&mc.y>=0&&mc.x+mc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mc.x),s.addScaledVector(a,mc.y),s.addScaledVector(o,mc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xc.setScalar(0),Sc.setScalar(0),Cc.setScalar(0),xc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xc,i.x),a.addScaledVector(Sc,i.y),a.addScaledVector(Cc,i.z),a}static isFrontFacing(e,t,n,r){return dc.subVectors(n,t),fc.subVectors(e,t),dc.cross(fc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dc.subVectors(this.c,this.b),fc.subVectors(this.a,this.b),dc.cross(fc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hc.subVectors(r,n),gc.subVectors(i,n),vc.subVectors(e,n);let s=hc.dot(vc),c=gc.dot(vc);if(s<=0&&c<=0)return t.copy(n);yc.subVectors(e,r);let l=hc.dot(yc),u=gc.dot(yc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hc,a);bc.subVectors(e,i);let f=hc.dot(bc),p=gc.dot(bc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _c.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_c,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hc,a).addScaledVector(gc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tc=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(el.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(el.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=el.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,el):el.fromBufferAttribute(r,t),el.applyMatrix4(e.matrixWorld),this.expandByPoint(el);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,el),el.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cl),ll.subVectors(this.max,cl),nl.subVectors(e.a,cl),rl.subVectors(e.b,cl),il.subVectors(e.c,cl),!pl(fl,nl,rl,il,ll)))return!1;al.subVectors(rl,nl),ol.subVectors(il,rl),sl.subVectors(nl,il);let t=[0,-al.z,al.y,0,-ol.z,ol.y,0,-sl.z,sl.y,al.z,0,-al.x,ol.z,0,-ol.x,sl.z,0,-sl.x,-al.y,al.x,0,-ol.y,ol.x,0,-sl.y,sl.x,0];return pl(t,nl,rl,il,ll)?(ul.crossVectors(al,ol),t=[ul.x,ul.y,ul.z],pl(t,nl,rl,il,ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,el).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(el).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ec[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ec[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ec[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ec[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ec[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ec[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ec[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ec[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ec)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ec=[new U,new U,new U,new U,new U,new U,new U,new U],el=new U,tl=new Tc,nl=new U,rl=new U,il=new U,al=new U,ol=new U,sl=new U,cl=new U,ll=new U,ul=new U,dl=new U,fl=[1,0,0,0,1,0,0,0,1];function pl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dl.fromArray(e,a);let o=i.x*Math.abs(dl.x)+i.y*Math.abs(dl.y)+i.z*Math.abs(dl.z),s=t.dot(dl),c=n.dot(dl),l=r.dot(dl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ml=new U,hl=new Ea,gl=0,_l=class extends ma{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ea,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e===void 0?void 0:Ca(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix4(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyNormalMatrix(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.transformDirection(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wa(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ta(e,this.array):Math.round(e*t)}},vl=class extends _l{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yl=class extends _l{constructor(e,t,n){super(new Uint32Array(e),t,n)}},bl=class extends _l{constructor(e,t,n){super(new Float32Array(e),t,n)}},xl=new Tc,Sl=new U,Cl=new U,wl=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sl.subVectors(e,this.center);let t=Sl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Sl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sl.copy(e.center).add(Cl)),this.expandByPoint(Sl.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tl=0,El=new wo,eu=new Es,tu=new U,nu=new Tc,ru=new Tc,iu=new U,au=new U,ou=new U,su=class e extends ma{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=va(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(na(e)?yl:vl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ro().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return El.makeRotationFromQuaternion(e),this.applyMatrix4(El),this}rotateX(e){return El.makeRotationX(e),this.applyMatrix4(El),this}rotateY(e){return El.makeRotationY(e),this.applyMatrix4(El),this}rotateZ(e){return El.makeRotationZ(e),this.applyMatrix4(El),this}translate(e,t,n){return El.makeTranslation(e,t,n),this.applyMatrix4(El),this}scale(e,t,n){return El.makeScale(e,t,n),this.applyMatrix4(El),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tu).negate(),this.translate(tu.x,tu.y,tu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new bl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&la(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ua(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nu.setFromBufferAttribute(n),this.morphTargetsRelative?(au.addVectors(this.boundingBox.min,nu.min),ou.addVectors(this.boundingBox.max,nu.max),this.boundingBox.expandByPoint(au),this.boundingBox.expandByPoint(ou)):(this.boundingBox.expandByPoint(nu.min),this.boundingBox.expandByPoint(nu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ua(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ua(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(nu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ru.setFromBufferAttribute(n),this.morphTargetsRelative?(au.addVectors(nu.min,ru.min),ou.addVectors(nu.max,ru.max),nu.expandByPoint(au),nu.expandByPoint(ou)):(nu.expandByPoint(ru.min),nu.expandByPoint(ru.max))}nu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)iu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(iu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)iu.fromBufferAttribute(a,t),o&&(tu.fromBufferAttribute(e,t),iu.add(tu)),r=Math.max(r,n.distanceToSquared(iu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ua(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ua(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _l(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new Ea,p=new Ea,m=new Ea,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _l(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)iu.fromBufferAttribute(e,t),iu.normalize(),e.setXYZ(t,iu.x,iu.y,iu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _l(a,r,i)}if(this.index===null)return la(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cu=new U,lu=new U,uu=new ro,du=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cu.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uu.getNormalMatrix(e),r=this.coplanarPoint(cu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fu=0,pu=class extends ma{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=va(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new sc(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){la(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?la(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new sc().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new du().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Ea().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ea().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},mu=new U,hu=new U,gu=new U,_u=new U,vu=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mu.copy(this.origin).addScaledVector(this.direction,t),mu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hu.copy(e).add(t).multiplyScalar(.5),gu.copy(t).sub(e).normalize(),_u.copy(this.origin).sub(hu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gu),o=_u.dot(this.direction),s=-_u.dot(gu),c=_u.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hu).addScaledVector(gu,d),f}intersectSphere(e,t){if(e.radius<0)return null;mu.subVectors(e.center,this.origin);let n=mu.dot(this.direction),r=mu.dot(mu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,P=E-te*D,ie=O-N*A,ae=k-te*A,F=j-N*M,oe=ee-te*M,se=F*ae-oe*ie,I=re*oe-P*F,L=ie*P-ae*re;if(r){if(se<0||I<0||L<0)return null}else if((se<0||I<0||L<0)&&(se>0||I>0||L>0))return null;let R=se+I+L;if(R===0)return null;let ce=ne*(se*D+I*A+L*M);return(R>0?ce<0:ce>0)?null:this.at(ce/R,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yu=class extends pu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new sc(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bu=new wo,xu=new vu,Su=new wl,Cu=new U,wu=new U,Tu=new U,Eu=new U,ed=new U,td=new U,nd=new U,rd=new Ea,id=new Ea,ad=new Ea,od=new yo,sd=new yo,cd=new U,ld=new U,ud=class extends Es{constructor(e=new su,t=new yu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(od.fromBufferAttribute(a[e],t),o?sd.addScaledVector(od,r):sd.addScaledVector(od.sub(n),r))}n.add(sd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Su.copy(n.boundingSphere),Su.applyMatrix4(i),xu.copy(e.ray).recast(e.near),Su.containsPoint(xu.origin)===!1&&(xu.intersectSphere(Su,Cu)===null||xu.origin.distanceToSquared(Cu)>(e.far-e.near)**2)||(bu.copy(i).invert(),xu.copy(e.ray).applyMatrix4(bu),(n.boundingBox===null||xu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ld.copy(s),ld.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ld);return c<n.near||c>n.far?null:{distance:c,point:ld.clone(),object:e}}function fd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,wu),e.getVertexAttribute(`position`,c,Tu),e.getVertexAttribute(`position`,l,Eu);let u=dd(e,t,n,r,wu,Tu,Eu,cd);if(u){let t=new U;wc.getBarycoord(cd,wu,Tu,Eu,t),i&&(e.getVertexAttribute(`uv`,s,rd),e.getVertexAttribute(`uv`,c,id),e.getVertexAttribute(`uv`,l,ad),u.uv=new Ea().addScaledVector(rd,t.x).addScaledVector(id,t.y).addScaledVector(ad,t.z)),a&&(e.getVertexAttribute(`uv1`,s,rd),e.getVertexAttribute(`uv1`,c,id),e.getVertexAttribute(`uv1`,l,ad),u.uv1=new Ea().addScaledVector(rd,t.x).addScaledVector(id,t.y).addScaledVector(ad,t.z)),o&&(e.getVertexAttribute(`normal`,s,ed),e.getVertexAttribute(`normal`,c,td),e.getVertexAttribute(`normal`,l,nd),u.normal=new U().addScaledVector(ed,t.x).addScaledVector(td,t.y).addScaledVector(nd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};wc.getNormal(wu,Tu,Eu,n.normal),u.face=n,u.barycoord=t}return u}var pd=class extends vo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=nn,l=nn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=class extends _l{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hd=new wo,gd=new wo,_d=[],vd=new Tc,yd=new wo,bd=new ud,xd=new wl,Sd=class extends ud{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new md(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,yd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hd),vd.copy(e.boundingBox).applyMatrix4(hd),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hd),xd.copy(e.boundingSphere).applyMatrix4(hd),this.boundingSphere.union(xd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bd.geometry=this.geometry,bd.material=this.material,bd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xd.copy(this.boundingSphere),xd.applyMatrix4(n),e.ray.intersectsSphere(xd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hd),gd.multiplyMatrices(n,hd),bd.matrixWorld=gd,bd.raycast(e,_d);for(let e=0,n=_d.length;e<n;e++){let n=_d[e];n.instanceId=i,n.object=this,t.push(n)}_d.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new md(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pd(new Float32Array(r*this.count),r,this.count,er,hn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cd=new wl,wd=new Ea(.5,.5),Td=new U,Ed=class{constructor(e=new du,t=new du,n=new du,r=new du,i=new du,a=new du){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ta,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cd)}intersectsSprite(e){return Cd.center.set(0,0,0),Cd.radius=.7071067811865476+wd.distanceTo(e.center),Cd.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Td.x=r.normal.x>0?e.max.x:e.min.x,Td.y=r.normal.y>0?e.max.y:e.min.y,Td.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Td)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new wo,tf=class e{constructor(){this.coordinateSystem=ta,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ed),n[e].setFromProjectionMatrix(ef,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ed),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nf=class extends vo{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rf=class extends vo{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},af=class extends vo{constructor(e,t,n=mn,r,i,a,o=nn,s=nn,c,l=Tn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},of=class extends af{constructor(e,t=mn,n=301,r,i,a=nn,o=nn,s,c=Tn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sf=class extends vo{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cf=class e extends su{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new bl(c,3)),this.setAttribute(`normal`,new bl(l,3)),this.setAttribute(`uv`,new bl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lf=class e extends su{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new Ea;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new bl(a,3)),this.setAttribute(`normal`,new bl(o,3)),this.setAttribute(`uv`,new bl(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function uf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=df(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=vf(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pf(a,o,n,s,c,l,0),o}function df(e,t,n,r,i){let a;if(i===hp(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=fp(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=fp(i/r|0,e[i],e[i+1],a);return a&&ip(a,a.next)&&(pp(a),a=a.next),a}function ff(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ip(n,n.next)||rp(n.prev,n,n.next)===0)){if(pp(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Cf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hf(e,r,i,a):mf(e))t.push(c.i,e.i,l.i),pp(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gf(ff(e),t),pf(e,t,n,r,i,a,2)):o===2&&_f(e,t,n,r,i,a):pf(ff(e),t,n,r,i,a,1);break}}}function mf(e){let t=e.prev,n=e,r=e.next;if(rp(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&tp(i,s,a,c,o,l,m.x,m.y)&&rp(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hf(e,t,n,r){let i=e.prev,a=e,o=e.next;if(rp(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Tf(p,m,t,n,r),v=Tf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tp(s,u,c,d,l,f,y.x,y.y)&&rp(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tp(s,u,c,d,l,f,b.x,b.y)&&rp(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tp(s,u,c,d,l,f,y.x,y.y)&&rp(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tp(s,u,c,d,l,f,b.x,b.y)&&rp(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ip(r,i)&&ap(r,n,n.next,i)&&lp(r,i)&&lp(i,r)&&(t.push(r.i,n.i,i.i),pp(n),pp(n.next),n=e=i),n=n.next}while(n!==e);return ff(n)}function _f(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&np(o,e)){let s=dp(o,e);o=ff(o,o.next),s=ff(s,s.next),pf(o,t,n,r,i,a,0),pf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vf(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=df(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ef(o))}i.sort(yf);for(let e=0;e<i.length;e++)n=bf(i[e],n);return n}function yf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bf(e,t){let n=xf(e,t);if(!n)return t;let r=dp(n,e);return ff(r,r.next),ff(n,n.next)}function xf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ip(e,n))return n;do{if(ip(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ep(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Sf(e,t){return rp(e.prev,e,t.prev)<0&&rp(t.next,e,e.next)<0}function Cf(e,t,n,r){let i=e;do i.z===0&&(i.z=Tf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,wf(i)}function wf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Tf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ef(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ep(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function tp(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ep(e,t,n,r,i,a,o,s)}function np(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!cp(e,t)&&(lp(e,t)&&lp(t,e)&&up(e,t)&&(rp(e.prev,e,t.prev)||rp(e,t.prev,t))||ip(e,t)&&rp(e.prev,e,e.next)>0&&rp(t.prev,t,t.next)>0)}function rp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ip(e,t){return e.x===t.x&&e.y===t.y}function ap(e,t,n,r){let i=sp(rp(e,t,n)),a=sp(rp(e,t,r)),o=sp(rp(n,r,e)),s=sp(rp(n,r,t));return!!(i!==a&&o!==s||i===0&&op(e,n,t)||a===0&&op(e,r,t)||o===0&&op(n,e,r)||s===0&&op(n,t,r))}function op(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sp(e){return e>0?1:e<0?-1:0}function cp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ap(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lp(e,t){return rp(e.prev,e,e.next)<0?rp(e,t,e.next)>=0&&rp(e,e.prev,t)>=0:rp(e,t,e.prev)<0||rp(e,e.next,t)<0}function up(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function dp(e,t){let n=mp(e.i,e.x,e.y),r=mp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function fp(e,t,n,r){let i=mp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function pp(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hp(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var gp=class{static triangulate(e,t,n=2){return uf(e,t,n)}},_p=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vp(e),yp(n,e);let a=e.length;t.forEach(vp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yp(n,t[e]);let o=gp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bp=class e extends su{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new bl(p,3)),this.setAttribute(`normal`,new bl(m,3)),this.setAttribute(`uv`,new bl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xp=class e extends su{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new Ea;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new bl(s,3)),this.setAttribute(`normal`,new bl(c,3)),this.setAttribute(`uv`,new bl(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sp=class e extends su{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new bl(p,3)),this.setAttribute(`normal`,new bl(m,3)),this.setAttribute(`uv`,new bl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tp(i))i.isRenderTargetTexture?(la(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wp(e){let t={};for(let n=0;n<e.length;n++){let r=Cp(e[n]);for(let e in r)t[e]=r[e]}return t}function Tp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ep(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function em(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:so.workingColorSpace}var tm={clone:Cp,merge:wp},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,im=class extends pu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cp(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new sc().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Ea().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new yo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ro().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new wo().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},am=class extends im{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},om=class extends pu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new sc(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new sc(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ea(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sm=class extends pu{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new sc(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new sc(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ea(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cm=class extends pu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=xi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lm=class extends pu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function um(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function dm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pm=class extends fm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vi,endingEnd:vi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yi:i=e,o=2*t-n;break;case bi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case yi:a=e,s=2*n-t;break;case bi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mm=class extends fm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hm=class extends fm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gm=class extends fm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ym(n,t,g,y,r);i[p]=_m(x,o,_,b,m)}return i}};function _m(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function vm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ym(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_m(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=vm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var bm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=um(t,this.TimeBufferType),this.values=um(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:um(e.times,Array),values:um(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),dm(e.settings)&&(n.settings={inTangents:um(e.settings.inTangents,Array),outTangents:um(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mi:t=this.InterpolantFactoryMethodDiscrete;break;case hi:t=this.InterpolantFactoryMethodLinear;break;case gi:t=this.InterpolantFactoryMethodSmooth;break;case _i:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return la(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mi;case this.InterpolantFactoryMethodLinear:return hi;case this.InterpolantFactoryMethodSmooth:return gi;case this.InterpolantFactoryMethodBezier:return _i}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;dm(this.settings)&&(xm(this.settings.inTangents,e),xm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;dm(this.settings)&&(Sm(this.settings.inTangents,e),Sm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ua(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(ua(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){ua(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){ua(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ra(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){ua(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gi,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,dm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Sm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}bm.prototype.ValueTypeName=``,bm.prototype.TimeBufferType=Float32Array,bm.prototype.ValueBufferType=Float32Array,bm.prototype.DefaultInterpolation=hi;var Cm=class extends bm{constructor(e,t,n){super(e,t,n)}};Cm.prototype.ValueTypeName=`bool`,Cm.prototype.ValueBufferType=Array,Cm.prototype.DefaultInterpolation=mi,Cm.prototype.InterpolantFactoryMethodLinear=void 0,Cm.prototype.InterpolantFactoryMethodSmooth=void 0;var wm=class extends bm{constructor(e,t,n,r){super(e,t,n,r)}};wm.prototype.ValueTypeName=`color`;var Tm=class extends bm{constructor(e,t,n,r){super(e,t,n,r)}};Tm.prototype.ValueTypeName=`number`;var Em=class extends fm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)eo.slerpFlat(i,0,a,c-o,a,c,s);return i}},eh=class extends bm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Em(this.times,this.values,this.getValueSize(),e)}};eh.prototype.ValueTypeName=`quaternion`,eh.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends bm{constructor(e,t,n){super(e,t,n)}};th.prototype.ValueTypeName=`string`,th.prototype.ValueBufferType=Array,th.prototype.DefaultInterpolation=mi,th.prototype.InterpolantFactoryMethodLinear=void 0,th.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends bm{constructor(e,t,n,r){super(e,t,n,r)}};nh.prototype.ValueTypeName=`vector`;var rh=class extends Es{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new sc(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ih=class extends rh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Es.DEFAULT_UP),this.updateMatrix(),this.groundColor=new sc(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ah=new wo,oh=new U,sh=new U,ch=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ea(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new wo,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ed,this._frameExtents=new Ea(1,1),this._viewportCount=1,this._viewports=[new yo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(oh),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lh=new U,uh=new eo,dh=new U,fh=class extends Es{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new wo,this.projectionMatrix=new wo,this.projectionMatrixInverse=new wo,this.coordinateSystem=ta,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lh,uh,dh),dh.x===1&&dh.y===1&&dh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lh,uh,dh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lh,uh,dh),dh.x===1&&dh.y===1&&dh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lh,uh,dh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ph=new U,mh=new Ea,hh=new Ea,gh=class extends fh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ph.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ph.x,ph.y).multiplyScalar(-e/ph.z),ph.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ph.x,ph.y).multiplyScalar(-e/ph.z)}getViewSize(e,t){return this.getViewBounds(e,mh,hh),t.subVectors(hh,mh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_h=class extends fh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends ch{constructor(){super(new _h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yh=class extends rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Es.DEFAULT_UP),this.updateMatrix(),this.target=new Es,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bh=-90,xh=1,Sh=class extends Es{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gh(bh,xh,e,t);r.layers=this.layers,this.add(r);let i=new gh(bh,xh,e,t);i.layers=this.layers,this.add(i);let a=new gh(bh,xh,e,t);a.layers=this.layers,this.add(a);let o=new gh(bh,xh,e,t);o.layers=this.layers,this.add(o);let s=new gh(bh,xh,e,t);s.layers=this.layers,this.add(s);let c=new gh(bh,xh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ch=class extends gh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wh=RegExp(`[\\[\\]\\.:\\/]`,`g`),Th=`[^\\[\\]\\.:\\/]`,Eh=`((?:WC+[\\/:])*)`.replace(`WC`,Th),eg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Th),tg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Th),ng=RegExp(`^`+Eh+`([^\\[\\]:\\/]+)?`+eg+tg+`$`),rg=[`material`,`materials`,`bones`,`map`],ig=[`__proto__`,`constructor`,`prototype`],ag=class{constructor(e,t,n){let r=n||og.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},og=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wh,``)}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){la(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ig.includes(r)||ig.includes(n.objectIndex)||ig.includes(i)||ig.includes(a)){ua(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){ua(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){ua(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){ua(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){ua(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){ua(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){ua(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){ua(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){ua(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){ua(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){ua(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){ua(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};og.Composite=ag,og.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},og.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},og.prototype.GetterByBindingType=[og.prototype._getValue_direct,og.prototype._getValue_array,og.prototype._getValue_arrayElement,og.prototype._getValue_toArray],og.prototype.SetterByBindingTypeAndVersioning=[[og.prototype._setValue_direct,og.prototype._setValue_direct_setNeedsUpdate,og.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[og.prototype._setValue_array,og.prototype._setValue_array_setNeedsUpdate,og.prototype._setValue_array_setMatrixWorldNeedsUpdate],[og.prototype._setValue_arrayElement,og.prototype._setValue_arrayElement_setNeedsUpdate,og.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[og.prototype._setValue_fromArray,og.prototype._setValue_fromArray_setNeedsUpdate,og.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sg=new wo,cg=class{constructor(e,t,n=0,r=1/0){this.ray=new vu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ua(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return sg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sg),this}intersectObject(e,t=!0,n=[]){return ug(e,this,n,t),n.sort(lg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ug(e[r],this,n,t);return n.sort(lg),n}};function lg(e,t){return e.distance-t.distance}function ug(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ug(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function dg(e,t,n,r){let i=fg(r);switch(n){case Sn:return e*t;case er:case tr:return e*t/i.components*i.byteLength;case nr:case rr:return e*t*2/i.components*i.byteLength;case Cn:return e*t*3/i.components*i.byteLength;case wn:case ir:return e*t*4/i.components*i.byteLength;case ar:case or:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sr:case cr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ur:case fr:return Math.max(e,16)*Math.max(t,8)/4;case lr:case dr:return Math.max(e,8)*Math.max(t,8)/2;case pr:case mr:case gr:case _r:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hr:case vr:case yr:case br:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Sr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Tr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Er:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ei:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ti:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ni:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ri:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ii:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ai:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case oi:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case si:case ci:case li:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ui:case di:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fi:case pi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fg(e){switch(e){case ln:case un:return{byteLength:1,components:1};case fn:case dn:case gn:return{byteLength:2,components:1};case _n:case vn:return{byteLength:2,components:4};case mn:case pn:case hn:return{byteLength:4,components:1};case bn:case xn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?la(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function pg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var hg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},gg=class extends xo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new cf(5,5,5),i=new im({name:`CubemapFromEquirect`,uniforms:Cp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ud(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=on),new Sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_g=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sh(1,10,null),this._boxMesh=new ud(new cf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vg(e,t,n){return new gg(e,{minFilter:cn,generateMipmaps:t,type:gn,colorSpace:Ci,depthBuffer:n})}function yg(e,t,n){return new im({name:e,uniforms:t,vertexShader:hg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bg(e){return yg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xg(e){return yg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sg=256,Cg=256,wg=512,Tg=class{constructor(e){this._cubeMapGenerator=new _g(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Sa(6/i),16),Sg),o=Math.min(2*a,Cg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vg(a,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Eg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sa(n),Cg),wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Eg(){return yg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var W={common:{diffuse:{value:new sc(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ro},alphaMap:{value:null},alphaMapTransform:{value:new ro},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ro}},envmap:{envMap:{value:null},envMapRotation:{value:new ro},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ro}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ro}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ro},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ro},normalScale:{value:new Ea(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ro},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ro}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ro}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ro}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new sc(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new sc(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ro},alphaTest:{value:0},uvTransform:{value:new ro}},sprite:{diffuse:{value:new sc(0xffffff)},opacity:{value:1},center:{value:new Ea(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ro},alphaMap:{value:null},alphaMapTransform:{value:new ro},alphaTest:{value:0}}},e_={basic:{uniforms:wp([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:hg.meshbasic_vert,fragmentShader:hg.meshbasic_frag},lambert:{uniforms:wp([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new sc(0)},envMapIntensity:{value:1}}]),vertexShader:hg.meshlambert_vert,fragmentShader:hg.meshlambert_frag},phong:{uniforms:wp([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new sc(0)},specular:{value:new sc(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hg.meshphong_vert,fragmentShader:hg.meshphong_frag},standard:{uniforms:wp([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new sc(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hg.meshphysical_vert,fragmentShader:hg.meshphysical_frag},toon:{uniforms:wp([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new sc(0)}}]),vertexShader:hg.meshtoon_vert,fragmentShader:hg.meshtoon_frag},matcap:{uniforms:wp([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:hg.meshmatcap_vert,fragmentShader:hg.meshmatcap_frag},points:{uniforms:wp([W.points,W.fog]),vertexShader:hg.points_vert,fragmentShader:hg.points_frag},dashed:{uniforms:wp([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hg.linedashed_vert,fragmentShader:hg.linedashed_frag},depth:{uniforms:wp([W.common,W.displacementmap]),vertexShader:hg.depth_vert,fragmentShader:hg.depth_frag},normal:{uniforms:wp([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:hg.meshnormal_vert,fragmentShader:hg.meshnormal_frag},sprite:{uniforms:wp([W.sprite,W.fog]),vertexShader:hg.sprite_vert,fragmentShader:hg.sprite_frag},background:{uniforms:{uvTransform:{value:new ro},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hg.background_vert,fragmentShader:hg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ro}},vertexShader:hg.backgroundCube_vert,fragmentShader:hg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hg.cube_vert,fragmentShader:hg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hg.equirect_vert,fragmentShader:hg.equirect_frag},distance:{uniforms:wp([W.common,W.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hg.distance_vert,fragmentShader:hg.distance_frag},shadow:{uniforms:wp([W.lights,W.fog,{color:{value:new sc(0)},opacity:{value:1}}]),vertexShader:hg.shadow_vert,fragmentShader:hg.shadow_frag}};e_.physical={uniforms:wp([e_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ro},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ro},clearcoatNormalScale:{value:new Ea(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ro},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ro},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ro},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ro},sheen:{value:0},sheenColor:{value:new sc(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ro},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ro},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ro},transmissionSamplerSize:{value:new Ea},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ro},attenuationDistance:{value:0},attenuationColor:{value:new sc(0)},specularColor:{value:new sc(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ro},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ro},anisotropyVector:{value:new Ea},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ro}}]),vertexShader:hg.meshphysical_vert,fragmentShader:hg.meshphysical_frag};var t_={r:0,b:0,g:0},n_=new wo,r_=new ro;r_.set(-1,0,0,0,1,0,0,0,1);function i_(e,t,n,r,i,a){let o=new sc(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Tg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(t_,em(e)),n.buffers.color.setClear(t_.r,t_.g,t_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ud(new cf(1,1,1),new im({name:`BackgroundCubeMaterial`,uniforms:Cp(e_.backgroundCube.uniforms),vertexShader:e_.backgroundCube.vertexShader,fragmentShader:e_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(r_),l.material.toneMapped=so.getTransfer(i.colorSpace)!==Ti,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ud(new bp(2,2),new im({name:`BackgroundMaterial`,uniforms:Cp(e_.background.uniforms),vertexShader:e_.background.vertexShader,fragmentShader:e_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=so.getTransfer(i.colorSpace)!==Ti,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function a_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function o_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function s_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(la(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&la(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&la(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function c_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new du,s=new ro,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var l_=256,u_=3,d_=20,f_=256,p_=16,m_=3,h_=new U,g_=new sc,__=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _g(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=h_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(g_));let h=new Sh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(l_,Sa(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?l_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vg(e,!1,!1),n=Math.log2(e)-u_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v_(),this._integrationMaterial=y_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/p_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-m_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(f_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=b_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function v_(){return yg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y_(){return yg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function b_(){return yg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function x_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new __(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new __(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function S_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&da(`WebGLRenderer: `+e+` extension not supported.`),t}}}function C_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?yl:vl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function w_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function T_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ua(`WebGLInfo: Unknown draw mode:`,r)}}}}function E_(e,t,n){let r=new WeakMap,i=new yo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new So(h,p,m,u);g.type=hn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Ea(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function e1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var t1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function n1(e,t,n,r,i,a){let o=new xo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new su;u.setAttribute(`position`,new bl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new bl([0,2,0,0,2,0],2));let d=new am({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ud(u,d),p=new _h(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new xo(t,n,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new xo(t,n,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new af(t,n),a===!0&&(l.format=En,l.type=yn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},so.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=t1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var r1=new vo,i1=new af(1,1),a1=new of(1),o1=new So,s1=new Co,c1=new nf,l1=[],u1=[],d1=new Float32Array(16),f1=new Float32Array(9),p1=new Float32Array(4);function m1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=l1[i];if(a===void 0&&(a=new Float32Array(i),l1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function h1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function g1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _1(e,t){let n=u1[t];n===void 0&&(n=new Int32Array(t),u1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function v1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h1(n,t))return;e.uniform2fv(this.addr,t),g1(n,t)}}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(h1(n,t))return;e.uniform3fv(this.addr,t),g1(n,t)}}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h1(n,t))return;e.uniform4fv(this.addr,t),g1(n,t)}}function S1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),g1(n,t)}else{if(h1(n,r))return;p1.set(r),e.uniformMatrix2fv(this.addr,!1,p1),g1(n,r)}}function C1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),g1(n,t)}else{if(h1(n,r))return;f1.set(r),e.uniformMatrix3fv(this.addr,!1,f1),g1(n,r)}}function w1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),g1(n,t)}else{if(h1(n,r))return;d1.set(r),e.uniformMatrix4fv(this.addr,!1,d1),g1(n,r)}}function T1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h1(n,t))return;e.uniform2iv(this.addr,t),g1(n,t)}}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h1(n,t))return;e.uniform3iv(this.addr,t),g1(n,t)}}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h1(n,t))return;e.uniform4iv(this.addr,t),g1(n,t)}}function n0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h1(n,t))return;e.uniform2uiv(this.addr,t),g1(n,t)}}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h1(n,t))return;e.uniform3uiv(this.addr,t),g1(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h1(n,t))return;e.uniform4uiv(this.addr,t),g1(n,t)}}function o0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function s0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?o0(i1):r1,n.setTexture2D(t||a,i)}function c0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||s1,i)}function l0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?o0(a1):c1,n.setTextureCube(t||a,i)}function u0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||o1,i)}function d0(e){switch(e){case 5126:return v1;case 35664:return y1;case 35665:return b1;case 35666:return x1;case 35674:return S1;case 35675:return C1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return r0;case 36295:return i0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return u0}}function f0(e,t){e.uniform1fv(this.addr,t)}function p0(e,t){let n=m1(t,this.size,2);e.uniform2fv(this.addr,n)}function m0(e,t){let n=m1(t,this.size,3);e.uniform3fv(this.addr,n)}function h0(e,t){let n=m1(t,this.size,4);e.uniform4fv(this.addr,n)}function g0(e,t){let n=m1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _0(e,t){let n=m1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function v0(e,t){let n=m1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function y0(e,t){e.uniform1iv(this.addr,t)}function b0(e,t){e.uniform2iv(this.addr,t)}function x0(e,t){e.uniform3iv(this.addr,t)}function S0(e,t){e.uniform4iv(this.addr,t)}function C0(e,t){e.uniform1uiv(this.addr,t)}function w0(e,t){e.uniform2uiv(this.addr,t)}function T0(e,t){e.uniform3uiv(this.addr,t)}function E0(e,t){e.uniform4uiv(this.addr,t)}function ev(e,t,n){let r=this.cache,i=t.length,a=_1(n,i),o;h1(r,a)||(e.uniform1iv(this.addr,a),g1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?o0(i1):r1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function tv(e,t,n){let r=this.cache,i=t.length,a=_1(n,i);h1(r,a)||(e.uniform1iv(this.addr,a),g1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||s1,a[e])}function nv(e,t,n){let r=this.cache,i=t.length,a=_1(n,i),o;h1(r,a)||(e.uniform1iv(this.addr,a),g1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?o0(a1):c1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rv(e,t,n){let r=this.cache,i=t.length,a=_1(n,i);h1(r,a)||(e.uniform1iv(this.addr,a),g1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||o1,a[e])}function iv(e){switch(e){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return h0;case 35674:return g0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return y0;case 35667:case 35671:return b0;case 35668:case 35672:return x0;case 35669:case 35673:return S0;case 5125:return C0;case 36294:return w0;case 36295:return T0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return rv}}var av=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}},ov=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}},sv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cv=/(\w+)(\])?(\[|\.)?/g;function lv(e,t){e.seq.push(t),e.map[t.id]=t}function uv(e,t,n){let r=e.name,i=r.length;for(cv.lastIndex=0;;){let a=cv.exec(r),o=cv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lv(n,l===void 0?new av(s,e,t):new ov(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sv(s),lv(n,e)),n=e}}}var dv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pv=37297,mv=0;function hv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gv=new ro;function _v(e){so._getMatrix(gv,so.workingColorSpace,e);let t=`mat3( ${gv.elements.map(e=>e.toFixed(4))} )`;switch(so.getTransfer(e)){case wi:return[t,`LinearTransferOETF`];case Ti:return[t,`sRGBTransferOETF`];default:return la(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hv(e.getShaderSource(t),r)}return i}var yv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},bv=new U;function xv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Sv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Cv(e){return e!==``}function wv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function ey(e){return e.replace(Ev,ty)}function ty(e,t){let n=hg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ey(n)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ry(e){return e.replace(ny,iy)}function iy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ay(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var oy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},sy={302:`ENVMAP_MODE_REFRACTION`},cy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ly(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return oy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Cv).join(`
`),p=xv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cv).join(`
`)).length>0&&(g+=`
`)):(h=[ay(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Cv).join(`
`),g=[ay(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:hg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=yv[t];return n===void 0?(la(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,hg.colorspace_pars_fragment,function(e,t){let n=_v(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(so.getLuminanceCoefficients(bv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bv.x.toFixed(4)}, ${bv.y.toFixed(4)}, ${bv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Cv).join(`
`)),o=ey(o),o=wv(o,n),o=Tv(o,n),s=ey(s),s=wv(s,n),s=Tv(s,n),o=ry(o),s=ry(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fv(i,i.VERTEX_SHADER,v),x=fv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=vv(i,b,`vertex`),n=vv(i,x,`fragment`);ua(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):la(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new dv(i,m),w=Sv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,pv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uy=0,dy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fy(e),t.set(e,n)),n}},fy=class{constructor(e){this.id=uy++,this.code=e,this.usedTimes=0}};function py(e,t,n,r,i,a){let o=new cs,s=new dy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&la(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=e_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,I=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,z=i.diffuseRoughness>0,B=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=ce&&!!i.anisotropyMap,he=le&&!!i.clearcoatMap,ge=le&&!!i.clearcoatNormalMap,_e=le&&!!i.clearcoatRoughnessMap,V=z&&!!i.diffuseRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,H=fe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=pe&&!!i.transmissionMap,Te=pe&&!!i.thicknessMap,Ee=!!i.gradientMap,et=!!i.alphaMap,tt=i.alphaTest>0,nt=!!i.alphaHash,rt=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:so.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?at.length-1:null,envMapSize:P?at[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:oe,displacementMap:se,emissiveMap:I,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:L,roughnessMap:R,anisotropy:ce,anisotropyMap:me,clearcoat:le,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:z,diffuseRoughnessMap:V,dispersion:B,retroreflection:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:H,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:pe,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:et,alphaTest:tt,alphaHash:nt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:I&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:et&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||et),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&so.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&so.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=e_[t];n=tm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ly(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function my(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _y(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hy),r.length>1&&r.sort(t||gy),i.length>1&&i.sort(t||gy)}}}function vy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _y,e.set(t,[i])):n>=r.length?(i=new _y,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function yy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new sc};break;case`SpotLight`:n={position:new U,direction:new U,color:new sc,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new sc,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new sc,groundColor:new sc};break;case`RectAreaLight`:n={color:new sc,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function by(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ea};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ea,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xy=0;function Sy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cy(e){let t=new yy,n=by(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new wo,o=new wo;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Sy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=xy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function wy(e){let t=new Cy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Ty(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wy(e),t.set(n,[a])):r>=i.length?(a=new wy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],n2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],r2=new wo,i2=new U,a2=new U;function o2(e,t,n){let r=new Ed,i=new Ea,a=new Ea,o=new yo,s=new cm,c=new lm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new im({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ea},radius:{value:4}},vertexShader:Ey,fragmentShader:e2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new su;m.setAttribute(`position`,new _l(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ud(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(la(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){la(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){la(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new xo(i.x,i.y,{format:nr,type:gn,minFilter:on,magFilter:on,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new af(i.x,i.y,hn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Tn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=nn,d.map.depthTexture.magFilter=nn}else l.isPointLight?(d.map=new gg(i.x),d.map.depthTexture=new of(i.x,mn)):(d.map=new xo(i.x,i.y),d.map.depthTexture=new af(i.x,i.y,mn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Tn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=on,d.map.depthTexture.magFilter=on):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=nn,d.map.depthTexture.magFilter=nn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),i2.setFromMatrixPosition(l.matrixWorld),e.position.copy(i2),a2.copy(e.position),a2.add(t2[t]),e.up.copy(n2[t]),e.lookAt(a2),e.updateMatrixWorld(),n.makeTranslation(-i2.x,-i2.y,-i2.z),r2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(r2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new xo(i.x,i.y,{format:nr,type:gn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function s2(e,t){let n=new function(){let t=!1,n=new yo,r=null,i=new yo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pa[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new sc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new yo().fromArray(te),P=new yo().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),R(!1),ce(1),F(e.CULL_FACE),L(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let I={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function L(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ua(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ua(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ua(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ua(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(I[r],I[i],I[o],I[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function R(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?oe(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:L,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),R(o),t.blending===1&&t.transparent===!1?L(0):L(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?F(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ua(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ua(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ua(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ua(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ua(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ua(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ua(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ua(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ua(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ua(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new sc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function c2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ea,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ia(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),la(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&la(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];la(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||la(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?wi:so.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,la(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)la(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)la(`WebGLRenderer: Texture marked for update but image is incomplete`);else{L(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?R(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let P={[Et]:e.REPEAT,[en]:e.CLAMP_TO_EDGE,[tn]:e.MIRRORED_REPEAT},ie={[nn]:e.NEAREST,[rn]:e.NEAREST_MIPMAP_NEAREST,[an]:e.NEAREST_MIPMAP_LINEAR,[on]:e.LINEAR,[sn]:e.LINEAR_MIPMAP_NEAREST,[cn]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&da(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=nn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?rn:nn),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function L(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=so.getPrimaries(so.workingColorSpace),r=o.colorSpace===``?null:so.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);F(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===En,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&I(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=dg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else la(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?la(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=dg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function R(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=so.getPrimaries(so.workingColorSpace),r=o.colorSpace===``?null:so.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(F(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===En,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?la(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function z(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function B(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)z(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?z(i.__webglFramebuffer[0],t,0):z(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(so.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&la(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ua(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&la(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?L(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?L(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&B(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),F(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&B(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function l2(e,t){return{convert:function(n,r=``){let i,a=so.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var u2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,f2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new im({vertexShader:u2,fragmentShader:d2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ud(new bp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p2=class extends ma{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new f2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Ea,C=null,w=null,T=new gh;T.viewport=new yo;let E=new gh;E.viewport=new yo;let D=[T,E],O=new Ch,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&la(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&la(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?En:Tn,a=_.stencil?yn:mn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xo(d.textureWidth,d.textureHeight,{format:wn,type:ln,depthTexture:new af(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xo(f.framebufferWidth,f.framebufferHeight,{format:wn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_a*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new pg;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new gh,o.layers.enable(n),o.viewport=new yo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new sf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},m2=new wo,h2=new ro;h2.set(-1,0,0,0,1,0,0,0,1);function g2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(h2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,em(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function _2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?la(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):la(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var v2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y2=null;function b2(){return y2===null&&(y2=new pd(v2,16,16,nr,gn),y2.name=`DFG_LUT`,y2.minFilter=on,y2.magFilter=on,y2.wrapS=en,y2.wrapT=en,y2.generateMipmaps=!1,y2.needsUpdate=!0),y2}var x2=class{constructor(e={}){let{canvas:t=aa(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ir,rr,tr]),g=new Set([ln,mn,fn,yn,_n,vn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Si;let j=0,ee=0,M=null,N=-1,te=null,ne=new yo,re=new yo,P=null,ie=new sc(0),ae=0,F=t.width,oe=t.height,se=1,I=null,L=null,R=new yo(0,0,F,oe),ce=new yo(0,0,F,oe),le=!1,z=new Ed,B=new tf,ue=!1,de=!1,fe=new wo,pe=new U,me=new yo,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return M===null?se:1}let V=n;function ve(e,n){return t.getContext(e,n)}let ye,be,H,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gt,!1),t.addEventListener(`webglcontextrestored`,_t,!1),t.addEventListener(`webglcontextcreationerror`,vt,!1),V===null){let t=`webgl2`;if((V=ve(t,e))===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mt()}catch(e){throw t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),ua(`WebGLRenderer: `+e.message),e}function mt(){ye=new S_(V),ye.init(),dt=new l2(V,ye),be=new s_(V,ye,e,dt),H=new s2(V,ye),be.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=V.createFramebuffer(),k=V.createFramebuffer(),A=V.createFramebuffer(),xe=new T_(V),Se=new my,Ce=new c2(V,ye,H,Se,be,dt,xe),we=new x_(T),Te=new mg(V),ft=new a_(V,Te),Ee=new C_(V,Te,xe,ft),et=new e1(V,Ee,Te,ft,xe),ct=new E_(V,be,Ce),at=new c_(Se),tt=new py(T,we,ye,be,ft,at),nt=new g2(T,Se),rt=new vy,it=new Ty(ye),st=new i_(T,we,H,et,p,s),ot=new o2(T,et,be),pt=new _2(V,xe,be,H),lt=new o_(V,ye,xe),ut=new w_(V,ye,xe),xe.programs=tt.programs,T.capabilities=be,T.extensions=ye,T.properties=Se,T.renderLists=rt,T.shadowMap=ot,T.state=H,T.info=xe}m!==1009&&(w=new n1(m,t.width,t.height,o,r,i));let ht=new p2(T,V);this.xr=ht,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(F,oe,!1))},this.getSize=function(e){return e.set(F,oe)},this.setSize=function(e,n,r=!0){ht.isPresenting?la(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,oe=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*se,oe*se).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,oe=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ua(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){la(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(R)},this.setViewport=function(e,t,n,r){e.isVector4?R.set(e.x,e.y,e.z,e.w):R.set(e,t,n,r),H.viewport(ne.copy(R).multiplyScalar(_e()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),H.scissor(re.copy(ce).multiplyScalar(_e()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){H.setScissorTest(le=e)},this.setOpaqueSort=function(e){I=e},this.setTransparentSort=function(e){L=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),w!==null&&w.dispose(),st.dispose(),rt.dispose(),it.dispose(),Ce.dispose(),Se.dispose(),we.dispose(),et.dispose(),Ee.dispose(),ft.dispose(),pt.dispose(),tt.dispose(),ht.dispose(),ht.removeEventListener(`sessionstart`,St),ht.removeEventListener(`sessionend`,Ct),wt.stop()};function gt(e){e.preventDefault(),sa(`WebGLRenderer: Context Lost.`),E=!0}function _t(){sa(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;mt(),xe.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function vt(e){ua(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yt(e){let t=e.target;t.removeEventListener(`dispose`,yt),function(e){(function(e){let t=Se.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tt.releaseShaderCache(e)})(e),Se.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dn(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Te.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*_e()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=Se.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&at.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,an(e,t,r),e.side=0,e.needsUpdate=!0,an(e,t,r),e.side=2):an(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=it.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,(ue=at.init(this.clippingPlanes,de))===!0&&at.setGlobalState(this.clippingPlanes,t),D!==null&&ot.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Se.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(){wt.stop()}function Ct(){wt.start()}let wt=new pg;wt.setAnimationLoop(function(e){xt&&xt(e)}),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){xt=e,ht.setAnimationLoop(e),e===null?wt.stop():wt.start()},ht.addEventListener(`sessionstart`,St),ht.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ua(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ht.enabled===!0&&ht.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(t),t=ht.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=it.get(e,C.length),x.init(t),x.state.textureUnits=Ce.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?B.setFromArrayCamera(t):z.setFromProjectionMatrix(fe,ta,t.reversedDepth),de=this.localClippingEnabled,ue=at.init(this.clippingPlanes,de),b=rt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,T.sortObjects)}Tt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(I,L),(ge=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1)&&st.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&at.beginShadows();let i=x.state.shadowsArray;if(ot.render(i,e,t),ue===!0&&at.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);ge&&st.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),ge&&st.render(e),Et(b,e,t)}M!==null&&ee===0&&(Ce.updateMultisampleRenderTarget(M),Ce.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ft.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],Ce.setTextureUnits(x.state.textureUnits),ue===!0&&at.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?B:z;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=et.update(e),a=e.material;a.visible&&b.push(e,i,a,n,me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?B:z;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,me.z,s,t)}}else a.visible&&b.push(e,i,a,n,me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&at.setGlobalState(T.clippingPlanes,n),r&&H.viewport(ne.copy(r)),i.length>0&&tn(i,t,n),a.length>0&&tn(a,t,n),o.length>0&&tn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new xo(1,1,{generateMipmaps:!0,type:e?gn:ln,minFilter:cn,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:so.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ge&&st.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&at.setGlobalState(T.clippingPlanes,r),tn(e,n,r),Ce.updateMultisampleRenderTarget(a),Ce.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ce.updateMultisampleRenderTarget(a),Ce.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nn(o,t,n,s,l,c)}}function nn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function an(e,t,n){t.isScene!==!0&&(t=he);let r=Se.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=tt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function on(e,t,n,r,i){let a=Se.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=an(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=Se.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e,t,n,r,i){t.isScene!==!0&&(t=he),Ce.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:so.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Se.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==te)){let t=e===te&&r.id===N;at.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===rn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?on(r,t,i,s,h):an(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,Ce),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,Ce),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,Ce),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,Ce)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,Ce))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,Ce),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,Ce),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,Ce));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ct.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=b2()),O){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&pn(j,k),a&&r.fog===!0&&nt.refreshFogUniforms(j,a),nt.refreshMaterialUniforms(j,r,se,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}dv.upload(V,sn(v),j,Ce)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dv.upload(V,sn(v),j,Ce),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,w),pt.bind(n,w)}}return w}function pn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=Se.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Se.get(e.texture).__webglTexture=t,Se.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Se.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=Se.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),P=e.scissorTest,H.viewport(ne),H.scissor(re),H.setScissorTest(P),N=-1;return}if(o.__webglFramebuffer===void 0)Ce.setupRenderTarget(e);else if(o.__hasExternalTextures)Ce.rebindTextures(e,Se.get(e.texture).__webglTexture,Se.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Se.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ce.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Se.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ce.useMultisampledRTT(e)===!1?Se.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),P=e.scissorTest}else ne.copy(R).multiplyScalar(se).round(),re.copy(ce).multiplyScalar(se).round(),P=le;if(n!==0&&(r=O),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(ne),H.scissor(re),H.setScissorTest(P),i){let r=Se.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Se.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Se.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}N=-1};function hn(e){let t=Se.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=be.textureFormatReadable(e.format),t.__typeReadable=be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ua(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=hn(o);if(u.__formatReadable===!1){ua(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ua(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=hn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,dt.convert(u),dt.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await fa(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ce.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(Ce.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ce.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(Ce.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Se.get(e),r=Se.get(t),h=Se.get(n.__renderTarget),g=Se.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Se.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Se.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Se.has(e)){let n=Se.get(e),r=Se.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,k),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){Se.get(e).__webglFramebuffer===void 0&&Ce.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ce.setTextureCube(e,0):e.isData3DTexture?Ce.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ce.setTexture2DArray(e,0):Ce.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,H.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=so._getDrawingBufferColorSpace(e),t.unpackColorSpace=so._getUnpackColorSpace()}};function S2(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#76899d`,t.fillRect(0,0,1024,1024);for(let e=0;e<6800;e++){let n=B(e*3)*1024,r=B(e*3+1)*1024,i=e<150?B(e+7)*99+27:B(e+7)**4*24+1;for(let a of[0,n<i?1024:-1024])for(let o of[0,r<i?1024:-1024]){let s=n+a,c=r+o;if(s+i<0||c+i<0||s-i>1024||c-i>1024)continue;let l=t.createRadialGradient(s,c,0,s,c,i),u=e%2?`39,56,78`:`209,213,213`;l.addColorStop(0,`rgba(`+u+`,`+(e<150?.17:.13)+`)`),l.addColorStop(1,`rgba(`+u+`,0)`),t.fillStyle=l,t.fillRect(s-i,c-i,i*2,i*2)}}for(let e=0;e<92;e++){let n=1.5+B(e+880)**6*24,r=32+B(e)*960,i=32+B(e+330)*960,a=t.createRadialGradient(r-n*.14,i-n*.14,0,r,i,n);a.addColorStop(0,`#3342566a`),a.addColorStop(.59,`#394e6258`),a.addColorStop(.76,`#bbc7cc54`),a.addColorStop(1,`#bac6d100`),t.fillStyle=a,t.fillRect(r-n,i-n,n*2,n*2)}let n=t.getImageData(0,0,1024,1024);for(let e=0;e<n.data.length;e+=4){let t=(B(e)-.5)*18;for(let r=0;r<3;r++)n.data[e+r]+=t}t.putImageData(n,0,0);let r=new rf(e);return r.wrapS=r.wrapT=Et,r.repeat.set(16,16),r.colorSpace=Si,r.anisotropy=4,r}function C2(e){let t=[],n=[],r=[],i=-620-B(e)*130,a=[[220,0],[190,.16],[179,.41],[155,.45],[149,.7],[119,.76],[110,.96],[80,1],[46,.92],[0,.93]],o=t.length/3;for(let s=0;s<a.length;s++)for(let c=0;c<132;c++){let l=c/132*2*Math.PI,u=e+c,[d,f]=a[s],p=Math.sin(l*9)+.6*Math.sin(l*23)+.4*Math.sin(l*39),m=84+p*16+B(u)*12,h=d+Math.min(d,220-d)*(.1*p+.13*B(u)),g=d===0?78:f*m+(f?B(u+s*99)*4:-.5);t.push(-780+Math.cos(l)*h,g,i+Math.sin(l)*h);let _=new sc([6846345,7964312,4478321,8687775,5859198,8754087,5859713,0xa2adba,7965600,0x99a6b7][s]);if(_.multiplyScalar(.7+.42*B(u+1e3*s)),n.push(_.r,_.g,_.b),s){let e=o+s*132+c,t=o+s*132+(c+1)%132;r.push(e-132,e,t-132,e,t,t-132)}}let s=new su;s.setAttribute(`position`,new bl(t,3)),s.setAttribute(`color`,new bl(n,3)),s.setIndex(r);let c=new ud(s,new om({vertexColors:!0,flatShading:!0,side:2}));return c.receiveShadow=!0,c}function w2(e){let t=new lf(1,288),n=t.getAttribute(`position`);for(let t=1;t<n.count;t++){let r=n.getX(t),i=-n.getY(t),a=fe(Math.atan2(i,r),e);n.setXY(t,r*a,-i*a)}return t}var T2=`
uniform sampler2D reflection;
uniform vec2 screen;
uniform bool reflected;
varying vec3 world;varying vec2 disc;
void main(){
 vec3 v=normalize(cameraPosition-world);
 float edge=length(disc);
 float shore=smoothstep(.75,1.,edge);
 float f=sin(world.z*1.8+sin(world.x*.8)+sin(world.z*2.7));
 float ripples=sin(world.z*.41+sin(world.x*.09)*3.+sin(world.z*.7));
 float sheen=pow(1.-abs(v.y),4.);
 float bed=.5+.25*sin(world.x*.057+world.z*.02)+.25*ripples;
 vec3 c=mix(vec3(.03,.115,.192),vec3(.21,.37,.39),shore*(.76+.24*bed));
 c+=vec3(.12,.22,.28)*sheen+vec3(.07,.11,.13)*pow(max(0.,ripples),9.)*(.28+sheen);
 c+=vec3(.085,.16,.18)*max(0.,f)*bed*(.2+sheen);
 c+=vec3(.13,.15,.16)*smoothstep(.96,1.,edge+.016*ripples);
 if(reflected){
   vec2 uv=gl_FragCoord.xy/screen;
   vec2 delta=vec2(.003*ripples,.005*f+.012*ripples);
   vec3 mirror=texture2D(reflection,vec2(uv.x,1.-uv.y)+delta).rgb;
   c=mix(c*vec3(.38,.44,.52),sqrt(max(mirror,vec3(0.)))*vec3(.63,.77,.85),.37+.38*sheen);
   // Only bright reflections contribute a broken vertical trail.
   vec3 glints=vec3(0.);
   for(int i=1;i<=6;i++){
     float t=float(i)/6.;
     vec3 lamp=texture2D(reflection,vec2(uv.x,1.-uv.y)+delta-vec2(0.,t*.105)).rgb;
     glints=max(glints,max(vec3(0.),lamp-vec3(.105,.119,.139))*(1.-t));
   }
   c+=glints*(.18+.6*smoothstep(.2,.95,ripples))*sheen;
   c+=vec3(.14,.17,.20)*smoothstep(.83,1.,ripples)*sheen;
 }
 gl_FragColor=vec4(c,1.);
}`,E2={ja:navigator.language.startsWith(`ja`),unit:0,low:!1,music:!1,sound:!0,reduce:!1,tips:!0,...JSON.parse(localStorage.getItem(`po2.settings`)||`{}`)},G=(e,t)=>E2.ja?e:t;function e4(e){let t=`HWC`.indexOf(e[0]);if(t>=0)return G([`住宅`,`職場`,`商業`][t],[`Homes`,`Jobs`,`Shops`][t]);if(e.length===1)return G(`交通`,`Transit`);let n=e[1]-1;return G(N[n].name,[`Path`,`Hover`,`Arterial`,`Express`,`Maglev`,`Tunnel`,`Linear`,`Gate`][n])+(e[0]==`T`&&n!==7?G(`駅`,` hub`):``)}var t4={globe:`M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6 7 6 17 12 22C18 17 18 7 12 2`,home:`M2 11L12 2L22 11M5 10V21H19V10M9 21V14H15V21`,menu:`M4 6H20M4 12H20M4 18H20`,straight:`M3 19L21 5M3 17v4m18-18v4`,curve:`M3 19Q12 -10 21 19 M10 5h4v4h-4Z`,grid:`M3 3h18v18H3Z M12 3v18 M3 12h18`,planet:`M20 12a8 8 0 1 0-16 0 8 8 0 1 0 16 0 M4 11C-6 19 9 18 18 12S21 6 19 6`,ccw:`M4 5V11H10 M4 11A8 8 0 1 1 6 18`,cw:`M20 5V11H14 M20 11A8 8 0 1 0 18 18`,box:`M3 7L12 2L21 7V17L12 22L3 17Z M3 7L12 12L21 7 M12 12V22 M8 5L16 10`,time:`M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 6V12L16 14`,speed:`M3 18A10 10 0 1 1 21 18 M12 15L18 8 M11 15h2`,cut:`M9 6a3 3 0 1 0-6 0a3 3 0 1 0 6 0M9 18a3 3 0 1 0-6 0a3 3 0 1 0 6 0M8 8L21 21 M8 16L21 3`,erase:`M3 14L14 3L22 11L12 21H9Z M8 9L16 17 M10 21H22`,R1:`M14 4a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M4 12L11 8L14 10L19 11 M11 8L10 14L6 21 M10 14L15 16L17 22`,R2:`M3 15L8 5H16L21 15Z M5 19H19 M9 22H15`,R3:`M8 3L3 21 M16 3L21 21 M12 4V7 M12 11V14 M12 18V21`,R4:`M7 3L1 21 M17 3L23 21 M10 3L8 21 M14 3L16 21`,R5:`M5 16V6Q5 3 12 3T19 6V16Z M5 11H19 M8 16L4 22M16 16L20 22 M7 20H17`,R6:`M2 21V13A10 10 0 0 1 22 13V21H18V13A6 6 0 0 0 6 13V21Z M10 21L11 14 M14 21L13 14`,R7:`M3 6H12Q16 6 22 16H6 M10 10H18 M2 11H6 M4 20H21`,R8:`M17 5A9 9 0 1 0 17 19 M8 12H22 M17 7L22 12L17 17`,H:`M2 11 12 3 22 11 M5 10 V21 H10 V15 H14 V21 H19 V10`,W:`M3 21H21 M6 21V4L17 2V21 M10 8H13 M10 12H13 M10 16H13`,C:`M4 12V21H20V12 M4 4H20L22 10Q19 15 15 10Q12 15 9 10Q5 15 2 10Z M10 21V16H14V21`,R:`M8 3L3 21 M16 3L21 21 M12 4V7 M12 11V14 M12 18V21`,T:`M5 17V6Q5 3 12 3T19 6V17Z M5 12H19 M8 17L4 22M16 17L20 22`,build:`M3 18L13 8L16 11L6 21Z M9 6L13 2L22 11L18 15Z`,buy:`M2 4H5L8 16H19L22 7H6 M10 20h.1M18 20h.1 M14 4V12 M10 8H18`,skill:`M4 18L12 10L20 18 M4 11L12 3L20 11`,eye:`M2 12Q12 -3 22 12Q12 27 2 12Z M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`,settings:`M3 6H21M3 12H21M3 18H21M7 4V8M17 10V14M9 16V20`,people:`M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M4 21Q4 14 12 14T20 21`,close:`M5 5L19 19M19 5L5 19`,undo:`M9 5L3 11L9 17 M3 11H15Q22 11 20 20`,play:`M7 4L20 12L7 20Z`,pause:`M8 4V20M16 4V20`,plan:`M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21Z M9 3V19M15 5V21`},K=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="`+t4[e]+`"/></svg>`,n4=e=>e.replace(/[<>&"']/g,e=>`&#`+e.charCodeAt(0)+`;`),q=(e,t,n=``,r=``)=>`<button data-a="`+e+`" class="`+n+`" `+(r?`aria-label="`+n4(r)+`"`:``)+`>`+t+`</button>`,r4=e=>BigInt(typeof e==`number`?Math.floor(e):e).toLocaleString(`en-US`);function i4(e){let t=e*[1,60,3600][E2.unit];return`+`+(t>0&&t<1?Number(t.toPrecision(2)).toLocaleString(`en-US`,{maximumFractionDigits:18}):t&&t<10?t.toFixed(2):r4(t))+` G/`+[`s`,`min`,`h`][E2.unit]}function a4(e){let t=e instanceof Error?e.message:String(e);return{invalid:G(`データを確認してください`,`Invalid data`),conflict:G(`他のタブで保存済み。再読込してください`,`Changed in another tab. Reload.`),funds:G(`資金不足`,`Insufficient funds`),frontage:G(`道路沿いの ＋ に配置`,`Place on a roadside +`),narrow:G(`建物を保護中 · 再開発で拡幅`,`Buildings protected · use Redevelop`),blocked:G(`配置できません`,`Blocked`),empty:G(`在庫不足 · 長押しで購入`,`Out of stock · hold to buy`),arcSize:G(`もう少し長く引いてください`,`Drag a longer line`),gridSize:G(`縦横にもう少し広げてください`,`Drag a larger rectangle`),gridLimit:G(`最大12×12区画`,`Up to 12×12 blocks`),short:G(`転移は320m以上`,`Minimum gate span 320m`),limit:G(`開拓上限`,`Land limit`)}[t]||G(`保存失敗 · JSONを退避してください`,`Save failed · export JSON`)}var o4,s4=0;function c4(e=0){if(n(E2.music),document.hidden){o4?.suspend();return}if(!window.AudioContext||!E2.sound||((o4??=new AudioContext).state!==`running`&&o4.resume(),!e||performance.now()-s4<65))return;s4=performance.now();let t=o4.createOscillator(),r=o4.createGain(),i=o4.currentTime;t.frequency.value=[0,660,330,880][e],t.connect(r),r.connect(o4.destination),r.gain.value=.065,r.gain.exponentialRampToValueAtTime(1e-4,i+.16),t.start(),t.stop(i+.17)}function l4(e){let t=+e[1],n=e[0],r=5+3*t,i=`<path fill="#354d64" d="M1 32 21 24 41 32 21 41Z"/>`;function a(e,t,n,r,a){let o=n*.4;i+=`<g transform="translate(`+e+` `+t+`)"><path fill="#a5bfd2" d="M0 0 l-`+n+` -`+o+` v-`+r+` l`+n+` `+o+`Z"/><path fill="#4e738e" d="M0 0 l`+n+` -`+o+` v-`+r+` l-`+n+` `+o+`Z"/>`;for(let e=2;e<r;e+=4)i+=`<path stroke="#102840" stroke-width="1.8" d="M-`+(n-.7)+` -`+(e+o)+` L0 -`+e+` `+(n-.7)+` -`+(e+o)+`"/>`;i+=`<path stroke="#e1f4ff" stroke-width="1.2" fill="`+a+`" d="M0 -`+r+`l-`+n+` -`+o+` `+n+` -`+o+` `+n+` `+o+`Z"/></g>`}if(a(21,39,16,3,`#cbdde8`),n===`H`)a(16,33,9,r,`#d8e5e9`),a(27,35,8,r*.68,`#d8e5e9`);else if(n===`W`)a(21,36,11,r+2,`#d8e5e9`),i+=`<path stroke="#e6f5ff" stroke-width="2.4" d="M13 33v-`+(r+2)+`M29 33v-`+(r+2)+`"/>`;else for(let e=0;e<3;e++)a(21,36-e*r/3,15-e*3,r/3,e===2?`#d8e5e9`:`#93bbc7`);return i+=`<path stroke="currentColor" stroke-width="2" fill="none" d="M2 32 8 35M34 35 40 32"/>`,`<svg class="miniature" viewBox="0 0 42 42" aria-hidden="true" style="stroke:none">`+i+`</svg>`}var u4=(e,t)=>e+`,`+t,d4=[[-1,0],[0,-1],[1,0],[0,1]],f4=e=>e.estate??{base:e.bounds,extra:[]},p4=new WeakMap;function m4(e,t,n){let r=f4(e),[i,a,o,s]=r.base;if(t>=i&&t<o&&n>=a&&n<s)return!0;if(!r.extra.length)return!1;let c=p4.get(r.extra);return c||p4.set(r.extra,c=new Set(r.extra)),c.has(u4(t,n))}function h4(e){let{base:[t,n,r,i],extra:a}=f4(e);return(r-t)*(i-n)/64e4+a.length}function g4(e,t){if(!e.estate)return!0;let[n,r,i,a]=st(t),[o,s,c,l]=e.bounds;if(n<o||r<s||i>c||a>l)return!1;let u=z(t)[0]/2;for(let c=o+800*Math.floor((n-o)/800);c<i;c+=800){let n=r,i=a;if(t.b){let e=rt(t,[c-u,s,c+800+u,l]);if(!e)continue;let r=t.b.z-t.z;n=t.z+Math.min(...e.map(e=>e*r))-u,i=t.z+Math.max(...e.map(e=>e*r))+u}for(let t=s+800*Math.floor((n-s)/800);t<i;t+=800)if(!m4(e,c,t))return!1}return!0}function _4(e,t,n){let[r,i,a,o]=e.bounds;return(e.terrain!==4||m(t,n,800))&&Number.isSafeInteger(t)&&Number.isSafeInteger(n)&&!((t-r)%800||(n-i)%800)&&Math.max(Math.abs(t),Math.abs(n))<19e5&&Math.max(a,t+800)-Math.min(r,t)<=1638400&&Math.max(o,n+800)-Math.min(i,n)<=1638400&&!m4(e,t,n)&&d4.some(([r,i])=>m4(e,t+r*800,n+i*800))}function v4(e,t,n){let r=0,i=pe(e);for(let e=0;e<24;e++)for(let a=0;a<24;a++)be(L(t+(e+.5)*800/24,n+(a+.5)*800/24),i)||r++;let a=r/576,o=f4(e).extra.length;return{share:a,price:100*Math.round((90+48*o+9*o*o)*(.45+.55*a))}}function y4(e,t,n){if(!_4(e,t,n))throw Error(`blocked`);let r=BigInt(v4(e,t,n).price);if(r>BigInt(e.cash))throw Error(`funds`);let i=f4(e),[a,o,s,c]=e.bounds;e.estate={base:i.base,extra:[...i.extra,u4(t,n)]},e.bounds=[Math.min(a,t),Math.min(o,n),Math.max(s,t+800),Math.max(c,n+800)],e.cash=String(BigInt(e.cash)-r),e.spent=String(BigInt(e.spent)+r)}function b4(e){if(!e.estate)return e.terrain!==3&&e.terrain!==4;let{base:t,extra:n}=e.estate;if(!Array.isArray(t)||t.length!==4||e.terrain===4&&(!e.urban||!u.every((e,n)=>t[n]===e)||n?.length>3596)||!t.every(Number.isSafeInteger)||!Array.isArray(n)||n.length>5e5||![0,1].every(e=>t[e+2]>t[e]&&(t[e+2]-t[e])%800==0))return!1;let r=new Set,[i,a,o,s]=t;for(let c of n){if(typeof c!=`string`)return!1;let[n,l]=c.split(`,`).map(Number);if(e.terrain===4&&!m(n,l,800)||u4(n,l)!==c||![n,l].every(Number.isSafeInteger)||(n-i)%800||(l-a)%800||r.has(c))return!1;let u=(e,n)=>e>=t[0]&&e<t[2]&&n>=t[1]&&n<t[3];if(u(n,l)||!d4.some(([e,t])=>u(n+e*800,l+t*800)||r.has(u4(n+e*800,l+t*800))))return!1;r.add(c),i=Math.min(i,n),a=Math.min(a,l),o=Math.max(o,n+800),s=Math.max(s,l+800)}return[i,a,o,s].every((t,n)=>t===e.bounds[n])}function x4(e,t){let[n,r,i,a]=f4(e).base;if(!e.estate?.extra.length){t(n,r,i,r),t(i,r,i,a),t(i,a,n,a),t(n,a,n,r);return}function o(n,r,i){let[a,o]=d4[i];if(m4(e,n+800*a,r+800*o))return;let s=n+(a===1?800:0),c=r+(o===1?800:0);t(s,c,s+Math.abs(o)*800,c+Math.abs(a)*800)}for(let e=n;e<i;e+=800)o(e,r,1),o(e,a-800,3);for(let e=r;e<a;e+=800)o(n,e,0),o(i-800,e,2);for(let t of f4(e).extra){let[e,n]=t.split(`,`).map(Number);for(let t=0;t<4;t++)o(e,n,t)}}function S4(){let e=e=>e.map(e=>`M`+e.map(e=>e.join(`,`)).join(`L`)+`Z`).join(``);return`<div class="landing"><svg viewBox="-24000 -25600 48000 48000" aria-hidden="true"><path d="`+e(p)+`" fill="#10385e" fill-rule="evenodd"/><path d="`+e(g)+`" fill="#637994"/><rect x="-800" y="-800" width="1600" height="1600" fill="#ffd569" stroke="#122436" stroke-width="330"/></svg><div><b>`+G(`連湖回廊`,`Lake corridor`)+`</b><small>1,200 × 1,200 m</small><span>■ `+G(`初期所有地`,`Landing zone`)+`　40 × 40 m</span></div></div>`}var C4=class{x=0;z=0;pick=``;center(e){let[t,n]=e.bounds;this.x=t+800*Math.floor((e.cam.x-t)/800),this.z=n+800*Math.floor((e.cam.z-n)/800),this.limit(e),this.pick=``}limit(e){e.terrain===4&&(this.x=Math.max(l[0],Math.min(l[2]-800,this.x)),this.z=Math.max(l[1],Math.min(l[3]-800,this.z)))}choose(e,t){let[n,r]=t.split(`,`).map(Number);m4(e,n,r)?(this.x=n,this.z=r,this.pick=``):_4(e,n,r)&&(this.pick=t)}pan(e,t){this.x+=[-1,0,1,0][t]*800,this.z+=[0,-1,0,1][t]*800,this.limit(e),this.pick=``}buy(e){let[t,n]=this.pick.split(`,`).map(Number);y4(e,t,n),this.choose(e,this.pick)}position(e,t){return L(this.x+800*(e*5-2),this.z+800*(t*5-2))}panel(e){let t=this.x-1600,n=this.z-1600,r=document.createElement(`canvas`);r.width=r.height=400;let i=r.getContext(`2d`),a=pe(e),o=``;for(let r=0;r<25;r++){let s=r%5,c=Math.floor(r/5),l=t+s*800,u=n+c*800,d=u4(l,u);if(e.terrain===4&&!m(l,u,800)){i.fillStyle=`#0b1929`,i.fillRect(s*80,c*80,80,80),o+=`<i></i>`;continue}let f=m4(e,l,u),p=_4(e,l,u);for(let e=0;e<20;e++)for(let t=0;t<20;t++){let n=be(L(l+e*40+20,u+t*40+20),a);i.fillStyle=n===1?`#1e78ad`:n===2?`#967e69`:f?`#37575d`:`#24384c`,i.fillRect(s*80+e*4,c*80+t*4,4,4)}o+=f||p?q(`tile:`+d,p?this.pick===d?`✓`:`＋`:``,f?`owned`:this.pick===d?`chosen`:`next`,G(`区画`,`Tile`)+` `+(l+400)/40+` / `+(u+400)/40):`<i></i>`}i.strokeStyle=`#a7d8e4`,i.lineWidth=1.7;for(let r of e.items){let e=(r.x-t)/10,a=(r.z-n)/10;if(r.b)i.beginPath(),i.moveTo(e,a),i.lineTo((r.b.x-t)/10,(r.b.z-n)/10),i.stroke();else{let[t,n]=z(r);i.fillStyle=[`#64deb2`,`#ffbc67`,`#68c7ff`,`#ccc`][`HWCT`.indexOf(r.k[0])],i.fillRect(e-t/20,a-n/20,t/10,n/10)}}let[s,c]=this.pick.split(`,`).map(Number),l=_4(e,s,c),{share:u,price:d}=l?v4(e,s,c):{share:0,price:0};for(let r of e.journal?.places||[])i.fillStyle=`#fff`,i.font=`bold 17px sans-serif`,i.fillText(r.name,(r.x-t)/10,(r.z-n)/10,130);return`<div class="survey"><div class="tiles" style="background-image:url(`+r.toDataURL()+`)">`+o+`</div><div class="parcelInfo"><b>↑ N　`+r4(h4(e)*400)+` m²</b><div class="compass">`+[`←`,`↑`,`→`,`↓`].map((e,t)=>q(`pan:`+t,e)).join(``)+`</div><small>20 × 20 m　`+(l?G(`平地`,`Flat`)+` ≈ `+Math.round(u*100)+`%`:``)+`</small>`+(l?q(`expand`,`＋ `+r4(d)+` G`,BigInt(d)>BigInt(e.cash)?`dim`:`on`).replace(`<button`,`<button data-price="`+d+`"`):`<strong>＋ `+G(`区画を選択`,`Select a tile`)+`</strong>`)+(e.terrain===4?`<div class="atlasButtons">`+q(`wholeMap`,G(`全域`,`Region`))+q(`landing`,G(`入植地`,`Start`))+`</div>`:``)+`</div></div>`}},w4=[10,11,12,30,31,32],T4=[33,34,35,36,37,38],E4=[14,15,16,39],e3=new Map([[10,`fire`],[33,`fire`],[11,`health`],[34,`health`],[12,`police`],[35,`police`],[30,`primary`],[31,`middle`],[32,`high`],[36,`college`],[37,`lab`],[38,`dome`],[14,`wheel`],[15,`aqua`],[16,`outlet`],[39,`arena`],[19,`villa`]]);function t3(e,t){if(!Number.isInteger(t)||t<0||!/^[HWC][1-7]$/.test(e))return!1;let n=+e[1];return t<=2||e===`W7`&&t===3||n===7&&t>=20&&t<=25?!0:e[0]===`H`?n===1?t>=17&&t<=19:t>=26&&t<=28:e[0]===`C`?t>=26&&t<=29||n>=5&&E4.includes(t):e===`W3`&&t===13||(n<=4?w4.includes(t)&&(t!==31||n>=2)&&(t!==32||n>=3):T4.includes(t))}function n3(e,t,n){let r=+e.k[1],i=e.k[0],a=r>=5,o=z(e)[0],s=e.seed+3107,c=(e,t)=>e[Math.floor(B(s+t)*e.length)],l=[],u=!1,d=!1,f=0,p=i===`W`&&B(s)<.45||i===`C`&&a&&B(s)<.22||e.k===`H1`&&B(s)<.035,m=(a?24:12)*40,h=new Set;if(t)for(let n of t.around(e,p?m-o/2:60)){if(n.b||n.id===e.id||!n.parcel||n.k[0]===`T`)continue;let t=I(e,n);if(t<=m&&p){let e=e3.get(n.look??-1);e&&h.add(e),n.k[0]===`H`&&f++}if(z(n)[0]!==o||t>o*1.48)continue;n.k===e.k&&l.push(n);let r=n.x-e.x,i=n.z-e.z,a=Math.abs(e.r%2?i:r),s=[i,-r,-i,r][e.r];Math.abs(a-o)<.001&&Math.abs(s)<.001&&e.r===n.r&&(u=!0),Math.abs(s+o)<.001&&a<.001&&(n.r+2)%4===e.r&&(d=!0)}if(e.k===`H1`)return!h.has(`villa`)&&B(s)<.035?19:c([0,1,2,17,17,18],2);let g=B(s);if(i===`W`||i===`C`&&a){let t=i===`W`;if(g<(t?d?.45:u?.35:.25:d?.22:u?.16:.1)){let r=(t?a?T4:w4:E4).filter(t=>t3(e.k,t)&&!h.has(e3.get(t)));if(r.length){let i=t&&f>=2?[11,30,31,32,34,36]:[];return!t&&n!==void 0&&[0,1,2,3].some(t=>be({x:e.x+Math.cos(t*Math.PI/2)*220,z:e.z+Math.sin(t*Math.PI/2)*220},n)===1)&&i.push(14,15),c([...r,...r.filter(e=>i.includes(e))],13)}}}if(i===`C`&&!a)return c([26,27,28,29],2);let _=Math.floor((e.x+470)/960)*739+Math.floor((e.z+470)/960)*199,v=l.sort((t,n)=>I(t,e)-I(n,e)||t.id-n.id)[0]?.look,y=[0,1,2];return e.k===`W7`&&y.push(3),e.k===`W3`&&y.push(13),i===`H`&&y.push(26,27,28),i===`C`&&y.push(26,27,28,29,26,27,28,29),r===7&&y.push(20,21,22,23,24,25),v!==void 0&&y.includes(v)&&l.filter(e=>e.look===v).length<2&&B(s+8)<.28?v:r===7&&(B(_+81)<.24||l.length>=2)&&B(s+3)<.5?c([24,25],4):c(y.filter(e=>e!==v),2)}function r3(e,t){return e.urban?(t[0]===`R`?A:t[0]===`T`?ee:j)[ae(t)]:t[0]==`R`?oe(t).Gm:t[0]==`T`?oe(t).terminal:F(t).price}var i3=(e,t,n)=>BigInt(Math.ceil(Math.max(0,n-(e.stock[t]||0))/1e3))*BigInt(r3(e,t)),a3=(e,t)=>(e.stock[t]||0)+(e.urban&&t!==`R8`?Math.floor(Number(e.cash)/r3(e,t))*1e3:0),o3=e=>e[0]==`R`?1e3:1;function s3(e,t,n=!1){if(t<0n||t>BigInt(e.cash))throw Error(`funds`);e.cash=String(BigInt(e.cash)-t),n&&(e.spent=String(BigInt(e.spent)+t))}function c3(e,t,n){let r=r3(e,t)*n;if(!Number.isSafeInteger(n)||n<=0||!Number.isSafeInteger(r)||!r)throw Error(`invalid`);let i=/^[HWC][1-7]$/.test(t),a=i?(e.bonus?.[t]||0)+n*(e.lv[`P`+t[1]]||0):0,o=Math.floor(a/100),s=(e.stock[t]||0)+n*o3(t)+o,c=(e.stock.R1||0)+(i?n*(e.lv.workshop||0)*(e.urban?4e4:1e3):0);if(![s,a,c].every(Number.isSafeInteger))throw Error(`invalid`);return s3(e,BigInt(r)),i&&((e.bonus??={})[t]=a%100,e.stock.R1=c,t[0]===`H`&&((e.arrivals??={})[t]=(e.arrivals[t]||0)+n+o)),e.stock[t]=s,o}function l3(e,t,n){let r=e.lv[t]||0,i=0,a=0;for(let o of(e.urban?M:k)[t].slice(r,r+n)){if(n===99&&BigInt(i+o)>BigInt(e.cash))break;i+=o,a++}return{total:i,count:a}}function u3(e,t,n){let{total:r,count:i}=l3(e,t,n);if(!i)throw Error(`funds`);if(s3(e,BigInt(r),!0),e.lv[t]=(e.lv[t]||0)+i,t.startsWith(`I`))for(let n of e.items)n.k===`H`+t[1]&&(e.pop[n.id]=Math.min(ne(e,n.k),e.pop[n.id]+Math.ceil(F(n.k).seats*i/20)))}function d3(e){let t={...e.stock},n=BigInt(e.cash)+BigInt(e.spent);for(let n of e.items)t[n.k]=(t[n.k]||0)+(n.mm||1);for(let[r,i]of Object.entries(t))n+=BigInt(i)*BigInt(r3(e,r))/BigInt(o3(r));return n}function f3(e,t,n,r=0,i,a=!1){let o=a?e=>e:se,s={k:t,x:o(n.x),z:o(n.z),id:e.next++,seed:e.next+e.seed,r};if(e.urban&&(s.parcel=!0),i){s.b={x:o(i.x),z:o(i.z)};let n=I(s,s.b);if(!n||t===`R8`&&n<12800)throw Error(`short`);let r=0,a=Math.ceil(n/2.5);s.layer=0;for(let n=0;n<a;n++){let i=be(R(s,s.b,(n+.5)/a),pe(e));if(t===`R8`&&(i=0),i===1&&ae(t)<3||i===2&&ae(t)!==5)throw Error(`blocked`);i&&(s.layer=i===1?1:-1),r+=1+i}s.mm=t===`R8`?0:Math.round(r*n*1e3/a)}return s}function p3(e,t,n){let[r,i,a,o]=st(t),[s,c,l,u]=e.bounds;if(r<s||i<c||a>l||o>u||!g4(e,t))throw Error(`blocked`);if(!t.b&&!(e.terrain===3&&r>-290&&a<290&&i>-245&&o<245)){for(let t=r;t<=a;t+=5)for(let n=i;n<=o;n+=5)if(be({x:t,z:n},pe(e)))throw Error(`blocked`)}let d=[];for(let e of n.around(t))if(e.id!==t.id){if(t.b&&e.b){let n=t.b.x-t.x,r=t.b.z-t.z;n*(e.b.z-e.z)===r*(e.b.x-e.x)&&n*(e.z-t.z)===r*(e.x-t.x)&&Math.abs(tt(e,t)-tt(e.b,t))>1e-8&&d.push(e)}else if(t.b||e.b){let n=t.b?t:e,r=t.b?e:t;r.k[0]!=`T`&&n.k!==`R8`&&it(n,r).g<-1e-5&&d.push(e)}else{let[t,n,s,c]=st(e);t<a&&s>r&&n<o&&c>i&&d.push(e)}}return d}var m3=()=>({add:[],remove:[],cuts:[]});function h3(e,t,n=!1,r=!1,i){let a=new Set(t.remove.map(e=>e.id)),o=a.size?e.items.filter(e=>!a.has(e.id)):e.items,s=new ct(i||!t.add.length?[]:o,i,a),c={...e.stock},l=new Set(e.cuts),u=0n;if(o.length+a.size!==e.items.length)throw Error(`blocked`);for(let e of t.remove)e.k!==`R8`&&(c[e.k]=(c[e.k]||0)+(e.mm||1));for(let n of t.add){if(p3(e,n,s).length)throw Error(`blocked`);!r&&e.urban&&/^[HWC]/.test(n.k)&&n.look===void 0&&(n.look=n3(n,s,pe(e))),s.add(n),n.k!==`R8`&&(c[n.k]=(c[n.k]||0)-(n.mm||1))}if(t.undo)for(let[e,n]of Object.entries(t.undo.units))c[e]=(c[e]||0)-n;let d={g:0n,units:{}},f=[];for(let[t,r]of Object.entries(c))if(r<0){if(!n&&!(e.urban&&/^R[1-7]$/.test(t)))throw Error(`empty`);let i=Math.ceil(-r/o3(t));e.urban&&t[0]===`R`&&(d.units[t]=i*1e3,d.g+=BigInt(i)*BigInt(r3(e,t))),u+=BigInt(i)*BigInt(r3(e,t)),c[t]+=i*o3(t),`HWC`.includes(t[0])&&f.push([t,i])}if(e.urban&&!t.undo&&d.g)for(let n of t.remove){if(!n.b||!t.add.some(e=>e.id===n.id&&ae(e.k)>ae(n.k)))continue;let r=r3(e,n.k);if(!r)continue;let i=Math.min(Math.floor(n.mm/1e3),Number(d.g/BigInt(r)))*1e3,a=BigInt(Math.floor(i/1e3)*r);d.units[n.k]=(d.units[n.k]||0)-i,c[n.k]-=i,u-=a,d.g-=a}if(r)return u;let p={...e,cash:String(u),stock:{...c},bonus:{...e.bonus},arrivals:{...e.arrivals}};for(let[t,n]of f)c3(p,t,n),p.stock[t]-=n,t[0]===`H`&&!e.lv[`I`+t[1]]&&(e.arrivals?.[t]===void 0?delete p.arrivals[t]:p.arrivals[t]=e.arrivals[t]);s3(e,u),t.undo&&(e.cash=String(BigInt(e.cash)+t.undo.g)),Object.keys(d.units).length&&(t.paid=d),f.length&&(c=p.stock,(Object.values(p.bonus).some(Boolean)||e.bonus)&&(e.bonus=p.bonus),Object.keys(p.arrivals).length&&(e.arrivals=p.arrivals));let m=new Set(t.add.map(e=>e.id));for(let e of l)e.split(`/`).some(e=>a.has(+e)&&!m.has(+e))&&!t.cuts.includes(e)&&t.cuts.push(e);for(let e of t.cuts)l.has(e)?l.delete(e):l.add(e);return e.stock=c,e.items=t.add.length?o.concat(t.add):o,e.cuts=[...l],u}var g3=e=>({...e.paid?{undo:e.paid}:{},add:e.remove,remove:e.add,cuts:[...e.cuts]});function _3(e,t,n,r){let i=Math.min(t.x,n.x),a=Math.min(t.z,n.z),o=Math.max(t.x,n.x),s=Math.max(t.z,n.z),c=[],l=0;for(let t of e.items){let[e,n,r,u]=st(t);if(e>o||r<i||n>s||u<a)continue;let d={...t};if(t.b){let e=rt(t,[i,a,o,s]);if(!e||e[1]<=e[0])continue;if(t.k===`R8`&&(e[0]||e[1]!==1)){l++;continue}Object.assign(d,R(t,t.b,e[0])),d.b=R(t,t.b,e[1])}else if(e<i||r>o||n<a||u>s){l++;continue}d.x-=i,d.z-=a,d.b&&={x:d.b.x-i,z:d.b.z-a},c.push(d)}let u=c.filter(e=>e.k===`R8`&&e.b&&[e,e.b].every(e=>c.some(t=>t.k===`T8`&&I(t,e)<8))),d=c.filter(e=>e.k===`R8`?u.includes(e):e.k!==`T8`||u.some(t=>I(e,t)<8||I(e,t.b)<8));l+=c.length-d.length,c=d;let f=new Set(c.map(e=>e.id));return{plan:{name:r,items:c,cuts:e.cuts.filter(e=>e.split(`/`).every(e=>f.has(+e)))},excluded:l}}function v3(e,t,n,r,i){function a(e){let t=i?-e.x:e.x,a=e.z;for(let e=0;e<r;e++)[t,a]=[-a,t];return{x:n.x+t,z:n.z+a}}let o=new Map,s=new Map,c=m3();for(let n of t.items){let t=f3(e,n.k,a(n),(r+(i?4-n.r:n.r))%4,n.b?a(n.b):void 0,n.curve);n.curve&&(t.curve=!0),n.stroke!==void 0&&(o.has(n.stroke)||o.set(n.stroke,t.id),t.stroke=o.get(n.stroke)),t.seed=n.seed,t.parcel=n.parcel,t.look=n.look,s.set(n.id,t.id),c.add.push(t)}for(let e of c.add.filter(e=>e.k===`R8`))if(![e,e.b].every(e=>c.add.some(t=>t.k===`T8`&&I(t,e)<8)))throw Error(`blocked`);return c.cuts=t.cuts.map(e=>{let[t,n]=e.split(`/`);return ot(s.get(+t),s.get(+n))}),c}function y3({a:e,b:t,pin:n}){let r=I(e,t);if(r<5)throw Error(`arcSize`);let i=R(e,t,et(((n.x-e.x)*(t.x-e.x)+(n.z-e.z)*(t.z-e.z))/(r*r),.12,.88)),a=(t.x-e.x)/r,o=(t.z-e.z)/r,s=(n.z-e.z)*a-(n.x-e.x)*o,c=L(i.x-o*s,i.z+a*s),l=[e];if(Math.abs(s)>=.25){let n=Math.min(32,Math.max(3,Math.ceil(Math.sqrt(Math.abs(s)/1.6))));for(let r of[-1,1])for(let c=1;c<=n&&(r!==1||c!==n);c++){let u=r===-1?c/n-1:c/n,d=R(i,r<0?e:t,Math.abs(u)),f=s*(1-u*u);l.push(L(d.x-o*f,d.z+a*f))}}return l.push(t),{points:l,handle:c}}function b3(e,t,n,r){let i={...n,b:r,k:t,id:-1,r:0,seed:0},a=[];for(let o of e.around(i)){if(!o.b||o.k===`R8`||o.k!==t&&(+t[1]>=5||+o.k[1]>=5)||o.curve||[o,o.b].some(e=>Math.abs((e.x-n.x)*(r.z-n.z)-(e.z-n.z)*(r.x-n.x))>1e-4))continue;let e=tt(o,i),s=tt(o.b,i);e!==s&&a.push([Math.min(e,s),Math.max(e,s)])}let o=[],s=0;for(let[e,t]of[...a.sort((e,t)=>e[0]-t[0]),[1,1]])e>s&&o.push([R(n,r,s),R(n,r,e)]),s=Math.max(s,t);return o}function x3(e,t,n,r,i){let a=ht(t,n,r,i);return a!==t&&I(e,a)>=5?a:void 0}function S3(e,t,n,r,i,a){let o=m3(),s=0,c=!1,l=new Set;for(let[u,d]of r){if(I(u,d)<.01)continue;let r=f3(e,n,u,0,d,i);i&&(r.curve=!0);for(let n of p3(e,r,t))n.b||!a?c=!0:l.add(n);o.add.push(r),s+=r.mm}return o.remove=[...l],{d:o,used:s,blocked:c||!o.add.length,missing:Math.max(0,s-a3(e,n))}}function C3(e){let t=e.add.filter(e=>e.b&&e.k!==`R8`);if(t.length)for(let e of t)e.stroke=t[0].id}function w3(e,t){let n=new Set(t.flatMap(e=>e.b&&e.stroke!==void 0?[e.stroke]:[])),r=new Set(t);if(n.size)for(let t of e)t.b&&t.stroke!==void 0&&n.has(t.stroke)&&r.add(t);return[...r]}var T3=[[3,6],[6,3],[6,6],[12,6],[6,12],[12,12]];function E3(e,t,{a:n,b:r},i,a,o){let s=I(n,r);if(s<20)throw Error(`gridSize`);let c=Math.round(Math.atan2(r.z-n.z,r.x-n.x)*4/Math.PI)*Math.PI/4,l=Math.round(Math.cos(c)*1.414),u=Math.round(Math.sin(c)*1.414),d=Math.hypot(l,u),[f,p]=T3[a].map(e=>Math.ceil((e*40+o)/d/2.5)*2.5),m=((i.z-n.z)*l-(i.x-n.x)*u)/d,h=Math.max(1,Math.round(s/d/f)),g=Math.max(1,Math.round(Math.abs(m)/d/p));if(Math.max(h,g)>12)throw Error(`gridLimit`);let _=(e,t)=>{let r=t*p*(m>=0?1:-1);return L(n.x+l*f*e-u*r,n.z+u*f*e+l*r)},v=[];for(let n=0;n<=h;n++)v.push(...b3(e,t,_(n,0),_(n,g)));for(let n=0;n<=g;n++)v.push(...b3(e,t,_(0,n),_(h,n)));return{edges:v,cols:h,rows:g}}function e6(e,t,n){if(e.items.length>400)return null;let r=dt({...e,cuts:[...e.cuts,n]}),i=0,a=new Set;for(let e of r.values())for(let t of e)a.add(t.to.id);let o=new Set;for(let[e,n]of t.net){n.length&&!r.has(e)&&i++;for(let e of n)a.has(e.to.id)||o.add(e.to.id)}return i+=o.size}function t6(e,t,n,r){let i=(t.trips.get(n.id)||[])[r];if(!i)return;let a=[],o=0,s=0,c=new Map(e.items.map(e=>[e.id,e]));for(let e of i.r.edges){let n=c.get(e.id);if(n?.b){s+=e.l,a.push({...n,...R(n,n.b,e.from),b:R(n,n.b,e.to)});for(let n of t.lanes.get(e.id)||[])Math.max(e.from,e.to)>n.from&&Math.min(e.from,e.to)<n.to&&(o=Math.max(o,n.pressure))}}return{parts:a,peak:o,length:s,to:i.r.to}}function n6(e,t,n,r=!1){let i=I(e,t);return(i/(r?40:1)).toFixed(1)+` m　`+N.filter(e=>e.width&&(r?[40,80,80,160][e.id]:e.width)<=i&&e.id<4).map(e=>n?e.name:[`Walk`,`Hover`,`Road`,`Express`][e.id]).join(` / `)}function r6(e,t,n){let r=rt({...n,...e,b:t},st(n));if(!r)return!1;let i=ue(t);return ue(n)>e.h+(i-e.h)*(i>e.h?r[0]:r[1])}function i6(e,t){let n={},r=0,i=0;for(let e of t.add)e.k!==`R8`&&(n[e.k]=(n[e.k]||0)+(e.mm||1));for(let[t,a]of Object.entries(n)){let n=Math.max(0,a-(e.stock[t]||0));t[0]===`R`?r+=Math.ceil(n/1e3):i+=n}return{len:r,n:i}}function a6(e,t,n){return[...t.around(n)].filter(t=>n.id!==t.id&&ut(n,t,pe(e))&&!e.cuts.includes(ot(n.id,t.id)))}function o6(e,t,n){let r=a6(e,t,n),i=r.filter(e=>e.k===`R1`),a=new Map,o=r.filter(e=>e.k===`R`+n.k[1]&&e.b).map(e=>({track:e,t:tt(n,e),m:0})),s=new Map;for(;o.length;){o.sort((e,t)=>t.m-e.m);let{track:r,t:i,m:c}=o.pop(),l=r.id+`@`+i;if((s.get(l)??1/0)<=c)continue;s.set(l,c);let u=a6(e,t,r).filter(e=>e!==n&&(e.k===n.k||e.k===r.k)).map(t=>({item:t,link:ut(r,t,pe(e))})).sort((e,t)=>Math.abs(e.link[0]-i)-Math.abs(t.link[0]-i));for(let e of[-1,1])for(let{item:t,link:n}of u){if((n[0]-i)*e<0)continue;let s=c+Math.abs(n[0]-i)*I(r,r.b);if(t.b)o.push({track:t,t:n[1],m:s});else{s<(a.get(t.id)?.distance??1/0)&&a.set(t.id,{item:t,distance:Math.round(s)});break}}}return{walk:i,neighbors:[...a.values()]}}function s6(e,t){let n=new Set;if(e.lv.local)for(let e of t.trips.values())for(let{r:t}of e)c6(t)&&n.add(t.to.id);return n}function c6(e){return e.to.k[0]===`C`&&+e.to.k[1]<=2&&e.edges.every(e=>e.k===0)&&e.edges.reduce((e,t)=>e+t.l,0)<=300}function l6(e){return e.journal??={notes:{},built:{},places:[],skyline:{}}}function u6(e,t){let n=l6(e),r=new Set(t.remove.map(e=>e.id));for(let i of t.add)r.has(i.id)||!i.b&&n.built[i.id]==null&&(n.built[i.id]=Math.round(e.age*3600));if(n.bridge||!t.add.some(e=>e.layer===1)&&!t.cuts.length)return;let i=[...new Set([...t.add,...e.items].filter(e=>e.b&&e.layer===1))],a=pe(e),o=new Set(e.cuts),s=[];for(let e of i)for(let t of[e,e.b])be(t,a)||s.push({i:e,at:t,m:0,start:t});let c=new Set;for(let t=0;t<s.length;t++){let{i:r,at:l,m:u,start:d}=s[t],f=r.id+`@`+(l===r);if(c.has(f))continue;c.add(f);let p=l===r?r.b:r,m=I(l,p),h=Math.ceil(m/2.5),g=u;for(let e=0;e<h;e++)be(R(l,p,(e+.5)/h),a)===1&&(g+=m/h);if(!be(p,a)&&I(d,p)>2.5&&g>0){n.bridge={m:Math.round(g),pop:Math.floor(w6(e))};return}for(let e of i){if(e===r||o.has(ot(r.id,e.id)))continue;let t=I(p,e)<.01?e:I(p,e.b)<.01?e.b:void 0;t&&ut(r,e,a)&&s.push({i:e,at:t,m:g,start:d})}}}function d6(e){let t=Array(96).fill(0);for(let n of e.items){if(n.b)continue;let r=z(n)[0],i=t=>Math.floor((t-e.bounds[0])/(e.bounds[2]-e.bounds[0])*96);for(let e=Math.max(0,i(n.x-r/2));e<=Math.min(95,i(n.x+r/2));e++)t[e]=Math.max(t[e],Math.round(ue(n)))}return t}function f6(e,t){let n=e.items.filter(t=>t.k[0]===`H`&&e.pop[t.id]>=1).sort((e,t)=>Math.hypot(t.x,t.z)-Math.hypot(e.x,e.z));for(let r of n.slice(0,1)){let[n,i]=z(r);for(let a of[1,-1])for(let o of[L(r.x,r.z+a*(i/2+2)),L(r.x+a*(n/2+2),r.z)])if(!(o.x<e.bounds[0]||o.z<e.bounds[1]||o.x>e.bounds[2]||o.z>e.bounds[3]||be(o,pe(e)))&&![...t.around({...r,...o})].some(e=>!e.b&&nt(o,e)<.01))return{...o,h:1.7,pitch:9,yaw:Math.atan2(r.x-o.x,o.z-r.z)*180/Math.PI,fov:68}}}function p6(e){let t=Array(7).fill(0);for(let n of e.items)`HWC`.includes(n.k[0])&&t[n.k[1]-1]++;let n=Math.max(...t);return n?`S`+(t.indexOf(n)+1):`—`}function m6(e){let t=document.createElement(`canvas`);return t.width=512,t.height=Math.round(512*e.height/e.width),t.getContext(`2d`).drawImage(e,0,0,t.width,t.height),t.toDataURL(`image/jpeg`,.78)}function h6(e,t){if(!t.b)return``;let n=t=>Number((t/(e.urban?40:1)).toFixed(e.urban?2:0)),r=I(t,t.b);if(t.k===`R8`||(t.mm??0)/1e3-r<.5)return n(r)+` m`;let i=Math.ceil(r/2.5),a=0,o=0;for(let n=0;n<i;n++){let s=be(R(t,t.b,(n+.5)/i),pe(e));s===1&&(a+=r/i),s===2&&(o+=r/i)}return[n(r-a-o)+`m`,a?`≈`+n(a)+`m ×2`:``,o?`▲`+n(o)+`m ×3`:``].filter(Boolean).join(` + `)}function g6(e,t){return 1+(e.lv[t]||0)*(b.skills.find(e=>e.id===t)?.gain??b.special.gain)}var _6=e=>b.factor*e/(1+e/b.knee)**b.alpha,v6=e=>b.fillHours/g6(e,`settle`);function y6(e){return!!e.epoch&&e.epoch.routing!==4}function b6(e,t){return y6(e)?v6(e)/8:(e.items.length>=2048?25:e.items.length>=256?15:e.items.length>16?10:1)*2**Math.max(0,1+Math.floor((t-240)/24))/3600}function x6(e,t,n){let r=e.pop[t.id]||0;if(!n)return r;let i=ne(e,t.k);if(y6(e))return i-(i-r)*Math.exp(-n/v6(e));let a=(i-r)*2**(-n*3600*g6(e,`settle`)/S[t.k[1]-1]);return a<.5?i:i-a}function S6(e,t){let n=t*g6(e,`yield`);return y6(e)?_6(n):n*3600}function C6(e,t,n=0,r,i,a,o=1/0){let s=y6(e),c=0,l=new Map,u=new Map,d=new Map,f=[],p=new Map,m=g6(e,`turn`),h=g6(e,`speed`),g=g6(e,`capacity`),_=t=>g*(t>=4&&t<=6?1+(e.lv.train||0)*.1:1),v=(t,n)=>t===n?0:N[t].wait/(n<0?1:1+(e.lv.relay||0)*.1),y=e=>e.edges.some(e=>e.k===4),x=!1;for(let[i,a]of t){let t=F(i.k),o=x6(e,i,n);!s&&a.length&&(c+=o),r?.set(i.id,s||!a.length?0:o*E);for(let n of[!0,!1]){let r=a.filter(e=>e.to.k[0]===`W`===n),s=o*t.out*(n?b.work:b.shop);if(!(!r.length||s<=0)){for(let{to:t}of r)if(!p.has(t)){let r=F(t.k);p.set(t,ne(e,t.k)*m/(n?r.workHours:r.shopHours))}r.length>1&&(x=!0),f.push({options:r,a:s,h:i,r:r[0],w:n})}}}let S=[],C=new Map,w=x?5:1;function T(e){let t=0,n=1,r=-1;for(let i of e.edges){let e=N[i.k],a=(C.get(pt(i))||0)/(e.cap*_(i.k));t+=((e.kph?i.l/1e3/e.kph/h:0)+v(i.k,r))*(1+.6*a**3),n=Math.max(n,a),r=i.k}return(1+t)**2*n}let O=new Map(p);for(let e=0;e<w;e++){if(e){for(let[t,n]of d)C.set(t,e===1?n:((C.get(t)||0)+n)/2);d.clear();for(let[e,t]of O)p.set(e,t);S=[]}let t=o/2,n=f.map(e=>({...e}));for(let e=0;n.length&&e<16;e++){let e=new Map,r=[];for(let i of n){let n=i.options.filter(e=>p.get(e.to)>1e-8&&(t>1e-8||!y(e)));if(!n.length)continue;let a=new Set,o=[];for(let e of n)(a.size!==4||a.has(e.to))&&(a.add(e.to),o.push(e));let s=o.map(e=>F(e.to.k).appeal/T(e)/o.filter(t=>t.to===e.to).length),c=s.reduce((e,t)=>e+t,0);o.forEach((t,n)=>{let a=i.a*s[n]/c;r.push({q:i,b:{h:i.h,w:i.w,r:t,a}}),e.set(t.to,(e.get(t.to)||0)+a)})}if(!r.length)break;for(let{b:t}of r)t.a*=Math.min(1,p.get(t.r.to)/e.get(t.r.to));if(Number.isFinite(t)){let n=r.reduce((e,{b:t})=>e+(y(t.r)?t.a:0),0);if(n>t)for(let{b:e}of r)y(e.r)&&(e.a*=t/n);t=Math.max(0,t-n),e.clear();for(let{b:t}of r)e.set(t.r.to,(e.get(t.r.to)||0)+t.a)}for(let{q:e,b:t}of r){e.a-=t.a,S.push(t);for(let e of t.r.edges){let n=pt(e);d.set(n,(d.get(n)||0)+t.a)}}for(let[t,n]of e)p.set(t,Math.max(0,p.get(t)-n));n=n.filter(e=>e.a>1e-8)}}let k=0;for(let t of[!0,!1])for(let{h:o,r:c,w:f,a:p}of S){if(f!==t)continue;let g=0,y=0,x=-1;for(let e of c.edges){let t=N[e.k],n=d.get(pt(e))/(_(e.k)*t.cap);if(g=Math.max(g,n),y+=((t.kph?e.l/1e3/t.kph/h:0)+v(e.k,x))*(1+.6*n**3),x=e.k,i){let t=i.get(e.id)??[],r=Math.min(e.from,e.to),a=Math.max(e.from,e.to);t.some(e=>e.from===r&&e.to===a)||t.push({from:r,to:a,pressure:n}),i.set(e.id,t)}l.set(e.id,Math.max(l.get(e.id)||0,Math.min(1,n)))}let S=F(o.k),C=F(c.to.k),w=p/Math.max(1,g)/(1+2*y*.23*S.out);if(f){let t=x6(e,o,n);u.set(o,(u.get(o)||0)+w/(t*b.work*S.out))}else w*=b.baseShop+(1-b.baseShop)*(u.get(o)||0);let T=w*(f?C.jobG*g6(e,`work`):C.shopG*g6(e,`shop`))*(g6(e,`S`+o.k[1])+g6(e,`S`+c.to.k[1]))/2;if(a&&w>0){let e=a.get(o.id)||[],t=e.find(e=>e.r===c);t?t.n+=w:e.push({r:c,n:w}),a.set(o.id,e)}let E=1+(!f&&u.get(o)?(e.lv.link||0)*.02:0)+(!f&&c6(c)?(e.lv.local||0)*.03:0)+(f&&+o.k[1]<=3&&+c.to.k[1]>=5?(e.lv.duet||0)*.03:0);k+=T*E,r&&r.set(o.id,(r.get(o.id)||0)+T*E*(s?1:D)),l.set(c.to.id,(l.get(c.to.id)||0)+w*(f?C.workHours:C.shopHours)/(ne(e,c.to.k)*m))}let A=s?k:c*E+k*D;return{rate:S6(e,A),flow:l,gross:k,production:A}}function w6(e){return Object.values(e.pop).reduce((e,t)=>e+t,0)}function T6(e){let t=e.items.filter(e=>e.k[0]===`H`),n={...e.pop};e.pop={};for(let r of t)e.pop[r.id]=n[r.id]||0,delete n[r.id];e.waiting+=Object.values(n).reduce((e,t)=>e+t,0);for(let n of t){let t=Math.min(e.waiting,ne(e,n.k)-e.pop[n.id]);e.waiting-=t,e.pop[n.id]+=t}}var E6=class{c;net;index;rate=0;flow=new Map;lanes=new Map;trips=new Map;contributions=new Map;stationary=!1;vacancies=[];growing=new Map;fixedProduction=0;rewardNotice=0;award(){let e=this.c;e.peak=Math.max(e.peak,Math.floor(w6(e)));let t=0;for(let[n,r]of T){if(n>e.peak)break;n<=(e.rewardedThrough??0)||(t+=r,e.rewardedThrough=n)}t&&(e.cash=String(BigInt(e.cash)+BigInt(t)),this.rewardNotice+=t)}constructor(e,t){this.c=e,this.index=t??new mt(e),this.net=this.index.routes,this.refresh(!1)}refresh(e=!0,t){let n=this.c;if(!e&&this.stationary)return;if(e){if(delete n.epoch,t&&this.stationary){for(let e of t.remove)e.k[0]===`H`&&(n.waiting+=n.pop[e.id],delete n.pop[e.id]);for(let e of t.add)if(e.k[0]===`H`){let t=Math.min(n.waiting,ne(n,e.k));n.waiting-=t,n.pop[e.id]=t}}else T6(n);if(t&&n.arrivals)for(let e of t.add)e.k[0]===`H`&&!t.remove.some(t=>t.id===e.id)&&(n.arrivals[e.k]||0)>(n.stock[e.k]||0)&&(n.arrivals[e.k]--,n.pop[e.id]=Math.min(ne(n,e.k),n.pop[e.id]+Math.ceil(F(e.k).seats*(n.lv[`I`+e.k[1]]||0)/20)))}let r=e&&t?this.index.patch(n,t,this.vacancies):void 0,i;if(e&&!t&&(this.index=new mt(n)),this.net=this.index.routes,r){for(let e of r.seen)this.flow.delete(e.id),this.lanes.delete(e.id),this.trips.delete(e.id),this.contributions.delete(e.id);let e=C6(n,r.patch,0,this.contributions,this.lanes,this.trips);for(let[t,n]of e.flow)this.flow.set(t,n);let t=0;for(let e of n.items)e.k[0]===`H`&&(t+=this.contributions.get(e.id)||0);i=S6(n,t)}else{this.contributions.clear(),this.lanes.clear(),this.trips.clear();let e=C6(n,this.net,0,this.contributions,this.lanes,this.trips);this.flow=e.flow,i=e.rate}for(let e of this.trips.values())e.sort((e,t)=>t.n-e.n);if(this.vacancies=n.items.filter(e=>e.k[0]===`H`&&n.pop[e.id]<ne(n,e.k)),this.stationary=this.vacancies.length===0,this.growing.clear(),this.fixedProduction=0,!this.stationary){let e=this.index.connected(this.vacancies);for(let[t,n]of this.net)e.has(t)?this.growing.set(t,n):this.fixedProduction+=this.contributions.get(t.id)||0}this.award(),n.epoch||={routing:4,offset:0,left:i,right:this.future(i,0)};let a=n.epoch;this.rate=a.left+(a.right-a.left)*(a.offset%1),n.high=Math.max(n.high,this.rate)}future(e,t){if(!this.growing.size)return e;let n=C6(this.c,this.growing,b6(this.c,t));return S6(this.c,n.production+this.fixedProduction)}tick(e){let t=this.c,n=Math.max(0,e-t.last)/36e5;t.last=Math.max(t.last,e);let r=y6(t);t.play&&n&&this.accrue(n,e),r&&(delete t.epoch,this.stationary=!1,this.refresh(!1))}accrue(e,t){let n=this.c,r=n.epoch,i=y6(n)?128:432,a=e,o=0;n.age+=e;let s=this.vacancies;function c(e){for(let t of s)n.pop[t.id]=x6(n,t,e)}for(;a>0&&r.offset<i&&r.left!==r.right;){let e=Math.floor(r.offset)+1,t=b6(n,e-1),s=Math.min(a,(e-r.offset)*t),l=r.left+(r.right-r.left)*(r.offset%1);r.offset=s===a?Math.min(e,r.offset+s/t):e,this.rate=r.left+(r.right-r.left)*(r.offset-e+1),o+=s*(l+this.rate)/2,a-=s,c(s),r.offset===e&&(r.left=r.right,r.right=r.offset>=i?r.left:this.future(r.left,e))}a>0&&(o+=a*this.rate,c(a));let l=Math.floor(o),u=n.frac+(o-l),d=BigInt(l)+BigInt(Math.floor(u));n.frac=u%1,n.cash=String(BigInt(n.cash)+d),n.earned=String(BigInt(n.earned)+d),n.high=Math.max(n.high,this.rate),this.award();for(let e of[1e4,1e6,Te,1e8])n.peak>=e&&!n.milestones[e]&&(n.milestones[e]=t,l6(n).skyline[e]=d6(n))}};function eb(e){let t=H(`Meridian`,13,e);t.cash=`700000000`;let n=m3();for(let e of[-800,800]){n.add.push(f3(t,`T5`,L(e,700))),n.add.push(f3(t,`R4`,L(e-370,700),0,L(e+370,700)));for(let r of[-1,1])for(let i of[-1,1]){let a=e<0?`H7`:r===1?`W7`:`C7`,o=f3(t,a,L(e+i*165,700+r*167.5));e<0&&(t.pop[o.id]=F(a).seats),n.add.push(o)}}return n.add.push(f3(t,`R5`,L(-800,700),0,L(-800,375)),f3(t,`R5`,L(-800,375),0,L(800,375)),f3(t,`R5`,L(800,375),0,L(800,700))),h3(t,n,!0),t.cam={...t.cam,x:0,z:600,pitch:78,h:1440,yaw:0},t.views.unshift({name:`Meridian`,time:e,x:-760,z:732,h:6,yaw:-50,pitch:0,fov:70}),t}function tb(e){let t=e.c.items.filter(e=>e.k===`T5`),n=N[4].cap*(1+.1*(e.c.lv.train||0)),r={...e.c,items:e.c.items.filter(e=>e.k!==`R5`)},i=f3(r,`R4`,L(-430,700),0,L(430,700));r.items.push(i);let a=dt(r),o=new Map([...e.net].map(([e,t])=>[e,[...t,...(a.get(e)||[]).filter(e=>e.edges.some(e=>e.id===i.id))]]));function s(t){let n=new Map,r=new Map,{rate:a}=C6(e.c,o,0,void 0,r,n,t),s=0,c=0;for(let e of n.values())for(let{r:t,n}of e)t.edges.some(e=>e.k===4)?s+=n*2:t.edges.some(e=>e.id===i.id)&&(c+=n*2);return{flow:s,viaRoad:c,rate:a,pressure:Math.max(0,...(r.get(i.id)||[]).map(e=>e.pressure))}}let c=s(1/0),l=s(n);return{stops:t.length,throughput:c.flow,limit:n,served:l.flow,open:c,capped:l}}var nb={H1:[[[0,0,22,15,1]],[[-12,-11,21,14,1],[7,-9,9,10,.49]],[[-11,5,14,17,1],[11,5,14,17,.8]]],W1:[[[2,0,26,16,1]],[[-9,-7,20,17,1],[11,-12,9,12,.62]],[[-12,3,15,25,1],[5,-5,18,9,.53]]],C1:[[[0,4,26,12,.8]],[[-11,-6,21,21,1]],[[-10,0,14,15,.85],[10,0,14,15,.85]]],H2:[[[0,-16,41,18,1],[0,16,41,18,.78]],[[-14,-24,28,17,.72],[10,0,31,16,1],[-7,26,30,18,.86]],[[0,-26,52,15,1],[-19,3,14,39,.7],[19,3,14,39,.7]]],W2:[[[1,-12,42,26,1],[-12,17,22,18,.56]],[[-17,5,19,45,1],[17,5,19,45,.86]],[[-10,0,31,53,.48],[16,-13,14,23,1]]],C2:[[[0,25,53,18,1],[0,0,36,18,.64]],[[-6,-19,45,19,1],[-19,10,17,32,.61]],[[-15,-4,20,56,1],[14,10,20,34,.75]]],H3:[[[0,-25,58,20,1],[0,0,66,20,.68],[0,25,76,20,.4]],[[-23,-11,29,40,1],[21,10,31,38,.72]],[[0,-33,70,17,1],[-27,2,20,44,.65],[27,2,20,44,.64],[0,34,33,14,.32]]],W3:[[[0,-5,66,25,1],[-12,23,36,17,.38]],[[0,0,38,53,1],[-35,0,18,42,.33],[35,0,18,42,.33]],[[-23,-8,27,49,1],[23,8,27,49,.84]]],C3:[[[0,0,74,54,1]],[[-27,0,31,40,.72],[27,0,31,40,1]],[[0,-26,66,22,1],[0,0,78,20,.67],[0,26,85,20,.37]]]};function rb(e){return Math.floor(B(e.seed+73)*3)}function ib(e,t){for(;rb(e)!==t;)e.seed++}function ab(e,t,n,r,i,a,o,s,c,l,u=0){let d=`HWC`.indexOf(t.k[0]),f=Number(t.k[1]),p=rb(t),m=nb[t.k][p],h=t.r*Math.PI/2,g=Math.cos(h),_=Math.sin(h),v=ue(t),y=0xdbe3e8,b=8689577,x=4279900,S=2176844,C=(B(t.seed+30)-.5)*f*3,w=(B(t.seed+67)-.5)*f*3;function T(n,r,a,o,s,c,l,u=0,d=0,f=0){n+=C,r+=w,e.box(t.x+n*g-r*_,a,t.z+n*_+r*g,o,c,s,i?l===y?8554119:l===S?3422530:5658974:l,h+f,u,i?0:d)}function E(e,t,n,r,i,a,o,s){T((e+n)/2,(t+r)/2,a,Math.hypot(n-e,r-t),i,o,s,0,0,Math.atan2(r-t,n-e))}for(let e of o){let i=(e.x-t.x)*g+(e.z-t.z)*_-C,a=(e.z-t.z)*g-(e.x-t.x)*_-w,o=1/0,s=0,c=0;for(let[e,t,n,r]of m)for(let[l,u]of[[e,t+r/2],[e,t-r/2],[e+n/2,t],[e-n/2,t]]){let e=Math.hypot(l-i,u-a);e<o&&(o=e,s=l,c=u)}if(r&&n&&l){let n={x:t.x+(s+C)*g-(c+w)*_,z:t.z+(s+C)*_+(c+w)*g};l.some(e=>Math.hypot(e.door.x-n.x,e.door.z-n.z)<1)||l.push({door:n,street:e,angle:Math.atan2(e.z-n.z,e.x-n.x),seed:t.seed})}if(E(i,a,s,c,3.6,.03,.07,9675439),n&&E(i,a,s,c,.23,.105,.014,0xa5c9cb),d===1&&n){let e=Math.atan2(c-a,s-i);for(let t of[-1,1]){let n=t*Math.sin(e),r=-t*Math.cos(e);E(i+n,a+r,s+n,c+r,.16,.109,.008,4543331)}}}for(let[e,[i,o,l,h,g]]of m.entries()){let m=v*g,_=d===2?Math.min(l,h)*.32:d===1?.78:Math.min(l,h)*.16,C=d===2&&p===1&&f===1,w=C?-1:_;if(T(i,o,0,l+3.3,h+3.3,.12,x,_+.8),T(i,o,.12,l+1.2,h+1.2,.78,b,w),T(i,o,.9,l,h,m-1,S,w,r),n&&u&&T(i,o+Math.sign(u)*(h*.5+.05),.71,l*.7,.1,.43,b,0,-Math.abs(u)*.1),T(i,o,m-.3,l+1.2,h+1.2,.68,y,w),T(i,o,m+.38,l-1.2,h-1.2,.16,0xb1bec9,w),d===0){T(i+1,o,m+.54,l*.43,h*.43,.48,x,1);for(let e of[-1,1])T(i+1+e*l*.1,o,m+1.02,l*.175,h*.37,.12,4349558,.35)}else if(d===1){T(i,o,m+.54,l*.56,h*.63,.4,x,.32);for(let e=-2;e<=2;e++)T(i+e*l*.1,o,m+.94,l*.064,h*.55,.59,b,.25)}else T(i,o,m+.54,l*.69,h*.72,.7,b,-1),T(i,o,m+1.24,l*.57,h*.6,.55,4350586,-1),T(i,o,m+1.79,l*.4,h*.44,.18,9679809,-1);!e&&s&&T(i-l*.3,o,m+.54,l*.25,h*.5,1+Math.ceil(s/3),y,.62);for(let e of[-1,1])if(C)T(i,o+e*h*.5,m-.15,2,.3,.37,a,0,-.4);else for(let t of[-1,1])T(i+t*(l/2-_-.1),o+e*(h/2-.14),m-.26,Math.max(.8,_*.95),.31,.42,a,0,-.6,-t*e*Math.PI/4);if(n){for(let e=1;e<Math.round(m/3.8);e++)T(i,o,e*m/Math.round(m/3.8),l+.4,h+.4,d===1?.18:.5,y,w);for(let e of[-1,1]){for(let t=-1;t<=1;t+=2)T(i+t*(l/2-_-.45),o+e*h*.5,.82,.64,.62,m-.9,y,.11),T(i+e*l*.5,o+t*(h/2-_-.5),.82,.7,.73,m-.9,b);if(d===1)for(let t=-2;t<=2;t++)T(i+t*l*.14,o+e*h*.5,1,.38,.63,m-.86,b);let t=o+e*h/2;T(i,t,.1,4.4,3,.28,b,.26);for(let n of[-1,1])T(i+n*2,t+e*1,.38,.07,.07,.98,b),T(i+n*2,t+e*.7,1.36,.09,1.2,.07,y);T(i,t,.32,3.9,1.7,2.86,y,.35),T(i,t+e*.9,.35,2.7,.22,2.46,x),T(i,t+e*1.02,.36,2,.08,2.26,S),T(i,t+e*1.1,.4,.09,.04,2.2,b),T(i,t+e*1.35,3.16,d===2?l*.79:5.1,d===2?4.4:2.9,.29,y,.21),T(i,t+e*1.15,2.91,d===2&&c?3.1:1.15,.17,.14,a,0,r?-.52:0);for(let e of[-1,1])T(i+e*l/2,o,.2,1.6,3,2.82,b,.16);r&&T(i,t+e*2,.12,3.4,2,.03,0x9cafa8,.6,-.13)}if(t.id<=4&&e===0){let e=[``,`010110010010111`,`111001111100111`,`111001111001111`,`101101111001001`][t.id];for(let t of[-1,1]){T(i-1.48*t,o+t*(h*.5+.91),1.72,.7,.14,1.03,x);for(let n=0;n<e.length;n++)e[n]===`1`&&T(i-1.48*t+(n%3-1)*t*.16,o+t*(h*.5+1),2.47-Math.floor(n/3)*.16,.14,.05,.15,y)}}t.seed%5==0&&T(i+l*.26,o-h*.5-.05,m-2.1,l*.13,.09,1.3,0xb5c6ce)}}for(let e=1;e<m.length;e++){let[t,n,,,r]=m[e-1],[i,a,,,o]=m[e],s=d===1&&f>=2&&p===f-1?v*Math.min(r,o)*.61:.1;E(t,n,i,a,4,s,2.74,x),E(t,n,i,a,4.4,s+2.74,.3,y)}}function ob(e,t){let n=xe(`Arcadia`,7,e);n.cash=`1200000000`;let r=[],i=(e,t,i,a)=>r.push(f3(n,e,L(t,i),0,L(a,i)));n.views=[];for(let a=1;a<=3;a++){let o=490+a*230;i(`R1`,-635,o,635);for(let i=0;i<3;i++){for(let e=0;e<3;e++){let t=`HWC`[i]+a,s=f3(n,t,L((i-1)*420+(e-1)*132,o-F(t).depth/2-Math.ceil(N[0].width/5)*2.5));ib(s,e),i||(n.pop[s.id]=F(t).seats),r.push(s)}n.views.push({name:`S`+a+` `+(t?[`住宅`,`職場`,`商業`]:[`Homes`,`Work`,`Shops`])[i],x:(i-1)*420,z:o+74,h:13+a*10,pitch:-10,yaw:0,fov:84,time:e})}}for(let e=0;e<7;e++){let t=380-e*63;if(i(`R`+(e+1),780,t,1520),e>=4)for(let i of[800,1500])r.push(f3(n,`T`+(e+1),L(i,t)))}r.push(f3(n,`T8`,L(1500,-95)));for(let[e,t]of[840,1020,1290].entries()){let i=[`H1`,`H3`,`H7`][e],a=f3(n,i,L(t,380+F(i).depth/2+Math.ceil(N[0].width/5)*2.5));n.pop[a.id]=F(i).seats,r.push(a)}return n.views.unshift({name:t?`道幅と住宅`:`Road scale`,x:1560,z:423,h:21,pitch:0,yaw:-73,fov:70,time:e}),h3(n,{...m3(),add:r},!0),n.cam={...n.cam,x:0,z:900,pitch:62,yaw:0,h:760},n}var sb=0xdce5eb,cb=8557735,lb=3688542,ub=1321794,db=[4779675,0xffb13f,5688063,6482687],fb=[0xb7c4ce,0xb7c4ce,0xb7c4ce,6482687],pb={value:.86},mb={value:1},hb=class{pos=[];colors=[];indices=[];uv=[];lit=[];finishes=[];box(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=o===ub||o===2176844?3:o===cb||o===8689577?2:+(o===sb||o===0xdbe3e8),d=new sc(o),f=Math.cos(s),p=Math.sin(s),m=Math.min(c,r*.35,a*.35),h=r/2,g=a/2,_=c<0?Array.from({length:16},(e,t)=>[h*Math.cos(t*Math.PI/8),g*Math.sin(t*Math.PI/8)]):m?[[-h+m,-g],[h-m,-g],[h,-g+m],[h,g-m],[h-m,g],[-h+m,g],[-h,g-m],[-h,-g+m]]:[[-h,-g],[h,-g],[h,g],[-h,g]],v=([r,i],a,o,s,c)=>{this.pos.push(e+f*r-p*i,t+a,n+p*r+f*i),this.colors.push(d.r,d.g,d.b),this.uv.push(o,s),this.lit.push(c),this.finishes.push(u)};for(let e=0;e<_.length;e++){let t=_[e],n=_[(e+1)%_.length],r=this.pos.length/3,a=Math.round(Math.hypot(n[0]-t[0],n[1]-t[1])/1.6),o=Math.max(1,Math.round(i/3.5));v(t,0,0,0,l),v(t,i,0,o,l),v(n,i,a,o,l),v(n,0,a,0,l),this.indices.push(r,r+1,r+2,r,r+2,r+3)}let y=this.pos.length/3;_.forEach((e,t)=>{v(e,i,0,0,Math.min(0,l)),t>1&&this.indices.push(y,y+t,y+t-1)})}mesh(){let e=new su;for(let[t,n,r]of[[`position`,this.pos,3],[`color`,this.colors,3],[`uv`,this.uv,2],[`lights`,this.lit,1],[`finishId`,this.finishes,1]])e.setAttribute(t,new bl(n,r));e.setIndex(this.indices),e.computeVertexNormals();let t=new om({vertexColors:!0,roughness:.68});t.onBeforeCompile=e=>{e.uniforms.windowTint=pb,e.uniforms.windowGain=mb,e.vertexShader=`attribute float lights; attribute float finishId; varying vec3 win; varying float finish;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 win=vec3(uv,lights); finish=finishId;`),e.fragmentShader=`varying vec3 win; varying float finish; uniform float windowTint,windowGain;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor=finish>2.5?.19:finish>1.5?.48:finish>.5?.93:.68;
        
        `).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
 if(finish>1.5 && finish<2.5) metalnessFactor=.36;`).replace(`#include <emissivemap_fragment>`,`
 if(finish>2.5){
    vec3 rv=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float grazing=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
    totalEmissiveRadiance+=vec3(.085,.15,.23)*(.13+grazing*.39+.32*exp(-abs(rv.y)*7.));
 }
 if(win.z<0.)totalEmissiveRadiance+=diffuseColor.rgb*(-win.z*1.7);
 if(win.z>0.){
 float k=floor(win.z);vec2 p=fract(win.xy);
 float v=fract(sin(dot(floor(win.xy/vec2(k==1.?1.:k==2.?3.:5.,1.)),vec2(12.9898,78.233)))*43758.5453);
 vec3 lamp=k<2.?vec3(1.,.62,.27):k<3.?vec3(.56,.8,1.):vec3(.42,1.,.95);
 vec3 tint=k<2.?vec3(.16,.89,.52):k<3.?vec3(1.,.54,.16):vec3(.14,.65,1.);
 // The stable tint mask is independent of occupancy.
 float group=fract(sin(dot(floor(win.xy),vec2(37.925,19.17)))*21741.91);
 lamp=mix(lamp,tint,step(1.-windowTint,group));
 float mask=step(.16,p.x)*step(p.x,.82)*step(.32,p.y)*step(p.y,.87);
 if(k==2.)mask=step(.28,p.x)*step(p.x,.75)*step(.07,p.y);
 // Fade unresolved window grids towards their area average to avoid moire.
 float amount=fract(win.z);
 float brightness=.005+step(v,amount)*(.12+.12*fract(v*31.));
 float unresolved=smoothstep(.42,1.35,max(fwidth(win.x),fwidth(win.y)));
 // Group distant windows into stable sparse banks instead of a uniform glow.
 vec2 bank=floor(win.xy/vec2(4.,2.));
 float bankKey=fract(sin(dot(bank,vec2(47.21,36.83)))*24123.6);
 float distant=amount*.012+step(bankKey,amount*.53)*(.13+.08*group);
 float interior=step(.09,fract(p.x+normalize(vViewPosition).x*.17));
 float shine=mix(brightness*mask*(.62+.38*interior),distant,unresolved);
 totalEmissiveRadiance+=lamp*shine*windowGain*(1.-.44*smoothstep(180.,1600.,length(vViewPosition)));
 }`)};let n=new ud(e,t);return n.castShadow=n.receiveShadow=!0,n}};function gb(e,t,n,r,i,a=[],o=0,s=!1,c,l=0){let[u,d]=z({...t,r:0}),f=ue(t),p=`HWCT`.indexOf(t.k[0]),m=+t.k[1],h=B(t.seed),g=t.r*Math.PI/2,_=i&&i!=t.k[0],v=fb[p],y=_||!r?0:p+1+Math.min(1,r)*.29,b=(n,r,i,a,o,s,c,l=0,u=1.4)=>e.box(t.x+n*Math.cos(g)-r*Math.sin(g),i,t.z+n*Math.sin(g)+r*Math.cos(g),a,s,o,_?c===sb?7566713:c===ub?3553338:c===lb?2698544:4803405:c,g,u,_?0:l);function x(n,r,a,o,s,c){let l=Math.min(o,s),u=Math.min(i?2.5:1.65,l*(i?.095:.063)),d=Math.max(c,u*.9);for(let c of[-1,1])for(let f of[-1,1]){let m=n+c*(o/2-d/2-u*.36),h=r+f*(s/2-d/2-u*.36);e.box(t.x+m*Math.cos(g)-h*Math.sin(g),a-.36,t.z+m*Math.sin(g)+h*Math.cos(g),Math.min(l*.45,d*1.414+u*.8),.65,u,db[p],g-c*f*Math.PI/4,0,i?-1:-.5)}}if(m<=3&&p<3)return ab(e,t,n,y,!!_,db[p],a,o,s,c,l);if(b(0,0,.04,u-.4,d-.4,.46,lb,0,3),p===3){b(0,0,.5,13,12,8,ub,y),b(0,0,8.5,14,14,1,v,-1);return}if(n)for(let e of[-1,1]){b(0,e*d*.44,.48,10,d*.105,.23,cb),b(0,e*d*.413,.6,6,1.2,3.3,ub),b(0,e*d*.43,3.86,9,4,.38,sb),b(0,e*d*.452,3.72,8,.3,.15,v,_?0:-1),b(e*u*.466,0,.48,u*.065,9,.21,cb),b(e*u*.44,0,.6,1.2,5.7,3.16,ub),b(e*u*.45,0,3.8,3,8,.4,sb);for(let t of[-2.6,2.6])b(e*u*.45,t,.68,.2,.21,3.1,v,_?0:-1)}function S(e,t,r,i,a,o){let s=Math.min(i,a)*[.19,.055,.31][p];b(e,t,r,i,a,o,ub,y,s);let c=r+o>=f*.72;if(b(e,t,r+o,i+1,a+1,.65,sb,0,s),c&&!_&&x(e,t,r+o+.65,i+1,a+1,s),o>34&&(b(e,t,r+o-.65,i+.2,a+.2,.46,cb,0,s),p===1&&(b(e,t,r+o+.6,i*.46,a*.55,o*.044,cb),b(e,t,r+o+o*.045,i*.47,a*.56,.65,sb))),!n){r+o>=f*.8&&b(e,t,r+o+.65,i*[.6,.35,.56][p],a*.54,1.5,cb,0,s);return}let l=Math.max(1,Math.round(o/(p===1?18:p===0?5:8)));for(let n=0;n<l;n++)b(e,t,r+n*o/l,i+1.1,a+1.1,.72,sb,0,s);for(let n of[-1,1])for(let s of[-1,1])b(e+n*i*.33,t+s*a*.5,r,i*.075,1.7,o,sb);for(let n of[-1,1])for(let s=-3;s<=3;s++)b(e+i*s*.1,t+n*a*.51,r,.24,.45,o,cb);if(r+o>f*.8){if(p===0){b(e,t,r+o+.65,i*.79,a*.76,.4,sb,0,s*.75),b(e,t,r+o+1.05,i*.55,a*.51,.45,ub,0,s*.65);for(let n of[-1,1])b(e+n*i*.123,t,r+o+1.5,i*.21,a*.39,.58,cb),b(e+n*i*.123,t,r+o+2.08,i*.17,a*.32,.24,3298677)}else if(p===1){b(e,t,r+o+.65,i*.49,a*.58,1,ub);for(let n=-2;n<=2;n++)b(e+i*n*.095,t,r+o+1.65,i*.046,a*.51,1.55,cb);for(let n of[-1,1])b(e+i*.405*n,t,r+o+.65,i*.09,a*.95,1.4,v)}else{for(let n=0;n<4;n++)b(e,t,r+o+.65+n*.68,i*(.87-n*.135),a*(.87-n*.135),.68,[cb,sb,2902104,7377830][n],0,i*.31);for(let n of[-1,1])b(e+n*i*.075,t,r+o+3.37,.52,a*.38,.18,sb)}}b(e,t,r+o-.27,i+.4,a+.4,.22,cb,0,s)}if(m>=4){let e=f*.18;if(p===0){for(let t of[-1,1])if(b(0,t*d*.411,.5,u*.66,d*.073,e*.52,ub,y,3),b(0,t*d*.411,e*.52+.5,u*.67,d*.08,.65,sb),n)for(let e=-3;e<=3;e++)b(e*u*.08,t*d*.45,.53,4,1,3.3,cb)}if(p===1){for(let t of[-1,1])for(let n=-4;n<=4;n++)b(n*u*.086,t*d*.405,.55,1.2,2,e,cb);m===7&&S(0,0,f*.18,u*.205,d*.4,f*.83)}if(p===2)for(let t of[-1,1]){for(let n=1;n<=(m>=6?2:1);n++)b(0,t*d*.425,e*.35*n,u*.71,d*.096,1,sb,0,3);m===5&&b(0,0,f+.5,u*.34,d*.32,5,ub,y,9)}}o&&b(-u*.29,d*.32,f*.18,u*.14,d*.1,3+o,sb);let C=(h-.5)*u*(m<4?.09:.02);if(m===6&&p===1){for(let e of[-1,1])S(C+e*u*.264,0,.5,u*.34,d*.81,f*.18);S(C,-d*.145,.5,u*.19,d*.52,f*.18),b(C,d*.26,f*.17,u*.195,d*.29,f*.03,cb);for(let e of[-1,1])b(C+e*u*.082,d*.36,.5,1.2,1.2,f*.17,sb)}else S(C,0,.5,u*.87,d*.81,f*.18);if(p===2&&n)for(let e of[-1,1])for(let t=-3;t<=3;t++)b(e*u*.406,t*d*.087,.55,1.25,1.35,f*.32,sb);if(p===0){let e=[0,1,2,3,2,3,3,4][m];for(let t=0;t<e;t++){let n=C+u*((t+.5)/e-.5)*.78,r=f*.18+1;S(n,d*(t%2?.12:-.08),r,u*.68/e,d*(t%2?.46:.55),f*(1-t*(m===7?.13:.105))-r),m>2&&S(n,d*.28,r,u*.56/e,d*.18,f*.28)}}else if(p===1){let e=m===4?1:m===5?2:m===6?3:4;for(let t=0;t<e;t++){let r=u*((t+.5)/e-.5)*.73,i=f*(1-t*.16);S(r,0,f*.2,u*.65/e,d*(.49+t*.08),i-f*.2);for(let t of[-1,1])b(r+u*.28/e*t,0,1,u*.07/e,d*.7,i+1,sb);if(n){b(r+u*.18/e,0,i,.85,.85,f*.09+5,cb),b(r+u*.18/e,0,i+f*.09+5,1,1,.94,v,-1);for(let t of[-1,1])for(let n=-2;n<=2;n++)b(r+u*.287/e*t,n*d*.135,i+.92,u*.08/e,d*.057,f*.14,sb)}}}else{if(m===7){for(let e of[-1,1])S(e*u*.29,0,f*.18,u*.22,d*.64,f*.74),S(0,e*d*.21,f*.76,u*.56,d*.16,f*.24);return}for(let e=0;e<(m<3?2:m<5?3:5);e++){let t=m<3?2:m<5?3:5;S(0,0,f*(.2+.8*e/t),u*(.8-.47*e/t),d*(.76-.37*e/t),f*.8/t)}if(n)for(let e of[-1,1])b(0,e*d*.43,1,u*.69,3,f*.13,cb,0)}}function _b(e,t,n){let r=[],i=t=>(e.items.push(t),t);function a(t,n,a=`R3`){let o=i(f3(e,a,t,0,n));return(a===`R3`||a===`R4`||a===`R2`)&&r.push(o),o}function o(e,t,n,r,i=`R3`){return a(L(e,t),L(n,r),i)}let s=-23e3;o(2240,0,2240,-4060),o(-2760,-1400,3510,-1400),o(-125,-1400,-125,s,`R7`),o(-1550,s,1580,s);for(let t of[-1400,s])i(f3(e,`T7`,L(-125,t)));o(-980,1710,2240,1710),o(2240,1710,2240,0);for(let t of[-1150,-740,490,890]){let n=i(f3(e,`H4`,L(t<0?t:t-510,(t<0?s:1710)-100)));e.pop[n.id]=F(n.k).seats,i(f3(e,t<0?`W4`:`C4`,L(t+430,1810),2))}let c=[0,-1400,-4040,-8200,-12360,-16300,-20900];for(let t=0;t<c.length;t++){let r=c[t];t&&(o(140,c[t-1],140,r,`R5`),n.push(r)),i(f3(e,`T5`,L(140,r)))}function l(t,n,r,i,o,s=`R3`){let c=e.next,l=e=>L(t+r*Math.cos(e*Math.PI*2/o),n+i*Math.sin(e*Math.PI*2/o));for(let e=0;e<o;e++)Object.assign(a(l(e),l(e+1),s),{curve:!0,stroke:c})}l(0,-8200,2140,2140,52),l(0,-8200,4560,4160,84,`R4`),l(-7350,-6e3,2580,1980,48),l(7350,-15300,2530,3030,60),l(-5260,-17450,1670,1670,40),o(0,-8200,-9430,-4030,`R4`),o(0,-8200,9510,-3290),o(0,-8200,9350,-17300,`R4`),o(0,-8200,-6340,-19400),o(-10100,-8200,10500,-8200,`R4`),o(-8300,-4040,8090,-4040),o(-6880,-12360,9080,-12360),o(-8050,-16300,9510,-16300,`R4`),o(-5920,-20900,6540,-20900),o(-1980,-1400,-1980,-21200),o(0,-1400,0,-21300,`R3`),o(2700,-1400,3610,-21e3),o(-7350,-2610,-7350,-18600),o(7350,-3200,7350,-17900);function u(e,t,n,r,i,o,s){let c=Math.sin(i),l=Math.cos(i),u=(n,r)=>L(e+n*l-r*c,t+n*c+r*l),d=Math.floor(r/o),f,p;a(u(0,-r),u(0,r));for(let e=-d;e<=d;e++){let t=e*o,i=n*Math.sqrt(1-.68*(t/r)**2),c=e=>i*(.78+.22*B(s+e)),l=u(-c(e*3),t),d=u(c(e*3+1),t);a(l,d,e%4==1?`R2`:`R3`),f&&p&&((e+s)%4!=0&&a(f,l,`R2`),(e+s+2)%4!=0&&a(p,d,`R2`)),f=l,p=d}}u(505,-8170,4620,3990,0,570,1),u(-7420,-6080,3390,2930,-.18,690,2),u(7290,-6810,3590,3890,.17,665,3),u(-6660,-12650,4320,3420,0,578,4),u(6980,-14830,3870,3430,-.09,630,5),u(160,-15970,4230,3450,.08,650,6),u(-5760,-18470,4610,3010,.22,420,7),u(4670,-20020,5410,1850,-.07,390,8),u(6210,-2490,3340,840,.09,380,9),u(-4810,-2250,4010,770,-.065,365,10),u(400,-21e3,2510,935,0,410,11);let d=new ct(e.items),f=[[0,-8200,0],[6970,-14900,1280],[-7500,-6200,1410],[-5050,-17800,2300],[1300,-3710,1980],[7890,-5380,2560],[-7300,-12550,3140],[-4500,-2180,3170],[4980,-19750,3420]];function p(e){return Math.min(...f.map(([t,n,r])=>Math.hypot(e.x-t,e.z-n)+r))}for(let n of[240,120]){let a=[];for(let e=6;e>=0;e--)if(e>=4==(n===240))for(let n=0;n<t[e];n++){let t=[`HWCH`,`WHHC`,`CHWH`,`HCHW`,`HHWC`][Math.floor(B(n+e*451)*5)];for(let n of t)a.push(n+String(e+1))}let o=[];for(let t of r){let r=t.b,i=I(t,r),a=(r.x-t.x)/i,s=(r.z-t.z)/i,c=n/Math.max(Math.abs(a),Math.abs(s)),l=(z(t)[0]+n*(Math.abs(a)+Math.abs(s)))/2;for(let r of[-1,1]){let u=i<c?i/2:c*(.34+.23*B(t.id+r*31));for(let d=u;d<i;d+=c){let i=t.x+d*a-r*s*l,c=t.z+d*s+r*a*l;if(c>-1070||c<-22610||Math.abs(i)>11380)continue;let u=Math.abs(a)>=Math.abs(s)?r*a>0?2:0:r*s>0?3:1,f={k:n===240?`H5`:`H1`,x:i,z:c,parcel:!0,r:u,id:0,seed:0};if(!ut(t,f,pe(e)))continue;let m=n===240&&c>-1650&&i>690&&i<2060?810+Math.abs(i-1240):p(f)+B(Math.floor(i+c*5))*1420;o.push({lot:f,score:m})}}}o.sort((e,t)=>e.score-t.score);let s=0;for(let{lot:t,score:n}of o){if(s===a.length)break;let[r,o,c,l]=st(t),u=!1;for(let e of d.around(t)){if(e.b)u=it(e,t).g<-1e-6;else{let[t,n,i,a]=st(e);u=t<c&&i>r&&n<l&&a>o}if(u)break}u||(t.id=e.next++,t.seed=e.next+e.seed,t.k=a[s++],t.look=t.k[1]===`7`&&n<2800&&B(t.seed)<.62?20+Math.floor(B(t.seed+13)*6):n3(t,d,pe(e)),t.k[0]===`H`&&(e.pop[t.id]=F(t.k).seats),i(t),d.add(t))}if(s!==a.length)throw Error(`Insufficient `+n+` frontage `+s+`/`+a.length)}return s}var vb=[{name:`Aster`,ja:`入植都市`,en:`Settlement`,groups:[26,19,9,1,0,0,0],columns:2},{name:`Vesta`,ja:`地方都市`,en:`Town`,groups:[44,36,34,21,6,0,0],columns:4},{name:`Aurora`,ja:`中核都市`,en:`Regional hub`,groups:[82,68,84,77,59,15,1],columns:6},{name:`Lunaris`,ja:`大都市`,en:`Metropolis`,groups:[136,169,193,229,293,213,32],columns:10},{name:`Nova`,ja:`巨大都市`,en:`Megalopolis`,groups:[482,483,463,618,773,842,884],columns:18}].map((e,t)=>({...e,population:10**(t+4),lots:e.groups.reduce((e,t)=>e+4*t,0)})),yb=2240,bb=-1400,xb=680;function Sb(e,t,n=!0){let r=vb[e],i=H(r.name,7,t);i.items=[],i.next=1,i.pop={},i.urban=!0,i.terrain=2,i.cash=`1200000000`,i.rewardedThrough=Math.min(1e5,r.population);let a=r.groups.slice();function o(e){return i.items.push(e),e}function s(e,t,n,r,a){o(f3(i,e,L(t,n),0,L(r,a)))}let c=new ct;function l(e,t,n,r){let a=o(f3(i,e,L(t,n),r));a.look=e[1]===`7`&&B(a.seed)<.62?20+Math.floor(B(a.seed+21)*6):n3(a,c),c.add(a),e[0]===`H`&&(i.pop[a.id]=F(e).seats)}function u(e,t,n,r,i){let a=e<5?120:240,o=(r?80:40)+a/2,s=(i?[`HCWH`,`CHHW`,`HHWC`]:[`HWCH`,`WHHC`,`CWHH`])[Math.floor(B(t+n*7)*3)];for(let r=0;r<4;r++)l(s[r]+e,t+a*(r%2+.5)+(r>=2?15:0),n+(r>=2?o:-o),r>=2?2:0)}let d=Math.min(e+1,4);a[d-1]-=2,s(`R4`,-2080,0,140,0);for(let e of[-1900,-1700,-490,-275])l(`H`+d,e,e===-1700||e===-275?140:-140,e===-1700||e===-275?2:0);s(`R3`,440,0,yb,0);for(let e=0;e<4;e++)l((e%2?`C`:`W`)+d,490+145*e,e%2?100:-100,e%2?2:0);for(let e=0;e<4;e++){let t=e%2+1;a[t-1]--,u(t,1120+e*255,0,!1,!!(e%2))}let f=e>=2,p=e+1;f&&(a[p-1]-=2);let m=r.columns/2,h=1/0,g=[];if(e===3)h=_b(i,a,g);else{let t=a.reduce((e,t,n)=>e+t*(n<4?1:2),0),n=Math.max(2,Math.ceil((t+4)/(8*r.columns)*(e>=2?1.48:1.1))),c=[];for(let t=0;t<n;t++)for(let r=-m;r<m;r++){let i=(r+.5)*yb,a=t*xb,o=Math.hypot(i-650,a);if(e>=3)for(let e of[-1,1])o=Math.min(o,Math.hypot(i-e*yb*m*.61,a-n*xb*(e>0?.63:.42))+yb*.7);let s=Math.hypot((r+.5)/m,(t/n-.48)*1.75),l=e<2||t===Math.floor(n*.46)||r===0?0:s+.15*Math.sin(t*.55+r*.47)+.24*B(t*77+r*303);c.push({r:t,b:r,rank:l,score:o*(.75+.5*B(t*89+r+7))})}let d=a.flatMap((e,t)=>Array(e).fill(t+1)),_=new Map,v=Math.ceil((t+3)/8),y=c.sort((e,t)=>e.rank-t.rank||e.score-t.score).slice(0,v);for(let{r:n,b:r}of y.sort((e,t)=>e.score-t.score)){if(!d.length)break;let i=d[d.length-1]>=5,a=r*yb,o=bb-n*xb;for(let c=0;c<(i?1:2)&&d.length;c++){let l=o+(i?0:170)-c*340,f=i&&n%3==0;s(f?`R4`:n%4==3?`R2`:`R3`,a,l,a+yb,l),r===0&&g.push(l);for(let e of[r,r+1]){let t=_.get(e)??[];t.push(l),_.set(e,t)}h=Math.min(h,l);for(let o=0;o<4&&d.length;o++){let s=d.length-1,p=Math.max(0,s-Math.floor(B(a+l+o*3+e*131)*Math.ceil(t*.028)));u(d.splice(d[p]>=5===i?p:s,1)[0],a+(r<0?120:210)+o*(i?480:240),l,f,!!(n+r+o+c&1))}}}if(d.length)throw Error(`city layout overflow`);for(let[e,t]of _){let n=e*yb,r=Math.min(...t),i=e===1?0:Math.max(...t);for(let t=i;t>r;t-=xb*4)s(e%2?`R3`:`R4`,n,t,n,Math.max(r,t-xb*4))}g.sort((e,t)=>t-e);let b=[0,...g.filter((e,t)=>t%4==0||t===g.length-1)];if(f){let e=h-720,t=Math.max(...i.items.filter(e=>e.b&&e.x===-2240&&e.b.x===0).map(e=>e.z)),n=p<5?120:240;s(`R7`,-125,t,-125,e),s(`R3`,-1550,e,1580,e),o(f3(i,`T7`,L(-125,e))),o(f3(i,`T7`,L(-125,t))),s(`R3`,-980,1710,yb,1710),s(`R3`,yb,1710,yb,0);for(let t of[-1150,-740,490,890])t<0?l(`H`+p,t,e-n/2-40,0):l(`H`+p,t-510,1710-n/2-40,0),l((t<0?`W`:`C`)+p,t+430,1710+n/2+40,2);h=e}for(let[e,t]of b.entries())e&&s(`R5`,140,b[e-1],140,t),o(f3(i,`T5`,L(140,t)))}let _=Math.ceil((yb*m+300)/800)*800;if(i.bounds=[-_,Math.floor((h-500)/800)*800,_,2400],i.estate={base:[...i.bounds],extra:[]},i.peak=Object.values(i.pop).reduce((e,t)=>e+t,0),i.peak!==r.population)throw Error(`city population mismatch`);let v=new Map;for(let e of i.items){if(e.b||e.k[0]===`T`||e.z>-900)continue;let t=Math.floor(e.x/yb)+`,`+Math.floor((bb-e.z+320)/(xb*3)),n=v.get(t)??{x:0,z:0,n:0,weight:0};n.x+=e.x,n.z+=e.z,n.n++,n.weight+=2**Number(e.k[1]),v.set(t,n)}let y=Array.from(v.values()).map(e=>({...e,x:e.x/e.n,z:e.z/e.n})).sort((e,t)=>t.weight-e.weight),b=y.find(e=>e.z<h*.38)??y[0],x=y[0],S=[205,290,510,650,740][e],C=(e,t)=>Math.atan2(e,-t)*180/Math.PI,w=(e,n,r)=>{let i=n*(S+310),a=S+600;return{time:t,name:r,x:e.x-i,z:e.z+a,h:S,yaw:C(i,-a),pitch:-17,fov:52}};return i.views=[w(b,1,n?`北部上空`:`Northern skyline`),{time:t,name:n?`駅前の大通り`:`Station avenue`,x:140,z:(e===3?-8200:g[0])+130,h:e>=2?52:14,yaw:7,pitch:e>=2?12:5,fov:68},{time:t,name:n?`湖越しの都心`:`Lake skyline`,x:545,z:e>=2?-248:-211,h:e===3?98:e>=2?65:58,yaw:e===3?8:7,pitch:e>=2?6:-3,fov:e===3?46:e>=2?44:38},w(x,-1,n?`都心の稜線`:`Downtown`),{time:t,name:n?`高層街を抜けて`:`City canyon`,x:420,z:e===3?-8200:g[0],h:e>=2?115:20,yaw:85,pitch:e>=2?2:-4,fov:68},{time:t,name:n?`川を渡る橋`:`River crossing`,x:-1610,z:34,h:62,yaw:80,pitch:-6,fov:55},{time:t,name:n?`住宅街`:`Suburbs`,x:1050,z:4,h:9,yaw:89,pitch:4,fov:58},{time:t,name:n?`北の鉄道軸`:`Northern rail corridor`,x:120,z:g[Math.floor(g.length*.6)],h:S*.78,yaw:178,pitch:-23,fov:65}],e===3&&i.views.splice(1,0,{time:t,name:n?`中央環状線`:`Central ring`,x:0,z:-7700,h:3e3,yaw:0,pitch:-82,fov:82},{time:t,name:n?`北東の副都心`:`Northeast hub`,x:7190,z:-12770,h:540,yaw:-8,pitch:-12,fov:57}),e>=3&&i.views.push({time:t,name:n?`郊外から望む都心`:`Skyline from the suburbs`,x:1590,z:365,h:49,yaw:-4,pitch:4,fov:38}),i.cam=e===3?{...i.cam,x:0,z:-8200,h:1740,pitch:45,yaw:19}:{...i.cam,x:x.x,z:x.z,h:e<2?910:1680,pitch:41,yaw:21},i}function Cb(e,t,n){let r=n===`R8`?`T8`:n,i=e.stock[r]||0,a=i+(t[r]||0),o=n===`R8`?2:1,s=Math.floor(i/o),c=Math.floor(a/o);return{left:s,owned:c,bars:s?s===c?5:Math.min(4,Math.max(1,Math.round(5*s/c))):0,state:s?`ready`:c?`used`:`none`,odd:n===`R8`?i%2:0}}function wb(e,t,n){return e<=0?0:Math.max(1,Math.min(10,1+Math.round(9*Math.log(e/t)/Math.log(n/t))))}function Tb(e,t){let n=N[t],r=g6(e,`speed`),i=g6(e,`capacity`)*(t>=4&&t<=6?1+.1*(e.lv.train||0):1),a=e=>1+b.cost[e].length*b.skills.find(t=>t.id===e).gain;return{cap:Math.round(n.cap*i),speed:n.kph*r,flowBars:wb(n.cap*i,N[0].cap,Math.max(...N.map(e=>e.cap))*a(`capacity`)),speedBars:wb(n.kph*r,N[0].kph,Math.max(...N.map(e=>e.kph))*a(`speed`))}}function Eb(e,t){let n=[`H`,`W`,`C`].map(e=>({k:e,total:0,used:0,percent:0}));for(let r of e.items){let i=n[`HWC`.indexOf(r.k[0])];if(!i)continue;let a=ne(e,r.k);i.total+=a,i.used+=r.k[0]===`H`?e.pop[r.id]||0:Math.min(1,t.flow.get(r.id)||0)*a}for(let e of n)e.percent=e.total?Math.round(e.used/e.total*100):0;return n}function e8(e,t,n){let r=navigator.serviceWorker,i=Number(document.querySelector(`meta[name=po-build]`)?.content),a,o=!1,s=!1,c=!1,l=!1,u=()=>!document.hidden&&e();async function d(){if(!(s||l||!u()||!o&&!a?.waiting)){s=!0;try{if(await t(),!u())return;o?(l=!0,n(),location.reload()):a?.waiting?.postMessage(`activate`)}finally{s=!1}}}function f(){r.controller?.postMessage(`build`)}r.addEventListener(`message`,e=>{e.source===r.controller&&Number(e.data?.poBuild)>i&&(o=!0,d())}),r.addEventListener(`controllerchange`,f);function p(){let e=a?.installing;e?.addEventListener(`statechange`,()=>{e.state===`installed`&&setTimeout(d,100)})}async function m(){if(!(document.hidden||c||l)){c=!0;try{a||(a=await r.register(`./sw.js`,{scope:`./`,updateViaCache:`none`}),a.addEventListener(`updatefound`,p),p()),f(),!a.waiting&&!a.installing&&navigator.onLine&&await a.update()}catch{}finally{c=!1,d()}}}setInterval(()=>{(o||a?.waiting)&&d()},1500),setInterval(m,6e4),window.addEventListener(`online`,m),window.addEventListener(`pageshow`,e=>{e.persisted&&m()}),document.addEventListener(`visibilitychange`,m),m()}var t8=[[1,0],[0,1],[-1,0],[0,-1]];function n8(e,t,n){let r=z(e)[0],[i,a]=t8[(1+e.r)%4],o=!1,s=!1,c=!1,l=!1,u=0,d=0,f=0,p=0,m=!1,h=!1;for(let f of t.around(e,185)){if(f===e||!f.parcel)continue;if(f.b){!o&&+f.k[1]<=4&&nt(e,f)<=r*.72+3&&ut(f,e,n)&&(o=[-.5,0,.5].some(t=>nt({x:e.x+r*(i/2+a*t),z:e.z+r*(a/2-i*t)},f)<=2.501)),!h&&(f.k===`R3`||f.k===`R4`)&&nt(e,f)<=r*.72+3&&(h=!0);continue}if(f.k[0]===`T`){(f.k===`T5`||f.k===`T7`)&&Math.hypot(f.x-e.x-i*r/2,f.z-e.z-a*r/2)<r/2+160&&(s=!0);continue}let t=f.x-e.x,g=f.z-e.z,_=(r+z(f)[0])*.5+60;if(Math.abs(t)>_||Math.abs(g)>_)continue;f.k[0]===`C`&&(m=!0),+f.k[1]>=5&&p++;let v=Math.abs(t*a-g*i),y=t*i+g*a,b=(z(f)[0]+r)*.5;if(f.r===e.r&&Math.abs(v-b)<.01&&Math.abs(y+z(f)[0]/2-r/2)<.01&&(c=!0),(f.r+2)%4===e.r&&Math.abs(y+b)<.01&&v<b-.01&&(l=!0),f.k!==e.k||e.k===`C5`&&[14,15,16,39].some(t=>t===e.look||t===f.look))continue;let x=Math.abs(t)<.001,S=Math.abs(g)<.001,C=Math.abs(Math.abs(t)-r)<.001,w=Math.abs(Math.abs(g)-r)<.001;C&&S&&(u|=t>0?1:4),w&&x&&(u|=g>0?2:8),C&&w&&(d|=t>0?g>0?1:8:g>0?2:4)}let g=e.k===`C5`?d&u&(u>>1|u<<3):0;for(let t=0;t<4;t++){if(u&1<<t)continue;let[i,a]=t8[t],o=r*.5+55;be({x:e.x+i*o,z:e.z+a*o},n)===1&&(f|=1<<t)}let _=Math.floor(B(Math.floor((e.x+470)/960)*739+Math.floor((e.z+470)/960)*199+81)*3),v=p>=2&&e.look!==19&&B(e.seed+613)>.22;return{frontage:o,station:s,row:c,back:l,links:u,atrium:g,coast:f,district:_,urban:v,avenue:h,shops:m}}var r8=class{grid;seed=NaN;cache=new WeakMap;bind(e,t){(this.grid!==e||this.seed!==t)&&(this.grid=e,this.seed=t,this.cache=new WeakMap)}get(e){let t=this.cache.get(e);return t||(t=n8(e,this.grid,this.seed),this.cache.set(e,t)),t}changed(e){let t=this.grid;if(t){if(e.add.length+e.remove.length>256)this.cache=new WeakMap;else for(let n of[e.remove,e.add])for(let e of n)if(!(!e.parcel||e.b&&+e.k[1]>4)){this.cache.delete(e);for(let n of t.around(e,185))n.b||this.cache.delete(n)}}}};function i8(e,t,n,r,i,a){if(!n.frontage)return;let o=`HWC`.indexOf(t.k[0]),s=+t.k[1]>=5,c=o===0&&!s,l=z(t)[0]/2,[u,d]=t8[(1+t.r)%4],f=Math.atan2(-u,d),p=!!i&&i!==t.k[0],m=p?7108482:db[o],h=p?4609384:n.station?9676467:7900575;function g(n,r,i,a,o,s,c,m=0){e.box(t.x+u*(l-r)+d*n,o,t.z+d*(l-r)-u*n,i,s,a,c,f,0,p?0:m)}if(c){g(0,l*.16,7,l*.32,.04,.34,h);return}let _=n.row||n.station?l*2:l*1.64,v=n.station?20:o===2?16:s?13:10;g(0,v/2,_,v,.05,.49,h);let y=n.station?l*.71:o===2?l*.52:l*.32;if(g(0,v+l*.16,y,l*.32,.04,.44,h),!r){g(0,1.2,_,.55,.54,.09,0xaabeca),g(0,v-.7,_,.65,.54,.09,4414834);for(let e=-_/2+16;e<_/2-1;e+=16)g(e,v/2,.24,v-2,.54,.05,5138042);let e=(B(t.seed+19)<.5?-1:1)*_*.33;if(n.station||o===2||n.back){g(e,v-2,12,3,.55,1.45,3557726),g(e,v-2,13,3.3,2,.25,0xc7d4df);for(let e of[-1,1])g(e*y*.54,v+5,.86,9,.49,.16,m,-.45)}(n.station||n.row)&&(g(-e,v-2,1.5,1.5,.54,9,4414580),g(-e,v-2,2,2,9.54,1.25,m,-.64),g(-e,v-2,3,3,10.79,.55,0xd9e5ec))}if(a>0)return{x:t.x+u*(l-4),z:t.z+d*(l-4),angle:f,length:_-5,y:.58,seed:t.seed,density:(n.station?4:0)+(o===2?5:o===1?3:2)+(s?3:0)+ +!!n.row+ +!!n.back}}var a8={R2:{curb:25.6,median:0,lanes:1},R3:{curb:32,median:0,lanes:2},R4:{curb:52,median:4,lanes:3}};function o8(e){if(e===`R2`||e===`R3`||e===`R4`)return a8[e]}function s8(e,t){let n=(e.curb-e.median)/e.lanes;return(t%2?-1:1)*(e.median+n*(.5+Math.floor(t/2)%e.lanes))}var c8={R5:{length:64,width:12.4,height:13,tint:5767130},R7:{length:92,width:13.6,height:14,tint:0xb5a1ff}};function l8(e){if(e===`R5`||e===`R7`)return c8[e]}function u8(e){if(e.length<2)return e;let t=[];for(let n of[...e].sort((e,t)=>e.from-t.from)){let e=t.at(-1);!e||e.to+1e-8<n.from?t.push({...n}):(e.to=Math.max(e.to,n.to),e.pressure=Math.max(e.pressure,n.pressure))}return t}function d8(e,t,n,r,i){let a=e/t;return((Math.round(r/a-n)+(i%2?(i+1)/2:-i/2)+t)%t+n)/t}function f8(e,t){let{length:n,width:r,height:i,tint:a}=e?c8.R7:c8.R5,o=new hb,s=n/2,c=r/2,l=t?s-(e?27:10):s-1,u=[[0,.69],[.14,.92],[.31,1],[.36,1],[.42,.99],[.77,.95],[.9,.84],[1,.57]],d=[2768726,e?6649771:5145747,a,0xdce5eb,1321794,2376289,0xdce5eb],f=[[-s,.87,.94],[-s+2,1,1],[l,1,1],...t?e?[[s-19,.975,.9],[s-10,.83,.58],[s-4,.59,.4],[s,.29,.32]]:[[s-4,.96,.92],[s-1,.78,.73],[s,.58,.59]]:[[s,.87,.94]]];function p(e,t,n,r,i,a=0){for(let s=1;s<f.length;s++){let l=o.pos.length,[u,d,p]=f[s-1],[m,h,g]=f[s];o.box((u+m)/2,e,0,m-u,t,2*c,i,0,0,a);for(let t=l;t<o.pos.length;t+=3){let i=o.pos[t]>(u+m)/2;o.pos[t+2]*=(i?h:d)*(o.pos[t+1]>e+.001?r:n),o.pos[t+1]*=i?g:p}}}for(let e=0;e<d.length;e++){let[t,n]=u[e],[r,a]=u[e+1];p(t*i,(r-t)*i,n,a,d[e],e===2?-.85:0)}let m=(l-s+2)/2,h=l+s-2;o.box(m,i,0,h*.76,.32,r*.54,4216437,0,1.5),o.box(m,i+.32,0,h*.68,.09,.72,a,0,0,-.52);for(let n of[-1,1]){for(let e of[-1,1]){let t=m+e*h*.32;o.box(t,1.05,n*(c-.24),4.2,i*.79,.68,8689577),o.box(t,5.7,n*(c+.12),3.2,3.65,.1,1321794),o.box(t,1.35,n*(c+.14),.15,9,.12,a,0,0,-.5)}t&&o.box(s,(e?.15:.28)*i,n*c*(e?.17:.33),.14,.72,e?1.24:2.1,0xeeffff,0,0,-1)}return o.box(-s-.78,2,0,1.6,6,r*.64,2439502),o.mesh()}function p8(e,t,n,r,i){let a=`R`+t.k[1],o=l8(a);if(!o||!t.parcel)return;let s=[...n.around(t,375)],c=s.filter(e=>e.b&&+e.k[1]<=4),l=a===`R7`?186:138;for(let n of s){if(!n.b||!n.parcel||n.k!==a||r.has(ot(n.id,t.id)))continue;let s=tt(t,n);if(I(t,R(n,n.b,s))>5)continue;let u=I(n,n.b),d=Math.atan2(n.b.z-n.z,n.b.x-n.x),f=Math.cos(d),p=Math.sin(d);for(let t of[0,l/2+4,-l/2-4,l/2+91,-l/2-91,l/2+144,-l/2-144]){let r=s+t/u;if(r*u<l/2||(1-r)*u<l/2)continue;let a=R(n,n.b,r),m=(e,t)=>({x:a.x+f*e-p*t,z:a.z+p*e+f*t});if([-.5,-.25,0,.25,.5].some(e=>lt(n,r+e*l/u,i)||[-32,32].some(t=>c.some(n=>nt(m(l*e,t),n)<12))))continue;function h(t,n,r,i,a,o,s,c=0){let l=m(t,n);e.box(l.x,r,l.z,i,a,o,s,d,Math.min(1.5,o*.21),c)}for(let e of[-1,1]){h(0,e*32,.52,l,2.7,15,6519440),h(0,e*25.2,3.22,l,.14,1.15,o.tint,-.6);for(let t of[-.33,0,.33])h(t*l,e*37,3.22,3,14,3,0x9eb3c5),h(t*l,e*33,15,3,2.3,11,8689577);h(0,e*32,17,l*.86,1.35,15,0xdce5eb),h(0,e*32,18.35,l*.8,.7,9,2176844),h(0,e*24.6,16.6,l*.84,.66,.65,o.tint,-.75)}return{...m(0,33),angle:d}}}}function m8(e,t,n,r){let i=[{connected:!1,slope:0},{connected:!1,slope:0}],a=I(e,e.b),o=z(e)[0]/2,s=(e.b.x-e.x)/a,c=(e.b.z-e.z)/a,l=[];for(let o of t){if(e===o||!o.b||+o.k[1]>4||n.size&&n.has(ot(e.id,o.id)))continue;let t=ut(e,o,r);if(!t||lt(e,t[0],r)!==lt(o,t[1],r))continue;let u=I(R(e,e.b,t[0]),R(o,o.b,t[1])),d=I(o,o.b),f=((o.b.x-o.x)*s+(o.b.z-o.z)*c)/d,p=((o.b.z-o.z)*s-(o.b.x-o.x)*c)/d,m=z(o)[0]/2,h=t[0]*a,g=t[1]*d,_=h<.001?0:a-h<.001?1:-1,v=g<.001?0:d-g<.001?1:-1;_>=0&&(u<.001||v<0&&u<=m+.001)&&(i[_].connected=!0),l.push({a:h,end:_,other:v,length:d,cos:f,sin:p,j:o,gap:u,r:m})}let u=[];for(let{a:t,end:n,other:r,length:d,cos:f,sin:p,j:m,gap:h,r:g}of l){if(n>=0&&r>=0&&h<.001&&m.k===e.k&&!l.some(e=>e.j!==m&&Math.abs(e.a-t)<.001)){let e=r===0?1:-1,t=1+(n?1:-1)*f*e;if(t>.001){let r=(n?-1:1)*p*e/t;if(Math.abs(r)*o<Math.min(a,d)*.49){i[n].slope=r;continue}}}if(Math.abs(p)<1e-4)continue;let _=(e.x-m.x)*s+(e.z-m.z)*c,v=(e.z-m.z)*s-(e.x-m.x)*c,y=_*f+v*p,b=v*f-_*p;u.push({start:y,end:d-y,offset:b,cos:f,sin:p,radius:g,curb:m.k!==`R1`,streetEdge:m.parcel?o8(m.k)?.curb:void 0})}return{ends:i,openings:u}}function h8(e,t,n,r,i=1,a=!1){let o=[[n,r]];for(let{start:s,end:c,offset:l,cos:u,sin:d,radius:f,curb:p,streetEdge:m}of e){let e=(l+t*u)/d,h=(a&&m?m:f*(p?i:1))/Math.abs(d),g=e-h,_=e+h;if(Math.abs(u)<1e-5){if(s+t*d<-.01||t*d>c+.01)continue}else{let e=(-s-t*d-.01)/u,n=(c-t*d+.01)/u;g=Math.max(g,Math.min(e,n)),_=Math.min(_,Math.max(e,n))}if(_<=g||_<=n||g>=r)continue;let v=[];for(let[e,t]of o)g>e&&v.push([e,Math.min(g,t)]),_<t&&v.push([Math.max(_,e),t]);if(!(o=v).length)break}return o}function g8(){let e=p.map(e=>e.map(([e,t])=>new Ea(e,t))),t=_p.triangulateShape(e[0],e.slice(1)),n=e.flat().flatMap(e=>[e.x,.075,e.y]),r=new su;r.setAttribute(`position`,new bl(n,3)),r.setIndex(t.flat());let i=new ud(r,new im({side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-3,vertexShader:`varying vec3 p;
  void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;
  void main(){
    vec3 ray=cameraPosition-p;
    float glint=pow(1.-abs(normalize(ray).y),4.);
    float fade=1.-smoothstep(550.,3400.,length(ray));
    float band=sin(p.z*.57+sin(p.x*.08)+1.8*sin(p.z*.32+p.x*.018));
    vec3 c=mix(vec3(.036,.107,.224),vec3(.063,.208,.367),.52+.24*sin(p.x*.001+p.z*.002)+.2*sin(p.z*.0031));
    c+=vec3(.23,.32,.38)*glint+vec3(.16,.21,.25)*pow(max(0.,band),12.)*fade*(.24+glint);
    if(!isOrthographic) c=mix(c,vec3(.34,.435,.54),1.-exp(-dot(ray,ray)*.00000006));
    gl_FragColor=vec4(c,1.);
  }`})),a=[],o=[],s=[];for(let e of p){let t=a.length/3;for(let n=0;n<e.length;n++){let[r,i]=e[n],c=e[(n+e.length-1)%e.length],l=e[(n+1)%e.length],u=l[0]-c[0],d=l[1]-c[1],f=(46+15*Math.sin(n*4.68))/Math.max(1,Math.hypot(u,d));a.push(r,.09,i,r-d*f,.09,i+u*f),o.push(.7,0);let p=t+2*n,m=t+2*((n+1)%e.length);s.push(p,p+1,m,m,p+1,m+1)}}let c=new su;c.setAttribute(`position`,new bl(a,3)),c.setAttribute(`weight`,new bl(o,1)),c.setIndex(s);let l=new ud(c,new im({side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-5,vertexShader:`attribute float weight;varying float w;
  void main(){w=weight*(!isOrthographic?1.-smoothstep(700.,6200.,distance(cameraPosition,position)):1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float w;void main(){gl_FragColor=vec4(.27,.64,.82,w);}`}));return l.material.forceSinglePass=!0,i.add(l),i}function _8(){let e=[],t=[],n=[],r=[[0,0],[.12,.24],[.17,.54],[.35,.68],[.41,.96],[.66,.91],[.8,.54],[.89,.43],[1,0]];for(let i of h){let a=e.length/3;i.forEach(([o,s,c,l,u],d)=>{r.forEach(([f,p],m)=>{let h=f+.028*p*Math.sin(d*1.3+m*4),g=p*Math.min(1,d/1.5,(i.length-1-d)/1.5);e.push(o+h*(c-o),u*g,s+h*(l-s));let _=new sc([6845583,5596289,4739693,9543864,8951728,0x9daaba,5465218,8490407,5465211][m]);if(t.push(..._.multiplyScalar(.86+.17*Math.sin(d*1.73+m)).toArray()),d&&m){let e=a+r.length*d+m,t=e-r.length;n.push(t-1,e-1,t,e-1,e,t)}})})}let i=new su;return i.setAttribute(`position`,new bl(e,3)),i.setAttribute(`color`,new bl(t,3)),i.setIndex(n),i.computeVertexNormals(),new ud(i,new om({side:2,flatShading:!0,vertexColors:!0}))}function v8(e,t,n,r,i){let a=new sm;a.onBeforeCompile=e=>{e.uniforms.windowGain=mb,e.uniforms.windowTint=pb,e.vertexShader=`varying vec3 wall;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vec3 dims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      wall=vec3(uv*vec2(abs(normal.z)>.5?dims.x:dims.z,dims.y),abs(normal.y)>.5?0.:dims.y);
    `),e.fragmentShader=`varying vec3 wall; uniform float windowGain, windowTint;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      if(wall.z>5.){
        vec2 grid = wall.xy / vec2(6.,12.);
        vec2 stepUV=fract(grid);
        float lit=step(.42,fract(sin(dot(floor(grid),vec2(12.93,24.17)))*423.5));
        float stripe=step(.41,stepUV.x)*step(.64,stepUV.y)*lit;
        float level=mix(stripe,.114,smoothstep(.55,1.35,max(fwidth(grid.x),fwidth(grid.y))));
        totalEmissiveRadiance+=mix(vec3(.12,.15,.17),vColor.rgb,windowTint)*level*windowGain;
      }
    `)};let o=new Sd(new cf,a,e.length*5),s=new wo,c=new sc,l=new sc,u=0;function d(e,t,n,r,i,a,l=0){let d=Math.cos(l),f=Math.sin(l);s.set(d*r,0,-f*i,e,0,a,0,n+a/2,f*r,0,d*i,t,0,0,0,1),o.setMatrixAt(u,s),o.setColorAt(u++,c)}for(let a of e){let[e,o]=z(a);if(a.b){if(a.k===`R8`||a.layer===-1)continue;let t=R(a,a.b,.5);c.setHex(a.k===`R5`||a.k===`R7`?4414836:3360087),d(t.x,t.z,0,I(a,a.b),Math.max(e,i*.75),.55,Math.atan2(a.b.z-a.z,a.b.x-a.x));continue}let s=`HWCT`.indexOf(a.k[0]),u=+a.k[1],f=a.look??0,p=t&&t!==a.k[0],m=u>=6&&s<3&&!(f>=30||f>=14&&f<=16);l.setHex(db[s]);let h=ue(a);c.setHex(p?5594728:n?2307402:4808309),p||c.lerp(l,t?.55:r?.12:.046);let g=m?11:0;m&&d(a.x,a.z,0,e*.91,o*.9,g);let _=s===3||!a.parcel||f===19?1:u===1||f===25?4:m||f%3==1?2:1;p||c.lerp(l,t?.4:r?.08:.045);let v=a.r*Math.PI/2,y=Math.cos(v),b=Math.sin(v);for(let t=0;t<_;t++){let n=_>1?(t%2?1:-1)*e*.247:0,r=_>2?(t<2?-1:1)*o*.235:0,i=t>0?h*(.52+.42*B(a.seed+t)):h;d(a.x+n*y-r*b,a.z+r*y+n*b,g,e*(_===1?.68:_===2?.37:m?.42:.29),o*(_>2?m?.42:.3:_===2?.56:.65),Math.max(1,i-g),v)}}return o.count=u,o}function y8(e,t,n,r,i,a){let o=a===0?6:3,s=(e,i)=>{let a=(r+2+i/o)*Math.PI*.5;return[t+e*Math.cos(a),n+e*Math.sin(a)]},c=(t,n,r,a,c,l=0)=>{let u=e.lit.length;for(let d=0;d<=o;d++){for(let[o,u]of[[t,n],[r,a]]){let[t,n]=s(o,d);e.pos.push(t,u,n),e.colors.push(...i?[.085,.085,.085]:c),e.lit.push(i?0:l),e.finishes.push(!i&&l===0?3:0),e.uv.push(d,u*.25)}let o=u+2*d;d&&e.indices.push(o-2,o-1,o,o-1,o+1,o)}};if(c(80,0,80,34,[.02,.055,.101]),a<2&&c(81,32,81,34,[.12,.54,.87],-.52),c(80,34,68,39,[.46,.57,.69]),c(68,39,32,57,[.03,.19,.32]),c(32,57,24,58,[.46,.74,.84],-.25),c(24,58,0,60,[.035,.13,.23]),a===0)for(let t=1;t<o;t++){let[n,r]=s(50,t);e.box(n,47.5,r,4,1.5,4,i?5464428:0xa0c4d6,0,0,i?0:-.2)}}function b8(e,t,n,r,i,a){let o=!!a&&a!==`C`,s=7374488,c=0xbacdda,l=1321794,u=2637138,d=db[2],f=3+Math.min(1,i)*.29,p=(n,r,i,a,s,c,u,d=0,f=0,p=0)=>e.box(t.x+n,s,t.z+r,i,c,a,o?u===l?3159873:6581107:u,p,d,o?0:f),m=e.lit.length,h=((t.look??t.seed)+n.district)%3,g=h===1?22:8,_=(e,t,n,i,a,o=0)=>p(0,0,e,t,n,i,a,r===2?0:g,o);if(_(166,156,0,3,u),_(152,142,3,42,l,f),_(158,148,45,4,c),r<2){_(154,144,15,2,s),_(154,144,41,2,d,-.36);for(let e of[-1,1])p(0,72*e,84,4,4,10,u),p(0,81*e,89,23,14,2,c,2)}if(r===2)_(109,104,49,h===0?43:h===1?39:24,l,f);else if(h===0)for(let e of[-1,1]){let t=e===1?40:24;p(32*e,0,49,106,49,t,l,7,f),p(32*e,0,52,108,49+t,3,s,7),r||p(32*e,0,31,81,52+t,1,u,4)}else{let e=h===1?82:67;_(109,102,49,e-49,l,f),_(113,106,e,3,c),_(84,70,e+3,3,u),_(110,103,e-3,2,d,-.36);for(let t=-2;t<=2;t++)p(t*14,0,9,51,e+6,2,s,2)}for(let i=0;i<4;i++){let[a,u]=t8[i];if(n.links&1<<i&&(p(91*a,91*u,a?58:32,u?58:32,20,14,l,0,f),p(91*a,91*u,a?58:36,u?58:36,34,3,c),r<2&&(p(91*a,91*u,a?58:34,u?58:34,18,2,s),p(91*a,91*u,a?58:13,u?58:13,37,1,d,0,-.21),!r)))for(let e=0;e<3;e++)p((84+e*14)*a,(84+e*14)*u,a?2:34,u?2:34,20,14,s);if(n.atrium&1<<i){let n=a-u,c=u+a;p(62*n,62*c,90,42,2,28,l,0,f,(i+.5)*Math.PI/2),p(62*n,62*c,91,45,30,3,s,0,0,(i+.5)*Math.PI/2),y8(e,t.x+120*n,t.z+120*c,i,o,r)}}for(let t=m;t<e.lit.length;t++)e.lit[t]<1||(e.uv[t*2]*=.34,e.uv[t*2+1]>0&&(e.uv[t*2+1]=Math.max(1,Math.round(e.uv[t*2+1]*3.5/12))))}function x8(e,t,n,r,a){if(r)return;let o=`HWC`.indexOf(t.k[0]),s=!!a&&a!==t.k[0],c=z(t)[0]/2,l=s?6515056:db[o],u=s?4673108:[7373719,4940151,8557985][n.district],d=(1+t.r)%4;for(let r=0;r<4;r++){let[a,f]=t8[r],p=!!(n.links&1<<r),m=!!(n.coast&1<<r),h=r===d&&(n.avenue||n.shops||n.urban);if(!m&&!p&&!h)continue;let g=(n,r,i,o,c,l,u=0,d=0)=>{let p=(n+r)/2;e.box(t.x+a*p-f*d,i,t.z+f*p+a*d,a?r-n:c,o,f?r-n:c,l,0,0,s?0:u)};if(p){let e=o===1?16:o===2?13:7;g(0,c,.09,.33,e,u),g(c*.54,c,.43,.12,1.2,l,-.22,e/2-1)}if(m){g(c-15,c-1,.15,.72,c*1.38,u),g(c-3,c-2,.87,1.1,c*1.35,l,-.23);for(let e of[-1,1])g(c-12,c-7,.87,1.2,c*.38,3952741,0,e*c*.33)}else if(h&&!p){let e=n.urban?c*1.19:n.shops?c*.95:c*.55;if(g(c-14,c-1,.06,.31,e,u),t.k!==`H1`&&!(o===2&&+t.k[1]<=4)){for(let t of[-1,1])g(c-11,c-9,.37,i+1,2,u,0,t*e*.41);g(c-14,c-3,i+1.37,1,e,u),g(c-4,c-3,i+1.41,.71,e,l,-.32)}}}}function S8(e,t,n,r,i){let a=0xdbe3e8,o=8557735,s=3558241,c=1518659,l=db[t],u=n>=5,d=u?120:60,f=(t,n,r,i,a,o,s,c=0,l=0)=>e.box(t,a,n,r,o,i,s,0,c,l),p=(e,t,n,r)=>f(e,t,n,r,.05,.28,8491163),m=(e,t,n,r,i)=>f(e,t,n,r,i,1.4,l,0,-.34);function h(e,n,r,c,u,d=3,p=0){if(f(e,n,r,c,p,u,1321794,d,t+1.28),f(e,n,r+2,c+2,p+u,3,a,d),i<2&&(f(e,n,r*.67,c*.68,p+u+3,2,s,d),f(e,n,r+.6,c+.6,p+u-2,1.6,l,d,-.28),!i&&d>=0))for(let t of[-1,1])f(e+t*(r/2-5),n,3,c+1,p,u,o)}function g(e,t,n,r){let s=i===2?3:6;for(let i=0;i<s;i++){let c=n*Math.sqrt(1-(i/s)**2);f(e,t,c,c,r+i*n*.4/s,n*.4/s,i===0?o:i===1?l:a,-1,i===1?-.23:0)}}function _(t,n,r,l,u){let d=t+r*.23,h=n+l/2;if(f(t,n,r,l,.4,10,u%2?o:a,2),f(t,n,r+2,l+2,10.4,1.9,s,2),u===2||u===4)f(t-r*.18,n-l*.13,r*.55,l*.6,12.3,6,a,1),f(t-r*.18,n-l*.13,r*.57,l*.63,18.3,1.8,o,1),i<2&&f(t-r*.18,n+l*.17,r*.35,1,14,3,c);else{let c=e.pos.length;if(f(t,n,r+3,l+2,12.3,3,u===1?o:a),!i){f(t-1,n-2,r*.59,l*.57,15.32,.42,s);for(let e of[-1,1])f(t-1+e*r*.1,n-2,.42,l*.57,15.76,.1,o)}for(let n=c;n<e.pos.length;n+=3)e.pos[n+1]>14&&(e.pos[n+1]+=(t-e.pos[n])*(u===1?-4:4)/r)}i!==2&&(f(d,h,5,2,.4,8,c),f(t-r*.18,h,r*.37,1.4,3.8,4,c),m(t-r*.18,h+.78,r*.32,.6,4.6),f(d,h+1.9,9,6,8.6,1.2,a),f(d,h+2,8,6,.35,.6,o),i||(f(t,n-l/2,r*.43,1,4,3,c),f(t-r*.5,n,1,l*.5,3,4,c),f(t+r*.5,n,1,l*.31,4,3,c),m(d+2.3,h+1,.55,.6,6.8),p(d,h+5,4,10),(u===3||u===1)&&(f(t-r*.32,h+3,9,5,.35,1.8,o),f(t-r*.32,h+3,8,4,2.2,1.3,3630942))))}if(p(0,d/2,u?14:7,d),t===0&&n===1){if(r===19)_(-7,-18,63,35,4),_(-34,13,22,33,1),f(18,19,40,20,.2,1,o,5),f(18,19,35,15,1.2,.6,2646130,4),p(0,40,79,5);else{let e=[0,1,2,17,18].indexOf(r);for(let t=0;t<4;t++){let n=(t%2?1:-1)*(e===3?28:24+(e+t)%3*4),r=(t<2?-29:21)+((t+e)%3-1)*(e===0?0:5),a=e===4?31:24+(t+e)%3*2;_(n,r,a,23,(e+t)%4),i||p(n/2+a*.115,r+21,Math.abs(n+a*.23)+3,4)}p(0,-10,5,23)}return}if(t===0){if(u){let e=[115,212,368][n-5];if(r===26){for(let t of[-1,1])h(56*t,-8,85,144,e*(1+t*.12),11);for(let t of[.23,.67])h(0,-12,60,29,13,1,e*t)}else if(r===27){h(0,-68,198,67,e,9);for(let t of[-1,1])h(69*t,23,58,135,e*.68,8);g(0,18,62,1)}else for(let t of[-1,1])for(let n of[-1,1])h(t*52,n*53,83,82,e*(.86+t*.12+n*.09),n===t?15:4)}else{let e=14+n*8;if(r===0)for(let t of[-24,24])for(let n of[-24,24])h(t,n,41,38,e+(t===n?6:0),4);else if(r===1)h(0,-13,89,48,e,7),h(-25,21,38,37,e*.67),p(0,39,62,10);else if(r===2)for(let t of[-1,1])h(25*t,0,39,86,e+t*6,10);else if(r===26){for(let t of[-34,0,34])h(t,-6,29,69,e,2),p(t,39,5,21);p(0,48,76,4)}else if(r===27){h(0,-34,94,26,e);for(let t of[-34,34])h(t,8,24,55,e*.72);f(0,8,29,33,.4,.4,4287590,6)}else{for(let t of[-1,1])h(23*t,18*t,41,61,e+t*6,7);h(0,0,36,14,8,1,10)}}return}if(t===2&&!u){let e=[4,3,2,5][r-26],t=108/e;p(0,46,120,19);for(let r=0;r<e;r++){let a=(r-(e-1)/2)*t,s=9+n*5+r%2*4;h(a,10-(n-1)*4,t-3,48+(n-1)*8,s,1),i<2&&(f(a,34,t*.62,2,1,8,c),m(a,35,t*.74,2,10),i||f(a-t*.17,36,t*.12,1,.4,7,o))}if(f(0,39,120,12,12,2,a),m(0,45,119,1,12),r===28&&h(0,-39,90,21,13+n*7,8),r===29)for(let e of[-36,0,36])f(e,-30,26,21,0,8,o,5);r===27&&f(0,-9,14,67,0,8,o);return}if(t===2){let e=[36,56,73][n-5];if(r===39){h(0,-4,200,155,e,-1),f(0,-4,163,119,e+3,8,o,-1),f(0,-4,127,88,e+11,3,c,-1);for(let e of[-1,1])h(e*49,78,55,25,15,4)}else{if(h(0,-5,193,159,e,r===27?-1:11),f(0,78,132,32,13,4,a,4),m(0,94,125,2,14),r===26&&g(0,-4,103,e+3),r===27&&h(0,-21,128,105,e*.53,-1,e+3),r===28)for(let t of[-1,1])h(46*t,-18,63,94,e*(n-4)*.65,9,e+3);if(r===29)for(let t of[-68,-34,0,34,68])h(t,-5,23,116,8,6,e+3);n===7&&(r===26||r===29)&&h(-41,-55,85,37,213,5,e+3)}return}if(r<3){let e=n*12+4;if(r===0)h(-9,-16,72,45,e),h(21,19,29,37,e*.7),f(-13,12,38,11,10,2,a);else if(r===1){h(0,-22,84,37,e);for(let e of[-26,0,26])f(e,12,24,31,0,13,o),f(e,28,19,2,0,10,c),m(e,29,17,1,9),p(e,44,14,28)}else{h(-23,-8,40,72,e+7,6),h(20,-14,38,60,e,3);for(let e of[13,29])f(e,28,13,16,.4,8,o,2)}return}if(r<=32){let e=20+(r-30)*9;if(h(0,-35,96,26,e),h(-36,12,24,65,e-4),h(31,3,34,40,16,6),r===32&&h(-2,-2,25,35,e),f(26,39,44,23,.4,.45,4285286),!i){f(26,39,1,23,.85,.2,a);for(let e of[-1,1])f(26+17*e,39,1,13,.85,.2,a);f(-10,9,1,1,0,23,o),f(-6,9,8,1,19,4,l)}return}let v=[68,103,154][n-5];if(r===33){h(0,-49,173,79,v),h(83,22,27,29,v+49);for(let e of[-76,-38,0,38])f(e,17,36,52,0,23,o),f(e,44,29,2,0,19,0xb74332),f(e,46,23,2,0,15,c),p(e,79,26,67),i||(f(e,68,10,23,.3,7,0xbe4533,2),f(e,74,10,6,7,3,c))}else if(r===34){h(0,-34,173,58,v),h(0,-34,61,139,v+8);for(let e of[-1,1])h(61*e,41,38,74,v*.43);f(0,54,52,45,17,3,a);for(let e of[0,1])f(0,-34,e?38:10,e?10:38,v+14,2,l,0,-.42);for(let e of[0,1])f(0,36,e?29:8,2,v-18-(e?0:10),e?8:29,l,0,-.4)}else if(r===35){h(0,-34,98,95,v+66,8);for(let e of[-1,1])h(e*72,-18,38,128,v*.62);h(0,39,107,42,29),f(0,-34,4,4,v+69,45,o);for(let e of[-36,-12,12,36])f(e,79,13,25,.3,6,s,2)}else if(r===36){h(0,-69,168,47,v*.68);for(let e of[-1,1])h(76*e,17,40,105,v*.48);h(0,7,84,84,25,-1),g(0,7,70,28),p(0,80,172,12);for(let e of[-75,75])p(e,49,13,65)}else if(r===37){for(let e of[-67,67])h(e,-38,76,115,v,10),h(e,63,69,69,36,-1);h(0,-22,78,26,16,1,v*.52),h(0,54,78,14,9,1,18)}else h(-25,-24,143,143,27,-1),g(-25,-24,133,30),f(-25,-24,9,119,80,5,s),h(77,-28,42,133,v*.65,7),h(0,69,139,33,22,4)}var C8=new Map;function w8(e,t,n,i,a){let o=new hb,s=o.box.bind(o);o.box=(e,t,n,r,a,o,c,l=0,u=0,d=0,...f)=>{i&&(Math.min(r,o)<(i===2?5:1.6)||a<(i===2?3:1.05)&&d>=0&&t>.8)||s(e,t,n,r,a,o,c,l,i===2||u>0&&(u<=.8||i===1&&u<=1.5)?0:u,d,...f)};function c(e,t,n,r,i,a=.01,s=.06,c=0,l=0){o.box(e,a,t,n,s,r,i,0,l,c)}function l(e,t,n,r,i,a,s=.01,c=.1,l=0){o.box((e+n)/2,s,(t+r)/2,Math.hypot(e-n,t-r),c,i,a,Math.atan2(r-t,n-e),0,l)}function u(e,t,n){o.box(e,.84,t,16,3,r,2506324,n,1.5),o.box(e,3.84,t,14,2.6,r-.6,1652047,n,1.4),o.box(e,6.44,t,13,.6,r-.9,0xe7f4ff,n,1.4)}function d(e,t,n,r,a){let s=db[e],d=9019058,f=0xd1dfe6,p=3426397,m=1321794,h=(t>4?240:120)/2,g=e+1+.28,_=(e,t,n,i,o,s=.04,l=.21,u=1,d=0)=>c(r+e,a+t,n,i,o,s,l,d,u),v=(e,t,n,i,o=5)=>l(r+e,a+t,r+n,a+i,o,9808052,.02,.27),y=(e,t,n,r)=>{_(e,t,n,r,p,.13,.3,Math.min(n,r)*.08),_(e,t,n-2,r-2,6190215,.45,.31,Math.min(n,r)*.08)};function b(e,t,n,r=!1){if(y(e,t,n,n*.78),!r){let r=Math.floor(n/12);for(let n=0;n<r;n++){let a=(n-(r-1)/2)*12;i||_(e+a-6,t,1,19,f,.82,.08,0),i<2&&(n===0||B(n+13)<.68)&&u(e+a,t,Math.PI/2)}}else for(let r=-2;r<=2;r++)for(let i of[-1,1])for(let a=0;a<1+B(r+3*i)*2;a++)_(e+r*n*.16,t+i*n*.175,n*.12,n*.24,[6849427,1045e4,0xb8c3c6][(a+r+i+6)%3],.83+4*a,3.8,.45)}function x(e,t,n){_(e,t,n,n,p,.5,1,-1),_(e,t,n*.94,n*.94,f,1.5,.5,-1),_(e,t,n*.86,n*.86,1856103,2,.6,-1,-.3),_(e,t,n*.38,n*.38,s,2.6,1,-1,-.18)}function S(n,r,a,o,c,l=0,u=1,h=e){let v=l===1?-1:l===2?Math.min(a,o)*.28:h===0?Math.min(a,o)*.13:1.5,y=(e,t,i,a,o,s=0)=>_(n,r,e,t,o,i,a,v,s);y(a+3,o+3,u-.27,2.5,p),y(a,o,u,c,m,g);let b=(t>=6?14:11)*(i===1?2:1);for(let e=3;e<c-2;e+=b)y(a+.9,o+.9,u+e,h===0?1.3:.55,h===2?0x9ebfd2:x(h));function x(e){return e===0?f:d}if(v>=0)for(let e of[-1,1]){for(let t of[-1,1])_(n+e*(a/2-v-1.2),r+t*o*.5,h===1?3:1.6,1.6,f,u,c,.2),_(n+t*a*.5,r+e*(o/2-v-1.2),1.2,2,d,u,c,.2);if(h===1)for(let t=-1;t<=1;t++)_(n+a*t*.17,r+e*o*.5,.9,.98,d,u,c,.15)}if(y(a+1.8,o+1.8,u+c,1.6,f),y(a+.9,o+.9,u+c-1,1,s,-.34),y(a*.68,o*.6,u+c+1.62,1.1,d),y(a*.57,o*.49,u+c+2.75,.7,p),h===1){for(let e=-1;e<=1;e++)_(n+a*.15*e,r,a*.1,o*.34,d,u+c+3.6,1.36,.6);c>90&&(_(n+a*.2,r,.95,.95,f,u+c+3,16,.1),_(n+a*.2,r,1.7,1.7,0xff8361,u+c+19,1,.3,-1))}}function C(e,t,n,r,i){_(e,t,n,r,d,i,1.5),_(e,t,n,r,m,i+1.5,8,1,g),_(e,t,n,r,f,i+9.5,2)}function w(e,t,n,r,i){y(e,t,n+6,r+6),S(e,t,n,r,i);for(let a=-2;a<=2;a++)_(e+a*n*.18,t,n*.15,r*.84,0xa7becb,i+6,2,.45);for(let a of[-1,1])_(e+a*n*.36,t-r*.33,5,5,p,i+6,17,-1),_(e+a*n*.36,t-r*.33,5.5,5.5,0xe4a858,i+21,2,-1)}function T(e,t,n,r,i,a,o=1){for(let s=0;s<a;s++)S(e,t,n*(1-s*.68/a),r*(1-s*.68/a),i/a-1,o,1+s*i/a)}for(let e of[-1,1])_(e*16,h-3,18,1.5,s,.4,.2,0,-.6);if(v(0,0,0,h,t>4?10:5),n>=10){function e(e,t,n,i,a,s,c,l=0){let u=(e+n)/2,d=(t+i)/2,f=Math.atan2(i-t,n-e),p=o.pos.length;_(u,a,Math.hypot(e-n,t-i)+.35,s,c,d-s/2,s,0,l);for(let e=p;e<o.pos.length;e+=3){let t=o.pos[e]-r-u,n=o.pos[e+1]-d;o.pos[e]=r+u+t*Math.cos(f)-n*Math.sin(f),o.pos[e+1]=d+t*Math.sin(f)+n*Math.cos(f)}}if(t<3&&n>=10&&n<=12){let e=t===1?13:22;_(-3,-8,57,42,f,0,e,3),_(-3,12,51,4,m,1,e-3,1,g),_(-3,-8,61,46,p,e,2,3),_(-4,17,43,17,d,10,2,2),_(-4,25,44,1,s,11,1,0,-.35),n===10?(_(-10,14,23,3,0xcc4231,0,10),_(-10,31,11,22,0xd54332,0,6),_(-10,36,10,7,m,6,2),_(31,-18,10,10,d,0,e+14)):n===11?(_(-3,-8,24,6,s,e+2,2,0,-.3),_(-3,-8,6,23,s,e+2,2,0,-.3)):(_(-19,-13,2,2,d,e+2,20),_(-19,-13,12,2,f,e+17,2),_(18,33,9,18,f,0,5),_(18,33,9,9,m,5,2),_(18,33,7,2,s,7,1,0,-.35))}else if(n===10){y(0,-4,103,83),S(-11,-18,69,47,24),S(36,-28,15,17,46),_(36,-28,17,18,0xffae3d,44,4);for(let e=-1;e<=1;e++)_(-10+e*22,11,20,17,0xd38a2c,1,14),_(-10+e*22,20,16,1.6,0xde4833,1,12,0,-.09),_(-10+e*22,21,12,1.1,6828336,1,9,0),_(-10+e*22,21,19,1.2,0xff5742,12,2,0,-.19),_(-10+e*22,30,8,17,0xffad32,1,4),_(-10+e*22,35,8,5,m,4,2.5),_(-10+e*22,30,6,2,f,6,1)}else if(n===11){y(0,0,98,91),S(0,-19,83,39,53);for(let e of[-1,1])S(e*31,19,18,41,23,0,1,0);_(0,-19,27,30,f,58,1),_(0,-19,21,6,0xffaa20,59,1,0,-.5),_(0,-19,6,23,0xffaa20,59,1,0,-.5),_(0,1,21,1,f,33,21),_(0,2,14,1,0xffaa20,41,4,0,-.52),_(0,2,4,1,0xffaa20,36,14,0,-.52),_(0,15,30,28,f,9,2)}else if(n===12){y(0,0,90,88),S(0,-17,68,37,35),_(0,3,69,2,0xffb031,12,5,0,-.8),S(-33,-17,14,40,41),_(-33,-17,2,2,d,42,28);for(let e=0;e<4;e++)_(-33,-17,14-2*e,1,f,54+4*e,1);for(let e of[-1,1])for(let t=0;t<3;t++){let n=e*(13+10*t);_(n,29,6,13,f,1,3),_(n,29,6,8,m,4,1.8),_(n,29,6,2,0xffb031,6,1,0,-.73)}}else if(n===13){w(-18,-15,54,59,21),b(-16,32,46,!0);for(let e of[-1,1])_(30,18*e,27,27,d,1,35,-1),_(30,18*e,28,28,0xe49c3e,26,5,-1),_(30,18*e,26,26,f,36,2,-1),_(30,18*e,19,19,p,38,1,-1)}else if(n===14){y(0,0,205,197);for(let t of[-1,1]){for(let n of[-1,1])e(-24+n*42,1,-24,88,-34+t*11,5,d);let n=i===2?10:20;for(let r=0;r<n;r++){let a=Math.PI*2*r/n,o=a+Math.PI*2/n,s=-24+73*Math.cos(a),c=88+73*Math.sin(a);e(s,c,-24+73*Math.cos(o),88+73*Math.sin(o),-34+t*6,i===2?5:2.9,f),t>0&&(e(-24,88,s,c,-34,1,9550028),_(s,-34,9,12,r%2?4700154:5872330,c-6,8,2),_(s,-34,9.7,12.8,f,c+2,1))}}_(-24,-34,14,27,4496630,82,12,4),T(55,40,74,81,33,3);for(let e=0;e<4;e++)S(-77+34*e,68,25,25,14,1)}else if(n===15){y(0,0,199,190),T(0,-11,174,138,16,1,1);for(let e=0;e<9;e++)_(0,-11,149*Math.cos(e*.16),121*Math.cos(e*.16),e%2?4234966:2254229,20+6*e,6,-1,-.12);S(-61,64,57,47,24,2),S(61,64,57,47,24,2),x(0,77,36)}else if(n===16){y(0,0,207,194);for(let e of[-1,1])for(let t of[-1,0,1])T(e*66,58*t,60,49,25+8*t,2,2);x(0,13,54),S(0,-62,56,36,79,2),C(0,-34,123,16,23)}}else if(e===0){if(t===4){if(n===0)for(let e of[-1,1])S(25*e,-4,32,75,65+e*5);if(n===1){S(0,-32,89,24,58);for(let e of[-1,1])S(32*e,11,24,50,39);x(0,11,26)}n===2&&(S(-17,-16,59,52,81,2),S(28,20,29,54,37,2),x(-25,34,26))}else if(t===5){if(n===0){for(let e of[-1,1])for(let t of[-1,1])S(e*53,t*51,68,65,89-t*15+e*9,2);x(0,0,33)}if(n===1){for(let e of[-1,1])S(e*54,-15,71,132,125);C(0,0,58,19,41),x(0,75,46)}if(n===2){for(let e=0;e<3;e++)S(0,-68+66*e,174,42,136-38*e);b(0,96,42)}}else if(t===6){if(n===0){for(let e=-1;e<=1;e++)S(e*69,e*35,50,89,210-e*24);x(-53,60,49)}if(n===1){for(let e of[-1,1])S(e*51,0,81,112,223,1);C(0,0,58,27,130),x(0,74,58)}if(n===2){S(0,-26,129,112,196,2);for(let e of[-1,1])S(e*57,67,72,48,72,2)}}else{if(n===0&&(S(0,0,138,120,74,2),S(0,-6,101,89,229,2,75),S(0,-15,68,60,97,2,304)),n===1){for(let e of[-1,1])S(e*53,-15,72,107,349+e*32,2);C(0,0,65,26,216),x(0,77,61)}if(n===2){for(let e=-1;e<=1;e++)S(e*68,30*e,56,88,345-47*e,1);S(-44,78,69,46,82,1)}}}else if(e===1){if(t===4){if(n===0&&(w(0,-11,84,55,38),b(0,37,37,!0)),n===1&&(S(-21,-8,36,69,82),S(21,9,30,60,52)),n===2){for(let e of[-1,1])S(e*23,0,25,71,65);C(0,0,35,31,52)}}else if(t===5){if(n===0)for(let e of[-1,1])for(let t of[-1,1])w(e*52,t*53,78,76,43+9*e);if(n===1)for(let e of[-1,1])w(e*48,-43,74,108,68),b(e*47,64,78,!0);if(n===2){w(0,-8,183,162,92);for(let e of[-1,1])_(81*e,16,12,15,d,1,157,-1)}}else if(t===6){if(n===0){for(let e of[-1,1])S(e*66,0,52,108,207);for(let e=0;e<5;e++)C(0,0,93-10*e,80-e*8,196-e*10)}if(n===1&&(S(-47,-47,70,68,181),S(48,-47,69,70,214),S(-47,48,70,66,138),b(48,50,84)),n===2)for(let e=0;e<5;e++)S(-31+15*e,-22+e*11,116-e*9,117-e*10,44,2,44*e+1)}else{if(n===0&&(S(0,0,138,140,62),S(0,0,89,95,347,0,63),S(0,0,52,59,31,0,410)),n===1)for(let e=0;e<7;e++)S(30*Math.sin(e*1.05),0,119-e*6,111-e*4,53,2,1+e*53);if(n===2){for(let e of[-1,1])S(53*e,0,69,119,379);C(0,-24,73,32,94)}if(n===3)for(let e of[-1,1])for(let t of[-1,1])S(e*51,t*52,66,65,291-47*t+23*e)}}else if(t===4){if(n===0&&T(0,0,99,89,61,3),n===1){for(let e of[-1,1])S(e*25,-6,38,80,50,2);C(0,0,28,26,36)}if(n===2){S(0,-22,92,52,65,2);for(let e of[-1,1])S(e*26,28,32,32,17,1)}}else if(t===5){if(n===0&&(T(0,-18,188,151,103,3,2),x(0,79,45)),n===1){for(let e of[-1,1])for(let t of[-1,1])T(e*48,t*46,81,79,68+e*22,2);x(0,0,40)}n===2&&(T(-36,0,126,174,111,3),b(63,53,78),S(60,-41,69,87,44,2))}else if(t===6){if(n===0){for(let e of[-1,1])S(e*56,0,58,132,180,2);C(0,-10,78,42,125),x(0,43,45)}if(n===1&&(T(0,0,186,175,151,5),S(0,-7,50,51,70,1,153)),n===2)for(let e=-1;e<=1;e++)T(66*e,17*e,61,129,158-e*48,3,2)}else{if(n===0){for(let e of[-1,1])S(69*e,0,51,128,347,2);S(0,0,187,119,53,2,348),x(0,0,69)}if(n===1&&(S(0,0,164,155,63,1),S(0,0,91,91,223,1,64),S(0,0,139,137,37,1,284),S(0,0,105,103,39,1,322),S(0,0,68,66,30,1,362)),n===2){S(0,-44,134,89,386,2);for(let e of[-1,1])T(49*e,50,85,83,155-e*32,4,2)}}}function f(t,n=!1){let r=4215401,a=0xadbbcb,s=0xf3dac1,u=db[e],d=1518142;function f(t,n,l,f,p,m,h,g=0){let _=o.pos.length,v=[1583417,1979204,2567736,1520457,2897475][h%5],y=m===1?-1:m===2?l*.24:m===4?6:2.2,b=(e,r,i,a,o,s=0)=>c(t,n,i,a,o,e,r,s,y),x=m===4?9676212:5926270,S=i===2?m===3||m===4?6:1:Math.ceil(m===3||m===4?p/14:p/24),C=p/S;for(let t=0;t<S;t++)b(t*C,C+.025,l,f,v,e+1.19+B(h)*.15),b((t+1)*C-1,m===4?1.9:1.1,l+.8,f+.8,t===S-1?s:x);if(m!==1)for(let e of[-1,1]){let i=m===2?.23:.45;for(let r of[-1,1])c(t+r*l*i,n+e*f*.5,2.2,1.9,a,1,p,0,0),c(t+e*l*.5,n+r*f*i,2.2,2.1,a,1,p,0,0);if(m===0||m===5)for(let i=-2;i<=2;i++)c(t+i*l*.15,n+e*f*.5,1.4,1.5,m===5?s:r,1,p,0,0)}b(p,3,l+1.6,f+1.6,a),b(p-4,1.9,l+1,f+1,u,-.35),b(p+3,1,l*.91,f*.91,2372165),b(p+4,6,l*.7,f*.56,r);for(let e of[-1,1])c(t+e*.135*l,n,l*.22,f*.37,8951717,p+10,1.6,0,1);if(g===1){b(p+5,17,l*.55,f*.56,d,e+1.29),b(p+22,1.8,l*.57,f*.58,s);for(let e of[-1,1])c(t+l*e*.125,n,1.7,1.7,s,p+23,24,0,.4),c(t+l*e*.125,n,2,2,0xff775b,p+46,1.5,-1)}if(m===2||m===3||m===4)for(let e=_;e<o.pos.length;e+=3){let r=o.pos[e+1]/p,i=m===2?1-.39*r:m===3?.94-.13*Math.cos(r*6.283):1-.18*r,a=m===3?r*.96:0,s=Math.cos(a),c=Math.sin(a),l=o.pos[e]-t,u=o.pos[e+2]-n;o.pos[e]=t+(l*s-u*c)*i+(m===4?(h%2==0?-1:1)*r*r*19:0),o.pos[e+2]=n+(l*c+u*s)*i}}function p(t,n,r,a,o,s=!1){c(t,n,r,a,d,0,o,e+1.23,s?-1:4);for(let e=6;e<o;e+=7)c(t,n,r+1,a+1,7438996,e,1,0,s?-1:4);c(t,n,r+1,a+1,u,o-1,1.5,-.25,s?-1:4),c(t,n,r,a,6321804,o+1,i?3:1.5,0,s?-1:4)}function m(t,n,i,a,o,c=18){l(t,n,i,a,c+1,r,o,3),l(t,n,i,a,c,d,o+3,10,e+1.31),l(t,n,i,a,c+1,s,o+13,2)}function h(e,t,n){c(e,t,n,n,5006202,.8,1.4,0,-1),c(e,t,n*.9,n*.9,0xa0adbf,2.2,1,0,-1),c(e,t,n*.79,n*.79,1463403,3.2,1,-.26,-1),c(e,t,n*.43,n*.43,3309203,4.2,1,-.35,-1);for(let r=0;r<10;r++){let i=r*Math.PI/5;c(e+Math.cos(i)*n*.55,t+Math.sin(i)*n*.55,2,2,s,2,3,-.45,1)}}if(p(0,0,232,230,14),t>=4){for(let e of[-1,1])f(e*58,-57,108,108,375+e*52,t===4?0:5,2+e,+(e===1)),t===5&&f(e*58,58,104,106,250-e*79,e===1?5:0,e+4);if(t===4){p(0,58,223,109,34);for(let e=-7;e<=7;e++)c(e*14,59,9,102,e%2==0?r:a,36,3,0,2);m(-58,-57,58,-57,132,23)}}else if(t===1){h(0,52,100);for(let e of[-1,1])f(e*55,-46,89,84,247+68*e,1,e+1)}else{for(let e of[-1,1])f(e*54,e*34,t===3?74:80,105,t===3?318-e*116:304+e*55,[0,1,4,3][t],e+1,+(e===-1));t===3?h(52,-65,55):m(-54,-34,54,34,t===2?216:128,21)}}(function(e,t,n,r,s){let l=o.pos.length;if(n>=26||n<3&&t<=3||t===1&&e===0||e===2&&t<=4?S8(o,e,t,n<26&&e===2?26+n:n,i):n>=20?f(n-20):d(e,t,n,r,s),t>=6&&([14,15,16,39].includes(n)||n>=33&&n<=38)){let n=t===6?228:495;for(let t of[-1,1]){let r=t===1?n:n*.79;c(t*53,-104,95,29,1321794,0,r,e+1.24,4),c(t*53,-104,97,31,0xb3c6d3,r,3,0,4),c(t*53,-104,96,30,db[e],r-7,2,-.32,4)}}if(t>=5&&!a&&!(n>=14&&n<=16)&&n!==39&&!(n>=20&&n<=25)){let r=n%2?-14:-6,a=t===5?16:t===6?34:63,o=n%3==1?199:213,s=n%3==2?176:158;(e===0||e===1&&t>=6&&n<30||e===2&&t>=6)&&(c(0,r,o,s,1321794,0,a,e+1.24,8),c(0,r,o+2,s+2,8557735,a,2,0,8),i||(c(0,r+s/2,44,5,1321794,1,10,e+1.24,1),c(0,r+s/2+5,51,18,0xdbe3e8,10,1.5,0,2),c(0,r+s/2+14,47,1,db[e],10,1,-.28)))}let u=o.pos.length,p=new sc([4646559,0xffac37,4504319][e]),m=db[e];if(a&&t>=5&&n<10){let i=1e9,a=-1e9,d=1e9,f=-1e9;for(let e=l;e<u;e+=3)o.pos[e+1]>4&&(i=Math.min(i,o.pos[e]),a=Math.max(a,o.pos[e]),d=Math.min(d,o.pos[e+2]),f=Math.max(f,o.pos[e+2]));let p=Math.min(1.52,224/(a-i)),h=Math.min(1.43,202/(f-d));if(t===7||t===6&&(e!==1||n!==1)){for(let e=l;e<u;e+=3)o.pos[e+1]<.35||(o.pos[e]=r+(o.pos[e]-(i+a)*.5)*p,o.pos[e+2]=s+(o.pos[e+2]-(d+f)*.5)*h);let g=t===7?34:21;c(r,s,236,224,1321794,0,g,1+e+.27,7);for(let e=1;e<=4;e++)c(r,s,237,225,e===4?m:8492969,g*e/4,1.3,e===4?-.22:0,7);if(c(r,s,235,223,5795202,g+1.3,1,0,6),t===7||e===0||e===2)for(let i of[-1,1])for(let a of[-1,1]){let o=(t===7?167:77)*(1+B(0+a*15+i*7)*.36);if(i>0&&e===1&&n===3||e===0&&n===2&&i===a)continue;let l=r+a*64,u=s+i*85;c(l,u,79,42,1321794,g+2,o,1+e+.22,4);for(let e=9;e<o;e+=10)c(l,u,79.5,42.5,8624037,e+g+2,1,0,4);c(l,u,80,43,0xaabbcc,o+g+2,2,0,4),c(l,u,52,30,4149861,o+g+4,2,0,4);for(let e of[-1,1])c(l+11*e,u,15,21,7571096,o+g+6,2,0,1)}if(p>1.45)for(let n of[-1,1]){let i=(t===7?138:88)*(1+.13*n);c(r+n*92,s+48*n,42,97,1321794,g+2,i,1+e+.26,5);for(let e=9;e<i;e+=10)c(r+n*92,s+48*n,42.5,97.5,8624037,e+g+2,1,0,5);c(r+n*92,s+48*n,43,98,0xaabccc,i+g+2,2,0,5)}}}for(let e=l;e<o.pos.length;e+=3){let t=o.lit[e/3],r=o.finishes[e/3],i=o.colors[e],a=o.colors[e+1],s=o.colors[e+2];if(t<0&&r!==3&&o.pos[e+1]>1&&!(i>.4&&a<.15&&s<.1)&&n!==19&&n!==18&&n!==15)o.colors[e]=p.r*.78,o.colors[e+1]=p.g*.78,o.colors[e+2]=p.b*.78;else if(r===3||t>=1){let t=.044;o.colors[e]=i*.72+p.r*t,o.colors[e+1]=a*.72+p.g*t,o.colors[e+2]=s*.72+p.b*t}else if(i+a+s>.61&&o.pos[e+1]>2){let t=i+a+s>1.6?.27:.22;o.colors[e]=i*(1-t)+t*p.r,o.colors[e+1]=a*(1-t)+t*p.g,o.colors[e+2]=s*(1-t)+t*p.b}}})(e,t,n,0,0);let p=1;for(let e=0;e<o.pos.length;e+=3)p=Math.max(p,Math.abs(o.pos[e]),Math.abs(o.pos[e+2]));o.span=Math.max(t<=4?120:240,p*2);let m=0;for(let e=1;e<o.pos.length;e+=3)m=Math.max(m,o.pos[e]);return o.roof=m,o}function T8(e,t,n,r,a,o){if(o?.links&&t.k===`C5`)return b8(e,t,o,n,r,a);let s=`HWC`.indexOf(t.k[0]),c=+t.k[1],l=t.look??n3(t),u=c>5&&l<10&&B(t.seed+91)<.3,d=(((s*8+c)*64+l)*3+n)*2+Number(u),f=C8.get(d);f||(f=w8(s,c,l,n,u),C8.size>=72&&C8.delete(C8.keys().next().value),C8.set(d,f));let[p,m]=z(t.parcel||t.r%2==0?t:{...t,r:0}),h=t.r*Math.PI/2,g=Math.cos(h),_=Math.sin(h),v=a&&a!==t.k[0],y=a===t.k[0]?1.26:1,b=y*(o?[1.03,.88,1.12][o.district]:1),x=p/f.span,S=m/f.span,C=s+1+Math.min(1,r)*.29,w=e.pos.length/3,T=i+5.6,E=t.parcel&&c>1,D=E?(ue(t)-T)/Math.max(1,f.roof-T):1+(B(t.seed+17)-.5)*.08;for(let n=0;n<f.pos.length;n+=3){let r=f.pos[n]*x,i=f.pos[n+2]*S,a=n/3,o=f.pos[n+1];e.pos.push(t.x+r*g-i*_,E?o+Math.max(0,o-T)*(D-1):o*D,t.z+r*_+i*g);let s=f.colors[n],c=f.colors[n+1],l=f.colors[n+2],u=f.lit[a];if(v){let t=(s+c+l)*.14;e.colors.push(t,t,t)}else{let t=u===0?b:y;e.colors.push(s*t,c*t,l*t)}let d=t.parcel&&u>=1?.34:1,p=f.uv[a*2+1];e.uv.push(f.uv[a*2]*d,t.parcel&&u>=1&&p>0?Math.max(1,Math.round(p*3.5*D/12)):p),e.finishes.push(v?0:u>=1?3:f.finishes[a]),e.lit.push(v?0:u>=1?C:u)}for(let t of f.indices)e.indices.push(w+t);o&&n===0&&x8(e,t,o,n,a)}var E8=[5563615,0xbfa2ff,7525631,0xffb275,7534021,0xeab378,0xaaa0ff,0xff9ade];function ex(e,t,n,r,i,a,o){let s=t.b,c=ae(t.k),l=z(t)[0],u=I(t,s);if(!l)return;let d=Math.atan2(s.z-t.z,s.x-t.x),f=Math.cos(d),p=Math.sin(d),m=t.parcel?o8(t.k):void 0,h=u,g=(n,r,i,a,s,g,_,v=0,y=0)=>{function b(n,a){let c=e.pos.length;if(e.box(t.x+f*n-p*r,i,t.z+p*n+f*r,a,s,g,_,d,y,v),o&&!y&&(o.ends[0].slope||o.ends[1].slope)&&!(a<.99*u&&Math.abs(n-a/2)>.001&&Math.abs(n+a/2-u)>.001))for(let n=c;n<e.pos.length;n+=3){let r=e.pos[n]-t.x,i=e.pos[n+2]-t.z,a=f*r+p*i,s=(Math.abs(a)<.001?o.ends[0].slope:Math.abs(a-u)<.001?o.ends[1].slope:0)*(f*i-p*r);e.pos[n]+=f*s,e.pos[n+2]+=p*s}}if(!o||i===0||i===3.45||y)return b(n,a);let x=n-a/2,S=n+a/2;if(a<u-.001&&(x<o.ends[0].slope*r||S>u+o.ends[1].slope*r))return;if(!o.openings.length)return b(n,a);let C=c>0&&Math.abs(r)>l*.4&&a>=h-.001?Math.abs(r)*2/l:1;for(let[e,t]of h8(o.openings,r,x,S,C,!!m&&Math.abs(r)>=m.curb))t-e>.001&&(a>=h-.001||t-e>=a-.001)&&b((e+t)/2,t-e)};function _(e,n,s){let d=n-e,f=(e+n)/2,p=s===1?4:.14;if(h=d,s<0){if(a)for(let t=e;t<n;t+=Math.max(10,d/120))g(t,0,.1,5,.2,l*.48,E8[c],-1);for(let t of[e,n])g(t,0,0,3,3,l,2503753),g(t,0,3,3,.3,l,E8[c],-1);return}if(s===1)for(let t=e+5;t<n;t+=Math.max(32,d/80))g(t,0,0,2.6,3.5,l*.66,5663620),g(t,0,3.2,4,.4,l,0x9bb0c0);if(c===0&&!s){g(f,0,0,d,.11,l,6715527);for(let e of[-.34,0,.34])g(f,e*l,.11,d,.014,l*.19,6199202,a?-.58:-.2),g(f,e*l,.124,d,.018,l*(i?.047:a?.12:.075),6870757,a?-1:-.48);if(r)for(let t=e+2;t<n;t+=Math.max(11,d/75))for(let e of[-1,1])g(t,e*l*.48,.12,1.2,.085,.14,0x9fe5e0,-.7);if(r)for(let t=e+6;t<n-1;t+=Math.max(10,d/100))g(t,0,.11,.085,.008,l,3689045);return}let _=c>=4?1450548:3426138;g(f,0,s?3.45:0,o?d:d+.03,s?.55:p,l,_);for(let t of[e,n])if(o){if(t!==0&&t!==u||o.ends[t===0?0:1].connected)continue;g(t,0,p-.1,l,.1,l,_,0,l*.35)}else g(t,0,p-.1,l,.11,l,3360861,0,l*.35);if(m){let{curb:t,median:i,lanes:a}=m,o=l/2-t,s=a===3;for(let u of[-1,1]){if(g(f,u*(t+o/2),p,d,.42,o,8690091),g(f,u*t,p+.41,d,.12,.68,E8[c],-.46),r&&g(f,u*(l/2-1),p+.41,d,.12,.64,3426652),s&&(g(f,u*(t+3),p+.42,d,.06,4.6,5466489),g(f,u*(t+6),p+.42,d,.08,.6,0xd1dee8),g(f,u*(t-1.8),p,d,.09,.52,0xc2d5e3),g(f,u*(i-.32),p+.42,d,.12,.64,0xc2cdd8),r)){for(let r=e+14;r<n-1;r+=Math.max(15,d/64))g(r,u*(t+16.5),p+.42,.21,.05,21,5401474);for(let r=e+40;r<n-8;r+=Math.max(100,d/16))g(r,u*(t+3),p+.48,6,.12,.85,0xffdaab,-.85)}if(r||s){let o=Math.max(22,d/(r?82:24));for(let r=1;r<a;r++)for(let c=e+o/2;c<n-o*.2;c+=o)g(c,u*(i+(t-i)*r/a),p,o*.39,.1,s?.73:.44,0xd7e5ed)}}if(s){if(g(f,0,p,d,.42,i*2,5465977),r)for(let t=e+12;t<n-4;t+=Math.max(36,d/60))g(t,0,p+.42,6,.12,1.6,0xffbe78,-.7)}else g(f,0,p,d,.08,.64,0xaec2d2);return}let v=t.parcel&&l8(t.k);if(v)for(let t of[-1,1]){let i=t*16;g(f,i,p,d,.23,19,3755878),g(f,i,p+.23,d,.11,9,1517111);for(let e of[-1,1])g(f,i+e*5,p+.23,d,.36,1.25,0xa3b9c9),g(f,i+e*6.2,p+.23,d,.18,.55,v.tint,-.52);if(g(f,t*33,p,d,.42,13.5,6913166),g(f,t*27,p+.42,d,.12,.86,v.tint,-.38),r)for(let t=e+4;t<n-1;t+=Math.max(12,d/90))g(t,i,p+.34,1,.11,8.7,5071739)}else{for(let e of[-1,1]){let t=e*l*.431;g(f,t,p,d,.065,i?.15:Math.min(l*.102,.75),E8[c],-1),(r||s)&&g(f,e*l*.48,p,d,s?.78:.13,l*.04,9676727),c>=4&&g(f,e*l*.18,p,d,.23,.55,0xc1d4e5)}if((c===2||c===3)&&g(f,0,p,d,c===3?.36:.14,c===3?2.3:.7,8491939),c===3)for(let t=e+10;t<n;t+=Math.max(50,d/80))g(t,0,p+.36,7,.08,1.8,0xffc78b,-.4);if(r){for(let t=e+3;t<n-2;t+=Math.max(c===0?6:12,d/90))if((c===1||c>=4)&&g(t,0,p,.28,.08,l*.68,6585494),c===2||c===3)for(let e of[-1,1])g(t,e*l*.225,p,4,.04,.25,0xc7dbdf);for(let t=e+8;t<n-3;t+=Math.max(18,d/32)){let e=l*.46;g(t,e,p,.28,.86,.32,5465727),g(t,e,p+.86,.31,.13,.34,8650739,-1)}}}}if(!t.layer)_(0,u,0);else{let e=Math.min(2048,Math.ceil(u/2.5)),r=0,i=lt(t,.5/e,n);for(let a=1;a<=e;a++){let o=a===e?99:lt(t,(a+.5)/e,n);o!==i&&(_(r,u*a/e,i),r=u*a/e,i=o)}}}function tx(e,t,n,r,i,a,o,s=n.around(t)){if(t.k!==`R8`&&o<1.6)for(let[n,a]of[t,t.b].entries()){if(Array.from(s).some(e=>{if(e===t||r.has(ot(t.id,e.id)))return!1;let n=ut(t,e,i);return n&&I(a,R(t,t.b,n[0]))<.51*z(t)[0]+.2})||lt(t,n,i))continue;let o=z(t)[0]*.37,c=I(t,t.b);for(let n of[-1,1]){let r=a.x+n*o*(t.b.z-t.z)/c,i=a.z-n*o*(t.b.x-t.x)/c;e.box(r,.12,i,.32,1,.32,3359314),e.box(r,1.12,i,.32,.23,.32,0xffcc94,0,0,-.35)}}if(!(!a&&!r.size&&ae(t.k)<4))for(let n of s){if(t===n||n.b&&t.id>n.id)continue;let s=ut(t,n,i);if(!s)continue;let c=R(t,t.b,s[0]),l=r.has(ot(t.id,n.id)),u=lt(t,s[0],i)===1?4.25:.25;if(!n.b&&!a&&!l||!l&&t.curve&&n.curve&&t.stroke===n.stroke)continue;if(n.b&&!l&&ae(t.k)>=4){let r=Math.min(z(t)[0],z(n)[0]);e.box(c.x,u,c.z,r,.025,r,3691368,0,r*.35)}if(!a&&!l)continue;let d=Math.max(l?5:3,o*(l?10:6));if(e.box(c.x,u+.03,c.z,d,.09,d,860724,0,d*.34),l)for(let t of[-1,1])e.box(c.x,u+.14,c.z,d*.8,.1,d*.16,0xff5b42,t*Math.PI/4,0,-1);else e.box(c.x,u+.14,c.z,d*.61,.1,d*.61,7405535,0,d*.21,-1)}}function nx(e){let t=new hb,n=e?13:4;t.box(0,.15,0,n,.65,1.95,4546166,0,.38),t.box(0,.8,0,n-.35,.74,1.8,1652047,0,.38),t.box(0,1.54,0,n-.48,.14,1.8,0xe7f4ff,0,.4);for(let e of[-1,1])t.box(0,.71,e*.97,n-.45,.11,.07,4779263,0,0,-1),t.box(n*.5,.5,e*.6,.09,.19,.44,0xbfffff,0,0,-1),t.box(-n*.5,.48,e*.6,.09,.16,.37,0xf55338,0,0,-1);return t.mesh()}function rx(e){if(e===-1)return ix();e<0&&(e=-e-2);let t=new im({side:1,depthWrite:!1,uniforms:{offset:{value:(e%11-5)*.05}},vertexShader:`
 varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;uniform float offset;
 float hash(vec2 p){return fract(sin(dot(p,vec2(57.31,79.2)))*47531.);}
 void main(){
 vec3 v=normalize(d);
 float haze=exp(-max(v.y,0.)*9.);
 vec3 c=vec3(.009,.018,.045)+haze*vec3(.43,.55,.67);
 vec2 u=v.xy/(.2+abs(v.z))*470.;
 c+=smoothstep(.996,1.,hash(floor(u)))*max(0.,1.-length(fract(u)-.5)*2.)*(1.-haze)*.8;
 vec3 a=normalize(vec3(-.30+offset,.16,-1.));float r=length(v-a)/.088;
 c+=vec3(.14,.31,.52)*exp(-r*1.75);
 if(r<1.){
 vec3 n=normalize((v-a)/.088-a*sqrt(1.-r*r));
 float f=max(0.,dot(n,normalize(vec3(-.66,.76,.55))));
 float bands=sin(n.y*35.+sin(n.x*6.)+sin(n.z*21.))*.06+sin(n.y*112.+sin(n.x*16.))*.045;
 c=vec3(.035,.065,.11)+vec3(.57,.78,.92)*(f*(1.+bands)+pow(r,16.)*.39);
 }
 vec2 ring=mat2(.958,.287,-.287,.958)*vec2(v.x-a.x,v.y-a.y);
 float t=length(ring*vec2(1.,5.35))/.088;
 if(v.z<0.&&t>1.33&&t<2.36&&(r>=1.||ring.y<0.)){
 float density=(.29+.08*sin(56.*t)+.05*sin(179.*t))*smoothstep(1.33,1.56,t)*(1.-smoothstep(2.18,2.36,t));
 if(t>1.97&&t<2.02)density*=.18;
 c=mix(c,vec3(.63,.81,.91),density*.36);
 }
 float mist=.5+.16*sin(27.*v.x+sin(v.y*63.))+.19*sin(54.*v.y+3.*sin(v.x*9.));
 c+=vec3(.06,.094,.125)*mist*exp(-abs(v.y-.064)*11.);
 // Sky-only silhouette: it never intersects roads or the building layer.
 float azimuth=atan(v.z,v.x)+offset;
 float ridge=.014+.004*sin(azimuth*21.)+.005*sin(azimuth*7.)+.002*sin(azimuth*59.)+.0014*sin(azimuth*137.);
 c=mix(vec3(.33,.424,.53),c,smoothstep(ridge-.002,ridge+.001,v.y));
 gl_FragColor=vec4(c,1.);}`});return new ud(new Sp(9e3,32,20),t)}function ix(){let e=new Uint8Array(65536),t=4137;for(let n=0;n<e.length;n++)t=Math.imul(t,1664525)+0x3c6ef35f>>>0,e[n]=t>>>24;let n=new pd(e,256,256,er);n.wrapS=n.wrapT=Et,n.minFilter=n.magFilter=on,n.needsUpdate=!0;let r=new im({side:1,depthWrite:!1,uniforms:{field:{value:n}},vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,fragmentShader:`
    varying vec3 d;
    uniform sampler2D field;
    float noiseAt(vec2 p){return texture2D(field,p/256.).r;}
    float clouds(vec2 p){
      mat2 m=mat2(1.64,1.25,-1.25,1.64);
      return .45*noiseAt(p)+.26*noiseAt(m*p)+.15*noiseAt(m*m*p)+.09*noiseAt(m*m*m*p)+.05*noiseAt(m*m*m*m*p);
    }
    float stars(vec2 uv){
      vec2 cell=floor(uv);
      float s=noiseAt(cell+.5);
      return smoothstep(.957,1.,s)*pow(max(0.,1.-length(fract(uv)-.5)*2.),2.);
    }
    vec3 orb(vec3 sky,vec3 v,vec3 axis,float radius,vec3 tint){
      vec3 p=(v-axis)/radius;
      float r=length(p);
      vec3 glow=vec3(.26,.53,1.)*exp(-abs(1.-r)*14.)*.32;
      if(r>1.)return sky+glow;
      vec3 n=normalize(p-axis*sqrt(max(0.,1.-r*r)));
      float lit=max(0.,dot(n,normalize(vec3(-.74,.89,.13))));
      vec2 u=(n.xy+n.z*vec2(.31,.17))*5.;
      float cloud=clouds(u*3.+clouds(u));
      float bands=smoothstep(.5,.72,cloud)*.88;
      vec3 body=vec3(.026,.049,.117)+mix(tint,vec3(.92,.89,1.),bands)*(.09+lit*.91);
      body+=vec3(.026,.074,.14)*pow(r,4.)+vec3(.47,.74,1.)*pow(r,48.)*(.32+lit);
      return mix(body,sky+glow,smoothstep(.988,1.,r));
    }
    void main(){
      vec3 v=normalize(d);
      vec2 uv=vec2(v.x+.61*v.z,v.y+.15*v.z);
      vec3 c=mix(vec3(.018,.03,.09),vec3(.052,.115,.22),exp(-v.y*4.));
      float line=v.y-.31*v.x+.29*v.z;
      float n=clouds(uv*11.);
      float g=clouds(uv*38.+n*3.);
      float dust=exp(-abs(line+.23*(n-.52)+.105*(g-.5))*13.);
      float mist=exp(-abs(line)*4.6);
      c+=mist*vec3(.22,.063,.42)*n+dust*mix(vec3(.16,.045,.29),vec3(.97,.48,.76),smoothstep(.38,.8,g))*smoothstep(.22,.76,n);
      vec3 face=abs(v);
      vec2 s=face.y>max(face.x,face.z)?v.xz/face.y:(face.x>face.z?v.zy/face.x:v.xy/face.z);
      c+=vec3(.74,.79,1.)*(stars(s*165.)*.82+stars(s*62.)*.62);
      c=orb(c,v,normalize(vec3(.56,.40,-.95)),.252,vec3(.092,.34,.62));
      c=orb(c,v,normalize(vec3(.09,.3,-.91)),.043,vec3(.39,.41,.57));
      float haze=exp(-max(v.y,0.)*12.);
      c=mix(c,vec3(.39,.49,.65),haze*.95);
      // Broken ranges to the north and west; open plains to the southeast.
      float a=atan(v.z,v.x);
      float arc=smoothstep(.05,.91,-v.z-.52*v.x);
      if(v.y<.23){
        for(int i=0;i<3;i++){
          float j=float(i);
          vec2 q=vec2(v.x+v.z*.6,v.x*.6-v.z)*7.8+j*18.;
          float peak=abs(sin(4.*a+j+sin(9.*a)*.23));
          float relief=.19+.65*(1.-peak)+.37*(clouds(q*2.)-.46)+.043*(noiseAt(q*17.)-.5);
          float top=(.021-j*.009)+arc*(.185-j*.064)*max(.01,relief);
          if(v.y>top+.002)continue;
          float slope=top-v.y;
          vec2 ledge=q+vec2(6.6,-4.5)*v.y;
          float strata=clouds(ledge*3.+vec2(0.,1.7)*slope);
          float light=smoothstep(.28,.75,strata+.15*(noiseAt(ledge*17.)-.5));
          vec3 rock=mix(vec3(.075,.106,.195),vec3(.44,.52,.67),light);
          rock+=vec3(.29,.29,.34)*(1.-smoothstep(.002,.035,slope))*(.18+.82*light);
          float veil=.16+(2.-j)*.17+.23*smoothstep(.0,.062,slope);
          rock=mix(rock,vec3(.36,.45,.59),veil);
          c=mix(c,rock,(1.-smoothstep(top-.001,top+.001,v.y))*arc);
        }
        c=mix(vec3(.33,.424,.53),c,smoothstep(-.004,.019,v.y));
      }
      gl_FragColor=vec4(c,1.);
    }`});r.addEventListener(`dispose`,()=>n.dispose());let i=new ud(new Sp(9e3,32,20),r);return i.renderOrder=1,i}function ax(e){e.traverse(e=>{e instanceof ud&&(e instanceof Sd&&e.dispose(),e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),e.clear()}var ox=e=>Math.min(6,Math.max(.38,e*.24));function sx(e,t,n){if(!t.add.some(e=>/^[HWC]/.test(e.k)))return;let r=new ct(t.add,n,new Set(t.remove.map(e=>e.id))),i=new Set(e.cuts);for(let e of t.cuts)i.delete(e)||i.add(e);for(let n of t.add)if(/^[HWC]/.test(n.k)&&![...r.around(n)].some(t=>t.b&&!i.has(ot(n.id,t.id))&&ut(n,t,pe(e))))throw Error(`frontage`)}function cx(e,t,n,r,i=0,a){let o=[],s=new ct([],t,a?new Set([a.id]):void 0),c=t.visible(e.cam,r+340,e.items).filter(t=>t.b&&/^R[1-4]$/.test(t.k)&&nt(e.cam,t)<=r+320).sort((t,n)=>nt(e.cam,t)-nt(e.cam,n)||t.id-n.id),l=1600;for(let u of c){let c=u.x>u.b.x||u.x===u.b.x&&u.z>u.b.z,d=c?u.b:u,f=c?u:u.b,p=Math.sign(f.x-d.x),m=Math.sign(f.z-d.z),h=p&&m&&Math.abs(f.x-d.x)!==Math.abs(f.z-d.z),g=Math.max(Math.abs(f.x-d.x),Math.abs(f.z-d.z)),_=tt(e.cam,u),v=(c?1-_:_)*g;for(let c of[-1,1]){let _=-m*c,y=p*c,b={x:0,z:0,k:n,r:((y?y>0?2:0:_>0?1:3)+i)%4,id:a?.id??-1,seed:0,parcel:a?a.parcel:e.urban},[x,S]=z(b),C=!!(p&&m),w=C?Math.min(x,S):p?x:S,T=(Math.abs(_)*x+Math.abs(y)*S+z(u)[0]*Math.hypot(_,y))/2,E=Math.ceil(T/2.5)*2.5,D=_*(C?se(E/2):E),O=y*(C?E-se(E/2):E),k=se(Math.min(g,w)/2)+(u.parcel&&[...t.around(u)].some(e=>e.b&&e.id!==u.id&&nt(d,e)<=0)?z(u)[0]/2:0),A=Math.max(0,Math.floor((v-r-320-k)/w));for(let t=k+A*w;t<=Math.min(g,v+r+320);){if(--l<0||o.length>=240)return o;let n=(f.x-d.x)/g,i=(f.z-d.z)/g,p=(Math.abs(i)*x+Math.abs(n)*S+z(u)[0]*Math.hypot(n,i))/2/(n*n+i*i),m={...b,x:se(d.x+t*n+(h?-c*i*p:D)),z:se(d.z+t*i+(h?c*n*p:O)),id:-1-o.length},_=!1;if(I(m,e.cam)<=r+Math.max(x,S)&&ut(u,m,pe(e))&&(!a||!e.cuts.includes(ot(a.id,u.id))))try{_=!p3(e,m,s).length}catch{}_&&(s.add(m),o.push(m)),t+=_?w:Math.max(5,se(w/10))}}}return o}function lx(e,t,n){let r,i=1/0;for(let a of t){let t=nt(e,a);if(t>n)continue;let o=t*1e3+I(a,e);o<i&&(i=o,r=a)}return r}function ux(e,t,n,r,i,a=!1){if(n===`R8`)return e;let o=ht(e,t,n,r,i);if(o!==e)return o;let s=e,c=r+1e-6,l=(a?40*ce[ae(n)]:oe(n).width)/2,u=l+r;for(let n of t.keys([e.x-u,e.z-u,e.x+u,e.z+u]))for(let r of t.cells.get(n)??[]){if(r.b||r.k[0]===`T`)continue;let[t,n]=z(r);for(let a of[`x`,`z`]){let o=a===`x`?`z`:`x`,u=(a===`x`?t:n)/2,d=(a===`x`?n:t)/2,f=e[a]<r[a]?-1:1,p=r[a]+f*Math.ceil((u+l)/2.5)*2.5,m={...e,[a]:p};if(i){let t=e[a]-i[a];if(!t||t*(p-i[a])<=0)continue;m[o]=se(e[o]+(p-e[a])*(e[o]-i[o])/t)}if(Math.abs(m[o]-r[o])>d)continue;let h=I(m,e);h<c&&(c=h,s=m)}}return s}function dx(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.round(Math.atan2(r,n)*4/Math.PI)*Math.PI/4,a=n*Math.cos(i)+r*Math.sin(i);return L(se(e.x+a*Math.cos(i)),se(e.z+a*Math.sin(i)))}function fx(e,t,n,r,i){if(i<2500)return;let a=Math.max(Math.abs(r.x-n.x),Math.abs(r.z-n.z))/2.5;if(!a)return;let o=(r.x-n.x)/a,s=(r.z-n.z)/a,c=et(Math.floor((i+.5)/(Math.hypot(o,s)*1e3)),0,a);for(;c>0;){let r=f3(e,t,n,0,L(n.x+o*c,n.z+s*c));if(r.mm<=i)return r;c-=Math.max(1,Math.floor((r.mm-i)/(Math.hypot(o,s)*3e3)))}}function px(e,t,n,r,i){let a=i,o=n;for(let s of r.keys([e.x-100,e.z-100,e.x+100,e.z+100]))for(let c of r.cells.get(s)||[]){if(!c.b||c.k===`R8`||nt(e,c)>95)continue;let r=Math.sign(c.b.x-c.x),s=Math.sign(c.b.z-c.z),l=se(((t.x-e.x)*r+(t.z-e.z)*s)/(r*r+s*s)),u=L(e.x+l*r,e.z+l*s),d=I(u,t);Math.abs(l)>=10&&d<a&&d<=I(n,t)+i*.2&&(a=d,o=u)}return o}function mx(e,t,n,r,i,a){if(!/^R[2-4]$/.test(n)||I(r,i)<10)return;let o={...r,b:i,k:n,r:0,id:-1,seed:0},s=[...t.around(o)].filter(e=>e.b&&/^R[1-3]$/.test(e.k)&&ae(e.k)<ae(n)&&(e.b.x-e.x)*(i.z-r.z)===(e.b.z-e.z)*(i.x-r.x)&&(e.x-r.x)*(i.z-r.z)===(e.z-r.z)*(i.x-r.x)&&Math.abs(tt(e,o)-tt(e.b,o))*I(r,i)>=Math.min(10,I(e,e.b)*.5));if(!s.length)return;let c=m3();c.remove=s.slice();for(let r of s){let i={...f3(e,n,r,0,r.b),id:r.id};for(let n of p3(e,i,t)){if(!a||n.b)throw Error(`narrow`);c.remove.includes(n)||c.remove.push(n)}c.add.push(i)}return c}function hx(e,t,n,r){let i=n.b,a=Math.sign(i.x-n.x),o=Math.sign(i.z-n.z),s=Math.max(Math.abs(i.x-n.x),Math.abs(i.z-n.z)),c=a*a+o*o,l=z(n)[0]/2*Math.sqrt(c),u=e=>Math.ceil(e/2.5)*2.5,d=1/0,f=-1/0,p=1/0,m=-1/0;for(let e of r){if(e.b)throw Error(`blocked`);let[t,r]=z(e),i=e.x-n.x,s=e.z-n.z,h=(a*i+o*s)/c,g=(a*s-o*i)/c,_=((Math.abs(a)*t+Math.abs(o)*r)/2+l)/c,v=((Math.abs(o)*t+Math.abs(a)*r)/2+l)/c;d=Math.min(d,-u(_-h)),f=Math.max(f,u(h+_)),p=Math.min(p,-u(v-g)),m=Math.max(m,u(g+v))}let h=(e,t)=>L(n.x+a*e-o*t,n.z+o*e+a*t);for(let r of[p,m].sort((e,t)=>Math.abs(e)-Math.abs(t)))for(let i of[!1,!0]){let a=i?0:Math.abs(r),o=h(0,0),c=h(s,0),l=[];d>=0&&(!a||d>=a)?l.push(o,h(d-a,0),h(d,r)):d>=0?l.push(o,h(0,r)):l.push(h(0,r)),f<=s&&f+a<=s?l.push(h(f,r),h(f+a,0),c):f<=s?l.push(h(s,r),c):l.push(h(s,r));let u=[];try{for(let r=1;r<l.length;r++){if(!I(l[r-1],l[r]))continue;let i=f3(e,n.k,l[r-1],0,l[r]);if(p3(e,i,t).length)throw Error(`blocked`);u.push(i)}if(u.length)return u}catch{}}throw Error(`blocked`)}function gx(e,t,n,r,i){let a=m3(),o=new ct([],t),s=0,c=0,l=r[0],u=!1,d=a3(e,n);for(let t of r.slice(1)){let r=dx(l,t);if(!I(l,r))continue;let f=f3(e,n,l,0,r),p=p3(e,f,o);if(p.some(e=>!!e.b))throw Error(`blocked`);let m=p.length&&!i?hx(e,o,f,p):[f];if(a.add.length&&I(l,m[0]))throw Error(`blocked`);for(let t of m){if(c+=t.mm,u)continue;let r=t.mm<=d-s?t:fx(e,n,t,t.b,d-s);if(r!==t&&(u=!0),!r)continue;let l=p3(e,r,o);if(l.some(e=>e.b||!i))throw Error(`blocked`);for(let e of l)a.remove.includes(e)||a.remove.push(e);a.add.push(r),o.add(r),s+=r.mm}l=m.at(-1).b}return{d:a,used:s,missing:Math.max(0,c-d)}}var _x=`HWCRT`,vx=15;function yx(e,t){let n={},r=[],i=e.worlds.map((e,i)=>{if(e.items.length<2048)return e;if(t.get(e.id)===e.items)r.push(i);else{let t=new Float64Array(vx*e.items.length),r=0;for(let n of e.items)t[r++]=n.id,t[r++]=_x.indexOf(n.k[0]),t[r++]=+n.k[1],t[r++]=n.x,t[r++]=n.z,t[r++]=n.r,t[r++]=n.seed,t[r++]=n.b?.x??NaN,t[r++]=n.b?.z??NaN,t[r++]=n.mm??NaN,t[r++]=n.layer??NaN,t[r++]=n.stroke??NaN,t[r++]=n.curve===void 0?NaN:Number(n.curve),t[r++]=n.parcel===void 0?NaN:Number(n.parcel),t[r++]=n.look??NaN;n[i]=t}return{...e,items:[]}});return{book:{...e,worlds:i},geometry:n,unchanged:r}}var bx=e=>new Map(e.worlds.map(e=>[e.id,e.items])),xx="(function(){var e=[[[-13945,-25600],[-13081,-25600],[-13081,-25509],[-13399,-24781],[-13263,-23553],[-13718,-23007],[-13672,-22643],[-13854,-22415],[-13991,-21596],[-13763,-21369],[-13763,-21141],[-13627,-21005],[-12990,-21050],[-12353,-20823],[-12353,-20595],[-12034,-20231],[-12034,-19913],[-11488,-19412],[-11443,-18639],[-11261,-18411],[-10396,-17956],[-9850,-17820],[-9350,-17865],[-9168,-17683],[-8895,-17683],[-8758,-17820],[-8622,-18275],[-8303,-18093],[-7985,-18411],[-7575,-18002],[-7575,-17865],[-7257,-17638],[-6665,-17729],[-6574,-18047],[-5892,-18093],[-5437,-17729],[-5346,-17319],[-5346,-16364],[-5573,-15864],[-5619,-15454],[-5801,-15272],[-5937,-14817],[-6119,-14681],[-6347,-14135],[-6347,-13862],[-6665,-13771],[-6893,-13270],[-7029,-12724],[-6938,-12269],[-7166,-11814],[-7166,-10404],[-7302,-9949],[-7666,-9630],[-7621,-9221],[-7803,-9039],[-7712,-8129],[-7894,-7674],[-8212,-7446],[-8531,-6627],[-9168,-5945],[-9532,-5718],[-9759,-5718],[-10351,-5445],[-11625,-5354],[-12580,-4899],[-13536,-4034],[-13581,-3807],[-14082,-3124],[-14218,-2351],[-14173,-1759],[-13991,-1077],[-13536,-440],[-13536,-76],[-13399,243],[-13490,925],[-13672,1107],[-13718,1335],[-13672,2472],[-13263,3291],[-12262,4383],[-11579,4747],[-11170,5247],[-10715,5520],[-10533,5839],[-10260,6021],[-10032,6385],[-9850,7067],[-9532,7386],[-9350,7795],[-9077,7977],[-8349,8023],[-7302,8387],[-5801,9433],[-5118,9570],[-4982,9706],[-4209,9706],[-3981,9524],[-3299,9479],[-2707,9206],[-2343,8887],[-1797,8751],[-1297,8387],[-705,8205],[205,7568],[933,7386],[1342,7477],[1934,7431],[2571,7750],[2844,7750],[3299,8068],[4209,8159],[4800,8478],[5528,8614],[6210,8023],[6711,7113],[7257,6840],[7484,7022],[7985,7022],[8212,7340],[8667,7431],[8940,7704],[9532,7977],[9896,7977],[9987,7886],[10260,7977],[11079,7932],[11625,8114],[12216,7977],[13172,8159],[13581,7795],[14127,7795],[14355,7613],[14809,7568],[14900,7431],[15446,7204],[15992,7522],[16083,7704],[15992,8614],[16174,8660],[16265,8523],[16402,8023],[16629,7704],[16629,7295],[16493,6885],[16220,6567],[15082,5930],[14309,5793],[13445,5429],[12762,4838],[12580,4383],[12398,4246],[12307,3791],[11989,3291],[11852,2654],[11807,652],[11716,607],[11625,106],[11306,-394],[11261,-713],[10988,-1077],[10806,-1850],[10897,-2760],[11579,-4671],[11989,-5126],[12262,-5763],[13217,-6627],[13536,-7355],[13581,-7992],[13354,-8675],[12626,-9403],[12171,-9630],[11306,-9767],[10715,-9994],[10214,-10267],[9486,-10995],[8167,-11541],[7348,-12360],[6847,-13680],[6620,-13816],[6392,-14180],[6028,-14317],[5892,-14499],[5482,-14726],[4436,-14772],[3708,-14954],[3253,-15227],[2798,-15727],[2525,-15727],[2389,-15864],[2025,-15909],[1797,-16091],[1388,-16136],[432,-16546],[-250,-17638],[-796,-17911],[-1069,-17911],[-1433,-18411],[-1979,-18684],[-2389,-19276],[-2798,-19549],[-3299,-20095],[-3344,-20504],[-3208,-20686],[-2070,-21096],[-1888,-21323],[-1570,-21414],[-1342,-21733],[-978,-21733],[-614,-22006],[-296,-22051],[-205,-22188],[114,-22188],[387,-22415],[1524,-22597],[1797,-22779],[2616,-22870],[2753,-22779],[3299,-22779],[3890,-22370],[4163,-21869],[4163,-21551],[3845,-21096],[3663,-20368],[3208,-20095],[2980,-19776],[2889,-19367],[2434,-19185],[2389,-18957],[2662,-18548],[2662,-17911],[2798,-17774],[2798,-17456],[3071,-17137],[3208,-17137],[3435,-16637],[3344,-16273],[3390,-15818],[3708,-15500],[4027,-15454],[4254,-15272],[5027,-15272],[5846,-15045],[6074,-14772],[6665,-14499],[7257,-13816],[7484,-12997],[8212,-12087],[8622,-11769],[9714,-11359],[10214,-10813],[11124,-10267],[11761,-10222],[11852,-10085],[12307,-10040],[12808,-9812],[12944,-9585],[13536,-9175],[13581,-8948],[13854,-8629],[13991,-8038],[13991,-7355],[13718,-6900],[13718,-6627],[13581,-6400],[12444,-5263],[12216,-4717],[11852,-4307],[11716,-3670],[11397,-3079],[11215,-2214],[11306,-1395],[11807,-440],[11807,-258],[12171,288],[12307,2836],[12808,4155],[13035,4519],[13809,5156],[14400,5384],[15082,5475],[15537,5702],[15674,5884],[16265,6066],[16720,6430],[16902,6931],[17084,7113],[17084,7659],[16993,8023],[16629,8523],[16538,9024],[16265,9342],[16311,9570],[16447,9661],[16493,10025],[17039,10525],[17266,10571],[17676,10889],[17721,11117],[18267,11845],[18768,12163],[19405,12300],[19541,12573],[19860,12755],[20406,13619],[20497,14483],[20042,14756],[20087,15029],[19678,15393],[19587,15712],[19405,15894],[19041,16030],[18768,15985],[18813,16440],[18495,16849],[18040,16895],[17767,16667],[17403,16758],[17312,16576],[16857,16440],[15901,16485],[15401,16394],[14946,16076],[14718,16121],[14400,15757],[14036,15712],[13763,15348],[13308,15439],[12080,15302],[11716,15439],[11488,15666],[11352,15621],[11170,15757],[10669,15712],[10487,15939],[10169,15985],[9850,16531],[9486,16849],[9441,17077],[9168,17122],[9031,16622],[8895,16485],[9031,16258],[8986,15848],[8849,15757],[8713,15302],[8167,14847],[8167,14574],[7985,14438],[7894,13755],[7211,13391],[6938,13482],[6711,13482],[6574,13346],[6256,13391],[5346,12436],[4845,12209],[4845,11890],[4709,11617],[4300,11208],[3799,10980],[3162,10480],[3208,10025],[3663,9615],[3526,9115],[2161,8341],[1797,8341],[1115,8068],[569,8205],[296,8159],[-341,8614],[-1024,8796],[-1524,9160],[-2252,9388],[-3026,9888],[-3526,9934],[-3936,10161],[-5073,10116],[-5255,9979],[-5619,9979],[-6529,9524],[-7257,8887],[-7939,8705],[-8349,8432],[-8622,8478],[-9168,8341],[-9532,8614],[-9623,9115],[-10032,9615],[-10305,10298],[-10487,10480],[-10487,10798],[-10624,11071],[-10624,11845],[-10942,12527],[-10988,13073],[-11215,13482],[-12080,14301],[-12717,15712],[-13126,16121],[-13399,16167],[-13490,16303],[-13854,16394],[-14264,16667],[-14718,17122],[-14809,17395],[-15037,17532],[-15401,18214],[-15446,18806],[-15219,19306],[-14582,19852],[-14400,20307],[-14173,20353],[-13627,20762],[-13263,21627],[-12944,21854],[-12944,22082],[-12717,22309],[-12717,22400],[-13900,22400],[-13991,21627],[-14173,21536],[-14309,21217],[-14718,20990],[-14900,20398],[-15173,20216],[-15310,19898],[-15719,19625],[-15856,19215],[-15992,19124],[-15947,18032],[-15674,17486],[-15264,17213],[-14445,16167],[-13445,15757],[-13035,15348],[-12444,14028],[-11488,13027],[-11352,12300],[-11124,11936],[-10897,10252],[-9941,8705],[-9805,8114],[-9896,7704],[-10305,7204],[-10487,6567],[-10760,6157],[-11079,5975],[-11761,5202],[-12216,5020],[-13035,4110],[-13354,3928],[-13627,3564],[-13809,3064],[-14036,2836],[-14173,1471],[-13945,652],[-13945,106],[-14036,-394],[-14445,-940],[-14673,-1714],[-14582,-3079],[-13945,-4262],[-12762,-5354],[-12125,-5672],[-10032,-6036],[-9759,-6309],[-9259,-6536],[-8804,-7128],[-8485,-8265],[-9213,-9630],[-9259,-10222],[-9122,-10495],[-9304,-10950],[-9486,-11041],[-9441,-11314],[-9623,-11450],[-9759,-11951],[-10123,-12133],[-10260,-12451],[-10624,-12815],[-10942,-12952],[-11670,-12724],[-11716,-12588],[-12216,-12360],[-12489,-11996],[-12990,-11723],[-13126,-11268],[-13081,-10722],[-13263,-10358],[-13672,-10040],[-13809,-9585],[-14127,-9175],[-14355,-9039],[-14900,-9084],[-15037,-8948],[-15264,-9221],[-15810,-9221],[-16038,-9494],[-16311,-9585],[-16584,-9903],[-16948,-10085],[-17585,-10950],[-17585,-11405],[-17858,-11814],[-17721,-12133],[-17812,-12406],[-17767,-12770],[-17949,-12952],[-17812,-13589],[-18358,-14544],[-18540,-14726],[-19132,-14817],[-20633,-14863],[-21088,-15227],[-21361,-15773],[-21316,-16364],[-20724,-16455],[-20679,-16682],[-20406,-16819],[-20269,-17183],[-19541,-18047],[-19223,-18684],[-18586,-19094],[-18586,-19367],[-18358,-19412],[-18040,-19685],[-17949,-20049],[-17721,-20095],[-17539,-20322],[-16993,-20368],[-16675,-20641],[-16356,-20641],[-16129,-20823],[-15810,-20823],[-15537,-20959],[-15537,-21096],[-15219,-21414],[-15219,-21824],[-15037,-22097],[-15128,-22688],[-15355,-23007],[-15355,-23234],[-15264,-23234],[-15310,-23644],[-14809,-24235],[-14400,-24463],[-14400,-24690],[-14127,-24872],[-14218,-25327]],[[11898,8933],[11579,9251],[11306,9342],[11170,9570],[10988,9615],[10897,10480],[11033,10571],[11033,10753],[10715,10980],[10715,11390],[10487,11481],[10442,11754],[10851,12163],[10715,12436],[10760,12936],[10669,13027],[10851,13619],[11079,13664],[11306,13937],[11534,13983],[11716,14165],[12535,14256],[12808,13801],[13217,13573],[14491,13528],[14764,13346],[14855,12891],[14627,12755],[14764,12118],[14582,11890],[14946,11481],[14946,11299],[14764,11117],[14309,11071],[14309,10889],[14082,10616],[14127,10252],[13900,10116],[13627,9706],[12717,9342],[12626,9115],[12398,8978]],[[-15037,-18912],[-15310,-18821],[-15446,-18593],[-15947,-18548],[-16538,-18184],[-16584,-17592],[-16902,-17228],[-17403,-16955],[-17448,-16682],[-17630,-16500],[-17676,-16091],[-17812,-16e3],[-17721,-15545],[-17312,-15318],[-16311,-15272],[-15901,-15591],[-15628,-15500],[-15128,-16182],[-14900,-16227],[-14718,-16591],[-14491,-16728],[-14173,-16546],[-13490,-16546],[-13217,-16773],[-13217,-17319],[-13081,-17456],[-13081,-17638],[-13354,-17820],[-13354,-18184],[-13718,-18366],[-13991,-18684],[-14582,-18912]]];let t=[-24e3,-25600,24e3,22400],n=[-800,-800,800,800];function r(e){return e.flatMap(([t,n],r)=>{let[i,a]=e[(r+1)%e.length];return[[(3*t+i)/4,(3*n+a)/4],[(t+3*i)/4,(n+3*a)/4]]})}let i=e.map(r).map(r),a=(e,n,r=0)=>e>=t[0]&&n>=t[1]&&e+r<=t[2]&&n+r<=t[3],o=[[[839,0,6,24],[846,31,14,41],[893,65,17,45],[954,84,21,52],[1006,109,10,22],[1075,87,9,30],[1114,49,3,11]],[[899,98,2,9],[952,121,8,23],[1014,147,12,29],[1061,128,4,10]],[[519,463,2,8],[548,432,13,22],[591,430,26,44],[649,416,18,33],[698,412,21,42],[734,446,5,16],[763,464,1,5]],[[527,394,2,8],[554,374,7,18],[579,391,4,15]],[[0,610,7,24],[46,568,12,39],[81,553,17,40],[109,568,11,32],[150,609,12,22],[183,639,2,10]],[[1124,391,2,9],[1104,445,13,38],[1125,507,19,42],[1167,536,13,27],[1200,557,5,11]],[[362,1200,6,17],[377,1157,11,31],[412,1110,16,35],[446,1105,14,31],[498,1071,20,40],[553,1095,11,26],[589,1085,3,12]],[[330,1138,2,7],[355,1112,9,22],[383,1087,4,8]]].map(e=>{let t=[];for(let n=0;n<e.length-1;n++){let[r,i,a,o]=e[n],[s,c,l,u]=e[n+1],d=Math.hypot(s-r,c-i),f=Math.ceil(d/6);for(let p=0;p<f+ +(n===e.length-2);p++){let e=p/f,n=t.length,m=(a+(l-a)*e)*40,h=(Math.sin(n*1.12)*.19+Math.sin(n*2.36)*.13)*m,g=(i-c)/d,_=(s-r)/d,v=40*(r+(s-r)*e-600)+h*g,y=40*(i+(c-i)*e-640)+h*_,b=m*(1+.12*Math.sin(n*3.75));t.push([v-g*b,y-_*b,v+g*b,y+_*b,(o+(u-o)*e)*(.94+.14*Math.cos(n*1.37))])}}return t}).map(e=>[...e.map(e=>e.slice(0,2)),...e.map(e=>e.slice(2,4)).reverse()]);function s(e){let t=/* @__PURE__ */ new Map;for(let n of e)for(let e=0;e<n.length;e++){let[r,i]=n[e],[a,o]=n[(e+1)%n.length];if(i===o)continue;let s=[r,i,o,(a-r)/(o-i)];for(let e=Math.floor(Math.min(i,o)/128);e<=Math.floor(Math.max(i,o)/128);e++){let n=t.get(e);n||t.set(e,n=[]),n.push(s)}}return({x:e,z:n})=>{let r=t.get(Math.floor(n/128));if(!r)return!1;let i=!1;for(let t of r)t[1]>n!=t[2]>n&&e<t[0]+(n-t[1])*t[3]&&(i=!i);return i}}s(i),s(o);var c={version:`2.0-RC1`,catalog:{7:[{tier:1,width:70,depth:70,seats:20,price:800,height:12,out:1,workHours:3.6,shopHours:1.8,jobG:9,shopG:5,appeal:1},{tier:2,width:80,depth:110,seats:70,price:2850,height:21,out:.96667,workHours:3.95,shopHours:2.15,jobG:9.33333,shopG:5.33333,appeal:1.03},{tier:3,width:120,depth:120,seats:250,price:10330,height:38,out:.93333,workHours:4.3,shopHours:2.5,jobG:9.66667,shopG:5.66667,appeal:1.06},{tier:4,width:140,depth:180,seats:900,price:37800,height:68,out:.9,workHours:4.65,shopHours:2.85,jobG:10,shopG:6,appeal:1.09},{tier:5,width:180,depth:210,seats:3200,price:136530,height:121,out:.86667,workHours:5,shopHours:3.2,jobG:10.33333,shopG:6.33333,appeal:1.12},{tier:6,width:220,depth:250,seats:11500,price:498330,height:216,out:.83333,workHours:5.35,shopHours:3.55,jobG:10.66667,shopG:6.66667,appeal:1.15},{tier:7,width:280,depth:300,seats:42e3,price:1848e3,height:384,out:.8,workHours:5.7,shopHours:3.9,jobG:11,shopG:7,appeal:1.18}]},roads:[{id:0,name:`歩道`,width:5,kph:5,cap:40,Gm:1,terminal:0,access:`ground`,wait:0},{id:1,name:`浮遊路`,width:10,kph:20,cap:180,Gm:5,terminal:0,access:`ground`,wait:.025},{id:2,name:`幹線`,width:20,kph:45,cap:800,Gm:20,terminal:0,access:`ground`,wait:.055},{id:3,name:`高速`,width:35,kph:110,cap:3600,Gm:90,terminal:0,access:`bridge`,wait:.1},{id:4,name:`磁気鉄道`,width:12,kph:180,cap:15e3,Gm:180,terminal:65e3,access:`bridge`,wait:.12},{id:5,name:`掘削軌道`,width:10,kph:140,cap:11e3,Gm:240,terminal:8e4,access:`rock`,wait:.15},{id:6,name:`リニア`,width:14,kph:520,cap:45e3,Gm:620,terminal:45e4,access:`bridge`,wait:.2},{id:7,name:`転移`,width:0,kph:0,cap:2500,Gm:0,terminal:18e5,access:`pair`,wait:.03}],skills:[{id:`yield`,base:1550,growth:1.95,gain:.045,max:16},{id:`settle`,base:350,growth:1.85,gain:.14,max:14},{id:`work`,base:950,growth:1.92,gain:.06,max:16},{id:`shop`,base:850,growth:1.92,gain:.06,max:16},{id:`speed`,base:600,growth:1.9,gain:.12,max:12},{id:`capacity`,base:850,growth:1.9,gain:.17,max:14},{id:`turn`,base:650,growth:1.9,gain:.08,max:14}],seedCash:6e3,landG:1600,firstLandG:5,landStep:8,side:40,work:.09,shop:.14,baseShop:.42,fillHours:.65,special:{baseRatio:.6,growth:1.75,gain:.035,max:10},discount:{baseRatio:.08,growth:1.28,gain:.01,max:10},targetHours:24,knee:70,alpha:.32,factor:7.5,cost:{yield:[1550,3023,5894,11494,22412,43703,85220,166179,324048,631893,1232191,2402772,4685404,9136538,17816249,34741685],settle:[350,648,1198,2217,4100,7585,14032,25958,48023,88842,164356,304059,562509,0xfe100],work:[950,1824,3503,6724,12911,24788,47592,91377,175442,336849,646750,1241759,2384177,4577619,8789028,16874933],shop:[850,1632,3134,6017,11552,22179,42583,81758,156975,301391,578671,1111048,2133211,4095764,7863867,0xe66300],speed:[600,1140,2166,4116,7820,14857,28228,53633,101902,193613,367864,698942],capacity:[850,1615,3069,5831,11078,21047,39989,75980,144361,274285,521141,990168,1881318,3574504],turn:[650,1235,2347,4459,8471,16095,30580,58102,110394,209748,398520,757187,1438655,2733444],S1:[480,840,1470,2573,4502,7879,13787,24128,42223,73890],D1:[64,82,105,135,172,220,282,361,462,591],S2:[1710,2993,5237,9165,16038,28067,49117,85954,150419,263232],D2:[228,292,374,479,613,784,1003,1284,1643,2103],S3:[6198,10847,18982,33218,58131,101729,178025,311543,545201,954101],D3:[827,1058,1354,1734,2219,2840,3635,4653,5955,7623],S4:[22680,39690,69458,121551,212714,372249,651436,1140012,1995021,3491287],D4:[3024,3871,4955,6342,8118,10391,13300,17024,21791,27892],S5:[81918,143357,250874,439030,768302,1344528,2352923,4117615,7205826,0xc06a93],D5:[10923,13981,17896,22906,29320,37530,48038,61488,78705,100742],S6:[298998,523247,915682,1602443,2804275,4907480,8588090,0xe553a6,26301025,46026794],D6:[39867,51029,65318,83606,107016,136980,175335,224428,287268,367703],S7:[1108800,1940400,3395700,5942475,0x9eae64,18198830,31847952,55733916,97534353,0xa2c72be],D7:[147840,189236,242222,310043,396855,507975,650208,832266,1065300,1363584]}};let l=[800,3600,22e3,15e4,11e5,84e5,64e6],u=[1,5,24,125,320,400,1250,0],d=[0,0,0,0,12e4,16e4,12e5,48e5],f=[[100,7200],[1e3,66e3],[1e4,6e5],[1e5,55e5]],p={yield:[6e3,2.15,16],settle:[900,2.05,14],work:[3200,2.05,16],shop:[2e3,2.05,16],speed:[900,2.25,12],capacity:[1500,2.15,14],turn:[1800,2.15,14],link:[1600,2.45,10],train:[72e3,2.1,10],workshop:[30,1.29,10],local:[1200,2.4,10],relay:[18e3,2.25,10],duet:[24e3,2.3,10]};for(let[e,t]of l.entries()){let n=e+1;p[`S`+n]=[t*.8,1.7,c.special.max],p[`A`+n]=[t*.6,1.65,c.special.max],p[`P`+n]=[t*.2,1.12,c.special.max],p[`I`+n]=[t*.15,1.4,c.special.max]}let m=Object.fromEntries(Object.entries(p).map(([e,[t,n,r]])=>[e,Array.from({length:r},(e,r)=>Math.round(t*n**r))])),h=[800,4e3,26e3,165e3,98e4,65e5,26e6];Object.fromEntries(Object.entries(m).map(([e,t])=>{let n=Number(e[1])-1,r=Number.isInteger(n)?h[n]/l[n]:{workshop:8,train:.75,speed:1.4,capacity:1.2,turn:1.2,shop:1.25,settle:1.3}[e]??1;return[e,t.map(e=>Math.round(e*r))]}));let g=c.roads.map((e,t)=>({...e,Gm:u[t],terminal:d[t]})),_=c.catalog[7].map((e,t)=>({...e,price:l[t]}));function v(e,t){let n=x(t).seats;return n+Math.round(n*(e.lv[`A`+t[1]]||0)/20)}function y(e){let t=0n;for(let n=1;n<=7;n++){let r=`D`+n;if(Object.hasOwn(e.lv,r)){for(let n of c.cost[r].slice(0,e.lv[r]))t+=BigInt(n);delete e.lv[r]}}let n=BigInt(e.spent);return t>n&&(t=n),e.spent=String(n-t),e.cash=String(BigInt(e.cash)+t),t}let b=e=>e.slice(1)-1,x=e=>_[b(e)],S=e=>g[b(e)],C=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),w=[1,2,2,4,2,.25,2,0],T=e=>b(e)<4?3:6;function E(e){if(e.parcel&&e.k[0]!==`T`){let t=40*(e.k[0]===`R`?w[b(e.k)]:T(e.k));return[t,t]}let[t,n]=e.k[0]==`R`?[S(e.k).width,S(e.k).width]:e.k[0]==`T`?[15,15]:[x(e.k).width,x(e.k).depth];return e.r%2?[n,t]:[t,n]}function D(e,[t,n,r,i]){let a=0,o=1;for(let[s,c,l,u]of[[e.x,e.b.x,t,r],[e.z,e.b.z,n,i]]){if(s===c){if(s<l||s>u)return;continue}let e=(l-s)/(c-s),t=(u-s)/(c-s);a=Math.max(a,Math.min(e,t)),o=Math.min(o,Math.max(e,t))}if(a<=o)return[a,o]}function O(e,t=0){let[n,r]=E(e),i=e.b||e;return[Math.min(e.x,i.x)-n/2-t,Math.min(e.z,i.z)-r/2-t,Math.max(e.x,i.x)+n/2+t,Math.max(e.z,i.z)+r/2+t]}let k=(e,t)=>e+`,`+t,A=[[-1,0],[0,-1],[1,0],[0,1]],j=e=>e.estate??{base:e.bounds,extra:[]},M=/* @__PURE__ */ new WeakMap;function N(e,t,n){let r=j(e),[i,a,o,s]=r.base;if(t>=i&&t<o&&n>=a&&n<s)return!0;if(!r.extra.length)return!1;let c=M.get(r.extra);return c||M.set(r.extra,c=new Set(r.extra)),c.has(k(t,n))}function P(e,t){if(!e.estate)return!0;let[n,r,i,a]=O(t),[o,s,c,l]=e.bounds;if(n<o||r<s||i>c||a>l)return!1;let u=E(t)[0]/2;for(let c=o+800*Math.floor((n-o)/800);c<i;c+=800){let n=r,i=a;if(t.b){let e=D(t,[c-u,s,c+800+u,l]);if(!e)continue;let r=t.b.z-t.z;n=t.z+Math.min(...e.map(e=>e*r))-u,i=t.z+Math.max(...e.map(e=>e*r))+u}for(let t=s+800*Math.floor((n-s)/800);t<i;t+=800)if(!N(e,c,t))return!1}return!0}function F(e){if(!e.estate)return e.terrain!==3&&e.terrain!==4;let{base:t,extra:r}=e.estate;if(!Array.isArray(t)||t.length!==4||e.terrain===4&&(!e.urban||!n.every((e,n)=>t[n]===e)||r?.length>3596)||!t.every(Number.isSafeInteger)||!Array.isArray(r)||r.length>5e5||![0,1].every(e=>t[e+2]>t[e]&&(t[e+2]-t[e])%800==0))return!1;let i=/* @__PURE__ */ new Set,[o,s,c,l]=t;for(let n of r){if(typeof n!=`string`)return!1;let[r,u]=n.split(`,`).map(Number);if(e.terrain===4&&!a(r,u,800)||k(r,u)!==n||![r,u].every(Number.isSafeInteger)||(r-o)%800||(u-s)%800||i.has(n))return!1;let d=(e,n)=>e>=t[0]&&e<t[2]&&n>=t[1]&&n<t[3];if(d(r,u)||!A.some(([e,t])=>d(r+e*800,u+t*800)||i.has(k(r+e*800,u+t*800))))return!1;i.add(n),o=Math.min(o,r),s=Math.min(s,u),c=Math.max(c,r+800),l=Math.max(l,u+800)}return[o,s,c,l].every((t,n)=>t===e.bounds[n])}let ee=[10,11,12,30,31,32],I=[33,34,35,36,37,38],L=[14,15,16,39];function R(e,t){if(!Number.isInteger(t)||t<0||!/^[HWC][1-7]$/.test(e))return!1;let n=+e[1];return t<=2||e===`W7`&&t===3||n===7&&t>=20&&t<=25?!0:e[0]===`H`?n===1?t>=17&&t<=19:t>=26&&t<=28:e[0]===`C`?t>=26&&t<=29||n>=5&&L.includes(t):e===`W3`&&t===13||(n<=4?ee.includes(t)&&(t!==31||n>=2)&&(t!==32||n>=3):I.includes(t))}var z=Uint8Array,B=Uint16Array,V=Int32Array,te=new z([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ne=new z([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),re=new z([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),H=function(e,t){for(var n=new B(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new V(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},U=H(te,2),ie=U.b,ae=U.r;ie[28]=258,ae[258]=28;for(var W=H(ne,0),oe=W.b,se=W.r,ce=new B(32768),G=0;G<32768;++G){var K=(G&43690)>>1|(G&21845)<<1;K=(K&52428)>>2|(K&13107)<<2,K=(K&61680)>>4|(K&3855)<<4,ce[G]=((K&65280)>>8|(K&255)<<8)>>1}for(var q=(function(e,t,n){for(var r=e.length,i=0,a=new B(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new B(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new B(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[ce[d]>>c]=l}else for(s=new B(r),i=0;i<r;++i)e[i]&&(s[i]=ce[o[e[i]-1]++]>>15-e[i]);return s}),J=new z(288),G=0;G<144;++G)J[G]=8;for(var G=144;G<256;++G)J[G]=9;for(var G=256;G<280;++G)J[G]=7;for(var G=280;G<288;++G)J[G]=8;for(var le=new z(32),G=0;G<32;++G)le[G]=5;var ue=/*#__PURE__*/ q(J,9,0),de=/*#__PURE__*/ q(J,9,1),et=/*#__PURE__*/ q(le,5,0),tt=/*#__PURE__*/ q(le,5,1),nt=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Y=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},rt=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},it=function(e){return(e+7)/8|0},at=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new z(e.subarray(t,n))},ot=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],X=function(e,t,n){var r=Error(t||ot[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,X),!n)throw r;return r},st=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new z(0):n.subarray(0,t.b||0);s&&(n=new z(i*3));var _=function(e){var t=n.length;if(e>t){var r=new z(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=Y(e,d,1);var v=Y(e,d+1,3);if(d+=3,!v){var y=it(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&X(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=de,m=tt,h=9,g=5;else if(v==2){var S=Y(e,d,31)+257,C=Y(e,d+10,15)+4,w=S+Y(e,d+5,31)+1;d+=14;for(var T=new z(w),E=new z(19),D=0;D<C;++D)E[re[D]]=Y(e,d+D*3,7);d+=C*3;for(var O=nt(E),k=(1<<O)-1,A=q(E,O,1),D=0;D<w;){var j=A[Y(e,d,k)];d+=j&15;var y=j>>4;if(y<16)T[D++]=y;else{var M=0,N=0;for(y==16?(N=3+Y(e,d,3),d+=2,M=T[D-1]):y==17?(N=3+Y(e,d,7),d+=3):y==18&&(N=11+Y(e,d,127),d+=7);N--;)T[D++]=M}}var P=T.subarray(0,S),F=T.subarray(S);h=nt(P),g=nt(F),p=q(P,h,1),m=q(F,g,1)}else X(1);if(d>o){c&&X(0);break}}l&&_(f+131072);for(var ee=(1<<h)-1,I=(1<<g)-1,L=d;;L=d){var M=p[rt(e,d)&ee],R=M>>4;if((d+=M&15)>o){c&&X(0);break}if(M||X(2),R<256)n[f++]=R;else if(R==256){L=d,p=null;break}else{var B=R-254;if(R>264){var D=R-257,V=te[D];B=Y(e,d,(1<<V)-1)+ie[D],d+=V}var H=m[rt(e,d)&I],U=H>>4;H||X(3),d+=H&15;var F=oe[U];if(U>3){var V=ne[U];F+=rt(e,d)&(1<<V)-1,d+=V}if(d>o){c&&X(0);break}l&&_(f+131072);var ae=f+B;if(f<F){var W=a-F,se=Math.min(F,ae);for(W+f<0&&X(3);f<se;++f)n[f]=r[W+f]}for(;f<ae;++f)n[f]=n[f-F]}}t.l=p,t.p=L,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?at(n,0,f):n.subarray(0,f)},Z=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},ct=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},lt=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new z(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new B(p+1),h=ut(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new z(m),l:h}},ut=function(e,t,n){return e.s==-1?Math.max(ut(e.l,t,n+1),ut(e.r,t,n+1)):t[e.s]=n},dt=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new B(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},en=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},tn=function(e,t,n){var r=n.length,i=it(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},nn=function(e,t,n,r,i,a,o,s,c,l,u){Z(t,u++,n),++i[256];for(var d=lt(i,15),f=d.t,p=d.l,m=lt(a,15),h=m.t,g=m.l,_=dt(f),v=_.c,y=_.n,b=dt(h),x=b.c,S=b.n,C=new B(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=lt(C,7),E=T.t,D=T.l,O=19;O>4&&!E[re[O-1]];--O);var k=l+5<<3,A=en(i,J)+en(a,le)+o,j=en(i,f)+en(a,h)+o+14+3*O+en(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return tn(t,u,e.subarray(c,c+l));var M,N,P,F;if(Z(t,u,1+(j<A)),u+=2,j<A){M=q(f,p,0),N=f,P=q(h,g,0),F=h;var ee=q(E,D,0);Z(t,u,y-257),Z(t,u+5,S-1),Z(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)Z(t,u+3*w,E[re[w]]);u+=3*O;for(var I=[v,x],L=0;L<2;++L)for(var R=I[L],w=0;w<R.length;++w){var z=R[w]&31;Z(t,u,ee[z]),u+=E[z],z>15&&(Z(t,u,R[w]>>5&127),u+=R[w]>>12)}}else M=ue,N=J,P=et,F=le;for(var w=0;w<s;++w){var V=r[w];if(V>255){var z=V>>18&31;ct(t,u,M[z+257]),u+=N[z+257],z>7&&(Z(t,u,V>>23&31),u+=te[z]);var H=V&31;ct(t,u,P[H]),u+=F[H],H>3&&(ct(t,u,V>>5&8191),u+=ne[H])}else ct(t,u,M[V]),u+=N[V]}return ct(t,u,M[256]),u+N[256]},rn=/*#__PURE__*/ new V([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),an=/*#__PURE__*/ new z(0),on=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new z(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=rn[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new B(32768),_=a.h||new B(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new V(25e3),S=new B(288),C=new B(32),w=0,T=0,E=a.i||0,D=0,O=d;E+2<o;++E){var k=b(E),A=E&32767,j=_[k];if(g[A]=j,_[k]=A,d<=E){var M=o-E;if((w>7e3||D>24576)&&(M>423||!l)){u=nn(e,c,0,x,S,C,T,D,O,E-O,u),D=w=T=0,O=E;for(var N=0;N<286;++N)S[N]=0;for(var N=0;N<30;++N)C[N]=0}var P=2,F=0,ee=m,I=A-j&32767;if(M>2&&k==b(E-I))for(var L=Math.min(p,M)-1,R=Math.min(32767,E),re=Math.min(258,M);I<=R&&--ee&&A!=j;){if(e[E+P]==e[E+P-I]){for(var H=0;H<re&&e[E+H]==e[E+H-I];++H);if(H>P){if(P=H,F=I,H>L)break;for(var U=Math.min(I,H-2),ie=0,N=0;N<U;++N){var W=E-I+N&32767,oe=W-g[W]&32767;oe>ie&&(ie=oe,j=W)}}}A=j,j=g[A],I+=A-j&32767}if(F){x[D++]=268435456|ae[P]<<18|se[F];var ce=ae[P]&31,G=se[F]&31;T+=te[ce]+ne[G],++S[257+ce],++C[G],d=E+P,++w}else x[D++]=e[E],++S[e[E]]}}for(E=Math.max(E,d);E<o;++E)x[D++]=e[E],++S[e[E]];u=nn(e,c,l,x,S,C,T,D,O,E-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=E)}else{for(var K=Math.max(o,d+l),E=d;E<K;E+=65535){var q=E+65535;q>=o&&(c[u/8|0]=l,q=o),u=tn(c,u+1,e.subarray(E,q))}a.i=o}return at(s,0,r+it(u)+i)},sn=/*#__PURE__*/ (function(){for(var e=/* @__PURE__ */ new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),cn=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=sn[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},ln=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new z(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return on(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},un=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},dn=function(e,t){var n=t.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=t.level<2?4:t.level==9?2:0,e[9]=3,t.mtime!=0&&un(e,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),n){e[3]=8;for(var r=0;r<=n.length;++r)e[r+10]=n.charCodeAt(r)}},er=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&X(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},tr=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},nr=function(e){return 10+(e.filename?e.filename.length+1:0)};function rr(e,t){t||={};var n=cn(),r=e.length;n.p(e);var i=ln(e,t,nr(t),8),a=i.length;return dn(i,t),un(i,a-8,n.d()),un(i,a-4,r),i}function ir(e,t){var n=er(e),r=e.length-n-8,i=tr(e);return(r<0||i>r*1032)&&X(6,`invalid gzip data`),st(e.subarray(n,-8),{i:2},t&&t.out||new z(i),t&&t.dictionary)}var ar=typeof TextEncoder<`u`&&/*#__PURE__*/ new TextEncoder,or=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{or.decode(an,{stream:!0})}catch{}var sr=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:at(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function cr(e,t){if(t){for(var n=new z(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(ar)return ar.encode(e);for(var i=e.length,a=new z(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new z(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return at(a,0,o)}function lr(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(or)return or.decode(e);var i=sr(e),a=i.s,n=i.r;return n.length&&X(8),a}function Q(e){if(!e)throw Error(`invalid`)}let $=e=>Number.isSafeInteger(e)&&e>=0,ur=e=>/^(?:[HWC][1-7]|R[1-8]|T[5-8])$/.test(e),dr=e=>Q(Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<2e6);function ei(e){dr(e),Q([e.h,e.pitch,e.fov,e.yaw].every(Number.isFinite)&&e.h>=1&&e.h<=2e6&&e.fov>=22&&e.fov<=96&&Math.abs(e.pitch)<=90)}function ti(e,t,n){let r=/* @__PURE__ */ new Set;Q(e.length<=5e5&&Array.isArray(e));for(let t of e){if(Q(ur(t.k)&&$(t.id)&&!r.has(t.id)&&$(t.r)&&t.r<4&&$(t.seed)),t.look!==void 0&&Q(R(t.k,t.look)),t.parcel!==void 0&&Q(typeof t.parcel==`boolean`),t.stroke!==void 0&&Q(t.b&&t.k!==`R8`&&$(t.stroke)),t.curve!==void 0&&Q(t.b&&typeof t.curve==`boolean`),r.add(t.id),dr(t),Q(!!t.b==(t.k[0]===`R`)),t.b&&(dr(t.b),Q($(t.mm)&&(t.mm>0||t.k===`R8`)&&(t.x!==t.b.x||t.z!==t.b.z))),n&&t.b){let n=C(t,t.b);t.k===`R8`?Q(n>=12800&&t.mm===0&&[t,t.b].every(t=>e.some(e=>e.k===`T8`&&C(e,t)<8))):Q(t.mm>=Math.round(n*1e3)&&t.mm<=Math.round(n*3e3))}if(n){let[e,r,i,a]=O(t);Q(e>=n[0]&&r>=n[1]&&i<=n[2]&&a<=n[3])}}for(let e of t)Q(/^\\d+\\/\\d+$/.test(e)&&e.split(`/`).every(e=>r.has(+e)))}function ni(e){Q((e.terrain===1||e.terrain===2||e.terrain===3||e.terrain===4)&&$(e.seed)&&$(e.next)&&typeof e.name==`string`&&e.name.length<=50&&typeof e.play==`boolean`&&typeof e.id==`string`);for(let t of[e.cash,e.spent,e.earned])Q(typeof t==`string`&&/^\\d{1,200}$/.test(t));for(let t of[e.waiting,e.last,e.age,e.high,e.peak,e.frac,...Object.values(e.milestones)])Q(Number.isFinite(t)&&t>=0);Q(e.frac<1&&e.bounds.length===4&&e.bounds.every(Number.isSafeInteger)&&[0,1].every(t=>{let n=e.bounds[t+2]-e.bounds[t];return n>=(e.estate?800:4e3)&&n<=1638400&&n%800==0})),Q(ur(e.tool)),ei(e.cam);for(let t of e.views)ei(t),Q(typeof t.name==`string`);Q(F(e)),ti(e.items,e.cuts,e.bounds),e.estate&&Q(e.items.every(t=>P(e,t)));for(let[t,n]of Object.entries(e.stock))Q(ur(t)&&$(n));for(let[t,n]of Object.entries(e.lv))Q($(n)&&(Object.hasOwn(m,t)?n<=m[t].length:/^D[1-7]$/.test(t)&&n<=c.cost.D1.length));for(let[t,n]of Object.entries(e.bonus||{}))Q(/^[HWC][1-7]$/.test(t)&&$(n)&&n<100);for(let[t,n]of Object.entries(e.arrivals||{}))Q(/^H[1-7]$/.test(t)&&$(n)&&n<=(e.stock[t]||0));let t=e.journal;if(t!==void 0){Q(!!t&&Array.isArray(t.places)&&t.places.length<=1e3);for(let e of t.places)dr(e),Q(typeof e.name==`string`&&e.name.length<=60);for(let[e,n]of Object.entries(t.built))Q($(+e)&&$(n));for(let[e,n]of Object.entries(t.notes))Q($(+e)&&typeof n==`string`&&n.length<=240);t.bridge&&Q($(t.bridge.m)&&$(t.bridge.pop));for(let[e,n]of Object.entries(t.skyline))Q($(+e)&&Array.isArray(n)&&n.length===96&&n.every($));t.photo&&(ei(t.photo.at),Q(typeof t.photo.url==`string`&&t.photo.url.length<5e5&&/^data:image\\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(t.photo.url)))}let n=0;for(let t of e.items)if(Q(t.id<e.next&&(t.stroke===void 0||t.stroke>0&&t.stroke<e.next)),t.k[0]===`H`){let r=e.pop[t.id];Q(Number.isFinite(r)&&r>=0&&r<=v(e,t.k)),n++}Q(Object.keys(e.pop).length===n),e.rewardedThrough!==void 0&&Q(e.rewardedThrough<=e.peak&&f.some(([t])=>t===e.rewardedThrough)),e.epoch&&Q([e.epoch.offset,e.epoch.left,e.epoch.right].every(e=>Number.isFinite(e)&&e>=0)&&e.epoch.offset<=(e.epoch.routing===4?432:128))}function ri(e){let t=JSON.parse(lr(ir(e)));return Q(t.version===2),t.worlds.forEach(e=>{ni(e),y(e)}),t.plans.forEach(e=>ti(e.items,e.cuts)),t}let ii=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)});var ai=class{db;gen=0;slot=0;fallback=!1;async load(){let e=indexedDB.open(`planet-one-v2`,1);e.onupgradeneeded=()=>e.result.createObjectStore(`book`),this.db=await ii(e);let t=this.db.transaction(`book`).objectStore(`book`),[n,r,i]=await Promise.all([`head`,0,1].map(e=>ii(t.get(e))));if(!n)return{version:2,worlds:[],active:``,plans:[]};this.gen=n.gen,this.slot=n.slot;try{return ri(this.slot?i:r)}catch{return this.fallback=!0,this.slot=1-this.slot,ri(this.slot?i:r)}}async save(e){let t=rr(cr(JSON.stringify(e)),{level:1});ri(t);let n=this.db.transaction(`book`,`readwrite`),r=n.objectStore(`book`),i=1-this.slot,a=this.gen+1;if(((await ii(r.get(`head`)))?.gen||0)!==this.gen)throw n.abort(),Error(`conflict`);r.put(t,i);let o=await ii(r.get(i));if(o.length!==t.length||o.some((e,n)=>t[n]!==e))throw n.abort(),Error(`invalid`);e.worlds.length||r.put(t,1-i),r.put({slot:i,gen:a},`head`),await new Promise((e,t)=>{n.oncomplete=()=>e(),n.onabort=()=>t(n.error)}),this.gen=a,this.slot=i}};function oi(e,t){for(let n of e.unchanged){let r=e.book.worlds[n],i=t.get(r.id);if(!i)throw Error(`invalid`);r.items=i}for(let[t,n]of Object.entries(e.geometry)){let r=e.book.worlds[Number(t)].items;for(let e=0;e<n.length;e+=15){let t={id:n[e],k:`HWCRT`[n[e+1]]+n[e+2],x:n[e+3],z:n[e+4],r:n[e+5],seed:n[e+6]};Number.isNaN(n[e+7])||(t.b={x:n[e+7],z:n[e+8]}),Number.isNaN(n[e+9])||(t.mm=n[e+9]),Number.isNaN(n[e+10])||(t.layer=n[e+10]),Number.isNaN(n[e+11])||(t.stroke=n[e+11]),Number.isNaN(n[e+12])||(t.curve=!!n[e+12]),Number.isNaN(n[e+13])||(t.parcel=!!n[e+13]),Number.isNaN(n[e+14])||(t.look=n[e+14]),r.push(t)}}return e.book}let si=e=>new Map(e.worlds.map(e=>[e.id,e.items])),ci=new ai,li=/* @__PURE__ */ new Map;self.onmessage=async({data:e})=>{try{if(e===null){let e=await ci.load();li=si(e),self.postMessage({book:e,fallback:ci.fallback})}else{let t=oi(e,li);await ci.save(t),li=si(t),self.postMessage({ok:!0})}}catch(e){self.postMessage({error:e instanceof Error?e.message:`invalid`})}}})();",Sx=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,xx],{type:`text/javascript;charset=utf-8`});function Cx(e){let t;try{if(!(t=Sx&&(self.URL||self.webkitURL).createObjectURL(Sx)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(xx),{name:e?.name})}}var wx=Uint8Array,Tx=Uint16Array,Ex=Int32Array,e5=new wx([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),t5=new wx([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),n5=new wx([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),r5=function(e,t){for(var n=new Tx(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new Ex(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},i5=r5(e5,2),a5=i5.b,o5=i5.r;a5[28]=258,o5[258]=28;for(var s5=r5(t5,0),c5=s5.b,l5=s5.r,u5=new Tx(32768),d5=0;d5<32768;++d5){var f5=(d5&43690)>>1|(d5&21845)<<1;f5=(f5&52428)>>2|(f5&13107)<<2,f5=(f5&61680)>>4|(f5&3855)<<4,u5[d5]=((f5&65280)>>8|(f5&255)<<8)>>1}for(var p5=(function(e,t,n){for(var r=e.length,i=0,a=new Tx(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new Tx(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new Tx(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[u5[d]>>c]=l}else for(s=new Tx(r),i=0;i<r;++i)e[i]&&(s[i]=u5[o[e[i]-1]++]>>15-e[i]);return s}),m5=new wx(288),d5=0;d5<144;++d5)m5[d5]=8;for(var d5=144;d5<256;++d5)m5[d5]=9;for(var d5=256;d5<280;++d5)m5[d5]=7;for(var d5=280;d5<288;++d5)m5[d5]=8;for(var h5=new wx(32),d5=0;d5<32;++d5)h5[d5]=5;var g5=p5(m5,9,0),_5=p5(m5,9,1),v5=p5(h5,5,0),y5=p5(h5,5,1),b5=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},x5=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},S5=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},C5=function(e){return(e+7)/8|0},w5=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new wx(e.subarray(t,n))},T5=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],E5=function(e,t,n){var r=Error(t||T5[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,E5),!n)throw r;return r},e7=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new wx(0):n.subarray(0,t.b||0);s&&(n=new wx(i*3));var _=function(e){var t=n.length;if(e>t){var r=new wx(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=x5(e,d,1);var v=x5(e,d+1,3);if(d+=3,!v){var y=C5(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&E5(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=_5,m=y5,h=9,g=5;else if(v==2){var S=x5(e,d,31)+257,C=x5(e,d+10,15)+4,w=S+x5(e,d+5,31)+1;d+=14;for(var T=new wx(w),E=new wx(19),D=0;D<C;++D)E[n5[D]]=x5(e,d+D*3,7);d+=C*3;for(var O=b5(E),k=(1<<O)-1,A=p5(E,O,1),D=0;D<w;){var j=A[x5(e,d,k)];d+=j&15;var y=j>>4;if(y<16)T[D++]=y;else{var ee=0,M=0;for(y==16?(M=3+x5(e,d,3),d+=2,ee=T[D-1]):y==17?(M=3+x5(e,d,7),d+=3):y==18&&(M=11+x5(e,d,127),d+=7);M--;)T[D++]=ee}}var N=T.subarray(0,S),te=T.subarray(S);h=b5(N),g=b5(te),p=p5(N,h,1),m=p5(te,g,1)}else E5(1);if(d>o){c&&E5(0);break}}l&&_(f+131072);for(var ne=(1<<h)-1,re=(1<<g)-1,P=d;;P=d){var ee=p[S5(e,d)&ne],ie=ee>>4;if((d+=ee&15)>o){c&&E5(0);break}if(ee||E5(2),ie<256)n[f++]=ie;else if(ie==256){P=d,p=null;break}else{var ae=ie-254;if(ie>264){var D=ie-257,F=e5[D];ae=x5(e,d,(1<<F)-1)+a5[D],d+=F}var oe=m[S5(e,d)&re],se=oe>>4;oe||E5(3),d+=oe&15;var te=c5[se];if(se>3){var F=t5[se];te+=S5(e,d)&(1<<F)-1,d+=F}if(d>o){c&&E5(0);break}l&&_(f+131072);var I=f+ae;if(f<te){var L=a-te,R=Math.min(te,I);for(L+f<0&&E5(3);f<R;++f)n[f]=r[L+f]}for(;f<I;++f)n[f]=n[f-te]}}t.l=p,t.p=P,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?w5(n,0,f):n.subarray(0,f)},t7=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},n7=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},r7=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new wx(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new Tx(p+1),h=i7(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new wx(m),l:h}},i7=function(e,t,n){return e.s==-1?Math.max(i7(e.l,t,n+1),i7(e.r,t,n+1)):t[e.s]=n},a7=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Tx(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},o7=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},s7=function(e,t,n){var r=n.length,i=C5(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},c7=function(e,t,n,r,i,a,o,s,c,l,u){t7(t,u++,n),++i[256];for(var d=r7(i,15),f=d.t,p=d.l,m=r7(a,15),h=m.t,g=m.l,_=a7(f),v=_.c,y=_.n,b=a7(h),x=b.c,S=b.n,C=new Tx(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=r7(C,7),E=T.t,D=T.l,O=19;O>4&&!E[n5[O-1]];--O);var k=l+5<<3,A=o7(i,m5)+o7(a,h5)+o,j=o7(i,f)+o7(a,h)+o+14+3*O+o7(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return s7(t,u,e.subarray(c,c+l));var ee,M,N,te;if(t7(t,u,1+(j<A)),u+=2,j<A){ee=p5(f,p,0),M=f,N=p5(h,g,0),te=h;var ne=p5(E,D,0);t7(t,u,y-257),t7(t,u+5,S-1),t7(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)t7(t,u+3*w,E[n5[w]]);u+=3*O;for(var re=[v,x],P=0;P<2;++P)for(var ie=re[P],w=0;w<ie.length;++w){var ae=ie[w]&31;t7(t,u,ne[ae]),u+=E[ae],ae>15&&(t7(t,u,ie[w]>>5&127),u+=ie[w]>>12)}}else ee=g5,M=m5,N=v5,te=h5;for(var w=0;w<s;++w){var F=r[w];if(F>255){var ae=F>>18&31;n7(t,u,ee[ae+257]),u+=M[ae+257],ae>7&&(t7(t,u,F>>23&31),u+=e5[ae]);var oe=F&31;n7(t,u,N[oe]),u+=te[oe],oe>3&&(n7(t,u,F>>5&8191),u+=t5[oe])}else n7(t,u,ee[F]),u+=M[F]}return n7(t,u,ee[256]),u+M[256]},l7=new Ex([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),u7=new wx(0),d7=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new wx(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=l7[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new Tx(32768),_=a.h||new Tx(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new Ex(25e3),S=new Tx(288),C=new Tx(32),w=0,T=0,E=a.i||0,D=0,O=d;E+2<o;++E){var k=b(E),A=E&32767,j=_[k];if(g[A]=j,_[k]=A,d<=E){var ee=o-E;if((w>7e3||D>24576)&&(ee>423||!l)){u=c7(e,c,0,x,S,C,T,D,O,E-O,u),D=w=T=0,O=E;for(var M=0;M<286;++M)S[M]=0;for(var M=0;M<30;++M)C[M]=0}var N=2,te=0,ne=m,re=A-j&32767;if(ee>2&&k==b(E-re))for(var P=Math.min(p,ee)-1,ie=Math.min(32767,E),ae=Math.min(258,ee);re<=ie&&--ne&&A!=j;){if(e[E+N]==e[E+N-re]){for(var F=0;F<ae&&e[E+F]==e[E+F-re];++F);if(F>N){if(N=F,te=re,F>P)break;for(var oe=Math.min(re,F-2),se=0,M=0;M<oe;++M){var I=E-re+M&32767,L=I-g[I]&32767;L>se&&(se=L,j=I)}}}A=j,j=g[A],re+=A-j&32767}if(te){x[D++]=268435456|o5[N]<<18|l5[te];var R=o5[N]&31,ce=l5[te]&31;T+=e5[R]+t5[ce],++S[257+R],++C[ce],d=E+N,++w}else x[D++]=e[E],++S[e[E]]}}for(E=Math.max(E,d);E<o;++E)x[D++]=e[E],++S[e[E]];u=c7(e,c,l,x,S,C,T,D,O,E-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=E)}else{for(var le=Math.max(o,d+l),E=d;E<le;E+=65535){var z=E+65535;z>=o&&(c[u/8|0]=l,z=o),u=s7(c,u+1,e.subarray(E,z))}a.i=o}return w5(s,0,r+C5(u)+i)},f7=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),p7=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=f7[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},m7=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new wx(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return d7(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},h7=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},g7=function(e,t){var n=t.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=t.level<2?4:t.level==9?2:0,e[9]=3,t.mtime!=0&&h7(e,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),n){e[3]=8;for(var r=0;r<=n.length;++r)e[r+10]=n.charCodeAt(r)}},_7=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&E5(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},v7=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},y7=function(e){return 10+(e.filename?e.filename.length+1:0)};function b7(e,t){t||={};var n=p7(),r=e.length;n.p(e);var i=m7(e,t,y7(t),8),a=i.length;return g7(i,t),h7(i,a-8,n.d()),h7(i,a-4,r),i}function x7(e,t){var n=_7(e),r=e.length-n-8,i=v7(e);return(r<0||i>r*1032)&&E5(6,`invalid gzip data`),e7(e.subarray(n,-8),{i:2},t&&t.out||new wx(i),t&&t.dictionary)}var S7=typeof TextEncoder<`u`&&new TextEncoder,C7=typeof TextDecoder<`u`&&new TextDecoder;try{C7.decode(u7,{stream:!0})}catch{}var w7=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:w5(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function T7(e,t){if(t){for(var n=new wx(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(S7)return S7.encode(e);for(var i=e.length,a=new wx(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new wx(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return w5(a,0,o)}function E7(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(C7)return C7.decode(e);var i=w7(e),a=i.s,n=i.r;return n.length&&E5(8),a}function e9(e){if(!e)throw Error(`invalid`)}var t9=e=>Number.isSafeInteger(e)&&e>=0,n9=e=>/^(?:[HWC][1-7]|R[1-8]|T[5-8])$/.test(e),r9=e=>e9(Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<2e6);function i9(e){r9(e),e9([e.h,e.pitch,e.fov,e.yaw].every(Number.isFinite)&&e.h>=1&&e.h<=2e6&&e.fov>=22&&e.fov<=96&&Math.abs(e.pitch)<=90)}function a9(e,t,n){let r=new Set;e9(e.length<=5e5&&Array.isArray(e));for(let t of e){if(e9(n9(t.k)&&t9(t.id)&&!r.has(t.id)&&t9(t.r)&&t.r<4&&t9(t.seed)),t.look!==void 0&&e9(t3(t.k,t.look)),t.parcel!==void 0&&e9(typeof t.parcel==`boolean`),t.stroke!==void 0&&e9(t.b&&t.k!==`R8`&&t9(t.stroke)),t.curve!==void 0&&e9(t.b&&typeof t.curve==`boolean`),r.add(t.id),r9(t),e9(!!t.b==(t.k[0]===`R`)),t.b&&(r9(t.b),e9(t9(t.mm)&&(t.mm>0||t.k===`R8`)&&(t.x!==t.b.x||t.z!==t.b.z))),n&&t.b){let n=I(t,t.b);t.k===`R8`?e9(n>=12800&&t.mm===0&&[t,t.b].every(t=>e.some(e=>e.k===`T8`&&I(e,t)<8))):e9(t.mm>=Math.round(n*1e3)&&t.mm<=Math.round(n*3e3))}if(n){let[e,r,i,a]=st(t);e9(e>=n[0]&&r>=n[1]&&i<=n[2]&&a<=n[3])}}for(let e of t)e9(/^\d+\/\d+$/.test(e)&&e.split(`/`).every(e=>r.has(+e)))}function o9(e){e9((e.terrain===1||e.terrain===2||e.terrain===3||e.terrain===4)&&t9(e.seed)&&t9(e.next)&&typeof e.name==`string`&&e.name.length<=50&&typeof e.play==`boolean`&&typeof e.id==`string`);for(let t of[e.cash,e.spent,e.earned])e9(typeof t==`string`&&/^\d{1,200}$/.test(t));for(let t of[e.waiting,e.last,e.age,e.high,e.peak,e.frac,...Object.values(e.milestones)])e9(Number.isFinite(t)&&t>=0);e9(e.frac<1&&e.bounds.length===4&&e.bounds.every(Number.isSafeInteger)&&[0,1].every(t=>{let n=e.bounds[t+2]-e.bounds[t];return n>=(e.estate?800:4e3)&&n<=1638400&&n%800==0})),e9(n9(e.tool)),i9(e.cam);for(let t of e.views)i9(t),e9(typeof t.name==`string`);e9(b4(e)),a9(e.items,e.cuts,e.bounds),e.estate&&e9(e.items.every(t=>g4(e,t)));for(let[t,n]of Object.entries(e.stock))e9(n9(t)&&t9(n));for(let[t,n]of Object.entries(e.lv))e9(t9(n)&&(Object.hasOwn(k,t)?n<=k[t].length:/^D[1-7]$/.test(t)&&n<=b.cost.D1.length));for(let[t,n]of Object.entries(e.bonus||{}))e9(/^[HWC][1-7]$/.test(t)&&t9(n)&&n<100);for(let[t,n]of Object.entries(e.arrivals||{}))e9(/^H[1-7]$/.test(t)&&t9(n)&&n<=(e.stock[t]||0));let t=e.journal;if(t!==void 0){e9(!!t&&Array.isArray(t.places)&&t.places.length<=1e3);for(let e of t.places)r9(e),e9(typeof e.name==`string`&&e.name.length<=60);for(let[e,n]of Object.entries(t.built))e9(t9(+e)&&t9(n));for(let[e,n]of Object.entries(t.notes))e9(t9(+e)&&typeof n==`string`&&n.length<=240);t.bridge&&e9(t9(t.bridge.m)&&t9(t.bridge.pop));for(let[e,n]of Object.entries(t.skyline))e9(t9(+e)&&Array.isArray(n)&&n.length===96&&n.every(t9));t.photo&&(i9(t.photo.at),e9(typeof t.photo.url==`string`&&t.photo.url.length<5e5&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(t.photo.url)))}let n=0;for(let t of e.items)if(e9(t.id<e.next&&(t.stroke===void 0||t.stroke>0&&t.stroke<e.next)),t.k[0]===`H`){let r=e.pop[t.id];e9(Number.isFinite(r)&&r>=0&&r<=ne(e,t.k)),n++}e9(Object.keys(e.pop).length===n),e.rewardedThrough!==void 0&&e9(e.rewardedThrough<=e.peak&&T.some(([t])=>t===e.rewardedThrough)),e.epoch&&e9([e.epoch.offset,e.epoch.left,e.epoch.right].every(e=>Number.isFinite(e)&&e>=0)&&e.epoch.offset<=(e.epoch.routing===4?432:128))}function s9(e,t){e9(e.length<64e6);let n=JSON.parse(e);e9(n.version===2);let r=n.city;return o9(r),re(r),r.id=crypto.randomUUID(),r.last=t,delete r.epoch,r}function c9(e){let t=JSON.parse(E7(x7(e)));return e9(t.version===2),t.worlds.forEach(e=>{o9(e),re(e)}),t.plans.forEach(e=>a9(e.items,e.cuts)),t}var l9=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)}),u9=class{db;gen=0;slot=0;fallback=!1;async load(){let e=indexedDB.open(`planet-one-v2`,1);e.onupgradeneeded=()=>e.result.createObjectStore(`book`),this.db=await l9(e);let t=this.db.transaction(`book`).objectStore(`book`),[n,r,i]=await Promise.all([`head`,0,1].map(e=>l9(t.get(e))));if(!n)return{version:2,worlds:[],active:``,plans:[]};this.gen=n.gen,this.slot=n.slot;try{return c9(this.slot?i:r)}catch{return this.fallback=!0,this.slot=1-this.slot,c9(this.slot?i:r)}}async save(e){let t=b7(T7(JSON.stringify(e)),{level:1});c9(t);let n=this.db.transaction(`book`,`readwrite`),r=n.objectStore(`book`),i=1-this.slot,a=this.gen+1;if(((await l9(r.get(`head`)))?.gen||0)!==this.gen)throw n.abort(),Error(`conflict`);r.put(t,i);let o=await l9(r.get(i));if(o.length!==t.length||o.some((e,n)=>t[n]!==e))throw n.abort(),Error(`invalid`);e.worlds.length||r.put(t,1-i),r.put({slot:i,gen:a},`head`),await new Promise((e,t)=>{n.oncomplete=()=>e(),n.onabort=()=>t(n.error)}),this.gen=a,this.slot=i}},d9=class{previous=new Map;worker;local;failed=!1;fallback=!1;send(e){return new Promise((t,n)=>{let r=this.worker;if(this.failed)n(Error(`storage`));else if(r.onmessage=({data:e})=>{e.error?n(Error(e.error)):(e.book&&(this.fallback=e.fallback),t(e.book))},r.onerror=r.onmessageerror=()=>{this.failed=!0,n(Error(`worker`))},!e)r.postMessage(null);else{let t=yx(e,this.previous);r.postMessage(t,Object.values(t.geometry).map(e=>e.buffer))}})}async load(){try{this.worker=new Cx;let e=await this.send(null);return this.previous=bx(e),e}catch(e){if(this.worker&&!this.failed)throw e;this.worker?.terminate(),this.local=new u9;let t=await this.local.load();return this.fallback=this.local.fallback,t}}async save(e){if(this.local)return this.local.save(e);let t=bx(e);await this.send(e),this.previous=t}},f9=new C4,p9,m9=2,h9=e=>Number((e/40).toFixed(2)),g9=document.querySelector(`canvas`),_9=document.querySelector(`main`),v9=document.querySelector(`aside`),y9=function(e,t,n,r,i,a){let o=new Map,s,c,l,u=L(0,0),d=L(0,0),f=1,p=0,m=0,h=L(0,0),g=!1,_=!1,v=!1,y=!1;function b(t){u=function(e,t,n){let r=I(t,e),i=et((r/n-.1)/.9);return i?L((t.x-e.x)*i/r,(t.z-e.z)*i/r):L(0,0)}(d,t,f);let n=e.querySelector(`.pilot i`);n&&(n.style.transform=`translate(`+u.x*f+`px,`+u.z*f+`px)`)}function x(){s&&b(d),s=c=l=void 0,o.clear(),p=0,_=g=v=y=!1}function S(e){if(!s&&!c)return;let t=performance.now(),n=Math.min(.09,Math.max(0,(t-m)/1e3));m=t,n&&(u.x||u.z||p)&&(xt(e,u,p,n,r()),y=!0)}function C(e,r,i){let a=n();if(!a)return!1;if(r===t){if(o.set(e,i),o.size===1)h=i,g=!s&&!c;else{g=!1,_=!0,v=!1;let[e,t]=o.values();l=o.size===2?new bt(e,t,a):void 0}return!0}let u=r instanceof Element&&r.closest(`[data-flight]`);if(!u)return!1;if(g=!1,!s&&!c?m=performance.now():S(a),u.dataset.flight===`pad`){if(s)return!0;s=e;let t=u.getBoundingClientRect();d=wt((t.left+t.right)/2,(t.top+t.bottom)/2),f=Math.max(1,t.width*.31),b(i)}else c||(c=e,p=Number(u.dataset.flight));return!0}function w(e,t){let r=n();if(!r)return;e===s&&(S(r),b(t));let i=o.get(e);i&&(o.set(e,t),_?v=!0:(I(h,t)>=8&&(g=!1),r.yaw-=(t.x-i.x)*.28,r.pitch=et(r.pitch+(t.z-i.z)*.24,-90,90),y=!0))}function T(e){if(!v||!l||o.size!==2)return;v=!1;let[t,n]=o.values();l.apply(t,n,e,!0,!1,i(),r(),e=>e)&&(y=!0)}function E(e,t,r){let i=n();(e===s||e===c)&&(i&&!t&&S(i),e===s?(s=void 0,b(d)):(c=void 0,p=0)),o.has(e)&&(i&&!t&&T(i),o.delete(e),l=void 0,o.size||(_=!1,i&&!t&&g&&I(h,r)<8&&a()))}let D=`ontouchstart`in window,O=e=>e===s||e===c||o.has(e);function k(e){if(D&&n())for(let t of Array.from(e.changedTouches)){let n=`t`+t.identifier;if(e.type===`touchstart`){if(!C(n,t.target,Tt(t)))continue}else if(O(n))e.type===`touchmove`?w(n,Tt(t)):E(n,e.type===`touchcancel`,Tt(t));else continue;e.cancelable&&e.preventDefault()}}for(let r of[e,t]){for(let e of[`touchstart`,`touchmove`,`touchend`,`touchcancel`])r.addEventListener(e,k,{passive:!1});r.addEventListener(`pointerdown`,t=>{n()&&(r!==e||t.target.closest(`[data-flight]`))&&(t.stopImmediatePropagation(),D&&t.pointerType===`touch`||C(`p`+t.pointerId,t.target,Tt(t))&&t.preventDefault())},!0)}window.addEventListener(`pointermove`,e=>{let t=`p`+e.pointerId;O(t)&&w(t,Tt(e))});for(let e of[`pointerup`,`pointercancel`])window.addEventListener(e,t=>E(`p`+t.pointerId,e===`pointercancel`,Tt(t)));return window.addEventListener(`blur`,x),{tick:function(e){S(e),T(e);let t=y;return y=!1,t},reset:x}}(_9,g9,()=>Z?void 0:C9,()=>d(Y),()=>!!E2.invert,()=>{(w9=!w9)?v9.textContent=``:SS&&=(_C(SS),``),nT()}),J=function(e){let t=document.createElement(`canvas`);t.id=`marks`,t.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none`,e.after(t);let n=t.getContext(`2d`),r=new x2({canvas:e,antialias:!0,powerPreference:`high-performance`}),i=new uc,a=new _h(-1,1,1,-1,.1,3e4),o=new gh(55,1,.15,15e3),s=a,c=new ec,u=new ec,d=new ec,f=new ec,p=new ec,m=new yh(0xfff1db,2.58);m.shadow.mapSize.set(1024,1024),Object.assign(m.shadow.camera,{left:-230,right:230,top:230,bottom:-230,far:1700}),m.shadow.bias=-28e-5,m.shadow.normalBias=.19,m.castShadow=!0,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.shadowMap.autoUpdate=!1;let h=new ih(0xd5eaff,6386580,1.7),g=new xo(512,256),_={value:!1},v={value:new Ea},y=new gh;i.add(h,m,m.target,c,u,f,d,p),i.fog=new lc(6388635,48e-5);let b=0,x=rx(7),S=NaN,C=!1,w=!1,T=!0,E=``,D=!0,O=!1,k=!1,A,j=[],ee=[],M=[],N=0,te=0,re=new r8,ie={value:0},ae=S2(),F={value:1},se={value:new Ea};function L(e,t){c.children[1]&&(c.children[1].material.map=null),ax(c),S=e,C=t,x=rx(t?-1:S),c.add(x);let n=ae,r=new ud(new bp(16e3,16e3,64,64),new om({map:n}));if(r.material.onBeforeCompile=e=>{e.uniforms.guideScale=ie,e.uniforms.groundZoom=F,e.uniforms.mineralOrigin=se,e.fragmentShader=`uniform float guideScale,groundZoom;uniform vec2 mineralOrigin;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 a=(vMapUv-vec2(8.))*groundZoom;
        vec2 b=mat2(2.,1.,-1.,2.)*a;
        vec3 lunar=texture2D(map,a).rgb*.54+texture2D(map,b).rgb*.32+texture2D(map,b*4.).rgb*.14;
        ${t?`
        vec2 p=a+mineralOrigin;
        vec3 flecks=texture2D(map,p*11.42).rgb;
        vec3 mass=texture2D(map,p*.0345+texture2D(map,p*.208).rg*.32).rgb;
        float seams=smoothstep(.16,.32,mass.g);
        lunar=mix(lunar,mass,.43)*mix(vec3(.79,.89,1.),vec3(1.18,1.13,1.09),seams);
        lunar+=.35*(flecks-vec3(.18,.25,.33));
        `:``}
        diffuseColor.rgb*=lunar;
        if(guideScale>0.){
          vec2 grid=a*guideScale;
          vec2 d=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.0001));
          float line=1.-smoothstep(.1,.95,min(d.x,d.y));
          diffuseColor.rgb*=1.-.32*line;
        }
      `)},r.material.customProgramCacheKey=()=>t?`corridor`:`legacy`,r.rotation.x=-Math.PI/2,r.material.polygonOffset=!0,r.material.polygonOffsetFactor=.12,r.material.polygonOffsetUnits=2,r.receiveShadow=!0,c.add(r),t&&r.material.color.setRGB(1.39,1.3,1.29),e===-1){let e=_8();c.add(g8(),new ec,e);return}let i=de(S),a=new ud(w2(e),new im({vertexShader:`varying vec3 world;varying vec2 disc;void main(){disc=uv*2.-1.;world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,polygonOffset:!0,polygonOffsetFactor:-.16,polygonOffsetUnits:-2,uniforms:{reflection:{value:g.texture},reflected:_,screen:v},fragmentShader:T2}));a.rotation.x=-Math.PI/2,a.scale.set(295,320,1),a.position.set(i.x,.07,i.z),c.add(a);let o=new hb,s=new hb,l;for(let t=0;t<250;t++){let n=B(t)*6.28,r=Math.sqrt(B(t+3))*fe(n,e),a=i.x+Math.cos(n)*r*289,s=i.z+Math.sin(n)*r*316;o.box(a,.08,s,B(t+5)*10,.012,.32,t%8?3233397:9483468)}for(let t=0;t<820;t++){let n=t*2.39996,r=fe(n,e)+B(t+4)**2*.083-.008,a=i.x+Math.cos(n)*295*r,s=i.z+Math.sin(n)*320*r,c=1+B(t+390)**3*10;o.box(a,0,s,c,c*(.07+B(t+23)*.15),c*.7,t%2?8491683:5465465,n+t,c*.3)}for(let t=0;t<2100;t++){let n=(B(e+t)-.5)*3100,r=(B(t+90)-.5)*3100,a=B(t+41)**3*5+.3;I({x:n,z:r},i)>325&&Math.hypot(n,r)>150&&o.box(n,0,r,a,a*.25,a*.67,4674919,t,a*.2)}if(e<0){let t=[],n=[];for(let r=0;r<=(e<=-3000002?1920:544);r++){let i=(e<=-3000002?-4800:-800)+5*r,[a,s]=_e(i,e);t.push(a,.064,i,s,.064,i);let c=r*2;if(r&&n.push(c-2,c,c-1,c-1,c,c+1),s>a&&r%2==0)for(let e of[a,s])o.box(e,0,i,4+B(r)*5,B(r+7)*1.1,8,6517895,r,.9)}let r=new su;r.setAttribute(`position`,new bl(t,3)),r.setIndex(n),r.computeVertexNormals(),l=new ud(r,new om({color:2181473,roughness:.36,side:2}));for(let[t,n,r,i]of ge(e))for(let e of[-1,1])for(let a=0;a<7;a++){let s=.35*Math.sin(a+n);o.box(t+e*(r+7+a*14),.015,n+s*i*.32,16,.013,1.25-a*.12,4807790,s)}for(let[t,n,r,i,a]of ge(e))for(let o=-24;o<=24;o+=e<=-3000002?4:1){let c=Math.sqrt(1-(o/25)**2);for(let l=0;l<4;l++)s.box(t+r*o/25,a*c*l*.19,n,r*(e<=-3000002?.34:.09),a*c*(.21+B(o+l)*.19),i*c*(1.76-.28*l),[5530485,7503498,6583172,9805995][l],.07*Math.sin(o),2)}}let u=o.mesh();u.castShadow=!1,c.add(u,C2(e)),l&&c.add(l,s.mesh())}function ce(e){se.value.set(Math.round(e.x/1e3),-Math.round(e.z/1e3)),c.children[1].position.set(se.value.x*1e3,0,-se.value.y*1e3)}let le=new Es;return{streetscape:re,guides:function(e){if(!e.length&&!f.children.length||(ax(f),D=!0,!e.length))return;let t=new hb;for(let n of e){let[e,r]=z(n);t.box(n.x,.18,n.z,e-4,.02,r-4,1457480,0,0,-1);for(let i of[-1,1])t.box(n.x+i*(e-5)/2,.22,n.z,1.6,.02,r-4,5700058,0,0,-1),t.box(n.x,.22,n.z+i*(r-5)/2,e-4,.02,1.6,5700058,0,0,-1);t.box(n.x,.25,n.z,9,.02,1.6,7536618,0,0,-1),t.box(n.x,.25,n.z,1.6,.02,9,7536618,0,0,-1)}let n=t.mesh();Object.assign(n.material,{transparent:!0,opacity:.47,depthTest:!1,depthWrite:!1}),n.renderOrder=8,f.add(n)},previewShadow:function(e,t){let[n,r]=z(e),i=t*530/630,a=e.x,o=e.z,s=n*.33,c=r*.32,l=[[a-s,o-c],[a+s,o-c],[a+s+i,o-c+i],[a+s+i,o+c+i],[a-s+i,o+c+i],[a-s,o+c]],u=new su;u.setAttribute(`position`,new bl(l.flatMap(([e,t])=>[e,.05,t]),3)),u.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]);let f=new ud(u,new yu({side:2,color:1450034,opacity:.26,transparent:!0,depthWrite:!1,depthTest:!1}));f.renderOrder=9,d.add(f),D=!0},dot:function(e,t){let n=Math.max(3,A.h/85),r=new ud(new xp(t?0:n*.68,n,20),new yu({color:t?5701565:0xffffff,transparent:!0,depthTest:!1,depthWrite:!1,side:2}));r.rotation.x=-Math.PI/2,r.position.set(e.x,.6,e.z),r.renderOrder=12,d.add(r),D=!0},update:function(n,d,f=!1,g=``,_=new Map,v=!1,y=!0,N=!0,te,ae,oe,se){k=!N,b=n.lv.train||0,A=d,O=f,T=y,w=v;let le=St(),B=Ct(),ue=le/B,de=Math.PI/180,fe=d.yaw*de,me=d.pitch*de;(t.width!==le||t.height!==B)&&(t.width=le,t.height=B);let he=pe(n),ge=he===-1||P;(S!==he||ge!==C)&&L(he,ge);let _e=Math.min(devicePixelRatio,k?w?.55:.76:w?.8:1.65);if(r.getPixelRatio()!==_e&&r.setPixelRatio(_e),(e.width!==Math.floor(le*_e)||e.height!==Math.floor(B*_e))&&r.setSize(le,B,!1),f)s=o,o.near=ox(d.h),o.aspect=ue,o.fov=d.fov,o.updateProjectionMatrix(),o.position.set(d.x,d.h,d.z),o.rotation.order=`YXZ`,o.rotation.set(me,-fe,0);else{s=a;let e=d.h/2,t=Math.max(6e3,d.h*1.1/Math.sin(me));a.far=t*2+1e3;let n=g?12*d.h/B:0;Object.assign(a,{left:-e*ue,right:e*ue,top:e-n,bottom:-e-n}),a.updateProjectionMatrix(),a.position.set(d.x-t*Math.sin(fe)*Math.cos(me),t*Math.sin(me),d.z+t*Math.cos(fe)*Math.cos(me)),a.up.set(Math.sin(fe)*Math.sin(me),Math.cos(me),-Math.cos(fe)*Math.sin(me)),a.lookAt(d.x,0,d.z)}s.updateMatrixWorld(),x.position.copy(s.position),ie.value=g&&d.h<1800?n.urban?25:d.h<110?400:d.h<600?100:10:0;let V=!f&&d.h>(w?2600:4200),ve=f?w?4800:Math.min(9e3,6900+d.h):Math.max(260,d.h*Math.hypot(ue,1/Math.sin(me))*.56)+320,ye=c.children[1];ce(d);let be=f?ge&&!w?2.1:1.4:Math.max(1,(ve+1600)/8e3);F.value=be,ye.scale.set(be,be,1),x.visible=f,c.children[3].visible=!k&&!V&&(f||d.h>480||Math.hypot(d.x,d.z)>280),c.children[4].visible=S===-1||!V,c.children[6]&&(c.children[6].visible=!V),m.target.position.set(d.x,0,d.z),m.position.set(d.x-530,630,d.z-530),r.shadowMap.enabled=!w,r.shadowMap.needsUpdate=!k,h.intensity=f?.53:1.7,m.intensity=f?1.04:2.58;let H=f&&ge&&!w;i.fog=f?new lc(5532807,w?38e-5:H?12e-5:245e-6):null,D=!0;let xe=V?Math.max(200,d.h*.09):f?190:120,Se=[Math.ceil(ve/xe),f?Math.round(d.yaw/20):0,f?Math.round(d.fov/10):0,f?Math.round(d.pitch/10):0,V,Math.round(d.x/xe),Math.round(d.z/xe),Math.ceil(d.h/150),w,g,f].join();if(!N&&Se===E)return;E=Se,ax(u),ax(p),ee=[],M=[],j=[];let Ce=H?14200:ve,we=te?.visible(d,Ce+250,n.items)??n.items,Te=[];if(V&&S===-1){let e=new hb,[t,r,i,a]=l,o=Math.max(8,d.h/B*1.3);for(let n of[t,i])e.box(n,.3,(r+a)/2,o,1,a-r,3557217);for(let n of[r,a])e.box(0,.3,n,i-t,1,o,3557217);x4(n,(t,n,r,i)=>e.box((t+r)/2,2,(n+i)/2,Math.abs(t-r)||o,2,Math.abs(n-i)||o,5368026,0,0,-.55)),u.add(e.mesh())}if(V){u.add(v8(we,g,!1,!0,d.h/B));return}let Ee=new hb,et=new Set(n.cuts),nt=g===`R`||g===`T`,rt=te??new ct(we);re.bind(rt,S),n.estate&&!f&&x4(n,(e,t,n,r)=>{Ee.box((e+n)/2,.14,(t+r)/2,Math.abs(n-e)||2,.25,Math.abs(r-t)||2,6878175,0,0,-.55)});let it=Math.tan((d.fov+10)*de/2),at=(Math.abs(d.pitch)+10)*de,st=Math.atan2(it*ue,Math.cos(at)-Math.sin(at)*it)+21*de,lt=Math.cos(st),dt=Math.sin(fe),ft=-Math.cos(fe);for(let e of we){let t=e.x-d.x,r=e.z-d.z;if(H&&!e.b&&t*t+r*r>Ce*Ce)continue;let i=Math.sqrt(t*t+r*r);if(!(f&&!e.b&&st<Math.PI/2&&i>480&&(e.x-d.x)*dt+(e.z-d.z)*ft<i*lt-360)){if(e.b?i>ve+I(e,e.b):i>ve+z(e)[1]*.8)H&&i<Ce&&!e.b&&e.k[0]!==`T`&&+e.k[1]>=5&&Te.push(e);else if(e.b){let t=I(d,R(e,e.b,tt(d,e)));if(t>ve+30||f&&t>480&&st<Math.PI/2&&Math.max((e.x-d.x)*dt+(e.z-d.z)*ft,(e.b.x-d.x)*dt+(e.b.z-d.z)*ft)<t*lt-300)continue;if(t>2600&&!e.layer){Te.push(e);continue}let n=+e.k[1]<=4,r=n||t<550||et.size?rt.around(e):void 0,i=n&&r?m8(e,r,et,S):void 0;if(ex(Ee,e,S,t<(w?130:f?610:320),f,nt,i),(t<550||et.size)&&tx(Ee,e,rt,et,S,nt,d.h/B,r),oe!==0&&_.get(e.id)&&t<(e.parcel&&!w?l8(e.k)?2100:1350:700)&&e.k!==`R8`){let t=ae?.get(e.id)??[{from:0,to:1,pressure:_.get(e.id)}];for(let n of e.parcel&&(o8(e.k)||l8(e.k))?u8(t):t)M.push({i:e,usage:n})}}else{let t=e.k[0]==`H`?(n.pop[e.id]||0)/ne(n,e.k):_.get(e.id)||0;oe!==void 0&&e.k[0]!==`T`&&(t=oe);let r=g===e.k[0],a=db[`HWCT`.indexOf(e.k[0])];if(i>(w?1450:f?2550:2350)||!f&&d.h>2750&&i>1250){Te.push(e);continue}if(r){let[t,n]=z(e),r=Math.min(3,t*.06,n*.06);for(let i of[-1,1])Ee.box(e.x+i*(t-r)/2,.55,e.z,r,.15,n,a,0,0,-1),Ee.box(e.x,.55,e.z+i*(n-r)/2,t-2*r,.15,r,a,0,0,-1)}let o=e.k===`T5`||e.k===`T7`?p8(Ee,e,rt,et,S):void 0;if(o&&oe!==0&&i<820)for(let t of[0,-1])ee.push({x:o.x-Math.sin(o.angle)*t*66,z:o.z+Math.cos(o.angle)*t*66,angle:o.angle,length:e.k===`T7`?169:122,y:3.25,seed:e.seed+t,density:9});if(e.k[0]===`T`&&i<350){if(f&&i<86&&!w&&u.children.length<8){let t=o6(n,rt,e).neighbors;if(t.length){let n=document.createElement(`canvas`);n.width=256,n.height=56;let r=n.getContext(`2d`);r.fillStyle=`#112736`,r.fillRect(0,0,256,56),r.fillStyle=`#b6f4e7`,r.font=`bold 30px sans-serif`;let{item:i,distance:a}=t.sort((e,t)=>e.distance-t.distance)[0],s=Math.atan2(i.z-e.z,i.x-e.x),c=[`E`,`SE`,`S`,`SW`,`W`,`NW`,`N`,`NE`][(Math.round(s*4/Math.PI)+8)%8];r.fillText(c+`  `+a+` m`,12,40,226);let l=new rf(n);l.colorSpace=Si;let d=new ud(new bp(5,1.09),new yu({map:l}));o?(d.position.set(o.x,13,o.z),d.rotation.y=-o.angle,d.material.side=2,d.scale.setScalar(3)):d.position.set(e.x,3.4,e.z+6.1),u.add(d)}}if(o)continue;let t=1.8/(1+.1*(n.lv.relay||0));for(let n of[-1,1])Ee.box(e.x+n*t,9.6,e.z,.64,.22,.64,8123352,0,.1,-.72)}if(o)continue;if(n.urban&&e.k[0]!==`T`){let n=f&&+e.k[1]>=5&&i<(w?740:1250)&&i>400?1:i>(w?480:950)||d.h>1200?2:+(i>(w?190:470)||!f&&d.h>730),r=k&&i>500?2:n,a=e.parcel&&(r<2||e.k===`C5`)?re.get(e):void 0;if(T8(Ee,e,r,t,g,a),a&&r<2){let n=i8(Ee,e,a,r,g,t);n&&ee.push(n)}continue}let s=[],c=0;if(e.k[0]!==`T`&&+e.k[1]<=3&&i<800)for(let t of rt.around(e)){if(!t.b&&t!==e&&i<150&&!w){let r=e.r*Math.PI/2,i=(t.z-e.z)*Math.cos(r)-(t.x-e.x)*Math.sin(r);if(Math.abs(i)>I(e,t)*.72){let e=t.k[0]===`H`?(n.pop[t.id]||0)/ne(n,t.k):_.get(t.id)||0;e>Math.abs(c)&&(c=Math.sign(i)*e)}}if(!t.b||et.has(ot(e.id,t.id)))continue;let r=ut(e,t,S);r&&s.push(R(t,t.b,r[1]))}gb(Ee,e,i<(w?115:265)&&(f||d.h<900),t,g,s,n.lv[`A`+e.k[1]],!!se?.has(e.id),f&&i<160&&y&&oe!==0?j:void 0,c)}}}if(M.sort((e,t)=>I(d,R(e.i,e.i.b,tt(d,e.i)))-I(d,R(t.i,t.i.b,tt(d,t.i)))),Te.length&&u.add(v8(Te,g,f,!1,0)),u.add(Ee.mesh()),j.sort((e,t)=>I(e.door,d)-I(t.door,d)),ee.sort((e,t)=>I(e,d)-I(t,d)),M.length||j.length||ee.length){let e=new hb;for(let t of[-1,1])e.box(0,0,.105*t,.16,.85,.14,1913935),e.box(0,.8,.23*t,.14,.49,.12,8691120);e.box(0,.73,0,.39,.65,.33,0xc6e3ed,0,.07),e.box(0,1.26,0,.38,.41,.38,0xe6fafb,0,.12),e.box(0,1.36,0,.39,.19,.4,1452095);let t=new hb;t.box(0,0,0,4.4,.012,1.5,1252906,0,.62);let n=new hb;n.box(0,0,0,.11,2.18,.95,7506072),n.box(0,1.28,0,.14,.48,.67,1980234);let r=e.mesh(),i=w?8:32;for(let e of[r,nx(!1),nx(!0),t.mesh(),n.mesh()])p.add(new Sd(e.geometry,e.material,e===r?i*3:i));if(M.some(({i:e})=>e.parcel&&l8(e.k)))for(let e of[!1,!0])for(let t of[!0,!1]){let n=f8(e,t);p.add(new Sd(n.geometry,n.material,i))}}},draw:function(e,a,l=!1){if(a&&(N+=Math.min(100,e-te)/1e3),te=e,!l&&!D&&(!a||!T||!p.children.length))return!1;n.clearRect(0,0,t.width,t.height);let u=p.children[0],d=!1;if(u){let e=p.children.map(()=>0),r=w?8:32,i=0;if(O)for(let{door:t,street:n,angle:a,seed:o}of j){let c=I(t,A),l=I(t,n);if(c>120||i>=r/2||l<4)continue;let u=new U(t.x,1,t.z).project(s);if(u.z>1||Math.abs(u.x)>1.25||Math.abs(u.y)>1.2)continue;let d=(N*1.36+B(o)*l)%(l+10)-l,f=Math.min(1,(120-c)/32);if(le.rotation.y=-a,d<-.8){let r=R(t,n,-d/l);le.position.set(r.x,.13,r.z),le.scale.setScalar(f),le.updateMatrix(),p.children[0].setMatrixAt(e[0]++,le.matrix),i++}if(c<45&&!w&&e[4]+4<=r){le.scale.setScalar(1);for(let n of[0,1])for(let r of[-1,1]){let i=Math.min(1,Math.max(0,2-Math.abs(d-(n?3:-1.6)))),o=1.65-.42*n,s=r*(.48+i*.89);le.position.set(t.x+o*Math.cos(a)-s*Math.sin(a),.32,t.z+o*Math.sin(a)+s*Math.cos(a)),le.updateMatrix(),p.children[4].setMatrixAt(e[4]++,le.matrix)}}}let a=t.height,o=O?a/(2*Math.tan(A.fov*Math.PI/360)):0,c=O?0:A.h/a,l=w?650:1300,f=r*2,m=new U,h=O?Math.min(w?350:810,o*1.9):w?320:740;if(c<(w?1.15:1.95))for(let t of ee){if(e[0]>=f)break;if(I(t,A)>h+t.length*.5)continue;let n=w?Math.ceil(t.density*.48):t.density,r=Math.cos(t.angle),i=Math.sin(t.angle);for(let a=0;a<n&&e[0]<f;a++){let o=a%2?1:-1,c=t.seed*19+a,l=((N*(4.4+B(c)*1.75)/t.length+(a+B(c+31)*.7)/n)%1-.5)*t.length*o,d=o*(1.12+B(c+42)*.5),f=t.x+r*l-i*d,p=t.z+i*l+r*d,g=Math.hypot(f-A.x,p-A.z,O?A.h:0);if(g>=h||(m.set(f,t.y+3,p).project(s),m.z>1||Math.abs(m.x)>1.03||Math.abs(m.y)>1.04))continue;let _=4*(.92+B(c+8)*.14)*Math.min(1,(h-g)/60);le.position.set(f,t.y,p),le.rotation.y=-t.angle+(o<0?Math.PI:0),le.scale.set(_,_*(1+.024*Math.sin(N*9+c)),_),le.updateMatrix(),u.setMatrixAt(e[0]++,le.matrix)}}let g=0;for(let{i:a,usage:u}of M){let d=oe(a.k),f=d.id===0?0:d.id>=4?2:1,h=I(a,a.b)*(u.to-u.from);if(h<.01)continue;let _=u.pressure,v=a.parcel&&l8(a.k);if(v){if(g>=r||c>(w?5:9))continue;let t=a.k===`R7`,n=v.length+2,i=Math.atan2(a.b.z-a.z,a.b.x-a.x),o=I(a,a.b),l=o*(tt(A,a)-u.from),f=w?760:2100,m=Math.min((t?4:3)+Math.ceil(b/3),Math.max(1,Math.floor(h/n))),_=Math.max(1,Math.floor(h/(t?1420:985))),y=h/_;for(let c of[-1,1]){let h=(N*d.kph/3.6/y+B(a.seed+c))%1,b=(c===1?h:1-h)*y;for(let d=0;d<m&&g<r;d++){let h=(b-c*n*d+y)%y,x=Math.max(0,Math.ceil((l-f-h)/y)),C=Math.min(_-1,Math.floor((l+f-h)/y));for(let n=x;n<=C&&g<r;n++){let r=n*y+h,l=u.from+r/o,_=lt(a,l,S);if(_<0)continue;let b=R(a,a.b,l);b.x-=Math.sin(i)*c*16,b.z+=Math.cos(i)*c*16;let x=_?5.05:1.19;if(O&&I(A,b)>f)continue;let C=new U(b.x,x+v.height/2,b.z).project(s),w=v.length/Math.max(1,O?I(A,b):A.h);if(C.z>1||Math.abs(C.x)>1.15+w||Math.abs(C.y)>1.15+w)continue;let T=d>0&&d===m-1,E=(t?7:5)+(d===0||T?0:1);le.position.set(b.x,x,b.z),le.rotation.y=-i+(c<0===T?0:Math.PI),le.scale.setScalar(1),le.updateMatrix(),p.children[E].setMatrixAt(e[E]++,le.matrix),g++}}}continue}if(i>=r)continue;let y=a.parcel?o8(a.k):void 0,x=a.parcel?z(a)[0]:d.width,C=a.parcel&&f!==2?4:1,T=O||c<(w?1.05:1.7),E=!O&&(a.parcel?c>(w?1.45:2.65):A.h>=140),D=y?y.lanes*2:2,k=Math.max(1,Math.round(h*(.58+Math.min(_,1))/(w?240:164))),j=y?Math.max(0,Math.min(h,(tt(A,a)-u.from)*I(a,a.b))):0,ee=y?D*Math.min(k,w?7:17):Math.min(12,Math.max(D,Math.ceil(_*14))),M=y&&T?d.id===3&&!w?6:2:0,te=1+.6*Math.min(2,_)**3;for(let c=0;c<ee+M&&!(i>=r);c++){let g=c<M?ee+c:c-M,_=g>=ee,v=g%2?-1:1,w;if(y&&!_){let e=g%D,t=d.kph*(1.05-.065*Math.floor(e/2))/3.6/te;w=d8(h,k,(B(a.seed+e)+v*N*t*k/h%1+1)%1,j,Math.floor(g/D))}else{let e=(N*(_?5:d.kph)/3.6/h/te+B(g+a.seed))%1;w=g%2?1-e:e}let T=u.from+(u.to-u.from)*w,ne=R(a,a.b,T),re=lt(a,T,S);if(re<0)continue;let P=re?4.12:.23,ie=Math.atan2(a.b.z-a.z,a.b.x-a.x),ae=v,F=y?_?ae*(y.curb+(x/2-y.curb)*(.5+(Math.floor(c/2)%3-1)*.14)):s8(y,g):x*(f===0?.15:f===1?.26:.17)*ae;if(ne.x-=Math.sin(ie)*F,ne.z+=Math.cos(ie)*F,E){let e=new U(ne.x,P,ne.z).project(s),r=(1+e.x)*t.width/2,o=(1-e.y)*t.height/2;r>=0&&o>=0&&r<=t.width&&o<=t.height&&(n.fillStyle=g%2?`#ffdfa9`:`#b5ffff`,n.beginPath(),n.arc(r,o,oe(a.k).id?2.3:1.3,0,Math.PI*2),n.fill(),i++);continue}let se=_||f===0,L=O?Math.hypot(A.h-P,ne.x-A.x,ne.z-A.z):0,ce=a.parcel?Math.min(l,o*(se?1.65:2.65)):se?110:500;if(O&&L>ce)continue;if(O||y){let e=m.set(ne.x,P,ne.z).project(s);if(Math.abs(e.x)>1.1||Math.abs(e.y)>1.1||e.z>1)continue}let z=_?0:f,ue=p.children[z];le.position.set(ne.x,P+(_?.42:d.id===1?.68:0),ne.z),le.rotation.y=-ie+(g%2?Math.PI:0),le.scale.set(d.id===6?1.65:1,z===0?1+.027*Math.sin(N*9+g):1,1),le.scale.multiplyScalar(C),O&&z===0&&le.scale.multiplyScalar(Math.min(1,(ce-L)/(ce*.15))),le.updateMatrix(),ue.setMatrixAt(e[z]++,le.matrix),!_&&d.id===1&&(le.position.set(ne.x+.26,P-.04,ne.z+.26),le.updateMatrix(),p.children[3].setMatrixAt(e[3]++,le.matrix)),i++;for(let t=1;f===2&&d.id!==6&&t<=1+(b>0?Math.ceil(b/3):0)&&h>45&&i<r&&(g%2?1-w:w)*h>14*t&&lt(a,T+(g%2?1:-1)*13.6*t/I(a,a.b),S)===re;t++)le.translateX(-13.6),le.updateMatrix(),ue.setMatrixAt(e[f]++,le.matrix),i++}}p.children.forEach((t,n)=>{let r=t,i=e[n]>0;d||=i||r.visible&&r.count>0,r.visible=i,r.frustumCulled=!1,r.count=e[n],r.instanceMatrix.needsUpdate=!0})}if(l||D||a&&T&&d){if(D){let e=c.children[2];if(_.value=O&&S!==-1&&!w&&!k&&I(A,de(S))<1350&&new Ed().setFromProjectionMatrix(new wo().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)).intersectsObject(e),_.value){y.copy(o),y.position.y=.14-o.position.y,y.rotation.x=-o.rotation.x;let t=c.children[1],n=c.children[3],a=n.visible;e.visible=t.visible=n.visible=p.visible=!1,x.position.copy(y.position),r.getDrawingBufferSize(v.value),r.setRenderTarget(g),r.render(i,y),r.setRenderTarget(null),x.position.copy(s.position),e.visible=t.visible=p.visible=!0,n.visible=a}}return r.render(i,s),D=!1,!0}return!1},ground:function(e,t){let n=new cg;n.setFromCamera(new Ea(e/St()*2-1,1-t/Ct()*2),s);let r=n.ray.intersectPlane(new du(new U(0,1,0),0),new U);return{x:r?.x||0,z:r?.z||0}},mark:function(e,t=51967,n=!0){n&&ax(d);let r=new hb;for(let n of e){let[i,a]=z(n),o=n.b?R(n,n.b,.5):n,s=n.b?Math.atan2(n.b.z-n.z,n.b.x-n.x):0;if(r.box(o.x,.2,o.z,n.b?I(n,n.b):i,.3,a||12,t,s,0,-1),n.parcel&&n.b&&/^R[1-4]$/.test(n.k)&&e.length<80&&(!n.curve||e.length<12)){let e=I(n,n.b),t=(e,t,n,i,a)=>{r.box(o.x+e*Math.cos(s)-t*Math.sin(s),.1,o.z+e*Math.sin(s)+t*Math.cos(s),n,.05,i,a?0x9cf6eb:7379116,s,0,-.25)};for(let n of[-1,1]){for(let r=1;r<=6;r++)t(0,n*(i/2+r*40),e,r%3?.95:2.3,r%3==0);for(let r=0;r<=Math.min(96,e/40);r++)t(r*40-e/2,n*(i/2+120),r%3?.85:2,240,r%3==0)}}if(!n.b)for(let e of[-1,1]){let o=Math.min(2,i*.06);r.box(n.x+e*(i-o)/2,.52,n.z,o,.08,a,t,0,0,-1),r.box(n.x,.52,n.z+e*(a-o)/2,i,.08,o,t,0,0,-1)}}let i=r.mesh();Object.assign(i.material,{transparent:!0,opacity:.49,depthTest:!1,depthWrite:!1}),i.renderOrder=10,d.add(i),D=!0},gl:r,screenPoint:function(e){let t=new U(e.x,0,e.z).project(s);return{x:(t.x+1)*St()/2,z:(1-t.y)*Ct()/2}}}}(g9),b9=new d9,x9={worlds:[],active:``,version:2,plans:[]},Y=H(),X=new E6(Y),Z=`home`,Q=``,$,S9,C9,w9=!1,T9,E9=!1,eS=0,tS=[],nS=`straight`,rS,iS=!1,aS=!1,oS=!1,sS=1,cS=``,lS=0,uS=``,dS=``,fS=!1,pS=!1,mS=[],hS=m3(),gS=0,_S=0,vS=Promise.resolve(),yS=0,bS,xS={id:``,time:0,n:0},SS=``,CS=[],wS=!1,TS=!1,ES=0,eC=0,tC,nC=0,rC,iC=0,aC=-1,oC=!1,sC,cC,lC=Date.now(),uC=performance.now(),dC=()=>Math.floor(lC+performance.now()-uC),fC=()=>{lC=Math.max(dC(),Date.now()),uC=performance.now()},pC=()=>[`Ae`,`Ly`,`Io`,`Ny`,`Ori`,`Ve`,`Sol`][Math.floor(Math.random()*7)]+[`ria`,`thys`,`lune`,`nara`,`dora`,`phia`,`ris`][Math.floor(Math.random()*7)],mC=pC(),hC=0,gC=0;function _C(e){w9&&C9?pS&&(SS=e):(v9.textContent=e,clearTimeout(gS),gS=window.setTimeout(()=>v9.textContent=``,3200))}function vC(){if(P||!fS||pS)return vS;let e=x9;return yS>=2?vS:(yS++,vS=vS.then(()=>{if(!pS)return b9.save(e)}).catch(e=>{pS=!0,_C(a4(e))}).finally(()=>yS--))}function yC(){localStorage.setItem(`po2.settings`,JSON.stringify(E2))}var bC=0,xC=0,SC=new Set;function CC(e=!0){if(!C9&&!Z&&!Q&&Y.terrain===4){let e=_9.querySelector(`.right`),t=e?.querySelector(`[data-a="landing"]`);Tw()?t||e?.insertAdjacentHTML(`afterbegin`,Ew()):t?.remove()}CS=[],_9.querySelectorAll(`.lotHint`).forEach(e=>e.remove()),clearTimeout(bC),cancelAnimationFrame(xC),e?SC=s6(Y,X):xC=requestAnimationFrame(()=>{xC=requestAnimationFrame(()=>{bC=window.setTimeout(()=>CC(),190)})});let t=!C9&&Q===`edit`&&/^[HWC]/.test(Y.tool)&&!uS;(e||!t)&&(tS=t?cx(Y,X.index.grid,Y.tool,Y.cam.h*Math.hypot(St()/Ct(),1)*.55,eS,S9):[],J.guides(tS)),C9&&sC&&P?J.update(sC,C9,!0,``,new Map,E2.low,!1,e):(J.update(Y,C9||Y.cam,!!C9,Q===`edit`?Y.tool[0]:``,X.flow,E2.low,!E2.reduce,e,X.index.grid,X.lanes,bS,SC),rS&&!Z&&uD())}var wC;function TC(e,t){x9.worlds.includes(Y)&&Z!==`home`&&!dT&&X.tick(dC()),wS=TS=!1,rC=bS=void 0,Y=e,wC=P?{...e.cam}:void 0,dT=!1,p9=void 0,Y.urban=!0,Ee(Y,dC()),x9.active=Y.id;let n=BigInt(Y.cash),r=Math.floor(w6(Y));(X=t??new E6(Y)).tick(dC()),X.refresh(!1);let i=X.rewardNotice;X.rewardNotice=0,hC=X.rate,gC=performance.now(),rS=void 0,hS=m3(),mS=[],aS=!1,Q=Z=uS=``,C9=T9=$=S9=void 0,E9=w9=!1,J.mark([]),t?uT(Y.views[0]):CC(),nT(),vC();let a=BigInt(Y.cash)-n-BigInt(i);!P&&(a>0||i||Math.floor(w6(Y))>r)&&_C([a>0?`+`+r4(a)+` G`:``,Math.floor(w6(Y))>r?`♙ +`+r4(Math.floor(w6(Y))-r):``,i?`★ +`+r4(i)+` G`:``].filter(Boolean).join(`　`))}var EC=(e,t,n=e)=>q(n,K(e),`flat`,t),ew=()=>EC(`close`,G(`閉じる`,`Close`)),tw=e=>`<div class="row">`+e+`</div>`,nw=e=>`<div class="line">`+e+`</div>`,rw=(e,t)=>`<button class="setting" data-a="pref:`+e+`" role="switch" aria-checked="`+!!E2[e]+`">`+t+`<i></i></button>`,iw=(e,t)=>`<section class="section"><h3>`+e+`</h3><div>`+t+`</div></section>`,aw=(e,t)=>e===`R8`?r4(t)+G(`組`,` pair`):e[0]===`R`?(t/4e4).toLocaleString(`en-US`,{maximumFractionDigits:3})+`m`:r4(t),ow=e=>aw(e,Cb(Y,X.index.totals,e).left);function sw(e){let t=N[e],n=Tb(Y,e),r=(e,t,n)=>`<span>`+K(e)+`<i style="--p:`+t*10+`%"></i>`+n+`</span>`;return`<div class="meters">`+r(`people`,n.flowBars,r4(n.cap)+`/h`)+(t.kph?r(`speed`,n.speedBars,Number(n.speed.toFixed(2))+` km/h`):r(`time`,0,Number((t.wait*60).toFixed(2))+` min`))+`</div>`}var cw=e=>r4(e)+` G`;function lw(e){return q(`pave:`+e,cw(r3(Y,e)*40)+`/m　→`,`fare`)}var uw=()=>tw([1,5,10,99].map(e=>q(`count:`+e,e===99?`MAX`:`+`+e,e===sS?`on`:``)).join(``)),dw=()=>[G(`全体生産性`,`Productivity`),G(`移住支援`,`Migration`),G(`労働単価`,`Wages`),G(`消費単価`,`Spending`),G(`輸送速度`,`Speed`),G(`輸送容量`,`Capacity`),G(`施設回転`,`Turnover`)];function fw(e){let t=r3(Y,e),n=F(e);return e[0]===`R`?nw(`<b class="routeName">`+K(e)+e4(e)+`</b>`+sw(ae(e))+`<b>▣ `+ow(e)+`</b>`)+lw(e):`<h3>`+K(e[0])+e4(e)+` `+(`HWC`.includes(e[0])?`S`+e[1]:``)+`</h3>`+nw((`HWC`.includes(e[0])?le(e)+`×`+le(e)+` m · `+K(`people`)+ne(Y,e)+` · `+(e[0]==`H`?n.out+`×`:(e[0]==`W`?n.workHours:n.shopHours)+` h`):sw(ae(e)))+`<b>`+cw(t)+` × 1</b><span>▣ `+ow(e)+`</span>`)+uw()+nw(`<input id="qty" aria-label="`+G(`購入数`,`Quantity`)+`" type="number" min="1" value="`+(sS===99?BigInt(Y.cash)/BigInt(t):sS)+`"><span id="eta"></span>`+q(`order`,K(`buy`)+`<b id="total"></b>`,`on`,G(`購入`,`Buy`)+` `+e4(e)))}function pw(e,t,n,r){let i=r?[r]:Object.keys(e.stock).filter(t=>/^[HWC]/.test(t)&&e.stock[t]>0).sort((e,t)=>+t[1]-e[1]);for(let r of i){let i=cx(e,t,r,n);if(i.length)return i.slice(0,32)}return[]}function mw(){let e=tw([`shop`,`roads`,`skill`,`land`].map((e,t)=>q(e,[G(`建物`,`Buildings`),G(`交通`,`Transit`),G(`強化`,`Upgrade`),G(`開拓`,`Land`)][t],e===Z?`on`:``)).join(``));if(Z===`skill`)return e+`<div id="income">`+i4(X.rate/3600)+`</div>`+hw();if(Z===`land`)return e+f9.panel(Y);if(Z===`roads`)return e+N.map((e,t)=>nw(`<b class="routeName">`+K(`R`+(t+1))+e4(`R`+(t+1))+`<small>`+(e.width?`↔ `+ce[t]+`m`:`≥320m`)+`</small></b>`+sw(t)+(t===7?``:`<b class="roadStock">`+K(`box`)+ow(`R`+(t+1))+`</b>`)+(t>=4?q(`buy:T`+(t+1),K(t===7?`R8`:`T`)+`<span>`+cw(r3(Y,`T`+(t+1)))+`<small>`+G(t===7?`端末`:`駅`,t===7?`Gate`:`Hub`)+` × `+ow(`T`+(t+1))+`</small></span>`):``)+(t===7?``:lw(`R`+(t+1))))).join(``);let t=[`H`,`W`,`C`];return e+`<div class="grid"><b></b>`+t.map(e=>`<b class="`+e+`">`+K(e)+e4(e)+`</b>`).join(``)+Array.from({length:7},(e,n)=>`<b>S`+(n+1)+`</b>`+t.map(e=>{let t=e+(n+1),r=r3(Y,t);return q(`buy:`+t,l4(t)+`<span>`+cw(r)+`<small>`+K(`people`)+r4(ne(Y,t))+` `+K(`box`)+ow(t)+`</small>`+(Y.lv[`P`+t[1]]?`<i class="prod" style="--p:`+(Y.bonus?.[t]||0)+`%"></i>`:``)+`</span>`,BigInt(r)>BigInt(Y.cash)?`dim`:``,G(`購入`,`Buy`)+` `+e4(t)+` S`+t[1]+` · `+cw(r)+` · `+G(`定員`,`Capacity`)+` `+r4(ne(Y,t))+` · `+G(`在庫`,`Stock`)+` `+ow(t))}).join(``)).join(``)+`</div>`}function hw(){let e=[`S`,`A`,`P`,`I`],t={S:[G(`効率`,`Yield`),`skill`],A:[G(`増築`,`Expand`),`W`],P:[G(`増産`,`Bonus`),`box`],I:[G(`入植船`,`Arrival`),`R2`],link:[G(`連携`,`District`),`plan`],train:[G(`増結`,`Trains`),`R5`],workshop:[G(`工房`,`Workshop`),`build`],local:[G(`近所の店`,`Local`),`C`],relay:[G(`中継`,`Relay`),`R8`],duet:[G(`共鳴`,`Synergy`),`H`]},n=[`yield`,`settle`,`work`,`shop`,`speed`,`capacity`,`turn`];n.forEach((e,n)=>t[e]=[dw()[n],[`skill`,`H`,`W`,`C`,`speed`,`people`,`time`][n]]);function r(e){let n=Y.lv[e]||0,r=l3(Y,e,sS),[i,a]=t[e]||t[e[0]],o=r.count?cw(r.total):n===k[e].length?`MAX`:`—`,s=Math.round(n*100/k[e].length),c=e===`duet`?K(`H`)+K(`W`):e===`link`?K(`H`)+K(`W`)+K(`C`):K(a);return q(`upgrade:`+e,c+`<span>`+i+` `+n+`<b>`+o+`</b><i style="--p:`+s+`%"></i></span>`,r.count&&BigInt(r.total)<=BigInt(Y.cash)?`afford`:`dim`,i+` `+e+` `+n+` `+o)}return uw()+`<div class="upgrades compact">`+Array.from({length:7},(t,n)=>`<b>S`+(n+1)+`</b>`+e.map(e=>r(e+(n+1))).join(``)).join(``)+`</div><h3>`+G(`惑星全体`,`Planet`)+`</h3><div class="upgrades global">`+[`link`,`train`,`workshop`,`local`,`relay`,`duet`,...n].map(r).join(``)+`</div>`}function gw(){let{throughput:e,limit:t,served:n,open:r,capped:i}=tb(X);return`<small>`+G(`通過`,`Flow`)+` `+r4(e)+` → `+G(`上限あり`,`Capped`)+` `+r4(n)+` / `+r4(t)+`/h<br>`+G(`高速迂回`,`Bypass`)+` `+r4(r.viaRoad)+` → `+r4(i.viaRoad)+`/h · `+Math.round(r.pressure*100)+` → `+Math.round(i.pressure*100)+`%<br>`+r4(r.rate)+` → `+r4(i.rate)+` G/h</small>`+q(`trainTrial`,`+1 `+K(`R5`),``,G(`駅を増結`,`Upgrade station`))}function _w(){let e=l6(Y),t=[...Object.entries(e.skyline),[G(`現在`,`Now`),d6(Y)]],n=Math.max(1,...t.map(([,e])=>Math.max(...e))),r=t.map(([e,t])=>nw(n4(e)+` <svg width="70%" viewBox="0 0 285 54"><polyline fill="none" stroke="#6dfde0" points="`+t.map((e,t)=>3*t+`,`+(52-e*50/n)).join(` `)+`"/></svg>`)).join(``);return tw(q(`far`,G(`最遠の住宅`,`Farthest home`))+q(`timeline`,G(`建築記録`,`Buildings`)))+(e.bridge?nw(G(`初の橋`,`First bridge`)+` · `+h9(e.bridge.m)+` m　♙ `+r4(e.bridge.pop)):``)+r}function vw(e){if(e.b)return nw(h6(Y,e));let t=l6(Y),n=(X.trips.get(e.id)||[]).slice(0,6).map((t,n)=>{let r=t6(Y,X,e,n),i=Math.max(0,Math.round(ne(Y,r.to.k)*(1-(X.flow.get(r.to.id)||0))));return nw(q(`trace:`+n,K(r.to.k[0])+` S`+r.to.k[1]+` → `+h9(r.length)+`m`)+`　`+G(`負荷`,`Peak`)+` `+Math.round(100*r.peak)+`%　`+G(`空席`,`Free`)+` `+i)}).join(``);return nw(q(`note`,`✎ `+G(`メモ`,`Note`))+n4(t.notes[e.id]||``)+(+e.k[1]>=4&&Y.views.length?q(`sight`,G(`★からの視線`,`Sight line`)):``))+(e.k[0]===`H`?n||nw(Y.pop[e.id]?G(`利用経路なし`,`No trips`):G(`空室`,`Vacant`)):``)}function yw(){let e=``,t=``;if(Z===`home`)return`<div class="veil home"><div class="homeLang" role="group" aria-label="`+G(`言語`,`Language`)+`">`+K(`globe`)+`<button lang="ja" data-a="lang:ja" aria-pressed="`+E2.ja+`">日本語</button><button lang="en" data-a="lang:en" aria-label="English" aria-pressed="`+!E2.ja+`">EN</button></div><section lang="en"><h1>PLANET <b>ONE</b></h1>`+(x9.worlds.length?q(`resume`,K(`play`)+`Continue<span>`+n4((x9.worlds.find(e=>e.id===x9.active)||x9.worlds[0]).name)+`</span>`,`on`):``)+tw(q(`new`,`＋ New planet`,x9.worlds.length?``:`on`)+q(`demo`,K(`eye`)+`Demo`))+tw(q(`list`,K(`plan`)+`Planets`)+q(`settings`,K(`settings`)+`Settings`))+`</section></div>`;if(Z===`loading`)return`<div class="veil home"><section class="preparing"><small>PLANET ONE / `+vb[gT].name+`</small><h2 id="phase">`+G(`街区を配置中`,`Building city`)+`</h2><progress max="100" value="2"></progress>`+q(`cancelTour`,G(`戻る`,`Back`))+`</section></div>`;if(Z===`demos`)return`<div class="veil home"><section class="cityList">`+nw(`<h2>`+G(`発展都市デモ`,`City demos`)+`</h2><small>`+G(`保存なし`,`Unsaved`)+`</small>`+ew())+[3,4].map((e,t)=>{let n=vb[e];return q(`tour:`+e,`<i>0`+(t+1)+`</i><span>`+(n.population===1e7?G(`目標都市`,`Goal city`):e===4?G(`負荷テスト`,`Stress test`):G(n.ja,n.en))+`</span><strong>`+G([`1万`,`10万`,`100万`,`1,000万`,`1億`][e]+`人`,r4(n.population))+`</strong><small>`+r4(n.lots)+G(` 区画`,` lots`)+`</small><b>›</b>`,`stage`)}).join(``)+`</section></div>`;let n=[`settings`,`views`,`viewTools`,`viewDemo`,`manage`].includes(Z);switch(Z){case`new`:t=G(`新しい惑星`,`New planet`),e=S4()+tw(`<input aria-label="`+G(`惑星名`,`Planet name`)+`" maxlength="24" id="planetName" value="`+n4(mC)+`">`+q(`roll`,`⟳`)+q(`start`,`Hello, World.`,`on`));break;case`list`:t=G(`惑星一覧`,`Planets`),e=x9.worlds.map((e,t)=>nw(q(`city:`+t,n4(e.name))+` `+p6(e)+`　`+r4(w6(e))+` ♙ `+cw(e.cash)+q(`export:`+t,`↓ JSON`))).join(``)+q(`import`,`↑ JSON`)+(dT&&!P&&x9.worlds.length&&fS&&!pS?q(`clearWorlds`,G(`この端末の惑星をすべて削除`,`Delete all local planets`),`danger`):``);break;case`settings`:t=G(`設定`,`Settings`),e=iw(G(`表示と負荷`,`Display & performance`),rw(`low`,G(`軽量描画`,`Low graphics`))+rw(`idle`,G(`静止時に節電`,`Idle power saver`))+rw(`reduce`,G(`動きを減らす`,`Reduce motion`))+q(`lang`,G(`言語　日本語`,`Language　EN`)))+iw(G(`カメラと建築`,`Camera & building`),rw(`invert`,G(`2本指の上下を反転`,`Invert two-finger drag`))+rw(`align`,G(`沿道に固定`,`Snap to roads`))+rw(`shade`,G(`建築時の影を予測`,`Preview shadows`))+rw(`tips`,G(`操作ガイド`,`Show tips`)))+iw(G(`サウンド`,`Audio`),rw(`music`,G(`音楽`,`Music`))+rw(`sound`,G(`効果音`,`Sound effects`)))+iw(G(`ヘルプ`,`Help`),q(`help`,G(`操作説明`,`Controls`))+q(`resetTips`,G(`初回ガイドを再表示`,`Replay tips`)))+(dT?``:iw(G(`マップ`,`Map`),q(`center`,G(`中心に戻る`,`Recenter`))+(Q?``:q(`perspective`,Y.cam.pitch===90?G(`斜めから見る`,`Tilt view`):G(`真上から見る`,`Overhead`)))+q(`stockList`,K(`box`)+G(`在庫`,`Inventory`))+q(`home`,K(`home`)+G(`ホームへ`,`Home`))))+(P?``:iw(G(`セーブデータ`,`Saved planets`),q(`list`,K(`plan`)+G(`惑星一覧`,`Planets`))+q(`import`,G(`読み込み`,`Import`)+` JSON`)+(!dT&&x9.worlds.includes(Y)?q(`export:`+x9.worlds.indexOf(Y),G(`書き出し`,`Export`)+` JSON`):``)));break;case`help`:t=G(`操作説明`,`Controls`),e=[K(`build`)+G(`建築を長押しして分類を選び、沿道の＋をなぞる。区画が足りなければ道を延ばす。`,`Hold Build and swipe along roadside + marks. Extend the road for more lots.`),K(`buy`)+G(`タップで購入。長押しで数量指定。建築中の下段を長押しで補充。`,`Tap to buy. Hold for quantity or hold a grade to restock.`),K(`R3`)+G(`既存道路を上位の道路でなぞると拡幅。建物を回収する場合は再開発を選択。`,`Trace a road with a higher grade to widen. Enable Rebuild to recover buildings.`),K(`grid`)+G(`網目は幅をなぞり、次に奥行きをなぞって✓。寸法ボタンで間隔を変更。`,`Grid: swipe the width, then depth and tap ✓. Tap dimensions for spacing.`),K(`plan`)+G(`購入 → 開拓。隣の＋を選び、金額をタップ。道路は在庫を使い、不足分だけ自動精算。`,`Buy → Land. Choose a neighboring + and tap the price. Roads use spare stock before cash.`),K(`erase`)+G(`建築中に既設物をダブルタップで回収。2回目に滑らせて連続回収。`,`Double tap while editing to recover. Drag the second tap to recover more.`),K(`cut`)+G(`道と建物、道と道をなぞると切断。もう一度で接続。`,`Swipe across linked objects to disconnect or reconnect.`),K(`cw`)+G(`2本指を広げて拡大、ひねって回転、そろえて上下で傾斜。指を離すまで操作は固定。建築中は拡大と移動。`,`Pinch, twist or slide both fingers vertically. Lift to change gesture. Pinch or pan while building.`),K(`eye`)+G(`目のボタンで自由移動。左のスティックで移動、画面をなぞって見回し、右の上下で昇降。画面タップで操作を隠す・戻す。`,`Tap the eye to fly. Steer on the left, drag to look, hold the arrows to climb or descend. Tap the scene to hide or restore controls.`),K(`box`)+G(`灰色は未所持、緑は在庫あり、赤は全て配置済み。`,`Gray means unowned, green available, red fully placed.`)].map(nw).join(``);break;case`stockList`:t=G(`所持 ／ 在庫`,`Owned / available`),e=[...`HWC`].flatMap(e=>Array.from({length:7},(t,n)=>e+(n+1))).concat(N.map((e,t)=>`R`+(t+1)),[`T5`,`T6`,`T7`,`T8`]).map(e=>{let{left:t,owned:n}=Cb(Y,X.index.totals,e);return n?nw(K(e[0])+e4(e)+(`HWC`.includes(e[0])?` S`+e[1]:``)+q(`detail:`+(e===`R8`?`T8`:e),aw(e,n)+` / `+aw(e,t)+` ＋`)):``}).join(``)||`—`;break;case`inspect`:if($){let n=$.k;t=e4(n)+(`HWC`.includes(n[0])?` S`+n[1]:``),e=nw(xw($))+vw($)+(`HWC`.includes(n[0])?nw(K(`box`)+z($).map(h9).join(` × `)+` m`+K(`people`)+ne(Y,n)+K(`time`)+(n[0]===`H`?F(n).out+`×`:(n[0]===`W`?F(n).workHours:F(n).shopHours)+` h`)):sw(ae(n)))+nw(`X `+h9($.x)+`　Z `+h9($.z)+q(`focus`,G(`中央へ`,`Center`))+(/^R[1-7]$/.test(n)?lw(n):q(`detail:`+(n===`R8`?`T8`:n),K(`buy`)+G(`追加購入`,`Buy more`))))}break;case`activity`:t=G(`入居・稼働率`,`Occupancy and utilization`),e=`<div class="activityDetail">`+bw(!0)+`</div>`+nw(G(`移転待ち`,`Awaiting housing`)+` `+r4(Y.waiting))+(X.net.size?``:nw(K(`R`)+G(`歩道で住宅と職場・商業を接続`,`Link homes to jobs and shops with paths`)));break;case`timeline`:t=G(`建築記録`,`Buildings`),e=Y.items.filter(e=>!e.b).sort((e,t)=>(l6(Y).built[e.id]??1/0)-(l6(Y).built[t.id]??1/0)).map(e=>{let t=l6(Y).built[e.id];return nw(q(`find:`+e.id,l4(e.k)+e4(e.k)+` `+e.k[1])+` #`+e.id+`　`+(t==null?`—`:(t/3600).toFixed(2)+` h`))}).join(``);break;case`stats`:t=n4(Y.name),e=`<div class="stats">`+[i4(Y.play?hC/3600:0),G(`人口 / 最高`,`People / Peak`)+` `+r4(w6(Y))+` / `+r4(Y.peak),(Y.peak>=1e7?`✓ `:``)+G(`都市目標　`,`Goal  `)+r4(Te)+G(` 人`,` people`),G(`経過`,`Elapsed`)+` `+Y.age.toFixed(2)+` h`,G(`最高`,`Best`)+` `+r4(Y.high)+` G/h`,G(`累計`,`Earned`)+` `+cw(Y.earned),G(`総資産`,`Assets`)+` `+cw(d3(Y)),G(`建物`,`Buildings`)+` `+Y.items.filter(e=>!e.b).length+` · `+h9(Y.items.reduce((e,t)=>e+(t.b?I(t,t.b):0),0))+` m · `+r4(h4(Y)*400)+` m²`,...T.map(([e,t])=>`<span>`+K(`people`)+` `+r4(e)+`</span><b id="grant`+e+`">`+((Y.rewardedThrough??0)>=e?`✓ `:`★ `)+`+`+cw(t)+`</b>`),...Object.entries(Y.milestones).map(([e,t])=>r4(e)+` `+new Date(t).toISOString())].map(nw).join(``)+`</div>`+_w();break;case`shop`:case`roads`:case`land`:t=G(`購入`,`Buy`),e=mw();break;case`detail`:t=G(`追加購入`,`Order`),e=fw(cS);break;case`skill`:t=G(`強化`,`Upgrade`),e=mw();break;case`views`:case`viewTools`:case`viewDemo`:t=G(`自由視点`,`Free camera`),e=`<nav class="viewTabs">`+q(`viewList`,G(`地点`,`Places`),Z===`views`?`on`:``)+q(`viewTools`,G(`撮影と表示`,`Camera`),Z===`viewTools`?`on`:``)+(P?q(`viewDemo`,G(`デモ比較`,`Demo`),Z===`viewDemo`?`on`:``):``)+`</nav>`,e+=Z===`viewDemo`?`<div class="compareTools">`+((P?oC?tw(q(`exhibit:0`,G(`都市`,`City`))+[5,12,16,20].map(e=>q(`exhibit:`+e,h9(e)+`m`,N[0].width===e?`on`:``)).join(``))+tw([`S1`,`S2`,`S3`,G(`交通`,`Transit`),G(`真上`,`Top`),G(`斜め`,`Tilt`)].map((e,t)=>q(`atlas:`+t,e)).join(``)):q(`exhibit:20`,G(`27棟と全交通を比較`,`27 buildings + transit`),`on`)+tw([G(`郊外`,`Homes`),G(`街区`,`Mixed`),G(`都心`,`Core`),G(`全景`,`All`)].map((e,t)=>q(`district:`+t,e)).join(``)):``)+(P?tw(q(`trial`,G(`駅の処理量比較`,`Station trial`))+(Y.name===`Meridian`?gw():``)):``)+(P?tw(q(`startView:330`,G(`初期画角`,`Initial`))+q(`startView:234`,G(`寄り`,`Closer`))+q(`exhibit:0`,G(`発展都市を復元`,`Reset demo`))):``))+`</div>`:Z===`viewTools`?iw(G(`撮影`,`Photos`),q(`photo`,G(`定点撮影`,`Take photo`))+q(`rim`,G(`窓枠`,`Window frame`),TS?`on`:``)+(Y.journal?.photo?q(`compare`,G(`写真と比較`,`Compare photo`)):``))+(P?iw(G(`デモ表示`,`Demo preview`),(oC?``:q(`era`,sC?G(`発展後に戻す`,`Show city`):G(`入植時に戻す`,`Show settlement`)))+q(`load`,G(`入居率　`,`Load `)+(bS==null?G(`実際`,`Actual`):bS*100+`%`))+q(`windowTint`,G(`窓の色　`,`Tint `)+Math.round(pb.value*100)+`%`)+q(`gain`,G(`窓の光　`,`Lights `)+Math.round(mb.value*100)+`%`)):``)+iw(G(`カメラ`,`Camera`),rw(`invert`,G(`2本指の上下を反転`,`Invert two-finger drag`))+rw(`low`,G(`軽量描画`,`Low graphics`))):iw(G(`視点を選ぶ`,`Choose a view`),q(`pick`,K(`plan`)+G(`地図で選ぶ`,`Map`))+q(`star`,`☆ `+G(`現在地を保存`,`Save view`)))+`<div class="places">`+Y.views.map((e,t)=>`<div>`+q(`view:`+t,`<small>`+String(t+1).padStart(2,`0`)+`</small>`+n4(e.name),t===aC?`here`:``)+q(`manage:`+t,`•••`,``,G(`地点の編集`,`Edit place`))+`</div>`).join(``)+`</div>`;break;case`manage`:{let n=Y.views[iC];t=n4(n.name),e=iw(G(`地点の編集`,`Edit place`),q(`rename:`+iC,G(`名前を変更`,`Rename`))+(iC?q(`raise:`+iC,G(`上へ移動`,`Move up`)):``)+(n.wild||!lD(n)?q(`wild:`+iC,`⚑ `+G(`景観保護`,`Protect view`),n.wild?`on`:``):``)+q(`delete:`+iC,G(`地点を削除`,`Delete place`)))+q(`viewList`,`‹ `+G(`地点一覧`,`Places`));break}case`plans`:t=G(`設計図`,`Blueprints`),e=q(`copy`,G(`範囲をなぞる`,`Drag a rectangle`),`on`)+tw(q(`measure`,G(`幅を測る`,`Ruler`))+q(`vacant`,G(`空き地`,`Vacancies`))+(rC?q(`unpin`,G(`視線を解除`,`Clear line`)):``))+(P?nw(q(`switchSlot`,nC?`B ⇄ A`:`A ⇄ B`)+` `+cw(Y.cash)+`　`+K(`R`)+X.net.size):``)+x9.plans.map((e,t)=>nw(q(`paste:`+t,n4(e.name))+` × `+e.items.length+q(`drop:`+t,`×`))).join(``)}return`<div class="veil"><section class="panel `+(n?`preferences`:``)+`">`+nw(`<h2>`+t+`</h2>`+(!n&&(Q||x9.worlds.includes(Y))?`<b id="balance">`+cw(Y.cash)+`</b>`:``)+ew())+`<div class="scroll">`+e+`</div></section></div>`}function bw(e=!1){let t=!!Y.lv.duet&&[...X.net.keys()].some(e=>+e.k[1]<=3&&X.trips.get(e.id)?.some(({r:e})=>e.to.k[0]===`W`&&+e.to.k[1]>=5));return Eb(Y,X).map(({k:n,total:r,used:i,percent:a})=>`<span class="meter `+n+(t&&n!==`C`?` paired`:``)+`">`+K(n)+(e?e4(n)+` `+r4(i)+` / `+r4(r):``)+`<i style="--p:`+a+`%"></i>`+a+`%</span>`).join(``)}function xw(e){let t=Array.from(X.index.grid.around(e)).filter(t=>e!==t&&ut(e,t,pe(Y))&&!Y.cuts.includes(ot(e.id,t.id)));return t.length?K(`R`)+t.length:G(`未接続`,`Unlinked`)}function Sw(){let e=Y.tool,{left:t,owned:n,odd:r}=Cb(Y,X.index.totals,e);return q(`detail:`+(e===`R8`?`T8`:e),/^R[1-7]$/.test(e)?`<span class="fare">`+cw(r3(Y,e)*40)+`/m<small>`+aw(e,t)+`</small></span>`:K(e[0])+aw(e,n)+` / `+K(`box`)+aw(e,t)+(r?` +1`:``),`stock`+(t?``:` zero`),G(`所持／在庫・追加購入`,`Owned / available · restock`))}function Cw(){if(P||!E2.tips)return``;let e=Q===`edit`?2:+!!E2.guideBought;return`<div class="guide">`+[G(`① 購入`,`① Buy`),G(`② 建築`,`② Build`),G(`③ 沿道の＋`,`③ Roadside +`)][e]+q(`dismiss`,K(`close`),`flat`,G(`非表示`,`Hide`))+`</div>`}function ww(e){let t=e.remove.length?e.remove:e.add;return t.some(e=>e.b)?h9(t.reduce((e,t)=>e+(t.b?I(t,t.b):0),0))+`m`:t.length?`×`+t.length:``}var Tw=()=>!Q&&Y.terrain===4&&(Y.cam.h>4200||!function(e){let[t,n]=e.bounds;return m4(e,t+800*Math.floor((e.cam.x-t)/800),n+800*Math.floor((e.cam.z-n)/800))}(Y)),Ew=()=>q(`landing`,G(`入植地`,`Start`),`flat`);function eT(){if(C9)return w9?``:(TS?`<div class="porthole"></div>`:``)+(wS&&Y.journal?.photo?`<img class="beforeShot" src="`+Y.journal.photo.url+`"><input id="scrub" type="range" aria-label="`+G(`比較`,`Compare`)+`" value="50">`:``)+`<div class="flightTop">`+q(`back`,K(`plan`)+G(`地図`,`Map`))+q(`viewList`,K(`menu`)+G(`地点`,`Places`))+EC(`settings`,G(`撮影と表示`,`Camera tools`),`viewTools`)+EC(`home`,G(`ホーム`,`Home`))+`</div><button class="pilot" data-flight="pad" aria-label="`+G(`前後左右に移動`,`Fly`)+`"><i></i></button><div class="lift"><button data-flight="1" aria-label="`+G(`上昇`,`Ascend`)+`">⌃</button><button data-flight="-1" aria-label="`+G(`下降`,`Descend`)+`">⌄</button></div>`+(Y.views.length?`<div class="flightBar">`+q(`prevView`,`‹`,``,G(`前の地点`,`Previous`))+q(`resetView`,aC>=0?n4(Y.views[aC]?.name??`◎`):G(`自由移動`,`Free flight`),`placeName`)+q(`nextView`,`›`,``,G(`次の地点`,`Next`))+`</div>`:``);let e=Q===`edit`,t=``;if(e){let e=Y.tool[0],n=Array.from({length:e===`R`?8:7},(t,n)=>e+(n+1));e===`T`&&(n=[`R1`,`R2`,`R3`,`R4`,`R5`,`R6`,`R7`,`R8`]),`RT`.includes(e)&&ae(Y.tool)>=4&&ae(Y.tool)<7&&n.push(`T`+Y.tool[1]);let r=`RT`.includes(e);t=`<div class="dock `+(r?`routes`:``)+`"><div class="toolList">`+n.map(e=>{let{state:t,left:n,owned:i,bars:a}=Cb(Y,X.index.totals,e),o=/^R[1-7]$/.test(e),s=r?(e===`R3`?`★`:``)+e4(e):`S`+e[1];return q(`tool:`+e,(r?K(e[0]===`T`?`T`:e):``)+s+`<small>`+(o?`↔`+ce[ae(e)]+`m`:ow(e))+`</small><i style="--p:`+a*20+`%"></i>`,(o?n||BigInt(Y.cash)>=BigInt(r3(Y,e))?`ready`:`none`:t)+(e===Y.tool&&!uS?` selected`:``),s+` `+G(`在庫`,`Stock`)+` `+aw(e,n)+` / `+aw(e,i))}).join(``)+`</div>`+Sw()+(r?q(`cut`,K(`cut`),`utility `+(uS===`cut`?`on`:``),G(`接続を切替`,`Toggle connection`)):``)+q(`erase`,K(`erase`),`utility `+(uS===`erase`?`on`:``),G(`消しゴム`,`Erase`))+`</div>`,e===`R`&&Y.tool!==`R8`&&!uS&&(t+=`<output id="length"></output>`,t+=`<div class="roadModes">`+[`straight`,`curve`,`grid`].map((e,t)=>q(`shape:`+e,K(e)+`<span>`+G([`直線`,`曲線`,`網目`][t],[`Line`,`Curve`,`Grid`][t])+`</span>`,e===nS?`on`:``,G([`直線`,`曲線`,`網目`][t],[`Line`,`Curve`,`Grid`][t]))).join(``)+`</div>`,nS===`grid`&&(t=t.replace(/<\/div>$/,q(`pitch`,T3[m9].join(`×`)+`m`+(p9?` ↕`:``))+`</div>`))),S9&&(t=`<div class="bar moving">`+K(e)+e4(Y.tool)+` `+(e===`T`?G(`移設先をタップ`,`Tap destination`):G(`沿道の＋を選択`,`Choose roadside +`))+q(`cancelMove`,`× `+G(`取消`,`Cancel`))+`</div>`)}return $&&(t=`<div class="bar">`+ew()+K($.k[0])+e4($.k)+` `+($.b?h9(I($,$.b))+` m · `+Math.round(Math.max(0,...(X.lanes.get($.id)||[]).map(e=>e.pressure))*100)+`%`:$.k[0]===`T`?$.k===`T8`?``:q(`move`,G(`移設`,`Move`)):`S`+$.k[1]+` `+r4($.k[0]===`H`?Y.pop[$.id]||0:Math.min(1,X.flow.get($.id)||0)*ne(Y,$.k))+` / `+ne(Y,$.k)+q(`move`,G(`移設`,`Move`)))+`<span class="connection">`+xw($)+`</span>`+q(`inspect`,G(`詳細`,`Details`))+q(`remove`,G(`撤去`,`Remove`))+`</div>`),`<header>`+q(`stats`,K(`planet`)+n4(Y.name)+`<small id="age"></small>`,`flat planet`)+q(`stats`,K(`people`)+`<strong id="people"></strong>`,`flat`)+`<button id="money" data-a="unit"></button>`+EC(Y.play?`pause`:`play`,Y.play?G(`停止`,`Pause`):G(`再生`,`Play`),`clock`)+EC(`eye`,G(`鑑賞`,`Street view`),`views`)+EC(`settings`,G(`設定`,`Settings`))+EC(`home`,G(`ホーム`,`Home`))+`</header><div class="left">`+q(`build`,K(`build`)+G(`建築`,`Build`),`round`)+q(`shop`,K(`buy`)+G(`購入`,`Buy`),`round gold`)+q(`skill`,K(`skill`)+G(`強化`,`Upgrade`),`round boost`)+`</div>`+(Q?`<div class="top">`+q(`build`,uS?K(uS)+G(uS===`cut`?`接続`:`消しゴム`,uS===`cut`?`Links`:`Erase`):e?K(Y.tool[0])+e4(Y.tool):K(`plan`),`glow `+Y.tool[0])+q(`end`,`× `+G(`終了`,`Done`))+(e&&!uS&&!S9&&/^[HWC]/.test(Y.tool)?q(`cat:R`,K(`R`)+`＋`,`goRoad`,G(`道路を引く`,`Build roads`)):``)+(e&&/^R[1-7]$/.test(Y.tool)&&!uS&&!hS.add.length?q(`renew`,aS?G(`再開発中`,`Rebuild ON`):G(`再開発`,`Rebuild`),`renew`+(aS?` active`:``),G(`建物を回収して敷設`,`Allow recovery of buildings`)):``)+`</div>`:``)+`<div class="right">`+(Tw()?Ew():``)+(Q?(e?q(`orientation`,K(`ccw`)+` 90°`,`rotate`,G(`視点を90度回転`,`Rotate view 90°`)):``)+(e&&!uS&&![`R`,`T`].includes(Y.tool[0])||Q===`paste`?q(`turn`,K(e?Y.tool[0]:`plan`)+` ↻`,`rotate`,G(`配置を90度回転`,`Rotate placement`)):``)+(Q===`paste`?q(`flip`,`⇆`,oS?`on`:``):``):q(`left`,K(`ccw`),`rotate`,G(`左回転`,`Rotate left`))+q(`right`,K(`cw`),`rotate`,G(`右回転`,`Rotate right`)))+(p9||rS||hS.add.length&&Q===`edit`&&nS===`grid`?q(`discard`,K(`close`),`flat`,G(`取消`,`Cancel`)):EC(`plan`,G(`設計図`,`Plans`),`plans`))+(mS.length?q(`undo`,K(`undo`)+ww(mS.at(-1)),`flat`,G(`取り消し`,`Undo`)):``)+(hS.add.length?q(`confirm`,`✓ `+(Q===`paste`?G(`購入・配置`,`Buy & place`)+` `+function(){let{n:e,len:t}=i6(Y,hS);return(e?K(`box`)+`×`+e+` `:``)+(t?K(`R`)+h9(t)+`m `:``)}()+cw(h3(Y,hS,!0,!0,X.index.grid)):[Q===`edit`&&!hS.remove.some(e=>e.b)&&hS.add[0]?.b?aw(Y.tool,hS.add.reduce((e,t)=>e+(t.mm||0),0)):``,hS.add[0].b?cw(h3(Y,hS,!1,!0,X.index.grid)):``,hS.remove.some(e=>e.b)?G(`拡幅`,`Widen`):``,hS.remove.some(e=>!e.b)?G(`回収`,`Recover`)+` × `+hS.remove.filter(e=>!e.b).length:``].filter(Boolean).join(` · `)),`on`):``)+`</div>`+t+(Q===`measure`||Q===`edit`&&(uS||Y.tool===`R8`||Y.tool[0]!==`R`)?`<output id="length"></output>`:``)+(!Q&&!$?q(`activity`,bw(),`activity`,G(`入居・稼働率`,`Occupancy and utilization`)):``)+(!Q&&!$&&!E9?Cw():``)}function tT(){let e=performance.now();hC+=(X.rate-hC)*-Math.expm1(-(e-gC)/5e3),gC=e;let t=document.querySelector(`header`),n=(e,t)=>{let n=document.getElementById(e);n&&n.innerHTML!==t&&(n.innerHTML=t)};if(n(`money`,cw(Y.cash)+`<small>`+i4(Y.play?hC/3600:0)+`</small>`),n(`age`,Math.floor(Y.age)+` h`),n(`people`,r4(w6(Y))),n(`income`,i4(X.rate/3600)),X.rewardNotice&&!pS&&(P||_C(`♙ `+r4(Y.rewardedThrough)+`　★ +`+cw(X.rewardNotice)),X.rewardNotice=0),Z===`stats`)for(let[e,t]of T)n(`grant`+e,((Y.rewardedThrough??0)>=e?`✓ `:`★ `)+`+`+cw(t));n(`balance`,cw(Y.cash));let r=BigInt(Y.cash),i=_9.querySelector(`[data-a="expand"]`);if(i){let e=r>=BigInt(i.dataset.price);i.classList.toggle(`dim`,!e),i.classList.toggle(`on`,e),i.disabled=!e}for(let e of _9.querySelectorAll(`[data-a^="buy:"]`)){let[,t,n]=e.dataset.a.split(`:`),i=r>=BigInt(r3(Y,t))*BigInt(n||1);i&&e.dataset.ready===`0`&&!E2.reduce&&e.animate([{boxShadow:`0 0 16px #92fff1`},{boxShadow:`none`}],{duration:460}),e.dataset.ready=i?`1`:`0`,e.classList.toggle(`affordable`,i),e.classList.toggle(`dim`,!i),e.setAttribute(`aria-disabled`,String(!i))}if(Z===`skill`)for(let e of _9.querySelectorAll(`[data-a^="upgrade:"]`)){let t=e.dataset.a.split(`:`)[1],n=l3(Y,t,sS),i=!!n.count&&BigInt(n.total)<=r;e.disabled=!i,e.classList.toggle(`afford`,i),e.classList.toggle(`dim`,!i),sS===99&&n.count&&(e.querySelector(`b`).textContent=cw(n.total))}if(t){let e=t.querySelector(`.planet`),n=document.getElementById(`money`);e.style.display=St()<500?`none`:``,n.style.fontSize=``,n.scrollWidth>n.clientWidth&&(e.style.display=`none`);for(let e=13;e>=9&&n.scrollWidth>n.clientWidth;e--)n.style.fontSize=e+`px`;n.title=G(`長押しで全桁表示`,`Hold for full amount`)}let a=document.querySelector(`#qty`);if(a){let e=Math.floor(+a.value);if(!Number.isSafeInteger(e)||e<0)return;let t=BigInt(e)*BigInt(r3(Y,cS)),r=t-BigInt(Y.cash),i=_9.querySelector(`[data-a=order]`);i&&(i.disabled=!e||r>0n,i.classList.toggle(`dim`,i.disabled)),n(`total`,cw(t)),n(`eta`,r<=0n?`✓`:`—`)}}function nT(e=!1){y9.reset();let t=e?document.querySelector(`.scroll`)?.scrollTop:0;_9.innerHTML=Z?yw():(P&&!w9&&!Q&&!$?`<div id="perf" class="`+(C9?`streetPerf`:``)+`">`+(C9?`<span class="demoName">`+n4(Y.name)+`</span>`:``)+q(`bench`,`<strong id="fps">`+(bT===`–`?`FPS`:bT+` FPS`)+`</strong><span id="score">`+(hT||`▷ 10 s`)+`</span>`,`benchmark`)+`</div>`:``)+eT()+CS.map(e=>`<span class="lotHint" style="left:`+e.x+`px;top:`+e.z+`px">`+n4(e.label)+`</span>`).join(``),t&&(document.querySelector(`.scroll`).scrollTop=t);let n=_9.querySelector(`.dock .toolList`),r=n?.querySelector(`.selected,.on`);n&&r&&r.offsetLeft+r.offsetWidth>n.clientWidth&&(n.scrollLeft=r.offsetLeft-n.clientWidth/2),tT(),!Z&&rS&&uD(),document.documentElement.lang=E2.ja?`ja`:`en`}function rT(e,t=!1,n=!1){p9=void 0,!n&&Q===`edit`&&!e.remove.some(e=>e.b)&&C3(e),n||sx(Y,e,X.index.grid),h3(Y,e,t,!1,X.index.grid),n||(mS.push(g3(e)),mS.length>20&&mS.shift()),X.refresh(!0,e),J.streetscape.changed(e),u6(Y,e),rS=$=S9=void 0,hS=m3(),J.mark([]),c4(2),CC()}function iT(){rS=void 0,T9&&(Y.cam.yaw=T9.yaw,Y.cam.pitch=T9.pitch,Y.cam.h=T9.h),T9=$=S9=void 0,Q=uS=``,hS=m3(),J.mark([]),CC()}function aT(e){rS=void 0,T9||={...Y.cam},nD.id=0,Y.cam.pitch=90,Y.cam.yaw=Math.round(Y.cam.yaw/90)*90,aS=!1,eS=0,Q=e,uS=``,hS=m3(),$=void 0,J.mark([]),CC()}var oT,sT=!1;function cT(){if(C9&&oT&&(sT||I(C9,oT)>5)){let[e,t,n,r]=d(Y);Y.cam.x=et(C9.x,e,n),Y.cam.z=et(C9.z,t,r),Y.cam.h>4200&&(Y.cam.h=1850)}lT()}function lT(){bS=void 0,TS=wS=w9=!1,sC=C9=oT=void 0,aC=-1,y9.reset()}function uT(e,t=!0){sT=t,SE.clear(),iD=!1,yE=void 0,cancelAnimationFrame(bE),wS=!1;let n=Y.items.find(t=>!t.b&&nt(e,t)===0);aC=Y.views.findIndex(t=>t===e),oT={...e},C9={...e},n&&ue(n)>=e.h&&(C9.h=ue(n)+5,_C(G(`上空へ移動`,`Raised above building`))),Z=``,w9=!1,J.mark([]),CC()}var dT=!1;function fT(){let e=0;for(let t of X.trips.values())for(let n of t)e+=n.n;return e}var pT=0,mT=0,hT=``,gT=3,_T=0,vT=0,yT=0,bT=`–`,xT=0,ST=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function CT(e){let t=++_T,n=performance.now();pT=0,hT=``,gT=e,Z=`loading`,nT();let r=(e,t)=>{_9.querySelector(`#phase`).textContent=e,_9.querySelector(`progress`).value=t};try{if(await ST(),await ST(),t!==_T)return;let i=Sb(e,dC(),E2.ja);if(r(G(`交通網を接続中`,`Linking network`),10),await ST(),t!==_T)return;let a=new ct(i.items),o=ft(i,a),s=performance.now(),c=o.next();for(;!c.done;){if(performance.now()-s>=40){if(r(G(`通勤・買い物の経路`,`Travel routes`),15+c.value*60),await ST(),t!==_T)return;s=performance.now()}c=o.next()}if(r(G(`交通量と収益を計算中`,`Traffic and income`),80),await ST(),await ST(),t!==_T)return;let l=new E6(i,new mt(i,{grid:a,routes:c.value}));if(r(G(`街並みを描画中`,`Drawing skyline`),96),await ST(),await ST(),t!==_T)return;i.last=dC(),cC=x9,ie(!0),x9={worlds:[i],active:i.id,plans:[],version:2},TC(i,l),xT=(performance.now()-n)/1e3,_C(G(`デモ・保存なし`,`Demo · unsaved`)+` · `+xT.toFixed(1)+` s`),yT=performance.now(),vT=0,bT=`–`,nT()}catch(e){cC&&(x9=cC,cC=void 0,ie(!1),Y=H(),X=new E6(Y),C9=void 0),dT=!0,Z=`demos`,nT(),_C(a4(e))}}var wT=!1;async function TT(){if(!wT&&dT&&Z===`list`&&!P&&fS&&!pS&&x9.worlds.length&&confirm(G(`保存した惑星をすべて削除します。元に戻せません。設定と設計図は残ります。`,`Delete all saved planets? This cannot be undone. Settings and plans will be kept.`))){wT=!0;try{if(await vS,pS)return;let e={...x9,worlds:[],active:``};await b9.save(e),x9=e,Y=H(),X=new E6(Y),mS=[],dT=!1,Z=`home`,nT(),_C(G(`保存した惑星を削除しました`,`Saved planets deleted`))}catch(e){_C(a4(e))}finally{wT=!1}}}function ET(e){if(wT)return;if(e===`clearWorlds`){TT();return}if(Z===`loading`&&e!==`cancelTour`)return;let t=``,n=!1,r=!1,i=0,[a,o]=e.split(`:`),s=+o;try{c4(),x9.worlds.includes(Y)&&Z!==`home`&&!dT&&X.tick(dC()),a===`land`&&f9.center(Y),[`clock`,`unit`,`confirm`].includes(a)||(p9=void 0);let c=Z;switch(CS=[],v9.textContent=``,lE(),rS&&![`confirm`,`unit`,`clock`].includes(a)&&(rS=void 0,hS=m3(),J.mark([])),a){case`pave`:Z=``,Y.tool=o,S9=void 0,aT(`edit`);break;case`pitch`:m9=(m9+1)%T3.length,hS=m3(),J.mark([]);break;case`shape`:nS=o,aS=!1,nD.id=0,hS=m3(),J.mark([]);break;case`discard`:hS=m3(),J.mark([]);break;case`measure`:iT(),aT(`measure`),Z=``;break;case`sight`:if($){let e=Y.views.length===1?0:Number(prompt(Y.views.map((e,t)=>t+1+` `+e.name).join(`
`),`1`))-1;Y.views[e]&&(rC={at:Y.views[e],tower:$},Z=``,_C(`★ `+Y.views[e].name))}break;case`unpin`:rC=void 0;break;case`vacant`:{iT(),Z=``;let e=pw(Y,X.index.grid,Y.cam.h).filter(e=>{let t=J.screenPoint(e);return t.x>=0&&t.x<St()&&t.z>=44&&t.z<Ct()});J.mark(e,6421180);for(let t of e){let e=J.screenPoint(t);CS.push({x:e.x,z:e.z,label:`S`+t.k[1]})}e.length||_C(G(`候補なし`,`No matches`));break}case`timeline`:Z=`timeline`;break;case`find`:($=Y.items.find(e=>e.id===s))&&(Z=``,Object.assign(Y.cam,{x:$.x,z:$.z}),J.mark([$]),CC());break;case`note`:if($){let e=l6(Y).notes,t=prompt(G(`メモ`,`Note`),e[$.id]||``);t!==null&&(e[$.id]=t.slice(0,240))}break;case`trace`:if($){let e=t6(Y,X,$,s);e&&(Z=``,J.mark([$,...e.parts,e.to]),_C(h9(e.length)+`m · `+Math.round(100*e.peak)+`%`))}break;case`rim`:Z=``,TS=!TS;break;case`photo`:Z=``,C9&&(CC(),J.draw(performance.now(),Y.play),l6(Y).photo={at:{...C9},url:m6(g9)},wS=!1,_C(`◉ ✓`));break;case`compare`:Y.journal?.photo&&(iT(),uT(Y.journal.photo.at),wS=!0);break;case`trainTrial`:P&&Y.name===`Meridian`&&(u3(Y,`train`,1),X.refresh(),CC());break;case`trial`:{if(!P)return;let e=eb(dC());tC=void 0,nC=0,oC=!1,x9.worlds=[e],TC(e),uT(e.views[0]),Z=`viewDemo`,nT();return}case`startView`:{if(!P)return;let e=H(`Lunaris`,7,dC());e.terrain=2,e.cam.h=s,tC=sC=void 0,oC=!1,x9.worlds=[e],TC(e);return}case`far`:{let e=f6(Y,X.index.grid);e?(iT(),uT(e)):_C(G(`入居住宅なし`,`No occupied homes`));break}case`raise`:{let e=Y.views[aC];s>0&&Y.views.splice(s-1,0,...Y.views.splice(s,1)),aC=Y.views.indexOf(e),Z=`views`}break;case`wild`:Y.views[s].wild=!Y.views[s].wild;break;case`switchSlot`:if(P){iT();let e=tC||structuredClone(Y);tC=Y,nC=1-nC,e.last=dC(),e.play=tC.play=!1,x9.worlds=[e],TC(e),_C((nC?`B`:`A`)+` · `+cw(Y.cash)+`　`+G(`経路`,`Links`)+` `+X.net.size);return}break;case`bench`:if(!P||pT)return;pT=performance.now(),mT=vT=0,yT=pT,hT=`10 s`;break;case`demo`:if(P||Z!==`home`)return;dT=!0,Z=`demos`;break;case`tour`:Z===`demos`&&(s===3||s===4)&&CT(s);return;case`cancelTour`:_T++,Z=`demos`;break;case`home`:lT(),cC&&(mb.value=1,pb.value=.86,tC=sC=void 0,nC=0,ie(!1),oC=!1,x9=cC,cC=void 0,Y=H(),X=new E6(Y),mS=[],C9=T9=void 0,dT=!1),iT(),Z=`home`,dT=!1;break;case`new`:case`settings`:case`list`:case`shop`:case`roads`:case`land`:case`skill`:case`help`:case`inspect`:case`stockList`:case`activity`:case`stats`:case`plans`:Z===`home`&&(dT=!0),Z||(dT=!1),Z=a,sS=1;break;case`views`:{(Q||$)&&iT();let{x:e,z:t,h:n,yaw:r}=Y.cam,i=r*Math.PI/180,a=et(n*.72,90,1750);uT({x:et(e-Math.sin(i)*a,d(Y)[0],d(Y)[2]),z:et(t+Math.cos(i)*a,d(Y)[1],d(Y)[3]),h:et(n*.32,32,1050),yaw:r,pitch:-15,fov:58},!1);break}case`viewList`:Z=`views`;break;case`viewTools`:case`viewDemo`:Z=a;break;case`manage`:iC=s,Z=`manage`;break;case`close`:Z===`manage`?Z=`views`:Z===`detail`?Z=dS:Z===`help`||Z===`stockList`?Z=`settings`:Z?Z=dT?`home`:``:($=void 0,J.mark([]));break;case`resume`:TC(x9.worlds.find(e=>e.id===x9.active)||x9.worlds[0]);return;case`city`:TC(x9.worlds[s]);return;case`roll`:mC=pC();break;case`start`:{let e=we(document.querySelector(`#planetName`)?.value.trim()||mC,Math.floor(Math.random()*1e6),dC(),E2.ja);mC=pC(),x9.worlds.push(e),TC(e),_C(`Hello, World.`);return}case`lang`:E2.ja=o?o===`ja`:!E2.ja,yC();break;case`pref`:E2[o]=!E2[o],yC(),c4(),CC();break;case`orientation`:Y.cam.yaw=(Y.cam.yaw+90)%360,hS=m3(),J.mark([]),CC();break;case`cancelMove`:iT();break;case`dismiss`:case`resetTips`:E2.tips=a===`resetTips`,E2.guideBought=!1,yC(),dT||(Z=``);break;case`wholeMap`:case`landing`:if(Y.terrain!==4)return;iT(),Z=``,Object.assign(Y.cam,a===`wholeMap`?{x:0,z:(l[1]+l[3])/2,h:(l[2]-l[0])*1.28,pitch:90,yaw:0}:{x:0,z:0,h:485,pitch:39,yaw:32}),CC();break;case`center`:case`focus`:{let e=a===`focus`&&$?$.b?R($,$.b,.5):$:L(0,0);Y.cam.x=e.x,Y.cam.z=e.z,Y.cam.h=330,Z=``,CC();break}case`perspective`:Y.cam.pitch=Y.cam.pitch===90?39:90,Z=``,CC();break;case`clock`:Y.play=!Y.play;break;case`unit`:E2.unit=(E2.unit+1)%3,yC();break;case`left`:case`right`:Y.cam.yaw+=a===`left`?-10:10,CC(!1);break;case`build`:uE(`build`);return;case`cat`:Y.tool=Y.tool[0]===o||o===`R`&&Y.tool[0]===`T`?Y.tool:o===`R`?`R3`:E2.grades?.[o]||o+`1`,S9=void 0,aT(`edit`),o!==`R`&&E2.tips&&E2.guideBought&&_C(G(`③ 沿道の＋`,`③ Roadside +`));break;case`tool`:nD.id=0,Y.tool=o,aS=!1,eS=0,E2.grades={...E2.grades,[o[0]===`T`?`R`:o[0]]:o},yC(),uS=``,S9=void 0,hS=m3(),J.mark([]),CC();break;case`renew`:aS=!aS,hS=m3(),J.mark([]);break;case`erase`:case`cut`:aS=!1,uS=uS===a?``:a,hS=m3(),J.mark([]),CC();break;case`end`:iT();break;case`turn`:eS=(eS+1)%4,hS=m3(),J.mark([]),CC();break;case`flip`:oS=!oS,hS=m3(),J.mark([]);break;case`move`:$&&(S9=$,eS=$.r,Y.tool=$.k,aT(`edit`));break;case`remove`:$&&rT(eE([$]));break;case`undo`:mS.length&&(rT(mS.at(-1),!1,!0),mS.pop());break;case`detail`:cS=o,dS=Z,Z=`detail`,sS=1;break;case`count`:sS=s;break;case`order`:case`buy`:{let n=o||cS;if(n[0]===`R`)return;let r=o?1:Number(document.querySelector(`#qty`).value),a=c3(Y,n,r);rS&&n===Y.tool&&(fD(rS.b),hS=rD),t=e,E2.tips&&(E2.guideBought=!0,yC()),c4(1),(n!==xS.id||performance.now()-xS.time>650)&&(xS.n=0),xS={id:n,time:performance.now(),n:xS.n+r+a},i=Math.min(3,r+a),_C(`＋`+r4(xS.n)+`  `+e4(n)+(a?`  ✦ `+a:``));break}case`upgrade`:t=e;let c=X.rate,u=fT();u3(Y,o,sS),X.refresh(),n=X.rate>c,r=fT()>u+1e-7,CC(),c4(3);break;case`tile`:f9.choose(Y,o);break;case`pan`:f9.pan(Y,s);break;case`expand`:f9.buy(Y),CC(),_C(`✓`);break;case`copy`:case`paste`:Z=``,lS=s,eS=0,oS=!1,aT(a),_C(a===`copy`?G(`範囲をなぞる`,`Drag a rectangle`):G(`設置先をタップ`,`Tap a location`));break;case`drop`:x9.plans.splice(s,1);break;case`confirm`:aS=!1,rT(hS,Q===`paste`);break;case`pick`:cT(),iT(),Q=`pick`,Z=``,_C(G(`地点をタップ`,`Tap a point`));break;case`era`:P&&C9&&(sC=sC?void 0:{...H(`Lunaris`,7,dC()),terrain:2},CC());break;case`load`:P&&C9&&(bS=bS==null?0:bS===1?void 0:bS+.5,CC());break;case`gain`:mb.value=mb.value===1?.75:mb.value===.75?.5:1,CC();break;case`exhibit`:{if(!P)return;let e=N[0].width;try{ie(!0,s||20);let e=s?ob(dC(),E2.ja):Sb(gT,dC(),E2.ja);s&&oC&&(e.cam={...Y.cam}),tC=void 0,nC=0,oC=!!s,sC=void 0,x9.worlds=[e],TC(e)}catch(t){throw ie(!0,e),t}return}case`windowTint`:P&&C9&&(pb.value=pb.value===.25?.4:pb.value===.4?.1:.25,CC());break;case`atlas`:if(!oC)return;lT(),iT(),Z=``,s<4?Object.assign(Y.cam,s===3?{x:1150,z:235,h:1230,pitch:90,yaw:0}:{x:0,z:680+230*s,h:650,pitch:90,yaw:0}):Object.assign(Y.cam,{pitch:s===4?90:46,yaw:s===4?0:12}),CC();break;case`district`:{if(!P)return;lT(),iT(),Z=``;let[e,t,n,r,i]=[[1530,0,490,20,49],[830,-1390,880,28,54],[wC?.x??630,wC?.z??-1525,1580,21,39],[0,(Y.bounds[1]+Y.bounds[3])/2,Math.max(Y.bounds[3]-Y.bounds[1],(Y.bounds[2]-Y.bounds[0])*Ct()/St())*1.2,0,89]][s];Object.assign(Y.cam,{x:e,z:t,h:n,yaw:r,pitch:i}),CC();break}case`prevView`:case`nextView`:case`resetView`:{sC=void 0;let e=Y.views.length;if(a===`resetView`&&aC<0&&oT)uT(oT,sT);else if(e){let t=a===`prevView`?-1:+(a===`nextView`),n=aC<0&&t<0?0:aC;uT(Y.views[(n+e+t)%e])}break}case`view`:sC=void 0,uT(Y.views[s]);break;case`back`:cT(),CC();break;case`star`:if(C9){let e=prompt(G(`地点名`,`View name`),Y.name+` `+(Y.views.length+1));e&&(Y.views.push({...C9,name:e,time:dC()}),aC=Y.views.length-1)}break;case`rename`:{let e=prompt(G(`地点名`,`Name`),Y.views[s].name);e&&(Y.views[s].name=e);break}case`delete`:Y.views.splice(s,1),aC===s?aC=-1:aC>s&&aC--,Z=`views`;break;case`export`:{let e=document.createElement(`a`);e.download=`po2-`+x9.worlds[s].id+`.json`,e.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,city:x9.worlds[s]})],{type:`application/json`})),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3);break}case`import`:{let e=document.createElement(`input`);e.type=`file`,e.accept=`.json`,e.onchange=async()=>{try{let t=e.files[0];if(!t||t.size>64e6)throw Error(`invalid`);let n=s9(await t.text(),dC());x9.worlds.push(n),TC(n)}catch{_C(a4(Error(`invalid`)))}},e.click()}}if(nT(c===Z),t&&!E2.reduce){if(_9.querySelector(`[data-a="`+t+`"]`)?.animate([{transform:`scale(.91)`,filter:`brightness(1.7)`},{transform:`scale(1)`}],{duration:210}),i>1){let e=_9.querySelector(`[data-a="`+t+`"]`);if(e)for(let t=0;t<i;t++){let n=document.createElement(`i`);n.className=`spark`,e.append(n),n.animate([{transform:`translate(`+(-30+t*18)+`px,-25px)`,opacity:1},{transform:`translate(0,0)`,opacity:0}],{duration:370+t*55}).onfinish=()=>n.remove()}}r&&_9.querySelector(`[data-a="roads"]`)?.animate([{background:`#66fff3`},{background:`#193148`}],{duration:600}),n&&_9.querySelector(`#income`)?.animate([{color:`#68ffb0`,transform:`scale(1.16)`},{transform:`scale(1)`}],{duration:430})}x9.worlds.includes(Y)&&vC()}catch(e){_C(a4(e))}}function eE(e){let t=new Set(w3(Y.items,e));for(let n of e)if(n.k===`T8`||n.k===`R8`){let e=n.b?n:Y.items.find(e=>e.k===`R8`&&e.b&&(I(e,n)<1||I(e.b,n)<1));if(e)for(let n of Y.items)(n===e||n.k===`T8`&&(I(n,e)<1||I(n,e.b)<1))&&t.add(n)}return{...m3(),remove:[...t]}}var tE=0,nE=``,rE=L(0,0),iE=0,aE=!1,oE=-1,sE=e=>wt(e.clientX,e.clientY),cE=e=>e.target.closest(`button`)?.dataset.a;function lE(){_9.querySelector(`.fan`)?.remove(),_9.querySelector(`.left`)?.classList.remove(`expanded`),E9=aE=!1,oE=-1}function uE(e){let t=_9.querySelector(`.left`);if(!t)return;let n=e===`shop`,r=n?[G(`建物`,`Build`),G(`交通`,`Transit`),G(`強化`,`Boost`),G(`開拓`,`Land`)]:[`H`,`W`,`C`,`R`].map(e4),i=n?[`shop`,`roads`,`skill`,`land`]:[`cat:H`,`cat:W`,`cat:C`,`cat:R`],a=n?[`H`,`R`,`skill`,`plan`]:[`H`,`W`,`C`,`R`],o=n?[[72,-116],[124,-74],[128,-16],[86,32]]:[[74,-81],[119,-29],[119,29],[74,81]];t.classList.add(`expanded`);let s=document.createElement(`div`);s.className=`fan`+(n?` cart`:``),s.innerHTML=o.map(([e,t],n)=>`<i style="width:`+Math.hypot(e,t)+`em;transform:rotate(`+Math.atan2(t,e)+`rad)"></i><div style="left:`+e+`em;top:`+t+`em">`+q(i[n],K(a[n])+r[n],`branch `+a[n])+`</div>`).join(``),t.append(s),E9=!0}function dE(e){let t=sE(e),n=44,r;for(let e of _9.querySelectorAll(`.fan button`)){let i=e.getBoundingClientRect(),a=I(t,wt(i.left+i.width/2,i.top+i.height/2));e.classList.remove(`on`),t.x-rE.x>30&&a<n&&(r=e,n=a)}return r?.classList.add(`on`),r?.dataset.a}_9.addEventListener(`pointerdown`,e=>{if(!e.isPrimary){clearTimeout(tE),lE();return}rE=sE(e),nE=cE(e)||``,clearTimeout(tE),iE=0;let t=e.target.closest(`button`);t?.classList.contains(`branch`)||(E9&&(lE(),nE===`build`)?iE=performance.now()+600:t?.classList.contains(`round`)&&nE!==`skill`?(t.setPointerCapture(e.pointerId),oE=e.pointerId,tE=window.setTimeout(()=>{uE(nE),aE=!0},260)):tE=window.setTimeout(()=>{let t=e.target.closest(`.tiles`);if(t&&Z===`land`){let n=t.getBoundingClientRect(),r=innerWidth<innerHeight?f9.position((e.clientY-n.top)/n.height,(n.right-e.clientX)/n.width):f9.position((e.clientX-n.left)/n.width,(e.clientY-n.top)/n.height);if(Y.terrain===4&&!m(r.x,r.z))return;let i=l6(Y).places,a=i.findIndex(e=>I(e,r)<170),o=prompt(G(`地名`,`Place`),i[a]?.name||``);o!==null&&(a>=0&&i.splice(a,1),o.trim()&&i.length<1e3&&i.push({name:o.slice(0,60),x:r.x,z:r.z}),nT(!0),vC()),iE=performance.now()+800;return}let[n,r]=nE.split(`:`);if(n===`tool`||n===`buy`)r===`R8`&&(r=`T8`),ET(`detail:`+r);else if(n===`unit`)ET(`stats`);else return;iE=performance.now()+900},400))}),window.addEventListener(`pointermove`,e=>{oE===e.pointerId?(!aE&&sE(e).x-rE.x>28&&(clearTimeout(tE),uE(nE),aE=!0),aE&&dE(e)):I(rE,sE(e))>8&&(clearTimeout(tE),nE&&(iE=performance.now()+500))}),window.addEventListener(`pointerup`,e=>{if(!e.isPrimary)return;clearTimeout(tE);let t=nE;if(nE=``,Q===`edit`&&Y.tool[0]===`R`&&e.pointerType===`touch`&&cE(e)===t&&(t.startsWith(`shape:`)||t===`pitch`||[`renew`,`discard`,`cut`,`erase`,`undo`].includes(t)||t===`confirm`&&hS.add.length)&&performance.now()>iE&&I(rE,sE(e))<=8)e.preventDefault(),ET(t),iE=performance.now()+2500;else if(oE===e.pointerId){if(oE=-1,aE){let t=dE(e);lE(),t&&ET(t),iE=performance.now()+500}else I(rE,sE(e))>24&&(iE=performance.now()+500)}}),_9.addEventListener(`contextmenu`,e=>e.preventDefault()),_9.addEventListener(`input`,e=>{let t=e.target;t.id===`scrub`?_9.querySelector(`.beforeShot`).style.clipPath=`inset(0 `+(100-Number(t.value))+`% 0 0)`:tT()}),_9.addEventListener(`click`,e=>{let t=cE(e);t&&performance.now()>iE&&ET(t)});var fE,pE=``,mE=!1;function hE(e){let t=vE();return X.index.grid.keys([e.x-t,e.z-t,e.x+t,e.z+t]).flatMap(e=>X.index.grid.cells.get(e)||[]).filter(t=>t.k!==`R8`&&nt(e,t)<=0)}function gE(e,t){let n=J.screenPoint(e),r=document.createElement(`span`);r.className=`lotHint`,r.id=`missing`,r.style.left=et(n.x,52,St()-52)+`px`,r.style.top=et(n.z-25,58,Ct()-82)+`px`,r.textContent=`−`+h9(t/1e3)+`m`,_9.append(r)}function _E(e){document.getElementById(`missing`)?.remove();let t=document.getElementById(`length`);t&&(t.textContent=e===void 0?``:aw(Y.tool,e)+` · `+cw(i3(Y,Y.tool,e)))}var vE=()=>et(21*Y.cam.h/Ct(),9,52),yE,bE=0;function xE(){if(!yE||SE.size!==2)return;let[e,t]=SE.values();yE.apply(e,t,Y.cam,!1,!!Q&&Q!==`pick`,!!E2.invert,d(Y),cD)&&CC(!1)}var SE=new Map,CE,wE,TE,EE,eD,tD=``,nD={id:0,t:0,p:L(0,0)},rD=m3(),iD=!1,aD=!1,oD=``,sD,cD=e=>J.ground(e.x,e.z);function lD(e){let t=Math.max(1,Y.cam.h/Ct()*(Y.tool[0]===`R`&&Q===`edit`?9:4));return(t>512?Y.items:X.index.grid.keys([e.x-t,e.z-t,e.x+t,e.z+t]).flatMap(e=>X.index.grid.cells.get(e)||[])).filter(n=>n.k!==`R8`&&nt(e,n)<(n.b?t:.001)).sort((t,n)=>nt(e,t)-nt(e,n)||(n.stroke??0)-(t.stroke??0))[0]}function uD(){if(!rS)return;let e=document.getElementById(`arcPin`);e||(e=document.createElement(`span`),e.id=`arcPin`,e.textContent=`✥`,_9.append(e));let t=J.screenPoint(rS.pin);e.style.left=t.x+`px`,e.style.top=t.z+`px`}function dD(e){return x3(EE,e,X.index.grid,Y.tool,vE())??L(se(e.x),se(e.z))}function fD(e){rD=m3(),oD=``;let t=Y.tool,n=p9?.a??rS?.a??EE,r=rS?.b??dD(e);try{let i=[],a=``;if(nS===`curve`){let{points:e,handle:t}=y3(rS??{a:n,b:r,pin:R(n,r,.5)});rS&&(rS.pin=t,uD());for(let t=1;t<e.length;t++)i.push([e[t-1],e[t]])}else{if(!p9){J.mark(hD(n,r).map(e=>({...e,k:t,parcel:!0}))),mD(`① ↔ `+h9(I(n,r))+`m`);return}let{edges:o,cols:s,rows:c}=E3(X.index.grid,t,p9,e,m9,ce[ae(t)]*40);i=o,a=s+`×`+c+` · `}let{used:o,missing:s,blocked:c,d:l}=S3(Y,X.index.grid,t,i,nS===`curve`,aS);oD=c?`blocked`:s?`funds`:``,J.mark(l.add,oD?0xff7658:6619121),l.remove.length&&J.mark(l.remove,0xff4760,!1);for(let e of[n,r])J.dot(e,l.add.some(t=>nt(e,t)<.1&&a6(Y,X.index.grid,t).some(t=>t.b&&nt(e,t)<1)));mD(a+aw(t,o)+` · `+cw(i3(Y,t,o))+(c?` ×`:s?` · −`+aw(t,s):``)),oD||(rD=l)}catch(e){oD=e.message,J.mark(hD(n,r,!0),0xff8761),mD(a4(e))}}function pD(){iS&&(rS=void 0,hS=m3(),nT()),iS=!1,_E(),document.getElementById(`selection`)?.remove(),clearTimeout(tE),nE=``,lE(),y9.reset(),yE=void 0,cancelAnimationFrame(bE),SE.clear(),iD=!1,rD=m3(),J.mark($?[$]:hS.add)}function mD(e){let t=document.getElementById(`length`);t&&(t.textContent=e)}function hD(e,t,n=!1){let r=n?Math.min(40,Math.ceil(I(e,t)/16)):1;return Array.from({length:r},(i,a)=>({...R(e,t,a/r),b:R(e,t,(a+(n?.57:1))/r),k:`R1`,id:0,r:0,seed:0}))}function gD(e){if(document.getElementById(`missing`)?.remove(),Q===`measure`){J.mark(hD(TE,e)),mD(n6(TE,e,E2.ja,!0));return}let t=[];if(Q===`copy`||Q===`pick`||Q===`paste`||!Q)return;let n=Y.tool;if(aD&&!uS||uS===`erase`){let t=lD(e);t&&(aD&&!uS?t.k[0]===eD?.k[0]:`RT`.includes(n[0])?t.b||t.k[0]===`T`:t.k[0]===n[0])&&!rD.remove.includes(t)&&(rD=eE([...rD.remove,t])),J.mark(rD.remove,0xff4760)}else if(uS===`cut`){let t=lD(e),n=rD.cuts[0];if(rD.cuts=[],t&&eD&&t!==eD&&ut(eD,t,pe(Y))){rD.cuts=[ot(t.id,eD.id)];let r=rD.cuts[0],i=Y.cuts.includes(r);if(pE&&pE!==r&&(mE=!0),pE=r,mE||new Set(hE(e).filter(e=>e!==eD&&ut(eD,e,pe(Y)))).size>1){rD.cuts=[],mD(`—`),J.mark([]);return}if(r!==n){let e=i?0:e6(Y,X,r);mD(i?G(`再接続`,`Join`):G(`孤立`,`Isolated`)+` `+(e??`—`))}J.mark(hD(TE,e,!0),i?5898168:0xff6b51)}else mD(``),J.mark(eD?[eD]:[])}else if(eD&&!S9&&n[0]!==`R`&&(!eD.b||n[0]===`T`)&&I(e,TE)<vE()&&!rD.add.length)J.mark([eD]);else try{if(n[0]===`R`){if(n!==`R8`&&nS!==`straight`){iS&&rS&&(rS.pin=e),fD(e);return}let r=n===`R8`?dx(EE,e):px(EE,e,dx(EE,e),X.index.grid,vE()),i=n===`R8`?void 0:x3(EE,e,X.index.grid,n,vE()),a=i??ux(r,X.index.grid,n,vE(),EE,!0);if(rD=m3(),I(EE,e)<2.5||!I(EE,a)){J.mark([]),_E();return}if(n===`R8`){let e=I(EE,a);if(mD(h9(e)+`m`+(e<12800?` · +`+h9(12800-e)+`m`:` ✓`)),e<12800){J.mark(hD(EE,a,!0),0xffb752),oD=`short`;return}rD.add=[f3(Y,`T8`,EE),f3(Y,`T8`,a),f3(Y,n,EE,0,a)]}else{let e=mx(Y,sD,n,EE,a,aS);if(e){rD=e;let t=e.add.reduce((e,t)=>e+t.mm,0),r=h3(Y,e,!1,!0,sD);if(mD(G(`拡幅 `,`Widen `)+aw(n,t)+` · `+cw(r)),r>BigInt(Y.cash)){oD=`funds`,rD=m3(),J.mark(e.add,0xff8d65);return}}else{let e=b3(sD,n,EE,a),r=i&&I(dx(EE,a),a)>.01||e.length>1;if(!e.length)throw Error(`blocked`);let o=r?S3(Y,sD,n,e,!1,aS):gx(Y,sD,n,e[0],aS);if(`blocked`in o&&o.blocked)throw Error(`blocked`);if(r&&o.missing)throw Error(`funds`);let{d:s,used:c,missing:l}=o;rD=s;let u=s.add.at(-1);if(_E(c),u?.layer&&mD(h6(Y,u)+` · `+cw(i3(Y,n,c))),l&&(t=hD(u?.b??EE,a,!0),mD(aw(n,c)+` · −`+aw(n,l)),gE(a,l),!u)){J.mark(t,0xff8d65),oD=`funds`;return}}}}else{S9&&(rD=m3());let t=/^[HWC]/.test(n),r=t?lx(e,tS,vE()+oe(`R4`).width/2):void 0;if(t&&!r){rD.add.length||(oD=`frontage`,J.mark(S9?[S9]:[],0xb1b5be),mD(tS.length?G(`沿道の＋`,`Roadside +`):G(`先に道路を敷設`,`Build a road first`)));return}if(r&&!S9){if(rD.add.some(e=>e.x===r.x&&e.z===r.z)||fE&&E2.align&&r.r!==fE.r)return;fE??=r}let i=r||e,a=r?.r??eS,o=S9?{...S9,r:a,x:se(i.x),z:se(i.z)}:f3(Y,n,i,a);if(!S9&&rD.add.length>=(Y.stock[n]||0)){oD=`empty`,rD.add.length||J.mark([o],0xff4760);return}if(p3(Y,o,sD).length){J.mark(rD.add),S9&&J.mark([S9],0xb1b5be,!1),J.mark([o],0xff4760,!1),oD=`blocked`;return}S9?rD.remove=[S9]:sD.add(o),rD.add.push(o)}oD=``,J.mark(rD.add),S9&&J.mark([S9],0xb1b5be,!1),t.length&&J.mark(t,0xff8d65,!1);let r=rD.add.at(-1);if(r?.b&&n!==`R8`){let e=a6(Y,X.index.grid,r).filter(e=>nt(r.b,e)<z(r)[0]/2+1);if(J.dot(r.b,!!e.length),r.layer===1)for(let e=10;e<I(r,r.b);e+=25){let t=R(r,r.b,e/I(r,r.b));be(t,pe(Y))===1&&J.dot(t,!1)}}if(r&&!r.b&&`HWC`.includes(n[0])){let e=a6(Y,X.index.grid,r);if(S9||E2.align)for(let t of e)t.b&&J.dot(R(t,t.b,ut(t,r,pe(Y))[0]),!0);if(e.length?mD(``):mD(G(`未接続`,`Unlinked`)),rC&&Y.items.includes(rC.tower)){let e=rD.add.some(e=>r6(rC.at,rC.tower,e));J.mark(hD(rC.at,rC.tower,e),e?0xffc074:9764845,!1)}E2.shade&&+n[1]>=4&&J.previewShadow(r,ue(r))}rD.remove.some(e=>!e.b)&&!S9&&J.mark(rD.remove.filter(e=>!e.b),0xff4664,!1)}catch(t){n[0]===`R`&&(rD=m3(),t.message===`blocked`?mD(G(`迂回`,`Detour`)):_E(),J.mark(hD(EE,dx(EE,e),!0),0xff8761)),oD=t.message}}window.addEventListener(`pointerdown`,()=>ES=performance.now(),!0),g9.onpointerdown=e=>{if(C9)return;if(E9||oE!==-1){clearTimeout(tE),lE();return}if(Z||sE(e).z>=Ct()-parseFloat(getComputedStyle(_9).paddingBottom||`0`)-8)return;c4(),g9.setPointerCapture(e.pointerId),CS=[];let t=sE(e);if(SE.set(e.pointerId,t),SE.size>1){if(document.getElementById(`selection`)?.remove(),iD=!0,SE.size===2){let[e,t]=SE.values();yE=new bt(e,t,Y.cam)}else yE=void 0;iS=!1,rS=p9=void 0,document.getElementById(`arcPin`)?.remove(),Q===`edit`&&Y.tool[0]===`R`&&_9.querySelector(`[data-a=confirm],[data-a=discard]`)&&(hS=m3(),nT()),_E(),rD=m3(),J.mark([])}else if(wE=CE=t,TE=cD(t),EE=L(se(TE.x),se(TE.z)),eD=lD(TE),pE=``,mE=uS===`cut`&&new Set(hE(TE)).size>1,aD=!S9&&!uS&&!!eD&&nD.id===(eD.stroke??eD.id)&&e.timeStamp-nD.t<400&&I(t,nD.p)<18,(iS=!!rS&&I(t,J.screenPoint(rS.pin))<=32)&&rS)aD=!1,EE=rS.a,rD=m3(),nD.id=0;else if((rS||Q===`edit`&&Y.tool[0]===`R`&&hS.add.length)&&(rS=void 0,hS=m3(),nT()),tD=Q===`edit`&&eD&&!uS&&!S9&&!aD&&!aS&&!p9&&/^[HWCR]/.test(Y.tool)&&Y.tool!==`R8`&&/^[HWCR]/.test(eD.k)&&(eD.k[0]!==Y.tool[0]||eD.b&&eD.k!==Y.tool)&&nt(TE,eD)<=.001?eD.k:``,fE=void 0,rD=hS=m3(),oD=``,sD=new ct([],X.index.grid,S9?new Set([S9.id]):void 0),Q===`edit`&&Y.tool[0]===`R`&&!uS&&(EE=ux(EE,X.index.grid,Y.tool,vE(),void 0,!0)),!tD){if(!C9&&Q===`edit`&&Y.tool===`R8`&&!uS&&!aD)mD(`0m · +320m`),J.mark([]),J.dot(EE,!1);else if(!C9&&Q===`edit`&&Y.tool[0]===`R`&&Y.tool!==`R8`&&!uS&&!aD){if(eD?.b)return;J.mark([]),J.dot(EE,!1)}else C9||gD(TE)}},g9.onpointermove=e=>{if(!SE.has(e.pointerId))return;let t=sE(e);SE.set(e.pointerId,t);let n=Y.cam;if(SE.size===2)cancelAnimationFrame(bE),bE=requestAnimationFrame(xE);else if(!iD){if(tD){if(I(t,CE)<8)return;tD=``}if(!Q||Q===`pick`){let e=cD(wE),r=cD(t);n.x=et(n.x+e.x-r.x,d(Y)[0],d(Y)[2]),n.z=et(n.z+e.z-r.z,d(Y)[1],d(Y)[3]),CC(!1)}else if(Q===`measure`)gD(cD(t));else if(Q===`copy`){let e=Math.min(t.x,CE.x),n=Math.min(t.z,CE.z),r=document.getElementById(`selection`);r||(r=document.createElement(`div`),r.id=`selection`,_9.append(r)),r.style.cssText=`position:fixed;border:2px solid #66faff;background:#5fcaff22;left:`+e+`px;top:`+n+`px;width:`+Math.abs(t.x-CE.x)+`px;height:`+Math.abs(t.z-CE.z)+`px`}else if(Q===`edit`){let e=cD(wE),n=cD(t),r=Y.tool[0]===`R`&&!aD&&uS!==`erase`?1:Math.min(512,Math.ceil(I(e,n)/7.5));for(let t=1;t<=r;t++)gD(R(e,n,t/r))}wE=t}},g9.onpointerup=e=>{if(!SE.has(e.pointerId))return;if(iD&&yE&&(cancelAnimationFrame(bE),xE(),yE=void 0),SE.delete(e.pointerId),iD){SE.size||(iD=!1);return}let t=sE(e),n=cD(t),r=I(t,CE)<8;try{if(X.tick(dC()),!Q&&r&&Y.terrain===4&&Y.cam.h>4200){Y.cam.x=et(n.x,l[0],l[2]),Y.cam.z=et(n.z,l[1],l[3]),Y.cam.h=1850,CC(),nT();return}if(!Q&&r){let e=$;if($=lD(n),J.mark($?.b&&$.layer===-1?hD($,$.b,!0):$?[$]:[]),e?.k[0]===`H`&&$&&`WC`.includes($.k[0])){let t=X.trips.get(e.id)?.findIndex(e=>e.r.to===$)??-1,n=t6(Y,X,e,t);n?(J.mark([e,...n.parts,$]),_C(h9(n.length)+`m · `+G(`負荷`,`Peak`)+` `+Math.round(n.peak*100)+`%`)):_C(Y.pop[e.id]?X.net.get(e)?.some(e=>e.to===$)?G(`利用なし`,`No trips`):G(`未接続`,`Unlinked`):G(`空室`,`Vacant`))}if($?.k[0]===`T`){let e=$,{walk:t,neighbors:n}=o6(Y,X.index.grid,e);for(let n of t)J.dot(R(n,n.b,ut(n,e,pe(Y))[0]),!0);t.length||J.dot(L(e.x,e.z+9),!1);for(let{item:t,distance:r}of n){let n=J.screenPoint(e),i=J.screenPoint(t),a=Math.atan2(i.z-n.z,i.x-n.x);CS.push({x:n.x,z:n.z-24-CS.length*20,label:`→↘↓↙←↖↑↗`[(Math.round(a*4/Math.PI)+8)%8]+h9(r)+`m`})}for(let n of t){let t=J.screenPoint(R(n,n.b,ut(n,e,pe(Y))[0]));CS.push({...t,label:`👣`})}_C((t.length?`◉ `:`○ `)+e4(`R1`)+` `+t.length+`　`+n.map(({item:t,distance:n})=>{let r=J.screenPoint(e),i=J.screenPoint(t),a=Math.atan2(i.z-r.z,i.x-r.x);return`→↘↓↙←↖↑↗`[(Math.round(a*4/Math.PI)+8)%8]+h9(n)+`m`}).join(` `))}E9=!1}else if(Q===`pick`&&r){if(Y.terrain===4&&!m(n.x,n.z)||be(n,pe(Y))||lD(n)&&!lD(n)?.b){_C(G(`道か空地を選択`,`Choose a path or open land`));return}Q=``,uT({...n,yaw:Y.cam.yaw,h:1.7,pitch:7,fov:60})}else if(Q===`measure`)mD(``),J.mark([]);else if(Q===`copy`){let{plan:e,excluded:t}=_3(Y,TE,n,``);if(e.items.length){let n=prompt(G(`設計図名 · 除外 `,`Name · excluded `)+t,Y.name+` `+(x9.plans.length+1));n&&(e.name=n,x9.plans.push(e),iT())}else _C(G(`選択なし`,`Empty`))}else if(Q===`paste`){let e=v3(Y,x9.plans[lS],n,eS,oS);sx(Y,e,X.index.grid),h3(Y,e,!0,!0,X.index.grid),hS=e,J.mark(e.add)}else if(Q===`edit`){if(r&&tD&&eD&&eD.k===tD){let n=tD;tD=``,rD=m3(),ET(`tool:`+n),eD.b&&(nD={id:eD.stroke??eD.id,t:e.timeStamp,p:t});return}if(Y.tool[0]===`R`&&Y.tool!==`R8`&&!uS&&!aD&&nS!==`straight`&&(iS||!r)){let e=dD(n);if(nS===`grid`&&!p9){if(I(EE,e)<20)return;p9={a:EE,b:e},nD.id=0,nT(),_C(`② ↕ `+T3[m9].join(`×`)+`m`);return}nS===`curve`&&!rS&&I(EE,e)>=5&&(rS={a:EE,b:e,pin:R(EE,e,.5)}),iS&&rS&&!r&&(rS.pin=n),iS=!1,fD(n),hS=rD,nD.id=0;let t=oD;nT(),t&&_C(a4(Error(t)));return}if(r&&Y.tool[0]===`R`&&!uS&&!aD&&(rD=m3(),eD?.b&&!_9.querySelector(`[data-a="confirm"]`))){nD={id:eD.stroke??eD.id,t:e.timeStamp,p:t},_E(),I(wE,CE)>0&&J.mark([]);return}if(((!r||rD.add.length)&&Y.tool[0]===`R`||uS===`cut`)&&gD(n),_E(),eD&&r&&!aD&&!S9&&!uS&&!rD.add.length&&(eD.k[0]===Y.tool[0]||Y.tool[0]===`R`&&eD.b)?nD={id:eD.stroke??eD.id,t:e.timeStamp,p:t}:nD.id=0,S9&&!rD.add.length&&(rD=m3()),rD.remove.length&&rD.add.length&&!S9)h3(Y,rD,!1,!0,X.index.grid),hS=rD;else if(rD.add.length||rD.remove.length||rD.cuts.length){let e=S9;rT(rD),rD.cuts.length&&uS===`cut`&&_C(Y.cuts.includes(rD.cuts[0])?G(`切断`,`Disconnected`):G(`接続`,`Connected`)),e&&iT(),!e&&!uS&&rD.add.length&&(E2.tips=!1,yC())}else J.mark([]),oD===`frontage`&&!tS.length?_C(G(`先に道路を敷設`,`Build a road first`)):oD&&_C(a4(Error(oD)))}vC(),nT(),oD===`empty`&&document.querySelector(`.stock`)?.classList.add(`attention`)}catch(e){hS=m3(),J.mark([]),_C(a4(e)),nT(),e.message===`empty`&&document.querySelector(`.stock`)?.classList.add(`attention`)}},window.addEventListener(`pointercancel`,()=>{C9||pD()}),g9.onwheel=e=>{e.preventDefault();let t=Math.exp(e.deltaY*.001);C9?C9.fov=et(C9.fov*t,22,96):Y.cam.h=et(Y.cam.h*t,24,_t(d(Y))),CC(!1)},window.onresize=()=>{pD(),CC(),nT()};function _D(e){if(!document.hidden){if(!dT&&Z!==`home`&&x9.worlds.includes(Y)&&e-_S>500){let t=Y.peak;X.tick(dC()),tT(),!P&&t<1e7&&Y.peak>=1e7&&_C(G(`都市目標達成　人口1,000万人`,`City goal reached · 10 million people`)),_S=e}if(C9&&!Z&&y9.tick(C9)&&(ES=e,CC(!1)),pT&&(!P||Z||Q||$||w9)&&(pT=0,hT=``),!dT&&Z!==`home`&&(pT||!E2.idle||SE.size||e-ES<1200||e-eC>95)){let t=J.draw(e,Y.play,!!pT);if(pT&&e>pT){t&&mT++;let n=e-pT;n>=1e4?(hT=`Ø `+(1e3*mT/n).toFixed(1)+` FPS`,pT=0):hT=Math.ceil((1e4-n)/1e3)+` s`;let r=document.getElementById(`score`);r&&r.textContent!==hT&&(r.textContent=hT)}if(P&&(t&&vT++,e-yT>=1e3)){bT=vT?(1e3*vT/(e-yT)).toFixed(1):`–`;let t=document.getElementById(`fps`);t&&(t.textContent=bT===`–`?`FPS`:bT+` FPS`),yT=e,vT=0}eC=e}}requestAnimationFrame(_D)}(async function(){try{x9=await b9.load(),fS=!0,b9.fallback&&_C(G(`前世代を復元`,`Previous save restored`))}catch(e){pS=!0,_C(a4(e))}Y.cam={...Y.cam,x:-105,h:285},nT(),requestAnimationFrame(_D);function e(){x9.worlds.includes(Y)&&Z!==`home`&&!dT&&(X.tick(dC()),vC())}if(setInterval(()=>{if(!document.hidden&&Z!==`home`&&(e(),!dT&&x9.worlds.includes(Y))){X.refresh(!1);let e=document.querySelector(`.activity`);e&&(e.innerHTML=bw()),CC()}},3e4),document.addEventListener(`visibilitychange`,()=>{pD(),document.hidden?(pT&&(pT=0,hT=``,nT()),e()):(yT=performance.now(),vT=0,fC(),Ee(Y,dC()),e(),tT()),document.hidden||navigator.userActivation?.hasBeenActive?c4():n(E2.music)}),window.addEventListener(`pagehide`,()=>{n(!1),document.hidden||e()}),window.addEventListener(`pageshow`,e=>{e.persisted&&(Ee(Y,dC()),n(E2.music))}),location.protocol!==`file:`&&`serviceWorker`in navigator){let t=`po2.autoResume`;try{let e=sessionStorage.getItem(t);sessionStorage.removeItem(t);let n=x9.worlds.find(t=>t.id===e);n&&fS&&!pS&&TC(n)}catch{}e8(()=>!P&&!Q&&!C9&&!E9&&!nE&&!SE.size&&!yS&&!pS&&fS&&(!Z||Z===`home`),async()=>{e(),await vS},()=>{try{!Z&&x9.worlds.includes(Y)&&sessionStorage.setItem(t,Y.id)}catch{}})}})();