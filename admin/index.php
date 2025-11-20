<?php
require_once 'auth.php';
require_once '../config.php';

// حماية الصفحة - تتطلب تسجيل دخول
requireAdminLogin();

$db = new Database();

// البحث - تحسين معالجة البحث
$search = '';
if (isset($_GET['search']) && !empty(trim($_GET['search']))) {
    $search = trim($_GET['search']);
    // تنظيف مصطلح البحث من الأحرف الخطيرة (بديل آمن لـ FILTER_SANITIZE_STRING)
    $search = preg_replace('/[^\p{L}\p{N}\s\-_]/u', '', $search);
    $search = htmlspecialchars($search, ENT_QUOTES, 'UTF-8');
}

// حذف مقال
if (isset($_GET['delete']) && is_numeric($_GET['delete'])) {
    $delete_id = (int)$_GET['delete'];

    try {
        // جلب بيانات المقال أولاً
        $stmt = $db->pdo->prepare("SELECT * FROM articles WHERE id = ?");
        $stmt->execute([$delete_id]);
        $article = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($article) {
            // حذف الصورة الرئيسية
            if (!empty($article['imagefeatured'])) {
                deleteImage($article['imagefeatured']);
            }

            // حذف الصور الإضافية
            if (!empty($article['additional-image'])) {
                deleteMultipleImages($article['additional-image']);
            }

            // حذف المقال من قاعدة البيانات
            $delete_stmt = $db->pdo->prepare("DELETE FROM articles WHERE id = ?");
            if ($delete_stmt->execute([$delete_id])) {
                $message = "تم حذف المقال بنجاح";
                $message_type = "success";
            } else {
                $message = "حدث خطأ في حذف المقال";
                $message_type = "error";
            }
        } else {
            $message = "المقال غير موجود";
            $message_type = "error";
        }
    } catch (PDOException $e) {
        error_log("Error deleting article: " . $e->getMessage());
        $message = "حدث خطأ في قاعدة البيانات";
        $message_type = "error";
    }
}

// حذف الصورة الرئيسية من مقال
if (isset($_GET['remove_main']) && isset($_GET['id']) && is_numeric($_GET['id'])) {
    $article_id = (int)$_GET['id'];

    try {
        $stmt = $db->pdo->prepare("SELECT * FROM articles WHERE id = ?");
        $stmt->execute([$article_id]);
        $article = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($article && !empty($article['imagefeatured'])) {
            if (deleteImage($article['imagefeatured'])) {
                $update_stmt = $db->pdo->prepare("UPDATE articles SET imagefeatured = NULL WHERE id = ?");
                $update_stmt->execute([$article_id]);

                $message = "تم حذف الصورة الرئيسية بنجاح";
                $message_type = "success";
            } else {
                $message = "فشل في حذف الصورة";
                $message_type = "error";
            }
        } else {
            $message = "الصورة غير موجودة";
            $message_type = "error";
        }

        // إعادة توجيه لتجنب إعادة التحميل
        $redirect_url = "index.php";
        if (!empty($search)) {
            $redirect_url .= "?search=" . urlencode($search);
        }
        if (isset($message)) {
            $redirect_url .= (strpos($redirect_url, '?') !== false ? '&' : '?') . 'msg=' . urlencode($message) . '&type=' . $message_type;
        }
        header("Location: " . $redirect_url);
        exit;
    } catch (PDOException $e) {
        error_log("Error removing main image: " . $e->getMessage());
        $message = "حدث خطأ في قاعدة البيانات";
        $message_type = "error";
    }
}

// عرض الرسائل من الـ URL
if (isset($_GET['msg']) && isset($_GET['type'])) {
    $message = htmlspecialchars($_GET['msg'], ENT_QUOTES, 'UTF-8');
    $message_type = htmlspecialchars($_GET['type'], ENT_QUOTES, 'UTF-8');
}

// جلب جميع المقالات مع البحث
$articles = [];
try {
    if (!empty($search)) {
        // البحث في العنوان والمحتوى
        $search_term = '%' . $search . '%';
        $stmt = $db->pdo->prepare("
            SELECT * FROM articles 
            WHERE title LIKE ? OR content LIKE ? 
            ORDER BY created_at DESC
        ");
        $stmt->execute([$search_term, $search_term]);
    } else {
        // جلب جميع المقالات
        $stmt = $db->pdo->prepare("SELECT * FROM articles ORDER BY created_at DESC");
        $stmt->execute();
    }

    $articles = $stmt->fetchAll(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    error_log("Error fetching articles: " . $e->getMessage());
    $articles = [];
    $message = "خطأ في جلب المقالات من قاعدة البيانات";
    $message_type = "error";
}

// حساب الإحصائيات
$total_articles = count($articles);
$published_articles = 0;
$draft_articles = 0;
$total_images_size = 0;
$images_count = 0;
$videos_count = 0;
$today_articles = 0;

foreach ($articles as $article) {
    // حساب حالة النشر
    if ($article['status'] === 'published') {
        $published_articles++;
    } else {
        $draft_articles++;
    }

    // الصورة الرئيسية
    if (!empty($article['imagefeatured']) && strpos($article['imagefeatured'], 'uploads/') === 0) {
        $image_path = '../' . $article['imagefeatured'];
        if (file_exists($image_path)) {
            $total_images_size += filesize($image_path);
            $images_count++;
        }
    }

    // الصور الإضافية
    if (!empty($article['additional-image'])) {
        $additional_images_data = $article['additional-image'];
        // محاولة فك تشفير JSON أولاً
        $images_array = json_decode($additional_images_data, true);
        if (!is_array($images_array)) {
            // إذا فشل JSON، حاول تقسيم النص بالأسطر
            $images_array = array_filter(array_map('trim', explode("\n", $additional_images_data)));
        }

        foreach ($images_array as $image_url) {
            if (!empty($image_url) && strpos($image_url, 'uploads/') === 0) {
                $image_path = '../' . $image_url;
                if (file_exists($image_path)) {
                    $total_images_size += filesize($image_path);
                    $images_count++;
                }
            }
        }
    }

    // عد الفيديوهات
    if (!empty($article['link-video'])) {
        $videos_count++;
    }

    // مقالات اليوم
    if (date('Y-m-d', strtotime($article['created_at'])) === date('Y-m-d')) {
        $today_articles++;
    }
}

// دالة لتنسيق التاريخ
function formatDateArabic($date)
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
    $time = date('H:i', $timestamp);

    return "$day $month $year - $time";
}

// دالة لإنشاء ملخص
function createExcerptLocal($content, $length = 120)
{
    $content = strip_tags($content);
    $content = html_entity_decode($content, ENT_QUOTES, 'UTF-8');

    if (mb_strlen($content, 'UTF-8') <= $length) {
        return $content;
    }

    $excerpt = mb_substr($content, 0, $length, 'UTF-8');
    $lastSpace = mb_strrpos($excerpt, ' ', 0, 'UTF-8');

    if ($lastSpace !== false) {
        $excerpt = mb_substr($excerpt, 0, $lastSpace, 'UTF-8');
    }

    return $excerpt . '...';
}

// دالة لتنسيق حجم الملف
function formatFileSizeLocal($bytes, $precision = 2)
{
    if ($bytes == 0) return '0 B';

    $units = ['B', 'KB', 'MB', 'GB'];
    $base = log($bytes, 1024);
    $pow = (int) floor($base);

    return round(pow(1024, $base - floor($base)), $precision) . ' ' . $units[$pow];
}

// دالة لمعالجة الصور الإضافية
function parseAdditionalImagesLocal($imagesData)
{
    if (empty($imagesData)) return [];

    // محاولة فك تشفير JSON أولاً
    $images = json_decode($imagesData, true);
    if (is_array($images)) {
        return $images;
    }

    // إذا فشل JSON، حاول تقسيم النص بالأسطر
    return array_filter(array_map('trim', explode("\n", $imagesData)));
}
?>

<!DOCTYPE html>
<html lang="ar" dir="rtl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>إدارة المدونة - MyCalls AI</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary-color: #00195e;
            --secondary-color: #004cb7;
            --accent-color: #31abfd;
            --text-dark: #2c3e50;
            --text-light: #6c757d;
            --bg-light: #f8f9fa;
            --white: #ffffff;
            --border-light: #e9ecef;
            --shadow-light: 0 2px 10px rgba(0, 0, 0, 0.1);
            --shadow-medium: 0 4px 20px rgba(0, 25, 94, 0.15);
            --border-radius: 12px;
            --transition: all 0.3s ease;
        }

        body {
            font-family: 'IBM Plex Sans Arabic', sans-serif;
            background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 50%, var(--accent-color) 100%);
            min-height: 100vh;
            color: var(--text-dark);
            line-height: 1.6;
        }

        .header {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            color: var(--primary-color);
            padding: 1.5rem 0;
            box-shadow: var(--shadow-medium);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        .header::after {
            content: "";
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color) 0%, var(--secondary-color) 25%, var(--accent-color) 50%, var(--secondary-color) 75%, var(--primary-color) 100%);
        }

        .header-content {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
        }

        .header h1 {
            font-size: 1.8rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 0.8rem;
        }

        .admin-info {
            display: flex;
            align-items: center;
            gap: 1rem;
            font-size: 0.9rem;
            color: var(--text-light);
        }

        .admin-welcome {
            background: rgba(0, 25, 94, 0.1);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-weight: 600;
        }

        .header-actions {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
        }

        .btn {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            text-decoration: none;
            font-weight: 600;
            font-size: 0.9rem;
            transition: var(--transition);
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            white-space: nowrap;
        }

        .btn-primary {
            background: linear-gradient(135deg, var(--accent-color), var(--secondary-color));
            color: white;
            box-shadow: 0 4px 15px rgba(49, 171, 253, 0.3);
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 25px rgba(49, 171, 253, 0.4);
        }

        .btn-secondary {
            background: rgba(0, 25, 94, 0.1);
            color: var(--primary-color);
            border: 1px solid rgba(0, 25, 94, 0.2);
        }

        .btn-secondary:hover {
            background: rgba(0, 25, 94, 0.2);
            transform: translateY(-1px);
        }

        .btn-danger {
            background: linear-gradient(135deg, #f44336, #d32f2f);
            color: white;
            font-size: 0.8rem;
            padding: 0.5rem 1rem;
            box-shadow: 0 2px 10px rgba(244, 67, 54, 0.3);
        }

        .btn-danger:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 15px rgba(244, 67, 54, 0.4);
        }

        .btn-edit {
            background: linear-gradient(135deg, #ff9800, #f57c00);
            color: white;
            font-size: 0.8rem;
            padding: 0.5rem 1rem;
            box-shadow: 0 2px 10px rgba(255, 152, 0, 0.3);
        }

        .btn-edit:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 15px rgba(255, 152, 0, 0.4);
        }

        .btn-view {
            background: linear-gradient(135deg, #4caf50, #45a049);
            color: white;
            font-size: 0.8rem;
            padding: 0.5rem 1rem;
            box-shadow: 0 2px 10px rgba(76, 175, 80, 0.3);
        }

        .btn-view:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
        }

        .main-content {
            max-width: 1400px;
            margin: 2rem auto;
            padding: 0 2rem;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
        }

        .stat-card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            padding: 2rem 1.5rem;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-medium);
            border: 1px solid rgba(255, 255, 255, 0.2);
            text-align: center;
            position: relative;
            overflow: hidden;
            transition: transform 0.3s ease;
        }

        .stat-card:hover {
            transform: translateY(-5px);
        }

        .stat-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, var(--accent-color), var(--secondary-color), var(--primary-color));
        }

        .stat-number {
            font-size: 2.5rem;
            font-weight: bold;
            color: var(--primary-color);
            margin-bottom: 0.5rem;
        }

        .stat-label {
            color: var(--text-light);
            font-weight: 600;
            margin-bottom: 0.5rem;
        }

        .stat-icon {
            font-size: 2rem;
            color: var(--accent-color);
            margin-bottom: 1rem;
        }

        .stat-extra {
            font-size: 0.8rem;
            color: #888;
            margin-top: 0.3rem;
        }

        .controls {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            padding: 1.5rem;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-medium);
            border: 1px solid rgba(255, 255, 255, 0.2);
            margin-bottom: 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
        }

        .search-form {
            display: flex;
            gap: 0.75rem;
            flex: 1;
            max-width: 400px;
        }

        .search-input {
            flex: 1;
            padding: 0.8rem 1rem;
            border: 2px solid var(--border-light);
            border-radius: 10px;
            font-size: 0.9rem;
            transition: var(--transition);
            background: white;
        }

        .search-input:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 0 3px rgba(0, 25, 94, 0.1);
            transform: translateY(-1px);
        }

        .search-btn {
            background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
            color: white;
            border: none;
            padding: 0.8rem 1.5rem;
            border-radius: 10px;
            cursor: pointer;
            font-weight: 600;
            transition: var(--transition);
            white-space: nowrap;
        }

        .search-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(0, 25, 94, 0.3);
        }

        .articles-table {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border-radius: var(--border-radius);
            overflow: hidden;
            box-shadow: var(--shadow-medium);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        th {
            background: linear-gradient(135deg, #f8f9fa, #e9ecef);
            padding: 1.2rem;
            text-align: right;
            font-weight: 700;
            color: var(--primary-color);
            border-bottom: 2px solid #dee2e6;
            font-size: 0.95rem;
            white-space: nowrap;
        }

        td {
            padding: 1.2rem;
            border-bottom: 1px solid #f0f0f0;
            vertical-align: top;
        }

        tr:hover {
            background: rgba(49, 171, 253, 0.05);
        }

        .article-title {
            font-weight: 600;
            color: var(--primary-color);
            margin-bottom: 0.5rem;
            font-size: 1.1rem;
            line-height: 1.4;
        }

        .article-excerpt {
            color: var(--text-light);
            font-size: 0.9rem;
            line-height: 1.4;
        }

        .article-image {
            width: 70px;
            height: 50px;
            object-fit: cover;
            border-radius: 8px;
            box-shadow: var(--shadow-light);
        }

        .no-image {
            width: 70px;
            height: 50px;
            background: linear-gradient(135deg, #f8f9fa, #e9ecef);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #999;
            font-size: 0.8rem;
        }

        .article-date {
            font-size: 0.85rem;
            color: #888;
            font-weight: 500;
        }

        .article-actions {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
        }

        .status-badge {
            padding: 0.3rem 0.8rem;
            border-radius: 15px;
            font-size: 0.75rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
        }

        .status-published {
            background: rgba(76, 175, 80, 0.1);
            color: #2e7d32;
        }

        .status-draft {
            background: rgba(255, 152, 0, 0.1);
            color: #e65100;
        }

        .video-indicator {
            background: rgba(255, 193, 7, 0.1);
            color: #e65100;
            padding: 0.3rem 0.8rem;
            border-radius: 15px;
            font-size: 0.75rem;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            margin-top: 0.5rem;
        }

        .images-count {
            background: rgba(76, 175, 80, 0.1);
            color: #2e7d32;
            padding: 0.3rem 0.8rem;
            border-radius: 15px;
            font-size: 0.75rem;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            margin-top: 0.5rem;
        }

        .content-preview {
            max-height: 60px;
            overflow: hidden;
            position: relative;
        }

        .empty-state {
            text-align: center;
            padding: 4rem 2rem;
            color: var(--text-light);
        }

        .empty-state i {
            font-size: 4rem;
            margin-bottom: 1.5rem;
            color: var(--accent-color);
            opacity: 0.5;
        }

        .empty-state h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
            color: var(--primary-color);
        }

        .message {
            padding: 1.2rem 2rem;
            border-radius: var(--border-radius);
            margin-bottom: 2rem;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 0.8rem;
            animation: slideIn 0.3s ease-out;
        }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .message-success {
            background: linear-gradient(135deg, #d4edda, #c3e6cb);
            color: #155724;
            border: 1px solid #c3e6cb;
        }

        .message-error {
            background: linear-gradient(135deg, #f8d7da, #f5c6cb);
            color: #721c24;
            border: 1px solid #f5c6cb;
        }

        .message i {
            font-size: 1.2rem;
        }

        /* Modal */
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 2000;
            justify-content: center;
            align-items: center;
            animation: fadeIn 0.3s ease-out;
        }

        .modal.show {
            display: flex;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
            }

            to {
                opacity: 1;
            }
        }

        .modal-content {
            background: white;
            border-radius: var(--border-radius);
            padding: 2rem;
            max-width: 400px;
            text-align: center;
            transform: scale(0.9);
            animation: modalSlideIn 0.3s ease-out forwards;
        }

        @keyframes modalSlideIn {
            to {
                transform: scale(1);
            }
        }

        .modal-icon {
            font-size: 3rem;
            color: #f44336;
            margin-bottom: 1rem;
        }

        .modal-title {
            color: var(--primary-color);
            margin-bottom: 1rem;
            font-size: 1.3rem;
        }

        .modal-text {
            color: var(--text-light);
            margin-bottom: 1.5rem;
            line-height: 1.5;
        }

        .modal-article-title {
            font-weight: bold;
            color: #333;
            margin-bottom: 2rem;
            padding: 0.5rem;
            background: #f8f9fa;
            border-radius: 8px;
        }

        .modal-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
            .main-content {
                padding: 0 1.5rem;
            }

            .header-content {
                padding: 0 1.5rem;
            }
        }

        @media (max-width: 992px) {
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
            }

            .stat-card {
                padding: 1.5rem 1rem;
            }

            .stat-number {
                font-size: 2rem;
            }

            .stat-icon {
                font-size: 1.5rem;
            }
        }

        @media (max-width: 768px) {
            .header-content {
                flex-direction: column;
                gap: 1rem;
                text-align: center;
            }

            .header h1 {
                font-size: 1.5rem;
            }

            .admin-info {
                flex-direction: column;
                gap: 0.5rem;
                font-size: 0.8rem;
            }

            .header-actions {
                flex-direction: column;
                width: 100%;
            }

            .controls {
                flex-direction: column;
                align-items: stretch;
            }

            .search-form {
                max-width: none;
            }

            .stats-grid {
                grid-template-columns: 1fr;
                gap: 1rem;
            }

            .articles-table {
                overflow-x: auto;
            }

            table {
                min-width: 800px;
            }

            .main-content {
                padding: 1rem;
            }

            .modal-content {
                margin: 1rem;
                max-width: calc(100% - 2rem);
            }
        }

        @media (max-width: 576px) {
            .header-content {
                padding: 0 1rem;
            }

            .main-content {
                padding: 0.5rem;
            }

            .stat-card {
                padding: 1rem;
            }

            .controls {
                padding: 1rem;
            }

            .search-form {
                flex-direction: column;
                gap: 0.5rem;
            }

            .search-btn {
                padding: 1rem;
            }

            .header h1 {
                font-size: 1.3rem;
            }

            .btn {
                font-size: 0.8rem;
                padding: 0.6rem 1rem;
            }
        }

        @media (max-width: 480px) {
            .article-actions {
                flex-direction: column;
                gap: 0.3rem;
            }

            .btn {
                font-size: 0.75rem;
                padding: 0.5rem 0.8rem;
            }
        }

        /* Loading Animation */
        .loading {
            display: inline-block;
            width: 20px;
            height: 20px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            border-top-color: white;
            animation: spin 1s ease-in-out infinite;
        }

        @keyframes spin {
            to {
                transform: rotate(360deg);
            }
        }

        .btn.loading {
            pointer-events: none;
            opacity: 0.7;
        }

        .search-btn.loading {
            position: relative;
        }

        .search-btn.loading::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 16px;
            height: 16px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-top: 2px solid white;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: spin 1s linear infinite;
        }

        .search-btn.loading .fas {
            opacity: 0;
        }
    </style>
</head>

<body>
    <!-- Header -->
    <header class="header">
        <div class="header-content">
            <h1><i class="fas fa-tachometer-alt"></i> لوحة إدارة المدونة</h1>
            <div class="admin-info">
                <div class="admin-welcome">
                    مرحباً <?php echo htmlspecialchars($_SESSION['admin_username'] ?? 'المدير'); ?>
                </div>
                <div>
                    <i class="fas fa-clock"></i>
                    آخر دخول: <?php echo date('H:i - Y/m/d', $_SESSION['admin_login_time'] ?? time()); ?>
                </div>
            </div>
            <div class="header-actions">
                <a href="add.php" class="btn btn-primary">
                    <i class="fas fa-plus"></i> مقال جديد
                </a>
                <a href="../blog.php" class="btn btn-secondary" target="_blank">
                    <i class="fas fa-eye"></i> عرض المدونة
                </a>
                <a href="login.php?logout=1" class="btn btn-secondary">
                    <i class="fas fa-sign-out-alt"></i> تسجيل الخروج
                </a>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
        <!-- Messages -->
        <?php if (isset($message) && !empty($message)): ?>
            <div class="message message-<?php echo $message_type; ?>" id="message">
                <i class="fas fa-<?php echo $message_type === 'success' ? 'check-circle' : 'exclamation-triangle'; ?>"></i>
                <?php echo $message; ?>
            </div>
        <?php endif; ?>

        <!-- Statistics -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-newspaper"></i>
                </div>
                <div class="stat-number"><?php echo $total_articles; ?></div>
                <div class="stat-label">إجمالي المقالات</div>
                <div class="stat-extra">منشور: <?php echo $published_articles; ?> | مسودة: <?php echo $draft_articles; ?></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-images"></i>
                </div>
                <div class="stat-number"><?php echo $images_count; ?></div>
                <div class="stat-label">الصور المرفوعة</div>
                <div class="stat-extra"><?php echo formatFileSizeLocal($total_images_size); ?></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-video"></i>
                </div>
                <div class="stat-number"><?php echo $videos_count; ?></div>
                <div class="stat-label">مقالات بفيديو</div>
                <div class="stat-extra">محتوى مرئي تفاعلي</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-chart-line"></i>
                </div>
                <div class="stat-number"><?php echo $today_articles; ?></div>
                <div class="stat-label">مقالات اليوم</div>
                <div class="stat-extra"><?php echo date('Y/m/d'); ?></div>
            </div>
        </div>

        <!-- Controls -->
        <div class="controls">
            <form class="search-form" method="GET" action="" id="searchForm">
                <input
                    type="text"
                    class="search-input"
                    name="search"
                    placeholder="البحث في المقالات... (العنوان أو المحتوى)"
                    value="<?php echo htmlspecialchars($search); ?>"
                    id="searchInput"
                    autocomplete="off">
                <button type="submit" class="search-btn" id="searchBtn">
                    <i class="fas fa-search"></i>
                </button>
            </form>

            <?php if (!empty($search)): ?>
                <a href="index.php" class="btn btn-secondary">
                    <i class="fas fa-times"></i> إلغاء البحث
                </a>
            <?php endif; ?>
        </div>

        <!-- Articles Table -->
        <div class="articles-table">
            <?php if (empty($articles)): ?>
                <div class="empty-state">
                    <i class="fas fa-newspaper"></i>
                    <h3>لا توجد مقالات</h3>
                    <p>
                        <?php if (!empty($search)): ?>
                            لم يتم العثور على مقالات تطابق البحث: "<strong><?php echo htmlspecialchars($search); ?></strong>"
                        <?php else: ?>
                            ابدأ بإنشاء مقالك الأول
                        <?php endif; ?>
                    </p>
                    <a href="add.php" class="btn btn-primary" style="margin-top: 1.5rem;">
                        <i class="fas fa-plus"></i> إنشاء مقال جديد
                    </a>
                </div>
            <?php else: ?>
                <table>
                    <thead>
                        <tr>
                            <th>المقال</th>
                            <th>الصورة الرئيسية</th>
                            <th>المحتوى الإضافي</th>
                            <th>الحالة</th>
                            <th>تاريخ الإنشاء</th>
                            <th>العمليات</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($articles as $article): ?>
                            <tr>
                                <td>
                                    <div class="article-title"><?php echo htmlspecialchars($article['title']); ?></div>
                                    <div class="content-preview">
                                        <div class="article-excerpt">
                                            <?php echo createExcerptLocal($article['content']); ?>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <?php if (!empty($article['imagefeatured'])): ?>
                                        <img src="../<?php echo htmlspecialchars($article['imagefeatured']); ?>"
                                            class="article-image"
                                            alt="صورة المقال"
                                            onerror="this.parentElement.innerHTML='<div class=\'no-image\'><i class=\'fas fa-image\'></i></div>'"
                                            title="<?php echo htmlspecialchars($article['title']); ?>">
                                    <?php else: ?>
                                        <div class="no-image">
                                            <i class="fas fa-image"></i>
                                        </div>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <?php
                                    $additional_images = parseAdditionalImagesLocal($article['additional-image']);
                                    $additional_count = count($additional_images);
                                    ?>

                                    <?php if ($additional_count > 0): ?>
                                        <div class="images-count">
                                            <i class="fas fa-images"></i>
                                            <?php echo $additional_count; ?> صور إضافية
                                        </div>
                                    <?php endif; ?>

                                    <?php if (!empty($article['link-video'])): ?>
                                        <div class="video-indicator">
                                            <i class="fas fa-video"></i>
                                            يحتوي على فيديو
                                        </div>
                                    <?php endif; ?>

                                    <?php if (!$additional_count && empty($article['link-video'])): ?>
                                        <span style="color: #999; font-size: 0.8rem;">نص فقط</span>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <div class="status-badge status-<?php echo $article['status']; ?>">
                                        <?php echo $article['status'] === 'published' ? 'منشور' : 'مسودة'; ?>
                                    </div>
                                </td>
                                <td>
                                    <div class="article-date">
                                        <i class="fas fa-calendar-alt"></i>
                                        <?php echo formatDateArabic($article['created_at']); ?>
                                    </div>
                                    <?php if ($article['updated_at'] !== $article['created_at']): ?>
                                        <div class="article-date" style="font-size: 0.75rem; color: #aaa; margin-top: 0.2rem;">
                                            <i class="fas fa-edit"></i>
                                            آخر تحديث: <?php echo formatDateArabic($article['updated_at']); ?>
                                        </div>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <div class="article-actions">
                                        <a href="../article.php?id=<?php echo $article['id']; ?>"
                                            class="btn btn-view" target="_blank" title="معاينة المقال">
                                            <i class="fas fa-eye"></i>
                                        </a>
                                        <a href="add.php?id=<?php echo $article['id']; ?>"
                                            class="btn btn-edit" title="تعديل المقال">
                                            <i class="fas fa-edit"></i>
                                        </a>
                                        <button onclick="confirmDelete(<?php echo $article['id']; ?>, '<?php echo htmlspecialchars(addslashes($article['title'])); ?>')"
                                            class="btn btn-danger" title="حذف المقال نهائياً">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php endif; ?>
        </div>
    </main>

    <!-- Delete Confirmation Modal -->
    <div id="deleteModal" class="modal">
        <div class="modal-content">
            <div class="modal-icon">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <h3 class="modal-title">تأكيد الحذف</h3>
            <p class="modal-text">هل أنت متأكد من حذف هذا المقال؟<br>لا يمكن التراجع عن هذا الإجراء.</p>
            <div class="modal-article-title" id="articleToDelete"></div>
            <div class="modal-actions">
                <button onclick="closeDeleteModal()" class="btn btn-secondary">إلغاء</button>
                <button onclick="executeDelete()" class="btn btn-danger" id="confirmDeleteBtn">
                    <i class="fas fa-trash"></i> حذف نهائياً
                </button>
            </div>
        </div>
    </div>

    <script>
        let deleteArticleId = null;

        // تحسين البحث مع التحقق من الإدخال
        document.addEventListener('DOMContentLoaded', function() {
            const searchForm = document.getElementById('searchForm');
            const searchInput = document.getElementById('searchInput');
            const searchBtn = document.getElementById('searchBtn');

            if (searchForm && searchInput && searchBtn) {
                searchForm.addEventListener('submit', function(e) {
                    const searchTerm = searchInput.value.trim();

                    if (searchTerm.length === 0) {
                        // إذا كان البحث فارغ، اذهب إلى الصفحة الرئيسية بدون بحث
                        window.location.href = 'index.php';
                        e.preventDefault();
                        return false;
                    }

                    if (searchTerm.length < 2) {
                        e.preventDefault();
                        alert('يرجى إدخال كلمتين على الأقل للبحث');
                        searchInput.focus();
                        return false;
                    }

                    // إضافة تأثير التحميل
                    searchBtn.classList.add('loading');
                    searchBtn.disabled = true;

                    // السماح للنموذج بالإرسال
                    return true;
                });

                // البحث السريع عند الضغط على Enter
                searchInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        searchForm.dispatchEvent(new Event('submit'));
                    }
                });

                // تنظيف البحث عند التركيز
                searchInput.addEventListener('focus', function() {
                    this.select();
                });
            }
        });

        function confirmDelete(articleId, articleTitle) {
            deleteArticleId = articleId;
            document.getElementById('articleToDelete').textContent = '"' + articleTitle + '"';
            const modal = document.getElementById('deleteModal');
            modal.classList.add('show');

            setTimeout(() => {
                modal.querySelector('.btn-secondary').focus();
            }, 100);
        }

        function closeDeleteModal() {
            const modal = document.getElementById('deleteModal');
            modal.classList.remove('show');
            deleteArticleId = null;
        }

        function executeDelete() {
            if (deleteArticleId) {
                const confirmBtn = document.getElementById('confirmDeleteBtn');
                confirmBtn.classList.add('loading');
                confirmBtn.disabled = true;
                confirmBtn.innerHTML = '<div class="loading"></div> جاري الحذف...';

                // إضافة delay قصير لإظهار التأثير
                setTimeout(() => {
                    const deleteUrl = `?delete=${deleteArticleId}`;
                    const currentSearch = new URLSearchParams(window.location.search).get('search');
                    if (currentSearch) {
                        window.location.href = deleteUrl + '&search=' + encodeURIComponent(currentSearch);
                    } else {
                        window.location.href = deleteUrl;
                    }
                }, 500);
            }
        }

        // Modal event handlers
        const modal = document.getElementById('deleteModal');

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('show')) {
                closeDeleteModal();
            }
        });

        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeDeleteModal();
            }
        });

        // Auto-hide messages
        document.addEventListener('DOMContentLoaded', function() {
            const messages = document.querySelectorAll('.message');
            messages.forEach(message => {
                setTimeout(() => {
                    message.style.opacity = '0';
                    message.style.transform = 'translateY(-20px)';
                    message.style.transition = 'all 0.3s ease';
                    setTimeout(() => {
                        if (message.parentNode) {
                            message.remove();
                        }
                    }, 300);
                }, 5000);
            });
        });

        // تحسين إمكانية الوصول
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', function() {
            document.body.classList.remove('keyboard-navigation');
        });

        // دعم البحث السريع بـ Ctrl+F
        document.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
                e.preventDefault();
                const searchInput = document.getElementById('searchInput');
                if (searchInput) {
                    searchInput.focus();
                    searchInput.select();
                }
            }
        });
    </script>

    <style>
        /* تحسينات accessibility */
        .keyboard-navigation .btn:focus,
        .keyboard-navigation .search-input:focus,
        .keyboard-navigation .search-btn:focus {
            outline: 3px solid var(--accent-color);
            outline-offset: 2px;
        }

        /* تحسينات إضافية للجوال */
        @media (max-width: 480px) {
            .modal-content {
                margin: 0.5rem;
                padding: 1.5rem;
            }

            .modal-actions {
                flex-direction: column;
                gap: 0.5rem;
            }

            .modal-actions .btn {
                width: 100%;
            }
        }

        /* تحسين الطباعة */
        @media print {

            .header-actions,
            .controls,
            .article-actions,
            .modal {
                display: none;
            }

            .articles-table {
                box-shadow: none;
                border: 1px solid #ddd;
            }

            .stat-card {
                break-inside: avoid;
            }
        }
    </style>
</body>

</html>