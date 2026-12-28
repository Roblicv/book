export function buildFlowers({T,scene,flowers}){
 if(!flowers.length)return;
 const petals=new T.InstancedMesh(new T.SphereGeometry(1,12,6),new T.MeshStandardMaterial({color:'#ffffff',roughness:.85,side:T.DoubleSide}),flowers.length*5);
 const hearts=new T.InstancedMesh(new T.SphereGeometry(1,10,6),new T.MeshStandardMaterial({color:'#c4aa66',roughness:.9}),flowers.length);
 const stems=new T.InstancedMesh(new T.CylinderGeometry(.002,.0025,1,5),new T.MeshStandardMaterial({color:'#63784c',roughness:1}),flowers.length);
 const obj=new T.Object3D(),tint=new T.Color();let p=0;
 flowers.forEach(({x,y,z,radius,color,angle},i)=>{
  for(let j=0;j<5;j++){
   const a=angle+j*Math.PI*2/5;obj.position.set(x+Math.cos(a)*radius*.48,y+.003,z+Math.sin(a)*radius*.48);obj.rotation.set(.13*Math.sin(a),-a,0);obj.scale.set(radius*.65,.006,radius*.37);obj.updateMatrix();petals.setMatrixAt(p,obj.matrix);tint.set(color).multiplyScalar(.95+j*.018);petals.setColorAt(p++,tint);
  }
  obj.position.set(x,y+.009,z);obj.rotation.set(0,0,0);obj.scale.set(radius*.16,.006,radius*.16);obj.updateMatrix();hearts.setMatrixAt(i,obj.matrix);
  obj.position.set(x,y-.025,z);obj.scale.set(1,.05,1);obj.updateMatrix();stems.setMatrixAt(i,obj.matrix);
 });
 petals.instanceMatrix.needsUpdate=true;petals.instanceColor.needsUpdate=true;hearts.instanceMatrix.needsUpdate=true;stems.instanceMatrix.needsUpdate=true;
 petals.receiveShadow=hearts.receiveShadow=true;scene.add(petals,hearts,stems);
}
