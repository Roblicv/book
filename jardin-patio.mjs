// First exterior court. Kept in its own group so future rooms can extend it.
export function buildExteriorCourtyard({T,scene,wood,dark,foliage,rockmat,random,roof,floorMaterial,assets}) {
 const court=new T.Group();court.name='patio-exterior';court.position.set(-6.4,0,-13.7);scene.add(court);
 const material=color=>new T.MeshStandardMaterial({color,roughness:1});
 function box(w,h,d,x,y,z,m,parent=court){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;}
 const plasterCanvas=document.createElement('canvas');plasterCanvas.width=plasterCanvas.height=256;
 const ctx=plasterCanvas.getContext('2d');ctx.fillStyle='#aaa28d';ctx.fillRect(0,0,256,256);
 for(let i=0;i<16000;i++){ctx.fillStyle=random()>.5?'#e8dfc51b':'#584e3b12';ctx.fillRect(random()*256,random()*256,1,1+random()*2);}
 const plasterMap=new T.CanvasTexture(plasterCanvas);plasterMap.colorSpace=T.SRGBColorSpace;
 const wall=new T.MeshStandardMaterial({map:plasterMap,roughness:1,bumpMap:plasterMap,bumpScale:.028});
 box(6.8,.15,6,0,-.17,0,material('#b0aca0'));
 box(6.9,3.25,.24,0,1.505,-3,wall);box(6.9,.12,.28,0,.17,-3,assets.stone);
 for(const x of [-3.4,3.4]){box(.2,3.25,6,x,1.505,0,wall);box(.24,.12,6,x,.17,0,assets.stone);}
 roof(7.35,1.25,3.12,-3,court);
 for(const x of [-3.4,3.4]){const edge=new T.Group();edge.position.set(x,0,0);edge.rotation.y=Math.PI/2;court.add(edge);roof(6.3,1.05,3.12,0,edge);}
 // A continuous four-sided veranda with matching mitered corner joints.
 for(const z of [-2.575,2.575])box(6.8,.18,.85,0,.02,z,floorMaterial);
 for(const x of [-2.975,2.975])box(.85,.18,4.3,x,.02,0,floorMaterial);
 const corners=[
  [[-3.4,-3],[3.4,-3],[2.55,-2.15],[-2.55,-2.15]],
  [[3.4,-3],[3.4,3],[2.55,2.15],[2.55,-2.15]],
  [[3.4,3],[-3.4,3],[-2.55,2.15],[2.55,2.15]],
  [[-3.4,3],[-3.4,-3],[-2.55,-2.15],[-2.55,2.15]]
 ];
 corners.forEach((points,side)=>{
  const vertices=[],uv=[];for(const i of [0,2,1,0,3,2]){const [x,z]=points[i];vertices.push(x,.115,z);uv.push(side%2?(z+3)/6:(x+3.4)/6.8,side%2?(3.4-Math.abs(x))/.85:(3-Math.abs(z))/.85);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();const deck=new T.Mesh(geo,floorMaterial);deck.receiveShadow=true;court.add(deck);
 });
 for(const x of [-2.98,2.98])for(const z of [-2.7,2.4])box(.11,2.8,.11,x,1.42,z,wood);
 // Fine pale gravel with visible individual pebbles, shared in one draw call.
 const gravel=new T.InstancedMesh(new T.SphereGeometry(1,10,7),material('#c6c3b5'),1500),dummy=new T.Object3D();
 const tint=new T.Color();
 for(let i=0;i<1500;i++){
  const x=-2.46+random()*4.92,z=-2.06+random()*4.12,r=.028+random()*.036;
  dummy.position.set(x,-.063,z);dummy.scale.set(r,.018+random()*.019,r*.8);dummy.rotation.set(random(),random()*6,random());dummy.updateMatrix();gravel.setMatrixAt(i,dummy.matrix);
  tint.setHSL(.11,.05,.54+random()*.23);gravel.setColorAt(i,tint);
 }
 gravel.instanceMatrix.needsUpdate=true;gravel.instanceColor.needsUpdate=true;gravel.receiveShadow=true;court.add(gravel);
 for(const [x,z,size,turn] of [[-.95,1.25,.58,.4],[.35,1.65,.43,2],[1.0,.5,.68,1.2]]){
  const geo=new T.SphereGeometry(1,48,32),pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),f=1+.12*Math.sin(x*5+y*7+z*4);pos.setXYZ(i,x*f,y*f,z*f);}geo.computeVertexNormals();
  const stone=new T.Mesh(geo,assets.stone);stone.scale.set(size*1.2,size*.75,size*.85);stone.position.set(x,size*.37-.04,z);stone.rotation.set(.1,turn,.13);stone.castShadow=stone.receiveShadow=true;court.add(stone);assets.mossOnStone(stone);
 }
 // Every branch starts on the actual parent curve, including the exposed roots.
 const tree=new T.Group();tree.position.set(.15,-.08,-.35);court.add(tree);
 const trunk=assets.curveBranch([[0,-.06,0],[.18,.5,0],[-.08,1,.06],[.14,1.65,0],[.5,2.8,.08]],.11,tree);
 const pads=[[-.7,1.05,.1,.48],[.65,1.45,.05,.52],[-.6,1.85,-.12,.45],[.35,2.25,.1,.48],[.7,2.57,.03,.35]];
 for(const [x,y,z] of pads){const origin=assets.pointAtHeight(trunk,y-.42);assets.curveBranch([origin,[origin[0]*.5+x*.5,y-.13,z*.6],[x,y,z]],.04,tree);}
 assets.scatterFoliage(tree,pads.map(([x,y,z,r])=>[x,y,z,r,.14,r*.66]),{pine:true,count:190,card:.19,color:'#859459'});
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5,root=assets.pointAtHeight(trunk,.16);assets.curveBranch([root,[Math.cos(a)*.2,.04,Math.sin(a)*.15],[Math.cos(a)*.43,-.025,Math.sin(a)*.35]],.055,tree);}
 const tall=new T.Group();tall.position.set(-1.6,-.08,-1.7);court.add(tall);
 const tallTrunk=assets.curveBranch([[0,-.06,0],[-.12,1.3,0],[.08,2.7,.1],[.45,4.4,0]],.09,tall),tallPads=[];
 for(let i=0;i<6;i++){
  const y=2.65+i*.3,x=Math.sin(i*2.3)*.75,z=Math.cos(i*2.3)*.4,origin=assets.pointAtHeight(tallTrunk,y-.5);
  assets.curveBranch([origin,[x*.6,y-.1,z],[x,y,z]],.028,tall);tallPads.push([x,y,z,.52,.1,.32]);
 }
 assets.scatterFoliage(tall,tallPads,{pine:true,count:125,card:.2,color:'#74885a'});
 for(let i=0;i<4;i++){const a=i*Math.PI/2,origin=assets.pointAtHeight(tallTrunk,.15);assets.curveBranch([origin,[Math.cos(a)*.15,.025,Math.sin(a)*.15],[Math.cos(a)*.34,-.025,Math.sin(a)*.3]],.04,tall);}
 // Moss grows in irregular lobes on the gravel, hugging roots and stone edges.
 for(const [x,z,rx,rz,phase] of [[.1,-.3,.65,.46,0],[-1.6,-1.6,.55,.35,1],[-.75,.85,.46,.18,2],[1.35,.14,.25,.35,3],[-1.9,-.8,.32,.55,4]])assets.moss(court,x,-.042,z,rx,rz,phase);
 // Low planting follows the wall and never covers the stones.
 const fernMaterial=new T.MeshStandardMaterial({color:'#53654b',roughness:1,side:T.DoubleSide});
 for(const [x,z,r] of [[-2.7,-2.4,.5],[-1,-2.6,.4],[1.65,-2.55,.5],[2.1,-.8,.3],[-2.7,.4,.3]]){
  for(let i=0;i<9;i++){
   const a=i*Math.PI*2/9,leaf=new T.Mesh(new T.PlaneGeometry(.07,r*1.7),fernMaterial);
   leaf.position.set(x+Math.sin(a)*r*.3,.12+r*.3,z+Math.cos(a)*r*.3);leaf.rotation.set(-.5,a,Math.sin(a)*.7);leaf.castShadow=true;court.add(leaf);
  }
 }
 return court;
}
