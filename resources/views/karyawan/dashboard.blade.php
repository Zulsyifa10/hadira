{{-- Halaman Dashboard — Pemilik: Dhira.
     Class memakai awalan hd- (CSS di public/css/pages.css), JS di public/js/pengguna/dashboard.js.
     Sidebar dan topbar berasal dari layouts.app milik Ade. --}}
@extends('layouts.app')
@section('title', 'Dashboard — Hadira')
@section('heading', 'Dashboard')
@section('subheading', 'Ringkasan aktivitas absensi kamu hari ini.')

@section('content')
<div class="hd-page">
    <!-- Sapaan + status hari ini -->
    <section class="hd-dash-top">
      <div class="hd-hero-card">
        <div class="hd-hero-content">
          <p class="hd-hero-date" id="hero-date"></p>
          <h2 id="hero-greeting">Selamat pagi!</h2>
          <p class="hd-hero-text">Semangat berkarya hari ini.<br>Kehadiranmu membuat perbedaan.</p>
          <span class="hd-hero-location"><i data-lucide="map-pin"></i><span id="hero-location"></span></span>
        </div>
        <div class="hd-hero-art">
          <!-- Ilustrasi dari Figma -->
          <img src="{{ asset('images/ilustrasi-dashboard.svg') }}" alt="Karyawan menyapa di depan laptop">
        </div>
      </div>

      <div class="hd-card hd-status-card">
        <div class="hd-status-head">
          <h3 class="hd-card-title">Status hari ini</h3>
          <span id="status-badge"></span>
        </div>
        <div class="hd-status-times">
          <div><p class="hd-muted">Jam masuk</p><p class="hd-time" id="jam-masuk">--:--</p></div>
          <div><p class="hd-muted">Jam pulang</p><p class="hd-time" id="jam-pulang">--:--</p></div>
        </div>
        <button class="hd-btn hd-btn-primary hd-btn-block" id="btn-absen"></button>
        <p class="hd-status-note">Jam kerja hari ini: 08:00 – 17:00 WIB</p>
      </div>
    </section>

    <!-- Ringkasan bulan ini -->
    <div class="hd-section-head">
      <h3 class="hd-section-title">Ringkasan bulan ini</h3>
      <span class="hd-muted" id="bulan-label"></span>
    </div>
    <section class="hd-stats" id="stats"></section>

    <!-- Absensi terbaru -->
    <section class="hd-card hd-recent-card">
      <div class="hd-card-head">
        <h3 class="hd-card-title">Absensi terbaru</h3>
        <a href="{{ route(($role ?? 'employee') === 'admin' ? 'hadira.admin.history' : 'hadira.employee.history') }}" class="hd-link">Lihat semua riwayat <i data-lucide="arrow-right"></i></a>
      </div>
      <div class="hd-table-wrap">
        <table class="hd-table">
          <thead><tr><th>Tanggal</th><th>Jam masuk</th><th>Jam pulang</th><th>Status</th></tr></thead>
          <tbody id="recent-body"></tbody>
        </table>
      </div>
    </section>

    <div class="hd-info-banner hd-dash-banner">
      <i data-lucide="info"></i>
      <span class="hd-grow">Jangan lupa absen pulang sebelum meninggalkan kantor. Selamat bekerja!</span>
      <a href="#" class="hd-link">Panduan absensi <i data-lucide="arrow-up-right"></i></a>
    </div>
</div>
{{-- Script halaman (milik Dhira). Ikon memakai Lucide. --}}
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<script src="{{ asset('js/pengguna/data.js') }}"></script>
<script src="{{ asset('js/pengguna/utils.js') }}"></script>
<script src="{{ asset('js/pengguna/dashboard.js') }}"></script>
@endsection
