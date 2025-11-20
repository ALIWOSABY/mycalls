<?php
// auth.php - نظام المصادقة والحماية لمدونة MyCalls AI
session_start();

// تعطيل تحذيرات libpng sRGB profile
ini_set('gd.png_ignore_warning', 1);

// إعدادات الإدارة - غير هذه القيم لزيادة الأمان
$ADMIN_USERNAME = 'admin'; // اسم المستخدم
$ADMIN_PASSWORD = '123456'; // كلمة المرور (يُنصح بتشفيرها)

// التحقق من تسجيل الدخول
function isAdminLoggedIn()
{
    return isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true;
}

// تسجيل الدخول
function loginAdmin($username, $password)
{
    global $ADMIN_USERNAME, $ADMIN_PASSWORD;

    // تحسين الأمان: مقارنة آمنة للسلاسل النصية
    if (hash_equals($username, $ADMIN_USERNAME) && hash_equals($password, $ADMIN_PASSWORD)) {
        $_SESSION['admin_logged_in'] = true;
        $_SESSION['admin_username'] = $username;
        $_SESSION['admin_login_time'] = time();
        $_SESSION['admin_ip'] = $_SERVER['REMOTE_ADDR'] ?? '';

        // تسجيل محاولة الدخول الناجحة
        error_log("Admin login successful: $username from " . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));

        return true;
    }

    // تسجيل محاولة الدخول الفاشلة
    error_log("Admin login failed: $username from " . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));

    return false;
}

// تسجيل الخروج
function logoutAdmin()
{
    $username = $_SESSION['admin_username'] ?? 'unknown';
    error_log("Admin logout: $username");

    // تنظيف جميع متغيرات الجلسة
    $_SESSION = array();

    // حذف ملف تعريف الارتباط للجلسة إذا كان موجود
    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params["path"],
            $params["domain"],
            $params["secure"],
            $params["httponly"]
        );
    }

    // تدمير الجلسة
    session_destroy();

    // إعادة توجيه مع رسالة نجاح
    header("Location: login.php?message=" . urlencode("تم تسجيل الخروج بنجاح"));
    exit;
}

// حماية الصفحات - استخدم هذه الدالة في بداية كل صفحة إدارة
function requireAdminLogin()
{
    if (!isAdminLoggedIn()) {
        header("Location: login.php");
        exit;
    }

    // التحقق من انتهاء الجلسة (8 ساعات)
    if (isset($_SESSION['admin_login_time']) && (time() - $_SESSION['admin_login_time'] > 28800)) {
        error_log("Admin session expired: " . ($_SESSION['admin_username'] ?? 'unknown'));
        logoutAdmin();
    }

    // التحقق من تغيير عنوان IP (للأمان الإضافي)
    $currentIp = $_SERVER['REMOTE_ADDR'] ?? '';
    if (isset($_SESSION['admin_ip']) && $_SESSION['admin_ip'] !== $currentIp) {
        error_log("Admin IP changed: " . $_SESSION['admin_username'] . " from " . $_SESSION['admin_ip'] . " to " . $currentIp);
        // يمكن إضافة تسجيل خروج تلقائي هنا للأمان العالي
        // logoutAdmin();
    }
}

// إنشاء مجلد الرفع إذا لم يكن موجود
function createUploadsFolder()
{
    $uploadDir = '../uploads/';
    if (!file_exists($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }

    $articlesDir = $uploadDir . 'articles/';
    if (!file_exists($articlesDir)) {
        mkdir($articlesDir, 0755, true);
    }

    // إنشاء ملف .htaccess لحماية المجلد
    $htaccess = $uploadDir . '.htaccess';
    if (!file_exists($htaccess)) {
        $htaccessContent = "# منع الوصول المباشر للملفات الخطيرة\n";
        $htaccessContent .= "Options -Indexes\n";
        $htaccessContent .= "<Files *.php>\n";
        $htaccessContent .= "    Order Allow,Deny\n";
        $htaccessContent .= "    Deny from all\n";
        $htaccessContent .= "</Files>\n";
        $htaccessContent .= "<Files *.js>\n";
        $htaccessContent .= "    Order Allow,Deny\n";
        $htaccessContent .= "    Deny from all\n";
        $htaccessContent .= "</Files>\n";
        file_put_contents($htaccess, $htaccessContent);
    }
}

// رفع صورة واحدة
function uploadSingleImage($file, $folder = 'articles')
{
    createUploadsFolder();

    $uploadDir = '../uploads/' . $folder . '/';
    $allowedTypes = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'tiff'];
    $maxSize = 50 * 1024 * 1024; // 50MB - حد أقصى أكبر للصور عالية الجودة

    // التحقق من وجود الملف
    if (!isset($file['tmp_name']) || empty($file['tmp_name'])) {
        return ['success' => false, 'error' => 'لم يتم اختيار ملف'];
    }

    // التحقق من وجود خطأ في الرفع
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $errors = [
            UPLOAD_ERR_INI_SIZE => 'الملف كبير جداً (إعداد الخادم)',
            UPLOAD_ERR_FORM_SIZE => 'الملف كبير جداً',
            UPLOAD_ERR_PARTIAL => 'تم رفع جزء من الملف فقط',
            UPLOAD_ERR_NO_FILE => 'لم يتم رفع أي ملف',
            UPLOAD_ERR_NO_TMP_DIR => 'مجلد مؤقت مفقود',
            UPLOAD_ERR_CANT_WRITE => 'فشل في كتابة الملف',
            UPLOAD_ERR_EXTENSION => 'تم منع رفع الملف بواسطة الخادم'
        ];

        $errorMsg = $errors[$file['error']] ?? 'خطأ غير معروف في رفع الملف';
        return ['success' => false, 'error' => $errorMsg];
    }

    // التحقق من حجم الملف
    if ($file['size'] > $maxSize) {
        $sizeMB = round($file['size'] / (1024 * 1024), 1);
        return ['success' => false, 'error' => "حجم الملف كبير جداً ({$sizeMB}MB). الحد الأقصى 50MB"];
    }

    // التحقق من نوع الملف
    $fileExtension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if (!in_array($fileExtension, $allowedTypes)) {
        return ['success' => false, 'error' => 'نوع الملف غير مدعوم. الأنواع المدعومة: ' . implode(', ', $allowedTypes)];
    }

    // التحقق من أن الملف صورة فعلاً
    $imageInfo = @getimagesize($file['tmp_name']);
    if ($imageInfo === false) {
        return ['success' => false, 'error' => 'الملف ليس صورة صحيحة'];
    }

    // التحقق من أبعاد الصورة (اختياري - يمكن تعطيله)
    list($width, $height) = $imageInfo;
    if ($width > 10000 || $height > 10000) {
        return ['success' => false, 'error' => 'أبعاد الصورة كبيرة جداً (الحد الأقصى 10000x10000 بكسل)'];
    }

    // إنشاء اسم فريد للملف
    $fileName = time() . '_' . uniqid() . '.' . $fileExtension;
    $filePath = $uploadDir . $fileName;

    // رفع الملف
    if (move_uploaded_file($file['tmp_name'], $filePath)) {
        // تحسين جودة الصورة إذا كانت كبيرة (اختياري)
        if ($width > 2000 || $height > 2000) {
            optimizeImage($filePath, $width, $height);
        }

        // إرجاع الرابط النسبي للصورة
        $relativeUrl = 'uploads/' . $folder . '/' . $fileName;
        return [
            'success' => true,
            'url' => $relativeUrl,
            'full_path' => $filePath,
            'file_name' => $fileName
        ];
    } else {
        return ['success' => false, 'error' => 'فشل في رفع الملف إلى الخادم'];
    }
}

// رفع صور متعددة
function uploadMultipleImages($files, $folder = 'articles')
{
    $results = [];
    $successfulUploads = [];

    // التحقق من وجود ملفات
    if (!isset($files['tmp_name']) || !is_array($files['tmp_name'])) {
        return ['success' => false, 'error' => 'لا توجد ملفات للرفع'];
    }

    $fileCount = count($files['tmp_name']);

    for ($i = 0; $i < $fileCount; $i++) {
        // تخطي الملفات الفارغة
        if (empty($files['tmp_name'][$i])) {
            continue;
        }

        // تجهيز بيانات الملف الواحد
        $singleFile = [
            'tmp_name' => $files['tmp_name'][$i],
            'name' => $files['name'][$i],
            'size' => $files['size'][$i],
            'error' => $files['error'][$i]
        ];

        // رفع الملف
        $result = uploadSingleImage($singleFile, $folder);
        $results[] = $result;

        if ($result['success']) {
            $successfulUploads[] = $result['url'];
        }
    }

    return [
        'success' => !empty($successfulUploads),
        'results' => $results,
        'uploaded_files' => $successfulUploads,
        'total_uploaded' => count($successfulUploads),
        'total_files' => $fileCount
    ];
}

// تحسين الصور (ضغط وتغيير الحجم) - نسخة محسنة
function optimizeImage($imagePath, $originalWidth, $originalHeight, $maxWidth = 1800, $quality = 85)
{
    // إذا كانت الصورة أصغر من الحد المطلوب، لا تعدلها
    if ($originalWidth <= $maxWidth && $originalHeight <= $maxWidth) {
        return true;
    }

    $imageInfo = @getimagesize($imagePath);
    if (!$imageInfo) return false;

    $imageType = $imageInfo[2];

    // تعطيل تحذيرات PNG sRGB
    error_reporting(E_ALL & ~E_WARNING);

    // إنشاء الصورة حسب النوع
    $sourceImage = false;
    switch ($imageType) {
        case IMAGETYPE_JPEG:
            $sourceImage = @imagecreatefromjpeg($imagePath);
            break;
        case IMAGETYPE_PNG:
            $sourceImage = @imagecreatefrompng($imagePath);
            break;
        case IMAGETYPE_GIF:
            $sourceImage = @imagecreatefromgif($imagePath);
            break;
        case IMAGETYPE_WEBP:
            if (function_exists('imagecreatefromwebp')) {
                $sourceImage = @imagecreatefromwebp($imagePath);
            }
            break;
        case IMAGETYPE_BMP:
            if (function_exists('imagecreatefrombmp')) {
                $sourceImage = @imagecreatefrombmp($imagePath);
            }
            break;
    }

    // إعادة تفعيل التحذيرات
    error_reporting(E_ALL);

    if (!$sourceImage) {
        // إذا فشل في معالجة الصورة، اتركها كما هي
        return true;
    }

    // حساب الأبعاد الجديدة مع الحفاظ على النسبة
    if ($originalWidth > $originalHeight) {
        $newWidth = $maxWidth;
        $newHeight = (int)(($originalHeight * $maxWidth) / $originalWidth);
    } else {
        $newHeight = $maxWidth;
        $newWidth = (int)(($originalWidth * $maxWidth) / $originalHeight);
    }

    // إنشاء صورة جديدة بالأبعاد المطلوبة
    $newImage = imagecreatetruecolor($newWidth, $newHeight);

    if (!$newImage) {
        imagedestroy($sourceImage);
        return false;
    }

    // الحفاظ على الشفافية للـ PNG والـ GIF
    if ($imageType == IMAGETYPE_PNG) {
        imagealphablending($newImage, false);
        imagesavealpha($newImage, true);
        $transparent = imagecolorallocatealpha($newImage, 255, 255, 255, 127);
        imagefilledrectangle($newImage, 0, 0, $newWidth, $newHeight, $transparent);
    } elseif ($imageType == IMAGETYPE_GIF) {
        $transparentIndex = imagecolortransparent($sourceImage);
        if ($transparentIndex >= 0) {
            $transparentColor = imagecolorsforindex($sourceImage, $transparentIndex);
            $transparentNew = imagecolorallocate($newImage, $transparentColor['red'], $transparentColor['green'], $transparentColor['blue']);
            imagefill($newImage, 0, 0, $transparentNew);
            imagecolortransparent($newImage, $transparentNew);
        }
    }

    // تغيير حجم الصورة
    $resized = imagecopyresampled($newImage, $sourceImage, 0, 0, 0, 0, $newWidth, $newHeight, $originalWidth, $originalHeight);

    if (!$resized) {
        imagedestroy($sourceImage);
        imagedestroy($newImage);
        return false;
    }

    // حفظ الصورة المحسنة
    $result = false;
    switch ($imageType) {
        case IMAGETYPE_JPEG:
            $result = @imagejpeg($newImage, $imagePath, $quality);
            break;
        case IMAGETYPE_PNG:
            // PNG compression level (0-9)
            $pngQuality = 9 - round(($quality / 100) * 9);
            $result = @imagepng($newImage, $imagePath, $pngQuality);
            break;
        case IMAGETYPE_GIF:
            $result = @imagegif($newImage, $imagePath);
            break;
        case IMAGETYPE_WEBP:
            if (function_exists('imagewebp')) {
                $result = @imagewebp($newImage, $imagePath, $quality);
            }
            break;
    }

    // تنظيف الذاكرة
    imagedestroy($sourceImage);
    imagedestroy($newImage);

    return $result !== false;
}

// حذف صورة واحدة
function deleteImage($imageUrl)
{
    if (empty($imageUrl)) return true;

    // تحويل URL إلى مسار فعلي
    $imagePath = '../' . $imageUrl;

    if (file_exists($imagePath)) {
        $deleted = unlink($imagePath);
        if ($deleted) {
            error_log("Image deleted: $imageUrl");
        }
        return $deleted;
    }

    return true; // إذا لم يكن الملف موجود أصلاً
}

// حذف صور متعددة
function deleteMultipleImages($imagesJson)
{
    if (empty($imagesJson)) return true;

    $images = json_decode($imagesJson, true);
    if (!is_array($images)) return true;

    $deletedCount = 0;
    foreach ($images as $imageUrl) {
        if (deleteImage($imageUrl)) {
            $deletedCount++;
        }
    }

    return $deletedCount > 0;
}

// التحقق من صحة رابط الصورة
function isValidImageUrl($url)
{
    if (empty($url)) return true; // السماح بالقيم الفارغة

    // التحقق من أن الرابط يبدأ بـ http أو https أو مسار نسبي
    if (!preg_match('/^(https?:\/\/|uploads\/)/i', $url)) {
        return false;
    }

    // التحقق من امتداد الملف
    $extension = strtolower(pathinfo($url, PATHINFO_EXTENSION));
    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'tiff'];

    return in_array($extension, $allowedExtensions);
}

// دالة لعرض حجم الملف بشكل مقروء
function formatFileSize($bytes, $precision = 2)
{
    if ($bytes == 0) return '0 B';

    $units = array('B', 'KB', 'MB', 'GB', 'TB');

    for ($i = 0; $bytes > 1024 && $i < count($units) - 1; $i++) {
        $bytes /= 1024;
    }

    return round($bytes, $precision) . ' ' . $units[$i];
}

// دالة لتنظيف اسم الملف
function sanitizeFileName($fileName)
{
    // إزالة الأحرف الخطيرة
    $fileName = preg_replace('/[^a-zA-Z0-9\._-]/', '', $fileName);
    // إزالة النقاط المتعددة
    $fileName = preg_replace('/\.+/', '.', $fileName);
    // إزالة النقاط من البداية والنهاية
    $fileName = trim($fileName, '.');

    return $fileName;
}

// دالة للحصول على معلومات الصورة
function getImageInfo($imagePath)
{
    if (!file_exists($imagePath)) {
        return false;
    }

    $imageInfo = @getimagesize($imagePath);
    if (!$imageInfo) {
        return false;
    }

    return [
        'width' => $imageInfo[0],
        'height' => $imageInfo[1],
        'type' => $imageInfo[2],
        'mime' => $imageInfo['mime'],
        'size' => filesize($imagePath),
        'formatted_size' => formatFileSize(filesize($imagePath))
    ];
}
