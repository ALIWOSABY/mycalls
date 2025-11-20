<?php
// ملف الإعدادات الرئيسي لمدونة MyCalls
// config.php

// إعدادات قاعدة البيانات
define('DB_HOST', 'localhost');
define('DB_NAME', 'mycalls_blog');
define('DB_USER', 'root');
define('DB_PASS', '');

// إعدادات التطبيق
define('BASE_URL', 'https://mycalls.sa/'); // غير هذا حسب موقعك
define('SITE_NAME', 'MyCalls Blog');
define('SITE_DESCRIPTION', 'Your AI-powered call center solutions blog');

// إعدادات الترجمة
define('DEFAULT_LANGUAGE', 'en');
define('SUPPORTED_LANGUAGES', ['ar', 'en']);

// إعدادات الترجمة التلقائية
define('AUTO_TRANSLATION_ENABLED', true);
define('TRANSLATION_CACHE_ENABLED', true);
define('TRANSLATION_CACHE_DURATION', 86400); // 24 ساعة
define('TRANSLATION_MAX_RETRIES', 3);

// إعدادات رفع الملفات
define('UPLOAD_MAX_SIZE', 50 * 1024 * 1024); // 50MB
define('ALLOWED_IMAGE_TYPES', ['jpg', 'jpeg', 'png', 'gif', 'webp']);

// إعدادات التصحيح
define('DEBUG_MODE', false);
define('SITE_URL', 'https://mycalls.sa');
define('META_DESCRIPTION_LENGTH', 160);

// فئة قاعدة البيانات المحسنة
class Database
{
    private $pdo;
    private $host;
    private $dbname;
    private $username;
    private $password;

    public function __construct()
    {
        $this->host = DB_HOST;
        $this->dbname = DB_NAME;
        $this->username = DB_USER;
        $this->password = DB_PASS;

        $this->connect();
        $this->createTables();
    }

    private function connect()
    {
        try {
            $dsn = "mysql:host={$this->host};dbname={$this->dbname};charset=utf8mb4";
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ];

            $this->pdo = new PDO($dsn, $this->username, $this->password, $options);
        } catch (PDOException $e) {
            die("فشل في الاتصال بقاعدة البيانات: " . $e->getMessage());
        }
    }

    public function isConnected()
    {
        try {
            return $this->pdo !== null && $this->pdo->getAttribute(PDO::ATTR_CONNECTION_STATUS);
        } catch (Exception $e) {
            return false;
        }
    }

    private function createTables()
    {
        $sql = "
        CREATE TABLE IF NOT EXISTS articles (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(500) NOT NULL,
            content LONGTEXT NOT NULL,
            imagefeatured VARCHAR(500) DEFAULT NULL,
            `additional-image` LONGTEXT DEFAULT NULL,
            `link-video` VARCHAR(1000) DEFAULT NULL,
            status ENUM('draft', 'published') DEFAULT 'draft',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            default_language ENUM('ar', 'en') DEFAULT 'ar',
            additional_images_ar LONGTEXT DEFAULT NULL,
            additional_images_en LONGTEXT DEFAULT NULL,
            featured_image_ar VARCHAR(500) DEFAULT NULL,
            featured_image_en VARCHAR(500) DEFAULT NULL,
            INDEX idx_status (status),
            INDEX idx_created_at (created_at),
            INDEX idx_default_language (default_language)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        ";

        $this->pdo->exec($sql);

        $translationsSQL = "
        CREATE TABLE IF NOT EXISTS article_translations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            article_id INT NOT NULL,
            language ENUM('ar', 'en') NOT NULL,
            title VARCHAR(500) NOT NULL,
            content LONGTEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            is_auto_translated BOOLEAN DEFAULT FALSE,
            translation_quality_score DECIMAL(3,2) DEFAULT NULL,
            FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
            UNIQUE KEY unique_translation (article_id, language),
            INDEX idx_language (language),
            INDEX idx_auto_translated (is_auto_translated)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        ";

        $this->pdo->exec($translationsSQL);

        if (TRANSLATION_CACHE_ENABLED) {
            $cacheSQL = "
            CREATE TABLE IF NOT EXISTS translation_cache (
                id INT AUTO_INCREMENT PRIMARY KEY,
                source_text_hash VARCHAR(64) NOT NULL UNIQUE,
                source_language ENUM('ar', 'en') NOT NULL,
                target_language ENUM('ar', 'en') NOT NULL,
                translated_text LONGTEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                expires_at TIMESTAMP NOT NULL,
                INDEX idx_hash (source_text_hash),
                INDEX idx_expires (expires_at)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
            ";

            $this->pdo->exec($cacheSQL);
        }
    }

    public function getPublishedArticles($limit = 10, $offset = 0, $search = '', $language = 'ar')
    {
        try {
            $where = "WHERE a.status = 'published'";
            $params = [];

            if ($language === 'en') {
                $where .= " AND EXISTS (SELECT 1 FROM article_translations t WHERE t.article_id = a.id AND t.language = 'en')";
            } else {
                $where .= " AND (a.default_language = 'ar' OR EXISTS (SELECT 1 FROM article_translations t WHERE t.article_id = a.id AND t.language = 'ar'))";
            }

            if (!empty($search)) {
                if ($language === 'en') {
                    $where .= " AND EXISTS (SELECT 1 FROM article_translations t 
                           WHERE t.article_id = a.id AND t.language = 'en' 
                           AND (t.title LIKE ? OR t.content LIKE ?))";
                    $searchTerm = "%$search%";
                    $params = [$searchTerm, $searchTerm];
                } else {
                    $where .= " AND (a.title LIKE ? OR a.content LIKE ?)";
                    $searchTerm = "%$search%";
                    $params = [$searchTerm, $searchTerm];
                }
            }

            if ($language === 'en') {
                $sql = "SELECT a.*, 
                           t.title as title,
                           t.content as content,
                           'en' as current_language
                    FROM articles a 
                    INNER JOIN article_translations t ON a.id = t.article_id AND t.language = 'en'
                    $where
                    ORDER BY a.created_at DESC 
                    LIMIT ? OFFSET ?";
            } else {
                $sql = "SELECT a.*, 
                           a.title as title,
                           a.content as content,
                           'ar' as current_language
                    FROM articles a 
                    $where
                    ORDER BY a.created_at DESC 
                    LIMIT ? OFFSET ?";
            }

            $finalParams = array_merge($params, [$limit, $offset]);
            $stmt = $this->pdo->prepare($sql);
            $stmt->execute($finalParams);

            return $stmt->fetchAll();
        } catch (Exception $e) {
            error_log("خطأ في جلب المقالات المنشورة: " . $e->getMessage());
            return [];
        }
    }

    public function countPublishedArticles($search = '', $language = 'ar')
    {
        try {
            $where = "WHERE a.status = 'published'";
            $params = [];

            if ($language === 'en') {
                $where .= " AND EXISTS (SELECT 1 FROM article_translations t WHERE t.article_id = a.id AND t.language = 'en')";
            } else {
                $where .= " AND (a.default_language = 'ar' OR EXISTS (SELECT 1 FROM article_translations t WHERE t.article_id = a.id AND t.language = 'ar'))";
            }

            if (!empty($search)) {
                if ($language === 'en') {
                    $where .= " AND EXISTS (SELECT 1 FROM article_translations t 
                           WHERE t.article_id = a.id AND t.language = 'en' 
                           AND (t.title LIKE ? OR t.content LIKE ?))";
                    $searchTerm = "%$search%";
                    $params = [$searchTerm, $searchTerm];
                } else {
                    $where .= " AND (a.title LIKE ? OR a.content LIKE ?)";
                    $searchTerm = "%$search%";
                    $params = [$searchTerm, $searchTerm];
                }
            }

            $sql = "SELECT COUNT(DISTINCT a.id) as total
                FROM articles a 
                $where";

            $stmt = $this->pdo->prepare($sql);
            $stmt->execute($params);

            $result = $stmt->fetch();
            return $result ? (int)$result['total'] : 0;
        } catch (Exception $e) {
            error_log("خطأ في عد المقالات المنشورة: " . $e->getMessage());
            return 0;
        }
    }

    public function getPublishedArticle($id, $language = 'ar')
    {
        try {
            $sql = "SELECT * FROM articles WHERE id = ? AND status = 'published'";
            $stmt = $this->pdo->prepare($sql);
            $stmt->execute([$id]);
            $article = $stmt->fetch();

            if (!$article) {
                return null;
            }

            if ($language && $language !== $article['default_language']) {
                $translationSql = "SELECT title, content FROM article_translations 
                                 WHERE article_id = ? AND language = ?";
                $translationStmt = $this->pdo->prepare($translationSql);
                $translationStmt->execute([$id, $language]);
                $translation = $translationStmt->fetch();

                if ($translation) {
                    $article['title'] = $translation['title'];
                    $article['content'] = $translation['content'];
                    $article['current_language'] = $language;
                } else {
                    $article['current_language'] = $article['default_language'];
                }
            } else {
                $article['current_language'] = $article['default_language'];
            }

            return $article;
        } catch (Exception $e) {
            error_log("خطأ في جلب المقال المنشور: " . $e->getMessage());
            return null;
        }
    }

    public function getRelatedArticles($currentId, $limit = 3, $language = 'ar')
    {
        try {
            $sql = "SELECT a.*, 
                           COALESCE(t.title, a.title) as title
                    FROM articles a 
                    LEFT JOIN article_translations t ON a.id = t.article_id AND t.language = ?
                    WHERE a.status = 'published' AND a.id != ?
                    ORDER BY a.created_at DESC 
                    LIMIT ?";

            $stmt = $this->pdo->prepare($sql);
            $stmt->execute([$language, $currentId, $limit]);

            return $stmt->fetchAll();
        } catch (Exception $e) {
            error_log("خطأ في جلب المقالات ذات الصلة: " . $e->getMessage());
            return [];
        }
    }

    public function addArticle($data)
    {
        try {
            $sql = "INSERT INTO articles (
                    title, imagefeatured, content, `additional-image`,
                    `additional_images_ar`, `additional_images_en`,
                    `featured_image_ar`, `featured_image_en`,
                    `link-video`, status, default_language
                ) VALUES (
                    :title, :imagefeatured, :content, :additional_image,
                    :additional_images_ar, :additional_images_en,
                    :featured_image_ar, :featured_image_en,
                    :link_video, :status, :default_language
                )";

            $stmt = $this->pdo->prepare($sql);
            $result = $stmt->execute([
                ':title' => $data['title'],
                ':imagefeatured' => $data['imagefeatured'] ?? null,
                ':content' => $data['content'],
                ':additional_image' => $data['additional-image'] ?? null,
                ':additional_images_ar' => $data['additional_images_ar'] ?? null,
                ':additional_images_en' => $data['additional_images_en'] ?? null,
                ':featured_image_ar' => $data['featured_image_ar'] ?? null,
                ':featured_image_en' => $data['featured_image_en'] ?? null,
                ':link_video' => $data['link-video'] ?? null,
                ':status' => $data['status'],
                ':default_language' => $data['default_language']
            ]);

            if (!$result) {
                return false;
            }

            $article_id = $this->pdo->lastInsertId();

            if (!empty($data['translations'])) {
                foreach ($data['translations'] as $lang => $translation) {
                    if (!empty($translation['title']) || !empty($translation['content'])) {
                        $this->upsertTranslation($article_id, $lang, $translation);
                    }
                }
            }

            return $article_id;
        } catch (PDOException $e) {
            error_log("خطأ في إضافة المقال: " . $e->getMessage());
            return false;
        }
    }

    public function updateArticle($id, $data)
    {
        try {
            $sql = "UPDATE articles SET 
                title = :title,
                imagefeatured = :imagefeatured,
                content = :content,
                `additional-image` = :additional_image,
                `additional_images_ar` = :additional_images_ar,
                `additional_images_en` = :additional_images_en,
                `featured_image_ar` = :featured_image_ar,
                `featured_image_en` = :featured_image_en,
                `link-video` = :link_video,
                status = :status,
                default_language = :default_language,
                updated_at = NOW()
                WHERE id = :id";

            $stmt = $this->pdo->prepare($sql);
            $result = $stmt->execute([
                ':id' => $id,
                ':title' => $data['title'],
                ':imagefeatured' => $data['imagefeatured'] ?? null,
                ':content' => $data['content'],
                ':additional_image' => $data['additional-image'] ?? null,
                ':additional_images_ar' => $data['additional_images_ar'] ?? null,
                ':additional_images_en' => $data['additional_images_en'] ?? null,
                ':featured_image_ar' => $data['featured_image_ar'] ?? null,
                ':featured_image_en' => $data['featured_image_en'] ?? null,
                ':link_video' => $data['link-video'] ?? null,
                ':status' => $data['status'],
                ':default_language' => $data['default_language']
            ]);

            if (!$result) {
                return false;
            }

            if (!empty($data['translations'])) {
                foreach ($data['translations'] as $lang => $translation) {
                    if (!empty($translation['title']) || !empty($translation['content'])) {
                        $this->upsertTranslation($id, $lang, $translation);
                    }
                }
            }

            return true;
        } catch (PDOException $e) {
            error_log("خطأ في تحديث المقال: " . $e->getMessage());
            return false;
        }
    }

    public function addOrUpdateTranslation($articleId, $language, $title, $content, $isAutoTranslated = false, $qualityScore = null)
    {
        try {
            $sql = "INSERT INTO article_translations (article_id, language, title, content, is_auto_translated, translation_quality_score) 
                    VALUES (?, ?, ?, ?, ?, ?)
                    ON DUPLICATE KEY UPDATE 
                    title = VALUES(title), 
                    content = VALUES(content), 
                    is_auto_translated = VALUES(is_auto_translated),
                    translation_quality_score = VALUES(translation_quality_score),
                    updated_at = CURRENT_TIMESTAMP";

            $stmt = $this->pdo->prepare($sql);
            return $stmt->execute([$articleId, $language, $title, $content, $isAutoTranslated ? 1 : 0, $qualityScore]);
        } catch (Exception $e) {
            error_log("خطأ في إضافة الترجمة: " . $e->getMessage());
            return false;
        }
    }

    public function deleteTranslation($articleId, $language)
    {
        try {
            $sql = "DELETE FROM article_translations WHERE article_id = ? AND language = ?";
            $stmt = $this->pdo->prepare($sql);
            return $stmt->execute([$articleId, $language]);
        } catch (Exception $e) {
            error_log("خطأ في حذف الترجمة: " . $e->getMessage());
            return false;
        }
    }

    public function getArticle($id, $language = null)
    {
        try {
            $sql = "SELECT * FROM articles WHERE id = ? AND status = 'published'";
            $stmt = $this->pdo->prepare($sql);
            $stmt->execute([$id]);
            $article = $stmt->fetch();

            if (!$article) {
                return null;
            }

            if ($language && $language !== $article['default_language']) {
                $translationSql = "SELECT title, content FROM article_translations 
                                 WHERE article_id = ? AND language = ?";
                $translationStmt = $this->pdo->prepare($translationSql);
                $translationStmt->execute([$id, $language]);
                $translation = $translationStmt->fetch();

                if ($translation) {
                    $article['title'] = $translation['title'];
                    $article['content'] = $translation['content'];
                    $article['current_language'] = $language;
                } else {
                    $article['current_language'] = $article['default_language'];
                }
            } else {
                $article['current_language'] = $article['default_language'];
            }

            return $article;
        } catch (Exception $e) {
            error_log("خطأ في جلب المقال: " . $e->getMessage());
            return null;
        }
    }

    public function getArticleAdmin($id)
    {
        try {
            $sql = "SELECT * FROM articles WHERE id = :id";
            $stmt = $this->pdo->prepare($sql);
            $stmt->execute([':id' => $id]);
            $article = $stmt->fetch();

            if (!$article) {
                return null;
            }

            $sql = "SELECT language, title, content FROM article_translations WHERE article_id = :article_id";
            $stmt = $this->pdo->prepare($sql);
            $stmt->execute([':article_id' => $id]);
            $translations = [];

            while ($row = $stmt->fetch()) {
                $translations[$row['language']] = [
                    'title' => $row['title'],
                    'content' => $row['content']
                ];
            }

            $article['translations'] = $translations;

            return $article;
        } catch (PDOException $e) {
            error_log("خطأ في جلب المقال: " . $e->getMessage());
            return null;
        }
    }

    private function upsertTranslation($article_id, $language, $data)
    {
        try {
            $sql = "INSERT INTO article_translations (article_id, language, title, content, is_auto_translated)
                VALUES (:article_id, :language, :title, :content, 1)
                ON DUPLICATE KEY UPDATE 
                    title = VALUES(title),
                    content = VALUES(content),
                    updated_at = NOW()";

            $stmt = $this->pdo->prepare($sql);
            return $stmt->execute([
                ':article_id' => $article_id,
                ':language' => $language,
                ':title' => $data['title'] ?? '',
                ':content' => $data['content'] ?? ''
            ]);
        } catch (PDOException $e) {
            error_log("خطأ في حفظ الترجمة: " . $e->getMessage());
            return false;
        }
    }

    public function getArticleImages($article, $language = 'ar')
    {
        $images = [];

        if ($language === 'ar') {
            $images['featured'] = $article['featured_image_ar'] ?? $article['imagefeatured'];
        } else {
            $images['featured'] = $article['featured_image_en'] ?? $article['imagefeatured'];
        }

        if ($language === 'ar') {
            $additional = $article['additional_images_ar'] ?? $article['additional-image'];
        } else {
            $additional = $article['additional_images_en'] ?? $article['additional-image'];
        }

        $images['additional'] = !empty($additional) ? json_decode($additional, true) : [];
        if (!is_array($images['additional'])) {
            $images['additional'] = [];
        }

        return $images;
    }

    public function getAllArticles($language = null, $limit = 10, $offset = 0, $search = '')
    {
        try {
            $where = "WHERE a.status = 'published'";
            $params = [];

            if (!empty($search)) {
                if ($language && $language !== 'ar') {
                    $where .= " AND (a.title LIKE ? OR a.content LIKE ? OR 
                               EXISTS (SELECT 1 FROM article_translations t 
                                      WHERE t.article_id = a.id AND t.language = ? 
                                      AND (t.title LIKE ? OR t.content LIKE ?)))";
                    $searchTerm = "%$search%";
                    $params = [$searchTerm, $searchTerm, $language, $searchTerm, $searchTerm];
                } else {
                    $where .= " AND (a.title LIKE ? OR a.content LIKE ?)";
                    $searchTerm = "%$search%";
                    $params = [$searchTerm, $searchTerm];
                }
            }

            $sql = "SELECT a.*, 
                           COUNT(t.id) as translations_count,
                           COALESCE(t.title, a.title) as display_title,
                           COALESCE(t.content, a.content) as display_content,
                           COALESCE(t.language, a.default_language) as current_language
                    FROM articles a 
                    LEFT JOIN article_translations t ON a.id = t.article_id AND t.language = ?
                    $where
                    GROUP BY a.id
                    ORDER BY a.created_at DESC 
                    LIMIT ? OFFSET ?";

            $finalParams = array_merge([$language ?? 'ar'], $params, [$limit, $offset]);
            $stmt = $this->pdo->prepare($sql);
            $stmt->execute($finalParams);

            return $stmt->fetchAll();
        } catch (Exception $e) {
            error_log("خطأ في جلب المقالات: " . $e->getMessage());
            return [];
        }
    }

    public function getAllArticlesAdmin($search = '')
    {
        try {
            $where = "";
            $params = [];

            if (!empty($search)) {
                $where = "WHERE a.title LIKE ? OR a.content LIKE ?";
                $searchTerm = "%$search%";
                $params = [$searchTerm, $searchTerm];
            }

            $sql = "SELECT a.*, 
                           COUNT(t.id) as translations_count
                    FROM articles a 
                    LEFT JOIN article_translations t ON a.id = t.article_id
                    $where
                    GROUP BY a.id
                    ORDER BY a.created_at DESC";

            $stmt = $this->pdo->prepare($sql);
            $stmt->execute($params);

            return $stmt->fetchAll();
        } catch (Exception $e) {
            error_log("خطأ في جلب المقالات للإدارة: " . $e->getMessage());
            return [];
        }
    }

    public function deleteArticle($id)
    {
        try {
            $this->pdo->beginTransaction();

            $article = $this->getArticleAdmin($id);
            if ($article) {
                if (!empty($article['imagefeatured'])) {
                    deleteImage($article['imagefeatured']);
                }

                if (!empty($article['additional-image'])) {
                    deleteMultipleImages($article['additional-image']);
                }
            }

            $deleteTrans = "DELETE FROM article_translations WHERE article_id = ?";
            $stmt1 = $this->pdo->prepare($deleteTrans);
            $stmt1->execute([$id]);

            $deleteArticle = "DELETE FROM articles WHERE id = ?";
            $stmt2 = $this->pdo->prepare($deleteArticle);
            $result = $stmt2->execute([$id]);

            $this->pdo->commit();
            return $result;
        } catch (Exception $e) {
            $this->pdo->rollback();
            error_log("خطأ في حذف المقال: " . $e->getMessage());
            return false;
        }
    }

    public function getCachedTranslation($sourceText, $fromLang, $toLang)
    {
        if (!TRANSLATION_CACHE_ENABLED) {
            return null;
        }

        try {
            $hash = hash('sha256', $sourceText);
            $sql = "SELECT translated_text FROM translation_cache 
                    WHERE source_text_hash = ? AND source_language = ? AND target_language = ? 
                    AND expires_at > NOW()";

            $stmt = $this->pdo->prepare($sql);
            $stmt->execute([$hash, $fromLang, $toLang]);
            $result = $stmt->fetch();

            return $result ? $result['translated_text'] : null;
        } catch (Exception $e) {
            error_log("خطأ في جلب الترجمة المحفوظة: " . $e->getMessage());
            return null;
        }
    }

    public function cacheTranslation($sourceText, $translatedText, $fromLang, $toLang)
    {
        if (!TRANSLATION_CACHE_ENABLED) {
            return false;
        }

        try {
            $hash = hash('sha256', $sourceText);
            $expiresAt = date('Y-m-d H:i:s', time() + TRANSLATION_CACHE_DURATION);

            $sql = "INSERT INTO translation_cache (source_text_hash, source_language, target_language, translated_text, expires_at) 
                    VALUES (?, ?, ?, ?, ?)
                    ON DUPLICATE KEY UPDATE 
                    translated_text = VALUES(translated_text), 
                    expires_at = VALUES(expires_at)";

            $stmt = $this->pdo->prepare($sql);
            return $stmt->execute([$hash, $fromLang, $toLang, $translatedText, $expiresAt]);
        } catch (Exception $e) {
            error_log("خطأ في حفظ الترجمة: " . $e->getMessage());
            return false;
        }
    }

    public function cleanExpiredCache()
    {
        if (!TRANSLATION_CACHE_ENABLED) {
            return false;
        }

        try {
            $sql = "DELETE FROM translation_cache WHERE expires_at < NOW()";
            $stmt = $this->pdo->prepare($sql);
            return $stmt->execute();
        } catch (Exception $e) {
            error_log("خطأ في تنظيف ذاكرة التخزين المؤقت: " . $e->getMessage());
            return false;
        }
    }

    public function getTranslationStats()
    {
        try {
            $sql = "SELECT 
                        COUNT(DISTINCT a.id) as total_articles,
                        COUNT(DISTINCT CASE WHEN t.id IS NOT NULL THEN a.id END) as translated_articles,
                        COUNT(t.id) as total_translations,
                        COUNT(CASE WHEN t.is_auto_translated = 1 THEN 1 END) as auto_translations,
                        AVG(t.translation_quality_score) as avg_quality_score
                    FROM articles a
                    LEFT JOIN article_translations t ON a.id = t.article_id";

            $stmt = $this->pdo->prepare($sql);
            $stmt->execute();

            return $stmt->fetch();
        } catch (Exception $e) {
            error_log("خطأ في جلب إحصائيات الترجمة: " . $e->getMessage());
            return null;
        }
    }

    public function getPDO()
    {
        return $this->pdo;
    }
}

// دوال مساعدة للتعامل مع البيانات
function sanitize($data)
{
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

function isValidUrl($url)
{
    return filter_var($url, FILTER_VALIDATE_URL) !== false;
}

function parseAdditionalImages($imagesData)
{
    if (empty($imagesData)) {
        return [];
    }

    $images = json_decode($imagesData, true);
    if (is_array($images)) {
        return array_filter($images);
    }

    return array_filter(array_map('trim', explode("\n", $imagesData)));
}

function encodeAdditionalImages($imagesArray)
{
    if (empty($imagesArray) || !is_array($imagesArray)) {
        return '';
    }

    return json_encode(array_filter($imagesArray));
}

function createExcerpt($content, $length = 150)
{
    $text = strip_tags($content);
    $text = html_entity_decode($text, ENT_QUOTES, 'UTF-8');

    if (mb_strlen($text, 'UTF-8') <= $length) {
        return $text;
    }

    $excerpt = mb_substr($text, 0, $length, 'UTF-8');
    $lastSpace = mb_strrpos($excerpt, ' ', 0, 'UTF-8');

    if ($lastSpace !== false) {
        $excerpt = mb_substr($excerpt, 0, $lastSpace, 'UTF-8');
    }

    return $excerpt . '...';
}

function formatDate($date, $format = 'd/m/Y')
{
    $timestamp = strtotime($date);
    return date($format, $timestamp);
}

function getCurrentLanguage()
{
    return $_GET['lang'] ?? $_SESSION['language'] ?? DEFAULT_LANGUAGE;
}

function switchLanguage($lang)
{
    if (in_array($lang, SUPPORTED_LANGUAGES)) {
        $_SESSION['language'] = $lang;
        return true;
    }
    return false;
}

function getYouTubeEmbedUrl($url)
{
    if (empty($url)) {
        return null;
    }

    $patterns = [
        '/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/',
        '/youtube\.com\/embed\/([^&\n?#]+)/'
    ];

    foreach ($patterns as $pattern) {
        if (preg_match($pattern, $url, $matches)) {
            return 'https://www.youtube.com/embed/' . $matches[1];
        }
    }

    return null;
}

function truncateText($text, $length = 100)
{
    if (mb_strlen($text, 'UTF-8') <= $length) {
        return $text;
    }

    return mb_substr($text, 0, $length, 'UTF-8') . '...';
}

function cleanTranslationCache()
{
    static $lastCleanup = null;

    if ($lastCleanup === null) {
        $lastCleanup = $_SESSION['last_cache_cleanup'] ?? 0;
    }

    if (time() - $lastCleanup > 21600) {
        $db = new Database();
        $db->cleanExpiredCache();
        $_SESSION['last_cache_cleanup'] = time();
        $lastCleanup = time();
    }
}

register_shutdown_function('cleanTranslationCache');
