/**
 * LOCKET GOLD VIP - AI FILTER INTERCEPTOR (Client Script)
 * Chạy trên Shadowrocket / Loon / Surge
 */

// ==================== CẤU HÌNH (SỬA 3 DÒNG NÀY) ====================
var WORKER_URL = "https://api-locket.fabicomcam1710.workers.dev"; // Link Worker Cloudflare của bạn (không có dấu / ở cuối)
var WORKER_SECRET = "Nghia1710";                    // Phải GIỐNG HỆT biến WORKER_SECRET đã cài trên Cloudflare
var FILTER_ID = "off";                               // Đổi tên filter muốn dùng (hoặc để "off" để tắt)
// ===================================================================

// Danh sách FILTER_ID hợp lệ để thay vào dòng trên:
// grab_rider, shopee_food, gta_v, anime_art, minecraft, vintage_film,
// cyberpunk, watercolor, squid_game, barbie, naruto, spider_man,
// oil_painting, pop_art, studio_ghibli, pixel_art, lego, clay, comic_book, neon

(function() {
  if (typeof $request === "undefined" || !$request.body) {
    return $done({});
  }

  var headers = $request.headers || {};
  var contentType = (headers["Content-Type"] || headers["content-type"] || "").toLowerCase();

  // Bỏ qua gói JSON (caption, like, comment)
  if (contentType.includes("application/json")) {
    return $done({});
  }

  var filter = FILTER_ID;
  try {
    var stored = $persistentStore.read("ai_filter");
    if (stored) filter = stored;
  } catch(e) {}

  if (!filter || filter === "off" || !WORKER_URL) {
    return $done({});
  }

  var serverUrl = WORKER_URL + "/filter?filter_id=" + encodeURIComponent(filter);

  $httpClient.post({
    url: serverUrl,
    body: $request.body,
    headers: {
      "Content-Type": contentType || "image/jpeg",
      "X-Worker-Secret": WORKER_SECRET
    },
    timeout: 45
  }, function(error, response, data) {
    if (!error && response && response.status === 200 && data) {
      $done({ body: data });
    } else {
      $done({});
    }
  });
})();
