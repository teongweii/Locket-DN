/**
 * LOCKET GOLD VIP - Cloudflare Worker (Hybrid: Direct Gemini AI + Instant Frames/Photobooth)
 *
 * Env vars đã cài trên Cloudflare (giữ nguyên):
 *  - GEMINI_API_KEY   : Key Google AI Studio (Bắt buộc cho AI Filter)
 *  - IMG_SIGNING_KEY  : Chuỗi ký tự bí mật ký link ảnh /img/... (Bắt buộc)
 *  - WORKER_SECRET    : Mật khẩu cho route /filter và /edit (Tùy chọn)
 *
 * KV Binding:
 *  - CAPTURE          : KV Namespace lưu ảnh AI tạm thời
 */

const FILTER_PROMPTS = {
  grab_rider: "Transform this person into a Grab delivery rider wearing a bright green Grab jacket and green Grab helmet, riding a motorbike. Keep the face recognizable.",
  shopee_food: "Transform this person into a ShopeeFood delivery rider wearing an orange ShopeeFood uniform with orange cap and carrying a delivery bag. Keep the face recognizable.",
  gta_v: "Transform this photo into GTA V loading screen art style with bold outlines, saturated colors, and dramatic lighting. Keep the composition similar.",
  anime_art: "Transform this photo into high-quality Japanese anime art style like Studio Ghibli, with smooth cel-shading and vivid colors. Keep the face recognizable.",
  minecraft: "Transform this photo into Minecraft pixel art block style, as if the person and scene were built from Minecraft blocks.",
  vintage_film: "Apply a vintage 1970s analog film camera effect with warm tones, film grain, light leaks, and slight vignette. Make it look like a real old photograph.",
  cyberpunk: "Transform this photo into cyberpunk 2077 style with neon lights, rain-slicked streets, holographic elements, and a futuristic dark atmosphere.",
  watercolor: "Transform this photo into a beautiful watercolor painting with soft edges, visible brush strokes, and gentle color bleeding.",
  squid_game: "Transform this person into a Squid Game player wearing the teal-green tracksuit with number 456, in a dramatic Squid Game scene.",
  barbie: "Transform this photo into Barbie movie style with everything in bright pink aesthetic, glossy plastic-like finish, and dreamy pink lighting.",
  naruto: "Transform this person into a Naruto ninja character with a Konoha headband, ninja outfit, and anime action pose. Keep the face recognizable.",
  spider_man: "Transform this person into Spider-Man wearing the classic red and blue Spider-Man suit, in a dynamic web-slinging pose on a city rooftop.",
  oil_painting: "Transform this photo into a classical oil painting in the style of the Old Masters, with rich textures, dramatic chiaroscuro lighting, and visible brush strokes.",
  pop_art: "Transform this photo into Andy Warhol style pop art with bold colors, halftone dots, and high contrast comic-book-like appearance.",
  studio_ghibli: "Transform this photo into a scene from a Studio Ghibli animated film with lush colors, dreamy atmosphere, and hand-painted background quality.",
  pixel_art: "Transform this photo into detailed 16-bit pixel art style like a classic SNES RPG game, with visible square pixels and limited color palette.",
  lego: "Transform this photo so everything looks built from LEGO bricks, including the person, background, and objects. Maintain recognizable features.",
  clay: "Transform this photo into a claymation / stop-motion clay figure style, with visible clay texture and fingerprint marks on smooth surfaces.",
  comic_book: "Transform this photo into a detailed comic book panel with ink outlines, Ben-Day dots, dramatic shadows, and speech bubble elements.",
  neon: "Transform this photo with intense neon glow effects, as if everything is outlined in bright neon tubes against a dark background."
};

// Mở rộng prompt tiếng Anh chi tiết cho các filter từ khóa ngắn trong file JSON
const EXTRA_SHORT_PROMPTS = {
  locket: "Add a magical glowing purple aura and sparkling stardust around the person while keeping their face, pose, and background identical.",
  looks_maxxing: "Enhance the person's facial features with crisp studio lighting, sharp jawline definition, clear skin, and confident model-like expression while keeping them recognizable.",
  influencer: "Apply a trendy aesthetic influencer photo look with soft ring-light glow, warm skin tones, and clean modern camera depth of field.",
  toothless: "Transform the person's smile into a cute, funny toothless grin while keeping their face, pose, and background completely unchanged.",
  okay_wig: "Put a bright vibrant orange bob wig on the person's head while keeping their face, expression, pose, and background identical.",
  bye_brows: "Remove the person's eyebrows smoothly so they have no eyebrows, keeping the rest of their face, pose, and background natural and unchanged.",
  braces: "Give the person realistic metallic dental braces on their teeth when smiling, keeping their face, pose, and background identical.",
  tatted: "Add realistic aesthetic tattoos on the person's visible arms, neck, and hands while keeping their face, pose, and background unchanged.",
  beard: "Give the person a full, well-groomed realistic beard and mustache while keeping their face, pose, and background unchanged.",
  buns: "Style the person's hair into two cute space buns on top of their head while keeping their face, pose, and background identical.",
  mohawk: "Transform the person's hairstyle into a bold punk mohawk while keeping their face, expression, and background unchanged.",
  bob_cut: "Give the person a sleek, chin-length classic bob haircut while keeping their face, pose, and background unchanged.",
  bowling_ball: "Make the top of the person's head completely bald and shiny like a smooth bowling ball while keeping their face and background identical.",
  blonde_bleached: "Dye the person's hair bright platinum blonde while keeping their hairstyle, face, pose, and background identical.",
  princess: "Dress the person in an ornate royal fairy-tale princess gown with a sparkling tiara while keeping their face and pose recognizable.",
  cash_money: "Surround the person with floating dollar bills raining down in the air while keeping their pose, face, and background unchanged.",
  slimed: "Cover the person in bright neon green Nickelodeon-style gooey slime dripping from their head and shoulders while keeping their pose recognizable.",
  happy_birthday: "Add a festive colorful birthday party hat on the person's head with confetti floating in the air while keeping their face and background identical.",
  flower_crown: "Place a delicate crown of fresh pastel flowers and leaves on the person's head while keeping their face, pose, and background unchanged.",
  cutesy: "Apply a soft dreamy kawaii pastel aesthetic with rosy cheeks, subtle sparkles, and gentle warm lighting while keeping the face recognizable.",
  sticker_face: "Place cute colorful cartoon stickers (stars, hearts, smiley faces) playfully on the person's cheeks and nose while keeping their face and background identical.",
  love_bug: "Surround the person with floating red and pink glowing hearts and romantic soft pink lighting while keeping their face and pose unchanged.",
  cowboy_cowgirl: "Put a classic brown leather cowboy hat and western bandana on the person while keeping their face, pose, and background identical.",
  giraffe: "Dress the person in a cozy cute giraffe-patterned onesie hood with little giraffe ears and horns while keeping their face recognizable.",
  wedding: "Dress the person in elegant formal white wedding attire (bridal gown or tuxedo) with soft romantic lighting while keeping their face recognizable.",
  clown: "Apply colorful circus clown face makeup with a red clown nose and curly rainbow wig while keeping the person's facial features recognizable.",
  sweet_hearts: "Add cute floating candy hearts and soft pastel pink glow around the person while keeping their face, pose, and background identical.",
  bearded: "Give the person a thick festive white Santa-style beard while keeping their face, pose, and background unchanged.",
  frosty: "Apply a wintry frost effect with icy blue tones, snowflakes in the air, and subtle frost on hair and clothes while keeping the face recognizable.",
  elf_cutout: "Dress the person as a festive Christmas elf with a green and red elf hat and pointed elf ears while keeping their face recognizable.",
  santa_cutout: "Dress the person in a classic red and white Santa Claus hat and coat while keeping their face, pose, and background recognizable.",
  easter_bunney_cutout: "Put cute fluffy white bunny ears on the person's head with pastel spring lighting while keeping their face and background identical.",
  leprechaun: "Dress the person in a green Irish leprechaun hat and outfit with shamrocks while keeping their face recognizable.",
  easter_chick_cutout: "Add cute yellow baby chicks perched near the person with bright spring pastel lighting while keeping their face and background identical.",
  lucky_face: "Surround the person with glowing four-leaf clovers and golden lucky sparkles while keeping their face, pose, and background identical."
};

const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models/";
const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash-image";
const MODEL_ROTATION = ["gemini-2.5-flash-image", "gemini-2.0-flash-exp-image-generation", "gemini-2.0-flash-exp"];
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const PAID_ROUTES = { "/edit": 1, "/filter": 1, "/models": 1 };
const AI_FILTERS_URL = "https://raw.githubusercontent.com/Two1710/Locket-DN/refs/heads/main/ai_filters.json";

function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  var out = 0;
  for (var i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    const corsHeaders = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Filter-Id, X-Worker-Secret"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (PAID_ROUTES[path]) {
      var provided = request.headers.get("X-Worker-Secret") || "";
      if (!env.WORKER_SECRET || !timingSafeEqual(provided, env.WORKER_SECRET)) {
        return json({ error: "unauthorized" }, corsHeaders, 401);
      }
    }

    try {
      if (path === "/health") {
        return json({
          status: "ok",
          mode: "hybrid_ai_and_frames",
          has_gemini_key: !!env.GEMINI_API_KEY,
          has_signing_key: !!env.IMG_SIGNING_KEY,
          has_kv: !!env.CAPTURE,
          filters: Object.keys(FILTER_PROMPTS).length
        }, corsHeaders);
      }

      if (path === "/filters") {
        return json({ filters: Object.keys(FILTER_PROMPTS) }, corsHeaders);
      }

      if (path === "/getFilters") {
        var gfAuth = request.headers.get("Authorization") || request.headers.get("authorization") || "";
        if (!/^Bearer\s+[A-Za-z0-9._-]{20,}/.test(gfAuth)) {
          return json({ error: "unauthorized" }, corsHeaders, 401);
        }
        return await handleGetFilters(env, corsHeaders);
      }

      if (path === "/models") {
        if (!env.GEMINI_API_KEY) return json({ error: "no gemini key" }, corsHeaders, 500);
        var mr = await fetch("https://generativelanguage.googleapis.com/v1beta/models?key=" + encodeURIComponent(env.GEMINI_API_KEY));
        var mt = await mr.text();
        return new Response(mt, { status: mr.status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      if (path === "/filter" && request.method === "POST") {
        return await handleFilter(request, env, url, corsHeaders);
      }

      if (path === "/edit" && request.method === "POST") {
        return await handleEdit(request, env, url, corsHeaders);
      }

      if (path === "/generateFilteredImage") {
        var gAuth = request.headers.get("Authorization") || request.headers.get("authorization") || "";
        if (!/^Bearer\s+[A-Za-z0-9._-]{20,}/.test(gAuth)) {
          return json({ error: "unauthorized" }, corsHeaders, 401);
        }
        var qImg = url.searchParams.get("image_url") || url.searchParams.get("imageUrl");
        if (qImg) {
          return await handleGenerateFilteredImageGet(request, env, url, corsHeaders, ctx);
        }
        if (request.method === "POST") {
          return await handleGenerateFilteredImage(request, env, url, corsHeaders, ctx);
        }
      }

      if (path.indexOf("/img/") === 0) {
        return await serveImage(request, env, path, corsHeaders);
      }

      return json({ error: "not found" }, corsHeaders, 404);
    } catch (err) {
      return json({ error: "image processing failed" }, corsHeaders, 500);
    }
  }
};

var IMG_HOST_FIELDS = ["imageUrl", "image_url", "inputUrl", "input_url", "url", "downloadUrl", "download_url"];
var PROMPT_FIELDS = ["prompt", "text_prompt", "instruction"];
var FILTER_ID_FIELDS = ["filterId", "filter_id", "filter", "stickerId", "sticker_id", "sticker", "effectId", "effect_id", "styleId", "style_id", "type"];

function pickField(body, fields) {
  var containers = [body, body && body.data];
  for (var c = 0; c < containers.length; c++) {
    var obj = containers[c];
    if (!obj || typeof obj !== "object") continue;
    for (var i = 0; i < fields.length; i++) {
      var v = obj[fields[i]];
      if (typeof v === "string" && v.trim()) return v.trim();
    }
  }
  return "";
}

function isLocketBucket(b) {
  return typeof b === "string" && /^locket[-_]/i.test(b);
}

function isAllowedImageUrl(u) {
  try {
    var h = new URL(u);
    if (h.protocol !== "https:") return false;
    var host = h.hostname;
    var path = h.pathname || "";
    if (host === "firebasestorage.googleapis.com") {
      var m = path.match(/^\/v0\/b\/([^\/]+)\/o\//);
      return !!m && isLocketBucket(decodeURIComponent(m[1]));
    }
    if (host === "storage.googleapis.com") {
      var seg = path.match(/^\/([^\/]+)\//);
      return !!seg && isLocketBucket(decodeURIComponent(seg[1]));
    }
    if (host.endsWith(".storage.googleapis.com")) {
      return isLocketBucket(host.replace(".storage.googleapis.com", ""));
    }
    if (host === "locketcamera.com" || host.endsWith(".locketcamera.com")) return true;
  } catch (e) {}
  return false;
}

// Nhận diện xem filter có phải là Khung viền / Photobooth overlay hay không
function isFrameOrPhotobooth(filterId, prompt) {
  var s = (String(filterId || "") + " " + String(prompt || "")).toLowerCase();
  return /(^|\b|_)(pb_|frame_|photobooth|photoboot|4cut|2x2|khung_|sticker_b_nh|cmt_locket|sinh_nh_t)/.test(s);
}

async function logGenerate(env, obj) {
  if (!env.CAPTURE) return;
  try {
    obj.at = Date.now();
    await env.CAPTURE.put("last_generate", JSON.stringify(obj), { expirationTtl: 3600 });
  } catch (e) {}
}

var DEFAULT_PROMPT = "Enhance this photo with a subtle cinematic look. Keep faces, pose and background unchanged.";

async function generateImageB64(env, imageUrl, prompt, modelOverride) {
  var apiKey = env.GEMINI_API_KEY;
  if (!apiKey) return { ok: false, error: "not_configured" };
  if (!isAllowedImageUrl(imageUrl)) return { ok: false, error: "unsafe_image_host" };
  if (!prompt) prompt = DEFAULT_PROMPT;

  var imgResp;
  try {
    imgResp = await fetch(imageUrl, { redirect: "manual" });
  } catch (e) {
    return { ok: false, error: "image_download_failed" };
  }
  if (!imgResp.ok) return { ok: false, error: "image_download_failed" };

  var inBuf = await imgResp.arrayBuffer();
  if (inBuf.byteLength > MAX_IMAGE_BYTES) return { ok: false, error: "request_too_large" };

  var inMime = (imgResp.headers.get("content-type") || "image/jpeg").split(";")[0].trim();
  if (!inMime.startsWith("image/")) inMime = "image/jpeg";
  var inB64 = arrayBufferToBase64(inBuf);

  var modelName = modelOverride || env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;
  var res = await callGeminiImageEdit(apiKey, inB64, inMime, prompt + " Output the edited image only.", modelName);

  if (res.error || !res.imageBase64) {
    await logGenerate(env, { stage: "gemini_direct_err", model: modelName, err: res.error });
    return { ok: false, error: "provider_rejected_request" };
  }

  return { ok: true, b64: res.imageBase64 };
}

async function generateToId(env, id, imageUrl, prompt) {
  var primary = env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;
  var models = [primary];
  for (var m = 0; m < MODEL_ROTATION.length; m++) {
    if (models.indexOf(MODEL_ROTATION[m]) === -1) models.push(MODEL_ROTATION[m]);
  }

  var lastErr = "fail";
  for (var i = 0; i < models.length && i < 2; i++) {
    try {
      var r = await generateImageB64(env, imageUrl, prompt, models[i]);
      if (r.ok && r.b64) {
        await env.CAPTURE.put("img:" + id, r.b64, { expirationTtl: 900 });
        return;
      }
      lastErr = r.error || "fail";
      if (lastErr === "unsafe_image_host" || lastErr === "image_download_failed" || lastErr === "not_configured" || lastErr === "request_too_large") {
        break;
      }
    } catch (e) {
      lastErr = "exception";
    }
  }
  try {
    await env.CAPTURE.put("img:" + id, "ERR:" + lastErr, { expirationTtl: 300 });
  } catch (e2) {}
}

async function handleGetFilters(env, corsHeaders) {
  var filters = [];
  try {
    var r = await fetch(AI_FILTERS_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (r.ok) {
      var arr = await r.json();
      if (Array.isArray(arr)) filters = arr;
    }
  } catch (e) {}
  var data = { filters: filters, friend_filters: [] };
  return new Response(JSON.stringify({ result: { data: data, status: 200 }, data: data, status: 200 }), {
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, corsHeaders)
  });
}

function nativeFilterResponse(outputUrl, corsHeaders, wantsStream) {
  if (wantsStream) {
    var sse = "data: " + JSON.stringify({ result: { outputUrl: outputUrl } }) + "\n\n";
    return new Response(sse, {
      headers: Object.assign({ "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store" }, corsHeaders)
    });
  }
  var al = {
    outputUrl: outputUrl, output_url: outputUrl, url: outputUrl,
    imageUrl: outputUrl, image_url: outputUrl, status: 200
  };
  var result = Object.assign({ quota_blocked: false, short_id: "LKG" }, al, { data: Object.assign({}, al) });
  return new Response(JSON.stringify({ result: result }), {
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, corsHeaders)
  });
}

function wantsStreamFrom(request) {
  return /text\/event-stream/i.test(request.headers.get("Accept") || "");
}

async function handleEdit(request, env, url, corsHeaders) {
  var body;
  try { body = await request.json(); } catch (e) { return json({ error: "invalid_json" }, corsHeaders, 400); }
  var imageUrl = pickField(body, IMG_HOST_FIELDS);
  var prompt = pickField(body, PROMPT_FIELDS);
  if (!imageUrl) return json({ error: "image_missing" }, corsHeaders, 400);
  var r = await generateImageB64(env, imageUrl, prompt);
  if (!r.ok) return json({ error: r.error }, corsHeaders, 502);
  if (!env.CAPTURE) return json({ error: "storage_unavailable" }, corsHeaders, 500);
  var id = crypto.randomUUID().replace(/-/g, "");
  await env.CAPTURE.put("img:" + id, r.b64, { expirationTtl: 900 });
  var token = await signImgId(env, id);
  if (!token) return json({ error: "signing_unavailable" }, corsHeaders, 500);
  return nativeFilterResponse(url.origin + "/img/" + id + token + ".jpg", corsHeaders, wantsStreamFrom(request));
}

async function handleGenerateFilteredImage(request, env, url, corsHeaders, ctx) {
  var body = null;
  try { body = JSON.parse(await request.text()); } catch (e) {}
  if (!body || typeof body !== "object") {
    return json({ error: "unparsed_format" }, corsHeaders, 502);
  }
  var imageUrl = pickField(body, IMG_HOST_FIELDS);
  var filterId = pickField(body, FILTER_ID_FIELDS);
  var prompt = pickField(body, PROMPT_FIELDS);
  return runFilter(env, url, corsHeaders, ctx, imageUrl, filterId, prompt, wantsStreamFrom(request));
}

async function handleGenerateFilteredImageGet(request, env, url, corsHeaders, ctx) {
  var q = url.searchParams;
  var imageUrl = q.get("image_url") || q.get("imageUrl") || "";
  var filterId = q.get("filter_id") || q.get("filterId") || "";
  var prompt = q.get("prompt") || "";
  return runFilter(env, url, corsHeaders, ctx, imageUrl, filterId, prompt, wantsStreamFrom(request));
}

async function runFilter(env, url, corsHeaders, ctx, imageUrl, filterId, prompt, wantsStream) {
  if (!imageUrl) return json({ error: "image_missing" }, corsHeaders, 502);

  // 1. Nhánh Khung viền & Photobooth: trả ngay ảnh gốc để app tự áp khung viền PNG (không báo lỗi)
  if (isFrameOrPhotobooth(filterId, prompt)) {
    return nativeFilterResponse(imageUrl, corsHeaders, wantsStream);
  }

  // 2. Nhánh AI Filter: ánh xạ từ khóa ngắn thành prompt đầy đủ nếu cần
  if (prompt && EXTRA_SHORT_PROMPTS[prompt]) {
    prompt = EXTRA_SHORT_PROMPTS[prompt];
  } else if (!prompt && filterId) {
    prompt = FILTER_PROMPTS[filterId] || EXTRA_SHORT_PROMPTS[filterId] || "";
  }

  if (!env.CAPTURE) return json({ error: "storage_unavailable" }, corsHeaders, 502);

  var id = crypto.randomUUID().replace(/-/g, "");
  var token = await signImgId(env, id);
  if (!token) return json({ error: "signing_unavailable" }, corsHeaders, 500);
  var outUrl = url.origin + "/img/" + id + token + ".jpg";

  if (ctx && ctx.waitUntil) ctx.waitUntil(generateToId(env, id, imageUrl, prompt));
  else await generateToId(env, id, imageUrl, prompt);

  return nativeFilterResponse(outUrl, corsHeaders, wantsStream);
}

var IMG_POLL_MAX_MS = 60000;
var IMG_POLL_INTERVAL_MS = 800;

async function signImgId(env, id) {
  var secret = env.IMG_SIGNING_KEY;
  if (!secret) return null;
  var key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  var sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("img:" + id));
  var b = new Uint8Array(sig), hex = "";
  for (var i = 0; i < b.length; i++) hex += b[i].toString(16).padStart(2, "0");
  return hex.slice(0, 24);
}

function timingSafeHex(a, b) {
  if (a.length !== b.length) return false;
  var out = 0;
  for (var i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

async function logImg(env, obj) {
  if (!env.CAPTURE) return;
  try {
    obj.at = Date.now();
    await env.CAPTURE.put("last_img", JSON.stringify(obj), { expirationTtl: 3600 });
  } catch (e) {}
}

async function serveImage(request, env, path, corsHeaders) {
  if (!env.CAPTURE) return new Response("storage unavailable", { status: 500 });
  var raw = path.replace("/img/", "").replace(/\.jpg$/, "");
  var ua = request.headers.get("user-agent") || "";
  var m = raw.match(/^([0-9a-f]{32})([0-9a-f]{24})$/);
  if (!m) {
    await logImg(env, { stage: "bad_path", raw: raw.slice(0, 80), ua: ua.slice(0, 60) });
    return new Response("not found", { status: 404, headers: { ...corsHeaders } });
  }
  var id = m[1], token = m[2];
  var expected = await signImgId(env, id);
  if (!expected || !timingSafeHex(token, expected)) {
    await logImg(env, { stage: "bad_token", id: id, ua: ua.slice(0, 60) });
    return new Response("not found", { status: 404, headers: { ...corsHeaders } });
  }

  var deadline = Date.now() + IMG_POLL_MAX_MS;
  while (true) {
    var v = await env.CAPTURE.get("img:" + id);
    if (v) {
      if (v.indexOf("ERR:") === 0) {
        await logImg(env, { stage: "served_err", id: id, err: v.slice(0, 40), ua: ua.slice(0, 60) });
        return new Response("generation failed", { status: 502, headers: { ...corsHeaders } });
      }
      var bytes = base64ToArrayBuffer(v);
      var ct = "image/jpeg";
      if (v.indexOf("iVBOR") === 0) ct = "image/png";
      else if (v.indexOf("R0lGOD") === 0) ct = "image/gif";
      else if (v.indexOf("UklGR") === 0) ct = "image/webp";
      await logImg(env, { stage: "served_ok", id: id, bytes: bytes.byteLength, ct: ct, ua: ua.slice(0, 60) });
      return new Response(bytes, {
        status: 200,
        headers: { "Content-Type": ct, "Cache-Control": "public, max-age=600", "Access-Control-Allow-Origin": "*" }
      });
    }
    if (Date.now() > deadline) {
      await logImg(env, { stage: "timeout", id: id, ua: ua.slice(0, 60) });
      return new Response("timeout", { status: 504, headers: { ...corsHeaders } });
    }
    await new Promise(function (res) { setTimeout(res, IMG_POLL_INTERVAL_MS); });
  }
}

async function handleFilter(request, env, url, corsHeaders) {
  var apiKey = env.GEMINI_API_KEY;
  if (!apiKey) return json({ error: "API key not configured" }, corsHeaders, 500);

  var filterId = url.searchParams.get("filter_id") || url.searchParams.get("filter") || "vintage_film";
  var prompt = FILTER_PROMPTS[filterId] || EXTRA_SHORT_PROMPTS[filterId] || FILTER_PROMPTS.vintage_film;

  var contentType = request.headers.get("content-type") || "";
  var imageBase64 = "";
  var imageMime = "image/jpeg";

  if (contentType.includes("application/json")) {
    var body = await request.json();
    imageBase64 = body.image || body.photo || body.imageData || "";
    imageMime = body.mime || "image/jpeg";
  } else {
    var imgBuf = await request.arrayBuffer();
    if (imgBuf.byteLength > MAX_IMAGE_BYTES) return new Response("image too large", { status: 400, headers: corsHeaders });
    imageBase64 = arrayBufferToBase64(imgBuf);
    imageMime = contentType || "image/jpeg";
  }

  if (!imageBase64) return new Response("no image provided", { status: 400, headers: corsHeaders });

  var result = await callGeminiImageEdit(apiKey, imageBase64, imageMime, prompt, env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL);
  if (result.error) return new Response("image processing failed", { status: 500, headers: corsHeaders });

  var outBytes = base64ToArrayBuffer(result.imageBase64);
  var outHeaders = Object.assign({}, corsHeaders, { "Content-Type": "image/jpeg" });
  return new Response(outBytes, { status: 200, headers: outHeaders });
}

async function callGeminiImageEdit(apiKey, imageBase64, imageMime, prompt, modelName) {
  var endpoint = GEMINI_API_BASE + (modelName || DEFAULT_GEMINI_MODEL) + ":generateContent";
  var resp = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: prompt },
          { inlineData: { mimeType: imageMime, data: imageBase64 } }
        ]
      }],
      generationConfig: {
        responseModalities: ["IMAGE", "TEXT"],
        temperature: 1.0
      }
    })
  });

  if (!resp.ok) {
    var errText = "";
    try { errText = await resp.text(); } catch (e) {}
    return { error: "upstream error " + resp.status + ": " + errText.slice(0, 300) };
  }

  var data = await resp.json();

  if (data.candidates && data.candidates[0] && data.candidates[0].content) {
    var parts = data.candidates[0].content.parts || [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].inlineData && parts[i].inlineData.data) {
        return { imageBase64: parts[i].inlineData.data };
      }
    }
  }

  return { error: "no image generated" };
}

function json(data, corsHeaders, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" }
  });
}

function arrayBufferToBase64(buffer) {
  var bytes = new Uint8Array(buffer);
  var binary = "";
  for (var i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToArrayBuffer(base64) {
  var binary = atob(base64);
  var bytes = new Uint8Array(binary.length);
  for (var i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}
