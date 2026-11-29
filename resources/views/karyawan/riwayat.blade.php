{{-- Halaman Riwayat Absensi — Pemilik: Dhira.
     Class memakai awalan hd- (CSS di public/css/pages.css), JS di public/js/pengguna/riwayat.js.
     Sidebar dan topbar berasal dari layouts.app milik Ade. --}}
@extends('layouts.app')
@section('title', 'Riwayat Absensi — Hadira')
@section('heading', 'Riwayat Absensi')
@section('subheading', 'Lihat dan pantau catatan kehadiran kamu dengan mudah.')

@section('content')
<div class="hd-page">
    <section class="hd-stats" id="stats"></section>

    <section class="hd-card hd-riwayat-card">
      <div class="hd-card-head">
        <div>
          <h3 class="hd-card-title">Catatan kehadiran</h3>
          <p class="hd-card-sub" id="periode"></p>
        </div>
        <button class="hd-btn hd-btn-outline" id="btn-unduh"><i data-lucide="download"></i>Unduh laporan</button>
      </div>

      <div class="hd-filter-row">
        <input type="month" class="hd-input hd-sm hd-filter-month" id="filter-bulan">
        <select class="hd-input hd-sm hd-filter-status" id="filter-status">
          <option value="">Semua status</option>
          <option value="hadir">Hadir</option>
          <option value="terlambat">Terlambat</option>
          <option value="izin">Izin</option>
          <option value="alpa">Tanpa keterangan</option>
        </select>
        <button class="hd-btn hd-btn-teal" id="btn-terapkan">Terapkan</button>
        <span class="hd-muted hd-filter-count" id="jumlah"></span>
      </div>

      <div class="hd-table-wrap">
        <table class="hd-table">
          <thead>
            <tr><th>Tanggal</th><th>Jam masuk</th><th>Jam pulang</th><th>Status</th><th>Keterangan</th></tr>
          </thead>
          <tbody id="riwayat-body"></tbody>
        </table>
      </div>

      <div class="hd-table-footer">
        <span id="info-halaman"></span>
        <div class="hd-pagination" id="pagination"></div>
      </div>
    </section>

    <div class="hd-info-banner hd-riwayat-banner">
      <i data-lucide="circle-help"></i>
      <span class="hd-grow">Ada data yang kurang sesuai? Ajukan koreksi absensi kepada tim HR.</span>
      <a href="mailto:hr@hadira.id" class="hd-link">Hubungi HR <i data-lucide="arrow-right"></i></a>
    </div>
</div>
{{-- Script halaman (milik Dhira). Ikon memakai Lucide. --}}
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<script src="{{ asset('js/pengguna/data.js') }}"></script>
<script src="{{ asset('js/pengguna/utils.js') }}"></script>
<script src="{{ asset('js/pengguna/riwayat.js') }}"></script>
@endsection
