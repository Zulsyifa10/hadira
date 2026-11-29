/* Halaman Dashboard */
(function () {
  // Belum login (misalnya dibuka langsung) -> pakai data contoh
  const user = getUser() || DEFAULT_USER;

  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const todayKey = `hadira_absen_${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  // ---------- Sapaan ----------
  const jam = now.getHours();
  const waktu = jam < 11 ? "pagi" : jam < 15 ? "siang" : jam < 18 ? "sore" : "malam";
  const namaDepan = user.nama.split(" ")[0];
  document.getElementById("hero-date").textContent = now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  document.getElementById("hero-greeting").textContent = `Selamat ${waktu}, ${namaDepan}! ${jam < 15 ? "☀️" : "🌙"}`;
  document.getElementById("hero-location").textContent = user.lokasi.replace(", ", " · ");

  // ---------- Status & tombol absen ----------
  const jamSekarang = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };

  function renderStatus() {
    const absen = store.get(todayKey, { masuk: null, pulang: null });
    const btn = document.getElementById("btn-absen");
    document.getElementById("jam-masuk").textContent = absen.masuk || "--:--";
    document.getElementById("jam-pulang").textContent = absen.pulang || "--:--";

    const statusEl = document.getElementById("status-badge");
    if (!absen.masuk) statusEl.innerHTML = `<span class="hd-badge hd-nonaktif">Belum absen</span>`;
    else statusEl.innerHTML = badge(absen.masuk > "08:00" ? "terlambat" : "hadir");

    btn.disabled = false;
    btn.className = "hd-btn hd-btn-primary hd-btn-block";
    if (!absen.masuk) {
      btn.innerHTML = `<i data-lucide="log-in"></i>Absen masuk`;
    } else if (!absen.pulang) {
      btn.innerHTML = `<i data-lucide="log-out"></i>Absen pulang`;
    } else {
      btn.innerHTML = `<i data-lucide="check-circle-2"></i>Absensi hari ini selesai`;
      btn.classList.add("hd-btn-absen-done");
      btn.disabled = true;
    }
    refreshIcons();
  }

  document.getElementById("btn-absen").addEventListener("click", () => {
    const absen = store.get(todayKey, { masuk: null, pulang: null });
    // TODO (nanti): kirim ke API absensi backend
    if (!absen.masuk) {
      absen.masuk = jamSekarang();
      toast(`Absen masuk tercatat pukul ${absen.masuk}`);
    } else if (!absen.pulang) {
      if (!confirmPulang()) return;
      absen.pulang = jamSekarang();
      toast(`Absen pulang tercatat pukul ${absen.pulang}`);
    }
    store.set(todayKey, absen);
    renderStatus();
  });

  function confirmPulang() {
    const jamNow = new Date().getHours();
    return jamNow >= 17 || window.confirm("Jam kerja belum selesai (17:00). Tetap absen pulang?");
  }

  renderStatus();

  // ---------- Ringkasan bulan ini ----------
  // Pakai bulan terbaru yang ada di data (nanti dari API pakai bulan berjalan)
  const bulan = RIWAYAT[0].tanggal.slice(0, 7);
  const dataBulan = RIWAYAT.filter((r) => r.tanggal.startsWith(bulan));
  const hitung = (s) => dataBulan.filter((r) => r.status === s).length;
  document.getElementById("bulan-label").textContent = new Date(bulan + "-01").toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  const stats = [
    { label: "Hadir",     value: hitung("hadir"),     icon: "calendar-check", c: "hd-c-green" },
    { label: "Terlambat", value: hitung("terlambat"), icon: "clock",          c: "hd-c-orange" },
    { label: "Izin",      value: hitung("izin"),      icon: "file-clock",     c: "hd-c-blue" },
    { label: "Sisa cuti", value: user.sisaCuti,       icon: "calendar-heart", c: "hd-c-gray" },
  ];
  document.getElementById("stats").innerHTML = stats.map((s) => `
    <div class="hd-stat-card ${s.c}">
      <div class="hd-stat-head"><span>${s.label}</span><i data-lucide="${s.icon}"></i></div>
      <p class="hd-stat-value">${s.value}<small>hari</small></p>
      <div class="hd-stat-bar"></div>
    </div>`).join("");

  // ---------- Absensi terbaru ----------
  document.getElementById("recent-body").innerHTML = RIWAYAT.slice(0, 4).map((r) => `
    <tr>
      <td>${formatTanggal(r.tanggal)}</td>
      <td>${r.masuk || "—"}</td>
      <td>${r.pulang || "—"}</td>
      <td>${badge(r.status)}</td>
    </tr>`).join("");

  refreshIcons();
})();
