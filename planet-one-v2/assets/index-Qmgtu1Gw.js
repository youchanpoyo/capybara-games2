(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={version:`2.0-RC1`,catalog:{7:[{tier:1,width:70,depth:70,seats:20,price:800,height:12,out:1,workHours:3.6,shopHours:1.8,jobG:9,shopG:5,appeal:1},{tier:2,width:80,depth:110,seats:70,price:2850,height:21,out:.96667,workHours:3.95,shopHours:2.15,jobG:9.33333,shopG:5.33333,appeal:1.03},{tier:3,width:120,depth:120,seats:250,price:10330,height:38,out:.93333,workHours:4.3,shopHours:2.5,jobG:9.66667,shopG:5.66667,appeal:1.06},{tier:4,width:140,depth:180,seats:900,price:37800,height:68,out:.9,workHours:4.65,shopHours:2.85,jobG:10,shopG:6,appeal:1.09},{tier:5,width:180,depth:210,seats:3200,price:136530,height:121,out:.86667,workHours:5,shopHours:3.2,jobG:10.33333,shopG:6.33333,appeal:1.12},{tier:6,width:220,depth:250,seats:11500,price:498330,height:216,out:.83333,workHours:5.35,shopHours:3.55,jobG:10.66667,shopG:6.66667,appeal:1.15},{tier:7,width:280,depth:300,seats:42e3,price:1848e3,height:384,out:.8,workHours:5.7,shopHours:3.9,jobG:11,shopG:7,appeal:1.18}]},roads:[{id:0,name:`歩道`,width:5,kph:5,cap:40,Gm:1,terminal:0,access:`ground`,wait:0},{id:1,name:`浮遊路`,width:10,kph:20,cap:180,Gm:5,terminal:0,access:`ground`,wait:.025},{id:2,name:`幹線`,width:20,kph:45,cap:800,Gm:20,terminal:0,access:`ground`,wait:.055},{id:3,name:`高速`,width:35,kph:110,cap:3600,Gm:90,terminal:0,access:`bridge`,wait:.1},{id:4,name:`磁気鉄道`,width:12,kph:180,cap:15e3,Gm:180,terminal:65e3,access:`bridge`,wait:.12},{id:5,name:`掘削軌道`,width:10,kph:140,cap:11e3,Gm:240,terminal:8e4,access:`rock`,wait:.15},{id:6,name:`リニア`,width:14,kph:520,cap:45e3,Gm:620,terminal:45e4,access:`bridge`,wait:.2},{id:7,name:`転移`,width:0,kph:0,cap:2500,Gm:0,terminal:18e5,access:`pair`,wait:.03}],skills:[{id:`yield`,base:1550,growth:1.95,gain:.045,max:16},{id:`settle`,base:350,growth:1.85,gain:.14,max:14},{id:`work`,base:950,growth:1.92,gain:.06,max:16},{id:`shop`,base:850,growth:1.92,gain:.06,max:16},{id:`speed`,base:600,growth:1.9,gain:.12,max:12},{id:`capacity`,base:850,growth:1.9,gain:.17,max:14},{id:`turn`,base:650,growth:1.9,gain:.08,max:14}],seedCash:6e3,landG:1600,firstLandG:5,landStep:8,side:40,work:.09,shop:.14,baseShop:.42,fillHours:.65,special:{baseRatio:.6,growth:1.75,gain:.035,max:10},discount:{baseRatio:.08,growth:1.28,gain:.01,max:10},targetHours:24,knee:70,alpha:.32,factor:7.5,cost:{yield:[1550,3023,5894,11494,22412,43703,85220,166179,324048,631893,1232191,2402772,4685404,9136538,17816249,34741685],settle:[350,648,1198,2217,4100,7585,14032,25958,48023,88842,164356,304059,562509,0xfe100],work:[950,1824,3503,6724,12911,24788,47592,91377,175442,336849,646750,1241759,2384177,4577619,8789028,16874933],shop:[850,1632,3134,6017,11552,22179,42583,81758,156975,301391,578671,1111048,2133211,4095764,7863867,0xe66300],speed:[600,1140,2166,4116,7820,14857,28228,53633,101902,193613,367864,698942],capacity:[850,1615,3069,5831,11078,21047,39989,75980,144361,274285,521141,990168,1881318,3574504],turn:[650,1235,2347,4459,8471,16095,30580,58102,110394,209748,398520,757187,1438655,2733444],S1:[480,840,1470,2573,4502,7879,13787,24128,42223,73890],D1:[64,82,105,135,172,220,282,361,462,591],S2:[1710,2993,5237,9165,16038,28067,49117,85954,150419,263232],D2:[228,292,374,479,613,784,1003,1284,1643,2103],S3:[6198,10847,18982,33218,58131,101729,178025,311543,545201,954101],D3:[827,1058,1354,1734,2219,2840,3635,4653,5955,7623],S4:[22680,39690,69458,121551,212714,372249,651436,1140012,1995021,3491287],D4:[3024,3871,4955,6342,8118,10391,13300,17024,21791,27892],S5:[81918,143357,250874,439030,768302,1344528,2352923,4117615,7205826,0xc06a93],D5:[10923,13981,17896,22906,29320,37530,48038,61488,78705,100742],S6:[298998,523247,915682,1602443,2804275,4907480,8588090,0xe553a6,26301025,46026794],D6:[39867,51029,65318,83606,107016,136980,175335,224428,287268,367703],S7:[1108800,1940400,3395700,5942475,0x9eae64,18198830,31847952,55733916,97534353,0xa2c72be],D7:[147840,189236,242222,310043,396855,507975,650208,832266,1065300,1363584]}},t=[800,3600,22e3,15e4,11e5,84e5,64e6],n=[25,40,65,100,165,270,420],r=[1,5,24,125,320,400,1250,0],i=[0,0,0,0,12e4,16e4,12e5,48e5],a=[[100,7200],[1e3,66e3],[1e4,6e5],[1e5,55e5]],o=.4,s=1.071409143549846,c={yield:[6e3,2.15,16],settle:[900,2.05,14],work:[3200,2.05,16],shop:[2e3,2.05,16],speed:[900,2.25,12],capacity:[1500,2.15,14],turn:[1800,2.15,14],link:[1600,2.45,10],train:[72e3,2.1,10],workshop:[30,1.29,10],local:[1200,2.4,10],relay:[18e3,2.25,10],duet:[24e3,2.3,10]};for(let[n,r]of t.entries()){let t=n+1;c[`S`+t]=[r*.8,1.7,e.special.max],c[`A`+t]=[r*.6,1.65,e.special.max],c[`P`+t]=[r*.2,1.12,e.special.max],c[`I`+t]=[r*.15,1.4,e.special.max]}var l=Object.fromEntries(Object.entries(c).map(([e,[t,n,r]])=>[e,Array.from({length:r},(e,r)=>Math.round(t*n**r))])),u=[1,2,3,15,60,80,200,0],d=[800,4e3,26e3,165e3,98e4,65e5,26e6],f=[0,0,0,0,85e3,11e4,82e4,36e5],p=Object.fromEntries(Object.entries(l).map(([e,n])=>{let r=Number(e[1])-1,i=Number.isInteger(r)?d[r]/t[r]:{workshop:8,train:.75,speed:1.4,capacity:1.2,turn:1.2,shop:1.25,settle:1.3}[e]??1;return[e,n.map(e=>Math.round(e*i))]})),m=e.roads.map((e,t)=>({...e,Gm:r[t],terminal:i[t]})),h=e.catalog[7].map((e,n)=>({...e,price:t[n]}));function g(e,t){let n=x(t).seats;return n+Math.round(n*(e.lv[`A`+t[1]]||0)/20)}function _(t){let n=0n;for(let r=1;r<=7;r++){let i=`D`+r;if(Object.hasOwn(t.lv,i)){for(let r of e.cost[i].slice(0,t.lv[i]))n+=BigInt(r);delete t.lv[i]}}let r=BigInt(t.spent);return n>r&&(n=r),t.spent=String(r-n),t.cash=String(BigInt(t.cash)+n),n}var v=!1;function y(t,n=20){v=t,m[0].width=t?n:e.roads[0].width}var b=e=>e.slice(1)-1,x=e=>h[b(e)],S=e=>m[b(e)],C=e=>Math.round(e/2.5)*2.5,w=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),T=(e,t)=>({x:e,z:t}),E=(e,t,n)=>T(e.x+(t.x-e.x)*n,e.z+(t.z-e.z)*n),D=[1,2,2,4,2,.25,2,0],O=e=>b(e)<4?3:6;function k(e){if(e.parcel&&e.k[0]!==`T`){let t=40*(e.k[0]===`R`?D[b(e.k)]:O(e.k));return[t,t]}let[t,n]=e.k[0]==`R`?[S(e.k).width,S(e.k).width]:e.k[0]==`T`?[15,15]:[x(e.k).width,x(e.k).depth];return e.r%2?[n,t]:[t,n]}var A=e=>{let t=Math.sin(e*391.77)*87123.456;return t-Math.floor(t)};function j(e){return e.k[0]==`T`?10:x(e.k).height*(1+(A(e.seed)-.5)*[.1,.1,.16,.2,.24,.3,.3][b(e.k)])}function M(e){return e<0&&(e=-e-2),T(440+A(e)*180,-580-A(e+1)*100)}function N(e,t){let n=e+A(t+267)*6.28;return Math.min(.985,.832+.081*Math.sin(3*n+.32)+.057*Math.cos(5*n-.54)+.038*Math.sin(8*n+.48)+.022*Math.sin(17*n)+.013*Math.cos(29*n)+.008*Math.sin(58*n))}var P=e=>e.terrain===3?-3000002-e.seed:e.terrain===2?-e.seed-2:e.seed,ee=[[-570,495,286,43,19],[-97,585,114,37,14],[410,565,222,52,23],[905,1180,235,53,26],[1450,1080,135,36,18],[-1500,795,176,59,21]],te=new Map;function ne(e){if(e>-3000002)return ee;let t=te.get(e);if(t)return t;t=[];for(let n=0;n<5;n++){let r=A(e+n)*6.28;for(let e=-5;e<=5;e++){if(e===n-2)continue;let i=18+8*Math.cos(e+r),a=Math.sin(r+e*.6)*114,o=[e*129,-1700+a,1760+a,e*152+340,e*184-480][n],s=[670+a,e*154-610,e*140-950,-1580+a,1860+a][n];t.push([o,s,n===1||n===2?66:105,n===1||n===2?110:66,i])}}return te.size>=10&&te.clear(),te.set(e,t),t}function re(e,t){if(t<=-3000002){let n=A(t)*6.28,r=t%2==0?1:-1,i=r===1?M(t).z:-4800,a=Math.max(0,Math.min(1,(e-i)/410)),o=r*Math.max(550,950+Math.sin(e*.0031+n)*255+105*Math.sin(e*.007+n)+120*Math.sin(e*.001))*a+M(t).x*(1-a),s=(74+22*Math.sin(e*.008+n)+13*Math.cos(e*.014))*Math.max(0,Math.min(1,(e-i)/90,(4800-e)/120));return[o-s,o+s]}let n=t%2==0,r=n?M(t).z:-520,i=Math.max(0,Math.min(1,(e-r)/360)),a=n?M(t).x+720*i*i*(3-2*i)+95*Math.sin((e+300)*.006):-1230+115*Math.sin(e*.005+t)+48*Math.sin(e*.011),o=(48+14*Math.sin(e*.013+t)+7*Math.sin(e*.026))*Math.sqrt(Math.max(0,Math.min(1,(e-r)/105,(1890-e)/120)));return[a-o,a+o]}var ie=NaN,ae=new Map;function F(e,t){if(e!==ie){ie=e,ae.clear();for(let t of ne(e)){let[e,n,r,i]=t;for(let a=Math.floor((e-r)/240);a<=Math.floor((e+r)/240);a++)for(let e=Math.floor((n-i)/240);e<=Math.floor((n+i)/240);e++){let n=a*1e5+e;ae.has(n)||ae.set(n,[]),ae.get(n).push(t)}}}return ae.get(Math.floor(t.x/240)*1e5+Math.floor(t.z/240))??[]}function I(e,t){if(t<=-3000002&&Math.abs(e.x)<290&&Math.abs(e.z)<245)return 0;let n=M(t);if(t<0){if(e.x>n.x-295&&e.x<n.x+295&&Math.abs(e.z-n.z)<320){let r=(e.x-n.x)/295,i=(e.z-n.z)/320;if(Math.hypot(r,i)<N(Math.atan2(i,r),t))return 1}if(Math.abs(e.x+780)<220&&Math.hypot(e.x+780,e.z+620+A(t)*130)<220)return 2;if(t<=-3000002?Math.abs(e.x)>295&&Math.abs(e.x)<1650:(t%2==0?e.x>200:e.x<-1020)&&e.z<1890){let[n,r]=re(e.z,t);if(e.x>n&&e.x<r)return 1}for(let[n,r,i,a]of F(t,e))if(Math.abs(e.z-r)<a&&((e.x-n)/i)**2+((e.z-r)/a)**2<1)return 2;return 0}return Math.hypot((e.x-n.x)/295,(e.z-n.z)/320)<1?1:Math.hypot(e.x+780,e.z+620+A(t)*130)<220?2:0}function L(e=`Vesper`,t=7,n=0){return se(e,t,n,!1)}function oe(e=`Vesper`,t=7,n=0){return se(e,t,n,!0)}function se(t,n,r,i){let a=[];function o(e,t,r,i){let o=a.length+1;a.push({k:e,x:t,z:r,id:o,r:0,seed:n+o,...i?{b:i,mm:w(T(t,r),i)*1e3,layer:0}:{}})}if(i){let e=72.5+m[0].width/2;o(`H1`,e,0),o(`H1`,-e,0),o(`W1`,0,-e),o(`C1`,0,e);let t=37.5;o(`R1`,-37.5,t,T(t,t)),o(`R1`,t,t,T(t,-37.5)),o(`R1`,t,-37.5,T(-37.5,-37.5)),o(`R1`,-37.5,-37.5,T(-37.5,t))}else{let e=-35-m[0].width/2;o(`H1`,-105,e),o(`H1`,35,e),o(`W1`,-35,e),o(`C1`,105,e),o(`R1`,-210,0,T(210,0))}return{name:t,id:crypto.randomUUID(),seed:n,terrain:1,last:r,play:!0,cash:String(e.seedCash),earned:`0`,spent:`0`,frac:0,age:0,peak:40,high:0,milestones:{},bounds:[-2e3,-2e3,2e3,2e3],next:a.length+1,items:a,cuts:[],stock:{R1:i?1e5:5e5},lv:{},pop:{1:20,2:20},waiting:0,views:[{name:`Hello, World.`,time:r,x:i?37.5:0,z:i?37.5:0,h:1.7,yaw:0,pitch:8,fov:64}],cam:{x:0,z:0,h:330,yaw:32,pitch:39,fov:55},tool:`H1`}}function ce(e,t,n){let r=L(e,t,n);r.terrain=3,r.urban=!0,r.bounds=[-400,-400,400,400],r.estate={base:[...r.bounds],extra:[]},r.cam.h=485,r.views.push({name:`First Avenue`,time:n,x:-326,z:18,yaw:78,pitch:5,h:7,fov:62});for(let e of r.items)e.parcel=!0,e.b?Object.assign(e,{k:`R3`,x:-360,b:T(360,0),mm:72e4}):(e.x=e.x/35*60,e.z=-100);return r.items[0].look=17,r.items[1].look=18,r.stock={R1:48e4,R3:48e4},r}var le=1e7;function ue(e,t){e.last=Math.max(e.last,t-3e4)}var de=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function fe(e,t){let n=t.b,r=n.x-t.x,i=n.z-t.z;return de(((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i))}function pe(e,t){let[n,r]=k(t);return t.b?w(e,E(t,t.b,fe(e,t)))-n/2:Math.hypot(Math.max(0,Math.abs(e.x-t.x)-n/2),Math.max(0,Math.abs(e.z-t.z)-r/2))}function me(e,[t,n,r,i]){let a=0,o=1;for(let[s,c,l,u]of[[e.x,e.b.x,t,r],[e.z,e.b.z,n,i]]){if(s===c){if(s<l||s>u)return;continue}let e=(l-s)/(c-s),t=(u-s)/(c-s);a=Math.max(a,Math.min(e,t)),o=Math.min(o,Math.max(e,t))}if(a<=o)return[a,o]}function he(e,t){let[n,r]=k(t),[i]=k(e),a=n/2,o=r/2,s=[T(t.x-a,t.z-o),T(t.x+a,t.z-o),T(t.x-a,t.z+o),T(t.x+a,t.z+o)];return{u:fe(t,e),g:me(e,[t.x-a+1e-4,t.z-o+1e-4,t.x+a-1e-4,t.z+o-1e-4])?-1:Math.min(pe(e,t),pe(e.b,t),...s.map(t=>w(t,E(e,e.b,fe(t,e)))))-i/2}}function ge(e,t){let n=e.b.x-e.x,r=e.b.z-e.z,i=t.b.x-t.x,a=t.b.z-t.z,o=n*a-i*r,s=t.x-e.x,c=t.z-e.z;if(!o)return;let l=(s*a-c*i)/o,u=(s*r-c*n)/o;if(l>=0&&l<=1&&u>=0&&u<=1)return[l,u]}var _e=(e,t)=>Math.min(e,t)+`/`+Math.max(e,t);function ve(e,t=0){let[n,r]=k(e),i=e.b||e;return[Math.min(e.x,i.x)-n/2-t,Math.min(e.z,i.z)-r/2-t,Math.max(e.x,i.x)+n/2+t,Math.max(e.z,i.z)+r/2+t]}var ye=class{base;excluded;cells=new Map;constructor(e=[],t,n){this.base=t,this.excluded=n,e.forEach(e=>this.add(e))}keys([e,t,n,r]){let i=[];for(let a=Math.floor(e/128);a<=Math.floor(n/128);a++)for(let e=Math.floor(t/128);e<=Math.floor(r/128);e++)i.push(a*65536+e);return i}covered(e,t=0){if(!e.b||w(e,e.b)<500)return this.keys(ve(e,t));let n=new Set,r=e.k===`R8`?1:Math.ceil(w(e,e.b)/128);for(let i=0;i<=r;i++){let a=E(e,e.b,i/r),o=e.k===`R8`?a:E(e,e.b,Math.min(1,(i+1)/r));for(let r of this.keys(ve({...e,...a,b:o},t)))n.add(r)}return n}add(e){for(let t of this.covered(e)){let n=this.cells.get(t);n||this.cells.set(t,n=[]),n.push(e)}}remove(e){for(let t of this.covered(e)){let n=this.cells.get(t);if(!n)continue;let r=n.indexOf(e);r>=0&&n.splice(r,1),n.length||this.cells.delete(t)}}visible(e,t,n){if(t>6e3||n.length<1024)return n;let r=new Set;for(let n of this.keys([e.x-t,e.z-t,e.x+t,e.z+t]))for(let e of this.cells.get(n)||[])r.add(e);return Array.from(r)}around(e){let t=this.base?.around(e)??new Set;if(this.excluded?.size)for(let e of t)this.excluded.has(e.id)&&t.delete(e);for(let n of this.covered(e,3))this.cells.get(n)?.forEach(e=>t.add(e));return t}};function be(e,t,n){if(!e.layer||!e.b)return 0;if(e.mm===Math.round(w(e,e.b)*1e3))return e.layer;let r=I(E(e,e.b,t),n);return r===1?1:r===2?-1:0}function R(e,t,n){if(!e.b){if(!t.b)return;let r=R(t,e,n);return r&&[r[1],r[0]]}let r=b(e.k);if(!t.b){if(r>=4&&(t.k[0]!==`T`||b(t.k)!==r))return;let{g:i,u:a}=he(e,t);if(i>2.50001)return;if(r===7){let n=a<.5?0:1;return w(e,e.b)<12800||w(t,n?e.b:e)>8?void 0:[n,0]}if(be(e,a,n))return;if(t.k[0]!==`T`&&i>0&&(a===0||a===1)){let[n,r]=k(t),i=a?e.b:e;if(Math.abs(i.x-t.x)>n/2&&Math.abs(i.z-t.z)>r/2)return}return[a,0]}let i=b(t.k);if(r===7||i===7||(r>=4||i>=4)&&r!==i)return;if(e.curve&&t.curve&&e.stroke!==void 0&&e.stroke===t.stroke)return w(e.b,t)<.001?[1,0]:w(e,t.b)<.001?[0,1]:void 0;let a=ge(e,t);if(!a){let n=(k(e)[0]+k(t)[0])/2+1e-6;for(let r of[0,1]){let i=r?e.b:e,o=r?t.b:t;for(let[s,c]of[[r,fe(i,t)],[fe(o,e),r]]){let r=w(E(e,e.b,s),E(t,t.b,c));r<n&&(n=r,a=[s,c])}}}if(!a)return;let[o,s]=a;if(!(be(e,o,n)!==be(t,s,n)&&(o!==0&&o!==1||s!==0&&s!==1||w(o?e.b:e,s?t.b:t)>.01)))return[o,s]}function xe(e,t=new ye(e.items)){let n=Se(e,t);for(;;){let e=n.next();if(e.done)return e.value}}function*Se(e,t){let n=new Set(e.cuts),r=new Map,i=[],a=new Map,o=new Map,s=()=>i.push([])-1;function c(e,t){let n=r.get(e);n||r.set(e,n=[]);let i=n.find(e=>Math.abs(e[0]-t)<1e-7);if(i)return i[1];let a=s();return n.push([t,a]),a}function l(e,t,n=0,r=0,a=-1,o=0,s=1){e!=t&&(i[e].push({a:e,b:t,id:n,l:r,k:a,from:o,to:s}),i[t].push({a:t,b:e,id:n,l:r,k:a,from:s,to:o}))}let u=new Map;for(let r of e.items)if(r.b){b(r.k);for(let i of t.around(r)){if(r===i||n.has(_e(r.id,i.id))||i.b&&i.id<r.id)continue;let t=R(r,i,P(e));if(!t)continue;let[d,f]=t;if(i.b)l(c(r,d),c(i,f));else{let e=c(r,d);if(i.k[0]==`T`)u.has(i)||u.set(i,s()),l(e,u.get(i));else if(i.k[0]==`H`){let t=a.get(i)||[];t.push(e),a.set(i,t)}else{let t=o.get(e)||[];t.push(i),o.set(e,t)}}}}for(let[e,t]of r){t.sort((e,t)=>e[0]-t[0]);for(let n=1;n<t.length;n++)l(t[n-1][1],t[n][1],e.id,(t[n][0]-t[n-1][0])*w(e,e.b),b(e.k),t[n-1][0],t[n][0])}let d=new Map,f=0;for(let[t,n]of a){f++%128==0&&(yield(f-1)/a.size);let r=[];for(let a of new Set(n)){let n=new Set;for(let s=0;s<(x(t.k).seats*.23>40?2:1);s++){let c=r.length,l=[a].map(e=>({n:e,t:0,cost:0,path:[],k:-1})),u=new Set,d=new Set,f=0,p=0;for(;l.length;){l.sort((e,t)=>t.cost-e.cost);let{n:t,t:a,cost:c,path:m,k:h}=l.pop();if(!u.has(t)){u.add(t);for(let e of o.get(t)||[])d.has(e)||(d.add(e),r.push({to:e,edges:m,free:a}),e.k[0]==`W`?f++:p++);if(f>=8&&p>=8)break;for(let r of i[t])if(!u.has(r.b)){let t=S(`R`+(r.k+1)),i=t?(t.kph?r.l/t.kph/1e3:0)+(h===r.k?0:t.wait/(h<0?1:1+(e.lv.relay||0)*.1)):0;l.push({n:r.b,t:a+i,cost:c+i*(s&&n.has(Ce(r))?6:1),path:t?[...m,r]:m,k:t?r.k:h})}}}if(s||x(t.k).seats*.23<=40)break;for(let e of r.slice(c))for(let t of e.edges)n.add(Ce(t));if(!n.size)break}}r.sort((e,t)=>e.free-t.free),r.length&&d.set(t,r.filter((e,t)=>!r.slice(0,t).some(t=>t.to===e.to&&(e.free>t.free*3||e.edges.length===t.edges.length&&e.edges.every((e,n)=>Ce(t.edges[n])===Ce(e))))))}return d}var Ce=e=>e.key??=e.id+`@`+_e(e.a,e.b),z=class{grid;routes;totals={};ids;count(e,t){this.totals[e.k]=(this.totals[e.k]||0)+t*(e.mm||1)}constructor(e,t){this.grid=t?.grid??new ye(e.items);for(let t of e.items)this.count(t,1);this.routes=t?.routes??xe(e,this.grid),this.ids=new Map(e.items.map(e=>[e.id,e]))}patch(e,t,n){for(let e of t.remove){let t=this.ids.get(e.id);this.count(t,-1),this.grid.remove(t),this.routes.delete(t),this.ids.delete(e.id)}for(let e of t.add)this.count(e,1),this.grid.add(e),this.ids.set(e.id,e);let r=[...t.remove,...t.add,...n];for(let e of t.cuts)for(let t of e.split(`/`)){let e=this.ids.get(+t);e&&r.push(e)}let i=this.connected(r),a=e.items.filter(e=>i.has(e)),o=xe({...e,items:a});for(let e of a)this.routes.delete(e);for(let[e,t]of o)this.routes.set(e,t);return{seen:i,patch:o}}connected(e){let t=e.slice(),n=new Set(t);for(;t.length;){let e=t.pop(),[r,i,a,o]=ve(e,3);for(let s of this.grid.around(e)){if(n.has(s))continue;let[e,c,l,u]=ve(s);e>a||c>o||l<r||u<i||(n.add(s),t.push(s))}}return n}};function we(e,t,n,r,i){if(n===`R8`)return e;let a=e,o=r+1e-5;for(let s of t.keys([e.x-r-18,e.z-r-18,e.x+r+18,e.z+r+18]))for(let c of t.cells.get(s)||[]){if(!c.b||c.k===`R8`||c.k!==n&&(b(n)>=4||b(c.k)>=4))continue;let t=[c,c.b,E(c,c.b,fe(e,c))];for(let n of t){let t=Math.round(n.x/2.5)*2.5,s=Math.round(n.z/2.5)*2.5;if(i&&((t-i.x)*(e.z-i.z)!==(s-i.z)*(e.x-i.x)||w(i,{x:t,z:s})<2.5))continue;let l=w(e,{x:t,z:s}),u=(n===c||n===c.b)&&l<=r?l-r-.1:l;u<o&&(o=u,a=T(t,s))}}return a}var Te=3200,Ee=e=>Math.min(2e6,Math.max(7200,e[2]-e[0],e[3]-e[1])*1.5),et=(e,t)=>de((e+95)*Math.exp(t/174)-95,1,Te),tt=(e,t)=>Math.atan2(t.z-e.z,t.x-e.x),nt=class{axis;start;centre;radius;lastAngle;radians=0;constructor(e,t,n){this.start={...n},this.centre=E(e,t,.5),this.radius=Math.max(1,w(e,t)),this.lastAngle=tt(e,t)}apply(e,t,n,r,i,a,o,s){let c=Math.max(1,w(e,t)),l=E(e,t,.5),u=l.x-this.centre.x,d=l.z-this.centre.z,f=tt(e,t),p=f-this.lastAngle;if(this.radians+=Math.atan2(Math.sin(p),Math.cos(p)),this.lastAngle=f,!this.axis){let e=Math.abs(c-this.radius),t=i?0:Math.abs(this.radians)*Math.min(210,this.radius),n=i?Math.hypot(u,d):Math.abs(d);if(Math.max(e,t,n)<9)return!1;this.axis=e>=t&&e>=n?`zoom`:t>=n?`turn`:i?`pan`:`tilt`}let m=this.start;switch(this.axis){case`zoom`:r?n.fov=de(m.fov*this.radius/c,22,96):n.h=de(m.h*this.radius/c,24,Ee(o));break;case`turn`:n.yaw=m.yaw-this.radians*180/Math.PI;break;case`tilt`:{let e=a?-d:d;r?n.h=et(m.h,e):n.pitch=de(m.pitch-e*.34,2,90);break}case`pan`:{let e=s(this.centre),t=s(l);n.x=de(m.x+e.x-t.x,o[0],o[2]),n.z=de(m.z+e.z-t.z,o[1],o[3])}}return!0}};function rt(e,t,n,r,i){n&&(e.h=et(e.h,n*r*240));let a=e.yaw*Math.PI/180,o=Math.sin(a),s=Math.cos(a),c=Math.min(2100,130+e.h*1.9)*r;e.x=de(e.x+(t.x*s-t.z*o)*c,i[0],i[2]),e.z=de(e.z+(t.x*o+t.z*s)*c,i[1],i[3])}var it=()=>Math.max(innerWidth,innerHeight),at=()=>Math.min(innerWidth,innerHeight),ot=(e,t)=>innerWidth<innerHeight?{x:t,z:innerWidth-e}:{x:e,z:t},st=1e3,ct=1001,lt=1002,ut=1003,dt=1004,ft=1005,pt=1006,mt=1007,ht=1008,gt=1009,_t=1010,vt=1011,yt=1012,bt=1013,xt=1014,St=1015,Ct=1016,wt=1017,Tt=1018,Et=1020,en=35902,tn=35899,nn=1021,rn=1022,an=1023,on=1026,sn=1027,cn=1028,ln=1029,un=1030,dn=1031,fn=1033,pn=33776,mn=33777,hn=33778,gn=33779,_n=35840,vn=35841,yn=35842,bn=35843,xn=36196,Sn=37492,Cn=37496,wn=37488,Tn=37489,En=37490,er=37491,tr=37808,nr=37809,rr=37810,ir=37811,ar=37812,or=37813,sr=37814,cr=37815,lr=37816,ur=37817,dr=37818,fr=37819,pr=37820,mr=37821,hr=36492,gr=36494,_r=36495,vr=36283,yr=36284,br=36285,xr=36286,Sr=2300,Cr=2301,wr=2302,Tr=2303,Er=2400,ei=2401,ti=2402,ni=3200,ri=`srgb`,ii=`srgb-linear`,ai=`linear`,oi=`srgb`,si=7680,ci=35044,li=2e3;function ui(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function di(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function fi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function pi(){let e=fi(`canvas`);return e.style.display=`block`,e}var mi={};function hi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function gi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=gi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=gi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _i(...e){let t=e.join(` `);t in mi||(mi[t]=!0,B(...e))}function vi(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var yi={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Si=Math.PI/180,Ci=180/Math.PI;function wi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xi[e&255]+xi[e>>8&255]+xi[e>>16&255]+xi[e>>24&255]+`-`+xi[t&255]+xi[t>>8&255]+`-`+xi[t>>16&15|64]+xi[t>>24&255]+`-`+xi[n&63|128]+xi[n>>8&255]+`-`+xi[n>>16&255]+xi[n>>24&255]+xi[r&255]+xi[r>>8&255]+xi[r>>16&255]+xi[r>>24&255]).toLowerCase()}function Ti(e,t,n){return Math.max(t,Math.min(n,e))}function Ei(e,t){return(e%t+t)%t}function ea(e,t,n){return(1-n)*e+n*t}function ta(e){return 2**Math.floor(Math.log2(e))}function na(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ra(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=na(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ia(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=na(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var aa=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ti(this.x,e.x,t.x),this.y=Ti(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ti(this.x,e,t),this.y=Ti(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ti(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ti(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ti(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ca.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ca.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ti(this.x,e.x,t.x),this.y=Ti(this.y,e.y,t.y),this.z=Ti(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ti(this.x,e,t),this.y=Ti(this.y,e,t),this.z=Ti(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ti(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sa.copy(this).projectOnVector(e),this.sub(sa)}reflect(e){return this.sub(sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ti(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sa=new H,ca=new oa,la=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _i(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ua.makeScale(e,t)),this}rotate(e){return _i(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ua.makeRotation(-e)),this}translate(e,t){return _i(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ua=new la,da=new la().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fa=new la().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),pa=function(){let e={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ma(e.r),e.g=ma(e.g),e.b=ma(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ha(e.r),e.g=ha(e.g),e.b=ha(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ai:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ii]:{primaries:t,whitePoint:r,transfer:ai,toXYZ:da,fromXYZ:fa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:r,transfer:oi,toXYZ:da,fromXYZ:fa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),e}();function ma(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ha(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ga,_a=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ga===void 0&&(ga=fi(`canvas`)),ga.width=e.width,ga.height=e.height;let t=ga.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ga}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=fi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ma(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ma(t[e]/255)*255):t[e]=ma(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},va=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:va++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ba(r[t].image)):e.push(ba(r[t]))}else e=ba(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ba(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_a.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var xa=0,Sa=new H,Ca=class e extends bi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ct,i=ct,a=pt,o=ht,s=an,c=gt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xa++}),this.uuid=wi(),this.name=``,this.source=new ya(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new aa(0,0),this.repeat=new aa(1,1),this.center=new aa(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new la,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case st:e.x-=Math.floor(e.x);break;case ct:e.x=e.x<0?0:1;break;case lt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case st:e.y-=Math.floor(e.y);break;case ct:e.y=e.y<0?0:1;break;case lt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ca.DEFAULT_IMAGE=null,Ca.DEFAULT_MAPPING=300,Ca.DEFAULT_ANISOTROPY=1;var wa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ti(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ti(this.x,e.x,t.x),this.y=Ti(this.y,e.y,t.y),this.z=Ti(this.z,e.z,t.z),this.w=Ti(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ti(this.x,e,t),this.y=Ti(this.y,e,t),this.z=Ti(this.z,e,t),this.w=Ti(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ti(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wa(0,0,e,t),this.scissorTest=!1,this.viewport=new wa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ca({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ea=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends Ca{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ut,this.minFilter=ut,this.wrapR=ct,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},to=class extends Ca{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ut,this.minFilter=ut,this.wrapR=ct,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},no=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),i=1/ro.setFromMatrixColumn(e,1).length(),a=1/ro.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ao,e,oo)}lookAt(e,t,n){let r=this.elements;return lo.subVectors(e,t),lo.lengthSq()===0&&(lo.z=1),lo.normalize(),so.crossVectors(n,lo),so.lengthSq()===0&&(Math.abs(n.z)===1?lo.x+=1e-4:lo.z+=1e-4,lo.normalize(),so.crossVectors(n,lo)),so.normalize(),co.crossVectors(lo,so),r[0]=so.x,r[4]=co.x,r[8]=lo.x,r[1]=so.y,r[5]=co.y,r[9]=lo.y,r[2]=so.z,r[6]=co.z,r[10]=lo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ro.set(r[0],r[1],r[2]).length(),o=ro.set(r[4],r[5],r[6]).length(),s=ro.set(r[8],r[9],r[10]).length();i<0&&(a=-a),io.copy(this);let c=1/a,l=1/o,u=1/s;return io.elements[0]*=c,io.elements[1]*=c,io.elements[2]*=c,io.elements[4]*=l,io.elements[5]*=l,io.elements[6]*=l,io.elements[8]*=u,io.elements[9]*=u,io.elements[10]*=u,t.setFromRotationMatrix(io),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=li,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=li,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ro=new H,io=new no,ao=new H(0,0,0),oo=new H(1,1,1),so=new H,co=new H,lo=new H,uo=new no,fo=new oa,po=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ti(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ti(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ti(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ti(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ti(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fo.setFromEuler(this),this.setFromQuaternion(fo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};po.DEFAULT_ORDER=`XYZ`;var mo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ho=0,go=new H,_o=new oa,vo=new no,yo=new H,bo=new H,xo=new H,So=new oa,Co=new H(1,0,0),wo=new H(0,1,0),To=new H(0,0,1),Eo={type:`added`},es={type:`removed`},ts={type:`childadded`,child:null},ns={type:`childremoved`,child:null},rs=!0,is=!0,as=class e extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=wi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new po,r=new oa,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new no},normalMatrix:{value:new la}}),this.matrix=new no,this.matrixWorld=new no,this.matrixAutoUpdate=rs,this.matrixWorldAutoUpdate=is,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(Co,e)}rotateY(e){return this.rotateOnAxis(wo,e)}rotateZ(e){return this.rotateOnAxis(To,e)}translateOnAxis(e,t){return go.copy(e).applyQuaternion(this.quaternion),this.position.add(go.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Co,e)}translateY(e){return this.translateOnAxis(wo,e)}translateZ(e){return this.translateOnAxis(To,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vo.lookAt(bo,yo,this.up):vo.lookAt(yo,bo,this.up),this.quaternion.setFromRotationMatrix(vo),r&&(vo.extractRotation(r.matrixWorld),_o.setFromRotationMatrix(vo),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eo),ts.child=e,this.dispatchEvent(ts),ts.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(es),ns.child=e,this.dispatchEvent(ns),ns.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vo.multiply(e.parent.matrixWorld)),e.applyMatrix4(vo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eo),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,xo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,So,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rs}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rs=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),is}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),is=e}};as.DEFAULT_UP=new H(0,1,0);var os=class extends as{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ss={type:`move`},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ss)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new os;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ls={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},us={h:0,s:0,l:0},ds={h:0,s:0,l:0};function fs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ps=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pa.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pa.workingColorSpace){return this.r=e,this.g=t,this.b=n,pa.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pa.workingColorSpace){if(e=Ei(e,1),t=Ti(t,0,1),n=Ti(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fs(i,r,e+1/3),this.g=fs(i,r,e),this.b=fs(i,r,e-1/3)}return pa.colorSpaceToWorking(this,r),this}setStyle(e,t=ri){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){let n=ls[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return pa.workingToColorSpace(ms.copy(this),e),Math.round(Ti(ms.r*255,0,255))*65536+Math.round(Ti(ms.g*255,0,255))*256+Math.round(Ti(ms.b*255,0,255))}getHexString(e=ri){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pa.workingColorSpace){pa.workingToColorSpace(ms.copy(this),t);let n=ms.r,r=ms.g,i=ms.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=pa.workingColorSpace){return pa.workingToColorSpace(ms.copy(this),t),e.r=ms.r,e.g=ms.g,e.b=ms.b,e}getStyle(e=ri){pa.workingToColorSpace(ms.copy(this),e);let t=ms.r,n=ms.g,r=ms.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(ds),us.s===0&&(us.h=ds.h),ds.s===0&&(ds.h=us.h);let n=ea(us.h,ds.h,t),r=ea(us.s,ds.s,t),i=ea(us.l,ds.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ms=new ps;ps.NAMES=ls;var hs=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new ps(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},gs=class extends as{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new po,this.environmentIntensity=1,this.environmentRotation=new po,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_s=new H,vs=new H,ys=new H,bs=new H,xs=new H,Ss=new H,Cs=new H,ws=new H,Ts=new H,Es=new H,ec=new wa,tc=new wa,nc=new wa,rc=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_s.subVectors(e,t),r.cross(_s);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_s.subVectors(r,t),vs.subVectors(n,t),ys.subVectors(e,t);let a=_s.dot(_s),o=_s.dot(vs),s=_s.dot(ys),c=vs.dot(vs),l=vs.dot(ys),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bs)!==null&&bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bs.x),s.addScaledVector(a,bs.y),s.addScaledVector(o,bs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ec.setScalar(0),tc.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,n),nc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ec,i.x),a.addScaledVector(tc,i.y),a.addScaledVector(nc,i.z),a}static isFrontFacing(e,t,n,r){return _s.subVectors(n,t),vs.subVectors(e,t),_s.cross(vs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _s.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),_s.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xs.subVectors(r,n),Ss.subVectors(i,n),ws.subVectors(e,n);let s=xs.dot(ws),c=Ss.dot(ws);if(s<=0&&c<=0)return t.copy(n);Ts.subVectors(e,r);let l=xs.dot(Ts),u=Ss.dot(Ts);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xs,a);Es.subVectors(e,i);let f=xs.dot(Es),p=Ss.dot(Es);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ss,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ic=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oc):oc.fromBufferAttribute(r,t),oc.applyMatrix4(e.matrixWorld),this.expandByPoint(oc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oc),oc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mc),hc.subVectors(this.max,mc),cc.subVectors(e.a,mc),lc.subVectors(e.b,mc),uc.subVectors(e.c,mc),!yc(vc,cc,lc,uc,hc)))return!1;dc.subVectors(lc,cc),fc.subVectors(uc,lc),pc.subVectors(cc,uc);let t=[0,-dc.z,dc.y,0,-fc.z,fc.y,0,-pc.z,pc.y,dc.z,0,-dc.x,fc.z,0,-fc.x,pc.z,0,-pc.x,-dc.y,dc.x,0,-fc.y,fc.x,0,-pc.y,pc.x,0];return yc(t,cc,lc,uc,hc)?(gc.crossVectors(dc,fc),t=[gc.x,gc.y,gc.z],yc(t,cc,lc,uc,hc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ac[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ac[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ac[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ac[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ac[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ac[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ac[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ac[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ac)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ac=[new H,new H,new H,new H,new H,new H,new H,new H],oc=new H,sc=new ic,cc=new H,lc=new H,uc=new H,dc=new H,fc=new H,pc=new H,mc=new H,hc=new H,gc=new H,_c=new H,vc=[1,0,0,0,1,0,0,0,1];function yc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_c.fromArray(e,a);let o=i.x*Math.abs(_c.x)+i.y*Math.abs(_c.y)+i.z*Math.abs(_c.z),s=t.dot(_c),c=n.dot(_c),l=r.dot(_c);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bc=new H,xc=new aa,Sc=0,Cc=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ci,this.updateRanges=[],this.gpuType=St,this.version=0,this._normalizationScale=e===void 0?void 0:na(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xc.fromBufferAttribute(this,t),xc.applyMatrix3(e),this.setXY(t,xc.x,xc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix4(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyNormalMatrix(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.transformDirection(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ra(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ia(e,this.array):Math.round(e*t)}},wc=class extends Cc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tc=class extends Cc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ec=class extends Cc{constructor(e,t,n){super(new Float32Array(e),t,n)}},el=new ic,tl=new H,nl=new H,rl=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?el.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tl.subVectors(e,this.center);let t=tl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tl.copy(e.center).add(nl)),this.expandByPoint(tl.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},il=0,al=new no,ol=new as,sl=new H,cl=new ic,ll=new ic,ul=new H,dl=new H,fl=new H,pl=class e extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:il++}),this.uuid=wi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ui(e)?Tc:wc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new la().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return al.makeRotationFromQuaternion(e),this.applyMatrix4(al),this}rotateX(e){return al.makeRotationX(e),this.applyMatrix4(al),this}rotateY(e){return al.makeRotationY(e),this.applyMatrix4(al),this}rotateZ(e){return al.makeRotationZ(e),this.applyMatrix4(al),this}translate(e,t,n){return al.makeTranslation(e,t,n),this.applyMatrix4(al),this}scale(e,t,n){return al.makeScale(e,t,n),this.applyMatrix4(al),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sl).negate(),this.translate(sl.x,sl.y,sl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ec(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ic);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cl.setFromBufferAttribute(n),this.morphTargetsRelative?(dl.addVectors(this.boundingBox.min,cl.min),fl.addVectors(this.boundingBox.max,cl.max),this.boundingBox.expandByPoint(dl),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(cl.min),this.boundingBox.expandByPoint(cl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(cl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ll.setFromBufferAttribute(n),this.morphTargetsRelative?(dl.addVectors(cl.min,ll.min),fl.addVectors(cl.max,ll.max),cl.expandByPoint(dl),cl.expandByPoint(fl)):(cl.expandByPoint(ll.min),cl.expandByPoint(ll.max))}cl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ul.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ul));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ul.fromBufferAttribute(a,t),o&&(sl.fromBufferAttribute(e,t),ul.add(sl)),r=Math.max(r,n.distanceToSquared(ul))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new aa,p=new aa,m=new aa,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ul.fromBufferAttribute(e,t),ul.normalize(),e.setXYZ(t,ul.x,ul.y,ul.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cc(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ml=new H,hl=new H,gl=new la,_l=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ml.subVectors(n,t).cross(hl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ml),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gl.getNormalMatrix(e),r=this.coplanarPoint(ml).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vl=0,yl=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vl++}),this.uuid=wi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ps(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ps().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _l().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new aa().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new aa().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bl=new H,xl=new H,Sl=new H,Cl=new H,wl=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bl.copy(this.origin).addScaledVector(this.direction,t),bl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xl.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),Cl.copy(this.origin).sub(xl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sl),o=Cl.dot(this.direction),s=-Cl.dot(Sl),c=Cl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xl).addScaledVector(Sl,d),f}intersectSphere(e,t){if(e.radius<0)return null;bl.subVectors(e.center,this.origin);let n=bl.dot(this.direction),r=bl.dot(bl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,F=j-P*N,I=M-ee*N,L=F*ae-I*ie,oe=ne*I-re*F,se=ie*re-ae*ne;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=te*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tl=class extends yl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ps(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new po,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},El=new no,eu=new wl,tu=new rl,nu=new H,ru=new H,iu=new H,au=new H,ou=new H,su=new H,cu=new H,lu=new aa,uu=new aa,du=new aa,fu=new wa,pu=new wa,mu=new H,hu=new H,gu=class extends as{constructor(e=new pl,t=new Tl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fu.fromBufferAttribute(a[e],t),o?pu.addScaledVector(fu,r):pu.addScaledVector(fu.sub(n),r))}n.add(pu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(i),eu.copy(e.ray).recast(e.near),tu.containsPoint(eu.origin)===!1&&(eu.intersectSphere(tu,nu)===null||eu.origin.distanceToSquared(nu)>(e.far-e.near)**2)||(El.copy(i).invert(),eu.copy(e.ray).applyMatrix4(El),(n.boundingBox===null||eu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,eu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _u(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hu.copy(s),hu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hu);return c<n.near||c>n.far?null:{distance:c,point:hu.clone(),object:e}}function vu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ru),e.getVertexAttribute(`position`,c,iu),e.getVertexAttribute(`position`,l,au);let u=_u(e,t,n,r,ru,iu,au,mu);if(u){let t=new H;rc.getBarycoord(mu,ru,iu,au,t),i&&(e.getVertexAttribute(`uv`,s,lu),e.getVertexAttribute(`uv`,c,uu),e.getVertexAttribute(`uv`,l,du),u.uv=new aa().addScaledVector(lu,t.x).addScaledVector(uu,t.y).addScaledVector(du,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lu),e.getVertexAttribute(`uv1`,c,uu),e.getVertexAttribute(`uv1`,l,du),u.uv1=new aa().addScaledVector(lu,t.x).addScaledVector(uu,t.y).addScaledVector(du,t.z)),o&&(e.getVertexAttribute(`normal`,s,ou),e.getVertexAttribute(`normal`,c,su),e.getVertexAttribute(`normal`,l,cu),u.normal=new H().addScaledVector(ou,t.x).addScaledVector(su,t.y).addScaledVector(cu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};rc.getNormal(ru,iu,au,n.normal),u.face=n,u.barycoord=t}return u}var yu=class extends Ca{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ut,l=ut,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bu=class extends Cc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xu=new no,Su=new no,Cu=[],wu=new ic,Tu=new no,Eu=new gu,ed=new rl,td=class extends gu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Tu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ic),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xu),wu.copy(e.boundingBox).applyMatrix4(xu),this.boundingBox.union(wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xu),ed.copy(e.boundingSphere).applyMatrix4(xu),this.boundingSphere.union(ed)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Eu.geometry=this.geometry,Eu.material=this.material,Eu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ed.copy(this.boundingSphere),ed.applyMatrix4(n),e.ray.intersectsSphere(ed)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xu),Su.multiplyMatrices(n,xu),Eu.matrixWorld=Su,Eu.raycast(e,Cu);for(let e=0,n=Cu.length;e<n;e++){let n=Cu[e];n.instanceId=i,n.object=this,t.push(n)}Cu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yu(new Float32Array(r*this.count),r,this.count,cn,St));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nd=new rl,rd=new aa(.5,.5),id=new H,ad=class{constructor(e=new _l,t=new _l,n=new _l,r=new _l,i=new _l,a=new _l){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nd)}intersectsSprite(e){return nd.center.set(0,0,0),nd.radius=.7071067811865476+rd.distanceTo(e.center),nd.applyMatrix4(e.matrixWorld),this.intersectsSphere(nd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(id.x=r.normal.x>0?e.max.x:e.min.x,id.y=r.normal.y>0?e.max.y:e.min.y,id.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(id)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},od=new no,sd=class e{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ad),n[e].setFromProjectionMatrix(od,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ad),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cd=class extends Ca{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ld=class extends Ca{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ud=class extends Ca{constructor(e,t,n=xt,r,i,a,o=ut,s=ut,c,l=on,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dd=class extends ud{constructor(e,t=xt,n=301,r,i,a=ut,o=ut,s,c=on){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fd=class extends Ca{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pd=class e extends pl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ec(c,3)),this.setAttribute(`normal`,new Ec(l,3)),this.setAttribute(`uv`,new Ec(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},md=class e extends pl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new aa;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ec(a,3)),this.setAttribute(`normal`,new Ec(o,3)),this.setAttribute(`uv`,new Ec(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hd=class e extends pl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ec(p,3)),this.setAttribute(`normal`,new Ec(m,3)),this.setAttribute(`uv`,new Ec(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gd=class e extends pl{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new aa;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Ec(s,3)),this.setAttribute(`normal`,new Ec(c,3)),this.setAttribute(`uv`,new Ec(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_d=class e extends pl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ec(p,3)),this.setAttribute(`normal`,new Ec(m,3)),this.setAttribute(`uv`,new Ec(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bd(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yd(e){let t={};for(let n=0;n<e.length;n++){let r=vd(e[n]);for(let e in r)t[e]=r[e]}return t}function bd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pa.workingColorSpace}var Cd={clone:vd,merge:yd},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ed=class extends yl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vd(e.uniforms),this.uniformsGroups=xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ps().setHex(r.value);break;case`v2`:this.uniforms[n].value=new aa().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new la().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new no().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ef=class extends Ed{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tf=class extends yl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ps(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ps(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new aa(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new po,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nf=class extends yl{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new ps(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ps(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new aa(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new po,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rf=class extends yl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ni,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},af=class extends yl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function of(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lf=class extends cf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Er,endingEnd:Er}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ei:i=e,o=2*t-n;break;case ti:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ei:a=e,s=2*n-t;break;case ti:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},df=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ff=class extends cf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hf(n,t,g,y,r);i[p]=pf(x,o,_,b,m)}return i}};function pf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=of(t,this.TimeBufferType),this.values=of(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:of(e.times,Array),values:of(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sf(e.settings)&&(n.settings={inTangents:of(e.settings.inTangents,Array),outTangents:of(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ff(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case wr:t=this.InterpolantFactoryMethodSmooth;break;case Tr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return wr;case this.InterpolantFactoryMethodBezier:return Tr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sf(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sf(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&di(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _f(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gf.prototype.ValueTypeName=``,gf.prototype.TimeBufferType=Float32Array,gf.prototype.ValueBufferType=Float32Array,gf.prototype.DefaultInterpolation=Cr;var yf=class extends gf{constructor(e,t,n){super(e,t,n)}};yf.prototype.ValueTypeName=`bool`,yf.prototype.ValueBufferType=Array,yf.prototype.DefaultInterpolation=Sr,yf.prototype.InterpolantFactoryMethodLinear=void 0,yf.prototype.InterpolantFactoryMethodSmooth=void 0;var bf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`color`;var xf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};xf.prototype.ValueTypeName=`number`;var Sf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)oa.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}};Cf.prototype.ValueTypeName=`quaternion`,Cf.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends gf{constructor(e,t,n){super(e,t,n)}};wf.prototype.ValueTypeName=`string`,wf.prototype.ValueBufferType=Array,wf.prototype.DefaultInterpolation=Sr,wf.prototype.InterpolantFactoryMethodLinear=void 0,wf.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};Tf.prototype.ValueTypeName=`vector`;var Ef=class extends as{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ps(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ep=class extends Ef{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(as.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ps(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tp=new no,np=new H,rp=new H,ip=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new aa(512,512),this.mapType=gt,this.map=null,this.mapPass=null,this.matrix=new no,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ad,this._frameExtents=new aa(1,1),this._viewportCount=1,this._viewports=[new wa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){tp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ap=new H,op=new oa,sp=new H,cp=class extends as{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new no,this.projectionMatrix=new no,this.projectionMatrixInverse=new no,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lp=new H,up=new aa,dp=new aa,fp=class extends cp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ci*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Si*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ci*2*Math.atan(Math.tan(Si*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lp.x,lp.y).multiplyScalar(-e/lp.z),lp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lp.x,lp.y).multiplyScalar(-e/lp.z)}getViewSize(e,t){return this.getViewBounds(e,up,dp),t.subVectors(dp,up)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Si*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pp=class extends cp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mp=class extends ip{constructor(){super(new pp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hp=class extends Ef{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(as.DEFAULT_UP),this.updateMatrix(),this.target=new as,this.shadow=new mp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gp=-90,_p=1,vp=class extends as{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fp(gp,_p,e,t);r.layers=this.layers,this.add(r);let i=new fp(gp,_p,e,t);i.layers=this.layers,this.add(i);let a=new fp(gp,_p,e,t);a.layers=this.layers,this.add(a);let o=new fp(gp,_p,e,t);o.layers=this.layers,this.add(o);let s=new fp(gp,_p,e,t);s.layers=this.layers,this.add(s);let c=new fp(gp,_p,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yp=class extends fp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bp=RegExp(`[\\[\\]\\.:\\/]`,`g`),xp=`[^\\[\\]\\.:\\/]`,Sp=`((?:WC+[\\/:])*)`.replace(`WC`,xp),Cp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xp),wp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xp),Tp=RegExp(`^`+Sp+`([^\\[\\]:\\/]+)?`+Cp+wp+`$`),Ep=[`material`,`materials`,`bones`,`map`],em=[`__proto__`,`constructor`,`prototype`],tm=class{constructor(e,t,n){let r=n||nm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bp,``)}static parseTrackName(e){let t=Tp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ep.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(em.includes(r)||em.includes(n.objectIndex)||em.includes(i)||em.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nm.Composite=tm,nm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nm.prototype.GetterByBindingType=[nm.prototype._getValue_direct,nm.prototype._getValue_array,nm.prototype._getValue_arrayElement,nm.prototype._getValue_toArray],nm.prototype.SetterByBindingTypeAndVersioning=[[nm.prototype._setValue_direct,nm.prototype._setValue_direct_setNeedsUpdate,nm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_array,nm.prototype._setValue_array_setNeedsUpdate,nm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_arrayElement,nm.prototype._setValue_arrayElement_setNeedsUpdate,nm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_fromArray,nm.prototype._setValue_fromArray_setNeedsUpdate,nm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rm=new no,im=class{constructor(e,t,n=0,r=1/0){this.ray=new wl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return rm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rm),this}intersectObject(e,t=!0,n=[]){return om(e,this,n,t),n.sort(am),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)om(e[r],this,n,t);return n.sort(am),n}};function am(e,t){return e.distance-t.distance}function om(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)om(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function sm(e,t,n,r){let i=cm(r);switch(n){case nn:return e*t;case cn:case ln:return e*t/i.components*i.byteLength;case un:case dn:return e*t*2/i.components*i.byteLength;case rn:return e*t*3/i.components*i.byteLength;case an:case fn:return e*t*4/i.components*i.byteLength;case pn:case mn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hn:case gn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vn:case bn:return Math.max(e,16)*Math.max(t,8)/4;case _n:case yn:return Math.max(e,8)*Math.max(t,8)/2;case xn:case Sn:case wn:case Tn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cn:case En:case er:case tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case rr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ir:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ar:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case or:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case sr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ur:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case dr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case pr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case mr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case hr:case gr:case _r:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vr:case yr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case br:case xr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cm(e){switch(e){case gt:case _t:return{byteLength:1,components:1};case yt:case vt:case Ct:return{byteLength:2,components:1};case wt:case Tt:return{byteLength:2,components:4};case xt:case bt:case St:return{byteLength:4,components:1};case en:case tn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function um(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var dm={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},fm=class extends Ea{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pd(5,5,5),i=new Ed({name:`CubemapFromEquirect`,uniforms:vd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pt),new vp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vp(1,10,null),this._boxMesh=new gu(new pd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mm(e,t,n){return new fm(e,{minFilter:ht,generateMipmaps:t,type:Ct,colorSpace:ii,depthBuffer:n})}function hm(e,t,n){return new Ed({name:e,uniforms:t,vertexShader:dm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gm(e){return hm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _m(e){return hm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,ym=256,bm=512,xm=class{constructor(e){this._cubeMapGenerator=new pm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ta(6/i),16),vm),o=Math.min(2*a,ym),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mm(a,!1,!1),n.texture.minFilter=pt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ta(n),ym),bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sm(){return hm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var U={common:{diffuse:{value:new ps(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new la},alphaMap:{value:null},alphaMapTransform:{value:new la},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new la}},envmap:{envMap:{value:null},envMapRotation:{value:new la},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new la}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new la}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new la},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new la},normalScale:{value:new aa(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new la},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new la}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new la}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new la}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ps(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ps(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new la},alphaTest:{value:0},uvTransform:{value:new la}},sprite:{diffuse:{value:new ps(0xffffff)},opacity:{value:1},center:{value:new aa(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new la},alphaMap:{value:null},alphaMapTransform:{value:new la},alphaTest:{value:0}}},Cm={basic:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:dm.meshbasic_vert,fragmentShader:dm.meshbasic_frag},lambert:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new ps(0)},envMapIntensity:{value:1}}]),vertexShader:dm.meshlambert_vert,fragmentShader:dm.meshlambert_frag},phong:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new ps(0)},specular:{value:new ps(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dm.meshphong_vert,fragmentShader:dm.meshphong_frag},standard:{uniforms:yd([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new ps(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dm.meshphysical_vert,fragmentShader:dm.meshphysical_frag},toon:{uniforms:yd([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new ps(0)}}]),vertexShader:dm.meshtoon_vert,fragmentShader:dm.meshtoon_frag},matcap:{uniforms:yd([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:dm.meshmatcap_vert,fragmentShader:dm.meshmatcap_frag},points:{uniforms:yd([U.points,U.fog]),vertexShader:dm.points_vert,fragmentShader:dm.points_frag},dashed:{uniforms:yd([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dm.linedashed_vert,fragmentShader:dm.linedashed_frag},depth:{uniforms:yd([U.common,U.displacementmap]),vertexShader:dm.depth_vert,fragmentShader:dm.depth_frag},normal:{uniforms:yd([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:dm.meshnormal_vert,fragmentShader:dm.meshnormal_frag},sprite:{uniforms:yd([U.sprite,U.fog]),vertexShader:dm.sprite_vert,fragmentShader:dm.sprite_frag},background:{uniforms:{uvTransform:{value:new la},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dm.background_vert,fragmentShader:dm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new la}},vertexShader:dm.backgroundCube_vert,fragmentShader:dm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dm.cube_vert,fragmentShader:dm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dm.equirect_vert,fragmentShader:dm.equirect_frag},distance:{uniforms:yd([U.common,U.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dm.distance_vert,fragmentShader:dm.distance_frag},shadow:{uniforms:yd([U.lights,U.fog,{color:{value:new ps(0)},opacity:{value:1}}]),vertexShader:dm.shadow_vert,fragmentShader:dm.shadow_frag}};Cm.physical={uniforms:yd([Cm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new la},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new la},clearcoatNormalScale:{value:new aa(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new la},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new la},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new la},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new la},sheen:{value:0},sheenColor:{value:new ps(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new la},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new la},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new la},transmissionSamplerSize:{value:new aa},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new la},attenuationDistance:{value:0},attenuationColor:{value:new ps(0)},specularColor:{value:new ps(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new la},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new la},anisotropyVector:{value:new aa},anisotropyMap:{value:null},anisotropyMapTransform:{value:new la}}]),vertexShader:dm.meshphysical_vert,fragmentShader:dm.meshphysical_frag};var wm={r:0,b:0,g:0},Tm=new no,Em=new la;Em.set(-1,0,0,0,1,0,0,0,1);function eh(e,t,n,r,i,a){let o=new ps(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new xm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(wm,Sd(e)),n.buffers.color.setClear(wm.r,wm.g,wm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gu(new pd(1,1,1),new Ed({name:`BackgroundCubeMaterial`,uniforms:vd(Cm.backgroundCube.uniforms),vertexShader:Cm.backgroundCube.vertexShader,fragmentShader:Cm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Em),l.material.toneMapped=pa.getTransfer(i.colorSpace)!==oi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gu(new hd(2,2),new Ed({name:`BackgroundMaterial`,uniforms:vd(Cm.background.uniforms),vertexShader:Cm.background.vertexShader,fragmentShader:Cm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=pa.getTransfer(i.colorSpace)!==oi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function th(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function nh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ih(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _l,s=new la,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ah=256,oh=3,sh=20,ch=256,lh=16,uh=3,dh=new H,fh=new ps,ph=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fh));let h=new vp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ah,ta(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ah:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mm(e,!1,!1),n=Math.log2(e)-oh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mh(),this._integrationMaterial=hh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-uh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ch*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function mh(){return hm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ch}u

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
	`)}function hh(){return hm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lh}},`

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
	`)}function gh(){return hm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sh}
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
	`)}function _h(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new fm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ph(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ph(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_i(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Tc:wc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sh(e,t,n){let r=new WeakMap,i=new wa;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new eo(h,p,m,u);g.type=St,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new aa(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Ch(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Th(e,t,n,r,i,a){let o=new Ea(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pl;u.setAttribute(`position`,new Ec([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ec([0,2,0,0,2,0],2));let d=new ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gu(u,d),p=new pp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ea(t,n,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),c=new Ea(t,n,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ud(t,n),a===!0&&(l.format=sn,l.type=Et)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},pa.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Eh=new Ca,eg=new ud(1,1),tg=new dd(1),ng=new eo,rg=new to,ig=new cd,ag=[],og=[],sg=new Float32Array(16),cg=new Float32Array(9),lg=new Float32Array(4);function ug(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ag[i];if(a===void 0&&(a=new Float32Array(i),ag[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pg(e,t){let n=og[t];n===void 0&&(n=new Int32Array(t),og[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dg(n,t))return;e.uniform2fv(this.addr,t),fg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dg(n,t))return;e.uniform3fv(this.addr,t),fg(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dg(n,t))return;e.uniform4fv(this.addr,t),fg(n,t)}}function vg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fg(n,t)}else{if(dg(n,r))return;lg.set(r),e.uniformMatrix2fv(this.addr,!1,lg),fg(n,r)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fg(n,t)}else{if(dg(n,r))return;cg.set(r),e.uniformMatrix3fv(this.addr,!1,cg),fg(n,r)}}function bg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fg(n,t)}else{if(dg(n,r))return;sg.set(r),e.uniformMatrix4fv(this.addr,!1,sg),fg(n,r)}}function xg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dg(n,t))return;e.uniform2iv(this.addr,t),fg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dg(n,t))return;e.uniform3iv(this.addr,t),fg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dg(n,t))return;e.uniform4iv(this.addr,t),fg(n,t)}}function Tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dg(n,t))return;e.uniform2uiv(this.addr,t),fg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dg(n,t))return;e.uniform3uiv(this.addr,t),fg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dg(n,t))return;e.uniform4uiv(this.addr,t),fg(n,t)}}function n_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?n_(eg):Eh,n.setTexture2D(t||a,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rg,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?n_(tg):ig,n.setTextureCube(t||a,i)}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ng,i)}function s_(e){switch(e){case 5126:return mg;case 35664:return hg;case 35665:return gg;case 35666:return _g;case 35674:return vg;case 35675:return yg;case 35676:return bg;case 5124:case 35670:return xg;case 35667:case 35671:return Sg;case 35668:case 35672:return Cg;case 35669:case 35673:return wg;case 5125:return Tg;case 36294:return Eg;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(e,t){e.uniform1fv(this.addr,t)}function l_(e,t){let n=ug(t,this.size,2);e.uniform2fv(this.addr,n)}function u_(e,t){let n=ug(t,this.size,3);e.uniform3fv(this.addr,n)}function d_(e,t){let n=ug(t,this.size,4);e.uniform4fv(this.addr,n)}function f_(e,t){let n=ug(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p_(e,t){let n=ug(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m_(e,t){let n=ug(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h_(e,t){e.uniform1iv(this.addr,t)}function g_(e,t){e.uniform2iv(this.addr,t)}function __(e,t){e.uniform3iv(this.addr,t)}function v_(e,t){e.uniform4iv(this.addr,t)}function y_(e,t){e.uniform1uiv(this.addr,t)}function b_(e,t){e.uniform2uiv(this.addr,t)}function x_(e,t){e.uniform3uiv(this.addr,t)}function S_(e,t){e.uniform4uiv(this.addr,t)}function C_(e,t,n){let r=this.cache,i=t.length,a=pg(n,i),o;dg(r,a)||(e.uniform1iv(this.addr,a),fg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n_(eg):Eh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=pg(n,i);dg(r,a)||(e.uniform1iv(this.addr,a),fg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rg,a[e])}function T_(e,t,n){let r=this.cache,i=t.length,a=pg(n,i),o;dg(r,a)||(e.uniform1iv(this.addr,a),fg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?n_(tg):ig;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E_(e,t,n){let r=this.cache,i=t.length,a=pg(n,i);dg(r,a)||(e.uniform1iv(this.addr,a),fg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ng,a[e])}function e1(e){switch(e){case 5126:return c_;case 35664:return l_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return h_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return b_;case 36295:return x_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}var t1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},n1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e1(t.type)}},r1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i1=/(\w+)(\])?(\[|\.)?/g;function a1(e,t){e.seq.push(t),e.map[t.id]=t}function o1(e,t,n){let r=e.name,i=r.length;for(i1.lastIndex=0;;){let a=i1.exec(r),o=i1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a1(n,l===void 0?new t1(s,e,t):new n1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r1(s),a1(n,e)),n=e}}}var s1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l1=37297,u1=0;function d1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var f1=new la;function p1(e){pa._getMatrix(f1,pa.workingColorSpace,e);let t=`mat3( ${f1.elements.map(e=>e.toFixed(4))} )`;switch(pa.getTransfer(e)){case ai:return[t,`LinearTransferOETF`];case oi:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function m1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+d1(e.getShaderSource(t),r)}return i}var h1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g1=new H;function _1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function v1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function y1(e){return e!==``}function b1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function C1(e){return e.replace(S1,w1)}function w1(e,t){let n=dm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return C1(n)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E1(e){return e.replace(T1,e0)}function e0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var n0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r0={302:`ENVMAP_MODE_REFRACTION`},i0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(y1).join(`
`),p=_1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y1).join(`
`)).length>0&&(g+=`
`)):(h=[t0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(y1).join(`
`),g=[t0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:dm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h1[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,dm.colorspace_pars_fragment,function(e,t){let n=p1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(pa.getLuminanceCoefficients(g1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g1.x.toFixed(4)}, ${g1.y.toFixed(4)}, ${g1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(y1).join(`
`)),o=C1(o),o=b1(o,n),o=x1(o,n),s=C1(s),s=b1(s,n),s=x1(s,n),o=E1(o),s=E1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c1(i,i.VERTEX_SHADER,v),x=c1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m1(i,b,`vertex`),n=m1(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s1(i,m),w=v1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o0=0,s0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c0(e),t.set(e,n)),n}},c0=class{constructor(e){this.id=o0++,this.code=e,this.usedTimes=0}};function l0(e,t,n,r,i,a){let o=new mo,s=new s0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=ge&&!!i.transmissionMap,tt=ge&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pa.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ct.length-1:null,envMapSize:re?ct[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:I,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:ge,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&pa.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&pa.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cm[t];n=Cd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d0),r.length>1&&r.sort(t||f0),i.length>1&&i.sort(t||f0)}}}function m0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p0,e.set(t,[i])):n>=r.length?(i=new p0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new ps};break;case`SpotLight`:n={position:new H,direction:new H,color:new ps,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new ps,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new ps,groundColor:new ps};break;case`RectAreaLight`:n={color:new ps,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function g0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new aa};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new aa,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var _0=0;function v0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function y0(e){let t=new h0,n=g0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new no,o=new no;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(v0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function b0(e){let t=new y0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function x0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new b0(e),t.set(n,[a])):r>=i.length?(a=new b0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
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
}`,w0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],T0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],E0=new no,ev=new H,tv=new H;function nv(e,t,n){let r=new ad,i=new aa,a=new aa,o=new wa,s=new rf,c=new af,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ed({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new aa},radius:{value:4}},vertexShader:S0,fragmentShader:C0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new pl;m.setAttribute(`position`,new Cc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ea(i.x,i.y,{format:un,type:Ct,minFilter:pt,magFilter:pt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ud(i.x,i.y,St),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=on,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ut,d.map.depthTexture.magFilter=ut}else l.isPointLight?(d.map=new fm(i.x),d.map.depthTexture=new dd(i.x,xt)):(d.map=new Ea(i.x,i.y),d.map.depthTexture=new ud(i.x,i.y,xt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=on,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=pt,d.map.depthTexture.magFilter=pt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ut,d.map.depthTexture.magFilter=ut);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ev.setFromMatrixPosition(l.matrixWorld),e.position.copy(ev),tv.copy(e.position),tv.add(w0[t]),e.up.copy(T0[t]),e.lookAt(tv),e.updateMatrixWorld(),n.makeTranslation(-ev.x,-ev.y,-ev.z),E0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(E0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ea(i.x,i.y,{format:un,type:Ct}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rv(e,t){let n=new function(){let t=!1,n=new wa,r=null,i=new wa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ps(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new wa().fromArray(ee),re=new wa().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),F(e.CULL_FACE),se(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ps(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function iv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new aa,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):fi(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ai:pa.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[st]:e.REPEAT,[ct]:e.CLAMP_TO_EDGE,[lt]:e.MIRRORED_REPEAT},ie={[ut]:e.NEAREST,[dt]:e.NEAREST_MIPMAP_NEAREST,[ft]:e.NEAREST_MIPMAP_LINEAR,[pt]:e.LINEAR,[mt]:e.LINEAR_MIPMAP_NEAREST,[ht]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_i(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ut,s=s!==1003&&s!==1006&&a.mipmaps.length>0?dt:ut),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function I(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=I(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=pa.getPrimaries(pa.workingColorSpace),r=o.colorSpace===``?null:pa.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ge(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);F(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===sn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&oe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=sm(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=sm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,o,s){if(o.image.length!==6)return;let c=I(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=pa.getPrimaries(pa.workingColorSpace),r=o.colorSpace===``?null:pa.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(F(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===sn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(pa.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),F(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function av(e,t){return{convert:function(n,r=``){let i,a=pa.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,cv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ed({vertexShader:ov,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gu(new hd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lv=class extends bi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new cv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new aa,C=null,w=null,T=new fp;T.viewport=new wa;let E=new fp;E.viewport=new wa;let D=[T,E],O=new yp,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new cs,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new cs,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new cs,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?sn:on,a=_.stencil?Et:xt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ea(d.textureWidth,d.textureHeight,{format:an,type:gt,depthTexture:new ud(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ea(f.framebufferWidth,f.framebufferHeight,{format:an,type:gt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ci*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new lm;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new fp,o.layers.enable(n),o.viewport=new wa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new fd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},uv=new no,dv=new la;dv.set(-1,0,0,0,1,0,0,0,1);function fv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Sd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function pv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hv=null;function gv(){return hv===null&&(hv=new yu(mv,16,16,un,Ct),hv.name=`DFG_LUT`,hv.minFilter=pt,hv.magFilter=pt,hv.wrapS=ct,hv.wrapT=ct,hv.generateMipmaps=!1,hv.needsUpdate=!0),hv}var _v=class{constructor(e={}){let{canvas:t=pi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([fn,dn,ln]),g=new Set([gt,xt,yt,Et,wt,Tt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ri;let j=0,M=0,N=null,P=-1,ee=null,te=new wa,ne=new wa,re=null,ie=new ps(0),ae=0,F=t.width,I=t.height,L=1,oe=null,se=null,ce=new wa(0,0,F,I),le=new wa(0,0,F,I),ue=!1,de=new ad,fe=new sd,pe=!1,me=!1,he=new no,ge=new H,_e=new wa,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return N===null?L:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,en,!1),t.addEventListener(`webglcontextrestored`,tn,!1),t.addEventListener(`webglcontextcreationerror`,nn,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}bt()}catch(e){throw t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),V(`WebGLRenderer: `+e.message),e}function bt(){Se=new vh(R),Se.init(),mt=new av(R,Se),Ce=new rh(R,Se,e,mt),z=new rv(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new xh(R),Te=new u0,Ee=new iv(R,Se,z,Te,Ce,mt,we),et=new _h(T),tt=new um(R),_t=new th(R,tt),nt=new yh(R,tt,we,_t),rt=new Ch(R,nt,tt,_t,we),dt=new Sh(R,Ce,Ee),ct=new ih(Te),it=new l0(T,et,Se,Ce,_t,ct),at=new fv(T,Te),ot=new m0,st=new x0(Se),ut=new eh(T,et,z,rt,p,s),lt=new nv(T,rt,Ce),vt=new pv(R,we,Ce,z),ft=new nh(R,Se,we),pt=new bh(R,Se,we),we.programs=it.programs,T.capabilities=Ce,T.extensions=Se,T.properties=Te,T.renderLists=ot,T.shadowMap=lt,T.state=z,T.info=we}m!==1009&&(w=new Th(m,t.width,t.height,o,r,i));let St=new lv(T,R);this.xr=St,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){St.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(te.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(ne.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),Ee.dispose(),Te.dispose(),et.dispose(),rt.dispose(),nt.dispose(),_t.dispose(),vt.dispose(),it.dispose(),St.dispose(),St.removeEventListener(`sessionstart`,sn),St.removeEventListener(`sessionend`,cn),un.stop()};function en(e){e.preventDefault(),hi(`WebGLRenderer: Context Lost.`),E=!0}function tn(){hi(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;bt(),we.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function nn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rn(e){let t=e.target;t.removeEventListener(`dispose`,rn),function(e){(function(e){let t=Te.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),Te.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Cn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=Te.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function an(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=ct.init(this.clippingPlanes,me))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];an(o,n,t,e),r.add(o)}else an(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Te.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let on=null;function sn(){un.stop()}function cn(){un.start()}let un=new lm;un.setAnimationLoop(function(e){on&&on(e)}),typeof self<`u`&&un.setContext(self),this.setAnimationLoop=function(e){on=e,St.setAnimationLoop(e),e===null?un.stop():un.start()},St.addEventListener(`sessionstart`,sn),St.addEventListener(`sessionend`,cn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=St.enabled===!0&&St.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(t),t=St.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=st.get(e,C.length),x.init(t),x.state.textureUnits=Ee.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,li,t.reversedDepth),me=this.localClippingEnabled,pe=ct.init(this.clippingPlanes,me),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,T.sortObjects)}pn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ye=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),pe===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);ye&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(b,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),ye&&ut.render(e),mn(b,e,t)}N!==null&&M===0&&(Ee.updateMultisampleRenderTarget(N),Ee.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],Ee.setTextureUnits(x.state.textureUnits),pe===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&z.viewport(te.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ea(1,1,{generateMipmaps:!0,type:e?Ct:gt,minFilter:ht,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pa.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&ct.setGlobalState(T.clippingPlanes,r),gn(e,n,r),Ee.updateMultisampleRenderTarget(a),Ee.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ee.updateMultisampleRenderTarget(a),Ee.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=ve);let r=Te.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e,t,n,r,i){let a=Te.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=Te.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e,t,n,r,i){t.isScene!==!0&&(t=ve),Ee.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:pa.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Te.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==ee)){let t=e===ee&&r.id===P;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?bn(r,t,i,s,h):yn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,Ee),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,Ee),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,Ee),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,Ee)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,Ee))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,Ee),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,Ee),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,Ee));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=gv()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&wn(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}s1.upload(R,xn(v),j,Ee)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s1.upload(R,xn(v),j,Ee),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}function wn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Te.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Te.get(e.texture).__webglTexture=t,Te.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Te.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=Te.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,z.viewport(te),z.scissor(ne),z.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)Ee.setupRenderTarget(e);else if(o.__hasExternalTextures)Ee.rebindTextures(e,Te.get(e.texture).__webglTexture,Te.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Te.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ee.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Te.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ee.useMultisampledRTT(e)===!1?Te.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(ce).multiplyScalar(L).round(),ne.copy(le).multiplyScalar(L).round(),re=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(te),z.scissor(ne),z.setScissorTest(re),i){let r=Te.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Te.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Te.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Tn(e){let t=Te.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Te.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Te.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await vi(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ee.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(Ee.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ee.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Ee.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Te.get(e),r=Te.get(t),h=Te.get(n.__renderTarget),g=Te.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Te.has(e)){let n=Te.get(e),r=Te.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){Te.get(e).__webglFramebuffer===void 0&&Ee.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ee.setTextureCube(e,0):e.isData3DTexture?Ee.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ee.setTexture2DArray(e,0):Ee.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pa._getDrawingBufferColorSpace(e),t.unpackColorSpace=pa._getUnpackColorSpace()}};function vv(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#76899d`,t.fillRect(0,0,1024,1024);for(let e=0;e<6800;e++){let n=A(e*3)*1024,r=A(e*3+1)*1024,i=e<150?A(e+7)*99+27:A(e+7)**4*24+1;for(let a of[0,n<i?1024:-1024])for(let o of[0,r<i?1024:-1024]){let s=n+a,c=r+o;if(s+i<0||c+i<0||s-i>1024||c-i>1024)continue;let l=t.createRadialGradient(s,c,0,s,c,i),u=e%2?`39,56,78`:`209,213,213`;l.addColorStop(0,`rgba(`+u+`,`+(e<150?.17:.13)+`)`),l.addColorStop(1,`rgba(`+u+`,0)`),t.fillStyle=l,t.fillRect(s-i,c-i,i*2,i*2)}}for(let e=0;e<92;e++){let n=1.5+A(e+880)**6*24,r=32+A(e)*960,i=32+A(e+330)*960,a=t.createRadialGradient(r-n*.14,i-n*.14,0,r,i,n);a.addColorStop(0,`#3342566a`),a.addColorStop(.59,`#394e6258`),a.addColorStop(.76,`#bbc7cc54`),a.addColorStop(1,`#bac6d100`),t.fillStyle=a,t.fillRect(r-n,i-n,n*2,n*2)}let n=t.getImageData(0,0,1024,1024);for(let e=0;e<n.data.length;e+=4){let t=(A(e)-.5)*18;for(let r=0;r<3;r++)n.data[e+r]+=t}t.putImageData(n,0,0);let r=new ld(e);return r.wrapS=r.wrapT=st,r.repeat.set(16,16),r.colorSpace=ri,r.anisotropy=4,r}function yv(e){let t=[],n=[],r=[],i=-620-A(e)*130,a=[[220,0],[190,.16],[179,.41],[155,.45],[149,.7],[119,.76],[110,.96],[80,1],[46,.92],[0,.93]],o=t.length/3;for(let s=0;s<a.length;s++)for(let c=0;c<132;c++){let l=c/132*2*Math.PI,u=e+c,[d,f]=a[s],p=Math.sin(l*9)+.6*Math.sin(l*23)+.4*Math.sin(l*39),m=84+p*16+A(u)*12,h=d+Math.min(d,220-d)*(.1*p+.13*A(u)),g=d===0?78:f*m+(f?A(u+s*99)*4:-.5);t.push(-780+Math.cos(l)*h,g,i+Math.sin(l)*h);let _=new ps([6846345,7964312,4478321,8687775,5859198,8754087,5859713,0xa2adba,7965600,0x99a6b7][s]);if(_.multiplyScalar(.7+.42*A(u+1e3*s)),n.push(_.r,_.g,_.b),s){let e=o+s*132+c,t=o+s*132+(c+1)%132;r.push(e-132,e,t-132,e,t,t-132)}}let s=new pl;s.setAttribute(`position`,new Ec(t,3)),s.setAttribute(`color`,new Ec(n,3)),s.setIndex(r);let c=new gu(s,new tf({vertexColors:!0,flatShading:!0,side:2}));return c.receiveShadow=!0,c}function bv(e){let t=new md(1,288),n=t.getAttribute(`position`);for(let t=1;t<n.count;t++){let r=n.getX(t),i=-n.getY(t),a=N(Math.atan2(i,r),e);n.setXY(t,r*a,-i*a)}return t}var xv=`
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
}`,Sv={ja:navigator.language.startsWith(`ja`),unit:0,low:!1,music:!1,sound:!0,reduce:!1,tips:!0,...JSON.parse(localStorage.getItem(`po2.settings`)||`{}`)},W=(e,t)=>Sv.ja?e:t;function Cv(e){let t=`HWC`.indexOf(e[0]);if(t>=0)return W([`住宅`,`職場`,`商業`][t],[`Homes`,`Jobs`,`Shops`][t]);if(e.length===1)return W(`交通`,`Transit`);let n=e[1]-1;return W(m[n].name,[`Path`,`Hover`,`Arterial`,`Express`,`Maglev`,`Tunnel`,`Linear`,`Gate`][n])+(e[0]==`T`&&n!==7?W(`駅`,` hub`):``)}var wv={home:`M2 11L12 2L22 11M5 10V21H19V10M9 21V14H15V21`,menu:`M4 6H20M4 12H20M4 18H20`,straight:`M3 19L21 5M3 17v4m18-18v4`,curve:`M3 19Q12 -10 21 19 M10 5h4v4h-4Z`,grid:`M3 3h18v18H3Z M12 3v18 M3 12h18`,planet:`M20 12a8 8 0 1 0-16 0 8 8 0 1 0 16 0 M4 11C-6 19 9 18 18 12S21 6 19 6`,ccw:`M4 5V11H10 M4 11A8 8 0 1 1 6 18`,cw:`M20 5V11H14 M20 11A8 8 0 1 0 18 18`,box:`M3 7L12 2L21 7V17L12 22L3 17Z M3 7L12 12L21 7 M12 12V22 M8 5L16 10`,time:`M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 6V12L16 14`,speed:`M3 18A10 10 0 1 1 21 18 M12 15L18 8 M11 15h2`,cut:`M9 6a3 3 0 1 0-6 0a3 3 0 1 0 6 0M9 18a3 3 0 1 0-6 0a3 3 0 1 0 6 0M8 8L21 21 M8 16L21 3`,erase:`M3 14L14 3L22 11L12 21H9Z M8 9L16 17 M10 21H22`,R1:`M14 4a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M4 12L11 8L14 10L19 11 M11 8L10 14L6 21 M10 14L15 16L17 22`,R2:`M3 15L8 5H16L21 15Z M5 19H19 M9 22H15`,R3:`M8 3L3 21 M16 3L21 21 M12 4V7 M12 11V14 M12 18V21`,R4:`M7 3L1 21 M17 3L23 21 M10 3L8 21 M14 3L16 21`,R5:`M5 16V6Q5 3 12 3T19 6V16Z M5 11H19 M8 16L4 22M16 16L20 22 M7 20H17`,R6:`M2 21V13A10 10 0 0 1 22 13V21H18V13A6 6 0 0 0 6 13V21Z M10 21L11 14 M14 21L13 14`,R7:`M3 6H12Q16 6 22 16H6 M10 10H18 M2 11H6 M4 20H21`,R8:`M17 5A9 9 0 1 0 17 19 M8 12H22 M17 7L22 12L17 17`,H:`M2 11 12 3 22 11 M5 10 V21 H10 V15 H14 V21 H19 V10`,W:`M3 21H21 M6 21V4L17 2V21 M10 8H13 M10 12H13 M10 16H13`,C:`M4 12V21H20V12 M4 4H20L22 10Q19 15 15 10Q12 15 9 10Q5 15 2 10Z M10 21V16H14V21`,R:`M8 3L3 21 M16 3L21 21 M12 4V7 M12 11V14 M12 18V21`,T:`M5 17V6Q5 3 12 3T19 6V17Z M5 12H19 M8 17L4 22M16 17L20 22`,build:`M3 18L13 8L16 11L6 21Z M9 6L13 2L22 11L18 15Z`,buy:`M2 4H5L8 16H19L22 7H6 M10 20h.1M18 20h.1 M14 4V12 M10 8H18`,skill:`M4 18L12 10L20 18 M4 11L12 3L20 11`,eye:`M2 12Q12 -3 22 12Q12 27 2 12Z M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`,settings:`M3 6H21M3 12H21M3 18H21M7 4V8M17 10V14M9 16V20`,people:`M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M4 21Q4 14 12 14T20 21`,close:`M5 5L19 19M19 5L5 19`,undo:`M9 5L3 11L9 17 M3 11H15Q22 11 20 20`,play:`M7 4L20 12L7 20Z`,pause:`M8 4V20M16 4V20`,plan:`M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21Z M9 3V19M15 5V21`},G=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="`+wv[e]+`"/></svg>`,Tv=e=>e.replace(/[<>&"']/g,e=>`&#`+e.charCodeAt(0)+`;`),K=(e,t,n=``,r=``)=>`<button data-a="`+e+`" class="`+n+`" `+(r?`aria-label="`+Tv(r)+`"`:``)+`>`+t+`</button>`,Ev=e=>BigInt(typeof e==`number`?Math.floor(e):e).toLocaleString(`en-US`);function ey(e){let t=e*[1,60,3600][Sv.unit];return`+`+(t>0&&t<1?Number(t.toPrecision(2)).toLocaleString(`en-US`,{maximumFractionDigits:18}):t&&t<10?t.toFixed(2):Ev(t))+` G/`+[`s`,`min`,`h`][Sv.unit]}function ty(e){let t=e instanceof Error?e.message:String(e);return{invalid:W(`データを確認してください`,`Invalid data`),conflict:W(`他のタブで保存済み。再読込してください`,`Changed in another tab. Reload.`),funds:W(`資金不足`,`Insufficient funds`),frontage:W(`道路沿いの ＋ に配置`,`Place on a roadside +`),narrow:W(`建物を保護中 · 再開発で拡幅`,`Buildings protected · use Redevelop`),blocked:W(`配置できません`,`Blocked`),empty:W(`在庫不足 · 長押しで購入`,`Out of stock · hold to buy`),arcSize:W(`もう少し長く引いてください`,`Drag a longer line`),gridSize:W(`縦横にもう少し広げてください`,`Drag a larger rectangle`),gridLimit:W(`最大12×12区画`,`Up to 12×12 blocks`),short:W(`転移は320m以上`,`Minimum gate span 320m`),limit:W(`開拓上限`,`Land limit`)}[t]||W(`保存失敗 · JSONを退避してください`,`Save failed · export JSON`)}var ny,ry,iy=0;function ay(e=0){if(!window.AudioContext)return;if(!ny){ny=new AudioContext,(ry=ny.createGain()).connect(ny.destination);for(let e of[110,164.81,220.3,277.18]){let t=ny.createOscillator();t.frequency.value=e,t.connect(ry),t.start()}}if(document.hidden){ny.suspend();return}if(ny.resume(),ry.gain.setTargetAtTime(Sv.music?.018:0,ny.currentTime,.15),!Sv.sound||!e||performance.now()-iy<65)return;iy=performance.now();let t=ny.createOscillator(),n=ny.createGain(),r=ny.currentTime;t.frequency.value=[0,660,330,880][e],t.connect(n),n.connect(ny.destination),n.gain.value=.065,n.gain.exponentialRampToValueAtTime(1e-4,r+.16),t.start(),t.stop(r+.17)}function oy(e){let t=+e[1],n=e[0],r=5+3*t,i=`<path fill="#354d64" d="M1 32 21 24 41 32 21 41Z"/>`;function a(e,t,n,r,a){let o=n*.4;i+=`<g transform="translate(`+e+` `+t+`)"><path fill="#a5bfd2" d="M0 0 l-`+n+` -`+o+` v-`+r+` l`+n+` `+o+`Z"/><path fill="#4e738e" d="M0 0 l`+n+` -`+o+` v-`+r+` l-`+n+` `+o+`Z"/>`;for(let e=2;e<r;e+=4)i+=`<path stroke="#102840" stroke-width="1.8" d="M-`+(n-.7)+` -`+(e+o)+` L0 -`+e+` `+(n-.7)+` -`+(e+o)+`"/>`;i+=`<path stroke="#e1f4ff" stroke-width="1.2" fill="`+a+`" d="M0 -`+r+`l-`+n+` -`+o+` `+n+` -`+o+` `+n+` `+o+`Z"/></g>`}if(a(21,39,16,3,`#cbdde8`),n===`H`)a(16,33,9,r,`#d8e5e9`),a(27,35,8,r*.68,`#d8e5e9`);else if(n===`W`)a(21,36,11,r+2,`#d8e5e9`),i+=`<path stroke="#e6f5ff" stroke-width="2.4" d="M13 33v-`+(r+2)+`M29 33v-`+(r+2)+`"/>`;else for(let e=0;e<3;e++)a(21,36-e*r/3,15-e*3,r/3,e===2?`#d8e5e9`:`#93bbc7`);return i+=`<path stroke="currentColor" stroke-width="2" fill="none" d="M2 32 8 35M34 35 40 32"/>`,`<svg class="miniature" viewBox="0 0 42 42" aria-hidden="true" style="stroke:none">`+i+`</svg>`}var sy=(e,t)=>e+`,`+t,cy=[[-1,0],[0,-1],[1,0],[0,1]],ly=e=>e.estate??{base:e.bounds,extra:[]},uy=new WeakMap;function dy(e,t,n){let r=ly(e),[i,a,o,s]=r.base;if(t>=i&&t<o&&n>=a&&n<s)return!0;if(!r.extra.length)return!1;let c=uy.get(r.extra);return c||uy.set(r.extra,c=new Set(r.extra)),c.has(sy(t,n))}function fy(e){let{base:[t,n,r,i],extra:a}=ly(e);return(r-t)*(i-n)/64e4+a.length}function py(e,t){if(!e.estate)return!0;let[n,r,i,a]=ve(t),[o,s,c,l]=e.bounds;if(n<o||r<s||i>c||a>l)return!1;let u=k(t)[0]/2;for(let c=o+800*Math.floor((n-o)/800);c<i;c+=800){let n=r,i=a;if(t.b){let e=me(t,[c-u,s,c+800+u,l]);if(!e)continue;let r=t.b.z-t.z;n=t.z+Math.min(...e.map(e=>e*r))-u,i=t.z+Math.max(...e.map(e=>e*r))+u}for(let t=s+800*Math.floor((n-s)/800);t<i;t+=800)if(!dy(e,c,t))return!1}return!0}function my(e,t,n){let[r,i,a,o]=e.bounds;return Number.isSafeInteger(t)&&Number.isSafeInteger(n)&&!((t-r)%800||(n-i)%800)&&Math.max(Math.abs(t),Math.abs(n))<19e5&&Math.max(a,t+800)-Math.min(r,t)<=1638400&&Math.max(o,n+800)-Math.min(i,n)<=1638400&&!dy(e,t,n)&&cy.some(([r,i])=>dy(e,t+r*800,n+i*800))}function hy(e,t,n){let r=0,i=P(e);for(let e=0;e<24;e++)for(let a=0;a<24;a++)I(T(t+(e+.5)*800/24,n+(a+.5)*800/24),i)||r++;let a=r/576,o=ly(e).extra.length;return{share:a,price:100*Math.round((90+48*o+9*o*o)*(.45+.55*a))}}function gy(e,t,n){if(!my(e,t,n))throw Error(`blocked`);let r=BigInt(hy(e,t,n).price);if(r>BigInt(e.cash))throw Error(`funds`);let i=ly(e),[a,o,s,c]=e.bounds;e.estate={base:i.base,extra:[...i.extra,sy(t,n)]},e.bounds=[Math.min(a,t),Math.min(o,n),Math.max(s,t+800),Math.max(c,n+800)],e.cash=String(BigInt(e.cash)-r),e.spent=String(BigInt(e.spent)+r)}function _y(e){if(!e.estate)return e.terrain!==3;let{base:t,extra:n}=e.estate;if(!Array.isArray(t)||t.length!==4||!t.every(Number.isSafeInteger)||!Array.isArray(n)||n.length>5e5||![0,1].every(e=>t[e+2]>t[e]&&(t[e+2]-t[e])%800==0))return!1;let r=new Set,[i,a,o,s]=t;for(let e of n){if(typeof e!=`string`)return!1;let[n,c]=e.split(`,`).map(Number);if(sy(n,c)!==e||![n,c].every(Number.isSafeInteger)||(n-i)%800||(c-a)%800||r.has(e))return!1;let l=(e,n)=>e>=t[0]&&e<t[2]&&n>=t[1]&&n<t[3];if(l(n,c)||!cy.some(([e,t])=>l(n+e*800,c+t*800)||r.has(sy(n+e*800,c+t*800))))return!1;r.add(e),i=Math.min(i,n),a=Math.min(a,c),o=Math.max(o,n+800),s=Math.max(s,c+800)}return[i,a,o,s].every((t,n)=>t===e.bounds[n])}function vy(e,t){let[n,r,i,a]=ly(e).base;if(!e.estate?.extra.length){t(n,r,i,r),t(i,r,i,a),t(i,a,n,a),t(n,a,n,r);return}function o(n,r,i){let[a,o]=cy[i];if(dy(e,n+800*a,r+800*o))return;let s=n+(a===1?800:0),c=r+(o===1?800:0);t(s,c,s+Math.abs(o)*800,c+Math.abs(a)*800)}for(let e=n;e<i;e+=800)o(e,r,1),o(e,a-800,3);for(let e=r;e<a;e+=800)o(n,e,0),o(i-800,e,2);for(let t of ly(e).extra){let[e,n]=t.split(`,`).map(Number);for(let t=0;t<4;t++)o(e,n,t)}}var yy=class{x=0;z=0;pick=``;center(e){let[t,n]=e.bounds;this.x=t+800*Math.floor((e.cam.x-t)/800),this.z=n+800*Math.floor((e.cam.z-n)/800),this.pick=``}choose(e,t){let[n,r]=t.split(`,`).map(Number);dy(e,n,r)?(this.x=n,this.z=r,this.pick=``):my(e,n,r)&&(this.pick=t)}pan(e){this.x+=[-1,0,1,0][e]*800,this.z+=[0,-1,0,1][e]*800,this.pick=``}buy(e){let[t,n]=this.pick.split(`,`).map(Number);gy(e,t,n),this.choose(e,this.pick)}position(e,t){return T(this.x+800*(e*5-2),this.z+800*(t*5-2))}panel(e){let t=this.x-1600,n=this.z-1600,r=document.createElement(`canvas`);r.width=r.height=400;let i=r.getContext(`2d`),a=P(e),o=``;for(let r=0;r<25;r++){let s=r%5,c=Math.floor(r/5),l=t+s*800,u=n+c*800,d=sy(l,u),f=dy(e,l,u),p=my(e,l,u);for(let e=0;e<20;e++)for(let t=0;t<20;t++){let n=I(T(l+e*40+20,u+t*40+20),a);i.fillStyle=n===1?`#1e78ad`:n===2?`#967e69`:f?`#37575d`:`#24384c`,i.fillRect(s*80+e*4,c*80+t*4,4,4)}o+=f||p?K(`tile:`+d,p?this.pick===d?`✓`:`＋`:``,f?`owned`:this.pick===d?`chosen`:`next`,W(`区画`,`Tile`)+` `+(l+400)/40+` / `+(u+400)/40):`<i></i>`}i.strokeStyle=`#a7d8e4`,i.lineWidth=1.7;for(let r of e.items){let e=(r.x-t)/10,a=(r.z-n)/10;if(r.b)i.beginPath(),i.moveTo(e,a),i.lineTo((r.b.x-t)/10,(r.b.z-n)/10),i.stroke();else{let[t,n]=k(r);i.fillStyle=[`#64deb2`,`#ffbc67`,`#68c7ff`,`#ccc`][`HWCT`.indexOf(r.k[0])],i.fillRect(e-t/20,a-n/20,t/10,n/10)}}let[s,c]=this.pick.split(`,`).map(Number),l=my(e,s,c),{share:u,price:d}=l?hy(e,s,c):{share:0,price:0};for(let r of e.journal?.places||[])i.fillStyle=`#fff`,i.font=`bold 17px sans-serif`,i.fillText(r.name,(r.x-t)/10,(r.z-n)/10,130);return`<div class="survey"><div class="tiles" style="background-image:url(`+r.toDataURL()+`)">`+o+`</div><div class="parcelInfo"><b>↑ N　`+Ev(fy(e)*400)+` m²</b><div class="compass">`+[`←`,`↑`,`→`,`↓`].map((e,t)=>K(`pan:`+t,e)).join(``)+`</div><small>20 × 20 m　`+(l?W(`平地`,`Flat`)+` ≈ `+Math.round(u*100)+`%`:``)+`</small>`+(l?K(`expand`,`＋ `+Ev(d)+` G`,BigInt(d)>BigInt(e.cash)?`dim`:`on`).replace(`<button`,`<button data-price="`+d+`"`):`<strong>＋ `+W(`区画を選択`,`Select a tile`)+`</strong>`)+`</div></div>`}};function by(e,t,n){let r=+e.k[1],i=e.seed+3107,a=A(i),o=A(Math.floor((e.x+470)/960)*739+Math.floor((e.z+470)/960)*199+81),s=n!==void 0&&r>=5&&Array.from({length:12},(e,t)=>Math.PI*t/6).some(t=>I({x:e.x+220*Math.cos(t),z:e.z+220*Math.sin(t)},n)===1),c=t?[...t.around(e)].filter(t=>e.k===t.k&&t.id!==e.id&&w(e,t)<k(e)[0]*1.48).sort((t,n)=>w(t,e)-w(n,e)||t.id-n.id):[],l=Math.floor(A(i+2)*(e.k===`W7`?4:3));if(e.k===`H1`){if(a<.035)return 19;a<.24?l=18:a<.72&&(l=17)}if(e.k===`W3`&&a<.42&&(l=10+Math.floor(A(i+1)*4)),e.k===`C5`&&a<.43&&(l=14+Math.floor(A(i+1)*3)),r===7&&(a<(o<.24||c.length>=2?.59:.16)?l=A(i+3)<.5?24:25:A(i+4)<.58&&(l=20+Math.floor(A(i+5)*4))),s&&A(i+15)<.66){if(e.k===`C5`)return A(i+18)<.55?14:15;if(r===7)return A(i+16)<.65?21:20}let u=c[0]?.look;return u!==void 0&&u!==19&&!(u>=10&&u<=16)&&c.filter(e=>e.look===u).length<2&&A(i+8)<.36&&(l=u),c.length>=2&&c[0].look===l&&c[1].look===l&&(l=r===7?20+Math.floor(A(i+11)*4):(l+1)%3),l}function xy(e,t){return Number.isInteger(t)&&t>=0&&/^[HWC]/.test(e)&&(t<=2||e===`W7`&&t===3||e===`W3`&&t>=10&&t<=13||e===`C5`&&t>=14&&t<=16||e===`H1`&&t>=17&&t<=19||e[1]===`7`&&t>=20&&t<=25)}function Sy(e,t){return e.urban?(t[0]===`R`?u:t[0]===`T`?f:d)[b(t)]:t[0]==`R`?S(t).Gm:t[0]==`T`?S(t).terminal:x(t).price}var Cy=(e,t,n)=>BigInt(Math.ceil(Math.max(0,n-(e.stock[t]||0))/1e3))*BigInt(Sy(e,t)),wy=(e,t)=>(e.stock[t]||0)+(e.urban&&t!==`R8`?Math.floor(Number(e.cash)/Sy(e,t))*1e3:0),Ty=e=>e[0]==`R`?1e3:1;function Ey(e,t,n=!1){if(t<0n||t>BigInt(e.cash))throw Error(`funds`);e.cash=String(BigInt(e.cash)-t),n&&(e.spent=String(BigInt(e.spent)+t))}function e2(e,t,n){let r=Sy(e,t)*n;if(!Number.isSafeInteger(n)||n<=0||!Number.isSafeInteger(r)||!r)throw Error(`invalid`);let i=/^[HWC][1-7]$/.test(t),a=i?(e.bonus?.[t]||0)+n*(e.lv[`P`+t[1]]||0):0,o=Math.floor(a/100),s=(e.stock[t]||0)+n*Ty(t)+o,c=(e.stock.R1||0)+(i?n*(e.lv.workshop||0)*(e.urban?4e4:1e3):0);if(![s,a,c].every(Number.isSafeInteger))throw Error(`invalid`);return Ey(e,BigInt(r)),i&&((e.bonus??={})[t]=a%100,e.stock.R1=c,t[0]===`H`&&((e.arrivals??={})[t]=(e.arrivals[t]||0)+n+o)),e.stock[t]=s,o}function t2(e,t,n){let r=e.lv[t]||0,i=0,a=0;for(let o of(e.urban?p:l)[t].slice(r,r+n)){if(n===99&&BigInt(i+o)>BigInt(e.cash))break;i+=o,a++}return{total:i,count:a}}function n2(e,t,n){let{total:r,count:i}=t2(e,t,n);if(!i)throw Error(`funds`);if(Ey(e,BigInt(r),!0),e.lv[t]=(e.lv[t]||0)+i,t.startsWith(`I`))for(let n of e.items)n.k===`H`+t[1]&&(e.pop[n.id]=Math.min(g(e,n.k),e.pop[n.id]+Math.ceil(x(n.k).seats*i/20)))}function r2(e){let t={...e.stock},n=BigInt(e.cash)+BigInt(e.spent);for(let n of e.items)t[n.k]=(t[n.k]||0)+(n.mm||1);for(let[r,i]of Object.entries(t))n+=BigInt(i)*BigInt(Sy(e,r))/BigInt(Ty(r));return n}function i2(e,t,n,r=0,i,a=!1){let o=a?e=>e:C,s={k:t,x:o(n.x),z:o(n.z),id:e.next++,seed:e.next+e.seed,r};if(e.urban&&(s.parcel=!0),i){s.b={x:o(i.x),z:o(i.z)};let n=w(s,s.b);if(!n||t===`R8`&&n<12800)throw Error(`short`);let r=0,a=Math.ceil(n/2.5);s.layer=0;for(let n=0;n<a;n++){let i=I(E(s,s.b,(n+.5)/a),P(e));if(t===`R8`&&(i=0),i===1&&b(t)<3||i===2&&b(t)!==5)throw Error(`blocked`);i&&(s.layer=i===1?1:-1),r+=1+i}s.mm=t===`R8`?0:Math.round(r*n*1e3/a)}return s}function a2(e,t,n){let[r,i,a,o]=ve(t),[s,c,l,u]=e.bounds;if(r<s||i<c||a>l||o>u||!py(e,t))throw Error(`blocked`);if(!t.b&&!(e.terrain===3&&r>-290&&a<290&&i>-245&&o<245)){for(let t=r;t<=a;t+=5)for(let n=i;n<=o;n+=5)if(I({x:t,z:n},P(e)))throw Error(`blocked`)}let d=[];for(let e of n.around(t))if(e.id!==t.id){if(t.b&&e.b){let n=t.b.x-t.x,r=t.b.z-t.z;n*(e.b.z-e.z)===r*(e.b.x-e.x)&&n*(e.z-t.z)===r*(e.x-t.x)&&Math.abs(fe(e,t)-fe(e.b,t))>1e-8&&d.push(e)}else if(t.b||e.b){let n=t.b?t:e,r=t.b?e:t;r.k[0]!=`T`&&n.k!==`R8`&&he(n,r).g<-1e-5&&d.push(e)}else{let[t,n,s,c]=ve(e);t<a&&s>r&&n<o&&c>i&&d.push(e)}}return d}var o2=()=>({add:[],remove:[],cuts:[]});function s2(e,t,n=!1,r=!1,i){let a=new Set(t.remove.map(e=>e.id)),o=a.size?e.items.filter(e=>!a.has(e.id)):e.items,s=new ye(i||!t.add.length?[]:o,i,a),c={...e.stock},l=new Set(e.cuts),u=0n;if(o.length+a.size!==e.items.length)throw Error(`blocked`);for(let e of t.remove)e.k!==`R8`&&(c[e.k]=(c[e.k]||0)+(e.mm||1));for(let n of t.add){if(a2(e,n,s).length)throw Error(`blocked`);!r&&e.urban&&/^[HWC]/.test(n.k)&&n.look===void 0&&(n.look=by(n,s,P(e))),s.add(n),n.k!==`R8`&&(c[n.k]=(c[n.k]||0)-(n.mm||1))}if(t.undo)for(let[e,n]of Object.entries(t.undo.units))c[e]=(c[e]||0)-n;let d={g:0n,units:{}},f=[];for(let[t,r]of Object.entries(c))if(r<0){if(!n&&!(e.urban&&/^R[1-7]$/.test(t)))throw Error(`empty`);let i=Math.ceil(-r/Ty(t));e.urban&&t[0]===`R`&&(d.units[t]=i*1e3,d.g+=BigInt(i)*BigInt(Sy(e,t))),u+=BigInt(i)*BigInt(Sy(e,t)),c[t]+=i*Ty(t),`HWC`.includes(t[0])&&f.push([t,i])}if(e.urban&&!t.undo&&d.g)for(let n of t.remove){if(!n.b||!t.add.some(e=>e.id===n.id&&b(e.k)>b(n.k)))continue;let r=Sy(e,n.k);if(!r)continue;let i=Math.min(Math.floor(n.mm/1e3),Number(d.g/BigInt(r)))*1e3,a=BigInt(Math.floor(i/1e3)*r);d.units[n.k]=(d.units[n.k]||0)-i,c[n.k]-=i,u-=a,d.g-=a}if(r)return u;let p={...e,cash:String(u),stock:{...c},bonus:{...e.bonus},arrivals:{...e.arrivals}};for(let[t,n]of f)e2(p,t,n),p.stock[t]-=n,t[0]===`H`&&!e.lv[`I`+t[1]]&&(e.arrivals?.[t]===void 0?delete p.arrivals[t]:p.arrivals[t]=e.arrivals[t]);Ey(e,u),t.undo&&(e.cash=String(BigInt(e.cash)+t.undo.g)),Object.keys(d.units).length&&(t.paid=d),f.length&&(c=p.stock,(Object.values(p.bonus).some(Boolean)||e.bonus)&&(e.bonus=p.bonus),Object.keys(p.arrivals).length&&(e.arrivals=p.arrivals));let m=new Set(t.add.map(e=>e.id));for(let e of l)e.split(`/`).some(e=>a.has(+e)&&!m.has(+e))&&!t.cuts.includes(e)&&t.cuts.push(e);for(let e of t.cuts)l.has(e)?l.delete(e):l.add(e);return e.stock=c,e.items=t.add.length?o.concat(t.add):o,e.cuts=[...l],u}var c2=e=>({...e.paid?{undo:e.paid}:{},add:e.remove,remove:e.add,cuts:[...e.cuts]});function l2(e,t,n,r){let i=Math.min(t.x,n.x),a=Math.min(t.z,n.z),o=Math.max(t.x,n.x),s=Math.max(t.z,n.z),c=[],l=0;for(let t of e.items){let[e,n,r,u]=ve(t);if(e>o||r<i||n>s||u<a)continue;let d={...t};if(t.b){let e=me(t,[i,a,o,s]);if(!e||e[1]<=e[0])continue;if(t.k===`R8`&&(e[0]||e[1]!==1)){l++;continue}Object.assign(d,E(t,t.b,e[0])),d.b=E(t,t.b,e[1])}else if(e<i||r>o||n<a||u>s){l++;continue}d.x-=i,d.z-=a,d.b&&={x:d.b.x-i,z:d.b.z-a},c.push(d)}let u=c.filter(e=>e.k===`R8`&&e.b&&[e,e.b].every(e=>c.some(t=>t.k===`T8`&&w(t,e)<8))),d=c.filter(e=>e.k===`R8`?u.includes(e):e.k!==`T8`||u.some(t=>w(e,t)<8||w(e,t.b)<8));l+=c.length-d.length,c=d;let f=new Set(c.map(e=>e.id));return{plan:{name:r,items:c,cuts:e.cuts.filter(e=>e.split(`/`).every(e=>f.has(+e)))},excluded:l}}function u2(e,t,n,r,i){function a(e){let t=i?-e.x:e.x,a=e.z;for(let e=0;e<r;e++)[t,a]=[-a,t];return{x:n.x+t,z:n.z+a}}let o=new Map,s=new Map,c=o2();for(let n of t.items){let t=i2(e,n.k,a(n),(r+(i?4-n.r:n.r))%4,n.b?a(n.b):void 0,n.curve);n.curve&&(t.curve=!0),n.stroke!==void 0&&(o.has(n.stroke)||o.set(n.stroke,t.id),t.stroke=o.get(n.stroke)),t.seed=n.seed,t.parcel=n.parcel,t.look=n.look,s.set(n.id,t.id),c.add.push(t)}for(let e of c.add.filter(e=>e.k===`R8`))if(![e,e.b].every(e=>c.add.some(t=>t.k===`T8`&&w(t,e)<8)))throw Error(`blocked`);return c.cuts=t.cuts.map(e=>{let[t,n]=e.split(`/`);return _e(s.get(+t),s.get(+n))}),c}function d2({a:e,b:t,pin:n}){let r=w(e,t);if(r<5)throw Error(`arcSize`);let i=E(e,t,de(((n.x-e.x)*(t.x-e.x)+(n.z-e.z)*(t.z-e.z))/(r*r),.12,.88)),a=(t.x-e.x)/r,o=(t.z-e.z)/r,s=(n.z-e.z)*a-(n.x-e.x)*o,c=T(i.x-o*s,i.z+a*s),l=[e];if(Math.abs(s)>=.25){let n=Math.min(32,Math.max(3,Math.ceil(Math.sqrt(Math.abs(s)/1.6))));for(let r of[-1,1])for(let c=1;c<=n&&(r!==1||c!==n);c++){let u=r===-1?c/n-1:c/n,d=E(i,r<0?e:t,Math.abs(u)),f=s*(1-u*u);l.push(T(d.x-o*f,d.z+a*f))}}return l.push(t),{points:l,handle:c}}function f2(e,t,n,r){let i={...n,b:r,k:t,id:-1,r:0,seed:0},a=[];for(let o of e.around(i)){if(!o.b||o.k===`R8`||o.k!==t&&(+t[1]>=5||+o.k[1]>=5)||o.curve||[o,o.b].some(e=>Math.abs((e.x-n.x)*(r.z-n.z)-(e.z-n.z)*(r.x-n.x))>1e-4))continue;let e=fe(o,i),s=fe(o.b,i);e!==s&&a.push([Math.min(e,s),Math.max(e,s)])}let o=[],s=0;for(let[e,t]of[...a.sort((e,t)=>e[0]-t[0]),[1,1]])e>s&&o.push([E(n,r,s),E(n,r,e)]),s=Math.max(s,t);return o}function p2(e,t,n,r,i){let a=we(t,n,r,i);return a!==t&&w(e,a)>=5?a:void 0}function m2(e,t,n,r,i,a){let o=o2(),s=0,c=!1,l=new Set;for(let[u,d]of r){if(w(u,d)<.01)continue;let r=i2(e,n,u,0,d,i);i&&(r.curve=!0);for(let n of a2(e,r,t))n.b||!a?c=!0:l.add(n);o.add.push(r),s+=r.mm}return o.remove=[...l],{d:o,used:s,blocked:c||!o.add.length,missing:Math.max(0,s-wy(e,n))}}function h2(e){let t=e.add.filter(e=>e.b&&e.k!==`R8`);if(t.length)for(let e of t)e.stroke=t[0].id}function g2(e,t){let n=new Set(t.flatMap(e=>e.b&&e.stroke!==void 0?[e.stroke]:[])),r=new Set(t);if(n.size)for(let t of e)t.b&&t.stroke!==void 0&&n.has(t.stroke)&&r.add(t);return[...r]}var _2=[[3,6],[6,3],[6,6],[12,6],[6,12],[12,12]];function v2(e,t,{a:n,b:r},i,a,o){let s=w(n,r);if(s<20)throw Error(`gridSize`);let c=Math.round(Math.atan2(r.z-n.z,r.x-n.x)*4/Math.PI)*Math.PI/4,l=Math.round(Math.cos(c)*1.414),u=Math.round(Math.sin(c)*1.414),d=Math.hypot(l,u),[f,p]=_2[a].map(e=>Math.ceil((e*40+o)/d/2.5)*2.5),m=((i.z-n.z)*l-(i.x-n.x)*u)/d,h=Math.max(1,Math.round(s/d/f)),g=Math.max(1,Math.round(Math.abs(m)/d/p));if(Math.max(h,g)>12)throw Error(`gridLimit`);let _=(e,t)=>{let r=t*p*(m>=0?1:-1);return T(n.x+l*f*e-u*r,n.z+u*f*e+l*r)},v=[];for(let n=0;n<=h;n++)v.push(...f2(e,t,_(n,0),_(n,g)));for(let n=0;n<=g;n++)v.push(...f2(e,t,_(0,n),_(h,n)));return{edges:v,cols:h,rows:g}}function y2(e,t,n){if(e.items.length>400)return null;let r=xe({...e,cuts:[...e.cuts,n]}),i=0,a=new Set;for(let e of r.values())for(let t of e)a.add(t.to.id);let o=new Set;for(let[e,n]of t.net){n.length&&!r.has(e)&&i++;for(let e of n)a.has(e.to.id)||o.add(e.to.id)}return i+=o.size}function b2(e,t,n,r){let i=(t.trips.get(n.id)||[])[r];if(!i)return;let a=[],o=0,s=0,c=new Map(e.items.map(e=>[e.id,e]));for(let e of i.r.edges){let n=c.get(e.id);if(n?.b){s+=e.l,a.push({...n,...E(n,n.b,e.from),b:E(n,n.b,e.to)});for(let n of t.lanes.get(e.id)||[])Math.max(e.from,e.to)>n.from&&Math.min(e.from,e.to)<n.to&&(o=Math.max(o,n.pressure))}}return{parts:a,peak:o,length:s,to:i.r.to}}function x2(e,t,n,r=!1){let i=w(e,t);return(i/(r?40:1)).toFixed(1)+` m　`+m.filter(e=>e.width&&(r?[40,80,80,160][e.id]:e.width)<=i&&e.id<4).map(e=>n?e.name:[`Walk`,`Hover`,`Road`,`Express`][e.id]).join(` / `)}function S2(e,t,n){let r=me({...n,...e,b:t},ve(n));if(!r)return!1;let i=j(t);return j(n)>e.h+(i-e.h)*(i>e.h?r[0]:r[1])}function C2(e,t){let n={},r=0,i=0;for(let e of t.add)e.k!==`R8`&&(n[e.k]=(n[e.k]||0)+(e.mm||1));for(let[t,a]of Object.entries(n)){let n=Math.max(0,a-(e.stock[t]||0));t[0]===`R`?r+=Math.ceil(n/1e3):i+=n}return{len:r,n:i}}function w2(e,t,n){return[...t.around(n)].filter(t=>n.id!==t.id&&R(n,t,P(e))&&!e.cuts.includes(_e(n.id,t.id)))}function T2(e,t,n){let r=w2(e,t,n),i=r.filter(e=>e.k===`R1`),a=new Map,o=r.filter(e=>e.k===`R`+n.k[1]&&e.b).map(e=>({track:e,t:fe(n,e),m:0})),s=new Map;for(;o.length;){o.sort((e,t)=>t.m-e.m);let{track:r,t:i,m:c}=o.pop(),l=r.id+`@`+i;if((s.get(l)??1/0)<=c)continue;s.set(l,c);let u=w2(e,t,r).filter(e=>e!==n&&(e.k===n.k||e.k===r.k)).map(t=>({item:t,link:R(r,t,P(e))})).sort((e,t)=>Math.abs(e.link[0]-i)-Math.abs(t.link[0]-i));for(let e of[-1,1])for(let{item:t,link:n}of u){if((n[0]-i)*e<0)continue;let s=c+Math.abs(n[0]-i)*w(r,r.b);if(t.b)o.push({track:t,t:n[1],m:s});else{s<(a.get(t.id)?.distance??1/0)&&a.set(t.id,{item:t,distance:Math.round(s)});break}}}return{walk:i,neighbors:[...a.values()]}}function E2(e,t){let n=new Set;if(e.lv.local)for(let e of t.trips.values())for(let{r:t}of e)e4(t)&&n.add(t.to.id);return n}function e4(e){return e.to.k[0]===`C`&&+e.to.k[1]<=2&&e.edges.every(e=>e.k===0)&&e.edges.reduce((e,t)=>e+t.l,0)<=300}function t4(e){return e.journal??={notes:{},built:{},places:[],skyline:{}}}function n4(e,t){let n=t4(e),r=new Set(t.remove.map(e=>e.id));for(let i of t.add)r.has(i.id)||!i.b&&n.built[i.id]==null&&(n.built[i.id]=Math.round(e.age*3600));if(n.bridge||!t.add.some(e=>e.layer===1)&&!t.cuts.length)return;let i=[...new Set([...t.add,...e.items].filter(e=>e.b&&e.layer===1))],a=P(e),o=new Set(e.cuts),s=[];for(let e of i)for(let t of[e,e.b])I(t,a)||s.push({i:e,at:t,m:0,start:t});let c=new Set;for(let t=0;t<s.length;t++){let{i:r,at:l,m:u,start:d}=s[t],f=r.id+`@`+(l===r);if(c.has(f))continue;c.add(f);let p=l===r?r.b:r,m=w(l,p),h=Math.ceil(m/2.5),g=u;for(let e=0;e<h;e++)I(E(l,p,(e+.5)/h),a)===1&&(g+=m/h);if(!I(p,a)&&w(d,p)>2.5&&g>0){n.bridge={m:Math.round(g),pop:Math.floor(g4(e))};return}for(let e of i){if(e===r||o.has(_e(r.id,e.id)))continue;let t=w(p,e)<.01?e:w(p,e.b)<.01?e.b:void 0;t&&R(r,e,a)&&s.push({i:e,at:t,m:g,start:d})}}}function r4(e){let t=Array(96).fill(0);for(let n of e.items){if(n.b)continue;let r=k(n)[0],i=t=>Math.floor((t-e.bounds[0])/(e.bounds[2]-e.bounds[0])*96);for(let e=Math.max(0,i(n.x-r/2));e<=Math.min(95,i(n.x+r/2));e++)t[e]=Math.max(t[e],Math.round(j(n)))}return t}function i4(e,t){let n=e.items.filter(t=>t.k[0]===`H`&&e.pop[t.id]>=1).sort((e,t)=>Math.hypot(t.x,t.z)-Math.hypot(e.x,e.z));for(let r of n.slice(0,1)){let[n,i]=k(r);for(let a of[1,-1])for(let o of[T(r.x,r.z+a*(i/2+2)),T(r.x+a*(n/2+2),r.z)])if(!(o.x<e.bounds[0]||o.z<e.bounds[1]||o.x>e.bounds[2]||o.z>e.bounds[3]||I(o,P(e)))&&![...t.around({...r,...o})].some(e=>!e.b&&pe(o,e)<.01))return{...o,h:1.7,pitch:9,yaw:Math.atan2(r.x-o.x,o.z-r.z)*180/Math.PI,fov:68}}}function a4(e){let t=Array(7).fill(0);for(let n of e.items)`HWC`.includes(n.k[0])&&t[n.k[1]-1]++;let n=Math.max(...t);return n?`S`+(t.indexOf(n)+1):`—`}function o4(e){let t=document.createElement(`canvas`);return t.width=512,t.height=Math.round(512*e.height/e.width),t.getContext(`2d`).drawImage(e,0,0,t.width,t.height),t.toDataURL(`image/jpeg`,.78)}function s4(e,t){if(!t.b)return``;let n=t=>Number((t/(e.urban?40:1)).toFixed(e.urban?2:0)),r=w(t,t.b);if(t.k===`R8`||(t.mm??0)/1e3-r<.5)return n(r)+` m`;let i=Math.ceil(r/2.5),a=0,o=0;for(let n=0;n<i;n++){let s=I(E(t,t.b,(n+.5)/i),P(e));s===1&&(a+=r/i),s===2&&(o+=r/i)}return[n(r-a-o)+`m`,a?`≈`+n(a)+`m ×2`:``,o?`▲`+n(o)+`m ×3`:``].filter(Boolean).join(` + `)}function c4(t,n){return 1+(t.lv[n]||0)*(e.skills.find(e=>e.id===n)?.gain??e.special.gain)}var l4=t=>e.factor*t/(1+t/e.knee)**e.alpha,u4=t=>e.fillHours/c4(t,`settle`);function d4(e){return!!e.epoch&&e.epoch.routing!==4}function f4(e,t){return d4(e)?u4(e)/8:(e.items.length>=2048?25:e.items.length>=256?15:e.items.length>16?10:1)*2**Math.max(0,1+Math.floor((t-240)/24))/3600}function p4(e,t,r){let i=e.pop[t.id]||0;if(!r)return i;let a=g(e,t.k);if(d4(e))return a-(a-i)*Math.exp(-r/u4(e));let o=(a-i)*2**(-r*3600*c4(e,`settle`)/n[t.k[1]-1]);return o<.5?a:a-o}function m4(e,t){let n=t*c4(e,`yield`);return d4(e)?l4(n):n*3600}function h4(t,n,r=0,i,a,c,l=1/0){let u=d4(t),d=0,f=new Map,p=new Map,h=new Map,_=[],v=new Map,y=c4(t,`turn`),b=c4(t,`speed`),S=c4(t,`capacity`),C=e=>S*(e>=4&&e<=6?1+(t.lv.train||0)*.1:1),w=(e,n)=>e===n?0:m[e].wait/(n<0?1:1+(t.lv.relay||0)*.1),T=e=>e.edges.some(e=>e.k===4),E=!1;for(let[a,s]of n){let n=x(a.k),c=p4(t,a,r);!u&&s.length&&(d+=c),i?.set(a.id,u||!s.length?0:c*o);for(let r of[!0,!1]){let i=s.filter(e=>e.to.k[0]===`W`===r),o=c*n.out*(r?e.work:e.shop);if(!(!i.length||o<=0)){for(let{to:e}of i)if(!v.has(e)){let n=x(e.k);v.set(e,g(t,e.k)*y/(r?n.workHours:n.shopHours))}i.length>1&&(E=!0),_.push({options:i,a:o,h:a,r:i[0],w:r})}}}let D=[],O=new Map,k=E?5:1;function A(e){let t=0,n=1,r=-1;for(let i of e.edges){let e=m[i.k],a=(O.get(Ce(i))||0)/(e.cap*C(i.k));t+=((e.kph?i.l/1e3/e.kph/b:0)+w(i.k,r))*(1+.6*a**3),n=Math.max(n,a),r=i.k}return(1+t)**2*n}let j=new Map(v);for(let e=0;e<k;e++){if(e){for(let[t,n]of h)O.set(t,e===1?n:((O.get(t)||0)+n)/2);h.clear();for(let[e,t]of j)v.set(e,t);D=[]}let t=l/2,n=_.map(e=>({...e}));for(let e=0;n.length&&e<16;e++){let e=new Map,r=[];for(let i of n){let n=i.options.filter(e=>v.get(e.to)>1e-8&&(t>1e-8||!T(e)));if(!n.length)continue;let a=new Set,o=[];for(let e of n)(a.size!==4||a.has(e.to))&&(a.add(e.to),o.push(e));let s=o.map(e=>x(e.to.k).appeal/A(e)/o.filter(t=>t.to===e.to).length),c=s.reduce((e,t)=>e+t,0);o.forEach((t,n)=>{let a=i.a*s[n]/c;r.push({q:i,b:{h:i.h,w:i.w,r:t,a}}),e.set(t.to,(e.get(t.to)||0)+a)})}if(!r.length)break;for(let{b:t}of r)t.a*=Math.min(1,v.get(t.r.to)/e.get(t.r.to));if(Number.isFinite(t)){let n=r.reduce((e,{b:t})=>e+(T(t.r)?t.a:0),0);if(n>t)for(let{b:e}of r)T(e.r)&&(e.a*=t/n);t=Math.max(0,t-n),e.clear();for(let{b:t}of r)e.set(t.r.to,(e.get(t.r.to)||0)+t.a)}for(let{q:e,b:t}of r){e.a-=t.a,D.push(t);for(let e of t.r.edges){let n=Ce(e);h.set(n,(h.get(n)||0)+t.a)}}for(let[t,n]of e)v.set(t,Math.max(0,v.get(t)-n));n=n.filter(e=>e.a>1e-8)}}let M=0;for(let n of[!0,!1])for(let{h:o,r:l,w:d,a:_}of D){if(d!==n)continue;let v=0,S=0,T=-1;for(let e of l.edges){let t=m[e.k],n=h.get(Ce(e))/(C(e.k)*t.cap);if(v=Math.max(v,n),S+=((t.kph?e.l/1e3/t.kph/b:0)+w(e.k,T))*(1+.6*n**3),T=e.k,a){let t=a.get(e.id)??[],r=Math.min(e.from,e.to),i=Math.max(e.from,e.to);t.some(e=>e.from===r&&e.to===i)||t.push({from:r,to:i,pressure:n}),a.set(e.id,t)}f.set(e.id,Math.max(f.get(e.id)||0,Math.min(1,n)))}let E=x(o.k),D=x(l.to.k),O=_/Math.max(1,v)/(1+2*S*.23*E.out);if(d){let n=p4(t,o,r);p.set(o,(p.get(o)||0)+O/(n*e.work*E.out))}else O*=e.baseShop+(1-e.baseShop)*(p.get(o)||0);let k=O*(d?D.jobG*c4(t,`work`):D.shopG*c4(t,`shop`))*(c4(t,`S`+o.k[1])+c4(t,`S`+l.to.k[1]))/2;if(c&&O>0){let e=c.get(o.id)||[],t=e.find(e=>e.r===l);t?t.n+=O:e.push({r:l,n:O}),c.set(o.id,e)}let A=1+(!d&&p.get(o)?(t.lv.link||0)*.02:0)+(!d&&e4(l)?(t.lv.local||0)*.03:0)+(d&&+o.k[1]<=3&&+l.to.k[1]>=5?(t.lv.duet||0)*.03:0);M+=k*A,i&&i.set(o.id,(i.get(o.id)||0)+k*A*(u?1:s)),f.set(l.to.id,(f.get(l.to.id)||0)+O*(d?D.workHours:D.shopHours)/(g(t,l.to.k)*y))}let N=u?M:d*o+M*s;return{rate:m4(t,N),flow:f,gross:M,production:N}}function g4(e){return Object.values(e.pop).reduce((e,t)=>e+t,0)}function _4(e){let t=e.items.filter(e=>e.k[0]===`H`),n={...e.pop};e.pop={};for(let r of t)e.pop[r.id]=n[r.id]||0,delete n[r.id];e.waiting+=Object.values(n).reduce((e,t)=>e+t,0);for(let n of t){let t=Math.min(e.waiting,g(e,n.k)-e.pop[n.id]);e.waiting-=t,e.pop[n.id]+=t}}var v4=class{c;net;index;rate=0;flow=new Map;lanes=new Map;trips=new Map;contributions=new Map;stationary=!1;vacancies=[];growing=new Map;fixedProduction=0;rewardNotice=0;award(){let e=this.c;e.peak=Math.max(e.peak,Math.floor(g4(e)));let t=0;for(let[n,r]of a){if(n>e.peak)break;n<=(e.rewardedThrough??0)||(t+=r,e.rewardedThrough=n)}t&&(e.cash=String(BigInt(e.cash)+BigInt(t)),this.rewardNotice+=t)}constructor(e,t){this.c=e,this.index=t??new z(e),this.net=this.index.routes,this.refresh(!1)}refresh(e=!0,t){let n=this.c;if(!e&&this.stationary)return;if(e){if(delete n.epoch,t&&this.stationary){for(let e of t.remove)e.k[0]===`H`&&(n.waiting+=n.pop[e.id],delete n.pop[e.id]);for(let e of t.add)if(e.k[0]===`H`){let t=Math.min(n.waiting,g(n,e.k));n.waiting-=t,n.pop[e.id]=t}}else _4(n);if(t&&n.arrivals)for(let e of t.add)e.k[0]===`H`&&!t.remove.some(t=>t.id===e.id)&&(n.arrivals[e.k]||0)>(n.stock[e.k]||0)&&(n.arrivals[e.k]--,n.pop[e.id]=Math.min(g(n,e.k),n.pop[e.id]+Math.ceil(x(e.k).seats*(n.lv[`I`+e.k[1]]||0)/20)))}let r=e&&t?this.index.patch(n,t,this.vacancies):void 0,i;if(e&&!t&&(this.index=new z(n)),this.net=this.index.routes,r){for(let e of r.seen)this.flow.delete(e.id),this.lanes.delete(e.id),this.trips.delete(e.id),this.contributions.delete(e.id);let e=h4(n,r.patch,0,this.contributions,this.lanes,this.trips);for(let[t,n]of e.flow)this.flow.set(t,n);let t=0;for(let e of n.items)e.k[0]===`H`&&(t+=this.contributions.get(e.id)||0);i=m4(n,t)}else{this.contributions.clear(),this.lanes.clear(),this.trips.clear();let e=h4(n,this.net,0,this.contributions,this.lanes,this.trips);this.flow=e.flow,i=e.rate}for(let e of this.trips.values())e.sort((e,t)=>t.n-e.n);if(this.vacancies=n.items.filter(e=>e.k[0]===`H`&&n.pop[e.id]<g(n,e.k)),this.stationary=this.vacancies.length===0,this.growing.clear(),this.fixedProduction=0,!this.stationary){let e=this.index.connected(this.vacancies);for(let[t,n]of this.net)e.has(t)?this.growing.set(t,n):this.fixedProduction+=this.contributions.get(t.id)||0}this.award(),n.epoch||={routing:4,offset:0,left:i,right:this.future(i,0)};let a=n.epoch;this.rate=a.left+(a.right-a.left)*(a.offset%1),n.high=Math.max(n.high,this.rate)}future(e,t){if(!this.growing.size)return e;let n=h4(this.c,this.growing,f4(this.c,t));return m4(this.c,n.production+this.fixedProduction)}tick(e){let t=this.c,n=Math.max(0,e-t.last)/36e5;t.last=Math.max(t.last,e);let r=d4(t);t.play&&n&&this.accrue(n,e),r&&(delete t.epoch,this.stationary=!1,this.refresh(!1))}accrue(e,t){let n=this.c,r=n.epoch,i=d4(n)?128:432,a=e,o=0;n.age+=e;let s=this.vacancies;function c(e){for(let t of s)n.pop[t.id]=p4(n,t,e)}for(;a>0&&r.offset<i&&r.left!==r.right;){let e=Math.floor(r.offset)+1,t=f4(n,e-1),s=Math.min(a,(e-r.offset)*t),l=r.left+(r.right-r.left)*(r.offset%1);r.offset=s===a?Math.min(e,r.offset+s/t):e,this.rate=r.left+(r.right-r.left)*(r.offset-e+1),o+=s*(l+this.rate)/2,a-=s,c(s),r.offset===e&&(r.left=r.right,r.right=r.offset>=i?r.left:this.future(r.left,e))}a>0&&(o+=a*this.rate,c(a));let l=Math.floor(o),u=n.frac+(o-l),d=BigInt(l)+BigInt(Math.floor(u));n.frac=u%1,n.cash=String(BigInt(n.cash)+d),n.earned=String(BigInt(n.earned)+d),n.high=Math.max(n.high,this.rate),this.award();for(let e of[1e4,1e6,le,1e8])n.peak>=e&&!n.milestones[e]&&(n.milestones[e]=t,t4(n).skyline[e]=r4(n))}};function y4(e){let t=L(`Meridian`,13,e);t.cash=`700000000`;let n=o2();for(let e of[-800,800]){n.add.push(i2(t,`T5`,T(e,700))),n.add.push(i2(t,`R4`,T(e-370,700),0,T(e+370,700)));for(let r of[-1,1])for(let i of[-1,1]){let a=e<0?`H7`:r===1?`W7`:`C7`,o=i2(t,a,T(e+i*165,700+r*167.5));e<0&&(t.pop[o.id]=x(a).seats),n.add.push(o)}}return n.add.push(i2(t,`R5`,T(-800,700),0,T(-800,375)),i2(t,`R5`,T(-800,375),0,T(800,375)),i2(t,`R5`,T(800,375),0,T(800,700))),s2(t,n,!0),t.cam={...t.cam,x:0,z:600,pitch:78,h:1440,yaw:0},t.views.unshift({name:`Meridian`,time:e,x:-760,z:732,h:6,yaw:-50,pitch:0,fov:70}),t}function b4(e){let t=e.c.items.filter(e=>e.k===`T5`),n=m[4].cap*(1+.1*(e.c.lv.train||0)),r={...e.c,items:e.c.items.filter(e=>e.k!==`R5`)},i=i2(r,`R4`,T(-430,700),0,T(430,700));r.items.push(i);let a=xe(r),o=new Map([...e.net].map(([e,t])=>[e,[...t,...(a.get(e)||[]).filter(e=>e.edges.some(e=>e.id===i.id))]]));function s(t){let n=new Map,r=new Map,{rate:a}=h4(e.c,o,0,void 0,r,n,t),s=0,c=0;for(let e of n.values())for(let{r:t,n}of e)t.edges.some(e=>e.k===4)?s+=n*2:t.edges.some(e=>e.id===i.id)&&(c+=n*2);return{flow:s,viaRoad:c,rate:a,pressure:Math.max(0,...(r.get(i.id)||[]).map(e=>e.pressure))}}let c=s(1/0),l=s(n);return{stops:t.length,throughput:c.flow,limit:n,served:l.flow,open:c,capped:l}}var x4={H1:[[[0,0,22,15,1]],[[-12,-11,21,14,1],[7,-9,9,10,.49]],[[-11,5,14,17,1],[11,5,14,17,.8]]],W1:[[[2,0,26,16,1]],[[-9,-7,20,17,1],[11,-12,9,12,.62]],[[-12,3,15,25,1],[5,-5,18,9,.53]]],C1:[[[0,4,26,12,.8]],[[-11,-6,21,21,1]],[[-10,0,14,15,.85],[10,0,14,15,.85]]],H2:[[[0,-16,41,18,1],[0,16,41,18,.78]],[[-14,-24,28,17,.72],[10,0,31,16,1],[-7,26,30,18,.86]],[[0,-26,52,15,1],[-19,3,14,39,.7],[19,3,14,39,.7]]],W2:[[[1,-12,42,26,1],[-12,17,22,18,.56]],[[-17,5,19,45,1],[17,5,19,45,.86]],[[-10,0,31,53,.48],[16,-13,14,23,1]]],C2:[[[0,25,53,18,1],[0,0,36,18,.64]],[[-6,-19,45,19,1],[-19,10,17,32,.61]],[[-15,-4,20,56,1],[14,10,20,34,.75]]],H3:[[[0,-25,58,20,1],[0,0,66,20,.68],[0,25,76,20,.4]],[[-23,-11,29,40,1],[21,10,31,38,.72]],[[0,-33,70,17,1],[-27,2,20,44,.65],[27,2,20,44,.64],[0,34,33,14,.32]]],W3:[[[0,-5,66,25,1],[-12,23,36,17,.38]],[[0,0,38,53,1],[-35,0,18,42,.33],[35,0,18,42,.33]],[[-23,-8,27,49,1],[23,8,27,49,.84]]],C3:[[[0,0,74,54,1]],[[-27,0,31,40,.72],[27,0,31,40,1]],[[0,-26,66,22,1],[0,0,78,20,.67],[0,26,85,20,.37]]]};function S4(e){return Math.floor(A(e.seed+73)*3)}function C4(e,t){for(;S4(e)!==t;)e.seed++}function w4(e,t,n,r,i,a,o,s,c,l,u=0){let d=`HWC`.indexOf(t.k[0]),f=Number(t.k[1]),p=S4(t),m=x4[t.k][p],h=t.r*Math.PI/2,g=Math.cos(h),_=Math.sin(h),v=j(t),y=0xdbe3e8,b=8689577,x=4279900,S=2176844,C=(A(t.seed+30)-.5)*f*3,w=(A(t.seed+67)-.5)*f*3;function T(n,r,a,o,s,c,l,u=0,d=0,f=0){n+=C,r+=w,e.box(t.x+n*g-r*_,a,t.z+n*_+r*g,o,c,s,i?l===y?8554119:l===S?3422530:5658974:l,h+f,u,i?0:d)}function E(e,t,n,r,i,a,o,s){T((e+n)/2,(t+r)/2,a,Math.hypot(n-e,r-t),i,o,s,0,0,Math.atan2(r-t,n-e))}for(let e of o){let i=(e.x-t.x)*g+(e.z-t.z)*_-C,a=(e.z-t.z)*g-(e.x-t.x)*_-w,o=1/0,s=0,c=0;for(let[e,t,n,r]of m)for(let[l,u]of[[e,t+r/2],[e,t-r/2],[e+n/2,t],[e-n/2,t]]){let e=Math.hypot(l-i,u-a);e<o&&(o=e,s=l,c=u)}if(r&&n&&l){let n={x:t.x+(s+C)*g-(c+w)*_,z:t.z+(s+C)*_+(c+w)*g};l.some(e=>Math.hypot(e.door.x-n.x,e.door.z-n.z)<1)||l.push({door:n,street:e,angle:Math.atan2(e.z-n.z,e.x-n.x),seed:t.seed})}if(E(i,a,s,c,3.6,.03,.07,9675439),n&&E(i,a,s,c,.23,.105,.014,0xa5c9cb),d===1&&n){let e=Math.atan2(c-a,s-i);for(let t of[-1,1]){let n=t*Math.sin(e),r=-t*Math.cos(e);E(i+n,a+r,s+n,c+r,.16,.109,.008,4543331)}}}for(let[e,[i,o,l,h,g]]of m.entries()){let m=v*g,_=d===2?Math.min(l,h)*.32:d===1?.78:Math.min(l,h)*.16,C=d===2&&p===1&&f===1,w=C?-1:_;if(T(i,o,0,l+3.3,h+3.3,.12,x,_+.8),T(i,o,.12,l+1.2,h+1.2,.78,b,w),T(i,o,.9,l,h,m-1,S,w,r),n&&u&&T(i,o+Math.sign(u)*(h*.5+.05),.71,l*.7,.1,.43,b,0,-Math.abs(u)*.1),T(i,o,m-.3,l+1.2,h+1.2,.68,y,w),T(i,o,m+.38,l-1.2,h-1.2,.16,0xb1bec9,w),d===0){T(i+1,o,m+.54,l*.43,h*.43,.48,x,1);for(let e of[-1,1])T(i+1+e*l*.1,o,m+1.02,l*.175,h*.37,.12,4349558,.35)}else if(d===1){T(i,o,m+.54,l*.56,h*.63,.4,x,.32);for(let e=-2;e<=2;e++)T(i+e*l*.1,o,m+.94,l*.064,h*.55,.59,b,.25)}else T(i,o,m+.54,l*.69,h*.72,.7,b,-1),T(i,o,m+1.24,l*.57,h*.6,.55,4350586,-1),T(i,o,m+1.79,l*.4,h*.44,.18,9679809,-1);!e&&s&&T(i-l*.3,o,m+.54,l*.25,h*.5,1+Math.ceil(s/3),y,.62);for(let e of[-1,1])if(C)T(i,o+e*h*.5,m-.15,2,.3,.37,a,0,-.4);else for(let t of[-1,1])T(i+t*(l/2-_-.1),o+e*(h/2-.14),m-.26,Math.max(.8,_*.95),.31,.42,a,0,-.6,-t*e*Math.PI/4);if(n){for(let e=1;e<Math.round(m/3.8);e++)T(i,o,e*m/Math.round(m/3.8),l+.4,h+.4,d===1?.18:.5,y,w);for(let e of[-1,1]){for(let t=-1;t<=1;t+=2)T(i+t*(l/2-_-.45),o+e*h*.5,.82,.64,.62,m-.9,y,.11),T(i+e*l*.5,o+t*(h/2-_-.5),.82,.7,.73,m-.9,b);if(d===1)for(let t=-2;t<=2;t++)T(i+t*l*.14,o+e*h*.5,1,.38,.63,m-.86,b);let t=o+e*h/2;T(i,t,.1,4.4,3,.28,b,.26);for(let n of[-1,1])T(i+n*2,t+e*1,.38,.07,.07,.98,b),T(i+n*2,t+e*.7,1.36,.09,1.2,.07,y);T(i,t,.32,3.9,1.7,2.86,y,.35),T(i,t+e*.9,.35,2.7,.22,2.46,x),T(i,t+e*1.02,.36,2,.08,2.26,S),T(i,t+e*1.1,.4,.09,.04,2.2,b),T(i,t+e*1.35,3.16,d===2?l*.79:5.1,d===2?4.4:2.9,.29,y,.21),T(i,t+e*1.15,2.91,d===2&&c?3.1:1.15,.17,.14,a,0,r?-.52:0);for(let e of[-1,1])T(i+e*l/2,o,.2,1.6,3,2.82,b,.16);r&&T(i,t+e*2,.12,3.4,2,.03,0x9cafa8,.6,-.13)}if(t.id<=4&&e===0){let e=[``,`010110010010111`,`111001111100111`,`111001111001111`,`101101111001001`][t.id];for(let t of[-1,1]){T(i-1.48*t,o+t*(h*.5+.91),1.72,.7,.14,1.03,x);for(let n=0;n<e.length;n++)e[n]===`1`&&T(i-1.48*t+(n%3-1)*t*.16,o+t*(h*.5+1),2.47-Math.floor(n/3)*.16,.14,.05,.15,y)}}t.seed%5==0&&T(i+l*.26,o-h*.5-.05,m-2.1,l*.13,.09,1.3,0xb5c6ce)}}for(let e=1;e<m.length;e++){let[t,n,,,r]=m[e-1],[i,a,,,o]=m[e],s=d===1&&f>=2&&p===f-1?v*Math.min(r,o)*.61:.1;E(t,n,i,a,4,s,2.74,x),E(t,n,i,a,4.4,s+2.74,.3,y)}}function T4(e,t){let n=oe(`Arcadia`,7,e);n.cash=`1200000000`;let r=[],i=(e,t,i,a)=>r.push(i2(n,e,T(t,i),0,T(a,i)));n.views=[];for(let a=1;a<=3;a++){let o=490+a*230;i(`R1`,-635,o,635);for(let i=0;i<3;i++){for(let e=0;e<3;e++){let t=`HWC`[i]+a,s=i2(n,t,T((i-1)*420+(e-1)*132,o-x(t).depth/2-Math.ceil(m[0].width/5)*2.5));C4(s,e),i||(n.pop[s.id]=x(t).seats),r.push(s)}n.views.push({name:`S`+a+` `+(t?[`住宅`,`職場`,`商業`]:[`Homes`,`Work`,`Shops`])[i],x:(i-1)*420,z:o+74,h:13+a*10,pitch:-10,yaw:0,fov:84,time:e})}}for(let e=0;e<7;e++){let t=380-e*63;if(i(`R`+(e+1),780,t,1520),e>=4)for(let i of[800,1500])r.push(i2(n,`T`+(e+1),T(i,t)))}r.push(i2(n,`T8`,T(1500,-95)));for(let[e,t]of[840,1020,1290].entries()){let i=[`H1`,`H3`,`H7`][e],a=i2(n,i,T(t,380+x(i).depth/2+Math.ceil(m[0].width/5)*2.5));n.pop[a.id]=x(i).seats,r.push(a)}return n.views.unshift({name:t?`道幅と住宅`:`Road scale`,x:1560,z:423,h:21,pitch:0,yaw:-73,fov:70,time:e}),s2(n,{...o2(),add:r},!0),n.cam={...n.cam,x:0,z:900,pitch:62,yaw:0,h:760},n}var E4=0xdce5eb,e3=8557735,t3=3688542,n3=1321794,r3=[4779675,0xffb13f,5688063,6482687],i3=[0xb7c4ce,0xb7c4ce,0xb7c4ce,6482687],a3={value:.86},o3={value:1},s3=class{pos=[];colors=[];indices=[];uv=[];lit=[];finishes=[];box(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=o===n3||o===2176844?3:o===e3||o===8689577?2:+(o===E4||o===0xdbe3e8),d=new ps(o),f=Math.cos(s),p=Math.sin(s),m=Math.min(c,r*.35,a*.35),h=r/2,g=a/2,_=c<0?Array.from({length:16},(e,t)=>[h*Math.cos(t*Math.PI/8),g*Math.sin(t*Math.PI/8)]):m?[[-h+m,-g],[h-m,-g],[h,-g+m],[h,g-m],[h-m,g],[-h+m,g],[-h,g-m],[-h,-g+m]]:[[-h,-g],[h,-g],[h,g],[-h,g]],v=([r,i],a,o,s,c)=>{this.pos.push(e+f*r-p*i,t+a,n+p*r+f*i),this.colors.push(d.r,d.g,d.b),this.uv.push(o,s),this.lit.push(c),this.finishes.push(u)};for(let e=0;e<_.length;e++){let t=_[e],n=_[(e+1)%_.length],r=this.pos.length/3,a=Math.round(Math.hypot(n[0]-t[0],n[1]-t[1])/1.6),o=Math.max(1,Math.round(i/3.5));v(t,0,0,0,l),v(t,i,0,o,l),v(n,i,a,o,l),v(n,0,a,0,l),this.indices.push(r,r+1,r+2,r,r+2,r+3)}let y=this.pos.length/3;_.forEach((e,t)=>{v(e,i,0,0,Math.min(0,l)),t>1&&this.indices.push(y,y+t,y+t-1)})}mesh(){let e=new pl;for(let[t,n,r]of[[`position`,this.pos,3],[`color`,this.colors,3],[`uv`,this.uv,2],[`lights`,this.lit,1],[`finishId`,this.finishes,1]])e.setAttribute(t,new Ec(n,r));e.setIndex(this.indices),e.computeVertexNormals();let t=new tf({vertexColors:!0,roughness:.68});t.onBeforeCompile=e=>{e.uniforms.windowTint=a3,e.uniforms.windowGain=o3,e.vertexShader=`attribute float lights; attribute float finishId; varying vec3 win; varying float finish;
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
 }`)};let n=new gu(e,t);return n.castShadow=n.receiveShadow=!0,n}};function c3(e,t,n,r,i,a=[],o=0,s=!1,c,l=0){let[u,d]=k({...t,r:0}),f=j(t),p=`HWCT`.indexOf(t.k[0]),m=+t.k[1],h=A(t.seed),g=t.r*Math.PI/2,_=i&&i!=t.k[0],v=i3[p],y=_||!r?0:p+1+Math.min(1,r)*.29,b=(n,r,i,a,o,s,c,l=0,u=1.4)=>e.box(t.x+n*Math.cos(g)-r*Math.sin(g),i,t.z+n*Math.sin(g)+r*Math.cos(g),a,s,o,_?c===E4?7566713:c===n3?3553338:c===t3?2698544:4803405:c,g,u,_?0:l);function x(n,r,a,o,s,c){let l=Math.min(o,s),u=Math.min(i?2.5:1.65,l*(i?.095:.063)),d=Math.max(c,u*.9);for(let c of[-1,1])for(let f of[-1,1]){let m=n+c*(o/2-d/2-u*.36),h=r+f*(s/2-d/2-u*.36);e.box(t.x+m*Math.cos(g)-h*Math.sin(g),a-.36,t.z+m*Math.sin(g)+h*Math.cos(g),Math.min(l*.45,d*1.414+u*.8),.65,u,r3[p],g-c*f*Math.PI/4,0,i?-1:-.5)}}if(m<=3&&p<3)return w4(e,t,n,y,!!_,r3[p],a,o,s,c,l);if(b(0,0,.04,u-.4,d-.4,.46,t3,0,3),p===3){b(0,0,.5,13,12,8,n3,y),b(0,0,8.5,14,14,1,v,-1);return}if(n)for(let e of[-1,1]){b(0,e*d*.44,.48,10,d*.105,.23,e3),b(0,e*d*.413,.6,6,1.2,3.3,n3),b(0,e*d*.43,3.86,9,4,.38,E4),b(0,e*d*.452,3.72,8,.3,.15,v,_?0:-1),b(e*u*.466,0,.48,u*.065,9,.21,e3),b(e*u*.44,0,.6,1.2,5.7,3.16,n3),b(e*u*.45,0,3.8,3,8,.4,E4);for(let t of[-2.6,2.6])b(e*u*.45,t,.68,.2,.21,3.1,v,_?0:-1)}function S(e,t,r,i,a,o){let s=Math.min(i,a)*[.19,.055,.31][p];b(e,t,r,i,a,o,n3,y,s);let c=r+o>=f*.72;if(b(e,t,r+o,i+1,a+1,.65,E4,0,s),c&&!_&&x(e,t,r+o+.65,i+1,a+1,s),o>34&&(b(e,t,r+o-.65,i+.2,a+.2,.46,e3,0,s),p===1&&(b(e,t,r+o+.6,i*.46,a*.55,o*.044,e3),b(e,t,r+o+o*.045,i*.47,a*.56,.65,E4))),!n){r+o>=f*.8&&b(e,t,r+o+.65,i*[.6,.35,.56][p],a*.54,1.5,e3,0,s);return}let l=Math.max(1,Math.round(o/(p===1?18:p===0?5:8)));for(let n=0;n<l;n++)b(e,t,r+n*o/l,i+1.1,a+1.1,.72,E4,0,s);for(let n of[-1,1])for(let s of[-1,1])b(e+n*i*.33,t+s*a*.5,r,i*.075,1.7,o,E4);for(let n of[-1,1])for(let s=-3;s<=3;s++)b(e+i*s*.1,t+n*a*.51,r,.24,.45,o,e3);if(r+o>f*.8){if(p===0){b(e,t,r+o+.65,i*.79,a*.76,.4,E4,0,s*.75),b(e,t,r+o+1.05,i*.55,a*.51,.45,n3,0,s*.65);for(let n of[-1,1])b(e+n*i*.123,t,r+o+1.5,i*.21,a*.39,.58,e3),b(e+n*i*.123,t,r+o+2.08,i*.17,a*.32,.24,3298677)}else if(p===1){b(e,t,r+o+.65,i*.49,a*.58,1,n3);for(let n=-2;n<=2;n++)b(e+i*n*.095,t,r+o+1.65,i*.046,a*.51,1.55,e3);for(let n of[-1,1])b(e+i*.405*n,t,r+o+.65,i*.09,a*.95,1.4,v)}else{for(let n=0;n<4;n++)b(e,t,r+o+.65+n*.68,i*(.87-n*.135),a*(.87-n*.135),.68,[e3,E4,2902104,7377830][n],0,i*.31);for(let n of[-1,1])b(e+n*i*.075,t,r+o+3.37,.52,a*.38,.18,E4)}}b(e,t,r+o-.27,i+.4,a+.4,.22,e3,0,s)}if(m>=4){let e=f*.18;if(p===0){for(let t of[-1,1])if(b(0,t*d*.411,.5,u*.66,d*.073,e*.52,n3,y,3),b(0,t*d*.411,e*.52+.5,u*.67,d*.08,.65,E4),n)for(let e=-3;e<=3;e++)b(e*u*.08,t*d*.45,.53,4,1,3.3,e3)}if(p===1){for(let t of[-1,1])for(let n=-4;n<=4;n++)b(n*u*.086,t*d*.405,.55,1.2,2,e,e3);m===7&&S(0,0,f*.18,u*.205,d*.4,f*.83)}if(p===2)for(let t of[-1,1]){for(let n=1;n<=(m>=6?2:1);n++)b(0,t*d*.425,e*.35*n,u*.71,d*.096,1,E4,0,3);m===5&&b(0,0,f+.5,u*.34,d*.32,5,n3,y,9)}}o&&b(-u*.29,d*.32,f*.18,u*.14,d*.1,3+o,E4);let C=(h-.5)*u*(m<4?.09:.02);if(m===6&&p===1){for(let e of[-1,1])S(C+e*u*.264,0,.5,u*.34,d*.81,f*.18);S(C,-d*.145,.5,u*.19,d*.52,f*.18),b(C,d*.26,f*.17,u*.195,d*.29,f*.03,e3);for(let e of[-1,1])b(C+e*u*.082,d*.36,.5,1.2,1.2,f*.17,E4)}else S(C,0,.5,u*.87,d*.81,f*.18);if(p===2&&n)for(let e of[-1,1])for(let t=-3;t<=3;t++)b(e*u*.406,t*d*.087,.55,1.25,1.35,f*.32,E4);if(p===0){let e=[0,1,2,3,2,3,3,4][m];for(let t=0;t<e;t++){let n=C+u*((t+.5)/e-.5)*.78,r=f*.18+1;S(n,d*(t%2?.12:-.08),r,u*.68/e,d*(t%2?.46:.55),f*(1-t*(m===7?.13:.105))-r),m>2&&S(n,d*.28,r,u*.56/e,d*.18,f*.28)}}else if(p===1){let e=m===4?1:m===5?2:m===6?3:4;for(let t=0;t<e;t++){let r=u*((t+.5)/e-.5)*.73,i=f*(1-t*.16);S(r,0,f*.2,u*.65/e,d*(.49+t*.08),i-f*.2);for(let t of[-1,1])b(r+u*.28/e*t,0,1,u*.07/e,d*.7,i+1,E4);if(n){b(r+u*.18/e,0,i,.85,.85,f*.09+5,e3),b(r+u*.18/e,0,i+f*.09+5,1,1,.94,v,-1);for(let t of[-1,1])for(let n=-2;n<=2;n++)b(r+u*.287/e*t,n*d*.135,i+.92,u*.08/e,d*.057,f*.14,E4)}}}else{if(m===7){for(let e of[-1,1])S(e*u*.29,0,f*.18,u*.22,d*.64,f*.74),S(0,e*d*.21,f*.76,u*.56,d*.16,f*.24);return}for(let e=0;e<(m<3?2:m<5?3:5);e++){let t=m<3?2:m<5?3:5;S(0,0,f*(.2+.8*e/t),u*(.8-.47*e/t),d*(.76-.37*e/t),f*.8/t)}if(n)for(let e of[-1,1])b(0,e*d*.43,1,u*.69,3,f*.13,e3,0)}}function l3(e,t,n){let r=[],i=t=>(e.items.push(t),t);function a(t,n,a=`R3`){let o=i(i2(e,a,t,0,n));return(a===`R3`||a===`R4`||a===`R2`)&&r.push(o),o}function o(e,t,n,r,i=`R3`){return a(T(e,t),T(n,r),i)}let s=-23e3;o(2240,0,2240,-4060),o(-2760,-1400,3510,-1400),o(-125,-1400,-125,s,`R7`),o(-1550,s,1580,s);for(let t of[-1400,s])i(i2(e,`T7`,T(-125,t)));o(-980,1710,2240,1710),o(2240,1710,2240,0);for(let t of[-1150,-740,490,890]){let n=i(i2(e,`H4`,T(t<0?t:t-510,(t<0?s:1710)-100)));e.pop[n.id]=x(n.k).seats,i(i2(e,t<0?`W4`:`C4`,T(t+430,1810),2))}let c=[0,-1400,-4040,-8200,-12360,-16300,-20900];for(let t=0;t<c.length;t++){let r=c[t];t&&(o(140,c[t-1],140,r,`R5`),n.push(r)),i(i2(e,`T5`,T(140,r)))}function l(t,n,r,i,o,s=`R3`){let c=e.next,l=e=>T(t+r*Math.cos(e*Math.PI*2/o),n+i*Math.sin(e*Math.PI*2/o));for(let e=0;e<o;e++)Object.assign(a(l(e),l(e+1),s),{curve:!0,stroke:c})}l(0,-8200,2140,2140,52),l(0,-8200,4560,4160,84,`R4`),l(-7350,-6e3,2580,1980,48),l(7350,-15300,2530,3030,60),l(-5260,-17450,1670,1670,40),o(0,-8200,-9430,-4030,`R4`),o(0,-8200,9510,-3290),o(0,-8200,9350,-17300,`R4`),o(0,-8200,-6340,-19400),o(-10100,-8200,10500,-8200,`R4`),o(-8300,-4040,8090,-4040),o(-6880,-12360,9080,-12360),o(-8050,-16300,9510,-16300,`R4`),o(-5920,-20900,6540,-20900),o(-1980,-1400,-1980,-21200),o(0,-1400,0,-21300,`R3`),o(2700,-1400,3610,-21e3),o(-7350,-2610,-7350,-18600),o(7350,-3200,7350,-17900);function u(e,t,n,r,i,o,s){let c=Math.sin(i),l=Math.cos(i),u=(n,r)=>T(e+n*l-r*c,t+n*c+r*l),d=Math.floor(r/o),f,p;a(u(0,-r),u(0,r));for(let e=-d;e<=d;e++){let t=e*o,i=n*Math.sqrt(1-.68*(t/r)**2),c=e=>i*(.78+.22*A(s+e)),l=u(-c(e*3),t),d=u(c(e*3+1),t);a(l,d,e%4==1?`R2`:`R3`),f&&p&&((e+s)%4!=0&&a(f,l,`R2`),(e+s+2)%4!=0&&a(p,d,`R2`)),f=l,p=d}}u(505,-8170,4620,3990,0,570,1),u(-7420,-6080,3390,2930,-.18,690,2),u(7290,-6810,3590,3890,.17,665,3),u(-6660,-12650,4320,3420,0,578,4),u(6980,-14830,3870,3430,-.09,630,5),u(160,-15970,4230,3450,.08,650,6),u(-5760,-18470,4610,3010,.22,420,7),u(4670,-20020,5410,1850,-.07,390,8),u(6210,-2490,3340,840,.09,380,9),u(-4810,-2250,4010,770,-.065,365,10),u(400,-21e3,2510,935,0,410,11);let d=new ye(e.items),f=[[0,-8200,0],[6970,-14900,1280],[-7500,-6200,1410],[-5050,-17800,2300],[1300,-3710,1980],[7890,-5380,2560],[-7300,-12550,3140],[-4500,-2180,3170],[4980,-19750,3420]];function p(e){return Math.min(...f.map(([t,n,r])=>Math.hypot(e.x-t,e.z-n)+r))}for(let n of[240,120]){let a=[];for(let e=6;e>=0;e--)if(e>=4==(n===240))for(let n=0;n<t[e];n++){let t=[`HWCH`,`WHHC`,`CHWH`,`HCHW`,`HHWC`][Math.floor(A(n+e*451)*5)];for(let n of t)a.push(n+String(e+1))}let o=[];for(let t of r){let r=t.b,i=w(t,r),a=(r.x-t.x)/i,s=(r.z-t.z)/i,c=n/Math.max(Math.abs(a),Math.abs(s)),l=(k(t)[0]+n*(Math.abs(a)+Math.abs(s)))/2;for(let r of[-1,1]){let u=i<c?i/2:c*(.34+.23*A(t.id+r*31));for(let d=u;d<i;d+=c){let i=t.x+d*a-r*s*l,c=t.z+d*s+r*a*l;if(c>-1070||c<-22610||Math.abs(i)>11380)continue;let u=Math.abs(a)>=Math.abs(s)?r*a>0?2:0:r*s>0?3:1,f={k:n===240?`H5`:`H1`,x:i,z:c,parcel:!0,r:u,id:0,seed:0};if(!R(t,f,P(e)))continue;let m=p(f)+A(Math.floor(i+c*5))*1420;o.push({lot:f,score:m})}}}o.sort((e,t)=>e.score-t.score);let s=0;for(let{lot:t,score:n}of o){if(s===a.length)break;let[r,o,c,l]=ve(t),u=!1;for(let e of d.around(t)){if(e.b)u=he(e,t).g<-1e-6;else{let[t,n,i,a]=ve(e);u=t<c&&i>r&&n<l&&a>o}if(u)break}u||(t.id=e.next++,t.seed=e.next+e.seed,t.k=a[s++],t.look=t.k[1]===`7`&&n<2800&&A(t.seed)<.62?20+Math.floor(A(t.seed+13)*6):by(t),t.k[0]===`H`&&(e.pop[t.id]=x(t.k).seats),i(t),d.add(t))}if(s!==a.length)throw Error(`Insufficient `+n+` frontage `+s+`/`+a.length)}return s}var u3=[{name:`Aster`,ja:`入植都市`,en:`Settlement`,groups:[26,19,9,1,0,0,0],columns:2},{name:`Vesta`,ja:`地方都市`,en:`Town`,groups:[44,36,34,21,6,0,0],columns:4},{name:`Aurora`,ja:`中核都市`,en:`Regional hub`,groups:[82,68,84,77,59,15,1],columns:6},{name:`Lunaris`,ja:`大都市`,en:`Metropolis`,groups:[136,169,193,229,293,213,32],columns:10},{name:`Nova`,ja:`巨大都市`,en:`Megalopolis`,groups:[482,483,463,618,773,842,884],columns:18}].map((e,t)=>({...e,population:10**(t+4),lots:e.groups.reduce((e,t)=>e+4*t,0)})),d3=2240,f3=-1400,p3=680;function m3(e,t,n=!0){let r=u3[e],i=L(r.name,7,t);i.items=[],i.next=1,i.pop={},i.urban=!0,i.terrain=2,i.cash=`1200000000`,i.rewardedThrough=Math.min(1e5,r.population);let a=r.groups.slice();function o(e){return i.items.push(e),e}function s(e,t,n,r,a){o(i2(i,e,T(t,n),0,T(r,a)))}function c(e,t,n,r){let a=o(i2(i,e,T(t,n),r));a.look=e[1]===`7`&&A(a.seed)<.62?20+Math.floor(A(a.seed+21)*6):by(a),e[0]===`H`&&(i.pop[a.id]=x(e).seats)}function l(e,t,n,r,i){let a=e<5?120:240,o=(r?80:40)+a/2,s=(i?[`HCWH`,`CHHW`,`HHWC`]:[`HWCH`,`WHHC`,`CWHH`])[Math.floor(A(t+n*7)*3)];for(let r=0;r<4;r++)c(s[r]+e,t+a*(r%2+.5)+(r>=2?15:0),n+(r>=2?o:-o),r>=2?2:0)}let u=Math.min(e+1,4);a[u-1]-=2,s(`R4`,-2080,0,140,0);for(let e of[-1900,-1700,-490,-275])c(`H`+u,e,e===-1700||e===-275?140:-140,e===-1700||e===-275?2:0);s(`R3`,440,0,d3,0);for(let e=0;e<4;e++)c((e%2?`C`:`W`)+u,490+145*e,e%2?100:-100,e%2?2:0);for(let e=0;e<4;e++){let t=e%2+1;a[t-1]--,l(t,1120+e*255,0,!1,!!(e%2))}let d=e>=2,f=e+1;d&&(a[f-1]-=2);let p=r.columns/2,m=1/0,h=[];if(e===3)m=l3(i,a,h);else{let t=a.reduce((e,t,n)=>e+t*(n<4?1:2),0),n=Math.max(2,Math.ceil((t+4)/(8*r.columns)*(e>=2?1.48:1.1))),u=[];for(let t=0;t<n;t++)for(let r=-p;r<p;r++){let i=(r+.5)*d3,a=t*p3,o=Math.hypot(i-650,a);if(e>=3)for(let e of[-1,1])o=Math.min(o,Math.hypot(i-e*d3*p*.61,a-n*p3*(e>0?.63:.42))+d3*.7);let s=Math.hypot((r+.5)/p,(t/n-.48)*1.75),c=e<2||t===Math.floor(n*.46)||r===0?0:s+.15*Math.sin(t*.55+r*.47)+.24*A(t*77+r*303);u.push({r:t,b:r,rank:c,score:o*(.75+.5*A(t*89+r+7))})}let g=a.flatMap((e,t)=>Array(e).fill(t+1)),_=new Map,v=Math.ceil((t+3)/8),y=u.sort((e,t)=>e.rank-t.rank||e.score-t.score).slice(0,v);for(let{r:n,b:r}of y.sort((e,t)=>e.score-t.score)){if(!g.length)break;let i=g[g.length-1]>=5,a=r*d3,o=f3-n*p3;for(let c=0;c<(i?1:2)&&g.length;c++){let u=o+(i?0:170)-c*340,d=i&&n%3==0;s(d?`R4`:n%4==3?`R2`:`R3`,a,u,a+d3,u),r===0&&h.push(u);for(let e of[r,r+1]){let t=_.get(e)??[];t.push(u),_.set(e,t)}m=Math.min(m,u);for(let o=0;o<4&&g.length;o++){let s=g.length-1,f=Math.max(0,s-Math.floor(A(a+u+o*3+e*131)*Math.ceil(t*.028)));l(g.splice(g[f]>=5===i?f:s,1)[0],a+(r<0?120:210)+o*(i?480:240),u,d,!!(n+r+o+c&1))}}}if(g.length)throw Error(`city layout overflow`);for(let[e,t]of _){let n=e*d3,r=Math.min(...t),i=e===1?0:Math.max(...t);for(let t=i;t>r;t-=p3*4)s(e%2?`R3`:`R4`,n,t,n,Math.max(r,t-p3*4))}h.sort((e,t)=>t-e);let b=[0,...h.filter((e,t)=>t%4==0||t===h.length-1)];if(d){let e=m-720,t=Math.max(...i.items.filter(e=>e.b&&e.x===-2240&&e.b.x===0).map(e=>e.z)),n=f<5?120:240;s(`R7`,-125,t,-125,e),s(`R3`,-1550,e,1580,e),o(i2(i,`T7`,T(-125,e))),o(i2(i,`T7`,T(-125,t))),s(`R3`,-980,1710,d3,1710),s(`R3`,d3,1710,d3,0);for(let t of[-1150,-740,490,890])t<0?c(`H`+f,t,e-n/2-40,0):c(`H`+f,t-510,1710-n/2-40,0),c((t<0?`W`:`C`)+f,t+430,1710+n/2+40,2);m=e}for(let[e,t]of b.entries())e&&s(`R5`,140,b[e-1],140,t),o(i2(i,`T5`,T(140,t)))}let g=Math.ceil((d3*p+300)/800)*800;if(i.bounds=[-g,Math.floor((m-500)/800)*800,g,2400],i.estate={base:[...i.bounds],extra:[]},i.peak=Object.values(i.pop).reduce((e,t)=>e+t,0),i.peak!==r.population)throw Error(`city population mismatch`);let _=new Map;for(let e of i.items){if(e.b||e.k[0]===`T`||e.z>-900)continue;let t=Math.floor(e.x/d3)+`,`+Math.floor((f3-e.z+320)/(p3*3)),n=_.get(t)??{x:0,z:0,n:0,weight:0};n.x+=e.x,n.z+=e.z,n.n++,n.weight+=2**Number(e.k[1]),_.set(t,n)}let v=Array.from(_.values()).map(e=>({...e,x:e.x/e.n,z:e.z/e.n})).sort((e,t)=>t.weight-e.weight),y=v.find(e=>e.z<m*.38)??v[0],b=v[0],S=[205,290,510,650,740][e],C=(e,t)=>Math.atan2(e,-t)*180/Math.PI,w=(e,n,r)=>{let i=n*(S+310),a=S+600;return{time:t,name:r,x:e.x-i,z:e.z+a,h:S,yaw:C(i,-a),pitch:-17,fov:52}};return i.views=[w(y,1,n?`北部上空`:`Northern skyline`),{time:t,name:n?`駅前の大通り`:`Station avenue`,x:140,z:(e===3?-8200:h[0])+130,h:e>=2?52:14,yaw:7,pitch:e>=2?12:5,fov:68},{time:t,name:n?`湖越しの都心`:`Lake skyline`,x:545,z:e>=2?195:-211,h:e>=2?156:58,yaw:e===3?18:7,pitch:e>=2?4:-3,fov:e>=2?42:38},w(b,-1,n?`都心の稜線`:`Downtown`),{time:t,name:n?`高層街を抜けて`:`City canyon`,x:420,z:e===3?-8200:h[0],h:e>=2?115:20,yaw:85,pitch:e>=2?2:-4,fov:68},{time:t,name:n?`川を渡る橋`:`River crossing`,x:-1610,z:34,h:62,yaw:80,pitch:-6,fov:55},{time:t,name:n?`住宅街`:`Suburbs`,x:1050,z:4,h:9,yaw:89,pitch:4,fov:58},{time:t,name:n?`北の鉄道軸`:`Northern rail corridor`,x:120,z:h[Math.floor(h.length*.6)],h:S*.78,yaw:178,pitch:-23,fov:65}],e===3&&i.views.splice(1,0,{time:t,name:n?`中央環状線`:`Central ring`,x:0,z:-7700,h:3e3,yaw:0,pitch:-82,fov:82},{time:t,name:n?`北東の副都心`:`Northeast hub`,x:7190,z:-12770,h:540,yaw:-8,pitch:-12,fov:57}),i.cam=e===3?{...i.cam,x:0,z:-8200,h:1740,pitch:45,yaw:19}:{...i.cam,x:b.x,z:b.z,h:e<2?910:1680,pitch:41,yaw:21},i}function h3(e,t,n){let r=n===`R8`?`T8`:n,i=e.stock[r]||0,a=i+(t[r]||0),o=n===`R8`?2:1,s=Math.floor(i/o),c=Math.floor(a/o);return{left:s,owned:c,bars:s?s===c?5:Math.min(4,Math.max(1,Math.round(5*s/c))):0,state:s?`ready`:c?`used`:`none`,odd:n===`R8`?i%2:0}}function g3(e,t,n){return e<=0?0:Math.max(1,Math.min(10,1+Math.round(9*Math.log(e/t)/Math.log(n/t))))}function _3(t,n){let r=m[n],i=c4(t,`speed`),a=c4(t,`capacity`)*(n>=4&&n<=6?1+.1*(t.lv.train||0):1),o=t=>1+e.cost[t].length*e.skills.find(e=>e.id===t).gain;return{cap:Math.round(r.cap*a),speed:r.kph*i,flowBars:g3(r.cap*a,m[0].cap,Math.max(...m.map(e=>e.cap))*o(`capacity`)),speedBars:g3(r.kph*i,m[0].kph,Math.max(...m.map(e=>e.kph))*o(`speed`))}}function v3(e,t){let n=[`H`,`W`,`C`].map(e=>({k:e,total:0,used:0,percent:0}));for(let r of e.items){let i=n[`HWC`.indexOf(r.k[0])];if(!i)continue;let a=g(e,r.k);i.total+=a,i.used+=r.k[0]===`H`?e.pop[r.id]||0:Math.min(1,t.flow.get(r.id)||0)*a}for(let e of n)e.percent=e.total?Math.round(e.used/e.total*100):0;return n}function y3(e,t,n){let r=navigator.serviceWorker,i=Number(document.querySelector(`meta[name=po-build]`)?.content),a,o=!1,s=!1,c=!1,l=!1,u=()=>!document.hidden&&e();async function d(){if(!(s||l||!u()||!o&&!a?.waiting)){s=!0;try{if(await t(),!u())return;o?(l=!0,n(),location.reload()):a?.waiting?.postMessage(`activate`)}finally{s=!1}}}function f(){r.controller?.postMessage(`build`)}r.addEventListener(`message`,e=>{e.source===r.controller&&Number(e.data?.poBuild)>i&&(o=!0,d())}),r.addEventListener(`controllerchange`,f);function p(){let e=a?.installing;e?.addEventListener(`statechange`,()=>{e.state===`installed`&&setTimeout(d,100)})}async function m(){if(!(document.hidden||c||l)){c=!0;try{a||(a=await r.register(`./sw.js`,{scope:`./`,updateViaCache:`none`}),a.addEventListener(`updatefound`,p),p()),f(),!a.waiting&&!a.installing&&navigator.onLine&&await a.update()}catch{}finally{c=!1,d()}}}setInterval(()=>{(o||a?.waiting)&&d()},1500),setInterval(m,6e4),window.addEventListener(`online`,m),window.addEventListener(`pageshow`,e=>{e.persisted&&m()}),document.addEventListener(`visibilitychange`,m),m()}function b3(e,t,n,r,i){let a=new nf;a.onBeforeCompile=e=>{e.uniforms.windowGain=o3,e.uniforms.windowTint=a3,e.vertexShader=`varying vec3 wall;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vec3 dims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      wall=vec3(uv*vec2(abs(normal.z)>.5?dims.x:dims.z,dims.y),abs(normal.y)>.5?0.:dims.y);
    `),e.fragmentShader=`varying vec3 wall; uniform float windowGain, windowTint;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      if(wall.z>5.){
        vec2 grid = wall.xy / vec2(8.,9.);
        vec2 stepUV=fract(grid);
        float lit=step(.42,fract(sin(dot(floor(grid),vec2(12.93,24.17)))*423.5));
        float stripe=step(.41,stepUV.x)*step(.64,stepUV.y)*lit;
        float level=mix(stripe,.114,smoothstep(.55,1.35,max(fwidth(grid.x),fwidth(grid.y))));
        totalEmissiveRadiance+=mix(vec3(.12,.15,.17),vColor.rgb,windowTint)*level*windowGain;
      }
    `)};let o=new td(new pd,a,e.length*5),s=new as,c=new ps,l=new ps,u=0;function d(e,t,n,r,i,a,l=0){s.position.set(e,n+a/2,t),s.scale.set(r,a,i),s.rotation.y=-l,s.updateMatrix(),o.setMatrixAt(u,s.matrix),o.setColorAt(u++,c)}for(let a of e){let[e,o]=k(a);if(a.b){if(a.k===`R8`||a.layer===-1)continue;let t=E(a,a.b,.5);c.setHex(a.k===`R5`||a.k===`R7`?4414836:3360087),d(t.x,t.z,0,w(a,a.b),Math.max(e,i*.75),.55,Math.atan2(a.b.z-a.z,a.b.x-a.x));continue}let s=`HWCT`.indexOf(a.k[0]),u=+a.k[1],f=a.look??0,p=t&&t!==a.k[0],m=u>=6&&s<3;l.setHex(r3[s]);let h=j(a);c.setHex(p?5594728:n?2307402:4808309),p||c.lerp(l,t?.55:r?.12:.046);let g=m?11:0;m&&d(a.x,a.z,0,e*.91,o*.9,g);let _=s===3||!a.parcel||f===19?1:u===1||f===25?4:m||f%3==1?2:1;p||c.lerp(l,t?.4:r?.08:.045);let v=a.r*Math.PI/2,y=Math.cos(v),b=Math.sin(v);for(let t=0;t<_;t++){let n=_>1?(t%2?1:-1)*e*.247:0,r=_>2?(t<2?-1:1)*o*.235:0,i=t>0?h*(.52+.42*A(a.seed+t)):h;d(a.x+n*y-r*b,a.z+r*y+n*b,g,e*(_===1?.68:_===2?.37:m?.42:.29),o*(_>2?m?.42:.3:_===2?.56:.65),i,v)}}return o.count=u,o}var x3=new Map;function S3(e,t,n,r,i){let a=new s3,o=a.box.bind(a);a.box=(e,t,n,i,a,s,c,l=0,u=0,d=0,...f)=>{r&&(Math.min(i,s)<(r===2?5:1.6)||a<(r===2?3:1.05)&&d>=0&&t>.8)||o(e,t,n,i,a,s,c,l,r===2?0:u,d,...f)};function s(e,t,n,r,i,o=.01,s=.06,c=0,l=0){a.box(e,o,t,n,s,r,i,0,l,c)}function c(e,t,n,r,i,o,s=.01,c=.1,l=0){a.box((e+n)/2,s,(t+r)/2,Math.hypot(e-n,t-r),c,i,o,Math.atan2(r-t,n-e),0,l)}function l(e,t,n=0,r=!1){let i=r?19:6.4,o=r?4.2:3.2;a.box(e,.34,t,i,1.7,o,1848393,n,.58),a.box(e,2.04,t,i-.85,.5,o-.38,0xbac9d2,n,.8),a.box(e,2.56,t,i*.5,.05,o*.6,2639971,n,.4)}function u(e,t,n,i,o){let u=r3[e],d=9019058,f=0xd1dfe6,p=3426397,m=1321794,h=t>4?240:120,g=h/2,_=e+1+.28,v=`HWC`[e]+t,y=(e,t,n,r,a,c=.04,l=.21,u=1,d=0)=>s(i+e,o+t,n,r,a,c,l,d,u),b=(e,t,n,r,a=5)=>c(i+e,o+t,i+n,o+r,a,9808052,.02,.27),x=(e,t,n,r)=>{y(e,t,n,r,p,.13,.3,Math.min(n,r)*.08),y(e,t,n-2,r-2,6190215,.45,.31,Math.min(n,r)*.08)};function S(e,t,n,r=!1){x(e,t,n,n*.78);for(let a=-2;a<=2;a++)for(let s of[-1,1])if(r)for(let r=0;r<1+A(a+3*s)*2;r++)y(e+a*n*.16,t+s*n*.175,n*.12,n*.24,[6849427,1045e4,0xb8c3c6][(r+a+s+6)%3],.83+4*r,3.8,.45);else y(e+a*n*.167,t+s*n*.23,1,n*.22,f,.87,.08,0),a<2&&A(a+9*s)<.73&&l(i+e+(a+.5)*n*.167,o+t+s*n*.23,Math.PI/2)}function C(e,t,n){y(e,t,n,n,p,.5,1,-1),y(e,t,n*.94,n*.94,f,1.5,.5,-1),y(e,t,n*.86,n*.86,1856103,2,.6,-1,-.3),y(e,t,n*.38,n*.38,u,2.6,1,-1,-.18)}function w(t,n,r,i,a,o=0,s=1,c=e){let l=o===1?-1:o===2?Math.min(r,i)*.28:c===0?Math.min(r,i)*.13:1.5,h=(e,r,i,a,o,s=0)=>y(t,n,e,r,o,i,a,l,s);h(r+3,i+3,s-.27,2.5,p),h(r,i,s,a,m,_);let g=a>200?10:a>90?7:5;for(let e=3;e<a-2;e+=g)h(r+.9,i+.9,s+e,c===0?1.3:.55,c===2?0x9ebfd2:v(c));function v(e){return e===0?f:d}if(l>=0)for(let e of[-1,1]){for(let o of[-1,1])y(t+e*(r/2-l-1.2),n+o*i*.5,c===1?3:1.6,1.6,f,s,a,.2),y(t+o*r*.5,n+e*(i/2-l-1.2),1.2,2,d,s,a,.2);if(c===1)for(let o=-1;o<=1;o++)y(t+r*o*.17,n+e*i*.5,.9,.98,d,s,a,.15)}if(h(r+1.8,i+1.8,s+a,1.6,f),h(r+.9,i+.9,s+a-1,1,u,-.34),h(r*.68,i*.6,s+a+1.62,1.1,d),h(r*.57,i*.49,s+a+2.75,.7,p),c===1){for(let e=-1;e<=1;e++)y(t+r*.15*e,n,r*.1,i*.34,d,s+a+3.6,1.36,.6);a>90&&(y(t+r*.2,n,.95,.95,f,s+a+3,16,.1),y(t+r*.2,n,1.7,1.7,0xff8361,s+a+19,1,.3,-1))}}function E(e,t,n,r,i){y(e,t,n,r,d,i,1.5),y(e,t,n,r,m,i+1.5,8,1,_),y(e,t,n,r,f,i+9.5,2)}function D(e,t,n,r,i){x(e,t,n+6,r+6),w(e,t,n,r,i);for(let a=-2;a<=2;a++)y(e+a*n*.18,t,n*.15,r*.84,0xa7becb,i+6,2,.45);for(let a of[-1,1])y(e+a*n*.36,t-r*.33,5,5,p,i+6,17,-1),y(e+a*n*.36,t-r*.33,5.5,5.5,0xe4a858,i+21,2,-1)}function O(e,t,n,r,i,a,o=1){for(let s=0;s<a;s++)w(e,t,n*(1-s*.68/a),r*(1-s*.68/a),i/a-1,o,1+s*i/a)}function k(e,t,n,s=0,c=0){let l={id:93,seed:120,k:v,x:i+e,z:o+t,r:s};C4(l,n),c3(a,l,!r,.95,``,[T(i+e,o+c)])}for(let e of[-1,1])y(e*(g-1),0,.9,h,0x98aab9,.01,.06),y(0,e*(g-1),h,.9,0x98aab9,.01,.06),y(e*16,g-3,18,1.5,u,.4,.2,0,-.6);if(b(0,0,0,g,t>4?10:5),n>=10){function e(e,t,n,r,o,s,c,l=0){let u=(e+n)/2,d=(t+r)/2,f=Math.atan2(r-t,n-e),p=a.pos.length;y(u,o,Math.hypot(e-n,t-r)+.35,s,c,d-s/2,s,0,l);for(let e=p;e<a.pos.length;e+=3){let t=a.pos[e]-i-u,n=a.pos[e+1]-d;a.pos[e]=i+u+t*Math.cos(f)-n*Math.sin(f),a.pos[e+1]=d+t*Math.sin(f)+n*Math.cos(f)}}if(n===17){b(-30,24,30,24,4),b(-29,-21,30,-21,4);for(let e of[-1,1])w(e*28,-21+4*e,23,24,12,2),w(e*28+4,24-5*e,23,24,12,2),b(e*28,-20,e*28,25,4)}else if(n===18){for(let e of[-1,0,1])w(-29,e*31,31,17,13,2),b(-20,e*31,0,e*31,4);b(0,-31,0,30,4),C(27,-4,31),y(27,31,32,13,4283763,0,.6,3);for(let e of[-1,0,1])y(27+e*10,31,8,11,3502172,.67,.6,1)}else if(n===19){x(-4,-4,89,74),w(-13,-14,55,31,16,2),w(-29,10,21,35,10,2),w(21,-6,21,45,11,2),y(-12,-16,37,14,f,19,1,4),y(5,22,32,13,7262105,1,1,5,-.16),y(5,22,28,9,3306590,2,1,4,-.25);for(let e of[-1,1])for(let t=0;t<3;t++)y(40*e,43-t*8,6,6,4221805,0,4,-1)}else if(n===10){x(0,-4,103,83),w(-11,-18,69,47,24),w(36,-28,15,17,46),y(36,-28,17,18,0xffae3d,44,4);for(let e=-1;e<=1;e++)y(-10+e*22,11,20,17,0xd38a2c,1,14),y(-10+e*22,20,16,1.6,0xde4833,1,12,0,-.09),y(-10+e*22,21,12,1.1,6828336,1,9,0),y(-10+e*22,21,19,1.2,0xff5742,12,2,0,-.19),y(-10+e*22,30,8,17,0xffad32,1,4),y(-10+e*22,35,8,5,m,4,2.5),y(-10+e*22,30,6,2,f,6,1)}else if(n===11){x(0,0,98,91),w(0,-19,83,39,53,0,1,0);for(let e of[-1,1])w(e*31,19,18,41,23,0,1,0);y(0,-19,27,30,f,58,1),y(0,-19,21,6,0xffaa20,59,1,0,-.5),y(0,-19,6,23,0xffaa20,59,1,0,-.5),y(0,1,21,1,f,33,21),y(0,2,14,1,0xffaa20,41,4,0,-.52),y(0,2,4,1,0xffaa20,36,14,0,-.52),y(0,15,30,28,f,9,2)}else if(n===12){x(0,0,90,88),w(0,-17,68,37,35),y(0,3,69,2,0xffb031,12,5,0,-.8),w(-33,-17,14,40,41),y(-33,-17,2,2,d,42,28);for(let e=0;e<4;e++)y(-33,-17,14-2*e,1,f,54+4*e,1);for(let e of[-1,1])for(let t=0;t<3;t++){let n=e*(13+10*t);y(n,29,6,13,f,1,3),y(n,29,6,8,m,4,1.8),y(n,29,6,2,0xffb031,6,1,0,-.73)}}else if(n===13){D(-18,-15,54,59,21),S(-16,32,46,!0);for(let e of[-1,1])y(30,18*e,27,27,d,1,35,-1),y(30,18*e,28,28,0xe49c3e,26,5,-1),y(30,18*e,26,26,f,36,2,-1),y(30,18*e,19,19,p,38,1,-1)}else if(n===14){x(0,0,205,197);for(let t of[-1,1]){for(let n of[-1,1])e(-24+n*42,1,-24,88,-34+t*11,5,d);for(let n=0;n<20;n++){let r=Math.PI*n/10,i=r+Math.PI/10,a=-24+73*Math.cos(r),o=88+73*Math.sin(r);e(a,o,-24+73*Math.cos(i),88+73*Math.sin(i),-34+t*6,2.9,f),t>0&&(e(-24,88,a,o,-34,1,9550028),y(a,-34,9,12,n%2?4700154:5872330,o-6,8,2),y(a,-34,9.7,12.8,f,o+2,1))}}y(-24,-34,14,27,4496630,82,12,4),O(55,40,74,81,33,3);for(let e=0;e<4;e++)w(-77+34*e,68,25,25,14,1)}else if(n===15){x(0,0,199,190),O(0,-11,174,138,16,1,1);for(let e=0;e<9;e++)y(0,-11,149*Math.cos(e*.16),121*Math.cos(e*.16),e%2?4234966:2254229,20+6*e,6,-1,-.12);w(-61,64,57,47,24,2),w(61,64,57,47,24,2),C(0,77,36)}else if(n===16){x(0,0,207,194);for(let e of[-1,1])for(let t of[-1,0,1])O(e*66,58*t,60,49,25+8*t,2,2);C(0,13,54),w(0,-62,56,36,79,2),E(0,-34,123,16,23)}}else if(t===1){let t=[[[-27,-28],[27,-28],[-27,26],[27,26]],[[-32,-25],[0,-25],[32,-25],[33,20]],[[-34,-28],[29,-17],[-30,21],[28,32]]][n];b(-34,0,34,0);for(let[r,[i,a]]of t.entries())k(i,a,e===2?(n+r)%2:0,+(n===2&&r%2==0));n===1&&(e===0?C(-28,23,22):S(-28,23,33,e===1))}else if(t<=3)k(0,0,n,0,g);else if(e===0){if(t===4){if(n===0)for(let e of[-1,1])w(25*e,-4,32,75,65+e*5);if(n===1){w(0,-32,89,24,58);for(let e of[-1,1])w(32*e,11,24,50,39);C(0,11,26)}n===2&&(w(-17,-16,59,52,81,2),w(28,20,29,54,37,2),C(-25,34,26))}else if(t===5){if(n===0){for(let e of[-1,1])for(let t of[-1,1])w(e*53,t*51,68,65,89-t*15+e*9,2);C(0,0,33)}if(n===1){for(let e of[-1,1])w(e*54,-15,71,132,125);E(0,0,58,19,41),C(0,75,46)}if(n===2){for(let e=0;e<3;e++)w(0,-68+66*e,174,42,136-38*e);S(0,96,42)}}else if(t===6){if(n===0){for(let e=-1;e<=1;e++)w(e*69,e*35,50,89,210-e*24);C(-53,60,49)}if(n===1){for(let e of[-1,1])w(e*51,0,81,112,223,1);E(0,0,58,27,130),C(0,74,58)}if(n===2){w(0,-26,129,112,196,2);for(let e of[-1,1])w(e*57,67,72,48,72,2)}}else{if(n===0&&(w(0,0,138,120,74,2),w(0,-6,101,89,229,2,75),w(0,-15,68,60,97,2,304)),n===1){for(let e of[-1,1])w(e*53,-15,72,107,349+e*32,2);E(0,0,65,26,216),C(0,77,61)}if(n===2){for(let e=-1;e<=1;e++)w(e*68,30*e,56,88,345-47*e,1);w(-44,78,69,46,82,1)}}}else if(e===1){if(t===4){if(n===0&&(D(0,-11,84,55,38),S(0,37,37,!0)),n===1&&(w(-21,-8,36,69,82),w(21,9,30,60,52)),n===2){for(let e of[-1,1])w(e*23,0,25,71,65);E(0,0,35,31,52)}}else if(t===5){if(n===0)for(let e of[-1,1])for(let t of[-1,1])D(e*52,t*53,78,76,43+9*e);if(n===1)for(let e of[-1,1])D(e*48,-43,74,108,68),S(e*47,64,78,!0);if(n===2){D(0,-8,183,162,92);for(let e of[-1,1])y(81*e,16,12,15,d,1,157,-1)}}else if(t===6){if(n===0){for(let e of[-1,1])w(e*66,0,52,108,207);for(let e=0;e<5;e++)E(0,0,93-10*e,80-e*8,196-e*10)}if(n===1&&(w(-47,-47,70,68,181),w(48,-47,69,70,214),w(-47,48,70,66,138),S(48,50,84)),n===2)for(let e=0;e<5;e++)w(-31+15*e,-22+e*11,116-e*9,117-e*10,44,2,44*e+1)}else{if(n===0&&(w(0,0,138,140,62),w(0,0,89,95,347,0,63),w(0,0,52,59,31,0,410)),n===1)for(let e=0;e<7;e++)w(30*Math.sin(e*1.05),0,119-e*6,111-e*4,53,2,1+e*53);if(n===2){for(let e of[-1,1])w(53*e,0,69,119,379);E(0,-24,73,32,94)}if(n===3)for(let e of[-1,1])for(let t of[-1,1])w(e*51,t*52,66,65,291-47*t+23*e)}}else if(t===4){if(n===0&&O(0,0,99,89,61,3),n===1){for(let e of[-1,1])w(e*25,-6,38,80,50,2);E(0,0,28,26,36)}if(n===2){w(0,-22,92,52,65,2);for(let e of[-1,1])w(e*26,28,32,32,17,1)}}else if(t===5){if(n===0&&(O(0,-18,188,151,103,3,2),C(0,79,45)),n===1){for(let e of[-1,1])for(let t of[-1,1])O(e*48,t*46,81,79,68+e*22,2);C(0,0,40)}n===2&&(O(-36,0,126,174,111,3),S(63,53,78),w(60,-41,69,87,44,2))}else if(t===6){if(n===0){for(let e of[-1,1])w(e*56,0,58,132,180,2);E(0,-10,78,42,125),C(0,43,45)}if(n===1&&(O(0,0,186,175,151,5),w(0,-7,50,51,70,1,153)),n===2)for(let e=-1;e<=1;e++)O(66*e,17*e,61,129,158-e*48,3,2)}else{if(n===0){for(let e of[-1,1])w(69*e,0,51,128,347,2);w(0,0,187,119,53,2,348),C(0,0,69)}if(n===1&&(w(0,0,164,155,63,1),w(0,0,91,91,223,1,64),w(0,0,139,137,37,1,284),w(0,0,105,103,39,1,322),w(0,0,68,66,30,1,362)),n===2){w(0,-44,134,89,386,2);for(let e of[-1,1])O(49*e,50,85,83,155-e*32,4,2)}}}function d(t,n=!1){let i=4215401,o=0xadbbcb,l=0xf3dac1,u=r3[e],d=1518142;function f(t,n,c,f,p,m,h,g=0){let _=a.pos.length,v=[1583417,1979204,2567736,1520457,2897475][h%5],y=m===1?-1:m===2?c*.24:m===4?6:2.2,b=(e,r,i,a,o,c=0)=>s(t,n,i,a,o,e,r,c,y),x=m===4?9676212:5926270,S=r===2?m===3||m===4?6:1:Math.ceil(m===3||m===4?p/14:p/24),C=p/S;for(let t=0;t<S;t++)b(t*C,C+.025,c,f,v,e+1.19+A(h)*.15),b((t+1)*C-1,m===4?1.9:1.1,c+.8,f+.8,t===S-1?l:x);if(m!==1)for(let e of[-1,1]){let r=m===2?.23:.45;for(let i of[-1,1])s(t+i*c*r,n+e*f*.5,2.2,1.9,o,1,p,0,0),s(t+e*c*.5,n+i*f*r,2.2,2.1,o,1,p,0,0);if(m===0||m===5)for(let r=-2;r<=2;r++)s(t+r*c*.15,n+e*f*.5,1.4,1.5,m===5?l:i,1,p,0,0)}b(p,3,c+1.6,f+1.6,o),b(p-4,1.9,c+1,f+1,u,-.35),b(p+3,1,c*.91,f*.91,2372165),b(p+4,6,c*.7,f*.56,i);for(let e of[-1,1])s(t+e*.135*c,n,c*.22,f*.37,8951717,p+10,1.6,0,1);if(g===1){b(p+5,17,c*.55,f*.56,d,e+1.29),b(p+22,1.8,c*.57,f*.58,l);for(let e of[-1,1])s(t+c*e*.125,n,1.7,1.7,l,p+23,24,0,.4),s(t+c*e*.125,n,2,2,0xff775b,p+46,1.5,-1)}if(m===2||m===3||m===4)for(let e=_;e<a.pos.length;e+=3){let r=a.pos[e+1]/p,i=m===2?1-.39*r:m===3?.94-.13*Math.cos(r*6.283):1-.18*r,o=m===3?r*.96:0,s=Math.cos(o),c=Math.sin(o),l=a.pos[e]-t,u=a.pos[e+2]-n;a.pos[e]=t+(l*s-u*c)*i+(m===4?(h%2==0?-1:1)*r*r*19:0),a.pos[e+2]=n+(l*c+u*s)*i}}function p(t,n,i,a,o,c=!1){s(t,n,i,a,d,0,o,e+1.23,c?-1:4);for(let e=6;e<o;e+=7)s(t,n,i+1,a+1,7438996,e,1,0,c?-1:4);s(t,n,i+1,a+1,u,o-1,1.5,-.25,c?-1:4),s(t,n,i,a,6321804,o+1,r?3:1.5,0,c?-1:4)}function m(t,n,r,a,o,s=18){c(t,n,r,a,s+1,i,o,3),c(t,n,r,a,s,d,o+3,10,e+1.31),c(t,n,r,a,s+1,l,o+13,2)}function h(e,t,n){s(e,t,n,n,5006202,.8,1.4,0,-1),s(e,t,n*.9,n*.9,0xa0adbf,2.2,1,0,-1),s(e,t,n*.79,n*.79,1463403,3.2,1,-.26,-1),s(e,t,n*.43,n*.43,3309203,4.2,1,-.35,-1);for(let r=0;r<10;r++){let i=r*Math.PI/5;s(e+Math.cos(i)*n*.55,t+Math.sin(i)*n*.55,2,2,l,2,3,-.45,1)}}if(p(0,0,232,230,14),t>=4){for(let e of[-1,1])f(e*58,-57,108,108,375+e*52,t===4?0:5,2+e,+(e===1)),t===5&&f(e*58,58,104,106,250-e*79,e===1?5:0,e+4);if(t===4){p(0,58,223,109,34);for(let e=-7;e<=7;e++)s(e*14,59,9,102,e%2==0?i:o,36,3,0,2);m(-58,-57,58,-57,132,23)}}else if(t===1){h(0,52,100);for(let e of[-1,1])f(e*55,-46,89,84,247+68*e,1,e+1)}else{for(let e of[-1,1])f(e*54,e*34,t===3?74:80,105,t===3?318-e*116:304+e*55,[0,1,4,3][t],e+1,+(e===-1));t===3?h(52,-65,55):m(-54,-34,54,34,t===2?216:128,21)}}(function(e,t,n,r,o){let c=a.pos.length;n>=20?d(n-20):u(e,t,n,r,o);let l=a.pos.length,f=new ps([4646559,0xffac37,4504319][e]),p=r3[e];if(i&&t>=5&&n<10){let i=1e9,u=-1e9,d=1e9,f=-1e9;for(let e=c;e<l;e+=3)a.pos[e+1]>4&&(i=Math.min(i,a.pos[e]),u=Math.max(u,a.pos[e]),d=Math.min(d,a.pos[e+2]),f=Math.max(f,a.pos[e+2]));let m=Math.min(1.52,224/(u-i)),h=Math.min(1.43,202/(f-d));if(t===7||t===6&&(e!==1||n!==1)){for(let e=c;e<l;e+=3)a.pos[e+1]<.35||(a.pos[e]=r+(a.pos[e]-(i+u)*.5)*m,a.pos[e+2]=o+(a.pos[e+2]-(d+f)*.5)*h);let g=t===7?34:21;s(r,o,236,224,1321794,0,g,1+e+.27,7);for(let e=1;e<=4;e++)s(r,o,237,225,e===4?p:8492969,g*e/4,1.3,e===4?-.22:0,7);if(s(r,o,235,223,5795202,g+1.3,1,0,6),t===7||e===0||e===2)for(let i of[-1,1])for(let a of[-1,1]){let c=(t===7?167:77)*(1+A(0+a*15+i*7)*.36);if(i>0&&e===1&&n===3||e===0&&n===2&&i===a)continue;let l=r+a*64,u=o+i*85;s(l,u,79,42,1321794,g+2,c,1+e+.22,4);for(let e=9;e<c;e+=10)s(l,u,79.5,42.5,8624037,e+g+2,1,0,4);s(l,u,80,43,0xaabbcc,c+g+2,2,0,4),s(l,u,52,30,4149861,c+g+4,2,0,4);for(let e of[-1,1])s(l+11*e,u,15,21,7571096,c+g+6,2,0,1)}if(m>1.45)for(let n of[-1,1]){let i=(t===7?138:88)*(1+.13*n);s(r+n*92,o+48*n,42,97,1321794,g+2,i,1+e+.26,5);for(let e=9;e<i;e+=10)s(r+n*92,o+48*n,42.5,97.5,8624037,e+g+2,1,0,5);s(r+n*92,o+48*n,43,98,0xaabccc,i+g+2,2,0,5)}}}for(let e=c;e<a.pos.length;e+=3){let t=a.lit[e/3],r=a.finishes[e/3],i=a.colors[e],o=a.colors[e+1],s=a.colors[e+2];if(t<0&&r!==3&&a.pos[e+1]>1&&!(i>.4&&o<.15&&s<.1)&&n!==19&&n!==18&&n!==15)a.colors[e]=f.r*.78,a.colors[e+1]=f.g*.78,a.colors[e+2]=f.b*.78;else if(r===3||t>=1){let t=.044;a.colors[e]=i*.72+f.r*t,a.colors[e+1]=o*.72+f.g*t,a.colors[e+2]=s*.72+f.b*t}else if(i+o+s>.61&&a.pos[e+1]>2){let t=i+o+s>1.6?.27:.22;a.colors[e]=i*(1-t)+t*f.r,a.colors[e+1]=o*(1-t)+t*f.g,a.colors[e+2]=s*(1-t)+t*f.b}}})(e,t,n,0,0);let f=1;for(let e=0;e<a.pos.length;e+=3)f=Math.max(f,Math.abs(a.pos[e]),Math.abs(a.pos[e+2]));return a.span=Math.max(t<=4?120:240,f*2),a}function C3(e,t,n,r,i){let a=`HWC`.indexOf(t.k[0]),o=+t.k[1],s=t.look??by(t),c=o>5&&A(t.seed+91)<.3,l=[a,o,s,n,c].join(`/`),u=x3.get(l);u||(u=S3(a,o,s,n,c),x3.size>=32&&x3.delete(x3.keys().next().value),x3.set(l,u));let[d,f]=k({...t,r:0}),p=t.r*Math.PI/2,m=Math.cos(p),h=Math.sin(p),g=i&&i!==t.k[0],_=i===t.k[0]?1.26:1,v=e.pos.length/3,y=1+(A(t.seed+17)-.5)*(o>4?.32:.11);for(let n=0;n<u.pos.length;n+=3){let i=u.pos[n]*d/u.span,o=u.pos[n+2]*f/u.span,s=n/3;e.pos.push(t.x+i*m-o*h,u.pos[n+1]*y,t.z+i*h+o*m);let c=u.colors[n],l=u.colors[n+1],p=u.colors[n+2],v=u.lit[s];if(g){let t=(c+l+p)*.14;e.colors.push(t,t,t)}else e.colors.push(c*_,l*_,p*_);e.uv.push(u.uv[s*2],u.uv[s*2+1]),e.finishes.push(g?0:v>=1?3:u.finishes[s]),e.lit.push(g?0:v>=1?a+1+Math.min(1,r)*.29:v)}for(let t of u.indices)e.indices.push(v+t)}var w3=[5563615,0xbfa2ff,7525631,0xffb275,7534021,0xeab378,0xaaa0ff,0xff9ade];function T3(e,t,n,r,i,a){let o=t.b,s=b(t.k),c=k(t)[0],l=w(t,o);if(!c)return;let u=Math.atan2(o.z-t.z,o.x-t.x),d=Math.cos(u),f=Math.sin(u),p=(n,r,i,a,o,s,c,l=0,p=0)=>e.box(t.x+d*n-f*r,i,t.z+f*n+d*r,a,o,s,c,u,p,l);function m(e,t,n){let o=t-e,l=(e+t)/2,u=n===1?4:.14;if(n<0){if(a)for(let n=e;n<t;n+=Math.max(10,o/120))p(n,0,.1,5,.2,c*.48,w3[s],-1);for(let n of[e,t])p(n,0,0,3,3,c,2503753),p(n,0,3,3,.3,c,w3[s],-1)}else{if(n===1)for(let n=e+5;n<t;n+=Math.max(32,o/80))p(n,0,0,2.6,3.5,c*.66,5663620),p(n,0,3.2,4,.4,c,0x9bb0c0);if(s===0&&!n){p(l,0,0,o,.11,c,6715527);for(let e of[-.34,0,.34])p(l,e*c,.11,o,.014,c*.19,6199202,a?-.58:-.2),p(l,e*c,.124,o,.018,c*(i?.047:a?.12:.075),6870757,a?-1:-.48);if(r)for(let n=e+2;n<t;n+=Math.max(11,o/75))for(let e of[-1,1])p(n,e*c*.48,.12,1.2,.085,.14,0x9fe5e0,-.7);if(r)for(let n=e+6;n<t-1;n+=Math.max(10,o/100))p(n,0,.11,.085,.008,c,3689045)}else{p(l,0,n?3.45:0,o+.03,n?.55:u,c,s>=4?1450548:3426138);for(let n of[e,t])p(n,0,u-.1,c,.11,c,3360861,0,c*.35);for(let e of[-1,1]){let t=e*c*.431;p(l,t,u,o,.065,i?.15:Math.min(c*.102,.75),w3[s],-1),(r||n)&&p(l,e*c*.48,u,o,n?.78:.13,c*.04,9676727),s>=4&&p(l,e*c*.18,u,o,.23,.55,0xc1d4e5)}if((s===2||s===3)&&p(l,0,u,o,s===3?.36:.14,s===3?2.3:.7,8491939),s===3)for(let n=e+10;n<t;n+=Math.max(50,o/80))p(n,0,u+.36,7,.08,1.8,0xffc78b,-.4);if(r){for(let n=e+3;n<t-2;n+=Math.max(s===0?6:12,o/90))if((s===1||s>=4)&&p(n,0,u,.28,.08,c*.68,6585494),s===2||s===3)for(let e of[-1,1])p(n,e*c*.225,u,4,.04,.25,0xc7dbdf);for(let n=e+8;n<t-3;n+=Math.max(18,o/32)){let e=c*.46;p(n,e,u,.28,.86,.32,5465727),p(n,e,u+.86,.31,.13,.34,8650739,-1)}}}}}if(!t.layer)m(0,l,0);else{let e=Math.min(2048,Math.ceil(l/2.5)),r=0,i=be(t,.5/e,n);for(let a=1;a<=e;a++){let o=a===e?99:be(t,(a+.5)/e,n);o!==i&&(m(r,l*a/e,i),r=l*a/e,i=o)}}}function E3(e,t,n,r,i,a){let o=w(t,r)<.01?t.b:t,s=w(n,r)<.01?n.b:n,c=Math.atan2(o.z-r.z,o.x-r.x),l=Math.atan2(s.z-r.z,s.x-r.x);if(Math.abs(Math.sin(c-l))<.001||Math.min(w(o,r),w(s,r))<i)return;let u=Math.sign(Math.sin(l-c)),d=(e,t)=>({x:r.x+i*(Math.cos(e)*.51-Math.sin(e)*t),z:r.z+i*(Math.sin(e)*.51+Math.cos(e)*t)});e.box(r.x,.15,r.z,i,.015,i,6715527,c,i*.24);for(let t of[-.34,0,.34]){let n=d(c,t*u),o=d(l,-t*u),s=Array.from({length:7},(e,i)=>{let a=i/6,s=E(r,E(n,o,.5),t*.85);return E(E(n,s,a),E(s,o,a),a)});for(let t=1;t<s.length;t++){let n=s[t-1],r=s[t];e.box((n.x+r.x)/2,.17,(n.z+r.z)/2,w(n,r)+i*.024,.018,i*.065,6870757,Math.atan2(r.z-n.z,r.x-n.x),0,a?-1:-.48)}}}function e6(e,t,n,r,i,a,o){let s=n.around(t);if(t.k!==`R8`&&o<1.6)for(let[n,a]of[t,t.b].entries()){if(Array.from(s).some(e=>{if(e===t||r.has(_e(t.id,e.id)))return!1;let n=R(t,e,i);return n&&w(a,E(t,t.b,n[0]))<.51*k(t)[0]+.2})||be(t,n,i))continue;let o=k(t)[0]*.37,c=w(t,t.b);for(let n of[-1,1]){let r=a.x+n*o*(t.b.z-t.z)/c,i=a.z-n*o*(t.b.x-t.x)/c;e.box(r,.12,i,.32,1,.32,3359314),e.box(r,1.12,i,.32,.23,.32,0xffcc94,0,0,-.35)}}for(let n of s){if(t===n||n.b&&t.id>n.id)continue;let c=R(t,n,i);if(!c)continue;let l=E(t,t.b,c[0]),u=r.has(_e(t.id,n.id)),d=be(t,c[0],i)===1?4.25:.25;if(!n.b&&!a&&!u)continue;let f=k(t)[0];if(!u&&t.k===`R1`&&n.k===`R1`&&n.b&&(c[0]===0||c[0]===1)&&(w(l,n)<.01||w(l,n.b)<.01)&&!Array.from(s).some(e=>e!==t&&e!==n&&e.b&&w(l,E(e,e.b,fe(l,e)))<.01)&&E3(e,t,n,l,f,a),!u&&t.curve&&n.curve&&t.stroke===n.stroke)continue;if(n.b&&!u&&(t.k!==`R1`||n.k!==`R1`)){let t=Math.min(f,k(n)[0]);e.box(l.x,d,l.z,t,.025,t,3691368,0,t*.35)}if(!a&&!u)continue;let p=Math.max(u?5:3,o*(u?10:6));if(e.box(l.x,d+.03,l.z,p,.09,p,860724,0,p*.34),u)for(let t of[-1,1])e.box(l.x,d+.14,l.z,p*.8,.1,p*.16,0xff5b42,t*Math.PI/4,0,-1);else e.box(l.x,d+.14,l.z,p*.61,.1,p*.61,7405535,0,p*.21,-1)}}function t6(e){let t=new s3,n=e?13:4;t.box(0,.15,0,n,.65,1.95,4546166,0,.38),t.box(0,.8,0,n-.35,.74,1.8,1652047,0,.38),t.box(0,1.54,0,n-.48,.14,1.8,0xe7f4ff,0,.4);for(let e of[-1,1])t.box(0,.71,e*.97,n-.45,.11,.07,4779263,0,0,-1),t.box(n*.5,.5,e*.6,.09,.19,.44,0xbfffff,0,0,-1),t.box(-n*.5,.48,e*.6,.09,.16,.37,0xf55338,0,0,-1);return t.mesh()}function n6(e){e<0&&(e=-e-2);let t=new Ed({side:1,depthWrite:!1,uniforms:{offset:{value:(e%11-5)*.05}},vertexShader:`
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
 gl_FragColor=vec4(c,1.);}`});return new gu(new _d(9e3,32,20),t)}function r6(e){e.traverse(e=>{e instanceof gu&&(e instanceof td&&e.dispose(),e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),e.clear()}var i6=e=>Math.min(6,Math.max(.38,e*.24));function a6(e,t,n){if(!t.add.some(e=>/^[HWC]/.test(e.k)))return;let r=new ye(t.add,n,new Set(t.remove.map(e=>e.id))),i=new Set(e.cuts);for(let e of t.cuts)i.delete(e)||i.add(e);for(let n of t.add)if(/^[HWC]/.test(n.k)&&![...r.around(n)].some(t=>t.b&&!i.has(_e(n.id,t.id))&&R(n,t,P(e))))throw Error(`frontage`)}function o6(e,t,n,r,i=0,a){let o=[],s=new ye([],t,a?new Set([a.id]):void 0),c=t.visible(e.cam,r+340,e.items).filter(t=>t.b&&/^R[1-4]$/.test(t.k)&&pe(e.cam,t)<=r+320).sort((t,n)=>pe(e.cam,t)-pe(e.cam,n)||t.id-n.id),l=1600;for(let u of c){let c=u.x>u.b.x||u.x===u.b.x&&u.z>u.b.z,d=c?u.b:u,f=c?u:u.b,p=Math.sign(f.x-d.x),m=Math.sign(f.z-d.z),h=p&&m&&Math.abs(f.x-d.x)!==Math.abs(f.z-d.z),g=Math.max(Math.abs(f.x-d.x),Math.abs(f.z-d.z)),_=fe(e.cam,u),v=(c?1-_:_)*g;for(let c of[-1,1]){let _=-m*c,y=p*c,b={x:0,z:0,k:n,r:((y?y>0?2:0:_>0?1:3)+i)%4,id:a?.id??-1,seed:0,parcel:a?a.parcel:e.urban},[x,S]=k(b),T=!!(p&&m),E=T?Math.min(x,S):p?x:S,D=(Math.abs(_)*x+Math.abs(y)*S+k(u)[0]*Math.hypot(_,y))/2,O=Math.ceil(D/2.5)*2.5,A=_*(T?C(O/2):O),j=y*(T?O-C(O/2):O),M=C(Math.min(g,E)/2)+(u.parcel&&[...t.around(u)].some(e=>e.b&&e.id!==u.id&&pe(d,e)<=0)?k(u)[0]/2:0),N=Math.max(0,Math.floor((v-r-320-M)/E));for(let t=M+N*E;t<=Math.min(g,v+r+320);){if(--l<0||o.length>=240)return o;let n=(f.x-d.x)/g,i=(f.z-d.z)/g,p=(Math.abs(i)*x+Math.abs(n)*S+k(u)[0]*Math.hypot(n,i))/2/(n*n+i*i),m={...b,x:C(d.x+t*n+(h?-c*i*p:A)),z:C(d.z+t*i+(h?c*n*p:j)),id:-1-o.length},_=!1;if(w(m,e.cam)<=r+Math.max(x,S)&&R(u,m,P(e))&&(!a||!e.cuts.includes(_e(a.id,u.id))))try{_=!a2(e,m,s).length}catch{}_&&(s.add(m),o.push(m)),t+=_?E:Math.max(5,C(E/10))}}}return o}function s6(e,t,n){let r,i=1/0;for(let a of t){let t=pe(e,a);if(t>n)continue;let o=t*1e3+w(a,e);o<i&&(i=o,r=a)}return r}function c6(e,t,n,r,i,a=!1){if(n===`R8`)return e;let o=we(e,t,n,r,i);if(o!==e)return o;let s=e,c=r+1e-6,l=(a?40*D[b(n)]:S(n).width)/2,u=l+r;for(let n of t.keys([e.x-u,e.z-u,e.x+u,e.z+u]))for(let r of t.cells.get(n)??[]){if(r.b||r.k[0]===`T`)continue;let[t,n]=k(r);for(let a of[`x`,`z`]){let o=a===`x`?`z`:`x`,u=(a===`x`?t:n)/2,d=(a===`x`?n:t)/2,f=e[a]<r[a]?-1:1,p=r[a]+f*Math.ceil((u+l)/2.5)*2.5,m={...e,[a]:p};if(i){let t=e[a]-i[a];if(!t||t*(p-i[a])<=0)continue;m[o]=C(e[o]+(p-e[a])*(e[o]-i[o])/t)}if(Math.abs(m[o]-r[o])>d)continue;let h=w(m,e);h<c&&(c=h,s=m)}}return s}function l6(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.round(Math.atan2(r,n)*4/Math.PI)*Math.PI/4,a=n*Math.cos(i)+r*Math.sin(i);return T(C(e.x+a*Math.cos(i)),C(e.z+a*Math.sin(i)))}function u6(e,t,n,r,i){if(i<2500)return;let a=Math.max(Math.abs(r.x-n.x),Math.abs(r.z-n.z))/2.5;if(!a)return;let o=(r.x-n.x)/a,s=(r.z-n.z)/a,c=de(Math.floor((i+.5)/(Math.hypot(o,s)*1e3)),0,a);for(;c>0;){let r=i2(e,t,n,0,T(n.x+o*c,n.z+s*c));if(r.mm<=i)return r;c-=Math.max(1,Math.floor((r.mm-i)/(Math.hypot(o,s)*3e3)))}}function d6(e,t,n,r,i){let a=i,o=n;for(let s of r.keys([e.x-100,e.z-100,e.x+100,e.z+100]))for(let c of r.cells.get(s)||[]){if(!c.b||c.k===`R8`||pe(e,c)>95)continue;let r=Math.sign(c.b.x-c.x),s=Math.sign(c.b.z-c.z),l=C(((t.x-e.x)*r+(t.z-e.z)*s)/(r*r+s*s)),u=T(e.x+l*r,e.z+l*s),d=w(u,t);Math.abs(l)>=10&&d<a&&d<=w(n,t)+i*.2&&(a=d,o=u)}return o}function f6(e,t,n,r,i,a){if(!/^R[2-4]$/.test(n)||w(r,i)<10)return;let o={...r,b:i,k:n,r:0,id:-1,seed:0},s=[...t.around(o)].filter(e=>e.b&&/^R[1-3]$/.test(e.k)&&b(e.k)<b(n)&&(e.b.x-e.x)*(i.z-r.z)===(e.b.z-e.z)*(i.x-r.x)&&(e.x-r.x)*(i.z-r.z)===(e.z-r.z)*(i.x-r.x)&&Math.abs(fe(e,o)-fe(e.b,o))*w(r,i)>=Math.min(10,w(e,e.b)*.5));if(!s.length)return;let c=o2();c.remove=s.slice();for(let r of s){let i={...i2(e,n,r,0,r.b),id:r.id};for(let n of a2(e,i,t)){if(!a||n.b)throw Error(`narrow`);c.remove.includes(n)||c.remove.push(n)}c.add.push(i)}return c}function p6(e,t,n,r){let i=n.b,a=Math.sign(i.x-n.x),o=Math.sign(i.z-n.z),s=Math.max(Math.abs(i.x-n.x),Math.abs(i.z-n.z)),c=a*a+o*o,l=k(n)[0]/2*Math.sqrt(c),u=e=>Math.ceil(e/2.5)*2.5,d=1/0,f=-1/0,p=1/0,m=-1/0;for(let e of r){if(e.b)throw Error(`blocked`);let[t,r]=k(e),i=e.x-n.x,s=e.z-n.z,h=(a*i+o*s)/c,g=(a*s-o*i)/c,_=((Math.abs(a)*t+Math.abs(o)*r)/2+l)/c,v=((Math.abs(o)*t+Math.abs(a)*r)/2+l)/c;d=Math.min(d,-u(_-h)),f=Math.max(f,u(h+_)),p=Math.min(p,-u(v-g)),m=Math.max(m,u(g+v))}let h=(e,t)=>T(n.x+a*e-o*t,n.z+o*e+a*t);for(let r of[p,m].sort((e,t)=>Math.abs(e)-Math.abs(t)))for(let i of[!1,!0]){let a=i?0:Math.abs(r),o=h(0,0),c=h(s,0),l=[];d>=0&&(!a||d>=a)?l.push(o,h(d-a,0),h(d,r)):d>=0?l.push(o,h(0,r)):l.push(h(0,r)),f<=s&&f+a<=s?l.push(h(f,r),h(f+a,0),c):f<=s?l.push(h(s,r),c):l.push(h(s,r));let u=[];try{for(let r=1;r<l.length;r++){if(!w(l[r-1],l[r]))continue;let i=i2(e,n.k,l[r-1],0,l[r]);if(a2(e,i,t).length)throw Error(`blocked`);u.push(i)}if(u.length)return u}catch{}}throw Error(`blocked`)}function m6(e,t,n,r,i){let a=o2(),o=new ye([],t),s=0,c=0,l=r[0],u=!1,d=wy(e,n);for(let t of r.slice(1)){let r=l6(l,t);if(!w(l,r))continue;let f=i2(e,n,l,0,r),p=a2(e,f,o);if(p.some(e=>!!e.b))throw Error(`blocked`);let m=p.length&&!i?p6(e,o,f,p):[f];if(a.add.length&&w(l,m[0]))throw Error(`blocked`);for(let t of m){if(c+=t.mm,u)continue;let r=t.mm<=d-s?t:u6(e,n,t,t.b,d-s);if(r!==t&&(u=!0),!r)continue;let l=a2(e,r,o);if(l.some(e=>e.b||!i))throw Error(`blocked`);for(let e of l)a.remove.includes(e)||a.remove.push(e);a.add.push(r),o.add(r),s+=r.mm}l=m.at(-1).b}return{d:a,used:s,missing:Math.max(0,c-d)}}var h6=`HWCRT`,g6=15;function _6(e,t){let n={},r=[],i=e.worlds.map((e,i)=>{if(e.items.length<2048)return e;if(t.get(e.id)===e.items)r.push(i);else{let t=new Float64Array(g6*e.items.length),r=0;for(let n of e.items)t[r++]=n.id,t[r++]=h6.indexOf(n.k[0]),t[r++]=+n.k[1],t[r++]=n.x,t[r++]=n.z,t[r++]=n.r,t[r++]=n.seed,t[r++]=n.b?.x??NaN,t[r++]=n.b?.z??NaN,t[r++]=n.mm??NaN,t[r++]=n.layer??NaN,t[r++]=n.stroke??NaN,t[r++]=n.curve===void 0?NaN:Number(n.curve),t[r++]=n.parcel===void 0?NaN:Number(n.parcel),t[r++]=n.look??NaN;n[i]=t}return{...e,items:[]}});return{book:{...e,worlds:i},geometry:n,unchanged:r}}var v6=e=>new Map(e.worlds.map(e=>[e.id,e.items])),y6="(function(){var e={version:`2.0-RC1`,catalog:{7:[{tier:1,width:70,depth:70,seats:20,price:800,height:12,out:1,workHours:3.6,shopHours:1.8,jobG:9,shopG:5,appeal:1},{tier:2,width:80,depth:110,seats:70,price:2850,height:21,out:.96667,workHours:3.95,shopHours:2.15,jobG:9.33333,shopG:5.33333,appeal:1.03},{tier:3,width:120,depth:120,seats:250,price:10330,height:38,out:.93333,workHours:4.3,shopHours:2.5,jobG:9.66667,shopG:5.66667,appeal:1.06},{tier:4,width:140,depth:180,seats:900,price:37800,height:68,out:.9,workHours:4.65,shopHours:2.85,jobG:10,shopG:6,appeal:1.09},{tier:5,width:180,depth:210,seats:3200,price:136530,height:121,out:.86667,workHours:5,shopHours:3.2,jobG:10.33333,shopG:6.33333,appeal:1.12},{tier:6,width:220,depth:250,seats:11500,price:498330,height:216,out:.83333,workHours:5.35,shopHours:3.55,jobG:10.66667,shopG:6.66667,appeal:1.15},{tier:7,width:280,depth:300,seats:42e3,price:1848e3,height:384,out:.8,workHours:5.7,shopHours:3.9,jobG:11,shopG:7,appeal:1.18}]},roads:[{id:0,name:`歩道`,width:5,kph:5,cap:40,Gm:1,terminal:0,access:`ground`,wait:0},{id:1,name:`浮遊路`,width:10,kph:20,cap:180,Gm:5,terminal:0,access:`ground`,wait:.025},{id:2,name:`幹線`,width:20,kph:45,cap:800,Gm:20,terminal:0,access:`ground`,wait:.055},{id:3,name:`高速`,width:35,kph:110,cap:3600,Gm:90,terminal:0,access:`bridge`,wait:.1},{id:4,name:`磁気鉄道`,width:12,kph:180,cap:15e3,Gm:180,terminal:65e3,access:`bridge`,wait:.12},{id:5,name:`掘削軌道`,width:10,kph:140,cap:11e3,Gm:240,terminal:8e4,access:`rock`,wait:.15},{id:6,name:`リニア`,width:14,kph:520,cap:45e3,Gm:620,terminal:45e4,access:`bridge`,wait:.2},{id:7,name:`転移`,width:0,kph:0,cap:2500,Gm:0,terminal:18e5,access:`pair`,wait:.03}],skills:[{id:`yield`,base:1550,growth:1.95,gain:.045,max:16},{id:`settle`,base:350,growth:1.85,gain:.14,max:14},{id:`work`,base:950,growth:1.92,gain:.06,max:16},{id:`shop`,base:850,growth:1.92,gain:.06,max:16},{id:`speed`,base:600,growth:1.9,gain:.12,max:12},{id:`capacity`,base:850,growth:1.9,gain:.17,max:14},{id:`turn`,base:650,growth:1.9,gain:.08,max:14}],seedCash:6e3,landG:1600,firstLandG:5,landStep:8,side:40,work:.09,shop:.14,baseShop:.42,fillHours:.65,special:{baseRatio:.6,growth:1.75,gain:.035,max:10},discount:{baseRatio:.08,growth:1.28,gain:.01,max:10},targetHours:24,knee:70,alpha:.32,factor:7.5,cost:{yield:[1550,3023,5894,11494,22412,43703,85220,166179,324048,631893,1232191,2402772,4685404,9136538,17816249,34741685],settle:[350,648,1198,2217,4100,7585,14032,25958,48023,88842,164356,304059,562509,0xfe100],work:[950,1824,3503,6724,12911,24788,47592,91377,175442,336849,646750,1241759,2384177,4577619,8789028,16874933],shop:[850,1632,3134,6017,11552,22179,42583,81758,156975,301391,578671,1111048,2133211,4095764,7863867,0xe66300],speed:[600,1140,2166,4116,7820,14857,28228,53633,101902,193613,367864,698942],capacity:[850,1615,3069,5831,11078,21047,39989,75980,144361,274285,521141,990168,1881318,3574504],turn:[650,1235,2347,4459,8471,16095,30580,58102,110394,209748,398520,757187,1438655,2733444],S1:[480,840,1470,2573,4502,7879,13787,24128,42223,73890],D1:[64,82,105,135,172,220,282,361,462,591],S2:[1710,2993,5237,9165,16038,28067,49117,85954,150419,263232],D2:[228,292,374,479,613,784,1003,1284,1643,2103],S3:[6198,10847,18982,33218,58131,101729,178025,311543,545201,954101],D3:[827,1058,1354,1734,2219,2840,3635,4653,5955,7623],S4:[22680,39690,69458,121551,212714,372249,651436,1140012,1995021,3491287],D4:[3024,3871,4955,6342,8118,10391,13300,17024,21791,27892],S5:[81918,143357,250874,439030,768302,1344528,2352923,4117615,7205826,0xc06a93],D5:[10923,13981,17896,22906,29320,37530,48038,61488,78705,100742],S6:[298998,523247,915682,1602443,2804275,4907480,8588090,0xe553a6,26301025,46026794],D6:[39867,51029,65318,83606,107016,136980,175335,224428,287268,367703],S7:[1108800,1940400,3395700,5942475,0x9eae64,18198830,31847952,55733916,97534353,0xa2c72be],D7:[147840,189236,242222,310043,396855,507975,650208,832266,1065300,1363584]}};let t=[800,3600,22e3,15e4,11e5,84e5,64e6],n=[1,5,24,125,320,400,1250,0],r=[0,0,0,0,12e4,16e4,12e5,48e5],i=[[100,7200],[1e3,66e3],[1e4,6e5],[1e5,55e5]],a={yield:[6e3,2.15,16],settle:[900,2.05,14],work:[3200,2.05,16],shop:[2e3,2.05,16],speed:[900,2.25,12],capacity:[1500,2.15,14],turn:[1800,2.15,14],link:[1600,2.45,10],train:[72e3,2.1,10],workshop:[30,1.29,10],local:[1200,2.4,10],relay:[18e3,2.25,10],duet:[24e3,2.3,10]};for(let[n,r]of t.entries()){let t=n+1;a[`S`+t]=[r*.8,1.7,e.special.max],a[`A`+t]=[r*.6,1.65,e.special.max],a[`P`+t]=[r*.2,1.12,e.special.max],a[`I`+t]=[r*.15,1.4,e.special.max]}let o=Object.fromEntries(Object.entries(a).map(([e,[t,n,r]])=>[e,Array.from({length:r},(e,r)=>Math.round(t*n**r))])),s=[800,4e3,26e3,165e3,98e4,65e5,26e6];Object.fromEntries(Object.entries(o).map(([e,n])=>{let r=Number(e[1])-1,i=Number.isInteger(r)?s[r]/t[r]:{workshop:8,train:.75,speed:1.4,capacity:1.2,turn:1.2,shop:1.25,settle:1.3}[e]??1;return[e,n.map(e=>Math.round(e*i))]}));let c=e.roads.map((e,t)=>({...e,Gm:n[t],terminal:r[t]})),l=e.catalog[7].map((e,n)=>({...e,price:t[n]}));function u(e,t){let n=p(t).seats;return n+Math.round(n*(e.lv[`A`+t[1]]||0)/20)}function d(t){let n=0n;for(let r=1;r<=7;r++){let i=`D`+r;if(Object.hasOwn(t.lv,i)){for(let r of e.cost[i].slice(0,t.lv[i]))n+=BigInt(r);delete t.lv[i]}}let r=BigInt(t.spent);return n>r&&(n=r),t.spent=String(r-n),t.cash=String(BigInt(t.cash)+n),n}let f=e=>e.slice(1)-1,p=e=>l[f(e)],m=e=>c[f(e)],h=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),g=[1,2,2,4,2,.25,2,0],_=e=>f(e)<4?3:6;function v(e){if(e.parcel&&e.k[0]!==`T`){let t=40*(e.k[0]===`R`?g[f(e.k)]:_(e.k));return[t,t]}let[t,n]=e.k[0]==`R`?[m(e.k).width,m(e.k).width]:e.k[0]==`T`?[15,15]:[p(e.k).width,p(e.k).depth];return e.r%2?[n,t]:[t,n]}function y(e,[t,n,r,i]){let a=0,o=1;for(let[s,c,l,u]of[[e.x,e.b.x,t,r],[e.z,e.b.z,n,i]]){if(s===c){if(s<l||s>u)return;continue}let e=(l-s)/(c-s),t=(u-s)/(c-s);a=Math.max(a,Math.min(e,t)),o=Math.min(o,Math.max(e,t))}if(a<=o)return[a,o]}function b(e,t=0){let[n,r]=v(e),i=e.b||e;return[Math.min(e.x,i.x)-n/2-t,Math.min(e.z,i.z)-r/2-t,Math.max(e.x,i.x)+n/2+t,Math.max(e.z,i.z)+r/2+t]}let x=(e,t)=>e+`,`+t,S=[[-1,0],[0,-1],[1,0],[0,1]],C=e=>e.estate??{base:e.bounds,extra:[]},w=/* @__PURE__ */ new WeakMap;function T(e,t,n){let r=C(e),[i,a,o,s]=r.base;if(t>=i&&t<o&&n>=a&&n<s)return!0;if(!r.extra.length)return!1;let c=w.get(r.extra);return c||w.set(r.extra,c=new Set(r.extra)),c.has(x(t,n))}function E(e,t){if(!e.estate)return!0;let[n,r,i,a]=b(t),[o,s,c,l]=e.bounds;if(n<o||r<s||i>c||a>l)return!1;let u=v(t)[0]/2;for(let c=o+800*Math.floor((n-o)/800);c<i;c+=800){let n=r,i=a;if(t.b){let e=y(t,[c-u,s,c+800+u,l]);if(!e)continue;let r=t.b.z-t.z;n=t.z+Math.min(...e.map(e=>e*r))-u,i=t.z+Math.max(...e.map(e=>e*r))+u}for(let t=s+800*Math.floor((n-s)/800);t<i;t+=800)if(!T(e,c,t))return!1}return!0}function D(e){if(!e.estate)return e.terrain!==3;let{base:t,extra:n}=e.estate;if(!Array.isArray(t)||t.length!==4||!t.every(Number.isSafeInteger)||!Array.isArray(n)||n.length>5e5||![0,1].every(e=>t[e+2]>t[e]&&(t[e+2]-t[e])%800==0))return!1;let r=/* @__PURE__ */ new Set,[i,a,o,s]=t;for(let e of n){if(typeof e!=`string`)return!1;let[n,c]=e.split(`,`).map(Number);if(x(n,c)!==e||![n,c].every(Number.isSafeInteger)||(n-i)%800||(c-a)%800||r.has(e))return!1;let l=(e,n)=>e>=t[0]&&e<t[2]&&n>=t[1]&&n<t[3];if(l(n,c)||!S.some(([e,t])=>l(n+e*800,c+t*800)||r.has(x(n+e*800,c+t*800))))return!1;r.add(e),i=Math.min(i,n),a=Math.min(a,c),o=Math.max(o,n+800),s=Math.max(s,c+800)}return[i,a,o,s].every((t,n)=>t===e.bounds[n])}function O(e,t){return Number.isInteger(t)&&t>=0&&/^[HWC]/.test(e)&&(t<=2||e===`W7`&&t===3||e===`W3`&&t>=10&&t<=13||e===`C5`&&t>=14&&t<=16||e===`H1`&&t>=17&&t<=19||e[1]===`7`&&t>=20&&t<=25)}var k=Uint8Array,A=Uint16Array,j=Int32Array,ee=new k([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),te=new k([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ne=new k([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),M=function(e,t){for(var n=new A(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new j(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},N=M(ee,2),P=N.b,F=N.r;P[28]=258,F[258]=28;for(var I=M(te,0),L=I.b,R=I.r,z=new A(32768),B=0;B<32768;++B){var V=(B&43690)>>1|(B&21845)<<1;V=(V&52428)>>2|(V&13107)<<2,V=(V&61680)>>4|(V&3855)<<4,z[B]=((V&65280)>>8|(V&255)<<8)>>1}for(var H=(function(e,t,n){for(var r=e.length,i=0,a=new A(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new A(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new A(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[z[d]>>c]=l}else for(s=new A(r),i=0;i<r;++i)e[i]&&(s[i]=z[o[e[i]-1]++]>>15-e[i]);return s}),U=new k(288),B=0;B<144;++B)U[B]=8;for(var B=144;B<256;++B)U[B]=9;for(var B=256;B<280;++B)U[B]=7;for(var B=280;B<288;++B)U[B]=8;for(var W=new k(32),B=0;B<32;++B)W[B]=5;var G=/*#__PURE__*/ H(U,9,0),K=/*#__PURE__*/ H(U,9,1),q=/*#__PURE__*/ H(W,5,0),J=/*#__PURE__*/ H(W,5,1),re=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Y=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},ie=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},ae=function(e){return(e+7)/8|0},oe=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new k(e.subarray(t,n))},se=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],X=function(e,t,n){var r=Error(t||se[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,X),!n)throw r;return r},ce=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new k(0):n.subarray(0,t.b||0);s&&(n=new k(i*3));var _=function(e){var t=n.length;if(e>t){var r=new k(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=Y(e,d,1);var v=Y(e,d+1,3);if(d+=3,!v){var y=ae(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&X(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=K,m=J,h=9,g=5;else if(v==2){var S=Y(e,d,31)+257,C=Y(e,d+10,15)+4,w=S+Y(e,d+5,31)+1;d+=14;for(var T=new k(w),E=new k(19),D=0;D<C;++D)E[ne[D]]=Y(e,d+D*3,7);d+=C*3;for(var O=re(E),A=(1<<O)-1,j=H(E,O,1),D=0;D<w;){var M=j[Y(e,d,A)];d+=M&15;var y=M>>4;if(y<16)T[D++]=y;else{var N=0,F=0;for(y==16?(F=3+Y(e,d,3),d+=2,N=T[D-1]):y==17?(F=3+Y(e,d,7),d+=3):y==18&&(F=11+Y(e,d,127),d+=7);F--;)T[D++]=N}}var I=T.subarray(0,S),R=T.subarray(S);h=re(I),g=re(R),p=H(I,h,1),m=H(R,g,1)}else X(1);if(d>o){c&&X(0);break}}l&&_(f+131072);for(var z=(1<<h)-1,B=(1<<g)-1,V=d;;V=d){var N=p[ie(e,d)&z],U=N>>4;if((d+=N&15)>o){c&&X(0);break}if(N||X(2),U<256)n[f++]=U;else if(U==256){V=d,p=null;break}else{var W=U-254;if(U>264){var D=U-257,G=ee[D];W=Y(e,d,(1<<G)-1)+P[D],d+=G}var q=m[ie(e,d)&B],se=q>>4;q||X(3),d+=q&15;var R=L[se];if(se>3){var G=te[se];R+=ie(e,d)&(1<<G)-1,d+=G}if(d>o){c&&X(0);break}l&&_(f+131072);var ce=f+W;if(f<R){var Z=a-R,le=Math.min(R,ce);for(Z+f<0&&X(3);f<le;++f)n[f]=r[Z+f]}for(;f<ce;++f)n[f]=n[f-R]}}t.l=p,t.p=V,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?oe(n,0,f):n.subarray(0,f)},Z=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},le=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},ue=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new k(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new A(p+1),h=de(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new k(m),l:h}},de=function(e,t,n){return e.s==-1?Math.max(de(e.l,t,n+1),de(e.r,t,n+1)):t[e.s]=n},et=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new A(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},tt=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},nt=function(e,t,n){var r=n.length,i=ae(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},rt=function(e,t,n,r,i,a,o,s,c,l,u){Z(t,u++,n),++i[256];for(var d=ue(i,15),f=d.t,p=d.l,m=ue(a,15),h=m.t,g=m.l,_=et(f),v=_.c,y=_.n,b=et(h),x=b.c,S=b.n,C=new A(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=ue(C,7),E=T.t,D=T.l,O=19;O>4&&!E[ne[O-1]];--O);var k=l+5<<3,j=tt(i,U)+tt(a,W)+o,M=tt(i,f)+tt(a,h)+o+14+3*O+tt(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=j&&k<=M)return nt(t,u,e.subarray(c,c+l));var N,P,F,I;if(Z(t,u,1+(M<j)),u+=2,M<j){N=H(f,p,0),P=f,F=H(h,g,0),I=h;var L=H(E,D,0);Z(t,u,y-257),Z(t,u+5,S-1),Z(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)Z(t,u+3*w,E[ne[w]]);u+=3*O;for(var R=[v,x],z=0;z<2;++z)for(var B=R[z],w=0;w<B.length;++w){var V=B[w]&31;Z(t,u,L[V]),u+=E[V],V>15&&(Z(t,u,B[w]>>5&127),u+=B[w]>>12)}}else N=G,P=U,F=q,I=W;for(var w=0;w<s;++w){var K=r[w];if(K>255){var V=K>>18&31;le(t,u,N[V+257]),u+=P[V+257],V>7&&(Z(t,u,K>>23&31),u+=ee[V]);var J=K&31;le(t,u,F[J]),u+=I[J],J>3&&(le(t,u,K>>5&8191),u+=te[J])}else le(t,u,N[K]),u+=P[K]}return le(t,u,N[256]),u+P[256]},it=/*#__PURE__*/ new j([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),at=/*#__PURE__*/ new k(0),ot=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new k(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=it[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new A(32768),_=a.h||new A(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new j(25e3),S=new A(288),C=new A(32),w=0,T=0,E=a.i||0,D=0,O=d;E+2<o;++E){var ne=b(E),M=E&32767,N=_[ne];if(g[M]=N,_[ne]=M,d<=E){var P=o-E;if((w>7e3||D>24576)&&(P>423||!l)){u=rt(e,c,0,x,S,C,T,D,O,E-O,u),D=w=T=0,O=E;for(var I=0;I<286;++I)S[I]=0;for(var I=0;I<30;++I)C[I]=0}var L=2,z=0,B=m,V=M-N&32767;if(P>2&&ne==b(E-V))for(var H=Math.min(p,P)-1,U=Math.min(32767,E),W=Math.min(258,P);V<=U&&--B&&M!=N;){if(e[E+L]==e[E+L-V]){for(var G=0;G<W&&e[E+G]==e[E+G-V];++G);if(G>L){if(L=G,z=V,G>H)break;for(var K=Math.min(V,G-2),q=0,I=0;I<K;++I){var J=E-V+I&32767,re=J-g[J]&32767;re>q&&(q=re,N=J)}}}M=N,N=g[M],V+=M-N&32767}if(z){x[D++]=268435456|F[L]<<18|R[z];var Y=F[L]&31,ie=R[z]&31;T+=ee[Y]+te[ie],++S[257+Y],++C[ie],d=E+L,++w}else x[D++]=e[E],++S[e[E]]}}for(E=Math.max(E,d);E<o;++E)x[D++]=e[E],++S[e[E]];u=rt(e,c,l,x,S,C,T,D,O,E-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=E)}else{for(var se=Math.max(o,d+l),E=d;E<se;E+=65535){var X=E+65535;X>=o&&(c[u/8|0]=l,X=o),u=nt(c,u+1,e.subarray(E,X))}a.i=o}return oe(s,0,r+ae(u)+i)},st=/*#__PURE__*/ (function(){for(var e=/* @__PURE__ */ new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),ct=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=st[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},lt=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new k(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return ot(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},ut=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},dt=function(e,t){var n=t.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=t.level<2?4:t.level==9?2:0,e[9]=3,t.mtime!=0&&ut(e,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),n){e[3]=8;for(var r=0;r<=n.length;++r)e[r+10]=n.charCodeAt(r)}},en=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&X(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},tn=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},nn=function(e){return 10+(e.filename?e.filename.length+1:0)};function rn(e,t){t||={};var n=ct(),r=e.length;n.p(e);var i=lt(e,t,nn(t),8),a=i.length;return dt(i,t),ut(i,a-8,n.d()),ut(i,a-4,r),i}function an(e,t){var n=en(e),r=e.length-n-8,i=tn(e);return(r<0||i>r*1032)&&X(6,`invalid gzip data`),ce(e.subarray(n,-8),{i:2},t&&t.out||new k(i),t&&t.dictionary)}var on=typeof TextEncoder<`u`&&/*#__PURE__*/ new TextEncoder,sn=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{sn.decode(at,{stream:!0})}catch{}var cn=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:oe(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function ln(e,t){if(t){for(var n=new k(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(on)return on.encode(e);for(var i=e.length,a=new k(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new k(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return oe(a,0,o)}function un(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(sn)return sn.decode(e);var i=cn(e),a=i.s,n=i.r;return n.length&&X(8),a}function Q(e){if(!e)throw Error(`invalid`)}let $=e=>Number.isSafeInteger(e)&&e>=0,dn=e=>/^(?:[HWC][1-7]|R[1-8]|T[5-8])$/.test(e),er=e=>Q(Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<2e6);function tr(e){er(e),Q([e.h,e.pitch,e.fov,e.yaw].every(Number.isFinite)&&e.h>=1&&e.h<=2e6&&e.fov>=22&&e.fov<=96&&Math.abs(e.pitch)<=90)}function nr(e,t,n){let r=/* @__PURE__ */ new Set;Q(e.length<=5e5&&Array.isArray(e));for(let t of e){if(Q(dn(t.k)&&$(t.id)&&!r.has(t.id)&&$(t.r)&&t.r<4&&$(t.seed)),t.look!==void 0&&Q(O(t.k,t.look)),t.parcel!==void 0&&Q(typeof t.parcel==`boolean`),t.stroke!==void 0&&Q(t.b&&t.k!==`R8`&&$(t.stroke)),t.curve!==void 0&&Q(t.b&&typeof t.curve==`boolean`),r.add(t.id),er(t),Q(!!t.b==(t.k[0]===`R`)),t.b&&(er(t.b),Q($(t.mm)&&(t.mm>0||t.k===`R8`)&&(t.x!==t.b.x||t.z!==t.b.z))),n&&t.b){let n=h(t,t.b);t.k===`R8`?Q(n>=12800&&t.mm===0&&[t,t.b].every(t=>e.some(e=>e.k===`T8`&&h(e,t)<8))):Q(t.mm>=Math.round(n*1e3)&&t.mm<=Math.round(n*3e3))}if(n){let[e,r,i,a]=b(t);Q(e>=n[0]&&r>=n[1]&&i<=n[2]&&a<=n[3])}}for(let e of t)Q(/^\\d+\\/\\d+$/.test(e)&&e.split(`/`).every(e=>r.has(+e)))}function rr(t){Q((t.terrain===1||t.terrain===2||t.terrain===3)&&$(t.seed)&&$(t.next)&&typeof t.name==`string`&&t.name.length<=50&&typeof t.play==`boolean`&&typeof t.id==`string`);for(let e of[t.cash,t.spent,t.earned])Q(typeof e==`string`&&/^\\d{1,200}$/.test(e));for(let e of[t.waiting,t.last,t.age,t.high,t.peak,t.frac,...Object.values(t.milestones)])Q(Number.isFinite(e)&&e>=0);Q(t.frac<1&&t.bounds.length===4&&t.bounds.every(Number.isSafeInteger)&&[0,1].every(e=>{let n=t.bounds[e+2]-t.bounds[e];return n>=(t.estate?800:4e3)&&n<=1638400&&n%800==0})),Q(dn(t.tool)),tr(t.cam);for(let e of t.views)tr(e),Q(typeof e.name==`string`);Q(D(t)),nr(t.items,t.cuts,t.bounds),t.estate&&Q(t.items.every(e=>E(t,e)));for(let[e,n]of Object.entries(t.stock))Q(dn(e)&&$(n));for(let[n,r]of Object.entries(t.lv))Q($(r)&&(Object.hasOwn(o,n)?r<=o[n].length:/^D[1-7]$/.test(n)&&r<=e.cost.D1.length));for(let[e,n]of Object.entries(t.bonus||{}))Q(/^[HWC][1-7]$/.test(e)&&$(n)&&n<100);for(let[e,n]of Object.entries(t.arrivals||{}))Q(/^H[1-7]$/.test(e)&&$(n)&&n<=(t.stock[e]||0));let n=t.journal;if(n!==void 0){Q(!!n&&Array.isArray(n.places)&&n.places.length<=1e3);for(let e of n.places)er(e),Q(typeof e.name==`string`&&e.name.length<=60);for(let[e,t]of Object.entries(n.built))Q($(+e)&&$(t));for(let[e,t]of Object.entries(n.notes))Q($(+e)&&typeof t==`string`&&t.length<=240);n.bridge&&Q($(n.bridge.m)&&$(n.bridge.pop));for(let[e,t]of Object.entries(n.skyline))Q($(+e)&&Array.isArray(t)&&t.length===96&&t.every($));n.photo&&(tr(n.photo.at),Q(typeof n.photo.url==`string`&&n.photo.url.length<5e5&&/^data:image\\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(n.photo.url)))}let r=0;for(let e of t.items)if(Q(e.id<t.next&&(e.stroke===void 0||e.stroke>0&&e.stroke<t.next)),e.k[0]===`H`){let n=t.pop[e.id];Q(Number.isFinite(n)&&n>=0&&n<=u(t,e.k)),r++}Q(Object.keys(t.pop).length===r),t.rewardedThrough!==void 0&&Q(t.rewardedThrough<=t.peak&&i.some(([e])=>e===t.rewardedThrough)),t.epoch&&Q([t.epoch.offset,t.epoch.left,t.epoch.right].every(e=>Number.isFinite(e)&&e>=0)&&t.epoch.offset<=(t.epoch.routing===4?432:128))}function ir(e){let t=JSON.parse(un(an(e)));return Q(t.version===2),t.worlds.forEach(e=>{rr(e),d(e)}),t.plans.forEach(e=>nr(e.items,e.cuts)),t}let ar=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)});var or=class{db;gen=0;slot=0;fallback=!1;async load(){let e=indexedDB.open(`planet-one-v2`,1);e.onupgradeneeded=()=>e.result.createObjectStore(`book`),this.db=await ar(e);let t=this.db.transaction(`book`).objectStore(`book`),[n,r,i]=await Promise.all([`head`,0,1].map(e=>ar(t.get(e))));if(!n)return{version:2,worlds:[],active:``,plans:[]};this.gen=n.gen,this.slot=n.slot;try{return ir(this.slot?i:r)}catch{return this.fallback=!0,this.slot=1-this.slot,ir(this.slot?i:r)}}async save(e){let t=rn(ln(JSON.stringify(e)),{level:1});ir(t);let n=this.db.transaction(`book`,`readwrite`),r=n.objectStore(`book`),i=1-this.slot,a=this.gen+1;if(((await ar(r.get(`head`)))?.gen||0)!==this.gen)throw n.abort(),Error(`conflict`);r.put(t,i);let o=await ar(r.get(i));if(o.length!==t.length||o.some((e,n)=>t[n]!==e))throw n.abort(),Error(`invalid`);e.worlds.length||r.put(t,1-i),r.put({slot:i,gen:a},`head`),await new Promise((e,t)=>{n.oncomplete=()=>e(),n.onabort=()=>t(n.error)}),this.gen=a,this.slot=i}};function sr(e,t){for(let n of e.unchanged){let r=e.book.worlds[n],i=t.get(r.id);if(!i)throw Error(`invalid`);r.items=i}for(let[t,n]of Object.entries(e.geometry)){let r=e.book.worlds[Number(t)].items;for(let e=0;e<n.length;e+=15){let t={id:n[e],k:`HWCRT`[n[e+1]]+n[e+2],x:n[e+3],z:n[e+4],r:n[e+5],seed:n[e+6]};Number.isNaN(n[e+7])||(t.b={x:n[e+7],z:n[e+8]}),Number.isNaN(n[e+9])||(t.mm=n[e+9]),Number.isNaN(n[e+10])||(t.layer=n[e+10]),Number.isNaN(n[e+11])||(t.stroke=n[e+11]),Number.isNaN(n[e+12])||(t.curve=!!n[e+12]),Number.isNaN(n[e+13])||(t.parcel=!!n[e+13]),Number.isNaN(n[e+14])||(t.look=n[e+14]),r.push(t)}}return e.book}let cr=e=>new Map(e.worlds.map(e=>[e.id,e.items])),lr=new or,ur=/* @__PURE__ */ new Map;self.onmessage=async({data:e})=>{try{if(e===null){let e=await lr.load();ur=cr(e),self.postMessage({book:e,fallback:lr.fallback})}else{let t=sr(e,ur);await lr.save(t),ur=cr(t),self.postMessage({ok:!0})}}catch(e){self.postMessage({error:e instanceof Error?e.message:`invalid`})}}})();",b6=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,y6],{type:`text/javascript;charset=utf-8`});function x6(e){let t;try{if(!(t=b6&&(self.URL||self.webkitURL).createObjectURL(b6)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(y6),{name:e?.name})}}var S6=Uint8Array,C6=Uint16Array,w6=Int32Array,T6=new S6([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),E6=new S6([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),eb=new S6([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),tb=function(e,t){for(var n=new C6(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new w6(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},nb=tb(T6,2),rb=nb.b,ib=nb.r;rb[28]=258,ib[258]=28;for(var ab=tb(E6,0),ob=ab.b,sb=ab.r,cb=new C6(32768),lb=0;lb<32768;++lb){var ub=(lb&43690)>>1|(lb&21845)<<1;ub=(ub&52428)>>2|(ub&13107)<<2,ub=(ub&61680)>>4|(ub&3855)<<4,cb[lb]=((ub&65280)>>8|(ub&255)<<8)>>1}for(var db=(function(e,t,n){for(var r=e.length,i=0,a=new C6(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new C6(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new C6(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[cb[d]>>c]=l}else for(s=new C6(r),i=0;i<r;++i)e[i]&&(s[i]=cb[o[e[i]-1]++]>>15-e[i]);return s}),fb=new S6(288),lb=0;lb<144;++lb)fb[lb]=8;for(var lb=144;lb<256;++lb)fb[lb]=9;for(var lb=256;lb<280;++lb)fb[lb]=7;for(var lb=280;lb<288;++lb)fb[lb]=8;for(var pb=new S6(32),lb=0;lb<32;++lb)pb[lb]=5;var mb=db(fb,9,0),hb=db(fb,9,1),gb=db(pb,5,0),_b=db(pb,5,1),vb=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},yb=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},bb=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},xb=function(e){return(e+7)/8|0},Sb=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new S6(e.subarray(t,n))},Cb=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],wb=function(e,t,n){var r=Error(t||Cb[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,wb),!n)throw r;return r},Tb=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new S6(0):n.subarray(0,t.b||0);s&&(n=new S6(i*3));var _=function(e){var t=n.length;if(e>t){var r=new S6(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=yb(e,d,1);var v=yb(e,d+1,3);if(d+=3,!v){var y=xb(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&wb(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=hb,m=_b,h=9,g=5;else if(v==2){var S=yb(e,d,31)+257,C=yb(e,d+10,15)+4,w=S+yb(e,d+5,31)+1;d+=14;for(var T=new S6(w),E=new S6(19),D=0;D<C;++D)E[eb[D]]=yb(e,d+D*3,7);d+=C*3;for(var O=vb(E),k=(1<<O)-1,A=db(E,O,1),D=0;D<w;){var j=A[yb(e,d,k)];d+=j&15;var y=j>>4;if(y<16)T[D++]=y;else{var M=0,N=0;for(y==16?(N=3+yb(e,d,3),d+=2,M=T[D-1]):y==17?(N=3+yb(e,d,7),d+=3):y==18&&(N=11+yb(e,d,127),d+=7);N--;)T[D++]=M}}var P=T.subarray(0,S),ee=T.subarray(S);h=vb(P),g=vb(ee),p=db(P,h,1),m=db(ee,g,1)}else wb(1);if(d>o){c&&wb(0);break}}l&&_(f+131072);for(var te=(1<<h)-1,ne=(1<<g)-1,re=d;;re=d){var M=p[bb(e,d)&te],ie=M>>4;if((d+=M&15)>o){c&&wb(0);break}if(M||wb(2),ie<256)n[f++]=ie;else if(ie==256){re=d,p=null;break}else{var ae=ie-254;if(ie>264){var D=ie-257,F=T6[D];ae=yb(e,d,(1<<F)-1)+rb[D],d+=F}var I=m[bb(e,d)&ne],L=I>>4;I||wb(3),d+=I&15;var ee=ob[L];if(L>3){var F=E6[L];ee+=bb(e,d)&(1<<F)-1,d+=F}if(d>o){c&&wb(0);break}l&&_(f+131072);var oe=f+ae;if(f<ee){var se=a-ee,ce=Math.min(ee,oe);for(se+f<0&&wb(3);f<ce;++f)n[f]=r[se+f]}for(;f<oe;++f)n[f]=n[f-ee]}}t.l=p,t.p=re,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?Sb(n,0,f):n.subarray(0,f)},Eb=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},e8=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},t8=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new S6(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new C6(p+1),h=n8(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new S6(m),l:h}},n8=function(e,t,n){return e.s==-1?Math.max(n8(e.l,t,n+1),n8(e.r,t,n+1)):t[e.s]=n},r8=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new C6(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},i8=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},a8=function(e,t,n){var r=n.length,i=xb(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},o8=function(e,t,n,r,i,a,o,s,c,l,u){Eb(t,u++,n),++i[256];for(var d=t8(i,15),f=d.t,p=d.l,m=t8(a,15),h=m.t,g=m.l,_=r8(f),v=_.c,y=_.n,b=r8(h),x=b.c,S=b.n,C=new C6(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=t8(C,7),E=T.t,D=T.l,O=19;O>4&&!E[eb[O-1]];--O);var k=l+5<<3,A=i8(i,fb)+i8(a,pb)+o,j=i8(i,f)+i8(a,h)+o+14+3*O+i8(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return a8(t,u,e.subarray(c,c+l));var M,N,P,ee;if(Eb(t,u,1+(j<A)),u+=2,j<A){M=db(f,p,0),N=f,P=db(h,g,0),ee=h;var te=db(E,D,0);Eb(t,u,y-257),Eb(t,u+5,S-1),Eb(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)Eb(t,u+3*w,E[eb[w]]);u+=3*O;for(var ne=[v,x],re=0;re<2;++re)for(var ie=ne[re],w=0;w<ie.length;++w){var ae=ie[w]&31;Eb(t,u,te[ae]),u+=E[ae],ae>15&&(Eb(t,u,ie[w]>>5&127),u+=ie[w]>>12)}}else M=mb,N=fb,P=gb,ee=pb;for(var w=0;w<s;++w){var F=r[w];if(F>255){var ae=F>>18&31;e8(t,u,M[ae+257]),u+=N[ae+257],ae>7&&(Eb(t,u,F>>23&31),u+=T6[ae]);var I=F&31;e8(t,u,P[I]),u+=ee[I],I>3&&(e8(t,u,F>>5&8191),u+=E6[I])}else e8(t,u,M[F]),u+=N[F]}return e8(t,u,M[256]),u+N[256]},s8=new w6([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),c8=new S6(0),l8=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new S6(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=s8[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new C6(32768),_=a.h||new C6(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new w6(25e3),S=new C6(288),C=new C6(32),w=0,T=0,E=a.i||0,D=0,O=d;E+2<o;++E){var k=b(E),A=E&32767,j=_[k];if(g[A]=j,_[k]=A,d<=E){var M=o-E;if((w>7e3||D>24576)&&(M>423||!l)){u=o8(e,c,0,x,S,C,T,D,O,E-O,u),D=w=T=0,O=E;for(var N=0;N<286;++N)S[N]=0;for(var N=0;N<30;++N)C[N]=0}var P=2,ee=0,te=m,ne=A-j&32767;if(M>2&&k==b(E-ne))for(var re=Math.min(p,M)-1,ie=Math.min(32767,E),ae=Math.min(258,M);ne<=ie&&--te&&A!=j;){if(e[E+P]==e[E+P-ne]){for(var F=0;F<ae&&e[E+F]==e[E+F-ne];++F);if(F>P){if(P=F,ee=ne,F>re)break;for(var I=Math.min(ne,F-2),L=0,N=0;N<I;++N){var oe=E-ne+N&32767,se=oe-g[oe]&32767;se>L&&(L=se,j=oe)}}}A=j,j=g[A],ne+=A-j&32767}if(ee){x[D++]=268435456|ib[P]<<18|sb[ee];var ce=ib[P]&31,le=sb[ee]&31;T+=T6[ce]+E6[le],++S[257+ce],++C[le],d=E+P,++w}else x[D++]=e[E],++S[e[E]]}}for(E=Math.max(E,d);E<o;++E)x[D++]=e[E],++S[e[E]];u=o8(e,c,l,x,S,C,T,D,O,E-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=E)}else{for(var ue=Math.max(o,d+l),E=d;E<ue;E+=65535){var de=E+65535;de>=o&&(c[u/8|0]=l,de=o),u=a8(c,u+1,e.subarray(E,de))}a.i=o}return Sb(s,0,r+xb(u)+i)},u8=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),d8=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=u8[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},f8=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new S6(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return l8(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},p8=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},m8=function(e,t){var n=t.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=t.level<2?4:t.level==9?2:0,e[9]=3,t.mtime!=0&&p8(e,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),n){e[3]=8;for(var r=0;r<=n.length;++r)e[r+10]=n.charCodeAt(r)}},h8=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&wb(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},g8=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},_8=function(e){return 10+(e.filename?e.filename.length+1:0)};function v8(e,t){t||={};var n=d8(),r=e.length;n.p(e);var i=f8(e,t,_8(t),8),a=i.length;return m8(i,t),p8(i,a-8,n.d()),p8(i,a-4,r),i}function y8(e,t){var n=h8(e),r=e.length-n-8,i=g8(e);return(r<0||i>r*1032)&&wb(6,`invalid gzip data`),Tb(e.subarray(n,-8),{i:2},t&&t.out||new S6(i),t&&t.dictionary)}var b8=typeof TextEncoder<`u`&&new TextEncoder,x8=typeof TextDecoder<`u`&&new TextDecoder;try{x8.decode(c8,{stream:!0})}catch{}var S8=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:Sb(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function C8(e,t){if(t){for(var n=new S6(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(b8)return b8.encode(e);for(var i=e.length,a=new S6(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new S6(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return Sb(a,0,o)}function w8(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(x8)return x8.decode(e);var i=S8(e),a=i.s,n=i.r;return n.length&&wb(8),a}function T8(e){if(!e)throw Error(`invalid`)}var E8=e=>Number.isSafeInteger(e)&&e>=0,ex=e=>/^(?:[HWC][1-7]|R[1-8]|T[5-8])$/.test(e),tx=e=>T8(Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<2e6);function nx(e){tx(e),T8([e.h,e.pitch,e.fov,e.yaw].every(Number.isFinite)&&e.h>=1&&e.h<=2e6&&e.fov>=22&&e.fov<=96&&Math.abs(e.pitch)<=90)}function rx(e,t,n){let r=new Set;T8(e.length<=5e5&&Array.isArray(e));for(let t of e){if(T8(ex(t.k)&&E8(t.id)&&!r.has(t.id)&&E8(t.r)&&t.r<4&&E8(t.seed)),t.look!==void 0&&T8(xy(t.k,t.look)),t.parcel!==void 0&&T8(typeof t.parcel==`boolean`),t.stroke!==void 0&&T8(t.b&&t.k!==`R8`&&E8(t.stroke)),t.curve!==void 0&&T8(t.b&&typeof t.curve==`boolean`),r.add(t.id),tx(t),T8(!!t.b==(t.k[0]===`R`)),t.b&&(tx(t.b),T8(E8(t.mm)&&(t.mm>0||t.k===`R8`)&&(t.x!==t.b.x||t.z!==t.b.z))),n&&t.b){let n=w(t,t.b);t.k===`R8`?T8(n>=12800&&t.mm===0&&[t,t.b].every(t=>e.some(e=>e.k===`T8`&&w(e,t)<8))):T8(t.mm>=Math.round(n*1e3)&&t.mm<=Math.round(n*3e3))}if(n){let[e,r,i,a]=ve(t);T8(e>=n[0]&&r>=n[1]&&i<=n[2]&&a<=n[3])}}for(let e of t)T8(/^\d+\/\d+$/.test(e)&&e.split(`/`).every(e=>r.has(+e)))}function ix(t){T8((t.terrain===1||t.terrain===2||t.terrain===3)&&E8(t.seed)&&E8(t.next)&&typeof t.name==`string`&&t.name.length<=50&&typeof t.play==`boolean`&&typeof t.id==`string`);for(let e of[t.cash,t.spent,t.earned])T8(typeof e==`string`&&/^\d{1,200}$/.test(e));for(let e of[t.waiting,t.last,t.age,t.high,t.peak,t.frac,...Object.values(t.milestones)])T8(Number.isFinite(e)&&e>=0);T8(t.frac<1&&t.bounds.length===4&&t.bounds.every(Number.isSafeInteger)&&[0,1].every(e=>{let n=t.bounds[e+2]-t.bounds[e];return n>=(t.estate?800:4e3)&&n<=1638400&&n%800==0})),T8(ex(t.tool)),nx(t.cam);for(let e of t.views)nx(e),T8(typeof e.name==`string`);T8(_y(t)),rx(t.items,t.cuts,t.bounds),t.estate&&T8(t.items.every(e=>py(t,e)));for(let[e,n]of Object.entries(t.stock))T8(ex(e)&&E8(n));for(let[n,r]of Object.entries(t.lv))T8(E8(r)&&(Object.hasOwn(l,n)?r<=l[n].length:/^D[1-7]$/.test(n)&&r<=e.cost.D1.length));for(let[e,n]of Object.entries(t.bonus||{}))T8(/^[HWC][1-7]$/.test(e)&&E8(n)&&n<100);for(let[e,n]of Object.entries(t.arrivals||{}))T8(/^H[1-7]$/.test(e)&&E8(n)&&n<=(t.stock[e]||0));let n=t.journal;if(n!==void 0){T8(!!n&&Array.isArray(n.places)&&n.places.length<=1e3);for(let e of n.places)tx(e),T8(typeof e.name==`string`&&e.name.length<=60);for(let[e,t]of Object.entries(n.built))T8(E8(+e)&&E8(t));for(let[e,t]of Object.entries(n.notes))T8(E8(+e)&&typeof t==`string`&&t.length<=240);n.bridge&&T8(E8(n.bridge.m)&&E8(n.bridge.pop));for(let[e,t]of Object.entries(n.skyline))T8(E8(+e)&&Array.isArray(t)&&t.length===96&&t.every(E8));n.photo&&(nx(n.photo.at),T8(typeof n.photo.url==`string`&&n.photo.url.length<5e5&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(n.photo.url)))}let r=0;for(let e of t.items)if(T8(e.id<t.next&&(e.stroke===void 0||e.stroke>0&&e.stroke<t.next)),e.k[0]===`H`){let n=t.pop[e.id];T8(Number.isFinite(n)&&n>=0&&n<=g(t,e.k)),r++}T8(Object.keys(t.pop).length===r),t.rewardedThrough!==void 0&&T8(t.rewardedThrough<=t.peak&&a.some(([e])=>e===t.rewardedThrough)),t.epoch&&T8([t.epoch.offset,t.epoch.left,t.epoch.right].every(e=>Number.isFinite(e)&&e>=0)&&t.epoch.offset<=(t.epoch.routing===4?432:128))}function ax(e,t){T8(e.length<64e6);let n=JSON.parse(e);T8(n.version===2);let r=n.city;return ix(r),_(r),r.id=crypto.randomUUID(),r.last=t,delete r.epoch,r}function ox(e){let t=JSON.parse(w8(y8(e)));return T8(t.version===2),t.worlds.forEach(e=>{ix(e),_(e)}),t.plans.forEach(e=>rx(e.items,e.cuts)),t}var sx=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)}),cx=class{db;gen=0;slot=0;fallback=!1;async load(){let e=indexedDB.open(`planet-one-v2`,1);e.onupgradeneeded=()=>e.result.createObjectStore(`book`),this.db=await sx(e);let t=this.db.transaction(`book`).objectStore(`book`),[n,r,i]=await Promise.all([`head`,0,1].map(e=>sx(t.get(e))));if(!n)return{version:2,worlds:[],active:``,plans:[]};this.gen=n.gen,this.slot=n.slot;try{return ox(this.slot?i:r)}catch{return this.fallback=!0,this.slot=1-this.slot,ox(this.slot?i:r)}}async save(e){let t=v8(C8(JSON.stringify(e)),{level:1});ox(t);let n=this.db.transaction(`book`,`readwrite`),r=n.objectStore(`book`),i=1-this.slot,a=this.gen+1;if(((await sx(r.get(`head`)))?.gen||0)!==this.gen)throw n.abort(),Error(`conflict`);r.put(t,i);let o=await sx(r.get(i));if(o.length!==t.length||o.some((e,n)=>t[n]!==e))throw n.abort(),Error(`invalid`);e.worlds.length||r.put(t,1-i),r.put({slot:i,gen:a},`head`),await new Promise((e,t)=>{n.oncomplete=()=>e(),n.onabort=()=>t(n.error)}),this.gen=a,this.slot=i}},lx=class{previous=new Map;worker;local;failed=!1;fallback=!1;send(e){return new Promise((t,n)=>{let r=this.worker;if(this.failed)n(Error(`storage`));else if(r.onmessage=({data:e})=>{e.error?n(Error(e.error)):(e.book&&(this.fallback=e.fallback),t(e.book))},r.onerror=r.onmessageerror=()=>{this.failed=!0,n(Error(`worker`))},!e)r.postMessage(null);else{let t=_6(e,this.previous);r.postMessage(t,Object.values(t.geometry).map(e=>e.buffer))}})}async load(){try{this.worker=new x6;let e=await this.send(null);return this.previous=v6(e),e}catch(e){if(this.worker&&!this.failed)throw e;this.worker?.terminate(),this.local=new cx;let t=await this.local.load();return this.fallback=this.local.fallback,t}}async save(e){if(this.local)return this.local.save(e);let t=v6(e);await this.send(e),this.previous=t}},ux=new yy,dx,fx=2,px=e=>Number((e/40).toFixed(2)),mx=document.querySelector(`canvas`),hx=document.querySelector(`main`),gx=document.querySelector(`aside`),_x=function(e){let t=-1,n=-1,r=T(0,0),i=T(0,0),a=1,o=0,s=0,c=e=>ot(e.clientX,e.clientY);function l(t){r=function(e,t,n){let r=w(t,e),i=de((r/n-.1)/.9);return i?T((t.x-e.x)*i/r,(t.z-e.z)*i/r):T(0,0)}(i,t,a);let n=e.querySelector(`.pilot i`);n&&(n.style.transform=`translate(`+r.x*a+`px,`+r.z*a+`px)`)}function u(e){e===t&&(t=-1,l(i)),e===n&&(n=-1,o=0)}function d(){u(t),u(n),s=0}e.addEventListener(`pointerdown`,e=>{let r=e.target.closest(`[data-flight]`);if(r){if(e.preventDefault(),e.stopImmediatePropagation(),r.dataset.flight===`pad`){if(t!==-1)return;t=e.pointerId;let n=r.getBoundingClientRect();i=ot((n.left+n.right)/2,(n.top+n.bottom)/2),a=n.width*.31,l(c(e))}else{if(n!==-1)return;n=e.pointerId,o=Number(r.dataset.flight)}r.setPointerCapture(e.pointerId),s=performance.now()}},!0),e.addEventListener(`pointermove`,e=>{e.pointerId===t&&l(c(e))});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>u(e.pointerId));return window.addEventListener(`blur`,d),{tick:function(e,i,a){if(t<0&&n<0)return!1;let c=Math.min(.09,Math.max(0,(a-s)/1e3));return s=a,!c||!r.x&&!r.z&&!o?!1:(rt(e,r,o,c,i),!0)},reset:d}}(hx),q=function(e){let t=document.createElement(`canvas`);t.id=`marks`,t.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none`,e.after(t);let n=t.getContext(`2d`),r=new _v({canvas:e,antialias:!0,powerPreference:`high-performance`}),i=new gs,a=new pp(-1,1,1,-1,.1,3e4),o=new fp(55,1,.15,15e3),s=a,c=new os,l=new os,u=new os,d=new os,f=new os,p=new hp(0xfff1db,2.58);p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-230,right:230,top:230,bottom:-230,far:1700}),p.shadow.bias=-28e-5,p.shadow.normalBias=.19,p.castShadow=!0,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.shadowMap.autoUpdate=!1;let m=new ep(0xd5eaff,6386580,1.7),h=new Ea(512,256),_={value:!1},v={value:new aa},y=new fp;i.add(m,p,p.target,c,l,d,u,f),i.fog=new hs(6388635,48e-5);let b=0,x=n6(7),C=-1,T=!1,D=!0,O=``,j=!0,ee=!1,te=!1,ie,ae=[],F=[],I=0,L=0,oe={value:0},se=vv(),ce={value:1};function le(e){c.children[1]&&(c.children[1].material.map=null),r6(c),C=e,x=n6(C),c.add(x);let t=se,n=new gu(new hd(16e3,16e3,64,64),new tf({map:t}));n.material.onBeforeCompile=e=>{e.uniforms.guideScale=oe,e.uniforms.groundZoom=ce,e.fragmentShader=`uniform float guideScale,groundZoom;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 a=(vMapUv-vec2(8.))*groundZoom;
        vec2 b=mat2(2.,1.,-1.,2.)*a;
        vec3 lunar=texture2D(map,a).rgb*.54+texture2D(map,b).rgb*.32+texture2D(map,b*4.).rgb*.14;
        diffuseColor.rgb*=lunar;
        if(guideScale>0.){
          vec2 grid=a*guideScale;
          vec2 d=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.0001));
          float line=1.-smoothstep(.1,.95,min(d.x,d.y));
          diffuseColor.rgb*=1.-.32*line;
        }
      `)},n.rotation.x=-Math.PI/2,n.material.polygonOffset=!0,n.material.polygonOffsetFactor=.12,n.material.polygonOffsetUnits=2,n.receiveShadow=!0,c.add(n);let r=M(C),i=new gu(bv(e),new Ed({vertexShader:`varying vec3 world;varying vec2 disc;void main(){disc=uv*2.-1.;world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,polygonOffset:!0,polygonOffsetFactor:-.16,polygonOffsetUnits:-2,uniforms:{reflection:{value:h.texture},reflected:_,screen:v},fragmentShader:xv}));i.rotation.x=-Math.PI/2,i.scale.set(295,320,1),i.position.set(r.x,.07,r.z),c.add(i);let a=new s3,o=new s3,s;for(let t=0;t<250;t++){let n=A(t)*6.28,i=Math.sqrt(A(t+3))*N(n,e),o=r.x+Math.cos(n)*i*289,s=r.z+Math.sin(n)*i*316;a.box(o,.08,s,A(t+5)*10,.012,.32,t%8?3233397:9483468)}for(let t=0;t<820;t++){let n=t*2.39996,i=N(n,e)+A(t+4)**2*.083-.008,o=r.x+Math.cos(n)*295*i,s=r.z+Math.sin(n)*320*i,c=1+A(t+390)**3*10;a.box(o,0,s,c,c*(.07+A(t+23)*.15),c*.7,t%2?8491683:5465465,n+t,c*.3)}for(let t=0;t<2100;t++){let n=(A(e+t)-.5)*3100,i=(A(t+90)-.5)*3100,o=A(t+41)**3*5+.3;w({x:n,z:i},r)>325&&Math.hypot(n,i)>150&&a.box(n,0,i,o,o*.25,o*.67,4674919,t,o*.2)}if(e<0){let t=[],n=[];for(let r=0;r<=(e<=-3000002?1920:544);r++){let i=(e<=-3000002?-4800:-800)+5*r,[o,s]=re(i,e);t.push(o,.064,i,s,.064,i);let c=r*2;if(r&&n.push(c-2,c,c-1,c-1,c,c+1),s>o&&r%2==0)for(let e of[o,s])a.box(e,0,i,4+A(r)*5,A(r+7)*1.1,8,6517895,r,.9)}let r=new pl;r.setAttribute(`position`,new Ec(t,3)),r.setIndex(n),r.computeVertexNormals(),s=new gu(r,new tf({color:2181473,roughness:.36,side:2}));for(let[t,n,r,i]of ne(e))for(let e of[-1,1])for(let o=0;o<7;o++){let s=.35*Math.sin(o+n);a.box(t+e*(r+7+o*14),.015,n+s*i*.32,16,.013,1.25-o*.12,4807790,s)}for(let[t,n,r,i,a]of ne(e))for(let s=-24;s<=24;s+=e<=-3000002?4:1){let c=Math.sqrt(1-(s/25)**2);for(let l=0;l<4;l++)o.box(t+r*s/25,a*c*l*.19,n,r*(e<=-3000002?.34:.09),a*c*(.21+A(s+l)*.19),i*c*(1.76-.28*l),[5530485,7503498,6583172,9805995][l],.07*Math.sin(s),2)}}let l=a.mesh();l.castShadow=!1,c.add(l,yv(e)),s&&c.add(s,o.mesh())}let ue=new as;return{guides:function(e){if(!e.length&&!d.children.length||(r6(d),j=!0,!e.length))return;let t=new s3;for(let n of e){let[e,r]=k(n);t.box(n.x,.18,n.z,e-4,.02,r-4,1457480,0,0,-1);for(let i of[-1,1])t.box(n.x+i*(e-5)/2,.22,n.z,1.6,.02,r-4,5700058,0,0,-1),t.box(n.x,.22,n.z+i*(r-5)/2,e-4,.02,1.6,5700058,0,0,-1);t.box(n.x,.25,n.z,9,.02,1.6,7536618,0,0,-1),t.box(n.x,.25,n.z,1.6,.02,9,7536618,0,0,-1)}let n=t.mesh();Object.assign(n.material,{transparent:!0,opacity:.47,depthTest:!1,depthWrite:!1}),n.renderOrder=8,d.add(n)},previewShadow:function(e,t){let[n,r]=k(e),i=t*530/630,a=e.x,o=e.z,s=n*.33,c=r*.32,l=[[a-s,o-c],[a+s,o-c],[a+s+i,o-c+i],[a+s+i,o+c+i],[a-s+i,o+c+i],[a-s,o+c]],d=new pl;d.setAttribute(`position`,new Ec(l.flatMap(([e,t])=>[e,.05,t]),3)),d.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]);let f=new gu(d,new Tl({side:2,color:1450034,opacity:.26,transparent:!0,depthWrite:!1,depthTest:!1}));f.renderOrder=9,u.add(f),j=!0},dot:function(e,t){let n=Math.max(3,ie.h/85),r=new gu(new gd(t?0:n*.68,n,20),new Tl({color:t?5701565:0xffffff,transparent:!0,depthTest:!1,depthWrite:!1,side:2}));r.rotation.x=-Math.PI/2,r.position.set(e.x,.6,e.z),r.renderOrder=12,u.add(r),j=!0},update:function(n,u,d=!1,h=``,_=new Map,v=!1,y=!0,S=!0,A,M,N,ne){te=!S,b=n.lv.train||0,ie=u,ee=d,D=y,T=v;let re=it(),I=at(),L=re/I,se=Math.PI/180,ue=u.yaw*se,de=u.pitch*se;(t.width!==re||t.height!==I)&&(t.width=re,t.height=I),C!==P(n)&&le(P(n));let pe=Math.min(devicePixelRatio,te?T?.55:.76:T?.8:1.65);if(r.getPixelRatio()!==pe&&r.setPixelRatio(pe),(e.width!==Math.floor(re*pe)||e.height!==Math.floor(I*pe))&&r.setSize(re,I,!1),d)s=o,o.near=i6(u.h),o.aspect=L,o.fov=u.fov,o.updateProjectionMatrix(),o.position.set(u.x,u.h,u.z),o.rotation.order=`YXZ`,o.rotation.set(de,-ue,0);else{s=a;let e=u.h/2,t=Math.max(6e3,u.h*1.1/Math.sin(de));a.far=t*2+1e3;let n=h?12*u.h/I:0;Object.assign(a,{left:-e*L,right:e*L,top:e-n,bottom:-e-n}),a.updateProjectionMatrix(),a.position.set(u.x-t*Math.sin(ue)*Math.cos(de),t*Math.sin(de),u.z+t*Math.cos(ue)*Math.cos(de)),a.up.set(Math.sin(ue)*Math.sin(de),Math.cos(de),-Math.cos(ue)*Math.sin(de)),a.lookAt(u.x,0,u.z)}s.updateMatrixWorld(),x.position.copy(s.position),oe.value=h&&u.h<1800?n.urban?25:u.h<110?400:u.h<600?100:10:0;let me=!d&&u.h>(T?2600:4200),he=d?T?4800:Math.min(9e3,6900+u.h):Math.max(260,u.h*Math.hypot(L,1/Math.sin(de))*.56)+320,ge=c.children[1];{let e=u;c.children[1].position.set(Math.round(e.x/1e3)*1e3,0,Math.round(e.z/1e3)*1e3)}let ve=d?1.4:Math.max(1,(he+1600)/8e3);ce.value=ve,ge.scale.set(ve,ve,1),x.visible=d,c.children[3].visible=!te&&!me&&(d||u.h>480||Math.hypot(u.x,u.z)>280),c.children[4].visible=!me,c.children[6]&&(c.children[6].visible=!me),p.target.position.set(u.x,0,u.z),p.position.set(u.x-530,630,u.z-530),r.shadowMap.enabled=!T,r.shadowMap.needsUpdate=!te,m.intensity=d?.53:1.7,p.intensity=d?1.04:2.58,i.fog=d?new hs(5532807,T?38e-5:245e-6):null,j=!0;let be=me?Math.max(200,u.h*.09):d?190:120,xe=[Math.ceil(he/be),d?Math.round(u.yaw/20):0,d?Math.round(u.fov/10):0,d?Math.round(u.pitch/10):0,me,Math.round(u.x/be),Math.round(u.z/be),Math.ceil(u.h/150),T,h,d].join();if(!S&&xe===O)return;O=xe,r6(l),r6(f),F=[],ae=[];let Se=A?.visible(u,he+250,n.items)??n.items,Ce=[];if(me){l.add(b3(Se,h,!1,!0,u.h/I));return}let z=new s3,we=new Set(n.cuts),Te=h===`R`||h===`T`,Ee=A??new ye(Se);n.estate&&!d&&vy(n,(e,t,n,r)=>{z.box((e+n)/2,.14,(t+r)/2,Math.abs(n-e)||2,.25,Math.abs(r-t)||2,6878175,0,0,-.55)});let et=Math.tan((u.fov+10)*se/2),tt=(Math.abs(u.pitch)+10)*se,nt=Math.atan2(et*L,Math.cos(tt)-Math.sin(tt)*et)+21*se,rt=Math.cos(nt),ot=Math.sin(ue),st=-Math.cos(ue);for(let e of Se){let t=w(e,u);if(!(d&&!e.b&&nt<Math.PI/2&&t>480&&(e.x-u.x)*ot+(e.z-u.z)*st<t*rt-360)&&!(t>he+(e.b?0:k(e)[1]*.8)&&(!e.b||t>he+w(e,e.b)))){if(e.b){let t=w(u,E(e,e.b,fe(u,e)));if(t>he+30||d&&t>480&&nt<Math.PI/2&&Math.max((e.x-u.x)*ot+(e.z-u.z)*st,(e.b.x-u.x)*ot+(e.b.z-u.z)*st)<t*rt-300)continue;if(t>2600&&!e.layer){Ce.push(e);continue}if(T3(z,e,C,t<(T?130:320),d,Te),(t<550||we.size)&&e6(z,e,Ee,we,C,Te,u.h/I),N!==0&&_.get(e.id)&&t<700&&e.k!==`R8`)for(let t of M?.get(e.id)??[{from:0,to:1,pressure:_.get(e.id)}])F.push({i:e,usage:t})}else{let r=e.k[0]==`H`?(n.pop[e.id]||0)/g(n,e.k):_.get(e.id)||0;N!==void 0&&e.k[0]!==`T`&&(r=N);let i=h===e.k[0],a=r3[`HWCT`.indexOf(e.k[0])];if(t>(T?1450:d?2550:2350)||!d&&u.h>2750&&t>1250){Ce.push(e);continue}if(i){let[t,n]=k(e),r=Math.min(3,t*.06,n*.06);for(let i of[-1,1])z.box(e.x+i*(t-r)/2,.55,e.z,r,.15,n,a,0,0,-1),z.box(e.x,.55,e.z+i*(n-r)/2,t-2*r,.15,r,a,0,0,-1)}if(e.k[0]===`T`&&t<350){if(d&&t<86&&!T&&l.children.length<8){let t=T2(n,Ee,e).neighbors;if(t.length){let n=document.createElement(`canvas`);n.width=256,n.height=56;let r=n.getContext(`2d`);r.fillStyle=`#112736`,r.fillRect(0,0,256,56),r.fillStyle=`#b6f4e7`,r.font=`bold 30px sans-serif`;let{item:i,distance:a}=t.sort((e,t)=>e.distance-t.distance)[0],o=Math.atan2(i.z-e.z,i.x-e.x),s=[`E`,`SE`,`S`,`SW`,`W`,`NW`,`N`,`NE`][(Math.round(o*4/Math.PI)+8)%8];r.fillText(s+`  `+a+` m`,12,40,226);let c=new ld(n);c.colorSpace=ri;let u=new gu(new hd(5,1.09),new Tl({map:c}));u.position.set(e.x,3.4,e.z+6.1),l.add(u)}}let r=1.8/(1+.1*(n.lv.relay||0));for(let t of[-1,1])z.box(e.x+t*r,9.6,e.z,.64,.22,.64,8123352,0,.1,-.72)}let o=[],s=0;if(e.k[0]!==`T`&&+e.k[1]<=3&&t<800)for(let r of Ee.around(e)){if(!r.b&&r!==e&&t<150&&!T){let t=e.r*Math.PI/2,i=(r.z-e.z)*Math.cos(t)-(r.x-e.x)*Math.sin(t);if(Math.abs(i)>w(e,r)*.72){let e=r.k[0]===`H`?(n.pop[r.id]||0)/g(n,r.k):_.get(r.id)||0;e>Math.abs(s)&&(s=Math.sign(i)*e)}}if(!r.b||we.has(_e(e.id,r.id)))continue;let i=R(e,r,C);i&&o.push(E(r,r.b,i[1]))}if(n.urban&&e.k[0]!==`T`){let n=d&&+e.k[1]>=5&&t<(T?740:1250)&&t>400?1:t>(T?480:950)||u.h>1200?2:+(t>(T?190:470)||!d&&u.h>730);C3(z,e,te&&t>500?2:n,r,h);continue}c3(z,e,t<(T?115:265)&&(d||u.h<900),r,h,o,n.lv[`A`+e.k[1]],!!ne?.has(e.id),d&&t<160&&y&&N!==0?ae:void 0,s)}}}if(F.sort((e,t)=>w(u,E(e.i,e.i.b,fe(u,e.i)))-w(u,E(t.i,t.i.b,fe(u,t.i)))),Ce.length&&l.add(b3(Ce,h,d,!1,0)),l.add(z.mesh()),ae.sort((e,t)=>w(e.door,u)-w(t.door,u)),F.length||ae.length){let e=new s3;for(let t of[-1,1])e.box(0,0,.105*t,.16,.85,.14,1913935),e.box(0,.8,.23*t,.14,.49,.12,8691120);e.box(0,.73,0,.39,.65,.33,0xc6e3ed,0,.07),e.box(0,1.26,0,.38,.41,.38,0xe6fafb,0,.12),e.box(0,1.36,0,.39,.19,.4,1452095);let t=new s3;t.box(0,0,0,4.4,.012,1.5,1252906,0,.62);let n=new s3;n.box(0,0,0,.11,2.18,.95,7506072),n.box(0,1.28,0,.14,.48,.67,1980234);let r=e.mesh(),i=T?8:32;for(let e of[r,t6(!1),t6(!0),t.mesh(),n.mesh()])f.add(new td(e.geometry,e.material,i))}},draw:function(e,a,l=!1){if(a&&(I+=Math.min(100,e-L)/1e3),L=e,!l&&!j&&(!a||!D||!f.children.length))return!1;n.clearRect(0,0,t.width,t.height);let u=f.children[0],d=!1;if(u){let e=[0,0,0,0,0],r=T?8:32,i=0;if(ee)for(let{door:t,street:n,angle:a,seed:o}of ae){let c=w(t,ie),l=w(t,n);if(c>120||i>=r/2||l<4)continue;let u=new H(t.x,1,t.z).project(s);if(u.z>1||Math.abs(u.x)>1.25||Math.abs(u.y)>1.2)continue;let d=(I*1.36+A(o)*l)%(l+10)-l,p=Math.min(1,(120-c)/32);if(ue.rotation.y=-a,d<-.8){let r=E(t,n,-d/l);ue.position.set(r.x,.13,r.z),ue.scale.setScalar(p),ue.updateMatrix(),f.children[0].setMatrixAt(e[0]++,ue.matrix),i++}if(c<45&&!T&&e[4]+4<=r){ue.scale.setScalar(1);for(let n of[0,1])for(let r of[-1,1]){let i=Math.min(1,Math.max(0,2-Math.abs(d-(n?3:-1.6)))),o=1.65-.42*n,s=r*(.48+i*.89);ue.position.set(t.x+o*Math.cos(a)-s*Math.sin(a),.32,t.z+o*Math.sin(a)+s*Math.cos(a)),ue.updateMatrix(),f.children[4].setMatrixAt(e[4]++,ue.matrix)}}}for(let{i:a,usage:o}of F){if(i>=r)break;let c=S(a.k),l=c.id===0?0:c.id>=4?2:1,u=w(a,a.b)*(o.to-o.from);if(u<.01)continue;let d=o.pressure;for(let p=0;p<Math.min(12,Math.max(2,Math.ceil(d*14)))&&!(i>=r);p++){let m=(I*c.kph/3.6/u/(1+.6*Math.min(2,d)**3)+A(p+a.seed))%1,h=o.from+(o.to-o.from)*(p%2?1-m:m),g=E(a,a.b,h),_=be(a,h,C);if(_<0)continue;let v=_?4.12:.23,y=Math.atan2(a.b.z-a.z,a.b.x-a.x),x=c.width*(l===0?.15:l===1?.26:.17)*(p%2?-1:1);if(g.x-=Math.sin(y)*x,g.z+=Math.cos(y)*x,!ee&&ie.h>=140){let e=new H(g.x,v,g.z).project(s),r=(1+e.x)*t.width/2,o=(1-e.y)*t.height/2;r>=0&&o>=0&&r<=t.width&&o<=t.height&&(n.fillStyle=p%2?`#ffdfa9`:`#b5ffff`,n.beginPath(),n.arc(r,o,S(a.k).id?2.3:1.3,0,Math.PI*2),n.fill(),i++);continue}if(ee&&w(g,ie)>(l===0?110:500))continue;if(ee){let e=new H(g.x,v,g.z).project(s);if(Math.abs(e.x)>1.1||Math.abs(e.y)>1.1||e.z>1)continue}let T=f.children[l];ue.position.set(g.x,v+(c.id===1?.68:0),g.z),ue.rotation.y=-y+(p%2?Math.PI:0),ue.scale.set(c.id===6?1.65:1,l===0?1+.027*Math.sin(I*9+p):1,1),ee&&l===0&&ue.scale.multiplyScalar(Math.min(1,(110-w(g,ie))/25)),ue.updateMatrix(),T.setMatrixAt(e[l]++,ue.matrix),c.id===1&&(ue.position.set(g.x+.26,v-.04,g.z+.26),ue.updateMatrix(),f.children[3].setMatrixAt(e[3]++,ue.matrix)),i++;for(let t=1;l===2&&c.id!==6&&t<=1+(b>0?Math.ceil(b/3):0)&&u>45&&i<r&&m*u>14*t&&be(a,h+(p%2?1:-1)*13.6*t/w(a,a.b),C)===_;t++)ue.translateX(-13.6),ue.updateMatrix(),T.setMatrixAt(e[l]++,ue.matrix),i++}}f.children.forEach((t,n)=>{let r=t,i=(ee||ie.h<140)&&e[n]>0;d||=i||r.visible&&r.count>0,r.visible=i,r.frustumCulled=!1,r.count=e[n],r.instanceMatrix.needsUpdate=!0})}if(l||j||a&&D&&d){if(j){let e=c.children[2];if(_.value=ee&&!T&&!te&&w(ie,M(C))<1350&&new ad().setFromProjectionMatrix(new no().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)).intersectsObject(e),_.value){y.copy(o),y.position.y=.14-o.position.y,y.rotation.x=-o.rotation.x;let t=c.children[1],n=c.children[3],a=n.visible;e.visible=t.visible=n.visible=f.visible=!1,x.position.copy(y.position),r.getDrawingBufferSize(v.value),r.setRenderTarget(h),r.render(i,y),r.setRenderTarget(null),x.position.copy(s.position),e.visible=t.visible=f.visible=!0,n.visible=a}}return r.render(i,s),j=!1,!0}return!1},ground:function(e,t){let n=new im;n.setFromCamera(new aa(e/it()*2-1,1-t/at()*2),s);let r=n.ray.intersectPlane(new _l(new H(0,1,0),0),new H);return{x:r?.x||0,z:r?.z||0}},mark:function(e,t=51967,n=!0){n&&r6(u);let r=new s3;for(let n of e){let[i,a]=k(n),o=n.b?E(n,n.b,.5):n,s=n.b?Math.atan2(n.b.z-n.z,n.b.x-n.x):0;if(r.box(o.x,.2,o.z,n.b?w(n,n.b):i,.3,a||12,t,s,0,-1),n.parcel&&n.b&&/^R[1-4]$/.test(n.k)&&e.length<80&&(!n.curve||e.length<12)){let e=w(n,n.b),t=(e,t,n,i,a)=>{r.box(o.x+e*Math.cos(s)-t*Math.sin(s),.1,o.z+e*Math.sin(s)+t*Math.cos(s),n,.05,i,a?0x9cf6eb:7379116,s,0,-.25)};for(let n of[-1,1]){for(let r=1;r<=6;r++)t(0,n*(i/2+r*40),e,r%3?.95:2.3,r%3==0);for(let r=0;r<=Math.min(96,e/40);r++)t(r*40-e/2,n*(i/2+120),r%3?.85:2,240,r%3==0)}}if(!n.b)for(let e of[-1,1]){let o=Math.min(2,i*.06);r.box(n.x+e*(i-o)/2,.52,n.z,o,.08,a,t,0,0,-1),r.box(n.x,.52,n.z+e*(a-o)/2,i,.08,o,t,0,0,-1)}}let i=r.mesh();Object.assign(i.material,{transparent:!0,opacity:.49,depthTest:!1,depthWrite:!1}),i.renderOrder=10,u.add(i),j=!0},gl:r,screenPoint:function(e){let t=new H(e.x,0,e.z).project(s);return{x:(t.x+1)*it()/2,z:(1-t.y)*at()/2}}}}(mx),vx=new lx,yx={worlds:[],active:``,version:2,plans:[]},J=L(),Y=new v4(J),X=`home`,Z=``,Q,bx,xx,Sx=!1,Cx,wx=!1,Tx=0,Ex=[],e5=`straight`,t5,n5=!1,r5=!1,i5=!1,a5=1,o5=``,s5=0,c5=``,l5=``,u5=!1,d5=!1,f5=[],p5=o2(),m5=0,h5=0,g5=Promise.resolve(),_5=0,v5,y5={id:``,time:0,n:0},b5=``,x5=[],S5=!1,C5=!1,w5=0,T5=0,E5,e7=0,t7,n7=0,r7=-1,i7=!1,a7,o7,s7=Date.now(),c7=performance.now(),l7=()=>Math.floor(s7+performance.now()-c7),u7=()=>{s7=Math.max(l7(),Date.now()),c7=performance.now()},d7=()=>[`Ae`,`Ly`,`Io`,`Ny`,`Ori`,`Ve`,`Sol`][Math.floor(Math.random()*7)]+[`ria`,`thys`,`lune`,`nara`,`dora`,`phia`,`ris`][Math.floor(Math.random()*7)],f7=d7(),p7=0,m7=0;function h7(e){Sx&&xx?d5&&(b5=e):(gx.textContent=e,clearTimeout(m5),m5=window.setTimeout(()=>gx.textContent=``,3200))}function g7(){if(v||!u5||d5)return g5;let e=yx;return _5>=2?g5:(_5++,g5=g5.then(()=>{if(!d5)return vx.save(e)}).catch(e=>{d5=!0,h7(ty(e))}).finally(()=>_5--))}function _7(){localStorage.setItem(`po2.settings`,JSON.stringify(Sv))}var v7=0,y7=0,b7=new Set;function x7(e=!0){x5=[],hx.querySelectorAll(`.lotHint`).forEach(e=>e.remove()),clearTimeout(v7),cancelAnimationFrame(y7),e?b7=E2(J,Y):y7=requestAnimationFrame(()=>{y7=requestAnimationFrame(()=>{v7=window.setTimeout(()=>x7(),190)})});let t=!xx&&Z===`edit`&&/^[HWC]/.test(J.tool)&&!c5;(e||!t)&&(Ex=t?o6(J,Y.index.grid,J.tool,J.cam.h*Math.hypot(it()/at(),1)*.55,Tx,bx):[],q.guides(Ex)),xx&&a7&&v?q.update(a7,xx,!0,``,new Map,Sv.low,!1,e):(q.update(J,xx||J.cam,!!xx,Z===`edit`?J.tool[0]:``,Y.flow,Sv.low,!Sv.reduce,e,Y.index.grid,Y.lanes,v5,b7),t5&&!X&&nw())}var S7;function C7(e,t){yx.worlds.includes(J)&&X!==`home`&&!aS&&Y.tick(l7()),S5=C5=!1,t7=v5=void 0,J=e,S7=v?{...e.cam}:void 0,aS=!1,dx=void 0,J.urban=!0,ue(J,l7()),yx.active=J.id;let n=BigInt(J.cash),r=Math.floor(g4(J));(Y=t??new v4(J)).tick(l7()),Y.refresh(!1);let i=Y.rewardNotice;Y.rewardNotice=0,p7=Y.rate,m7=performance.now(),t5=void 0,p5=o2(),f5=[],r5=!1,Z=X=c5=``,xx=Cx=Q=bx=void 0,wx=Sx=!1,q.mark([]),t?iS(J.views[0]):x7(),T9(),g7();let a=BigInt(J.cash)-n-BigInt(i);!v&&(a>0||i||Math.floor(g4(J))>r)&&h7([a>0?`+`+Ev(a)+` G`:``,Math.floor(g4(J))>r?`♙ +`+Ev(Math.floor(g4(J))-r):``,i?`★ +`+Ev(i)+` G`:``].filter(Boolean).join(`　`))}var w7=(e,t,n=e)=>K(n,G(e),`flat`,t),T7=()=>w7(`close`,W(`閉じる`,`Close`)),E7=e=>`<div class="row">`+e+`</div>`,e9=e=>`<div class="line">`+e+`</div>`,t9=(e,t)=>`<button class="setting" data-a="pref:`+e+`" role="switch" aria-checked="`+!!Sv[e]+`">`+t+`<i></i></button>`,n9=(e,t)=>`<section class="section"><h3>`+e+`</h3><div>`+t+`</div></section>`,r9=(e,t)=>e===`R8`?Ev(t)+W(`組`,` pair`):e[0]===`R`?(t/4e4).toLocaleString(`en-US`,{maximumFractionDigits:3})+`m`:Ev(t),i9=e=>r9(e,h3(J,Y.index.totals,e).left);function a9(e){let t=m[e],n=_3(J,e),r=(e,t,n)=>`<span>`+G(e)+`<i style="--p:`+t*10+`%"></i>`+n+`</span>`;return`<div class="meters">`+r(`people`,n.flowBars,Ev(n.cap)+`/h`)+(t.kph?r(`speed`,n.speedBars,Number(n.speed.toFixed(2))+` km/h`):r(`time`,0,Number((t.wait*60).toFixed(2))+` min`))+`</div>`}var o9=e=>Ev(e)+` G`;function s9(e){return K(`pave:`+e,o9(Sy(J,e)*40)+`/m　→`,`fare`)}var c9=()=>E7([1,5,10,99].map(e=>K(`count:`+e,e===99?`MAX`:`+`+e,e===a5?`on`:``)).join(``)),l9=()=>[W(`全体生産性`,`Productivity`),W(`移住支援`,`Migration`),W(`労働単価`,`Wages`),W(`消費単価`,`Spending`),W(`輸送速度`,`Speed`),W(`輸送容量`,`Capacity`),W(`施設回転`,`Turnover`)];function u9(e){let t=Sy(J,e),n=x(e);return e[0]===`R`?e9(`<b class="routeName">`+G(e)+Cv(e)+`</b>`+a9(b(e))+`<b>▣ `+i9(e)+`</b>`)+s9(e):`<h3>`+G(e[0])+Cv(e)+` `+(`HWC`.includes(e[0])?`S`+e[1]:``)+`</h3>`+e9((`HWC`.includes(e[0])?O(e)+`×`+O(e)+` m · `+G(`people`)+g(J,e)+` · `+(e[0]==`H`?n.out+`×`:(e[0]==`W`?n.workHours:n.shopHours)+` h`):a9(b(e)))+`<b>`+o9(t)+` × 1</b><span>▣ `+i9(e)+`</span>`)+c9()+e9(`<input id="qty" aria-label="`+W(`購入数`,`Quantity`)+`" type="number" min="1" value="`+(a5===99?BigInt(J.cash)/BigInt(t):a5)+`"><span id="eta"></span>`+K(`order`,G(`buy`)+`<b id="total"></b>`,`on`,W(`購入`,`Buy`)+` `+Cv(e)))}function d9(e,t,n,r){let i=r?[r]:Object.keys(e.stock).filter(t=>/^[HWC]/.test(t)&&e.stock[t]>0).sort((e,t)=>+t[1]-e[1]);for(let r of i){let i=o6(e,t,r,n);if(i.length)return i.slice(0,32)}return[]}function f9(){let e=E7([`shop`,`roads`,`skill`,`land`].map((e,t)=>K(e,[W(`建物`,`Buildings`),W(`交通`,`Transit`),W(`強化`,`Upgrade`),W(`開拓`,`Land`)][t],e===X?`on`:``)).join(``));if(X===`skill`)return e+`<div id="income">`+ey(Y.rate/3600)+`</div>`+p9();if(X===`land`)return e+ux.panel(J);if(X===`roads`)return e+m.map((e,t)=>e9(`<b class="routeName">`+G(`R`+(t+1))+Cv(`R`+(t+1))+`<small>`+(e.width?`↔ `+D[t]+`m`:`≥320m`)+`</small></b>`+a9(t)+(t===7?``:`<b class="roadStock">`+G(`box`)+i9(`R`+(t+1))+`</b>`)+(t>=4?K(`buy:T`+(t+1),G(t===7?`R8`:`T`)+`<span>`+o9(Sy(J,`T`+(t+1)))+`<small>`+W(t===7?`端末`:`駅`,t===7?`Gate`:`Hub`)+` × `+i9(`T`+(t+1))+`</small></span>`):``)+(t===7?``:s9(`R`+(t+1))))).join(``);let t=[`H`,`W`,`C`];return e+`<div class="grid"><b></b>`+t.map(e=>`<b class="`+e+`">`+G(e)+Cv(e)+`</b>`).join(``)+Array.from({length:7},(e,n)=>`<b>S`+(n+1)+`</b>`+t.map(e=>{let t=e+(n+1),r=Sy(J,t);return K(`buy:`+t,oy(t)+`<span>`+o9(r)+`<small>`+G(`people`)+Ev(g(J,t))+` `+G(`box`)+i9(t)+`</small>`+(J.lv[`P`+t[1]]?`<i class="prod" style="--p:`+(J.bonus?.[t]||0)+`%"></i>`:``)+`</span>`,BigInt(r)>BigInt(J.cash)?`dim`:``,W(`購入`,`Buy`)+` `+Cv(t)+` S`+t[1]+` · `+o9(r)+` · `+W(`定員`,`Capacity`)+` `+Ev(g(J,t))+` · `+W(`在庫`,`Stock`)+` `+i9(t))}).join(``)).join(``)+`</div>`}function p9(){let e=[`S`,`A`,`P`,`I`],t={S:[W(`効率`,`Yield`),`skill`],A:[W(`増築`,`Expand`),`W`],P:[W(`増産`,`Bonus`),`box`],I:[W(`入植船`,`Arrival`),`R2`],link:[W(`連携`,`District`),`plan`],train:[W(`増結`,`Trains`),`R5`],workshop:[W(`工房`,`Workshop`),`build`],local:[W(`近所の店`,`Local`),`C`],relay:[W(`中継`,`Relay`),`R8`],duet:[W(`共鳴`,`Synergy`),`H`]},n=[`yield`,`settle`,`work`,`shop`,`speed`,`capacity`,`turn`];n.forEach((e,n)=>t[e]=[l9()[n],[`skill`,`H`,`W`,`C`,`speed`,`people`,`time`][n]]);function r(e){let n=J.lv[e]||0,r=t2(J,e,a5),[i,a]=t[e]||t[e[0]],o=r.count?o9(r.total):n===l[e].length?`MAX`:`—`,s=Math.round(n*100/l[e].length),c=e===`duet`?G(`H`)+G(`W`):e===`link`?G(`H`)+G(`W`)+G(`C`):G(a);return K(`upgrade:`+e,c+`<span>`+i+` `+n+`<b>`+o+`</b><i style="--p:`+s+`%"></i></span>`,r.count&&BigInt(r.total)<=BigInt(J.cash)?`afford`:`dim`,i+` `+e+` `+n+` `+o)}return c9()+`<div class="upgrades compact">`+Array.from({length:7},(t,n)=>`<b>S`+(n+1)+`</b>`+e.map(e=>r(e+(n+1))).join(``)).join(``)+`</div><h3>`+W(`惑星全体`,`Planet`)+`</h3><div class="upgrades global">`+[`link`,`train`,`workshop`,`local`,`relay`,`duet`,...n].map(r).join(``)+`</div>`}function m9(){let{throughput:e,limit:t,served:n,open:r,capped:i}=b4(Y);return`<small>`+W(`通過`,`Flow`)+` `+Ev(e)+` → `+W(`上限あり`,`Capped`)+` `+Ev(n)+` / `+Ev(t)+`/h<br>`+W(`高速迂回`,`Bypass`)+` `+Ev(r.viaRoad)+` → `+Ev(i.viaRoad)+`/h · `+Math.round(r.pressure*100)+` → `+Math.round(i.pressure*100)+`%<br>`+Ev(r.rate)+` → `+Ev(i.rate)+` G/h</small>`+K(`trainTrial`,`+1 `+G(`R5`),``,W(`駅を増結`,`Upgrade station`))}function h9(){let e=t4(J),t=[...Object.entries(e.skyline),[W(`現在`,`Now`),r4(J)]],n=Math.max(1,...t.map(([,e])=>Math.max(...e))),r=t.map(([e,t])=>e9(Tv(e)+` <svg width="70%" viewBox="0 0 285 54"><polyline fill="none" stroke="#6dfde0" points="`+t.map((e,t)=>3*t+`,`+(52-e*50/n)).join(` `)+`"/></svg>`)).join(``);return E7(K(`far`,W(`最遠の住宅`,`Farthest home`))+K(`timeline`,W(`建築記録`,`Buildings`)))+(e.bridge?e9(W(`初の橋`,`First bridge`)+` · `+px(e.bridge.m)+` m　♙ `+Ev(e.bridge.pop)):``)+r}function g9(e){if(e.b)return e9(s4(J,e));let t=t4(J),n=(Y.trips.get(e.id)||[]).slice(0,6).map((t,n)=>{let r=b2(J,Y,e,n),i=Math.max(0,Math.round(g(J,r.to.k)*(1-(Y.flow.get(r.to.id)||0))));return e9(K(`trace:`+n,G(r.to.k[0])+` S`+r.to.k[1]+` → `+px(r.length)+`m`)+`　`+W(`負荷`,`Peak`)+` `+Math.round(100*r.peak)+`%　`+W(`空席`,`Free`)+` `+i)}).join(``);return e9(K(`note`,`✎ `+W(`メモ`,`Note`))+Tv(t.notes[e.id]||``)+(+e.k[1]>=4&&J.views.length?K(`sight`,W(`★からの視線`,`Sight line`)):``))+(e.k[0]===`H`?n||e9(J.pop[e.id]?W(`利用経路なし`,`No trips`):W(`空室`,`Vacant`)):``)}function _9(){let e=``,t=``;if(X===`home`)return`<div class="veil home"><section><small>`+W(`プラネットワン`,`ORBITAL SETTLEMENT`)+`</small><h1>PLANET <b>ONE</b></h1><p>`+W(`1,000万人が暮らす、新しい故郷へ。`,`A new home for 10 million people.`)+`</p>`+(yx.worlds.length?K(`resume`,G(`play`)+W(`つづきから`,`Continue`)+`<span>`+Tv((yx.worlds.find(e=>e.id===yx.active)||yx.worlds[0]).name)+`</span>`,`on`):``)+E7(K(`new`,`＋ `+W(`新しい惑星`,`New planet`),yx.worlds.length?``:`on`)+K(`demo`,G(`eye`)+W(`発展都市デモ`,`Demo city`)))+E7(K(`list`,G(`plan`)+W(`惑星一覧`,`Planets`)+`　`+yx.worlds.length)+K(`settings`,G(`settings`)+W(`設定`,`Settings`)))+`</section></div>`;if(X===`loading`)return`<div class="veil home"><section class="preparing"><small>PLANET ONE / `+u3[uS].name+`</small><h2 id="phase">`+W(`街区を配置中`,`Building city`)+`</h2><progress max="100" value="2"></progress>`+K(`cancelTour`,W(`戻る`,`Back`))+`</section></div>`;if(X===`demos`)return`<div class="veil home"><section class="cityList">`+e9(`<h2>`+W(`発展都市デモ`,`City demos`)+`</h2><small>`+W(`保存なし`,`Unsaved`)+`</small>`+T7())+[3,4].map((e,t)=>{let n=u3[e];return K(`tour:`+e,`<i>0`+(t+1)+`</i><span>`+(n.population===1e7?W(`目標都市`,`Goal city`):e===4?W(`負荷テスト`,`Stress test`):W(n.ja,n.en))+`</span><strong>`+W([`1万`,`10万`,`100万`,`1,000万`,`1億`][e]+`人`,Ev(n.population))+`</strong><small>`+Ev(n.lots)+W(` 区画`,` lots`)+`</small><b>›</b>`,`stage`)}).join(``)+`</section></div>`;let n=[`settings`,`views`,`viewTools`,`viewDemo`,`manage`].includes(X);switch(X){case`new`:t=W(`新しい惑星`,`New planet`),e=E7(`<input aria-label="`+W(`惑星名`,`Planet name`)+`" maxlength="24" id="planetName" value="`+Tv(f7)+`">`+K(`roll`,`⟳`)+K(`start`,`Hello, World.`,`on`));break;case`list`:t=W(`惑星一覧`,`Planets`),e=yx.worlds.map((e,t)=>e9(K(`city:`+t,Tv(e.name))+` `+a4(e)+`　`+Ev(g4(e))+` ♙ `+o9(e.cash)+K(`export:`+t,`↓ JSON`))).join(``)+K(`import`,`↑ JSON`)+(aS&&!v&&yx.worlds.length&&u5&&!d5?K(`clearWorlds`,W(`この端末の惑星をすべて削除`,`Delete all local planets`),`danger`):``);break;case`settings`:t=W(`設定`,`Settings`),e=n9(W(`表示と負荷`,`Display & performance`),t9(`low`,W(`軽量描画`,`Low graphics`))+t9(`idle`,W(`静止時に節電`,`Idle power saver`))+t9(`reduce`,W(`動きを減らす`,`Reduce motion`))+K(`lang`,W(`言語　日本語`,`Language　EN`)))+n9(W(`カメラと建築`,`Camera & building`),t9(`invert`,W(`2本指の上下を反転`,`Invert two-finger drag`))+t9(`align`,W(`沿道に固定`,`Snap to roads`))+t9(`shade`,W(`建築時の影を予測`,`Preview shadows`))+t9(`tips`,W(`操作ガイド`,`Show tips`)))+n9(W(`サウンド`,`Audio`),t9(`music`,W(`音楽`,`Music`))+t9(`sound`,W(`効果音`,`Sound effects`)))+n9(W(`ヘルプ`,`Help`),K(`help`,W(`操作説明`,`Controls`))+K(`resetTips`,W(`初回ガイドを再表示`,`Replay tips`)))+(aS?``:n9(W(`マップ`,`Map`),K(`center`,W(`中心に戻る`,`Recenter`))+(Z?``:K(`perspective`,J.cam.pitch===90?W(`斜めから見る`,`Tilt view`):W(`真上から見る`,`Overhead`)))+K(`stockList`,G(`box`)+W(`在庫`,`Inventory`))+K(`home`,G(`home`)+W(`ホームへ`,`Home`))))+(v?``:n9(W(`セーブデータ`,`Saved planets`),K(`list`,G(`plan`)+W(`惑星一覧`,`Planets`))+K(`import`,W(`読み込み`,`Import`)+` JSON`)+(!aS&&yx.worlds.includes(J)?K(`export:`+yx.worlds.indexOf(J),W(`書き出し`,`Export`)+` JSON`):``)));break;case`help`:t=W(`操作説明`,`Controls`),e=[G(`build`)+W(`建築を長押しして分類を選び、沿道の＋をなぞる。区画が足りなければ道を延ばす。`,`Hold Build and swipe along roadside + marks. Extend the road for more lots.`),G(`buy`)+W(`タップで購入。長押しで数量指定。建築中の下段を長押しで補充。`,`Tap to buy. Hold for quantity or hold a grade to restock.`),G(`R3`)+W(`既存道路を上位の道路でなぞると拡幅。建物を回収する場合は再開発を選択。`,`Trace a road with a higher grade to widen. Enable Rebuild to recover buildings.`),G(`grid`)+W(`網目は幅をなぞり、次に奥行きをなぞって✓。寸法ボタンで間隔を変更。`,`Grid: swipe the width, then depth and tap ✓. Tap dimensions for spacing.`),G(`plan`)+W(`購入 → 開拓。隣の＋を選び、金額をタップ。道路は在庫を使い、不足分だけ自動精算。`,`Buy → Land. Choose a neighboring + and tap the price. Roads use spare stock before cash.`),G(`erase`)+W(`建築中に既設物をダブルタップで回収。2回目に滑らせて連続回収。`,`Double tap while editing to recover. Drag the second tap to recover more.`),G(`cut`)+W(`道と建物、道と道をなぞると切断。もう一度で接続。`,`Swipe across linked objects to disconnect or reconnect.`),G(`cw`)+W(`2本指を広げて拡大、ひねって回転、そろえて上下で傾斜。指を離すまで操作は固定。建築中は拡大と移動。`,`Pinch, twist or slide both fingers vertically. Lift to change gesture. Pinch or pan while building.`),G(`eye`)+W(`目のボタンで自由移動。左のスティックで移動、画面をなぞって見回し、右の上下で昇降。画面タップで操作を隠す・戻す。`,`Tap the eye to fly. Steer on the left, drag to look, hold the arrows to climb or descend. Tap the scene to hide or restore controls.`),G(`box`)+W(`灰色は未所持、緑は在庫あり、赤は全て配置済み。`,`Gray means unowned, green available, red fully placed.`)].map(e9).join(``);break;case`stockList`:t=W(`所持 ／ 在庫`,`Owned / available`),e=[...`HWC`].flatMap(e=>Array.from({length:7},(t,n)=>e+(n+1))).concat(m.map((e,t)=>`R`+(t+1)),[`T5`,`T6`,`T7`,`T8`]).map(e=>{let{left:t,owned:n}=h3(J,Y.index.totals,e);return n?e9(G(e[0])+Cv(e)+(`HWC`.includes(e[0])?` S`+e[1]:``)+K(`detail:`+(e===`R8`?`T8`:e),r9(e,n)+` / `+r9(e,t)+` ＋`)):``}).join(``)||`—`;break;case`inspect`:if(Q){let n=Q.k;t=Cv(n)+(`HWC`.includes(n[0])?` S`+n[1]:``),e=e9(y9(Q))+g9(Q)+(`HWC`.includes(n[0])?e9(G(`box`)+k(Q).map(px).join(` × `)+` m`+G(`people`)+g(J,n)+G(`time`)+(n[0]===`H`?x(n).out+`×`:(n[0]===`W`?x(n).workHours:x(n).shopHours)+` h`)):a9(b(n)))+e9(`X `+px(Q.x)+`　Z `+px(Q.z)+K(`focus`,W(`中央へ`,`Center`))+(/^R[1-7]$/.test(n)?s9(n):K(`detail:`+(n===`R8`?`T8`:n),G(`buy`)+W(`追加購入`,`Buy more`))))}break;case`activity`:t=W(`入居・稼働率`,`Occupancy and utilization`),e=`<div class="activityDetail">`+v9(!0)+`</div>`+e9(W(`移転待ち`,`Awaiting housing`)+` `+Ev(J.waiting))+(Y.net.size?``:e9(G(`R`)+W(`歩道で住宅と職場・商業を接続`,`Link homes to jobs and shops with paths`)));break;case`timeline`:t=W(`建築記録`,`Buildings`),e=J.items.filter(e=>!e.b).sort((e,t)=>(t4(J).built[e.id]??1/0)-(t4(J).built[t.id]??1/0)).map(e=>{let t=t4(J).built[e.id];return e9(K(`find:`+e.id,oy(e.k)+Cv(e.k)+` `+e.k[1])+` #`+e.id+`　`+(t==null?`—`:(t/3600).toFixed(2)+` h`))}).join(``);break;case`stats`:t=Tv(J.name),e=`<div class="stats">`+[ey(J.play?p7/3600:0),W(`人口 / 最高`,`People / Peak`)+` `+Ev(g4(J))+` / `+Ev(J.peak),(J.peak>=1e7?`✓ `:``)+W(`都市目標　`,`Goal  `)+Ev(le)+W(` 人`,` people`),W(`経過`,`Elapsed`)+` `+J.age.toFixed(2)+` h`,W(`最高`,`Best`)+` `+Ev(J.high)+` G/h`,W(`累計`,`Earned`)+` `+o9(J.earned),W(`総資産`,`Assets`)+` `+o9(r2(J)),W(`建物`,`Buildings`)+` `+J.items.filter(e=>!e.b).length+` · `+px(J.items.reduce((e,t)=>e+(t.b?w(t,t.b):0),0))+` m · `+Ev(fy(J)*400)+` m²`,...a.map(([e,t])=>`<span>`+G(`people`)+` `+Ev(e)+`</span><b id="grant`+e+`">`+((J.rewardedThrough??0)>=e?`✓ `:`★ `)+`+`+o9(t)+`</b>`),...Object.entries(J.milestones).map(([e,t])=>Ev(e)+` `+new Date(t).toISOString())].map(e9).join(``)+`</div>`+h9();break;case`shop`:case`roads`:case`land`:t=W(`購入`,`Buy`),e=f9();break;case`detail`:t=W(`追加購入`,`Order`),e=u9(o5);break;case`skill`:t=W(`強化`,`Upgrade`),e=f9();break;case`views`:case`viewTools`:case`viewDemo`:t=W(`自由視点`,`Free camera`),e=`<nav class="viewTabs">`+K(`viewList`,W(`地点`,`Places`),X===`views`?`on`:``)+K(`viewTools`,W(`撮影と表示`,`Camera`),X===`viewTools`?`on`:``)+(v?K(`viewDemo`,W(`デモ比較`,`Demo`),X===`viewDemo`?`on`:``):``)+`</nav>`,e+=X===`viewDemo`?`<div class="compareTools">`+((v?i7?E7(K(`exhibit:0`,W(`都市`,`City`))+[5,12,16,20].map(e=>K(`exhibit:`+e,px(e)+`m`,m[0].width===e?`on`:``)).join(``))+E7([`S1`,`S2`,`S3`,W(`交通`,`Transit`),W(`真上`,`Top`),W(`斜め`,`Tilt`)].map((e,t)=>K(`atlas:`+t,e)).join(``)):K(`exhibit:20`,W(`27棟と全交通を比較`,`27 buildings + transit`),`on`)+E7([W(`郊外`,`Homes`),W(`街区`,`Mixed`),W(`都心`,`Core`),W(`全景`,`All`)].map((e,t)=>K(`district:`+t,e)).join(``)):``)+(v?E7(K(`trial`,W(`駅の処理量比較`,`Station trial`))+(J.name===`Meridian`?m9():``)):``)+(v?E7(K(`startView:330`,W(`初期画角`,`Initial`))+K(`startView:234`,W(`寄り`,`Closer`))+K(`exhibit:0`,W(`発展都市を復元`,`Reset demo`))):``))+`</div>`:X===`viewTools`?n9(W(`撮影`,`Photos`),K(`photo`,W(`定点撮影`,`Take photo`))+K(`rim`,W(`窓枠`,`Window frame`),C5?`on`:``)+(J.journal?.photo?K(`compare`,W(`写真と比較`,`Compare photo`)):``))+(v?n9(W(`デモ表示`,`Demo preview`),(i7?``:K(`era`,a7?W(`発展後に戻す`,`Show city`):W(`入植時に戻す`,`Show settlement`)))+K(`load`,W(`入居率　`,`Load `)+(v5==null?W(`実際`,`Actual`):v5*100+`%`))+K(`windowTint`,W(`窓の色　`,`Tint `)+Math.round(a3.value*100)+`%`)+K(`gain`,W(`窓の光　`,`Lights `)+Math.round(o3.value*100)+`%`)):``)+n9(W(`カメラ`,`Camera`),t9(`invert`,W(`2本指の上下を反転`,`Invert two-finger drag`))+t9(`low`,W(`軽量描画`,`Low graphics`))):n9(W(`視点を選ぶ`,`Choose a view`),K(`pick`,G(`plan`)+W(`地図で選ぶ`,`Map`))+K(`star`,`☆ `+W(`現在地を保存`,`Save view`)))+`<div class="places">`+J.views.map((e,t)=>`<div>`+K(`view:`+t,`<small>`+String(t+1).padStart(2,`0`)+`</small>`+Tv(e.name),t===r7?`here`:``)+K(`manage:`+t,`•••`,``,W(`地点の編集`,`Edit place`))+`</div>`).join(``)+`</div>`;break;case`manage`:{let n=J.views[n7];t=Tv(n.name),e=n9(W(`地点の編集`,`Edit place`),K(`rename:`+n7,W(`名前を変更`,`Rename`))+(n7?K(`raise:`+n7,W(`上へ移動`,`Move up`)):``)+(n.wild||!tw(n)?K(`wild:`+n7,`⚑ `+W(`景観保護`,`Protect view`),n.wild?`on`:``):``)+K(`delete:`+n7,W(`地点を削除`,`Delete place`)))+K(`viewList`,`‹ `+W(`地点一覧`,`Places`));break}case`plans`:t=W(`設計図`,`Blueprints`),e=K(`copy`,W(`範囲をなぞる`,`Drag a rectangle`),`on`)+E7(K(`measure`,W(`幅を測る`,`Ruler`))+K(`vacant`,W(`空き地`,`Vacancies`))+(t7?K(`unpin`,W(`視線を解除`,`Clear line`)):``))+(v?e9(K(`switchSlot`,e7?`B ⇄ A`:`A ⇄ B`)+` `+o9(J.cash)+`　`+G(`R`)+Y.net.size):``)+yx.plans.map((e,t)=>e9(K(`paste:`+t,Tv(e.name))+` × `+e.items.length+K(`drop:`+t,`×`))).join(``)}return`<div class="veil"><section class="panel `+(n?`preferences`:``)+`">`+e9(`<h2>`+t+`</h2>`+(!n&&(Z||yx.worlds.includes(J))?`<b id="balance">`+o9(J.cash)+`</b>`:``)+T7())+`<div class="scroll">`+e+`</div></section></div>`}function v9(e=!1){let t=!!J.lv.duet&&[...Y.net.keys()].some(e=>+e.k[1]<=3&&Y.trips.get(e.id)?.some(({r:e})=>e.to.k[0]===`W`&&+e.to.k[1]>=5));return v3(J,Y).map(({k:n,total:r,used:i,percent:a})=>`<span class="meter `+n+(t&&n!==`C`?` paired`:``)+`">`+G(n)+(e?Cv(n)+` `+Ev(i)+` / `+Ev(r):``)+`<i style="--p:`+a+`%"></i>`+a+`%</span>`).join(``)}function y9(e){let t=Array.from(Y.index.grid.around(e)).filter(t=>e!==t&&R(e,t,P(J))&&!J.cuts.includes(_e(e.id,t.id)));return t.length?G(`R`)+t.length:W(`未接続`,`Unlinked`)}function b9(){let e=J.tool,{left:t,owned:n,odd:r}=h3(J,Y.index.totals,e);return K(`detail:`+(e===`R8`?`T8`:e),/^R[1-7]$/.test(e)?`<span class="fare">`+o9(Sy(J,e)*40)+`/m<small>`+r9(e,t)+`</small></span>`:G(e[0])+r9(e,n)+` / `+G(`box`)+r9(e,t)+(r?` +1`:``),`stock`+(t?``:` zero`),W(`所持／在庫・追加購入`,`Owned / available · restock`))}function x9(){if(v||!Sv.tips)return``;let e=Z===`edit`?2:+!!Sv.guideBought;return`<div class="guide">`+[W(`① 購入`,`① Buy`),W(`② 建築`,`② Build`),W(`③ 沿道の＋`,`③ Roadside +`)][e]+K(`dismiss`,G(`close`),`flat`,W(`非表示`,`Hide`))+`</div>`}function S9(e){let t=e.remove.length?e.remove:e.add;return t.some(e=>e.b)?px(t.reduce((e,t)=>e+(t.b?w(t,t.b):0),0))+`m`:t.length?`×`+t.length:``}function C9(){if(xx)return Sx?``:(C5?`<div class="porthole"></div>`:``)+(S5&&J.journal?.photo?`<img class="beforeShot" src="`+J.journal.photo.url+`"><input id="scrub" type="range" aria-label="`+W(`比較`,`Compare`)+`" value="50">`:``)+`<div class="flightTop">`+K(`back`,G(`plan`)+W(`地図`,`Map`))+K(`viewList`,G(`menu`)+W(`地点`,`Places`))+w7(`settings`,W(`撮影と表示`,`Camera tools`),`viewTools`)+K(`home`,G(`home`)+W(`ホーム`,`Home`))+`</div><button class="pilot" data-flight="pad" aria-label="`+W(`前後左右に移動`,`Fly`)+`"><i></i></button><div class="lift"><button data-flight="1" aria-label="`+W(`上昇`,`Ascend`)+`">⌃</button><button data-flight="-1" aria-label="`+W(`下降`,`Descend`)+`">⌄</button></div>`+(J.views.length?`<div class="flightBar">`+K(`prevView`,`‹`,``,W(`前の地点`,`Previous`))+K(`resetView`,r7>=0?Tv(J.views[r7]?.name??`◎`):W(`自由移動`,`Free flight`),`placeName`)+K(`nextView`,`›`,``,W(`次の地点`,`Next`))+`</div>`:``);let e=Z===`edit`,t=``;if(e){let e=J.tool[0],n=Array.from({length:e===`R`?8:7},(t,n)=>e+(n+1));e===`T`&&(n=[`R1`,`R2`,`R3`,`R4`,`R5`,`R6`,`R7`,`R8`]),`RT`.includes(e)&&b(J.tool)>=4&&b(J.tool)<7&&n.push(`T`+J.tool[1]);let r=`RT`.includes(e);t=`<div class="dock `+(r?`routes`:``)+`">`+n.map(e=>{let{state:t,left:n,owned:i,bars:a}=h3(J,Y.index.totals,e),o=/^R[1-7]$/.test(e),s=r?(e===`R3`?`★`:``)+Cv(e):`S`+e[1];return K(`tool:`+e,(r?G(e[0]===`T`?`T`:e):``)+s+`<small>`+(o?`↔`+D[b(e)]+`m`:i9(e))+`</small><i style="--p:`+a*20+`%"></i>`,(o?n||BigInt(J.cash)>=BigInt(Sy(J,e))?`ready`:`none`:t)+(e===J.tool&&!c5?` selected`:``),s+` `+W(`在庫`,`Stock`)+` `+r9(e,n)+` / `+r9(e,i))}).join(``)+b9()+(r?K(`cut`,G(`cut`),`utility `+(c5===`cut`?`on`:``),W(`接続を切替`,`Toggle connection`)):``)+K(`erase`,G(`erase`),`utility `+(c5===`erase`?`on`:``),W(`消しゴム`,`Erase`))+`</div>`,e===`R`&&J.tool!==`R8`&&!c5&&(t+=`<output id="length"></output>`,t+=`<div class="roadModes">`+[`straight`,`curve`,`grid`].map((e,t)=>K(`shape:`+e,G(e)+`<span>`+W([`直線`,`曲線`,`網目`][t],[`Line`,`Curve`,`Grid`][t])+`</span>`,e===e5?`on`:``,W([`直線`,`曲線`,`網目`][t],[`Line`,`Curve`,`Grid`][t]))).join(``)+`</div>`,e5===`grid`&&(t=t.replace(/<\/div>$/,K(`pitch`,_2[fx].join(`×`)+`m`+(dx?` ↕`:``))+`</div>`))),bx&&(t=`<div class="bar moving">`+G(e)+Cv(J.tool)+` `+(e===`T`?W(`移設先をタップ`,`Tap destination`):W(`沿道の＋を選択`,`Choose roadside +`))+K(`cancelMove`,`× `+W(`取消`,`Cancel`))+`</div>`)}return Q&&(t=`<div class="bar">`+T7()+G(Q.k[0])+Cv(Q.k)+` `+(Q.b?px(w(Q,Q.b))+` m · `+Math.round(Math.max(0,...(Y.lanes.get(Q.id)||[]).map(e=>e.pressure))*100)+`%`:Q.k[0]===`T`?Q.k===`T8`?``:K(`move`,W(`移設`,`Move`)):`S`+Q.k[1]+` `+Ev(Q.k[0]===`H`?J.pop[Q.id]||0:Math.min(1,Y.flow.get(Q.id)||0)*g(J,Q.k))+` / `+g(J,Q.k)+K(`move`,W(`移設`,`Move`)))+`<span class="connection">`+y9(Q)+`</span>`+K(`inspect`,W(`詳細`,`Details`))+K(`remove`,W(`撤去`,`Remove`))+`</div>`),`<header>`+K(`stats`,G(`planet`)+Tv(J.name)+`<small id="age"></small>`,`flat planet`)+K(`stats`,G(`people`)+`<strong id="people"></strong>`,`flat`)+`<button id="money" data-a="unit"></button>`+w7(J.play?`pause`:`play`,J.play?W(`停止`,`Pause`):W(`再生`,`Play`),`clock`)+w7(`eye`,W(`鑑賞`,`Street view`),`views`)+w7(`settings`,W(`設定`,`Settings`))+K(`home`,G(`home`)+`<span>`+W(`ホーム`,`Home`)+`</span>`,`goHome`,W(`ホーム`,`Home`))+`</header><div class="left">`+K(`build`,G(`build`)+W(`建築`,`Build`),`round`)+K(`shop`,G(`buy`)+W(`購入`,`Buy`),`round gold`)+K(`skill`,G(`skill`)+W(`強化`,`Upgrade`),`round boost`)+`</div>`+(Z?`<div class="top">`+K(`build`,c5?G(c5)+W(c5===`cut`?`接続`:`消しゴム`,c5===`cut`?`Links`:`Erase`):e?G(J.tool[0])+Cv(J.tool):G(`plan`),`glow `+J.tool[0])+K(`end`,`× `+W(`終了`,`Done`))+(e&&!c5&&!bx&&/^[HWC]/.test(J.tool)?K(`cat:R`,G(`R`)+`＋`,`goRoad`,W(`道路を引く`,`Build roads`)):``)+(e&&/^R[1-7]$/.test(J.tool)&&!c5&&!p5.add.length?K(`renew`,r5?W(`再開発中`,`Rebuild ON`):W(`再開発`,`Rebuild`),`renew`+(r5?` active`:``),W(`建物を回収して敷設`,`Allow recovery of buildings`)):``)+`</div>`:``)+`<div class="right">`+(Z?(e?K(`orientation`,G(`ccw`)+` 90°`,`rotate`,W(`視点を90度回転`,`Rotate view 90°`)):``)+(e&&!c5&&![`R`,`T`].includes(J.tool[0])||Z===`paste`?K(`turn`,G(e?J.tool[0]:`plan`)+` ↻`,`rotate`,W(`配置を90度回転`,`Rotate placement`)):``)+(Z===`paste`?K(`flip`,`⇆`,i5?`on`:``):``):K(`left`,G(`ccw`),`rotate`,W(`左回転`,`Rotate left`))+K(`right`,G(`cw`),`rotate`,W(`右回転`,`Rotate right`)))+(dx||t5||p5.add.length&&Z===`edit`&&e5===`grid`?K(`discard`,G(`close`),`flat`,W(`取消`,`Cancel`)):w7(`plan`,W(`設計図`,`Plans`),`plans`))+(f5.length?K(`undo`,G(`undo`)+S9(f5.at(-1)),`flat`,W(`取り消し`,`Undo`)):``)+(p5.add.length?K(`confirm`,`✓ `+(Z===`paste`?W(`購入・配置`,`Buy & place`)+` `+function(){let{n:e,len:t}=C2(J,p5);return(e?G(`box`)+`×`+e+` `:``)+(t?G(`R`)+px(t)+`m `:``)}()+o9(s2(J,p5,!0,!0,Y.index.grid)):[Z===`edit`&&!p5.remove.some(e=>e.b)&&p5.add[0]?.b?r9(J.tool,p5.add.reduce((e,t)=>e+(t.mm||0),0)):``,p5.add[0].b?o9(s2(J,p5,!1,!0,Y.index.grid)):``,p5.remove.some(e=>e.b)?W(`拡幅`,`Widen`):``,p5.remove.some(e=>!e.b)?W(`回収`,`Recover`)+` × `+p5.remove.filter(e=>!e.b).length:``].filter(Boolean).join(` · `)),`on`):``)+`</div>`+t+(Z===`measure`||Z===`edit`&&(c5||J.tool===`R8`||J.tool[0]!==`R`)?`<output id="length"></output>`:``)+(!Z&&!Q?K(`activity`,v9(),`activity`,W(`入居・稼働率`,`Occupancy and utilization`)):``)+(!Z&&!Q&&!wx?x9():``)}function w9(){let e=performance.now();p7+=(Y.rate-p7)*-Math.expm1(-(e-m7)/5e3),m7=e;let t=document.querySelector(`header`),n=(e,t)=>{let n=document.getElementById(e);n&&n.innerHTML!==t&&(n.innerHTML=t)};if(n(`money`,o9(J.cash)+`<small>`+ey(J.play?p7/3600:0)+`</small>`),n(`age`,Math.floor(J.age)+` h`),n(`people`,Ev(g4(J))),n(`income`,ey(Y.rate/3600)),Y.rewardNotice&&!d5&&(v||h7(`♙ `+Ev(J.rewardedThrough)+`　★ +`+o9(Y.rewardNotice)),Y.rewardNotice=0),X===`stats`)for(let[e,t]of a)n(`grant`+e,((J.rewardedThrough??0)>=e?`✓ `:`★ `)+`+`+o9(t));n(`balance`,o9(J.cash));let r=BigInt(J.cash),i=hx.querySelector(`[data-a="expand"]`);if(i){let e=r>=BigInt(i.dataset.price);i.classList.toggle(`dim`,!e),i.classList.toggle(`on`,e),i.disabled=!e}for(let e of hx.querySelectorAll(`[data-a^="buy:"]`)){let[,t,n]=e.dataset.a.split(`:`),i=r>=BigInt(Sy(J,t))*BigInt(n||1);i&&e.dataset.ready===`0`&&!Sv.reduce&&e.animate([{boxShadow:`0 0 16px #92fff1`},{boxShadow:`none`}],{duration:460}),e.dataset.ready=i?`1`:`0`,e.classList.toggle(`affordable`,i),e.classList.toggle(`dim`,!i),e.setAttribute(`aria-disabled`,String(!i))}if(X===`skill`)for(let e of hx.querySelectorAll(`[data-a^="upgrade:"]`)){let t=e.dataset.a.split(`:`)[1],n=t2(J,t,a5),i=!!n.count&&BigInt(n.total)<=r;e.disabled=!i,e.classList.toggle(`afford`,i),e.classList.toggle(`dim`,!i),a5===99&&n.count&&(e.querySelector(`b`).textContent=o9(n.total))}if(t){let e=t.querySelector(`.planet`),n=document.getElementById(`money`);e.style.display=it()<500?`none`:``,n.style.fontSize=``,n.scrollWidth>n.clientWidth&&(e.style.display=`none`);for(let e=13;e>=9&&n.scrollWidth>n.clientWidth;e--)n.style.fontSize=e+`px`;n.title=W(`長押しで全桁表示`,`Hold for full amount`)}let o=document.querySelector(`#qty`);if(o){let e=Math.floor(+o.value);if(!Number.isSafeInteger(e)||e<0)return;let t=BigInt(e)*BigInt(Sy(J,o5)),r=t-BigInt(J.cash),i=hx.querySelector(`[data-a=order]`);i&&(i.disabled=!e||r>0n,i.classList.toggle(`dim`,i.disabled)),n(`total`,o9(t)),n(`eta`,r<=0n?`✓`:`—`)}}function T9(e=!1){_x.reset();let t=e?document.querySelector(`.scroll`)?.scrollTop:0;hx.innerHTML=X?_9():(v&&!Sx&&!Z&&!Q?`<div id="perf" class="`+(xx?`streetPerf`:``)+`">`+(xx?`<span class="demoName">`+Tv(J.name)+`</span>`:``)+K(`bench`,`<strong id="fps">`+(mS===`–`?`FPS`:mS+` FPS`)+`</strong><span id="score">`+(lS||`▷ 10 s`)+`</span>`,`benchmark`)+`</div>`:``)+C9()+x5.map(e=>`<span class="lotHint" style="left:`+e.x+`px;top:`+e.z+`px">`+Tv(e.label)+`</span>`).join(``),t&&(document.querySelector(`.scroll`).scrollTop=t);let n=hx.querySelector(`.dock`),r=n?.querySelector(`.selected,.on`);n&&r&&r.offsetLeft+r.offsetWidth>n.clientWidth&&(n.scrollLeft=r.offsetLeft-n.clientWidth/2),w9(),!X&&t5&&nw(),document.documentElement.lang=Sv.ja?`ja`:`en`}function E9(e,t=!1,n=!1){dx=void 0,!n&&Z===`edit`&&!e.remove.some(e=>e.b)&&h2(e),n||a6(J,e,Y.index.grid),s2(J,e,t,!1,Y.index.grid),n||(f5.push(c2(e)),f5.length>20&&f5.shift()),Y.refresh(!0,e),n4(J,e),t5=Q=bx=void 0,p5=o2(),q.mark([]),ay(2),x7()}function eS(){t5=void 0,Cx&&(J.cam.yaw=Cx.yaw,J.cam.pitch=Cx.pitch,J.cam.h=Cx.h),Cx=Q=bx=void 0,Z=c5=``,p5=o2(),q.mark([]),x7()}function tS(e){t5=void 0,Cx||={...J.cam},SC.id=0,J.cam.pitch=90,J.cam.yaw=Math.round(J.cam.yaw/90)*90,r5=!1,Tx=0,Z=e,c5=``,p5=o2(),Q=void 0,q.mark([]),x7()}var nS;function rS(){v5=void 0,C5=S5=Sx=!1,a7=xx=nS=void 0,r7=-1,_x.reset()}function iS(e){S5=!1;let t=J.items.find(t=>!t.b&&pe(e,t)===0);r7=J.views.findIndex(t=>t===e),nS={...e},xx={...e},t&&j(t)>=e.h&&(xx.h=j(t)+5,h7(W(`上空へ移動`,`Raised above building`))),X=``,Sx=!1,q.mark([]),x7()}var aS=!1;function oS(){let e=0;for(let t of Y.trips.values())for(let n of t)e+=n.n;return e}var sS=0,cS=0,lS=``,uS=3,dS=0,fS=0,pS=0,mS=`–`,hS=0,gS=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function _S(e){let t=++dS,n=performance.now();sS=0,lS=``,uS=e,X=`loading`,T9();let r=(e,t)=>{hx.querySelector(`#phase`).textContent=e,hx.querySelector(`progress`).value=t};try{if(await gS(),await gS(),t!==dS)return;let i=m3(e,l7(),Sv.ja);if(r(W(`交通網を接続中`,`Linking network`),10),await gS(),t!==dS)return;let a=new ye(i.items),o=Se(i,a),s=performance.now(),c=o.next();for(;!c.done;){if(performance.now()-s>=40){if(r(W(`通勤・買い物の経路`,`Travel routes`),15+c.value*60),await gS(),t!==dS)return;s=performance.now()}c=o.next()}if(r(W(`交通量と収益を計算中`,`Traffic and income`),80),await gS(),await gS(),t!==dS)return;let l=new v4(i,new z(i,{grid:a,routes:c.value}));if(r(W(`街並みを描画中`,`Drawing skyline`),96),await gS(),await gS(),t!==dS)return;i.last=l7(),o7=yx,y(!0),yx={worlds:[i],active:i.id,plans:[],version:2},C7(i,l),hS=(performance.now()-n)/1e3,h7(W(`デモ・保存なし`,`Demo · unsaved`)+` · `+hS.toFixed(1)+` s`),pS=performance.now(),fS=0,mS=`–`,T9()}catch(e){o7&&(yx=o7,o7=void 0,y(!1),J=L(),Y=new v4(J),xx=void 0),aS=!0,X=`demos`,T9(),h7(ty(e))}}var vS=!1;async function yS(){if(!vS&&aS&&X===`list`&&!v&&u5&&!d5&&yx.worlds.length&&confirm(W(`保存した惑星をすべて削除します。元に戻せません。設定と設計図は残ります。`,`Delete all saved planets? This cannot be undone. Settings and plans will be kept.`))){vS=!0;try{if(await g5,d5)return;let e={...yx,worlds:[],active:``};await vx.save(e),yx=e,J=L(),Y=new v4(J),f5=[],aS=!1,X=`home`,T9(),h7(W(`保存した惑星を削除しました`,`Saved planets deleted`))}catch(e){h7(ty(e))}finally{vS=!1}}}function bS(e){if(vS)return;if(e===`clearWorlds`){yS();return}if(X===`loading`&&e!==`cancelTour`)return;let t=``,n=!1,r=!1,i=0,[a,o]=e.split(`:`),s=+o;try{ay(),yx.worlds.includes(J)&&X!==`home`&&!aS&&Y.tick(l7()),a===`land`&&ux.center(J),[`clock`,`unit`,`confirm`].includes(a)||(dx=void 0);let c=X;switch(x5=[],gx.textContent=``,rC(),t5&&![`confirm`,`unit`,`clock`].includes(a)&&(t5=void 0,p5=o2(),q.mark([])),a){case`pave`:X=``,J.tool=o,bx=void 0,tS(`edit`);break;case`pitch`:fx=(fx+1)%_2.length,p5=o2(),q.mark([]);break;case`shape`:e5=o,r5=!1,SC.id=0,p5=o2(),q.mark([]);break;case`discard`:p5=o2(),q.mark([]);break;case`measure`:eS(),tS(`measure`),X=``;break;case`sight`:if(Q){let e=J.views.length===1?0:Number(prompt(J.views.map((e,t)=>t+1+` `+e.name).join(`
`),`1`))-1;J.views[e]&&(t7={at:J.views[e],tower:Q},X=``,h7(`★ `+J.views[e].name))}break;case`unpin`:t7=void 0;break;case`vacant`:{eS(),X=``;let e=d9(J,Y.index.grid,J.cam.h).filter(e=>{let t=q.screenPoint(e);return t.x>=0&&t.x<it()&&t.z>=44&&t.z<at()});q.mark(e,6421180);for(let t of e){let e=q.screenPoint(t);x5.push({x:e.x,z:e.z,label:`S`+t.k[1]})}e.length||h7(W(`候補なし`,`No matches`));break}case`timeline`:X=`timeline`;break;case`find`:(Q=J.items.find(e=>e.id===s))&&(X=``,Object.assign(J.cam,{x:Q.x,z:Q.z}),q.mark([Q]),x7());break;case`note`:if(Q){let e=t4(J).notes,t=prompt(W(`メモ`,`Note`),e[Q.id]||``);t!==null&&(e[Q.id]=t.slice(0,240))}break;case`trace`:if(Q){let e=b2(J,Y,Q,s);e&&(X=``,q.mark([Q,...e.parts,e.to]),h7(px(e.length)+`m · `+Math.round(100*e.peak)+`%`))}break;case`rim`:X=``,C5=!C5;break;case`photo`:X=``,xx&&(x7(),q.draw(performance.now(),J.play),t4(J).photo={at:{...xx},url:o4(mx)},S5=!1,h7(`◉ ✓`));break;case`compare`:J.journal?.photo&&(eS(),iS(J.journal.photo.at),S5=!0);break;case`trainTrial`:v&&J.name===`Meridian`&&(n2(J,`train`,1),Y.refresh(),x7());break;case`trial`:{if(!v)return;let e=y4(l7());E5=void 0,e7=0,i7=!1,yx.worlds=[e],C7(e),iS(e.views[0]),X=`viewDemo`,T9();return}case`startView`:{if(!v)return;let e=L(`Lunaris`,7,l7());e.terrain=2,e.cam.h=s,E5=a7=void 0,i7=!1,yx.worlds=[e],C7(e);return}case`far`:{let e=i4(J,Y.index.grid);e?(eS(),iS(e)):h7(W(`入居住宅なし`,`No occupied homes`));break}case`raise`:{let e=J.views[r7];s>0&&J.views.splice(s-1,0,...J.views.splice(s,1)),r7=J.views.indexOf(e),X=`views`}break;case`wild`:J.views[s].wild=!J.views[s].wild;break;case`switchSlot`:if(v){eS();let e=E5||structuredClone(J);E5=J,e7=1-e7,e.last=l7(),e.play=E5.play=!1,yx.worlds=[e],C7(e),h7((e7?`B`:`A`)+` · `+o9(J.cash)+`　`+W(`経路`,`Links`)+` `+Y.net.size);return}break;case`bench`:if(!v||sS)return;sS=performance.now(),cS=fS=0,pS=sS,lS=`10 s`;break;case`demo`:if(v||X!==`home`)return;aS=!0,X=`demos`;break;case`tour`:X===`demos`&&(s===3||s===4)&&_S(s);return;case`cancelTour`:dS++,X=`demos`;break;case`home`:rS(),o7&&(o3.value=1,a3.value=.86,E5=a7=void 0,e7=0,y(!1),i7=!1,yx=o7,o7=void 0,J=L(),Y=new v4(J),f5=[],xx=Cx=void 0,aS=!1),eS(),X=`home`,aS=!1;break;case`new`:case`settings`:case`list`:case`shop`:case`roads`:case`land`:case`skill`:case`help`:case`inspect`:case`stockList`:case`activity`:case`stats`:case`plans`:X===`home`&&(aS=!0),X||(aS=!1),X=a,a5=1;break;case`views`:{(Z||Q)&&eS();let{x:e,z:t,h:n,yaw:r}=J.cam,i=r*Math.PI/180,a=de(n*.72,90,1750);iS({x:de(e-Math.sin(i)*a,J.bounds[0],J.bounds[2]),z:de(t+Math.cos(i)*a,J.bounds[1],J.bounds[3]),h:de(n*.32,32,1050),yaw:r,pitch:-15,fov:58});break}case`viewList`:X=`views`;break;case`viewTools`:case`viewDemo`:X=a;break;case`manage`:n7=s,X=`manage`;break;case`close`:X===`manage`?X=`views`:X===`detail`?X=l5:X===`help`||X===`stockList`?X=`settings`:X?X=aS?`home`:``:(Q=void 0,q.mark([]));break;case`resume`:C7(yx.worlds.find(e=>e.id===yx.active)||yx.worlds[0]);return;case`city`:C7(yx.worlds[s]);return;case`roll`:f7=d7();break;case`start`:{let e=ce(document.querySelector(`#planetName`)?.value.trim()||f7,Math.floor(Math.random()*1e6),l7());f7=d7(),yx.worlds.push(e),C7(e),h7(`Hello, World.`);return}case`lang`:Sv.ja=!Sv.ja,_7();break;case`pref`:Sv[o]=!Sv[o],_7(),ay(),x7();break;case`orientation`:J.cam.yaw=(J.cam.yaw+90)%360,p5=o2(),q.mark([]),x7();break;case`cancelMove`:eS();break;case`dismiss`:case`resetTips`:Sv.tips=a===`resetTips`,Sv.guideBought=!1,_7(),aS||(X=``);break;case`center`:case`focus`:{let e=a===`focus`&&Q?Q.b?E(Q,Q.b,.5):Q:T(0,0);J.cam.x=e.x,J.cam.z=e.z,J.cam.h=330,X=``,x7();break}case`perspective`:J.cam.pitch=J.cam.pitch===90?39:90,X=``,x7();break;case`clock`:J.play=!J.play;break;case`unit`:Sv.unit=(Sv.unit+1)%3,_7();break;case`left`:case`right`:J.cam.yaw+=a===`left`?-10:10,x7(!1);break;case`build`:iC(`build`);return;case`cat`:J.tool=J.tool[0]===o||o===`R`&&J.tool[0]===`T`?J.tool:o===`R`?`R3`:Sv.grades?.[o]||o+`1`,bx=void 0,tS(`edit`),o!==`R`&&Sv.tips&&Sv.guideBought&&h7(W(`③ 沿道の＋`,`③ Roadside +`));break;case`tool`:SC.id=0,J.tool=o,r5=!1,Tx=0,Sv.grades={...Sv.grades,[o[0]===`T`?`R`:o[0]]:o},_7(),c5=``,bx=void 0,p5=o2(),q.mark([]),x7();break;case`renew`:r5=!r5,p5=o2(),q.mark([]);break;case`erase`:case`cut`:r5=!1,c5=c5===a?``:a,p5=o2(),q.mark([]),x7();break;case`end`:eS();break;case`turn`:Tx=(Tx+1)%4,p5=o2(),q.mark([]),x7();break;case`flip`:i5=!i5,p5=o2(),q.mark([]);break;case`move`:Q&&(bx=Q,Tx=Q.r,J.tool=Q.k,tS(`edit`));break;case`remove`:Q&&E9(xS([Q]));break;case`undo`:f5.length&&(E9(f5.at(-1),!1,!0),f5.pop());break;case`detail`:o5=o,l5=X,X=`detail`,a5=1;break;case`count`:a5=s;break;case`order`:case`buy`:{let n=o||o5;if(n[0]===`R`)return;let r=o?1:Number(document.querySelector(`#qty`).value),a=e2(J,n,r);t5&&n===J.tool&&(iw(t5.b),p5=$),t=e,Sv.tips&&(Sv.guideBought=!0,_7()),ay(1),(n!==y5.id||performance.now()-y5.time>650)&&(y5.n=0),y5={id:n,time:performance.now(),n:y5.n+r+a},i=Math.min(3,r+a),h7(`＋`+Ev(y5.n)+`  `+Cv(n)+(a?`  ✦ `+a:``));break}case`upgrade`:t=e;let c=Y.rate,l=oS();n2(J,o,a5),Y.refresh(),n=Y.rate>c,r=oS()>l+1e-7,x7(),ay(3);break;case`tile`:ux.choose(J,o);break;case`pan`:ux.pan(s);break;case`expand`:ux.buy(J),x7(),h7(`✓`);break;case`copy`:case`paste`:X=``,s5=s,Tx=0,i5=!1,tS(a),h7(a===`copy`?W(`範囲をなぞる`,`Drag a rectangle`):W(`設置先をタップ`,`Tap a location`));break;case`drop`:yx.plans.splice(s,1);break;case`confirm`:r5=!1,E9(p5,Z===`paste`);break;case`pick`:rS(),eS(),Z=`pick`,X=``,h7(W(`地点をタップ`,`Tap a point`));break;case`era`:v&&xx&&(a7=a7?void 0:{...L(`Lunaris`,7,l7()),terrain:2},x7());break;case`load`:v&&xx&&(v5=v5==null?0:v5===1?void 0:v5+.5,x7());break;case`gain`:o3.value=o3.value===1?.75:o3.value===.75?.5:1,x7();break;case`exhibit`:{if(!v)return;let e=m[0].width;try{y(!0,s||20);let e=s?T4(l7(),Sv.ja):m3(uS,l7(),Sv.ja);s&&i7&&(e.cam={...J.cam}),E5=void 0,e7=0,i7=!!s,a7=void 0,yx.worlds=[e],C7(e)}catch(t){throw y(!0,e),t}return}case`windowTint`:v&&xx&&(a3.value=a3.value===.25?.4:a3.value===.4?.1:.25,x7());break;case`atlas`:if(!i7)return;rS(),eS(),X=``,s<4?Object.assign(J.cam,s===3?{x:1150,z:235,h:1230,pitch:90,yaw:0}:{x:0,z:680+230*s,h:650,pitch:90,yaw:0}):Object.assign(J.cam,{pitch:s===4?90:46,yaw:s===4?0:12}),x7();break;case`district`:{if(!v)return;rS(),eS(),X=``;let[e,t,n,r,i]=[[1530,0,490,20,49],[830,-1390,880,28,54],[S7?.x??630,S7?.z??-1525,1580,21,39],[0,(J.bounds[1]+J.bounds[3])/2,Math.max(J.bounds[3]-J.bounds[1],(J.bounds[2]-J.bounds[0])*at()/it())*1.2,0,89]][s];Object.assign(J.cam,{x:e,z:t,h:n,yaw:r,pitch:i}),x7();break}case`prevView`:case`nextView`:case`resetView`:{a7=void 0;let e=J.views.length;if(a===`resetView`&&r7<0&&nS)iS(nS);else if(e){let t=a===`prevView`?-1:+(a===`nextView`),n=r7<0&&t<0?0:r7;iS(J.views[(n+e+t)%e])}break}case`view`:a7=void 0,iS(J.views[s]);break;case`back`:xx&&nS&&w(xx,nS)>5&&(J.cam.x=xx.x,J.cam.z=xx.z),rS(),x7();break;case`star`:if(xx){let e=prompt(W(`地点名`,`View name`),J.name+` `+(J.views.length+1));e&&(J.views.push({...xx,name:e,time:l7()}),r7=J.views.length-1)}break;case`rename`:{let e=prompt(W(`地点名`,`Name`),J.views[s].name);e&&(J.views[s].name=e);break}case`delete`:J.views.splice(s,1),r7===s?r7=-1:r7>s&&r7--,X=`views`;break;case`export`:{let e=document.createElement(`a`);e.download=`po2-`+yx.worlds[s].id+`.json`,e.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,city:yx.worlds[s]})],{type:`application/json`})),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3);break}case`import`:{let e=document.createElement(`input`);e.type=`file`,e.accept=`.json`,e.onchange=async()=>{try{let t=e.files[0];if(!t||t.size>64e6)throw Error(`invalid`);let n=ax(await t.text(),l7());yx.worlds.push(n),C7(n)}catch{h7(ty(Error(`invalid`)))}},e.click()}}if(T9(c===X),t&&!Sv.reduce){if(hx.querySelector(`[data-a="`+t+`"]`)?.animate([{transform:`scale(.91)`,filter:`brightness(1.7)`},{transform:`scale(1)`}],{duration:210}),i>1){let e=hx.querySelector(`[data-a="`+t+`"]`);if(e)for(let t=0;t<i;t++){let n=document.createElement(`i`);n.className=`spark`,e.append(n),n.animate([{transform:`translate(`+(-30+t*18)+`px,-25px)`,opacity:1},{transform:`translate(0,0)`,opacity:0}],{duration:370+t*55}).onfinish=()=>n.remove()}}r&&hx.querySelector(`[data-a="roads"]`)?.animate([{background:`#66fff3`},{background:`#193148`}],{duration:600}),n&&hx.querySelector(`#income`)?.animate([{color:`#68ffb0`,transform:`scale(1.16)`},{transform:`scale(1)`}],{duration:430})}yx.worlds.includes(J)&&g7()}catch(e){h7(ty(e))}}function xS(e){let t=new Set(g2(J.items,e));for(let n of e)if(n.k===`T8`||n.k===`R8`){let e=n.b?n:J.items.find(e=>e.k===`R8`&&e.b&&(w(e,n)<1||w(e.b,n)<1));if(e)for(let n of J.items)(n===e||n.k===`T8`&&(w(n,e)<1||w(n,e.b)<1))&&t.add(n)}return{...o2(),remove:[...t]}}var SS=0,CS=``,wS=T(0,0),TS=0,ES=!1,eC=-1,tC=e=>ot(e.clientX,e.clientY),nC=e=>e.target.closest(`button`)?.dataset.a;function rC(){hx.querySelector(`.fan`)?.remove(),hx.querySelector(`.left`)?.classList.remove(`expanded`),wx=ES=!1,eC=-1}function iC(e){let t=hx.querySelector(`.left`);if(!t)return;let n=e===`shop`,r=n?[W(`建物`,`Build`),W(`交通`,`Transit`),W(`強化`,`Boost`),W(`開拓`,`Land`)]:[`H`,`W`,`C`,`R`].map(Cv),i=n?[`shop`,`roads`,`skill`,`land`]:[`cat:H`,`cat:W`,`cat:C`,`cat:R`],a=n?[`H`,`R`,`skill`,`plan`]:[`H`,`W`,`C`,`R`],o=n?[[72,-116],[124,-74],[128,-16],[86,32]]:[[74,-81],[119,-29],[119,29],[74,81]];t.classList.add(`expanded`);let s=document.createElement(`div`);s.className=`fan`+(n?` cart`:``),s.innerHTML=o.map(([e,t],n)=>`<i style="width:`+Math.hypot(e,t)+`em;transform:rotate(`+Math.atan2(t,e)+`rad)"></i><div style="left:`+e+`em;top:`+t+`em">`+K(i[n],G(a[n])+r[n],`branch `+a[n])+`</div>`).join(``),t.append(s),wx=!0}function aC(e){let t=tC(e),n=44,r;for(let e of hx.querySelectorAll(`.fan button`)){let i=e.getBoundingClientRect(),a=w(t,ot(i.left+i.width/2,i.top+i.height/2));e.classList.remove(`on`),t.x-wS.x>30&&a<n&&(r=e,n=a)}return r?.classList.add(`on`),r?.dataset.a}hx.addEventListener(`pointerdown`,e=>{if(!e.isPrimary){clearTimeout(SS),rC();return}wS=tC(e),CS=nC(e)||``,clearTimeout(SS),TS=0;let t=e.target.closest(`button`);t?.classList.contains(`branch`)||(wx&&(rC(),CS===`build`)?TS=performance.now()+600:t?.classList.contains(`round`)&&CS!==`skill`?(t.setPointerCapture(e.pointerId),eC=e.pointerId,SS=window.setTimeout(()=>{iC(CS),ES=!0},260)):SS=window.setTimeout(()=>{let t=e.target.closest(`.tiles`);if(t&&X===`land`){let n=t.getBoundingClientRect(),r=innerWidth<innerHeight?ux.position((e.clientY-n.top)/n.height,(n.right-e.clientX)/n.width):ux.position((e.clientX-n.left)/n.width,(e.clientY-n.top)/n.height),i=t4(J).places,a=i.findIndex(e=>w(e,r)<170),o=prompt(W(`地名`,`Place`),i[a]?.name||``);o!==null&&(a>=0&&i.splice(a,1),o.trim()&&i.length<1e3&&i.push({name:o.slice(0,60),x:r.x,z:r.z}),T9(!0),g7()),TS=performance.now()+800;return}let[n,r]=CS.split(`:`);if(n===`tool`||n===`buy`)r===`R8`&&(r=`T8`),bS(`detail:`+r);else if(n===`unit`)bS(`stats`);else return;TS=performance.now()+900},400))}),window.addEventListener(`pointermove`,e=>{eC===e.pointerId?(!ES&&tC(e).x-wS.x>28&&(clearTimeout(SS),iC(CS),ES=!0),ES&&aC(e)):w(wS,tC(e))>8&&(clearTimeout(SS),CS&&(TS=performance.now()+500))}),window.addEventListener(`pointerup`,e=>{if(!e.isPrimary)return;clearTimeout(SS);let t=CS;if(CS=``,Z===`edit`&&J.tool[0]===`R`&&e.pointerType===`touch`&&nC(e)===t&&(t.startsWith(`shape:`)||t===`pitch`||[`renew`,`discard`,`cut`,`erase`,`undo`].includes(t)||t===`confirm`&&p5.add.length)&&performance.now()>TS&&w(wS,tC(e))<=8)e.preventDefault(),bS(t),TS=performance.now()+2500;else if(eC===e.pointerId){if(eC=-1,ES){let t=aC(e);rC(),t&&bS(t),TS=performance.now()+500}else w(wS,tC(e))>24&&(TS=performance.now()+500)}}),hx.addEventListener(`contextmenu`,e=>e.preventDefault()),hx.addEventListener(`input`,e=>{let t=e.target;t.id===`scrub`?hx.querySelector(`.beforeShot`).style.clipPath=`inset(0 `+(100-Number(t.value))+`% 0 0)`:w9()}),hx.addEventListener(`click`,e=>{let t=nC(e);t&&performance.now()>TS&&bS(t)});var oC,sC=``,cC=!1;function lC(e){let t=fC();return Y.index.grid.keys([e.x-t,e.z-t,e.x+t,e.z+t]).flatMap(e=>Y.index.grid.cells.get(e)||[]).filter(t=>t.k!==`R8`&&pe(e,t)<=0)}function uC(e,t){let n=q.screenPoint(e),r=document.createElement(`span`);r.className=`lotHint`,r.id=`missing`,r.style.left=de(n.x,52,it()-52)+`px`,r.style.top=de(n.z-25,58,at()-82)+`px`,r.textContent=`−`+px(t/1e3)+`m`,hx.append(r)}function dC(e){document.getElementById(`missing`)?.remove();let t=document.getElementById(`length`);t&&(t.textContent=e===void 0?``:r9(J.tool,e)+` · `+o9(Cy(J,J.tool,e)))}var fC=()=>de(21*J.cam.h/at(),9,52),pC,mC=0;function hC(){if(!pC||gC.size!==2)return;let[e,t]=gC.values();pC.apply(e,t,xx||J.cam,!!xx,!!Z&&Z!==`pick`,!!Sv.invert,J.bounds,ew)&&x7(!1)}var gC=new Map,_C,vC,yC,bC,xC,SC={id:0,t:0,p:T(0,0)},$=o2(),CC=!1,wC=!1,TC=``,EC,ew=e=>q.ground(e.x,e.z);function tw(e){let t=Math.max(1,J.cam.h/at()*(J.tool[0]===`R`&&Z===`edit`?9:4));return(t>512?J.items:Y.index.grid.keys([e.x-t,e.z-t,e.x+t,e.z+t]).flatMap(e=>Y.index.grid.cells.get(e)||[])).filter(n=>n.k!==`R8`&&pe(e,n)<(n.b?t:.001)).sort((t,n)=>pe(e,t)-pe(e,n)||(n.stroke??0)-(t.stroke??0))[0]}function nw(){if(!t5)return;let e=document.getElementById(`arcPin`);e||(e=document.createElement(`span`),e.id=`arcPin`,e.textContent=`✥`,hx.append(e));let t=q.screenPoint(t5.pin);e.style.left=t.x+`px`,e.style.top=t.z+`px`}function rw(e){return p2(bC,e,Y.index.grid,J.tool,fC())??T(C(e.x),C(e.z))}function iw(e){$=o2(),TC=``;let t=J.tool,n=dx?.a??t5?.a??bC,r=t5?.b??rw(e);try{let i=[],a=``;if(e5===`curve`){let{points:e,handle:t}=d2(t5??{a:n,b:r,pin:E(n,r,.5)});t5&&(t5.pin=t,nw());for(let t=1;t<e.length;t++)i.push([e[t-1],e[t]])}else{if(!dx){q.mark(sw(n,r).map(e=>({...e,k:t,parcel:!0}))),ow(`① ↔ `+px(w(n,r))+`m`);return}let{edges:o,cols:s,rows:c}=v2(Y.index.grid,t,dx,e,fx,D[b(t)]*40);i=o,a=s+`×`+c+` · `}let{used:o,missing:s,blocked:c,d:l}=m2(J,Y.index.grid,t,i,e5===`curve`,r5);TC=c?`blocked`:s?`funds`:``,q.mark(l.add,TC?0xff7658:6619121),l.remove.length&&q.mark(l.remove,0xff4760,!1);for(let e of[n,r])q.dot(e,l.add.some(t=>pe(e,t)<.1&&w2(J,Y.index.grid,t).some(t=>t.b&&pe(e,t)<1)));ow(a+r9(t,o)+` · `+o9(Cy(J,t,o))+(c?` ×`:s?` · −`+r9(t,s):``)),TC||($=l)}catch(e){TC=e.message,q.mark(sw(n,r,!0),0xff8761),ow(ty(e))}}function aw(){n5&&(t5=void 0,p5=o2(),T9()),n5=!1,dC(),document.getElementById(`selection`)?.remove(),clearTimeout(SS),CS=``,rC(),_x.reset(),pC=void 0,cancelAnimationFrame(mC),gC.clear(),CC=!1,$=o2(),q.mark(Q?[Q]:p5.add)}function ow(e){let t=document.getElementById(`length`);t&&(t.textContent=e)}function sw(e,t,n=!1){let r=n?Math.min(40,Math.ceil(w(e,t)/16)):1;return Array.from({length:r},(i,a)=>({...E(e,t,a/r),b:E(e,t,(a+(n?.57:1))/r),k:`R1`,id:0,r:0,seed:0}))}function cw(e){if(document.getElementById(`missing`)?.remove(),Z===`measure`){q.mark(sw(yC,e)),ow(x2(yC,e,Sv.ja,!0));return}let t=[];if(Z===`copy`||Z===`pick`||Z===`paste`||!Z)return;let n=J.tool;if(wC&&!c5||c5===`erase`){let t=tw(e);t&&(wC&&!c5?t.k[0]===xC?.k[0]:`RT`.includes(n[0])?t.b||t.k[0]===`T`:t.k[0]===n[0])&&!$.remove.includes(t)&&($=xS([...$.remove,t])),q.mark($.remove,0xff4760)}else if(c5===`cut`){let t=tw(e),n=$.cuts[0];if($.cuts=[],t&&xC&&t!==xC&&R(xC,t,P(J))){$.cuts=[_e(t.id,xC.id)];let r=$.cuts[0],i=J.cuts.includes(r);if(sC&&sC!==r&&(cC=!0),sC=r,cC||new Set(lC(e).filter(e=>e!==xC&&R(xC,e,P(J)))).size>1){$.cuts=[],ow(`—`),q.mark([]);return}if(r!==n){let e=i?0:y2(J,Y,r);ow(i?W(`再接続`,`Join`):W(`孤立`,`Isolated`)+` `+(e??`—`))}q.mark(sw(yC,e,!0),i?5898168:0xff6b51)}else ow(``),q.mark(xC?[xC]:[])}else if(xC&&!bx&&n[0]!==`R`&&(!xC.b||n[0]===`T`)&&w(e,yC)<fC()&&!$.add.length)q.mark([xC]);else try{if(n[0]===`R`){if(n!==`R8`&&e5!==`straight`){n5&&t5&&(t5.pin=e),iw(e);return}let r=n===`R8`?l6(bC,e):d6(bC,e,l6(bC,e),Y.index.grid,fC()),i=n===`R8`?void 0:p2(bC,e,Y.index.grid,n,fC()),a=i??c6(r,Y.index.grid,n,fC(),bC,!0);if($=o2(),w(bC,e)<2.5||!w(bC,a)){q.mark([]),dC();return}if(n===`R8`){let e=w(bC,a);if(ow(px(e)+`m`+(e<12800?` · +`+px(12800-e)+`m`:` ✓`)),e<12800){q.mark(sw(bC,a,!0),0xffb752),TC=`short`;return}$.add=[i2(J,`T8`,bC),i2(J,`T8`,a),i2(J,n,bC,0,a)]}else{let e=f6(J,EC,n,bC,a,r5);if(e){$=e;let t=e.add.reduce((e,t)=>e+t.mm,0),r=s2(J,e,!1,!0,EC);if(ow(W(`拡幅 `,`Widen `)+r9(n,t)+` · `+o9(r)),r>BigInt(J.cash)){TC=`funds`,$=o2(),q.mark(e.add,0xff8d65);return}}else{let e=f2(EC,n,bC,a),r=i&&w(l6(bC,a),a)>.01||e.length>1;if(!e.length)throw Error(`blocked`);let o=r?m2(J,EC,n,e,!1,r5):m6(J,EC,n,e[0],r5);if(`blocked`in o&&o.blocked)throw Error(`blocked`);if(r&&o.missing)throw Error(`funds`);let{d:s,used:c,missing:l}=o;$=s;let u=s.add.at(-1);if(dC(c),u?.layer&&ow(s4(J,u)+` · `+o9(Cy(J,n,c))),l&&(t=sw(u?.b??bC,a,!0),ow(r9(n,c)+` · −`+r9(n,l)),uC(a,l),!u)){q.mark(t,0xff8d65),TC=`funds`;return}}}}else{bx&&($=o2());let t=/^[HWC]/.test(n),r=t?s6(e,Ex,fC()+S(`R4`).width/2):void 0;if(t&&!r){$.add.length||(TC=`frontage`,q.mark(bx?[bx]:[],0xb1b5be),ow(Ex.length?W(`沿道の＋`,`Roadside +`):W(`先に道路を敷設`,`Build a road first`)));return}if(r&&!bx){if($.add.some(e=>e.x===r.x&&e.z===r.z)||oC&&Sv.align&&r.r!==oC.r)return;oC??=r}let i=r||e,a=r?.r??Tx,o=bx?{...bx,r:a,x:C(i.x),z:C(i.z)}:i2(J,n,i,a);if(!bx&&$.add.length>=(J.stock[n]||0)){TC=`empty`,$.add.length||q.mark([o],0xff4760);return}if(a2(J,o,EC).length){q.mark($.add),bx&&q.mark([bx],0xb1b5be,!1),q.mark([o],0xff4760,!1),TC=`blocked`;return}bx?$.remove=[bx]:EC.add(o),$.add.push(o)}TC=``,q.mark($.add),bx&&q.mark([bx],0xb1b5be,!1),t.length&&q.mark(t,0xff8d65,!1);let r=$.add.at(-1);if(r?.b&&n!==`R8`){let e=w2(J,Y.index.grid,r).filter(e=>pe(r.b,e)<k(r)[0]/2+1);if(q.dot(r.b,!!e.length),r.layer===1)for(let e=10;e<w(r,r.b);e+=25){let t=E(r,r.b,e/w(r,r.b));I(t,P(J))===1&&q.dot(t,!1)}}if(r&&!r.b&&`HWC`.includes(n[0])){let e=w2(J,Y.index.grid,r);if(bx||Sv.align)for(let t of e)t.b&&q.dot(E(t,t.b,R(t,r,P(J))[0]),!0);if(e.length?ow(``):ow(W(`未接続`,`Unlinked`)),t7&&J.items.includes(t7.tower)){let e=$.add.some(e=>S2(t7.at,t7.tower,e));q.mark(sw(t7.at,t7.tower,e),e?0xffc074:9764845,!1)}Sv.shade&&+n[1]>=4&&q.previewShadow(r,j(r))}$.remove.some(e=>!e.b)&&!bx&&q.mark($.remove.filter(e=>!e.b),0xff4664,!1)}catch(t){n[0]===`R`&&($=o2(),t.message===`blocked`?ow(W(`迂回`,`Detour`)):dC(),q.mark(sw(bC,l6(bC,e),!0),0xff8761)),TC=t.message}}window.addEventListener(`pointerdown`,()=>w5=performance.now(),!0),mx.onpointerdown=e=>{if(wx||eC!==-1){clearTimeout(SS),rC();return}if(X||tC(e).z>=at()-parseFloat(getComputedStyle(hx).paddingBottom||`0`)-8)return;ay(),mx.setPointerCapture(e.pointerId),x5=[];let t=tC(e);if(gC.set(e.pointerId,t),gC.size>1){if(document.getElementById(`selection`)?.remove(),CC=!0,gC.size===2){let[e,t]=gC.values();pC=new nt(e,t,xx||J.cam)}else pC=void 0;n5=!1,t5=dx=void 0,document.getElementById(`arcPin`)?.remove(),Z===`edit`&&J.tool[0]===`R`&&hx.querySelector(`[data-a=confirm],[data-a=discard]`)&&(p5=o2(),T9()),dC(),$=o2(),q.mark([])}else if(vC=_C=t,!xx){if(yC=ew(t),bC=T(C(yC.x),C(yC.z)),xC=tw(yC),sC=``,cC=c5===`cut`&&new Set(lC(yC)).size>1,wC=!bx&&!c5&&!!xC&&SC.id===(xC.stroke??xC.id)&&e.timeStamp-SC.t<400&&w(t,SC.p)<18,(n5=!!t5&&w(t,q.screenPoint(t5.pin))<=32)&&t5)wC=!1,bC=t5.a,$=o2(),SC.id=0;else if((t5||Z===`edit`&&J.tool[0]===`R`&&p5.add.length)&&(t5=void 0,p5=o2(),T9()),oC=void 0,$=p5=o2(),TC=``,EC=new ye([],Y.index.grid,bx?new Set([bx.id]):void 0),Z===`edit`&&J.tool[0]===`R`&&!c5&&(bC=c6(bC,Y.index.grid,J.tool,fC(),void 0,!0)),!xx&&Z===`edit`&&J.tool===`R8`&&!c5&&!wC)ow(`0m · +320m`),q.mark([]),q.dot(bC,!1);else if(!xx&&Z===`edit`&&J.tool[0]===`R`&&J.tool!==`R8`&&!c5&&!wC){if(xC?.b)return;q.mark([]),q.dot(bC,!1)}else xx||cw(yC)}},mx.onpointermove=e=>{if(!gC.has(e.pointerId))return;let t=tC(e);gC.set(e.pointerId,t);let n=xx||J.cam;if(gC.size===2)cancelAnimationFrame(mC),mC=requestAnimationFrame(hC);else if(!CC){if(xx)n.yaw-=(t.x-vC.x)*.28,n.pitch=de(n.pitch+(t.z-vC.z)*.24,-90,90),x7(!1);else if(!Z||Z===`pick`){let e=ew(vC),r=ew(t);n.x=de(n.x+e.x-r.x,J.bounds[0],J.bounds[2]),n.z=de(n.z+e.z-r.z,J.bounds[1],J.bounds[3]),x7(!1)}else if(Z===`measure`)cw(ew(t));else if(Z===`copy`){let e=Math.min(t.x,_C.x),n=Math.min(t.z,_C.z),r=document.getElementById(`selection`);r||(r=document.createElement(`div`),r.id=`selection`,hx.append(r)),r.style.cssText=`position:fixed;border:2px solid #66faff;background:#5fcaff22;left:`+e+`px;top:`+n+`px;width:`+Math.abs(t.x-_C.x)+`px;height:`+Math.abs(t.z-_C.z)+`px`}else if(Z===`edit`){let e=ew(vC),n=ew(t),r=J.tool[0]===`R`&&!wC&&c5!==`erase`?1:Math.min(512,Math.ceil(w(e,n)/7.5));for(let t=1;t<=r;t++)cw(E(e,n,t/r))}vC=t}},mx.onpointerup=e=>{if(!gC.has(e.pointerId))return;if(CC&&pC&&(cancelAnimationFrame(mC),hC(),pC=void 0),gC.delete(e.pointerId),CC){gC.size||(CC=!1);return}let t=tC(e),n=ew(t),r=w(t,_C)<8;try{if(xx){r&&((Sx=!Sx)?gx.textContent=``:b5&&=(h7(b5),``),T9());return}if(Y.tick(l7()),!Z&&r){let e=Q;if(Q=tw(n),q.mark(Q?.b&&Q.layer===-1?sw(Q,Q.b,!0):Q?[Q]:[]),e?.k[0]===`H`&&Q&&`WC`.includes(Q.k[0])){let t=Y.trips.get(e.id)?.findIndex(e=>e.r.to===Q)??-1,n=b2(J,Y,e,t);n?(q.mark([e,...n.parts,Q]),h7(px(n.length)+`m · `+W(`負荷`,`Peak`)+` `+Math.round(n.peak*100)+`%`)):h7(J.pop[e.id]?Y.net.get(e)?.some(e=>e.to===Q)?W(`利用なし`,`No trips`):W(`未接続`,`Unlinked`):W(`空室`,`Vacant`))}if(Q?.k[0]===`T`){let e=Q,{walk:t,neighbors:n}=T2(J,Y.index.grid,e);for(let n of t)q.dot(E(n,n.b,R(n,e,P(J))[0]),!0);t.length||q.dot(T(e.x,e.z+9),!1);for(let{item:t,distance:r}of n){let n=q.screenPoint(e),i=q.screenPoint(t),a=Math.atan2(i.z-n.z,i.x-n.x);x5.push({x:n.x,z:n.z-24-x5.length*20,label:`→↘↓↙←↖↑↗`[(Math.round(a*4/Math.PI)+8)%8]+px(r)+`m`})}for(let n of t){let t=q.screenPoint(E(n,n.b,R(n,e,P(J))[0]));x5.push({...t,label:`👣`})}h7((t.length?`◉ `:`○ `)+Cv(`R1`)+` `+t.length+`　`+n.map(({item:t,distance:n})=>{let r=q.screenPoint(e),i=q.screenPoint(t),a=Math.atan2(i.z-r.z,i.x-r.x);return`→↘↓↙←↖↑↗`[(Math.round(a*4/Math.PI)+8)%8]+px(n)+`m`}).join(` `))}wx=!1}else if(Z===`pick`&&r){if(I(n,P(J))||tw(n)&&!tw(n)?.b){h7(W(`道か空地を選択`,`Choose a path or open land`));return}Z=``,iS({...n,yaw:J.cam.yaw,h:1.7,pitch:7,fov:60})}else if(Z===`measure`)ow(``),q.mark([]);else if(Z===`copy`){let{plan:e,excluded:t}=l2(J,yC,n,``);if(e.items.length){let n=prompt(W(`設計図名 · 除外 `,`Name · excluded `)+t,J.name+` `+(yx.plans.length+1));n&&(e.name=n,yx.plans.push(e),eS())}else h7(W(`選択なし`,`Empty`))}else if(Z===`paste`){let e=u2(J,yx.plans[s5],n,Tx,i5);a6(J,e,Y.index.grid),s2(J,e,!0,!0,Y.index.grid),p5=e,q.mark(e.add)}else if(Z===`edit`){if(J.tool[0]===`R`&&J.tool!==`R8`&&!c5&&!wC&&e5!==`straight`&&(n5||!r)){let e=rw(n);if(e5===`grid`&&!dx){if(w(bC,e)<20)return;dx={a:bC,b:e},SC.id=0,T9(),h7(`② ↕ `+_2[fx].join(`×`)+`m`);return}e5===`curve`&&!t5&&w(bC,e)>=5&&(t5={a:bC,b:e,pin:E(bC,e,.5)}),n5&&t5&&!r&&(t5.pin=n),n5=!1,iw(n),p5=$,SC.id=0;let t=TC;T9(),t&&h7(ty(Error(t)));return}if(r&&J.tool[0]===`R`&&!c5&&!wC&&($=o2(),xC?.b&&!hx.querySelector(`[data-a="confirm"]`))){SC={id:xC.stroke??xC.id,t:e.timeStamp,p:t},dC(),w(vC,_C)>0&&q.mark([]);return}if(((!r||$.add.length)&&J.tool[0]===`R`||c5===`cut`)&&cw(n),dC(),xC&&r&&!wC&&!bx&&!c5&&!$.add.length&&(xC.k[0]===J.tool[0]||J.tool[0]===`R`&&xC.b)?SC={id:xC.stroke??xC.id,t:e.timeStamp,p:t}:SC.id=0,bx&&!$.add.length&&($=o2()),$.remove.length&&$.add.length&&!bx)s2(J,$,!1,!0,Y.index.grid),p5=$;else if($.add.length||$.remove.length||$.cuts.length){let e=bx;E9($),$.cuts.length&&c5===`cut`&&h7(J.cuts.includes($.cuts[0])?W(`切断`,`Disconnected`):W(`接続`,`Connected`)),e&&eS(),!e&&!c5&&$.add.length&&(Sv.tips=!1,_7())}else q.mark([]),TC===`frontage`&&!Ex.length?h7(W(`先に道路を敷設`,`Build a road first`)):TC&&h7(ty(Error(TC)))}g7(),T9(),TC===`empty`&&document.querySelector(`.stock`)?.classList.add(`attention`)}catch(e){p5=o2(),q.mark([]),h7(ty(e)),T9(),e.message===`empty`&&document.querySelector(`.stock`)?.classList.add(`attention`)}},window.addEventListener(`pointercancel`,aw),mx.onwheel=e=>{e.preventDefault();let t=Math.exp(e.deltaY*.001);xx?xx.fov=de(xx.fov*t,22,96):J.cam.h=de(J.cam.h*t,24,Ee(J.bounds)),x7(!1)},window.onresize=()=>{aw(),x7(),T9()};function lw(e){if(!document.hidden){if(!aS&&X!==`home`&&yx.worlds.includes(J)&&e-h5>500){let t=J.peak;Y.tick(l7()),w9(),!v&&t<1e7&&J.peak>=1e7&&h7(W(`都市目標達成　人口1,000万人`,`City goal reached · 10 million people`)),h5=e}if(xx&&!X&&!Sx&&_x.tick(xx,J.bounds,e)&&(w5=e,x7(!1)),sS&&(!v||X||Z||Q||Sx)&&(sS=0,lS=``),!aS&&X!==`home`&&(sS||!Sv.idle||gC.size||e-w5<1200||e-T5>95)){let t=q.draw(e,J.play,!!sS);if(sS&&e>sS){t&&cS++;let n=e-sS;n>=1e4?(lS=`Ø `+(1e3*cS/n).toFixed(1)+` FPS`,sS=0):lS=Math.ceil((1e4-n)/1e3)+` s`;let r=document.getElementById(`score`);r&&r.textContent!==lS&&(r.textContent=lS)}if(v&&(t&&fS++,e-pS>=1e3)){mS=fS?(1e3*fS/(e-pS)).toFixed(1):`–`;let t=document.getElementById(`fps`);t&&(t.textContent=mS===`–`?`FPS`:mS+` FPS`),pS=e,fS=0}T5=e}}requestAnimationFrame(lw)}(async function(){try{yx=await vx.load(),u5=!0,vx.fallback&&h7(W(`前世代を復元`,`Previous save restored`))}catch(e){d5=!0,h7(ty(e))}J.cam={...J.cam,x:-105,h:285},T9(),requestAnimationFrame(lw);function e(){yx.worlds.includes(J)&&X!==`home`&&!aS&&(Y.tick(l7()),g7())}if(setInterval(()=>{if(!document.hidden&&X!==`home`&&(e(),!aS&&yx.worlds.includes(J))){Y.refresh(!1);let e=document.querySelector(`.activity`);e&&(e.innerHTML=v9()),x7()}},3e4),document.addEventListener(`visibilitychange`,()=>{aw(),document.hidden?(sS&&(sS=0,lS=``,T9()),e()):(pS=performance.now(),fS=0,u7(),ue(J,l7()),e(),w9()),navigator.userActivation?.hasBeenActive&&ay()}),window.addEventListener(`pagehide`,()=>{document.hidden||e()}),window.addEventListener(`pageshow`,e=>{e.persisted&&ue(J,l7())}),location.protocol!==`file:`&&`serviceWorker`in navigator){let t=`po2.autoResume`;try{let e=sessionStorage.getItem(t);sessionStorage.removeItem(t);let n=yx.worlds.find(t=>t.id===e);n&&u5&&!d5&&C7(n)}catch{}y3(()=>!v&&!Z&&!xx&&!wx&&!CS&&!gC.size&&!_5&&!d5&&u5&&(!X||X===`home`),async()=>{e(),await g5},()=>{try{!X&&yx.worlds.includes(J)&&sessionStorage.setItem(t,J.id)}catch{}})}})();