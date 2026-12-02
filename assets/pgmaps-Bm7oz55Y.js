import{$n as e,$t as t,An as n,Bn as r,Bt as i,Cn as a,Cr as o,D as s,Dt as c,E as l,En as u,Et as d,Fn as f,G as p,Gt as m,Hn as h,Ht as g,It as _,J as v,Jn as y,K as b,Kt as x,Ln as S,Lt as C,Mn as w,Mt as T,Nn as E,Nt as D,O,On as k,Ot as A,P as j,Pn as M,Q as N,Qn as P,Qt as F,Rn as ee,S as te,Sr as ne,Tn as I,Tt as re,Un as ie,Vt as ae,W as oe,Wn as se,Wt as ce,X as le,Xn as L,Yn as ue,Yt as R,Z as de,Zn as fe,Zt as pe,_ as me,_r as he,_t as z,an as B,ar as ge,at as _e,bn as ve,br as ye,bt as be,cn as xe,cr as Se,d as Ce,dr as we,er as V,fn as H,fr as U,g as Te,gn as Ee,gr as De,gt as Oe,h as ke,hr as Ae,ht as je,in as Me,ir as Ne,jn as Pe,kn as Fe,kt as W,lt as Ie,m as Le,mn as Re,mr as ze,mt as Be,n as Ve,nn as G,nr as He,nt as Ue,on as K,or as We,ot as Ge,p as Ke,pn as q,pr as qe,pt as J,qn as Je,r as Ye,rr as Xe,rt as Ze,sn as Qe,sr as $e,st as et,t as tt,tn as nt,tr as Y,u as rt,un as X,ur as it,ut as at,v as ot,vn as st,vr as ct,vt as lt,w as ut,wr as dt,x as ft,xn as pt,xr as mt,xt as ht,yn as gt,yr as _t,yt as Z,zn as vt,zt as yt}from"./nanite-lib-DZsrv0t4.js";import{a as bt,c as xt,d as St,f as Ct,g as wt,i as Tt,l as Et,o as Dt,p as Ot,r as kt,t as At,u as jt}from"./warmup-DIewCnls.js";import{t as Mt}from"./OrbitControls-BThpa3Jw.js";var Nt=(e,t,n)=>({branch:{angle:{1:e},children:{0:110},gnarliness:{0:.03,1:.06}},leaves:{count:t,size:n,angle:22,sizeVariance:.25}}),Pt={pine:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.92,.86,.8],leafTint:[.7,.78,1.05],options:Nt(98,16,2.4),seed:101},spruce:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.72,.68,.66],leafTint:[.5,.64,1.12],options:Nt(118,22,2.3),seed:202},fir:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.78,.78,.8],leafTint:[.42,.57,1.02],options:Nt(124,22,2.1),seed:303},douglasFir:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.8,.68,.6],leafTint:[.6,.72,.98],options:Nt(110,18,2.6),seed:404},aspen:{preset:`Aspen Large`,conifer:!1,bark:`birch`,leaf:`aspen`,barkTint:[.9,.95,.86],leafTint:[.4,.74,.82],options:{leaves:{count:22}},seed:505},birch:{preset:`Aspen Large`,conifer:!1,bark:`birch`,leaf:`ash`,barkTint:[1,1,1],leafTint:[.9,.9,.86],options:{branch:{angle:{1:38}},leaves:{count:24,size:2.6}},seed:606},hemlock:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.76,.7,.67],leafTint:[.44,.6,.94],options:Nt(132,24,2.2),seed:808},blackSpruce:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.61,.59,.59],leafTint:[.4,.55,.98],options:Nt(115,20,1.8),seed:909},cottonwood:{preset:`Aspen Large`,conifer:!1,bark:`oak`,leaf:`aspen`,barkTint:[.82,.83,.75],leafTint:[.52,.82,.74],options:{branch:{angle:{1:48}},leaves:{count:28,size:3.3}},seed:1010},snag:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.36,.33,.37],leafTint:[.3,.3,.3],options:{branch:{angle:{1:96},children:{0:70},gnarliness:{0:.06,1:.25}},leaves:{count:0}},seed:707}},Ft=e=>Pt[e]??Pt.spruce;function It(e){let t=t=>e.fields.indexOf(t),n=e.fields.length,r=t(`x`),i=t(`y`),a=t(`z`),o=t(`height`),s=t(`crownWidth`),c=t(`species`),l=t(`crownBase`),u=t(`dbhCm`),d=t(`form`),f=t(`source`),p=t(`tone`),m=[],h=[];for(let t=0;t<e.count;t++){let g=t*n,_=e.data[g+o],v=l>=0?e.data[g+l]:-1,y=u>=0?e.data[g+u]:0,b=d>=0?e.data[g+d]:0;if(!(f>=0&&e.data[g+f]===2||v>=0&&Number.isFinite(v)||y>0||b>0)||!Number.isFinite(_)||_<=0||![e.data[g+r],e.data[g+i],e.data[g+a]].every(Number.isFinite)){h.push(t);continue}let x=s>=0?e.data[g+s]:NaN;m.push({record:t,ordinal:m.length,tone:p>=0&&Number.isFinite(e.data[g+p])?Math.max(0,Math.min(1,e.data[g+p])):.5,x:e.data[g+r],y:e.data[g+i],z:e.data[g+a],species:e.species[e.data[g+c]]??`spruce`,height:_,width:Number.isFinite(x)&&x>0?x:_*.2,crownBase:Number.isFinite(v)&&v>=0?Math.min(1,v):b>0?0:.3,dbhMeters:Number.isFinite(y)&&y>0?y/100:Math.max(.025,_*.012),form:b===1||b===2?b:0})}return{components:m,keep:h}}function Lt(e,t){if(t.length===e.count)return e;let n=[];for(let r of t)for(let t=0;t<e.fields.length;t++)n.push(e.data[r*e.fields.length+t]);let r=e.ids;return{...e,count:t.length,data:n,...r?{ids:t.map(e=>r[e])}:{}}}function Rt(e,t=24){if(!e.length)return 250;let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)n=Math.min(n,t.x),r=Math.max(r,t.x),i=Math.min(i,t.y),a=Math.max(a,t.y);let o=250,s=()=>(Math.floor(r/o)-Math.floor(n/o)+1)*(Math.floor(a/o)-Math.floor(i/o)+1);for(;s()>t;)o*=2;return o}function zt(e,t=K(new ne)){let{components:n,keep:r}=It(e),i=new Je;i.name=`stand-components`;let a=new Map,s=Rt(n),l=new Set,u=K(1e10),d=K(0),p=K(new o),m=be(Be(x.xy.add(t),H(.06711056,.00583715)).fract().mul(52.9829189)),h=R(d.greaterThan(.5),z(.5),m),g=F(u,c(u.mul(1.2),u.add(.001)),re(ae.sub(p))),_=K(new dt),v=K(new dt),y=R(h.greaterThanEqual(g).and(Ye(ae.x,ae.z,_,v).not()),z(1),z(0));for(let e of n){let t=`${Math.floor(e.x/s)},${Math.floor(e.y/s)}`;l.add(t);let n=`${t}:${e.species===`snag`?`dead`:!Ft(e.species).conifer||e.form===2?`broad`:`conifer`}`,r=a.get(n)??[];r.push(e),a.set(n,r)}let b=new Float32Array(n.length*2);for(let e of n)b.set([e.x,e.y],e.ordinal*2);let S=[],C=new Xe,T=new it,D=new o,O=new o;for(let e of a.values()){let t=e[0],n=!Ft(t.species).conifer||t.form===2?new ye(.5,10,7):new E(.5,1,10,3);n.translate(0,.5,0);let r=new f(.5,.5,1,8);r.translate(0,.5,0);for(let[a,o]of[[`crown`,n],[`trunk`,r]]){if(a===`crown`&&t.species===`snag`)continue;let n=new ve({roughness:1,metalness:0}),r=new st({toneMapped:!1});n.opacityNode=r.opacityNode=y,n.alphaTest=r.alphaTest=.5;let s=new P(o,n,e.length);s.layers.enable(1),s.castShadow=s.receiveShadow=!0;let c=new Float32Array(e.length*3),l=new w;e.forEach((e,t)=>{let n=e.height*e.crownBase,r=e.height-n,i=a===`crown`?e.width:e.dbhMeters,o=a===`crown`?r:e.height*.96;D.set(e.x,e.z+(a===`crown`?n:0),-e.y),O.set(i,o,i),s.setMatrixAt(t,C.compose(D,T,O));let u=Ft(e.species),d=a===`crown`?u.leafTint:u.barkTint,f=.8+.4*e.tone;l.setRGB(f*d[0]*(a===`crown`?.12:.2),f*d[1]*(a===`crown`?.18:.17),f*d[2]*(a===`crown`?.1:.13)),l.toArray(c,t*3),s.setColorAt(t,l)}),s.computeBoundingBox(),s.computeBoundingSphere(),i.add(s),S.push({mesh:s,normal:n,flat:r,rows:e,colours:c})}}let k=null,A=e=>{let t=new w;for(let n of S)n.rows.forEach((r,i)=>{let a=r.ordinal*3;e?t.setRGB(e[a]/255,e[a+1]/255,e[a+2]/255):t.fromArray(n.colours,i*3),n.mesh.setColorAt(i,t)}),n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0)};return{group:i,xy:b,count:n.length,chunks:l.size,draws:S.length,chunkMeters:s,naniteTrees:Lt(e,r),culling(e){for(let t of S)t.mesh.frustumCulled=e},viewingGap(e,t){_.value.copy(e),v.value.copy(t)},transition(e,t){u.value=e??1e10,t&&p.value.copy(t)},flat(e){d.value=+!!e;for(let t of S)t.mesh.material=e?t.flat:t.normal;A(e?k:null)},setClasses(e){k=e,d.value>.5&&A(e)}}}function Bt(e){if(!e?.count)return null;let t=t=>e.fields.indexOf(t),n=e.fields.length;if([`x`,`y`,`z`,`kind`,`length`,`diameter`,`heading`].some(e=>t(e)<0))return null;let r=new Je;r.name=`treated-stems`;let i=new f(.45,.5,1,8);i.translate(0,.5,0);let a=new ve({color:6838346,roughness:1}),s=new Map,c=new it,l=new o,u=new o;for(let r=0;r<e.count;r++){let i=i=>e.data[r*n+t(i)],a=i(`x`),d=i(`y`),f=i(`z`),p=i(`length`),m=i(`diameter`),h=e.kinds[i(`kind`)];if(![a,d,f,p,m].every(Number.isFinite)||p<=0||m<=0||![`stump`,`felled`,`log`,`snag`].includes(h))continue;let g=h===`felled`||h===`log`,_=(Number.isFinite(i(`heading`))?i(`heading`):0)*Math.PI/180;c.setFromUnitVectors(new o(0,1,0),g?new o(Math.sin(_),0,-Math.cos(_)):new o(0,1,0)),l.set(a,f+(g?m*.5:0),-d),u.set(m,p,m);let v=`${Math.floor(a/250)},${Math.floor(d/250)}`,y=s.get(v)??[];if(y.push(new Xe().compose(l,c,u)),s.set(v,y),h===`felled`)for(let e of[.55,.7,.85])for(let t of[-1,1]){let n=new o(Math.sin(_+t*.65),.1,-Math.cos(_+t*.65)).normalize();c.setFromUnitVectors(new o(0,1,0),n),l.set(a+Math.sin(_)*p*e,f+m*.5,-d-Math.cos(_)*p*e),y.push(new Xe().compose(l,c,u.set(m*.2,p*.13,m*.2)))}}for(let e of s.values()){let t=new P(i,a,e.length);e.forEach((e,n)=>t.setMatrixAt(n,e)),t.computeBoundingBox(),t.computeBoundingSphere(),t.layers.enable(1),t.castShadow=t.receiveShadow=!0,r.add(t)}return r}var Vt=Object.freeze({resolutionScale:1,maxFps:0,maxInFlight:2,dissolveMode:`pixels`,dissolvePixels:4,dissolveReferenceHeight:1080,frustumCulling:!0});function Ht(e,t=Vt){let n={...t};if(!e||typeof e!=`object`||Array.isArray(e))return n;let r=e,i=(e,t,i,a=!1)=>{let o=r[e];typeof o==`number`&&Number.isFinite(o)&&Object.assign(n,{[e]:a?Math.round(Math.min(i,Math.max(t,o))):Math.min(i,Math.max(t,o))})};return i(`resolutionScale`,.5,1),i(`maxInFlight`,1,3,!0),i(`dissolvePixels`,.5,16),i(`dissolveReferenceHeight`,240,4320,!0),r.maxFps===0?n.maxFps=0:i(`maxFps`,15,120,!0),(r.dissolveMode===`pixels`||r.dissolveMode===`relative`)&&(n.dissolveMode=r.dissolveMode),typeof r.frustumCulling==`boolean`&&(n.frustumCulling=r.frustumCulling),n}function Ut(e){let t={};for(let[n,r]of[[`renderScale`,`resolutionScale`],[`maxfps`,`maxFps`],[`gpuqueue`,`maxInFlight`],[`cutoffpx`,`dissolvePixels`],[`referenceheight`,`dissolveReferenceHeight`]])e.has(n)&&(t[r]=e.get(n)?.trim()?Number(e.get(n)):NaN);return e.has(`dissolve`)&&(t.dissolveMode=e.get(`dissolve`)),(e.get(`culling`)===`0`||e.get(`culling`)===`1`)&&(t.frustumCulling=e.get(`culling`)===`1`),Ht(t)}function Wt(e,t,n=e.dissolvePixels){return n*(e.dissolveMode===`relative`?t/e.dissolveReferenceHeight:1)}function Gt(e,t,n,r,i=90){return Math.max(0,Math.min(e,Math.max(0,Math.min(t-n,r)-i)/1.2))}var Kt=class extends tt{frustumCulling=!0;all=new n;_cull(e,t){this.all.projectionMatrix.makeScale(1e-10,1e-10,1e-10),super._cull(e,this.frustumCulling?t:this.all)}},qt=new URLSearchParams(location.search),Jt=qt.get(`bake`)===`plain`,Yt=qt.get(`bakememory`)===`keep`;function Xt(e,t,n){if(Jt)return n();let r={target:e.getRenderTarget(),colour:e.getClearColor(new w),alpha:e.getClearAlpha()};e.setClearColor(0,0);for(let n of t)e.setRenderTarget(n),e.clear();e.setRenderTarget(r.target),e.setClearColor(r.colour,r.alpha);let i=t.filter(e=>e.texture.generateMipmaps);for(let e of i)e.texture.generateMipmaps=!1;let a=e,o=e.render.bind(e),s=!1;a.clearDepth=()=>{s=!0},a.render=(t,n)=>{if(!s)return o(t,n);s=!1;let r=[e.autoClear,e.autoClearColor,e.autoClearDepth,e.autoClearStencil];e.autoClear=!0,e.autoClearColor=!1,e.autoClearDepth=!0,e.autoClearStencil=!1;try{return o(t,n)}finally{[e.autoClear,e.autoClearColor,e.autoClearDepth,e.autoClearStencil]=r}};try{n()}finally{delete a.clearDepth,delete a.render;let t=e.backend;for(let e of i)e.texture.generateMipmaps=!0,t.generateMipmaps(e.texture)}}var Zt={rgba16float:8,rgba8unorm:4,"rgba8unorm-srgb":4,depth24plus:4,"depth24plus-stencil8":4,depth32float:4,depth16unorm:2};function Qt(...e){if(!Yt)for(let t of e)t.depthTexture||=new vt(t.width,t.height)}function $t(e,t){if(Yt)return 0;let n=e.backend,r=e=>e.width*e.height*e.depthOrArrayLayers*e.sampleCount*(Zt[e.format]??4),i=0;for(let e of t){for(let t of e.textures){let e=n.get(t);e.msaaTexture&&(i+=r(e.msaaTexture),e.msaaTexture.destroy(),delete e.msaaTexture)}let t=e.depthTexture;if(t){let e=n.get(t).texture;e&&(i+=r(e)),t.dispose()}}return i}var en=class{inFlight=0;latencyMs=0;completed=0;skippedQueue=0;skippedFps=0;failures=0;last=-1/0;pending=new Set;allow(e,t,n){return this.inFlight>=n?(this.skippedQueue++,!1):t>0&&e-this.last+.01<1e3/t?(this.skippedFps++,!1):(this.last=e,!0)}submitted(e,t,n=()=>performance.now(),r){this.inFlight++;let i=!1,a,o=e.then(()=>{this.completed++},e=>{this.failures++,i=!0,a=e}).finally(()=>{let e=Math.max(0,n()-t);this.latencyMs=this.latencyMs?this.latencyMs*.8+e*.2:e,this.inFlight--,this.pending.delete(o),i&&r?.(a)});this.pending.add(o)}async drain(){await Promise.all(this.pending)}stats(){return{inFlight:this.inFlight,completionLatencyMs:this.latencyMs,completed:this.completed,skippedQueue:this.skippedQueue,skippedFps:this.skippedFps,failures:this.failures}}},Q=.08,tn=1.2,nn=(tn/Q)**(1/10),rn=Array.from({length:17},(e,t)=>t===10?tn:t>10?tn*nn**(t-10):Q*nn**t);function an(e){if(!(e>0))return 0;let t=Math.round(Math.log(e/Q)/Math.log(nn));return Math.min(16,Math.max(0,t))}var on=e=>rn[e],sn=(e,t)=>e+t*17;function cn(e){let t=e.map(an);return{binOf:t,bins:[...new Set(t)].sort((e,t)=>e-t)}}function ln(e){if(!e.length)return{mean:0,p90:0};let t=Float64Array.from(e).sort(),n=0;for(let e=0;e<t.length;e++)n+=t[e];return{mean:n/t.length,p90:t[Math.floor(t.length*.9)]??0}}function un(e){let t=e.length,n=0;for(let r=0;r<t;r++)e[r]>=n&&(n=e[r]+1);let r=new Uint32Array(n+1);for(let n=0;n<t;n++)r[e[n]+1]++;for(let e=0;e<n;e++)r[e+1]+=r[e];let i=new Uint32Array(t);for(let n=0;n<t;n++)i[r[e[n]]++]=n;return i}function dn(e,t,n=.1){let r=Math.round(e/n)|0,i=Math.round(t/n)|0,a=2166136261^Math.imul(r,2654435761);return a=Math.imul(a^a>>>16,2246822507),a^=Math.imul(i,3266489909),a=Math.imul(a^a>>>13,668265263),(a^a>>>16)>>>0}function fn(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var pn=new Float64Array(1),mn=new Uint32Array(pn.buffer),hn={Null:1,Undefined:2,True:3,False:4,Number:5,Numbers:6,String:7,Array:8,Object:9,Typed:10,Other:11};function gn(e){let t=2654435769,n=2246822507,r=3266489909,i=668265263,a=(e,a)=>{t=Math.imul(t^e,2654435761),t^=t>>>15,n=Math.imul(n^a,2246822519),n^=n>>>13,r=Math.imul(r^e,3266489917),r^=r>>>16,i=Math.imul(i^a,668265263),i^=i>>>14},o=e=>{a(hn.String,e.length);for(let t=0;t+1<e.length;t+=2)a(e.charCodeAt(t),e.charCodeAt(t+1));e.length&1&&a(e.charCodeAt(e.length-1),1540483477)},s=e=>{a(hn.Typed,e.byteLength),o(Object.prototype.toString.call(e));let s=e.byteLength>>>2,c=e.byteOffset%4==0?new Uint32Array(e.buffer,e.byteOffset,s):new Uint32Array(new Uint8Array(e.buffer,e.byteOffset,s*4).slice().buffer),l=t,u=n,d=r,f=i,p=0;for(;p+1<s;p+=2){let e=c[p],t=c[p+1];l=Math.imul(l^e,2654435761),l^=l>>>15,u=Math.imul(u^t,2246822519),u^=u>>>13,d=Math.imul(d^e,3266489917),d^=d>>>16,f=Math.imul(f^t,668265263),f^=f>>>14}t=l,n=u,r=d,i=f,p<s&&a(c[p],1540483477);let m=new Uint8Array(e.buffer,e.byteOffset+s*4,e.byteLength-s*4);for(let e of m)a(e,374761393)},c=e=>{if(typeof e==`number`)a(hn.Number,0),pn[0]=e,a(mn[0],mn[1]);else if(e===null)a(hn.Null,0);else if(e===void 0)a(hn.Undefined,0);else if(typeof e==`string`)o(e);else if(typeof e==`boolean`)a(e?hn.True:hn.False,0);else if(Array.isArray(e)){let t=e.length;a(hn.Array,t);for(let n=0;n<t;){if(typeof e[n]!=`number`){c(e[n++]);continue}let r=n+1;for(;r<t&&typeof e[r]==`number`;)r++;for(a(hn.Numbers,r-n);n<r;n++)pn[0]=e[n],a(mn[0],mn[1])}}else if(ArrayBuffer.isView(e))s(e);else if(e instanceof ArrayBuffer)s(new Uint8Array(e));else if(typeof e==`object`){let t=Object.keys(e);a(hn.Object,t.length);for(let n of t)o(n),c(e[n])}else a(hn.Other,0),o(String(e))};c(e);let l=e=>(e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^e>>>16);t=l(t),n=l(n^t),r=l(r^n),i=l(i^r),t=l(t^i);let u=e=>(e>>>0).toString(16).padStart(8,`0`);return u(t)+u(n)+u(r)+u(i)}function _n(e){let t=e.liveTreeTiles,n=t&&typeof t==`object`?{...t,generation:void 0}:t;return gn({...e,createdAt:void 0,environment:void 0,...t===void 0?{}:{liveTreeTiles:n}})}var vn=419430400;function yn(e,t){try{let n=JSON.parse(e).packages?.[`node_modules/${t}`];return!n||typeof n.version!=`string`||!n.version?null:typeof n.integrity==`string`&&n.integrity?`${n.version} ${n.integrity}`:n.version}catch{return null}}function bn(e){return!e.ezTree||!e.meshoptimizer||!e.engine?null:JSON.stringify({format:e.format??1,grow:e.grow??2,engine:e.engine,ezTree:e.ezTree,meshoptimizer:e.meshoptimizer})}function xn(e,t){let{look:n,seed:r,height:i,ratio:a,crownBase:o,leafMask:s}=t;return`${e}\n${JSON.stringify({look:n,seed:r,height:i,ratio:a,crownBase:o})}\n${s?gn([s.size,s.bits]):`no mask`}`}function Sn(e,t=``){let n=[];for(let r of Object.keys(e).sort()){let i=e[r],a=t?`${t}.${r}`:r;ArrayBuffer.isView(i)?n.push([a,i]):i&&typeof i==`object`&&n.push(...Sn(i,a))}return n}function Cn(e){return Sn(e).reduce((e,[,t])=>e+t.byteLength,0)}function wn(e){let t=(e,n)=>{let r={};for(let i of Object.keys(e).sort()){if(i===`ms`||n&&i===`id`)continue;let a=e[i];r[i]=a&&typeof a==`object`&&!ArrayBuffer.isView(a)&&!Array.isArray(a)?t(a,!1):a}return r};return gn(t(e,!0))}function Tn(e,t,n,r=vn,i=new Set){let a=e.filter(e=>e.namespace!==t).map(e=>e.key),o=e.filter(e=>e.namespace===t).sort((e,t)=>e.at-t.at||(e.key<t.key?-1:1)),s=o.reduce((e,t)=>e+t.bytes,0)+n;for(let e of o){if(s<=r)break;i.has(e.key)||(a.push(e.key),s-=e.bytes)}return a}var En=`pgmaps-tree-cache`,Dn=`entries`,On=`trees`,kn=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error??Error(`IndexedDB request failed`))}),An=e=>new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=e.onabort=()=>n(e.error??Error(`IndexedDB transaction failed`))});function jn(){try{indexedDB.deleteDatabase(En)}catch{}}async function Mn(e,t=vn){let n,r=new Map;try{let e=indexedDB.open(En,1);e.onupgradeneeded=()=>{e.result.createObjectStore(Dn,{keyPath:`key`}),e.result.createObjectStore(On)},n=await kn(e);for(let e of await kn(n.transaction(Dn).objectStore(Dn).getAll()))r.set(e.key,e)}catch{return null}let i={hits:0,misses:0,writes:0,evicted:0},a=null,o=new Set,s=e=>{a=e instanceof Error?e.message:String(e)},c=async e=>{if(!e.length)return;let t=n.transaction([Dn,On],`readwrite`,{durability:`relaxed`});for(let n of e)t.objectStore(Dn).delete(n),t.objectStore(On).delete(n);await An(t);for(let t of e)r.delete(t);i.evicted+=e.length};try{await c(Tn([...r.values()],e,0,t))}catch(e){return s(e),null}let l=Promise.resolve();return{entry:e=>a?void 0:r.get(e),async read(e){let t=r.get(e);if(a||!t)return null;try{o.add(e);let r=await kn(n.transaction(On).objectStore(On).get(e));if(!r)return i.misses++,null;i.hits++,t.at=Date.now();try{n.transaction(Dn,`readwrite`,{durability:`relaxed`}).objectStore(Dn).put(t)}catch{}return r}catch(e){return s(e),null}},write(u,d){if(a)return Promise.resolve(!1);let f=l.then(async()=>{if(a)return!1;try{let a={key:u,namespace:e,bytes:Cn(d),at:Date.now(),digest:wn(d)};o.add(u),await c(Tn([...r.values()].filter(e=>e.key!==u),e,a.bytes,t,o));let s=a.bytes;for(let e of r.values())e.key!==u&&(s+=e.bytes);if(s>t)return!1;let l=n.transaction([Dn,On],`readwrite`,{durability:`relaxed`});return l.objectStore(Dn).put(a),l.objectStore(On).put(d,u),await An(l),r.set(u,a),i.writes++,!0}catch(e){return s(e),!1}});return l=f,f},async clear(){try{let e=n.transaction([Dn,On],`readwrite`,{durability:`relaxed`});return e.objectStore(Dn).clear(),e.objectStore(On).clear(),await An(e),r.clear(),!0}catch(e){return s(e),!1}},stats:()=>{let n=[...r.values()].filter(t=>t.namespace===e);return{entries:n.length,bytes:n.reduce((e,t)=>e+t.bytes,0),capBytes:t,otherNamespaces:r.size-n.length,...i,failed:a}}}}var Nn=`{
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
`,Pn=`../textures/`,Fn=1024,In=new Map,Ln=(e,t)=>{let n=In.get(e);return n||In.set(e,n=xt(e,Fn,t)),n},Rn=e=>Ln(`${Pn}${e}_color_1k.jpg`,!1),zn=e=>Ln(`${Pn}${e}_color.png`,!0);function Bn(e,[t,n,r]){let i=new Uint8ClampedArray(e.px);for(let e=0;e<i.length;e+=4)i[e]*=t,i[e+1]*=n,i[e+2]*=r;return{px:i,alphaScales:e.alphaScales,mask:e.mask}}var Vn=Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-1)),Hn=0,Un=[];async function Wn(e){Hn>=Vn?await new Promise(e=>Un.push(e)):Hn++;try{return await e()}finally{let e=Un.shift();e?e():Hn--}}var Gn=3e4,Kn=[],qn,Jn={spawned:0,jobs:0};function Yn(e,t){return Wn(()=>new Promise((n,r)=>{let i=Kn.pop();i||(i=new Worker(new URL(new URL(`tree-worker-Zal_EyDl.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),Jn.spawned++),Jn.jobs++;let a=i;a.onmessage=e=>{a.onmessage=a.onerror=null,Kn.push(a),clearTimeout(qn),qn=setTimeout(()=>Kn.splice(0).forEach(e=>e.terminate()),Gn),n(e.data)},a.onerror=e=>(a.terminate(),r(Error(`tree worker: ${e.message}`))),a.postMessage({...e,id:t})}))}var Xn=new URLSearchParams(location.search).get(`treecache`)!==`0`;Xn||jn();var Zn=null,Qn=null,$n=()=>Qn??=(async()=>Xn?(Zn=bn({engine:`1.0.0+544cc6c`,ezTree:yn(Nn,`@dgreenheck/ez-tree`),meshoptimizer:yn(Nn,`meshoptimizer`)}),Zn?Mn(Zn):null):null)().catch(()=>null),er=new Map,tr=/\+[0-9a-f]{7,40}$/.test(`1.0.0+544cc6c`);async function nr(e,t){let n=await $n();if(!n||!Zn)return Yn(e,t);let r=xn(Zn,e),i=e=>(`error`in e||n.write(r,e),e),a=n.entry(r);if(!a)return i(await Yn(e,t));let o=e.look.conifer;tr&&!er.has(o)&&er.set(o,Promise.resolve(!0));let s=er.get(o);if(!s){let r=Yn(e,t);s=r.then(async e=>`error`in e?!1:wn(e)===a.digest||(console.warn(`pgmaps trees: a cached tree no longer matches its growth (bump GROW_VERSION in tree-cache-key.ts); the cache is emptied`),await n.clear(),!1),()=>!1),er.set(o,s);let c=await r;return await s?c:i(c)}if(await s){let e=await n.read(r);if(e)return e}return i(await Yn(e,t))}var rr=new Map;function ir(e,t){let n=JSON.stringify({...e,leafMask:null}),r=rr.get(n);return r||(r=nr(e,t),rr.set(n,r),r.then(e=>`error`in e&&rr.delete(n),()=>rr.delete(n))),r}Object.assign(globalThis,{pgmapsTrees:{stats:async()=>({cache:Xn,pool:{...Jn,idle:Kn.length},store:(await $n())?.stats()??null,namespace:Zn}),clear:async()=>(await $n())?.clear()??!1,replies:()=>Promise.all([...rr].map(async([e,t])=>[e,await t]))}});var ar=e=>{let t=Qe(e,`float`);return e=>t.element(B(e))};async function or(e,t,n=[]){let r=performance.now(),{fields:i,data:a,count:o}=e.trees,s=i.length,c=Object.fromEntries([`x`,`y`,`z`,`species`,`height`,`crownWidth`,`tone`].map(e=>[e,i.indexOf(e)]));if(c.x<0||c.y<0||c.z<0||c.species<0||c.height<0)throw Error(`The package's trees lack x, y, z, species or height.`);let l=new Map;for(let e=0;e<o;e++){let t=a[e*s+c.species];l.has(t)||l.set(t,[]),l.get(t).push(e)}for(let e of n)l.has(e.species)||l.set(e.species,[]);let u=[...l.keys()].sort((e,t)=>e-t),d=new Map,f=u.map(t=>e.trees.species[t]??`spruce`),p=[],m=new Int32Array(o),h=new Float64Array(o),g=[];for(let[t,r]of u.entries()){let i=f[t],o=Ft(i),u=e.species?.[i],_=l.get(r),v=_.map(e=>{let t=e*s,n=c.crownWidth>=0?a[t+c.crownWidth]:NaN;return Number.isFinite(n)&&n>0?n/Math.max(1,a[t+c.height]):u?.crownRatio??.25}),y=cn(v),{binOf:b}=y,x=n.filter(e=>e.species===r).map(e=>an(e.ratio)),S=[...new Set([...y.bins,...x])].sort((e,t)=>e-t),C=(await zn(o.leaf)).mask,w=new Map;for(let e of S)w.set(e,p.length),p.push({job:{look:o,seed:sn(o.seed,e),height:20,ratio:on(e),crownBase:u?.crownBase??null,leafMask:C},species:r,layer:t,bin:e});x.length&&d.set(r,[...new Set(x)].map(e=>w.get(e))),_.forEach((e,t)=>{m[e]=w.get(b[t]),h[e]=v[t]}),g.push(`${i}: ${_.length} stems, crown/height rungs ${S.map(e=>`${e}:${on(e).toFixed(2)}`).join(` / `)}`)}let _=await Promise.all(p.map(({job:e},t)=>ir(e,t))),v=_.map((e,t)=>{if(`error`in e)throw Error(`growing ${f[p[t].layer]}: ${e.error}`);let{src:n,radius:r,height:i}=e;return{...e,id:t,name:`${f[p[t].layer]}-${t}`,radius:r,height:i,src:n}});_.forEach((e,t)=>{`error`in e||g.push(`  type ${t}: rung ${p[t].bin} ratio ${p[t].job.ratio.toFixed(2)} grown ${e.grown.toFixed(2)} (x${e.squash.toFixed(2)} across), ${(e.idx.length/3).toLocaleString()} tris, ${Math.round(e.ms)} ms`)});let y=_.map((e,t)=>`error`in e?p[t].job.ratio:e.grown*e.squash),b=new Float64Array(o);for(let e=0;e<o;e++)b[e]=Math.abs(h[e]/y[m[e]]-1);let x=un(m),S=new Float32Array(o*4),C=new Float32Array(o*4);for(let e=0;e<o;e++){let t=x[e],n=t*s,r=e*4,i=Math.sin(a[n+c.x]*12.9898+a[n+c.y]*78.233)*43758.5453%1*Math.PI*2,o=c.tone>=0?a[n+c.tone]:.5;S[r]=a[n+c.x],S[r+1]=a[n+c.z],S[r+2]=-a[n+c.y],S[r+3]=a[n+c.height]/20,C[r]=Math.cos(i),C[r+1]=Math.sin(i),C[r+2]=m[t],C[r+3]=Number.isFinite(o)?o:.5}let w=await Dt(f.map(async e=>Bn(await Rn(Ft(e).bark),Ft(e).barkTint)),Fn),T=await Dt(f.map(async e=>Bn(await zn(Ft(e).leaf),Ft(e).leafTint)),Fn);w.colorSpace=T.colorSpace=Ae,T.wrapS=T.wrapT=Pe;let E=p.map(e=>e.layer),D={bark:w,leaf:T,barkLayerOf:ar(E),leafLayerOf:ar(E),alphaToCoverage:t>1,leafDither:t===1&&ot},O=null,k=()=>O??=ln(b);return{types:v,instances:{a:S,b:C},textures:D,barkLayers:E,leafLayers:E,residual:{get mean(){return k().mean},get p90(){return k().p90},lines:g},growMs:performance.now()-r,extraTypes:d}}var sr=[.35,.6,.85],cr=1e3,lr=.35;function ur(e){let t=t=>e.indexOf(t);return{x:t(`x`),y:t(`y`),z:t(`z`),species:t(`species`),height:t(`height`),crownWidth:t(`crownWidth`),tone:t(`tone`),stride:e.length}}function dr(e,t,n=()=>void 0){let r=ur(e.fields),i=e.fields.indexOf(`source`),a=e.fields.indexOf(`expansion`);if(i>=0&&e.data[t*r.stride+i]===2||a>=0&&e.data[t*r.stride+a]===1||r.crownWidth<0||r.height<0)return!1;let o=t*r.stride,s=e.data[o+r.crownWidth],c=e.data[o+r.height];if(!(s>0&&c>0))return!1;let l=n(e.species[e.data[o+r.species]]??``)??.2;return s/c>Math.max(1,4*l)}function fr(e,t={}){let n=t.cell??30,r=ur(e.fields);if(r.x<0||r.y<0||r.height<0||r.species<0)return null;let i=t.extent?.west??1/0,a=t.extent?.south??1/0,o=t.extent?.east??-1/0,s=t.extent?.north??-1/0,c=!!t.extent,l=new Uint8Array(e.count),[u,d]=t.eye??[0,0],f=0,p=new Float64Array(e.species.length),m=[];for(let n=0;n<e.count;n++){let h=n*r.stride,g=e.data[h+r.species];if(g>=0&&g<p.length&&!t.notCommon?.(e.species[g]??``)&&p[g]++,m.push(e.data[h+r.height]),!dr(e,n,t.speciesRatio)){f=Math.max(f,Math.hypot(e.data[h+r.x]-u,e.data[h+r.y]-d));continue}if(l[n]=1,c=!0,t.extent)continue;let _=e.data[h+r.crownWidth]/2;i=Math.min(i,e.data[h+r.x]-_),o=Math.max(o,e.data[h+r.x]+_),a=Math.min(a,e.data[h+r.y]-_),s=Math.max(s,e.data[h+r.y]+_)}if(!c)return null;i=Math.floor(i/n)*n,a=Math.floor(a/n)*n;let h=Math.max(1,Math.ceil((o-i)/n)),g=Math.max(1,Math.ceil((s-a)/n)),_=h*g,v=e.species.length,y=new Float64Array(_),b=new Float64Array(_),x=new Float64Array(_),S=new Float32Array(_*v),C=new Uint8Array(_),w=new Uint8Array(_);for(let t=0;t<e.count;t++){let o=t*r.stride,s=e.data[o+r.x],c=e.data[o+r.y],u=e.data[o+r.height],d=(r.crownWidth>=0&&e.data[o+r.crownWidth]>0?e.data[o+r.crownWidth]:u*.2)/2,f=e.data[o+r.species],p=Math.floor((s-d-i)/n),m=Math.floor((s+d-i)/n),_=Math.floor((c-d-a)/n),T=Math.floor((c+d-a)/n),E=Math.PI*d*d;for(let e=Math.max(0,_);e<=Math.min(g-1,T);e++)for(let r=Math.max(0,p);r<=Math.min(h-1,m);r++){let o=p===m&&_===T?1:pr(s,c,d,i+r*n,a+e*n,n);if(o<=0)continue;let g=e*h+r,D=E*o;y[g]+=u*D,b[g]+=D,x[g]+=D,f>=0&&f<v&&(S[g*v+f]+=D),w[g]=1,l[t]&&(C[g]=1)}}let T=new Float32Array(_),E=new Float32Array(_);for(let e=0;e<_;e++){T[e]=b[e]>0?y[e]/b[e]:NaN,E[e]=Math.min(1,x[e]/(n*n));let t=0;for(let n=0;n<v;n++)t+=S[e*v+n];if(t>0)for(let n=0;n<v;n++)S[e*v+n]/=t}let D=0;p.forEach((e,t)=>e>p[D]&&(D=t)),m.sort((e,t)=>e-t);let O=m.length?m[Math.floor(m.length/2)]:22;return{west:i,south:a,cell:n,columns:h,rows:g,height:T,crownShare:E,shares:S,aggregate:C,touched:w,species:e.species,realReach:f,commonSpecies:D,medianHeight:O}}function pr(e,t,n,r,i,a){let o=0,s=0;for(let c=0;c<4;c++)for(let l=0;l<4;l++){let u=e-n+(c+.5)/4*2*n,d=t-n+(l+.5)/4*2*n;(u-e)**2+(d-t)**2>n*n||(s++,u>=r&&u<r+a&&d>=i&&d<i+a&&o++)}return s?o/s:0}function mr(e,t,n=0){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435761);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}function hr(e){if(!Array.isArray(e)||e.length!==2||!e.every(e=>typeof e==`number`&&Number.isFinite(e)))return null;let[t,n]=e,r=n-t;if(r<0&&(r+=360),!(r+16<360))return null;let i=((t-8)%360+360)%360;return[i,i+r+16]}function gr(e,[t,n]){return((e-t)%360+360)%360<=n-t+1e-9}function _r(e,t,n,r={}){let i=[[],[],[]],a=e.species.length,[o,s]=r.eye??[0,0],c=r.maxReach??1/0;for(let l=0;l<e.rows;l++)for(let u=0;u<e.columns;u++){let d=l*e.columns+u,f=e.west+(u+.5+(mr(u,l,1)-.5)*.4)*e.cell,p=e.south+(l+.5+(mr(u,l,2)-.5)*.4)*e.cell,m=Math.hypot(f-o,p-s);if(m>c||r.bearings&&m>500&&!gr(Math.atan2(f-o,p-s)*180/Math.PI,r.bearings))continue;let h=!e.touched[d]&&m>e.realReach+e.cell;if(!r.fill&&!e.aggregate[d]&&!h)continue;let g=(n(f,p)??(e.touched[d]?e.crownShare[d]:0))*(r.keepAt?.(f,p)??1);if(!(g>=.08))continue;let _=e.commonSpecies,v=0;for(let t=0;t<a;t++)e.shares[d*a+t]>v&&(v=e.shares[d*a+t],_=t);let y=r.standAt?.(f,p),b=Number.isFinite(e.height[d])?e.height[d]:e.medianHeight;if(y){b=y.heightMeters;let t=y.species.filter(t=>t.share>0&&e.species.includes(t.species)),n=t.reduce((e,t)=>e+t.share,0),r=mr(u,l,7)*n;for(let n of t)if(r-=n.share,r<=0){_=e.species.indexOf(n.species),b=n.heightMeters??b;break}}let x=t(f,p),S=e.cell/4,C=(t(f+S,p)-t(f-S,p))/(2*S),w=(t(f,p+S)-t(f,p-S))/(2*S);Number.isFinite(x)&&(i[0].push(f,p,x,b),i[1].push(Number.isFinite(C)?C:0,Number.isFinite(w)?w:0,Math.min(1,g),_),i[2].push(mr(u,l,3),0,0,0))}return{count:i[0].length/4,a:Float32Array.from(i[0]),b:Float32Array.from(i[1]),c:Float32Array.from(i[2])}}function vr(e,t){let n=Math.min(.97,Math.max(0,e)),r=Math.PI*t*t/4;return Math.max(0,Math.min(cr,-Math.log(1-n)/r*1e4))}var yr=(e,t,n)=>n*t/Math.max(1e-6,e),br=(e,t)=>e/2/Math.tan(t*Math.PI/360),xr={pine:[.06,.085,.04],spruce:[.04,.065,.045],fir:[.035,.058,.042],douglasFir:[.05,.072,.045],aspen:[.075,.11,.05],birch:[.08,.11,.055],hemlock:[.033,.058,.039],blackSpruce:[.031,.053,.041],cottonwood:[.075,.115,.055]},Sr={via:{chroma:.3,tint:[1,1,.98]},photo:{chroma:.22,tint:[.95,1,1.1]}};function Cr(e){let t=e.filter(e=>!!e);return(e,n)=>{for(let r of t){let t=(e-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(t<0||i<0||t>r.columns-1||i>r.rows-1)continue;let a=Math.min(r.columns-2,Math.floor(t)),o=Math.min(r.rows-2,Math.floor(i)),s=t-a,c=i-o,l=0,u=0;for(let[e,t,n]of[[0,0,(1-s)*(1-c)],[1,0,s*(1-c)],[0,1,(1-s)*c],[1,1,s*c]]){let i=(o+t)*r.columns+a+e;!r.known[i]||n<=0||(l+=r.closure[i]*n,u+=n)}if(u>1e-6)return l/u}return null}}function wr(e,t,n,r,i={}){let a=Math.max(i.cell??120,Math.max(e.east-e.west,e.north-e.south)/(i.maxSide??1024)),o=Math.max(2,Math.ceil((e.east-e.west)/a)),s=Math.max(2,Math.ceil((e.north-e.south)/a)),c=new Float32Array(o*s*4),l=new Float32Array(o*s*4),u=i.medianHeight??n?.medianHeight??22,d=i.commonSpecies??n?.commonSpecies??0,f=n?.species.length??0,p=Array.from({length:Math.max(f,d+1)},(e,t)=>r(t));for(let r=0;r<s;r++)for(let s=0;s<o;s++){let m=r*o+s,h=e.west+(s+.5)*a,g=e.south+(r+.5)*a,_=t(h,g),v=u,y=p[d];if(n){let e=Math.floor((h-n.west)/n.cell),t=Math.floor((g-n.south)/n.cell);if(e>=0&&t>=0&&e<n.columns&&t<n.rows){let r=t*n.columns+e;if(n.touched[r]){Number.isFinite(n.height[r])&&(v=n.height[r]);let e=[0,0,0];for(let t=0;t<f;t++){let i=n.shares[r*f+t];if(i>0)for(let n=0;n<3;n++)e[n]+=p[t][n]*i}e[0]+e[1]+e[2]>0&&(y=e)}}}let b=i.standAt?.(h,g);if(b){v=b.heightMeters;let e=[0,0,0],t=0;for(let r of b.species){let i=n?.species.indexOf(r.species)??-1;if(!(i<0||!(r.share>0))){t+=r.share;for(let t=0;t<3;t++)e[t]+=p[i][t]*r.share}}t>0&&(y=e.map(e=>e/t))}c.set([(_??i.unknownClosure??.55)*(i.keepAt?.(h,g)??1),v,_===null?0:1,1],m*4),l.set([y[0],y[1],y[2],1],m*4)}return{west:e.west,south:e.south,cell:a,columns:o,rows:s,stand:c,colour:l}}function Tr(e,t,n,r,i){let a=e.geometry,s=new Map;for(let e=0;e<t.count;e++){let n=`${Math.floor(t.a[e*4]/1e3)},${Math.floor(t.a[e*4+1]/1e3)}`,r=s.get(n)??[];r.push(e),s.set(n,r)}let c=[];for(let l of s.values()){let s=new fe;s.setIndex(a.index),s.setAttribute(`position`,a.attributes.position);for(let e of[`pA`,`pB`,`pC`,`pClass`]){let t=a.getAttribute(e),n=new Float32Array(l.length*4);l.forEach((e,r)=>{for(let i=0;i<4;i++)n[r*4+i]=t.array[e*4+i]});let r=new L(n,4);s.setAttribute(e,r),e===`pClass`&&c.push({target:r,indices:l})}s.instanceCount=l.length;let d=new u;for(let e of l){let a=e*4,s=t.a[a],c=t.a[a+2],l=-t.a[a+1],u=t.a[a+3],f=Math.hypot(t.b[a],t.b[a+1]),p=i*2+n*u/r+i*f;d.expandByPoint(new o(s-p,c-p,l-p)),d.expandByPoint(new o(s+p,c+p,l+p))}s.boundingBox=d,s.boundingSphere=d.getBoundingSphere(new _t);let f=new Ne(s,e.material);f.name=`stand-patch-chunk`,f.receiveShadow=!0,e.add(f)}return a.instanceCount=0,{chunks:s.size,syncClasses(){let e=a.getAttribute(`pClass`);for(let{target:t,indices:n}of c)n.forEach((n,r)=>{for(let i=0;i<4;i++)t.array[r*4+i]=e.array[n*4+i]}),t.needsUpdate=!0}}}var Er=[0,5,11,20,35],Dr=384,Or=256,kr=3,Ar=4,jr=Math.PI/180,Mr=Number(new URLSearchParams(location.search).get(`patchcut`)??.42),Nr=Number(new URLSearchParams(location.search).get(`patchacross`)??.35),Pr=Number(new URLSearchParams(location.search).get(`patchupdown`)??1.4),Fr=e=>{let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};async function Ir(e,t,n,r,i){let a=Math.max(1,r.length)*sr.length,o=a*Er.length,s=Math.max(1,Math.min(o,Math.floor(8192/Dr))),l=Math.ceil(o/s),u=()=>new qe(s*Dr,l*Or,{type:mt,generateMipmaps:!0,minFilter:Y,magFilter:V,depthBuffer:!0}),d=u(),f=u();Qt(d,f);let m=Er.map(e=>kr+30*Math.sin(e*jr)+22*1.35*Math.cos(e*jr)+2),h=Array.from({length:i},()=>0);r.forEach((e,t)=>h[e.species]=t);let g=t.views,_=Le(g),v=(e,n)=>{let r=n*g+t.viewBase.array[e],i=Math.floor(r/_.cols);return{u0:(r-i*_.cols)/_.cols,v0:i/_.rows,du:1/_.cols,dv:1/_.rows}},y=new st,x=new st,S=Ue(`uv`,`vec2`),T=Ue(`shade`,`vec2`),E=e=>p(()=>{let n=G(t.texture,S);return b(n.a.lessThan(.5),()=>oe()),e})();{let e=G(t.texture,S),n=W(z(.86),z(1),F(.05,.9,T.y));y.colorNode=E(Re(et(e.rgb.div(c(e.a,.001)).mul(T.x).mul(n).mul(Ar),0,1),1));let r=G(t.normals,S);x.colorNode=E(Re(C(r.xyz.add(q(0,0,1e-4))).mul(.5).add(.5),1))}let D={target:e.getRenderTarget(),clear:e.getClearColor(new w),alpha:e.getClearAlpha(),auto:e.autoClear,tone:e.toneMapping};e.toneMapping=0,e.setClearColor(0,0);for(let t of[d,f])e.setRenderTarget(t),e.clear();e.autoClear=!1;let O=new De;Xt(e,[d,f],()=>r.forEach((r,i)=>{sr.forEach((a,o)=>{let c=vr(a,r.crownWidth),l=Math.max(1,Math.round(c*30*30/1e4)),u=Math.ceil(Math.sqrt(l)),p=30/u,h=Fr(1e3+r.species*31+o*7),g=[],_=Array.from({length:u*u},(e,t)=>t).sort(()=>h()-.5).slice(0,l);for(let e of _){let t=(e%u+.15+.7*h())*p,i=(Math.floor(e/u)+.15+.7*h())*p,a=r.types[Math.floor(h()*r.types.length)]??0,o=22*(.72+.5*h());g.push({x:t,d:i,s:o/n[a].height,type:a,tint:.62+.7*h()})}Er.forEach((n,r)=>{let a=Math.cos(n*jr),c=Math.sin(n*jr),l=+(n>=15),u=[],p=[],h=[],_=[];for(let e of g){let n=t.frames[e.type],r=n.w*e.s,i=n.h*e.s,o=i/2*a+e.d*c;for(let t of[0,-30,30]){let n=e.x+t;if(n+r/2<0||n-r/2>30)continue;let{u0:a,v0:s,du:c,dv:d}=v(e.type,l),f=u.length/3,m=-e.d;for(let[t,l]of[[0,0],[1,0],[1,1],[0,1]])u.push(n+(t-.5)*r,o+(l-.5)*i,m),p.push(a+t*c,s+(1-l)*d),h.push(e.tint,l*.9+e.d/30*.1);_.push(f,f+1,f+2,f,f+2,f+3)}}let b=new Fe;b.setAttribute(`position`,new ie(u,3)),b.setAttribute(`uv`,new ie(p,2)),b.setAttribute(`shade`,new ie(h,2)),b.setIndex(_);let S=new We(0,30,m[r]-kr,-3,-1,40);S.position.set(0,0,1),S.updateMatrixWorld();let C=(i*sr.length+o)*Er.length+r,w=C%s,T=Math.floor(C/s);for(let[t,n]of[[d,y],[f,x]]){let r=new Ne(b,n);r.frustumCulled=!1,O.add(r),e.setRenderTarget(t),t.viewport.set(w*Dr,T*Or,Dr,Or),t.scissor.set(w*Dr,T*Or,Dr,Or),t.scissorTest=!0,e.clearDepth(),e.render(O,S),O.remove(r)}b.dispose()})})}));for(let e of[d,f])e.scissorTest=!1,e.viewport.set(0,0,s*Dr,l*Or);e.autoClear=D.auto,e.toneMapping=D.tone,e.setRenderTarget(D.target),e.setClearColor(D.clear,D.alpha),y.dispose(),x.dispose(),$t(e,[d,f]);let k=Array.from({length:i},()=>null);try{let t=await e.readRenderTargetPixelsAsync(d,0,0,s*Dr,l*Or),n=s*Dr*4;r.forEach((e,r)=>{let i=(r*sr.length+1)*Er.length+1,a=i%s,o=Math.floor(i/s),c=0,l=0,u=0,d=0;for(let e=o*Or;e<(o+1)*Or;e++)for(let r=a*Dr;r<(a+1)*Dr;r++){let i=e*n+r*4;t[i+3]<128||(c+=t[i],l+=t[i+1],u+=t[i+2],d++)}d&&(k[e.species]=[c/d/255/Ar,l/d/255/Ar,u/d/255/Ar])})}catch{}return{albedo:d,normals:f,cols:s,rows:l,frameH:m,slotOf:h,variants:a,meanAlbedo:k,dispose:()=>(d.dispose(),f.dispose())}}var Lr=()=>({chroma:K(.4),tint:K(new o(1,1,1))});function Rr(e,t=Lr()){return{cutoff:K(4e3),band:K(.2),chroma:t.chroma,tint:t.tint,flat:K(0),canopySkylight:K(0),gapEye:K(new dt),wedge:K(new dt),hide:K(new dt(0,0,0,0)),hideSpan:K(new ne(0,360)),snow:e}}var zr=(e,t)=>{let n=Be(e,q(.2126,.7152,.0722));return W(q(n,n,n),e,t.chroma).mul(t.tint)},Br=(e,t)=>F(t.cutoff,t.cutoff.mul(t.band.add(1)),e),Vr=e=>R(e.flat.greaterThan(.5),z(.5),ft()),Hr=(e,t,n)=>{let r=e.sub(n.hide.x),i=t.sub(n.hide.y),a=N(r,i).div(jr),o=be(a.sub(n.hideSpan.x).div(360)).mul(360);return n.hide.z.greaterThan(0).and(r.mul(r).add(i.mul(i)).lessThan(n.hide.z.mul(n.hide.z))).and(o.lessThanEqual(n.hideSpan.y))};function Ur(e,t,n,r){let i=new fe;i.setAttribute(`position`,new ie([0,0,0,1,0,0,1,1,0,0,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute(`pA`,new L(e.a,4)),i.setAttribute(`pB`,new L(e.b,4)),i.setAttribute(`pC`,new L(e.c,4));let a=new L(new Float32Array(e.count*4),4);i.setAttribute(`pClass`,a),i.instanceCount=e.count;let o=Ue(`pA`,`vec4`),s=Ue(`pB`,`vec4`),l=Ue(`pC`,`vec4`),u=Ue(`pClass`,`vec4`),d=Qe(t.frameH,`float`),f=Qe(t.slotOf.length?t.slotOf:[0],`float`),m=Er.length,h=sr.length,g=X(z(0),`vPatchU`),_=X(z(0),`vPatchV`),y=X(Re(0),`vPatchInfo`).setInterpolation(`flat`),b=X(Re(0),`vPatchSeed`).setInterpolation(`flat`),S=X(q(0),`vPatchRight`).setInterpolation(`flat`),w=X(q(0),`vPatchUp`).setInterpolation(`flat`),T=X(q(0),`vPatchClass`).setInterpolation(`flat`),E=new gt({side:2,alphaTest:.5});E.positionNode=p(()=>{let e=yt.xy,t=q(o.x,o.z,o.y.negate()).sub(Ze),r=C(H(t.x,t.z).add(H(1e-4,0))),i=r.mul(-15),a=o.z.add(s.x.mul(i.x)).add(s.y.mul(i.y.negate())),p=q(o.x.add(i.x),a,o.y.negate().add(i.y)),h=C(p.sub(Ze)),x=C(Ie(h,q(0,1,0))),E=Ie(x,h),D=C(q(s.x.negate(),1,s.y)),O=de(et(Be(h.negate(),D),0,1)).div(jr),k=o.w.div(22),A=et(lt(Gr(O)),0,m-2),j=c(d.element(B(A)),d.element(B(A.add(1)))).mul(k),M=z(30).mul(v(r.x).add(v(r.y))),N=re(p.sub(Ze)).greaterThan(n.cutoff.mul(n.band.add(1)).add(30)),P=Hr(o.x,o.y,n).or(N);g.assign(e.x.sub(.5).mul(M).div(30)),_.assign(e.y.mul(j)),y.assign(Re(O,s.z,f.element(B(s.w)),k)),b.assign(Re(l.x,re(p.sub(Ze)),R(P,z(0),z(1)),0)),S.assign(x),w.assign(E),T.assign(u.xyz);let F=p.add(x.mul(e.x.sub(.5).mul(M))).add(E.mul(e.y.mul(j).sub(k.mul(kr))));return R(P,q(0,-1e6,0),F)})();let D=(e,n)=>{let r=lt(e.div(t.cols)),i=e.sub(r.mul(t.cols)),a=be(g.add(b.x.mul(7.31))),o=n.div(d.element(B(e.mod(m))).mul(y.w)),s=(e=>H(e.add(i).div(t.cols),z(1).sub(o).add(r).div(t.rows)))(a),c=H(g.dFdx().div(t.cols).mul(Nr),o.dFdx().negate().div(t.rows).mul(Pr)),l=H(g.dFdy().div(t.cols).mul(Nr),o.dFdy().negate().div(t.rows).mul(Pr)),u=o.greaterThanEqual(.01).and(o.lessThanEqual(.99)),f=G(t.albedo.texture,s).grad(c,l),p=G(t.normals.texture,s).grad(c,l);return{a:R(u,f,Re(0)),n:p}},O=(()=>{let e=R(n.flat.greaterThan(.5),z(.5),te(x.xy)),t=et(Gr(y.x),0,m-1),r=A(lt(t).add(R(be(t).greaterThan(e),z(1),z(0))),m-1),i=et(Kr(y.y),0,h-1),a=A(lt(i).add(R(be(i).greaterThan(be(e.mul(5.7))),z(1),z(0))),h-1),o=y.z.mul(h).add(a).mul(m).add(r);return D(o,_)})(),k=O.a.a,M=p(()=>{let e=Br(b.y,n),t=b.z.greaterThan(.5).and(Vr(n).greaterThanEqual(e)).and(Ye(ae.x,ae.z,n.gapEye,n.wedge).not()),r=n.detail?t.and(n.detail.covers(ae.x,ae.z.negate()).not()):t,i=R(n.flat.greaterThan(.5),z(.5),z(Mr));return R(r.and(k.greaterThan(i)),z(1),z(0))})(),N=O.a.rgb.div(c(k,.001)).div(Ar).mul(b.x.mul(.08).add(.96)),P=zr(W(N,q(.78,.81,.86).mul(Be(N,q(.3,.59,.11)).mul(2).add(.55)),n.snow.mul(.2)),n);E.colorNode=Re(R(n.flat.greaterThan(.5),q(0),P),M),j(E,R(n.flat.greaterThan(.5),T,P.mul(n.canopySkylight))),E.normalNode=p(()=>{let e=O.n.xyz.div(c(O.n.a,.001)).mul(2).sub(1),t=C(Ie(w,S)),n=C(S.mul(e.x).add(w.mul(e.y)).add(t.mul(e.z)));return C(_e.mul(Re(n,0)).xyz)})(),E.receivedShadowNode=r;let F=new Ne(i,E);F.frustumCulled=!1,F.receiveShadow=!0,F.name=`stand-patches`;let ee=Tr(F,e,Math.max(...t.frameH),22,30);return{mesh:F,count:e.count,setClasses(t){let n=a.array;if(!t)n.fill(0);else for(let r=0;r<e.count;r++)n.set([Wr(t[r*3]),Wr(t[r*3+1]),Wr(t[r*3+2]),1],r*4);a.needsUpdate=!0,ee.syncClasses()}}}var Wr=e=>e/255;function Gr(e){let t=Er,n=z(t.length-1);for(let r=t.length-2;r>=0;r--)n=R(e.lessThan(t[r+1]),z(r).add(et(e.sub(t[r]).div(t[r+1]-t[r]),0,1)),n);return n}function Kr(e){let t=sr,n=z(t.length-1);for(let r=t.length-2;r>=0;r--)n=R(e.lessThan(t[r+1]),z(r).add(et(e.sub(t[r]).div(t[r+1]-t[r]),0,1)),n);return n}var qr=`snag`,Jr=.12,Yr=.2,Xr={label:`Snag (burnt)`,crownRatio:Jr,crownBase:.12,broadleaf:!1},Zr={ashGone:1.5,herbFull:3,shrubStart:4,shrubFull:14,regenStart:10,regenFull:25,fallStart:8,fallHalf:25},Qr=1950,$r={ash:[.035,.032,.03],ashGrey:[.1,.095,.09],herbDry:[.25,.225,.1],herb:[.215,.235,.075],shrub:[.12,.14,.095],regen:[.05,.08,.037],snag:[.05,.044,.054],farStand:[.085,.09,.07]},ei=.6,ti=.45;function ni(e,t){return(n,r)=>{let i=e(n,r),a=t(n,r)??0;return!(a>0)||i!==null?i:ti*a}}var ri=.3,ii=e=>{if(!e||Number.isNaN(e.getTime()))return null;let t=e.getUTCFullYear(),n=Date.UTC(t,0,1),r=Date.UTC(t+1,0,1);return t+(e.getTime()-n)/(r-n)};function ai(e,t){return typeof e!=`number`||!Number.isFinite(e)?3:Math.max(0,t-(Math.floor(e)+.6))}function oi(e){let t=Zr;return e<=t.fallStart?1:.1+.9*2**(-(e-t.fallStart)/(t.fallHalf-t.fallStart))}var si=e=>Math.round(e-3-.6),ci=e=>Math.min(1,Math.max(0,(e-Qr)/100));function li(e){let t=e?.burntYear??e?.fireYear;if(!e||!Array.isArray(t)||t.length!==e.columns*e.rows)return null;let n=new Float32Array(t.length).fill(NaN),r=!1;return t.forEach((e,t)=>{typeof e==`number`&&Number.isFinite(e)&&e>1800&&e<2200&&(n[t]=e,r=!0)}),r?n:null}var ui=e=>e.some(e=>e.code.includes(7)),di=e=>e.some(e=>e.code.includes(7)||e.code.includes(fi)),fi=8;function pi(e){return(t,n)=>{for(let r of e){let e=(t-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(e<0||i<0||e>r.columns-1||i>r.rows-1)continue;let a=Math.min(r.columns-2,Math.floor(e)),o=Math.min(r.rows-2,Math.floor(i)),s=e-a,c=i-o,l=(e,t)=>+(r.code[t*r.columns+e]===7);return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c}return null}}function mi(e,t,n){for(let r of e){let e=(t-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(e<-.5||i<-.5||e>r.columns-.5||i>r.rows-.5)continue;if(!r.fireYear)return null;let a=Math.floor(e),o=Math.floor(i),s=null,c=1/0;for(let[t,n]of[[a,o],[a+1,o],[a,o+1],[a+1,o+1]]){if(t<0||n<0||t>=r.columns||n>=r.rows)continue;let a=r.fireYear[n*r.columns+t],o=(e-t)**2+(i-n)**2;Number.isFinite(a)&&o<c&&(s=a,c=o)}return s}return null}function hi(e,t,n,r=()=>void 0){let i=e.fields.length,a=e.fields.indexOf(`x`),o=e.fields.indexOf(`y`),s=e.fields.indexOf(`species`),c=e.fields.indexOf(`crownWidth`),l=e.fields.indexOf(`height`);if(!ui(t)||a<0||o<0||s<0)return{table:e,snags:0,fallen:0};let u=pi(t),d=e.species.indexOf(qr),f=d>=0?d:e.species.length,p=e.data instanceof Float32Array?new Float32Array(e.count*i):Array(e.count*i),m=[],h=0,g=0,_=0;for(let d=0;d<e.count;d++){let v=d*i,y=e.data[v+a],b=e.data[v+o],x=u(y,b)??0,S=_*i;for(let t=0;t<i;t++)p[S+t]=e.data[v+t];if(x>0&&e.data[v+s]!==f&&Di(y+.37,b-.21)<x){let i=ai(mi(t,y,b),n);if(Di(y-.53,b+.29)>=oi(i)){g++;continue}c>=0&&l>=0&&!dr(e,d,r)&&(p[S+c]=Math.min(e.data[v+c]>0?e.data[v+c]:1/0,Jr*e.data[v+l])),p[S+s]=f,h++}e.ids&&m.push(e.ids[d]),_++}if(!h&&!g)return{table:e,snags:h,fallen:g};let v=_===e.count?p:p.slice(0,_*i);return{table:{...e,species:d>=0?e.species:[...e.species,qr],count:_,data:v,...e.ids?{ids:m}:{}},snags:h,fallen:g}}function gi(e,t,n){let r=hi(e.trees,t,n,t=>e.species?.[t]?.crownRatio);return r.table===e.trees?{scene:e,snags:0,fallen:0}:{scene:{...e,trees:r.table,species:{...e.species??{},[qr]:Xr}},snags:r.snags,fallen:r.fallen}}function _i(e,t){let n=new Uint8Array(e.columns*e.rows*4);for(let r=0;r<e.code.length;r++){if(e.code[r]===fi&&(n[r*4+2]=255),e.code[r]!==7)continue;let i=e.fireYear&&Number.isFinite(e.fireYear[r])?e.fireYear[r]:t;n[r*4]=255,n[r*4+1]=Math.round(ci(Math.floor(i))*255)}return n}function vi(e,t,n){let r=e.columns*e.rows,i=e.cover&&e.cover.length===r?e.cover.slice():Array(r).fill(0).map((n,r)=>e.heights[r]===null?null:e.west+r%e.columns*e.spacing>t?0:null),a=Array(r).fill(null);for(let r=0;r<i.length;r++)e.west+r%e.columns*e.spacing>t&&(i[r]===0||i[r]===1)&&(i[r]=7,a[r]=n);return{...e,cover:i,burntYear:a}}var yi={forest:0,sparse:1,shrub:2,herb:3,rock:4,water:5,cut:6,burnt:7,rockyStand:8},bi=new Set(Object.values(yi)),xi={0:1,1:.55,2:.2,3:.12,4:0,5:0,6:1,7:1,8:1},Si={0:1,1:.5,2:0,3:0,4:0,5:0,6:1,7:1,8:1};function Ci(e){if(!e?.cover||e.cover.length!==e.columns*e.rows)return null;let t=e.columns*e.rows,n=new Int8Array(t).fill(-1),r=!1;for(let i=0;i<t;i++){let t=e.cover[i];if(typeof t==`number`&&bi.has(t)&&t!==yi.rockyStand){let a=e.canopy?.[i];n[i]=t===yi.rock&&typeof a==`number`&&a>=.1?yi.rockyStand:t,r=!0}}return r?{west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,code:n,fireYear:li(e)}:null}function wi(e){return[e.terrain,e.farTerrain,e.skylineTerrain].map(Ci).filter(e=>!!e)}function Ti(e){if(!e.length)return null;let t={forest:0,sparse:0,shrub:0,herb:0,rock:0,water:0,cut:0,burnt:0,rockyStand:0,unknown:0},n=Object.keys(yi);for(let r of e)for(let e of r.code)e<0?t.unknown++:t[n[e]]++;return t}function Ei(e,t,n=1){return(r,i)=>{for(let a of e){let e=(r-a.west)/a.spacing,o=(i-a.south)/a.spacing;if(e<0||o<0||e>a.columns-1||o>a.rows-1)continue;let s=Math.min(a.columns-2,Math.floor(e)),c=Math.min(a.rows-2,Math.floor(o)),l=e-s,u=o-c,d=(e,r)=>{let i=a.code[r*a.columns+e];return i<0?n:t[i]};return(d(s,c)*(1-l)+d(s+1,c)*l)*(1-u)+(d(s,c+1)*(1-l)+d(s+1,c+1)*l)*u}return null}}function Di(e,t){let n=Math.imul(Math.round(e*10)|0,668265261)^Math.imul(Math.round(t*10)|0,374761393)^1540483477;return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),((n^n>>>16)>>>0)/4294967296}function Oi(e,t){let n=e.fields.length,r=e.fields.indexOf(`x`),i=e.fields.indexOf(`y`),a=[];for(let o=0;o<e.count;o++){let s=e.data[o*n+r],c=e.data[o*n+i],l=t(s,c)??1;(l>=1||l>0&&Di(s,c)<l)&&a.push(o)}return a}function ki(e,t){let n=Oi(e,t);if(n.length===e.count)return{table:e,removed:0};let r=e.fields.length,i=e.data instanceof Float32Array?new Float32Array(n.length*r):Array(n.length*r);return n.forEach((t,n)=>{for(let a=0;a<r;a++)i[n*r+a]=e.data[t*r+a]}),{table:{...e,count:n.length,data:i,...e.ids?{ids:n.map(t=>e.ids[t])}:{}},removed:e.count-n.length}}function Ai(e){let t=wi(e);if(!t.length)return{scene:e,removed:0,rasters:t};let{table:n,removed:r}=ki(e.trees,Ei(t,xi));return{scene:r?{...e,trees:n}:e,removed:r,rasters:t}}function ji(e){let t=new Uint8Array(e.columns*e.rows*4),n={[yi.sparse]:0,[yi.shrub]:1,[yi.herb]:2,[yi.rock]:3};for(let r=0;r<e.code.length;r++){let i=n[e.code[r]];i!==void 0&&(t[r*4+i]=255)}return t}var Mi={via:{chroma:1,tint:[1,1,1]},photo:{chroma:.7,tint:[.96,.99,1.05]}};function Ni(e,t=42){let{columns:n,rows:r,spacing:i,heights:a,canopy:o}=e,s=(e,t)=>a[Math.min(r-1,Math.max(0,t))*n+Math.min(n-1,Math.max(0,e))],c=Array(n*r).fill(null);for(let e=0;e<r;e++)for(let r=0;r<n;r++){let a=s(r,e),l=s(r+1,e),u=s(r-1,e),d=s(r,e+1),f=s(r,e-1);if(a===null||l===null||u===null||d===null||f===null)continue;let p=Math.atan(Math.hypot((l-u)/(2*i),(d-f)/(2*i)))*180/Math.PI,m=e*n+r;if(p>t){c[m]=yi.rock;continue}let h=o?.[m];typeof h==`number`&&(c[m]=h<.05?yi.herb:h<.2?yi.shrub:h<.35?yi.sparse:yi.forest)}return c}function Pi(e){let t=new Uint8Array(e.columns*e.rows*4);for(let n=0;n<e.code.length;n++)e.code[n]===yi.water&&(t[n*4]=255);return t}function Fi(e){if(!e.cover||e.cover.length!==e.columns*e.rows)return{grid:e,posts:0};let t=e.earthCurvature?.earthRadiusMeters??6371e3,n=e.earthCurvature?.refraction??.13,r=null,i=0;for(let a=0;a<e.cover.length;a++){if(e.cover[a]!==yi.water)continue;let o=e.west+a%e.columns*e.spacing,s=e.south+Math.floor(a/e.columns)*e.spacing,c=-((o*o+s*s)/(2*t))*(1-n),l=e.heights[a];typeof l==`number`&&Number.isFinite(l)&&l>=c||(r??=e.heights.slice(),r[a]=c,i++)}return r?{grid:{...e,heights:r},posts:i}:{grid:e,posts:i}}function Ii(e){let t=Math.max(1,...e.map(e=>e.raster.columns)),n=[],r=0;for(let t of e)n.push({row:r,columns:t.raster.columns,rows:t.raster.rows}),r+=t.raster.rows+2;let i=Math.max(1,r-2),a=new Uint8Array(t*i*4);return e.forEach((e,r)=>{let i=e.texels(e.raster),{columns:o,rows:s}=e.raster;for(let e=0;e<s;e++)a.set(i.subarray(e*o*4,(e+1)*o*4),(n[r].row+e)*t*4)}),{width:t,height:i,data:a,sections:n}}function Li(e,t,n,r=2022){if(!e.length)return null;let i=e.map(e=>({raster:e,texels:ji}));t&&i.push({raster:t,texels:Pi});let a=di(e);if(a)for(let t of e)i.push({raster:t,texels:e=>_i(e,r)});let o=Ii(i),s=new S(o.data,o.width,o.height);s.magFilter=V,s.minFilter=V,s.generateMipmaps=!1,s.wrapS=s.wrapT=Pe,s.needsUpdate=!0;let c=(e,t)=>({west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,row:o.sections[t].row}),l=e.length+ +!!t;return{texture:s,width:o.width,height:o.height,grids:e.map(c),sea:t?{...c(t,e.length),inner:n}:null,burn:a?e.map((e,t)=>c(e,l+t)):null}}function Ri(e,t,n,r){let i=n.x.sub(t.west).div(t.spacing),a=n.y.sub(t.south).div(t.spacing),o=A(A(i.add(.5),z(t.columns-.5).sub(i)),A(a.add(.5),z(t.rows-.5).sub(a))),s=et(i.add(.5),.5,t.columns-.5).div(e.width),c=et(a.add(.5),.5,t.rows-.5).add(t.row).div(e.height),l=G(e.texture,H(s,c));return{t:r?l.level(z(0)):l,posts:o}}function zi(e,t,n=!1){let r=Re(0,0,0,0);for(let i of[...e.grids].reverse()){let{t:a,posts:o}=Ri(e,i,t,n);r=W(r,a,F(.5,2.5,o))}return r}function Bi(e,t,n,r=!1){if(!e.burn)return{share:z(0),age:z(0),rocky:z(0)};let i=Re(0,0,0,0);for(let n of[...e.burn].reverse()){let{t:a,posts:o}=Ri(e,n,t,r);i=W(i,a,F(.5,2.5,o))}let a=i.y.div(c(i.x,1/255)).mul(100).add(Qr).round();return{share:i.x,age:c(n.sub(a.add(.6)),0),rocky:i.z}}function Vi(e,t,n=300){let r=e.sea;if(!r)return z(0);let i=r.inner,{t:a,posts:o}=Ri(e,r,t,!1),s=A(A(t.x.sub(i.west),z(i.east).sub(t.x)),A(t.y.sub(i.south),z(i.north).sub(t.y)));return a.x.mul(F(.5,1.5,o)).mul(z(1).sub(F(-n,0,s)))}var Hi=()=>({chroma:K(1),tint:K(new o(1,1,1)),via:K(1),viewYear:K(2025.5)});function Ui(e,t,n){e.chroma.value=Mi[t].chroma,e.tint.value.set(...Mi[t].tint),e.via.value=+(t===`via`),typeof n==`number`&&Number.isFinite(n)&&(e.viewYear.value=n)}var Wi=(e,t)=>{let n=Be(e,q(.2126,.7152,.0722));return W(q(n,n,n),e,t.chroma).mul(t.tint)},Gi=1e3;function Ki(){let e=ae.sub(Ze),t=c(re(e.xz),.001),n=H(N(e.x,e.z.negate()),N(e.y,t)).mul(Gi),r=C(e);return{q:n,foot:c(re(r.dFdx()).add(re(r.dFdy())).mul(.5*Gi),1e-4),dist:re(e)}}function qi(e,t,n){let r=d(c(e.mul(n),t)),i=lt(r),a=Oe(i);return{s0:a,s1:a.mul(2),t:r.sub(i)}}function Ji(e,t,n,r){let{s0:i,s1:a,t:o}=qi(t,z(r.minCell*Gi).div(n),r.px),s=t=>D(H(e.x.div(t),e.y.div(t.mul(r.stretch))).add(r.offset));return W(s(i),s(a),o).mul(1.5)}var Yi=(e,t)=>be(pe(Be(e.add(t),H(12.9898,78.233))).mul(43758.5453));function Xi(e,t,n,r,i){let{s0:a,s1:o,t:s}=qi(t,z(i.minCell*Gi).div(n),i.px),c=t=>{let n=lt(H(e.x.div(t),e.y.div(t.mul(i.stretch))));return R(Yi(n,i.offset).lessThan(r),z(1),z(0))};return R(s.lessThan(.5),c(a),c(o))}function Zi(e,t,n,r){let{s0:i,s1:a,t:o}=qi(t,z(r.minCell*Gi).div(n),r.px),s=i.mul(n).div(Gi),c=a.mul(n).div(Gi),l=t=>D(e.div(t).add(r.offset));return W(l(s),l(c),o).mul(1.5)}var Qi=.35,$i=.32,ea=.12,ta=8,na=null;function ra(){if(na)return na;let e=Ot(41,ta,3),t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let r=0;r<256;r++)t.fill(Math.round(Math.min(1,Math.max(0,e(r/256,n/256)))*255),(n*256+r)*4,(n*256+r)*4+4);let n=new S(t,256,256);return n.wrapS=n.wrapT=ze,n.magFilter=V,n.minFilter=Y,n.generateMipmaps=!0,n.needsUpdate=!0,na=n}function ia(e){let t=e=>{let t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=ee.toHalfFloat(e[n]);return t},n=n=>{let r=new S(t(n),e.columns,e.rows,we,y);return r.magFilter=V,r.minFilter=V,r.generateMipmaps=!1,r.wrapS=r.wrapT=Pe,r.needsUpdate=!0,r};return{stand:n(e.stand),colour:n(e.colour)}}function aa(e,t,n,r,a,o=null,s=z(2025.5)){let c=(e,t,n)=>{if(!o)return z(0);let r=zi(o,H(e,t),n);return et(r.y.add(r.z).add(r.w),0,1)},l=ia(t),u=K(1),d=(e,n)=>H(e.sub(t.west).div(t.cell*t.columns),n.negate().sub(t.south).div(t.cell*t.rows)),f=e=>e.x.greaterThanEqual(0).and(e.x.lessThanEqual(1)).and(e.y.greaterThanEqual(0)).and(e.y.lessThanEqual(1)),m=new gt;m.positionNode=p(()=>{let e=d(i.x,i.z),t=G(l.stand,e).level(z(0)),n=R(f(e),F(z(ea*.6),z(.35),t.x),z(0)),r=z(1).sub(F(.05,.5,c(i.x,i.z.negate(),!0))),a=o?.burn?Bi(o,H(i.x,i.z.negate()),s,!0).share:z(0);return i.add(q(0,t.y.mul(n).mul(r).mul(.92).mul(z(1).sub(a.mul(1-ei))),0))})();let h=ae,g=G(ra()),v=e=>g.sample(e.div(ta)).r.mul(2).sub(1),y=H(v(h.xz.mul(.011)),v(h.xz.mul(.011).add(19.3))).mul(t.cell*.45),x=d(h.x.add(y.x),h.z.add(y.y)),S=G(l.stand,x),C=R(f(x),S.x,z(0)),w=re(h.sub(Ze)),{q:T,foot:E,dist:D}=Ki(),O=Ji(T,E,D,{px:1.1,stretch:5,minCell:4,offset:3.1}).mul(.65).add(Ji(T,E,D,{px:3.2,stretch:4,minCell:12,offset:7.7}).mul(.35)).toVar(),k=v(h.xz.mul(.004).add(23.1)).mul(.07).add(v(h.xz.mul(.0011).add(29.3)).mul(.05)),A=z(1).sub(et(C,0,1)),M=F(z(.2).sub(A.mul(.25)),z(.65).sub(A.mul(.25)),O.negate()).toVar(),N=W(z(1),z($i),M).div(1-Qi*.6799999999999999),P=G(l.colour,x).rgb.mul(u),ee=o?.burn?Bi(o,H(h.x,h.z.negate()),s):null,te=ee?M.mul(ee.rocky).mul(.75):z(0),ne=W(P.mul(O.mul(.2).add(k).add(1)).mul(N),q(.3,.28,.22),te),I=ee?ee.share.toVar():z(0),ie=ne;if(ee){let e=$r,t=Zr,n=ee.age,r=e=>q(e[0],e[1],e[2]),i=W(W(W(r(e.ash),r(e.herb),F(0,t.herbFull,n)),r(e.shrub),F(t.shrubStart,t.shrubFull,n)),r(e.regen),F(t.regenStart,t.regenFull,n)),a=F(.05,.5,Ji(T,E,D,{px:1,stretch:7,minCell:3,offset:11.3}).negate()),o=W(W(r(e.farStand),i,.7).mul(O.mul(.15).add(k).add(1)),r(e.snag),a.mul(.6)).mul(W(z(1),z(.7),M));ie=W(ne,o,I)}m.colorNode=p(()=>{let e=Br(w,n);return b(Vr(n).greaterThanEqual(e),()=>oe()),b(Ye(h.x,h.z,n.gapEye,n.wedge),()=>oe()),n.detail&&b(n.detail.covers(h.x,h.z.negate()),()=>oe()),b(C.lessThanEqual(ea).or(Hr(h.x,h.z.negate(),n)).or(c(h.x,h.z.negate(),!1).greaterThan(.5)),()=>oe()),ee&&b(n.flat.greaterThan(.5).and(I.greaterThan(.5)).and(Xi(T,E,D,ri,{px:1,stretch:6,minCell:3,offset:5.9}).lessThan(.5)),()=>oe()),Re(R(n.flat.greaterThan(.5),q(0),zr(ie,n)),1)})(),j(m,R(n.flat.greaterThan(.5),a,zr(ie,n).mul(n.canopySkylight))),m.normalNode=p(()=>{let e=Ge.mul(Re(1,0,0,0)).xyz,t=et(O.dFdx().mul(.12),-.3,.3),n=_.add(e.mul(t)).normalize();return _e.mul(Re(n,0)).xyz.normalize()})(),m.receivedShadowNode=r;let se=new Ne(e,m);if(se.frustumCulled=!1,se.receiveShadow=!0,se.name=`canopy-surface`,e.computeBoundingBox(),e.boundingBox){let n=0;for(let e=1;e<t.stand.length;e+=4)n=Math.max(n,t.stand[e]);e.boundingBox.max.y+=n,e.boundingSphere=e.boundingBox.getBoundingSphere(new _t)}return{mesh:se,gain:u,dispose:()=>(m.dispose(),l.stand.dispose(),l.colour.dispose())}}var oa={shrubStart:1,shrubFull:5,greenFull:10,standStart:13,standFull:20},sa=.5,ca=.1;function la(e){let t=e.ageYears;return typeof t==`number`&&Number.isFinite(t)?Math.max(0,t):1}function ua(e){let t=e.retainedShare;return typeof t==`number`&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):0}var da=e=>Math.min(1,Math.max(0,e/40)),fa={base:[.33,.225,.18],light:[.46,.355,.29],dark:[.15,.1,.085],maxAge:1,fade:.5},pa=2.5;function ma(e){if(!e?.canopy||e.canopy.length!==e.columns*e.rows)return null;let t=e.columns*e.rows,n=new Float32Array(t),r=new Uint8Array(t),i=!1;for(let a=0;a<t;a++){let t=e.canopy[a];typeof t==`number`&&Number.isFinite(t)&&(n[a]=Math.min(1,Math.max(0,t)),r[a]=1,i=!0)}return i?{west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,closure:n,known:r}:null}function ha(e,t,n){let{fields:r,data:i,count:a}=e.trees;if(!a)return null;let o=r.length,s=r.indexOf(`x`),c=r.indexOf(`y`),l=r.indexOf(`crownWidth`),u=r.indexOf(`height`),d=Math.max(2,Math.ceil((t.east-t.west)/n)+1),f=Math.max(2,Math.ceil((t.north-t.south)/n)+1),p=new Float32Array(d*f),[m,h]=e.camera?.position??[0,0],g=0;for(let e=0;e<a;e++){let r=e*o,a=i[r+s],_=i[r+c],v=l>=0&&i[r+l]>0?i[r+l]:u>=0?i[r+u]*.25:4;g=Math.max(g,Math.hypot(a-m,_-h));let y=(a-t.west)/n,b=(_-t.south)/n,x=Math.floor(y),S=Math.floor(b),C=y-x,w=b-S,T=Math.PI*(v/2)**2,E=(e,t,n)=>{e>=0&&t>=0&&e<d&&t<f&&(p[t*d+e]+=T*n)};E(x,S,(1-C)*(1-w)),E(x+1,S,C*(1-w)),E(x,S+1,(1-C)*w),E(x+1,S+1,C*w)}let _=Math.max(1,Math.round(30/n/2)),v=ga(ga(p,d,f,_),d,f,_),y=new Float32Array(d*f),b=new Uint8Array(d*f);for(let e=0;e<f;e++)for(let r=0;r<d;r++){let i=e*d+r;y[i]=1-Math.exp(-v[i]/(n*n)),b[i]=+(Math.hypot(t.west+r*n-m,t.south+e*n-h)<=g)}return{west:t.west,south:t.south,spacing:n,columns:d,rows:f,closure:y,known:b}}function ga(e,t,n,r){let i=new Float32Array(e.length),a=new Float32Array(e.length),o=(e,t,n,i,a)=>{for(let o=0;o<n;o++){let n=0,s=0;for(let t=0;t<=Math.min(i-1,r);t++)n+=e[a(o,t)],s++;for(let c=0;c<i;c++){t[a(o,c)]=n/s;let l=c+r+1,u=c-r;l<i&&(n+=e[a(o,l)],s++),u>=0&&(n-=e[a(o,u)],s--)}}};return o(e,i,n,t,(e,n)=>e*t+n),o(i,a,t,n,(e,n)=>n*t+e),a}function _a(e){let t=new Uint8Array(e.columns*e.rows*4);for(let n=0;n<e.columns*e.rows;n++)t[n*4]=e.known[n]?Math.round(e.closure[n]*255):0,t[n*4+1]=e.known[n]?255:0,t[n*4+3]=255;return t}var va=4e6,ya=e=>!!e&&typeof e==`object`,ba=e=>typeof e==`number`&&Number.isFinite(e);function xa(e){if(e.quality!==`final`)return null;let t=ba(e.samples)&&e.samples>=1?Math.min(256,Math.round(e.samples)):24,n=ba(e.canopyCutoffPx)&&e.canopyCutoffPx>0?e.canopyCutoffPx:4;return{samples:t,stand:Sa(e.stand),canopyCutoffPx:n}}function Sa(e){if(e==null)return null;if(!ya(e))throw Error(`The final stand is not an object.`);let t=Array.isArray(e.fields)?e.fields.map(String):null;if(!t||![`x`,`y`,`species`,`height`].every(e=>t.includes(e)))throw Error(`The final stand lacks x, y, species or height.`);let n=Array.isArray(e.species)?e.species.map(String):[],r=ba(e.count)?Math.round(e.count):-1;if(r<0||r>4e6)throw Error(`The final stand's count must be 0 to ${va.toLocaleString(`en`)}.`);let i=e.data,a=i instanceof Float32Array?i:Array.isArray(i)||ArrayBuffer.isView(i)&&`length`in i?Float32Array.from(i):null;if(!a||a.length<r*t.length)throw Error(`The final stand's data is shorter than count × fields.`);let o=ba(e.radiusMeters)&&e.radiusMeters>0?e.radiusMeters:0,s=Array.isArray(e.bearings)&&e.bearings.length===2&&e.bearings.every(ba)?e.bearings:[0,360],c=Array.isArray(e.ids)&&e.ids.length===r&&e.ids.every(e=>typeof e==`string`)?e.ids:void 0;if(e.ids!==void 0&&!c)throw Error(`The final stand ids must align with count.`);return{fields:t,species:n,count:r,data:a,...c?{ids:c}:{},radiusMeters:o,bearings:[s[0],s[1]]}}function Ca(e,[t,n]){let r=n-t;if(r>=360||r<=-360)return!0;let i=e=>(e%360+360)%360;return i(e-t)<=(r>=0?r:i(r))+1e-9}function wa(e,t,n,r){let i=n-t[0],a=r-t[1];return i*i+a*a>e.radiusMeters*e.radiusMeters?!1:Ca(Math.atan2(i,a)*180/Math.PI,e.bearings)}function Ta(e,t,n,r){let i=[...new Set([...e.fields,...t.fields])],a=[...e.species],o=t.species.map(e=>{let t=a.indexOf(e);return t<0&&(t=a.push(e)-1),t}),s=ur(e.fields),c=i.length,l=[];for(let r=0;r<e.count;r++){let i=r*s.stride;wa(t,n,e.data[i+s.x],e.data[i+s.y])||l.push(r)}let u=t.fields.indexOf(`x`),d=t.fields.indexOf(`y`),f=t.fields.indexOf(`height`),p=t.fields.length,m=[];for(let e=0;e<t.count;e++){let n=e*p,r=t.data[n+f];Number.isFinite(t.data[n+u])&&Number.isFinite(t.data[n+d])&&Number.isFinite(r)&&r>0&&m.push(e)}let h=l.length+m.length,g=new Float32Array(h*c);l.forEach((t,n)=>{for(let a=0;a<c;a++){let o=e.fields.indexOf(i[a]);g[n*c+a]=o>=0?e.data[t*s.stride+o]:r(i[a],e.data[t*s.stride+s.x],e.data[t*s.stride+s.y])}});let _=i.map(e=>t.fields.indexOf(e)),v=t.fields.indexOf(`x`),y=t.fields.indexOf(`y`),b=t.fields.indexOf(`species`),x=t.fields.length;return m.forEach((e,n)=>{let a=e*x,u=(l.length+n)*c,d=t.data[a+v],f=t.data[a+y];i.forEach((e,n)=>{if(n===s.species)g[u+n]=o[t.data[a+b]]??0;else{let i=_[n]>=0?t.data[a+_[n]]:NaN;g[u+n]=Number.isFinite(i)?i:r(e,d,f)}})}),{fields:i,species:a,count:h,data:g,ids:[...l.map(t=>e.ids?.[t]??`package-${t}`),...m.map(e=>t.ids?.[e]??`final-${e}`)],fromStand:m.length,kept:l.length}}function Ea(e,t,n,r,i,a=.17){let o=ur(e.fields),s=[`x`,`y`,`species`,`height`,`crownWidth`,`tone`],c=[],l={radiusMeters:n,bearings:r};for(let n=0;n<e.count;n++){let r=n*o.stride,s=e.data[r+o.x],u=e.data[r+o.y],d=e.data[r+o.height];if(!wa(l,t,s,u))continue;let f=o.crownWidth>=0?e.data[r+o.crownWidth]:d*a;if(!dr(e,n)){c.push(s,u,e.data[r+o.species],d,f,o.tone>=0?e.data[r+o.tone]:.5);continue}let p=Math.max(1,Math.round(Math.PI*(f/2)**2*i/1e4)),m=(Math.imul(Math.round(s*10),2654435761)^Math.imul(Math.round(u*10),2246822507))>>>0,h=()=>(m=Math.imul(m^m>>>15,739982445)+1831565813>>>0,m/4294967296);for(let n=0;n<p;n++){let n=f/2*Math.sqrt(h()),i=h()*Math.PI*2,p=s+n*Math.cos(i),m=u+n*Math.sin(i);if(!wa(l,t,p,m))continue;let g=d*(.75+.5*h());c.push(p,m,e.data[r+o.species],g,g*a*(.85+.3*h()),h())}}return{fields:s,species:[...e.species],count:c.length/s.length,data:Float32Array.from(c),radiusMeters:n,bearings:r}}function Da(e,t,n,r,i=500){if(e.count>0)return e;let a=ur(e.fields),o=e.fields.map(e=>e===`tone`?.5:0);return a.x>=0&&(o[a.x]=t),a.y>=0&&(o[a.y]=n),a.z>=0&&(o[a.z]=r-i),a.height>=0&&(o[a.height]=1),a.crownWidth>=0&&(o[a.crownWidth]=.3),{...e,count:1,data:e.data instanceof Float32Array?Float32Array.from(o):o}}var Oa=8192,ka=e=>!!e&&typeof e==`object`,Aa=e=>typeof e==`number`&&Number.isFinite(e),ja=(e,t)=>{if(!Array.isArray(e)||e.length!==3||!e.every(e=>Aa(e)&&e>=0&&e<=255))throw Error(`The capture's ${t} colour is not [r, g, b] in 0-255.`);return[Math.round(e[0]),Math.round(e[1]),Math.round(e[2])]};function Ma(e){if(!ka(e)||e.type!==`pgmaps-capture`)throw Error(`Not a capture request.`);if(typeof e.id!=`string`||!e.id)throw Error(`The capture request has no id.`);let t=e.position;if(!Array.isArray(t)||t.length!==3||!t.every(Aa))throw Error(`The capture position is not [x, y, z] in metres.`);if(!Array.isArray(e.frames)||!e.frames.length)throw Error(`The capture asks for no frames.`);let n=e.frames.map((e,t)=>{if(!ka(e))throw Error(`Frame ${t+1} is not a frame.`);let{bearingDegrees:n,pitchDegrees:r,horizontalFovDegrees:i,verticalFovDegrees:a,width:o,height:s}=e;if(![n,r,i,a,o,s].every(Aa))throw Error(`Frame ${t+1} lacks a bearing, pitch, fields or size.`);let c=e=>e;if(!(c(i)>0&&c(i)<179&&c(a)>0&&c(a)<179))throw Error(`Frame ${t+1}'s fields must be between 0 and 179 degrees.`);if(Math.abs(c(r))>=90)throw Error(`Frame ${t+1}'s pitch must be under 90 degrees.`);if(!Number.isInteger(o)||!Number.isInteger(s)||c(o)<1||c(s)<1||c(o)>8192||c(s)>8192)throw Error(`Frame ${t+1}'s size must be whole pixels, 1 to ${Oa} a side.`);return{bearingDegrees:c(n),pitchDegrees:c(r),horizontalFovDegrees:c(i),verticalFovDegrees:c(a),width:c(o),height:c(s)}}),r=ka(e.classes)?e.classes:null;if(!r)throw Error(`The capture request has no classes.`);let i=(e,t)=>(Array.isArray(e)?e:[]).map((e,n)=>{if(!ka(e)||!Array.isArray(e.polygons))throw Error(`${t} layer ${n+1} has no polygons.`);return{id:typeof e.id==`string`?e.id:`layer-${n+1}`,rgb:ja(e.rgb,`${t.toLowerCase()} layer ${String(e.id??n+1)}`),polygons:e.polygons}}),a=i(r.layers,`Class`),o=ka(e.zones)?e.zones:null;return{type:`pgmaps-capture`,id:e.id,position:[t[0],t[1],t[2]],frames:n,classes:{terrain:ja(r.terrain,`terrain`),layers:a,vegetation:ja(r.vegetation,`vegetation`),water:ja(r.water,`water`)},...o?{zones:{terrain:ja(o.terrain,`zone terrain`),layers:i(o.layers,`Zone`)}}:{},final:xa(e),...e.renderOptions?{renderOptions:Ht(e.renderOptions)}:{},...Aa(e.timeLeftMs)&&e.timeLeftMs>0?{timeLeftMs:e.timeLeftMs}:{}}}var Na=Math.PI/180;function Pa(e,t){let n=t.bearingDegrees*Na,r=t.pitchDegrees*Na,i=[e[0],e[2],-e[1]],a=[Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)];return{position:i,forward:a,target:[i[0]+a[0]*100,i[1]+a[1]*100,i[2]+a[2]*100],up:[0,1,0],fov:t.verticalFovDegrees,aspect:Math.tan(t.horizontalFovDegrees*Na/2)/Math.tan(t.verticalFovDegrees*Na/2)}}function Fa(e,t,n,r=4096,i=1){let a=Math.max(1e-6,e.east-e.west),o=Math.max(1e-6,e.north-e.south),s=Math.max(1,Math.min(r,Math.ceil(a/i))),c=Math.max(1,Math.min(r,Math.ceil(o/i))),l=a/s,u=o/c,d=new Uint8Array(s*c*4),f=new Uint32Array(d.buffer),p=e=>new Uint32Array(new Uint8Array([e[0],e[1],e[2],255]).buffer)[0];f.fill(p(t));let m=[],h={},g=[];for(let t of n){let n=0,r=!1,i=p(t.rgb);for(let a of t.polygons){let t=a.filter(e=>Array.isArray(e)&&e.length>=3);if(!t.length)continue;let o=1/0,d=-1/0;for(let n of t)for(let[t,i]of n)(t<e.west||t>e.east||i<e.south||i>e.north)&&(r=!0),i<o&&(o=i),i>d&&(d=i);let p=Math.max(0,Math.ceil((e.north-d)/u-.5)),m=Math.min(c-1,Math.floor((e.north-o)/u-.5));for(let r=p;r<=m;r++){let a=e.north-(r+.5)*u;g.length=0;for(let e of t)for(let t=0,n=e.length-1;t<e.length;n=t++){let[r,i]=e[t],[o,s]=e[n];i>a!=s>a&&g.push(r+(a-i)*(o-r)/(s-i))}g.sort((e,t)=>e-t);for(let t=0;t+1<g.length;t+=2){let a=Math.max(0,Math.ceil((g[t]-e.west)/l-.5)),o=Math.min(s-1,Math.ceil((g[t+1]-e.west)/l-.5)-1);o>=a&&(f.fill(i,r*s+a,r*s+o+1),n+=o-a+1)}}}h[t.id]=n,r&&m.push(t.id)}return{data:d,width:s,height:c,bounds:e,texel:[l,u],cut:m,painted:h}}function Ia(e,t,n){return gn({grids:e.map(e=>[e.bounds.west,e.bounds.south,e.bounds.east,e.bounds.north,e.maxSide??4096,e.minTexel??1]),terrain:t,layers:n.map(e=>[e.id,e.rgb,e.polygons])})}var La=(e,t,n)=>Math.ceil(e*t/256)*256/n;function Ra(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*r*2**-24:n===31?r?NaN:t*(1/0):t*(1+r/1024)*2**(n-15)}function za(e,t,n,r,i,a=t){let o=new Float32Array(t*n);for(let s=0;s<n;s++)for(let n=0;n<t;n++){let c=e[s*a+n];o[s*t+n]=c>=1||!(c>=0)?0:r*i/(i-c*(i-r))}return o}function Ba(e,t,n,r,i=t*4){let a=new Uint8ClampedArray(t*n*4),o=Ha();for(let s=0;s<n;s++)for(let n=0;n<t;n++){let c=s*t+n;if(!(r[c]>0))continue;let l=s*i+n*4,u=c*4;a[u]=o[e[l]&65535],a[u+1]=o[e[l+1]&65535],a[u+2]=o[e[l+2]&65535],a[u+3]=255}return a}var Va=null;function Ha(){if(!Va){Va=new Uint8ClampedArray(65536);for(let e=0;e<65536;e++)Va[e]=Math.round(Ra(e)*255)}return Va}function Ua(e,t,n,r,i,a){let o=t*r;for(let t=0;t<n;t++)for(let n=0;n<o;n++)a[t*o+n]=e[t*i+n];return a}function Wa(e,t,n,r,i){let a=t.bearingDegrees*Na,o=t.pitchDegrees*Na,s=[Math.sin(a)*Math.cos(o),Math.cos(a)*Math.cos(o),Math.sin(o)],c=[Math.cos(a),-Math.sin(a),0],l=[-Math.sin(a)*Math.sin(o),-Math.cos(a)*Math.sin(o),Math.cos(o)],u=Math.tan(t.horizontalFovDegrees*Na/2),d=Math.tan(t.verticalFovDegrees*Na/2);for(let a=Math.floor(r/2);a<t.height;a+=r)for(let o=Math.floor(r/2);o<t.width;o+=r){let r=n[a*t.width+o];if(!(r>0))continue;let f=((o+.5)/t.width*2-1)*u,p=(1-(a+.5)/t.height*2)*d;i(e[0]+r*(s[0]+c[0]*f+l[0]*p),e[1]+r*(s[1]+c[1]*f+l[1]*p),e[2]+r*(s[2]+c[2]*f+l[2]*p))}}var Ga=e=>`${(e/1e3).toFixed(1)} km`,Ka=(e,t)=>`${t?(100*e/t).toFixed(e&&e<t/1e3?2:1):`0`}%`;function qa(e){let{seen:t}=e,n=[],r=[];t.beyondTrees>0&&(e.treeReachMeters===null?(n.push(`no trees drawn`),r.push(`The package carries no stems: the frames' ground is bare, screening nothing.`)):(n.push(`trees past ${Ga(e.treeReachMeters)} not drawn`),r.push(`Trees are drawn only as the package's ${e.stems.toLocaleString(`en-CA`)} stems, the farthest ${Math.round(e.treeReachMeters).toLocaleString(`en-CA`)} m from the eye; ground beyond them (${Ka(t.beyondTrees,t.drawn)} of the frames' drawn pixels) is bare and screens nothing.`))),t.invented>0&&(n.push(`terrain past ${Ga(e.realGroundMeters)} invented`),r.push(`Ground past the package's ${e.skylineTerrain?`skyline terrain`:e.farTerrain?`far terrain`:`terrain grid`} (its nearest edge ${Ga(e.realGroundMeters)} from the eye) is invented: the edge's heights easing to the grid's mean, painted the terrain class (${Ka(t.invented,t.drawn)} of the drawn pixels).`)),t.filled>0&&(n.push(`terrain gaps filled from neighbours`),r.push(`Posts the package's terrain leaves unknown are filled from their nearest known neighbours (${Ka(t.filled,t.drawn)} of the drawn pixels).`));let i=(e,t)=>{let n=`${e.join(`, `)} cut at the terrain edge`;return n.length<=60?n:`${t} cut at the terrain edge`};return e.cut.length&&(n.push(i(e.cut,`class polygons`)),r.push(`Class polygons past the package's terrain are cut at its edge (${e.cut.join(`, `)}): their ground beyond it is the terrain class.`)),e.zonesCut?.length&&(n.push(i(e.zonesCut,`zone polygons`)),r.push(`Zone polygons past the package's terrain are cut at its edge (${e.zonesCut.join(`, `)}): beyond it, the zone pass's terrain colour.`)),{missing:n,missingDetail:r}}function Ja(e,t,n){let r=Math.floor((t-e.bounds.west)/e.texel[0]),i=Math.floor((e.bounds.north-n)/e.texel[1]);if(!(r>=0&&i>=0&&r<e.width&&i<e.height))return null;let a=(i*e.width+r)*4;return[e.data[a],e.data[a+1],e.data[a+2]]}function Ya(e){let t=Math.floor(e.stems.length/2),n=new Uint8Array(t*3),r=e=>e[0]<<16|e[1]<<8|e[2],i=r(e.terrain),a=new Map;for(let t of e.layers)!a.has(r(t.rgb))&&r(t.rgb)!==i&&a.set(r(t.rgb),t.id);let o={};for(let i=0;i<t;i++){let t=e.stems[i*2],s=e.stems[i*2+1],c=null;for(let n of e.rasters)if(c=Ja(n,t,s))break;let l=c&&a.has(r(c))&&!e.onWater?.(t,s),u=l?c:e.vegetation;n.set(u,i*3);let d=l?a.get(r(c)):`vegetation`;o[d]=(o[d]??0)+1}return{rgb:n,counts:o}}function Xa(e){let t=e.filter(e=>!!e?.stand).sort((e,t)=>e.spacing-t.spacing);return(e,n)=>{for(let r of t){let t=(e-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(t<0||i<0||t>r.columns-1||i>r.rows-1)continue;let a=r.stand.records[r.stand.cells[Math.round(i)*r.columns+Math.round(t)]];if(a&&Number.isFinite(a.heightMeters)&&a.heightMeters>0)return a}return null}}var Za=128,Qa=Za/2,$a=(e,t)=>`${e}/${t}`;function eo(e=0){let t=new Uint8Array(16384),n=new S(t,Za,Za,U);return n.needsUpdate=!0,{covers(t,r){let i=H(t,r).div((e||256)*Za).add(.5);return i.x.greaterThanEqual(0).and(i.x.lessThan(1)).and(i.y.greaterThanEqual(0)).and(i.y.lessThan(1)).and(G(n,i).level(z(0)).r.greaterThan(.5))},set(e){t.fill(0);for(let{x:n,y:r}of e)n>=-64&&n<Qa&&r>=-64&&r<Qa&&(t[(r+Qa)*Za+n+Qa]=255);n.needsUpdate=!0},dispose:()=>n.dispose()}}var to=1e5,no=[.16,.28,.47,.65];function ro(e,t,n,r,i){let{fields:a,data:o,count:s}=t,[c,l,u,d,f,p]=[`x`,`y`,`species`,`height`,`crownWidth`,`tone`].map(e=>a.indexOf(e)),m=new Float32Array(s*4),h=new Float32Array(s*4),g=0;for(let e=0;e<s;e++){let s=e*a.length,_=o[s+c],v=o[s+l],y=o[s+d],b=r(_,v);if(!(y>0)||!Number.isFinite(b)||i(_,v))continue;let x=o[s+f]/y,S=n.get(t.species[o[s+u]]);if(!S?.length)continue;let C=S[0];for(let e of S)Math.abs(e.ratio-x)<Math.abs(C.ratio-x)&&(C=e);let w=Math.sin(_*12.9898+v*78.233)*43758.5453%1*Math.PI*2;m.set([_,b,-v,y/20],g),h.set([Math.cos(w),Math.sin(w),C.type,o[s+p]??.5],g),g+=4}return{...e,a:m.subarray(0,g),b:h.subarray(0,g)}}var io=new URLSearchParams(location.search),ao=io.get(`farforest`)!==`0`,oo=Number(io.get(`cutoffpx`)??4),so=15e3,co=600;function lo(e,t){e.chroma.value=Sr[t].chroma,e.tint.value.set(...Sr[t].tint)}function uo(e){if(!ao)return null;let t=t=>e.species?.[t]?.crownRatio,n=e.trees,r=e.farTerrain??e.terrain,i=fr(n,{extent:{west:r.west,south:r.south,east:r.west+(r.columns-1)*r.spacing,north:r.south+(r.rows-1)*r.spacing},eye:[e.camera.position[0],e.camera.position[1]],speciesRatio:t,notCommon:e=>e===qr});if(!i)return null;let a=e.trees.fields.length,o=[];for(let r=0;r<e.trees.count;r++)dr(n,r,t)||o.push(r);let s=Array(o.length*a);o.forEach((t,n)=>{for(let r=0;r<a;r++)s[n*a+r]=e.trees.data[t*a+r]});let c=e.trees.species.map((e,n)=>({species:n,ratio:Math.min(lr,t(e)??.17)}));return{cells:i,trees:{...e.trees,count:o.length,data:s,...e.trees.ids?{ids:o.map(t=>e.trees.ids[t])}:{}},extra:c,speciesRatio:t}}async function fo(e){let t=performance.now(),{scene:n,plan:r,terrain:i}=e,a=r.cells,o=Rr(e.snow,e.grade);n.liveTreeTiles&&(o.detail=eo(n.liveTreeTiles.size));let s=(e,t)=>i.heightAt(e,-t),c=wi(n),l=Cr([ma(n.terrain),ma(n.farTerrain),ma(n.skylineTerrain)]),u=ui(c)?ni(l,pi(c)):l,d=[n.camera.position[0],n.camera.position[1]],f=c.length?Ei(c,xi):void 0,p=c.length?Ei(c,Si):void 0,m=Xa([n.terrain,n.farTerrain,n.skylineTerrain]),h=_r(a,s,u,{eye:n.liveTreeTiles?[0,0]:d,maxReach:n.liveTreeTiles?1/0:so,fill:!!n.liveTreeTiles,keepAt:f,standAt:m,bearings:n.liveTreeTiles?null:hr(n.captureBearings)}),g=n.trees.species.indexOf(qr);if(g>=0&&ui(c)){let e=pi(c);for(let t=0;t<h.count;t++)(e(h.a[t*4],h.a[t*4+1])??0)>.5&&(h.b[t*4+3]=g)}let _=new Set;for(let e=0;e<h.count;e++)_.add(h.b[e*4+3]);let v=new Map;for(let e=0;e<h.count;e++)v.set(h.b[e*4+3],(v.get(h.b[e*4+3])??0)+1);let y=g,b=[..._].sort((e,t)=>e-t).flatMap(t=>{let i=e.extraTypes.get(t);if(!i?.length)return[];let a=Array.from({length:12},()=>i).flat();for(let[r,i]of v){let o=e.extraTypes.get(r);if(!n.terrain.stand&&!n.farTerrain?.stand&&!n.skylineTerrain?.stand&&r!==t&&t!==y&&r!==y&&o?.length)for(let e=0;e<Math.round(8*i/h.count);e++)a.push(...o)}let o=n.trees.species[t]??``,s=t===y?Yr:Math.min(lr,r.speciesRatio(o)??.17);return[{species:t,types:a,crownWidth:Math.max(2.5,s*22)}]}),x=await Ir(e.renderer,e.atlas,e.types,b,n.trees.species.length),S=Ur(h,x,o,e.receivedShadow()),C=e=>x.meanAlbedo[e]??xr[n.trees.species[e]??``]??[.045,.07,.045],w=i.ground.outer,T=wr(w,u,a,C,{cell:90,maxSide:1024,keepAt:p,standAt:m}),E=R(re(e.drape.colour.sub(e.drape.rest)).lessThan(.001),e.drape.vegetation,e.drape.colour),D=aa(i.mesh.geometry,T,o,e.receivedShadow(),E,e.cover,e.viewYear);D.gain.value=Number(io.get(`canopygain`)??1);let O=new Je;O.name=`far-forest`,O.add(S.mesh,D.mesh),S.mesh.visible=io.get(`patches`)!==`0`,D.mesh.visible=io.get(`canopy`)!==`0`,D.mesh.renderOrder=1;let k=n.farTerrain??n.terrain,A=a.medianHeight||22,j=4e3;return{group:O,u:o,patches:h,patchMesh:S,canopy:D,update(e,t,n=oo){let r=e.position.x,i=-e.position.z,a=Math.hypot(r-d[0],i-d[1]),s=Math.min(r-k.west,k.west+(k.columns-1)*k.spacing-r,i-k.south,k.south+(k.rows-1)*k.spacing-i);return j=Gt(Math.max(co,yr(n,br(t,e.fov),A)),so,a,s),o.cutoff.value=j,j},setLook(t){lo(e.grade,t)},setClasses(e){if(!e){S.setClasses(null);return}let t=new Float32Array(h.count*2);for(let e=0;e<h.count;e++)t[e*2]=h.a[e*4],t[e*2+1]=h.a[e*4+1];let n=Ya({stems:t,rasters:e.rasters,terrain:e.terrain,vegetation:e.vegetation,layers:e.layers,onWater:e.onWater});S.setClasses(n.rgb)},hide(e){if(!e){o.hide.value.set(0,0,0,0);return}o.hide.value.set(e.eye[0],e.eye[1],e.radius,0);let t=e.bearings[1]-e.bearings[0];o.hideSpan.value.set(e.bearings[0],Math.abs(t)>=360?360:(t%360+360)%360)},cutoff:()=>j,stats:{patches:h.count,bakeMs:Math.round(performance.now()-t)},patchAtlas:x,dispose(){o.detail?.dispose(),x.dispose(),D.dispose(),S.mesh.traverse(e=>{e instanceof Ne&&e.geometry.dispose()})}}}var po=[250,700,1600,3500,8e3,16e3],mo=9e3,ho=300,go=e=>({west:e.west,south:e.south,east:e.west+(e.columns-1)*e.spacing,north:e.south+(e.rows-1)*e.spacing});function _o(e,t){let{columns:n,rows:r,west:i,south:a,spacing:o}=e,s=new Float64Array(n*r),c=new Uint8Array(n*r),l=new Uint8Array(n*r),u=0,d=0;for(let f=0;f<n*r;f++){let r=e.heights[f];if(typeof r==`number`&&Number.isFinite(r))s[f]=r,c[f]=l[f]=1,u+=r,d++;else if(t){let e=t(i+f%n*o,a+Math.floor(f/n)*o);Number.isFinite(e)&&(s[f]=e,l[f]=1)}}let f=d?u/d:0,p=(e,t,n)=>{for(let r=0;r<t;r++){let t=NaN;for(let i=0;i<n;i++)l[e(r,i)]&&(t=s[e(r,i)]);for(let i=n-1;i>=0;i--){let n=e(r,i);l[n]?t=s[n]:Number.isFinite(t)&&(s[n]=t,l[n]=1)}}};p((e,t)=>e*n+t,r,n),p((e,t)=>t*n+e,n,r);for(let e=0;e<n*r;e++)l[e]||(s[e]=f);return{grid:e,bounds:go(e),h:s,known:c,mean:f}}function vo(e,t,n){let{west:r,south:i,spacing:a,columns:o,rows:s}=e.grid,c=(t-r)/a,l=(n-i)/a,u=Math.min(o-1.0001,Math.max(0,c)),d=Math.min(s-1.0001,Math.max(0,l)),f=Math.floor(u),p=Math.floor(d),m=u-f,h=d-p,g=(t,n)=>e.h[Math.min(s-1,n)*o+Math.min(o-1,t)];return{v:g(f,p)*(1-m)*(1-h)+g(f+1,p)*m*(1-h)+g(f,p+1)*(1-m)*h+g(f+1,p+1)*m*h,out:Math.hypot(Math.max(0,Math.abs(c-u)-1e-4),Math.max(0,Math.abs(l-d)-1e-4))*a,cx:r+u*a,cy:i+d*a}}function yo(e,t,n){let{west:r,south:i,spacing:a,columns:o,rows:s}=e.grid,c=Math.round((t-r)/a),l=Math.round((n-i)/a);return c>=0&&l>=0&&c<o&&l<s&&e.known[l*o+c]===1}var bo=(e,t,n,r=0)=>t>=e.west-r&&t<=e.east+r&&n>=e.south-r&&n<=e.north+r;function xo(e,t,n){let r=go(e),i=(t,n)=>{let r=Math.round((t-e.west)/e.spacing),i=Math.round((n-e.south)/e.spacing);if(r<0||i<0||r>=e.columns||i>=e.rows)return NaN;let a=e.heights[i*e.columns+r];return typeof a==`number`?a:NaN},a=e=>e&&e.columns>1&&e.rows>1&&e.heights?.length===e.columns*e.rows?e:null,o=a(t),s=a(n),c=o?_o(o,(e,t)=>bo(r,e,t)?i(e,t):NaN):null,l=_o(e,c?(e,t)=>yo(c,e,t)?vo(c,e,t).v:NaN:void 0),u=s?_o(s):null,d=(e,t)=>({west:Math.min(e.west,t.west),south:Math.min(e.south,t.south),east:Math.max(e.east,t.east),north:Math.max(e.north,t.north)}),f=c?d(c.bounds,l.bounds):l.bounds,p=u?d(u.bounds,f):f,m=c?Math.max(ho,3*c.grid.spacing):0,h=u?Math.max(ho,3*u.grid.spacing):0,g=l.mean,_=(e,t)=>{let n=vo(l,e,t);if(n.out===0||!c)return n;let r=vo(c,e,t),i=vo(c,n.cx,n.cy).v;return{v:r.v+(n.v-i)*Math.max(0,1-n.out/m),out:r.out,cx:r.cx,cy:r.cy}},v=(e,t)=>{let n=_(e,t);if(n.out===0)return n.v;let r=n.v,i=n.out;if(u){let a=vo(u,e,t),o=vo(u,n.cx,n.cy).v;r=a.v+(_(n.cx,n.cy).v-o)*Math.max(0,1-n.out/h),i=a.out}return i>0?r+(g-r)*Math.min(1,i/mo):r},y=(e,t)=>bo(l.bounds,e,t)?yo(l,e,t)?`terrain`:c&&yo(c,e,t)?`farTerrain`:`filled`:c&&bo(c.bounds,e,t)?yo(c,e,t)?`farTerrain`:`filled`:u&&bo(u.bounds,e,t)?yo(u,e,t)?`skylineTerrain`:`filled`:`invented`,b=(e,t,n,r)=>{let i=Array.from({length:e.count},(t,n)=>e.start+n*e.spacing);for(let e of t){let t=i[0],n=i[i.length-1],r=[],a=[];for(let i=0;i<e.count;i++){let o=e.start+i*e.spacing;o<t-e.spacing*.25?r.push(o):o>n+e.spacing*.25&&a.push(o)}i=[...r,...i,...a]}return[...po.slice().reverse().map(e=>n-e),...i,...po.map(e=>r+e)]},x=[c,u].filter(e=>!!e).map(e=>e.grid),S=b({start:e.west,spacing:e.spacing,count:e.columns},x.map(e=>({start:e.west,spacing:e.spacing,count:e.columns})),p.west,p.east),C=b({start:e.south,spacing:e.spacing,count:e.rows},x.map(e=>({start:e.south,spacing:e.spacing,count:e.rows})),p.south,p.north),w=0;if(c)for(let e=0;e<c.known.length;e++)c.known[e]||w++;return{near:l,far:c,skyline:u,outer:p,heightAt:v,sourceAt:y,xs:S,ys:C,farUnknown:w}}po[po.length-1];function So(e){let t=xo(e.terrain,e.farTerrain,e.skylineTerrain),{west:n,south:r,spacing:i,columns:a,rows:o}=e.terrain,s=t.near.h,c=(e,t)=>s[t*a+e],l=t.heightAt,u=(e.water??[]).filter(e=>Array.isArray(e?.rings)&&e.rings[0]?.length>=3),d=u.map(e=>e.elevationMeters??Math.min(...e.rings[0].map(([e,t])=>l(e,t))));u.forEach((e,t)=>{let[l,...u]=e.rings,f=l.map(e=>e[0]),p=l.map(e=>e[1]),m=Math.max(0,Math.floor((Math.min(...f)-n)/i)),h=Math.min(a-1,Math.ceil((Math.max(...f)-n)/i)),g=Math.max(0,Math.floor((Math.min(...p)-r)/i)),_=Math.min(o-1,Math.ceil((Math.max(...p)-r)/i));for(let e=g;e<=_;e++)for(let o=m;o<=h;o++){let f=n+o*i,p=r+e*i;Co(f,p,l)&&!u.some(e=>Co(f,p,e))&&(s[e*a+o]=Math.min(c(o,e),d[t]-2))}});let{xs:f,ys:p}=t,m=f.length,h=p.length,g=new Float32Array(m*h*3);for(let e=0;e<h;e++)for(let t=0;t<m;t++)g.set([f[t],l(f[t],p[e]),-p[e]],(e*m+t)*3);let _=new Uint32Array((m-1)*(h-1)*6),v=0;for(let e=0;e<h-1;e++)for(let t=0;t<m-1;t++){let n=e*m+t,r=n+1,i=n+m,a=i+1;_.set([n,r,i,r,a,i],v),v+=6}let y=new Fe;y.setAttribute(`position`,new k(g,3)),y.setIndex(new k(_,1)),y.computeVertexNormals(),y.computeBoundingSphere();let b=new Ne(y);return b.receiveShadow=!0,b.frustumCulled=!1,{mesh:b,heightAt:(e,t)=>l(e,-t),bounds:t.near.bounds,farBounds:t.far?.bounds??null,skylineBounds:t.skyline?.bounds??null,ground:t,waterLevels:d}}function Co(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function wo(e,t,n=null,r=2025.5){let[i,a]=e.camera?.position??[0,0],{fields:o,data:s,count:c}=e.trees,l=o.length,u=o.indexOf(`x`),d=o.indexOf(`y`),f=o.indexOf(`crownWidth`),p=o.indexOf(`height`),m=[];for(let t of e.openings??[])m.push(...t.rings);for(let t of e.roadScars??[])m.push(t.ring);let h=(e,t)=>Math.hypot(e-i,t-a)<=900,g=()=>({x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),_=g(),v=g(),y=(e,t,n,r=0)=>{e.x0=Math.min(e.x0,t-r),e.x1=Math.max(e.x1,t+r),e.y0=Math.min(e.y0,n-r),e.y1=Math.max(e.y1,n+r)};for(let e=0;e<c;e++){let t=s[e*l+u],n=s[e*l+d];y(v,t,n,20),h(t,n)&&y(_,t,n,20)}for(let e of m)for(let[t,n]of e)y(v,t,n,10),h(t,n)&&y(_,t,n,10);Number.isFinite(_.x0)||y(_,i,a,100);let b=e=>{let t=e*l,n=f>=0?s[t+f]:p>=0?s[t+p]*.25:4;return Math.max(.8,n*.55)},x=(e,t)=>{e.beginPath();for(let n of t)n.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n));e.fill(`evenodd`)},C=(e,t,n,r,i)=>{let a=Math.max(e.x0,t.west),o=Math.min(e.x1,t.east),s=Math.max(e.y0,t.south),c=Math.min(e.y1,t.north),l=Math.max(o-a,c-s,50),u=Math.min(2048,Math.max(64,Math.ceil(l/n))),d=l/u,f=e=>{let t=new OffscreenCanvas(u,u),n=t.getContext(`2d`);n.setTransform(1/d,0,0,-1/d,-a/d,(s+l)/d),n.fillStyle=`#fff`,e(n);let r=new OffscreenCanvas(u,u).getContext(`2d`,{willReadFrequently:!0});return r.filter=`blur(${Math.max(.6,1/d).toFixed(2)}px)`,r.drawImage(t,0,0),r.getImageData(0,0,u,u).data},p=e=>{let t=new Uint8Array(u*u*4);e.forEach((e,n)=>{let r=f(e);for(let e=0;e<u*u;e++)t[e*4+n]=r[e*4]});let n=new S(t,u,u);return n.magFilter=V,n.minFilter=Y,n.generateMipmaps=!0,n.wrapS=n.wrapT=Pe,n.needsUpdate=!0,n};return{texture:p(r),cuts:p(i),west:a,north:s+l,side:l}},w=t=>n=>(e.openings??[]).forEach(e=>{let r=Math.round(Math.min(1,Math.max(0,t(e)))*255);n.fillStyle=`rgb(${r},${r},${r})`,x(n,e.rings)}),T=[w(e=>da(la(e))),w(ua)],E=e=>t=>{for(let n=0;n<c;n++){let r=s[n*l+u],i=s[n*l+d];e(r,i)&&(t.beginPath(),t.arc(r,i,b(n),0,Math.PI*2),t.fill())}},D=C(_,t,.5,[E((e,t)=>e>=_.x0-20&&e<=_.x1+20&&t>=_.y0-20&&t<=_.y1+20),t=>(e.openings??[]).forEach(e=>x(t,e.rings)),t=>(e.roadScars??[]).filter(e=>e.kind===`cut`).forEach(e=>x(t,[e.ring])),t=>(e.roadScars??[]).filter(e=>e.kind!==`cut`).forEach(e=>x(t,[e.ring]))],T),O=v.x0<_.x0-200||v.x1>_.x1+200||v.y0<_.y0-200||v.y1>_.y1+200,k=n??t,A=O?C(v,{west:Math.min(k.west,t.west),south:Math.min(k.south,t.south),east:Math.max(k.east,t.east),north:Math.max(k.north,t.north)},2,[E(()=>!0),t=>(e.openings??[]).forEach(e=>x(t,e.rings))],T):null,j=Ci(e.skylineTerrain),M=ma(e.terrain),N=ma(e.farTerrain),P=ma(e.skylineTerrain),F=A??D,ee=!M&&!N&&!P?ha(e,{west:F.west,south:F.north-F.side,east:F.west+F.side,north:F.north},Math.max(10,F.side/2048)):null;return{...D,far:A,canopy:{near:To(M),far:To(N),skyline:To(P),stems:To(ee)},cover:Li(wi(e),j,n??t,si(r))}}function To(e){if(!e)return null;let t=new S(_a(e),e.columns,e.rows);return t.magFilter=V,t.minFilter=Y,t.generateMipmaps=!0,t.wrapS=t.wrapT=Pe,t.needsUpdate=!0,{texture:t,west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows}}var Eo=1024,Do=5,Oo=5/Ct.pine,ko={depth:4/100,tile:Do,fade:40},Ao=120,jo=.55,Mo=null;function No(){let e=e=>new Promise((t,n)=>{let r=new Worker(new URL(new URL(`floor-worker-J-wgGYZA.js`,import.meta.url).href,``+import.meta.url),{type:`module`});r.onmessage=e=>(r.terminate(),t(e.data.out)),r.onerror=e=>(r.terminate(),n(Error(`floor worker: ${e.message}`))),r.postMessage({leaf:e,size:Eo})});return Mo??=Promise.all([e(null),e(St.indexOf(`pine`))]).then(([e,t])=>({soil:e,needles:t})),Mo}var Po=(e,t)=>{let n=new S(new Uint8Array(e.buffer.slice(0)),Eo,Eo);return n.wrapS=n.wrapT=ze,n.magFilter=V,n.minFilter=Y,n.generateMipmaps=!0,n.anisotropy=8,t&&(n.colorSpace=Ae),n.needsUpdate=!0,n};async function Fo(e){let n=await No(),r={map:Po(n.soil.albedo,!0),normal:Po(n.soil.normal,!1),height:Po(n.soil.rough,!1),needles:Po(n.needles,!1)},{masks:i,snow:a}=e,o=new ve({roughness:.95,metalness:0}),s=ae.xz,l=H(D(s.mul(.31)),D(s.mul(.31).add(17))).mul(1.4),u=H(s.x.add(l.x).sub(i.west).div(i.side),s.y.add(l.y).add(i.north).div(i.side)),f=R(u.x.greaterThan(0).and(u.x.lessThan(1)).and(u.y.greaterThan(0)).and(u.y.lessThan(1)),z(1),z(0)),m=G(i.texture,u),h=G(i.texture,u).level(z(4)).r,y=m.r.mul(f),b=F(.08,.5,h).mul(f),x=m.g.mul(f),S=m.b.mul(f),C=m.a.mul(f),w=i.far,T=w?H(s.x.sub(w.west).div(w.side),s.y.add(w.north).div(w.side)):null,E=w&&T?R(T.x.greaterThan(0).and(T.x.lessThan(1)).and(T.y.greaterThan(0)).and(T.y.lessThan(1)),z(1),z(0)).mul(z(1).sub(f)):z(0),k=w&&T?G(w.texture,T):null,j=k?k.g.mul(E):z(0),M=G(i.cuts,u),N=w&&T?G(w.cuts,T):null,P=x.add(j),ee=M.r.mul(f).add(N?N.r.mul(E):z(0)),te=R(P.greaterThan(.004),A(ee.div(c(P,1/255)),1).mul(40),z(1)).toVar(),ne=H(s.x.add(D(s.mul(.02).add(7)).mul(18)),s.y.negate().add(D(s.mul(.02).add(13)).mul(18))),I=z(jo);for(let e of[i.canopy.stems,i.canopy.skyline,i.canopy.far,i.canopy.near]){if(!e)continue;let t=H(ne.x.sub(e.west).div(e.spacing).add(.5).div(e.columns),ne.y.sub(e.south).div(e.spacing).add(.5).div(e.rows)),n=R(t.x.greaterThan(0).and(t.x.lessThan(1)).and(t.y.greaterThan(0)).and(t.y.lessThan(1)),z(1),z(0)),r=G(e.texture,t),i=F(.3,.9,r.g).mul(n);I=W(I,A(r.r.div(c(r.g,1/255)),1),i)}let ie=i.cover?zi(i.cover,ne.add(H(D(s.mul(.09).add(3)),D(s.mul(.09).add(5))).mul(5))).toVar():Re(0,0,0,0),oe=ie.x,se=ie.y,ce=ie.z,le=ie.w,L=i.cover?.burn?Bi(i.cover,ne.add(H(D(s.mul(.09).add(3)),D(s.mul(.09).add(5))).mul(5)),e.coverGrade.viewYear):null,ue=L?L.share.toVar():z(0),de=L?L.age.toVar():z(0),fe=L?L.rocky.toVar():z(0),pe=i.cover?.sea?Vi(i.cover,H(s.x,s.y.negate())).toVar():z(0),me=et(z(1).sub(le.mul(1-Si[yi.rock])).sub(ce.mul(1-Si[yi.herb])).sub(se.mul(1-Si[yi.shrub])).sub(oe.mul(1-Si[yi.sparse])).sub(ue),0,1),he=z(1).sub(g(z(1).sub(et(I.mul(me),0,1)),pa)).mul(z(1).sub(j)).toVar(),B=F(.55,.93,_.y),ge=D(s.mul(.07)).mul(.5).add(.5),ye=D(s.mul(.45).add(3)).mul(.5).add(.5),xe=D(s.mul(1.7).add(9)).mul(.5).add(.5),Se=et(a.mul(B.mul(.8).add(.25).mul(W(z(1),z(.5),y)).add(x.mul(.3)).sub(ye.mul(.25)).add(.12)),0,1).toVar(),Ce=H(0).toVar();o.colorNode=p(()=>{let n=ae.sub(Ze).length().toVar(),a=s.div(Do).toVar(),o={x:a.dFdx().toVar(),y:a.dFdy().toVar()},l=z(1).sub(F(Ao*.6,Ao,n)).toVar(),u=et(W(z(.25),z(.95),b).mul(z(1).sub(S.add(C))).add(x.mul(-.1)),0,1).toVar(),p=(e,n,i)=>G(r.needles,e.mul(Oo)).level(d(c(t(re(n).mul(re(i))).mul(Oo*Eo),1))),m=e=>R(e.r.greaterThan(.003).and(e.a.sub(.1).div(.9).lessThan(u)),z(1),z(0)),h=jt(r.height,a,o.x,o.y,ko,(e,t,n,i)=>{let a=p(t,n,i);return c(G(r.height,t).grad(n,i).r,a.r.mul(m(a)))},l.mul(z(1).sub(Se))),y=G(r.map,h).grad(o.x,o.y).rgb.mul(2),w=y.mul(z(.5).div(y.add(.25)).min(1.2)),T=G(r.height,h).grad(o.x,o.y).r,E=G(r.normal,h).grad(o.x,o.y).xyz.mul(2).sub(1),O=p(h,o.x,o.y),k=W(m(O).mul(R(O.r.greaterThan(T),z(1),z(0))),u.mul(.85),z(1).sub(l)),A=W(O.a,z(.6),z(1).sub(l)),M=q(.22,.125,.07).mul(W(z(.55),z(1.1),A)).mul(be(A.mul(37.1)).mul(.3).add(.85)),N=W(w,M,k).toVar(),P=F(.5,.72,ge.mul(.7).add(ye.mul(.3))).mul(.55).mul(z(1).sub(k.mul(.7)));N.assign(W(N,q(.05,.095,.03).mul(xe.mul(.3).add(.85)),P));let ee=W(q(.11,.14,.05),q(.19,.2,.09),ge).mul(xe.mul(.3).add(.85)),ne=W(w,ee,F(.3,.7,ye.mul(.6).add(.4)).mul(.75)),I=W(ne,N,b).toVar(),ie=w.mul(q(1.08,1,.92)),me=q(.2,.18,.1).mul(xe.mul(.4).add(.75)),B=q(.3,.24,.17).mul(xe.mul(.25).add(.85)),_e=D(s.mul(6.3)).mul(.5).add(.5),ve=W(W(ie,me,F(.35,.75,ye.mul(.6).add(_e.mul(.4))).mul(.6)),B,F(.66,.82,ge).mul(.45)),we=t(re(s.dFdx()).mul(re(s.dFdy()))).max(.01).toVar(),V=(e,t)=>D(s.mul(e).add(t)).mul(z(1).sub(F(.2,.45,we.mul(e)))),U=(e,t)=>et(e.add(t.mul(z(1).sub(v(e.mul(2).sub(1)).mul(.6)))),0,1),Te=V(.55,21),Ee=V(.14,33),De=V(.055,37),Oe=D(s.mul(.03).add(41)),ke=q(.17,.12,.078).mul(Te.mul(.12).add(1)),Ae=q(.175,.152,.122).mul(Te.mul(.18).add(.95)),je=W(ke,Ae,U(z(.45),Ee.mul(.6).add(De.mul(.6)).add(Te.mul(.3)))).mul(De.mul(.12).add(Ee.mul(.08)).add(Oe.mul(.05)).add(1)).toVar();je.assign(W(ve,je,F(Ao*.5,Ao*1.4,n)));let Me=oa,Ne=F(Me.shrubStart,Me.shrubFull,te).mul(sa).add(F(Me.shrubFull,Me.greenFull,te).mul(1-sa)).mul(1-ca).add(ca),Pe=W(q(.045,.072,.03),q(.07,.095,.04),F(-.3,.5,De)).mul(Te.mul(.2).add(Ee.mul(.12)).add(1)),Fe=W(je,Pe,U(Ne,Ee.mul(.6).add(De.mul(.5)).add(Oe.mul(.15)))),Ie=q(.05,.082,.037).mul(V(.3,51).mul(.3).add(V(.07,53).mul(.25)).add(De.mul(.1)).add(1)),Le=W(Fe,Ie,F(Me.standStart,Me.standFull,te)).toVar(),{q:Re,foot:ze,dist:Ve}=Ki(),He=Zi(ae,ze,Ve,{px:1,minCell:.3,offset:131}).mul(.8).add(Zi(ae,ze,Ve,{px:2.6,minCell:1.2,offset:137}).mul(.3)).toVar(),Ue=e=>q(e[0],e[1],e[2]),K=Ee.mul(.5).add(De.mul(.5)).add(Oe.mul(.3)),We=W(W(Ue(fa.base),Ue(fa.dark),F(.35,.9,He.negate()).mul(.65)),Ue(fa.light),F(.3,.85,He).mul(.7)).mul(K.mul(.07).add(1)),Ge=e.coverGrade.via.mul(z(1).sub(F(fa.maxAge,fa.maxAge+fa.fade,te)));Le.assign(W(Le,We,Ge)),I.assign(W(I,W(Le,M,k.mul(.6).mul(l)),x));let Ke=z(1).sub(F(.6,.8,_.y)).toVar(),qe=V(.022,101),J=V(.09,103),Je=V(.35,107),Ye=V(1.4,109),Xe=W(q(.4,.36,.27),q(.5,.455,.34),F(-.5,.6,qe.mul(.6).add(J.mul(.4)))),Qe=z(1).sub(F(.2,.45,we.mul(.1))),$e=D(q(s.x.mul(.1),ae.y.mul(.012),s.y.mul(.1)).add(31)).mul(Qe),tt=F(.72,.95,z(1).sub(v(V(.03,113)))),nt=et(tt.mul(.3).add($e.mul(.5).add(.5).mul(Ke).mul(.3)),0,.6),Y=U(z(.12).mul(z(1).sub(Ke.mul(.5))),Je.mul(.5).add(Ye.mul(.4)).sub(.25)),rt=q(.48,.44,.34).mul(Ye.mul(.12).add(Je.mul(.08)).add(1)),X=Xe.mul(J.mul(.08).add(Je.mul(.1)).add(Ye.mul(.08)).add(1)).mul(z(1).sub(nt)).mul(W(z(1),z(.86),Ke)),it=W(W(rt,X,F(.15,.6,Ke)),q(.05,.065,.035),Y),at=W(q(.15,.18,.055),q(.24,.21,.11),F(-.35,.5,qe.mul(.4).add(J.mul(.5)).add(Je.mul(.3)))).mul(Je.mul(.1).add(Ye.mul(.1)).add(1)),ot=F(.35,.75,Je.mul(.6).add(Ye.mul(.4)).mul(.5).add(.5)),st=W(W(q(.05,.062,.03),q(.075,.088,.042),F(-.4,.5,J)).mul(W(z(1),z(.6),ot.mul(.6))),at.mul(.8),F(.45,.8,qe.mul(.5).add(J.mul(.5))).mul(.25)),ct=W(at.mul(q(1.05,1,.95)),Xe.mul(.85),F(.2,.7,J.mul(.5).add(.5)).mul(.3)),lt=et(le.add(ce).add(se),0,1).toVar(),ut=Wi(it.mul(le).add(at.mul(ce)).add(st.mul(se)).div(c(lt,.001)),e.coverGrade).toVar(),dt=Wi(ct,e.coverGrade),ft=z(1).sub(x);I.assign(W(I,dt,oe.mul(z(1).sub(b.mul(.7))).mul(.85).mul(ft))),I.assign(W(I,ut,le.add(ce.add(se).mul(z(1).sub(b.mul(.6)))).min(1).mul(ft)));let pt=$r,mt=Zr,ht=e=>q(e[0],e[1],e[2]),gt=W(ht(pt.ash),ht(pt.ashGrey),F(.1,.7,J.mul(.5).add(Je.mul(.5)).mul(.5).add(.5)).mul(.6)),_t=W(ht(pt.herb),ht(pt.herbDry),F(-.3,.6,qe.mul(.5).add(J.mul(.4)).add(Je.mul(.2)))).mul(Je.mul(.1).add(Ye.mul(.1)).add(1)),Z=U(F(mt.shrubStart,mt.shrubFull,de),J.mul(.5).add(Je.mul(.4)).add(qe.mul(.3))),vt=Wi(W(W(W(gt,_t,F(0,mt.herbFull,de)),ht(pt.shrub).mul(Je.mul(.15).add(1)),Z),Ie,F(mt.regenStart,mt.regenFull,de)),e.coverGrade).toVar();I.assign(W(I,vt,ue.mul(ft)));let yt=Wi(it.mul(.85),e.coverGrade);I.assign(W(I,yt,fe.mul(ft).mul(z(1).sub(b.mul(.45)))));let bt=q(.4,.39,.36).mul(xe.mul(.3).add(.8)),xt=W(q(.44,.33,.21).mul(ye.mul(.25).add(.85)),bt,F(.4,.7,D(s.mul(.9)).mul(.5).add(.5))),St=W(q(.38,.35,.3),w.mul(1.4),.35).mul(xe.mul(.2).add(.9));I.assign(W(I,xt,S)),I.assign(W(I,St,C.mul(z(1).sub(S))));let Ct=Ji(Re,ze,Ve,{px:1.1,stretch:5,minCell:4,offset:61}),wt=Ji(Re,ze,Ve,{px:3,stretch:4,minCell:10,offset:71}),Tt=V(.055,75),Et=D(s.mul(.012).add(81)),Dt=D(s.mul(.0035).add(91)),Ot=U(he,Ct.mul(.7).add(wt.mul(.35)).add(Tt.mul(.2))),kt=W(q(.05,.08,.04),q(.08,.105,.05),F(.1,.8,Dt).mul(.5)).mul(Et.mul(.08).add(1)).mul(wt.mul(.12).add(Tt.mul(.06)).add(1)),At=W(ne.mul(.75),q(.14,.13,.105).mul(De.mul(.15).add(Oe.mul(.1)).add(1)),.55),Mt=W(W(At,ne.mul(.35),F(0,.6,he)),dt,oe),Nt=Ji(Re,ze,Ve,{px:1,stretch:6,minCell:2,offset:151}).mul(.6).add(Ji(Re,ze,Ve,{px:2.5,stretch:5,minCell:6,offset:157}).mul(.4)).mul(F(800,2500,n)).mul(.14).add(1).toVar(),Pt=ut.mul(W(Nt,z(1),et(le.div(c(lt,.001)),0,1))),Ft=W(W(W(Mt.mul(Nt),yt.mul(.85),fe),kt,Ot),Pt,lt).toVar();if(L){let t=F(.05,.5,Ji(Re,ze,Ve,{px:1,stretch:7,minCell:3,offset:141}).negate());Ft.assign(W(Ft,W(vt.mul(.9),Wi(ht(pt.snag),e.coverGrade),t.mul(.5)),ue))}if(e.farGrade){let t=e.farGrade,r=Be(Ft,q(.2126,.7152,.0722));Ft.assign(W(Ft,W(q(r,r,r),Ft,t.chroma).mul(t.tint),F(t.from,t.to,n)))}if(I.assign(W(W(Ft,Le,j),I,f)),i.cover?.sea){let t=z(1).sub(et(Ze.sub(ae).normalize().y,0,1)),n=Wi(W(q(.05,.08,.115),q(.2,.27,.36),g(t,8)),e.coverGrade);I.assign(W(I,n,pe))}I.assign(I.mul(z(1).sub(e.wet.mul(.35))));let It=D(s.mul(.9).add(5)).mul(.5).add(.5),Lt=W(q(.58,.62,.7),q(.72,.74,.78),F(.2,.7,Se)).mul(ye.mul(.1).add(It.mul(.06)).add(.88));I.assign(W(I,Lt,Se));let Rt=W(E,q(O.g.mul(2).sub(1),O.b.mul(2).sub(1),.5),k.mul(l));return Ce.assign(H(Rt.x,Rt.y.negate()).mul(l.mul(.8).mul(z(1).sub(Se)).mul(f))),I})();let we=_.add(q(Ce.x,0,Ce.y)).normalize();o.normalNode=_e.mul(Re(we,0)).xyz.normalize(),o.roughnessNode=W(W(W(z(.95),z(.55),e.wet),z(.8),Se),z(.35),pe);let V=z(1).sub(c(h.mul(f).mul(.6),z(1).sub(f).mul(he).mul(.4)));return o.receivedShadowNode=O(e.fadeShadow(V)),o}var Io=(e,t,n=.85)=>W(e,q(.7,.73,.78),et(t.mul(F(.35,.8,_.y)).mul(n),0,1));async function Lo(e,t,n){let r=e.debris;if(!r?.count)return null;let i=r.fields.length,a=r.fields.indexOf(`x`),s=r.fields.indexOf(`y`),c=r.fields.indexOf(`z`),l=r.fields.indexOf(`footprint`),u=fn(0),d=[],m=[],g=[],_=new it,v=new h,y=new o,b=new o,x=(e,n,r,i,a)=>(_.setFromEuler(v.set((u()-.5)*.3,u()*Math.PI*2,Math.PI/2+(u()-.5)*.35,`YXZ`)),new Xe().compose(b.set(e,t(e,n)+i+r,n),_,y.set(i,a,i)));for(let e=0;e<r.count;e++){let n=e*i,o=r.data[n+a],f=-r.data[n+s],p=Math.max(1,l>=0?r.data[n+l]:3);u=fn(dn(r.data[n+a],r.data[n+s]));let h=Number.isFinite(r.data[n+c])&&c>=0?Math.min(r.data[n+c],t(o,f)):t(o,f),S=.12+p*(.03+u()*.05);_.setFromEuler(v.set(0,u()*Math.PI*2,0)),d.push(new Xe().compose(b.set(o,h-.06,f),_,y.set(p*.5,S,p*(.3+u()*.18))));let C=1+Math.floor(u()*Math.min(4,p*.8));for(let e=0;e<C;e++){let e=p*(.5+u()*.6)+1,t=.07+u()*.13;m.push(x(o+(u()-.5)*p*.7,f+(u()-.5)*p*.7,u()<.5?S*(.3+u()*.5):0,t,e))}let w=8+Math.round(p*4);for(let e=0;e<w;e++){let e=u()*Math.PI*2,t=Math.sqrt(u())*p*.75,n=1-t/(p*.75);g.push(x(o+Math.cos(e)*t,f+Math.sin(e)*t,S*n*(.4+u()*.7),.015+u()*.035,.6+u()*2.4))}}let C=new Je;C.name=`debris`;let w=new ve({roughness:1,metalness:0});w.colorNode=p(()=>{let e=ae,t=D(q(e.x.mul(7),e.y.mul(3),e.z.mul(7))).mul(.5).add(.5),r=F(.35,.6,D(e.mul(14)).mul(.5).add(.5)),i=W(q(.05,.04,.03),W(q(.12,.095,.07),q(.17,.14,.105),t),r.mul(.7).add(.3));return Io(W(i,q(.22,.1,.045).mul(r.mul(.6).add(.4)),F(.5,.8,D(e.xz.mul(.7))).mul(.6)),n)})();let T=new ye(1,20,6,0,Math.PI*2,0,Math.PI/2),E=T.attributes.position,O=fn(77),k=Array.from({length:7},()=>[O()*Math.PI*2,1+Math.floor(O()*4),O()*.14]);for(let e=0;e<E.count;e++){let t=E.getX(e),n=E.getY(e),r=E.getZ(e),i=Math.atan2(r,t),a=1+k.reduce((e,[t,r,a])=>e+Math.sin(i*r+t+n*5)*a,0);E.setXYZ(e,t*a,n*(.6+.6*a*O()),r*a)}T.computeVertexNormals();let A=new P(T,w,d.length);d.forEach((e,t)=>A.setMatrixAt(t,e));let j=await Rn(`pine`),M=Math.round(Math.sqrt(j.px.length/4)),N=new S(new Uint8Array(j.px.buffer.slice(0)),M,M);N.colorSpace=Ae,N.wrapS=N.wrapT=ze,N.magFilter=V,N.minFilter=Y,N.generateMipmaps=!0,N.needsUpdate=!0;let ee=e=>{let t=new ve({roughness:.92,metalness:0});return t.colorNode=p(()=>{let t=Ue(`position`,`vec3`),r=Ue(`instanceLength`,`float`),i=G(N,H(xe().x,t.y.mul(r).mul(.35))).rgb.mul(q(.75,.68,.62)),a=W(i,q(.32,.3,.27),z(e)),o=F(.49,.5,t.y.abs()).mul(F(.7,.9,Ue(`normal`,`vec3`).y.abs()));return Io(W(a,q(.6,.48,.32),o),n,.7)})(),t},te=(e,t,n)=>{let r=new f(1,1,1,t,1),i=new Float32Array(e.length);e.forEach((e,t)=>i[t]=new o().setFromMatrixColumn(e,1).length()),r.setAttribute(`instanceLength`,new L(i,1));let a=new P(r,ee(n),e.length);return e.forEach((e,t)=>a.setMatrixAt(t,e)),a},ne=te(m,10,.15),I=te(g,5,.35);for(let e of[A,ne,I])e.instanceMatrix.needsUpdate=!0,e.castShadow=e.receiveShadow=!0,e.layers.enable(1),e.computeBoundingSphere(),C.add(e);return C}function Ro(e,t=30){let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)for(let e of t)for(let t of e)n=Math.min(n,t[0]),r=Math.max(r,t[0]),i=Math.min(i,t[1]),a=Math.max(a,t[1]);n-=5,r+=5,i-=5,a+=5;let o=Math.max(16,Math.min(512,Math.ceil(Math.max(r-n,a-i)/2))),s=[];for(let t of e)for(let e of t)for(let t=0;t<e.length;t++){let n=[...e[t],...e[(t+1)%e.length]];s.push(n[0],n[1],n[2],n[3])}let c=s.length/4,l=Math.max(1,Math.floor((r-n)/t)+1),u=Math.max(1,Math.floor((a-i)/t)+1),d=(e,n,r)=>Math.min(r-1,Math.max(0,Math.floor((e-n)/t))),f=e=>{let o=s[e*4],c=s[e*4+1],f=s[e*4+2],p=s[e*4+3];if(!(Number.isFinite(o)&&Number.isFinite(c)&&Number.isFinite(f)&&Number.isFinite(p)))return[0,l-1,0,u-1];let m=Math.min(o,f)-t,h=Math.max(o,f)+t,g=Math.min(c,p)-t,_=Math.max(c,p)+t;return h<n-t||m>r+t||_<i-t||g>a+t?null:[Math.max(0,d(m,n,l)-1),Math.min(l-1,d(h,n,l)+1),Math.max(0,d(g,i,u)-1),Math.min(u-1,d(_,i,u)+1)]},p=new Uint32Array(l*u+1),m=[];for(let e=0;e<c;e++){let t=f(e);if(m.push(t),t)for(let e=t[2];e<=t[3];e++)for(let n=t[0];n<=t[1];n++)p[e*l+n+1]++}for(let e=0;e<l*u;e++)p[e+1]+=p[e];let h=new Uint32Array(p[l*u]),g=p.slice(0,l*u);for(let e=0;e<c;e++){let t=m[e];if(t)for(let n=t[2];n<=t[3];n++)for(let r=t[0];r<=t[1];r++)h[g[n*l+r]++]=e}let _=new Uint8Array(o*o*4);for(let e=0;e<o;e++){let c=i+(e+.5)/o*(a-i),f=d(c,i,u);for(let i=0;i<o;i++){let a=n+(i+.5)/o*(r-n),u=f*l+d(a,n,l),m=t*t;for(let e=p[u];e<p[u+1];e++){let n=h[e]*4,r=s[n],i=s[n+1],o=s[n+2],l=s[n+3];if(Math.min(r,o)-a>t||a-Math.max(r,o)>t||Math.min(i,l)-c>t||c-Math.max(i,l)>t)continue;let u=o-r,d=l-i,f=u*u+d*d,p=f>0?Math.max(0,Math.min(1,((a-r)*u+(c-i)*d)/f)):0;m=Math.min(m,(r+p*u-a)**2+(i+p*d-c)**2)}_[(e*o+i)*4]=Math.round(Math.sqrt(m)/t*255),_[(e*o+i)*4+3]=255}}return{px:_,size:o,west:n,south:i,east:r,north:a}}function zo(){let e=Ot(7,8,4),t=new Float32Array(65536);for(let n=0;n<256;n++)for(let r=0;r<256;r++)t[n*256+r]=e(r/256,n/256);let n=new Uint8Array(262144);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=(t[e*256+(r+1)%256]-t[e*256+(r+256-1)%256])*18,a=(t[(e+1)%256*256+r]-t[(e+256-1)%256*256+r])*18,o=Math.hypot(i,a,1);n.set([(-i/o*.5+.5)*255,(-a/o*.5+.5)*255,(1/o*.5+.5)*255,255],(e*256+r)*4)}let r=new S(n,256,256);return r.wrapS=r.wrapT=ze,r.magFilter=V,r.minFilter=Y,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Bo=Number(new URLSearchParams(location.search).get(`blursign`)??1),Vo=e=>e>0?.003+.00512*e:0;function Ho(e,t=30){let{px:n,size:r,west:i,south:a,east:o,north:s}=Ro(e,t),c=new S(n,r,r);return c.magFilter=c.minFilter=V,c.needsUpdate=!0,{texture:c,west:i,south:a,east:o,north:s}}function Uo(e,t,n){let r=(e.water??[]).filter(e=>Array.isArray(e?.rings)&&e.rings[0]?.length>=3);if(!r.length)return null;let i=zo(),a=new Map;for(let[e,n]of r.entries()){let r=n.rings[0],i=Math.round(t[e]*10)/10,o=(e,t)=>(e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t),s=o(r,new he);for(let e of n.rings.slice(1))e.length>=3&&s.holes.push(o(e,new $e));a.has(i)||a.set(i,{shapes:[],rings:[]}),a.get(i).shapes.push(s),a.get(i).rings.push(n.rings.filter(e=>e.length>=3))}let s=new Je;s.name=`water`;let c=K(n.sunDir.clone()),l=K(new o(n.sunColour.r,n.sunColour.g,n.sunColour.b)),u=new w(862762),d=K(new o(u.r,u.g,u.b)),f={slope:K(0),via:K(1),photoGain:K(Wo.gain),photoSkyGain:K(Wo.skyGain),photoOffset:K(new o(...Wo.offset)),photoDiffuse:K(Wo.diffuse),photoScatter:K(Wo.scatter),photoDistortion:K(Wo.distortion)},p=[];for(let[e,{shapes:t,rings:n}]of a){let r=new ct(t,4),a=Ho(n),o=new Ne(r,Go(i,c,l,d,f,a,e=>o.add(e),e=>p.push(e)));o.rotation.x=-Math.PI/2,o.position.y=e,o.receiveShadow=!0,o.name=`water-${e}`,s.add(o)}return{group:s,u:f,levels:a.size,update:()=>{c.value.copy(n.sunDir),l.value.set(n.sunColour.r,n.sunColour.g,n.sunColour.b)},setLook:e=>{f.slope.value=Math.sqrt(Vo(e.windMs)),f.via.value=+(e.look===`via`);for(let t of p)t.resolutionScale=e.full?1:.5}}}var Wo={gain:.85,skyGain:.027,offset:[.014,.033,.003],diffuse:.087,scatter:2.5,distortion:.017};function Go(e,t,n,r,i,a,o,s){let l=new pt,u=G(e),d=n,f=r,h=(e=>{let t=le(J(e,103),H(J(Me,17),J(Me,29))),n=J(e,107).sub(H(J(Me,-19),J(Me,31))),r=le(J(e,H(897,983)),H(J(Me,101),J(Me,97))),i=nt(J(e,H(1091,1027)),H(J(Me,109),J(Me,-113)));return u.sample(t).add(u.sample(n)).add(u.sample(r)).add(u.sample(i)).mul(.5).sub(1)})(ae.xz.mul(56)),_=C(q(h.x.mul(i.slope.div(.35)),1,h.y.mul(i.slope.div(.35)))),v=Ze.sub(ae),y=C(v),b=C(ce(t.negate(),_)),x=c(0,Be(y,b)),S=d.mul(g(x,c(z(60),z(2).div(c(i.slope.mul(i.slope),1e-4))))).mul(i.slope.greaterThan(0).select(z(2),z(.6))),w=d.mul(c(Be(t,_),0)).mul(.5),E=re(v),D=_.xz.mul(W(i.photoDistortion,z(.001),i.via).add(z(1).div(E))).mul(i.slope.mul(4)),O=H(ae.x.sub(a.west).div(a.east-a.west),ae.z.negate().sub(a.south).div(a.north-a.south)),k=G(a.texture,O).r.mul(30);return l.colorNode=p(()=>{let e=m({resolutionScale:.5,depth:!0});e.reflector.bounces=!1,s(e.reflector),e.uvNode=e.uvNode.add(D),o(e.target);let n=i.slope.mul(Bo*.05).div(c(E.div(400),1)),r=e.getDepthNode(),a=t=>{let a=t?m({reflector:e.reflector}):e,o=t?e.uvNode.add(H(0,n.mul(t))):e.uvNode;t&&(a.uvNode=o);let s=(t?r.sample(o):r).r.greaterThanEqual(.99999),c=F(.8,2,Be(a.rgb,q(.2126,.7152,.0722)));return{rgb:a.rgb,photo:a.rgb.mul(s.select(i.photoSkyGain,W(i.photoGain,i.photoSkyGain,c)))}},l=[a(0),a(1),a(2),a(3),a(4)],u=[.3,.25,.2,.15,.1],p=e=>l.reduce((t,n,r)=>t?t.add(n[e].mul(u[r])):n[e].mul(u[r]),null),h=p(`rgb`),v=c(Be(y,_),0),b=z(.02),x=T(g(z(1).sub(v),5),z(1).sub(b)).add(b),C=f.mul(c(0,Be(_,y))),O=w.mul(W(i.photoDiffuse,z(.3),i.via)).add(C.mul(W(i.photoScatter,z(1),i.via))),A=q(.16,.2,.25),j=p(`photo`).add(i.photoOffset),M=W(j,W(h.mul(.78),A.mul(Be(h,q(.3,.59,.11)).mul(1.4)),.3),i.via),N=O.mul(z(1).sub(x)).add(M.add(S).mul(x)).toVar(),P=z(1).sub(F(0,6,k));N.assign(N.mul(W(z(1),z(.72),P)));let ee=q(.42,.35,.25).mul(d.mul(c(t.y,.2)).mul(.35).add(.25));return N.assign(W(N,ee,z(1).sub(F(.6,2.2,k)).mul(i.via))),N})(),l}var Ko={ground:`bare`,weather:`clear`},qo=[`bare`,`snow`],Jo=[`clear`,`overcast`,`rain`,`snow`];function Yo(e){if(!e)return null;let t=e=>e==null||e===``||!Number.isFinite(Number(e))?void 0:Number(e),n=typeof e.dateTime==`string`&&!Number.isNaN(Date.parse(e.dateTime))?e.dateTime:void 0,r=typeof e.utc==`string`&&!Number.isNaN(Date.parse(e.utc))?e.utc:void 0,i=typeof e.timeZone==`string`&&Xo(e.timeZone)?e.timeZone:void 0,a=e.sun===`true`?`true`:`daylight`,o=qo.includes(e.ground)?e.ground:`bare`,s=Jo.includes(e.weather)?e.weather:`clear`,c=e.sunPosition,l=t(c?.elevationDegrees),u=t(c?.azimuthDegrees),d=l!==void 0&&u!==void 0?{elevationDegrees:l,azimuthDegrees:u}:void 0,f=t(e.cloudCover),p=t(e.visibilityKm),m=f===void 0?void 0:Math.min(1,Math.max(0,f)),h=p!==void 0&&p>0?p:void 0,g=t(e.windMs),_=g===void 0?void 0:Math.min(20,Math.max(0,g)),v=e.look===`photo`?`photo`:e.look===`via`?`via`:void 0,y=t(e.exposureStops),b=y===void 0?void 0:Math.min(2,Math.max(-1,y));return{dateTime:n,timeZone:i,utc:r,sun:a,latitude:t(e.latitude),longitude:t(e.longitude),sunPosition:d,ground:o,weather:s,cloudCover:m,visibilityKm:h,windMs:_,look:v,exposureStops:b}}function Xo(e){try{return new Intl.DateTimeFormat(`en-US`,{timeZone:e}),!0}catch{return!1}}function Zo(e,t){let n=Date.parse(`${e}Z`),r=e=>{let n=Object.fromEntries(new Intl.DateTimeFormat(`en-US`,{timeZone:t,hourCycle:`h23`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}).formatToParts(new Date(e)).map(e=>[e.type,e.value]));return Date.UTC(+n.year,n.month-1,+n.day,+n.hour,+n.minute,+n.second)-Math.floor(e/1e3)*1e3},i=n-r(n);return i=n-r(i),new Date(i)}function Qo(e){return e.utc?new Date(e.utc):e.dateTime?!/(?:Z|[+-]\d{2}(?::?\d{2})?)$/i.test(e.dateTime)&&/T\d/.test(e.dateTime)&&e.timeZone&&!Number.isNaN(Date.parse(`${e.dateTime}Z`))?Zo(e.dateTime,e.timeZone):new Date(e.dateTime):null}function $o(e){let t=e.get(`env`);if(t)try{return Yo(JSON.parse(t))}catch{return null}let n=[`dateTime`,`utc`,`timeZone`,`sun`,`latitude`,`longitude`,`ground`,`weather`,`cloudCover`,`visibilityKm`,`windMs`,`look`];return n.some(t=>e.has(t))?Yo(Object.fromEntries(n.map(t=>[t,e.get(t)??void 0]))):null}function es(e,t,n){let r=Math.PI/180,i=(e.getTime()/864e5+2440587.5-2451545)/36525,a=((280.46646+i*(36000.76983+i*3032e-7))%360+360)%360,o=357.52911+i*(35999.05029-1537e-7*i),s=.016708634-i*(42037e-9+1.267e-7*i),c=Math.sin(o*r)*(1.914602-i*(.004817+14e-6*i))+Math.sin(2*o*r)*(.019993-101e-6*i)+Math.sin(3*o*r)*289e-6,l=125.04-1934.136*i,u=a+c-.00569-.00478*Math.sin(l*r),d=23+(26+(21.448-i*(46.815+i*(59e-5-i*.001813)))/60)/60+.00256*Math.cos(l*r),f=Math.asin(Math.sin(d*r)*Math.sin(u*r)),p=Math.tan(d*r/2)**2,m=4/r*(p*Math.sin(2*a*r)-2*s*Math.sin(o*r)+4*s*p*Math.sin(o*r)*Math.cos(2*a*r)-.5*p*p*Math.sin(4*a*r)-1.25*s*s*Math.sin(2*o*r)),h=(((e.getUTCHours()*60+e.getUTCMinutes()+e.getUTCSeconds()/60+m+4*n)%1440+1440)%1440/4-180)*r,g=t*r,_=Math.min(1,Math.max(-1,Math.sin(g)*Math.sin(f)+Math.cos(g)*Math.cos(f)*Math.cos(h)));return{elevation:90-Math.acos(_)/r,azimuth:((Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(g)-Math.tan(f)*Math.cos(g))/r+180)%360+360)%360}}var ts={elevation:50,azimuth:200};function ns(e,t){if(e.sunPosition)return{elevation:e.sunPosition.elevationDegrees,azimuth:e.sunPosition.azimuthDegrees};let n=Qo(e);if(!n)return ts;let r=e.latitude??t?.lat,i=e.longitude??t?.lng;return r===void 0||i===void 0?ts:es(n,r,i)}var rs=e=>e-Math.floor(e);function is(e,t){let n=rs(e*.1031),r=rs(t*.103),i=rs(e*.0973),a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,[rs((n+r)*i)*2-1,rs((n+i)*r)*2-1]}function as(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=e=>e*e*e*(e*(e*6-15)+10),s=o(i),c=o(a),l=(e,t)=>{let[o,s]=is(n+e,r+t);return o*(i-e)+s*(a-t)},u=l(0,0),d=l(1,0),f=l(0,1),p=l(1,1);return((u+(d-u)*s)*(1-c)+(f+(p-f)*s)*c)*1.6}function os(e,t){let n=0,r=1;for(let i=0;i<4;i++)n+=r*as(e,t),r*=.5,e*=2,t*=2;return n}var ss=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},cs={scale:2e-4,density:.4,elevation:.5},ls=(()=>{let e=6e3,t=[],n=Math.PI*(3-Math.sqrt(5));for(let r=0;r<e;r++){let i=(r+.5)/e,a=Math.sqrt(1-i*i),o=r*n;t.push([Math.cos(o)*a,i,Math.sin(o)*a])}return t})();function us(e,t,n=cs){if(!(e[1]>0)||!(t>0))return 0;let r=1+-.9*n.elevation,i=e[0]/(e[1]*r)*n.scale,a=e[2]/(e[1]*r)*n.scale,o=Math.min(1,Math.max(0,os(i*1e3,a*1e3)*.7+.5)),s=as(i*300,a*300)*.37+.5,c=1-Math.min(1,Math.max(0,t+(s-.5)*.6)),l=ss(0,.03+.06*n.elevation,e[1]),u=Math.max(0,o-c);return(1-Math.exp(-u*n.density*12))*l}function ds(e,t=cs){if(!(e>0))return 0;let n=0;for(let r of ls)n+=us(r,e,t);return n/ls.length}var fs=ds(1),ps=new Map;function ms(e){let t=cs.density;if(!(e>0))return{coverage:0,density:t};let n=Math.round(Math.min(1,e)*1e3),r=ps.get(n);if(r)return r;let i=(t,n,r)=>{for(let i=0;i<18;i++){let i=(n+r)/2;t(i)<e?n=i:r=i}return(n+r)/2},a=e<fs?{coverage:i(e=>ds(e),0,1),density:t}:{coverage:1,density:i(e=>ds(1,{...cs,density:e}),t,40)};return ps.set(n,a),a}var hs=e=>3.912/(Math.max(.01,e)*1e3),gs=18e3,_s=new URLSearchParams(location.search),vs=Number(_s.get(`smap`)??4096),ys=Number(_s.get(`shalf`)??220),bs=60,xs={clear:{sky:`clear`,grey:new w(.62,.66,.7),sun:3.2,hemi:1.3,shadows:!0,visibilityKm:50,exposure:.9,rays:!0},overcast:{sky:`grey`,grey:new w(.58,.61,.64),sun:.35,hemi:2.5,shadows:!1,visibilityKm:25,exposure:1,rays:!1},rain:{sky:`grey`,grey:new w(.42,.45,.48),sun:.2,hemi:2.3,shadows:!1,visibilityKm:8,exposure:1.05,rays:!1},snow:{sky:`grey`,grey:new w(.7,.72,.75),sun:.25,hemi:2.6,shadows:!1,visibilityKm:3,exposure:1,rays:!1}},Ss=.18,Cs=1e3,ws=Number(new URLSearchParams(location.search).get(`viaaerial`)??120),Ts=.97;function Es(e,t,n=0){let a=Math.max(gs,n),s=new bt;s.scale.setScalar(a),s.turbidity.value=2.4,s.rayleigh.value=1.6,s.mieCoefficient.value=.003,s.mieDirectionalG.value=.78,s.cloudCoverage.value=.18,s.cloudSpeed.value=0,s.material.fog=!1,s.renderOrder=2;let l=K(new w(.5,.53,.56)),u=K(new w(.62,.65,.68)),d=new st({side:1,depthWrite:!1,fog:!1});d.colorNode=W(u,l,F(-.05,.6,i.normalize().y));let f=new Ne(new ye(1,32,16),d);f.scale.setScalar(a*.98),f.renderOrder=2,f.frustumCulled=!1,e.add(s,f);let m=new De,h=new bt;for(let e of[`turbidity`,`rayleigh`,`mieCoefficient`,`mieDirectionalG`,`cloudCoverage`,`cloudSpeed`])h[e].value=s[e].value;h.scale.setScalar(100);let g=new Ne(f.geometry,d);g.scale.setScalar(98),m.add(h,g);let _=new Ee(64,{type:y,generateMipmaps:!0,minFilter:Y}),b=new M(1,1e3,_),x=K(hs(50)),S=K(1.2),C=e=>{let t=e.sub(Ze),n=at(_.texture,q(t.x,re(t.xz).mul(.02).add(.001),t.z).normalize()).level(z(2)).rgb,r=c(Be(n,q(.2126,.7152,.0722)),1e-4);return n.mul(A(z(1),S.div(r)))},T=K(0),E=e=>z(1).sub(je(x.negate().mul(c(re(e.sub(Ze)).sub(T),0))));e.fogNode=Z(C(ae),E(ae));let D=new ue(12375020,4867634,1.3),O=new r(16773596,3.2);O.castShadow=!0,O.shadow.mapSize.set(vs,vs),O.shadow.camera.layers.set(1);for(let e of[D,O])e.layers.enable(2);e.add(D,O,O.target);let k=new o(0,1,0),j=new o(0,1,0),N=K(0),P=K(0),ee=K(1),te=xs.clear,ne=!0,I=K(O.shadow.matrix),ie=(e,t=ae)=>p(([n])=>{let r=I.mul(Re(t,1)).xy,i=c(v(r.x.sub(.5)),v(r.y.sub(.5))).mul(2);return W(W(z(1),n,ee),W(z(1),e,ee),F(.75,.97,i))}),oe=0,se=0,ce=ys,le=()=>oe*2.5+400;function L(e,t){let n=Math.max(.1,j.y),r=Math.sqrt(1-n*n),i=Math.min(e,e*n+t*r);(e!==oe||i!==se)&&(oe=e,se=i,Object.assign(O.shadow.camera,{left:-oe,right:oe,top:se,bottom:-se,near:1,far:2*le()}),O.shadow.camera.updateProjectionMatrix())}function R(e){let n=e.getWorldDirection(new o).setY(0);n.lengthSq()<1e-6&&n.set(0,0,-1),n.normalize();let r=e.position.clone().addScaledVector(n,ce*.6);r.y=t(r.x,r.z);let i=0;for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)i=Math.max(i,Math.abs(t(r.x+e*ce/2,r.z+n*ce/2)-r.y));L(ce,Math.ceil((i+bs)/10)*10);let a=Math.max(.1,j.y),s=Math.max(2*oe,2*se/a)/vs;O.shadow.normalBias=s,O.shadow.bias=-s*a/(2*le());let c=2*oe/vs,l=2*se/vs,u=new o().crossVectors(new o(0,1,0),j);u.lengthSq()<1e-10&&u.set(1,0,0),u.normalize();let d=new o().crossVectors(j,u),f=Math.round(r.dot(u)/c)*c,p=Math.round(r.dot(d)/l)*l,m=r.dot(j);r.copy(u).multiplyScalar(f).addScaledVector(d,p).addScaledVector(j,m),O.target.position.copy(r),O.position.copy(r).addScaledVector(j,le()),O.updateMatrixWorld(),O.target.updateMatrixWorld(),O.shadow.updateMatrices(O)}let de=!0,fe=.9,pe={cloudCover:Ss,visibilityKm:50,skyCoverage:Ss,skyDensity:.4,dome:!1,haze:!0};function me(e,t){let n=ns(e,t),r=e.sun??`daylight`,i=r===`true`;te=xs[e.weather];let a=Math.PI/180,o=(e,t)=>t.set(Math.sin(n.azimuth*a)*Math.cos(e*a),Math.sin(e*a),-Math.cos(n.azimuth*a)*Math.cos(e*a));o(Math.max(n.elevation,-1),k);let c=i?n.elevation:Math.max(n.elevation,6);o(c,j);let d=i?+(n.elevation>0):1;s.sunPosition.value.copy(k),h.sunPosition.value.copy(k);let p=He.smoothstep(n.elevation,-4,10),m=He.smoothstep(n.elevation,2,28);O.color.setRGB(1,.5+.45*m,.28+.58*m),O.intensity=te.sun*p*d,D.intensity=te.hemi*(.32+.68*He.smoothstep(n.elevation,-8,18)),D.color.setRGB(.74-.2*(1-p),.83-.12*(1-p),.93),ne=te.shadows&&p>.15&&d>0,O.shadow.intensity=+!!ne,ee.value=+!!ne,O.shadow.needsUpdate=!0;let _=te.sky===`clear`&&n.elevation<-1.5;if(s.visible=h.visible=te.sky===`clear`&&!_,f.visible=g.visible=!s.visible,_){let e=He.smoothstep(n.elevation,-14,-1.5);u.value.setRGB(.1+.22*e,.12+.16*e,.2+.14*e),l.value.setRGB(.03+.05*e,.05+.09*e,.12+.16*e)}else u.value.copy(te.grey).multiplyScalar(.35+.65*p),l.value.copy(te.grey).multiplyScalar((.35+.65*p)*.82);let v=te.sky===`clear`?e.cloudCover:1,y=te.sky===`grey`||v!==void 0&&v>=Ts,b=v===void 0?{coverage:Ss,density:.4}:y?{coverage:0,density:.4}:ms(v);for(let e of[s,h])e.cloudCoverage.value=b.coverage,e.cloudDensity.value=b.density;y&&te.sky===`clear`&&!_&&(s.visible=h.visible=!1,f.visible=g.visible=!0,u.value.copy(xs.overcast.grey).multiplyScalar(.35+.65*p),l.value.copy(xs.overcast.grey).multiplyScalar((.35+.65*p)*.82)),S.value=Math.max(.03,(O.intensity*Math.max(0,j.y)+D.intensity)/Math.PI)*(e.look===`photo`?.55:1),T.value=e.look===`photo`?0:8e3;let C=e.visibilityKm??te.visibilityKm,w=C>=1e3?0:hs(C);x.value=e.look===`photo`||!(ws>0)?w:Math.max(w,hs(ws)),pe={cloudCover:+(v??ds(Ss)).toFixed(3),visibilityKm:C,skyCoverage:+b.coverage.toFixed(3),skyDensity:+b.density.toFixed(3),dome:y,haze:C<Cs},N.value=+(e.ground===`snow`),fe=te.exposure*(1+.9*(1-p))*(e.ground===`snow`?.72:1)*2**(e.exposureStops??0),P.value=+(e.weather===`rain`),de=!0;let E=e=>Math.round(e*10)/10;return{elevation:E(n.elevation),azimuth:E(n.azimuth),drawnElevation:E(c),drawnAzimuth:E(n.azimuth),exposure:+fe.toFixed(3),mode:r}}function he(e,t,n=!0){de&&(de=!1,b.update(e,m)),e.toneMappingExposure=fe;let r=ne&&n;return r&&R(t),O.shadow.autoUpdate=!1,O.shadow.needsUpdate=r,r}return{setShadowHalf:e=>{ce=e??ys},skyScale:a,sky:s,sun:O,hemi:D,sunDir:k,lightDir:j,extinction:x,fogColour:C,fogFactor:E,fadeShadow:ie,snow:N,wet:P,apply:me,frame:he,raysOn:()=>te.rays&&ne,skyReport:()=>pe}}var Ds=14e3,Os=new o(60,30,60);function ks(){let e=new Float32Array(Ds*4*4),t=new Float32Array(Ds*4*2),n=new Uint32Array(Ds*6);for(let r=0;r<Ds;r++){let i=[Math.random(),Math.random(),Math.random(),Math.random()];for(let n=0;n<4;n++)e.set(i,(r*4+n)*4),t.set([n&1?.5:-.5,n&2?.5:-.5],(r*4+n)*2);n.set([r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2],r*6)}let r=new Fe;r.setAttribute(`position`,new k(new Float32Array(Ds*4*3),3)),r.setAttribute(`seed`,new k(e,4)),r.setAttribute(`corner`,new k(t,2)),r.setIndex(new k(n,1));let i={time:K(0),snow:K(0),share:K(1),eye:K(new o)},a=q(Os.x,Os.y,Os.z),s=Ue(`seed`,`vec4`),c=Ue(`corner`,`vec2`),l=W(z(9),z(1.1),i.snow),u=q(pe(i.time.mul(.7).add(s.w.mul(40))).mul(.6),0,pe(i.time.mul(.53).add(s.w.mul(23))).mul(.6)).mul(i.snow),d=q(.6,0,.3).mul(z(1).sub(i.snow)),f=s.xyz.mul(a).add(d.sub(q(0,1,0)).mul(l).mul(i.time)).add(u).sub(i.eye).add(a.mul(.5)),p=f.sub(a.mul(f.div(a).floor())).sub(a.mul(.5)),m=i.eye.add(p),h=C(q(Ze.x.sub(m.x),0,Ze.z.sub(m.z))),g=Ie(q(0,1,0),h),_=W(q(.01,.38,0),q(.035,.035,0),i.snow).mul(s.w.mul(.6).add(.7)),v=R(s.w.lessThan(i.share),z(1),z(0)),y=new st({transparent:!0,depthWrite:!1,fog:!0,side:2});y.positionNode=m.add(g.mul(c.x.mul(_.x)).add(q(0,c.y.mul(_.y),0))).mul(v).add(i.eye.mul(z(1).sub(v))),y.colorNode=W(q(.62,.66,.7),q(.95,.96,1),i.snow),y.opacityNode=W(z(.22),z(.85),i.snow).mul(F(1.5,6,ae.sub(Ze).length()));let b=new Ne(r,y);return b.frustumCulled=!1,b.layers.set(2),b.visible=!1,b.name=`precipitation`,{mesh:b,set(e){b.visible=e!==null,i.snow.value=+(e===`snow`),i.share.value=e===`snow`?.75:1},update(e,t){i.time.value=e,i.eye.value.copy(t)}}}function As(e,t,n){if(!(Number.isFinite(t)&&t>0&&Number.isFinite(n)&&n>0))throw Error(`The camera needs a positive viewport.`);let r=e?.aspectRatio??t/n;if(e&&e.kind!==`perspective`||!Number.isFinite(r)||r<=0)throw Error(`Unsupported PGMaps camera projection.`);let i=Math.min(t,n*r),a=i/r;return{width:i,height:a,left:(t-i)/2,top:(n-a)/2,aspect:r}}var js=[`packed-arrays`,`packed-arrays-v2`,`capture-bearings-v1`,`scene-keys`,`stand-components-v1`,`stand-fields-v1`,`render-options-v1`],Ms=new Set([`uint8`,`int16`,`int32`,`float32`]),Ns=e=>{let t=e;return!!t&&typeof t==`object`&&typeof t.$packed==`string`&&Ms.has(t.$packed)&&ArrayBuffer.isView(t.data)&&typeof t.nullValue==`number`};function Ps({data:e,nullValue:t,divisor:n}){let r=Array(e.length);for(let i=0;i<e.length;i++){let a=e[i];r[i]=a===t||Number.isNaN(a)?null:n?a/n:a}return r}var Fs=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&!ArrayBuffer.isView(e);function Is(e){if(Array.isArray(e)){let t=0;if(e.length&&Fs(e[0]))for(let n of e)t+=Is(n);return t}if(!Fs(e))return 0;let t=0;for(let n of Object.keys(e)){let r=e[n];if(Ns(r))e[n]=Ps(r),t++;else if(r instanceof Float64Array){let i=Array(r.length);for(let e=0;e<r.length;e++){let t=r[e];i[e]=Number.isNaN(t)?null:t}e[n]=i,t++}else t+=Is(r)}return t}var Ls=new URLSearchParams(location.search),Rs=e=>void Object.assign(globalThis,e);function zs(){let e=document.getElementById(`info`),t=window.parent!==window,n=t||Ls.has(`embed`);return Ls.has(`embed`)&&e&&(e.hidden=!0),{worker:!1,embedded:t,baseUrl:document.baseURI,post:(e,n=[])=>{t&&window.parent.postMessage(e,{targetOrigin:`*`,transfer:n})},status:t=>{e&&(e.textContent=t)},canvas:()=>void 0,viewport:()=>({width:innerWidth,height:innerHeight,pixelRatio:devicePixelRatio}),onResize:e=>(addEventListener(`resize`,e),()=>removeEventListener(`resize`,e)),place:(e,t)=>{Object.assign(e.style,{position:`absolute`,left:`${t.left}px`,top:`${t.top}px`})},mount:e=>{document.body.appendChild(e),n&&(e.style.pointerEvents=`none`)},unmount:e=>e.remove(),expose:Rs}}function Bs(){let e,t={width:1,height:1,pixelRatio:1},n=new Set,r=(e,t=[])=>globalThis.postMessage(e,{transfer:t}),i=e=>{let t=e;return!t||!(Number(t.width)>0)||!(Number(t.height)>0)?null:{width:Math.round(Number(t.width)),height:Math.round(Number(t.height)),pixelRatio:Number(t.pixelRatio)>0?Number(t.pixelRatio):1}};return addEventListener(`message`,r=>{let a=r.data;if(a?.type===`pgmaps-worker-init`&&a.canvas instanceof OffscreenCanvas)e=a.canvas,t=i(a.viewport)??t;else if(a?.type===`pgmaps-worker-viewport`){let e=i(a.viewport);if(!e||e.width===t.width&&e.height===t.height&&e.pixelRatio===t.pixelRatio)return;t=e;for(let e of n)e()}}),{worker:!0,embedded:!0,baseUrl:location.href,post:r,status:()=>{},canvas:()=>{if(!e)throw Error(`PGMaps has not handed this worker its canvas (pgmaps-worker-init).`);return e},viewport:()=>t,onResize:e=>(n.add(e),()=>n.delete(e)),place:(e,t)=>r({type:`pgmaps-engine-viewport`,...t}),mount:()=>{},unmount:()=>{},expose:Rs}}var Vs=typeof document>`u`?Bs():zs(),Hs={finalStand:3e5,frame:6e4,read:6e4,encode:3e4},Us=4e3,Ws=3e3,Gs=class extends Error{stage;limitMs;constructor(e,t){super(`The capture's ${e} stage did not finish in ${Math.round(t/1e3)} s.`),this.stage=e,this.limitMs=t}};function Ks(e,t,n){let r,i=new Promise((e,i)=>{r=setTimeout(()=>i(new Gs(t,n)),n)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}function qs(e,t){return typeof t==`number`&&Number.isFinite(t)&&t>0?e+t:null}function Js(e,t,n){let r=Hs[e];return n===null?r:Math.max(1e3,Math.min(r,n-t-Us))}function Ys(e){if(e.taken<1||e.deadline===null)return!0;let t=(e.now-e.startedAt)/e.taken;return e.now+t<=e.deadline-Us-e.framesAfter*Ws}var Xs=class{queue=[];wait;max;done=0;constructor(e,t=2){this.wait=e,this.max=t}get size(){return this.queue.length}async add(e){for(this.queue.push(e);this.queue.length>this.max;)await this.oldest()}async drain(){for(;this.queue.length;)await this.oldest()}async oldest(){await this.wait(this.queue.shift()),this.done++}},Zs=`1.0.0+544cc6c`,Qs=6,$s=1200,ec=4e3,tc=()=>({from:K($s),to:K(ec)}),nc=600,rc=Math.max(.01,Number(new URLSearchParams(location.search).get(`watchdogscale`)??1)||1),ic=new URLSearchParams(location.search),ac=`nanite`,oc=Vs.embedded,sc=(e,t=[])=>Vs.post({engine:ac,...e},t),$=null,cc=!1,lc=null,uc=null,dc=ic.get(`keeplive`)!==`0`,fc=null,pc=null,mc=null,hc=Ut(ic),gc=$o(ic)??Ko,_c=$o(ic)!==null,vc=null,yc=null,bc=null,xc=new WeakMap,Sc=(e=`build`)=>{let t=performance.now(),n={};return{ms:n,lap:(r,i)=>{let a=performance.now();n[r]=Math.round(((n[r]??0)+a-t)*10)/10,Cc(e,r,n[r],i),t=a}}};function Cc(e,t,n,r){sc({type:`pgmaps-engine-trace`,phase:e,stage:t,ms:n??null,detail:r??null,at:Date.now()})}var wc={at:0,unpack:0,packed:0},Tc={show:{},build:{},finalStand:{},capture:{}},Ec=class extends Error{},Dc=new WeakMap;function Oc(){if(!fc||pc!==null)return!1;if(lc===null||ic.get(`reuse`)===`0`)return!0;let e=Dc.get(fc);if(e===void 0){try{e=_n(fc)}catch{e=null}Dc.set(fc,e)}return e!==lc}async function kc(e,t=null){if(cc)fc=e,pc=t;else{cc=!0;try{_c||(gc=Yo(e.environment)??Ko);let n=Sc(`show`);Tc.show=n.ms,n.ms.arrivedAt=wc.at,n.ms.unpack=wc.unpack,n.ms.packedArrays=wc.packed;let r=null;try{ic.get(`reuse`)!==`0`&&(r=t!==null&&e===yc?bc:_n(e))}catch{}if(n.lap(`hash`),$&&r!==null&&r===bc&&$.sameAs(e,gc))await $.again(e),n.ms.reused=1,n.lap(`again`);else if(t!==null){n.ms.reused=0,sc({type:`pgmaps-engine-scene-needed`,key:t});return}else uc&&r!==null&&r===uc.key&&uc.drawing.sameAs(e,gc)?($&&await $.teardown(),$=uc.drawing,bc=uc.key,uc=null,await $.resume(e),n.ms.reused=2,n.lap(`resume`),Cc(`show`,`resumed`)):($&&bc!==null&&yc?.liveTreeTiles&&dc?(uc&&await uc.drawing.teardown(),await $.suspend(),uc={drawing:$,key:bc},n.ms.parked=1):$&&await $.teardown(),$=null,bc=null,lc=r,$=await Lc(e,gc),bc=r,n.ms.reused=0,n.lap(`build`));yc=e,$.setRenderOptions(hc),$.setEnvironment(gc),mc&&$.setEye(mc),vc=null}catch(e){e instanceof Ec?(Tc.show.superseded=1,Cc(`build`,`superseded`,void 0,{after:e.message}),console.info(`pgmaps build superseded after ${e.message}`)):(console.error(e),vc=e instanceof Error?e.message:String(e),Ac(e))}finally{cc=!1,lc=null;let e=fc,t=pc;fc=null,pc=null,e&&kc(e,t)}}}function Ac(e){let t=e instanceof Error?e.message:String(e);Vs.status(`failed: ${t}`),Vs.expose({pgmaps:{ready:!0,error:t}}),sc({type:`pgmaps-engine-error`,message:t})}addEventListener(`message`,e=>{let t=performance.now(),n=e.data;if(n?.type===`pgmaps-scene`&&n.scene){let e=Is(n.scene);wc={at:Math.round(performance.timeOrigin+t),unpack:Math.round((performance.now()-t)*10)/10,packed:e},typeof n.key==`string`&&xc.set(n.scene,n.key),mc=null,kc(n.scene)}else if(n?.type===`pgmaps-scene`&&typeof n.key==`string`)!cc&&$&&yc&&xc.get(yc)===n.key?(wc={at:Math.round(performance.timeOrigin+t),unpack:0,packed:0},mc=null,kc(yc,n.key)):sc({type:`pgmaps-engine-scene-needed`,key:n.key});else if(n?.type===`pgmaps-tree-tiles`&&$&&!cc){let t=e.data;try{$.applyTiles(t),sc({type:`pgmaps-tree-tiles-applied`,generation:t.generation})}catch(e){console.error(`tree tiles`,e),sc({type:`pgmaps-tree-tiles-applied`,generation:t.generation,error:String(e)})}}else if(n?.type===`pgmaps-camera`&&Array.isArray(n.position))mc=n,$&&!cc&&$.setEye(mc);else if(n?.type===`pgmaps-capture`)Pc(n,!0,t).then(e=>sc(e,e.frames.flatMap(e=>[e.classes.buffer,e.screened.buffer,e.depth.buffer,...e.zones?[e.zones.buffer]:[]])),e=>sc({type:`pgmaps-engine-capture`,id:typeof n.id==`string`?n.id:null,error:e instanceof Error?e.message:String(e)}));else if(n?.type===`pgmaps-render-options`)hc=Ht(n.options,hc),$&&!cc&&$.setRenderOptions(hc);else if(n?.type===`pgmaps-environment`){let e=Yo(n);if(!e)return;_c=!0,gc=e,$&&!cc&&$.setEnvironment(e)}});async function jc(){for(;;){if($&&!cc&&!fc)return $;if(!$&&!cc&&!fc)throw Error(vc?`The scene failed to build: ${vc}`:`No scene package to capture: send one first.`);await new Promise(e=>setTimeout(e,100))}}var Mc=Promise.resolve(),Nc={id:null,source:!1,done:0,total:0,perFrame:1,sentAt:0,begin(e,t){this.done=0,this.perFrame=Math.max(1,t),this.total=e*this.perFrame,this.sentAt=0},step(){if(!this.id||!this.source||!this.total)return;this.done=Math.min(this.total,this.done+1);let e=performance.now();if(e-this.sentAt<250&&this.done<this.total)return;this.sentAt=e;let t=`frame ${Math.min(this.total/this.perFrame,Math.floor((this.done-1)/this.perFrame)+1)} of ${this.total/this.perFrame}`;sc({type:`pgmaps-capture-progress`,id:this.id,done:this.done,total:this.total,stage:t})}};function Pc(e,t=!1,n=performance.now()){let r=Mc.then(async()=>{let r=Ma(e),i=qs(n,r.timeLeftMs);Cc(`capture`,`request`,void 0,{quality:String(r.quality??``),standStems:Number(r.final?.stand?.count??0)}),Nc.id=t?r.id:null,Nc.source=t;try{return await(await jc()).capture(r,i)}catch(e){throw e instanceof Gs&&Cc(`capture`,`watchdog`,e.limitMs,{stage:e.stage}),e}finally{Nc.id=null,Nc.source=!1}});return Mc=r.catch(()=>void 0),r}async function Fc(){let e=ic.get(`scene`);if(e)return(await fetch(e)).json();Vs.status(`choose a PGMaps scene package (forestry-scene-package.json)`);let t=document.getElementById(`file`);return t.hidden=!1,new Promise(e=>{t.onchange=async()=>{let n=t.files?.[0];if(n)try{let r=JSON.parse(await n.text());t.hidden=!0,e(r)}catch{Vs.status(`Could not read that file as JSON. Choose a PGMaps scene package.`),t.value=``}}})}function Ic(e,t,n){let r=e=>{let r=Be(e,q(.2126,.7152,.0722)),i=F(n.from,n.to,re(ae.sub(Ze)));return W(e,W(q(r,r,r),e,t.chroma).mul(t.tint),i)},i=t=>r(W(t,q(.78,.81,.86).mul(Be(t,q(.3,.59,.11)).mul(2).add(.55)),e.mul(.2))),a=e=>et(e,0,1).mul(.3).add(.85);return{...Ve(),tint:e=>ht(e).mul(.24).add(.88),cardValue:(e,t)=>t.w,impostorValue:(e,t)=>t.w,solidColour:e=>e.mul(q(.9,.86,.8)),cardColour:(e,t,n,r)=>i(e.mul(n).mul(a(r))),impostorColour:(e,t,n,r)=>i(e.mul(t).mul(n).mul(a(r))),bakeCardColour:e=>e}}async function Lc(t,n){if(t?.format!==`pgmaps-forest-scene`||t.version!==1)throw Error(`Not a PGMaps forest scene package (v1).`);let r={...hc},i=!1,c=null,u=new en,d=performance.now(),f=Sc();if(Tc.build=f.ms,ic.has(`coverTest`)){let e=e=>e&&!e.cover?{...e,cover:Ni(e)}:e;t={...t,terrain:e(t.terrain),farTerrain:e(t.farTerrain),skylineTerrain:e(t.skylineTerrain)}}if(ic.has(`burnTest`)){let e=Number(ic.get(`burnTest`))||2021,n=t.camera.position[0]+150,r=t=>t&&vi(t,n,e);t={...t,terrain:r(t.terrain),farTerrain:r(t.farTerrain),skylineTerrain:r(t.skylineTerrain)}}let p=Ai(t);t=p.scene;let m=t.createdAt,{origin:h}=t,g=(e,t)=>ii(Qo(e))??ii(t?new Date(t):null),_=e=>g(e,m)??ii(new Date),v=_(n),b=gi(t,p.rasters,v);t=b.scene,t.liveTreeTiles&&!t.trees.species.includes(`snag`)&&(t={...t,trees:{...t.trees,species:[...t.trees.species,qr]},species:{...t.species,[qr]:Xr}});let x=t.skylineTerrain?Fi(t.skylineTerrain):null;x?.posts&&(t={...t,skylineTerrain:x.grid});let C={posts:Ti(p.rasters),stemsRemoved:p.removed,snags:b.snags,snagsFallen:b.fallen,skylineSeaPosts:x?.posts??0,test:ic.has(`coverTest`)};console.info(`pgmaps cover`,JSON.stringify(C));let T=p.rasters.length?Ei(p.rasters,xi):null;f.lap(`cover`);let E=(await navigator.gpu?.requestAdapter({powerPreference:`high-performance`}))?.limits,D=new I({canvas:Vs.canvas(),antialias:!1,powerPreference:`high-performance`,...E?{requiredLimits:{maxBufferSize:E.maxBufferSize,maxStorageBufferBindingSize:E.maxStorageBufferBindingSize,maxStorageBuffersPerShaderStage:E.maxStorageBuffersPerShaderStage,maxSampledTexturesPerShaderStage:E.maxSampledTexturesPerShaderStage}}:{}});if(await D.init(),!D.backend.isWebGPUBackend)throw Error(`this example needs WebGPU (compute)`);{let e=D.backend.device;Cc(`gpu`,`device`,void 0,{maxBufferSize:e.limits.maxBufferSize,maxStorageBinding:e.limits.maxStorageBufferBindingSize,maxTexture2D:e.limits.maxTextureDimension2D}),e.lost.then(e=>Cc(`gpu`,`device-lost`,void 0,{reason:String(e.reason),message:String(e.message).slice(0,300)})),e.addEventListener(`uncapturederror`,e=>Cc(`gpu`,`uncaptured-error`,void 0,{message:String(e.error?.message??e).slice(0,300)}))}let k=Vs.viewport();D.setPixelRatio(Math.min(k.pixelRatio,1.5)),D.setSize(k.width,k.height,!Vs.worker),D.shadowMap.enabled=!0,D.shadowMap.type=1,D.toneMapping=4,Vs.mount(D.domElement),f.lap(`device`);let A=[],j=async e=>{if(Oc()){for(let e of A.reverse())e();throw await D.dispose(),Vs.unmount(D.domElement),new Ec(e)}},M=new De,{camera:N}=t,P=new Se(N.verticalFovDegrees,k.width/k.height,.3,3e4),F=new o,ee=Vs.worker?{enabled:!1,target:F,update:()=>P.lookAt(F),dispose:()=>{}}:new Mt(P,D.domElement);ee.enabled=!ic.has(`embed`)&&!Vs.worker,A.push(()=>ee.dispose());let te=N.projection,re=null,ie=new dt,oe=new dt,ce=()=>{},le=e=>{if(i){c=e;return}te=e.projection,re=e.viewingGap??null;let t=He.degToRad(e.bearingDegrees),n=He.degToRad(e.pitchDegrees);P.position.set(e.position[0],e.position[2],-e.position[1]),e.verticalFovDegrees&&(P.fov=e.verticalFovDegrees),P.updateProjectionMatrix(),ce(),ee.target.copy(P.position).add(new o(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)).multiplyScalar(100)),ee.update()};le(N);let L=So(t);f.lap(`terrain`);let{west:ue,south:de,east:fe,north:pe}=L.ground.outer,he=Math.max(...[[ue,de],[ue,pe],[fe,de],[fe,pe]].map(([e,t])=>Math.hypot(e,t)))*1.02,B=Es(M,L.heightAt,he);P.far=Math.max(3e4,B.skyScale+Math.hypot(N.position[0],N.position[1])+1e3),P.updateProjectionMatrix(),f.lap(`environment`);let _e=wo(t,L.bounds,L.farBounds,v);f.lap(`masks`);let ve=Hi(),ye=Lr(),be=tc();Ui(ve,n.look??`via`,v);let xe=uo(t),we=e=>Da(e,N.position[0],N.position[1],L.heightAt(N.position[0],-N.position[1])),V=zt(xe?xe.trees:t.trees,ut),U=V;M.add(U.group);let Ee=xe?.extra??[],Oe=t.liveTreeTiles?t.trees.species.flatMap((e,t)=>no.map(e=>({species:t,ratio:e}))):[],[Ae,je]=await Promise.all([Fo({masks:_e,snow:B.snow,wet:B.wet,fadeShadow:e=>B.fadeShadow(e),coverGrade:ve,...ic.get(`groundgrade`)===`0`?{}:{farGrade:{...ye,...be}}}),or({...t,trees:t.liveTreeTiles?V.naniteTrees:we(V.naniteTrees)},1,[...Ee,...Oe])]);f.lap(`floorAndStand`),await j(`floorAndStand`),L.mesh.material=Ae,L.mesh.renderOrder=1,M.add(L.mesh);let Me=await Lo(t,L.heightAt,B.snow);Me&&M.add(Me);let Pe=Bt(t.treated);Pe&&M.add(Pe),f.lap(`debris`);let Fe=Uo(t,L.waterLevels,{sunDir:B.lightDir,sunColour:B.sun.color});f.lap(`water`,{bodies:t.water?.length??0,levels:Fe?.levels??0}),Fe&&M.add(Fe.group);let W=ks();M.add(W.mesh),lo(ye,n.look??`via`);let Ie=Ic(B.snow,ye,be),{types:Le}=je,{fields:ze,data:Be,count:Ve}=t.trees,We=ze.indexOf(`x`),Ge=ze.indexOf(`y`),q=(e,t)=>{let n=-1;for(let r=0;r<Ve;r++)n=Math.max(n,Math.hypot(Be[r*ze.length+We]-e,Be[r*ze.length+Ge]-t));return n>=0?n:null},J=z(.4),Je=e=>({color:B.fogColour(e),factor:B.fogFactor(e)}),Ye={},Xe=async e=>{let t=D.backend,n=async(n,r)=>{let i=Math.max(1,e.renderTarget.width>>r),a=Math.max(1,e.renderTarget.height>>r),o=Math.ceil(i*8/256)*256,s=t.device.createBuffer({size:o*a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),c=t.device.createCommandEncoder();c.copyTextureToBuffer({texture:t.get(n).texture,mipLevel:r},{buffer:s,bytesPerRow:o},{width:i,height:a}),t.device.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=gn(new Uint8Array(s.getMappedRange()));return s.unmap(),s.destroy(),l},r=async e=>[await n(e,0),await n(e,1),await n(e,4),await n(e,8)];return{tiles:e.views,scales:gn(e.coverage.scales),albedo:await r(e.texture),normals:await r(e.normals)}},Ze=async e=>{let t=D.backend,n=async(n,r)=>{let i=Math.max(1,e.albedo.width>>r),a=Math.max(1,e.albedo.height>>r),o=Math.ceil(i*4/256)*256,s=t.device.createBuffer({size:o*a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),c=t.device.createCommandEncoder();c.copyTextureToBuffer({texture:t.get(n).texture,mipLevel:r},{buffer:s,bytesPerRow:o},{width:i,height:a}),t.device.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=gn(new Uint8Array(s.getMappedRange()));return s.unmap(),s.destroy(),l},r=async e=>[await n(e,0),await n(e,1),await n(e,4),await n(e,8)];return{albedo:await r(e.albedo.texture),normals:await r(e.normals.texture),meanAlbedo:gn(e.meanAlbedo.map(e=>e??[-1,-1,-1]))}},Qe=(e,t)=>Xt(D,[e.renderTarget,e.normalsTarget],t),$e=async(e,n,{lap:r,ms:i})=>{let a=e===je&&t.liveTreeTiles?{...e.instances,capacity:to}:e.instances,o=new Kt(D,e.types,a,e.textures,Ie);o.u.maxDist.value=n,o.u.tau.value=Number(ic.get(`tau`)??2),o.group.traverse(e=>{e instanceof Ne&&!e.castShadow&&(e.material.receivedShadowNode=O(B.fadeShadow(J)))}),o.group.add(o.sw.buildResolveMesh({fadeShadow:e=>B.fadeShadow(J,e),fog:Je}));let s=Te(e.types.length);Qt(s.renderTarget,s.normalsTarget);let c=o.buildImpostorMesh(s,e.types.map(()=>({side:[1,1,1],top:[1,1,1]})));return c.receiveShadow=!0,c.material.receivedShadowNode=O(B.fadeShadow(J)),o.group.add(c,o.splats.build(s,{fadeShadow:e=>B.fadeShadow(J,e),shadow:e=>B.fadeShadow(J,e),fog:Je}),o.buildImpostorShadowMesh(s)),r(`naniteRenderer`,{types:e.types.length,atlasW:s.renderTarget.width,atlasH:s.renderTarget.height,samples:s.renderTarget.samples??0}),Qe(s,()=>ke(D,s,e.types,{bark:e.textures.bark,leaf:e.textures.leaf,barkLayers:e.barkLayers,leafLayers:e.leafLayers,leafAlpha:l(e.textures.leaf,Ue(`uv`,`vec2`))},Ie,o.u.impostorPx.value)),r(`impostorBake`),await D.backend.device.queue.onSubmittedWorkDone(),r(`impostorBakeGpu`),await me(D,s,Ke),r(`impostorCoverage`),s.coverage.ms&&(i.coverageReadback=Math.round(s.coverage.ms.readback),i.coverageWork=Math.round(s.coverage.ms.work)),ic.has(`atlasdigest`)&&(Ye[e===je?`live`:`final`]=await Xe(s)),i.bakeBytesFreed=$t(D,[s.renderTarget,s.normalsTarget]),o.impostorsBaked(s,e.types.map(()=>[1,1])),o.splats.enabled.value=1,{nanite:o,atlas:s}},et=await $e(je,Math.max(9e3,(q(N.position[0],N.position[1])??0)+1500),f);await j(`impostorCoverage`);let tt=et.nanite,nt=et.atlas,Y=tt;M.add(Y.group);let X=null,it=new Map,at=t.liveTreeTiles?.generation,ot=!1,ct=!1,lt=null,ft=()=>D.domElement.getContext(`webgpu`),pt=0,mt=new qe(1,1,{type:y,samples:1,depthBuffer:!0});mt.depthTexture=new vt(1,1,se),Y.setDepthSource(mt.depthTexture,1);let ht=new kt(D,mt.depthTexture,B.sunDir,{enabled:ic.get(`rays`)!==`0`}),gt=new Tt(D,mt,1,{enabled:ic.get(`taa`)!==`0`,extra:ht.at}),_t=new a(D,Re(gt.displayNode,1)),Z=new ne,yt=0,bt=0,xt=()=>{if(i||ct)return;let e=Vs.viewport(),t=As(te,e.width,e.height);Math.min(e.pixelRatio,1.5)*r.resolutionScale!==D.getPixelRatio()&&(D.setPixelRatio(Math.min(e.pixelRatio,1.5)*r.resolutionScale),yt=0),P.aspect=t.aspect,P.updateProjectionMatrix(),(yt!==t.width||bt!==t.height)&&(D.setSize(t.width,t.height,!Vs.worker),D.getDrawingBufferSize(Z),mt.setSize(Z.x,Z.y),yt=t.width,bt=t.height),Vs.place(D.domElement,t)},St=()=>{Y.frustumCulling=r.frustumCulling,U.culling(r.frustumCulling);for(let e of[Pe,X?.group])e?.traverse(e=>{e instanceof Ne&&(e.frustumCulled=r.frustumCulling)})},Ct=e=>{i||(r={...e},St(),xt())};ce=xt;let Dt=Vs.onResize(xt);A.push(Dt),xt();let Ot=null,jt=!1,Nt=n,Pt=e=>{Nt=e;let n=Ot=B.apply(e,t.origin);lo(ye,e.look??`via`),Ui(ve,e.look??`via`,_(e)),W.set(e.weather===`rain`||e.weather===`snow`?e.weather:null),Fe?.update(),Fe?.setLook({windMs:e.windMs??0,look:e.look??`via`,full:jt});let r=B.skyReport();Q.environment={...e,...r,sunElevation:+n.elevation.toFixed(2),sunAzimuth:+n.azimuth.toFixed(2)}},Ft=new o,It=0,Lt=0,Rt=!1,Vt=!1,Ut=0,Gt=performance.now(),qt=!1,Jt=null,Yt=0,Zt=performance.now(),Q={frames:0,nanite:Y,camera:P,controls:ee,scene:M,ready:!1,residual:je.residual,buildMs:0,environment:null,cover:C,timing:Tc,atlasDigests:Ye,debug:{envr:B,rays:ht,taa:gt,terrain:L,reliefSteps:Et,water:Fe?.u??null,grade:ye,gradeSpan:be,noShadows:!1,noRays:!1}};Vs.expose({pgmaps:Q}),Pt(n),St();let tn=performance.now(),nn,rn=(e,n)=>{P.updateMatrixWorld(),Ie.viewer.copy(P.position);let a=i?null:re;if(ie.set(P.position.x,P.position.z,0,0),a){let e=He.degToRad(a.bearingDegrees);oe.set(Math.sin(e),-Math.cos(e),a.lengthMeters,Math.cos(He.degToRad(a.halfAngleDegrees)))}else oe.set(0,0,0,1);Y.u.viewingEye.value.copy(ie),Y.u.viewingWedge.value.copy(oe),U.viewingGap(ie,oe),X?.u.gapEye.value.copy(ie),X?.u.wedge.value.copy(oe),X&&t.liveTreeTiles&&(X.u.canopySkylight.value=.85*B.hemi.intensity),wt.value.copy(P.position),W.update(e,P.position);let o=Q.debug,c=B.frame(D,P,n&&!o.noShadows);ht.enabled=n&&ic.get(`rays`)!==`0`&&B.raysOn()&&!o.noRays,n?gt.jitter(P,Z.x,Z.y):(P.updateProjectionMatrix(),ut.value.set(0,0)),s.value=0;let l=P.position.y-L.heightAt(P.position.x,P.position.z);Y.sw.idle=Y.splats.idle=l<(Y.sw.idle?2e3:1400);let u=X?.update(P,Z.y,Wt(r,Z.y,nn));U.transition(u,P.position),Y.frustumCulling=r.frustumCulling,Y.update(P,Z,e,c?B.sun.shadow.camera:null),D.setRenderTarget(mt),P.layers.set(0),D.render(M,P),Y.occlusion(P,Z.x,Z.y),Y.rasterize(P,Z.x,Z.y);let d=D.autoClear;D.autoClear=!1,B.sun.shadow.needsUpdate=!1,P.layers.set(2),D.render(M,P),P.layers.set(0),D.autoClear=d},sn=e=>{if(Q.queue=u.stats(),Vt||Rt)return;Vt=!0,D.setAnimationLoop(null);let t=`GPU completion failed: ${e instanceof Error?e.message:String(e)}`;vc=t,Q.error=t,Q.lastError=t,Q.queue=u.stats(),Vs.status(t),sc({type:`pgmaps-engine-error`,message:t})},cn=()=>{if(Vt||Rt||ct)return;let e=performance.now();if(ee.update(),!u.allow(e,r.maxFps,r.maxInFlight))return;Q.frames++,Yt=Yt?Yt*.9+1e3/Math.max(1,e-Zt)*.1:60,Zt=e;let n=(e-tn)/1e3;rn(n,!0),ht.render(P,Z.x,Z.y),gt.resolve(P,Ft),D.setRenderTarget(null),_t.render(),u.submitted(un.queue.onSubmittedWorkDone(),e,()=>performance.now(),sn),Q.renderOptions={...r},Q.queue=u.stats(),Q.rendererInfo={memory:{...D.info.memory},render:{...D.info.render}},Q.frames===1?(f.lap(`firstFrame`),Q.buildMs=Math.round(performance.now()-d),sc({type:`pgmaps-engine-ready`,generation:at})):qt&&sc({type:`pgmaps-engine-ready`,generation:at}),qt=!1,n-It>.5&&!Jt&&(It=n,Jt=Y.readStats().then(e=>{if(Jt=null,e&&!Rt&&(Vs.status(`${t.trees.count.toLocaleString()} stems, ${Le.length} tree types (${je.residual.lines.length-Le.length} species)\ndrawn: ${e.instances.toLocaleString()} as clusters, ${e.impostors.toLocaleString()} impostors, ${(e.splats??0).toLocaleString()} splats\ncrown width off by ${(je.residual.mean*100).toFixed(1)}% mean, ${(je.residual.p90*100).toFixed(1)}% p90`),Q.ready=Q.frames>10,n-Lt>=1)){Lt=n;let i=performance.now(),a=(u.completed-Ut)*1e3/Math.max(1,i-Gt);Ut=u.completed,Gt=i,sc({type:`pgmaps-engine-stats`,completedFps:Math.round(a),drawn:e.instances+e.impostors+U.count,fps:Math.round(Yt),clusters:e.instances,impostors:e.impostors,splats:e.splats??0,stems:t.liveTreeTiles?pt:t.trees.count,treeTiles:{count:it.size,instances:pt},crownErrorMean:+je.residual.mean.toFixed(4),crownErrorP90:+je.residual.p90.toFixed(4),sun:Ot,environment:B.skyReport(),renderOptions:r,queue:u.stats(),rendererInfo:Q.rendererInfo,representation:{components:U.count,componentChunks:U.chunks,componentDraws:U.draws,componentChunkMeters:U.chunkMeters,binnedTrees:V.naniteTrees.count,topology:`instanced dimensional envelopes / binned ez-tree`}})}},()=>Jt=null))},ln=Math.max(1,Number(ic.get(`captureFrames`)??24)),un=D.backend.device,dn=D.backend,fn=new qe(1,1,{depthBuffer:!1}),pn=e=>new o(e[0]/255,e[1]/255,e[2]/255),mn=K(new o),hn=e=>H(ae.x.sub(e.west).div(e.east-e.west),ae.z.add(e.north).div(e.north-e.south)),_n=e=>e.x.greaterThanEqual(0).and(e.x.lessThanEqual(1)).and(e.y.greaterThanEqual(0)).and(e.y.lessThanEqual(1)),vn=hn(L.bounds),yn=L.farBounds,bn=yn?hn(yn):null,xn=L.skylineBounds,Sn=xn?hn(xn):null,Cn=()=>{let e=()=>new S(new Uint8Array(4),1,1),t=G(e(),vn),n=bn?G(e(),bn):null,r=Sn?G(e(),Sn):null,i=K(new o),a=new st({fog:!1}),s=r&&Sn?R(_n(Sn),r.rgb,i):i;a.colorNode=R(_n(vn),t.rgb,n&&bn?R(_n(bn),n.rgb,s):s);let c=[],l=[{bounds:L.bounds},...n&&yn?[{bounds:yn,maxSide:4096,minTexel:2}]:[],...r&&xn?[{bounds:xn,maxSide:4096,minTexel:10}]:[]],u=null;return{material:a,set:(e,a)=>{let o=Ia(l,e,a);if(u?.key===o)return u.set;u=null;for(let e of c)e.dispose();c=[];let s=e=>{let t=new S(e.data,e.width,e.height);return t.magFilter=t.minFilter=ge,t.generateMipmaps=!1,t.needsUpdate=!0,c.push(t),t},d=l.map(t=>Fa(t.bounds,e,a,t.maxSide,t.minTexel));return t.value=s(d[0]),i.value.copy(pn(e)),n&&yn&&(n.value=s(d[1])),r&&xn&&(r.value=s(d[d.length-1])),u={key:o,set:{cut:d[d.length-1].cut,rasters:d}},u.set},colour:a.colorNode,rest:i}},wn=Cn(),Tn=Cn();if(f.lap(`frameSetup`),xe)try{X=await fo({renderer:D,scene:t,plan:xe,terrain:L,types:Le,atlas:nt,extraTypes:t.liveTreeTiles?new Map([...je.extraTypes].map(([e,[t]])=>[e,[t]])):je.extraTypes,snow:B.snow,grade:ye,receivedShadow:()=>O(B.fadeShadow(J)),drape:{colour:wn.colour,rest:wn.rest,vegetation:tt.u.classColour},cover:_e.cover,viewYear:ve.viewYear}),M.add(X.group),X.setLook(Nt.look??`via`),St(),Q.farForest=X.stats,ic.has(`atlasdigest`)&&(Ye.patches=await Ze(X.patchAtlas))}catch(e){console.error(`far forest`,e),Q.farForestError=e instanceof Error?e.message:String(e)}f.lap(`farForest`),await j(`farForest`);let En=new st({fog:!1,side:2});En.colorNode=mn;let Dn=Fe?Fe.group.children.filter(e=>e instanceof Ne):[],On=new Float32Array(V.naniteTrees.count?je.instances.a.length/2:0);for(let e=0;e<On.length/2;e++)On[e*2]=je.instances.a[e*4],On[e*2+1]=-je.instances.a[e*4+2];let kn=(t.water??[]).filter(e=>e?.rings?.[0]?.length>=3).map(e=>{let t=e.rings[0].map(e=>e[0]),n=e.rings[0].map(e=>e[1]);return{rings:e.rings,box:[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}}),An=(e,t)=>kn.some(({rings:[n,...r],box:i})=>e>=i[0]&&t>=i[1]&&e<=i[2]&&t<=i[3]&&Co(e,t,n)&&!r.some(n=>Co(e,t,n))),jn=new Map(t.trees.species.map((e,t)=>{let n=je.extraTypes.get(t)??[],r=[...new Set([...Ee,...Oe].filter(e=>e.species===t).map(e=>an(e.ratio)))];return[e,n.map((e,t)=>({type:e,ratio:on(r[t])}))]})),Mn=e=>{if(at!==e.generation||Rt||i||ct)return;let n=ot?new Map:new Map(it);ot=!1;for(let t of e.remove)n.delete(t);let r=[...n.values()].reduce((e,t)=>e+t.a.length/4,0);for(let i of e.add){let a=[...e.fields],o={fields:a,species:[...e.species],count:i.data.length/a.length,data:Array.from(i.data)},s=hi(T?ki(o,T).table:o,p.rasters,v,e=>t.species?.[e]?.crownRatio).table,c=ro({x:i.x,y:i.y},s,jn,(e,t)=>L.heightAt(e,-t),An);c.a.length===0||r+c.a.length/4>1e5||(n.set($a(i.x,i.y),c),r+=c.a.length/4)}let a=new Float32Array(r*4),o=new Float32Array(a.length),s=0;for(let e of n.values())a.set(e.a,s),o.set(e.b,s),s+=e.a.length;tt.setActiveInstances(a,o),X?.u.detail?.set(n.values()),it=n,pt=r},Nn=ze.indexOf(`height`),Pn=null;if(Nn>=0)for(let e=0;e<Ve;e++)Pn=Math.max(Pn??0,Be[e*ze.length+Nn]);let Fn=t=>{let n=t===`zones`,r=e=>e===L.mesh||(e===Y.group||e===U.group||e===X?.group)&&t===`screened`||e===Fe?.group&&!n,i=M.children.filter(t=>t.visible&&!(t instanceof e)&&!r(t)),a={debug:Y.u.debug.value,extinction:B.extinction.value,sun:B.sun.intensity,hemi:B.hemi.intensity,terrain:L.mesh.material,water:Dn.map(e=>e.material),clear:D.getClearColor(new w),alpha:D.getClearAlpha()};for(let e of i)e.visible=!1;U.flat(!0),Y.u.debug.value=7,X&&(X.u.flat.value=1),B.extinction.value=0,B.sun.intensity=B.hemi.intensity=0,L.mesh.material=n?Tn.material:wn.material;for(let e of Dn)e.material=En;return D.setClearColor(0,0),()=>{for(let e of i)e.visible=!0;U.flat(!1),Y.u.debug.value=a.debug,X&&(X.u.flat.value=0),B.extinction.value=a.extinction,B.sun.intensity=a.sun,B.hemi.intensity=a.hemi,L.mesh.material=a.terrain,Dn.forEach((e,t)=>e.material=a.water[t]),D.setClearColor(a.clear,a.alpha)}},In=null,Ln=(e,t)=>(t!==`frame`&&Cc(`capture`,`wait ${t}`),Ks(e,t,Js(t,performance.now(),In)*rc)),Rn=()=>Ln(un.queue.onSubmittedWorkDone(),`frame`),zn=(e,t,n)=>{let r=new OffscreenCanvas(t,n);return r.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),r.convertToBlob({type:`image/png`})},Bn=180/Math.PI,Vn=async(e,t)=>{let n=D.readRenderTargetPixelsAsync(mt,0,0,e,t),r=dn.copyTextureToBuffer(mt.depthTexture,0,0,e,t,0);return{halfs:await Ln(n,`read`),raw:await Ln(r,`read`)}},Hn=async(e,t,n,r=ln,i=0,a=0)=>{let s=Pa(e,t);P.position.set(...s.position),P.up.set(...s.up),P.lookAt(...s.target),P.fov=s.fov,P.aspect=s.aspect,P.updateProjectionMatrix(),P.updateMatrixWorld();let{width:c,height:l}=t;Z.set(c,l),mt.setSize(c,l),fn.setSize(c,l),gt.size=new ne(c,l),gt.reset=!0;let u=performance.now(),d=0,f=0,p=u,m=new Xs(e=>Ln(e,`frame`).then(()=>Nc.step()));for(let e=0;e<i+r&&(e===i&&(p=performance.now()),e===i&&i&&(gt.reset=!0),!(e>i&&!Ys({taken:f,startedAt:p,now:performance.now(),deadline:In,framesAfter:a})));e++)d=(performance.now()-tn)/1e3,rn(d,!0),ht.render(P,c,l),gt.resolve(P,Ft),e>=i&&f++,await m.add(un.queue.onSubmittedWorkDone());await m.drain(),D.setRenderTarget(fn),_t.render(),D.setRenderTarget(null);let h=await Ln(D.readRenderTargetPixelsAsync(fn,0,0,c,l),`read`),g=performance.now(),_=async(e,t)=>{let n=Fn(e);try{for(let e=0;e<t;e++)rn(d,!1),await Rn();return await Vn(c,l)}finally{n()}},v=await _(`screened`,2),y=performance.now(),b=await _(`ground`,1),x=n?await _(`zones`,1):null,S=performance.now(),C=za(v.raw,c,l,P.near,P.far,La(c,4,4)),w=Ba(v.halfs,c,l,C,La(c,8,2)),T=e=>Ba(e.halfs,c,l,za(e.raw,c,l,P.near,P.far,La(c,4,4)),La(c,8,2)),E=T(b),O=x?T(x):void 0,k=Ua(h,c,l,4,La(c,4,1),new Uint8ClampedArray(c*l*4)),A=await Ln(zn(k,c,l),`encode`),j=P.getWorldDirection(new o);return{frame:{width:c,height:l,image:A,classes:E,screened:w,depth:C,...O?{zones:O}:{},camera:{position:[P.position.x,-P.position.z,P.position.y],bearingDegrees:(Math.atan2(j.x,-j.z)*Bn+360)%360,pitchDegrees:Math.asin(Math.max(-1,Math.min(1,j.y)))*Bn,horizontalFovDegrees:2*Math.atan(Math.tan(P.fov/Bn/2)*P.aspect)*Bn,verticalFovDegrees:P.fov,near:P.near,far:P.far}},samples:f,timing:{imageMs:Math.round(g-u),screenedMs:Math.round(y-g),bareMs:Math.round(S-y),readMs:Math.round(performance.now()-S)}}},Un=null,Wn=e=>e.traverse(e=>{e instanceof Ne&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e.dispose()))}),Gn=(e,t)=>gn({fields:e.fields,species:e.species,count:e.count,radiusMeters:e.radiusMeters,bearings:e.bearings,eye:t,data:e.data}),Kn=async(e,n)=>{Cc(`final-stand`,`begin`,void 0,{standStems:e.count,packageStems:(xe?xe.trees:t.trees).count,radiusM:Math.round(e.radiusMeters)});let r=performance.now(),i=Gn(e,n);if(Cc(`final-stand`,`key`,Math.round(performance.now()-r)),Tc.capture.standKey=Math.round((performance.now()-r)*10)/10,Un?.key===i)return Un;Un&&(Wn(Un.nanite.group),Wn(Un.components.group),Un.atlas.renderTarget.dispose(),Un.atlas.normalsTarget.dispose()),Un=null;let a=Sc(`final-stand`);Tc.finalStand=a.ms;let o=Ta(xe?xe.trees:t.trees,e,n,(e,t,n)=>e===`z`?L.heightAt(t,-n):e===`tone`?.5:NaN);a.lap(`merge`,{stems:o.count,standStems:e.count,radiusM:Math.round(e.radiusMeters)});let s=T?ki(o,T):{table:o,removed:0};a.lap(`thin`);let c=hi(s.table,p.rasters,v,e=>t.species?.[e]?.crownRatio).table;a.lap(`snags`),Q.finalCoverRemoved=s.removed,Cc(`final-stand`,`components-begin`,void 0,{merged:c.count});let l=zt({fields:c.fields,species:c.species,count:c.count,data:Array.from(c.data),ids:c.ids?Array.from(c.ids):void 0},ut),u=await or({...t,trees:we(l.naniteTrees)},1);a.lap(`buildStand`,{components:l.count,naniteStems:l.naniteTrees.count,types:u.types.length});let{nanite:d,atlas:f}=await $e(u,Math.max(9e3,e.radiusMeters+1500,tt.u.maxDist.value),a);d.setDepthSource(mt.depthTexture,1);let m=new Float32Array(l.naniteTrees.count?u.instances.a.length/2:0);for(let e=0;e<m.length/2;e++)m[e*2]=u.instances.a[e*4],m[e*2+1]=-u.instances.a[e*4+2];return Un={key:i,nanite:d,atlas:f,components:l,stems:c.count,stemXY:m},a.lap(`finish`),Un},qn=e=>{e!==Y&&(M.remove(Y.group,U.group),U=e===tt?V:Un.components,M.add(U.group),U.culling(r.frustumCulling),Y=e,M.add(Y.group),Q.nanite=Y)},Jn=gt.u,Yn=null,Xn=(e,t)=>{let n=Zn(e,t),r=Yn=n.then(()=>void 0,()=>void 0).then(()=>{Yn===r&&(Yn=null)});return n},Zn=async(e,n)=>{for(In=n;!Rt&&!Vt&&Q.frames<3;)await new Promise(e=>setTimeout(e,50));if(Rt)throw Error(`The scene was replaced before the capture.`);if(Vt)throw Error(vc??`The GPU backend failed.`);D.setAnimationLoop(null),i=!0,await u.drain(),await Jt?.catch(()=>void 0);let a={...r},o={position:P.position.clone(),quaternion:P.quaternion.clone(),up:P.up.clone(),fov:P.fov,aspect:P.aspect,size:Z.clone(),taaSize:gt.size,prepass:tt.leafPrepass.mode,impMin:Ce.value,impExact:rt.value,maxWeight:Jn.maxWeight.value};r=Ht(e.renderOptions,r);let s={...r};St();try{let n=e.final,r=Sc(`capture`);Tc.capture=r.ms,Nc.begin(e.frames.length,n?Qs+n.samples:ln);let i=performance.now(),a=null;if(n){if(nn=n.canopyCutoffPx,n.stand){let t=await Ln(Kn(n.stand,[e.position[0],e.position[1]]),`finalStand`);qn(t.nanite),X?.hide({eye:[e.position[0],e.position[1]],radius:n.stand.radiusMeters,bearings:n.stand.bearings})}B.setShadowHalf(nc),jt=!0,Pt(Nt)}r.lap(`finalStand`);let o={position:P.position.clone(),quaternion:P.quaternion.clone(),up:P.up.clone(),fov:P.fov,aspect:P.aspect,size:Z.clone(),taaSize:gt.size,prepass:Y.leafPrepass.mode,impMin:Ce.value,impExact:rt.value,maxWeight:Jn.maxWeight.value},{cut:c,rasters:l}=wn.set(e.classes.terrain,e.classes.layers),u=e.zones?Tn.set(e.zones.terrain,e.zones.layers).cut:[];r.lap(`classRasters`);let d=performance.now(),f=Ya({stems:Y===tt?On:Un.stemXY,rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:An});Y.setInstanceClasses(f.rgb);let p=Ya({stems:U.xy,rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:An});U.setClasses(p.rgb);for(let[e,t]of Object.entries(p.counts))f.counts[e]=(f.counts[e]??0)+t;X?.setClasses({rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:An}),Q.lastStemClasses={counts:f.counts,ms:Math.round(performance.now()-d)},mn.value.copy(pn(e.classes.water)),Y.u.classColour.value.copy(pn(e.classes.vegetation)),r.lap(`stemClasses`);let g=[],_=[],v=1/0,y={drawn:0,invented:0,filled:0,far:0,beyondTrees:0},[b,x]=e.position,S=q(b,x),C={components:U.count,binnedTrees:U.naniteTrees.count,topology:`instanced dimensional envelopes / binned ez-tree`};try{Y.leafPrepass.mode=!1,rt.value=1,Ce.value=.01,n&&(Jn.maxWeight.value=Math.max(1,n.samples-1));for(let[t,r]of e.frames.entries()){let i=e.frames.length-1-t,{frame:a,timing:o,samples:s}=n?await Hn(e.position,r,!!e.zones,n.samples,Qs,i):await Hn(e.position,r,!!e.zones,ln,0,i);v=Math.min(v,s),g.push(a),_.push(o),Wa(e.position,r,a.depth,4,(e,t)=>{y.drawn++;let n=L.ground.sourceAt(e,t);n===`invented`?y.invented++:n===`filled`?y.filled++:n===`farTerrain`&&y.far++,(S===null||Math.hypot(e-b,t-x)>S)&&y.beyondTrees++})}}finally{P.position.copy(o.position),P.quaternion.copy(o.quaternion),P.up.copy(o.up),P.fov=o.fov,P.aspect=o.aspect,P.updateProjectionMatrix(),P.updateMatrixWorld(),Z.copy(o.size),mt.setSize(Z.x,Z.y),gt.size=o.taaSize,gt.reset=!0,Y.leafPrepass.mode=o.prepass,rt.value=o.impExact,Ce.value=o.impMin,Y.setInstanceClasses(null),U.setClasses(null),X?.setClasses(null),Jn.maxWeight.value=o.maxWeight,n&&(a={samples:Math.min(n.samples,v),stems:Y===tt?V.naniteTrees.count+U.count:Un.stems,canopyCutoffMeters:X?Math.round(X.cutoff()):null,millis:Math.round(performance.now()-i)},qn(tt),X?.hide(null),B.setShadowHalf(null),nn=void 0,jt=!1,Pt(Nt)),r.lap(`frames`)}let w=L.ground.outer,{missing:T,missingDetail:E}=qa({seen:y,realGroundMeters:Math.max(0,Math.min(b-w.west,w.east-b,x-w.south,w.north-x)),farTerrain:!!L.farBounds,skylineTerrain:!!L.skylineBounds,treeReachMeters:S,stems:Ve,cut:c,zonesCut:u});return{type:`pgmaps-engine-capture`,engine:ac,id:e.id,version:Zs,frames:g,scene:{createdAt:m??null,origin:h??null},environment:{...Nt,...B.skyReport(),sun:Ot},dissolve:{requestedPixels:n?.canopyCutoffPx??s.dissolvePixels,mode:s.dissolveMode,referenceHeight:s.dissolveReferenceHeight,cutoffMeters:X?.cutoff()??null,patchRadiusMeters:so,eyeOffsetMeters:Math.hypot(b-t.camera.position[0],x-t.camera.position[1]),guardMeters:90},renderOptions:s,canopyCutoffMeters:a?.canopyCutoffMeters??X?.cutoff()??null,representation:C,maxTreeHeightMeters:Pn,missing:T,missingDetail:E,stemClasses:f.counts,timings:_,final:a}}finally{if(P.position.copy(o.position),P.quaternion.copy(o.quaternion),P.up.copy(o.up),P.fov=o.fov,P.aspect=o.aspect,P.updateProjectionMatrix(),P.updateMatrixWorld(),Z.copy(o.size),mt.setSize(Z.x,Z.y),gt.size=o.taaSize,gt.reset=!0,Ce.value=o.impMin,rt.value=o.impExact,Jn.maxWeight.value=o.maxWeight,tt.leafPrepass.mode=o.prepass,Y.setInstanceClasses(null),U.setClasses(null),U.flat(!1),X?.setClasses(null),X&&(X.u.flat.value=0),nn=void 0,qn(tt),X?.hide(null),B.setShadowHalf(null),jt=!1,r=a,i=!1,Ct(hc),Pt(Nt),c){let e=c;c=null,le(e)}!Rt&&!Vt&&D.setAnimationLoop(cn)}};if(Q.capture=e=>Pc(e),Q.syntheticStand=(e,n=700)=>{let r=Math.min(...e.frames.map(e=>e.bearingDegrees-e.horizontalFovDegrees/2-2)),i=Math.max(...e.frames.map(e=>e.bearingDegrees+e.horizontalFovDegrees/2+2));return Ea(t.trees,[e.position[0],e.position[1]],Number(ic.get(`standRadius`)??6500),[r,i],n)},ic.get(`precompile`)===`1`){let e=new At(D,M,P,mt,null);e.add(M);let t=e.addComputes(()=>{Y.update(P,Z,0,B.sun.shadow.camera),Y.rasterize(P,Z.x,Z.y)});await e.done(),D.setRenderTarget(null),f.lap(`precompile`,{renders:e.times.length-t,computes:t}),await j(`precompile`)}return D.setAnimationLoop(cn),{setEye:le,applyTiles:Mn,setEnvironment:Pt,setRenderOptions:Ct,capture:Xn,sameAs:(e,t)=>{let r=g(t,e.createdAt);return!Vt&&r!==null&&r===v&&(t.look??`via`)===(n.look??`via`)},again:async e=>{await Yn,m=e.createdAt,e.liveTreeTiles?.generation!==at&&(at=e.liveTreeTiles?.generation,ot=!0),le(e.camera),gt.reset=!0,Q.reused=(typeof Q.reused==`number`?Q.reused:0)+1,qt=!0},suspend:async()=>{await Yn,ct=!0,D.setAnimationLoop(null),await u.drain(),await Jt?.catch(()=>void 0),lt=ft()?.getConfiguration()??null,Vs.unmount(D.domElement)},resume:async e=>{ct=!1,Vs.mount(D.domElement),lt&&ft()?.configure(lt),yt=0,xt(),Vs.expose({pgmaps:Q}),m=e.createdAt,e.liveTreeTiles?.generation!==at&&(at=e.liveTreeTiles?.generation,ot=!0),le(e.camera),gt.reset=!0,Q.resumed=(typeof Q.resumed==`number`?Q.resumed:0)+1,qt=!0,Vt||D.setAnimationLoop(cn)},teardown:async()=>{Rt=!0,D.setAnimationLoop(null),await Jt?.catch(()=>void 0),Dt(),ee.dispose(),await D.dispose(),Vs.unmount(D.domElement)}}}async function Rc(e){let t=async(e,t,n)=>{let r=new OffscreenCanvas(t,n);return r.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),URL.createObjectURL(await r.convertToBlob({type:`image/png`}))};return Promise.all(e.frames.map(async e=>{let{width:n,height:r,depth:i,classes:a}=e,o=new Uint8ClampedArray(n*r*4),s=0;for(let e of i)s=Math.max(s,e);for(let e=0;e<n*r;e++){let t=i[e]>0?255-230*Math.log(1+i[e])/Math.log(1+s):0;o.set([t,t,t,255],e*4)}let c=await createImageBitmap(e.image),l=new OffscreenCanvas(n,r).getContext(`2d`);l.drawImage(c,0,0);let u=l.getImageData(0,0,n,r),d=e=>a[e*4]<<16|a[e*4+1]<<8|a[e*4+2]|(a[e*4+3]?1<<24:0);for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=e*n+t;(t+1<n&&d(i)!==d(i+1)||e+1<r&&d(i)!==d(i+n))&&u.data.set([255,0,255,255],i*4)}return{image:URL.createObjectURL(e.image),classes:await t(new Uint8ClampedArray(a),n,r),depth:await t(o,n,r),overlay:await t(u.data,n,r)}}))}async function zc(){for(;!($&&yc&&globalThis.pgmaps?.ready);)await new Promise(e=>setTimeout(e,250));let e=yc.camera,t=e.bearingDegrees*Math.PI/180,n=Number(ic.get(`captureAhead`)??150),r=e.position[0]+Math.sin(t)*n,i=e.position[1]+Math.cos(t)*n,a=[[r-100,i-100],[r+100,i-100],[r+100,i+100],[r-100,i+100]],o={type:`pgmaps-capture`,id:`capture-test-${Date.now().toString(36)}`,position:e.position,frames:[{bearingDegrees:e.bearingDegrees,pitchDegrees:e.pitchDegrees,horizontalFovDegrees:60,verticalFovDegrees:2*Math.atan(540/960*Math.tan(60*Math.PI/360))*180/Math.PI,width:960,height:540}],classes:{terrain:[96,96,96],layers:[{id:`test-square`,rgb:[0,90,255],polygons:[[a]]}],vegetation:[255,255,255],water:[255,128,0]}};try{let e=await Pc(o),t=await Rc(e);Object.assign(globalThis.pgmaps,{lastCaptureRequest:o,lastCapture:e,captureUrls:t}),console.info(`captureTest`,e.timings,t)}catch(e){console.error(e),Object.assign(globalThis.pgmaps,{lastCaptureError:e instanceof Error?e.message:String(e)})}}ic.has(`captureTest`)&&zc(),Vs.expose({pgmapsCaptureUrls:Rc}),ic.has(`scene`)||!oc?Fc().then(kc,Ac):(Vs.status(`waiting for a scene from the parent page`),sc({type:`pgmaps-engine-hello`,accepts:[...js,`viewing-gap-v1`,`live-tree-tiles-v1`,`capture-time-left-v1`]}));