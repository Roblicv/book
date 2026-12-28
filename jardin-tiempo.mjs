// Local device time, with gradual transitions. No location or network required.
const phases=[
 [0,'noche','#101d38','#354563',.48,.22,1],
 [5,'noche','#14243d','#46526d',.5,.25,1],
 [6.25,'amanecer','#7e9fb6','#f6c49a',1.4,1.6,.25],
 [8,'dia','#76b4d9','#dfe8dc',2.4,3.3,0],
 [17,'dia','#76b4d9','#dfe8dc',2.4,3.3,0],
 [18.5,'atardecer','#697f9f','#e6b38d',1.2,1.4,.35],
 [20,'noche','#101d38','#354563',.48,.22,1],
 [24,'noche','#101d38','#354563',.48,.22,1]
];
export function gardenTime(hour){
 const h=((hour%24)+24)%24;let i=0;while(i<phases.length-2 && h>=phases[i+1][0])i++;
 const a=phases[i],b=phases[i+1],t=(h-a[0])/(b[0]-a[0]),mix=t*t*(3-2*t);
 return {phase:h>=5&&h<8?'amanecer':a[1],zenith:[a[2],b[2]],horizon:[a[3],b[3]],mix,ambient:a[4]+(b[4]-a[4])*mix,sun:a[5]+(b[5]-a[5])*mix,lamps:a[6]+(b[6]-a[6])*mix,dawn:h>=5&&h<8};
}
