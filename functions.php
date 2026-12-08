<?php
$enqueue_file = get_theme_file_path('inc/enqueue.php');
if ( file_exists( $enqueue_file ) ) {
  require_once $enqueue_file;
}
