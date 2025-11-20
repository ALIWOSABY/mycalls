/**
 * MyCalls Website - Features Page JavaScript File
 * Unified, bilingual, and responsive implementation
 */

// ===== GLOBAL VARIABLES =====
// ===== LANGUAGE INITIALIZATION - MUST BE FIRST =====
// CRITICAL: Use same localStorage key as other pages for synchronization
let currentLanguage = localStorage.getItem("mycalls_language");

// If no language saved, set Arabic as default and save it
if (!currentLanguage) {
  currentLanguage = "ar";
  localStorage.setItem("mycalls_language", "ar");
}

// Apply language immediately on page load (before DOM ready)
(function initializeLanguage() {
  // Set HTML attributes immediately
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
})();

// ===== LANGUAGE DATA =====
const translations = {
  en: {
    // Navigation
    home: "Home",
    howItWorks: "How it Works",
    team: "Team",
    features: "Features",
    mycallsSpace: "MyCalls Space",
    contactUs: "Contact Us",

    // Page Content
    pageTitle: "Features and Benefits",
    pageDescription:
      "Discover how our virtual employees can transform your business, increase efficiency, and reduce costs",

    // Buttons
    tryFreeNow: "Try Free Now",
    startFreeTrial: "Start Your Free Trial",
    getFreeConsultation: "Get Free Consultation",
    browseTeam: "Browse Our Virtual Team",

    // Modal Content
    serviceRequest: "Service Request",
    fillDetails:
      "Fill in the following details and we will contact you within 24 hours",
    selectedService: "Selected Service",
    serviceInfo: "Service information will be determined here",

    // Form Fields
    companyName: "Company Name *",
    phoneNumber: "Phone Number *",
    emailAddress: "Email Address *",
    contactPerson: "Contact Person Name *",
    jobTitle: "Job Title *",

    // Form Placeholders
    companyPlaceholder: "Your Company Name",
    phonePlaceholder: "+1xxxxxxxxx",
    emailPlaceholder: "example@company.com",
    namePlaceholder: "Your Full Name",
    jobPlaceholder: "Manager, Director, etc.",

    // Success Messages
    requestSent: "Your request has been sent successfully!",
    contactSoon: "We will contact you soon",

    // Error Messages
    connectionError: "Connection error. Check your internet connection",
    sendError: "Send error. Try again",

    // Footer
    contactUsFooter: "Contact Us",
    ourServices: "Our Services",
    allRightsReserved: "© 2025 MyCalls - All rights reserved to",
  },

  ar: {
    // Navigation
    home: "الرئيسية",
    howItWorks: "كيف يعمل؟",
    team: "الفريق",
    features: "المزايا",
    mycallsSpace: "مساحة Mycalls",
    contactUs: "تواصل معنا",

    // Page Content
    pageTitle: "المزايا والفوائد",
    pageDescription:
      "اكتشف كيف يمكن لموظفينا الافتراضيين تحويل أعمالك وزيادة كفاءتك وتوفير التكاليف",

    // Buttons
    tryFreeNow: "جرب مجاناً الآن",
    startFreeTrial: "ابدأ تجربتك المجانية",
    getFreeConsultation: "احصل على استشارة مجانية",
    browseTeam: "تصفح فريقنا الافتراضي",

    // Modal Content
    serviceRequest: "طلب خدمة",
    fillDetails: "املأ البيانات التالية وسنتواصل معك خلال 24 ساعة",
    selectedService: "الخدمة المحددة",
    serviceInfo: "سيتم تحديد معلومات الخدمة هنا",

    // Form Fields
    companyName: "اسم الشركة *",
    phoneNumber: "رقم الهاتف *",
    emailAddress: "البريد الإلكتروني *",
    contactPerson: "اسم الشخص المسؤول *",
    jobTitle: "الوظيفة *",

    // Form Placeholders
    companyPlaceholder: "اسم شركتك",
    phonePlaceholder: "+966xxxxxxxxx",
    emailPlaceholder: "example@company.com",
    namePlaceholder: "اسمك الكامل",
    jobPlaceholder: "مدير، مسؤول، إلخ",

    // Success Messages
    requestSent: "تم إرسال طلبك بنجاح!",
    contactSoon: "سنتواصل معك قريباً",

    // Error Messages
    connectionError: "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت",
    sendError: "حدث خطأ في الإرسال. حاول مرة أخرى",

    // Footer
    contactUsFooter: "تواصل معنا",
    ourServices: "خدماتنا",
    allRightsReserved: "© 2025 جميع الحقوق محفوظة لدى شركة Mycalls",
  },
};

// ===== FEATURES DATA =====
const featuresData = {
  en: [
    {
      id: 1,
      title: "Time and Effort Savings",
      description:
        "Save your valuable working hours and let us handle routine tasks with high efficiency",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>`,
      benefits: [
        "24/7 automatic operation without human intervention",
        "Complete tasks in seconds",
        "No need for training or break times",
        "Greater focus on strategic tasks",
        "Reduced customer response time",
      ],
    },
    {
      id: 2,
      title: "Cost Reduction",
      description:
        "Save up to 70% of traditional hiring costs with higher efficiency",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
      benefits: [
        "No monthly salaries or additional benefits",
        "No office space costs",
        "No training or development costs",
        "Fast ROI within weeks",
        "Fixed and predictable cost",
      ],
    },
    {
      id: 3,
      title: "24/7 Multilingual Support",
      description:
        "Serve your customers around the clock in more than 32 different languages",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
      benefits: [
        "Coverage of all time zones",
        "Instant multilingual support",
        "No holidays or sick days",
        "Immediate response to inquiries",
        "Consistent service at all times",
      ],
    },
    {
      id: 4,
      title: "Superior and Fast Performance",
      description:
        "Processing speed that exceeds humans by hundreds of times with 99.9% accuracy",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>`,
      benefits: [
        "Process thousands of requests per second",
        "High accuracy without human errors",
        "Instant data analysis",
        "Continuous performance updates",
        "Trackable performance metrics",
      ],
    },
    {
      id: 5,
      title: "Easy Integration",
      description:
        "Seamless integration with all your existing systems without technical complications",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
      benefits: [
        "Integration with various CRM systems",
        "Connection to existing databases",
        "Flexible and easy-to-use API",
        "Quick setup within hours",
        "Specialized technical support",
      ],
    },
    {
      id: 6,
      title: "Advanced Artificial Intelligence",
      description: "Advanced AI technologies that learn and improve over time",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>`,
      benefits: [
        "Continuous machine learning from interactions",
        "Sentiment and tone analysis",
        "Context understanding and prediction capability",
        "Customized responses per customer",
        "Continuous improvement of responses",
      ],
    },
  ],
  ar: [
    {
      id: 1,
      title: "توفير الوقت والجهد",
      description:
        "وفر ساعات عملك الثمينة واتركنا نتولى المهام الروتينية بكفاءة عالية",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>`,
      benefits: [
        "تشغيل تلقائي 24/7 دون تدخل بشري",
        "إنجاز المهام في ثوانٍ معدودة",
        "لا حاجة للتدريب أو فترات راحة",
        "تركيز أكبر على المهام الاستراتيجية",
        "تقليل وقت الاستجابة للعملاء",
      ],
    },
    {
      id: 2,
      title: "تخفيض التكاليف",
      description: "وفر حتى 70% من تكاليف التوظيف التقليدي مع كفاءة أعلى",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
      benefits: [
        "لا رواتب شهرية أو مزايا إضافية",
        "لا تكاليف مساحات مكتبية",
        "لا تكاليف تدريب أو تطوير",
        "عائد استثمار سريع خلال أسابيع",
        "تكلفة ثابتة ومتوقعة",
      ],
    },
    {
      id: 3,
      title: "دعم 24/7 بعدة لغات",
      description: "خدمة عملاءك على مدار الساعة بأكثر من 32 لغة مختلفة",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
      benefits: [
        "تغطية جميع المناطق الزمنية",
        "دعم متعدد اللغات فوري",
        "لا أيام إجازات أو أعطال مرضية",
        "استجابة فورية للاستفسارات",
        "خدمة متسقة في جميع الأوقات",
      ],
    },
    {
      id: 4,
      title: "أداء فائق وسريع",
      description: "سرعة معالجة تفوق البشر بمئات المرات مع دقة 99.9%",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>`,
      benefits: [
        "معالجة آلاف الطلبات في الثانية",
        "دقة عالية بدون أخطاء بشرية",
        "تحليل البيانات الفوري",
        "تحديثات مستمرة للأداء",
        "مقاييس أداء قابلة للتتبع",
      ],
    },
    {
      id: 5,
      title: "سهولة التكامل",
      description: "تكامل سلس مع جميع أنظمتك الحالية دون تعقيدات تقنية",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
      benefits: [
        "تكامل مع أنظمة CRM المختلفة",
        "ربط مع قواعد البيانات الموجودة",
        "API مرنة وسهلة الاستخدام",
        "إعداد سريع خلال ساعات",
        "دعم فني متخصص",
      ],
    },
    {
      id: 6,
      title: "ذكاء اصطناعي متقدم",
      description: "تقنيات ذكاء اصطناعي متطورة تتعلم وتتحسن مع الوقت",
      icon: `<svg viewBox="0 0 24 24"fill="none" stroke="currentColor" stroke-width="2"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>`,
      benefits: [
        "التعلم الآلي المستمر من التفاعلات",
        "تحليل المشاعر والنبرة",
        "فهم السياق والقدرة على التنبؤ",
        "تخصيص الردود حسب العميل",
        "تحسين مستمر للاستجابات",
      ],
    },
  ],
};

// ===== COMPARISON DATA =====
const comparisonData = {
  en: [
    {
      type: "traditional",
      title: "Traditional Solutions",
      items: [
        { text: "Limited working hours", status: "negative" },
        { text: "High costs", status: "negative" },
        { text: "Human errors", status: "negative" },
        { text: "Break times and holidays", status: "negative" },
        { text: "Single language only", status: "partial" },
        { text: "Training required", status: "negative" },
        { text: "Slow response", status: "negative" },
      ],
    },
    {
      type: "human",
      title: "Human Employees",
      items: [
        { text: "8 hours daily", status: "partial" },
        { text: "Salaries and benefits", status: "negative" },
        { text: "Variable accuracy", status: "partial" },
        { text: "Sick leave", status: "negative" },
        { text: "Limited languages", status: "partial" },
        { text: "Long training time", status: "negative" },
        { text: "Fluctuating performance", status: "partial" },
      ],
    },
    {
      type: "ai",
      title: "MyCalls AI",
      items: [
        { text: "24/7 non-stop", status: "excellent" },
        { text: "70% cost savings", status: "excellent" },
        { text: "99.9% accuracy", status: "excellent" },
        { text: "Never takes breaks", status: "excellent" },
        { text: "32+ languages", status: "excellent" },
        { text: "Ready instantly", status: "excellent" },
        { text: "Consistent performance", status: "excellent" },
      ],
    },
  ],
  ar: [
    {
      type: "traditional",
      title: "الحلول التقليدية",
      items: [
        { text: "ساعات عمل محدودة", status: "negative" },
        { text: "تكاليف عالية", status: "negative" },
        { text: "أخطاء بشرية", status: "negative" },
        { text: "فترات راحة وإجازات", status: "negative" },
        { text: "لغة واحدة فقط", status: "partial" },
        { text: "تدريب مطلوب", status: "negative" },
        { text: "استجابة بطيئة", status: "negative" },
      ],
    },
    {
      type: "human",
      title: "موظفون بشريون",
      items: [
        { text: "8 ساعات يومياً", status: "partial" },
        { text: "رواتب ومزايا", status: "negative" },
        { text: "دقة متغيرة", status: "partial" },
        { text: "إجازات مرضية", status: "negative" },
        { text: "لغات محدودة", status: "partial" },
        { text: "وقت طويل للتدريب", status: "negative" },
        { text: "أداء متقلب", status: "partial" },
      ],
    },
    {
      type: "ai",
      title: "MyCalls الذكي",
      items: [
        { text: "24/7 بدون توقف", status: "excellent" },
        { text: "توفير 70% من التكاليف", status: "excellent" },
        { text: "دقة 99.9%", status: "excellent" },
        { text: "لا إجازات أبداً", status: "excellent" },
        { text: "+32 لغة", status: "excellent" },
        { text: "جاهز فوراً", status: "excellent" },
        { text: "أداء ثابت ومتسق", status: "excellent" },
      ],
    },
  ],
};

// ===== ROI DATA =====
const roiData = {
  en: [
    { number: "70%", label: "Cost Savings" },
    { number: "24/7", label: "Working Hours" },
    { number: "99.9%", label: "Accuracy Rate" },
    { number: "32+", label: "Supported Languages" },
  ],
  ar: [
    { number: "70%", label: "توفير في التكاليف" },
    { number: "24/7", label: "ساعات العمل" },
    { number: "99.9%", label: "نسبة الدقة" },
    { number: "32+", label: "لغة مدعومة" },
  ],
};

// ===== ADDITIONAL FEATURES DATA =====
const additionalFeaturesData = {
  en: [
    {
      title: "Advanced Security and Privacy",
      description:
        "Complete protection for customer data with bank-grade encryption and full compliance with global security standards",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><circle cx="12" cy="16" r="1"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    },
    {
      title: "Comprehensive Customization",
      description:
        "Set up virtual employee personality and interaction style to perfectly match your company's culture and approach",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    },
    {
      title: "Automatic Scaling",
      description:
        "Handle thousands of simultaneous conversations without any impact on service quality or response speed",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/><polyline points="16,7 22,7 22,13"/></svg>`,
    },
    {
      title: "Contextual Intelligence",
      description:
        "Deep understanding of conversation context and customer history to provide personalized and consistent service in every interaction",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    },
  ],
  ar: [
    {
      title: "أمان وخصوصية متقدمة",
      description:
        "حماية كاملة لبيانات العملاء مع تشفير من الدرجة المصرفية وامتثال كامل لمعايير الأمان العالمية",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><circle cx="12" cy="16" r="1"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    },
    {
      title: "تخصيص شامل",
      description:
        "إعداد شخصية الموظف الافتراضي وطريقة تفاعله ليتناسب مع ثقافة وأسلوب شركتك بشكل مثالي",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    },
    {
      title: "توسع تلقائي",
      description:
        "قدرة على التعامل مع آلاف المحادثات المتزامنة دون أي تأثير على جودة الخدمة أو سرعة الاستجابة",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/><polyline points="16,7 22,7 22,13"/></svg>`,
    },
    {
      title: "ذكاء سياقي",
      description:
        "فهم عميق لسياق المحادثة وتاريخ العميل لتقديم خدمة شخصية ومتسقة في كل تفاعل",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    },
  ],
};

// ===== SUCCESS STORIES DATA =====
const successStoriesData = {
  en: [
    {
      metric: "85%",
      label: "Customer Satisfaction Increase",
      description:
        "On average, companies saw a notable increase in customer satisfaction within the first two months",
    },
    {
      metric: "60%",
      label: "Response Time Reduction",
      description:
        "Significant decrease in customer wait times with instant 24/7 response",
    },
    {
      metric: "40%",
      label: "Sales Increase",
      description:
        "Clear improvement in conversion rates and sales through professional follow-up with potential customers",
    },
    {
      metric: "24/7",
      label: "Continuous Availability",
      description:
        "Customer service that never stops, ensuring no important business opportunity is lost",
    },
    {
      metric: "95%",
      label: "Response Accuracy",
      description:
        "High accuracy rate in answers with ability to handle complex inquiries",
    },
    {
      metric: "3x",
      label: "Productivity Increase",
      description:
        "Notable improvement in team productivity by eliminating routine tasks",
    },
    {
      metric: "50%",
      label: "Operational Efficiency Improvement",
      description:
        "Notable improvement in overall operational efficiency through process automation",
    },
    {
      metric: "90%",
      label: "Time Savings",
      description:
        "Significant time savings in customer service allocation with improved service quality",
    },
  ],
  ar: [
    {
      metric: "85%",
      label: "زيادة رضا العملاء",
      description:
        "في المتوسط، شهدت الشركات زيادة ملحوظة في رضا العملاء خلال الشهرين الأولين",
    },
    {
      metric: "60%",
      label: "تقليل وقت الاستجابة",
      description:
        "انخفاض كبير في أوقات انتظار العملاء مع استجابة فورية على مدار الساعة",
    },
    {
      metric: "40%",
      label: "زيادة المبيعات",
      description:
        "تحسن واضح في معدلات التحويل والمبيعات من خلال متابعة احترافية للعملاء المحتملين",
    },
    {
      metric: "24/7",
      label: "توفر مستمر",
      description:
        "خدمة عملاء لا تتوقف أبداً، مما يضمن عدم فقدان أي فرصة تجارية مهمة",
    },
    {
      metric: "95%",
      label: "دقة في الردود",
      description:
        "معدل دقة عالي في الإجابات مع قدرة على التعامل مع الاستفسارات المعقدة",
    },
    {
      metric: "3x",
      label: "زيادة الإنتاجية",
      description:
        "تحسن ملحوظ في إنتاجية الفريق من خلال التخلص من المهام الروتينية",
    },
    {
      metric: "50%",
      label: "تحسن الكفاءة التشغيلية",
      description:
        "تحسن ملحوظ في الكفاءة التشغيلية العامة من خلال أتمتة العمليات الروتينية",
    },
    {
      metric: "90%",
      label: "توفير في الوقت",
      description:
        "توفير كبير في الوقت المخصص لخدمة العملاء مع تحسن في جودة الخدمة",
    },
  ],
};

// ===== UTILITY FUNCTIONS =====

// Language Management
function switchLanguage(lang) {
  currentLanguage = lang;
  const htmlRoot = document.getElementById("htmlRoot");

  // Update HTML attributes
  htmlRoot.setAttribute("lang", lang);
  htmlRoot.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  // Update current language display
  document.getElementById("currentLang").textContent =
    lang === "ar" ? "EN" : "AR";

  // Update page title
  if (lang === "ar") {
    document.getElementById("pageTitle").textContent =
      "MyCalls - المزايا والفوائد";
  } else {
    document.getElementById("pageTitle").textContent =
      "MyCalls - Features and Benefits";
  }

  // Update all translatable elements
  updateAllTranslations();

  // Regenerate dynamic content
  generateFeaturesGrid();
  generateComparisonGrid();
  generateROIStats();
  generateFeatureHighlight();
  generateSuccessGrid();

  // Store preference
  localStorage.setItem("mycalls_language", lang);
}

function updateAllTranslations() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  const elements = document.querySelectorAll("[data-en], [data-ar]");
  elements.forEach((element) => {
    const key = currentLanguage === "en" ? "data-en" : "data-ar";
    const translation = element.getAttribute(key);
    if (translation) {
      element.textContent = translation;
    }
  });

  // Update placeholders
  const inputs = document.querySelectorAll(
    "input[data-en-placeholder], input[data-ar-placeholder]"
  );
  inputs.forEach((input) => {
    const key =
      currentLanguage === "en" ? "data-en-placeholder" : "data-ar-placeholder";
    const placeholder = input.getAttribute(key);
    if (placeholder) {
      input.setAttribute("placeholder", placeholder);
    }
  });
}

// Notification System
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
    transform: translateX(${currentLanguage === "ar" ? "-400px" : "400px"});
    transition: transform 0.3s ease;
    max-width: 300px;
    font-size: 14px;
    line-height: 1.4;
    direction: ${currentLanguage === "ar" ? "rtl" : "ltr"};
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  setTimeout(() => {
    notification.style.transform = `translateX(${
      currentLanguage === "ar" ? "-400px" : "400px"
    })`;
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 4000);
}

// ===== CONTENT GENERATION FUNCTIONS =====

function generateFeaturesGrid() {
  const featuresGrid = document.getElementById("featuresGrid");
  const features = featuresData[currentLanguage];

  featuresGrid.innerHTML = features
    .map(
      (feature) => `
    <div class="feature-card" data-feature-id="${feature.id}">
      <div class="feature-icon">
        ${feature.icon}
      </div>
      <div>
        <h3 class="feature-title">${feature.title}</h3>
        <p class="feature-description">${feature.description}</p>
        <ul class="feature-benefits">
          ${feature.benefits.map((benefit) => `<li>${benefit}</li>`).join("")}
        </ul>
      </div>
    </div>
  `
    )
    .join("");
}

function generateComparisonGrid() {
  const comparisonGrid = document.getElementById("comparisonGrid");
  const comparison = comparisonData[currentLanguage];

  comparisonGrid.innerHTML = comparison
    .map(
      (column) => `
    <div class="comparison-column ${column.type}">
      <h3 class="column-title">${column.title}</h3>
      ${column.items
        .map(
          (item) => `
        <div class="comparison-item status-${item.status}">
          ${item.text}
        </div>
      `
        )
        .join("")}
    </div>
  `
    )
    .join("");
}

function generateROIStats() {
  const roiStats = document.getElementById("roiStats");
  const stats = roiData[currentLanguage];

  roiStats.innerHTML = stats
    .map(
      (stat) => `
    <div class="roi-stat">
      <span class="roi-number">${stat.number}</span>
      <span class="roi-label">${stat.label}</span>
    </div>
  `
    )
    .join("");
}

function generateFeatureHighlight() {
  const featureHighlight = document.getElementById("featureHighlight");
  const features = additionalFeaturesData[currentLanguage];

  featureHighlight.innerHTML = features
    .map(
      (feature) => `
    <div class="highlight-card">
      <div class="highlight-icon">
        ${feature.icon}
      </div>
      <h3 class="highlight-title">${feature.title}</h3>
      <p class="highlight-description">${feature.description}</p>
    </div>
  `
    )
    .join("");
}

function generateSuccessGrid() {
  const successGrid = document.getElementById("successGrid");
  const stories = successStoriesData[currentLanguage];

  successGrid.innerHTML = stories
    .map(
      (story) => `
    <div class="success-card">
      <span class="success-metric">${story.metric}</span>
      <div class="success-label">${story.label}</div>
      <p class="success-description">${story.description}</p>
    </div>
  `
    )
    .join("");
}

// ===== MODAL MANAGEMENT =====
function openModal(serviceName) {
  const modal = document.getElementById("serviceModal");
  const serviceInfo = document.getElementById("serviceInfo");

  let serviceTitle = "";
  let serviceDescription = "";

  if (
    serviceName.includes(translations[currentLanguage].tryFreeNow) ||
    serviceName === translations.en.tryFreeNow
  ) {
    serviceTitle =
      currentLanguage === "ar" ? "🎯 تجربة مجانية" : "🎯 Free Trial";
    serviceDescription =
      currentLanguage === "ar"
        ? "اختبر قوة الذكاء الاصطناعي مع فريقنا بدون أي التزام مالي"
        : "Test the power of artificial intelligence with our team without any financial commitment";
  } else if (
    serviceName.includes(translations[currentLanguage].getFreeConsultation) ||
    serviceName === translations.en.getFreeConsultation
  ) {
    serviceTitle =
      currentLanguage === "ar" ? "💬 استشارة مجانية" : "💬 Free Consultation";
    serviceDescription =
      currentLanguage === "ar"
        ? "جلسة استشارية شخصية لتحديد احتياجاتك وأفضل الحلول"
        : "Personal consultation session to identify your needs and best solutions";
  }

  serviceInfo.innerHTML = `
    <h3 style="color: var(--primary-dark); margin-bottom: 10px;">${serviceTitle}</h3>
    <p style="color: var(--text-medium);">${serviceDescription}</p>
  `;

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

// ===== FORM HANDLING =====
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
    formData.append("page_source", "Features Page");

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

      event.target.reset();
      showNotification(translations[currentLanguage].requestSent, "success");
    } else {
      const data = await response.json();
      showNotification(translations[currentLanguage].sendError, "error");
      console.error("Formspree error:", data);
    }
  } catch (error) {
    console.error("Form submission error:", error);
    showNotification(translations[currentLanguage].connectionError, "error");
  }

  btnText.style.display = "inline";
  spinner.style.display = "none";
  submitBtn.disabled = false;
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  const mobileNav = document.getElementById("mobileNav");
  const toggle = document.getElementById("mobileMenuToggle");

  mobileNav.classList.toggle("active");
  toggle.classList.toggle("active");

  if (mobileNav.classList.contains("active")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
function initializeAnimations() {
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

  // Observe cards for animations
  setTimeout(() => {
    const featureCards = document.querySelectorAll(".feature-card");
    featureCards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(50px)";
      card.style.transition = "all 0.6s ease-out";
      observer.observe(card);
    });

    const comparisonColumns = document.querySelectorAll(".comparison-column");
    comparisonColumns.forEach((column, index) => {
      column.style.opacity = "0";
      column.style.transform = "translateY(30px)";
      column.style.transition = "all 0.6s ease-out";
      observer.observe(column);
    });

    const roiStats = document.querySelectorAll(".roi-stat");
    roiStats.forEach((stat, index) => {
      stat.style.opacity = "0";
      stat.style.transform = "translateY(30px)";
      stat.style.transition = "all 0.6s ease-out";
      observer.observe(stat);
    });

    const highlightCards = document.querySelectorAll(".highlight-card");
    highlightCards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      card.style.transition = "all 0.6s ease-out";
      observer.observe(card);
    });

    const successCards = document.querySelectorAll(".success-card");
    successCards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      card.style.transition = "all 0.6s ease-out";
      observer.observe(card);
    });
  }, 100);
}

// ===== ANALYTICS AND TRACKING =====
function trackUserInteraction(action, details = {}) {
  const event = {
    action: action,
    timestamp: new Date().toISOString(),
    language: currentLanguage,
    page: "features",
    userAgent: navigator.userAgent,
    url: window.location.href,
    ...details,
  };

  console.log("User Interaction:", event);
}

function trackPageView() {
  trackUserInteraction("page_view", {
    page_title: document.title,
    page_location: window.location.href,
  });
}

// ===== FORM VALIDATION ENHANCEMENTS =====
function enhanceFormValidation() {
  const form = document.getElementById("serviceForm");
  if (!form) return;

  const inputs = form.querySelectorAll("input[required]");

  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener(
      "input",
      debounce(() => validateField(input), 300)
    );
  });
}

function validateField(input) {
  const value = input.value.trim();
  const type = input.type;
  const name = input.name;

  // Remove existing error states
  input.classList.remove("error", "valid");

  let isValid = true;
  let errorMessage = "";

  // Required field check
  if (input.hasAttribute("required") && !value) {
    isValid = false;
    errorMessage =
      currentLanguage === "ar" ? "هذا الحقل مطلوب" : "This field is required";
  }

  // Email validation
  else if (type === "email" && value && !isValidEmail(value)) {
    isValid = false;
    errorMessage =
      currentLanguage === "ar"
        ? "البريد الإلكتروني غير صحيح"
        : "Invalid email address";
  }

  // Phone validation
  else if (name === "phone" && value) {
    const phoneRegex = /^\+\d{10,15}$/;
    if (!phoneRegex.test(value)) {
      isValid = false;
      errorMessage =
        currentLanguage === "ar"
          ? "رقم الهاتف غير صحيح"
          : "Invalid phone number";
    }
  }

  // Apply validation state
  input.classList.add(isValid ? "valid" : "error");

  // Show/hide error message
  let errorDiv = input.parentNode.querySelector(".field-error");
  if (!isValid) {
    if (!errorDiv) {
      errorDiv = document.createElement("div");
      errorDiv.className = "field-error";
      errorDiv.style.cssText = `
        color: #f44336;
        font-size: 12px;
        margin-top: 4px;
        display: block;
      `;
      input.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = errorMessage;
  } else if (errorDiv) {
    errorDiv.remove();
  }

  return isValid;
}

// ===== UTILITY FUNCTIONS =====

// Phone number formatting
function formatPhoneNumber(value, language) {
  let cleaned = value.replace(/\D/g, "");

  if (language === "ar") {
    if (cleaned.startsWith("966")) {
      return "+" + cleaned;
    } else if (cleaned.startsWith("0")) {
      return "+966" + cleaned.substring(1);
    } else if (!cleaned.startsWith("966")) {
      return "+966" + cleaned;
    }
  } else {
    if (cleaned.startsWith("1")) {
      return "+" + cleaned;
    } else if (!cleaned.startsWith("1")) {
      return "+1" + cleaned;
    }
  }
  return value;
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Debounce function for performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Check if element is in viewport
function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// ===== OFFLINE SUPPORT =====
function checkOnlineStatus() {
  const updateOnlineStatus = () => {
    if (!navigator.onLine) {
      showNotification(
        currentLanguage === "ar"
          ? "تم فقدان الاتصال بالإنترنت. بعض الميزات قد لا تعمل."
          : "Internet connection lost. Some features may not work.",
        "warning"
      );
    } else {
      if (document.body.classList.contains("offline")) {
        showNotification(
          currentLanguage === "ar"
            ? "تم استعادة الاتصال بالإنترنت."
            : "Internet connection restored.",
          "success"
        );
      }
    }

    document.body.classList.toggle("offline", !navigator.onLine);
  };

  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  updateOnlineStatus();
}

// ===== SEO AND META MANAGEMENT =====
function updateMetaTags() {
  const descriptions = {
    en: "Discover MyCalls AI features and benefits - 24/7 virtual employees, cost savings up to 70%, multilingual support, and advanced AI technology for your business.",
    ar: "اكتشف مزايا وفوائد MyCalls AI - موظفون افتراضيون 24/7، توفير تكاليف حتى 70%، دعم متعدد اللغات، وتقنية ذكاء اصطناعي متقدمة لأعمالك.",
  };

  const keywords = {
    en: "AI features, virtual employees, cost savings, multilingual support, business automation, customer service AI, 24/7 support",
    ar: "مزايا الذكاء الاصطناعي، موظفون افتراضيون، توفير التكاليف، دعم متعدد اللغات، أتمتة الأعمال، خدمة عملاء ذكية",
  };

  let metaDescription = document.querySelector('meta[name="description"]');
  if (!metaDescription) {
    metaDescription = document.createElement("meta");
    metaDescription.setAttribute("name", "description");
    document.head.appendChild(metaDescription);
  }
  metaDescription.setAttribute("content", descriptions[currentLanguage]);

  let metaKeywords = document.querySelector('meta[name="keywords"]');
  if (!metaKeywords) {
    metaKeywords = document.createElement("meta");
    metaKeywords.setAttribute("name", "keywords");
    document.head.appendChild(metaKeywords);
  }
  metaKeywords.setAttribute("content", keywords[currentLanguage]);

  document.documentElement.setAttribute("lang", currentLanguage);
  document.documentElement.setAttribute(
    "dir",
    currentLanguage === "ar" ? "rtl" : "ltr"
  );
}

// ===== ENHANCED MOBILE EXPERIENCE =====
function detectMobileGestures() {
  let startY = 0;
  let currentY = 0;
  let isScrolling = false;

  document.addEventListener(
    "touchstart",
    (e) => {
      startY = e.touches[0].clientY;
      isScrolling = false;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchmove",
    (e) => {
      if (!isScrolling) {
        currentY = e.touches[0].clientY;
        const diffY = startY - currentY;

        if (Math.abs(diffY) > 5) {
          isScrolling = true;
        }
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    () => {
      if (isScrolling) {
        // Handle scroll end if needed
      }
    },
    { passive: true }
  );
}

function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

function optimizeMobileViewport() {
  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport && isMobileDevice()) {
    viewport.setAttribute(
      "content",
      "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
    );
  }
}

// ===== PERFORMANCE MONITORING =====
function monitorPerformance() {
  if ("performance" in window && "getEntriesByType" in performance) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const paint = performance.getEntriesByType("paint");

        console.group("📊 Features Page Performance Metrics");
        console.log(
          "🚀 Page Load Time:",
          Math.round(navigation.loadEventEnd - navigation.fetchStart) + "ms"
        );
        console.log(
          "🎨 First Paint:",
          paint.find((p) => p.name === "first-paint")?.startTime.toFixed(2) +
            "ms"
        );
        console.log(
          "🖼️ First Contentful Paint:",
          paint
            .find((p) => p.name === "first-contentful-paint")
            ?.startTime.toFixed(2) + "ms"
        );
        console.log(
          "📦 DOM Content Loaded:",
          Math.round(
            navigation.domContentLoadedEventEnd - navigation.fetchStart
          ) + "ms"
        );
        console.groupEnd();
      }, 1000);
    });
  }
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
function enhanceModalAccessibility() {
  const modal = document.getElementById("serviceModal");
  if (modal) {
    modal.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        trapFocus(e, modal);
      }
    });
  }
}

function trapFocus(event, modal) {
  const focusableElements = modal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

function announceToScreenReader(message) {
  const announcement = document.createElement("div");
  announcement.setAttribute("aria-live", "polite");
  announcement.setAttribute("aria-atomic", "true");
  announcement.className = "sr-only";
  announcement.textContent = message;

  document.body.appendChild(announcement);

  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
}

// ===== INITIALIZATION SEQUENCE =====
function initializeAdvancedFeatures() {
  trackPageView();
  checkOnlineStatus();
  enhanceFormValidation();

  if (isMobileDevice()) {
    detectMobileGestures();
    optimizeMobileViewport();
  }

  updateMetaTags();
  initializeAnimations();

  console.log("🚀 MyCalls Features page initialized successfully");
}

// ===== EVENT LISTENERS =====
document.addEventListener("DOMContentLoaded", function () {
  // Set initial language from localStorage or default to English
  switchLanguage(currentLanguage);

  // Generate initial content
  generateFeaturesGrid();
  generateComparisonGrid();
  generateROIStats();
  generateFeatureHighlight();
  generateSuccessGrid();

  // Language toggle event
  document.getElementById("langToggle").addEventListener("click", () => {
    const newLang = currentLanguage === "en" ? "ar" : "en";
    switchLanguage(newLang);
    trackUserInteraction("language_change", {
      from: currentLanguage,
      to: newLang,
    });
  });

  // Mobile menu toggle
  document.getElementById("mobileMenuToggle").addEventListener("click", () => {
    toggleMobileMenu();
    trackUserInteraction("mobile_menu_toggle");
  });

  // Modal triggers
  document.getElementById("freeTrial").addEventListener("click", () => {
    openModal(translations[currentLanguage].tryFreeNow);
    trackUserInteraction("cta_click", {
      type: "free_trial",
      location: "header",
    });
  });
  document.getElementById("freeTrialMobile").addEventListener("click", () => {
    openModal(translations[currentLanguage].tryFreeNow);
    trackUserInteraction("cta_click", {
      type: "free_trial",
      location: "mobile_menu",
    });
  });
  document.getElementById("startFreeTrial").addEventListener("click", () => {
    openModal(translations[currentLanguage].startFreeTrial);
    trackUserInteraction("cta_click", {
      type: "free_trial",
      location: "cta_section",
    });
  });
  document
    .getElementById("getFreeConsultation")
    .addEventListener("click", () => {
      openModal(translations[currentLanguage].getFreeConsultation);
      trackUserInteraction("cta_click", {
        type: "consultation",
        location: "cta_section",
      });
    });

  // Modal close events
  document.getElementById("serviceModal").addEventListener("click", closeModal);

  // Modal close button
  document.querySelector(".modal-close").addEventListener("click", (e) => {
    e.stopPropagation();
    closeModal();
  });

  // Form submission
  document.getElementById("serviceForm").addEventListener("submit", submitForm);

  // Mobile navigation close on item click
  document.querySelectorAll(".mobile-nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      const mobileNav = document.getElementById("mobileNav");
      const toggle = document.getElementById("mobileMenuToggle");

      mobileNav.classList.remove("active");
      toggle.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  });

  // Phone number formatting
  document.addEventListener("input", (e) => {
    if (e.target.name === "phone") {
      let value = e.target.value.replace(/\D/g, "");
      if (currentLanguage === "ar") {
        if (value.startsWith("966")) {
          value = "+" + value;
        } else if (value.startsWith("0")) {
          value = "+966" + value.substring(1);
        } else if (!value.startsWith("+966")) {
          value = "+966" + value;
        }
      } else {
        if (value.startsWith("1")) {
          value = "+" + value;
        } else if (!value.startsWith("+1")) {
          value = "+1" + value;
        }
      }
      e.target.value = value;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();

      const mobileNav = document.getElementById("mobileNav");
      const toggle = document.getElementById("mobileMenuToggle");
      if (mobileNav.classList.contains("active")) {
        mobileNav.classList.remove("active");
        toggle.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    }
  });

  // Smooth scrolling for anchor links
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

  // Header scroll effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 100) {
      header.style.background = "rgba(255, 255, 255, 0.98)";
      header.style.boxShadow = "0 4px 30px rgba(0, 25, 94, 0.15)";
    } else {
      header.style.background = "rgba(255, 255, 255, 0.95)";
      header.style.boxShadow = "0 2px 20px rgba(0, 25, 94, 0.1)";
    }
  });

  // Touch/swipe gestures for mobile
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
          if (
            document.getElementById("serviceModal").classList.contains("active")
          ) {
            closeModal();
          }
        }
      }
    }
  });

  // Parallax effect for floating shapes
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll(".floating-shape");

    shapes.forEach((shape, index) => {
      const speed = 0.3 + index * 0.1;
      shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });

  // Window resize handler
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      const mobileNav = document.getElementById("mobileNav");
      const toggle = document.getElementById("mobileMenuToggle");

      mobileNav.classList.remove("active");
      toggle.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });

  // Performance logging
  monitorPerformance();

  // Add loaded class to body
  document.body.classList.add("loaded");

  // Initialize accessibility enhancements
  enhanceModalAccessibility();

  // Add advanced features
  setTimeout(initializeAdvancedFeatures, 100);
});

// Error handling for uncaught errors
window.addEventListener("error", (event) => {
  console.error("Global error caught:", event.error);
});

// Handle unhandled promise rejections
window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled promise rejection:", event.reason);
});

// ===== GLOBAL FUNCTIONS FOR INLINE CALLS =====
window.toggleMobileMenu = toggleMobileMenu;
window.openModal = openModal;
window.closeModal = closeModal;
window.submitForm = submitForm;
window.switchLanguage = switchLanguage;

// ===== VERSION INFO =====
const MYCALLS_FEATURES_VERSION = "1.0.0";
const BUILD_DATE = "2025-01-27";

console.log(`
🚀 MyCalls Features Page
📋 Version: ${MYCALLS_FEATURES_VERSION}
📅 Build Date: ${BUILD_DATE}
🌐 Language Support: Arabic / English
📱 Responsive: Desktop, Tablet, Mobile
✨ Features: Multi-language, Dynamic Content, Form Handling, Animations
`);

// Export version info for debugging
window.MyCallsFeatures = {
  version: MYCALLS_FEATURES_VERSION,
  buildDate: BUILD_DATE,
  currentLanguage: () => currentLanguage,
  debug: {
    clearStorage: () => {
      localStorage.removeItem("mycalls_language");
      console.log("Storage cleared");
    },
    regenerateContent: () => {
      generateFeaturesGrid();
      generateComparisonGrid();
      generateROIStats();
      generateFeatureHighlight();
      generateSuccessGrid();
      console.log("Content regenerated");
    },
  },
};

/* End of MyCalls Features JavaScript File */
