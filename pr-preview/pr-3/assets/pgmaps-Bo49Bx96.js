import{$n as e,$t as t,An as n,Bt as r,Cn as i,Cr as a,D as o,Dt as s,E as c,En as l,Et as u,G as d,Gn as f,Gt as p,Hn as m,Ht as h,In as g,It as _,J as v,Jn as y,K as b,Kn as x,Kt as S,Ln as C,Lt as w,Mn as T,Mt as E,Nn as D,Nt as O,O as k,On as A,Ot as j,P as M,Pn as N,Q as P,Qn as F,Qt as I,Rn as ee,S as te,Sr as L,Tn as ne,Tr as re,Tt as ie,Un as ae,Vn as oe,Vt as se,W as ce,Wt as R,X as le,Xn as ue,Yn as de,Yt as z,Z as fe,Zn as pe,Zt as B,_ as me,_r as he,_t as V,an as ge,ar as _e,at as ve,bn as ye,br as be,bt as xe,cn as Se,cr as Ce,d as we,dr as Te,er as H,fn as U,fr as Ee,g as De,gn as Oe,gr as ke,gt as Ae,h as je,hr as Me,ht as Ne,in as Pe,ir as Fe,jn as Ie,kn as Le,kt as W,lr as Re,lt as ze,m as Be,mn as Ve,mr as He,mt as Ue,n as We,nn as G,nr as Ge,nt as Ke,on as K,or as qe,ot as Je,p as Ye,pn as q,pr as Xe,pt as Ze,qn as Qe,r as $e,rr as et,rt as tt,sn as nt,sr as rt,st as it,t as at,tn as ot,tr as J,u as st,un as Y,ut as ct,v as lt,vn as ut,vr as dt,vt as ft,w as pt,wr as X,x as mt,xn as ht,xr as gt,xt as _t,yn as vt,yr as yt,yt as bt,zn as Z,zt as xt}from"./nanite-lib-CQXnObFx.js";import{a as St,c as Ct,d as wt,f as Tt,g as Et,i as Dt,l as Ot,o as kt,p as At,r as jt,t as Mt,u as Nt}from"./warmup-B0M5pFHQ.js";import{t as Pt}from"./OrbitControls-BThpa3Jw.js";function Ft(e){let t=e,n=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(2,Math.max(-2,e)):0,r=t?.floor,i=r&&[r.litter,r.moss,r.cut].every(e=>Number.isInteger(e)&&e>=0&&e<=16777215)?{litter:r.litter,moss:r.moss,cut:r.cut}:null;return{canopyEV:n(t?.canopyEV),groundEV:n(t?.groundEV),floor:i}}var It=K(1),Lt=K(1),Rt=K(0),zt=K(new X),Bt=K(new X),Vt=K(new X);function Ht(e){let t=Ft(e);It.value=2**t.canopyEV,Lt.value=2**t.groundEV;let n=t.floor;if(Rt.value=+!!n,n){let e=(e,t)=>{let n=e=>((e&255)/255)**2.2;e.set(n(t>>16),n(t>>8),n(t))};e(zt.value,n.litter),e(Bt.value,n.moss),e(Vt.value,n.cut)}return t}var Ut=(e,t,n)=>({branch:{angle:{1:e},children:{0:110},gnarliness:{0:.03,1:.06}},leaves:{count:t,size:n,angle:22,sizeVariance:.25}}),Wt={pine:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.92,.86,.8],leafTint:[.7,.78,1.05],options:Ut(98,16,2.4),seed:101},spruce:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.72,.68,.66],leafTint:[.5,.64,1.12],options:Ut(118,22,2.3),seed:202},fir:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.78,.78,.8],leafTint:[.42,.57,1.02],options:Ut(124,22,2.1),seed:303},douglasFir:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.8,.68,.6],leafTint:[.6,.72,.98],options:Ut(110,18,2.6),seed:404},aspen:{preset:`Aspen Large`,conifer:!1,bark:`birch`,leaf:`aspen`,barkTint:[.9,.95,.86],leafTint:[.4,.74,.82],options:{leaves:{count:22}},seed:505},birch:{preset:`Aspen Large`,conifer:!1,bark:`birch`,leaf:`ash`,barkTint:[1,1,1],leafTint:[.9,.9,.86],options:{branch:{angle:{1:38}},leaves:{count:24,size:2.6}},seed:606},hemlock:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.76,.7,.67],leafTint:[.44,.6,.94],options:Ut(132,24,2.2),seed:808},blackSpruce:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.61,.59,.59],leafTint:[.4,.55,.98],options:Ut(115,20,1.8),seed:909},cottonwood:{preset:`Aspen Large`,conifer:!1,bark:`oak`,leaf:`aspen`,barkTint:[.82,.83,.75],leafTint:[.52,.82,.74],options:{branch:{angle:{1:48}},leaves:{count:28,size:3.3}},seed:1010},snag:{preset:`Pine Large`,conifer:!0,bark:`pine`,leaf:`pine`,barkTint:[.36,.33,.37],leafTint:[.3,.3,.3],options:{branch:{angle:{1:96},children:{0:70},gnarliness:{0:.06,1:.25}},leaves:{count:0}},seed:707}},Gt=e=>Wt[e]??Wt.spruce;function Kt({species:e,form:t}){return e===`snag`?`dead`:t===2?`shrub`:Gt(e).conifer?t===1?`sapling`:e===`pine`||e===`douglasFir`?`open`:e===`hemlock`||e===`cedar`?`draped`:`spire`:`broad`}var qt=Math.PI*(3-Math.sqrt(5));function Jt(e,t=!1){let n=[],r=e=>n.push(e.x,e.y,e.z);if(e===`broad`||e===`shrub`){let n=new de(1,0),i=n.getAttribute(`position`),a=e===`shrub`;for(let e=0;e<(t?6:a?9:13);e++){let n=e*qt,o=e/(t?5:a?8:12),s=Math.sin(Math.PI*(.16+o*.84)),c=(a?.35:.28)*s;for(let t=0;t<i.count;t++){let s=.19+Math.sin(e*31)*.045;r(new X(s*i.getX(t)+c*Math.cos(n),.24+o*.54+i.getY(t)*(a?.32:.29),s*i.getZ(t)+c*Math.sin(n)))}}n.dispose()}else{let n=e===`open`,i=e===`draped`,a=e===`sapling`,o=t?5:a?6:n?9:i?11:13,s=t?3:a?4:6;for(let e=0;e<o;e++){let t=e/o;for(let a=0;a<s;a++){let o=e*s+a,c=e*qt+(a+.12*Math.sin(o*17))*2*Math.PI/s,l=(.41+.085*Math.sin(47*o))*(1-t)**(n?.55:.83),u=.105+.83*t+.024*Math.sin(29*o),d=l*(i?.29:n?.1:.21),f=(e,t,n=0)=>new X(Math.cos(c+n)*e*l,u+t,Math.sin(c+n)*e*l),p=f(0,-.065),m=f(.36,.075),h=[f(.1,0),f(.7,-d*.6,-.57),f(1,-d,-.19),f(.72,-d*.65),f(.93,-d,.21),f(.64,-d*.55,.59)];for(let e=0;e<h.length;e++){let t=h[e],n=h[(e+1)%h.length];for(let e of[m,n,t,p,t,n])r(e)}}}}let i=1/0,a=-1/0,o=0;for(let e=0;e<n.length;e+=3)i=Math.min(i,n[e+1]),a=Math.max(a,n[e+1]),o=Math.max(o,Math.hypot(n[e],n[e+2]));for(let e=0;e<n.length;e+=3)n[e]/=2*o,n[e+2]/=2*o,n[e+1]=(n[e+1]-i)/(a-i);let s=new Le;return s.name=`forest-crown-`+e,s.setAttribute(`position`,new m(n,3)),s.computeVertexNormals(),s}function Yt(e){let t=t=>e.fields.indexOf(t),n=e.fields.length,r=t(`x`),i=t(`y`),a=t(`z`),o=t(`height`),s=t(`crownWidth`),c=t(`species`),l=t(`crownBase`),u=t(`dbhCm`),d=t(`form`),f=t(`source`),p=t(`tone`),m=[],h=[];for(let t=0;t<e.count;t++){let g=t*n,_=e.data[g+o],v=l>=0?e.data[g+l]:-1,y=u>=0?e.data[g+u]:0,b=d>=0?e.data[g+d]:0;if(!(f>=0&&e.data[g+f]===2||v>=0&&Number.isFinite(v)||y>0||b>0)||!Number.isFinite(_)||_<=0||![e.data[g+r],e.data[g+i],e.data[g+a]].every(Number.isFinite)){h.push(t);continue}let x=s>=0?e.data[g+s]:NaN;m.push({record:t,ordinal:m.length,tone:p>=0&&Number.isFinite(e.data[g+p])?Math.max(0,Math.min(1,e.data[g+p])):.5,x:e.data[g+r],y:e.data[g+i],z:e.data[g+a],species:e.species[e.data[g+c]]??`spruce`,height:_,width:Number.isFinite(x)&&x>0?x:_*.2,crownBase:Number.isFinite(v)&&v>=0?Math.min(1,v):b>0?0:.3,dbhMeters:Number.isFinite(y)&&y>0?y/100:Math.max(.025,_*.012),form:b===1||b===2?b:0})}return{components:m,keep:h}}function Q(e,t){if(t.length===e.count)return e;let n=[];for(let r of t)for(let t=0;t<e.fields.length;t++)n.push(e.data[r*e.fields.length+t]);let r=e.ids;return{...e,count:t.length,data:n,...r?{ids:t.map(e=>r[e])}:{}}}var Xt=(e,t)=>Math.floor(e/t+.5);function Zt(e,t=24){if(!e.length)return 250;let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)n=Math.min(n,t.x),r=Math.max(r,t.x),i=Math.min(i,t.y),a=Math.max(a,t.y);let o=250,s=()=>(Xt(r,o)-Xt(n,o)+1)*(Xt(a,o)-Xt(i,o)+1);for(;s()>t;)o*=2;return o}function Qt(e,t=K(new a)){let{components:n,keep:r}=Yt(e),i=new x;i.name=`stand-components`;let o=new Map,c=new Set(n.map(Kt)),l=Zt(n,Math.min(24,Math.floor(48/Math.max(1,c.size)))),u=new Set,d=K(1e10),f=K(0),p=K(new X),m=xe(Ue(S.xy.add(t),U(.06711056,.00583715)).fract().mul(52.9829189)),h=z(f.greaterThan(.5),V(.5),m),g=I(d,s(d.mul(1.2),d.add(.001)),ie(se.sub(p))),_=K(new re),v=K(new re),y=z(h.greaterThanEqual(g).and($e(se.x,se.z,_,v).not()),V(1),V(0));for(let e of n){let t=`${Xt(e.x,l)},${Xt(e.y,l)}`;u.add(t);let n=`${t}:${Kt(e)}`,r=o.get(n)??[];r.push(e),o.set(n,r)}let b=new Float32Array(n.length*2);for(let e of n)b.set([e.x,e.y],e.ordinal*2);let C=[],w=new et,E=new Te,D=new X,O=new X;for(let e of o.values()){let t=e[0],r=t.species===`snag`?null:Jt(Kt(t),n.length>2500),a=new N(.5,.5,1,8);a.translate(0,.5,0);for(let[t,n]of[[`crown`,r],[`trunk`,a]]){if(!n)continue;let r=new ye({roughness:1,metalness:0});r.colorNode=q(It);let a=new ut({toneMapped:!1});r.opacityNode=a.opacityNode=y,r.alphaTest=a.alphaTest=.5;let o=new F(n,r,e.length);o.layers.enable(1),o.castShadow=o.receiveShadow=!0;let s=new Float32Array(e.length*3),c=new T;e.forEach((e,n)=>{let r=e.height*e.crownBase,i=e.height-r,a=t===`crown`?e.width:e.dbhMeters,l=t===`crown`?i:e.height*.96;D.set(e.x,e.z+(t===`crown`?r:0),-e.y),O.set(a,l,a),E.setFromAxisAngle(qe.DEFAULT_UP,2*Math.PI*((e.x*.173+e.y*.293+e.tone)%1)),o.setMatrixAt(n,w.compose(D,E,O));let u=Gt(e.species),d=t===`crown`?u.leafTint:u.barkTint,f=.8+.4*e.tone;c.setRGB(f*d[0]*(t===`crown`?.12:.2),f*d[1]*(t===`crown`?.18:.17),f*d[2]*(t===`crown`?.1:.13)),c.toArray(s,n*3),o.setColorAt(n,c)}),o.computeBoundingBox(),o.computeBoundingSphere(),i.add(o),C.push({mesh:o,normal:r,flat:a,rows:e,colours:s})}}let k=null,A=e=>{let t=new T;for(let n of C)n.rows.forEach((r,i)=>{let a=r.ordinal*3;e?t.setRGB(e[a]/255,e[a+1]/255,e[a+2]/255):t.fromArray(n.colours,i*3),n.mesh.setColorAt(i,t)}),n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0)};return{group:i,xy:b,count:n.length,chunks:u.size,draws:C.length,chunkMeters:l,naniteTrees:Q(e,r),culling(e){for(let t of C)t.mesh.frustumCulled=e},viewingGap(e,t){_.value.copy(e),v.value.copy(t)},transition(e,t){d.value=e??1e10,t&&p.value.copy(t)},flat(e){f.value=+!!e;for(let t of C)t.mesh.material=e?t.flat:t.normal;A(e?k:null)},setClasses(e){k=e,f.value>.5&&A(e)}}}function $t(e){if(!e?.count)return null;let t=t=>e.fields.indexOf(t),n=e.fields.length;if([`x`,`y`,`z`,`kind`,`length`,`diameter`,`heading`].some(e=>t(e)<0))return null;let r=new x;r.name=`treated-stems`;let i=new N(.45,.5,1,8);i.translate(0,.5,0);let a=new ye({color:6838346,roughness:1}),o=new Map,s=new Te,c=new X,l=new X;for(let r=0;r<e.count;r++){let i=i=>e.data[r*n+t(i)],a=i(`x`),u=i(`y`),d=i(`z`),f=i(`length`),p=i(`diameter`),m=e.kinds[i(`kind`)];if(![a,u,d,f,p].every(Number.isFinite)||f<=0||p<=0||![`stump`,`felled`,`log`,`snag`].includes(m))continue;let h=m===`felled`||m===`log`,g=(Number.isFinite(i(`heading`))?i(`heading`):0)*Math.PI/180;s.setFromUnitVectors(new X(0,1,0),h?new X(Math.sin(g),0,-Math.cos(g)):new X(0,1,0)),c.set(a,d+(h?p*.5:0),-u),l.set(p,f,p);let _=`${Math.floor(a/250)},${Math.floor(u/250)}`,v=o.get(_)??[];if(v.push(new et().compose(c,s,l)),o.set(_,v),m===`felled`)for(let e of[.55,.7,.85])for(let t of[-1,1]){let n=new X(Math.sin(g+t*.65),.1,-Math.cos(g+t*.65)).normalize();s.setFromUnitVectors(new X(0,1,0),n),c.set(a+Math.sin(g)*f*e,d+p*.5,-u-Math.cos(g)*f*e),v.push(new et().compose(c,s,l.set(p*.2,f*.13,p*.2)))}}for(let e of o.values()){let t=new F(i,a,e.length);e.forEach((e,n)=>t.setMatrixAt(n,e)),t.computeBoundingBox(),t.computeBoundingSphere(),t.layers.enable(1),t.castShadow=t.receiveShadow=!0,r.add(t)}return r}var en=Object.freeze({resolutionScale:1,maxFps:0,maxInFlight:2,dissolveMode:`pixels`,dissolvePixels:4,dissolveReferenceHeight:1080,frustumCulling:!0});function tn(e,t=en){let n={...t};if(!e||typeof e!=`object`||Array.isArray(e))return n;let r=e,i=(e,t,i,a=!1)=>{let o=r[e];typeof o==`number`&&Number.isFinite(o)&&Object.assign(n,{[e]:a?Math.round(Math.min(i,Math.max(t,o))):Math.min(i,Math.max(t,o))})};return i(`resolutionScale`,.5,1),i(`maxInFlight`,1,3,!0),i(`dissolvePixels`,.5,16),i(`dissolveReferenceHeight`,240,4320,!0),r.maxFps===0?n.maxFps=0:i(`maxFps`,15,120,!0),(r.dissolveMode===`pixels`||r.dissolveMode===`relative`)&&(n.dissolveMode=r.dissolveMode),typeof r.frustumCulling==`boolean`&&(n.frustumCulling=r.frustumCulling),n}function nn(e){let t={};for(let[n,r]of[[`renderScale`,`resolutionScale`],[`maxfps`,`maxFps`],[`gpuqueue`,`maxInFlight`],[`cutoffpx`,`dissolvePixels`],[`referenceheight`,`dissolveReferenceHeight`]])e.has(n)&&(t[r]=e.get(n)?.trim()?Number(e.get(n)):NaN);return e.has(`dissolve`)&&(t.dissolveMode=e.get(`dissolve`)),(e.get(`culling`)===`0`||e.get(`culling`)===`1`)&&(t.frustumCulling=e.get(`culling`)===`1`),tn(t)}function rn(e,t,n=e.dissolvePixels){return n*(e.dissolveMode===`relative`?t/e.dissolveReferenceHeight:1)}function an(e,t,n,r,i=90){return Math.max(0,Math.min(e,Math.max(0,Math.min(t-n,r)-i)/1.2))}var on=class extends at{frustumCulling=!0;all=new n;_cull(e,t){this.all.projectionMatrix.makeScale(1e-10,1e-10,1e-10),super._cull(e,this.frustumCulling?t:this.all)}},sn=new URLSearchParams(location.search),cn=sn.get(`bake`)===`plain`,ln=sn.get(`bakememory`)===`keep`;function un(e,t,n){if(cn)return n();let r={target:e.getRenderTarget(),colour:e.getClearColor(new T),alpha:e.getClearAlpha()};e.setClearColor(0,0);for(let n of t)e.setRenderTarget(n),e.clear();e.setRenderTarget(r.target),e.setClearColor(r.colour,r.alpha);let i=t.filter(e=>e.texture.generateMipmaps);for(let e of i)e.texture.generateMipmaps=!1;let a=e,o=e.render.bind(e),s=!1;a.clearDepth=()=>{s=!0},a.render=(t,n)=>{if(!s)return o(t,n);s=!1;let r=[e.autoClear,e.autoClearColor,e.autoClearDepth,e.autoClearStencil];e.autoClear=!0,e.autoClearColor=!1,e.autoClearDepth=!0,e.autoClearStencil=!1;try{return o(t,n)}finally{[e.autoClear,e.autoClearColor,e.autoClearDepth,e.autoClearStencil]=r}};try{n()}finally{delete a.clearDepth,delete a.render;let t=e.backend;for(let e of i)e.texture.generateMipmaps=!0,t.generateMipmaps(e.texture)}}var dn={rgba16float:8,rgba8unorm:4,"rgba8unorm-srgb":4,depth24plus:4,"depth24plus-stencil8":4,depth32float:4,depth16unorm:2};function fn(...e){if(!ln)for(let t of e)t.depthTexture||=new ee(t.width,t.height)}function pn(e,t){if(ln)return 0;let n=e.backend,r=e=>e.width*e.height*e.depthOrArrayLayers*e.sampleCount*(dn[e.format]??4),i=0;for(let e of t){for(let t of e.textures){let e=n.get(t);e.msaaTexture&&(i+=r(e.msaaTexture),e.msaaTexture.destroy(),delete e.msaaTexture)}let t=e.depthTexture;if(t){let e=n.get(t).texture;e&&(i+=r(e)),t.dispose()}}return i}var mn=class{inFlight=0;latencyMs=0;completed=0;skippedQueue=0;skippedFps=0;failures=0;last=-1/0;pending=new Set;allow(e,t,n){return this.inFlight>=n?(this.skippedQueue++,!1):t>0&&e-this.last+.01<1e3/t?(this.skippedFps++,!1):(this.last=e,!0)}submitted(e,t,n=()=>performance.now(),r){this.inFlight++;let i=!1,a,o=e.then(()=>{this.completed++},e=>{this.failures++,i=!0,a=e}).finally(()=>{let e=Math.max(0,n()-t);this.latencyMs=this.latencyMs?this.latencyMs*.8+e*.2:e,this.inFlight--,this.pending.delete(o),i&&r?.(a)});this.pending.add(o)}async drain(){await Promise.all(this.pending)}stats(){return{inFlight:this.inFlight,completionLatencyMs:this.latencyMs,completed:this.completed,skippedQueue:this.skippedQueue,skippedFps:this.skippedFps,failures:this.failures}}},hn=.08,gn=1.2,_n=(gn/hn)**(1/10),vn=Array.from({length:17},(e,t)=>t===10?gn:t>10?gn*_n**(t-10):hn*_n**t);function yn(e){if(!(e>0))return 0;let t=Math.round(Math.log(e/hn)/Math.log(_n));return Math.min(16,Math.max(0,t))}var bn=e=>vn[e],xn=(e,t)=>e+t*17;function Sn(e){let t=e.map(yn);return{binOf:t,bins:[...new Set(t)].sort((e,t)=>e-t)}}function Cn(e){if(!e.length)return{mean:0,p90:0};let t=Float64Array.from(e).sort(),n=0;for(let e=0;e<t.length;e++)n+=t[e];return{mean:n/t.length,p90:t[Math.floor(t.length*.9)]??0}}function wn(e){let t=e.length,n=0;for(let r=0;r<t;r++)e[r]>=n&&(n=e[r]+1);let r=new Uint32Array(n+1);for(let n=0;n<t;n++)r[e[n]+1]++;for(let e=0;e<n;e++)r[e+1]+=r[e];let i=new Uint32Array(t);for(let n=0;n<t;n++)i[r[e[n]]++]=n;return i}function Tn(e,t,n=.1){let r=Math.round(e/n)|0,i=Math.round(t/n)|0,a=2166136261^Math.imul(r,2654435761);return a=Math.imul(a^a>>>16,2246822507),a^=Math.imul(i,3266489909),a=Math.imul(a^a>>>13,668265263),(a^a>>>16)>>>0}function En(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Dn=new Float64Array(1),On=new Uint32Array(Dn.buffer),kn={Null:1,Undefined:2,True:3,False:4,Number:5,Numbers:6,String:7,Array:8,Object:9,Typed:10,Other:11};function An(e){let t=2654435769,n=2246822507,r=3266489909,i=668265263,a=(e,a)=>{t=Math.imul(t^e,2654435761),t^=t>>>15,n=Math.imul(n^a,2246822519),n^=n>>>13,r=Math.imul(r^e,3266489917),r^=r>>>16,i=Math.imul(i^a,668265263),i^=i>>>14},o=e=>{a(kn.String,e.length);for(let t=0;t+1<e.length;t+=2)a(e.charCodeAt(t),e.charCodeAt(t+1));e.length&1&&a(e.charCodeAt(e.length-1),1540483477)},s=e=>{a(kn.Typed,e.byteLength),o(Object.prototype.toString.call(e));let s=e.byteLength>>>2,c=e.byteOffset%4==0?new Uint32Array(e.buffer,e.byteOffset,s):new Uint32Array(new Uint8Array(e.buffer,e.byteOffset,s*4).slice().buffer),l=t,u=n,d=r,f=i,p=0;for(;p+1<s;p+=2){let e=c[p],t=c[p+1];l=Math.imul(l^e,2654435761),l^=l>>>15,u=Math.imul(u^t,2246822519),u^=u>>>13,d=Math.imul(d^e,3266489917),d^=d>>>16,f=Math.imul(f^t,668265263),f^=f>>>14}t=l,n=u,r=d,i=f,p<s&&a(c[p],1540483477);let m=new Uint8Array(e.buffer,e.byteOffset+s*4,e.byteLength-s*4);for(let e of m)a(e,374761393)},c=e=>{if(typeof e==`number`)a(kn.Number,0),Dn[0]=e,a(On[0],On[1]);else if(e===null)a(kn.Null,0);else if(e===void 0)a(kn.Undefined,0);else if(typeof e==`string`)o(e);else if(typeof e==`boolean`)a(e?kn.True:kn.False,0);else if(Array.isArray(e)){let t=e.length;a(kn.Array,t);for(let n=0;n<t;){if(typeof e[n]!=`number`){c(e[n++]);continue}let r=n+1;for(;r<t&&typeof e[r]==`number`;)r++;for(a(kn.Numbers,r-n);n<r;n++)Dn[0]=e[n],a(On[0],On[1])}}else if(ArrayBuffer.isView(e))s(e);else if(e instanceof ArrayBuffer)s(new Uint8Array(e));else if(typeof e==`object`){let t=Object.keys(e);a(kn.Object,t.length);for(let n of t)o(n),c(e[n])}else a(kn.Other,0),o(String(e))};c(e);let l=e=>(e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^e>>>16);t=l(t),n=l(n^t),r=l(r^n),i=l(i^r),t=l(t^i);let u=e=>(e>>>0).toString(16).padStart(8,`0`);return u(t)+u(n)+u(r)+u(i)}function jn(e){let t=e.liveTreeTiles,n=t&&typeof t==`object`?{...t,generation:void 0}:t;return An({...e,createdAt:void 0,environment:void 0,...t===void 0?{}:{liveTreeTiles:n}})}var Mn=419430400;function Nn(e,t){try{let n=JSON.parse(e).packages?.[`node_modules/${t}`];return!n||typeof n.version!=`string`||!n.version?null:typeof n.integrity==`string`&&n.integrity?`${n.version} ${n.integrity}`:n.version}catch{return null}}function Pn(e){return!e.ezTree||!e.meshoptimizer||!e.engine?null:JSON.stringify({format:e.format??1,grow:e.grow??2,engine:e.engine,ezTree:e.ezTree,meshoptimizer:e.meshoptimizer})}function Fn(e,t){let{look:n,seed:r,height:i,ratio:a,crownBase:o,leafMask:s}=t;return`${e}\n${JSON.stringify({look:n,seed:r,height:i,ratio:a,crownBase:o})}\n${s?An([s.size,s.bits]):`no mask`}`}function In(e,t=``){let n=[];for(let r of Object.keys(e).sort()){let i=e[r],a=t?`${t}.${r}`:r;ArrayBuffer.isView(i)?n.push([a,i]):i&&typeof i==`object`&&n.push(...In(i,a))}return n}function Ln(e){return In(e).reduce((e,[,t])=>e+t.byteLength,0)}function Rn(e){let t=(e,n)=>{let r={};for(let i of Object.keys(e).sort()){if(i===`ms`||n&&i===`id`)continue;let a=e[i];r[i]=a&&typeof a==`object`&&!ArrayBuffer.isView(a)&&!Array.isArray(a)?t(a,!1):a}return r};return An(t(e,!0))}function zn(e,t,n,r=Mn,i=new Set){let a=e.filter(e=>e.namespace!==t).map(e=>e.key),o=e.filter(e=>e.namespace===t).sort((e,t)=>e.at-t.at||(e.key<t.key?-1:1)),s=o.reduce((e,t)=>e+t.bytes,0)+n;for(let e of o){if(s<=r)break;i.has(e.key)||(a.push(e.key),s-=e.bytes)}return a}var Bn=`pgmaps-tree-cache`,Vn=`entries`,Hn=`trees`,Un=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error??Error(`IndexedDB request failed`))}),Wn=e=>new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=e.onabort=()=>n(e.error??Error(`IndexedDB transaction failed`))});function Gn(){try{indexedDB.deleteDatabase(Bn)}catch{}}async function Kn(e,t=Mn){let n,r=new Map;try{let e=indexedDB.open(Bn,1);e.onupgradeneeded=()=>{e.result.createObjectStore(Vn,{keyPath:`key`}),e.result.createObjectStore(Hn)},n=await Un(e);for(let e of await Un(n.transaction(Vn).objectStore(Vn).getAll()))r.set(e.key,e)}catch{return null}let i={hits:0,misses:0,writes:0,evicted:0},a=null,o=new Set,s=e=>{a=e instanceof Error?e.message:String(e)},c=async e=>{if(!e.length)return;let t=n.transaction([Vn,Hn],`readwrite`,{durability:`relaxed`});for(let n of e)t.objectStore(Vn).delete(n),t.objectStore(Hn).delete(n);await Wn(t);for(let t of e)r.delete(t);i.evicted+=e.length};try{await c(zn([...r.values()],e,0,t))}catch(e){return s(e),null}let l=Promise.resolve();return{entry:e=>a?void 0:r.get(e),async read(e){let t=r.get(e);if(a||!t)return null;try{o.add(e);let r=await Un(n.transaction(Hn).objectStore(Hn).get(e));if(!r)return i.misses++,null;i.hits++,t.at=Date.now();try{n.transaction(Vn,`readwrite`,{durability:`relaxed`}).objectStore(Vn).put(t)}catch{}return r}catch(e){return s(e),null}},write(u,d){if(a)return Promise.resolve(!1);let f=l.then(async()=>{if(a)return!1;try{let a={key:u,namespace:e,bytes:Ln(d),at:Date.now(),digest:Rn(d)};o.add(u),await c(zn([...r.values()].filter(e=>e.key!==u),e,a.bytes,t,o));let s=a.bytes;for(let e of r.values())e.key!==u&&(s+=e.bytes);if(s>t)return!1;let l=n.transaction([Vn,Hn],`readwrite`,{durability:`relaxed`});return l.objectStore(Vn).put(a),l.objectStore(Hn).put(d,u),await Wn(l),r.set(u,a),i.writes++,!0}catch(e){return s(e),!1}});return l=f,f},async clear(){try{let e=n.transaction([Vn,Hn],`readwrite`,{durability:`relaxed`});return e.objectStore(Vn).clear(),e.objectStore(Hn).clear(),await Wn(e),r.clear(),!0}catch(e){return s(e),!1}},stats:()=>{let n=[...r.values()].filter(t=>t.namespace===e);return{entries:n.length,bytes:n.reduce((e,t)=>e+t.bytes,0),capBytes:t,otherNamespaces:r.size-n.length,...i,failed:a}}}}var qn=`{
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
`,Jn=`../textures/`,Yn=1024,Xn=new Map,Zn=(e,t)=>{let n=Xn.get(e);return n||Xn.set(e,n=Ct(e,Yn,t)),n},Qn=e=>Zn(`${Jn}${e}_color_1k.jpg`,!1),$n=e=>Zn(`${Jn}${e}_color.png`,!0);function er(e,[t,n,r]){let i=new Uint8ClampedArray(e.px);for(let e=0;e<i.length;e+=4)i[e]*=t,i[e+1]*=n,i[e+2]*=r;return{px:i,alphaScales:e.alphaScales,mask:e.mask}}var tr=Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-1)),nr=0,rr=[];async function ir(e){nr>=tr?await new Promise(e=>rr.push(e)):nr++;try{return await e()}finally{let e=rr.shift();e?e():nr--}}var ar=3e4,or=[],sr,cr={spawned:0,jobs:0};function lr(e,t){return ir(()=>new Promise((n,r)=>{let i=or.pop();i||(i=new Worker(new URL(new URL(`tree-worker-Zal_EyDl.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),cr.spawned++),cr.jobs++;let a=i;a.onmessage=e=>{a.onmessage=a.onerror=null,or.push(a),clearTimeout(sr),sr=setTimeout(()=>or.splice(0).forEach(e=>e.terminate()),ar),n(e.data)},a.onerror=e=>(a.terminate(),r(Error(`tree worker: ${e.message}`))),a.postMessage({...e,id:t})}))}var ur=new URLSearchParams(location.search).get(`treecache`)!==`0`;ur||Gn();var dr=null,fr=null,pr=()=>fr??=(async()=>ur?(dr=Pn({engine:`1.0.0+6bec4c2`,ezTree:Nn(qn,`@dgreenheck/ez-tree`),meshoptimizer:Nn(qn,`meshoptimizer`)}),dr?Kn(dr):null):null)().catch(()=>null),mr=new Map,hr=/\+[0-9a-f]{7,40}$/.test(`1.0.0+6bec4c2`);async function gr(e,t){let n=await pr();if(!n||!dr)return lr(e,t);let r=Fn(dr,e),i=e=>(`error`in e||n.write(r,e),e),a=n.entry(r);if(!a)return i(await lr(e,t));let o=e.look.conifer;hr&&!mr.has(o)&&mr.set(o,Promise.resolve(!0));let s=mr.get(o);if(!s){let r=lr(e,t);s=r.then(async e=>`error`in e?!1:Rn(e)===a.digest||(console.warn(`pgmaps trees: a cached tree no longer matches its growth (bump GROW_VERSION in tree-cache-key.ts); the cache is emptied`),await n.clear(),!1),()=>!1),mr.set(o,s);let c=await r;return await s?c:i(c)}if(await s){let e=await n.read(r);if(e)return e}return i(await lr(e,t))}var _r=new Map;function vr(e,t){let n=JSON.stringify({...e,leafMask:null}),r=_r.get(n);return r||(r=gr(e,t),_r.set(n,r),r.then(e=>`error`in e&&_r.delete(n),()=>_r.delete(n))),r}Object.assign(globalThis,{pgmapsTrees:{stats:async()=>({cache:ur,pool:{...cr,idle:or.length},store:(await pr())?.stats()??null,namespace:dr}),clear:async()=>(await pr())?.clear()??!1,replies:()=>Promise.all([..._r].map(async([e,t])=>[e,await t]))}});var yr=e=>{let t=nt(e,`float`);return e=>t.element(ge(e))};async function br(e,t,n=[]){let r=performance.now(),{fields:i,data:a,count:o}=e.trees,s=i.length,c=Object.fromEntries([`x`,`y`,`z`,`species`,`height`,`crownWidth`,`tone`].map(e=>[e,i.indexOf(e)]));if(c.x<0||c.y<0||c.z<0||c.species<0||c.height<0)throw Error(`The package's trees lack x, y, z, species or height.`);let l=new Map;for(let e=0;e<o;e++){let t=a[e*s+c.species];l.has(t)||l.set(t,[]),l.get(t).push(e)}for(let e of n)l.has(e.species)||l.set(e.species,[]);let u=[...l.keys()].sort((e,t)=>e-t),d=new Map,f=u.map(t=>e.trees.species[t]??`spruce`),p=[],m=new Int32Array(o),h=new Float64Array(o),g=[];for(let[t,r]of u.entries()){let i=f[t],o=Gt(i),u=e.species?.[i],_=l.get(r),v=_.map(e=>{let t=e*s,n=c.crownWidth>=0?a[t+c.crownWidth]:NaN;return Number.isFinite(n)&&n>0?n/Math.max(1,a[t+c.height]):u?.crownRatio??.25}),y=Sn(v),{binOf:b}=y,x=n.filter(e=>e.species===r).map(e=>yn(e.ratio)),S=[...new Set([...y.bins,...x])].sort((e,t)=>e-t),C=(await $n(o.leaf)).mask,w=new Map;for(let e of S)w.set(e,p.length),p.push({job:{look:o,seed:xn(o.seed,e),height:20,ratio:bn(e),crownBase:u?.crownBase??null,leafMask:C},species:r,layer:t,bin:e});x.length&&d.set(r,[...new Set(x)].map(e=>w.get(e))),_.forEach((e,t)=>{m[e]=w.get(b[t]),h[e]=v[t]}),g.push(`${i}: ${_.length} stems, crown/height rungs ${S.map(e=>`${e}:${bn(e).toFixed(2)}`).join(` / `)}`)}let _=await Promise.all(p.map(({job:e},t)=>vr(e,t))),v=_.map((e,t)=>{if(`error`in e)throw Error(`growing ${f[p[t].layer]}: ${e.error}`);let{src:n,radius:r,height:i}=e;return{...e,id:t,name:`${f[p[t].layer]}-${t}`,radius:r,height:i,src:n}});_.forEach((e,t)=>{`error`in e||g.push(`  type ${t}: rung ${p[t].bin} ratio ${p[t].job.ratio.toFixed(2)} grown ${e.grown.toFixed(2)} (x${e.squash.toFixed(2)} across), ${(e.idx.length/3).toLocaleString()} tris, ${Math.round(e.ms)} ms`)});let y=_.map((e,t)=>`error`in e?p[t].job.ratio:e.grown*e.squash),b=new Float64Array(o);for(let e=0;e<o;e++)b[e]=Math.abs(h[e]/y[m[e]]-1);let x=wn(m),S=new Float32Array(o*4),C=new Float32Array(o*4);for(let e=0;e<o;e++){let t=x[e],n=t*s,r=e*4,i=Math.sin(a[n+c.x]*12.9898+a[n+c.y]*78.233)*43758.5453%1*Math.PI*2,o=c.tone>=0?a[n+c.tone]:.5;S[r]=a[n+c.x],S[r+1]=a[n+c.z],S[r+2]=-a[n+c.y],S[r+3]=a[n+c.height]/20,C[r]=Math.cos(i),C[r+1]=Math.sin(i),C[r+2]=m[t],C[r+3]=Number.isFinite(o)?o:.5}let w=await kt(f.map(async e=>er(await Qn(Gt(e).bark),Gt(e).barkTint)),Yn),T=await kt(f.map(async e=>er(await $n(Gt(e).leaf),Gt(e).leafTint)),Yn);w.colorSpace=T.colorSpace=ke,T.wrapS=T.wrapT=Ie;let E=p.map(e=>e.layer),D={bark:w,leaf:T,barkLayerOf:yr(E),leafLayerOf:yr(E),alphaToCoverage:t>1,leafDither:t===1&&lt},O=null,k=()=>O??=Cn(b);return{types:v,instances:{a:S,b:C},textures:D,barkLayers:E,leafLayers:E,residual:{get mean(){return k().mean},get p90(){return k().p90},lines:g},growMs:performance.now()-r,extraTypes:d}}var xr=[.35,.6,.85],Sr=1e3,Cr=.35;function wr(e){let t=t=>e.indexOf(t);return{x:t(`x`),y:t(`y`),z:t(`z`),species:t(`species`),height:t(`height`),crownWidth:t(`crownWidth`),tone:t(`tone`),stride:e.length}}function Tr(e,t,n=()=>void 0){let r=wr(e.fields),i=e.fields.indexOf(`source`),a=e.fields.indexOf(`expansion`);if(i>=0&&e.data[t*r.stride+i]===2||a>=0&&e.data[t*r.stride+a]===1||r.crownWidth<0||r.height<0)return!1;let o=t*r.stride,s=e.data[o+r.crownWidth],c=e.data[o+r.height];if(!(s>0&&c>0))return!1;let l=n(e.species[e.data[o+r.species]]??``)??.2;return s/c>Math.max(1,4*l)}function Er(e,t={}){let n=t.cell??30,r=wr(e.fields);if(r.x<0||r.y<0||r.height<0||r.species<0)return null;let i=t.extent?.west??1/0,a=t.extent?.south??1/0,o=t.extent?.east??-1/0,s=t.extent?.north??-1/0,c=!!t.extent,l=new Uint8Array(e.count),[u,d]=t.eye??[0,0],f=0,p=new Float64Array(e.species.length),m=[];for(let n=0;n<e.count;n++){let h=n*r.stride,g=e.data[h+r.species];if(g>=0&&g<p.length&&!t.notCommon?.(e.species[g]??``)&&p[g]++,m.push(e.data[h+r.height]),!Tr(e,n,t.speciesRatio)){f=Math.max(f,Math.hypot(e.data[h+r.x]-u,e.data[h+r.y]-d));continue}if(l[n]=1,c=!0,t.extent)continue;let _=e.data[h+r.crownWidth]/2;i=Math.min(i,e.data[h+r.x]-_),o=Math.max(o,e.data[h+r.x]+_),a=Math.min(a,e.data[h+r.y]-_),s=Math.max(s,e.data[h+r.y]+_)}if(!c)return null;i=Math.floor(i/n)*n,a=Math.floor(a/n)*n;let h=Math.max(1,Math.ceil((o-i)/n)),g=Math.max(1,Math.ceil((s-a)/n)),_=h*g,v=e.species.length,y=new Float64Array(_),b=new Float64Array(_),x=new Float64Array(_),S=new Float32Array(_*v),C=new Uint8Array(_),w=new Uint8Array(_);for(let t=0;t<e.count;t++){let o=t*r.stride,s=e.data[o+r.x],c=e.data[o+r.y],u=e.data[o+r.height],d=(r.crownWidth>=0&&e.data[o+r.crownWidth]>0?e.data[o+r.crownWidth]:u*.2)/2,f=e.data[o+r.species],p=Math.floor((s-d-i)/n),m=Math.floor((s+d-i)/n),_=Math.floor((c-d-a)/n),T=Math.floor((c+d-a)/n),E=Math.PI*d*d;for(let e=Math.max(0,_);e<=Math.min(g-1,T);e++)for(let r=Math.max(0,p);r<=Math.min(h-1,m);r++){let o=p===m&&_===T?1:Dr(s,c,d,i+r*n,a+e*n,n);if(o<=0)continue;let g=e*h+r,D=E*o;y[g]+=u*D,b[g]+=D,x[g]+=D,f>=0&&f<v&&(S[g*v+f]+=D),w[g]=1,l[t]&&(C[g]=1)}}let T=new Float32Array(_),E=new Float32Array(_);for(let e=0;e<_;e++){T[e]=b[e]>0?y[e]/b[e]:NaN,E[e]=Math.min(1,x[e]/(n*n));let t=0;for(let n=0;n<v;n++)t+=S[e*v+n];if(t>0)for(let n=0;n<v;n++)S[e*v+n]/=t}let D=0;p.forEach((e,t)=>e>p[D]&&(D=t)),m.sort((e,t)=>e-t);let O=m.length?m[Math.floor(m.length/2)]:22;return{west:i,south:a,cell:n,columns:h,rows:g,height:T,crownShare:E,shares:S,aggregate:C,touched:w,species:e.species,realReach:f,commonSpecies:D,medianHeight:O}}function Dr(e,t,n,r,i,a){let o=0,s=0;for(let c=0;c<4;c++)for(let l=0;l<4;l++){let u=e-n+(c+.5)/4*2*n,d=t-n+(l+.5)/4*2*n;(u-e)**2+(d-t)**2>n*n||(s++,u>=r&&u<r+a&&d>=i&&d<i+a&&o++)}return s?o/s:0}function Or(e,t,n=0){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435761);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}function kr(e){if(!Array.isArray(e)||e.length!==2||!e.every(e=>typeof e==`number`&&Number.isFinite(e)))return null;let[t,n]=e,r=n-t;if(r<0&&(r+=360),!(r+16<360))return null;let i=((t-8)%360+360)%360;return[i,i+r+16]}function Ar(e,[t,n]){return((e-t)%360+360)%360<=n-t+1e-9}function jr(e,t,n,r={}){let i=[[],[],[]],a=e.species.length,[o,s]=r.eye??[0,0],c=r.maxReach??1/0;for(let l=0;l<e.rows;l++)for(let u=0;u<e.columns;u++){let d=l*e.columns+u,f=e.west+(u+.5+(Or(u,l,1)-.5)*.4)*e.cell,p=e.south+(l+.5+(Or(u,l,2)-.5)*.4)*e.cell,m=Math.hypot(f-o,p-s);if(m>c||r.bearings&&m>500&&!Ar(Math.atan2(f-o,p-s)*180/Math.PI,r.bearings))continue;let h=!e.touched[d]&&m>e.realReach+e.cell;if(!r.fill&&!e.aggregate[d]&&!h)continue;let g=(n(f,p)??(e.touched[d]?e.crownShare[d]:0))*(r.keepAt?.(f,p)??1);if(!(g>=.08))continue;let _=e.commonSpecies,v=0;for(let t=0;t<a;t++)e.shares[d*a+t]>v&&(v=e.shares[d*a+t],_=t);let y=r.standAt?.(f,p),b=Number.isFinite(e.height[d])?e.height[d]:e.medianHeight;if(y){b=y.heightMeters;let t=y.species.filter(t=>t.share>0&&e.species.includes(t.species)),n=t.reduce((e,t)=>e+t.share,0),r=Or(u,l,7)*n;for(let n of t)if(r-=n.share,r<=0){_=e.species.indexOf(n.species),b=n.heightMeters??b;break}}let x=t(f,p),S=e.cell/4,C=(t(f+S,p)-t(f-S,p))/(2*S),w=(t(f,p+S)-t(f,p-S))/(2*S);Number.isFinite(x)&&(i[0].push(f,p,x,b),i[1].push(Number.isFinite(C)?C:0,Number.isFinite(w)?w:0,Math.min(1,g),_),i[2].push(Or(u,l,3),0,0,0))}return{count:i[0].length/4,a:Float32Array.from(i[0]),b:Float32Array.from(i[1]),c:Float32Array.from(i[2])}}function Mr(e,t){let n=Math.min(.97,Math.max(0,e)),r=Math.PI*t*t/4;return Math.max(0,Math.min(Sr,-Math.log(1-n)/r*1e4))}var Nr=(e,t,n)=>n*t/Math.max(1e-6,e),Pr=(e,t)=>e/2/Math.tan(t*Math.PI/360),Fr={pine:[.06,.085,.04],spruce:[.04,.065,.045],fir:[.035,.058,.042],douglasFir:[.05,.072,.045],aspen:[.075,.11,.05],birch:[.08,.11,.055],hemlock:[.033,.058,.039],blackSpruce:[.031,.053,.041],cottonwood:[.075,.115,.055]},Ir={via:{chroma:.3,tint:[1,1,.98]},photo:{chroma:.22,tint:[.95,1,1.1]}};function Lr(e){let t=e.filter(e=>!!e);return(e,n)=>{for(let r of t){let t=(e-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(t<0||i<0||t>r.columns-1||i>r.rows-1)continue;let a=Math.min(r.columns-2,Math.floor(t)),o=Math.min(r.rows-2,Math.floor(i)),s=t-a,c=i-o,l=0,u=0;for(let[e,t,n]of[[0,0,(1-s)*(1-c)],[1,0,s*(1-c)],[0,1,(1-s)*c],[1,1,s*c]]){let i=(o+t)*r.columns+a+e;!r.known[i]||n<=0||(l+=r.closure[i]*n,u+=n)}if(u>1e-6)return l/u}return null}}function Rr(e,t,n,r,i={}){let a=Math.max(i.cell??120,Math.max(e.east-e.west,e.north-e.south)/(i.maxSide??1024)),o=Math.max(2,Math.ceil((e.east-e.west)/a)),s=Math.max(2,Math.ceil((e.north-e.south)/a)),c=new Float32Array(o*s*4),l=new Float32Array(o*s*4),u=i.medianHeight??n?.medianHeight??22,d=i.commonSpecies??n?.commonSpecies??0,f=n?.species.length??0,p=Array.from({length:Math.max(f,d+1)},(e,t)=>r(t));for(let r=0;r<s;r++)for(let s=0;s<o;s++){let m=r*o+s,h=e.west+(s+.5)*a,g=e.south+(r+.5)*a,_=t(h,g),v=u,y=p[d];if(n){let e=Math.floor((h-n.west)/n.cell),t=Math.floor((g-n.south)/n.cell);if(e>=0&&t>=0&&e<n.columns&&t<n.rows){let r=t*n.columns+e;if(n.touched[r]){Number.isFinite(n.height[r])&&(v=n.height[r]);let e=[0,0,0];for(let t=0;t<f;t++){let i=n.shares[r*f+t];if(i>0)for(let n=0;n<3;n++)e[n]+=p[t][n]*i}e[0]+e[1]+e[2]>0&&(y=e)}}}let b=i.standAt?.(h,g);if(b){v=b.heightMeters;let e=[0,0,0],t=0;for(let r of b.species){let i=n?.species.indexOf(r.species)??-1;if(!(i<0||!(r.share>0))){t+=r.share;for(let t=0;t<3;t++)e[t]+=p[i][t]*r.share}}t>0&&(y=e.map(e=>e/t))}c.set([(_??i.unknownClosure??.55)*(i.keepAt?.(h,g)??1),v,_===null?0:1,1],m*4),l.set([y[0],y[1],y[2],1],m*4)}return{west:e.west,south:e.south,cell:a,columns:o,rows:s,stand:c,colour:l}}function zr(e,t,n,r,i){let a=e.geometry,o=new Map;for(let e=0;e<t.count;e++){let n=`${Math.floor(t.a[e*4]/1e3)},${Math.floor(t.a[e*4+1]/1e3)}`,r=o.get(n)??[];r.push(e),o.set(n,r)}let s=[];for(let c of o.values()){let o=new pe;o.setIndex(a.index),o.setAttribute(`position`,a.attributes.position);for(let e of[`pA`,`pB`,`pC`,`pClass`]){let t=a.getAttribute(e),n=new Float32Array(c.length*4);c.forEach((e,r)=>{for(let i=0;i<4;i++)n[r*4+i]=t.array[e*4+i]});let r=new ue(n,4);o.setAttribute(e,r),e===`pClass`&&s.push({target:r,indices:c})}o.instanceCount=c.length;let u=new l;for(let e of c){let a=e*4,o=t.a[a],s=t.a[a+2],c=-t.a[a+1],l=t.a[a+3],d=Math.hypot(t.b[a],t.b[a+1]),f=i*2+n*l/r+i*d;u.expandByPoint(new X(o-f,s-f,c-f)),u.expandByPoint(new X(o+f,s+f,c+f))}o.boundingBox=u,o.boundingSphere=u.getBoundingSphere(new be);let d=new Fe(o,e.material);d.name=`stand-patch-chunk`,d.receiveShadow=!0,e.add(d)}return a.instanceCount=0,{chunks:o.size,syncClasses(){let e=a.getAttribute(`pClass`);for(let{target:t,indices:n}of s)n.forEach((n,r)=>{for(let i=0;i<4;i++)t.array[r*4+i]=e.array[n*4+i]}),t.needsUpdate=!0}}}var Br=[0,5,11,20,35],Vr=384,Hr=256,Ur=3,Wr=4,Gr=Math.PI/180,Kr=Number(new URLSearchParams(location.search).get(`patchcut`)??.42),qr=Number(new URLSearchParams(location.search).get(`patchacross`)??.35),Jr=Number(new URLSearchParams(location.search).get(`patchupdown`)??1.4),Yr=e=>{let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};async function Xr(e,t,n,r,i){let a=Math.max(1,r.length)*xr.length,o=a*Br.length,c=Math.max(1,Math.min(o,Math.floor(8192/Vr))),l=Math.ceil(o/c),u=()=>new He(c*Vr,l*Hr,{type:L,generateMipmaps:!0,minFilter:J,magFilter:H,depthBuffer:!0}),f=u(),p=u();fn(f,p);let h=Br.map(e=>Ur+30*Math.sin(e*Gr)+22*1.35*Math.cos(e*Gr)+2),g=Array.from({length:i},()=>0);r.forEach((e,t)=>g[e.species]=t);let _=t.views,v=Be(_),y=(e,n)=>{let r=n*_+t.viewBase.array[e],i=Math.floor(r/v.cols);return{u0:(r-i*v.cols)/v.cols,v0:i/v.rows,du:1/v.cols,dv:1/v.rows}},x=new ut,S=new ut,C=Ke(`uv`,`vec2`),E=Ke(`shade`,`vec2`),D=e=>d(()=>{let n=G(t.texture,C);return b(n.a.lessThan(.5),()=>ce()),e})();{let e=G(t.texture,C),n=W(V(.86),V(1),I(.05,.9,E.y));x.colorNode=D(Ve(it(e.rgb.div(s(e.a,.001)).mul(E.x).mul(n).mul(Wr),0,1),1));let r=G(t.normals,C);S.colorNode=D(Ve(w(r.xyz.add(q(0,0,1e-4))).mul(.5).add(.5),1))}let O={target:e.getRenderTarget(),clear:e.getClearColor(new T),alpha:e.getClearAlpha(),auto:e.autoClear,tone:e.toneMapping};e.toneMapping=0,e.setClearColor(0,0);for(let t of[f,p])e.setRenderTarget(t),e.clear();e.autoClear=!1;let k=new he;un(e,[f,p],()=>r.forEach((r,i)=>{xr.forEach((a,o)=>{let s=Mr(a,r.crownWidth),l=Math.max(1,Math.round(s*30*30/1e4)),u=Math.ceil(Math.sqrt(l)),d=30/u,g=Yr(1e3+r.species*31+o*7),_=[],v=Array.from({length:u*u},(e,t)=>t).sort(()=>g()-.5).slice(0,l);for(let e of v){let t=(e%u+.15+.7*g())*d,i=(Math.floor(e/u)+.15+.7*g())*d,a=r.types[Math.floor(g()*r.types.length)]??0,o=22*(.72+.5*g());_.push({x:t,d:i,s:o/n[a].height,type:a,tint:.62+.7*g()})}Br.forEach((n,r)=>{let a=Math.cos(n*Gr),s=Math.sin(n*Gr),l=+(n>=15),u=[],d=[],g=[],v=[];for(let e of _){let n=t.frames[e.type],r=n.w*e.s,i=n.h*e.s,o=i/2*a+e.d*s;for(let t of[0,-30,30]){let n=e.x+t;if(n+r/2<0||n-r/2>30)continue;let{u0:a,v0:s,du:c,dv:f}=y(e.type,l),p=u.length/3,m=-e.d;for(let[t,l]of[[0,0],[1,0],[1,1],[0,1]])u.push(n+(t-.5)*r,o+(l-.5)*i,m),d.push(a+t*c,s+(1-l)*f),g.push(e.tint,l*.9+e.d/30*.1);v.push(p,p+1,p+2,p,p+2,p+3)}}let b=new Le;b.setAttribute(`position`,new m(u,3)),b.setAttribute(`uv`,new m(d,2)),b.setAttribute(`shade`,new m(g,2)),b.setIndex(v);let C=new rt(0,30,h[r]-Ur,-3,-1,40);C.position.set(0,0,1),C.updateMatrixWorld();let w=(i*xr.length+o)*Br.length+r,T=w%c,E=Math.floor(w/c);for(let[t,n]of[[f,x],[p,S]]){let r=new Fe(b,n);r.frustumCulled=!1,k.add(r),e.setRenderTarget(t),t.viewport.set(T*Vr,E*Hr,Vr,Hr),t.scissor.set(T*Vr,E*Hr,Vr,Hr),t.scissorTest=!0,e.clearDepth(),e.render(k,C),k.remove(r)}b.dispose()})})}));for(let e of[f,p])e.scissorTest=!1,e.viewport.set(0,0,c*Vr,l*Hr);e.autoClear=O.auto,e.toneMapping=O.tone,e.setRenderTarget(O.target),e.setClearColor(O.clear,O.alpha),x.dispose(),S.dispose(),pn(e,[f,p]);let A=Array.from({length:i},()=>null);try{let t=await e.readRenderTargetPixelsAsync(f,0,0,c*Vr,l*Hr),n=c*Vr*4;r.forEach((e,r)=>{let i=(r*xr.length+1)*Br.length+1,a=i%c,o=Math.floor(i/c),s=0,l=0,u=0,d=0;for(let e=o*Hr;e<(o+1)*Hr;e++)for(let r=a*Vr;r<(a+1)*Vr;r++){let i=e*n+r*4;t[i+3]<128||(s+=t[i],l+=t[i+1],u+=t[i+2],d++)}d&&(A[e.species]=[s/d/255/Wr,l/d/255/Wr,u/d/255/Wr])})}catch{}return{albedo:f,normals:p,cols:c,rows:l,frameH:h,slotOf:g,variants:a,meanAlbedo:A,dispose:()=>(f.dispose(),p.dispose())}}var Zr=()=>({chroma:K(.4),tint:K(new X(1,1,1))});function Qr(e,t=Zr()){return{cutoff:K(4e3),band:K(.2),chroma:t.chroma,tint:t.tint,flat:K(0),canopySkylight:K(0),gapEye:K(new re),wedge:K(new re),hide:K(new re(0,0,0,0)),hideSpan:K(new a(0,360)),snow:e}}var $r=(e,t)=>{let n=Ue(e,q(.2126,.7152,.0722));return W(q(n,n,n),e,t.chroma).mul(t.tint).mul(It)},ei=(e,t)=>I(t.cutoff,t.cutoff.mul(t.band.add(1)),e),ti=e=>z(e.flat.greaterThan(.5),V(.5),mt()),ni=(e,t,n)=>{let r=e.sub(n.hide.x),i=t.sub(n.hide.y),a=P(r,i).div(Gr),o=xe(a.sub(n.hideSpan.x).div(360)).mul(360);return n.hide.z.greaterThan(0).and(r.mul(r).add(i.mul(i)).lessThan(n.hide.z.mul(n.hide.z))).and(o.lessThanEqual(n.hideSpan.y))};function ri(e,t,n,r){let i=new pe;i.setAttribute(`position`,new m([0,0,0,1,0,0,1,1,0,0,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute(`pA`,new ue(e.a,4)),i.setAttribute(`pB`,new ue(e.b,4)),i.setAttribute(`pC`,new ue(e.c,4));let a=new ue(new Float32Array(e.count*4),4);i.setAttribute(`pClass`,a),i.instanceCount=e.count;let o=Ke(`pA`,`vec4`),c=Ke(`pB`,`vec4`),l=Ke(`pC`,`vec4`),u=Ke(`pClass`,`vec4`),f=nt(t.frameH,`float`),p=nt(t.slotOf.length?t.slotOf:[0],`float`),h=Br.length,g=xr.length,_=Y(V(0),`vPatchU`),y=Y(V(0),`vPatchV`),b=Y(Ve(0),`vPatchInfo`).setInterpolation(`flat`),x=Y(Ve(0),`vPatchSeed`).setInterpolation(`flat`),C=Y(q(0),`vPatchRight`).setInterpolation(`flat`),T=Y(q(0),`vPatchUp`).setInterpolation(`flat`),E=Y(q(0),`vPatchClass`).setInterpolation(`flat`),D=new vt({side:2,alphaTest:.5});D.positionNode=d(()=>{let e=xt.xy,t=q(o.x,o.z,o.y.negate()).sub(tt),r=w(U(t.x,t.z).add(U(1e-4,0))),i=r.mul(-15),a=o.z.add(c.x.mul(i.x)).add(c.y.mul(i.y.negate())),d=q(o.x.add(i.x),a,o.y.negate().add(i.y)),m=w(d.sub(tt)),g=w(ze(m,q(0,1,0))),S=ze(g,m),D=w(q(c.x.negate(),1,c.y)),O=fe(it(Ue(m.negate(),D),0,1)).div(Gr),k=o.w.div(22),A=it(ft(ai(O)),0,h-2),j=s(f.element(ge(A)),f.element(ge(A.add(1)))).mul(k),M=V(30).mul(v(r.x).add(v(r.y))),N=ie(d.sub(tt)).greaterThan(n.cutoff.mul(n.band.add(1)).add(30)),P=ni(o.x,o.y,n).or(N);_.assign(e.x.sub(.5).mul(M).div(30)),y.assign(e.y.mul(j)),b.assign(Ve(O,c.z,p.element(ge(c.w)),k)),x.assign(Ve(l.x,ie(d.sub(tt)),z(P,V(0),V(1)),0)),C.assign(g),T.assign(S),E.assign(u.xyz);let F=d.add(g.mul(e.x.sub(.5).mul(M))).add(S.mul(e.y.mul(j).sub(k.mul(Ur))));return z(P,q(0,-1e6,0),F)})();let O=(e,n)=>{let r=ft(e.div(t.cols)),i=e.sub(r.mul(t.cols)),a=xe(_.add(x.x.mul(7.31))),o=n.div(f.element(ge(e.mod(h))).mul(b.w)),s=(e=>U(e.add(i).div(t.cols),V(1).sub(o).add(r).div(t.rows)))(a),c=U(_.dFdx().div(t.cols).mul(qr),o.dFdx().negate().div(t.rows).mul(Jr)),l=U(_.dFdy().div(t.cols).mul(qr),o.dFdy().negate().div(t.rows).mul(Jr)),u=o.greaterThanEqual(.01).and(o.lessThanEqual(.99)),d=G(t.albedo.texture,s).grad(c,l),p=G(t.normals.texture,s).grad(c,l);return{a:z(u,d,Ve(0)),n:p}},k=(()=>{let e=z(n.flat.greaterThan(.5),V(.5),te(S.xy)),t=it(ai(b.x),0,h-1),r=j(ft(t).add(z(xe(t).greaterThan(e),V(1),V(0))),h-1),i=it(oi(b.y),0,g-1),a=j(ft(i).add(z(xe(i).greaterThan(xe(e.mul(5.7))),V(1),V(0))),g-1),o=b.z.mul(g).add(a).mul(h).add(r);return O(o,y)})(),A=k.a.a,N=d(()=>{let e=ei(x.y,n),t=x.z.greaterThan(.5).and(ti(n).greaterThanEqual(e)).and($e(se.x,se.z,n.gapEye,n.wedge).not()),r=n.detail?t.and(n.detail.covers(se.x,se.z.negate()).not()):t,i=z(n.flat.greaterThan(.5),V(.5),V(Kr));return z(r.and(A.greaterThan(i)),V(1),V(0))})(),P=k.a.rgb.div(s(A,.001)).div(Wr).mul(x.x.mul(.08).add(.96)),F=$r(W(P,q(.78,.81,.86).mul(Ue(P,q(.3,.59,.11)).mul(2).add(.55)),n.snow.mul(.2)),n);D.colorNode=Ve(z(n.flat.greaterThan(.5),q(0),F),N),M(D,z(n.flat.greaterThan(.5),E,F.mul(n.canopySkylight))),D.normalNode=d(()=>{let e=k.n.xyz.div(s(k.n.a,.001)).mul(2).sub(1),t=w(ze(T,C)),n=w(C.mul(e.x).add(T.mul(e.y)).add(t.mul(e.z)));return w(ve.mul(Ve(n,0)).xyz)})(),D.receivedShadowNode=r;let I=new Fe(i,D);I.frustumCulled=!1,I.receiveShadow=!0,I.name=`stand-patches`;let ee=zr(I,e,Math.max(...t.frameH),22,30);return{mesh:I,count:e.count,setClasses(t){let n=a.array;if(!t)n.fill(0);else for(let r=0;r<e.count;r++)n.set([ii(t[r*3]),ii(t[r*3+1]),ii(t[r*3+2]),1],r*4);a.needsUpdate=!0,ee.syncClasses()}}}var ii=e=>e/255;function ai(e){let t=Br,n=V(t.length-1);for(let r=t.length-2;r>=0;r--)n=z(e.lessThan(t[r+1]),V(r).add(it(e.sub(t[r]).div(t[r+1]-t[r]),0,1)),n);return n}function oi(e){let t=xr,n=V(t.length-1);for(let r=t.length-2;r>=0;r--)n=z(e.lessThan(t[r+1]),V(r).add(it(e.sub(t[r]).div(t[r+1]-t[r]),0,1)),n);return n}var si=`snag`,ci=.12,li=.2,ui={label:`Snag (burnt)`,crownRatio:ci,crownBase:.12,broadleaf:!1},di={ashGone:1.5,herbFull:3,shrubStart:4,shrubFull:14,regenStart:10,regenFull:25,fallStart:8,fallHalf:25},fi=1950,pi={ash:[.035,.032,.03],ashGrey:[.1,.095,.09],herbDry:[.25,.225,.1],herb:[.215,.235,.075],shrub:[.12,.14,.095],regen:[.05,.08,.037],snag:[.05,.044,.054],farStand:[.085,.09,.07]},mi=.6,hi=.45;function gi(e,t){return(n,r)=>{let i=e(n,r),a=t(n,r)??0;return!(a>0)||i!==null?i:hi*a}}var _i=.3,vi=e=>{if(!e||Number.isNaN(e.getTime()))return null;let t=e.getUTCFullYear(),n=Date.UTC(t,0,1),r=Date.UTC(t+1,0,1);return t+(e.getTime()-n)/(r-n)};function yi(e,t){return typeof e!=`number`||!Number.isFinite(e)?3:Math.max(0,t-(Math.floor(e)+.6))}function bi(e){let t=di;return e<=t.fallStart?1:.1+.9*2**(-(e-t.fallStart)/(t.fallHalf-t.fallStart))}var xi=e=>Math.round(e-3-.6),Si=e=>Math.min(1,Math.max(0,(e-fi)/100));function Ci(e){let t=e?.burntYear??e?.fireYear;if(!e||!Array.isArray(t)||t.length!==e.columns*e.rows)return null;let n=new Float32Array(t.length).fill(NaN),r=!1;return t.forEach((e,t)=>{typeof e==`number`&&Number.isFinite(e)&&e>1800&&e<2200&&(n[t]=e,r=!0)}),r?n:null}var wi=e=>e.some(e=>e.code.includes(7)),Ti=e=>e.some(e=>e.code.includes(7)||e.code.includes(Ei)),Ei=8;function Di(e){return(t,n)=>{for(let r of e){let e=(t-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(e<0||i<0||e>r.columns-1||i>r.rows-1)continue;let a=Math.min(r.columns-2,Math.floor(e)),o=Math.min(r.rows-2,Math.floor(i)),s=e-a,c=i-o,l=(e,t)=>+(r.code[t*r.columns+e]===7);return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c}return null}}function Oi(e,t,n){for(let r of e){let e=(t-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(e<-.5||i<-.5||e>r.columns-.5||i>r.rows-.5)continue;if(!r.fireYear)return null;let a=Math.floor(e),o=Math.floor(i),s=null,c=1/0;for(let[t,n]of[[a,o],[a+1,o],[a,o+1],[a+1,o+1]]){if(t<0||n<0||t>=r.columns||n>=r.rows)continue;let a=r.fireYear[n*r.columns+t],o=(e-t)**2+(i-n)**2;Number.isFinite(a)&&o<c&&(s=a,c=o)}return s}return null}function ki(e,t,n,r=()=>void 0){let i=e.fields.length,a=e.fields.indexOf(`x`),o=e.fields.indexOf(`y`),s=e.fields.indexOf(`species`),c=e.fields.indexOf(`crownWidth`),l=e.fields.indexOf(`height`);if(!wi(t)||a<0||o<0||s<0)return{table:e,snags:0,fallen:0};let u=Di(t),d=e.species.indexOf(si),f=d>=0?d:e.species.length,p=e.data instanceof Float32Array?new Float32Array(e.count*i):Array(e.count*i),m=[],h=0,g=0,_=0;for(let d=0;d<e.count;d++){let v=d*i,y=e.data[v+a],b=e.data[v+o],x=u(y,b)??0,S=_*i;for(let t=0;t<i;t++)p[S+t]=e.data[v+t];if(x>0&&e.data[v+s]!==f&&Vi(y+.37,b-.21)<x){let i=yi(Oi(t,y,b),n);if(Vi(y-.53,b+.29)>=bi(i)){g++;continue}c>=0&&l>=0&&!Tr(e,d,r)&&(p[S+c]=Math.min(e.data[v+c]>0?e.data[v+c]:1/0,ci*e.data[v+l])),p[S+s]=f,h++}e.ids&&m.push(e.ids[d]),_++}if(!h&&!g)return{table:e,snags:h,fallen:g};let v=_===e.count?p:p.slice(0,_*i);return{table:{...e,species:d>=0?e.species:[...e.species,si],count:_,data:v,...e.ids?{ids:m}:{}},snags:h,fallen:g}}function Ai(e,t,n){let r=ki(e.trees,t,n,t=>e.species?.[t]?.crownRatio);return r.table===e.trees?{scene:e,snags:0,fallen:0}:{scene:{...e,trees:r.table,species:{...e.species??{},[si]:ui}},snags:r.snags,fallen:r.fallen}}function ji(e,t){let n=new Uint8Array(e.columns*e.rows*4);for(let r=0;r<e.code.length;r++){if(e.code[r]===Ei&&(n[r*4+2]=255),e.code[r]!==7)continue;let i=e.fireYear&&Number.isFinite(e.fireYear[r])?e.fireYear[r]:t;n[r*4]=255,n[r*4+1]=Math.round(Si(Math.floor(i))*255)}return n}function Mi(e,t,n){let r=e.columns*e.rows,i=e.cover&&e.cover.length===r?e.cover.slice():Array(r).fill(0).map((n,r)=>e.heights[r]===null?null:e.west+r%e.columns*e.spacing>t?0:null),a=Array(r).fill(null);for(let r=0;r<i.length;r++)e.west+r%e.columns*e.spacing>t&&(i[r]===0||i[r]===1)&&(i[r]=7,a[r]=n);return{...e,cover:i,burntYear:a}}var Ni={forest:0,sparse:1,shrub:2,herb:3,rock:4,water:5,cut:6,burnt:7,rockyStand:8},Pi=new Set(Object.values(Ni)),Fi={0:1,1:.55,2:.2,3:.12,4:0,5:0,6:1,7:1,8:1},Ii={0:1,1:.5,2:0,3:0,4:0,5:0,6:1,7:1,8:1};function Li(e){if(!e?.cover||e.cover.length!==e.columns*e.rows)return null;let t=e.columns*e.rows,n=new Int8Array(t).fill(-1),r=!1;for(let i=0;i<t;i++){let t=e.cover[i];if(typeof t==`number`&&Pi.has(t)&&t!==Ni.rockyStand){let a=e.canopy?.[i];n[i]=t===Ni.rock&&typeof a==`number`&&a>=.1?Ni.rockyStand:t,r=!0}}return r?{west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,code:n,fireYear:Ci(e)}:null}function Ri(e){return[e.terrain,e.farTerrain,e.skylineTerrain].map(Li).filter(e=>!!e)}function zi(e){if(!e.length)return null;let t={forest:0,sparse:0,shrub:0,herb:0,rock:0,water:0,cut:0,burnt:0,rockyStand:0,unknown:0},n=Object.keys(Ni);for(let r of e)for(let e of r.code)e<0?t.unknown++:t[n[e]]++;return t}function Bi(e,t,n=1){return(r,i)=>{for(let a of e){let e=(r-a.west)/a.spacing,o=(i-a.south)/a.spacing;if(e<0||o<0||e>a.columns-1||o>a.rows-1)continue;let s=Math.min(a.columns-2,Math.floor(e)),c=Math.min(a.rows-2,Math.floor(o)),l=e-s,u=o-c,d=(e,r)=>{let i=a.code[r*a.columns+e];return i<0?n:t[i]};return(d(s,c)*(1-l)+d(s+1,c)*l)*(1-u)+(d(s,c+1)*(1-l)+d(s+1,c+1)*l)*u}return null}}function Vi(e,t){let n=Math.imul(Math.round(e*10)|0,668265261)^Math.imul(Math.round(t*10)|0,374761393)^1540483477;return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),((n^n>>>16)>>>0)/4294967296}function Hi(e,t){let n=e.fields.length,r=e.fields.indexOf(`x`),i=e.fields.indexOf(`y`),a=[];for(let o=0;o<e.count;o++){let s=e.data[o*n+r],c=e.data[o*n+i],l=t(s,c)??1;(l>=1||l>0&&Vi(s,c)<l)&&a.push(o)}return a}function Ui(e,t){let n=Hi(e,t);if(n.length===e.count)return{table:e,removed:0};let r=e.fields.length,i=e.data instanceof Float32Array?new Float32Array(n.length*r):Array(n.length*r);return n.forEach((t,n)=>{for(let a=0;a<r;a++)i[n*r+a]=e.data[t*r+a]}),{table:{...e,count:n.length,data:i,...e.ids?{ids:n.map(t=>e.ids[t])}:{}},removed:e.count-n.length}}function Wi(e){let t=Ri(e);if(!t.length)return{scene:e,removed:0,rasters:t};let{table:n,removed:r}=Ui(e.trees,Bi(t,Fi));return{scene:r?{...e,trees:n}:e,removed:r,rasters:t}}function Gi(e){let t=new Uint8Array(e.columns*e.rows*4),n={[Ni.sparse]:0,[Ni.shrub]:1,[Ni.herb]:2,[Ni.rock]:3};for(let r=0;r<e.code.length;r++){let i=n[e.code[r]];i!==void 0&&(t[r*4+i]=255)}return t}var Ki={via:{chroma:1,tint:[1,1,1]},photo:{chroma:.7,tint:[.96,.99,1.05]}};function qi(e,t=42){let{columns:n,rows:r,spacing:i,heights:a,canopy:o}=e,s=(e,t)=>a[Math.min(r-1,Math.max(0,t))*n+Math.min(n-1,Math.max(0,e))],c=Array(n*r).fill(null);for(let e=0;e<r;e++)for(let r=0;r<n;r++){let a=s(r,e),l=s(r+1,e),u=s(r-1,e),d=s(r,e+1),f=s(r,e-1);if(a===null||l===null||u===null||d===null||f===null)continue;let p=Math.atan(Math.hypot((l-u)/(2*i),(d-f)/(2*i)))*180/Math.PI,m=e*n+r;if(p>t){c[m]=Ni.rock;continue}let h=o?.[m];typeof h==`number`&&(c[m]=h<.05?Ni.herb:h<.2?Ni.shrub:h<.35?Ni.sparse:Ni.forest)}return c}function Ji(e){let t=new Uint8Array(e.columns*e.rows*4);for(let n=0;n<e.code.length;n++)e.code[n]===Ni.water&&(t[n*4]=255);return t}function Yi(e){if(!e.cover||e.cover.length!==e.columns*e.rows)return{grid:e,posts:0};let t=e.earthCurvature?.earthRadiusMeters??6371e3,n=e.earthCurvature?.refraction??.13,r=null,i=0;for(let a=0;a<e.cover.length;a++){if(e.cover[a]!==Ni.water)continue;let o=e.west+a%e.columns*e.spacing,s=e.south+Math.floor(a/e.columns)*e.spacing,c=-((o*o+s*s)/(2*t))*(1-n),l=e.heights[a];typeof l==`number`&&Number.isFinite(l)&&l>=c||(r??=e.heights.slice(),r[a]=c,i++)}return r?{grid:{...e,heights:r},posts:i}:{grid:e,posts:i}}function Xi(e){let t=Math.max(1,...e.map(e=>e.raster.columns)),n=[],r=0;for(let t of e)n.push({row:r,columns:t.raster.columns,rows:t.raster.rows}),r+=t.raster.rows+2;let i=Math.max(1,r-2),a=new Uint8Array(t*i*4);return e.forEach((e,r)=>{let i=e.texels(e.raster),{columns:o,rows:s}=e.raster;for(let e=0;e<s;e++)a.set(i.subarray(e*o*4,(e+1)*o*4),(n[r].row+e)*t*4)}),{width:t,height:i,data:a,sections:n}}function Zi(e,t,n,r=2022){if(!e.length)return null;let i=e.map(e=>({raster:e,texels:Gi}));t&&i.push({raster:t,texels:Ji});let a=Ti(e);if(a)for(let t of e)i.push({raster:t,texels:e=>ji(e,r)});let o=Xi(i),s=new g(o.data,o.width,o.height);s.magFilter=H,s.minFilter=H,s.generateMipmaps=!1,s.wrapS=s.wrapT=Ie,s.needsUpdate=!0;let c=(e,t)=>({west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,row:o.sections[t].row}),l=e.length+ +!!t;return{texture:s,width:o.width,height:o.height,grids:e.map(c),sea:t?{...c(t,e.length),inner:n}:null,burn:a?e.map((e,t)=>c(e,l+t)):null}}function Qi(e,t,n,r){let i=n.x.sub(t.west).div(t.spacing),a=n.y.sub(t.south).div(t.spacing),o=j(j(i.add(.5),V(t.columns-.5).sub(i)),j(a.add(.5),V(t.rows-.5).sub(a))),s=it(i.add(.5),.5,t.columns-.5).div(e.width),c=it(a.add(.5),.5,t.rows-.5).add(t.row).div(e.height),l=G(e.texture,U(s,c));return{t:r?l.level(V(0)):l,posts:o}}function $i(e,t,n=!1){let r=Ve(0,0,0,0);for(let i of[...e.grids].reverse()){let{t:a,posts:o}=Qi(e,i,t,n);r=W(r,a,I(.5,2.5,o))}return r}function ea(e,t,n,r=!1){if(!e.burn)return{share:V(0),age:V(0),rocky:V(0)};let i=Ve(0,0,0,0);for(let n of[...e.burn].reverse()){let{t:a,posts:o}=Qi(e,n,t,r);i=W(i,a,I(.5,2.5,o))}let a=i.y.div(s(i.x,1/255)).mul(100).add(fi).round();return{share:i.x,age:s(n.sub(a.add(.6)),0),rocky:i.z}}function ta(e,t,n=300){let r=e.sea;if(!r)return V(0);let i=r.inner,{t:a,posts:o}=Qi(e,r,t,!1),s=j(j(t.x.sub(i.west),V(i.east).sub(t.x)),j(t.y.sub(i.south),V(i.north).sub(t.y)));return a.x.mul(I(.5,1.5,o)).mul(V(1).sub(I(-n,0,s)))}var na=()=>({chroma:K(1),tint:K(new X(1,1,1)),via:K(1),viewYear:K(2025.5)});function ra(e,t,n){e.chroma.value=Ki[t].chroma,e.tint.value.set(...Ki[t].tint),e.via.value=+(t===`via`),typeof n==`number`&&Number.isFinite(n)&&(e.viewYear.value=n)}var ia=(e,t)=>{let n=Ue(e,q(.2126,.7152,.0722));return W(q(n,n,n),e,t.chroma).mul(t.tint)},aa=1e3;function oa(){let e=se.sub(tt),t=s(ie(e.xz),.001),n=U(P(e.x,e.z.negate()),P(e.y,t)).mul(aa),r=w(e);return{q:n,foot:s(ie(r.dFdx()).add(ie(r.dFdy())).mul(.5*aa),1e-4),dist:ie(e)}}function sa(e,t,n){let r=u(s(e.mul(n),t)),i=ft(r),a=Ae(i);return{s0:a,s1:a.mul(2),t:r.sub(i)}}function ca(e,t,n,r){let{s0:i,s1:a,t:o}=sa(t,V(r.minCell*aa).div(n),r.px),s=t=>O(U(e.x.div(t),e.y.div(t.mul(r.stretch))).add(r.offset));return W(s(i),s(a),o).mul(1.5)}var la=(e,t)=>xe(B(Ue(e.add(t),U(12.9898,78.233))).mul(43758.5453));function ua(e,t,n,r,i){let{s0:a,s1:o,t:s}=sa(t,V(i.minCell*aa).div(n),i.px),c=t=>{let n=ft(U(e.x.div(t),e.y.div(t.mul(i.stretch))));return z(la(n,i.offset).lessThan(r),V(1),V(0))};return z(s.lessThan(.5),c(a),c(o))}function da(e,t,n,r){let{s0:i,s1:a,t:o}=sa(t,V(r.minCell*aa).div(n),r.px),s=i.mul(n).div(aa),c=a.mul(n).div(aa),l=t=>O(e.div(t).add(r.offset));return W(l(s),l(c),o).mul(1.5)}var fa=.35,pa=.32,ma=.12,ha=8,ga=null;function _a(){if(ga)return ga;let e=At(41,ha,3),t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let r=0;r<256;r++)t.fill(Math.round(Math.min(1,Math.max(0,e(r/256,n/256)))*255),(n*256+r)*4,(n*256+r)*4+4);let n=new g(t,256,256);return n.wrapS=n.wrapT=Me,n.magFilter=H,n.minFilter=J,n.generateMipmaps=!0,n.needsUpdate=!0,ga=n}function va(e){let t=e=>{let t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=C.toHalfFloat(e[n]);return t},n=n=>{let r=new g(t(n),e.columns,e.rows,Ee,Qe);return r.magFilter=H,r.minFilter=H,r.generateMipmaps=!1,r.wrapS=r.wrapT=Ie,r.needsUpdate=!0,r};return{stand:n(e.stand),colour:n(e.colour)}}function ya(e,t,n,i,a,o=null,s=V(2025.5)){let c=(e,t,n)=>{if(!o)return V(0);let r=$i(o,U(e,t),n);return it(r.y.add(r.z).add(r.w),0,1)},l=va(t),u=K(1),f=(e,n)=>U(e.sub(t.west).div(t.cell*t.columns),n.negate().sub(t.south).div(t.cell*t.rows)),p=e=>e.x.greaterThanEqual(0).and(e.x.lessThanEqual(1)).and(e.y.greaterThanEqual(0)).and(e.y.lessThanEqual(1)),m=new vt;m.positionNode=d(()=>{let e=f(r.x,r.z),t=G(l.stand,e).level(V(0)),n=z(p(e),I(V(ma*.6),V(.35),t.x),V(0)),i=V(1).sub(I(.05,.5,c(r.x,r.z.negate(),!0))),a=o?.burn?ea(o,U(r.x,r.z.negate()),s,!0).share:V(0);return r.add(q(0,t.y.mul(n).mul(i).mul(.92).mul(V(1).sub(a.mul(1-mi))),0))})();let h=se,g=G(_a()),v=e=>g.sample(e.div(ha)).r.mul(2).sub(1),y=U(v(h.xz.mul(.011)),v(h.xz.mul(.011).add(19.3))).mul(t.cell*.45),x=f(h.x.add(y.x),h.z.add(y.y)),S=G(l.stand,x),C=z(p(x),S.x,V(0)),w=ie(h.sub(tt)),{q:T,foot:E,dist:D}=oa(),O=ca(T,E,D,{px:1.1,stretch:5,minCell:4,offset:3.1}).mul(.65).add(ca(T,E,D,{px:3.2,stretch:4,minCell:12,offset:7.7}).mul(.35)).toVar(),k=v(h.xz.mul(.004).add(23.1)).mul(.07).add(v(h.xz.mul(.0011).add(29.3)).mul(.05)),A=V(1).sub(it(C,0,1)),j=I(V(.2).sub(A.mul(.25)),V(.65).sub(A.mul(.25)),O.negate()).toVar(),N=W(V(1),V(pa),j).div(1-fa*.6799999999999999),P=G(l.colour,x).rgb.mul(u),F=o?.burn?ea(o,U(h.x,h.z.negate()),s):null,ee=F?j.mul(F.rocky).mul(.75):V(0),te=W(P.mul(O.mul(.2).add(k).add(1)).mul(N),q(.3,.28,.22),ee),L=F?F.share.toVar():V(0),ne=te;if(F){let e=pi,t=di,n=F.age,r=e=>q(e[0],e[1],e[2]),i=W(W(W(r(e.ash),r(e.herb),I(0,t.herbFull,n)),r(e.shrub),I(t.shrubStart,t.shrubFull,n)),r(e.regen),I(t.regenStart,t.regenFull,n)),a=I(.05,.5,ca(T,E,D,{px:1,stretch:7,minCell:3,offset:11.3}).negate()),o=W(W(r(e.farStand),i,.7).mul(O.mul(.15).add(k).add(1)),r(e.snag),a.mul(.6)).mul(W(V(1),V(.7),j));ne=W(te,o,L)}m.colorNode=d(()=>{let e=ei(w,n);return b(ti(n).greaterThanEqual(e),()=>ce()),b($e(h.x,h.z,n.gapEye,n.wedge),()=>ce()),n.detail&&b(n.detail.covers(h.x,h.z.negate()),()=>ce()),b(C.lessThanEqual(ma).or(ni(h.x,h.z.negate(),n)).or(c(h.x,h.z.negate(),!1).greaterThan(.5)),()=>ce()),F&&b(n.flat.greaterThan(.5).and(L.greaterThan(.5)).and(ua(T,E,D,_i,{px:1,stretch:6,minCell:3,offset:5.9}).lessThan(.5)),()=>ce()),Ve(z(n.flat.greaterThan(.5),q(0),$r(ne,n)),1)})(),M(m,z(n.flat.greaterThan(.5),a,$r(ne,n).mul(n.canopySkylight))),m.normalNode=d(()=>{let e=Je.mul(Ve(1,0,0,0)).xyz,t=it(O.dFdx().mul(.12),-.3,.3),n=_.add(e.mul(t)).normalize();return ve.mul(Ve(n,0)).xyz.normalize()})(),m.receivedShadowNode=i;let re=new Fe(e,m);if(re.frustumCulled=!1,re.receiveShadow=!0,re.name=`canopy-surface`,e.computeBoundingBox(),e.boundingBox){let n=0;for(let e=1;e<t.stand.length;e+=4)n=Math.max(n,t.stand[e]);e.boundingBox.max.y+=n,e.boundingSphere=e.boundingBox.getBoundingSphere(new be)}return{mesh:re,gain:u,dispose:()=>(m.dispose(),l.stand.dispose(),l.colour.dispose())}}var ba={shrubStart:1,shrubFull:5,greenFull:10,standStart:13,standFull:20},xa=.5,Sa=.1;function Ca(e){let t=e.ageYears;return typeof t==`number`&&Number.isFinite(t)?Math.max(0,t):1}function wa(e){let t=e.retainedShare;return typeof t==`number`&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):0}var Ta=e=>Math.min(1,Math.max(0,e/40)),Ea={base:[.33,.225,.18],light:[.46,.355,.29],dark:[.15,.1,.085],maxAge:1,fade:.5},Da=2.5;function Oa(e){if(!e?.canopy||e.canopy.length!==e.columns*e.rows)return null;let t=e.columns*e.rows,n=new Float32Array(t),r=new Uint8Array(t),i=!1;for(let a=0;a<t;a++){let t=e.canopy[a];typeof t==`number`&&Number.isFinite(t)&&(n[a]=Math.min(1,Math.max(0,t)),r[a]=1,i=!0)}return i?{west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows,closure:n,known:r}:null}function ka(e,t,n){let{fields:r,data:i,count:a}=e.trees;if(!a)return null;let o=r.length,s=r.indexOf(`x`),c=r.indexOf(`y`),l=r.indexOf(`crownWidth`),u=r.indexOf(`height`),d=Math.max(2,Math.ceil((t.east-t.west)/n)+1),f=Math.max(2,Math.ceil((t.north-t.south)/n)+1),p=new Float32Array(d*f),[m,h]=e.camera?.position??[0,0],g=0;for(let e=0;e<a;e++){let r=e*o,a=i[r+s],_=i[r+c],v=l>=0&&i[r+l]>0?i[r+l]:u>=0?i[r+u]*.25:4;g=Math.max(g,Math.hypot(a-m,_-h));let y=(a-t.west)/n,b=(_-t.south)/n,x=Math.floor(y),S=Math.floor(b),C=y-x,w=b-S,T=Math.PI*(v/2)**2,E=(e,t,n)=>{e>=0&&t>=0&&e<d&&t<f&&(p[t*d+e]+=T*n)};E(x,S,(1-C)*(1-w)),E(x+1,S,C*(1-w)),E(x,S+1,(1-C)*w),E(x+1,S+1,C*w)}let _=Math.max(1,Math.round(30/n/2)),v=Aa(Aa(p,d,f,_),d,f,_),y=new Float32Array(d*f),b=new Uint8Array(d*f);for(let e=0;e<f;e++)for(let r=0;r<d;r++){let i=e*d+r;y[i]=1-Math.exp(-v[i]/(n*n)),b[i]=+(Math.hypot(t.west+r*n-m,t.south+e*n-h)<=g)}return{west:t.west,south:t.south,spacing:n,columns:d,rows:f,closure:y,known:b}}function Aa(e,t,n,r){let i=new Float32Array(e.length),a=new Float32Array(e.length),o=(e,t,n,i,a)=>{for(let o=0;o<n;o++){let n=0,s=0;for(let t=0;t<=Math.min(i-1,r);t++)n+=e[a(o,t)],s++;for(let c=0;c<i;c++){t[a(o,c)]=n/s;let l=c+r+1,u=c-r;l<i&&(n+=e[a(o,l)],s++),u>=0&&(n-=e[a(o,u)],s--)}}};return o(e,i,n,t,(e,n)=>e*t+n),o(i,a,t,n,(e,n)=>n*t+e),a}function ja(e){let t=new Uint8Array(e.columns*e.rows*4);for(let n=0;n<e.columns*e.rows;n++)t[n*4]=e.known[n]?Math.round(e.closure[n]*255):0,t[n*4+1]=e.known[n]?255:0,t[n*4+3]=255;return t}var Ma=4e6,Na=e=>!!e&&typeof e==`object`,Pa=e=>typeof e==`number`&&Number.isFinite(e);function Fa(e){if(e.quality!==`final`)return null;let t=Pa(e.samples)&&e.samples>=1?Math.min(256,Math.round(e.samples)):24,n=Pa(e.canopyCutoffPx)&&e.canopyCutoffPx>0?e.canopyCutoffPx:4;return{samples:t,stand:Ia(e.stand),canopyCutoffPx:n}}function Ia(e){if(e==null)return null;if(!Na(e))throw Error(`The final stand is not an object.`);let t=Array.isArray(e.fields)?e.fields.map(String):null;if(!t||![`x`,`y`,`species`,`height`].every(e=>t.includes(e)))throw Error(`The final stand lacks x, y, species or height.`);let n=Array.isArray(e.species)?e.species.map(String):[],r=Pa(e.count)?Math.round(e.count):-1;if(r<0||r>4e6)throw Error(`The final stand's count must be 0 to ${Ma.toLocaleString(`en`)}.`);let i=e.data,a=i instanceof Float32Array?i:Array.isArray(i)||ArrayBuffer.isView(i)&&`length`in i?Float32Array.from(i):null;if(!a||a.length<r*t.length)throw Error(`The final stand's data is shorter than count × fields.`);let o=Pa(e.radiusMeters)&&e.radiusMeters>0?e.radiusMeters:0,s=Array.isArray(e.bearings)&&e.bearings.length===2&&e.bearings.every(Pa)?e.bearings:[0,360],c=Array.isArray(e.ids)&&e.ids.length===r&&e.ids.every(e=>typeof e==`string`)?e.ids:void 0;if(e.ids!==void 0&&!c)throw Error(`The final stand ids must align with count.`);return{fields:t,species:n,count:r,data:a,...c?{ids:c}:{},radiusMeters:o,bearings:[s[0],s[1]]}}function La(e,[t,n]){let r=n-t;if(r>=360||r<=-360)return!0;let i=e=>(e%360+360)%360;return i(e-t)<=(r>=0?r:i(r))+1e-9}function Ra(e,t,n,r){let i=n-t[0],a=r-t[1];return i*i+a*a>e.radiusMeters*e.radiusMeters?!1:La(Math.atan2(i,a)*180/Math.PI,e.bearings)}function za(e,t,n,r){let i=[...new Set([...e.fields,...t.fields])],a=[...e.species],o=t.species.map(e=>{let t=a.indexOf(e);return t<0&&(t=a.push(e)-1),t}),s=wr(e.fields),c=i.length,l=[];for(let r=0;r<e.count;r++){let i=r*s.stride;Ra(t,n,e.data[i+s.x],e.data[i+s.y])||l.push(r)}let u=t.fields.indexOf(`x`),d=t.fields.indexOf(`y`),f=t.fields.indexOf(`height`),p=t.fields.length,m=[];for(let e=0;e<t.count;e++){let n=e*p,r=t.data[n+f];Number.isFinite(t.data[n+u])&&Number.isFinite(t.data[n+d])&&Number.isFinite(r)&&r>0&&m.push(e)}let h=l.length+m.length,g=new Float32Array(h*c);l.forEach((t,n)=>{for(let a=0;a<c;a++){let o=e.fields.indexOf(i[a]);g[n*c+a]=o>=0?e.data[t*s.stride+o]:r(i[a],e.data[t*s.stride+s.x],e.data[t*s.stride+s.y])}});let _=i.map(e=>t.fields.indexOf(e)),v=t.fields.indexOf(`x`),y=t.fields.indexOf(`y`),b=t.fields.indexOf(`species`),x=t.fields.length;return m.forEach((e,n)=>{let a=e*x,u=(l.length+n)*c,d=t.data[a+v],f=t.data[a+y];i.forEach((e,n)=>{if(n===s.species)g[u+n]=o[t.data[a+b]]??0;else{let i=_[n]>=0?t.data[a+_[n]]:NaN;g[u+n]=Number.isFinite(i)?i:r(e,d,f)}})}),{fields:i,species:a,count:h,data:g,ids:[...l.map(t=>e.ids?.[t]??`package-${t}`),...m.map(e=>t.ids?.[e]??`final-${e}`)],fromStand:m.length,kept:l.length}}function Ba(e,t,n,r,i,a=.17){let o=wr(e.fields),s=[`x`,`y`,`species`,`height`,`crownWidth`,`tone`],c=[],l={radiusMeters:n,bearings:r};for(let n=0;n<e.count;n++){let r=n*o.stride,s=e.data[r+o.x],u=e.data[r+o.y],d=e.data[r+o.height];if(!Ra(l,t,s,u))continue;let f=o.crownWidth>=0?e.data[r+o.crownWidth]:d*a;if(!Tr(e,n)){c.push(s,u,e.data[r+o.species],d,f,o.tone>=0?e.data[r+o.tone]:.5);continue}let p=Math.max(1,Math.round(Math.PI*(f/2)**2*i/1e4)),m=(Math.imul(Math.round(s*10),2654435761)^Math.imul(Math.round(u*10),2246822507))>>>0,h=()=>(m=Math.imul(m^m>>>15,739982445)+1831565813>>>0,m/4294967296);for(let n=0;n<p;n++){let n=f/2*Math.sqrt(h()),i=h()*Math.PI*2,p=s+n*Math.cos(i),m=u+n*Math.sin(i);if(!Ra(l,t,p,m))continue;let g=d*(.75+.5*h());c.push(p,m,e.data[r+o.species],g,g*a*(.85+.3*h()),h())}}return{fields:s,species:[...e.species],count:c.length/s.length,data:Float32Array.from(c),radiusMeters:n,bearings:r}}function Va(e,t,n,r,i=500){if(e.count>0)return e;let a=wr(e.fields),o=e.fields.map(e=>e===`tone`?.5:0);return a.x>=0&&(o[a.x]=t),a.y>=0&&(o[a.y]=n),a.z>=0&&(o[a.z]=r-i),a.height>=0&&(o[a.height]=1),a.crownWidth>=0&&(o[a.crownWidth]=.3),{...e,count:1,data:e.data instanceof Float32Array?Float32Array.from(o):o}}var Ha=8192,Ua=e=>!!e&&typeof e==`object`,Wa=e=>typeof e==`number`&&Number.isFinite(e),Ga=(e,t)=>{if(!Array.isArray(e)||e.length!==3||!e.every(e=>Wa(e)&&e>=0&&e<=255))throw Error(`The capture's ${t} colour is not [r, g, b] in 0-255.`);return[Math.round(e[0]),Math.round(e[1]),Math.round(e[2])]};function Ka(e){if(!Ua(e)||e.type!==`pgmaps-capture`)throw Error(`Not a capture request.`);if(typeof e.id!=`string`||!e.id)throw Error(`The capture request has no id.`);let t=e.position;if(!Array.isArray(t)||t.length!==3||!t.every(Wa))throw Error(`The capture position is not [x, y, z] in metres.`);if(!Array.isArray(e.frames)||!e.frames.length)throw Error(`The capture asks for no frames.`);let n=e.frames.map((e,t)=>{if(!Ua(e))throw Error(`Frame ${t+1} is not a frame.`);let{bearingDegrees:n,pitchDegrees:r,horizontalFovDegrees:i,verticalFovDegrees:a,width:o,height:s}=e;if(![n,r,i,a,o,s].every(Wa))throw Error(`Frame ${t+1} lacks a bearing, pitch, fields or size.`);let c=e=>e;if(!(c(i)>0&&c(i)<179&&c(a)>0&&c(a)<179))throw Error(`Frame ${t+1}'s fields must be between 0 and 179 degrees.`);if(Math.abs(c(r))>=90)throw Error(`Frame ${t+1}'s pitch must be under 90 degrees.`);if(!Number.isInteger(o)||!Number.isInteger(s)||c(o)<1||c(s)<1||c(o)>8192||c(s)>8192)throw Error(`Frame ${t+1}'s size must be whole pixels, 1 to ${Ha} a side.`);return{bearingDegrees:c(n),pitchDegrees:c(r),horizontalFovDegrees:c(i),verticalFovDegrees:c(a),width:c(o),height:c(s)}}),r=Ua(e.classes)?e.classes:null;if(!r)throw Error(`The capture request has no classes.`);let i=(e,t)=>(Array.isArray(e)?e:[]).map((e,n)=>{if(!Ua(e)||!Array.isArray(e.polygons))throw Error(`${t} layer ${n+1} has no polygons.`);return{id:typeof e.id==`string`?e.id:`layer-${n+1}`,rgb:Ga(e.rgb,`${t.toLowerCase()} layer ${String(e.id??n+1)}`),polygons:e.polygons}}),a=i(r.layers,`Class`),o=Ua(e.zones)?e.zones:null;return{type:`pgmaps-capture`,id:e.id,position:[t[0],t[1],t[2]],frames:n,classes:{terrain:Ga(r.terrain,`terrain`),layers:a,vegetation:Ga(r.vegetation,`vegetation`),water:Ga(r.water,`water`)},...o?{zones:{terrain:Ga(o.terrain,`zone terrain`),layers:i(o.layers,`Zone`)}}:{},final:Fa(e),...e.renderOptions?{renderOptions:tn(e.renderOptions)}:{},...Wa(e.timeLeftMs)&&e.timeLeftMs>0?{timeLeftMs:e.timeLeftMs}:{}}}var qa=Math.PI/180;function Ja(e,t){let n=t.bearingDegrees*qa,r=t.pitchDegrees*qa,i=[e[0],e[2],-e[1]],a=[Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)];return{position:i,forward:a,target:[i[0]+a[0]*100,i[1]+a[1]*100,i[2]+a[2]*100],up:[0,1,0],fov:t.verticalFovDegrees,aspect:Math.tan(t.horizontalFovDegrees*qa/2)/Math.tan(t.verticalFovDegrees*qa/2)}}function Ya(e,t,n,r=4096,i=1){let a=Math.max(1e-6,e.east-e.west),o=Math.max(1e-6,e.north-e.south),s=Math.max(1,Math.min(r,Math.ceil(a/i))),c=Math.max(1,Math.min(r,Math.ceil(o/i))),l=a/s,u=o/c,d=new Uint8Array(s*c*4),f=new Uint32Array(d.buffer),p=e=>new Uint32Array(new Uint8Array([e[0],e[1],e[2],255]).buffer)[0];f.fill(p(t));let m=[],h={},g=[];for(let t of n){let n=0,r=!1,i=p(t.rgb);for(let a of t.polygons){let t=a.filter(e=>Array.isArray(e)&&e.length>=3);if(!t.length)continue;let o=1/0,d=-1/0;for(let n of t)for(let[t,i]of n)(t<e.west||t>e.east||i<e.south||i>e.north)&&(r=!0),i<o&&(o=i),i>d&&(d=i);let p=Math.max(0,Math.ceil((e.north-d)/u-.5)),m=Math.min(c-1,Math.floor((e.north-o)/u-.5));for(let r=p;r<=m;r++){let a=e.north-(r+.5)*u;g.length=0;for(let e of t)for(let t=0,n=e.length-1;t<e.length;n=t++){let[r,i]=e[t],[o,s]=e[n];i>a!=s>a&&g.push(r+(a-i)*(o-r)/(s-i))}g.sort((e,t)=>e-t);for(let t=0;t+1<g.length;t+=2){let a=Math.max(0,Math.ceil((g[t]-e.west)/l-.5)),o=Math.min(s-1,Math.ceil((g[t+1]-e.west)/l-.5)-1);o>=a&&(f.fill(i,r*s+a,r*s+o+1),n+=o-a+1)}}}h[t.id]=n,r&&m.push(t.id)}return{data:d,width:s,height:c,bounds:e,texel:[l,u],cut:m,painted:h}}function Xa(e,t,n){return An({grids:e.map(e=>[e.bounds.west,e.bounds.south,e.bounds.east,e.bounds.north,e.maxSide??4096,e.minTexel??1]),terrain:t,layers:n.map(e=>[e.id,e.rgb,e.polygons])})}var Za=(e,t,n)=>Math.ceil(e*t/256)*256/n;function Qa(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*r*2**-24:n===31?r?NaN:t*(1/0):t*(1+r/1024)*2**(n-15)}function $a(e,t,n,r,i,a=t){let o=new Float32Array(t*n);for(let s=0;s<n;s++)for(let n=0;n<t;n++){let c=e[s*a+n];o[s*t+n]=c>=1||!(c>=0)?0:r*i/(i-c*(i-r))}return o}function eo(e,t,n,r,i=t*4){let a=new Uint8ClampedArray(t*n*4),o=no();for(let s=0;s<n;s++)for(let n=0;n<t;n++){let c=s*t+n;if(!(r[c]>0))continue;let l=s*i+n*4,u=c*4;a[u]=o[e[l]&65535],a[u+1]=o[e[l+1]&65535],a[u+2]=o[e[l+2]&65535],a[u+3]=255}return a}var to=null;function no(){if(!to){to=new Uint8ClampedArray(65536);for(let e=0;e<65536;e++)to[e]=Math.round(Qa(e)*255)}return to}function ro(e,t,n,r,i,a){let o=t*r;for(let t=0;t<n;t++)for(let n=0;n<o;n++)a[t*o+n]=e[t*i+n];return a}function io(e,t,n,r,i){let a=t.bearingDegrees*qa,o=t.pitchDegrees*qa,s=[Math.sin(a)*Math.cos(o),Math.cos(a)*Math.cos(o),Math.sin(o)],c=[Math.cos(a),-Math.sin(a),0],l=[-Math.sin(a)*Math.sin(o),-Math.cos(a)*Math.sin(o),Math.cos(o)],u=Math.tan(t.horizontalFovDegrees*qa/2),d=Math.tan(t.verticalFovDegrees*qa/2);for(let a=Math.floor(r/2);a<t.height;a+=r)for(let o=Math.floor(r/2);o<t.width;o+=r){let r=n[a*t.width+o];if(!(r>0))continue;let f=((o+.5)/t.width*2-1)*u,p=(1-(a+.5)/t.height*2)*d;i(e[0]+r*(s[0]+c[0]*f+l[0]*p),e[1]+r*(s[1]+c[1]*f+l[1]*p),e[2]+r*(s[2]+c[2]*f+l[2]*p))}}var ao=e=>`${(e/1e3).toFixed(1)} km`,oo=(e,t)=>`${t?(100*e/t).toFixed(e&&e<t/1e3?2:1):`0`}%`;function so(e){let{seen:t}=e,n=[],r=[];t.beyondTrees>0&&(e.treeReachMeters===null?(n.push(`no trees drawn`),r.push(`The package carries no stems: the frames' ground is bare, screening nothing.`)):(n.push(`trees past ${ao(e.treeReachMeters)} not drawn`),r.push(`Trees are drawn only as the package's ${e.stems.toLocaleString(`en-CA`)} stems, the farthest ${Math.round(e.treeReachMeters).toLocaleString(`en-CA`)} m from the eye; ground beyond them (${oo(t.beyondTrees,t.drawn)} of the frames' drawn pixels) is bare and screens nothing.`))),t.invented>0&&(n.push(`terrain past ${ao(e.realGroundMeters)} invented`),r.push(`Ground past the package's ${e.skylineTerrain?`skyline terrain`:e.farTerrain?`far terrain`:`terrain grid`} (its nearest edge ${ao(e.realGroundMeters)} from the eye) is invented: the edge's heights easing to the grid's mean, painted the terrain class (${oo(t.invented,t.drawn)} of the drawn pixels).`)),t.filled>0&&(n.push(`terrain gaps filled from neighbours`),r.push(`Posts the package's terrain leaves unknown are filled from their nearest known neighbours (${oo(t.filled,t.drawn)} of the drawn pixels).`));let i=(e,t)=>{let n=`${e.join(`, `)} cut at the terrain edge`;return n.length<=60?n:`${t} cut at the terrain edge`};return e.cut.length&&(n.push(i(e.cut,`class polygons`)),r.push(`Class polygons past the package's terrain are cut at its edge (${e.cut.join(`, `)}): their ground beyond it is the terrain class.`)),e.zonesCut?.length&&(n.push(i(e.zonesCut,`zone polygons`)),r.push(`Zone polygons past the package's terrain are cut at its edge (${e.zonesCut.join(`, `)}): beyond it, the zone pass's terrain colour.`)),{missing:n,missingDetail:r}}function co(e,t,n){let r=Math.floor((t-e.bounds.west)/e.texel[0]),i=Math.floor((e.bounds.north-n)/e.texel[1]);if(!(r>=0&&i>=0&&r<e.width&&i<e.height))return null;let a=(i*e.width+r)*4;return[e.data[a],e.data[a+1],e.data[a+2]]}function lo(e){let t=Math.floor(e.stems.length/2),n=new Uint8Array(t*3),r=e=>e[0]<<16|e[1]<<8|e[2],i=r(e.terrain),a=new Map;for(let t of e.layers)!a.has(r(t.rgb))&&r(t.rgb)!==i&&a.set(r(t.rgb),t.id);let o={};for(let i=0;i<t;i++){let t=e.stems[i*2],s=e.stems[i*2+1],c=null;for(let n of e.rasters)if(c=co(n,t,s))break;let l=c&&a.has(r(c))&&!e.onWater?.(t,s),u=l?c:e.vegetation;n.set(u,i*3);let d=l?a.get(r(c)):`vegetation`;o[d]=(o[d]??0)+1}return{rgb:n,counts:o}}function uo(e){let t=e.filter(e=>!!e?.stand).sort((e,t)=>e.spacing-t.spacing);return(e,n)=>{for(let r of t){let t=(e-r.west)/r.spacing,i=(n-r.south)/r.spacing;if(t<0||i<0||t>r.columns-1||i>r.rows-1)continue;let a=r.stand.records[r.stand.cells[Math.round(i)*r.columns+Math.round(t)]];if(a&&Number.isFinite(a.heightMeters)&&a.heightMeters>0)return a}return null}}var fo=128,po=fo/2,mo=(e,t)=>`${e}/${t}`;function ho(e=0){let t=new Uint8Array(16384),n=new g(t,fo,fo,Xe);return n.needsUpdate=!0,{covers(t,r){let i=U(t,r).div((e||256)*fo).add(.5);return i.x.greaterThanEqual(0).and(i.x.lessThan(1)).and(i.y.greaterThanEqual(0)).and(i.y.lessThan(1)).and(G(n,i).level(V(0)).r.greaterThan(.5))},set(e){t.fill(0);for(let{x:n,y:r}of e)n>=-64&&n<po&&r>=-64&&r<po&&(t[(r+po)*fo+n+po]=255);n.needsUpdate=!0},dispose:()=>n.dispose()}}var go=1e5,_o=[.16,.28,.47,.65];function vo(e,t,n,r,i){let{fields:a,data:o,count:s}=t,[c,l,u,d,f,p]=[`x`,`y`,`species`,`height`,`crownWidth`,`tone`].map(e=>a.indexOf(e)),m=new Float32Array(s*4),h=new Float32Array(s*4),g=0;for(let e=0;e<s;e++){let s=e*a.length,_=o[s+c],v=o[s+l],y=o[s+d],b=r(_,v);if(!(y>0)||!Number.isFinite(b)||i(_,v))continue;let x=o[s+f]/y,S=n.get(t.species[o[s+u]]);if(!S?.length)continue;let C=S[0];for(let e of S)Math.abs(e.ratio-x)<Math.abs(C.ratio-x)&&(C=e);let w=Math.sin(_*12.9898+v*78.233)*43758.5453%1*Math.PI*2;m.set([_,b,-v,y/20],g),h.set([Math.cos(w),Math.sin(w),C.type,o[s+p]??.5],g),g+=4}return{...e,a:m.subarray(0,g),b:h.subarray(0,g)}}var yo=new URLSearchParams(location.search),bo=yo.get(`farforest`)!==`0`,xo=Number(yo.get(`cutoffpx`)??4),So=15e3,Co=600;function wo(e,t){e.chroma.value=Ir[t].chroma,e.tint.value.set(...Ir[t].tint)}function To(e){if(!bo)return null;let t=t=>e.species?.[t]?.crownRatio,n=e.trees,r=e.farTerrain??e.terrain,i=Er(n,{extent:{west:r.west,south:r.south,east:r.west+(r.columns-1)*r.spacing,north:r.south+(r.rows-1)*r.spacing},eye:[e.camera.position[0],e.camera.position[1]],speciesRatio:t,notCommon:e=>e===si});if(!i)return null;let a=e.trees.fields.length,o=[];for(let r=0;r<e.trees.count;r++)Tr(n,r,t)||o.push(r);let s=Array(o.length*a);o.forEach((t,n)=>{for(let r=0;r<a;r++)s[n*a+r]=e.trees.data[t*a+r]});let c=e.trees.species.map((e,n)=>({species:n,ratio:Math.min(Cr,t(e)??.17)}));return{cells:i,trees:{...e.trees,count:o.length,data:s,...e.trees.ids?{ids:o.map(t=>e.trees.ids[t])}:{}},extra:c,speciesRatio:t}}async function Eo(e){let t=performance.now(),{scene:n,plan:r,terrain:i}=e,a=r.cells,o=Qr(e.snow,e.grade);n.liveTreeTiles&&(o.detail=ho(n.liveTreeTiles.size));let s=(e,t)=>i.heightAt(e,-t),c=Ri(n),l=Lr([Oa(n.terrain),Oa(n.farTerrain),Oa(n.skylineTerrain)]),u=wi(c)?gi(l,Di(c)):l,d=[n.camera.position[0],n.camera.position[1]],f=c.length?Bi(c,Fi):void 0,p=c.length?Bi(c,Ii):void 0,m=uo([n.terrain,n.farTerrain,n.skylineTerrain]),h=jr(a,s,u,{eye:n.liveTreeTiles?[0,0]:d,maxReach:n.liveTreeTiles?1/0:So,fill:!!n.liveTreeTiles,keepAt:f,standAt:m,bearings:n.liveTreeTiles?null:kr(n.captureBearings)}),g=n.trees.species.indexOf(si);if(g>=0&&wi(c)){let e=Di(c);for(let t=0;t<h.count;t++)(e(h.a[t*4],h.a[t*4+1])??0)>.5&&(h.b[t*4+3]=g)}let _=new Set;for(let e=0;e<h.count;e++)_.add(h.b[e*4+3]);let v=new Map;for(let e=0;e<h.count;e++)v.set(h.b[e*4+3],(v.get(h.b[e*4+3])??0)+1);let y=g,b=[..._].sort((e,t)=>e-t).flatMap(t=>{let i=e.extraTypes.get(t);if(!i?.length)return[];let a=Array.from({length:12},()=>i).flat();for(let[r,i]of v){let o=e.extraTypes.get(r);if(!n.terrain.stand&&!n.farTerrain?.stand&&!n.skylineTerrain?.stand&&r!==t&&t!==y&&r!==y&&o?.length)for(let e=0;e<Math.round(8*i/h.count);e++)a.push(...o)}let o=n.trees.species[t]??``,s=t===y?li:Math.min(Cr,r.speciesRatio(o)??.17);return[{species:t,types:a,crownWidth:Math.max(2.5,s*22)}]}),S=await Xr(e.renderer,e.atlas,e.types,b,n.trees.species.length),C=ri(h,S,o,e.receivedShadow()),w=e=>S.meanAlbedo[e]??Fr[n.trees.species[e]??``]??[.045,.07,.045],T=i.ground.outer,E=Rr(T,u,a,w,{cell:90,maxSide:1024,keepAt:p,standAt:m}),D=z(ie(e.drape.colour.sub(e.drape.rest)).lessThan(.001),e.drape.vegetation,e.drape.colour),O=ya(i.mesh.geometry,E,o,e.receivedShadow(),D,e.cover,e.viewYear);O.gain.value=Number(yo.get(`canopygain`)??1);let k=new x;k.name=`far-forest`,k.add(C.mesh,O.mesh),C.mesh.visible=yo.get(`patches`)!==`0`,O.mesh.visible=yo.get(`canopy`)!==`0`,O.mesh.renderOrder=1;let A=n.farTerrain??n.terrain,j=a.medianHeight||22,M=4e3;return{group:k,u:o,patches:h,patchMesh:C,canopy:O,update(e,t,n=xo){let r=e.position.x,i=-e.position.z,a=Math.hypot(r-d[0],i-d[1]),s=Math.min(r-A.west,A.west+(A.columns-1)*A.spacing-r,i-A.south,A.south+(A.rows-1)*A.spacing-i);return M=an(Math.max(Co,Nr(n,Pr(t,e.fov),j)),So,a,s),o.cutoff.value=M,M},setLook(t){wo(e.grade,t)},setClasses(e){if(!e){C.setClasses(null);return}let t=new Float32Array(h.count*2);for(let e=0;e<h.count;e++)t[e*2]=h.a[e*4],t[e*2+1]=h.a[e*4+1];let n=lo({stems:t,rasters:e.rasters,terrain:e.terrain,vegetation:e.vegetation,layers:e.layers,onWater:e.onWater});C.setClasses(n.rgb)},hide(e){if(!e){o.hide.value.set(0,0,0,0);return}o.hide.value.set(e.eye[0],e.eye[1],e.radius,0);let t=e.bearings[1]-e.bearings[0];o.hideSpan.value.set(e.bearings[0],Math.abs(t)>=360?360:(t%360+360)%360)},cutoff:()=>M,stats:{patches:h.count,bakeMs:Math.round(performance.now()-t)},patchAtlas:S,dispose(){o.detail?.dispose(),S.dispose(),O.dispose(),C.mesh.traverse(e=>{e instanceof Fe&&e.geometry.dispose()})}}}var Do=[250,700,1600,3500,8e3,16e3],Oo=9e3,ko=300,Ao=e=>({west:e.west,south:e.south,east:e.west+(e.columns-1)*e.spacing,north:e.south+(e.rows-1)*e.spacing});function jo(e,t){let{columns:n,rows:r,west:i,south:a,spacing:o}=e,s=new Float64Array(n*r),c=new Uint8Array(n*r),l=new Uint8Array(n*r),u=0,d=0;for(let f=0;f<n*r;f++){let r=e.heights[f];if(typeof r==`number`&&Number.isFinite(r))s[f]=r,c[f]=l[f]=1,u+=r,d++;else if(t){let e=t(i+f%n*o,a+Math.floor(f/n)*o);Number.isFinite(e)&&(s[f]=e,l[f]=1)}}let f=d?u/d:0,p=(e,t,n)=>{for(let r=0;r<t;r++){let t=NaN;for(let i=0;i<n;i++)l[e(r,i)]&&(t=s[e(r,i)]);for(let i=n-1;i>=0;i--){let n=e(r,i);l[n]?t=s[n]:Number.isFinite(t)&&(s[n]=t,l[n]=1)}}};p((e,t)=>e*n+t,r,n),p((e,t)=>t*n+e,n,r);for(let e=0;e<n*r;e++)l[e]||(s[e]=f);return{grid:e,bounds:Ao(e),h:s,known:c,mean:f}}function Mo(e,t,n){let{west:r,south:i,spacing:a,columns:o,rows:s}=e.grid,c=(t-r)/a,l=(n-i)/a,u=Math.min(o-1.0001,Math.max(0,c)),d=Math.min(s-1.0001,Math.max(0,l)),f=Math.floor(u),p=Math.floor(d),m=u-f,h=d-p,g=(t,n)=>e.h[Math.min(s-1,n)*o+Math.min(o-1,t)];return{v:g(f,p)*(1-m)*(1-h)+g(f+1,p)*m*(1-h)+g(f,p+1)*(1-m)*h+g(f+1,p+1)*m*h,out:Math.hypot(Math.max(0,Math.abs(c-u)-1e-4),Math.max(0,Math.abs(l-d)-1e-4))*a,cx:r+u*a,cy:i+d*a}}function No(e,t,n){let{west:r,south:i,spacing:a,columns:o,rows:s}=e.grid,c=Math.round((t-r)/a),l=Math.round((n-i)/a);return c>=0&&l>=0&&c<o&&l<s&&e.known[l*o+c]===1}var Po=(e,t,n,r=0)=>t>=e.west-r&&t<=e.east+r&&n>=e.south-r&&n<=e.north+r;function Fo(e,t,n){let r=Ao(e),i=(t,n)=>{let r=Math.round((t-e.west)/e.spacing),i=Math.round((n-e.south)/e.spacing);if(r<0||i<0||r>=e.columns||i>=e.rows)return NaN;let a=e.heights[i*e.columns+r];return typeof a==`number`?a:NaN},a=e=>e&&e.columns>1&&e.rows>1&&e.heights?.length===e.columns*e.rows?e:null,o=a(t),s=a(n),c=o?jo(o,(e,t)=>Po(r,e,t)?i(e,t):NaN):null,l=jo(e,c?(e,t)=>No(c,e,t)?Mo(c,e,t).v:NaN:void 0),u=s?jo(s):null,d=(e,t)=>({west:Math.min(e.west,t.west),south:Math.min(e.south,t.south),east:Math.max(e.east,t.east),north:Math.max(e.north,t.north)}),f=c?d(c.bounds,l.bounds):l.bounds,p=u?d(u.bounds,f):f,m=c?Math.max(ko,3*c.grid.spacing):0,h=u?Math.max(ko,3*u.grid.spacing):0,g=l.mean,_=(e,t)=>{let n=Mo(l,e,t);if(n.out===0||!c)return n;let r=Mo(c,e,t),i=Mo(c,n.cx,n.cy).v;return{v:r.v+(n.v-i)*Math.max(0,1-n.out/m),out:r.out,cx:r.cx,cy:r.cy}},v=(e,t)=>{let n=_(e,t);if(n.out===0)return n.v;let r=n.v,i=n.out;if(u){let a=Mo(u,e,t),o=Mo(u,n.cx,n.cy).v;r=a.v+(_(n.cx,n.cy).v-o)*Math.max(0,1-n.out/h),i=a.out}return i>0?r+(g-r)*Math.min(1,i/Oo):r},y=(e,t)=>Po(l.bounds,e,t)?No(l,e,t)?`terrain`:c&&No(c,e,t)?`farTerrain`:`filled`:c&&Po(c.bounds,e,t)?No(c,e,t)?`farTerrain`:`filled`:u&&Po(u.bounds,e,t)?No(u,e,t)?`skylineTerrain`:`filled`:`invented`,b=(e,t,n,r)=>{let i=Array.from({length:e.count},(t,n)=>e.start+n*e.spacing);for(let e of t){let t=i[0],n=i[i.length-1],r=[],a=[];for(let i=0;i<e.count;i++){let o=e.start+i*e.spacing;o<t-e.spacing*.25?r.push(o):o>n+e.spacing*.25&&a.push(o)}i=[...r,...i,...a]}return[...Do.slice().reverse().map(e=>n-e),...i,...Do.map(e=>r+e)]},x=[c,u].filter(e=>!!e).map(e=>e.grid),S=b({start:e.west,spacing:e.spacing,count:e.columns},x.map(e=>({start:e.west,spacing:e.spacing,count:e.columns})),p.west,p.east),C=b({start:e.south,spacing:e.spacing,count:e.rows},x.map(e=>({start:e.south,spacing:e.spacing,count:e.rows})),p.south,p.north),w=0;if(c)for(let e=0;e<c.known.length;e++)c.known[e]||w++;return{near:l,far:c,skyline:u,outer:p,heightAt:v,sourceAt:y,xs:S,ys:C,farUnknown:w}}Do[Do.length-1];function Io(e){let t=Fo(e.terrain,e.farTerrain,e.skylineTerrain),{west:n,south:r,spacing:i,columns:a,rows:o}=e.terrain,s=t.near.h,c=(e,t)=>s[t*a+e],l=t.heightAt,u=(e.water??[]).filter(e=>Array.isArray(e?.rings)&&e.rings[0]?.length>=3),d=u.map(e=>e.elevationMeters??Math.min(...e.rings[0].map(([e,t])=>l(e,t))));u.forEach((e,t)=>{let[l,...u]=e.rings,f=l.map(e=>e[0]),p=l.map(e=>e[1]),m=Math.max(0,Math.floor((Math.min(...f)-n)/i)),h=Math.min(a-1,Math.ceil((Math.max(...f)-n)/i)),g=Math.max(0,Math.floor((Math.min(...p)-r)/i)),_=Math.min(o-1,Math.ceil((Math.max(...p)-r)/i));for(let e=g;e<=_;e++)for(let o=m;o<=h;o++){let f=n+o*i,p=r+e*i;Lo(f,p,l)&&!u.some(e=>Lo(f,p,e))&&(s[e*a+o]=Math.min(c(o,e),d[t]-2))}});let{xs:f,ys:p}=t,m=f.length,h=p.length,g=new Float32Array(m*h*3);for(let e=0;e<h;e++)for(let t=0;t<m;t++)g.set([f[t],l(f[t],p[e]),-p[e]],(e*m+t)*3);let _=new Uint32Array((m-1)*(h-1)*6),v=0;for(let e=0;e<h-1;e++)for(let t=0;t<m-1;t++){let n=e*m+t,r=n+1,i=n+m,a=i+1;_.set([n,r,i,r,a,i],v),v+=6}let y=new Le;y.setAttribute(`position`,new A(g,3)),y.setIndex(new A(_,1)),y.computeVertexNormals(),y.computeBoundingSphere();let b=new Fe(y);return b.receiveShadow=!0,b.frustumCulled=!1,{mesh:b,heightAt:(e,t)=>l(e,-t),bounds:t.near.bounds,farBounds:t.far?.bounds??null,skylineBounds:t.skyline?.bounds??null,ground:t,waterLevels:d}}function Lo(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function Ro(e,t,n=null,r=2025.5){let[i,a]=e.camera?.position??[0,0],{fields:o,data:s,count:c}=e.trees,l=o.length,u=o.indexOf(`x`),d=o.indexOf(`y`),f=o.indexOf(`crownWidth`),p=o.indexOf(`height`),m=[];for(let t of e.openings??[])m.push(...t.rings);for(let t of e.roadScars??[])m.push(t.ring);let h=(e,t)=>Math.hypot(e-i,t-a)<=900,_=()=>({x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),v=_(),y=_(),b=(e,t,n,r=0)=>{e.x0=Math.min(e.x0,t-r),e.x1=Math.max(e.x1,t+r),e.y0=Math.min(e.y0,n-r),e.y1=Math.max(e.y1,n+r)};for(let e=0;e<c;e++){let t=s[e*l+u],n=s[e*l+d];b(y,t,n,20),h(t,n)&&b(v,t,n,20)}for(let e of m)for(let[t,n]of e)b(y,t,n,10),h(t,n)&&b(v,t,n,10);Number.isFinite(v.x0)||b(v,i,a,100);let x=e=>{let t=e*l,n=f>=0?s[t+f]:p>=0?s[t+p]*.25:4;return Math.max(.8,n*.55)},S=(e,t)=>{e.beginPath();for(let n of t)n.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n));e.fill(`evenodd`)},C=(e,t,n,r,i)=>{let a=Math.max(e.x0,t.west),o=Math.min(e.x1,t.east),s=Math.max(e.y0,t.south),c=Math.min(e.y1,t.north),l=Math.max(o-a,c-s,50),u=Math.min(2048,Math.max(64,Math.ceil(l/n))),d=l/u,f=e=>{let t=new OffscreenCanvas(u,u),n=t.getContext(`2d`);n.setTransform(1/d,0,0,-1/d,-a/d,(s+l)/d),n.fillStyle=`#fff`,e(n);let r=new OffscreenCanvas(u,u).getContext(`2d`,{willReadFrequently:!0});return r.filter=`blur(${Math.max(.6,1/d).toFixed(2)}px)`,r.drawImage(t,0,0),r.getImageData(0,0,u,u).data},p=e=>{let t=new Uint8Array(u*u*4);e.forEach((e,n)=>{let r=f(e);for(let e=0;e<u*u;e++)t[e*4+n]=r[e*4]});let n=new g(t,u,u);return n.magFilter=H,n.minFilter=J,n.generateMipmaps=!0,n.wrapS=n.wrapT=Ie,n.needsUpdate=!0,n};return{texture:p(r),cuts:p(i),west:a,north:s+l,side:l}},w=t=>n=>(e.openings??[]).forEach(e=>{let r=Math.round(Math.min(1,Math.max(0,t(e)))*255);n.fillStyle=`rgb(${r},${r},${r})`,S(n,e.rings)}),T=[w(e=>Ta(Ca(e))),w(wa)],E=e=>t=>{for(let n=0;n<c;n++){let r=s[n*l+u],i=s[n*l+d];e(r,i)&&(t.beginPath(),t.arc(r,i,x(n),0,Math.PI*2),t.fill())}},D=C(v,t,.5,[E((e,t)=>e>=v.x0-20&&e<=v.x1+20&&t>=v.y0-20&&t<=v.y1+20),t=>(e.openings??[]).forEach(e=>S(t,e.rings)),t=>(e.roadScars??[]).filter(e=>e.kind===`cut`).forEach(e=>S(t,[e.ring])),t=>(e.roadScars??[]).filter(e=>e.kind!==`cut`).forEach(e=>S(t,[e.ring]))],T),O=y.x0<v.x0-200||y.x1>v.x1+200||y.y0<v.y0-200||y.y1>v.y1+200,k=n??t,A=O?C(y,{west:Math.min(k.west,t.west),south:Math.min(k.south,t.south),east:Math.max(k.east,t.east),north:Math.max(k.north,t.north)},2,[E(()=>!0),t=>(e.openings??[]).forEach(e=>S(t,e.rings))],T):null,j=Li(e.skylineTerrain),M=Oa(e.terrain),N=Oa(e.farTerrain),P=Oa(e.skylineTerrain),F=A??D,I=!M&&!N&&!P?ka(e,{west:F.west,south:F.north-F.side,east:F.west+F.side,north:F.north},Math.max(10,F.side/2048)):null;return{...D,far:A,canopy:{near:zo(M),far:zo(N),skyline:zo(P),stems:zo(I)},cover:Zi(Ri(e),j,n??t,xi(r))}}function zo(e){if(!e)return null;let t=new g(ja(e),e.columns,e.rows);return t.magFilter=H,t.minFilter=J,t.generateMipmaps=!0,t.wrapS=t.wrapT=Ie,t.needsUpdate=!0,{texture:t,west:e.west,south:e.south,spacing:e.spacing,columns:e.columns,rows:e.rows}}var Bo=1024,Vo=5,Ho=5/Tt.pine,Uo={depth:4/100,tile:Vo,fade:40},Wo=120,Go=.55,Ko=null;function qo(){let e=e=>new Promise((t,n)=>{let r=new Worker(new URL(new URL(`floor-worker-J-wgGYZA.js`,import.meta.url).href,``+import.meta.url),{type:`module`});r.onmessage=e=>(r.terminate(),t(e.data.out)),r.onerror=e=>(r.terminate(),n(Error(`floor worker: ${e.message}`))),r.postMessage({leaf:e,size:Bo})});return Ko??=Promise.all([e(null),e(wt.indexOf(`pine`))]).then(([e,t])=>({soil:e,needles:t})),Ko}var Jo=(e,t)=>{let n=new g(new Uint8Array(e.buffer.slice(0)),Bo,Bo);return n.wrapS=n.wrapT=Me,n.magFilter=H,n.minFilter=J,n.generateMipmaps=!0,n.anisotropy=8,t&&(n.colorSpace=ke),n.needsUpdate=!0,n};async function Yo(e){let n=await qo(),r={map:Jo(n.soil.albedo,!0),normal:Jo(n.soil.normal,!1),height:Jo(n.soil.rough,!1),needles:Jo(n.needles,!1)},{masks:i,snow:a}=e,o=new ye({roughness:.95,metalness:0}),c=se.xz,l=U(O(c.mul(.31)),O(c.mul(.31).add(17))).mul(1.4),f=U(c.x.add(l.x).sub(i.west).div(i.side),c.y.add(l.y).add(i.north).div(i.side)),p=z(f.x.greaterThan(0).and(f.x.lessThan(1)).and(f.y.greaterThan(0)).and(f.y.lessThan(1)),V(1),V(0)),m=G(i.texture,f),g=G(i.texture,f).level(V(4)).r,y=m.r.mul(p),b=I(.08,.5,g).mul(p),x=m.g.mul(p),S=m.b.mul(p),C=m.a.mul(p),w=i.far,T=w?U(c.x.sub(w.west).div(w.side),c.y.add(w.north).div(w.side)):null,E=w&&T?z(T.x.greaterThan(0).and(T.x.lessThan(1)).and(T.y.greaterThan(0)).and(T.y.lessThan(1)),V(1),V(0)).mul(V(1).sub(p)):V(0),D=w&&T?G(w.texture,T):null,A=D?D.g.mul(E):V(0),M=G(i.cuts,f),N=w&&T?G(w.cuts,T):null,P=x.add(A),F=M.r.mul(p).add(N?N.r.mul(E):V(0)),ee=z(P.greaterThan(.004),j(F.div(s(P,1/255)),1).mul(40),V(1)).toVar(),te=U(c.x.add(O(c.mul(.02).add(7)).mul(18)),c.y.negate().add(O(c.mul(.02).add(13)).mul(18))),L=V(Go);for(let e of[i.canopy.stems,i.canopy.skyline,i.canopy.far,i.canopy.near]){if(!e)continue;let t=U(te.x.sub(e.west).div(e.spacing).add(.5).div(e.columns),te.y.sub(e.south).div(e.spacing).add(.5).div(e.rows)),n=z(t.x.greaterThan(0).and(t.x.lessThan(1)).and(t.y.greaterThan(0)).and(t.y.lessThan(1)),V(1),V(0)),r=G(e.texture,t),i=I(.3,.9,r.g).mul(n);L=W(L,j(r.r.div(s(r.g,1/255)),1),i)}let ne=i.cover?$i(i.cover,te.add(U(O(c.mul(.09).add(3)),O(c.mul(.09).add(5))).mul(5))).toVar():Ve(0,0,0,0),re=ne.x,ae=ne.y,oe=ne.z,ce=ne.w,R=i.cover?.burn?ea(i.cover,te.add(U(O(c.mul(.09).add(3)),O(c.mul(.09).add(5))).mul(5)),e.coverGrade.viewYear):null,le=R?R.share.toVar():V(0),ue=R?R.age.toVar():V(0),de=R?R.rocky.toVar():V(0),fe=i.cover?.sea?ta(i.cover,U(c.x,c.y.negate())).toVar():V(0),pe=it(V(1).sub(ce.mul(1-Ii[Ni.rock])).sub(oe.mul(1-Ii[Ni.herb])).sub(ae.mul(1-Ii[Ni.shrub])).sub(re.mul(1-Ii[Ni.sparse])).sub(le),0,1),B=V(1).sub(h(V(1).sub(it(L.mul(pe),0,1)),Da)).mul(V(1).sub(A)).toVar(),me=I(.55,.93,_.y),he=O(c.mul(.07)).mul(.5).add(.5),ge=O(c.mul(.45).add(3)).mul(.5).add(.5),_e=O(c.mul(1.7).add(9)).mul(.5).add(.5),be=it(a.mul(me.mul(.8).add(.25).mul(W(V(1),V(.5),y)).add(x.mul(.3)).sub(ge.mul(.25)).add(.12)),0,1).toVar(),Se=U(0).toVar();o.colorNode=d(()=>{let n=se.sub(tt).length().toVar(),a=c.div(Vo).toVar(),o={x:a.dFdx().toVar(),y:a.dFdy().toVar()},l=V(1).sub(I(Wo*.6,Wo,n)).toVar(),d=it(W(V(.25),V(.95),b).mul(V(1).sub(S.add(C))).add(x.mul(-.1)),0,1).toVar(),f=(e,n,i)=>G(r.needles,e.mul(Ho)).level(u(s(t(ie(n).mul(ie(i))).mul(Ho*Bo),1))),m=e=>z(e.r.greaterThan(.003).and(e.a.sub(.1).div(.9).lessThan(d)),V(1),V(0)),g=Nt(r.height,a,o.x,o.y,Uo,(e,t,n,i)=>{let a=f(t,n,i);return s(G(r.height,t).grad(n,i).r,a.r.mul(m(a)))},l.mul(V(1).sub(be))),y=G(r.map,g).grad(o.x,o.y).rgb.mul(2),w=y.mul(V(.5).div(y.add(.25)).min(1.2)),T=G(r.height,g).grad(o.x,o.y).r,E=G(r.normal,g).grad(o.x,o.y).xyz.mul(2).sub(1),D=f(g,o.x,o.y),k=W(m(D).mul(z(D.r.greaterThan(T),V(1),V(0))),d.mul(.85),V(1).sub(l)),j=W(D.a,V(.6),V(1).sub(l)),M=q(.22,.125,.07).mul(W(V(.55),V(1.1),j)).mul(xe(j.mul(37.1)).mul(.3).add(.85)),N=W(w,M,k).toVar(),P=I(.5,.72,he.mul(.7).add(ge.mul(.3))).mul(.55).mul(V(1).sub(k.mul(.7)));N.assign(W(N,q(.05,.095,.03).mul(_e.mul(.3).add(.85)),P));let F=W(q(.11,.14,.05),q(.19,.2,.09),he).mul(_e.mul(.3).add(.85)),te=W(w,F,I(.3,.7,ge.mul(.6).add(.4)).mul(.75)),L=W(te,N,b).toVar(),ne=W(zt,Bt,I(-.4,.55,ge.add(b.mul(.2))));L.assign(W(L,ne.mul(_e.mul(.18).add(1)),Rt.mul(.78)));let pe=w.mul(q(1.08,1,.92)),me=q(.2,.18,.1).mul(_e.mul(.4).add(.75)),ve=q(.3,.24,.17).mul(_e.mul(.25).add(.85)),ye=O(c.mul(6.3)).mul(.5).add(.5),Ce=W(W(pe,me,I(.35,.75,ge.mul(.6).add(ye.mul(.4))).mul(.6)),ve,I(.66,.82,he).mul(.45)),we=t(ie(c.dFdx()).mul(ie(c.dFdy()))).max(.01).toVar(),Te=(e,t)=>O(c.mul(e).add(t)).mul(V(1).sub(I(.2,.45,we.mul(e)))),H=(e,t)=>it(e.add(t.mul(V(1).sub(v(e.mul(2).sub(1)).mul(.6)))),0,1),Ee=Te(.55,21),De=Te(.14,33),Oe=Te(.055,37),ke=O(c.mul(.03).add(41)),Ae=q(.17,.12,.078).mul(Ee.mul(.12).add(1)),je=q(.175,.152,.122).mul(Ee.mul(.18).add(.95)),Me=W(Ae,je,H(V(.45),De.mul(.6).add(Oe.mul(.6)).add(Ee.mul(.3)))).mul(Oe.mul(.12).add(De.mul(.08)).add(ke.mul(.05)).add(1)).toVar();Me.assign(W(Ce,Me,I(Wo*.5,Wo*1.4,n)));let Ne=ba,Pe=I(Ne.shrubStart,Ne.shrubFull,ee).mul(xa).add(I(Ne.shrubFull,Ne.greenFull,ee).mul(1-xa)),Fe=Pe.mul(1-Sa).add(Sa),Ie=W(q(.045,.072,.03),q(.07,.095,.04),I(-.3,.5,Oe)).mul(Ee.mul(.2).add(De.mul(.12)).add(1)),Le=W(Me,Ie,H(Fe,De.mul(.6).add(Oe.mul(.5)).add(ke.mul(.15)))),Re=q(.05,.082,.037).mul(Te(.3,51).mul(.3).add(Te(.07,53).mul(.25)).add(Oe.mul(.1)).add(1)),ze=W(Le,Re,I(Ne.standStart,Ne.standFull,ee)).toVar(),{q:Be,foot:Ve,dist:He}=oa(),We=da(se,Ve,He,{px:1,minCell:.3,offset:131}).mul(.8).add(da(se,Ve,He,{px:2.6,minCell:1.2,offset:137}).mul(.3)).toVar(),Ge=e=>q(e[0],e[1],e[2]),Ke=De.mul(.5).add(Oe.mul(.5)).add(ke.mul(.3)),K=W(W(Ge(Ea.base),Ge(Ea.dark),I(.35,.9,We.negate()).mul(.65)),Ge(Ea.light),I(.3,.85,We).mul(.7)).mul(Ke.mul(.07).add(1)),qe=e.coverGrade.via.mul(V(1).sub(I(Ea.maxAge,Ea.maxAge+Ea.fade,ee)));ze.assign(W(ze,K,qe)),ze.assign(W(ze,W(Vt,Bt,Pe).mul(Oe.mul(.2).add(1)),Rt.mul(.7))),L.assign(W(L,W(ze,M,k.mul(.6).mul(l)),x));let Je=V(1).sub(I(.6,.8,_.y)).toVar(),Ye=Te(.022,101),Xe=Te(.09,103),Ze=Te(.35,107),Qe=Te(1.4,109),$e=W(q(.4,.36,.27),q(.5,.455,.34),I(-.5,.6,Ye.mul(.6).add(Xe.mul(.4)))),et=V(1).sub(I(.2,.45,we.mul(.1))),nt=O(q(c.x.mul(.1),se.y.mul(.012),c.y.mul(.1)).add(31)).mul(et),rt=I(.72,.95,V(1).sub(v(Te(.03,113)))),at=it(rt.mul(.3).add(nt.mul(.5).add(.5).mul(Je).mul(.3)),0,.6),ot=H(V(.12).mul(V(1).sub(Je.mul(.5))),Ze.mul(.5).add(Qe.mul(.4)).sub(.25)),J=q(.48,.44,.34).mul(Qe.mul(.12).add(Ze.mul(.08)).add(1)),st=$e.mul(Xe.mul(.08).add(Ze.mul(.1)).add(Qe.mul(.08)).add(1)).mul(V(1).sub(at)).mul(W(V(1),V(.86),Je)),Y=W(W(J,st,I(.15,.6,Je)),q(.05,.065,.035),ot),ct=W(q(.15,.18,.055),q(.24,.21,.11),I(-.35,.5,Ye.mul(.4).add(Xe.mul(.5)).add(Ze.mul(.3)))).mul(Ze.mul(.1).add(Qe.mul(.1)).add(1)),lt=I(.35,.75,Ze.mul(.6).add(Qe.mul(.4)).mul(.5).add(.5)),ut=W(W(q(.05,.062,.03),q(.075,.088,.042),I(-.4,.5,Xe)).mul(W(V(1),V(.6),lt.mul(.6))),ct.mul(.8),I(.45,.8,Ye.mul(.5).add(Xe.mul(.5))).mul(.25)),dt=W(ct.mul(q(1.05,1,.95)),$e.mul(.85),I(.2,.7,Xe.mul(.5).add(.5)).mul(.3)),ft=it(ce.add(oe).add(ae),0,1).toVar(),pt=ia(Y.mul(ce).add(ct.mul(oe)).add(ut.mul(ae)).div(s(ft,.001)),e.coverGrade).toVar(),X=ia(dt,e.coverGrade),mt=V(1).sub(x);L.assign(W(L,X,re.mul(V(1).sub(b.mul(.7))).mul(.85).mul(mt))),L.assign(W(L,pt,ce.add(oe.add(ae).mul(V(1).sub(b.mul(.6)))).min(1).mul(mt)));let ht=pi,gt=di,_t=e=>q(e[0],e[1],e[2]),vt=W(_t(ht.ash),_t(ht.ashGrey),I(.1,.7,Xe.mul(.5).add(Ze.mul(.5)).mul(.5).add(.5)).mul(.6)),yt=W(_t(ht.herb),_t(ht.herbDry),I(-.3,.6,Ye.mul(.5).add(Xe.mul(.4)).add(Ze.mul(.2)))).mul(Ze.mul(.1).add(Qe.mul(.1)).add(1)),bt=H(I(gt.shrubStart,gt.shrubFull,ue),Xe.mul(.5).add(Ze.mul(.4)).add(Ye.mul(.3))),Z=ia(W(W(W(vt,yt,I(0,gt.herbFull,ue)),_t(ht.shrub).mul(Ze.mul(.15).add(1)),bt),Re,I(gt.regenStart,gt.regenFull,ue)),e.coverGrade).toVar();L.assign(W(L,Z,le.mul(mt)));let xt=ia(Y.mul(.85),e.coverGrade);L.assign(W(L,xt,de.mul(mt).mul(V(1).sub(b.mul(.45)))));let St=q(.4,.39,.36).mul(_e.mul(.3).add(.8)),Ct=W(q(.44,.33,.21).mul(ge.mul(.25).add(.85)),St,I(.4,.7,O(c.mul(.9)).mul(.5).add(.5))),wt=W(q(.38,.35,.3),w.mul(1.4),.35).mul(_e.mul(.2).add(.9));L.assign(W(L,Ct,S)),L.assign(W(L,wt,C.mul(V(1).sub(S))));let Tt=ca(Be,Ve,He,{px:1.1,stretch:5,minCell:4,offset:61}),Et=ca(Be,Ve,He,{px:3,stretch:4,minCell:10,offset:71}),Dt=Te(.055,75),Ot=O(c.mul(.012).add(81)),kt=O(c.mul(.0035).add(91)),At=H(B,Tt.mul(.7).add(Et.mul(.35)).add(Dt.mul(.2))),jt=W(q(.05,.08,.04),q(.08,.105,.05),I(.1,.8,kt).mul(.5)).mul(Ot.mul(.08).add(1)).mul(Et.mul(.12).add(Dt.mul(.06)).add(1)),Mt=W(te.mul(.75),q(.14,.13,.105).mul(Oe.mul(.15).add(ke.mul(.1)).add(1)),.55),Pt=W(W(Mt,te.mul(.35),I(0,.6,B)),X,re),Ft=ca(Be,Ve,He,{px:1,stretch:6,minCell:2,offset:151}).mul(.6).add(ca(Be,Ve,He,{px:2.5,stretch:5,minCell:6,offset:157}).mul(.4)).mul(I(800,2500,n)).mul(.14).add(1).toVar(),Ht=pt.mul(W(Ft,V(1),it(ce.div(s(ft,.001)),0,1))),Ut=W(W(W(Pt.mul(Ft),xt.mul(.85),de),jt.mul(It.div(Lt)),At),Ht,ft).toVar();if(R){let t=I(.05,.5,ca(Be,Ve,He,{px:1,stretch:7,minCell:3,offset:141}).negate());Ut.assign(W(Ut,W(Z.mul(.9),ia(_t(ht.snag),e.coverGrade),t.mul(.5)),le))}if(e.farGrade){let t=e.farGrade,r=Ue(Ut,q(.2126,.7152,.0722));Ut.assign(W(Ut,W(q(r,r,r),Ut,t.chroma).mul(t.tint),I(t.from,t.to,n)))}if(L.assign(W(W(Ut,ze,A),L,p)),i.cover?.sea){let t=V(1).sub(it(tt.sub(se).normalize().y,0,1)),n=ia(W(q(.05,.08,.115),q(.2,.27,.36),h(t,8)),e.coverGrade);L.assign(W(L,n,fe))}L.assign(L.mul(V(1).sub(e.wet.mul(.35))));let Wt=O(c.mul(.9).add(5)).mul(.5).add(.5),Gt=W(q(.58,.62,.7),q(.72,.74,.78),I(.2,.7,be)).mul(ge.mul(.1).add(Wt.mul(.06)).add(.88));L.assign(W(L,Gt,be));let Kt=W(E,q(D.g.mul(2).sub(1),D.b.mul(2).sub(1),.5),k.mul(l));return Se.assign(U(Kt.x,Kt.y.negate()).mul(l.mul(.8).mul(V(1).sub(be)).mul(p))),L.mul(Lt)})();let Ce=_.add(q(Se.x,0,Se.y)).normalize();o.normalNode=ve.mul(Ve(Ce,0)).xyz.normalize(),o.roughnessNode=W(W(W(V(.95),V(.55),e.wet),V(.8),be),V(.35),fe);let we=V(1).sub(s(g.mul(p).mul(.6),V(1).sub(p).mul(B).mul(.4)));return o.receivedShadowNode=k(e.fadeShadow(we)),o}var Xo=(e,t,n=.85)=>W(e,q(.7,.73,.78),it(t.mul(I(.35,.8,_.y)).mul(n),0,1));async function Zo(e,t,n){let r=e.debris;if(!r?.count)return null;let i=r.fields.length,a=r.fields.indexOf(`x`),o=r.fields.indexOf(`y`),s=r.fields.indexOf(`z`),c=r.fields.indexOf(`footprint`),l=En(0),u=[],f=[],p=[],m=new Te,h=new oe,_=new X,v=new X,y=(e,n,r,i,a)=>(m.setFromEuler(h.set((l()-.5)*.3,l()*Math.PI*2,Math.PI/2+(l()-.5)*.35,`YXZ`)),new et().compose(v.set(e,t(e,n)+i+r,n),m,_.set(i,a,i)));for(let e=0;e<r.count;e++){let n=e*i,d=r.data[n+a],g=-r.data[n+o],b=Math.max(1,c>=0?r.data[n+c]:3);l=En(Tn(r.data[n+a],r.data[n+o]));let x=Number.isFinite(r.data[n+s])&&s>=0?Math.min(r.data[n+s],t(d,g)):t(d,g),S=.12+b*(.03+l()*.05);m.setFromEuler(h.set(0,l()*Math.PI*2,0)),u.push(new et().compose(v.set(d,x-.06,g),m,_.set(b*.5,S,b*(.3+l()*.18))));let C=1+Math.floor(l()*Math.min(4,b*.8));for(let e=0;e<C;e++){let e=b*(.5+l()*.6)+1,t=.07+l()*.13;f.push(y(d+(l()-.5)*b*.7,g+(l()-.5)*b*.7,l()<.5?S*(.3+l()*.5):0,t,e))}let w=8+Math.round(b*4);for(let e=0;e<w;e++){let e=l()*Math.PI*2,t=Math.sqrt(l())*b*.75,n=1-t/(b*.75);p.push(y(d+Math.cos(e)*t,g+Math.sin(e)*t,S*n*(.4+l()*.7),.015+l()*.035,.6+l()*2.4))}}let b=new x;b.name=`debris`;let S=new ye({roughness:1,metalness:0});S.colorNode=d(()=>{let e=se,t=O(q(e.x.mul(7),e.y.mul(3),e.z.mul(7))).mul(.5).add(.5),r=I(.35,.6,O(e.mul(14)).mul(.5).add(.5)),i=W(q(.05,.04,.03),W(q(.12,.095,.07),q(.17,.14,.105),t),r.mul(.7).add(.3));return Xo(W(i,q(.22,.1,.045).mul(r.mul(.6).add(.4)),I(.5,.8,O(e.xz.mul(.7))).mul(.6)),n)})();let C=new gt(1,20,6,0,Math.PI*2,0,Math.PI/2),w=C.attributes.position,T=En(77),E=Array.from({length:7},()=>[T()*Math.PI*2,1+Math.floor(T()*4),T()*.14]);for(let e=0;e<w.count;e++){let t=w.getX(e),n=w.getY(e),r=w.getZ(e),i=Math.atan2(r,t),a=1+E.reduce((e,[t,r,a])=>e+Math.sin(i*r+t+n*5)*a,0);w.setXYZ(e,t*a,n*(.6+.6*a*T()),r*a)}C.computeVertexNormals();let D=new F(C,S,u.length);u.forEach((e,t)=>D.setMatrixAt(t,e));let k=await Qn(`pine`),A=Math.round(Math.sqrt(k.px.length/4)),j=new g(new Uint8Array(k.px.buffer.slice(0)),A,A);j.colorSpace=ke,j.wrapS=j.wrapT=Me,j.magFilter=H,j.minFilter=J,j.generateMipmaps=!0,j.needsUpdate=!0;let M=e=>{let t=new ye({roughness:.92,metalness:0});return t.colorNode=d(()=>{let t=Ke(`position`,`vec3`),r=Ke(`instanceLength`,`float`),i=G(j,U(Se().x,t.y.mul(r).mul(.35))).rgb.mul(q(.75,.68,.62)),a=W(i,q(.32,.3,.27),V(e)),o=I(.49,.5,t.y.abs()).mul(I(.7,.9,Ke(`normal`,`vec3`).y.abs()));return Xo(W(a,q(.6,.48,.32),o),n,.7)})(),t},P=(e,t,n)=>{let r=new N(1,1,1,t,1),i=new Float32Array(e.length);e.forEach((e,t)=>i[t]=new X().setFromMatrixColumn(e,1).length()),r.setAttribute(`instanceLength`,new ue(i,1));let a=new F(r,M(n),e.length);return e.forEach((e,t)=>a.setMatrixAt(t,e)),a},ee=P(f,10,.15),te=P(p,5,.35);for(let e of[D,ee,te])e.instanceMatrix.needsUpdate=!0,e.castShadow=e.receiveShadow=!0,e.layers.enable(1),e.computeBoundingSphere(),b.add(e);return b}function Qo(e,t=30){let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t of e)for(let e of t)for(let t of e)n=Math.min(n,t[0]),r=Math.max(r,t[0]),i=Math.min(i,t[1]),a=Math.max(a,t[1]);n-=5,r+=5,i-=5,a+=5;let o=Math.max(16,Math.min(512,Math.ceil(Math.max(r-n,a-i)/2))),s=[];for(let t of e)for(let e of t)for(let t=0;t<e.length;t++){let n=[...e[t],...e[(t+1)%e.length]];s.push(n[0],n[1],n[2],n[3])}let c=s.length/4,l=Math.max(1,Math.floor((r-n)/t)+1),u=Math.max(1,Math.floor((a-i)/t)+1),d=(e,n,r)=>Math.min(r-1,Math.max(0,Math.floor((e-n)/t))),f=e=>{let o=s[e*4],c=s[e*4+1],f=s[e*4+2],p=s[e*4+3];if(!(Number.isFinite(o)&&Number.isFinite(c)&&Number.isFinite(f)&&Number.isFinite(p)))return[0,l-1,0,u-1];let m=Math.min(o,f)-t,h=Math.max(o,f)+t,g=Math.min(c,p)-t,_=Math.max(c,p)+t;return h<n-t||m>r+t||_<i-t||g>a+t?null:[Math.max(0,d(m,n,l)-1),Math.min(l-1,d(h,n,l)+1),Math.max(0,d(g,i,u)-1),Math.min(u-1,d(_,i,u)+1)]},p=new Uint32Array(l*u+1),m=[];for(let e=0;e<c;e++){let t=f(e);if(m.push(t),t)for(let e=t[2];e<=t[3];e++)for(let n=t[0];n<=t[1];n++)p[e*l+n+1]++}for(let e=0;e<l*u;e++)p[e+1]+=p[e];let h=new Uint32Array(p[l*u]),g=p.slice(0,l*u);for(let e=0;e<c;e++){let t=m[e];if(t)for(let n=t[2];n<=t[3];n++)for(let r=t[0];r<=t[1];r++)h[g[n*l+r]++]=e}let _=new Uint8Array(o*o*4);for(let e=0;e<o;e++){let c=i+(e+.5)/o*(a-i),f=d(c,i,u);for(let i=0;i<o;i++){let a=n+(i+.5)/o*(r-n),u=f*l+d(a,n,l),m=t*t;for(let e=p[u];e<p[u+1];e++){let n=h[e]*4,r=s[n],i=s[n+1],o=s[n+2],l=s[n+3];if(Math.min(r,o)-a>t||a-Math.max(r,o)>t||Math.min(i,l)-c>t||c-Math.max(i,l)>t)continue;let u=o-r,d=l-i,f=u*u+d*d,p=f>0?Math.max(0,Math.min(1,((a-r)*u+(c-i)*d)/f)):0;m=Math.min(m,(r+p*u-a)**2+(i+p*d-c)**2)}_[(e*o+i)*4]=Math.round(Math.sqrt(m)/t*255),_[(e*o+i)*4+3]=255}}return{px:_,size:o,west:n,south:i,east:r,north:a}}function $o(e,t,n){let r=e.x-n.eye.x,i=e.z-n.eye.z,a=n.eye.y-t;if(a<=0)return 0;let[[o,s],,[c,l]]=e.corners;if(Math.hypot(Math.max(o-n.eye.x,0,n.eye.x-c),Math.max(l-n.eye.z,0,n.eye.z-s))<e.radius)return n.pixels;let u=Math.hypot(r,a,i),d=Math.min(1,a/u);return Math.min(n.pixels,e.area*d*n.focalPx*n.focalPx/(u*u))}function es(e,t,n){return!n.hidden||!n.hidden(e.x,t+.5,e.z)||e.corners.some(([e,r])=>!n.hidden(e,t+.5,r))}function ts(e,t){return e.map(({level:e,ponds:n})=>{let r=0;for(let i of n){if(!t.inView(i.x,e,i.z,i.radius))continue;let n=$o(i,e,t);n>0&&es(i,e,t)&&(r+=n)}return Math.min(r,t.pixels)})}function ns(e,t){let n=t.hold??1,r=e.map((e,r)=>({i:r,score:e*(t.held?.has(r)?n:1),px:e})).filter(e=>e.px>=t.minPx).sort((e,t)=>t.score-e.score||e.i-t.i);return new Set(r.slice(0,Math.max(0,t.count)).map(e=>e.i))}function rs(e){let t=e=>{let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return Math.abs(t)/2},n=e[0],r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[e,t]of n)r=Math.min(r,e),i=Math.max(i,e),a=Math.min(a,t),o=Math.max(o,t);return{area:Math.max(0,t(n)-e.slice(1).reduce((e,n)=>e+t(n),0)),x:(r+i)/2,z:-((a+o)/2),radius:Math.hypot(i-r,o-a)/2,corners:[[r,-a],[i,-a],[i,-o],[r,-o]]}}function is(e,t,n,r,i,a=24,o=1){for(let s=1;s<a;s++){let c=s/a,l=e(t.x+(n-t.x)*c,t.z+(i-t.z)*c);if(Number.isFinite(l)&&l>t.y+(r-t.y)*c+o)return!0}return!1}function as(){let e=At(7,8,4),t=new Float32Array(65536);for(let n=0;n<256;n++)for(let r=0;r<256;r++)t[n*256+r]=e(r/256,n/256);let n=new Uint8Array(262144);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=(t[e*256+(r+1)%256]-t[e*256+(r+256-1)%256])*18,a=(t[(e+1)%256*256+r]-t[(e+256-1)%256*256+r])*18,o=Math.hypot(i,a,1);n.set([(-i/o*.5+.5)*255,(-a/o*.5+.5)*255,(1/o*.5+.5)*255,255],(e*256+r)*4)}let r=new g(n,256,256);return r.wrapS=r.wrapT=Me,r.magFilter=H,r.minFilter=J,r.generateMipmaps=!0,r.needsUpdate=!0,r}var os=new URLSearchParams(location.search).get(`watermirrors`),ss={live:os===`all`?1/0:Number(os??4),final:os===`all`?1/0:Number(os??24)},cs={live:64,final:256},ls=1.3,us=3e3,ds=Number(new URLSearchParams(location.search).get(`blursign`)??1),fs=e=>e>0?.003+.00512*e:0;function ps(e,t=30){let{px:n,size:r,west:i,south:a,east:o,north:s}=Qo(e,t),c=new g(n,r,r);return c.magFilter=c.minFilter=H,c.needsUpdate=!0,{texture:c,west:i,south:a,east:o,north:s}}function ms(e,t,n){let r=(e.water??[]).filter(e=>Array.isArray(e?.rings)&&e.rings[0]?.length>=3);if(!r.length)return null;let i=as(),a=new Map;for(let[e,n]of r.entries()){let r=n.rings[0],i=Math.round(t[e]*10)/10,o=(e,t)=>(e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t),s=o(r,new dt);for(let e of n.rings.slice(1))e.length>=3&&s.holes.push(o(e,new Ce));a.has(i)||a.set(i,{shapes:[],rings:[],ponds:[]});let c=a.get(i);c.shapes.push(s),c.rings.push(n.rings.filter(e=>e.length>=3)),c.ponds.push(rs(c.rings[c.rings.length-1].map(e=>e.map(([e,t])=>[e,t]))))}let o=new x;o.name=`water`;let s=K(n.sunDir.clone()),c=K(new X(n.sunColour.r,n.sunColour.g,n.sunColour.b)),l=new T(862762),u=K(new X(l.r,l.g,l.b)),d={slope:K(0),via:K(1),photoGain:K(hs.gain),photoSkyGain:K(hs.skyGain),photoOffset:K(new X(...hs.offset)),photoDiffuse:K(hs.diffuse),photoScatter:K(hs.scatter),photoDistortion:K(hs.distortion)},p=[],m=[],h=n.skyCube;for(let[e,{shapes:t,rings:r,ponds:l}]of a){let a={level:e,ponds:l,on:K(1),reflectors:[],outSince:0,released:!1};m.push(a);let f=new yt(t,4),g=ps(r),_=new Fe(f,gs(i,s,c,u,d,g,e=>_.add(e),e=>{p.push(e),a.reflectors.push(e);let t=e.updateBefore.bind(e);e.updateBefore=e=>a.on.value>0&&t(e)},h,n.horizon,a.on));_.rotation.x=-Math.PI/2,_.position.y=e,_.receiveShadow=!0,_.name=`water-${e}`,o.add(_)}let g=new f,_=new et,v=new be,y=new Set;return{group:o,u:d,choose:(e,t,n,r,i)=>{e.updateMatrixWorld(),_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g.setFromProjectionMatrix(_);let a=t/(2*Math.tan(Ge.degToRad(e.fov)/2)),o=ts(m,{eye:e.position,focalPx:a,pixels:t*n,inView:(e,t,n,r)=>g.intersectsSphere(v.set(v.center.set(e,t,n),r)),hidden:i}),s=r?ss.live:ss.final,c=s===1/0?new Set(m.map((e,t)=>t)):ns(o,{count:s,minPx:r?cs.live:cs.final,held:r?y:void 0,hold:ls}),l=performance.now();return y.clear(),m.forEach((e,t)=>{let n=c.has(t);if(n?(y.add(t),e.released=!1):e.on.value>0&&(e.outSince=l),e.on.value=+!!n,!n&&r&&!e.released&&l-e.outSince>us){for(let t of e.reflectors)for(let e of t.renderTargets.values())e.setSize(1,1);e.released=!0}}),{levels:m.length,mirrored:c.size,inView:o.filter(e=>e>0).length,pixels:o.map(e=>Math.round(e))}},levels:a.size,update:()=>{s.value.copy(n.sunDir),c.value.set(n.sunColour.r,n.sunColour.g,n.sunColour.b)},setLook:e=>{d.slope.value=Math.sqrt(fs(e.windMs)),d.via.value=+(e.look===`via`);for(let t of p)t.resolutionScale=e.full?1:.5}}}var hs={gain:.85,skyGain:.027,offset:[.014,.033,.003],diffuse:.087,scatter:2.5,distortion:.017};function gs(e,t,n,r,i,a,o,c,l,u,f){let m=new ht,g=G(e),_=n,v=r,y=(e=>{let t=le(Ze(e,103),U(Ze(Pe,17),Ze(Pe,29))),n=Ze(e,107).sub(U(Ze(Pe,-19),Ze(Pe,31))),r=le(Ze(e,U(897,983)),U(Ze(Pe,101),Ze(Pe,97))),i=ot(Ze(e,U(1091,1027)),U(Ze(Pe,109),Ze(Pe,-113)));return g.sample(t).add(g.sample(n)).add(g.sample(r)).add(g.sample(i)).mul(.5).sub(1)})(se.xz.mul(56)),b=w(q(y.x.mul(i.slope.div(.35)),1,y.y.mul(i.slope.div(.35)))),x=tt.sub(se),S=w(x),C=w(R(t.negate(),b)),T=s(0,Ue(S,C)),D=_.mul(h(T,s(V(60),V(2).div(s(i.slope.mul(i.slope),1e-4))))).mul(i.slope.greaterThan(0).select(V(2),V(.6))),O=_.mul(s(Ue(t,b),0)).mul(.5),k=ie(x),A=b.xz.mul(W(i.photoDistortion,V(.001),i.via).add(V(1).div(k))).mul(i.slope.mul(4)),j=U(se.x.sub(a.west).div(a.east-a.west),se.z.negate().sub(a.south).div(a.north-a.south)),M=G(a.texture,j).r.mul(30);return m.colorNode=d(()=>{let e=p({resolutionScale:.5,depth:!0});e.reflector.bounces=!1,c(e.reflector),e.uvNode=e.uvNode.add(A),o(e.target);let n=i.slope.mul(ds*.05).div(s(k.div(400),1)),r=e.getDepthNode(),a=t=>{let a=t?p({reflector:e.reflector}):e,o=t?e.uvNode.add(U(0,n.mul(t))):e.uvNode;t&&(a.uvNode=o);let s=(t?r.sample(o):r).r.greaterThanEqual(.99999),c=I(.8,2,Ue(a.rgb,q(.2126,.7152,.0722)));return{rgb:a.rgb,photo:a.rgb.mul(s.select(i.photoSkyGain,W(i.photoGain,i.photoSkyGain,c)))}},d=[a(0),a(1),a(2),a(3),a(4)],m=[.3,.25,.2,.15,.1],g=e=>d.reduce((t,n,r)=>t?t.add(n[e].mul(m[r])):n[e].mul(m[r]),null),y=R(S.negate(),b).toVar(),x=q(y.x,s(y.y,.002),y.z).normalize(),C=ct(u,x).rgb,w=e=>Ue(e,q(.2126,.7152,.0722)),T=I(.45,.8,w(C).div(s(w(ct(l,x).level(V(1)).rgb),1e-4))),j=C.mul(W(i.photoGain,i.photoSkyGain,T)),N=W(C,g(`rgb`),f),P=s(Ue(S,b),0),F=V(.02),ee=E(h(V(1).sub(P),5),V(1).sub(F)).add(F),te=v.mul(s(0,Ue(b,S))),L=O.mul(W(i.photoDiffuse,V(.3),i.via)).add(te.mul(W(i.photoScatter,V(1),i.via))),ne=q(.16,.2,.25),re=W(j,g(`photo`),f).add(i.photoOffset),ie=W(re,W(N.mul(.78),ne.mul(Ue(N,q(.3,.59,.11)).mul(1.4)),.3),i.via),ae=L.mul(V(1).sub(ee)).add(ie.add(D).mul(ee)).toVar(),oe=V(1).sub(I(0,6,M));ae.assign(ae.mul(W(V(1),V(.72),oe)));let se=q(.42,.35,.25).mul(_.mul(s(t.y,.2)).mul(.35).add(.25));return ae.assign(W(ae,se,V(1).sub(I(.6,2.2,M)).mul(i.via))),ae})(),m}var _s=256,vs=20;function ys(){let e=new Oe(_s,{type:Qe,generateMipmaps:!1,minFilter:H,magFilter:H}),t=new D(.5,6e4,e),n=new X(1/0,0,0),r=[],i=!1,a=(n,r,i)=>{let a=n.getRenderTarget(),o=n.getActiveCubeFace(),s=n.getActiveMipmapLevel();n.setRenderTarget(e,i),n.render(r,t.children[i]),n.setRenderTarget(a,o,s)};return{texture:e.texture,invalidate:()=>{n.set(1/0,0,0)},update:(e,o,s,c,l)=>{if(n.distanceTo(s)>(c?1:vs)&&(n.copy(s),r=[0,1,2,3,4,5]),!r.length)return;t.position.copy(n),t.updateMatrixWorld(),t.coordinateSystem!==e.coordinateSystem&&(t.coordinateSystem=e.coordinateSystem,t.updateCoordinateSystem());let u=c||!i?r.splice(0):r.splice(0,1);l(()=>{for(let t of u)a(e,o,t)}),r.length||(i=!0)}}}var bs={ground:`bare`,weather:`clear`},xs=[`bare`,`snow`],Ss=[`clear`,`overcast`,`rain`,`snow`];function Cs(e){if(!e)return null;let t=e=>e==null||e===``||!Number.isFinite(Number(e))?void 0:Number(e),n=typeof e.dateTime==`string`&&!Number.isNaN(Date.parse(e.dateTime))?e.dateTime:void 0,r=typeof e.utc==`string`&&!Number.isNaN(Date.parse(e.utc))?e.utc:void 0,i=typeof e.timeZone==`string`&&ws(e.timeZone)?e.timeZone:void 0,a=e.sun===`true`?`true`:`daylight`,o=xs.includes(e.ground)?e.ground:`bare`,s=Ss.includes(e.weather)?e.weather:`clear`,c=e.sunPosition,l=t(c?.elevationDegrees),u=t(c?.azimuthDegrees),d=l!==void 0&&u!==void 0?{elevationDegrees:l,azimuthDegrees:u}:void 0,f=t(e.cloudCover),p=t(e.visibilityKm),m=f===void 0?void 0:Math.min(1,Math.max(0,f)),h=p!==void 0&&p>0?p:void 0,g=t(e.windMs),_=g===void 0?void 0:Math.min(20,Math.max(0,g)),v=e.look===`photo`?`photo`:e.look===`via`?`via`:void 0,y=t(e.exposureStops),b=y===void 0?void 0:Math.min(2,Math.max(-1,y));return{dateTime:n,timeZone:i,utc:r,sun:a,latitude:t(e.latitude),longitude:t(e.longitude),sunPosition:d,ground:o,weather:s,cloudCover:m,visibilityKm:h,windMs:_,look:v,exposureStops:b,...e.forestLight?{forestLight:e.forestLight}:{}}}function ws(e){try{return new Intl.DateTimeFormat(`en-US`,{timeZone:e}),!0}catch{return!1}}function Ts(e,t){let n=Date.parse(`${e}Z`),r=e=>{let n=Object.fromEntries(new Intl.DateTimeFormat(`en-US`,{timeZone:t,hourCycle:`h23`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}).formatToParts(new Date(e)).map(e=>[e.type,e.value]));return Date.UTC(+n.year,n.month-1,+n.day,+n.hour,+n.minute,+n.second)-Math.floor(e/1e3)*1e3},i=n-r(n);return i=n-r(i),new Date(i)}function Es(e){return e.utc?new Date(e.utc):e.dateTime?!/(?:Z|[+-]\d{2}(?::?\d{2})?)$/i.test(e.dateTime)&&/T\d/.test(e.dateTime)&&e.timeZone&&!Number.isNaN(Date.parse(`${e.dateTime}Z`))?Ts(e.dateTime,e.timeZone):new Date(e.dateTime):null}function Ds(e){let t=e.get(`env`);if(t)try{return Cs(JSON.parse(t))}catch{return null}let n=[`dateTime`,`utc`,`timeZone`,`sun`,`latitude`,`longitude`,`ground`,`weather`,`cloudCover`,`visibilityKm`,`windMs`,`look`];return n.some(t=>e.has(t))?Cs(Object.fromEntries(n.map(t=>[t,e.get(t)??void 0]))):null}function Os(e,t,n){let r=Math.PI/180,i=(e.getTime()/864e5+2440587.5-2451545)/36525,a=((280.46646+i*(36000.76983+i*3032e-7))%360+360)%360,o=357.52911+i*(35999.05029-1537e-7*i),s=.016708634-i*(42037e-9+1.267e-7*i),c=Math.sin(o*r)*(1.914602-i*(.004817+14e-6*i))+Math.sin(2*o*r)*(.019993-101e-6*i)+Math.sin(3*o*r)*289e-6,l=125.04-1934.136*i,u=a+c-.00569-.00478*Math.sin(l*r),d=23+(26+(21.448-i*(46.815+i*(59e-5-i*.001813)))/60)/60+.00256*Math.cos(l*r),f=Math.asin(Math.sin(d*r)*Math.sin(u*r)),p=Math.tan(d*r/2)**2,m=4/r*(p*Math.sin(2*a*r)-2*s*Math.sin(o*r)+4*s*p*Math.sin(o*r)*Math.cos(2*a*r)-.5*p*p*Math.sin(4*a*r)-1.25*s*s*Math.sin(2*o*r)),h=(((e.getUTCHours()*60+e.getUTCMinutes()+e.getUTCSeconds()/60+m+4*n)%1440+1440)%1440/4-180)*r,g=t*r,_=Math.min(1,Math.max(-1,Math.sin(g)*Math.sin(f)+Math.cos(g)*Math.cos(f)*Math.cos(h)));return{elevation:90-Math.acos(_)/r,azimuth:((Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(g)-Math.tan(f)*Math.cos(g))/r+180)%360+360)%360}}var ks={elevation:50,azimuth:200};function As(e,t){if(e.sunPosition)return{elevation:e.sunPosition.elevationDegrees,azimuth:e.sunPosition.azimuthDegrees};let n=Es(e);if(!n)return ks;let r=e.latitude??t?.lat,i=e.longitude??t?.lng;return r===void 0||i===void 0?ks:Os(n,r,i)}var js=e=>e-Math.floor(e);function Ms(e,t){let n=js(e*.1031),r=js(t*.103),i=js(e*.0973),a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,[js((n+r)*i)*2-1,js((n+i)*r)*2-1]}function Ns(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=e=>e*e*e*(e*(e*6-15)+10),s=o(i),c=o(a),l=(e,t)=>{let[o,s]=Ms(n+e,r+t);return o*(i-e)+s*(a-t)},u=l(0,0),d=l(1,0),f=l(0,1),p=l(1,1);return((u+(d-u)*s)*(1-c)+(f+(p-f)*s)*c)*1.6}function Ps(e,t){let n=0,r=1;for(let i=0;i<4;i++)n+=r*Ns(e,t),r*=.5,e*=2,t*=2;return n}var Fs=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Is={scale:2e-4,density:.4,elevation:.5},Ls=(()=>{let e=6e3,t=[],n=Math.PI*(3-Math.sqrt(5));for(let r=0;r<e;r++){let i=(r+.5)/e,a=Math.sqrt(1-i*i),o=r*n;t.push([Math.cos(o)*a,i,Math.sin(o)*a])}return t})();function Rs(e,t,n=Is){if(!(e[1]>0)||!(t>0))return 0;let r=1+-.9*n.elevation,i=e[0]/(e[1]*r)*n.scale,a=e[2]/(e[1]*r)*n.scale,o=Math.min(1,Math.max(0,Ps(i*1e3,a*1e3)*.7+.5)),s=Ns(i*300,a*300)*.37+.5,c=1-Math.min(1,Math.max(0,t+(s-.5)*.6)),l=Fs(0,.03+.06*n.elevation,e[1]),u=Math.max(0,o-c);return(1-Math.exp(-u*n.density*12))*l}function zs(e,t=Is){if(!(e>0))return 0;let n=0;for(let r of Ls)n+=Rs(r,e,t);return n/Ls.length}var Bs=zs(1),Vs=new Map;function Hs(e){let t=Is.density;if(!(e>0))return{coverage:0,density:t};let n=Math.round(Math.min(1,e)*1e3),r=Vs.get(n);if(r)return r;let i=(t,n,r)=>{for(let i=0;i<18;i++){let i=(n+r)/2;t(i)<e?n=i:r=i}return(n+r)/2},a=e<Bs?{coverage:i(e=>zs(e),0,1),density:t}:{coverage:1,density:i(e=>zs(1,{...Is,density:e}),t,40)};return Vs.set(n,a),a}var Us=e=>3.912/(Math.max(.01,e)*1e3),Ws=18e3,Gs=new URLSearchParams(location.search),Ks=Number(Gs.get(`smap`)??4096),qs=Number(Gs.get(`shalf`)??220),Js=60,Ys={clear:{sky:`clear`,grey:new T(.62,.66,.7),sun:3.2,hemi:1.3,shadows:!0,visibilityKm:50,exposure:.9,rays:!0},overcast:{sky:`grey`,grey:new T(.58,.61,.64),sun:.35,hemi:2.5,shadows:!1,visibilityKm:25,exposure:1,rays:!1},rain:{sky:`grey`,grey:new T(.42,.45,.48),sun:.2,hemi:2.3,shadows:!1,visibilityKm:8,exposure:1.05,rays:!1},snow:{sky:`grey`,grey:new T(.7,.72,.75),sun:.25,hemi:2.6,shadows:!1,visibilityKm:3,exposure:1,rays:!1}},Xs=.18,Zs=1e3,Qs=Number(new URLSearchParams(location.search).get(`viaaerial`)??120),$s=.97;function ec(e,t,n=0){let i=Math.max(Ws,n),a=new St;a.scale.setScalar(i),a.turbidity.value=2.4,a.rayleigh.value=1.6,a.mieCoefficient.value=.003,a.mieDirectionalG.value=.78,a.cloudCoverage.value=.18,a.cloudSpeed.value=0,a.material.fog=!1,a.renderOrder=2;let o=K(new T(.5,.53,.56)),c=K(new T(.62,.65,.68)),l=new ut({side:1,depthWrite:!1,fog:!1});l.colorNode=W(c,o,I(-.05,.6,r.normalize().y));let u=new Fe(new gt(1,32,16),l);u.scale.setScalar(i*.98),u.renderOrder=2,u.frustumCulled=!1,e.add(a,u);let f=new he,p=new St;for(let e of[`turbidity`,`rayleigh`,`mieCoefficient`,`mieDirectionalG`,`cloudCoverage`,`cloudSpeed`])p[e].value=a[e].value;p.scale.setScalar(100);let m=new Fe(u.geometry,l);m.scale.setScalar(98),f.add(p,m);let h=new Oe(64,{type:Qe,generateMipmaps:!0,minFilter:J}),g=new D(1,1e3,h),_=K(Us(50)),b=K(1.2),x=e=>{let t=e.sub(tt),n=ct(h.texture,q(t.x,ie(t.xz).mul(.02).add(.001),t.z).normalize()).level(V(2)).rgb,r=s(Ue(n,q(.2126,.7152,.0722)),1e-4);return n.mul(j(V(1),b.div(r)))},S=K(0),C=e=>V(1).sub(Ne(_.negate().mul(s(ie(e.sub(tt)).sub(S),0))));e.fogNode=bt(x(se),C(se));let w=new y(12375020,4867634,1.3),E=new Z(16773596,3.2);E.castShadow=!0,E.shadow.mapSize.set(Ks,Ks),E.shadow.camera.layers.set(1);for(let e of[w,E])e.layers.enable(2);e.add(w,E,E.target);let O=new X(0,1,0),k=new X(0,1,0),A=K(0),M=K(0),N=K(1),P=Ys.clear,F=!0,ee=K(E.shadow.matrix),te=(e,t=se)=>d(([n])=>{let r=ee.mul(Ve(t,1)).xy,i=s(v(r.x.sub(.5)),v(r.y.sub(.5))).mul(2);return W(W(V(1),n,N),W(V(1),e,N),I(.75,.97,i))}),L=0,ne=0,re=qs,ae=()=>L*2.5+400;function oe(e,t){let n=Math.max(.1,k.y),r=Math.sqrt(1-n*n),i=Math.min(e,e*n+t*r);(e!==L||i!==ne)&&(L=e,ne=i,Object.assign(E.shadow.camera,{left:-L,right:L,top:ne,bottom:-ne,near:1,far:2*ae()}),E.shadow.camera.updateProjectionMatrix())}function ce(e){let n=e.getWorldDirection(new X).setY(0);n.lengthSq()<1e-6&&n.set(0,0,-1),n.normalize();let r=e.position.clone().addScaledVector(n,re*.6);r.y=t(r.x,r.z);let i=0;for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)i=Math.max(i,Math.abs(t(r.x+e*re/2,r.z+n*re/2)-r.y));oe(re,Math.ceil((i+Js)/10)*10);let a=Math.max(.1,k.y),o=Math.max(2*L,2*ne/a)/Ks;E.shadow.normalBias=o,E.shadow.bias=-o*a/(2*ae());let s=2*L/Ks,c=2*ne/Ks,l=new X().crossVectors(new X(0,1,0),k);l.lengthSq()<1e-10&&l.set(1,0,0),l.normalize();let u=new X().crossVectors(k,l),d=Math.round(r.dot(l)/s)*s,f=Math.round(r.dot(u)/c)*c,p=r.dot(k);r.copy(l).multiplyScalar(d).addScaledVector(u,f).addScaledVector(k,p),E.target.position.copy(r),E.position.copy(r).addScaledVector(k,ae()),E.updateMatrixWorld(),E.target.updateMatrixWorld(),E.shadow.updateMatrices(E)}let R=!0,le=.9,ue={cloudCover:Xs,visibilityKm:50,skyCoverage:Xs,skyDensity:.4,dome:!1,haze:!0};function de(e,t){let n=As(e,t),r=e.sun??`daylight`,i=r===`true`;P=Ys[e.weather];let s=Math.PI/180,l=(e,t)=>t.set(Math.sin(n.azimuth*s)*Math.cos(e*s),Math.sin(e*s),-Math.cos(n.azimuth*s)*Math.cos(e*s));l(Math.max(n.elevation,-1),O);let d=i?n.elevation:Math.max(n.elevation,6);l(d,k);let f=i?+(n.elevation>0):1;a.sunPosition.value.copy(O),p.sunPosition.value.copy(O);let h=Ge.smoothstep(n.elevation,-4,10),g=Ge.smoothstep(n.elevation,2,28);E.color.setRGB(1,.5+.45*g,.28+.58*g),E.intensity=P.sun*h*f,w.intensity=P.hemi*(.32+.68*Ge.smoothstep(n.elevation,-8,18)),w.color.setRGB(.74-.2*(1-h),.83-.12*(1-h),.93),F=P.shadows&&h>.15&&f>0,E.shadow.intensity=+!!F,N.value=+!!F,E.shadow.needsUpdate=!0;let v=P.sky===`clear`&&n.elevation<-1.5;if(a.visible=p.visible=P.sky===`clear`&&!v,u.visible=m.visible=!a.visible,v){let e=Ge.smoothstep(n.elevation,-14,-1.5);c.value.setRGB(.1+.22*e,.12+.16*e,.2+.14*e),o.value.setRGB(.03+.05*e,.05+.09*e,.12+.16*e)}else c.value.copy(P.grey).multiplyScalar(.35+.65*h),o.value.copy(P.grey).multiplyScalar((.35+.65*h)*.82);let y=P.sky===`clear`?e.cloudCover:1,x=P.sky===`grey`||y!==void 0&&y>=$s,C=y===void 0?{coverage:Xs,density:.4}:x?{coverage:0,density:.4}:Hs(y);for(let e of[a,p])e.cloudCoverage.value=C.coverage,e.cloudDensity.value=C.density;x&&P.sky===`clear`&&!v&&(a.visible=p.visible=!1,u.visible=m.visible=!0,c.value.copy(Ys.overcast.grey).multiplyScalar(.35+.65*h),o.value.copy(Ys.overcast.grey).multiplyScalar((.35+.65*h)*.82)),b.value=Math.max(.03,(E.intensity*Math.max(0,k.y)+w.intensity)/Math.PI)*(e.look===`photo`?.55:1),S.value=e.look===`photo`?0:8e3;let T=e.visibilityKm??P.visibilityKm,D=T>=1e3?0:Us(T);_.value=e.look===`photo`||!(Qs>0)?D:Math.max(D,Us(Qs)),ue={cloudCover:+(y??zs(Xs)).toFixed(3),visibilityKm:T,skyCoverage:+C.coverage.toFixed(3),skyDensity:+C.density.toFixed(3),dome:x,haze:T<Zs},A.value=+(e.ground===`snow`),le=P.exposure*(1+.9*(1-h))*(e.ground===`snow`?.72:1)*2**(e.exposureStops??0),M.value=+(e.weather===`rain`),R=!0;let j=e=>Math.round(e*10)/10;return{elevation:j(n.elevation),azimuth:j(n.azimuth),drawnElevation:j(d),drawnAzimuth:j(n.azimuth),exposure:+le.toFixed(3),mode:r}}function z(e,t,n=!0){R&&(R=!1,g.update(e,f)),e.toneMappingExposure=le;let r=F&&n;return r&&ce(t),E.shadow.autoUpdate=!1,E.shadow.needsUpdate=r,r}return{skyCube:h.texture,setShadowHalf:e=>{re=e??qs},skyScale:i,sky:a,sun:E,hemi:w,sunDir:O,lightDir:k,extinction:_,fogColour:x,fogFactor:C,fadeShadow:te,snow:A,wet:M,apply:de,frame:z,raysOn:()=>P.rays&&F,skyReport:()=>ue}}var tc=14e3,nc=new X(60,30,60);function rc(){let e=new Float32Array(tc*4*4),t=new Float32Array(tc*4*2),n=new Uint32Array(tc*6);for(let r=0;r<tc;r++){let i=[Math.random(),Math.random(),Math.random(),Math.random()];for(let n=0;n<4;n++)e.set(i,(r*4+n)*4),t.set([n&1?.5:-.5,n&2?.5:-.5],(r*4+n)*2);n.set([r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2],r*6)}let r=new Le;r.setAttribute(`position`,new A(new Float32Array(tc*4*3),3)),r.setAttribute(`seed`,new A(e,4)),r.setAttribute(`corner`,new A(t,2)),r.setIndex(new A(n,1));let i={time:K(0),snow:K(0),share:K(1),eye:K(new X)},a=q(nc.x,nc.y,nc.z),o=Ke(`seed`,`vec4`),s=Ke(`corner`,`vec2`),c=W(V(9),V(1.1),i.snow),l=q(B(i.time.mul(.7).add(o.w.mul(40))).mul(.6),0,B(i.time.mul(.53).add(o.w.mul(23))).mul(.6)).mul(i.snow),u=q(.6,0,.3).mul(V(1).sub(i.snow)),d=o.xyz.mul(a).add(u.sub(q(0,1,0)).mul(c).mul(i.time)).add(l).sub(i.eye).add(a.mul(.5)),f=d.sub(a.mul(d.div(a).floor())).sub(a.mul(.5)),p=i.eye.add(f),m=w(q(tt.x.sub(p.x),0,tt.z.sub(p.z))),h=ze(q(0,1,0),m),g=W(q(.01,.38,0),q(.035,.035,0),i.snow).mul(o.w.mul(.6).add(.7)),_=z(o.w.lessThan(i.share),V(1),V(0)),v=new ut({transparent:!0,depthWrite:!1,fog:!0,side:2});v.positionNode=p.add(h.mul(s.x.mul(g.x)).add(q(0,s.y.mul(g.y),0))).mul(_).add(i.eye.mul(V(1).sub(_))),v.colorNode=W(q(.62,.66,.7),q(.95,.96,1),i.snow),v.opacityNode=W(V(.22),V(.85),i.snow).mul(I(1.5,6,se.sub(tt).length()));let y=new Fe(r,v);return y.frustumCulled=!1,y.layers.set(2),y.visible=!1,y.name=`precipitation`,{mesh:y,set(e){y.visible=e!==null,i.snow.value=+(e===`snow`),i.share.value=e===`snow`?.75:1},update(e,t){i.time.value=e,i.eye.value.copy(t)}}}function ic(e,t,n){if(!(Number.isFinite(t)&&t>0&&Number.isFinite(n)&&n>0))throw Error(`The camera needs a positive viewport.`);let r=e?.aspectRatio??t/n;if(e&&e.kind!==`perspective`||!Number.isFinite(r)||r<=0)throw Error(`Unsupported PGMaps camera projection.`);let i=Math.min(t,n*r),a=i/r;return{width:i,height:a,left:(t-i)/2,top:(n-a)/2,aspect:r}}var ac=[`packed-arrays`,`packed-arrays-v2`,`capture-bearings-v1`,`scene-keys`,`stand-components-v1`,`stand-fields-v1`,`render-options-v1`],oc=new Set([`uint8`,`int16`,`int32`,`float32`]),sc=e=>{let t=e;return!!t&&typeof t==`object`&&typeof t.$packed==`string`&&oc.has(t.$packed)&&ArrayBuffer.isView(t.data)&&typeof t.nullValue==`number`};function cc({data:e,nullValue:t,divisor:n}){let r=Array(e.length);for(let i=0;i<e.length;i++){let a=e[i];r[i]=a===t||Number.isNaN(a)?null:n?a/n:a}return r}var lc=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&!ArrayBuffer.isView(e);function uc(e){if(Array.isArray(e)){let t=0;if(e.length&&lc(e[0]))for(let n of e)t+=uc(n);return t}if(!lc(e))return 0;let t=0;for(let n of Object.keys(e)){let r=e[n];if(sc(r))e[n]=cc(r),t++;else if(r instanceof Float64Array){let i=Array(r.length);for(let e=0;e<r.length;e++){let t=r[e];i[e]=Number.isNaN(t)?null:t}e[n]=i,t++}else t+=uc(r)}return t}var dc=new URLSearchParams(location.search),fc=e=>void Object.assign(globalThis,e);function pc(){let e=document.getElementById(`info`),t=window.parent!==window,n=t||dc.has(`embed`);return dc.has(`embed`)&&e&&(e.hidden=!0),{worker:!1,embedded:t,baseUrl:document.baseURI,post:(e,n=[])=>{t&&window.parent.postMessage(e,{targetOrigin:`*`,transfer:n})},status:t=>{e&&(e.textContent=t)},canvas:()=>void 0,viewport:()=>({width:innerWidth,height:innerHeight,pixelRatio:devicePixelRatio}),onResize:e=>(addEventListener(`resize`,e),()=>removeEventListener(`resize`,e)),place:(e,t)=>{Object.assign(e.style,{position:`absolute`,left:`${t.left}px`,top:`${t.top}px`})},mount:e=>{document.body.appendChild(e),n&&(e.style.pointerEvents=`none`)},unmount:e=>e.remove(),expose:fc}}function mc(){let e,t={width:1,height:1,pixelRatio:1},n=new Set,r=(e,t=[])=>globalThis.postMessage(e,{transfer:t}),i=e=>{let t=e;return!t||!(Number(t.width)>0)||!(Number(t.height)>0)?null:{width:Math.round(Number(t.width)),height:Math.round(Number(t.height)),pixelRatio:Number(t.pixelRatio)>0?Number(t.pixelRatio):1}};return addEventListener(`message`,r=>{let a=r.data;if(a?.type===`pgmaps-worker-init`&&a.canvas instanceof OffscreenCanvas)e=a.canvas,t=i(a.viewport)??t;else if(a?.type===`pgmaps-worker-viewport`){let e=i(a.viewport);if(!e||e.width===t.width&&e.height===t.height&&e.pixelRatio===t.pixelRatio)return;t=e;for(let e of n)e()}}),{worker:!0,embedded:!0,baseUrl:location.href,post:r,status:()=>{},canvas:()=>{if(!e)throw Error(`PGMaps has not handed this worker its canvas (pgmaps-worker-init).`);return e},viewport:()=>t,onResize:e=>(n.add(e),()=>n.delete(e)),place:(e,t)=>r({type:`pgmaps-engine-viewport`,...t}),mount:()=>{},unmount:()=>{},expose:fc}}var hc=typeof document>`u`?mc():pc(),gc={finalStand:3e5,frame:6e4,read:6e4,encode:3e4},_c=4e3,vc=3e3,yc=class extends Error{stage;limitMs;constructor(e,t){super(`The capture's ${e} stage did not finish in ${Math.round(t/1e3)} s.`),this.stage=e,this.limitMs=t}};function bc(e,t,n){let r,i=new Promise((e,i)=>{r=setTimeout(()=>i(new yc(t,n)),n)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}function xc(e,t){return typeof t==`number`&&Number.isFinite(t)&&t>0?e+t:null}function Sc(e,t,n){let r=gc[e];return n===null?r:Math.max(1e3,Math.min(r,n-t-_c))}function Cc(e){if(e.taken<1||e.deadline===null)return!0;let t=(e.now-e.startedAt)/e.taken;return e.now+t<=e.deadline-_c-e.framesAfter*vc}var wc=class{queue=[];wait;max;done=0;constructor(e,t=2){this.wait=e,this.max=t}get size(){return this.queue.length}async add(e){for(this.queue.push(e);this.queue.length>this.max;)await this.oldest()}async drain(){for(;this.queue.length;)await this.oldest()}async oldest(){await this.wait(this.queue.shift()),this.done++}},Tc=`1.0.0+6bec4c2`,Ec=6,Dc=1200,Oc=4e3,kc=()=>({from:K(Dc),to:K(Oc)}),Ac=600,jc=Math.max(.01,Number(new URLSearchParams(location.search).get(`watchdogscale`)??1)||1),Mc=new URLSearchParams(location.search),Nc=`nanite`,Pc=hc.embedded,Fc=(e,t=[])=>hc.post({engine:Nc,...e},t),$=null,Ic=!1,Lc=null,Rc=null,zc=Mc.get(`keeplive`)!==`0`,Bc=null,Vc=null,Hc=null,Uc=nn(Mc),Wc=Ds(Mc)??bs,Gc=Ds(Mc)!==null,Kc=null,qc=null,Jc=null,Yc=new WeakMap,Xc=(e=`build`)=>{let t=performance.now(),n={};return{ms:n,lap:(r,i)=>{let a=performance.now();n[r]=Math.round(((n[r]??0)+a-t)*10)/10,Zc(e,r,n[r],i),t=a}}};function Zc(e,t,n,r){Fc({type:`pgmaps-engine-trace`,phase:e,stage:t,ms:n??null,detail:r??null,at:Date.now()})}var Qc={at:0,unpack:0,packed:0},$c={show:{},build:{},finalStand:{},capture:{}},el=class extends Error{},tl=new WeakMap;function nl(){if(!Bc||Vc!==null)return!1;if(Lc===null||Mc.get(`reuse`)===`0`)return!0;let e=tl.get(Bc);if(e===void 0){try{e=jn(Bc)}catch{e=null}tl.set(Bc,e)}return e!==Lc}async function rl(e,t=null){if(Ic)Bc=e,Vc=t;else{Ic=!0;try{Gc||(Wc=Cs(e.environment)??bs);let n=Xc(`show`);$c.show=n.ms,n.ms.arrivedAt=Qc.at,n.ms.unpack=Qc.unpack,n.ms.packedArrays=Qc.packed;let r=null;try{Mc.get(`reuse`)!==`0`&&(r=t!==null&&e===qc?Jc:jn(e))}catch{}if(n.lap(`hash`),$&&r!==null&&r===Jc&&$.sameAs(e,Wc))await $.again(e),n.ms.reused=1,n.lap(`again`);else if(t!==null){n.ms.reused=0,Fc({type:`pgmaps-engine-scene-needed`,key:t});return}else Rc&&r!==null&&r===Rc.key&&Rc.drawing.sameAs(e,Wc)?($&&await $.teardown(),$=Rc.drawing,Jc=Rc.key,Rc=null,await $.resume(e),n.ms.reused=2,n.lap(`resume`),Zc(`show`,`resumed`)):($&&Jc!==null&&qc?.liveTreeTiles&&zc?(Rc&&await Rc.drawing.teardown(),await $.suspend(),Rc={drawing:$,key:Jc},n.ms.parked=1):$&&await $.teardown(),$=null,Jc=null,Lc=r,$=await dl(e,Wc),Jc=r,n.ms.reused=0,n.lap(`build`));qc=e,$.setRenderOptions(Uc),$.setEnvironment(Wc),Hc&&$.setEye(Hc),Kc=null}catch(e){e instanceof el?($c.show.superseded=1,Zc(`build`,`superseded`,void 0,{after:e.message}),console.info(`pgmaps build superseded after ${e.message}`)):(console.error(e),Kc=e instanceof Error?e.message:String(e),il(e))}finally{Ic=!1,Lc=null;let e=Bc,t=Vc;Bc=null,Vc=null,e&&rl(e,t)}}}function il(e){let t=e instanceof Error?e.message:String(e);hc.status(`failed: ${t}`),hc.expose({pgmaps:{ready:!0,error:t}}),Fc({type:`pgmaps-engine-error`,message:t})}addEventListener(`message`,e=>{let t=performance.now(),n=e.data;if(n?.type===`pgmaps-scene`&&n.scene){let e=uc(n.scene);Qc={at:Math.round(performance.timeOrigin+t),unpack:Math.round((performance.now()-t)*10)/10,packed:e},typeof n.key==`string`&&Yc.set(n.scene,n.key),Hc=null,rl(n.scene)}else if(n?.type===`pgmaps-scene`&&typeof n.key==`string`)!Ic&&$&&qc&&Yc.get(qc)===n.key?(Qc={at:Math.round(performance.timeOrigin+t),unpack:0,packed:0},Hc=null,rl(qc,n.key)):Fc({type:`pgmaps-engine-scene-needed`,key:n.key});else if(n?.type===`pgmaps-tree-tiles`&&$&&!Ic){let t=e.data;try{$.applyTiles(t),Fc({type:`pgmaps-tree-tiles-applied`,generation:t.generation})}catch(e){console.error(`tree tiles`,e),Fc({type:`pgmaps-tree-tiles-applied`,generation:t.generation,error:String(e)})}}else if(n?.type===`pgmaps-camera`&&Array.isArray(n.position))Hc=n,$&&!Ic&&$.setEye(Hc);else if(n?.type===`pgmaps-capture`)cl(n,!0,t).then(e=>Fc(e,e.frames.flatMap(e=>[e.classes.buffer,e.screened.buffer,e.depth.buffer,...e.zones?[e.zones.buffer]:[]])),e=>Fc({type:`pgmaps-engine-capture`,id:typeof n.id==`string`?n.id:null,error:e instanceof Error?e.message:String(e)}));else if(n?.type===`pgmaps-render-options`)Uc=tn(n.options,Uc),$&&!Ic&&$.setRenderOptions(Uc);else if(n?.type===`pgmaps-environment`){let e=Cs(n);if(!e)return;Gc=!0,Wc=e,$&&!Ic&&$.setEnvironment(e)}});async function al(){for(;;){if($&&!Ic&&!Bc)return $;if(!$&&!Ic&&!Bc)throw Error(Kc?`The scene failed to build: ${Kc}`:`No scene package to capture: send one first.`);await new Promise(e=>setTimeout(e,100))}}var ol=Promise.resolve(),sl={id:null,source:!1,done:0,total:0,perFrame:1,sentAt:0,begin(e,t){this.done=0,this.perFrame=Math.max(1,t),this.total=e*this.perFrame,this.sentAt=0},step(){if(!this.id||!this.source||!this.total)return;this.done=Math.min(this.total,this.done+1);let e=performance.now();if(e-this.sentAt<250&&this.done<this.total)return;this.sentAt=e;let t=`frame ${Math.min(this.total/this.perFrame,Math.floor((this.done-1)/this.perFrame)+1)} of ${this.total/this.perFrame}`;Fc({type:`pgmaps-capture-progress`,id:this.id,done:this.done,total:this.total,stage:t})}};function cl(e,t=!1,n=performance.now()){let r=ol.then(async()=>{let r=Ka(e),i=xc(n,r.timeLeftMs);Zc(`capture`,`request`,void 0,{quality:String(r.quality??``),standStems:Number(r.final?.stand?.count??0)}),sl.id=t?r.id:null,sl.source=t;try{return await(await al()).capture(r,i)}catch(e){throw e instanceof yc&&Zc(`capture`,`watchdog`,e.limitMs,{stage:e.stage}),e}finally{sl.id=null,sl.source=!1}});return ol=r.catch(()=>void 0),r}async function ll(){let e=Mc.get(`scene`);if(e)return(await fetch(e)).json();hc.status(`choose a PGMaps scene package (forestry-scene-package.json)`);let t=document.getElementById(`file`);return t.hidden=!1,new Promise(e=>{t.onchange=async()=>{let n=t.files?.[0];if(n)try{let r=JSON.parse(await n.text());t.hidden=!0,e(r)}catch{hc.status(`Could not read that file as JSON. Choose a PGMaps scene package.`),t.value=``}}})}function ul(e,t,n){let r=e=>{let r=Ue(e,q(.2126,.7152,.0722)),i=I(n.from,n.to,ie(se.sub(tt)));return W(e,W(q(r,r,r),e,t.chroma).mul(t.tint),i).mul(It)},i=t=>r(W(t,q(.78,.81,.86).mul(Ue(t,q(.3,.59,.11)).mul(2).add(.55)),e.mul(.2))),a=e=>it(e,0,1).mul(.3).add(.85);return{...We(),tint:e=>_t(e).mul(.24).add(.88),cardValue:(e,t)=>t.w,impostorValue:(e,t)=>t.w,solidColour:e=>e.mul(q(.9,.86,.8)).mul(It),cardColour:(e,t,n,r)=>i(e.mul(n).mul(a(r))),impostorColour:(e,t,n,r)=>i(e.mul(t).mul(n).mul(a(r))),bakeCardColour:e=>e}}async function dl(t,n){if(t?.format!==`pgmaps-forest-scene`||t.version!==1)throw Error(`Not a PGMaps forest scene package (v1).`);let r={...Uc},s=!1,l=null,u=new mn,d=performance.now(),f=Xc();if($c.build=f.ms,Mc.has(`coverTest`)){let e=e=>e&&!e.cover?{...e,cover:qi(e)}:e;t={...t,terrain:e(t.terrain),farTerrain:e(t.farTerrain),skylineTerrain:e(t.skylineTerrain)}}if(Mc.has(`burnTest`)){let e=Number(Mc.get(`burnTest`))||2021,n=t.camera.position[0]+150,r=t=>t&&Mi(t,n,e);t={...t,terrain:r(t.terrain),farTerrain:r(t.farTerrain),skylineTerrain:r(t.skylineTerrain)}}let p=Wi(t);t=p.scene;let m=t.createdAt,{origin:h}=t,_=(e,t)=>vi(Es(e))??vi(t?new Date(t):null),v=e=>_(e,m)??vi(new Date),y=v(n),b=Ai(t,p.rasters,y);t=b.scene,t.liveTreeTiles&&!t.trees.species.includes(`snag`)&&(t={...t,trees:{...t.trees,species:[...t.trees.species,si]},species:{...t.species,[si]:ui}});let x=t.skylineTerrain?Yi(t.skylineTerrain):null;x?.posts&&(t={...t,skylineTerrain:x.grid});let S={posts:zi(p.rasters),stemsRemoved:p.removed,snags:b.snags,snagsFallen:b.fallen,skylineSeaPosts:x?.posts??0,test:Mc.has(`coverTest`)};console.info(`pgmaps cover`,JSON.stringify(S));let C=p.rasters.length?Bi(p.rasters,Fi):null;f.lap(`cover`);let w=(await navigator.gpu?.requestAdapter({powerPreference:`high-performance`}))?.limits,E=new ne({canvas:hc.canvas(),antialias:!1,powerPreference:`high-performance`,...w?{requiredLimits:{maxBufferSize:w.maxBufferSize,maxStorageBufferBindingSize:w.maxStorageBufferBindingSize,maxStorageBuffersPerShaderStage:w.maxStorageBuffersPerShaderStage,maxSampledTexturesPerShaderStage:w.maxSampledTexturesPerShaderStage}}:{}});if(await E.init(),!E.backend.isWebGPUBackend)throw Error(`this example needs WebGPU (compute)`);{let e=E.backend.device;Zc(`gpu`,`device`,void 0,{maxBufferSize:e.limits.maxBufferSize,maxStorageBinding:e.limits.maxStorageBufferBindingSize,maxTexture2D:e.limits.maxTextureDimension2D}),e.lost.then(e=>Zc(`gpu`,`device-lost`,void 0,{reason:String(e.reason),message:String(e.message).slice(0,300)})),e.addEventListener(`uncapturederror`,e=>Zc(`gpu`,`uncaptured-error`,void 0,{message:String(e.error?.message??e).slice(0,300)}))}let D=hc.viewport();E.setPixelRatio(Math.min(D.pixelRatio,1.5)),E.setSize(D.width,D.height,!hc.worker),E.shadowMap.enabled=!0,E.shadowMap.type=1,E.toneMapping=4,hc.mount(E.domElement),f.lap(`device`);let O=[],A=async e=>{if(nl()){for(let e of O.reverse())e();throw await E.dispose(),hc.unmount(E.domElement),new el(e)}},j=new he,{camera:M}=t,N=new Re(M.verticalFovDegrees,D.width/D.height,.3,3e4),P=new X,F=hc.worker?{enabled:!1,target:P,update:()=>N.lookAt(P),dispose:()=>{}}:new Pt(N,E.domElement);F.enabled=!Mc.has(`embed`)&&!hc.worker,O.push(()=>F.dispose());let I=M.projection,te=null,L=new re,ie=new re,oe=()=>{},ce=e=>{if(s){l=e;return}I=e.projection,te=e.viewingGap??null;let t=Ge.degToRad(e.bearingDegrees),n=Ge.degToRad(e.pitchDegrees);N.position.set(e.position[0],e.position[2],-e.position[1]),e.verticalFovDegrees&&(N.fov=e.verticalFovDegrees),N.updateProjectionMatrix(),oe(),F.target.copy(N.position).add(new X(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)).multiplyScalar(100)),F.update()};ce(M);let R=Io(t);f.lap(`terrain`);let{west:le,south:ue,east:de,north:fe}=R.ground.outer,pe=Math.max(...[[le,ue],[le,fe],[de,ue],[de,fe]].map(([e,t])=>Math.hypot(e,t)))*1.02,B=ec(j,R.heightAt,pe);N.far=Math.max(3e4,B.skyScale+Math.hypot(M.position[0],M.position[1])+1e3),N.updateProjectionMatrix(),f.lap(`environment`);let ge=Ro(t,R.bounds,R.farBounds,y);f.lap(`masks`);let ve=na(),ye=Zr(),be=kc();ra(ve,n.look??`via`,y);let xe=To(t),Se=e=>Va(e,M.position[0],M.position[1],R.heightAt(M.position[0],-M.position[1])),Ce=Qt(xe?xe.trees:t.trees,pt),H=Ce;j.add(H.group);let Ee=xe?.extra??[],Oe=t.liveTreeTiles?t.trees.species.flatMap((e,t)=>_o.map(e=>({species:t,ratio:e}))):[],[ke,Ae]=await Promise.all([Yo({masks:ge,snow:B.snow,wet:B.wet,fadeShadow:e=>B.fadeShadow(e),coverGrade:ve,...Mc.get(`groundgrade`)===`0`?{}:{farGrade:{...ye,...be}}}),br({...t,trees:t.liveTreeTiles?Ce.naniteTrees:Se(Ce.naniteTrees)},1,[...Ee,...Oe])]);f.lap(`floorAndStand`),await A(`floorAndStand`),R.mesh.material=ke,R.mesh.renderOrder=1,j.add(R.mesh);let Me=await Zo(t,R.heightAt,B.snow);Me&&j.add(Me);let Ne=$t(t.treated);Ne&&j.add(Ne),f.lap(`debris`);let Pe=ys(),Ie=ms(t,R.waterLevels,{sunDir:B.lightDir,sunColour:B.sun.color,skyCube:B.skyCube,horizon:Pe.texture});f.lap(`water`,{bodies:t.water?.length??0,levels:Ie?.levels??0}),Ie&&j.add(Ie.group);let Le=rc();j.add(Le.mesh),wo(ye,n.look??`via`);let W=ul(B.snow,ye,be),{types:ze}=Ae,{fields:Be,data:Ue,count:We}=t.trees,qe=Be.indexOf(`x`),Je=Be.indexOf(`y`),q=(e,t)=>{let n=-1;for(let r=0;r<We;r++)n=Math.max(n,Math.hypot(Ue[r*Be.length+qe]-e,Ue[r*Be.length+Je]-t));return n>=0?n:null},Xe=V(.4),Ze=e=>({color:B.fogColour(e),factor:B.fogFactor(e)}),$e={},et=async e=>{let t=E.backend,n=async(n,r)=>{let i=Math.max(1,e.renderTarget.width>>r),a=Math.max(1,e.renderTarget.height>>r),o=Math.ceil(i*8/256)*256,s=t.device.createBuffer({size:o*a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),c=t.device.createCommandEncoder();c.copyTextureToBuffer({texture:t.get(n).texture,mipLevel:r},{buffer:s,bytesPerRow:o},{width:i,height:a}),t.device.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=An(new Uint8Array(s.getMappedRange()));return s.unmap(),s.destroy(),l},r=async e=>[await n(e,0),await n(e,1),await n(e,4),await n(e,8)];return{tiles:e.views,scales:An(e.coverage.scales),albedo:await r(e.texture),normals:await r(e.normals)}},tt=async e=>{let t=E.backend,n=async(n,r)=>{let i=Math.max(1,e.albedo.width>>r),a=Math.max(1,e.albedo.height>>r),o=Math.ceil(i*4/256)*256,s=t.device.createBuffer({size:o*a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),c=t.device.createCommandEncoder();c.copyTextureToBuffer({texture:t.get(n).texture,mipLevel:r},{buffer:s,bytesPerRow:o},{width:i,height:a}),t.device.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=An(new Uint8Array(s.getMappedRange()));return s.unmap(),s.destroy(),l},r=async e=>[await n(e,0),await n(e,1),await n(e,4),await n(e,8)];return{albedo:await r(e.albedo.texture),normals:await r(e.normals.texture),meanAlbedo:An(e.meanAlbedo.map(e=>e??[-1,-1,-1]))}},nt=(e,t)=>un(E,[e.renderTarget,e.normalsTarget],t),rt=async(e,n,{lap:r,ms:i})=>{let a=e===Ae&&t.liveTreeTiles?{...e.instances,capacity:go}:e.instances,o=new on(E,e.types,a,e.textures,W);o.u.maxDist.value=n,o.u.tau.value=Number(Mc.get(`tau`)??2),o.group.traverse(e=>{e instanceof Fe&&!e.castShadow&&(e.material.receivedShadowNode=k(B.fadeShadow(Xe)))}),o.group.add(o.sw.buildResolveMesh({fadeShadow:e=>B.fadeShadow(Xe,e),fog:Ze}));let s=De(e.types.length);fn(s.renderTarget,s.normalsTarget);let l=o.buildImpostorMesh(s,e.types.map(()=>({side:[1,1,1],top:[1,1,1]})));return l.receiveShadow=!0,l.material.receivedShadowNode=k(B.fadeShadow(Xe)),o.group.add(l,o.splats.build(s,{fadeShadow:e=>B.fadeShadow(Xe,e),shadow:e=>B.fadeShadow(Xe,e),fog:Ze}),o.buildImpostorShadowMesh(s)),r(`naniteRenderer`,{types:e.types.length,atlasW:s.renderTarget.width,atlasH:s.renderTarget.height,samples:s.renderTarget.samples??0}),nt(s,()=>je(E,s,e.types,{bark:e.textures.bark,leaf:e.textures.leaf,barkLayers:e.barkLayers,leafLayers:e.leafLayers,leafAlpha:c(e.textures.leaf,Ke(`uv`,`vec2`))},W,o.u.impostorPx.value)),r(`impostorBake`),await E.backend.device.queue.onSubmittedWorkDone(),r(`impostorBakeGpu`),await me(E,s,Ye),r(`impostorCoverage`),s.coverage.ms&&(i.coverageReadback=Math.round(s.coverage.ms.readback),i.coverageWork=Math.round(s.coverage.ms.work)),Mc.has(`atlasdigest`)&&($e[e===Ae?`live`:`final`]=await et(s)),i.bakeBytesFreed=pn(E,[s.renderTarget,s.normalsTarget]),o.impostorsBaked(s,e.types.map(()=>[1,1])),o.splats.enabled.value=1,{nanite:o,atlas:s}},it=await rt(Ae,Math.max(9e3,(q(M.position[0],M.position[1])??0)+1500),f);await A(`impostorCoverage`);let at=it.nanite,ot=it.atlas,J=at;j.add(J.group);let Y=null,ct=new Map,lt=t.liveTreeTiles?.generation,dt=!1,ft=!1,mt=null,ht=()=>E.domElement.getContext(`webgpu`),gt=0,_t=new He(1,1,{type:Qe,samples:1,depthBuffer:!0});_t.depthTexture=new ee(1,1,ae),J.setDepthSource(_t.depthTexture,1);let vt=new jt(E,_t.depthTexture,B.sunDir,{enabled:Mc.get(`rays`)!==`0`}),yt=new Dt(E,_t,1,{enabled:Mc.get(`taa`)!==`0`,extra:vt.at}),bt=new i(E,Ve(yt.displayNode,1)),Z=new a,xt=0,St=0,Ct=()=>{if(s||ft)return;let e=hc.viewport(),t=ic(I,e.width,e.height);Math.min(e.pixelRatio,1.5)*r.resolutionScale!==E.getPixelRatio()&&(E.setPixelRatio(Math.min(e.pixelRatio,1.5)*r.resolutionScale),xt=0),N.aspect=t.aspect,N.updateProjectionMatrix(),(xt!==t.width||St!==t.height)&&(E.setSize(t.width,t.height,!hc.worker),E.getDrawingBufferSize(Z),_t.setSize(Z.x,Z.y),xt=t.width,St=t.height),hc.place(E.domElement,t)},wt=()=>{J.frustumCulling=r.frustumCulling,H.culling(r.frustumCulling);for(let e of[Ne,Y?.group])e?.traverse(e=>{e instanceof Fe&&(e.frustumCulled=r.frustumCulling)})},Tt=e=>{s||(r={...e},wt(),Ct())};oe=Ct;let kt=hc.onResize(Ct);O.push(kt),Ct();let At=null,Nt=!1,It=n,Lt=e=>{let n=Ft(It.forestLight),r=Ht(e.forestLight);JSON.stringify(n)!==JSON.stringify(r)&&(yt.reset=!0),It=e;let i=At=B.apply(e,t.origin);wo(ye,e.look??`via`),ra(ve,e.look??`via`,v(e)),Le.set(e.weather===`rain`||e.weather===`snow`?e.weather:null),Ie?.update(),Pe.invalidate(),Ie?.setLook({windMs:e.windMs??0,look:e.look??`via`,full:Nt});let a=B.skyReport();Q.environment={...e,...a,sunElevation:+i.elevation.toFixed(2),sunAzimuth:+i.azimuth.toFixed(2)}},Rt=new X,zt=0,Bt=0,Vt=!1,Ut=!1,Wt=0,Gt=performance.now(),Kt=!1,qt=null,Jt=0,Yt=performance.now(),Q={frames:0,nanite:J,camera:N,controls:F,scene:j,ready:!1,residual:Ae.residual,buildMs:0,environment:null,cover:S,timing:$c,atlasDigests:$e,debug:{envr:B,rays:vt,taa:yt,terrain:R,reliefSteps:Ot,water:Ie?.u??null,grade:ye,gradeSpan:be,noShadows:!1,noRays:!1}};hc.expose({pgmaps:Q}),Lt(n),wt();let Xt=performance.now(),Zt,en={at:-1/0,position:new X(1/0,0,0),quaternion:new Te,fov:0,height:0},nn=(e,t,n)=>is(R.heightAt,N.position,e,t,n),an=()=>{if(!Ie)return;let e=performance.now(),t=en,n=N.position.distanceTo(t.position)>1||N.quaternion.angleTo(t.quaternion)>.02||N.fov!==t.fov||Z.y!==t.height;if(!s&&!n&&e-t.at<500)return;t.at=e,t.position.copy(N.position),t.quaternion.copy(N.quaternion),t.fov=N.fov,t.height=Z.y;let r=Ie.choose(N,Z.y,Z.x,!s,nn);Q.water={levels:r.levels,mirrored:r.mirrored,inView:r.inView,largest:[...r.pixels].sort((e,t)=>t-e).slice(0,16)}},sn=e=>{let t=[J.group,H.group,Ne,Me,Le.mesh,Ie?.group].filter(e=>!!e&&e.visible);for(let e of t)e.visible=!1;try{e()}finally{for(let e of t)e.visible=!0}},cn=(e,n)=>{N.updateMatrixWorld(),n&&Ie&&(an(),Pe.update(E,j,N.position,s,sn)),W.viewer.copy(N.position);let i=s?null:te;if(L.set(N.position.x,N.position.z,0,0),i){let e=Ge.degToRad(i.bearingDegrees);ie.set(Math.sin(e),-Math.cos(e),i.lengthMeters,Math.cos(Ge.degToRad(i.halfAngleDegrees)))}else ie.set(0,0,0,1);J.u.viewingEye.value.copy(L),J.u.viewingWedge.value.copy(ie),H.viewingGap(L,ie),Y?.u.gapEye.value.copy(L),Y?.u.wedge.value.copy(ie),Y&&t.liveTreeTiles&&(Y.u.canopySkylight.value=.85*B.hemi.intensity),Et.value.copy(N.position),Le.update(e,N.position);let a=Q.debug,c=B.frame(E,N,n&&!a.noShadows);vt.enabled=n&&Mc.get(`rays`)!==`0`&&B.raysOn()&&!a.noRays,n?yt.jitter(N,Z.x,Z.y):(N.updateProjectionMatrix(),pt.value.set(0,0)),o.value=0;let l=N.position.y-R.heightAt(N.position.x,N.position.z);J.sw.idle=J.splats.idle=l<(J.sw.idle?2e3:1400);let u=Y?.update(N,Z.y,rn(r,Z.y,Zt));H.transition(u,N.position),J.frustumCulling=r.frustumCulling,J.update(N,Z,e,c?B.sun.shadow.camera:null),E.setRenderTarget(_t),N.layers.set(0),E.render(j,N),J.occlusion(N,Z.x,Z.y),J.rasterize(N,Z.x,Z.y);let d=E.autoClear;E.autoClear=!1,B.sun.shadow.needsUpdate=!1,N.layers.set(2),E.render(j,N),N.layers.set(0),E.autoClear=d},ln=e=>{if(Q.queue=u.stats(),Ut||Vt)return;Ut=!0,E.setAnimationLoop(null);let t=`GPU completion failed: ${e instanceof Error?e.message:String(e)}`;Kc=t,Q.error=t,Q.lastError=t,Q.queue=u.stats(),hc.status(t),Fc({type:`pgmaps-engine-error`,message:t})},dn=()=>{if(Ut||Vt||ft)return;let e=performance.now();if(F.update(),!u.allow(e,r.maxFps,r.maxInFlight))return;Q.frames++,Jt=Jt?Jt*.9+1e3/Math.max(1,e-Yt)*.1:60,Yt=e;let n=(e-Xt)/1e3;cn(n,!0),vt.render(N,Z.x,Z.y),yt.resolve(N,Rt),E.setRenderTarget(null),bt.render(),u.submitted(gn.queue.onSubmittedWorkDone(),e,()=>performance.now(),ln),Q.renderOptions={...r},Q.queue=u.stats(),Q.rendererInfo={memory:{...E.info.memory},render:{...E.info.render}},Q.frames===1?(f.lap(`firstFrame`),Q.buildMs=Math.round(performance.now()-d),Fc({type:`pgmaps-engine-ready`,generation:lt})):Kt&&Fc({type:`pgmaps-engine-ready`,generation:lt}),Kt=!1,n-zt>.5&&!qt&&(zt=n,qt=J.readStats().then(e=>{if(qt=null,e&&!Vt&&(hc.status(`${t.trees.count.toLocaleString()} stems, ${ze.length} tree types (${Ae.residual.lines.length-ze.length} species)\ndrawn: ${e.instances.toLocaleString()} as clusters, ${e.impostors.toLocaleString()} impostors, ${(e.splats??0).toLocaleString()} splats\ncrown width off by ${(Ae.residual.mean*100).toFixed(1)}% mean, ${(Ae.residual.p90*100).toFixed(1)}% p90`),Q.ready=Q.frames>10,n-Bt>=1)){Bt=n;let i=performance.now(),a=(u.completed-Wt)*1e3/Math.max(1,i-Gt);Wt=u.completed,Gt=i,Fc({type:`pgmaps-engine-stats`,completedFps:Math.round(a),drawn:e.instances+e.impostors+H.count,fps:Math.round(Jt),clusters:e.instances,impostors:e.impostors,splats:e.splats??0,stems:t.liveTreeTiles?gt:t.trees.count,treeTiles:{count:ct.size,instances:gt},crownErrorMean:+Ae.residual.mean.toFixed(4),crownErrorP90:+Ae.residual.p90.toFixed(4),sun:At,environment:B.skyReport(),forestLight:Ft(It.forestLight),renderOptions:r,queue:u.stats(),rendererInfo:Q.rendererInfo,representation:{components:H.count,componentChunks:H.chunks,componentDraws:H.draws,componentChunkMeters:H.chunkMeters,binnedTrees:Ce.naniteTrees.count,topology:`instanced branch crowns / binned ez-tree`}})}},()=>qt=null))},hn=Math.max(1,Number(Mc.get(`captureFrames`)??24)),gn=E.backend.device,_n=E.backend,vn=new He(1,1,{depthBuffer:!1}),xn=e=>new X(e[0]/255,e[1]/255,e[2]/255),Sn=K(new X),Cn=e=>U(se.x.sub(e.west).div(e.east-e.west),se.z.add(e.north).div(e.north-e.south)),wn=e=>e.x.greaterThanEqual(0).and(e.x.lessThanEqual(1)).and(e.y.greaterThanEqual(0)).and(e.y.lessThanEqual(1)),Tn=Cn(R.bounds),En=R.farBounds,Dn=En?Cn(En):null,On=R.skylineBounds,kn=On?Cn(On):null,jn=()=>{let e=()=>new g(new Uint8Array(4),1,1),t=G(e(),Tn),n=Dn?G(e(),Dn):null,r=kn?G(e(),kn):null,i=K(new X),a=new ut({fog:!1}),o=r&&kn?z(wn(kn),r.rgb,i):i;a.colorNode=z(wn(Tn),t.rgb,n&&Dn?z(wn(Dn),n.rgb,o):o);let s=[],c=[{bounds:R.bounds},...n&&En?[{bounds:En,maxSide:4096,minTexel:2}]:[],...r&&On?[{bounds:On,maxSide:4096,minTexel:10}]:[]],l=null;return{material:a,set:(e,a)=>{let o=Xa(c,e,a);if(l?.key===o)return l.set;l=null;for(let e of s)e.dispose();s=[];let u=e=>{let t=new g(e.data,e.width,e.height);return t.magFilter=t.minFilter=_e,t.generateMipmaps=!1,t.needsUpdate=!0,s.push(t),t},d=c.map(t=>Ya(t.bounds,e,a,t.maxSide,t.minTexel));return t.value=u(d[0]),i.value.copy(xn(e)),n&&En&&(n.value=u(d[1])),r&&On&&(r.value=u(d[d.length-1])),l={key:o,set:{cut:d[d.length-1].cut,rasters:d}},l.set},colour:a.colorNode,rest:i}},Mn=jn(),Nn=jn();if(f.lap(`frameSetup`),xe)try{Y=await Eo({renderer:E,scene:t,plan:xe,terrain:R,types:ze,atlas:ot,extraTypes:t.liveTreeTiles?new Map([...Ae.extraTypes].map(([e,[t]])=>[e,[t]])):Ae.extraTypes,snow:B.snow,grade:ye,receivedShadow:()=>k(B.fadeShadow(Xe)),drape:{colour:Mn.colour,rest:Mn.rest,vegetation:at.u.classColour},cover:ge.cover,viewYear:ve.viewYear}),j.add(Y.group),Y.setLook(It.look??`via`),wt(),Q.farForest=Y.stats,Mc.has(`atlasdigest`)&&($e.patches=await tt(Y.patchAtlas))}catch(e){console.error(`far forest`,e),Q.farForestError=e instanceof Error?e.message:String(e)}f.lap(`farForest`),await A(`farForest`);let Pn=new ut({fog:!1,side:2});Pn.colorNode=Sn;let Fn=Ie?Ie.group.children.filter(e=>e instanceof Fe):[],In=new Float32Array(Ce.naniteTrees.count?Ae.instances.a.length/2:0);for(let e=0;e<In.length/2;e++)In[e*2]=Ae.instances.a[e*4],In[e*2+1]=-Ae.instances.a[e*4+2];let Ln=(t.water??[]).filter(e=>e?.rings?.[0]?.length>=3).map(e=>{let t=e.rings[0].map(e=>e[0]),n=e.rings[0].map(e=>e[1]);return{rings:e.rings,box:[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}}),Rn=(e,t)=>Ln.some(({rings:[n,...r],box:i})=>e>=i[0]&&t>=i[1]&&e<=i[2]&&t<=i[3]&&Lo(e,t,n)&&!r.some(n=>Lo(e,t,n))),zn=new Map(t.trees.species.map((e,t)=>{let n=Ae.extraTypes.get(t)??[],r=[...new Set([...Ee,...Oe].filter(e=>e.species===t).map(e=>yn(e.ratio)))];return[e,n.map((e,t)=>({type:e,ratio:bn(r[t])}))]})),Bn=e=>{if(lt!==e.generation||Vt||s||ft)return;let n=dt?new Map:new Map(ct);dt=!1;for(let t of e.remove)n.delete(t);let r=[...n.values()].reduce((e,t)=>e+t.a.length/4,0);for(let i of e.add){let a=[...e.fields],o={fields:a,species:[...e.species],count:i.data.length/a.length,data:Array.from(i.data)},s=ki(C?Ui(o,C).table:o,p.rasters,y,e=>t.species?.[e]?.crownRatio).table,c=vo({x:i.x,y:i.y},s,zn,(e,t)=>R.heightAt(e,-t),Rn);c.a.length===0||r+c.a.length/4>1e5||(n.set(mo(i.x,i.y),c),r+=c.a.length/4)}let i=new Float32Array(r*4),a=new Float32Array(i.length),o=0;for(let e of n.values())i.set(e.a,o),a.set(e.b,o),o+=e.a.length;at.setActiveInstances(i,a),Y?.u.detail?.set(n.values()),ct=n,gt=r},Vn=Be.indexOf(`height`),Hn=null;if(Vn>=0)for(let e=0;e<We;e++)Hn=Math.max(Hn??0,Ue[e*Be.length+Vn]);let Un=t=>{let n=t===`zones`,r=e=>e===R.mesh||(e===J.group||e===H.group||e===Y?.group)&&t===`screened`||e===Ie?.group&&!n,i=j.children.filter(t=>t.visible&&!(t instanceof e)&&!r(t)),a={debug:J.u.debug.value,extinction:B.extinction.value,sun:B.sun.intensity,hemi:B.hemi.intensity,terrain:R.mesh.material,water:Fn.map(e=>e.material),clear:E.getClearColor(new T),alpha:E.getClearAlpha()};for(let e of i)e.visible=!1;H.flat(!0),J.u.debug.value=7,Y&&(Y.u.flat.value=1),B.extinction.value=0,B.sun.intensity=B.hemi.intensity=0,R.mesh.material=n?Nn.material:Mn.material;for(let e of Fn)e.material=Pn;return E.setClearColor(0,0),()=>{for(let e of i)e.visible=!0;H.flat(!1),J.u.debug.value=a.debug,Y&&(Y.u.flat.value=0),B.extinction.value=a.extinction,B.sun.intensity=a.sun,B.hemi.intensity=a.hemi,R.mesh.material=a.terrain,Fn.forEach((e,t)=>e.material=a.water[t]),E.setClearColor(a.clear,a.alpha)}},Wn=null,Gn=(e,t)=>(t!==`frame`&&Zc(`capture`,`wait ${t}`),bc(e,t,Sc(t,performance.now(),Wn)*jc)),Kn=()=>Gn(gn.queue.onSubmittedWorkDone(),`frame`),qn=(e,t,n)=>{let r=new OffscreenCanvas(t,n);return r.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),r.convertToBlob({type:`image/png`})},Jn=180/Math.PI,Yn=async(e,t)=>{let n=E.readRenderTargetPixelsAsync(_t,0,0,e,t),r=_n.copyTextureToBuffer(_t.depthTexture,0,0,e,t,0);return{halfs:await Gn(n,`read`),raw:await Gn(r,`read`)}},Xn=async(e,t,n,r=hn,i=0,o=0)=>{let s=Ja(e,t);N.position.set(...s.position),N.up.set(...s.up),N.lookAt(...s.target),N.fov=s.fov,N.aspect=s.aspect,N.updateProjectionMatrix(),N.updateMatrixWorld();let{width:c,height:l}=t;Z.set(c,l),_t.setSize(c,l),vn.setSize(c,l),yt.size=new a(c,l),yt.reset=!0;let u=performance.now(),d=0,f=0,p=u,m=new wc(e=>Gn(e,`frame`).then(()=>sl.step()));for(let e=0;e<i+r&&(e===i&&(p=performance.now()),e===i&&i&&(yt.reset=!0),!(e>i&&!Cc({taken:f,startedAt:p,now:performance.now(),deadline:Wn,framesAfter:o})));e++)d=(performance.now()-Xt)/1e3,cn(d,!0),vt.render(N,c,l),yt.resolve(N,Rt),e>=i&&f++,await m.add(gn.queue.onSubmittedWorkDone());await m.drain(),E.setRenderTarget(vn),bt.render(),E.setRenderTarget(null);let h=await Gn(E.readRenderTargetPixelsAsync(vn,0,0,c,l),`read`),g=performance.now(),_=async(e,t)=>{let n=Un(e);try{for(let e=0;e<t;e++)cn(d,!1),await Kn();return await Yn(c,l)}finally{n()}},v=await _(`screened`,2),y=performance.now(),b=await _(`ground`,1),x=n?await _(`zones`,1):null,S=performance.now(),C=$a(v.raw,c,l,N.near,N.far,Za(c,4,4)),w=eo(v.halfs,c,l,C,Za(c,8,2)),T=e=>eo(e.halfs,c,l,$a(e.raw,c,l,N.near,N.far,Za(c,4,4)),Za(c,8,2)),D=T(b),O=x?T(x):void 0,k=ro(h,c,l,4,Za(c,4,1),new Uint8ClampedArray(c*l*4)),A=await Gn(qn(k,c,l),`encode`),j=N.getWorldDirection(new X);return{frame:{width:c,height:l,image:A,classes:D,screened:w,depth:C,...O?{zones:O}:{},camera:{position:[N.position.x,-N.position.z,N.position.y],bearingDegrees:(Math.atan2(j.x,-j.z)*Jn+360)%360,pitchDegrees:Math.asin(Math.max(-1,Math.min(1,j.y)))*Jn,horizontalFovDegrees:2*Math.atan(Math.tan(N.fov/Jn/2)*N.aspect)*Jn,verticalFovDegrees:N.fov,near:N.near,far:N.far}},samples:f,timing:{imageMs:Math.round(g-u),screenedMs:Math.round(y-g),bareMs:Math.round(S-y),readMs:Math.round(performance.now()-S)}}},Zn=null,Qn=e=>e.traverse(e=>{e instanceof Fe&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e.dispose()))}),$n=(e,t)=>An({fields:e.fields,species:e.species,count:e.count,radiusMeters:e.radiusMeters,bearings:e.bearings,eye:t,data:e.data}),er=async(e,n)=>{Zc(`final-stand`,`begin`,void 0,{standStems:e.count,packageStems:(xe?xe.trees:t.trees).count,radiusM:Math.round(e.radiusMeters)});let r=performance.now(),i=$n(e,n);if(Zc(`final-stand`,`key`,Math.round(performance.now()-r)),$c.capture.standKey=Math.round((performance.now()-r)*10)/10,Zn?.key===i)return Zn;Zn&&(Qn(Zn.nanite.group),Qn(Zn.components.group),Zn.atlas.renderTarget.dispose(),Zn.atlas.normalsTarget.dispose()),Zn=null;let a=Xc(`final-stand`);$c.finalStand=a.ms;let o=za(xe?xe.trees:t.trees,e,n,(e,t,n)=>e===`z`?R.heightAt(t,-n):e===`tone`?.5:NaN);a.lap(`merge`,{stems:o.count,standStems:e.count,radiusM:Math.round(e.radiusMeters)});let s=C?Ui(o,C):{table:o,removed:0};a.lap(`thin`);let c=ki(s.table,p.rasters,y,e=>t.species?.[e]?.crownRatio).table;a.lap(`snags`),Q.finalCoverRemoved=s.removed,Zc(`final-stand`,`components-begin`,void 0,{merged:c.count});let l=Qt({fields:c.fields,species:c.species,count:c.count,data:Array.from(c.data),ids:c.ids?Array.from(c.ids):void 0},pt),u=await br({...t,trees:Se(l.naniteTrees)},1);a.lap(`buildStand`,{components:l.count,naniteStems:l.naniteTrees.count,types:u.types.length});let{nanite:d,atlas:f}=await rt(u,Math.max(9e3,e.radiusMeters+1500,at.u.maxDist.value),a);d.setDepthSource(_t.depthTexture,1);let m=new Float32Array(l.naniteTrees.count?u.instances.a.length/2:0);for(let e=0;e<m.length/2;e++)m[e*2]=u.instances.a[e*4],m[e*2+1]=-u.instances.a[e*4+2];return Zn={key:i,nanite:d,atlas:f,components:l,stems:c.count,stemXY:m},a.lap(`finish`),Zn},tr=e=>{e!==J&&(j.remove(J.group,H.group),H=e===at?Ce:Zn.components,j.add(H.group),H.culling(r.frustumCulling),J=e,j.add(J.group),Q.nanite=J)},nr=yt.u,rr=null,ir=(e,t)=>{let n=ar(e,t),r=rr=n.then(()=>void 0,()=>void 0).then(()=>{rr===r&&(rr=null)});return n},ar=async(e,n)=>{for(Wn=n;!Vt&&!Ut&&Q.frames<3;)await new Promise(e=>setTimeout(e,50));if(Vt)throw Error(`The scene was replaced before the capture.`);if(Ut)throw Error(Kc??`The GPU backend failed.`);E.setAnimationLoop(null),s=!0,await u.drain(),await qt?.catch(()=>void 0);let i={...r},a={position:N.position.clone(),quaternion:N.quaternion.clone(),up:N.up.clone(),fov:N.fov,aspect:N.aspect,size:Z.clone(),taaSize:yt.size,prepass:at.leafPrepass.mode,impMin:we.value,impExact:st.value,maxWeight:nr.maxWeight.value};r=tn(e.renderOptions,r);let o={...r};wt();try{let n=e.final,r=Xc(`capture`);$c.capture=r.ms,sl.begin(e.frames.length,n?Ec+n.samples:hn);let i=performance.now(),a=null;if(n){if(Zt=n.canopyCutoffPx,n.stand){let t=await Gn(er(n.stand,[e.position[0],e.position[1]]),`finalStand`);tr(t.nanite),Y?.hide({eye:[e.position[0],e.position[1]],radius:n.stand.radiusMeters,bearings:n.stand.bearings})}B.setShadowHalf(Ac),Nt=!0,Lt(It)}r.lap(`finalStand`);let s={position:N.position.clone(),quaternion:N.quaternion.clone(),up:N.up.clone(),fov:N.fov,aspect:N.aspect,size:Z.clone(),taaSize:yt.size,prepass:J.leafPrepass.mode,impMin:we.value,impExact:st.value,maxWeight:nr.maxWeight.value},{cut:c,rasters:l}=Mn.set(e.classes.terrain,e.classes.layers),u=e.zones?Nn.set(e.zones.terrain,e.zones.layers).cut:[];r.lap(`classRasters`);let d=performance.now(),f=lo({stems:J===at?In:Zn.stemXY,rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:Rn});J.setInstanceClasses(f.rgb);let p=lo({stems:H.xy,rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:Rn});H.setClasses(p.rgb);for(let[e,t]of Object.entries(p.counts))f.counts[e]=(f.counts[e]??0)+t;Y?.setClasses({rasters:l,terrain:e.classes.terrain,vegetation:e.classes.vegetation,layers:e.classes.layers,onWater:Rn}),Q.lastStemClasses={counts:f.counts,ms:Math.round(performance.now()-d)},Sn.value.copy(xn(e.classes.water)),J.u.classColour.value.copy(xn(e.classes.vegetation)),r.lap(`stemClasses`);let g=[],_=[],v=1/0,y={drawn:0,invented:0,filled:0,far:0,beyondTrees:0},[b,x]=e.position,S=q(b,x),C={components:H.count,binnedTrees:H.naniteTrees.count,topology:`instanced branch crowns / binned ez-tree`};try{J.leafPrepass.mode=!1,st.value=1,we.value=.01,n&&(nr.maxWeight.value=Math.max(1,n.samples-1));for(let[t,r]of e.frames.entries()){let i=e.frames.length-1-t,{frame:a,timing:o,samples:s}=n?await Xn(e.position,r,!!e.zones,n.samples,Ec,i):await Xn(e.position,r,!!e.zones,hn,0,i);v=Math.min(v,s),g.push(a),_.push(o),io(e.position,r,a.depth,4,(e,t)=>{y.drawn++;let n=R.ground.sourceAt(e,t);n===`invented`?y.invented++:n===`filled`?y.filled++:n===`farTerrain`&&y.far++,(S===null||Math.hypot(e-b,t-x)>S)&&y.beyondTrees++})}}finally{N.position.copy(s.position),N.quaternion.copy(s.quaternion),N.up.copy(s.up),N.fov=s.fov,N.aspect=s.aspect,N.updateProjectionMatrix(),N.updateMatrixWorld(),Z.copy(s.size),_t.setSize(Z.x,Z.y),yt.size=s.taaSize,yt.reset=!0,J.leafPrepass.mode=s.prepass,st.value=s.impExact,we.value=s.impMin,J.setInstanceClasses(null),H.setClasses(null),Y?.setClasses(null),nr.maxWeight.value=s.maxWeight,n&&(a={samples:Math.min(n.samples,v),stems:J===at?Ce.naniteTrees.count+H.count:Zn.stems,canopyCutoffMeters:Y?Math.round(Y.cutoff()):null,millis:Math.round(performance.now()-i)},tr(at),Y?.hide(null),B.setShadowHalf(null),Zt=void 0,Nt=!1,Lt(It)),r.lap(`frames`)}let w=R.ground.outer,{missing:T,missingDetail:E}=so({seen:y,realGroundMeters:Math.max(0,Math.min(b-w.west,w.east-b,x-w.south,w.north-x)),farTerrain:!!R.farBounds,skylineTerrain:!!R.skylineBounds,treeReachMeters:S,stems:We,cut:c,zonesCut:u});return{type:`pgmaps-engine-capture`,engine:Nc,id:e.id,version:Tc,frames:g,scene:{createdAt:m??null,origin:h??null},environment:{...It,...B.skyReport(),sun:At},dissolve:{requestedPixels:n?.canopyCutoffPx??o.dissolvePixels,mode:o.dissolveMode,referenceHeight:o.dissolveReferenceHeight,cutoffMeters:Y?.cutoff()??null,patchRadiusMeters:So,eyeOffsetMeters:Math.hypot(b-t.camera.position[0],x-t.camera.position[1]),guardMeters:90},renderOptions:o,canopyCutoffMeters:a?.canopyCutoffMeters??Y?.cutoff()??null,representation:C,maxTreeHeightMeters:Hn,missing:T,missingDetail:E,stemClasses:f.counts,timings:_,final:a}}finally{if(N.position.copy(a.position),N.quaternion.copy(a.quaternion),N.up.copy(a.up),N.fov=a.fov,N.aspect=a.aspect,N.updateProjectionMatrix(),N.updateMatrixWorld(),Z.copy(a.size),_t.setSize(Z.x,Z.y),yt.size=a.taaSize,yt.reset=!0,we.value=a.impMin,st.value=a.impExact,nr.maxWeight.value=a.maxWeight,at.leafPrepass.mode=a.prepass,J.setInstanceClasses(null),H.setClasses(null),H.flat(!1),Y?.setClasses(null),Y&&(Y.u.flat.value=0),Zt=void 0,tr(at),Y?.hide(null),B.setShadowHalf(null),Nt=!1,r=i,s=!1,Tt(Uc),Lt(It),l){let e=l;l=null,ce(e)}!Vt&&!Ut&&E.setAnimationLoop(dn)}};if(Q.capture=e=>cl(e),Q.syntheticStand=(e,n=700)=>{let r=Math.min(...e.frames.map(e=>e.bearingDegrees-e.horizontalFovDegrees/2-2)),i=Math.max(...e.frames.map(e=>e.bearingDegrees+e.horizontalFovDegrees/2+2));return Ba(t.trees,[e.position[0],e.position[1]],Number(Mc.get(`standRadius`)??6500),[r,i],n)},Mc.get(`precompile`)===`1`){let e=new Mt(E,j,N,_t,null);e.add(j);let t=e.addComputes(()=>{J.update(N,Z,0,B.sun.shadow.camera),J.rasterize(N,Z.x,Z.y)});await e.done(),E.setRenderTarget(null),f.lap(`precompile`,{renders:e.times.length-t,computes:t}),await A(`precompile`)}return E.setAnimationLoop(dn),{setEye:ce,applyTiles:Bn,setEnvironment:Lt,setRenderOptions:Tt,capture:ir,sameAs:(e,t)=>{let r=_(t,e.createdAt);return!Ut&&r!==null&&r===y&&(t.look??`via`)===(n.look??`via`)},again:async e=>{await rr,m=e.createdAt,e.liveTreeTiles?.generation!==lt&&(lt=e.liveTreeTiles?.generation,dt=!0),ce(e.camera),yt.reset=!0,Q.reused=(typeof Q.reused==`number`?Q.reused:0)+1,Kt=!0},suspend:async()=>{await rr,ft=!0,E.setAnimationLoop(null),await u.drain(),await qt?.catch(()=>void 0),mt=ht()?.getConfiguration()??null,hc.unmount(E.domElement)},resume:async e=>{ft=!1,hc.mount(E.domElement),mt&&ht()?.configure(mt),xt=0,Ct(),hc.expose({pgmaps:Q}),m=e.createdAt,e.liveTreeTiles?.generation!==lt&&(lt=e.liveTreeTiles?.generation,dt=!0),ce(e.camera),yt.reset=!0,Q.resumed=(typeof Q.resumed==`number`?Q.resumed:0)+1,Kt=!0,Ut||E.setAnimationLoop(dn)},teardown:async()=>{Vt=!0,E.setAnimationLoop(null),await qt?.catch(()=>void 0),kt(),F.dispose(),await E.dispose(),hc.unmount(E.domElement)}}}async function fl(e){let t=async(e,t,n)=>{let r=new OffscreenCanvas(t,n);return r.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),URL.createObjectURL(await r.convertToBlob({type:`image/png`}))};return Promise.all(e.frames.map(async e=>{let{width:n,height:r,depth:i,classes:a}=e,o=new Uint8ClampedArray(n*r*4),s=0;for(let e of i)s=Math.max(s,e);for(let e=0;e<n*r;e++){let t=i[e]>0?255-230*Math.log(1+i[e])/Math.log(1+s):0;o.set([t,t,t,255],e*4)}let c=await createImageBitmap(e.image),l=new OffscreenCanvas(n,r).getContext(`2d`);l.drawImage(c,0,0);let u=l.getImageData(0,0,n,r),d=e=>a[e*4]<<16|a[e*4+1]<<8|a[e*4+2]|(a[e*4+3]?1<<24:0);for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=e*n+t;(t+1<n&&d(i)!==d(i+1)||e+1<r&&d(i)!==d(i+n))&&u.data.set([255,0,255,255],i*4)}return{image:URL.createObjectURL(e.image),classes:await t(new Uint8ClampedArray(a),n,r),depth:await t(o,n,r),overlay:await t(u.data,n,r)}}))}async function pl(){for(;!($&&qc&&globalThis.pgmaps?.ready);)await new Promise(e=>setTimeout(e,250));let e=qc.camera,t=e.bearingDegrees*Math.PI/180,n=Number(Mc.get(`captureAhead`)??150),r=e.position[0]+Math.sin(t)*n,i=e.position[1]+Math.cos(t)*n,a=[[r-100,i-100],[r+100,i-100],[r+100,i+100],[r-100,i+100]],o={type:`pgmaps-capture`,id:`capture-test-${Date.now().toString(36)}`,position:e.position,frames:[{bearingDegrees:e.bearingDegrees,pitchDegrees:e.pitchDegrees,horizontalFovDegrees:60,verticalFovDegrees:2*Math.atan(540/960*Math.tan(60*Math.PI/360))*180/Math.PI,width:960,height:540}],classes:{terrain:[96,96,96],layers:[{id:`test-square`,rgb:[0,90,255],polygons:[[a]]}],vegetation:[255,255,255],water:[255,128,0]}};try{let e=await cl(o),t=await fl(e);Object.assign(globalThis.pgmaps,{lastCaptureRequest:o,lastCapture:e,captureUrls:t}),console.info(`captureTest`,e.timings,t)}catch(e){console.error(e),Object.assign(globalThis.pgmaps,{lastCaptureError:e instanceof Error?e.message:String(e)})}}Mc.has(`captureTest`)&&pl(),hc.expose({pgmapsCaptureUrls:fl}),Mc.has(`scene`)||!Pc?ll().then(rl,il):(hc.status(`waiting for a scene from the parent page`),Fc({type:`pgmaps-engine-hello`,accepts:[...ac,`viewing-gap-v1`,`live-tree-tiles-v1`,`capture-time-left-v1`,`forest-light-v1`]}));