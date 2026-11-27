// Free YouTube API proxy for Tuner. The key lives in the Netlify env var YT_API_KEY.
const ALLOWED={playlistItems:['part','playlistId','maxResults'],search:['part','type','maxResults','q'],videos:['part','id']};
const H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'content-type','Access-Control-Allow-Methods':'GET,OPTIONS','Content-Type':'application/json'};
const TTL=6*3600e3,PER_HOUR=60,SEARCHES_PER_DAY=70;
const cache=new Map(),hits=new Map();
let day='',searches=0;
const out=(code,msg)=>({statusCode:code,headers:{...H,'Cache-Control':'no-store'},body:JSON.stringify({error:{message:msg}})});
exports.handler=async ev=>{
 if(ev.httpMethod==='OPTIONS')return{statusCode:204,headers:H};
 const qs=ev.queryStringParameters||{},ep=qs.ep;
 if(!ALLOWED[ep])return out(400,'Unsupported request');
 const q=new URLSearchParams();
 for(const k of ALLOWED[ep])if(qs[k]!=null)q.set(k,String(qs[k]).slice(0,600));
 if(q.has('maxResults'))q.set('maxResults',String(Math.min(25,+q.get('maxResults')||10)));
 if(ep==='videos'&&(q.get('id')||'').split(',').length>50)return out(400,'Too many ids');
 const ck=ep+'?'+q.toString(),now=Date.now(),c=cache.get(ck);
 if(c&&now-c.t<TTL)return{statusCode:200,headers:{...H,'Cache-Control':'public, max-age=3600','X-Cache':'HIT'},body:c.body};
 const ip=String(ev.headers['x-nf-client-connection-ip']||ev.headers['x-forwarded-for']||'?').split(',')[0].trim();
 if(hits.size>5000)hits.clear();
 const h=hits.get(ip);
 if(!h||now-h.t>3600e3)hits.set(ip,{t:now,n:1});
 else if(++h.n>PER_HOUR)return out(429,'Too many requests from this device. Try again in an hour.');
 const today=new Date().toISOString().slice(0,10);
 if(today!==day){day=today;searches=0}
 if(ep==='search'&&++searches>SEARCHES_PER_DAY)return out(429,'Topic search limit reached for today. Picks from your channels still work.');
 const key=process.env.YT_API_KEY;
 if(!key)return out(500,'The server key is not set yet.');
 let r;
 try{r=await fetch('https://www.googleapis.com/youtube/v3/'+ep+'?'+q.toString()+'&key='+encodeURIComponent(key))}catch(e){return out(502,'Could not reach YouTube.')}
 const body=await r.text();
 if(r.ok){cache.set(ck,{t:now,body});if(cache.size>500)cache.delete(cache.keys().next().value)}
 return{statusCode:r.status,headers:{...H,'Cache-Control':r.ok?'public, max-age=3600':'no-store'},body};
};
