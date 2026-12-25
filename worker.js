// Cloudflare Worker: menyimpan konten kejutan di sisi server.
// Ganti isi recipient, message, dan letter sesuai keinginanmu.
const UNLOCK_AT = Date.parse("2027-05-17T00:00:00+07:00");

const SURPRISE = {
  recipient: "you!",
  message: "Selamat ulang tahun! Semoga hari ini dipenuhi hal-hal baik, tawa, dan orang-orang yang menyayangimu. 💗",
  letter: "Hai!\\n\\nDi hari spesialmu ini, aku cuma mau berharap semoga semua hal baik datang menghampirimu. Semoga apa pun yang sedang kamu usahakan bisa berjalan dengan lancar, dan semoga kamu selalu punya alasan untuk tersenyum.\\n\\nTerima kasih sudah menjadi seseorang yang menyenangkan. Jangan lupa bahagia, ya. Have the loveliest birthday! ♡"
};

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "*";
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "Access-Control-Allow-Origin": origin,
      "Vary": "Origin",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "GET") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
    }
    const now = Date.now();
    const unlocked = now >= UNLOCK_AT;
    const payload = unlocked
      ? { unlocked: true, serverNow: now, content: SURPRISE }
      : { unlocked: false, serverNow: now, unlockAt: UNLOCK_AT };
    return new Response(JSON.stringify(payload), { headers });
  }
};