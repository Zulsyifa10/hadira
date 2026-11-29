/* Halaman Profil */
(function () {
  // Belum login (misalnya dibuka langsung) -> pakai data contoh
  let user = getUser() || { ...DEFAULT_USER };

  const $ = (id) => document.getElementById(id);
  const tgl = (iso) => formatTanggal(iso, { day: "numeric", month: "long", year: "numeric" });

  function renderKartu() {
    $("avatar-besar").innerHTML = user.foto ? `<img src="${user.foto}" alt="">` : initials(user.nama);
    $("p-nama").textContent = user.nama;
    $("p-jabatan").textContent = user.jabatan;
    $("p-id").textContent = `ID Karyawan: ${user.idKaryawan}`;
    $("pass-info").textContent = `Terakhir diubah ${tgl(user.passwordDiubah)}`;

    $("info-kerja").innerHTML = [
      ["Departemen", user.departemen],
      ["Lokasi kerja", user.lokasi],
      ["Tanggal bergabung", tgl(user.tanggalBergabung)],
      ["Jadwal kerja", user.jadwal],
    ].map(([k, v]) => `<dt>${k}</dt><dd>${escapeHtml(v)}</dd>`).join("");

    // Samakan nama di topbar (topbar milik layout Ade)
    const topName = document.querySelector(".user-pill .meta strong");
    if (topName) topName.textContent = user.nama;
    const topAvatar = document.querySelector(".user-pill .avatar");
    if (topAvatar) topAvatar.textContent = initials(user.nama);
  }

  function isiForm() {
    $("f-nama").value = user.nama;
    $("f-id").value = user.idKaryawan;
    $("f-email").value = user.email;
    $("f-telepon").value = user.telepon;
    $("f-lahir").value = user.tanggalLahir;
    $("f-gender").value = user.jenisKelamin;
    $("f-alamat").value = user.alamat;
  }

  // Simpan perubahan
  $("form-profil").addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = $("f-nama").value.trim();
    const telepon = $("f-telepon").value.trim();
    if (nama.length < 3) { $("f-nama").classList.add("hd-invalid"); return toast("Nama minimal 3 karakter", "error"); }
    if (telepon && !/^[0-9+\s-]{8,16}$/.test(telepon)) { $("f-telepon").classList.add("hd-invalid"); return toast("Nomor telepon tidak valid", "error"); }
    $("f-nama").classList.remove("hd-invalid");
    $("f-telepon").classList.remove("hd-invalid");

    // TODO (nanti): kirim ke API update profil
    user = { ...user, nama, telepon, tanggalLahir: $("f-lahir").value, jenisKelamin: $("f-gender").value, alamat: $("f-alamat").value.trim() };
    saveUser(user);
    renderKartu();
    toast("Perubahan profil berhasil disimpan");
  });

  $("btn-batal").addEventListener("click", () => { isiForm(); toast("Perubahan dibatalkan"); });

  // Ubah foto
  $("input-foto").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) return toast("Format harus JPG atau PNG", "error");
    if (file.size > 2 * 1024 * 1024) return toast("Ukuran foto maksimal 2 MB", "error");
    const reader = new FileReader();
    reader.onload = () => {
      user.foto = reader.result;
      saveUser(user);
      renderKartu();
      toast("Foto profil diperbarui");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  // Ubah kata sandi
  $("btn-password").addEventListener("click", () => {
    openModal({
      title: "Ubah kata sandi",
      submitText: "Simpan",
      bodyHtml: `
        <div class="hd-field"><label>Kata sandi lama</label><input class="hd-input" type="password" name="lama"></div>
        <div class="hd-field"><label>Kata sandi baru</label><input class="hd-input" type="password" name="baru"></div>
        <div class="hd-field"><label>Ulangi kata sandi baru</label><input class="hd-input" type="password" name="ulang"></div>`,
      onSubmit(form) {
        const { lama, baru, ulang } = Object.fromEntries(new FormData(form));
        if (!lama) { toast("Isi kata sandi lama", "error"); return false; }
        if (!/(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}/.test(baru)) {
          toast("Min. 8 karakter berisi huruf, angka, dan simbol", "error"); return false;
        }
        if (baru !== ulang) { toast("Konfirmasi kata sandi tidak sama", "error"); return false; }
        // TODO (nanti): kirim ke API ganti password
        const d = new Date();
        user.passwordDiubah = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        saveUser(user);
        renderKartu();
        toast("Kata sandi berhasil diubah");
      },
    });
  });

  renderKartu();
  isiForm();
  refreshIcons();
})();
