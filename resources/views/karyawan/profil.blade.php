{{-- Halaman Profil Pengguna — Pemilik: Dhira.
     Class memakai awalan hd- (CSS di public/css/pages.css), JS di public/js/pengguna/profil.js.
     Sidebar dan topbar berasal dari layouts.app milik Ade. --}}
@extends('layouts.app')
@section('title', 'Profil Pengguna — Hadira')
@section('heading', 'Profil Pengguna')
@section('subheading', 'Kelola informasi pribadi dan keamanan akun kamu.')

@section('content')
<div class="hd-page">
    <div class="hd-profil-grid">
      <!-- Kolom kiri -->
      <div class="hd-profil-left">
        <section class="hd-card hd-profile-card">
          <div class="hd-avatar hd-avatar-lg" id="avatar-besar"></div>
          <h2 id="p-nama"></h2>
          <p id="p-jabatan"></p>
          <p class="hd-muted hd-small" id="p-id"></p>
          <span class="hd-badge hd-aktif">Karyawan aktif</span>
          <label class="hd-btn hd-btn-outline">
            <i data-lucide="camera"></i>Ubah foto
            <input type="file" id="input-foto" accept="image/png, image/jpeg" hidden>
          </label>
          <p class="hd-muted hd-tiny">JPG atau PNG. Maksimal 2 MB.</p>
        </section>

        <section class="hd-card hd-job-card">
          <h3 class="hd-card-title">Informasi pekerjaan</h3>
          <dl id="info-kerja"></dl>
        </section>

        <div class="hd-info-banner">
          <i data-lucide="info"></i>
          <span>Perubahan data pekerjaan dapat diajukan melalui tim HR.</span>
        </div>
      </div>

      <!-- Kolom kanan -->
      <div class="hd-profil-right">
        <form class="hd-card" id="form-profil" novalidate>
          <h3 class="hd-card-title">Informasi pribadi</h3>
          <p class="hd-card-sub">Pastikan informasi kontak kamu selalu terbaru.</p>

          <div class="hd-form-grid">
            <div class="hd-field">
              <label for="f-nama">Nama lengkap</label>
              <input class="hd-input" id="f-nama" name="nama" required>
            </div>
            <div class="hd-field">
              <label for="f-id">ID karyawan</label>
              <input class="hd-input" id="f-id" disabled>
            </div>
            <div class="hd-field">
              <label for="f-email">Email kantor</label>
              <input class="hd-input" id="f-email" disabled>
            </div>
            <div class="hd-field">
              <label for="f-telepon">Nomor telepon</label>
              <input class="hd-input" id="f-telepon" name="telepon" inputmode="tel">
            </div>
            <div class="hd-field">
              <label for="f-lahir">Tanggal lahir</label>
              <input class="hd-input" type="date" id="f-lahir" name="tanggalLahir">
            </div>
            <div class="hd-field">
              <label for="f-gender">Jenis kelamin</label>
              <select class="hd-input" id="f-gender" name="jenisKelamin">
                <option>Perempuan</option>
                <option>Laki-laki</option>
              </select>
            </div>
            <div class="hd-field hd-full">
              <label for="f-alamat">Alamat</label>
              <input class="hd-input" id="f-alamat" name="alamat">
            </div>
          </div>

          <div class="hd-form-footer">
            <span class="hd-muted hd-tiny">Email dan ID dikelola oleh HR.</span>
            <div class="hd-actions">
              <button type="button" class="hd-btn hd-btn-outline" id="btn-batal">Batal</button>
              <button type="submit" class="hd-btn hd-btn-primary">Simpan perubahan</button>
            </div>
          </div>
        </form>

        <section class="hd-card hd-security-card">
          <h3 class="hd-card-title">Keamanan akun</h3>
          <div class="hd-security-row">
            <div class="hd-lock-icon"><i data-lucide="lock"></i></div>
            <div class="hd-grow">
              <p class="hd-strong">Kata sandi</p>
              <p class="hd-muted hd-small" id="pass-info"></p>
            </div>
            <button class="hd-btn hd-btn-outline" id="btn-password">Ubah kata sandi</button>
          </div>
          <p class="hd-muted hd-tiny">Gunakan kombinasi huruf, angka, dan simbol untuk menjaga keamanan akunmu.</p>
        </section>
      </div>
    </div>
</div>
{{-- Script halaman (milik Dhira). Ikon memakai Lucide. --}}
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<script src="{{ asset('js/pengguna/data.js') }}"></script>
<script src="{{ asset('js/pengguna/utils.js') }}"></script>
<script src="{{ asset('js/pengguna/profil.js') }}"></script>
@endsection
