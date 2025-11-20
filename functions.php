<?php
// functions.php - دوال مساعدة للمدونة

// التحقق من الاتصال بـ config.php
if (!defined('DB_HOST')) {
    require_once 'config.php';
}

/**
 * دالة لتنسيق التاريخ بالعربية
 */
function formatDateAr($date)
{
    $timestamp = strtotime($date);
    $months = [
        1 => 'يناير',
        2 => 'فبراير',
        3 => 'مارس',
        4 => 'أبريل',
        5 => 'مايو',
        6 => 'يونيو',
        7 => 'يوليو',
        8 => 'أغسطس',
        9 => 'سبتمبر',
        10 => 'أكتوبر',
        11 => 'نوفمبر',
        12 => 'ديسمبر'
    ];

    $day = date('j', $timestamp);
    $month = $months[(int)date('n', $timestamp)];
    $year = date('Y', $timestamp);

    return "$day $month $year";
}

/**
 * دالة لتنسيق التاريخ بالإنجليزية
 */
function formatDateEn($date)
{
    return date('F j, Y', strtotime($date));
}

/**
 * دالة للحصول على اللغة الحالية
 */
function getCurrentLanguage()
{
    return $_SESSION['language'] ?? 'ar';
}

/**
 * دالة لتبديل اللغة
 */
function switchLanguage($lang)
{
    if (in_array($lang, ['ar', 'en'])) {
        $_SESSION['language'] = $lang;
        return true;
    }
    return false;
}

/**
 * دالة للحصول على النص المترجم
 */
function getTranslatedText($arText, $enText)
{
    $lang = getCurrentLanguage();
    return $lang === 'ar' ? $arText : $enText;
}

/**
 * دالة لإنشاء Slug من العنوان
 */
function createSlug($title)
{
    // تحويل الأحرف العربية إلى نص لاتيني
    $slug = transliterateArabic($title);

    // تحويل إلى lowercase
    $slug = strtolower($slug);

    // استبدال المسافات بـ -
    $slug = preg_replace('/\s+/', '-', $slug);

    // إزالة الأحرف الخاصة
    $slug = preg_replace('/[^a-z0-9\-]/', '', $slug);

    // إزالة الشرطات المتعددة
    $slug = preg_replace('/-+/', '-', $slug);

    // إزالة الشرطات من البداية والنهاية
    $slug = trim($slug, '-');

    return $slug;
}

/**
 * دالة لتحويل النص العربي إلى حروف لاتينية
 */
function transliterateArabic($text)
{
    $arabic = ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'];
    $latin = ['a', 'b', 't', 'th', 'j', 'h', 'kh', 'd', 'dh', 'r', 'z', 's', 'sh', 's', 'd', 't', 'th', 'a', 'gh', 'f', 'q', 'k', 'l', 'm', 'n', 'h', 'w', 'y'];

    return str_replace($arabic, $latin, $text);
}

/**
 * دالة لإنشاء Meta Description
 */
function createMetaDescription($content, $length = META_DESCRIPTION_LENGTH)
{
    // إزالة HTML tags
    $text = strip_tags($content);

    // إزالة المسافات الزائدة
    $text = preg_replace('/\s+/', ' ', $text);
    $text = trim($text);

    if (strlen($text) <= $length) {
        return $text;
    }

    // قطع النص عند آخر مسافة قبل الحد المطلوب
    $text = substr($text, 0, $length);
    $lastSpace = strrpos($text, ' ');
    if ($lastSpace !== false) {
        $text = substr($text, 0, $lastSpace);
    }

    return $text . '...';
}

/**
 * دالة لحساب وقت القراءة
 */
function calculateReadingTime($content)
{
    $wordCount = str_word_count(strip_tags($content));
    $minutes = ceil($wordCount / 200); // متوسط 200 كلمة في الدقيقة

    return max(1, $minutes);
}

/**
 * دالة للتحقق من نوع المحتوى (نص، فيديو، صور)
 */
function getArticleType($article)
{
    $hasVideo = !empty($article['link-video']);
    $hasImages = !empty($article['additional-image']);

    if ($hasVideo && $hasImages) {
        return 'multimedia';
    } elseif ($hasVideo) {
        return 'video';
    } elseif ($hasImages) {
        return 'images';
    } else {
        return 'text';
    }
}

/**
 * دالة لإنشاء Schema.org JSON-LD للمقالات
 */
function generateArticleSchema($article)
{
    $schema = [
        '@context' => 'https://schema.org',
        '@type' => 'Article',
        'headline' => $article['title'],
        'datePublished' => date('c', strtotime($article['created_at'])),
        'dateModified' => date('c', strtotime($article['updated_at'])),
        'author' => [
            '@type' => 'Organization',
            'name' => SITE_NAME
        ],
        'publisher' => [
            '@type' => 'Organization',
            'name' => SITE_NAME,
            'logo' => [
                '@type' => 'ImageObject',
                'url' => SITE_URL . '/image/logo.png'
            ]
        ]
    ];

    if (!empty($article['imagefeatured'])) {
        $schema['image'] = SITE_URL . '/' . $article['imagefeatured'];
    }

    $schema['description'] = createMetaDescription($article['content']);

    return '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . '</script>';
}

/**
 * دالة للحصول على عنوان URL الكامل
 */
function getCurrentUrl()
{
    $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https://' : 'http://';
    return $protocol . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
}

/**
 * دالة لإنشاء روابط المشاركة الاجتماعية
 */
function getSocialShareLinks($articleId, $title)
{
    $url = SITE_URL . '/article.php?id=' . $articleId;
    $encodedUrl = urlencode($url);
    $encodedTitle = urlencode($title);

    return [
        'facebook' => "https://www.facebook.com/sharer/sharer.php?u=$encodedUrl",
        'twitter' => "https://twitter.com/intent/tweet?url=$encodedUrl&text=$encodedTitle",
        'linkedin' => "https://www.linkedin.com/sharing/share-offsite/?url=$encodedUrl",
        'whatsapp' => "https://wa.me/?text=$encodedTitle%20$encodedUrl",
        'telegram' => "https://t.me/share/url?url=$encodedUrl&text=$encodedTitle"
    ];
}

/**
 * دالة لتسجيل الأنشطة (Activity Log)
 */
function logActivity($action, $details = '')
{
    $logFile = '../logs/activity.log';
    $logDir = dirname($logFile);

    if (!file_exists($logDir)) {
        mkdir($logDir, 0755, true);
    }

    $timestamp = date('Y-m-d H:i:s');
    $username = $_SESSION['admin_username'] ?? 'guest';
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';

    $logEntry = "[$timestamp] [$username] [$ip] $action";
    if (!empty($details)) {
        $logEntry .= " - $details";
    }
    $logEntry .= PHP_EOL;

    file_put_contents($logFile, $logEntry, FILE_APPEND);
}

/**
 * دالة لتنظيف ملفات الجلسات القديمة
 */
function cleanOldSessions()
{
    $sessionPath = session_save_path();
    if (empty($sessionPath)) {
        $sessionPath = sys_get_temp_dir();
    }

    $files = glob($sessionPath . '/sess_*');
    $now = time();
    $maxLifetime = 3600; // ساعة واحدة

    foreach ($files as $file) {
        if (is_file($file)) {
            if ($now - filemtime($file) >= $maxLifetime) {
                @unlink($file);
            }
        }
    }
}

/**
 * دالة للتحقق من صحة البريد الإلكتروني
 */
function isValidEmail($email)
{
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * دالة لإرسال بريد إلكتروني بسيط
 */
function sendEmail($to, $subject, $message)
{
    $headers = "From: " . SITE_NAME . " <noreply@mycalls-ai.com>\r\n";
    $headers .= "Reply-To: noreply@mycalls-ai.com\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";

    return mail($to, $subject, $message, $headers);
}

/**
 * دالة لتوليد رمز CSRF
 */
function generateCSRFToken()
{
    if (!isset($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/**
 * دالة للتحقق من رمز CSRF
 */
function verifyCSRFToken($token)
{
    if (!isset($_SESSION['csrf_token'])) {
        return false;
    }
    return hash_equals($_SESSION['csrf_token'], $token);
}

/**
 * دالة للحصول على IP الحقيقي للزائر
 */
function getRealIP()
{
    if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
        return $_SERVER['HTTP_CLIENT_IP'];
    } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        return $_SERVER['HTTP_X_FORWARDED_FOR'];
    } else {
        return $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    }
}

/**
 * دالة لفحص الروابط الخبيثة
 */
function containsMaliciousContent($text)
{
    $patterns = [
        '/<script[^>]*>.*?<\/script>/is',
        '/<iframe[^>]*>.*?<\/iframe>/is',
        '/javascript:/i',
        '/on\w+\s*=/i'
    ];

    foreach ($patterns as $pattern) {
        if (preg_match($pattern, $text)) {
            return true;
        }
    }

    return false;
}
