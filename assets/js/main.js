'use strict';

// ===========================
// ハンバーガーメニュー
// ===========================

const hamburger = document.getElementById('hamburger');
const spNav = document.getElementById('sp-nav');
const overlay = document.getElementById('overlay');

function toggleMenu(isOpen) {
  hamburger.classList.toggle('is-open', isOpen);
  spNav.classList.toggle('is-open', isOpen);
  overlay.classList.toggle('is-open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  spNav.setAttribute('aria-hidden', !isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

hamburger.addEventListener('click', () => {
  const isOpen = !spNav.classList.contains('is-open');
  toggleMenu(isOpen);
});

overlay.addEventListener('click', () => toggleMenu(false));

// SP ナビリンクをタップしたら閉じる
spNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// ===========================
// スクロールでヘッダーに影・縮小
// ===========================
const header = document.querySelector('.header');
const pageTop = document.querySelector('.page-top');

const SHRINK_Y = 88;
const PAGETOP_Y = 300;

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 10);
  header.classList.toggle('is-shrink', y > SHRINK_Y);
  pageTop.classList.toggle('is-visible', y > PAGETOP_Y);
}

window.addEventListener('scroll', onScroll, { passive: true});
onScroll();

pageTop.addEventListener('click' , () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
