import{$n as e,$t as t,An as n,Bn as r,Bt as i,Cn as a,Cr as o,D as s,Dt as c,E as l,En as u,Et as d,Fn as f,G as p,Gt as m,Hn as h,Ht as g,It as _,J as v,Jn as y,K as b,Kn as x,Kt as S,Ln as C,Lt as w,Mn as T,Mt as E,Nn as D,Nt as O,O as k,On as A,Ot as j,P as M,Pn as N,Q as P,Qn as F,Qt as I,Rn as ee,S as te,Sr as L,Tn as ne,Tt as re,Un as ie,Vt as R,W as ae,Wn as oe,Wt as se,X as z,Xn as ce,Yn as le,Yt as B,Z as ue,Zn as de,Zt as fe,_ as pe,_r as V,_t as H,an as me,ar as he,at as ge,bn as _e,br as ve,bt as ye,cn as be,cr as xe,d as Se,dr as Ce,er as U,fn as W,fr as we,g as Te,gn as Ee,gr as De,gt as Oe,h as ke,hr as Ae,ht as je,in as Me,ir as Ne,jn as Pe,kn as Fe,kt as G,lt as Ie,m as Le,mn as Re,mr as ze,mt as Be,n as Ve,nn as He,nr as Ue,nt as We,on as K,or as Ge,ot as Ke,p as qe,pn as q,pr as Je,pt as J,qn as Ye,r as Xe,rr as Ze,rt as Qe,sn as $e,sr as et,st as tt,t as nt,tn as rt,tr as Y,u as it,un as X,ur as at,ut as ot,v as st,vn as ct,vr as lt,vt as ut,w as dt,wr as ft,x as pt,xn as mt,xr as ht,xt as gt,yn as _t,yr as vt,yt,zn as bt,zt as Z}from"./nanite-lib-DZsrv0t4.js";import{a as xt,c as St,d as Ct,f as wt,g as Tt,i as Et,l as Dt,o as Ot,p as kt,r as At,t as jt,u as Mt}from"./warmup-DIewCnls.js";import{t as Nt}from"./OrbitControls-BThpa3Jw.js";var Pt=(e,t,n)=>({branch:{angle:{1:e},children:{0:110},gnarliness:{0:.03,1:.06}},leaves:{count:t,size:n,angle:22,sizeVariance:.25}}),Ft={pine:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.92,.86,.8],leafTint:[.7,.78,1.05],options:Pt(98,16,2.4),seed:101},spruce:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.72,.68,.66],leafTint:[.5,.64,1.12],options:Pt(118,22,2.3),seed:202},fir:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.78,.78,.8],leafTint:[.42,.57,1.02],options:Pt(124,22,2.1),seed:303},douglasFir:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.8,.68,.6],leafTint:[.6,.72,.98],options:Pt(110,18,2.6),seed:404},aspen:{preset:`Aspen Large`,conifer:!1,bark:`birch`,leaf:`aspen`,barkTint:[.9,.95,.86],leafTint:[.4,.74,.82],options:{leaves:{count:22}},seed:505},birch:{preset:`Aspen Large`,conifer:!1,bark:`birch`,leaf:`ash`,barkTint:[1,1,1],leafTint:[.9,.9,.86],options:{branch:{angle:{1:38}},leaves:{count:24,size:2.6}},seed:606},hemlock:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.76,.7,.67],leafTint:[.44,.6,.94],options:Pt(132,24,2.2),seed:808},blackSpruce:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.61,.59,.59],leafTint:[.4,.55,.98],options:Pt(115,20,1.8),seed:909},cottonwood:{preset:`Aspen Large`,conifer:!1,bark:`oak`,leaf:`aspen`,barkTint:[.82,.83,.75],leafTint:[.52,.82,.74],options:{branch:{angle:{1:48}},leaves:{count:28,size:3.3}},seed:1010},snag:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.36,.33,.37],leafTint:[.3,.3,.3],options:{branch:{angle:{1:96},children:{0:70},gnarliness:{0:.06,1:.25}},leaves:{count:0}},seed:707}},It=e=>Ft[e]??Ft.spruce;function Lt(e){let t=t=>e.fields.indexOf(t),n=e.fields.length,r=t(`x`),i=t(`y`),a=t(`z`),o=t(`height`),s=t(`crownWidth`),c=t(`species`),l=t(`crownBase`),u=t(`dbhCm`),d=t(`form`),f=t(`source`),p=t(`tone`),m=[],h=[];for(let t=0;t<e.count;t++){let g=t*n,_=e.data[g+o],v=l>=0?e.data[g+l]:-1,y=u>=0?e.data[g+u]:0,b=d>=0?e.data[g+d]:0;if(!(f>=0&&e.data[g+f]===2||v>=0&&Number.isFinite(v)||y>0||b>0)||!Number.isFinite(_)||_<=0||![e.data[g+r],e.data[g+i],e.data[g+a]].every(Number.isFinite)){h.push(t);continue}let x=s>=0?e.data[g+s]:NaN;m.push({record:t,ordinal:m.length,tone:p>=0&&Number.isFinite(e.data[g+p])?Math.max(0,Math.min(1,e.data[g+p])):.5,x:e.data[g+r],y:e.data[g+i],z:e.data[g+a],species:e.species[e.data[g+c]]??`spruce`,height:_,width:Number.isFinite(x)&&x>0?x:_*.2,crownBase:Number.isFinite(v)&&v>=0?Math.min(1,v):b>0?0:.3,dbhMeters:Number.isFinite(y)&&y>0?y/100:Math.max(.025,_*.012),form:b===1||b===2?b:0})}return{components:m,keep:h}}function Rt(e,t){if(t.length===e.count)return e;let n=[];for(let r of t)for(let t=0;t<e.fields.length;t++)n.push(e.data[r*e.fields.length+t]);let r=e.ids;return{...e,count:t.length,data:n,...r?{ids:t.map(e=>r[e])}:{}}}function zt(e,t=24){if(!e.length)return 250;let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)n=Math.min(n,t.x),r=Math.max(r,t.x),i=Math.min(i,t.y),a=Math.max(a,t.y);let o=250,s=()=>(Math.floor(r/o)-Math.floor(n/o)+1)*(Math.floor(a/o)-Math.floor(i/o)+1);for(;s()>t;)o*=2;return o}function Bt(e,t=K(new L)){let{components:n,keep:r}=Lt(e),i=new Ye;i.name=`stand-components`;let a=new Map,s=zt(n),l=new Set,u=K(1e10),d=K(0),p=K(new o),m=ye(Be(S.xy.add(t),W(.06711056,.00583715)).fract().mul(52.9829189)),h=B(d.greaterThan(.5),H(.5),m),g=I(u,c(u.mul(1.2),u.add(.001)),re(R.sub(p))),_=K(new ft),v=K(new ft),y=B(h.greaterThanEqual(g).and(Xe(R.x,R.z,_,v).not()),H(1),H(0));for(let e of n){let t=`${Math.floor(e.x/s)},${Math.floor(e.y/s)}`;l.add(t);let n=`${t}:${e.species===`snag`?`dead`:!It(e.species).conifer||e.form===2?`broad`:`conifer`}`,r=a.get(n)??[];r.push(e),a.set(n,r)}let b=new Float32Array(n.length*2);for(let e of n)b.set([e.x,e.y],e.ordinal*2);let x=[],C=new Ze,w=new at,E=new o,O=new o;for(let e of a.values()){let t=e[0],n=!It(t.species).conifer||t.form===2?new ve(.5,10,7):new D(.5,1,10,3);n.translate(0,.5,0);let r=new f(.5,.5,1,8);r.translate(0,.5,0);for(let[a,o]of[[`crown`,n],[`trunk`,r]]){if(a===`crown`&&t.species===`snag`)continue;let n=new _e({roughness:1,metalness:0}),r=new ct({toneMapped:!1});n.opacityNode=r.opacityNode=y,n.alphaTest=r.alphaTest=.5;let s=new F(o,n,e.length);s.layers.enable(1),s.castShadow=s.receiveShadow=!0;let c=new Float32Array(e.length*3),l=new T;e.forEach((e,t)=>{let n=e.height*e.crownBase,r=e.height-n,i=a===`crown`?e.width:e.dbhMeters,o=a===`crown`?r:e.height*.96;E.set(e.x,e.z+(a===`crown`?n:0),-e.y),O.set(i,o,i),s.setMatrixAt(t,C.compose(E,w,O));let u=It(e.species),d=a===`crown`?u.leafTint:u.barkTint,f=.8+.4*e.tone;l.setRGB(f*d[0]*(a===`crown`?.12:.2),f*d[1]*(a===`crown`?.18:.17),f*d[2]*(a===`crown`?.1:.13)),l.toArray(c,t*3),s.setColorAt(t,l)}),s.computeBoundingBox(),s.computeBoundingSphere(),i.add(s),x.push({mesh:s,normal:n,flat:r,rows:e,colours:c})}}let k=null,A=e=>{let t=new T;for(let n of x)n.rows.forEach((r,i)=>{let a=r.ordinal*3;e?t.setRGB(e[a]/255,e[a+1]/255,e[a+2]/255):t.fromArray(n.colours,i*3),n.mesh.setColorAt(i,t)}),n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0)};return{group:i,xy:b,count:n.length,chunks:l.size,draws:x.length,chunkMeters:s,naniteTrees:Rt(e,r),culling(e){for(let t of x)t.mesh.frustumCulled=e},viewingGap(e,t){_.value.copy(e),v.value.copy(t)},transition(e,t){u.value=e??1e10,t&&p.value.copy(t)},flat(e){d.value=+!!e;for(let t of x)t.mesh.material=e?t.flat:t.normal;A(e?k:null)},setClasses(e){k=e,d.value>.5&&A(e)}}}function Vt(e){if(!e?.count)return null;let t=t=>e.fields.indexOf(t),n=e.fields.length;if([`x`,`y`,`z`,`kind`,`length`,`diameter`,`heading`].some(e=>t(e)<0))return null;let r=new Ye;r.name=`treated-stems`;let i=new f(.45,.5,1,8);i.translate(0,.5,0);let a=new _e({color:6838346,roughness:1}),s=new Map,c=new at,l=new o,u=new o;for(let r=0;r<e.count;r++){let i=i=>e.data[r*n+t(i)],a=i(`x`),d=i(`y`),f=i(`z`),p=i(`length`),m=i(`diameter`),h=e.kinds[i(`kind`)];if(![a,d,f,p,m].every(Number.isFinite)||p<=0||m<=0||![`stump`,`felled`,`log`,`snag`].includes(h))continue;let g=h===`felled`||h===`log`,_=(Number.isFinite(i(`heading`))?i(`heading`):0)*Math.PI/180;c.setFromUnitVectors(new o(0,1,0),g?new o(Math.sin(_),0,-Math.cos(_)):new o(0,1,0)),l.set(a,f+(g?m*.5:0),-d),u.set(m,p,m);let v=`${Math.floor(a/250)},${Math.floor(d/250)}`,y=s.get(v)??[];if(y.push(new Ze().compose(l,c,u)),s.set(v,y),h===`felled`)for(let e of[.55,.7,.85])for(let t of[-1,1]){let n=new o(Math.sin(_+t*.65),.1,-Math.cos(_+t*.65)).normalize();c.setFromUnitVectors(new o(0,1,0),n),l.set(a+Math.sin(_)*p*e,f+m*.5,-d-Math.cos(_)*p*e),y.push(new Ze().compose(l,c,u.set(m*.2,p*.13,m*.2)))}}for(let e of s.values()){let t=new F(i,a,e.length);e.forEach((e,n)=>t.setMatrixAt(n,e)),t.computeBoundingBox(),t.computeBoundingSphere(),t.layers.enable(1),t.castShadow=t.receiveShadow=!0,r.add(t)}return r}var Ht=Object.freeze({resolutionScale:1,maxFps:0,maxInFlight:2,dissolveMode:`pixels`,dissolvePixels:4,dissolveReferenceHeight:1080,frustumCulling:!0});function Ut(e,t=Ht){let n={...t};if(!e||typeof e!=`object`||Array.isArray(e))return n;let r=e,i=(e,t,i,a=!1)=>{let o=r[e];typeof o==`number`&&Number.isFinite(o)&&Object.assign(n,{[e]:a?Math.round(Math.min(i,Math.max(t,o))):Math.min(i,Math.max(t,o))})};return i(`resolutionScale`,.5,1),i(`maxInFlight`,1,3,!0),i(`dissolvePixels`,.5,16),i(`dissolveReferenceHeight`,240,4320,!0),r.maxFps===0?n.maxFps=0:i(`maxFps`,15,120,!0),(r.dissolveMode===`pixels`||r.dissolveMode===`relative`)&&(n.dissolveMode=r.dissolveMode),typeof r.frustumCulling==`boolean`&&(n.frustumCulling=r.frustumCulling),n}function Wt(e){let t={};for(let[n,r]of[[`renderScale`,`resolutionScale`],[`maxfps`,`maxFps`],[`gpuqueue`,`maxInFlight`],[`cutoffpx`,`dissolvePixels`],[`referenceheight`,`dissolveReferenceHeight`]])e.has(n)&&(t[r]=e.get(n)?.trim()?Number(e.get(n)):NaN);return e.has(`dissolve`)&&(t.dissolveMode=e.get(`dissolve`)),(e.get(`culling`)===`0`||e.get(`culling`)===`1`)&&(t.frustumCulling=e.get(`culling`)===`1`),Ut(t)}function Gt(e,t,n=e.dissolvePixels){return n*(e.dissolveMode===`relative`?t/e.dissolveReferenceHeight:1)}function Kt(e,t,n,r,i=90){return Math.max(0,Math.min(e,Math.max(0,Math.min(t-n,r)-i)/1.2))}var qt=class extends nt{frustumCulling=!0;all=new n;_cull(e,t){this.all.projectionMatrix.makeScale(1e-10,1e-10,1e-10),super._cull(e,this.frustumCulling?t:this.all)}},Jt=new URLSearchParams(location.search),Yt=Jt.get(`bake`)===`plain`,Xt=Jt.get(`bakememory`)===`keep`;function Zt(e,t,n){if(Yt)return n();let r={target:e.getRenderTarget(),colour:e.getClearColor(new T),alpha:e.getClearAlpha()};e.setClearColor(0,0);for(let n of t)e.setRenderTarget(n),e.clear();e.setRenderTarget(r.target),e.setClearColor(r.colour,r.alpha);let i=t.filter(e=>e.texture.generateMipmaps);for(let e of i)e.texture.generateMipmaps=!1;let a=e,o=e.render.bind(e),s=!1;a.clearDepth=()=>{s=!0},a.render=(t,n)=>{if(!s)return o(t,n);s=!1;let r=[e.autoClear,e.autoClearColor,e.autoClearDepth,e.autoClearStencil];e.autoClear=!0,e.autoClearColor=!1,e.autoClearDepth=!0,e.autoClearStencil=!1;try{return o(t,n)}finally{[e.autoClear,e.autoClearColor,e.autoClearDepth,e.autoClearStencil]=r}};try{n()}finally{delete a.clearDepth,delete a.render;let t=e.backend;for(let e of i)e.texture.generateMipmaps=!0,t.generateMipmaps(e.texture)}}var Qt={rgba16float:8,rgba8unorm:4,"rgba8unorm-srgb":4,depth24plus:4,"depth24plus-stencil8":4,depth32float:4,depth16unorm:2};function $t(...e){if(!Xt)for(let t of e)t.depthTexture||=new bt(t.width,t.height)}function en(e,t){if(Xt)return 0;let n=e.backend,r=e=>e.width*e.height*e.depthOrArrayLayers*e.sampleCount*(Qt[e.format]??4),i=0;for(let e of t){for(let t of e.textures){let e=n.get(t);e.msaaTexture&&(i+=r(e.msaaTexture),e.msaaTexture.destroy(),delete e.msaaTexture)}let t=e.depthTexture;if(t){let e=n.get(t).texture;e&&(i+=r(e)),t.dispose()}}return i}var tn=class{inFlight=0;latencyMs=0;completed=0;skippedQueue=0;skippedFps=0;failures=0;last=-1/0;pending=new Set;allow(e,t,n){return this.inFlight>=n?(this.skippedQueue++,!1):t>0&&e-this.last+.01<1e3/t?(this.skippedFps++,!1):(this.last=e,!0)}submitted(e,t,n=()=>performance.now(),r){this.inFlight++;let i=!1,a,o=e.then(()=>{this.completed++},e=>{this.failures++,i=!0,a=e}).finally(()=>{let e=Math.max(0,n()-t);this.latencyMs=this.latencyMs?this.latencyMs*.8+e*.2:e,this.inFlight--,this.pending.delete(o),i&&r?.(a)});this.pending.add(o)}async drain(){await Promise.all(this.pending)}stats(){return{inFlight:this.inFlight,completionLatencyMs:this.latencyMs,completed:this.completed,skippedQueue:this.skippedQueue,skippedFps:this.skippedFps,failures:this.failures}}},nn=.08,Q=1.2,rn=(Q/nn)**(1/10),an=Array.from({length:17},(e,t)=>t===10?Q:t>10?Q*rn**(t-10):nn*rn**t);function on(e){if(!(e>0))return 0;let t=Math.round(Math.log(e/nn)/Math.log(rn));return Math.min(16,Math.max(0,t))}var sn=e=>an[e],cn=(e,t)=>e+t*17;function ln(e){let t=e.map(on);return{binOf:t,bins:[...new Set(t)].sort((e,t)=>e-t)}}function un(e){if(!e.length)return{mean:0,p90:0};let t=Float64Array.from(e).sort(),n=0;for(let e=0;e<t.length;e++)n+=t[e];return{mean:n/t.length,p90:t[Math.floor(t.length*.9)]??0}}function dn(e){let t=e.length,n=0;for(let r=0;r<t;r++)e[r]>=n&&(n=e[r]+1);let r=new Uint32Array(n+1);for(let n=0;n<t;n++)r[e[n]+1]++;for(let e=0;e<n;e++)r[e+1]+=r[e];let i=new Uint32Array(t);for(let n=0;n<t;n++)i[r[e[n]]++]=n;return i}function fn(e,t,n=.1){let r=Math.round(e/n)|0,i=Math.round(t/n)|0,a=2166136261^Math.imul(r,2654435761);return a=Math.imul(a^a>>>16,2246822507),a^=Math.imul(i,3266489909),a=Math.imul(a^a>>>13,668265263),(a^a>>>16)>>>0}function pn(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var mn=new Float64Array(1),hn=new Uint32Array(mn.buffer),gn={Null:1,Undefined:2,True:3,False:4,Number:5,Numbers:6,String:7,Array:8,Object:9,Typed:10,Other:11};function _n(e){let t=2654435769,n=2246822507,r=3266489909,i=668265263,a=(e,a)=>{t=Math.imul(t^e,2654435761),t^=t>>>15,n=Math.imul(n^a,2246822519),n^=n>>>13,r=Math.imul(r^e,3266489917),r^=r>>>16,i=Math.imul(i^a,668265263),i^=i>>>14},o=e=>{a(gn.String,e.length);for(let t=0;t+1<e.length;t+=2)a(e.charCodeAt(t),e.charCodeAt(t+1));e.length&1&&a(e.charCodeAt(e.length-1),1540483477)},s=e=>{a(gn.Typed,e.byteLength),o(Object.prototype.toString.call(e));let s=e.byteLength>>>2,c=e.byteOffset%4==0?new Uint32Array(e.buffer,e.byteOffset,s):new Uint32Array(new Uint8Array(e.buffer,e.byteOffset,s*4).slice().buffer),l=t,u=n,d=r,f=i,p=0;for(;p+1<s;p+=2){let e=c[p],t=c[p+1];l=Math.imul(l^e,2654435761),l^=l>>>15,u=Math.imul(u^t,2246822519),u^=u>>>13,d=Math.imul(d^e,3266489917),d^=d>>>16,f=Math.imul(f^t,668265263),f^=f>>>14}t=l,n=u,r=d,i=f,p<s&&a(c[p],1540483477);let m=new Uint8Array(e.buffer,e.byteOffset+s*4,e.byteLength-s*4);for(let e of m)a(e,374761393)},c=e=>{if(typeof e==`number`)a(gn.Number,0),mn[0]=e,a(hn[0],hn[1]);else if(e===null)a(gn.Null,0);else if(e===void 0)a(gn.Undefined,0);else if(typeof e==`string`)o(e);else if(typeof e==`boolean`)a(e?gn.True:gn.False,0);else if(Array.isArray(e)){let t=e.length;a(gn.Array,t);for(let n=0;n<t;){if(typeof e[n]!=`number`){c(e[n++]);continue}let r=n+1;for(;r<t&&typeof e[r]==`number`;)r++;for(a(gn.Numbers,r-n);n<r;n++)mn[0]=e[n],a(hn[0],hn[1])}}else if(ArrayBuffer.isView(e))s(e);else if(e instanceof ArrayBuffer)s(new Uint8Array(e));else if(typeof e==`object`){let t=Object.keys(e);a(gn.Object,t.length);for(let n of t)o(n),c(e[n])}else a(gn.Other,0),o(String(e))};c(e);let l=e=>(e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^e>>>16);t=l(t),n=l(n^t),r=l(r^n),i=l(i^r),t=l(t^i);let u=e=>(e>>>0).toString(16).padStart(8,`0`);return u(t)+u(n)+u(r)+u(i)}function vn(e){let t=e.liveTreeTiles,n=t&&typeof t==`object`?{...t,generation:void 0}:t;return _n({...e,createdAt:void 0,environment:void 0,...t===void 0?{}:{liveTreeTiles:n}})}var yn=419430400;function bn(e,t){try{let n=JSON.parse(e).packages?.[`node_modules/${t}`];return!n||typeof n.version!=`string`||!n.version?null:typeof n.integrity==`string`&&n.integrity?`${n.version} ${n.integrity}`:n.version}catch{return null}}function xn(e){return!e.ezTree||!e.meshoptimizer||!e.engine?null:JSON.stringify({format:e.format??1,grow:e.grow??2,engine:e.engine,ezTree:e.ezTree,meshoptimizer:e.meshoptimizer})}function Sn(e,t){let{look:n,seed:r,height:i,ratio:a,crownBase:o,leafMask:s}=t;return`${e}\n${JSON.stringify({look:n,seed:r,height:i,ratio:a,crownBase:o})}\n${s?_n([s.size,s.bits]):`no mask`}`}function Cn(e,t=``){let n=[];for(let r of Object.keys(e).sort()){let i=e[r],a=t?`${t}.${r}`:r;ArrayBuffer.isView(i)?n.push([a,i]):i&&typeof i==`object`&&n.push(...Cn(i,a))}return n}function wn(e){return Cn(e).reduce((e,[,t])=>e+t.byteLength,0)}function Tn(e){let t=(e,n)=>{let r={};for(let i of Object.keys(e).sort()){if(i===`ms`||n&&i===`id`)continue;let a=e[i];r[i]=a&&typeof a==`object`&&!ArrayBuffer.isView(a)&&!Array.isArray(a)?t(a,!1):a}return r};return _n(t(e,!0))}function En(e,t,n,r=yn,i=new Set){let a=e.filter(e=>e.namespace!==t).map(e=>e.key),o=e.filter(e=>e.namespace===t).sort((e,t)=>e.at-t.at||(e.key<t.key?-1:1)),s=o.reduce((e,t)=>e+t.bytes,0)+n;for(let e of o){if(s<=r)break;i.has(e.key)||(a.push(e.key),s-=e.bytes)}return a}var Dn=`pgmaps-tree-cache`,On=`entries`,kn=`trees`,An=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error??Error(`IndexedDB request failed`))}),jn=e=>new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=e.onabort=()=>n(e.error??Error(`IndexedDB transaction failed`))});function Mn(){try{indexedDB.deleteDatabase(Dn)}catch{}}async function Nn(e,t=yn){let n,r=new Map;try{let e=indexedDB.open(Dn,1);e.onupgradeneeded=()=>{e.result.createObjectStore(On,{keyPath:`key`}),e.result.createObjectStore(kn)},n=await An(e);for(let e of await An(n.transaction(On).objectStore(On).getAll()))r.set(e.key,e)}catch{return null}let i={hits:0,misses:0,writes:0,evicted:0},a=null,o=new Set,s=e=>{a=e instanceof Error?e.message:String(e)},c=async e=>{if(!e.length)return;let t=n.transaction([On,kn],`readwrite`,{durability:`relaxed`});for(let n of e)t.objectStore(On).delete(n),t.objectStore(kn).delete(n);await jn(t);for(let t of e)r.delete(t);i.evicted+=e.length};try{await c(En([...r.values()],e,0,t))}catch(e){return s(e),null}let l=Promise.resolve();return{entry:e=>a?void 0:r.get(e),async read(e){let t=r.get(e);if(a||!t)return null;try{o.add(e);let r=await An(n.transaction(kn).objectStore(kn).get(e));if(!r)return i.misses++,null;i.hits++,t.at=Date.now();try{n.transaction(On,`readwrite`,{durability:`relaxed`}).objectStore(On).put(t)}catch{}return r}catch(e){return s(e),null}},write(u,d){if(a)return Promise.resolve(!1);let f=l.then(async()=>{if(a)return!1;try{let a={key:u,namespace:e,bytes:wn(d),at:Date.now(),digest:Tn(d)};o.add(u),await c(En([...r.values()].filter(e=>e.key!==u),e,a.bytes,t,o));let s=a.bytes;for(let e of r.values())e.key!==u&&(s+=e.bytes);if(s>t)return!1;let l=n.transaction([On,kn],`readwrite`,{durability:`relaxed`});return l.objectStore(On).put(a),l.objectStore(kn).put(d,u),await jn(l),r.set(u,a),i.writes++,!0}catch(e){return s(e),!1}});return l=f,f},async clear(){try{let e=n.transaction([On,kn],`readwrite`,{durability:`relaxed`});return e.objectStore(On).clear(),e.objectStore(kn).clear(),await jn(e),r.clear(),!0}catch(e){return s(e),!1}},stats:()=>{let n=[...r.values()].filter(t=>t.namespace===e);return{entries:n.length,bytes:n.reduce((e,t)=>e+t.bytes,0),capBytes:t,otherNamespaces:r.size-n.length,...i,failed:a}}}}var Pn=`{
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
`,Fn=`../textures/`,In=1024,Ln=new Map,Rn=(e,t)=>{let n=Ln.get(e);return n||Ln.set(e,n=St(e,In,t)),n},zn=e=>Rn(`${Fn}${e}_color_1k.jpg`,!1),Bn=e=>Rn(`${Fn}${e}_color.png`,!0);function Vn(e,[t,n,r]){let i=new Uint8ClampedArray(e.px);for(let e=0;e<i.length;e+=4)i[e]*=t,i[e+1]*=n,i[e+2]*=r;return{px:i,alphaScales:e.alphaScales,mask:e.mask}}var Hn=Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-1)),Un=0,Wn=[];async function Gn(e){Un>=Hn?await new Promise(e=>Wn.push(e)):Un++;try{return await e()}finally{let e=Wn.shift();e?e():Un--}}var Kn=3e4,qn=[],Jn,Yn={spawned:0,jobs:0};function Xn(e,t){return Gn(()=>new Promise((n,r)=>{let i=qn.pop();i||(i=new Worker(new URL(new URL(`tree-worker-Zal_EyDl.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),Yn.spawned++),Yn.jobs++;let a=i;a.onmessage=e=>{a.onmessage=a.onerror=null,qn.push(a),clearTimeout(Jn),Jn=setTimeout(()=>qn.splice(0).forEach(e=>e.terminate()),Kn),n(e.data)},a.onerror=e=>(a.terminate(),r(Error(`tree worker: ${e.message}`))),a.postMessage({...e,id:t})}))}var Zn=new URLSearchParams(location.search).get(`treecache`)!==`0`;Zn||Mn();var Qn=null,$n=null,er=()=>$n??=(async()=>Zn?(Qn=xn({engine:`1.0.0+4164c73`,ezTree:bn(Pn,`@dgreenheck/ez-tree`),meshoptimizer:bn(Pn,`meshoptimizer`)}),Qn?Nn(Qn):null):null)().catch(()=>null),tr=new Map,nr=/\+[0-9a-f]{7,40}$/.test(`1.0.0+4164c73`);async function rr(e,t){let n=await er();if(!n||!Qn)return Xn(e,t);let r=Sn(Qn,e),i=e=>(`error`in e||n.write(r,e),e),a=n.entry(r);if(!a)return i(await Xn(e,t));let o=e.look.conifer;nr&&!tr.has(o)&&tr.set(o,Promise.resolve(!0));let s=tr.get(o);if(!s){let r=Xn(e,t);s=r.then(async e=>`error`in e?!1:Tn(e)===a.digest||(console.warn(`pgmaps trees: a cached tree no longer matches its growth (bump GROW_VERSION in tree-cache-key.ts); the cache is emptied`),await n.clear(),!1),()=>!1),tr.set(o,s);let c=await r;return await s?c:i(c)}if(await s){let e=await n.read(r);if(e)return e}return i(await Xn(e,t))}var ir=new Map;function ar(e,t){let n=JSON.stringify({...e,leafMask:null}),r=ir.get(n);return r||(r=rr(e,t),ir.set(n,r),r.then(e=>`error`in e&&ir.delete(n),()=>ir.delete(n))),r}Object.assign(globalThis,{pgmapsTrees:{stats:async()=>({cache:Zn,pool:{...Yn,idle:qn.length},store:(await er())?.stats()??null,namespace:Qn}),clear:async()=>(await er())?.clear()??!1,replies:()=>Promise.all([...ir].map(async([e,t])=>[e,await t]))}});var or=e=>{let t=$e(e,`float`);return e=>t.element(me(e))};async function sr(e,t,n=[]){let r=performance.now(),{fields:i,data:a,count:o}=e.trees,s=i.length,c=Object.fromEntries([`x`,`y`,`z`,`species`,`height`,`crownWidth`,`tone`].map(e=>[e,i.indexOf(e)]));if(c.x<0||c.y<0||c.z<0||c.species<0||c.height<0)throw Error(`The package's trees lack x, y, z, species or height.`);let l=new Map;for(let e=0;e<o;e++){let t=a[e*s+c.species];l.has(t)||l.set(t,[]),l.get(t).push(e)}for(let e of n)l.has(e.species)||l.set(e.species,[]);let u=[...l.keys()].sort((e,t)=>e-t),d=new Map,f=u.map(t=>e.trees.species[t]??`spruce`),p=[],m=new Int32Array(o),h=new Float64Array(o),g=[];for(let[t,r]of u.entries()){let i=f[t],o=It(i),u=e.species?.[i],_=l.get(r),v=_.map(e=>{let t=e*s,n=c.crownWidth>=0?a[t+c.crownWidth]:NaN;return Number.isFinite(n)&&n>0?n/Math.max(1,a[t+c.height]):u?.crownRatio??.25}),y=ln(v),{binOf:b}=y,x=n.filter(e=>e.species===r).map(e=>on(e.ratio)),S=[...new Set([...y.bins,...x])].sort((e,t)=>e-t),C=(await Bn(o.leaf)).mask,w=new Map;for(let e of S)w.set(e,p.length),p.push({job:{look:o,seed:cn(o.seed,e),height:20,ratio:sn(e),crownBase:u?.crownBase??null,leafMask:C},species:r,layer:t,bin:e});x.length&&d.set(r,[...new Set(x)].map(e=>w.get(e))),_.forEach((e,t)=>{m[e]=w.get(b[t]),h[e]=v[t]}),g.push(`${i}: ${_.length} stems, crown/height rungs ${S.map(e=>`${e}:${sn(e).toFixed(2)}`).join(` / `)}`)}let _=await Promise.all(p.map(({job:e},t)=>ar(e,t))),v=_.map((e,t)=>{if(`error`in e)throw Error(`growing ${f[p[t].layer]}: ${e.error}`);let{src:n,radius:r,height:i}=e;return{...e,id:t,name:`${f[p[t].layer]}-${t}`,radius:r,height:i,src:n}});_.forEach((e,t)=>{`error`in e||g.push(`  type ${t}: rung ${p[t].bin} ratio ${p[t].job.ratio.toFixed(2)} grown ${e.grown.toFixed(2)} (x${e.squash.toFixed(2)} across), ${(e.idx.length/3).toLocaleString()} tris, ${Math.round(e.ms)} ms`)});let y=_.map((e,t)=>`error`in e?p[t].job.ratio:e.grown*e.squash),b=new Float64Array(o);for(let e=0;e<o;e++)b[e]=Math.abs(h[e]/y[m[e]]-1);let x=dn(m),S=new Float32Array(o*4),C=new Float32Array(o*4);for(let e=0;e<o;e++){let t=x[e],n=t*s,r=e*4,i=Math.sin(a[n+c.x]*12.9898+a[n+c.y]*78.233)*43758.5453%1*Math.PI*2,o=c.tone>=0?a[n+c.tone]:.5;S[r]=a[n+c.x],S[r+1]=a[n+c.z],S[r+2]=-a[n+c.y],S[r+3]=a[n+c.height]/20,C[r]=Math.cos(i),C[r+1]=Math.sin(i),C[r+2]=m[t],C[r+3]=Number.isFinite(o)?o:.5}let w=await Ot(f.map(async e=>Vn(await zn(It(e).bark),It(e).barkTint)),In),T=await Ot(f.map(async e=>Vn(await Bn(It(e).leaf),It(e).leafTint)),In);w.colorSpace=T.colorSpace=Ae,T.wrapS=T.wrapT=Pe;let E=p.map(e=>e.layer),D={bark:w,leaf:T,barkLayerOf:or(E),leafLayerOf:or(E),alphaToCoverage:t>1,leafDither:t===1&&st},O=null,k=()=>O??=un(b);return{types:v,instances:{a:S,b:C},textures:D,barkLayers:E,leafLayers:E,residual:{get mean(){return k().mean},get p90(){return k().p90},lines:g},growMs:performance.now()-r,extraTypes:d}}var cr=[.35,.6,.85],lr=1e3,ur=.35;function dr(e){let t=t=>e.indexOf(t);return{x:t(`x`),y:t(`y`),z:t(`z`),species:t(`species`),height:t(`height`),crownWidth:t(`crownWidth`),tone:t(`tone`),stride:e.length}}function fr(e,t,n=()=>void 0){let r=dr(e.fields),i=e.fields.indexOf(`source`),a=e.fields.indexOf(`expansion`);if(i>=0&&e.data[t*r.stride+i]===2||a>=0&&e.data[t*r.stride+a]===1||r.crownWidth<0||r.height<0)return!1;let o=t*r.stride,s=e.data[o+r.crownWidth],c=e.data[o+r.height];if(!(s>0&&c>0))return!1;let l=n(e.species[e.data[o+r.species]]??``)??.2;return s/c>Math.max(1,4*l)}function pr(e,t={}){let n=t.cell??30,r=dr(e.fields);if(r.x<0||r.y<0||r.height<0||r.species<0)return null;let i=t.extent?.west??1/0,a=t.extent?.south??1/0,o=t.extent?.east??-1/0,s=t.extent?.north??-1/0,c=!!t.extent,l=new Uint8Array(e.count),[u,d]=t.eye??[0,0],f=0,p=new Float64Array(e.species.length),m=[];for(let n=0;n<e.count;n++){let h=n*r.stride,g=e.data[h+r.species];if(g>=0&&g<p.length&&!t.notCommon?.(e.species[g]??``)&&p[g]++,m.push(e.data[h+r.height]),!fr(e,n,t.speciesRatio)){f=Math.max(f,Math.hypot(e.data[h+r.x]-u,e.data[h+r.y]-d));continue}if(l[n]=1,c=!0,t.extent)continue;let _=e.data[h+r.crownWidth]/2;i=Math.min(i,e.data[h+r.x]-_),o=Math.max(o,e.data[h+r.x]+_),a=Math.min(a,e.data[h+r.y]-_),s=Math.max(s,e.data[h+r.y]+_)}if(!c)return null;i=Math.floor(i/n)*n,a=Math.floor(a/n)*n;let h=Math.max(1,Math.ceil((o-i)/n)),g=Math.max(1,Math.ceil((s-a)/n)),_=h*g,v=e.species.length,y=new Float64Array(_),b=new Float64Array(_),x=new Float64Array(_),S=new Float32Array(_*v),C=new Uint8Array(_),w=new Uint8Array(_);for(let t=0;t<e.count;t++){let o=t*r.stride,s=e.data[o+r.x],c=e.data[o+r.y],u=e.data[o+r.height],d=(r.crownWidth>=0&&e.data[o+r.crownWidth]>0?e.data[o+r.crownWidth]:u*.2)/2,f=e.data[o+r.species],p=Math.floor((s-d-i)/n),m=Math.floor((s+d-i)/n),_=Math.floor((c-d-a)/n),T=Math.floor((c+d-a)/n),E=Math.PI*d*d;for(let e=Math.max(0,_);e<=Math.min(g-1,T);e++)for(let r=Math.max(0,p);r<=Math.min(h-1,m);r++){let o=p===m&&_===T?1:mr(s,c,d,i+r*n,a+e*n,n);if(o<=0)continue;let g=e*h+r,D=E*o;y[g]+=u*D,b[g]+=D,x[g]+=D,f>=0&&f<v&&(S[g*v+f]+=D),w[g]=1,l[t]&&(C[g]=1)}}let T=new Float32Array(_),E=new Float32Array(_);for(let e=0;e<_;e++){T[e]=b[e]>0?y[e]/b[e]:NaN,E[e]=Math.min(1,x[e]/(n*n));let t=0;for(let n=0;n<v;n++)t+=S[e*v+n];if(t>0)for(let n=0;n<v;n++)S[e*v+n]/=t}let D=0;p.forEach((e,t)=>e>p[D]&&(D=t)),m.sort((e,t)=>e-t);let O=m.length?m[Math.floor(m.length/2)]:22;return{west:i,south:a,cell:n,columns:h,rows:g,height:T,crownShare:E,shares:S,aggregate:C,touched:w,species:e.species,realReach:f,commonSpecies:D,medianHeight:O}}function mr(e,t,n,r,i,a){let o=0,s=0;for(let c=0;c<4;c++)for(let l=0;l<4;l++){let u=e-n+(c+.5)/4*2*n,d=t-n+(l+.5)/4*2*n;(u-e)**2+(d-t)**2>n*n||(s++,u>=r&&u<r+a&&d>=i&&d<i+a&&o++)}return s?o/s:0}function hr(e,t,n=0){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435761);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}function gr(e){if(!Array.isArray(e)||e.length!==2||!e.every(e=>typeof e==`number`&&Number.isFinite(e)))return null;let[t,n]=e,r=n-t;if(r<0&&(r+=360),!(r+16<360))return null;let i=((t-8)%360+360)%360;return[i,i+r+16]}function _r(e,[t,n]){return((e-t)%360+360)%360<=n-t+1e-9}function vr(e,t,n,r={}){let i=[[],[],[]],a=e.species.length,[o,s]=r.eye??[0,0],c=r.maxReach??1/0;for(let l=0;l<e.rows;l++)for(let u=0;u<e.columns;u++){let d=l*e.columns+u,f=e.west+(u+.5+(hr(u,l,1)-.5)*.4)*e.cell,p=e.south+(l+.5+(hr(u,l,2)-.5)*.4)*e.cell,m=Math.hypot(f-o,p-s);if(m>c||r.bearings&&m>500&&!_r(Math.atan2(f-o,p-s)*180/Math.PI,r.bearings))continue;let h=!e.touched[d]&&m>e.realReach+e.cell;if(!r.fill&&!e.aggregate[d]&&!h)continue;let g=(n(f,p)??(e.touched[d]?e.crownShare[d]:0))*(r.keepAt?.(f,p)??1);if(!(g>=.08))continue;let _=e.commonSpecies,v=0;for(let t=0;t<a;t++)e.shares[d*a+t]>v&&(v=e.shares[d*a+t],_=t);let y=r.standAt?.(f,p),b=Number.isFinite(e.height[d])?e.height[d]:e.medianHeight;if(y){b=y.heightMeters;let t=y.species.filter(t=>t.share>0&&e.species.includes(t.species)),n=t.reduce((e,t)=>e+t.share,0),r=hr(u,l,7)*n;for(let n of t)if(r-=n.share,r<=0){_=e.species.indexOf(n.species),b=n.heightMeters??b;break}}let x=t(f,p),S=e.cell/4,C=(t(f+S,p)-t(f-S,p))/(2*S),w=(t(f,p+S)-t(f,p-S))/(2*S);Number.isFinite(x)&&(i[0].push(f,p,x,b),i[1].push(Number.isFinite(C)?C:0,Number.isFinite(w)?w:0,Math.min(1,g),_),i[2].push(hr(u,l,3),0,0,0))}return{count:i[0].length/4,a:Float32Array.from(i[0]),b:Float32Array.from(i[1]),c:Float32Array.from(i[2])}}function yr(e,t){let n=Math.min(.97,Math.max(0,e)),r=Math.PI*t*t/4;return Math.max(0,Math.min(lr,-Math.log(1-n)/r*1e4))}var br=(e,t,n)=>n*t/Math.max(1e-6,e),xr=(e,t)=>e/2/Math.tan(t*Math.PI/360),Sr={pine:[.06,.085,.04],spruce:[.04,.065,.045],fir:[.035,.058,.042],douglasFir:[.05,.072,.045],aspen:[.075,.11,.05],birch:[.08,.11,.055],hemlock:[.033,.058,.039],blackSpruce:[.031,.053,.041],cottonwood:[.075,.115,.055]},Cr={via:{chroma:.3,tint:[1,1,.98]},photo:{chroma:.22,tint:[.95,1,1.1]}};function wr(e){let t=e.filter(e=>!!e);return(e,n)=>{for(let r of t){let t=(e-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(t<0||i<0||t>r.columns-1||i>r.rows-1)continue;let a=Math.min(r.columns-2,Math.floor(t)),o=Math.min(r.rows-2,Math.floor(i)),s=t-a,c=i-o,l=0,u=0;for(let[e,t,n]of[[0,0,(1-s)*(1-c)],[1,0,s*(1-c)],[0,1,(1-s)*c],[1,1,s*c]]){let i=(o+t)*r.columns+a+e;!r.known[i]||n<=0||(l+=r.closure[i]*n,u+=n)}if(u>1e-6)return l/u}return null}}function Tr(e,t,n,r,i={}){let a=Math.max(i.cell??120,Math.max(e.east-e.west,e.north-e.south)/(i.maxSide??1024)),o=Math.max(2,Math.ceil((e.east-e.west)/a)),s=Math.max(2,Math.ceil((e.north-e.south)/a)),c=new Float32Array(o*s*4),l=new Float32Array(o*s*4),u=i.medianHeight??n?.medianHeight??22,d=i.commonSpecies??n?.commonSpecies??0,f=n?.species.length??0,p=Array.from({length:Math.max(f,d+1)},(e,t)=>r(t));for(let r=0;r<s;r++)for(let s=0;s<o;s++){let m=r*o+s,h=e.west+(s+.5)*a,g=e.south+(r+.5)*a,_=t(h,g),v=u,y=p[d];if(n){let e=Math.floor((h-n.west)/n.cell),t=Math.floor((g-n.south)/n.cell);if(e>=0&&t>=0&&e<n.columns&&t<n.rows){let r=t*n.columns+e;if(n.touched[r]){Number.isFinite(n.height[r])&&(v=n.height[r]);let e=[0,0,0];for(let t=0;t<f;t++){let i=n.shares[r*f+t];if(i>0)for(let n=0;n<3;n++)e[n]+=p[t][n]*i}e[0]+e[1]+e[2]>0&&(y=e)}}}let b=i.standAt?.(h,g);if(b){v=b.heightMeters;let e=[0,0,0],t=0;for(let r of b.species){let i=n?.species.indexOf(r.species)??-1;if(!(i<0||!(r.share>0))){t+=r.share;for(let t=0;t<3;t++)e[t]+=p[i][t]*r.share}}t>0&&(y=e.map(e=>e/t))}c.set([(_??i.unknownClosure??.55)*(i.keepAt?.(h,g)??1),v,_===null?0:1,1],m*4),l.set([y[0],y[1],y[2],1],m*4)}return{west:e.west,south:e.south,cell:a,columns:o,rows:s,stand:c,colour:l}}function Er(e,t,n,r,i){let a=e.geometry,s=new Map;for(let e=0;e<t.count;e++){let n=`${Math.floor(t.a[e*4]/1e3)},${Math.floor(t.a[e*4+1]/1e3)}`,r=s.get(n)??[];r.push(e),s.set(n,r)}let c=[];for(let l of s.values()){let s=new de;s.setIndex(a.index),s.setAttribute(`position`,a.attributes.position);for(let e of[`pA`,`pB`,`pC`,`pClass`]){let t=a.getAttribute(e),n=new Float32Array(l.length*4);l.forEach((e,r)=>{for(let i=0;i<4;i++)n[r*4+i]=t.array[e*4+i]});let r=new ce(n,4);s.setAttribute(e,r),e===`pClass`&&c.push({target:r,indices:l})}s.instanceCount=l.length;let d=new u;for(let e of l){let a=e*4,s=t.a[a],c=t.a[a+2],l=-t.a[a+1],u=t.a[a+3],f=Math.hypot(t.b[a],t.b[a+1]),p=i*2+n*u/r+i*f;d.expandByPoint(new o(s-p,c-p,l-p)),d.expandByPoint(new o(s+p,c+p,l+p))}s.boundingBox=d,s.boundingSphere=d.getBoundingSphere(new vt);let f=new Ne(s,e.material);f.name=`stand-patch-chunk`,f.receiveShadow=!0,e.add(f)}return a.instanceCount=0,{chunks:s.size,syncClasses(){let e=a.getAttribute(`pClass`);for(let{target:t,indices:n}of c)n.forEach((n,r)=>{for(let i=0;i<4;i++)t.array[r*4+i]=e.array[n*4+i]}),t.needsUpdate=!0}}}var Dr=[0,5,11,20,35],Or=384,kr=256,Ar=3,jr=4,Mr=Math.PI/180,Nr=Number(new URLSearchParams(location.search).get(`patchcut`)??.42),Pr=Number(new URLSearchParams(location.search).get(`patchacross`)??.35),Fr=Number(new URLSearchParams(location.search).get(`patchupdown`)??1.4),Ir=e=>{let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};async function Lr(e,t,n,r,i){let a=Math.max(1,r.length)*cr.length,o=a*Dr.length,s=Math.max(1,Math.min(o,Math.floor(8192/Or))),l=Math.ceil(o/s),u=()=>new Je(s*Or,l*kr,{type:ht,generateMipmaps:!0,minFilter:Y,magFilter:U,depthBuffer:!0}),d=u(),f=u();$t(d,f);let m=Dr.map(e=>Ar+30*Math.sin(e*Mr)+22*1.35*Math.cos(e*Mr)+2),h=Array.from({length:i},()=>0);r.forEach((e,t)=>h[e.species]=t);let g=t.views,_=Le(g),v=(e,n)=>{let r=n*g+t.viewBase.array[e],i=Math.floor(r/_.cols);return{u0:(r-i*_.cols)/_.cols,v0:i/_.rows,du:1/_.cols,dv:1/_.rows}},y=new ct,x=new ct,S=We(`uv`,`vec2`),C=We(`shade`,`vec2`),E=e=>p(()=>{let n=He(t.texture,S);return b(n.a.lessThan(.5),()=>ae()),e})();{let e=He(t.texture,S),n=G(H(.86),H(1),I(.05,.9,C.y));y.colorNode=E(Re(tt(e.rgb.div(c(e.a,.001)).mul(C.x).mul(n).mul(jr),0,1),1));let r=He(t.normals,S);x.colorNode=E(Re(w(r.xyz.add(q(0,0,1e-4))).mul(.5).add(.5),1))}let D={target:e.getRenderTarget(),clear:e.getClearColor(new T),alpha:e.getClearAlpha(),auto:e.autoClear,tone:e.toneMapping};e.toneMapping=0,e.setClearColor(0,0);for(let t of[d,f])e.setRenderTarget(t),e.clear();e.autoClear=!1;let O=new De;Zt(e,[d,f],()=>r.forEach((r,i)=>{cr.forEach((a,o)=>{let c=yr(a,r.crownWidth),l=Math.max(1,Math.round(c*30*30/1e4)),u=Math.ceil(Math.sqrt(l)),p=30/u,h=Ir(1e3+r.species*31+o*7),g=[],_=Array.from({length:u*u},(e,t)=>t).sort(()=>h()-.5).slice(0,l);for(let e of _){let t=(e%u+.15+.7*h())*p,i=(Math.floor(e/u)+.15+.7*h())*p,a=r.types[Math.floor(h()*r.types.length)]??0,o=22*(.72+.5*h());g.push({x:t,d:i,s:o/n[a].height,type:a,tint:.62+.7*h()})}Dr.forEach((n,r)=>{let a=Math.cos(n*Mr),c=Math.sin(n*Mr),l=+(n>=15),u=[],p=[],h=[],_=[];for(let e of g){let n=t.frames[e.type],r=n.w*e.s,i=n.h*e.s,o=i/2*a+e.d*c;for(let t of[0,-30,30]){let n=e.x+t;if(n+r/2<0||n-r/2>30)continue;let{u0:a,v0:s,du:c,dv:d}=v(e.type,l),f=u.length/3,m=-e.d;for(let[t,l]of[[0,0],[1,0],[1,1],[0,1]])u.push(n+(t-.5)*r,o+(l-.5)*i,m),p.push(a+t*c,s+(1-l)*d),h.push(e.tint,l*.9+e.d/30*.1);_.push(f,f+1,f+2,f,f+2,f+3)}}let b=new Fe;b.setAttribute(`position`,new ie(u,3)),b.setAttribute(`uv`,new ie(p,2)),b.setAttribute(`shade`,new ie(h,2)),b.setIndex(_);let S=new Ge(0,30,m[r]-Ar,-3,-1,40);S.position.set(0,0,1),S.updateMatrixWorld();let C=(i*cr.length+o)*Dr.length+r,w=C%s,T=Math.floor(C/s);for(let[t,n]of[[d,y],[f,x]]){let r=new Ne(b,n);r.frustumCulled=!1,O.add(r),e.setRenderTarget(t),t.viewport.set(w*Or,T*kr,Or,kr),t.scissor.set(w*Or,T*kr,Or,kr),t.scissorTest=!0,e.clearDepth(),e.render(O,S),O.remove(r)}b.dispose()})})}));for(let e of[d,f])e.scissorTest=!1,e.viewport.set(0,0,s*Or,l*kr);e.autoClear=D.auto,e.toneMapping=D.tone,e.setRenderTarget(D.target),e.setClearColor(D.clear,D.alpha),y.dispose(),x.dispose(),en(e,[d,f]);let k=Array.from({length:i},()=>null);try{let t=await e.readRenderTargetPixelsAsync(d,0,0,s*Or,l*kr),n=s*Or*4;r.forEach((e,r)=>{let i=(r*cr.length+1)*Dr.length+1,a=i%s,o=Math.floor(i/s),c=0,l=0,u=0,d=0;for(let e=o*kr;e<(o+1)*kr;e++)for(let r=a*Or;r<(a+1)*Or;r++){let i=e*n+r*4;t[i+3]<128||(c+=t[i],l+=t[i+1],u+=t[i+2],d++)}d&&(k[e.species]=[c/d/255/jr,l/d/255/jr,u/d/255/jr])})}catch{}return{albedo:d,normals:f,cols:s,rows:l,frameH:m,slotOf:h,variants:a,meanAlbedo:k,dispose:()=>(d.dispose(),f.dispose())}}var Rr=()=>({chroma:K(.4),tint:K(new o(1,1,1))});function zr(e,t=Rr()){return{cutoff:K(4e3),band:K(.2),chroma:t.chroma,tint:t.tint,flat:K(0),canopySkylight:K(0),gapEye:K(new ft),wedge:K(new ft),hide:K(new ft(0,0,0,0)),hideSpan:K(new L(0,360)),snow:e}}var Br=(e,t)=>{let n=Be(e,q(.2126,.7152,.0722));return G(q(n,n,n),e,t.chroma).mul(t.tint)},Vr=(e,t)=>I(t.cutoff,t.cutoff.mul(t.band.add(1)),e),Hr=e=>B(e.flat.greaterThan(.5),H(.5),pt()),Ur=(e,t,n)=>{let r=e.sub(n.hide.x),i=t.sub(n.hide.y),a=P(r,i).div(Mr),o=ye(a.sub(n.hideSpan.x).div(360)).mul(360);return n.hide.z.greaterThan(0).and(r.mul(r).add(i.mul(i)).lessThan(n.hide.z.mul(n.hide.z))).and(o.lessThanEqual(n.hideSpan.y))};function Wr(e,t,n,r){let i=new de;i.setAttribute(`position`,new ie([0,0,0,1,0,0,1,1,0,0,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute(`pA`,new ce(e.a,4)),i.setAttribute(`pB`,new ce(e.b,4)),i.setAttribute(`pC`,new ce(e.c,4));let a=new ce(new Float32Array(e.count*4),4);i.setAttribute(`pClass`,a),i.instanceCount=e.count;let o=We(`pA`,`vec4`),s=We(`pB`,`vec4`),l=We(`pC`,`vec4`),u=We(`pClass`,`vec4`),d=$e(t.frameH,`float`),f=$e(t.slotOf.length?t.slotOf:[0],`float`),m=Dr.length,h=cr.length,g=X(H(0),`vPatchU`),_=X(H(0),`vPatchV`),y=X(Re(0),`vPatchInfo`).setInterpolation(`flat`),b=X(Re(0),`vPatchSeed`).setInterpolation(`flat`),x=X(q(0),`vPatchRight`).setInterpolation(`flat`),C=X(q(0),`vPatchUp`).setInterpolation(`flat`),T=X(q(0),`vPatchClass`).setInterpolation(`flat`),E=new _t({side:2,alphaTest:.5});E.positionNode=p(()=>{let e=Z.xy,t=q(o.x,o.z,o.y.negate()).sub(Qe),r=w(W(t.x,t.z).add(W(1e-4,0))),i=r.mul(-15),a=o.z.add(s.x.mul(i.x)).add(s.y.mul(i.y.negate())),p=q(o.x.add(i.x),a,o.y.negate().add(i.y)),h=w(p.sub(Qe)),S=w(Ie(h,q(0,1,0))),E=Ie(S,h),D=w(q(s.x.negate(),1,s.y)),O=ue(tt(Be(h.negate(),D),0,1)).div(Mr),k=o.w.div(22),A=tt(ut(Kr(O)),0,m-2),j=c(d.element(me(A)),d.element(me(A.add(1)))).mul(k),M=H(30).mul(v(r.x).add(v(r.y))),N=re(p.sub(Qe)).greaterThan(n.cutoff.mul(n.band.add(1)).add(30)),P=Ur(o.x,o.y,n).or(N);g.assign(e.x.sub(.5).mul(M).div(30)),_.assign(e.y.mul(j)),y.assign(Re(O,s.z,f.element(me(s.w)),k)),b.assign(Re(l.x,re(p.sub(Qe)),B(P,H(0),H(1)),0)),x.assign(S),C.assign(E),T.assign(u.xyz);let F=p.add(S.mul(e.x.sub(.5).mul(M))).add(E.mul(e.y.mul(j).sub(k.mul(Ar))));return B(P,q(0,-1e6,0),F)})();let D=(e,n)=>{let r=ut(e.div(t.cols)),i=e.sub(r.mul(t.cols)),a=ye(g.add(b.x.mul(7.31))),o=n.div(d.element(me(e.mod(m))).mul(y.w)),s=(e=>W(e.add(i).div(t.cols),H(1).sub(o).add(r).div(t.rows)))(a),c=W(g.dFdx().div(t.cols).mul(Pr),o.dFdx().negate().div(t.rows).mul(Fr)),l=W(g.dFdy().div(t.cols).mul(Pr),o.dFdy().negate().div(t.rows).mul(Fr)),u=o.greaterThanEqual(.01).and(o.lessThanEqual(.99)),f=He(t.albedo.texture,s).grad(c,l),p=He(t.normals.texture,s).grad(c,l);return{a:B(u,f,Re(0)),n:p}},O=(()=>{let e=B(n.flat.greaterThan(.5),H(.5),te(S.xy)),t=tt(Kr(y.x),0,m-1),r=j(ut(t).add(B(ye(t).greaterThan(e),H(1),H(0))),m-1),i=tt(qr(y.y),0,h-1),a=j(ut(i).add(B(ye(i).greaterThan(ye(e.mul(5.7))),H(1),H(0))),h-1),o=y.z.mul(h).add(a).mul(m).add(r);return D(o,_)})(),k=O.a.a,A=p(()=>{let e=Vr(b.y,n),t=b.z.greaterThan(.5).and(Hr(n).greaterThanEqual(e)).and(Xe(R.x,R.z,n.gapEye,n.wedge).not()),r=n.detail?t.and(n.detail.covers(R.x,R.z.negate()).not()):t,i=B(n.flat.greaterThan(.5),H(.5),H(Nr));return B(r.and(k.greaterThan(i)),H(1),H(0))})(),N=O.a.rgb.div(c(k,.001)).div(jr).mul(b.x.mul(.08).add(.96)),P=Br(G(N,q(.78,.81,.86).mul(Be(N,q(.3,.59,.11)).mul(2).add(.55)),n.snow.mul(.2)),n);E.colorNode=Re(B(n.flat.greaterThan(.5),q(0),P),A),M(E,B(n.flat.greaterThan(.5),T,P.mul(n.canopySkylight))),E.normalNode=p(()=>{let e=O.n.xyz.div(c(O.n.a,.001)).mul(2).sub(1),t=w(Ie(C,x)),n=w(x.mul(e.x).add(C.mul(e.y)).add(t.mul(e.z)));return w(ge.mul(Re(n,0)).xyz)})(),E.receivedShadowNode=r;let F=new Ne(i,E);F.frustumCulled=!1,F.receiveShadow=!0,F.name=`stand-patches`;let I=Er(F,e,Math.max(...t.frameH),22,30);return{mesh:F,count:e.count,setClasses(t){let n=a.array;if(!t)n.fill(0);else for(let r=0;r<e.count;r++)n.set([Gr(t[r*3]),Gr(t[r*3+1]),Gr(t[r*3+2]),1],r*4);a.needsUpdate=!0,I.syncClasses()}}}var Gr=e=>e/255;function Kr(e){let t=Dr,n=H(t.length-1);for(let r=t.length-2;r>=0;r--)n=B(e.lessThan(t[r+1]),H(r).add(tt(e.sub(t[r]).div(t[r+1]-t[r]),0,1)),n);return n}function qr(e){let t=cr,n=H(t.length-1);for(let r=t.length-2;r>=0;r--)n=B(e.lessThan(t[r+1]),H(r).add(tt(e.sub(t[r]).div(t[r+1]-t[r]),0,1)),n);return n}var Jr=`snag`,Yr=.12,Xr=.2,Zr={label:`Snag (burnt)`,crownRatio:Yr,crownBase:.12,broadleaf:!1},Qr={ashGone:1.5,herbFull:3,shrubStart:4,shrubFull:14,regenStart:10,regenFull:25,fallStart:8,fallHalf:25},$r=1950,ei={ash:[.035,.032,.03],ashGrey:[.1,.095,.09],herbDry:[.25,.225,.1],herb:[.215,.235,.075],shrub:[.12,.14,.095],regen:[.05,.08,.037],snag:[.05,.044,.054],farStand:[.085,.09,.07]},ti=.6,ni=.45;function ri(e,t){return(n,r)=>{let i=e(n,r),a=t(n,r)??0;return!(a>0)||i!==null?i:ni*a}}var ii=.3,ai=e=>{if(!e||Number.isNaN(e.getTime()))return null;let t=e.getUTCFullYear(),n=Date.UTC(t,0,1),r=Date.UTC(t+1,0,1);return t+(e.getTime()-n)/(r-n)};function oi(e,t){return typeof e!=`number`||!Number.isFinite(e)?3:Math.max(0,t-(Math.floor(e)+.6))}function si(e){let t=Qr;return e<=t.fallStart?1:.1+.9*2**(-(e-t.fallStart)/(t.fallHalf-t.fallStart))}var ci=e=>Math.round(e-3-.6),li=e=>Math.min(1,Math.max(0,(e-$r)/100));function ui(e){let t=e?.burntYear??e?.fireYear;if(!e||!Array.isArray(t)||t.length!==e.columns*e.rows)return null;let n=new Float32Array(t.length).fill(NaN),r=!1;return t.forEach((e,t)=>{typeof e==`number`&&Number.isFinite(e)&&e>1800&&e<2200&&(n[t]=e,r=!0)}),r?n:null}var di=e=>e.some(e=>e.code.includes(7)),fi=e=>e.some(e=>e.code.includes(7)||e.code.includes(pi)),pi=8;function mi(e){return(t,n)=>{for(let r of e){let e=(t-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(e<0||i<0||e>r.columns-1||i>r.rows-1)continue;let a=Math.min(r.columns-2,Math.floor(e)),o=Math.min(r.rows-2,Math.floor(i)),s=e-a,c=i-o,l=(e,t)=>+(r.code[t*r.columns+e]===7);return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c}return null}}function hi(e,t,n){for(let r of e){let e=(t-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(e<-.5||i<-.5||e>r.columns-.5||i>r.rows-.5)continue;if(!r.fireYear)return null;let a=Math.floor(e),o=Math.floor(i),s=null,c=1/0;for(let[t,n]of[[a,o],[a+1,o],[a,o+1],[a+1,o+1]]){if(t<0||n<0||t>=r.columns||n>=r.rows)continue;let a=r.fireYear[n*r.columns+t],o=(e-t)**2+(i-n)**2;Number.isFinite(a)&&o<c&&(s=a,c=o)}return s}return null}function gi(e,t,n,r=()=>void 0){let i=e.fields.length,a=e.fields.indexOf(`x`),o=e.fields.indexOf(`y`),s=e.fields.indexOf(`species`),c=e.fields.indexOf(`crownWidth`),l=e.fields.indexOf(`height`);if(!di(t)||a<0||o<0||s<0)return{table:e,snags:0,fallen:0};let u=mi(t),d=e.species.indexOf(Jr),f=d>=0?d:e.species.length,p=e.data instanceof Float32Array?new Float32Array(e.count*i):Array(e.count*i),m=[],h=0,g=0,_=0;for(let d=0;d<e.count;d++){let v=d*i,y=e.data[v+a],b=e.data[v+o],x=u(y,b)??0,S=_*i;for(let t=0;t<i;t++)p[S+t]=e.data[v+t];if(x>0&&e.data[v+s]!==f&&Oi(y+.37,b-.21)<x){let i=oi(hi(t,y,b),n);if(Oi(y-.53,b+.29)>=si(i)){g++;continue}c>=0&&l>=0&&!fr(e,d,r)&&(p[S+c]=Math.min(e.data[v+c]>0?e.data[v+c]:1/0,Yr*e.data[v+l])),p[S+s]=f,h++}e.ids&&m.push(e.ids[d]),_++}if(!h&&!g)return{table:e,snags:h,fallen:g};let v=_===e.count?p:p.slice(0,_*i);return{table:{...e,species:d>=0?e.species:[...e.species,Jr],count:_,data:v,...e.ids?{ids:m}:{}},snags:h,fallen:g}}function _i(e,t,n){let r=gi(e.trees,t,n,t=>e.species?.[t]?.crownRatio);return r.table===e.trees?{scene:e,snags:0,fallen:0}:{scene:{...e,trees:r.table,species:{...e.species??{},[Jr]:Zr}},snags:r.snags,fallen:r.fallen}}function vi(e,t){let n=new Uint8Array(e.columns*e.rows*4);for(let r=0;r<e.code.length;r++){if(e.code[r]===pi&&(n[r*4+2]=255),e.code[r]!==7)continue;let i=e.fireYear&&Number.isFinite(e.fireYear[r])?e.fireYear[r]:t;n[r*4]=255,n[r*4+1]=Math.round(li(Math.floor(i))*255)}return n}function yi(e,t,n){let r=e.columns*e.rows,i=e.cover&&e.cover.length===r?e.cover.slice():Array(r).fill(0).map((n,r)=>e.heights[r]===null?null:e.west+r%e.columns*e.spacing>t?0:null),a=Array(r).fill(null);for(let r=0;r<i.length;r++)e.west+r%e.columns*e.spacing>t&&(i[r]===0||i[r]===1)&&(i[r]=7,a[r]=n);return{...e,cover:i,burntYear:a}}var bi={forest:0,sparse:1,shrub:2,herb:3,rock:4,water:5,cut:6,burnt:7,rockyStand:8},xi=new Set(Object.values(bi)),Si={0:1,1:.55,2:.2,3:.12,4:0,5:0,6:1,7:1,8:1},Ci={0:1,1:.5,2:0,3:0,4:0,5:0,6:1,7:1,8:1};function wi(e){if(!e?.cover||e.cover.length!==e.columns*e.rows)return null;let t=e.columns*e.rows,n=new Int8Array(t).fill(-1),r=!1;for(let i=0;i<t;i++){let t=e.cover[i];if(typeof t==`number`&&xi.has(t)&&t!==bi.rockyStand){let a=e.canopy?.[i];n[i]=t===bi.rock&&typeof a==`number`&&a>=.1?bi.rockyStand:t,r=!0}}return r?{west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,code:n,fireYear:ui(e)}:null}function Ti(e){return[e.terrain,e.farTerrain,e.skylineTerrain].map(wi).filter(e=>!!e)}function Ei(e){if(!e.length)return null;let t={forest:0,sparse:0,shrub:0,herb:0,rock:0,water:0,cut:0,burnt:0,rockyStand:0,unknown:0},n=Object.keys(bi);for(let r of e)for(let e of r.code)e<0?t.unknown++:t[n[e]]++;return t}function Di(e,t,n=1){return(r,i)=>{for(let a of e){let e=(r-a.west)/a.spacing,o=(i-a.south)/a.spacing;if(e<0||o<0||e>a.columns-1||o>a.rows-1)continue;let s=Math.min(a.columns-2,Math.floor(e)),c=Math.min(a.rows-2,Math.floor(o)),l=e-s,u=o-c,d=(e,r)=>{let i=a.code[r*a.columns+e];return i<0?n:t[i]};return(d(s,c)*(1-l)+d(s+1,c)*l)*(1-u)+(d(s,c+1)*(1-l)+d(s+1,c+1)*l)*u}return null}}function Oi(e,t){let n=Math.imul(Math.round(e*10)|0,668265261)^Math.imul(Math.round(t*10)|0,374761393)^1540483477;return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),((n^n>>>16)>>>0)/4294967296}function ki(e,t){let n=e.fields.length,r=e.fields.indexOf(`x`),i=e.fields.indexOf(`y`),a=[];for(let o=0;o<e.count;o++){let s=e.data[o*n+r],c=e.data[o*n+i],l=t(s,c)??1;(l>=1||l>0&&Oi(s,c)<l)&&a.push(o)}return a}function Ai(e,t){let n=ki(e,t);if(n.length===e.count)return{table:e,removed:0};let r=e.fields.length,i=e.data instanceof Float32Array?new Float32Array(n.length*r):Array(n.length*r);return n.forEach((t,n)=>{for(let a=0;a<r;a++)i[n*r+a]=e.data[t*r+a]}),{table:{...e,count:n.length,data:i,...e.ids?{ids:n.map(t=>e.ids[t])}:{}},removed:e.count-n.length}}function ji(e){let t=Ti(e);if(!t.length)return{scene:e,removed:0,rasters:t};let{table:n,removed:r}=Ai(e.trees,Di(t,Si));return{scene:r?{...e,trees:n}:e,removed:r,rasters:t}}function Mi(e){let t=new Uint8Array(e.columns*e.rows*4),n={[bi.sparse]:0,[bi.shrub]:1,[bi.herb]:2,[bi.rock]:3};for(let r=0;r<e.code.length;r++){let i=n[e.code[r]];i!==void 0&&(t[r*4+i]=255)}return t}var Ni={via:{chroma:1,tint:[1,1,1]},photo:{chroma:.7,tint:[.96,.99,1.05]}};function Pi(e,t=42){let{columns:n,rows:r,spacing:i,heights:a,canopy:o}=e,s=(e,t)=>a[Math.min(r-1,Math.max(0,t))*n+Math.min(n-1,Math.max(0,e))],c=Array(n*r).fill(null);for(let e=0;e<r;e++)for(let r=0;r<n;r++){let a=s(r,e),l=s(r+1,e),u=s(r-1,e),d=s(r,e+1),f=s(r,e-1);if(a===null||l===null||u===null||d===null||f===null)continue;let p=Math.atan(Math.hypot((l-u)/(2*i),(d-f)/(2*i)))*180/Math.PI,m=e*n+r;if(p>t){c[m]=bi.rock;continue}let h=o?.[m];typeof h==`number`&&(c[m]=h<.05?bi.herb:h<.2?bi.shrub:h<.35?bi.sparse:bi.forest)}return c}function Fi(e){let t=new Uint8Array(e.columns*e.rows*4);for(let n=0;n<e.code.length;n++)e.code[n]===bi.water&&(t[n*4]=255);return t}function Ii(e){if(!e.cover||e.cover.length!==e.columns*e.rows)return{grid:e,posts:0};let t=e.earthCurvature?.earthRadiusMeters??6371e3,n=e.earthCurvature?.refraction??.13,r=null,i=0;for(let a=0;a<e.cover.length;a++){if(e.cover[a]!==bi.water)continue;let o=e.west+a%e.columns*e.spacing,s=e.south+Math.floor(a/e.columns)*e.spacing,c=-((o*o+s*s)/(2*t))*(1-n),l=e.heights[a];typeof l==`number`&&Number.isFinite(l)&&l>=c||(r??=e.heights.slice(),r[a]=c,i++)}return r?{grid:{...e,heights:r},posts:i}:{grid:e,posts:i}}function Li(e){let t=Math.max(1,...e.map(e=>e.raster.columns)),n=[],r=0;for(let t of e)n.push({row:r,columns:t.raster.columns,rows:t.raster.rows}),r+=t.raster.rows+2;let i=Math.max(1,r-2),a=new Uint8Array(t*i*4);return e.forEach((e,r)=>{let i=e.texels(e.raster),{columns:o,rows:s}=e.raster;for(let e=0;e<s;e++)a.set(i.subarray(e*o*4,(e+1)*o*4),(n[r].row+e)*t*4)}),{width:t,height:i,data:a,sections:n}}function Ri(e,t,n,r=2022){if(!e.length)return null;let i=e.map(e=>({raster:e,texels:Mi}));t&&i.push({raster:t,texels:Fi});let a=fi(e);if(a)for(let t of e)i.push({raster:t,texels:e=>vi(e,r)});let o=Li(i),s=new C(o.data,o.width,o.height);s.magFilter=U,s.minFilter=U,s.generateMipmaps=!1,s.wrapS=s.wrapT=Pe,s.needsUpdate=!0;let c=(e,t)=>({west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,row:o.sections[t].row}),l=e.length+ +!!t;return{texture:s,width:o.width,height:o.height,grids:e.map(c),sea:t?{...c(t,e.length),inner:n}:null,burn:a?e.map((e,t)=>c(e,l+t)):null}}function zi(e,t,n,r){let i=n.x.sub(t.west).div(t.spacing),a=n.y.sub(t.south).div(t.spacing),o=j(j(i.add(.5),H(t.columns-.5).sub(i)),j(a.add(.5),H(t.rows-.5).sub(a))),s=tt(i.add(.5),.5,t.columns-.5).div(e.width),c=tt(a.add(.5),.5,t.rows-.5).add(t.row).div(e.height),l=He(e.texture,W(s,c));return{t:r?l.level(H(0)):l,posts:o}}function Bi(e,t,n=!1){let r=Re(0,0,0,0);for(let i of[...e.grids].reverse()){let{t:a,posts:o}=zi(e,i,t,n);r=G(r,a,I(.5,2.5,o))}return r}function Vi(e,t,n,r=!1){if(!e.burn)return{share:H(0),age:H(0),rocky:H(0)};let i=Re(0,0,0,0);for(let n of[...e.burn].reverse()){let{t:a,posts:o}=zi(e,n,t,r);i=G(i,a,I(.5,2.5,o))}let a=i.y.div(c(i.x,1/255)).mul(100).add($r).round();return{share:i.x,age:c(n.sub(a.add(.6)),0),rocky:i.z}}function Hi(e,t,n=300){let r=e.sea;if(!r)return H(0);let i=r.inner,{t:a,posts:o}=zi(e,r,t,!1),s=j(j(t.x.sub(i.west),H(i.east).sub(t.x)),j(t.y.sub(i.south),H(i.north).sub(t.y)));return a.x.mul(I(.5,1.5,o)).mul(H(1).sub(I(-n,0,s)))}var Ui=()=>({chroma:K(1),tint:K(new o(1,1,1)),via:K(1),viewYear:K(2025.5)});function Wi(e,t,n){e.chroma.value=Ni[t].chroma,e.tint.value.set(...Ni[t].tint),e.via.value=+(t===`via`),typeof n==`number`&&Number.isFinite(n)&&(e.viewYear.value=n)}var Gi=(e,t)=>{let n=Be(e,q(.2126,.7152,.0722));return G(q(n,n,n),e,t.chroma).mul(t.tint)},Ki=1e3;function qi(){let e=R.sub(Qe),t=c(re(e.xz),.001),n=W(P(e.x,e.z.negate()),P(e.y,t)).mul(Ki),r=w(e);return{q:n,foot:c(re(r.dFdx()).add(re(r.dFdy())).mul(.5*Ki),1e-4),dist:re(e)}}function Ji(e,t,n){let r=d(c(e.mul(n),t)),i=ut(r),a=Oe(i);return{s0:a,s1:a.mul(2),t:r.sub(i)}}function Yi(e,t,n,r){let{s0:i,s1:a,t:o}=Ji(t,H(r.minCell*Ki).div(n),r.px),s=t=>O(W(e.x.div(t),e.y.div(t.mul(r.stretch))).add(r.offset));return G(s(i),s(a),o).mul(1.5)}var Xi=(e,t)=>ye(fe(Be(e.add(t),W(12.9898,78.233))).mul(43758.5453));function Zi(e,t,n,r,i){let{s0:a,s1:o,t:s}=Ji(t,H(i.minCell*Ki).div(n),i.px),c=t=>{let n=ut(W(e.x.div(t),e.y.div(t.mul(i.stretch))));return B(Xi(n,i.offset).lessThan(r),H(1),H(0))};return B(s.lessThan(.5),c(a),c(o))}function Qi(e,t,n,r){let{s0:i,s1:a,t:o}=Ji(t,H(r.minCell*Ki).div(n),r.px),s=i.mul(n).div(Ki),c=a.mul(n).div(Ki),l=t=>O(e.div(t).add(r.offset));return G(l(s),l(c),o).mul(1.5)}var $i=.35,ea=.32,ta=.12,na=8,ra=null;function ia(){if(ra)return ra;let e=kt(41,na,3),t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let r=0;r<256;r++)t.fill(Math.round(Math.min(1,Math.max(0,e(r/256,n/256)))*255),(n*256+r)*4,(n*256+r)*4+4);let n=new C(t,256,256);return n.wrapS=n.wrapT=ze,n.magFilter=U,n.minFilter=Y,n.generateMipmaps=!0,n.needsUpdate=!0,ra=n}function aa(e){let t=e=>{let t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=ee.toHalfFloat(e[n]);return t},n=n=>{let r=new C(t(n),e.columns,e.rows,Ce,y);return r.magFilter=U,r.minFilter=U,r.generateMipmaps=!1,r.wrapS=r.wrapT=Pe,r.needsUpdate=!0,r};return{stand:n(e.stand),colour:n(e.colour)}}function oa(e,t,n,r,a,o=null,s=H(2025.5)){let c=(e,t,n)=>{if(!o)return H(0);let r=Bi(o,W(e,t),n);return tt(r.y.add(r.z).add(r.w),0,1)},l=aa(t),u=K(1),d=(e,n)=>W(e.sub(t.west).div(t.cell*t.columns),n.negate().sub(t.south).div(t.cell*t.rows)),f=e=>e.x.greaterThanEqual(0).and(e.x.lessThanEqual(1)).and(e.y.greaterThanEqual(0)).and(e.y.lessThanEqual(1)),m=new _t;m.positionNode=p(()=>{let e=d(i.x,i.z),t=He(l.stand,e).level(H(0)),n=B(f(e),I(H(ta*.6),H(.35),t.x),H(0)),r=H(1).sub(I(.05,.5,c(i.x,i.z.negate(),!0))),a=o?.burn?Vi(o,W(i.x,i.z.negate()),s,!0).share:H(0);return i.add(q(0,t.y.mul(n).mul(r).mul(.92).mul(H(1).sub(a.mul(1-ti))),0))})();let h=R,g=He(ia()),v=e=>g.sample(e.div(na)).r.mul(2).sub(1),y=W(v(h.xz.mul(.011)),v(h.xz.mul(.011).add(19.3))).mul(t.cell*.45),x=d(h.x.add(y.x),h.z.add(y.y)),S=He(l.stand,x),C=B(f(x),S.x,H(0)),w=re(h.sub(Qe)),{q:T,foot:E,dist:D}=qi(),O=Yi(T,E,D,{px:1.1,stretch:5,minCell:4,offset:3.1}).mul(.65).add(Yi(T,E,D,{px:3.2,stretch:4,minCell:12,offset:7.7}).mul(.35)).toVar(),k=v(h.xz.mul(.004).add(23.1)).mul(.07).add(v(h.xz.mul(.0011).add(29.3)).mul(.05)),A=H(1).sub(tt(C,0,1)),j=I(H(.2).sub(A.mul(.25)),H(.65).sub(A.mul(.25)),O.negate()).toVar(),N=G(H(1),H(ea),j).div(1-$i*.6799999999999999),P=He(l.colour,x).rgb.mul(u),F=o?.burn?Vi(o,W(h.x,h.z.negate()),s):null,ee=F?j.mul(F.rocky).mul(.75):H(0),te=G(P.mul(O.mul(.2).add(k).add(1)).mul(N),q(.3,.28,.22),ee),L=F?F.share.toVar():H(0),ne=te;if(F){let e=ei,t=Qr,n=F.age,r=e=>q(e[0],e[1],e[2]),i=G(G(G(r(e.ash),r(e.herb),I(0,t.herbFull,n)),r(e.shrub),I(t.shrubStart,t.shrubFull,n)),r(e.regen),I(t.regenStart,t.regenFull,n)),a=I(.05,.5,Yi(T,E,D,{px:1,stretch:7,minCell:3,offset:11.3}).negate()),o=G(G(r(e.farStand),i,.7).mul(O.mul(.15).add(k).add(1)),r(e.snag),a.mul(.6)).mul(G(H(1),H(.7),j));ne=G(te,o,L)}m.colorNode=p(()=>{let e=Vr(w,n);return b(Hr(n).greaterThanEqual(e),()=>ae()),b(Xe(h.x,h.z,n.gapEye,n.wedge),()=>ae()),n.detail&&b(n.detail.covers(h.x,h.z.negate()),()=>ae()),b(C.lessThanEqual(ta).or(Ur(h.x,h.z.negate(),n)).or(c(h.x,h.z.negate(),!1).greaterThan(.5)),()=>ae()),F&&b(n.flat.greaterThan(.5).and(L.greaterThan(.5)).and(Zi(T,E,D,ii,{px:1,stretch:6,minCell:3,offset:5.9}).lessThan(.5)),()=>ae()),Re(B(n.flat.greaterThan(.5),q(0),Br(ne,n)),1)})(),M(m,B(n.flat.greaterThan(.5),a,Br(ne,n).mul(n.canopySkylight))),m.normalNode=p(()=>{let e=Ke.mul(Re(1,0,0,0)).xyz,t=tt(O.dFdx().mul(.12),-.3,.3),n=_.add(e.mul(t)).normalize();return ge.mul(Re(n,0)).xyz.normalize()})(),m.receivedShadowNode=r;let ie=new Ne(e,m);if(ie.frustumCulled=!1,ie.receiveShadow=!0,ie.name=`canopy-surface`,e.computeBoundingBox(),e.boundingBox){let n=0;for(let e=1;e<t.stand.length;e+=4)n=Math.max(n,t.stand[e]);e.boundingBox.max.y+=n,e.boundingSphere=e.boundingBox.getBoundingSphere(new vt)}return{mesh:ie,gain:u,dispose:()=>(m.dispose(),l.stand.dispose(),l.colour.dispose())}}var sa={shrubStart:1,shrubFull:5,greenFull:10,standStart:13,standFull:20},ca=.5,la=.1;function ua(e){let t=e.ageYears;return typeof t==`number`&&Number.isFinite(t)?Math.max(0,t):1}function da(e){let t=e.retainedShare;return typeof t==`number`&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):0}var fa=e=>Math.min(1,Math.max(0,e/40)),pa={base:[.33,.225,.18],light:[.46,.355,.29],dark:[.15,.1,.085],maxAge:1,fade:.5},ma=2.5;function ha(e){if(!e?.canopy||e.canopy.length!==e.columns*e.rows)return null;let t=e.columns*e.rows,n=new Float32Array(t),r=new Uint8Array(t),i=!1;for(let a=0;a<t;a++){let t=e.canopy[a];typeof t==`number`&&Number.isFinite(t)&&(n[a]=Math.min(1,Math.max(0,t)),r[a]=1,i=!0)}return i?{west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,closure:n,known:r}:null}function ga(e,t,n){let{fields:r,data:i,count:a}=e.trees;if(!a)return null;let o=r.length,s=r.indexOf(`x`),c=r.indexOf(`y`),l=r.indexOf(`crownWidth`),u=r.indexOf(`height`),d=Math.max(2,Math.ceil((t.east-t.west)/n)+1),f=Math.max(2,Math.ceil((t.north-t.south)/n)+1),p=new Float32Array(d*f),[m,h]=e.camera?.position??[0,0],g=0;for(let e=0;e<a;e++){let r=e*o,a=i[r+s],_=i[r+c],v=l>=0&&i[r+l]>0?i[r+l]:u>=0?i[r+u]*.25:4;g=Math.max(g,Math.hypot(a-m,_-h));let y=(a-t.west)/n,b=(_-t.south)/n,x=Math.floor(y),S=Math.floor(b),C=y-x,w=b-S,T=Math.PI*(v/2)**2,E=(e,t,n)=>{e>=0&&t>=0&&e<d&&t<f&&(p[t*d+e]+=T*n)};E(x,S,(1-C)*(1-w)),E(x+1,S,C*(1-w)),E(x,S+1,(1-C)*w),E(x+1,S+1,C*w)}let _=Math.max(1,Math.round(30/n/2)),v=_a(_a(p,d,f,_),d,f,_),y=new Float32Array(d*f),b=new Uint8Array(d*f);for(let e=0;e<f;e++)for(let r=0;r<d;r++){let i=e*d+r;y[i]=1-Math.exp(-v[i]/(n*n)),b[i]=+(Math.hypot(t.west+r*n-m,t.south+e*n-h)<=g)}return{west:t.west,south:t.south,spacing:n,columns:d,rows:f,closure:y,known:b}}function _a(e,t,n,r){let i=new Float32Array(e.length),a=new Float32Array(e.length),o=(e,t,n,i,a)=>{for(let o=0;o<n;o++){let n=0,s=0;for(let t=0;t<=Math.min(i-1,r);t++)n+=e[a(o,t)],s++;for(let c=0;c<i;c++){t[a(o,c)]=n/s;let l=c+r+1,u=c-r;l<i&&(n+=e[a(o,l)],s++),u>=0&&(n-=e[a(o,u)],s--)}}};return o(e,i,n,t,(e,n)=>e*t+n),o(i,a,t,n,(e,n)=>n*t+e),a}function va(e){let t=new Uint8Array(e.columns*e.rows*4);for(let n=0;n<e.columns*e.rows;n++)t[n*4]=e.known[n]?Math.round(e.closure[n]*255):0,t[n*4+1]=e.known[n]?255:0,t[n*4+3]=255;return t}var ya=4e6,ba=e=>!!e&&typeof e==`object`,xa=e=>typeof e==`number`&&Number.isFinite(e);function Sa(e){if(e.quality!==`final`)return null;let t=xa(e.samples)&&e.samples>=1?Math.min(256,Math.round(e.samples)):24,n=xa(e.canopyCutoffPx)&&e.canopyCutoffPx>0?e.canopyCutoffPx:4;return{samples:t,stand:Ca(e.stand),canopyCutoffPx:n}}function Ca(e){if(e==null)return null;if(!ba(e))throw Error(`The final stand is not an object.`);let t=Array.isArray(e.fields)?e.fields.map(String):null;if(!t||![`x`,`y`,`species`,`height`].every(e=>t.includes(e)))throw Error(`The final stand lacks x, y, species or height.`);let n=Array.isArray(e.species)?e.species.map(String):[],r=xa(e.count)?Math.round(e.count):-1;if(r<0||r>4e6)throw Error(`The final stand's count must be 0 to ${ya.toLocaleString(`en`)}.`);let i=e.data,a=i instanceof Float32Array?i:Array.isArray(i)||ArrayBuffer.isView(i)&&`length`in i?Float32Array.from(i):null;if(!a||a.length<r*t.length)throw Error(`The final stand's data is shorter than count × fields.`);let o=xa(e.radiusMeters)&&e.radiusMeters>0?e.radiusMeters:0,s=Array.isArray(e.bearings)&&e.bearings.length===2&&e.bearings.every(xa)?e.bearings:[0,360],c=Array.isArray(e.ids)&&e.ids.length===r&&e.ids.every(e=>typeof e==`string`)?e.ids:void 0;if(e.ids!==void 0&&!c)throw Error(`The final stand ids must align with count.`);return{fields:t,species:n,count:r,data:a,...c?{ids:c}:{},radiusMeters:o,bearings:[s[0],s[1]]}}function wa(e,[t,n]){let r=n-t;if(r>=360||r<=-360)return!0;let i=e=>(e%360+360)%360;return i(e-t)<=(r>=0?r:i(r))+1e-9}function Ta(e,t,n,r){let i=n-t[0],a=r-t[1];return i*i+a*a>e.radiusMeters*e.radiusMeters?!1:wa(Math.atan2(i,a)*180/Math.PI,e.bearings)}function Ea(e,t,n,r){let i=[...new Set([...e.fields,...t.fields])],a=[...e.species],o=t.species.map(e=>{let t=a.indexOf(e);return t<0&&(t=a.push(e)-1),t}),s=dr(e.fields),c=i.length,l=[];for(let r=0;r<e.count;r++){let i=r*s.stride;Ta(t,n,e.data[i+s.x],e.data[i+s.y])||l.push(r)}let u=t.fields.indexOf(`x`),d=t.fields.indexOf(`y`),f=t.fields.indexOf(`height`),p=t.fields.length,m=[];for(let e=0;e<t.count;e++){let n=e*p,r=t.data[n+f];Number.isFinite(t.data[n+u])&&Number.isFinite(t.data[n+d])&&Number.isFinite(r)&&r>0&&m.push(e)}let h=l.length+m.length,g=new Float32Array(h*c);l.forEach((t,n)=>{for(let a=0;a<c;a++){let o=e.fields.indexOf(i[a]);g[n*c+a]=o>=0?e.data[t*s.stride+o]:r(i[a],e.data[t*s.stride+s.x],e.data[t*s.stride+s.y])}});let _=i.map(e=>t.fields.indexOf(e)),v=t.fields.indexOf(`x`),y=t.fields.indexOf(`y`),b=t.fields.indexOf(`species`),x=t.fields.length;return m.forEach((e,n)=>{let a=e*x,u=(l.length+n)*c,d=t.data[a+v],f=t.data[a+y];i.forEach((e,n)=>{if(n===s.species)g[u+n]=o[t.data[a+b]]??0;else{let i=_[n]>=0?t.data[a+_[n]]:NaN;g[u+n]=Number.isFinite(i)?i:r(e,d,f)}})}),{fields:i,species:a,count:h,data:g,ids:[...l.map(t=>e.ids?.[t]??`package-${t}`),...m.map(e=>t.ids?.[e]??`final-${e}`)],fromStand:m.length,kept:l.length}}function Da(e,t,n,r,i,a=.17){let o=dr(e.fields),s=[`x`,`y`,`species`,`height`,`crownWidth`,`tone`],c=[],l={radiusMeters:n,bearings:r};for(let n=0;n<e.count;n++){let r=n*o.stride,s=e.data[r+o.x],u=e.data[r+o.y],d=e.data[r+o.height];if(!Ta(l,t,s,u))continue;let f=o.crownWidth>=0?e.data[r+o.crownWidth]:d*a;if(!fr(e,n)){c.push(s,u,e.data[r+o.species],d,f,o.tone>=0?e.data[r+o.tone]:.5);continue}let p=Math.max(1,Math.round(Math.PI*(f/2)**2*i/1e4)),m=(Math.imul(Math.round(s*10),2654435761)^Math.imul(Math.round(u*10),2246822507))>>>0,h=()=>(m=Math.imul(m^m>>>15,739982445)+1831565813>>>0,m/4294967296);for(let n=0;n<p;n++){let n=f/2*Math.sqrt(h()),i=h()*Math.PI*2,p=s+n*Math.cos(i),m=u+n*Math.sin(i);if(!Ta(l,t,p,m))continue;let g=d*(.75+.5*h());c.push(p,m,e.data[r+o.species],g,g*a*(.85+.3*h()),h())}}return{fields:s,species:[...e.species],count:c.length/s.length,data:Float32Array.from(c),radiusMeters:n,bearings:r}}function Oa(e,t,n,r,i=500){if(e.count>0)return e;let a=dr(e.fields),o=e.fields.map(e=>e===`tone`?.5:0);return a.x>=0&&(o[a.x]=t),a.y>=0&&(o[a.y]=n),a.z>=0&&(o[a.z]=r-i),a.height>=0&&(o[a.height]=1),a.crownWidth>=0&&(o[a.crownWidth]=.3),{...e,count:1,data:e.data instanceof Float32Array?Float32Array.from(o):o}}var ka=8192,Aa=e=>!!e&&typeof e==`object`,ja=e=>typeof e==`number`&&Number.isFinite(e),Ma=(e,t)=>{if(!Array.isArray(e)||e.length!==3||!e.every(e=>ja(e)&&e>=0&&e<=255))throw Error(`The capture's ${t} colour is not [r, g, b] in 0-255.`);return[Math.round(e[0]),Math.round(e[1]),Math.round(e[2])]};function Na(e){if(!Aa(e)||e.type!==`pgmaps-capture`)throw Error(`Not a capture request.`);if(typeof e.id!=`string`||!e.id)throw Error(`The capture request has no id.`);let t=e.position;if(!Array.isArray(t)||t.length!==3||!t.every(ja))throw Error(`The capture position is not [x, y, z] in metres.`);if(!Array.isArray(e.frames)||!e.frames.length)throw Error(`The capture asks for no frames.`);let n=e.frames.map((e,t)=>{if(!Aa(e))throw Error(`Frame ${t+1} is not a frame.`);let{bearingDegrees:n,pitchDegrees:r,horizontalFovDegrees:i,verticalFovDegrees:a,width:o,height:s}=e;if(![n,r,i,a,o,s].every(ja))throw Error(`Frame ${t+1} lacks a bearing, pitch, fields or size.`);let c=e=>e;if(!(c(i)>0&&c(i)<179&&c(a)>0&&c(a)<179))throw Error(`Frame ${t+1}'s fields must be between 0 and 179 degrees.`);if(Math.abs(c(r))>=90)throw Error(`Frame ${t+1}'s pitch must be under 90 degrees.`);if(!Number.isInteger(o)||!Number.isInteger(s)||c(o)<1||c(s)<1||c(o)>8192||c(s)>8192)throw Error(`Frame ${t+1}'s size must be whole pixels, 1 to ${ka} a side.`);return{bearingDegrees:c(n),pitchDegrees:c(r),horizontalFovDegrees:c(i),verticalFovDegrees:c(a),width:c(o),height:c(s)}}),r=Aa(e.classes)?e.classes:null;if(!r)throw Error(`The capture request has no classes.`);let i=(e,t)=>(Array.isArray(e)?e:[]).map((e,n)=>{if(!Aa(e)||!Array.isArray(e.polygons))throw Error(`${t} layer ${n+1} has no polygons.`);return{id:typeof e.id==`string`?e.id:`layer-${n+1}`,rgb:Ma(e.rgb,`${t.toLowerCase()} layer ${String(e.id??n+1)}`),polygons:e.polygons}}),a=i(r.layers,`Class`),o=Aa(e.zones)?e.zones:null;return{type:`pgmaps-capture`,id:e.id,position:[t[0],t[1],t[2]],frames:n,classes:{terrain:Ma(r.terrain,`terrain`),layers:a,vegetation:Ma(r.vegetation,`vegetation`),water:Ma(r.water,`water`)},...o?{zones:{terrain:Ma(o.terrain,`zone terrain`),layers:i(o.layers,`Zone`)}}:{},final:Sa(e),...e.renderOptions?{renderOptions:Ut(e.renderOptions)}:{},...ja(e.timeLeftMs)&&e.timeLeftMs>0?{timeLeftMs:e.timeLeftMs}:{}}}var Pa=Math.PI/180;function Fa(e,t){let n=t.bearingDegrees*Pa,r=t.pitchDegrees*Pa,i=[e[0],e[2],-e[1]],a=[Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)];return{position:i,forward:a,target:[i[0]+a[0]*100,i[1]+a[1]*100,i[2]+a[2]*100],up:[0,1,0],fov:t.verticalFovDegrees,aspect:Math.tan(t.horizontalFovDegrees*Pa/2)/Math.tan(t.verticalFovDegrees*Pa/2)}}function Ia(e,t,n,r=4096,i=1){let a=Math.max(1e-6,e.east-e.west),o=Math.max(1e-6,e.north-e.south),s=Math.max(1,Math.min(r,Math.ceil(a/i))),c=Math.max(1,Math.min(r,Math.ceil(o/i))),l=a/s,u=o/c,d=new Uint8Array(s*c*4),f=new Uint32Array(d.buffer),p=e=>new Uint32Array(new Uint8Array([e[0],e[1],e[2],255]).buffer)[0];f.fill(p(t));let m=[],h={},g=[];for(let t of n){let n=0,r=!1,i=p(t.rgb);for(let a of t.polygons){let t=a.filter(e=>Array.isArray(e)&&e.length>=3);if(!t.length)continue;let o=1/0,d=-1/0;for(let n of t)for(let[t,i]of n)(t<e.west||t>e.east||i<e.south||i>e.north)&&(r=!0),i<o&&(o=i),i>d&&(d=i);let p=Math.max(0,Math.ceil((e.north-d)/u-.5)),m=Math.min(c-1,Math.floor((e.north-o)/u-.5));for(let r=p;r<=m;r++){let a=e.north-(r+.5)*u;g.length=0;for(let e of t)for(let t=0,n=e.length-1;t<e.length;n=t++){let[r,i]=e[t],[o,s]=e[n];i>a!=s>a&&g.push(r+(a-i)*(o-r)/(s-i))}g.sort((e,t)=>e-t);for(let t=0;t+1<g.length;t+=2){let a=Math.max(0,Math.ceil((g[t]-e.west)/l-.5)),o=Math.min(s-1,Math.ceil((g[t+1]-e.west)/l-.5)-1);o>=a&&(f.fill(i,r*s+a,r*s+o+1),n+=o-a+1)}}}h[t.id]=n,r&&m.push(t.id)}return{data:d,width:s,height:c,bounds:e,texel:[l,u],cut:m,painted:h}}function La(e,t,n){return _n({grids:e.map(e=>[e.bounds.west,e.bounds.south,e.bounds.east,e.bounds.north,e.maxSide??4096,e.minTexel??1]),terrain:t,layers:n.map(e=>[e.id,e.rgb,e.polygons])})}var Ra=(e,t,n)=>Math.ceil(e*t/256)*256/n;function za(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*r*2**-24:n===31?r?NaN:t*(1/0):t*(1+r/1024)*2**(n-15)}function Ba(e,t,n,r,i,a=t){let o=new Float32Array(t*n);for(let s=0;s<n;s++)for(let n=0;n<t;n++){let c=e[s*a+n];o[s*t+n]=c>=1||!(c>=0)?0:r*i/(i-c*(i-r))}return o}function Va(e,t,n,r,i=t*4){let a=new Uint8ClampedArray(t*n*4),o=Ua();for(let s=0;s<n;s++)for(let n=0;n<t;n++){let c=s*t+n;if(!(r[c]>0))continue;let l=s*i+n*4,u=c*4;a[u]=o[e[l]&65535],a[u+1]=o[e[l+1]&65535],a[u+2]=o[e[l+2]&65535],a[u+3]=255}return a}var Ha=null;function Ua(){if(!Ha){Ha=new Uint8ClampedArray(65536);for(let e=0;e<65536;e++)Ha[e]=Math.round(za(e)*255)}return Ha}function Wa(e,t,n,r,i,a){let o=t*r;for(let t=0;t<n;t++)for(let n=0;n<o;n++)a[t*o+n]=e[t*i+n];return a}function Ga(e,t,n,r,i){let a=t.bearingDegrees*Pa,o=t.pitchDegrees*Pa,s=[Math.sin(a)*Math.cos(o),Math.cos(a)*Math.cos(o),Math.sin(o)],c=[Math.cos(a),-Math.sin(a),0],l=[-Math.sin(a)*Math.sin(o),-Math.cos(a)*Math.sin(o),Math.cos(o)],u=Math.tan(t.horizontalFovDegrees*Pa/2),d=Math.tan(t.verticalFovDegrees*Pa/2);for(let a=Math.floor(r/2);a<t.height;a+=r)for(let o=Math.floor(r/2);o<t.width;o+=r){let r=n[a*t.width+o];if(!(r>0))continue;let f=((o+.5)/t.width*2-1)*u,p=(1-(a+.5)/t.height*2)*d;i(e[0]+r*(s[0]+c[0]*f+l[0]*p),e[1]+r*(s[1]+c[1]*f+l[1]*p),e[2]+r*(s[2]+c[2]*f+l[2]*p))}}var Ka=e=>`${(e/1e3).toFixed(1)} km`,qa=(e,t)=>`${t?(100*e/t).toFixed(e&&e<t/1e3?2:1):`0`}%`;function Ja(e){let{seen:t}=e,n=[],r=[];t.beyondTrees>0&&(e.treeReachMeters===null?(n.push(`no trees drawn`),r.push(`The package carries no stems: the frames' ground is bare, screening nothing.`)):(n.push(`trees past ${Ka(e.treeReachMeters)} not drawn`),r.push(`Trees are drawn only as the package's ${e.stems.toLocaleString(`en-CA`)} stems, the farthest ${Math.round(e.treeReachMeters).toLocaleString(`en-CA`)} m from the eye; ground beyond them (${qa(t.beyondTrees,t.drawn)} of the frames' drawn pixels) is bare and screens nothing.`))),t.invented>0&&(n.push(`terrain past ${Ka(e.realGroundMeters)} invented`),r.push(`Ground past the package's ${e.skylineTerrain?`skyline terrain`:e.farTerrain?`far terrain`:`terrain grid`} (its nearest edge ${Ka(e.realGroundMeters)} from the eye) is invented: the edge's heights easing to the grid's mean, painted the terrain class (${qa(t.invented,t.drawn)} of the drawn pixels).`)),t.filled>0&&(n.push(`terrain gaps filled from neighbours`),r.push(`Posts the package's terrain leaves unknown are filled from their nearest known neighbours (${qa(t.filled,t.drawn)} of the drawn pixels).`));let i=(e,t)=>{let n=`${e.join(`, `)} cut at the terrain edge`;return n.length<=60?n:`${t} cut at the terrain edge`};return e.cut.length&&(n.push(i(e.cut,`class polygons`)),r.push(`Class polygons past the package's terrain are cut at its edge (${e.cut.join(`, `)}): their ground beyond it is the terrain class.`)),e.zonesCut?.length&&(n.push(i(e.zonesCut,`zone polygons`)),r.push(`Zone polygons past the package's terrain are cut at its edge (${e.zonesCut.join(`, `)}): beyond it, the zone pass's terrain colour.`)),{missing:n,missingDetail:r}}function Ya(e,t,n){let r=Math.floor((t-e.bounds.west)/e.texel[0]),i=Math.floor((e.bounds.north-n)/e.texel[1]);if(!(r>=0&&i>=0&&r<e.width&&i<e.height))return null;let a=(i*e.width+r)*4;return[e.data[a],e.data[a+1],e.data[a+2]]}function Xa(e){let t=Math.floor(e.stems.length/2),n=new Uint8Array(t*3),r=e=>e[0]<<16|e[1]<<8|e[2],i=r(e.terrain),a=new Map;for(let t of e.layers)!a.has(r(t.rgb))&&r(t.rgb)!==i&&a.set(r(t.rgb),t.id);let o={};for(let i=0;i<t;i++){let t=e.stems[i*2],s=e.stems[i*2+1],c=null;for(let n of e.rasters)if(c=Ya(n,t,s))break;let l=c&&a.has(r(c))&&!e.onWater?.(t,s),u=l?c:e.vegetation;n.set(u,i*3);let d=l?a.get(r(c)):`vegetation`;o[d]=(o[d]??0)+1}return{rgb:n,counts:o}}function Za(e){let t=e.filter(e=>!!e?.stand).sort((e,t)=>e.spacing-t.spacing);return(e,n)=>{for(let r of t){let t=(e-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(t<0||i<0||t>r.columns-1||i>r.rows-1)continue;let a=r.stand.records[r.stand.cells[Math.round(i)*r.columns+Math.round(t)]];if(a&&Number.isFinite(a.heightMeters)&&a.heightMeters>0)return a}return null}}var Qa=128,$a=Qa/2,eo=(e,t)=>`${e}/${t}`;function to(e=0){let t=new Uint8Array(16384),n=new C(t,Qa,Qa,we);return n.needsUpdate=!0,{covers(t,r){let i=W(t,r).div((e||256)*Qa).add(.5);return i.x.greaterThanEqual(0).and(i.x.lessThan(1)).and(i.y.greaterThanEqual(0)).and(i.y.lessThan(1)).and(He(n,i).level(H(0)).r.greaterThan(.5))},set(e){t.fill(0);for(let{x:n,y:r}of e)n>=-64&&n<$a&&r>=-64&&r<$a&&(t[(r+$a)*Qa+n+$a]=255);n.needsUpdate=!0},dispose:()=>n.dispose()}}var no=1e5,ro=[.16,.28,.47,.65];function io(e,t,n,r,i){let{fields:a,data:o,count:s}=t,[c,l,u,d,f,p]=[`x`,`y`,`species`,`height`,`crownWidth`,`tone`].map(e=>a.indexOf(e)),m=new Float32Array(s*4),h=new Float32Array(s*4),g=0;for(let e=0;e<s;e++){let s=e*a.length,_=o[s+c],v=o[s+l],y=o[s+d],b=r(_,v);if(!(y>0)||!Number.isFinite(b)||i(_,v))continue;let x=o[s+f]/y,S=n.get(t.species[o[s+u]]);if(!S?.length)continue;let C=S[0];for(let e of S)Math.abs(e.ratio-x)<Math.abs(C.ratio-x)&&(C=e);let w=Math.sin(_*12.9898+v*78.233)*43758.5453%1*Math.PI*2;m.set([_,b,-v,y/20],g),h.set([Math.cos(w),Math.sin(w),C.type,o[s+p]??.5],g),g+=4}return{...e,a:m.subarray(0,g),b:h.subarray(0,g)}}var ao=new URLSearchParams(location.search),oo=ao.get(`farforest`)!==`0`,so=Number(ao.get(`cutoffpx`)??4),co=15e3,lo=600;function uo(e,t){e.chroma.value=Cr[t].chroma,e.tint.value.set(...Cr[t].tint)}function fo(e){if(!oo)return null;let t=t=>e.species?.[t]?.crownRatio,n=e.trees,r=e.farTerrain??e.terrain,i=pr(n,{extent:{west:r.west,south:r.south,east:r.west+(r.columns-1)*r.spacing,north:r.south+(r.rows-1)*r.spacing},eye:[e.camera.position[0],e.camera.position[1]],speciesRatio:t,notCommon:e=>e===Jr});if(!i)return null;let a=e.trees.fields.length,o=[];for(let r=0;r<e.trees.count;r++)fr(n,r,t)||o.push(r);let s=Array(o.length*a);o.forEach((t,n)=>{for(let r=0;r<a;r++)s[n*a+r]=e.trees.data[t*a+r]});let c=e.trees.species.map((e,n)=>({species:n,ratio:Math.min(ur,t(e)??.17)}));return{cells:i,trees:{...e.trees,count:o.length,data:s,...e.trees.ids?{ids:o.map(t=>e.trees.ids[t])}:{}},extra:c,speciesRatio:t}}async function po(e){let t=performance.now(),{scene:n,plan:r,terrain:i}=e,a=r.cells,o=zr(e.snow,e.grade);n.liveTreeTiles&&(o.detail=to(n.liveTreeTiles.size));let s=(e,t)=>i.heightAt(e,-t),c=Ti(n),l=wr([ha(n.terrain),ha(n.farTerrain),ha(n.skylineTerrain)]),u=di(c)?ri(l,mi(c)):l,d=[n.camera.position[0],n.camera.position[1]],f=c.length?Di(c,Si):void 0,p=c.length?Di(c,Ci):void 0,m=Za([n.terrain,n.farTerrain,n.skylineTerrain]),h=vr(a,s,u,{eye:n.liveTreeTiles?[0,0]:d,maxReach:n.liveTreeTiles?1/0:co,fill:!!n.liveTreeTiles,keepAt:f,standAt:m,bearings:n.liveTreeTiles?null:gr(n.captureBearings)}),g=n.trees.species.indexOf(Jr);if(g>=0&&di(c)){let e=mi(c);for(let t=0;t<h.count;t++)(e(h.a[t*4],h.a[t*4+1])??0)>.5&&(h.b[t*4+3]=g)}let _=new Set;for(let e=0;e<h.count;e++)_.add(h.b[e*4+3]);let v=new Map;for(let e=0;e<h.count;e++)v.set(h.b[e*4+3],(v.get(h.b[e*4+3])??0)+1);let y=g,b=[..._].sort((e,t)=>e-t).flatMap(t=>{let i=e.extraTypes.get(t);if(!i?.length)return[];let a=Array.from({length:12},()=>i).flat();for(let[r,i]of v){let o=e.extraTypes.get(r);if(!n.terrain.stand&&!n.farTerrain?.stand&&!n.skylineTerrain?.stand&&r!==t&&t!==y&&r!==y&&o?.length)for(let e=0;e<Math.round(8*i/h.count);e++)a.push(...o)}let o=n.trees.species[t]??``,s=t===y?Xr:Math.min(ur,r.speciesRatio(o)??.17);return[{species:t,types:a,crownWidth:Math.max(2.5,s*22)}]}),x=await Lr(e.renderer,e.atlas,e.types,b,n.trees.species.length),S=Wr(h,x,o,e.receivedShadow()),C=e=>x.meanAlbedo[e]??Sr[n.trees.species[e]??``]??[.045,.07,.045],w=i.ground.outer,T=Tr(w,u,a,C,{cell:90,maxSide:1024,keepAt:p,standAt:m}),E=B(re(e.drape.colour.sub(e.drape.rest)).lessThan(.001),e.drape.vegetation,e.drape.colour),D=oa(i.mesh.geometry,T,o,e.receivedShadow(),E,e.cover,e.viewYear);D.gain.value=Number(ao.get(`canopygain`)??1);let O=new Ye;O.name=`far-forest`,O.add(S.mesh,D.mesh),S.mesh.visible=ao.get(`patches`)!==`0`,D.mesh.visible=ao.get(`canopy`)!==`0`,D.mesh.renderOrder=1;let k=n.farTerrain??n.terrain,A=a.medianHeight||22,j=4e3;return{group:O,u:o,patches:h,patchMesh:S,canopy:D,update(e,t,n=so){let r=e.position.x,i=-e.position.z,a=Math.hypot(r-d[0],i-d[1]),s=Math.min(r-k.west,k.west+(k.columns-1)*k.spacing-r,i-k.south,k.south+(k.rows-1)*k.spacing-i);return j=Kt(Math.max(lo,br(n,xr(t,e.fov),A)),co,a,s),o.cutoff.value=j,j},setLook(t){uo(e.grade,t)},setClasses(e){if(!e){S.setClasses(null);return}let t=new Float32Array(h.count*2);for(let e=0;e<h.count;e++)t[e*2]=h.a[e*4],t[e*2+1]=h.a[e*4+1];let n=Xa({stems:t,rasters:e.rasters,terrain:e.terrain,vegetation:e.vegetation,layers:e.layers,onWater:e.onWater});S.setClasses(n.rgb)},hide(e){if(!e){o.hide.value.set(0,0,0,0);return}o.hide.value.set(e.eye[0],e.eye[1],e.radius,0);let t=e.bearings[1]-e.bearings[0];o.hideSpan.value.set(e.bearings[0],Math.abs(t)>=360?360:(t%360+360)%360)},cutoff:()=>j,stats:{patches:h.count,bakeMs:Math.round(performance.now()-t)},patchAtlas:x,dispose(){o.detail?.dispose(),x.dispose(),D.dispose(),S.mesh.traverse(e=>{e instanceof Ne&&e.geometry.dispose()})}}}var mo=[250,700,1600,3500,8e3,16e3],ho=9e3,go=300,_o=e=>({west:e.west,south:e.south,east:e.west+(e.columns-1)*e.spacing,north:e.south+(e.rows-1)*e.spacing});function vo(e,t){let{columns:n,rows:r,west:i,south:a,spacing:o}=e,s=new Float64Array(n*r),c=new Uint8Array(n*r),l=new Uint8Array(n*r),u=0,d=0;for(let f=0;f<n*r;f++){let r=e.heights[f];if(typeof r==`number`&&Number.isFinite(r))s[f]=r,c[f]=l[f]=1,u+=r,d++;else if(t){let e=t(i+f%n*o,a+Math.floor(f/n)*o);Number.isFinite(e)&&(s[f]=e,l[f]=1)}}let f=d?u/d:0,p=(e,t,n)=>{for(let r=0;r<t;r++){let t=NaN;for(let i=0;i<n;i++)l[e(r,i)]&&(t=s[e(r,i)]);for(let i=n-1;i>=0;i--){let n=e(r,i);l[n]?t=s[n]:Number.isFinite(t)&&(s[n]=t,l[n]=1)}}};p((e,t)=>e*n+t,r,n),p((e,t)=>t*n+e,n,r);for(let e=0;e<n*r;e++)l[e]||(s[e]=f);return{grid:e,bounds:_o(e),h:s,known:c,mean:f}}function yo(e,t,n){let{west:r,south:i,spacing:a,columns:o,rows:s}=e.grid,c=(t-r)/a,l=(n-i)/a,u=Math.min(o-1.0001,Math.max(0,c)),d=Math.min(s-1.0001,Math.max(0,l)),f=Math.floor(u),p=Math.floor(d),m=u-f,h=d-p,g=(t,n)=>e.h[Math.min(s-1,n)*o+Math.min(o-1,t)];return{v:g(f,p)*(1-m)*(1-h)+g(f+1,p)*m*(1-h)+g(f,p+1)*(1-m)*h+g(f+1,p+1)*m*h,out:Math.hypot(Math.max(0,Math.abs(c-u)-1e-4),Math.max(0,Math.abs(l-d)-1e-4))*a,cx:r+u*a,cy:i+d*a}}function bo(e,t,n){let{west:r,south:i,spacing:a,columns:o,rows:s}=e.grid,c=Math.round((t-r)/a),l=Math.round((n-i)/a);return c>=0&&l>=0&&c<o&&l<s&&e.known[l*o+c]===1}var xo=(e,t,n,r=0)=>t>=e.west-r&&t<=e.east+r&&n>=e.south-r&&n<=e.north+r;function So(e,t,n){let r=_o(e),i=(t,n)=>{let r=Math.round((t-e.west)/e.spacing),i=Math.round((n-e.south)/e.spacing);if(r<0||i<0||r>=e.columns||i>=e.rows)return NaN;let a=e.heights[i*e.columns+r];return typeof a==`number`?a:NaN},a=e=>e&&e.columns>1&&e.rows>1&&e.heights?.length===e.columns*e.rows?e:null,o=a(t),s=a(n),c=o?vo(o,(e,t)=>xo(r,e,t)?i(e,t):NaN):null,l=vo(e,c?(e,t)=>bo(c,e,t)?yo(c,e,t).v:NaN:void 0),u=s?vo(s):null,d=(e,t)=>({west:Math.min(e.west,t.west),south:Math.min(e.south,t.south),east:Math.max(e.east,t.east),north:Math.max(e.north,t.north)}),f=c?d(c.bounds,l.bounds):l.bounds,p=u?d(u.bounds,f):f,m=c?Math.max(go,3*c.grid.spacing):0,h=u?Math.max(go,3*u.grid.spacing):0,g=l.mean,_=(e,t)=>{let n=yo(l,e,t);if(n.out===0||!c)return n;let r=yo(c,e,t),i=yo(c,n.cx,n.cy).v;return{v:r.v+(n.v-i)*Math.max(0,1-n.out/m),out:r.out,cx:r.cx,cy:r.cy}},v=(e,t)=>{let n=_(e,t);if(n.out===0)return n.v;let r=n.v,i=n.out;if(u){let a=yo(u,e,t),o=yo(u,n.cx,n.cy).v;r=a.v+(_(n.cx,n.cy).v-o)*Math.max(0,1-n.out/h),i=a.out}return i>0?r+(g-r)*Math.min(1,i/ho):r},y=(e,t)=>xo(l.bounds,e,t)?bo(l,e,t)?`terrain`:c&&bo(c,e,t)?`farTerrain`:`filled`:c&&xo(c.bounds,e,t)?bo(c,e,t)?`farTerrain`:`filled`:u&&xo(u.bounds,e,t)?bo(u,e,t)?`skylineTerrain`:`filled`:`invented`,b=(e,t,n,r)=>{let i=Array.from({length:e.count},(t,n)=>e.start+n*e.spacing);for(let e of t){let t=i[0],n=i[i.length-1],r=[],a=[];for(let i=0;i<e.count;i++){let o=e.start+i*e.spacing;o<t-e.spacing*.25?r.push(o):o>n+e.spacing*.25&&a.push(o)}i=[...r,...i,...a]}return[...mo.slice().reverse().map(e=>n-e),...i,...mo.map(e=>r+e)]},x=[c,u].filter(e=>!!e).map(e=>e.grid),S=b({start:e.west,spacing:e.spacing,count:e.columns},x.map(e=>({start:e.west,spacing:e.spacing,count:e.columns})),p.west,p.east),C=b({start:e.south,spacing:e.spacing,count:e.rows},x.map(e=>({start:e.south,spacing:e.spacing,count:e.rows})),p.south,p.north),w=0;if(c)for(let e=0;e<c.known.length;e++)c.known[e]||w++;return{near:l,far:c,skyline:u,outer:p,heightAt:v,sourceAt:y,xs:S,ys:C,farUnknown:w}}mo[mo.length-1];function Co(e){let t=So(e.terrain,e.farTerrain,e.skylineTerrain),{west:n,south:r,spacing:i,columns:a,rows:o}=e.terrain,s=t.near.h,c=(e,t)=>s[t*a+e],l=t.heightAt,u=(e.water??[]).filter(e=>Array.isArray(e?.rings)&&e.rings[0]?.length>=3),d=u.map(e=>e.elevationMeters??Math.min(...e.rings[0].map(([e,t])=>l(e,t))));u.forEach((e,t)=>{let[l,...u]=e.rings,f=l.map(e=>e[0]),p=l.map(e=>e[1]),m=Math.max(0,Math.floor((Math.min(...f)-n)/i)),h=Math.min(a-1,Math.ceil((Math.max(...f)-n)/i)),g=Math.max(0,Math.floor((Math.min(...p)-r)/i)),_=Math.min(o-1,Math.ceil((Math.max(...p)-r)/i));for(let e=g;e<=_;e++)for(let o=m;o<=h;o++){let f=n+o*i,p=r+e*i;wo(f,p,l)&&!u.some(e=>wo(f,p,e))&&(s[e*a+o]=Math.min(c(o,e),d[t]-2))}});let{xs:f,ys:p}=t,m=f.length,h=p.length,g=new Float32Array(m*h*3);for(let e=0;e<h;e++)for(let t=0;t<m;t++)g.set([f[t],l(f[t],p[e]),-p[e]],(e*m+t)*3);let _=new Uint32Array((m-1)*(h-1)*6),v=0;for(let e=0;e<h-1;e++)for(let t=0;t<m-1;t++){let n=e*m+t,r=n+1,i=n+m,a=i+1;_.set([n,r,i,r,a,i],v),v+=6}let y=new Fe;y.setAttribute(`position`,new A(g,3)),y.setIndex(new A(_,1)),y.computeVertexNormals(),y.computeBoundingSphere();let b=new Ne(y);return b.receiveShadow=!0,b.frustumCulled=!1,{mesh:b,heightAt:(e,t)=>l(e,-t),bounds:t.near.bounds,farBounds:t.far?.bounds??null,skylineBounds:t.skyline?.bounds??null,ground:t,waterLevels:d}}function wo(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function To(e,t,n=null,r=2025.5){let[i,a]=e.camera?.position??[0,0],{fields:o,data:s,count:c}=e.trees,l=o.length,u=o.indexOf(`x`),d=o.indexOf(`y`),f=o.indexOf(`crownWidth`),p=o.indexOf(`height`),m=[];for(let t of e.openings??[])m.push(...t.rings);for(let t of e.roadScars??[])m.push(t.ring);let h=(e,t)=>Math.hypot(e-i,t-a)<=900,g=()=>({x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),_=g(),v=g(),y=(e,t,n,r=0)=>{e.x0=Math.min(e.x0,t-r),e.x1=Math.max(e.x1,t+r),e.y0=Math.min(e.y0,n-r),e.y1=Math.max(e.y1,n+r)};for(let e=0;e<c;e++){let t=s[e*l+u],n=s[e*l+d];y(v,t,n,20),h(t,n)&&y(_,t,n,20)}for(let e of m)for(let[t,n]of e)y(v,t,n,10),h(t,n)&&y(_,t,n,10);Number.isFinite(_.x0)||y(_,i,a,100);let b=e=>{let t=e*l,n=f>=0?s[t+f]:p>=0?s[t+p]*.25:4;return Math.max(.8,n*.55)},x=(e,t)=>{e.beginPath();for(let n of t)n.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n));e.fill(`evenodd`)},S=(e,t,n,r,i)=>{let a=Math.max(e.x0,t.west),o=Math.min(e.x1,t.east),s=Math.max(e.y0,t.south),c=Math.min(e.y1,t.north),l=Math.max(o-a,c-s,50),u=Math.min(2048,Math.max(64,Math.ceil(l/n))),d=l/u,f=e=>{let t=new OffscreenCanvas(u,u),n=t.getContext(`2d`);n.setTransform(1/d,0,0,-1/d,-a/d,(s+l)/d),n.fillStyle=`#fff`,e(n);let r=new OffscreenCanvas(u,u).getContext(`2d`,{willReadFrequently:!0});return r.filter=`blur(${Math.max(.6,1/d).toFixed(2)}px)`,r.drawImage(t,0,0),r.getImageData(0,0,u,u).data},p=e=>{let t=new Uint8Array(u*u*4);e.forEach((e,n)=>{let r=f(e);for(let e=0;e<u*u;e++)t[e*4+n]=r[e*4]});let n=new C(t,u,u);return n.magFilter=U,n.minFilter=Y,n.generateMipmaps=!0,n.wrapS=n.wrapT=Pe,n.needsUpdate=!0,n};return{texture:p(r),cuts:p(i),west:a,north:s+l,side:l}},w=t=>n=>(e.openings??[]).forEach(e=>{let r=Math.round(Math.min(1,Math.max(0,t(e)))*255);n.fillStyle=`rgb(${r},${r},${r})`,x(n,e.rings)}),T=[w(e=>fa(ua(e))),w(da)],E=e=>t=>{for(let n=0;n<c;n++){let r=s[n*l+u],i=s[n*l+d];e(r,i)&&(t.beginPath(),t.arc(r,i,b(n),0,Math.PI*2),t.fill())}},D=S(_,t,.5,[E((e,t)=>e>=_.x0-20&&e<=_.x1+20&&t>=_.y0-20&&t<=_.y1+20),t=>(e.openings??[]).forEach(e=>x(t,e.rings)),t=>(e.roadScars??[]).filter(e=>e.kind===`cut`).forEach(e=>x(t,[e.ring])),t=>(e.roadScars??[]).filter(e=>e.kind!==`cut`).forEach(e=>x(t,[e.ring]))],T),O=v.x0<_.x0-200||v.x1>_.x1+200||v.y0<_.y0-200||v.y1>_.y1+200,k=n??t,A=O?S(v,{west:Math.min(k.west,t.west),south:Math.min(k.south,t.south),east:Math.max(k.east,t.east),north:Math.max(k.north,t.north)},2,[E(()=>!0),t=>(e.openings??[]).forEach(e=>x(t,e.rings))],T):null,j=wi(e.skylineTerrain),M=ha(e.terrain),N=ha(e.farTerrain),P=ha(e.skylineTerrain),F=A??D,I=!M&&!N&&!P?ga(e,{west:F.west,south:F.north-F.side,east:F.west+F.side,north:F.north},Math.max(10,F.side/2048)):null;return{...D,far:A,canopy:{near:Eo(M),far:Eo(N),skyline:Eo(P),stems:Eo(I)},cover:Ri(Ti(e),j,n??t,ci(r))}}function Eo(e){if(!e)return null;let t=new C(va(e),e.columns,e.rows);return t.magFilter=U,t.minFilter=Y,t.generateMipmaps=!0,t.wrapS=t.wrapT=Pe,t.needsUpdate=!0,{texture:t,west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows}}var Do=1024,Oo=5,ko=5/wt.pine,Ao={depth:4/100,tile:Oo,fade:40},jo=120,Mo=.55,No=null;function Po(){let e=e=>new Promise((t,n)=>{let r=new Worker(new URL(new URL(`floor-worker-J-wgGYZA.js`,import.meta.url).href,``+import.meta.url),{type:`module`});r.onmessage=e=>(r.terminate(),t(e.data.out)),r.onerror=e=>(r.terminate(),n(Error(`floor worker: ${e.message}`))),r.postMessage({leaf:e,size:Do})});return No??=Promise.all([e(null),e(Ct.indexOf(`pine`))]).then(([e,t])=>({soil:e,needles:t})),No}var Fo=(e,t)=>{let n=new C(new Uint8Array(e.buffer.slice(0)),Do,Do);return n.wrapS=n.wrapT=ze,n.magFilter=U,n.minFilter=Y,n.generateMipmaps=!0,n.anisotropy=8,t&&(n.colorSpace=Ae),n.needsUpdate=!0,n};async function Io(e){let n=await Po(),r={map:Fo(n.soil.albedo,!0),normal:Fo(n.soil.normal,!1),height:Fo(n.soil.rough,!1),needles:Fo(n.needles,!1)},{masks:i,snow:a}=e,o=new _e({roughness:.95,metalness:0}),s=R.xz,l=W(O(s.mul(.31)),O(s.mul(.31).add(17))).mul(1.4),u=W(s.x.add(l.x).sub(i.west).div(i.side),s.y.add(l.y).add(i.north).div(i.side)),f=B(u.x.greaterThan(0).and(u.x.lessThan(1)).and(u.y.greaterThan(0)).and(u.y.lessThan(1)),H(1),H(0)),m=He(i.texture,u),h=He(i.texture,u).level(H(4)).r,y=m.r.mul(f),b=I(.08,.5,h).mul(f),x=m.g.mul(f),S=m.b.mul(f),C=m.a.mul(f),w=i.far,T=w?W(s.x.sub(w.west).div(w.side),s.y.add(w.north).div(w.side)):null,E=w&&T?B(T.x.greaterThan(0).and(T.x.lessThan(1)).and(T.y.greaterThan(0)).and(T.y.lessThan(1)),H(1),H(0)).mul(H(1).sub(f)):H(0),D=w&&T?He(w.texture,T):null,A=D?D.g.mul(E):H(0),M=He(i.cuts,u),N=w&&T?He(w.cuts,T):null,P=x.add(A),F=M.r.mul(f).add(N?N.r.mul(E):H(0)),ee=B(P.greaterThan(.004),j(F.div(c(P,1/255)),1).mul(40),H(1)).toVar(),te=W(s.x.add(O(s.mul(.02).add(7)).mul(18)),s.y.negate().add(O(s.mul(.02).add(13)).mul(18))),L=H(Mo);for(let e of[i.canopy.stems,i.canopy.skyline,i.canopy.far,i.canopy.near]){if(!e)continue;let t=W(te.x.sub(e.west).div(e.spacing).add(.5).div(e.columns),te.y.sub(e.south).div(e.spacing).add(.5).div(e.rows)),n=B(t.x.greaterThan(0).and(t.x.lessThan(1)).and(t.y.greaterThan(0)).and(t.y.lessThan(1)),H(1),H(0)),r=He(e.texture,t),i=I(.3,.9,r.g).mul(n);L=G(L,j(r.r.div(c(r.g,1/255)),1),i)}let ne=i.cover?Bi(i.cover,te.add(W(O(s.mul(.09).add(3)),O(s.mul(.09).add(5))).mul(5))).toVar():Re(0,0,0,0),ie=ne.x,ae=ne.y,oe=ne.z,se=ne.w,z=i.cover?.burn?Vi(i.cover,te.add(W(O(s.mul(.09).add(3)),O(s.mul(.09).add(5))).mul(5)),e.coverGrade.viewYear):null,ce=z?z.share.toVar():H(0),le=z?z.age.toVar():H(0),ue=z?z.rocky.toVar():H(0),de=i.cover?.sea?Hi(i.cover,W(s.x,s.y.negate())).toVar():H(0),fe=tt(H(1).sub(se.mul(1-Ci[bi.rock])).sub(oe.mul(1-Ci[bi.herb])).sub(ae.mul(1-Ci[bi.shrub])).sub(ie.mul(1-Ci[bi.sparse])).sub(ce),0,1),pe=H(1).sub(g(H(1).sub(tt(L.mul(fe),0,1)),ma)).mul(H(1).sub(A)).toVar(),V=I(.55,.93,_.y),me=O(s.mul(.07)).mul(.5).add(.5),he=O(s.mul(.45).add(3)).mul(.5).add(.5),ve=O(s.mul(1.7).add(9)).mul(.5).add(.5),be=tt(a.mul(V.mul(.8).add(.25).mul(G(H(1),H(.5),y)).add(x.mul(.3)).sub(he.mul(.25)).add(.12)),0,1).toVar(),xe=W(0).toVar();o.colorNode=p(()=>{let n=R.sub(Qe).length().toVar(),a=s.div(Oo).toVar(),o={x:a.dFdx().toVar(),y:a.dFdy().toVar()},l=H(1).sub(I(jo*.6,jo,n)).toVar(),u=tt(G(H(.25),H(.95),b).mul(H(1).sub(S.add(C))).add(x.mul(-.1)),0,1).toVar(),p=(e,n,i)=>He(r.needles,e.mul(ko)).level(d(c(t(re(n).mul(re(i))).mul(ko*Do),1))),m=e=>B(e.r.greaterThan(.003).and(e.a.sub(.1).div(.9).lessThan(u)),H(1),H(0)),h=Mt(r.height,a,o.x,o.y,Ao,(e,t,n,i)=>{let a=p(t,n,i);return c(He(r.height,t).grad(n,i).r,a.r.mul(m(a)))},l.mul(H(1).sub(be))),y=He(r.map,h).grad(o.x,o.y).rgb.mul(2),w=y.mul(H(.5).div(y.add(.25)).min(1.2)),T=He(r.height,h).grad(o.x,o.y).r,E=He(r.normal,h).grad(o.x,o.y).xyz.mul(2).sub(1),D=p(h,o.x,o.y),k=G(m(D).mul(B(D.r.greaterThan(T),H(1),H(0))),u.mul(.85),H(1).sub(l)),j=G(D.a,H(.6),H(1).sub(l)),M=q(.22,.125,.07).mul(G(H(.55),H(1.1),j)).mul(ye(j.mul(37.1)).mul(.3).add(.85)),N=G(w,M,k).toVar(),P=I(.5,.72,me.mul(.7).add(he.mul(.3))).mul(.55).mul(H(1).sub(k.mul(.7)));N.assign(G(N,q(.05,.095,.03).mul(ve.mul(.3).add(.85)),P));let F=G(q(.11,.14,.05),q(.19,.2,.09),me).mul(ve.mul(.3).add(.85)),te=G(w,F,I(.3,.7,he.mul(.6).add(.4)).mul(.75)),L=G(te,N,b).toVar(),ne=w.mul(q(1.08,1,.92)),fe=q(.2,.18,.1).mul(ve.mul(.4).add(.75)),V=q(.3,.24,.17).mul(ve.mul(.25).add(.85)),ge=O(s.mul(6.3)).mul(.5).add(.5),_e=G(G(ne,fe,I(.35,.75,he.mul(.6).add(ge.mul(.4))).mul(.6)),V,I(.66,.82,me).mul(.45)),Se=t(re(s.dFdx()).mul(re(s.dFdy()))).max(.01).toVar(),Ce=(e,t)=>O(s.mul(e).add(t)).mul(H(1).sub(I(.2,.45,Se.mul(e)))),U=(e,t)=>tt(e.add(t.mul(H(1).sub(v(e.mul(2).sub(1)).mul(.6)))),0,1),we=Ce(.55,21),Te=Ce(.14,33),Ee=Ce(.055,37),De=O(s.mul(.03).add(41)),Oe=q(.17,.12,.078).mul(we.mul(.12).add(1)),ke=q(.175,.152,.122).mul(we.mul(.18).add(.95)),Ae=G(Oe,ke,U(H(.45),Te.mul(.6).add(Ee.mul(.6)).add(we.mul(.3)))).mul(Ee.mul(.12).add(Te.mul(.08)).add(De.mul(.05)).add(1)).toVar();Ae.assign(G(_e,Ae,I(jo*.5,jo*1.4,n)));let je=sa,Me=I(je.shrubStart,je.shrubFull,ee).mul(ca).add(I(je.shrubFull,je.greenFull,ee).mul(1-ca)).mul(1-la).add(la),Ne=G(q(.045,.072,.03),q(.07,.095,.04),I(-.3,.5,Ee)).mul(we.mul(.2).add(Te.mul(.12)).add(1)),Pe=G(Ae,Ne,U(Me,Te.mul(.6).add(Ee.mul(.5)).add(De.mul(.15)))),Fe=q(.05,.082,.037).mul(Ce(.3,51).mul(.3).add(Ce(.07,53).mul(.25)).add(Ee.mul(.1)).add(1)),Ie=G(Pe,Fe,I(je.standStart,je.standFull,ee)).toVar(),{q:Le,foot:Re,dist:ze}=qi(),Ve=Qi(R,Re,ze,{px:1,minCell:.3,offset:131}).mul(.8).add(Qi(R,Re,ze,{px:2.6,minCell:1.2,offset:137}).mul(.3)).toVar(),Ue=e=>q(e[0],e[1],e[2]),We=Te.mul(.5).add(Ee.mul(.5)).add(De.mul(.3)),K=G(G(Ue(pa.base),Ue(pa.dark),I(.35,.9,Ve.negate()).mul(.65)),Ue(pa.light),I(.3,.85,Ve).mul(.7)).mul(We.mul(.07).add(1)),Ge=e.coverGrade.via.mul(H(1).sub(I(pa.maxAge,pa.maxAge+pa.fade,ee)));Ie.assign(G(Ie,K,Ge)),L.assign(G(L,G(Ie,M,k.mul(.6).mul(l)),x));let Ke=H(1).sub(I(.6,.8,_.y)).toVar(),qe=Ce(.022,101),Je=Ce(.09,103),J=Ce(.35,107),Ye=Ce(1.4,109),Xe=G(q(.4,.36,.27),q(.5,.455,.34),I(-.5,.6,qe.mul(.6).add(Je.mul(.4)))),Ze=H(1).sub(I(.2,.45,Se.mul(.1))),$e=O(q(s.x.mul(.1),R.y.mul(.012),s.y.mul(.1)).add(31)).mul(Ze),et=I(.72,.95,H(1).sub(v(Ce(.03,113)))),nt=tt(et.mul(.3).add($e.mul(.5).add(.5).mul(Ke).mul(.3)),0,.6),rt=U(H(.12).mul(H(1).sub(Ke.mul(.5))),J.mul(.5).add(Ye.mul(.4)).sub(.25)),Y=q(.48,.44,.34).mul(Ye.mul(.12).add(J.mul(.08)).add(1)),it=Xe.mul(Je.mul(.08).add(J.mul(.1)).add(Ye.mul(.08)).add(1)).mul(H(1).sub(nt)).mul(G(H(1),H(.86),Ke)),X=G(G(Y,it,I(.15,.6,Ke)),q(.05,.065,.035),rt),at=G(q(.15,.18,.055),q(.24,.21,.11),I(-.35,.5,qe.mul(.4).add(Je.mul(.5)).add(J.mul(.3)))).mul(J.mul(.1).add(Ye.mul(.1)).add(1)),ot=I(.35,.75,J.mul(.6).add(Ye.mul(.4)).mul(.5).add(.5)),st=G(G(q(.05,.062,.03),q(.075,.088,.042),I(-.4,.5,Je)).mul(G(H(1),H(.6),ot.mul(.6))),at.mul(.8),I(.45,.8,qe.mul(.5).add(Je.mul(.5))).mul(.25)),ct=G(at.mul(q(1.05,1,.95)),Xe.mul(.85),I(.2,.7,Je.mul(.5).add(.5)).mul(.3)),lt=tt(se.add(oe).add(ae),0,1).toVar(),ut=Gi(X.mul(se).add(at.mul(oe)).add(st.mul(ae)).div(c(lt,.001)),e.coverGrade).toVar(),dt=Gi(ct,e.coverGrade),ft=H(1).sub(x);L.assign(G(L,dt,ie.mul(H(1).sub(b.mul(.7))).mul(.85).mul(ft))),L.assign(G(L,ut,se.add(oe.add(ae).mul(H(1).sub(b.mul(.6)))).min(1).mul(ft)));let pt=ei,mt=Qr,ht=e=>q(e[0],e[1],e[2]),gt=G(ht(pt.ash),ht(pt.ashGrey),I(.1,.7,Je.mul(.5).add(J.mul(.5)).mul(.5).add(.5)).mul(.6)),_t=G(ht(pt.herb),ht(pt.herbDry),I(-.3,.6,qe.mul(.5).add(Je.mul(.4)).add(J.mul(.2)))).mul(J.mul(.1).add(Ye.mul(.1)).add(1)),vt=U(I(mt.shrubStart,mt.shrubFull,le),Je.mul(.5).add(J.mul(.4)).add(qe.mul(.3))),yt=Gi(G(G(G(gt,_t,I(0,mt.herbFull,le)),ht(pt.shrub).mul(J.mul(.15).add(1)),vt),Fe,I(mt.regenStart,mt.regenFull,le)),e.coverGrade).toVar();L.assign(G(L,yt,ce.mul(ft)));let bt=Gi(X.mul(.85),e.coverGrade);L.assign(G(L,bt,ue.mul(ft).mul(H(1).sub(b.mul(.45)))));let Z=q(.4,.39,.36).mul(ve.mul(.3).add(.8)),xt=G(q(.44,.33,.21).mul(he.mul(.25).add(.85)),Z,I(.4,.7,O(s.mul(.9)).mul(.5).add(.5))),St=G(q(.38,.35,.3),w.mul(1.4),.35).mul(ve.mul(.2).add(.9));L.assign(G(L,xt,S)),L.assign(G(L,St,C.mul(H(1).sub(S))));let Ct=Yi(Le,Re,ze,{px:1.1,stretch:5,minCell:4,offset:61}),wt=Yi(Le,Re,ze,{px:3,stretch:4,minCell:10,offset:71}),Tt=Ce(.055,75),Et=O(s.mul(.012).add(81)),Dt=O(s.mul(.0035).add(91)),Ot=U(pe,Ct.mul(.7).add(wt.mul(.35)).add(Tt.mul(.2))),kt=G(q(.05,.08,.04),q(.08,.105,.05),I(.1,.8,Dt).mul(.5)).mul(Et.mul(.08).add(1)).mul(wt.mul(.12).add(Tt.mul(.06)).add(1)),At=G(te.mul(.75),q(.14,.13,.105).mul(Ee.mul(.15).add(De.mul(.1)).add(1)),.55),jt=G(G(At,te.mul(.35),I(0,.6,pe)),dt,ie),Nt=Yi(Le,Re,ze,{px:1,stretch:6,minCell:2,offset:151}).mul(.6).add(Yi(Le,Re,ze,{px:2.5,stretch:5,minCell:6,offset:157}).mul(.4)).mul(I(800,2500,n)).mul(.14).add(1).toVar(),Pt=ut.mul(G(Nt,H(1),tt(se.div(c(lt,.001)),0,1))),Ft=G(G(G(jt.mul(Nt),bt.mul(.85),ue),kt,Ot),Pt,lt).toVar();if(z){let t=I(.05,.5,Yi(Le,Re,ze,{px:1,stretch:7,minCell:3,offset:141}).negate());Ft.assign(G(Ft,G(yt.mul(.9),Gi(ht(pt.snag),e.coverGrade),t.mul(.5)),ce))}if(e.farGrade){let t=e.farGrade,r=Be(Ft,q(.2126,.7152,.0722));Ft.assign(G(Ft,G(q(r,r,r),Ft,t.chroma).mul(t.tint),I(t.from,t.to,n)))}if(L.assign(G(G(Ft,Ie,A),L,f)),i.cover?.sea){let t=H(1).sub(tt(Qe.sub(R).normalize().y,0,1)),n=Gi(G(q(.05,.08,.115),q(.2,.27,.36),g(t,8)),e.coverGrade);L.assign(G(L,n,de))}L.assign(L.mul(H(1).sub(e.wet.mul(.35))));let It=O(s.mul(.9).add(5)).mul(.5).add(.5),Lt=G(q(.58,.62,.7),q(.72,.74,.78),I(.2,.7,be)).mul(he.mul(.1).add(It.mul(.06)).add(.88));L.assign(G(L,Lt,be));let Rt=G(E,q(D.g.mul(2).sub(1),D.b.mul(2).sub(1),.5),k.mul(l));return xe.assign(W(Rt.x,Rt.y.negate()).mul(l.mul(.8).mul(H(1).sub(be)).mul(f))),L})();let Se=_.add(q(xe.x,0,xe.y)).normalize();o.normalNode=ge.mul(Re(Se,0)).xyz.normalize(),o.roughnessNode=G(G(G(H(.95),H(.55),e.wet),H(.8),be),H(.35),de);let Ce=H(1).sub(c(h.mul(f).mul(.6),H(1).sub(f).mul(pe).mul(.4)));return o.receivedShadowNode=k(e.fadeShadow(Ce)),o}var Lo=(e,t,n=.85)=>G(e,q(.7,.73,.78),tt(t.mul(I(.35,.8,_.y)).mul(n),0,1));async function Ro(e,t,n){let r=e.debris;if(!r?.count)return null;let i=r.fields.length,a=r.fields.indexOf(`x`),s=r.fields.indexOf(`y`),c=r.fields.indexOf(`z`),l=r.fields.indexOf(`footprint`),u=pn(0),d=[],m=[],g=[],_=new at,v=new h,y=new o,b=new o,x=(e,n,r,i,a)=>(_.setFromEuler(v.set((u()-.5)*.3,u()*Math.PI*2,Math.PI/2+(u()-.5)*.35,`YXZ`)),new Ze().compose(b.set(e,t(e,n)+i+r,n),_,y.set(i,a,i)));for(let e=0;e<r.count;e++){let n=e*i,o=r.data[n+a],f=-r.data[n+s],p=Math.max(1,l>=0?r.data[n+l]:3);u=pn(fn(r.data[n+a],r.data[n+s]));let h=Number.isFinite(r.data[n+c])&&c>=0?Math.min(r.data[n+c],t(o,f)):t(o,f),S=.12+p*(.03+u()*.05);_.setFromEuler(v.set(0,u()*Math.PI*2,0)),d.push(new Ze().compose(b.set(o,h-.06,f),_,y.set(p*.5,S,p*(.3+u()*.18))));let C=1+Math.floor(u()*Math.min(4,p*.8));for(let e=0;e<C;e++){let e=p*(.5+u()*.6)+1,t=.07+u()*.13;m.push(x(o+(u()-.5)*p*.7,f+(u()-.5)*p*.7,u()<.5?S*(.3+u()*.5):0,t,e))}let w=8+Math.round(p*4);for(let e=0;e<w;e++){let e=u()*Math.PI*2,t=Math.sqrt(u())*p*.75,n=1-t/(p*.75);g.push(x(o+Math.cos(e)*t,f+Math.sin(e)*t,S*n*(.4+u()*.7),.015+u()*.035,.6+u()*2.4))}}let S=new Ye;S.name=`debris`;let w=new _e({roughness:1,metalness:0});w.colorNode=p(()=>{let e=R,t=O(q(e.x.mul(7),e.y.mul(3),e.z.mul(7))).mul(.5).add(.5),r=I(.35,.6,O(e.mul(14)).mul(.5).add(.5)),i=G(q(.05,.04,.03),G(q(.12,.095,.07),q(.17,.14,.105),t),r.mul(.7).add(.3));return Lo(G(i,q(.22,.1,.045).mul(r.mul(.6).add(.4)),I(.5,.8,O(e.xz.mul(.7))).mul(.6)),n)})();let T=new ve(1,20,6,0,Math.PI*2,0,Math.PI/2),E=T.attributes.position,D=pn(77),k=Array.from({length:7},()=>[D()*Math.PI*2,1+Math.floor(D()*4),D()*.14]);for(let e=0;e<E.count;e++){let t=E.getX(e),n=E.getY(e),r=E.getZ(e),i=Math.atan2(r,t),a=1+k.reduce((e,[t,r,a])=>e+Math.sin(i*r+t+n*5)*a,0);E.setXYZ(e,t*a,n*(.6+.6*a*D()),r*a)}T.computeVertexNormals();let A=new F(T,w,d.length);d.forEach((e,t)=>A.setMatrixAt(t,e));let j=await zn(`pine`),M=Math.round(Math.sqrt(j.px.length/4)),N=new C(new Uint8Array(j.px.buffer.slice(0)),M,M);N.colorSpace=Ae,N.wrapS=N.wrapT=ze,N.magFilter=U,N.minFilter=Y,N.generateMipmaps=!0,N.needsUpdate=!0;let P=e=>{let t=new _e({roughness:.92,metalness:0});return t.colorNode=p(()=>{let t=We(`position`,`vec3`),r=We(`instanceLength`,`float`),i=He(N,W(be().x,t.y.mul(r).mul(.35))).rgb.mul(q(.75,.68,.62)),a=G(i,q(.32,.3,.27),H(e)),o=I(.49,.5,t.y.abs()).mul(I(.7,.9,We(`normal`,`vec3`).y.abs()));return Lo(G(a,q(.6,.48,.32),o),n,.7)})(),t},ee=(e,t,n)=>{let r=new f(1,1,1,t,1),i=new Float32Array(e.length);e.forEach((e,t)=>i[t]=new o().setFromMatrixColumn(e,1).length()),r.setAttribute(`instanceLength`,new ce(i,1));let a=new F(r,P(n),e.length);return e.forEach((e,t)=>a.setMatrixAt(t,e)),a},te=ee(m,10,.15),L=ee(g,5,.35);for(let e of[A,te,L])e.instanceMatrix.needsUpdate=!0,e.castShadow=e.receiveShadow=!0,e.layers.enable(1),e.computeBoundingSphere(),S.add(e);return S}function zo(e,t=30){let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)for(let e of t)for(let t of e)n=Math.min(n,t[0]),r=Math.max(r,t[0]),i=Math.min(i,t[1]),a=Math.max(a,t[1]);n-=5,r+=5,i-=5,a+=5;let o=Math.max(16,Math.min(512,Math.ceil(Math.max(r-n,a-i)/2))),s=[];for(let t of e)for(let e of t)for(let t=0;t<e.length;t++){let n=[...e[t],...e[(t+1)%e.length]];s.push(n[0],n[1],n[2],n[3])}let c=s.length/4,l=Math.max(1,Math.floor((r-n)/t)+1),u=Math.max(1,Math.floor((a-i)/t)+1),d=(e,n,r)=>Math.min(r-1,Math.max(0,Math.floor((e-n)/t))),f=e=>{let o=s[e*4],c=s[e*4+1],f=s[e*4+2],p=s[e*4+3];if(!(Number.isFinite(o)&&Number.isFinite(c)&&Number.isFinite(f)&&Number.isFinite(p)))return[0,l-1,0,u-1];let m=Math.min(o,f)-t,h=Math.max(o,f)+t,g=Math.min(c,p)-t,_=Math.max(c,p)+t;return h<n-t||m>r+t||_<i-t||g>a+t?null:[Math.max(0,d(m,n,l)-1),Math.min(l-1,d(h,n,l)+1),Math.max(0,d(g,i,u)-1),Math.min(u-1,d(_,i,u)+1)]},p=new Uint32Array(l*u+1),m=[];for(let e=0;e<c;e++){let t=f(e);if(m.push(t),t)for(let e=t[2];e<=t[3];e++)for(let n=t[0];n<=t[1];n++)p[e*l+n+1]++}for(let e=0;e<l*u;e++)p[e+1]+=p[e];let h=new Uint32Array(p[l*u]),g=p.slice(0,l*u);for(let e=0;e<c;e++){let t=m[e];if(t)for(let n=t[2];n<=t[3];n++)for(let r=t[0];r<=t[1];r++)h[g[n*l+r]++]=e}let _=new Uint8Array(o*o*4);for(let e=0;e<o;e++){let c=i+(e+.5)/o*(a-i),f=d(c,i,u);for(let i=0;i<o;i++){let a=n+(i+.5)/o*(r-n),u=f*l+d(a,n,l),m=t*t;for(let e=p[u];e<p[u+1];e++){let n=h[e]*4,r=s[n],i=s[n+1],o=s[n+2],l=s[n+3];if(Math.min(r,o)-a>t||a-Math.max(r,o)>t||Math.min(i,l)-c>t||c-Math.max(i,l)>t)continue;let u=o-r,d=l-i,f=u*u+d*d,p=f>0?Math.max(0,Math.min(1,((a-r)*u+(c-i)*d)/f)):0;m=Math.min(m,(r+p*u-a)**2+(i+p*d-c)**2)}_[(e*o+i)*4]=Math.round(Math.sqrt(m)/t*255),_[(e*o+i)*4+3]=255}}return{px:_,size:o,west:n,south:i,east:r,north:a}}function Bo(e,t,n){let r=e.x-n.eye.x,i=e.z-n.eye.z,a=n.eye.y-t;if(a<=0)return 0;let[[o,s],,[c,l]]=e.corners;if(Math.hypot(Math.max(o-n.eye.x,0,n.eye.x-c),Math.max(l-n.eye.z,0,n.eye.z-s))<e.radius)return n.pixels;let u=Math.hypot(r,a,i),d=Math.min(1,a/u);return Math.min(n.pixels,e.area*d*n.focalPx*n.focalPx/(u*u))}function Vo(e,t,n){return!n.hidden||!n.hidden(e.x,t+.5,e.z)||e.corners.some(([e,r])=>!n.hidden(e,t+.5,r))}function Ho(e,t){return e.map(({level:e,ponds:n})=>{let r=0;for(let i of n){if(!t.inView(i.x,e,i.z,i.radius))continue;let n=Bo(i,e,t);n>0&&Vo(i,e,t)&&(r+=n)}return Math.min(r,t.pixels)})}function Uo(e,t){let n=t.hold??1,r=e.map((e,r)=>({i:r,score:e*(t.held?.has(r)?n:1),px:e})).filter(e=>e.px>=t.minPx).sort((e,t)=>t.score-e.score||e.i-t.i);return new Set(r.slice(0,Math.max(0,t.count)).map(e=>e.i))}function Wo(e){let t=e=>{let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return Math.abs(t)/2},n=e[0],r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[e,t]of n)r=Math.min(r,e),i=Math.max(i,e),a=Math.min(a,t),o=Math.max(o,t);return{area:Math.max(0,t(n)-e.slice(1).reduce((e,n)=>e+t(n),0)),x:(r+i)/2,z:-((a+o)/2),radius:Math.hypot(i-r,o-a)/2,corners:[[r,-a],[i,-a],[i,-o],[r,-o]]}}function Go(e,t,n,r,i,a=24,o=1){for(let s=1;s<a;s++){let c=s/a,l=e(t.x+(n-t.x)*c,t.z+(i-t.z)*c);if(Number.isFinite(l)&&l>t.y+(r-t.y)*c+o)return!0}return!1}function Ko(){let e=kt(7,8,4),t=new Float32Array(65536);for(let n=0;n<256;n++)for(let r=0;r<256;r++)t[n*256+r]=e(r/256,n/256);let n=new Uint8Array(262144);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=(t[e*256+(r+1)%256]-t[e*256+(r+256-1)%256])*18,a=(t[(e+1)%256*256+r]-t[(e+256-1)%256*256+r])*18,o=Math.hypot(i,a,1);n.set([(-i/o*.5+.5)*255,(-a/o*.5+.5)*255,(1/o*.5+.5)*255,255],(e*256+r)*4)}let r=new C(n,256,256);return r.wrapS=r.wrapT=ze,r.magFilter=U,r.minFilter=Y,r.generateMipmaps=!0,r.needsUpdate=!0,r}var qo=new URLSearchParams(location.search).get(`watermirrors`),Jo={live:qo===`all`?1/0:Number(qo??4),final:qo===`all`?1/0:Number(qo??24)},Yo={live:64,final:256},Xo=1.3,Zo=3e3,Qo=Number(new URLSearchParams(location.search).get(`blursign`)??1),$o=e=>e>0?.003+.00512*e:0;function es(e,t=30){let{px:n,size:r,west:i,south:a,east:o,north:s}=zo(e,t),c=new C(n,r,r);return c.magFilter=c.minFilter=U,c.needsUpdate=!0,{texture:c,west:i,south:a,east:o,north:s}}function ts(e,t,n){let r=(e.water??[]).filter(e=>Array.isArray(e?.rings)&&e.rings[0]?.length>=3);if(!r.length)return null;let i=Ko(),a=new Map;for(let[e,n]of r.entries()){let r=n.rings[0],i=Math.round(t[e]*10)/10,o=(e,t)=>(e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t),s=o(r,new V);for(let e of n.rings.slice(1))e.length>=3&&s.holes.push(o(e,new et));a.has(i)||a.set(i,{shapes:[],rings:[],ponds:[]});let c=a.get(i);c.shapes.push(s),c.rings.push(n.rings.filter(e=>e.length>=3)),c.ponds.push(Wo(c.rings[c.rings.length-1].map(e=>e.map(([e,t])=>[e,t]))))}let s=new Ye;s.name=`water`;let c=K(n.sunDir.clone()),l=K(new o(n.sunColour.r,n.sunColour.g,n.sunColour.b)),u=new T(862762),d=K(new o(u.r,u.g,u.b)),f={slope:K(0),via:K(1),photoGain:K(ns.gain),photoSkyGain:K(ns.skyGain),photoOffset:K(new o(...ns.offset)),photoDiffuse:K(ns.diffuse),photoScatter:K(ns.scatter),photoDistortion:K(ns.distortion)},p=[],m=[],h=n.skyCube;for(let[e,{shapes:t,rings:r,ponds:o}]of a){let a={level:e,ponds:o,on:K(1),reflectors:[],outSince:0,released:!1};m.push(a);let u=new lt(t,4),g=es(r),_=new Ne(u,rs(i,c,l,d,f,g,e=>_.add(e),e=>{p.push(e),a.reflectors.push(e);let t=e.updateBefore.bind(e);e.updateBefore=e=>a.on.value>0&&t(e)},h,n.horizon,a.on));_.rotation.x=-Math.PI/2,_.position.y=e,_.receiveShadow=!0,_.name=`water-${e}`,s.add(_)}let g=new x,_=new Ze,v=new vt,y=new Set;return{group:s,u:f,choose:(e,t,n,r,i)=>{e.updateMatrixWorld(),_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g.setFromProjectionMatrix(_);let a=t/(2*Math.tan(Ue.degToRad(e.fov)/2)),o=Ho(m,{eye:e.position,focalPx:a,pixels:t*n,inView:(e,t,n,r)=>g.intersectsSphere(v.set(v.center.set(e,t,n),r)),hidden:i}),s=r?Jo.live:Jo.final,c=s===1/0?new Set(m.map((e,t)=>t)):Uo(o,{count:s,minPx:r?Yo.live:Yo.final,held:r?y:void 0,hold:Xo}),l=performance.now();return y.clear(),m.forEach((e,t)=>{let n=c.has(t);if(n?(y.add(t),e.released=!1):e.on.value>0&&(e.outSince=l),e.on.value=+!!n,!n&&r&&!e.released&&l-e.outSince>Zo){for(let t of e.reflectors)for(let e of t.renderTargets.values())e.setSize(1,1);e.released=!0}}),{levels:m.length,mirrored:c.size,inView:o.filter(e=>e>0).length,pixels:o.map(e=>Math.round(e))}},levels:a.size,update:()=>{c.value.copy(n.sunDir),l.value.set(n.sunColour.r,n.sunColour.g,n.sunColour.b)},setLook:e=>{f.slope.value=Math.sqrt($o(e.windMs)),f.via.value=+(e.look===`via`);for(let t of p)t.resolutionScale=e.full?1:.5}}}var ns={gain:.85,skyGain:.027,offset:[.014,.033,.003],diffuse:.087,scatter:2.5,distortion:.017};function rs(e,t,n,r,i,a,o,s,l,u,d){let f=new mt,h=He(e),_=n,v=r,y=(e=>{let t=z(J(e,103),W(J(Me,17),J(Me,29))),n=J(e,107).sub(W(J(Me,-19),J(Me,31))),r=z(J(e,W(897,983)),W(J(Me,101),J(Me,97))),i=rt(J(e,W(1091,1027)),W(J(Me,109),J(Me,-113)));return h.sample(t).add(h.sample(n)).add(h.sample(r)).add(h.sample(i)).mul(.5).sub(1)})(R.xz.mul(56)),b=w(q(y.x.mul(i.slope.div(.35)),1,y.y.mul(i.slope.div(.35)))),x=Qe.sub(R),S=w(x),C=w(se(t.negate(),b)),T=c(0,Be(S,C)),D=_.mul(g(T,c(H(60),H(2).div(c(i.slope.mul(i.slope),1e-4))))).mul(i.slope.greaterThan(0).select(H(2),H(.6))),O=_.mul(c(Be(t,b),0)).mul(.5),k=re(x),A=b.xz.mul(G(i.photoDistortion,H(.001),i.via).add(H(1).div(k))).mul(i.slope.mul(4)),j=W(R.x.sub(a.west).div(a.east-a.west),R.z.negate().sub(a.south).div(a.north-a.south)),M=He(a.texture,j).r.mul(30);return f.colorNode=p(()=>{let e=m({resolutionScale:.5,depth:!0});e.reflector.bounces=!1,s(e.reflector),e.uvNode=e.uvNode.add(A),o(e.target);let n=i.slope.mul(Qo*.05).div(c(k.div(400),1)),r=e.getDepthNode(),a=t=>{let a=t?m({reflector:e.reflector}):e,o=t?e.uvNode.add(W(0,n.mul(t))):e.uvNode;t&&(a.uvNode=o);let s=(t?r.sample(o):r).r.greaterThanEqual(.99999),c=I(.8,2,Be(a.rgb,q(.2126,.7152,.0722)));return{rgb:a.rgb,photo:a.rgb.mul(s.select(i.photoSkyGain,G(i.photoGain,i.photoSkyGain,c)))}},f=[a(0),a(1),a(2),a(3),a(4)],p=[.3,.25,.2,.15,.1],h=e=>f.reduce((t,n,r)=>t?t.add(n[e].mul(p[r])):n[e].mul(p[r]),null),y=se(S.negate(),b).toVar(),x=q(y.x,c(y.y,.002),y.z).normalize(),C=ot(u,x).rgb,w=e=>Be(e,q(.2126,.7152,.0722)),T=I(.45,.8,w(C).div(c(w(ot(l,x).level(H(1)).rgb),1e-4))),j=C.mul(G(i.photoGain,i.photoSkyGain,T)),N=G(C,h(`rgb`),d),P=c(Be(S,b),0),F=H(.02),ee=E(g(H(1).sub(P),5),H(1).sub(F)).add(F),te=v.mul(c(0,Be(b,S))),L=O.mul(G(i.photoDiffuse,H(.3),i.via)).add(te.mul(G(i.photoScatter,H(1),i.via))),ne=q(.16,.2,.25),re=G(j,h(`photo`),d).add(i.photoOffset),ie=G(re,G(N.mul(.78),ne.mul(Be(N,q(.3,.59,.11)).mul(1.4)),.3),i.via),R=L.mul(H(1).sub(ee)).add(ie.add(D).mul(ee)).toVar(),ae=H(1).sub(I(0,6,M));R.assign(R.mul(G(H(1),H(.72),ae)));let oe=q(.42,.35,.25).mul(_.mul(c(t.y,.2)).mul(.35).add(.25));return R.assign(G(R,oe,H(1).sub(I(.6,2.2,M)).mul(i.via))),R})(),f}var is=256,as=20;function os(){let e=new Ee(is,{type:y,generateMipmaps:!1,minFilter:U,magFilter:U}),t=new N(.5,6e4,e),n=new o(1/0,0,0),r=[],i=!1,a=(n,r,i)=>{let a=n.getRenderTarget(),o=n.getActiveCubeFace(),s=n.getActiveMipmapLevel();n.setRenderTarget(e,i),n.render(r,t.children[i]),n.setRenderTarget(a,o,s)};return{texture:e.texture,invalidate:()=>{n.set(1/0,0,0)},update:(e,o,s,c,l)=>{if(n.distanceTo(s)>(c?1:as)&&(n.copy(s),r=[0,1,2,3,4,5]),!r.length)return;t.position.copy(n),t.updateMatrixWorld(),t.coordinateSystem!==e.coordinateSystem&&(t.coordinateSystem=e.coordinateSystem,t.updateCoordinateSystem());let u=c||!i?r.splice(0):r.splice(0,1);l(()=>{for(let t of u)a(e,o,t)}),r.length||(i=!0)}}}var ss={ground:`bare`,weather:`clear`},cs=[`bare`,`snow`],ls=[`clear`,`overcast`,`rain`,`snow`];function us(e){if(!e)return null;let t=e=>e==null||e===``||!Number.isFinite(Number(e))?void 0:Number(e),n=typeof e.dateTime==`string`&&!Number.isNaN(Date.parse(e.dateTime))?e.dateTime:void 0,r=typeof e.utc==`string`&&!Number.isNaN(Date.parse(e.utc))?e.utc:void 0,i=typeof e.timeZone==`string`&&ds(e.timeZone)?e.timeZone:void 0,a=e.sun===`true`?`true`:`daylight`,o=cs.includes(e.ground)?e.ground:`bare`,s=ls.includes(e.weather)?e.weather:`clear`,c=e.sunPosition,l=t(c?.elevationDegrees),u=t(c?.azimuthDegrees),d=l!==void 0&&u!==void 0?{elevationDegrees:l,azimuthDegrees:u}:void 0,f=t(e.cloudCover),p=t(e.visibilityKm),m=f===void 0?void 0:Math.min(1,Math.max(0,f)),h=p!==void 0&&p>0?p:void 0,g=t(e.windMs),_=g===void 0?void 0:Math.min(20,Math.max(0,g)),v=e.look===`photo`?`photo`:e.look===`via`?`via`:void 0,y=t(e.exposureStops),b=y===void 0?void 0:Math.min(2,Math.max(-1,y));return{dateTime:n,timeZone:i,utc:r,sun:a,latitude:t(e.latitude),longitude:t(e.longitude),sunPosition:d,ground:o,weather:s,cloudCover:m,visibilityKm:h,windMs:_,look:v,exposureStops:b}}function ds(e){try{return new Intl.DateTimeFormat(`en-US`,{timeZone:e}),!0}catch{return!1}}function fs(e,t){let n=Date.parse(`${e}Z`),r=e=>{let n=Object.fromEntries(new Intl.DateTimeFormat(`en-US`,{timeZone:t,hourCycle:`h23`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}).formatToParts(new Date(e)).map(e=>[e.type,e.value]));return Date.UTC(+n.year,n.month-1,+n.day,+n.hour,+n.minute,+n.second)-Math.floor(e/1e3)*1e3},i=n-r(n);return i=n-r(i),new Date(i)}function ps(e){return e.utc?new Date(e.utc):e.dateTime?!/(?:Z|[+-]\d{2}(?::?\d{2})?)$/i.test(e.dateTime)&&/T\d/.test(e.dateTime)&&e.timeZone&&!Number.isNaN(Date.parse(`${e.dateTime}Z`))?fs(e.dateTime,e.timeZone):new Date(e.dateTime):null}function ms(e){let t=e.get(`env`);if(t)try{return us(JSON.parse(t))}catch{return null}let n=[`dateTime`,`utc`,`timeZone`,`sun`,`latitude`,`longitude`,`ground`,`weather`,`cloudCover`,`visibilityKm`,`windMs`,`look`];return n.some(t=>e.has(t))?us(Object.fromEntries(n.map(t=>[t,e.get(t)??void 0]))):null}function hs(e,t,n){let r=Math.PI/180,i=(e.getTime()/864e5+2440587.5-2451545)/36525,a=((280.46646+i*(36000.76983+i*3032e-7))%360+360)%360,o=357.52911+i*(35999.05029-1537e-7*i),s=.016708634-i*(42037e-9+1.267e-7*i),c=Math.sin(o*r)*(1.914602-i*(.004817+14e-6*i))+Math.sin(2*o*r)*(.019993-101e-6*i)+Math.sin(3*o*r)*289e-6,l=125.04-1934.136*i,u=a+c-.00569-.00478*Math.sin(l*r),d=23+(26+(21.448-i*(46.815+i*(59e-5-i*.001813)))/60)/60+.00256*Math.cos(l*r),f=Math.asin(Math.sin(d*r)*Math.sin(u*r)),p=Math.tan(d*r/2)**2,m=4/r*(p*Math.sin(2*a*r)-2*s*Math.sin(o*r)+4*s*p*Math.sin(o*r)*Math.cos(2*a*r)-.5*p*p*Math.sin(4*a*r)-1.25*s*s*Math.sin(2*o*r)),h=(((e.getUTCHours()*60+e.getUTCMinutes()+e.getUTCSeconds()/60+m+4*n)%1440+1440)%1440/4-180)*r,g=t*r,_=Math.min(1,Math.max(-1,Math.sin(g)*Math.sin(f)+Math.cos(g)*Math.cos(f)*Math.cos(h)));return{elevation:90-Math.acos(_)/r,azimuth:((Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(g)-Math.tan(f)*Math.cos(g))/r+180)%360+360)%360}}var gs={elevation:50,azimuth:200};function _s(e,t){if(e.sunPosition)return{elevation:e.sunPosition.elevationDegrees,azimuth:e.sunPosition.azimuthDegrees};let n=ps(e);if(!n)return gs;let r=e.latitude??t?.lat,i=e.longitude??t?.lng;return r===void 0||i===void 0?gs:hs(n,r,i)}var vs=e=>e-Math.floor(e);function ys(e,t){let n=vs(e*.1031),r=vs(t*.103),i=vs(e*.0973),a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,[vs((n+r)*i)*2-1,vs((n+i)*r)*2-1]}function bs(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=e=>e*e*e*(e*(e*6-15)+10),s=o(i),c=o(a),l=(e,t)=>{let[o,s]=ys(n+e,r+t);return o*(i-e)+s*(a-t)},u=l(0,0),d=l(1,0),f=l(0,1),p=l(1,1);return((u+(d-u)*s)*(1-c)+(f+(p-f)*s)*c)*1.6}function xs(e,t){let n=0,r=1;for(let i=0;i<4;i++)n+=r*bs(e,t),r*=.5,e*=2,t*=2;return n}var Ss=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Cs={scale:2e-4,density:.4,elevation:.5},ws=(()=>{let e=6e3,t=[],n=Math.PI*(3-Math.sqrt(5));for(let r=0;r<e;r++){let i=(r+.5)/e,a=Math.sqrt(1-i*i),o=r*n;t.push([Math.cos(o)*a,i,Math.sin(o)*a])}return t})();function Ts(e,t,n=Cs){if(!(e[1]>0)||!(t>0))return 0;let r=1+-.9*n.elevation,i=e[0]/(e[1]*r)*n.scale,a=e[2]/(e[1]*r)*n.scale,o=Math.min(1,Math.max(0,xs(i*1e3,a*1e3)*.7+.5)),s=bs(i*300,a*300)*.37+.5,c=1-Math.min(1,Math.max(0,t+(s-.5)*.6)),l=Ss(0,.03+.06*n.elevation,e[1]),u=Math.max(0,o-c);return(1-Math.exp(-u*n.density*12))*l}function Es(e,t=Cs){if(!(e>0))return 0;let n=0;for(let r of ws)n+=Ts(r,e,t);return n/ws.length}var Ds=Es(1),Os=new Map;function ks(e){let t=Cs.density;if(!(e>0))return{coverage:0,density:t};let n=Math.round(Math.min(1,e)*1e3),r=Os.get(n);if(r)return r;let i=(t,n,r)=>{for(let i=0;i<18;i++){let i=(n+r)/2;t(i)<e?n=i:r=i}return(n+r)/2},a=e<Ds?{coverage:i(e=>Es(e),0,1),density:t}:{coverage:1,density:i(e=>Es(1,{...Cs,density:e}),t,40)};return Os.set(n,a),a}var As=e=>3.912/(Math.max(.01,e)*1e3),js=18e3,Ms=new URLSearchParams(location.search),Ns=Number(Ms.get(`smap`)??4096),Ps=Number(Ms.get(`shalf`)??220),Fs=60,Is={clear:{sky:`clear`,grey:new T(.62,.66,.7),sun:3.2,hemi:1.3,shadows:!0,visibilityKm:50,exposure:.9,rays:!0},overcast:{sky:`grey`,grey:new T(.58,.61,.64),sun:.35,hemi:2.5,shadows:!1,visibilityKm:25,exposure:1,rays:!1},rain:{sky:`grey`,grey:new T(.42,.45,.48),sun:.2,hemi:2.3,shadows:!1,visibilityKm:8,exposure:1.05,rays:!1},snow:{sky:`grey`,grey:new T(.7,.72,.75),sun:.25,hemi:2.6,shadows:!1,visibilityKm:3,exposure:1,rays:!1}},Ls=.18,Rs=1e3,zs=Number(new URLSearchParams(location.search).get(`viaaerial`)??120),Bs=.97;function Vs(e,t,n=0){let a=Math.max(js,n),s=new xt;s.scale.setScalar(a),s.turbidity.value=2.4,s.rayleigh.value=1.6,s.mieCoefficient.value=.003,s.mieDirectionalG.value=.78,s.cloudCoverage.value=.18,s.cloudSpeed.value=0,s.material.fog=!1,s.renderOrder=2;let l=K(new T(.5,.53,.56)),u=K(new T(.62,.65,.68)),d=new ct({side:1,depthWrite:!1,fog:!1});d.colorNode=G(u,l,I(-.05,.6,i.normalize().y));let f=new Ne(new ve(1,32,16),d);f.scale.setScalar(a*.98),f.renderOrder=2,f.frustumCulled=!1,e.add(s,f);let m=new De,h=new xt;for(let e of[`turbidity`,`rayleigh`,`mieCoefficient`,`mieDirectionalG`,`cloudCoverage`,`cloudSpeed`])h[e].value=s[e].value;h.scale.setScalar(100);let g=new Ne(f.geometry,d);g.scale.setScalar(98),m.add(h,g);let _=new Ee(64,{type:y,generateMipmaps:!0,minFilter:Y}),b=new N(1,1e3,_),x=K(As(50)),S=K(1.2),C=e=>{let t=e.sub(Qe),n=ot(_.texture,q(t.x,re(t.xz).mul(.02).add(.001),t.z).normalize()).level(H(2)).rgb,r=c(Be(n,q(.2126,.7152,.0722)),1e-4);return n.mul(j(H(1),S.div(r)))},w=K(0),E=e=>H(1).sub(je(x.negate().mul(c(re(e.sub(Qe)).sub(w),0))));e.fogNode=yt(C(R),E(R));let D=new le(12375020,4867634,1.3),O=new r(16773596,3.2);O.castShadow=!0,O.shadow.mapSize.set(Ns,Ns),O.shadow.camera.layers.set(1);for(let e of[D,O])e.layers.enable(2);e.add(D,O,O.target);let k=new o(0,1,0),A=new o(0,1,0),M=K(0),P=K(0),F=K(1),ee=Is.clear,te=!0,L=K(O.shadow.matrix),ne=(e,t=R)=>p(([n])=>{let r=L.mul(Re(t,1)).xy,i=c(v(r.x.sub(.5)),v(r.y.sub(.5))).mul(2);return G(G(H(1),n,F),G(H(1),e,F),I(.75,.97,i))}),ie=0,ae=0,oe=Ps,se=()=>ie*2.5+400;function z(e,t){let n=Math.max(.1,A.y),r=Math.sqrt(1-n*n),i=Math.min(e,e*n+t*r);(e!==ie||i!==ae)&&(ie=e,ae=i,Object.assign(O.shadow.camera,{left:-ie,right:ie,top:ae,bottom:-ae,near:1,far:2*se()}),O.shadow.camera.updateProjectionMatrix())}function ce(e){let n=e.getWorldDirection(new o).setY(0);n.lengthSq()<1e-6&&n.set(0,0,-1),n.normalize();let r=e.position.clone().addScaledVector(n,oe*.6);r.y=t(r.x,r.z);let i=0;for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)i=Math.max(i,Math.abs(t(r.x+e*oe/2,r.z+n*oe/2)-r.y));z(oe,Math.ceil((i+Fs)/10)*10);let a=Math.max(.1,A.y),s=Math.max(2*ie,2*ae/a)/Ns;O.shadow.normalBias=s,O.shadow.bias=-s*a/(2*se());let c=2*ie/Ns,l=2*ae/Ns,u=new o().crossVectors(new o(0,1,0),A);u.lengthSq()<1e-10&&u.set(1,0,0),u.normalize();let d=new o().crossVectors(A,u),f=Math.round(r.dot(u)/c)*c,p=Math.round(r.dot(d)/l)*l,m=r.dot(A);r.copy(u).multiplyScalar(f).addScaledVector(d,p).addScaledVector(A,m),O.target.position.copy(r),O.position.copy(r).addScaledVector(A,se()),O.updateMatrixWorld(),O.target.updateMatrixWorld(),O.shadow.updateMatrices(O)}let B=!0,ue=.9,de={cloudCover:Ls,visibilityKm:50,skyCoverage:Ls,skyDensity:.4,dome:!1,haze:!0};function fe(e,t){let n=_s(e,t),r=e.sun??`daylight`,i=r===`true`;ee=Is[e.weather];let a=Math.PI/180,o=(e,t)=>t.set(Math.sin(n.azimuth*a)*Math.cos(e*a),Math.sin(e*a),-Math.cos(n.azimuth*a)*Math.cos(e*a));o(Math.max(n.elevation,-1),k);let c=i?n.elevation:Math.max(n.elevation,6);o(c,A);let d=i?+(n.elevation>0):1;s.sunPosition.value.copy(k),h.sunPosition.value.copy(k);let p=Ue.smoothstep(n.elevation,-4,10),m=Ue.smoothstep(n.elevation,2,28);O.color.setRGB(1,.5+.45*m,.28+.58*m),O.intensity=ee.sun*p*d,D.intensity=ee.hemi*(.32+.68*Ue.smoothstep(n.elevation,-8,18)),D.color.setRGB(.74-.2*(1-p),.83-.12*(1-p),.93),te=ee.shadows&&p>.15&&d>0,O.shadow.intensity=+!!te,F.value=+!!te,O.shadow.needsUpdate=!0;let _=ee.sky===`clear`&&n.elevation<-1.5;if(s.visible=h.visible=ee.sky===`clear`&&!_,f.visible=g.visible=!s.visible,_){let e=Ue.smoothstep(n.elevation,-14,-1.5);u.value.setRGB(.1+.22*e,.12+.16*e,.2+.14*e),l.value.setRGB(.03+.05*e,.05+.09*e,.12+.16*e)}else u.value.copy(ee.grey).multiplyScalar(.35+.65*p),l.value.copy(ee.grey).multiplyScalar((.35+.65*p)*.82);let v=ee.sky===`clear`?e.cloudCover:1,y=ee.sky===`grey`||v!==void 0&&v>=Bs,b=v===void 0?{coverage:Ls,density:.4}:y?{coverage:0,density:.4}:ks(v);for(let e of[s,h])e.cloudCoverage.value=b.coverage,e.cloudDensity.value=b.density;y&&ee.sky===`clear`&&!_&&(s.visible=h.visible=!1,f.visible=g.visible=!0,u.value.copy(Is.overcast.grey).multiplyScalar(.35+.65*p),l.value.copy(Is.overcast.grey).multiplyScalar((.35+.65*p)*.82)),S.value=Math.max(.03,(O.intensity*Math.max(0,A.y)+D.intensity)/Math.PI)*(e.look===`photo`?.55:1),w.value=e.look===`photo`?0:8e3;let C=e.visibilityKm??ee.visibilityKm,T=C>=1e3?0:As(C);x.value=e.look===`photo`||!(zs>0)?T:Math.max(T,As(zs)),de={cloudCover:+(v??Es(Ls)).toFixed(3),visibilityKm:C,skyCoverage:+b.coverage.toFixed(3),skyDensity:+b.density.toFixed(3),dome:y,haze:C<Rs},M.value=+(e.ground===`snow`),ue=ee.exposure*(1+.9*(1-p))*(e.ground===`snow`?.72:1)*2**(e.exposureStops??0),P.value=+(e.weather===`rain`),B=!0;let E=e=>Math.round(e*10)/10;return{elevation:E(n.elevation),azimuth:E(n.azimuth),drawnElevation:E(c),drawnAzimuth:E(n.azimuth),exposure:+ue.toFixed(3),mode:r}}function pe(e,t,n=!0){B&&(B=!1,b.update(e,m)),e.toneMappingExposure=ue;let r=te&&n;return r&&ce(t),O.shadow.autoUpdate=!1,O.shadow.needsUpdate=r,r}return{skyCube:_.texture,setShadowHalf:e=>{oe=e??Ps},skyScale:a,sky:s,sun:O,hemi:D,sunDir:k,lightDir:A,extinction:x,fogColour:C,fogFactor:E,fadeShadow:ne,snow:M,wet:P,apply:fe,frame:pe,raysOn:()=>ee.rays&&te,skyReport:()=>de}}var Hs=14e3,Us=new o(60,30,60);function Ws(){let e=new Float32Array(Hs*4*4),t=new Float32Array(Hs*4*2),n=new Uint32Array(Hs*6);for(let r=0;r<Hs;r++){let i=[Math.random(),Math.random(),Math.random(),Math.random()];for(let n=0;n<4;n++)e.set(i,(r*4+n)*4),t.set([n&1?.5:-.5,n&2?.5:-.5],(r*4+n)*2);n.set([r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2],r*6)}let r=new Fe;r.setAttribute(`position`,new A(new Float32Array(Hs*4*3),3)),r.setAttribute(`seed`,new A(e,4)),r.setAttribute(`corner`,new A(t,2)),r.setIndex(new A(n,1));let i={time:K(0),snow:K(0),share:K(1),eye:K(new o)},a=q(Us.x,Us.y,Us.z),s=We(`seed`,`vec4`),c=We(`corner`,`vec2`),l=G(H(9),H(1.1),i.snow),u=q(fe(i.time.mul(.7).add(s.w.mul(40))).mul(.6),0,fe(i.time.mul(.53).add(s.w.mul(23))).mul(.6)).mul(i.snow),d=q(.6,0,.3).mul(H(1).sub(i.snow)),f=s.xyz.mul(a).add(d.sub(q(0,1,0)).mul(l).mul(i.time)).add(u).sub(i.eye).add(a.mul(.5)),p=f.sub(a.mul(f.div(a).floor())).sub(a.mul(.5)),m=i.eye.add(p),h=w(q(Qe.x.sub(m.x),0,Qe.z.sub(m.z))),g=Ie(q(0,1,0),h),_=G(q(.01,.38,0),q(.035,.035,0),i.snow).mul(s.w.mul(.6).add(.7)),v=B(s.w.lessThan(i.share),H(1),H(0)),y=new ct({transparent:!0,depthWrite:!1,fog:!0,side:2});y.positionNode=m.add(g.mul(c.x.mul(_.x)).add(q(0,c.y.mul(_.y),0))).mul(v).add(i.eye.mul(H(1).sub(v))),y.colorNode=G(q(.62,.66,.7),q(.95,.96,1),i.snow),y.opacityNode=G(H(.22),H(.85),i.snow).mul(I(1.5,6,R.sub(Qe).length()));let b=new Ne(r,y);return b.frustumCulled=!1,b.layers.set(2),b.visible=!1,b.name=`precipitation`,{mesh:b,set(e){b.visible=e!==null,i.snow.value=+(e===`snow`),i.share.value=e===`snow`?.75:1},update(e,t){i.time.value=e,i.eye.value.copy(t)}}}function Gs(e,t,n){if(!(Number.isFinite(t)&&t>0&&Number.isFinite(n)&&n>0))throw Error(`The camera needs a positive viewport.`);let r=e?.aspectRatio??t/n;if(e&&e.kind!==`perspective`||!Number.isFinite(r)||r<=0)throw Error(`Unsupported PGMaps camera projection.`);let i=Math.min(t,n*r),a=i/r;return{width:i,height:a,left:(t-i)/2,top:(n-a)/2,aspect:r}}var Ks=[`packed-arrays`,`packed-arrays-v2`,`capture-bearings-v1`,`scene-keys`,`stand-components-v1`,`stand-fields-v1`,`render-options-v1`],qs=new Set([`uint8`,`int16`,`int32`,`float32`]),Js=e=>{let t=e;return!!t&&typeof t==`object`&&typeof t.$packed==`string`&&qs.has(t.$packed)&&ArrayBuffer.isView(t.data)&&typeof t.nullValue==`number`};function Ys({data:e,nullValue:t,divisor:n}){let r=Array(e.length);for(let i=0;i<e.length;i++){let a=e[i];r[i]=a===t||Number.isNaN(a)?null:n?a/n:a}return r}var Xs=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&!ArrayBuffer.isView(e);function Zs(e){if(Array.isArray(e)){let t=0;if(e.length&&Xs(e[0]))for(let n of e)t+=Zs(n);return t}if(!Xs(e))return 0;let t=0;for(let n of Object.keys(e)){let r=e[n];if(Js(r))e[n]=Ys(r),t++;else if(r instanceof Float64Array){let i=Array(r.length);for(let e=0;e<r.length;e++){let t=r[e];i[e]=Number.isNaN(t)?null:t}e[n]=i,t++}else t+=Zs(r)}return t}var Qs=new URLSearchParams(location.search),$s=e=>void Object.assign(globalThis,e);function ec(){let e=document.getElementById(`info`),t=window.parent!==window,n=t||Qs.has(`embed`);return Qs.has(`embed`)&&e&&(e.hidden=!0),{worker:!1,embedded:t,baseUrl:document.baseURI,post:(e,n=[])=>{t&&window.parent.postMessage(e,{targetOrigin:`*`,transfer:n})},status:t=>{e&&(e.textContent=t)},canvas:()=>void 0,viewport:()=>({width:innerWidth,height:innerHeight,pixelRatio:devicePixelRatio}),onResize:e=>(addEventListener(`resize`,e),()=>removeEventListener(`resize`,e)),place:(e,t)=>{Object.assign(e.style,{position:`absolute`,left:`${t.left}px`,top:`${t.top}px`})},mount:e=>{document.body.appendChild(e),n&&(e.style.pointerEvents=`none`)},unmount:e=>e.remove(),expose:$s}}function tc(){let e,t={width:1,height:1,pixelRatio:1},n=new Set,r=(e,t=[])=>globalThis.postMessage(e,{transfer:t}),i=e=>{let t=e;return!t||!(Number(t.width)>0)||!(Number(t.height)>0)?null:{width:Math.round(Number(t.width)),height:Math.round(Number(t.height)),pixelRatio:Number(t.pixelRatio)>0?Number(t.pixelRatio):1}};return addEventListener(`message`,r=>{let a=r.data;if(a?.type===`pgmaps-worker-init`&&a.canvas instanceof OffscreenCanvas)e=a.canvas,t=i(a.viewport)??t;else if(a?.type===`pgmaps-worker-viewport`){let e=i(a.viewport);if(!e||e.width===t.width&&e.height===t.height&&e.pixelRatio===t.pixelRatio)return;t=e;for(let e of n)e()}}),{worker:!0,embedded:!0,baseUrl:location.href,post:r,status:()=>{},canvas:()=>{if(!e)throw Error(`PGMaps has not handed this worker its canvas (pgmaps-worker-init).`);return e},viewport:()=>t,onResize:e=>(n.add(e),()=>n.delete(e)),place:(e,t)=>r({type:`pgmaps-engine-viewport`,...t}),mount:()=>{},unmount:()=>{},expose:$s}}var nc=typeof document>`u`?tc():ec(),rc={finalStand:3e5,frame:6e4,read:6e4,encode:3e4},ic=4e3,ac=3e3,oc=class extends Error{stage;limitMs;constructor(e,t){super(`The capture's ${e} stage did not finish in ${Math.round(t/1e3)} s.`),this.stage=e,this.limitMs=t}};function sc(e,t,n){let r,i=new Promise((e,i)=>{r=setTimeout(()=>i(new oc(t,n)),n)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}function cc(e,t){return typeof t==`number`&&Number.isFinite(t)&&t>0?e+t:null}function lc(e,t,n){let r=rc[e];return n===null?r:Math.max(1e3,Math.min(r,n-t-ic))}function uc(e){if(e.taken<1||e.deadline===null)return!0;let t=(e.now-e.startedAt)/e.taken;return e.now+t<=e.deadline-ic-e.framesAfter*ac}var dc=class{queue=[];wait;max;done=0;constructor(e,t=2){this.wait=e,this.max=t}get size(){return this.queue.length}async add(e){for(this.queue.push(e);this.queue.length>this.max;)await this.oldest()}async drain(){for(;this.queue.length;)await this.oldest()}async oldest(){await this.wait(this.queue.shift()),this.done++}},fc=`1.0.0+4164c73`,pc=6,mc=1200,hc=4e3,gc=()=>({from:K(mc),to:K(hc)}),_c=600,vc=Math.max(.01,Number(new URLSearchParams(location.search).get(`watchdogscale`)??1)||1),yc=new URLSearchParams(location.search),bc=`nanite`,xc=nc.embedded,Sc=(e,t=[])=>nc.post({engine:bc,...e},t),$=null,Cc=!1,wc=null,Tc=null,Ec=yc.get(`keeplive`)!==`0`,Dc=null,Oc=null,kc=null,Ac=Wt(yc),jc=ms(yc)??ss,Mc=ms(yc)!==null,Nc=null,Pc=null,Fc=null,Ic=new WeakMap,Lc=(e=`build`)=>{let t=performance.now(),n={};return{ms:n,lap:(r,i)=>{let a=performance.now();n[r]=Math.round(((n[r]??0)+a-t)*10)/10,Rc(e,r,n[r],i),t=a}}};function Rc(e,t,n,r){Sc({type:`pgmaps-engine-trace`,phase:e,stage:t,ms:n??null,detail:r??null,at:Date.now()})}var zc={at:0,unpack:0,packed:0},Bc={show:{},build:{},finalStand:{},capture:{}},Vc=class extends Error{},Hc=new WeakMap;function Uc(){if(!Dc||Oc!==null)return!1;if(wc===null||yc.get(`reuse`)===`0`)return!0;let e=Hc.get(Dc);if(e===void 0){try{e=vn(Dc)}catch{e=null}Hc.set(Dc,e)}return e!==wc}async function Wc(e,t=null){if(Cc)Dc=e,Oc=t;else{Cc=!0;try{Mc||(jc=us(e.environment)??ss);let n=Lc(`show`);Bc.show=n.ms,n.ms.arrivedAt=zc.at,n.ms.unpack=zc.unpack,n.ms.packedArrays=zc.packed;let r=null;try{yc.get(`reuse`)!==`0`&&(r=t!==null&&e===Pc?Fc:vn(e))}catch{}if(n.lap(`hash`),$&&r!==null&&r===Fc&&$.sameAs(e,jc))await $.again(e),n.ms.reused=1,n.lap(`again`);else if(t!==null){n.ms.reused=0,Sc({type:`pgmaps-engine-scene-needed`,key:t});return}else Tc&&r!==null&&r===Tc.key&&Tc.drawing.sameAs(e,jc)?($&&await $.teardown(),$=Tc.drawing,Fc=Tc.key,Tc=null,await $.resume(e),n.ms.reused=2,n.lap(`resume`),Rc(`show`,`resumed`)):($&&Fc!==null&&Pc?.liveTreeTiles&&Ec?(Tc&&await Tc.drawing.teardown(),await $.suspend(),Tc={drawing:$,key:Fc},n.ms.parked=1):$&&await $.teardown(),$=null,Fc=null,wc=r,$=await Qc(e,jc),Fc=r,n.ms.reused=0,n.lap(`build`));Pc=e,$.setRenderOptions(Ac),$.setEnvironment(jc),kc&&$.setEye(kc),Nc=null}catch(e){e instanceof Vc?(Bc.show.superseded=1,Rc(`build`,`superseded`,void 0,{after:e.message}),console.info(`pgmaps build superseded after ${e.message}`)):(console.error(e),Nc=e instanceof Error?e.message:String(e),Gc(e))}finally{Cc=!1,wc=null;let e=Dc,t=Oc;Dc=null,Oc=null,e&&Wc(e,t)}}}function Gc(e){let t=e instanceof Error?e.message:String(e);nc.status(`failed: ${t}`),nc.expose({pgmaps:{ready:!0,error:t}}),Sc({type:`pgmaps-engine-error`,message:t})}addEventListener(`message`,e=>{let t=performance.now(),n=e.data;if(n?.type===`pgmaps-scene`&&n.scene){let e=Zs(n.scene);zc={at:Math.round(performance.timeOrigin+t),unpack:Math.round((performance.now()-t)*10)/10,packed:e},typeof n.key==`string`&&Ic.set(n.scene,n.key),kc=null,Wc(n.scene)}else if(n?.type===`pgmaps-scene`&&typeof n.key==`string`)!Cc&&$&&Pc&&Ic.get(Pc)===n.key?(zc={at:Math.round(performance.timeOrigin+t),unpack:0,packed:0},kc=null,Wc(Pc,n.key)):Sc({type:`pgmaps-engine-scene-needed`,key:n.key});else if(n?.type===`pgmaps-tree-tiles`&&$&&!Cc){let t=e.data;try{$.applyTiles(t),Sc({type:`pgmaps-tree-tiles-applied`,generation:t.generation})}catch(e){console.error(`tree tiles`,e),Sc({type:`pgmaps-tree-tiles-applied`,generation:t.generation,error:String(e)})}}else if(n?.type===`pgmaps-camera`&&Array.isArray(n.position))kc=n,$&&!Cc&&$.setEye(kc);else if(n?.type===`pgmaps-capture`)Yc(n,!0,t).then(e=>Sc(e,e.frames.flatMap(e=>[e.classes.buffer,e.screened.buffer,e.depth.buffer,...e.zones?[e.zones.buffer]:[]])),e=>Sc({type:`pgmaps-engine-capture`,id:typeof n.id==`string`?n.id:null,error:e instanceof Error?e.message:String(e)}));else if(n?.type===`pgmaps-render-options`)Ac=Ut(n.options,Ac),$&&!Cc&&$.setRenderOptions(Ac);else if(n?.type===`pgmaps-environment`){let e=us(n);if(!e)return;Mc=!0,jc=e,$&&!Cc&&$.setEnvironment(e)}});async function Kc(){for(;;){if($&&!Cc&&!Dc)return $;if(!$&&!Cc&&!Dc)throw Error(Nc?`The scene failed to build: ${Nc}`:`No scene package to capture: send one first.`);await new Promise(e=>setTimeout(e,100))}}var qc=Promise.resolve(),Jc={id:null,source:!1,done:0,total:0,perFrame:1,sentAt:0,begin(e,t){this.done=0,this.perFrame=Math.max(1,t),this.total=e*this.perFrame,this.sentAt=0},step(){if(!this.id||!this.source||!this.total)return;this.done=Math.min(this.total,this.done+1);let e=performance.now();if(e-this.sentAt<250&&this.done<this.total)return;this.sentAt=e;let t=`frame ${Math.min(this.total/this.perFrame,Math.floor((this.done-1)/this.perFrame)+1)} of ${this.total/this.perFrame}`;Sc({type:`pgmaps-capture-progress`,id:this.id,done:this.done,total:this.total,stage:t})}};function Yc(e,t=!1,n=performance.now()){let r=qc.then(async()=>{let r=Na(e),i=cc(n,r.timeLeftMs);Rc(`capture`,`request`,void 0,{quality:String(r.quality??``),standStems:Number(r.final?.stand?.count??0)}),Jc.id=t?r.id:null,Jc.source=t;try{return await(await Kc()).capture(r,i)}catch(e){throw e instanceof oc&&Rc(`capture`,`watchdog`,e.limitMs,{stage:e.stage}),e}finally{Jc.id=null,Jc.source=!1}});return qc=r.catch(()=>void 0),r}async function Xc(){let e=yc.get(`scene`);if(e)return(await fetch(e)).json();nc.status(`choose a PGMaps scene package (forestry-scene-package.json)`);let t=document.getElementById(`file`);return t.hidden=!1,new Promise(e=>{t.onchange=async()=>{let n=t.files?.[0];if(n)try{let r=JSON.parse(await n.text());t.hidden=!0,e(r)}catch{nc.status(`Could not read that file as JSON. Choose a PGMaps scene package.`),t.value=``}}})}function Zc(e,t,n){let r=e=>{let r=Be(e,q(.2126,.7152,.0722)),i=I(n.from,n.to,re(R.sub(Qe)));return G(e,G(q(r,r,r),e,t.chroma).mul(t.tint),i)},i=t=>r(G(t,q(.78,.81,.86).mul(Be(t,q(.3,.59,.11)).mul(2).add(.55)),e.mul(.2))),a=e=>tt(e,0,1).mul(.3).add(.85);return{...Ve(),tint:e=>gt(e).mul(.24).add(.88),cardValue:(e,t)=>t.w,impostorValue:(e,t)=>t.w,solidColour:e=>e.mul(q(.9,.86,.8)),cardColour:(e,t,n,r)=>i(e.mul(n).mul(a(r))),impostorColour:(e,t,n,r)=>i(e.mul(t).mul(n).mul(a(r))),bakeCardColour:e=>e}}async function Qc(t,n){if(t?.format!==`pgmaps-forest-scene`||t.version!==1)throw Error(`Not a PGMaps forest scene package (v1).`);let r={...Ac},i=!1,c=null,u=new tn,d=performance.now(),f=Lc();if(Bc.build=f.ms,yc.has(`coverTest`)){let e=e=>e&&!e.cover?{...e,cover:Pi(e)}:e;t={...t,terrain:e(t.terrain),farTerrain:e(t.farTerrain),skylineTerrain:e(t.skylineTerrain)}}if(yc.has(`burnTest`)){let e=Number(yc.get(`burnTest`))||2021,n=t.camera.position[0]+150,r=t=>t&&yi(t,n,e);t={...t,terrain:r(t.terrain),farTerrain:r(t.farTerrain),skylineTerrain:r(t.skylineTerrain)}}let p=ji(t);t=p.scene;let m=t.createdAt,{origin:h}=t,g=(e,t)=>ai(ps(e))??ai(t?new Date(t):null),_=e=>g(e,m)??ai(new Date),v=_(n),b=_i(t,p.rasters,v);t=b.scene,t.liveTreeTiles&&!t.trees.species.includes(`snag`)&&(t={...t,trees:{...t.trees,species:[...t.trees.species,Jr]},species:{...t.species,[Jr]:Zr}});let x=t.skylineTerrain?Ii(t.skylineTerrain):null;x?.posts&&(t={...t,skylineTerrain:x.grid});let S={posts:Ei(p.rasters),stemsRemoved:p.removed,snags:b.snags,snagsFallen:b.fallen,skylineSeaPosts:x?.posts??0,test:yc.has(`coverTest`)};console.info(`pgmaps cover`,JSON.stringify(S));let w=p.rasters.length?Di(p.rasters,Si):null;f.lap(`cover`);let E=(await navigator.gpu?.requestAdapter({powerPreference:`high-performance`}))?.limits,D=new ne({canvas:nc.canvas(),antialias:!1,powerPreference:`high-performance`,...E?{requiredLimits:{maxBufferSize:E.maxBufferSize,maxStorageBufferBindingSize:E.maxStorageBufferBindingSize,maxStorageBuffersPerShaderStage:E.maxStorageBuffersPerShaderStage,maxSampledTexturesPerShaderStage:E.maxSampledTexturesPerShaderStage}}:{}});if(await D.init(),!D.backend.isWebGPUBackend)throw Error(`this example needs WebGPU (compute)`);{let e=D.backend.device;Rc(`gpu`,`device`,void 0,{maxBufferSize:e.limits.maxBufferSize,maxStorageBinding:e.limits.maxStorageBufferBindingSize,maxTexture2D:e.limits.maxTextureDimension2D}),e.lost.then(e=>Rc(`gpu`,`device-lost`,void 0,{reason:String(e.reason),message:String(e.message).slice(0,300)})),e.addEventListener(`uncapturederror`,e=>Rc(`gpu`,`uncaptured-error`,void 0,{message:String(e.error?.message??e).slice(0,300)}))}let O=nc.viewport();D.setPixelRatio(Math.min(O.pixelRatio,1.5)),D.setSize(O.width,O.height,!nc.worker),D.shadowMap.enabled=!0,D.shadowMap.type=1,D.toneMapping=4,nc.mount(D.domElement),f.lap(`device`);let A=[],j=async e=>{if(Uc()){for(let e of A.reverse())e();throw await D.dispose(),nc.unmount(D.domElement),new Vc(e)}},M=new De,{camera:N}=t,P=new xe(N.verticalFovDegrees,O.width/O.height,.3,3e4),F=new o,I=nc.worker?{enabled:!1,target:F,update:()=>P.lookAt(F),dispose:()=>{}}:new Nt(P,D.domElement);I.enabled=!yc.has(`embed`)&&!nc.worker,A.push(()=>I.dispose());let ee=N.projection,te=null,re=new ft,ie=new ft,ae=()=>{},se=e=>{if(i){c=e;return}ee=e.projection,te=e.viewingGap??null;let t=Ue.degToRad(e.bearingDegrees),n=Ue.degToRad(e.pitchDegrees);P.position.set(e.position[0],e.position[2],-e.position[1]),e.verticalFovDegrees&&(P.fov=e.verticalFovDegrees),P.updateProjectionMatrix(),ae(),I.target.copy(P.position).add(new o(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)).multiplyScalar(100)),I.update()};se(N);let z=Co(t);f.lap(`terrain`);let{west:ce,south:le,east:ue,north:de}=z.ground.outer,fe=Math.max(...[[ce,le],[ce,de],[ue,le],[ue,de]].map(([e,t])=>Math.hypot(e,t)))*1.02,V=Vs(M,z.heightAt,fe);P.far=Math.max(3e4,V.skyScale+Math.hypot(N.position[0],N.position[1])+1e3),P.updateProjectionMatrix(),f.lap(`environment`);let me=To(t,z.bounds,z.farBounds,v);f.lap(`masks`);let ge=Ui(),_e=Rr(),ve=gc();Wi(ge,n.look??`via`,v);let ye=fo(t),be=e=>Oa(e,N.position[0],N.position[1],z.heightAt(N.position[0],-N.position[1])),Ce=Bt(ye?ye.trees:t.trees,dt),U=Ce;M.add(U.group);let we=ye?.extra??[],Ee=t.liveTreeTiles?t.trees.species.flatMap((e,t)=>ro.map(e=>({species:t,ratio:e}))):[],[Oe,Ae]=await Promise.all([Io({masks:me,snow:V.snow,wet:V.wet,fadeShadow:e=>V.fadeShadow(e),coverGrade:ge,...yc.get(`groundgrade`)===`0`?{}:{farGrade:{..._e,...ve}}}),sr({...t,trees:t.liveTreeTiles?Ce.naniteTrees:be(Ce.naniteTrees)},1,[...we,...Ee])]);f.lap(`floorAndStand`),await j(`floorAndStand`),z.mesh.material=Oe,z.mesh.renderOrder=1,M.add(z.mesh);let je=await Ro(t,z.heightAt,V.snow);je&&M.add(je);let Me=Vt(t.treated);Me&&M.add(Me),f.lap(`debris`);let Pe=os(),Fe=ts(t,z.waterLevels,{sunDir:V.lightDir,sunColour:V.sun.color,skyCube:V.skyCube,horizon:Pe.texture});f.lap(`water`,{bodies:t.water?.length??0,levels:Fe?.levels??0}),Fe&&M.add(Fe.group);let G=Ws();M.add(G.mesh),uo(_e,n.look??`via`);let Ie=Zc(V.snow,_e,ve),{types:Le}=Ae,{fields:ze,data:Be,count:Ve}=t.trees,Ge=ze.indexOf(`x`),Ke=ze.indexOf(`y`),q=(e,t)=>{let n=-1;for(let r=0;r<Ve;r++)n=Math.max(n,Math.hypot(Be[r*ze.length+Ge]-e,Be[r*ze.length+Ke]-t));return n>=0?n:null},J=H(.4),Ye=e=>({color:V.fogColour(e),factor:V.fogFactor(e)}),Xe={},Ze=async e=>{let t=D.backend,n=async(n,r)=>{let i=Math.max(1,e.renderTarget.width>>r),a=Math.max(1,e.renderTarget.height>>r),o=Math.ceil(i*8/256)*256,s=t.device.createBuffer({size:o*a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),c=t.device.createCommandEncoder();c.copyTextureToBuffer({texture:t.get(n).texture,mipLevel:r},{buffer:s,bytesPerRow:o},{width:i,height:a}),t.device.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=_n(new Uint8Array(s.getMappedRange()));return s.unmap(),s.destroy(),l},r=async e=>[await n(e,0),await n(e,1),await n(e,4),await n(e,8)];return{tiles:e.views,scales:_n(e.coverage.scales),albedo:await r(e.texture),normals:await r(e.normals)}},Qe=async e=>{let t=D.backend,n=async(n,r)=>{let i=Math.max(1,e.albedo.width>>r),a=Math.max(1,e.albedo.height>>r),o=Math.ceil(i*4/256)*256,s=t.device.createBuffer({size:o*a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),c=t.device.createCommandEncoder();c.copyTextureToBuffer({texture:t.get(n).texture,mipLevel:r},{buffer:s,bytesPerRow:o},{width:i,height:a}),t.device.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=_n(new Uint8Array(s.getMappedRange()));return s.unmap(),s.destroy(),l},r=async e=>[await n(e,0),await n(e,1),await n(e,4),await n(e,8)];return{albedo:await r(e.albedo.texture),normals:await r(e.normals.texture),meanAlbedo:_n(e.meanAlbedo.map(e=>e??[-1,-1,-1]))}},$e=(e,t)=>Zt(D,[e.renderTarget,e.normalsTarget],t),et=async(e,n,{lap:r,ms:i})=>{let a=e===Ae&&t.liveTreeTiles?{...e.instances,capacity:no}:e.instances,o=new qt(D,e.types,a,e.textures,Ie);o.u.maxDist.value=n,o.u.tau.value=Number(yc.get(`tau`)??2),o.group.traverse(e=>{e instanceof Ne&&!e.castShadow&&(e.material.receivedShadowNode=k(V.fadeShadow(J)))}),o.group.add(o.sw.buildResolveMesh({fadeShadow:e=>V.fadeShadow(J,e),fog:Ye}));let s=Te(e.types.length);$t(s.renderTarget,s.normalsTarget);let c=o.buildImpostorMesh(s,e.types.map(()=>({side:[1,1,1],top:[1,1,1]})));return c.receiveShadow=!0,c.material.receivedShadowNode=k(V.fadeShadow(J)),o.group.add(c,o.splats.build(s,{fadeShadow:e=>V.fadeShadow(J,e),shadow:e=>V.fadeShadow(J,e),fog:Ye}),o.buildImpostorShadowMesh(s)),r(`naniteRenderer`,{types:e.types.length,atlasW:s.renderTarget.width,atlasH:s.renderTarget.height,samples:s.renderTarget.samples??0}),$e(s,()=>ke(D,s,e.types,{bark:e.textures.bark,leaf:e.textures.leaf,barkLayers:e.barkLayers,leafLayers:e.leafLayers,leafAlpha:l(e.textures.leaf,We(`uv`,`vec2`))},Ie,o.u.impostorPx.value)),r(`impostorBake`),await D.backend.device.queue.onSubmittedWorkDone(),r(`impostorBakeGpu`),await pe(D,s,qe),r(`impostorCoverage`),s.coverage.ms&&(i.coverageReadback=Math.round(s.coverage.ms.readback),i.coverageWork=Math.round(s.coverage.ms.work)),yc.has(`atlasdigest`)&&(Xe[e===Ae?`live`:`final`]=await Ze(s)),i.bakeBytesFreed=en(D,[s.renderTarget,s.normalsTarget]),o.impostorsBaked(s,e.types.map(()=>[1,1])),o.splats.enabled.value=1,{nanite:o,atlas:s}},tt=await et(Ae,Math.max(9e3,(q(N.position[0],N.position[1])??0)+1500),f);await j(`impostorCoverage`);let nt=tt.nanite,rt=tt.atlas,Y=nt;M.add(Y.group);let X=null,ot=new Map,st=t.liveTreeTiles?.generation,lt=!1,ut=!1,pt=null,mt=()=>D.domElement.getContext(`webgpu`),ht=0,gt=new Je(1,1,{type:y,samples:1,depthBuffer:!0});gt.depthTexture=new bt(1,1,oe),Y.setDepthSource(gt.depthTexture,1);let _t=new At(D,gt.depthTexture,V.sunDir,{enabled:yc.get(`rays`)!==`0`}),vt=new Et(D,gt,1,{enabled:yc.get(`taa`)!==`0`,extra:_t.at}),yt=new a(D,Re(vt.displayNode,1)),Z=new L,xt=0,St=0,Ct=()=>{if(i||ut)return;let e=nc.viewport(),t=Gs(ee,e.width,e.height);Math.min(e.pixelRatio,1.5)*r.resolutionScale!==D.getPixelRatio()&&(D.setPixelRatio(Math.min(e.pixelRatio,1.5)*r.resolutionScale),xt=0),P.aspect=t.aspect,P.updateProjectionMatrix(),(xt!==t.width||St!==t.height)&&(D.setSize(t.width,t.height,!nc.worker),D.getDrawingBufferSize(Z),gt.setSize(Z.x,Z.y),xt=t.width,St=t.height),nc.place(D.domElement,t)},wt=()=>{Y.frustumCulling=r.frustumCulling,U.culling(r.frustumCulling);for(let e of[Me,X?.group])e?.traverse(e=>{e instanceof Ne&&(e.frustumCulled=r.frustumCulling)})},Ot=e=>{i||(r={...e},wt(),Ct())};ae=Ct;let kt=nc.onResize(Ct);A.push(kt),Ct();let Mt=null,Pt=!1,Ft=n,It=e=>{Ft=e;let n=Mt=V.apply(e,t.origin);uo(_e,e.look??`via`),Wi(ge,e.look??`via`,_(e)),G.set(e.weather===`rain`||e.weather===`snow`?e.weather:null),Fe?.update(),Pe.invalidate(),Fe?.setLook({windMs:e.windMs??0,look:e.look??`via`,full:Pt});let r=V.skyReport();Q.environment={...e,...r,sunElevation:+n.elevation.toFixed(2),sunAzimuth:+n.azimuth.toFixed(2)}},Lt=new o,Rt=0,zt=0,Ht=!1,Wt=!1,Kt=0,Jt=performance.now(),Yt=!1,Xt=null,Qt=0,nn=performance.now(),Q={frames:0,nanite:Y,camera:P,controls:I,scene:M,ready:!1,residual:Ae.residual,buildMs:0,environment:null,cover:S,timing:Bc,atlasDigests:Xe,debug:{envr:V,rays:_t,taa:vt,terrain:z,reliefSteps:Dt,water:Fe?.u??null,grade:_e,gradeSpan:ve,noShadows:!1,noRays:!1}};nc.expose({pgmaps:Q}),It(n),wt();let rn=performance.now(),an,cn={at:-1/0,position:new o(1/0,0,0),quaternion:new at,fov:0,height:0},ln=(e,t,n)=>Go(z.heightAt,P.position,e,t,n),un=()=>{if(!Fe)return;let e=performance.now(),t=cn,n=P.position.distanceTo(t.position)>1||P.quaternion.angleTo(t.quaternion)>.02||P.fov!==t.fov||Z.y!==t.height;if(!i&&!n&&e-t.at<500)return;t.at=e,t.position.copy(P.position),t.quaternion.copy(P.quaternion),t.fov=P.fov,t.height=Z.y;let r=Fe.choose(P,Z.y,Z.x,!i,ln);Q.water={levels:r.levels,mirrored:r.mirrored,inView:r.inView,largest:[...r.pixels].sort((e,t)=>t-e).slice(0,16)}},dn=e=>{let t=[Y.group,U.group,Me,je,G.mesh,Fe?.group].filter(e=>!!e&&e.visible);for(let e of t)e.visible=!1;try{e()}finally{for(let e of t)e.visible=!0}},fn=(e,n)=>{P.updateMatrixWorld(),n&&Fe&&(un(),Pe.update(D,M,P.position,i,dn)),Ie.viewer.copy(P.position);let a=i?null:te;if(re.set(P.position.x,P.position.z,0,0),a){let e=Ue.degToRad(a.bearingDegrees);ie.set(Math.sin(e),-Math.cos(e),a.lengthMeters,Math.cos(Ue.degToRad(a.halfAngleDegrees)))}else ie.set(0,0,0,1);Y.u.viewingEye.value.copy(re),Y.u.viewingWedge.value.copy(ie),U.viewingGap(re,ie),X?.u.gapEye.value.copy(re),X?.u.wedge.value.copy(ie),X&&t.liveTreeTiles&&(X.u.canopySkylight.value=.85*V.hemi.intensity),Tt.value.copy(P.position),G.update(e,P.position);let o=Q.debug,c=V.frame(D,P,n&&!o.noShadows);_t.enabled=n&&yc.get(`rays`)!==`0`&&V.raysOn()&&!o.noRays,n?vt.jitter(P,Z.x,Z.y):(P.updateProjectionMatrix(),dt.value.set(0,0)),s.value=0;let l=P.position.y-z.heightAt(P.position.x,P.position.z);Y.sw.idle=Y.splats.idle=l<(Y.sw.idle?2e3:1400);let u=X?.update(P,Z.y,Gt(r,Z.y,an));U.transition(u,P.position),Y.frustumCulling=r.frustumCulling,Y.update(P,Z,e,c?V.sun.shadow.camera:null),D.setRenderTarget(gt),P.layers.set(0),D.render(M,P),Y.occlusion(P,Z.x,Z.y),Y.rasterize(P,Z.x,Z.y);let d=D.autoClear;D.autoClear=!1,V.sun.shadow.needsUpdate=!1,P.layers.set(2),D.render(M,P),P.layers.set(0),D.autoClear=d},pn=e=>{if(Q.queue=u.stats(),Wt||Ht)return;Wt=!0,D.setAnimationLoop(null);let t=`GPU completion failed: ${e instanceof Error?e.message:String(e)}`;Nc=t,Q.error=t,Q.lastError=t,Q.queue=u.stats(),nc.status(t),Sc({type:`pgmaps-engine-error`,message:t})},mn=()=>{if(Wt||Ht||ut)return;let e=performance.now();if(I.update(),!u.allow(e,r.maxFps,r.maxInFlight))return;Q.frames++,Qt=Qt?Qt*.9+1e3/Math.max(1,e-nn)*.1:60,nn=e;let n=(e-rn)/1e3;fn(n,!0),_t.render(P,Z.x,Z.y),vt.resolve(P,Lt),D.setRenderTarget(null),yt.render(),u.submitted(gn.queue.onSubmittedWorkDone(),e,()=>performance.now(),pn),Q.renderOptions={...r},Q.queue=u.stats(),Q.rendererInfo={memory:{...D.info.memory},render:{...D.info.render}},Q.frames===1?(f.lap(`firstFrame`),Q.buildMs=Math.round(performance.now()-d),Sc({type:`pgmaps-engine-ready`,generation:st})):Yt&&Sc({type:`pgmaps-engine-ready`,generation:st}),Yt=!1,n-Rt>.5&&!Xt&&(Rt=n,Xt=Y.readStats().then(e=>{if(Xt=null,e&&!Ht&&(nc.status(`${t.trees.count.toLocaleString()} stems, ${Le.length} tree types (${Ae.residual.lines.length-Le.length} species)\ndrawn: ${e.instances.toLocaleString()} as clusters, ${e.impostors.toLocaleString()} impostors, ${(e.splats??0).toLocaleString()} splats\ncrown width off by ${(Ae.residual.mean*100).toFixed(1)}% mean, ${(Ae.residual.p90*100).toFixed(1)}% p90`),Q.ready=Q.frames>10,n-zt>=1)){zt=n;let i=performance.now(),a=(u.completed-Kt)*1e3/Math.max(1,i-Jt);Kt=u.completed,Jt=i,Sc({type:`pgmaps-engine-stats`,completedFps:Math.round(a),drawn:e.instances+e.impostors+U.count,fps:Math.round(Qt),clusters:e.instances,impostors:e.impostors,splats:e.splats??0,stems:t.liveTreeTiles?ht:t.trees.count,treeTiles:{count:ot.size,instances:ht},crownErrorMean:+Ae.residual.mean.toFixed(4),crownErrorP90:+Ae.residual.p90.toFixed(4),sun:Mt,environment:V.skyReport(),renderOptions:r,queue:u.stats(),rendererInfo:Q.rendererInfo,representation:{components:U.count,componentChunks:U.chunks,componentDraws:U.draws,componentChunkMeters:U.chunkMeters,binnedTrees:Ce.naniteTrees.count,topology:`instanced dimensional envelopes / binned ez-tree`}})}},()=>Xt=null))},hn=Math.max(1,Number(yc.get(`captureFrames`)??24)),gn=D.backend.device,vn=D.backend,yn=new Je(1,1,{depthBuffer:!1}),bn=e=>new o(e[0]/255,e[1]/255,e[2]/255),xn=K(new o),Sn=e=>W(R.x.sub(e.west).div(e.east-e.west),R.z.add(e.north).div(e.north-e.south)),Cn=e=>e.x.greaterThanEqual(0).and(e.x.lessThanEqual(1)).and(e.y.greaterThanEqual(0)).and(e.y.lessThanEqual(1)),wn=Sn(z.bounds),Tn=z.farBounds,En=Tn?Sn(Tn):null,Dn=z.skylineBounds,On=Dn?Sn(Dn):null,kn=()=>{let e=()=>new C(new Uint8Array(4),1,1),t=He(e(),wn),n=En?He(e(),En):null,r=On?He(e(),On):null,i=K(new o),a=new ct({fog:!1}),s=r&&On?B(Cn(On),r.rgb,i):i;a.colorNode=B(Cn(wn),t.rgb,n&&En?B(Cn(En),n.rgb,s):s);let c=[],l=[{bounds:z.bounds},...n&&Tn?[{bounds:Tn,maxSide:4096,minTexel:2}]:[],...r&&Dn?[{bounds:Dn,maxSide:4096,minTexel:10}]:[]],u=null;return{material:a,set:(e,a)=>{let o=La(l,e,a);if(u?.key===o)return u.set;u=null;for(let e of c)e.dispose();c=[];let s=e=>{let t=new C(e.data,e.width,e.height);return t.magFilter=t.minFilter=he,t.generateMipmaps=!1,t.needsUpdate=!0,c.push(t),t},d=l.map(t=>Ia(t.bounds,e,a,t.maxSide,t.minTexel));return t.value=s(d[0]),i.value.copy(bn(e)),n&&Tn&&(n.value=s(d[1])),r&&Dn&&(r.value=s(d[d.length-1])),u={key:o,set:{cut:d[d.length-1].cut,rasters:d}},u.set},colour:a.colorNode,rest:i}},An=kn(),jn=kn();if(f.lap(`frameSetup`),ye)try{X=await po({renderer:D,scene:t,plan:ye,terrain:z,types:Le,atlas:rt,extraTypes:t.liveTreeTiles?new Map([...Ae.extraTypes].map(([e,[t]])=>[e,[t]])):Ae.extraTypes,snow:V.snow,grade:_e,receivedShadow:()=>k(V.fadeShadow(J)),drape:{colour:An.colour,rest:An.rest,vegetation:nt.u.classColour},cover:me.cover,viewYear:ge.viewYear}),M.add(X.group),X.setLook(Ft.look??`via`),wt(),Q.farForest=X.stats,yc.has(`atlasdigest`)&&(Xe.patches=await Qe(X.patchAtlas))}catch(e){console.error(`far forest`,e),Q.farForestError=e instanceof Error?e.message:String(e)}f.lap(`farForest`),await j(`farForest`);let Mn=new ct({fog:!1,side:2});Mn.colorNode=xn;let Nn=Fe?Fe.group.children.filter(e=>e instanceof Ne):[],Pn=new Float32Array(Ce.naniteTrees.count?Ae.instances.a.length/2:0);for(let e=0;e<Pn.length/2;e++)Pn[e*2]=Ae.instances.a[e*4],Pn[e*2+1]=-Ae.instances.a[e*4+2];let Fn=(t.water??[]).filter(e=>e?.rings?.[0]?.length>=3).map(e=>{let t=e.rings[0].map(e=>e[0]),n=e.rings[0].map(e=>e[1]);return{rings:e.rings,box:[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}}),In=(e,t)=>Fn.some(({rings:[n,...r],box:i})=>e>=i[0]&&t>=i[1]&&e<=i[2]&&t<=i[3]&&wo(e,t,n)&&!r.some(n=>wo(e,t,n))),Ln=new Map(t.trees.species.map((e,t)=>{let n=Ae.extraTypes.get(t)??[],r=[...new Set([...we,...Ee].filter(e=>e.species===t).map(e=>on(e.ratio)))];return[e,n.map((e,t)=>({type:e,ratio:sn(r[t])}))]})),Rn=e=>{if(st!==e.generation||Ht||i||ut)return;let n=lt?new Map:new Map(ot);lt=!1;for(let t of e.remove)n.delete(t);let r=[...n.values()].reduce((e,t)=>e+t.a.length/4,0);for(let i of e.add){let a=[...e.fields],o={fields:a,species:[...e.species],count:i.data.length/a.length,data:Array.from(i.data)},s=gi(w?Ai(o,w).table:o,p.rasters,v,e=>t.species?.[e]?.crownRatio).table,c=io({x:i.x,y:i.y},s,Ln,(e,t)=>z.heightAt(e,-t),In);c.a.length===0||r+c.a.length/4>1e5||(n.set(eo(i.x,i.y),c),r+=c.a.length/4)}let a=new Float32Array(r*4),o=new Float32Array(a.length),s=0;for(let e of n.values())a.set(e.a,s),o.set(e.b,s),s+=e.a.length;nt.setActiveInstances(a,o),X?.u.detail?.set(n.values()),ot=n,ht=r},zn=ze.indexOf(`height`),Bn=null;if(zn>=0)for(let e=0;e<Ve;e++)Bn=Math.max(Bn??0,Be[e*ze.length+zn]);let Vn=t=>{let n=t===`zones`,r=e=>e===z.mesh||(e===Y.group||e===U.group||e===X?.group)&&t===`screened`||e===Fe?.group&&!n,i=M.children.filter(t=>t.visible&&!(t instanceof e)&&!r(t)),a={debug:Y.u.debug.value,extinction:V.extinction.value,sun:V.sun.intensity,hemi:V.hemi.intensity,terrain:z.mesh.material,water:Nn.map(e=>e.material),clear:D.getClearColor(new T),alpha:D.getClearAlpha()};for(let e of i)e.visible=!1;U.flat(!0),Y.u.debug.value=7,X&&(X.u.flat.value=1),V.extinction.value=0,V.sun.intensity=V.hemi.intensity=0,z.mesh.material=n?jn.material:An.material;for(let e of Nn)e.material=Mn;return D.setClearColor(0,0),()=>{for(let e of i)e.visible=!0;U.flat(!1),Y.u.debug.value=a.debug,X&&(X.u.flat.value=0),V.extinction.value=a.extinction,V.sun.intensity=a.sun,V.hemi.intensity=a.hemi,z.mesh.material=a.terrain,Nn.forEach((e,t)=>e.material=a.water[t]),D.setClearColor(a.clear,a.alpha)}},Hn=null,Un=(e,t)=>(t!==`frame`&&Rc(`capture`,`wait ${t}`),sc(e,t,lc(t,performance.now(),Hn)*vc)),Wn=()=>Un(gn.queue.onSubmittedWorkDone(),`frame`),Gn=(e,t,n)=>{let r=new OffscreenCanvas(t,n);return r.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),r.convertToBlob({type:`image/png`})},Kn=180/Math.PI,qn=async(e,t)=>{let n=D.readRenderTargetPixelsAsync(gt,0,0,e,t),r=vn.copyTextureToBuffer(gt.depthTexture,0,0,e,t,0);return{halfs:await Un(n,`read`),raw:await Un(r,`read`)}},Jn=async(e,t,n,r=hn,i=0,a=0)=>{let s=Fa(e,t);P.position.set(...s.position),P.up.set(...s.up),P.lookAt(...s.target),P.fov=s.fov,P.aspect=s.aspect,P.updateProjectionMatrix(),P.updateMatrixWorld();let{width:c,height:l}=t;Z.set(c,l),gt.setSize(c,l),yn.setSize(c,l),vt.size=new L(c,l),vt.reset=!0;let u=performance.now(),d=0,f=0,p=u,m=new dc(e=>Un(e,`frame`).then(()=>Jc.step()));for(let e=0;e<i+r&&(e===i&&(p=performance.now()),e===i&&i&&(vt.reset=!0),!(e>i&&!uc({taken:f,startedAt:p,now:performance.now(),deadline:Hn,framesAfter:a})));e++)d=(performance.now()-rn)/1e3,fn(d,!0),_t.render(P,c,l),vt.resolve(P,Lt),e>=i&&f++,await m.add(gn.queue.onSubmittedWorkDone());await m.drain(),D.setRenderTarget(yn),yt.render(),D.setRenderTarget(null);let h=await Un(D.readRenderTargetPixelsAsync(yn,0,0,c,l),`read`),g=performance.now(),_=async(e,t)=>{let n=Vn(e);try{for(let e=0;e<t;e++)fn(d,!1),await Wn();return await qn(c,l)}finally{n()}},v=await _(`screened`,2),y=performance.now(),b=await _(`ground`,1),x=n?await _(`zones`,1):null,S=performance.now(),C=Ba(v.raw,c,l,P.near,P.far,Ra(c,4,4)),w=Va(v.halfs,c,l,C,Ra(c,8,2)),T=e=>Va(e.halfs,c,l,Ba(e.raw,c,l,P.near,P.far,Ra(c,4,4)),Ra(c,8,2)),E=T(b),O=x?T(x):void 0,k=Wa(h,c,l,4,Ra(c,4,1),new Uint8ClampedArray(c*l*4)),A=await Un(Gn(k,c,l),`encode`),j=P.getWorldDirection(new o);return{frame:{width:c,height:l,image:A,classes:E,screened:w,depth:C,...O?{zones:O}:{},camera:{position:[P.position.x,-P.position.z,P.position.y],bearingDegrees:(Math.atan2(j.x,-j.z)*Kn+360)%360,pitchDegrees:Math.asin(Math.max(-1,Math.min(1,j.y)))*Kn,horizontalFovDegrees:2*Math.atan(Math.tan(P.fov/Kn/2)*P.aspect)*Kn,verticalFovDegrees:P.fov,near:P.near,far:P.far}},samples:f,timing:{imageMs:Math.round(g-u),screenedMs:Math.round(y-g),bareMs:Math.round(S-y),readMs:Math.round(performance.now()-S)}}},Yn=null,Xn=e=>e.traverse(e=>{e instanceof Ne&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e.dispose()))}),Zn=(e,t)=>_n({fields:e.fields,species:e.species,count:e.count,radiusMeters:e.radiusMeters,bearings:e.bearings,eye:t,data:e.data}),Qn=async(e,n)=>{Rc(`final-stand`,`begin`,void 0,{standStems:e.count,packageStems:(ye?ye.trees:t.trees).count,radiusM:Math.round(e.radiusMeters)});let r=performance.now(),i=Zn(e,n);if(Rc(`final-stand`,`key`,Math.round(performance.now()-r)),Bc.capture.standKey=Math.round((performance.now()-r)*10)/10,Yn?.key===i)return Yn;Yn&&(Xn(Yn.nanite.group),Xn(Yn.components.group),Yn.atlas.renderTarget.dispose(),Yn.atlas.normalsTarget.dispose()),Yn=null;let a=Lc(`final-stand`);Bc.finalStand=a.ms;let o=Ea(ye?ye.trees:t.trees,e,n,(e,t,n)=>e===`z`?z.heightAt(t,-n):e===`tone`?.5:NaN);a.lap(`merge`,{stems:o.count,standStems:e.count,radiusM:Math.round(e.radiusMeters)});let s=w?Ai(o,w):{table:o,removed:0};a.lap(`thin`);let c=gi(s.table,p.rasters,v,e=>t.species?.[e]?.crownRatio).table;a.lap(`snags`),Q.finalCoverRemoved=s.removed,Rc(`final-stand`,`components-begin`,void 0,{merged:c.count});let l=Bt({fields:c.fields,species:c.species,count:c.count,data:Array.from(c.data),ids:c.ids?Array.from(c.ids):void 0},dt),u=await sr({...t,trees:be(l.naniteTrees)},1);a.lap(`buildStand`,{components:l.count,naniteStems:l.naniteTrees.count,types:u.types.length});let{nanite:d,atlas:f}=await et(u,Math.max(9e3,e.radiusMeters+1500,nt.u.maxDist.value),a);d.setDepthSource(gt.depthTexture,1);let m=new Float32Array(l.naniteTrees.count?u.instances.a.length/2:0);for(let e=0;e<m.length/2;e++)m[e*2]=u.instances.a[e*4],m[e*2+1]=-u.instances.a[e*4+2];return Yn={key:i,nanite:d,atlas:f,components:l,stems:c.count,stemXY:m},a.lap(`finish`),Yn},$n=e=>{e!==Y&&(M.remove(Y.group,U.group),U=e===nt?Ce:Yn.components,M.add(U.group),U.culling(r.frustumCulling),Y=e,M.add(Y.group),Q.nanite=Y)},er=vt.u,tr=null,nr=(e,t)=>{let n=rr(e,t),r=tr=n.then(()=>void 0,()=>void 0).then(()=>{tr===r&&(tr=null)});return n},rr=async(e,n)=>{for(Hn=n;!Ht&&!Wt&&Q.frames<3;)await new Promise(e=>setTimeout(e,50));if(Ht)throw Error(`The scene was replaced before the capture.`);if(Wt)throw Error(Nc??`The GPU backend failed.`);D.setAnimationLoop(null),i=!0,await u.drain(),await Xt?.catch(()=>void 0);let a={...r},o={position:P.position.clone(),quaternion:P.quaternion.clone(),up:P.up.clone(),fov:P.fov,aspect:P.aspect,size:Z.clone(),taaSize:vt.size,prepass:nt.leafPrepass.mode,impMin:Se.value,impExact:it.value,maxWeight:er.maxWeight.value};r=Ut(e.renderOptions,r);let s={...r};wt();try{let n=e.final,r=Lc(`capture`);Bc.capture=r.ms,Jc.begin(e.frames.length,n?pc+n.samples:hn);let i=performance.now(),a=null;if(n){if(an=n.canopyCutoffPx,n.stand){let t=await Un(Qn(n.stand,[e.position[0],e.position[1]]),`finalStand`);$n(t.nanite),X?.hide({eye:[e.position[0],e.position[1]],radius:n.stand.radiusMeters,bearings:n.stand.bearings})}V.setShadowHalf(_c),Pt=!0,It(Ft)}r.lap(`finalStand`);let o={position:P.position.clone(),quaternion:P.quaternion.clone(),up:P.up.clone(),fov:P.fov,aspect:P.aspect,size:Z.clone(),taaSize:vt.size,prepass:Y.leafPrepass.mode,impMin:Se.value,impExact:it.value,maxWeight:er.maxWeight.value},{cut:c,rasters:l}=An.set(e.classes.terrain,e.classes.layers),u=e.zones?jn.set(e.zones.terrain,e.zones.layers).cut:[];r.lap(`classRasters`);let d=performance.now(),f=Xa({stems:Y===nt?Pn:Yn.stemXY,rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:In});Y.setInstanceClasses(f.rgb);let p=Xa({stems:U.xy,rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:In});U.setClasses(p.rgb);for(let[e,t]of Object.entries(p.counts))f.counts[e]=(f.counts[e]??0)+t;X?.setClasses({rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:In}),Q.lastStemClasses={counts:f.counts,ms:Math.round(performance.now()-d)},xn.value.copy(bn(e.classes.water)),Y.u.classColour.value.copy(bn(e.classes.vegetation)),r.lap(`stemClasses`);let g=[],_=[],v=1/0,y={drawn:0,invented:0,filled:0,far:0,beyondTrees:0},[b,x]=e.position,S=q(b,x),C={components:U.count,binnedTrees:U.naniteTrees.count,topology:`instanced dimensional envelopes / binned ez-tree`};try{Y.leafPrepass.mode=!1,it.value=1,Se.value=.01,n&&(er.maxWeight.value=Math.max(1,n.samples-1));for(let[t,r]of e.frames.entries()){let i=e.frames.length-1-t,{frame:a,timing:o,samples:s}=n?await Jn(e.position,r,!!e.zones,n.samples,pc,i):await Jn(e.position,r,!!e.zones,hn,0,i);v=Math.min(v,s),g.push(a),_.push(o),Ga(e.position,r,a.depth,4,(e,t)=>{y.drawn++;let n=z.ground.sourceAt(e,t);n===`invented`?y.invented++:n===`filled`?y.filled++:n===`farTerrain`&&y.far++,(S===null||Math.hypot(e-b,t-x)>S)&&y.beyondTrees++})}}finally{P.position.copy(o.position),P.quaternion.copy(o.quaternion),P.up.copy(o.up),P.fov=o.fov,P.aspect=o.aspect,P.updateProjectionMatrix(),P.updateMatrixWorld(),Z.copy(o.size),gt.setSize(Z.x,Z.y),vt.size=o.taaSize,vt.reset=!0,Y.leafPrepass.mode=o.prepass,it.value=o.impExact,Se.value=o.impMin,Y.setInstanceClasses(null),U.setClasses(null),X?.setClasses(null),er.maxWeight.value=o.maxWeight,n&&(a={samples:Math.min(n.samples,v),stems:Y===nt?Ce.naniteTrees.count+U.count:Yn.stems,canopyCutoffMeters:X?Math.round(X.cutoff()):null,millis:Math.round(performance.now()-i)},$n(nt),X?.hide(null),V.setShadowHalf(null),an=void 0,Pt=!1,It(Ft)),r.lap(`frames`)}let w=z.ground.outer,{missing:T,missingDetail:E}=Ja({seen:y,realGroundMeters:Math.max(0,Math.min(b-w.west,w.east-b,x-w.south,w.north-x)),farTerrain:!!z.farBounds,skylineTerrain:!!z.skylineBounds,treeReachMeters:S,stems:Ve,cut:c,zonesCut:u});return{type:`pgmaps-engine-capture`,engine:bc,id:e.id,version:fc,frames:g,scene:{createdAt:m??null,origin:h??null},environment:{...Ft,...V.skyReport(),sun:Mt},dissolve:{requestedPixels:n?.canopyCutoffPx??s.dissolvePixels,mode:s.dissolveMode,referenceHeight:s.dissolveReferenceHeight,cutoffMeters:X?.cutoff()??null,patchRadiusMeters:co,eyeOffsetMeters:Math.hypot(b-t.camera.position[0],x-t.camera.position[1]),guardMeters:90},renderOptions:s,canopyCutoffMeters:a?.canopyCutoffMeters??X?.cutoff()??null,representation:C,maxTreeHeightMeters:Bn,missing:T,missingDetail:E,stemClasses:f.counts,timings:_,final:a}}finally{if(P.position.copy(o.position),P.quaternion.copy(o.quaternion),P.up.copy(o.up),P.fov=o.fov,P.aspect=o.aspect,P.updateProjectionMatrix(),P.updateMatrixWorld(),Z.copy(o.size),gt.setSize(Z.x,Z.y),vt.size=o.taaSize,vt.reset=!0,Se.value=o.impMin,it.value=o.impExact,er.maxWeight.value=o.maxWeight,nt.leafPrepass.mode=o.prepass,Y.setInstanceClasses(null),U.setClasses(null),U.flat(!1),X?.setClasses(null),X&&(X.u.flat.value=0),an=void 0,$n(nt),X?.hide(null),V.setShadowHalf(null),Pt=!1,r=a,i=!1,Ot(Ac),It(Ft),c){let e=c;c=null,se(e)}!Ht&&!Wt&&D.setAnimationLoop(mn)}};if(Q.capture=e=>Yc(e),Q.syntheticStand=(e,n=700)=>{let r=Math.min(...e.frames.map(e=>e.bearingDegrees-e.horizontalFovDegrees/2-2)),i=Math.max(...e.frames.map(e=>e.bearingDegrees+e.horizontalFovDegrees/2+2));return Da(t.trees,[e.position[0],e.position[1]],Number(yc.get(`standRadius`)??6500),[r,i],n)},yc.get(`precompile`)===`1`){let e=new jt(D,M,P,gt,null);e.add(M);let t=e.addComputes(()=>{Y.update(P,Z,0,V.sun.shadow.camera),Y.rasterize(P,Z.x,Z.y)});await e.done(),D.setRenderTarget(null),f.lap(`precompile`,{renders:e.times.length-t,computes:t}),await j(`precompile`)}return D.setAnimationLoop(mn),{setEye:se,applyTiles:Rn,setEnvironment:It,setRenderOptions:Ot,capture:nr,sameAs:(e,t)=>{let r=g(t,e.createdAt);return!Wt&&r!==null&&r===v&&(t.look??`via`)===(n.look??`via`)},again:async e=>{await tr,m=e.createdAt,e.liveTreeTiles?.generation!==st&&(st=e.liveTreeTiles?.generation,lt=!0),se(e.camera),vt.reset=!0,Q.reused=(typeof Q.reused==`number`?Q.reused:0)+1,Yt=!0},suspend:async()=>{await tr,ut=!0,D.setAnimationLoop(null),await u.drain(),await Xt?.catch(()=>void 0),pt=mt()?.getConfiguration()??null,nc.unmount(D.domElement)},resume:async e=>{ut=!1,nc.mount(D.domElement),pt&&mt()?.configure(pt),xt=0,Ct(),nc.expose({pgmaps:Q}),m=e.createdAt,e.liveTreeTiles?.generation!==st&&(st=e.liveTreeTiles?.generation,lt=!0),se(e.camera),vt.reset=!0,Q.resumed=(typeof Q.resumed==`number`?Q.resumed:0)+1,Yt=!0,Wt||D.setAnimationLoop(mn)},teardown:async()=>{Ht=!0,D.setAnimationLoop(null),await Xt?.catch(()=>void 0),kt(),I.dispose(),await D.dispose(),nc.unmount(D.domElement)}}}async function $c(e){let t=async(e,t,n)=>{let r=new OffscreenCanvas(t,n);return r.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),URL.createObjectURL(await r.convertToBlob({type:`image/png`}))};return Promise.all(e.frames.map(async e=>{let{width:n,height:r,depth:i,classes:a}=e,o=new Uint8ClampedArray(n*r*4),s=0;for(let e of i)s=Math.max(s,e);for(let e=0;e<n*r;e++){let t=i[e]>0?255-230*Math.log(1+i[e])/Math.log(1+s):0;o.set([t,t,t,255],e*4)}let c=await createImageBitmap(e.image),l=new OffscreenCanvas(n,r).getContext(`2d`);l.drawImage(c,0,0);let u=l.getImageData(0,0,n,r),d=e=>a[e*4]<<16|a[e*4+1]<<8|a[e*4+2]|(a[e*4+3]?1<<24:0);for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=e*n+t;(t+1<n&&d(i)!==d(i+1)||e+1<r&&d(i)!==d(i+n))&&u.data.set([255,0,255,255],i*4)}return{image:URL.createObjectURL(e.image),classes:await t(new Uint8ClampedArray(a),n,r),depth:await t(o,n,r),overlay:await t(u.data,n,r)}}))}async function el(){for(;!($&&Pc&&globalThis.pgmaps?.ready);)await new Promise(e=>setTimeout(e,250));let e=Pc.camera,t=e.bearingDegrees*Math.PI/180,n=Number(yc.get(`captureAhead`)??150),r=e.position[0]+Math.sin(t)*n,i=e.position[1]+Math.cos(t)*n,a=[[r-100,i-100],[r+100,i-100],[r+100,i+100],[r-100,i+100]],o={type:`pgmaps-capture`,id:`capture-test-${Date.now().toString(36)}`,position:e.position,frames:[{bearingDegrees:e.bearingDegrees,pitchDegrees:e.pitchDegrees,horizontalFovDegrees:60,verticalFovDegrees:2*Math.atan(540/960*Math.tan(60*Math.PI/360))*180/Math.PI,width:960,height:540}],classes:{terrain:[96,96,96],layers:[{id:`test-square`,rgb:[0,90,255],polygons:[[a]]}],vegetation:[255,255,255],water:[255,128,0]}};try{let e=await Yc(o),t=await $c(e);Object.assign(globalThis.pgmaps,{lastCaptureRequest:o,lastCapture:e,captureUrls:t}),console.info(`captureTest`,e.timings,t)}catch(e){console.error(e),Object.assign(globalThis.pgmaps,{lastCaptureError:e instanceof Error?e.message:String(e)})}}yc.has(`captureTest`)&&el(),nc.expose({pgmapsCaptureUrls:$c}),yc.has(`scene`)||!xc?Xc().then(Wc,Gc):(nc.status(`waiting for a scene from the parent page`),Sc({type:`pgmaps-engine-hello`,accepts:[...Ks,`viewing-gap-v1`,`live-tree-tiles-v1`,`capture-time-left-v1`]}));