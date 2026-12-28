export function buildEntrance({T,scene,assets,roof,plaster,lanternMaterials,lanternLights}){
 const group=new T.Group();group.position.set(0,0,-10.3);scene.add(group);
 function box(w,h,d,x,y,z,m,parent=group){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o;}
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=1024;const c=canvas.getContext('2d');c.fillStyle='#927250';c.fillRect(0,0,256,1024);
 for(let x=0;x<256;x++) {c.strokeStyle=`rgba(47,33,18,${.07+.04*Math.sin(x*2.4)})`;c.lineWidth=.7;c.beginPath();for(let y=0;y<=1024;y+=16){const xx=x+Math.sin(y*.009+x*.24)*1.2;if(!y)c.moveTo(xx,y);else c.lineTo(xx,y);}c.stroke();}
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const cedar=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.012,roughness:.75});
 const inset=cedar.clone();inset.color.set('#c3ad91');
 const iron=new T.MeshStandardMaterial({color:'#3d3e39',metalness:.7,roughness:.48});
 for(const x of [-2.15,2.15]){box(.34,4.5,.4,x,2.2,0,cedar);box(.5,.17,.55,x,.2,0,assets.stone);box(.35,.3,.41,x,.46,0,iron);}
 box(4.9,.3,.48,0,3.93,0,cedar);box(4.5,.12,.5,0,.19,0,assets.stone);
 // Opaque door leaves with inset panels, continuous stiles and iron fittings.
 for(const side of [-1,1]){
  const x=side*1.05;box(2.1,3.5,.15,x,1.96,.025,inset);
  for(const dx of [-.98,.98])box(.13,3.5,.1,x+dx,1.96,.13,cedar);
  for(const y of [.27,1.15,2.85,3.64])box(2.08,.13,.1,x,y,.14,cedar);
  for(const dx of [-.52,0,.52])box(.025,3.25,.04,x+dx,1.96,.12,cedar);
  const escutcheon=new T.Mesh(new T.CylinderGeometry(.115,.115,.025,32),iron);escutcheon.rotation.x=Math.PI/2;escutcheon.position.set(side*.29,1.8,.22);group.add(escutcheon);
  const ring=new T.Mesh(new T.TorusGeometry(.105,.018,10,40),iron);ring.position.set(side*.29,1.71,.245);ring.castShadow=true;group.add(ring);
  for(const y of [.85,2.95])box(.25,.07,.03,side*1.94,y,.22,iron);
 }
 box(4.3,3.7,.15,0,1.9,-.14,cedar);box(4.6,.8,.25,0,4.3,-.05,cedar);
 for(const x of [-2.6,2.6])box(.9,3.8,.22,x,1.9,0,plaster);
 roof(5.9,2.8,4.9,0,group);
 addGalleryLanterns({T,scene,assets,lanternMaterials,lanternLights,positions:[{x:-3.2,z:-9.75,power:24},{x:3.2,z:-9.75,power:24}]});
 return group;
}

const lanternKits=new WeakMap();
export function addGalleryLanterns({T,scene,assets,lanternMaterials,lanternLights,positions}){
 let kit=lanternKits.get(assets);
 if(!kit){
  const stone=assets.stone.clone();stone.color.set('#c1c2b8');stone.bumpScale=.018;
  const diffuser=document.createElement('canvas');diffuser.width=128;diffuser.height=256;const dc=diffuser.getContext('2d');
  const gradient=dc.createLinearGradient(0,0,0,256);gradient.addColorStop(0,'#b8aa8e');gradient.addColorStop(.25,'#e1d4b8');gradient.addColorStop(.6,'#e9ddc3');gradient.addColorStop(1,'#b8aa8e');dc.fillStyle=gradient;dc.fillRect(0,0,128,256);
  for(let x=8;x<128;x+=16){dc.fillStyle='#766b5819';dc.fillRect(x,0,1,256);}
  const diffuserMap=new T.CanvasTexture(diffuser);diffuserMap.colorSpace=T.SRGBColorSpace;
  const glow=new T.MeshStandardMaterial({map:diffuserMap,emissiveMap:diffuserMap,color:'#f5ead5',emissive:'#ffe0b7',emissiveIntensity:0,roughness:.9});glow.userData.nightGlow=.55;lanternMaterials.push(glow);
  const lathe=points=>new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),48);
  kit={stone,glow,pedestal:lathe([[0,0],[.33,0],[.35,.05],[.34,.10],[.24,.13],[.16,.20],[.13,.32],[.10,.82],[.15,.92],[.29,.98],[.3,1.04],[0,1.04]]),collar:lathe([[0,0],[.29,0],[.30,.045],[.27,.08],[0,.08]]),cap:lathe([[0,-.02],[.35,-.02],[.43,0],[.44,.045],[.31,.10],[.23,.17],[.13,.27],[.07,.32],[0,.34]]),glass:new T.CylinderGeometry(.19,.19,.37,32),post:new T.BoxGeometry(.045,.42,.045),finial:new T.SphereGeometry(.065,20,14)};
  lanternKits.set(assets,kit);
 }
 for(const {x,z,rotation=0,power=14,scale=1,baseY=0,reach=9,glowLevel=null,downlight=false,ambientPower=0} of positions){
  const group=new T.Group();group.position.set(x,baseY,z);group.scale.setScalar(scale);group.rotation.y=rotation;scene.add(group);
  let glassMaterial=kit.glow;if(glowLevel!==null){glassMaterial=kit.glow.clone();glassMaterial.userData.nightGlow=glowLevel;lanternMaterials.push(glassMaterial);}
  const add=(geo,m,y)=>{const mesh=new T.Mesh(geo,m);mesh.position.y=y;mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);return mesh;};
  add(kit.pedestal,kit.stone,.13);add(kit.collar,kit.stone,1.55);add(kit.cap,kit.stone,1.6);add(kit.glass,glassMaterial,1.36);add(kit.finial,kit.stone,1.98);
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,post=add(kit.post,kit.stone,1.36);post.position.x=Math.cos(a)*.235;post.position.z=Math.sin(a)*.235;}
  const light=downlight?new T.SpotLight('#ffd0a0',0,reach,1.18,.8,2):new T.PointLight('#ffd8af',0,reach,2);
  light.position.set(0,1.36,0);light.userData.nightPower=power;group.add(light);lanternLights.push(light);
  if(downlight){light.target.position.set(0,.1,.5);group.add(light.target);}
  if(ambientPower>0){const spill=new T.PointLight('#ffd1a0',0,5,2);spill.position.copy(light.position);spill.userData.nightPower=ambientPower;group.add(spill);lanternLights.push(spill);}
 }
}

export function addPendantLanterns({T,scene,lanternMaterials,lanternLights,positions}){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const ctx=canvas.getContext('2d');ctx.fillStyle='#eee4ca';ctx.fillRect(0,0,512,512);
 let seed=723;const rand=()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646;};
 // Subtle washi fibres and low-contrast horizontal ribs are painted into the
 // opaque paper, avoiding coplanar meshes and high-frequency bump artefacts.
 for(let i=0;i<2200;i++){ctx.strokeStyle=i%2?'#b9a98a0c':'#fffbee16';ctx.lineWidth=.4;const x=rand()*512,y=rand()*512;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()*3,y+2+rand()*5);ctx.stroke();}
 for(let j=1;j<26;j++){const y=j*512/26;ctx.strokeStyle='rgba(137,112,77,.16)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(512,y);ctx.stroke();}
 const paperMap=new T.CanvasTexture(canvas);paperMap.colorSpace=T.SRGBColorSpace;paperMap.anisotropy=4;
 const glowCanvas=document.createElement('canvas');glowCanvas.width=128;glowCanvas.height=256;const glowContext=glowCanvas.getContext('2d');
 const gradient=glowContext.createLinearGradient(0,0,0,256);gradient.addColorStop(0,'#756044');gradient.addColorStop(.2,'#c3ad86');gradient.addColorStop(.5,'#fff1d8');gradient.addColorStop(.8,'#c3ad86');gradient.addColorStop(1,'#756044');glowContext.fillStyle=gradient;glowContext.fillRect(0,0,128,256);
 const glowMap=new T.CanvasTexture(glowCanvas);glowMap.colorSpace=T.SRGBColorSpace;
 const paper=new T.MeshStandardMaterial({map:paperMap,emissiveMap:glowMap,color:'#fff5df',roughness:.95,emissive:'#ffd3a0',emissiveIntensity:0});paper.userData.nightGlow=1.15;lanternMaterials.push(paper);
 const rim=new T.MeshStandardMaterial({color:'#302d27',roughness:.7,metalness:.12});
 const ribMaterial=new T.MeshStandardMaterial({color:'#8b7355',roughness:1});
 // One shared, gently squared oval profile for all washi shades.
 const points=[];
 for(let i=0;i<=32;i++){const t=i/32,y=-.24+t*.48,r=.125+.19*Math.pow(Math.sin(t*Math.PI),.65);points.push(new T.Vector2(r,y));}
 const shade=new T.LatheGeometry(points,64);
 const cap=new T.CylinderGeometry(.136,.136,.045,40),cord=new T.CylinderGeometry(.005,.005,.19,8),mount=new T.CylinderGeometry(.045,.045,.018,20);
 const ribCurve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(p.x+.006,p.y,0))),rib=new T.TubeGeometry(ribCurve,40,.0014,6,false);
 for(const {x,z,power=17} of positions){
  const group=new T.Group();group.name='suspension-washi';group.position.set(x,3.035,z);scene.add(group);
  const mesh=(geometry,material,y=0)=>{const o=new T.Mesh(geometry,material);o.position.y=y;o.receiveShadow=true;group.add(o);return o;};
  mesh(shade,paper).receiveShadow=false;mesh(cap,rim,.255);mesh(cap,rim,-.255);mesh(cord,rim,.3725);mesh(mount,rim,.473);
  for(let j=0;j<8;j++)mesh(rib,ribMaterial).rotation.y=j*Math.PI/4;
  const light=new T.PointLight('#ffd9b2',0,9,2);light.position.set(x,2.91,z);light.userData.nightPower=power;scene.add(light);lanternLights.push(light);
 }
}

export function addGroundLights({T,scene,lanternMaterials,lanternLights,positions}){
 const bronze=new T.MeshStandardMaterial({color:'#514b3e',metalness:.55,roughness:.7});
 const lens=new T.MeshStandardMaterial({color:'#c8ad84',emissive:'#ffc78f',emissiveIntensity:0,roughness:.75});lens.userData.nightGlow=.35;lanternMaterials.push(lens);
 const rim=new T.CylinderGeometry(.065,.065,.028,24),glass=new T.CircleGeometry(.046,24);
 for(const {x,z,power=.45} of positions){
  const base=new T.Mesh(rim,bronze);base.position.set(x,-.034,z);base.receiveShadow=true;scene.add(base);
  const diffuser=new T.Mesh(glass,lens);diffuser.rotation.x=-Math.PI/2;diffuser.position.set(x,-.018,z);scene.add(diffuser);
  const light=new T.PointLight('#ffd0a0',0,2.4,2);light.position.set(x,.01,z);light.userData.nightPower=power;lanternLights.push(light);scene.add(light);
 }
}
