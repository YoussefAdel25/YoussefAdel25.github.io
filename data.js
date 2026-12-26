window.PORTFOLIO = {
  "projects": [
    {
      "id": "duam",
      "label": "Duam",
      "arLabel": "Duam",
      "kind": [
        "HR & operations",
        "الموارد البشرية والعمليات"
      ],
      "title": [
        "Who can approve a request?",
        "مين يقدر يوافق على الطلب؟"
      ],
      "summary": [
        "An employee submits a request. A manager reviews it. Their screens and permissions need to reflect those different roles.",
        "الموظف بيقدّم الطلب، والمدير بيراجعه. كل واحد فيهم محتاج يشوف الإجراءات المسموح له بيها بس."
      ],
      "role": [
        "At Duaya, I worked on Duam’s forms, approvals and APIs.",
        "في شركة دوايا، اشتغلت على النماذج والموافقات وواجهات البرمجة في Duam."
      ],
      "contributions": [
        [
          "Applied role and branch permissions in the dashboard and on the server.",
          "طبّقت صلاحيات الدور والفرع في لوحة التحكم وعلى الخادم."
        ],
        [
          "Added draft recovery and worked on recruitment, purchasing and inventory.",
          "أضفت استرجاع المسودات واشتغلت على التوظيف والمشتريات والمخزون."
        ]
      ],
      "stack": [
        "PHP",
        "Laravel",
        "JavaScript",
        "REST APIs",
        "SQL",
        "Automated tests"
      ],
      "modules": [
        {
          "icon": "people",
          "name": [
            "People & HR",
            "الموظفون والموارد البشرية"
          ],
          "text": [
            "Employee requests, recruitment and approval handling, with reporting and revision workflows.",
            "طلبات الموظفين والتوظيف والموافقات، مع التقارير ومراجعاتها."
          ]
        },
        {
          "icon": "cart",
          "name": [
            "Purchasing",
            "المشتريات"
          ],
          "text": [
            "Purchase-order and purchase-invoice features, including receiving and accounting-related workflows.",
            "وظائف أوامر وفواتير الشراء، بما فيها إجراءات الاستلام والربط المحاسبي."
          ]
        },
        {
          "icon": "box",
          "name": [
            "Inventory",
            "المخزون"
          ],
          "text": [
            "Warehouse, catalog and stock-related features connected to operational administration.",
            "وظائف المستودعات والأصناف والمخزون المرتبطة بإدارة العمليات."
          ]
        },
        {
          "icon": "route",
          "name": [
            "Sales & payments",
            "المبيعات والمدفوعات"
          ],
          "text": [
            "Sales workflows, payment-related integration and validation of business inputs.",
            "تدفّقات المبيعات وتكاملات مرتبطة بالدفع والتحقق من مدخلات الأعمال."
          ]
        },
        {
          "icon": "shield",
          "name": [
            "Access rules",
            "قواعد الوصول"
          ],
          "text": [
            "Server-side scoping by platform, branch and role across APIs and dashboards.",
            "تقييد الوصول في الخلفية حسب المنصة والفرع والدور عبر واجهات API ولوحات الإدارة."
          ]
        },
        {
          "icon": "file",
          "name": [
            "Reports & recovery",
            "التقارير والاستعادة"
          ],
          "text": [
            "Operational reports, report revisions and scoped form-draft recovery.",
            "تقارير تشغيلية ومراجعات التقارير واستعادة مسودات النماذج ضمن نطاق الصلاحيات."
          ]
        }
      ],
      "flowName": [
        "A business operation",
        "إجراء داخل النظام"
      ],
      "steps": [
        {
          "name": [
            "Capture",
            "الإدخال"
          ],
          "title": [
            "Start with a valid request.",
            "البداية بطلب صحيح."
          ],
          "text": [
            "Receive and validate the information needed for the business action. Keep recoverable form state where supported.",
            "استقبال والتحقق من المعلومات المطلوبة للإجراء، مع حفظ حالة النموذج القابلة للاستعادة عندما تدعمها الوظيفة."
          ]
        },
        {
          "name": [
            "Authorize",
            "الصلاحيات"
          ],
          "title": [
            "Apply the right scope.",
            "تطبيق نطاق الوصول المناسب."
          ],
          "text": [
            "Check who is acting, which platform and branch they belong to, and whether the requested action is permitted.",
            "التحقق من هوية المستخدم والمنصة والفرع المرتبط به، والسماح بالإجراء المطلوب ضمن صلاحياته."
          ]
        },
        {
          "name": [
            "Process",
            "التنفيذ"
          ],
          "title": [
            "Respect the business rules.",
            "احترام قواعد العمل."
          ],
          "text": [
            "Apply the domain-specific workflow, including approval state or inventory and accounting behavior when relevant.",
            "تطبيق تدفّق العمل الخاص بالوظيفة، بما فيه حالة الموافقة أو سلوك المخزون والمحاسبة عندما يكون ذلك مطلوبًا."
          ]
        },
        {
          "name": [
            "Return",
            "النتيجة"
          ],
          "title": [
            "Keep the result understandable.",
            "نتيجة واضحة للمستخدم."
          ],
          "text": [
            "Return clear feedback, retain reporting or revision history as appropriate, and cover important paths with tests.",
            "إرجاع استجابة مفهومة، والاحتفاظ بالتقارير أو سجل المراجعات حسب الوظيفة، واختبار المسارات المهمة."
          ]
        }
      ],
      "care": [
        "Hiding an action on screen is only the first step. The server also checks permissions before accepting a request.",
        "إخفاء الزر لوحده مش كفاية. الخادم بيتحقق من الصلاحيات قبل ما ينفّذ أي إجراء."
      ],
      "overview": [
        "A business management platform that brings employee administration and day-to-day operations into one system.",
        "منصة لإدارة الشركات بتجمع شؤون الموظفين والعمليات اليومية في نظام واحد."
      ],
      "features": [
        [
          "Employee records, attendance, leave requests and approval workflows.",
          "ملفات الموظفين والحضور والإجازات ودورات الموافقات."
        ],
        [
          "Recruitment, purchasing, inventory, sales and operational reports.",
          "التوظيف والمشتريات والمخزون والمبيعات وتقارير التشغيل."
        ],
        [
          "Role, organization and branch permissions across the dashboard and APIs.",
          "صلاحيات حسب الدور والمؤسسة والفرع في لوحة التحكم وواجهات البرمجة."
        ]
      ],
      "url": "https://duam-ai.com/"
    },
    {
      "id": "wakp",
      "label": "Wakp",
      "arLabel": "Wakp",
      "kind": [
        "Online education",
        "التعليم الإلكتروني"
      ],
      "title": [
        "When can a student join a class?",
        "إمتى الطالب يقدر يدخل المحاضرة؟"
      ],
      "summary": [
        "A student can have an account while their course enrollment is still under review. The portal needs to explain what happens next.",
        "الطالب ممكن يكون عنده حساب لكن طلب الالتحاق لسه قيد المراجعة. مهم يعرف هو مستني إيه."
      ],
      "role": [
        "I worked on student and parent registration, enrollment reviews and course access.",
        "اشتغلت على تسجيل الطلاب وأولياء الأمور ومراجعة طلبات الالتحاق وصلاحيات الدخول للكورسات."
      ],
      "contributions": [
        [
          "Connected subscriptions, payments and online meetings.",
          "ربطت الاشتراكات بخدمات الدفع والاجتماعات أونلاين."
        ],
        [
          "Built features for exams, attendance, results and reports.",
          "طوّرت خصائص للامتحانات والحضور والنتائج والتقارير."
        ]
      ],
      "stack": [
        "React",
        "PHP",
        "Laravel",
        "JavaScript",
        "REST APIs",
        "SQL",
        "External integrations"
      ],
      "modules": [
        {
          "icon": "people",
          "name": [
            "Student & parent",
            "الطالب وولي الأمر"
          ],
          "text": [
            "Registration, authentication, profiles and enrollment approval workflows.",
            "التسجيل والمصادقة والملفات الشخصية وإجراءات اعتماد القبول."
          ]
        },
        {
          "icon": "book",
          "name": [
            "Learning",
            "التعلّم"
          ],
          "text": [
            "Course and lecture experiences, reviews and learning-related API endpoints.",
            "وظائف المقررات والمحاضرات والتقييمات وواجهات API المرتبطة بالتعلّم."
          ]
        },
        {
          "icon": "check",
          "name": [
            "Exams & results",
            "الاختبارات والنتائج"
          ],
          "text": [
            "Exam scheduling, attendance, marks and results with operational reports.",
            "جدولة الاختبارات والحضور والدرجات والنتائج مع تقارير تشغيلية."
          ]
        },
        {
          "icon": "route",
          "name": [
            "Payments",
            "المدفوعات"
          ],
          "text": [
            "Subscription and payment flows with integration, validation and transaction-related handling.",
            "تدفّقات الاشتراك والدفع بما يشمل التكامل والتحقق ومعالجة الإجراءات المرتبطة بالمعاملات."
          ]
        },
        {
          "icon": "link",
          "name": [
            "Online meetings",
            "الاجتماعات"
          ],
          "text": [
            "Contributions to online-meeting integrations and related teacher-hours workflows.",
            "مساهمات في تكاملات الاجتماعات عبر الإنترنت والإجراءات المرتبطة بساعات المدرسين."
          ]
        },
        {
          "icon": "file",
          "name": [
            "Administration",
            "الإدارة"
          ],
          "text": [
            "Student and teacher imports, permission management, notifications and reports.",
            "استيراد بيانات الطلاب والمدرسين وإدارة الصلاحيات والإشعارات والتقارير."
          ]
        }
      ],
      "flowName": [
        "An enrollment journey",
        "رحلة القبول والتسجيل"
      ],
      "steps": [
        {
          "name": [
            "Register",
            "التسجيل"
          ],
          "title": [
            "Connect the learner and their account.",
            "ربط المتعلّم بحسابه."
          ],
          "text": [
            "Capture student or parent registration details and validate them before creating or linking records.",
            "جمع معلومات تسجيل الطالب أو ولي الأمر والتحقق منها قبل إنشاء السجلات أو ربطها."
          ]
        },
        {
          "name": [
            "Review",
            "المراجعة"
          ],
          "title": [
            "Keep approval state explicit.",
            "حالة قبول واضحة."
          ],
          "text": [
            "Handle pending or rejected enrollment states through the relevant registration and approval logic.",
            "معالجة حالات انتظار القبول أو الرفض من خلال منطق التسجيل والموافقة المختص."
          ]
        },
        {
          "name": [
            "Access",
            "الوصول"
          ],
          "title": [
            "Grant the appropriate learning access.",
            "منح وصول تعليمي مناسب."
          ],
          "text": [
            "Apply the account and enrollment rules that govern access to the learner’s experience.",
            "تطبيق قواعد الحساب والقبول التي تنظّم الوصول إلى تجربة المتعلّم."
          ]
        },
        {
          "name": [
            "Operate",
            "التشغيل"
          ],
          "title": [
            "Support the journey beyond registration.",
            "رحلة تستمر بعد التسجيل."
          ],
          "text": [
            "Connect the experience with learning workflows, subscriptions, meetings and reporting where applicable.",
            "ربط التجربة بإجراءات التعلّم والاشتراكات والاجتماعات والتقارير حسب احتياج الوظيفة."
          ]
        }
      ],
      "care": [
        "The portal should explain a pending enrollment so the student knows why the lesson is still locked.",
        "توضيح حالة التسجيل بيساعد الطالب يفهم سبب عدم إتاحة المحاضرة."
      ],
      "overview": [
        "An education platform for managing learners, enrollment and online learning alongside administrative operations.",
        "منصة تعليمية لإدارة الطلاب والقبول والتعلّم الإلكتروني والعمليات الإدارية."
      ],
      "features": [
        [
          "Student and parent accounts, enrollment reviews and course access.",
          "حسابات الطلاب وأولياء الأمور ومراجعة التسجيل والوصول للكورسات."
        ],
        [
          "Courses, lectures, exams, attendance, results and reports.",
          "الكورسات والمحاضرات والامتحانات والحضور والنتائج والتقارير."
        ],
        [
          "Subscriptions, online payments, meeting integrations and data imports.",
          "الاشتراكات والدفع الإلكتروني وربط الاجتماعات واستيراد البيانات."
        ]
      ],
      "url": "https://wakp.net/",
      "dashboard": "https://app.wakp.net/"
    },
    {
      "id": "alemran",
      "label": "Al Emran",
      "arLabel": "العمران",
      "kind": [
        "E-commerce & ERP",
        "التجارة وإدارة الموارد"
      ],
      "title": [
        "The price loaded. What if stock didn’t?",
        "السعر ظهر، لكن المخزون ما ظهرش؟"
      ],
      "summary": [
        "A dealer checking an item can lose a useful price if the page reloads after a failed stock check.",
        "الموزّع بيستعلم عن منتج. لو استعلام المخزون فشل، إعادة تحميل الصفحة ممكن تضيّع السعر اللي ظهر بالفعل."
      ],
      "role": [
        "I worked on the dealer portal, storefront and admin dashboard.",
        "اشتغلت على بوابة الموزّعين والمتجر ولوحة التحكم."
      ],
      "contributions": [
        [
          "Made it possible to retry the stock check while keeping the price on screen.",
          "أتحت إعادة الاستعلام عن المخزون مع الاحتفاظ بالسعر على الشاشة."
        ],
        [
          "Applied product access rules in Oracle and the local catalog, and validated cart actions.",
          "طبّقت قواعد عرض المنتجات في Oracle والكتالوج المحلي، وتحققت من عمليات السلة."
        ]
      ],
      "stack": [
        "PHP",
        "Laravel",
        "Livewire",
        "Alpine.js",
        "JavaScript",
        "Oracle SQL"
      ],
      "modules": [
        {
          "icon": "cart",
          "name": [
            "Storefront",
            "المتجر"
          ],
          "text": [
            "Catalog and customer interactions, cart behavior, checkout and dashboard-managed content.",
            "الكتالوج وتفاعلات العميل وسلوك السلة والدفع والمحتوى المُدار من لوحة التحكم."
          ]
        },
        {
          "icon": "search",
          "name": [
            "Dealer search",
            "بحث الموزعين"
          ],
          "text": [
            "Search, filters and product visibility tied to dealer access rules.",
            "البحث والتصفية ورؤية المنتجات وفق قواعد وصول الموزّع."
          ]
        },
        {
          "icon": "data",
          "name": [
            "ERP data",
            "بيانات ERP"
          ],
          "text": [
            "Contributions to consistent product visibility across Oracle and local catalog paths.",
            "مساهمات في اتساق رؤية المنتجات عبر مسارات Oracle والكتالوج المحلي."
          ]
        },
        {
          "icon": "box",
          "name": [
            "Price & stock",
            "الأسعار والمخزون"
          ],
          "text": [
            "Price and availability interactions, including retrying stock without reloading price details.",
            "تفاعلات الأسعار والتوافر، بما فيها إعادة محاولة التحقق من المخزون دون إعادة تحميل تفاصيل السعر."
          ]
        },
        {
          "icon": "shield",
          "name": [
            "Access control",
            "التحكم في الوصول"
          ],
          "text": [
            "Dealer access, product visibility, permission groups and validation of permitted actions.",
            "وصول الموزعين ورؤية المنتجات ومجموعات الصلاحيات والتحقق من الإجراءات المسموح بها."
          ]
        },
        {
          "icon": "link",
          "name": [
            "Administration",
            "لوحة الإدارة"
          ],
          "text": [
            "Connected catalog, commerce, customer-service and content administration features.",
            "وظائف إدارة مترابطة للكتالوج والتجارة وخدمة العملاء والمحتوى."
          ]
        }
      ],
      "flowName": [
        "A dealer inquiry",
        "استعلام موزّع"
      ],
      "steps": [
        {
          "name": [
            "Identify",
            "الهوية"
          ],
          "title": [
            "Know who can use the workflow.",
            "تحديد من يمكنه استخدام الوظيفة."
          ],
          "text": [
            "Resolve the dealer identity and apply the access requirements for the requested action.",
            "تحديد هوية الموزّع وتطبيق متطلبات الوصول للإجراء المطلوب."
          ]
        },
        {
          "name": [
            "Filter",
            "التصفية"
          ],
          "title": [
            "Show the permitted products.",
            "عرض المنتجات المسموح بها."
          ],
          "text": [
            "Apply product visibility rules across the available catalog and ERP data paths.",
            "تطبيق قواعد رؤية المنتجات عبر مسارات الكتالوج وبيانات ERP المتاحة."
          ]
        },
        {
          "name": [
            "Resolve",
            "جلب البيانات"
          ],
          "title": [
            "Handle price and availability separately.",
            "معالجة السعر والتوافر بوضوح."
          ],
          "text": [
            "Present the information needed for an inquiry and let stock checks recover without discarding displayed prices.",
            "عرض المعلومات اللازمة للاستعلام، وإتاحة استعادة فحص المخزون دون فقد الأسعار المعروضة."
          ]
        },
        {
          "name": [
            "Act",
            "الإجراء"
          ],
          "title": [
            "Validate before an order action.",
            "التحقق قبل إجراء الطلب."
          ],
          "text": [
            "Validate relevant cart and order inputs, apply the permitted action and return usable feedback.",
            "التحقق من مدخلات السلة والطلب، وتطبيق الإجراء المسموح وإرجاع استجابة مفهومة."
          ]
        }
      ],
      "care": [
        "Separate requests let the dealer retry only the part that failed.",
        "فصل الاستعلامين بيسمح للموزّع يعيد الجزء اللي فشل بس."
      ],
      "overview": [
        "An e-commerce platform connecting a public storefront, dealer portal and administration with ERP-backed product data.",
        "منصة تجارة إلكترونية بتربط المتجر وبوابة الموزّعين ولوحة الإدارة ببيانات المنتجات في نظام ERP."
      ],
      "features": [
        [
          "Product browsing, search, filters and dealer-specific product access.",
          "تصفّح المنتجات والبحث والفلاتر وإتاحة المنتجات حسب صلاحيات الموزّع."
        ],
        [
          "Price and stock inquiries using Oracle and local catalog data.",
          "استعلامات السعر والمخزون من Oracle والكتالوج المحلي."
        ],
        [
          "Cart validation, checkout, payments and catalog administration.",
          "التحقق من السلة وإتمام الشراء والدفع وإدارة الكتالوج."
        ]
      ],
      "url": "https://alemran.net/",
      "dashboard": "https://admin.alemran.net/"
    },
    {
      "id": "elomda",
      "label": "Elomda",
      "arLabel": "العمدة",
      "kind": [
        "Restaurant orders",
        "طلبات المطاعم"
      ],
      "title": [
        "From the menu to the kitchen",
        "من المنيو لشاشة المطبخ"
      ],
      "summary": [
        "A customer chooses a meal. The cashier needs the order details, and the kitchen needs to know what to prepare.",
        "العميل اختار وجبته. الكاشير محتاج تفاصيل الطلب والمطبخ محتاج يعرف هيحضّر إيه."
      ],
      "role": [
        "I developed features for customers, cashiers and kitchen staff.",
        "طوّرت خصائص للعملاء والكاشير وفريق المطبخ."
      ],
      "contributions": [
        [
          "Worked on menus, cart updates, checkout and reservations.",
          "اشتغلت على المنيو وتعديل السلة وإتمام الطلب والحجوزات."
        ],
        [
          "Built point-of-sale and kitchen display features, plus stock tracking and reports.",
          "طوّرت خصائص لنقاط البيع وشاشة المطبخ ومتابعة المخزون والتقارير."
        ]
      ],
      "stack": [
        "PHP",
        "Laravel",
        "JavaScript",
        "Blade",
        "SQL",
        "Automated tests"
      ],
      "modules": [
        {
          "icon": "book",
          "name": [
            "Menu & account",
            "القائمة والحساب"
          ],
          "text": [
            "Customer accounts, menu filtering, offers, reviews and ordering interactions.",
            "حسابات العملاء وتصفية القائمة والعروض والتقييمات وتفاعلات الطلب."
          ]
        },
        {
          "icon": "cart",
          "name": [
            "Ordering",
            "الطلبات"
          ],
          "text": [
            "Cart, checkout, fulfillment options and order-management features.",
            "السلة والدفع وخيارات تنفيذ الطلب ووظائف إدارته."
          ]
        },
        {
          "icon": "route",
          "name": [
            "Point of sale",
            "نقاط البيع"
          ],
          "text": [
            "POS product selection, customer and table handling, and order processing.",
            "اختيار المنتجات في نقاط البيع والتعامل مع العملاء والطاولات ومعالجة الطلبات."
          ]
        },
        {
          "icon": "grid",
          "name": [
            "Kitchen display",
            "شاشة المطبخ"
          ],
          "text": [
            "Kitchen order feeds, presentation and operational update handling.",
            "تدفّقات عرض طلبات المطبخ وتقديمها ومعالجة تحديثات التشغيل."
          ]
        },
        {
          "icon": "box",
          "name": [
            "Inventory",
            "المخزون"
          ],
          "text": [
            "Stock tracking, counts, adjustments and related purchasing or order behavior.",
            "تتبع المخزون والجرد والتسويات والسلوك المرتبط بالمشتريات والطلبات."
          ]
        },
        {
          "icon": "calendar",
          "name": [
            "Reservations",
            "الحجوزات"
          ],
          "text": [
            "Booking management and customer updates or cancellations with status checks.",
            "إدارة الحجوزات وتعديلها أو إلغاؤها من العميل مع التحقق من الحالة."
          ]
        }
      ],
      "flowName": [
        "An order journey",
        "رحلة طلب"
      ],
      "steps": [
        {
          "name": [
            "Choose",
            "الاختيار"
          ],
          "title": [
            "Make the selection understandable.",
            "اختيارات مفهومة للعميل."
          ],
          "text": [
            "Support the customer through menu choices, cart editing and the information needed to place an order.",
            "دعم العميل عبر اختيارات القائمة وتعديل السلة والمعلومات المطلوبة لإنشاء الطلب."
          ]
        },
        {
          "name": [
            "Validate",
            "التحقق"
          ],
          "title": [
            "Check the details before committing.",
            "مراجعة التفاصيل قبل التنفيذ."
          ],
          "text": [
            "Validate order inputs, available fulfillment options and relevant checkout or payment settings.",
            "التحقق من مدخلات الطلب وخيارات تنفيذه المتاحة وإعدادات الدفع المرتبطة به."
          ]
        },
        {
          "name": [
            "Process",
            "المعالجة"
          ],
          "title": [
            "Connect the order to operations.",
            "ربط الطلب بالتشغيل."
          ],
          "text": [
            "Apply order logic and related stock or point-of-sale behavior where relevant.",
            "تطبيق منطق الطلب والسلوك المرتبط بالمخزون أو نقطة البيع حسب الوظيفة."
          ]
        },
        {
          "name": [
            "Follow through",
            "المتابعة"
          ],
          "title": [
            "Keep the operational view useful.",
            "عرض تشغيلي يمكن الاعتماد عليه."
          ],
          "text": [
            "Support kitchen order presentation and administrative reporting alongside the customer experience.",
            "دعم عرض الطلبات للمطبخ والتقارير الإدارية بجانب تجربة العميل."
          ]
        }
      ],
      "care": [
        "The customer needs a clear confirmation. The kitchen needs the items and their preparation status.",
        "العميل محتاج تأكيد واضح، والمطبخ محتاج الأصناف وحالة التحضير."
      ],
      "overview": [
        "A restaurant platform connecting customer ordering with cashier, kitchen and inventory operations.",
        "نظام مطاعم بيربط طلبات العملاء بالكاشير والمطبخ والمخزون."
      ],
      "features": [
        [
          "Menus, customer accounts, cart, checkout and reservations.",
          "المنيو وحسابات العملاء والسلة وإتمام الطلب والحجوزات."
        ],
        [
          "Point of sale, kitchen order displays and order management.",
          "نقاط البيع وشاشات طلبات المطبخ وإدارة الطلبات."
        ],
        [
          "Stock tracking, payment settings, shifts and operational reports.",
          "متابعة المخزون وإعدادات الدفع والورديات وتقارير التشغيل."
        ]
      ],
      "url": "https://elomda.xyz/",
      "dashboard": "https://admin.elomda.xyz/login"
    }
  ],
  "other": [
    {
      "name": "CRM",
      "title": [
        "Customer relations & clinic operations",
        "إدارة العملاء وتشغيل العيادات"
      ],
      "overview": [
        "A CRM and clinic operations system built from scratch, connecting customer follow-up, appointments, staff and financial workflows.",
        "نظام CRM وتشغيل عيادات بنيته من الصفر، بيربط متابعة العملاء والحجوزات والموظفين والعمليات المالية."
      ],
      "features": [
        [
          "Lead assignment, call history, comments, follow-up reminders and spreadsheet import/export.",
          "توزيع العملاء وسجل المكالمات والتعليقات وتذكيرات المتابعة واستيراد وتصدير الجداول."
        ],
        [
          "Clinic appointments, visit history, doctor attendance and service catalogs.",
          "مواعيد العيادات وسجل الزيارات وحضور الأطباء وكتالوج الخدمات."
        ],
        [
          "Clinic collections, expenses, stock transfers, purchasing and lab usage tracking.",
          "تحصيلات ومصروفات العيادات وتحويلات المخزون والمشتريات ومتابعة استهلاك المعمل."
        ],
        [
          "Agent attendance, breaks, leave requests, salary reports and role-based permissions.",
          "حضور الموظفين والاستراحات والإجازات وتقارير الرواتب والصلاحيات حسب الدور."
        ]
      ],
      "tags": [
        "PHP",
        "Laravel",
        "Blade",
        "CRM",
        "Inventory",
        "Reporting"
      ],
      "fromScratch": true,
      "url": "https://crm.duayasolution.com/"
    },
    {
      "name": "King Bar",
      "title": [
        "Sales, inventory & order management",
        "إدارة المبيعات والمخزون والطلبات"
      ],
      "overview": [
        "A commerce and operations backend built from scratch, connecting customer ordering with sellers, warehouses, shipping and accounting.",
        "نظام خلفي للتجارة والتشغيل بنيته من الصفر، بيربط طلبات العملاء بالمبيعات والمخازن والشحن والحسابات."
      ],
      "features": [
        [
          "Customer registration and OTP verification, product catalogs, favorites, addresses, cart and checkout APIs.",
          "تسجيل العملاء والتحقق برمز OTP والكتالوج والمفضلة والعناوين وواجهات السلة وإتمام الطلب."
        ],
        [
          "Order management, status history, spreadsheet import/export and point-of-sale orders.",
          "إدارة الطلبات وسجل تغيير الحالات والاستيراد والتصدير وطلبات نقاط البيع."
        ],
        [
          "Product units and offers, factory stock receipts, warehouse allocations and shipping-company stock.",
          "وحدات المنتجات والعروض واستلام مخزون المصانع وتوزيع المخزون ومخزون شركات الشحن."
        ],
        [
          "Customer follow-ups, repurchase reminders, seller attendance, salary reports and accounting ledgers.",
          "متابعة العملاء وتذكيرات إعادة الشراء وحضور البائعين وتقارير الرواتب ودفاتر الحسابات."
        ]
      ],
      "tags": [
        "PHP",
        "Laravel",
        "REST APIs",
        "OTP",
        "Inventory",
        "Accounting"
      ],
      "fromScratch": true,
      "url": "https://kingbarcream.com/"
    },
    {
      "name": "SafeZone",
      "title": [
        "Candidate & project workflows",
        "إدارة المرشحين والمشاريع"
      ],
      "text": [
        "I worked on candidate records, project assignments and document exports. Access depends on the user’s assignment.",
        "اشتغلت على ملفات المرشحين وتوزيع المهام وتصدير المستندات، وربطت الوصول للملفات بالتكليفات."
      ],
      "tags": [
        "Access control",
        "Exports",
        "Validation"
      ],
      "overview": [
        "A platform for organizing candidate records, project assignments and operational follow-up.",
        "منصة لتنظيم ملفات المرشحين وتوزيعهم على المشاريع ومتابعة التشغيل."
      ],
      "features": [
        [
          "Candidate records, project lists, filters, tags and assignments.",
          "ملفات المرشحين وقوائم المشاريع والفلاتر والوسوم والتكليفات."
        ],
        [
          "Branch and user permissions, notifications, exports and archiving.",
          "صلاحيات الفروع والمستخدمين والإشعارات والتصدير والأرشفة."
        ]
      ],
      "url": "https://staff.safe-zonesa.com/",
      "fromScratch": true
    },
    {
      "name": "DietGo",
      "title": [
        "Food operations & point of sale",
        "تشغيل الأغذية ونقاط البيع"
      ],
      "text": [
        "I worked on pricing meals and extras, selling meal packages and issuing receipts at the point of sale.",
        "اشتغلت على تسعير الوجبات والإضافات وبيع الباقات وإصدار الإيصالات من نقطة البيع."
      ],
      "tags": [
        "Business logic",
        "POS",
        "Pricing"
      ],
      "overview": [
        "A food operations platform for meals, package sales and point-of-sale management.",
        "نظام لتشغيل نشاط الأغذية وإدارة الوجبات وبيع الباقات ونقاط البيع."
      ],
      "features": [
        [
          "Meals, extras, pricing, offers and package sales.",
          "الوجبات والإضافات والتسعير والعروض وبيع الباقات."
        ],
        [
          "Customers, orders, receipts, cashier shifts and inventory tools.",
          "العملاء والطلبات والإيصالات وورديات الكاشير وأدوات المخزون."
        ]
      ],
      "url": "https://dietgo-food.com/",
      "dashboard": "https://app.dietgo-food.com/"
    },
    {
      "name": "Al Emran Social Center",
      "title": [
        "Customer-support automation",
        "أتمتة خدمة العملاء"
      ],
      "text": [
        "I connected incoming Meta messages to support queues and worked on preventing duplicate replies and handing chats to a person.",
        "ربطت رسائل Meta بنظام خدمة العملاء واشتغلت على منع تكرار الردود وتحويل المحادثة لموظف."
      ],
      "tags": [
        "Webhooks",
        "Queues",
        "Integrations"
      ],
      "overview": [
        "A customer-support application that brings social messages and product information into one workflow.",
        "تطبيق لخدمة العملاء بيجمع رسائل التواصل الاجتماعي ومعلومات المنتجات في مسار واحد."
      ],
      "features": [
        [
          "Incoming Meta messages, customer history and queued replies.",
          "استقبال رسائل Meta وسجل العميل والردود عبر الطوابير."
        ],
        [
          "Product information retrieval, local AI assistance and human handoff.",
          "جلب معلومات المنتجات ومساعدة بالذكاء الاصطناعي المحلي وتحويل المحادثة لموظف."
        ]
      ]
    },
    {
      "name": "Gaml",
      "title": [
        "Invoicing & business accounts",
        "الفواتير وحسابات النشاط التجاري"
      ],
      "text": [
        "I contributed to Gaml’s Laravel application across sign-in screens, Arabic localization and deployment. I built an Arabic login view and updated the customer portal’s sign-in interface, then removed unused view code. I refined Arabic validation messages and field labels so login errors were clearer to users. I also updated the GitHub Actions workflow for deployment to cPanel, adding SSH key validation and decoding and improving its setup. Further fixes covered the PWA settings migration’s offline-message field and Arabic pagination text.",
        "ساهمت في تطبيق Gaml المبني بـLaravel، في شاشات تسجيل الدخول والتعريب وتجهيز النشر. بنيت واجهة دخول بالعربي وعدّلت شاشة الدخول في بوابة العملاء، وشلت أجزاء من الواجهة مبقتش مستخدمة. حسّنت رسائل التحقق وأسماء الحقول بالعربي عشان أخطاء تسجيل الدخول تبقى أوضح للمستخدم. كمان عدّلت إعدادات GitHub Actions للنشر على cPanel، وضفت التحقق من مفتاح SSH وفك ترميزه وحسّنت خطوات تجهيزه. وشملت الإصلاحات حقل رسالة انقطاع الاتصال في إعدادات PWA ونصوص التنقل بين الصفحات بالعربي."
      ],
      "tags": [
        "Laravel",
        "Blade",
        "Arabic localization",
        "Form validation",
        "GitHub Actions",
        "cPanel"
      ],
      "overview": [
        "A business application for sales invoices, customer and supplier accounts, payments and reporting.",
        "نظام لإدارة فواتير البيع وحسابات العملاء والموردين والتحصيل والتقارير."
      ],
      "features": [
        [
          "Products, invoices, invoice printing and barcode labels.",
          "المنتجات والفواتير وطباعتها وملصقات الباركود."
        ],
        [
          "Customer debts, payments, account statements and a customer portal.",
          "مديونيات العملاء والتحصيل وكشوف الحساب وبوابة العميل."
        ],
        [
          "Suppliers, expenses, business reports, user roles and Arabic interfaces.",
          "الموردين والمصروفات وتقارير الأعمال وصلاحيات المستخدمين والواجهات العربية."
        ]
      ]
    }
  ]
};
