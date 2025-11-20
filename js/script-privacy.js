/**
 * MyCalls Website - Privacy Policy Page JavaScript File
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

    // Privacy Policy Page
    privacyPolicy: "Privacy Policy",
    howWeCollect: "How we collect, use, and protect your information",
    lastUpdated: "Last updated: January 27, 2025",
    quickNavigation: "Quick Navigation",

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
    privacyPolicyFooter: "Privacy Policy",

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

    // Privacy Policy Page
    privacyPolicy: "سياسة الخصوصية",
    howWeCollect: "كيف نجمع ونستخدم ونحمي معلوماتك",
    lastUpdated: "آخر تحديث: 27 يناير 2025",
    quickNavigation: "التنقل السريع",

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
    privacyPolicyFooter: "سياسة الخصوصية",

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
  if (lang === "ar") {
    document.getElementById("pageTitle").textContent =
      "MyCalls - سياسة الخصوصية";
  } else {
    document.getElementById("pageTitle").textContent =
      "MyCalls - Privacy Policy";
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
      serviceInfo.querySelector("h3")?.textContent ||
      "Privacy Policy Page Service";
    formData.append("service_type", serviceTitle);
    formData.append("page_source", "Privacy Policy Page");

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

// ===== SMOOTH SCROLLING FOR NAVIGATION =====
function setupSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = document.querySelector("header").offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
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

// ===== ANALYTICS AND TRACKING =====
function trackUserInteraction(action, details = {}) {
  const event = {
    action: action,
    timestamp: new Date().toISOString(),
    language: currentLanguage,
    page: "privacy-policy",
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

// ===== INITIALIZATION SEQUENCE =====
function initializeAdvancedFeatures() {
  trackPageView();
  enhanceFormValidation();
  setupSmoothScrolling();

  console.log("🚀 MyCalls Privacy Policy page initialized successfully");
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

  // Header scroll effect
  window.addEventListener("scroll", () => {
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
    const privacySections = document.querySelectorAll(".privacy-section");
    privacySections.forEach((section, index) => {
      section.style.opacity = "0";
      section.style.transform = "translateY(20px)";
      section.style.transition = "all 0.6s ease-out";
      observer.observe(section);
    });

    const infoCards = document.querySelectorAll(".info-card");
    infoCards.forEach((card, index) => {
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

  // Performance logging
  if ("performance" in window) {
    window.addEventListener("load", () => {
      const perfData = performance.getEntriesByType("navigation")[0];
      console.log(
        "Privacy Policy page load time:",
        perfData.loadEventEnd - perfData.loadEventStart,
        "ms"
      );
    });
  }

  // Add loaded class to body
  document.body.classList.add("loaded");

  // Add advanced features
  setTimeout(initializeAdvancedFeatures, 100);

  console.log("🚀 MyCalls Privacy Policy page JavaScript loaded successfully");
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
const MYCALLS_PRIVACY_VERSION = "1.0.0";
const BUILD_DATE = "2025-01-27";

console.log(`
🚀 MyCalls Privacy Policy Page
📋 Version: ${MYCALLS_PRIVACY_VERSION}
📅 Build Date: ${BUILD_DATE}
🌐 Language Support: Arabic / English
📱 Responsive: Desktop, Tablet, Mobile
✨ Features: Multi-language, Smooth Scrolling, Form Handling
`);

// Export version info for debugging
window.MyCallsPrivacy = {
  version: MYCALLS_PRIVACY_VERSION,
  buildDate: BUILD_DATE,
  currentLanguage: () => currentLanguage,
  debug: {
    clearStorage: () => {
      localStorage.removeItem("mycalls_language");
      console.log("Storage cleared");
    },
  },
};

/* End of MyCalls Privacy Policy JavaScript File */
