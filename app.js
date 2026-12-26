(() => {
  'use strict';
  const data=window.PORTFOLIO;
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const paths={people:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6M21 20v-3a6 6 0 0 0-4-5"/>',cart:'<path d="m3 3 2 2 2 11h12l2-9H6M9 21h.01M18 21h.01"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',box:'<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm0 10v9M3 8l9 5 9-5M8 5l9 5"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',route:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"/>',file:'<path d="M5 3h10l4 4v14H5V3Zm10 0v5h4M8 12h8M8 16h6"/>',book:'<path d="M12 5v16M3 4h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3V4Z"/>',check:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/>',link:'<path d="m10 7 2-2a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-7 0m5 2-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 0"/>',data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 11h18M7 15h3M14 15h3"/>',code:'<path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18"/>',layers:'<path d="m12 3 10 6-10 6L2 9l10-6ZM2 14l10 6 10-6M2 18l10 6 10-6"/>',test:'<path d="M8 3h8M10 3v6l-6 10c-1 2 0 3 2 3h12c2 0 3-1 2-3L14 9V3M8 15h8"/>'};
  const icon=name=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.layers}</svg>`;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels={
    accessibilitySkip:['Skip to content','انتقل للمحتوى'],name:['Youssef Adel','يوسف عادل'],navWork:['Projects','المشاريع'],navApproach:['More work','مشاريع أخرى'],navToolkit:['Skills','المهارات'],navContact:['Contact me ↗','تواصل معي ↖'],language:['العربية','English'],
    locationLabel:['Sheikh Zayed, Giza, Egypt','الشيخ زايد، الجيزة، مصر'],jobTitle:['Software Developer','مطوّر برمجيات'],heroStatement:['I build interfaces. And the systems behind them.','أبني الواجهات والأنظمة اللي بتشغّلها.'],heroFoot:['Frontend · Backend · Data · Integrations','واجهات · أنظمة خلفية · بيانات · ربط الخدمات'],explore:['See projects','شوف المشاريع'],cv:['Download CV','تحميل السيرة الذاتية'],
    workTitle:['Selected projects','مشاريع مختارة'],workIntro:['What each platform does and the features it offers.','كل نظام بيعمل إيه وأهم الخصائص اللي بيقدمها.'],
    contribution:['What I worked on','دوري في المشروع'],example:['Interactive example','مثال تفاعلي'],exampleHint:['Sample data only','بيانات تجريبية'],technical:['Explore features and workflow','تفاصيل الخصائص وخطوات الاستخدام'],
    systemMap:['Features','الخصائص'],workflow:['Walkthrough','الخطوات'],diagramLabel:['Illustration','رسم توضيحي'],moduleHint:['Choose a feature to read more.','اختار خاصية عشان تعرف تفاصيلها.'],previous:['Previous','السابق'],next:['Next','التالي'],stepOf:['of','من'],care:['Why it matters','ليه ده مهم؟'],
    otherTitle:['Other projects','مشاريع تانية'],otherIntro:['More platforms, workflows and business applications.','منصات وتدفّقات عمل وتطبيقات في مجالات مختلفة.'],
    toolkitTitle:['Technical skills','المهارات التقنية'],toolkitText:['I work across the frontend, backend and database. I’m also open to the tools a new project calls for.','بشتغل على الواجهات والخوادم وقواعد البيانات، ومستعد أتعلم الأدوات اللي يحتاجها مشروعك.'],
    backend:['Backend & APIs','الخوادم وواجهات البرمجة'],frontend:['Frontend','واجهات المستخدم'],data:['Databases & testing','قواعد البيانات والاختبارات'],
    contactEyebrow:['Get in touch','تواصل معي'],contactTitle:['Let’s talk.','نتكلّم؟'],contactText:['I’m open to new projects and software development roles in Egypt and abroad. Send me your idea or a role description.','متاح لمشاريع جديدة وفرص تطوير برمجيات داخل مصر وخارجها. ابعت لي فكرتك أو تفاصيل الوظيفة.'],
    copyEmail:['Copy email','انسخ البريد'],copied:['Email copied','تم النسخ'],copyFailed:['Open email','افتح البريد'],phone:['+20 100 437 4112','+20 100 437 4112'],backTop:['Back to top ↑','أعلى الصفحة ↑']
  };
  const copy={en:{},ar:{}};
  for(const [key,pair] of Object.entries(labels)){copy.en[key]=pair[0];copy.ar[key]=pair[1]}
  let lang='en';try{lang=localStorage.getItem('ya-portfolio-language')==='ar'?'ar':'en'}catch{}
  let current='duam',moduleIndex=0,step=0,mode='map';
  const t=k=>copy[lang][k],v=a=>a[lang==='ar'?1:0],project=()=>data.projects.find(p=>p.id===current);
  function translate(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.dir=document.documentElement.dir;$$('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));$$('[data-i18n-html]').forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));$('#language').setAttribute('aria-label',lang==='en'?'Switch to Arabic':'Switch to English');$('#language').lang=lang==='en'?'ar':'en';for(const [sel,en,ar] of [['nav','Main navigation','القائمة الرئيسية'],['.brand','Youssef Adel, home','يوسف عادل، الصفحة الرئيسية']])$(sel).setAttribute('aria-label',lang==='ar'?ar:en);document.title=lang==='en'?'Youssef Adel — Software Developer':'يوسف عادل — مطوّر برمجيات'}
  function renderLists(){
    $('#project-tabs').innerHTML=data.projects.map(p=>'<article class="work-card"><div class="project-copy"><div class="work-top">'+icon(({duam:'shield',wakp:'book',alemran:'box',elomda:'cart',crm:'people',kingbar:'box'})[p.id])+'<span>'+esc(v(p.kind))+'</span>'+(p.fromScratch?'<span class="scratch-badge">'+v(['Built from scratch','بنيته من الصفر'])+'</span>':'')+'</div><h3>'+(p.url?'<a class="card-link" href="'+p.url+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc((lang==='ar'?p.arLabel:p.label)+' — '+v(['Visit website, opens in a new tab','زيارة الموقع، يفتح في نافذة جديدة']))+'">'+esc(lang==='ar'?p.arLabel:p.label)+'<span class="card-arrow" aria-hidden="true">↗</span></a>':esc(lang==='ar'?p.arLabel:p.label))+'</h3><p>'+esc(v(p.overview))+'</p><ul>'+p.features.map(x=>'<li>'+esc(v(x))+'</li>').join('')+'</ul>'+(p.platform?'<a class="dashboard-link" href="'+p.platform+'" target="_blank" rel="noopener noreferrer">'+v(['Learning platform ↗','المنصة التعليمية ↖'])+'</a>':'')+(p.dashboard?'<a class="dashboard-link" href="'+p.dashboard+'" target="_blank" rel="noopener noreferrer">'+v(['Dashboard ↗','لوحة التحكم ↖'])+'</a>':'')+'<div class="stack">'+p.stack.map(x=>'<span class="tag">'+esc(x)+'</span>').join('')+'</div></div></article>').join('');
    $('#other-projects').innerHTML=data.other.map(p=>`<details><summary><span class="project-name">${esc(p.name)}</span><span class="project-scope">${esc(v(p.title))}</span><span class="plus" aria-hidden="true">+</span></summary><div class="directory-details">${p.fromScratch?`<span class="scratch-badge">${v(["Built from scratch","بنيته من الصفر"])}</span>`:""}<p>${esc(v(p.overview))}</p><ul>${p.features.map(x=>`<li>${esc(v(x))}</li>`).join("")}</ul>${p.url?`<a class="project-visit" href="${p.url}" target="_blank" rel="noopener noreferrer">${v(["Visit website ↗","زيارة الموقع ↖"])}</a>`:""}${p.dashboard?`<a class="dashboard-link" href="${p.dashboard}" target="_blank" rel="noopener noreferrer">${v(["Dashboard ↗","لوحة التحكم ↖"])}</a>`:""}<div class="stack">${p.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</div></div></details>`).join('');
  }
  function syncTheme(){
    const light=document.documentElement.dataset.theme==='light';
    $('#theme').innerHTML=light?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15a8 8 0 0 1-11-11 8 8 0 1 0 11 11Z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>';
    const label=light?v(['Switch to dark mode','تفعيل الوضع الداكن']):v(['Switch to light mode','تفعيل الوضع الفاتح']);
    $('#theme').setAttribute('aria-label',label);$('#theme').title=label;
    document.querySelector('meta[name="theme-color"]').content=light?'#f3f6fa':'#111820';
  }
  $('#theme').addEventListener('click',()=>{
    const next=document.documentElement.dataset.theme==='light'?'dark':'light';
    document.documentElement.dataset.theme=next;try{localStorage.setItem('ya-theme',next)}catch{}
    syncTheme();
  });
  function render(){translate();renderLists();syncTheme()}
  $('#language').addEventListener('click',()=>{lang=lang==='en'?'ar':'en';try{localStorage.setItem('ya-portfolio-language',lang)}catch{}render();enhanceMotion();updateProgress()});
  let copyTimer;$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('ayoussef843@gmail.com');$('#copy-email').textContent=t('copied');clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('#copy-email').textContent=t('copyEmail'),2400)}catch{$('#copy-email').textContent=t('copyFailed');location.href='mailto:ayoussef843@gmail.com'}});
  $$('.tool-group').forEach((group,i)=>{
    const text=group.querySelector('p'),tools=text.textContent.split(' · ');
    text.innerHTML=tools.map(tool=>'<span class="skill-chip">'+esc(tool)+'</span>').join('');
    group.insertAdjacentHTML('afterbegin','<span class="skill-symbol" aria-hidden="true">'+icon(['code','layers','data'][i])+'</span>');
  });
  render();
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  let revealObserver;
  function enhanceMotion(){
    if(motionPreference.matches)return;
    if(revealObserver)revealObserver.disconnect();
    revealObserver=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        entry.target.animate(
          [{opacity:.15,transform:'translateY(48px)'},{opacity:1,transform:'translateY(0)'}],
          {duration:1050,delay:Number(entry.target.dataset.stagger||0),easing:'cubic-bezier(.16,1,.3,1)'});
        if(entry.target.classList.contains('work-card')){
          entry.target.querySelectorAll('.project-copy>*').forEach((child,i)=>child.animate(
            [{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],
            {duration:700,delay:60+i*90,easing:'cubic-bezier(.16,1,.3,1)'}));
        }
        revealObserver.unobserve(entry.target);
      }
    },{threshold:.06});
    $$('.work-card,.toolkit,.directory details,.section-heading,.contact-top').forEach((el,i)=>{
      el.dataset.stagger=el.classList.contains('work-card')?String((i%2)*140):'0';
      revealObserver.observe(el);
    });
    $$('.directory details').forEach(el=>el.addEventListener('toggle',()=>{
      if(el.open&&!motionPreference.matches)el.querySelector('.directory-details').animate(
        [{opacity:0,transform:'translateY(-5px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:260,easing:'ease-out'});
    }));
  }
  document.addEventListener('pointermove',e=>{
    if(motionPreference.matches||e.pointerType!=='mouse')return;
    const card=e.target.closest('.work-card');
    if(!card)return;
    const r=card.getBoundingClientRect();
    card.style.setProperty('--preview-x',(((e.clientX-r.left)/r.width-.5)*12)+'px');
    card.style.setProperty('--preview-y',(((e.clientY-r.top)/r.height-.5)*9)+'px');
    card.style.setProperty('--tilt-x',((.5-(e.clientY-r.top)/r.height)*4)+'deg');
    card.style.setProperty('--tilt-y',(((e.clientX-r.left)/r.width-.5)*4)+'deg');
    card.style.setProperty('--spot-x',(e.clientX-r.left)+'px');
    card.style.setProperty('--spot-y',(e.clientY-r.top)+'px');
  },{passive:true});
  document.addEventListener('pointerout',e=>{
    const card=e.target.closest('.work-card');
    if(card&&!(e.relatedTarget instanceof Node&&card.contains(e.relatedTarget))){
      for(const [key,value] of [['--preview-x','0px'],['--preview-y','0px'],['--tilt-x','0deg'],['--tilt-y','0deg']])card.style.setProperty(key,value);
    }
  });
  const atmosphere=document.createElement('div');atmosphere.className='ambient';atmosphere.setAttribute('aria-hidden','true');atmosphere.innerHTML='<i></i><i></i>';document.body.prepend(atmosphere);
  const progress=document.createElement('div');
  progress.className='reading-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
  let scrolling=false;
  function updateProgress(){
    const max=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
    document.querySelector('.header').classList.toggle('scrolled',scrollY>24);
    if(!motionPreference.matches && matchMedia('(min-width: 900px)').matches){
      const art=$('.cover-lines');
      if(art){const r=art.getBoundingClientRect();art.style.setProperty('--scroll-shift',Math.max(-14,Math.min(14,(innerHeight*.5-r.top-r.height*.5)*.04))+'px')}
    }
    scrolling=false;
  }
  addEventListener('scroll',()=>{if(!scrolling){scrolling=true;requestAnimationFrame(updateProgress)}},{passive:true});
  addEventListener('resize',updateProgress,{passive:true});
  motionPreference.addEventListener('change',()=>{
    if(motionPreference.matches){revealObserver?.disconnect()}
    else enhanceMotion();
  });
  enhanceMotion();updateProgress();

  // Continuous original canvas scene. No video download or external runtime.
  const scene=document.createElement('canvas');
  scene.className='live-scene';scene.setAttribute('aria-hidden','true');$('.mast').prepend(scene);
  const context=scene.getContext('2d');
  let sceneWidth=0,sceneHeight=0,frame=0,lastFrame=0;
  const sceneArea=$('.mast');
  function fitScene(){
    const r=sceneArea.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,1.5);
    sceneWidth=r.width;sceneHeight=r.height;
    scene.width=Math.round(r.width*ratio);scene.height=Math.round(r.height*ratio);
    context.setTransform(ratio,0,0,ratio,0,0);
  }
  function sceneLine(points,color,width=1){
    context.beginPath();points.forEach((p,i)=>i?context.lineTo(p[0],p[1]):context.moveTo(p[0],p[1]));
    context.strokeStyle=color;context.lineWidth=width;context.stroke();
  }
  function drawScene(now){
    frame=0;
    if(document.hidden)return;
    if(now-lastFrame<32){frame=requestAnimationFrame(drawScene);return}
    lastFrame=now;
    const w=sceneWidth,h=sceneHeight,time=now*.0002;
    context.clearRect(0,0,w,h);
    const mobile=w<700,cx=w*(mobile?.55:.65),cy=h*(mobile?.65:.52),radius=Math.min(w*.42,h*.6);
    const project=(x,y,z)=>{
      const rot=time*.22,xx=x*Math.cos(rot)-z*Math.sin(rot),zz=x*Math.sin(rot)+z*Math.cos(rot);
      const scale=850/(1000+zz);
      return [cx+xx*scale,cy+(y+zz*.32)*scale];
    };
    // Orbiting geometric planes and travelling signals.
    for(let ring=0;ring<3;ring++){
      const points=[];
      for(let i=0;i<=90;i++){
        const a=i/90*Math.PI*2;
        points.push(project(Math.cos(a)*radius,Math.sin(a)*radius*.22+(ring-1)*78,Math.sin(a)*radius));
      }
      sceneLine(points,'rgba(140,176,216,'+(mobile?.11:.2)+')',.8);
      for(let n=0;n<3;n++){
        const a=time*(.5+ring*.15)+n*Math.PI*2/3;
        const point=project(Math.cos(a)*radius,Math.sin(a)*radius*.22+(ring-1)*78,Math.sin(a)*radius);
        const glow=context.createRadialGradient(point[0],point[1],0,point[0],point[1],12);
        glow.addColorStop(0,'rgba(175,205,241,.4)');glow.addColorStop(1,'rgba(175,205,241,0)');
        context.fillStyle=glow;context.fillRect(point[0]-12,point[1]-12,24,24);
        context.beginPath();context.arc(point[0],point[1],1.8,0,Math.PI*2);context.fillStyle='#aec6e4';context.fill();
      }
    }
    for(let i=0;i<18;i++){
      const a=i*2.39996+time*.09;
      const p=project(Math.cos(a)*radius*(.4+(i%4)*.2),Math.sin(a*1.5)*radius*.45,Math.sin(a)*radius);
      context.fillStyle='rgba(179,202,230,.23)';context.fillRect(p[0],p[1],1.5,1.5);
    }
    // Slow moving horizontal lines give depth without crossing the text at full opacity.
    for(let i=0;i<5;i++){
      const y=((i/5+time*.018)%1)*h;
      sceneLine([[w*.52,y],[w*.91,y]],'rgba(148,175,209,.045)',.7);
    }
    if(!motionPreference.matches)frame=requestAnimationFrame(drawScene);
  }
  function runScene(){
    cancelAnimationFrame(frame);fitScene();
    if(!document.hidden)frame=requestAnimationFrame(drawScene);
  }
  new ResizeObserver(runScene).observe(sceneArea);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else runScene()});
  motionPreference.addEventListener('change',runScene);
  runScene();
  // Repeated card halo motion stays behind readable text.
  $$('.tool-group').forEach((el,i)=>el.style.setProperty('--phase',(-i*2)+'s'));

})();
