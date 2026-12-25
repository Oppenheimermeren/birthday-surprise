// Ganti URL ini setelah Cloudflare Worker berhasil dipasang.
const API_URL = "PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE";

const $ = (id) => document.getElementById(id);
const locked = $("locked");
const unlocked = $("unlocked");

function showLocked() {
  locked.classList.remove("hidden");
  unlocked.classList.add("hidden");
}
function showUnlocked(data) {
  locked.classList.add("hidden");
  unlocked.classList.remove("hidden");
  $("recipient").textContent = data.recipient || "you!";
  $("message").textContent = data.message || "Semoga hari ini penuh hal baik dan senyum.";
  $("letter").textContent = data.letter || "Semoga semua hal baik menemukan jalannya kepadamu. Terus jadi dirimu yang menyenangkan, ya. ♡";
}
function updateCountdown(serverNow, unlockAt) {
  const diff = Math.max(0, unlockAt - serverNow);
  const total = Math.floor(diff / 1000);
  $("days").textContent = String(Math.floor(total / 86400)).padStart(3,"0");
  $("hours").textContent = String(Math.floor((total % 86400) / 3600)).padStart(2,"0");
  $("minutes").textContent = String(Math.floor((total % 3600) / 60)).padStart(2,"0");
  $("seconds").textContent = String(total % 60).padStart(2,"0");
}
async function checkGate() {
  if (!API_URL.startsWith("https://")) {
    $("status").textContent = "Website siap. Hubungkan alamat Cloudflare Worker untuk mengaktifkan kunci waktu.";
    return;
  }
  try {
    const response = await fetch(API_URL, {cache:"no-store"});
    if (!response.ok) throw new Error("Worker response error");
    const data = await response.json();
    if (data.unlocked) {
      showUnlocked(data.content || {});
      return;
    }
    showLocked();
    updateCountdown(data.serverNow, data.unlockAt);
    $("status").textContent = "Kejutan ini akan terbuka otomatis pada waktunya. ♡";
    setTimeout(checkGate, 1000);
  } catch (err) {
    showLocked();
    $("status").textContent = "Belum bisa terhubung ke server kejutan. Coba lagi sebentar ya.";
    setTimeout(checkGate, 5000);
  }
}
checkGate();
