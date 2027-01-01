const channels=[
'UCtcLyQSf5BaF-aoKbJAEghA','UClwrpH_Np9zk8uMwnMwu8Nw','UC8p_y3iHPe-n3zRfXK2czWA',
'UCR-TEpbIvzwc55xbntjEehw','UCX4eLIPKvO4Fr9gKG5q2v5Q','UCxzOCsfOU-ZVeNYX4K8aj2g',
'UCqISR0F9-nCth-V2r4Qy75Q','UC1Ga-Hv1-dLz9zoAz81d9tA','UCeCv4yMwEj4axO4c_0Nr6ng','UC1_E8NeF5QHY2dtdLRBCCLA','UCFsB6ruUukbK9KYuPIRFH7Q'
];
const topics=['("spirituality" OR "spiritual" OR "ancestral wisdom" OR "interfaith" OR "faith" OR "meditation" OR "Rastafari" OR "Kwanzaa")','("innovation" OR "clean energy" OR "technology" OR "entrepreneurship" OR "cooperative housing" OR "future of work")'];
const audience='("Caribbean" OR "African diaspora" OR "Black community" OR "Black Canadians" OR "Jamaica" OR "Trinidad" OR "Ghana" OR "Nigeria" OR "Black churches")';
const relevance=/carnival|soca|dancehall|afrobeats|diaspora|reggae|caribbean|trinidad|jamaica|black (culture|community|canadian)|african culture|bacchanal|caribana|pan[- ]african/i;
function field(s,key){
 const v=s.split('<'+key+'>')[1]?.split('</'+key+'>')[0]||'';
 return v.replace(/^<!\[CDATA\[|\]\]>$/g,'').replace(/&(#\d+|amp|quot|apos|lt|gt);/g,(_,k)=>k[0]==='#'?String.fromCodePoint(Math.min(1114111,+k.slice(1))):({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>'})[k]).trim();
}
async function xml(url){
 try{const r=await fetch(url,{signal:AbortSignal.timeout(5500)});return r.ok?await r.text():''}catch{return ''}
}
async function videos(id,i){
 const data=await xml('https://www.youtube.com/feeds/videos.xml?channel_id='+id);
 return data.split('<entry>').slice(1).flatMap(s=>{
 const clip=field(s,'yt:videoId'),name=field(s,'name'),title=field(s,'title'),time=Date.parse(field(s,'published'));
 const hours=(Date.now()-time)/36e5,views=Number(s.match(/media:statistics views="(\d+)"/)?.[1]||0);
 const match=relevance.test(title);
 if(!/^[\w-]{11}$/.test(clip)||!name||!title||!(hours>=0&&hours<=336)||(!match&&i>=7)||/murder|shooting|killed|fatal|graphic footage/i.test(title))return [];
 return [{clip,name,title,time,views,score:(views+1)/(hours+3)*Math.pow(.5,hours/72)*(match?2:1)}];
 });
}
async function news(topic,i){
 const data=await xml('https://news.google.com/rss/search?hl=en-CA&gl=CA&ceid=CA:en&q='+encodeURIComponent((i===2?'':audience+' ')+topic+' when:14d'));
 const seen=new Set(),sources=new Set(),items=[];
 for(const s of data.split('<item>').slice(1)){
 const url=field(s,'link'),time=Date.parse(field(s,'pubDate')),title=field(s,'title'),key=title.split(' - ')[0].toLowerCase().slice(0,55),source=title.split(' - ').pop();
 if(!url.startsWith('https://news.google.com/')||!key||seen.has(key)||sources.has(source)||!(time<=Date.now()&&Date.now()-time<14*864e5))continue;
 seen.add(key);sources.add(source);items.push({url,time,title});if(items.length===4)break;
 }
 if(i===0&&!items.length)return news('(spirituality OR meditation OR interfaith OR "Black church" OR Kwanzaa OR "African spirituality")',2);
 return items;
}
module.exports=async function(req,res){
 const [sets,stories]=await Promise.all([Promise.all(channels.map(videos)),Promise.all(topics.map(news))]);
 const counts=new Map(),clips=[];
 for(const v of sets.flat().sort((a,b)=>b.score-a.score)){
 if((counts.get(v.name)||0)>=3||clips.some(x=>x.clip===v.clip))continue;
 counts.set(v.name,(counts.get(v.name)||0)+1);clips.push(v);if(clips.length===15)break;
 }
 res.setHeader('Cache-Control','public, max-age=60, s-maxage=900, stale-while-revalidate=300');
 res.status(200).json({updated:Date.now(),clips,stories});
};