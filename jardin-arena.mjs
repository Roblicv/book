// Mineral sand: shallow raked relief, fine grain and a restrained neutral palette.
export function buildZenSand({T,scene,clusters}){
 let seed=913;const random=()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646;};
 const size=1024,spacing=.265625,ca=Math.cos(.2),sa=Math.sin(.2);
 function distance(x,z){let d=Infinity;for(const [cx,cz] of clusters){const dx=x-cx,dz=z-cz,u=dx*ca+dz*sa,v=(-dx*sa+dz*ca)/.83;d=Math.min(d,Math.hypot(u,v));}return d+.003*Math.sin(x*2.7+z*1.4);}
 function height(x,z){const phase=((distance(x,z)%spacing)+spacing)%spacing;return -.04-.006*Math.exp(-Math.pow((phase-.025)/.022,2))+.0014*Math.sin(phase/spacing*Math.PI*2);}
 const color=document.createElement('canvas');color.width=color.height=size;const ctx=color.getContext('2d'),pixels=ctx.createImageData(size,size);
 const micro=document.createElement('canvas');micro.width=micro.height=size;const mc=micro.getContext('2d'),detail=mc.createImageData(size,size);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const wx=x/size*16-8,wz=y/size*16-8;
  const mineral=(random()-.5)*15,patch=Math.sin(wx*.63+Math.sin(wz*.7))*2+Math.sin(wz*1.3+wx*.3)*1.3;
  const phase=((distance(wx,wz)%spacing)+spacing)%spacing;
  const groove=-16*Math.exp(-Math.pow((phase-.025)/.025,2))+5*Math.exp(-Math.pow((phase-.07)/.026,2));
  const i=(y*size+x)*4,value=mineral+patch+groove;
  pixels.data[i]=202+value;pixels.data[i+1]=198+value;pixels.data[i+2]=185+value;pixels.data[i+3]=255;
  const grain=128+(random()-.5)*18-50*Math.exp(-Math.pow((phase-.025)/.025,2))+10*Math.exp(-Math.pow((phase-.07)/.026,2));detail.data[i]=detail.data[i+1]=detail.data[i+2]=grain;detail.data[i+3]=255;
 }
 ctx.putImageData(pixels,0,0);mc.putImageData(detail,0,0);
 const map=new T.CanvasTexture(color);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const bump=new T.CanvasTexture(micro);bump.anisotropy=8;
 const material=new T.MeshStandardMaterial({map,bumpMap:bump,bumpScale:.012,roughness:1});
 const geometry=new T.PlaneGeometry(16,16,192,192);geometry.rotateX(-Math.PI/2);const pos=geometry.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setY(i,height(pos.getX(i),pos.getZ(i)));geometry.computeVertexNormals();
 const bed=new T.Mesh(geometry,material);bed.name='arena-rastrillada';bed.receiveShadow=true;scene.add(bed);
 const count=1800,grains=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:'#d0cdbf',roughness:1}),count),obj=new T.Object3D(),tint=new T.Color();
 for(let i=0;i<count;i++){const x=(random()-.5)*15.95,z=(random()-.5)*15.95,r=.004+random()*.006;obj.position.set(x,height(x,z)+r*.25,z);obj.scale.set(r,r*.42,r*.8);obj.rotation.set(random()*3,random()*6,random());obj.updateMatrix();grains.setMatrixAt(i,obj.matrix);tint.setScalar(.76+random()*.23);grains.setColorAt(i,tint);}
 grains.instanceMatrix.needsUpdate=true;grains.instanceColor.needsUpdate=true;grains.receiveShadow=true;scene.add(grains);
 return {bed,grains};
}
