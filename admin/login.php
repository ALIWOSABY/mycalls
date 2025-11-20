<?php
require_once 'auth.php';

// معالجة تسجيل الخروج أولاً قبل أي شيء آخر
if (isset($_GET['logout'])) {
    logoutAdmin();
    exit;
}

// معالجة رسائل النجاح
$success = '';
if (isset($_GET['message'])) {
    $success = htmlspecialchars($_GET['message']);
}

// إذا كان المدير مسجل دخول بالفعل، إعادة توجيه
if (isAdminLoggedIn()) {
    header("Location: index.php");
    exit;
}

$error = '';

// معالجة تسجيل الدخول
if ($_POST) {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    if (empty($username) || empty($password)) {
        $error = 'يرجى إدخال اسم المستخدم وكلمة المرور';
    } else {
        if (loginAdmin($username, $password)) {
            header("Location: index.php");
            exit;
        } else {
            $error = 'اسم المستخدم أو كلمة المرور غير صحيحة';
        }
    }
}
?>

<!DOCTYPE html>
<html lang="ar" dir="rtl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes, maximum-scale=5.0">
    <title>تسجيل الدخول - إدارة مدونة MyCalls AI</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'IBM Plex Sans Arabic', sans-serif;
            background: linear-gradient(135deg, #00195e 0%, #004cb7 50%, #31abfd 100%);
            background-attachment: fixed;
            background-size: 100% 100%;
            background-repeat: no-repeat;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 1rem;
            overflow-x: hidden;
        }

        /* حل مشكلة iOS */
        @media screen and (-webkit-min-device-pixel-ratio: 1) {
            body {
                background-attachment: scroll !important;
                -webkit-background-size: cover !important;
                background-size: cover !important;
            }
        }

        /* Background Effects - مثبت */
        body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background:
                radial-gradient(circle at 20% 80%, rgba(49, 171, 253, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(0, 76, 183, 0.1) 0%, transparent 50%);
            animation: float 8s ease-in-out infinite;
            z-index: -1;
        }

        @keyframes float {

            0%,
            100% {
                transform: translate(0px, 0px) rotate(0deg);
            }

            50% {
                transform: translate(15px, -10px) rotate(90deg);
            }
        }

        /* Login Container - مثبت بالكامل */
        .login-container {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(25px);
            padding: 2rem;
            border-radius: 20px;
            box-shadow:
                0 20px 40px rgba(0, 25, 94, 0.2),
                0 10px 25px rgba(0, 76, 183, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.3);
            width: 100%;
            max-width: 450px;
            position: relative;
            z-index: 10;
            /* منع الحركة */
            transform: translate3d(0, 0, 0);
            -webkit-transform: translate3d(0, 0, 0);
            will-change: auto;
        }

        .login-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #00195e, #004cb7, #31abfd);
            border-radius: 20px 20px 0 0;
        }

        /* Header Section */
        .login-header {
            text-align: center;
            margin-bottom: 2rem;
        }

        .company-logo {
            width: 150px;
            height: auto;
            margin: 0 auto 1.5rem;
            filter: drop-shadow(0 4px 12px rgba(0, 25, 94, 0.2));
            transition: transform 0.3s ease;
        }

        .company-logo:hover {
            transform: scale(1.02);
        }

        .login-title {
            font-size: 1.8rem;
            font-weight: 700;
            color: #00195e;
            margin-bottom: 0.5rem;
        }

        .login-subtitle {
            color: #6c757d;
            font-size: 1rem;
            font-weight: 400;
            margin-bottom: 0.8rem;
        }

        .admin-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: linear-gradient(135deg, #00195e, #004cb7);
            color: white;
            padding: 0.5rem 1.2rem;
            border-radius: 25px;
            font-size: 0.9rem;
            font-weight: 600;
        }

        /* Messages */
        .message {
            padding: 1rem 1.2rem;
            border-radius: 12px;
            margin-bottom: 1.5rem;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 0.8rem;
            font-size: 0.95rem;
        }

        .message-error {
            background: linear-gradient(135deg, #fef2f2, #fee2e2);
            color: #dc2626;
            border: 1px solid #fecaca;
        }

        .message-success {
            background: linear-gradient(135deg, #f0fdf4, #dcfce7);
            color: #16a34a;
            border: 1px solid #bbf7d0;
        }

        /* Form Styling */
        .form-group {
            margin-bottom: 1.5rem;
        }

        .form-label {
            display: block;
            margin-bottom: 0.8rem;
            font-weight: 600;
            color: #374151;
            font-size: 1rem;
        }

        .form-input {
            width: 100%;
            padding: 1.2rem 1.5rem;
            border: 2px solid #e5e7eb;
            border-radius: 15px;
            font-size: 16px;
            /* منع التكبير في iOS */
            font-family: inherit;
            transition: all 0.3s ease;
            background: rgba(255, 255, 255, 0.95);
            -webkit-appearance: none;
            appearance: none;
        }

        .form-input:focus {
            outline: none;
            border-color: #00195e;
            background: white;
            box-shadow: 0 0 0 3px rgba(0, 25, 94, 0.1);
            transform: translateY(-1px);
        }

        .form-input::placeholder {
            color: #9ca3af;
            font-size: 0.95rem;
        }

        /* Password Input Container */
        .password-input-container {
            position: relative;
        }

        .password-toggle {
            position: absolute;
            left: 1.2rem;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            cursor: pointer;
            color: #9ca3af;
            font-size: 1.1rem;
            transition: all 0.3s ease;
            padding: 0.5rem;
        }

        .password-toggle:hover {
            color: #00195e;
        }

        /* Login Button */
        .login-btn {
            width: 100%;
            background: linear-gradient(135deg, #00195e, #004cb7);
            color: white;
            padding: 1.3rem 2rem;
            border: none;
            border-radius: 15px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
            margin-top: 0.8rem;
            box-shadow: 0 4px 15px rgba(0, 25, 94, 0.3);
        }

        .login-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0, 25, 94, 0.4);
        }

        .login-btn:active {
            transform: translateY(0px);
        }

        /* Loading State */
        .login-btn.loading {
            pointer-events: none;
            background: linear-gradient(135deg, #6b7280, #9ca3af);
        }

        .login-btn.loading::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 20px;
            height: 20px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-top: 2px solid white;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            from {
                transform: translate(-50%, -50%) rotate(0deg);
            }

            to {
                transform: translate(-50%, -50%) rotate(360deg);
            }
        }

        .login-btn.loading span {
            opacity: 0;
        }

        /* Footer Links */
        .login-footer {
            text-align: center;
            margin-top: 2rem;
            padding-top: 1.8rem;
            border-top: 1px solid rgba(229, 231, 235, 0.6);
        }

        .back-to-site {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            color: #6b7280;
            text-decoration: none;
            font-size: 1rem;
            font-weight: 500;
            transition: all 0.3s ease;
            padding: 0.8rem 1.5rem;
            border-radius: 12px;
        }

        .back-to-site:hover {
            color: #00195e;
            background: rgba(0, 25, 94, 0.05);
        }

        /* Security Notice */
        .security-notice {
            background: linear-gradient(135deg, rgba(49, 171, 253, 0.08), rgba(0, 76, 183, 0.05));
            border: 1px solid rgba(49, 171, 253, 0.2);
            border-radius: 12px;
            padding: 1.2rem;
            margin-top: 1.5rem;
            text-align: center;
            font-size: 0.9rem;
            color: #00195e;
            font-weight: 500;
        }

        .security-notice i {
            margin-left: 0.5rem;
            color: #31abfd;
        }

        /* Animation for container */
        .login-container {
            animation: containerFadeIn 0.6s ease-out;
        }

        @keyframes containerFadeIn {
            from {
                opacity: 0;
                transform: translateY(20px) scale(0.98);
            }

            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        /* Responsive Design - Mobile First */

        /* Extra Small Devices (phones, less than 576px) */
        @media (max-width: 575.98px) {
            body {
                padding: 0.8rem;
                align-items: flex-start;
                padding-top: 2rem;
            }

            .login-container {
                padding: 1.8rem 1.5rem;
                max-width: 100%;
                border-radius: 18px;
                /* منع أي حركة */
                position: static;
                transform: none;
                -webkit-transform: none;
                will-change: auto;
            }

            .company-logo {
                width: 150px;
                margin-bottom: 1.2rem;
            }

            .login-title {
                font-size: 1.6rem;
                margin-bottom: 0.4rem;
            }

            .login-subtitle {
                font-size: 0.95rem;
                margin-bottom: 0.6rem;
            }

            .admin-badge {
                font-size: 0.85rem;
                padding: 0.45rem 1rem;
            }

            .form-input {
                padding: 1.1rem 1.3rem;
                font-size: 16px;
                /* منع التكبير */
                border-radius: 12px;
            }

            .password-toggle {
                left: 1rem;
                font-size: 1rem;
            }

            .login-btn {
                padding: 1.2rem;
                font-size: 1rem;
                border-radius: 12px;
            }

            .message {
                padding: 1rem;
                font-size: 0.9rem;
                border-radius: 10px;
            }

            .security-notice {
                margin-top: 1.2rem;
                padding: 1rem;
                font-size: 0.85rem;
                border-radius: 10px;
            }

            .login-footer {
                margin-top: 1.5rem;
                padding-top: 1.5rem;
            }

            .back-to-site {
                font-size: 0.9rem;
                padding: 0.7rem 1.2rem;
            }
        }

        /* Small Devices (landscape phones, 576px and up) */
        @media (min-width: 576px) and (max-width: 767.98px) {
            body {
                padding: 1rem;
                padding-top: 2.5rem;
            }

            .login-container {
                padding: 2rem 1.8rem;
                max-width: 420px;
            }

            .company-logo {
                width: 150px;
                margin-bottom: 1.4rem;
            }

            .login-title {
                font-size: 1.7rem;
            }

            .form-input {
                padding: 1.15rem 1.4rem;
                font-size: 16px;
            }

            .login-btn {
                padding: 1.25rem;
                font-size: 1.05rem;
            }
        }

        /* Medium Devices (tablets, 768px and up) */
        @media (min-width: 768px) and (max-width: 991.98px) {
            body {
                padding: 1.5rem;
                padding-top: 3rem;
            }

            .login-container {
                padding: 2.2rem 2rem;
                max-width: 430px;
            }

            .company-logo {
                width: 150px;
                margin-bottom: 1.5rem;
            }
        }

        /* Large Devices (desktops, 992px and up) */
        @media (min-width: 992px) {
            body {
                padding: 2rem;
            }

            .login-container {
                padding: 2.5rem;
                max-width: 450px;
            }

            .company-logo {
                width: 150px;
                margin-bottom: 1.8rem;
            }
        }

        /* Short screens */
        @media (max-height: 700px) {
            body {
                align-items: flex-start;
                padding-top: 1.5rem;
            }

            .login-container {
                padding: 1.5rem;
                margin: 0 auto;
            }

            .login-header {
                margin-bottom: 1.5rem;
            }

            .company-logo {
                width: 120px;
                margin-bottom: 1rem;
            }

            .login-title {
                font-size: 1.4rem;
                margin-bottom: 0.3rem;
            }

            .login-subtitle {
                font-size: 0.9rem;
                margin-bottom: 0.5rem;
            }

            .admin-badge {
                font-size: 0.8rem;
                padding: 0.4rem 1rem;
            }

            .form-group {
                margin-bottom: 1.2rem;
            }

            .security-notice {
                margin-top: 1rem;
                padding: 1rem;
                font-size: 0.8rem;
            }

            .login-footer {
                margin-top: 1.2rem;
                padding-top: 1.2rem;
            }
        }

        /* Very Short screens */
        @media (max-height: 600px) {
            body {
                padding-top: 1rem;
            }

            .login-container {
                padding: 1.2rem;
            }

            .login-header {
                margin-bottom: 1.2rem;
            }

            .company-logo {
                width: 100px;
                margin-bottom: 0.8rem;
            }

            .login-title {
                font-size: 1.3rem;
                margin-bottom: 0.2rem;
            }

            .login-subtitle {
                font-size: 0.85rem;
                margin-bottom: 0.4rem;
            }

            .admin-badge {
                font-size: 0.75rem;
                padding: 0.35rem 0.9rem;
            }

            .form-group {
                margin-bottom: 1rem;
            }

            .form-input {
                padding: 1rem 1.2rem;
            }

            .login-btn {
                padding: 1.1rem;
                margin-top: 0.5rem;
            }

            .message {
                margin-bottom: 1.2rem;
                padding: 0.9rem 1rem;
            }

            .security-notice {
                margin-top: 0.8rem;
                padding: 0.8rem;
                font-size: 0.75rem;
            }

            .login-footer {
                margin-top: 1rem;
                padding-top: 1rem;
            }
        }

        /* Small Android devices */
        @media (max-width: 320px) and (max-height: 570px) {
            body {
                padding: 0.5rem;
                padding-top: 1rem;
            }

            .login-container {
                padding: 1rem 0.8rem;
                border-radius: 15px;
            }

            .company-logo {
                width: 90px;
                margin-bottom: 0.6rem;
            }

            .login-header {
                margin-bottom: 1rem;
            }

            .login-title {
                font-size: 1.2rem;
            }

            .login-subtitle {
                font-size: 0.8rem;
            }

            .admin-badge {
                font-size: 0.7rem;
                padding: 0.3rem 0.8rem;
            }

            .form-group {
                margin-bottom: 0.8rem;
            }

            .form-input {
                padding: 0.9rem 1rem;
                font-size: 16px;
            }

            .login-btn {
                padding: 1rem;
                font-size: 0.95rem;
            }

            .security-notice {
                display: none;
                /* إخفاء في الشاشات الصغيرة جداً */
            }
        }

        /* Touch and accessibility improvements */
        @media (hover: none) {

            .login-btn:hover,
            .form-input:hover,
            .back-to-site:hover {
                transform: none;
            }
        }

        /* High DPI screens */
        @media (-webkit-min-device-pixel-ratio: 2),
        (min-resolution: 192dpi) {
            .company-logo {
                image-rendering: -webkit-optimize-contrast;
                image-rendering: crisp-edges;
            }
        }

        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
            .login-container {
                background: rgba(30, 30, 30, 0.95);
                color: #e0e0e0;
            }

            .form-input {
                background: rgba(40, 40, 40, 0.9);
                color: #e0e0e0;
                border-color: #555;
            }

            .form-label {
                color: #e0e0e0;
            }

            .login-title {
                color: #31abfd;
            }
        }

        /* Print styles */
        @media print {
            .login-container {
                box-shadow: none;
                border: 1px solid #ccc;
            }
        }

        /* Focus styles for better accessibility */
        .login-btn:focus-visible,
        .form-input:focus-visible,
        .password-toggle:focus-visible,
        .back-to-site:focus-visible {
            outline: 2px solid #00195e;
            outline-offset: 2px;
        }

        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
        }

        /* منع التحريك والحركة على الهواتف */
        @media (max-width: 768px) {
            body {
                position: fixed;
                width: 100%;
                height: 100%;
            }

            .login-container {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%) !important;
                -webkit-transform: translate(-50%, -50%) !important;
                will-change: auto !important;
                backface-visibility: hidden;
                -webkit-backface-visibility: hidden;
            }

            body::before {
                position: fixed;
                animation: none;
                /* إيقاف الانيميشن على الموبايل */
            }
        }

        /* منع حركة إضافية */
        @media (max-width: 575px) {
            .login-container {
                position: static !important;
                transform: none !important;
                -webkit-transform: none !important;
                margin: 0 auto !important;
                top: auto !important;
                left: auto !important;
            }

            body {
                position: static;
                width: auto;
                height: auto;
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
            }
        }
    </style>
</head>

<body>
    <!-- Login Container -->
    <div class="login-container">
        <!-- Header -->
        <div class="login-header">
            <img src="../image/logo.PNG" alt="MyCalls AI" class="company-logo">
            <h1 class="login-title">إدارة المدونة</h1>
            <p class="login-subtitle">نظام إدارة محتوى MyCalls AI</p>
            <div class="admin-badge">
                <i class="fas fa-shield-alt"></i>
                <span>منطقة الإدارة</span>
            </div>
        </div>

        <!-- Messages -->
        <?php if ($error): ?>
            <div class="message message-error">
                <i class="fas fa-exclamation-triangle"></i>
                <span><?php echo htmlspecialchars($error); ?></span>
            </div>
        <?php endif; ?>

        <?php if ($success): ?>
            <div class="message message-success">
                <i class="fas fa-check-circle"></i>
                <span><?php echo htmlspecialchars($success); ?></span>
            </div>
        <?php endif; ?>

        <!-- Login Form -->
        <form method="POST" id="loginForm" autocomplete="on">
            <div class="form-group">
                <label class="form-label" for="username">
                    <i class="fas fa-user"></i>
                    اسم المستخدم
                </label>
                <input
                    type="text"
                    name="username"
                    id="username"
                    class="form-input"
                    value="<?php echo htmlspecialchars($_POST['username'] ?? ''); ?>"
                    required
                    autocomplete="username"
                    placeholder="أدخل اسم المستخدم">
            </div>

            <div class="form-group">
                <label class="form-label" for="password">
                    <i class="fas fa-lock"></i>
                    كلمة المرور
                </label>
                <div class="password-input-container">
                    <input
                        type="password"
                        name="password"
                        id="password"
                        class="form-input"
                        required
                        autocomplete="current-password"
                        placeholder="أدخل كلمة المرور">
                    <button type="button" class="password-toggle" onclick="togglePassword()">
                        <i class="fas fa-eye" id="toggleIcon"></i>
                    </button>
                </div>
            </div>

            <button type="submit" class="login-btn" id="loginBtn">
                <span>
                    <i class="fas fa-sign-in-alt"></i>
                    تسجيل الدخول
                </span>
            </button>
        </form>

        <!-- Security Notice -->
        <div class="security-notice">
            <i class="fas fa-lock"></i>
            جلسة آمنة ومشفرة - للمدراء المخولين فقط
        </div>

        <!-- Footer -->
        <div class="login-footer">
            <a href="../blog.php" class="back-to-site">
                <i class="fas fa-arrow-right"></i>
                العودة إلى المدونة
            </a>
        </div>
    </div>

    <script>
        // منع أي حركة أو انيميشن غير مرغوب فيها
        document.addEventListener('DOMContentLoaded', function() {
            // تثبيت الصفحة على الهواتف
            if (window.innerWidth <= 768) {
                document.body.style.position = 'static';
                document.body.style.overflow = 'auto';

                const container = document.querySelector('.login-container');
                if (container) {
                    container.style.position = 'static';
                    container.style.transform = 'none';
                    container.style.webkitTransform = 'none';
                    container.style.willChange = 'auto';
                }
            }

            // تركيز على حقل اسم المستخدم
            const usernameInput = document.getElementById('username');
            if (usernameInput) {
                usernameInput.focus();
            }
        });

        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const toggleIcon = document.getElementById('toggleIcon');

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleIcon.className = 'fas fa-eye-slash';
            } else {
                passwordInput.type = 'password';
                toggleIcon.className = 'fas fa-eye';
            }
        }

        // معالجة إرسال النموذج
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            const submitBtn = document.getElementById('loginBtn');
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // إعادة التفعيل بعد مهلة زمنية للأمان
            setTimeout(() => {
                if (submitBtn.classList.contains('loading')) {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }
            }, 10000);
        });

        // التنقل بين الحقول بـ Enter
        document.getElementById('username').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('password').focus();
            }
        });

        document.getElementById('password').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('loginForm').submit();
            }
        });

        // إخفاء الرسائل تلقائياً
        setTimeout(() => {
            const messages = document.querySelectorAll('.message');
            messages.forEach(message => {
                message.style.opacity = '0';
                message.style.transform = 'translateY(-10px)';
                message.style.transition = 'all 0.3s ease';
                setTimeout(() => {
                    if (message.parentNode) {
                        message.remove();
                    }
                }, 300);
            });
        }, 6000);

        // منع التكبير المزدوج على iOS
        let lastTouchEnd = 0;
        document.addEventListener('touchend', function(event) {
            const now = (new Date()).getTime();
            if (now - lastTouchEnd <= 300) {
                event.preventDefault();
            }
            lastTouchEnd = now;
        }, false);

        // منع التكبير عند النقر على المدخلات
        document.addEventListener('touchstart', function(event) {
            if (event.touches.length > 1) {
                event.preventDefault();
            }
        });

        // تحسين الأداء على الأجهزة البطيئة
        const isSlowDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
        if (isSlowDevice) {
            document.documentElement.style.setProperty('--animation-duration', '0.1s');
        }

        // معالجة تغيير اتجاه الشاشة
        window.addEventListener('orientationchange', function() {
            setTimeout(() => {
                // إعادة تطبيق التثبيت بعد تغيير الاتجاه
                if (window.innerWidth <= 768) {
                    const container = document.querySelector('.login-container');
                    if (container) {
                        container.style.position = 'static';
                        container.style.transform = 'none';
                        container.style.webkitTransform = 'none';
                    }
                }
            }, 500);
        });

        // تنظيف الذاكرة عند مغادرة الصفحة
        window.addEventListener('beforeunload', function() {
            // تنظيف أي مؤقتات أو مستمعين
            document.querySelectorAll('.message').forEach(msg => {
                if (msg.parentNode) {
                    msg.remove();
                }
            });
        });

        // دعم الوضع المظلم التلقائي
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

        function handleColorSchemeChange(e) {
            if (e.matches) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        }
        prefersDark.addListener(handleColorSchemeChange);
        handleColorSchemeChange(prefersDark);

        // تحسين إمكانية الوصول
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', function() {
            document.body.classList.remove('keyboard-navigation');
        });

        // معالجة الأخطاء
        window.addEventListener('error', function(e) {
            console.error('خطأ في الصفحة:', e.error);
        });

        // تحسين الأداء
        if ('serviceWorker' in navigator) {
            // يمكن إضافة Service Worker للعمل بدون اتصال
            console.log('Service Worker متاح');
        }

        // منع السحب والإفلات غير المرغوب فيه
        document.addEventListener('dragstart', function(e) {
            e.preventDefault();
        });

        document.addEventListener('drop', function(e) {
            e.preventDefault();
        });

        // تحسين التمرير على الأجهزة اللوحية
        let isScrolling = false;
        document.addEventListener('scroll', function() {
            isScrolling = true;
            setTimeout(() => {
                isScrolling = false;
            }, 100);
        });

        // منع التحريك العمودي غير المرغوب فيه على الهواتف الصغيرة
        if (window.innerWidth <= 576 && window.innerHeight <= 700) {
            document.body.style.overscroll = 'none';
            document.body.style.overscrollBehavior = 'none';
        }
    </script>
</body>

</html>