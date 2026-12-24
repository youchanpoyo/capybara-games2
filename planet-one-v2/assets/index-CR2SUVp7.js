(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={version:`2.0-RC1`,catalog:{7:[{tier:1,width:70,depth:70,seats:20,price:800,height:12,out:1,workHours:3.6,shopHours:1.8,jobG:9,shopG:5,appeal:1},{tier:2,width:80,depth:110,seats:70,price:2850,height:21,out:.96667,workHours:3.95,shopHours:2.15,jobG:9.33333,shopG:5.33333,appeal:1.03},{tier:3,width:120,depth:120,seats:250,price:10330,height:38,out:.93333,workHours:4.3,shopHours:2.5,jobG:9.66667,shopG:5.66667,appeal:1.06},{tier:4,width:140,depth:180,seats:900,price:37800,height:68,out:.9,workHours:4.65,shopHours:2.85,jobG:10,shopG:6,appeal:1.09},{tier:5,width:180,depth:210,seats:3200,price:136530,height:121,out:.86667,workHours:5,shopHours:3.2,jobG:10.33333,shopG:6.33333,appeal:1.12},{tier:6,width:220,depth:250,seats:11500,price:498330,height:216,out:.83333,workHours:5.35,shopHours:3.55,jobG:10.66667,shopG:6.66667,appeal:1.15},{tier:7,width:280,depth:300,seats:42e3,price:1848e3,height:384,out:.8,workHours:5.7,shopHours:3.9,jobG:11,shopG:7,appeal:1.18}]},roads:[{id:0,name:`歩道`,width:5,kph:5,cap:40,Gm:1,terminal:0,access:`ground`,wait:0},{id:1,name:`浮遊路`,width:10,kph:20,cap:180,Gm:5,terminal:0,access:`ground`,wait:.025},{id:2,name:`幹線`,width:20,kph:45,cap:800,Gm:20,terminal:0,access:`ground`,wait:.055},{id:3,name:`高速`,width:35,kph:110,cap:3600,Gm:90,terminal:0,access:`bridge`,wait:.1},{id:4,name:`磁気鉄道`,width:12,kph:180,cap:15e3,Gm:180,terminal:65e3,access:`bridge`,wait:.12},{id:5,name:`掘削軌道`,width:10,kph:140,cap:11e3,Gm:240,terminal:8e4,access:`rock`,wait:.15},{id:6,name:`リニア`,width:14,kph:520,cap:45e3,Gm:620,terminal:45e4,access:`bridge`,wait:.2},{id:7,name:`転移`,width:0,kph:0,cap:2500,Gm:0,terminal:18e5,access:`pair`,wait:.03}],skills:[{id:`yield`,base:1550,growth:1.95,gain:.045,max:16},{id:`settle`,base:350,growth:1.85,gain:.14,max:14},{id:`work`,base:950,growth:1.92,gain:.06,max:16},{id:`shop`,base:850,growth:1.92,gain:.06,max:16},{id:`speed`,base:600,growth:1.9,gain:.12,max:12},{id:`capacity`,base:850,growth:1.9,gain:.17,max:14},{id:`turn`,base:650,growth:1.9,gain:.08,max:14}],seedCash:6e3,landG:1600,firstLandG:5,landStep:8,side:40,work:.09,shop:.14,baseShop:.42,fillHours:.65,special:{baseRatio:.6,growth:1.75,gain:.035,max:10},discount:{baseRatio:.08,growth:1.28,gain:.01,max:10},targetHours:24,knee:70,alpha:.32,factor:7.5,cost:{yield:[1550,3023,5894,11494,22412,43703,85220,166179,324048,631893,1232191,2402772,4685404,9136538,17816249,34741685],settle:[350,648,1198,2217,4100,7585,14032,25958,48023,88842,164356,304059,562509,0xfe100],work:[950,1824,3503,6724,12911,24788,47592,91377,175442,336849,646750,1241759,2384177,4577619,8789028,16874933],shop:[850,1632,3134,6017,11552,22179,42583,81758,156975,301391,578671,1111048,2133211,4095764,7863867,0xe66300],speed:[600,1140,2166,4116,7820,14857,28228,53633,101902,193613,367864,698942],capacity:[850,1615,3069,5831,11078,21047,39989,75980,144361,274285,521141,990168,1881318,3574504],turn:[650,1235,2347,4459,8471,16095,30580,58102,110394,209748,398520,757187,1438655,2733444],S1:[480,840,1470,2573,4502,7879,13787,24128,42223,73890],D1:[64,82,105,135,172,220,282,361,462,591],S2:[1710,2993,5237,9165,16038,28067,49117,85954,150419,263232],D2:[228,292,374,479,613,784,1003,1284,1643,2103],S3:[6198,10847,18982,33218,58131,101729,178025,311543,545201,954101],D3:[827,1058,1354,1734,2219,2840,3635,4653,5955,7623],S4:[22680,39690,69458,121551,212714,372249,651436,1140012,1995021,3491287],D4:[3024,3871,4955,6342,8118,10391,13300,17024,21791,27892],S5:[81918,143357,250874,439030,768302,1344528,2352923,4117615,7205826,0xc06a93],D5:[10923,13981,17896,22906,29320,37530,48038,61488,78705,100742],S6:[298998,523247,915682,1602443,2804275,4907480,8588090,0xe553a6,26301025,46026794],D6:[39867,51029,65318,83606,107016,136980,175335,224428,287268,367703],S7:[1108800,1940400,3395700,5942475,0x9eae64,18198830,31847952,55733916,97534353,0xa2c72be],D7:[147840,189236,242222,310043,396855,507975,650208,832266,1065300,1363584]}},t=[800,3600,22e3,15e4,11e5,84e5,64e6],n=[25,40,65,100,165,270,420],r=[1,5,24,125,320,400,1250,0],i=[0,0,0,0,12e4,16e4,12e5,48e5],a=[[100,7200],[1e3,66e3],[1e4,6e5],[1e5,55e5]],o=.4,s=1.071409143549846,c={yield:[6e3,2.15,16],settle:[900,2.05,14],work:[3200,2.05,16],shop:[2e3,2.05,16],speed:[900,2.25,12],capacity:[1500,2.15,14],turn:[1800,2.15,14],link:[1600,2.45,10],train:[72e3,2.1,10],workshop:[30,1.29,10],local:[1200,2.4,10],relay:[18e3,2.25,10],duet:[24e3,2.3,10]};for(let[n,r]of t.entries()){let t=n+1;c[`S`+t]=[r*.8,1.7,e.special.max],c[`A`+t]=[r*.6,1.65,e.special.max],c[`P`+t]=[r*.2,1.12,e.special.max],c[`I`+t]=[r*.15,1.4,e.special.max]}var l=Object.fromEntries(Object.entries(c).map(([e,[t,n,r]])=>[e,Array.from({length:r},(e,r)=>Math.round(t*n**r))])),u=e.roads.map((e,t)=>({...e,Gm:r[t],terminal:i[t]})),d=e.catalog[7].map((e,n)=>({...e,price:t[n]}));function f(e,t){let n=_(t).seats;return n+Math.round(n*(e.lv[`A`+t[1]]||0)/20)}function p(t){let n=0n;for(let r=1;r<=7;r++){let i=`D`+r;if(Object.hasOwn(t.lv,i)){for(let r of e.cost[i].slice(0,t.lv[i]))n+=BigInt(r);delete t.lv[i]}}let r=BigInt(t.spent);return n>r&&(n=r),t.spent=String(r-n),t.cash=String(BigInt(t.cash)+n),n}var m=!1;function h(t,n=20){m=t,u[0].width=t?n:e.roads[0].width}var g=e=>e.slice(1)-1,_=e=>d[g(e)],v=e=>u[g(e)],y=e=>Math.round(e/2.5)*2.5,b=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),x=(e,t)=>({x:e,z:t}),S=(e,t,n)=>x(e.x+(t.x-e.x)*n,e.z+(t.z-e.z)*n);function C(e){let[t,n]=e.k[0]==`R`?[v(e.k).width,v(e.k).width]:e.k[0]==`T`?[15,15]:[_(e.k).width,_(e.k).depth];return e.r%2?[n,t]:[t,n]}var w=e=>{let t=Math.sin(e*391.77)*87123.456;return t-Math.floor(t)};function T(e){return e.k[0]==`T`?10:_(e.k).height*(1+(w(e.seed)-.5)*[.1,.1,.16,.2,.24,.3,.3][g(e.k)])}function E(e){return e<0&&(e=-e-2),x(440+w(e)*180,-580-w(e+1)*100)}function D(e,t){let n=e+w(t+267)*6.28;return Math.min(.985,.832+.081*Math.sin(3*n+.32)+.057*Math.cos(5*n-.54)+.038*Math.sin(8*n+.48)+.022*Math.sin(17*n)+.013*Math.cos(29*n)+.008*Math.sin(58*n))}var O=e=>e.terrain===2?-e.seed-2:e.seed,k=[[-570,495,286,43,19],[-97,585,114,37,14],[410,565,222,52,23],[905,1180,235,53,26],[1450,1080,135,36,18],[-1500,795,176,59,21]];function A(e,t){let n=t%2==0,r=n?E(t).z:-520,i=Math.max(0,Math.min(1,(e-r)/360)),a=n?E(t).x+720*i*i*(3-2*i)+95*Math.sin((e+300)*.006):-1230+115*Math.sin(e*.005+t)+48*Math.sin(e*.011),o=(48+14*Math.sin(e*.013+t)+7*Math.sin(e*.026))*Math.sqrt(Math.max(0,Math.min(1,(e-r)/105,(1890-e)/120)));return[a-o,a+o]}function j(e,t){let n=E(t);if(t<0){if(e.x>n.x-295&&e.x<n.x+295&&Math.abs(e.z-n.z)<320){let r=(e.x-n.x)/295,i=(e.z-n.z)/320;if(Math.hypot(r,i)<D(Math.atan2(i,r),t))return 1}if(Math.abs(e.x+780)<220&&Math.hypot(e.x+780,e.z+620+w(t)*130)<220)return 2;if((t%2==0?e.x>200:e.x<-1020)&&e.z<1890){let[n,r]=A(e.z,t);if(e.x>n&&e.x<r)return 1}for(let[t,n,r,i]of k)if(Math.abs(e.z-n)<i&&((e.x-t)/r)**2+((e.z-n)/i)**2<1)return 2;return 0}return Math.hypot((e.x-n.x)/295,(e.z-n.z)/320)<1?1:Math.hypot(e.x+780,e.z+620+w(t)*130)<220?2:0}function M(e=`Vesper`,t=7,n=0){return ee(e,t,n,!1)}function N(e=`Vesper`,t=7,n=0){return ee(e,t,n,!0)}function ee(t,n,r,i){let a=[];function o(e,t,r,i){let o=a.length+1;a.push({k:e,x:t,z:r,id:o,r:0,seed:n+o,...i?{b:i,mm:b(x(t,r),i)*1e3,layer:0}:{}})}if(i){let e=72.5+u[0].width/2;o(`H1`,e,0),o(`H1`,-e,0),o(`W1`,0,-e),o(`C1`,0,e);let t=37.5;o(`R1`,-37.5,t,x(t,t)),o(`R1`,t,t,x(t,-37.5)),o(`R1`,t,-37.5,x(-37.5,-37.5)),o(`R1`,-37.5,-37.5,x(-37.5,t))}else{let e=-35-u[0].width/2;o(`H1`,-105,e),o(`H1`,35,e),o(`W1`,-35,e),o(`C1`,105,e),o(`R1`,-210,0,x(210,0))}return{name:t,id:crypto.randomUUID(),seed:n,terrain:1,last:r,play:!0,cash:String(e.seedCash),earned:`0`,spent:`0`,frac:0,age:0,peak:40,high:0,milestones:{},bounds:[-2e3,-2e3,2e3,2e3],next:a.length+1,items:a,cuts:[],stock:{R1:i?1e5:5e5},lv:{},pop:{1:20,2:20},waiting:0,views:[{name:`Hello, World.`,time:r,x:i?37.5:0,z:i?37.5:0,h:1.7,yaw:0,pitch:8,fov:64}],cam:{x:0,z:0,h:330,yaw:32,pitch:39,fov:55},tool:`H1`}}var P=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function te(e,t){let n=t.b,r=n.x-t.x,i=n.z-t.z;return P(((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i))}function F(e,t){let[n,r]=C(t);return t.b?b(e,S(t,t.b,te(e,t)))-n/2:Math.hypot(Math.max(0,Math.abs(e.x-t.x)-n/2),Math.max(0,Math.abs(e.z-t.z)-r/2))}function ne(e,[t,n,r,i]){let a=0,o=1;for(let[s,c,l,u]of[[e.x,e.b.x,t,r],[e.z,e.b.z,n,i]]){if(s===c){if(s<l||s>u)return;continue}let e=(l-s)/(c-s),t=(u-s)/(c-s);a=Math.max(a,Math.min(e,t)),o=Math.min(o,Math.max(e,t))}if(a<=o)return[a,o]}function re(e,t){let[n,r]=C(t),[i]=C(e),a=n/2,o=r/2,s=[x(t.x-a,t.z-o),x(t.x+a,t.z-o),x(t.x-a,t.z+o),x(t.x+a,t.z+o)];return{u:te(t,e),g:ne(e,[t.x-a+1e-4,t.z-o+1e-4,t.x+a-1e-4,t.z+o-1e-4])?-1:Math.min(F(e,t),F(e.b,t),...s.map(t=>b(t,S(e,e.b,te(t,e)))))-i/2}}function ie(e,t){let n=e.b.x-e.x,r=e.b.z-e.z,i=t.b.x-t.x,a=t.b.z-t.z,o=n*a-i*r,s=t.x-e.x,c=t.z-e.z;if(!o)return;let l=(s*a-c*i)/o,u=(s*r-c*n)/o;if(l>=0&&l<=1&&u>=0&&u<=1)return[l,u]}var I=(e,t)=>Math.min(e,t)+`/`+Math.max(e,t);function L(e,t=0){let[n,r]=C(e),i=e.b||e;return[Math.min(e.x,i.x)-n/2-t,Math.min(e.z,i.z)-r/2-t,Math.max(e.x,i.x)+n/2+t,Math.max(e.z,i.z)+r/2+t]}var ae=class{base;excluded;cells=new Map;constructor(e=[],t,n){this.base=t,this.excluded=n,e.forEach(e=>this.add(e))}keys([e,t,n,r]){let i=[];for(let a=Math.floor(e/128);a<=Math.floor(n/128);a++)for(let e=Math.floor(t/128);e<=Math.floor(r/128);e++)i.push(a*65536+e);return i}covered(e,t=0){if(!e.b||b(e,e.b)<500)return this.keys(L(e,t));let n=new Set,r=e.k===`R8`?1:Math.ceil(b(e,e.b)/128);for(let i=0;i<=r;i++){let a=S(e,e.b,i/r),o=e.k===`R8`?a:S(e,e.b,Math.min(1,(i+1)/r));for(let r of this.keys(L({...e,...a,b:o},t)))n.add(r)}return n}add(e){for(let t of this.covered(e)){let n=this.cells.get(t);n||this.cells.set(t,n=[]),n.push(e)}}remove(e){for(let t of this.covered(e)){let n=this.cells.get(t);if(!n)continue;let r=n.indexOf(e);r>=0&&n.splice(r,1),n.length||this.cells.delete(t)}}visible(e,t,n){if(t>6e3||n.length<1024)return n;let r=new Set;for(let n of this.keys([e.x-t,e.z-t,e.x+t,e.z+t]))for(let e of this.cells.get(n)||[])r.add(e);return Array.from(r)}around(e){let t=this.base?.around(e)??new Set;if(this.excluded?.size)for(let e of t)this.excluded.has(e.id)&&t.delete(e);for(let n of this.covered(e,3))this.cells.get(n)?.forEach(e=>t.add(e));return t}};function oe(e,t,n){if(!e.layer||!e.b)return 0;if(e.mm===Math.round(b(e,e.b)*1e3))return e.layer;let r=j(S(e,e.b,t),n);return r===1?1:r===2?-1:0}function se(e,t,n){if(!e.b){if(!t.b)return;let r=se(t,e,n);return r&&[r[1],r[0]]}let r=g(e.k);if(!t.b){if(r>=4&&(t.k[0]!==`T`||g(t.k)!==r))return;let{g:i,u:a}=re(e,t);if(i>2.50001)return;if(r===7){let n=a<.5?0:1;return b(e,e.b)<12800||b(t,n?e.b:e)>8?void 0:[n,0]}if(oe(e,a,n))return;if(t.k[0]!==`T`&&i>0&&(a===0||a===1)){let[n,r]=C(t),i=a?e.b:e;if(Math.abs(i.x-t.x)>n/2&&Math.abs(i.z-t.z)>r/2)return}return[a,0]}let i=g(t.k);if(r===7||i===7||(r>=4||i>=4)&&r!==i)return;if(e.curve&&t.curve&&e.stroke!==void 0&&e.stroke===t.stroke)return b(e.b,t)<.001?[1,0]:b(e,t.b)<.001?[0,1]:void 0;let a=ie(e,t);if(!a){let n=(v(e.k).width+v(t.k).width)/2+1e-6;for(let r of[0,1]){let i=r?e.b:e,o=r?t.b:t;for(let[s,c]of[[r,te(i,t)],[te(o,e),r]]){let r=b(S(e,e.b,s),S(t,t.b,c));r<n&&(n=r,a=[s,c])}}}if(!a)return;let[o,s]=a;if(!(oe(e,o,n)!==oe(t,s,n)&&(o!==0&&o!==1||s!==0&&s!==1||b(o?e.b:e,s?t.b:t)>.01)))return[o,s]}function ce(e,t=new ae(e.items)){let n=new Set(e.cuts),r=new Map,i=[],a=new Map,o=new Map,s=()=>i.push([])-1;function c(e,t){let n=r.get(e);n||r.set(e,n=[]);let i=n.find(e=>Math.abs(e[0]-t)<1e-7);if(i)return i[1];let a=s();return n.push([t,a]),a}function l(e,t,n=0,r=0,a=-1,o=0,s=1){e!=t&&(i[e].push({a:e,b:t,id:n,l:r,k:a,from:o,to:s}),i[t].push({a:t,b:e,id:n,l:r,k:a,from:s,to:o}))}let u=new Map;for(let r of e.items)if(r.b){g(r.k);for(let i of t.around(r)){if(r===i||n.has(I(r.id,i.id))||i.b&&i.id<r.id)continue;let t=se(r,i,O(e));if(!t)continue;let[d,f]=t;if(i.b)l(c(r,d),c(i,f));else{let e=c(r,d);if(i.k[0]==`T`)u.has(i)||u.set(i,s()),l(e,u.get(i));else if(i.k[0]==`H`){let t=a.get(i)||[];t.push(e),a.set(i,t)}else{let t=o.get(e)||[];t.push(i),o.set(e,t)}}}}for(let[e,t]of r){t.sort((e,t)=>e[0]-t[0]);for(let n=1;n<t.length;n++)l(t[n-1][1],t[n][1],e.id,(t[n][0]-t[n-1][0])*b(e,e.b),g(e.k),t[n-1][0],t[n][0])}let d=new Map;for(let[t,n]of a){let r=[];for(let a of new Set(n)){let n=new Set;for(let s=0;s<(_(t.k).seats*.23>40?2:1);s++){let t=r.length,c=[a].map(e=>({n:e,t:0,cost:0,path:[],k:-1})),l=new Set,u=new Set,d=0,f=0;for(;c.length;){c.sort((e,t)=>t.cost-e.cost);let{n:t,t:a,cost:p,path:m,k:h}=c.pop();if(!l.has(t)){l.add(t);for(let e of o.get(t)||[])u.has(e)||(u.add(e),r.push({to:e,edges:m,free:a}),e.k[0]==`W`?d++:f++);if(d>=8&&f>=8)break;for(let r of i[t])if(!l.has(r.b)){let t=v(`R`+(r.k+1)),i=t?(t.kph?r.l/t.kph/1e3:0)+(h===r.k?0:t.wait/(h<0?1:1+(e.lv.relay||0)*.1)):0;c.push({n:r.b,t:a+i,cost:p+i*(s&&n.has(le(r))?6:1),path:t?[...m,r]:m,k:t?r.k:h})}}}if(!s)for(let e of r.slice(t))for(let t of e.edges)n.add(le(t));if(!n.size)break}}r.sort((e,t)=>e.free-t.free),r.length&&d.set(t,r.filter((e,t)=>!r.slice(0,t).some(t=>t.to===e.to&&(e.free>t.free*3||e.edges.length===t.edges.length&&e.edges.every((e,n)=>le(t.edges[n])===le(e))))))}return d}var le=e=>e.id+`@`+I(e.a,e.b),ue=class{grid;routes;totals={};ids;count(e,t){this.totals[e.k]=(this.totals[e.k]||0)+t*(e.mm||1)}constructor(e){this.grid=new ae(e.items);for(let t of e.items)this.count(t,1);this.routes=ce(e,this.grid),this.ids=new Map(e.items.map(e=>[e.id,e]))}patch(e,t,n){for(let e of t.remove){let t=this.ids.get(e.id);this.count(t,-1),this.grid.remove(t),this.routes.delete(t),this.ids.delete(e.id)}for(let e of t.add)this.count(e,1),this.grid.add(e),this.ids.set(e.id,e);let r=[...t.remove,...t.add,...n];for(let e of t.cuts)for(let t of e.split(`/`)){let e=this.ids.get(+t);e&&r.push(e)}let i=this.connected(r),a=e.items.filter(e=>i.has(e)),o=ce({...e,items:a});for(let e of a)this.routes.delete(e);for(let[e,t]of o)this.routes.set(e,t);return{seen:i,patch:o}}connected(e){let t=e.slice(),n=new Set(t);for(;t.length;){let e=t.pop(),[r,i,a,o]=L(e,3);for(let s of this.grid.around(e)){if(n.has(s))continue;let[e,c,l,u]=L(s);e>a||c>o||l<r||u<i||(n.add(s),t.push(s))}}return n}};function de(e,t,n,r,i){if(n===`R8`)return e;let a=e,o=r+1e-5;for(let s of t.keys([e.x-r-18,e.z-r-18,e.x+r+18,e.z+r+18]))for(let c of t.cells.get(s)||[]){if(!c.b||c.k===`R8`||c.k!==n&&(g(n)>=4||g(c.k)>=4))continue;let t=[c,c.b,S(c,c.b,te(e,c))];for(let n of t){let t=Math.round(n.x/2.5)*2.5,s=Math.round(n.z/2.5)*2.5;if(i&&((t-i.x)*(e.z-i.z)!==(s-i.z)*(e.x-i.x)||b(i,{x:t,z:s})<2.5))continue;let l=b(e,{x:t,z:s}),u=(n===c||n===c.b)&&l<=r?l-r-.1:l;u<o&&(o=u,a=x(t,s))}}return a}function fe(e,t){return t[0]==`R`?v(t).Gm:t[0]==`T`?v(t).terminal:_(t).price}var pe=e=>e[0]==`R`?1e3:1;function R(e,t,n=!1){if(t<0n||t>BigInt(e.cash))throw Error(`funds`);e.cash=String(BigInt(e.cash)-t),n&&(e.spent=String(BigInt(e.spent)+t))}function me(e,t,n){let r=fe(e,t)*n;if(!Number.isSafeInteger(n)||n<=0||!Number.isSafeInteger(r)||!r)throw Error(`invalid`);let i=/^[HWC][1-7]$/.test(t),a=i?(e.bonus?.[t]||0)+n*(e.lv[`P`+t[1]]||0):0,o=Math.floor(a/100),s=(e.stock[t]||0)+n*pe(t)+o,c=(e.stock.R1||0)+(i?n*(e.lv.workshop||0)*1e3:0);if(![s,a,c].every(Number.isSafeInteger))throw Error(`invalid`);return R(e,BigInt(r)),i&&((e.bonus??={})[t]=a%100,e.stock.R1=c,t[0]===`H`&&((e.arrivals??={})[t]=(e.arrivals[t]||0)+n+o)),e.stock[t]=s,o}function he(e,t,n){let r=e.lv[t]||0,i=0,a=0;for(let o of l[t].slice(r,r+n)){if(n===99&&BigInt(i+o)>BigInt(e.cash))break;i+=o,a++}return{total:i,count:a}}function ge(e,t,n){let{total:r,count:i}=he(e,t,n);if(!i)throw Error(`funds`);if(R(e,BigInt(r),!0),e.lv[t]=(e.lv[t]||0)+i,t.startsWith(`I`))for(let n of e.items)n.k===`H`+t[1]&&(e.pop[n.id]=Math.min(f(e,n.k),e.pop[n.id]+Math.ceil(_(n.k).seats*i/20)))}function _e(t,n,r=!1){let i=t.bounds.slice(),a=(i[2]-i[0])/100,o=(i[3]-i[1])/100,s=(n%2?a:o)*e.landStep,c=s*(a+o===80?e.firstLandG:e.landG);if(i[n]+=(n<2?-1:1)*e.landStep*100,r){if((n%2?o:a)+8>16384)throw Error(`limit`);R(t,BigInt(c),!0),t.bounds=i}return{b:i,g:c,tiles:s}}function ve(e){let t={...e.stock},n=BigInt(e.cash)+BigInt(e.spent);for(let n of e.items)t[n.k]=(t[n.k]||0)+(n.mm||1);for(let[r,i]of Object.entries(t))n+=BigInt(i)*BigInt(`HWC`.includes(r[0])?_(r).price:fe(e,r))/BigInt(pe(r));return n}function ye(e,t,n,r=0,i,a=!1){let o=a?e=>e:y,s={k:t,x:o(n.x),z:o(n.z),id:e.next++,seed:e.next+e.seed,r};if(i){s.b={x:o(i.x),z:o(i.z)};let n=b(s,s.b);if(!n||t===`R8`&&n<12800)throw Error(`short`);let r=0,a=Math.ceil(n/2.5);s.layer=0;for(let n=0;n<a;n++){let i=j(S(s,s.b,(n+.5)/a),O(e));if(t===`R8`&&(i=0),i===1&&g(t)<3||i===2&&g(t)!==5)throw Error(`blocked`);i&&(s.layer=i===1?1:-1),r+=1+i}s.mm=t===`R8`?0:Math.round(r*n*1e3/a)}return s}function z(e,t,n){let[r,i,a,o]=L(t),[s,c,l,u]=e.bounds;if(r<s||i<c||a>l||o>u)throw Error(`blocked`);if(!t.b){for(let t=r;t<=a;t+=5)for(let n=i;n<=o;n+=5)if(j({x:t,z:n},O(e)))throw Error(`blocked`)}let d=[];for(let e of n.around(t))if(e.id!==t.id){if(t.b&&e.b){let n=t.b.x-t.x,r=t.b.z-t.z;n*(e.b.z-e.z)===r*(e.b.x-e.x)&&n*(e.z-t.z)===r*(e.x-t.x)&&Math.abs(te(e,t)-te(e.b,t))>1e-8&&d.push(e)}else if(t.b||e.b){let n=t.b?t:e,r=t.b?e:t;r.k[0]!=`T`&&n.k!==`R8`&&re(n,r).g<-1e-5&&d.push(e)}else{let[t,n,s,c]=L(e);t<a&&s>r&&n<o&&c>i&&d.push(e)}}return d}var be=()=>({add:[],remove:[],cuts:[]});function xe(e,t,n=!1,r=!1,i){let a=new Set(t.remove.map(e=>e.id)),o=a.size?e.items.filter(e=>!a.has(e.id)):e.items,s=new ae(i||!t.add.length?[]:o,i,a),c={...e.stock},l=new Set(e.cuts),u=0n;if(o.length+a.size!==e.items.length)throw Error(`blocked`);for(let e of t.remove)e.k!==`R8`&&(c[e.k]=(c[e.k]||0)+(e.mm||1));for(let n of t.add){if(z(e,n,s).length)throw Error(`blocked`);s.add(n),n.k!==`R8`&&(c[n.k]=(c[n.k]||0)-(n.mm||1))}let d=[];for(let[t,r]of Object.entries(c))if(r<0){if(!n)throw Error(`empty`);let i=Math.ceil(-r/pe(t));u+=BigInt(i)*BigInt(fe(e,t)),c[t]+=i*pe(t),`HWC`.includes(t[0])&&d.push([t,i])}if(r)return u;let f={...e,cash:String(u),stock:{...c},bonus:{...e.bonus},arrivals:{...e.arrivals}};for(let[t,n]of d)me(f,t,n),f.stock[t]-=n,t[0]===`H`&&!e.lv[`I`+t[1]]&&(e.arrivals?.[t]===void 0?delete f.arrivals[t]:f.arrivals[t]=e.arrivals[t]);R(e,u),d.length&&(c=f.stock,(Object.values(f.bonus).some(Boolean)||e.bonus)&&(e.bonus=f.bonus),Object.keys(f.arrivals).length&&(e.arrivals=f.arrivals));let p=new Set(t.add.map(e=>e.id));for(let e of l)e.split(`/`).some(e=>a.has(+e)&&!p.has(+e))&&!t.cuts.includes(e)&&t.cuts.push(e);for(let e of t.cuts)l.has(e)?l.delete(e):l.add(e);return e.stock=c,e.items=t.add.length?o.concat(t.add):o,e.cuts=[...l],u}var Se=e=>({add:e.remove,remove:e.add,cuts:[...e.cuts]});function B(e,t,n,r){let i=Math.min(t.x,n.x),a=Math.min(t.z,n.z),o=Math.max(t.x,n.x),s=Math.max(t.z,n.z),c=[],l=0;for(let t of e.items){let[e,n,r,u]=L(t);if(e>o||r<i||n>s||u<a)continue;let d={...t};if(t.b){let e=ne(t,[i,a,o,s]);if(!e||e[1]<=e[0])continue;if(t.k===`R8`&&(e[0]||e[1]!==1)){l++;continue}Object.assign(d,S(t,t.b,e[0])),d.b=S(t,t.b,e[1])}else if(e<i||r>o||n<a||u>s){l++;continue}d.x-=i,d.z-=a,d.b&&={x:d.b.x-i,z:d.b.z-a},c.push(d)}let u=c.filter(e=>e.k===`R8`&&e.b&&[e,e.b].every(e=>c.some(t=>t.k===`T8`&&b(t,e)<8))),d=c.filter(e=>e.k===`R8`?u.includes(e):e.k!==`T8`||u.some(t=>b(e,t)<8||b(e,t.b)<8));l+=c.length-d.length,c=d;let f=new Set(c.map(e=>e.id));return{plan:{name:r,items:c,cuts:e.cuts.filter(e=>e.split(`/`).every(e=>f.has(+e)))},excluded:l}}function Ce(e,t,n,r,i){function a(e){let t=i?-e.x:e.x,a=e.z;for(let e=0;e<r;e++)[t,a]=[-a,t];return{x:n.x+t,z:n.z+a}}let o=new Map,s=new Map,c=be();for(let n of t.items){let t=ye(e,n.k,a(n),(r+(i?4-n.r:n.r))%4,n.b?a(n.b):void 0,n.curve);n.curve&&(t.curve=!0),n.stroke!==void 0&&(o.has(n.stroke)||o.set(n.stroke,t.id),t.stroke=o.get(n.stroke)),t.seed=n.seed,s.set(n.id,t.id),c.add.push(t)}for(let e of c.add.filter(e=>e.k===`R8`))if(![e,e.b].every(e=>c.add.some(t=>t.k===`T8`&&b(t,e)<8)))throw Error(`blocked`);return c.cuts=t.cuts.map(e=>{let[t,n]=e.split(`/`);return I(s.get(+t),s.get(+n))}),c}function we(e,t=e.bounds){let[n,r,i,a]=t,o=i-n,s=a-r,c=0;for(let t=0;t<64;t++)for(let i=0;i<64;i++)j(x(n+(t+.5)*o/64,r+(i+.5)*s/64),O(e))||c++;return{fraction:c/4096,area:o*s/1e6}}function Te(e,t,n){if(e.items.length>400)return null;let r=ce({...e,cuts:[...e.cuts,n]}),i=0,a=new Set;for(let e of r.values())for(let t of e)a.add(t.to.id);let o=new Set;for(let[e,n]of t.net){n.length&&!r.has(e)&&i++;for(let e of n)a.has(e.to.id)||o.add(e.to.id)}return i+=o.size}function Ee(e,t,n,r){let i=(t.trips.get(n.id)||[])[r];if(!i)return;let a=[],o=0,s=0,c=new Map(e.items.map(e=>[e.id,e]));for(let e of i.r.edges){let n=c.get(e.id);if(n?.b){s+=e.l,a.push({...n,...S(n,n.b,e.from),b:S(n,n.b,e.to)});for(let n of t.lanes.get(e.id)||[])Math.max(e.from,e.to)>n.from&&Math.min(e.from,e.to)<n.to&&(o=Math.max(o,n.pressure))}}return{parts:a,peak:o,length:s,to:i.r.to}}function et(e,t,n){let r=b(e,t);return r.toFixed(1)+` m　`+u.filter(e=>e.width&&e.width<=r&&e.id<4).map(e=>n?e.name:[`Walk`,`Hover`,`Road`,`Express`][e.id]).join(` / `)}function tt(e,t,n){let r=ne({...n,...e,b:t},L(n));if(!r)return!1;let i=T(t);return T(n)>e.h+(i-e.h)*(i>e.h?r[0]:r[1])}function nt(e,t){let n={},r=0,i=0;for(let e of t.add)e.k!==`R8`&&(n[e.k]=(n[e.k]||0)+(e.mm||1));for(let[t,a]of Object.entries(n)){let n=Math.max(0,a-(e.stock[t]||0));t[0]===`R`?r+=Math.ceil(n/1e3):i+=n}return{len:r,n:i}}function rt(e,t,n){return[...t.around(n)].filter(t=>n.id!==t.id&&se(n,t,O(e))&&!e.cuts.includes(I(n.id,t.id)))}function it(e,t,n){let r=rt(e,t,n),i=r.filter(e=>e.k===`R1`),a=new Map,o=r.filter(e=>e.k===`R`+n.k[1]&&e.b).map(e=>({track:e,t:te(n,e),m:0})),s=new Map;for(;o.length;){o.sort((e,t)=>t.m-e.m);let{track:r,t:i,m:c}=o.pop(),l=r.id+`@`+i;if((s.get(l)??1/0)<=c)continue;s.set(l,c);let u=rt(e,t,r).filter(e=>e!==n&&(e.k===n.k||e.k===r.k)).map(t=>({item:t,link:se(r,t,O(e))})).sort((e,t)=>Math.abs(e.link[0]-i)-Math.abs(t.link[0]-i));for(let e of[-1,1])for(let{item:t,link:n}of u){if((n[0]-i)*e<0)continue;let s=c+Math.abs(n[0]-i)*b(r,r.b);if(t.b)o.push({track:t,t:n[1],m:s});else{s<(a.get(t.id)?.distance??1/0)&&a.set(t.id,{item:t,distance:Math.round(s)});break}}}return{walk:i,neighbors:[...a.values()]}}function at(e,t){let n=new Set;if(e.lv.local)for(let e of t.trips.values())for(let{r:t}of e)ot(t)&&n.add(t.to.id);return n}function ot(e){return e.to.k[0]===`C`&&+e.to.k[1]<=2&&e.edges.every(e=>e.k===0)&&e.edges.reduce((e,t)=>e+t.l,0)<=300}function st(e){let t=e.items.find(e=>e.k===`R1`&&e.b);return t?.b?[t,t.b].some(t=>{for(let n=1;n<=200;n++)if(j(x(t.x+Math.sign(t.x)*n*2.5,t.z),O(e)))return!1;return!0}):!1}function ct(e){return e.journal??={notes:{},built:{},places:[],skyline:{}}}function lt(e,t){let n=ct(e),r=new Set(t.remove.map(e=>e.id));for(let i of t.add)r.has(i.id)||!i.b&&n.built[i.id]==null&&(n.built[i.id]=Math.round(e.age*3600));if(n.bridge||!t.add.some(e=>e.layer===1)&&!t.cuts.length)return;let i=[...new Set([...t.add,...e.items].filter(e=>e.b&&e.layer===1))],a=O(e),o=new Set(e.cuts),s=[];for(let e of i)for(let t of[e,e.b])j(t,a)||s.push({i:e,at:t,m:0,start:t});let c=new Set;for(let t=0;t<s.length;t++){let{i:r,at:l,m:u,start:d}=s[t],f=r.id+`@`+(l===r);if(c.has(f))continue;c.add(f);let p=l===r?r.b:r,m=b(l,p),h=Math.ceil(m/2.5),g=u;for(let e=0;e<h;e++)j(S(l,p,(e+.5)/h),a)===1&&(g+=m/h);if(!j(p,a)&&b(d,p)>2.5&&g>0){n.bridge={m:Math.round(g),pop:Math.floor(Ct(e))};return}for(let e of i){if(e===r||o.has(I(r.id,e.id)))continue;let t=b(p,e)<.01?e:b(p,e.b)<.01?e.b:void 0;t&&se(r,e,a)&&s.push({i:e,at:t,m:g,start:d})}}}function ut(e){let t=Array(96).fill(0);for(let n of e.items){if(n.b)continue;let r=C(n)[0],i=t=>Math.floor((t-e.bounds[0])/(e.bounds[2]-e.bounds[0])*96);for(let e=Math.max(0,i(n.x-r/2));e<=Math.min(95,i(n.x+r/2));e++)t[e]=Math.max(t[e],Math.round(T(n)))}return t}function dt(e,t){let n=e.items.filter(t=>t.k[0]===`H`&&e.pop[t.id]>=1).sort((e,t)=>Math.hypot(t.x,t.z)-Math.hypot(e.x,e.z));for(let r of n.slice(0,1)){let[n,i]=C(r);for(let a of[1,-1])for(let o of[x(r.x,r.z+a*(i/2+2)),x(r.x+a*(n/2+2),r.z)])if(!(o.x<e.bounds[0]||o.z<e.bounds[1]||o.x>e.bounds[2]||o.z>e.bounds[3]||j(o,O(e)))&&![...t.around({...r,...o})].some(e=>!e.b&&F(o,e)<.01))return{...o,h:1.7,pitch:9,yaw:Math.atan2(r.x-o.x,o.z-r.z)*180/Math.PI,fov:68}}}function ft(e){let t=Array(7).fill(0);for(let n of e.items)`HWC`.includes(n.k[0])&&t[n.k[1]-1]++;let n=Math.max(...t);return n?`S`+(t.indexOf(n)+1):`—`}function pt(e){let t=document.createElement(`canvas`);return t.width=512,t.height=Math.round(512*e.height/e.width),t.getContext(`2d`).drawImage(e,0,0,t.width,t.height),t.toDataURL(`image/jpeg`,.78)}function mt(e,t){if(!t.b)return``;let n=b(t,t.b);if(t.k===`R8`)return(n/1e3).toFixed(2)+` km`;if((t.mm??0)/1e3-n<.5)return Math.round(n)+` m`;let r=Math.ceil(n/2.5),i=0,a=0;for(let o=0;o<r;o++){let s=j(S(t,t.b,(o+.5)/r),O(e));s===1&&(i+=n/r),s===2&&(a+=n/r)}return[Math.round(n-i-a)+`m`,i?`≈`+Math.round(i)+`m ×2`:``,a?`▲`+Math.round(a)+`m ×3`:``].filter(Boolean).join(` + `)}function ht(t,n){return 1+(t.lv[n]||0)*(e.skills.find(e=>e.id===n)?.gain??e.special.gain)}var gt=t=>e.factor*t/(1+t/e.knee)**e.alpha,_t=t=>e.fillHours/ht(t,`settle`);function vt(e){return!!e.epoch&&e.epoch.routing!==4}function yt(e,t){return vt(e)?_t(e)/8:(e.items.length>=2048?25:e.items.length>=256?15:e.items.length>16?10:1)*2**Math.max(0,1+Math.floor((t-240)/24))/3600}function bt(e,t,r){let i=e.pop[t.id]||0;if(!r)return i;let a=f(e,t.k);if(vt(e))return a-(a-i)*Math.exp(-r/_t(e));let o=(a-i)*2**(-r*3600*ht(e,`settle`)/n[t.k[1]-1]);return o<.5?a:a-o}function xt(e,t){let n=t*ht(e,`yield`);return vt(e)?gt(n):n*3600}function St(t,n,r=0,i,a,c,l=1/0){let d=vt(t),p=0,m=new Map,h=new Map,g=new Map,v=[],y=new Map,b=ht(t,`turn`),x=ht(t,`speed`),S=ht(t,`capacity`),C=e=>S*(e>=4&&e<=6?1+(t.lv.train||0)*.1:1),w=(e,n)=>e===n?0:u[e].wait/(n<0?1:1+(t.lv.relay||0)*.1),T=e=>e.edges.some(e=>e.k===4),E=!1;for(let[a,s]of n){let n=_(a.k),c=bt(t,a,r);!d&&s.length&&(p+=c),i?.set(a.id,d||!s.length?0:c*o);for(let r of[!0,!1]){let i=s.filter(e=>e.to.k[0]===`W`===r),o=c*n.out*(r?e.work:e.shop);if(!(!i.length||o<=0)){for(let{to:e}of i)if(!y.has(e)){let n=_(e.k);y.set(e,f(t,e.k)*b/(r?n.workHours:n.shopHours))}i.length>1&&(E=!0),v.push({options:i,a:o,h:a,r:i[0],w:r})}}}let D=[],O=new Map,k=E?5:1;function A(e){let t=0,n=1,r=-1;for(let i of e.edges){let e=u[i.k],a=(O.get(le(i))||0)/(e.cap*C(i.k));t+=((e.kph?i.l/1e3/e.kph/x:0)+w(i.k,r))*(1+.6*a**3),n=Math.max(n,a),r=i.k}return(1+t)**2*n}let j=new Map(y);for(let e=0;e<k;e++){if(e){for(let[t,n]of g)O.set(t,e===1?n:((O.get(t)||0)+n)/2);g.clear();for(let[e,t]of j)y.set(e,t);D=[]}let t=l/2,n=v.map(e=>({...e}));for(let e=0;n.length&&e<16;e++){let e=new Map,r=[];for(let i of n){let n=i.options.filter(e=>y.get(e.to)>1e-8&&(t>1e-8||!T(e)));if(!n.length)continue;let a=new Set,o=[];for(let e of n)(a.size!==4||a.has(e.to))&&(a.add(e.to),o.push(e));let s=o.map(e=>_(e.to.k).appeal/A(e)/o.filter(t=>t.to===e.to).length),c=s.reduce((e,t)=>e+t,0);o.forEach((t,n)=>{let a=i.a*s[n]/c;r.push({q:i,b:{h:i.h,w:i.w,r:t,a}}),e.set(t.to,(e.get(t.to)||0)+a)})}if(!r.length)break;for(let{b:t}of r)t.a*=Math.min(1,y.get(t.r.to)/e.get(t.r.to));if(Number.isFinite(t)){let n=r.reduce((e,{b:t})=>e+(T(t.r)?t.a:0),0);if(n>t)for(let{b:e}of r)T(e.r)&&(e.a*=t/n);t=Math.max(0,t-n),e.clear();for(let{b:t}of r)e.set(t.r.to,(e.get(t.r.to)||0)+t.a)}for(let{q:e,b:t}of r){e.a-=t.a,D.push(t);for(let e of t.r.edges){let n=le(e);g.set(n,(g.get(n)||0)+t.a)}}for(let[t,n]of e)y.set(t,Math.max(0,y.get(t)-n));n=n.filter(e=>e.a>1e-8)}}let M=0;for(let n of[!0,!1])for(let{h:o,r:l,w:p,a:v}of D){if(p!==n)continue;let y=0,S=0,T=-1;for(let e of l.edges){let t=u[e.k],n=g.get(le(e))/(C(e.k)*t.cap);if(y=Math.max(y,n),S+=((t.kph?e.l/1e3/t.kph/x:0)+w(e.k,T))*(1+.6*n**3),T=e.k,a){let t=a.get(e.id)??[],r=Math.min(e.from,e.to),i=Math.max(e.from,e.to);t.some(e=>e.from===r&&e.to===i)||t.push({from:r,to:i,pressure:n}),a.set(e.id,t)}m.set(e.id,Math.max(m.get(e.id)||0,Math.min(1,n)))}let E=_(o.k),D=_(l.to.k),O=v/Math.max(1,y)/(1+2*S*.23*E.out);if(p){let n=bt(t,o,r);h.set(o,(h.get(o)||0)+O/(n*e.work*E.out))}else O*=e.baseShop+(1-e.baseShop)*(h.get(o)||0);let k=O*(p?D.jobG*ht(t,`work`):D.shopG*ht(t,`shop`))*(ht(t,`S`+o.k[1])+ht(t,`S`+l.to.k[1]))/2;if(c&&O>0){let e=c.get(o.id)||[],t=e.find(e=>e.r===l);t?t.n+=O:e.push({r:l,n:O}),c.set(o.id,e)}let A=1+(!p&&h.get(o)?(t.lv.link||0)*.02:0)+(!p&&ot(l)?(t.lv.local||0)*.03:0)+(p&&+o.k[1]<=3&&+l.to.k[1]>=5?(t.lv.duet||0)*.03:0);M+=k*A,i&&i.set(o.id,(i.get(o.id)||0)+k*A*(d?1:s)),m.set(l.to.id,(m.get(l.to.id)||0)+O*(p?D.workHours:D.shopHours)/(f(t,l.to.k)*b))}let N=d?M:p*o+M*s;return{rate:xt(t,N),flow:m,gross:M,production:N}}function Ct(e){return Object.values(e.pop).reduce((e,t)=>e+t,0)}function wt(e){let t=e.items.filter(e=>e.k[0]===`H`),n={...e.pop};e.pop={};for(let r of t)e.pop[r.id]=n[r.id]||0,delete n[r.id];e.waiting+=Object.values(n).reduce((e,t)=>e+t,0);for(let n of t){let t=Math.min(e.waiting,f(e,n.k)-e.pop[n.id]);e.waiting-=t,e.pop[n.id]+=t}}var Tt=class{c;net;index;rate=0;flow=new Map;lanes=new Map;trips=new Map;contributions=new Map;stationary=!1;vacancies=[];growing=new Map;fixedProduction=0;rewardNotice=0;award(){let e=this.c;e.peak=Math.max(e.peak,Math.floor(Ct(e)));let t=0;for(let[n,r]of a){if(n>e.peak)break;n<=(e.rewardedThrough??0)||(t+=r,e.rewardedThrough=n)}t&&(e.cash=String(BigInt(e.cash)+BigInt(t)),this.rewardNotice+=t)}constructor(e){this.c=e,this.index=new ue(e),this.net=this.index.routes,this.refresh(!1)}refresh(e=!0,t){let n=this.c;if(!e&&this.stationary)return;if(e){if(delete n.epoch,t&&this.stationary){for(let e of t.remove)e.k[0]===`H`&&(n.waiting+=n.pop[e.id],delete n.pop[e.id]);for(let e of t.add)if(e.k[0]===`H`){let t=Math.min(n.waiting,f(n,e.k));n.waiting-=t,n.pop[e.id]=t}}else wt(n);if(t&&n.arrivals)for(let e of t.add)e.k[0]===`H`&&!t.remove.some(t=>t.id===e.id)&&(n.arrivals[e.k]||0)>(n.stock[e.k]||0)&&(n.arrivals[e.k]--,n.pop[e.id]=Math.min(f(n,e.k),n.pop[e.id]+Math.ceil(_(e.k).seats*(n.lv[`I`+e.k[1]]||0)/20)))}let r=e&&t?this.index.patch(n,t,this.vacancies):void 0,i;if(e&&!t&&(this.index=new ue(n)),this.net=this.index.routes,r){for(let e of r.seen)this.flow.delete(e.id),this.lanes.delete(e.id),this.trips.delete(e.id),this.contributions.delete(e.id);let e=St(n,r.patch,0,this.contributions,this.lanes,this.trips);for(let[t,n]of e.flow)this.flow.set(t,n);let t=0;for(let e of n.items)e.k[0]===`H`&&(t+=this.contributions.get(e.id)||0);i=xt(n,t)}else{this.contributions.clear(),this.lanes.clear(),this.trips.clear();let e=St(n,this.net,0,this.contributions,this.lanes,this.trips);this.flow=e.flow,i=e.rate}for(let e of this.trips.values())e.sort((e,t)=>t.n-e.n);if(this.vacancies=n.items.filter(e=>e.k[0]===`H`&&n.pop[e.id]<f(n,e.k)),this.stationary=this.vacancies.length===0,this.growing.clear(),this.fixedProduction=0,!this.stationary){let e=this.index.connected(this.vacancies);for(let[t,n]of this.net)e.has(t)?this.growing.set(t,n):this.fixedProduction+=this.contributions.get(t.id)||0}this.award(),n.epoch||={routing:4,offset:0,left:i,right:this.future(i,0)};let a=n.epoch;this.rate=a.left+(a.right-a.left)*(a.offset%1),n.high=Math.max(n.high,this.rate)}future(e,t){if(!this.growing.size)return e;let n=St(this.c,this.growing,yt(this.c,t));return xt(this.c,n.production+this.fixedProduction)}tick(e){let t=this.c,n=Math.max(0,e-t.last)/36e5;t.last=Math.max(t.last,e);let r=vt(t);t.play&&n&&this.accrue(n,e),r&&(delete t.epoch,this.stationary=!1,this.refresh(!1))}accrue(e,t){let n=this.c,r=n.epoch,i=vt(n)?128:432,a=e,o=0;n.age+=e;let s=this.vacancies;function c(e){for(let t of s)n.pop[t.id]=bt(n,t,e)}for(;a>0&&r.offset<i&&r.left!==r.right;){let e=Math.floor(r.offset)+1,t=yt(n,e-1),s=Math.min(a,(e-r.offset)*t),l=r.left+(r.right-r.left)*(r.offset%1);r.offset=s===a?Math.min(e,r.offset+s/t):e,this.rate=r.left+(r.right-r.left)*(r.offset-e+1),o+=s*(l+this.rate)/2,a-=s,c(s),r.offset===e&&(r.left=r.right,r.right=r.offset>=i?r.left:this.future(r.left,e))}a>0&&(o+=a*this.rate,c(a));let l=Math.floor(o),u=n.frac+(o-l),d=BigInt(l)+BigInt(Math.floor(u));n.frac=u%1,n.cash=String(BigInt(n.cash)+d),n.earned=String(BigInt(n.earned)+d),n.high=Math.max(n.high,this.rate),this.award();for(let e of[1e4,1e6,1e8])n.peak>=e&&!n.milestones[e]&&(n.milestones[e]=t,ct(n).skyline[e]=ut(n))}};function Et(e){let t=M(`Meridian`,13,e);t.cash=`700000000`;let n=be();for(let e of[-800,800]){n.add.push(ye(t,`T5`,x(e,700))),n.add.push(ye(t,`R4`,x(e-370,700),0,x(e+370,700)));for(let r of[-1,1])for(let i of[-1,1]){let a=e<0?`H7`:r===1?`W7`:`C7`,o=ye(t,a,x(e+i*165,700+r*167.5));e<0&&(t.pop[o.id]=_(a).seats),n.add.push(o)}}return n.add.push(ye(t,`R5`,x(-800,700),0,x(-800,375)),ye(t,`R5`,x(-800,375),0,x(800,375)),ye(t,`R5`,x(800,375),0,x(800,700))),xe(t,n,!0),t.cam={...t.cam,x:0,z:600,pitch:78,h:1440,yaw:0},t.views.unshift({name:`Meridian`,time:e,x:-760,z:732,h:6,yaw:-50,pitch:0,fov:70}),t}function en(e){let t=e.c.items.filter(e=>e.k===`T5`),n=u[4].cap*(1+.1*(e.c.lv.train||0)),r={...e.c,items:e.c.items.filter(e=>e.k!==`R5`)},i=ye(r,`R4`,x(-430,700),0,x(430,700));r.items.push(i);let a=ce(r),o=new Map([...e.net].map(([e,t])=>[e,[...t,...(a.get(e)||[]).filter(e=>e.edges.some(e=>e.id===i.id))]]));function s(t){let n=new Map,r=new Map,{rate:a}=St(e.c,o,0,void 0,r,n,t),s=0,c=0;for(let e of n.values())for(let{r:t,n}of e)t.edges.some(e=>e.k===4)?s+=n*2:t.edges.some(e=>e.id===i.id)&&(c+=n*2);return{flow:s,viaRoad:c,rate:a,pressure:Math.max(0,...(r.get(i.id)||[]).map(e=>e.pressure))}}let c=s(1/0),l=s(n);return{stops:t.length,throughput:c.flow,limit:n,served:l.flow,open:c,capped:l}}var tn={H1:[[[0,0,22,15,1]],[[-12,-11,21,14,1],[7,-9,9,10,.49]],[[-11,5,14,17,1],[11,5,14,17,.8]]],W1:[[[2,0,26,16,1]],[[-9,-7,20,17,1],[11,-12,9,12,.62]],[[-12,3,15,25,1],[5,-5,18,9,.53]]],C1:[[[0,4,26,12,.8]],[[-11,-6,21,21,1]],[[-10,0,14,15,.85],[10,0,14,15,.85]]],H2:[[[0,-16,41,18,1],[0,16,41,18,.78]],[[-14,-24,28,17,.72],[10,0,31,16,1],[-7,26,30,18,.86]],[[0,-26,52,15,1],[-19,3,14,39,.7],[19,3,14,39,.7]]],W2:[[[1,-12,42,26,1],[-12,17,22,18,.56]],[[-17,5,19,45,1],[17,5,19,45,.86]],[[-10,0,31,53,.48],[16,-13,14,23,1]]],C2:[[[0,25,53,18,1],[0,0,36,18,.64]],[[-6,-19,45,19,1],[-19,10,17,32,.61]],[[-15,-4,20,56,1],[14,10,20,34,.75]]],H3:[[[0,-25,58,20,1],[0,0,66,20,.68],[0,25,76,20,.4]],[[-23,-11,29,40,1],[21,10,31,38,.72]],[[0,-33,70,17,1],[-27,2,20,44,.65],[27,2,20,44,.64],[0,34,33,14,.32]]],W3:[[[0,-5,66,25,1],[-12,23,36,17,.38]],[[0,0,38,53,1],[-35,0,18,42,.33],[35,0,18,42,.33]],[[-23,-8,27,49,1],[23,8,27,49,.84]]],C3:[[[0,0,74,54,1]],[[-27,0,31,40,.72],[27,0,31,40,1]],[[0,-26,66,22,1],[0,0,78,20,.67],[0,26,85,20,.37]]]};function nn(e){return Math.floor(w(e.seed+73)*3)}function rn(e,t){for(;nn(e)!==t;)e.seed++}function an(e,t,n,r,i,a,o,s,c,l,u=0){let d=`HWC`.indexOf(t.k[0]),f=Number(t.k[1]),p=nn(t),m=tn[t.k][p],h=t.r*Math.PI/2,g=Math.cos(h),_=Math.sin(h),v=T(t),y=0xdbe3e8,b=8689577,x=4279900,S=2176844,C=(w(t.seed+30)-.5)*f*3,E=(w(t.seed+67)-.5)*f*3;function D(n,r,a,o,s,c,l,u=0,d=0,f=0){n+=C,r+=E,e.box(t.x+n*g-r*_,a,t.z+n*_+r*g,o,c,s,i?l===y?8554119:l===S?3422530:5658974:l,h+f,u,i?0:d)}function O(e,t,n,r,i,a,o,s){D((e+n)/2,(t+r)/2,a,Math.hypot(n-e,r-t),i,o,s,0,0,Math.atan2(r-t,n-e))}for(let e of o){let i=(e.x-t.x)*g+(e.z-t.z)*_-C,a=(e.z-t.z)*g-(e.x-t.x)*_-E,o=1/0,s=0,c=0;for(let[e,t,n,r]of m)for(let[l,u]of[[e,t+r/2],[e,t-r/2],[e+n/2,t],[e-n/2,t]]){let e=Math.hypot(l-i,u-a);e<o&&(o=e,s=l,c=u)}if(r&&n&&l){let n={x:t.x+(s+C)*g-(c+E)*_,z:t.z+(s+C)*_+(c+E)*g};l.some(e=>Math.hypot(e.door.x-n.x,e.door.z-n.z)<1)||l.push({door:n,street:e,angle:Math.atan2(e.z-n.z,e.x-n.x),seed:t.seed})}if(O(i,a,s,c,3.6,.03,.07,9675439),n&&O(i,a,s,c,.23,.105,.014,0xa5c9cb),d===1&&n){let e=Math.atan2(c-a,s-i);for(let t of[-1,1]){let n=t*Math.sin(e),r=-t*Math.cos(e);O(i+n,a+r,s+n,c+r,.16,.109,.008,4543331)}}}for(let[e,[i,o,l,h,g]]of m.entries()){let m=v*g,_=d===2?Math.min(l,h)*.32:d===1?.78:Math.min(l,h)*.16,C=d===2&&p===1&&f===1,w=C?-1:_;if(D(i,o,0,l+3.3,h+3.3,.12,x,_+.8),D(i,o,.12,l+1.2,h+1.2,.78,b,w),D(i,o,.9,l,h,m-1,S,w,r),n&&u&&D(i,o+Math.sign(u)*(h*.5+.05),.71,l*.7,.1,.43,b,0,-Math.abs(u)*.1),D(i,o,m-.3,l+1.2,h+1.2,.68,y,w),D(i,o,m+.38,l-1.2,h-1.2,.16,0xb1bec9,w),d===0){D(i+1,o,m+.54,l*.43,h*.43,.48,x,1);for(let e of[-1,1])D(i+1+e*l*.1,o,m+1.02,l*.175,h*.37,.12,4349558,.35)}else if(d===1){D(i,o,m+.54,l*.56,h*.63,.4,x,.32);for(let e=-2;e<=2;e++)D(i+e*l*.1,o,m+.94,l*.064,h*.55,.59,b,.25)}else D(i,o,m+.54,l*.69,h*.72,.7,b,-1),D(i,o,m+1.24,l*.57,h*.6,.55,4350586,-1),D(i,o,m+1.79,l*.4,h*.44,.18,9679809,-1);!e&&s&&D(i-l*.3,o,m+.54,l*.25,h*.5,1+Math.ceil(s/3),y,.62);for(let e of[-1,1])if(C)D(i,o+e*h*.5,m-.15,2,.3,.37,a,0,-.4);else for(let t of[-1,1])D(i+t*(l/2-_-.1),o+e*(h/2-.14),m-.26,Math.max(.8,_*.95),.31,.42,a,0,-.6,-t*e*Math.PI/4);if(n){for(let e=1;e<Math.round(m/3.8);e++)D(i,o,e*m/Math.round(m/3.8),l+.4,h+.4,d===1?.18:.5,y,w);for(let e of[-1,1]){for(let t=-1;t<=1;t+=2)D(i+t*(l/2-_-.45),o+e*h*.5,.82,.64,.62,m-.9,y,.11),D(i+e*l*.5,o+t*(h/2-_-.5),.82,.7,.73,m-.9,b);if(d===1)for(let t=-2;t<=2;t++)D(i+t*l*.14,o+e*h*.5,1,.38,.63,m-.86,b);let t=o+e*h/2;D(i,t,.1,4.4,3,.28,b,.26);for(let n of[-1,1])D(i+n*2,t+e*1,.38,.07,.07,.98,b),D(i+n*2,t+e*.7,1.36,.09,1.2,.07,y);D(i,t,.32,3.9,1.7,2.86,y,.35),D(i,t+e*.9,.35,2.7,.22,2.46,x),D(i,t+e*1.02,.36,2,.08,2.26,S),D(i,t+e*1.1,.4,.09,.04,2.2,b),D(i,t+e*1.35,3.16,d===2?l*.79:5.1,d===2?4.4:2.9,.29,y,.21),D(i,t+e*1.15,2.91,d===2&&c?3.1:1.15,.17,.14,a,0,r?-.52:0);for(let e of[-1,1])D(i+e*l/2,o,.2,1.6,3,2.82,b,.16);r&&D(i,t+e*2,.12,3.4,2,.03,0x9cafa8,.6,-.13)}if(t.id<=4&&e===0){let e=[``,`010110010010111`,`111001111100111`,`111001111001111`,`101101111001001`][t.id];for(let t of[-1,1]){D(i-1.48*t,o+t*(h*.5+.91),1.72,.7,.14,1.03,x);for(let n=0;n<e.length;n++)e[n]===`1`&&D(i-1.48*t+(n%3-1)*t*.16,o+t*(h*.5+1),2.47-Math.floor(n/3)*.16,.14,.05,.15,y)}}t.seed%5==0&&D(i+l*.26,o-h*.5-.05,m-2.1,l*.13,.09,1.3,0xb5c6ce)}}for(let e=1;e<m.length;e++){let[t,n,,,r]=m[e-1],[i,a,,,o]=m[e],s=d===1&&f>=2&&p===f-1?v*Math.min(r,o)*.61:.1;O(t,n,i,a,4,s,2.74,x),O(t,n,i,a,4.4,s+2.74,.3,y)}}function on(e,t){let n=N(`Arcadia`,7,e);n.cash=`1200000000`;let r=[],i=(e,t,i,a)=>r.push(ye(n,e,x(t,i),0,x(a,i)));n.views=[];for(let a=1;a<=3;a++){let o=490+a*230;i(`R1`,-635,o,635);for(let i=0;i<3;i++){for(let e=0;e<3;e++){let t=`HWC`[i]+a,s=ye(n,t,x((i-1)*420+(e-1)*132,o-_(t).depth/2-Math.ceil(u[0].width/5)*2.5));rn(s,e),i||(n.pop[s.id]=_(t).seats),r.push(s)}n.views.push({name:`S`+a+` `+(t?[`住宅`,`職場`,`商業`]:[`Homes`,`Work`,`Shops`])[i],x:(i-1)*420,z:o+74,h:13+a*10,pitch:-10,yaw:0,fov:84,time:e})}}for(let e=0;e<7;e++){let t=380-e*63;if(i(`R`+(e+1),780,t,1520),e>=4)for(let i of[800,1500])r.push(ye(n,`T`+(e+1),x(i,t)))}r.push(ye(n,`T8`,x(1500,-95)));for(let[e,t]of[840,1020,1290].entries()){let i=[`H1`,`H3`,`H7`][e],a=ye(n,i,x(t,380+_(i).depth/2+Math.ceil(u[0].width/5)*2.5));n.pop[a.id]=_(i).seats,r.push(a)}return n.views.unshift({name:t?`道幅と住宅`:`Road scale`,x:1560,z:423,h:21,pitch:0,yaw:-73,fov:70,time:e}),xe(n,{...be(),add:r},!0),n.cam={...n.cam,x:0,z:900,pitch:62,yaw:0,h:760},n}var sn=1e3,cn=1001,ln=1002,un=1003,dn=1004,fn=1005,pn=1006,mn=1007,hn=1008,gn=1009,_n=1010,vn=1011,yn=1012,bn=1013,xn=1014,Sn=1015,Cn=1016,wn=1017,Tn=1018,En=1020,er=35902,tr=35899,nr=1021,rr=1022,ir=1023,ar=1026,or=1027,sr=1028,cr=1029,lr=1030,ur=1031,dr=1033,fr=33776,pr=33777,mr=33778,hr=33779,gr=35840,_r=35841,vr=35842,yr=35843,br=36196,xr=37492,Sr=37496,Cr=37488,wr=37489,Tr=37490,Er=37491,ei=37808,ti=37809,ni=37810,ri=37811,ii=37812,ai=37813,oi=37814,si=37815,ci=37816,li=37817,ui=37818,di=37819,fi=37820,pi=37821,mi=36492,hi=36494,gi=36495,_i=36283,vi=36284,yi=36285,bi=36286,xi=2300,Si=2301,Ci=2302,wi=2303,Ti=2400,Ei=2401,ea=2402,ta=3200,na=`srgb`,ra=`srgb-linear`,ia=`linear`,aa=`srgb`,oa=7680,sa=35044,ca=2e3;function la(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ua(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function da(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fa(){let e=da(`canvas`);return e.style.display=`block`,e}var pa={};function ma(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ha(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function ga(...e){e=ha(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=ha(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _a(...e){let t=e.join(` `);t in pa||(pa[t]=!0,ga(...e))}function va(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ya={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ba=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xa=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Sa=Math.PI/180,Ca=180/Math.PI;function wa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xa[e&255]+xa[e>>8&255]+xa[e>>16&255]+xa[e>>24&255]+`-`+xa[t&255]+xa[t>>8&255]+`-`+xa[t>>16&15|64]+xa[t>>24&255]+`-`+xa[n&63|128]+xa[n>>8&255]+`-`+xa[n>>16&255]+xa[n>>24&255]+xa[r&255]+xa[r>>8&255]+xa[r>>16&255]+xa[r>>24&255]).toLowerCase()}function Ta(e,t,n){return Math.max(t,Math.min(n,e))}function Ea(e,t){return(e%t+t)%t}function eo(e,t,n){return(1-n)*e+n*t}function to(e){return 2**Math.floor(Math.log2(e))}function no(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ro(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=no(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function io(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=no(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ao=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ta(this.x,e.x,t.x),this.y=Ta(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ta(this.x,e,t),this.y=Ta(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ta(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ta(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:ga(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ta(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(co.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(co.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ta(this.x,e.x,t.x),this.y=Ta(this.y,e.y,t.y),this.z=Ta(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ta(this.x,e,t),this.y=Ta(this.y,e,t),this.z=Ta(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ta(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return so.copy(this).projectOnVector(e),this.sub(so)}reflect(e){return this.sub(so.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ta(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},so=new H,co=new oo,lo=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _a(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(uo.makeScale(e,t)),this}rotate(e){return _a(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return _a(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uo=new lo,fo=new lo().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),po=new lo().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mo=function(){let e={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ho(e.r),e.g=ho(e.g),e.b=ho(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=go(e.r),e.g=go(e.g),e.b=go(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ia:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ra]:{primaries:t,whitePoint:r,transfer:ia,toXYZ:fo,fromXYZ:po,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:na},outputColorSpaceConfig:{drawingBufferColorSpace:na}},[na]:{primaries:t,whitePoint:r,transfer:aa,toXYZ:fo,fromXYZ:po,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:na}}}),e}();function ho(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function go(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _o,vo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_o===void 0&&(_o=da(`canvas`)),_o.width=e.width,_o.height=e.height;let t=_o.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_o}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=da(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ho(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ho(t[e]/255)*255):t[e]=ho(t[e]);return{data:t,width:e.width,height:e.height}}return ga(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yo=0,bo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=wa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xo(r[t].image)):e.push(xo(r[t]))}else e=xo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ga(`Texture: Unable to serialize Texture.`),{})}var So=0,Co=new H,wo=class e extends ba{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cn,i=cn,a=pn,o=hn,s=ir,c=gn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=wa(),this.name=``,this.source=new bo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new ao(0,0),this.repeat=new ao(1,1),this.center=new ao(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lo,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ga(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ga(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sn:e.x-=Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case ln:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case sn:e.y-=Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case ln:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wo.DEFAULT_IMAGE=null,wo.DEFAULT_MAPPING=300,wo.DEFAULT_ANISOTROPY=1;var To=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ta(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ta(this.x,e.x,t.x),this.y=Ta(this.y,e.y,t.y),this.z=Ta(this.z,e.z,t.z),this.w=Ta(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ta(this.x,e,t),this.y=Ta(this.y,e,t),this.z=Ta(this.z,e,t),this.w=Ta(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ta(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends ba{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new To(0,0,e,t),this.scissorTest=!1,this.viewport=new To(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wo({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},es=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ts=class extends wo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ns=class extends wo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rs=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/is.setFromMatrixColumn(e,0).length(),i=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(os,e,ss)}lookAt(e,t,n){let r=this.elements;return us.subVectors(e,t),us.lengthSq()===0&&(us.z=1),us.normalize(),cs.crossVectors(n,us),cs.lengthSq()===0&&(Math.abs(n.z)===1?us.x+=1e-4:us.z+=1e-4,us.normalize(),cs.crossVectors(n,us)),cs.normalize(),ls.crossVectors(us,cs),r[0]=cs.x,r[4]=ls.x,r[8]=us.x,r[1]=cs.y,r[5]=ls.y,r[9]=us.y,r[2]=cs.z,r[6]=ls.z,r[10]=us.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=is.set(r[0],r[1],r[2]).length(),o=is.set(r[4],r[5],r[6]).length(),s=is.set(r[8],r[9],r[10]).length();i<0&&(a=-a),as.copy(this);let c=1/a,l=1/o,u=1/s;return as.elements[0]*=c,as.elements[1]*=c,as.elements[2]*=c,as.elements[4]*=l,as.elements[5]*=l,as.elements[6]*=l,as.elements[8]*=u,as.elements[9]*=u,as.elements[10]*=u,t.setFromRotationMatrix(as),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ca,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ca,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new H,as=new rs,os=new H(0,0,0),ss=new H(1,1,1),cs=new H,ls=new H,us=new H,ds=new rs,fs=new oo,ps=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ta(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ta(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ta(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ta(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ta(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ta(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ga(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ds.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ds,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fs.setFromEuler(this),this.setFromQuaternion(fs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ps.DEFAULT_ORDER=`XYZ`;var ms=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hs=0,gs=new H,_s=new oo,vs=new rs,ys=new H,bs=new H,xs=new H,Ss=new oo,Cs=new H(1,0,0),ws=new H(0,1,0),Ts=new H(0,0,1),Es={type:`added`},ec={type:`removed`},tc={type:`childadded`,child:null},nc={type:`childremoved`,child:null},rc=!0,ic=!0,ac=class e extends ba{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hs++}),this.uuid=wa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ps,r=new oo,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rs},normalMatrix:{value:new lo}}),this.matrix=new rs,this.matrixWorld=new rs,this.matrixAutoUpdate=rc,this.matrixWorldAutoUpdate=ic,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Cs,e)}rotateY(e){return this.rotateOnAxis(ws,e)}rotateZ(e){return this.rotateOnAxis(Ts,e)}translateOnAxis(e,t){return gs.copy(e).applyQuaternion(this.quaternion),this.position.add(gs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cs,e)}translateY(e){return this.translateOnAxis(ws,e)}translateZ(e){return this.translateOnAxis(Ts,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ys.copy(e):ys.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(bs,ys,this.up):vs.lookAt(ys,bs,this.up),this.quaternion.setFromRotationMatrix(vs),r&&(vs.extractRotation(r.matrixWorld),_s.setFromRotationMatrix(vs),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Es),tc.child=e,this.dispatchEvent(tc),tc.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ec),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Es),tc.child=e,this.dispatchEvent(tc),tc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,xs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Ss,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _a(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_a(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _a(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_a(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ic=e}};ac.DEFAULT_UP=new H(0,1,0);var oc=class extends ac{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sc={type:`move`},cc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},uc={h:0,s:0,l:0},dc={h:0,s:0,l:0};function fc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var pc=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=na){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mo.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mo.workingColorSpace){return this.r=e,this.g=t,this.b=n,mo.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mo.workingColorSpace){if(e=Ea(e,1),t=Ta(t,0,1),n=Ta(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fc(i,r,e+1/3),this.g=fc(i,r,e),this.b=fc(i,r,e-1/3)}return mo.colorSpaceToWorking(this,r),this}setStyle(e,t=na){function n(t){t!==void 0&&parseFloat(t)<1&&ga(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:ga(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);ga(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=na){let n=lc[e.toLowerCase()];return n===void 0?ga(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=na){return mo.workingToColorSpace(mc.copy(this),e),Math.round(Ta(mc.r*255,0,255))*65536+Math.round(Ta(mc.g*255,0,255))*256+Math.round(Ta(mc.b*255,0,255))}getHexString(e=na){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mo.workingColorSpace){mo.workingToColorSpace(mc.copy(this),t);let n=mc.r,r=mc.g,i=mc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mo.workingColorSpace){return mo.workingToColorSpace(mc.copy(this),t),e.r=mc.r,e.g=mc.g,e.b=mc.b,e}getStyle(e=na){mo.workingToColorSpace(mc.copy(this),e);let t=mc.r,n=mc.g,r=mc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(uc),this.setHSL(uc.h+e,uc.s+t,uc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(uc),e.getHSL(dc),uc.s===0&&(uc.h=dc.h),dc.s===0&&(dc.h=uc.h);let n=eo(uc.h,dc.h,t),r=eo(uc.s,dc.s,t),i=eo(uc.l,dc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mc=new pc;pc.NAMES=lc;var hc=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new pc(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},gc=class extends ac{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ps,this.environmentIntensity=1,this.environmentRotation=new ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_c=new H,vc=new H,yc=new H,bc=new H,xc=new H,Sc=new H,Cc=new H,wc=new H,Tc=new H,Ec=new H,el=new To,tl=new To,nl=new To,rl=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_c.subVectors(e,t),r.cross(_c);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_c.subVectors(r,t),vc.subVectors(n,t),yc.subVectors(e,t);let a=_c.dot(_c),o=_c.dot(vc),s=_c.dot(yc),c=vc.dot(vc),l=vc.dot(yc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bc)!==null&&bc.x>=0&&bc.y>=0&&bc.x+bc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bc.x),s.addScaledVector(a,bc.y),s.addScaledVector(o,bc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,n),nl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(el,i.x),a.addScaledVector(tl,i.y),a.addScaledVector(nl,i.z),a}static isFrontFacing(e,t,n,r){return _c.subVectors(n,t),vc.subVectors(e,t),_c.cross(vc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _c.subVectors(this.c,this.b),vc.subVectors(this.a,this.b),_c.cross(vc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xc.subVectors(r,n),Sc.subVectors(i,n),wc.subVectors(e,n);let s=xc.dot(wc),c=Sc.dot(wc);if(s<=0&&c<=0)return t.copy(n);Tc.subVectors(e,r);let l=xc.dot(Tc),u=Sc.dot(Tc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xc,a);Ec.subVectors(e,i);let f=xc.dot(Ec),p=Sc.dot(Ec);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xc,a).addScaledVector(Sc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},il=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ol.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ol.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ol.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ol):ol.fromBufferAttribute(r,t),ol.applyMatrix4(e.matrixWorld),this.expandByPoint(ol);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ol),ol.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ml),hl.subVectors(this.max,ml),cl.subVectors(e.a,ml),ll.subVectors(e.b,ml),ul.subVectors(e.c,ml),!yl(vl,cl,ll,ul,hl)))return!1;dl.subVectors(ll,cl),fl.subVectors(ul,ll),pl.subVectors(cl,ul);let t=[0,-dl.z,dl.y,0,-fl.z,fl.y,0,-pl.z,pl.y,dl.z,0,-dl.x,fl.z,0,-fl.x,pl.z,0,-pl.x,-dl.y,dl.x,0,-fl.y,fl.x,0,-pl.y,pl.x,0];return yl(t,cl,ll,ul,hl)?(gl.crossVectors(dl,fl),t=[gl.x,gl.y,gl.z],yl(t,cl,ll,ul,hl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ol).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ol).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(al[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),al[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),al[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),al[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),al[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),al[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),al[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),al[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(al)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},al=[new H,new H,new H,new H,new H,new H,new H,new H],ol=new H,sl=new il,cl=new H,ll=new H,ul=new H,dl=new H,fl=new H,pl=new H,ml=new H,hl=new H,gl=new H,_l=new H,vl=[1,0,0,0,1,0,0,0,1];function yl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_l.fromArray(e,a);let o=i.x*Math.abs(_l.x)+i.y*Math.abs(_l.y)+i.z*Math.abs(_l.z),s=t.dot(_l),c=n.dot(_l),l=r.dot(_l);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bl=new H,xl=new ao,Sl=0,Cl=class extends ba{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=sa,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e===void 0?void 0:no(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXYZ(t,bl.x,bl.y,bl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix4(e),this.setXYZ(t,bl.x,bl.y,bl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyNormalMatrix(e),this.setXYZ(t,bl.x,bl.y,bl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.transformDirection(e),this.setXYZ(t,bl.x,bl.y,bl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ro(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?io(e,this.array):Math.round(e*t)}},wl=class extends Cl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tl=class extends Cl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},El=class extends Cl{constructor(e,t,n){super(new Float32Array(e),t,n)}},eu=new il,tu=new H,nu=new H,ru=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tu.subVectors(e,this.center);let t=tu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tu.copy(e.center).add(nu)),this.expandByPoint(tu.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},iu=0,au=new rs,ou=new ac,su=new H,cu=new il,lu=new il,uu=new H,du=new H,fu=new H,pu=class e extends ba{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=wa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(la(e)?Tl:wl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new lo().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return au.makeRotationFromQuaternion(e),this.applyMatrix4(au),this}rotateX(e){return au.makeRotationX(e),this.applyMatrix4(au),this}rotateY(e){return au.makeRotationY(e),this.applyMatrix4(au),this}rotateZ(e){return au.makeRotationZ(e),this.applyMatrix4(au),this}translate(e,t,n){return au.makeTranslation(e,t,n),this.applyMatrix4(au),this}scale(e,t,n){return au.makeScale(e,t,n),this.applyMatrix4(au),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(su).negate(),this.translate(su.x,su.y,su.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new El(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&ga(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new il);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cu.setFromBufferAttribute(n),this.morphTargetsRelative?(du.addVectors(this.boundingBox.min,cu.min),fu.addVectors(this.boundingBox.max,cu.max),this.boundingBox.expandByPoint(du),this.boundingBox.expandByPoint(fu)):(this.boundingBox.expandByPoint(cu.min),this.boundingBox.expandByPoint(cu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ru);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(cu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lu.setFromBufferAttribute(n),this.morphTargetsRelative?(du.addVectors(cu.min,lu.min),fu.addVectors(cu.max,lu.max),cu.expandByPoint(du),cu.expandByPoint(fu)):(cu.expandByPoint(lu.min),cu.expandByPoint(lu.max))}cu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uu.fromBufferAttribute(a,t),o&&(su.fromBufferAttribute(e,t),uu.add(su)),r=Math.max(r,n.distanceToSquared(uu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new ao,p=new ao,m=new ao,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uu.fromBufferAttribute(e,t),uu.normalize(),e.setXYZ(t,uu.x,uu.y,uu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cl(a,r,i)}if(this.index===null)return ga(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mu=new H,hu=new H,gu=new lo,_u=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mu.subVectors(n,t).cross(hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gu.getNormalMatrix(e),r=this.coplanarPoint(mu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vu=0,yu=class extends ba{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=wa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pc(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ga(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ga(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pc().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _u().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new ao().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ao().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bu=new H,xu=new H,Su=new H,Cu=new H,wu=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bu.copy(this.origin).addScaledVector(this.direction,t),bu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xu.copy(e).add(t).multiplyScalar(.5),Su.copy(t).sub(e).normalize(),Cu.copy(this.origin).sub(xu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Su),o=Cu.dot(this.direction),s=-Cu.dot(Su),c=Cu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xu).addScaledVector(Su,d),f}intersectSphere(e,t){if(e.radius<0)return null;bu.subVectors(e.center,this.origin);let n=bu.dot(this.direction),r=bu.dot(bu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,F=T-ee*D,ne=E-P*D,re=O-ee*A,ie=k-P*A,I=j-ee*N,L=M-P*N,ae=I*ie-L*re,oe=F*L-ne*I,se=re*ne-ie*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tu=class extends yu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new pc(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eu=new rs,ed=new wu,td=new ru,nd=new H,rd=new H,id=new H,ad=new H,od=new H,sd=new H,cd=new H,ld=new ao,ud=new ao,dd=new ao,fd=new To,pd=new To,md=new H,hd=new H,gd=class extends ac{constructor(e=new pu,t=new Tu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fd.fromBufferAttribute(a[e],t),o?pd.addScaledVector(fd,r):pd.addScaledVector(fd.sub(n),r))}n.add(pd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),td.copy(n.boundingSphere),td.applyMatrix4(i),ed.copy(e.ray).recast(e.near),td.containsPoint(ed.origin)===!1&&(ed.intersectSphere(td,nd)===null||ed.origin.distanceToSquared(nd)>(e.far-e.near)**2)||(Eu.copy(i).invert(),ed.copy(e.ray).applyMatrix4(Eu),(n.boundingBox===null||ed.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ed)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _d(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hd.copy(s),hd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hd);return c<n.near||c>n.far?null:{distance:c,point:hd.clone(),object:e}}function vd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rd),e.getVertexAttribute(`position`,c,id),e.getVertexAttribute(`position`,l,ad);let u=_d(e,t,n,r,rd,id,ad,md);if(u){let t=new H;rl.getBarycoord(md,rd,id,ad,t),i&&(e.getVertexAttribute(`uv`,s,ld),e.getVertexAttribute(`uv`,c,ud),e.getVertexAttribute(`uv`,l,dd),u.uv=new ao().addScaledVector(ld,t.x).addScaledVector(ud,t.y).addScaledVector(dd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ld),e.getVertexAttribute(`uv1`,c,ud),e.getVertexAttribute(`uv1`,l,dd),u.uv1=new ao().addScaledVector(ld,t.x).addScaledVector(ud,t.y).addScaledVector(dd,t.z)),o&&(e.getVertexAttribute(`normal`,s,od),e.getVertexAttribute(`normal`,c,sd),e.getVertexAttribute(`normal`,l,cd),u.normal=new H().addScaledVector(od,t.x).addScaledVector(sd,t.y).addScaledVector(cd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};rl.getNormal(rd,id,ad,n.normal),u.face=n,u.barycoord=t}return u}var yd=class extends wo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=un,l=un,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bd=class extends Cl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xd=new rs,Sd=new rs,Cd=[],wd=new il,Td=new rs,Ed=new gd,ef=new ru,tf=class extends gd{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Td)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new il),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xd),wd.copy(e.boundingBox).applyMatrix4(xd),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ru),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xd),ef.copy(e.boundingSphere).applyMatrix4(xd),this.boundingSphere.union(ef)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ed.geometry=this.geometry,Ed.material=this.material,Ed.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(n),e.ray.intersectsSphere(ef)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xd),Sd.multiplyMatrices(n,xd),Ed.matrixWorld=Sd,Ed.raycast(e,Cd);for(let e=0,n=Cd.length;e<n;e++){let n=Cd[e];n.instanceId=i,n.object=this,t.push(n)}Cd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yd(new Float32Array(r*this.count),r,this.count,sr,Sn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nf=new ru,rf=new ao(.5,.5),af=new H,of=class{constructor(e=new _u,t=new _u,n=new _u,r=new _u,i=new _u,a=new _u){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ca,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nf)}intersectsSprite(e){return nf.center.set(0,0,0),nf.radius=.7071067811865476+rf.distanceTo(e.center),nf.applyMatrix4(e.matrixWorld),this.intersectsSphere(nf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(af.x=r.normal.x>0?e.max.x:e.min.x,af.y=r.normal.y>0?e.max.y:e.min.y,af.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(af)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sf=new rs,cf=class e{constructor(){this.coordinateSystem=ca,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];sf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new of),n[e].setFromProjectionMatrix(sf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new of),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},lf=class extends wo{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uf=class extends wo{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},df=class extends wo{constructor(e,t,n=xn,r,i,a,o=un,s=un,c,l=ar,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ff=class extends df{constructor(e,t=xn,n=301,r,i,a=un,o=un,s,c=ar){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pf=class extends wo{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mf=class e extends pu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new El(c,3)),this.setAttribute(`normal`,new El(l,3)),this.setAttribute(`uv`,new El(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hf=class e extends pu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new ao;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new El(a,3)),this.setAttribute(`normal`,new El(o,3)),this.setAttribute(`uv`,new El(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gf=class e extends pu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new El(p,3)),this.setAttribute(`normal`,new El(m,3)),this.setAttribute(`uv`,new El(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_f=class e extends pu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new ao;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new El(s,3)),this.setAttribute(`normal`,new El(c,3)),this.setAttribute(`uv`,new El(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vf=class e extends pu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new El(p,3)),this.setAttribute(`normal`,new El(m,3)),this.setAttribute(`uv`,new El(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function yf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xf(i))i.isRenderTargetTexture?(ga(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bf(e){let t={};for(let n=0;n<e.length;n++){let r=yf(e[n]);for(let e in r)t[e]=r[e]}return t}function xf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Cf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mo.workingColorSpace}var wf={clone:yf,merge:bf},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ep=class extends yu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yf(e.uniforms),this.uniformsGroups=Sf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new pc().setHex(r.value);break;case`v2`:this.uniforms[n].value=new ao().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new To().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new lo().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rs().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tp=class extends ep{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},np=class extends yu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new pc(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pc(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ao(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rp=class extends yu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ta,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ip=class extends yu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ap(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function op(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cp=class extends sp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ti,endingEnd:Ti}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ei:i=e,o=2*t-n;break;case ea:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ei:a=e,s=2*n-t;break;case ea:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},up=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dp=class extends sp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mp(n,t,g,y,r);i[p]=fp(x,o,_,b,m)}return i}};function fp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ap(t,this.TimeBufferType),this.values=ap(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ap(e.times,Array),values:ap(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),op(e.settings)&&(n.settings={inTangents:ap(e.settings.inTangents,Array),outTangents:ap(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xi:t=this.InterpolantFactoryMethodDiscrete;break;case Si:t=this.InterpolantFactoryMethodLinear;break;case Ci:t=this.InterpolantFactoryMethodSmooth;break;case wi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return ga(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xi;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return Ci;case this.InterpolantFactoryMethodBezier:return wi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;op(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;op(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ua(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ci,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,op(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _p(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hp.prototype.ValueTypeName=``,hp.prototype.TimeBufferType=Float32Array,hp.prototype.ValueBufferType=Float32Array,hp.prototype.DefaultInterpolation=Si;var vp=class extends hp{constructor(e,t,n){super(e,t,n)}};vp.prototype.ValueTypeName=`bool`,vp.prototype.ValueBufferType=Array,vp.prototype.DefaultInterpolation=xi,vp.prototype.InterpolantFactoryMethodLinear=void 0,vp.prototype.InterpolantFactoryMethodSmooth=void 0;var yp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};yp.prototype.ValueTypeName=`color`;var bp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};bp.prototype.ValueTypeName=`number`;var xp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)oo.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xp(this.times,this.values,this.getValueSize(),e)}};Sp.prototype.ValueTypeName=`quaternion`,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends hp{constructor(e,t,n){super(e,t,n)}};Cp.prototype.ValueTypeName=`string`,Cp.prototype.ValueBufferType=Array,Cp.prototype.DefaultInterpolation=xi,Cp.prototype.InterpolantFactoryMethodLinear=void 0,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`vector`;var Tp=class extends ac{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new pc(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ep=class extends Tp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ac.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pc(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},em=new rs,tm=new H,nm=new H,rm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ao(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new rs,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new of,this._frameExtents=new ao(1,1),this._viewportCount=1,this._viewports=[new To(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(tm),nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){em.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(em,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},im=new H,am=new oo,om=new H,sm=class extends ac{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rs,this.projectionMatrix=new rs,this.projectionMatrixInverse=new rs,this.coordinateSystem=ca,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(im,am,om),om.x===1&&om.y===1&&om.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(im,am,om.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(im,am,om),om.x===1&&om.y===1&&om.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(im,am,om.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cm=new H,lm=new ao,um=new ao,dm=class extends sm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cm.x,cm.y).multiplyScalar(-e/cm.z),cm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cm.x,cm.y).multiplyScalar(-e/cm.z)}getViewSize(e,t){return this.getViewBounds(e,lm,um),t.subVectors(um,lm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fm=class extends sm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pm=class extends rm{constructor(){super(new fm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mm=class extends Tp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ac.DEFAULT_UP),this.updateMatrix(),this.target=new ac,this.shadow=new pm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hm=-90,gm=1,_m=class extends ac{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dm(hm,gm,e,t);r.layers=this.layers,this.add(r);let i=new dm(hm,gm,e,t);i.layers=this.layers,this.add(i);let a=new dm(hm,gm,e,t);a.layers=this.layers,this.add(a);let o=new dm(hm,gm,e,t);o.layers=this.layers,this.add(o);let s=new dm(hm,gm,e,t);s.layers=this.layers,this.add(s);let c=new dm(hm,gm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vm=class extends dm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ym=RegExp(`[\\[\\]\\.:\\/]`,`g`),bm=`[^\\[\\]\\.:\\/]`,xm=`((?:WC+[\\/:])*)`.replace(`WC`,bm),Sm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bm),Cm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bm),wm=RegExp(`^`+xm+`([^\\[\\]:\\/]+)?`+Sm+Cm+`$`),Tm=[`material`,`materials`,`bones`,`map`],Em=[`__proto__`,`constructor`,`prototype`],eh=class{constructor(e,t,n){let r=n||th.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},th=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ym,``)}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Tm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ga(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Em.includes(r)||Em.includes(n.objectIndex)||Em.includes(i)||Em.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};th.Composite=eh,th.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},th.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},th.prototype.GetterByBindingType=[th.prototype._getValue_direct,th.prototype._getValue_array,th.prototype._getValue_arrayElement,th.prototype._getValue_toArray],th.prototype.SetterByBindingTypeAndVersioning=[[th.prototype._setValue_direct,th.prototype._setValue_direct_setNeedsUpdate,th.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[th.prototype._setValue_array,th.prototype._setValue_array_setNeedsUpdate,th.prototype._setValue_array_setMatrixWorldNeedsUpdate],[th.prototype._setValue_arrayElement,th.prototype._setValue_arrayElement_setNeedsUpdate,th.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[th.prototype._setValue_fromArray,th.prototype._setValue_fromArray_setNeedsUpdate,th.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nh=new rs,rh=class{constructor(e,t,n=0,r=1/0){this.ray=new wu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return ah(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ah(e[r],this,n,t);return n.sort(ih),n}};function ih(e,t){return e.distance-t.distance}function ah(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ah(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function oh(e,t,n,r){let i=sh(r);switch(n){case nr:return e*t;case sr:case cr:return e*t/i.components*i.byteLength;case lr:case ur:return e*t*2/i.components*i.byteLength;case rr:return e*t*3/i.components*i.byteLength;case ir:case dr:return e*t*4/i.components*i.byteLength;case fr:case pr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mr:case hr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _r:case yr:return Math.max(e,16)*Math.max(t,8)/4;case gr:case vr:return Math.max(e,8)*Math.max(t,8)/2;case br:case xr:case Cr:case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sr:case Tr:case Er:case ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ti:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ni:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ri:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ii:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ai:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case oi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case si:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ci:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case li:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ui:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case di:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pi:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case mi:case hi:case gi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _i:case vi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yi:case bi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function sh(e){switch(e){case gn:case _n:return{byteLength:1,components:1};case yn:case vn:case Cn:return{byteLength:2,components:1};case wn:case Tn:return{byteLength:2,components:4};case xn:case bn:case Sn:return{byteLength:4,components:1};case er:case tr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?ga(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ch(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var uh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},dh=class extends es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mf(5,5,5),i=new ep({name:`CubemapFromEquirect`,uniforms:yf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pn),new _m(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _m(1,10,null),this._boxMesh=new gd(new mf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ph(e,t,n){return new dh(e,{minFilter:hn,generateMipmaps:t,type:Cn,colorSpace:ra,depthBuffer:n})}function mh(e,t,n){return new ep({name:e,uniforms:t,vertexShader:uh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hh(e){return mh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function gh(e){return mh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _h=256,vh=256,yh=512,bh=class{constructor(e){this._cubeMapGenerator=new fh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(to(6/i),16),_h),o=Math.min(2*a,vh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ph(a,!1,!1),n.texture.minFilter=pn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xh());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(to(n),vh),yh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xh(){return mh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var U={common:{diffuse:{value:new pc(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new lo},alphaMap:{value:null},alphaMapTransform:{value:new lo},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lo}},envmap:{envMap:{value:null},envMapRotation:{value:new lo},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lo}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lo}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lo},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lo},normalScale:{value:new ao(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lo},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lo}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lo}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lo}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pc(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pc(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lo},alphaTest:{value:0},uvTransform:{value:new lo}},sprite:{diffuse:{value:new pc(0xffffff)},opacity:{value:1},center:{value:new ao(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lo},alphaMap:{value:null},alphaMapTransform:{value:new lo},alphaTest:{value:0}}},Sh={basic:{uniforms:bf([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:uh.meshbasic_vert,fragmentShader:uh.meshbasic_frag},lambert:{uniforms:bf([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new pc(0)},envMapIntensity:{value:1}}]),vertexShader:uh.meshlambert_vert,fragmentShader:uh.meshlambert_frag},phong:{uniforms:bf([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new pc(0)},specular:{value:new pc(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:uh.meshphong_vert,fragmentShader:uh.meshphong_frag},standard:{uniforms:bf([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new pc(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:uh.meshphysical_vert,fragmentShader:uh.meshphysical_frag},toon:{uniforms:bf([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new pc(0)}}]),vertexShader:uh.meshtoon_vert,fragmentShader:uh.meshtoon_frag},matcap:{uniforms:bf([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:uh.meshmatcap_vert,fragmentShader:uh.meshmatcap_frag},points:{uniforms:bf([U.points,U.fog]),vertexShader:uh.points_vert,fragmentShader:uh.points_frag},dashed:{uniforms:bf([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:uh.linedashed_vert,fragmentShader:uh.linedashed_frag},depth:{uniforms:bf([U.common,U.displacementmap]),vertexShader:uh.depth_vert,fragmentShader:uh.depth_frag},normal:{uniforms:bf([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:uh.meshnormal_vert,fragmentShader:uh.meshnormal_frag},sprite:{uniforms:bf([U.sprite,U.fog]),vertexShader:uh.sprite_vert,fragmentShader:uh.sprite_frag},background:{uniforms:{uvTransform:{value:new lo},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:uh.background_vert,fragmentShader:uh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lo}},vertexShader:uh.backgroundCube_vert,fragmentShader:uh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:uh.cube_vert,fragmentShader:uh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:uh.equirect_vert,fragmentShader:uh.equirect_frag},distance:{uniforms:bf([U.common,U.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:uh.distance_vert,fragmentShader:uh.distance_frag},shadow:{uniforms:bf([U.lights,U.fog,{color:{value:new pc(0)},opacity:{value:1}}]),vertexShader:uh.shadow_vert,fragmentShader:uh.shadow_frag}};Sh.physical={uniforms:bf([Sh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lo},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lo},clearcoatNormalScale:{value:new ao(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lo},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lo},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lo},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lo},sheen:{value:0},sheenColor:{value:new pc(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lo},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lo},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lo},transmissionSamplerSize:{value:new ao},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lo},attenuationDistance:{value:0},attenuationColor:{value:new pc(0)},specularColor:{value:new pc(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lo},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lo},anisotropyVector:{value:new ao},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lo}}]),vertexShader:uh.meshphysical_vert,fragmentShader:uh.meshphysical_frag};var Ch={r:0,b:0,g:0},wh=new rs,Th=new lo;Th.set(-1,0,0,0,1,0,0,0,1);function Eh(e,t,n,r,i,a){let o=new pc(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Ch,Cf(e)),n.buffers.color.setClear(Ch.r,Ch.g,Ch.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gd(new mf(1,1,1),new ep({name:`BackgroundCubeMaterial`,uniforms:yf(Sh.backgroundCube.uniforms),vertexShader:Sh.backgroundCube.vertexShader,fragmentShader:Sh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Th),l.material.toneMapped=mo.getTransfer(i.colorSpace)!==aa,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gd(new gf(2,2),new ep({name:`BackgroundMaterial`,uniforms:yf(Sh.background.uniforms),vertexShader:Sh.background.vertexShader,fragmentShader:Sh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mo.getTransfer(i.colorSpace)!==aa,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function eg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function tg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ng(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(ga(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&ga(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&ga(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function rg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _u,s=new lo,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ig=256,ag=3,og=20,sg=256,cg=16,lg=3,ug=new H,dg=new pc,fg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ug}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dg));let h=new _m(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ig,to(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ph(e,!1,!1),n=Math.log2(e)-ag;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ph(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function pg(){return mh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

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
	`)}function mg(){return mh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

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
	`)}function hg(){return mh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function gg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new dh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new fg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _g(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_a(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Tl:wl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function yg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function xg(e,t,n){let r=new WeakMap,i=new To;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ts(h,p,m,u);g.type=Sn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new ao(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Sg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Cg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wg(e,t,n,r,i,a){let o=new es(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pu;u.setAttribute(`position`,new El([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new El([0,2,0,0,2,0],2));let d=new tp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gd(u,d),p=new fm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new es(t,n,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new es(t,n,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new df(t,n),a===!0&&(l.format=or,l.type=En)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mo.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Cg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Tg=new wo,Eg=new df(1,1),e_=new ff(1),t_=new ts,n_=new ns,r_=new lf,i_=[],a_=[],o_=new Float32Array(16),s_=new Float32Array(9),c_=new Float32Array(4);function l_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=i_[i];if(a===void 0&&(a=new Float32Array(i),i_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function u_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function d_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function f_(e,t){let n=a_[t];n===void 0&&(n=new Int32Array(t),a_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function p_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u_(n,t))return;e.uniform2fv(this.addr,t),d_(n,t)}}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(u_(n,t))return;e.uniform3fv(this.addr,t),d_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u_(n,t))return;e.uniform4fv(this.addr,t),d_(n,t)}}function __(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),d_(n,t)}else{if(u_(n,r))return;c_.set(r),e.uniformMatrix2fv(this.addr,!1,c_),d_(n,r)}}function v_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),d_(n,t)}else{if(u_(n,r))return;s_.set(r),e.uniformMatrix3fv(this.addr,!1,s_),d_(n,r)}}function y_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),d_(n,t)}else{if(u_(n,r))return;o_.set(r),e.uniformMatrix4fv(this.addr,!1,o_),d_(n,r)}}function b_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u_(n,t))return;e.uniform2iv(this.addr,t),d_(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u_(n,t))return;e.uniform3iv(this.addr,t),d_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u_(n,t))return;e.uniform4iv(this.addr,t),d_(n,t)}}function w_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u_(n,t))return;e.uniform2uiv(this.addr,t),d_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u_(n,t))return;e.uniform3uiv(this.addr,t),d_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u_(n,t))return;e.uniform4uiv(this.addr,t),d_(n,t)}}function t1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t1(Eg):Tg,n.setTexture2D(t||a,i)}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||n_,i)}function i1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t1(e_):r_,n.setTextureCube(t||a,i)}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||t_,i)}function o1(e){switch(e){case 5126:return p_;case 35664:return m_;case 35665:return h_;case 35666:return g_;case 35674:return __;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return b_;case 35667:case 35671:return x_;case 35668:case 35672:return S_;case 35669:case 35673:return C_;case 5125:return w_;case 36294:return T_;case 36295:return E_;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return a1}}function s1(e,t){e.uniform1fv(this.addr,t)}function c1(e,t){let n=l_(t,this.size,2);e.uniform2fv(this.addr,n)}function l1(e,t){let n=l_(t,this.size,3);e.uniform3fv(this.addr,n)}function u1(e,t){let n=l_(t,this.size,4);e.uniform4fv(this.addr,n)}function d1(e,t){let n=l_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f1(e,t){let n=l_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p1(e,t){let n=l_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m1(e,t){e.uniform1iv(this.addr,t)}function h1(e,t){e.uniform2iv(this.addr,t)}function g1(e,t){e.uniform3iv(this.addr,t)}function _1(e,t){e.uniform4iv(this.addr,t)}function v1(e,t){e.uniform1uiv(this.addr,t)}function y1(e,t){e.uniform2uiv(this.addr,t)}function b1(e,t){e.uniform3uiv(this.addr,t)}function x1(e,t){e.uniform4uiv(this.addr,t)}function S1(e,t,n){let r=this.cache,i=t.length,a=f_(n,i),o;u_(r,a)||(e.uniform1iv(this.addr,a),d_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t1(Eg):Tg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C1(e,t,n){let r=this.cache,i=t.length,a=f_(n,i);u_(r,a)||(e.uniform1iv(this.addr,a),d_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||n_,a[e])}function w1(e,t,n){let r=this.cache,i=t.length,a=f_(n,i),o;u_(r,a)||(e.uniform1iv(this.addr,a),d_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t1(e_):r_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=f_(n,i);u_(r,a)||(e.uniform1iv(this.addr,a),d_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||t_,a[e])}function E1(e){switch(e){case 5126:return s1;case 35664:return c1;case 35665:return l1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return h1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return y1;case 36295:return b1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}var e0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o1(t.type)}},t0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E1(t.type)}},n0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r0=/(\w+)(\])?(\[|\.)?/g;function i0(e,t){e.seq.push(t),e.map[t.id]=t}function a0(e,t,n){let r=e.name,i=r.length;for(r0.lastIndex=0;;){let a=r0.exec(r),o=r0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i0(n,l===void 0?new e0(s,e,t):new t0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n0(s),i0(n,e)),n=e}}}var o0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c0=37297,l0=0;function u0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var d0=new lo;function f0(e){mo._getMatrix(d0,mo.workingColorSpace,e);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(mo.getTransfer(e)){case ia:return[t,`LinearTransferOETF`];case aa:return[t,`sRGBTransferOETF`];default:return ga(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function p0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+u0(e.getShaderSource(t),r)}return i}var m0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},h0=new H;function g0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function v0(e){return e!==``}function y0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x0=/^[ \t]*#include +<([\w\d./]+)>/gm;function S0(e){return e.replace(x0,C0)}function C0(e,t){let n=uh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return S0(n)}var w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(e){return e.replace(w0,E0)}function E0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ev(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var tv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},nv={302:`ENVMAP_MODE_REFRACTION`},rv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function iv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return tv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:nv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:rv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(v0).join(`
`),p=g0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v0).join(`
`)).length>0&&(g+=`
`)):(h=[ev(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(v0).join(`
`),g=[ev(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:uh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=m0[t];return n===void 0?(ga(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,uh.colorspace_pars_fragment,function(e,t){let n=f0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mo.getLuminanceCoefficients(h0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${h0.x.toFixed(4)}, ${h0.y.toFixed(4)}, ${h0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(v0).join(`
`)),o=S0(o),o=y0(o,n),o=b0(o,n),s=S0(s),s=y0(s,n),s=b0(s,n),o=T0(o),s=T0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s0(i,i.VERTEX_SHADER,v),x=s0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=p0(i,b,`vertex`),n=p0(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):ga(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o0(i,m),w=_0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var av=0,ov=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sv(e),t.set(e,n)),n}},sv=class{constructor(e){this.id=av++,this.code=e,this.usedTimes=0}};function cv(e,t,n,r,i,a){let o=new ms,s=new ov,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&ga(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Sh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,ne=F&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,R=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,z=de&&!!i.diffuseRoughnessMap,be=R&&!!i.iridescenceMap,xe=R&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,B=me&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=he&&!!i.transmissionMap,et=he&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mo.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?st.length-1:null,envMapSize:ne?st[0].width:null,aoMap:re,lightMap:ie,bumpMap:I,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:de,diffuseRoughnessMap:z,dispersion:fe,retroreflection:pe,iridescence:R,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:B,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:he,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&mo.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&mo.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sh[t];n=wf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new iv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function lv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function uv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||uv),r.length>1&&r.sort(t||dv),i.length>1&&i.sort(t||dv)}}}function pv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fv,e.set(t,[i])):n>=r.length?(i=new fv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function mv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new pc};break;case`SpotLight`:n={position:new H,direction:new H,color:new pc,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new pc,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new pc,groundColor:new pc};break;case`RectAreaLight`:n={color:new pc,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function hv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ao};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ao,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gv=0;function _v(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vv(e){let t=new mv,n=hv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new rs,o=new rs;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_v);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=gv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yv(e){let t=new vv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function bv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yv(e),t.set(n,[a])):r>=i.length?(a=new yv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],wv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Tv=new rs,Ev=new H,ey=new H;function ty(e,t,n){let r=new of,i=new ao,a=new ao,o=new To,s=new rp,c=new ip,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ep({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ao},radius:{value:4}},vertexShader:xv,fragmentShader:Sv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new pu;m.setAttribute(`position`,new Cl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(ga(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){ga(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){ga(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new es(i.x,i.y,{format:lr,type:Cn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new df(i.x,i.y,Sn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ar,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=un,d.map.depthTexture.magFilter=un}else l.isPointLight?(d.map=new dh(i.x),d.map.depthTexture=new ff(i.x,xn)):(d.map=new es(i.x,i.y),d.map.depthTexture=new df(i.x,i.y,xn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ar,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=pn,d.map.depthTexture.magFilter=pn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=un,d.map.depthTexture.magFilter=un);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ev.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ev),ey.copy(e.position),ey.add(Cv[t]),e.up.copy(wv[t]),e.lookAt(ey),e.updateMatrixWorld(),n.makeTranslation(-Ev.x,-Ev.y,-Ev.z),Tv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Tv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new es(i.x,i.y,{format:lr,type:Cn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ny(e,t){let n=new function(){let t=!1,n=new To,r=null,i=new To(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ya[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new To().fromArray(P),ne=new To().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),I(e.CULL_FACE),se(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ry(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ao,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):da(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),ga(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&ga(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];ga(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||ga(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ia:mo.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,ga(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)ga(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)ga(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[sn]:e.REPEAT,[cn]:e.CLAMP_TO_EDGE,[ln]:e.MIRRORED_REPEAT},re={[un]:e.NEAREST,[dn]:e.NEAREST_MIPMAP_NEAREST,[fn]:e.NEAREST_MIPMAP_LINEAR,[pn]:e.LINEAR,[mn]:e.LINEAR_MIPMAP_NEAREST,[hn]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_a(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=un,s=s!==1003&&s!==1006&&a.mipmaps.length>0?dn:un),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function L(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=L(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mo.getPrimaries(mo.workingColorSpace),r=o.colorSpace===``?null:mo.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===or,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&oe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=oh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else ga(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?ga(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=oh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,o,s){if(o.image.length!==6)return;let c=L(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mo.getPrimaries(mo.workingColorSpace),r=o.colorSpace===``?null:mo.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(I(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===or,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?ga(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,R(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?F(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=R(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function R(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mo.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&ga(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&ga(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=F,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=R(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function iy(e,t){return{convert:function(n,r=``){let i,a=mo.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,sy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ep({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gd(new gf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cy=class extends ba{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new sy,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new ao,C=null,w=null,T=new dm;T.viewport=new To;let E=new dm;E.viewport=new To;let D=[T,E],O=new vm,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new cc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new cc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new cc,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&ga(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&ga(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?or:ar,a=_.stencil?En:xn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new es(d.textureWidth,d.textureHeight,{format:ir,type:gn,depthTexture:new df(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new es(f.framebufferWidth,f.framebufferHeight,{format:ir,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ca*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,F=new ch;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new dm,o.layers.enable(n),o.viewport=new To,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new pf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},ly=new rs,uy=new lo;uy.set(-1,0,0,0,1,0,0,0,1);function dy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(uy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function fy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?ga(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):ga(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),my=null;function hy(){return my===null&&(my=new yd(py,16,16,lr,Cn),my.name=`DFG_LUT`,my.minFilter=pn,my.magFilter=pn,my.wrapS=cn,my.wrapT=cn,my.generateMipmaps=!1,my.needsUpdate=!0),my}var gy=class{constructor(e={}){let{canvas:t=fa(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([dr,ur,cr]),g=new Set([gn,xn,yn,En,wn,Tn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=na;let j=0,M=0,N=null,ee=-1,P=null,te=new To,F=new To,ne=null,re=new pc(0),ie=0,I=t.width,L=t.height,ae=1,oe=null,se=null,ce=new To(0,0,I,L),le=new To(0,0,I,L),ue=!1,de=new of,fe=new cf,pe=!1,R=!1,me=new rs,he=new H,ge=new To,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?ae:1}let z=n;function be(e,n){return t.getContext(e,n)}let xe,Se,B,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),z===null){let t=`webgl2`;if((z=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),V(`WebGLRenderer: `+e.message),e}function gt(){xe=new _g(z),xe.init(),pt=new iy(z,xe),Se=new ng(z,xe,e,pt),B=new ny(z,xe),Se.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Ce=new bg(z),we=new lv,Te=new ry(z,xe,B,we,Se,pt,Ce),Ee=new gg(T),et=new lh(z),mt=new eg(z,et),tt=new vg(z,et,Ce,mt),nt=new Sg(z,tt,et,mt,Ce),ut=new xg(z,Se,Te),st=new rg(we),rt=new cv(T,Ee,xe,Se,mt,st),it=new dy(T,we),at=new pv,ot=new bv(xe),lt=new Eh(T,Ee,B,nt,p,s),ct=new ty(T,nt,Se),ht=new fy(z,Ce,Se,B),dt=new tg(z,xe,Ce),ft=new yg(z,xe,Ce),Ce.programs=rt.programs,T.capabilities=Se,T.extensions=xe,T.properties=we,T.renderLists=at,T.shadowMap=ct,T.state=B,T.info=Ce}m!==1009&&(w=new wg(m,t.width,t.height,o,r,i));let _t=new cy(T,z);this.xr=_t,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&e!==ae&&(ae=e,this.setSize(I,L,!1))},this.getSize=function(e){return e.set(I,L)},this.setSize=function(e,n,r=!0){_t.isPresenting?ga(`WebGLRenderer: Can't change size while VR device is presenting.`):(I=e,L=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(I*ae,L*ae).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,L=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){ga(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),B.viewport(te.copy(ce).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),B.scissor(F.copy(le).multiplyScalar(ye()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){B.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),w!==null&&w.dispose(),lt.dispose(),at.dispose(),ot.dispose(),Te.dispose(),we.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,wt),_t.removeEventListener(`sessionend`,Tt),Et.stop()};function vt(e){e.preventDefault(),ma(`WebGLRenderer: Context Lost.`),E=!0}function yt(){ma(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),Ce.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function bt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=we.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&rt.releaseShaderCache(e)})(e),we.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dn(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=we.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function St(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,r),e.side=0,e.needsUpdate=!0,sn(e,t,r),e.side=2):sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),R=this.localClippingEnabled,(pe=st.init(this.clippingPlanes,R))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];St(o,n,t,e),r.add(o)}else St(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=we.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new ch;Et.setAnimationLoop(function(e){Ct&&Ct(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){Ct=e,_t.setAnimationLoop(e),e===null?Et.stop():Et.start()},_t.addEventListener(`sessionstart`,wt),_t.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=Te.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(me,ca,t.reversedDepth),R=this.localClippingEnabled,pe=st.init(this.clippingPlanes,R),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&en(e,t,-1/0,T.sortObjects)}en(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ve=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),pe===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nn(n,r,e,i[t]);ve&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tn(b,e,n,n.viewport)}}else r.length>0&&nn(n,r,e,t),ve&&lt.render(e),tn(b,e,t)}N!==null&&M===0&&(Te.updateMultisampleRenderTarget(N),Te.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],Te.setTextureUnits(x.state.textureUnits),pe===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&st.setGlobalState(T.clippingPlanes,n),r&&B.viewport(te.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new es(1,1,{generateMipmaps:!0,type:e?Cn:gn,minFilter:hn,samples:Math.max(4,Se.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mo.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ve&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&st.setGlobalState(T.clippingPlanes,r),rn(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,an(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function on(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sn(e,t,n){t.isScene!==!0&&(t=_e);let r=we.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=on(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cn(e,t,n,r,i){let a=we.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=we.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e,t,n,r,i){t.isScene!==!0&&(t=_e),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:mo.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=we.get(r),b=x.state.lights;if(pe===!0&&(R===!0||e!==P)){let t=e===P&&r.id===ee;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===on(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?cn(r,t,i,s,h):sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,Te),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,Te),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,Te),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,Te)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,Te),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,Te),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,Te));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=hy()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&fn(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,ae,L,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}o0.upload(z,ln(v),j,Te)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o0.upload(z,ln(v),j,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}function fn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=we.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),we.get(e.texture).__webglTexture=t,we.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=we.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=we.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),F.copy(e.scissor),ne=e.scissorTest,B.viewport(te),B.scissor(F),B.setScissorTest(ne),ee=-1;return}if(o.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(o.__hasExternalTextures)Te.rebindTextures(e,we.get(e.texture).__webglTexture,we.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&we.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=we.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Te.useMultisampledRTT(e)===!1?we.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),F.copy(e.scissor),ne=e.scissorTest}else te.copy(ce).multiplyScalar(ae).round(),F.copy(le).multiplyScalar(ae).round(),ne=ue;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(te),B.scissor(F),B.setScissorTest(ne),i){let r=we.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=we.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=we.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function pn(e){let t=we.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Se.textureFormatReadable(e.format),t.__typeReadable=Se.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=we.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=pn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=we.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=pn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,pt.convert(u),pt.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await va(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=we.get(e),r=we.get(t),h=we.get(n.__renderTarget),g=we.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||we.has(e)){let n=we.get(e),r=we.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){we.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mo._getDrawingBufferColorSpace(e),t.unpackColorSpace=mo._getUnpackColorSpace()}},_y=0xdce5eb,vy=8557735,yy=3688542,by=1321794,xy=[4779675,0xffb13f,5688063,6482687],Sy=[0xb7c4ce,0xb7c4ce,0xb7c4ce,6482687],Cy={value:.25},wy={value:1},Ty=class{pos=[];colors=[];indices=[];uv=[];lit=[];finishes=[];box(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=o===by||o===2176844?3:o===vy||o===8689577?2:+(o===_y||o===0xdbe3e8),d=new pc(o),f=Math.cos(s),p=Math.sin(s),m=Math.min(c,r*.35,a*.35),h=r/2,g=a/2,_=c<0?Array.from({length:16},(e,t)=>[h*Math.cos(t*Math.PI/8),g*Math.sin(t*Math.PI/8)]):m?[[-h+m,-g],[h-m,-g],[h,-g+m],[h,g-m],[h-m,g],[-h+m,g],[-h,g-m],[-h,-g+m]]:[[-h,-g],[h,-g],[h,g],[-h,g]],v=([r,i],a,o,s,c)=>{this.pos.push(e+f*r-p*i,t+a,n+p*r+f*i),this.colors.push(d.r,d.g,d.b),this.uv.push(o,s),this.lit.push(c),this.finishes.push(u)};for(let e=0;e<_.length;e++){let t=_[e],n=_[(e+1)%_.length],r=this.pos.length/3,a=Math.round(Math.hypot(n[0]-t[0],n[1]-t[1])/1.6),o=Math.max(1,Math.round(i/3.5));v(t,0,0,0,l),v(t,i,0,o,l),v(n,i,a,o,l),v(n,0,a,0,l),this.indices.push(r,r+1,r+2,r,r+2,r+3)}let y=this.pos.length/3;_.forEach((e,t)=>{v(e,i,0,0,Math.min(0,l)),t>1&&this.indices.push(y,y+t,y+t-1)})}mesh(){let e=new pu;for(let[t,n,r]of[[`position`,this.pos,3],[`color`,this.colors,3],[`uv`,this.uv,2],[`lights`,this.lit,1],[`finishId`,this.finishes,1]])e.setAttribute(t,new El(n,r));e.setIndex(this.indices),e.computeVertexNormals();let t=new np({vertexColors:!0,roughness:.68});t.onBeforeCompile=e=>{e.uniforms.windowTint=Cy,e.uniforms.windowGain=wy,e.vertexShader=`attribute float lights; attribute float finishId; varying vec3 win; varying float finish;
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
 // A second stable hash picks a quarter of lit windows, independent of occupancy.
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
 }`)};let n=new gd(e,t);return n.castShadow=n.receiveShadow=!0,n}};function Ey(e,t,n,r,i,a=[],o=0,s=!1,c,l=0){let[u,d]=C({...t,r:0}),f=T(t),p=`HWCT`.indexOf(t.k[0]),m=+t.k[1],h=w(t.seed),g=t.r*Math.PI/2,_=i&&i!=t.k[0],v=Sy[p],y=_||!r?0:p+1+Math.min(1,r)*.29,b=(n,r,i,a,o,s,c,l=0,u=1.4)=>e.box(t.x+n*Math.cos(g)-r*Math.sin(g),i,t.z+n*Math.sin(g)+r*Math.cos(g),a,s,o,_?c===_y?7566713:c===by?3553338:c===yy?2698544:4803405:c,g,u,_?0:l);function x(n,r,a,o,s,c){let l=Math.min(o,s),u=Math.min(i?2.5:1.65,l*(i?.095:.063)),d=Math.max(c,u*.9);for(let c of[-1,1])for(let f of[-1,1]){let m=n+c*(o/2-d/2-u*.36),h=r+f*(s/2-d/2-u*.36);e.box(t.x+m*Math.cos(g)-h*Math.sin(g),a-.36,t.z+m*Math.sin(g)+h*Math.cos(g),Math.min(l*.45,d*1.414+u*.8),.65,u,xy[p],g-c*f*Math.PI/4,0,i?-1:-.5)}}if(m<=3&&p<3)return an(e,t,n,y,!!_,xy[p],a,o,s,c,l);if(b(0,0,.04,u-.4,d-.4,.46,yy,0,3),p===3){b(0,0,.5,13,12,8,by,y),b(0,0,8.5,14,14,1,v,-1);return}if(n)for(let e of[-1,1]){b(0,e*d*.44,.48,10,d*.105,.23,vy),b(0,e*d*.413,.6,6,1.2,3.3,by),b(0,e*d*.43,3.86,9,4,.38,_y),b(0,e*d*.452,3.72,8,.3,.15,v,_?0:-1),b(e*u*.466,0,.48,u*.065,9,.21,vy),b(e*u*.44,0,.6,1.2,5.7,3.16,by),b(e*u*.45,0,3.8,3,8,.4,_y);for(let t of[-2.6,2.6])b(e*u*.45,t,.68,.2,.21,3.1,v,_?0:-1)}function S(e,t,r,i,a,o){let s=Math.min(i,a)*[.19,.055,.31][p];b(e,t,r,i,a,o,by,y,s);let c=r+o>=f*.72;if(b(e,t,r+o,i+1,a+1,.65,_y,0,s),c&&!_&&x(e,t,r+o+.65,i+1,a+1,s),o>34&&(b(e,t,r+o-.65,i+.2,a+.2,.46,vy,0,s),p===1&&(b(e,t,r+o+.6,i*.46,a*.55,o*.044,vy),b(e,t,r+o+o*.045,i*.47,a*.56,.65,_y))),!n){r+o>=f*.8&&b(e,t,r+o+.65,i*[.6,.35,.56][p],a*.54,1.5,vy,0,s);return}let l=Math.max(1,Math.round(o/(p===1?18:p===0?5:8)));for(let n=0;n<l;n++)b(e,t,r+n*o/l,i+1.1,a+1.1,.72,_y,0,s);for(let n of[-1,1])for(let s of[-1,1])b(e+n*i*.33,t+s*a*.5,r,i*.075,1.7,o,_y);for(let n of[-1,1])for(let s=-3;s<=3;s++)b(e+i*s*.1,t+n*a*.51,r,.24,.45,o,vy);if(r+o>f*.8){if(p===0){b(e,t,r+o+.65,i*.79,a*.76,.4,_y,0,s*.75),b(e,t,r+o+1.05,i*.55,a*.51,.45,by,0,s*.65);for(let n of[-1,1])b(e+n*i*.123,t,r+o+1.5,i*.21,a*.39,.58,vy),b(e+n*i*.123,t,r+o+2.08,i*.17,a*.32,.24,3298677)}else if(p===1){b(e,t,r+o+.65,i*.49,a*.58,1,by);for(let n=-2;n<=2;n++)b(e+i*n*.095,t,r+o+1.65,i*.046,a*.51,1.55,vy);for(let n of[-1,1])b(e+i*.405*n,t,r+o+.65,i*.09,a*.95,1.4,v)}else{for(let n=0;n<4;n++)b(e,t,r+o+.65+n*.68,i*(.87-n*.135),a*(.87-n*.135),.68,[vy,_y,2902104,7377830][n],0,i*.31);for(let n of[-1,1])b(e+n*i*.075,t,r+o+3.37,.52,a*.38,.18,_y)}}b(e,t,r+o-.27,i+.4,a+.4,.22,vy,0,s)}if(m>=4){let e=f*.18;if(p===0){for(let t of[-1,1])if(b(0,t*d*.411,.5,u*.66,d*.073,e*.52,by,y,3),b(0,t*d*.411,e*.52+.5,u*.67,d*.08,.65,_y),n)for(let e=-3;e<=3;e++)b(e*u*.08,t*d*.45,.53,4,1,3.3,vy)}if(p===1){for(let t of[-1,1])for(let n=-4;n<=4;n++)b(n*u*.086,t*d*.405,.55,1.2,2,e,vy);m===7&&S(0,0,f*.18,u*.205,d*.4,f*.83)}if(p===2)for(let t of[-1,1]){for(let n=1;n<=(m>=6?2:1);n++)b(0,t*d*.425,e*.35*n,u*.71,d*.096,1,_y,0,3);m===5&&b(0,0,f+.5,u*.34,d*.32,5,by,y,9)}}o&&b(-u*.29,d*.32,f*.18,u*.14,d*.1,3+o,_y);let E=(h-.5)*u*(m<4?.09:.02);if(m===6&&p===1){for(let e of[-1,1])S(E+e*u*.264,0,.5,u*.34,d*.81,f*.18);S(E,-d*.145,.5,u*.19,d*.52,f*.18),b(E,d*.26,f*.17,u*.195,d*.29,f*.03,vy);for(let e of[-1,1])b(E+e*u*.082,d*.36,.5,1.2,1.2,f*.17,_y)}else S(E,0,.5,u*.87,d*.81,f*.18);if(p===2&&n)for(let e of[-1,1])for(let t=-3;t<=3;t++)b(e*u*.406,t*d*.087,.55,1.25,1.35,f*.32,_y);if(p===0){let e=[0,1,2,3,2,3,3,4][m];for(let t=0;t<e;t++){let n=E+u*((t+.5)/e-.5)*.78,r=f*.18+1;S(n,d*(t%2?.12:-.08),r,u*.68/e,d*(t%2?.46:.55),f*(1-t*(m===7?.13:.105))-r),m>2&&S(n,d*.28,r,u*.56/e,d*.18,f*.28)}}else if(p===1){let e=m===4?1:m===5?2:m===6?3:4;for(let t=0;t<e;t++){let r=u*((t+.5)/e-.5)*.73,i=f*(1-t*.16);S(r,0,f*.2,u*.65/e,d*(.49+t*.08),i-f*.2);for(let t of[-1,1])b(r+u*.28/e*t,0,1,u*.07/e,d*.7,i+1,_y);if(n){b(r+u*.18/e,0,i,.85,.85,f*.09+5,vy),b(r+u*.18/e,0,i+f*.09+5,1,1,.94,v,-1);for(let t of[-1,1])for(let n=-2;n<=2;n++)b(r+u*.287/e*t,n*d*.135,i+.92,u*.08/e,d*.057,f*.14,_y)}}}else{if(m===7){for(let e of[-1,1])S(e*u*.29,0,f*.18,u*.22,d*.64,f*.74),S(0,e*d*.21,f*.76,u*.56,d*.16,f*.24);return}for(let e=0;e<(m<3?2:m<5?3:5);e++){let t=m<3?2:m<5?3:5;S(0,0,f*(.2+.8*e/t),u*(.8-.47*e/t),d*(.76-.37*e/t),f*.8/t)}if(n)for(let e of[-1,1])b(0,e*d*.43,1,u*.69,3,f*.13,vy,0)}}function e2(e,t=!0){let n=N(`Lunaris`,7,e);n.terrain=2,n.cash=`1200000000`;let r=[];function i(e,t,i,a,o){r.push(ye(n,e,x(t,i),0,x(a,o)))}function a(e,t,i,a=0){let o=ye(n,e,x(t,i),a);r.push(o),e[0]===`H`&&(n.pop[o.id]=_(e).seats)}i(`R3`,200,190,200,-1890),i(`R2`,37.5,42.5,200,42.5);for(let[e,t]of[105,-65,-235].entries()){i(`R1`,200,t,1060,t);for(let n=0;n<10;n++)for(let r of[-1,1])(n+e*3+r+3)%7!=0&&a(`HHWC`[(n+e+ +(r>0))%4]+`1`,260+n*80,t+45*r,r===1?2:0)}i(`R1`,1060,105,1060,-235),i(`R2`,200,-185,-910,-185);for(let e=0;e<7;e++)for(let t of[-1,1])a(`CHWH`[(e+ +(t>0))%4]+`2`,-190-e*100,-185+t*60,t>0?2:0);i(`R3`,200,-445,-465,-445);for(let e=0;e<4;e++)a(`HWCH`[e]+`3`,-385+e*150,-375);function o(e,t,n){i(`R3`,-470,e,1940,e);let r=t;for(let t of n){let n=_(t);r<210&&r+n.width>190&&(r=215),a(t,r+n.width/2,e-n.depth/2-10),r+=n.width+20}}o(-1010,-440,[`H3`,`W4`,`C3`,`H3`,`C4`,`H3`,`W3`,`C3`,`W4`,`H4`,`C4`,`W3`,`H3`,`H4`]),o(-1245,-440,[`W5`,`C4`,`H5`,`W4`,`H5`,`C5`,`W6`,`C5`,`H6`,`W5`,`H4`]),o(-1540,-460,[`C5`,`H6`,`W5`,`H5`,`C6`,`H7`,`W7`,`H6`,`C7`]),i(`R4`,1940,-1010,1940,-1540),i(`R1`,-140,-185,-140,-290),i(`R1`,-140,-290,200,-290),i(`R1`,-140,-290,-60,-210);for(let e of[5,85])a(e===85?`C1`:`W1`,e,-245);i(`R1`,200,-490,75,-445),i(`R1`,75,-445,75,-865);for(let e of[-550,-680,-810])a(`W2`,25,e),a(`C2`,125,e);return xe(n,{...be(),add:r},!0),n.peak=Object.values(n.pop).reduce((e,t)=>e+t,0),n.views=[{time:e,name:t?`郊外から摩天楼へ`:`Lake skyline`,x:493,z:163,h:97,yaw:9,pitch:-1.2,fov:34},{time:e,name:t?`湖畔の散歩道`:`Waterfront`,x:580,z:-391,h:6.4,yaw:3,pitch:4,fov:42},{time:e,name:t?`都心の大通り`:`City boulevard`,x:210,z:-1245,h:5,yaw:86,pitch:20,fov:65},{time:e,name:t?`住宅の窓`:`Home lights`,x:37.5,z:37.5,h:5,yaw:48,pitch:1.5,fov:36},{time:e,name:t?`職場の窓`:`Office lights`,x:0,z:-37.5,h:4.5,yaw:0,pitch:1.5,fov:35},{time:e,name:t?`商業の窓`:`Shop lights`,x:0,z:37.5,h:4.5,yaw:180,pitch:1.5,fov:35},{time:e,name:t?`路地裏`:`Backstreet`,x:-130,z:-290,h:1.7,yaw:88,pitch:5,fov:68},{time:e,name:t?`川と断層`:`River valley`,x:-1250,z:820,h:136,yaw:8,pitch:-17,fov:65},{time:e,name:t?`天体と塔`:`Orbit`,x:395,z:86,h:53,yaw:9,pitch:3,fov:45},...n.views],n.cam={...n.cam,x:510,z:-800,h:1870,yaw:11,pitch:35},n}function t2(e,t,n){let r=n===`R8`?`T8`:n,i=e.stock[r]||0,a=i+(t[r]||0),o=n===`R8`?2:1,s=Math.floor(i/o),c=Math.floor(a/o);return{left:s,owned:c,bars:s?s===c?5:Math.min(4,Math.max(1,Math.round(5*s/c))):0,state:s?`ready`:c?`used`:`none`,odd:n===`R8`?i%2:0}}function n2(e,t,n){return e<=0?0:Math.max(1,Math.min(10,1+Math.round(9*Math.log(e/t)/Math.log(n/t))))}function r2(t,n){let r=u[n],i=ht(t,`speed`),a=ht(t,`capacity`)*(n>=4&&n<=6?1+.1*(t.lv.train||0):1),o=t=>1+e.cost[t].length*e.skills.find(e=>e.id===t).gain;return{cap:Math.round(r.cap*a),speed:r.kph*i,flowBars:n2(r.cap*a,u[0].cap,Math.max(...u.map(e=>e.cap))*o(`capacity`)),speedBars:n2(r.kph*i,u[0].kph,Math.max(...u.map(e=>e.kph))*o(`speed`))}}function i2(e,t){let n=[`H`,`W`,`C`].map(e=>({k:e,total:0,used:0,percent:0}));for(let r of e.items){let i=n[`HWC`.indexOf(r.k[0])];if(!i)continue;let a=f(e,r.k);i.total+=a,i.used+=r.k[0]===`H`?e.pop[r.id]||0:Math.min(1,t.flow.get(r.id)||0)*a}for(let e of n)e.percent=e.total?Math.round(e.used/e.total*100):0;return n}function a2(e,t,n){let r=navigator.serviceWorker,i=Number(document.querySelector(`meta[name=po-build]`)?.content),a,o=!1,s=!1,c=!1,l=!1,u=()=>!document.hidden&&e();async function d(){if(!(s||l||!u()||!o&&!a?.waiting)){s=!0;try{if(await t(),!u())return;o?(l=!0,n(),location.reload()):a?.waiting?.postMessage(`activate`)}finally{s=!1}}}function f(){r.controller?.postMessage(`build`)}r.addEventListener(`message`,e=>{e.source===r.controller&&Number(e.data?.poBuild)>i&&(o=!0,d())}),r.addEventListener(`controllerchange`,f);function p(){let e=a?.installing;e?.addEventListener(`statechange`,()=>{e.state===`installed`&&setTimeout(d,100)})}async function m(){if(!(document.hidden||c||l)){c=!0;try{a||(a=await r.register(`./sw.js`,{scope:`./`,updateViaCache:`none`}),a.addEventListener(`updatefound`,p),p()),f(),!a.waiting&&!a.installing&&navigator.onLine&&await a.update()}catch{}finally{c=!1,d()}}}setInterval(()=>{(o||a?.waiting)&&d()},1500),setInterval(m,6e4),window.addEventListener(`online`,m),window.addEventListener(`pageshow`,e=>{e.persisted&&m()}),document.addEventListener(`visibilitychange`,m),m()}var o2=()=>Math.max(innerWidth,innerHeight),s2=()=>Math.min(innerWidth,innerHeight),c2=(e,t)=>innerWidth<innerHeight?{x:t,z:innerWidth-e}:{x:e,z:t};function l2(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#76899d`,t.fillRect(0,0,1024,1024);for(let e=0;e<6800;e++){let n=w(e*3)*1024,r=w(e*3+1)*1024,i=e<150?w(e+7)*99+27:w(e+7)**4*24+1;for(let a of[0,n<i?1024:-1024])for(let o of[0,r<i?1024:-1024]){let s=n+a,c=r+o;if(s+i<0||c+i<0||s-i>1024||c-i>1024)continue;let l=t.createRadialGradient(s,c,0,s,c,i),u=e%2?`39,56,78`:`209,213,213`;l.addColorStop(0,`rgba(`+u+`,`+(e<150?.17:.13)+`)`),l.addColorStop(1,`rgba(`+u+`,0)`),t.fillStyle=l,t.fillRect(s-i,c-i,i*2,i*2)}}for(let e=0;e<92;e++){let n=1.5+w(e+880)**6*24,r=32+w(e)*960,i=32+w(e+330)*960,a=t.createRadialGradient(r-n*.14,i-n*.14,0,r,i,n);a.addColorStop(0,`#3342566a`),a.addColorStop(.59,`#394e6258`),a.addColorStop(.76,`#bbc7cc54`),a.addColorStop(1,`#bac6d100`),t.fillStyle=a,t.fillRect(r-n,i-n,n*2,n*2)}let n=t.getImageData(0,0,1024,1024);for(let e=0;e<n.data.length;e+=4){let t=(w(e)-.5)*18;for(let r=0;r<3;r++)n.data[e+r]+=t}t.putImageData(n,0,0);let r=new uf(e);return r.wrapS=r.wrapT=sn,r.repeat.set(16,16),r.colorSpace=na,r.anisotropy=4,r}function u2(e){let t=[],n=[],r=[];for(let i of[!1,!0]){let a=i?480:132,o=i?0:-780,s=i?0:-620-w(e)*130,c=i?[[2450,0],[2670,.2],[2800,.47],[2850,.53],[3090,1],[3500,.72],[3880,0]]:[[220,0],[190,.16],[179,.41],[155,.45],[149,.7],[119,.76],[110,.96],[80,1],[46,.92],[0,.93]],l=t.length/3;for(let u=0;u<c.length;u++)for(let d=0;d<a;d++){let f=d/a*2*Math.PI,p=e+d,[m,h]=c[u],g=Math.sin(f*9)+.6*Math.sin(f*23)+.4*Math.sin(f*39),_=i?108+g*33+w(p)*65:84+g*16+w(p)*12,v=m+(i?g*98+w(p)*125:Math.min(m,220-m)*(.1*g+.13*w(p))),y=m===0?78:h*_+(h?w(p+u*99)*(i?19:4):-.5);t.push(o+Math.cos(f)*v,y,s+Math.sin(f)*v);let b=new pc(i?9413309:[6846345,7964312,4478321,8687775,5859198,8754087,5859713,0xa2adba,7965600,0x99a6b7][u]);if(b.multiplyScalar(.7+.42*w(p+1e3*u)),n.push(b.r,b.g,b.b),u){let e=l+u*a+d,t=l+u*a+(d+1)%a;i?r.push(e-a,t-a,e,e,t-a,t):r.push(e-a,e,t-a,e,t,t-a)}}}let i=new pu;i.setAttribute(`position`,new El(t,3)),i.setAttribute(`color`,new El(n,3)),i.setIndex(r);let a=new gd(i,new np({vertexColors:!0,flatShading:!0,side:2}));return a.receiveShadow=!0,a}function d2(e){let t=new hf(1,288),n=t.getAttribute(`position`);for(let t=1;t<n.count;t++){let r=n.getX(t),i=-n.getY(t),a=D(Math.atan2(i,r),e);n.setXY(t,r*a,-i*a)}return t}var f2=`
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
}`,p2=[5563615,0xbfa2ff,7525631,0xffb275,7534021,0xeab378,0xaaa0ff,0xff9ade];function m2(e,t,n,r,i,a){let o=t.b,s=g(t.k),c=v(t.k).width,l=b(t,o);if(!c)return;let u=Math.atan2(o.z-t.z,o.x-t.x),d=Math.cos(u),f=Math.sin(u),p=(n,r,i,a,o,s,c,l=0,p=0)=>e.box(t.x+d*n-f*r,i,t.z+f*n+d*r,a,o,s,c,u,p,l);function m(e,t,n){let o=t-e,l=(e+t)/2,u=n===1?4:.14;if(n<0){if(a)for(let n=e;n<t;n+=Math.max(10,o/120))p(n,0,.1,5,.2,c*.48,p2[s],-1);for(let n of[e,t])p(n,0,0,3,3,c,2503753),p(n,0,3,3,.3,c,p2[s],-1)}else{if(n===1)for(let n=e+5;n<t;n+=Math.max(32,o/80))p(n,0,0,2.6,3.5,c*.66,5663620),p(n,0,3.2,4,.4,c,0x9bb0c0);if(s===0&&!n){p(l,0,0,o,.11,c,6715527);for(let e of[-.34,0,.34])p(l,e*c,.11,o,.014,c*.19,6199202,a?-.58:-.2),p(l,e*c,.124,o,.018,c*(i?.047:a?.12:.075),6870757,a?-1:-.48);if(r)for(let n=e+2;n<t;n+=Math.max(11,o/75))for(let e of[-1,1])p(n,e*c*.48,.12,1.2,.085,.14,0x9fe5e0,-.7);if(r)for(let n=e+6;n<t-1;n+=Math.max(10,o/100))p(n,0,.11,.085,.008,c,3689045)}else{p(l,0,n?3.45:0,o+.03,n?.55:u,c,s>=4?1450548:3426138);for(let n of[e,t])p(n,0,u-.1,c,.11,c,3360861,0,c*.35);for(let e of[-1,1]){let t=e*c*.431;p(l,t,u,o,.065,i?.15:Math.min(c*.102,.75),p2[s],-1),(r||n)&&p(l,e*c*.48,u,o,n?.78:.13,c*.04,9676727),s>=4&&p(l,e*c*.18,u,o,.23,.55,0xc1d4e5)}if((s===2||s===3)&&p(l,0,u,o,s===3?.36:.14,s===3?2.3:.7,8491939),s===3)for(let n=e+10;n<t;n+=Math.max(50,o/80))p(n,0,u+.36,7,.08,1.8,0xffc78b,-.4);if(r){for(let n=e+3;n<t-2;n+=Math.max(s===0?6:12,o/90))if((s===1||s>=4)&&p(n,0,u,.28,.08,c*.68,6585494),s===2||s===3)for(let e of[-1,1])p(n,e*c*.225,u,4,.04,.25,0xc7dbdf);for(let n=e+8;n<t-3;n+=Math.max(18,o/32)){let e=c*.46;p(n,e,u,.28,.86,.32,5465727),p(n,e,u+.86,.31,.13,.34,8650739,-1)}}}}}if(!t.layer)m(0,l,0);else{let e=Math.min(2048,Math.ceil(l/2.5)),r=0,i=oe(t,.5/e,n);for(let a=1;a<=e;a++){let o=a===e?99:oe(t,(a+.5)/e,n);o!==i&&(m(r,l*a/e,i),r=l*a/e,i=o)}}}function h2(e,t,n,r,i,a){let o=b(t,r)<.01?t.b:t,s=b(n,r)<.01?n.b:n,c=Math.atan2(o.z-r.z,o.x-r.x),l=Math.atan2(s.z-r.z,s.x-r.x);if(Math.abs(Math.sin(c-l))<.001||Math.min(b(o,r),b(s,r))<i)return;let u=Math.sign(Math.sin(l-c)),d=(e,t)=>({x:r.x+i*(Math.cos(e)*.51-Math.sin(e)*t),z:r.z+i*(Math.sin(e)*.51+Math.cos(e)*t)});e.box(r.x,.15,r.z,i,.015,i,6715527,c,i*.24);for(let t of[-.34,0,.34]){let n=d(c,t*u),o=d(l,-t*u),s=Array.from({length:7},(e,i)=>{let a=i/6,s=S(r,S(n,o,.5),t*.85);return S(S(n,s,a),S(s,o,a),a)});for(let t=1;t<s.length;t++){let n=s[t-1],r=s[t];e.box((n.x+r.x)/2,.17,(n.z+r.z)/2,b(n,r)+i*.024,.018,i*.065,6870757,Math.atan2(r.z-n.z,r.x-n.x),0,a?-1:-.48)}}}function g2(e,t,n,r,i,a,o){let s=n.around(t);if(t.k!==`R8`&&o<1.6)for(let[n,a]of[t,t.b].entries()){if(Array.from(s).some(e=>{if(e===t||r.has(I(t.id,e.id)))return!1;let n=se(t,e,i);return n&&b(a,S(t,t.b,n[0]))<.51*v(t.k).width+.2})||oe(t,n,i))continue;let o=v(t.k).width*.37,c=b(t,t.b);for(let n of[-1,1]){let r=a.x+n*o*(t.b.z-t.z)/c,i=a.z-n*o*(t.b.x-t.x)/c;e.box(r,.12,i,.32,1,.32,3359314),e.box(r,1.12,i,.32,.23,.32,0xffcc94,0,0,-.35)}}for(let n of s){if(t===n||n.b&&t.id>n.id)continue;let c=se(t,n,i);if(!c)continue;let l=S(t,t.b,c[0]),u=r.has(I(t.id,n.id)),d=oe(t,c[0],i)===1?4.25:.25;if(!n.b&&!a&&!u)continue;let f=v(t.k).width;if(!u&&t.k===`R1`&&n.k===`R1`&&n.b&&(c[0]===0||c[0]===1)&&(b(l,n)<.01||b(l,n.b)<.01)&&!Array.from(s).some(e=>e!==t&&e!==n&&e.b&&b(l,S(e,e.b,te(l,e)))<.01)&&h2(e,t,n,l,f,a),!u&&t.curve&&n.curve&&t.stroke===n.stroke)continue;if(n.b&&!u&&(t.k!==`R1`||n.k!==`R1`)){let t=Math.min(f,v(n.k).width);e.box(l.x,d,l.z,t,.025,t,3691368,0,t*.35)}if(!a&&!u)continue;let p=Math.max(u?5:3,o*(u?10:6));if(e.box(l.x,d+.03,l.z,p,.09,p,860724,0,p*.34),u)for(let t of[-1,1])e.box(l.x,d+.14,l.z,p*.8,.1,p*.16,0xff5b42,t*Math.PI/4,0,-1);else e.box(l.x,d+.14,l.z,p*.61,.1,p*.61,7405535,0,p*.21,-1)}}function _2(e){let t=new Ty,n=e?13:4;t.box(0,.15,0,n,.65,1.95,4546166,0,.38),t.box(0,.8,0,n-.35,.74,1.8,1652047,0,.38),t.box(0,1.54,0,n-.48,.14,1.8,0xe7f4ff,0,.4);for(let e of[-1,1])t.box(0,.71,e*.97,n-.45,.11,.07,4779263,0,0,-1),t.box(n*.5,.5,e*.6,.09,.19,.44,0xbfffff,0,0,-1),t.box(-n*.5,.48,e*.6,.09,.16,.37,0xf55338,0,0,-1);return t.mesh()}function v2(e){e<0&&(e=-e-2);let t=new ep({side:1,depthWrite:!1,uniforms:{offset:{value:(e%11-5)*.05}},vertexShader:`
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
 gl_FragColor=vec4(c,1.);}`});return new gd(new vf(9e3,32,20),t)}function y2(e){e.traverse(e=>{e instanceof gd&&(e instanceof tf&&e.dispose(),e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),e.clear()}var b2=e=>Math.min(6,Math.max(.38,e*.24));function x2(e,t,n){if(!t.add.some(e=>/^[HWC]/.test(e.k)))return;let r=new ae(t.add,n,new Set(t.remove.map(e=>e.id))),i=new Set(e.cuts);for(let e of t.cuts)i.delete(e)||i.add(e);for(let n of t.add)if(/^[HWC]/.test(n.k)&&![...r.around(n)].some(t=>t.b&&!i.has(I(n.id,t.id))&&se(n,t,O(e))))throw Error(`frontage`)}function S2(e,t,n,r,i=0,a){let o=[],s=new ae([],t,a?new Set([a.id]):void 0),c=t.visible(e.cam,r+340,e.items).filter(t=>t.b&&/^R[1-4]$/.test(t.k)&&F(e.cam,t)<=r+320).sort((t,n)=>F(e.cam,t)-F(e.cam,n)||t.id-n.id),l=1600;for(let t of c){let c=t.x>t.b.x||t.x===t.b.x&&t.z>t.b.z,u=c?t.b:t,d=c?t:t.b,f=Math.sign(d.x-u.x),p=Math.sign(d.z-u.z),m=f&&p&&Math.abs(d.x-u.x)!==Math.abs(d.z-u.z),h=Math.max(Math.abs(d.x-u.x),Math.abs(d.z-u.z)),g=te(e.cam,t),_=(c?1-g:g)*h;for(let c of[-1,1]){let g=-p*c,x=f*c,S={x:0,z:0,k:n,r:((x?x>0?2:0:g>0?1:3)+i)%4,id:a?.id??-1,seed:0},[w,T]=C(S),E=!!(f&&p),D=E?Math.min(w,T):f?w:T,k=(Math.abs(g)*w+Math.abs(x)*T+v(t.k).width*Math.hypot(g,x))/2,A=Math.ceil(k/2.5)*2.5,j=g*(E?y(A/2):A),M=x*(E?A-y(A/2):A),N=y(Math.min(h,D)/2),ee=Math.max(0,Math.floor((_-r-320-N)/D));for(let n=N+ee*D;n<=Math.min(h,_+r+320);){if(--l<0||o.length>=240)return o;let i=(d.x-u.x)/h,f=(d.z-u.z)/h,p=(Math.abs(f)*w+Math.abs(i)*T+v(t.k).width*Math.hypot(i,f))/2/(i*i+f*f),g={...S,x:y(u.x+n*i+(m?-c*f*p:j)),z:y(u.z+n*f+(m?c*i*p:M)),id:-1-o.length},_=!1;if(b(g,e.cam)<=r+Math.max(w,T)&&se(t,g,O(e))&&(!a||!e.cuts.includes(I(a.id,t.id))))try{_=!z(e,g,s).length}catch{}_&&(s.add(g),o.push(g)),n+=_?D:Math.max(5,y(D/10))}}}return o}function C2(e,t,n){let r,i=1/0;for(let a of t){let t=F(e,a);if(t>n)continue;let o=t*1e3+b(a,e);o<i&&(i=o,r=a)}return r}function w2(e,t,n,r,i){if(n===`R8`)return e;let a=de(e,t,n,r,i);if(a!==e)return a;let o=e,s=r+1e-6,c=v(n).width/2,l=c+r;for(let n of t.keys([e.x-l,e.z-l,e.x+l,e.z+l]))for(let r of t.cells.get(n)??[]){if(r.b||r.k[0]===`T`)continue;let[t,n]=C(r);for(let a of[`x`,`z`]){let l=a===`x`?`z`:`x`,u=(a===`x`?t:n)/2,d=(a===`x`?n:t)/2,f=e[a]<r[a]?-1:1,p=r[a]+f*Math.ceil((u+c)/2.5)*2.5,m={...e,[a]:p};if(i){let t=e[a]-i[a];if(!t||t*(p-i[a])<=0)continue;m[l]=y(e[l]+(p-e[a])*(e[l]-i[l])/t)}if(Math.abs(m[l]-r[l])>d)continue;let h=b(m,e);h<s&&(s=h,o=m)}}return o}function T2(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.round(Math.atan2(r,n)*4/Math.PI)*Math.PI/4,a=n*Math.cos(i)+r*Math.sin(i);return x(y(e.x+a*Math.cos(i)),y(e.z+a*Math.sin(i)))}function E2(e,t,n,r,i){if(i<2500)return;let a=Math.max(Math.abs(r.x-n.x),Math.abs(r.z-n.z))/2.5;if(!a)return;let o=(r.x-n.x)/a,s=(r.z-n.z)/a,c=P(Math.floor((i+.5)/(Math.hypot(o,s)*1e3)),0,a);for(;c>0;){let r=ye(e,t,n,0,x(n.x+o*c,n.z+s*c));if(r.mm<=i)return r;c-=Math.max(1,Math.floor((r.mm-i)/(Math.hypot(o,s)*3e3)))}}function e4(e,t,n,r,i){let a=i,o=n;for(let s of r.keys([e.x-100,e.z-100,e.x+100,e.z+100]))for(let c of r.cells.get(s)||[]){if(!c.b||c.k===`R8`||F(e,c)>95)continue;let r=Math.sign(c.b.x-c.x),s=Math.sign(c.b.z-c.z),l=y(((t.x-e.x)*r+(t.z-e.z)*s)/(r*r+s*s)),u=x(e.x+l*r,e.z+l*s),d=b(u,t);Math.abs(l)>=10&&d<a&&d<=b(n,t)+i*.2&&(a=d,o=u)}return o}function t4(e,t,n,r,i,a){if(!/^R[2-4]$/.test(n)||b(r,i)<10)return;let o={...r,b:i,k:n,r:0,id:-1,seed:0},s=[...t.around(o)].filter(e=>e.b&&/^R[1-3]$/.test(e.k)&&g(e.k)<g(n)&&(e.b.x-e.x)*(i.z-r.z)===(e.b.z-e.z)*(i.x-r.x)&&(e.x-r.x)*(i.z-r.z)===(e.z-r.z)*(i.x-r.x)&&Math.abs(te(e,o)-te(e.b,o))*b(r,i)>=Math.min(10,b(e,e.b)*.5));if(!s.length)return;let c=be();c.remove=s.slice();for(let r of s){let i={...ye(e,n,r,0,r.b),id:r.id};for(let n of z(e,i,t)){if(!a||n.b)throw Error(`narrow`);c.remove.includes(n)||c.remove.push(n)}c.add.push(i)}return c}function n4(e,t,n,r){let i=n.b,a=Math.sign(i.x-n.x),o=Math.sign(i.z-n.z),s=Math.max(Math.abs(i.x-n.x),Math.abs(i.z-n.z)),c=a*a+o*o,l=v(n.k).width/2*Math.sqrt(c),u=e=>Math.ceil(e/2.5)*2.5,d=1/0,f=-1/0,p=1/0,m=-1/0;for(let e of r){if(e.b)throw Error(`blocked`);let[t,r]=C(e),i=e.x-n.x,s=e.z-n.z,h=(a*i+o*s)/c,g=(a*s-o*i)/c,_=((Math.abs(a)*t+Math.abs(o)*r)/2+l)/c,v=((Math.abs(o)*t+Math.abs(a)*r)/2+l)/c;d=Math.min(d,-u(_-h)),f=Math.max(f,u(h+_)),p=Math.min(p,-u(v-g)),m=Math.max(m,u(g+v))}let h=(e,t)=>x(n.x+a*e-o*t,n.z+o*e+a*t);for(let r of[p,m].sort((e,t)=>Math.abs(e)-Math.abs(t)))for(let i of[!1,!0]){let a=i?0:Math.abs(r),o=h(0,0),c=h(s,0),l=[];d>=0&&(!a||d>=a)?l.push(o,h(d-a,0),h(d,r)):d>=0?l.push(o,h(0,r)):l.push(h(0,r)),f<=s&&f+a<=s?l.push(h(f,r),h(f+a,0),c):f<=s?l.push(h(s,r),c):l.push(h(s,r));let u=[];try{for(let r=1;r<l.length;r++){if(!b(l[r-1],l[r]))continue;let i=ye(e,n.k,l[r-1],0,l[r]);if(z(e,i,t).length)throw Error(`blocked`);u.push(i)}if(u.length)return u}catch{}}throw Error(`blocked`)}function r4(e,t,n,r,i){let a=be(),o=new ae([],t),s=0,c=0,l=r[0],u=!1,d=e.stock[n]||0;for(let t of r.slice(1)){let r=T2(l,t);if(!b(l,r))continue;let f=ye(e,n,l,0,r),p=z(e,f,o);if(p.some(e=>!!e.b))throw Error(`blocked`);let m=p.length&&!i?n4(e,o,f,p):[f];if(a.add.length&&b(l,m[0]))throw Error(`blocked`);for(let t of m){if(c+=t.mm,u)continue;let r=t.mm<=d-s?t:E2(e,n,t,t.b,d-s);if(r!==t&&(u=!0),!r)continue;let l=z(e,r,o);if(l.some(e=>e.b||!i))throw Error(`blocked`);for(let e of l)a.remove.includes(e)||a.remove.push(e);a.add.push(r),o.add(r),s+=r.mm}l=m.at(-1).b}return{d:a,used:s,missing:Math.max(0,c-d)}}function i4({a:e,b:t,pin:n}){let r=b(e,t);if(r<5)throw Error(`arcSize`);let i=S(e,t,P(((n.x-e.x)*(t.x-e.x)+(n.z-e.z)*(t.z-e.z))/(r*r),.12,.88)),a=(t.x-e.x)/r,o=(t.z-e.z)/r,s=(n.z-e.z)*a-(n.x-e.x)*o,c=x(i.x-o*s,i.z+a*s),l=[e];if(Math.abs(s)>=.25){let n=Math.min(32,Math.max(3,Math.ceil(Math.sqrt(Math.abs(s)/1.6))));for(let r of[-1,1])for(let c=1;c<=n&&(r!==1||c!==n);c++){let u=r===-1?c/n-1:c/n,d=S(i,r<0?e:t,Math.abs(u)),f=s*(1-u*u);l.push(x(d.x-o*f,d.z+a*f))}}return l.push(t),{points:l,handle:c}}function a4(e,t,n,r){let i={...n,b:r,k:t,id:-1,r:0,seed:0},a=[];for(let o of e.around(i)){if(!o.b||o.k===`R8`||o.k!==t&&(+t[1]>=5||+o.k[1]>=5)||o.curve||(n.x===r.x?o.x!==n.x||o.b.x!==n.x:o.z!==n.z||o.b.z!==n.z))continue;let e=te(o,i),s=te(o.b,i);e!==s&&a.push([Math.min(e,s),Math.max(e,s)])}let o=[],s=0;for(let[e,t]of[...a.sort((e,t)=>e[0]-t[0]),[1,1]])e>s&&o.push([S(n,r,s),S(n,r,e)]),s=Math.max(s,t);return o}function o4(e,t,n,r){let i=r.x-n.x,a=r.z-n.z,o=145+v(t).width;if(Math.min(Math.abs(i),Math.abs(a))<75+v(t).width)throw Error(`gridSize`);let s=Math.max(1,Math.floor(Math.abs(i)/o)),c=Math.max(1,Math.floor(Math.abs(a)/o));if(Math.max(s,c)>12)throw Error(`gridLimit`);let l=[];for(let a=0;a<=s;a++){let o=y(n.x+i*a/s);l.push(...a4(e,t,x(o,n.z),x(o,r.z)))}for(let i=0;i<=c;i++){let o=y(n.z+a*i/c);l.push(...a4(e,t,x(n.x,o),x(r.x,o)))}return{edges:l,cols:s,rows:c}}function s4(e,t,n,r,i){let a=de(t,n,r,i);return a!==t&&b(e,a)>=5?a:void 0}function c4(e,t,n,r,i,a){let o=be(),s=0,c=!1,l=new Set;for(let[u,d]of r){if(b(u,d)<.01)continue;let r=ye(e,n,u,0,d,i);i&&(r.curve=!0);for(let n of z(e,r,t))n.b||!a?c=!0:l.add(n);o.add.push(r),s+=r.mm}return o.remove=[...l],{d:o,used:s,blocked:c||!o.add.length,missing:Math.max(0,s-(e.stock[n]||0))}}function l4(e){let t=e.add.filter(e=>e.b&&e.k!==`R8`);if(t.length)for(let e of t)e.stroke=t[0].id}function u4(e,t){let n=new Set(t.flatMap(e=>e.b&&e.stroke!==void 0?[e.stroke]:[])),r=new Set(t);if(n.size)for(let t of e)t.b&&t.stroke!==void 0&&n.has(t.stroke)&&r.add(t);return[...r]}var d4=`HWCRT`,f4=13;function p4(e,t){let n={},r=[],i=e.worlds.map((e,i)=>{if(e.items.length<2048)return e;if(t.get(e.id)===e.items)r.push(i);else{let t=new Float64Array(f4*e.items.length),r=0;for(let n of e.items)t[r++]=n.id,t[r++]=d4.indexOf(n.k[0]),t[r++]=+n.k[1],t[r++]=n.x,t[r++]=n.z,t[r++]=n.r,t[r++]=n.seed,t[r++]=n.b?.x??NaN,t[r++]=n.b?.z??NaN,t[r++]=n.mm??NaN,t[r++]=n.layer??NaN,t[r++]=n.stroke??NaN,t[r++]=n.curve===void 0?NaN:Number(n.curve);n[i]=t}return{...e,items:[]}});return{book:{...e,worlds:i},geometry:n,unchanged:r}}var m4=e=>new Map(e.worlds.map(e=>[e.id,e.items])),h4="(function(){var e={version:`2.0-RC1`,catalog:{7:[{tier:1,width:70,depth:70,seats:20,price:800,height:12,out:1,workHours:3.6,shopHours:1.8,jobG:9,shopG:5,appeal:1},{tier:2,width:80,depth:110,seats:70,price:2850,height:21,out:.96667,workHours:3.95,shopHours:2.15,jobG:9.33333,shopG:5.33333,appeal:1.03},{tier:3,width:120,depth:120,seats:250,price:10330,height:38,out:.93333,workHours:4.3,shopHours:2.5,jobG:9.66667,shopG:5.66667,appeal:1.06},{tier:4,width:140,depth:180,seats:900,price:37800,height:68,out:.9,workHours:4.65,shopHours:2.85,jobG:10,shopG:6,appeal:1.09},{tier:5,width:180,depth:210,seats:3200,price:136530,height:121,out:.86667,workHours:5,shopHours:3.2,jobG:10.33333,shopG:6.33333,appeal:1.12},{tier:6,width:220,depth:250,seats:11500,price:498330,height:216,out:.83333,workHours:5.35,shopHours:3.55,jobG:10.66667,shopG:6.66667,appeal:1.15},{tier:7,width:280,depth:300,seats:42e3,price:1848e3,height:384,out:.8,workHours:5.7,shopHours:3.9,jobG:11,shopG:7,appeal:1.18}]},roads:[{id:0,name:`歩道`,width:5,kph:5,cap:40,Gm:1,terminal:0,access:`ground`,wait:0},{id:1,name:`浮遊路`,width:10,kph:20,cap:180,Gm:5,terminal:0,access:`ground`,wait:.025},{id:2,name:`幹線`,width:20,kph:45,cap:800,Gm:20,terminal:0,access:`ground`,wait:.055},{id:3,name:`高速`,width:35,kph:110,cap:3600,Gm:90,terminal:0,access:`bridge`,wait:.1},{id:4,name:`磁気鉄道`,width:12,kph:180,cap:15e3,Gm:180,terminal:65e3,access:`bridge`,wait:.12},{id:5,name:`掘削軌道`,width:10,kph:140,cap:11e3,Gm:240,terminal:8e4,access:`rock`,wait:.15},{id:6,name:`リニア`,width:14,kph:520,cap:45e3,Gm:620,terminal:45e4,access:`bridge`,wait:.2},{id:7,name:`転移`,width:0,kph:0,cap:2500,Gm:0,terminal:18e5,access:`pair`,wait:.03}],skills:[{id:`yield`,base:1550,growth:1.95,gain:.045,max:16},{id:`settle`,base:350,growth:1.85,gain:.14,max:14},{id:`work`,base:950,growth:1.92,gain:.06,max:16},{id:`shop`,base:850,growth:1.92,gain:.06,max:16},{id:`speed`,base:600,growth:1.9,gain:.12,max:12},{id:`capacity`,base:850,growth:1.9,gain:.17,max:14},{id:`turn`,base:650,growth:1.9,gain:.08,max:14}],seedCash:6e3,landG:1600,firstLandG:5,landStep:8,side:40,work:.09,shop:.14,baseShop:.42,fillHours:.65,special:{baseRatio:.6,growth:1.75,gain:.035,max:10},discount:{baseRatio:.08,growth:1.28,gain:.01,max:10},targetHours:24,knee:70,alpha:.32,factor:7.5,cost:{yield:[1550,3023,5894,11494,22412,43703,85220,166179,324048,631893,1232191,2402772,4685404,9136538,17816249,34741685],settle:[350,648,1198,2217,4100,7585,14032,25958,48023,88842,164356,304059,562509,0xfe100],work:[950,1824,3503,6724,12911,24788,47592,91377,175442,336849,646750,1241759,2384177,4577619,8789028,16874933],shop:[850,1632,3134,6017,11552,22179,42583,81758,156975,301391,578671,1111048,2133211,4095764,7863867,0xe66300],speed:[600,1140,2166,4116,7820,14857,28228,53633,101902,193613,367864,698942],capacity:[850,1615,3069,5831,11078,21047,39989,75980,144361,274285,521141,990168,1881318,3574504],turn:[650,1235,2347,4459,8471,16095,30580,58102,110394,209748,398520,757187,1438655,2733444],S1:[480,840,1470,2573,4502,7879,13787,24128,42223,73890],D1:[64,82,105,135,172,220,282,361,462,591],S2:[1710,2993,5237,9165,16038,28067,49117,85954,150419,263232],D2:[228,292,374,479,613,784,1003,1284,1643,2103],S3:[6198,10847,18982,33218,58131,101729,178025,311543,545201,954101],D3:[827,1058,1354,1734,2219,2840,3635,4653,5955,7623],S4:[22680,39690,69458,121551,212714,372249,651436,1140012,1995021,3491287],D4:[3024,3871,4955,6342,8118,10391,13300,17024,21791,27892],S5:[81918,143357,250874,439030,768302,1344528,2352923,4117615,7205826,0xc06a93],D5:[10923,13981,17896,22906,29320,37530,48038,61488,78705,100742],S6:[298998,523247,915682,1602443,2804275,4907480,8588090,0xe553a6,26301025,46026794],D6:[39867,51029,65318,83606,107016,136980,175335,224428,287268,367703],S7:[1108800,1940400,3395700,5942475,0x9eae64,18198830,31847952,55733916,97534353,0xa2c72be],D7:[147840,189236,242222,310043,396855,507975,650208,832266,1065300,1363584]}};let t=[800,3600,22e3,15e4,11e5,84e5,64e6],n=[1,5,24,125,320,400,1250,0],r=[0,0,0,0,12e4,16e4,12e5,48e5],i=[[100,7200],[1e3,66e3],[1e4,6e5],[1e5,55e5]],a={yield:[6e3,2.15,16],settle:[900,2.05,14],work:[3200,2.05,16],shop:[2e3,2.05,16],speed:[900,2.25,12],capacity:[1500,2.15,14],turn:[1800,2.15,14],link:[1600,2.45,10],train:[72e3,2.1,10],workshop:[30,1.29,10],local:[1200,2.4,10],relay:[18e3,2.25,10],duet:[24e3,2.3,10]};for(let[n,r]of t.entries()){let t=n+1;a[`S`+t]=[r*.8,1.7,e.special.max],a[`A`+t]=[r*.6,1.65,e.special.max],a[`P`+t]=[r*.2,1.12,e.special.max],a[`I`+t]=[r*.15,1.4,e.special.max]}let o=Object.fromEntries(Object.entries(a).map(([e,[t,n,r]])=>[e,Array.from({length:r},(e,r)=>Math.round(t*n**r))])),s=e.roads.map((e,t)=>({...e,Gm:n[t],terminal:r[t]})),c=e.catalog[7].map((e,n)=>({...e,price:t[n]}));function l(e,t){let n=f(t).seats;return n+Math.round(n*(e.lv[`A`+t[1]]||0)/20)}function u(t){let n=0n;for(let r=1;r<=7;r++){let i=`D`+r;if(Object.hasOwn(t.lv,i)){for(let r of e.cost[i].slice(0,t.lv[i]))n+=BigInt(r);delete t.lv[i]}}let r=BigInt(t.spent);return n>r&&(n=r),t.spent=String(r-n),t.cash=String(BigInt(t.cash)+n),n}let d=e=>e.slice(1)-1,f=e=>c[d(e)],p=e=>s[d(e)],m=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function h(e){let[t,n]=e.k[0]==`R`?[p(e.k).width,p(e.k).width]:e.k[0]==`T`?[15,15]:[f(e.k).width,f(e.k).depth];return e.r%2?[n,t]:[t,n]}var g=Uint8Array,_=Uint16Array,v=Int32Array,ee=new g([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),te=new g([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),y=new g([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),b=function(e,t){for(var n=new _(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new v(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},x=b(ee,2),ne=x.b,S=x.r;ne[28]=258,S[258]=28;for(var C=b(te,0),w=C.b,T=C.r,E=new _(32768),D=0;D<32768;++D){var O=(D&43690)>>1|(D&21845)<<1;O=(O&52428)>>2|(O&13107)<<2,O=(O&61680)>>4|(O&3855)<<4,E[D]=((O&65280)>>8|(O&255)<<8)>>1}for(var k=(function(e,t,n){for(var r=e.length,i=0,a=new _(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new _(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new _(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[E[d]>>c]=l}else for(s=new _(r),i=0;i<r;++i)e[i]&&(s[i]=E[o[e[i]-1]++]>>15-e[i]);return s}),A=new g(288),D=0;D<144;++D)A[D]=8;for(var D=144;D<256;++D)A[D]=9;for(var D=256;D<280;++D)A[D]=7;for(var D=280;D<288;++D)A[D]=8;for(var j=new g(32),D=0;D<32;++D)j[D]=5;var M=/*#__PURE__*/ k(A,9,0),N=/*#__PURE__*/ k(A,9,1),P=/*#__PURE__*/ k(j,5,0),F=/*#__PURE__*/ k(j,5,1),I=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},L=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},R=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},z=function(e){return(e+7)/8|0},B=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new g(e.subarray(t,n))},V=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],H=function(e,t,n){var r=Error(t||V[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,H),!n)throw r;return r},U=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,_=t.n;if(!i||u&&!p)return s?new g(0):n.subarray(0,t.b||0);s&&(n=new g(i*3));var v=function(e){var t=n.length;if(e>t){var r=new g(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=L(e,d,1);var b=L(e,d+1,3);if(d+=3,!b){var x=z(d)+4,S=e[x-4]|e[x-3]<<8,C=x+S;if(C>i){c&&H(0);break}l&&v(f+S),n.set(e.subarray(x,Math.min(C,x+n.length-f)),f),t.b=f+=S,t.p=d=C*8,t.f=u;continue}if(b==1)p=N,m=F,h=9,_=5;else if(b==2){var T=L(e,d,31)+257,E=L(e,d+10,15)+4,D=T+L(e,d+5,31)+1;d+=14;for(var O=new g(D),A=new g(19),j=0;j<E;++j)A[y[j]]=L(e,d+j*3,7);d+=E*3;for(var M=I(A),P=(1<<M)-1,V=k(A,M,1),j=0;j<D;){var U=V[L(e,d,P)];d+=U&15;var x=U>>4;if(x<16)O[j++]=x;else{var W=0,G=0;for(x==16?(G=3+L(e,d,3),d+=2,W=O[j-1]):x==17?(G=3+L(e,d,7),d+=3):x==18&&(G=11+L(e,d,127),d+=7);G--;)O[j++]=W}}var re=O.subarray(0,T),K=O.subarray(T);h=I(re),_=I(K),p=k(re,h,1),m=k(K,_,1)}else H(1);if(d>o){c&&H(0);break}}l&&v(f+131072);for(var ie=(1<<h)-1,q=(1<<_)-1,ae=d;;ae=d){var W=p[R(e,d)&ie],J=W>>4;if((d+=W&15)>o){c&&H(0);break}if(W||H(2),J<256)n[f++]=J;else if(J==256){ae=d,p=null;break}else{var Y=J-254;if(J>264){var j=J-257,X=ee[j];Y=L(e,d,(1<<X)-1)+ne[j],d+=X}var Z=m[R(e,d)&q],oe=Z>>4;Z||H(3),d+=Z&15;var K=w[oe];if(oe>3){var X=te[oe];K+=R(e,d)&(1<<X)-1,d+=X}if(d>o){c&&H(0);break}l&&v(f+131072);var se=f+Y;if(f<K){var ce=a-K,le=Math.min(K,se);for(ce+f<0&&H(3);f<le;++f)n[f]=r[ce+f]}for(;f<se;++f)n[f]=n[f-K]}}t.l=p,t.p=ae,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=_)}while(!u&&(l||f<n.length));return f!=n.length&&s?B(n,0,f):n.subarray(0,f)},W=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},G=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},re=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new g(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new _(p+1),h=K(n[d-1],m,0);if(h>t){var r=0,v=0,ee=h-t,te=1<<ee;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)v+=te-(1<<h-m[y]),m[y]=t;else break}for(v>>=ee;v>0;){var b=a[r].s;m[b]<t?v-=1<<t-m[b]++-1:++r}for(;r>=0&&v;--r){var x=a[r].s;m[x]==t&&(--m[x],++v)}h=t}return{t:new g(m),l:h}},K=function(e,t,n){return e.s==-1?Math.max(K(e.l,t,n+1),K(e.r,t,n+1)):t[e.s]=n},ie=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new _(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},q=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},ae=function(e,t,n){var r=n.length,i=z(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},J=function(e,t,n,r,i,a,o,s,c,l,u){W(t,u++,n),++i[256];for(var d=re(i,15),f=d.t,p=d.l,m=re(a,15),h=m.t,g=m.l,v=ie(f),b=v.c,x=v.n,ne=ie(h),S=ne.c,C=ne.n,w=new _(19),T=0;T<b.length;++T)++w[b[T]&31];for(var T=0;T<S.length;++T)++w[S[T]&31];for(var E=re(w,7),D=E.t,O=E.l,N=19;N>4&&!D[y[N-1]];--N);var F=l+5<<3,I=q(i,A)+q(a,j)+o,L=q(i,f)+q(a,h)+o+14+3*N+q(w,D)+2*w[16]+3*w[17]+7*w[18];if(c>=0&&F<=I&&F<=L)return ae(t,u,e.subarray(c,c+l));var R,z,B,V;if(W(t,u,1+(L<I)),u+=2,L<I){R=k(f,p,0),z=f,B=k(h,g,0),V=h;var H=k(D,O,0);W(t,u,x-257),W(t,u+5,C-1),W(t,u+10,N-4),u+=14;for(var T=0;T<N;++T)W(t,u+3*T,D[y[T]]);u+=3*N;for(var U=[b,S],K=0;K<2;++K)for(var J=U[K],T=0;T<J.length;++T){var Y=J[T]&31;W(t,u,H[Y]),u+=D[Y],Y>15&&(W(t,u,J[T]>>5&127),u+=J[T]>>12)}}else R=M,z=A,B=P,V=j;for(var T=0;T<s;++T){var X=r[T];if(X>255){var Y=X>>18&31;G(t,u,R[Y+257]),u+=z[Y+257],Y>7&&(W(t,u,X>>23&31),u+=ee[Y]);var Z=X&31;G(t,u,B[Z]),u+=V[Z],Z>3&&(G(t,u,X>>5&8191),u+=te[Z])}else G(t,u,R[X]),u+=z[X]}return G(t,u,R[256]),u+z[256]},Y=/*#__PURE__*/ new v([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),X=/*#__PURE__*/ new g(0),Z=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new g(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=Y[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,y=a.p||new _(32768),b=a.h||new _(h+1),x=Math.ceil(n/3),ne=2*x,C=function(t){return(e[t]^e[t+1]<<x^e[t+2]<<ne)&h},w=new v(25e3),E=new _(288),D=new _(32),O=0,k=0,A=a.i||0,j=0,M=d;A+2<o;++A){var N=C(A),P=A&32767,F=b[N];if(y[P]=F,b[N]=P,d<=A){var I=o-A;if((O>7e3||j>24576)&&(I>423||!l)){u=J(e,c,0,w,E,D,k,j,M,A-M,u),j=O=k=0,M=A;for(var L=0;L<286;++L)E[L]=0;for(var L=0;L<30;++L)D[L]=0}var R=2,V=0,H=m,U=P-F&32767;if(I>2&&N==C(A-U))for(var W=Math.min(p,I)-1,G=Math.min(32767,A),re=Math.min(258,I);U<=G&&--H&&P!=F;){if(e[A+R]==e[A+R-U]){for(var K=0;K<re&&e[A+K]==e[A+K-U];++K);if(K>R){if(R=K,V=U,K>W)break;for(var ie=Math.min(U,K-2),q=0,L=0;L<ie;++L){var X=A-U+L&32767,Z=X-y[X]&32767;Z>q&&(q=Z,F=X)}}}P=F,F=y[P],U+=P-F&32767}if(V){w[j++]=268435456|S[R]<<18|T[V];var oe=S[R]&31,se=T[V]&31;k+=ee[oe]+te[se],++E[257+oe],++D[se],d=A+R,++O}else w[j++]=e[A],++E[e[A]]}}for(A=Math.max(A,d);A<o;++A)w[j++]=e[A],++E[e[A]];u=J(e,c,l,w,E,D,k,j,M,A-M,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=b,a.p=y,a.i=A)}else{for(var ce=Math.max(o,d+l),A=d;A<ce;A+=65535){var le=A+65535;le>=o&&(c[u/8|0]=l,le=o),u=ae(c,u+1,e.subarray(A,le))}a.i=o}return B(s,0,r+z(u)+i)},oe=/*#__PURE__*/ (function(){for(var e=/* @__PURE__ */ new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),se=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=oe[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},ce=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new g(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return Z(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},le=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},ue=function(e,t){var n=t.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=t.level<2?4:t.level==9?2:0,e[9]=3,t.mtime!=0&&le(e,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),n){e[3]=8;for(var r=0;r<=n.length;++r)e[r+10]=n.charCodeAt(r)}},de=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&H(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},et=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},tt=function(e){return 10+(e.filename?e.filename.length+1:0)};function nt(e,t){t||={};var n=se(),r=e.length;n.p(e);var i=ce(e,t,tt(t),8),a=i.length;return ue(i,t),le(i,a-8,n.d()),le(i,a-4,r),i}function rt(e,t){var n=de(e),r=e.length-n-8,i=et(e);return(r<0||i>r*1032)&&H(6,`invalid gzip data`),U(e.subarray(n,-8),{i:2},t&&t.out||new g(i),t&&t.dictionary)}var it=typeof TextEncoder<`u`&&/*#__PURE__*/ new TextEncoder,at=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{at.decode(X,{stream:!0})}catch{}var ot=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:B(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function st(e,t){if(t){for(var n=new g(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(it)return it.encode(e);for(var i=e.length,a=new g(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new g(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return B(a,0,o)}function ct(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(at)return at.decode(e);var i=ot(e),a=i.s,n=i.r;return n.length&&H(8),a}function lt(e,t=0){let[n,r]=h(e),i=e.b||e;return[Math.min(e.x,i.x)-n/2-t,Math.min(e.z,i.z)-r/2-t,Math.max(e.x,i.x)+n/2+t,Math.max(e.z,i.z)+r/2+t]}function Q(e){if(!e)throw Error(`invalid`)}let $=e=>Number.isSafeInteger(e)&&e>=0,ut=e=>/^(?:[HWC][1-7]|R[1-8]|T[5-8])$/.test(e),dt=e=>Q(Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<2e6);function en(e){dt(e),Q([e.h,e.pitch,e.fov,e.yaw].every(Number.isFinite)&&e.h>=1&&e.h<=2e6&&e.fov>=30&&e.fov<=85&&Math.abs(e.pitch)<=90)}function tn(e,t,n){let r=/* @__PURE__ */ new Set;Q(e.length<=5e5&&Array.isArray(e));for(let t of e){if(Q(ut(t.k)&&$(t.id)&&!r.has(t.id)&&$(t.r)&&t.r<4&&$(t.seed)),t.stroke!==void 0&&Q(t.b&&t.k!==`R8`&&$(t.stroke)),t.curve!==void 0&&Q(t.b&&typeof t.curve==`boolean`),r.add(t.id),dt(t),Q(!!t.b==(t.k[0]===`R`)),t.b&&(dt(t.b),Q($(t.mm)&&(t.mm>0||t.k===`R8`)&&(t.x!==t.b.x||t.z!==t.b.z))),n&&t.b){let n=m(t,t.b);t.k===`R8`?Q(n>=12800&&t.mm===0&&[t,t.b].every(t=>e.some(e=>e.k===`T8`&&m(e,t)<8))):Q(t.mm>=Math.round(n*1e3)&&t.mm<=Math.round(n*3e3))}if(n){let[e,r,i,a]=lt(t);Q(e>=n[0]&&r>=n[1]&&i<=n[2]&&a<=n[3])}}for(let e of t)Q(/^\\d+\\/\\d+$/.test(e)&&e.split(`/`).every(e=>r.has(+e)))}function nn(t){Q((t.terrain===1||t.terrain===2)&&$(t.seed)&&$(t.next)&&typeof t.name==`string`&&t.name.length<=50&&typeof t.play==`boolean`&&typeof t.id==`string`);for(let e of[t.cash,t.spent,t.earned])Q(typeof e==`string`&&/^\\d{1,200}$/.test(e));for(let e of[t.waiting,t.last,t.age,t.high,t.peak,t.frac,...Object.values(t.milestones)])Q(Number.isFinite(e)&&e>=0);Q(t.frac<1&&t.bounds.length===4&&t.bounds.every(Number.isSafeInteger)&&[0,1].every(e=>{let n=t.bounds[e+2]-t.bounds[e];return n>=4e3&&n<=1638400&&n%800==0})),Q(ut(t.tool)),en(t.cam);for(let e of t.views)en(e),Q(typeof e.name==`string`);tn(t.items,t.cuts,t.bounds);for(let[e,n]of Object.entries(t.stock))Q(ut(e)&&$(n));for(let[n,r]of Object.entries(t.lv))Q($(r)&&(Object.hasOwn(o,n)?r<=o[n].length:/^D[1-7]$/.test(n)&&r<=e.cost.D1.length));for(let[e,n]of Object.entries(t.bonus||{}))Q(/^[HWC][1-7]$/.test(e)&&$(n)&&n<100);for(let[e,n]of Object.entries(t.arrivals||{}))Q(/^H[1-7]$/.test(e)&&$(n)&&n<=(t.stock[e]||0));let n=t.journal;if(n!==void 0){Q(!!n&&Array.isArray(n.places)&&n.places.length<=1e3);for(let e of n.places)dt(e),Q(typeof e.name==`string`&&e.name.length<=60);for(let[e,t]of Object.entries(n.built))Q($(+e)&&$(t));for(let[e,t]of Object.entries(n.notes))Q($(+e)&&typeof t==`string`&&t.length<=240);n.bridge&&Q($(n.bridge.m)&&$(n.bridge.pop));for(let[e,t]of Object.entries(n.skyline))Q($(+e)&&Array.isArray(t)&&t.length===96&&t.every($));n.photo&&(en(n.photo.at),Q(typeof n.photo.url==`string`&&n.photo.url.length<5e5&&/^data:image\\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(n.photo.url)))}let r=0;for(let e of t.items)if(Q(e.id<t.next&&(e.stroke===void 0||e.stroke>0&&e.stroke<t.next)),e.k[0]===`H`){let n=t.pop[e.id];Q(Number.isFinite(n)&&n>=0&&n<=l(t,e.k)),r++}Q(Object.keys(t.pop).length===r),t.rewardedThrough!==void 0&&Q(t.rewardedThrough<=t.peak&&i.some(([e])=>e===t.rewardedThrough)),t.epoch&&Q([t.epoch.offset,t.epoch.left,t.epoch.right].every(e=>Number.isFinite(e)&&e>=0)&&t.epoch.offset<=(t.epoch.routing===4?432:128))}function rn(e){let t=JSON.parse(ct(rt(e)));return Q(t.version===2),t.worlds.forEach(e=>{nn(e),u(e)}),t.plans.forEach(e=>tn(e.items,e.cuts)),t}let an=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)});var on=class{db;gen=0;slot=0;fallback=!1;async load(){let e=indexedDB.open(`planet-one-v2`,1);e.onupgradeneeded=()=>e.result.createObjectStore(`book`),this.db=await an(e);let t=this.db.transaction(`book`).objectStore(`book`),[n,r,i]=await Promise.all([`head`,0,1].map(e=>an(t.get(e))));if(!n)return{version:2,worlds:[],active:``,plans:[]};this.gen=n.gen,this.slot=n.slot;try{return rn(this.slot?i:r)}catch{return this.fallback=!0,this.slot=1-this.slot,rn(this.slot?i:r)}}async save(e){let t=nt(st(JSON.stringify(e)),{level:1});rn(t);let n=this.db.transaction(`book`,`readwrite`),r=n.objectStore(`book`),i=1-this.slot,a=this.gen+1;if(((await an(r.get(`head`)))?.gen||0)!==this.gen)throw n.abort(),Error(`conflict`);r.put(t,i);let o=await an(r.get(i));if(o.length!==t.length||o.some((e,n)=>t[n]!==e))throw n.abort(),Error(`invalid`);r.put({slot:i,gen:a},`head`),await new Promise((e,t)=>{n.oncomplete=()=>e(),n.onabort=()=>t(n.error)}),this.gen=a,this.slot=i}};function sn(e,t){for(let n of e.unchanged){let r=e.book.worlds[n],i=t.get(r.id);if(!i)throw Error(`invalid`);r.items=i}for(let[t,n]of Object.entries(e.geometry)){let r=e.book.worlds[Number(t)].items;for(let e=0;e<n.length;e+=13){let t={id:n[e],k:`HWCRT`[n[e+1]]+n[e+2],x:n[e+3],z:n[e+4],r:n[e+5],seed:n[e+6]};Number.isNaN(n[e+7])||(t.b={x:n[e+7],z:n[e+8]}),Number.isNaN(n[e+9])||(t.mm=n[e+9]),Number.isNaN(n[e+10])||(t.layer=n[e+10]),Number.isNaN(n[e+11])||(t.stroke=n[e+11]),Number.isNaN(n[e+12])||(t.curve=!!n[e+12]),r.push(t)}}return e.book}let cn=e=>new Map(e.worlds.map(e=>[e.id,e.items])),ln=new on,un=/* @__PURE__ */ new Map;self.onmessage=async({data:e})=>{try{if(e===null){let e=await ln.load();un=cn(e),self.postMessage({book:e,fallback:ln.fallback})}else{let t=sn(e,un);await ln.save(t),un=cn(t),self.postMessage({ok:!0})}}catch(e){self.postMessage({error:e instanceof Error?e.message:`invalid`})}}})();",g4=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,h4],{type:`text/javascript;charset=utf-8`});function _4(e){let t;try{if(!(t=g4&&(self.URL||self.webkitURL).createObjectURL(g4)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(h4),{name:e?.name})}}var v4=Uint8Array,y4=Uint16Array,b4=Int32Array,x4=new v4([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),S4=new v4([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),C4=new v4([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),w4=function(e,t){for(var n=new y4(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new b4(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},T4=w4(x4,2),E4=T4.b,e3=T4.r;E4[28]=258,e3[258]=28;for(var t3=w4(S4,0),n3=t3.b,r3=t3.r,i3=new y4(32768),a3=0;a3<32768;++a3){var o3=(a3&43690)>>1|(a3&21845)<<1;o3=(o3&52428)>>2|(o3&13107)<<2,o3=(o3&61680)>>4|(o3&3855)<<4,i3[a3]=((o3&65280)>>8|(o3&255)<<8)>>1}for(var s3=(function(e,t,n){for(var r=e.length,i=0,a=new y4(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new y4(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new y4(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[i3[d]>>c]=l}else for(s=new y4(r),i=0;i<r;++i)e[i]&&(s[i]=i3[o[e[i]-1]++]>>15-e[i]);return s}),c3=new v4(288),a3=0;a3<144;++a3)c3[a3]=8;for(var a3=144;a3<256;++a3)c3[a3]=9;for(var a3=256;a3<280;++a3)c3[a3]=7;for(var a3=280;a3<288;++a3)c3[a3]=8;for(var l3=new v4(32),a3=0;a3<32;++a3)l3[a3]=5;var u3=s3(c3,9,0),d3=s3(c3,9,1),f3=s3(l3,5,0),p3=s3(l3,5,1),m3=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},h3=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},g3=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},_3=function(e){return(e+7)/8|0},v3=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new v4(e.subarray(t,n))},y3=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],b3=function(e,t,n){var r=Error(t||y3[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,b3),!n)throw r;return r},x3=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new v4(0):n.subarray(0,t.b||0);s&&(n=new v4(i*3));var _=function(e){var t=n.length;if(e>t){var r=new v4(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=h3(e,d,1);var v=h3(e,d+1,3);if(d+=3,!v){var y=_3(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&b3(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=d3,m=p3,h=9,g=5;else if(v==2){var S=h3(e,d,31)+257,C=h3(e,d+10,15)+4,w=S+h3(e,d+5,31)+1;d+=14;for(var T=new v4(w),E=new v4(19),D=0;D<C;++D)E[C4[D]]=h3(e,d+D*3,7);d+=C*3;for(var O=m3(E),k=(1<<O)-1,A=s3(E,O,1),D=0;D<w;){var j=A[h3(e,d,k)];d+=j&15;var y=j>>4;if(y<16)T[D++]=y;else{var M=0,N=0;for(y==16?(N=3+h3(e,d,3),d+=2,M=T[D-1]):y==17?(N=3+h3(e,d,7),d+=3):y==18&&(N=11+h3(e,d,127),d+=7);N--;)T[D++]=M}}var ee=T.subarray(0,S),P=T.subarray(S);h=m3(ee),g=m3(P),p=s3(ee,h,1),m=s3(P,g,1)}else b3(1);if(d>o){c&&b3(0);break}}l&&_(f+131072);for(var te=(1<<h)-1,F=(1<<g)-1,ne=d;;ne=d){var M=p[g3(e,d)&te],re=M>>4;if((d+=M&15)>o){c&&b3(0);break}if(M||b3(2),re<256)n[f++]=re;else if(re==256){ne=d,p=null;break}else{var ie=re-254;if(re>264){var D=re-257,I=x4[D];ie=h3(e,d,(1<<I)-1)+E4[D],d+=I}var L=m[g3(e,d)&F],ae=L>>4;L||b3(3),d+=L&15;var P=n3[ae];if(ae>3){var I=S4[ae];P+=g3(e,d)&(1<<I)-1,d+=I}if(d>o){c&&b3(0);break}l&&_(f+131072);var oe=f+ie;if(f<P){var se=a-P,ce=Math.min(P,oe);for(se+f<0&&b3(3);f<ce;++f)n[f]=r[se+f]}for(;f<oe;++f)n[f]=n[f-P]}}t.l=p,t.p=ne,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?v3(n,0,f):n.subarray(0,f)},S3=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},C3=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},w3=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new v4(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new y4(p+1),h=T3(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new v4(m),l:h}},T3=function(e,t,n){return e.s==-1?Math.max(T3(e.l,t,n+1),T3(e.r,t,n+1)):t[e.s]=n},E3=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new y4(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},e6=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},t6=function(e,t,n){var r=n.length,i=_3(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},n6=function(e,t,n,r,i,a,o,s,c,l,u){S3(t,u++,n),++i[256];for(var d=w3(i,15),f=d.t,p=d.l,m=w3(a,15),h=m.t,g=m.l,_=E3(f),v=_.c,y=_.n,b=E3(h),x=b.c,S=b.n,C=new y4(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=w3(C,7),E=T.t,D=T.l,O=19;O>4&&!E[C4[O-1]];--O);var k=l+5<<3,A=e6(i,c3)+e6(a,l3)+o,j=e6(i,f)+e6(a,h)+o+14+3*O+e6(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return t6(t,u,e.subarray(c,c+l));var M,N,ee,P;if(S3(t,u,1+(j<A)),u+=2,j<A){M=s3(f,p,0),N=f,ee=s3(h,g,0),P=h;var te=s3(E,D,0);S3(t,u,y-257),S3(t,u+5,S-1),S3(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)S3(t,u+3*w,E[C4[w]]);u+=3*O;for(var F=[v,x],ne=0;ne<2;++ne)for(var re=F[ne],w=0;w<re.length;++w){var ie=re[w]&31;S3(t,u,te[ie]),u+=E[ie],ie>15&&(S3(t,u,re[w]>>5&127),u+=re[w]>>12)}}else M=u3,N=c3,ee=f3,P=l3;for(var w=0;w<s;++w){var I=r[w];if(I>255){var ie=I>>18&31;C3(t,u,M[ie+257]),u+=N[ie+257],ie>7&&(S3(t,u,I>>23&31),u+=x4[ie]);var L=I&31;C3(t,u,ee[L]),u+=P[L],L>3&&(C3(t,u,I>>5&8191),u+=S4[L])}else C3(t,u,M[I]),u+=N[I]}return C3(t,u,M[256]),u+N[256]},r6=new b4([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),i6=new v4(0),a6=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new v4(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=r6[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new y4(32768),_=a.h||new y4(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new b4(25e3),S=new y4(288),C=new y4(32),w=0,T=0,E=a.i||0,D=0,O=d;E+2<o;++E){var k=b(E),A=E&32767,j=_[k];if(g[A]=j,_[k]=A,d<=E){var M=o-E;if((w>7e3||D>24576)&&(M>423||!l)){u=n6(e,c,0,x,S,C,T,D,O,E-O,u),D=w=T=0,O=E;for(var N=0;N<286;++N)S[N]=0;for(var N=0;N<30;++N)C[N]=0}var ee=2,P=0,te=m,F=A-j&32767;if(M>2&&k==b(E-F))for(var ne=Math.min(p,M)-1,re=Math.min(32767,E),ie=Math.min(258,M);F<=re&&--te&&A!=j;){if(e[E+ee]==e[E+ee-F]){for(var I=0;I<ie&&e[E+I]==e[E+I-F];++I);if(I>ee){if(ee=I,P=F,I>ne)break;for(var L=Math.min(F,I-2),ae=0,N=0;N<L;++N){var oe=E-F+N&32767,se=oe-g[oe]&32767;se>ae&&(ae=se,j=oe)}}}A=j,j=g[A],F+=A-j&32767}if(P){x[D++]=268435456|e3[ee]<<18|r3[P];var ce=e3[ee]&31,le=r3[P]&31;T+=x4[ce]+S4[le],++S[257+ce],++C[le],d=E+ee,++w}else x[D++]=e[E],++S[e[E]]}}for(E=Math.max(E,d);E<o;++E)x[D++]=e[E],++S[e[E]];u=n6(e,c,l,x,S,C,T,D,O,E-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=E)}else{for(var ue=Math.max(o,d+l),E=d;E<ue;E+=65535){var de=E+65535;de>=o&&(c[u/8|0]=l,de=o),u=t6(c,u+1,e.subarray(E,de))}a.i=o}return v3(s,0,r+_3(u)+i)},o6=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),s6=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=o6[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},c6=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new v4(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return a6(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},l6=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},u6=function(e,t){var n=t.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=t.level<2?4:t.level==9?2:0,e[9]=3,t.mtime!=0&&l6(e,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),n){e[3]=8;for(var r=0;r<=n.length;++r)e[r+10]=n.charCodeAt(r)}},d6=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&b3(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},f6=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},p6=function(e){return 10+(e.filename?e.filename.length+1:0)};function m6(e,t){t||={};var n=s6(),r=e.length;n.p(e);var i=c6(e,t,p6(t),8),a=i.length;return u6(i,t),l6(i,a-8,n.d()),l6(i,a-4,r),i}function h6(e,t){var n=d6(e),r=e.length-n-8,i=f6(e);return(r<0||i>r*1032)&&b3(6,`invalid gzip data`),x3(e.subarray(n,-8),{i:2},t&&t.out||new v4(i),t&&t.dictionary)}var g6=typeof TextEncoder<`u`&&new TextEncoder,_6=typeof TextDecoder<`u`&&new TextDecoder;try{_6.decode(i6,{stream:!0})}catch{}var v6=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:v3(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function y6(e,t){if(t){for(var n=new v4(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(g6)return g6.encode(e);for(var i=e.length,a=new v4(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new v4(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return v3(a,0,o)}function b6(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(_6)return _6.decode(e);var i=v6(e),a=i.s,n=i.r;return n.length&&b3(8),a}function x6(e){if(!e)throw Error(`invalid`)}var S6=e=>Number.isSafeInteger(e)&&e>=0,C6=e=>/^(?:[HWC][1-7]|R[1-8]|T[5-8])$/.test(e),w6=e=>x6(Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<2e6);function T6(e){w6(e),x6([e.h,e.pitch,e.fov,e.yaw].every(Number.isFinite)&&e.h>=1&&e.h<=2e6&&e.fov>=30&&e.fov<=85&&Math.abs(e.pitch)<=90)}function E6(e,t,n){let r=new Set;x6(e.length<=5e5&&Array.isArray(e));for(let t of e){if(x6(C6(t.k)&&S6(t.id)&&!r.has(t.id)&&S6(t.r)&&t.r<4&&S6(t.seed)),t.stroke!==void 0&&x6(t.b&&t.k!==`R8`&&S6(t.stroke)),t.curve!==void 0&&x6(t.b&&typeof t.curve==`boolean`),r.add(t.id),w6(t),x6(!!t.b==(t.k[0]===`R`)),t.b&&(w6(t.b),x6(S6(t.mm)&&(t.mm>0||t.k===`R8`)&&(t.x!==t.b.x||t.z!==t.b.z))),n&&t.b){let n=b(t,t.b);t.k===`R8`?x6(n>=12800&&t.mm===0&&[t,t.b].every(t=>e.some(e=>e.k===`T8`&&b(e,t)<8))):x6(t.mm>=Math.round(n*1e3)&&t.mm<=Math.round(n*3e3))}if(n){let[e,r,i,a]=L(t);x6(e>=n[0]&&r>=n[1]&&i<=n[2]&&a<=n[3])}}for(let e of t)x6(/^\d+\/\d+$/.test(e)&&e.split(`/`).every(e=>r.has(+e)))}function eb(t){x6((t.terrain===1||t.terrain===2)&&S6(t.seed)&&S6(t.next)&&typeof t.name==`string`&&t.name.length<=50&&typeof t.play==`boolean`&&typeof t.id==`string`);for(let e of[t.cash,t.spent,t.earned])x6(typeof e==`string`&&/^\d{1,200}$/.test(e));for(let e of[t.waiting,t.last,t.age,t.high,t.peak,t.frac,...Object.values(t.milestones)])x6(Number.isFinite(e)&&e>=0);x6(t.frac<1&&t.bounds.length===4&&t.bounds.every(Number.isSafeInteger)&&[0,1].every(e=>{let n=t.bounds[e+2]-t.bounds[e];return n>=4e3&&n<=1638400&&n%800==0})),x6(C6(t.tool)),T6(t.cam);for(let e of t.views)T6(e),x6(typeof e.name==`string`);E6(t.items,t.cuts,t.bounds);for(let[e,n]of Object.entries(t.stock))x6(C6(e)&&S6(n));for(let[n,r]of Object.entries(t.lv))x6(S6(r)&&(Object.hasOwn(l,n)?r<=l[n].length:/^D[1-7]$/.test(n)&&r<=e.cost.D1.length));for(let[e,n]of Object.entries(t.bonus||{}))x6(/^[HWC][1-7]$/.test(e)&&S6(n)&&n<100);for(let[e,n]of Object.entries(t.arrivals||{}))x6(/^H[1-7]$/.test(e)&&S6(n)&&n<=(t.stock[e]||0));let n=t.journal;if(n!==void 0){x6(!!n&&Array.isArray(n.places)&&n.places.length<=1e3);for(let e of n.places)w6(e),x6(typeof e.name==`string`&&e.name.length<=60);for(let[e,t]of Object.entries(n.built))x6(S6(+e)&&S6(t));for(let[e,t]of Object.entries(n.notes))x6(S6(+e)&&typeof t==`string`&&t.length<=240);n.bridge&&x6(S6(n.bridge.m)&&S6(n.bridge.pop));for(let[e,t]of Object.entries(n.skyline))x6(S6(+e)&&Array.isArray(t)&&t.length===96&&t.every(S6));n.photo&&(T6(n.photo.at),x6(typeof n.photo.url==`string`&&n.photo.url.length<5e5&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(n.photo.url)))}let r=0;for(let e of t.items)if(x6(e.id<t.next&&(e.stroke===void 0||e.stroke>0&&e.stroke<t.next)),e.k[0]===`H`){let n=t.pop[e.id];x6(Number.isFinite(n)&&n>=0&&n<=f(t,e.k)),r++}x6(Object.keys(t.pop).length===r),t.rewardedThrough!==void 0&&x6(t.rewardedThrough<=t.peak&&a.some(([e])=>e===t.rewardedThrough)),t.epoch&&x6([t.epoch.offset,t.epoch.left,t.epoch.right].every(e=>Number.isFinite(e)&&e>=0)&&t.epoch.offset<=(t.epoch.routing===4?432:128))}function tb(e,t){x6(e.length<64e6);let n=JSON.parse(e);x6(n.version===2);let r=n.city;return eb(r),p(r),r.id=crypto.randomUUID(),r.last=t,delete r.epoch,r}function nb(e){let t=JSON.parse(b6(h6(e)));return x6(t.version===2),t.worlds.forEach(e=>{eb(e),p(e)}),t.plans.forEach(e=>E6(e.items,e.cuts)),t}var rb=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)}),ib=class{db;gen=0;slot=0;fallback=!1;async load(){let e=indexedDB.open(`planet-one-v2`,1);e.onupgradeneeded=()=>e.result.createObjectStore(`book`),this.db=await rb(e);let t=this.db.transaction(`book`).objectStore(`book`),[n,r,i]=await Promise.all([`head`,0,1].map(e=>rb(t.get(e))));if(!n)return{version:2,worlds:[],active:``,plans:[]};this.gen=n.gen,this.slot=n.slot;try{return nb(this.slot?i:r)}catch{return this.fallback=!0,this.slot=1-this.slot,nb(this.slot?i:r)}}async save(e){let t=m6(y6(JSON.stringify(e)),{level:1});nb(t);let n=this.db.transaction(`book`,`readwrite`),r=n.objectStore(`book`),i=1-this.slot,a=this.gen+1;if(((await rb(r.get(`head`)))?.gen||0)!==this.gen)throw n.abort(),Error(`conflict`);r.put(t,i);let o=await rb(r.get(i));if(o.length!==t.length||o.some((e,n)=>t[n]!==e))throw n.abort(),Error(`invalid`);r.put({slot:i,gen:a},`head`),await new Promise((e,t)=>{n.oncomplete=()=>e(),n.onabort=()=>t(n.error)}),this.gen=a,this.slot=i}},ab=class{previous=new Map;worker;local;failed=!1;fallback=!1;send(e){return new Promise((t,n)=>{let r=this.worker;if(this.failed)n(Error(`storage`));else if(r.onmessage=({data:e})=>{e.error?n(Error(e.error)):(e.book&&(this.fallback=e.fallback),t(e.book))},r.onerror=r.onmessageerror=()=>{this.failed=!0,n(Error(`worker`))},!e)r.postMessage(null);else{let t=p4(e,this.previous);r.postMessage(t,Object.values(t.geometry).map(e=>e.buffer))}})}async load(){try{this.worker=new _4;let e=await this.send(null);return this.previous=m4(e),e}catch(e){if(this.worker&&!this.failed)throw e;this.worker?.terminate(),this.local=new ib;let t=await this.local.load();return this.fallback=this.local.fallback,t}}async save(e){if(this.local)return this.local.save(e);let t=m4(e);await this.send(e),this.previous=t}},ob={ja:navigator.language.startsWith(`ja`),unit:0,low:!1,music:!1,sound:!0,reduce:!1,tips:!0,...JSON.parse(localStorage.getItem(`po2.settings`)||`{}`)},W=(e,t)=>ob.ja?e:t;function sb(e){let t=`HWC`.indexOf(e[0]);if(t>=0)return W([`住宅`,`職場`,`商業`][t],[`Homes`,`Jobs`,`Shops`][t]);if(e.length===1)return W(`交通`,`Transit`);let n=e[1]-1;return W(u[n].name,[`Path`,`Hover`,`Arterial`,`Express`,`Maglev`,`Tunnel`,`Linear`,`Gate`][n])+(e[0]==`T`&&n!==7?W(`駅`,` hub`):``)}var cb={straight:`M3 19L21 5M3 17v4m18-18v4`,curve:`M3 19Q12 -10 21 19 M10 5h4v4h-4Z`,grid:`M3 3h18v18H3Z M12 3v18 M3 12h18`,planet:`M20 12a8 8 0 1 0-16 0 8 8 0 1 0 16 0 M4 11C-6 19 9 18 18 12S21 6 19 6`,ccw:`M4 5V11H10 M4 11A8 8 0 1 1 6 18`,cw:`M20 5V11H14 M20 11A8 8 0 1 0 18 18`,box:`M3 7L12 2L21 7V17L12 22L3 17Z M3 7L12 12L21 7 M12 12V22 M8 5L16 10`,time:`M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 6V12L16 14`,speed:`M3 18A10 10 0 1 1 21 18 M12 15L18 8 M11 15h2`,cut:`M9 6a3 3 0 1 0-6 0a3 3 0 1 0 6 0M9 18a3 3 0 1 0-6 0a3 3 0 1 0 6 0M8 8L21 21 M8 16L21 3`,erase:`M3 14L14 3L22 11L12 21H9Z M8 9L16 17 M10 21H22`,R1:`M14 4a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M4 12L11 8L14 10L19 11 M11 8L10 14L6 21 M10 14L15 16L17 22`,R2:`M3 15L8 5H16L21 15Z M5 19H19 M9 22H15`,R3:`M8 3L3 21 M16 3L21 21 M12 4V7 M12 11V14 M12 18V21`,R4:`M7 3L1 21 M17 3L23 21 M10 3L8 21 M14 3L16 21`,R5:`M5 16V6Q5 3 12 3T19 6V16Z M5 11H19 M8 16L4 22M16 16L20 22 M7 20H17`,R6:`M2 21V13A10 10 0 0 1 22 13V21H18V13A6 6 0 0 0 6 13V21Z M10 21L11 14 M14 21L13 14`,R7:`M3 6H12Q16 6 22 16H6 M10 10H18 M2 11H6 M4 20H21`,R8:`M17 5A9 9 0 1 0 17 19 M8 12H22 M17 7L22 12L17 17`,H:`M2 11 12 3 22 11 M5 10 V21 H10 V15 H14 V21 H19 V10`,W:`M3 21H21 M6 21V4L17 2V21 M10 8H13 M10 12H13 M10 16H13`,C:`M4 12V21H20V12 M4 4H20L22 10Q19 15 15 10Q12 15 9 10Q5 15 2 10Z M10 21V16H14V21`,R:`M8 3L3 21 M16 3L21 21 M12 4V7 M12 11V14 M12 18V21`,T:`M5 17V6Q5 3 12 3T19 6V17Z M5 12H19 M8 17L4 22M16 17L20 22`,build:`M3 18L13 8L16 11L6 21Z M9 6L13 2L22 11L18 15Z`,buy:`M2 4H5L8 16H19L22 7H6 M10 20h.1M18 20h.1 M14 4V12 M10 8H18`,skill:`M4 18L12 10L20 18 M4 11L12 3L20 11`,eye:`M2 12Q12 -3 22 12Q12 27 2 12Z M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`,settings:`M3 6H21M3 12H21M3 18H21M7 4V8M17 10V14M9 16V20`,people:`M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M4 21Q4 14 12 14T20 21`,close:`M5 5L19 19M19 5L5 19`,undo:`M9 5L3 11L9 17 M3 11H15Q22 11 20 20`,play:`M7 4L20 12L7 20Z`,pause:`M8 4V20M16 4V20`,plan:`M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21Z M9 3V19M15 5V21`},G=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="`+cb[e]+`"/></svg>`,lb=e=>e.replace(/[<>&"']/g,e=>`&#`+e.charCodeAt(0)+`;`),K=(e,t,n=``,r=``)=>`<button data-a="`+e+`" class="`+n+`" `+(r?`aria-label="`+lb(r)+`"`:``)+`>`+t+`</button>`,ub=e=>BigInt(typeof e==`number`?Math.floor(e):e).toLocaleString(`en-US`);function db(e){let t=e*[1,60,3600][ob.unit];return`+`+(t>0&&t<1?Number(t.toPrecision(2)).toLocaleString(`en-US`,{maximumFractionDigits:18}):t&&t<10?t.toFixed(2):ub(t))+` G/`+[`s`,`min`,`h`][ob.unit]}function fb(e){let t=e instanceof Error?e.message:String(e);return{invalid:W(`データを確認してください`,`Invalid data`),conflict:W(`他のタブで保存済み。再読込してください`,`Changed in another tab. Reload.`),funds:W(`資金不足`,`Insufficient funds`),frontage:W(`道路沿いの ＋ に配置`,`Place on a roadside +`),narrow:W(`建物を保護中 · 再開発で拡幅`,`Buildings protected · use Redevelop`),blocked:W(`配置できません`,`Blocked`),empty:W(`在庫不足 · 長押しで購入`,`Out of stock · hold to buy`),arcSize:W(`もう少し長く引いてください`,`Drag a longer line`),gridSize:W(`縦横にもう少し広げてください`,`Drag a larger rectangle`),gridLimit:W(`最大12×12区画`,`Up to 12×12 blocks`),short:W(`転移は12.8km以上`,`Minimum gate span 12.8 km`),limit:W(`開拓上限`,`Land limit`)}[t]||W(`保存失敗 · JSONを退避してください`,`Save failed · export JSON`)}var pb,mb,hb=0;function gb(e=0){if(!window.AudioContext)return;if(!pb){pb=new AudioContext,(mb=pb.createGain()).connect(pb.destination);for(let e of[110,164.81,220.3,277.18]){let t=pb.createOscillator();t.frequency.value=e,t.connect(mb),t.start()}}if(document.hidden){pb.suspend();return}if(pb.resume(),mb.gain.setTargetAtTime(ob.music?.018:0,pb.currentTime,.15),!ob.sound||!e||performance.now()-hb<65)return;hb=performance.now();let t=pb.createOscillator(),n=pb.createGain(),r=pb.currentTime;t.frequency.value=[0,660,330,880][e],t.connect(n),n.connect(pb.destination),n.gain.value=.065,n.gain.exponentialRampToValueAtTime(1e-4,r+.16),t.start(),t.stop(r+.17)}function _b(e,t,n=[]){let[r,i,a,o]=e.bounds,s=a-r,c=o-i,l=E(O(e)),u=Math.max(s,c)/220,d=(e,t,n,r,i)=>`<rect x="`+e+`" y="`+t+`" width="`+n+`" height="`+r+`" fill="`+i+`"/>`,f=[[r-800,i,800,c],[r,i-800,s,800],[a,i,800,c],[r,o,s,800]];return`<svg class="land" viewBox="`+[r-900,i-900,s+1800,c+1800].join(` `)+`">`+d(r,i,s,c,`#344f67`)+(e.tool===`R8`?`<line x1="`+r+`" y1="`+o+`" x2="`+a+`" y2="`+i+`" stroke="#ffd483" stroke-width="`+u*2+`" stroke-dasharray="`+u*4+`"/>`:``)+`<polygon points="`+Array.from({length:96},(t,n)=>{let r=n*Math.PI/48,i=D(r,O(e));return Math.round(l.x+295*Math.cos(r)*i)+`,`+Math.round(l.z+320*Math.sin(r)*i)}).join(` `)+`" fill="#0a243a"/><circle cx="-780" cy="`+(-620-w(O(e))*130)+`" r="220" fill="#869baa"/>`+(e.terrain===2?`<polygon fill="#0b2e48" points="`+[0,1].flatMap(t=>Array.from({length:270},(n,r)=>{let i=-800+10*(t?269-r:r),[a,o]=A(i,O(e));return o>a?[Math.round(t?o:a),i].join(`,`):``})).join(` `)+`"/>`+k.map(([e,t,n,r])=>`<ellipse cx="`+e+`" cy="`+t+`" rx="`+n+`" ry="`+r+`" fill="#8192a4"/>`).join(``):``)+f.map(([e,n,r,i],a)=>`<g data-dir="`+a+`">`+d(e,n,r,i,a===t?`#65ffe3`:`#1d3c53`)+`</g>`).join(``)+e.items.slice(0,4e3).map(e=>e.b?`<path d="M`+e.x+` `+e.z+`L`+e.b.x+` `+e.b.z+`" stroke="#a7e7ff" stroke-width="`+u+`"/>`:d(e.x-u*1.4,e.z-u*1.4,u*2.8,u*2.8,`#fff`)).join(``)+n.map(e=>d(e.x-u,e.z-u,u*2,u*2,`#ffdd7d`)).join(``)+(e.journal?.places||[]).map(e=>`<text x="`+e.x+`" y="`+e.z+`" fill="white" font-size="`+u*11+`" stroke="#101a2d" stroke-width="`+u*2+`" paint-order="stroke">`+lb(e.name)+`</text>`).join(``)+`</svg>`}function vb(e){let t=+e[1],n=e[0],r=5+3*t,i=`<path fill="#354d64" d="M1 32 21 24 41 32 21 41Z"/>`;function a(e,t,n,r,a){let o=n*.4;i+=`<g transform="translate(`+e+` `+t+`)"><path fill="#a5bfd2" d="M0 0 l-`+n+` -`+o+` v-`+r+` l`+n+` `+o+`Z"/><path fill="#4e738e" d="M0 0 l`+n+` -`+o+` v-`+r+` l-`+n+` `+o+`Z"/>`;for(let e=2;e<r;e+=4)i+=`<path stroke="#102840" stroke-width="1.8" d="M-`+(n-.7)+` -`+(e+o)+` L0 -`+e+` `+(n-.7)+` -`+(e+o)+`"/>`;i+=`<path stroke="#e1f4ff" stroke-width="1.2" fill="`+a+`" d="M0 -`+r+`l-`+n+` -`+o+` `+n+` -`+o+` `+n+` `+o+`Z"/></g>`}if(a(21,39,16,3,`#cbdde8`),n===`H`)a(16,33,9,r,`#d8e5e9`),a(27,35,8,r*.68,`#d8e5e9`);else if(n===`W`)a(21,36,11,r+2,`#d8e5e9`),i+=`<path stroke="#e6f5ff" stroke-width="2.4" d="M13 33v-`+(r+2)+`M29 33v-`+(r+2)+`"/>`;else for(let e=0;e<3;e++)a(21,36-e*r/3,15-e*3,r/3,e===2?`#d8e5e9`:`#93bbc7`);return i+=`<path stroke="currentColor" stroke-width="2" fill="none" d="M2 32 8 35M34 35 40 32"/>`,`<svg class="miniature" viewBox="0 0 42 42" aria-hidden="true" style="stroke:none">`+i+`</svg>`}var yb=document.querySelector(`canvas`),bb=document.querySelector(`main`),xb=document.querySelector(`aside`),q=function(e){let t=document.createElement(`canvas`);t.id=`marks`,t.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none`,e.after(t);let n=t.getContext(`2d`),r=new gy({canvas:e,antialias:!0,powerPreference:`high-performance`}),i=new gc,a=new fm(-1,1,1,-1,.1,3e4),o=new dm(55,1,.15,15e3),s=a,c=new oc,l=new oc,u=new oc,d=new oc,p=new oc,m=new mm(0xfff1db,2.58);m.shadow.mapSize.set(1024,1024),Object.assign(m.shadow.camera,{left:-230,right:230,top:230,bottom:-230,far:1700}),m.shadow.bias=-28e-5,m.shadow.normalBias=.19,m.castShadow=!0,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.shadowMap.autoUpdate=!1;let h=new Ep(0xd5eaff,6386580,1.7),g=new es(512,256),_={value:!1},y={value:new ao},x=new dm;i.add(h,m,m.target,c,l,d,u,p),i.fog=new hc(6388635,48e-5);let T=0,j=v2(7),M=-1,N=!1,ee=!0,P=``,F=!0,ne=!1,re=!1,ie,L=[],ce=[],le=0,ue=0,de={value:0},fe=l2();function pe(e){c.children[1]&&(c.children[1].material.map=null),y2(c),M=e,j=v2(M),c.add(j);let t=fe,n=new gd(new gf(16e3,16e3,64,64),new np({map:t}));n.material.onBeforeCompile=e=>{e.uniforms.guideScale=de,e.fragmentShader=`uniform float guideScale;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 a=vMapUv-vec2(8.);
        vec2 b=mat2(2.,1.,-1.,2.)*a;
        vec3 lunar=texture2D(map,a).rgb*.54+texture2D(map,b).rgb*.32+texture2D(map,b*4.).rgb*.14;
        diffuseColor.rgb*=lunar;
        if(guideScale>0.){
          vec2 grid=a*guideScale;
          vec2 d=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.0001));
          float line=1.-smoothstep(.1,.95,min(d.x,d.y));
          diffuseColor.rgb*=1.-.32*line;
        }
      `)},n.rotation.x=-Math.PI/2,n.material.polygonOffset=!0,n.material.polygonOffsetFactor=.12,n.material.polygonOffsetUnits=2,n.receiveShadow=!0,c.add(n);let r=E(M),i=new gd(d2(e),new ep({vertexShader:`varying vec3 world;varying vec2 disc;void main(){disc=uv*2.-1.;world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,polygonOffset:!0,polygonOffsetFactor:-.16,polygonOffsetUnits:-2,uniforms:{reflection:{value:g.texture},reflected:_,screen:y},fragmentShader:f2}));i.rotation.x=-Math.PI/2,i.scale.set(295,320,1),i.position.set(r.x,.07,r.z),c.add(i);let a=new Ty,o=new Ty,s;for(let t=0;t<250;t++){let n=w(t)*6.28,i=Math.sqrt(w(t+3))*D(n,e),o=r.x+Math.cos(n)*i*289,s=r.z+Math.sin(n)*i*316;a.box(o,.08,s,w(t+5)*10,.012,.32,t%8?3233397:9483468)}for(let t=0;t<820;t++){let n=t*2.39996,i=D(n,e)+w(t+4)**2*.083-.008,o=r.x+Math.cos(n)*295*i,s=r.z+Math.sin(n)*320*i,c=1+w(t+390)**3*10;a.box(o,0,s,c,c*(.07+w(t+23)*.15),c*.7,t%2?8491683:5465465,n+t,c*.3)}for(let t=0;t<2100;t++){let n=(w(e+t)-.5)*3100,i=(w(t+90)-.5)*3100,o=w(t+41)**3*5+.3;b({x:n,z:i},r)>325&&Math.hypot(n,i)>150&&a.box(n,0,i,o,o*.25,o*.67,4674919,t,o*.2)}if(e<0){let t=[],n=[];for(let r=0;r<=544;r++){let i=-800+5*r,[o,s]=A(i,e);t.push(o,.064,i,s,.064,i);let c=r*2;if(r&&n.push(c-2,c,c-1,c-1,c,c+1),s>o&&r%2==0)for(let e of[o,s])a.box(e,0,i,4+w(r)*5,w(r+7)*1.1,8,6517895,r,.9)}let r=new pu;r.setAttribute(`position`,new El(t,3)),r.setIndex(n),r.computeVertexNormals(),s=new gd(r,new np({color:2181473,roughness:.36,side:2}));for(let[e,t,n,r]of k)for(let i of[-1,1])for(let o=0;o<7;o++){let s=.35*Math.sin(o+t);a.box(e+i*(n+7+o*14),.015,t+s*r*.32,16,.013,1.25-o*.12,4807790,s)}for(let[e,t,n,r,i]of k)for(let a=-24;a<=24;a++){let s=Math.sqrt(1-(a/25)**2);for(let c=0;c<4;c++)o.box(e+n*a/25,i*s*c*.19,t,n*.09,i*s*(.21+w(a+c)*.19),r*s*(1.76-.28*c),[5530485,7503498,6583172,9805995][c],.07*Math.sin(a),2)}}let l=a.mesh();l.castShadow=!1,c.add(l,u2(e)),s&&c.add(s,o.mesh())}let R=new ac;return{guides:function(e){if(!e.length&&!d.children.length||(y2(d),F=!0,!e.length))return;let t=new Ty;for(let n of e){let[e,r]=C(n);t.box(n.x,.18,n.z,e-4,.02,r-4,1457480,0,0,-1);for(let i of[-1,1])t.box(n.x+i*(e-5)/2,.22,n.z,1.6,.02,r-4,5700058,0,0,-1),t.box(n.x,.22,n.z+i*(r-5)/2,e-4,.02,1.6,5700058,0,0,-1);t.box(n.x,.25,n.z,9,.02,1.6,7536618,0,0,-1),t.box(n.x,.25,n.z,1.6,.02,9,7536618,0,0,-1)}let n=t.mesh();Object.assign(n.material,{transparent:!0,opacity:.47,depthTest:!1,depthWrite:!1}),n.renderOrder=8,d.add(n)},previewShadow:function(e,t){let[n,r]=C(e),i=t*530/630,a=e.x,o=e.z,s=n*.33,c=r*.32,l=[[a-s,o-c],[a+s,o-c],[a+s+i,o-c+i],[a+s+i,o+c+i],[a-s+i,o+c+i],[a-s,o+c]],d=new pu;d.setAttribute(`position`,new El(l.flatMap(([e,t])=>[e,.05,t]),3)),d.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]);let f=new gd(d,new Tu({side:2,color:1450034,opacity:.26,transparent:!0,depthWrite:!1,depthTest:!1}));f.renderOrder=9,u.add(f),F=!0},dot:function(e,t){let n=Math.max(3,ie.h/85),r=new gd(new _f(t?0:n*.68,n,20),new Tu({color:t?5701565:0xffffff,transparent:!0,depthTest:!1,depthWrite:!1,side:2}));r.rotation.x=-Math.PI/2,r.position.set(e.x,.6,e.z),r.renderOrder=12,u.add(r),F=!0},update:function(n,u,d=!1,g=``,_=new Map,v=!1,y=!0,x=!0,w,E,D,k){re=!x,T=n.lv.train||0,ie=u,ne=d,ee=y,N=v;let A=o2(),oe=s2(),le=A/oe,ue=Math.PI/180,fe=u.yaw*ue,R=u.pitch*ue;(t.width!==A||t.height!==oe)&&(t.width=A,t.height=oe),M!==O(n)&&pe(O(n));let me=Math.min(devicePixelRatio,re?N?.55:.76:N?.8:1.65);if(r.getPixelRatio()!==me&&r.setPixelRatio(me),(e.width!==Math.floor(A*me)||e.height!==Math.floor(oe*me))&&r.setSize(A,oe,!1),d)s=o,o.near=b2(u.h),o.aspect=le,o.fov=u.fov,o.updateProjectionMatrix(),o.position.set(u.x,u.h,u.z),o.rotation.order=`YXZ`,o.rotation.set(R,-fe,0);else{s=a;let e=u.h/2,t=Math.max(6e3,u.h*1.1/Math.sin(R));a.far=t*2+1e3;let n=g?12*u.h/oe:0;Object.assign(a,{left:-e*le,right:e*le,top:e-n,bottom:-e-n}),a.updateProjectionMatrix(),a.position.set(u.x-t*Math.sin(fe)*Math.cos(R),t*Math.sin(R),u.z+t*Math.cos(fe)*Math.cos(R)),a.up.set(Math.sin(fe)*Math.sin(R),Math.cos(R),-Math.cos(fe)*Math.sin(R)),a.lookAt(u.x,0,u.z)}if(s.updateMatrixWorld(),j.position.copy(s.position),de.value=g&&u.h<1800?u.h<110?400:u.h<600?100:10:0,function(e){c.children[1].position.set(Math.round(e.x/1e3)*1e3,0,Math.round(e.z/1e3)*1e3)}(u),j.visible=d,c.children[3].visible=!re&&(d||u.h<=2e3&&(u.h>480||b(u,{x:0,z:0})>280)),c.children[4].visible=d||u.h<=2e3,!d&&u.h>2e3){let[e,t,r,i]=n.bounds;c.children[1].scale.set((r-e)/16e3,(i-t)/16e3,1),c.children[1].position.set((e+r)/2,0,(t+i)/2)}else c.children[1].scale.set(1,1,1);m.target.position.set(u.x,0,u.z),m.position.set(u.x-530,630,u.z-530),r.shadowMap.enabled=!N,r.shadowMap.needsUpdate=!re,h.intensity=d?.53:1.7,m.intensity=d?1.04:2.58,i.fog=d?new hc(4481409,61e-5):null,F=!0;let he=d?3500:Math.max(230,u.h*Math.hypot(le,1/Math.sin(R))*.55)+100,ge=[Math.ceil(he/120),u.h>2e3,Math.round(u.x/120),Math.round(u.z/120),Math.ceil(u.h/150),N,g,d].join();if(!x&&ge===P)return;P=ge,y2(l),y2(p),ce=[],L=[];let _e=w?.visible(u,he+250,n.items)??n.items;if(!d&&u.h>2e3){let e=new gf(1,1);e.rotateX(-Math.PI/2);let t=new tf(e,new Tu({side:2}),_e.length),n=new ac,r=new pc,i=0;for(let e of _e){if(e.k===`R8`)continue;let a=e.b?S(e,e.b,.5):e,[o,s]=C(e);n.position.set(a.x,e.b?1:2,a.z),n.rotation.y=e.b?-Math.atan2(e.b.z-e.z,e.b.x-e.x):0,n.scale.set(e.b?b(e,e.b):o,1,e.b?Math.max(s,u.h/oe*.7):s),n.updateMatrix(),t.setMatrixAt(i,n.matrix),t.setColorAt(i++,r.setHex(e.b?5538706:g&&g!==e.k[0]?4737870:xy[`HWCT`.indexOf(e.k[0])]))}t.count=i,l.add(t);return}let ve=new Ty,ye=new Set(n.cuts),z=g===`R`||g===`T`,be=w??new ae(_e);for(let e of _e){let t=b(e,u);if(!(t>he+(e.b?0:C(e)[1]*.8)&&(!e.b||t>he+b(e,e.b)))){if(e.b){let t=b(u,S(e,e.b,te(u,e)));if(t>he+30)continue;if(m2(ve,e,M,t<(N?130:320),d,z),(t<550||ye.size)&&g2(ve,e,be,ye,M,z,u.h/oe),D!==0&&_.get(e.id)&&t<700&&e.k!==`R8`)for(let t of E?.get(e.id)??[{from:0,to:1,pressure:_.get(e.id)}])ce.push({i:e,usage:t})}else{let r=e.k[0]==`H`?(n.pop[e.id]||0)/f(n,e.k):_.get(e.id)||0;D!==void 0&&e.k[0]!==`T`&&(r=D);let i=g===e.k[0],a=xy[`HWCT`.indexOf(e.k[0])];if(t>2200){let[t,n]=C(e);ve.box(e.x,0,e.z,t,10,n,g&&!i?4737870:a);continue}if(i){let[t,n]=C(e),r=Math.min(3,t*.06,n*.06);for(let i of[-1,1])ve.box(e.x+i*(t-r)/2,.55,e.z,r,.15,n,a,0,0,-1),ve.box(e.x,.55,e.z+i*(n-r)/2,t-2*r,.15,r,a,0,0,-1)}if(e.k[0]===`T`&&t<350){if(d&&t<86&&!N&&l.children.length<8){let t=it(n,be,e).neighbors;if(t.length){let n=document.createElement(`canvas`);n.width=256,n.height=56;let r=n.getContext(`2d`);r.fillStyle=`#112736`,r.fillRect(0,0,256,56),r.fillStyle=`#b6f4e7`,r.font=`bold 30px sans-serif`;let{item:i,distance:a}=t.sort((e,t)=>e.distance-t.distance)[0],o=Math.atan2(i.z-e.z,i.x-e.x),s=[`E`,`SE`,`S`,`SW`,`W`,`NW`,`N`,`NE`][(Math.round(o*4/Math.PI)+8)%8];r.fillText(s+`  `+a+` m`,12,40,226);let c=new uf(n);c.colorSpace=na;let u=new gd(new gf(5,1.09),new Tu({map:c}));u.position.set(e.x,3.4,e.z+6.1),l.add(u)}}let r=1.8/(1+.1*(n.lv.relay||0));for(let t of[-1,1])ve.box(e.x+t*r,9.6,e.z,.64,.22,.64,8123352,0,.1,-.72)}let o=[],s=0;if(e.k[0]!==`T`&&+e.k[1]<=3&&t<800)for(let r of be.around(e)){if(!r.b&&r!==e&&t<150&&!N){let t=e.r*Math.PI/2,i=(r.z-e.z)*Math.cos(t)-(r.x-e.x)*Math.sin(t);if(Math.abs(i)>b(e,r)*.72){let e=r.k[0]===`H`?(n.pop[r.id]||0)/f(n,r.k):_.get(r.id)||0;e>Math.abs(s)&&(s=Math.sign(i)*e)}}if(!r.b||ye.has(I(e.id,r.id)))continue;let i=se(e,r,M);i&&o.push(S(r,r.b,i[1]))}Ey(ve,e,t<(N?115:265)&&(d||u.h<900),r,g,o,n.lv[`A`+e.k[1]],!!k?.has(e.id),d&&t<160&&y&&D!==0?L:void 0,s)}}}if(ce.sort((e,t)=>b(u,S(e.i,e.i.b,te(u,e.i)))-b(u,S(t.i,t.i.b,te(u,t.i)))),l.add(ve.mesh()),L.sort((e,t)=>b(e.door,u)-b(t.door,u)),ce.length||L.length){let e=new Ty;for(let t of[-1,1])e.box(0,0,.105*t,.16,.85,.14,1913935),e.box(0,.8,.23*t,.14,.49,.12,8691120);e.box(0,.73,0,.39,.65,.33,0xc6e3ed,0,.07),e.box(0,1.26,0,.38,.41,.38,0xe6fafb,0,.12),e.box(0,1.36,0,.39,.19,.4,1452095);let t=new Ty;t.box(0,0,0,4.4,.012,1.5,1252906,0,.62);let n=new Ty;n.box(0,0,0,.11,2.18,.95,7506072),n.box(0,1.28,0,.14,.48,.67,1980234);let r=e.mesh(),i=N?8:32;for(let e of[r,_2(!1),_2(!0),t.mesh(),n.mesh()])p.add(new tf(e.geometry,e.material,i))}},draw:function(e,a){if(a&&(le+=Math.min(100,e-ue)/1e3),ue=e,!F&&(!a||!ee||!p.children.length))return!1;n.clearRect(0,0,t.width,t.height);let l=p.children[0],u=!1;if(l){let e=[0,0,0,0,0],r=N?8:32,i=0;if(ne)for(let{door:t,street:n,angle:a,seed:o}of L){let c=b(t,ie),l=b(t,n);if(c>120||i>=r/2||l<4)continue;let u=new H(t.x,1,t.z).project(s);if(u.z>1||Math.abs(u.x)>1.25||Math.abs(u.y)>1.2)continue;let d=(le*1.36+w(o)*l)%(l+10)-l,f=Math.min(1,(120-c)/32);if(R.rotation.y=-a,d<-.8){let r=S(t,n,-d/l);R.position.set(r.x,.13,r.z),R.scale.setScalar(f),R.updateMatrix(),p.children[0].setMatrixAt(e[0]++,R.matrix),i++}if(c<45&&!N&&e[4]+4<=r){R.scale.setScalar(1);for(let n of[0,1])for(let r of[-1,1]){let i=Math.min(1,Math.max(0,2-Math.abs(d-(n?3:-1.6)))),o=1.65-.42*n,s=r*(.48+i*.89);R.position.set(t.x+o*Math.cos(a)-s*Math.sin(a),.32,t.z+o*Math.sin(a)+s*Math.cos(a)),R.updateMatrix(),p.children[4].setMatrixAt(e[4]++,R.matrix)}}}for(let{i:a,usage:o}of ce){if(i>=r)break;let c=v(a.k),l=c.id===0?0:c.id>=4?2:1,u=b(a,a.b)*(o.to-o.from);if(u<.01)continue;let d=o.pressure;for(let f=0;f<Math.min(12,Math.max(2,Math.ceil(d*14)))&&!(i>=r);f++){let m=(le*c.kph/3.6/u/(1+.6*Math.min(2,d)**3)+w(f+a.seed))%1,h=o.from+(o.to-o.from)*(f%2?1-m:m),g=S(a,a.b,h),_=oe(a,h,M);if(_<0)continue;let y=_?4.12:.23,x=Math.atan2(a.b.z-a.z,a.b.x-a.x),C=c.width*(l===0?.15:l===1?.26:.17)*(f%2?-1:1);if(g.x-=Math.sin(x)*C,g.z+=Math.cos(x)*C,!ne&&ie.h>=140){let e=new H(g.x,y,g.z).project(s),r=(1+e.x)*t.width/2,o=(1-e.y)*t.height/2;r>=0&&o>=0&&r<=t.width&&o<=t.height&&(n.fillStyle=f%2?`#ffdfa9`:`#b5ffff`,n.beginPath(),n.arc(r,o,v(a.k).id?2.3:1.3,0,Math.PI*2),n.fill(),i++);continue}if(ne&&b(g,ie)>(l===0?110:500))continue;if(ne){let e=new H(g.x,y,g.z).project(s);if(Math.abs(e.x)>1.1||Math.abs(e.y)>1.1||e.z>1)continue}let E=p.children[l];R.position.set(g.x,y+(c.id===1?.68:0),g.z),R.rotation.y=-x+(f%2?Math.PI:0),R.scale.set(c.id===6?1.65:1,l===0?1+.027*Math.sin(le*9+f):1,1),ne&&l===0&&R.scale.multiplyScalar(Math.min(1,(110-b(g,ie))/25)),R.updateMatrix(),E.setMatrixAt(e[l]++,R.matrix),c.id===1&&(R.position.set(g.x+.26,y-.04,g.z+.26),R.updateMatrix(),p.children[3].setMatrixAt(e[3]++,R.matrix)),i++;for(let t=1;l===2&&c.id!==6&&t<=1+(T>0?Math.ceil(T/3):0)&&u>45&&i<r&&m*u>14*t&&oe(a,h+(f%2?1:-1)*13.6*t/b(a,a.b),M)===_;t++)R.translateX(-13.6),R.updateMatrix(),E.setMatrixAt(e[l]++,R.matrix),i++}}p.children.forEach((t,n)=>{let r=t,i=(ne||ie.h<140)&&e[n]>0;u||=i||r.visible&&r.count>0,r.visible=i,r.frustumCulled=!1,r.count=e[n],r.instanceMatrix.needsUpdate=!0})}if(F||a&&ee&&u){if(F){let e=c.children[2];if(_.value=ne&&!N&&!re&&b(ie,E(M))<1350&&new of().setFromProjectionMatrix(new rs().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)).intersectsObject(e),_.value){x.copy(o),x.position.y=.14-o.position.y,x.rotation.x=-o.rotation.x;let t=c.children[1],n=c.children[3],a=n.visible;e.visible=t.visible=n.visible=p.visible=!1,j.position.copy(x.position),r.getDrawingBufferSize(y.value),r.setRenderTarget(g),r.render(i,x),r.setRenderTarget(null),j.position.copy(s.position),e.visible=t.visible=p.visible=!0,n.visible=a}}return r.render(i,s),F=!1,!0}return!1},ground:function(e,t){let n=new rh;n.setFromCamera(new ao(e/o2()*2-1,1-t/s2()*2),s);let r=n.ray.intersectPlane(new _u(new H(0,1,0),0),new H);return{x:r?.x||0,z:r?.z||0}},mark:function(e,t=51967,n=!0){n&&y2(u);let r=new Ty;for(let n of e){let[e,i]=C(n),a=n.b?S(n,n.b,.5):n,o=n.b?Math.atan2(n.b.z-n.z,n.b.x-n.x):0;if(r.box(a.x,.2,a.z,n.b?b(n,n.b):e,.3,i||12,t,o,0,-1),!n.b)for(let a of[-1,1]){let o=Math.min(2,e*.06);r.box(n.x+a*(e-o)/2,.52,n.z,o,.08,i,t,0,0,-1),r.box(n.x,.52,n.z+a*(i-o)/2,e,.08,o,t,0,0,-1)}}let i=r.mesh();Object.assign(i.material,{transparent:!0,opacity:.49,depthTest:!1,depthWrite:!1}),i.renderOrder=10,u.add(i),F=!0},gl:r,screenPoint:function(e){let t=new H(e.x,0,e.z).project(s);return{x:(t.x+1)*o2()/2,z:(1-t.y)*s2()/2}}}}(yb),Sb=new ab,Cb={worlds:[],active:``,version:2,plans:[]},J=M(),Y=new Tt(J),X=`home`,Z=``,Q,wb,Tb,Eb=!1,e8,t8=!1,n8=0,r8=[],i8=`straight`,a8,o8=!1,s8=!1,c8=!1,l8=2,u8=1,d8=``,f8=0,p8=``,m8=``,h8=!1,g8=!1,_8=[],v8=be(),y8=0,b8=0,x8=Promise.resolve(),S8=0,C8,w8={id:``,time:0,n:0},T8=``,E8=[],ex=!1,tx=!1,nx=0,rx=0,ix,ax=0,ox,sx=-1,cx=!1,lx,ux,dx=Date.now(),fx=performance.now(),px=()=>Math.floor(dx+performance.now()-fx),mx=()=>{dx=Math.max(px(),Date.now()),fx=performance.now()},hx=()=>[`Ae`,`Ly`,`Io`,`Ny`,`Ori`,`Ve`,`Sol`][Math.floor(Math.random()*7)]+[`ria`,`thys`,`lune`,`nara`,`dora`,`phia`,`ris`][Math.floor(Math.random()*7)],gx=hx(),_x=0,vx=0;function yx(e){Eb&&Tb?g8&&(T8=e):(xb.textContent=e,clearTimeout(y8),y8=window.setTimeout(()=>xb.textContent=``,3200))}function bx(){if(m||!h8||g8)return x8;let e=Cb;return S8>=2?x8:(S8++,x8=x8.then(()=>{if(!g8)return Sb.save(e)}).catch(e=>{g8=!0,yx(fb(e))}).finally(()=>S8--))}function xx(){localStorage.setItem(`po2.settings`,JSON.stringify(ob))}var Sx=0,Cx=0,wx=new Set;function Tx(e=!0){E8=[],bb.querySelectorAll(`.lotHint`).forEach(e=>e.remove()),clearTimeout(Sx),cancelAnimationFrame(Cx),e?wx=at(J,Y):Cx=requestAnimationFrame(()=>{Cx=requestAnimationFrame(()=>{Sx=window.setTimeout(()=>Tx(),190)})});let t=!Tb&&Z===`edit`&&/^[HWC]/.test(J.tool)&&!p8;(e||!t)&&(r8=t?S2(J,Y.index.grid,J.tool,J.cam.h*Math.hypot(o2()/s2(),1)*.55,n8,wb):[],q.guides(r8)),Tb&&lx&&m?q.update(lx,Tb,!0,``,new Map,ob.low,!1,e):(q.update(J,Tb||J.cam,!!Tb,Z===`edit`?J.tool[0]:``,Y.flow,ob.low,!ob.reduce,e,Y.index.grid,Y.lanes,C8,wx),a8&&!X&&m9())}function Ex(e){Cb.worlds.includes(J)&&Y.tick(px()),ex=tx=!1,ox=C8=void 0,J=e,Cb.active=J.id;let t=BigInt(J.cash),n=Math.floor(Ct(J));(Y=new Tt(J)).tick(px()),Y.refresh(!1);let r=Y.rewardNotice;Y.rewardNotice=0,_x=Y.rate,vx=performance.now(),a8=void 0,v8=be(),_8=[],s8=!1,Z=X=p8=``,Tb=e8=Q=wb=void 0,t8=Eb=!1,q.mark([]),Tx(),t7(),bx();let i=BigInt(J.cash)-t-BigInt(r);!m&&(i>0||r||Math.floor(Ct(J))>n)&&yx([i>0?`+`+ub(i)+` G`:``,Math.floor(Ct(J))>n?`♙ +`+ub(Math.floor(Ct(J))-n):``,r?`★ +`+ub(r)+` G`:``].filter(Boolean).join(`　`))}var e5=(e,t,n=e)=>K(n,G(e),`flat`,t),t5=()=>e5(`close`,W(`閉じる`,`Close`)),n5=e=>`<div class="row">`+e+`</div>`,r5=e=>`<div class="line">`+e+`</div>`,i5=(e,t)=>K(`pref:`+e,t+` `+(ob[e]?`●`:`○`),ob[e]?`on`:``),a5=(e,t)=>e===`R8`?ub(t)+W(`組`,` pair`):e[0]===`R`?(t/1e3).toLocaleString(`en-US`,{maximumFractionDigits:3})+`m`:ub(t),o5=e=>a5(e,t2(J,Y.index.totals,e).left);function s5(e){let t=u[e],n=r2(J,e),r=(e,t,n)=>`<span>`+G(e)+`<i style="--p:`+t*10+`%"></i>`+n+`</span>`;return`<div class="meters">`+r(`people`,n.flowBars,ub(n.cap)+`/h`)+(t.kph?r(`speed`,n.speedBars,Number(n.speed.toFixed(2))+` km/h`):r(`time`,0,Number((t.wait*60).toFixed(2))+` min`))+`</div>`}var c5=e=>ub(e)+` G`,l5=[100,500,1e3];function u5(e,t=!1){return`<div class="packs`+(t?` quick`:``)+`">`+l5.map(t=>{let n=t*fe(J,e);return K(`pack:`+e+`:`+t,`<b>＋`+ub(t)+`m</b><small>`+c5(n)+`</small>`,``,sb(e)+` `+ub(t)+`m `+c5(n))}).join(``)+`</div>`}var d5=()=>n5([1,5,10,99].map(e=>K(`count:`+e,e===99?`MAX`:`+`+e,e===u8?`on`:``)).join(``)),f5=()=>[W(`全体生産性`,`Productivity`),W(`移住支援`,`Migration`),W(`労働単価`,`Wages`),W(`消費単価`,`Spending`),W(`輸送速度`,`Speed`),W(`輸送容量`,`Capacity`),W(`施設回転`,`Turnover`)];function p5(e){let t=fe(J,e),n=_(e);return e[0]===`R`?r5(`<b class="routeName">`+G(e)+sb(e)+`</b>`+s5(g(e))+`<b>▣ `+o5(e)+`</b>`)+u5(e):`<h3>`+G(e[0])+sb(e)+` `+(`HWC`.includes(e[0])?`S`+e[1]:``)+`</h3>`+r5((`HWC`.includes(e[0])?n.width+`×`+n.depth+` m · `+G(`people`)+f(J,e)+` · `+(e[0]==`H`?n.out+`×`:(e[0]==`W`?n.workHours:n.shopHours)+` h`):s5(g(e)))+`<b>`+c5(t)+` × 1</b><span>▣ `+o5(e)+`</span>`)+d5()+r5(`<input id="qty" aria-label="`+W(`購入数`,`Quantity`)+`" type="number" min="1" value="`+(u8===99?BigInt(J.cash)/BigInt(t):u8)+`"><span id="eta"></span>`+K(`order`,G(`buy`)+`<b id="total"></b>`,`on`,W(`購入`,`Buy`)+` `+sb(e)))}function m5(e,t,n,r){let i=r?[r]:Object.keys(e.stock).filter(t=>/^[HWC]/.test(t)&&e.stock[t]>0).sort((e,t)=>+t[1]-e[1]);for(let r of i){let i=S2(e,t,r,n);if(i.length)return i.slice(0,32)}return[]}function h5(){let e=n5([`shop`,`roads`,`skill`,`land`].map((e,t)=>K(e,[W(`建物`,`Buildings`),W(`交通`,`Transit`),W(`強化`,`Upgrade`),W(`開拓`,`Land`)][t],e===X?`on`:``)).join(``));if(X===`skill`)return e+`<div id="income">`+db(Y.rate/3600)+`</div>`+g5();if(X===`land`){let{g:t,tiles:n,b:r}=_e(J,l8),i=we(J),a=we(J,function(e,t){let[n,r,i,a]=e.bounds;return[[n-800,r,n,a],[n,r-800,i,r],[i,r,i+800,a],[n,a,i,a+800]][t]}(J,l8)),o=1/0;for(let e of J.items)e.b&&(o=Math.min(o,...[e,e.b].map(e=>Math.abs(J.bounds[l8]-(l8%2?e.z:e.x)))));let s=m5(J,Y.index.grid,Math.min(3200,J.cam.h),`HWC`.includes(J.tool[0])?J.tool:void 0);return e+`<div class="landMap"><span>↑ N</span>`+_b(J,l8,s)+`</div>`+(J.tool===`R8`?r5(G(`R8`)+` ↗ `+(Math.hypot(J.bounds[2]-J.bounds[0],J.bounds[3]-J.bounds[1])/1e3).toFixed(2)+` / 12.8 km`):``)+r5(W(`平地 約`,`Flat ≈`)+(i.area*i.fraction).toFixed(1)+` / `+i.area.toFixed(1)+` km²　+ `+Math.round(a.fraction*100)+`% `+G(`R`)+(isFinite(o)?Math.round(o)+`m`:`—`))+n5([`←`,`↑ N`,`→`,`↓`].map((e,t)=>K(`dir:`+t,e,t===l8?`on`:``)).join(``))+r5(`+`+n+W(` マス`,` tiles`)+` · `+n/100+` km² · `+(r[2]-r[0])/100+` × `+(r[3]-r[1])/100+K(`expand`,c5(t),`on`))+`<small>`+(J.bounds[2]-J.bounds[0]+J.bounds[3]-J.bounds[1]===8e3?W(`初回のみ入植支援 · 次回`,`First strip discount · Next`):W(`次回`,`Next`))+` `+c5(_e({...J,bounds:r},l8).g)+` / `+c5(_e({...J,bounds:r},(l8+1)%4).g)+`</small>`}if(X===`roads`)return e+u.map((e,t)=>r5(`<b class="routeName">`+G(`R`+(t+1))+sb(`R`+(t+1))+`<small>`+(e.width?e.width+`m`:`≥12.8km`)+`</small></b>`+s5(t)+(t===7?``:`<b class="roadStock">`+G(`box`)+o5(`R`+(t+1))+`</b>`)+(t>=4?K(`buy:T`+(t+1),G(t===7?`R8`:`T`)+`<span>`+c5(e.terminal)+`<small>`+W(t===7?`端末`:`駅`,t===7?`Gate`:`Hub`)+` × `+o5(`T`+(t+1))+`</small></span>`):``)+(t===7?``:u5(`R`+(t+1))))).join(``);let t=[`H`,`W`,`C`];return e+`<div class="grid"><b></b>`+t.map(e=>`<b class="`+e+`">`+G(e)+sb(e)+`</b>`).join(``)+Array.from({length:7},(e,n)=>`<b>S`+(n+1)+`</b>`+t.map(e=>{let t=e+(n+1),r=fe(J,t);return K(`buy:`+t,vb(t)+`<span>`+c5(r)+`<small>`+G(`people`)+ub(f(J,t))+` `+G(`box`)+o5(t)+`</small>`+(J.lv[`P`+t[1]]?`<i class="prod" style="--p:`+(J.bonus?.[t]||0)+`%"></i>`:``)+`</span>`,BigInt(r)>BigInt(J.cash)?`dim`:``,W(`購入`,`Buy`)+` `+sb(t)+` S`+t[1]+` · `+c5(r)+` · `+W(`定員`,`Capacity`)+` `+ub(f(J,t))+` · `+W(`在庫`,`Stock`)+` `+o5(t))}).join(``)).join(``)+`</div>`}function g5(){let e=[`S`,`A`,`P`,`I`],t={S:[W(`効率`,`Yield`),`skill`],A:[W(`増築`,`Expand`),`W`],P:[W(`増産`,`Bonus`),`box`],I:[W(`入植船`,`Arrival`),`R2`],link:[W(`連携`,`District`),`plan`],train:[W(`増結`,`Trains`),`R5`],workshop:[W(`工房`,`Workshop`),`build`],local:[W(`近所の店`,`Local`),`C`],relay:[W(`中継`,`Relay`),`R8`],duet:[W(`共鳴`,`Synergy`),`H`]},n=[`yield`,`settle`,`work`,`shop`,`speed`,`capacity`,`turn`];n.forEach((e,n)=>t[e]=[f5()[n],[`skill`,`H`,`W`,`C`,`speed`,`people`,`time`][n]]);function r(e){let n=J.lv[e]||0,r=he(J,e,u8),[i,a]=t[e]||t[e[0]],o=r.count?c5(r.total):n===l[e].length?`MAX`:`—`,s=Math.round(n*100/l[e].length),c=e===`duet`?G(`H`)+G(`W`):e===`link`?G(`H`)+G(`W`)+G(`C`):G(a);return K(`upgrade:`+e,c+`<span>`+i+` `+n+`<b>`+o+`</b><i style="--p:`+s+`%"></i></span>`,r.count&&BigInt(r.total)<=BigInt(J.cash)?`afford`:`dim`,i+` `+e+` `+n+` `+o)}return d5()+`<div class="upgrades compact">`+Array.from({length:7},(t,n)=>`<b>S`+(n+1)+`</b>`+e.map(e=>r(e+(n+1))).join(``)).join(``)+`</div><h3>`+W(`惑星全体`,`Planet`)+`</h3><div class="upgrades global">`+[`link`,`train`,`workshop`,`local`,`relay`,`duet`,...n].map(r).join(``)+`</div>`}function _5(){let{throughput:e,limit:t,served:n,open:r,capped:i}=en(Y);return`<small>`+W(`通過`,`Flow`)+` `+ub(e)+` → `+W(`上限あり`,`Capped`)+` `+ub(n)+` / `+ub(t)+`/h<br>`+W(`高速迂回`,`Bypass`)+` `+ub(r.viaRoad)+` → `+ub(i.viaRoad)+`/h · `+Math.round(r.pressure*100)+` → `+Math.round(i.pressure*100)+`%<br>`+ub(r.rate)+` → `+ub(i.rate)+` G/h</small>`+K(`trainTrial`,`+1 `+G(`R5`),``,W(`駅を増結`,`Upgrade station`))}function v5(){let e=ct(J),t=[...Object.entries(e.skyline),[W(`現在`,`Now`),ut(J)]],n=Math.max(1,...t.map(([,e])=>Math.max(...e))),r=t.map(([e,t])=>r5(lb(e)+` <svg width="70%" viewBox="0 0 285 54"><polyline fill="none" stroke="#6dfde0" points="`+t.map((e,t)=>3*t+`,`+(52-e*50/n)).join(` `)+`"/></svg>`)).join(``);return n5(K(`far`,W(`最遠の住宅`,`Farthest home`))+K(`timeline`,W(`建築記録`,`Buildings`)))+(e.bridge?r5(W(`初の橋`,`First bridge`)+` · `+e.bridge.m+` m　♙ `+ub(e.bridge.pop)):``)+r}function y5(e){if(e.b)return r5(mt(J,e));let t=ct(J),n=(Y.trips.get(e.id)||[]).slice(0,6).map((t,n)=>{let r=Ee(J,Y,e,n),i=Math.max(0,Math.round(f(J,r.to.k)*(1-(Y.flow.get(r.to.id)||0))));return r5(K(`trace:`+n,G(r.to.k[0])+` S`+r.to.k[1]+` → `+Math.round(r.length)+`m`)+`　`+W(`負荷`,`Peak`)+` `+Math.round(100*r.peak)+`%　`+W(`空席`,`Free`)+` `+i)}).join(``);return r5(K(`note`,`✎ `+W(`メモ`,`Note`))+lb(t.notes[e.id]||``)+(+e.k[1]>=4&&J.views.length?K(`sight`,W(`★からの視線`,`Sight line`)):``))+(e.k[0]===`H`?n||r5(J.pop[e.id]?W(`利用経路なし`,`No trips`):W(`空室`,`Vacant`)):``)}function b5(){let e=``,t=``;if(X===`home`)return`<div class="veil home"><section><small>`+W(`プラネットワン`,`ORBITAL SETTLEMENT`)+`</small><h1>PLANET <b>ONE</b></h1><p>`+W(`人類１億人を、新しい故郷へ。`,`A new home for 100 million people.`)+`</p>`+(Cb.worlds.length?K(`resume`,G(`play`)+W(`つづきから`,`Continue`)+`<span>`+lb((Cb.worlds.find(e=>e.id===Cb.active)||Cb.worlds[0]).name)+`</span>`,`on`):``)+n5(K(`new`,`＋ `+W(`新しい惑星`,`New planet`),Cb.worlds.length?``:`on`)+K(`demo`,G(`eye`)+W(`発展都市デモ`,`Demo city`)))+n5(K(`list`,G(`plan`)+W(`惑星一覧`,`Planets`)+`　`+Cb.worlds.length)+K(`settings`,G(`settings`)+W(`設定`,`Settings`)))+`</section></div>`;switch(X){case`new`:t=W(`新しい惑星`,`New planet`),e=n5(`<input aria-label="`+W(`惑星名`,`Planet name`)+`" maxlength="24" id="planetName" value="`+lb(gx)+`">`+K(`roll`,`⟳`)+K(`start`,`Hello, World.`,`on`));break;case`list`:t=W(`惑星一覧`,`Planets`),e=Cb.worlds.map((e,t)=>r5(K(`city:`+t,lb(e.name))+` `+ft(e)+`　`+ub(Ct(e))+` ♙ `+c5(e.cash)+K(`export:`+t,`↓ JSON`))).join(``)+K(`import`,`↑ JSON`);break;case`settings`:t=W(`設定`,`Settings`),e=n5(K(`lang`,`日本語 / EN`)+i5(`low`,W(`軽量`,`Low`))+i5(`reduce`,W(`演出軽減`,`Reduce FX`)))+n5(i5(`idle`,W(`静止時省電力`,`Idle saver`))+i5(`align`,W(`沿道に固定`,`Lock row`))+i5(`shade`,W(`予測影`,`Shadow`)))+n5(i5(`music`,`BGM`)+i5(`sound`,`SE`)+i5(`tips`,W(`ガイド`,`Tips`)))+n5(K(`resetTips`,W(`初回ガイドを再表示`,`Replay tips`))+K(`help`,W(`操作説明`,`Controls`)))+(o7?``:n5(K(`center`,W(`中央へ`,`Center`))+(Z?``:K(`perspective`,J.cam.pitch===90?W(`斜め`,`Angled`):W(`上空`,`Overhead`)))+K(`stockList`,G(`box`)+W(`在庫`,`Inventory`))))+r5(K(`home`,W(`ホーム`,`Home`))+(m?``:K(`list`,W(`惑星一覧`,`Planets`)))+(!m&&Cb.worlds.includes(J)?K(`export:`+Cb.worlds.indexOf(J),`↓ JSON`):``)+(m?``:K(`import`,`↑ JSON`)));break;case`help`:t=W(`操作説明`,`Controls`),e=[G(`build`)+W(`建築を長押しして分類を選び、沿道の＋をなぞる。区画が足りなければ道を延ばす。`,`Hold Build and swipe along roadside + marks. Extend the road for more lots.`),G(`buy`)+W(`タップで購入。長押しで数量指定。建築中の下段を長押しで補充。`,`Tap to buy. Hold for quantity or hold a grade to restock.`),G(`R3`)+W(`既存道路を上位の道路でなぞると拡幅。建物を回収する場合は再開発を選択。`,`Trace a road with a higher grade to widen. Enable Rebuild to recover buildings.`),G(`erase`)+W(`建築中に既設物をダブルタップで回収。2回目に滑らせて連続回収。`,`Double tap while editing to recover. Drag the second tap to recover more.`),G(`cut`)+W(`道と建物、道と道をなぞると切断。もう一度で接続。`,`Swipe across linked objects to disconnect or reconnect.`),G(`cw`)+W(`2本指で拡大・傾斜。編集中は拡大・移動。方位は右上で変更。`,`Pinch and tilt. Pinch and pan while editing. Rotate with the top buttons.`),G(`box`)+W(`灰色は未所持、緑は在庫あり、赤は全て配置済み。`,`Gray means unowned, green available, red fully placed.`)].map(r5).join(``);break;case`stockList`:t=W(`所持 ／ 在庫`,`Owned / available`),e=[...`HWC`].flatMap(e=>Array.from({length:7},(t,n)=>e+(n+1))).concat(u.map((e,t)=>`R`+(t+1)),[`T5`,`T6`,`T7`,`T8`]).map(e=>{let{left:t,owned:n}=t2(J,Y.index.totals,e);return n?r5(G(e[0])+sb(e)+(`HWC`.includes(e[0])?` S`+e[1]:``)+K(`detail:`+(e===`R8`?`T8`:e),a5(e,n)+` / `+a5(e,t)+` ＋`)):``}).join(``)||`—`;break;case`inspect`:if(Q){let n=Q.k;t=sb(n)+(`HWC`.includes(n[0])?` S`+n[1]:``),e=r5(S5(Q))+y5(Q)+(`HWC`.includes(n[0])?r5(G(`box`)+C(Q).join(` × `)+` m`+G(`people`)+f(J,n)+G(`time`)+(n[0]===`H`?_(n).out+`×`:(n[0]===`W`?_(n).workHours:_(n).shopHours)+` h`)):s5(g(n)))+r5(`X `+Q.x+`　Z `+Q.z+K(`focus`,W(`中央へ`,`Center`))+K(`detail:`+(n===`R8`?`T8`:n),G(`buy`)+W(`追加購入`,`Buy more`)))}break;case`activity`:t=W(`入居・稼働率`,`Occupancy and utilization`),e=`<div class="activityDetail">`+x5(!0)+`</div>`+r5(W(`移転待ち`,`Awaiting housing`)+` `+ub(J.waiting))+(Y.net.size?``:r5(G(`R`)+W(`歩道で住宅と職場・商業を接続`,`Link homes to jobs and shops with paths`)));break;case`timeline`:t=W(`建築記録`,`Buildings`),e=J.items.filter(e=>!e.b).sort((e,t)=>(ct(J).built[e.id]??1/0)-(ct(J).built[t.id]??1/0)).map(e=>{let t=ct(J).built[e.id];return r5(K(`find:`+e.id,vb(e.k)+sb(e.k)+` `+e.k[1])+` #`+e.id+`　`+(t==null?`—`:(t/3600).toFixed(2)+` h`))}).join(``);break;case`stats`:t=lb(J.name),e=`<div class="stats">`+[c5(J.cash),db(J.play?_x/3600:0),W(`人口 / 最高`,`People / Peak`)+` `+ub(Ct(J))+` / `+ub(J.peak),W(`経過`,`Elapsed`)+` `+J.age.toFixed(2)+` h`,W(`最高`,`Best`)+` `+ub(J.high)+` G/h`,W(`累計`,`Earned`)+` `+c5(J.earned),W(`総資産`,`Assets`)+` `+c5(ve(J)),W(`建物`,`Buildings`)+` `+J.items.filter(e=>!e.b).length+` · `+ub(J.items.reduce((e,t)=>e+(t.b?b(t,t.b):0),0))+` m · `+(J.bounds[2]-J.bounds[0])*(J.bounds[3]-J.bounds[1])/1e6+` km²`,...a.map(([e,t])=>`<span>`+G(`people`)+` `+ub(e)+`</span><b id="grant`+e+`">`+((J.rewardedThrough??0)>=e?`✓ `:`★ `)+`+`+c5(t)+`</b>`),...Object.entries(J.milestones).map(([e,t])=>ub(e)+` `+new Date(t).toISOString())].map(r5).join(``)+`</div>`+v5();break;case`shop`:case`roads`:case`land`:t=W(`購入`,`Buy`),e=h5();break;case`detail`:t=W(`追加購入`,`Order`),e=p5(d8);break;case`skill`:t=W(`強化`,`Upgrade`),e=h5();break;case`views`:t=W(`鑑賞`,`Street view`),e=(m?cx?n5(K(`exhibit:0`,W(`都市`,`City`))+[5,12,16,20].map(e=>K(`exhibit:`+e,e+`m`,u[0].width===e?`on`:``)).join(``))+n5([`S1`,`S2`,`S3`,W(`交通`,`Transit`),W(`真上`,`Top`),W(`斜め`,`Tilt`)].map((e,t)=>K(`atlas:`+t,e)).join(``)):K(`exhibit:20`,W(`27棟と全交通を比較`,`27 buildings + transit`),`on`)+n5([W(`郊外`,`Homes`),W(`街区`,`Mixed`),W(`都心`,`Core`),W(`全景`,`All`)].map((e,t)=>K(`district:`+t,e)).join(``)):``)+(m?n5(K(`trial`,W(`駅の処理量比較`,`Station trial`))+(J.name===`Meridian`?_5():``)):``)+(m?n5(K(`startView:330`,W(`初期画角`,`Initial`))+K(`startView:234`,W(`寄り`,`Closer`))+K(`exhibit:0`,W(`発展都市を復元`,`Reset demo`))):``)+K(`pick`,W(`地図で選ぶ`,`Pick a point`),`on`)+(J.journal?.photo?K(`compare`,W(`定点比較`,`Compare photo`)):``)+J.views.map((e,t)=>r5(K(`view:`+t,`★ `+lb(e.name))+(t?K(`raise:`+t,`↑`):``)+(e.wild||!p9(e)?K(`wild:`+t,e.wild?`⚑`:`⚐`,e.wild?`on`:``):``)+K(`rename:`+t,`✎`)+K(`delete:`+t,`×`))).join(``);break;case`plans`:t=W(`設計図`,`Blueprints`),e=K(`copy`,W(`範囲をなぞる`,`Drag a rectangle`),`on`)+n5(K(`measure`,W(`幅を測る`,`Ruler`))+K(`vacant`,W(`空き地`,`Vacancies`))+(ox?K(`unpin`,W(`視線を解除`,`Clear line`)):``))+(m?r5(K(`switchSlot`,ax?`B ⇄ A`:`A ⇄ B`)+` `+c5(J.cash)+`　`+G(`R`)+Y.net.size):``)+Cb.plans.map((e,t)=>r5(K(`paste:`+t,lb(e.name))+` × `+e.items.length+K(`drop:`+t,`×`))).join(``)}return`<div class="veil"><section class="panel">`+r5(`<h2>`+t+`</h2>`+(Z||Cb.worlds.includes(J)?`<b id="balance">`+c5(J.cash)+`</b>`:``)+t5())+`<div class="scroll">`+e+`</div></section></div>`}function x5(e=!1){let t=!!J.lv.duet&&[...Y.net.keys()].some(e=>+e.k[1]<=3&&Y.trips.get(e.id)?.some(({r:e})=>e.to.k[0]===`W`&&+e.to.k[1]>=5));return i2(J,Y).map(({k:n,total:r,used:i,percent:a})=>`<span class="meter `+n+(t&&n!==`C`?` paired`:``)+`">`+G(n)+(e?sb(n)+` `+ub(i)+` / `+ub(r):``)+`<i style="--p:`+a+`%"></i>`+a+`%</span>`).join(``)}function S5(e){let t=Array.from(Y.index.grid.around(e)).filter(t=>e!==t&&se(e,t,O(J))&&!J.cuts.includes(I(e.id,t.id)));return t.length?G(`R`)+t.length:W(`未接続`,`Unlinked`)}function C5(){let e=J.tool,{left:t,owned:n,odd:r}=t2(J,Y.index.totals,e);return K(`detail:`+(e===`R8`?`T8`:e),G(e[0])+a5(e,n)+` / `+G(`box`)+a5(e,t)+(r?` +1`:``),`stock`+(t?``:` zero`),W(`所持／在庫・追加購入`,`Owned / available · restock`))}function w5(){if(m||!ob.tips)return``;let e=Z===`edit`?2:+!!ob.guideBought;return`<div class="guide">`+[W(`① 購入`,`① Buy`),W(`② 建築`,`② Build`),W(`③ 沿道の＋`,`③ Roadside +`)][e]+K(`dismiss`,G(`close`),`flat`,W(`非表示`,`Hide`))+`</div>`}function T5(e){let t=e.remove.length?e.remove:e.add;return t.some(e=>e.b)?Math.round(t.reduce((e,t)=>e+(t.b?b(t,t.b):0),0))+`m`:t.length?`×`+t.length:``}function E5(){if(Tb)return Eb?``:(tx?`<div class="porthole"></div>`:``)+(ex&&J.journal?.photo?`<img class="beforeShot" src="`+J.journal.photo.url+`"><input id="scrub" type="range" aria-label="`+W(`比較`,`Compare`)+`" value="50">`:``)+`<div class="top tour">`+K(`back`,`← `+W(`戻る`,`Back`))+(m?K(`home`,W(`ホーム`,`Home`))+(cx?``:K(`era`,lx?W(`発展後`,`City`):W(`入植時`,`Before`)))+K(`load`,C8==null?W(`入居`,`Load`):C8*100+`%`)+K(`windowTint`,W(`窓`,`Tint`)+Math.round(Cy.value*100)+`%`)+K(`gain`,`☀`+Math.round(wy.value*100)+`%`):``)+K(`star`,`☆`,``,W(`お気に入り`,`Favorite`))+K(`rim`,`▣`,``,W(`窓枠`,`Window frame`))+K(`photo`,`◉`,``,W(`定点撮影`,`Take photo`))+(J.views.length?K(`prevView`,`‹`,``,W(`前の地点`,`Previous view`))+K(`resetView`,sx>=0?lb(J.views[sx].name):`◎`,`viewname`)+K(`nextView`,`›`,``,W(`次の地点`,`Next view`)):``)+`</div>`;let e=Z===`edit`,t=``;if(e){let e=J.tool[0],n=Array.from({length:e===`R`?8:7},(t,n)=>e+(n+1));e===`T`&&(n=[`R1`,`R2`,`R3`,`R4`,`R5`,`R6`,`R7`,`R8`]),`RT`.includes(e)&&g(J.tool)>=4&&g(J.tool)<7&&n.push(`T`+J.tool[1]);let r=`RT`.includes(e);t=`<div class="dock `+(r?`routes`:``)+`">`+n.map(e=>{let{state:t,left:n,owned:i,bars:a}=t2(J,Y.index.totals,e),o=r?sb(e):`S`+e[1];return K(`tool:`+e,(r?G(e[0]===`T`?`T`:e):``)+o+`<small>`+o5(e)+`</small><i style="--p:`+a*20+`%"></i>`,t+(e===J.tool&&!p8?` selected`:``),o+` `+W(`在庫`,`Stock`)+` `+a5(e,n)+` / `+a5(e,i))}).join(``)+C5()+(r?K(`cut`,G(`cut`),`utility `+(p8===`cut`?`on`:``),W(`接続を切替`,`Toggle connection`)):``)+K(`erase`,G(`erase`),`utility `+(p8===`erase`?`on`:``),W(`消しゴム`,`Erase`))+`</div>`,e===`R`&&J.tool!==`R8`&&!p8&&(t+=`<output id="length"></output>`,t+=`<div class="roadModes">`+[`straight`,`curve`,`grid`].map((e,t)=>K(`shape:`+e,G(e)+`<span>`+W([`直線`,`曲線`,`網目`][t],[`Line`,`Curve`,`Grid`][t])+`</span>`,e===i8?`on`:``,W([`直線`,`曲線`,`網目`][t],[`Line`,`Curve`,`Grid`][t]))).join(``)+`</div>`,t+=u5(J.tool,!0)),wb&&(t=`<div class="bar moving">`+G(e)+sb(J.tool)+` `+(e===`T`?W(`移設先をタップ`,`Tap destination`):W(`沿道の＋を選択`,`Choose roadside +`))+K(`cancelMove`,`× `+W(`取消`,`Cancel`))+`</div>`)}return Q&&(t=`<div class="bar">`+t5()+G(Q.k[0])+sb(Q.k)+` `+(Q.b?ub(b(Q,Q.b))+` m · `+Math.round(Math.max(0,...(Y.lanes.get(Q.id)||[]).map(e=>e.pressure))*100)+`%`:Q.k[0]===`T`?Q.k===`T8`?``:K(`move`,W(`移設`,`Move`)):`S`+Q.k[1]+` `+ub(Q.k[0]===`H`?J.pop[Q.id]||0:Math.min(1,Y.flow.get(Q.id)||0)*f(J,Q.k))+` / `+f(J,Q.k)+K(`move`,W(`移設`,`Move`)))+`<span class="connection">`+S5(Q)+`</span>`+K(`inspect`,W(`詳細`,`Details`))+K(`remove`,W(`撤去`,`Remove`))+`</div>`),`<header>`+K(`stats`,G(`planet`)+lb(J.name)+`<small id="age"></small>`,`flat planet`)+K(`stats`,G(`people`)+`<strong id="people"></strong>`,`flat`)+`<button id="money" data-a="unit"></button>`+e5(J.play?`pause`:`play`,J.play?W(`停止`,`Pause`):W(`再生`,`Play`),`clock`)+e5(`eye`,W(`鑑賞`,`Street view`),`views`)+e5(`settings`,W(`設定`,`Settings`))+`</header><div class="left">`+K(`build`,G(`build`)+W(`建築`,`Build`),`round`)+K(`shop`,G(`buy`)+W(`購入`,`Buy`),`round gold`)+K(`skill`,G(`skill`)+W(`強化`,`Upgrade`),`round boost`)+`</div>`+(Z?`<div class="top">`+K(`build`,p8?G(p8)+W(p8===`cut`?`接続`:`消しゴム`,p8===`cut`?`Links`:`Erase`):e?G(J.tool[0])+sb(J.tool):G(`plan`),`glow `+J.tool[0])+K(`end`,`× `+W(`終了`,`Done`))+(e&&!p8&&!wb&&/^[HWC]/.test(J.tool)?K(`cat:R`,G(`R`)+`＋`,`goRoad`,W(`道路を引く`,`Build roads`)):``)+(e&&/^R[1-7]$/.test(J.tool)&&!p8&&!v8.add.length?K(`renew`,s8?W(`再開発中`,`Rebuild ON`):W(`再開発`,`Rebuild`),`renew`+(s8?` active`:``),W(`建物を回収して敷設`,`Allow recovery of buildings`)):``)+`</div>`:``)+`<div class="right">`+(Z?(e?K(`orientation`,G(`ccw`)+` 90°`,`rotate`,W(`視点を90度回転`,`Rotate view 90°`)):``)+(e&&!p8&&![`R`,`T`].includes(J.tool[0])||Z===`paste`?K(`turn`,G(e?J.tool[0]:`plan`)+` ↻`,`rotate`,W(`配置を90度回転`,`Rotate placement`)):``)+(Z===`paste`?K(`flip`,`⇆`,c8?`on`:``):``):K(`left`,G(`ccw`),`rotate`,W(`左回転`,`Rotate left`))+K(`right`,G(`cw`),`rotate`,W(`右回転`,`Rotate right`)))+(a8||v8.add.length&&Z===`edit`&&i8===`grid`?K(`discard`,G(`close`),`flat`,W(`取消`,`Cancel`)):e5(`plan`,W(`設計図`,`Plans`),`plans`))+(_8.length?K(`undo`,G(`undo`)+T5(_8.at(-1)),`flat`,W(`取り消し`,`Undo`)):``)+(v8.add.length?K(`confirm`,`✓ `+(Z===`paste`?W(`購入・配置`,`Buy & place`)+` `+function(){let{n:e,len:t}=nt(J,v8);return(e?G(`box`)+`×`+e+` `:``)+(t?G(`R`)+t+`m `:``)}()+c5(xe(J,v8,!0,!0,Y.index.grid)):[Z===`edit`&&!v8.remove.some(e=>e.b)&&v8.add[0]?.b?Math.ceil(v8.add.reduce((e,t)=>e+(t.mm||0),0)/1e3)+`m`:``,v8.remove.some(e=>e.b)?W(`拡幅`,`Widen`):``,v8.remove.some(e=>!e.b)?W(`回収`,`Recover`)+` × `+v8.remove.filter(e=>!e.b).length:``].filter(Boolean).join(` · `)),`on`):``)+`</div>`+t+(Z===`measure`||Z===`edit`&&(p8||J.tool===`R8`||J.tool[0]!==`R`)?`<output id="length"></output>`:``)+(!Z&&!Q?K(`activity`,x5(),`activity`,W(`入居・稼働率`,`Occupancy and utilization`)):``)+(!Z&&!Q&&!t8?w5():``)}function e7(){let e=performance.now();_x+=(Y.rate-_x)*-Math.expm1(-(e-vx)/5e3),vx=e;let t=document.querySelector(`header`),n=(e,t)=>{let n=document.getElementById(e);n&&n.innerHTML!==t&&(n.innerHTML=t)};if(n(`money`,c5(J.cash)+`<small>`+db(J.play?_x/3600:0)+`</small>`),n(`age`,Math.floor(J.age)+` h`),n(`people`,ub(Ct(J))),n(`income`,db(Y.rate/3600)),Y.rewardNotice&&!g8&&(m||yx(`♙ `+ub(J.rewardedThrough)+`　★ +`+c5(Y.rewardNotice)),Y.rewardNotice=0),X===`stats`)for(let[e,t]of a)n(`grant`+e,((J.rewardedThrough??0)>=e?`✓ `:`★ `)+`+`+c5(t));n(`balance`,c5(J.cash));let r=BigInt(J.cash);for(let e of bb.querySelectorAll(`[data-a^="pack:"],[data-a^="buy:"]`)){let[t,n,i]=e.dataset.a.split(`:`),a=r>=BigInt(fe(J,n))*BigInt(i||1);a&&e.dataset.ready===`0`&&!ob.reduce&&e.animate([{boxShadow:`0 0 16px #92fff1`},{boxShadow:`none`}],{duration:460}),e.dataset.ready=a?`1`:`0`,e.classList.toggle(`affordable`,a),e.classList.toggle(`dim`,!a),t===`pack`?e.disabled=!a:e.setAttribute(`aria-disabled`,String(!a))}if(X===`skill`)for(let e of bb.querySelectorAll(`[data-a^="upgrade:"]`)){let t=e.dataset.a.split(`:`)[1],n=he(J,t,u8),i=!!n.count&&BigInt(n.total)<=r;e.disabled=!i,e.classList.toggle(`afford`,i),e.classList.toggle(`dim`,!i),u8===99&&n.count&&(e.querySelector(`b`).textContent=c5(n.total))}if(t){let e=t.querySelector(`.planet`),n=document.getElementById(`money`);e.style.display=o2()<500?`none`:``,n.style.fontSize=``,n.scrollWidth>n.clientWidth&&(e.style.display=`none`);for(let e=13;e>=9&&n.scrollWidth>n.clientWidth;e--)n.style.fontSize=e+`px`;n.title=W(`長押しで全桁表示`,`Hold for full amount`)}let i=document.querySelector(`#qty`);if(i){let e=Math.floor(+i.value);if(!Number.isSafeInteger(e)||e<0)return;let t=BigInt(e)*BigInt(fe(J,d8)),r=t-BigInt(J.cash),a=bb.querySelector(`[data-a=order]`);a&&(a.disabled=!e||r>0n,a.classList.toggle(`dim`,a.disabled)),n(`total`,c5(t)),n(`eta`,r<=0n?`✓`:`—`)}}function t7(e=!1){let t=e?document.querySelector(`.scroll`)?.scrollTop:0;bb.innerHTML=X?b5():E5()+E8.map(e=>`<span class="lotHint" style="left:`+e.x+`px;top:`+e.z+`px">`+lb(e.label)+`</span>`).join(``),t&&(document.querySelector(`.scroll`).scrollTop=t);let n=bb.querySelector(`.dock`),r=n?.querySelector(`.selected,.on`);n&&r&&r.offsetLeft+r.offsetWidth>n.clientWidth&&(n.scrollLeft=r.offsetLeft-n.clientWidth/2),e7(),!X&&a8&&m9(),document.documentElement.lang=ob.ja?`ja`:`en`}function n7(e,t=!1,n=!1){!n&&Z===`edit`&&!e.remove.some(e=>e.b)&&l4(e),n||x2(J,e,Y.index.grid),xe(J,e,t,!1,Y.index.grid),n||(_8.push(Se(e)),_8.length>20&&_8.shift()),Y.refresh(!0,e),lt(J,e),a8=Q=wb=void 0,v8=be(),q.mark([]),gb(2),Tx()}function r7(){a8=void 0,e8&&(J.cam.yaw=e8.yaw,J.cam.pitch=e8.pitch,J.cam.h=e8.h),e8=Q=wb=void 0,Z=p8=``,v8=be(),q.mark([]),Tx()}function i7(e){a8=void 0,e8||={...J.cam},s9.id=0,J.cam.pitch=90,J.cam.yaw=Math.round(J.cam.yaw/90)*90,s8=!1,n8=0,Z=e,p8=``,v8=be(),Q=void 0,q.mark([]),Tx()}function a7(e){ex=!1;let t=J.items.find(t=>!t.b&&F(e,t)===0);sx=J.views.findIndex(t=>t===e),Tb={...e},t&&T(t)>=e.h&&(Tb.h=T(t)+5,yx(W(`上空へ移動`,`Raised above building`))),X=``,Eb=!1,q.mark([]),Tx()}var o7=!1;function s7(){let e=0;for(let t of Y.trips.values())for(let n of t)e+=n.n;return e}function c7(e){let t=``,n=!1,r=!1,i=0,[a,o]=e.split(`:`),s=+o;try{gb(),Cb.worlds.includes(J)&&Y.tick(px());let c=X;switch(E8=[],xb.textContent=``,v7(),a8&&![`confirm`,`pack`,`unit`,`clock`].includes(a)&&(a8=void 0,v8=be(),q.mark([])),a){case`shape`:i8=o,s8=!1,s9.id=0,v8=be(),q.mark([]);break;case`discard`:v8=be(),q.mark([]);break;case`measure`:r7(),i7(`measure`),X=``;break;case`sight`:if(Q){let e=J.views.length===1?0:Number(prompt(J.views.map((e,t)=>t+1+` `+e.name).join(`
`),`1`))-1;J.views[e]&&(ox={at:J.views[e],tower:Q},X=``,yx(`★ `+J.views[e].name))}break;case`unpin`:ox=void 0;break;case`vacant`:{r7(),X=``;let e=m5(J,Y.index.grid,J.cam.h).filter(e=>{let t=q.screenPoint(e);return t.x>=0&&t.x<o2()&&t.z>=44&&t.z<s2()});q.mark(e,6421180);for(let t of e){let e=q.screenPoint(t);E8.push({x:e.x,z:e.z,label:`S`+t.k[1]})}e.length||yx(W(`候補なし`,`No matches`));break}case`timeline`:X=`timeline`;break;case`find`:(Q=J.items.find(e=>e.id===s))&&(X=``,Object.assign(J.cam,{x:Q.x,z:Q.z}),q.mark([Q]),Tx());break;case`note`:if(Q){let e=ct(J).notes,t=prompt(W(`メモ`,`Note`),e[Q.id]||``);t!==null&&(e[Q.id]=t.slice(0,240))}break;case`trace`:if(Q){let e=Ee(J,Y,Q,s);e&&(X=``,q.mark([Q,...e.parts,e.to]),yx(Math.round(e.length)+`m · `+Math.round(100*e.peak)+`%`))}break;case`rim`:tx=!tx;break;case`photo`:Tb&&(Tx(),q.draw(performance.now(),J.play),ct(J).photo={at:{...Tb},url:pt(yb)},ex=!1,yx(`◉ ✓`));break;case`compare`:J.journal?.photo&&(r7(),a7(J.journal.photo.at),ex=!0);break;case`trainTrial`:m&&J.name===`Meridian`&&(ge(J,`train`,1),Y.refresh(),Tx());break;case`trial`:{if(!m)return;let e=Et(px());ix=void 0,ax=0,cx=!1,Cb.worlds=[e],Ex(e),X=`views`,t7();return}case`startView`:{if(!m)return;let e=M(`Lunaris`,7,px());e.terrain=2,e.cam.h=s,ix=lx=void 0,cx=!1,Cb.worlds=[e],Ex(e);return}case`far`:{let e=dt(J,Y.index.grid);e?(r7(),a7(e)):yx(W(`入居住宅なし`,`No occupied homes`));break}case`raise`:s>0&&J.views.splice(s-1,0,...J.views.splice(s,1));break;case`wild`:J.views[s].wild=!J.views[s].wild;break;case`switchSlot`:if(m){r7();let e=ix||structuredClone(J);ix=J,ax=1-ax,e.last=px(),e.play=ix.play=!1,Cb.worlds=[e],Ex(e),yx((ax?`B`:`A`)+` · `+c5(J.cash)+`　`+W(`経路`,`Links`)+` `+Y.net.size);return}break;case`demo`:if(m||X!==`home`)return;h(!0);try{let e=e2(px(),ob.ja);ux=Cb,Cb={worlds:[e],active:e.id,plans:[],version:2},o7=!1,Ex(e),a7(e.views[0]),t7(),yx(W(`デモ都市 · 保存なし`,`Demo · unsaved`))}catch(e){throw ux&&(Cb=ux),ix=ux=void 0,ax=0,h(!1),e}return;case`home`:ux&&(wy.value=1,Cy.value=.25,ix=lx=void 0,ax=0,h(!1),cx=!1,Cb=ux,ux=void 0,J=M(),Y=new Tt(J),_8=[],Tb=e8=void 0,o7=!1),r7(),X=`home`,o7=!1;break;case`new`:case`settings`:case`list`:case`shop`:case`roads`:case`land`:case`skill`:case`help`:case`inspect`:case`stockList`:case`activity`:case`stats`:case`plans`:case`views`:X===`home`&&(o7=!0),X||(o7=!1),X=a,u8=1;break;case`close`:X===`detail`?X=m8:X===`help`||X===`stockList`?X=`settings`:X?X=o7?`home`:``:(Q=void 0,q.mark([]));break;case`resume`:Ex(Cb.worlds.find(e=>e.id===Cb.active)||Cb.worlds[0]);return;case`city`:Ex(Cb.worlds[s]);return;case`roll`:gx=hx();break;case`start`:{let e=M(document.querySelector(`#planetName`)?.value.trim()||gx,Math.floor(Math.random()*1e6),px());e.terrain=2;for(let t=0;!st(e);t++){if(t>=16)throw Error(`blocked`);e=M(e.name,(e.seed+1)%1e6,e.last),e.terrain=2}gx=hx(),Cb.worlds.push(e),Ex(e),yx(`Hello, World.`);return}case`lang`:ob.ja=!ob.ja,xx();break;case`pref`:ob[o]=!ob[o],xx(),gb(),Tx();break;case`orientation`:J.cam.yaw=(J.cam.yaw+90)%360,v8=be(),q.mark([]),Tx();break;case`cancelMove`:r7();break;case`dismiss`:case`resetTips`:ob.tips=a===`resetTips`,ob.guideBought=!1,xx(),o7||(X=``);break;case`center`:case`focus`:{let e=a===`focus`&&Q?Q.b?S(Q,Q.b,.5):Q:x(0,0);J.cam.x=e.x,J.cam.z=e.z,J.cam.h=330,X=``,Tx();break}case`perspective`:J.cam.pitch=J.cam.pitch===90?39:90,X=``,Tx();break;case`clock`:J.play=!J.play;break;case`unit`:ob.unit=(ob.unit+1)%3,xx();break;case`left`:case`right`:J.cam.yaw+=a===`left`?-10:10,Tx(!1);break;case`build`:y7(`build`);return;case`cat`:J.tool=J.tool[0]===o||o===`R`&&J.tool[0]===`T`?J.tool:ob.grades?.[o]||o+`1`,wb=void 0,i7(`edit`),o!==`R`&&ob.tips&&ob.guideBought&&yx(W(`③ 沿道の＋`,`③ Roadside +`));break;case`tool`:s9.id=0,J.tool=o,s8=!1,n8=0,ob.grades={...ob.grades,[o[0]===`T`?`R`:o[0]]:o},xx(),p8=``,wb=void 0,v8=be(),q.mark([]),Tx();break;case`renew`:s8=!s8,v8=be(),q.mark([]);break;case`erase`:case`cut`:s8=!1,p8=p8===a?``:a,v8=be(),q.mark([]),Tx();break;case`end`:r7();break;case`turn`:n8=(n8+1)%4,v8=be(),q.mark([]),Tx();break;case`flip`:c8=!c8,v8=be(),q.mark([]);break;case`move`:Q&&(wb=Q,n8=Q.r,J.tool=Q.k,i7(`edit`));break;case`remove`:Q&&n7(l7([Q]));break;case`undo`:_8.length&&(n7(_8.at(-1),!1,!0),_8.pop());break;case`detail`:d8=o,m8=X,X=`detail`,u8=1;break;case`count`:u8=s;break;case`pack`:case`order`:case`buy`:{let n=o||d8,r=a===`pack`?Number(e.split(`:`)[2]):o?1:Number(document.querySelector(`#qty`).value);if(a===`pack`&&(!l5.includes(r)||n[0]!==`R`||n===`R8`))return;let s=me(J,n,r);a8&&n===J.tool&&(g9(a8.b),v8=$),t=e,ob.tips&&(ob.guideBought=!0,xx()),gb(1),(n!==w8.id||performance.now()-w8.time>650)&&(w8.n=0),w8={id:n,time:performance.now(),n:w8.n+r+s},i=Math.min(3,r+s),yx(`＋`+ub(w8.n)+(a===`pack`?`m`:``)+`  `+sb(n)+(s?`  ✦ `+s:``));break}case`upgrade`:t=e;let c=Y.rate,l=s7();ge(J,o,u8),Y.refresh(),n=Y.rate>c,r=s7()>l+1e-7,Tx(),gb(3);break;case`dir`:l8=s;break;case`expand`:_e(J,l8,!0),yx(`✓`);break;case`copy`:case`paste`:X=``,f8=s,n8=0,c8=!1,i7(a),yx(a===`copy`?W(`範囲をなぞる`,`Drag a rectangle`):W(`設置先をタップ`,`Tap a location`));break;case`drop`:Cb.plans.splice(s,1);break;case`confirm`:s8=!1,n7(v8,Z===`paste`);break;case`pick`:r7(),Z=`pick`,X=``,yx(W(`地点をタップ`,`Tap a point`));break;case`era`:m&&Tb&&(lx=lx?void 0:{...M(`Lunaris`,7,px()),terrain:2},Tx());break;case`load`:m&&Tb&&(C8=C8==null?0:C8===1?void 0:C8+.5,Tx());break;case`gain`:wy.value=wy.value===1?.75:wy.value===.75?.5:1,Tx();break;case`exhibit`:{if(!m)return;let e=u[0].width;try{h(!0,s||20);let e=s?on(px(),ob.ja):e2(px(),ob.ja);s&&cx&&(e.cam={...J.cam}),ix=void 0,ax=0,cx=!!s,lx=void 0,Cb.worlds=[e],Ex(e)}catch(t){throw h(!0,e),t}return}case`windowTint`:m&&Tb&&(Cy.value=Cy.value===.25?.4:Cy.value===.4?.1:.25,Tx());break;case`atlas`:if(!cx)return;r7(),X=``,s<4?Object.assign(J.cam,s===3?{x:1150,z:235,h:1230,pitch:90,yaw:0}:{x:0,z:680+230*s,h:650,pitch:90,yaw:0}):Object.assign(J.cam,{pitch:s===4?90:46,yaw:s===4?0:12}),Tx();break;case`district`:{if(!m)return;r7(),X=``;let[e,t,n,r,i]=[[590,-64,365,20,49],[-215,-235,520,24,45],[740,-1590,1330,12,35],[510,-1e3,1940,6,31]][s];Object.assign(J.cam,{x:e,z:t,h:n,yaw:r,pitch:i}),Tx();break}case`prevView`:case`nextView`:case`resetView`:lx=void 0,a7(J.views[(Math.max(0,sx)+J.views.length+(a===`prevView`?-1:+(a===`nextView`)))%J.views.length]);break;case`view`:r7(),a7(J.views[s]);break;case`back`:C8=void 0,tx=ex=!1,Tb=lx=void 0,Tx();break;case`star`:if(Tb){let e=prompt(W(`地点名`,`View name`),J.name+` `+(J.views.length+1));e&&J.views.push({...Tb,name:e,time:px()})}break;case`rename`:{let e=prompt(W(`地点名`,`Name`),J.views[s].name);e&&(J.views[s].name=e);break}case`delete`:J.views.splice(s,1);break;case`export`:{let e=document.createElement(`a`);e.download=`po2-`+Cb.worlds[s].id+`.json`,e.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,city:Cb.worlds[s]})],{type:`application/json`})),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3);break}case`import`:{let e=document.createElement(`input`);e.type=`file`,e.accept=`.json`,e.onchange=async()=>{try{let t=e.files[0];if(!t||t.size>64e6)throw Error(`invalid`);let n=tb(await t.text(),px());Cb.worlds.push(n),Ex(n)}catch{yx(fb(Error(`invalid`)))}},e.click()}}if(t7(c===X),t&&!ob.reduce){if(bb.querySelector(`[data-a="`+t+`"]`)?.animate([{transform:`scale(.91)`,filter:`brightness(1.7)`},{transform:`scale(1)`}],{duration:210}),i>1){let e=bb.querySelector(`[data-a="`+t+`"]`);if(e)for(let t=0;t<i;t++){let n=document.createElement(`i`);n.className=`spark`,e.append(n),n.animate([{transform:`translate(`+(-30+t*18)+`px,-25px)`,opacity:1},{transform:`translate(0,0)`,opacity:0}],{duration:370+t*55}).onfinish=()=>n.remove()}}r&&bb.querySelector(`[data-a="roads"]`)?.animate([{background:`#66fff3`},{background:`#193148`}],{duration:600}),n&&bb.querySelector(`#income`)?.animate([{color:`#68ffb0`,transform:`scale(1.16)`},{transform:`scale(1)`}],{duration:430})}Cb.worlds.includes(J)&&bx()}catch(e){yx(fb(e))}}function l7(e){let t=new Set(u4(J.items,e));for(let n of e)if(n.k===`T8`||n.k===`R8`){let e=n.b?n:J.items.find(e=>e.k===`R8`&&e.b&&(b(e,n)<1||b(e.b,n)<1));if(e)for(let n of J.items)(n===e||n.k===`T8`&&(b(n,e)<1||b(n,e.b)<1))&&t.add(n)}return{...be(),remove:[...t]}}var u7=0,d7=``,f7=x(0,0),p7=0,m7=!1,h7=-1,g7=e=>c2(e.clientX,e.clientY),_7=e=>e.target.closest(`button`)?.dataset.a;function v7(){bb.querySelector(`.fan`)?.remove(),bb.querySelector(`.left`)?.classList.remove(`expanded`),t8=m7=!1,h7=-1}function y7(e){let t=bb.querySelector(`.left`);if(!t)return;let n=e===`shop`,r=n?[W(`建物`,`Build`),W(`交通`,`Transit`),W(`強化`,`Boost`),W(`開拓`,`Land`)]:[`H`,`W`,`C`,`R`].map(sb),i=n?[`shop`,`roads`,`skill`,`land`]:[`cat:H`,`cat:W`,`cat:C`,`cat:R`],a=n?[`H`,`R`,`skill`,`plan`]:[`H`,`W`,`C`,`R`],o=n?[[72,-116],[124,-74],[128,-16],[86,32]]:[[74,-81],[119,-29],[119,29],[74,81]];t.classList.add(`expanded`);let s=document.createElement(`div`);s.className=`fan`+(n?` cart`:``),s.innerHTML=o.map(([e,t],n)=>`<i style="width:`+Math.hypot(e,t)+`em;transform:rotate(`+Math.atan2(t,e)+`rad)"></i><div style="left:`+e+`em;top:`+t+`em">`+K(i[n],G(a[n])+r[n],`branch `+a[n])+`</div>`).join(``),t.append(s),t8=!0}function b7(e){let t=g7(e),n=44,r;for(let e of bb.querySelectorAll(`.fan button`)){let i=e.getBoundingClientRect(),a=b(t,c2(i.left+i.width/2,i.top+i.height/2));e.classList.remove(`on`),t.x-f7.x>30&&a<n&&(r=e,n=a)}return r?.classList.add(`on`),r?.dataset.a}bb.addEventListener(`pointerdown`,e=>{if(!e.isPrimary){clearTimeout(u7),v7();return}f7=g7(e),d7=_7(e)||``,clearTimeout(u7),p7=0;let t=e.target.closest(`button`);t?.classList.contains(`branch`)||(t8&&(v7(),d7===`build`)?p7=performance.now()+600:t?.classList.contains(`round`)&&d7!==`skill`?(t.setPointerCapture(e.pointerId),h7=e.pointerId,u7=window.setTimeout(()=>{y7(d7),m7=!0},260)):u7=window.setTimeout(()=>{let t=e.target.closest(`svg.land`);if(t&&X===`land`){let n=t.getScreenCTM();if(!n)return;let r=new DOMPoint(e.clientX,e.clientY).matrixTransform(n.inverse()),i=ct(J).places,a=i.findIndex(e=>b(e,x(r.x,r.y))<J.cam.h*.04),o=prompt(W(`地名`,`Place`),i[a]?.name||``);o!==null&&(a>=0&&i.splice(a,1),o.trim()&&i.length<1e3&&i.push({name:o.slice(0,60),x:r.x,z:r.y}),t7(!0),bx()),p7=performance.now()+800;return}let[n,r]=d7.split(`:`);if(n===`tool`||n===`buy`)r===`R8`&&(r=`T8`),c7(`detail:`+r);else if(n===`unit`)c7(`stats`);else return;p7=performance.now()+900},400))}),window.addEventListener(`pointermove`,e=>{h7===e.pointerId?(!m7&&g7(e).x-f7.x>28&&(clearTimeout(u7),y7(d7),m7=!0),m7&&b7(e)):b(f7,g7(e))>8&&(clearTimeout(u7),d7&&(p7=performance.now()+500))}),window.addEventListener(`pointerup`,e=>{if(!e.isPrimary)return;clearTimeout(u7);let t=d7;if(d7=``,Z===`edit`&&J.tool[0]===`R`&&e.pointerType===`touch`&&_7(e)===t&&(t.startsWith(`shape:`)||[`renew`,`discard`,`cut`,`erase`,`undo`].includes(t)||t===`confirm`&&v8.add.length)&&performance.now()>p7&&b(f7,g7(e))<=8)c7(t),p7=performance.now()+500;else if(h7===e.pointerId){if(h7=-1,m7){let t=b7(e);v7(),t&&c7(t),p7=performance.now()+500}else b(f7,g7(e))>24&&(p7=performance.now()+500)}}),bb.addEventListener(`contextmenu`,e=>e.preventDefault()),bb.addEventListener(`input`,e=>{let t=e.target;t.id===`scrub`?bb.querySelector(`.beforeShot`).style.clipPath=`inset(0 `+(100-Number(t.value))+`% 0 0)`:e7()}),bb.addEventListener(`click`,e=>{let t=e.target.closest(`[data-dir]`)?.getAttribute(`data-dir`);if(t&&X===`land`&&performance.now()>p7){c7(`dir:`+t);return}let n=_7(e);n&&performance.now()>p7&&c7(n)});var x7,S7=``,C7=!1;function w7(e){let t=e9();return Y.index.grid.keys([e.x-t,e.z-t,e.x+t,e.z+t]).flatMap(e=>Y.index.grid.cells.get(e)||[]).filter(t=>t.k!==`R8`&&F(e,t)<=0)}function T7(e,t){let n=q.screenPoint(e),r=document.createElement(`span`);r.className=`lotHint`,r.id=`missing`,r.style.left=P(n.x,52,o2()-52)+`px`,r.style.top=P(n.z-25,58,s2()-82)+`px`,r.textContent=`−`+Math.ceil(t/1e3)+`m`,bb.append(r)}function E7(e){document.getElementById(`missing`)?.remove();let t=document.getElementById(`length`);t&&(t.textContent=e===void 0?``:a5(J.tool,e)+` / `+o5(J.tool))}var e9=()=>P(13*J.cam.h/s2(),2.5,14),t9=new Map,n9,r9,i9,a9,o9,s9={id:0,t:0,p:x(0,0)},$=be(),c9=!1,l9=!1,u9=``,d9,f9=e=>q.ground(e.x,e.z);function p9(e){let t=Math.max(1,J.cam.h/s2()*(J.tool[0]===`R`&&Z===`edit`?9:4));return(t>512?J.items:Y.index.grid.keys([e.x-t,e.z-t,e.x+t,e.z+t]).flatMap(e=>Y.index.grid.cells.get(e)||[])).filter(n=>n.k!==`R8`&&F(e,n)<(n.b?t:.001)).sort((t,n)=>F(e,t)-F(e,n)||(n.stroke??0)-(t.stroke??0))[0]}function m9(){if(!a8)return;let e=document.getElementById(`arcPin`);e||(e=document.createElement(`span`),e.id=`arcPin`,e.textContent=`✥`,bb.append(e));let t=q.screenPoint(a8.pin);e.style.left=t.x+`px`,e.style.top=t.z+`px`}function h9(e){return s4(a9,e,Y.index.grid,J.tool,e9())??x(y(e.x),y(e.z))}function g9(e){$=be(),u9=``;let t=J.tool,n=a8?.a??a9,r=a8?.b??h9(e);try{let e=[],i=``;if(i8===`curve`){let{points:t,handle:i}=i4(a8??{a:n,b:r,pin:S(n,r,.5)});a8&&(a8.pin=i,m9());for(let n=1;n<t.length;n++)e.push([t[n-1],t[n]])}else{let{edges:a,cols:o,rows:s}=o4(Y.index.grid,t,n,r);e=a,i=o+`×`+s+` · `}let{used:a,missing:o,blocked:s,d:c}=c4(J,Y.index.grid,t,e,i8===`curve`,s8);u9=s?`blocked`:o?`empty`:``,q.mark(c.add,u9?0xff7658:6619121),c.remove.length&&q.mark(c.remove,0xff4760,!1);for(let e of[n,r])q.dot(e,c.add.some(t=>F(e,t)<.1&&rt(J,Y.index.grid,t).some(t=>t.b&&F(e,t)<1)));v9(i+Math.ceil(a/1e3)+`m`+(s?` ×`:o?` · −`+Math.ceil(o/1e3)+`m`:``)),u9||($=c)}catch(e){u9=e.message,q.mark(y9(n,r,!0),0xff8761),v9(fb(e))}}function _9(){o8&&(a8=void 0,v8=be(),t7()),o8=!1,E7(),document.getElementById(`selection`)?.remove(),clearTimeout(u7),d7=``,v7(),t9.clear(),c9=!1,$=be(),q.mark(Q?[Q]:v8.add)}function v9(e){let t=document.getElementById(`length`);t&&(t.textContent=e)}function y9(e,t,n=!1){let r=n?Math.min(40,Math.ceil(b(e,t)/16)):1;return Array.from({length:r},(i,a)=>({...S(e,t,a/r),b:S(e,t,(a+(n?.57:1))/r),k:`R1`,id:0,r:0,seed:0}))}function b9(e){if(document.getElementById(`missing`)?.remove(),Z===`measure`){q.mark(y9(i9,e)),v9(et(i9,e,ob.ja));return}let t=[];if(Z===`copy`||Z===`pick`||Z===`paste`||!Z)return;let n=J.tool;if(l9&&!p8||p8===`erase`){let t=p9(e);t&&(l9&&!p8?t.k[0]===o9?.k[0]:`RT`.includes(n[0])?t.b||t.k[0]===`T`:t.k[0]===n[0])&&!$.remove.includes(t)&&($=l7([...$.remove,t])),q.mark($.remove,0xff4760)}else if(p8===`cut`){let t=p9(e),n=$.cuts[0];if($.cuts=[],t&&o9&&t!==o9&&se(o9,t,O(J))){$.cuts=[I(t.id,o9.id)];let r=$.cuts[0],i=J.cuts.includes(r);if(S7&&S7!==r&&(C7=!0),S7=r,C7||new Set(w7(e).filter(e=>e!==o9&&se(o9,e,O(J)))).size>1){$.cuts=[],v9(`—`),q.mark([]);return}if(r!==n){let e=i?0:Te(J,Y,r);v9(i?W(`再接続`,`Join`):W(`孤立`,`Isolated`)+` `+(e??`—`))}q.mark(y9(i9,e,!0),i?5898168:0xff6b51)}else v9(``),q.mark(o9?[o9]:[])}else if(o9&&!wb&&n[0]!==`R`&&(!o9.b||n[0]===`T`)&&b(e,i9)<e9()&&!$.add.length)q.mark([o9]);else try{if(n[0]===`R`){if(n!==`R8`&&i8!==`straight`){o8&&a8&&(a8.pin=e),g9(e);return}let r=n===`R8`?T2(a9,e):e4(a9,e,T2(a9,e),Y.index.grid,e9()),i=n===`R8`?void 0:s4(a9,e,Y.index.grid,n,e9()),a=i??w2(r,Y.index.grid,n,e9(),a9);if($=be(),b(a9,e)<2.5||!b(a9,a)){q.mark([]),E7();return}if(n===`R8`){let e=b(a9,a);if(v9((e/1e3).toFixed(2)+` km`+(e<12800?` · +`+Math.ceil(12800-e)+`m`:` ✓`)),e<12800){q.mark(y9(a9,a,!0),0xffb752),u9=`short`;return}$.add=[ye(J,`T8`,a9),ye(J,`T8`,a),ye(J,n,a9,0,a)]}else{let e=t4(J,d9,n,a9,a,s8);if(e){$=e;let t=e.add.reduce((e,t)=>e+t.mm,0);if(v9(W(`拡幅 `,`Widen `)+a5(n,t)),t>(J.stock[n]||0)){T7(a,t-(J.stock[n]||0)),$=be(),q.mark(e.add,0xff8d65),u9=`empty`;return}}else{let e=a9.x===a.x||a9.z===a.z?a4(d9,n,a9,a):[[a9,a]],r=i&&b(T2(a9,a),a)>.01||e.length>1;if(!e.length)throw Error(`blocked`);let o=r?c4(J,d9,n,e,!1,s8):r4(J,d9,n,e[0],s8);if(`blocked`in o&&o.blocked)throw Error(`blocked`);if(r&&o.missing)throw Error(`empty`);let{d:s,used:c,missing:l}=o;$=s;let u=s.add.at(-1);if(E7(c),u?.layer&&v9(mt(J,u)+` = `+a5(n,c)),l&&(t=y9(u?.b??a9,a,!0),v9(a5(n,c)+` · −`+Math.ceil(l/1e3)+`m`),T7(a,l),!u)){q.mark(t,0xff8d65),u9=`empty`;return}}}}else{wb&&($=be());let t=/^[HWC]/.test(n),r=t?C2(e,r8,e9()+v(`R4`).width/2):void 0;if(t&&!r){$.add.length||(u9=`frontage`,q.mark(wb?[wb]:[],0xb1b5be),v9(r8.length?W(`沿道の＋`,`Roadside +`):W(`先に道路を敷設`,`Build a road first`)));return}if(r&&!wb){if($.add.some(e=>e.x===r.x&&e.z===r.z)||x7&&ob.align&&r.r!==x7.r)return;x7??=r}let i=r||e,a=r?.r??n8,o=wb?{...wb,r:a,x:y(i.x),z:y(i.z)}:ye(J,n,i,a);if(!wb&&$.add.length>=(J.stock[n]||0)){u9=`empty`,$.add.length||q.mark([o],0xff4760);return}if(z(J,o,d9).length){q.mark($.add),wb&&q.mark([wb],0xb1b5be,!1),q.mark([o],0xff4760,!1),u9=`blocked`;return}wb?$.remove=[wb]:d9.add(o),$.add.push(o)}u9=``,q.mark($.add),wb&&q.mark([wb],0xb1b5be,!1),t.length&&q.mark(t,0xff8d65,!1);let r=$.add.at(-1);if(r?.b&&n!==`R8`){let e=rt(J,Y.index.grid,r).filter(e=>F(r.b,e)<C(r)[0]/2+1);if(q.dot(r.b,!!e.length),r.layer===1)for(let e=10;e<b(r,r.b);e+=25){let t=S(r,r.b,e/b(r,r.b));j(t,O(J))===1&&q.dot(t,!1)}}if(r&&!r.b&&`HWC`.includes(n[0])){let e=rt(J,Y.index.grid,r);if(wb||ob.align)for(let t of e)t.b&&q.dot(S(t,t.b,se(t,r,O(J))[0]),!0);if(e.length?v9(``):v9(W(`未接続`,`Unlinked`)),ox&&J.items.includes(ox.tower)){let e=$.add.some(e=>tt(ox.at,ox.tower,e));q.mark(y9(ox.at,ox.tower,e),e?0xffc074:9764845,!1)}ob.shade&&+n[1]>=4&&q.previewShadow(r,T(r))}$.remove.some(e=>!e.b)&&!wb&&q.mark($.remove.filter(e=>!e.b),0xff4664,!1)}catch(t){n[0]===`R`&&($=be(),t.message===`blocked`?v9(W(`迂回`,`Detour`)):E7(),q.mark(y9(a9,T2(a9,e),!0),0xff8761)),u9=t.message}}window.addEventListener(`pointerdown`,()=>nx=performance.now(),!0),yb.onpointerdown=e=>{if(t8||h7!==-1){clearTimeout(u7),v7();return}if(X||g7(e).z>=s2()-parseFloat(getComputedStyle(bb).paddingBottom||`0`)-8)return;gb(),yb.setPointerCapture(e.pointerId),E8=[];let t=g7(e);if(t9.set(e.pointerId,t),t9.size>1)document.getElementById(`selection`)?.remove(),c9=!0,o8=!1,a8=void 0,document.getElementById(`arcPin`)?.remove(),Z===`edit`&&J.tool[0]===`R`&&bb.querySelector(`[data-a=confirm],[data-a=discard]`)&&(v8=be(),t7()),E7(),$=be(),q.mark([]);else if(r9=n9=t,i9=f9(t),a9=x(y(i9.x),y(i9.z)),o9=p9(i9),S7=``,C7=p8===`cut`&&new Set(w7(i9)).size>1,l9=!wb&&!p8&&!!o9&&s9.id===(o9.stroke??o9.id)&&e.timeStamp-s9.t<400&&b(t,s9.p)<18,(o8=!!a8&&b(t,q.screenPoint(a8.pin))<=32)&&a8)l9=!1,a9=a8.a,$=be(),s9.id=0;else if((a8||Z===`edit`&&J.tool[0]===`R`&&v8.add.length)&&(a8=void 0,v8=be(),t7()),x7=void 0,$=v8=be(),u9=``,d9=new ae([],Y.index.grid,wb?new Set([wb.id]):void 0),Z===`edit`&&J.tool[0]===`R`&&!p8&&(a9=w2(a9,Y.index.grid,J.tool,e9())),!Tb&&Z===`edit`&&J.tool===`R8`&&!p8&&!l9)v9(`0 km · +12.8 km`),q.mark([]),q.dot(a9,!1);else if(!Tb&&Z===`edit`&&J.tool[0]===`R`&&J.tool!==`R8`&&!p8&&!l9){if(o9?.b)return;q.mark([]),q.dot(a9,!1)}else Tb||b9(i9)},yb.onpointermove=e=>{if(!t9.has(e.pointerId))return;let t=g7(e),n=[...t9.values()];t9.set(e.pointerId,t);let r=Tb||J.cam;if(t9.size===2){let[e,t]=n,[i,a]=t9.values(),o=(i.z+a.z-e.z-t.z)/2,s=Math.max(1,b(e,t))/Math.max(1,b(i,a));if(Tb)Tb.h=P(Tb.h-o*.5,1.7,300),Tb.fov=P(Tb.fov*s,30,85);else if(J.cam.h=P(J.cam.h*s,50,Math.max(6500,J.bounds[2]-J.bounds[0],J.bounds[3]-J.bounds[1])*1.4),Z&&Z!==`pick`){let n=f9(S(e,t,.5)),o=f9(S(i,a,.5));r.x+=n.x-o.x,r.z+=n.z-o.z}else r.pitch=P(r.pitch+o*.25,8,89);Tx(!1)}else if(!c9){if(Tb)r.yaw-=(t.x-r9.x)*.28,r.pitch=P(r.pitch+(t.z-r9.z)*.24,-85,85),Tx(!1);else if(!Z||Z===`pick`){let e=f9(r9),n=f9(t);r.x=P(r.x+e.x-n.x,J.bounds[0],J.bounds[2]),r.z=P(r.z+e.z-n.z,J.bounds[1],J.bounds[3]),Tx(!1)}else if(Z===`measure`)b9(f9(t));else if(Z===`copy`){let e=Math.min(t.x,n9.x),n=Math.min(t.z,n9.z),r=document.getElementById(`selection`);r||(r=document.createElement(`div`),r.id=`selection`,bb.append(r)),r.style.cssText=`position:fixed;border:2px solid #66faff;background:#5fcaff22;left:`+e+`px;top:`+n+`px;width:`+Math.abs(t.x-n9.x)+`px;height:`+Math.abs(t.z-n9.z)+`px`}else if(Z===`edit`){let e=f9(r9),n=f9(t),r=J.tool[0]===`R`&&!l9&&p8!==`erase`?1:Math.min(512,Math.ceil(b(e,n)/7.5));for(let t=1;t<=r;t++)b9(S(e,n,t/r))}r9=t}},yb.onpointerup=e=>{if(!t9.delete(e.pointerId))return;if(c9){t9.size||(c9=!1);return}let t=g7(e),n=f9(t),r=b(t,n9)<8;try{if(Tb){r&&((Eb=!Eb)?xb.textContent=``:T8&&=(yx(T8),``),t7());return}if(Y.tick(px()),!Z&&r){let e=Q;if(Q=p9(n),q.mark(Q?.b&&Q.layer===-1?y9(Q,Q.b,!0):Q?[Q]:[]),e?.k[0]===`H`&&Q&&`WC`.includes(Q.k[0])){let t=Y.trips.get(e.id)?.findIndex(e=>e.r.to===Q)??-1,n=Ee(J,Y,e,t);n?(q.mark([e,...n.parts,Q]),yx(Math.round(n.length)+`m · `+W(`負荷`,`Peak`)+` `+Math.round(n.peak*100)+`%`)):yx(J.pop[e.id]?Y.net.get(e)?.some(e=>e.to===Q)?W(`利用なし`,`No trips`):W(`未接続`,`Unlinked`):W(`空室`,`Vacant`))}if(Q?.k[0]===`T`){let e=Q,{walk:t,neighbors:n}=it(J,Y.index.grid,e);for(let n of t)q.dot(S(n,n.b,se(n,e,O(J))[0]),!0);t.length||q.dot(x(e.x,e.z+9),!1);for(let{item:t,distance:r}of n){let n=q.screenPoint(e),i=q.screenPoint(t),a=Math.atan2(i.z-n.z,i.x-n.x);E8.push({x:n.x,z:n.z-24-E8.length*20,label:`→↘↓↙←↖↑↗`[(Math.round(a*4/Math.PI)+8)%8]+r+`m`})}for(let n of t){let t=q.screenPoint(S(n,n.b,se(n,e,O(J))[0]));E8.push({...t,label:`👣`})}yx((t.length?`◉ `:`○ `)+sb(`R1`)+` `+t.length+`　`+n.map(({item:t,distance:n})=>{let r=q.screenPoint(e),i=q.screenPoint(t),a=Math.atan2(i.z-r.z,i.x-r.x);return`→↘↓↙←↖↑↗`[(Math.round(a*4/Math.PI)+8)%8]+n+`m`}).join(` `))}t8=!1}else if(Z===`pick`&&r){if(j(n,O(J))||p9(n)&&!p9(n)?.b){yx(W(`道か空地を選択`,`Choose a path or open land`));return}Z=``,a7({...n,yaw:J.cam.yaw,h:1.7,pitch:7,fov:60})}else if(Z===`measure`)v9(``),q.mark([]);else if(Z===`copy`){let{plan:e,excluded:t}=B(J,i9,n,``);if(e.items.length){let n=prompt(W(`設計図名 · 除外 `,`Name · excluded `)+t,J.name+` `+(Cb.plans.length+1));n&&(e.name=n,Cb.plans.push(e),r7())}else yx(W(`選択なし`,`Empty`))}else if(Z===`paste`){let e=Ce(J,Cb.plans[f8],n,n8,c8);x2(J,e,Y.index.grid),xe(J,e,!0,!0,Y.index.grid),v8=e,q.mark(e.add)}else if(Z===`edit`){if(J.tool[0]===`R`&&J.tool!==`R8`&&!p8&&!l9&&i8!==`straight`&&(o8||!r)){let e=h9(n);i8===`curve`&&!a8&&b(a9,e)>=5&&(a8={a:a9,b:e,pin:S(a9,e,.5)}),o8&&a8&&!r&&(a8.pin=n),o8=!1,g9(n),v8=$,s9.id=0;let t=u9;t7(),t&&yx(fb(Error(t)));return}if(r&&J.tool[0]===`R`&&!p8&&!l9&&($=be(),o9?.b&&!bb.querySelector(`[data-a="confirm"]`))){s9={id:o9.stroke??o9.id,t:e.timeStamp,p:t},E7(),b(r9,n9)>0&&q.mark([]);return}if(((!r||$.add.length)&&J.tool[0]===`R`||p8===`cut`)&&b9(n),E7(),o9&&r&&!l9&&!wb&&!p8&&!$.add.length&&(o9.k[0]===J.tool[0]||J.tool[0]===`R`&&o9.b)?s9={id:o9.stroke??o9.id,t:e.timeStamp,p:t}:s9.id=0,wb&&!$.add.length&&($=be()),$.remove.length&&$.add.length&&!wb)xe(J,$,!1,!0,Y.index.grid),v8=$;else if($.add.length||$.remove.length||$.cuts.length){let e=wb;n7($),$.cuts.length&&p8===`cut`&&yx(J.cuts.includes($.cuts[0])?W(`切断`,`Disconnected`):W(`接続`,`Connected`)),e&&r7(),!e&&!p8&&$.add.length&&(ob.tips=!1,xx())}else q.mark([]),u9===`frontage`&&!r8.length?yx(W(`先に道路を敷設`,`Build a road first`)):u9&&yx(fb(Error(u9)))}bx(),t7(),u9===`empty`&&document.querySelector(`.stock`)?.classList.add(`attention`)}catch(e){v8=be(),q.mark([]),yx(fb(e)),t7(),e.message===`empty`&&document.querySelector(`.stock`)?.classList.add(`attention`)}},window.addEventListener(`pointercancel`,_9),yb.onwheel=e=>{e.preventDefault();let t=Math.exp(e.deltaY*.001);Tb?Tb.fov=P(Tb.fov*t,30,85):J.cam.h=P(J.cam.h*t,50,1e5),Tx(!1)},window.onresize=()=>{_9(),Tx(),t7()};function x9(e){document.hidden||(!Tb&&X!==`home`&&Cb.worlds.includes(J)&&e-b8>500&&(Y.tick(px()),e7(),b8=e),X!==`home`&&(!ob.idle||t9.size||e-nx<1200||e-rx>95)&&(q.draw(e,J.play),rx=e)),requestAnimationFrame(x9)}(async function(){try{Cb=await Sb.load(),h8=!0,Sb.fallback&&yx(W(`前世代を復元`,`Previous save restored`))}catch(e){g8=!0,yx(fb(e))}J.cam={...J.cam,x:-105,h:285},t7(),requestAnimationFrame(x9);function e(){Cb.worlds.includes(J)&&(Y.tick(px()),bx())}if(setInterval(()=>{if(!document.hidden&&!Tb&&(e(),Cb.worlds.includes(J))){Y.refresh(!1);let e=document.querySelector(`.activity`);e&&(e.innerHTML=x5()),Tx()}},3e4),document.addEventListener(`visibilitychange`,()=>{_9(),document.hidden?e():(mx(),e(),e7()),navigator.userActivation?.hasBeenActive&&gb()}),window.addEventListener(`pagehide`,e),location.protocol!==`file:`&&`serviceWorker`in navigator){let t=`po2.autoResume`;try{let e=sessionStorage.getItem(t);sessionStorage.removeItem(t);let n=Cb.worlds.find(t=>t.id===e);n&&h8&&!g8&&Ex(n)}catch{}a2(()=>!m&&!Z&&!Tb&&!t8&&!d7&&!t9.size&&!S8&&!g8&&h8&&(!X||X===`home`),async()=>{e(),await x8},()=>{try{!X&&Cb.worlds.includes(J)&&sessionStorage.setItem(t,J.id)}catch{}})}})();