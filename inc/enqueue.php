<?php
function rintaro_enqueue() {
  $uri = get_theme_file_uri( 'assets' );

  // ファイルの更新日時をバージョンにする（更新のたびにキャッシュが切り替わる）
  $var = function ( $path ) {
    $file = get_theme_file_path( $path );
    return file_exists( $file ) ? filemtime( $file ) : '1.0.0';
  };

  wp_enqueue_style( 'rintaro', $uri . '/css/style.css', array(), filemtime( get_theme_file_path( 'assets/css/style.css') ) );
  wp_enqueue_script( 'rintaro-main', $uri . '/js/main.js', array(), '1.0.0', true);

  // トップページのみ
  if ( is_front_page() ) {
    wp_enqueue_style( 'swiper', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css' );
    wp_enqueue_script( 'swiper', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', array(), null, true );
    wp_enqueue_script( 'rintaro-slider', $uri . '/js/slider.js', array( 'swiper' ), '1.0.0', true);
    }

  // お品書き・豆知識のタブ
  if ( is_page( array( 'menu', 'zatsugaku' ) ) ) {
    wp_enqueue_script( 'rintaro-menu-tab', $uri . '/js/menu-tab.js', array(), '1.0.0', true);
  }
}
add_action ( 'wp_enqueue_scripts', 'rintaro_enqueue');
