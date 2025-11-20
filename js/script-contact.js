/**
 * MyCalls Website - Contact Page JavaScript File
 * Unified, bilingual, and responsive implementation
 */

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

let cart = []; // Cart for compatibility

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
    pageTitle: "Contact Us",
    pageSubtitle:
      "We are here to help you every step of the way. Contact us and we will respond as soon as possible",

    // Quick Actions
    quickActions: "Quick Actions",
    freeTrial: "Free Trial",
    freeTrialDesc:
      "Start your free trial and discover the power of our virtual team",
    startTrial: "Start Trial",
    freeConsultation: "Free Consultation",
    consultationDesc:
      "Get a customized consultation from our experts to determine the best solutions for your company",
    bookConsultation: "Book Consultation",
    instantCall: "Instant Call",
    instantCallDesc:
      "Talk to one of our representatives now to get instant answers to your inquiries",
    callNow: "Call Now",

    // Contact Information
    contactInformation: "Contact Information",
    phone: "Phone",
    email: "Email",
    location: "Location",
    locationText:
      "King Abdulaziz Road - Al Arid District - Super Office<br />Second Floor - Office (2A)<br />Saudi Arabia - Riyadh",
    workingHours: "Working Hours",
    workingHoursText:
      "Saturday - Thursday: 8:00 AM - 5:00 PM<br />Friday: Closed",
    followUs: "Follow Us",

    // Contact Form
    sendMessage: "Send Message",
    fullName: "Full Name *",
    emailAddress: "Email Address *",
    phoneNumber: "Phone Number *",
    inquiryType: "Inquiry Type *",
    chooseInquiryType: "Choose inquiry type",
    generalInquiry: "General Inquiry",
    salesPricing: "Sales and Pricing",
    technicalSupport: "Technical Support",
    partnerships: "Partnerships and Cooperation",
    complaint: "Complaint or Suggestion",
    message: "Message *",
    sendMessageBtn: "Send Message",

    // Office Hours
    // Office Hours
    customerServiceHours: "Customer Service Hours",
    sundayThursday: "Saturday - Thursday",
    sundayThursdayTime: "8:00 AM - 5:00 PM",
    fridaySaturday: "Friday",
    fridaySaturdayTime: "Closed",
    emergencyService: "Emergency Service",
    emergencyServiceTime: "24/7 via Email",
    officeNote:
      "Our virtual employees work 24/7, but our human support team is available during the times mentioned above",

    // Form placeholders
    fullNamePlaceholder: "Your Full Name",
    emailPlaceholder: "example@company.com",
    phonePlaceholder: "+1xxxxxxxxx",
    messagePlaceholder: "Write your message here...",

    // Modal Content
    serviceRequest: "Service Request",
    fillDetails:
      "Fill in the following details and we will contact you within 24 hours",
    companyName: "Company Name *",
    companyPlaceholder: "Your Company Name",
    contactPersonName: "Contact Person Name *",
    namePlaceholder: "Your Full Name",
    jobTitle: "Job Title *",
    jobPlaceholder: "Manager, Director, etc.",
    saveDataAndSend: "Save Data and Send Request",
    cancel: "Cancel",

    // Cart Modal
    yourSelectedTeam: "Your Selected Team",
    reviewSelected: "Review selected employees before proceeding",
    noEmployeesSelected: "No employees selected yet",
    visitTeamPage: "Visit our team page to select virtual employees",
    viewTeam: "View Team",

    // Success Messages
    requestSentSuccessfully: "Your request has been sent successfully!",
    contactWithin24Hours: "We will contact you within 24 hours.",
    contactSoon: "We will contact you soon",

    // Buttons
    tryFreeNow: "Try Free Now",

    // Footer
    virtualTeamDescription:
      "Virtual work team with human spirit and advanced artificial intelligence, serving your customers 24 hours in multiple languages, with accuracy and speed, adapting to your company's style from day one as an expert in your field.",
    saveTimeReduceCosts:
      "We save your time, reduce your costs, and increase customer satisfaction",
    ourServices: "Our Services",
    smartVirtualEmployees: "Smart Virtual Employees",
    customerService24: "24/7 Customer Service",
    multiLanguageSupport: "Multi-language Support",
    customizedSolutions: "Customized Company Solutions",
    systemsIntegration: "Company Systems Integration",
    dataAnalysis: "Advanced Data Analysis",
    securityPrivacy: "Advanced Security and Privacy",
    privacyPolicy: "Privacy Policy",
    allRightsReserved: "© 2025 MyCalls - All rights reserved to",
    riyadhSaudi: "Riyadh - Kingdom of Saudi Arabia",

    // Error Messages
    connectionError: "Connection error. Check your internet connection",
    sendError: "Send error. Try again",
    fieldRequired: "This field is required",
    invalidEmail: "Invalid email address",
    invalidPhone: "Invalid phone number",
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
    pageTitle: "تواصل معنا",
    pageSubtitle:
      "نحن هنا لمساعدتك في كل خطوة. تواصل معنا وسنقوم بالرد عليك في أسرع وقت ممكن",

    // Quick Actions
    quickActions: "إجراءات سريعة",
    freeTrial: "تجربة مجانية",
    freeTrialDesc: "ابدأ تجربتك المجانية واكتشف قوة فريقنا الافتراضي",
    startTrial: "ابدأ التجربة",
    freeConsultation: "استشارة مجانية",
    consultationDesc:
      "احصل على استشارة مخصصة من خبرائنا لتحديد أفضل الحلول لشركتك",
    bookConsultation: "احجز استشارة",
    instantCall: "مكالمة فورية",
    instantCallDesc:
      "تحدث مع أحد ممثلينا الآن للحصول على إجابات فورية لاستفساراتك",
    callNow: "اتصل الآن",

    // Contact Information
    contactInformation: "معلومات التواصل",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    location: "الموقع",
    locationText:
      "طريق الملك عبد العزيز – حي العارض – مكتب سوبر<br />الدور الثاني – مكتب (2أ)<br />المملكة العربية السعودية - الرياض",
    workingHours: "ساعات العمل",
    workingHoursText: "السبت - الخميس: 8:00 ص - 5:00 م<br />الجمعة: مغلق",
    followUs: "تابعنا على",

    // Contact Form
    sendMessage: "أرسل رسالة",
    fullName: "الاسم الكامل *",
    emailAddress: "البريد الإلكتروني *",
    phoneNumber: "رقم الهاتف *",
    inquiryType: "نوع الاستفسار *",
    chooseInquiryType: "اختر نوع الاستفسار",
    generalInquiry: "استفسار عام",
    salesPricing: "المبيعات والأسعار",
    technicalSupport: "الدعم الفني",
    partnerships: "الشراكات والتعاون",
    complaint: "شكوى أو اقتراح",
    message: "الرسالة *",
    sendMessageBtn: "إرسال الرسالة",

    // Office Hours
    // Office Hours
    customerServiceHours: "ساعات خدمة العملاء",
    sundayThursday: "السبت - الخميس",
    sundayThursdayTime: "8:00 صباحاً - 5:00 مساءً",
    fridaySaturday: "الجمعة",
    fridaySaturdayTime: "مغلق",
    emergencyService: "خدمة طوارئ",
    emergencyServiceTime: "24/7 عبر البريد الإلكتروني",
    officeNote:
      "موظفونا الافتراضيون يعملون 24/7، لكن فريق الدعم البشري متاح في الأوقات المذكورة أعلاه",

    // Form placeholders
    fullNamePlaceholder: "اسمك الكامل",
    emailPlaceholder: "example@company.com",
    phonePlaceholder: "+966xxxxxxxxx",
    messagePlaceholder: "اكتب رسالتك هنا...",

    // Modal Content
    serviceRequest: "طلب خدمة",
    fillDetails: "املأ البيانات التالية وسنتواصل معك خلال 24 ساعة",
    companyName: "اسم الشركة *",
    companyPlaceholder: "اسم شركتك",
    contactPersonName: "اسم الشخص المسؤول *",
    namePlaceholder: "اسمك الكامل",
    jobTitle: "الوظيفة *",
    jobPlaceholder: "مدير، مسؤول، إلخ",
    saveDataAndSend: "حفظ البيانات وإرسال الطلب",
    cancel: "إلغاء",

    // Cart Modal
    yourSelectedTeam: "فريقك المختار",
    reviewSelected: "مراجعة الموظفين المختارين قبل المتابعة",
    noEmployeesSelected: "لا توجد موظفين مختارين بعد",
    visitTeamPage: "زر صفحة الفريق لاختيار الموظفين الافتراضيين",
    viewTeam: "عرض الفريق",

    // Success Messages
    requestSentSuccessfully: "تم إرسال طلبك بنجاح!",
    contactWithin24Hours: "سنتواصل معك خلال 24 ساعة.",
    contactSoon: "سنتواصل معك قريباً",

    // Buttons
    tryFreeNow: "جرب مجاناً الآن",

    // Footer
    virtualTeamDescription:
      "فريق عمل افتراضي بروح بشرية وذكاء اصطناعي متطور، يخدم عملاءك 24 ساعة بلغات متعددة، بدقة وسرعة، ويتأقلم مع أسلوب شركتك من أول يوم كأنه خبير في مجالك.",
    saveTimeReduceCosts: "نوفر وقتك، نقلل تكاليفك، ونرفع رضا عملاءك",
    ourServices: "خدماتنا",
    smartVirtualEmployees: "موظفون افتراضيون ذكيون",
    customerService24: "خدمة عملاء 24/7",
    multiLanguageSupport: "دعم متعدد اللغات",
    customizedSolutions: "حلول مخصصة للشركات",
    systemsIntegration: "تكامل مع أنظمة الشركة",
    dataAnalysis: "تحليل البيانات المتقدم",
    securityPrivacy: "أمان وخصوصية متطورة",
    privacyPolicy: "سياسة الخصوصية",
    allRightsReserved: "© 2025 جميع الحقوق محفوظة لدى شركة Mycalls",
    riyadhSaudi: "الرياض- المملكة العربية السعودية",

    // Error Messages
    connectionError: "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت",
    sendError: "حدث خطأ في الإرسال. حاول مرة أخرى",
    fieldRequired: "هذا الحقل مطلوب",
    invalidEmail: "البريد الإلكتروني غير صحيح",
    invalidPhone: "رقم الهاتف غير صحيح",
  },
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
    document.getElementById("pageTitle").textContent = "MyCalls - تواصل معنا";
  } else {
    document.getElementById("pageTitle").textContent = "MyCalls - Contact Us";
  }

  // Update all translatable elements
  updateAllTranslations();

  // Update select options
  updateSelectOptions();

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
      if (element.innerHTML.includes("<br")) {
        element.innerHTML = translation;
      } else {
        element.textContent = translation;
      }
    }
  });

  // Update placeholders
  const inputs = document.querySelectorAll(
    "input[data-en-placeholder], input[data-ar-placeholder], textarea[data-en-placeholder], textarea[data-ar-placeholder]"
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

function updateSelectOptions() {
  const select = document.getElementById("inquiryType");
  if (select) {
    const options = select.querySelectorAll("option");
    options.forEach((option) => {
      const key = currentLanguage === "en" ? "data-en" : "data-ar";
      const translation = option.getAttribute(key);
      if (translation) {
        option.textContent = translation;
      }
    });
  }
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

// ===== MODAL MANAGEMENT =====
function openServiceModal(serviceName, serviceDescription) {
  const modal = document.getElementById("serviceModal");
  const serviceInfo = document.getElementById("selectedService");
  const hiddenServiceType = document.getElementById("hiddenServiceType");

  let serviceTitle = "";
  let serviceDesc = "";

  if (
    serviceName.includes("Free Trial") ||
    serviceName.includes("تجربة مجانية")
  ) {
    serviceTitle =
      currentLanguage === "ar" ? "🎯 تجربة مجانية" : "🎯 Free Trial";
    serviceDesc =
      currentLanguage === "ar"
        ? "اختبر قوة الذكاء الاصطناعي مع فريقنا بدون أي التزام مالي"
        : "Test the power of artificial intelligence with our team without any financial commitment";
  } else if (
    serviceName.includes("Free Consultation") ||
    serviceName.includes("استشارة مجانية")
  ) {
    serviceTitle =
      currentLanguage === "ar" ? "💬 استشارة مجانية" : "💬 Free Consultation";
    serviceDesc =
      currentLanguage === "ar"
        ? "جلسة استشارية شخصية لتحديد احتياجاتك وأفضل الحلول"
        : "Personal consultation session to identify your needs and best solutions";
  }

  serviceInfo.innerHTML = `
    <h3 style="color: var(--primary-dark); margin-bottom: 10px;">${serviceTitle}</h3>
    <p style="color: var(--text-medium);">${serviceDesc}</p>
  `;

  hiddenServiceType.value = serviceTitle;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Reset form and hide success message
  document.getElementById("serviceForm").reset();
}

function closeModal(event) {
  if (
    event &&
    event.target !== event.currentTarget &&
    !event.target.classList.contains("modal-close")
  ) {
    return;
  }

  const modals = ["serviceModal", "cartModal"];
  modals.forEach((modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("active");
    }
  });

  document.body.style.overflow = "auto";

  // Reset forms
  const serviceForm = document.getElementById("serviceForm");
  if (serviceForm) serviceForm.reset();

  const contactForm = document.getElementById("contactForm");
  if (contactForm) contactForm.reset();
}

// Cart Modal Functions
function openCartModal() {
  const modal = document.getElementById("cartModal");
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function updateCartCount() {
  const cartCountElement = document.getElementById("cartCount");
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
}

// ===== FORM HANDLING =====

// Contact Form Submission
async function submitContactForm(event) {
  event.preventDefault();

  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = submitBtn.querySelector(".loading-spinner");
  const contactSuccess = document.getElementById("contactSuccess");

  // Show loading state
  btnText.style.display = "none";
  spinner.style.display = "block";
  submitBtn.disabled = true;

  try {
    const formData = new FormData(event.target);

    // Add page source
    formData.append("page_source", "Contact Page");
    formData.append("language", currentLanguage);

    const response = await fetch("https://formspree.io/f/xblavrjz", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      contactSuccess.style.display = "block";
      event.target.reset();
      showNotification(
        translations[currentLanguage].requestSentSuccessfully,
        "success"
      );

      setTimeout(() => {
        contactSuccess.style.display = "none";
      }, 5000);
    } else {
      const data = await response.json();
      console.error("Formspree error:", data);
      showNotification(translations[currentLanguage].sendError, "error");
    }
  } catch (error) {
    console.error("Form submission error:", error);
    showNotification(translations[currentLanguage].connectionError, "error");
  }

  // Reset button state
  btnText.style.display = "inline";
  spinner.style.display = "none";
  submitBtn.disabled = false;
}

// Service Form Submission
async function submitServiceForm(event) {
  event.preventDefault();

  const submitBtn = event.target.querySelector(".btn-primary");
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = submitBtn.querySelector(".loading-spinner");

  btnText.style.display = "none";
  spinner.style.display = "block";
  submitBtn.disabled = true;

  try {
    const formData = new FormData(event.target);

    // Add additional data
    formData.append("page_source", "Contact Page - Service Modal");
    formData.append("language", currentLanguage);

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
        translations[currentLanguage].requestSentSuccessfully,
        "success"
      );
    } else {
      const data = await response.json();
      console.error("Formspree error:", data);
      showNotification(translations[currentLanguage].sendError, "error");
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

// ===== FORM VALIDATION =====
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
    errorMessage = translations[currentLanguage].fieldRequired;
  }

  // Email validation
  else if (type === "email" && value && !isValidEmail(value)) {
    isValid = false;
    errorMessage = translations[currentLanguage].invalidEmail;
  }

  // Phone validation
  else if ((name === "phone" || name === "phone_number") && value) {
    const phoneRegex = /^\+\d{10,15}$/;
    if (!phoneRegex.test(value)) {
      isValid = false;
      errorMessage = translations[currentLanguage].invalidPhone;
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

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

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

// ===== ANALYTICS AND TRACKING =====
function trackUserInteraction(action, details = {}) {
  const event = {
    action: action,
    timestamp: new Date().toISOString(),
    language: currentLanguage,
    page: "contact",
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

// ===== UTILITY FUNCTIONS =====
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

// ===== PERFORMANCE MONITORING =====
function monitorPerformance() {
  if ("performance" in window && "getEntriesByType" in performance) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const paint = performance.getEntriesByType("paint");

        console.group("📊 Contact Page Performance Metrics");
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
  const modals = ["serviceModal", "cartModal"];
  modals.forEach((modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          trapFocus(e, modal);
        }
      });
    }
  });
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

  if (isMobileDevice()) {
    detectMobileGestures();
  }

  enhanceModalAccessibility();
  monitorPerformance();

  console.log("🚀 MyCalls Contact page initialized successfully");
}

// ===== EVENT LISTENERS =====
document.addEventListener("DOMContentLoaded", function () {
  // Set initial language from localStorage or default to English
  switchLanguage(currentLanguage);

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
    openServiceModal(
      translations[currentLanguage].freeTrial,
      "Free Trial Request"
    );
    trackUserInteraction("cta_click", {
      type: "free_trial",
      location: "header",
    });
  });

  document.getElementById("freeTrialMobile").addEventListener("click", () => {
    openServiceModal(
      translations[currentLanguage].freeTrial,
      "Free Trial Request"
    );
    trackUserInteraction("cta_click", {
      type: "free_trial",
      location: "mobile_menu",
    });
  });

  // Cart button
  document.getElementById("cartBtn").addEventListener("click", () => {
    openCartModal();
    trackUserInteraction("cart_click");
  });

  // Modal close events
  document.getElementById("serviceModal").addEventListener("click", closeModal);
  document.getElementById("cartModal").addEventListener("click", closeModal);

  // Modal close buttons
  document
    .querySelectorAll(".modal-close, .cart-modal-close")
    .forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeModal();
      });
    });

  // Form submissions
  document
    .getElementById("contactForm")
    .addEventListener("submit", submitContactForm);
  document
    .getElementById("serviceForm")
    .addEventListener("submit", submitServiceForm);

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

  // Form validation enhancement
  const requiredFields = document.querySelectorAll(
    "input[required], textarea[required], select[required]"
  );
  requiredFields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener(
      "input",
      debounce(() => validateField(field), 300)
    );
  });

  // Phone number formatting
  document.addEventListener("input", (e) => {
    if (e.target.name === "phone" || e.target.name === "phone_number") {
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
            document
              .getElementById("serviceModal")
              .classList.contains("active") ||
            document.getElementById("cartModal").classList.contains("active")
          ) {
            closeModal();
          }
        }
      }
    }
  });

  // Intersection Observer for animations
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
    const actionCards = document.querySelectorAll(".action-card");
    actionCards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(50px)";
      card.style.transition = "all 0.6s ease-out";
      observer.observe(card);
    });

    const contactItems = document.querySelectorAll(".contact-item");
    contactItems.forEach((item, index) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(30px)";
      item.style.transition = "all 0.6s ease-out";
      observer.observe(item);
    });

    const hoursItems = document.querySelectorAll(".hours-item");
    hoursItems.forEach((item, index) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(30px)";
      item.style.transition = "all 0.6s ease-out";
      observer.observe(item);
    });
  }, 100);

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
  if ("performance" in window) {
    window.addEventListener("load", () => {
      const perfData = performance.getEntriesByType("navigation")[0];
      console.log(
        "Contact page load time:",
        perfData.loadEventEnd - perfData.loadEventStart,
        "ms"
      );
    });
  }

  // Add loaded class to body
  document.body.classList.add("loaded");

  // Initialize cart count
  updateCartCount();

  // Initialize advanced features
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
window.openServiceModal = openServiceModal;
window.closeModal = closeModal;
window.submitContactForm = submitContactForm;
window.submitServiceForm = submitServiceForm;
window.switchLanguage = switchLanguage;
window.openCartModal = openCartModal;

// ===== VERSION INFO =====
const MYCALLS_CONTACT_VERSION = "1.0.0";
const BUILD_DATE = "2025-01-27";

console.log(`
🚀 MyCalls Contact Page
📋 Version: ${MYCALLS_CONTACT_VERSION}
📅 Build Date: ${BUILD_DATE}
🌐 Language Support: Arabic / English
📱 Responsive: Desktop, Tablet, Mobile
✨ Features: Contact Forms, Service Requests, Multi-language
`);

// Export version info for debugging
window.MyCallsContact = {
  version: MYCALLS_CONTACT_VERSION,
  buildDate: BUILD_DATE,
  currentLanguage: () => currentLanguage,
  cart: cart,
  debug: {
    clearStorage: () => {
      localStorage.removeItem("mycalls_language");
      console.log("Storage cleared");
    },
    showCart: () => {
      console.log("Current cart:", cart);
    },
    testNotification: (message, type) => {
      showNotification(message || "Test notification", type || "info");
    },
  },
};

/* End of MyCalls Contact JavaScript File */
