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

let cart = [];
let hiredEmployees = [];

// ===== TEAM DATA =====
const teamData = [
  {
    id: "waleed",
    name: { en: "Waleed", ar: "وليد" },
    role: { en: "Human Resources", ar: "موارد بشرية" },
    price: { en: "499 SAR", ar: "499 ر.س" },
    image: "image/waleed-1.PNG",
    description: {
      en: "HR expert managing employee affairs with 95% satisfaction rate",
      ar: "خبير موارد بشرية يدير شؤون الموظفين بنسبة رضا 95%",
    },
    achievements: {
      en: [
        { metric: "95%", text: "Employee satisfaction improvement" },
        { metric: "40%", text: "Recruitment time reduction" },
        { metric: "85%", text: "Performance evaluation accuracy" },
        { metric: "30%", text: "Turnover rate reduction" },
      ],
      ar: [
        { metric: "95%", text: "تحسين رضا الموظفين" },
        { metric: "40%", text: "تقليل وقت التوظيف" },
        { metric: "85%", text: "دقة تقييم الأداء" },
        { metric: "30%", text: "تقليل معدل ترك العمل" },
      ],
    },
    skills: {
      en: [
        "Vacation scheduling and follow-up",
        "Recruitment and evaluation management",
        "Organizational performance improvement",
      ],
      ar: [
        "جدولة ومتابعة الإجازات",
        "إدارة عمليات التوظيف والتقييم",
        "تحسين الأداء التنظيمي",
      ],
    },
    superpowers: {
      en: [
        "Analyzes employee data at super speed",
        "Handles employee inquiries instantly",
      ],
      ar: [
        "تحليل بيانات الموظفين بسرعة فائقة",
        "التعامل مع استفسارات الموظفين فورياً",
      ],
    },
  },
  {
    id: "fahad",
    name: { en: "Fahad", ar: "فهد" },
    role: { en: "Debt Collector", ar: "محصل ديون" },
    price: { en: "599 SAR", ar: "599 ر.س" },
    image: "image/fahad-1.PNG",
    description: {
      en: "Debt collection specialist with 98% collection success rate",
      ar: "متخصص تحصيل ديون بنسبة نجاح 98% في التحصيل",
    },
    achievements: {
      en: [
        { metric: "98%", text: "On-time debt collection" },
        { metric: "45%", text: "Overdue payment reduction" },
        { metric: "12 days", text: "Payment period reduction from 20 days" },
        { metric: "99%", text: "Billing accuracy improvement" },
        { metric: "100%", text: "Invoice tracking without delay" },
      ],
      ar: [
        { metric: "98%", text: "تحصيل المستحقات في وقتها" },
        { metric: "45%", text: "خفض المتأخرات" },
        { metric: "12 يوم", text: "تقليص فترة السداد من 20 يوم" },
        { metric: "99%", text: "رفع دقة الفوترة" },
        { metric: "100%", text: "متابعة الفواتير دون تأخير" },
      ],
    },
    skills: {
      en: [
        "Contacting customers for payment collection",
        "Sending instant invoice reminders",
        "Providing friendly debt settlement solutions",
      ],
      ar: [
        "الاتصال بالعملاء لتحصيل المدفوعات",
        "إرسال تذكيرات فورية للفواتير",
        "تقديم حلول ودية لتسوية الديون",
      ],
    },
    superpowers: {
      en: [
        "Manages thousands of accounts in short time",
        "Tracks payments with 100% accuracy",
      ],
      ar: ["إدارة آلاف الحسابات في وقت قصير", "تتبع المدفوعات بدقة بدون خطأ"],
    },
  },
  {
    id: "abdullah",
    name: { en: "Abdullah", ar: "عبدالله" },
    role: { en: "Sales", ar: "مبيعات" },
    price: { en: "699 SAR", ar: "699 ر.س" },
    image: "image/abdullah-1.PNG",
    description: {
      en: "Sales expert with 150% monthly sales increase",
      ar: "خبير مبيعات بزيادة 150% في المبيعات الشهرية",
    },
    achievements: {
      en: [
        { metric: "150%", text: "Monthly sales increase" },
        { metric: "75%", text: "Deal closure rate improvement" },
        { metric: "60%", text: "New customer acquisition" },
        { metric: "90%", text: "Customer service satisfaction" },
        { metric: "200%", text: "Lead follow-up improvement" },
      ],
      ar: [
        { metric: "150%", text: "زيادة المبيعات الشهرية" },
        { metric: "75%", text: "تحسين معدل إتمام الصفقات" },
        { metric: "60%", text: "زيادة العملاء الجدد" },
        { metric: "90%", text: "رضا العملاء عن الخدمة" },
        { metric: "200%", text: "تحسين المتابعة مع العملاء المحتملين" },
      ],
    },
    skills: {
      en: [
        "Contacting potential customers",
        "Following up and closing sales deals",
        "Providing customized offers to customers",
      ],
      ar: [
        "التواصل مع العملاء المحتملين",
        "متابعة صفقات البيع وإتمامها",
        "تقديم عروض مخصصة للعملاء",
      ],
    },
    superpowers: {
      en: [
        "Analyzes customer behavior and suggests best sales methods",
        "Closes multiple deals without losing details",
      ],
      ar: [
        "تحليل سلوك العملاء واقتراح أفضل طرق البيع",
        "إتمام صفقات متعددة دون فقدان التفاصيل",
      ],
    },
  },
  {
    id: "jaser",
    name: { en: "Jaser", ar: "جاسر" },
    role: { en: "Technical Support", ar: "دعم فني" },
    price: { en: "499 SAR", ar: "499 ر.س" },
    image: "image/jaser-1.PNG",
    description: {
      en: "Technical support specialist with 99.5% first-time problem resolution",
      ar: "متخصص دعم فني بنسبة حل المشكلات 99.5% من أول مرة",
    },
    achievements: {
      en: [
        { metric: "99.5%", text: "First-time problem resolution rate" },
        { metric: "2 min", text: "Average response time" },
        { metric: "95%", text: "Customer satisfaction with technical support" },
        { metric: "80%", text: "Recurring support ticket reduction" },
        { metric: "24/7", text: "Service availability without interruption" },
      ],
      ar: [
        { metric: "99.5%", text: "نسبة حل المشكلات من أول مرة" },
        { metric: "2 دقيقة", text: "متوسط وقت الاستجابة" },
        { metric: "95%", text: "رضا العملاء عن الدعم الفني" },
        { metric: "80%", text: "تقليل تذاكر الدعم المتكررة" },
        { metric: "24/7", text: "توفر الخدمة دون انقطاع" },
      ],
    },
    skills: {
      en: [
        "Responding to technical support inquiries",
        "Diagnosing problems and solving them instantly",
        "Guiding users through correct procedures",
      ],
      ar: [
        "الرد على استفسارات الدعم الفني",
        "تشخيص الأعطال وحل المشكلات فوراً",
        "توجيه المستخدمين للخطوات الصحيحة",
      ],
    },
    superpowers: {
      en: [
        "Processes hundreds of simultaneous requests without delay",
        "Provides accurate solutions to complex technical problems",
      ],
      ar: [
        "معالجة مئات الطلبات المتزامنة بدون تأخير",
        "تقديم حلول دقيقة لأعقد المشكلات التقنية",
      ],
    },
  },
  {
    id: "noof",
    name: { en: "Noof", ar: "نوف" },
    role: { en: "Customer Service", ar: "خدمة عملاء" },
    price: { en: "599 SAR", ar: "599 ر.س" },
    image: "image/noof-1.PNG",
    description: {
      en: "Customer service specialist with 97% customer satisfaction",
      ar: "متخصصة خدمة عملاء بنسبة رضا 97% من العملاء",
    },
    achievements: {
      en: [
        { metric: "97%", text: "Customer service satisfaction" },
        { metric: "30 sec", text: "Average customer wait time" },
        { metric: "85%", text: "First-call resolution" },
        { metric: "32 lang", text: "Multi-language support" },
        { metric: "200%", text: "Customer loyalty improvement" },
      ],
      ar: [
        { metric: "97%", text: "رضا العملاء عن الخدمة" },
        { metric: "30 ثانية", text: "متوسط وقت انتظار العملاء" },
        { metric: "85%", text: "حل الاستفسارات من أول اتصال" },
        { metric: "32 لغات", text: "دعم متعدد اللغات" },
        { metric: "200%", text: "تحسين ولاء العملاء" },
      ],
    },
    skills: {
      en: [
        "Responding to customer inquiries",
        "Following up and resolving customer complaints quickly",
        "Providing support in multiple languages",
      ],
      ar: [
        "الرد على استفسارات العملاء",
        "متابعة شكاوى العملاء وحلها بسرعة",
        "تقديم الدعم بعدة لغات",
      ],
    },
    superpowers: {
      en: [
        "Instantly recognizes customer needs",
        "Handles dozens of customers simultaneously",
      ],
      ar: [
        "التعرف على احتياجات العملاء بشكل فوري",
        "التعامل مع عشرات العملاء في نفس الوقت",
      ],
    },
  },
  {
    id: "hind",
    name: { en: "Hind", ar: "هند" },
    role: { en: "Performance Evaluation", ar: "تقييم أداء" },
    price: { en: "699 SAR", ar: "699 ر.س" },
    image: "image/hind-1.PNG",
    description: {
      en: "Performance analyst with 40% productivity improvement",
      ar: "محللة أداء بتحسين الإنتاجية بنسبة 40%",
    },
    achievements: {
      en: [
        { metric: "40%", text: "Overall productivity improvement" },
        { metric: "99%", text: "Report and analysis accuracy" },
        { metric: "75%", text: "Resource waste reduction" },
        { metric: "24/7", text: "Continuous performance monitoring" },
        { metric: "50", text: "Different performance indicators" },
      ],
      ar: [
        { metric: "40%", text: "تحسين الإنتاجية العامة" },
        { metric: "99%", text: "دقة التقارير والتحليلات" },
        { metric: "75%", text: "تقليل الهدر في الموارد" },
        { metric: "24/7", text: "مراقبة الأداء المستمرة" },
        { metric: "50", text: "مؤشر أداء مختلف" },
      ],
    },
    skills: {
      en: [
        "Analyzing performance data",
        "Providing accurate reports to management",
        "Suggesting solutions to improve productivity",
      ],
      ar: [
        "تحليل بيانات الأداء",
        "تقديم تقارير دقيقة للإدارة",
        "اقتراح حلول لتحسين الإنتاجية",
      ],
    },
    superpowers: {
      en: [
        "Processes and analyzes millions of data points in minutes",
        "Provides accurate future insights for decision making",
      ],
      ar: [
        "معالجة وتحليل ملايين البيانات في دقائق",
        "تقديم رؤى مستقبلية دقيقة لاتخاذ القرارات",
      ],
    },
  },
  {
    id: "layan",
    name: { en: "Layan", ar: "ليان" },
    role: { en: "Appointment Confirmation", ar: "تأكيد المواعيد" },
    price: { en: "699 SAR", ar: "699 ر.س" },
    image: "image/layan-1.PNG",
    description: {
      en: "Appointment specialist with 98% confirmation accuracy",
      ar: "متخصصة مواعيد بدقة تأكيد 98%",
    },
    achievements: {
      en: [
        { metric: "98%", text: "Appointment confirmation accuracy" },
        { metric: "85%", text: "No-show reduction" },
        { metric: "70%", text: "Scheduling efficiency improvement" },
        { metric: "100%", text: "Timely reminder delivery" },
        { metric: "32 lang", text: "Multi-language communication support" },
      ],
      ar: [
        { metric: "98%", text: "دقة تأكيد المواعيد" },
        { metric: "85%", text: "تقليل عدم الحضور" },
        { metric: "70%", text: "تحسين كفاءة الجدولة" },
        { metric: "100%", text: "إرسال التذكيرات في الوقت المناسب" },
        { metric: "32 لغات", text: "دعم التواصل متعدد اللغات" },
      ],
    },
    skills: {
      en: [
        "Calendar management and meeting scheduling",
        "Sending confirmation reminders",
        "Smoothly rescheduling appointments when necessary",
      ],
      ar: [
        "إدارة التقويم وجدولة الاجتماعات",
        "إرسال تأكيدات تذكيرية",
        "تعديل المواعيد عند الضرورة بسلاسة",
      ],
    },
    superpowers: {
      en: [
        "Manages thousands of appointments simultaneously without error",
        "Communicates with clients in multiple languages",
      ],
      ar: [
        "إدارة آلاف المواعيد في وقت واحد بدون خطأ",
        "التعامل مع العملاء بلغات متعددة",
      ],
    },
  },
  {
    id: "rahma",
    name: { en: "Rahma", ar: "رحمة" },
    role: { en: "Public Relations", ar: "علاقات عامة" },
    price: { en: "699 SAR", ar: "699 ر.س" },
    image: "image/rahma-1.PNG",
    description: {
      en: "PR specialist with 120% company image improvement",
      ar: "متخصصة علاقات عامة بتحسين صورة الشركة 120%",
    },
    achievements: {
      en: [
        { metric: "120%", text: "Company image improvement" },
        { metric: "90%", text: "Positive customer reviews" },
        { metric: "65%", text: "Content engagement increase" },
        { metric: "15", text: "New partnerships monthly" },
        { metric: "80%", text: "Media campaign success" },
      ],
      ar: [
        { metric: "120%", text: "تحسين صورة الشركة" },
        { metric: "90%", text: "تقييمات إيجابية من العملاء" },
        { metric: "65%", text: "زيادة التفاعل مع المحتوى" },
        { metric: "15", text: "شراكة جديدة شهرياً" },
        { metric: "80%", text: "نجاح الحملات الإعلامية" },
      ],
    },
    skills: {
      en: [
        "Communicating with media and customers",
        "Drafting official company messages and press releases",
        "Managing marketing campaigns and public relations",
      ],
      ar: [
        "التواصل مع وسائل الإعلام والعملاء",
        "صياغة رسائل ونشرات الشركة الرسمية",
        "إدارة الحملات التسويقية والعلاقات العامة",
      ],
    },
    superpowers: {
      en: [
        "Handles multiple events and coordinates them perfectly",
        "Maintains company reputation and credibility in all interactions",
      ],
      ar: [
        "التعامل مع أحداث متعددة وتنسيقها بشكل مثالي",
        "الحفاظ على سمعة الشركة ومصداقيتها في جميع التفاعلات",
      ],
    },
  },
];

// ===== LANGUAGE MANAGEMENT =====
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
      "MyCalls - فريقك الافتراضي";
  } else {
    document.getElementById("pageTitle").textContent =
      "MyCalls - Your Virtual Team";
  }

  // Update all translatable elements
  updateAllTranslations();

  // Regenerate team grid with new language
  generateTeamGrid();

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

// ===== TEAM GRID GENERATION =====
function generateTeamGrid() {
  const teamGrid = document.getElementById("teamGrid");
  if (!teamGrid) return;

  teamGrid.innerHTML = "";

  teamData.forEach((member) => {
    const teamCard = createTeamCard(member);
    teamGrid.appendChild(teamCard);
  });

  // Animate team cards
  setTimeout(() => {
    const teamCards = document.querySelectorAll(".team-card");
    teamCards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(50px)";
      card.style.transition = "all 0.6s ease-out";

      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, index * 100);
    });
  }, 100);
}

function createTeamCard(member) {
  const card = document.createElement("div");
  card.className = "team-card";
  card.setAttribute("data-member-id", member.id);

  const achievements = member.achievements[currentLanguage]
    .map(
      (achievement) => `
    <li>
      <span class="achievement-metric">${achievement.metric}</span>
      ${achievement.text}
    </li>
  `
    )
    .join("");

  const skills = member.skills[currentLanguage]
    .map((skill) => `<li>${skill}</li>`)
    .join("");

  const superpowers = member.superpowers[currentLanguage]
    .map((power) => `<li>${power}</li>`)
    .join("");

  card.innerHTML = `
    <div class="team-avatar-container">
      <div class="team-avatar">
        <span class="avatar-bg" style="background-image: url('${
          member.image
        }')"></span>
      </div>
      <div class="price-badge">${member.price[currentLanguage]}</div>
    </div>
    <h3 class="team-name">${member.name[currentLanguage]}</h3>
    <p class="team-role">${member.role[currentLanguage]}</p>

    <!-- Achievements Section -->
    <div class="achievements-section">
      <div class="achievements-title">
        <div style="
              width: 30px;
              height: 30px;
              background: linear-gradient(135deg, #00195e, #004cb7);
              border-radius: 50%;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              margin-left: 8px;
              vertical-align: middle;
            ">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"
            stroke-linejoin="round" style="width: 16px; height: 16px">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        </div>
        ${
          currentLanguage === "ar"
            ? "الإنجازات والنتائج"
            : "Achievements & Results"
        }
      </div>
      <ul class="achievements-list">
        ${achievements}
      </ul>

      <!-- Progress Chart -->
      <div class="chart-container">
        <div style="margin-bottom: 10px; font-weight: 600; color: #00195e">
          ${
            currentLanguage === "ar"
              ? "معدل الأداء الشهري"
              : "Monthly Performance Rate"
          }
        </div>
        <div style="
              display: flex;
              justify-content: space-between;
              font-size: 0.8rem;
              color: #666;
            ">
          <span>${
            currentLanguage === "ar" ? "الأداء العام" : "Overall Performance"
          }</span>
          <span>95%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill success" style="width: 95%"></div>
        </div>
      </div>
    </div>

    <div class="card-content">
      <div class="skills-section">
        <h4 class="section-title">
          <div style="
                width: 30px;
                height: 30px;
                background: linear-gradient(135deg, #00195e, #004cb7);
                border-radius: 50%;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                margin-left: 8px;
                vertical-align: middle;
              ">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" style="width: 16px; height: 16px">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="6" />
              <circle cx="12" cy="12" r="2" />
            </svg>
          </div>
          ${currentLanguage === "ar" ? "المهارات" : "Skills"}
        </h4>
        <ul class="skills-list">
          ${skills}
        </ul>
      </div>
      <div class="superpowers-section">
        <h4 class="section-title">
          <div style="
                width: 30px;
                height: 30px;
                background: linear-gradient(135deg, #00195e, #004cb7);
                border-radius: 50%;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                margin-left: 8px;
                vertical-align: middle;
              ">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" style="width: 16px; height: 16px">
              <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
            </svg>
          </div>
          ${currentLanguage === "ar" ? "القدرات الخارقة" : "Superpowers"}
        </h4>
        <ul class="superpowers-list">
          ${superpowers}
        </ul>
      </div>
    </div>

    <button class="team-hire-btn" onclick="openModal('${
      member.name[currentLanguage]
    } - ${member.role[currentLanguage]}')">
      ${
        currentLanguage === "ar"
          ? `وظف ${member.name[currentLanguage]} الآن`
          : `Hire ${member.name[currentLanguage]} Now`
      }
    </button>
  `;

  return card;
}

// ===== MODAL MANAGEMENT =====
function openModal(serviceName) {
  const modal = document.getElementById("serviceModal");
  const serviceInfo = document.getElementById("serviceInfo");

  let serviceTitle = "";
  let serviceDescription = "";

  if (serviceName.includes("Try Free") || serviceName.includes("جرب مجان")) {
    serviceTitle =
      currentLanguage === "ar" ? "🎯 تجربة مجانية" : "🎯 Free Trial";
    serviceDescription =
      currentLanguage === "ar"
        ? "اختبر قوة الذكاء الاصطناعي مع فريقنا بدون أي التزام مالي"
        : "Test the power of artificial intelligence with our team without any financial commitment";
  } else {
    // Employee hiring
    const employeeName = serviceName.split(" - ")[0];
    const employeeRole = serviceName.split(" - ")[1];

    if (currentLanguage === "ar") {
      serviceTitle = `👨‍💼 ${employeeName} - ${employeeRole}`;
      serviceDescription = `خبير افتراضي في ${employeeRole} - ابدأ العمل معه اليوم`;
    } else {
      serviceTitle = `👨‍💼 ${employeeName} - ${employeeRole}`;
      serviceDescription = `Virtual expert in ${employeeRole} - Start working with them today`;
    }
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
    formData.append("page_source", "Team Page");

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
      showNotification(
        currentLanguage === "ar"
          ? "تم إرسال طلبك بنجاح!"
          : "Your request has been sent successfully!",
        "success"
      );
    } else {
      const data = await response.json();
      showNotification(
        currentLanguage === "ar"
          ? "حدث خطأ في الإرسال. حاول مرة أخرى"
          : "Send error. Try again",
        "error"
      );
      console.error("Formspree error:", data);
    }
  } catch (error) {
    console.error("Form submission error:", error);
    showNotification(
      currentLanguage === "ar"
        ? "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت"
        : "Connection error. Check your internet connection",
      "error"
    );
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

// ===== UTILITY FUNCTIONS =====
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

function updateCartCount() {
  const cartCountElement = document.getElementById("cartCount");
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
}

// ===== PERFORMANCE MONITORING =====
function monitorPerformance() {
  if ("performance" in window && "getEntriesByType" in performance) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const paint = performance.getEntriesByType("paint");

        console.group("📊 Team Page Performance Metrics");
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
        console.groupEnd();
      }, 1000);
    });
  }
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
function enhanceAccessibility() {
  // Add ARIA labels
  const teamCards = document.querySelectorAll(".team-card");
  teamCards.forEach((card, index) => {
    card.setAttribute("role", "article");
    card.setAttribute("aria-label", `Team member ${index + 1}`);
  });

  // Keyboard navigation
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
}

document.addEventListener("DOMContentLoaded", function () {
  // Set initial language from localStorage or default to English
  switchLanguage(currentLanguage);

  // ===== التحقق من وجود معرف موظف في URL =====
  const urlParams = new URLSearchParams(window.location.search);
  const selectedMemberId =
    urlParams.get("member") || sessionStorage.getItem("selectedTeamMember");

  if (selectedMemberId) {
    // تحويل الرقم إلى اسم الموظف
    const memberIdMap = {
      1: "waleed",
      2: "fahad",
      3: "abdullah",
      4: "jaser",
      5: "noof",
      6: "hind",
      7: "layan",
      8: "rahma",
    };

    const actualMemberId = memberIdMap[selectedMemberId] || selectedMemberId;

    // الانتظار حتى يتم تحميل الصفحة بالكامل
    setTimeout(() => {
      const memberCard = document.querySelector(
        `[data-member-id="${actualMemberId}"]`
      );
      if (memberCard) {
        // التمرير إلى الموظف المحدد
        memberCard.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        // إضافة تأثير بصري مميز واحترافي
        memberCard.style.transition = "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)";
        memberCard.style.boxShadow =
          "0 0 0 4px #31abfd, 0 0 40px rgba(49, 171, 253, 0.6), 0 20px 60px rgba(0, 25, 94, 0.3)";
        memberCard.style.transform = "translateY(-10px) scale(1.02)";
        memberCard.style.position = "relative";
        memberCard.style.zIndex = "100";

        // إضافة إطار متحرك
        const glowBorder = document.createElement("div");
        glowBorder.id = "glow-border";
        glowBorder.style.cssText = `
  position: absolute;
  top: -8px;
  left: -8px;
  right: -8px;
  bottom: -8px;
  border-radius: 30px;
  background: linear-gradient(45deg, #31abfd, #004cb7, #31abfd);
  background-size: 200% 200%;
  animation: borderGlow 2s linear infinite;
  z-index: -1;
  opacity: 0.4;
`;
        memberCard.style.position = "relative";
        memberCard.appendChild(glowBorder);

        // إضافة شارة "تم الاختيار" محسّنة في موضع أفضل
        const badge = document.createElement("div");
        badge.id = "selected-badge";
        badge.style.cssText = `
  position: absolute;
  top: 15px;
  left: 15px;
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: #00195e;
  padding: 8px 18px;
  border-radius: 25px;
  font-weight: 900;
  font-size: 13px;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.6);
  z-index: 101;
  animation: badgePulse 2s ease-in-out infinite;
  border: 2px solid white;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
`;
        badge.innerHTML = `
          <span style="font-size: 16px;">⭐</span>
          <span>${currentLanguage === "ar" ? "تم الاختيار" : "Selected"}</span>
        `;
        memberCard.appendChild(badge);

        // إضافة سهم مؤشر فوق البطاقة
        const arrow = document.createElement("div");
        arrow.id = "arrow-indicator";
        arrow.style.cssText = `
  position: absolute;
  top: -50px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 35px;
  animation: arrowBounce 1s ease-in-out infinite;
  z-index: 102;
  filter: drop-shadow(0 4px 8px rgba(49, 171, 253, 0.6));
`;
        arrow.textContent = "👇";
        memberCard.appendChild(arrow);

        // إضافة الأنيميشن
        const style = document.createElement("style");
        style.textContent = `
  @keyframes badgePulse {
    0%, 100% { 
      transform: scale(1); 
      box-shadow: 0 4px 15px rgba(255, 215, 0, 0.6);
    }
    50% { 
      transform: scale(1.05); 
      box-shadow: 0 6px 25px rgba(255, 215, 0, 0.9);
    }
  }
  
  @keyframes borderGlow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  @keyframes arrowBounce {
    0%, 100% { 
      transform: translateX(-50%) translateY(0); 
      opacity: 1;
    }
    50% { 
      transform: translateX(-50%) translateY(-15px); 
      opacity: 0.7;
    }
  }
`;
        document.head.appendChild(style);

        // إزالة التأثيرات بعد 6 ثواني
        setTimeout(() => {
          memberCard.style.transition = "all 0.6s ease";
          memberCard.style.boxShadow = "";
          memberCard.style.transform = "";
          memberCard.style.zIndex = "";

          const badgeElement = document.getElementById("selected-badge");
          const glowElement = document.getElementById("glow-border");
          const arrowElement = document.getElementById("arrow-indicator");

          if (badgeElement) {
            badgeElement.style.transition = "all 0.5s ease";
            badgeElement.style.opacity = "0";
            badgeElement.style.transform = "scale(0.8)";
            setTimeout(() => badgeElement.remove(), 500);
          }

          if (glowElement) {
            glowElement.style.transition = "opacity 0.5s ease";
            glowElement.style.opacity = "0";
            setTimeout(() => glowElement.remove(), 500);
          }

          if (arrowElement) {
            arrowElement.style.transition = "all 0.5s ease";
            arrowElement.style.opacity = "0";
            arrowElement.style.transform = "translateX(-50%) translateY(-30px)";
            setTimeout(() => arrowElement.remove(), 500);
          }
        }, 6000);
      }

      // مسح البيانات المحفوظة
      sessionStorage.removeItem("selectedTeamMember");
    }, 500);
  }
  // ===== نهاية كود التمرير التلقائي =====

  // Language toggle event
  document.getElementById("langToggle").addEventListener("click", () => {
    const newLang = currentLanguage === "en" ? "ar" : "en";
    switchLanguage(newLang);
  });

  // Mobile menu toggle
  document.getElementById("mobileMenuToggle").addEventListener("click", () => {
    toggleMobileMenu();
  });

  // Modal triggers
  document.getElementById("freeTrial").addEventListener("click", () => {
    openModal(currentLanguage === "ar" ? "جرب مجاناً الآن" : "Try Free Now");
  });

  document.getElementById("freeTrialMobile").addEventListener("click", () => {
    openModal(currentLanguage === "ar" ? "جرب مجاناً الآن" : "Try Free Now");
  });

  // Modal close events
  document.getElementById("serviceModal").addEventListener("click", closeModal);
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

  // Animate progress bars
  setTimeout(() => {
    const progressBars = document.querySelectorAll(".progress-fill");
    progressBars.forEach((bar) => {
      const width = bar.style.width;
      bar.style.width = "0%";
      setTimeout(() => {
        bar.style.width = width;
      }, 500);
    });
  }, 1500);

  // Initialize cart count
  updateCartCount();

  // Enhance accessibility
  enhanceAccessibility();

  // Monitor performance
  monitorPerformance();

  // Add loaded class to body
  document.body.classList.add("loaded");

  console.log("🚀 MyCalls Team page initialized successfully");
});
// ===== GLOBAL FUNCTIONS FOR INLINE CALLS =====
window.toggleMobileMenu = toggleMobileMenu;
window.openModal = openModal;
window.closeModal = closeModal;
window.submitForm = submitForm;
window.switchLanguage = switchLanguage;

// ===== VERSION INFO =====
const MYCALLS_TEAM_VERSION = "1.0.0";
const BUILD_DATE = "2025-01-27";

console.log(`
🚀 MyCalls Team Page
📋 Version: ${MYCALLS_TEAM_VERSION}
📅 Build Date: ${BUILD_DATE}
🌐 Language Support: Arabic / English
📱 Responsive: Desktop, Tablet, Mobile
✨ Features: Multi-language, Team Grid, Form Handling, Animations
`);

// Export version info for debugging
window.MyCallsTeam = {
  version: MYCALLS_TEAM_VERSION,
  buildDate: BUILD_DATE,
  currentLanguage: () => currentLanguage,
  teamData: teamData,
  debug: {
    clearStorage: () => {
      localStorage.removeItem("mycalls_language");
      console.log("Storage cleared");
    },
    regenerateTeam: () => {
      generateTeamGrid();
      console.log("Team grid regenerated");
    },
  },
};

/* End of MyCalls Team JavaScript File */
