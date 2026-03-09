
const S={name:'Computer Crew',phone:'+61 499 468 971',email:'support@computercrew.com.au',url:'https://computercrew.com.au',logo:'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=462,fit=crop,q=95/Yyv9EjeKKyh4MnJn/logo-Yan1MbVlqEf39JNk.png'};
const WEST=[{"n":"Footscray","p":"3011"},{"n":"West Footscray","p":"3012"},{"n":"Yarraville","p":"3013"},{"n":"Seddon","p":"3011"},{"n":"Kingsville","p":"3012"},{"n":"Maidstone","p":"3012"},{"n":"Braybrook","p":"3019"},{"n":"Maribyrnong","p":"3032"},{"n":"Spotswood","p":"3015"},{"n":"Newport","p":"3015"},{"n":"Williamstown","p":"3016"},{"n":"Williamstown North","p":"3016"},{"n":"South Kingsville","p":"3015"},{"n":"Sunshine","p":"3020"},{"n":"Sunshine West","p":"3020"},{"n":"Sunshine North","p":"3020"},{"n":"Albion","p":"3020"},{"n":"Ardeer","p":"3022"},{"n":"Deer Park","p":"3023"},{"n":"Derrimut","p":"3026"},{"n":"Keilor Park","p":"3042"},{"n":"St Albans","p":"3021"},{"n":"Cairnlea","p":"3023"},{"n":"Albanvale","p":"3021"},{"n":"Kings Park","p":"3021"},{"n":"Kealba","p":"3021"},{"n":"Delahey","p":"3037"},{"n":"Sydenham","p":"3037"},{"n":"Taylors Lakes","p":"3038"},{"n":"Ravenhall","p":"3023"},{"n":"Altona","p":"3018"},{"n":"Altona North","p":"3025"},{"n":"Altona Meadows","p":"3028"},{"n":"Seaholme","p":"3018"},{"n":"Brooklyn","p":"3025"},{"n":"Laverton","p":"3028"},{"n":"Laverton North","p":"3026"},{"n":"Seabrook","p":"3028"},{"n":"Werribee","p":"3030"},{"n":"Hoppers Crossing","p":"3029"},{"n":"Tarneit","p":"3029"},{"n":"Truganina","p":"3029"},{"n":"Point Cook","p":"3030"},{"n":"Williams Landing","p":"3027"},{"n":"Manor Lakes","p":"3024"},{"n":"Wyndham Vale","p":"3024"},{"n":"Melton","p":"3337"},{"n":"Melton West","p":"3337"},{"n":"Melton South","p":"3338"},{"n":"Caroline Springs","p":"3023"},{"n":"Burnside Heights","p":"3023"},{"n":"Hillside","p":"3037"},{"n":"Taylors Hill","p":"3037"},{"n":"Fraser Rise","p":"3336"},{"n":"Rockbank","p":"3335"},{"n":"Plumpton","p":"3335"},{"n":"Cobblebank","p":"3338"},{"n":"Kurunjang","p":"3337"},{"n":"Keilor","p":"3036"},{"n":"Keilor East","p":"3033"},{"n":"Keilor Downs","p":"3038"},{"n":"Avondale Heights","p":"3034"},{"n":"Airport West","p":"3042"}];
const NORTH=[{"n":"Brunswick","p":"3056"},{"n":"Brunswick East","p":"3057"},{"n":"Brunswick West","p":"3055"},{"n":"Coburg","p":"3058"},{"n":"Coburg North","p":"3058"},{"n":"Northcote","p":"3070"},{"n":"Thornbury","p":"3071"},{"n":"Preston","p":"3072"},{"n":"Reservoir","p":"3073"},{"n":"Pascoe Vale","p":"3044"},{"n":"Pascoe Vale South","p":"3044"},{"n":"Moonee Ponds","p":"3039"},{"n":"Ascot Vale","p":"3032"},{"n":"Flemington","p":"3031"},{"n":"Essendon","p":"3040"},{"n":"Essendon North","p":"3041"},{"n":"Essendon West","p":"3040"},{"n":"Aberfeldie","p":"3040"},{"n":"Strathmore","p":"3041"},{"n":"Glenroy","p":"3046"},{"n":"Oak Park","p":"3046"},{"n":"Hadfield","p":"3046"},{"n":"Fawkner","p":"3060"},{"n":"Campbellfield","p":"3061"},{"n":"Niddrie","p":"3042"},{"n":"Tullamarine","p":"3043"},{"n":"Gladstone Park","p":"3043"},{"n":"Gowanbrae","p":"3043"},{"n":"Westmeadows","p":"3049"},{"n":"Attwood","p":"3049"},{"n":"Broadmeadows","p":"3047"},{"n":"Dallas","p":"3047"},{"n":"Jacana","p":"3047"},{"n":"Coolaroo","p":"3048"},{"n":"Meadow Heights","p":"3048"},{"n":"Craigieburn","p":"3064"},{"n":"Roxburgh Park","p":"3064"},{"n":"Greenvale","p":"3059"},{"n":"Somerton","p":"3062"},{"n":"Mickleham","p":"3064"},{"n":"Donnybrook","p":"3064"},{"n":"Sunbury","p":"3429"},{"n":"Epping","p":"3076"},{"n":"Lalor","p":"3075"},{"n":"Thomastown","p":"3074"},{"n":"Mill Park","p":"3082"},{"n":"South Morang","p":"3752"},{"n":"Bundoora","p":"3083"},{"n":"Mernda","p":"3754"},{"n":"Doreen","p":"3754"},{"n":"Wollert","p":"3750"},{"n":"Whittlesea","p":"3757"},{"n":"Ivanhoe","p":"3079"},{"n":"Heidelberg","p":"3084"},{"n":"Heidelberg West","p":"3081"},{"n":"Heidelberg Heights","p":"3081"},{"n":"Bellfield","p":"3081"},{"n":"Rosanna","p":"3084"},{"n":"Macleod","p":"3085"},{"n":"Greensborough","p":"3088"},{"n":"Watsonia","p":"3087"},{"n":"Briar Hill","p":"3088"},{"n":"Diamond Creek","p":"3089"},{"n":"Eltham","p":"3095"},{"n":"Research","p":"3095"},{"n":"Lower Plenty","p":"3093"},{"n":"Montmorency","p":"3094"},{"n":"Plenty","p":"3090"}];
const ALL=[...WEST.map(s=>({...s,r:'Western'})),...NORTH.map(s=>({...s,r:'Northern'}))];
const slug=n=>n.toLowerCase().replace(/ /g,'-');

export async function onRequest({params}){
  const raw=(params.suburb||[]).join('/');
  const found=ALL.find(s=>slug(s.n)===raw);
  if(!found)return new Response('Not Found',{status:404});
  const {n,p,r}=found;
  const nearby=ALL.filter(s=>s.r===r&&s.n!==n).slice(0,8);

  const SVCS=['Computer Repairs','Laptop Repairs','Mac Repairs','Virus Removal','Data Recovery','Wi-Fi Setup','Printer Setup','Smart TV Setup','Tech Training','Computer Tune-Up'];

  const html=`<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Computer Repairs ${n} ${p} — Same Day | Computer Crew</title>
<meta name="description" content="Expert computer repairs and tech support in ${n} ${p}. Same-day onsite service from $30/15min. No Fix No Fee. Call ${S.phone}.">
<link rel="canonical" href="${S.url}/areas/${raw}">
<meta property="og:title" content="Computer Repairs ${n} | Computer Crew">
<meta property="og:image" content="${S.logo}">
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"LocalBusiness","name":S.name+" - "+n,"url":S.url+"/areas/"+raw,"telephone":S.phone,"email":S.email,"image":S.logo,"description":"Expert computer repairs and tech support in "+n+", Melbourne. Same-day onsite service. No Fix No Fee.","address":{"@type":"PostalAddress","addressLocality":n,"addressRegion":"VIC","postalCode":p,"addressCountry":"AU"},"geo":{"@type":"GeoCoordinates","latitude":-37.8136,"longitude":144.9631},"areaServed":{"@type":"City","name":n},"priceRange":"$"})}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&family=Lato:wght@400;700&display=swap">
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
:root{--org:#ff6b2b;--od:#e55520;--ol:#fff4ef;--dk:#0d0d14;--mid:#5a5a72;--lt:#f5f5f8;--bl:#e2e2ec;--gn:#22c55e;--r:12px;--sh:0 4px 24px rgba(0,0,0,.1);--hn:64px}
body{font-family:'Lato',sans-serif;background:#fff;color:var(--dk);line-height:1.65;overflow-x:hidden;padding-bottom:62px}
img{max-width:100%;height:auto;display:block}
a{text-decoration:none;color:inherit}
h1,h2,h3,h4{font-family:'Poppins',sans-serif;font-weight:700;line-height:1.2}
.nav{position:sticky;top:0;z-index:900;height:var(--hn);background:rgba(255,255,255,.98);backdrop-filter:blur(16px);border-bottom:1.5px solid var(--bl);display:flex;align-items:center;justify-content:space-between;padding:0 5%;box-shadow:0 2px 12px rgba(0,0,0,.05)}
.nav img{height:36px}
.nav-cta{display:flex;gap:.6rem}
.btn{display:inline-flex;align-items:center;justify-content:center;padding:.65rem 1.2rem;border-radius:8px;font-family:'Lato',sans-serif;font-size:.85rem;font-weight:700;border:2px solid transparent;transition:all .2s;white-space:nowrap}
.bo{background:var(--org);color:#fff;border-color:var(--org)}.bo:hover{background:var(--od)}
.bd{background:var(--dk);color:#fff}
.bow{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}.bow:hover{border-color:#fff}
.blg{padding:1rem 1.8rem;font-size:.95rem}
.bfl{width:100%;justify-content:center}
.ph{background:var(--dk);padding:3.5rem 5% 4.5rem;position:relative;overflow:hidden}
.ph::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 65% at 65% 45%,rgba(255,107,43,.12) 0%,transparent 70%)}
.ph h1,.ph p,.ph .pills,.ph .h-btns{position:relative}
.ph h1{font-size:clamp(1.6rem,4vw,2.8rem);color:#fff;margin-bottom:.8rem;letter-spacing:-.025em;line-height:1.15}
.ph h1 em{color:var(--org);font-style:normal}
.ph p{color:rgba(255,255,255,.6);max-width:580px;font-size:.93rem;margin-bottom:1.5rem;line-height:1.75}
.pills{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1.8rem}
.pill{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.75);font-size:.74rem;font-weight:700;padding:.28rem .82rem;border-radius:100px;font-family:'Lato',sans-serif}
.h-btns{display:flex;gap:1rem;flex-wrap:wrap}
.sec{padding:3.5rem 5%}
.con{max-width:1100px;margin:0 auto;padding:0 4%}
.lbl{font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--org);margin-bottom:.5rem;display:block}
.h2{font-size:clamp(1.5rem,2.8vw,2.2rem);margin-bottom:.85rem;letter-spacing:-.02em}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1rem}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.card{background:#fff;border:1.5px solid var(--bl);border-radius:var(--r);padding:1.4rem;transition:all .2s}
.card:hover{box-shadow:var(--sh);transform:translateY(-3px);border-color:var(--org)}
.card h3{font-size:.9rem;margin-bottom:.3rem}
.card p{font-size:.8rem;color:var(--mid);line-height:1.6}
.px-box{background:var(--lt);border-radius:14px;padding:1.6rem}
.px-box h3{font-size:1rem;margin-bottom:.9rem}
.px-row{background:#fff;border:1.5px solid var(--bl);border-radius:10px;padding:.85rem 1rem;display:flex;justify-content:space-between;align-items:center;margin-bottom:.65rem}
.px-row.hot{border-color:var(--org)}
.px-lbl{font-weight:700;font-size:.88rem;margin-bottom:.1rem}
.px-sub{font-size:.74rem;color:var(--mid)}
.px-price{font-family:'Poppins',sans-serif;font-size:1.4rem;font-weight:700;color:var(--org)}
.px-price small{font-size:.7rem;color:var(--mid);font-family:'Lato',sans-serif;font-weight:400}
.px-cta{background:var(--org);border-radius:9px;padding:.85rem;text-align:center;margin-top:.85rem}
.px-cta p{color:#fff;font-weight:700;font-size:.8rem;margin-bottom:.2rem}
.px-cta a{color:#fff;font-size:1rem;font-weight:700}
.ft{background:var(--dk);padding:2rem 5% 1.2rem;text-align:center}
.ft p{font-size:.75rem;color:rgba(255,255,255,.25);margin-bottom:.5rem}
.ft a{color:rgba(255,255,255,.4);font-size:.75rem;margin:0 .5rem}
.ft a:hover{color:#fff}
.mob-call{display:block;position:fixed;bottom:0;left:0;right:0;background:var(--org);color:#fff;text-align:center;padding:1rem;font-family:'Lato',sans-serif;font-size:1rem;font-weight:700;z-index:9999;box-shadow:0 -4px 20px rgba(255,107,43,.35)}
.cta{background:var(--dk);padding:3.5rem 5%;text-align:center}
.cta h2{font-size:clamp(1.4rem,3vw,2.2rem);color:#fff;margin-bottom:.75rem}
.cta p{color:rgba(255,255,255,.5);max-width:480px;margin:0 auto 1.5rem;font-size:.9rem;line-height:1.7}
.btn-row{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap}
@media(max-width:768px){
  .nav-links{display:none}
  .ph{padding:2.2rem 4% 3rem}
  .ph h1{font-size:clamp(1.4rem,7vw,2rem)}
  .h-btns{flex-direction:column}
  .h-btns .btn{width:100%;justify-content:center}
  .sec{padding:2.5rem 4%}
  .g3{grid-template-columns:1fr 1fr}
  .g4{grid-template-columns:1fr 1fr}
  .btn-row{flex-direction:column;align-items:center}
  .btn-row .btn{width:100%;max-width:300px}
}
@media(max-width:480px){.g3,.g4{grid-template-columns:1fr}}
</style>
</head><body>
<nav class="nav">
  <a href="/"><img src="${S.logo}" alt="${S.name}" loading="eager"></a>
  <div class="nav-cta">
    <a href="tel:${S.phone}" class="btn bo">Call Now</a>
    <a href="/contact" class="btn bd">Quote</a>
  </div>
</nav>
<a class="mob-call" href="tel:${S.phone}">📞 Call Now — ${S.phone}</a>
<section class="ph">
  <div class="con">
    <span style="font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--org);margin-bottom:.5rem;display:block">${r} Suburbs</span>
    <h1>Computer Repairs &amp; Tech Support<br><em>${n} ${p}</em></h1>
    <p>Same-day onsite computer repairs in ${n}. Remote support from <strong style="color:#fff">$20/15min</strong>, home visits from <strong style="color:#fff">$30/15min</strong>. No Fix, No Fee guaranteed.</p>
    <div class="pills">
      <span class="pill">✓ Same-Day Service</span>
      <span class="pill">✓ No Fix, No Fee</span>
      <span class="pill">✓ 14-Day Guarantee</span>
      <span class="pill">✓ All Brands</span>
    </div>
    <div class="h-btns">
      <a href="tel:${S.phone}" class="btn bo blg">📞 Call Now — Free Quote</a>
      <a href="/contact" class="btn bow blg">Book Online →</a>
    </div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div style="display:grid;grid-template-columns:1fr 340px;gap:2.5rem;align-items:start">
      <div>
        <span class="lbl">Services in ${n}</span>
        <h2 class="h2">All Tech Services Available in ${n}</h2>
        <div class="g3" style="margin-top:1.2rem">
          ${SVCS.map(s=>`<div class="card"><h3>${s}</h3><p>Professional ${s.toLowerCase()} in ${n}. Same day.</p></div>`).join('')}
        </div>
      </div>
      <div>
        <div class="px-box">
          <h3>Pricing in ${n}</h3>
          <div class="px-row"><div><p class="px-lbl">Remote Support</p><p class="px-sub">Phone &amp; screen share</p></div><div class="px-price">$20<small>/15min</small></div></div>
          <div class="px-row hot"><div><p class="px-lbl">Onsite in ${n}</p><p class="px-sub">We come to your home</p></div><div class="px-price">$30<small>/15min</small></div></div>
          <p style="font-size:.72rem;color:var(--mid);text-align:center;margin-top:.45rem">No call-out fee. No Fix, No Fee.</p>
          <div class="px-cta"><p>Free phone consultation</p><a href="tel:${S.phone}">${S.phone}</a></div>
        </div>
      </div>
    </div>
  </div>
</section>
<div class="cta">
  <h2>Book Tech Support in ${n} Today</h2>
  <p>Same-day service in ${n} ${p}. All our tech services available. No Fix, No Fee guaranteed.</p>
  <div class="btn-row">
    <a href="/contact" class="btn bo blg">Book a Technician</a>
    <a href="tel:${S.phone}" class="btn bow blg">📞 ${S.phone}</a>
  </div>
</div>
<footer class="ft">
  <img src="${S.logo}" alt="${S.name}" style="height:28px;filter:brightness(10);margin:0 auto .8rem">
  <p>${S.name} — Computer repairs &amp; tech support across Melbourne's western &amp; northern suburbs.</p>
  <div style="margin-bottom:.75rem">${nearby.map(s=>`<a href="/areas/${slug(s.n)}">${s.n}</a>`).join(' ')}</div>
  <div><a href="/">Home</a><a href="/services">Services</a><a href="/areas">All Areas</a><a href="/contact">Contact</a></div>
  <p style="margin-top:.75rem">© ${new Date().getFullYear()} ${S.name}. Melbourne VIC Australia.</p>
</footer>
<script>
document.addEventListener('DOMContentLoaded',function(){
  var form=document.getElementById('cForm');
  if(form){form.addEventListener('submit',async function(e){e.preventDefault();var btn=form.querySelector('[type=submit]'),orig=btn.innerHTML;btn.innerHTML='Sending...';btn.disabled=true;try{var d={};new FormData(form).forEach(function(v,k){d[k]=v;});d.suburb='${n}';d.page='/areas/${raw}';var r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});var j=await r.json();if(j.success){btn.innerHTML='Sent! We will call you back.';btn.style.background='#22c55e';}else throw new Error();}catch(err){btn.innerHTML='Error — Please call us directly';btn.disabled=false;}});} 
});
</script>
</body></html>`;

  return new Response(html,{headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'public,max-age=86400'}});
}
