/**
 * MyCalls Website - Article Page JavaScript File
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

    // Article Page
    backToBlog: "Back to Blog",
    minRead: "min read",
    mycallsTeam: "MyCalls AI Team",
    updated: "Updated",
    attachedVideo: "Attached Video",
    additionalImages: "Additional Images",
    shareArticle: "Share this Article",
    relatedArticles: "Related Articles",

    // Share buttons
    facebook: "Facebook",
    twitter: "Twitter",
    linkedin: "LinkedIn",
    whatsapp: "WhatsApp",
    copyLink: "Copy Link",
    print: "Print",

    // Buttons and Actions
    tryFreeNow: "Try Free Now",
    requestService: "Request Service",

    // Modal Content
    serviceRequest: "Service Request",
    fillDetails:
      "Fill in the following details and we will contact you within 24 hours",
    selectedService: "Selected Service",
    serviceInfo: "Service information will be determined here",

    // Form Labels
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
    linkCopied: "Link copied successfully!",
    copyFailed: "Failed to copy link",

    // Footer
    contactUsFooter: "Contact Us",
    ourServices: "Our Services",
    allRightsReserved: "© 2025 MyCalls - All rights reserved to",

    // Error Messages
    connectionError: "Connection error. Check your internet connection",
    sendError: "Send error. Try again",

    // Footer Services
    virtualEmployees: "Virtual Employees",
    customerService247: "24/7 Customer Service",
    multiLanguageSupport: "Multi-language Support",
    customizedSolutions: "Customized Solutions",
    systemsIntegration: "Company Systems Integration",
    privacyPolicy: "Privacy Policy",

    // Footer Text
    footerDescription:
      "Virtual work team with human spirit and advanced artificial intelligence, serving your customers 24 hours in multiple languages, with accuracy and speed, adapting to your company's style from day one as an expert in your field.",
    footerTagline:
      "We save your time, reduce your costs, and increase customer satisfaction",
    footerLocation: "Riyadh - Kingdom of Saudi Arabia",
  },

  ar: {
    // Navigation
    home: "الرئيسية",
    howItWorks: "كيف يعمل؟",
    team: "الفريق",
    features: "المزايا",
    mycallsSpace: "مساحة Mycalls",
    contactUs: "تواصل معنا",

    // Article Page
    backToBlog: "العودة للمدونة",
    minRead: "دقائق قراءة",
    mycallsTeam: "فريق MyCalls AI",
    updated: "تحديث",
    attachedVideo: "الفيديو المرفق",
    additionalImages: "صور إضافية",
    shareArticle: "شارك هذا المقال",
    relatedArticles: "مقالات ذات صلة",

    // Share buttons
    facebook: "فيسبوك",
    twitter: "تويتر",
    linkedin: "لينكدإن",
    whatsapp: "واتساب",
    copyLink: "نسخ الرابط",
    print: "طباعة",

    // Buttons and Actions
    tryFreeNow: "جرب مجاناً الآن",
    requestService: "طلب خدمة",

    // Modal Content
    serviceRequest: "طلب خدمة",
    fillDetails: "املأ البيانات التالية وسنتواصل معك خلال 24 ساعة",
    selectedService: "الخدمة المحددة",
    serviceInfo: "سيتم تحديد معلومات الخدمة هنا",

    // Form Labels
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
    linkCopied: "تم نسخ الرابط بنجاح!",
    copyFailed: "فشل في نسخ الرابط",

    // Footer
    contactUsFooter: "تواصل معنا",
    ourServices: "خدماتنا",
    allRightsReserved: "© 2025 جميع الحقوق محفوظة لدى شركة Mycalls",

    // Error Messages
    connectionError: "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت",
    sendError: "حدث خطأ في الإرسال. حاول مرة أخرى",

    // Footer Services
    virtualEmployees: "موظفون افتراضيون",
    customerService247: "خدمة عملاء 24/7",
    multiLanguageSupport: "دعم متعدد اللغات",
    customizedSolutions: "حلول مخصصة",
    systemsIntegration: "تكامل مع أنظمة الشركة",
    privacyPolicy: "سياسة الخصوصية",

    // Footer Text
    footerDescription:
      "فريق عمل افتراضي بروح بشرية وذكاء اصطناعي متطور، يخدم عملاءك 24 ساعة بلغات متعددة، بدقة وسرعة، ويتأقلم مع أسلوب شركتك من أول يوم كأنه خبير في مجالك.",
    footerTagline: "نوفر وقتك، نقلل تكاليفك، ونرفع رضا عملاءك",
    footerLocation: "الرياض- المملكة العربية السعودية",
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
  const currentTitle = document.getElementById("pageTitle").textContent;
  if (lang === "ar") {
    if (currentTitle.includes("MyCalls")) {
      document.getElementById("pageTitle").textContent =
        currentTitle.replace("MyCalls", "MyCalls") + " - مدونة";
    }
  } else {
    if (currentTitle.includes("مدونة")) {
      document.getElementById("pageTitle").textContent = currentTitle.replace(
        " - مدونة",
        " - Blog"
      );
    }
  }

  // Update all translatable elements
  updateAllTranslations();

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
  const bgColor =
    type === "success" ? "#4CAF50" : type === "error" ? "#f44336" : "#31abfd";

  notification.style.cssText = `
    position: fixed;
    top: 100px;
    ${currentLanguage === "ar" ? "left" : "right"}: 20px;
    background: ${bgColor};
    color: white;
    padding: 15px 25px;
    border-radius: 10px;
    z-index: 3000;
    font-weight: 600;
    box-shadow: 0 8px 25px rgba(0,0,0,0.3);
    transform: translateX(${currentLanguage === "ar" ? "-400px" : "400px"});
    transition: transform 0.3s ease;
    max-width: 300px;
    font-family: 'IBM Plex Sans Arabic', sans-serif;
    font-size: 14px;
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

// ===== READING PROGRESS BAR =====
function updateReadingProgress() {
  const readingProgress = document.getElementById("readingProgress");
  const articleContent = document.querySelector(".content-body");

  if (articleContent && readingProgress) {
    const articleTop = articleContent.offsetTop;
    const articleHeight = articleContent.offsetHeight;
    const windowHeight = window.innerHeight;
    const scrollTop = window.scrollY;

    const start = articleTop - windowHeight;
    const end = articleTop + articleHeight;
    const progress = Math.min(
      100,
      Math.max(0, ((scrollTop - start) / (end - start)) * 100)
    );

    readingProgress.style.width = progress + "%";
  }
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
  } else {
    serviceTitle =
      currentLanguage === "ar" ? "💬 طلب خدمة" : "💬 Service Request";
    serviceDescription =
      currentLanguage === "ar"
        ? "طلب خدمة مخصصة من فريق MyCalls AI"
        : "Custom service request from MyCalls AI team";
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
      serviceInfo.querySelector("h3")?.textContent || "Article Page Service";
    formData.append("service_type", serviceTitle);
    formData.append("page_source", "Article Page");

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

// ===== LIGHTBOX FUNCTIONS =====
function openLightbox(imageSrc) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");

  lightboxImage.src = imageSrc;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";
}

// ===== ARTICLE FUNCTIONS =====
function copyArticleLink() {
  const url = window.location.href;

  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(url)
      .then(() => {
        showNotification(translations[currentLanguage].linkCopied, "success");
      })
      .catch(() => {
        fallbackCopyTextToClipboard(url);
      });
  } else {
    fallbackCopyTextToClipboard(url);
  }
}

function fallbackCopyTextToClipboard(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-999999px";
  textArea.style.top = "-999999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    document.execCommand("copy");
    showNotification(translations[currentLanguage].linkCopied, "success");
  } catch (err) {
    showNotification(translations[currentLanguage].copyFailed, "error");
  }

  document.body.removeChild(textArea);
}

function printArticle() {
  window.print();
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

// ===== ANALYTICS AND TRACKING =====
function trackUserInteraction(action, details = {}) {
  const event = {
    action: action,
    timestamp: new Date().toISOString(),
    language: currentLanguage,
    page: "article",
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
    en: "Read the latest articles from MyCalls AI - insights about artificial intelligence, virtual employees, and business automation solutions.",
    ar: "اقرأ أحدث المقالات من MyCalls AI - رؤى حول الذكاء الاصطناعي والموظفين الافتراضيين وحلول أتمتة الأعمال.",
  };

  const keywords = {
    en: "MyCalls AI articles, artificial intelligence, virtual employees, business automation, AI insights, technology blog",
    ar: "مقالات MyCalls AI، الذكاء الاصطناعي، موظفون افتراضيون، أتمتة الأعمال، رؤى الذكاء الاصطناعي",
  };

  let metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", descriptions[currentLanguage]);
  }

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

        console.group("📊 Article Page Performance Metrics");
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
  console.log("🚀 MyCalls Article page initialized successfully");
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
        } else if (!value.startsWith("966")) {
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
      closeLightbox();
      closeModal();

      const mobileNav = document.getElementById("mobileNav");
      const toggle = document.getElementById("mobileMenuToggle");
      if (mobileNav.classList.contains("active")) {
        mobileNav.classList.remove("active");
        toggle.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    }

    // Copy link with Ctrl+C (when no text is selected)
    if (
      (e.ctrlKey || e.metaKey) &&
      e.key === "c" &&
      !window.getSelection().toString()
    ) {
      e.preventDefault();
      copyArticleLink();
    }

    // Print with Ctrl+P
    if ((e.ctrlKey || e.metaKey) && e.key === "p") {
      e.preventDefault();
      printArticle();
    }
  });

  // Gallery Image Accessibility
  document.querySelectorAll(".gallery-image").forEach((img) => {
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const imgSrc = this.querySelector("img").src;
        openLightbox(imgSrc);
      }
    });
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
    updateReadingProgress();

    const header = document.querySelector("header");
    if (window.scrollY > 50) {
      header.style.background = "rgba(255, 255, 255, 0.98)";
      header.style.boxShadow = "0 4px 25px rgba(0, 25, 94, 0.18)";
    } else {
      header.style.background = "rgba(255, 255, 255, 0.95)";
      header.style.boxShadow = "0 2px 20px rgba(0, 25, 94, 0.1)";
    }

    // Enhanced parallax effect for floating shapes
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll(".floating-shape");

    shapes.forEach((shape, index) => {
      const speed = 0.3 + index * 0.1;
      shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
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
          if (
            document.getElementById("lightbox").classList.contains("active")
          ) {
            closeLightbox();
          }
        }
      }
    }
  });

  // Enhanced Social Media Sharing
  document.querySelectorAll('.share-btn[target="_blank"]').forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const width = 600;
      const height = 400;
      const left = (window.innerWidth - width) / 2;
      const top = (window.innerHeight - height) / 2;

      window.open(
        this.href,
        "share",
        `width=${width},height=${height},left=${left},top=${top},scrollbars=yes,resizable=yes`
      );
    });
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

  // Observe elements for animations
  setTimeout(() => {
    const galleryImages = document.querySelectorAll(".gallery-image");
    galleryImages.forEach((img, index) => {
      img.style.opacity = "0";
      img.style.transform = "translateY(20px)";
      img.style.transition = "all 0.6s ease-out";
      observer.observe(img);
    });

    const relatedCards = document.querySelectorAll(".related-card");
    relatedCards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(15px)";
      card.style.transition = "all 0.5s ease-out";
      observer.observe(card);
    });
  }, 100);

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

  // تحسين معالجة الصور الشفافة PNG
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      if (this.closest(".gallery-image")) {
        this.closest(".gallery-image").style.display = "none";
      }
    });

    img.addEventListener("load", function () {
      // فحص إذا كانت الصورة PNG من الامتداد
      const isPNG = this.src.toLowerCase().includes(".png");

      if (isPNG) {
        // إضافة كلاس خاص للصور الشفافة
        this.classList.add("transparent-image");

        // خلفية بيضاء نظيفة
        this.style.background = "#ffffff";
        this.style.border = "1px solid rgba(0, 25, 94, 0.1)";

        // تحسين العرض حسب موقع الصورة
        if (this.classList.contains("featured-image")) {
          this.style.padding = "30px";
          this.style.objectFit = "contain";
        } else if (this.closest(".gallery-image")) {
          this.style.padding = "15px";
          this.style.objectFit = "contain";
          this.style.height = "200px";
        } else if (this.closest(".content-body")) {
          this.style.padding = "20px";
          this.style.margin = "20px auto";
          this.style.maxWidth = "80%";
        }
      }

      // تأثير تلاشي سلس
      this.style.opacity = "0";
      this.style.transition = "opacity 0.3s ease";
      setTimeout(() => {
        this.style.opacity = "1";
      }, 50);
    });
  });

  // Performance optimization for images
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.style.transition = "opacity 0.3s";
          img.style.opacity = "1";
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      img.style.opacity = "0";
      imageObserver.observe(img);
    });
  }

  // Performance logging
  if ("performance" in window) {
    window.addEventListener("load", () => {
      const perfData = performance.getEntriesByType("navigation")[0];
      console.log(
        "Article page load time:",
        perfData.loadEventEnd - perfData.loadEventStart,
        "ms"
      );
    });
  }

  // Add loaded class to body
  document.body.classList.add("loaded");

  // Initialize accessibility enhancements
  enhanceModalAccessibility();

  // Add advanced features
  setTimeout(initializeAdvancedFeatures, 100);

  console.log("🚀 MyCalls Article page JavaScript loaded successfully");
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
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.copyArticleLink = copyArticleLink;
window.printArticle = printArticle;

// ===== VERSION INFO =====
const MYCALLS_ARTICLE_VERSION = "1.0.0";
const BUILD_DATE = "2025-01-27";

console.log(`
🚀 MyCalls Article Page
📋 Version: ${MYCALLS_ARTICLE_VERSION}
📅 Build Date: ${BUILD_DATE}
🌐 Language Support: Arabic / English
📱 Responsive: Desktop, Tablet, Mobile
✨ Features: Multi-language, Reading Progress, Image Gallery, Share Functions
`);

// Export version info for debugging
window.MyCallsArticle = {
  version: MYCALLS_ARTICLE_VERSION,
  buildDate: BUILD_DATE,
  currentLanguage: () => currentLanguage,
  debug: {
    clearStorage: () => {
      localStorage.removeItem("mycalls_language");
      console.log("Storage cleared");
    },
  },
};

/* End of MyCalls Article JavaScript File */
