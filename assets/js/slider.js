'use strict';

// ===========================
// FV スライダー（Swiper）
// ===========================
const fvSwiper = new Swiper('.fv__swiper', {
// ループ再生
loop: true,

// 自動再生
autoplay: {
  delay: 4500,
  disableOnInteraction: false,
  pauseOnMouseEnter: true,
},

// フェードエフェクト
effect: 'fade',
fadeEffect: {
  crossFade: true,
},

// スピード（ms）
speed: 1200,

// ページネーション
pagination: {
  el: '.fv__pagination',
  clickable: true,
},

// アクセシビリティ
a11y: {
  prevSlideMessage: '前の画像',
  nextSlideMessage: '次の画像'
},
});
