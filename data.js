/* Public contribution descriptions. */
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
      "demo": {
        "heading": [
          "Leave request",
          "طلب إجازة"
        ],
        "action": [
          "Switch to manager",
          "اعرض كمدير"
        ],
        "reset": [
          "Switch to employee",
          "اعرض كموظف"
        ],
        "fields": [
          [
            [
              "Viewing as",
              "الدور الحالي"
            ],
            [
              "Employee",
              "موظف"
            ],
            [
              "Manager",
              "مدير"
            ]
          ],
          [
            [
              "Request status",
              "حالة الطلب"
            ],
            [
              "Pending review",
              "بانتظار المراجعة"
            ]
          ],
          [
            [
              "Available actions",
              "المتاح"
            ],
            [
              "View status",
              "متابعة الحالة"
            ],
            [
              "Approve or return",
              "الموافقة أو الإرجاع"
            ]
          ]
        ],
        "notes": [
          [
            "The employee can follow the request. Switch roles to see what the manager can do.",
            "الموظف يقدر يتابع طلبه. غيّر الدور وشوف صلاحيات المدير."
          ],
          [
            "The manager can review the same request and make a decision.",
            "المدير يقدر يراجع نفس الطلب وياخد قرار."
          ]
        ]
      }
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
      "demo": {
        "heading": [
          "Course enrollment",
          "الالتحاق بكورس"
        ],
        "action": [
          "Approve enrollment",
          "وافق على الطلب"
        ],
        "reset": [
          "Reset example",
          "ابدأ من الأول"
        ],
        "fields": [
          [
            [
              "Account",
              "الحساب"
            ],
            [
              "Active",
              "مفعّل"
            ]
          ],
          [
            [
              "Enrollment",
              "طلب الالتحاق"
            ],
            [
              "Under review",
              "قيد المراجعة"
            ],
            [
              "Approved",
              "مقبول"
            ]
          ],
          [
            [
              "First lesson",
              "أول محاضرة"
            ],
            [
              "Locked",
              "مغلقة"
            ],
            [
              "Available",
              "متاحة"
            ]
          ]
        ],
        "notes": [
          [
            "Try approving the enrollment to see what changes for the student.",
            "جرّب توافق على الطلب وشوف إيه اللي هيتغيّر للطالب."
          ],
          [
            "The student can open the lesson with their existing account.",
            "الطالب دلوقتي يقدر يفتح المحاضرة من نفس الحساب."
          ]
        ]
      }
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
      "demo": {
        "heading": [
          "Product inquiry",
          "استعلام عن منتج"
        ],
        "action": [
          "Retry stock check",
          "أعد فحص المخزون"
        ],
        "reset": [
          "Reset example",
          "ابدأ من الأول"
        ],
        "fields": [
          [
            [
              "Product",
              "المنتج"
            ],
            [
              "Ceramic tile",
              "بلاطة سيراميك"
            ]
          ],
          [
            [
              "Price",
              "السعر"
            ],
            [
              "Visible",
              "ظاهر"
            ]
          ],
          [
            [
              "Stock check",
              "فحص المخزون"
            ],
            [
              "Couldn’t load",
              "تعذّر التحميل"
            ],
            [
              "In stock",
              "متوفر"
            ]
          ]
        ],
        "notes": [
          [
            "Retry the stock check and keep an eye on the price.",
            "جرّب تستعلم تاني عن المخزون وراقب خانة السعر."
          ],
          [
            "Stock is available. The price stayed visible throughout.",
            "المنتج متوفر، والسعر فضل ظاهر طول الوقت."
          ]
        ]
      }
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
      "demo": {
        "heading": [
          "Kitchen ticket",
          "تذكرة المطبخ"
        ],
        "action": [
          "Confirm sample order",
          "أكّد الطلب التجريبي"
        ],
        "reset": [
          "Reset example",
          "ابدأ من الأول"
        ],
        "fields": [
          [
            [
              "Meal",
              "الوجبة"
            ],
            [
              "Grilled chicken",
              "دجاج مشوي"
            ]
          ],
          [
            [
              "Customer view",
              "عند العميل"
            ],
            [
              "In cart",
              "في السلة"
            ],
            [
              "Order confirmed",
              "تم تأكيد الطلب"
            ]
          ],
          [
            [
              "Kitchen view",
              "في المطبخ"
            ],
            [
              "No ticket yet",
              "مفيش تذكرة"
            ],
            [
              "Ready to prepare",
              "جاهز للتحضير"
            ]
          ]
        ],
        "notes": [
          [
            "Confirm the order to see both views change.",
            "أكّد الطلب وشوف اللي هيظهر للعميل والمطبخ."
          ],
          [
            "The customer sees a confirmation and the kitchen sees a new ticket.",
            "العميل شاف تأكيد الطلب، وظهرت تذكرة جديدة للمطبخ."
          ]
        ]
      }
    }
  ],
  "other": [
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
      ]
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
      ]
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
      ]
    },
    {
      "name": "Gaml",
      "title": [
        "Arabic sign-in & deployment",
        "تسجيل الدخول بالعربي وتجهيز النشر"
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
      ]
    }
  ]
};
