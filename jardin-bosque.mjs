// Four distinct silhouettes outside the enclosure. Interior trees are untouched.
export function buildOuterForest({T,scene,assets,random}){
 const group=new T.Group();group.name='bosque-exterior';scene.add(group);
 const segments=[],pads=[[],[],[],[]];
 function segment(start,end,radius){segments.push({start:new T.Vector3(...start),end:new T.Vector3(...end),radius});}
 for(let i=0;i<84;i++){
  const species=i%4,a=i*2.39996+(random()-.5)*.2,r=20+random()*19;
  const x=Math.cos(a)*r,z=Math.sin(a)*r,H=(species===1?13:9)+random()*(species===1?7:6);
  const leanX=(random()-.5)*1.2,leanZ=(random()-.5)*1.2,top=H*.86;
  const base=[x,-.28,z],end=[x+leanX,top,z+leanZ];segment(base,end,.16+random()*.14);
  const centre=y=>[x+leanX*(y+.28)/(top+.28),y,z+leanZ*(y+.28)/(top+.28)];
  if(species===0){
   // Open branching pine: broad, horizontally layered crowns.
   for(let j=0;j<9;j++){const t=j/8,y=H*(.52+.45*t),angle=j*2.4+random(),reach=(2.9-t*1.6)*(.8+random()*.35),c=centre(y-.6);
    const px=c[0]+Math.cos(angle)*reach*.65,pz=c[2]+Math.sin(angle)*reach*.65;segment(c,[px,y,pz],.045);
    pads[0].push([px,y,pz,reach,.28+random()*.18,reach*.7]);}
  }else if(species===1){
   // Tall conifer: a narrow taper and slightly drooping branch tiers.
   for(let j=0;j<10;j++){const t=j/9,y=H*(.36+t*.64),spread=3.0*(1-t)+.28,c=centre(y);
    pads[1].push([c[0],y,c[2],spread,.55,spread]);
    if(j<8){const angle=j*2.2;segment(centre(y+.4),[c[0]+Math.cos(angle)*spread*.9,y-.2,c[2]+Math.sin(angle)*spread*.9],.035);}}
  }else if(species===2){
   // Maple: irregular rounded branches, ochre foliage and a wider crown.
   for(let j=0;j<7;j++){const angle=j*2.4,y=H*(.68+random()*.3),spread=1.6+random()*1.0,c=centre(y-.9),px=x+Math.cos(angle)*(1+random()),pz=z+Math.sin(angle)*(1+random());
    segment(c,[px,y-.1,pz],.055);pads[2].push([px,y,pz,spread,.85+random()*.35,spread*.85]);}
  }else{
   // Evergreen broadleaf: a lower, full, asymmetric green crown.
   for(let j=0;j<8;j++){const angle=j*2.4,y=H*(.55+random()*.43),c=centre(y-1),spread=1.8+random()*.8,px=x+Math.cos(angle)*(1.2+random()),pz=z+Math.sin(angle)*(1.2+random());
    segment(c,[px,y,pz],.055);pads[3].push([px,y,pz,spread,1+random()*.4,spread]);}
  }
 }
 const geometry=new T.CylinderGeometry(.65,1,1,12),trunks=new T.InstancedMesh(geometry,assets.bark,segments.length),dummy=new T.Object3D(),up=new T.Vector3(0,1,0);
 segments.forEach(({start,end,radius},i)=>{const v=end.clone().sub(start);dummy.position.copy(start).add(end).multiplyScalar(.5);dummy.scale.set(radius,v.length(),radius);dummy.quaternion.setFromUnitVectors(up,v.normalize());dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix);});
 trunks.instanceMatrix.needsUpdate=true;trunks.castShadow=trunks.receiveShadow=true;group.add(trunks);
 const specs=[{pine:true,count:48,card:.85,color:'#61794d'}, {pine:true,count:48,card:.85,color:'#506b49'}, {pine:false,dense:true,count:54,card:.95,color:'#b59a65'}, {pine:false,dense:true,count:54,card:.95,color:'#728354'}];
 pads.forEach((p,i)=>assets.scatterFoliage(group,p,specs[i]));return group;
}
