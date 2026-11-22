/**
 * LAPOR KERUSAKAN JALAN SIDOARJO - CONTROLLER JAVASCRIPT & JQUERY
 * Tugas Akhir Workshop Desain Web - PENS 2026
 * Mahasiswa: Muhammad Fadhil Maulana Safa (NRP: 3126500002)
 * 
 * Skrip ini berjalan langsung tanpa memerlukan localhost/server web.
 * Cukup double-klik index.html untuk membuka di peramban apa pun.
 */

$(document).ready(function() {
  'use strict';

  // Inisialisasi ikon SVG pihak ketiga dari Lucide
  refreshIcons();

  const STORAGE_KEY = 'lapor_jalan_sidoarjo_reports';
  let uploadedPhotoBase64 = null;

  // Muat data laporan yang tersimpan di LocalStorage
  loadSavedReports();

  /* ===================================================
     1. NAVIGASI MOBILE (HAMBURGER TOGGLE)
     =================================================== */
  $('#mobile-toggle').on('click', function(e) {
    e.stopPropagation();
    $('#nav-menu').toggleClass('open');
  });

  $('.nav-link, .nav-action a').on('click', function() {
    $('#nav-menu').removeClass('open');
  });

  $(document).on('click', function(e) {
    if (!$(e.target).closest('#header').length) {
      $('#nav-menu').removeClass('open');
    }
  });

  /* ===================================================
     2. FILTER KATEGORI LAPORAN
     =================================================== */
  $('.btn-filter').on('click', function() {
    const selectedCategory = $(this).data('category');

    $('.btn-filter').removeClass('active');
    $(this).addClass('active');

    if (selectedCategory === 'all') {
      $('.report-card').show();
    } else {
      $('.report-card').each(function() {
        const cardCategory = $(this).data('category');
        if (cardCategory === selectedCategory) {
          $(this).show();
        } else {
          $(this).hide();
        }
      });
    }
  });

  /* ===================================================
     3. MODAL DETAIL LAPORAN (EVENT DELEGATION)
     =================================================== */
  $(document).on('click', '.report-card, .btn-detail', function() {
    const card = $(this).closest('.report-card');

    const title = card.data('title') || card.find('.report-title').text();
    const location = card.data('location') || '-';
    const landmark = card.data('landmark') || '-';
    const status = card.data('status') || card.find('.badge').text();
    const reporter = card.data('reporter') || '-';
    const date = card.data('date') || card.find('.report-date').text();
    const desc = card.data('desc') || card.find('.report-desc').text();
    const img = card.data('img') || card.find('img').attr('src');

    $('#modal-title').text(title);
    $('#modal-loc').text(location);
    $('#modal-landmark').text(landmark);
    $('#modal-status').text(status);
    $('#modal-reporter').text(reporter);
    $('#modal-date').text(date);
    $('#modal-desc').text(desc);
    $('#modal-img').attr('src', img);

    $('#modal-detail').addClass('active');
    $('body').css('overflow', 'hidden');
    refreshIcons();
  });

  // Tombol Tutup Modal
  $('#btn-modal-close, #btn-modal-dismiss').on('click', function() {
    closeModal();
  });

  $('#modal-detail').on('click', function(e) {
    if ($(e.target).is('#modal-detail')) {
      closeModal();
    }
  });

  $(document).on('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });

  function closeModal() {
    $('#modal-detail').removeClass('active');
    $('body').css('overflow', '');
  }

  /* ===================================================
     4. UNGGAH FOTO & PRATINJAU (FILEREADER API)
     =================================================== */
  $('#photo-file').on('change', function(e) {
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
    reader.onload = function(evt) {
      uploadedPhotoBase64 = evt.target.result;
      $('#preview-image').attr('src', uploadedPhotoBase64);
      $('#upload-hint').hide();
      $('#upload-preview').show();
      $('#err-photo').hide();
      refreshIcons();
    };
    reader.readAsDataURL(file);
  });

  $('#btn-cancel-photo').on('click', function(e) {
    e.stopPropagation();
    resetPhotoInput();
  });

  function resetPhotoInput() {
    uploadedPhotoBase64 = null;
    $('#photo-file').val('');
    $('#preview-image').attr('src', '');
    $('#upload-preview').hide();
    $('#upload-hint').show();
    refreshIcons();
  }

  /* ===================================================
     5. VALIDASI & SUBMIT FORMULIR
     =================================================== */
  $('#reporter-name, #street-location, #description').on('input', function() {
    if ($(this).val().trim() !== '') {
      $(this).removeClass('error');
      $(this).siblings('.err-text').hide();
    }
  });

  $('#subdistrict, #damage-type').on('change', function() {
    if ($(this).val()) {
      $(this).removeClass('error');
      $(this).siblings('.err-text').hide();
    }
  });

  $('#report-form').on('submit', function(e) {
    e.preventDefault();
    let isValid = true;

    const name = $('#reporter-name').val().trim();
    const subdistrict = $('#subdistrict').val();
    const street = $('#street-location').val().trim();
    const type = $('#damage-type').val();
    const desc = $('#description').val().trim();

    // Validasi Nama
    if (name.length < 3) {
      $('#reporter-name').addClass('error');
      $('#err-name').show();
      isValid = false;
    } else {
      $('#reporter-name').removeClass('error');
      $('#err-name').hide();
    }

    // Validasi Kecamatan
    if (!subdistrict) {
      $('#subdistrict').addClass('error');
      $('#err-subdistrict').show();
      isValid = false;
    } else {
      $('#subdistrict').removeClass('error');
      $('#err-subdistrict').hide();
    }

    // Validasi Nama Jalan
    if (street.length < 5) {
      $('#street-location').addClass('error');
      $('#err-street').show();
      isValid = false;
    } else {
      $('#street-location').removeClass('error');
      $('#err-street').hide();
    }

    // Validasi Jenis Kerusakan
    if (!type) {
      $('#damage-type').addClass('error');
      $('#err-type').show();
      isValid = false;
    } else {
      $('#damage-type').removeClass('error');
      $('#err-type').hide();
    }

    // Validasi Deskripsi
    if (desc.length < 10) {
      $('#description').addClass('error');
      $('#err-desc').show();
      isValid = false;
    } else {
      $('#description').removeClass('error');
      $('#err-desc').hide();
    }

    // Validasi Foto
    const photoUrl = uploadedPhotoBase64 || "https://imgs.search.brave.com/UrGYR2kfAVUnV1DxRdBIkj_UjME_dqhRKZheoe7CJSY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hd3Np/bWFnZXMuZGV0aWsu/bmV0LmlkL2NvbW11/bml0eS9tZWRpYS92/aXN1YWwvMjAyNS8x/Mi8wMy9qYWxhbi1y/YXlhLW1hc2FuZ2Fu/LXdldGFuLXNpZG9h/cmpvLXJ1c2FrLXBh/cmFoLTE3NjQ3NDU1/NDE1NDZfMTY5Lmpw/ZWc_dz03MDAmcT05/MA";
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
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const newReportData = {
      title: `${type} di ${subdistrict}`,
      location: `${street}, Kec. ${subdistrict}`,
      landmark: "Laporan baru warga",
      reporter: name,
      status: "Menunggu",
      date: dateFormatted,
      category: type,
      img: photoUrl,
      desc: desc
    };

    // Tambah kartu ke daftar laporan di HTML
    addNewReportCard(newReportData);

    // Simpan ke LocalStorage
    saveReportToStorage(newReportData);

    // Reset Form
    $('#report-form')[0].reset();
    resetPhotoInput();

    showToast('Laporan berhasil dikirim dan ditampilkan di bawah.');
    $('html, body').animate({
      scrollTop: $('#laporan-warga').offset().top - 60
    }, 400);
  });

  /* ===================================================
     6. FUNGSI BANTUAN TAMPILAN & STORAGE
     =================================================== */
  function addNewReportCard(data) {
    const cardHtml = `
      <div class="report-card" data-category="${escapeHtml(data.category)}"
           data-title="${escapeHtml(data.title)}"
           data-location="${escapeHtml(data.location)}"
           data-landmark="${escapeHtml(data.landmark)}"
           data-reporter="${escapeHtml(data.reporter)}"
           data-status="${escapeHtml(data.status)}"
           data-date="${escapeHtml(data.date)}"
           data-img="${data.img}"
           data-desc="${escapeHtml(data.desc)}">
        <div class="report-img-frame">
          <img src="${data.img}" alt="${escapeHtml(data.title)}">
        </div>
        <div class="report-content">
          <div class="report-header-line">
            <span class="badge badge-pending">${escapeHtml(data.status)}</span>
            <span class="report-date">${escapeHtml(data.date)}</span>
          </div>
          <h3 class="report-title">${escapeHtml(data.location)}</h3>
          <p class="report-type">Jenis: ${escapeHtml(data.category)}</p>
          <p class="report-desc">${escapeHtml(data.desc)}</p>
          <div class="report-footer-line">
            <span class="report-reporter">Pelapor: ${escapeHtml(data.reporter)}</span>
            <button type="button" class="btn-detail">Lihat Detail</button>
          </div>
        </div>
      </div>
    `;

    $('#reports-list').prepend(cardHtml);
    refreshIcons();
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

  function loadSavedReports() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved)) {
        saved.forEach(function(item) {
          addNewReportCard(item);
        });
      }
    } catch (e) {
      console.warn('Gagal membaca LocalStorage:', e);
    }
  }

  function showToast(msg) {
    const toast = $('#toast-message');
    $('#toast-text').text(msg);
    toast.addClass('show');
    setTimeout(function() {
      toast.removeClass('show');
    }, 3500);
  }

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

});
