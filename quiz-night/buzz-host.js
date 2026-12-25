// Quiz master side of the phone buzzers. If the internet stops, the quiz itself still works.
const BZ={st:null,up:false,net:null,seen:'',want:{mode:'lobby',key:''},
  on:()=>!!S.room,
  link:()=>new URL('buzz.html?r='+S.room.code,location.href.split('#')[0]).href,
  start(){const A='ABCDEFGHJKLMNPRSTUVWXYZ';S.room={code:[...crypto.getRandomValues(new Uint8Array(4))].map(x=>A[x%A.length]).join(''),key:rndHex(16)};S.gone=[];save();BZ.open()},
  open(){if(BZ.net)BZ.net.stop();BZ.st=null;BZ.up=false;if(!S.room)return;
    BZ.net=connect(()=>`/r/${S.room.code}?key=${S.room.key}`,{up:on=>{if(on!==BZ.up){BZ.up=on;BZ.draw()}},msg:BZ.msg})},
  stop(){if(BZ.net){BZ.net.send({t:'end'});const n=BZ.net;setTimeout(()=>n.stop(),300);BZ.net=null}S.room=null;S.teams.forEach(t=>delete t.p);BZ.st=null;BZ.up=false},
  msg(m){if(m.t==='welcome'){(S.gone||[]).forEach(p=>BZ.net.send({t:'kick',p}));BZ.net.send({t:'mode',...BZ.want});return}
    if(m.t==='badkey'){BZ.start();return}
    if(m.t==='noroom'){BZ.open();return}
    if(m.t!=='state')return;
    const gone=S.gone=(S.gone||[]).filter(p=>m.players.some(x=>x.p===p));m.players=m.players.filter(x=>!gone.includes(x.p));BZ.st=m;
    for(const x of m.players){let t=S.teams.find(t=>t.p===x.p);if(!t){t=S.teams.find(t=>!t.p&&t.name.toLowerCase()===x.name.toLowerCase());if(t)t.p=x.p;else S.teams.push(t={id:S.nid++,name:x.name,pts:0,p:x.p})}t.name=x.name}
    save();const f=BZ.first(),k=f?m.key+m.n:'';if(f&&k!==BZ.seen){Snd.play(f.snd);lastTap=Date.now()-30}BZ.seen=k;BZ.draw()},
  // who pressed first, only for the question on this screen
  first(){const m=BZ.st;if(!BZ.on()||!m||m.mode!=='q'||m.key!==BZ.want.key||!m.first)return null;const x=m.players.find(x=>x.p===m.first),t=x&&S.teams.find(t=>t.p===x.p);return t?{...x,id:t.id}:null},
  sync(mode,key=''){if(mode===BZ.want.mode&&key===BZ.want.key)return;BZ.want={mode,key};if(BZ.net)BZ.net.send({t:'mode',mode,key})},
  wrong(){if(BZ.st&&BZ.net)BZ.net.send({t:'wrong',n:BZ.st.n})},
  kick(p){if(p&&S.room){(S.gone=S.gone||[]).push(p);if(BZ.net)BZ.net.send({t:'kick',p})}},
  icon:t=>{const x=t.p&&BZ.st&&BZ.st.players.find(x=>x.p===t.p);return x?`<img class="bi" src="art/b${x.snd}.webp" alt="">`:''},
  draw(){const a=document.activeElement;if(a&&a.id==='nm')return;quiet=true;render();quiet=false},
  // the line above the buttons on a question
  bar(){if(!BZ.on())return'';if(!BZ.up)return'<p class="bz off">Buzzers are reconnecting. You can carry on.</p>';const f=BZ.first();return f?`<p class="bz hit"><img class="bi" src="art/b${f.snd}.webp" alt="">${esc(f.name)} pressed first</p>`:'<p class="bz">Waiting for a buzzer...</p>'},
  page(){if(!S.room)return `${top_('','Home')}<div class="card in">${pic('buzz','top')}<h1>Phone buzzers</h1><ol class="how"><li>Players scan a code with their phone camera.</li><li>They type a name and choose a Christmas buzzer.</li><li>Your screen shows who pressed first.</li></ol><p style="margin-top:18px;color:var(--soft)">Every phone needs the internet for this.</p></div><div class="acts"><button class="btn" data-bz="start">Make the code</button></div>`;
    const ps=BZ.st?BZ.st.players:[];return `${top_('','Home',BZ.up?`${ps.length} joined`:'Connecting...')}<h1>Scan to join</h1><p class="lead" style="margin-bottom:12px">Players open the phone camera and point it at this code.</p>
    <div class="qr">${qrSvg(BZ.link())}</div><button class="btn" data-bz="play">Everyone is in. Choose a quiz</button>
    <h2 style="margin:22px 0 10px">Players</h2>${ps.length?`<div class="list">${ps.map(x=>{const t=S.teams.find(t=>t.p===x.p);return `<div class="row"><img class="ic" src="art/b${x.snd}.webp" alt=""><span class="t"><strong>${esc(x.name)}</strong><small>${x.on?Snd.list[x.snd].name:'Phone is asleep or offline'}</small></span><button class="x2" ${t?`data-del="${t.id}"`:''} aria-label="Remove ${esc(x.name)}">×</button></div>`}).join('')}</div>`:'<p class="lead">Nobody yet. Names appear here when players join.</p>'}
    <button class="btn alt" style="margin-top:16px" data-bz="share">Send the link instead</button><button class="btn alt" style="margin-top:10px" data-bz="stop">Turn the buzzers off</button>`},
  tap(a){if(a==='start'){BZ.start();render()}else if(a==='play')go('');
    else if(a==='stop')ask('Turn the buzzers off?','Every player loses their buzzer. The scores stay.','Turn off',()=>BZ.stop());
    else if(a==='wrong'){if(!BZ.up)return;BZ.wrong();const id=location.hash.slice(3);if(location.hash.startsWith('#r/')&&ROUNDS[id].emoji&&S.steps[id]%2===0){S.steps[id]--;save();render()}}
    else if(a==='share'){const u=BZ.link();if(navigator.share)navigator.share({title:'Christmas buzzer',url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>{$('[data-bz=share]').textContent='Link copied'}).catch(()=>{})}}
};
let quiet=false;
