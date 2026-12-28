// Two concurrent decodes; selecting a frame moves its pending image to the front.
export function createPhotoLoader(T,renderer,onChange){
 const loader=new T.TextureLoader(),entries=new Map(),queue=[];let running=0,scheduled=false;
 function drain(){scheduled=false;while(running<2&&queue.length){const job=queue.shift();running++;job.state='loading';loader.load(job.item.file,texture=>{
   texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
   job.state='loaded';job.resolve(texture);running--;onChange();drain();
  },undefined,error=>{job.state='error';job.reject(error);running--;drain();});}}
 function request(item,priority=false){
  let job=entries.get(item.file);
  if(!job){job={item,state:'queued'};job.promise=new Promise((resolve,reject)=>{job.resolve=resolve;job.reject=reject;});entries.set(item.file,job);queue.push(job);}
  if(priority&&job.state==='queued'){const i=queue.indexOf(job);if(i>=0){queue.splice(i,1);queue.unshift(job);}}
  if(!scheduled){scheduled=true;queueMicrotask(drain);}return job.promise;
 }
 return {request};
}
