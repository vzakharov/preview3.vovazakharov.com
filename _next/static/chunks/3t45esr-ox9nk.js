(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,858270,946413,e=>{"use strict";e.i(414680);var t=e.i(93699),n=e.i(754118),a=e.i(587136);let r={taken:new Set,sold:new Map,mannequins:new Map,sheets:new Map,pens:new Set,drawings:new Map},s=e=>t=>t.about===e;e.s(["n",0,r,"e",0,function(e){let n=[...e.values()];return{taken:new Set(n.filter(s("find")).map(({room:e})=>e)),sold:new Map(n.filter(s("room")).map(({room:e,seq:t,owner:n})=>[e,{seq:t,owner:n}])),mannequins:new Map(n.filter(s("mannequin")).map(({room:e,beat:t})=>[e,t])),sheets:new Map(n.filter(s("haunted-sheet")).map(({room:e,beat:t})=>[e,t])),pens:new Set(n.filter(s("pen")).map(({room:e})=>e)),drawings:new Map(n.filter(s("drawing")).map(({room:e,receipt:n,fate:a,redrawn:r,creature:s})=>[e,{pinnedAt:n.at,by:n.by===t.e?void 0:n.by,fate:a,redrawn:r,creature:s}]))}},"Q",0,({pinnedAt:e,redrawn:t})=>t??e,"z",0,({sold:e,drawings:t})=>n=>e.has(n)||t.has(n),"R",0,function(e,r){let o=[...e.values()],l=o.filter(s("player")).find(e=>e.player===r);return{balance:l?.balance??0,reserved:o.filter(s("drawing")).filter(({receipt:e})=>e.by===r).reduce((e,{reserved:t})=>e+t,0),matchboxes:l?.matchboxes??[],pens:l?.pens??[],sheets:l?.hauntedSheets??[],cubons:l?.cubons??[],holdings:new Set(o.filter(s("room")).filter(({owner:e})=>e===r).map(({room:e})=>e)),deeds:function(e,r){let s=new Map;for(let o of e){let e=function(e,r){if("scores"===e.about){let t=(0,a.h)(e.machine);return e.best.some(e=>e.player===r)&&null!==t?[t,(0,n.O)(e,"about","machine","text")]:null}return"drawing"!==e.about||(0,t.r)(e)!==r?null:[e.room,(0,n.O)(e,"about")]}(o,r);if(null===e)continue;let[l,i]=e;s.set(l,[...s.get(l)??[],i])}return s}(o,r)}}],946413),e.s([],858270)},465361,359372,375583,958156,e=>{"use strict";e.i(99354);var t=e.i(303018),n=e.i(195387);e.i(186104);var a=e.i(738745),r=e.i(98792),s=e.i(837560),o=e.i(66589),l=e.i(624056),i=e.i(760864),c=e.i(10012);let u=(e,t,n)=>(0,c.k)((0,c.C)(e,t,n));e.s(["B",0,(e,[t,n,a,r])=>u(e,t,n)*(1-u(e,a,r)),"y",0,u],359372);let h=50*Math.PI/180;function f(e,t){let n=t.u-e.u,a=t.v-e.v,r=Math.hypot(n,a);return!(r>.48)&&Math.cos(e.yaw)*n+Math.sin(e.yaw)*a>=r*Math.cos(h)}e.s(["d",0,.48,"Z",0,(e,{at:t,facing:n})=>(e.u-t.u)*n.u+(e.v-t.v)*n.v>0&&f(e,t),"H",0,f],375583);let d=Math.PI/2,p=e=>{let{n:t,x:n,y:a,isEast:r,toward:s}=e;return{n:t,x:n,y:a,isEast:r,toward:s,angle:function({openFor:e,shutAt:t}){let n=e=>d*u(e,0,.9);return null===t?n(e):n(t)*(1-u(e-t,0,.9))}(e)}};function w({x:e,y:t},n,a,r){let[s,o]=n.isEast?[1+r,a]:[a,1+r];return{u:s+Number(n.x-e),v:o+Number(n.y-t)}}let m=(e,n)=>w(e,n,t.z.middle,0);function v(e,t){let{u:n,v:a}=m(e,t);return Math.hypot(n-e.u,a-e.v)}let b=({angle:e,...t})=>({...t,openFor:.9*(0,c.e)(e/d),shutAt:null}),g=(e,{n:t,x:n,y:a})=>e.n===t&&e.x===n&&e.y===a;e.s(["M",0,d,"F",0,e=>e?.shutAt===null?p(e):null,"H",0,function(e,t,n,a){if(null===n||void 0===a)return null;let r=(0,s.S)(n),l=[n,r].find(n=>g(t,(0,o.V)(n))&&g(e,(0,o.V)((0,s.S)(n)))),i=void 0===l?null:a(l);if(void 0===l||null===i)return null;let{n:c,x:u,y:h,isEast:f}=i;return{pose:(0,o.x)(t,l,i),door:{...n,n:c,x:u,y:h,isEast:f}}},"e",0,function(e,t,n){if(null===n||0===n.angle||n.n!==e.n||v(e,n)>.2)return t;let a=b(n);return t?.shutAt===null&&(0,r.Q)(t,n)&&t.openFor>=a.openFor?t:a},"q",0,function(e,t,n,a){let s=null===e?null:function(e,t,n){if(t.n!==e.n)return null;let a=e.openFor+n;if(null!==e.shutAt)return a-e.shutAt>=.9?null:{...e,openFor:a};let r=v(t,e)>.48;return{...e,openFor:a,shutAt:r?a:null}}(e,t,a),o=null!==s&&null===s.shutAt;return null===n||o&&(0,r.Q)(s,n)?s:n},"f",0,(e,t)=>(0,a.X)(e).filter(n=>f(e,m(e,n))&&t(n)).map(e=>({...e,openFor:0,shutAt:null})),"B",0,m,"I",0,(e,{pose:t,door:n})=>null!==n&&t.n!==e.n,"t",0,g,"$",0,w,"A",0,(e,t)=>null!==t&&t.angle>0&&(0,r.Q)(e,t)?b(t):e,"u",0,function(e,t){return e?.shutAt!==null||void 0===t||t(e)?e:{...e,shutAt:e.openFor}},"n",0,e=>null===e?null:p(e)],958156);let y=e=>n.u*e,E=[[0,1]],M=[[0,.5]],S=[[.5,1]],x=[],A=[[0,t.z.from],[t.z.to,1]],F=(e,t,[n,a])=>e.cutsOf(t).map(({corner:e})=>{let[t,r]=(0,l.d)(e);return{a:{u:t.u+n,v:t.v+a},b:{u:r.u+n,v:r.v+a}}});function O(e,t){let{n,x:c,y:u}=e,{slants:h=l.b}=t,f=t.ajar??null,p=e=>(0,r.Q)(e,a.L.wall)||null!==f&&(0,r.Q)(e,f)?A:h.stands(e,0)?h.stands(e,1)?E:M:h.stands(e,1)?S:x,m=[...null===f||f.angle<d&&g(e,(0,o.V)(f))?[]:[function(e,t){let{hinge:n,edge:a}=(0,s.t)(t);return{a:w(e,t,n,0),b:w(e,t,...a)}}(e,f)],...F(h,e,[0,0]),...i.A.flatMap(t=>F(h,(0,i.m)(e,t),t))];for(let e of[-1,0,1]){let a=BigInt(e);for(let r of[0,1]){let s=BigInt(r-1),o={n,x:c+s,y:u+a,isEast:!0};if(!t.isOpenEast(n,o.x,o.y))for(let[t,n]of p(o))m.push({a:{u:r,v:e+t},b:{u:r,v:e+n}});let l={n,x:c+a,y:u+s,isEast:!1};if(!t.isOpenSouth(n,l.x,l.y))for(let[t,n]of p(l))m.push({a:{u:e+t,v:r},b:{u:e+n,v:r}})}}return m}function _(e){if(e>=1)return[e-1,1n];if(e>=0)return[e,0n];let t=e+1;return t<1?[t,-1n]:[0,0n]}e.s(["H",0,y,"Z",0,function(e,t,n,a){let r=y(e.scale),s=Math.max(1,Math.ceil(Math.hypot(t,n)/(r/2))),{x:o,y:l,u:i,v:c}=e,u=O(e,a);for(let h=0;h<s;h+=1){({u:i,v:c}=function(e,t,n){let{u:a,v:r}=e;for(let e=0;e<4;e+=1){let e=!1;for(let s of t){let t=function({a:e,b:t},n){let a=t.u-e.u,r=t.v-e.v,s=Math.min(1,Math.max(0,((n.u-e.u)*a+(n.v-e.v)*r)/(a*a+r*r)));return{u:e.u+s*a,v:e.v+s*r}}(s,{u:a,v:r}),o=Math.hypot(a-t.u,r-t.v);if(o<n&&o>0){let s=n/o;a=t.u+(a-t.u)*s,r=t.v+(r-t.v)*s,e=!0}}if(!e)break}return{u:a,v:r}}({u:i+t/s,v:c+n/s},u,r));let[h,f]=_(i),[d,p]=_(c);i=h,c=d,(0n!==f||0n!==p)&&(o+=f,l+=p,u=O({...e,x:o,y:l},a))}return{...e,x:o,y:l,u:i,v:c}}],465361)},172401,58776,378989,963741,e=>{"use strict";let t,n,a,r,s,o,l,i,c,u,h,f;var d,p=e.i(415809),w=e.i(599565),w=w,m=e.i(38055),v=e.i(758045),b=e.i(891889),g=e.i(514287),y=e.i(955871),E=e.i(801236);let M=v.z.string().regex(/^-?\d+$/u),S=b.z.strictObject({world:v.z.string(),n:g.z.number().int(),x:M,y:M,what:y.z.enum(["room","east","south","east-opened","south-opened","east-portal","south-portal","east-crossed","south-crossed","walked"])}),x=b.z.strictObject({at:g.z.number()}),A=x.extend({name:y.z.enum(["map","run","voices"]),on:E.z.boolean().nullable()}),F=x.extend({player:v.z.string(),on:E.z.boolean()}),O=b.z.strictObject({switches:p.z.array(A).default([]),voices:p.z.array(F).default([])}).extend({seen:p.z.array(S).default([])}),_={seen:[],switches:[],voices:[]},R={seen:["world","n","x","y","what"],switches:["name"],voices:["player"]},W=(e,t)=>t.map(t=>e[t]);function H(e,t,n,a=()=>!1){let r=e=>W(e,n).join("/"),s=new Map(t.map(e=>[r(e),e]));return e.filter(e=>{let t=s.get(r(e));return void 0===t||a(e,t)})}let L=({at:e},t)=>e>t.at,$=(e,t)=>({seen:H(t.seen,e.seen,R.seen),switches:H(t.switches,e.switches,R.switches,L),voices:H(t.voices,e.voices,R.voices,L)}),T=(e,t)=>({...e,switches:H(e.switches,t.switches,R.switches),voices:H(e.voices,t.voices,R.voices)}),k=e=>Object.values(e).every(e=>0===e.length);e.s(["m",0,_,"y",0,R,"N",0,k,"Q",0,O,"O",0,W,"p",0,T,"M",0,$,"P",0,S,"b",0,function(e,t){let{seen:n,switches:a,voices:r}=T(e,t);return{seen:[...n,...t.seen],switches:[...a,...t.switches],voices:[...r,...t.voices]}}],58776);let I=Object.keys(R);async function N(){let e=await (0,m.L)("cube-kept",e=>{for(let[t,n]of Object.entries(R))e.objectStoreNames.contains(t)||e.createObjectStore(t,{keyPath:["owner",...n]})},I.length);return e?.addEventListener("versionchange",()=>{e.close()}),e}let D=e=>IDBKeyRange.bound(e,[...e,[]]);async function P(e,t){return p.z.array(w.looseObject({})).parse(await (0,m.r)(e.getAll(t))).map(e=>Object.fromEntries(Object.entries(e).filter(([e])=>"owner"!==e)))}async function j(e,t){let n=D([t]),a=await Promise.all(I.map(async t=>[t,await P(e.objectStore(t),n)]));return O.parse(Object.fromEntries(a))}let B=async(e,t)=>j(e.transaction(I,"readonly"),t);async function C(e,t,n,a){let r=e.transaction("seen","readonly").objectStore("seen");return O.parse({seen:await P(r,D([t,n,a]))}).seen}function q(e,t,n){for(let[a,r]of Object.entries(n)){let n=e.objectStore(a);for(let e of r)n.put({owner:t,...e})}}function U(e,t,n){let{seen:a,switches:r,voices:s}=R;for(let[o,l]of Object.entries({seen:n.seen.map(e=>W(e,a)),switches:n.switches.map(e=>W(e,r)),voices:n.voices.map(e=>W(e,s))})){let n=e.objectStore(o);for(let e of l)n.delete([t,...e])}}async function K(e,t,n){let a=e.transaction(I,"readwrite");q(a,t,n),await (0,m.j)(a)}async function z(e,t,n){let a=e.transaction(I,"readwrite"),r=await j(a,t),s=$(r,n);return k(s)||(q(a,t,s),await (0,m.j)(a)),{held:r,gained:s}}async function G(e,t){let n=await N();if(void 0===n)return null;try{return await z(n,e,t)}finally{n.close()}}async function Y(e,t){let n=e.transaction(I,"readwrite"),[a,r]=await Promise.all([j(n,""),j(n,t)]);k(a)||(q(n,t,$(r,a)),U(n,"",a),await (0,m.j)(n))}async function V(e,t,n){let a=e.transaction(I,"readwrite"),r=$(n,await j(a,t));U(a,t,T(n,r)),await (0,m.j)(a)}e.s(["U",0,"","Z",0,V,"a",0,Y,"Q",0,z,"o",0,G,"w",0,N,"x",0,K,"q",0,B,"p",0,C],378989);let Z="cube-map",Q="seen",X=[{name:"map",key:"cube.map",on:"on",off:"off"},{name:"run",key:"cube.runsUnheld",on:"run",off:"walk"}];async function J(e){if(!(await indexedDB.databases()).some(({name:e})=>e===Z))return;let t=await (0,m.L)(Z,e=>{e.createObjectStore(Q)});if(void 0===t)return;let n=t.transaction(Q,"readonly"),a=p.z.array(S).parse(await (0,m.r)(n.objectStore(Q).getAll()));await e({..._,seen:a});let r=t.transaction(Q,"readwrite");r.objectStore(Q).clear(),await (0,m.j)(r),t.close(),indexedDB.deleteDatabase(Z)}async function ee(e){let t=[];for(let{name:e,key:n,on:a,off:r}of X){let s=localStorage.getItem(n);(s===a||s===r)&&t.push({name:e,on:s===a,at:0})}if(0!==t.length)for(let{key:n}of(await e({..._,switches:t}),X))localStorage.removeItem(n)}async function et(e){await ee(e),await J(e)}let en=(d=e=>{reportError(e)},t=null,n=!1,a=Promise.withResolvers(),r=new Map,s=new Map,o=!1,l=new Set,i=e=>{for(let t of l)t(e)},c=e=>{let t=$({..._,switches:[...r.values()],voices:[...s.values()]},{..._,...e});for(let e of t.switches)r.set(e.name,e);for(let e of t.voices)s.set(e.player,e)},u=async(e,n)=>{let a=e&&await B(e,n);t===n&&(void 0!==a&&c(a),i("joined"))},h=async e=>{let t=await N();if(void 0!==t)return await et(async n=>{await z(t,e,n)}).catch(d),t},f=async e=>{if(n)return;let r=t,s=await a.promise;if(void 0===s)return;let o=null===r||""===r?t:r;null!==o&&(await K(s,o,e),o===t&&i("wrote"))},{belongTo:async e=>{let n=e??"",l=t;if(l!==n){t=n,o=!1,null===l?h(n).then(a.resolve,a.reject):""!==l&&(r.clear(),s.clear(),i("left"));try{let e=await a.promise;""===l&&void 0!==e&&await Y(e,n),await u(e,n)}finally{t===n&&(o=!0)}}},keeps:async()=>await a.promise!==void 0,floor:async(e,n)=>{let r=await a.promise;return void 0===r||null===t?[]:C(r,t,e,n)},map:async()=>{let e=await a.promise;return void 0===e||null===t?[]:(await B(e,t)).seen},see:async e=>f({..._,seen:[...e]}),isOn:e=>r.get(e)?.on??null,set:(e,t)=>{let n={name:e,on:t,at:Date.now()};r.set(e,n),f({..._,switches:[n]}).catch(d)},hears:e=>o&&r.get("voices")?.on!==!1&&s.get(e)?.on!==!1,hear:(e,t)=>{let n={player:e,on:t,at:Date.now()};s.set(e,n),f({..._,voices:[n]}).catch(d)},all:async e=>{let t=await a.promise;return void 0===t?null:B(t,e)},gain:(e,n)=>{e===t&&(c(n),i("joined"))},drop:async(e,t)=>{let n=await a.promise;void 0!==n&&await V(n,e,t)},finish:()=>{n=!0},subscribe:e=>(l.add(e),()=>{l.delete(e)})});e.s(["f",0,en],963741),e.s([],172401)},914394,887398,118269,937343,429256,e=>{"use strict";let t=e=>{let t=e[0],n=e.at(-1);return e.length>2&&void 0!==t&&void 0!==n&&t[0]===n[0]&&t[1]===n[1]},n=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],a=(e,t)=>[n(e,t,.25),n(e,t,.75)];function r(e,n=3){if(e.length<3)return e;if(t(e)){let t=e.slice(0,-1);for(let e=0;e<n;e+=1)t=function(e){return e.flatMap((t,n)=>a(t,e[(n+1)%e.length]??t))}(t);let r=t[0];return void 0===r?t:[...t,r]}let s=e;for(let e=0;e<n;e+=1)s=function(e){let t=e.slice(0,-1).flatMap((t,n)=>a(t,e[n+1]??t)),n=e[0],r=e.at(-1);return void 0===n||void 0===r?[]:[n,...t.slice(1,-1),r]}(s);return s}let s=(e,t)=>e.map(e=>e.map(e=>t(e))),o=(e,t,n=0,a=0)=>s(e,([e,r])=>[e*t+n,r*t+a]);function l(e){let t=e.flat();if(0===t.length)return[0,0,0,0];let n=t.map(([e])=>e),a=t.map(([,e])=>e);return[Math.min(...n),Math.min(...a),Math.max(...n),Math.max(...a)]}e.s(["a",0,l,"i",0,t,"C",0,s,"P",0,o,"k",0,r],887398);let i=(e,t=0)=>(Number.parseInt(e,16)-t)/12;function c(e){let t=e.startsWith("~"),n=3*!!e.startsWith("_"),a=e.replace(/^[~_]/u,"").split(" ").map(e=>[i(e.charAt(0)),i(e.charAt(1),n)]);return t?r(a):a}let u=e=>({lines:e,advance:l(e)[2]+.25}),h=new Map(Object.entries({A:["00 4c 80","13 73"],B:["00 0c","~0c 7c 76 06","~06 86 80 00"],C:["~89 8c 0c 00 80 83"],D:["00 0c","~0c 8c 80 00"],E:["80 00 0c 8c","06 66"],F:["00 0c 8c","06 66"],G:["~89 8c 0c 00 80 85","85 45"],H:["00 0c","80 8c","06 86"],I:["20 2c","00 40","0c 4c"],J:["~6c 60 00 03"],K:["00 0c","8c 05","37 80"],L:["0c 00 80"],M:["00 0c 46 8c 80"],N:["00 0c 80 8c"],O:["~00 80 8c 0c 00"],P:["00 0c","~0c 8c 85 05"],Q:["~00 80 8c 0c 00","53 80"],R:["00 0c","~0c 8c 85 05","45 80"],S:["~8a 8c 0c 06 86 80 00 02"],T:["4c 40","0c 8c"],U:["~0c 00 80 8c"],V:["0c 40 8c"],W:["0c 20 47 60 8c"],X:["00 8c","0c 80"],Y:["0c 46 8c","46 40"],Z:["0c 8c 00 80"],0:["~00 60 6c 0c 00"],1:["09 3c 30","00 60"],2:["~09 0c 6c 66 00","00 60"],3:["~0b 0c 6c 66 26","~26 66 60 00 01"],4:["50 5c 03 73"],5:["6c 0c 07","~07 67 60 00 01"],6:["~6b 6c 0c 00 60 66 06"],7:["0c 6c 20"],8:["~16 56 5c 1c 16","~00 60 66 06 00"],9:["~01 00 60 6c 0c 06 66"],".":["00 01"],",":["_14 11 00"],"!":["0c 04","01 00"],"?":["~09 0c 6c 66 36 34","31 30"],":":["07 08","00 01"],";":["07 08","_14 11 00"],"-":["06 46"],"–":["06 86"],_:["00 60"],"'":["0c 0a"],'"':["0c 0a","2c 2a"],"(":["~2c 0a 02 20"],")":["~0c 2a 22 00"],"/":["00 6c"],"+":["06 66","39 33"],"=":["04 64","08 68"],"%":["00 6c","~09 29 2c 0c 09","~40 60 63 43 40"],"&":["~80 19 1c 5c 58 04 00 50 84"],"#":["20 3c","50 6c","04 84","08 88"],$:["~6a 6c 0c 06 66 60 00 02","3c 30"],"*":["39 33","07 65","05 67"],"×":["03 69","09 63"],"~":["~05 07 37 35 65 67"],µ:["09 00","~09 03 63 69","69 63"],"→":["06 86","59 86 53"],"←":["86 06","39 06 33"],"↑":["40 4c","19 4c 79"],"↓":["4c 40","13 40 73"]}).map(([e,t])=>[e,u(t.map(e=>c(e)))])),f=u(["00 60 6c 0c 00"].map(e=>c(e))),d={lines:[],advance:.5},p=[...h.keys()];e.i(812361);var w=e.i(789137),m=e.i(393592);let v=m.F.struct({hand:m.F.over(m.F.key({hand:m.F.int}),m.F.struct({slant:m.F.normal(),shake:m.F.over(m.F.key({x:m.F.int,y:m.F.int}),m.F.struct({dx:m.F.normal(),dy:m.F.normal()}))}))}),b=(0,m.P)(v,e=>(0,w.D)("0")(`cube/lettering/scrawl/${e}`)),g=e=>e*e*(3-2*e);e.s(["f",0,function(e,t){let{slant:n,shake:a}=b.hand.at({hand:t});return s(e,([e,t])=>{let[r,s]=[e/.35,t/.35],[o,l]=[Math.floor(r),Math.floor(s)],[i,c]=[g(r-o),g(s-l)],u=(e,t)=>a.at({x:o+e,y:l+t}),[h,f,d,p]=[u(0,0),u(1,0),u(0,1),u(1,1)],w=e=>(h[e]*(1-i)+f[e]*i)*(1-c)+(d[e]*(1-i)+p[e]*i)*c;return[e+t*n*.1+.05*w("dx"),t+.05*w("dy")]})}],118269);var y=e.i(10012);let E=m.F.struct({sort:m.F.uniform(0,1),column:m.F.pick(3),low:m.F.pick(4),high:m.F.pick(3),lean:m.F.pick(2),reach:m.F.pick(3)}),M=m.F.struct({floor:m.F.over(m.F.key({n:m.F.int}),m.F.struct({slant:m.F.uniform(-.22,.22),round:m.F.uniform(0,1),weights:m.F.struct({stem:m.F.uniform(.3,1),bowl:m.F.uniform(.2,1),hook:m.F.uniform(.1,1),bar:m.F.uniform(.2,1),dot:m.F.uniform(0,.6)}),glyph:m.F.over(m.F.key({code:m.F.int,attempt:m.F.int}),m.F.struct({extra:m.F.pick(3),wide:m.F.pick(3),spine:E,second:E,third:E,fourth:E}))}))}),S=(0,m.P)(M,e=>(0,w.D)("0")(`cube/lettering/${e}`)),x=["stem","bowl","hook","bar","dot"],A=[0,0,3,6],F=[12,9,6],O={stem:({stemCell:e,footCell:t,headCell:n})=>[[e,t],[e,n]],bowl:({stemCell:e,footCell:t,headCell:n,leanCell:a,round:s})=>s?r([[e,n],[a,n],[a,t],[e,t]]):[[e,n],[a,(n+t)/2],[e,t]],hook({stemCell:e,footCell:t,headCell:n,leanCell:a,round:s,part:o}){let l=0===o.reach?t:n,i=[[e,l],[a,l],[a,l+(l===t?3:-3)]];return s?r(i):i},bar({footCell:e,headCell:t,wide:n,part:a}){if(0!==a.lean)return[[0,e],[n,t]];let r=e+a.reach*(t-e)/2;return[[0,r],[n,r]]},dot:({leanCell:e,part:t})=>[[e,1.5+3*t.low],[e,2.5+3*t.low]]};function _(e,t,n,a){let r=e.column*n/2,s=A[e.low]??0,o=F[e.high]??12,l=0===r?1:r===n?-1:2*e.lean-1,i=n/2*(r===n/2?1:1+e.reach/2),c=Math.min(Math.max(r+l*i,0),n);return O[t]({stemCell:r,footCell:s,headCell:o-s>=3?o:12,leanCell:c,wide:n,round:a,part:e})}function R(e,t,n){let a=e.glyph.at({code:t,attempt:n}),r=4+2*a.wide,o=e.round>.5,i=a.spine.sort<.6?"stem":"bowl",c=[a.second,a.third,a.fourth].slice(0,a.extra+1),h=s([_(a.spine,i,r,o),...c.map(t=>_(t,function(e,t){let n=e*x.reduce((e,n)=>e+t[n],0);for(let e of x)if((n-=t[e])<0)return e;return"stem"}(t.sort,e.weights),r,o))],([e,t])=>[e/12,t/12]),f=s(h,([t,n])=>[t+e.slant*n,n]),[d]=l(f);return u(s(f,([e,t])=>[e-d,t]))}let W=e=>e.lines.map(e=>e.map(([e,t])=>`${e.toFixed(3)},${t.toFixed(3)}`)).join("|"),H=p.filter(e=>/^[\dA-Z]$/.test(e)),L=new Map,$=e=>({storey:e,strangeness:(0,y.C)(e,8,40),looseness:(0,y.C)(e,53,66)}),T=$(1),k=m.F.struct({floor:m.F.over(m.F.key({n:m.F.int}),m.F.struct({swap:m.F.over(m.F.key({code:m.F.int}),m.F.uniform(0,1)),drift:m.F.over(m.F.key({code:m.F.int,piece:m.F.int}),m.F.struct({dx:m.F.normal(),dy:m.F.normal(),turn:m.F.normal()}))}))}),I=(0,m.P)(k,e=>(0,w.D)("0")(`cube/lettering/decay/${e}`));function N(e,t){let n=e.toUpperCase(),a=n.codePointAt(0)??0,{storey:r,strangeness:o}=t;return function(e,t,n){let{looseness:a,storey:r}=n;if(0===a)return e;let{drift:o}=I.floor.at({n:r}),l=Math.max(1,Math.round(8*(1-a)/.5)),i=(a>.5?e.lines.flatMap(e=>(function(e,t){let n=[];for(let a=0;a<e.length-1;a+=t)n.push(e.slice(a,a+t+1));return 0===n.length?[e]:n})(e,l)):e.lines).flatMap((e,n)=>{let{dx:r,dy:l,turn:i}=o.at({code:t,piece:n}),[c,u]=function(e){let[t,n]=[0,0];for(let[a,r]of e)t+=a,n+=r;let a=Math.max(e.length,1);return[t/a,n/a]}(e),h=.9*i*a,[f,d]=[Math.cos(h),Math.sin(h)];return s([e],([e,t])=>{let[n,s]=[e-c,t-u];return[c+n*f-s*d+.3*r*a,u+n*d+s*f+.3*l*a]})});return{...e,lines:i}}((o>0&&I.floor.at({n:r}).swap.at({code:a})<o?(function(e){let t=L.get(e);if(void 0!==t)return t;let n=S.floor.at({n:e}),a=new Set,r=new Map;for(let e of H){let t=e.codePointAt(0)??0,s=R(n,t,0);for(let e=1;e<6&&a.has(W(s));e+=1)s=R(n,t,e);a.add(W(s)),r.set(e,s)}return L.set(e,r),r})(r).get(n):void 0)??(""===e.trim()?d:h.get(e)??h.get(e.toUpperCase())??f),a,t)}e.s(["O",0,T,"L",0,N,"P",0,$],937343),e.s(["L",0,function(e,t){let n=0;for(let a of e)n+=N(a,t).advance;return n},"Q",0,function(e,t,n=0){let a=[],r=0;for(let s of e){let{lines:e,advance:l}=N(s,t);a.push(...o(e,1,r)),r+=l+n}return a}],429256),e.s([],914394)},796515,e=>{"use strict";let t=e=>Math.atan2(Math.sin(e),Math.cos(e)),n=2*Math.PI,a=(e,n,a)=>e+a*t(n-e);e.s(["F",0,(e,t)=>a(e,t,1),"M",0,e=>(e%n+n)%n,"D",0,t,"h",0,a])},530434,942815,e=>{"use strict";let t=(0,e.i(555249).K)("gpu/shared/shader/hash",`
fn mix32(x: u32) -> u32 {
  var h = x;
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  return h;
}

/// \`a\` and \`b\` hashed into one word.
fn hashOf(a: u32, b: u32) -> u32 {
  return mix32(a ^ mix32(b + 0x9e3779b9u));
}

/// A word as a number in [0, 1).
fn unitOf(h: u32) -> f32 {
  return f32(h >> 8u) / 16777216.0;
}

/// The word of lattice cell \`cell\` under \`salt\`.
fn cellHash(cell: vec2i, salt: u32) -> u32 {
  return hashOf(hashOf(bitcast<u32>(cell.x), bitcast<u32>(cell.y)), salt);
}

/// The word of lattice point \`point\` under \`salt\` in one round of the
/// mixer: for a lattice read many times a pixel, where \`cellHash\`'s four
/// rounds a point are the whole cost.
fn pointHash(point: vec3i, salt: u32) -> u32 {
  let spread =
    bitcast<vec3u>(point) * vec3u(0x9e3779b1u, 0x85ebca77u, 0xc2b2ae3du);
  return mix32(spread.x + spread.y + spread.z + salt);
}

/// Smooth noise in [0, 1), one lattice cell per unit of \`p\`.
fn valueNoise(p: vec2f, salt: u32) -> f32 {
  return valueNoiseIn(vec2i(floor(p)), fract(p), salt);
}

/// \`valueNoise\` at the point \`f\` across lattice cell \`cell\`, for a caller
/// that counts whole cells in integers where a float would lose the fraction.
fn valueNoiseIn(cell: vec2i, f: vec2f, salt: u32) -> f32 {
  let u = f * f * (3.0 - 2.0 * f);
  let a = unitOf(cellHash(cell, salt));
  let b = unitOf(cellHash(cell + vec2i(1, 0), salt));
  let c = unitOf(cellHash(cell + vec2i(0, 1), salt));
  let d = unitOf(cellHash(cell + vec2i(1, 1), salt));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

/// \`octaves\` of valueNoise, each twice as fine and half as strong, in [0, 1).
fn fbm(p: vec2f, salt: u32, octaves: i32) -> f32 {
  var sum = 0.0;
  var weight = 0.5;
  var at = p;
  for (var octave = 0; octave < octaves; octave++) {
    sum += weight * valueNoise(at, salt + u32(octave));
    at *= 2.0;
    weight *= 0.5;
  }
  return sum / (1.0 - 2.0 * weight);
}

/// The point lattice cell \`cell\` holds, \`word\` being its \`cellHash\`.
fn cellPoint(cell: vec2i, word: u32) -> vec2f {
  return vec2f(cell) + vec2f(unitOf(word), unitOf(mix32(word)));
}

/// Cells of a unit lattice, one point in each: x is the distance to the
/// nearest point, y that point's own random number in [0, 1).
fn worley(p: vec2f, salt: u32) -> vec2f {
  let cell = vec2i(floor(p));
  var nearest = vec2f(8.0, 0.0);
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      let distance = length(cellPoint(other, word) - p);
      if (distance < nearest.x) {
        nearest = vec2f(distance, unitOf(mix32(word ^ 0xa5a5a5a5u)));
      }
    }
  }
  return nearest;
}

/// How far \`p\` stands from the nearest wall between \`worley\`'s cells: 0 on
/// the web of walls, rising into each cell.
fn cellWalls(p: vec2f, salt: u32) -> f32 {
  let cell = vec2i(floor(p));
  var first = 8.0;
  var second = 8.0;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let distance = length(cellPoint(other, cellHash(other, salt)) - p);
      if (distance < first) {
        second = first;
        first = distance;
      } else if (distance < second) {
        second = distance;
      }
    }
  }
  return second - first;
}
`);e.s(["f",0,t],942815),e.s([],530434)},211076,555249,997953,e=>{"use strict";let t=(e,t,...n)=>({id:e,listing:t,needs:n}),n=e=>Number.isInteger(e)?e.toFixed(1):String(e);e.s(["a",0,function(e){let t=new Map,n=e=>{let a=t.get(e.id);if(void 0!==a){if(a!==e)throw Error(`Two WGSL pieces are both named ${e.id}`);return}for(let t of e.needs)n(t);t.set(e.id,e)};for(let t of e)n(t);return[...t.values()].map(({listing:e})=>e.trim()).join("\n\n")},"W",0,n,"E",0,e=>`vec${String(e.length)}f(${e.map(e=>n(e)).join(", ")})`,"K",0,t],555249);let a=t("gpu/shared/view/sight-line",`
/// The way from \`eye\` through \`uv\` on the screen, unit length; \`inverse\` takes
/// clip space back to the frame the mesh is in.
fn sightThrough(inverse: mat4x4f, eye: vec3f, uv: vec2f) -> vec3f {
  let along = inverse * vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.5, 1.0);
  return normalize(along.xyz / along.w - eye);
}
`);e.s(["f",0,a],997953),e.s([],211076)},838275,e=>{"use strict";e.s(["t",0,(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],"Y",0,(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],"g",0,(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],"F",0,(e,t)=>[e[0]*t,e[1]*t,e[2]*t],"Z",0,([e,t,n])=>{let a=Math.hypot(e,t,n);return[e/a,t/a,n/a]}])},82566,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.t])},69589,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Y])},219810,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.F])},908138,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Z])},958383,e=>{"use strict";e.s(["f",0,function(e){let t=e>>>0;return()=>{let e=t=t+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}}])},632756,e=>{"use strict";var t=e.i(10012);let n={ground:6360,top:6460,rayleigh:{scatter:[.005802,.013558,.0331],height:8},mie:{scatter:[.04,.043,.047],absorb:[.004,.004,.0045],height:1.2,g:.8},ozone:{absorb:[65e-5,.001881,85e-6],centre:25,half:15},albedo:[.04,.05,.065]},a={width:128,height:64},r={width:8,height:24},s=n.ground,o=n.top,l=Math.sqrt(o*o-s*s),i=e=>[e(0),e(1),e(2)],c=e=>({rayleigh:Math.exp(-e/n.rayleigh.height),mie:Math.exp(-e/n.mie.height),ozone:Math.max(0,1-Math.abs(e-n.ozone.centre)/n.ozone.half)}),u=e=>{let t=c(e);return{rayleigh:i(e=>n.rayleigh.scatter[e]*t.rayleigh),mie:i(e=>n.mie.scatter[e]*t.mie)}},h=e=>{let t=c(e);return i(e=>n.rayleigh.scatter[e]*t.rayleigh+(n.mie.scatter[e]+n.mie.absorb[e])*t.mie+n.ozone.absorb[e]*t.ozone)},f=(e,t)=>-e*t+Math.sqrt(Math.max(0,e*e*(t*t-1)+o*o)),d=(e,t)=>{let n=e*e*(t*t-1)+s*s;return t<0&&n>=0?-e*t-Math.sqrt(n):null},p=(e,t)=>{let n=f(e,t)/40,a=[0,0,0];for(let r=0;r<40;r++){let o=(r+.5)*n,l=h(Math.max(0,Math.sqrt(o*o+2*e*t*o+e*e)-s));for(let e of[0,1,2])a[e]=(a[e]??0)+l[e]*n}return i(e=>a[e]??0)},w=({width:e,height:t},n)=>{let a=new Float32Array(e*t*4);for(let r=0;r<t;r++)for(let s=0;s<e;s++){let o=n(s/(e-1),r/(t-1));a.set([...o,1],(r*e+s)*4)}return{width:e,height:t,data:a}},m=(e,n,a)=>{let r=(0,t.Z)(n)*(e.width-1),s=(0,t.Z)(a)*(e.height-1),o=Math.min(Math.floor(r),e.width-2),l=Math.min(Math.floor(s),e.height-2),c=r-o,u=s-l,h=(t,n,a)=>e.data[((l+n)*e.width+o+t)*4+a]??0;return i(e=>(h(0,0,e)*(1-c)+h(1,0,e)*c)*(1-u)+(h(0,1,e)*(1-c)+h(1,1,e)*c)*u)},v=e=>{let t=null;return()=>(t??={value:e()}).value},b=v(()=>w(a,(e,t)=>{let n,a,r,c,{r:u,mu:h}=(c=(r=o-(a=Math.hypot(n=t*l,s)))+e*(n+l-r),{r:a,mu:Math.min(1,Math.max(-1,0===c?1:(l*l-n*n-c*c)/(2*a*c)))}),f=p(u,h);return i(e=>Math.exp(-f[e]))})),g=(e,t)=>{let n,a;return null!==d(e,t)?[0,0,0]:m(b(),...(n=Math.sqrt(Math.max(0,e*e-s*s)),a=o-e,[(f(e,t)-a)/(n+l-a),n/l]))},y=v(()=>{let e=p(s,1),t=i(t=>Math.exp(-e[t])),n=Math.max(...t);return i(e=>n/t[e])}),E=(e,t,n)=>Math.sqrt(Math.max(0,n*n+2*e*t*n+e*e)),M=1/(4*Math.PI),S=({r:e,mu:t,sun:n,between:a},r,o,l)=>{let c=[0,0,0],u=[1,1,1],f=0;for(let d=0;d<o;d++){let p=r*((d+1)/o)**2,w=p-f,m=f+.5*w;f=p;let v=E(e,t,m),b=h(Math.max(0,v-s)),g=i(e=>Math.exp(-b[e]*w)),y=i(e=>(u[e]??0)*(1-g[e])/Math.max(b[e],1e-9)),M=l(v,(e*n+m*a)/v,y);for(let e of[0,1,2])c[e]=(c[e]??0)+y[e]*M[e],u[e]=(u[e]??0)*g[e]}return{light:i(e=>c[e]??0),through:i(e=>u[e]??0)}},x=(e,t)=>{let n=d(e,t);return null===n?{reach:f(e,t),lands:!1}:{reach:n,lands:!0}},A=e=>{let t=g(s,e);return i(a=>n.albedo[a]*t[a]*Math.max(0,e)/Math.PI)},F=v(()=>w(r,(e,t)=>((e,t)=>{let n=[0,0,0],a=[0,0,0];for(let r=0;r<6;r++)for(let o=0;o<6;o++){let l=1-2*(r+.5)/6,c=l*t+Math.sqrt(Math.max(0,(1-l*l)*(1-t*t)))*Math.cos(Math.PI*(o+.5)/6),{reach:h,lands:f}=x(e,l),d=[0,0,0],p=S({r:e,mu:l,sun:t,between:c},h,16,(e,t,n)=>{let a=u(e-s),r=g(e,t);for(let e of[0,1,2])d[e]=(d[e]??0)+n[e]*(a.rayleigh[e]+a.mie[e]);return i(e=>(a.rayleigh[e]+a.mie[e])*r[e]*M)}),w=f?A((e*t+h*c)/s):[0,0,0];for(let e of[0,1,2])n[e]=(n[e]??0)+(p.light[e]+p.through[e]*w[e])/36,a[e]=(a[e]??0)+(d[e]??0)/36}return i(e=>(n[e]??0)/(1-Math.min(.95,a[e]??0)))})(s+.01+t*t*(o-s-.02),-.2+.7*e)));e.s(["C",0,n,"$",0,y,"G",0,h,"B",0,A,"U",0,S,"t",0,i,"A",0,x,"W",0,m,"X",0,F,"D",0,(e,n)=>[(n- -.2)/.7,Math.sqrt((0,t.Z)((e-s)/(o-s)))],"V",0,u,"i",0,g])},839100,744630,e=>{"use strict";var t=e.i(555249);e.i(211076);var n=e.i(838275),a=e.i(632756);let r=a.C.ground+.002,s=(e,t)=>{let s=(0,n.Y)(e,t),{reach:o,lands:l}=(0,a.A)(r,e[1]),i={r:r,mu:e[1],sun:t[1],between:s},c=[0,0,0],u=[0,0,0],{light:h,through:f}=(0,a.U)(i,o,32,(e,t,n)=>{let r=(0,a.V)(e-a.C.ground),s=(0,a.i)(e,t),o=(0,a.W)((0,a.X)(),...(0,a.D)(e,t));for(let e of[0,1,2])c[e]=(c[e]??0)+n[e]*r.rayleigh[e]*s[e],u[e]=(u[e]??0)+n[e]*r.mie[e]*s[e];return(0,a.t)(e=>(r.rayleigh[e]+r.mie[e])*o[e])}),d=l?(0,a.B)((r*t[1]+o*s)/a.C.ground):[0,0,0];return{rayleigh:(0,a.t)(e=>c[e]??0),mie:(0,a.t)(e=>u[e]??0),many:(0,a.t)(e=>h[e]+f[e]*d[e])}},o=(e,t)=>{var r,o;let l,i,c,u;return r=s(e,t),i=3/(16*Math.PI)*(1+(l=o=(0,n.Y)(e,t))*l),u=3/(8*Math.PI)*((1-(c=a.C.mie.g)*c)*(1+o*o))/((2+c*c)*(1+c*c-2*c*o)**1.5),(0,a.t)(e=>r.rayleigh[e]*i+r.mie[e]*u+r.many[e])},l=(e,t)=>{let n=Math.hypot(e[0],e[2]),r=[0,0,0];for(let a=0;a<8;a++){let s=Math.sqrt((a+.5)/8),l=Math.sqrt(1-s*s);for(let a=0;a<8;a++){let i=Math.PI*(a+.5)/8,c=o([l*Math.cos(i),t*s,l*Math.sin(i)],[n,e[1],0]);for(let e of[0,1,2])r[e]=(r[e]??0)+c[e]}}return(0,a.t)(e=>(r[e]??0)*Math.PI/64)},i=4*Math.PI/180,c=Math.PI/4,u=e=>{let t=(0,a.i)(r,e[1]),n=8/Math.max(...t),s=e=>(0,a.t)(t=>e[t]*n);return{white:n,sun:s(t),sky:s(l(e,1)),ground:s(l(e,-1)),horizon:s((e=>{let t=Math.hypot(e[0],e[2]),n=[0,0,0];for(let a=0;a<8;a++){let r=c+(Math.PI-c)*(a+.5)/8,s=o([Math.cos(i)*Math.cos(r),Math.sin(i),Math.cos(i)*Math.sin(r)],[t,e[1],0]);for(let e of[0,1,2])n[e]=(n[e]??0)+s[e]}return(0,a.t)(e=>(n[e]??0)*Math.PI/8)})(e))}};e.s(["w",0,r,"Q",0,o,"R",0,u,"B",0,s],744630);let h=Math.PI/180,f=9*h,d=-31*h,p=[Math.cos(f)*Math.cos(d),Math.sin(f),Math.cos(f)*Math.sin(d)],w=u(p),m=w.white,v=w.sun,b=w.sky,g=w.ground,y=w.horizon,E=(0,t.K)("outside/sun",`
const SUN_DIR = ${(0,t.E)(p)};
const SUN_LIGHT = ${(0,t.E)(v)};
const SKY_FILL = ${(0,t.E)(b)};
const GROUND_FILL = ${(0,t.E)(g)};
const HORIZON_FILL = ${(0,t.E)(y)};
`);e.s(["c",0,E,"K",0,p,"d",0,v,"N",0,m],839100)},571893,e=>{"use strict";e.i(530434);var t=e.i(555249);let n=[{name:"viewProjection",type:"mat4x4f",floats:16,doc:"World to clip."},{name:"inverse",type:"mat4x4f",floats:16,doc:"Clip to world."},{name:"eye",type:"vec4f",floats:4,doc:"The eye in the world; w is 1."},{name:"sun",type:"vec4f",floats:4,doc:"Towards the sun; w is 0."},{name:"clock",type:"vec4f",floats:4,doc:"Seconds into the hour, which hour, the screen's width and height."}],a=n.reduce((e,{floats:t})=>e+t,0),r=(0,t.K)("outside/frame",`
struct OutdoorFrame {
${n.map(({name:e,type:t,doc:n})=>`  /// ${n}
  ${e}: ${t},`).join("\n")}
};

@group(0) @binding(0) var<uniform> frame: OutdoorFrame;
`);e.s(["u",0,r,"c",0,a,"C",0,function({viewProjection:e,inverse:t,eye:r,sun:s,seconds:o,hour:l,width:i,height:c}){let u={viewProjection:e,inverse:t,eye:[...r,1],sun:[...s,0],clock:[o,l,i,c]},h=new Float32Array(a),f=0;for(let{name:e,floats:t}of n)h.set(u[e],f),f+=t;return h}])},650727,570029,e=>{"use strict";e.i(317683),e.i(675131),e.i(702239);var t=e.i(748618),n=e.i(257349),a=e.i(555249),r=e.i(687944),s=e.i(969716);e.i(530434);let o=(0,a.K)("outside/shore-wetness-numbers",`
const WAVES_BACK = ${(0,a.W)(6)};
const NEVER_WET = ${(0,a.W)(1e3)};
const DRY_SECONDS = ${(0,a.W)(28)};
const FILM_FROM = ${(0,a.W)(.4)};
const FILM_TO = ${(0,a.W)(5)};
`),l=(0,a.K)("nature/shared/shore/wetness",`
/// Seconds since a swash sheet last lay on sand \`bed\` metres over the still
/// sea, at a point whose own time is \`tau\` and whose shore keeps \`shelter\` of
/// a wave: 0 while one lies there, \`NEVER_WET\` where none of the last waves
/// reached.
fn drySince(tau: f32, bed: f32, shelter: f32) -> f32 {
  if (bed <= 0.0) {
    return 0.0;
  }
  let n = floor(turnsAt(tau));
  var dry = NEVER_WET;
  for (var back = 0.0; back < WAVES_BACK; back += 1.0) {
    let landed = crestOf(n - back);
    let since = tau - landed;
    let reach = swashReach(landed, shelter);
    // The sheet's tip passes the point going up and again coming down.
    let span = 2.0 * SEA_GRAVITY * (reach - bed);
    if (span > 0.0) {
      let launch = sqrt(2.0 * SEA_GRAVITY * reach);
      let comes = (launch - sqrt(span)) / (SEA_GRAVITY * BEACH_SLOPE);
      let leaves = (launch + sqrt(span)) / (SEA_GRAVITY * BEACH_SLOPE);
      if (since >= comes) {
        dry = min(dry, max(since - leaves, 0.0));
      }
    }
  }
  return dry;
}

/// How damp sand is \`dry\` seconds after the water left it, 1 soaked.
fn dampAfter(dry: f32) -> f32 {
  return exp(-dry / DRY_SECONDS);
}

/// How much of a film of water still stands on it, 1 a mirror.
fn filmAfter(dry: f32) -> f32 {
  return 1.0 - smoothstep(FILM_FROM, FILM_TO, dry);
}
`,o,s.f,r.f,t.f,n.U);e.s(["f",0,l],570029),e.s([],650727)},317683,675131,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);e.i(812361);var a=e.i(789137),r=e.i(393592);let s=[[4.5,3,.07],[10,6,.1],[21,12,.12]],o=r.F.struct({longer:r.F.uniform(0,1),start:r.F.uniform(0,1)}),l=(0,a.D)(n.y),i=(0,r.P)(r.F.struct({short:o,middle:o,long:o}),e=>l(`island/sea/cusps/${e}`)),c=[i.short,i.middle,i.long].map(({longer:e,start:t},n)=>{let[a=1,r=0,o=0]=s[n]??[];return[1/(a+r*e),o,t]});e.s(["$",0,c,"O",0,e=>c.reduce((t,[a,r,s])=>t+r*Math.sin(n.o*(a*e+s)),1)],675131);let u=(0,t.K)("outside/shore-cusped",`
fn cusped(across: f32) -> f32 {
  return 1.0
    + ${c.map(([e,a,r])=>`${(0,t.W)(a)} * sin(${(0,t.W)(n.o)} * (${(0,t.W)(e)} * across + ${(0,t.W)(r)}))`).join("\n    + ")};
}
`);e.s(["f",0,u],317683)},257349,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);let a=1/12,r=Math.sqrt(30/n.w)/a,s=[.8,1.15],o=(0,t.K)("outside/water-level-numbers",`
const SWELL_FEELS = ${(0,t.W)(30)};
const BEACH_SLOPE = ${(0,t.W)(a)};
const SHORE_SHALLOWEST = ${(0,t.W)(.3)};
const SHORE_LAG = ${(0,t.W)(r)};
const SHORE_FACING_REACH = ${(0,t.W)(4)};
const SHORE_LEE = ${(0,t.W)(.3)};
const SHOALS_FROM = ${(0,t.W)(4.55)};
const SURF_SHARE = ${(0,t.W)(.62)};
const BREAKS_FROM = ${(0,t.W)(s[0])};
const BREAKS_TO = ${(0,t.W)(s[1])};
const RUNUP_SHARE = ${(0,t.W)(.55)};
const SHEET_THICK = ${(0,t.W)(1.5)};
const SHEET_GATHERS = ${(0,t.W)(.5)};
const SHEET_REACHES = ${(0,t.W)(.6)};
const SHEET_SINKS = ${(0,t.W)(.1)};
const SHEET_SINKS_UNDER = ${(0,t.W)(.01)};
const DRY_UNDER = ${(0,t.W)(.03)};
const SHORE_ROUND = ${(0,t.W)(.012)};
`);e.s(["$",0,a,"f",0,s,"x",0,.03,"W",0,.55,"c",0,.5,"Y",0,.6,"P",0,.1,"Q",0,.01,"E",0,1.5,"Z",0,4.55,"w",0,4,"u",0,r,"L",0,.3,"U",0,o,"m",0,.012,"n",0,.3,"H",0,.62,"a",0,30])},748618,e=>{"use strict";var t=e.i(555249),n=e.i(334461),a=e.i(386004),r=e.i(687944),s=e.i(969716),o=e.i(257349);let l=(0,t.K)("nature/shared/shore/shore-level",`
/// The greater of two levels, rounded where they cross.
fn shoreOver(a: f32, b: f32) -> f32 {
  return 0.5 * (a + b + sqrt((a - b) * (a - b) + SHORE_ROUND * SHORE_ROUND));
}

/// The depth a wave is timed over where the bed stands at \`bed\`.
fn shoreDepth(bed: f32) -> f32 {
  return max(-bed, 0.0) + SHORE_SHALLOWEST;
}

/// Seconds water \`depth\` deep has held a wave back since deep water.
fn shoreDelay(depth: f32) -> f32 {
  let q = sqrt(min(depth / SWELL_FEELS, 1.0));
  return SHORE_LAG * (1.0 - q) * (1.0 - q);
}

/// How fast that delay grows as the water shallows, seconds per metre.
fn shoreSlowing(depth: f32) -> f32 {
  let q = sqrt(min(depth / SWELL_FEELS, 1.0));
  return SHORE_LAG * (1.0 - q) / sqrt(depth * SWELL_FEELS);
}

/// How squarely the waves at a point still run with the open swell: 1 on the
/// beach that faces it, −1 in the island's lee.
fn shoreFacing(along: f32, steep: f32, bed: f32) -> f32 {
  let slow = shoreSlowing(shoreDepth(bed));
  let pace = SWELL_PACE;
  let ahead = pace + slow * along;
  return
    ahead / sqrt(
      pace * pace + 2.0 * pace * slow * along + slow * slow * steep * steep,
    );
}

/// What a shore facing the swell by \`facing\` keeps of a wave's height.
fn sheltered(facing: f32) -> f32 {
  return mix(SHORE_LEE, 1.0, smoothstep(-0.6, 0.7, facing));
}

/// The open swell's amplitude, metres, on a shore keeping \`shelter\` of it.
fn swellAmplitude(tau: f32, shelter: f32) -> f32 {
  return 0.5 * SWELL_HEIGHT * shelter * setsAt(tau);
}

/// A wave of amplitude \`open\` as the shallowing bed has stood it up.
fn shoaled(open: f32, bed: f32) -> f32 {
  return open * max(1.0, pow(SHOALS_FROM / shoreDepth(bed), 0.25));
}

/// How far a wave of amplitude \`open\` has gone toward breaking, 0 to 1 and past.
fn steepness(open: f32, bed: f32) -> f32 {
  return shoaled(open, bed) / max(0.5 * SURF_SHARE * -bed, 1e-4);
}

/// How broken a wave \`steep\` toward breaking is: 0 unbroken, 1 a bore.
fn breaking(steep: f32) -> f32 {
  return smoothstep(BREAKS_FROM, BREAKS_TO, steep);
}

/// How high up the sand, metres, the wave that landed at \`landed\` runs.
fn swashReach(landed: f32, shelter: f32) -> f32 {
  return RUNUP_SHARE * SWELL_HEIGHT * shelter * setsAt(landed);
}

/// How broken the waves are over a bed at \`bed\` in a point's own time \`tau\`.
fn brokenAt(tau: f32, bed: f32, shelter: f32) -> f32 {
  return breaking(steepness(swellAmplitude(tau, shelter), bed));
}

/// The waves' surface over a bed below the still sea, metres about it.
fn surfLevel(tau: f32, bed: f32, shelter: f32) -> f32 {
  let open = swellAmplitude(tau, shelter);
  let steep = steepness(open, bed);
  let limit = 0.5 * SURF_SHARE * max(-bed, 0.0);
  let tall = min(shoaled(open, bed), limit);
  let turns = turnsAt(tau);
  let phase = turns - floor(turns);
  let shape =
    mix(peaked(phase, 0.75 * min(steep, 1.0)), bore(phase), breaking(steep));
  return tall * shape;
}

/// How deep wave \`n\`'s sheet lies on sand at \`bed\`, in a point's own time
/// \`tau\`: nothing before the wave lands or past its tongue's tip.
fn sheetDepth(n: f32, tau: f32, bed: f32, shelter: f32) -> f32 {
  let landed = crestOf(n);
  let since = tau - landed;
  let launch = sqrt(2.0 * SEA_GRAVITY * swashReach(landed, shelter));
  let up = max(bed, 0.0) / BEACH_SLOPE;
  let thin =
    launch - 0.5 * SEA_GRAVITY * BEACH_SLOPE * since - up / max(since, 1e-3);
  if (since <= 0.0 || thin <= 0.0) {
    return 0.0;
  }
  return
    SHEET_THICK
      / (9.0 * SEA_GRAVITY)
      * thin
      * thin
      * smoothstep(0.0, SHEET_GATHERS, since)
      * exp(min(bed, 0.0) / 0.25);
}

/// The sea's slow surface where the bed stands at \`bed\`, a point's \`run\`
/// metres along the swell's heading, keeping \`shelter\` of a wave and \`tongue\`
/// of that again in its swash, at \`seconds\`.
fn swellLevel(
  run: f32,
  bed: f32,
  shelter: f32,
  tongue: f32,
  seconds: f32,
) -> f32 {
  let tau = seconds - run * SWELL_PACE - shoreDelay(shoreDepth(bed));
  let thrown = shelter * tongue;
  let n = floor(turnsAt(tau));
  let sheet =
    max(sheetDepth(n, tau, bed, thrown), sheetDepth(n - 1.0, tau, bed, thrown));
  var low = bed - DRY_UNDER * smoothstep(0.0, 0.05, bed);
  if (bed < 0.0) {
    low = surfLevel(tau, bed, shelter);
  }
  if (sheet <= 0.0) {
    return low;
  }
  var top = max(bed, 0.0) + sheet;
  if (bed < 0.0) {
    top -= SHEET_SINKS * (1.0 - smoothstep(0.0, SHEET_SINKS_UNDER, sheet));
  }
  return mix(low, shoreOver(low, top), smoothstep(-SHEET_REACHES, -0.1, bed));
}
`,n.R,s.f,a.f,r.f,o.U);e.s(["f",0,l])},702239,e=>{"use strict";var t=e.i(10012),n=e.i(334461),a=e.i(257349);let r=e=>Math.max(-e,0)+a.n;function s(e){let t=Math.sqrt(Math.min(e/a.a,1));return a.u*(1-t)*(1-t)}let o=(e,t)=>e*Math.max(1,(a.Z/r(t))**.25);function l(e,r,s,o){let l=(0,n.Z)(e),i=r-l,c=Math.sqrt(2*n.w*(a.W*n.$*o*(0,n.x)(l))),u=Math.max(s,0)/a.$,h=c-.5*n.w*a.$*i-u/Math.max(i,.001);return i<=0||h<=0?0:a.E*h*h/(9*n.w)*(0,t.j)(0,a.c,i)*Math.exp(Math.min(s,0)/.25)}e.s(["V",0,e=>(0,t.h)(a.L,1,(0,t.j)(-.6,.7,e)),"k",0,s,"W",0,r,"m",0,function(e,t,s){var o;let l,i=(l=Math.sqrt(Math.min((o=r(s))/a.a,1)),a.u*(1-l)/Math.sqrt(o*a.a)),c=1/n.O;return(c+i*e)/Math.sqrt(c*c+2*c*i*e+i*i*t*t)},"i",0,function(e,i,c,u,h){let f,d,p,w,m,v,b=h-e/n.O-s(r(i)),g=c*u,y=Math.floor((0,n.N)(b)),E=Math.max(l(y,b,i,g),l(y-1,b,i,g)),M=i<0?(d=o(f=.5*n.$*c*(0,n.x)(b),i)/Math.max(-(.5*a.H*i),1e-4),p=.5*a.H*Math.max(-i,0),w=Math.min(o(f,i),p),v=(m=(0,n.N)(b))-Math.floor(m),w*(0,t.h)((0,n.e)(v,.75*Math.min(d,1)),(0,n.H)(v),(0,t.j)(a.f[0],a.f[1],d))):i-a.x*(0,t.j)(0,.05,i);if(E<=0)return M;let S=Math.max(i,0)+E-(i<0?a.P*(1-(0,t.j)(0,a.Q,E)):0);return(0,t.h)(M,.5*(M+S+Math.sqrt((M-S)*(M-S)+a.m*a.m)),(0,t.j)(-a.Y,-.1,i))}])},464455,e=>{"use strict";e.i(334461),e.i(386004),e.i(687944),e.s([])},386004,687944,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);let a=(0,t.K)("outside/swell-course",`
const SWELL_RUNS = ${(0,t.E)(n.p)};
const SWELL_RUNS_X = ${(0,t.W)(n.p[0])};
const SWELL_RUNS_Z = ${(0,t.W)(n.p[1])};
/// Seconds the open swell takes over a metre.
const SWELL_PACE = ${(0,t.W)(1/n.O)};
`);e.s(["f",0,a],386004);let r=(0,t.K)("outside/swell-numbers",`
const SEA_GRAVITY = ${(0,t.W)(n.w)};
const SWELL_HEIGHT = ${(0,t.W)(n.$)};
const HOUR_SECONDS = ${(0,t.W)(n.Y)};
const RADIANS_A_TURN = ${(0,t.W)(n.o)};
const WAVES = ${(0,t.W)(n.a)};
const PERIOD = ${(0,t.W)(n.B)};
const BORE_FACE = ${(0,t.W)(n.n)};
const BORE_FACE_SPAN = ${(0,t.W)(1-n.n)};
const BORE_FALL = ${(0,t.W)(n.j)};
const BORE_MEAN = ${(0,t.W)(n.M)};
`);e.s(["f",0,r],687944)},969716,e=>{"use strict";var t=e.i(555249),n=e.i(334461),a=e.i(687944);let r=(0,t.K)("nature/shared/swell/swell-train",`
/// How many crests have passed a point whose own time is \`tau\` seconds.
fn turnsAt(tau: f32) -> f32 {
  return WAVES * tau / HOUR_SECONDS + swellDrift(tau);
}

/// The moment, in a point's own time, that crest \`n\` passes it.
fn crestOf(n: f32) -> f32 {
  var tau = n * PERIOD;
  for (var i = 0; i < 5; i++) {
    tau = (n - swellDrift(tau)) * PERIOD;
  }
  return tau;
}

/// A wave that has felt the bottom, at \`phase\` turns after its crest: crests
/// sharpened and troughs flattened by \`sharp\` in [0, 1), the height from crest
/// to trough staying 2 (Abreu et al. 2010, skewed with no asymmetry).
fn peaked(phase: f32, sharp: f32) -> f32 {
  let blunt = sqrt(1.0 - sharp * sharp);
  let swing = cos(RADIANS_A_TURN * phase);
  return blunt * (swing - sharp / (1.0 + blunt)) / (1.0 - sharp * swing);
}

/// A broken wave at \`phase\` turns after its front passed: highest just behind
/// the front, falling away, then the next front's steep face.
fn bore(phase: f32) -> f32 {
  let face = clamp((phase - BORE_FACE) / BORE_FACE_SPAN, 0.0, 1.0);
  let rise = face * face * (3.0 - 2.0 * face);
  let fall = exp(-BORE_FALL * phase);
  return 2.1 * (fall + (1.0 - fall) * rise - BORE_MEAN);
}
`,n.R,a.f);e.s(["f",0,r])},334461,e=>{"use strict";e.i(530434);var t=e.i(555249);e.i(812361);var n=e.i(789137),a=e.i(393592);let r=2*Math.PI,s=3600/420,o=3600/420*9.81/r,l=[Math.SQRT1_2,-Math.SQRT1_2],i=[[31,13,1],[53,17,1],[89,17,1]],c=[[19,9,.22],[37,9,.16],[61,13,.1]],u=e=>a.F.struct({cycles:a.F.pick(e),weight:a.F.uniform(.75,1.25),start:a.F.uniform(0,1)}),h=e=>a.F.struct({slow:u(e[0]?.[1]??1),middle:u(e[1]?.[1]??1),quick:u(e[2]?.[1]??1)}),f=(0,n.D)("0"),d=(0,a.P)(a.F.struct({drift:h(i),sets:h(c)}),e=>f(`island/sea/swell/${e}`));function p({slow:e,middle:t,quick:n},a,r,s){let o=[e,t,n].map(({cycles:e,weight:t,start:n},r)=>{let[s=1,,o=1]=a[r]??[];return{cycles:s+e,share:o*t,start:n}}),l=o.reduce((e,{share:t})=>e+t,0);return o.map(({cycles:e,share:t,start:n})=>[e,r*t/l*s(e),n])}let w=p(d.drift,i,.165,e=>420/(r*e)),m=p(d.sets,c,.47,()=>1),v=(e,t)=>e.reduce((e,[n,a,s])=>e+a*Math.sin(r*(n*t/3600+s)),0),b=e=>e.map(([e,n,a])=>`${(0,t.W)(n)} * sin(${(0,t.W)(r)} * fract(${(0,t.W)(e)} * tau / ${(0,t.W)(3600)} + ${(0,t.W)(a)}))`).join("\n    + "),g=(1-Math.exp(-3))/3,y=(0,t.K)("outside/swell",`
fn swellDrift(tau: f32) -> f32 {
  return ${b(w)};
}

fn setsAt(tau: f32) -> f32 {
  return 1.0
    + ${b(m)};
}
`);e.s(["n",0,.955,"j",0,3,"M",0,g,"O",0,o,"Y",0,3600,"B",0,s,"o",0,r,"w",0,9.81,"y",0,"0","$",0,.4,"p",0,l,"R",0,y,"a",0,420,"H",0,function(e){let t=Math.min(Math.max((e-.955)/(1-.955),0),1),n=Math.exp(-3*e);return 2.1*(n+t*t*(3-2*t)*(1-n)-g)},"Z",0,function(e){let t=e*s;for(let n=0;n<5;n+=1)t=(e-v(w,t))*s;return t},"e",0,function(e,t){let n=Math.sqrt(1-t*t),a=Math.cos(r*e);return n*(a-t/(1+n))/(1-t*a)},"x",0,e=>1+v(m,e),"N",0,e=>420*e/3600+v(w,e)])},595897,e=>{"use strict";var t=e.i(942815);let n=(0,e.i(555249).K)("nature/shared/water/caustics",`
/// The web of light moving water throws, 0 to 1, at \`t\` seconds.
fn caustics(p: vec2f, t: f32) -> f32 {
  let warp =
    vec2f(
      valueNoise(p * 0.9 + t * 0.15, 221u),
      valueNoise(p * 0.9 - t * 0.12 + 7.3, 222u),
    );
  let a = cellWalls(p * 2.4 + warp * 0.9, 223u);
  let b = cellWalls(p * 3.3 - warp * 0.7 + vec2f(t * 0.08, 3.1), 224u);
  let web =
    pow(1.0 - smoothstep(0.0, 0.34, a), 2.0) + pow(
      1.0 - smoothstep(0.0, 0.3, b),
      2.0,
    );
  return 0.5 * web;
}
`,t.f);e.s(["f",0,n])},7705,e=>{"use strict";e.i(595897),e.i(864925),e.i(981761),e.s([])},864925,56269,981761,e=>{"use strict";var t=e.i(555249),n=e.i(839100),a=e.i(571893);e.i(530434);let r=[.42,.063,.022],s=[.0035,.0048,.0062],o=r.map((e,t)=>e+(s[t]??0)/.0183),l=(0,t.K)("sea/water-optics",`
const ABSORB = ${(0,t.E)(r)};
const BACKSCATTER = ${(0,t.E)(s)};
const ATTENUATE = ${(0,t.E)(o)};
`);e.s(["f",0,l],56269);let i=(0,t.K)("nature/shared/water/water-light",`
/// What water returns of light meeting it head on.
const HEAD_ON = 0.0204;
/// What the water's body shows an eye inside it, of the light falling on it.
const DROWNED = vec3f(0.035, 0.13, 0.15);

/// What water reflects of light meeting it at \`cosine\`.
fn fresnel(cosine: f32) -> f32 {
  let away = 1.0 - clamp(cosine, 0.0, 1.0);
  let fifth = away * away * away * away * away;
  return HEAD_ON + (1.0 - HEAD_ON) * fifth;
}

/// What water \`depth\` metres deep keeps of light crossing it, per channel,
/// scattered light that goes on the same way counted in.
fn kept(depth: f32) -> vec3f {
  return exp(-ABSORB * max(depth, 0.0));
}
`,l);e.s(["f",0,i],981761);let c=(0,t.K)("nature/shared/water/water-body",`
/// The sun's light let in per unit of level surface.
fn sunEntering() -> vec3f {
  return SUN_LIGHT * frame.sun.y * (1.0 - fresnel(frame.sun.y));
}

/// The body in the open sun: the colour a ray running on through water
/// comes to, whatever lies at its end.
fn drownedBody() -> vec3f {
  return DROWNED * (sunEntering() + SKY_FILL);
}

/// \`colour\` seen through \`metres\` of water, whose scattering blurs a thing
/// out of sight long before it is dark.
fn throughWater(colour: vec3f, metres: f32) -> vec3f {
  let keeps = exp(-ATTENUATE * max(metres, 0.0));
  return colour * keeps + drownedBody() * (vec3f(1.0) - keeps);
}

/// The metres of the segment from \`a\` to \`b\` that lie under the still sea.
fn underStill(a: vec3f, b: vec3f) -> f32 {
  let low = min(a.y, b.y);
  let high = max(a.y, b.y);
  return clamp(-low / max(high - low, 1e-4), 0.0, 1.0) * length(b - a);
}
`,a.u,n.c,l,i);e.s(["f",0,c],864925)},38055,e=>{"use strict";async function t(e){return new Promise((t,n)=>{e.addEventListener("success",()=>{t(e.result)}),e.addEventListener("error",()=>{n(e.error??Error("IndexedDB request failed"))})})}async function n(e){return new Promise((t,n)=>{e.addEventListener("complete",()=>{t()});let a=()=>{n(e.error??Error("IndexedDB write aborted"))};e.addEventListener("error",a),e.addEventListener("abort",a)})}async function a(e,t,n=1){let r,s;try{r=globalThis.indexedDB.open(e,n)}catch{return}r.addEventListener("upgradeneeded",()=>{t(r.result)});let o=!1,l=new Promise(e=>{r.addEventListener("success",()=>{o?r.result.close():e(r.result)}),r.addEventListener("error",()=>{e(void 0)})}),i=new Promise(e=>{s=setTimeout(()=>{e(void 0)},2e3)}),c=await Promise.race([l,i]);return clearTimeout(s),void 0===c&&(o=!0),c}e.s(["r",0,t,"j",0,n,"L",0,a])}]);