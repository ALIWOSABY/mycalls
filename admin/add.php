<?php
require_once 'auth.php';
require_once '../config.php';

// حماية الصفحة
requireAdminLogin();

$db = new Database();

// تحديد ما إذا كان تعديل أم إضافة
$is_edit = isset($_GET['id']) && is_numeric($_GET['id']);
$article_id = $is_edit ? (int)$_GET['id'] : null;

// متغيرات النموذج
$title = '';
$imagefeatured = '';
$content = '';
$additional_images = [];
$link_video = '';
$status = 'published';
$message = '';
$message_type = '';

// في حالة التعديل، جلب بيانات المقال
if ($is_edit) {
    $article = $db->getArticleAdmin($article_id);
    if (!$article) {
        header("Location: index.php");
        exit;
    }

    $title = $article['title'];
    $imagefeatured = $article['imagefeatured'];
    $content = $article['content'];
    $additional_images = parseAdditionalImages($article['additional-image']);
    $link_video = $article['link-video'];
    $status = $article['status'];
}

// معالجة النموذج عند الإرسال
if ($_POST) {
    $title = sanitize($_POST['title'] ?? '');
    $content = $_POST['content'] ?? ''; // لا نستخدم sanitize للمحتوى لأنه قد يحتوي على HTML
    $link_video = sanitize($_POST['link_video'] ?? '');
    $status = in_array($_POST['status'] ?? '', ['draft', 'published']) ? $_POST['status'] : 'published';

    // معالجة الصور الإضافية من النص
    $additional_images_text = $_POST['additional_images'] ?? '';
    $additional_images = array_filter(array_map('trim', explode("\n", $additional_images_text)));

    // التحقق من صحة البيانات
    $errors = [];

    if (empty($title)) {
        $errors[] = "عنوان المقال مطلوب";
    }

    if (empty($content)) {
        $errors[] = "محتوى المقال مطلوب";
    }

    // التحقق من رابط الفيديو
    if (!empty($link_video)) {
        if (!isValidUrl($link_video)) {
            $errors[] = "رابط الفيديو غير صحيح";
        }
    }

    // معالجة رفع الصورة الرئيسية
    $new_imagefeatured = $imagefeatured; // الاحتفاظ بالصورة الحالية

    if (isset($_FILES['imagefeatured']) && $_FILES['imagefeatured']['error'] === UPLOAD_ERR_OK) {
        $upload_result = uploadSingleImage($_FILES['imagefeatured']);
        if ($upload_result['success']) {
            // حذف الصورة القديمة إذا كانت موجودة
            if (!empty($imagefeatured)) {
                deleteImage($imagefeatured);
            }
            $new_imagefeatured = $upload_result['url'];
        } else {
            $errors[] = "خطأ في رفع الصورة الرئيسية: " . $upload_result['error'];
        }
    }

    // معالجة رفع الصور الإضافية
    $new_additional_images = $additional_images; // الاحتفاظ بالصور الحالية

    if (isset($_FILES['additional_images_upload']) && !empty($_FILES['additional_images_upload']['tmp_name'][0])) {
        $upload_result = uploadMultipleImages($_FILES['additional_images_upload']);
        if ($upload_result['success']) {
            $new_additional_images = array_merge($new_additional_images, $upload_result['uploaded_files']);
        } else {
            $errors[] = "خطأ في رفع الصور الإضافية";
        }
    }

    if (empty($errors)) {
        $data = [
            'title' => $title,
            'imagefeatured' => $new_imagefeatured,
            'content' => $content,
            'additional-image' => encodeAdditionalImages($new_additional_images),
            'link-video' => $link_video,
            'status' => $status
        ];

        if ($is_edit) {
            // تحديث المقال
            if ($db->updateArticle($article_id, $data)) {
                $message = "تم تحديث المقال بنجاح";
                $message_type = "success";

                // تحديث المتغيرات المحلية
                $imagefeatured = $new_imagefeatured;
                $additional_images = $new_additional_images;
            } else {
                $message = "حدث خطأ في تحديث المقال";
                $message_type = "error";
            }
        } else {
            // إضافة مقال جديد
            if ($db->addArticle($data)) {
                $message = "تم إنشاء المقال بنجاح";
                $message_type = "success";

                // إعادة تعيين النموذج بعد الإضافة الناجحة
                $title = '';
                $imagefeatured = '';
                $content = '';
                $additional_images = [];
                $link_video = '';
                $status = 'published';
            } else {
                $message = "حدث خطأ في إنشاء المقال";
                $message_type = "error";
            }
        }
    } else {
        $message = implode('<br>', $errors);
        $message_type = "error";
    }
}

$page_title = $is_edit ? "تعديل المقال" : "إضافة مقال جديد";
?>

<!DOCTYPE html>
<html lang="ar" dir="rtl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $page_title; ?> - إدارة المدونة</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'IBM Plex Sans Arabic', sans-serif;
            background: linear-gradient(135deg, #00195e 0%, #004cb7 50%, #31abfd 100%);
            min-height: 100vh;
            color: #333;
            line-height: 1.6;
        }

        .header {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            color: #00195e;
            padding: 1.5rem 0;
            box-shadow: 0 2px 20px rgba(0, 25, 94, 0.15);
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
            background: linear-gradient(90deg, #00195e 0%, #004cb7 25%, #31abfd 50%, #004cb7 75%, #00195e 100%);
        }

        .header-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .header h1 {
            font-size: 1.8rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 0.8rem;
        }

        .header-actions {
            display: flex;
            gap: 1rem;
        }

        .btn {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            text-decoration: none;
            font-weight: 600;
            font-size: 0.9rem;
            transition: all 0.3s;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            position: relative;
            overflow: hidden;
        }

        .btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
            transition: left 0.5s ease;
        }

        .btn:hover::before {
            left: 100%;
        }

        .btn-secondary {
            background: rgba(0, 25, 94, 0.1);
            color: #00195e;
            border: 1px solid rgba(0, 25, 94, 0.2);
        }

        .btn-secondary:hover {
            background: rgba(0, 25, 94, 0.2);
            transform: translateY(-1px);
        }

        .btn-primary {
            background: linear-gradient(135deg, #31abfd, #004cb7);
            color: white;
            box-shadow: 0 4px 15px rgba(49, 171, 253, 0.3);
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 25px rgba(49, 171, 253, 0.4);
        }

        .btn-success {
            background: linear-gradient(135deg, #4caf50, #45a049);
            color: white;
            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
        }

        .btn-success:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 25px rgba(76, 175, 80, 0.4);
        }

        .main-content {
            max-width: 1200px;
            margin: 2rem auto;
            padding: 0 2rem;
        }

        .form-container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            padding: 2.5rem;
            border-radius: 15px;
            box-shadow: 0 10px 40px rgba(0, 25, 94, 0.15);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            margin-bottom: 1.5rem;
        }

        .form-group {
            margin-bottom: 1.5rem;
        }

        .form-group.full-width {
            grid-column: 1 / -1;
        }

        .form-label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: #333;
            font-size: 1rem;
        }

        .form-label .required {
            color: #f44336;
        }

        .form-input,
        .form-textarea,
        .form-select {
            width: 100%;
            padding: 1rem;
            border: 2px solid #e0e0e0;
            border-radius: 10px;
            font-size: 1rem;
            font-family: inherit;
            transition: all 0.3s ease;
            background: white;
        }

        .form-input:focus,
        .form-textarea:focus,
        .form-select:focus {
            outline: none;
            border-color: #00195e;
            box-shadow: 0 0 0 3px rgba(0, 25, 94, 0.1);
            transform: translateY(-1px);
        }

        .form-textarea {
            min-height: 120px;
            resize: vertical;
        }

        .form-help {
            font-size: 0.85rem;
            color: #666;
            margin-top: 0.3rem;
        }

        .file-upload-area {
            border: 2px dashed #ddd;
            border-radius: 10px;
            padding: 2rem;
            text-align: center;
            background: #fafafa;
            transition: all 0.3s ease;
            cursor: pointer;
        }

        .file-upload-area:hover {
            border-color: #00195e;
            background: rgba(0, 25, 94, 0.02);
        }

        .file-upload-area.dragover {
            border-color: #31abfd;
            background: rgba(49, 171, 253, 0.1);
        }

        .file-upload-icon {
            font-size: 3rem;
            color: #31abfd;
            margin-bottom: 1rem;
        }

        .file-upload-text {
            color: #666;
            margin-bottom: 1rem;
        }

        .file-input {
            display: none;
        }

        .image-preview {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 1rem;
            margin-top: 1rem;
        }

        .image-preview-item {
            position: relative;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .image-preview-img {
            width: 100%;
            height: 120px;
            object-fit: cover;
        }

        .image-preview-remove {
            position: absolute;
            top: 5px;
            right: 5px;
            background: rgba(244, 67, 54, 0.9);
            color: white;
            border: none;
            border-radius: 50%;
            width: 25px;
            height: 25px;
            cursor: pointer;
            font-size: 0.8rem;
            transition: all 0.3s ease;
        }

        .image-preview-remove:hover {
            background: #f44336;
            transform: scale(1.1);
        }

        .editor-container {
            border: 2px solid #e0e0e0;
            border-radius: 10px;
            overflow: hidden;
            background: white;
            transition: all 0.3s ease;
        }

        .editor-container:focus-within {
            border-color: #00195e;
            box-shadow: 0 0 0 3px rgba(0, 25, 94, 0.1);
        }

        .editor-toolbar {
            background: linear-gradient(135deg, #f8f9fa, #e9ecef);
            padding: 0.8rem;
            border-bottom: 1px solid #dee2e6;
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
        }

        .editor-btn {
            background: white;
            border: 1px solid #ddd;
            padding: 0.5rem 0.8rem;
            border-radius: 5px;
            cursor: pointer;
            font-size: 0.85rem;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 0.3rem;
        }

        .editor-btn:hover {
            background: #e9ecef;
            border-color: #00195e;
        }

        .editor-btn.active {
            background: #00195e;
            color: white;
            border-color: #00195e;
        }

        #content-editor {
            border: none;
            padding: 1.5rem;
            min-height: 350px;
            font-size: 1rem;
            line-height: 1.8;
            resize: vertical;
        }

        .form-actions {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
            margin-top: 2.5rem;
            flex-wrap: wrap;
            padding-top: 2rem;
            border-top: 1px solid #eee;
        }

        .message {
            padding: 1.2rem 2rem;
            border-radius: 12px;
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

        .preview-container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            padding: 2.5rem;
            border-radius: 15px;
            box-shadow: 0 10px 40px rgba(0, 25, 94, 0.15);
            border: 1px solid rgba(255, 255, 255, 0.2);
            margin-top: 2rem;
            display: none;
        }

        .preview-image {
            width: 100%;
            max-height: 300px;
            object-fit: cover;
            border-radius: 10px;
            margin-bottom: 1.5rem;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        .preview-title {
            font-size: 2.2rem;
            font-weight: bold;
            color: #00195e;
            margin-bottom: 1rem;
            line-height: 1.3;
        }

        .preview-content {
            font-size: 1.1rem;
            line-height: 1.8;
            color: #444;
        }

        .preview-content h2,
        .preview-content h3 {
            color: #00195e;
            margin: 2rem 0 1rem 0;
        }

        .preview-content p {
            margin-bottom: 1.5rem;
        }

        .preview-content ul,
        .preview-content ol {
            margin: 1.5rem 0;
            padding-right: 2rem;
        }

        .preview-content blockquote {
            border-right: 4px solid #31abfd;
            padding: 1rem 1.5rem;
            margin: 2rem 0;
            background: rgba(49, 171, 253, 0.05);
            border-radius: 5px;
            font-style: italic;
        }

        .video-preview {
            margin-top: 1.5rem;
        }

        .video-embed {
            width: 100%;
            height: 315px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        .char-counter {
            font-size: 0.8rem;
            color: #666;
            text-align: left;
            margin-top: 0.3rem;
        }

        .char-counter.warning {
            color: #ff9800;
        }

        .char-counter.danger {
            color: #f44336;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .header-content {
                flex-direction: column;
                gap: 1rem;
                text-align: center;
            }

            .header-actions {
                flex-direction: column;
                width: 100%;
            }

            .main-content {
                padding: 1rem;
            }

            .form-container {
                padding: 1.5rem;
            }

            .form-row {
                grid-template-columns: 1fr;
                gap: 0;
            }

            .form-actions {
                flex-direction: column;
                align-items: stretch;
            }

            .editor-toolbar {
                gap: 0.3rem;
            }

            .editor-btn {
                font-size: 0.8rem;
                padding: 0.4rem 0.6rem;
            }

            .preview-title {
                font-size: 1.8rem;
            }
        }

        /* Loading states */
        .btn.loading {
            pointer-events: none;
            opacity: 0.7;
        }

        .btn.loading::after {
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

        @keyframes spin {
            from {
                transform: translate(-50%, -50%) rotate(0deg);
            }

            to {
                transform: translate(-50%, -50%) rotate(360deg);
            }
        }

        /* Drag and drop styles */
        .file-upload-area.dragover {
            transform: scale(1.02);
        }

        /* Animations */
        .form-container {
            animation: fadeInUp 0.6s ease-out;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    </style>
</head>

<body>
    <!-- Header -->
    <header class="header">
        <div class="header-content">
            <h1><i class="fas fa-edit"></i> <?php echo $page_title; ?></h1>
            <div class="header-actions">
                <a href="index.php" class="btn btn-secondary">
                    <i class="fas fa-arrow-right"></i> العودة للقائمة
                </a>
                <?php if ($is_edit): ?>
                    <a href="../article.php?id=<?php echo $article_id; ?>" class="btn btn-secondary" target="_blank">
                        <i class="fas fa-eye"></i> معاينة المقال
                    </a>
                <?php endif; ?>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
        <!-- Messages -->
        <?php if ($message): ?>
            <div class="message message-<?php echo $message_type; ?>">
                <i class="fas fa-<?php echo $message_type === 'success' ? 'check-circle' : 'exclamation-triangle'; ?>"></i>
                <?php echo $message; ?>
            </div>
        <?php endif; ?>

        <!-- Form -->
        <form method="POST" enctype="multipart/form-data" class="form-container" id="article-form">
            <!-- العنوان -->
            <div class="form-group">
                <label class="form-label">
                    عنوان المقال <span class="required">*</span>
                </label>
                <input
                    type="text"
                    name="title"
                    class="form-input"
                    value="<?php echo htmlspecialchars($title); ?>"
                    required
                    placeholder="اكتب عنوان جذاب للمقال..."
                    maxlength="255"
                    id="title-input">
                <div class="char-counter" id="title-counter">0/255</div>
            </div>

            <!-- الصور والفيديو -->
            <div class="form-row">
                <!-- الصورة الرئيسية -->
                <div class="form-group">
                    <label class="form-label">الصورة البارزة</label>
                    <div class="file-upload-area" onclick="document.getElementById('imagefeatured').click()" id="main-upload-area">
                        <div class="file-upload-icon">
                            <i class="fas fa-image"></i>
                        </div>
                        <div class="file-upload-text">
                            <strong>اختر صورة رئيسية</strong><br>
                            أو اسحب الصورة هنا
                        </div>
                        <input type="file" name="imagefeatured" id="imagefeatured" class="file-input" accept="image/*">
                    </div>
                    <div class="form-help">الحد الأقصى 5MB - يُفضل 800x400 بكسل</div>

                    <?php if ($imagefeatured): ?>
                        <div class="image-preview" style="margin-top: 1rem;">
                            <div class="image-preview-item">
                                <img src="../<?php echo htmlspecialchars($imagefeatured); ?>" class="image-preview-img" alt="الصورة الرئيسية">
                                <button type="button" class="image-preview-remove" onclick="removeMainImage()">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                    <?php endif; ?>
                </div>

                <!-- رابط الفيديو -->
                <div class="form-group">
                    <label class="form-label">رابط الفيديو</label>
                    <input
                        type="url"
                        name="link_video"
                        class="form-input"
                        value="<?php echo htmlspecialchars($link_video); ?>"
                        placeholder="https://www.youtube.com/watch?v=..."
                        id="video-input">
                    <div class="form-help">رابط يوتيوب أو فيديو آخر (اختياري)</div>

                    <div id="video-preview" class="video-preview" style="display: none;">
                        <iframe class="video-embed" src="" frameborder="0" allowfullscreen></iframe>
                    </div>
                </div>
            </div>

            <!-- الصور الإضافية -->
            <div class="form-group">
                <label class="form-label">صور إضافية</label>

                <!-- رفع ملفات -->
                <div class="file-upload-area" onclick="document.getElementById('additional_images_upload').click()" id="additional-upload-area">
                    <div class="file-upload-icon">
                        <i class="fas fa-images"></i>
                    </div>
                    <div class="file-upload-text">
                        <strong>اختر صور إضافية</strong><br>
                        يمكن اختيار عدة صور معاً
                    </div>
                    <input type="file" name="additional_images_upload[]" id="additional_images_upload" class="file-input" accept="image/*" multiple>
                </div>

                <!-- روابط نصية -->
                <textarea
                    name="additional_images"
                    class="form-textarea"
                    style="margin-top: 1rem;"
                    placeholder="أو أدخل روابط الصور (رابط واحد في كل سطر)..."
                    rows="4"><?php echo implode("\n", $additional_images); ?></textarea>
                <div class="form-help">يمكنك رفع صور أو إدخال روابط خارجية</div>

                <?php if (!empty($additional_images)): ?>
                    <div class="image-preview" id="additional-images-preview">
                        <?php foreach ($additional_images as $index => $image): ?>
                            <div class="image-preview-item" data-index="<?php echo $index; ?>">
                                <img src="../<?php echo htmlspecialchars($image); ?>" class="image-preview-img" alt="صورة إضافية">
                                <button type="button" class="image-preview-remove" onclick="removeAdditionalImage(<?php echo $index; ?>)">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>
            </div>

            <!-- محتوى المقال -->
            <div class="form-group">
                <label class="form-label">
                    محتوى المقال <span class="required">*</span>
                </label>
                <div class="editor-container">
                    <div class="editor-toolbar">
                        <button type="button" class="editor-btn" onclick="formatText('bold')" title="نص عريض">
                            <i class="fas fa-bold"></i>
                        </button>
                        <button type="button" class="editor-btn" onclick="formatText('italic')" title="نص مائل">
                            <i class="fas fa-italic"></i>
                        </button>
                        <button type="button" class="editor-btn" onclick="formatText('underline')" title="نص مسطر">
                            <i class="fas fa-underline"></i>
                        </button>
                        <button type="button" class="editor-btn" onclick="insertHeading(2)" title="عنوان فرعي كبير">
                            H2
                        </button>
                        <button type="button" class="editor-btn" onclick="insertHeading(3)" title="عنوان فرعي صغير">
                            H3
                        </button>
                        <button type="button" class="editor-btn" onclick="insertList('ul')" title="قائمة نقطية">
                            <i class="fas fa-list-ul"></i>
                        </button>
                        <button type="button" class="editor-btn" onclick="insertList('ol')" title="قائمة مرقمة">
                            <i class="fas fa-list-ol"></i>
                        </button>
                        <button type="button" class="editor-btn" onclick="insertLink()" title="إدراج رابط">
                            <i class="fas fa-link"></i>
                        </button>
                        <button type="button" class="editor-btn" onclick="insertBlockquote()" title="اقتباس">
                            <i class="fas fa-quote-right"></i>
                        </button>
                        <button type="button" class="editor-btn" onclick="togglePreview()" title="معاينة المقال">
                            <i class="fas fa-eye"></i> معاينة
                        </button>
                    </div>
                    <textarea
                        name="content"
                        id="content-editor"
                        required
                        placeholder="اكتب محتوى مقالك هنا... يمكنك استخدام HTML للتنسيق"><?php echo htmlspecialchars($content); ?></textarea>
                </div>
                <div class="char-counter" id="content-counter">0 كلمة | وقت القراءة: 0 دقيقة</div>
            </div>

            <!-- حالة النشر -->
            <div class="form-group">
                <label class="form-label">حالة النشر</label>
                <select name="status" class="form-select">
                    <option value="published" <?php echo $status === 'published' ? 'selected' : ''; ?>>
                        منشور - متاح للجمهور
                    </option>
                    <option value="draft" <?php echo $status === 'draft' ? 'selected' : ''; ?>>
                        مسودة - غير متاح للجمهور
                    </option>
                </select>
            </div>

            <!-- أزرار العمليات -->
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="togglePreview()">
                    <i class="fas fa-eye"></i> معاينة المقال
                </button>
                <button type="submit" name="save_draft" class="btn btn-primary" onclick="setStatus('draft')">
                    <i class="fas fa-save"></i> حفظ كمسودة
                </button>
                <button type="submit" name="publish" class="btn btn-success" onclick="setStatus('published')">
                    <i class="fas fa-globe"></i> <?php echo $is_edit ? 'تحديث' : 'نشر'; ?> المقال
                </button>
            </div>
        </form>

        <!-- Preview Container -->
        <div class="preview-container" id="preview-container">
            <h2 style="text-align: center; margin-bottom: 2rem; color: #00195e;">
                <i class="fas fa-eye"></i> معاينة المقال
            </h2>
            <div id="preview-image-container"></div>
            <div id="preview-title" class="preview-title"></div>
            <div id="preview-content" class="preview-content"></div>
            <div id="preview-video-container"></div>
            <div id="preview-additional-images"></div>

            <div style="text-align: center; margin-top: 2rem;">
                <button type="button" class="btn btn-primary" onclick="togglePreview()">
                    <i class="fas fa-edit"></i> العودة للتعديل
                </button>
            </div>
        </div>
    </main>

    <script>
        let isPreviewMode = false;
        let additionalImagesArray = <?php echo json_encode($additional_images); ?>;

        // DOM Ready
        document.addEventListener('DOMContentLoaded', function() {
            initializeForm();
            updateCounters();
        });

        function initializeForm() {
            // إعداد مستمعي الأحداث
            setupEventListeners();

            // إعداد الدراج والإفلات
            setupDragAndDrop();

            // معاينة الفيديو
            updateVideoPreview();

            // إخفاء الرسائل تلقائياً
            autoHideMessages();

            // تفعيل الحفظ التلقائي
            setupAutoSave();
        }

        function setupEventListeners() {
            // مستمع التغييرات في العنوان
            const titleInput = document.getElementById('title-input');
            if (titleInput) {
                titleInput.addEventListener('input', updateTitleCounter);
            }

            // مستمع التغييرات في المحتوى
            const contentEditor = document.getElementById('content-editor');
            if (contentEditor) {
                contentEditor.addEventListener('input', updateContentCounter);
                contentEditor.addEventListener('keyup', updateContentCounter);
            }

            // مستمع التغييرات في رابط الفيديو
            const videoInput = document.getElementById('video-input');
            if (videoInput) {
                videoInput.addEventListener('input', updateVideoPreview);
                videoInput.addEventListener('blur', updateVideoPreview);
            }

            // مستمع تغييرات الصورة الرئيسية
            const mainImageInput = document.getElementById('imagefeatured');
            if (mainImageInput) {
                mainImageInput.addEventListener('change', handleMainImageChange);
            }

            // مستمع تغييرات الصور الإضافية
            const additionalImagesInput = document.getElementById('additional_images_upload');
            if (additionalImagesInput) {
                additionalImagesInput.addEventListener('change', handleAdditionalImagesChange);
            }

            // اختصارات لوحة المفاتيح
            document.addEventListener('keydown', handleKeyboardShortcuts);
        }

        function setupDragAndDrop() {
            const uploadAreas = document.querySelectorAll('.file-upload-area');

            uploadAreas.forEach(area => {
                area.addEventListener('dragover', function(e) {
                    e.preventDefault();
                    this.classList.add('dragover');
                });

                area.addEventListener('dragleave', function() {
                    this.classList.remove('dragover');
                });

                area.addEventListener('drop', function(e) {
                    e.preventDefault();
                    this.classList.remove('dragover');

                    const files = e.dataTransfer.files;
                    if (files.length > 0) {
                        if (this.id === 'main-upload-area') {
                            document.getElementById('imagefeatured').files = files;
                            handleMainImageChange();
                        } else if (this.id === 'additional-upload-area') {
                            document.getElementById('additional_images_upload').files = files;
                            handleAdditionalImagesChange();
                        }
                    }
                });
            });
        }

        function updateTitleCounter() {
            const titleInput = document.getElementById('title-input');
            const counter = document.getElementById('title-counter');
            const length = titleInput.value.length;

            counter.textContent = `${length}/255`;

            if (length > 200) {
                counter.className = 'char-counter danger';
            } else if (length > 150) {
                counter.className = 'char-counter warning';
            } else {
                counter.className = 'char-counter';
            }
        }

        function updateContentCounter() {
            const contentEditor = document.getElementById('content-editor');
            const counter = document.getElementById('content-counter');
            const content = contentEditor.value;

            // حساب عدد الكلمات (إزالة HTML tags)
            const text = content.replace(/<[^>]*>/g, '').trim();
            const words = text ? text.split(/\s+/).length : 0;
            const readTime = Math.ceil(words / 200); // متوسط سرعة القراءة

            counter.textContent = `${words} كلمة | وقت القراءة: ${readTime} دقيقة`;
        }

        function updateVideoPreview() {
            const videoInput = document.getElementById('video-input');
            const preview = document.getElementById('video-preview');
            const iframe = preview.querySelector('iframe');
            const url = videoInput.value.trim();

            if (url && isValidVideoUrl(url)) {
                const embedUrl = getVideoEmbedUrl(url);
                if (embedUrl) {
                    iframe.src = embedUrl;
                    preview.style.display = 'block';
                } else {
                    preview.style.display = 'none';
                }
            } else {
                preview.style.display = 'none';
            }
        }

        function isValidVideoUrl(url) {
            const patterns = [
                /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
                /vimeo\.com\/(\d+)/,
                /dailymotion\.com\/video\/([^_]+)/
            ];

            return patterns.some(pattern => pattern.test(url));
        }

        function getVideoEmbedUrl(url) {
            // YouTube
            let match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
            if (match) {
                return `https://www.youtube.com/embed/${match[1]}`;
            }

            // Vimeo
            match = url.match(/vimeo\.com\/(\d+)/);
            if (match) {
                return `https://player.vimeo.com/video/${match[1]}`;
            }

            // Dailymotion
            match = url.match(/dailymotion\.com\/video\/([^_]+)/);
            if (match) {
                return `https://www.dailymotion.com/embed/video/${match[1]}`;
            }

            return null;
        }

        function handleMainImageChange() {
            const input = document.getElementById('imagefeatured');
            const file = input.files[0];

            if (file) {
                if (validateImageFile(file)) {
                    showImagePreview(file, 'main');
                } else {
                    input.value = '';
                    showNotification('نوع الملف غير مدعوم أو حجمه كبير جداً', 'error');
                }
            }
        }

        function handleAdditionalImagesChange() {
            const input = document.getElementById('additional_images_upload');
            const files = Array.from(input.files);

            files.forEach(file => {
                if (validateImageFile(file)) {
                    showImagePreview(file, 'additional');
                }
            });
        }

        function validateImageFile(file) {
            const maxSize = 5 * 1024 * 1024; // 5MB
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

            return file.size <= maxSize && allowedTypes.includes(file.type);
        }

        function showImagePreview(file, type) {
            const reader = new FileReader();

            reader.onload = function(e) {
                if (type === 'main') {
                    // معاينة الصورة الرئيسية
                    const preview = `
                        <div class="image-preview" style="margin-top: 1rem;">
                            <div class="image-preview-item">
                                <img src="${e.target.result}" class="image-preview-img" alt="الصورة الرئيسية">
                                <button type="button" class="image-preview-remove" onclick="removeMainImagePreview()">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                    `;

                    // إزالة المعاينة السابقة
                    const existingPreview = document.querySelector('#main-upload-area + .form-help + .image-preview');
                    if (existingPreview) {
                        existingPreview.remove();
                    }

                    // إضافة المعاينة الجديدة
                    const helpText = document.querySelector('#main-upload-area + .form-help');
                    helpText.insertAdjacentHTML('afterend', preview);
                }
            };

            reader.readAsDataURL(file);
        }

        function removeMainImage() {
            if (confirm('هل أنت متأكد من حذف الصورة الرئيسية؟')) {
                window.location.href = `?id=<?php echo $article_id ?? ''; ?>&remove_main=1`;
            }
        }

        function removeMainImagePreview() {
            document.getElementById('imagefeatured').value = '';
            const preview = document.querySelector('#main-upload-area + .form-help + .image-preview');
            if (preview) {
                preview.remove();
            }
        }

        function removeAdditionalImage(index) {
            if (confirm('هل أنت متأكد من حذف هذه الصورة؟')) {
                additionalImagesArray.splice(index, 1);
                updateAdditionalImagesTextarea();
                updateAdditionalImagesPreview();
            }
        }

        function updateAdditionalImagesTextarea() {
            const textarea = document.querySelector('textarea[name="additional_images"]');
            textarea.value = additionalImagesArray.join('\n');
        }

        function updateAdditionalImagesPreview() {
            const preview = document.getElementById('additional-images-preview');
            if (preview) {
                if (additionalImagesArray.length === 0) {
                    preview.remove();
                } else {
                    let html = '';
                    additionalImagesArray.forEach((image, index) => {
                        html += `
                            <div class="image-preview-item" data-index="${index}">
                                <img src="../${image}" class="image-preview-img" alt="صورة إضافية">
                                <button type="button" class="image-preview-remove" onclick="removeAdditionalImage(${index})">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        `;
                    });
                    preview.innerHTML = html;
                }
            }
        }

        // وظائف تنسيق النص
        function formatText(command) {
            const editor = document.getElementById('content-editor');
            const start = editor.selectionStart;
            const end = editor.selectionEnd;
            const selectedText = editor.value.substring(start, end);

            let formattedText = '';
            switch (command) {
                case 'bold':
                    formattedText = selectedText ? `<strong>${selectedText}</strong>` : '<strong>نص عريض</strong>';
                    break;
                case 'italic':
                    formattedText = selectedText ? `<em>${selectedText}</em>` : '<em>نص مائل</em>';
                    break;
                case 'underline':
                    formattedText = selectedText ? `<u>${selectedText}</u>` : '<u>نص مسطر</u>';
                    break;
            }

            editor.setRangeText(formattedText);
            editor.focus();
            updateContentCounter();
        }

        function insertHeading(level) {
            const editor = document.getElementById('content-editor');
            const start = editor.selectionStart;
            const end = editor.selectionEnd;
            const selectedText = editor.value.substring(start, end);

            const headingText = selectedText || 'عنوان فرعي';
            const formattedText = `<h${level}>${headingText}</h${level}>`;

            editor.setRangeText(formattedText);
            editor.focus();
            updateContentCounter();
        }

        function insertList(type) {
            const editor = document.getElementById('content-editor');
            const listHtml = type === 'ul' ?
                `<ul>\n<li>العنصر الأول</li>\n<li>العنصر الثاني</li>\n<li>العنصر الثالث</li>\n</ul>` :
                `<ol>\n<li>العنصر الأول</li>\n<li>العنصر الثاني</li>\n<li>العنصر الثالث</li>\n</ol>`;

            const start = editor.selectionStart;
            editor.setRangeText(listHtml);
            editor.focus();
            updateContentCounter();
        }

        function insertLink() {
            const editor = document.getElementById('content-editor');
            const selectedText = editor.value.substring(editor.selectionStart, editor.selectionEnd);
            const linkText = selectedText || 'نص الرابط';
            const url = prompt('أدخل رابط URL:', 'https://');

            if (url && url !== 'https://') {
                const linkHtml = `<a href="${url}" target="_blank">${linkText}</a>`;
                editor.setRangeText(linkHtml);
                editor.focus();
                updateContentCounter();
            }
        }

        function insertBlockquote() {
            const editor = document.getElementById('content-editor');
            const selectedText = editor.value.substring(editor.selectionStart, editor.selectionEnd);
            const quoteText = selectedText || 'نص الاقتباس هنا...';
            const blockquoteHtml = `<blockquote>${quoteText}</blockquote>`;

            editor.setRangeText(blockquoteHtml);
            editor.focus();
            updateContentCounter();
        }

        function setStatus(status) {
            document.querySelector('select[name="status"]').value = status;
        }

        function togglePreview() {
            const form = document.getElementById('article-form');
            const preview = document.getElementById('preview-container');

            if (!isPreviewMode) {
                // إظهار المعاينة
                updatePreview();
                form.style.display = 'none';
                preview.style.display = 'block';
                isPreviewMode = true;

                // تمرير صفحة للمعاينة
                preview.scrollIntoView({
                    behavior: 'smooth'
                });
            } else {
                // إظهار النموذج
                form.style.display = 'block';
                preview.style.display = 'none';
                isPreviewMode = false;
            }
        }

        function updatePreview() {
            const title = document.querySelector('input[name="title"]').value || 'عنوان المقال';
            const content = document.querySelector('#content-editor').value || 'محتوى المقال';
            const videoUrl = document.querySelector('#video-input').value;

            // تحديث العنوان
            document.getElementById('preview-title').textContent = title;

            // تحديث المحتوى
            document.getElementById('preview-content').innerHTML = content;

            // تحديث الصورة الرئيسية
            updatePreviewMainImage();

            // تحديث الفيديو
            updatePreviewVideo(videoUrl);

            // تحديث الصور الإضافية
            updatePreviewAdditionalImages();
        }

        function updatePreviewMainImage() {
            const imageContainer = document.getElementById('preview-image-container');
            const fileInput = document.getElementById('imagefeatured');
            const currentImage = '<?php echo $imagefeatured; ?>';

            if (fileInput.files && fileInput.files[0]) {
                // صورة جديدة تم رفعها
                const reader = new FileReader();
                reader.onload = function(e) {
                    imageContainer.innerHTML = `<img src="${e.target.result}" class="preview-image" alt="صورة المقال">`;
                };
                reader.readAsDataURL(fileInput.files[0]);
            } else if (currentImage) {
                // صورة موجودة مسبقاً
                imageContainer.innerHTML = `<img src="../${currentImage}" class="preview-image" alt="صورة المقال">`;
            } else {
                imageContainer.innerHTML = '';
            }
        }

        function updatePreviewVideo(videoUrl) {
            const videoContainer = document.getElementById('preview-video-container');

            if (videoUrl && isValidVideoUrl(videoUrl)) {
                const embedUrl = getVideoEmbedUrl(videoUrl);
                if (embedUrl) {
                    videoContainer.innerHTML = `
                        <div class="video-preview">
                            <h3 style="color: #00195e; margin-bottom: 1rem;">
                                <i class="fas fa-video"></i> الفيديو المرفق
                            </h3>
                            <iframe src="${embedUrl}" class="video-embed" frameborder="0" allowfullscreen></iframe>
                        </div>
                    `;
                } else {
                    videoContainer.innerHTML = '';
                }
            } else {
                videoContainer.innerHTML = '';
            }
        }

        function updatePreviewAdditionalImages() {
            const imagesContainer = document.getElementById('preview-additional-images');
            const textareaContent = document.querySelector('textarea[name="additional_images"]').value;
            const imageUrls = textareaContent.split('\n').filter(url => url.trim());

            if (imageUrls.length > 0) {
                let html = `
                    <div style="margin-top: 2rem;">
                        <h3 style="color: #00195e; margin-bottom: 1rem;">
                            <i class="fas fa-images"></i> صور إضافية
                        </h3>
                        <div class="image-preview">
                `;

                imageUrls.forEach(url => {
                    html += `<img src="../${url}" class="image-preview-img" alt="صورة إضافية" style="height: 150px;">`;
                });

                html += `</div></div>`;
                imagesContainer.innerHTML = html;
            } else {
                imagesContainer.innerHTML = '';
            }
        }

        function handleKeyboardShortcuts(e) {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 's':
                        e.preventDefault();
                        document.querySelector('button[name="save_draft"]').click();
                        break;
                    case 'Enter':
                        if (e.shiftKey) {
                            e.preventDefault();
                            document.querySelector('button[name="publish"]').click();
                        }
                        break;
                    case 'p':
                        e.preventDefault();
                        togglePreview();
                        break;
                    case 'b':
                        if (e.target.id === 'content-editor') {
                            e.preventDefault();
                            formatText('bold');
                        }
                        break;
                    case 'i':
                        if (e.target.id === 'content-editor') {
                            e.preventDefault();
                            formatText('italic');
                        }
                        break;
                }
            }
        }

        function setupAutoSave() {
            let autoSaveTimeout;
            const form = document.getElementById('article-form');

            function triggerAutoSave() {
                clearTimeout(autoSaveTimeout);
                autoSaveTimeout = setTimeout(() => {
                    // يمكن تطوير الحفظ التلقائي هنا
                    console.log('تم الحفظ التلقائي');
                }, 30000); // كل 30 ثانية
            }

            // مراقبة التغييرات في الحقول المهمة
            const watchedFields = ['title', 'content-editor'];
            watchedFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (field) {
                    field.addEventListener('input', triggerAutoSave);
                }
            });
        }

        function autoHideMessages() {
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
        }

        function showNotification(message, type = 'info', duration = 3000) {
            const notification = document.createElement('div');
            notification.className = `message message-${type}`;
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 3000;
                max-width: 350px;
                transform: translateX(400px);
                transition: transform 0.3s ease;
            `;

            notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
                ${message}
            `;

            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);

            setTimeout(() => {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }, duration);
        }

        // التحقق من النموذج قبل الإرسال
        document.getElementById('article-form').addEventListener('submit', function(e) {
            const title = document.querySelector('input[name="title"]').value.trim();
            const content = document.querySelector('#content-editor').value.trim();

            if (!title) {
                e.preventDefault();
                showNotification('يرجى إدخال عنوان المقال', 'error');
                document.querySelector('input[name="title"]').focus();
                return;
            }

            if (!content) {
                e.preventDefault();
                showNotification('يرجى إدخال محتوى المقال', 'error');
                document.querySelector('#content-editor').focus();
                return;
            }

            // إظهار حالة التحميل
            const submitBtn = e.submitter;
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';

                // إعادة تعيين النص في حالة فشل الإرسال
                setTimeout(() => {
                    if (submitBtn.classList.contains('loading')) {
                        submitBtn.classList.remove('loading');
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                    }
                }, 10000);
            }
        });

        // تحديث العدادات عند تحميل الصفحة
        updateCounters();

        function updateCounters() {
            updateTitleCounter();
            updateContentCounter();
        }
    </script>
</body>

</html>