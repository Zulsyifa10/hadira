/* Halaman Login 
   Sementara login hanya simulasi (tanpa backend).
   Email harus berakhiran @hadira.id dan sandi minimal 6 karakter. */

let role = "karyawan";

// Alamat tujuan setelah login, diambil dari route Laravel (lihat login.blade.php)
const form = document.getElementById("login-form");
const URL_KARYAWAN = form.dataset.urlKaryawan;
const URL_ADMIN = form.dataset.urlAdmin;

const tabs = document.querySelectorAll(".hd-role-tab");
const switchBtn = document.getElementById("switch-role");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");

// Isi otomatis email terakhir kalau "Ingat saya" dicentang
emailInput.value = store.get("hadira_remember_email", "");

function setRole(r) {
  role = r;
  tabs.forEach((t) => t.classList.toggle("hd-active", t.dataset.role === r));
  switchBtn.querySelector("span").textContent = r === "admin" ? "Masuk sebagai Karyawan" : "Masuk sebagai Admin";
}
tabs.forEach((t) => t.addEventListener("click", () => setRole(t.dataset.role)));
switchBtn.addEventListener("click", () => setRole(role === "admin" ? "karyawan" : "admin"));

// Tampil / sembunyikan kata sandi
document.getElementById("toggle-pass").addEventListener("click", (e) => {
  const show = passInput.type === "password";
  passInput.type = show ? "text" : "password";
  e.currentTarget.innerHTML = `<i data-lucide="${show ? "eye" : "eye-off"}"></i>`;
  refreshIcons();
});

document.getElementById("lupa").addEventListener("click", (e) => {
  e.preventDefault();
  toast("Silakan hubungi HR untuk reset kata sandi.");
});

function setError(input, pesan) {
  const err = document.getElementById(input.id + "-error");
  input.classList.toggle("hd-invalid", !!pesan);
  err.textContent = pesan || "";
  err.classList.toggle("hd-hidden", !pesan);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = emailInput.value.trim().toLowerCase();
  const pass = passInput.value;
  let valid = true;

  if (!/^[^\s@]+@hadira\.id$/.test(email)) { setError(emailInput, "Gunakan email kantor (@hadira.id)."); valid = false; }
  else setError(emailInput, "");
  if (pass.length < 6) { setError(passInput, "Kata sandi minimal 6 karakter."); valid = false; }
  else setError(passInput, "");
  if (!valid) return;

  // TODO (nanti): ganti bagian ini dengan fetch() ke API login backend
  const dariData = KARYAWAN.find((k) => k.email === email);
  const user = {
    ...DEFAULT_USER,
    ...(dariData ? { nama: dariData.nama, jabatan: dariData.jabatan, departemen: dariData.departemen, idKaryawan: dariData.id } : {}),
    email,
    role,
  };
  saveUser(user);

  if (document.getElementById("remember").checked) store.set("hadira_remember_email", email);
  else store.remove("hadira_remember_email");

  window.location.href = role === "admin" ? URL_ADMIN : URL_KARYAWAN;
});

refreshIcons();
