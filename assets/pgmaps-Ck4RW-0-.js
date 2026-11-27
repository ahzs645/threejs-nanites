import{$n as e,$t as t,An as n,Bn as r,Bt as i,Cn as a,Cr as o,D as s,Dt as c,E as l,En as u,Et as d,Fn as f,G as p,Gt as m,Hn as h,Ht as g,It as _,J as v,Jn as y,K as b,Kt as x,Ln as S,Lt as C,Mn as w,Mt as T,Nn as E,Nt as D,O,On as k,Ot as A,P as j,Pn as M,Q as N,Qn as ee,Qt as P,Rn as te,S as F,Sr as ne,Tn as I,Tt as re,Un as ie,Vt as L,W as ae,Wn as oe,Wt as R,X as se,Xn as ce,Yn as le,Yt as z,Z as ue,Zn as de,Zt as B,_ as fe,_r as pe,_t as V,an as me,ar as he,at as ge,bn as _e,br as ve,bt as H,cn as ye,cr as be,d as xe,dr as Se,er as U,fn as W,fr as Ce,g as we,gn as Te,gr as Ee,gt as De,h as Oe,hr as ke,ht as Ae,in as je,ir as Me,jn as Ne,kn as Pe,kt as G,lt as Fe,m as Ie,mn as Le,mr as Re,mt as ze,n as Be,nn as K,nr as Ve,nt as He,on as q,or as Ue,ot as We,p as Ge,pn as J,pr as Ke,pt as qe,qn as Je,r as Ye,rr as Xe,rt as Y,sn as Ze,sr as X,st as Z,t as Qe,tn as $e,tr as et,u as tt,un as nt,ur as rt,ut as it,v as Q,vn as at,vr as ot,vt as st,w as ct,wr as lt,x as ut,xn as dt,xr as ft,xt as pt,yn as mt,yr as ht,yt as gt,zn as _t,zt as vt}from"./nanite-lib-DZsrv0t4.js";import{c as yt,d as bt,i as xt,l as St,m as Ct,n as wt,o as Tt,r as Et,s as Dt,t as Ot,u as kt}from"./godrays-D8YM7PlJ.js";import{t as At}from"./OrbitControls-BThpa3Jw.js";var jt=(e,t,n)=>({branch:{angle:{1:e},children:{0:110},gnarliness:{0:.03,1:.06}},leaves:{count:t,size:n,angle:22,sizeVariance:.25}}),Mt={pine:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.92,.86,.8],leafTint:[.7,.78,1.05],options:jt(98,16,2.4),seed:101},spruce:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.72,.68,.66],leafTint:[.5,.64,1.12],options:jt(118,22,2.3),seed:202},fir:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.78,.78,.8],leafTint:[.42,.57,1.02],options:jt(124,22,2.1),seed:303},douglasFir:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.8,.68,.6],leafTint:[.6,.72,.98],options:jt(110,18,2.6),seed:404},aspen:{preset:`Aspen Large`,conifer:!1,bark:`birch`,leaf:`aspen`,barkTint:[.9,.95,.86],leafTint:[.4,.74,.82],options:{leaves:{count:22}},seed:505},birch:{preset:`Aspen Large`,conifer:!1,bark:`birch`,leaf:`ash`,barkTint:[1,1,1],leafTint:[.9,.9,.86],options:{branch:{angle:{1:38}},leaves:{count:24,size:2.6}},seed:606},hemlock:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.76,.7,.67],leafTint:[.44,.6,.94],options:jt(132,24,2.2),seed:808},blackSpruce:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.61,.59,.59],leafTint:[.4,.55,.98],options:jt(115,20,1.8),seed:909},cottonwood:{preset:`Aspen Large`,conifer:!1,bark:`oak`,leaf:`aspen`,barkTint:[.82,.83,.75],leafTint:[.52,.82,.74],options:{branch:{angle:{1:48}},leaves:{count:28,size:3.3}},seed:1010},snag:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.36,.33,.37],leafTint:[.3,.3,.3],options:{branch:{angle:{1:96},children:{0:70},gnarliness:{0:.06,1:.25}},leaves:{count:0}},seed:707}},Nt=e=>Mt[e]??Mt.spruce;function Pt(e){let t=t=>e.fields.indexOf(t),n=e.fields.length,r=t(`x`),i=t(`y`),a=t(`z`),o=t(`height`),s=t(`crownWidth`),c=t(`species`),l=t(`crownBase`),u=t(`dbhCm`),d=t(`form`),f=t(`source`),p=t(`tone`),m=[],h=[];for(let t=0;t<e.count;t++){let g=t*n,_=e.data[g+o],v=l>=0?e.data[g+l]:-1,y=u>=0?e.data[g+u]:0,b=d>=0?e.data[g+d]:0;if(!(f>=0&&e.data[g+f]===2||v>=0&&Number.isFinite(v)||y>0||b>0)||!Number.isFinite(_)||_<=0||![e.data[g+r],e.data[g+i],e.data[g+a]].every(Number.isFinite)){h.push(t);continue}let x=s>=0?e.data[g+s]:NaN;m.push({record:t,ordinal:m.length,tone:p>=0&&Number.isFinite(e.data[g+p])?Math.max(0,Math.min(1,e.data[g+p])):.5,x:e.data[g+r],y:e.data[g+i],z:e.data[g+a],species:e.species[e.data[g+c]]??`spruce`,height:_,width:Number.isFinite(x)&&x>0?x:_*.2,crownBase:Number.isFinite(v)&&v>=0?Math.min(1,v):b>0?0:.3,dbhMeters:Number.isFinite(y)&&y>0?y/100:Math.max(.025,_*.012),form:b===1||b===2?b:0})}return{components:m,keep:h}}function $(e,t){if(t.length===e.count)return e;let n=[];for(let r of t)for(let t=0;t<e.fields.length;t++)n.push(e.data[r*e.fields.length+t]);let r=e.ids;return{...e,count:t.length,data:n,...r?{ids:t.map(e=>r[e])}:{}}}function Ft(e,t=24){if(!e.length)return 250;let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)n=Math.min(n,t.x),r=Math.max(r,t.x),i=Math.min(i,t.y),a=Math.max(a,t.y);let o=250,s=()=>(Math.floor(r/o)-Math.floor(n/o)+1)*(Math.floor(a/o)-Math.floor(i/o)+1);for(;s()>t;)o*=2;return o}function It(e,t=q(new ne)){let{components:n,keep:r}=Pt(e),i=new Je;i.name=`stand-components`;let a=new Map,s=Ft(n),l=new Set,u=q(1e10),d=q(0),p=q(new o),m=H(ze(x.xy.add(t),W(.06711056,.00583715)).fract().mul(52.9829189)),h=z(d.greaterThan(.5),V(.5),m),g=P(u,c(u.mul(1.2),u.add(.001)),re(L.sub(p))),_=q(new lt),v=q(new lt),y=z(h.greaterThanEqual(g).and(Ye(L.x,L.z,_,v).not()),V(1),V(0));for(let e of n){let t=`${Math.floor(e.x/s)},${Math.floor(e.y/s)}`;l.add(t);let n=`${t}:${e.species===`snag`?`dead`:!Nt(e.species).conifer||e.form===2?`broad`:`conifer`}`,r=a.get(n)??[];r.push(e),a.set(n,r)}let b=new Float32Array(n.length*2);for(let e of n)b.set([e.x,e.y],e.ordinal*2);let S=[],C=new Xe,T=new rt,D=new o,O=new o;for(let e of a.values()){let t=e[0],n=!Nt(t.species).conifer||t.form===2?new ve(.5,10,7):new E(.5,1,10,3);n.translate(0,.5,0);let r=new f(.5,.5,1,8);r.translate(0,.5,0);for(let[a,o]of[[`crown`,n],[`trunk`,r]]){if(a===`crown`&&t.species===`snag`)continue;let n=new _e({roughness:1,metalness:0}),r=new at({toneMapped:!1});n.opacityNode=r.opacityNode=y,n.alphaTest=r.alphaTest=.5;let s=new ee(o,n,e.length);s.layers.enable(1),s.castShadow=s.receiveShadow=!0;let c=new Float32Array(e.length*3),l=new w;e.forEach((e,t)=>{let n=e.height*e.crownBase,r=e.height-n,i=a===`crown`?e.width:e.dbhMeters,o=a===`crown`?r:e.height*.96;D.set(e.x,e.z+(a===`crown`?n:0),-e.y),O.set(i,o,i),s.setMatrixAt(t,C.compose(D,T,O));let u=Nt(e.species),d=a===`crown`?u.leafTint:u.barkTint,f=.8+.4*e.tone;l.setRGB(f*d[0]*(a===`crown`?.12:.2),f*d[1]*(a===`crown`?.18:.17),f*d[2]*(a===`crown`?.1:.13)),l.toArray(c,t*3),s.setColorAt(t,l)}),s.computeBoundingBox(),s.computeBoundingSphere(),i.add(s),S.push({mesh:s,normal:n,flat:r,rows:e,colours:c})}}let k=null,A=e=>{let t=new w;for(let n of S)n.rows.forEach((r,i)=>{let a=r.ordinal*3;e?t.setRGB(e[a]/255,e[a+1]/255,e[a+2]/255):t.fromArray(n.colours,i*3),n.mesh.setColorAt(i,t)}),n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0)};return{group:i,xy:b,count:n.length,chunks:l.size,draws:S.length,chunkMeters:s,naniteTrees:$(e,r),culling(e){for(let t of S)t.mesh.frustumCulled=e},viewingGap(e,t){_.value.copy(e),v.value.copy(t)},transition(e,t){u.value=e??1e10,t&&p.value.copy(t)},flat(e){d.value=+!!e;for(let t of S)t.mesh.material=e?t.flat:t.normal;A(e?k:null)},setClasses(e){k=e,d.value>.5&&A(e)}}}function Lt(e){if(!e?.count)return null;let t=t=>e.fields.indexOf(t),n=e.fields.length;if([`x`,`y`,`z`,`kind`,`length`,`diameter`,`heading`].some(e=>t(e)<0))return null;let r=new Je;r.name=`treated-stems`;let i=new f(.45,.5,1,8);i.translate(0,.5,0);let a=new _e({color:6838346,roughness:1}),s=new Map,c=new rt,l=new o,u=new o;for(let r=0;r<e.count;r++){let i=i=>e.data[r*n+t(i)],a=i(`x`),d=i(`y`),f=i(`z`),p=i(`length`),m=i(`diameter`),h=e.kinds[i(`kind`)];if(![a,d,f,p,m].every(Number.isFinite)||p<=0||m<=0||![`stump`,`felled`,`log`,`snag`].includes(h))continue;let g=h===`felled`||h===`log`,_=(Number.isFinite(i(`heading`))?i(`heading`):0)*Math.PI/180;c.setFromUnitVectors(new o(0,1,0),g?new o(Math.sin(_),0,-Math.cos(_)):new o(0,1,0)),l.set(a,f+(g?m*.5:0),-d),u.set(m,p,m);let v=`${Math.floor(a/250)},${Math.floor(d/250)}`,y=s.get(v)??[];if(y.push(new Xe().compose(l,c,u)),s.set(v,y),h===`felled`)for(let e of[.55,.7,.85])for(let t of[-1,1]){let n=new o(Math.sin(_+t*.65),.1,-Math.cos(_+t*.65)).normalize();c.setFromUnitVectors(new o(0,1,0),n),l.set(a+Math.sin(_)*p*e,f+m*.5,-d-Math.cos(_)*p*e),y.push(new Xe().compose(l,c,u.set(m*.2,p*.13,m*.2)))}}for(let e of s.values()){let t=new ee(i,a,e.length);e.forEach((e,n)=>t.setMatrixAt(n,e)),t.computeBoundingBox(),t.computeBoundingSphere(),t.layers.enable(1),t.castShadow=t.receiveShadow=!0,r.add(t)}return r}var Rt=Object.freeze({resolutionScale:1,maxFps:0,maxInFlight:2,dissolveMode:`pixels`,dissolvePixels:4,dissolveReferenceHeight:1080,frustumCulling:!0});function zt(e,t=Rt){let n={...t};if(!e||typeof e!=`object`||Array.isArray(e))return n;let r=e,i=(e,t,i,a=!1)=>{let o=r[e];typeof o==`number`&&Number.isFinite(o)&&Object.assign(n,{[e]:a?Math.round(Math.min(i,Math.max(t,o))):Math.min(i,Math.max(t,o))})};return i(`resolutionScale`,.5,1),i(`maxInFlight`,1,3,!0),i(`dissolvePixels`,.5,16),i(`dissolveReferenceHeight`,240,4320,!0),r.maxFps===0?n.maxFps=0:i(`maxFps`,15,120,!0),(r.dissolveMode===`pixels`||r.dissolveMode===`relative`)&&(n.dissolveMode=r.dissolveMode),typeof r.frustumCulling==`boolean`&&(n.frustumCulling=r.frustumCulling),n}function Bt(e){let t={};for(let[n,r]of[[`renderScale`,`resolutionScale`],[`maxfps`,`maxFps`],[`gpuqueue`,`maxInFlight`],[`cutoffpx`,`dissolvePixels`],[`referenceheight`,`dissolveReferenceHeight`]])e.has(n)&&(t[r]=e.get(n)?.trim()?Number(e.get(n)):NaN);return e.has(`dissolve`)&&(t.dissolveMode=e.get(`dissolve`)),(e.get(`culling`)===`0`||e.get(`culling`)===`1`)&&(t.frustumCulling=e.get(`culling`)===`1`),zt(t)}function Vt(e,t,n=e.dissolvePixels){return n*(e.dissolveMode===`relative`?t/e.dissolveReferenceHeight:1)}function Ht(e,t,n,r,i=90){return Math.max(0,Math.min(e,Math.max(0,Math.min(t-n,r)-i)/1.2))}var Ut=class extends Qe{frustumCulling=!0;all=new n;_cull(e,t){this.all.projectionMatrix.makeScale(1e-10,1e-10,1e-10),super._cull(e,this.frustumCulling?t:this.all)}},Wt=class{inFlight=0;latencyMs=0;completed=0;skippedQueue=0;skippedFps=0;failures=0;last=-1/0;pending=new Set;allow(e,t,n){return this.inFlight>=n?(this.skippedQueue++,!1):t>0&&e-this.last+.01<1e3/t?(this.skippedFps++,!1):(this.last=e,!0)}submitted(e,t,n=()=>performance.now(),r){this.inFlight++;let i=!1,a,o=e.then(()=>{this.completed++},e=>{this.failures++,i=!0,a=e}).finally(()=>{let e=Math.max(0,n()-t);this.latencyMs=this.latencyMs?this.latencyMs*.8+e*.2:e,this.inFlight--,this.pending.delete(o),i&&r?.(a)});this.pending.add(o)}async drain(){await Promise.all(this.pending)}stats(){return{inFlight:this.inFlight,completionLatencyMs:this.latencyMs,completed:this.completed,skippedQueue:this.skippedQueue,skippedFps:this.skippedFps,failures:this.failures}}},Gt=.08,Kt=1.2,qt=(Kt/Gt)**(1/10),Jt=Array.from({length:17},(e,t)=>t===10?Kt:t>10?Kt*qt**(t-10):Gt*qt**t);function Yt(e){if(!(e>0))return 0;let t=Math.round(Math.log(e/Gt)/Math.log(qt));return Math.min(16,Math.max(0,t))}var Xt=e=>Jt[e],Zt=(e,t)=>e+t*17;function Qt(e){let t=e.map(Yt);return{binOf:t,bins:[...new Set(t)].sort((e,t)=>e-t)}}function $t(e){if(!e.length)return{mean:0,p90:0};let t=Float64Array.from(e).sort(),n=0;for(let e=0;e<t.length;e++)n+=t[e];return{mean:n/t.length,p90:t[Math.floor(t.length*.9)]??0}}function en(e){let t=e.length,n=0;for(let r=0;r<t;r++)e[r]>=n&&(n=e[r]+1);let r=new Uint32Array(n+1);for(let n=0;n<t;n++)r[e[n]+1]++;for(let e=0;e<n;e++)r[e+1]+=r[e];let i=new Uint32Array(t);for(let n=0;n<t;n++)i[r[e[n]]++]=n;return i}function tn(e,t,n=.1){let r=Math.round(e/n)|0,i=Math.round(t/n)|0,a=2166136261^Math.imul(r,2654435761);return a=Math.imul(a^a>>>16,2246822507),a^=Math.imul(i,3266489909),a=Math.imul(a^a>>>13,668265263),(a^a>>>16)>>>0}function nn(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var rn=new Float64Array(1),an=new Uint32Array(rn.buffer),on={Null:1,Undefined:2,True:3,False:4,Number:5,Numbers:6,String:7,Array:8,Object:9,Typed:10,Other:11};function sn(e){let t=2654435769,n=2246822507,r=3266489909,i=668265263,a=(e,a)=>{t=Math.imul(t^e,2654435761),t^=t>>>15,n=Math.imul(n^a,2246822519),n^=n>>>13,r=Math.imul(r^e,3266489917),r^=r>>>16,i=Math.imul(i^a,668265263),i^=i>>>14},o=e=>{a(on.String,e.length);for(let t=0;t+1<e.length;t+=2)a(e.charCodeAt(t),e.charCodeAt(t+1));e.length&1&&a(e.charCodeAt(e.length-1),1540483477)},s=e=>{a(on.Typed,e.byteLength),o(Object.prototype.toString.call(e));let s=e.byteLength>>>2,c=e.byteOffset%4==0?new Uint32Array(e.buffer,e.byteOffset,s):new Uint32Array(new Uint8Array(e.buffer,e.byteOffset,s*4).slice().buffer),l=t,u=n,d=r,f=i,p=0;for(;p+1<s;p+=2){let e=c[p],t=c[p+1];l=Math.imul(l^e,2654435761),l^=l>>>15,u=Math.imul(u^t,2246822519),u^=u>>>13,d=Math.imul(d^e,3266489917),d^=d>>>16,f=Math.imul(f^t,668265263),f^=f>>>14}t=l,n=u,r=d,i=f,p<s&&a(c[p],1540483477);let m=new Uint8Array(e.buffer,e.byteOffset+s*4,e.byteLength-s*4);for(let e of m)a(e,374761393)},c=e=>{if(typeof e==`number`)a(on.Number,0),rn[0]=e,a(an[0],an[1]);else if(e===null)a(on.Null,0);else if(e===void 0)a(on.Undefined,0);else if(typeof e==`string`)o(e);else if(typeof e==`boolean`)a(e?on.True:on.False,0);else if(Array.isArray(e)){let t=e.length;a(on.Array,t);for(let n=0;n<t;){if(typeof e[n]!=`number`){c(e[n++]);continue}let r=n+1;for(;r<t&&typeof e[r]==`number`;)r++;for(a(on.Numbers,r-n);n<r;n++)rn[0]=e[n],a(an[0],an[1])}}else if(ArrayBuffer.isView(e))s(e);else if(e instanceof ArrayBuffer)s(new Uint8Array(e));else if(typeof e==`object`){let t=Object.keys(e);a(on.Object,t.length);for(let n of t)o(n),c(e[n])}else a(on.Other,0),o(String(e))};c(e);let l=e=>(e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^e>>>16);t=l(t),n=l(n^t),r=l(r^n),i=l(i^r),t=l(t^i);let u=e=>(e>>>0).toString(16).padStart(8,`0`);return u(t)+u(n)+u(r)+u(i)}function cn(e){return sn({...e,createdAt:void 0})}var ln=419430400;function un(e,t){try{let n=JSON.parse(e).packages?.[`node_modules/${t}`];return!n||typeof n.version!=`string`||!n.version?null:typeof n.integrity==`string`&&n.integrity?`${n.version} ${n.integrity}`:n.version}catch{return null}}function dn(e){return!e.ezTree||!e.meshoptimizer||!e.engine?null:JSON.stringify({format:e.format??1,grow:e.grow??2,engine:e.engine,ezTree:e.ezTree,meshoptimizer:e.meshoptimizer})}function fn(e,t){let{look:n,seed:r,height:i,ratio:a,crownBase:o,leafMask:s}=t;return`${e}\n${JSON.stringify({look:n,seed:r,height:i,ratio:a,crownBase:o})}\n${s?sn([s.size,s.bits]):`no mask`}`}function pn(e,t=``){let n=[];for(let r of Object.keys(e).sort()){let i=e[r],a=t?`${t}.${r}`:r;ArrayBuffer.isView(i)?n.push([a,i]):i&&typeof i==`object`&&n.push(...pn(i,a))}return n}function mn(e){return pn(e).reduce((e,[,t])=>e+t.byteLength,0)}function hn(e){let t=(e,n)=>{let r={};for(let i of Object.keys(e).sort()){if(i===`ms`||n&&i===`id`)continue;let a=e[i];r[i]=a&&typeof a==`object`&&!ArrayBuffer.isView(a)&&!Array.isArray(a)?t(a,!1):a}return r};return sn(t(e,!0))}function gn(e,t,n,r=ln,i=new Set){let a=e.filter(e=>e.namespace!==t).map(e=>e.key),o=e.filter(e=>e.namespace===t).sort((e,t)=>e.at-t.at||(e.key<t.key?-1:1)),s=o.reduce((e,t)=>e+t.bytes,0)+n;for(let e of o){if(s<=r)break;i.has(e.key)||(a.push(e.key),s-=e.bytes)}return a}var _n=`pgmaps-tree-cache`,vn=`entries`,yn=`trees`,bn=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error??Error(`IndexedDB request failed`))}),xn=e=>new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=e.onabort=()=>n(e.error??Error(`IndexedDB transaction failed`))});function Sn(){try{indexedDB.deleteDatabase(_n)}catch{}}async function Cn(e,t=ln){let n,r=new Map;try{let e=indexedDB.open(_n,1);e.onupgradeneeded=()=>{e.result.createObjectStore(vn,{keyPath:`key`}),e.result.createObjectStore(yn)},n=await bn(e);for(let e of await bn(n.transaction(vn).objectStore(vn).getAll()))r.set(e.key,e)}catch{return null}let i={hits:0,misses:0,writes:0,evicted:0},a=null,o=new Set,s=e=>{a=e instanceof Error?e.message:String(e)},c=async e=>{if(!e.length)return;let t=n.transaction([vn,yn],`readwrite`,{durability:`relaxed`});for(let n of e)t.objectStore(vn).delete(n),t.objectStore(yn).delete(n);await xn(t);for(let t of e)r.delete(t);i.evicted+=e.length};try{await c(gn([...r.values()],e,0,t))}catch(e){return s(e),null}let l=Promise.resolve();return{entry:e=>a?void 0:r.get(e),async read(e){let t=r.get(e);if(a||!t)return null;try{o.add(e);let r=await bn(n.transaction(yn).objectStore(yn).get(e));if(!r)return i.misses++,null;i.hits++,t.at=Date.now();try{n.transaction(vn,`readwrite`,{durability:`relaxed`}).objectStore(vn).put(t)}catch{}return r}catch(e){return s(e),null}},write(u,d){if(a)return Promise.resolve(!1);let f=l.then(async()=>{if(a)return!1;try{let a={key:u,namespace:e,bytes:mn(d),at:Date.now(),digest:hn(d)};o.add(u),await c(gn([...r.values()].filter(e=>e.key!==u),e,a.bytes,t,o));let s=a.bytes;for(let e of r.values())e.key!==u&&(s+=e.bytes);if(s>t)return!1;let l=n.transaction([vn,yn],`readwrite`,{durability:`relaxed`});return l.objectStore(vn).put(a),l.objectStore(yn).put(d,u),await xn(l),r.set(u,a),i.writes++,!0}catch(e){return s(e),!1}});return l=f,f},async clear(){try{let e=n.transaction([vn,yn],`readwrite`,{durability:`relaxed`});return e.objectStore(vn).clear(),e.objectStore(yn).clear(),await xn(e),r.clear(),!0}catch(e){return s(e),!1}},stats:()=>{let n=[...r.values()].filter(t=>t.namespace===e);return{entries:n.length,bytes:n.reduce((e,t)=>e+t.bytes,0),capBytes:t,otherNamespaces:r.size-n.length,...i,failed:a}}}}var wn=`{
  "name": "threejs-nanites",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "threejs-nanites",
      "version": "1.0.0",
      "license": "MIT",
      "dependencies": {
        "@dgreenheck/ez-tree": "^1.1.0",
        "meshoptimizer": "^1.3.0",
        "three": "^0.186.1"
      },
      "devDependencies": {
        "@types/node": "^24.19.2",
        "@types/pngjs": "^6.0.5",
        "@types/three": "^0.186.0",
        "@webgpu/types": "^0.1.74",
        "playwright-core": "^1.64.0",
        "pngjs": "^7.0.0",
        "typescript": "^7.0.2",
        "vite": "^8.3.4"
      }
    },
    "node_modules/@dgreenheck/ez-tree": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/@dgreenheck/ez-tree/-/ez-tree-1.1.0.tgz",
      "integrity": "sha512-6pvS6hD6B6h00dm0SnkgYeT4ABU5Y1Z9M44p1tXiV5C0eKrQy2sKECXshoaUv0qAOqYVL68w/PwadUxDFDiHUg==",
      "license": "MIT",
      "peerDependencies": {
        "three": ">=0.167"
      }
    },
    "node_modules/@dimforge/rapier3d-compat": {
      "version": "0.12.0",
      "resolved": "https://registry.npmjs.org/@dimforge/rapier3d-compat/-/rapier3d-compat-0.12.0.tgz",
      "integrity": "sha512-uekIGetywIgopfD97oDL5PfeezkFpNhwlzlaEYNOA0N6ghdsOvh/HYjSMek5Q2O1PYvRSDFcqFVJl4r4ZBwOow==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/@oxc-project/types": {
      "version": "0.153.0",
      "resolved": "https://registry.npmjs.org/@oxc-project/types/-/types-0.153.0.tgz",
      "integrity": "sha512-jSNrRIyvPVLL5E1z/tS5zLAprosGz/FuI1PWwEOz59j3E4TTTzSpqKb/RDGqJhhW0QHYISGXxq582wGx6T11Tw==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/oxc-project"
      }
    },
    "node_modules/@rolldown/binding-android-arm-eabi": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm-eabi/-/binding-android-arm-eabi-1.2.13.tgz",
      "integrity": "sha512-Vu/NICrgdRvUOeaJZIyB2FP63s6fO/4ud5l8dXmxDx9yDyn+mN0y+gsvsVviSli+T361Aqo0h46EuMoobrwawA==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-android-arm64": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm64/-/binding-android-arm64-1.2.13.tgz",
      "integrity": "sha512-6LEoIrGy5vvCd2boNnv2soPSUZj/PRvhp8R/t9KlX+mIZxThIE/ZqxrGXxmuNX0FuvQFvLdZr7S4HrYpYBVhEQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-darwin-arm64": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-arm64/-/binding-darwin-arm64-1.2.13.tgz",
      "integrity": "sha512-CaJSRzlQ6Q+zkDMVA9OkVxBjVoPRCDEE3v0FSJ9kIQBgRjFApA3Si4ijhbNVUji7ZJt+PfO0e46qy4nPInHUPA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-darwin-x64": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-x64/-/binding-darwin-x64-1.2.13.tgz",
      "integrity": "sha512-e4r340I5hxSzJkD3YJBxgzq/rJ3wwxwdLLb2FPt1Zpyem20nrQPT11DDEEkazwxaHumH8wpglsp/Ozgj/wT6mw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-freebsd-x64": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-freebsd-x64/-/binding-freebsd-x64-1.2.13.tgz",
      "integrity": "sha512-hoBWDZ4/K/mJKVMbsgUd1jfpA2DiOrJ54mpegObU9TBHBBrtX4FLIXJJQRDPZ/2Dn91GvPob+Z2hwKJzf4E5SQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm-gnueabihf": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm-gnueabihf/-/binding-linux-arm-gnueabihf-1.2.13.tgz",
      "integrity": "sha512-oF9fZu3vTWnTiVAkDFxU9PJLt1nh20K9RRpuHsR7ZnE2L7XookBbDBVLojCVSLGbvtSlxeUNnjAj6DbNsKyzbg==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm64-gnu": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-gnu/-/binding-linux-arm64-gnu-1.2.13.tgz",
      "integrity": "sha512-DTpb/+jMiqWMPgphn4ksW1zW+XLJ6dJJ9FMvnIk9I291LhCctMPhMYJrP5t9p6C9qa3KXadDdUEZHBaPh3kNxQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm64-musl": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-musl/-/binding-linux-arm64-musl-1.2.13.tgz",
      "integrity": "sha512-xU+Kvv9N2A3SY35zFh1FWWNjxbadE/BKeqnkXe7vScU4GZsw757BlVmDLITZEq8DPpk6m7uoDYkK7P+x/uU5Ow==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-ppc64-gnu": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-ppc64-gnu/-/binding-linux-ppc64-gnu-1.2.13.tgz",
      "integrity": "sha512-XMk/hnhh25oQ756Lclb1Q11h4ll0xC0Esa5w4Vzp+mAE2S3AGJgeM0SonrIgY8fHhjarb6hcoTuwoFG0VVP2ig==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-s390x-gnu": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-s390x-gnu/-/binding-linux-s390x-gnu-1.2.13.tgz",
      "integrity": "sha512-U1BoTHYmlywE2n3HUWjzZ+8EQsKr+OwpxYuDWaubx42tUL8QSL7nOqRz/NVHanibbFP3M1Rxuprz/wNcbMKjqw==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-x64-gnu": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-gnu/-/binding-linux-x64-gnu-1.2.13.tgz",
      "integrity": "sha512-J4cm80Pc6wEwV5AZ42o62sIQgDk+Y7R2s646jIwuvO+4V46QB58N4vVuMPWCBaNgursXLpmUWJV//WQAkPvHBQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-x64-musl": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-musl/-/binding-linux-x64-musl-1.2.13.tgz",
      "integrity": "sha512-W0euZS40U4V6JkmEnVCIX9mcsL6cbXQ4X8c2w+MMOIjFg68TXUW+u3RT+2e1t1pv9mg/EP3pDtK3POXdQ7Rxyw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-openharmony-arm64": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-openharmony-arm64/-/binding-openharmony-arm64-1.2.13.tgz",
      "integrity": "sha512-do/AF/4n9MRshia3a5aXoy8xM2c6mgfT6D7H/dY6my5z+hfCIR4ab7mk4IRj++nsEQpKy39kd0DQnDq+r692tw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-win32-arm64-msvc": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-arm64-msvc/-/binding-win32-arm64-msvc-1.2.13.tgz",
      "integrity": "sha512-6FtUf2cJZobutJdxnGYX8z0vtbgqU0b2v8vfBhkXb9wp2MppMFtkunE+IaOntyi01rkIQoPW2GHABtfzsC0BRQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-win32-x64-msvc": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-x64-msvc/-/binding-win32-x64-msvc-1.2.13.tgz",
      "integrity": "sha512-UKhFaZTeTcbKrb3iU82m17jVcPEAoqDkCN5MBqgPyZSwp/cQmib21crTS0DdH7T1B7wZRWEI89YQAOJMet5yhg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/pluginutils": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/@rolldown/pluginutils/-/pluginutils-1.0.1.tgz",
      "integrity": "sha512-2j9bGt5Jh8hj+vPtgzPtl72j0yRxHAyumoo6TNfAjsLB04UtpSvPbPcDcBMxz7n+9CYB0c1GxQFxYRg2jimqGw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@tweenjs/tween.js": {
      "version": "23.1.3",
      "resolved": "https://registry.npmjs.org/@tweenjs/tween.js/-/tween.js-23.1.3.tgz",
      "integrity": "sha512-vJmvvwFxYuGnF2axRtPYocag6Clbb5YS7kLL+SO/TeVFzHqDIWrNKYtcsPMibjDx9O+bu+psAy9NKfWklassUA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/node": {
      "version": "24.19.2",
      "resolved": "https://registry.npmjs.org/@types/node/-/node-24.19.2.tgz",
      "integrity": "sha512-93d49wCWJkCyN87MxLpNN6KXPCwFw7bVUg79mGUV1OS40JGWwVCr8n61DXCSqz7CV6/VfPkb7xec7uP2M+QHWQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "undici-types": ">=7.24.0 <7.24.7"
      }
    },
    "node_modules/@types/pngjs": {
      "version": "6.0.5",
      "resolved": "https://registry.npmjs.org/@types/pngjs/-/pngjs-6.0.5.tgz",
      "integrity": "sha512-0k5eKfrA83JOZPppLtS2C7OUtyNAl2wKNxfyYl9Q5g9lPkgBl/9hNyAu6HuEH2J4XmIv2znEpkDd0SaZVxW6iQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*"
      }
    },
    "node_modules/@types/stats.js": {
      "version": "0.17.4",
      "resolved": "https://registry.npmjs.org/@types/stats.js/-/stats.js-0.17.4.tgz",
      "integrity": "sha512-jIBvWWShCvlBqBNIZt0KAshWpvSjhkwkEu4ZUcASoAvhmrgAUI2t1dXrjSL4xXVLB4FznPrIsX3nKXFl/Dt4vA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/three": {
      "version": "0.186.0",
      "resolved": "https://registry.npmjs.org/@types/three/-/three-0.186.0.tgz",
      "integrity": "sha512-mxYSBpDC+D0pLfSP6sW4WZTcT+nrtmZcimMqnVmy36Hte3XpeYSrvgg4TRdaM1GemGog1AWzI5qL2VoIfMXbJQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@dimforge/rapier3d-compat": "~0.12.0",
        "@tweenjs/tween.js": "~23.1.3",
        "@types/stats.js": "*",
        "@types/webxr": ">=0.5.17",
        "fflate": "~0.8.3",
        "meshoptimizer": "~1.1.1"
      }
    },
    "node_modules/@types/three/node_modules/meshoptimizer": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/meshoptimizer/-/meshoptimizer-1.1.1.tgz",
      "integrity": "sha512-oRFNWJRDA/WTrVj7NWvqa5HqE1t9MYDj2VaWirQCzCCrAd2GHrqR/sQezCxiWATPNlKTcRaPRHPJwIRoPBAp5g==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/webxr": {
      "version": "0.5.24",
      "resolved": "https://registry.npmjs.org/@types/webxr/-/webxr-0.5.24.tgz",
      "integrity": "sha512-h8fgEd/DpoS9CBrjEQXR+dIDraopAEfu4wYVNY2tEPwk60stPWhvZMf4Foo5FakuQ7HFZoa8WceaWFervK2Ovg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@typescript/typescript-aix-ppc64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-aix-ppc64/-/typescript-aix-ppc64-7.0.2.tgz",
      "integrity": "sha512-MTKKkWB7p/0E9xi1d1tHtZ5PiLkGEMIq88pK2CubZjOsLtYTLqhgIgi6zepFa+9GHZ6h05NMCkQxGKiPXMxXtQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "aix"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-darwin-arm64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-darwin-arm64/-/typescript-darwin-arm64-7.0.2.tgz",
      "integrity": "sha512-gowzar9MwS/aRWp6f3a4KUqzRjAZjOsmGNCM6LcTgXum+dBfgsBVMN+AgvOCCbguXyick6LJhpBszxMebJ8syA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-darwin-x64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-darwin-x64/-/typescript-darwin-x64-7.0.2.tgz",
      "integrity": "sha512-SZ9xZInqApNlNGc9s0W1VSsktYSOe9cFqNOIqmN1Gs8SmkjKZYFt017G4VwPxASInODuAdbTW7sXiFUf893RgA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-freebsd-arm64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-freebsd-arm64/-/typescript-freebsd-arm64-7.0.2.tgz",
      "integrity": "sha512-W5NH4y/J0plIIS5b2xvTEkU7JFxyqdMAOgf+Ilhl0vHQXKO5dZoxd+C/jEtq56c4F3wk71RB4BMRQ2XdI+bwYQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-freebsd-x64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-freebsd-x64/-/typescript-freebsd-x64-7.0.2.tgz",
      "integrity": "sha512-UMGDx5sTpzNw3WiPebH7l90IWfJggEd+egHt/q6p7/Cm3zqoV7VxkGXt+3DxPIw8CcmvAB0j3sVVfbhX+M4Tpw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-linux-arm": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-linux-arm/-/typescript-linux-arm-7.0.2.tgz",
      "integrity": "sha512-gffT3xPz9sR7j/YJExkyPntrI0P2EP9XbOyWzth2/Gs0RstK+90RBcO0ncXoXy/beYll1SXw846Nf2zdnEz0QQ==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-linux-arm64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-linux-arm64/-/typescript-linux-arm64-7.0.2.tgz",
      "integrity": "sha512-Qh4eU4/y3yDjnfjjyPYihMj5/ODIlmt+Bzu17OI+fiSRDW57QmU5SiN63exPRNJPKUzcc1INa1NXdrJ+MqHjUQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-linux-loong64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-linux-loong64/-/typescript-linux-loong64-7.0.2.tgz",
      "integrity": "sha512-uEHck9i8hoAzXPiYRib1O7miOnz23SxIeVl6F4LXox+qov1K35jHcEW6VHKvZI+pyvl7fZEP4MCU5LYvIq1GuQ==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-linux-mips64el": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-linux-mips64el/-/typescript-linux-mips64el-7.0.2.tgz",
      "integrity": "sha512-R4KvAMnE43W5Qeqb0Ly56O3mWMWIAgsMyz36DCaycd5nbg/9kzm0liw3JocfRqyJY0KPmzFjbswozXyW0DnIYA==",
      "cpu": [
        "mips64el"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-linux-ppc64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-linux-ppc64/-/typescript-linux-ppc64-7.0.2.tgz",
      "integrity": "sha512-DORx5b3sd/4S7eayxm4FQv+A7CrkUIGRaHiwI8oiHTAI1fAPWhF4J0vAlkC8biAlHSVVwxMQ3tjZ2/DVbnQiiA==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-linux-riscv64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-linux-riscv64/-/typescript-linux-riscv64-7.0.2.tgz",
      "integrity": "sha512-wf0jqEDOjrPRnKwYRyyJDRo11KMbvMFrU+q4zqKyChODBzvlkbhNQfKvLxQCcwTpdDaXSHZTVuh0JoCrKCUMHQ==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-linux-s390x": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-linux-s390x/-/typescript-linux-s390x-7.0.2.tgz",
      "integrity": "sha512-IkwJc3L7yhytWd/ewjyxNDfOmswCm9GWMJT/ue/dU4aZNbwZeYAetq42VyLmsmSjvoX7z74X6ZaYCtzAr0EuGw==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-linux-x64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-linux-x64/-/typescript-linux-x64-7.0.2.tgz",
      "integrity": "sha512-EYdf2cNg7rgCWJnxCdJ+F3V39O8ihb37eHAu1LK8oAFizgTQbPOK7zHHXbPt8rX24COqODXeI3sIf0fCXG7H/A==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-netbsd-arm64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-netbsd-arm64/-/typescript-netbsd-arm64-7.0.2.tgz",
      "integrity": "sha512-+polYF4MF04aPpO5FTkHran9yUQDSXqy5GiSDKpsll5jy3l3+g9QLhpf39T+ePtefhXLOGrLl0QIjkQP6VnelA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-netbsd-x64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-netbsd-x64/-/typescript-netbsd-x64-7.0.2.tgz",
      "integrity": "sha512-8YIT0EHM/3dq10ZOVF/A7pc/YSMtbcecct4rWtexrnSCHOPcpC2KTLXfTCR6vDpnSiY12heNb1GiN/wu+T/FyA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-openbsd-arm64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-openbsd-arm64/-/typescript-openbsd-arm64-7.0.2.tgz",
      "integrity": "sha512-APT8+ClYnuYm1u9+kgGXoMj2VzWzcymwh2gNSQVySHfkRDGOTVkoWLjCmOQSaO+PoqQ57B0flRp9SA+7GnnkzQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-openbsd-x64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-openbsd-x64/-/typescript-openbsd-x64-7.0.2.tgz",
      "integrity": "sha512-yX7s+Q0Dln0Dt9tEzZsAjXXR/+ytBM7AlglaqyeMPxQszJ1JhlJdZ6jLA+IzldHtflX81em7lDao1xXu+aRRkg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-sunos-x64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-sunos-x64/-/typescript-sunos-x64-7.0.2.tgz",
      "integrity": "sha512-dLJDGaLZ1D4HPQn62u1n8mBDkJREwMsAkCdkwd4Ieqw+x3TUyTsqY0YiBCtE6H6OzzgGk3iuZ3vFWRS+E8/d1g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "sunos"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-win32-arm64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-win32-arm64/-/typescript-win32-arm64-7.0.2.tgz",
      "integrity": "sha512-Gyl1Vy6OsWesLzmq+EP0Fb7b4Nid5232AvcA2SFcdYreldpNtYFFofPjnt62y9hQy7VTaZp65ICJjuAQRaVcIQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@typescript/typescript-win32-x64": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/@typescript/typescript-win32-x64/-/typescript-win32-x64-7.0.2.tgz",
      "integrity": "sha512-0BQ3HkAHHlKLSp1qRvf3SUhGpGsDuhB/jgFw75guyqbxJqEaS0Cw/VFO8i2nHglJUzQCRtMMR/IBAKE3ETMC4g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=16.20.0"
      }
    },
    "node_modules/@webgpu/types": {
      "version": "0.1.74",
      "resolved": "https://registry.npmjs.org/@webgpu/types/-/types-0.1.74.tgz",
      "integrity": "sha512-lgiI4hbuLcI9unnm2cL/tvCaQU45dp0xcLWJh5uB/9MBGvIA4F8XIk7nSiBeg+K4xWGYwgZKn80LmERI5CxoTA==",
      "dev": true,
      "license": "BSD-3-Clause"
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz",
      "integrity": "sha512-Btj2BOOO83o3WyH59e8MgXsxEQVcarkUOpEYrubB0urwnN10yQ364rsiByU11nZlqWYZm05i/of7io4mzihBtQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/fflate": {
      "version": "0.8.3",
      "resolved": "https://registry.npmjs.org/fflate/-/fflate-0.8.3.tgz",
      "integrity": "sha512-tbZNuJrLwGUp3zshBtdy4W+ORxZuIh8a5ilyIEQDC5rY1f3U20JMry0Ll3WBzU58EZKsEuJFXhb5gwv8CsPvgA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/lightningcss": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss/-/lightningcss-1.33.0.tgz",
      "integrity": "sha512-WkUDrojuJs0xkgGf2udWxa3yGBRxPtxUkB79i6aCZLRgc7PM8fZe9TosfPDcvEpQZbuFASnHYmRLBLUbmLOIIA==",
      "dev": true,
      "license": "MPL-2.0",
      "dependencies": {
        "detect-libc": "^2.0.3"
      },
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      },
      "optionalDependencies": {
        "lightningcss-android-arm64": "1.33.0",
        "lightningcss-darwin-arm64": "1.33.0",
        "lightningcss-darwin-x64": "1.33.0",
        "lightningcss-freebsd-x64": "1.33.0",
        "lightningcss-linux-arm-gnueabihf": "1.33.0",
        "lightningcss-linux-arm64-gnu": "1.33.0",
        "lightningcss-linux-arm64-musl": "1.33.0",
        "lightningcss-linux-x64-gnu": "1.33.0",
        "lightningcss-linux-x64-musl": "1.33.0",
        "lightningcss-win32-arm64-msvc": "1.33.0",
        "lightningcss-win32-x64-msvc": "1.33.0"
      }
    },
    "node_modules/lightningcss-android-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-android-arm64/-/lightningcss-android-arm64-1.33.0.tgz",
      "integrity": "sha512-gEpRTalKdosp4Bb8qWtc2iOgE5SeIHlpS1up9bFq2wAyYhl1UdTObYiHe98zEM9SQvSoqQZ1IQD0JNpg3Ml5pg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-arm64/-/lightningcss-darwin-arm64-1.33.0.tgz",
      "integrity": "sha512-Sciaz8eenNTKn9b3t7+xr0ipTp9YxKQY4npwQ3mrRuL0BAVHBLyZxofhaKBAVtzmtRZ/zTyo0/to4B1uWG/Djg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-x64/-/lightningcss-darwin-x64-1.33.0.tgz",
      "integrity": "sha512-Z5UPAxzrjlWNNyGy6i65cJzzvgJ5D3T6wMvs+gWpY9d7qRhANrxqAp6LhxIgZhWEw18RfJTGcRxjuLIBr+m8XQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-freebsd-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-freebsd-x64/-/lightningcss-freebsd-x64-1.33.0.tgz",
      "integrity": "sha512-QQM/Ti/hQajJwCY+RiWuCZ9sdtI/XQk7nDK5vC8kkdwixezOlDgvDx7+RT+QjK6FcFT4MpsuoBnHIo/O3StRRg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm-gnueabihf": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm-gnueabihf/-/lightningcss-linux-arm-gnueabihf-1.33.0.tgz",
      "integrity": "sha512-N7FVBe6iS24MlM6R/4RBTxGhQheZGs7tiQ9U32UtF75NzP5Q7xWPRqLBCKxlRQRk3rY1jCIPLzx7WzOhuUIRLQ==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-gnu/-/lightningcss-linux-arm64-gnu-1.33.0.tgz",
      "integrity": "sha512-j2v/itmy4HlNxlc6voKXYgBqNi0Ng2LShg4z7GufpEgs05P+2suBVyi9I6YHq5uoVFx9ETin3eCEhLVyXGQnKg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-musl/-/lightningcss-linux-arm64-musl-1.33.0.tgz",
      "integrity": "sha512-yiO5ROMuYQgXbC60yjZU5CYSFZGKXL0HFATXt9mHJn1+zW55oCtMI9NfcVhYLMFDL7gV7oBPon/EmMMGg2OvtQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-gnu/-/lightningcss-linux-x64-gnu-1.33.0.tgz",
      "integrity": "sha512-ar+Ju7LmcN0Jo4FpL4hpFybwNG9/3A/Br5KW2n2jyODg3MEZXaDYADdemoNS+BDNfMgKvylJLj4S5tyRActuAg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-musl/-/lightningcss-linux-x64-musl-1.33.0.tgz",
      "integrity": "sha512-RYiYbkokw0trfKqqzfF55lginwEPrD3OJDfTuJzFs1MK6iFnDenaz1fqLLtX4ITG3OktJQXOeTaw1awrBAlZPw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-arm64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-arm64-msvc/-/lightningcss-win32-arm64-msvc-1.33.0.tgz",
      "integrity": "sha512-1K+MPfLSFVpphzpdbfkhlWk6wBrTObBzS2T6db10PNOZgR9GoVsAWzwNyuhUYYbTp23j+4RrncfujZ4uAzXvwA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-x64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-x64-msvc/-/lightningcss-win32-x64-msvc-1.33.0.tgz",
      "integrity": "sha512-OlEICDx/Xl0FqSp4bry8zFnCvGpig3Gl4gCquvYwHuqJKEC1+n9NgDniFvqHGmMv1ZkqDJrDqKKSykTDX+ehuA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/meshoptimizer": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/meshoptimizer/-/meshoptimizer-1.3.0.tgz",
      "integrity": "sha512-2oZqMAcEEiCtXWUjIGtZ71oPx1B0ZxYGTqIKsXB1wzWFhleNsCFxQuUJzgCV706bRcwPWtMGf1odmQvAcqKkIw==",
      "license": "MIT"
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/playwright-core": {
      "version": "1.64.0",
      "resolved": "https://registry.npmjs.org/playwright-core/-/playwright-core-1.64.0.tgz",
      "integrity": "sha512-T9r+MZkTECl2+oUcZ26YgZzTrYidTsIhYYkJix+6iDOymOb1FB2RLLSOxRGnZGv5DStt+aduIVbt+E8WygXYpg==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "playwright-core": "cli.js"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/pngjs": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/pngjs/-/pngjs-7.0.0.tgz",
      "integrity": "sha512-LKWqWJRhstyYo9pGvgor/ivk2w94eSjE3RGVuzLGlr3NmD8bf7RcYGze1mNdEHRP6TRP6rMuDHk5t44hnTRyow==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=14.19.0"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.29",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.29.tgz",
      "integrity": "sha512-49cGhUbXj8Qenv0iTMxA1cFBzxXoctpC9Ujd77t1WcbJIr6nF/eI7g/8MgxrYldFRuAXvja7xQRwavoW7kgrxQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.19",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.2.2"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/rolldown": {
      "version": "1.2.13",
      "resolved": "https://registry.npmjs.org/rolldown/-/rolldown-1.2.13.tgz",
      "integrity": "sha512-/5apOkwWxtACcQtZ5WlrAsKS4JwXVThQPJZ3RqIruRY9UG9M8e0VlXN068xum/JRKA4aIUoJ13ghe/kGCvidiQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@oxc-project/types": "=0.153.0",
        "@rolldown/pluginutils": "^1.0.0"
      },
      "bin": {
        "rolldown": "bin/cli.mjs"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "optionalDependencies": {
        "@rolldown/binding-android-arm-eabi": "1.2.13",
        "@rolldown/binding-android-arm64": "1.2.13",
        "@rolldown/binding-darwin-arm64": "1.2.13",
        "@rolldown/binding-darwin-x64": "1.2.13",
        "@rolldown/binding-freebsd-x64": "1.2.13",
        "@rolldown/binding-linux-arm-gnueabihf": "1.2.13",
        "@rolldown/binding-linux-arm64-gnu": "1.2.13",
        "@rolldown/binding-linux-arm64-musl": "1.2.13",
        "@rolldown/binding-linux-ppc64-gnu": "1.2.13",
        "@rolldown/binding-linux-s390x-gnu": "1.2.13",
        "@rolldown/binding-linux-x64-gnu": "1.2.13",
        "@rolldown/binding-linux-x64-musl": "1.2.13",
        "@rolldown/binding-openharmony-arm64": "1.2.13",
        "@rolldown/binding-win32-arm64-msvc": "1.2.13",
        "@rolldown/binding-win32-x64-msvc": "1.2.13"
      }
    },
    "node_modules/source-map-js": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.2.2.tgz",
      "integrity": "sha512-KGj/8Y43x35aZVDtt+J4mK1hoLGHULMYfSkODJNQjNDC3oW1PqPoxMwo0pLUsWM/UEGzON/NxeHywEfNXNP3Vw==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/three": {
      "version": "0.186.1",
      "resolved": "https://registry.npmjs.org/three/-/three-0.186.1.tgz",
      "integrity": "sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==",
      "license": "MIT"
    },
    "node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/typescript": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/typescript/-/typescript-7.0.2.tgz",
      "integrity": "sha512-8FYau96o3NKOhbjKi/qNvG/W5jhzxkbdm5sj9AbZ/5T5sWqn3hJgLfGx27sRKZWTvyzCP8dLRBTf5tBTSRVUNA==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "tsc": "bin/tsc"
      },
      "engines": {
        "node": ">=16.20.0"
      },
      "optionalDependencies": {
        "@typescript/typescript-aix-ppc64": "7.0.2",
        "@typescript/typescript-darwin-arm64": "7.0.2",
        "@typescript/typescript-darwin-x64": "7.0.2",
        "@typescript/typescript-freebsd-arm64": "7.0.2",
        "@typescript/typescript-freebsd-x64": "7.0.2",
        "@typescript/typescript-linux-arm": "7.0.2",
        "@typescript/typescript-linux-arm64": "7.0.2",
        "@typescript/typescript-linux-loong64": "7.0.2",
        "@typescript/typescript-linux-mips64el": "7.0.2",
        "@typescript/typescript-linux-ppc64": "7.0.2",
        "@typescript/typescript-linux-riscv64": "7.0.2",
        "@typescript/typescript-linux-s390x": "7.0.2",
        "@typescript/typescript-linux-x64": "7.0.2",
        "@typescript/typescript-netbsd-arm64": "7.0.2",
        "@typescript/typescript-netbsd-x64": "7.0.2",
        "@typescript/typescript-openbsd-arm64": "7.0.2",
        "@typescript/typescript-openbsd-x64": "7.0.2",
        "@typescript/typescript-sunos-x64": "7.0.2",
        "@typescript/typescript-win32-arm64": "7.0.2",
        "@typescript/typescript-win32-x64": "7.0.2"
      }
    },
    "node_modules/undici-types": {
      "version": "7.24.6",
      "resolved": "https://registry.npmjs.org/undici-types/-/undici-types-7.24.6.tgz",
      "integrity": "sha512-WRNW+sJgj5OBN4/0JpHFqtqzhpbnV0GuB+OozA9gCL7a993SmU+1JBZCzLNxYsbMfIeDL+lTsphD5jN5N+n0zg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/vite": {
      "version": "8.3.4",
      "resolved": "https://registry.npmjs.org/vite/-/vite-8.3.4.tgz",
      "integrity": "sha512-IftLE8phJhdNRIGNEV4JCCvfNScoZQVfcXaN8TQropWGJtOHcu+iAB9pHcuGvmEb/kddw0LBe/jS8ztdC6xdiQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "lightningcss": "^1.33.0",
        "picomatch": "^4.0.7",
        "postcss": "^8.5.29",
        "rolldown": "~1.2.12",
        "tinyglobby": "^0.2.17"
      },
      "bin": {
        "vite": "bin/vite.js"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "funding": {
        "url": "https://github.com/vitejs/vite?sponsor=1"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.3"
      },
      "peerDependencies": {
        "@types/node": "^20.19.0 || >=22.12.0",
        "@vitejs/devtools": "^0.7.1",
        "esbuild": "^0.27.0 || ^0.28.0",
        "jiti": ">=1.21.0",
        "less": "^4.0.0",
        "sass": "^1.70.0",
        "sass-embedded": "^1.70.0",
        "stylus": ">=0.54.8",
        "sugarss": "^5.0.0",
        "terser": "^5.16.0",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "@vitejs/devtools": {
          "optional": true
        },
        "esbuild": {
          "optional": true
        },
        "jiti": {
          "optional": true
        },
        "less": {
          "optional": true
        },
        "sass": {
          "optional": true
        },
        "sass-embedded": {
          "optional": true
        },
        "stylus": {
          "optional": true
        },
        "sugarss": {
          "optional": true
        },
        "terser": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    }
  }
}
`,Tn=`../textures/`,En=1024,Dn=new Map,On=(e,t)=>{let n=Dn.get(e);return n||Dn.set(e,n=Tt(e,En,t)),n},kn=e=>On(`${Tn}${e}_color_1k.jpg`,!1),An=e=>On(`${Tn}${e}_color.png`,!0);function jn(e,[t,n,r]){let i=new Uint8ClampedArray(e.px);for(let e=0;e<i.length;e+=4)i[e]*=t,i[e+1]*=n,i[e+2]*=r;return{px:i,alphaScales:e.alphaScales,mask:e.mask}}var Mn=Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-1)),Nn=0,Pn=[];async function Fn(e){Nn>=Mn?await new Promise(e=>Pn.push(e)):Nn++;try{return await e()}finally{let e=Pn.shift();e?e():Nn--}}var In=3e4,Ln=[],Rn,zn={spawned:0,jobs:0};function Bn(e,t){return Fn(()=>new Promise((n,r)=>{let i=Ln.pop();i||(i=new Worker(new URL(new URL(`tree-worker-Zal_EyDl.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),zn.spawned++),zn.jobs++;let a=i;a.onmessage=e=>{a.onmessage=a.onerror=null,Ln.push(a),clearTimeout(Rn),Rn=setTimeout(()=>Ln.splice(0).forEach(e=>e.terminate()),In),n(e.data)},a.onerror=e=>(a.terminate(),r(Error(`tree worker: ${e.message}`))),a.postMessage({...e,id:t})}))}var Vn=new URLSearchParams(location.search).get(`treecache`)===`1`;Vn||Sn();var Hn=null,Un=null,Wn=()=>Un??=(async()=>Vn?(Hn=dn({engine:`1.0.0+2ae32d6`,ezTree:un(wn,`@dgreenheck/ez-tree`),meshoptimizer:un(wn,`meshoptimizer`)}),Hn?Cn(Hn):null):null)().catch(()=>null),Gn=new Map;async function Kn(e,t){let n=await Wn();if(!n||!Hn)return Bn(e,t);let r=fn(Hn,e),i=e=>(`error`in e||n.write(r,e),e),a=n.entry(r);if(!a)return i(await Bn(e,t));let o=e.look.conifer,s=Gn.get(o);if(!s){let r=Bn(e,t);s=r.then(async e=>`error`in e?!1:hn(e)===a.digest||(console.warn(`pgmaps trees: a cached tree no longer matches its growth (bump GROW_VERSION in tree-cache-key.ts); the cache is emptied`),await n.clear(),!1),()=>!1),Gn.set(o,s);let c=await r;return await s?c:i(c)}if(await s){let e=await n.read(r);if(e)return e}return i(await Bn(e,t))}var qn=new Map;function Jn(e,t){let n=JSON.stringify({...e,leafMask:null}),r=qn.get(n);return r||(r=Kn(e,t),qn.set(n,r),r.then(e=>`error`in e&&qn.delete(n),()=>qn.delete(n))),r}Object.assign(globalThis,{pgmapsTrees:{stats:async()=>({cache:Vn,pool:{...zn,idle:Ln.length},store:(await Wn())?.stats()??null,namespace:Hn}),clear:async()=>(await Wn())?.clear()??!1,replies:()=>Promise.all([...qn].map(async([e,t])=>[e,await t]))}});var Yn=e=>{let t=Ze(e,`float`);return e=>t.element(me(e))};async function Xn(e,t,n=[]){let r=performance.now(),{fields:i,data:a,count:o}=e.trees,s=i.length,c=Object.fromEntries([`x`,`y`,`z`,`species`,`height`,`crownWidth`,`tone`].map(e=>[e,i.indexOf(e)]));if(c.x<0||c.y<0||c.z<0||c.species<0||c.height<0)throw Error(`The package's trees lack x, y, z, species or height.`);let l=new Map;for(let e=0;e<o;e++){let t=a[e*s+c.species];l.has(t)||l.set(t,[]),l.get(t).push(e)}for(let e of n)l.has(e.species)||l.set(e.species,[]);let u=[...l.keys()].sort((e,t)=>e-t),d=new Map,f=u.map(t=>e.trees.species[t]??`spruce`),p=[],m=new Int32Array(o),h=new Float64Array(o),g=[];for(let[t,r]of u.entries()){let i=f[t],o=Nt(i),u=e.species?.[i],_=l.get(r),v=_.map(e=>{let t=e*s,n=c.crownWidth>=0?a[t+c.crownWidth]:NaN;return Number.isFinite(n)&&n>0?n/Math.max(1,a[t+c.height]):u?.crownRatio??.25}),y=Qt(v),{binOf:b}=y,x=n.filter(e=>e.species===r).map(e=>Yt(e.ratio)),S=[...new Set([...y.bins,...x])].sort((e,t)=>e-t),C=(await An(o.leaf)).mask,w=new Map;for(let e of S)w.set(e,p.length),p.push({job:{look:o,seed:Zt(o.seed,e),height:20,ratio:Xt(e),crownBase:u?.crownBase??null,leafMask:C},species:r,layer:t,bin:e});x.length&&d.set(r,[...new Set(x)].map(e=>w.get(e))),_.forEach((e,t)=>{m[e]=w.get(b[t]),h[e]=v[t]}),g.push(`${i}: ${_.length} stems, crown/height rungs ${S.map(e=>`${e}:${Xt(e).toFixed(2)}`).join(` / `)}`)}let _=await Promise.all(p.map(({job:e},t)=>Jn(e,t))),v=_.map((e,t)=>{if(`error`in e)throw Error(`growing ${f[p[t].layer]}: ${e.error}`);let{src:n,radius:r,height:i}=e;return{...e,id:t,name:`${f[p[t].layer]}-${t}`,radius:r,height:i,src:n}});_.forEach((e,t)=>{`error`in e||g.push(`  type ${t}: rung ${p[t].bin} ratio ${p[t].job.ratio.toFixed(2)} grown ${e.grown.toFixed(2)} (x${e.squash.toFixed(2)} across), ${(e.idx.length/3).toLocaleString()} tris, ${Math.round(e.ms)} ms`)});let y=_.map((e,t)=>`error`in e?p[t].job.ratio:e.grown*e.squash),b=new Float64Array(o);for(let e=0;e<o;e++)b[e]=Math.abs(h[e]/y[m[e]]-1);let x=en(m),S=new Float32Array(o*4),C=new Float32Array(o*4);for(let e=0;e<o;e++){let t=x[e],n=t*s,r=e*4,i=Math.sin(a[n+c.x]*12.9898+a[n+c.y]*78.233)*43758.5453%1*Math.PI*2,o=c.tone>=0?a[n+c.tone]:.5;S[r]=a[n+c.x],S[r+1]=a[n+c.z],S[r+2]=-a[n+c.y],S[r+3]=a[n+c.height]/20,C[r]=Math.cos(i),C[r+1]=Math.sin(i),C[r+2]=m[t],C[r+3]=Number.isFinite(o)?o:.5}let w=await xt(f.map(async e=>jn(await kn(Nt(e).bark),Nt(e).barkTint)),En),T=await xt(f.map(async e=>jn(await An(Nt(e).leaf),Nt(e).leafTint)),En);w.colorSpace=T.colorSpace=ke,T.wrapS=T.wrapT=Ne;let E=p.map(e=>e.layer),D={bark:w,leaf:T,barkLayerOf:Yn(E),leafLayerOf:Yn(E),alphaToCoverage:t>1,leafDither:t===1&&Q},O=null,k=()=>O??=$t(b);return{types:v,instances:{a:S,b:C},textures:D,barkLayers:E,leafLayers:E,residual:{get mean(){return k().mean},get p90(){return k().p90},lines:g},growMs:performance.now()-r,extraTypes:d}}var Zn=[.35,.6,.85],Qn=1e3,$n=.35;function er(e){let t=t=>e.indexOf(t);return{x:t(`x`),y:t(`y`),z:t(`z`),species:t(`species`),height:t(`height`),crownWidth:t(`crownWidth`),tone:t(`tone`),stride:e.length}}function tr(e,t,n=()=>void 0){let r=er(e.fields),i=e.fields.indexOf(`source`),a=e.fields.indexOf(`expansion`);if(i>=0&&e.data[t*r.stride+i]===2||a>=0&&e.data[t*r.stride+a]===1||r.crownWidth<0||r.height<0)return!1;let o=t*r.stride,s=e.data[o+r.crownWidth],c=e.data[o+r.height];if(!(s>0&&c>0))return!1;let l=n(e.species[e.data[o+r.species]]??``)??.2;return s/c>Math.max(1,4*l)}function nr(e,t={}){let n=t.cell??30,r=er(e.fields);if(r.x<0||r.y<0||r.height<0||r.species<0)return null;let i=t.extent?.west??1/0,a=t.extent?.south??1/0,o=t.extent?.east??-1/0,s=t.extent?.north??-1/0,c=!!t.extent,l=new Uint8Array(e.count),[u,d]=t.eye??[0,0],f=0,p=new Float64Array(e.species.length),m=[];for(let n=0;n<e.count;n++){let h=n*r.stride,g=e.data[h+r.species];if(g>=0&&g<p.length&&!t.notCommon?.(e.species[g]??``)&&p[g]++,m.push(e.data[h+r.height]),!tr(e,n,t.speciesRatio)){f=Math.max(f,Math.hypot(e.data[h+r.x]-u,e.data[h+r.y]-d));continue}if(l[n]=1,c=!0,t.extent)continue;let _=e.data[h+r.crownWidth]/2;i=Math.min(i,e.data[h+r.x]-_),o=Math.max(o,e.data[h+r.x]+_),a=Math.min(a,e.data[h+r.y]-_),s=Math.max(s,e.data[h+r.y]+_)}if(!c)return null;i=Math.floor(i/n)*n,a=Math.floor(a/n)*n;let h=Math.max(1,Math.ceil((o-i)/n)),g=Math.max(1,Math.ceil((s-a)/n)),_=h*g,v=e.species.length,y=new Float64Array(_),b=new Float64Array(_),x=new Float64Array(_),S=new Float32Array(_*v),C=new Uint8Array(_),w=new Uint8Array(_);for(let t=0;t<e.count;t++){let o=t*r.stride,s=e.data[o+r.x],c=e.data[o+r.y],u=e.data[o+r.height],d=(r.crownWidth>=0&&e.data[o+r.crownWidth]>0?e.data[o+r.crownWidth]:u*.2)/2,f=e.data[o+r.species],p=Math.floor((s-d-i)/n),m=Math.floor((s+d-i)/n),_=Math.floor((c-d-a)/n),T=Math.floor((c+d-a)/n),E=Math.PI*d*d;for(let e=Math.max(0,_);e<=Math.min(g-1,T);e++)for(let r=Math.max(0,p);r<=Math.min(h-1,m);r++){let o=p===m&&_===T?1:rr(s,c,d,i+r*n,a+e*n,n);if(o<=0)continue;let g=e*h+r,D=E*o;y[g]+=u*D,b[g]+=D,x[g]+=D,f>=0&&f<v&&(S[g*v+f]+=D),w[g]=1,l[t]&&(C[g]=1)}}let T=new Float32Array(_),E=new Float32Array(_);for(let e=0;e<_;e++){T[e]=b[e]>0?y[e]/b[e]:NaN,E[e]=Math.min(1,x[e]/(n*n));let t=0;for(let n=0;n<v;n++)t+=S[e*v+n];if(t>0)for(let n=0;n<v;n++)S[e*v+n]/=t}let D=0;p.forEach((e,t)=>e>p[D]&&(D=t)),m.sort((e,t)=>e-t);let O=m.length?m[Math.floor(m.length/2)]:22;return{west:i,south:a,cell:n,columns:h,rows:g,height:T,crownShare:E,shares:S,aggregate:C,touched:w,species:e.species,realReach:f,commonSpecies:D,medianHeight:O}}function rr(e,t,n,r,i,a){let o=0,s=0;for(let c=0;c<4;c++)for(let l=0;l<4;l++){let u=e-n+(c+.5)/4*2*n,d=t-n+(l+.5)/4*2*n;(u-e)**2+(d-t)**2>n*n||(s++,u>=r&&u<r+a&&d>=i&&d<i+a&&o++)}return s?o/s:0}function ir(e,t,n=0){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435761);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}function ar(e,t,n,r={}){let i=[[],[],[]],a=e.species.length,[o,s]=r.eye??[0,0],c=r.maxReach??1/0;for(let l=0;l<e.rows;l++)for(let u=0;u<e.columns;u++){let d=l*e.columns+u,f=e.west+(u+.5+(ir(u,l,1)-.5)*.4)*e.cell,p=e.south+(l+.5+(ir(u,l,2)-.5)*.4)*e.cell,m=Math.hypot(f-o,p-s);if(m>c)continue;let h=!e.touched[d]&&m>e.realReach+e.cell;if(!r.fill&&!e.aggregate[d]&&!h)continue;let g=(n(f,p)??(e.touched[d]?e.crownShare[d]:0))*(r.keepAt?.(f,p)??1);if(!(g>=.08))continue;let _=e.commonSpecies,v=0;for(let t=0;t<a;t++)e.shares[d*a+t]>v&&(v=e.shares[d*a+t],_=t);let y=r.standAt?.(f,p),b=Number.isFinite(e.height[d])?e.height[d]:e.medianHeight;if(y){b=y.heightMeters;let t=y.species.filter(t=>t.share>0&&e.species.includes(t.species)),n=t.reduce((e,t)=>e+t.share,0),r=ir(u,l,7)*n;for(let n of t)if(r-=n.share,r<=0){_=e.species.indexOf(n.species),b=n.heightMeters??b;break}}let x=t(f,p),S=e.cell/4,C=(t(f+S,p)-t(f-S,p))/(2*S),w=(t(f,p+S)-t(f,p-S))/(2*S);Number.isFinite(x)&&(i[0].push(f,p,x,b),i[1].push(Number.isFinite(C)?C:0,Number.isFinite(w)?w:0,Math.min(1,g),_),i[2].push(ir(u,l,3),0,0,0))}return{count:i[0].length/4,a:Float32Array.from(i[0]),b:Float32Array.from(i[1]),c:Float32Array.from(i[2])}}function or(e,t){let n=Math.min(.97,Math.max(0,e)),r=Math.PI*t*t/4;return Math.max(0,Math.min(Qn,-Math.log(1-n)/r*1e4))}var sr=(e,t,n)=>n*t/Math.max(1e-6,e),cr=(e,t)=>e/2/Math.tan(t*Math.PI/360),lr={pine:[.06,.085,.04],spruce:[.04,.065,.045],fir:[.035,.058,.042],douglasFir:[.05,.072,.045],aspen:[.075,.11,.05],birch:[.08,.11,.055],hemlock:[.033,.058,.039],blackSpruce:[.031,.053,.041],cottonwood:[.075,.115,.055]},ur={via:{chroma:.3,tint:[1,1,.98]},photo:{chroma:.22,tint:[.95,1,1.1]}};function dr(e){let t=e.filter(e=>!!e);return(e,n)=>{for(let r of t){let t=(e-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(t<0||i<0||t>r.columns-1||i>r.rows-1)continue;let a=Math.min(r.columns-2,Math.floor(t)),o=Math.min(r.rows-2,Math.floor(i)),s=t-a,c=i-o,l=0,u=0;for(let[e,t,n]of[[0,0,(1-s)*(1-c)],[1,0,s*(1-c)],[0,1,(1-s)*c],[1,1,s*c]]){let i=(o+t)*r.columns+a+e;!r.known[i]||n<=0||(l+=r.closure[i]*n,u+=n)}if(u>1e-6)return l/u}return null}}function fr(e,t,n,r,i={}){let a=Math.max(i.cell??120,Math.max(e.east-e.west,e.north-e.south)/(i.maxSide??1024)),o=Math.max(2,Math.ceil((e.east-e.west)/a)),s=Math.max(2,Math.ceil((e.north-e.south)/a)),c=new Float32Array(o*s*4),l=new Float32Array(o*s*4),u=i.medianHeight??n?.medianHeight??22,d=i.commonSpecies??n?.commonSpecies??0,f=n?.species.length??0,p=Array.from({length:Math.max(f,d+1)},(e,t)=>r(t));for(let r=0;r<s;r++)for(let s=0;s<o;s++){let m=r*o+s,h=e.west+(s+.5)*a,g=e.south+(r+.5)*a,_=t(h,g),v=u,y=p[d];if(n){let e=Math.floor((h-n.west)/n.cell),t=Math.floor((g-n.south)/n.cell);if(e>=0&&t>=0&&e<n.columns&&t<n.rows){let r=t*n.columns+e;if(n.touched[r]){Number.isFinite(n.height[r])&&(v=n.height[r]);let e=[0,0,0];for(let t=0;t<f;t++){let i=n.shares[r*f+t];if(i>0)for(let n=0;n<3;n++)e[n]+=p[t][n]*i}e[0]+e[1]+e[2]>0&&(y=e)}}}let b=i.standAt?.(h,g);if(b){v=b.heightMeters;let e=[0,0,0],t=0;for(let r of b.species){let i=n?.species.indexOf(r.species)??-1;if(!(i<0||!(r.share>0))){t+=r.share;for(let t=0;t<3;t++)e[t]+=p[i][t]*r.share}}t>0&&(y=e.map(e=>e/t))}c.set([(_??i.unknownClosure??.55)*(i.keepAt?.(h,g)??1),v,_===null?0:1,1],m*4),l.set([y[0],y[1],y[2],1],m*4)}return{west:e.west,south:e.south,cell:a,columns:o,rows:s,stand:c,colour:l}}function pr(e,t,n,r,i){let a=e.geometry,s=new Map;for(let e=0;e<t.count;e++){let n=`${Math.floor(t.a[e*4]/1e3)},${Math.floor(t.a[e*4+1]/1e3)}`,r=s.get(n)??[];r.push(e),s.set(n,r)}let c=[];for(let l of s.values()){let s=new de;s.setIndex(a.index),s.setAttribute(`position`,a.attributes.position);for(let e of[`pA`,`pB`,`pC`,`pClass`]){let t=a.getAttribute(e),n=new Float32Array(l.length*4);l.forEach((e,r)=>{for(let i=0;i<4;i++)n[r*4+i]=t.array[e*4+i]});let r=new ce(n,4);s.setAttribute(e,r),e===`pClass`&&c.push({target:r,indices:l})}s.instanceCount=l.length;let d=new u;for(let e of l){let a=e*4,s=t.a[a],c=t.a[a+2],l=-t.a[a+1],u=t.a[a+3],f=Math.hypot(t.b[a],t.b[a+1]),p=i*2+n*u/r+i*f;d.expandByPoint(new o(s-p,c-p,l-p)),d.expandByPoint(new o(s+p,c+p,l+p))}s.boundingBox=d,s.boundingSphere=d.getBoundingSphere(new ht);let f=new Me(s,e.material);f.name=`stand-patch-chunk`,f.receiveShadow=!0,e.add(f)}return a.instanceCount=0,{chunks:s.size,syncClasses(){let e=a.getAttribute(`pClass`);for(let{target:t,indices:n}of c)n.forEach((n,r)=>{for(let i=0;i<4;i++)t.array[r*4+i]=e.array[n*4+i]}),t.needsUpdate=!0}}}var mr=[0,5,11,20,35],hr=384,gr=256,_r=3,vr=4,yr=Math.PI/180,br=Number(new URLSearchParams(location.search).get(`patchcut`)??.42),xr=Number(new URLSearchParams(location.search).get(`patchacross`)??.35),Sr=Number(new URLSearchParams(location.search).get(`patchupdown`)??1.4),Cr=e=>{let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};async function wr(e,t,n,r,i){let a=Math.max(1,r.length)*Zn.length,o=a*mr.length,s=Math.max(1,Math.min(o,Math.floor(8192/hr))),l=Math.ceil(o/s),u=()=>new Ke(s*hr,l*gr,{type:ft,generateMipmaps:!0,minFilter:et,magFilter:U,depthBuffer:!0}),d=u(),f=u(),m=mr.map(e=>_r+30*Math.sin(e*yr)+22*1.35*Math.cos(e*yr)+2),h=Array.from({length:i},()=>0);r.forEach((e,t)=>h[e.species]=t);let g=t.views,_=Ie(g),v=(e,n)=>{let r=n*g+t.viewBase.array[e],i=Math.floor(r/_.cols);return{u0:(r-i*_.cols)/_.cols,v0:i/_.rows,du:1/_.cols,dv:1/_.rows}},y=new at,x=new at,S=He(`uv`,`vec2`),T=He(`shade`,`vec2`),E=e=>p(()=>{let n=K(t.texture,S);return b(n.a.lessThan(.5),()=>ae()),e})();{let e=K(t.texture,S),n=G(V(.86),V(1),P(.05,.9,T.y));y.colorNode=E(Le(Z(e.rgb.div(c(e.a,.001)).mul(T.x).mul(n).mul(vr),0,1),1));let r=K(t.normals,S);x.colorNode=E(Le(C(r.xyz.add(J(0,0,1e-4))).mul(.5).add(.5),1))}let D={target:e.getRenderTarget(),clear:e.getClearColor(new w),alpha:e.getClearAlpha(),auto:e.autoClear,tone:e.toneMapping};e.toneMapping=0,e.setClearColor(0,0);for(let t of[d,f])e.setRenderTarget(t),e.clear();e.autoClear=!1;let O=new Ee;r.forEach((r,i)=>{Zn.forEach((a,o)=>{let c=or(a,r.crownWidth),l=Math.max(1,Math.round(c*30*30/1e4)),u=Math.ceil(Math.sqrt(l)),p=30/u,h=Cr(1e3+r.species*31+o*7),g=[],_=Array.from({length:u*u},(e,t)=>t).sort(()=>h()-.5).slice(0,l);for(let e of _){let t=(e%u+.15+.7*h())*p,i=(Math.floor(e/u)+.15+.7*h())*p,a=r.types[Math.floor(h()*r.types.length)]??0,o=22*(.72+.5*h());g.push({x:t,d:i,s:o/n[a].height,type:a,tint:.62+.7*h()})}mr.forEach((n,r)=>{let a=Math.cos(n*yr),c=Math.sin(n*yr),l=+(n>=15),u=[],p=[],h=[],_=[];for(let e of g){let n=t.frames[e.type],r=n.w*e.s,i=n.h*e.s,o=i/2*a+e.d*c;for(let t of[0,-30,30]){let n=e.x+t;if(n+r/2<0||n-r/2>30)continue;let{u0:a,v0:s,du:c,dv:d}=v(e.type,l),f=u.length/3,m=-e.d;for(let[t,l]of[[0,0],[1,0],[1,1],[0,1]])u.push(n+(t-.5)*r,o+(l-.5)*i,m),p.push(a+t*c,s+(1-l)*d),h.push(e.tint,l*.9+e.d/30*.1);_.push(f,f+1,f+2,f,f+2,f+3)}}let b=new Pe;b.setAttribute(`position`,new ie(u,3)),b.setAttribute(`uv`,new ie(p,2)),b.setAttribute(`shade`,new ie(h,2)),b.setIndex(_);let S=new Ue(0,30,m[r]-_r,-3,-1,40);S.position.set(0,0,1),S.updateMatrixWorld();let C=(i*Zn.length+o)*mr.length+r,w=C%s,T=Math.floor(C/s);for(let[t,n]of[[d,y],[f,x]]){let r=new Me(b,n);r.frustumCulled=!1,O.add(r),e.setRenderTarget(t),t.viewport.set(w*hr,T*gr,hr,gr),t.scissor.set(w*hr,T*gr,hr,gr),t.scissorTest=!0,e.clearDepth(),e.render(O,S),O.remove(r)}b.dispose()})})});for(let e of[d,f])e.scissorTest=!1,e.viewport.set(0,0,s*hr,l*gr);e.autoClear=D.auto,e.toneMapping=D.tone,e.setRenderTarget(D.target),e.setClearColor(D.clear,D.alpha),y.dispose(),x.dispose();let k=Array.from({length:i},()=>null);try{let t=await e.readRenderTargetPixelsAsync(d,0,0,s*hr,l*gr),n=s*hr*4;r.forEach((e,r)=>{let i=(r*Zn.length+1)*mr.length+1,a=i%s,o=Math.floor(i/s),c=0,l=0,u=0,d=0;for(let e=o*gr;e<(o+1)*gr;e++)for(let r=a*hr;r<(a+1)*hr;r++){let i=e*n+r*4;t[i+3]<128||(c+=t[i],l+=t[i+1],u+=t[i+2],d++)}d&&(k[e.species]=[c/d/255/vr,l/d/255/vr,u/d/255/vr])})}catch{}return{albedo:d,normals:f,cols:s,rows:l,frameH:m,slotOf:h,variants:a,meanAlbedo:k,dispose:()=>(d.dispose(),f.dispose())}}var Tr=()=>({chroma:q(.4),tint:q(new o(1,1,1))});function Er(e,t=Tr()){return{cutoff:q(4e3),band:q(.2),chroma:t.chroma,tint:t.tint,flat:q(0),canopySkylight:q(0),gapEye:q(new lt),wedge:q(new lt),hide:q(new lt(0,0,0,0)),hideSpan:q(new ne(0,360)),snow:e}}var Dr=(e,t)=>{let n=ze(e,J(.2126,.7152,.0722));return G(J(n,n,n),e,t.chroma).mul(t.tint)},Or=(e,t)=>P(t.cutoff,t.cutoff.mul(t.band.add(1)),e),kr=e=>z(e.flat.greaterThan(.5),V(.5),ut()),Ar=(e,t,n)=>{let r=e.sub(n.hide.x),i=t.sub(n.hide.y),a=N(r,i).div(yr),o=H(a.sub(n.hideSpan.x).div(360)).mul(360);return n.hide.z.greaterThan(0).and(r.mul(r).add(i.mul(i)).lessThan(n.hide.z.mul(n.hide.z))).and(o.lessThanEqual(n.hideSpan.y))};function jr(e,t,n,r){let i=new de;i.setAttribute(`position`,new ie([0,0,0,1,0,0,1,1,0,0,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute(`pA`,new ce(e.a,4)),i.setAttribute(`pB`,new ce(e.b,4)),i.setAttribute(`pC`,new ce(e.c,4));let a=new ce(new Float32Array(e.count*4),4);i.setAttribute(`pClass`,a),i.instanceCount=e.count;let o=He(`pA`,`vec4`),s=He(`pB`,`vec4`),l=He(`pC`,`vec4`),u=He(`pClass`,`vec4`),d=Ze(t.frameH,`float`),f=Ze(t.slotOf.length?t.slotOf:[0],`float`),m=mr.length,h=Zn.length,g=nt(V(0),`vPatchU`),_=nt(V(0),`vPatchV`),y=nt(Le(0),`vPatchInfo`).setInterpolation(`flat`),b=nt(Le(0),`vPatchSeed`).setInterpolation(`flat`),S=nt(J(0),`vPatchRight`).setInterpolation(`flat`),w=nt(J(0),`vPatchUp`).setInterpolation(`flat`),T=nt(J(0),`vPatchClass`).setInterpolation(`flat`),E=new mt({side:2,alphaTest:.5});E.positionNode=p(()=>{let e=vt.xy,t=J(o.x,o.z,o.y.negate()).sub(Y),r=C(W(t.x,t.z).add(W(1e-4,0))),i=r.mul(-15),a=o.z.add(s.x.mul(i.x)).add(s.y.mul(i.y.negate())),p=J(o.x.add(i.x),a,o.y.negate().add(i.y)),h=C(p.sub(Y)),x=C(Fe(h,J(0,1,0))),E=Fe(x,h),D=C(J(s.x.negate(),1,s.y)),O=ue(Z(ze(h.negate(),D),0,1)).div(yr),k=o.w.div(22),A=Z(st(Nr(O)),0,m-2),j=c(d.element(me(A)),d.element(me(A.add(1)))).mul(k),M=V(30).mul(v(r.x).add(v(r.y))),N=re(p.sub(Y)).greaterThan(n.cutoff.mul(n.band.add(1)).add(30)),ee=Ar(o.x,o.y,n).or(N);g.assign(e.x.sub(.5).mul(M).div(30)),_.assign(e.y.mul(j)),y.assign(Le(O,s.z,f.element(me(s.w)),k)),b.assign(Le(l.x,re(p.sub(Y)),z(ee,V(0),V(1)),0)),S.assign(x),w.assign(E),T.assign(u.xyz);let P=p.add(x.mul(e.x.sub(.5).mul(M))).add(E.mul(e.y.mul(j).sub(k.mul(_r))));return z(ee,J(0,-1e6,0),P)})();let D=(e,n)=>{let r=st(e.div(t.cols)),i=e.sub(r.mul(t.cols)),a=H(g.add(b.x.mul(7.31))),o=n.div(d.element(me(e.mod(m))).mul(y.w)),s=(e=>W(e.add(i).div(t.cols),V(1).sub(o).add(r).div(t.rows)))(a),c=W(g.dFdx().div(t.cols).mul(xr),o.dFdx().negate().div(t.rows).mul(Sr)),l=W(g.dFdy().div(t.cols).mul(xr),o.dFdy().negate().div(t.rows).mul(Sr)),u=o.greaterThanEqual(.01).and(o.lessThanEqual(.99)),f=K(t.albedo.texture,s).grad(c,l),p=K(t.normals.texture,s).grad(c,l);return{a:z(u,f,Le(0)),n:p}},O=(()=>{let e=z(n.flat.greaterThan(.5),V(.5),F(x.xy)),t=Z(Nr(y.x),0,m-1),r=A(st(t).add(z(H(t).greaterThan(e),V(1),V(0))),m-1),i=Z(Pr(y.y),0,h-1),a=A(st(i).add(z(H(i).greaterThan(H(e.mul(5.7))),V(1),V(0))),h-1),o=y.z.mul(h).add(a).mul(m).add(r);return D(o,_)})(),k=O.a.a,M=p(()=>{let e=Or(b.y,n),t=b.z.greaterThan(.5).and(kr(n).greaterThanEqual(e)).and(Ye(L.x,L.z,n.gapEye,n.wedge).not()),r=n.detail?t.and(n.detail.covers(L.x,L.z.negate()).not()):t,i=z(n.flat.greaterThan(.5),V(.5),V(br));return z(r.and(k.greaterThan(i)),V(1),V(0))})(),N=O.a.rgb.div(c(k,.001)).div(vr).mul(b.x.mul(.08).add(.96)),ee=Dr(G(N,J(.78,.81,.86).mul(ze(N,J(.3,.59,.11)).mul(2).add(.55)),n.snow.mul(.2)),n);E.colorNode=Le(z(n.flat.greaterThan(.5),J(0),ee),M),j(E,z(n.flat.greaterThan(.5),T,ee.mul(n.canopySkylight))),E.normalNode=p(()=>{let e=O.n.xyz.div(c(O.n.a,.001)).mul(2).sub(1),t=C(Fe(w,S)),n=C(S.mul(e.x).add(w.mul(e.y)).add(t.mul(e.z)));return C(ge.mul(Le(n,0)).xyz)})(),E.receivedShadowNode=r;let P=new Me(i,E);P.frustumCulled=!1,P.receiveShadow=!0,P.name=`stand-patches`;let te=pr(P,e,Math.max(...t.frameH),22,30);return{mesh:P,count:e.count,setClasses(t){let n=a.array;if(!t)n.fill(0);else for(let r=0;r<e.count;r++)n.set([Mr(t[r*3]),Mr(t[r*3+1]),Mr(t[r*3+2]),1],r*4);a.needsUpdate=!0,te.syncClasses()}}}var Mr=e=>e/255;function Nr(e){let t=mr,n=V(t.length-1);for(let r=t.length-2;r>=0;r--)n=z(e.lessThan(t[r+1]),V(r).add(Z(e.sub(t[r]).div(t[r+1]-t[r]),0,1)),n);return n}function Pr(e){let t=Zn,n=V(t.length-1);for(let r=t.length-2;r>=0;r--)n=z(e.lessThan(t[r+1]),V(r).add(Z(e.sub(t[r]).div(t[r+1]-t[r]),0,1)),n);return n}var Fr=`snag`,Ir=.12,Lr=.2,Rr={label:`Snag (burnt)`,crownRatio:Ir,crownBase:.12,broadleaf:!1},zr={ashGone:1.5,herbFull:3,shrubStart:4,shrubFull:14,regenStart:10,regenFull:25,fallStart:8,fallHalf:25},Br=1950,Vr={ash:[.035,.032,.03],ashGrey:[.1,.095,.09],herbDry:[.25,.225,.1],herb:[.215,.235,.075],shrub:[.12,.14,.095],regen:[.05,.08,.037],snag:[.05,.044,.054],farStand:[.085,.09,.07]},Hr=.6,Ur=.45;function Wr(e,t){return(n,r)=>{let i=e(n,r),a=t(n,r)??0;return!(a>0)||i!==null?i:Ur*a}}var Gr=.3,Kr=e=>{if(!e||Number.isNaN(e.getTime()))return null;let t=e.getUTCFullYear(),n=Date.UTC(t,0,1),r=Date.UTC(t+1,0,1);return t+(e.getTime()-n)/(r-n)};function qr(e,t){return typeof e!=`number`||!Number.isFinite(e)?3:Math.max(0,t-(Math.floor(e)+.6))}function Jr(e){let t=zr;return e<=t.fallStart?1:.1+.9*2**(-(e-t.fallStart)/(t.fallHalf-t.fallStart))}var Yr=e=>Math.round(e-3-.6),Xr=e=>Math.min(1,Math.max(0,(e-Br)/100));function Zr(e){let t=e?.burntYear??e?.fireYear;if(!e||!Array.isArray(t)||t.length!==e.columns*e.rows)return null;let n=new Float32Array(t.length).fill(NaN),r=!1;return t.forEach((e,t)=>{typeof e==`number`&&Number.isFinite(e)&&e>1800&&e<2200&&(n[t]=e,r=!0)}),r?n:null}var Qr=e=>e.some(e=>e.code.includes(7)),$r=e=>e.some(e=>e.code.includes(7)||e.code.includes(ei)),ei=8;function ti(e){return(t,n)=>{for(let r of e){let e=(t-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(e<0||i<0||e>r.columns-1||i>r.rows-1)continue;let a=Math.min(r.columns-2,Math.floor(e)),o=Math.min(r.rows-2,Math.floor(i)),s=e-a,c=i-o,l=(e,t)=>+(r.code[t*r.columns+e]===7);return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c}return null}}function ni(e,t,n){for(let r of e){let e=(t-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(e<-.5||i<-.5||e>r.columns-.5||i>r.rows-.5)continue;if(!r.fireYear)return null;let a=Math.floor(e),o=Math.floor(i),s=null,c=1/0;for(let[t,n]of[[a,o],[a+1,o],[a,o+1],[a+1,o+1]]){if(t<0||n<0||t>=r.columns||n>=r.rows)continue;let a=r.fireYear[n*r.columns+t],o=(e-t)**2+(i-n)**2;Number.isFinite(a)&&o<c&&(s=a,c=o)}return s}return null}function ri(e,t,n,r=()=>void 0){let i=e.fields.length,a=e.fields.indexOf(`x`),o=e.fields.indexOf(`y`),s=e.fields.indexOf(`species`),c=e.fields.indexOf(`crownWidth`),l=e.fields.indexOf(`height`);if(!Qr(t)||a<0||o<0||s<0)return{table:e,snags:0,fallen:0};let u=ti(t),d=e.species.indexOf(Fr),f=d>=0?d:e.species.length,p=e.data instanceof Float32Array?new Float32Array(e.count*i):Array(e.count*i),m=[],h=0,g=0,_=0;for(let d=0;d<e.count;d++){let v=d*i,y=e.data[v+a],b=e.data[v+o],x=u(y,b)??0,S=_*i;for(let t=0;t<i;t++)p[S+t]=e.data[v+t];if(x>0&&e.data[v+s]!==f&&hi(y+.37,b-.21)<x){let i=qr(ni(t,y,b),n);if(hi(y-.53,b+.29)>=Jr(i)){g++;continue}c>=0&&l>=0&&!tr(e,d,r)&&(p[S+c]=Math.min(e.data[v+c]>0?e.data[v+c]:1/0,Ir*e.data[v+l])),p[S+s]=f,h++}e.ids&&m.push(e.ids[d]),_++}if(!h&&!g)return{table:e,snags:h,fallen:g};let v=_===e.count?p:p.slice(0,_*i);return{table:{...e,species:d>=0?e.species:[...e.species,Fr],count:_,data:v,...e.ids?{ids:m}:{}},snags:h,fallen:g}}function ii(e,t,n){let r=ri(e.trees,t,n,t=>e.species?.[t]?.crownRatio);return r.table===e.trees?{scene:e,snags:0,fallen:0}:{scene:{...e,trees:r.table,species:{...e.species??{},[Fr]:Rr}},snags:r.snags,fallen:r.fallen}}function ai(e,t){let n=new Uint8Array(e.columns*e.rows*4);for(let r=0;r<e.code.length;r++){if(e.code[r]===ei&&(n[r*4+2]=255),e.code[r]!==7)continue;let i=e.fireYear&&Number.isFinite(e.fireYear[r])?e.fireYear[r]:t;n[r*4]=255,n[r*4+1]=Math.round(Xr(Math.floor(i))*255)}return n}function oi(e,t,n){let r=e.columns*e.rows,i=e.cover&&e.cover.length===r?e.cover.slice():Array(r).fill(0).map((n,r)=>e.heights[r]===null?null:e.west+r%e.columns*e.spacing>t?0:null),a=Array(r).fill(null);for(let r=0;r<i.length;r++)e.west+r%e.columns*e.spacing>t&&(i[r]===0||i[r]===1)&&(i[r]=7,a[r]=n);return{...e,cover:i,burntYear:a}}var si={forest:0,sparse:1,shrub:2,herb:3,rock:4,water:5,cut:6,burnt:7,rockyStand:8},ci=new Set(Object.values(si)),li={0:1,1:.55,2:.2,3:.12,4:0,5:0,6:1,7:1,8:1},ui={0:1,1:.5,2:0,3:0,4:0,5:0,6:1,7:1,8:1};function di(e){if(!e?.cover||e.cover.length!==e.columns*e.rows)return null;let t=e.columns*e.rows,n=new Int8Array(t).fill(-1),r=!1;for(let i=0;i<t;i++){let t=e.cover[i];if(typeof t==`number`&&ci.has(t)&&t!==si.rockyStand){let a=e.canopy?.[i];n[i]=t===si.rock&&typeof a==`number`&&a>=.1?si.rockyStand:t,r=!0}}return r?{west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,code:n,fireYear:Zr(e)}:null}function fi(e){return[e.terrain,e.farTerrain,e.skylineTerrain].map(di).filter(e=>!!e)}function pi(e){if(!e.length)return null;let t={forest:0,sparse:0,shrub:0,herb:0,rock:0,water:0,cut:0,burnt:0,rockyStand:0,unknown:0},n=Object.keys(si);for(let r of e)for(let e of r.code)e<0?t.unknown++:t[n[e]]++;return t}function mi(e,t,n=1){return(r,i)=>{for(let a of e){let e=(r-a.west)/a.spacing,o=(i-a.south)/a.spacing;if(e<0||o<0||e>a.columns-1||o>a.rows-1)continue;let s=Math.min(a.columns-2,Math.floor(e)),c=Math.min(a.rows-2,Math.floor(o)),l=e-s,u=o-c,d=(e,r)=>{let i=a.code[r*a.columns+e];return i<0?n:t[i]};return(d(s,c)*(1-l)+d(s+1,c)*l)*(1-u)+(d(s,c+1)*(1-l)+d(s+1,c+1)*l)*u}return null}}function hi(e,t){let n=Math.imul(Math.round(e*10)|0,668265261)^Math.imul(Math.round(t*10)|0,374761393)^1540483477;return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),((n^n>>>16)>>>0)/4294967296}function gi(e,t){let n=e.fields.length,r=e.fields.indexOf(`x`),i=e.fields.indexOf(`y`),a=[];for(let o=0;o<e.count;o++){let s=e.data[o*n+r],c=e.data[o*n+i],l=t(s,c)??1;(l>=1||l>0&&hi(s,c)<l)&&a.push(o)}return a}function _i(e,t){let n=gi(e,t);if(n.length===e.count)return{table:e,removed:0};let r=e.fields.length,i=e.data instanceof Float32Array?new Float32Array(n.length*r):Array(n.length*r);return n.forEach((t,n)=>{for(let a=0;a<r;a++)i[n*r+a]=e.data[t*r+a]}),{table:{...e,count:n.length,data:i,...e.ids?{ids:n.map(t=>e.ids[t])}:{}},removed:e.count-n.length}}function vi(e){let t=fi(e);if(!t.length)return{scene:e,removed:0,rasters:t};let{table:n,removed:r}=_i(e.trees,mi(t,li));return{scene:r?{...e,trees:n}:e,removed:r,rasters:t}}function yi(e){let t=new Uint8Array(e.columns*e.rows*4),n={[si.sparse]:0,[si.shrub]:1,[si.herb]:2,[si.rock]:3};for(let r=0;r<e.code.length;r++){let i=n[e.code[r]];i!==void 0&&(t[r*4+i]=255)}return t}var bi={via:{chroma:1,tint:[1,1,1]},photo:{chroma:.7,tint:[.96,.99,1.05]}};function xi(e,t=42){let{columns:n,rows:r,spacing:i,heights:a,canopy:o}=e,s=(e,t)=>a[Math.min(r-1,Math.max(0,t))*n+Math.min(n-1,Math.max(0,e))],c=Array(n*r).fill(null);for(let e=0;e<r;e++)for(let r=0;r<n;r++){let a=s(r,e),l=s(r+1,e),u=s(r-1,e),d=s(r,e+1),f=s(r,e-1);if(a===null||l===null||u===null||d===null||f===null)continue;let p=Math.atan(Math.hypot((l-u)/(2*i),(d-f)/(2*i)))*180/Math.PI,m=e*n+r;if(p>t){c[m]=si.rock;continue}let h=o?.[m];typeof h==`number`&&(c[m]=h<.05?si.herb:h<.2?si.shrub:h<.35?si.sparse:si.forest)}return c}function Si(e){let t=new Uint8Array(e.columns*e.rows*4);for(let n=0;n<e.code.length;n++)e.code[n]===si.water&&(t[n*4]=255);return t}function Ci(e){if(!e.cover||e.cover.length!==e.columns*e.rows)return{grid:e,posts:0};let t=e.earthCurvature?.earthRadiusMeters??6371e3,n=e.earthCurvature?.refraction??.13,r=null,i=0;for(let a=0;a<e.cover.length;a++){if(e.cover[a]!==si.water)continue;let o=e.west+a%e.columns*e.spacing,s=e.south+Math.floor(a/e.columns)*e.spacing,c=-((o*o+s*s)/(2*t))*(1-n),l=e.heights[a];typeof l==`number`&&Number.isFinite(l)&&l>=c||(r??=e.heights.slice(),r[a]=c,i++)}return r?{grid:{...e,heights:r},posts:i}:{grid:e,posts:i}}function wi(e){let t=Math.max(1,...e.map(e=>e.raster.columns)),n=[],r=0;for(let t of e)n.push({row:r,columns:t.raster.columns,rows:t.raster.rows}),r+=t.raster.rows+2;let i=Math.max(1,r-2),a=new Uint8Array(t*i*4);return e.forEach((e,r)=>{let i=e.texels(e.raster),{columns:o,rows:s}=e.raster;for(let e=0;e<s;e++)a.set(i.subarray(e*o*4,(e+1)*o*4),(n[r].row+e)*t*4)}),{width:t,height:i,data:a,sections:n}}function Ti(e,t,n,r=2022){if(!e.length)return null;let i=e.map(e=>({raster:e,texels:yi}));t&&i.push({raster:t,texels:Si});let a=$r(e);if(a)for(let t of e)i.push({raster:t,texels:e=>ai(e,r)});let o=wi(i),s=new S(o.data,o.width,o.height);s.magFilter=U,s.minFilter=U,s.generateMipmaps=!1,s.wrapS=s.wrapT=Ne,s.needsUpdate=!0;let c=(e,t)=>({west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,row:o.sections[t].row}),l=e.length+ +!!t;return{texture:s,width:o.width,height:o.height,grids:e.map(c),sea:t?{...c(t,e.length),inner:n}:null,burn:a?e.map((e,t)=>c(e,l+t)):null}}function Ei(e,t,n,r){let i=n.x.sub(t.west).div(t.spacing),a=n.y.sub(t.south).div(t.spacing),o=A(A(i.add(.5),V(t.columns-.5).sub(i)),A(a.add(.5),V(t.rows-.5).sub(a))),s=Z(i.add(.5),.5,t.columns-.5).div(e.width),c=Z(a.add(.5),.5,t.rows-.5).add(t.row).div(e.height),l=K(e.texture,W(s,c));return{t:r?l.level(V(0)):l,posts:o}}function Di(e,t,n=!1){let r=Le(0,0,0,0);for(let i of[...e.grids].reverse()){let{t:a,posts:o}=Ei(e,i,t,n);r=G(r,a,P(.5,2.5,o))}return r}function Oi(e,t,n,r=!1){if(!e.burn)return{share:V(0),age:V(0),rocky:V(0)};let i=Le(0,0,0,0);for(let n of[...e.burn].reverse()){let{t:a,posts:o}=Ei(e,n,t,r);i=G(i,a,P(.5,2.5,o))}let a=i.y.div(c(i.x,1/255)).mul(100).add(Br).round();return{share:i.x,age:c(n.sub(a.add(.6)),0),rocky:i.z}}function ki(e,t,n=300){let r=e.sea;if(!r)return V(0);let i=r.inner,{t:a,posts:o}=Ei(e,r,t,!1),s=A(A(t.x.sub(i.west),V(i.east).sub(t.x)),A(t.y.sub(i.south),V(i.north).sub(t.y)));return a.x.mul(P(.5,1.5,o)).mul(V(1).sub(P(-n,0,s)))}var Ai=()=>({chroma:q(1),tint:q(new o(1,1,1)),via:q(1),viewYear:q(2025.5)});function ji(e,t,n){e.chroma.value=bi[t].chroma,e.tint.value.set(...bi[t].tint),e.via.value=+(t===`via`),typeof n==`number`&&Number.isFinite(n)&&(e.viewYear.value=n)}var Mi=(e,t)=>{let n=ze(e,J(.2126,.7152,.0722));return G(J(n,n,n),e,t.chroma).mul(t.tint)},Ni=1e3;function Pi(){let e=L.sub(Y),t=c(re(e.xz),.001),n=W(N(e.x,e.z.negate()),N(e.y,t)).mul(Ni),r=C(e);return{q:n,foot:c(re(r.dFdx()).add(re(r.dFdy())).mul(.5*Ni),1e-4),dist:re(e)}}function Fi(e,t,n){let r=d(c(e.mul(n),t)),i=st(r),a=De(i);return{s0:a,s1:a.mul(2),t:r.sub(i)}}function Ii(e,t,n,r){let{s0:i,s1:a,t:o}=Fi(t,V(r.minCell*Ni).div(n),r.px),s=t=>D(W(e.x.div(t),e.y.div(t.mul(r.stretch))).add(r.offset));return G(s(i),s(a),o).mul(1.5)}var Li=(e,t)=>H(B(ze(e.add(t),W(12.9898,78.233))).mul(43758.5453));function Ri(e,t,n,r,i){let{s0:a,s1:o,t:s}=Fi(t,V(i.minCell*Ni).div(n),i.px),c=t=>{let n=st(W(e.x.div(t),e.y.div(t.mul(i.stretch))));return z(Li(n,i.offset).lessThan(r),V(1),V(0))};return z(s.lessThan(.5),c(a),c(o))}function zi(e,t,n,r){let{s0:i,s1:a,t:o}=Fi(t,V(r.minCell*Ni).div(n),r.px),s=i.mul(n).div(Ni),c=a.mul(n).div(Ni),l=t=>D(e.div(t).add(r.offset));return G(l(s),l(c),o).mul(1.5)}var Bi=.35,Vi=.32,Hi=.12,Ui=8,Wi=null;function Gi(){if(Wi)return Wi;let e=bt(41,Ui,3),t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let r=0;r<256;r++)t.fill(Math.round(Math.min(1,Math.max(0,e(r/256,n/256)))*255),(n*256+r)*4,(n*256+r)*4+4);let n=new S(t,256,256);return n.wrapS=n.wrapT=Re,n.magFilter=U,n.minFilter=et,n.generateMipmaps=!0,n.needsUpdate=!0,Wi=n}function Ki(e){let t=e=>{let t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=te.toHalfFloat(e[n]);return t},n=n=>{let r=new S(t(n),e.columns,e.rows,Se,y);return r.magFilter=U,r.minFilter=U,r.generateMipmaps=!1,r.wrapS=r.wrapT=Ne,r.needsUpdate=!0,r};return{stand:n(e.stand),colour:n(e.colour)}}function qi(e,t,n,r,a,o=null,s=V(2025.5)){let c=(e,t,n)=>{if(!o)return V(0);let r=Di(o,W(e,t),n);return Z(r.y.add(r.z).add(r.w),0,1)},l=Ki(t),u=q(1),d=(e,n)=>W(e.sub(t.west).div(t.cell*t.columns),n.negate().sub(t.south).div(t.cell*t.rows)),f=e=>e.x.greaterThanEqual(0).and(e.x.lessThanEqual(1)).and(e.y.greaterThanEqual(0)).and(e.y.lessThanEqual(1)),m=new mt;m.positionNode=p(()=>{let e=d(i.x,i.z),t=K(l.stand,e).level(V(0)),n=z(f(e),P(V(Hi*.6),V(.35),t.x),V(0)),r=V(1).sub(P(.05,.5,c(i.x,i.z.negate(),!0))),a=o?.burn?Oi(o,W(i.x,i.z.negate()),s,!0).share:V(0);return i.add(J(0,t.y.mul(n).mul(r).mul(.92).mul(V(1).sub(a.mul(1-Hr))),0))})();let h=L,g=K(Gi()),v=e=>g.sample(e.div(Ui)).r.mul(2).sub(1),y=W(v(h.xz.mul(.011)),v(h.xz.mul(.011).add(19.3))).mul(t.cell*.45),x=d(h.x.add(y.x),h.z.add(y.y)),S=K(l.stand,x),C=z(f(x),S.x,V(0)),w=re(h.sub(Y)),{q:T,foot:E,dist:D}=Pi(),O=Ii(T,E,D,{px:1.1,stretch:5,minCell:4,offset:3.1}).mul(.65).add(Ii(T,E,D,{px:3.2,stretch:4,minCell:12,offset:7.7}).mul(.35)).toVar(),k=v(h.xz.mul(.004).add(23.1)).mul(.07).add(v(h.xz.mul(.0011).add(29.3)).mul(.05)),A=V(1).sub(Z(C,0,1)),M=P(V(.2).sub(A.mul(.25)),V(.65).sub(A.mul(.25)),O.negate()).toVar(),N=G(V(1),V(Vi),M).div(1-Bi*.6799999999999999),ee=K(l.colour,x).rgb.mul(u),te=o?.burn?Oi(o,W(h.x,h.z.negate()),s):null,F=te?M.mul(te.rocky).mul(.75):V(0),ne=G(ee.mul(O.mul(.2).add(k).add(1)).mul(N),J(.3,.28,.22),F),I=te?te.share.toVar():V(0),ie=ne;if(te){let e=Vr,t=zr,n=te.age,r=e=>J(e[0],e[1],e[2]),i=G(G(G(r(e.ash),r(e.herb),P(0,t.herbFull,n)),r(e.shrub),P(t.shrubStart,t.shrubFull,n)),r(e.regen),P(t.regenStart,t.regenFull,n)),a=P(.05,.5,Ii(T,E,D,{px:1,stretch:7,minCell:3,offset:11.3}).negate()),o=G(G(r(e.farStand),i,.7).mul(O.mul(.15).add(k).add(1)),r(e.snag),a.mul(.6)).mul(G(V(1),V(.7),M));ie=G(ne,o,I)}m.colorNode=p(()=>{let e=Or(w,n);return b(kr(n).greaterThanEqual(e),()=>ae()),b(Ye(h.x,h.z,n.gapEye,n.wedge),()=>ae()),n.detail&&b(n.detail.covers(h.x,h.z.negate()),()=>ae()),b(C.lessThanEqual(Hi).or(Ar(h.x,h.z.negate(),n)).or(c(h.x,h.z.negate(),!1).greaterThan(.5)),()=>ae()),te&&b(n.flat.greaterThan(.5).and(I.greaterThan(.5)).and(Ri(T,E,D,Gr,{px:1,stretch:6,minCell:3,offset:5.9}).lessThan(.5)),()=>ae()),Le(z(n.flat.greaterThan(.5),J(0),Dr(ie,n)),1)})(),j(m,z(n.flat.greaterThan(.5),a,Dr(ie,n).mul(n.canopySkylight))),m.normalNode=p(()=>{let e=We.mul(Le(1,0,0,0)).xyz,t=Z(O.dFdx().mul(.12),-.3,.3),n=_.add(e.mul(t)).normalize();return ge.mul(Le(n,0)).xyz.normalize()})(),m.receivedShadowNode=r;let oe=new Me(e,m);if(oe.frustumCulled=!1,oe.receiveShadow=!0,oe.name=`canopy-surface`,e.computeBoundingBox(),e.boundingBox){let n=0;for(let e=1;e<t.stand.length;e+=4)n=Math.max(n,t.stand[e]);e.boundingBox.max.y+=n,e.boundingSphere=e.boundingBox.getBoundingSphere(new ht)}return{mesh:oe,gain:u,dispose:()=>(m.dispose(),l.stand.dispose(),l.colour.dispose())}}var Ji={shrubStart:1,shrubFull:5,greenFull:10,standStart:13,standFull:20},Yi=.5,Xi=.1;function Zi(e){let t=e.ageYears;return typeof t==`number`&&Number.isFinite(t)?Math.max(0,t):1}function Qi(e){let t=e.retainedShare;return typeof t==`number`&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):0}var $i=e=>Math.min(1,Math.max(0,e/40)),ea={base:[.33,.225,.18],light:[.46,.355,.29],dark:[.15,.1,.085],maxAge:1,fade:.5},ta=2.5;function na(e){if(!e?.canopy||e.canopy.length!==e.columns*e.rows)return null;let t=e.columns*e.rows,n=new Float32Array(t),r=new Uint8Array(t),i=!1;for(let a=0;a<t;a++){let t=e.canopy[a];typeof t==`number`&&Number.isFinite(t)&&(n[a]=Math.min(1,Math.max(0,t)),r[a]=1,i=!0)}return i?{west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,closure:n,known:r}:null}function ra(e,t,n){let{fields:r,data:i,count:a}=e.trees;if(!a)return null;let o=r.length,s=r.indexOf(`x`),c=r.indexOf(`y`),l=r.indexOf(`crownWidth`),u=r.indexOf(`height`),d=Math.max(2,Math.ceil((t.east-t.west)/n)+1),f=Math.max(2,Math.ceil((t.north-t.south)/n)+1),p=new Float32Array(d*f),[m,h]=e.camera?.position??[0,0],g=0;for(let e=0;e<a;e++){let r=e*o,a=i[r+s],_=i[r+c],v=l>=0&&i[r+l]>0?i[r+l]:u>=0?i[r+u]*.25:4;g=Math.max(g,Math.hypot(a-m,_-h));let y=(a-t.west)/n,b=(_-t.south)/n,x=Math.floor(y),S=Math.floor(b),C=y-x,w=b-S,T=Math.PI*(v/2)**2,E=(e,t,n)=>{e>=0&&t>=0&&e<d&&t<f&&(p[t*d+e]+=T*n)};E(x,S,(1-C)*(1-w)),E(x+1,S,C*(1-w)),E(x,S+1,(1-C)*w),E(x+1,S+1,C*w)}let _=Math.max(1,Math.round(30/n/2)),v=ia(ia(p,d,f,_),d,f,_),y=new Float32Array(d*f),b=new Uint8Array(d*f);for(let e=0;e<f;e++)for(let r=0;r<d;r++){let i=e*d+r;y[i]=1-Math.exp(-v[i]/(n*n)),b[i]=+(Math.hypot(t.west+r*n-m,t.south+e*n-h)<=g)}return{west:t.west,south:t.south,spacing:n,columns:d,rows:f,closure:y,known:b}}function ia(e,t,n,r){let i=new Float32Array(e.length),a=new Float32Array(e.length),o=(e,t,n,i,a)=>{for(let o=0;o<n;o++){let n=0,s=0;for(let t=0;t<=Math.min(i-1,r);t++)n+=e[a(o,t)],s++;for(let c=0;c<i;c++){t[a(o,c)]=n/s;let l=c+r+1,u=c-r;l<i&&(n+=e[a(o,l)],s++),u>=0&&(n-=e[a(o,u)],s--)}}};return o(e,i,n,t,(e,n)=>e*t+n),o(i,a,t,n,(e,n)=>n*t+e),a}function aa(e){let t=new Uint8Array(e.columns*e.rows*4);for(let n=0;n<e.columns*e.rows;n++)t[n*4]=e.known[n]?Math.round(e.closure[n]*255):0,t[n*4+1]=e.known[n]?255:0,t[n*4+3]=255;return t}var oa=4e6,sa=e=>!!e&&typeof e==`object`,ca=e=>typeof e==`number`&&Number.isFinite(e);function la(e){if(e.quality!==`final`)return null;let t=ca(e.samples)&&e.samples>=1?Math.min(256,Math.round(e.samples)):24,n=ca(e.canopyCutoffPx)&&e.canopyCutoffPx>0?e.canopyCutoffPx:4;return{samples:t,stand:ua(e.stand),canopyCutoffPx:n}}function ua(e){if(e==null)return null;if(!sa(e))throw Error(`The final stand is not an object.`);let t=Array.isArray(e.fields)?e.fields.map(String):null;if(!t||![`x`,`y`,`species`,`height`].every(e=>t.includes(e)))throw Error(`The final stand lacks x, y, species or height.`);let n=Array.isArray(e.species)?e.species.map(String):[],r=ca(e.count)?Math.round(e.count):-1;if(r<0||r>4e6)throw Error(`The final stand's count must be 0 to ${oa.toLocaleString(`en`)}.`);let i=e.data,a=i instanceof Float32Array?i:Array.isArray(i)||ArrayBuffer.isView(i)&&`length`in i?Float32Array.from(i):null;if(!a||a.length<r*t.length)throw Error(`The final stand's data is shorter than count × fields.`);let o=ca(e.radiusMeters)&&e.radiusMeters>0?e.radiusMeters:0,s=Array.isArray(e.bearings)&&e.bearings.length===2&&e.bearings.every(ca)?e.bearings:[0,360],c=Array.isArray(e.ids)&&e.ids.length===r&&e.ids.every(e=>typeof e==`string`)?e.ids:void 0;if(e.ids!==void 0&&!c)throw Error(`The final stand ids must align with count.`);return{fields:t,species:n,count:r,data:a,...c?{ids:c}:{},radiusMeters:o,bearings:[s[0],s[1]]}}function da(e,[t,n]){let r=n-t;if(r>=360||r<=-360)return!0;let i=e=>(e%360+360)%360;return i(e-t)<=(r>=0?r:i(r))+1e-9}function fa(e,t,n,r){let i=n-t[0],a=r-t[1];return i*i+a*a>e.radiusMeters*e.radiusMeters?!1:da(Math.atan2(i,a)*180/Math.PI,e.bearings)}function pa(e,t,n,r){let i=[...new Set([...e.fields,...t.fields])],a=[...e.species],o=t.species.map(e=>{let t=a.indexOf(e);return t<0&&(t=a.push(e)-1),t}),s=er(e.fields),c=i.length,l=[];for(let r=0;r<e.count;r++){let i=r*s.stride;fa(t,n,e.data[i+s.x],e.data[i+s.y])||l.push(r)}let u=t.fields.indexOf(`x`),d=t.fields.indexOf(`y`),f=t.fields.indexOf(`height`),p=t.fields.length,m=[];for(let e=0;e<t.count;e++){let n=e*p,r=t.data[n+f];Number.isFinite(t.data[n+u])&&Number.isFinite(t.data[n+d])&&Number.isFinite(r)&&r>0&&m.push(e)}let h=l.length+m.length,g=new Float32Array(h*c);l.forEach((t,n)=>{for(let a=0;a<c;a++){let o=e.fields.indexOf(i[a]);g[n*c+a]=o>=0?e.data[t*s.stride+o]:r(i[a],e.data[t*s.stride+s.x],e.data[t*s.stride+s.y])}});let _=i.map(e=>t.fields.indexOf(e)),v=t.fields.indexOf(`x`),y=t.fields.indexOf(`y`),b=t.fields.indexOf(`species`),x=t.fields.length;return m.forEach((e,n)=>{let a=e*x,u=(l.length+n)*c,d=t.data[a+v],f=t.data[a+y];i.forEach((e,n)=>{if(n===s.species)g[u+n]=o[t.data[a+b]]??0;else{let i=_[n]>=0?t.data[a+_[n]]:NaN;g[u+n]=Number.isFinite(i)?i:r(e,d,f)}})}),{fields:i,species:a,count:h,data:g,ids:[...l.map(t=>e.ids?.[t]??`package-${t}`),...m.map(e=>t.ids?.[e]??`final-${e}`)],fromStand:m.length,kept:l.length}}function ma(e,t,n,r,i,a=.17){let o=er(e.fields),s=[`x`,`y`,`species`,`height`,`crownWidth`,`tone`],c=[],l={radiusMeters:n,bearings:r};for(let n=0;n<e.count;n++){let r=n*o.stride,s=e.data[r+o.x],u=e.data[r+o.y],d=e.data[r+o.height];if(!fa(l,t,s,u))continue;let f=o.crownWidth>=0?e.data[r+o.crownWidth]:d*a;if(!tr(e,n)){c.push(s,u,e.data[r+o.species],d,f,o.tone>=0?e.data[r+o.tone]:.5);continue}let p=Math.max(1,Math.round(Math.PI*(f/2)**2*i/1e4)),m=(Math.imul(Math.round(s*10),2654435761)^Math.imul(Math.round(u*10),2246822507))>>>0,h=()=>(m=Math.imul(m^m>>>15,739982445)+1831565813>>>0,m/4294967296);for(let n=0;n<p;n++){let n=f/2*Math.sqrt(h()),i=h()*Math.PI*2,p=s+n*Math.cos(i),m=u+n*Math.sin(i);if(!fa(l,t,p,m))continue;let g=d*(.75+.5*h());c.push(p,m,e.data[r+o.species],g,g*a*(.85+.3*h()),h())}}return{fields:s,species:[...e.species],count:c.length/s.length,data:Float32Array.from(c),radiusMeters:n,bearings:r}}function ha(e,t,n,r,i=500){if(e.count>0)return e;let a=er(e.fields),o=e.fields.map(e=>e===`tone`?.5:0);return a.x>=0&&(o[a.x]=t),a.y>=0&&(o[a.y]=n),a.z>=0&&(o[a.z]=r-i),a.height>=0&&(o[a.height]=1),a.crownWidth>=0&&(o[a.crownWidth]=.3),{...e,count:1,data:e.data instanceof Float32Array?Float32Array.from(o):o}}var ga=8192,_a=e=>!!e&&typeof e==`object`,va=e=>typeof e==`number`&&Number.isFinite(e),ya=(e,t)=>{if(!Array.isArray(e)||e.length!==3||!e.every(e=>va(e)&&e>=0&&e<=255))throw Error(`The capture's ${t} colour is not [r, g, b] in 0-255.`);return[Math.round(e[0]),Math.round(e[1]),Math.round(e[2])]};function ba(e){if(!_a(e)||e.type!==`pgmaps-capture`)throw Error(`Not a capture request.`);if(typeof e.id!=`string`||!e.id)throw Error(`The capture request has no id.`);let t=e.position;if(!Array.isArray(t)||t.length!==3||!t.every(va))throw Error(`The capture position is not [x, y, z] in metres.`);if(!Array.isArray(e.frames)||!e.frames.length)throw Error(`The capture asks for no frames.`);let n=e.frames.map((e,t)=>{if(!_a(e))throw Error(`Frame ${t+1} is not a frame.`);let{bearingDegrees:n,pitchDegrees:r,horizontalFovDegrees:i,verticalFovDegrees:a,width:o,height:s}=e;if(![n,r,i,a,o,s].every(va))throw Error(`Frame ${t+1} lacks a bearing, pitch, fields or size.`);let c=e=>e;if(!(c(i)>0&&c(i)<179&&c(a)>0&&c(a)<179))throw Error(`Frame ${t+1}'s fields must be between 0 and 179 degrees.`);if(Math.abs(c(r))>=90)throw Error(`Frame ${t+1}'s pitch must be under 90 degrees.`);if(!Number.isInteger(o)||!Number.isInteger(s)||c(o)<1||c(s)<1||c(o)>8192||c(s)>8192)throw Error(`Frame ${t+1}'s size must be whole pixels, 1 to ${ga} a side.`);return{bearingDegrees:c(n),pitchDegrees:c(r),horizontalFovDegrees:c(i),verticalFovDegrees:c(a),width:c(o),height:c(s)}}),r=_a(e.classes)?e.classes:null;if(!r)throw Error(`The capture request has no classes.`);let i=(e,t)=>(Array.isArray(e)?e:[]).map((e,n)=>{if(!_a(e)||!Array.isArray(e.polygons))throw Error(`${t} layer ${n+1} has no polygons.`);return{id:typeof e.id==`string`?e.id:`layer-${n+1}`,rgb:ya(e.rgb,`${t.toLowerCase()} layer ${String(e.id??n+1)}`),polygons:e.polygons}}),a=i(r.layers,`Class`),o=_a(e.zones)?e.zones:null;return{type:`pgmaps-capture`,id:e.id,position:[t[0],t[1],t[2]],frames:n,classes:{terrain:ya(r.terrain,`terrain`),layers:a,vegetation:ya(r.vegetation,`vegetation`),water:ya(r.water,`water`)},...o?{zones:{terrain:ya(o.terrain,`zone terrain`),layers:i(o.layers,`Zone`)}}:{},final:la(e),...e.renderOptions?{renderOptions:zt(e.renderOptions)}:{}}}var xa=Math.PI/180;function Sa(e,t){let n=t.bearingDegrees*xa,r=t.pitchDegrees*xa,i=[e[0],e[2],-e[1]],a=[Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)];return{position:i,forward:a,target:[i[0]+a[0]*100,i[1]+a[1]*100,i[2]+a[2]*100],up:[0,1,0],fov:t.verticalFovDegrees,aspect:Math.tan(t.horizontalFovDegrees*xa/2)/Math.tan(t.verticalFovDegrees*xa/2)}}function Ca(e,t,n,r=4096,i=1){let a=Math.max(1e-6,e.east-e.west),o=Math.max(1e-6,e.north-e.south),s=Math.max(1,Math.min(r,Math.ceil(a/i))),c=Math.max(1,Math.min(r,Math.ceil(o/i))),l=a/s,u=o/c,d=new Uint8Array(s*c*4),f=new Uint32Array(d.buffer),p=e=>new Uint32Array(new Uint8Array([e[0],e[1],e[2],255]).buffer)[0];f.fill(p(t));let m=[],h={},g=[];for(let t of n){let n=0,r=!1,i=p(t.rgb);for(let a of t.polygons){let t=a.filter(e=>Array.isArray(e)&&e.length>=3);if(!t.length)continue;let o=1/0,d=-1/0;for(let n of t)for(let[t,i]of n)(t<e.west||t>e.east||i<e.south||i>e.north)&&(r=!0),i<o&&(o=i),i>d&&(d=i);let p=Math.max(0,Math.ceil((e.north-d)/u-.5)),m=Math.min(c-1,Math.floor((e.north-o)/u-.5));for(let r=p;r<=m;r++){let a=e.north-(r+.5)*u;g.length=0;for(let e of t)for(let t=0,n=e.length-1;t<e.length;n=t++){let[r,i]=e[t],[o,s]=e[n];i>a!=s>a&&g.push(r+(a-i)*(o-r)/(s-i))}g.sort((e,t)=>e-t);for(let t=0;t+1<g.length;t+=2){let a=Math.max(0,Math.ceil((g[t]-e.west)/l-.5)),o=Math.min(s-1,Math.ceil((g[t+1]-e.west)/l-.5)-1);o>=a&&(f.fill(i,r*s+a,r*s+o+1),n+=o-a+1)}}}h[t.id]=n,r&&m.push(t.id)}return{data:d,width:s,height:c,bounds:e,texel:[l,u],cut:m,painted:h}}function wa(e,t,n){return sn({grids:e.map(e=>[e.bounds.west,e.bounds.south,e.bounds.east,e.bounds.north,e.maxSide??4096,e.minTexel??1]),terrain:t,layers:n.map(e=>[e.id,e.rgb,e.polygons])})}var Ta=(e,t,n)=>Math.ceil(e*t/256)*256/n;function Ea(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*r*2**-24:n===31?r?NaN:t*(1/0):t*(1+r/1024)*2**(n-15)}function Da(e,t,n,r,i,a=t){let o=new Float32Array(t*n);for(let s=0;s<n;s++)for(let n=0;n<t;n++){let c=e[s*a+n];o[s*t+n]=c>=1||!(c>=0)?0:r*i/(i-c*(i-r))}return o}function Oa(e,t,n,r,i=t*4){let a=new Uint8ClampedArray(t*n*4);for(let o=0;o<n;o++)for(let n=0;n<t;n++){let s=o*t+n;if(!(r[s]>0))continue;let c=o*i+n*4;for(let t=0;t<3;t++)a[s*4+t]=Math.round(Ea(e[c+t])*255);a[s*4+3]=255}return a}function ka(e,t,n,r,i,a){let o=t*r;for(let t=0;t<n;t++)for(let n=0;n<o;n++)a[t*o+n]=e[t*i+n];return a}function Aa(e,t,n,r,i){let a=t.bearingDegrees*xa,o=t.pitchDegrees*xa,s=[Math.sin(a)*Math.cos(o),Math.cos(a)*Math.cos(o),Math.sin(o)],c=[Math.cos(a),-Math.sin(a),0],l=[-Math.sin(a)*Math.sin(o),-Math.cos(a)*Math.sin(o),Math.cos(o)],u=Math.tan(t.horizontalFovDegrees*xa/2),d=Math.tan(t.verticalFovDegrees*xa/2);for(let a=Math.floor(r/2);a<t.height;a+=r)for(let o=Math.floor(r/2);o<t.width;o+=r){let r=n[a*t.width+o];if(!(r>0))continue;let f=((o+.5)/t.width*2-1)*u,p=(1-(a+.5)/t.height*2)*d;i(e[0]+r*(s[0]+c[0]*f+l[0]*p),e[1]+r*(s[1]+c[1]*f+l[1]*p),e[2]+r*(s[2]+c[2]*f+l[2]*p))}}var ja=e=>`${(e/1e3).toFixed(1)} km`,Ma=(e,t)=>`${t?(100*e/t).toFixed(e&&e<t/1e3?2:1):`0`}%`;function Na(e){let{seen:t}=e,n=[],r=[];t.beyondTrees>0&&(e.treeReachMeters===null?(n.push(`no trees drawn`),r.push(`The package carries no stems: the frames' ground is bare, screening nothing.`)):(n.push(`trees past ${ja(e.treeReachMeters)} not drawn`),r.push(`Trees are drawn only as the package's ${e.stems.toLocaleString(`en-CA`)} stems, the farthest ${Math.round(e.treeReachMeters).toLocaleString(`en-CA`)} m from the eye; ground beyond them (${Ma(t.beyondTrees,t.drawn)} of the frames' drawn pixels) is bare and screens nothing.`))),t.invented>0&&(n.push(`terrain past ${ja(e.realGroundMeters)} invented`),r.push(`Ground past the package's ${e.skylineTerrain?`skyline terrain`:e.farTerrain?`far terrain`:`terrain grid`} (its nearest edge ${ja(e.realGroundMeters)} from the eye) is invented: the edge's heights easing to the grid's mean, painted the terrain class (${Ma(t.invented,t.drawn)} of the drawn pixels).`)),t.filled>0&&(n.push(`terrain gaps filled from neighbours`),r.push(`Posts the package's terrain leaves unknown are filled from their nearest known neighbours (${Ma(t.filled,t.drawn)} of the drawn pixels).`));let i=(e,t)=>{let n=`${e.join(`, `)} cut at the terrain edge`;return n.length<=60?n:`${t} cut at the terrain edge`};return e.cut.length&&(n.push(i(e.cut,`class polygons`)),r.push(`Class polygons past the package's terrain are cut at its edge (${e.cut.join(`, `)}): their ground beyond it is the terrain class.`)),e.zonesCut?.length&&(n.push(i(e.zonesCut,`zone polygons`)),r.push(`Zone polygons past the package's terrain are cut at its edge (${e.zonesCut.join(`, `)}): beyond it, the zone pass's terrain colour.`)),{missing:n,missingDetail:r}}function Pa(e,t,n){let r=Math.floor((t-e.bounds.west)/e.texel[0]),i=Math.floor((e.bounds.north-n)/e.texel[1]);if(!(r>=0&&i>=0&&r<e.width&&i<e.height))return null;let a=(i*e.width+r)*4;return[e.data[a],e.data[a+1],e.data[a+2]]}function Fa(e){let t=Math.floor(e.stems.length/2),n=new Uint8Array(t*3),r=e=>e[0]<<16|e[1]<<8|e[2],i=r(e.terrain),a=new Map;for(let t of e.layers)!a.has(r(t.rgb))&&r(t.rgb)!==i&&a.set(r(t.rgb),t.id);let o={};for(let i=0;i<t;i++){let t=e.stems[i*2],s=e.stems[i*2+1],c=null;for(let n of e.rasters)if(c=Pa(n,t,s))break;let l=c&&a.has(r(c))&&!e.onWater?.(t,s),u=l?c:e.vegetation;n.set(u,i*3);let d=l?a.get(r(c)):`vegetation`;o[d]=(o[d]??0)+1}return{rgb:n,counts:o}}function Ia(e){let t=e.filter(e=>!!e?.stand).sort((e,t)=>e.spacing-t.spacing);return(e,n)=>{for(let r of t){let t=(e-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(t<0||i<0||t>r.columns-1||i>r.rows-1)continue;let a=r.stand.records[r.stand.cells[Math.round(i)*r.columns+Math.round(t)]];if(a&&Number.isFinite(a.heightMeters)&&a.heightMeters>0)return a}return null}}var La=128,Ra=La/2,za=(e,t)=>`${e}/${t}`;function Ba(e=0){let t=new Uint8Array(16384),n=new S(t,La,La,Ce);return n.needsUpdate=!0,{covers(t,r){let i=W(t,r).div((e||256)*La).add(.5);return i.x.greaterThanEqual(0).and(i.x.lessThan(1)).and(i.y.greaterThanEqual(0)).and(i.y.lessThan(1)).and(K(n,i).level(V(0)).r.greaterThan(.5))},set(e){t.fill(0);for(let{x:n,y:r}of e)n>=-64&&n<Ra&&r>=-64&&r<Ra&&(t[(r+Ra)*La+n+Ra]=255);n.needsUpdate=!0},dispose:()=>n.dispose()}}var Va=1e5,Ha=[.16,.28,.47,.65];function Ua(e,t,n,r,i){let{fields:a,data:o,count:s}=t,[c,l,u,d,f,p]=[`x`,`y`,`species`,`height`,`crownWidth`,`tone`].map(e=>a.indexOf(e)),m=new Float32Array(s*4),h=new Float32Array(s*4),g=0;for(let e=0;e<s;e++){let s=e*a.length,_=o[s+c],v=o[s+l],y=o[s+d],b=r(_,v);if(!(y>0)||!Number.isFinite(b)||i(_,v))continue;let x=o[s+f]/y,S=n.get(t.species[o[s+u]]);if(!S?.length)continue;let C=S[0];for(let e of S)Math.abs(e.ratio-x)<Math.abs(C.ratio-x)&&(C=e);let w=Math.sin(_*12.9898+v*78.233)*43758.5453%1*Math.PI*2;m.set([_,b,-v,y/20],g),h.set([Math.cos(w),Math.sin(w),C.type,o[s+p]??.5],g),g+=4}return{...e,a:m.subarray(0,g),b:h.subarray(0,g)}}var Wa=new URLSearchParams(location.search),Ga=Wa.get(`farforest`)!==`0`,Ka=Number(Wa.get(`cutoffpx`)??4),qa=15e3,Ja=600;function Ya(e,t){e.chroma.value=ur[t].chroma,e.tint.value.set(...ur[t].tint)}function Xa(e){if(!Ga)return null;let t=t=>e.species?.[t]?.crownRatio,n=e.trees,r=e.farTerrain??e.terrain,i=nr(n,{extent:{west:r.west,south:r.south,east:r.west+(r.columns-1)*r.spacing,north:r.south+(r.rows-1)*r.spacing},eye:[e.camera.position[0],e.camera.position[1]],speciesRatio:t,notCommon:e=>e===Fr});if(!i)return null;let a=e.trees.fields.length,o=[];for(let r=0;r<e.trees.count;r++)tr(n,r,t)||o.push(r);let s=Array(o.length*a);o.forEach((t,n)=>{for(let r=0;r<a;r++)s[n*a+r]=e.trees.data[t*a+r]});let c=e.trees.species.map((e,n)=>({species:n,ratio:Math.min($n,t(e)??.17)}));return{cells:i,trees:{...e.trees,count:o.length,data:s,...e.trees.ids?{ids:o.map(t=>e.trees.ids[t])}:{}},extra:c,speciesRatio:t}}async function Za(e){let t=performance.now(),{scene:n,plan:r,terrain:i}=e,a=r.cells,o=Er(e.snow,e.grade);n.liveTreeTiles&&(o.detail=Ba(n.liveTreeTiles.size));let s=(e,t)=>i.heightAt(e,-t),c=fi(n),l=dr([na(n.terrain),na(n.farTerrain),na(n.skylineTerrain)]),u=Qr(c)?Wr(l,ti(c)):l,d=[n.camera.position[0],n.camera.position[1]],f=c.length?mi(c,li):void 0,p=c.length?mi(c,ui):void 0,m=Ia([n.terrain,n.farTerrain,n.skylineTerrain]),h=ar(a,s,u,{eye:n.liveTreeTiles?[0,0]:d,maxReach:n.liveTreeTiles?1/0:qa,fill:!!n.liveTreeTiles,keepAt:f,standAt:m}),g=n.trees.species.indexOf(Fr);if(g>=0&&Qr(c)){let e=ti(c);for(let t=0;t<h.count;t++)(e(h.a[t*4],h.a[t*4+1])??0)>.5&&(h.b[t*4+3]=g)}let _=new Set;for(let e=0;e<h.count;e++)_.add(h.b[e*4+3]);let v=new Map;for(let e=0;e<h.count;e++)v.set(h.b[e*4+3],(v.get(h.b[e*4+3])??0)+1);let y=g,b=[..._].sort((e,t)=>e-t).flatMap(t=>{let i=e.extraTypes.get(t);if(!i?.length)return[];let a=Array.from({length:12},()=>i).flat();for(let[r,i]of v){let o=e.extraTypes.get(r);if(!n.terrain.stand&&!n.farTerrain?.stand&&!n.skylineTerrain?.stand&&r!==t&&t!==y&&r!==y&&o?.length)for(let e=0;e<Math.round(8*i/h.count);e++)a.push(...o)}let o=n.trees.species[t]??``,s=t===y?Lr:Math.min($n,r.speciesRatio(o)??.17);return[{species:t,types:a,crownWidth:Math.max(2.5,s*22)}]}),x=await wr(e.renderer,e.atlas,e.types,b,n.trees.species.length),S=jr(h,x,o,e.receivedShadow()),C=e=>x.meanAlbedo[e]??lr[n.trees.species[e]??``]??[.045,.07,.045],w=i.ground.outer,T=fr(w,u,a,C,{cell:90,maxSide:1024,keepAt:p,standAt:m}),E=z(re(e.drape.colour.sub(e.drape.rest)).lessThan(.001),e.drape.vegetation,e.drape.colour),D=qi(i.mesh.geometry,T,o,e.receivedShadow(),E,e.cover,e.viewYear);D.gain.value=Number(Wa.get(`canopygain`)??1);let O=new Je;O.name=`far-forest`,O.add(S.mesh,D.mesh),S.mesh.visible=Wa.get(`patches`)!==`0`,D.mesh.visible=Wa.get(`canopy`)!==`0`,D.mesh.renderOrder=1;let k=n.farTerrain??n.terrain,A=a.medianHeight||22,j=4e3;return{group:O,u:o,patches:h,patchMesh:S,canopy:D,update(e,t,n=Ka){let r=e.position.x,i=-e.position.z,a=Math.hypot(r-d[0],i-d[1]),s=Math.min(r-k.west,k.west+(k.columns-1)*k.spacing-r,i-k.south,k.south+(k.rows-1)*k.spacing-i);return j=Ht(Math.max(Ja,sr(n,cr(t,e.fov),A)),qa,a,s),o.cutoff.value=j,j},setLook(t){Ya(e.grade,t)},setClasses(e){if(!e){S.setClasses(null);return}let t=new Float32Array(h.count*2);for(let e=0;e<h.count;e++)t[e*2]=h.a[e*4],t[e*2+1]=h.a[e*4+1];let n=Fa({stems:t,rasters:e.rasters,terrain:e.terrain,vegetation:e.vegetation,layers:e.layers,onWater:e.onWater});S.setClasses(n.rgb)},hide(e){if(!e){o.hide.value.set(0,0,0,0);return}o.hide.value.set(e.eye[0],e.eye[1],e.radius,0);let t=e.bearings[1]-e.bearings[0];o.hideSpan.value.set(e.bearings[0],Math.abs(t)>=360?360:(t%360+360)%360)},cutoff:()=>j,stats:{patches:h.count,bakeMs:Math.round(performance.now()-t)},dispose(){o.detail?.dispose(),x.dispose(),D.dispose(),S.mesh.traverse(e=>{e instanceof Me&&e.geometry.dispose()})}}}var Qa=[250,700,1600,3500,8e3,16e3],$a=9e3,eo=300,to=e=>({west:e.west,south:e.south,east:e.west+(e.columns-1)*e.spacing,north:e.south+(e.rows-1)*e.spacing});function no(e,t){let{columns:n,rows:r,west:i,south:a,spacing:o}=e,s=new Float64Array(n*r),c=new Uint8Array(n*r),l=new Uint8Array(n*r),u=0,d=0;for(let f=0;f<n*r;f++){let r=e.heights[f];if(typeof r==`number`&&Number.isFinite(r))s[f]=r,c[f]=l[f]=1,u+=r,d++;else if(t){let e=t(i+f%n*o,a+Math.floor(f/n)*o);Number.isFinite(e)&&(s[f]=e,l[f]=1)}}let f=d?u/d:0,p=(e,t,n)=>{for(let r=0;r<t;r++){let t=NaN;for(let i=0;i<n;i++)l[e(r,i)]&&(t=s[e(r,i)]);for(let i=n-1;i>=0;i--){let n=e(r,i);l[n]?t=s[n]:Number.isFinite(t)&&(s[n]=t,l[n]=1)}}};p((e,t)=>e*n+t,r,n),p((e,t)=>t*n+e,n,r);for(let e=0;e<n*r;e++)l[e]||(s[e]=f);return{grid:e,bounds:to(e),h:s,known:c,mean:f}}function ro(e,t,n){let{west:r,south:i,spacing:a,columns:o,rows:s}=e.grid,c=(t-r)/a,l=(n-i)/a,u=Math.min(o-1.0001,Math.max(0,c)),d=Math.min(s-1.0001,Math.max(0,l)),f=Math.floor(u),p=Math.floor(d),m=u-f,h=d-p,g=(t,n)=>e.h[Math.min(s-1,n)*o+Math.min(o-1,t)];return{v:g(f,p)*(1-m)*(1-h)+g(f+1,p)*m*(1-h)+g(f,p+1)*(1-m)*h+g(f+1,p+1)*m*h,out:Math.hypot(Math.max(0,Math.abs(c-u)-1e-4),Math.max(0,Math.abs(l-d)-1e-4))*a,cx:r+u*a,cy:i+d*a}}function io(e,t,n){let{west:r,south:i,spacing:a,columns:o,rows:s}=e.grid,c=Math.round((t-r)/a),l=Math.round((n-i)/a);return c>=0&&l>=0&&c<o&&l<s&&e.known[l*o+c]===1}var ao=(e,t,n,r=0)=>t>=e.west-r&&t<=e.east+r&&n>=e.south-r&&n<=e.north+r;function oo(e,t,n){let r=to(e),i=(t,n)=>{let r=Math.round((t-e.west)/e.spacing),i=Math.round((n-e.south)/e.spacing);if(r<0||i<0||r>=e.columns||i>=e.rows)return NaN;let a=e.heights[i*e.columns+r];return typeof a==`number`?a:NaN},a=e=>e&&e.columns>1&&e.rows>1&&e.heights?.length===e.columns*e.rows?e:null,o=a(t),s=a(n),c=o?no(o,(e,t)=>ao(r,e,t)?i(e,t):NaN):null,l=no(e,c?(e,t)=>io(c,e,t)?ro(c,e,t).v:NaN:void 0),u=s?no(s):null,d=(e,t)=>({west:Math.min(e.west,t.west),south:Math.min(e.south,t.south),east:Math.max(e.east,t.east),north:Math.max(e.north,t.north)}),f=c?d(c.bounds,l.bounds):l.bounds,p=u?d(u.bounds,f):f,m=c?Math.max(eo,3*c.grid.spacing):0,h=u?Math.max(eo,3*u.grid.spacing):0,g=l.mean,_=(e,t)=>{let n=ro(l,e,t);if(n.out===0||!c)return n;let r=ro(c,e,t),i=ro(c,n.cx,n.cy).v;return{v:r.v+(n.v-i)*Math.max(0,1-n.out/m),out:r.out,cx:r.cx,cy:r.cy}},v=(e,t)=>{let n=_(e,t);if(n.out===0)return n.v;let r=n.v,i=n.out;if(u){let a=ro(u,e,t),o=ro(u,n.cx,n.cy).v;r=a.v+(_(n.cx,n.cy).v-o)*Math.max(0,1-n.out/h),i=a.out}return i>0?r+(g-r)*Math.min(1,i/$a):r},y=(e,t)=>ao(l.bounds,e,t)?io(l,e,t)?`terrain`:c&&io(c,e,t)?`farTerrain`:`filled`:c&&ao(c.bounds,e,t)?io(c,e,t)?`farTerrain`:`filled`:u&&ao(u.bounds,e,t)?io(u,e,t)?`skylineTerrain`:`filled`:`invented`,b=(e,t,n,r)=>{let i=Array.from({length:e.count},(t,n)=>e.start+n*e.spacing);for(let e of t){let t=i[0],n=i[i.length-1],r=[],a=[];for(let i=0;i<e.count;i++){let o=e.start+i*e.spacing;o<t-e.spacing*.25?r.push(o):o>n+e.spacing*.25&&a.push(o)}i=[...r,...i,...a]}return[...Qa.slice().reverse().map(e=>n-e),...i,...Qa.map(e=>r+e)]},x=[c,u].filter(e=>!!e).map(e=>e.grid),S=b({start:e.west,spacing:e.spacing,count:e.columns},x.map(e=>({start:e.west,spacing:e.spacing,count:e.columns})),p.west,p.east),C=b({start:e.south,spacing:e.spacing,count:e.rows},x.map(e=>({start:e.south,spacing:e.spacing,count:e.rows})),p.south,p.north),w=0;if(c)for(let e=0;e<c.known.length;e++)c.known[e]||w++;return{near:l,far:c,skyline:u,outer:p,heightAt:v,sourceAt:y,xs:S,ys:C,farUnknown:w}}Qa[Qa.length-1];function so(e){let t=oo(e.terrain,e.farTerrain,e.skylineTerrain),{west:n,south:r,spacing:i,columns:a,rows:o}=e.terrain,s=t.near.h,c=(e,t)=>s[t*a+e],l=t.heightAt,u=(e.water??[]).filter(e=>Array.isArray(e?.rings)&&e.rings[0]?.length>=3),d=u.map(e=>e.elevationMeters??Math.min(...e.rings[0].map(([e,t])=>l(e,t))));u.forEach((e,t)=>{let[l,...u]=e.rings,f=l.map(e=>e[0]),p=l.map(e=>e[1]),m=Math.max(0,Math.floor((Math.min(...f)-n)/i)),h=Math.min(a-1,Math.ceil((Math.max(...f)-n)/i)),g=Math.max(0,Math.floor((Math.min(...p)-r)/i)),_=Math.min(o-1,Math.ceil((Math.max(...p)-r)/i));for(let e=g;e<=_;e++)for(let o=m;o<=h;o++){let f=n+o*i,p=r+e*i;co(f,p,l)&&!u.some(e=>co(f,p,e))&&(s[e*a+o]=Math.min(c(o,e),d[t]-2))}});let{xs:f,ys:p}=t,m=f.length,h=p.length,g=new Float32Array(m*h*3);for(let e=0;e<h;e++)for(let t=0;t<m;t++)g.set([f[t],l(f[t],p[e]),-p[e]],(e*m+t)*3);let _=new Uint32Array((m-1)*(h-1)*6),v=0;for(let e=0;e<h-1;e++)for(let t=0;t<m-1;t++){let n=e*m+t,r=n+1,i=n+m,a=i+1;_.set([n,r,i,r,a,i],v),v+=6}let y=new Pe;y.setAttribute(`position`,new k(g,3)),y.setIndex(new k(_,1)),y.computeVertexNormals(),y.computeBoundingSphere();let b=new Me(y);return b.receiveShadow=!0,b.frustumCulled=!1,{mesh:b,heightAt:(e,t)=>l(e,-t),bounds:t.near.bounds,farBounds:t.far?.bounds??null,skylineBounds:t.skyline?.bounds??null,ground:t,waterLevels:d}}function co(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function lo(e,t,n=null,r=2025.5){let[i,a]=e.camera?.position??[0,0],{fields:o,data:s,count:c}=e.trees,l=o.length,u=o.indexOf(`x`),d=o.indexOf(`y`),f=o.indexOf(`crownWidth`),p=o.indexOf(`height`),m=[];for(let t of e.openings??[])m.push(...t.rings);for(let t of e.roadScars??[])m.push(t.ring);let h=(e,t)=>Math.hypot(e-i,t-a)<=900,g=()=>({x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),_=g(),v=g(),y=(e,t,n,r=0)=>{e.x0=Math.min(e.x0,t-r),e.x1=Math.max(e.x1,t+r),e.y0=Math.min(e.y0,n-r),e.y1=Math.max(e.y1,n+r)};for(let e=0;e<c;e++){let t=s[e*l+u],n=s[e*l+d];y(v,t,n,20),h(t,n)&&y(_,t,n,20)}for(let e of m)for(let[t,n]of e)y(v,t,n,10),h(t,n)&&y(_,t,n,10);Number.isFinite(_.x0)||y(_,i,a,100);let b=e=>{let t=e*l,n=f>=0?s[t+f]:p>=0?s[t+p]*.25:4;return Math.max(.8,n*.55)},x=(e,t)=>{e.beginPath();for(let n of t)n.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n));e.fill(`evenodd`)},C=(e,t,n,r,i)=>{let a=Math.max(e.x0,t.west),o=Math.min(e.x1,t.east),s=Math.max(e.y0,t.south),c=Math.min(e.y1,t.north),l=Math.max(o-a,c-s,50),u=Math.min(2048,Math.max(64,Math.ceil(l/n))),d=l/u,f=e=>{let t=new OffscreenCanvas(u,u),n=t.getContext(`2d`);n.setTransform(1/d,0,0,-1/d,-a/d,(s+l)/d),n.fillStyle=`#fff`,e(n);let r=new OffscreenCanvas(u,u).getContext(`2d`,{willReadFrequently:!0});return r.filter=`blur(${Math.max(.6,1/d).toFixed(2)}px)`,r.drawImage(t,0,0),r.getImageData(0,0,u,u).data},p=e=>{let t=new Uint8Array(u*u*4);e.forEach((e,n)=>{let r=f(e);for(let e=0;e<u*u;e++)t[e*4+n]=r[e*4]});let n=new S(t,u,u);return n.magFilter=U,n.minFilter=et,n.generateMipmaps=!0,n.wrapS=n.wrapT=Ne,n.needsUpdate=!0,n};return{texture:p(r),cuts:p(i),west:a,north:s+l,side:l}},w=t=>n=>(e.openings??[]).forEach(e=>{let r=Math.round(Math.min(1,Math.max(0,t(e)))*255);n.fillStyle=`rgb(${r},${r},${r})`,x(n,e.rings)}),T=[w(e=>$i(Zi(e))),w(Qi)],E=e=>t=>{for(let n=0;n<c;n++){let r=s[n*l+u],i=s[n*l+d];e(r,i)&&(t.beginPath(),t.arc(r,i,b(n),0,Math.PI*2),t.fill())}},D=C(_,t,.5,[E((e,t)=>e>=_.x0-20&&e<=_.x1+20&&t>=_.y0-20&&t<=_.y1+20),t=>(e.openings??[]).forEach(e=>x(t,e.rings)),t=>(e.roadScars??[]).filter(e=>e.kind===`cut`).forEach(e=>x(t,[e.ring])),t=>(e.roadScars??[]).filter(e=>e.kind!==`cut`).forEach(e=>x(t,[e.ring]))],T),O=v.x0<_.x0-200||v.x1>_.x1+200||v.y0<_.y0-200||v.y1>_.y1+200,k=n??t,A=O?C(v,{west:Math.min(k.west,t.west),south:Math.min(k.south,t.south),east:Math.max(k.east,t.east),north:Math.max(k.north,t.north)},2,[E(()=>!0),t=>(e.openings??[]).forEach(e=>x(t,e.rings))],T):null,j=di(e.skylineTerrain),M=na(e.terrain),N=na(e.farTerrain),ee=na(e.skylineTerrain),P=A??D,te=!M&&!N&&!ee?ra(e,{west:P.west,south:P.north-P.side,east:P.west+P.side,north:P.north},Math.max(10,P.side/2048)):null;return{...D,far:A,canopy:{near:uo(M),far:uo(N),skyline:uo(ee),stems:uo(te)},cover:Ti(fi(e),j,n??t,Yr(r))}}function uo(e){if(!e)return null;let t=new S(aa(e),e.columns,e.rows);return t.magFilter=U,t.minFilter=et,t.generateMipmaps=!0,t.wrapS=t.wrapT=Ne,t.needsUpdate=!0,{texture:t,west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows}}var fo=1024,po=5,mo=5/kt.pine,ho={depth:4/100,tile:po,fade:40},go=120,_o=.55,vo=null;function yo(){let e=e=>new Promise((t,n)=>{let r=new Worker(new URL(new URL(`floor-worker-J-wgGYZA.js`,import.meta.url).href,``+import.meta.url),{type:`module`});r.onmessage=e=>(r.terminate(),t(e.data.out)),r.onerror=e=>(r.terminate(),n(Error(`floor worker: ${e.message}`))),r.postMessage({leaf:e,size:fo})});return vo??=Promise.all([e(null),e(St.indexOf(`pine`))]).then(([e,t])=>({soil:e,needles:t})),vo}var bo=(e,t)=>{let n=new S(new Uint8Array(e.buffer.slice(0)),fo,fo);return n.wrapS=n.wrapT=Re,n.magFilter=U,n.minFilter=et,n.generateMipmaps=!0,n.anisotropy=8,t&&(n.colorSpace=ke),n.needsUpdate=!0,n};async function xo(e){let n=await yo(),r={map:bo(n.soil.albedo,!0),normal:bo(n.soil.normal,!1),height:bo(n.soil.rough,!1),needles:bo(n.needles,!1)},{masks:i,snow:a}=e,o=new _e({roughness:.95,metalness:0}),s=L.xz,l=W(D(s.mul(.31)),D(s.mul(.31).add(17))).mul(1.4),u=W(s.x.add(l.x).sub(i.west).div(i.side),s.y.add(l.y).add(i.north).div(i.side)),f=z(u.x.greaterThan(0).and(u.x.lessThan(1)).and(u.y.greaterThan(0)).and(u.y.lessThan(1)),V(1),V(0)),m=K(i.texture,u),h=K(i.texture,u).level(V(4)).r,y=m.r.mul(f),b=P(.08,.5,h).mul(f),x=m.g.mul(f),S=m.b.mul(f),C=m.a.mul(f),w=i.far,T=w?W(s.x.sub(w.west).div(w.side),s.y.add(w.north).div(w.side)):null,E=w&&T?z(T.x.greaterThan(0).and(T.x.lessThan(1)).and(T.y.greaterThan(0)).and(T.y.lessThan(1)),V(1),V(0)).mul(V(1).sub(f)):V(0),k=w&&T?K(w.texture,T):null,j=k?k.g.mul(E):V(0),M=K(i.cuts,u),N=w&&T?K(w.cuts,T):null,ee=x.add(j),te=M.r.mul(f).add(N?N.r.mul(E):V(0)),F=z(ee.greaterThan(.004),A(te.div(c(ee,1/255)),1).mul(40),V(1)).toVar(),ne=W(s.x.add(D(s.mul(.02).add(7)).mul(18)),s.y.negate().add(D(s.mul(.02).add(13)).mul(18))),I=V(_o);for(let e of[i.canopy.stems,i.canopy.skyline,i.canopy.far,i.canopy.near]){if(!e)continue;let t=W(ne.x.sub(e.west).div(e.spacing).add(.5).div(e.columns),ne.y.sub(e.south).div(e.spacing).add(.5).div(e.rows)),n=z(t.x.greaterThan(0).and(t.x.lessThan(1)).and(t.y.greaterThan(0)).and(t.y.lessThan(1)),V(1),V(0)),r=K(e.texture,t),i=P(.3,.9,r.g).mul(n);I=G(I,A(r.r.div(c(r.g,1/255)),1),i)}let ie=i.cover?Di(i.cover,ne.add(W(D(s.mul(.09).add(3)),D(s.mul(.09).add(5))).mul(5))).toVar():Le(0,0,0,0),ae=ie.x,oe=ie.y,R=ie.z,se=ie.w,ce=i.cover?.burn?Oi(i.cover,ne.add(W(D(s.mul(.09).add(3)),D(s.mul(.09).add(5))).mul(5)),e.coverGrade.viewYear):null,le=ce?ce.share.toVar():V(0),ue=ce?ce.age.toVar():V(0),de=ce?ce.rocky.toVar():V(0),B=i.cover?.sea?ki(i.cover,W(s.x,s.y.negate())).toVar():V(0),fe=Z(V(1).sub(se.mul(1-ui[si.rock])).sub(R.mul(1-ui[si.herb])).sub(oe.mul(1-ui[si.shrub])).sub(ae.mul(1-ui[si.sparse])).sub(le),0,1),pe=V(1).sub(g(V(1).sub(Z(I.mul(fe),0,1)),ta)).mul(V(1).sub(j)).toVar(),me=P(.55,.93,_.y),he=D(s.mul(.07)).mul(.5).add(.5),ve=D(s.mul(.45).add(3)).mul(.5).add(.5),ye=D(s.mul(1.7).add(9)).mul(.5).add(.5),be=Z(a.mul(me.mul(.8).add(.25).mul(G(V(1),V(.5),y)).add(x.mul(.3)).sub(ve.mul(.25)).add(.12)),0,1).toVar(),xe=W(0).toVar();o.colorNode=p(()=>{let n=L.sub(Y).length().toVar(),a=s.div(po).toVar(),o={x:a.dFdx().toVar(),y:a.dFdy().toVar()},l=V(1).sub(P(go*.6,go,n)).toVar(),u=Z(G(V(.25),V(.95),b).mul(V(1).sub(S.add(C))).add(x.mul(-.1)),0,1).toVar(),p=(e,n,i)=>K(r.needles,e.mul(mo)).level(d(c(t(re(n).mul(re(i))).mul(mo*fo),1))),m=e=>z(e.r.greaterThan(.003).and(e.a.sub(.1).div(.9).lessThan(u)),V(1),V(0)),h=yt(r.height,a,o.x,o.y,ho,(e,t,n,i)=>{let a=p(t,n,i);return c(K(r.height,t).grad(n,i).r,a.r.mul(m(a)))},l.mul(V(1).sub(be))),y=K(r.map,h).grad(o.x,o.y).rgb.mul(2),w=y.mul(V(.5).div(y.add(.25)).min(1.2)),T=K(r.height,h).grad(o.x,o.y).r,E=K(r.normal,h).grad(o.x,o.y).xyz.mul(2).sub(1),O=p(h,o.x,o.y),k=G(m(O).mul(z(O.r.greaterThan(T),V(1),V(0))),u.mul(.85),V(1).sub(l)),A=G(O.a,V(.6),V(1).sub(l)),M=J(.22,.125,.07).mul(G(V(.55),V(1.1),A)).mul(H(A.mul(37.1)).mul(.3).add(.85)),N=G(w,M,k).toVar(),ee=P(.5,.72,he.mul(.7).add(ve.mul(.3))).mul(.55).mul(V(1).sub(k.mul(.7)));N.assign(G(N,J(.05,.095,.03).mul(ye.mul(.3).add(.85)),ee));let te=G(J(.11,.14,.05),J(.19,.2,.09),he).mul(ye.mul(.3).add(.85)),ne=G(w,te,P(.3,.7,ve.mul(.6).add(.4)).mul(.75)),I=G(ne,N,b).toVar(),ie=w.mul(J(1.08,1,.92)),fe=J(.2,.18,.1).mul(ye.mul(.4).add(.75)),me=J(.3,.24,.17).mul(ye.mul(.25).add(.85)),ge=D(s.mul(6.3)).mul(.5).add(.5),_e=G(G(ie,fe,P(.35,.75,ve.mul(.6).add(ge.mul(.4))).mul(.6)),me,P(.66,.82,he).mul(.45)),Se=t(re(s.dFdx()).mul(re(s.dFdy()))).max(.01).toVar(),U=(e,t)=>D(s.mul(e).add(t)).mul(V(1).sub(P(.2,.45,Se.mul(e)))),Ce=(e,t)=>Z(e.add(t.mul(V(1).sub(v(e.mul(2).sub(1)).mul(.6)))),0,1),we=U(.55,21),Te=U(.14,33),Ee=U(.055,37),De=D(s.mul(.03).add(41)),Oe=J(.17,.12,.078).mul(we.mul(.12).add(1)),ke=J(.175,.152,.122).mul(we.mul(.18).add(.95)),Ae=G(Oe,ke,Ce(V(.45),Te.mul(.6).add(Ee.mul(.6)).add(we.mul(.3)))).mul(Ee.mul(.12).add(Te.mul(.08)).add(De.mul(.05)).add(1)).toVar();Ae.assign(G(_e,Ae,P(go*.5,go*1.4,n)));let je=Ji,Me=P(je.shrubStart,je.shrubFull,F).mul(Yi).add(P(je.shrubFull,je.greenFull,F).mul(1-Yi)).mul(1-Xi).add(Xi),Ne=G(J(.045,.072,.03),J(.07,.095,.04),P(-.3,.5,Ee)).mul(we.mul(.2).add(Te.mul(.12)).add(1)),Pe=G(Ae,Ne,Ce(Me,Te.mul(.6).add(Ee.mul(.5)).add(De.mul(.15)))),Fe=J(.05,.082,.037).mul(U(.3,51).mul(.3).add(U(.07,53).mul(.25)).add(Ee.mul(.1)).add(1)),Ie=G(Pe,Fe,P(je.standStart,je.standFull,F)).toVar(),{q:Le,foot:Re,dist:ze}=Pi(),Be=zi(L,Re,ze,{px:1,minCell:.3,offset:131}).mul(.8).add(zi(L,Re,ze,{px:2.6,minCell:1.2,offset:137}).mul(.3)).toVar(),Ve=e=>J(e[0],e[1],e[2]),He=Te.mul(.5).add(Ee.mul(.5)).add(De.mul(.3)),q=G(G(Ve(ea.base),Ve(ea.dark),P(.35,.9,Be.negate()).mul(.65)),Ve(ea.light),P(.3,.85,Be).mul(.7)).mul(He.mul(.07).add(1)),Ue=e.coverGrade.via.mul(V(1).sub(P(ea.maxAge,ea.maxAge+ea.fade,F)));Ie.assign(G(Ie,q,Ue)),I.assign(G(I,G(Ie,M,k.mul(.6).mul(l)),x));let We=V(1).sub(P(.6,.8,_.y)).toVar(),Ge=U(.022,101),Ke=U(.09,103),qe=U(.35,107),Je=U(1.4,109),Ye=G(J(.4,.36,.27),J(.5,.455,.34),P(-.5,.6,Ge.mul(.6).add(Ke.mul(.4)))),Xe=V(1).sub(P(.2,.45,Se.mul(.1))),Ze=D(J(s.x.mul(.1),L.y.mul(.012),s.y.mul(.1)).add(31)).mul(Xe),X=P(.72,.95,V(1).sub(v(U(.03,113)))),Qe=Z(X.mul(.3).add(Ze.mul(.5).add(.5).mul(We).mul(.3)),0,.6),$e=Ce(V(.12).mul(V(1).sub(We.mul(.5))),qe.mul(.5).add(Je.mul(.4)).sub(.25)),et=J(.48,.44,.34).mul(Je.mul(.12).add(qe.mul(.08)).add(1)),tt=Ye.mul(Ke.mul(.08).add(qe.mul(.1)).add(Je.mul(.08)).add(1)).mul(V(1).sub(Qe)).mul(G(V(1),V(.86),We)),nt=G(G(et,tt,P(.15,.6,We)),J(.05,.065,.035),$e),rt=G(J(.15,.18,.055),J(.24,.21,.11),P(-.35,.5,Ge.mul(.4).add(Ke.mul(.5)).add(qe.mul(.3)))).mul(qe.mul(.1).add(Je.mul(.1)).add(1)),it=P(.35,.75,qe.mul(.6).add(Je.mul(.4)).mul(.5).add(.5)),Q=G(G(J(.05,.062,.03),J(.075,.088,.042),P(-.4,.5,Ke)).mul(G(V(1),V(.6),it.mul(.6))),rt.mul(.8),P(.45,.8,Ge.mul(.5).add(Ke.mul(.5))).mul(.25)),at=G(rt.mul(J(1.05,1,.95)),Ye.mul(.85),P(.2,.7,Ke.mul(.5).add(.5)).mul(.3)),ot=Z(se.add(R).add(oe),0,1).toVar(),st=Mi(nt.mul(se).add(rt.mul(R)).add(Q.mul(oe)).div(c(ot,.001)),e.coverGrade).toVar(),ct=Mi(at,e.coverGrade),lt=V(1).sub(x);I.assign(G(I,ct,ae.mul(V(1).sub(b.mul(.7))).mul(.85).mul(lt))),I.assign(G(I,st,se.add(R.add(oe).mul(V(1).sub(b.mul(.6)))).min(1).mul(lt)));let ut=Vr,dt=zr,ft=e=>J(e[0],e[1],e[2]),pt=G(ft(ut.ash),ft(ut.ashGrey),P(.1,.7,Ke.mul(.5).add(qe.mul(.5)).mul(.5).add(.5)).mul(.6)),mt=G(ft(ut.herb),ft(ut.herbDry),P(-.3,.6,Ge.mul(.5).add(Ke.mul(.4)).add(qe.mul(.2)))).mul(qe.mul(.1).add(Je.mul(.1)).add(1)),ht=Ce(P(dt.shrubStart,dt.shrubFull,ue),Ke.mul(.5).add(qe.mul(.4)).add(Ge.mul(.3))),gt=Mi(G(G(G(pt,mt,P(0,dt.herbFull,ue)),ft(ut.shrub).mul(qe.mul(.15).add(1)),ht),Fe,P(dt.regenStart,dt.regenFull,ue)),e.coverGrade).toVar();I.assign(G(I,gt,le.mul(lt)));let _t=Mi(nt.mul(.85),e.coverGrade);I.assign(G(I,_t,de.mul(lt).mul(V(1).sub(b.mul(.45)))));let vt=J(.4,.39,.36).mul(ye.mul(.3).add(.8)),bt=G(J(.44,.33,.21).mul(ve.mul(.25).add(.85)),vt,P(.4,.7,D(s.mul(.9)).mul(.5).add(.5))),xt=G(J(.38,.35,.3),w.mul(1.4),.35).mul(ye.mul(.2).add(.9));I.assign(G(I,bt,S)),I.assign(G(I,xt,C.mul(V(1).sub(S))));let St=Ii(Le,Re,ze,{px:1.1,stretch:5,minCell:4,offset:61}),Ct=Ii(Le,Re,ze,{px:3,stretch:4,minCell:10,offset:71}),wt=U(.055,75),Tt=D(s.mul(.012).add(81)),Et=D(s.mul(.0035).add(91)),Dt=Ce(pe,St.mul(.7).add(Ct.mul(.35)).add(wt.mul(.2))),Ot=G(J(.05,.08,.04),J(.08,.105,.05),P(.1,.8,Et).mul(.5)).mul(Tt.mul(.08).add(1)).mul(Ct.mul(.12).add(wt.mul(.06)).add(1)),kt=G(ne.mul(.75),J(.14,.13,.105).mul(Ee.mul(.15).add(De.mul(.1)).add(1)),.55),At=G(G(kt,ne.mul(.35),P(0,.6,pe)),ct,ae),jt=Ii(Le,Re,ze,{px:1,stretch:6,minCell:2,offset:151}).mul(.6).add(Ii(Le,Re,ze,{px:2.5,stretch:5,minCell:6,offset:157}).mul(.4)).mul(P(800,2500,n)).mul(.14).add(1).toVar(),Mt=st.mul(G(jt,V(1),Z(se.div(c(ot,.001)),0,1))),Nt=G(G(G(At.mul(jt),_t.mul(.85),de),Ot,Dt),Mt,ot).toVar();if(ce){let t=P(.05,.5,Ii(Le,Re,ze,{px:1,stretch:7,minCell:3,offset:141}).negate());Nt.assign(G(Nt,G(gt.mul(.9),Mi(ft(ut.snag),e.coverGrade),t.mul(.5)),le))}if(I.assign(G(G(Nt,Ie,j),I,f)),i.cover?.sea){let t=V(1).sub(Z(Y.sub(L).normalize().y,0,1)),n=Mi(G(J(.05,.08,.115),J(.2,.27,.36),g(t,8)),e.coverGrade);I.assign(G(I,n,B))}I.assign(I.mul(V(1).sub(e.wet.mul(.35))));let Pt=D(s.mul(.9).add(5)).mul(.5).add(.5),$=G(J(.58,.62,.7),J(.72,.74,.78),P(.2,.7,be)).mul(ve.mul(.1).add(Pt.mul(.06)).add(.88));I.assign(G(I,$,be));let Ft=G(E,J(O.g.mul(2).sub(1),O.b.mul(2).sub(1),.5),k.mul(l));return xe.assign(W(Ft.x,Ft.y.negate()).mul(l.mul(.8).mul(V(1).sub(be)).mul(f))),I})();let Se=_.add(J(xe.x,0,xe.y)).normalize();o.normalNode=ge.mul(Le(Se,0)).xyz.normalize(),o.roughnessNode=G(G(G(V(.95),V(.55),e.wet),V(.8),be),V(.35),B);let U=V(1).sub(c(h.mul(f).mul(.6),V(1).sub(f).mul(pe).mul(.4)));return o.receivedShadowNode=O(e.fadeShadow(U)),o}var So=(e,t,n=.85)=>G(e,J(.7,.73,.78),Z(t.mul(P(.35,.8,_.y)).mul(n),0,1));async function Co(e,t,n){let r=e.debris;if(!r?.count)return null;let i=r.fields.length,a=r.fields.indexOf(`x`),s=r.fields.indexOf(`y`),c=r.fields.indexOf(`z`),l=r.fields.indexOf(`footprint`),u=nn(0),d=[],m=[],g=[],_=new rt,v=new h,y=new o,b=new o,x=(e,n,r,i,a)=>(_.setFromEuler(v.set((u()-.5)*.3,u()*Math.PI*2,Math.PI/2+(u()-.5)*.35,`YXZ`)),new Xe().compose(b.set(e,t(e,n)+i+r,n),_,y.set(i,a,i)));for(let e=0;e<r.count;e++){let n=e*i,o=r.data[n+a],f=-r.data[n+s],p=Math.max(1,l>=0?r.data[n+l]:3);u=nn(tn(r.data[n+a],r.data[n+s]));let h=Number.isFinite(r.data[n+c])&&c>=0?Math.min(r.data[n+c],t(o,f)):t(o,f),S=.12+p*(.03+u()*.05);_.setFromEuler(v.set(0,u()*Math.PI*2,0)),d.push(new Xe().compose(b.set(o,h-.06,f),_,y.set(p*.5,S,p*(.3+u()*.18))));let C=1+Math.floor(u()*Math.min(4,p*.8));for(let e=0;e<C;e++){let e=p*(.5+u()*.6)+1,t=.07+u()*.13;m.push(x(o+(u()-.5)*p*.7,f+(u()-.5)*p*.7,u()<.5?S*(.3+u()*.5):0,t,e))}let w=8+Math.round(p*4);for(let e=0;e<w;e++){let e=u()*Math.PI*2,t=Math.sqrt(u())*p*.75,n=1-t/(p*.75);g.push(x(o+Math.cos(e)*t,f+Math.sin(e)*t,S*n*(.4+u()*.7),.015+u()*.035,.6+u()*2.4))}}let C=new Je;C.name=`debris`;let w=new _e({roughness:1,metalness:0});w.colorNode=p(()=>{let e=L,t=D(J(e.x.mul(7),e.y.mul(3),e.z.mul(7))).mul(.5).add(.5),r=P(.35,.6,D(e.mul(14)).mul(.5).add(.5)),i=G(J(.05,.04,.03),G(J(.12,.095,.07),J(.17,.14,.105),t),r.mul(.7).add(.3));return So(G(i,J(.22,.1,.045).mul(r.mul(.6).add(.4)),P(.5,.8,D(e.xz.mul(.7))).mul(.6)),n)})();let T=new ve(1,20,6,0,Math.PI*2,0,Math.PI/2),E=T.attributes.position,O=nn(77),k=Array.from({length:7},()=>[O()*Math.PI*2,1+Math.floor(O()*4),O()*.14]);for(let e=0;e<E.count;e++){let t=E.getX(e),n=E.getY(e),r=E.getZ(e),i=Math.atan2(r,t),a=1+k.reduce((e,[t,r,a])=>e+Math.sin(i*r+t+n*5)*a,0);E.setXYZ(e,t*a,n*(.6+.6*a*O()),r*a)}T.computeVertexNormals();let A=new ee(T,w,d.length);d.forEach((e,t)=>A.setMatrixAt(t,e));let j=await kn(`pine`),M=Math.round(Math.sqrt(j.px.length/4)),N=new S(new Uint8Array(j.px.buffer.slice(0)),M,M);N.colorSpace=ke,N.wrapS=N.wrapT=Re,N.magFilter=U,N.minFilter=et,N.generateMipmaps=!0,N.needsUpdate=!0;let te=e=>{let t=new _e({roughness:.92,metalness:0});return t.colorNode=p(()=>{let t=He(`position`,`vec3`),r=He(`instanceLength`,`float`),i=K(N,W(ye().x,t.y.mul(r).mul(.35))).rgb.mul(J(.75,.68,.62)),a=G(i,J(.32,.3,.27),V(e)),o=P(.49,.5,t.y.abs()).mul(P(.7,.9,He(`normal`,`vec3`).y.abs()));return So(G(a,J(.6,.48,.32),o),n,.7)})(),t},F=(e,t,n)=>{let r=new f(1,1,1,t,1),i=new Float32Array(e.length);e.forEach((e,t)=>i[t]=new o().setFromMatrixColumn(e,1).length()),r.setAttribute(`instanceLength`,new ce(i,1));let a=new ee(r,te(n),e.length);return e.forEach((e,t)=>a.setMatrixAt(t,e)),a},ne=F(m,10,.15),I=F(g,5,.35);for(let e of[A,ne,I])e.instanceMatrix.needsUpdate=!0,e.castShadow=e.receiveShadow=!0,e.layers.enable(1),e.computeBoundingSphere(),C.add(e);return C}function wo(e,t=30){let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)for(let e of t)for(let t of e)n=Math.min(n,t[0]),r=Math.max(r,t[0]),i=Math.min(i,t[1]),a=Math.max(a,t[1]);n-=5,r+=5,i-=5,a+=5;let o=Math.max(16,Math.min(512,Math.ceil(Math.max(r-n,a-i)/2))),s=[];for(let t of e)for(let e of t)for(let t=0;t<e.length;t++){let n=[...e[t],...e[(t+1)%e.length]];s.push(n[0],n[1],n[2],n[3])}let c=s.length/4,l=Math.max(1,Math.floor((r-n)/t)+1),u=Math.max(1,Math.floor((a-i)/t)+1),d=(e,n,r)=>Math.min(r-1,Math.max(0,Math.floor((e-n)/t))),f=e=>{let o=s[e*4],c=s[e*4+1],f=s[e*4+2],p=s[e*4+3];if(!(Number.isFinite(o)&&Number.isFinite(c)&&Number.isFinite(f)&&Number.isFinite(p)))return[0,l-1,0,u-1];let m=Math.min(o,f)-t,h=Math.max(o,f)+t,g=Math.min(c,p)-t,_=Math.max(c,p)+t;return h<n-t||m>r+t||_<i-t||g>a+t?null:[Math.max(0,d(m,n,l)-1),Math.min(l-1,d(h,n,l)+1),Math.max(0,d(g,i,u)-1),Math.min(u-1,d(_,i,u)+1)]},p=new Uint32Array(l*u+1),m=[];for(let e=0;e<c;e++){let t=f(e);if(m.push(t),t)for(let e=t[2];e<=t[3];e++)for(let n=t[0];n<=t[1];n++)p[e*l+n+1]++}for(let e=0;e<l*u;e++)p[e+1]+=p[e];let h=new Uint32Array(p[l*u]),g=p.slice(0,l*u);for(let e=0;e<c;e++){let t=m[e];if(t)for(let n=t[2];n<=t[3];n++)for(let r=t[0];r<=t[1];r++)h[g[n*l+r]++]=e}let _=new Uint8Array(o*o*4);for(let e=0;e<o;e++){let c=i+(e+.5)/o*(a-i),f=d(c,i,u);for(let i=0;i<o;i++){let a=n+(i+.5)/o*(r-n),u=f*l+d(a,n,l),m=t*t;for(let e=p[u];e<p[u+1];e++){let n=h[e]*4,r=s[n],i=s[n+1],o=s[n+2],l=s[n+3];if(Math.min(r,o)-a>t||a-Math.max(r,o)>t||Math.min(i,l)-c>t||c-Math.max(i,l)>t)continue;let u=o-r,d=l-i,f=u*u+d*d,p=f>0?Math.max(0,Math.min(1,((a-r)*u+(c-i)*d)/f)):0;m=Math.min(m,(r+p*u-a)**2+(i+p*d-c)**2)}_[(e*o+i)*4]=Math.round(Math.sqrt(m)/t*255),_[(e*o+i)*4+3]=255}}return{px:_,size:o,west:n,south:i,east:r,north:a}}function To(){let e=bt(7,8,4),t=new Float32Array(65536);for(let n=0;n<256;n++)for(let r=0;r<256;r++)t[n*256+r]=e(r/256,n/256);let n=new Uint8Array(262144);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=(t[e*256+(r+1)%256]-t[e*256+(r+256-1)%256])*18,a=(t[(e+1)%256*256+r]-t[(e+256-1)%256*256+r])*18,o=Math.hypot(i,a,1);n.set([(-i/o*.5+.5)*255,(-a/o*.5+.5)*255,(1/o*.5+.5)*255,255],(e*256+r)*4)}let r=new S(n,256,256);return r.wrapS=r.wrapT=Re,r.magFilter=U,r.minFilter=et,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Eo=Number(new URLSearchParams(location.search).get(`blursign`)??1),Do=e=>e>0?.003+.00512*e:0;function Oo(e,t=30){let{px:n,size:r,west:i,south:a,east:o,north:s}=wo(e,t),c=new S(n,r,r);return c.magFilter=c.minFilter=U,c.needsUpdate=!0,{texture:c,west:i,south:a,east:o,north:s}}function ko(e,t,n){let r=(e.water??[]).filter(e=>Array.isArray(e?.rings)&&e.rings[0]?.length>=3);if(!r.length)return null;let i=To(),a=new Map;for(let[e,n]of r.entries()){let r=n.rings[0],i=Math.round(t[e]*10)/10,o=(e,t)=>(e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t),s=o(r,new pe);for(let e of n.rings.slice(1))e.length>=3&&s.holes.push(o(e,new X));a.has(i)||a.set(i,{shapes:[],rings:[]}),a.get(i).shapes.push(s),a.get(i).rings.push(n.rings.filter(e=>e.length>=3))}let s=new Je;s.name=`water`;let c=q(n.sunDir.clone()),l=q(new o(n.sunColour.r,n.sunColour.g,n.sunColour.b)),u=new w(862762),d=q(new o(u.r,u.g,u.b)),f={slope:q(0),via:q(1)},p=[];for(let[e,{shapes:t,rings:n}]of a){let r=new ot(t,4),a=Oo(n),o=new Me(r,Ao(i,c,l,d,f,a,e=>o.add(e),e=>p.push(e)));o.rotation.x=-Math.PI/2,o.position.y=e,o.receiveShadow=!0,o.name=`water-${e}`,s.add(o)}return{group:s,update:()=>{c.value.copy(n.sunDir),l.value.set(n.sunColour.r,n.sunColour.g,n.sunColour.b)},setLook:e=>{f.slope.value=Math.sqrt(Do(e.windMs)),f.via.value=+(e.look===`via`);for(let t of p)t.resolutionScale=e.full?1:.5}}}function Ao(e,t,n,r,i,a,o,s){let l=new dt,u=K(e),d=n,f=r,h=(e=>{let t=se(qe(e,103),W(qe(je,17),qe(je,29))),n=qe(e,107).sub(W(qe(je,-19),qe(je,31))),r=se(qe(e,W(897,983)),W(qe(je,101),qe(je,97))),i=$e(qe(e,W(1091,1027)),W(qe(je,109),qe(je,-113)));return u.sample(t).add(u.sample(n)).add(u.sample(r)).add(u.sample(i)).mul(.5).sub(1)})(L.xz.mul(56)),_=C(J(h.x.mul(i.slope.div(.35)),1,h.y.mul(i.slope.div(.35)))),v=Y.sub(L),y=C(v),b=C(R(t.negate(),_)),x=c(0,ze(y,b)),S=d.mul(g(x,c(V(60),V(2).div(c(i.slope.mul(i.slope),1e-4))))).mul(i.slope.greaterThan(0).select(V(2),V(.6))),w=d.mul(c(ze(t,_),0)).mul(.5),E=re(v),D=_.xz.mul(V(.001).add(V(1).div(E))).mul(i.slope.mul(4)),O=W(L.x.sub(a.west).div(a.east-a.west),L.z.negate().sub(a.south).div(a.north-a.south)),k=K(a.texture,O).r.mul(30);return l.colorNode=p(()=>{let e=m({resolutionScale:.5});s(e.reflector),e.uvNode=e.uvNode.add(D),o(e.target);let n=i.slope.mul(Eo*.05).div(c(E.div(400),1)),r=t=>{let r=m({reflector:e.reflector});return r.uvNode=e.uvNode.add(W(0,n.mul(t))),r.rgb},a=e.rgb.mul(.3).add(r(1).mul(.25)).add(r(2).mul(.2)).add(r(3).mul(.15)).add(r(4).mul(.1)),l=c(ze(y,_),0),u=V(.02),p=T(g(V(1).sub(l),5),V(1).sub(u)).add(u),h=f.mul(c(0,ze(_,y))),v=w.mul(.3).add(h),b=J(.16,.2,.25),x=G(a.mul(.85),G(a.mul(.78),b.mul(ze(a,J(.3,.59,.11)).mul(1.4)),.3),i.via),C=v.mul(V(1).sub(p)).add(x.add(S).mul(p)).toVar(),O=V(1).sub(P(0,6,k));C.assign(C.mul(G(V(1),V(.72),O)));let A=J(.42,.35,.25).mul(d.mul(c(t.y,.2)).mul(.35).add(.25));return C.assign(G(C,A,V(1).sub(P(.6,2.2,k)).mul(i.via))),C})(),l}var jo={ground:`bare`,weather:`clear`},Mo=[`bare`,`snow`],No=[`clear`,`overcast`,`rain`,`snow`];function Po(e){if(!e)return null;let t=e=>e==null||e===``||!Number.isFinite(Number(e))?void 0:Number(e),n=typeof e.dateTime==`string`&&!Number.isNaN(Date.parse(e.dateTime))?e.dateTime:void 0,r=typeof e.utc==`string`&&!Number.isNaN(Date.parse(e.utc))?e.utc:void 0,i=typeof e.timeZone==`string`&&Fo(e.timeZone)?e.timeZone:void 0,a=e.sun===`true`?`true`:`daylight`,o=Mo.includes(e.ground)?e.ground:`bare`,s=No.includes(e.weather)?e.weather:`clear`,c=e.sunPosition,l=t(c?.elevationDegrees),u=t(c?.azimuthDegrees),d=l!==void 0&&u!==void 0?{elevationDegrees:l,azimuthDegrees:u}:void 0,f=t(e.cloudCover),p=t(e.visibilityKm),m=f===void 0?void 0:Math.min(1,Math.max(0,f)),h=p!==void 0&&p>0?p:void 0,g=t(e.windMs),_=g===void 0?void 0:Math.min(20,Math.max(0,g)),v=e.look===`photo`?`photo`:e.look===`via`?`via`:void 0,y=t(e.exposureStops),b=y===void 0?void 0:Math.min(2,Math.max(-1,y));return{dateTime:n,timeZone:i,utc:r,sun:a,latitude:t(e.latitude),longitude:t(e.longitude),sunPosition:d,ground:o,weather:s,cloudCover:m,visibilityKm:h,windMs:_,look:v,exposureStops:b}}function Fo(e){try{return new Intl.DateTimeFormat(`en-US`,{timeZone:e}),!0}catch{return!1}}function Io(e,t){let n=Date.parse(`${e}Z`),r=e=>{let n=Object.fromEntries(new Intl.DateTimeFormat(`en-US`,{timeZone:t,hourCycle:`h23`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}).formatToParts(new Date(e)).map(e=>[e.type,e.value]));return Date.UTC(+n.year,n.month-1,+n.day,+n.hour,+n.minute,+n.second)-Math.floor(e/1e3)*1e3},i=n-r(n);return i=n-r(i),new Date(i)}function Lo(e){return e.utc?new Date(e.utc):e.dateTime?!/(?:Z|[+-]\d{2}(?::?\d{2})?)$/i.test(e.dateTime)&&/T\d/.test(e.dateTime)&&e.timeZone&&!Number.isNaN(Date.parse(`${e.dateTime}Z`))?Io(e.dateTime,e.timeZone):new Date(e.dateTime):null}function Ro(e){let t=e.get(`env`);if(t)try{return Po(JSON.parse(t))}catch{return null}let n=[`dateTime`,`utc`,`timeZone`,`sun`,`latitude`,`longitude`,`ground`,`weather`,`cloudCover`,`visibilityKm`,`windMs`,`look`];return n.some(t=>e.has(t))?Po(Object.fromEntries(n.map(t=>[t,e.get(t)??void 0]))):null}function zo(e,t,n){let r=Math.PI/180,i=(e.getTime()/864e5+2440587.5-2451545)/36525,a=((280.46646+i*(36000.76983+i*3032e-7))%360+360)%360,o=357.52911+i*(35999.05029-1537e-7*i),s=.016708634-i*(42037e-9+1.267e-7*i),c=Math.sin(o*r)*(1.914602-i*(.004817+14e-6*i))+Math.sin(2*o*r)*(.019993-101e-6*i)+Math.sin(3*o*r)*289e-6,l=125.04-1934.136*i,u=a+c-.00569-.00478*Math.sin(l*r),d=23+(26+(21.448-i*(46.815+i*(59e-5-i*.001813)))/60)/60+.00256*Math.cos(l*r),f=Math.asin(Math.sin(d*r)*Math.sin(u*r)),p=Math.tan(d*r/2)**2,m=4/r*(p*Math.sin(2*a*r)-2*s*Math.sin(o*r)+4*s*p*Math.sin(o*r)*Math.cos(2*a*r)-.5*p*p*Math.sin(4*a*r)-1.25*s*s*Math.sin(2*o*r)),h=(((e.getUTCHours()*60+e.getUTCMinutes()+e.getUTCSeconds()/60+m+4*n)%1440+1440)%1440/4-180)*r,g=t*r,_=Math.min(1,Math.max(-1,Math.sin(g)*Math.sin(f)+Math.cos(g)*Math.cos(f)*Math.cos(h)));return{elevation:90-Math.acos(_)/r,azimuth:((Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(g)-Math.tan(f)*Math.cos(g))/r+180)%360+360)%360}}var Bo={elevation:50,azimuth:200};function Vo(e,t){if(e.sunPosition)return{elevation:e.sunPosition.elevationDegrees,azimuth:e.sunPosition.azimuthDegrees};let n=Lo(e);if(!n)return Bo;let r=e.latitude??t?.lat,i=e.longitude??t?.lng;return r===void 0||i===void 0?Bo:zo(n,r,i)}var Ho=e=>e-Math.floor(e);function Uo(e,t){let n=Ho(e*.1031),r=Ho(t*.103),i=Ho(e*.0973),a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,[Ho((n+r)*i)*2-1,Ho((n+i)*r)*2-1]}function Wo(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=e=>e*e*e*(e*(e*6-15)+10),s=o(i),c=o(a),l=(e,t)=>{let[o,s]=Uo(n+e,r+t);return o*(i-e)+s*(a-t)},u=l(0,0),d=l(1,0),f=l(0,1),p=l(1,1);return((u+(d-u)*s)*(1-c)+(f+(p-f)*s)*c)*1.6}function Go(e,t){let n=0,r=1;for(let i=0;i<4;i++)n+=r*Wo(e,t),r*=.5,e*=2,t*=2;return n}var Ko=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},qo={scale:2e-4,density:.4,elevation:.5},Jo=(()=>{let e=6e3,t=[],n=Math.PI*(3-Math.sqrt(5));for(let r=0;r<e;r++){let i=(r+.5)/e,a=Math.sqrt(1-i*i),o=r*n;t.push([Math.cos(o)*a,i,Math.sin(o)*a])}return t})();function Yo(e,t,n=qo){if(!(e[1]>0)||!(t>0))return 0;let r=1+-.9*n.elevation,i=e[0]/(e[1]*r)*n.scale,a=e[2]/(e[1]*r)*n.scale,o=Math.min(1,Math.max(0,Go(i*1e3,a*1e3)*.7+.5)),s=Wo(i*300,a*300)*.37+.5,c=1-Math.min(1,Math.max(0,t+(s-.5)*.6)),l=Ko(0,.03+.06*n.elevation,e[1]),u=Math.max(0,o-c);return(1-Math.exp(-u*n.density*12))*l}function Xo(e,t=qo){if(!(e>0))return 0;let n=0;for(let r of Jo)n+=Yo(r,e,t);return n/Jo.length}var Zo=Xo(1),Qo=new Map;function $o(e){let t=qo.density;if(!(e>0))return{coverage:0,density:t};let n=Math.round(Math.min(1,e)*1e3),r=Qo.get(n);if(r)return r;let i=(t,n,r)=>{for(let i=0;i<18;i++){let i=(n+r)/2;t(i)<e?n=i:r=i}return(n+r)/2},a=e<Zo?{coverage:i(e=>Xo(e),0,1),density:t}:{coverage:1,density:i(e=>Xo(1,{...qo,density:e}),t,40)};return Qo.set(n,a),a}var es=e=>3.912/(Math.max(.01,e)*1e3),ts=18e3,ns=new URLSearchParams(location.search),rs=Number(ns.get(`smap`)??4096),is=Number(ns.get(`shalf`)??220),as=60,os={clear:{sky:`clear`,grey:new w(.62,.66,.7),sun:3.2,hemi:1.3,shadows:!0,visibilityKm:50,exposure:.9,rays:!0},overcast:{sky:`grey`,grey:new w(.58,.61,.64),sun:.35,hemi:2.5,shadows:!1,visibilityKm:25,exposure:1,rays:!1},rain:{sky:`grey`,grey:new w(.42,.45,.48),sun:.2,hemi:2.3,shadows:!1,visibilityKm:8,exposure:1.05,rays:!1},snow:{sky:`grey`,grey:new w(.7,.72,.75),sun:.25,hemi:2.6,shadows:!1,visibilityKm:3,exposure:1,rays:!1}},ss=.18,cs=1e3,ls=.97;function us(e,t,n=0){let a=Math.max(ts,n),s=new Et;s.scale.setScalar(a),s.turbidity.value=2.4,s.rayleigh.value=1.6,s.mieCoefficient.value=.003,s.mieDirectionalG.value=.78,s.cloudCoverage.value=.18,s.cloudSpeed.value=0,s.material.fog=!1,s.renderOrder=2;let l=q(new w(.5,.53,.56)),u=q(new w(.62,.65,.68)),d=new at({side:1,depthWrite:!1,fog:!1});d.colorNode=G(u,l,P(-.05,.6,i.normalize().y));let f=new Me(new ve(1,32,16),d);f.scale.setScalar(a*.98),f.renderOrder=2,f.frustumCulled=!1,e.add(s,f);let m=new Ee,h=new Et;for(let e of[`turbidity`,`rayleigh`,`mieCoefficient`,`mieDirectionalG`,`cloudCoverage`,`cloudSpeed`])h[e].value=s[e].value;h.scale.setScalar(100);let g=new Me(f.geometry,d);g.scale.setScalar(98),m.add(h,g);let _=new Te(64,{type:y,generateMipmaps:!0,minFilter:et}),b=new M(1,1e3,_),x=q(es(50)),S=q(1.2),C=e=>{let t=e.sub(Y),n=it(_.texture,J(t.x,re(t.xz).mul(.02).add(.001),t.z).normalize()).level(V(2)).rgb,r=c(ze(n,J(.2126,.7152,.0722)),1e-4);return n.mul(A(V(1),S.div(r)))},T=q(0),E=e=>V(1).sub(Ae(x.negate().mul(c(re(e.sub(Y)).sub(T),0))));e.fogNode=gt(C(L),E(L));let D=new le(12375020,4867634,1.3),O=new r(16773596,3.2);O.castShadow=!0,O.shadow.mapSize.set(rs,rs),O.shadow.camera.layers.set(1);for(let e of[D,O])e.layers.enable(2);e.add(D,O,O.target);let k=new o(0,1,0),j=new o(0,1,0),N=q(0),ee=q(0),te=q(1),F=os.clear,ne=!0,I=q(O.shadow.matrix),ie=(e,t=L)=>p(([n])=>{let r=I.mul(Le(t,1)).xy,i=c(v(r.x.sub(.5)),v(r.y.sub(.5))).mul(2);return G(G(V(1),n,te),G(V(1),e,te),P(.75,.97,i))}),ae=0,oe=0,R=is,se=()=>ae*2.5+400;function ce(e,t){let n=Math.max(.1,j.y),r=Math.sqrt(1-n*n),i=Math.min(e,e*n+t*r);(e!==ae||i!==oe)&&(ae=e,oe=i,Object.assign(O.shadow.camera,{left:-ae,right:ae,top:oe,bottom:-oe,near:1,far:2*se()}),O.shadow.camera.updateProjectionMatrix())}function z(e){let n=e.getWorldDirection(new o).setY(0);n.lengthSq()<1e-6&&n.set(0,0,-1),n.normalize();let r=e.position.clone().addScaledVector(n,R*.6);r.y=t(r.x,r.z);let i=0;for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)i=Math.max(i,Math.abs(t(r.x+e*R/2,r.z+n*R/2)-r.y));ce(R,Math.ceil((i+as)/10)*10);let a=Math.max(.1,j.y),s=Math.max(2*ae,2*oe/a)/rs;O.shadow.normalBias=s,O.shadow.bias=-s*a/(2*se());let c=2*ae/rs,l=2*oe/rs,u=new o().crossVectors(new o(0,1,0),j);u.lengthSq()<1e-10&&u.set(1,0,0),u.normalize();let d=new o().crossVectors(j,u),f=Math.round(r.dot(u)/c)*c,p=Math.round(r.dot(d)/l)*l,m=r.dot(j);r.copy(u).multiplyScalar(f).addScaledVector(d,p).addScaledVector(j,m),O.target.position.copy(r),O.position.copy(r).addScaledVector(j,se()),O.updateMatrixWorld(),O.target.updateMatrixWorld(),O.shadow.updateMatrices(O)}let ue=!0,de=.9,B={cloudCover:ss,visibilityKm:50,skyCoverage:ss,skyDensity:.4,dome:!1,haze:!0};function fe(e,t){let n=Vo(e,t),r=e.sun??`daylight`,i=r===`true`;F=os[e.weather];let a=Math.PI/180,o=(e,t)=>t.set(Math.sin(n.azimuth*a)*Math.cos(e*a),Math.sin(e*a),-Math.cos(n.azimuth*a)*Math.cos(e*a));o(Math.max(n.elevation,-1),k);let c=i?n.elevation:Math.max(n.elevation,6);o(c,j);let d=i?+(n.elevation>0):1;s.sunPosition.value.copy(k),h.sunPosition.value.copy(k);let p=Ve.smoothstep(n.elevation,-4,10),m=Ve.smoothstep(n.elevation,2,28);O.color.setRGB(1,.5+.45*m,.28+.58*m),O.intensity=F.sun*p*d,D.intensity=F.hemi*(.32+.68*Ve.smoothstep(n.elevation,-8,18)),D.color.setRGB(.74-.2*(1-p),.83-.12*(1-p),.93),ne=F.shadows&&p>.15&&d>0,O.shadow.intensity=+!!ne,te.value=+!!ne,O.shadow.needsUpdate=!0;let _=F.sky===`clear`&&n.elevation<-1.5;if(s.visible=h.visible=F.sky===`clear`&&!_,f.visible=g.visible=!s.visible,_){let e=Ve.smoothstep(n.elevation,-14,-1.5);u.value.setRGB(.1+.22*e,.12+.16*e,.2+.14*e),l.value.setRGB(.03+.05*e,.05+.09*e,.12+.16*e)}else u.value.copy(F.grey).multiplyScalar(.35+.65*p),l.value.copy(F.grey).multiplyScalar((.35+.65*p)*.82);let v=F.sky===`clear`?e.cloudCover:1,y=F.sky===`grey`||v!==void 0&&v>=ls,b=v===void 0?{coverage:ss,density:.4}:y?{coverage:0,density:.4}:$o(v);for(let e of[s,h])e.cloudCoverage.value=b.coverage,e.cloudDensity.value=b.density;y&&F.sky===`clear`&&!_&&(s.visible=h.visible=!1,f.visible=g.visible=!0,u.value.copy(os.overcast.grey).multiplyScalar(.35+.65*p),l.value.copy(os.overcast.grey).multiplyScalar((.35+.65*p)*.82)),S.value=Math.max(.03,(O.intensity*Math.max(0,j.y)+D.intensity)/Math.PI)*(e.look===`photo`?.55:1),T.value=e.look===`photo`?0:8e3;let C=e.visibilityKm??F.visibilityKm;x.value=C>=1e3?0:es(C),B={cloudCover:+(v??Xo(ss)).toFixed(3),visibilityKm:C,skyCoverage:+b.coverage.toFixed(3),skyDensity:+b.density.toFixed(3),dome:y,haze:C<cs},N.value=+(e.ground===`snow`),de=F.exposure*(1+.9*(1-p))*(e.ground===`snow`?.72:1)*2**(e.exposureStops??0),ee.value=+(e.weather===`rain`),ue=!0;let w=e=>Math.round(e*10)/10;return{elevation:w(n.elevation),azimuth:w(n.azimuth),drawnElevation:w(c),drawnAzimuth:w(n.azimuth),exposure:+de.toFixed(3),mode:r}}function pe(e,t,n=!0){ue&&(ue=!1,b.update(e,m)),e.toneMappingExposure=de;let r=ne&&n;return r&&z(t),O.shadow.autoUpdate=!1,O.shadow.needsUpdate=r,r}return{setShadowHalf:e=>{R=e??is},skyScale:a,sky:s,sun:O,hemi:D,sunDir:k,lightDir:j,extinction:x,fogColour:C,fogFactor:E,fadeShadow:ie,snow:N,wet:ee,apply:fe,frame:pe,raysOn:()=>F.rays&&ne,skyReport:()=>B}}var ds=14e3,fs=new o(60,30,60);function ps(){let e=new Float32Array(ds*4*4),t=new Float32Array(ds*4*2),n=new Uint32Array(ds*6);for(let r=0;r<ds;r++){let i=[Math.random(),Math.random(),Math.random(),Math.random()];for(let n=0;n<4;n++)e.set(i,(r*4+n)*4),t.set([n&1?.5:-.5,n&2?.5:-.5],(r*4+n)*2);n.set([r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2],r*6)}let r=new Pe;r.setAttribute(`position`,new k(new Float32Array(ds*4*3),3)),r.setAttribute(`seed`,new k(e,4)),r.setAttribute(`corner`,new k(t,2)),r.setIndex(new k(n,1));let i={time:q(0),snow:q(0),share:q(1),eye:q(new o)},a=J(fs.x,fs.y,fs.z),s=He(`seed`,`vec4`),c=He(`corner`,`vec2`),l=G(V(9),V(1.1),i.snow),u=J(B(i.time.mul(.7).add(s.w.mul(40))).mul(.6),0,B(i.time.mul(.53).add(s.w.mul(23))).mul(.6)).mul(i.snow),d=J(.6,0,.3).mul(V(1).sub(i.snow)),f=s.xyz.mul(a).add(d.sub(J(0,1,0)).mul(l).mul(i.time)).add(u).sub(i.eye).add(a.mul(.5)),p=f.sub(a.mul(f.div(a).floor())).sub(a.mul(.5)),m=i.eye.add(p),h=C(J(Y.x.sub(m.x),0,Y.z.sub(m.z))),g=Fe(J(0,1,0),h),_=G(J(.01,.38,0),J(.035,.035,0),i.snow).mul(s.w.mul(.6).add(.7)),v=z(s.w.lessThan(i.share),V(1),V(0)),y=new at({transparent:!0,depthWrite:!1,fog:!0,side:2});y.positionNode=m.add(g.mul(c.x.mul(_.x)).add(J(0,c.y.mul(_.y),0))).mul(v).add(i.eye.mul(V(1).sub(v))),y.colorNode=G(J(.62,.66,.7),J(.95,.96,1),i.snow),y.opacityNode=G(V(.22),V(.85),i.snow).mul(P(1.5,6,L.sub(Y).length()));let b=new Me(r,y);return b.frustumCulled=!1,b.layers.set(2),b.visible=!1,b.name=`precipitation`,{mesh:b,set(e){b.visible=e!==null,i.snow.value=+(e===`snow`),i.share.value=e===`snow`?.75:1},update(e,t){i.time.value=e,i.eye.value.copy(t)}}}function ms(e,t,n){if(!(Number.isFinite(t)&&t>0&&Number.isFinite(n)&&n>0))throw Error(`The camera needs a positive viewport.`);let r=e?.aspectRatio??t/n;if(e&&e.kind!==`perspective`||!Number.isFinite(r)||r<=0)throw Error(`Unsupported PGMaps camera projection.`);let i=Math.min(t,n*r),a=i/r;return{width:i,height:a,left:(t-i)/2,top:(n-a)/2,aspect:r}}var hs=[`packed-arrays`,`scene-keys`,`stand-components-v1`,`stand-fields-v1`,`render-options-v1`],gs=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&!ArrayBuffer.isView(e);function _s(e){if(Array.isArray(e)){let t=0;if(e.length&&gs(e[0]))for(let n of e)t+=_s(n);return t}if(!gs(e))return 0;let t=0;for(let n of Object.keys(e)){let r=e[n];if(r instanceof Float64Array){let i=Array(r.length);for(let e=0;e<r.length;e++){let t=r[e];i[e]=Number.isNaN(t)?null:t}e[n]=i,t++}else t+=_s(r)}return t}var vs=new URLSearchParams(location.search),ys=e=>void Object.assign(globalThis,e);function bs(){let e=document.getElementById(`info`),t=window.parent!==window,n=t||vs.has(`embed`);return vs.has(`embed`)&&e&&(e.hidden=!0),{worker:!1,embedded:t,baseUrl:document.baseURI,post:(e,n=[])=>{t&&window.parent.postMessage(e,{targetOrigin:`*`,transfer:n})},status:t=>{e&&(e.textContent=t)},canvas:()=>void 0,viewport:()=>({width:innerWidth,height:innerHeight,pixelRatio:devicePixelRatio}),onResize:e=>(addEventListener(`resize`,e),()=>removeEventListener(`resize`,e)),place:(e,t)=>{Object.assign(e.style,{position:`absolute`,left:`${t.left}px`,top:`${t.top}px`})},mount:e=>{document.body.appendChild(e),n&&(e.style.pointerEvents=`none`)},unmount:e=>e.remove(),expose:ys}}function xs(){let e,t={width:1,height:1,pixelRatio:1},n=new Set,r=(e,t=[])=>globalThis.postMessage(e,{transfer:t}),i=e=>{let t=e;return!t||!(Number(t.width)>0)||!(Number(t.height)>0)?null:{width:Math.round(Number(t.width)),height:Math.round(Number(t.height)),pixelRatio:Number(t.pixelRatio)>0?Number(t.pixelRatio):1}};return addEventListener(`message`,r=>{let a=r.data;if(a?.type===`pgmaps-worker-init`&&a.canvas instanceof OffscreenCanvas)e=a.canvas,t=i(a.viewport)??t;else if(a?.type===`pgmaps-worker-viewport`){let e=i(a.viewport);if(!e||e.width===t.width&&e.height===t.height&&e.pixelRatio===t.pixelRatio)return;t=e;for(let e of n)e()}}),{worker:!0,embedded:!0,baseUrl:location.href,post:r,status:()=>{},canvas:()=>{if(!e)throw Error(`PGMaps has not handed this worker its canvas (pgmaps-worker-init).`);return e},viewport:()=>t,onResize:e=>(n.add(e),()=>n.delete(e)),place:(e,t)=>r({type:`pgmaps-engine-viewport`,...t}),mount:()=>{},unmount:()=>{},expose:ys}}var Ss=typeof document>`u`?xs():bs(),Cs=`1.0.0+2ae32d6`,ws=6,Ts=1200,Es=4e3,Ds=600,Os=new URLSearchParams(location.search),ks=`nanite`,As=Ss.embedded,js=(e,t=[])=>Ss.post({engine:ks,...e},t),Ms=null,Ns=!1,Ps=null,Fs=null,Is=null,Ls=Bt(Os),Rs=Ro(Os)??jo,zs=Ro(Os)!==null,Bs=null,Vs=null,Hs=null,Us=new WeakMap,Ws=(e=`build`)=>{let t=performance.now(),n={};return{ms:n,lap:(r,i)=>{let a=performance.now();n[r]=Math.round(((n[r]??0)+a-t)*10)/10,Gs(e,r,n[r],i),t=a}}};function Gs(e,t,n,r){js({type:`pgmaps-engine-trace`,phase:e,stage:t,ms:n??null,detail:r??null,at:Date.now()})}var Ks={at:0,unpack:0,packed:0},qs={show:{},build:{},finalStand:{},capture:{}};async function Js(e,t=null){if(Ns)Ps=e,Fs=t;else{Ns=!0;try{zs||(Rs=Po(e.environment)??jo);let n=Ws(`show`);qs.show=n.ms,n.ms.arrivedAt=Ks.at,n.ms.unpack=Ks.unpack,n.ms.packedArrays=Ks.packed;let r=null;try{Os.get(`reuse`)!==`0`&&(r=t!==null&&e===Vs?Hs:cn(e))}catch{}if(n.lap(`hash`),Ms&&r!==null&&r===Hs&&Ms.sameAs(e,Rs))await Ms.again(e),n.ms.reused=1,n.lap(`again`);else if(t!==null){n.ms.reused=0,js({type:`pgmaps-engine-scene-needed`,key:t});return}else Ms&&await Ms.teardown(),Ms=null,Hs=null,Ms=await nc(e,Rs),Hs=r,n.ms.reused=0,n.lap(`build`);Vs=e,Ms.setRenderOptions(Ls),Ms.setEnvironment(Rs),Is&&Ms.setEye(Is),Bs=null}catch(e){console.error(e),Bs=e instanceof Error?e.message:String(e),Ys(e)}finally{Ns=!1;let e=Ps,t=Fs;Ps=null,Fs=null,e&&Js(e,t)}}}function Ys(e){let t=e instanceof Error?e.message:String(e);Ss.status(`failed: ${t}`),Ss.expose({pgmaps:{ready:!0,error:t}}),js({type:`pgmaps-engine-error`,message:t})}addEventListener(`message`,e=>{let t=performance.now(),n=e.data;if(n?.type===`pgmaps-scene`&&n.scene){let e=_s(n.scene);Ks={at:Math.round(performance.timeOrigin+t),unpack:Math.round((performance.now()-t)*10)/10,packed:e},typeof n.key==`string`&&Us.set(n.scene,n.key),Is=null,Js(n.scene)}else if(n?.type===`pgmaps-scene`&&typeof n.key==`string`)!Ns&&Ms&&Vs&&Us.get(Vs)===n.key?(Ks={at:Math.round(performance.timeOrigin+t),unpack:0,packed:0},Is=null,Js(Vs,n.key)):js({type:`pgmaps-engine-scene-needed`,key:n.key});else if(n?.type===`pgmaps-tree-tiles`&&Ms&&!Ns){let t=e.data;try{Ms.applyTiles(t),js({type:`pgmaps-tree-tiles-applied`,generation:t.generation})}catch(e){console.error(`tree tiles`,e),js({type:`pgmaps-tree-tiles-applied`,generation:t.generation,error:String(e)})}}else if(n?.type===`pgmaps-camera`&&Array.isArray(n.position))Is=n,Ms&&!Ns&&Ms.setEye(Is);else if(n?.type===`pgmaps-capture`)$s(n,!0).then(e=>js(e,e.frames.flatMap(e=>[e.classes.buffer,e.screened.buffer,e.depth.buffer,...e.zones?[e.zones.buffer]:[]])),e=>js({type:`pgmaps-engine-capture`,id:typeof n.id==`string`?n.id:null,error:e instanceof Error?e.message:String(e)}));else if(n?.type===`pgmaps-render-options`)Ls=zt(n.options,Ls),Ms&&!Ns&&Ms.setRenderOptions(Ls);else if(n?.type===`pgmaps-environment`){let e=Po(n);if(!e)return;zs=!0,Rs=e,Ms&&!Ns&&Ms.setEnvironment(e)}});async function Xs(){for(;;){if(Ms&&!Ns&&!Ps)return Ms;if(!Ms&&!Ns&&!Ps)throw Error(Bs?`The scene failed to build: ${Bs}`:`No scene package to capture: send one first.`);await new Promise(e=>setTimeout(e,100))}}var Zs=Promise.resolve(),Qs={id:null,source:!1,done:0,total:0,perFrame:1,sentAt:0,begin(e,t){this.done=0,this.perFrame=Math.max(1,t),this.total=e*this.perFrame,this.sentAt=0},step(){if(!this.id||!this.source||!this.total)return;this.done=Math.min(this.total,this.done+1);let e=performance.now();if(e-this.sentAt<250&&this.done<this.total)return;this.sentAt=e;let t=`frame ${Math.min(this.total/this.perFrame,Math.floor((this.done-1)/this.perFrame)+1)} of ${this.total/this.perFrame}`;js({type:`pgmaps-capture-progress`,id:this.id,done:this.done,total:this.total,stage:t})}};function $s(e,t=!1){let n=Zs.then(async()=>{let n=ba(e);Gs(`capture`,`request`,void 0,{quality:String(n.quality??``),standStems:Number(n.final?.stand?.count??0)}),Qs.id=t?n.id:null,Qs.source=t;try{return await(await Xs()).capture(n)}finally{Qs.id=null,Qs.source=!1}});return Zs=n.catch(()=>void 0),n}async function ec(){let e=Os.get(`scene`);if(e)return(await fetch(e)).json();Ss.status(`choose a PGMaps scene package (forestry-scene-package.json)`);let t=document.getElementById(`file`);return t.hidden=!1,new Promise(e=>{t.onchange=async()=>{let n=t.files?.[0];if(n)try{let r=JSON.parse(await n.text());t.hidden=!0,e(r)}catch{Ss.status(`Could not read that file as JSON. Choose a PGMaps scene package.`),t.value=``}}})}function tc(e,t){let n=e=>{let n=ze(e,J(.2126,.7152,.0722)),r=P(Ts,Es,re(L.sub(Y)));return G(e,G(J(n,n,n),e,t.chroma).mul(t.tint),r)},r=t=>n(G(t,J(.78,.81,.86).mul(ze(t,J(.3,.59,.11)).mul(2).add(.55)),e.mul(.2))),i=e=>Z(e,0,1).mul(.3).add(.85);return{...Be(),tint:e=>pt(e).mul(.24).add(.88),cardValue:(e,t)=>t.w,impostorValue:(e,t)=>t.w,solidColour:e=>e.mul(J(.9,.86,.8)),cardColour:(e,t,n,a)=>r(e.mul(n).mul(i(a))),impostorColour:(e,t,n,a)=>r(e.mul(t).mul(n).mul(i(a))),bakeCardColour:e=>e}}async function nc(t,n){if(t?.format!==`pgmaps-forest-scene`||t.version!==1)throw Error(`Not a PGMaps forest scene package (v1).`);let r={...Ls},i=!1,c=null,u=new Wt,d=performance.now(),f=Ws();if(qs.build=f.ms,Os.has(`coverTest`)){let e=e=>e&&!e.cover?{...e,cover:xi(e)}:e;t={...t,terrain:e(t.terrain),farTerrain:e(t.farTerrain),skylineTerrain:e(t.skylineTerrain)}}if(Os.has(`burnTest`)){let e=Number(Os.get(`burnTest`))||2021,n=t.camera.position[0]+150,r=t=>t&&oi(t,n,e);t={...t,terrain:r(t.terrain),farTerrain:r(t.farTerrain),skylineTerrain:r(t.skylineTerrain)}}let p=vi(t);t=p.scene;let m=t.createdAt,{origin:h}=t,g=(e,t)=>Kr(Lo(e))??Kr(t?new Date(t):null),_=e=>g(e,m)??Kr(new Date),v=_(n),b=ii(t,p.rasters,v);t=b.scene,t.liveTreeTiles&&!t.trees.species.includes(`snag`)&&(t={...t,trees:{...t.trees,species:[...t.trees.species,Fr]},species:{...t.species,[Fr]:Rr}});let x=t.skylineTerrain?Ci(t.skylineTerrain):null;x?.posts&&(t={...t,skylineTerrain:x.grid});let C={posts:pi(p.rasters),stemsRemoved:p.removed,snags:b.snags,snagsFallen:b.fallen,skylineSeaPosts:x?.posts??0,test:Os.has(`coverTest`)};console.info(`pgmaps cover`,JSON.stringify(C));let T=p.rasters.length?mi(p.rasters,li):null;f.lap(`cover`);let E=(await navigator.gpu?.requestAdapter({powerPreference:`high-performance`}))?.limits,D=new I({canvas:Ss.canvas(),antialias:!1,powerPreference:`high-performance`,...E?{requiredLimits:{maxBufferSize:E.maxBufferSize,maxStorageBufferBindingSize:E.maxStorageBufferBindingSize,maxStorageBuffersPerShaderStage:E.maxStorageBuffersPerShaderStage,maxSampledTexturesPerShaderStage:E.maxSampledTexturesPerShaderStage}}:{}});if(await D.init(),!D.backend.isWebGPUBackend)throw Error(`this example needs WebGPU (compute)`);{let e=D.backend.device;Gs(`gpu`,`device`,void 0,{maxBufferSize:e.limits.maxBufferSize,maxStorageBinding:e.limits.maxStorageBufferBindingSize,maxTexture2D:e.limits.maxTextureDimension2D}),e.lost.then(e=>Gs(`gpu`,`device-lost`,void 0,{reason:String(e.reason),message:String(e.message).slice(0,300)})),e.addEventListener(`uncapturederror`,e=>Gs(`gpu`,`uncaptured-error`,void 0,{message:String(e.error?.message??e).slice(0,300)}))}let k=Ss.viewport();D.setPixelRatio(Math.min(k.pixelRatio,1.5)),D.setSize(k.width,k.height,!Ss.worker),D.shadowMap.enabled=!0,D.shadowMap.type=1,D.toneMapping=4,Ss.mount(D.domElement),f.lap(`device`);let A=new Ee,{camera:j}=t,M=new be(j.verticalFovDegrees,k.width/k.height,.3,3e4),N=new o,ee=Ss.worker?{enabled:!1,target:N,update:()=>M.lookAt(N),dispose:()=>{}}:new At(M,D.domElement);ee.enabled=!Os.has(`embed`)&&!Ss.worker;let P=j.projection,te=null,F=new lt,re=new lt,ie=()=>{},ae=e=>{if(i){c=e;return}P=e.projection,te=e.viewingGap??null;let t=Ve.degToRad(e.bearingDegrees),n=Ve.degToRad(e.pitchDegrees);M.position.set(e.position[0],e.position[2],-e.position[1]),e.verticalFovDegrees&&(M.fov=e.verticalFovDegrees),M.updateProjectionMatrix(),ie(),ee.target.copy(M.position).add(new o(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)).multiplyScalar(100)),ee.update()};ae(j);let R=so(t);f.lap(`terrain`);let{west:se,south:ce,east:le,north:ue}=R.ground.outer,de=Math.max(...[[se,ce],[se,ue],[le,ce],[le,ue]].map(([e,t])=>Math.hypot(e,t)))*1.02,B=us(A,R.heightAt,de);M.far=Math.max(3e4,B.skyScale+Math.hypot(j.position[0],j.position[1])+1e3),M.updateProjectionMatrix(),f.lap(`environment`);let pe=lo(t,R.bounds,R.farBounds,v);f.lap(`masks`);let me=Ai();ji(me,n.look??`via`,v);let ge=Xa(t),_e=e=>ha(e,j.position[0],j.position[1],R.heightAt(j.position[0],-j.position[1])),ve=It(ge?ge.trees:t.trees,ct),H=ve;A.add(H.group);let ye=ge?.extra??[],Se=t.liveTreeTiles?t.trees.species.flatMap((e,t)=>Ha.map(e=>({species:t,ratio:e}))):[],[U,Ce]=await Promise.all([xo({masks:pe,snow:B.snow,wet:B.wet,fadeShadow:e=>B.fadeShadow(e),coverGrade:me}),Xn({...t,trees:t.liveTreeTiles?ve.naniteTrees:_e(ve.naniteTrees)},1,[...ye,...Se])]);f.lap(`floorAndStand`),R.mesh.material=U,R.mesh.renderOrder=1,A.add(R.mesh);let Te=await Co(t,R.heightAt,B.snow);Te&&A.add(Te);let De=Lt(t.treated);De&&A.add(De),f.lap(`debris`);let ke=ko(t,R.waterLevels,{sunDir:B.lightDir,sunColour:B.sun.color});f.lap(`water`),ke&&A.add(ke.group);let Ae=ps();A.add(Ae.mesh);let je=Tr();Ya(je,n.look??`via`);let Ne=tc(B.snow,je),{types:Pe}=Ce,{fields:G,data:Fe,count:Ie}=t.trees,Re=G.indexOf(`x`),ze=G.indexOf(`y`),Be=(e,t)=>{let n=-1;for(let r=0;r<Ie;r++)n=Math.max(n,Math.hypot(Fe[r*G.length+Re]-e,Fe[r*G.length+ze]-t));return n>=0?n:null},Ue=V(.4),We=e=>({color:B.fogColour(e),factor:B.fogFactor(e)}),J={},qe=async e=>{let t=D.backend,n=async(n,r)=>{let i=Math.max(1,e.renderTarget.width>>r),a=Math.max(1,e.renderTarget.height>>r),o=Math.ceil(i*8/256)*256,s=t.device.createBuffer({size:o*a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),c=t.device.createCommandEncoder();c.copyTextureToBuffer({texture:t.get(n).texture,mipLevel:r},{buffer:s,bytesPerRow:o},{width:i,height:a}),t.device.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=sn(new Uint8Array(s.getMappedRange()));return s.unmap(),s.destroy(),l},r=async e=>[await n(e,0),await n(e,1),await n(e,4),await n(e,8)];return{tiles:e.views,scales:sn(e.coverage.scales),albedo:await r(e.texture),normals:await r(e.normals)}},Je=(e,t)=>{if(Os.get(`bake`)===`plain`)return t();let n=[e.renderTarget,e.normalsTarget],r={target:D.getRenderTarget(),colour:D.getClearColor(new w),alpha:D.getClearAlpha()};D.setClearColor(0,0);for(let e of n)D.setRenderTarget(e),D.clear();D.setRenderTarget(r.target),D.setClearColor(r.colour,r.alpha);for(let e of n)e.texture.generateMipmaps=!1;let i=D,a=D.render.bind(D),o=!1;i.clearDepth=()=>{o=!0},i.render=(e,t)=>{if(!o)return a(e,t);o=!1;let n=[D.autoClear,D.autoClearColor,D.autoClearDepth,D.autoClearStencil];D.autoClear=!0,D.autoClearColor=!1,D.autoClearDepth=!0,D.autoClearStencil=!1;try{return a(e,t)}finally{[D.autoClear,D.autoClearColor,D.autoClearDepth,D.autoClearStencil]=n}};try{t()}finally{delete i.clearDepth,delete i.render;let e=D.backend;for(let t of n)t.texture.generateMipmaps=!0,e.generateMipmaps(t.texture)}},Ye=async(e,n,{lap:r,ms:i})=>{let a=e===Ce&&t.liveTreeTiles?{...e.instances,capacity:Va}:e.instances,o=new Ut(D,e.types,a,e.textures,Ne);o.u.maxDist.value=n,o.u.tau.value=Number(Os.get(`tau`)??2),o.group.traverse(e=>{e instanceof Me&&!e.castShadow&&(e.material.receivedShadowNode=O(B.fadeShadow(Ue)))}),o.group.add(o.sw.buildResolveMesh({fadeShadow:e=>B.fadeShadow(Ue,e),fog:We}));let s=we(e.types.length),c=o.buildImpostorMesh(s,e.types.map(()=>({side:[1,1,1],top:[1,1,1]})));return c.receiveShadow=!0,c.material.receivedShadowNode=O(B.fadeShadow(Ue)),o.group.add(c,o.splats.build(s,{fadeShadow:e=>B.fadeShadow(Ue,e),shadow:e=>B.fadeShadow(Ue,e),fog:We}),o.buildImpostorShadowMesh(s)),r(`naniteRenderer`,{types:e.types.length,atlasW:s.renderTarget.width,atlasH:s.renderTarget.height,samples:s.renderTarget.samples??0}),Je(s,()=>Oe(D,s,e.types,{bark:e.textures.bark,leaf:e.textures.leaf,barkLayers:e.barkLayers,leafLayers:e.leafLayers,leafAlpha:l(e.textures.leaf,He(`uv`,`vec2`))},Ne,o.u.impostorPx.value)),r(`impostorBake`),await D.backend.device.queue.onSubmittedWorkDone(),r(`impostorBakeGpu`),await fe(D,s,Ge),r(`impostorCoverage`),s.coverage.ms&&(i.coverageReadback=Math.round(s.coverage.ms.readback),i.coverageWork=Math.round(s.coverage.ms.work)),Os.has(`atlasdigest`)&&(J[e===Ce?`live`:`final`]=await qe(s)),o.impostorsBaked(s,e.types.map(()=>[1,1])),o.splats.enabled.value=1,{nanite:o,atlas:s}},Xe=await Ye(Ce,Math.max(9e3,(Be(j.position[0],j.position[1])??0)+1500),f),Y=Xe.nanite,Ze=Xe.atlas,X=Y;A.add(X.group);let Z=null,Qe=new Map,$e=0,et=new Ke(1,1,{type:y,samples:1,depthBuffer:!0});et.depthTexture=new _t(1,1,oe),X.setDepthSource(et.depthTexture,1);let nt=new Ot(D,et.depthTexture,B.sunDir,{enabled:Os.get(`rays`)!==`0`}),rt=new wt(D,et,1,{enabled:Os.get(`taa`)!==`0`,extra:nt.at}),it=new a(D,Le(rt.displayNode,1)),Q=new ne,ot=0,st=0,ut=()=>{if(i)return;let e=Ss.viewport(),t=ms(P,e.width,e.height);Math.min(e.pixelRatio,1.5)*r.resolutionScale!==D.getPixelRatio()&&(D.setPixelRatio(Math.min(e.pixelRatio,1.5)*r.resolutionScale),ot=0),M.aspect=t.aspect,M.updateProjectionMatrix(),(ot!==t.width||st!==t.height)&&(D.setSize(t.width,t.height,!Ss.worker),D.getDrawingBufferSize(Q),et.setSize(Q.x,Q.y),ot=t.width,st=t.height),Ss.place(D.domElement,t)},dt=()=>{X.frustumCulling=r.frustumCulling,H.culling(r.frustumCulling);for(let e of[De,Z?.group])e?.traverse(e=>{e instanceof Me&&(e.frustumCulled=r.frustumCulling)})},ft=e=>{i||(r={...e},dt(),ut())};ie=ut;let pt=Ss.onResize(ut);ut();let mt=null,ht=!1,gt=n,vt=e=>{gt=e;let n=mt=B.apply(e,t.origin);Ya(je,e.look??`via`),ji(me,e.look??`via`,_(e)),Ae.set(e.weather===`rain`||e.weather===`snow`?e.weather:null),ke?.update(),ke?.setLook({windMs:e.windMs??0,look:e.look??`via`,full:ht});let r=B.skyReport();$.environment={...e,...r,sunElevation:+n.elevation.toFixed(2),sunAzimuth:+n.azimuth.toFixed(2)}},yt=new o,bt=0,xt=0,St=!1,Tt=!1,Et=0,kt=performance.now(),jt=!1,Mt=null,Nt=0,Pt=performance.now(),$={frames:0,nanite:X,camera:M,controls:ee,scene:A,ready:!1,residual:Ce.residual,buildMs:0,environment:null,cover:C,timing:qs,atlasDigests:J,debug:{envr:B,rays:nt,taa:rt,terrain:R,reliefSteps:Dt,noShadows:!1,noRays:!1}};Ss.expose({pgmaps:$}),vt(n),dt();let Ft=performance.now(),Rt,Bt=(e,n)=>{M.updateMatrixWorld(),Ne.viewer.copy(M.position);let a=i?null:te;if(F.set(M.position.x,M.position.z,0,0),a){let e=Ve.degToRad(a.bearingDegrees);re.set(Math.sin(e),-Math.cos(e),a.lengthMeters,Math.cos(Ve.degToRad(a.halfAngleDegrees)))}else re.set(0,0,0,1);X.u.viewingEye.value.copy(F),X.u.viewingWedge.value.copy(re),H.viewingGap(F,re),Z?.u.gapEye.value.copy(F),Z?.u.wedge.value.copy(re),Z&&t.liveTreeTiles&&(Z.u.canopySkylight.value=.85*B.hemi.intensity),Ct.value.copy(M.position),Ae.update(e,M.position);let o=$.debug,c=B.frame(D,M,n&&!o.noShadows);nt.enabled=n&&Os.get(`rays`)!==`0`&&B.raysOn()&&!o.noRays,n?rt.jitter(M,Q.x,Q.y):(M.updateProjectionMatrix(),ct.value.set(0,0)),s.value=0;let l=M.position.y-R.heightAt(M.position.x,M.position.z);X.sw.idle=X.splats.idle=l<(X.sw.idle?2e3:1400);let u=Z?.update(M,Q.y,Vt(r,Q.y,Rt));H.transition(u,M.position),X.frustumCulling=r.frustumCulling,X.update(M,Q,e,c?B.sun.shadow.camera:null),D.setRenderTarget(et),M.layers.set(0),D.render(A,M),X.occlusion(M,Q.x,Q.y),X.rasterize(M,Q.x,Q.y);let d=D.autoClear;D.autoClear=!1,B.sun.shadow.needsUpdate=!1,M.layers.set(2),D.render(A,M),M.layers.set(0),D.autoClear=d},Ht=e=>{if($.queue=u.stats(),Tt||St)return;Tt=!0,D.setAnimationLoop(null);let t=`GPU completion failed: ${e instanceof Error?e.message:String(e)}`;Bs=t,$.error=t,$.lastError=t,$.queue=u.stats(),Ss.status(t),js({type:`pgmaps-engine-error`,message:t})},Gt=()=>{if(Tt||St)return;let e=performance.now();if(ee.update(),!u.allow(e,r.maxFps,r.maxInFlight))return;$.frames++,Nt=Nt?Nt*.9+1e3/Math.max(1,e-Pt)*.1:60,Pt=e;let n=(e-Ft)/1e3;Bt(n,!0),nt.render(M,Q.x,Q.y),rt.resolve(M,yt),D.setRenderTarget(null),it.render(),u.submitted(qt.queue.onSubmittedWorkDone(),e,()=>performance.now(),Ht),$.renderOptions={...r},$.queue=u.stats(),$.rendererInfo={memory:{...D.info.memory},render:{...D.info.render}},$.frames===1?(f.lap(`firstFrame`),$.buildMs=Math.round(performance.now()-d),js({type:`pgmaps-engine-ready`,generation:t.liveTreeTiles?.generation})):jt&&js({type:`pgmaps-engine-ready`,generation:t.liveTreeTiles?.generation}),jt=!1,n-bt>.5&&!Mt&&(bt=n,Mt=X.readStats().then(e=>{if(Mt=null,e&&!St&&(Ss.status(`${t.trees.count.toLocaleString()} stems, ${Pe.length} tree types (${Ce.residual.lines.length-Pe.length} species)\ndrawn: ${e.instances.toLocaleString()} as clusters, ${e.impostors.toLocaleString()} impostors, ${(e.splats??0).toLocaleString()} splats\ncrown width off by ${(Ce.residual.mean*100).toFixed(1)}% mean, ${(Ce.residual.p90*100).toFixed(1)}% p90`),$.ready=$.frames>10,n-xt>=1)){xt=n;let i=performance.now(),a=(u.completed-Et)*1e3/Math.max(1,i-kt);Et=u.completed,kt=i,js({type:`pgmaps-engine-stats`,completedFps:Math.round(a),drawn:e.instances+e.impostors+H.count,fps:Math.round(Nt),clusters:e.instances,impostors:e.impostors,splats:e.splats??0,stems:t.liveTreeTiles?$e:t.trees.count,treeTiles:{count:Qe.size,instances:$e},crownErrorMean:+Ce.residual.mean.toFixed(4),crownErrorP90:+Ce.residual.p90.toFixed(4),sun:mt,environment:B.skyReport(),renderOptions:r,queue:u.stats(),rendererInfo:$.rendererInfo,representation:{components:H.count,componentChunks:H.chunks,componentDraws:H.draws,componentChunkMeters:H.chunkMeters,binnedTrees:ve.naniteTrees.count,topology:`instanced dimensional envelopes / binned ez-tree`}})}},()=>Mt=null))},Kt=Math.max(1,Number(Os.get(`captureFrames`)??24)),qt=D.backend.device,Jt=D.backend,Zt=new Ke(1,1,{depthBuffer:!1}),Qt=e=>new o(e[0]/255,e[1]/255,e[2]/255),$t=q(new o),en=e=>W(L.x.sub(e.west).div(e.east-e.west),L.z.add(e.north).div(e.north-e.south)),tn=e=>e.x.greaterThanEqual(0).and(e.x.lessThanEqual(1)).and(e.y.greaterThanEqual(0)).and(e.y.lessThanEqual(1)),nn=en(R.bounds),rn=R.farBounds,an=rn?en(rn):null,on=R.skylineBounds,cn=on?en(on):null,ln=()=>{let e=()=>new S(new Uint8Array(4),1,1),t=K(e(),nn),n=an?K(e(),an):null,r=cn?K(e(),cn):null,i=q(new o),a=new at({fog:!1}),s=r&&cn?z(tn(cn),r.rgb,i):i;a.colorNode=z(tn(nn),t.rgb,n&&an?z(tn(an),n.rgb,s):s);let c=[],l=[{bounds:R.bounds},...n&&rn?[{bounds:rn,maxSide:4096,minTexel:2}]:[],...r&&on?[{bounds:on,maxSide:4096,minTexel:10}]:[]],u=null;return{material:a,set:(e,a)=>{let o=wa(l,e,a);if(u?.key===o)return u.set;u=null;for(let e of c)e.dispose();c=[];let s=e=>{let t=new S(e.data,e.width,e.height);return t.magFilter=t.minFilter=he,t.generateMipmaps=!1,t.needsUpdate=!0,c.push(t),t},d=l.map(t=>Ca(t.bounds,e,a,t.maxSide,t.minTexel));return t.value=s(d[0]),i.value.copy(Qt(e)),n&&rn&&(n.value=s(d[1])),r&&on&&(r.value=s(d[d.length-1])),u={key:o,set:{cut:d[d.length-1].cut,rasters:d}},u.set},colour:a.colorNode,rest:i}},un=ln(),dn=ln();if(f.lap(`frameSetup`),ge)try{Z=await Za({renderer:D,scene:t,plan:ge,terrain:R,types:Pe,atlas:Ze,extraTypes:t.liveTreeTiles?new Map([...Ce.extraTypes].map(([e,[t]])=>[e,[t]])):Ce.extraTypes,snow:B.snow,grade:je,receivedShadow:()=>O(B.fadeShadow(Ue)),drape:{colour:un.colour,rest:un.rest,vegetation:Y.u.classColour},cover:pe.cover,viewYear:me.viewYear}),A.add(Z.group),Z.setLook(gt.look??`via`),dt(),$.farForest=Z.stats}catch(e){console.error(`far forest`,e),$.farForestError=e instanceof Error?e.message:String(e)}f.lap(`farForest`);let fn=new at({fog:!1,side:2});fn.colorNode=$t;let pn=ke?ke.group.children.filter(e=>e instanceof Me):[],mn=new Float32Array(ve.naniteTrees.count?Ce.instances.a.length/2:0);for(let e=0;e<mn.length/2;e++)mn[e*2]=Ce.instances.a[e*4],mn[e*2+1]=-Ce.instances.a[e*4+2];let hn=(t.water??[]).filter(e=>e?.rings?.[0]?.length>=3).map(e=>{let t=e.rings[0].map(e=>e[0]),n=e.rings[0].map(e=>e[1]);return{rings:e.rings,box:[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}}),gn=(e,t)=>hn.some(({rings:[n,...r],box:i})=>e>=i[0]&&t>=i[1]&&e<=i[2]&&t<=i[3]&&co(e,t,n)&&!r.some(n=>co(e,t,n))),_n=new Map(t.trees.species.map((e,t)=>{let n=Ce.extraTypes.get(t)??[],r=[...new Set([...ye,...Se].filter(e=>e.species===t).map(e=>Yt(e.ratio)))];return[e,n.map((e,t)=>({type:e,ratio:Xt(r[t])}))]})),vn=e=>{if(t.liveTreeTiles?.generation!==e.generation||St||i)return;let n=new Map(Qe);for(let t of e.remove)n.delete(t);let r=[...n.values()].reduce((e,t)=>e+t.a.length/4,0);for(let i of e.add){let a=[...e.fields],o={fields:a,species:[...e.species],count:i.data.length/a.length,data:Array.from(i.data)},s=ri(T?_i(o,T).table:o,p.rasters,v,e=>t.species?.[e]?.crownRatio).table,c=Ua({x:i.x,y:i.y},s,_n,(e,t)=>R.heightAt(e,-t),gn);c.a.length===0||r+c.a.length/4>1e5||(n.set(za(i.x,i.y),c),r+=c.a.length/4)}let a=new Float32Array(r*4),o=new Float32Array(a.length),s=0;for(let e of n.values())a.set(e.a,s),o.set(e.b,s),s+=e.a.length;Y.setActiveInstances(a,o),Z?.u.detail?.set(n.values()),Qe=n,$e=r},yn=G.indexOf(`height`),bn=null;if(yn>=0)for(let e=0;e<Ie;e++)bn=Math.max(bn??0,Fe[e*G.length+yn]);let xn=t=>{let n=t===`zones`,r=e=>e===R.mesh||(e===X.group||e===H.group||e===Z?.group)&&t===`screened`||e===ke?.group&&!n,i=A.children.filter(t=>t.visible&&!(t instanceof e)&&!r(t)),a={debug:X.u.debug.value,extinction:B.extinction.value,sun:B.sun.intensity,hemi:B.hemi.intensity,terrain:R.mesh.material,water:pn.map(e=>e.material),clear:D.getClearColor(new w),alpha:D.getClearAlpha()};for(let e of i)e.visible=!1;H.flat(!0),X.u.debug.value=7,Z&&(Z.u.flat.value=1),B.extinction.value=0,B.sun.intensity=B.hemi.intensity=0,R.mesh.material=n?dn.material:un.material;for(let e of pn)e.material=fn;return D.setClearColor(0,0),()=>{for(let e of i)e.visible=!0;H.flat(!1),X.u.debug.value=a.debug,Z&&(Z.u.flat.value=0),B.extinction.value=a.extinction,B.sun.intensity=a.sun,B.hemi.intensity=a.hemi,R.mesh.material=a.terrain,pn.forEach((e,t)=>e.material=a.water[t]),D.setClearColor(a.clear,a.alpha)}},Sn=()=>Promise.race([qt.queue.onSubmittedWorkDone(),new Promise(e=>setTimeout(e,2e3))]),Cn=(e,t,n)=>{let r=new OffscreenCanvas(t,n);return r.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),r.convertToBlob({type:`image/png`})},wn=180/Math.PI,Tn=async(e,t)=>{let n=D.readRenderTargetPixelsAsync(et,0,0,e,t),r=Jt.copyTextureToBuffer(et.depthTexture,0,0,e,t,0);return{halfs:await n,raw:await r}},En=async(e,t,n,r=Kt,i=0)=>{let a=Sa(e,t);M.position.set(...a.position),M.up.set(...a.up),M.lookAt(...a.target),M.fov=a.fov,M.aspect=a.aspect,M.updateProjectionMatrix(),M.updateMatrixWorld();let{width:s,height:c}=t;Q.set(s,c),et.setSize(s,c),Zt.setSize(s,c),rt.size=new ne(s,c),rt.reset=!0;let l=performance.now(),u=0;for(let e=0;e<i+r;e++)e===i&&i&&(rt.reset=!0),u=(performance.now()-Ft)/1e3,Bt(u,!0),nt.render(M,s,c),rt.resolve(M,yt),await Sn(),Qs.step();D.setRenderTarget(Zt),it.render(),D.setRenderTarget(null);let d=await D.readRenderTargetPixelsAsync(Zt,0,0,s,c),f=performance.now(),p=async(e,t)=>{let n=xn(e);try{for(let e=0;e<t;e++)Bt(u,!1),await Sn();return await Tn(s,c)}finally{n()}},m=await p(`screened`,2),h=performance.now(),g=await p(`ground`,1),_=n?await p(`zones`,1):null,v=performance.now(),y=Da(m.raw,s,c,M.near,M.far,Ta(s,4,4)),b=Oa(m.halfs,s,c,y,Ta(s,8,2)),x=e=>Oa(e.halfs,s,c,Da(e.raw,s,c,M.near,M.far,Ta(s,4,4)),Ta(s,8,2)),S=x(g),C=_?x(_):void 0,w=ka(d,s,c,4,Ta(s,4,1),new Uint8ClampedArray(s*c*4)),T=await Cn(w,s,c),E=M.getWorldDirection(new o);return{frame:{width:s,height:c,image:T,classes:S,screened:b,depth:y,...C?{zones:C}:{},camera:{position:[M.position.x,-M.position.z,M.position.y],bearingDegrees:(Math.atan2(E.x,-E.z)*wn+360)%360,pitchDegrees:Math.asin(Math.max(-1,Math.min(1,E.y)))*wn,horizontalFovDegrees:2*Math.atan(Math.tan(M.fov/wn/2)*M.aspect)*wn,verticalFovDegrees:M.fov,near:M.near,far:M.far}},timing:{imageMs:Math.round(f-l),screenedMs:Math.round(h-f),bareMs:Math.round(v-h),readMs:Math.round(performance.now()-v)}}},Dn=null,On=e=>e.traverse(e=>{e instanceof Me&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e.dispose()))}),kn=(e,t)=>sn({fields:e.fields,species:e.species,count:e.count,radiusMeters:e.radiusMeters,bearings:e.bearings,eye:t,data:e.data}),An=async(e,n)=>{Gs(`final-stand`,`begin`,void 0,{standStems:e.count,packageStems:(ge?ge.trees:t.trees).count,radiusM:Math.round(e.radiusMeters)});let r=performance.now(),i=kn(e,n);if(Gs(`final-stand`,`key`,Math.round(performance.now()-r)),qs.capture.standKey=Math.round((performance.now()-r)*10)/10,Dn?.key===i)return Dn;Dn&&(On(Dn.nanite.group),On(Dn.components.group),Dn.atlas.renderTarget.dispose(),Dn.atlas.normalsTarget.dispose()),Dn=null;let a=Ws(`final-stand`);qs.finalStand=a.ms;let o=pa(ge?ge.trees:t.trees,e,n,(e,t,n)=>e===`z`?R.heightAt(t,-n):e===`tone`?.5:NaN);a.lap(`merge`,{stems:o.count,standStems:e.count,radiusM:Math.round(e.radiusMeters)});let s=T?_i(o,T):{table:o,removed:0};a.lap(`thin`);let c=ri(s.table,p.rasters,v,e=>t.species?.[e]?.crownRatio).table;a.lap(`snags`),$.finalCoverRemoved=s.removed,Gs(`final-stand`,`components-begin`,void 0,{merged:c.count});let l=It({fields:c.fields,species:c.species,count:c.count,data:Array.from(c.data),ids:c.ids?Array.from(c.ids):void 0},ct),u=await Xn({...t,trees:_e(l.naniteTrees)},1);a.lap(`buildStand`,{components:l.count,naniteStems:l.naniteTrees.count,types:u.types.length});let{nanite:d,atlas:f}=await Ye(u,Math.max(9e3,e.radiusMeters+1500,Y.u.maxDist.value),a);d.setDepthSource(et.depthTexture,1);let m=new Float32Array(l.naniteTrees.count?u.instances.a.length/2:0);for(let e=0;e<m.length/2;e++)m[e*2]=u.instances.a[e*4],m[e*2+1]=-u.instances.a[e*4+2];return Dn={key:i,nanite:d,atlas:f,components:l,stems:c.count,stemXY:m},a.lap(`finish`),Dn},jn=e=>{e!==X&&(A.remove(X.group,H.group),H=e===Y?ve:Dn.components,A.add(H.group),H.culling(r.frustumCulling),X=e,A.add(X.group),$.nanite=X)},Mn=rt.u,Nn=null,Pn=e=>{let t=Fn(e),n=Nn=t.then(()=>void 0,()=>void 0).then(()=>{Nn===n&&(Nn=null)});return t},Fn=async e=>{for(;!St&&!Tt&&$.frames<3;)await new Promise(e=>setTimeout(e,50));if(St)throw Error(`The scene was replaced before the capture.`);if(Tt)throw Error(Bs??`The GPU backend failed.`);D.setAnimationLoop(null),i=!0,await u.drain(),await Mt?.catch(()=>void 0);let n={...r},a={position:M.position.clone(),quaternion:M.quaternion.clone(),up:M.up.clone(),fov:M.fov,aspect:M.aspect,size:Q.clone(),taaSize:rt.size,prepass:Y.leafPrepass.mode,impMin:xe.value,impExact:tt.value,maxWeight:Mn.maxWeight.value};r=zt(e.renderOptions,r);let o={...r};dt();try{let n=e.final,r=Ws(`capture`);qs.capture=r.ms,Qs.begin(e.frames.length,n?ws+n.samples:Kt);let i=performance.now(),a=null;if(n){if(Rt=n.canopyCutoffPx,n.stand){let t=await An(n.stand,[e.position[0],e.position[1]]);jn(t.nanite),Z?.hide({eye:[e.position[0],e.position[1]],radius:n.stand.radiusMeters,bearings:n.stand.bearings})}B.setShadowHalf(Ds),ht=!0,vt(gt)}r.lap(`finalStand`);let s={position:M.position.clone(),quaternion:M.quaternion.clone(),up:M.up.clone(),fov:M.fov,aspect:M.aspect,size:Q.clone(),taaSize:rt.size,prepass:X.leafPrepass.mode,impMin:xe.value,impExact:tt.value,maxWeight:Mn.maxWeight.value},{cut:c,rasters:l}=un.set(e.classes.terrain,e.classes.layers),u=e.zones?dn.set(e.zones.terrain,e.zones.layers).cut:[];r.lap(`classRasters`);let d=performance.now(),f=Fa({stems:X===Y?mn:Dn.stemXY,rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:gn});X.setInstanceClasses(f.rgb);let p=Fa({stems:H.xy,rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:gn});H.setClasses(p.rgb);for(let[e,t]of Object.entries(p.counts))f.counts[e]=(f.counts[e]??0)+t;Z?.setClasses({rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:gn}),$.lastStemClasses={counts:f.counts,ms:Math.round(performance.now()-d)},$t.value.copy(Qt(e.classes.water)),X.u.classColour.value.copy(Qt(e.classes.vegetation)),r.lap(`stemClasses`);let g=[],_=[],v={drawn:0,invented:0,filled:0,far:0,beyondTrees:0},[y,b]=e.position,x=Be(y,b),S={components:H.count,binnedTrees:H.naniteTrees.count,topology:`instanced dimensional envelopes / binned ez-tree`};try{X.leafPrepass.mode=!1,tt.value=1,xe.value=.01,n&&(Mn.maxWeight.value=Math.max(1,n.samples-1));for(let t of e.frames){let{frame:r,timing:i}=n?await En(e.position,t,!!e.zones,n.samples,ws):await En(e.position,t,!!e.zones);g.push(r),_.push(i),Aa(e.position,t,r.depth,4,(e,t)=>{v.drawn++;let n=R.ground.sourceAt(e,t);n===`invented`?v.invented++:n===`filled`?v.filled++:n===`farTerrain`&&v.far++,(x===null||Math.hypot(e-y,t-b)>x)&&v.beyondTrees++})}}finally{M.position.copy(s.position),M.quaternion.copy(s.quaternion),M.up.copy(s.up),M.fov=s.fov,M.aspect=s.aspect,M.updateProjectionMatrix(),M.updateMatrixWorld(),Q.copy(s.size),et.setSize(Q.x,Q.y),rt.size=s.taaSize,rt.reset=!0,X.leafPrepass.mode=s.prepass,tt.value=s.impExact,xe.value=s.impMin,X.setInstanceClasses(null),H.setClasses(null),Z?.setClasses(null),Mn.maxWeight.value=s.maxWeight,n&&(a={samples:n.samples,stems:X===Y?ve.naniteTrees.count+H.count:Dn.stems,canopyCutoffMeters:Z?Math.round(Z.cutoff()):null,millis:Math.round(performance.now()-i)},jn(Y),Z?.hide(null),B.setShadowHalf(null),Rt=void 0,ht=!1,vt(gt)),r.lap(`frames`)}let C=R.ground.outer,{missing:w,missingDetail:T}=Na({seen:v,realGroundMeters:Math.max(0,Math.min(y-C.west,C.east-y,b-C.south,C.north-b)),farTerrain:!!R.farBounds,skylineTerrain:!!R.skylineBounds,treeReachMeters:x,stems:Ie,cut:c,zonesCut:u});return{type:`pgmaps-engine-capture`,engine:ks,id:e.id,version:Cs,frames:g,scene:{createdAt:m??null,origin:h??null},environment:{...gt,...B.skyReport(),sun:mt},dissolve:{requestedPixels:n?.canopyCutoffPx??o.dissolvePixels,mode:o.dissolveMode,referenceHeight:o.dissolveReferenceHeight,cutoffMeters:Z?.cutoff()??null,patchRadiusMeters:qa,eyeOffsetMeters:Math.hypot(y-t.camera.position[0],b-t.camera.position[1]),guardMeters:90},renderOptions:o,canopyCutoffMeters:a?.canopyCutoffMeters??Z?.cutoff()??null,representation:S,maxTreeHeightMeters:bn,missing:w,missingDetail:T,stemClasses:f.counts,timings:_,final:a}}finally{if(M.position.copy(a.position),M.quaternion.copy(a.quaternion),M.up.copy(a.up),M.fov=a.fov,M.aspect=a.aspect,M.updateProjectionMatrix(),M.updateMatrixWorld(),Q.copy(a.size),et.setSize(Q.x,Q.y),rt.size=a.taaSize,rt.reset=!0,xe.value=a.impMin,tt.value=a.impExact,Mn.maxWeight.value=a.maxWeight,Y.leafPrepass.mode=a.prepass,X.setInstanceClasses(null),H.setClasses(null),H.flat(!1),Z?.setClasses(null),Z&&(Z.u.flat.value=0),Rt=void 0,jn(Y),Z?.hide(null),B.setShadowHalf(null),ht=!1,r=n,i=!1,ft(Ls),vt(gt),c){let e=c;c=null,ae(e)}!St&&!Tt&&D.setAnimationLoop(Gt)}};return $.capture=e=>$s(e),$.syntheticStand=(e,n=700)=>{let r=Math.min(...e.frames.map(e=>e.bearingDegrees-e.horizontalFovDegrees/2-2)),i=Math.max(...e.frames.map(e=>e.bearingDegrees+e.horizontalFovDegrees/2+2));return ma(t.trees,[e.position[0],e.position[1]],Number(Os.get(`standRadius`)??6500),[r,i],n)},D.setAnimationLoop(Gt),{setEye:ae,applyTiles:vn,setEnvironment:vt,setRenderOptions:ft,capture:Pn,sameAs:(e,t)=>{let r=g(t,e.createdAt);return!Tt&&r!==null&&r===v&&(t.look??`via`)===(n.look??`via`)},again:async e=>{await Nn,m=e.createdAt,ae(e.camera),rt.reset=!0,$.reused=(typeof $.reused==`number`?$.reused:0)+1,jt=!0},teardown:async()=>{St=!0,D.setAnimationLoop(null),await Mt?.catch(()=>void 0),pt(),ee.dispose(),await D.dispose(),Ss.unmount(D.domElement)}}}async function rc(e){let t=async(e,t,n)=>{let r=new OffscreenCanvas(t,n);return r.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),URL.createObjectURL(await r.convertToBlob({type:`image/png`}))};return Promise.all(e.frames.map(async e=>{let{width:n,height:r,depth:i,classes:a}=e,o=new Uint8ClampedArray(n*r*4),s=0;for(let e of i)s=Math.max(s,e);for(let e=0;e<n*r;e++){let t=i[e]>0?255-230*Math.log(1+i[e])/Math.log(1+s):0;o.set([t,t,t,255],e*4)}let c=await createImageBitmap(e.image),l=new OffscreenCanvas(n,r).getContext(`2d`);l.drawImage(c,0,0);let u=l.getImageData(0,0,n,r),d=e=>a[e*4]<<16|a[e*4+1]<<8|a[e*4+2]|(a[e*4+3]?1<<24:0);for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=e*n+t;(t+1<n&&d(i)!==d(i+1)||e+1<r&&d(i)!==d(i+n))&&u.data.set([255,0,255,255],i*4)}return{image:URL.createObjectURL(e.image),classes:await t(new Uint8ClampedArray(a),n,r),depth:await t(o,n,r),overlay:await t(u.data,n,r)}}))}async function ic(){for(;!(Ms&&Vs&&globalThis.pgmaps?.ready);)await new Promise(e=>setTimeout(e,250));let e=Vs.camera,t=e.bearingDegrees*Math.PI/180,n=Number(Os.get(`captureAhead`)??150),r=e.position[0]+Math.sin(t)*n,i=e.position[1]+Math.cos(t)*n,a=[[r-100,i-100],[r+100,i-100],[r+100,i+100],[r-100,i+100]],o={type:`pgmaps-capture`,id:`capture-test-${Date.now().toString(36)}`,position:e.position,frames:[{bearingDegrees:e.bearingDegrees,pitchDegrees:e.pitchDegrees,horizontalFovDegrees:60,verticalFovDegrees:2*Math.atan(540/960*Math.tan(60*Math.PI/360))*180/Math.PI,width:960,height:540}],classes:{terrain:[96,96,96],layers:[{id:`test-square`,rgb:[0,90,255],polygons:[[a]]}],vegetation:[255,255,255],water:[255,128,0]}};try{let e=await $s(o),t=await rc(e);Object.assign(globalThis.pgmaps,{lastCaptureRequest:o,lastCapture:e,captureUrls:t}),console.info(`captureTest`,e.timings,t)}catch(e){console.error(e),Object.assign(globalThis.pgmaps,{lastCaptureError:e instanceof Error?e.message:String(e)})}}Os.has(`captureTest`)&&ic(),Ss.expose({pgmapsCaptureUrls:rc}),Os.has(`scene`)||!As?ec().then(Js,Ys):(Ss.status(`waiting for a scene from the parent page`),js({type:`pgmaps-engine-hello`,accepts:[...hs,`viewing-gap-v1`,`live-tree-tiles-v1`]}));