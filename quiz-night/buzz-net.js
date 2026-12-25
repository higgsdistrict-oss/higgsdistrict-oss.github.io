// A connection that repairs itself: after sleep, a call, or lost Wi-Fi.
const BUZZ_HOST=/^(127\.0\.0\.1|localhost)$/.test(location.hostname)?'ws://127.0.0.1:8799':'wss://quiz-buzz.higgs-district.workers.dev';
const rndHex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');
function connect(path,on){let ws,stopped=false,wait=400,timer,seen=0;
  const open=()=>{clearTimeout(timer);if(stopped)return;if(ws){ws.onclose=ws.onmessage=ws.onopen=null;try{ws.close()}catch(e){}}
    const w=ws=new WebSocket(BUZZ_HOST+path());seen=Date.now();
    w.onopen=()=>{seen=Date.now()};
    w.onmessage=e=>{seen=Date.now();if(e.data==='pong')return;let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.t==='welcome'){wait=400;on.up(true)}on.msg(m)};
    w.onclose=()=>{on.up(false);if(!stopped){timer=setTimeout(open,wait);wait=Math.min(wait*1.7,5000)}}};
  setInterval(()=>{if(stopped||document.hidden)return;if(Date.now()-seen>13000){on.up(false);open()}else if(ws.readyState===1)ws.send('ping')},5000);
  const back=()=>{if(!stopped&&!document.hidden){if(ws.readyState!==1){wait=400;open()}else{try{ws.send('ping')}catch(e){}const t=Date.now();setTimeout(()=>{if(!stopped&&seen<t){on.up(false);open()}},2500)}}};
  document.addEventListener('visibilitychange',back);addEventListener('online',back);addEventListener('pageshow',back);open();
  return{send:m=>{if(ws&&ws.readyState===1){ws.send(JSON.stringify(m));return true}return false},stop:()=>{stopped=true;clearTimeout(timer);try{ws.close()}catch(e){}}}}
