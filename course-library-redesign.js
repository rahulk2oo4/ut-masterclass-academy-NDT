(function(){
"use strict";
const view=document.getElementById("view");
if(!view){console.error("Course Library: #view container not found.");return;}
const entries=[
["Ultrasonic Testing (UT)","UT","ut","Ultrasonic methods","Conventional ultrasonic inspection: wave physics, probes, instrument controls, calibration, scanning, measurement and interpretation.",0],
["Phased Array Ultrasonic Testing","PAUT","paut","Ultrasonic methods","Array probes, beam steering, focal laws, scan plans, encoded data and sectorial interpretation.",1],
["Time of Flight Diffraction","TOFD","tofd","Ultrasonic methods","Probe geometry, lateral and back-wall waves, diffraction, calibration, image interpretation and sizing.",2],
["Guided Wave Testing","GWT","gwt","Ultrasonic methods","Long-range guided-wave propagation, mode selection, pipe screening, calibration and signal interpretation."],
["Laser Ultrasonic Testing","LUT","lut","Ultrasonic methods","Non-contact generation and detection of ultrasonic waves using laser-based systems."],
["Magnetic Particle Testing","MT","mt","Surface examination","Magnetisation, magnetic flux leakage, field direction, particles, indications and demagnetisation.",4],
["Magnetic Flux Leakage","MFL","mfl","Surface examination","Magnetic saturation, leakage-field sensors, scanning arrangements and metal-loss evaluation."],
["Liquid Penetrant Testing","PT","pt","Surface examination","Surface preparation, penetrant properties, dwell, removal, development and evaluation.",5],
["Visual Testing","VT","vt","Surface examination","Lighting, viewing conditions, optical aids, surface assessment, gauges and reporting.",6],
["Eddy Current Testing","ECT","et","Electromagnetic methods","Electromagnetic induction, coils, impedance, skin effect, lift-off, calibration and interpretation.",7],
["Radiographic Testing","RT","rt","Radiographic methods","X-ray and gamma radiation, exposure geometry, image quality, film interpretation and radiation safety.",3],
["Computed Radiography and Digital Radiography","CR / DR","dr","Radiographic methods","Imaging plates, detector panels, acquisition, image quality, processing and digital traceability.",11],
["Computed Tomography","CT","ct","Radiographic methods","Projection acquisition, reconstruction, voxel data, artefacts, dimensional analysis and validation."],
["Neutron Radiography","NR","nr","Radiographic methods","Neutron interactions, contrast mechanisms, imaging arrangements and safety considerations."],
["Acoustic Emission Testing","AE","ae","Condition monitoring","Active-source monitoring, sensors, wave propagation, source location, signal features and evaluation.",9],
["Infrared Thermography","IRT","irt","Condition monitoring","Thermal radiation, emissivity, heat transfer, active and passive methods and thermogram interpretation.",10],
["Shearography","SH","sh","Condition monitoring","Laser speckle interferometry, stressing, fringe patterns and composite inspection."],
["Leak Testing","LT","lt","Integrity testing","Pressure, vacuum, bubble, tracer-gas and mass-spectrometer leak testing.",8],
["Ground Penetrating Radar","GPR","gpr","Electromagnetic methods","Radar pulse propagation, dielectric contrasts, antennas, depth estimation and radargram interpretation."],
["Microwave and Millimeter Wave Testing","MW / MMW","mw","Electromagnetic methods","Microwave interaction, dielectric properties, reflection, transmission, antennas and imaging."],
["Terahertz Testing","THz","thz","Electromagnetic methods","Terahertz generation, material interaction, reflection/transmission imaging and limitations."],
["Digital Image Correlation","DIC","dic","Optical methods","Speckle patterns, image registration, displacement fields, strain calculation and uncertainty."],
["Robotic and Automated NDT","ROBOT","robot","Advanced inspection systems","Robot kinematics, tool calibration, path planning, encoder mapping, coverage and data traceability."],
["Artificial Intelligence in NDT","AI","ai","Advanced inspection systems","Data preparation, model validation, performance metrics, human oversight and deployment controls."]
].map(x=>({title:x[0],abbr:x[1],key:x[2],group:x[3],desc:x[4],diagram:x[5]}));
const refBooks=[["Physics for NDT","physics"],["Materials Science, Metallurgy and NDT","materialsScience"],["NDT Inspection Planning, Coverage and Method Selection","inspectionPlanning"],["NDT Calibration, Verification and Measurement Quality","calibration"],["NDT Foundations and Method Selection","foundation"]].map(x=>({title:x[0],key:x[1]}));
const baseGlossary={"ultrasonic":"Mechanical sound energy with a frequency above the normal human hearing range.","acoustic impedance":"The product of material density and sound velocity; it influences reflection and transmission at an interface.","attenuation":"Reduction in wave amplitude or energy as it travels through a material.","couplant":"A liquid or gel that displaces air and improves sound transmission between probe and test surface.","transducer":"A device that converts one form of energy into another.","frequency":"The number of complete wave cycles occurring per second, measured in hertz (Hz).","wavelength":"The distance between corresponding points on successive wave cycles.","longitudinal wave":"A wave in which particle motion is parallel to the direction of propagation.","shear wave":"A wave in which particle motion is perpendicular to the direction of propagation.","echo":"A signal received after wave energy is reflected from a boundary or discontinuity.","calibration":"Establishing a relationship between instrument response and known reference values or conditions.","indication":"A response observed during an NDT examination that must be interpreted and evaluated.","discontinuity":"An interruption or variation in material structure or geometry.","defect":"A condition that does not meet the applicable acceptance requirements.","emissivity":"A surface property describing how effectively it emits thermal radiation compared with an ideal blackbody.","lift-off":"The separation between an eddy-current probe and the test surface.","skin depth":"The characteristic depth in a conductor at which eddy-current density has fallen to about 37% of its surface value."};
const book=k=>window.NDT_TEXTBOOK&&window.NDT_TEXTBOOK[k]||null;
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function glossary(b){const d=Object.assign({},baseGlossary);(b&&b.terms||[]).forEach(raw=>{const s=String(raw),i=s.indexOf(":");if(i>0&&i<65){const k=s.slice(0,i).trim().toLowerCase();if(k.length>2)d[k]=s.slice(i+1).trim();}});return d;}
function markTerms(html,d){Object.keys(d).sort((a,b)=>b.length-a.length).forEach(term=>{if(term.length<4)return;const safe=term.replace(/[.*+?^$()|[\]\\]/g,"\\$&").replace(/{/g,"\\{").replace(/}/g,"\\}");try{html=html.replace(new RegExp("(?<![\\w-])("+safe+")(?![\\w-])","gi"),'<span class="ndt-glossary-term" tabindex="0" data-definition="'+esc(d[term]).replace(/"/g,"&quot;")+'">$1</span>');}catch(e){}});return html;}
let selected=-1;
function header(){return '<header class="ndt-course-header"><div class="ndt-course-brand">NDT Masterclass Academy<small>Centre for Non-Destructive Evaluation Learning</small></div><nav class="ndt-course-links"><button data-topnav="about">About</button><button data-topnav="physics">Physics</button><button data-topnav="techniques" class="active">Techniques</button><button data-topnav="engineering">NDE Engineering</button></nav></header>';}
function side(mi,ci){let h='<aside class="ndt-course-side"><h2 class="ndt-side-title">Non-Destructive Evaluation Techniques</h2>';const groups=[...new Set(entries.map(x=>x.group))];groups.forEach(g=>{h+='<section class="ndt-side-group"><h3>'+esc(g)+'</h3>';entries.forEach((e,i)=>{if(e.group===g)h+='<button class="ndt-side-link '+(i===mi?'active':'')+'" data-method="'+i+'">'+esc(e.title)+'</button>';if(i===mi){const b=book(e.key);if(b&&b.chapters)h+='<div>'+b.chapters.map((c,j)=>'<button class="ndt-side-link ndt-topic-link '+(j===ci?'active':'')+'" data-topic="'+j+'">'+esc(c[0].replace(/^\d+[\.\s]*/,''))+'</button>').join('')+'</div>';}});h+='</section>';});h+='<section class="ndt-side-group"><h3>Supporting references</h3>'+refBooks.map(r=>'<button class="ndt-side-link" data-ref="'+r.key+'">'+esc(r.title)+'</button>').join('')+'</section></aside>';return h;}
function wire(){view.querySelectorAll('[data-open-method],[data-method]').forEach(x=>x.onclick=()=>methodPage(Number(x.dataset.openMethod??x.dataset.method)));view.querySelectorAll('[data-open-topic],[data-topic]').forEach(x=>x.onclick=()=>topicPage(selected,Number(x.dataset.openTopic??x.dataset.topic)));view.querySelectorAll('[data-home]').forEach(x=>x.onclick=home);view.querySelectorAll('[data-open-ref],[data-ref]').forEach(x=>x.onclick=()=>refPage(x.dataset.openRef||x.dataset.ref));view.querySelectorAll('[data-ref-topic]').forEach(x=>x.onclick=()=>refTopic(x.dataset.refKey,Number(x.dataset.refTopic)));view.querySelectorAll('[data-topnav]').forEach(x=>x.onclick=()=>{if(x.dataset.topnav==='physics')refPage('physics');else if(x.dataset.topnav==='engineering')refPage('inspectionPlanning');else home();});}
function home(){
 selected=-1;
 const groups=[...new Set(entries.map(x=>x.group))];
 let h='<main class="ndt-course-main ndt-library-home"><div class="ndt-library-hero"><div class="ndt-library-kicker">NDT MASTERCLASS ACADEMY · COURSE LIBRARY</div><h1>Explore every NDT method in depth</h1><p>Choose a method and follow its structured learning path—from fundamental principles and equipment to calibration, inspection, interpretation and industrial applications.</p><div class="ndt-library-hero-meta"><span>24 learning pathways</span><span>Method-specific chapters</span><span>Beginner to advanced</span></div></div><div class="ndt-library-tools"><div><h2>Learning pathways</h2><p>Select a method to open its chapter-by-chapter course.</p></div><input id="ndtMethodSearch" type="search" placeholder="Search NDT methods..." aria-label="Search NDT methods"></div>';
 groups.forEach((g,gi)=>{
  h+='<section class="ndt-library-category"><div class="ndt-library-category-head"><span>0'+(gi+1)+'</span><h2>'+esc(g)+'</h2></div><div class="ndt-library-cards">';
  entries.forEach((e,i)=>{if(e.group!==g)return;const b=book(e.key);const count=b&&b.chapters?b.chapters.length:0;h+='<article class="ndt-library-card" data-search="'+esc((e.title+' '+e.abbr+' '+e.desc).toLowerCase())+'"><div class="ndt-library-card-top"><span>'+esc(e.abbr)+'</span><span>'+(count?count+' CHAPTERS':'PATHWAY')+'</span></div><h3>'+esc(e.title)+'</h3><p>'+esc(e.desc)+'</p><button data-open-method="'+i+'">Open course <span>→</span></button></article>';});
  h+='</div></section>';
 });
 h+='<section class="ndt-library-references"><h2>Technical reference library</h2><p>Supporting material for physics, materials, inspection planning, calibration and NDT foundations.</p><div class="ndt-library-reference-links">'+refBooks.map(r=>'<button data-open-ref="'+r.key+'">'+esc(r.title)+' <span>→</span></button>').join('')+'</div></section></main>';
 view.innerHTML='<div class="ndt-course-shell">'+header()+'<div class="ndt-course-body">'+side(-1,-1)+h+'</div></div>';
 wire();
 const search=document.getElementById("ndtMethodSearch");
 if(search)search.addEventListener("input",()=>{const q=search.value.toLowerCase();document.querySelectorAll(".ndt-library-card").forEach(card=>card.hidden=!card.dataset.search.includes(q));document.querySelectorAll(".ndt-library-category").forEach(section=>section.hidden=!section.querySelector(".ndt-library-card:not([hidden])"));});
}
function classify(t){t=t.toLowerCase();if(/history|introduction|overview|principle|fundamental|basic|physics|wave|theory/.test(t))return "Introduction and Fundamental Principles";if(/probe|transducer|sensor|coil|equipment|instrument|detector|camera|source|generator|couplant|particle|penetrant/.test(t))return "Equipment, Materials and Instrumentation";if(/calibrat|reference|standard|verification|sensitivity|measurement|formula|velocity|frequency|wavelength|depth|attenuation|impedance|correction/.test(t))return "Calibration, Measurement and Technical Relationships";if(/scan|technique|method|procedure|setup|arrangement|inspection|examination|magnetis|exposure|processing|acquisition|testing/.test(t))return "Inspection Techniques and Procedures";if(/interpret|indication|signal|image|analysis|evaluation|sizing|data|result|report/.test(t))return "Signal, Image Interpretation and Evaluation";return "Applications, Limitations and Special Topics";}
function grouped(b){const a=[];(b.chapters||[]).forEach((c,i)=>{const n=classify(c[0]);let g=a.find(x=>x.name===n);if(!g){g={name:n,items:[]};a.push(g);}g.items.push({c:c,i:i});});return a;}
function methodPage(i){
 selected=i;const e=entries[i],b=book(e.key);
 let h='<main class="ndt-course-main ndt-method-page"><div class="ndt-breadcrumb"><button data-home>Course library</button> <span>›</span> '+esc(e.group)+'</div><div class="ndt-method-hero"><div class="ndt-library-kicker">STRUCTURED LEARNING PATH · '+esc(e.abbr)+'</div><h1>'+esc(e.title)+'</h1><p>'+esc(e.desc)+'</p><div class="ndt-method-hero-meta"><span>Beginner → Advanced</span><span>'+(b&&b.chapters?b.chapters.length+' technical chapters':'Learning pathway')+'</span></div></div>';
 if(!b||!b.chapters||!b.chapters.length){h+='<div class="ndt-empty-note">The course pathway is listed, but dedicated chapter material is not yet available in the current reference library.</div>';}
 else{
  const levels=["Beginner Foundation","Basic Technical Knowledge","Intermediate Inspection","Advanced Signal Analysis","Advanced Applications","Expert Applications"];
  const desc=["Establish the physical principles, terminology and purpose of the method.","Understand materials, equipment, sensors and operating variables.","Learn examination arrangements, calibration and practical procedures.","Interpret indications, signals, images and measurement results.","Study specialised techniques, automation and industrial use cases.","Connect method capability with procedure control, reliability and reporting."];
  const n=b.chapters.length;
  h+='<div class="ndt-level-intro"><h2>Your learning path</h2><p>Work through the chapters in sequence. Each level builds on the concepts introduced in the previous one.</p></div>';
  for(let level=0;level<6;level++){
   const a=Math.floor(n*level/6),z=Math.floor(n*(level+1)/6);if(z<=a)continue;
   h+='<section class="ndt-level-section"><div class="ndt-level-heading"><span>LEVEL '+(level+1)+'</span><div><h2>'+levels[level]+'</h2><p>'+desc[level]+'</p></div></div><div class="ndt-level-chapters">';
   for(let j=a;j<z;j++){const c=b.chapters[j];h+='<button class="ndt-level-chapter" data-open-topic="'+j+'"><span class="ndt-level-chapter-number">'+String(j+1).padStart(2,"0")+'</span><span class="ndt-level-chapter-title">'+esc(c[0].replace(/^\\d+[\\.\\s]*/,""))+'</span><span class="ndt-level-chapter-arrow">→</span></button>';}
   h+='</div></section>';
  }
 }
 h+='<div class="ndt-course-footer">Study the theory and technical principles alongside the current approved procedure, equipment instructions and governing standard. This learning pathway does not replace method-specific personnel qualification.</div></main>';
 view.innerHTML='<div class="ndt-course-shell">'+header()+'<div class="ndt-course-body">'+side(i,-1)+h+'</div></div>';wire();
}
function topicPage(i,j){
 selected=i;
 const e=entries[i],b=book(e.key);
 if(!b||!b.chapters[j])return methodPage(i);
 const c=b.chapters[j],d=glossary(b);
 let lesson=null;
 try{
  if(window.NDT_TOPIC_CONTENT&&typeof window.NDT_TOPIC_CONTENT.build==="function"){
   const topicKey=({"ET":"ECT","CR / DR":"CR/DR"}[e.abbr]||e.abbr); lesson=window.NDT_TOPIC_CONTENT.build({key:topicKey,title:c[0],method:{name:e.title},book:b,base:null,curriculum:{}});
  }
 }catch(err){console.warn("Topic-specific lesson profile unavailable:",err);}
 const paragraphs=lesson&&Array.isArray(lesson.paragraphs)&&lesson.paragraphs.length?lesson.paragraphs:String(c[1]||"").split(/\n\s*\n/).filter(Boolean);
 let h=paragraphs.map(p=>'<p>'+markTerms(esc(p),d)+'</p>').join("");
 let figs="";
 if(lesson&&lesson.diagram)figs+='<figure class="ndt-reading-figure">'+lesson.diagram+'<figcaption>Technical schematic for '+esc(e.title)+'. Confirm the actual arrangement against the approved inspection procedure.</figcaption></figure>';
 if(lesson&&Array.isArray(lesson.referenceImages))lesson.referenceImages.forEach(im=>{
  if(!im||!im.src)return;
  figs+='<figure class="ndt-reading-figure"><img loading="lazy" src="'+esc(im.src)+'" alt="'+esc(im.alt||c[0])+'" style="display:block;width:100%;height:auto;max-height:440px;object-fit:contain"><figcaption>'+esc(im.caption||"Industrial inspection example.")+' '+(im.source?'<a href="'+esc(im.source)+'" target="_blank" rel="noopener">Image source</a>':'')+'</figcaption></figure>';
 });
 const cleanTitle=c[0].replace(/^\d+[\.\s]*/,"");
 let main='<main class="ndt-course-main"><div class="ndt-breadcrumb"><button data-home>Non-Destructive Evaluation Techniques</button> › <button data-open-method="'+i+'">'+esc(e.title)+'</button> › '+esc(cleanTitle)+'</div><article class="ndt-reading"><h1>'+esc(cleanTitle)+'</h1>';
 if(lesson&&lesson.lessonLead)main+='<p class="ndt-lesson-lead">'+esc(lesson.lessonLead)+'</p>';
 main+=h+figs;
 if(lesson&&lesson.variables&&lesson.variables.length)main+='<h2>Important inspection variables</h2><ul>'+lesson.variables.map(x=>'<li>'+markTerms(esc(x),d)+'</li>').join('')+'</ul>';
 if(lesson&&lesson.example)main+='<h2>Industrial application example</h2><div class="ndt-reading-note">'+markTerms(esc(lesson.example),d)+'</div>';
 if(lesson&&lesson.formula)main+='<h2>Formula and technical relationship</h2><div class="ndt-reading-note">'+markTerms(esc(lesson.formula),d)+'</div>';
 if(lesson&&lesson.errors&&lesson.errors.length)main+='<h2>Common errors and interpretation traps</h2><ul>'+lesson.errors.map(x=>'<li>'+markTerms(esc(x),d)+'</li>').join('')+'</ul>';
 if(lesson&&lesson.terms&&lesson.terms.length)main+='<h2>Key technical terminology</h2><ul>'+lesson.terms.map(x=>'<li>'+markTerms(esc(x),d)+'</li>').join('')+'</ul>';
 if(b.equations&&b.equations.length){main+='<h2>Related equations and technical relationships</h2>';b.equations.forEach(x=>main+='<div class="ndt-reading-note"><strong>'+esc(x[0])+' — '+esc(x[1])+'</strong><br>'+esc(x[2])+'</div>');}
 if(b.sources&&b.sources.length)main+='<h2>Further technical reading</h2><ul>'+b.sources.map(x=>'<li><a href="'+esc(x[1])+'" target="_blank" rel="noopener">'+esc(x[0])+'</a></li>').join('')+'</ul>';
 main+='<div class="ndt-course-footer">Educational theory material. Confirm the current code edition, approved procedure, equipment instructions, calibration requirements and site safety controls before inspection.</div><div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:25px">'+(j?'<button class="ndt-back-top" data-open-topic="'+(j-1)+'">← Previous topic</button>':'<span></span>')+(j+1<b.chapters.length?'<button class="ndt-back-top" data-open-topic="'+(j+1)+'">Next topic →</button>':'')+'</div></article></main>';
 view.innerHTML='<div class="ndt-course-shell">'+header()+'<div class="ndt-course-body">'+side(i,j)+main+'</div></div>';
 wire();
}
function refPage(key){const b=book(key);if(!b)return;const h='<main class="ndt-course-main"><div class="ndt-breadcrumb"><button data-home>Non-Destructive Evaluation Techniques</button> › Supporting references</div><h1>'+esc(b.title)+'</h1><p>'+esc(b.overview||'')+'</p><div class="ndt-method-index">'+grouped(b).map(g=>'<section class="ndt-topic-group"><h2>'+esc(g.name)+'</h2><ul>'+g.items.map(x=>'<li><button data-ref-topic="'+x.i+'" data-ref-key="'+key+'">'+esc(x.c[0])+'</button></li>').join('')+'</ul></section>').join('')+'</div></main>';view.innerHTML='<div class="ndt-course-shell">'+header()+'<div class="ndt-course-body">'+side(-1,-1)+h+'</div></div>';wire();}
function refTopic(key,j){const b=book(key);if(!b||!b.chapters[j])return;const c=b.chapters[j],d=glossary(b),h=String(c[1]||'').split(/\n\s*\n/).filter(Boolean).map(p=>'<p>'+markTerms(esc(p),d)+'</p>').join('');view.innerHTML='<div class="ndt-course-shell">'+header()+'<div class="ndt-course-body">'+side(-1,-1)+'<main class="ndt-course-main"><div class="ndt-breadcrumb"><button data-home>Non-Destructive Evaluation Techniques</button> › <button data-open-ref="'+key+'">'+esc(b.title)+'</button> › '+esc(c[0])+'</div><h1>'+esc(c[0])+'</h1><article class="ndt-reading">'+h+'</article></main></div></div>';wire();}
function openLibrary(){document.body.classList.add("ndt-course-mode");home();}
function patchRoutes(){const oldGo=window.go;if(typeof oldGo==="function"){window.go=function(page){if(page==="courses"){openLibrary();document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page==="courses"));const c=document.getElementById("crumb");if(c)c.textContent="Course library";window.scrollTo(0,0);return;}document.body.classList.remove("ndt-course-mode");return oldGo(page);};}document.addEventListener("click",function(ev){const btn=ev.target.closest("[data-page=\"courses\"]");if(!btn)return;ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();openLibrary();document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b===btn));const c=document.getElementById("crumb");if(c)c.textContent="Course library";window.scrollTo(0,0);},true);}
window.NDT_OPEN_COURSE_LIBRARY=openLibrary;
patchRoutes();
})();