/* Nathel Realtors - Projects page (filters + listing). Load AFTER script.js */
(function(){
var PROJECTS=[
 {
  name:"Project 1",
  type:"Residential",
  status:"New Launch",
  location:"Greater Noida",
  displayLocation:"Greater Noida",
  lakh:311,
  price:"₹3.11 Cr onwards",
  desc:"3 and 4 BHK residences in seven high-rise towers in Greater Noida.",
  images:["re(1-front).png","re1a.webp","re1b.webp","re1c.webp","re1d.webp","re1e.webp"],
  overview:[
   ["Total Units","840"],
   ["Configurations","3 & 4 BHK"],
   ["Status","New Launch"],
   ["RERA No.","UPRERAPRJ619565/12/2026"],
   ["Project Size","7.41 Acres"],
   ["Launch Date","23 Dec 2026"],
   ["Possession Date","3 Aug 2031"],
   ["Total Towers","7"]
  ],
  specifications:[
   ["Bedrooms","4 BHK"],
   ["Bathrooms","4"],
   ["Super Area","2,700 Sq. Ft."],
   ["Ceiling Height","11 Ft."],
   ["Floor","G+30 Towers"],
   ["Balconies","4"],
   ["Parking","Not Specified"],
   ["Clubhouse","1,00,000 Sq. Ft."],
   ["Green Area","4.42 Acres"]
  ],
  amenities:[
   "Gym",
   "24x7 Security",
   "Jogging Trails",
   "Kids Play Area",
   "CCTV Surveillance",
   "Central Air Conditioning",
   "Wi-Fi Enabled Common Areas",
   "Advanced Fire Fighting & Alarm Systems",
   "Multi-Level Basement"
  ],
  connectivity:[
   ["Metro","Delta 1","4.68 km walk"],
   ["Railway","Delhi Junction","48.11 km walk"],
   ["Airport","Indira Gandhi International Airport","56.29 km walk"],
   ["Road","Nearby roads",""]
  ],
  pricing:[
   ["Payment Plan","30:40:30"],
   ["EOI Amount","₹10 Lakh"],
   ["Pre-Launch Rate","₹11,500 / Sq. Ft."],
   ["Launch Rate","₹13,000 / Sq. Ft."],
   ["Brokerage","Not Specified"]
  ]
 }
];
var STATUSES=["Ready To Move","Under Construction","New Launch","Pre-Launch","Completed","Upcoming"];
var BUDGETS=[10,25,50,75,100,150,200,300,500,1000];
function fmt(l){return l>=100?(l/100)+" Cr":l+" Lakh"}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function whatsappUrl(project){
 var message="Hello Nathel Realtors, I want details about "+project.name+".\nLocation: "+project.displayLocation+"\nConfiguration: 4 BHK\nStatus: "+project.status;
 return"https://wa.me/919319113716?text="+encodeURIComponent(message);
}

var main=document.querySelector("main"),sec=document.createElement("section");
sec.className="page";sec.id="projects";
var typeOpts='<option value="">All property types</option>'+Object.keys(DATA).map(function(t){return'<option value="'+esc(t)+'">'+esc(t)+'</option>'}).join("");
var locOpts='<option value="">All locations</option>'+locationsForType("Residential").map(function(l){return'<option value="'+esc(l)+'">'+esc(l)+'</option>'}).join("");
var minOpts='<option value="0">No min</option>'+BUDGETS.map(function(b){return'<option value="'+b+'">'+fmt(b)+'</option>'}).join("");
var maxOpts='<option value="0">No max</option>'+BUDGETS.map(function(b){return'<option value="'+b+'">'+fmt(b)+'</option>'}).join("")+'<option value="100000">Above 10 Cr</option>';
var stHtml=STATUSES.map(function(s){return'<label class="pj-ck"><input type="checkbox" value="'+esc(s)+'"><span>'+esc(s)+'</span></label>'}).join("");
sec.innerHTML='<div class="pgh"><div class="wrap"><h1>Projects</h1><p>Explore project details, photos and current offers. Choose a location, budget or possession status to filter.</p></div></div>'+
'<div class="wrap"><button type="button" class="btn pj-toggle" id="pj-toggle" aria-expanded="false">Show filters</button>'+
'<div class="pj-layout"><aside class="pj-filters" id="pj-filters" aria-label="Project filters"><div class="pj-fh"><h3>Filters</h3><button type="button" class="pj-reset" id="pj-reset">Reset</button></div>'+
'<label class="pj-field">Property type<select id="pj-type">'+typeOpts+'</select></label>'+
'<label class="pj-field">Location<select id="pj-loc">'+locOpts+'</select></label>'+
'<div class="pj-grp"><span class="pj-t">Budget</span><div class="pj-two"><label>Min<select id="pj-min">'+minOpts+'</select></label><label>Max<select id="pj-max">'+maxOpts+'</select></label></div></div>'+
'<div class="pj-grp"><span class="pj-t">Possession</span>'+stHtml+'</div></aside>'+
'<div class="pj-res"><p class="pj-count" id="pj-count" aria-live="polite"></p><div class="pj-list" id="pj-list"></div></div></div></div>';
main.appendChild(sec);

var detail=document.createElement("section");
detail.className="page pj-detail-page";detail.id="project-details";
detail.innerHTML='<div class="wrap pj-detail-wrap"><a class="pj-back" href="#projects">← Back to projects</a>'+
'<div class="pj-detail-grid"><div class="pj-gallery" aria-label="Project 1 photo gallery">'+
'<div class="pj-slide-frame" tabindex="0" role="group" aria-label="Use arrow keys to browse project images"><img class="pj-slide" id="pj-slide" src="" alt=""><button class="pj-slide-arrow pj-prev" type="button" aria-label="Previous image">‹</button><button class="pj-slide-arrow pj-next" type="button" aria-label="Next image">›</button><span class="pj-slide-count" id="pj-slide-count" aria-live="polite"></span></div>'+
'<div class="pj-thumbs" id="pj-thumbs" aria-label="Choose a project image"></div></div>'+
'<div class="pj-detail-copy"><div class="pj-top"><span class="pj-st">New Launch</span><span class="pj-ty">Residential · 3 &amp; 4 BHK</span></div>'+
'<h1>Project 1</h1><p class="pj-loc"><svg class="i"><use href="#pin"/></svg>Greater Noida</p>'+
'<p class="pj-detail-price">₹3.11 Cr onwards <small>Indicative 4 BHK price at ₹11,500 / Sq. Ft. for 2,700 Sq. Ft.</small></p>'+
'<p class="pj-d">A new residential project with 3 and 4 BHK homes across seven G+30 towers.</p>'+
'<div class="pj-detail-actions"><a class="btn pj-whatsapp" id="pj-detail-wa" href="" target="_blank" rel="noopener"><svg class="i"><use href="#wa"/></svg>WhatsApp</a><a class="btn o pj-call" href="tel:+919319113716" aria-label="Call 9319113716"><svg class="i"><use href="#phone"/></svg>Call</a></div>'+
'<small class="pj-disclaimer">Prices and project information are indicative. Please contact us to confirm current availability and terms.</small></div></div>'+
'<details class="pj-video-card" aria-labelledby="pj-video-title"><summary class="pj-video-summary"><span class="pj-video-heading"><span class="pj-section-kicker">Optional project walkthrough</span><h2 class="pj-video-title" id="pj-video-title">Watch the Project 1 video</h2><span class="pj-video-hint pj-video-hint-closed">Tap to show player · No autoplay</span><span class="pj-video-hint pj-video-hint-open">Press play when ready · No autoplay</span></span><span class="pj-disclosure-icon" aria-hidden="true"></span></summary><video class="pj-video" controls playsinline preload="none" poster="re(1-front).png" aria-label="Project 1 walkthrough"><source src="re1vedio.mp4" type="video/mp4">Your browser does not support embedded videos.</video></details>'+
'<div class="pj-detail-sections"><details class="pj-info-card pj-glance" open><summary class="pj-info-summary"><span><small class="pj-section-kicker">Project overview</small><h2>Project 1 at a glance</h2><small class="pj-section-hint">Key project facts</small></span><span class="pj-disclosure-icon" aria-hidden="true"></span></summary><div class="pj-detail-facts" id="pj-glance-facts"></div></details>'+
'<div class="pj-info-columns"><details class="pj-info-card"><summary class="pj-info-summary"><span><small class="pj-section-kicker">Home specifications</small><h2>4 BHK details</h2><small class="pj-section-hint">Layout, area and features</small></span><span class="pj-disclosure-icon" aria-hidden="true"></span></summary><div class="pj-detail-facts" id="pj-spec-facts"></div></details>'+
'<details class="pj-info-card"><summary class="pj-info-summary"><span><small class="pj-section-kicker">Community features</small><h2>Project amenities</h2><small class="pj-section-hint">Facilities available in the project</small></span><span class="pj-disclosure-icon" aria-hidden="true"></span></summary><div class="pj-amenities" id="pj-amenities"></div></details>'+
'<details class="pj-info-card"><summary class="pj-info-summary"><span><small class="pj-section-kicker">Nearby access</small><h2>Location &amp; connectivity</h2><small class="pj-section-hint">Greater Noida · Nearby travel</small></span><span class="pj-disclosure-icon" aria-hidden="true"></span></summary><div class="pj-connectivity" id="pj-connectivity"></div></details>'+
'<details class="pj-info-card"><summary class="pj-info-summary"><span><small class="pj-section-kicker">Price information</small><h2>Pricing &amp; payment</h2><small class="pj-section-hint">Rates, EOI and payment plan</small></span><span class="pj-disclosure-icon" aria-hidden="true"></span></summary><div class="pj-detail-facts" id="pj-pricing-facts"></div><p class="pj-info-subtitle">Developer: Not specified</p></details></div></div></div>';
main.appendChild(detail);

var nav=document.getElementById("nav"),a=document.createElement("a");
a.href="#projects";a.textContent="Projects";
nav.insertBefore(a,nav.querySelector("a[href='#services']"));
pages.push("project-details");

var $=function(id){return document.getElementById(id)};
function setProjectLocations(propertyType){
 var select=$("pj-loc"),selected=select.value,available=locationsForType(propertyType);
 select.innerHTML='<option value="">All locations</option>'+available.map(function(location){
  return'<option value="'+esc(location)+'">'+esc(location)+'</option>';
 }).join("");
 if(available.indexOf(selected)>-1)select.value=selected;
}
var currentSlide=0;
var slideTimer=null;
function showSlide(index){
 var project=PROJECTS[0];
 currentSlide=(index+project.images.length)%project.images.length;
 $("pj-slide").src=project.images[currentSlide];
 $("pj-slide").alt=project.name+" — image "+(currentSlide+1);
 $("pj-slide-count").textContent=(currentSlide+1)+" / "+project.images.length;
 document.querySelectorAll(".pj-thumb").forEach(function(button,i){
  button.setAttribute("aria-current",i===currentSlide?"true":"false");
 });
}
function startSlideshow(){
 if(slideTimer)window.clearInterval(slideTimer);
 slideTimer=window.setInterval(function(){
  if(location.hash==="#project-details"&&!document.hidden)showSlide(currentSlide+1);
 },5000);
}
function openDetails(){
 if(location.hash!=="#project-details")location.hash="project-details";
 else route();
}

var thumbs=PROJECTS[0].images.map(function(image,i){
 return'<button class="pj-thumb" type="button" data-slide="'+i+'" aria-label="Show image '+(i+1)+'" aria-current="'+(i===0?'true':'false')+'"><img src="'+esc(image)+'" alt="" loading="lazy"></button>';
}).join("");
$("pj-thumbs").innerHTML=thumbs;
$("pj-glance-facts").innerHTML=PROJECTS[0].overview.map(function(detailRow){
 return'<div class="pj-fact"><span>'+esc(detailRow[0])+'</span><b>'+esc(detailRow[1])+'</b></div>';
}).join("");
$("pj-spec-facts").innerHTML=PROJECTS[0].specifications.map(function(detailRow){
 return'<div class="pj-fact"><span>'+esc(detailRow[0])+'</span><b>'+esc(detailRow[1])+'</b></div>';
}).join("");
$("pj-pricing-facts").innerHTML=PROJECTS[0].pricing.map(function(detailRow){
 return'<div class="pj-fact"><span>'+esc(detailRow[0])+'</span><b>'+esc(detailRow[1])+'</b></div>';
}).join("");
$("pj-amenities").innerHTML=PROJECTS[0].amenities.map(function(amenity){
 return'<div class="pj-amenity"><span aria-hidden="true">✓</span>'+esc(amenity)+'</div>';
}).join("");
$("pj-connectivity").innerHTML=PROJECTS[0].connectivity.map(function(item){
 return'<div class="pj-connection"><span class="pj-connect-type">'+esc(item[0])+'</span><b>'+esc(item[1])+'</b>'+(item[2]?'<small>'+esc(item[2])+'</small>':'')+'</div>';
}).join("");
$("pj-detail-wa").href=whatsappUrl(PROJECTS[0]);
showSlide(0);
startSlideshow();

function render(){
 var t=$("pj-type").value,l=$("pj-loc").value,mn=+$("pj-min").value,mx=+$("pj-max").value;
 var sts=[].map.call(document.querySelectorAll(".pj-ck input:checked"),function(i){return i.value});
 var out=PROJECTS.filter(function(p){
  return(!t||p.type===t)&&(!l||p.location===l)&&(!mn||p.lakh>=mn)&&(!mx||p.lakh<=mx)&&(!sts.length||sts.indexOf(p.status)>-1);
 });
 $("pj-count").textContent=out.length+(out.length===1?" project found":" projects found");
 $("pj-list").innerHTML=out.length?out.map(function(p){
  return'<article class="pj-card"><button type="button" class="pj-image-btn" data-open-details aria-label="View photos and details for '+esc(p.name)+'"><img src="'+esc(p.images[0])+'" alt="'+esc(p.name)+'" loading="lazy"><span class="pj-image-badge">'+esc(p.status)+'</span></button><div class="pj-body"><div class="pj-top"><span class="pj-st">'+esc(p.status)+'</span><span class="pj-ty">'+esc(p.type)+' · 3 &amp; 4 BHK</span></div><h3>'+esc(p.name)+'</h3><p class="pj-loc"><svg class="i"><use href="#pin"/></svg>'+esc(p.displayLocation)+'</p><p class="pj-d">'+esc(p.desc)+'</p><div class="pj-card-facts"><span>840 Units</span><span>7 Towers</span><span>7.41 Acres</span></div><div class="pj-bot"><div class="pj-pr"><small>Indicative 4 BHK price</small><b>'+esc(p.price)+'</b></div><div class="pj-actions"><button type="button" class="btn pj-more" data-open-details>More details</button><a class="btn pj-c" href="'+esc(whatsappUrl(p))+'" target="_blank" rel="noopener"><svg class="i"><use href="#wa"/></svg>WhatsApp</a><a class="pj-call-link" href="tel:+919319113716" aria-label="Call about '+esc(p.name)+'"><svg class="i"><use href="#phone"/></svg>Call</a></div></div></div></article>';
 }).join(""):'<div class="pj-empty"><h3>No project matches these filters</h3><p>Try changing the budget or location, or tell us what you need.</p><button type="button" class="btn" id="pj-req">Share your requirement</button></div>';
}
sec.addEventListener("change",function(e){
 if(!e.target.closest("#pj-filters"))return;
 if(e.target.id==="pj-type")setProjectLocations(e.target.value);
 render();
});
$("pj-reset").addEventListener("click",function(){
 ["pj-type","pj-loc","pj-min","pj-max"].forEach(function(id){$(id).value=id==="pj-min"||id==="pj-max"?"0":""});
 setProjectLocations("");
 document.querySelectorAll(".pj-ck input").forEach(function(c){c.checked=false});render();
});
$("pj-list").addEventListener("click",function(e){
 if(e.target.closest("[data-open-details]")){openDetails();return}
 if(e.target.closest("#pj-req"))location.hash="#contact";
});
$("pj-thumbs").addEventListener("click",function(e){
 var button=e.target.closest(".pj-thumb");
 if(button)showSlide(+button.getAttribute("data-slide"));
});
detail.querySelector(".pj-prev").addEventListener("click",function(){showSlide(currentSlide-1)});
detail.querySelector(".pj-next").addEventListener("click",function(){showSlide(currentSlide+1)});
detail.querySelector(".pj-slide-frame").addEventListener("keydown",function(e){
 if(e.key==="ArrowLeft")showSlide(currentSlide-1);
 if(e.key==="ArrowRight")showSlide(currentSlide+1);
});
$("pj-toggle").addEventListener("click",function(){
 var opened=$("pj-filters").classList.toggle("open");
 this.setAttribute("aria-expanded",opened);this.textContent=opened?"Hide filters":"Show filters";
});
$("pj-type").value="Residential";
render();
route();
})();
