(function () {
  'use strict';

  function initNavigation() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav-links');
    if (!toggle || !nav) return;

    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function (event) {
      event.preventDefault();
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    var navLinks = nav.querySelectorAll('a');
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    }
  }

  function initFilters() {
    var buttons = document.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('[data-category]');
    if (!buttons.length || !cards.length) return;

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (event) {
        event.preventDefault();
        var filter = this.getAttribute('data-filter');

        for (var j = 0; j < buttons.length; j++) {
          buttons[j].classList.remove('active');
          buttons[j].setAttribute('aria-pressed', 'false');
        }
        this.classList.add('active');
        this.setAttribute('aria-pressed', 'true');

        for (var k = 0; k < cards.length; k++) {
          var category = cards[k].getAttribute('data-category');
          if (filter === 'Semua' || category === filter) {
            cards[k].removeAttribute('hidden');
          } else {
            cards[k].setAttribute('hidden', 'hidden');
          }
        }
      });
    }
  }

  function initTestimonialSlider() {
    var slider = document.querySelector('.testimonial-slider');
    var previous = document.querySelector('.testimonial-prev');
    var next = document.querySelector('.testimonial-next');
    if (!slider || !previous || !next) return;

    function distance() {
      var item = slider.querySelector('.slide-item');
      if (!item) return 286;
      var style = window.getComputedStyle(slider);
      var gap = parseFloat(style.columnGap || style.gap || '16') || 16;
      return item.getBoundingClientRect().width + gap;
    }

    previous.addEventListener('click', function () {
      slider.scrollBy({ left: -distance(), behavior: 'smooth' });
    });
    next.addEventListener('click', function () {
      slider.scrollBy({ left: distance(), behavior: 'smooth' });
    });
  }

  function initTestimonialModal() {
    var modal = document.querySelector('#image-modal');
    if (!modal) return;
    var modalImg = modal.querySelector('img');
    var items = document.querySelectorAll('.testi');

    for (var i = 0; i < items.length; i++) {
      items[i].addEventListener('click', function () {
        var img = this.querySelector('img');
        if (!img || !modalImg) return;
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        if (typeof modal.showModal === 'function') modal.showModal();
      });
    }

    var closeButton = modal.querySelector('.dialog-close');
    if (closeButton) {
      closeButton.addEventListener('click', function () {
        if (typeof modal.close === 'function') modal.close();
      });
    }
    modal.addEventListener('click', function (event) {
      if (event.target === modal && typeof modal.close === 'function') modal.close();
    });
  }

  var AFFILIATE_LINKS = {
    'passive-income-tanpa-drama': 'https://lynk.id/ekodwi.id/qgomv05o0p0y/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    '100-pertanyaan-microstocker': 'https://lynk.id/ekodwi.id/djwywx1dpkk5/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'google-hack-shutterstock': 'https://lynk.id/ekodwi.id/3qd8k2pwg6yj/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'data-riset-microstock': 'https://lynk.id/ekodwi.id/xp5oj89kwx98/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'auto-metadata-vecteezy': 'https://lynk.id/ekodwi.id/dl0dxn45ez4q/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'auto-metadata-adobe-stock': 'https://lynk.id/ekodwi.id/85d8jgjj4zqw/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'auto-metadata-shutterstock': 'https://lynk.id/ekodwi.id/nndd2w5nnwe8/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'auto-metadata-getty-images': 'https://lynk.id/ekodwi.id/z85x59xre7j2/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'auto-metadata-dreamstime': 'https://lynk.id/ekodwi.id/ew34qgvmlw3n/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'bundling-auto-metadata': 'https://lynk.id/ekodwi.id/o733xe4p5d1j/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'ekovid-pro': 'https://lynk.id/ekodwi.id/qel2dlo67k03/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'ekovfx-abstract-motion': 'https://lynk.id/ekodwi.id/kg0n214n9x0l/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'master-prompting-pro': 'https://lynk.id/ekodwi.id/zmz7jyxg9gm3/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'kelas-psd-mockup': 'https://lynk.id/ekodwi.id/97902d7k0lpx/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
    'zuper-bundling': 'https://lynk.id/ekodwi.id/758yod4yrg10/checkout?token=cGFyYW1zPSU1QiU1RCZ0aWNrZXRzPSU1QiU1RCZiaWRfcHJpY2U9MCZxdHlfcHJvZD0xJnNlc3NpZD0mdG90YWxfcHJpY2U9JnRvdGFsX3VuaXQ9',
  };

  function applyAffiliateLinks() {
    var links = document.querySelectorAll('[data-affiliate]');
    for (var i = 0; i < links.length; i++) {
      var slug = links[i].getAttribute('data-affiliate');
      if (AFFILIATE_LINKS[slug]) links[i].href = AFFILIATE_LINKS[slug];
    }
  }


  function initRelatedCarousels() {
    var sections = document.querySelectorAll('section');
    for (var i = 0; i < sections.length; i++) {
      var label = sections[i].querySelector('.eyebrow');
      if (!label || label.textContent.trim().toLowerCase() !== 'alternatif terkait') continue;

      var track = sections[i].querySelector('.product-grid');
      if (!track) continue;

      sections[i].classList.add('related-carousel-section');
      track.classList.add('related-carousel');
      track.setAttribute('tabindex', '0');
      track.setAttribute('aria-label', 'Alternatif produk terkait');

      var controls = document.createElement('div');
      controls.className = 'related-carousel-controls';

      var previous = document.createElement('button');
      previous.type = 'button';
      previous.className = 'related-carousel-btn';
      previous.setAttribute('aria-label', 'Produk sebelumnya');
      previous.innerHTML = '&#8592;';

      var next = document.createElement('button');
      next.type = 'button';
      next.className = 'related-carousel-btn';
      next.setAttribute('aria-label', 'Produk berikutnya');
      next.innerHTML = '&#8594;';

      controls.appendChild(previous);
      controls.appendChild(next);
      sections[i].appendChild(controls);

      (function (carousel, prevButton, nextButton) {
        function distance() {
          var card = carousel.querySelector('.product-card');
          return card ? card.getBoundingClientRect().width + 17 : 292;
        }
        prevButton.addEventListener('click', function () {
          carousel.scrollBy({ left: -distance(), behavior: 'smooth' });
        });
        nextButton.addEventListener('click', function () {
          carousel.scrollBy({ left: distance(), behavior: 'smooth' });
        });
      })(track, previous, next);
    }
  }

  function setActiveNavigation() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    var links = document.querySelectorAll('.nav-links a[href]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href').split('#')[0].split('/').pop() || 'index.html';
      if (href === path && !links[i].classList.contains('btn')) links[i].classList.add('active');
    }
  }

  function init() {
    initNavigation();
    initFilters();
    initTestimonialModal();
    initTestimonialSlider();
    initRelatedCarousels();
    setActiveNavigation();
    applyAffiliateLinks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
