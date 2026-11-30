import React from 'react';
export default function ScentAir(){return <div className="scent-air" aria-hidden="true">{[0,1,2,3,4,5].map(i=><i key={i} style={{'--x':(4+i*18)+'%','--y':(14+(i*31)%70)+'%','--lag':(-i*2.3)+'s'}}/>)}</div>;}
