/**
 * LAPOR KERUSAKAN JALAN SIDOARJO — APP CONTROLLER
 * Tugas Akhir Workshop Desain Web - PENS 2026
 * Muhammad Fadhil Maulana Safa (NRP: 3126500002)
 *
 * Stack: jQuery 3.7.1 + Lucide Icons — zero external frameworks.
 * Berjalan langsung via double-klik index.html, tanpa server/localhost.
 */

$(document).ready(function () {
  'use strict';

  lucide.createIcons();

  const STORAGE_KEY = 'lapor_jalan_sidoarjo_reports_v2';
  let uploadedPhotoBase64 = null;

  /* =======================================================
     1. STICKY NAV — hide on scroll-down, reveal on scroll-up
     ======================================================= */
  let lastScrollY = window.scrollY;
  let ticking = false;

  $(window).on('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        const currentY = window.scrollY;
        const $header = $('#header');

        // Only hide after scrolling past 120px (avoid flickering near top)
        if (currentY > lastScrollY && currentY > 120) {
          $header.addClass('nav-hidden');
          // Also close mobile menu if open when hiding
          $('#nav-menu').removeClass('open');
          $('#mobile-toggle').attr('aria-expanded', 'false');
        } else {
          $header.removeClass('nav-hidden');
        }

        lastScrollY = currentY;
        ticking = false;
      });
      ticking = true;
    }
  });

  /* =======================================================
     2. ACTIVE NAV LINK — highlight based on scroll position
     ======================================================= */
  const $sections = $('section[id]');
  const $navLinks = $('.nav-link');

  $(window).on('scroll.nav', function () {
    let current = '';
    $sections.each(function () {
      const sectionTop = $(this).offset().top - 100;
      if (window.scrollY >= sectionTop) {
        current = $(this).attr('id');
      }
    });

    $navLinks.each(function () {
      $(this).removeClass('active');
      if ($(this).attr('href') === '#' + current) {
        $(this).addClass('active');
      }
    });
  });

  /* =======================================================
     3. MOBILE NAV TOGGLE
     ======================================================= */
  $('#mobile-toggle').on('click', function (e) {
    e.stopPropagation();
    const isOpen = $('#nav-menu').hasClass('open');
    $('#nav-menu').toggleClass('open');
    $(this).attr('aria-expanded', !isOpen);
  });

  // Close on nav link / action click
  $(document).on('click', '.nav-link, .nav-action a', function () {
    $('#nav-menu').removeClass('open');
    $('#mobile-toggle').attr('aria-expanded', 'false');
  });

  // Close on outside click
  $(document).on('click', function (e) {
    if (!$(e.target).closest('#header').length) {
      $('#nav-menu').removeClass('open');
      $('#mobile-toggle').attr('aria-expanded', 'false');
    }
  });

  /* =======================================================
     4. TICKER COUNTER — live report count
     ======================================================= */
  function updateTickerCount() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const userCount = (saved && Array.isArray(saved)) ? saved.length : 0;
      // 3 sample reports always present in HTML
      const totalCount = userCount + 3;
      $('#ticker-report-count').text(totalCount);
    } catch (e) {
      // fail silently
    }
  }

  /* =======================================================
     5. LOAD SAVED REPORTS FROM LOCALSTORAGE
     ======================================================= */
  function loadSavedReports() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved)) {
        saved.forEach(function (item) {
          addNewReportCard(item);
        });
      }
    } catch (e) {
      console.warn('Gagal membaca LocalStorage:', e);
    }
  }

  loadSavedReports();
  updateTickerCount();

  /* =======================================================
     6. FILTER KATEGORI
     ======================================================= */
  $(document).on('click', '.btn-filter', function () {
    const selectedCategory = $(this).data('category');

    $('.btn-filter').removeClass('active');
    $(this).addClass('active');

    if (selectedCategory === 'all') {
      $('.report-card').show();
    } else {
      $('.report-card').each(function () {
        const cardCategory = $(this).data('category');
        $(this).toggle(cardCategory === selectedCategory);
      });
    }
  });

  /* =======================================================
     6b. PENCARIAN CEPAT DI NAVBAR (QUICK SEARCH)
     ======================================================= */
  $('#quick-filter-input').on('input', function () {
    const query = $(this).val().toLowerCase().trim();
    $('.btn-filter').removeClass('active');
    $('.btn-filter[data-category="all"]').addClass('active');

    $('.report-card').each(function () {
      const title = ($(this).data('title') || $(this).find('.report-title').text() || '').toLowerCase();
      const loc = ($(this).data('location') || '').toLowerCase();
      const desc = ($(this).data('desc') || $(this).find('.report-desc').text() || '').toLowerCase();
      const reporter = ($(this).data('reporter') || '').toLowerCase();
      const match = !query || title.includes(query) || loc.includes(query) || desc.includes(query) || reporter.includes(query);
      $(this).toggle(match);
    });
  });

  $('#quick-filter-input').on('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const target = $('#laporan-warga');
      if (target.length) {
        $('html, body').animate({
          scrollTop: target.offset().top - 90
        }, 350);
      }
    }
  });

  /* =======================================================
     7. MODAL DETAIL (event delegation — works for dynamic cards)
     ======================================================= */
  $(document).on('click', '.report-card, .btn-detail', function (e) {
    // Prevent double-fire when clicking btn-detail inside card
    e.stopPropagation();
    const $card = $(this).closest('.report-card').length
      ? $(this).closest('.report-card')
      : $(this);

    const title    = $card.data('title')    || $card.find('.report-title').text();
    const location = $card.data('location') || '-';
    const landmark = $card.data('landmark') || '-';
    const status   = $card.data('status')   || $card.find('.badge').text();
    const reporter = $card.data('reporter') || '-';
    const date     = $card.data('date')     || $card.find('.report-date').text();
    const desc     = $card.data('desc')     || $card.find('.report-desc').text();
    const img      = $card.data('img')      || $card.find('.report-img-frame img').attr('src');

    $('#modal-title').text(title);
    $('#modal-loc').text(location);
    $('#modal-landmark').text(landmark);
    $('#modal-status').text(status);
    $('#modal-reporter').text(reporter);
    $('#modal-date').text(date);
    $('#modal-desc').text(desc);
    $('#modal-img').attr('src', img).attr('alt', 'Foto laporan: ' + title);

    $('#modal-detail').addClass('active').attr('aria-hidden', 'false');
    $('body').css('overflow', 'hidden');
    lucide.createIcons();
  });

  // Close modal
  $('#btn-modal-close, #btn-modal-dismiss').on('click', closeModal);

  $('#modal-detail').on('click', function (e) {
    if ($(e.target).is('#modal-detail')) { closeModal(); }
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); }
  });

  function closeModal() {
    $('#modal-detail').removeClass('active').attr('aria-hidden', 'true');
    $('body').css('overflow', '');
  }

  /* =======================================================
     8. FOTO UPLOAD & PREVIEW
     ======================================================= */
  $('#photo-file').on('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match('image.*')) {
      showToast('Hanya berkas gambar (JPG/PNG) yang diperbolehkan.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran foto maksimal 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = function (evt) {
      uploadedPhotoBase64 = evt.target.result;
      $('#preview-image').attr('src', uploadedPhotoBase64);
      $('#upload-hint').hide();
      $('#upload-preview').show();
      $('#err-photo').hide();
    };
    reader.readAsDataURL(file);
  });

  $('#btn-cancel-photo').on('click', function (e) {
    e.stopPropagation();
    resetPhotoInput();
  });

  function resetPhotoInput() {
    uploadedPhotoBase64 = null;
    $('#photo-file').val('');
    $('#preview-image').attr('src', '');
    $('#upload-preview').hide();
    $('#upload-hint').show();
  }

  /* =======================================================
     9. FORM VALIDATION & SUBMIT
     ======================================================= */
  // Real-time validation clear
  $('#reporter-name, #street-location, #description').on('input', function () {
    if ($(this).val().trim() !== '') {
      $(this).removeClass('error');
      $(this).siblings('.err-text').hide();
    }
  });

  $('#subdistrict, #damage-type').on('change', function () {
    if ($(this).val()) {
      $(this).removeClass('error');
      $(this).siblings('.err-text').hide();
    }
  });

  $('#report-form').on('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    const name        = $('#reporter-name').val().trim();
    const subdistrict = $('#subdistrict').val();
    const street      = $('#street-location').val().trim();
    const type        = $('#damage-type').val();
    const desc        = $('#description').val().trim();

    // Validasi
    function validate($el, $err, condition) {
      if (!condition) {
        $el.addClass('error');
        $err.show();
        isValid = false;
      } else {
        $el.removeClass('error');
        $err.hide();
      }
    }

    validate($('#reporter-name'),  $('#err-name'),        name.length >= 3);
    validate($('#subdistrict'),    $('#err-subdistrict'), !!subdistrict);
    validate($('#street-location'),$('#err-street'),      street.length >= 5);
    validate($('#damage-type'),    $('#err-type'),        !!type);
    validate($('#description'),    $('#err-desc'),        desc.length >= 10);

    if (!uploadedPhotoBase64) {
      $('#err-photo').show();
      isValid = false;
    } else {
      $('#err-photo').hide();
    }

    if (!isValid) {
      showToast('Mohon lengkapi seluruh isian formulir dengan benar.');
      return;
    }

    const today = new Date();
    const dateFormatted = today.toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric'
    });

    const newReport = {
      title:    type + ' di ' + subdistrict,
      location: street + ', Kec. ' + subdistrict,
      landmark: 'Laporan warga',
      reporter: name,
      status:   'Menunggu',
      date:     dateFormatted,
      category: type,
      img:      uploadedPhotoBase64,
      desc:     desc
    };

    addNewReportCard(newReport);
    saveReportToStorage(newReport);
    updateTickerCount();

    $('#report-form')[0].reset();
    resetPhotoInput();

    showToast('Laporan berhasil dikirim dan ditampilkan di bawah.');
    $('html, body').animate({
      scrollTop: $('#laporan-warga').offset().top - 80
    }, 350);
  });

  /* =======================================================
     10. HELPER FUNCTIONS
     ======================================================= */
  function addNewReportCard(data) {
    const html = `
      <div class="report-card"
           data-category="${escapeHtml(data.category)}"
           data-title="${escapeHtml(data.title)}"
           data-location="${escapeHtml(data.location)}"
           data-landmark="${escapeHtml(data.landmark)}"
           data-reporter="${escapeHtml(data.reporter)}"
           data-status="${escapeHtml(data.status)}"
           data-date="${escapeHtml(data.date)}"
           data-img="${escapeHtml(data.img)}"
           data-desc="${escapeHtml(data.desc)}">
        <div class="report-img-frame">
          <img src="${escapeHtml(data.img)}" alt="${escapeHtml(data.title)}" loading="lazy">
        </div>
        <div class="report-content">
          <div class="report-header-line">
            <span class="badge badge-pending">${escapeHtml(data.status)}</span>
            <span class="report-date">${escapeHtml(data.date)}</span>
          </div>
          <h3 class="report-title">${escapeHtml(data.location)}</h3>
          <p class="report-type">${escapeHtml(data.category)}</p>
          <p class="report-desc">${escapeHtml(data.desc)}</p>
          <div class="report-footer-line">
            <span class="report-reporter">Pelapor: ${escapeHtml(data.reporter)}</span>
            <button type="button" class="btn-detail">Lihat Detail</button>
          </div>
        </div>
      </div>
    `;
    $('#reports-list').prepend(html);
  }

  function saveReportToStorage(report) {
    try {
      let saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      saved.unshift(report);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (e) {
      console.warn('Gagal menyimpan ke LocalStorage:', e);
    }
  }

  function showToast(msg) {
    const $toast = $('#toast-message');
    $('#toast-text').text(msg);
    $toast.addClass('show');
    setTimeout(function () {
      $toast.removeClass('show');
    }, 3500);
  }

  // XSS-safe attribute escaping for data written to data-* attrs and img src
  function escapeHtml(text) {
    if (text == null) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

});
