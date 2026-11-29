{{-- Halaman Login — Pemilik: Dhira.
     Class memakai awalan hd- (CSS di public/css/login.css + pages.css), JS di public/js/pengguna/login.js. --}}
@extends('layouts.base')
@section('title', 'Masuk — Hadira')

@section('body')
  <div class="hd-login">
      <!-- Panel kiri -->
      <section class="hd-login-hero">
        <div class="hd-brand">
          <span class="hd-brand-logo"></span>
          <span><div class="hd-brand-name">Hadira</div><div class="hd-brand-sub">ATTENDANCE</div></span>
        </div>

        <div class="hd-hero-text">
          <p class="hd-eyebrow">HADIR UNTUK HARI YANG LEBIH BAIK</p>
          <h1>Absensi lebih mudah,<br>kerja lebih produktif.</h1>
          <p class="hd-lead">Mulai hari dengan satu langkah sederhana. Catat kehadiran, pantau aktivitas, dan fokus pada hal yang berarti.</p>
        </div>

        <div class="hd-hero-illustration">
          <div class="hd-circle-bg"></div>
          <div class="hd-circle-dot"></div>
          <!-- Ilustrasi dari Figma -->
          <img src="{{ asset('images/ilustrasi-login.svg') }}" alt="Karyawan bekerja di depan laptop">
          <div class="hd-float-card">
            <span class="hd-check"><i data-lucide="check"></i></span>
            <div><strong>Hadir tepat waktu!</strong><small>Langkah kecil, dampak besar.</small></div>
          </div>
        </div>

        <p class="hd-tagline">Hadir hari ini. Langkah hebat esok hari.</p>
      </section>

      <!-- Panel kanan -->
      <section class="hd-login-panel">
        <p class="hd-top-help">Ada kendala? <a href="mailto:hr@hadira.id" class="hd-link">Hubungi HR</a></p>

        <form class="hd-login-form" id="login-form" novalidate
              data-url-karyawan="{{ route('hadira.employee.home') }}"
              data-url-admin="{{ route('hadira.admin.home') }}">
          {{-- TODO backend: ganti dengan action route login + @csrf --}}
          <h2>Selamat datang kembali</h2>
          <p class="hd-muted-dark">Masuk untuk mulai absen hari ini.</p>

          <div class="hd-role-tabs" role="tablist">
            <button type="button" class="hd-role-tab hd-active" data-role="karyawan"><i data-lucide="user"></i>Karyawan</button>
            <button type="button" class="hd-role-tab" data-role="admin"><i data-lucide="shield-check"></i>Admin</button>
          </div>

          <div class="hd-field">
            <label for="email">Email kantor</label>
            <div class="hd-input-icon">
              <i data-lucide="mail"></i>
              <input class="hd-input" type="email" id="email" placeholder="nama@hadira.id" autocomplete="username">
            </div>
            <p class="hd-field-error hd-hidden" id="email-error"></p>
          </div>

          <div class="hd-field">
            <label for="password">Kata sandi</label>
            <div class="hd-input-icon">
              <i data-lucide="lock"></i>
              <input class="hd-input" type="password" id="password" placeholder="Masukkan kata sandi" autocomplete="current-password">
              <button type="button" class="hd-toggle-pass" id="toggle-pass" aria-label="Tampilkan kata sandi"><i data-lucide="eye-off"></i></button>
            </div>
            <p class="hd-field-error hd-hidden" id="password-error"></p>
          </div>

          <div class="hd-form-row">
            <label class="hd-checkbox"><input type="checkbox" id="remember" checked> Ingat saya</label>
            <a href="#" class="hd-link" id="lupa">Lupa kata sandi?</a>
          </div>

          <button type="submit" class="hd-btn hd-btn-primary hd-btn-block"><i data-lucide="arrow-right"></i>Masuk</button>

          <button type="button" class="hd-link hd-switch-admin" id="switch-role"><i data-lucide="shield-check"></i><span>Masuk sebagai Admin</span></button>

          <p class="hd-note">Belum punya akun? Hubungi HR untuk mendapatkan akses Hadira di perusahaanmu.</p>
        </form>

        <p class="hd-login-footer">© 2026 Hadira · <a href="#">Kebijakan Privasi</a></p>
      </section>
    </div>

{{-- Script halaman (milik Dhira). Ikon memakai Lucide. --}}
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<script src="{{ asset('js/pengguna/data.js') }}"></script>
<script src="{{ asset('js/pengguna/utils.js') }}"></script>
<script src="{{ asset('js/pengguna/login.js') }}"></script>
@endsection
