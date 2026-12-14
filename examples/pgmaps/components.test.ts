import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three/webgpu';
import { componentStems, selectStems } from './components.ts';
import { buildComponents, buildTreated } from './component-mesh.ts';
import { isAggregate } from './far-forest.ts';
const fields=['x','y','z','species','height','crownWidth','tone','crownBase','dbhCm','expansion','form','source'];
const species=['pine','spruce','fir','douglasFir','aspen','birch','hemlock','blackSpruce','cottonwood'];
test('rich stems preserve broad measured crowns, ground crown base, DBH, forms and aligned ids',()=>{
  const t={fields,species,count:3,ids:['legacy','measured','shrub'],data:[0,1,100,0,20,3,.5,-1,0,1,0,0, 2,3,100,8,10,15,.5,0,40,1,0,2, 4,5,100,4,2,4,.5,-1,0,1,2,0]};
  const result=componentStems(t);
  assert.deepEqual(result.keep,[0]);assert.equal(result.components[0].width,15);assert.equal(result.components[0].crownBase,0);assert.equal(result.components[0].dbhMeters,.4);
  assert.equal(result.components[1].form,2);assert.equal(result.components[1].crownBase,0);
  assert.equal(isAggregate(t,1),false);assert.deepEqual(selectStems(t,result.keep).ids,['legacy']);
  const drawing=buildComponents(t);assert.equal(drawing.count,2);
  const crown=drawing.group.children.find(o=>o instanceof THREE.InstancedMesh && o.geometry.name.startsWith('forest-crown-')) as THREE.InstancedMesh;
  const m=new THREE.Matrix4();crown.getMatrixAt(0,m);const p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();m.decompose(p,q,s);
  assert.deepEqual(p.toArray(),[2,100,-3]);assert.ok(s.distanceTo(new THREE.Vector3(15,10,15))<1e-5);
  drawing.setClasses(new Uint8Array([255,128,0,0,255,0]));drawing.flat(true);drawing.transition(500);drawing.flat(false);drawing.setClasses(null);
});
test('class colours reach the instances only while the flat class pass is on',()=>{
  const t={fields,species,count:1,data:[0,0,100,0,10,4,.5,0,20,1,1,0]};
  const drawing=buildComponents(t);
  const crown=drawing.group.children.find(o=>o instanceof THREE.InstancedMesh && o.geometry.name.startsWith('forest-crown-')) as THREE.InstancedMesh;
  const colourOf=()=>{const c=new THREE.Color();crown.getColorAt(0,c);return c.toArray();};
  const lit=colourOf();
  drawing.setClasses(new Uint8Array([255,255,255]));
  assert.deepEqual(colourOf(),lit,'the picture keeps the tree colour while the classes wait for the flat pass');
  drawing.flat(true);assert.deepEqual(colourOf(),[1,1,1]);
  drawing.flat(false);assert.deepEqual(colourOf(),lit,'back to the tree colour after the class pass');
  drawing.flat(true);assert.deepEqual(colourOf(),[1,1,1],'the classes stay set for the next flat pass');
  drawing.setClasses(null);assert.deepEqual(colourOf(),lit);
});
test('a single hectare at the origin shares one set of crown and trunk draws',()=>{
  const data:number[]=[];
  for(const x of [-50,50])for(const y of [-50,50])data.push(x,y,0,0,18,4,.5,.4,26,1,0,2);
  const drawing=buildComponents({fields,species,count:4,data});
  assert.equal(drawing.chunks,1);assert.equal(drawing.draws,2);
});
test('large mixed stands have bounded spatial draw batches and conservative bounds',()=>{
  const data:number[]=[];const count=12000;
  for(let i=0;i<count;i++)data.push((i%120)*75,Math.floor(i/120)*75,100,i%9,10+i%20,3+i%12,.5,i%2?0:.5,20+i%30,1,i%3,2);
  const drawing=buildComponents({fields,species,count,data});
  assert.equal(drawing.count,count);assert.ok(drawing.chunks<=24);assert.ok(drawing.draws<=96);
  for(const child of drawing.group.children){assert.ok(child instanceof THREE.InstancedMesh);assert.ok(child.boundingSphere && Number.isFinite(child.boundingSphere.radius));}
});
test('prescribed treated stems retain geometry and lying heading in instanced batches',()=>{
  const group=buildTreated({fields:['x','y','z','kind','length','diameter','heading'],kinds:['stump','felled','log','snag'],count:4,data:[0,0,10,0,1,.4,0, 5,0,10,1,12,.3,90, 10,0,10,2,8,.2,0, 15,0,10,3,15,.3,0]});
  assert.ok(group);const mesh=group.children[0] as THREE.InstancedMesh;assert.equal(mesh.count,10);
  const matrix=new THREE.Matrix4();mesh.getMatrixAt(8,matrix);const axis=new THREE.Vector3(0,1,0).transformDirection(matrix);assert.ok(axis.z<-.99);
});

test('a normal-only table is retained without a second packed data allocation',()=>{
  const table={fields,species,count:1,data:[0,0,100,0,20,3,.5,-1,0,1,0,0]};
  assert.equal(buildComponents(table).naniteTrees,table);
});

import { branchCrown } from './crown.ts';
import { applyForestLight, canopyGain, groundGain, floorMix, cutRGB } from './forest-light.ts';
test('branch profiles preserve the specified crown base, height and radial bounds',()=>{
  for(const family of ['open','spire','draped','shrub','broad','sapling'] as const) for(const small of [false,true]){
    const a=branchCrown(family,small), b=branchCrown(family,small);
    assert.deepEqual(a.attributes.position.array,b.attributes.position.array);
    const p=a.getAttribute('position');
    let r=0;
    for(let i=0;i<p.count;i++)r=Math.max(r,Math.hypot(p.getX(i),p.getZ(i)));
    assert.ok(Math.abs(r-.5)<1e-6);
    a.computeBoundingBox();
    assert.equal(a.boundingBox?.min.y,0);assert.equal(a.boundingBox?.max.y,1);
    assert.ok(p.count/3<=(small?180:936));
  }
});
test('surface gains apply separately and reset to the ordinary material',()=>{
  applyForestLight({canopyEV:1,groundEV:-1,floor:{litter:0,moss:0,cut:0xff0000}});
  assert.deepEqual([canopyGain.value,groundGain.value,floorMix.value],[2,.5,1]);
  assert.deepEqual(cutRGB.value.toArray(),[1,0,0]);
  applyForestLight(undefined);
  assert.deepEqual([canopyGain.value,groundGain.value,floorMix.value],[1,1,0]);
});
