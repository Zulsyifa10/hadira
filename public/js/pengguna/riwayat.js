/* Halaman Riwayat Absensi */
(function () {
  const PER_HALAMAN = 8;
  const bulanInput = document.getElementById("filter-bulan");
  const statusInput = document.getElementById("filter-status");

  // Default: bulan terbaru di data
  bulanInput.value = RIWAYAT[0].tanggal.slice(0, 7);

  let hasil = [];
  let halaman = 1;

  function namaBulan(ym) {
    return new Date(ym + "-01T00:00:00").toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  }

  function renderStats(dataBulan) {
    const hitung = (s) => dataBulan.filter((r) => r.status === s).length;
    const stats = [
      { label: "Hadir",            value: hitung("hadir"),     icon: "calendar-check", c: "hd-c-green" },
      { label: "Terlambat",        value: hitung("terlambat"), icon: "clock",          c: "hd-c-orange" },
      { label: "Izin",             value: hitung("izin"),      icon: "file-clock",     c: "hd-c-blue" },
      { label: "Tanpa keterangan", value: hitung("alpa"),      icon: "calendar-x",     c: "hd-c-gray" },
    ];
    document.getElementById("stats").innerHTML = stats.map((s) => `
      <div class="hd-stat-card ${s.c}">
        <div class="hd-stat-head"><span>${s.label}</span><i data-lucide="${s.icon}"></i></div>
        <p class="hd-stat-value">${s.value}<small>hari</small></p>
        <div class="hd-stat-bar"></div>
      </div>`).join("");
  }

  function terapkanFilter() {
    const bulan = bulanInput.value;
    const status = statusInput.value;
    const dataBulan = RIWAYAT.filter((r) => !bulan || r.tanggal.startsWith(bulan));
    hasil = dataBulan.filter((r) => !status || r.status === status);
    halaman = 1;

    if (bulan) {
      const akhir = new Date(+bulan.slice(0, 4), +bulan.slice(5, 7), 0).getDate();
      const [nb, th] = namaBulan(bulan).split(" ");
      document.getElementById("periode").textContent = `Periode 1 – ${akhir} ${nb} ${th}`;
    } else {
      document.getElementById("periode").textContent = "Semua periode";
    }
    document.getElementById("jumlah").textContent = `${hasil.length} catatan kehadiran`;
    renderStats(dataBulan);
    renderTabel();
  }

  function renderTabel() {
    const totalHalaman = Math.max(1, Math.ceil(hasil.length / PER_HALAMAN));
    const mulai = (halaman - 1) * PER_HALAMAN;
    const tampil = hasil.slice(mulai, mulai + PER_HALAMAN);

    document.getElementById("riwayat-body").innerHTML = tampil.length
      ? tampil.map((r) => `
          <tr>
            <td>${formatTanggal(r.tanggal)}</td>
            <td>${r.masuk || "—"}</td>
            <td>${r.pulang || "—"}</td>
            <td>${badge(r.status)}</td>
            <td>${escapeHtml(r.ket)}</td>
          </tr>`).join("")
      : `<tr><td colspan="5" class="hd-table-empty">Tidak ada catatan untuk filter ini.</td></tr>`;

    document.getElementById("info-halaman").textContent = hasil.length
      ? `Menampilkan ${mulai + 1}–${mulai + tampil.length} dari ${hasil.length} data`
      : "Menampilkan 0 data";

    renderPagination(document.getElementById("pagination"), {
      page: halaman, totalPages: totalHalaman,
      onChange: (p) => { halaman = p; renderTabel(); },
    });
    refreshIcons();
  }

  document.getElementById("btn-terapkan").addEventListener("click", terapkanFilter);

  document.getElementById("btn-unduh").addEventListener("click", () => {
    exportCSV(`riwayat-absensi-${bulanInput.value || "semua"}.csv`, hasil.map((r) => ({
      Tanggal: formatTanggal(r.tanggal),
      "Jam masuk": r.masuk || "-",
      "Jam pulang": r.pulang || "-",
      Status: STATUS_LABEL[r.status],
      Keterangan: r.ket,
    })));
  });

  terapkanFilter();
})();
