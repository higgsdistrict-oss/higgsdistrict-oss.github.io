// Christmas buzzer sounds, made in code. Tunes are old carols with no copyright.
const Snd=(()=>{
  let ac,out,noise;
  const wake=()=>{if(!(window.AudioContext||window.webkitAudioContext))return null;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} // iPhone: play even with the silent switch on
    if(!ac||ac.state==='closed'){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=1.5;out.connect(g);g.connect(ac.destination);
      noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
    if(ac.state!=='running')ac.resume().catch(()=>{});return ac};
  const env=(t,d,v,a=.005)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(out);return g};
  const osc=(type,f,t,d,v,f2,a)=>{const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(env(t,d,v,a));o.start(t);o.stop(t+d+.02);return o};
  const bell=(f,t,d=.9,v=.3)=>{osc('sine',f,t,d,v);osc('sine',f*2.01,t,d*.7,v*.45);osc('sine',f*3.02,t,d*.4,v*.25);osc('sine',f*5.4,t,d*.18,v*.18)};
  const hiss=(t,d,v,type,f,q=1)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=noise;b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(env(t,d,v,.002));s.start(t,Math.random()*.4,d+.05)};
  const jing=(t,v=.35)=>{hiss(t,.16,v,'highpass',6500);[3900,4700,5600,7100].forEach(f=>osc('sine',f*(1+Math.random()*.01),t,.2,v*.16))};
  const brass=(f,t,d,v=.5)=>{const o=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=f;l.type='lowpass';l.frequency.setValueAtTime(f*2,t);l.frequency.linearRampToValueAtTime(f*6,t+.05);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.setValueAtTime(v,t+d*.75);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(l);l.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)};
  const ho=(t,f,d)=>{const o=ac.createOscillator(),e=env(t,d,1,.05);o.type='sawtooth';o.frequency.setValueAtTime(f*1.12,t);o.frequency.exponentialRampToValueAtTime(f*.86,t+d);[[430,7,1.1],[820,8,.7],[2500,9,.1]].forEach(([q,Q,v])=>{const b=ac.createBiquadFilter(),g=ac.createGain();b.type='bandpass';b.frequency.value=q;b.Q.value=Q;g.gain.value=v*1.6;o.connect(b);b.connect(g);g.connect(e)});o.start(t);o.stop(t+d+.02);hiss(t,.07,.13,'bandpass',900)};
  const N={C4:261.6,D4:293.7,E4:329.6,F4:349.2,G4:392,A4:440,B4:493.9,C5:523.3,D5:587.3,E5:659.3,F5:698.5,Fs5:740,G5:784,A5:880,B5:987.8,C6:1046.5};
  const tune=(t,notes,beat,play)=>notes.split(' ').forEach(x=>{const[n,b]=x.split(':'),l=(+b||1)*beat;play(N[n],t,l);t+=l});
  const LIST=[
    ['🛷','Sleigh Bells',t=>{for(let i=0;i<8;i++)jing(t+i*.16,i%2?.25:.42)}],
    ['🔔','Jingle Bells',t=>{tune(t,'E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:3',.15,(f,t)=>bell(f,t,.6));[0,.6,1.2,1.8].forEach(x=>jing(t+x,.18))}],
    ['🎅','Ho Ho Ho',t=>{ho(t,150,.34);ho(t+.42,140,.34);ho(t+.84,125,.62)}],
    ['🎄','Merry Christmas',t=>tune(t,'D5 G5 G5:.5 A5:.5 G5:.5 Fs5:.5 E5 E5',.24,(f,t)=>bell(f,t,.7))],
    ['⛪','Church Bells',t=>[659.3,587.3,523.3,392].forEach((f,i)=>bell(f/1.5,t+i*.36,1.7,.4))],
    ['🎉','Cracker Bang',t=>{for(let i=0;i<9;i++)hiss(t+i*.035,.03,.18,'highpass',2500);hiss(t+.36,.45,1.3,'lowpass',2200);osc('square',170,t+.36,.22,.6,45);[0,1,2,3].forEach(i=>bell(1318+i*262,t+.55+i*.07,.4,.14))}],
    ['🎺','Christmas Trumpet',t=>tune(t,'C5:1.5 B4:.5 A4:.5 G4:1.5 F4:.5 E4 D4 C4:2',.2,brass)],
    ['🌿','Deck the Halls',t=>tune(t,'G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5:1.5',.19,(f,t)=>{osc('triangle',f,t,.4,.45);bell(f*2,t,.3,.1)})],
    ['🎁','Music Box',t=>tune(t,'G5:1.5 A5:.5 G5 E5:3 G5:1.5 A5:.5 G5 E5:3',.17,(f,t)=>bell(f*2,t,.8,.26))],
    ['🦌','Reindeer Trot',t=>{for(let i=0;i<8;i++){osc('sine',i%2?620:880,t+i*.15,.07,.8,i%2?420:600);if(i%2===0)jing(t+i*.15,.22)}}],
    ['🐦','Robin Song',t=>[0,.13,.26,.5,.6,.7,.95].forEach((x,i)=>osc('sine',[2600,3100,2800,3600,3200,3900,3000][i],t+x,.12,.7,[3400,2500,3700,2900,4100,3000,4300][i]))],
    ['✨','Elf Magic',t=>{for(let i=0;i<14;i++)bell(523.3*Math.pow(2,[0,2,4,7,9][i%5]/12+Math.floor(i/5)),t+i*.055,.5,.2);bell(4186,t+.8,.9,.15)}],
    ['⛄','Snowman Boing',t=>[0,.42,.72].forEach((x,i)=>{const d=.4-i*.08,o=osc('triangle',150+i*50,t+x,d,.7,520+i*130),l=ac.createOscillator(),g=ac.createGain();l.frequency.value=26;g.gain.value=45;l.connect(g);g.connect(o.frequency);l.start(t+x);l.stop(t+x+d)})],
    ['❄️','Falling Snow',t=>{for(let i=0;i<12;i++)bell(3136*Math.pow(2,-[0,3,5,7,10][i%5]/12-Math.floor(i/5)),t+i*.085,.8,.17)}],
    ['📯','Sleigh Horn',t=>{[[0,.3,1],[.36,.75,1.335]].forEach(([x,d,m])=>[220,277.2,329.6].forEach(f=>brass(f*m,t+x,d,.22)))}],
    ['🚂','Toy Train',t=>{[[0,.28],[.36,.6]].forEach(([x,d])=>[622,740,932].forEach(f=>osc('triangle',f,t+x,d,.28,f*.97,.03)));for(let i=0;i<5;i++)hiss(t+1+i*.12,.09,.5,'bandpass',1100,.8)}],
    ['🦃','Turkey Gobble',t=>{for(let i=0;i<11;i++){const f=760+Math.sin(i*.6)*170;osc('sawtooth',f*1.35,t+i*.07,.062,.75,f*.62)}}],
    ['🚪','Christmas Doorbell',t=>{bell(659.3,t,.9,.45);bell(523.3,t+.45,1.3,.45);[0,.14,.28].forEach(x=>osc('sine',190,t+1.15+x,.08,1,90))}]
  ];
  return{wake,list:LIST.map(([icon,name])=>({icon,name})),play(i){try{const s=LIST[i];if(s&&wake())s[2](ac.currentTime+.02)}catch(e){}},render(i,Off){ac=Off;out=Off.destination;noise=Off.createBuffer(1,Off.sampleRate,Off.sampleRate);const d=noise.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;LIST[i][2](.02)}};
})();
