export function createNaturalAssets(T){
 let seed=481;const rand=()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646;};
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 function texture(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;}
 function noise(x,y){return Math.sin(x*1.73+Math.sin(y*2.11))*Math.sin(y*1.39+Math.cos(x*.7));}
 const stoneCanvas=canvas(512,512),sc=stoneCanvas.getContext('2d'),im=sc.createImageData(512,512);
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
  const f=noise(x*.025,y*.025)*10+noise(x*.11,y*.11)*8+noise(x*.43,y*.43)*5+(rand()-.5)*25;
  const vein=Math.pow(Math.max(0,Math.sin(x*.038+y*.024+noise(x*.02,y*.02)*2)),18)*4;
  const i=(y*512+x)*4;im.data[i]=128+f+vein;im.data[i+1]=131+f+vein;im.data[i+2]=123+f+vein;im.data[i+3]=255;
 }sc.putImageData(im,0,0);const stoneMap=texture(stoneCanvas);
 const stone=new T.MeshStandardMaterial({map:stoneMap,bumpMap:stoneMap,bumpScale:.045,roughness:.95});
 const barkCanvas=canvas(256,1024),bc=barkCanvas.getContext('2d');bc.fillStyle='#75604a';bc.fillRect(0,0,256,1024);
 for(let i=0;i<950;i++){const x=rand()*256,y=rand()*1024;bc.strokeStyle=i%3?'#3b32276a':'#c0a17c65';bc.lineWidth=.4+rand()*2;bc.beginPath();bc.moveTo(x,y);bc.bezierCurveTo(x-5,y+30,x+7,y+60,x+rand()*7,y+90+rand()*110);bc.stroke();}
 const barkMap=texture(barkCanvas);barkMap.wrapS=barkMap.wrapT=T.RepeatWrapping;
 const bark=new T.MeshStandardMaterial({map:barkMap,bumpMap:barkMap,bumpScale:.035,roughness:1});
 function foliageTexture(pine){
  const c=canvas(256,256),ctx=c.getContext('2d');
  if(pine){for(let k=0;k<5;k++){ctx.save();ctx.translate(128,214);ctx.rotate((k-2)*.34);ctx.strokeStyle='#b8b9a2';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-180);ctx.stroke();for(let i=0;i<30;i++){const y=-i*5,reach=19+Math.sin(i/30*Math.PI)*19;ctx.strokeStyle=i%2?'#e7e9d2':'#a8b991';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(-reach,y-22);ctx.moveTo(0,y);ctx.lineTo(reach,y-24);ctx.stroke();}ctx.restore();}}
  else{for(let k=0;k<9;k++){const x=40+rand()*176,y=35+rand()*175,r=20+rand()*16;ctx.save();ctx.translate(x,y);ctx.rotate(rand()*6);ctx.fillStyle=k%2?'#d6dfbc':'#aebf99';ctx.beginPath();for(let j=0;j<14;j++){const a=j*Math.PI/7,rr=j%2?r*.4:r;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.closePath();ctx.fill();ctx.strokeStyle='#728463';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,r*.9);ctx.lineTo(0,-r*.9);ctx.stroke();ctx.restore();}}
  return texture(c);
 }
 const pineMap=foliageTexture(true),leafMap=foliageTexture(false);
const denseCanvas=canvas(256,256),dc=denseCanvas.getContext('2d');
dc.fillStyle='#aebc90';dc.beginPath();for(let i=0;i<80;i++){const a=i*Math.PI/40,r=102+9*Math.sin(a*7)+5*Math.sin(a*13);dc.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r*.87);}dc.closePath();dc.fill();
for(let i=0;i<65;i++){const x=35+rand()*190,y=40+rand()*175;dc.fillStyle=i%2?'#d0d9ad':'#7e9968';dc.beginPath();dc.ellipse(x,y,9+rand()*13,4+rand()*6,rand()*6,0,Math.PI*2);dc.fill();}
const denseMap=texture(denseCanvas);
 const leafMaterials={pine:new T.MeshStandardMaterial({map:pineMap,alphaTest:.12,alphaToCoverage:true,side:T.DoubleSide,roughness:1}),leaf:new T.MeshStandardMaterial({map:leafMap,alphaTest:.2,alphaToCoverage:true,side:T.DoubleSide,roughness:1})};
 leafMaterials.dense=new T.MeshStandardMaterial({map:denseMap,alphaTest:.25,alphaToCoverage:true,side:T.DoubleSide,roughness:1});
 const leafGeometry=new T.PlaneGeometry(1,1,1,2);const p=leafGeometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.abs(p.getY(i))*.08);leafGeometry.computeVertexNormals();
 function scatterFoliage(parent,pads,{pine=true,count=65,card=.22,color='#64764c',seedOffset=0,dense=false}={}){
  const mesh=new T.InstancedMesh(leafGeometry,leafMaterials[dense?'dense':pine?'pine':'leaf'],pads.length*count),obj=new T.Object3D(),tint=new T.Color(color);let index=0;
  for(const [x,y,z,rx,ry,rz] of pads)for(let i=0;i<count;i++){
   const a=rand()*Math.PI*2,r=Math.sqrt(rand()),dy=(rand()-.5)*2;
   obj.position.set(x+Math.cos(a)*r*rx,y+dy*ry,z+Math.sin(a)*r*rz);obj.rotation.set((rand()-.5)*1.7,rand()*Math.PI*2,(rand()-.5)*1.2);
   const size=card*(.65+rand()*.7);obj.scale.set(size,size,1);obj.updateMatrix();mesh.setMatrixAt(index,obj.matrix);const c=tint.clone().multiplyScalar(.75+rand()*.5);mesh.setColorAt(index++,c);
  }
  mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;
 }
 function curveBranch(points,r,parent){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),segments=40,sides=12,geo=new T.TubeGeometry(curve,segments,r,sides,false),position=geo.attributes.position;
  for(let ring=0;ring<=segments;ring++){const t=ring/segments,centre=curve.getPointAt(t),scale=1-.72*t;for(let j=0;j<=sides;j++){const i=ring*(sides+1)+j,v=new T.Vector3().fromBufferAttribute(position,i).sub(centre).multiplyScalar(scale).add(centre);position.setXYZ(i,v.x,v.y,v.z);}}
  geo.computeVertexNormals();const mesh=new T.Mesh(geo,bark);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return curve;
 }
 function pointAtHeight(curve,y){let lo=0,hi=1;for(let i=0;i<28;i++){const t=(lo+hi)/2;if(curve.getPoint(t).y<y)lo=t;else hi=t;}return curve.getPoint((lo+hi)/2).toArray();}
 const mossCanvas=canvas(256,256),mc=mossCanvas.getContext('2d');mc.fillStyle='#556237';mc.fillRect(0,0,256,256);for(let i=0;i<27000;i++){mc.fillStyle=['#81905b','#35472d','#647c44','#a3a067'][i%4];mc.fillRect(rand()*256,rand()*256,.5+rand()*2,.5+rand()*2);}
 const mossMap=texture(mossCanvas);mossMap.wrapS=mossMap.wrapT=T.RepeatWrapping;const mossMat=new T.MeshStandardMaterial({map:mossMap,bumpMap:mossMap,bumpScale:.028,roughness:1,side:T.DoubleSide});
 function moss(parent,x,y,z,rx,rz,phase=0){const shape=new T.Shape();for(let i=0;i<=80;i++){const a=i/80*Math.PI*2,r=1+.17*Math.sin(a*3+phase)+.09*Math.sin(a*7);const px=Math.cos(a)*r*rx,py=Math.sin(a)*r*rz;if(!i)shape.moveTo(px,py);else shape.lineTo(px,py);}const geo=new T.ShapeGeometry(shape,48);geo.rotateX(-Math.PI/2);const mesh=new T.Mesh(geo,mossMat);mesh.position.set(x,y,z);mesh.receiveShadow=true;parent.add(mesh);return mesh;}
 function mossOnStone(stone){
  const source=stone.geometry,position=source.attributes.position,normal=source.attributes.normal,uv=source.attributes.uv,index=source.index;
  const vertices=[],normals=[],texcoords=[];const count=index?index.count:position.count;
  for(let i=0;i<count;i+=3){const ids=[0,1,2].map(j=>index?index.getX(i+j):i+j);let x=0,y=0,z=0;for(const k of ids){x+=position.getX(k)/3;y+=position.getY(k)/3;z+=position.getZ(k)/3;}
   if(y>-.18 || y<-.92 || Math.sin(x*7+z*3)+Math.sin(z*9-y*3)<-.25)continue;
   for(const k of ids){vertices.push(position.getX(k)+normal.getX(k)*.008,position.getY(k)+normal.getY(k)*.008,position.getZ(k)+normal.getZ(k)*.008);normals.push(normal.getX(k),normal.getY(k),normal.getZ(k));texcoords.push(uv.getX(k)*3,uv.getY(k)*3);}
  }
  const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(texcoords,2));const mesh=new T.Mesh(geometry,mossMat);mesh.receiveShadow=true;stone.add(mesh);return mesh;
 }
 return {stone,bark,scatterFoliage,curveBranch,pointAtHeight,moss,mossOnStone};
}
