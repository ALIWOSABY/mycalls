// ==========================================
// GLOBAL VARIABLES
// ==========================================
// حل JavaScript نهائي لمشكلة iPhone
document.addEventListener("DOMContentLoaded", function () {
  // إزالة نهائية للخلفية المائية
  const waterBg = document.querySelector(".background-water");
  if (waterBg) {
    waterBg.remove();
  }

  // تطبيق الخلفية الثابتة
  document.body.style.background =
    "linear-gradient(135deg, #00195e 0%, #004cb7 50%, #31abfd 100%)";
  document.body.style.backgroundAttachment = "scroll";
  document.body.style.minHeight = "100vh";

  // حل خاص لـ iOS
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  if (isIOS) {
    document.body.style.backgroundAttachment = "scroll";
    document.body.style.webkitBackfaceVisibility = "hidden";
    document.body.style.webkitTransform = "translate3d(0,0,0)";
  }
});

// حل إضافي عند تحميل النافذة
window.addEventListener("load", function () {
  // إزالة أي عنصر خلفية مائية متبقي
  const allWaterElements = document.querySelectorAll(".background-water");
  allWaterElements.forEach((el) => el.remove());

  // تأكيد الخلفية الثابتة
  document.body.style.background =
    "linear-gradient(135deg, #00195e 0%, #004cb7 50%, #31abfd 100%) !important";
});

let cart = [];
let hiredEmployees = [];
let currentAudio = null;
let hoverTimeout = null;
let audioProgress = null;
let currentLanguage = localStorage.getItem("mycalls_language") || "ar";
// ==========================================
// TRANSLATIONS
// ==========================================
const translations = {
  en: {
    // Navigation
    nav_home: "Home",
    nav_how: "How It Works",
    nav_team: "Team",
    nav_features: "Features",
    nav_blog: "MyCalls Space",
    nav_contact: "Contact",

    // CTA Buttons
    cta_try: "Try Free Now",

    // Hero Section
    hero_title_1: "Your Team Smarter and Faster",
    hero_title_2: "with Artificial Intelligence",
    hero_subtitle:
      "Virtual AI call employees working 24/7 as experts in your field",
    btn_start: "Start Your Trial Now",
    btn_consultation: "Get Free Consultation",

    // Team Section
    team_title: "Meet Your Virtual Team",
    team_subtitle: "اختر الخبراء الذين يناسبون احتياجات عملك",
    btn_hire: "Hire Now",
    btn_add: "Add to Team",
    btn_listen: "🎧 Listen to Experience",
    btn_qualifications: "View Qualifications",

    // Value Section
    value_title: "Why Choose MyCalls?",
    value_1_title: "Increase Your Profits",
    value_1_desc:
      "With MyCalls you won't miss any call, ensuring professional communication that increases your team's efficiency and enhances its success.",
    value_2_title: "Save Your Time",
    value_2_desc:
      "A virtual team that works 24/7 non-stop, saving you time to focus on business growth and strategic decisions.",
    value_3_title: "Reduce Your Costs",
    value_3_desc:
      "Lower cost than hiring a full team, with no monthly salaries or additional benefits while maintaining the same efficiency and quality.",
    value_4_title: "Increase Customer Satisfaction",
    value_4_desc:
      "Instant response and excellent service in multiple languages, improving customer experience and increasing loyalty.",
    value_5_title: "Speaks 32 Languages",
    value_5_desc:
      "Understands different languages and dialects, interacts with customer emotions and needs, while preserving past experiences to enhance future experience.",
    value_6_title: "Security and Reliability",
    value_6_desc:
      "High protection for your customer data with privacy assurance and compliance with international security standards, and stable performance that never stops.",

    // Cart
    cart_title: "Your Selected Team",
    cart_subtitle: "Review selected employees before proceeding",
    cart_empty_title: "Your Team is Empty",
    cart_empty_desc: "Start adding the employees you need to your team",
    cart_total: "Total Selected Employees:",
    cart_checkout: "Proceed to Hiring Process",
    cart_remove: "Remove",

    // Modals
    modal_title: "Service Request",
    modal_subtitle:
      "Fill in the details and we will contact you within 24 hours",
    modal_service: "Selected Service",
    modal_service_desc: "Service information will be displayed here",

    // Audio Modal
    audio_title: "🎧 Custom Audio Experience",
    audio_status: "Click to Listen",
    audio_service_title: "Request Audio Experience",
    audio_service_desc:
      "Get a custom audio sample and personal experience with the virtual employee",
    btn_request_audio: "Request Audio Experience",

    // Form
    form_company: "Company Name *",
    form_company_ph: "Your company name",
    form_phone: "Phone Number *",
    form_email: "Email *",
    form_email_ph: "example@company.com",
    form_person: "Contact Person Name *",
    form_person_ph: "Your full name",
    form_job: "Job Title *",
    form_job_ph: "Manager, Officer, etc",
    btn_submit: "Save and Send Request",

    // Success
    success_title: "Request Sent Successfully!",
    success_msg: "We will contact you soon",

    // Notifications
    notif_hired: "Hired Successfully",
    notif_hire_cancelled: "Hiring Cancelled",
    notif_added: "added to your team successfully!",
    notif_removed: "removed from your team",
    notif_audio_loading: "Loading audio experience for",
    notif_audio_playing: "Playing audio experience for",
    notif_audio_ended: "Audio experience ended for",
    notif_audio_error:
      "Cannot play audio file currently. Simulating experience...",

    // Footer
    footer_desc:
      "A virtual work team with a human spirit and advanced artificial intelligence, serving your customers 24 hours in multiple languages, with accuracy and speed, and adapting to your company's style from day one as an expert in your field.",
    footer_tagline:
      "Save your time, reduce your costs, and increase your customer satisfaction",
    footer_contact: "Contact Us",
    footer_location: "Riyadh - Kingdom of Saudi Arabia",
    footer_services: "Our Services",
    service_1: "Virtual Employees",
    service_2: "24/7 Customer Service",
    service_3: "Multilingual Support",
    service_4: "Custom Solutions",
    service_5: "Company System Integration",
    privacy_policy: "Privacy Policy",
    footer_rights: "All rights reserved to",

    // Team Members
    team_waleed_name: "Waleed",
    team_waleed_role: "Human Resources",
    team_waleed_desc:
      "Virtual expert in managing employee affairs, recruitment, leave, and team motivation",

    team_fahad_name: "Fahad",
    team_fahad_role: "Debt Collector",
    team_fahad_desc:
      "Responsible for tracking company payments and invoices, ensuring efficient debt collection",

    team_abdullah_name: "Abdullah",
    team_abdullah_role: "Sales",
    team_abdullah_desc:
      "Increases sales opportunities and enhances engagement with potential customers intelligently",

    team_jaser_name: "Jaser",
    team_jaser_role: "Technical Support",
    team_jaser_desc:
      "Solves customer problems quickly and accurately, ensures system operation without interruption",

    team_noof_name: "Nouf",
    team_noof_role: "Customer Service",
    team_noof_desc:
      "Ensures customer satisfaction through continuous professional communication and effective problem solving",

    team_hind_name: "Hind",
    team_hind_role: "Performance Evaluation",
    team_hind_desc:
      "Monitors company and virtual employee performance and provides continuous improvement recommendations",

    team_layan_name: "Layan",
    team_layan_role: "Appointment Confirmation",
    team_layan_desc:
      "Efficiently organizes appointments and meeting schedules, confirms attendance with customers",

    team_rahma_name: "Rahma",
    team_rahma_role: "Public Relations",
    team_rahma_desc:
      "Builds company image and strengthens relationships with customers and partners",
  },
  ar: {
    // Navigation
    nav_home: "الرئيسية",
    nav_how: "كيف يعمل؟",
    nav_team: "الفريق",
    nav_features: "المزايا",
    nav_blog: "مساحة MyCalls",
    nav_contact: "تواصل معنا",

    // CTA Buttons
    cta_try: "جرب مجاناً الآن",

    // Hero Section
    hero_title_1: "فريقك أذكى وأسرع",
    hero_title_2: "بالذكاء الاصطناعي",
    hero_subtitle:
      "موظفون اتصال افتراضيون بالذكاء الاصطناعي يعملون 24/7 كخبراء في مجالك",
    btn_start: "ابدأ تجربتك الآن",
    btn_consultation: "احصل على استشارة مجانية",

    // Team Section
    team_title: "تعرف على فريقك الافتراضي",
    team_subtitle: "اختر الخبراء الذين يناسبون احتياجات عملك",
    btn_hire: "وظف الآن",
    btn_add: "أضف للفريق",
    btn_listen: "🎧 استمع لتجربة",
    btn_qualifications: "عرض المؤهلات والخبرات",

    // Value Section
    value_title: "لماذا تختار MyCalls؟",
    value_1_title: "نزود أرباحك",
    value_1_desc:
      "مع MyCalls لن يفوتك أي اتصال، حيث نضمن لك تواصلاً احترافياً يرفع كفاءة فريقك ويعزز نجاحه بالكامل.",
    value_2_title: "نوفر وقتك",
    value_2_desc:
      "فريق افتراضي يعمل 24/7 دون توقف، يوفر لك الوقت للتركيز على نمو أعمالك والقرارات الاستراتيجية",
    value_3_title: "نقلل تكاليفك",
    value_3_desc:
      "تكلفة أقل من توظيف فريق كامل، بدون رواتب شهرية أو مزايا إضافية مع نفس الكفاءة والجودة",
    value_4_title: "نرفع رضا عملاءك",
    value_4_desc:
      "استجابة فورية وخدمة متميزة بعدة لغات، مما يحسن تجربة العملاء ويزيد من ولائهم",
    value_5_title: "يتحدث 32 لغة",
    value_5_desc:
      "يفهم مختلف اللغات واللهجات، ويتفاعل مع مشاعر العميل واحتياجاته، مع حفظ تجاربه السابقة لتعزيز تجربته المستقبلية.",
    value_6_title: "آمان وموثوقية",
    value_6_desc:
      "حماية عالية لبيانات عملائك مع ضمان الخصوصية والامتثال لمعايير الأمان العالمية، وأداء مستقر لا ينقطع.",

    // Cart
    cart_title: "فريقك المختار",
    cart_subtitle: "مراجعة الموظفين المختارين قبل المتابعة",
    cart_empty_title: "فريقك فارغ",
    cart_empty_desc: "ابدأ بإضافة الموظفين الذين تحتاجهم لفريقك",
    cart_total: "إجمالي الموظفين المختارين:",
    cart_checkout: "متابعة عملية التوظيف",
    cart_remove: "إزالة",

    // Modals
    modal_title: "طلب خدمة",
    modal_subtitle: "املأ البيانات التالية وسنتواصل معك خلال 24 ساعة",
    modal_service: "الخدمة المحددة",
    modal_service_desc: "سيتم تحديد معلومات الخدمة هنا",

    // Audio Modal
    audio_title: "🎧 تجربة صوتية مخصصة",
    audio_status: "اضغط للاستماع",
    audio_service_title: "طلب تجربة صوتية",
    audio_service_desc:
      "احصل على عينة صوتية مخصصة وتجربة شخصية مع الموظف الافتراضي",
    btn_request_audio: "طلب التجربة الصوتية",

    // Form
    form_company: "اسم الشركة *",
    form_company_ph: "اسم شركتك",
    form_phone: "رقم الهاتف *",
    form_email: "البريد الإلكتروني *",
    form_email_ph: "example@company.com",
    form_person: "اسم الشخص المسؤول *",
    form_person_ph: "اسمك الكامل",
    form_job: "الوظيفة *",
    form_job_ph: "مدير، مسؤول، إلخ",
    btn_submit: "حفظ البيانات وإرسال الطلب",

    // Success
    success_title: "تم إرسال طلبك بنجاح!",
    success_msg: "سنتواصل معك قريباً",

    // Notifications
    notif_hired: "تم التوظيف بنجاح",
    notif_hire_cancelled: "تم إلغاء التوظيف",
    notif_added: "تم إضافة",
    notif_removed: "تم إزالة",
    notif_audio_loading: "🎧 جاري تحميل تجربة",
    notif_audio_playing: "🎵 يتم تشغيل تجربة",
    notif_audio_ended: "انتهت التجربة الصوتية لـ",
    notif_audio_error:
      "⚠️ لا يمكن تشغيل الملف الصوتي حالياً. جاري محاكاة التجربة...",

    // Footer
    footer_desc:
      "فريق عمل افتراضي بروح بشرية وذكاء اصطناعي متطور، يخدم عملاءك 24 ساعة بلغات متعددة، بدقة وسرعة، ويتأقلم مع أسلوب شركتك من أول يوم كأنه خبير في مجالك.",
    footer_tagline: "نوفر وقتك، نقلل تكاليفك، ونرفع رضا عملاءك",
    footer_contact: "تواصل معنا",
    footer_location: "الرياض - المملكة العربية السعودية",
    footer_services: "خدماتنا",
    service_1: "موظفون افتراضيون",
    service_2: "خدمة عملاء 24/7",
    service_3: "دعم متعدد اللغات",
    service_4: "حلول مخصصة",
    service_5: "تكامل مع أنظمة الشركة",
    privacy_policy: "سياسة الخصوصية",
    footer_rights: "جميع الحقوق محفوظة لدى شركة",

    // Team Members
    team_waleed_name: "وليد",
    team_waleed_role: "موارد بشرية",
    team_waleed_desc:
      "خبير افتراضي في إدارة شؤون الموظفين، التوظيف، الإجازات، وتحفيز الفريق",

    team_fahad_name: "فهد",
    team_fahad_role: "محصل ديون",
    team_fahad_desc:
      "مسؤول متابعة المدفوعات والفواتير للشركة، يضمن تحصيل المستحقات بكفاءة",

    team_abdullah_name: "عبدالله",
    team_abdullah_role: "مبيعات",
    team_abdullah_desc:
      "يزيد من فرص المبيعات ويعزز التفاعل مع العملاء المحتملين بشكل ذكي",

    team_jaser_name: "جاسر",
    team_jaser_role: "دعم فني",
    team_jaser_desc:
      "يحل مشاكل العملاء بسرعة وبدقة، ويضمن تشغيل الأنظمة دون توقف",

    team_noof_name: "نوف",
    team_noof_role: "خدمة عملاء",
    team_noof_desc:
      "تضمن رضا العملاء من خلال تواصل دائم ومهني وحل المشكلات بفعالية",

    team_hind_name: "هند",
    team_hind_role: "تقييم أداء",
    team_hind_desc:
      "تراقب أداء الشركة والموظفين الافتراضيين وتقدّم توصيات تحسين مستمرة",

    team_layan_name: "ليان",
    team_layan_role: "تأكيد المواعيد",
    team_layan_desc:
      "تنظم المواعيد وجدولة الاجتماعات بكفاءة، وتؤكد الحضور مع العملاء",

    team_rahma_name: "رحمة",
    team_rahma_role: "علاقات عامة",
    team_rahma_desc: "تبني صورة الشركة وتعزز العلاقات مع العملاء والشركاء",
  },
};

// ==========================================
// FIX FOR IPHONE/IOS DEVICES
// ==========================================

// حل JavaScript نهائي لمشكلة iPhone - يعمل فوراً
(function iOSBackgroundFix() {
  // تطبيق الخلفية الثابتة مباشرة
  document.body.style.background =
    "linear-gradient(135deg, #00195e 0%, #004cb7 50%, #31abfd 100%)";
  document.body.style.backgroundAttachment = "scroll";
  document.body.style.minHeight = "100vh";

  // كشف أجهزة iOS
  const isIOS =
    /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  if (isIOS || isSafari) {
    document.body.style.backgroundAttachment = "scroll";
    document.body.style.webkitBackfaceVisibility = "hidden";
    document.body.style.webkitTransform = "translate3d(0,0,0)";
    document.body.style.transform = "translate3d(0,0,0)";
  }
})();

// حل إضافي عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", function () {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  if (isIOS) {
    document.body.style.background =
      "linear-gradient(135deg, #00195e 0%, #004cb7 50%, #31abfd 100%)";
    document.body.style.backgroundAttachment = "scroll";
    document.body.style.webkitBackfaceVisibility = "hidden";
    document.body.style.webkitTransform = "translate3d(0,0,0)";
  }
});

// حل نهائي عند تحميل النافذة
window.addEventListener("load", function () {
  document.body.style.background =
    "linear-gradient(135deg, #00195e 0%, #004cb7 50%, #31abfd 100%)";

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  if (isIOS) {
    document.body.style.backgroundAttachment = "scroll";
  }
});

// Apply language immediately on page load (before DOM ready)
(function initializeLanguage() {
  // Set HTML attributes immediately
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  // Save to localStorage if not exists
  if (!localStorage.getItem("mycalls_language")) {
    localStorage.setItem("mycalls_language", "ar");
  }
})();

// ==========================================
// TEAM MEMBERS DATA
// ==========================================
const teamMembers = [
  {
    id: 1,
    nameKey: "team_waleed_name",
    roleKey: "team_waleed_role",
    descKey: "team_waleed_desc",
    image: "image/waleed-1.PNG",
    audio: "audio/waleed.mpeg",
  },
  {
    id: 2,
    nameKey: "team_fahad_name",
    roleKey: "team_fahad_role",
    descKey: "team_fahad_desc",
    image: "image/fahad-1.PNG",
    audio: "audio/fahad.mpeg",
  },
  {
    id: 3,
    nameKey: "team_abdullah_name",
    roleKey: "team_abdullah_role",
    descKey: "team_abdullah_desc",
    image: "image/abdullah-1.PNG",
    audio: "audio/abdullah.mpeg",
  },
  {
    id: 4,
    nameKey: "team_jaser_name",
    roleKey: "team_jaser_role",
    descKey: "team_jaser_desc",
    image: "image/jaser-1.PNG",
    audio: "audio/jaser.mpeg",
  },
  {
    id: 5,
    nameKey: "team_noof_name",
    roleKey: "team_noof_role",
    descKey: "team_noof_desc",
    image: "image/noof-1.PNG",
    audio: "audio/noof.mpeg",
  },
  {
    id: 6,
    nameKey: "team_hind_name",
    roleKey: "team_hind_role",
    descKey: "team_hind_desc",
    image: "image/hind-1.PNG",
    audio: "audio/hind.mpeg",
  },
  {
    id: 7,
    nameKey: "team_layan_name",
    roleKey: "team_layan_role",
    descKey: "team_layan_desc",
    image: "image/layan-1.PNG",
    audio: "audio/layan.mpeg",
  },
  {
    id: 8,
    nameKey: "team_rahma_name",
    roleKey: "team_rahma_role",
    descKey: "team_rahma_desc",
    image: "image/rahma-1.PNG",
    audio: "audio/rahma.mpeg",
  },
];

// ==========================================
// TRANSLATION FUNCTIONS
// ==========================================
function translate(key) {
  return translations[currentLanguage][key] || key;
}

function updatePageLanguage() {
  // Update HTML attributes
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  // Save to localStorage
  localStorage.setItem("mycalls_language", currentLanguage);

  // Update all elements with data-key
  document.querySelectorAll("[data-key]").forEach((element) => {
    const key = element.getAttribute("data-key");
    const translation = translate(key);

    if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
      if (element.hasAttribute("data-key-placeholder")) {
        element.placeholder = translation;
      }
    } else {
      element.textContent = translation;
    }
  });

  // Update placeholders
  document.querySelectorAll("[data-key-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-key-placeholder");
    element.placeholder = translate(key);
  });

  // Update language button text
  const langBtn = document.getElementById("currentLang");
  if (langBtn) {
    langBtn.textContent = currentLanguage === "en" ? "AR" : "EN";
  }

  // Re-render team cards
  renderTeamCards();

  // Update cart if open
  if (document.getElementById("cartModal")?.classList.contains("active")) {
    renderCartItems();
  }
}

function toggleLanguage() {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";
  updatePageLanguage();

  // Save preference
  localStorage.setItem("mycalls_language", currentLanguage);
}

// ==========================================
// TEAM CARDS RENDERING
// ==========================================
function renderTeamCards() {
  const teamGrid = document.getElementById("teamGrid");
  if (!teamGrid) return;

  teamGrid.innerHTML = teamMembers
    .map(
      (member) => `
<div class="team-card" 
     data-employee-id="${member.id}"
     onmouseenter="showHoverDetails(${member.id})"
     onmouseleave="hideHoverDetails()">
            <div class="team-avatar"
                 onclick="navigateToTeamMember('${member.id}')"
                 style="cursor: pointer;">
                <span class="avatar-bg" style="background-image: url('${
                  member.image
                }')"></span>
            </div>
            <h3 class="team-name">${translate(member.nameKey)}</h3>
            <p class="team-role">${translate(member.roleKey)}</p>

            <button class="desktop-details-btn" onclick="showMobileDetails(${
              member.id
            })">
                ${translate("btn_qualifications")}
            </button>

            <button class="mobile-details-btn" onclick="showMobileDetails(${
              member.id
            })">
                ${translate("btn_qualifications")}
            </button>

            <button class="team-badge" onclick="openAudioModal(${member.id})">
                ${translate("btn_listen")}
            </button>
            
            <div class="team-buttons">
                <button class="team-hire-btn" 
                        onclick="toggleHire(${member.id})" 
                        id="hire-btn-${member.id}">
                    ${translate("btn_hire")}
                </button>
                <button class="team-add-btn" 
                        onclick="toggleAddToCart(${member.id})" 
                        id="add-btn-${member.id}">
                    ${translate("btn_add")}
                </button>
            </div>
        </div>
    `
    )
    .join("");
}

// ==========================================
// MOBILE MENU
// ==========================================
function toggleMobileMenu() {
  const mobileNav = document.getElementById("mobileNav");
  const toggle = document.querySelector(".mobile-menu-toggle");

  mobileNav.classList.toggle("active");
  toggle.classList.toggle("active");

  if (mobileNav.classList.contains("active")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
}

// Close mobile menu when clicking on nav items
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".mobile-nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      const mobileNav = document.getElementById("mobileNav");
      const toggle = document.querySelector(".mobile-menu-toggle");

      mobileNav.classList.remove("active");
      toggle.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  });
});

// ==========================================
// HOVER DETAILS (DESKTOP)
// ==========================================
function showHoverDetails(employeeId) {
  if (window.innerWidth <= 768) return;

  const member = teamMembers.find((m) => m.id === employeeId);
  if (!member) return;

  const panel = document.getElementById("hoverDetailsPanel");

  if (hoverTimeout) {
    clearTimeout(hoverTimeout);
  }

  document.getElementById("hoverDetailsName").textContent = translate(
    member.nameKey
  );
  document.getElementById("hoverDetailsRole").textContent = translate(
    member.roleKey
  );
  document.getElementById("hoverDetailsDescription").textContent = translate(
    member.descKey
  );
  document.getElementById(
    "hoverDetailsAvatar"
  ).style.backgroundImage = `url('${member.image}')`;

  const hireBtn = document.getElementById("hoverDetailsHireBtn");
  const addBtn = document.getElementById("hoverDetailsAddBtn");
  const audioBtn = document.getElementById("hoverDetailsAudioBtn");

  hireBtn.onclick = () => {
    hideHoverDetails();
    toggleHire(employeeId);
  };

  addBtn.onclick = () => {
    hideHoverDetails();
    toggleAddToCart(employeeId);
  };

  audioBtn.onclick = () => {
    hideHoverDetails();
    openAudioModal(employeeId);
  };

  const isHired = hiredEmployees.includes(employeeId);
  const isInCart = cart.find((item) => item.id === employeeId);

  if (isHired) {
    hireBtn.textContent = currentLanguage === "ar" ? "تم التوظيف ✓" : "Hired ✓";
    hireBtn.style.background = "linear-gradient(135deg, #4caf50, #45a049)";
  } else {
    hireBtn.textContent = translate("btn_hire");
    hireBtn.style.background = "linear-gradient(135deg, #00195e, #004cb7)";
  }

  if (isInCart) {
    addBtn.textContent =
      currentLanguage === "ar" ? "إزالة من الفريق" : "Remove from Team";
    addBtn.style.background = "linear-gradient(135deg, #ff4757, #ff3838)";
  } else {
    addBtn.textContent = translate("btn_add");
    addBtn.style.background = "linear-gradient(135deg, #4caf50, #45a049)";
  }

  setTimeout(() => {
    panel.classList.add("active");
  }, 300);
}

function hideHoverDetails() {
  if (window.innerWidth <= 768) return;

  const panel = document.getElementById("hoverDetailsPanel");

  hoverTimeout = setTimeout(() => {
    panel.classList.remove("active");
  }, 200);
}

// Keep panel open when hovering over it
document.addEventListener("DOMContentLoaded", () => {
  const panel = document.getElementById("hoverDetailsPanel");

  panel.addEventListener("mouseenter", () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
    }
  });

  panel.addEventListener("mouseleave", () => {
    hideHoverDetails();
  });
});

// ==========================================
// MOBILE DETAILS MODAL
// ==========================================
function showMobileDetails(employeeId) {
  const member = teamMembers.find((m) => m.id === employeeId);
  if (!member) return;

  document.getElementById("mobileDetailsName").textContent = translate(
    member.nameKey
  );
  document.getElementById("mobileDetailsRole").textContent = translate(
    member.roleKey
  );
  document.getElementById("mobileDetailsDescription").textContent = translate(
    member.descKey
  );
  document.getElementById(
    "mobileDetailsAvatar"
  ).style.backgroundImage = `url('${member.image}')`;

  const hireBtn = document.getElementById("mobileDetailsHireBtn");
  const addBtn = document.getElementById("mobileDetailsAddBtn");

  hireBtn.onclick = () => {
    closeMobileDetails();
    toggleHire(employeeId);
  };

  addBtn.onclick = () => {
    closeMobileDetails();
    toggleAddToCart(employeeId);
  };

  const isHired = hiredEmployees.includes(employeeId);
  const isInCart = cart.find((item) => item.id === employeeId);

  if (isHired) {
    hireBtn.textContent = currentLanguage === "ar" ? "تم التوظيف ✓" : "Hired ✓";
    hireBtn.classList.add("hired");
  } else {
    hireBtn.textContent = translate("btn_hire");
    hireBtn.classList.remove("hired");
  }

  if (isInCart) {
    addBtn.textContent =
      currentLanguage === "ar" ? "إزالة من الفريق" : "Remove from Team";
    addBtn.classList.add("remove");
  } else {
    addBtn.textContent = translate("btn_add");
    addBtn.classList.remove("remove");
  }

  document.getElementById("mobileDetailsModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeMobileDetails() {
  document.getElementById("mobileDetailsModal").classList.remove("active");
  document.body.style.overflow = "auto";
}

// ==========================================
// HIRE & ADD TO CART
// ==========================================
function toggleHire(employeeId) {
  const member = teamMembers.find((m) => m.id === employeeId);
  if (!member) return;

  const hireBtn = document.getElementById(`hire-btn-${employeeId}`);
  const isHired = hiredEmployees.includes(employeeId);

  if (isHired) {
    hiredEmployees = hiredEmployees.filter((id) => id !== employeeId);
    hireBtn.textContent = translate("btn_hire");
    hireBtn.classList.remove("hired");

    if (cart.find((item) => item.id === employeeId)) {
      toggleAddToCart(employeeId);
    }

    showNotification(translate("notif_hire_cancelled"), "info");
  } else {
    hiredEmployees.push(employeeId);
    hireBtn.textContent = currentLanguage === "ar" ? "تم التوظيف ✓" : "Hired ✓";
    hireBtn.classList.add("hired");

    if (!cart.find((item) => item.id === employeeId)) {
      toggleAddToCart(employeeId);
    }

    setTimeout(() => {
      openModal("free_trial");
    }, 500);
  }
}

function toggleAddToCart(employeeId) {
  const member = teamMembers.find((m) => m.id === employeeId);
  if (!member) return;

  const addBtn = document.getElementById(`add-btn-${employeeId}`);
  const existingIndex = cart.findIndex((item) => item.id === employeeId);

  if (existingIndex !== -1) {
    cart.splice(existingIndex, 1);
    addBtn.textContent = translate("btn_add");
    addBtn.classList.remove("remove");

    const hiredIndex = hiredEmployees.findIndex((id) => id === employeeId);
    if (hiredIndex !== -1) {
      hiredEmployees.splice(hiredIndex, 1);
      const hireBtn = document.getElementById(`hire-btn-${employeeId}`);
      if (hireBtn) {
        hireBtn.textContent = translate("btn_hire");
        hireBtn.classList.remove("hired");
      }
    }

    updateCartCount();
    showNotification(
      `${translate(member.nameKey)} ${translate("notif_removed")}`,
      "info"
    );
  } else {
    cart.push({
      id: member.id,
      nameKey: member.nameKey,
      roleKey: member.roleKey,
      descKey: member.descKey,
      image: member.image,
      audio: member.audio,
    });
    addBtn.textContent =
      currentLanguage === "ar" ? "إزالة من الفريق" : "Remove from Team";
    addBtn.classList.add("remove");
    updateCartCount();
    showNotification(
      `${translate(member.nameKey)} ${
        currentLanguage === "ar"
          ? "تم إضافته إلى فريقك بنجاح!"
          : "added to your team successfully!"
      }`,
      "success"
    );
  }
}

// ==========================================
// CART MANAGEMENT
// ==========================================
function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.length;
}

function openCartModal() {
  renderCartItems();
  document.getElementById("cartModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCartModal(event) {
  if (
    event &&
    event.target !== event.currentTarget &&
    !event.target.classList.contains("cart-modal-close")
  ) {
    return;
  }
  document.getElementById("cartModal").classList.remove("active");
  document.body.style.overflow = "auto";
}

function renderCartItems() {
  const cartItemsContainer = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">👥</div>
                <h3>${translate("cart_empty_title")}</h3>
                <p>${translate("cart_empty_desc")}</p>
            </div>
        `;
    cartSummary.style.display = "none";
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (employee) => `
        <div class="cart-item">
            <div class="cart-item-avatar">
                <span class="avatar-bg" style="background-image: url('${
                  employee.image
                }')"></span>
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${translate(employee.nameKey)}</div>
                <div class="cart-item-role">${translate(employee.roleKey)}</div>
                <div class="cart-item-description">${translate(
                  employee.descKey
                )}</div>
            </div>
            <button class="cart-item-remove" onclick="toggleAddToCart(${
              employee.id
            })">
                ${translate("cart_remove")}
            </button>
        </div>
    `
    )
    .join("");

  document.getElementById("totalEmployees").textContent = cart.length;
  cartSummary.style.display = "block";
}

function proceedToCheckout() {
  if (cart.length === 0) return;

  const employeeNames = cart
    .map((emp) => translate(emp.nameKey))
    .join(currentLanguage === "ar" ? "، " : ", ");
  const employeeRoles = cart
    .map((emp) => translate(emp.roleKey))
    .join(currentLanguage === "ar" ? "، " : ", ");

  closeCartModal();

  setTimeout(() => {
    openModal("custom_team");

    const serviceInfo = document.getElementById("serviceInfo");
    serviceInfo.innerHTML = `
            <h3 style="color: #00195e; margin-bottom: 15px;">
                👥 ${
                  currentLanguage === "ar"
                    ? "فريقك المختار"
                    : "Your Selected Team"
                }
            </h3>
            <div style="background: white; padding: 15px; border-radius: 10px; margin-bottom: 10px;">
                <p style="color: #666; margin-bottom: 10px;">
                    <strong>${
                      currentLanguage === "ar" ? "الموظفين:" : "Employees:"
                    }</strong> ${employeeNames}
                </p>
                <p style="color: #666;">
                    <strong>${
                      currentLanguage === "ar"
                        ? "التخصصات:"
                        : "Specializations:"
                    }</strong> ${employeeRoles}
                </p>
            </div>
            <p style="color: #666;">
                ${
                  currentLanguage === "ar"
                    ? "املأ النموذج أدناه لبدء العمل مع فريقك الجديد"
                    : "Fill in the form below to start working with your new team"
                }
            </p>
        `;
  }, 300);
}

// ==========================================
// AUDIO MODAL
// ==========================================
function openAudioModal(employeeId) {
  const member = teamMembers.find((m) => m.id === employeeId);
  if (!member) return;

  document.getElementById("audioModalName").textContent = translate(
    member.nameKey
  );
  document.getElementById("audioModalRole").textContent = translate(
    member.roleKey
  );
  document.getElementById("audioModalDescription").textContent = translate(
    member.descKey
  );
  document.getElementById(
    "audioModalAvatar"
  ).style.backgroundImage = `url('${member.image}')`;

  document.getElementById("audioServiceTitle").textContent = `${translate(
    "audio_service_title"
  )} - ${translate(member.nameKey)}`;
  document.getElementById("audioServiceType").value = `${translate(
    "audio_service_title"
  )} - ${translate(member.nameKey)} (${translate(member.roleKey)})`;

  const audioPlayer = document.getElementById("audioPlayer");
  audioPlayer.src = member.audio || "audio/beep.mp3";

  resetAudioControls();

  document.getElementById("audioModal").classList.add("active");
  document.body.style.overflow = "hidden";

  setupAudioListeners();
}

function closeAudioModal(event) {
  if (
    event &&
    event.target !== event.currentTarget &&
    !event.target.classList.contains("audio-modal-close")
  ) {
    return;
  }

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }

  if (audioProgress) {
    clearInterval(audioProgress);
    audioProgress = null;
  }

  document.getElementById("audioModal").classList.remove("active");
  document.body.style.overflow = "auto";
  resetAudioControls();
}

function setupAudioListeners() {
  const audioPlayer = document.getElementById("audioPlayer");

  audioPlayer.addEventListener("loadedmetadata", () => {
    const totalMinutes = Math.floor(audioPlayer.duration / 60);
    const totalSeconds = Math.floor(audioPlayer.duration % 60);
    document.getElementById(
      "totalTime"
    ).textContent = `${totalMinutes}:${totalSeconds
      .toString()
      .padStart(2, "0")}`;
  });

  audioPlayer.addEventListener("ended", () => {
    resetAudioControls();
    if (audioProgress) {
      clearInterval(audioProgress);
      audioProgress = null;
    }
    document.getElementById("audioStatus").textContent =
      currentLanguage === "ar" ? "انتهى التشغيل" : "Playback Ended";
    showNotification(
      currentLanguage === "ar"
        ? "انتهت التجربة الصوتية"
        : "Audio experience ended",
      "success"
    );
  });

  audioPlayer.addEventListener("error", (e) => {
    console.error("Audio error:", e);
    document.getElementById("audioStatus").textContent =
      currentLanguage === "ar"
        ? "خطأ في تحميل الملف الصوتي"
        : "Error loading audio file";
    showNotification(translate("notif_audio_error"), "error");
  });
}

function toggleAudioPlayback() {
  const audioPlayer = document.getElementById("audioPlayer");
  const playBtn = document.getElementById("mainPlayBtn");
  const audioStatus = document.getElementById("audioStatus");

  if (currentAudio && !currentAudio.paused) {
    currentAudio.pause();
    playBtn.textContent = "▶️";
    playBtn.classList.remove("playing");
    audioStatus.textContent = currentLanguage === "ar" ? "متوقف" : "Paused";

    if (audioProgress) {
      clearInterval(audioProgress);
      audioProgress = null;
    }
  } else {
    currentAudio = audioPlayer;

    currentAudio
      .play()
      .then(() => {
        playBtn.textContent = "⏸️";
        playBtn.classList.add("playing");
        audioStatus.textContent =
          currentLanguage === "ar" ? "جاري التشغيل..." : "Playing...";

        audioProgress = setInterval(updateAudioProgress, 100);

        showNotification(
          currentLanguage === "ar"
            ? "بدأ تشغيل التجربة الصوتية"
            : "Audio experience started",
          "success"
        );
      })
      .catch((error) => {
        console.error("Playback error:", error);
        audioStatus.textContent =
          currentLanguage === "ar" ? "لا يمكن تشغيل الملف" : "Cannot play file";
        showNotification(translate("notif_audio_error"), "error");
      });
  }
}

function updateAudioProgress() {
  if (!currentAudio) return;

  const progressBar = document.getElementById("audioProgressBar");
  const currentTimeSpan = document.getElementById("currentTime");

  const progress = (currentAudio.currentTime / currentAudio.duration) * 100;
  progressBar.style.width = `${progress}%`;

  const currentMinutes = Math.floor(currentAudio.currentTime / 60);
  const currentSeconds = Math.floor(currentAudio.currentTime % 60);
  currentTimeSpan.textContent = `${currentMinutes}:${currentSeconds
    .toString()
    .padStart(2, "0")}`;
}

function resetAudioControls() {
  document.getElementById("mainPlayBtn").textContent = "▶️";
  document.getElementById("mainPlayBtn").classList.remove("playing");
  document.getElementById("audioStatus").textContent =
    translate("audio_status");
  document.getElementById("audioProgressBar").style.width = "0%";
  document.getElementById("currentTime").textContent = "0:00";
  document.getElementById("totalTime").textContent = "0:00";
}

// ==========================================
// SERVICE MODAL
// ==========================================
function openModal(serviceName) {
  const modal = document.getElementById("serviceModal");
  const serviceInfo = document.getElementById("serviceInfo");

  let serviceTitle = "";
  let serviceDescription = "";

  if (serviceName === "free_trial") {
    serviceTitle =
      currentLanguage === "ar" ? "🎯 تجربة مجانية" : "🎯 Free Trial";
    serviceDescription =
      currentLanguage === "ar"
        ? "اختبر قوة الذكاء الاصطناعي مع فريقنا بدون أي التزام مالي"
        : "Test the power of AI with our team without any financial commitment";
  } else if (serviceName === "consultation") {
    serviceTitle =
      currentLanguage === "ar" ? "💬 استشارة مجانية" : "💬 Free Consultation";
    serviceDescription =
      currentLanguage === "ar"
        ? "جلسة استشارية شخصية لتحديد احتياجاتك وأفضل الحلول"
        : "Personal consultation session to identify your needs and best solutions";
  } else if (serviceName !== "custom_team") {
    serviceTitle = translate("modal_service");
    serviceDescription = translate("modal_service_desc");
  }

  if (serviceName !== "custom_team") {
    serviceInfo.innerHTML = `
            <h3 style="color: #00195e; margin-bottom: 10px;">${serviceTitle}</h3>
            <p style="color: #666;">${serviceDescription}</p>
        `;
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(event) {
  if (
    event &&
    event.target !== event.currentTarget &&
    !event.target.classList.contains("modal-close")
  ) {
    return;
  }

  const modal = document.getElementById("serviceModal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
  document.getElementById("serviceForm").reset();
}

// ==========================================
// FORM SUBMISSIONS
// ==========================================
async function submitForm(event) {
  event.preventDefault();

  const submitBtn = event.target.querySelector(".btn-submit");
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = submitBtn.querySelector(".loading-spinner");

  btnText.style.display = "none";
  spinner.style.display = "block";
  submitBtn.disabled = true;

  try {
    const formData = new FormData(event.target);

    const serviceInfo = document.getElementById("serviceInfo");
    const serviceTitle =
      serviceInfo.querySelector("h3")?.textContent || "General Service";
    formData.append("service_type", serviceTitle);

    if (cart.length > 0) {
      const selectedEmployees = cart
        .map((emp) => `${translate(emp.nameKey)} (${translate(emp.roleKey)})`)
        .join(", ");
      formData.append("selected_employees", selectedEmployees);
    }

    const response = await fetch("https://formspree.io/f/xblavrjz", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      closeModal();

      setTimeout(() => {
        const successMsg = document.getElementById("successMessage");
        successMsg.style.display = "block";

        setTimeout(() => {
          successMsg.style.display = "none";
        }, 5000);
      }, 300);

      if (cart.length > 0) {
        cart.forEach((emp) => {
          const addBtn = document.getElementById(`add-btn-${emp.id}`);
          const hireBtn = document.getElementById(`hire-btn-${emp.id}`);

          if (addBtn) {
            addBtn.textContent = translate("btn_add");
            addBtn.classList.remove("remove");
          }

          if (hireBtn) {
            hireBtn.textContent = translate("btn_hire");
            hireBtn.classList.remove("hired");
          }
        });
        cart = [];
        hiredEmployees = [];
        updateCartCount();
      }

      event.target.reset();
    } else {
      const data = await response.json();
      showNotification(
        currentLanguage === "ar"
          ? "حدث خطأ في الإرسال. حاول مرة أخرى"
          : "Error sending. Try again",
        "error"
      );
      console.error("Formspree error:", data);
    }
  } catch (error) {
    console.error("Form submission error:", error);
    showNotification(
      currentLanguage === "ar"
        ? "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت"
        : "Connection error. Check your internet",
      "error"
    );
  }

  btnText.style.display = "inline";
  spinner.style.display = "none";
  submitBtn.disabled = false;
}

async function submitAudioForm(event) {
  event.preventDefault();

  const submitBtn = event.target.querySelector(".btn-submit");
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = submitBtn.querySelector(".loading-spinner");

  btnText.style.display = "none";
  spinner.style.display = "block";
  submitBtn.disabled = true;

  try {
    const formData = new FormData(event.target);

    const response = await fetch("https://formspree.io/f/xblavrjz", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      closeAudioModal();

      setTimeout(() => {
        const successMsg = document.getElementById("successMessage");
        successMsg.style.display = "block";

        setTimeout(() => {
          successMsg.style.display = "none";
        }, 5000);
      }, 300);

      event.target.reset();
    } else {
      const data = await response.json();
      showNotification(
        currentLanguage === "ar"
          ? "حدث خطأ في الإرسال. حاول مرة أخرى"
          : "Error sending. Try again",
        "error"
      );
      console.error("Formspree error:", data);
    }
  } catch (error) {
    console.error("Form submission error:", error);
    showNotification(
      currentLanguage === "ar"
        ? "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت"
        : "Connection error. Check your internet",
      "error"
    );
  }

  btnText.style.display = "inline";
  spinner.style.display = "none";
  submitBtn.disabled = false;
}

// ==========================================
// NOTIFICATIONS
// ==========================================
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        ${currentLanguage === "ar" ? "left" : "right"}: 20px;
        background: ${
          type === "success"
            ? "#4CAF50"
            : type === "warning"
            ? "#ff9800"
            : type === "error"
            ? "#f44336"
            : "#31abfd"
        };
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 3000;
        font-weight: 600;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        transform: translateX(${currentLanguage === "ar" ? "-" : ""}400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-size: 14px;
        line-height: 1.4;
    `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  setTimeout(() => {
    notification.style.transform = `translateX(${
      currentLanguage === "ar" ? "-" : ""
    }400px)`;
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 4000);
}

// ==========================================
// PHONE NUMBER FORMATTING
// ==========================================
document.addEventListener("input", (e) => {
  if (e.target.name === "phone") {
    let value = e.target.value.replace(/\D/g, "");
    if (value.startsWith("966")) {
      value = "+" + value;
    } else if (value.startsWith("0")) {
      value = "+966" + value.substring(1);
    } else if (!value.startsWith("+966")) {
      value = "+966" + value;
    }
    e.target.value = value;
  }
});

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeCartModal();
    closeMobileDetails();
    closeAudioModal();
    hideHoverDetails();

    const mobileNav = document.getElementById("mobileNav");
    const toggle = document.querySelector(".mobile-menu-toggle");
    if (mobileNav.classList.contains("active")) {
      mobileNav.classList.remove("active");
      toggle.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  }
});

// ==========================================
// SCROLL EFFECTS
// ==========================================
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.98)";
    header.style.boxShadow = "0 4px 30px rgba(0, 25, 94, 0.15)";
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)";
    header.style.boxShadow = "0 2px 20px rgba(0, 25, 94, 0.1)";
  }

  // Parallax effect for floating shapes
  const scrolled = window.pageYOffset;
  const shapes = document.querySelectorAll(".floating-shape");

  shapes.forEach((shape, index) => {
    const speed = 0.3 + index * 0.1;
    shape.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ==========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ==========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }, index * 100);
    }
  });
}, observerOptions);

// ==========================================
// MOBILE TOUCH GESTURES
// ==========================================
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
});

document.addEventListener("touchend", (e) => {
  const touchEndX = e.changedTouches[0].clientX;
  const touchEndY = e.changedTouches[0].clientY;

  const diffX = touchStartX - touchEndX;
  const diffY = touchStartY - touchEndY;

  if (Math.abs(diffX) > Math.abs(diffY)) {
    if (Math.abs(diffX) > 100) {
      if (diffX > 0) {
        // Swipe left - close modals
        if (document.getElementById("cartModal").classList.contains("active")) {
          closeCartModal();
        }
        if (
          document.getElementById("serviceModal").classList.contains("active")
        ) {
          closeModal();
        }
        if (
          document.getElementById("audioModal").classList.contains("active")
        ) {
          closeAudioModal();
        }
        if (
          document
            .getElementById("mobileDetailsModal")
            .classList.contains("active")
        ) {
          closeMobileDetails();
        }
      }
    }
  }
});

// ==========================================
// WINDOW RESIZE HANDLER
// ==========================================
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    const mobileNav = document.getElementById("mobileNav");
    const toggle = document.querySelector(".mobile-menu-toggle");

    mobileNav.classList.remove("active");
    toggle.classList.remove("active");
    document.body.style.overflow = "auto";

    hideHoverDetails();
  }
});

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Language is already initialized at top of file
  // Just update the page with current language
  updatePageLanguage();
  updateCartCount();

  // Setup intersection observer for animations
  const teamCards = document.querySelectorAll(".team-card");
  teamCards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
  });

  const valueCards = document.querySelectorAll(".value-card");
  valueCards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
  });

  // Add loaded class to body
  document.body.classList.add("loaded");

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// ==========================================
// NAVIGATE TO TEAM MEMBER
// ==========================================
function navigateToTeamMember(memberId) {
  // حفظ معرف الموظف المختار
  sessionStorage.setItem("selectedTeamMember", memberId);

  // الانتقال إلى صفحة الفريق
  window.location.href = `team.html?member=${memberId}`;
}

// إضافة للـ window scope
window.navigateToTeamMember = navigateToTeamMember;

// ==========================================
// NAVIGATE TO TEAM MEMBER
// ==========================================
function navigateToTeamMember(memberId) {
  // حفظ معرف الموظف المختار
  sessionStorage.setItem("selectedTeamMember", memberId);

  // الانتقال إلى صفحة الفريق
  window.location.href = `team.html?member=${memberId}`;
}

// ==========================================
// EXPOSE FUNCTIONS TO GLOBAL SCOPE
// ==========================================
window.toggleLanguage = toggleLanguage;
window.toggleMobileMenu = toggleMobileMenu;
window.showHoverDetails = showHoverDetails;
window.hideHoverDetails = hideHoverDetails;
window.showMobileDetails = showMobileDetails;
window.closeMobileDetails = closeMobileDetails;
window.toggleHire = toggleHire;
window.toggleAddToCart = toggleAddToCart;
window.openCartModal = openCartModal;
window.closeCartModal = closeCartModal;
window.proceedToCheckout = proceedToCheckout;
window.openAudioModal = openAudioModal;
window.closeAudioModal = closeAudioModal;
window.toggleAudioPlayback = toggleAudioPlayback;
window.openModal = openModal;
window.closeModal = closeModal;
window.submitForm = submitForm;
window.submitAudioForm = submitAudioForm;
window.navigateToTeamMember = navigateToTeamMember;

// ==========================================
// NAVIGATE TO TEAM MEMBER
// ==========================================
function navigateToTeamMember(memberId) {
  // حفظ معرف الموظف المختار
  sessionStorage.setItem("selectedTeamMember", memberId);

  // الانتقال إلى صفحة الفريق
  window.location.href = `team.html?member=${memberId}`;
}

// إضافة للـ window scope
window.navigateToTeamMember = navigateToTeamMember;
