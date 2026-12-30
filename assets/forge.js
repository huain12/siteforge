/* SiteForge generator engine + visual editor.
   Local template-generation mode: everything runs in your browser.
   No external AI API is used and none is claimed. */
(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function slug(s){return String(s||'my-website').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'my-website';}
var FONTS={modern:"'Segoe UI',system-ui,-apple-system,Arial,sans-serif",serif:"Georgia,'Times New Roman',serif",rounded:"'Trebuchet MS','Segoe UI',sans-serif",mono:"'Courier New',monospace",elegant:"'Palatino Linotype',Palatino,Georgia,serif"};

function defaultSections(kind){
  var S={
   business:[{type:'hero'},{type:'about'},{type:'services'},{type:'features'},{type:'testimonial'},{type:'contact'}],
   landing:[{type:'hero'},{type:'features'},{type:'pricing'},{type:'faq'},{type:'cta'}],
   portfolio:[{type:'hero'},{type:'about'},{type:'projects'},{type:'services'},{type:'contact'}],
   blog:[{type:'hero'},{type:'articles'},{type:'about'},{type:'cta'}],
   ecommerce:[{type:'hero'},{type:'products'},{type:'features'},{type:'pricing'},{type:'faq'}]
  };
  return (S[kind]||S.business).map(function(s){return{type:s.type,on:true};});
}
function makeSite(o){
  o=o||{};
  var kind=o.kind||'business';
  return {
    kind:kind,
    name:o.name||'Your Brand',
    headline:o.headline||'We build things people love',
    sub:o.sub||'A clear promise, honest work and a result you can measure. Tell visitors in one line why they should choose you.',
    cta:o.cta||'Get started',
    color:o.color||'#c2410c',
    bg:o.bg||'#ffffff',
    font:o.font||'modern',
    about:o.about||'We are a small, focused team. We started because customers deserved clearer pricing, faster replies and work we are proud to sign. Every project gets a named contact and a written plan before we begin.',
    services:o.services&&o.services.length?o.services:['Consultation','Design','Development','Support'],
    items:o.items&&o.items.length?o.items:['First highlight','Second highlight','Third highlight'],
    email:o.email||'hello@example.com',
    phone:o.phone||'+1 555 010 2030',
    logo:o.logo||'',
    sections:o.sections||defaultSections(kind)
  };
}
function sectionHTML(site,sec){
  var c=esc(site.color);
  switch(sec.type){
   case 'hero':return '<section class="hero"><h1>'+esc(site.headline)+'</h1><p>'+esc(site.sub)+'</p><a class="btn" href="#contact">'+esc(site.cta)+'</a></section>';
   case 'about':return '<section id="about"><h2>About '+esc(site.name)+'</h2><p>'+esc(site.about)+'</p></section>';
   case 'services':return '<section id="services"><h2>What we do</h2><div class="grid">'+site.services.map(function(s){return '<article class="card"><h3>'+esc(s)+'</h3><p>Professional '+esc(String(s).toLowerCase())+' delivered on schedule, with clear pricing agreed before work starts.</p></article>';}).join('')+'</div></section>';
   case 'features':return '<section><h2>Why choose us</h2><div class="grid">'+site.items.map(function(s){return '<article class="card"><h3>'+esc(s)+'</h3><p>Built around your goals, tested on real devices and easy to update later.</p></article>';}).join('')+'</div></section>';
   case 'projects':return '<section><h2>Selected work</h2><div class="grid">'+site.items.map(function(s,i){return '<article class="card"><div class="thumb" aria-hidden="true">'+(i+1)+'</div><h3>'+esc(s)+'</h3><p>A short case study: the problem, what was built and the result for the client.</p></article>';}).join('')+'</div></section>';
   case 'products':return '<section><h2>Featured products</h2><div class="grid">'+site.items.map(function(s){return '<article class="card"><h3>'+esc(s)+'</h3><p>Quality materials, honest description and fast dispatch.</p><p class="price">$49</p><a class="btn small" href="#contact">Order</a></article>';}).join('')+'</div></section>';
   case 'articles':return '<section><h2>Latest articles</h2><div class="grid">'+site.items.map(function(s){return '<article class="card"><h3>'+esc(s)+'</h3><p>A practical guide with examples you can apply today. Replace this summary with your own.</p><a href="#">Read more</a></article>';}).join('')+'</div></section>';
   case 'pricing':return '<section id="pricing"><h2>Pricing</h2><div class="grid"><article class="card"><h3>Starter</h3><p class="price">$19</p><p>For getting started.</p></article><article class="card featured"><h3>Pro</h3><p class="price">$49</p><p>Our most popular plan.</p></article><article class="card"><h3>Team</h3><p class="price">$99</p><p>For growing teams.</p></article></div></section>';
   case 'faq':return '<section><h2>Frequently asked questions</h2><details><summary>How do I get started?</summary><p>Contact us and we reply within one business day with next steps.</p></details><details><summary>Can I change my plan later?</summary><p>Yes, upgrade or downgrade at any time.</p></details><details><summary>Do you offer support?</summary><p>Yes, email support is included in every plan.</p></details></section>';
   case 'testimonial':return '<section><blockquote>“Clear communication, delivered early, and the result speaks for itself.”<footer>— A happy customer</footer></blockquote></section>';
   case 'cta':return '<section class="cta"><h2>Ready to begin?</h2><p>'+esc(site.sub)+'</p><a class="btn" href="#contact">'+esc(site.cta)+'</a></section>';
   case 'contact':return '<section id="contact"><h2>Contact</h2><p>Email: <a href="mailto:'+esc(site.email)+'">'+esc(site.email)+'</a><br>Phone: '+esc(site.phone)+'</p><form onsubmit="return false"><label>Your name<input required></label><label>Email<input type="email" required></label><label>Message<textarea rows="4"></textarea></label><button class="btn" type="submit">Send message</button></form></section>';
   default:return '';
  }
}
function siteCSS(site){
 return ':root{--brand:'+site.color+';--bg:'+site.bg+'}*{box-sizing:border-box}body{margin:0;font-family:'+(FONTS[site.font]||FONTS.modern)+';background:var(--bg);color:#1c1917;line-height:1.65}header{display:flex;justify-content:space-between;align-items:center;padding:18px 6vw;border-bottom:1px solid #e7e5e4}header .brand{font-weight:800;font-size:22px}header img{height:40px}nav a{margin-left:20px;color:#44403c;text-decoration:none}main section{padding:56px 6vw;max-width:1100px;margin:auto}.hero{text-align:center;padding:90px 6vw}.hero h1{font-size:clamp(32px,6vw,56px);line-height:1.1;margin:0 0 16px}.hero p{max-width:640px;margin:0 auto 28px;color:#57534e}.btn{display:inline-block;background:var(--brand);color:#fff;padding:13px 28px;border-radius:8px;text-decoration:none;border:0;font-weight:700;cursor:pointer}.btn.small{padding:8px 18px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}.card{border:1px solid #e7e5e4;border-radius:12px;padding:24px}.card.featured{border-color:var(--brand);box-shadow:0 8px 30px rgba(0,0,0,.08)}.price{font-size:32px;font-weight:800;color:var(--brand)}.thumb{height:120px;background:var(--brand);opacity:.85;border-radius:8px;color:#fff;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800}blockquote{font-size:24px;text-align:center;max-width:720px;margin:auto}.cta{text-align:center;background:#fafaf9;border-radius:16px}label{display:block;margin:14px 0}input,textarea{width:100%;padding:11px;border:1px solid #d6d3d1;border-radius:8px;margin-top:5px}details{border-bottom:1px solid #e7e5e4;padding:14px 0}footer.site{padding:30px 6vw;border-top:1px solid #e7e5e4;color:#78716c;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}@media(max-width:640px){nav{display:none}main section{padding:40px 20px}}';
}
function renderSite(site,inline){
  var body=site.sections.filter(function(s){return s.on;}).map(function(s){return sectionHTML(site,s);}).join('\n');
  var logo=site.logo?'<img src="'+site.logo+'" alt="'+esc(site.name)+' logo">':'<span class="brand">'+esc(site.name)+'</span>';
  var head=inline?'<style>'+siteCSS(site)+'</style>':'<link rel="stylesheet" href="style.css">';
  var js=inline?'':'<script src="script.js"><\/script>';
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+esc(site.name)+' — '+esc(site.headline)+'</title>\n<meta name="description" content="'+esc(site.sub)+'">\n'+head+'\n</head>\n<body>\n<header>'+logo+'<nav><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a></nav></header>\n<main>\n'+body+'\n</main>\n<footer class="site"><span>© '+new Date().getFullYear()+' '+esc(site.name)+'</span><span>'+esc(site.email)+'</span></footer>\n'+js+'\n</body>\n</html>';
}
function analyzeHTML(html,url){
  var doc;
  if(typeof DOMParser!=='undefined'){doc=new DOMParser().parseFromString(html,'text/html');}
  var get=function(sel,attr){if(!doc)return'';var el=doc.querySelector(sel);return el?(attr?el.getAttribute(attr)||'':el.textContent.trim()):'';};
  var colors={},fonts={};
  var hexes=html.match(/#[0-9a-fA-F]{6}\b/g)||[];
  hexes.forEach(function(h){h=h.toLowerCase();if(h!=='#ffffff'&&h!=='#000000')colors[h]=(colors[h]||0)+1;});
  var topColor=Object.keys(colors).sort(function(a,b){return colors[b]-colors[a];})[0]||'#c2410c';
  var fm=html.match(/font-family\s*:\s*([^;}]+)/i);
  var headings=doc?Array.prototype.slice.call(doc.querySelectorAll('h1,h2')).slice(0,8).map(function(h){return h.textContent.trim();}).filter(Boolean):[];
  var links=doc?doc.querySelectorAll('a').length:0, imgs=doc?doc.querySelectorAll('img').length:0;
  return {url:url||'',title:get('title'),description:get('meta[name="description"]','content'),
    lang:doc&&doc.documentElement?doc.documentElement.getAttribute('lang')||'':'',
    topColor:topColor,colorCount:Object.keys(colors).length,
    font:fm?fm[1].trim().slice(0,60):'Not declared inline',
    headings:headings,links:links,images:imgs,
    hasNav:doc?!!doc.querySelector('nav'):/<nav/i.test(html),
    hasForm:doc?!!doc.querySelector('form'):/<form/i.test(html),
    bytes:html.length};
}
function promptToSite(prompt){
  var p=String(prompt||'').toLowerCase();
  var kind=/shop|store|ecommerce|sell|product/.test(p)?'ecommerce':/blog|article|magazine|news/.test(p)?'blog':/portfolio|photographer|developer|freelancer|designer/.test(p)?'portfolio':/landing|saas|app|signup|waitlist/.test(p)?'landing':'business';
  var nameMatch=String(prompt).match(/(?:called|named|for)\s+["']?([A-Z][A-Za-z0-9& ]{1,28})/);
  var name=nameMatch?nameMatch[1].trim():'My Website';
  var colors={blue:'#1d4ed8',green:'#15803d',red:'#b91c1c',purple:'#7c3aed',pink:'#db2777',orange:'#c2410c',black:'#111827',teal:'#0f766e',gold:'#b45309'};
  var color='#c2410c';Object.keys(colors).forEach(function(k){if(p.indexOf(k)>-1)color=colors[k];});
  var topic=String(prompt).replace(/\s+/g,' ').trim().slice(0,90);
  return makeSite({kind:kind,name:name,color:color,
    headline:topic?topic.charAt(0).toUpperCase()+topic.slice(1):'Welcome',
    sub:'Generated locally from your description with SiteForge template mode. Edit every word, colour and section in the editor, then export clean HTML, CSS and JavaScript.'});
}
if(typeof module!=='undefined'&&module.exports){module.exports={esc:esc,slug:slug,makeSite:makeSite,renderSite:renderSite,siteCSS:siteCSS,analyzeHTML:analyzeHTML,promptToSite:promptToSite,defaultSections:defaultSections};}

/* ---------- Browser editor ---------- */
if(typeof document==='undefined')return;
var site=makeSite({}),undoStack=[],redoStack=[];
function $(id){return document.getElementById(id);}
function snapshot(){undoStack.push(JSON.stringify(site));if(undoStack.length>40)undoStack.shift();redoStack=[];}
function preview(){
  var f=$('sf-preview');if(!f)return;
  f.srcdoc=renderSite(site,true);
  var list=$('sf-sections');if(list){
    list.innerHTML=site.sections.map(function(s,i){
      return '<div class="secrow"><label><input type="checkbox" data-i="'+i+'" class="sec-on" '+(s.on?'checked':'')+'> '+s.type+'</label><span><button type="button" class="mini" data-up="'+i+'">↑</button><button type="button" class="mini" data-down="'+i+'">↓</button><button type="button" class="mini" data-del="'+i+'">✕</button></span></div>';
    }).join('');
    list.querySelectorAll('.sec-on').forEach(function(cb){cb.onchange=function(){snapshot();site.sections[+cb.dataset.i].on=cb.checked;preview();};});
    list.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){snapshot();site.sections.splice(+b.dataset.del,1);preview();};});
    list.querySelectorAll('[data-up]').forEach(function(b){b.onclick=function(){var i=+b.dataset.up;if(i>0){snapshot();var t=site.sections[i-1];site.sections[i-1]=site.sections[i];site.sections[i]=t;preview();}};});
    list.querySelectorAll('[data-down]').forEach(function(b){b.onclick=function(){var i=+b.dataset.down;if(i<site.sections.length-1){snapshot();var t=site.sections[i+1];site.sections[i+1]=site.sections[i];site.sections[i]=t;preview();}};});
  }
}
function syncForm(){
  [['sf-name','name'],['sf-headline','headline'],['sf-sub','sub'],['sf-cta','cta'],['sf-about','about'],['sf-email','email'],['sf-phone','phone']].forEach(function(p){var el=$(p[0]);if(el)el.value=site[p[1]]||'';});
  if($('sf-color'))$('sf-color').value=site.color;
  if($('sf-bg'))$('sf-bg').value=site.bg;
  if($('sf-font'))$('sf-font').value=site.font;
  if($('sf-services'))$('sf-services').value=site.services.join('\n');
  if($('sf-items'))$('sf-items').value=site.items.join('\n');
}
function setSite(s){snapshot();site=s;syncForm();preview();var m=$('sf-msg');if(m)m.textContent='Website generated. Edit anything on the left — the preview updates live.';}
function download(name,content,type){
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:type||'text/html'}));a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
}
function exportZip(){
  var base=slug(site.name);
  if(typeof JSZip==='undefined'){download(base+'.html',renderSite(site,true));return;}
  var zip=new JSZip(),folder=zip.folder(base);
  folder.file('index.html',renderSite(site,false));
  folder.file('style.css',siteCSS(site));
  folder.file('script.js',"// "+site.name+" — generated with SiteForge\ndocument.addEventListener('DOMContentLoaded',function(){console.log('"+site.name.replace(/'/g,'')+" ready');});\n");
  folder.file('README.txt',site.name+'\nGenerated with SiteForge.\nOpen index.html in a browser, or upload this folder to any static host (GitHub Pages, Netlify, your own server).\nEdit index.html for content and style.css for design.\n');
  zip.generateAsync({type:'blob'}).then(function(blob){
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=base+'.zip';a.click();
  });
}
function initEditor(){
  if(!$('sf-preview'))return;
  syncForm();preview();
  [['sf-name','name'],['sf-headline','headline'],['sf-sub','sub'],['sf-cta','cta'],['sf-about','about'],['sf-email','email'],['sf-phone','phone'],['sf-color','color'],['sf-bg','bg'],['sf-font','font']].forEach(function(p){
    var el=$(p[0]);if(el)el.addEventListener('input',function(){site[p[1]]=el.value;preview();});
  });
  if($('sf-services'))$('sf-services').addEventListener('input',function(){site.services=this.value.split('\n').map(function(s){return s.trim();}).filter(Boolean);preview();});
  if($('sf-items'))$('sf-items').addEventListener('input',function(){site.items=this.value.split('\n').map(function(s){return s.trim();}).filter(Boolean);preview();});
  document.querySelectorAll('[data-device]').forEach(function(b){b.onclick=function(){
    var w=b.dataset.device;$('sf-preview').style.width=w==='desktop'?'100%':w==='tablet'?'768px':'390px';
    document.querySelectorAll('[data-device]').forEach(function(x){x.classList.toggle('active',x===b);});
  };});
  if($('sf-add-section'))$('sf-add-section').onclick=function(){snapshot();site.sections.push({type:$('sf-new-section').value,on:true});preview();};
  if($('sf-undo'))$('sf-undo').onclick=function(){if(!undoStack.length)return;redoStack.push(JSON.stringify(site));site=JSON.parse(undoStack.pop());syncForm();preview();};
  if($('sf-redo'))$('sf-redo').onclick=function(){if(!redoStack.length)return;undoStack.push(JSON.stringify(site));site=JSON.parse(redoStack.pop());syncForm();preview();};
  if($('sf-reset'))$('sf-reset').onclick=function(){setSite(makeSite({kind:site.kind}));};
  if($('sf-export-zip'))$('sf-export-zip').onclick=exportZip;
  if($('sf-export-html'))$('sf-export-html').onclick=function(){download(slug(site.name)+'.html',renderSite(site,true));};
  if($('sf-logo'))$('sf-logo').addEventListener('change',function(){
    var f=this.files[0];if(!f)return;var r=new FileReader();
    r.onload=function(){snapshot();site.logo=r.result;preview();};r.readAsDataURL(f);
  });
}
function lines(id){var el=$(id);return el?el.value.split('\n').map(function(s){return s.trim();}).filter(Boolean):[];}
function val(id){var el=$(id);return el?el.value.trim():'';}

function initTools(){
  var tool=document.body.dataset.tool;
  if(tool==='prompt'&&$('gen-btn'))$('gen-btn').onclick=function(){
    if(!val('prompt')){$('sf-msg').textContent='Describe your website first — for example: “A portfolio for a photographer named Sara, dark and elegant.”';return;}
    setSite(promptToSite(val('prompt')));
  };
  if(tool==='business'&&$('gen-btn'))$('gen-btn').onclick=function(){
    setSite(makeSite({kind:'business',name:val('biz-name')||'Your Business',headline:val('biz-headline')||(val('biz-category')?('Trusted '+(val('biz-category').toLowerCase())+' services'):'We build things people love'),
      color:val('biz-color')||'#c2410c',about:val('biz-about')||undefined,services:lines('biz-services').length?lines('biz-services'):undefined,
      email:val('biz-email')||undefined,phone:val('biz-phone')||undefined,logo:site.logo}));
  };
  if(tool==='landing'&&$('gen-btn'))$('gen-btn').onclick=function(){
    setSite(makeSite({kind:'landing',name:val('lp-name')||'Your Product',headline:val('lp-headline')||'The simpler way to get it done',
      sub:val('lp-sub')||undefined,cta:val('lp-cta')||'Start free',color:val('lp-color')||'#1d4ed8',
      items:lines('lp-features').length?lines('lp-features'):undefined}));
  };
  if(tool==='portfolio'&&$('gen-btn'))$('gen-btn').onclick=function(){
    var kind=val('pf-type')==='blog'?'blog':'portfolio';
    setSite(makeSite({kind:kind,name:val('pf-name')||'Your Name',headline:val('pf-headline')||'Hello, I make useful things',
      about:val('pf-about')||undefined,color:val('pf-color')||'#111827',
      items:lines('pf-items').length?lines('pf-items'):undefined,
      services:lines('pf-services').length?lines('pf-services'):undefined,email:val('pf-email')||undefined}));
  };
  if(tool==='url'){
    var pre=new URLSearchParams(location.search).get('url');
    if(pre&&$('site-url'))$('site-url').value=pre;
    var report=function(a){
      $('analysis').innerHTML='<h3>Analysis report</h3><dl>'+
      '<dt>Title</dt><dd>'+esc(a.title||'—')+'</dd>'+
      '<dt>Description</dt><dd>'+esc(a.description||'—')+'</dd>'+
      '<dt>Language</dt><dd>'+esc(a.lang||'—')+'</dd>'+
      '<dt>Most-used colour</dt><dd><span class="swatch" style="background:'+esc(a.topColor)+'"></span>'+esc(a.topColor)+' ('+a.colorCount+' colours found)</dd>'+
      '<dt>Typography</dt><dd>'+esc(a.font)+'</dd>'+
      '<dt>Headings found</dt><dd>'+(a.headings.length?esc(a.headings.join(' · ')):'—')+'</dd>'+
      '<dt>Structure</dt><dd>'+a.links+' links · '+a.images+' images · navigation '+(a.hasNav?'yes':'no')+' · form '+(a.hasForm?'yes':'no')+' · '+Math.round(a.bytes/1024)+' KB of HTML</dd></dl>'+
      '<p class="note">SiteForge generated an original design inspired by this structure and colour. No text, images or code were copied from the source site.</p>';
      var name=(a.title||'My Website').split(/[|–—-]/)[0].trim().slice(0,40)||'My Website';
      setSite(makeSite({kind:a.hasForm?'business':'landing',name:name,color:a.topColor,
        headline:a.headings[0]&&a.headings[0].length<80?'A fresh take on '+name:'Welcome to '+name,
        sub:'An original, editable website inspired by the layout you analyzed. Replace this text with your own offer, then export the ZIP.'}));
    };
    var fail=function(msg){$('analysis').innerHTML='<p class="error">'+esc(msg)+'</p>';};
    if($('analyze-btn'))$('analyze-btn').onclick=function(){
      var u=val('site-url');
      var parsed;try{parsed=new URL(u);}catch(e){fail('That is not a valid URL. Include https:// — for example https://example.com');return;}
      if(!/^https?:$/.test(parsed.protocol)){fail('Only public http:// or https:// URLs can be analyzed.');return;}
      $('analysis').innerHTML='<p>Fetching '+esc(u)+' …</p>';
      var tries=[u,'https://api.allorigins.win/raw?url='+encodeURIComponent(u),'https://corsproxy.io/?url='+encodeURIComponent(u)];
      (function next(i){
        if(i>=tries.length){fail('This site could not be fetched from your browser (CORS or bot protection). That is a real limitation of static hosting — no fake result was created. Use the HTML upload below instead: save the page (Ctrl+S) and upload the .html file.');return;}
        fetch(tries[i]).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();})
          .then(function(html){if(html.length<200)throw new Error('empty');report(analyzeHTML(html,u));})
          .catch(function(){next(i+1);});
      })(0);
    };
    if($('html-upload'))$('html-upload').addEventListener('change',function(){
      var f=this.files[0];if(!f)return;var r=new FileReader();
      r.onload=function(){report(analyzeHTML(String(r.result),f.name));};r.readAsText(f);
    });
  }
}
document.addEventListener('DOMContentLoaded',function(){initEditor();initTools();});
})();
