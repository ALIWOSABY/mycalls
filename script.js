/* MyCalls AI - Complete JavaScript File */

/* ========================================
   GLOBAL VARIABLES AND STATE
======================================== */
let cart = [];
let hiredEmployees = [];
let currentAudio = null;
let hoverTimeout = null;
let audioProgress = null;
let currentLanguage = "en"; // Default language is English

/* ========================================
   LANGUAGE MANAGEMENT
======================================== */
function initializeLanguage() {
  // Get saved language from localStorage or default to English
  const savedLanguage = localStorage.getItem("mycalls-language") || "en";
  currentLanguage = savedLanguage;
  setLanguage(currentLanguage);
}

function toggleLanguage() {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";
  setLanguage(currentLanguage);
  localStorage.setItem("mycalls-language", currentLanguage);
}

function setLanguage(lang) {
  const html = document.documentElement;
  const langToggle = document.querySelector(".lang-text");

  if (lang === "ar") {
    html.setAttribute("lang", "ar");
    html.setAttribute("dir", "rtl");
    html.style.fontFamily = '"IBM Plex Sans Arabic", sans-serif';
    if (langToggle) langToggle.textContent = "English";
  } else {
    html.setAttribute("lang", "en");
    html.setAttribute("dir", "ltr");
    html.style.fontFamily = '"Inter", sans-serif';
    if (langToggle) langToggle.textContent = "العربية";
  }

  updateAllTexts();
}

function updateAllTexts() {
  const translatableElements = document.querySelectorAll(".translatable");

  translatableElements.forEach((element) => {
    const englishText = element.getAttribute("data-en");
    const arabicText = element.getAttribute("data-ar");

    if (currentLanguage === "ar" && arabicText) {
      element.textContent = arabicText;
    } else if (currentLanguage === "en" && englishText) {
      element.textContent = englishText;
    }
  });

  // Update page title
  const title = document.title;
  const titleElement = document.querySelector("title");
  if (titleElement) {
    const englishTitle = titleElement.getAttribute("data-en");
    const arabicTitle = titleElement.getAttribute("data-ar");

    if (currentLanguage === "ar" && arabicTitle) {
      document.title = arabicTitle;
    } else if (currentLanguage === "en" && englishTitle) {
      document.title = englishTitle;
    }
  }

  // Update form placeholders
  updateFormPlaceholders();
}

function updateFormPlaceholders() {
  const inputs = document.querySelectorAll("input[placeholder]");
  inputs.forEach((input) => {
    const name = input.getAttribute("name");
    if (name) {
      const placeholders = {
        en: {
          companyName: "Your Company Name",
          phone: "+966xxxxxxxxx",
          email: "example@company.com",
          contactPerson: "Your Full Name",
          jobTitle: "Manager, Director, etc.",
        },
        ar: {
          companyName: "اسم شركتك",
          phone: "+966xxxxxxxxx",
          email: "example@company.com",
          contactPerson: "اسمك الكامل",
          jobTitle: "مدير، مسؤول، إلخ",
        },
      };

      if (
        placeholders[currentLanguage] &&
        placeholders[currentLanguage][name]
      ) {
        input.placeholder = placeholders[currentLanguage][name];
      }
    }
  });
}

/* ========================================
   MOBILE MENU MANAGEMENT
======================================== */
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

function closeMobileMenu() {
  const mobileNav = document.getElementById("mobileNav");
  const toggle = document.querySelector(".mobile-menu-toggle");

  mobileNav.classList.remove("active");
  toggle.classList.remove("active");
  document.body.style.overflow = "auto";
}

/* ========================================
   EMPLOYEE DATA MANAGEMENT
======================================== */
function getEmployeeData(employeeId) {
  const card = document.querySelector(`[data-employee*='"id": ${employeeId}']`);
  if (!card) return null;

  try {
    return JSON.parse(card.dataset.employee);
  } catch (e) {
    console.error("Error parsing employee data:", e);
    return null;
  }
}

function getLocalizedText(textObj) {
  if (typeof textObj === "string") return textObj;
  return textObj[currentLanguage] || textObj.en || textObj.ar || "";
}

/* ========================================
   TEAM INTERACTION FUNCTIONS
======================================== */
function showHoverDetails(employeeId) {
  if (window.innerWidth <= 768) return;

  const employeeData = getEmployeeData(employeeId);
  if (!employeeData) return;

  const panel = document.getElementById("hoverDetailsPanel");

  if (hoverTimeout) {
    clearTimeout(hoverTimeout);
  }

  document.getElementById("hoverDetailsName").textContent = getLocalizedText(
    employeeData.name
  );
  document.getElementById("hoverDetailsRole").textContent = getLocalizedText(
    employeeData.role
  );
  document.getElementById("hoverDetailsDescription").textContent =
    getLocalizedText(employeeData.description);
  document.getElementById(
    "hoverDetailsAvatar"
  ).style.backgroundImage = `url('${employeeData.image}')`;

  const hireBtn = document.getElementById("hoverDetailsHireBtn");
  const addBtn = document.getElementById("hoverDetailsAddBtn");
  const audioBtn = document.getElementById("hoverDetailsAudioBtn");

  hireBtn.onclick = () => {
    hideHoverDetails();
    toggleHire(
      employeeId,
      `${getLocalizedText(employeeData.name)} - ${getLocalizedText(
        employeeData.role
      )}`
    );
  };

  addBtn.onclick = () => {
    hideHoverDetails();
    toggleAddToCart(employeeId);
  };

  audioBtn.onclick = () => {
    hideHoverDetails();
    openAudioModal(employeeId);
  };

  updateHoverButtonStates(employeeId, hireBtn, addBtn);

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

function updateHoverButtonStates(employeeId, hireBtn, addBtn) {
  const isHired = hiredEmployees.includes(employeeId);
  const isInCart = cart.find((item) => item.id === employeeId);

  if (isHired) {
    hireBtn.textContent = currentLanguage === "ar" ? "تم التوظيف ✓" : "Hired ✓";
    hireBtn.style.background = "linear-gradient(135deg, #4caf50, #45a049)";
  } else {
    hireBtn.textContent = currentLanguage === "ar" ? "وظف الآن" : "Hire Now";
    hireBtn.style.background = "linear-gradient(135deg, #00195e, #004cb7)";
  }

  if (isInCart) {
    addBtn.textContent =
      currentLanguage === "ar" ? "إزالة من الفريق" : "Remove from Team";
    addBtn.style.background = "linear-gradient(135deg, #ff4757, #ff3838)";
  } else {
    addBtn.textContent =
      currentLanguage === "ar" ? "أضف للفريق" : "Add to Team";
    addBtn.style.background = "linear-gradient(135deg, #4caf50, #45a049)";
  }
}

function showMobileDetails(employeeId) {
  const employeeData = getEmployeeData(employeeId);
  if (!employeeData) return;

  document.getElementById("mobileDetailsName").textContent = getLocalizedText(
    employeeData.name
  );
  document.getElementById("mobileDetailsRole").textContent = getLocalizedText(
    employeeData.role
  );
  document.getElementById("mobileDetailsDescription").textContent =
    getLocalizedText(employeeData.description);
  document.getElementById(
    "mobileDetailsAvatar"
  ).style.backgroundImage = `url('${employeeData.image}')`;

  const hireBtn = document.getElementById("mobileDetailsHireBtn");
  const addBtn = document.getElementById("mobileDetailsAddBtn");

  hireBtn.onclick = () => {
    closeMobileDetails();
    toggleHire(
      employeeId,
      `${getLocalizedText(employeeData.name)} - ${getLocalizedText(
        employeeData.role
      )}`
    );
  };

  addBtn.onclick = () => {
    closeMobileDetails();
    toggleAddToCart(employeeId);
  };

  updateMobileButtonStates(employeeId, hireBtn, addBtn);

  document.getElementById("mobileDetailsModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeMobileDetails() {
  document.getElementById("mobileDetailsModal").classList.remove("active");
  document.body.style.overflow = "auto";
}

function updateMobileButtonStates(employeeId, hireBtn, addBtn) {
  const isHired = hiredEmployees.includes(employeeId);
  const isInCart = cart.find((item) => item.id === employeeId);

  if (isHired) {
    hireBtn.textContent = currentLanguage === "ar" ? "تم التوظيف ✓" : "Hired ✓";
    hireBtn.classList.add("hired");
  } else {
    hireBtn.textContent = currentLanguage === "ar" ? "وظف الآن" : "Hire Now";
    hireBtn.classList.remove("hired");
  }

  if (isInCart) {
    addBtn.textContent =
      currentLanguage === "ar" ? "إزالة من الفريق" : "Remove from Team";
    addBtn.classList.add("remove");
  } else {
    addBtn.textContent =
      currentLanguage === "ar" ? "أضف للفريق" : "Add to Team";
    addBtn.classList.remove("remove");
  }
}

/* ========================================
   HIRE AND CART MANAGEMENT
======================================== */
function toggleHire(employeeId, serviceName) {
  const hireBtn = document.getElementById(`hire-btn-${employeeId}`);
  const isHired = hiredEmployees.includes(employeeId);

  if (isHired) {
    hiredEmployees = hiredEmployees.filter((id) => id !== employeeId);
    hireBtn.textContent = currentLanguage === "ar" ? "وظف الآن" : "Hire Now";
    hireBtn.classList.remove("hired");

    if (cart.find((item) => item.id === employeeId)) {
      toggleAddToCart(employeeId);
    }

    showNotification(
      currentLanguage === "ar" ? "تم إلغاء التوظيف" : "Hiring cancelled",
      "info"
    );
  } else {
    hiredEmployees.push(employeeId);
    hireBtn.textContent = currentLanguage === "ar" ? "تم التوظيف ✓" : "Hired ✓";
    hireBtn.classList.add("hired");

    if (!cart.find((item) => item.id === employeeId)) {
      toggleAddToCart(employeeId);
    }

    setTimeout(() => {
      openModal("hire", serviceName);
    }, 500);
  }
}

function toggleAddToCart(employeeId) {
  const employeeData = getEmployeeData(employeeId);
  if (!employeeData) return;

  const addBtn = document.getElementById(`add-btn-${employeeId}`);
  const existingIndex = cart.findIndex((item) => item.id === employeeId);

  if (existingIndex !== -1) {
    cart.splice(existingIndex, 1);
    addBtn.textContent =
      currentLanguage === "ar" ? "أضف للفريق" : "Add to Team";
    addBtn.classList.remove("remove");

    const hiredIndex = hiredEmployees.findIndex((id) => id === employeeId);
    if (hiredIndex !== -1) {
      hiredEmployees.splice(hiredIndex, 1);
      const hireBtn = document.getElementById(`hire-btn-${employeeId}`);
      if (hireBtn) {
        hireBtn.textContent =
          currentLanguage === "ar" ? "وظف الآن" : "Hire Now";
        hireBtn.classList.remove("hired");
      }
    }

    updateCartCount();
    showNotification(
      currentLanguage === "ar"
        ? `تم إزالة ${getLocalizedText(employeeData.name)} من فريقك`
        : `${getLocalizedText(employeeData.name)} removed from your team`,
      "info"
    );
  } else {
    cart.push(employeeData);
    addBtn.textContent =
      currentLanguage === "ar" ? "إزالة من الفريق" : "Remove from Team";
    addBtn.classList.add("remove");
    updateCartCount();
    showNotification(
      currentLanguage === "ar"
        ? `تم إضافة ${getLocalizedText(employeeData.name)} إلى فريقك بنجاح!`
        : `${getLocalizedText(
            employeeData.name
          )} added to your team successfully!`,
      "success"
    );
  }
}

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

/* ========================================
   CART MODAL MANAGEMENT
======================================== */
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
        <h3>${
          currentLanguage === "ar" ? "فريقك فارغ" : "Your team is empty"
        }</h3>
        <p>${
          currentLanguage === "ar"
            ? "ابدأ بإضافة الموظفين الذين تحتاجهم لفريقك"
            : "Start by adding the employees you need for your team"
        }</p>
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
        <div class="cart-item-name">${getLocalizedText(employee.name)}</div>
        <div class="cart-item-role">${getLocalizedText(employee.role)}</div>
        <div class="cart-item-description">${getLocalizedText(
          employee.description
        )}</div>
        <div class="audio-player">
          <button class="play-btn" onclick="playEmployeeVoice('${getLocalizedText(
            employee.name
          )}')">▶️</button>
          <div class="audio-info">
            <div class="audio-title">${
              currentLanguage === "ar" ? "استمع لصوت" : "Listen to"
            } ${getLocalizedText(employee.name)}</div>
            <div class="audio-duration">${
              currentLanguage === "ar"
                ? "عينة صوتية - 30 ثانية"
                : "Audio sample - 30 seconds"
            }</div>
          </div>
        </div>
      </div>
      <button class="cart-item-remove" onclick="toggleAddToCart(${
        employee.id
      })">
        ${currentLanguage === "ar" ? "إزالة" : "Remove"}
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
    .map((emp) => getLocalizedText(emp.name))
    .join("، ");
  const employeeRoles = cart
    .map((emp) => getLocalizedText(emp.role))
    .join("، ");

  closeCartModal();

  setTimeout(() => {
    openModal("team", { employees: employeeNames, roles: employeeRoles });
  }, 300);
}

/* ========================================
   AUDIO FUNCTIONALITY
======================================== */
function openAudioModal(employeeId) {
  const employeeData = getEmployeeData(employeeId);
  if (!employeeData) return;

  document.getElementById("audioModalName").textContent = getLocalizedText(
    employeeData.name
  );
  document.getElementById("audioModalRole").textContent = getLocalizedText(
    employeeData.role
  );
  document.getElementById("audioModalDescription").textContent =
    getLocalizedText(employeeData.description);
  document.getElementById(
    "audioModalAvatar"
  ).style.backgroundImage = `url('${employeeData.image}')`;

  document.getElementById("audioServiceTitle").textContent = `${
    currentLanguage === "ar"
      ? "🎧 طلب تجربة صوتية -"
      : "🎧 Audio Experience Request -"
  } ${getLocalizedText(employeeData.name)}`;
  document.getElementById("audioServiceDescription").textContent =
    getLocalizedText(employeeData.description);
  document.getElementById("audioServiceType").value = `${
    currentLanguage === "ar"
      ? "طلب تجربة صوتية -"
      : "Audio Experience Request -"
  } ${getLocalizedText(employeeData.name)} (${getLocalizedText(
    employeeData.role
  )})`;

  const audioPlayer = document.getElementById("audioPlayer");
  audioPlayer.src = employeeData.audio || "audio/beep.mp3";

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
      currentLanguage === "ar" ? "انتهى التشغيل" : "Playback ended";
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
    showNotification(
      currentLanguage === "ar"
        ? "لا يمكن تشغيل الملف الصوتي"
        : "Cannot play audio file",
      "error"
    );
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
        showNotification(
          currentLanguage === "ar"
            ? "لا يمكن تشغيل الملف الصوتي"
            : "Cannot play audio file",
          "error"
        );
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
    currentLanguage === "ar" ? "اضغط للاستماع" : "Click to listen";
  document.getElementById("audioProgressBar").style.width = "0%";
  document.getElementById("currentTime").textContent = "0:00";
  document.getElementById("totalTime").textContent = "0:00";
}

function playEmployeeVoice(employeeName) {
  playExperience(employeeName);
}

function playExperience(employeeName) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }

  try {
    const audio = new Audio("audio/beep.mp3");

    audio.addEventListener("loadstart", () => {
      showNotification(
        currentLanguage === "ar"
          ? `🎧 جاري تحميل تجربة ${employeeName}...`
          : `🎧 Loading ${employeeName}'s experience...`,
        "info"
      );
    });

    audio.addEventListener("canplay", () => {
      showNotification(
        currentLanguage === "ar"
          ? `🎵 يتم تشغيل تجربة ${employeeName}`
          : `🎵 Playing ${employeeName}'s experience`,
        "success"
      );
    });

    audio.addEventListener("ended", () => {
      showNotification(
        currentLanguage === "ar"
          ? `انتهت التجربة الصوتية لـ ${employeeName}`
          : `${employeeName}'s audio experience ended`,
        "success"
      );
      currentAudio = null;
    });

    audio.addEventListener("error", (e) => {
      console.error("Audio error:", e);
      showNotification(
        currentLanguage === "ar"
          ? `⚠️ لا يمكن تشغيل الملف الصوتي حالياً. جاري محاكاة التجربة...`
          : `⚠️ Cannot play audio file currently. Simulating experience...`,
        "warning"
      );

      setTimeout(() => {
        showNotification(
          currentLanguage === "ar"
            ? `انتهت التجربة الصوتية لـ ${employeeName}`
            : `${employeeName}'s audio experience ended`,
          "success"
        );
      }, 3000);
    });

    currentAudio = audio;
    audio.play().catch((error) => {
      console.error("Playback error:", error);
      showNotification(
        currentLanguage === "ar"
          ? `⚠️ لا يمكن تشغيل الملف الصوتي حالياً. جاري محاكاة التجربة...`
          : `⚠️ Cannot play audio file currently. Simulating experience...`,
        "warning"
      );

      setTimeout(() => {
        showNotification(
          currentLanguage === "ar"
            ? `انتهت التجربة الصوتية لـ ${employeeName}`
            : `${employeeName}'s audio experience ended`,
          "success"
        );
      }, 3000);
    });
  } catch (error) {
    console.error("Audio creation error:", error);
    showNotification(
      currentLanguage === "ar"
        ? `🎧 جاري تشغيل تجربة صوتية لـ ${employeeName}...`
        : `🎧 Playing audio experience for ${employeeName}...`,
      "info"
    );

    setTimeout(() => {
      showNotification(
        currentLanguage === "ar"
          ? `انتهت التجربة الصوتية لـ ${employeeName}`
          : `${employeeName}'s audio experience ended`,
        "success"
      );
    }, 3000);
  }
}

/* ========================================
   MODAL MANAGEMENT
======================================== */
function openModal(type, data = null) {
  const modal = document.getElementById("serviceModal");
  const serviceInfo = modal.querySelector(".service-info");
  let serviceTitle = "";
  let serviceDescription = "";

  switch (type) {
    case "free-trial":
      serviceTitle =
        currentLanguage === "ar" ? "🎯 تجربة مجانية" : "🎯 Free Trial";
      serviceDescription =
        currentLanguage === "ar"
          ? "اختبر قوة الذكاء الاصطناعي مع فريقنا بدون أي التزام مالي"
          : "Test the power of AI with our team without any financial commitment";
      break;

    case "consultation":
      serviceTitle =
        currentLanguage === "ar" ? "💬 استشارة مجانية" : "💬 Free Consultation";
      serviceDescription =
        currentLanguage === "ar"
          ? "جلسة استشارية شخصية لتحديد احتياجاتك وأفضل الحلول"
          : "Personal consultation session to determine your needs and best solutions";
      break;

    case "team":
      serviceTitle =
        currentLanguage === "ar" ? "👥 فريقك المختار" : "👥 Your Selected Team";
      if (data && data.employees) {
        serviceDescription = `
          <div style="background: white; padding: 15px; border-radius: 10px; margin-bottom: 10px;">
            <p style="color: #666; margin-bottom: 10px;"><strong>${
              currentLanguage === "ar" ? "الموظفين:" : "Employees:"
            }</strong> ${data.employees}</p>
            <p style="color: #666;"><strong>${
              currentLanguage === "ar" ? "التخصصات:" : "Specializations:"
            }</strong> ${data.roles}</p>
          </div>
          <p style="color: #666;">${
            currentLanguage === "ar"
              ? "املأ النموذج أدناه لبدء العمل مع فريقك الجديد"
              : "Fill out the form below to start working with your new team"
          }</p>
        `;
      }
      break;

    case "hire":
      if (typeof data === "string") {
        const parts = data.split(" - ");
        serviceTitle = `${currentLanguage === "ar" ? "👨‍💼" : "👨‍💼"} ${
          parts[0]
        } - ${parts[1]}`;
        serviceDescription =
          currentLanguage === "ar"
            ? "املأ النموذج أدناه لبدء العمل مع الموظف الجديد"
            : "Fill out the form below to start working with the new employee";
      }
      break;

    default:
      serviceTitle = currentLanguage === "ar" ? "طلب خدمة" : "Service Request";
      serviceDescription =
        currentLanguage === "ar"
          ? "سيتم تحديد معلومات الخدمة هنا"
          : "Service information will be determined here";
  }

  serviceInfo.innerHTML = `
    <h3 class="service-title">${serviceTitle}</h3>
    <p class="service-description">${serviceDescription}</p>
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

/* ========================================
   FORM SUBMISSION
======================================== */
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

    const serviceInfo = document.querySelector("#serviceModal .service-info");
    const serviceTitle =
      serviceInfo.querySelector("h3")?.textContent || "General Service";
    formData.append("service_type", serviceTitle);

    if (cart.length > 0) {
      const selectedEmployees = cart
        .map(
          (emp) =>
            `${getLocalizedText(emp.name)} (${getLocalizedText(emp.role)})`
        )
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
        showSuccessMessage();
      }, 300);

      if (cart.length > 0) {
        cart.forEach((emp) => {
          const addBtn = document.getElementById(`add-btn-${emp.id}`);
          const hireBtn = document.getElementById(`hire-btn-${emp.id}`);

          if (addBtn) {
            addBtn.textContent =
              currentLanguage === "ar" ? "أضف للفريق" : "Add to Team";
            addBtn.classList.remove("remove");
          }

          if (hireBtn) {
            hireBtn.textContent =
              currentLanguage === "ar" ? "وظف الآن" : "Hire Now";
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
          : "Error sending request. Please try again",
        "error"
      );
      console.error("Formspree error:", data);
    }
  } catch (error) {
    console.error("Form submission error:", error);
    showNotification(
      currentLanguage === "ar"
        ? "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت"
        : "Connection error. Please check your internet connection",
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
        showSuccessMessage();
      }, 300);

      event.target.reset();
    } else {
      const data = await response.json();
      showNotification(
        currentLanguage === "ar"
          ? "حدث خطأ في الإرسال. حاول مرة أخرى"
          : "Error sending request. Please try again",
        "error"
      );
      console.error("Formspree error:", data);
    }
  } catch (error) {
    console.error("Audio form submission error:", error);
    showNotification(
      currentLanguage === "ar"
        ? "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت"
        : "Connection error. Please check your internet connection",
      "error"
    );
  }

  btnText.style.display = "inline";
  spinner.style.display = "none";
  submitBtn.disabled = false;
}

/* ========================================
   NOTIFICATION SYSTEM
======================================== */
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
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
    transform: translateX(400px);
    transition: transform 0.3s ease;
    max-width: 300px;
    font-size: 14px;
    line-height: 1.4;
  `;

  if (currentLanguage === "ar") {
    notification.style.right = "auto";
    notification.style.left = "20px";
    notification.style.transform = "translateX(-400px)";
  }

  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  setTimeout(() => {
    notification.style.transform =
      currentLanguage === "ar" ? "translateX(-400px)" : "translateX(400px)";
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 4000);
}

function showSuccessMessage() {
  const successMsg = document.getElementById("successMessage");
  if (successMsg) {
    successMsg.style.display = "block";
    setTimeout(() => {
      successMsg.style.display = "none";
    }, 5000);
  }
}

/* ========================================
   SCROLL AND ANIMATION EFFECTS
======================================== */
function initializeScrollEffects() {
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

  // Floating shapes parallax effect
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll(".floating-shape");

    shapes.forEach((shape, index) => {
      const speed = 0.3 + index * 0.1;
      shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

function initializeIntersectionObserver() {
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

  const teamCards = document.querySelectorAll(".team-card");
  teamCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
  });

  const valueCards = document.querySelectorAll(".value-card");
  valueCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
  });
}

/* ========================================
   EVENT LISTENERS AND INITIALIZATION
======================================== */
function initializeEventListeners() {
  // Mobile menu navigation items
  document.querySelectorAll(".mobile-nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  // Hover details panel events
  const hoverPanel = document.getElementById("hoverDetailsPanel");
  if (hoverPanel) {
    hoverPanel.addEventListener("mouseenter", () => {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout);
      }
    });

    hoverPanel.addEventListener("mouseleave", () => {
      hideHoverDetails();
    });
  }

  // Phone number formatting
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

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeCartModal();
      closeMobileDetails();
      closeAudioModal();
      hideHoverDetails();
      closeMobileMenu();
    }
  });

  // Window resize handler
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
      hideHoverDetails();
    }
  });

  // Touch events for mobile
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
            document.getElementById("cartModal").classList.contains("active")
          ) {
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
}

/* ========================================
   BACKGROUND MANAGEMENT
======================================== */
function initializeBackground() {
  // Remove water background elements
  const waterElements = document.querySelectorAll(".background-water");
  waterElements.forEach((el) => el.remove());

  // Force gradient background
  document.body.style.background =
    "linear-gradient(135deg, #00195e 0%, #004cb7 50%, #31abfd 100%) !important";
  document.body.style.backgroundAttachment = "fixed !important";

  // iOS Safari fix
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  if (isIOS) {
    document.body.style.backgroundAttachment = "scroll";
    document.body.style.webkitBackfaceVisibility = "hidden";
    document.body.style.webkitTransform = "translate3d(0,0,0)";
  }
}

/* ========================================
   PERFORMANCE OPTIMIZATION
======================================== */
function initializePerformance() {
  // Lazy load images
  const images = document.querySelectorAll("img[data-src]");
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));

  // Performance monitoring
  if ("performance" in window) {
    window.addEventListener("load", () => {
      const perfData = performance.getEntriesByType("navigation")[0];
      console.log(
        "Page load time:",
        perfData.loadEventEnd - perfData.loadEventStart,
        "ms"
      );
    });
  }
}

/* ========================================
   MAIN INITIALIZATION
======================================== */
function initialize() {
  initializeLanguage();
  initializeBackground();
  initializeEventListeners();
  initializeScrollEffects();
  initializePerformance();
  updateCartCount();

  // Mark body as loaded for CSS transitions
  document.body.classList.add("loaded");
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", initialize);

// Initialize when window is fully loaded
window.addEventListener("load", () => {
  initializeIntersectionObserver();
});

/* ========================================
   GLOBAL FUNCTIONS FOR HTML ONCLICK EVENTS
======================================== */
// These functions need to be globally accessible for onclick handlers in HTML
window.toggleMobileMenu = toggleMobileMenu;
window.toggleLanguage = toggleLanguage;
window.openModal = openModal;
window.closeModal = closeModal;
window.openCartModal = openCartModal;
window.closeCartModal = closeCartModal;
window.openAudioModal = openAudioModal;
window.closeAudioModal = closeAudioModal;
window.showMobileDetails = showMobileDetails;
window.closeMobileDetails = closeMobileDetails;
window.showHoverDetails = showHoverDetails;
window.hideHoverDetails = hideHoverDetails;
window.toggleHire = toggleHire;
window.toggleAddToCart = toggleAddToCart;
window.proceedToCheckout = proceedToCheckout;
window.toggleAudioPlayback = toggleAudioPlayback;
window.playEmployeeVoice = playEmployeeVoice;
window.submitForm = submitForm;
window.submitAudioForm = submitAudioForm;
