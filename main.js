(function(){
/* ALIASES */
const D=document,G=i=>D.getElementById(i),C=t=>D.createElement(t),Q=s=>D.querySelectorAll(s);
/* CONSTANTS */
const K="4fe173794f9f3a073bdb725b36ec05e0",B="https://api.themoviedb.org/3",I="https://image.tmdb.org/t/p/w500",O="https://image.tmdb.org/t/p/original";
const M_GNS=[{"i":28,"n":"Action"},{"i":12,"n":"Adventure"},{"i":16,"n":"Animation"},{"i":35,"n":"Comedy"},{"i":80,"n":"Crime"},{"i":99,"n":"Documentary"},{"i":18,"n":"Drama"},{"i":10751,"n":"Family"},{"i":14,"n":"Fantasy"},{"i":36,"n":"History"},{"i":27,"n":"Horror"},{"i":10402,"n":"Music"},{"i":9648,"n":"Mystery"},{"i":10749,"n":"Romance"},{"i":878,"n":"Sci-Fi"},{"i":53,"n":"Thriller"},{"i":10752,"n":"War"},{"i":37,"n":"Western"}];
const T_GNS=[{"i":10759,"n":"Action & Adventure"},{"i":16,"n":"Animation"},{"i":35,"n":"Comedy"},{"i":80,"n":"Crime"},{"i":99,"n":"Documentary"},{"i":18,"n":"Drama"},{"i":10751,"n":"Family"},{"i":10762,"n":"Kids"},{"i":9648,"n":"Mystery"},{"i":10763,"n":"News"},{"i":10764,"n":"Reality"},{"i":10765,"n":"Sci-Fi & Fantasy"},{"i":10766,"n":"Soap"},{"i":10767,"n":"Talk"},{"i":10768,"n":"War & Politics"},{"i":37,"n":"Western"}];
const CHS=[
  {"n":"The Simpsons","u":"https://psp-tv.com/r/dasimpsons","i":"tv","m":"https://wallpapers.com/images/featured/simpsons-h3y2bvkczepf50dr.jpg"},
  {"n":"American Dad","u":"https://psp-tv.com/r/americandad","i":"flag","m":"https://images5.alphacoders.com/401/401973.jpg"},
  {"n":"South Park","u":"https://psp-tv.com/r/Northplayground","i":"mountain","m":"https://wallpapers.com/images/featured/south-park-lv4yf9kgk3jgf681.jpg"},
  {"n":"The Sopranos","u":"https://psp-tv.com/r/thesopranos","i":"cigarette","m":"https://images2.alphacoders.com/131/1310691.jpeg"},
  {"n":"Gravity Falls","u":"https://psp-tv.com/r/GravityFalls","i":"book","m":"https://images2.alphacoders.com/693/thumb-1920-693742.png"},
  {"n":"Fairly Odd Parents","u":"https://psp-tv.com/r/FairlyOddParents","i":"wand","m":"https://images7.alphacoders.com/129/1294045.jpg"},
  {"n":"Jackie Chan Adv.","u":"https://psp-tv.com/r/JackieChanAdventures","i":"fist","m":"https://static.wikia.nocookie.net/jackiechanadventures/images/8/80/Jackie_Chan_Adventures_Trio.png"},
  {"n":"Foster's Home","u":"https://psp-tv.com/r/FHFIF","i":"home","m":"https://w0.peakpx.com/wallpaper/241/69/HD-wallpaper-foster-s-home-for-imaginary-friends-bloo-mac-cartoon-networl-fosters-home-for-imaginary-friends-pink.jpg"},
  {"n":"Malcolm in the Middle","u":"https://psp-tv.com/r/MalcomITM","i":"users","m":"https://m.media-amazon.com/images/S/pv-target-images/d419eaabc5a135ae69b898c1c853c14bcc3264ed25e46154dce50de2a5d7c647.jpg"},
  {"n":"Futurama","u":"https://psp-tv.com/r/Futurama247","i":"rocket","m":"https://images5.alphacoders.com/287/thumb-1920-287617.jpg"},
  {"n":"Dexter's Lab","u":"https://psp-tv.com/r/dexterslab","i":"flask","m":"https://images2.alphacoders.com/599/59990.jpg"},
  {"n":"Breaking Bad","u":"https://psp-tv.com/r/BreakingSualCamino","i":"flask","m":"https://www.hdwallpapers.net/previews/breaking-bad-jesse-pinkman-and-walter-white-269.jpg"},
  {"n":"Star Trek","u":"https://psp-tv.com/r/StarTrek","i":"star","m":"https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/b44e8ece-b958-4673-90fc-7fc6e00feea6/d55rpot-953ec05b-646b-46c8-bdb0-7521639a8530.jpg"},
  {"n":"My Name Is Earl","u":"https://psp-tv.com/r/MyNameIsEarl","i":"list","m":"https://cdna.artstation.com/p/assets/images/images/001/908/964/large/tal-m-earl-final.jpg"},
  {"n":"PowerPuff Girls","u":"https://psp-tv.com/r/ppgtv","i":"heart","m":"https://static.wikia.nocookie.net/wallpapers/images/6/6a/Powerpuff_Girls_21.jpg"},
  {"n":"Trailer Park Boys","u":"https://psp-tv.com/r/TrailerParkBoys","i":"cigarette","m":"https://cdn.wallpapersafari.com/12/1/EI6P7o.jpg"},
  {"n":"The Office","u":"https://psp-tv.com/r/DunderMifflin","i":"briefcase","m":"https://wallpapers.com/images/hd/the-office-all-cast-poster-xv8xc3s8zws5m3tz.jpg"}
];
const MXS=[
  {"n":"MovieBlitz","u":"https://psp-tv.com/r/movieblitz","i":"film","m":"https://wallpapers.com/images/hd/movie-theater-background-2048-x-1536-9wlq655dcp63cdi8.jpg"},
  {"n":"RetroToonNet","u":"https://psp-tv.com/r/retrotoonnet","i":"ghost","m":"https://wallpapercave.com/wp/wp11621528.jpg"},
  {"n":"Sports-Tube","u":"https://psp-tv.com/r/SportsTube","i":"trophy","m":"https://cdn.digitbin.com/wp-content/uploads/Sites-to-Stream-Live-Sports.jpg"},
  {"n":"TOOB-OS","u":"https://psp-tv.com/r/toob-os","i":"gamepad","m":"https://wallup.net/wp-content/uploads/2017/11/17/212425-colorful-Apple_Inc.-window-Android_operating_system-748x421.jpg"}
];
const SRC=[
 {n:"VidSrc.to",u:(id,t,s,e)=>t=='movie'?`https://vidsrc.to/embed/movie/${id}`:`https://vidsrc.to/embed/tv/${id}/${s}/${e}`},
 {n:"VidSrc.me",u:(id,t,s,e)=>t=='movie'?`https://vidsrc.me/embed/movie?tmdb=${id}`:`https://vidsrc.me/embed/tv?tmdb=${id}&season=${s}&episode=${e}`},
 {n:"Embed.su",u:(id,t,s,e)=>t=='movie'?`https://embed.su/embed/movie/${id}`:`https://embed.su/embed/tv/${id}/${s}/${e}`},
 {n:"MultiEmbed",u:(id,t,s,e)=>`https://multiembed.mov/directstream.php?video_id=${id}&tmdb=1${t=='tv'?'&s='+s+'&e='+e:''}`},
 {n:"2Embed",u:(id,t,s,e)=>t=='movie'?`https://www.2embed.cc/embed/${id}`:`https://www.2embed.cc/embedtv/${id}&s=${s}&e=${e}`},
 {n:"PrimeSrc",u:(id,t,s,e)=>t=='movie'?`https://primesrc.me/embed/movie?tmdb=${id}`:`https://primesrc.me/embed/tv?tmdb=${id}&season=${s}&episode=${e}`}
];
/* BLURAY LOGO BASE64 */
const BLU="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAABmElEQVR4nO2a0U0DMRBE7y0gJVIClUAKoARKoARKoARKoARKoAR64iMh8U+c9W29j3zSikD2eO/O+F48m83mFf51hN+u4H19X993t6/h/Xh/vL2+7m5f48/m5fF+d/san8/3x9v17u72Nf5sXh5v17vb1/iz+fl4u97dvsa/zcvj7Xp3+xp/Ni+Pt+vd7Wv82bw83q53t6/xZ/PyeLve3b7Gn83L4+16d/safzYvj7fr3e1r/Nm8PN6ud7ev8Wfz8ni73t2+xp/Ny+Ptene7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ0i4uP98fb6uru7fQ2/3/8A2/1/s/t9tJcAAAAASUVORK5CYII=";

/* STATE */
const L=d=>d.toLocaleDateString('en-CA');
let S={t:'movies',g:null,q:'',d:L(new Date()),sx:0,v:null,td:null,p:1,tm:false,l:false};

/* APP */
window.A={
 i:()=>{
  const old = G('root-app'); if(old) old.remove();
  const r=C('div'); r.id='root-app'; D.body.appendChild(r);
  
  r.innerHTML=`<div class="head"><div class="top"><div class="brand" onclick="A.l('movies')"><img src="https://logos-world.net/wp-content/uploads/2023/05/Blockbuster-Symbol.png" onerror="this.style.display='none';this.nextElementSibling.innerText='BLOCKBUSTER'"> <span>VIDEO</span></div><div class="nav"><button class="n-btn active" onclick="A.l('movies')" id="t-movies">Movies</button><button class="n-btn" onclick="A.l('tv')" id="t-tv">Series</button><button class="n-btn" onclick="A.l('schedule')" id="t-schedule">Schedule</button><button class="n-btn" onclick="A.l('channels')" id="t-channels">Channels</button></div><input class="search" placeholder="Find a title..." onkeyup="A.s(this.value)"></div><div id="gr" class="g-row"></div></div><div id="con" class="main"></div><div id="mod" onclick="A.c()"><div class="mbox" onclick="event.stopPropagation()"><div id="mi" class="mimg"></div><div id="md" class="minf"></div></div></div><div id="vwrap"><iframe id="vf" allowfullscreen allow="autoplay"></iframe><div id="scan"><div style="color:#ffcc00;font-weight:900;margin-bottom:1rem;text-transform:uppercase;letter-spacing:2px;font-size:1.5rem">Reading Disc...</div><div style="width:300px;height:8px;background:#002868;border:2px solid #fff;border-radius:4px;overflow:hidden"><div id="sb" style="height:100%;background:#ffcc00;width:0%"></div></div><div id="stxt" style="font-family:monospace;font-size:14px;color:#8da9d4;margin-top:10px;font-weight:bold">Checking membership...</div></div><div class="p-ui"><button class="ubtn" onclick="A.x()"><i class="fa fa-eject"></i> Eject</button><div style="position:relative"><button class="ubtn" onclick="A.tm()"><i class="fa fa-server"></i> Sources</button><div id="sm" class="src-m">${SRC.map((s,i)=>`<button class="src-i" onclick="A.ss(${i})" id="src-${i}">${s.n}</button>`).join('')}</div></div></div></div>`;
  A.l('movies');
  r.onscroll=A.sc;
  let t; const h=()=>{D.body.classList.remove('ui-off');clearTimeout(t);if(D.body.classList.contains('watch'))t=setTimeout(()=>D.body.classList.add('ui-off'),3000)};
  ['mousemove','click','keydown'].forEach(e=>window.addEventListener(e,h));
 },
 l:(t)=>{
  S.t=t;S.g=null;S.q='';S.p=1;S.tm=false;S.l=false;
  Q('.n-btn').forEach(b=>b.classList.toggle('active',b.id=='t-'+t));
  G('con').innerHTML='<div class="load-scr"><div class="spin"></div></div>';
  G('gr').innerHTML='';
  
  if(t=='movies') M_GNS.forEach(g=>G('gr').innerHTML+=`<button class="chip" onclick="A.f(${g.i},this)">${g.n}</button>`);
  if(t=='tv') T_GNS.forEach(g=>G('gr').innerHTML+=`<button class="chip" onclick="A.f(${g.i},this)">${g.n}</button>`);
  
  if(t=='channels')return A.rc();
  if(t=='schedule')return A.rs();
  const y=t=='tv'?'tv':'movie';
  const reqs = [
    fetch(`${B}/trending/${y}/week?api_key=${K}`).then(r=>r.json()),
    fetch(`${B}/${y}/top_rated?api_key=${K}`).then(r=>r.json())
  ];
  if(t=='tv') reqs.push(fetch(`${B}/tv/on_the_air?api_key=${K}`).then(r=>r.json()));

  Promise.all(reqs).then(d=>{
   G('con').innerHTML='';
   if(d[0].results[0]) A.rh(d[0].results[0]);
   // RENDER SHELVES
   A.mkS('New Releases', d[0].results);
   A.mkS('Staff Picks', d[1].results);
   if(d[2]) A.mkS('Airing Now', d[2].results);
  }).catch(e=>{
    G('con').innerHTML='<div style="padding:2rem;text-align:center;color:#fff">Error loading content. Please check API Key.</div>';
  });
 },
 sc:()=>{
   const r=G('root-app');
   if(S.tm && !S.l && r.scrollTop+r.clientHeight>=r.scrollHeight-500) {
     S.p++; A.ln();
   }
 },
 ln:()=>{
   S.l=true;
   const t=S.t=='tv'?'tv':'movie';
   let u='';
   if(S.q) u=`${B}/search/${t}?api_key=${K}&query=${S.q}&page=${S.p}`;
   else if(S.g) u=`${B}/discover/${t}?api_key=${K}&with_genres=${S.g}&sort_by=popularity.desc&page=${S.p}`;
   else return;
   
   fetch(u).then(r=>r.json()).then(d=>{
     if(d.results) A.mkS(null, d.results);
     S.l=false;
   });
 },
 rs:(d)=>{
  if(d) S.d=d; const f=S.d; 
  let h=`<div class="cal-s">`;
  for(let i=-2;i<14;i++){
   const c=new Date(); c.setDate(c.getDate()+i); const s=L(c);
   const dName=c.toLocaleDateString('en-US',{weekday:'short'});
   const dNum=c.getDate();
   h+=`<div class="cal ${s==f?'act':''}" onclick="A.rs('${s}')"><div style="font-size:.7rem;opacity:.7;font-weight:700;text-transform:uppercase">${dName}</div><div style="font-weight:900;font-size:1.5rem">${dNum}</div></div>`;
  }
  h+='</div><div id="sl" style="display:flex;flex-direction:column;gap:1rem"><div style="text-align:center;padding:2rem"><div class="spin" style="margin:0 auto"></div></div></div>';
  G('con').innerHTML=h;
  fetch(`${B}/discover/tv?api_key=${K}&air_date.gte=${f}&air_date.lte=${f}&sort_by=popularity.desc&with_original_language=en`).then(r=>r.json()).then(r=>{
   const l=G('sl'); l.innerHTML='';
   if(!r.results||!r.results.length){l.innerHTML='<div style="text-align:center;color:#fff;padding:2rem;font-size:1.2rem">No broadcasts found for this date.</div>';return}
   r.results.forEach((i,x)=>{
    const hrs=[18,19,20,21,22]; const h=hrs[x%hrs.length]; const m=(x%2==0)?'00':'30';
    const time=`${h>12?h-12:h}:${m}`;
    l.innerHTML+=`<div class="s-itm" onclick='A.o(${JSON.stringify(i).replace(/'/g,"&#39;")},1)'><div class="s-tm"><div style="font-size:1.2rem;font-weight:900;color:#ffcc00">${time}</div><div style="font-size:.7rem;font-weight:700;color:#fff;text-transform:uppercase">EST</div></div><div class="s-img" style="background-image:url(${O}${i.backdrop_path||i.poster_path})"></div><div style="flex:1;min-width:0"><h3 style="margin:0;font-size:1.1rem;font-weight:900;text-transform:uppercase;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i.name}</h3><div style="display:flex;gap:10px;font-size:.8rem;color:#8da9d4;margin:5px 0;font-weight:600"><span style="color:#ffcc00">★ ${i.vote_average.toFixed(1)}</span> • Drama • TV-14</div><div style="font-size:.85rem;color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${i.overview}</div></div></div>`;
   });
  });
 },
 rc:()=>{
  const c=G('con');c.innerHTML='';
  [{t:'Live Channels',d:CHS},{t:'Mix Tapes',d:MXS}].forEach(s=>{
   const cls = s.t === 'Live Channels' ? 'tv-frame' : (s.t === 'Mix Tapes' ? 'vhs-tape' : '');
   c.innerHTML+=`<div class="r-hed">${s.t}</div><div class="c-grid">${s.d.map(z=>`<div class="chan ${cls}" onclick="A.p('${z.u}')"><div class="c-bg" style="background-image:url('${z.m}')"></div><div class="c-con"><div class="ico"><i class="fa fa-${A.gi(z.i)}"></i></div><div style="font-weight:bold;text-shadow:0 2px 4px #000;color:#fff;text-transform:uppercase">${z.n}</div></div></div>`).join('')}</div><br>`;
  });
 },
 o:(i,forceTv)=>{
  const isTv=i.first_air_date||S.t=='tv'||forceTv;
  S.v={id:i.id,type:isTv?'tv':'movie'}; S.td=null;
  G('mi').style.backgroundImage=`url(${O}${i.backdrop_path||i.poster_path})`;
  let h=`<h1 style="font-style:italic;text-transform:uppercase;text-shadow:2px 2px 0 #000">${i.title||i.name}</h1><div style="margin:10px 0;color:#ffcc00;font-weight:bold">★ ${i.vote_average.toFixed(1)} RATING</div><p style="line-height:1.6">${i.overview}</p>`;
  if(isTv) {
    h+=`<div class="tv-s"><select id="s-sel" class="tv-in" onchange="A.usc()"><option>Loading...</option></select><select id="e-sel" class="tv-in"><option>...</option></select></div>`;
  }
  h+=`<button class="btn" onclick="A.sv()">RENT NOW</button><button style="margin-top:1rem;background:0 0;border:none;color:#8da9d4;cursor:pointer;text-transform:uppercase;font-weight:bold" onclick="A.c()">Return to Shelf</button>`;
  G('md').innerHTML=h;
  G('mod').classList.add('open');
  if(isTv) {
    fetch(`${B}/tv/${i.id}?api_key=${K}`).then(r=>r.json()).then(d=>{
      S.td=d;
      const s=G('s-sel'); s.innerHTML='';
      d.seasons.filter(x=>x.season_number>0).forEach(x=>{s.innerHTML+=`<option value="${x.season_number}">Season ${x.season_number}</option>`});
      A.usc();
    });
  }
 },
 c:()=>{G('mod').classList.remove('open')},
 usc:()=>{
  if(!S.td)return;
  const sn=parseInt(G('s-sel').value);
  const s=S.td.seasons.find(x=>x.season_number==sn);
  if(s){
    const e=G('e-sel'); e.innerHTML='';
    for(let i=1;i<=s.episode_count;i++) e.innerHTML+=`<option value="${i}">Episode ${i}</option>`;
  }
 },
 sv:()=>{
  const s=G('s-sel')?.value||1, e=G('e-sel')?.value||1;
  S.v={...S.v,s,e};
  G('mod').classList.remove('open');
  D.body.classList.add('watch');
  G('scan').style.display='flex';
  G('vf').src='';
  let p=0, int=setInterval(()=>{
   p+=5; G('sb').style.width=p+'%';
   if(p<30)G('stxt').innerText='Cleaning Disc...';
   else if(p<70)G('stxt').innerText='Loading Previews...';
   else G('stxt').innerText='Feature Presentation Starting...';
   if(p>=100){clearInterval(int);G('scan').style.display='none';A.ss(S.sx)}
  },50);
 },
 tm:()=>{ G('sm').classList.toggle('open') },
 ss:(x)=>{
  S.sx=x; if(!S.v)return;
  G('vf').src=SRC[x].u(S.v.id,S.v.type,S.v.s,S.v.e);
  G('sm').classList.remove('open');
  Q('.src-i').forEach(b=>b.classList.remove('act'));
  const b=G('src-'+x); if(b) b.classList.add('act');
 },
 ns:()=>{
  let n=S.sx+1; if(n>=SRC.length)n=0; A.ss(n);
 },
 p:(u)=>{D.body.classList.add('watch');G('scan').style.display='none';G('vf').src=u},
 x:()=>{D.body.classList.remove('watch');G('vf').src=''},
 f:(id,el)=>{
  Q('.chip').forEach(c=>c.classList.remove('active'));el.classList.add('active');
  S.g=id; S.p=1; S.tm=true; S.q='';
  const t=S.t=='tv'?'tv':'movie';
  fetch(`${B}/discover/${t}?api_key=${K}&with_genres=${id}&sort_by=popularity.desc&page=1`).then(r=>r.json()).then(d=>{
     G('con').innerHTML=`<div class="r-hed">${el.innerText}</div>`;
     A.mkS(null, d.results);
  });
 },
 s:(q)=>{
  if(q.length<3)return;
  S.q=q; S.p=1; S.tm=true; S.g=null;
  const t=S.t=='tv'?'tv':'movie';
  fetch(`${B}/search/${t}?api_key=${K}&query=${q}`).then(r=>r.json()).then(d=>{
    G('con').innerHTML=`<div class="r-hed">Results for "${q}"</div>`;
    A.mkS(null, d.results);
  });
 },
 rh:(i)=>{
  const h=C('div');h.className='hero';
  h.innerHTML=`<img src="${O}${i.backdrop_path}" class="h-bg"><div class="h-con"><div class="h-tit">${i.title||i.name}</div><button class="btn" onclick='A.o(${JSON.stringify(i).replace(/'/g,"&#39;")})'><i class="fa fa-play"></i> RENT NOW</button></div>`;
  G('con').appendChild(h);
 },
 /* MAKE SHELF FUNCTION */
 mkS:(t,l)=>{
  if(!l||!l.length)return;
  const items = l.filter(i=>i.poster_path);
  const chunkSize = 6;
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    const w=C('div'); w.className='shelf-wrap';
    let html = '';
    if(t && i===0) html += `<div class="r-hed"><div class="bar"></div>${t}</div>`;
    html += `<section class="shelf"><div>${chunk.map(x=>A.mkC(x)).join('')}</div><div class="shelf-r-edge"></div></section>`;
    w.innerHTML = html;
    G('con').appendChild(w);
  }
 },
 /* MAKE CASE HELPER */
 mkC:(i)=>{
   const isTv = i.first_air_date || S.t=='tv';
   const typeClass = isTv ? 'tv' : 'movie';
   return `<article class="case ${typeClass}" onclick='A.o(${JSON.stringify(i).replace(/'/g,"&#39;")})'>
      <div>
        <div class="logo"><img src="${BLU}"></div>
        <div class="img"><span><img src="${I}${i.poster_path}"></span></div>
      </div>
    </article>`;
 },
 gi:(i)=>{const m={'tv':'tv','flag':'flag','mountain':'mountain','cigarette':'smoking','book':'book','wand':'wand-magic','fist':'hand-fist','home':'house','users':'users','rocket':'rocket','flask':'flask','atom':'atom','star':'star','list':'list','heart':'heart','briefcase':'briefcase','film':'film','ghost':'ghost','trophy':'trophy','gamepad':'gamepad'};return m[i]||'tv'}
};
setTimeout(A.i, 100);
})();