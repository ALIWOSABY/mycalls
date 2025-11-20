/**
 * MyCalls Website - Blog Page JavaScript File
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

    // Page Content
    pageTitle: "MyCalls Space - Latest AI News",
    heroTitle: "MyCalls Space",
    heroSubtitle:
      "Discover the latest articles and news about artificial intelligence and modern communication technologies",

    // Search
    searchPlaceholder: "Search in articles...",
    searchButton: "Search",
    searchResultsTitle: "Search results for:",
    searchResultsCount: "Found {count} {articles}",
    clearSearch: "Clear Search",

    // Empty State
    emptyStateTitle: "No articles found",
    emptyStateTitleNoPublished: "No published articles",
    emptyStateDesc: "No articles match your search",
    emptyStateDescNoPublished: "No articles are currently published",
    viewAllArticles: "View all articles",

    // Blog Content
    readMore: "Read More",

    // Pagination
    previousPage: "Previous Page",
    nextPage: "Next Page",

    // Buttons and Actions
    tryFreeNow: "Try Free Now",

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

    // Services List
    virtualEmployees: "Virtual Employees",
    customerService247: "24/7 Customer Service",
    multiLanguageSupport: "Multi-language Support",
    customizedSolutions: "Customized Solutions",
    systemsIntegration: "Company Systems Integration",
    privacyPolicy: "Privacy Policy",

    // Contact Info
    contactLocation: "Riyadh - Kingdom of Saudi Arabia",
    footerDescription:
      "Virtual work team with human spirit and advanced artificial intelligence, serving your customers 24 hours in multiple languages, with accuracy and speed, adapting to your company's style from day one as an expert in your field.",
    footerPromise:
      "We save your time, reduce your costs, and increase customer satisfaction",

    // Error Messages
    connectionError: "Connection error. Check your internet connection",
    sendError: "Send error. Try again",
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
    pageTitle: "مساحة Mycalls - أحدث أخبار الذكاء الاصطناعي",
    heroTitle: "مساحة Mycalls",
    heroSubtitle:
      "اكتشف أحدث المقالات والأخبار حول الذكاء الاصطناعي وتقنيات الاتصالات الحديثة",

    // Search
    searchPlaceholder: "ابحث في المقالات...",
    searchButton: "بحث",
    searchResultsTitle: "نتائج البحث عن:",
    searchResultsCount: "تم العثور على {count} {articles}",
    clearSearch: "مسح البحث",

    // Empty State
    emptyStateTitle: "لم يتم العثور على مقالات",
    emptyStateTitleNoPublished: "لا توجد مقالات منشورة حالياً",
    emptyStateDesc: "لا توجد مقالات تطابق بحثك",
    emptyStateDescNoPublished: "لا توجد مقالات منشورة حالياً",
    viewAllArticles: "عرض جميع المقالات",

    // Blog Content
    readMore: "اقرأ المزيد",

    // Pagination
    previousPage: "الصفحة السابقة",
    nextPage: "الصفحة التالية",

    // Buttons and Actions
    tryFreeNow: "جرب مجاناً الآن",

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

    // Services List
    virtualEmployees: "موظفون افتراضيون",
    customerService247: "خدمة عملاء 24/7",
    multiLanguageSupport: "دعم متعدد اللغات",
    customizedSolutions: "حلول مخصصة",
    systemsIntegration: "تكامل مع أنظمة الشركة",
    privacyPolicy: "سياسة الخصوصية",

    // Contact Info
    contactLocation: "الرياض- المملكة العربية السعودية",
    footerDescription:
      "فريق عمل افتراضي بروح بشرية وذكاء اصطناعي متطور، يخدم عملاءك 24 ساعة بلغات متعددة، بدقة وسرعة، ويتأقلم مع أسلوب شركتك من أول يوم كأنه خبير في مجالك.",
    footerPromise: "نوفر وقتك، نقلل تكاليفك، ونرفع رضا عملاءك",

    // Error Messages
    connectionError: "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت",
    sendError: "حدث خطأ في الإرسال. حاول مرة أخرى",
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
  document.getElementById("pageTitle").textContent =
    translations[lang].pageTitle;

  // Update all translatable elements
  updateAllTranslations();

  // Update search results if they exist
  updateSearchResults();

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

  // Update title attributes
  const elementsWithTitle = document.querySelectorAll(
    "[data-en-title], [data-ar-title]"
  );
  elementsWithTitle.forEach((element) => {
    const key = currentLanguage === "en" ? "data-en-title" : "data-ar-title";
    const title = element.getAttribute(key);
    if (title) {
      element.setAttribute("title", title);
    }
  });
}

function updateSearchResults() {
  // Update search results elements if they exist
  const searchResultsTitle = document.getElementById("searchResultsTitle");
  const searchResultsCount = document.getElementById("searchResultsCount");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const emptyStateTitle = document.getElementById("emptyStateTitle");
  const emptyStateDesc = document.getElementById("emptyStateDesc");

  if (searchResultsTitle) {
    const searchTerm = new URLSearchParams(window.location.search).get(
      "search"
    );
    if (searchTerm) {
      searchResultsTitle.textContent = `${translations[currentLanguage].searchResultsTitle} "${searchTerm}"`;
    }
  }

  if (searchResultsCount) {
    // Extract count from existing text
    const countMatch = searchResultsCount.textContent.match(/\d+/);
    if (countMatch) {
      const count = parseInt(countMatch[0]);
      const articlesWord =
        currentLanguage === "ar"
          ? count === 1
            ? "مقال"
            : "مقالة"
          : count === 1
          ? "article"
          : "articles";

      searchResultsCount.textContent = translations[
        currentLanguage
      ].searchResultsCount
        .replace("{count}", count)
        .replace("{articles}", articlesWord);
    }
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
        ? "طلب خدمة مخصصة من فريق MyCalls"
        : "Custom service request from MyCalls team";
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

  const form = document.getElementById("serviceForm");
  if (form) {
    form.reset();
  }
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
    formData.append("page_source", "Blog Page");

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

// ===== SEARCH FUNCTIONALITY =====
function initializeSearch() {
  const searchForm = document.querySelector(".search-form");
  const searchInput = document.querySelector(".search-input");

  if (searchForm && searchInput) {
    // Enhanced search functionality
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        searchForm.submit();
      }
    });

    // Auto-focus and select text if there's a search query
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get("search");

    if (searchQuery && searchInput.value.trim()) {
      searchInput.focus();
      searchInput.select();
    }

    // Update placeholder based on current language
    updateSearchPlaceholder();
  }
}

function updateSearchPlaceholder() {
  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.placeholder = translations[currentLanguage].searchPlaceholder;
  }
}

// ===== BLOG CARDS ENHANCEMENT =====
function enhanceBlogCards() {
  document.querySelectorAll(".blog-card").forEach((card) => {
    // Keyboard accessibility
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        this.click();
      }
    });

    // Smooth hover effects
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });

    // Image error handling
    const img = card.querySelector(".blog-image img");
    if (img) {
      img.addEventListener("error", function () {
        this.src =
          "https://via.placeholder.com/400x220/00195e/ffffff?text=MyCalls+AI";
        this.alt = "MyCalls AI - Default Image";
      });

      // Smooth image loading
      img.addEventListener("load", function () {
        if (!this.complete) return;
        this.style.opacity = "0";
        this.style.transition = "opacity 0.3s ease";
        setTimeout(() => {
          this.style.opacity = "1";
        }, 50);
      });
    }
  });
}

// ===== PAGINATION ENHANCEMENT =====
function enhancePagination() {
  document.querySelectorAll(".pagination a").forEach((link) => {
    link.addEventListener("click", function (e) {
      // Add smooth transition effect
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);
    });
  });

  // Smooth scrolling to top when changing pages
  if (
    window.location.search.includes("page=") &&
    window.location.search.match(/page=(\d+)/)
  ) {
    const pageNum = window.location.search.match(/page=(\d+)/)[1];
    if (pageNum > 1) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }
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
    page: "blog",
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
    en: "Discover the latest developments in artificial intelligence and smart customer service with MyCalls AI - Your source for AI news and insights.",
    ar: "اكتشف أحدث التطورات في الذكاء الاصطناعي وخدمة العملاء الذكية مع MyCalls AI - مصدرك لأخبار ورؤى الذكاء الاصطناعي.",
  };

  const keywords = {
    en: "AI news, artificial intelligence blog, customer service AI, MyCalls space, tech articles, AI insights",
    ar: "أخبار الذكاء الاصطناعي، مدونة الذكاء الاصطناعي، خدمة العملاء بالذكاء الاصطناعي، مساحة مايكولز، مقالات تقنية",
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

        console.group("📊 Blog Page Performance Metrics");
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

// ===== PARALLAX AND ANIMATION EFFECTS =====
function initializeParallax() {
  // Enhanced parallax effect for floating shapes
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll(".floating-shape");

    shapes.forEach((shape, index) => {
      const speed = 0.3 + index * 0.1;
      shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

function initializeAnimations() {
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
    const blogCards = document.querySelectorAll(".blog-card");
    blogCards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(50px)";
      card.style.transition = "all 0.6s ease-out";
      observer.observe(card);
    });
  }, 100);
}

// ===== LAZY LOADING =====
function initializeLazyLoading() {
  // Performance optimization for images
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
          }
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      imageObserver.observe(img);
    });
  }
}

// ===== INITIALIZATION SEQUENCE =====
function initializeAdvancedFeatures() {
  trackPageView();
  checkOnlineStatus();
  enhanceFormValidation();
  initializeSearch();
  enhanceBlogCards();
  enhancePagination();
  initializeParallax();
  initializeAnimations();
  initializeLazyLoading();

  if (isMobileDevice()) {
    detectMobileGestures();
    optimizeMobileViewport();
  }

  updateMetaTags();
  monitorPerformance();

  console.log("🚀 MyCalls Blog page initialized successfully");
}

// ===== EVENT LISTENERS =====
document.addEventListener("DOMContentLoaded", function () {
  // Set initial language from localStorage or default to English
  switchLanguage(currentLanguage);

  // Language toggle event
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const newLang = currentLanguage === "en" ? "ar" : "en";
      switchLanguage(newLang);
      trackUserInteraction("language_change", {
        from: currentLanguage,
        to: newLang,
      });
    });
  }

  // Mobile menu toggle
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => {
      toggleMobileMenu();
      trackUserInteraction("mobile_menu_toggle");
    });
  }

  // Modal triggers
  const freeTrial = document.getElementById("freeTrial");
  if (freeTrial) {
    freeTrial.addEventListener("click", () => {
      openModal(translations[currentLanguage].tryFreeNow);
      trackUserInteraction("cta_click", {
        type: "free_trial",
        location: "header",
      });
    });
  }

  const freeTrialMobile = document.getElementById("freeTrialMobile");
  if (freeTrialMobile) {
    freeTrialMobile.addEventListener("click", () => {
      openModal(translations[currentLanguage].tryFreeNow);
      trackUserInteraction("cta_click", {
        type: "free_trial",
        location: "mobile_menu",
      });
    });
  }

  // Modal close events
  const serviceModal = document.getElementById("serviceModal");
  if (serviceModal) {
    serviceModal.addEventListener("click", closeModal);
  }

  // Modal close button
  const modalClose = document.querySelector(".modal-close");
  if (modalClose) {
    modalClose.addEventListener("click", (e) => {
      e.stopPropagation();
      closeModal();
    });
  }

  // Form submission
  const serviceForm = document.getElementById("serviceForm");
  if (serviceForm) {
    serviceForm.addEventListener("submit", submitForm);
  }

  // Mobile navigation close on item click
  document.querySelectorAll(".mobile-nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      const mobileNav = document.getElementById("mobileNav");
      const toggle = document.getElementById("mobileMenuToggle");

      if (mobileNav && toggle) {
        mobileNav.classList.remove("active");
        toggle.classList.remove("active");
        document.body.style.overflow = "auto";
      }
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
      if (mobileNav && mobileNav.classList.contains("active")) {
        mobileNav.classList.remove("active");
        if (toggle) toggle.classList.remove("active");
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
    if (header) {
      if (window.scrollY > 100) {
        header.style.background = "rgba(255, 255, 255, 0.98)";
        header.style.boxShadow = "0 4px 30px rgba(0, 25, 94, 0.15)";
      } else {
        header.style.background = "rgba(255, 255, 255, 0.95)";
        header.style.boxShadow = "0 2px 20px rgba(0, 25, 94, 0.1)";
      }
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
          const serviceModal = document.getElementById("serviceModal");
          if (serviceModal && serviceModal.classList.contains("active")) {
            closeModal();
          }
        }
      }
    }
  });

  // Window resize handler
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      const mobileNav = document.getElementById("mobileNav");
      const toggle = document.getElementById("mobileMenuToggle");

      if (mobileNav && toggle) {
        mobileNav.classList.remove("active");
        toggle.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    }
  });

  // Add loaded class to body
  document.body.classList.add("loaded");

  // Initialize accessibility enhancements
  enhanceModalAccessibility();

  // Add advanced features
  setTimeout(initializeAdvancedFeatures, 100);

  // Log successful initialization
  console.log(
    "Blog page loaded successfully with",
    document.querySelectorAll(".blog-card").length,
    "articles"
  );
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
const MYCALLS_BLOG_VERSION = "1.0.0";
const BUILD_DATE = "2025-01-27";

console.log(`
🚀 MyCalls Blog Page
📋 Version: ${MYCALLS_BLOG_VERSION}
📅 Build Date: ${BUILD_DATE}
🌐 Language Support: Arabic / English
📱 Responsive: Desktop, Tablet, Mobile
✨ Features: Multi-language, Search, Pagination, Form Handling
`);

// Export version info for debugging
window.MyCallsBlog = {
  version: MYCALLS_BLOG_VERSION,
  buildDate: BUILD_DATE,
  currentLanguage: () => currentLanguage,
  translations: translations,
  utils: {
    showNotification,
    formatPhoneNumber,
    isValidEmail,
    debounce,
    trackUserInteraction,
  },
  debug: {
    clearStorage: () => {
      localStorage.removeItem("mycalls_language");
      console.log("Storage cleared");
    },
    switchToArabic: () => switchLanguage("ar"),
    switchToEnglish: () => switchLanguage("en"),
    testNotification: (message, type) => showNotification(message, type),
    getPerformanceMetrics: () => {
      if ("performance" in window) {
        const navigation = performance.getEntriesByType("navigation")[0];
        return {
          loadTime: Math.round(navigation.loadEventEnd - navigation.fetchStart),
          domContentLoaded: Math.round(
            navigation.domContentLoadedEventEnd - navigation.fetchStart
          ),
          firstPaint: performance
            .getEntriesByType("paint")
            .find((p) => p.name === "first-paint")?.startTime,
        };
      }
      return null;
    },
  },
};

/* End of MyCalls Blog JavaScript File */
