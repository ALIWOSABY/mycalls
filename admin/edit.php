<?php
// ملف بسيط لتوجيه طلبات التعديل
// admin/edit.php

if (isset($_GET['id']) && is_numeric($_GET['id'])) {
    $article_id = (int)$_GET['id'];
    header("Location: add.php?id=" . $article_id);
    exit;
} else {
    header("Location: index.php");
    exit;
}
