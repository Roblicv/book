import {PHOTOS} from './recuerdos.mjs';
const bootStarted=performance.now();
const $ = id => document.getElementById(id);
const FRAME_COUNT = PHOTOS.length;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function fallback(error) {
  console.warn('Jardín 3D no disponible', error);
  $('loading').hidden = true;
  $('fallback').hidden = false;
  $('flat').replaceChildren();
  for(const item of PHOTOS){const card=document.createElement('figure');card.className='photo-fallback';const img=document.createElement('img');img.src=item.file;img.alt=item.alt;img.loading='lazy';img.decoding='async';const caption=document.createElement('figcaption');const jp=document.createElement('span');jp.lang='ja';jp.textContent=item.ja;const es=document.createElement('small');es.textContent=item.es;caption.append(jp,es);card.append(img,caption);$('flat').append(card);}

}
try {
const [T,{gardenTime},{buildExteriorCourtyard},{createNaturalAssets},{buildEntrance,addPendantLanterns,addGalleryLanterns,addGroundLights},{buildOuterForest},{buildFlowers},{buildZenSand},{createPhotoLoader}]=await Promise.all([
 import('./vendor/three.module.js'),import('./jardin-tiempo.mjs'),import('./jardin-patio.mjs'),import('./jardin-materiales.mjs'),import('./jardin-entrada.mjs'),import('./jardin-bosque.mjs'),import('./jardin-flores.mjs'),import('./jardin-arena.mjs'),import('./jardin-fotos.mjs')]);
await new Promise(requestAnimationFrame);
const assets=createNaturalAssets(T);
const renderer = new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});
renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<600?1.5:1.75));renderer.setSize(innerWidth,innerHeight);
let needsRender=true;
renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=T.PCFShadowMap;
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
$('garden').append(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color('#adcddd');scene.fog=new T.Fog('#d8e4df',32,80);
// A sky dome gives the open courtyard a blue zenith and a warm horizon.
const sky=new T.Mesh(new T.SphereGeometry(85,32,16),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 uniforms:{zenith:{value:new T.Color('#76b4d9')},horizon:{value:new T.Color('#dfe8dc')},dawnGlow:{value:0}},
 vertexShader:`varying vec3 direction; void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
 fragmentShader:`uniform vec3 zenith;uniform vec3 horizon;uniform float dawnGlow;varying vec3 direction;void main(){vec3 d=normalize(direction);float h=max(d.y,0.0);vec3 color=mix(horizon,zenith,pow(h,.5));float haze=exp(-pow((h-.13)*10.0,2.0))*.05;color+=haze*.3;float east=pow(max(dot(d,normalize(vec3(-1.,.12,0.))),0.),5.);color+=vec3(.34,.17,.055)*east*dawnGlow;gl_FragColor=vec4(color,1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
}));scene.add(sky);
const camera=new T.PerspectiveCamera(75,innerWidth/innerHeight,.1,110);
const ambient=new T.HemisphereLight('#fff4d7','#7d8068',2.4);scene.add(ambient);
const lanternMaterials=[],lanternLights=[];
const artSpot=new T.SpotLight('#ffe6cf',0,5,.95,.7,2);scene.add(artSpot,artSpot.target);let nightAmount=0;
const sun=new T.DirectionalLight('#ffe0ad',3.3);sun.position.set(-9,15,6);sun.castShadow=true;const shadowSize=innerWidth>1100?4096:2048;sun.shadow.mapSize.set(shadowSize,shadowSize);Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,far:60});sun.shadow.bias=-.00015;sun.shadow.normalBias=.025;sun.shadow.radius=3;scene.add(sun);
const mat=(color,roughness=1)=>new T.MeshStandardMaterial({color,roughness});
const wood=mat('#ad8961'), dark=mat('#6a573f'), plaster=mat('#e6dcc7'), paper=mat('#f9f4e8'), rockmat=assets.stone;
const skirting=mat('#847867');skirting.bumpMap=assets.stone.map;skirting.bumpScale=.007;
function box(w,h,d,x,y,z,m,parent=scene){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
const woodlandGround=mat('#abb69b');box(180,.2,180,0,-.36,0,woodlandGround);
let seed=19;const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
const clusters=[[-3,-1.7],[3,2]];
buildZenSand({T,scene,clusters});
// Four mitered floor faces meet edge-to-edge, with no crossed seam meshes.
const planks=document.createElement('canvas');planks.width=1024;planks.height=512;
const pc=planks.getContext('2d');pc.fillStyle='#b18b60';pc.fillRect(0,0,1024,512);
for(let row=0;row<8;row++){
 pc.fillStyle=row%2?'#b58e63':'#ac855b';pc.fillRect(0,row*64,1024,64);
 pc.fillStyle='#776044';pc.fillRect(0,row*64,1024,2);
 for(let i=0;i<38;i++){pc.strokeStyle=`rgba(91,63,34,${.03+random()*.055})`;pc.beginPath();const y=row*64+random()*60;pc.moveTo(0,y);pc.bezierCurveTo(300,y+3,700,y-3,1024,y+1);pc.stroke();}
 for(let x=(row%3)*110;x<1024;x+=350){pc.fillStyle='#816341';pc.fillRect(x,row*64,1,64);}
}
const plankMap=new T.CanvasTexture(planks);plankMap.colorSpace=T.SRGBColorSpace;plankMap.anisotropy=8;
const floorMaterial=new T.MeshStandardMaterial({map:plankMap,bumpMap:plankMap,bumpScale:.018,roughness:.78});
wood.map=plankMap;wood.bumpMap=plankMap;wood.bumpScale=.012;wood.roughness=.8;wood.needsUpdate=true;
dark.bumpMap=plankMap;dark.bumpScale=.012;dark.roughness=.85;
plaster.bumpMap=assets.stone.map;plaster.bumpScale=.012;plaster.roughness=1;
for(let side=0;side<4;side++){
 const section=new T.Group();section.rotation.y=side*Math.PI/2;scene.add(section);
 // Top: a trapezoid, mitered at 45 degrees on both ends.
 const points=[[-10.2,-10.2],[10.2,-10.2],[8,-8],[-8,-8]],vertices=[],uv=[];
 for(const i of [0,2,1,0,3,2]){const [x,z]=points[i];vertices.push(x,.126,z);uv.push((x+10.2)/20.4,(z+10.2)/2.2);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
 const surface=new T.Mesh(geo,floorMaterial);surface.receiveShadow=true;section.add(surface);
 box(16,.24,2.2,0,-.001,-9.1,wood,section);
 // Solid fascia remains below the mitered top; no surface patches at the corners.
 box(16,.16,.08,0,.015,-8.03,skirting,section);
}
function wallSection(a,b,side){box(b-a,3.8,.18,(a+b)/2,1.9,side*10.25,plaster);}
// A four-metre sliding opening replaces the northwest frame; southeast stays closed.
for(const [a,b] of [[-10.4,-9.8],[-5.8,-2.8],[2.8,10.4]])wallSection(a,b,-1);
box(4,.3,.18,-7.8,3.65,-10.25,plaster);
for(const [a,b] of [[-10.4,5.8],[9.8,10.4]])wallSection(a,b,1);
box(4,.3,.18,7.8,3.65,10.25,plaster);
for(const [side,a,b] of [[-1,-10.2,-9.8],[-1,-5.8,10.2],[1,-10.2,5.8],[1,9.8,10.2]])box(b-a,.18,.08,(a+b)/2,.22,side*10.13,skirting);
for(const side of [-1,1])box(.08,.18,20.4,side*10.13,.22,0,skirting);
for(const x of [-10.25,10.25])box(.18,3.8,20.8,x,1.9,0,plaster);
for(const n of [-8,-2.7,2.7,8])for(const side of [-1,1]){box(.17,3.4,.17,n,1.8,side*8,wood);box(.17,3.4,.17,side*8,1.8,n,wood);}
for(const z of [-9.2,9.2]){box(21,.18,2.9,0,3.6,z,dark);box(21,.13,.18,0,3.35,z+Math.sign(z)*.85,wood);}
for(const x of [-9.2,9.2])box(2.9,.18,16,x,3.6,0,dark);
// Irregular low-poly stones: unequal heights and asymmetric groups.
for(const [cx,cz] of clusters){for(let i=0;i<3;i++){const geo=new T.SphereGeometry(1,48,32);const pos=geo.attributes.position;for(let j=0;j<pos.count;j++){const f=.92+.08*Math.sin(pos.getX(j)*7+pos.getY(j)*5+pos.getZ(j)*3);pos.setXYZ(j,pos.getX(j)*f,pos.getY(j)*f,pos.getZ(j)*f);}geo.computeVertexNormals();const stone=new T.Mesh(geo,rockmat);const scale=i===0?1:.5+i*.07;stone.scale.set(scale*.9,scale*(i===0?1.35:.85),scale*.8);stone.position.set(cx+i*.7-.5,scale*.6,cz+(i%2)*.8);stone.rotation.set(.1,i*1.7,.13);stone.castShadow=stone.receiveShadow=true;scene.add(stone);assets.mossOnStone(stone);}
}
// Two discreet warm ground lights per central rock arrangement.
addGroundLights({T,scene,lanternMaterials,lanternLights,positions:clusters.flatMap(([x,z])=>[
 {x:x-1.55,z:z+.6,power:.5},{x:x+1.6,z:z-.6,power:.5}
])});
// Four tall sculpted pines, with branching trunks and layered canopies.
const foliage=[mat('#526747'),mat('#647854'),mat('#788660')];
const mapleLeaves=[mat('#a24d39'),mat('#bf6b43'),mat('#c48c50')];
function branch(a,b,r,parent){const start=new T.Vector3(...a),end=new T.Vector3(...b),v=end.clone().sub(start);const m=new T.Mesh(new T.CylinderGeometry(r*.65,r,v.length(),20),assets.bark);m.position.copy(start.add(end).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());m.castShadow=true;parent.add(m);}
for(const [x,z,height] of [[-6.5,-6.3,8.2],[6.5,-6.3,9],[-6.6,6.1,7.8],[6.6,6.1,8.6]]){
 const tree=new T.Group();tree.position.set(x,0,z);scene.add(tree);
 branch([0,0,0],[.35,height*.90,0],.22,tree);
 const maple=x*z<0,pads=[];
 for(let layer=0;layer<5;layer++){
  const y=height*(maple?.64+layer*.055:.48+layer*.105), radius=maple?1.6+Math.sin(layer*1.5)*.4:1.7-layer*.22;
  for(let k=0;k<3;k++) {const angle=k*Math.PI*2/3+layer*1.7,dx=Math.cos(angle)*radius,dz=Math.sin(angle)*radius;
   branch([.2,y-.45,0],[dx,y,dz],.065,tree);
   pads.push([dx,y,dz,radius*.86,maple?.45:.18,radius*.72]);
  }
 }
 pads.push([.25,height*.73,0,1.0,.8,.95],[.3,height*.86,0,.75,.5,.7]);
 assets.scatterFoliage(tree,pads,{pine:!maple,count:maple?240:190,card:maple?.53:.52,dense:true,color:maple?'#e7aa66':'#69854f'});
 for(let k=0;k<4;k++){const a=k*Math.PI/2;assets.curveBranch([[0,.18,0],[Math.cos(a)*.2,.035,Math.sin(a)*.2],[Math.cos(a)*.38,-.025,Math.sin(a)*.38]],.06,tree);}
}
// Asymmetric root planting, with disjoint footprints and different bloom counts.
const flowerPositions=[],flowerColors=['#e6b6bc','#eee5cf','#b78994'];
let gardenIndex=0;
for(const [x,z] of [[-6.5,-6.3],[6.5,-6.3],[-6.6,6.1],[6.6,6.1]]){
 const count=5+gardenIndex%2,offset=gardenIndex*.8;
 for(let i=0;i<count;i++){
  const a=offset+i*Math.PI*2/count,radius=.22+random()*.08,ring=.52+random()*.12;
  const px=x+Math.cos(a)*ring,pz=z+Math.sin(a)*ring,height=radius*(.8+random()*.65);
  assets.scatterFoliage(scene,[[px,height*.65,pz,radius,height*.8,radius*.85]],{pine:false,dense:true,count:100,card:.22,color:['#697f4c','#587344','#84905b'][(i+gardenIndex)%3]});
  const flowers=(i+gardenIndex)%4;
  for(let j=0;j<flowers;j++)flowerPositions.push({x:px+Math.cos(j*2.4)*radius*.5,y:height*1.5,z:pz+Math.sin(j*2.4)*radius*.5,radius:.055+random()*.025,color:flowerColors[(i+j+gardenIndex)%3],angle:random()*6});
 }
 gardenIndex++;
}
buildFlowers({T,scene,flowers:flowerPositions});
buildOuterForest({T,scene,assets,random});
// Layered ceramic roofs with gently lifted eaves.
const tile=new T.MeshStandardMaterial({color:'#60635c',roughness:.8,bumpMap:assets.stone.map,bumpScale:.012,side:T.DoubleSide}),tileEdge=mat('#555a53');
const tileGeometry=new T.CylinderGeometry(.115,.115,1,16,1,true,Math.PI/2,Math.PI);tileGeometry.rotateX(Math.PI/2);
function roof(width,depth,y,z,parent=scene){
 const underlay=[];
 for(const side of [-1,1])for(let row=0;row<12;row++){
  const t=row/12,u=(row+1)/12,ya=y-.6*t+.22*t**5-.035,yb=y-.6*u+.22*u**5-.035,za=z+side*t*depth*.5,zb=z+side*u*depth*.5;
  const a=[-width/2,ya,za],b=[width/2,ya,za],c=[width/2,yb,zb],d=[-width/2,yb,zb];
  underlay.push(...a,...b,...c,...a,...c,...d);
 }
 const backingGeometry=new T.BufferGeometry();backingGeometry.setAttribute('position',new T.Float32BufferAttribute(underlay,3));backingGeometry.computeVertexNormals();
 const backingMaterial=tileEdge.clone();backingMaterial.side=T.DoubleSide;const backing=new T.Mesh(backingGeometry,backingMaterial);backing.castShadow=backing.receiveShadow=true;parent.add(backing);
 const columns=Math.ceil(width/.22),rows=7,count=columns*rows*2;
 const tiles=new T.InstancedMesh(tileGeometry,tile,count),obj=new T.Object3D(),color=new T.Color();let index=0;
 for(const side of [-1,1])for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
  const t=(row+.5)/rows,zz=side*t*depth*.5,yy=y-.60*t+.22*Math.pow(t,5);
  obj.position.set(-width/2+(col+.5)*width/columns,yy,z+zz);obj.rotation.set(side*Math.atan((.6-1.1*Math.pow(t,4))/(depth*.5)),0,0);obj.scale.set(1,1,depth/(rows*2)*1.3);obj.updateMatrix();tiles.setMatrixAt(index,obj.matrix);color.setScalar(.8+random()*.2);tiles.setColorAt(index++,color);
 }
 tiles.instanceMatrix.needsUpdate=true;tiles.instanceColor.needsUpdate=true;tiles.castShadow=tiles.receiveShadow=true;parent.add(tiles);
 box(width+.24,.12,.20,0,y+.11,z,tileEdge,parent);
}
roof(21.5,3.2,4.05,-9.2);roof(21.5,3.2,4.05,9.2);
for(const x of [-9.2,9.2]){const r=new T.Group();r.position.x=x;r.rotation.y=Math.PI/2;scene.add(r);roof(16.8,3.2,4.05,0,r);}
buildEntrance({T,scene,assets,roof,plaster,lanternMaterials,lanternLights});
addPendantLanterns({T,scene,lanternMaterials,lanternLights,positions:[
 {x:-9.05,z:-3.4},{x:-9.05,z:3.4},
 {x:9.05,z:-3.4},{x:9.05,z:3.4},
 {x:-4.3,z:9.05,power:19},{x:3.4,z:9.05,power:19},
 {x:-6.7,z:-9.05,power:15}
]});
for(let z=-7.7;z>-10;z-=.65)box(1.6,.045,.48,0,.02,z,rockmat);
// Shoji lattice at the corners and a bamboo perimeter beyond the gallery.
// Warm washi with softly blurred foliage silhouettes, inspired by the reference.
const washi=document.createElement('canvas');washi.width=512;washi.height=1024;const wc=washi.getContext('2d');
wc.fillStyle='#f5e6bf';wc.fillRect(0,0,512,1024);wc.save();wc.filter='blur(5px)';
wc.strokeStyle='#81836855';wc.lineWidth=6;wc.beginPath();wc.moveTo(60,1024);wc.bezierCurveTo(90,700,300,500,340,80);wc.stroke();
for(let i=0;i<34;i++){const y=100+i*25,x=320-(y/1024)*220;wc.strokeStyle='#72775a55';wc.lineWidth=2;wc.beginPath();wc.moveTo(x,y);wc.lineTo(x+(i%2?85:-100),y-50);wc.stroke();for(let j=0;j<4;j++){wc.fillStyle='#67755250';wc.beginPath();wc.ellipse(x+(i%2?1:-1)*(20+j*19),y-12-j*11,19,5,(i%2?-.8:.8),0,Math.PI*2);wc.fill();}}wc.restore();
for(let i=0;i<20000;i++){wc.fillStyle=random()>.5?'#ffffff12':'#a38b6010';wc.fillRect(random()*512,random()*1024,1,2);}
const washiMap=new T.CanvasTexture(washi);washiMap.colorSpace=T.SRGBColorSpace;
const ricePaper=new T.MeshPhysicalMaterial({map:washiMap,color:'#fff6dd',roughness:.8,transmission:.35,transparent:true,opacity:.9,side:T.DoubleSide,thickness:.03,emissive:'#c6a967',emissiveIntensity:.12});
function shojiPanel(x,side,width,track=0){
 for(const dx of [-width/2,0,width/2])box(.055,3.35,.07,x+dx,1.8,(side*10.17+track),dark);
 for(const y of [.15,3.47])box(width,.07,.07,x,y,(side*10.17+track),dark);
 const screen=box(width-.06,3.24,.018,x,1.8,(side*10.23+track),ricePaper);screen.castShadow=false;
 for(const dx of [-width/4,width/4])box(.022,3.3,.04,x+dx,1.8,(side*10.15+track),wood);
 for(let y=.6;y<3.4;y+=.48)box(width,.025,.04,x,y,(side*10.15+track),wood);
}
box(4,3.35,.06,7.8,1.8,10.7,mat('#c4bc98'));
shojiPanel(6.8,1,2);shojiPanel(8.8,1,2);
for(const x of [5.8,9.8])box(.09,3.4,.5,x,1.8,10.4,dark);
for(const y of [.15,3.47])box(4.1,.08,.5,7.8,y,10.4,dark);
for(const x of [-9.8,-5.8])box(.09,3.4,.5,x,1.8,-10.4,dark);
for(const y of [.15,3.47])box(4.1,.08,.5,-7.8,y,-10.4,dark);
shojiPanel(-8.8,-1,2);shojiPanel(-8.0,-1,2,.10);
// Split noren curtain hangs over the open portion, leaving the forest visible below.
box(1.35,.045,.06,-6.45,3.38,-10.1,dark);
const norenPanels=[],bannerPanels=[];
const linen=new T.MeshStandardMaterial({color:'#cbbd98',roughness:1,side:T.DoubleSide,transparent:true,opacity:.92});
for(let i=0;i<3;i++){
 const cloth=new T.Mesh(new T.PlaneGeometry(.39,1.05,6,12),linen);cloth.position.set(-6.88+i*.43,2.82,-10.06);
 const pos=cloth.geometry.attributes.position;for(let j=0;j<pos.count;j++)pos.setZ(j,Math.sin(pos.getX(j)*24)*.025+Math.pow(.53-pos.getY(j),2)*.025);cloth.geometry.computeVertexNormals();scene.add(cloth);norenPanels.push({mesh:cloth,base:new Float32Array(pos.array),phase:i*.7});
}
// One indigo-and-gold textile per wall, kept clear of frames and cartouches.
const flagCanvas=document.createElement('canvas');flagCanvas.width=384;flagCanvas.height=1024;const fc=flagCanvas.getContext('2d');fc.fillStyle='#192332';fc.fillRect(0,0,384,1024);
for(let i=0;i<28000;i++){fc.fillStyle=random()>.5?'#ffffff09':'#00000015';fc.fillRect(random()*384,random()*1024,1,3);}
fc.fillStyle='#bd9650';fc.fillRect(18,0,9,1024);fc.fillRect(357,0,9,1024);fc.strokeStyle='#cba354';fc.lineWidth=9;fc.beginPath();fc.arc(192,400,112,0,Math.PI*2);fc.stroke();
for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;fc.beginPath();fc.ellipse(192+Math.cos(a)*49,400+Math.sin(a)*49,40,27,a,0,Math.PI*2);fc.fill();}fc.fillStyle='#192332';fc.beginPath();fc.arc(192,400,17,0,Math.PI*2);fc.fill();
const flagMap=new T.CanvasTexture(flagCanvas);flagMap.colorSpace=T.SRGBColorSpace;
function banner(x,z,rotation){
 const group=new T.Group();group.position.set(x,0,z);group.rotation.y=rotation;scene.add(group);
 const fabric=new T.Mesh(new T.PlaneGeometry(.65,2.05,8,20),new T.MeshStandardMaterial({map:flagMap,roughness:1,side:T.DoubleSide}));
 const vertices=fabric.geometry.attributes.position;for(let i=0;i<vertices.count;i++)vertices.setZ(i,Math.sin(vertices.getY(i)*5)*.018);fabric.geometry.computeVertexNormals();fabric.position.set(0,2,.16);group.add(fabric);bannerPanels.push({mesh:fabric,base:new Float32Array(vertices.array),phase:bannerPanels.length*.8,bounds:new T.Sphere(new T.Vector3(x,2,z),1.1)});
 box(.85,.055,.07,0,3.1,.13,dark,group);
 for(let x=-.27;x<=.28;x+=.135)box(.055,.11,.03,x,3.065,.16,dark,group);

}
banner(-4.3,-10.08,0);banner(-2.5,10.08,Math.PI);banner(-10.08,-3,Math.PI/2);banner(10.08,3,-Math.PI/2);
for(let n=-15;n<=15;n+=.45)for(const side of [-1,1]){if(!(side===-1 && n>-10 && n<-3))box(.09,2.6,.09,n,1.05,side*14,wood);box(.09,2.6,.09,side*14,1.05,n,wood);}
box(2.7,.14,.6,-2.5,.62,9.7,wood);for(const x of [-3.5,-1.5])box(.15,.55,.45,x,.3,9.7,dark);
// A layered forest vignette through the open screen: low foliage, a maple,
// then the taller forest. Its foreground stays outside the museum's walkway.
const groundCanvas=document.createElement('canvas');groundCanvas.width=groundCanvas.height=512;
const gc=groundCanvas.getContext('2d');gc.fillStyle='#718062';gc.fillRect(0,0,512,512);
for(let i=0;i<18000;i++){gc.fillStyle=['#9a997b45','#45543d30','#a8ad8150'][i%3];gc.beginPath();gc.ellipse(random()*512,random()*512,1+random()*3,random()*2,random()*6,0,Math.PI*2);gc.fill();}
const groundMap=new T.CanvasTexture(groundCanvas);groundMap.colorSpace=T.SRGBColorSpace;groundMap.wrapS=groundMap.wrapT=T.RepeatWrapping;groundMap.repeat.set(28,28);woodlandGround.map=groundMap;woodlandGround.needsUpdate=true;
buildExteriorCourtyard({T,scene,wood,dark,foliage,rockmat,random,roof,floorMaterial,assets});
// The stone lantern sits behind the first rock, leaving the foreground open.
addGalleryLanterns({T,scene,assets,lanternMaterials,lanternLights,positions:[{x:-7.35,z:-13.65,scale:.62,baseY:-.125,power:6,reach:6,glowLevel:.85,downlight:true,ambientPower:.9}]});
// Two low-output, warm fixtures sit on the gravel beside the foreground rocks.
addGroundLights({T,scene,lanternMaterials,lanternLights,positions:[{x:-7.5,z:-11.75},{x:-5.15,z:-11.95}]});
const stops=[
 {kind:'garden',pos:[0,2.15,8.9],target:[0,2,-10.3],fov:75},
 {kind:'forest',pos:[-6.5,1.62,-8.15],target:[-6.2,1.5,-14.7],fov:72}
];
const artworks=[],photoFailures=new Set();
const photoLoader=createPhotoLoader(T,renderer,()=>{needsRender=true;});
const layout=[
 {side:0,offset:5.4},
 {side:1,offset:-5.4},{side:1,offset:-2.7},{side:1,offset:0},{side:1,offset:5.4},
 {side:2,offset:1.2},{side:2,offset:-6.2},
 {side:3,offset:5.4},{side:3,offset:0},{side:3,offset:-5.4}
];
for(let index=0;index<PHOTOS.length;index++){
 const item=PHOTOS[index],n=index+1,{side,offset}=layout[index],group=new T.Group();
 group.name='recuerdo-'+n;
 if(side===0)group.position.set(offset,0,-10.1);
 if(side===1){group.position.set(10.1,0,offset);group.rotation.y=-Math.PI/2;}
 if(side===2){group.position.set(offset,0,10.1);group.rotation.y=Math.PI;}
 if(side===3){group.position.set(-10.1,0,offset);group.rotation.y=Math.PI/2;}
 scene.add(group);
 const ratio=item.width/item.height,portrait=ratio<1,imageH=portrait?1.92:1.26,imageW=imageH*ratio;
 const frameW=imageW+.30,frameH=imageH+.30;
 box(frameW,frameH,.09,0,1.85,.04,dark,group);
 box(frameW-.06,frameH-.06,.10,0,1.85,.10,wood,group);
 box(frameW-.16,frameH-.16,.035,0,1.85,.17,paper,group);
 // Exact aspect ratio, full image and faithful colours; no crop or stretched faces.
 const pictureMaterial=new T.MeshBasicMaterial({color:'#e9e2d3',toneMapped:false});
 const picture=new T.Mesh(new T.PlaneGeometry(imageW,imageH),pictureMaterial);picture.position.set(0,1.85,.197);group.add(picture);
 photoLoader.request(item).then(texture=>{pictureMaterial.map=texture;pictureMaterial.color.set('#ffffff');pictureMaterial.needsUpdate=true;needsRender=true;}).catch(()=>{photoFailures.add(n);console.warn('No se pudo cargar el recuerdo',n);});
 const plaque=box(.70,.25,.02,frameW/2+.51,1.35,.08,paper,group);
 const c=document.createElement('canvas');c.width=768;c.height=240;const ct=c.getContext('2d');ct.fillStyle='#f9f4e8';ct.fillRect(0,0,c.width,c.height);ct.fillStyle='#514e44';ct.textAlign='center';
 function writeLine(text,y,size){ct.font=size+'px serif';while(ct.measureText(text).width>700&&size>20){size--;ct.font=size+'px serif';}ct.fillText(text,384,y);}
 writeLine(item.ja,95,44);writeLine(item.es,166,30);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;plaque.material=new T.MeshBasicMaterial({map,toneMapped:false});
 group.updateMatrixWorld();
 const position=group.localToWorld(new T.Vector3(0,1.75,1.95)),target=group.localToWorld(new T.Vector3(0,1.70,.197)),lightPosition=group.localToWorld(new T.Vector3(0,3.18,.85));
 stops.push({kind:'photo',number:n,item,pos:position.toArray(),target:target.toArray(),lightPos:lightPosition.toArray(),frameSize:[frameW,frameH],fov:80});artworks.push(group);
}
let index=0, yaw=0,pitch=0,drag=null, moved=false;
const desiredP=new T.Vector3(),desiredT=new T.Vector3(),look=new T.Vector3();
let route=[];
const R=8.9,perimeter=8*R;
function corridorProjection(p){return Math.abs(p.x)>Math.abs(p.z)?new T.Vector3(Math.sign(p.x)*R,p.y,T.MathUtils.clamp(p.z,-R,R)):new T.Vector3(T.MathUtils.clamp(p.x,-R,R),p.y,Math.sign(p.z||1)*R);}
function pathCoordinate(p){if(p.z===-R)return p.x+R;if(p.x===R)return 2*R+p.z+R;if(p.z===R)return 4*R+R-p.x;return 6*R+R-p.z;}
function corridorPoint(t,y){t=((t%perimeter)+perimeter)%perimeter;if(t<2*R)return new T.Vector3(t-R,y,-R);if(t<4*R)return new T.Vector3(R,y,t-3*R);if(t<6*R)return new T.Vector3(5*R-t,y,R);return new T.Vector3(-R,y,7*R-t);}
function planRoute(destination){
 const start=corridorProjection(camera.position),end=corridorProjection(destination);
 const a=pathCoordinate(start),b=pathCoordinate(end);let delta=((b-a+perimeter*1.5)%perimeter)-perimeter/2;
 route=[start];const step=2*R;
 if(delta>0){for(let t=(Math.floor(a/step)+1)*step;t<a+delta;t+=step)route.push(corridorPoint(t,destination.y));}
 else{for(let t=(Math.ceil(a/step)-1)*step;t>a+delta;t-=step)route.push(corridorPoint(t,destination.y));}
 route.push(end,destination.clone());
}

function focusArtwork(stop){
 artSpot.intensity=stop.kind==='photo'?nightAmount*3.2:0;
 if(stop.kind==='photo'){artSpot.position.fromArray(stop.lightPos);artSpot.target.position.fromArray(stop.target);}
}
function fittedPhotoFov(stop){return Math.max(80,2*Math.atan(stop.frameSize[0]/(2*(1.95-.197)*camera.aspect*.82))*180/Math.PI);}
function select(n){
 needsRender=true;
 index=Math.max(0,Math.min(stops.length-1,n));yaw=pitch=0;
 const stop=stops[index];focusArtwork(stop);camera.fov=stop.kind==='photo'?fittedPhotoFov(stop):stop.fov;camera.updateProjectionMatrix();
 desiredP.fromArray(stop.pos);desiredT.fromArray(stop.target);planRoute(desiredP);
 const photo=stop.kind==='photo',forest=stop.kind==='forest';
 const number=String(stop.number||0).padStart(2,'0');
 $('counter').textContent=photo?'LA GALERÍA · '+number:forest?'EL UMBRAL DEL BOSQUE':'EL JARDÍN';
 $('title').textContent=photo?stop.item.ja:forest?'森を眺める':'少し、ひと休み';
 $('translation').textContent=photo?stop.item.es:forest?'Contemplar el bosque':'Un pequeño descanso';
 $('note').textContent=photo?[stop.item.date,stop.item.note].filter(Boolean).join(' · '):forest?'El bosque, al otro lado del silencio.':'Un lugar para volver a lo que hemos vivido.';
 $('note').hidden=!$('note').textContent;
 document.body.dataset.view=photo?'photo':forest?'forest':'garden';
 $('garden').setAttribute('aria-label',photo?stop.item.alt:'Jardín tridimensional de recuerdos');
 if(photo)photoLoader.request(stop.item,true).catch(()=>{photoFailures.add(stop.number);});
 const nextPhoto=stops[index+1];if(nextPhoto?.kind==='photo')photoLoader.request(nextPhoto.item).catch(()=>{});
 $('caption').classList.toggle('forest-caption',forest);
 $('hint').textContent=forest?'Arrastra para mirar · Toca para acercarte · ← → para continuar':'Arrastra para mirar · Desliza o usa ← → para pasear';
 $('progress').textContent=String(index).padStart(2,'0')+' / '+(stops.length-1);
 $('prev').disabled=index===0;$('next').disabled=index===stops.length-1;
 if(reduced){route=[];camera.position.copy(desiredP);look.copy(desiredT);}
}
$('prev').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1);$('overview').onclick=()=>select(0);
addEventListener('keydown',e=>{if(e.target.closest('a'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(index+(e.key==='ArrowRight'?1:-1));}if(e.key==='Escape'||e.key==='Home')select(0);});
const el=renderer.domElement;
el.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch};moved=false;el.setPointerCapture(e.pointerId);});
el.addEventListener('pointermove',e=>{if(!drag)return;needsRender=true;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved=Math.abs(dx)+Math.abs(dy)>8;yaw=drag.yaw-dx*.003;pitch=T.MathUtils.clamp(drag.pitch+dy*.002,-.35,.35);});
el.addEventListener('pointerup',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(e.pointerType==='touch'&&Math.abs(dx)>75&&Math.abs(dx)>Math.abs(dy)*1.5)select(index+(dx<0?1:-1));else if(!moved&&index){needsRender=true;const base=stops[index].kind==='photo'?fittedPhotoFov(stops[index]):stops[index].fov;camera.fov=camera.fov===base?base-10:base;camera.updateProjectionMatrix();yaw=pitch=0;}drag=null;});el.addEventListener('pointercancel',()=>drag=null);
const requestedFrame=/^#recuerdo-(\d+)$/.exec(location.hash);
const initialStop=location.hash==='#bosque'?1:requestedFrame?Math.max(0,stops.findIndex(s=>s.kind==='photo'&&s.number===Number(requestedFrame[1]))):0;
select(initialStop);camera.position.copy(desiredP);look.copy(desiredT);route=[];
const clock=new T.Clock();let running=true;
const windFrustum=new T.Frustum(),windMatrix=new T.Matrix4(),norenBounds=new T.Sphere(new T.Vector3(-6.45,2.82,-10.06),.95);
let lastWindTick=0;
function updateNoren(now){
 if(reduced||document.hidden||now-lastWindTick<1000/30)return;
 lastWindTick=now;camera.updateMatrixWorld();windMatrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);windFrustum.setFromProjectionMatrix(windMatrix);
 const t=now*.001;
 function movePanel({mesh,base,phase},halfHeight,strength){
  const p=mesh.geometry.attributes.position;
  for(let i=0;i<p.count;i++){const k=i*3,x=base[k],y=base[k+1],z=base[k+2],free=Math.pow((halfHeight-y)/(halfHeight*2),1.7);
   const lateral=halfHeight<.6?.012:.003,lift=halfHeight<.6?.0025:.0015;
   p.setXYZ(i,x+free*lateral*strength*Math.sin(t*.55+phase),y+free*lift*strength*Math.sin(t*.65+phase),z+free*strength*(.012*Math.sin(t*.6+phase+x*2)+.005*Math.sin(t*.97+phase)));
  }
  p.needsUpdate=true;mesh.geometry.computeVertexNormals();needsRender=true;
 }
 if(camera.position.distanceToSquared(norenBounds.center)<=144 && windFrustum.intersectsSphere(norenBounds))for(const panel of norenPanels)movePanel(panel,.525,3.4);
 for(const panel of bannerPanels)if(camera.position.distanceToSquared(panel.bounds.center)<=144 && windFrustum.intersectsSphere(panel.bounds))movePanel(panel,1.025,1);
}
let firstFrame=true;
function animate(){if(!running)return;updateNoren(performance.now());if(!needsRender&&!route.length&&look.distanceToSquared(desiredT)<1e-6){clock.getDelta();requestAnimationFrame(animate);return;}const dt=clock.getDelta(),a=1-Math.exp(-dt*3);let budget=Math.min(dt,.1)*8;
while(route.length && budget>0){const d=camera.position.distanceTo(route[0]);if(d<=budget){camera.position.copy(route.shift());budget-=d;}else{camera.position.lerp(route[0],budget/d);budget=0;}}look.lerp(desiredT,a);const direction=look.clone().sub(camera.position);direction.applyAxisAngle(new T.Vector3(0,1,0),yaw);direction.y+=pitch*direction.length();camera.lookAt(camera.position.clone().add(direction));renderer.render(scene,camera);needsRender=false;if(firstFrame){firstFrame=false;console.debug('Jardín listo',JSON.stringify({inicioMs:Math.round(performance.now()-bootStarted),dibujos:renderer.info.render.calls,triangulos:renderer.info.render.triangles}));}requestAnimationFrame(animate);}
el.addEventListener('webglcontextlost',e=>{e.preventDefault();running=false;fallback('context lost');});
addEventListener('resize',()=>{needsRender=true;camera.aspect=innerWidth/innerHeight;if(stops[index].kind==='photo')camera.fov=fittedPhotoFov(stops[index]);camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
function updateAtmosphere(){
 needsRender=true;renderer.shadowMap.needsUpdate=true;
 const now=new Date();
 const hour=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
 const state=gardenTime(hour);nightAmount=state.lamps;focusArtwork(stops[index]);const zenith=new T.Color(state.zenith[0]).lerp(new T.Color(state.zenith[1]),state.mix),horizon=new T.Color(state.horizon[0]).lerp(new T.Color(state.horizon[1]),state.mix);
 sky.material.uniforms.zenith.value.copy(zenith);sky.material.uniforms.horizon.value.copy(horizon);sky.material.uniforms.dawnGlow.value=state.dawn?Math.sin((hour-5)/3*Math.PI):0;
 scene.fog.color.copy(horizon);ambient.intensity=state.ambient;ambient.color.set(state.lamps>.7?'#9bb2df':'#fff1d5');
 sun.intensity=state.sun;sun.color.set(state.dawn?'#ffd0a0':state.lamps>.7?'#a8bee1':'#ffe0ad');sun.position.set(-15,state.dawn?5:15,6);
 for(const light of lanternLights)light.intensity=state.lamps*(light.userData.nightPower??28);
 for(const material of lanternMaterials)material.emissiveIntensity=state.lamps*(material.userData.nightGlow??.55);
 ricePaper.emissiveIntensity=.08+state.lamps*.13;paper.emissive.set('#d5c6a5');paper.emissiveIntensity=state.lamps*.025;
 document.body.dataset.night=state.lamps>.65?'true':'false';
}
function batchStaticJoinery(){
 scene.updateMatrixWorld(true);const groups=new Map();
 scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.geometry.type!=='BoxGeometry'||Array.isArray(o.material)||o.material.transparent||o.children.length)return;
 const key=o.material.id+':'+o.castShadow+':'+o.receiveShadow;
 if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);
 });
 const unit=new T.BoxGeometry(1,1,1),scale=new T.Matrix4(),matrix=new T.Matrix4();
 for(const objects of groups.values()){
  if(objects.length<3)continue;const sample=objects[0],batch=new T.InstancedMesh(unit,sample.material,objects.length);batch.castShadow=sample.castShadow;batch.receiveShadow=sample.receiveShadow;
  objects.forEach((o,i)=>{const {width,height,depth}=o.geometry.parameters;scale.makeScale(width,height,depth);matrix.multiplyMatrices(o.matrixWorld,scale);batch.setMatrixAt(i,matrix);o.removeFromParent();o.geometry.dispose();});
  batch.instanceMatrix.needsUpdate=true;scene.add(batch);
 }
 // Repeated lantern parts share the same mesh data and a single draw per part.
 const repeated=new Map();scene.updateMatrixWorld(true);
 scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.geometry.type==='BoxGeometry'||Array.isArray(o.material)||o.material.transparent||o.children.length)return;
  const key=o.geometry.id+':'+o.material.id+':'+o.castShadow+':'+o.receiveShadow;if(!repeated.has(key))repeated.set(key,[]);repeated.get(key).push(o);
 });
 for(const objects of repeated.values()){
  if(objects.length<3)continue;const sample=objects[0],batch=new T.InstancedMesh(sample.geometry,sample.material,objects.length);batch.castShadow=sample.castShadow;batch.receiveShadow=sample.receiveShadow;
  objects.forEach((o,i)=>{batch.setMatrixAt(i,o.matrixWorld);o.removeFromParent();});batch.instanceMatrix.needsUpdate=true;scene.add(batch);
 }
}
batchStaticJoinery();
updateAtmosphere();setInterval(updateAtmosphere,60000);addEventListener('focus',updateAtmosphere);
addEventListener('pageshow',updateAtmosphere);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateAtmosphere();});
$('loading').hidden=true;animate();
} catch(error){fallback(error);}
