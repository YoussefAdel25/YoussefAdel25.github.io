(() => {
  'use strict';
  const data=window.PORTFOLIO;
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const paths={people:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6M21 20v-3a6 6 0 0 0-4-5"/>',cart:'<path d="m3 3 2 2 2 11h12l2-9H6M9 21h.01M18 21h.01"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',box:'<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm0 10v9M3 8l9 5 9-5M8 5l9 5"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',route:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"/>',file:'<path d="M5 3h10l4 4v14H5V3Zm10 0v5h4M8 12h8M8 16h6"/>',book:'<path d="M12 5v16M3 4h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3V4Z"/>',check:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/>',link:'<path d="m10 7 2-2a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-7 0m5 2-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 0"/>',data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 11h18M7 15h3M14 15h3"/>',code:'<path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18"/>',layers:'<path d="m12 3 10 6-10 6L2 9l10-6ZM2 14l10 6 10-6M2 18l10 6 10-6"/>',test:'<path d="M8 3h8M10 3v6l-6 10c-1 2 0 3 2 3h12c2 0 3-1 2-3L14 9V3M8 15h8"/>'};
  const icon=name=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.layers}</svg>`;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels={
    accessibilitySkip:['Skip to content','انتقل للمحتوى'],name:['Youssef Adel','يوسف عادل'],navWork:['Projects','المشاريع'],navApproach:['More work','مشاريع أخرى'],navToolkit:['Skills','المهارات'],navContact:['Contact me ↗','تواصل معي ↖'],language:['العربية','English'],
    locationLabel:['Giza, Egypt','الجيزة، مصر'],jobTitle:['Software Developer','مطوّر برمجيات'],heroFoot:['Frontend · Backend · Data · Integrations','واجهات · أنظمة خلفية · بيانات · ربط الخدمات'],explore:['See projects','شوف المشاريع'],cv:['Download CV','تحميل السيرة الذاتية'],
    workTitle:['Selected projects','مشاريع مختارة'],workIntro:['Pick a project to see my role and try a short example.','اختار مشروع عشان تعرف دوري وتجرّب مثال بسيط.'],
    contribution:['What I worked on','دوري في المشروع'],example:['Interactive example','مثال تفاعلي'],exampleHint:['Sample data only','بيانات تجريبية'],technical:['Explore features and workflow','تفاصيل الخصائص وخطوات الاستخدام'],
    systemMap:['Features','الخصائص'],workflow:['Walkthrough','الخطوات'],diagramLabel:['Illustration','رسم توضيحي'],moduleHint:['Choose a feature to read more.','اختار خاصية عشان تعرف تفاصيلها.'],previous:['Previous','السابق'],next:['Next','التالي'],stepOf:['of','من'],care:['Why it matters','ليه ده مهم؟'],
    otherTitle:['Other projects','مشاريع تانية'],otherIntro:['Open a project for a quick look at my contribution.','افتح أي مشروع عشان تعرف اشتغلت فيه على إيه.'],
    toolkitTitle:['Technical skills','المهارات التقنية'],toolkitText:['I work across the frontend, backend and database. I’m also open to the tools a new project calls for.','بشتغل على الواجهات والخوادم وقواعد البيانات، ومستعد أتعلم الأدوات اللي يحتاجها مشروعك.'],
    backend:['Backend & APIs','الخوادم وواجهات البرمجة'],frontend:['Frontend','واجهات المستخدم'],data:['Databases & testing','قواعد البيانات والاختبارات'],
    contactEyebrow:['Get in touch','تواصل معي'],contactTitle:['Let’s talk.','نتكلّم؟'],contactText:['I’m open to new projects and software development roles in Egypt and abroad. Send me your idea or a role description.','متاح لمشاريع جديدة وفرص تطوير برمجيات داخل مصر وخارجها. ابعت لي فكرتك أو تفاصيل الوظيفة.'],
    copyEmail:['Copy email','انسخ البريد'],copied:['Email copied','تم النسخ'],copyFailed:['Open email','افتح البريد'],phone:['+20 100 437 4112','+20 100 437 4112'],footer:['The examples illustrate my role in team projects. All sample interactions run in your browser.','الأمثلة بتوضّح دوري ضمن فريق العمل، وكل التجارب بتشتغل في متصفحك.'],backTop:['Back to top ↑','أعلى الصفحة ↑']
  };
  const copy={en:{},ar:{}};
  for(const [key,pair] of Object.entries(labels)){copy.en[key]=pair[0];copy.ar[key]=pair[1]}
  let changed=false;
  function renderDemo(){
    const p=project(),demo=p.demo;
    $('#demo-symbol').innerHTML=icon(({duam:'shield',wakp:'book',alemran:'box',elomda:'cart'})[p.id]);
    $('#demo-title').textContent=v(demo.heading);
    $('#demo-fields').innerHTML=demo.fields.map(([label,before,after])=>
      '<div><dt>'+esc(v(label))+'</dt><dd class="'+(changed&&after?'updated':'')+'">'+esc(v(changed&&after?after:before))+'</dd></div>'
    ).join('');
    $('#demo-result').textContent=v(demo.notes[changed?1:0]);
    $('#demo-action').textContent=v(changed?demo.reset:demo.action);
  }
  $('#demo-action').addEventListener('click',()=>{changed=!changed;renderDemo()});
  let lang='en';try{lang=localStorage.getItem('ya-portfolio-language')==='ar'?'ar':'en'}catch{}
  let current='duam',moduleIndex=0,step=0,mode='map';
  const t=k=>copy[lang][k],v=a=>a[lang==='ar'?1:0],project=()=>data.projects.find(p=>p.id===current);
  function translate(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.dir=document.documentElement.dir;$$('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));$$('[data-i18n-html]').forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));$('#language').setAttribute('aria-label',lang==='en'?'Switch to Arabic':'Switch to English');$('#language').lang=lang==='en'?'ar':'en';for(const [sel,en,ar] of [['nav','Main navigation','القائمة الرئيسية'],['#project-tabs','Projects','المشاريع'],['.view-switch','Details','التفاصيل'],['#modules','Features','الخصائص'],['#project-stack','Tools','الأدوات'],['.brand','Youssef Adel, home','يوسف عادل، الصفحة الرئيسية']])$(sel).setAttribute('aria-label',lang==='ar'?ar:en);document.title=lang==='en'?'Youssef Adel — Software Developer':'يوسف عادل — مطوّر برمجيات'}
  function renderTabs(){
    $('#project-tabs').innerHTML=data.projects.map(p=>`<button class="project-tab" type="button" role="tab" id="tab-${p.id}" aria-controls="case-panel" aria-selected="${p.id===current}" tabindex="${p.id===current?0:-1}" data-project="${p.id}"><span class="project-emblem">${icon(({duam:'shield',wakp:'book',alemran:'box',elomda:'cart'})[p.id])}</span><strong>${esc(lang==='en'?p.label:p.arLabel)}</strong><small>${esc(v(p.kind))}</small></button>`).join('');
  }
  function renderModule(){let m=project().modules[moduleIndex];$('#module-detail-title').textContent=v(m.name);$('#module-detail-text').textContent=v(m.text);$$('.module').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===moduleIndex)))}
  function renderStep(){let p=project(),s=p.steps[step];$('#steps').innerHTML=p.steps.map((x,i)=>`<li><button class="step-button" type="button" data-step="${i}"${i===step?' aria-current="step"':''}><span class="step-circle">0${i+1}</span><span>${esc(v(x.name))}</span></button></li>`).join('');$('#step-count').textContent=`${String(step+1).padStart(2,'0')} ${t('stepOf')} ${String(p.steps.length).padStart(2,'0')}`;$('#step-title').textContent=v(s.title);$('#step-text').textContent=v(s.text);$('#previous-step').disabled=step===0;$('#next-step').disabled=step===p.steps.length-1;$('#step-meta').textContent=`${step+1} / ${p.steps.length}`}
  function renderCase(){
    let p=project();renderTabs();renderDemo();$('#case-panel').setAttribute('aria-labelledby','tab-'+p.id);$('#project-kind').textContent=(lang==='ar'?p.arLabel:p.label)+' / '+v(p.kind);$('#project-title').textContent=v(p.title);$('#project-summary').textContent=v(p.summary);$('#project-role').textContent=v(p.role);$('#project-contributions').innerHTML=p.contributions.map(x=>`<li>${esc(v(x))}</li>`).join('');$('#project-stack').innerHTML=p.stack.map(x=>`<span class="tag">${esc(x)}</span>`).join('');$('#map-hub').textContent=(lang==='en'?p.label:p.arLabel)+' / '+v(p.kind);$('#modules').innerHTML=p.modules.map((m,i)=>`<button class="module" type="button" data-module="${i}" aria-pressed="${i===moduleIndex}">${icon(m.icon)}<span>${esc(v(m.name))}</span></button>`).join('');$('#flow-title').textContent=v(p.flowName);$('#care-text').textContent=v(p.care);renderModule();renderStep();setMode(mode);
  }
  function setMode(m){mode=m;$('#system-map').hidden=m!=='map';$('#workflow').hidden=m!=='flow';$('#map-view').setAttribute('aria-selected',String(m==='map'));$('#flow-view').setAttribute('aria-selected',String(m==='flow'));$('#map-view').tabIndex=m==='map'?0:-1;$('#flow-view').tabIndex=m==='flow'?0:-1}
  function selectProject(id,focus=false){if(!data.projects.some(p=>p.id===id))return;current=id;moduleIndex=0;step=0;changed=false;mode='map';$('.deep-dive').open=false;renderCase();if(focus)$('#tab-'+id).focus()}
  function renderLists(){
    $('#other-projects').innerHTML=data.other.map(p=>`<details><summary><span class="project-name">${esc(p.name)}</span><span class="project-scope">${esc(v(p.title))}</span><span class="plus" aria-hidden="true">+</span></summary><div class="directory-details"><p>${esc(v(p.text))}</p><div class="stack">${p.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</div></div></details>`).join('');
  }
  function render(){translate();renderCase();renderLists()}
  $('#language').addEventListener('click',()=>{lang=lang==='en'?'ar':'en';try{localStorage.setItem('ya-portfolio-language',lang)}catch{}render()});
  $('#project-tabs').addEventListener('click',e=>{let b=e.target.closest('[data-project]');if(b)selectProject(b.dataset.project,true)});
  $('#project-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let n=data.projects.findIndex(p=>p.id===current);if(e.key==='Home')n=0;else if(e.key==='End')n=data.projects.length-1;else{let delta=e.key==='ArrowRight'?1:-1;if(lang==='ar')delta*=-1;n=(n+delta+data.projects.length)%data.projects.length}selectProject(data.projects[n].id,true)});
  $('#modules').addEventListener('click',e=>{let b=e.target.closest('[data-module]');if(b){moduleIndex=Number(b.dataset.module);renderModule()}});
  $('#steps').addEventListener('click',e=>{let b=e.target.closest('[data-step]');if(b){step=Number(b.dataset.step);renderStep();$('#steps').querySelector(`[data-step="${step}"]`).focus()}});
  $('#map-view').addEventListener('click',()=>setMode('map'));$('#flow-view').addEventListener('click',()=>setMode('flow'));
  $('.view-switch').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setMode(mode==='map'?'flow':'map');$(mode==='map'?'#map-view':'#flow-view').focus()}});
  $('#previous-step').addEventListener('click',()=>{if(step>0){step--;renderStep()}});$('#next-step').addEventListener('click',()=>{if(step<project().steps.length-1){step++;renderStep()}});
  let copyTimer;$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('ayoussef843@gmail.com');$('#copy-email').textContent=t('copied');clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('#copy-email').textContent=t('copyEmail'),2400)}catch{$('#copy-email').textContent=t('copyFailed');location.href='mailto:ayoussef843@gmail.com'}});
  render();
})();
