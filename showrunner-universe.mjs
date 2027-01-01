import fs from "node:fs";
import path from "node:path";
const dist = path.resolve("dist");
const index = path.join(dist,"index.html");
for (const p of ["the-story.html","team-desk.html","pembroke-acquisition.html"]) {
 const from=path.resolve(p);
 if(!fs.existsSync(from))throw new Error("Required unified Story source missing: "+p);
 fs.copyFileSync(from,path.join(dist,p));
}
if(!fs.existsSync(index))throw new Error("Canonical site missing");
let html=fs.readFileSync(index,"utf8");
const css='<style id="cc-one-story-style">'+
'#page-project #project-story,#page-project #project-partners{display:none!important}'+
'#page-project .cc-one-story-in-project{display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between;padding:25px 28px;margin:24px 0;border:1px solid rgba(255,196,77,.45);border-left:4px solid #ffc44d;border-radius:16px;background:linear-gradient(115deg,rgba(108,26,45,.62),rgba(12,17,31,.94));color:#fff}'+
'#page-project .cc-one-story-in-project h2{font-size:clamp(22px,3vw,36px);line-height:1.1;margin:0 0 9px;font-weight:900;color:#ffc44d}'+
'#page-project .cc-one-story-in-project p{font-size:14px;max-width:660px;line-height:1.5;margin:0;color:#f0dfe3}'+
'#page-project .cc-one-story-in-project a{background:#e54153;color:#fff;font-size:13px;font-weight:900;text-decoration:none;padding:13px 17px;border-radius:8px;white-space:nowrap}'+
'</style>';
if(!html.includes("</head>")||!html.includes("</body>"))throw new Error("Cannot attach unified Story navigation");
html=html.replace("</head>",css+"\n</head>");
const hook=[
'<script id="cc-one-story-nav">',
'(()=>{',
' const run=()=>{',
'  const primary=document.querySelector("nav[aria-label=Primary]");',
'  const p=primary?.querySelector("a.nav-link[href=\'#project\']")?.closest(".nav-item");',
'  if(p){',
'   const old=p.querySelector(".drop");',
'   old?.querySelectorAll("a").forEach(a=>{const href=a.getAttribute("href");const label=(a.textContent||"").toLowerCase();if(href==="#project-story"||href==="#project-partners"||href==="/production-universe.html"||label.includes("production universe")||label.includes("story + economic engine")||label.includes("partner lanes"))a.remove()});',
'   for(const info of [{url:"https://carnival-careers-os.floot.app/coordination",label:"Development Calendar"},{url:"/team-desk.html",label:"Private Team Desk"}]){if(old&&!old.querySelector("a[href=\'"+info.url+"\']")){const x=document.createElement("a");x.href=info.url;x.textContent=info.label;old.appendChild(x)}}',
'   if(!primary.querySelector("[data-cc-one-story]")){const div=document.createElement("div");div.className="nav-item";div.setAttribute("data-cc-one-story","");const a=document.createElement("a");a.className="nav-link";a.href="/the-story.html";a.textContent="Story";div.appendChild(a);p.insertAdjacentElement("beforebegin",div)}',
'  }',
'  const mobile=document.getElementById("mobilePanel");',
'  if(mobile){',
'   [...mobile.querySelectorAll("a")].filter(a=>{const h=a.getAttribute("href");const t=(a.textContent||"").toLowerCase();return h==="/production-universe.html"||h==="#project-story"||h==="#project-partners"||t==="the production universe"||t==="story + economic engine"||t==="partner lanes"}).forEach(a=>a.remove());',
'   if(!mobile.querySelector("[data-cc-one-story-mobile]")){const p=mobile.querySelector("a[href=\'#project\']");if(p){const a=document.createElement("a");a.href="/the-story.html";a.textContent="Story";a.setAttribute("data-cc-one-story-mobile","");p.insertAdjacentElement("beforebegin",a)}}',
'  }',
'  const project=document.querySelector("#page-project main.project-wrap");',
'  if(project&&!project.querySelector(".cc-one-story-in-project")){project.insertAdjacentHTML("afterbegin",\'<section class="cc-one-story-in-project"><div><h2>One story. Every industry.</h2><p>Follow the featured woman, family, development, commerce, filming, music, travel and economics in one smooth journey.</p></div><a href="/the-story.html">Read the full story ↗</a></section>\')}',
' };',
' if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();',
'})();',
'</script>'
].join("\n");
html=html.replace("</body>",hook+"\n</body>");
// Final public financial-packet reconciliation for the Pembroke swap.\n// A C$860K acquisition-price difference does not prove any NOI or refinancing increase.\nhtml=html.replaceAll("2422 Queen","109 Pembroke");\nhtml=html.replaceAll("C$22,467,050","C$21,607,050");\nhtml=html.replaceAll("C$26,781,320","C$25,921,320");\nhtml=html.replaceAll("C$24,805,551","C$23,945,551");\nhtml=html.replace("current working control. Current named components include 109 Pembroke","illustrative carryover after a C$860,000 purchase-price reduction, pending re-underwriting. Current named components include 109 Pembroke");\nhtml=html.replace("For Queen to cover the entire Tournament subsidy independently, its annual debt payments and additional reserves would need to fit within the remaining C$67,849. Otherwise the PATH, East Bayfront or other verified portfolio income must supply the difference.","Pembroke has no verified NOI or independent Tournament subsidy capacity. Require rent roll, T12, DSCR and approved financing before allocating any operating surplus.");\n
// Creator links stay on the existing Show route. Only link to public originals.
const sources = `Scope Caribbean|Caribbean talent directory|www.scopecaribbean.com/talent/
Joybonline|Travel, beauty and everyday life|www.joybonline.com/
Creator Camp|Independent film and festival videos|www.youtube.com/@creatorcamps
FilmmakersWorld|Behind the camera|www.youtube.com/channel/UCEqzDUxA3AorMICyvNXS9uQ
MOFILM|Short films for brands|www.mofilm.com/work
Tongal|How audiences rediscovered Mole Man|tongal.com/blog/news/mole-man-finds-a-new-generation-of-fans-after-viral-rediscovery
Stage 32|Making a first short film in five weeks|www.stage32.com/blog/from-idea-to-laurel-how-i-wrote-directed-produced-my-first-short-film-in-5-weeks-4164
Passionfroot|Creators on Air interviews|podcasts.apple.com/us/podcast/creators-on-air/id1632214128
AIR Media-Tech|How a DIY channel reached new viewers|air.io/en/creators-spotlight/how-a-home-diy-channel-earned-74951-in-six-months-on-msn
Bobby Media|Filmmaker Agency roster|www.youtube.com/@thebobbymedia/videos
James Reader|Filmmaker Agency roster|www.youtube.com/@JamesReader/videos
Monarch and Rosa|NAM Network creators|youtube.com/@monarchandrosa
Renzara Creative|Campaigns from Nigeria|www.renzaracreative.com/#work
Diglancers|African creator campaigns|diglancers.com/case-studies/
Colossal Influence|Treacle Tatts and Aura|www.colossalinfluence.com/treacle-tatts-aura-creator-partnership-case-study/
UGC Era|Product videos and campaign results|ugcera.com/case-studies/
Merpara|Creator campaign portfolio|www.merpara.com/work
Rift Agency|Branded video portfolio|rift-agency.com/work
Onside Collective|Talent directory|onsidecollective.com/talent/
Cloutara|Gaming campaign with Nilo|www.cloutara.agency/case-studies/nilo/
Cherry Pick Talent|Latest agency posts|www.instagram.com/cherrypicktalent/
Untamed Agency|Multicultural creator features|www.instagram.com/untamedagencyla/
Nomis Talent|Latest agency posts|www.instagram.com/nomistalent/`.split("\n").map(line=>line.split("|"));
const cards = sources.map(([name,topic,url])=>{
  const id = "watch-"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-");
  return `<article id="${id}"><a class="outbound" data-lane="creator" href="https://${url}" target="_blank" rel="noopener">${name} ↗<small>${topic}</small></a><button type="button" aria-label="Copy Carnival Careers link for ${name}">Copy link</button></article>`;
});
// Public portfolio URLs only. Never insert unvalidated text into the inline script.
const handles=fs.readFileSync("creator-portfolios.txt","utf8").trim().split(/\s+/);
if(handles.some(h=>!/^[a-zA-Z][a-zA-Z._-]{1,64}$/.test(h)) || new Set(handles.map(h=>h.toLowerCase())).size!==handles.length)throw new Error("Invalid or duplicate creator handle");
const hub = `<section id="creator-picks" aria-labelledby="cc-picks-title">
<style>
#creator-picks{background:#201525;color:white;padding:clamp(18px,4vw,42px);border-radius:24px;margin:0 0 28px;scroll-margin-top:125px}
#creator-picks h2{color:white;font-size:clamp(28px,4vw,48px);margin:0 0 10px;line-height:1.1}
#creator-picks p{font-size:16px;line-height:1.55;color:#eee6f2;margin:10px 0 18px}
#creator-picks a,#creator-picks summary{color:#ffd15d;font-weight:800;cursor:pointer}
#creator-picks summary{padding:16px 0 4px}
#creator-picks .pick-grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));margin-top:16px}
#creator-picks article{border:1px solid #ffffff40;padding:16px;border-radius:16px;scroll-margin-top:130px;display:flex;flex-direction:column;align-items:start;gap:8px}
#creator-picks article:target{outline:3px solid #31d7b0}
#creator-picks article a{font-size:19px;text-decoration:none}
#creator-picks a:hover{text-decoration:underline}
#creator-picks small{display:block;color:white;font-size:15px;font-weight:400;line-height:1.45;margin-top:5px}
#creator-picks button{background:none;color:#66ebce;cursor:pointer;border:0;text-decoration:underline;padding:10px 0;font-size:14px;margin-top:auto}
</style>
<h2 id="cc-picks-title">Diaspora watch</h2>
<p>Caribbean culture, Black creators and stories from across the diaspora.</p>
<div id="creator-player">
<style>
#creator-player{scroll-margin-top:125px;margin:18px auto 28px}
#creator-player .screen{display:grid;grid-template-columns:minmax(0,2fr) minmax(240px,1fr);gap:16px}
#creator-player iframe{display:block;width:100%;height:auto;min-height:200px;aspect-ratio:16/9;border:0;background:black;border-radius:12px}
#creator-player .queue{overflow:auto;max-height:440px;border:1px solid #ffffff40;border-radius:12px}
#creator-player .queue button{display:block;width:100%;padding:14px;text-align:left;text-decoration:none;border-bottom:1px solid #ffffff25;color:#fff;line-height:1.4;white-space:normal}
#creator-player .queue button[aria-pressed=true]{background:#412e4a;box-shadow:inset 4px 0 #ffd15d}
#creator-player .queue button:hover{background:#513959}
#creator-player b{display:block;color:#ffd15d}
#creator-player h3{font-size:20px;color:white;margin:14px 0;line-height:1.3}
#creator-player .actions{display:flex;gap:16px;align-items:center;flex-wrap:wrap;font-size:14px}
@media(max-width:800px){#creator-player .screen{grid-template-columns:minmax(0,1fr)}#creator-player .queue{max-height:225px}}
</style>
<p id="cc-rank">Creator picks</p><div class="screen">
<div><iframe title="Creator video" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
<h3 aria-live="polite"></h3>
<div class="actions"><button type="button" id="cc-next-film">Next video →</button><button type="button" id="cc-share-film">Copy link</button><a target="_blank" rel="noopener">Open on YouTube ↗</a></div></div>
<div class="queue" role="group" aria-label="Choose a video"></div></div>
<style>
#cc-headlines{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:24px;margin:24px 0}
#cc-headlines a{display:block;padding:13px 0;border-top:1px solid #ffffff35;color:white;font-weight:600;text-decoration:none;line-height:1.45;overflow-wrap:anywhere}
#cc-headlines small,#creator-player #cc-rank{color:#66ebce;font-size:14px}
</style>
<div id="cc-headlines"><section><h3>Spiritual life</h3><div></div></section><section><h3>Ideas shaping tomorrow</h3><div></div></section></div>
<script>
(()=>{
 const archive=[["3Lc8i6FCnA4","Trini Jungle Juice","Kes at Trinidad Carnival 2026"],["KnLhT7CbJyI","Julie Mango","Living in Jamaica • Comedy sketches"],["RjGbWRyXY1s","Wode Maya","Building bridges across the African diaspora"],["MAerst5LZxM","Bobby Media","How to Film Soccer Cinematically"],["HQ29GAYa_Jk","Creator Camp","Movies That Make You Feel Something"],["Pu1pQiIcW2M","filmmakersworld","Twisters Movie - Exclusive behind the scenes"],["ZcDdt0i7I5E","James Reader","I Wanted These Photos to Feel Like a Movie"],["qNzHvGqYfzk","Creator Camp","We Tried Touring a Movie Like a Band for 30 Days | Two Sleepy People"],["AEZl5nWzNkE","Bobby Media","How to Film Basketball Cinematically"],["xsRcq1W1kUU","filmmakersworld","Behind the scenes of “WINGS & WHEELS” ⚡️ Where sky and earth meld into one."],["rlqwiLE0iZA","Creator Camp","How The Next $100M Filmmakers Are Coming From Youtube | Kane Parsons & Wesley Wang At Camp Film Fest"],["jmgqkm2oU5I","MonarchAndrosa","STARDEW VALLEY: FIGHT FOR THE BRAINCELL"],["ZbIbDPy9iig","filmmakersworld","Constellation Live with director Michelle MacLaren, dop Markus Forderer, and Martin Goeres. Part1"],["2CarnN9SNZM","James Reader","Ranking Every Canon RF Lens Under £1,000"],["9BuCnF8LFWA","James Reader","DxO PhotoLab 10 Finally Adds What I've Been Waiting For"],["sj4wfgf9Xis","James Reader","Did Hasselblad Just Release a Masterpiece? – XCD 65E"],["k9EHieAE4No","James Reader","Canon RF 45mm F1.2 – The Honeymoon Is Over (1 Year Later)"],["gO5l4gRRo5k","James Reader","I Switched To The Sony FX5 For A Week (Canon User)"],["upQJQvZmzMw","Creator Camp","Two Sleepy People | TEASER"],["xI3pH4X1ZcU","Creator Camp","Two Sleepy People | Official Trailer (2026)"],["8HHjL-qzB4w","Creator Camp","Walking Away From the Dream Job..."],["cVlhE3DmjlY","MonarchAndrosa","LUCKIEST APOCALYPSE 3 GAME EVER | Phasmophobia Hardest In-Game Challenge Full Playthrough"],["QiodBLh6SeE","MonarchAndrosa","Phasophobia is broken by Alan Wake"],["6S-Zg34ndws","MonarchAndrosa","THE BURP OF DEATH - Phasmophobia"],["TI1jmTUSS2A","Bobby Media","Cinematic Soccer Short | Sony Fx6"],["Ygv6yce0l2o","Bobby Media","Cinematic Soccer Short | Sony Fx6"],["Sq6Y2Pbbb1U","Bobby Media","The Sports Videography Gear I Recommend"],["Gycg-LY45wk","Bobby Media","Camera Operation for Sports Videography"],["_ftggNGLJbA","filmmakersworld","Cine Gear 2024 - Live with Ted Sim, President of Aputure - part.2"],["ZqaymmUo8Bc","filmmakersworld","Cine Gear 2024 - Live with Ted Sim, President of Aputure - part.1"],["Hj8kbPJjWro","filmmakersworld","Constellation Live with director Michelle MacLaren, dop Markus Forderer, and Martin Goeres. Part2"]];
 const box=document.getElementById('creator-player'), frame=box.querySelector('iframe'), queue=box.querySelector('.queue');
 let current=0,visible=false,films=archive.slice(),locked=false;
 const sharedClip=new URLSearchParams(location.search).get('clip');
 const lists=box.querySelectorAll('#cc-headlines section div');
 const status=document.getElementById('cc-rank');
 function mount(){
   if(visible && box.closest('.page').classList.contains('active')){
     const url='https://www.youtube-nocookie.com/embed/'+films[current][0]+'?playsinline=1';
     if(frame.src!==url)frame.src=url;
   }
 }
 function select(i,focus=false){
   if(focus)locked=true;current=i;
   const [id,name,title]=films[i];
   frame.title=name+' — '+title;
   box.querySelector('h3').textContent=frame.title;
   box.querySelector('a').href='https://www.youtube.com/watch?v='+id;
   Array.from(queue.children).forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===i)));
   const item=queue.children[i];
   queue.scrollTop+=item.getBoundingClientRect().top-queue.getBoundingClientRect().top-1;
   mount();
   if(focus){box.scrollIntoView({block:'start'});frame.focus({preventScroll:true})}
 }
 function render(){queue.replaceChildren();films.forEach((row,i)=>{
   const btn=document.createElement('button'),label=document.createElement('b');
   btn.type='button';label.textContent=(i+1)+' / '+row[1];
   btn.append(label,document.createTextNode(row[2]));btn.onclick=()=>select(i,true);queue.append(btn);
 });
 }
 const stamp=t=>new Date(t).toLocaleString('en-CA',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
 const valid=id=>typeof id==='string'&&id.length===11&&/^[a-zA-Z0-9_-]+$/.test(id);
 function headlines(i,items,time){
   const list=lists[i];list.replaceChildren();
   for(const item of items){
     if(!item.url.startsWith('https://news.google.com/'))continue;
     const a=document.createElement('a'),date=document.createElement('small');
     a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=item.title;
     date.textContent=stamp(item.time);a.append(date);list.append(a);
   }
   const note=document.createElement('small');
   note.textContent=list.children.length?'Checked '+stamp(time):'Headlines temporarily unavailable';
   list.append(note);
   if(!items.length){
     const a=document.createElement('a');a.href='https://news.google.com/search?q='+encodeURIComponent(i?'Caribbean OR African diaspora innovation technology':'Caribbean OR African diaspora spirituality faith');
     a.target='_blank';a.rel='noopener';a.textContent='Browse coverage on Google News ↗';list.append(a);
   }
 }
 function populate(rows,time){
   if(loaded && frame.hasAttribute('src'))locked=true;
   const previous=films[current], fresh=rows.filter(v=>valid(v.clip));
   const ranked=fresh.some(v=>v.views>0);
   status.textContent=fresh.length?(ranked?'Trending across featured channels · Views per hour, recency and cultural relevance':'Recent uploads')+' · '+stamp(time):'Creator picks';
   const next=fresh.map(v=>[v.clip,v.name,v.title]);
   const ids=new Set(next.map(r=>r[0]));
   films=next.concat(archive.filter(r=>!ids.has(r[0])));
   const wanted=locked?previous[0]:sharedClip;
   if(valid(wanted)&&!films.some(r=>r[0]===wanted))films.push(locked?previous:[wanted,'YouTube','Shared video']);
   render();select(Math.max(0,films.findIndex(r=>r[0]===wanted)));
 }
 let busy=false,loaded=false;
 populate([],0);lists.forEach((_,i)=>headlines(i,[],0));
 async function refresh(){
   if(busy||document.hidden)return;busy=true;
   try{
     const response=await fetch('/api/diaspora',{signal:AbortSignal.timeout(9500)});
     if(!response.ok)throw Error();
     const data=await response.json();
     if(data.clips.length||!loaded){populate(data.clips,data.updated);loaded=true}
     else status.textContent='Previous video picks · Refresh delayed';
     lists.forEach((_,i)=>headlines(i,data.stories[i],data.updated));
   }catch{status.textContent='Saved video picks · Refresh delayed'}
   finally{busy=false}
 }
 window.addEventListener('blur',()=>{if(document.activeElement===frame)locked=true});
 refresh();setInterval(refresh,900000);document.addEventListener('visibilitychange',refresh);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){mount();const item=queue.children[current];queue.scrollTop+=item.getBoundingClientRect().top-queue.getBoundingClientRect().top-1}},{rootMargin:'200px'}).observe(box);
 new MutationObserver(()=>{if(!box.closest('.page').classList.contains('active'))frame.removeAttribute('src');else mount()}).observe(box.closest('.page'),{attributes:true,attributeFilter:['class']});
 box.querySelector('#cc-next-film').onclick=()=>select((current+1)%films.length,true);
 box.querySelector('#cc-share-film').onclick=async e=>{
   const btn=e.currentTarget,url=new URL('/',location.origin);
   url.searchParams.set('clip',films[current][0]);url.searchParams.set('utm_source','creator_share');url.hash='creator-player';
   try{await navigator.clipboard.writeText(url.href);btn.textContent='Copied!';setTimeout(()=>btn.textContent='Copy link',1800)}catch{prompt('Copy video link',url.href)}
 };
})();
</script></div>
<a href="https://www.youtube.com/@famstreet3162" class="outbound" data-lane="fam-street" target="_blank" rel="noopener">Watch Fam Street on YouTube ↗</a>
<p>Look for new Carnival Careers collaborations here after release. Use “Copy link” to share a pick on this page.</p>
<div class="pick-grid">${cards.slice(0,3).join("")}</div>
<details><summary>Explore ${cards.length-3} more picks</summary><div class="pick-grid">${cards.slice(3).join("")}</div></details>
<div id="creator-directory">
<style>
#creator-directory{margin-top:26px;border-top:1px solid #ffffff50;padding-top:24px;scroll-margin-top:126px;color:white}
#creator-directory h3{color:white;margin:0;font-size:clamp(22px,3vw,34px)}
#creator-directory input{padding:12px 14px;border-radius:12px;color:#201525;background:white;border:0;width:100%;box-sizing:border-box;font-size:16px}
#creator-directory .pick-grid article{min-width:0;overflow-wrap:anywhere}
#creator-directory .pager{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:10px 0}
#creator-directory .pager button{border:1px solid #ffffff60;border-radius:20px;text-decoration:none;padding:10px 15px;margin:0}
#creator-directory button:disabled{opacity:.5;cursor:default}
</style>
<h3>${handles.length.toLocaleString("en-US")} creator portfolios</h3>
<p>Find filmmakers and studios by their Tongal handles. Each link opens a public portfolio on Tongal.</p>
<label for="pick-search">Search portfolios</label>
<input id="pick-search" type="search" placeholder="Try a name, studio or films" maxlength="80" autocomplete="off">
<div class="pager"><button type="button" id="pick-back">Previous</button><button type="button" id="pick-next">Next</button><button type="button" id="pick-random">Surprise me</button><span id="pick-total" aria-live="polite"></span></div>
<div class="pick-grid" id="pick-results"></div>
</div>
<script>
(()=>{
 const handles=${JSON.stringify(handles.join(" "))}.split(" ");
 const get=id=>document.getElementById(id);
 const search=get("pick-search"),grid=get("pick-results"),back=get("pick-back"),next=get("pick-next");
 const clean=s=>s.toLowerCase().replace(/[^a-z]/g,"");
 let start=0, list=handles;
 const size=12;
 function display(){
   const last=Math.min(start+size,list.length);
   back.disabled=start===0;next.disabled=last>=list.length;
   get("pick-total").textContent=list.length?(start+1)+"–"+last+" of "+list.length.toLocaleString("en-US"):"No matches. Try a shorter name.";
   grid.replaceChildren();
   for(const handle of list.slice(start,last)){
     const card=document.createElement("article"),link=document.createElement("a"),copy=document.createElement("button");
     card.id="portfolio-"+handle;
     link.href="https://tongal.com/portfolio/"+encodeURIComponent(handle);
     link.target="_blank";link.rel="noopener";link.textContent=handle+" ↗";
     copy.type="button";copy.textContent="Copy link";copy.setAttribute("aria-label","Copy Carnival Careers link for "+handle);
     card.append(link,copy);grid.append(card);
   }
 }
 const shared=new URLSearchParams(location.search).get("portfolio");
 if(location.hash==="#creator-directory" && handles.includes(shared)){
   list=[shared,...handles.filter(h=>h!==shared)];
 }
 search.oninput=()=>{
   const term=clean(search.value);
   list=term?handles.filter(h=>clean(h).includes(term)):handles;
   start=0;display();
 };
 back.onclick=()=>{start=Math.max(0,start-size);display()};
 next.onclick=()=>{if(start+size<list.length)start+=size;display()};
 get("pick-random").onclick=()=>{start=Math.floor(Math.random()*Math.ceil(list.length/size))*size;display()};
 display();
})();
</script>
<script>
(()=>{
 const root=document.getElementById("creator-picks");
 function reveal(){
   const card=document.getElementById(location.hash.slice(1));
   if(card && root.contains(card) && card.closest("details"))card.closest("details").open=true;
 }
 // The existing show intro is inserted after routing and can shift deep links.
 function land(){
   reveal();
   const target=document.getElementById(location.hash.slice(1));
   if(!target || !root.contains(target))return;
   let active=true;
   const cancel=()=>{active=false};
   const events=["wheel","touchstart","pointerdown","keydown"];
   events.forEach(type=>window.addEventListener(type,cancel,{passive:true}));
   for(const delay of [250,950,1800])setTimeout(()=>{
     if(active && location.hash==="#"+target.id && Math.abs(target.getBoundingClientRect().top-130)>24)
       target.scrollIntoView({block:"start",behavior:"instant"});
     if(delay===1800)events.forEach(type=>window.removeEventListener(type,cancel));
   },delay);
 }
 reveal();window.addEventListener("DOMContentLoaded",land);window.addEventListener("hashchange",land);
 root.addEventListener("click",async e=>{
   const btn=e.target.closest("button");if(!btn||!btn.closest("article"))return;
   const url=new URL("/",location.origin);
   url.searchParams.set("utm_source","creator_share");
   url.searchParams.set("utm_medium","referral");
   url.searchParams.set("utm_content",btn.parentElement.id);
   url.hash=btn.parentElement.id;
   if(btn.parentElement.id.startsWith("portfolio-")){url.searchParams.set("portfolio",btn.parentElement.id.slice(10));url.hash="creator-directory";}
   try{await navigator.clipboard.writeText(url.href);btn.textContent="Copied!";setTimeout(()=>btn.textContent="Copy link",2000)}
   catch{prompt("Copy this link",url.href)}
 });
})();
</script></section>`;
const watchMarker='<div class="show-watch-head">';
if(!html.includes(watchMarker))throw new Error("Missing Watch Hub");
if(!html.includes('id="creator-picks"'))html=html.replace(watchMarker,()=>hub+watchMarker);
fs.writeFileSync(index,html);
const redirect='<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Story | Carnival Careers</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://carnival-careers-live-current.vercel.app/the-story.html"><meta http-equiv="refresh" content="0;url=/the-story.html"></head><body><p>Continue to <a href="/the-story.html">Story</a>.</p></body></html>';
fs.writeFileSync(path.join(dist,"production-universe.html"),redirect);
console.log("CC_ONE_STORY_READY",fs.statSync(path.join(dist,"the-story.html")).size);
