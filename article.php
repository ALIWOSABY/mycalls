<?php
require_once 'config.php';

$db = new Database();

// التحقق من وجود معرف المقال
if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
    header("Location: blog.php");
    exit;
}

$article_id = (int)$_GET['id'];
$article = $db->getPublishedArticle($article_id);

// إذا لم يوجد المقال
if (!$article) {
    header("HTTP/1.0 404 Not Found");
    echo "المقال غير موجود";
    exit;
}

// جلب مقالات مشابهة
$related_articles = $db->getRelatedArticles($article_id, 3);

// معالجة الصور الإضافية
$additional_images = parseAdditionalImages($article['additional-image']);

// معالجة رابط الفيديو
$video_embed_url = getYouTubeEmbedUrl($article['link-video']);

// حساب وقت القراءة الحقيقي
$content_text = strip_tags($article['content']);
$word_count = str_word_count($content_text, 0, 'أبتثجحخدذرزسشصضطظعغفقكلمنهوي');
$reading_time = max(1, ceil($word_count / 200)); // متوسط 200 كلمة في الدقيقة

// معلومات SEO
$page_title = htmlspecialchars($article['title']) . " - مدونة MyCalls AI";
$page_description = createExcerpt($article['content'], META_DESCRIPTION_LENGTH);
?>

<!DOCTYPE html>
<html lang="en" dir="ltr" id="htmlRoot">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title id="pageTitle"><?php echo $page_title; ?></title>
    <meta name="description" content="<?php echo htmlspecialchars($page_description); ?>">

    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="<?php echo htmlspecialchars($article['title']); ?>">
    <meta property="og:description" content="<?php echo htmlspecialchars($page_description); ?>">
    <meta property="og:type" content="article">
    <meta property="og:url" content="<?php echo SITE_URL . '/article.php?id=' . $article_id; ?>">
    <meta property="og:site_name" content="MyCalls AI">
    <?php if ($article['imagefeatured']): ?>
        <meta property="og:image" content="<?php echo SITE_URL . '/' . htmlspecialchars($article['imagefeatured']); ?>">
    <?php endif; ?>

    <!-- Twitter Meta Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?php echo htmlspecialchars($article['title']); ?>">
    <meta name="twitter:description" content="<?php echo htmlspecialchars($page_description); ?>">
    <?php if ($article['imagefeatured']): ?>
        <meta name="twitter:image" content="<?php echo SITE_URL . '/' . htmlspecialchars($article['imagefeatured']); ?>">
    <?php endif; ?>

    <!-- Schema.org structured data -->
    <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "<?php echo addslashes($article['title']); ?>",
            "description": "<?php echo addslashes($page_description); ?>",
            "author": {
                "@type": "Organization",
                "name": "MyCalls AI"
            },
            "publisher": {
                "@type": "Organization",
                "name": "MyCalls AI",
                "url": "<?php echo SITE_URL; ?>"
            },
            "datePublished": "<?php echo date('c', strtotime($article['created_at'])); ?>",
            "dateModified": "<?php echo date('c', strtotime($article['updated_at'])); ?>",
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "<?php echo SITE_URL . '/article.php?id=' . $article_id; ?>"
            }
            <?php if ($article['imagefeatured']): ?>,
                "image": "<?php echo SITE_URL . '/' . htmlspecialchars($article['imagefeatured']); ?>"
            <?php endif; ?>
        }
    </script>

    <!-- IBM Plex Sans Arabic Font for both languages -->
    <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@100;200;300;400;500;600;700&display=swap"
        rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <!-- External CSS -->
    <link rel="stylesheet" href="css/style-article.css">
</head>

<body>
    <!-- Side Strips -->
    <div class="side-strip left"></div>
    <div class="side-strip right"></div>
    <div class="bottom-strip"></div>

    <!-- Background Animation -->
    <div class="bg-animation">
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
        <div class="floating-shape shape-3"></div>
    </div>

    <!-- Reading Progress Bar -->
    <div class="reading-progress" id="readingProgress"></div>

    <!-- Header -->
    <header>
        <div class="header-content">
            <a href="index.html" class="logo">
                <img src="image/logo.PNG" alt="MyCalls" />
            </a>

            <nav class="nav-menu">
                <a href="index.html" class="nav-item" data-en="Home" data-ar="الرئيسية">Home</a>
                <a href="about.html" class="nav-item" data-en="How it Works" data-ar="كيف يعمل؟">How it Works</a>
                <a href="team.html" class="nav-item" data-en="Team" data-ar="الفريق">Team</a>
                <a href="features.html" class="nav-item" data-en="Features" data-ar="المزايا">Features</a>
                <a href="blog.php" class="nav-item active" data-en="MyCalls Space" data-ar="مساحة Mycalls">MyCalls Space</a>
                <a href="contact.html" class="nav-item" data-en="Contact Us" data-ar="تواصل معنا">Contact Us</a>
            </nav>

            <button class="mobile-menu-toggle" id="mobileMenuToggle">
                <span></span>
                <span></span>
                <span></span>
            </button>

            <div class="header-actions">
                <button class="lang-toggle" id="langToggle">
                    <i class="fas fa-globe"></i>
                    <span id="currentLang">AR</span>
                </button>

                <button class="header-cta" id="freeTrial" data-en="Try Free Now" data-ar="جرب مجاناً الآن">
                    Try Free Now
                </button>
            </div>
        </div>

        <nav class="mobile-nav" id="mobileNav">
            <a href="index.html" class="mobile-nav-item" data-en="Home" data-ar="الرئيسية">Home</a>
            <a href="about.html" class="mobile-nav-item" data-en="How it Works" data-ar="كيف يعمل">How it Works</a>
            <a href="team.html" class="mobile-nav-item" data-en="Team" data-ar="الفريق">Team</a>
            <a href="features.html" class="mobile-nav-item" data-en="Features" data-ar="المزايا">Features</a>
            <a href="blog.php" class="mobile-nav-item active" data-en="MyCalls Space" data-ar="مساحة Mycalls">MyCalls Space</a>
            <a href="contact.html" class="mobile-nav-item" data-en="Contact Us" data-ar="تواصل معنا">Contact Us</a>
            <button class="mobile-nav-item mobile-cta" id="freeTrialMobile" data-en="Try Free Now" data-ar="جرب مجاناً الآن">
                Try Free Now
            </button>
        </nav>
    </header>

    <!-- Main Container -->
    <main class="main-container">
        <!-- Back Button -->
        <a href="blog.php" class="back-btn">
            <i class="fas fa-arrow-left"></i>
            <span data-en="Back to Blog" data-ar="العودة للمدونة">Back to Blog</span>
        </a>

        <!-- Article Container -->
        <article class="article-container">
            <div class="article-content">
                <!-- Article Title -->
                <h1 class="article-title"><?php echo htmlspecialchars($article['title']); ?></h1>

                <!-- Article Meta -->
                <div class="article-meta">
                    <div class="meta-item">
                        <i class="far fa-calendar"></i>
                        <span><?php echo formatDate($article['created_at'], 'd/m/Y'); ?></span>
                    </div>
                    <div class="meta-item">
                        <i class="far fa-clock"></i>
                        <span data-en="<?php echo $reading_time; ?> min read" data-ar="<?php echo $reading_time; ?> دقائق قراءة"><?php echo $reading_time; ?> min read</span>
                    </div>
                    <div class="meta-item">
                        <i class="far fa-user"></i>
                        <span data-en="MyCalls AI Team" data-ar="فريق MyCalls AI">MyCalls AI Team</span>
                    </div>
                    <?php if ($article['updated_at'] !== $article['created_at']): ?>
                        <div class="meta-item">
                            <i class="fas fa-edit"></i>
                            <span data-en="Updated: <?php echo formatDate($article['updated_at'], 'd/m/Y'); ?>" data-ar="تحديث: <?php echo formatDate($article['updated_at'], 'd/m/Y'); ?>">Updated: <?php echo formatDate($article['updated_at'], 'd/m/Y'); ?></span>
                        </div>
                    <?php endif; ?>
                </div>

                <!-- Featured Image -->
                <?php if ($article['imagefeatured']): ?>
                    <div class="featured-image-container">
                        <img
                            src="<?php echo htmlspecialchars($article['imagefeatured']); ?>"
                            alt="<?php echo htmlspecialchars($article['title']); ?>"
                            class="featured-image"
                            onerror="this.parentElement.style.display='none'">
                    </div>
                <?php endif; ?>

                <!-- Article Content -->
                <div class="content-body">
                    <?php echo $article['content']; ?>
                </div>

                <!-- Video Section -->
                <?php if ($video_embed_url): ?>
                    <div class="enhanced-section">
                        <h3 class="section-title">
                            <i class="fas fa-video"></i>
                            <span data-en="Attached Video" data-ar="الفيديو المرفق">Attached Video</span>
                        </h3>
                        <div class="video-container">
                            <iframe
                                src="<?php echo $video_embed_url; ?>"
                                title="Article Video"
                                frameborder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowfullscreen>
                            </iframe>
                        </div>
                    </div>
                <?php endif; ?>

                <!-- Additional Images Gallery -->
                <?php if (!empty($additional_images)): ?>
                    <div class="enhanced-section">
                        <h3 class="section-title">
                            <i class="fas fa-images"></i>
                            <span data-en="Additional Images (<?php echo count($additional_images); ?>)" data-ar="صور إضافية (<?php echo count($additional_images); ?>)">Additional Images (<?php echo count($additional_images); ?>)</span>
                        </h3>
                        <div class="images-grid">
                            <?php foreach ($additional_images as $index => $image): ?>
                                <div class="gallery-image" onclick="openLightbox('<?php echo htmlspecialchars($image); ?>')" tabindex="0" role="button" aria-label="View Image">
                                    <img
                                        src="<?php echo htmlspecialchars($image); ?>"
                                        alt="Additional Image <?php echo ($index + 1); ?>"
                                        loading="lazy"
                                        onerror="this.parentElement.style.display='none'">
                                </div>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endif; ?>

                <!-- Share Section -->
                <div class="enhanced-section">
                    <h3 class="section-title" data-en="Share this Article" data-ar="شارك هذا المقال">Share this Article</h3>
                    <div class="share-buttons">
                        <a href="https://www.facebook.com/sharer/sharer.php?u=<?php echo urlencode("http://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]"); ?>" class="share-btn facebook" target="_blank" rel="noopener">
                            <i class="fab fa-facebook-f"></i>
                            <span data-en="Facebook" data-ar="فيسبوك">Facebook</span>
                        </a>
                        <a href="https://twitter.com/intent/tweet?url=<?php echo urlencode("http://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]"); ?>&text=<?php echo urlencode($article['title']); ?>" class="share-btn twitter" target="_blank" rel="noopener">
                            <i class="fab fa-twitter"></i>
                            <span data-en="Twitter" data-ar="تويتر">Twitter</span>
                        </a>
                        <a href="https://www.linkedin.com/sharing/share-offsite/?url=<?php echo urlencode("http://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]"); ?>" class="share-btn linkedin" target="_blank" rel="noopener">
                            <i class="fab fa-linkedin-in"></i>
                            <span data-en="LinkedIn" data-ar="لينكدإن">LinkedIn</span>
                        </a>
                        <a href="https://wa.me/?text=<?php echo urlencode($article['title'] . ' - ' . "http://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]"); ?>" class="share-btn whatsapp" target="_blank" rel="noopener">
                            <i class="fab fa-whatsapp"></i>
                            <span data-en="WhatsApp" data-ar="واتساب">WhatsApp</span>
                        </a>
                        <button class="share-btn copy" onclick="copyArticleLink()">
                            <i class="fas fa-link"></i>
                            <span data-en="Copy Link" data-ar="نسخ الرابط">Copy Link</span>
                        </button>
                        <button class="share-btn print" onclick="printArticle()">
                            <i class="fas fa-print"></i>
                            <span data-en="Print" data-ar="طباعة">Print</span>
                        </button>
                    </div>
                </div>
            </div>
        </article>

        <!-- Related Articles -->
        <?php if (!empty($related_articles)): ?>
            <section class="related-section">
                <h2 class="related-title" data-en="Related Articles" data-ar="مقالات ذات صلة">Related Articles</h2>
                <div class="related-grid">
                    <?php foreach ($related_articles as $related): ?>
                        <a href="article.php?id=<?php echo $related['id']; ?>" class="related-card">
                            <div class="related-image">
                                <?php if ($related['imagefeatured']): ?>
                                    <img
                                        src="<?php echo htmlspecialchars($related['imagefeatured']); ?>"
                                        alt="<?php echo htmlspecialchars($related['title']); ?>"
                                        onerror="this.src='https://via.placeholder.com/300x180/00195e/ffffff?text=MyCalls+AI'">
                                <?php else: ?>
                                    <img src="https://via.placeholder.com/300x180/00195e/ffffff?text=MyCalls+AI" alt="MyCalls AI">
                                <?php endif; ?>
                            </div>
                            <div class="related-content">
                                <h3 class="related-card-title"><?php echo htmlspecialchars(truncateText($related['title'], 70)); ?></h3>
                                <div class="related-date">
                                    <i class="far fa-calendar"></i>
                                    <?php echo formatDate($related['created_at'], 'd/m/Y'); ?>
                                </div>
                            </div>
                        </a>
                    <?php endforeach; ?>
                </div>
            </section>
        <?php endif; ?>
    </main>

    <!-- Lightbox for Images -->
    <div class="lightbox" id="lightbox" onclick="closeLightbox()">
        <button class="lightbox-close" onclick="closeLightbox()">
            <i class="fas fa-times"></i>
        </button>
        <img id="lightbox-image" src="" alt="Image Preview">
    </div>

    <!-- Service Modal -->
    <div class="modal-overlay" id="serviceModal">
        <div class="modal-content">
            <div class="modal-header">
                <button class="modal-close">&times;</button>
                <h2 class="modal-title" data-en="Service Request" data-ar="طلب خدمة">Service Request</h2>
                <p class="modal-subtitle" data-en="Fill in the following details and we will contact you within 24 hours" data-ar="املأ البيانات التالية وسنتواصل معك خلال 24 ساعة">
                    Fill in the following details and we will contact you within 24 hours
                </p>
            </div>

            <div class="modal-body">
                <div class="service-info" id="serviceInfo">
                    <h3 class="service-title" data-en="Selected Service" data-ar="الخدمة المحددة">Selected Service</h3>
                    <p class="service-description" data-en="Service information will be determined here" data-ar="سيتم تحديد معلومات الخدمة هنا">
                        Service information will be determined here
                    </p>
                </div>

                <form id="serviceForm" action="https://formspree.io/f/xblavrjz" method="POST">
                    <input type="hidden" name="_subject" value="New Request from MyCalls Article Page">
                    <input type="hidden" name="_replyto" value="ahmedyousef2003@gmail.com">

                    <div class="form-group">
                        <label class="form-label" data-en="Company Name *" data-ar="اسم الشركة *">Company Name *</label>
                        <input type="text" class="form-input" name="companyName" data-en-placeholder="Your Company Name" data-ar-placeholder="اسم شركتك" placeholder="Your Company Name" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label" data-en="Phone Number *" data-ar="رقم الهاتف *">Phone Number *</label>
                        <input type="tel" class="form-input" name="phone" data-en-placeholder="+1xxxxxxxxx" data-ar-placeholder="+966xxxxxxxxx" placeholder="+1xxxxxxxxx" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label" data-en="Email Address *" data-ar="البريد الإلكتروني *">Email Address *</label>
                        <input type="email" class="form-input" name="email" data-en-placeholder="example@company.com" data-ar-placeholder="example@company.com" placeholder="example@company.com" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label" data-en="Contact Person Name *" data-ar="اسم الشخص المسؤول *">Contact Person Name *</label>
                        <input type="text" class="form-input" name="contactPerson" data-en-placeholder="Your Full Name" data-ar-placeholder="اسمك الكامل" placeholder="Your Full Name" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label" data-en="Job Title *" data-ar="الوظيفة *">Job Title *</label>
                        <input type="text" class="form-input" name="jobTitle" data-en-placeholder="Manager, Director, etc." data-ar-placeholder="مدير، مسؤول، إلخ" placeholder="Manager, Director, etc." required>
                    </div>

                    <button type="submit" class="btn-submit">
                        <span class="btn-text" data-en="Save Data and Send Request" data-ar="حفظ البيانات وإرسال الطلب">Save Data and Send Request</span>
                        <div class="loading-spinner"></div>
                    </button>
                </form>
            </div>
        </div>
    </div>

    <!-- Success Message -->
    <div id="successMessage" class="success-message" style="display: none">
        <h3 data-en="Your request has been sent successfully!" data-ar="تم إرسال طلبك بنجاح!">Your request has been sent successfully!</h3>
        <p data-en="We will contact you soon" data-ar="سنتواصل معك قريباً">We will contact you soon</p>
    </div>

    <!-- Footer -->
    <footer>
        <div class="footer-content">
            <div class="footer-section">
                <div class="footer-logo">
                    <img src="image/logo-footer.PNG" alt="MyCalls" />
                </div>
                <p data-en="Virtual work team with human spirit and advanced artificial intelligence, serving your customers 24 hours in multiple languages, with accuracy and speed, adapting to your company's style from day one as an expert in your field." data-ar="فريق عمل افتراضي بروح بشرية وذكاء اصطناعي متطور، يخدم عملاءك 24 ساعة بلغات متعددة، بدقة وسرعة، ويتأقلم مع أسلوب شركتك من أول يوم كأنه خبير في مجالك.">
                    Virtual work team with human spirit and advanced artificial intelligence, serving your customers 24 hours in multiple languages, with accuracy and speed, adapting to your company's style from day one as an expert in your field.
                </p>
                <p><strong data-en="We save your time, reduce your costs, and increase customer satisfaction" data-ar="نوفر وقتك، نقلل تكاليفك، ونرفع رضا عملاءك">We save your time, reduce your costs, and increase customer satisfaction</strong></p>
            </div>

            <div class="footer-section">
                <h3 data-en="Contact Us" data-ar="تواصل معنا">Contact Us</h3>
                <p><i class="fas fa-phone"></i> +966590086017</p>
                <p><i class="fas fa-envelope"></i> mycalls@novayai.com</p>
                <p>
                    <i class="fas fa-map-marker-alt"></i>
                    <span data-en="Riyadh - Kingdom of Saudi Arabia" data-ar="الرياض- المملكة العربية السعودية">Riyadh - Kingdom of Saudi Arabia</span>
                </p>
            </div>

            <div class="footer-section">
                <h3 data-en="Our Services" data-ar="خدماتنا">Our Services</h3>
                <ul class="footer-services">
                    <li data-en="Virtual Employees" data-ar="موظفون افتراضيون">Virtual Employees</li>
                    <li data-en="24/7 Customer Service" data-ar="خدمة عملاء 24/7">24/7 Customer Service</li>
                    <li data-en="Multi-language Support" data-ar="دعم متعدد اللغات">Multi-language Support</li>
                    <li data-en="Customized Solutions" data-ar="حلول مخصصة">Customized Solutions</li>
                    <li data-en="Company Systems Integration" data-ar="تكامل مع أنظمة الشركة">Company Systems Integration</li>
                    <li>
                        <a href="privacy-policy.html" data-en="Privacy Policy" data-ar="سياسة الخصوصية">Privacy Policy</a>
                    </li>
                </ul>
            </div>
        </div>

        <div class="footer-bottom">
            <p data-en="© 2025 MyCalls - All rights reserved to" data-ar="© 2025 جميع الحقوق محفوظة لدى شركة Mycalls">© 2025 MyCalls - All rights reserved to</p>
            <a href="https://novayai.com" target="_blank" class="novay-link">NovayAI</a>
        </div>
    </footer>

    <!-- External Scripts -->
    <script src="js/script-article.js"></script>
    <script defer src="https://app.fastbots.ai/embed.js" data-bot-id="cmfslktwp0806pa1mnb512ibt"></script>
</body>

</html>