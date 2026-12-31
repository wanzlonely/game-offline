// sprite, suara
const SPR=[];let acc=0,AC;
function bake(){const main=x;for(let k=0;k<5;k++)SPR[k]=[0,1].map(flash=>Array.from({length:8},(_,i)=>{const c=document.createElement('canvas');c.width=360;c.height=288;x=c.getContext('2d');x.scale(1.2,1.2);paint({k,x:140,y:120,r:50,ph:i*Math.PI/4-time*6,hit:flash,hp:1,max:1});return c}));x=main}
function sfx(f,len,vol,type='square',to=f/2){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len)}
addEventListener('pointerdown',()=>{AC??=new AudioContext();AC.resume()});