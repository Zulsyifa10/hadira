/* =========================================================
   FUNGSI BANTU halaman pengguna Hadira. 
   Class memakai awalan hd- (lihat public/css/pages.css).
   ========================================================= */

const store = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch {}
  },
};

function getUser() { return store.get("hadira_user"); }
function saveUser(user) { store.set("hadira_user", user); }

function initials(nama = "") {
  return nama.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

function escapeHtml(str = "") {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* "2026-10-26" -> "Senin, 26 Okt 2026" */
function formatTanggal(iso, opsi = { weekday: "long", day: "numeric", month: "short", year: "numeric" }) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", opsi).replace(/\./g, "");
}

const STATUS_LABEL = { hadir: "Hadir", terlambat: "Terlambat", izin: "Izin", alpa: "Tanpa keterangan", aktif: "Aktif", nonaktif: "Nonaktif" };
function badge(status) {
  return `<span class="hd-badge hd-${status}">${STATUS_LABEL[status] || status}</span>`;
}

function avatarHtml(nama, foto, extraClass = "") {
  return foto
    ? `<div class="hd-avatar ${extraClass ? "hd-" + extraClass : ""}"><img src="${foto}" alt="${escapeHtml(nama)}"></div>`
    : `<div class="hd-avatar ${extraClass ? "hd-" + extraClass : ""}">${initials(nama)}</div>`;
}

function toast(pesan, tipe = "success") {
  document.querySelector(".hd-toast")?.remove();
  const el = document.createElement("div");
  el.className = `hd-toast hd-${tipe}`;
  el.textContent = pesan;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

/* Modal sederhana. bodyHtml = isi form. onSubmit(form) return false untuk batal menutup. */
function openModal({ title, bodyHtml, submitText = "Simpan", onSubmit }) {
  const wrap = document.createElement("div");
  wrap.className = "hd-modal-backdrop";
  wrap.innerHTML = `
    <form class="hd-modal" novalidate>
      <h3>${title}</h3>
      <div class="hd-modal-body">${bodyHtml}</div>
      <div class="hd-modal-actions">
        <button type="button" class="hd-btn hd-btn-outline" data-close>Batal</button>
        <button type="submit" class="hd-btn hd-btn-primary">${submitText}</button>
      </div>
    </form>`;
  const close = () => wrap.remove();
  wrap.addEventListener("click", (e) => { if (e.target === wrap || e.target.closest("[data-close]")) close(); });
  wrap.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (onSubmit(e.target) !== false) close();
  });
  document.body.appendChild(wrap);
  wrap.querySelector("input, select")?.focus();
  return close;
}

/* Render tombol halaman: 1 2 … 8 */
function renderPagination(container, { page, totalPages, onChange }) {
  if (totalPages <= 1) { container.innerHTML = ""; return; }
  const nums = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== "…") nums.push("…");
  }
  container.innerHTML = `
    <button class="hd-page-btn hd-arrow" data-p="${page - 1}" ${page === 1 ? "disabled" : ""}><i data-lucide="chevron-left"></i></button>
    ${nums.map((n) => n === "…"
      ? `<button class="hd-page-btn" disabled>…</button>`
      : `<button class="hd-page-btn ${n === page ? "hd-active" : ""}" data-p="${n}">${n}</button>`).join("")}
    <button class="hd-page-btn hd-arrow" data-p="${page + 1}" ${page === totalPages ? "disabled" : ""}><i data-lucide="chevron-right"></i></button>`;
  container.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => onChange(Number(b.dataset.p))));
  refreshIcons();
}

/* Unduh array objek sebagai file CSV (bisa dibuka di Excel) */
function exportCSV(namaFile, rows) {
  if (!rows.length) return toast("Tidak ada data untuk diekspor", "error");
  const head = Object.keys(rows[0]);
  const csv = [head.join(";"), ...rows.map((r) => head.map((h) => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(";"))].join("\n");
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = namaFile;
  a.click();
  URL.revokeObjectURL(a.href);
}

function refreshIcons() {
  if (window.lucide) lucide.createIcons();
}
