(() => {
  'use strict';
  const data=window.PORTFOLIO;
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const paths={people:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6M21 20v-3a6 6 0 0 0-4-5"/>',cart:'<path d="m3 3 2 2 2 11h12l2-9H6M9 21h.01M18 21h.01"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',box:'<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm0 10v9M3 8l9 5 9-5M8 5l9 5"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',route:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"/>',file:'<path d="M5 3h10l4 4v14H5V3Zm10 0v5h4M8 12h8M8 16h6"/>',book:'<path d="M12 5v16M3 4h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3V4Z"/>',check:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/>',link:'<path d="m10 7 2-2a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-7 0m5 2-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 0"/>',data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 11h18M7 15h3M14 15h3"/>',code:'<path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18"/>',layers:'<path d="m12 3 10 6-10 6L2 9l10-6ZM2 14l10 6 10-6M2 18l10 6 10-6"/>',test:'<path d="M8 3h8M10 3v6l-6 10c-1 2 0 3 2 3h12c2 0 3-1 2-3L14 9V3M8 15h8"/>'};
  const icon=name=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.layers}</svg>`;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const copy={
    en:{navWork:'Work',navApproach:'Approach',navToolkit:'Toolkit',navContact:'Let’s talk ↗',name:'Youssef Adel',roleLabel:'Software Developer / Giza, Egypt',heroA:'I build the systems',heroB:'behind the screen.',heroText:'From user journeys to business rules, APIs and data. I develop connected software that helps teams run their operations.',explore:'Explore my work',cv:'Download CV',systemLabel:'A way I approach systems',systemTitle:'A useful interface is only the beginning.',systemCopy:'Select a layer to explore the thinking behind a complete software workflow.',heroFoot:'Frontend · Backend · Data · Integrations',heroFoot2:'Professional contributions, explained through systems.',workEyebrow:'Selected work / Interactive case studies',workTitle:'Explore what makes a system work.',workIntro:'Choose a project. Explore its modules, my contribution and an illustrative workflow.',contribution:'My contribution',systemMap:'System map',workflow:'Workflow',diagramLabel:'Conceptual diagram',moduleHint:'Select a module to see my contribution.',care:'What needs care',caseFootnote:'These diagrams explain concepts from my contributions. They are not internal architecture diagrams or live company systems. Source code and company data remain private.',previous:'← Previous',next:'Next →',stepOf:'of',capEyebrow:'Capabilities / Connected to real work',capTitle:'More than a collection of screens.',capIntro:'The work happens across the boundaries between an interface, its rules and the systems it depends on.',seeWork:'Explore this work ↗',thinkingEyebrow:'How I work',thinkingTitle:'Careful with the parts people don’t see.',thinkingText:'A feature has to work beyond the happy path. These are recurring concerns in the systems I contribute to.',otherEyebrow:'More contributions',otherTitle:'Different domains. The same engineering care.',otherIntro:'Focused contributions across additional business applications.',toolkitTitle:'Tools support the work.',toolkitText:'My current experience is grounded in these tools. I’m open to learning the technologies each project needs.',backend:'Backend & integration',frontend:'Frontend & tooling',data:'Data & reliability',contactEyebrow:'Let’s build what comes next',contactTitle:'A new system.<br>A better existing one.',contactText:'I’m open to software development roles and project work across industries, with remote, hybrid or on-site teams.',copyEmail:'Copy email',copied:'Copied ✓',copyFailed:'Open email ↗',phone:'+20 100 437 4112',backTop:'Back to top ↑',footer:'Descriptions reflect my contributions within team projects. Company source code, internal screens and business data are not published here.',language:'العربية',accessibilitySkip:'Skip to content'},
    ar:{navWork:'المشاريع',navApproach:'منهجي',navToolkit:'الأدوات',navContact:'نتواصل ↖',name:'يوسف عادل',roleLabel:'مطوّر برمجيات / الجيزة، مصر',heroA:'أطوّر الأنظمة',heroB:'وراء كل واجهة.',heroText:'من رحلة المستخدم إلى قواعد العمل وواجهات API والبيانات. أساهم في تطوير برمجيات مترابطة تساعد الفرق على تشغيل أعمالها.',explore:'استكشف شغلي',cv:'تحميل السيرة الذاتية',systemLabel:'كيف أتعامل مع الأنظمة',systemTitle:'الواجهة الجيدة هي البداية.',systemCopy:'اختر طبقة لاستكشاف التفكير وراء تدفّق برمجي متكامل.',heroFoot:'واجهات · خلفية · بيانات · تكاملات',heroFoot2:'مساهمات مهنية، من خلال طريقة عمل الأنظمة.',workEyebrow:'مشاريع مختارة / دراسات حالة تفاعلية',workTitle:'استكشف ما يجعل النظام يعمل.',workIntro:'اختر مشروعًا، واستكشف وحداته ودوري فيه ومثالًا توضيحيًا لتدفّق العمل.',contribution:'مساهمتي',systemMap:'خريطة النظام',workflow:'تدفّق العمل',diagramLabel:'رسم توضيحي للمفاهيم',moduleHint:'اختر وحدة لعرض مساهمتي فيها.',care:'ما يحتاج اهتمامًا',caseFootnote:'الرسومات تشرح مفاهيم من مساهماتي، وليست خرائط البنية الداخلية أو أنظمة الشركات الفعلية. يظل الكود وبيانات الشركات خاصًا.',previous:'السابق →',next:'← التالي',stepOf:'من',capEyebrow:'القدرات / مرتبطة بشغل فعلي',capTitle:'الشغل أكبر من مجموعة شاشات.',capIntro:'القيمة تظهر في الترابط بين الواجهة وقواعد عملها والأنظمة التي تعتمد عليها.',seeWork:'استكشف هذا الشغل ↖',thinkingEyebrow:'كيف أعمل',thinkingTitle:'أهتم بالتفاصيل التي لا يراها المستخدم.',thinkingText:'الوظيفة تحتاج أن تعمل خارج المسار المثالي أيضًا. هذه اعتبارات متكررة في الأنظمة التي أساهم فيها.',otherEyebrow:'مساهمات إضافية',otherTitle:'مجالات مختلفة. واهتمام واحد بجودة الشغل.',otherIntro:'مساهمات محددة في تطبيقات أعمال إضافية.',toolkitTitle:'الأدوات تخدم الشغل.',toolkitText:'خبرتي الحالية مبنية على هذه الأدوات، وأنا منفتح لتعلّم التقنيات التي يحتاجها كل مشروع.',backend:'الخلفية والتكاملات',frontend:'الواجهات وأدوات التطوير',data:'البيانات والموثوقية',contactEyebrow:'نطوّر ما يأتي بعد ذلك',contactTitle:'نظام جديد.<br>أو تطوير نظام قائم.',contactText:'متاح لمناقشة وظائف تطوير البرمجيات والمشاريع في مجالات مختلفة، مع فرق تعمل عن بُعد أو بنظام هجين أو من مقر الشركة.',copyEmail:'نسخ البريد',copied:'تم النسخ ✓',copyFailed:'فتح البريد ↖',phone:'+20 100 437 4112',backTop:'للأعلى ↑',footer:'الأوصاف تعكس مساهماتي ضمن مشاريع فرق العمل. لا يُنشر هنا كود الشركات أو الشاشات الداخلية أو بيانات الأعمال.',language:'English',accessibilitySkip:'انتقل إلى المحتوى'}
  };

  Object.assign(copy.en, {
    heroA:'From an idea.',heroB:'To working software.',heroText:'I develop software across interfaces, backend logic, data and integrations. Open to new products, evolving systems and project ideas across industries.',
    systemLabel:'Inside a software project',systemTitle:'Connected from the start.',systemCopy:'Explore the layers that turn a useful idea into a working application.',heroFoot:'Software Developer · Open to projects',heroFoot2:'Different ideas. Thoughtful implementation.',
    workEyebrow:'Selected work / A growing collection',workTitle:'Experience you can explore.',workIntro:'A selection of my contributions across different domains. Explore the systems, the decisions and my role in the work.',
    capTitle:'The skills behind the work.',capIntro:'Experience across the interface, application logic and connected services, applied to each project’s needs.',
    scopeEyebrow:'Open to what’s next',scopeTitle:'Your project sets the direction.',scopeIntro:'A new product, an internal tool, a growing platform or an integration. Let’s start with what you need to make work.',
    scopeNewTitle:'Build something new',scopeNewText:'Shape requirements into connected interfaces, workflows and application features.',scopeEvolveTitle:'Move a system forward',scopeEvolveText:'Extend an existing application, improve its behavior and work through the details.',scopeConnectTitle:'Connect the pieces',scopeConnectText:'Bring services, APIs and business data into a useful software flow.',scopeContact:'Have a different idea? Let’s talk ↗',
    contactEyebrow:'New ideas are welcome',contactTitle:'What would you<br>like to build?',contactText:'Tell me about the problem, the product or the system you want to develop. I’m open to project work and software development roles across industries.'
  });
  Object.assign(copy.ar, {
    heroA:'من فكرة.',heroB:'إلى نظام يعمل.',heroText:'أطوّر البرمجيات عبر الواجهات ومنطق الخلفية والبيانات والتكاملات. متاح لمنتجات جديدة وتطوير أنظمة قائمة وأفكار مشاريع في مجالات مختلفة.',
    systemLabel:'داخل المشروع البرمجي',systemTitle:'أجزاء مترابطة من البداية.',systemCopy:'استكشف الطبقات التي تحوّل الفكرة إلى تطبيق يعمل.',heroFoot:'مطوّر برمجيات · متاح للمشاريع',heroFoot2:'أفكار مختلفة. وتنفيذ يهتم بالتفاصيل.',
    workEyebrow:'شغل مختار / مجموعة تتطور',workTitle:'خبرة تقدر تستكشفها.',workIntro:'نماذج من مساهماتي في مجالات مختلفة. استكشف الأنظمة والقرارات ودوري في الشغل.',
    capTitle:'المهارات وراء التنفيذ.',capIntro:'خبرة عبر الواجهة ومنطق التطبيق والخدمات المرتبطة به، تُستخدم حسب احتياج كل مشروع.',
    scopeEyebrow:'متاح لما يأتي بعد ذلك',scopeTitle:'مشروعك يحدد الاتجاه.',scopeIntro:'منتج جديد، أداة داخلية، منصة بتتطور أو تكامل بين خدمات. نبدأ من احتياجك وما تريد تحقيقه.',scopeNewTitle:'نبني شيئًا جديدًا',scopeNewText:'تحويل المتطلبات إلى واجهات مترابطة وتدفّقات عمل ووظائف للتطبيق.',scopeEvolveTitle:'نطوّر نظامًا قائمًا',scopeEvolveText:'إضافة وظائف للتطبيق وتحسين سلوكه والاهتمام بتفاصيل التنفيذ.',scopeConnectTitle:'نربط الأجزاء ببعضها',scopeConnectText:'جمع الخدمات وواجهات API وبيانات الأعمال في تدفّق برمجي مفيد.',scopeContact:'عندك فكرة مختلفة؟ نتكلم عنها ↖',
    contactEyebrow:'مساحة لأفكار جديدة',contactTitle:'تحب نطوّر<br>إيه مع بعض؟',contactText:'احكي لي عن المشكلة أو المنتج أو النظام الذي تريد تطويره. متاح للعمل على مشاريع ووظائف تطوير برمجيات في مجالات مختلفة.'
  });

  const heroLayers=[
    {icon:'people',name:['Interface','الواجهة'],text:['Make the user’s next step clear, including useful validation and feedback.','توضيح الخطوة التالية للمستخدم، مع تحقق واستجابة مفيدة.']},
    {icon:'check',name:['Validation','التحقق'],text:['Check inputs before they become business actions or persisted data.','التحقق من المدخلات قبل تحويلها إلى إجراءات أو بيانات محفوظة.']},
    {icon:'shield',name:['Permissions','الصلاحيات'],text:['Apply role, tenant and branch rules where access decisions belong.','تطبيق قواعد الدور والمؤسسة والفرع في موضع اتخاذ قرار الوصول.']},
    {icon:'layers',name:['Business logic','قواعد العمل'],text:['Connect the action to its workflow, state and domain-specific rules.','ربط الإجراء بتدفّق العمل وحالته وقواعد مجاله.']},
    {icon:'data',name:['Data','البيانات'],text:['Work with relational data, queries and the consistency the action needs.','التعامل مع البيانات العلائقية والاستعلامات والاتساق الذي يتطلبه الإجراء.']},
    {icon:'link',name:['Integrations','التكاملات'],text:['Handle external services with clear responses and recoverable behavior.','التعامل مع الخدمات الخارجية باستجابات واضحة وسلوك قابل للاستعادة.']}
  ];
  const capabilities=[
    {icon:'layers',title:['Business workflows','تدفّقات الأعمال'],text:['Connect forms, state, approvals and reports across operational modules.','ربط النماذج والحالات والموافقات والتقارير عبر وحدات التشغيل.'],project:'duam'},
    {icon:'shield',title:['Access that follows context','وصول يتبع السياق'],text:['Apply role, platform and branch boundaries across dashboards and APIs.','تطبيق حدود الدور والمنصة والفرع عبر لوحات التحكم وواجهات API.'],project:'duam'},
    {icon:'link',title:['Systems that connect','أنظمة تتكامل'],text:['Work with payment, online-meeting, ERP and webhook integrations.','العمل على تكاملات الدفع والاجتماعات وERP وWebhooks.'],project:'wakp'},
    {icon:'data',title:['Data that supports the task','بيانات تخدم المهمة'],text:['Build data-backed features, improve queries and apply product visibility rules.','تطوير وظائف تعتمد على البيانات وتحسين الاستعلامات وتطبيق قواعد رؤية المنتجات.'],project:'alemran'},
    {icon:'code',title:['Interfaces with real behavior','واجهات بسلوك فعلي'],text:['Develop customer and administration flows, from a cart to a kitchen display.','تطوير تدفّقات العملاء والإدارة، من السلة حتى عرض الطلب في المطبخ.'],project:'elomda'},
    {icon:'test',title:['Changes backed by checks','تغييرات تدعمها الاختبارات'],text:['Use automated tests, validation and troubleshooting around important application paths.','استخدام الاختبارات والتحقق وتتبع المشاكل حول المسارات المهمة للتطبيق.'],project:'duam'}
  ];
  const principles=[
    {title:['Permissions are part of the workflow.','الصلاحيات جزء من تدفّق العمل.'],text:['A hidden button is only one part of an access rule. My work includes backend and API checks that keep actions within the relevant role, tenant or branch scope.','إخفاء زر ليس إلا جزءًا من قاعدة الوصول. شغلي يشمل التحقق في الخلفية وواجهات API لإبقاء الإجراءات ضمن نطاق الدور أو المؤسسة أو الفرع.']},
    {title:['A retry should preserve useful work.','إعادة المحاولة تحافظ على الشغل المفيد.'],text:['In the dealer portal, I worked on retrying a failed stock check without reloading displayed prices. Form-recovery work applies the same concern to user input.','في بوابة الموزعين عملت على إعادة فحص المخزون دون إعادة تحميل الأسعار المعروضة. واستعادة النماذج تتعامل مع نفس الاهتمام بالنسبة لمدخلات المستخدم.']},
    {title:['Integrations have their own edge cases.','للتكاملات حالات تحتاج عناية.'],text:['Payment, meeting and webhook workflows cross system boundaries. My contributions include validation, response handling and safeguards around duplicate support replies and human handoff.','تدفّقات الدفع والاجتماعات وWebhooks تعبر بين أنظمة مختلفة. مساهماتي تشمل التحقق ومعالجة الاستجابات وضوابط لتكرار ردود الدعم وتسليم المحادثات للموظف.']},
    {title:['Tests should follow the business path.','الاختبارات تتبع مسار العمل.'],text:['I add and maintain tests around important behaviors such as access scopes, approvals, ordering and registration, alongside troubleshooting and regression checks.','أضيف وأصون اختبارات حول سلوكيات مهمة مثل نطاق الوصول والموافقات والطلبات والتسجيل، بجانب تتبع المشاكل وفحوصات التحقق من السلوك.']}
  ];
  let lang='en';try{lang=localStorage.getItem('ya-portfolio-language')==='ar'?'ar':'en'}catch{}
  let current='duam',moduleIndex=0,step=0,mode='map',heroIndex=0;
  const t=k=>copy[lang][k],v=a=>a[lang==='ar'?1:0],project=()=>data.projects.find(p=>p.id===current);
  function translate(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.dir=document.documentElement.dir;$$('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));$$('[data-i18n-html]').forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));$('#language').setAttribute('aria-label',lang==='en'?'Switch to Arabic':'Switch to English');$('#language').lang=lang==='en'?'ar':'en';document.title=lang==='en'?'Youssef Adel — Software Developer':'يوسف عادل — مطوّر برمجيات'}
  Object.assign(copy.en,{
    heroA:'Hi, I’m Youssef.',heroB:'I build software.',
    heroText:'I develop web interfaces, APIs and the systems that connect them. I work on new products and help teams extend the software they already use.',
    heroFoot:'Frontend · Backend · Data · Integrations',heroFoot2:'Open to new roles and project work',
    systemTitle:'Inside an order',run:'▶  Play example',stop:'Ⅱ  Pause',resume:'▶  Continue',again:'↻  Replay'
  });
  Object.assign(copy.ar,{
    heroA:'أهلًا، أنا يوسف.',heroB:'أطوّر البرمجيات.',
    heroText:'أبني واجهات الويب والأنظمة اللي بتشغّلها. أقدر أبدأ معاك من أول شاشة لحد ربطها بالبيانات والخدمات، أو أساعدك تطوّر منتج موجود.',
    heroFoot:'واجهات · أنظمة خلفية · بيانات · تكاملات',heroFoot2:'متاح لفرص عمل ومشاريع جديدة',
    systemTitle:'رحلة طلب شراء',run:'شغّل المثال ◀',stop:'إيقاف مؤقت Ⅱ',resume:'متابعة ◀',again:'إعادة ↻'
  });
  const order=[
    ['A buyer reviews the items and total. After one click, the order button shows progress and blocks a second click.','يراجع المشتري المنتجات والإجمالي. عند التأكيد، يظهر له أن الطلب قيد التنفيذ ويتوقف الزر عن استقبال ضغطة ثانية.'],
    ['The server checks each quantity and delivery address. The form points to any missing field without losing the buyer’s other entries.','يتحقق الخادم من الكميات وعنوان التسليم. توضّح الواجهة أي حقل ناقص وتحتفظ بباقي المدخلات.'],
    ['The server checks whether this buyer can place orders for the chosen account and branch.','يتأكد الخادم من حق المشتري في إرسال طلبات لهذا الحساب والفرع.'],
    ['The system checks stock and recalculates the total using current prices before accepting the order.','يتحقق النظام من المخزون ويحسب الإجمالي بالأسعار الحالية قبل قبول الطلب.'],
    ['The order, line items and stock reservation are saved together. If one step fails, the whole transaction rolls back.','يحفظ النظام الطلب وبنوده وحجز الكميات في معاملة واحدة. لو فشلت خطوة، يتراجع عن المعاملة كلها.'],
    ['A shipping service receives the confirmed order. Retries use the same reference to avoid duplicate shipments.','تستقبل خدمة الشحن الطلب المؤكد. تستخدم كل محاولة نفس المرجع لمنع تكرار الشحنة.']
  ];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const portrait=$('.portrait'), motion=$('#motion');
  let paused=false, timer=null, status='run';
  function syncMotion(){
    portrait.classList.toggle('paused',paused);
    const label=paused?v(['Play portrait motion','تشغيل حركة الصورة']):v(['Pause portrait motion','إيقاف حركة الصورة']);
    motion.title=label;
    motion.setAttribute('aria-label',label);
    motion.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(paused?'M6 3 21 12 6 21Z':'M5 4h5v16H5zm9 0h5v16h-5z')+'"/></svg>';
  }
  function positionPortrait(x,y){
    portrait.style.setProperty('--x',x);
    portrait.style.setProperty('--y',y);
  }
  motion.onclick=()=>{paused=!paused;syncMotion();positionPortrait(0,0)};
  portrait.addEventListener('pointermove',e=>{
    if(paused||reduced.matches||e.pointerType==='touch')return;
    const box=portrait.getBoundingClientRect();
    positionPortrait((e.clientX-box.left)*2/box.width-1,(e.clientY-box.top)*2/box.height-1)
  });
  portrait.addEventListener('pointerleave',()=>positionPortrait(0,0));
  const animateIn=el=>{
    if(el&&el.animate&&!reduced.matches)el.animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})
  };
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){animateIn(e.target);observer.unobserve(e.target)}
    }),{threshold:.07});
    $$('.section-heading,.hero-system,.thinking,.toolkit,.contact-top').forEach(el=>observer.observe(el));
  }
  $('#plates').innerHTML=heroLayers.map((layer,i)=>
    '<g transform="translate(0 '+(61+i*40)+')"><g class="sheet" data-sheet="'+i+'"><use href="#plate"/><g transform="matrix(.95 .4 -.95 .4 150 -1) scale(2.25) translate(-12 -12)" stroke="currentColor" stroke-width="1.5" fill="none">'+paths[layer.icon]+'</g></g></g>'
  ).reverse().join('');
  function renderHero(){
    syncMotion();
    $('#hero-nodes').setAttribute('aria-label',v(['Order processing steps','مراحل معالجة الطلب']));
    $('#hero-nodes').innerHTML=heroLayers.map((l,i)=>'<button class="system-node" type="button" data-layer="'+i+'">'+icon(l.icon)+'<span>'+esc(v(l.name))+'</span></button>').join('');
    showLayer();
  }
  function showLayer(){
    $$('.system-node').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===heroIndex)));
    $$('.sheet').forEach(el=>el.classList.toggle('active',Number(el.dataset.sheet)===heroIndex));
    $('#hero-insight-name').textContent=(heroIndex+1)+' / '+order.length+' · '+v(heroLayers[heroIndex].name);
    $('#hero-insight-text').textContent=v(order[heroIndex]);
    $('#trace').textContent=t(status);
    animateIn($('#hero-insight-text'));
  }
  function stopTrace(next='run'){
    clearInterval(timer);timer=null;status=next;$('#trace').textContent=t(status);
  }
  $('#trace').onclick=()=>{
    if(timer){stopTrace('resume');return}
    if(status!=='resume')heroIndex=0;
    status='stop';showLayer();
    timer=setInterval(()=>{
      heroIndex++;
      if(heroIndex===order.length-1)stopTrace('again');
      showLayer();
    },4800)
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)stopTrace('resume')});
  function renderTabs(){
    $('#project-tabs').innerHTML=data.projects.map(p=>`<button class="project-tab" type="button" role="tab" id="tab-${p.id}" aria-controls="case-panel" aria-selected="${p.id===current}" tabindex="${p.id===current?0:-1}" data-project="${p.id}"><strong>${esc(lang==='en'?p.label:p.arLabel)}</strong><small>${esc(v(p.kind))}</small><span class="tab-arrow" aria-hidden="true">↗</span></button>`).join('');
  }
  function renderModule(){animateIn($('.module-detail'));let m=project().modules[moduleIndex];$('#module-detail-title').textContent=v(m.name);$('#module-detail-text').textContent=v(m.text);$$('.module').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===moduleIndex)))}
  function renderStep(){animateIn($('.step-content'));let p=project(),s=p.steps[step];$('#steps').innerHTML=p.steps.map((x,i)=>`<li><button class="step-button" type="button" data-step="${i}"${i===step?' aria-current="step"':''}><span class="step-circle">0${i+1}</span><span>${esc(v(x.name))}</span></button></li>`).join('');$('#step-count').textContent=`${String(step+1).padStart(2,'0')} ${t('stepOf')} ${String(p.steps.length).padStart(2,'0')}`;$('#step-title').textContent=v(s.title);$('#step-text').textContent=v(s.text);$('#previous-step').disabled=step===0;$('#next-step').disabled=step===p.steps.length-1;$('#step-meta').textContent=`${step+1} / ${p.steps.length}`}
  function renderCase(){
    let p=project();renderTabs();$('#case-panel').setAttribute('aria-labelledby','tab-'+p.id);$('#project-kind').textContent=v(p.kind);$('#project-title').textContent=v(p.title);$('#project-summary').textContent=v(p.summary);$('#project-role').textContent=v(p.role);$('#project-contributions').innerHTML=p.contributions.map(x=>`<li>${esc(v(x))}</li>`).join('');$('#project-stack').innerHTML=p.stack.map(x=>`<span class="tag">${esc(x)}</span>`).join('');$('#map-hub').textContent=(lang==='en'?p.label:p.arLabel)+' / '+v(p.kind);$('#modules').innerHTML=p.modules.map((m,i)=>`<button class="module" type="button" data-module="${i}" aria-pressed="${i===moduleIndex}">${icon(m.icon)}<span>${esc(v(m.name))}</span></button>`).join('');$('#flow-title').textContent=v(p.flowName);$('#care-text').textContent=v(p.care);renderModule();renderStep();setMode(mode);$('#case-panel').classList.remove('js-reveal');requestAnimationFrame(()=>$('#case-panel').classList.add('js-reveal'));
  }
  function setMode(m){mode=m;$('#system-map').hidden=m!=='map';$('#workflow').hidden=m!=='flow';$('#map-view').setAttribute('aria-selected',String(m==='map'));$('#flow-view').setAttribute('aria-selected',String(m==='flow'));$('#map-view').tabIndex=m==='map'?0:-1;$('#flow-view').tabIndex=m==='flow'?0:-1}
  function selectProject(id,focus=false){if(!data.projects.some(p=>p.id===id))return;current=id;moduleIndex=0;step=0;renderCase();if(focus)$('#tab-'+id).focus()}
  function renderLists(){
    $('#capabilities-grid').innerHTML=capabilities.map(c=>`<article class="capability">${icon(c.icon)}<h3>${esc(v(c.title))}</h3><p>${esc(v(c.text))}</p><button type="button" class="text-link" data-evidence="${c.project}">${esc(t('seeWork'))}</button></article>`).join('');
    $('#principles').innerHTML=principles.map((p,i)=>`<details class="principle"${i===0?' open':''}><summary>${esc(v(p.title))}</summary><p>${esc(v(p.text))}</p></details>`).join('');
    $('#other-projects').innerHTML=data.other.map(p=>`<details><summary><span class="project-name">${esc(p.name)}</span><span class="project-scope">${esc(v(p.title))}</span><span class="plus" aria-hidden="true">+</span></summary><div class="directory-details"><p>${esc(v(p.text))}</p><div class="stack">${p.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</div></div></details>`).join('');
  }
  function render(){translate();renderHero();renderCase();renderLists()}
  $('#language').addEventListener('click',()=>{lang=lang==='en'?'ar':'en';try{localStorage.setItem('ya-portfolio-language',lang)}catch{}render()});
  $('#hero-nodes').addEventListener('click',e=>{
    const b=e.target.closest('[data-layer]');
    if(b){stopTrace();heroIndex=Number(b.dataset.layer);showLayer()}
  });
  $('#project-tabs').addEventListener('click',e=>{let b=e.target.closest('[data-project]');if(b)selectProject(b.dataset.project,true)});
  $('#project-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let n=data.projects.findIndex(p=>p.id===current);if(e.key==='Home')n=0;else if(e.key==='End')n=data.projects.length-1;else{let delta=e.key==='ArrowRight'?1:-1;if(lang==='ar')delta*=-1;n=(n+delta+data.projects.length)%data.projects.length}selectProject(data.projects[n].id,true)});
  $('#modules').addEventListener('click',e=>{let b=e.target.closest('[data-module]');if(b){moduleIndex=Number(b.dataset.module);renderModule()}});
  $('#steps').addEventListener('click',e=>{let b=e.target.closest('[data-step]');if(b){step=Number(b.dataset.step);renderStep();$('#steps').querySelector(`[data-step="${step}"]`).focus()}});
  $('#map-view').addEventListener('click',()=>setMode('map'));$('#flow-view').addEventListener('click',()=>setMode('flow'));
  $('.view-switch').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setMode(mode==='map'?'flow':'map');$(mode==='map'?'#map-view':'#flow-view').focus()}});
  $('#previous-step').addEventListener('click',()=>{if(step>0){step--;renderStep()}});$('#next-step').addEventListener('click',()=>{if(step<project().steps.length-1){step++;renderStep()}});
  $('#capabilities-grid').addEventListener('click',e=>{let b=e.target.closest('[data-evidence]');if(b){selectProject(b.dataset.evidence);$('#work').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}});
  let copyTimer;$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('ayoussef843@gmail.com');$('#copy-email').textContent=t('copied');clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('#copy-email').textContent=t('copyEmail'),2400)}catch{$('#copy-email').textContent=t('copyFailed');location.href='mailto:ayoussef843@gmail.com'}});
  render();
})();
