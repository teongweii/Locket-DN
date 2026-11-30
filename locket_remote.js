/**
 * =============================================================================
 *   🚀 LOCKET GOLD VIP - FIREBASE REMOTE CONFIG SCRIPT
 *   Tác giả cấu hình: Trương Phú Trọng (teongweii / phutrong07 / truongphutrong)
 *   Repo: https://github.com/teongweii/Locket-DN
 *   Frames Source: https://raw.githubusercontent.com/teongweii/Locket-DN/refs/heads/main/frames.json
 * =============================================================================
 */

const FRAMES_SOURCE_URL = "https://raw.githubusercontent.com/teongweii/Locket-DN/refs/heads/main/frames.json";
const FRAME_CACHE_KEY = "TEONGWEII_FRAMES_CACHE_V1";
const SELECTED_FRAME_KEY = "TEONGWEII_SELECTED_FRAME_ID";

let obj = {};
try {
  obj = JSON.parse($response.body || "{}");
} catch (e) {
  obj = {};
}

obj.entries = obj.entries || {};

// =============================================================================
// 📢 PHẦN 1: THÔNG BÁO POPUP KHI LÊN GOLD THÀNH CÔNG
// =============================================================================
const popupConfig = {
  "tag": "LOCKET GOLD",
  "tag_gradient": true,
  "tag_style": "gold_gradient",
  "title": "Thông Báo! 🪐",
  "feature_set": [
    {
      "title": "Trương Phú Trọng ✨",
      "body": "Đã kích hoạt thành công Locket Gold VIP (@truongphutrong) 🌺",
      "imageURL": "https://raw.githubusercontent.com/teongweii/Locket-DN/refs/heads/main/assets/banner.jpg"
    }
  ],
  "primary_button_title": "Xong",
  "campaign": "locket_gold_welcome_teongweii",
  "start_at": "2020-01-01T00:00:00",
  "end_at": "3000-12-31T23:59:59",
  "use_local_time_zone": true
};

// =============================================================================
// 🖼️ PHẦN 2: CẤU HÌNH KHUNG TIỆN ÍCH WIDGET TỰ CHỌN (WIDGET FRAME)
// =============================================================================
const widgetFrameConfig = {
  "uid": "custom_frame_teongweii",
  "url": "",
  "name": "",
  "category": "",
  "bg": "#202020",
  "slots": 1,
  "photoCount": 1,
  "mode": "single",
  "placement": "below",
  "use_local_time_zone": true,
  "start_at": "2020-01-01T00:00:00",
  "end_at": "2099-12-31T23:59:59"
};

// =============================================================================
// 🏷️ PHẦN 3: DANH SÁCH THỨ TỰ CÁC NHÃN CAPTION TRÊN CAMERA (DYNAMIC CAPTIONS)
// =============================================================================
const overlayDynamicCaptions = [
  "phutrong_vip",
  "phutrong_locket",
  "phutrong_gold",
  "phutrong_quote",
  "standard",
  "poll",
  "color_palette",
  "review",
  "music",
  "location",
  "weather",
  "time",
  "streak",
  "star_sign",
  "party_time",
  "locket_count",
  "good_morning",
  "goodnight",
  "ootd",
  "miss_you",
  "custom",
  "christmas_2026"
];

// =============================================================================
// 🎨 PHẦN 3B: CHI TIẾT CÁC NHÓM NHÃN DÁN ĐƯỢC TẠO RA (OVERLAY ITEMS)
// =============================================================================
const overlayItems = [
  {
    "section": "🎨 Trương Phú Trọng 🪐",
    "items": [
      {
        "overlay_id": "caption:phutrong_vip",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9A9E",
              "#FECFEF",
              "#F6D365"
            ]
          },
          "icon": {
            "data": "🪐",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Trương Phú Trọng",
          "localized_text": {
            "en": "Trương Phú Trọng",
            "vn": "Trương Phú Trọng"
          },
          "text_color": "#2D132C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:phutrong_locket",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFB6C1",
              "#FF758C",
              "#FF7EB3"
            ]
          },
          "icon": {
            "data": "🌺",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "locket.cam/truongphutrong",
          "localized_text": {
            "en": "locket.cam/truongphutrong",
            "vn": "locket.cam/truongphutrong"
          },
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:phutrong_gold",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFD700",
              "#FFA500"
            ]
          },
          "icon": {
            "data": "🌷",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "LocketGOLD",
          "localized_text": {
            "en": "LocketGOLD",
            "vn": "LocketGOLD"
          },
          "text_color": "#1A1A1A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:phutrong_quote",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FAD0C4",
              "#FFD1FF",
              "#A1C4FD"
            ]
          },
          "icon": {
            "data": "🤭",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "github.com/teongweii/Locket-DN",
          "localized_text": {
            "en": "github.com/teongweii/Locket-DN",
            "vn": "github.com/teongweii/Locket-DN"
          },
          "text_color": "#1E293B",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "✨ Chữa Lành & Deep Chill",
    "items": [
      {
        "overlay_id": "caption:binh_yen_mot_chut",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2B5876",
              "#4E4376",
              "#765285"
            ]
          },
          "icon": {
            "data": "🌌",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bình yên một chút",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:gio_mat_trang_thanh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0F2027",
              "#203A43",
              "#2C5364"
            ]
          },
          "icon": {
            "data": "🍃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Gió mát trăng thanh",
          "text_color": "#E0F7FA",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:thoi_gian_se_tra_loi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#3E5151",
              "#DECBA4"
            ]
          },
          "icon": {
            "data": "⏳",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Thời gian sẽ trả lời",
          "text_color": "#1A1A1AE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:luon_la_chinh_minh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9A9E",
              "#FAD0C4",
              "#FFD1FF"
            ]
          },
          "icon": {
            "data": "🦋",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Luôn là chính mình",
          "text_color": "#4A154BE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nang_am_xa_dan",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F2994A",
              "#F2C94C"
            ]
          },
          "icon": {
            "data": "🌅",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hoàng hôn buông xuống",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chill_het_nac",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1D976C",
              "#93F9B9"
            ]
          },
          "icon": {
            "data": "🎧",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chill hết nấc",
          "text_color": "#063928E6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "💘 Thả Thính & Yêu Đương",
    "items": [
      {
        "overlay_id": "caption:thich_cau_nhieu_lam",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF0844",
              "#FF4B2B",
              "#FFB199"
            ]
          },
          "icon": {
            "data": "💌",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Thích cậu nhiều lắm",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nguoi_yeu_tuong_lai",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#D4145A",
              "#FBB03B"
            ]
          },
          "icon": {
            "data": "👩‍❤️‍👨",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Gửi người yêu tương lai",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:say_nang_mat_roi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF758C",
              "#FF7EB3"
            ]
          },
          "icon": {
            "data": "💓",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Say nắng mất rồi",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xin_in4_di_a",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#833AB4",
              "#FD1D1D",
              "#FCB045"
            ]
          },
          "icon": {
            "data": "🔍",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cho xin in4 đi ạ",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:co_don_tren_sofa",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#4B6CB7",
              "#182848"
            ]
          },
          "icon": {
            "data": "🧸",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cần người sưởi ấm",
          "text_color": "#E0E7FF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tinh_yeu_mau_nang",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FCEABB",
              "#F8B500"
            ]
          },
          "icon": {
            "data": "🌻",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cậu là ngoại lệ",
          "text_color": "#4A2E00E6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "💻 Dev & Dân Công Nghệ",
    "items": [
      {
        "overlay_id": "caption:code_khong_bug",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0D1117",
              "#161B22",
              "#21262D"
            ]
          },
          "icon": {
            "data": "🚀",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Run 1 phát ăn ngay",
          "text_color": "#58A6FF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:fix_bug_xuyen_dem",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1A0B2E",
              "#3B185F",
              "#A12568"
            ]
          },
          "icon": {
            "data": "👾",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Fix 1 bug đẻ 10 bug",
          "text_color": "#FEC260",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:deploy_thu_sau",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#4A0000",
              "#8E0E00",
              "#1F1C18"
            ]
          },
          "icon": {
            "data": "⚠️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Deploy chiều thứ 6",
          "text_color": "#FF6B6B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:server_sập",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#000000",
              "#130F40"
            ]
          },
          "icon": {
            "data": "💀",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "404 Not Found",
          "text_color": "#00FF66",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:git_push_force",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#232526",
              "#414345"
            ]
          },
          "icon": {
            "data": "🔥",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "git push --force",
          "text_color": "#FF9F43",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🍜 Ẩm Thực & Trà Sữa",
    "items": [
      {
        "overlay_id": "caption:tra_sua_full_topping",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#D4A373",
              "#FAEDCD"
            ]
          },
          "icon": {
            "data": "🧋",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Trà sữa full topping",
          "text_color": "#4A2C11E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:giam_can_ngay_mai",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF512F",
              "#F09819"
            ]
          },
          "icon": {
            "data": "🍗",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Giảm cân để ngày mai",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chiec_bung_doi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#EB3349",
              "#F45C43"
            ]
          },
          "icon": {
            "data": "🍜",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chiếc bụng đói cồn cào",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:an_ca_the_gioi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9966",
              "#FF5E62"
            ]
          },
          "icon": {
            "data": "🍣",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ăn sập cả thế giới",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cuu_tinh_doi_bung",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#11998E",
              "#38EF7D"
            ]
          },
          "icon": {
            "data": "🥑",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hôm nay ăn gì?",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎓 Học Đường & Thi Cử",
    "items": [
      {
        "overlay_id": "caption:qua_mon_di_ma",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#36D1DC",
              "#5B86E5"
            ]
          },
          "icon": {
            "data": "🙏",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xin vía qua môn",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:on_thi_cap_toc",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#CB356B",
              "#BD3F32"
            ]
          },
          "icon": {
            "data": "📚",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chữ thầy trả thầy",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hoc_hanh_cang_thang",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2C3E50",
              "#FD746C"
            ]
          },
          "icon": {
            "data": "🧠",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Não đang quá tải",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cup_hoc_di_choi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00B4DB",
              "#0083B0"
            ]
          },
          "icon": {
            "data": "🎒",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hôm nay được nghỉ!",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "💎 Sang Chảnh & Aesthetic",
    "items": [
      {
        "overlay_id": "caption:aesthetic_vibe",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#E0EAFC",
              "#CFDEF3"
            ]
          },
          "icon": {
            "data": "🦢",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Pure & Aesthetic",
          "text_color": "#1E293BE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:golden_hour",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F7971E",
              "#FFD200",
              "#FFF3B0"
            ]
          },
          "icon": {
            "data": "✨",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Golden Hour",
          "text_color": "#422006E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:minimalist_mood",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#232526",
              "#000000"
            ]
          },
          "icon": {
            "data": "🖤",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Less is More",
          "text_color": "#F8FAFC",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:main_character",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#614385",
              "#516395"
            ]
          },
          "icon": {
            "data": "👑",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Main Character Energy",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "✈️ Du Lịch & Khám Phá",
    "items": [
      {
        "overlay_id": "caption:di_tron_the_gioi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00C9FF",
              "#92FE9D"
            ]
          },
          "icon": {
            "data": "🏝️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đi trốn thế giới",
          "text_color": "#043927E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:vitamin_sea",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0052D4",
              "#4364F7",
              "#6FB1FC"
            ]
          },
          "icon": {
            "data": "🌊",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Nạp Vitamin Sea",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:san_may_da_lat",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#A1C4FD",
              "#C2E9FB",
              "#E0C3FC"
            ]
          },
          "icon": {
            "data": "☁️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đi săn mây thôi",
          "text_color": "#1E293BE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:check_in_toa_do",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF416C",
              "#FF4B2B"
            ]
          },
          "icon": {
            "data": "📍",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Check-in tọa độ mới",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xach_balo_len",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#11998E",
              "#38EF7D"
            ]
          },
          "icon": {
            "data": "🏕️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xách balo lên và đi",
          "text_color": "#053B24E6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🐾 Boss & Thú Cưng",
    "items": [
      {
        "overlay_id": "caption:hoang_thuong_gia_lam",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F6D365",
              "#FDA085"
            ]
          },
          "icon": {
            "data": "🐱",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hoàng thượng giá lâm",
          "text_color": "#4A1D05E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:con_sen_cham_chi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFECD2",
              "#FCB69F"
            ]
          },
          "icon": {
            "data": "🐶",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Kiếp làm con sen",
          "text_color": "#4E2A1EE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cuc_cung_cua_tui",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9A9E",
              "#FECFEF"
            ]
          },
          "icon": {
            "data": "🐾",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cục cưng siêu quậy",
          "text_color": "#591C32E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ngao_ngo_level_max",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#84FAB0",
              "#8FD3F4"
            ]
          },
          "icon": {
            "data": "🦴",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ngáo ngơ vô đối",
          "text_color": "#0F3D3EE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "💪 Gym & Thể Thao",
    "items": [
      {
        "overlay_id": "caption:do_mo_hoi_soi_nuoc_mat",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#141E30",
              "#243B55",
              "#E53935"
            ]
          },
          "icon": {
            "data": "🔥",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đốt mỡ ngày hôm nay",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:gym_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#232526",
              "#414345"
            ]
          },
          "icon": {
            "data": "🏋️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "No Pain No Gain",
          "text_color": "#FFD700",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chay_bo_chill",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00B09B",
              "#96C93D"
            ]
          },
          "icon": {
            "data": "🏃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chạy bộ nâng cao sức khỏe",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:san_banh_thang_hoa",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1D976C",
              "#2C3E50"
            ]
          },
          "icon": {
            "data": "⚽",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ra sân cháy hết mình",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌦️ Thời Tiết & Bầu Trời",
    "items": [
      {
        "overlay_id": "caption:troi_mua_tam_ta",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#373B44",
              "#4286F4"
            ]
          },
          "icon": {
            "data": "☔",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Trời mưa tầm tã",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nang_dep_qua_di",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF8008",
              "#FFC837"
            ]
          },
          "icon": {
            "data": "🌤️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hôm nay nắng đẹp",
          "text_color": "#3E1F00E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:troi_se_lanh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#7F7FD5",
              "#86A8E7",
              "#91EAE4"
            ]
          },
          "icon": {
            "data": "❄️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Trời trở gió lạnh rồi",
          "text_color": "#1A202CE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bau_troi_hom_nay",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF5F6D",
              "#FFC371",
              "#A1C4FD"
            ]
          },
          "icon": {
            "data": "🌈",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bầu trời hôm nay đẹp quá",
          "text_color": "#1E293BE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎮 Gaming & Leo Rank",
    "items": [
      {
        "overlay_id": "caption:leo_rank_xuyen_dem",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#4A00E0",
              "#8E2DE2",
              "#FF0080"
            ]
          },
          "icon": {
            "data": "🕹️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Leo rank xuyên màn đêm",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chuoi_thua_bat_tan",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#8E0E00",
              "#1F1C18"
            ]
          },
          "icon": {
            "data": "💔",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chuỗi thua bất tận",
          "text_color": "#FF8A80",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:gank_tem_cung_cua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F7971E",
              "#FFD200"
            ]
          },
          "icon": {
            "data": "🏆",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Gánh team còng lưng",
          "text_color": "#2D1A00E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:vao_tran_nao_anh_em",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00F2FE",
              "#4FACFE"
            ]
          },
          "icon": {
            "data": "⚔️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Vào game thôi anh em",
          "text_color": "#082F49E6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌙 Cú Đêm & Suy Tư",
    "items": [
      {
        "overlay_id": "caption:thuc_khuya_tinh_day",
        "source": "remote",
        "daily_start_hour": 23,
        "daily_end_hour": 4,
        "caption": {
          "background": {
            "colors": [
              "#090910",
              "#1B1B3A",
              "#3A1C71"
            ]
          },
          "icon": {
            "data": "🦉",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hội cú đêm điểm danh",
          "text_color": "#E0AAFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chua_ngu_duoc",
        "source": "remote",
        "daily_start_hour": 22,
        "daily_end_hour": 4,
        "caption": {
          "background": {
            "colors": [
              "#141E30",
              "#243B55"
            ]
          },
          "icon": {
            "data": "🌠",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "2 giờ sáng vẫn chưa ngủ",
          "text_color": "#BAE6FD",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:suy_tu_nua_dem",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#232526",
              "#414345",
              "#2C3E50"
            ]
          },
          "icon": {
            "data": "🥀",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Suy tư nửa đêm",
          "text_color": "#E2E8F0",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:doi_bung_nua_dem",
        "source": "remote",
        "daily_start_hour": 22,
        "daily_end_hour": 3,
        "caption": {
          "background": {
            "colors": [
              "#D31027",
              "#EA384D"
            ]
          },
          "icon": {
            "data": "🍜",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cơn đói lúc nửa đêm",
          "text_color": "#FFFFFFF2",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 General",
    "items": [
      { "overlay_id": "caption:standard", "source": "local", "caption": { "type": "standard" } },
      { "overlay_id": "caption:review", "source": "local", "caption": { "type": "review" } },
      { "overlay_id": "caption:music", "source": "local", "caption": { "type": "music" } },
      { "overlay_id": "caption:location", "source": "local", "caption": { "type": "location" } },
      { "overlay_id": "caption:weather", "source": "local", "caption": { "type": "weather" } },
      { "overlay_id": "caption:time", "source": "local", "caption": { "type": "time" } },
      { "overlay_id": "caption:streak", "source": "local", "caption": { "type": "streak" } },
      { "overlay_id": "caption:star_sign", "source": "local", "caption": { "type": "star_sign" } },
      { "overlay_id": "caption:poll", "source": "local", "caption": { "type": "poll" } },
      { "overlay_id": "caption:color_palette", "source": "local", "caption": { "type": "color_palette" } },
      { "overlay_id": "caption:locket_count", "source": "local", "caption": { "type": "locket_count" } }
    ]
  },
  {
    "section": "🎨 Holiday Caption",
    "items": [
      {
        "overlay_id": "caption:halloween_2026",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#150804", "#C8540D"] },
          "icon": { "data": "🎃", "type": "emoji" },
          "max_lines": 1,
          "text": "Halloween",
          "localized_text": { "en": "Halloween", "vn": "Halloween" },
          "text_color": "#FFB182",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:christmas_eve_2026",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#2FA85F", "#176B3A"] },
          "icon": { "data": "🕯️", "type": "emoji" },
          "max_lines": 1,
          "text": "Giáng sinh an lành",
          "localized_text": { "en": "Giáng sinh an lành", "vn": "Giáng sinh an lành" },
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:christmas_day_2026",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E53935", "#A81818"] },
          "icon": { "data": "🎄", "type": "emoji" },
          "max_lines": 1,
          "text": "Giáng sinh an lành",
          "localized_text": { "en": "Giáng sinh an lành", "vn": "Giáng sinh an lành" },
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:new_years_eve_2026",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFC64B", "#FFEDBF"] },
          "icon": { "data": "🥂", "type": "emoji" },
          "max_lines": 1,
          "text": "Xin chào 2027!",
          "localized_text": { "en": "Xin chào 2027!", "vn": "Xin chào 2027!" },
          "text_color": "#643F00",
          "type": "static_content"
        }
      }
    ]
  }
];

// =============================================================================
// ⚡ PHẦN 4: TOÀN BỘ CẤU HÌNH HỆ THỐNG MỞ KHÓA TÍNH NĂNG GOLD & PHOTOBOOTH
// =============================================================================
const remoteEntries = {
  "feature_gates": JSON.stringify({
    "holiday_filters": "enabled",
    "holiday_filter": "enabled",
    "camera_filter": "enabled",
    "camera_filters": "enabled",
    "filters": "enabled",
    "camera_filter_sheet": "enabled",
    "camera_filters_sheet": "enabled",
    "camera_filter_picker": "enabled",
    "camera_theme": "enabled",
    "camera_themes": "enabled",
    "camera_themes_config": "enabled",
    "camera_theme_sheet": "enabled",
    "camera_themes_sheet": "enabled",
    "camera_theme_picker": "enabled",
    "camera_color": "enabled",
    "camera_colors": "enabled",
    "custom_widget_frames": "enabled",
    "widget_frames": "enabled",
    "widget_frame": "enabled",
    "frames": "enabled",
    "photobooth": "enabled",
    "photo_booth": "enabled",
    "photobooth_mode": "enabled",
    "multi_capture": "enabled",
    "ai_filter": "enabled",
    "ai_filters": "enabled",
    "ai_camera_filter": "enabled",
    "ai_moments": "enabled",
    "ai_moment": "enabled",
    "ai_generation": "enabled",
    "ai_camera_mode": "enabled",
    "ai_styles": "enabled",
    "locket_ai": "enabled",
    "locket_ai_generation": "enabled",
    "unblur_moments": "enabled",
    "unblur_photos": "enabled",
    "view_gold_photos": "enabled",
    "view_ai_photos": "enabled",
    "gold_moments_viewing": "enabled",
    "gold_moments": "enabled",
    "exclusive_moments": "enabled",
    "app_icon_picker": "enabled",
    "app_icons": "enabled",
    "camera_roll": "enabled",
    "locket_views": "enabled",
    "long_captions": "enabled",
    "longer_video": "enabled",
    "unlimited_friends": "enabled",
    "priority_support": "enabled",
    "profile_badge": "enabled",
    "remove_ads": "enabled",
    "video": "enabled",
    "streak_recovery": "enabled"
  }),
  "upsell_features": JSON.stringify({
    "app_icon_picker": true,
    "camera_roll": true,
    "camera_theme": true,
    "camera_themes": true,
    "camera_color": true,
    "locket_views": true,
    "remove_ads": true,
    "custom_widget_frames": true,
    "widget_frames": true,
    "camera_filter": true,
    "camera_filters": true,
    "filters": true,
    "holiday_filter": true,
    "holiday_filters": true,
    "photobooth": true,
    "photo_booth": true,
    "multi_capture": true
  }),
  "paywall_presentation_config": "{\"uid\":\"paywall_disabled\",\"onboarding\":false,\"after_sent_moment\":false,\"on_foreground\":false,\"interval\":0,\"profile_banner\":false}",
  "profile_badge_visible": "true",
  "beta_features_enabled": "true",
  "camera_filters_enabled": "true",
  "camera_filter_enabled": "true",
  "camera_filter_sheet_enabled": "true",
  "camera_filter_picker_enabled": "true",
  "holiday_filters_enabled": "true",
  "holiday_filters_free": "true",
  "camera_theme_enabled": "true",
  "camera_themes_enabled": "true",
  "camera_theme_sheet_enabled": "true",
  "camera_theme_picker_enabled": "true",
  "camera_color_enabled": "true",
  "camera_colors_enabled": "true",
  "custom_widget_frames_enabled": "true",
  "widget_frames_enabled": "true",
  "widget_frame_enabled": "true",
  "widget_frames": "true",
  "photobooth_enabled": "true",
  "photo_booth_enabled": "true",
  "photobooth_mode_enabled": "true",
  "photobooth_free": "true",
  "photobooth_requires_gold": "false",
  "photobooth_gold_only": "false",
  "multi_photo_enabled": "true",
  "multi_capture_enabled": "true",
  "photobooth_config": JSON.stringify({
    "enabled": true,
    "free": true,
    "requires_gold": false,
    "photo_counts": [2, 3, 4],
    "default_count": 4
  }),
  "app_icon_picker_enabled": "true",
  "app_icons_enabled": "true",
  "allows_custom_filters": "true",
  "camera_themes": "[\"sakura\",\"snowflake\",\"sunset\",\"surfboard\",\"ootd\"]",
  "camera_themes_config": "{\"enabled\":true,\"themes\":[\"sakura\",\"snowflake\",\"sunset\",\"surfboard\",\"ootd\"]}",
  "camera_theme_config": "{\"enabled\":true,\"themes\":[\"sakura\",\"snowflake\",\"sunset\",\"surfboard\",\"ootd\"]}",
  "link_caption_link_enabled": "true",
  "music_caption_enabled": "true",
  "music_caption_song_preview_enabled": "true",
  "unsend_message_enabled": "true",
  "lunar_new_year_app_icon_enabled": "true",
  "year_of_the_horse_icon_enabled": "true",
  "settings_instagram_url": "https://github.com/teongweii",
  "settings_tiktok_url": "https://locket.cam/truongphutrong",
  "settings_twitter_url": "https://github.com/teongweii",
  "help_center_url": "https://github.com/teongweii/Locket-DN",
  "safety_center_url": "https://github.com/teongweii/Locket-DN",
  "parent_center_url": "https://github.com/teongweii/Locket-DN",
  "rewarded_referral_rule_url": "https://github.com/teongweii/Locket-DN",
  "history_ads_mode": "off",
  "history_ads_prefetch_count": "0",
  "history_ads_prefetch_immediate": "false",
  "history_ads_prefetch_reroute": "false",
  "history_ads_dynamic_insertion": "false",
  "history_ads_refresh_prefetch_on_foreground": "false",
  "history_ads_floor_price": "0",
  "history_ads_floor_price_att": "0",
  "history_ad_log_displayed_on_background": "false",
  "history_ads_debug_menu": "false",
  "sentry_sample_rate": "0",
  "sentry_network_tracing": "false",
  "sentry_performance_tracking": "false",
  "sentry_trace_sample_rate": "0",
  "sentry_profiles_sample_rate": "0",
  "camera": "{\"gold_max_duration\":60,\"goldMaxDuration\":60,\"max_duration\":60,\"maxDuration\":60,\"ultra_wide\":true,\"ultraWide\":true,\"volume_button\":true,\"volumeButton\":true,\"flash_button\":true,\"telephoto\":true,\"srgb\":true,\"lanczos\":true,\"quality_mbps\":2.5,\"qualityMbps\":2.5}",
  "camera_roll": "{\"gold_max_duration\":60,\"goldMaxDuration\":60,\"video_max_duration\":60,\"videoMaxDuration\":60,\"max_duration\":60,\"maxDuration\":60,\"trim_max_duration\":60,\"trimMaxDuration\":60,\"camera_roll_max_duration\":60,\"max_file_size\":104857600,\"max_upload_bytes\":104857600,\"max_size_bytes\":104857600,\"quality_mbps\":0.9,\"qualityMbps\":0.9,\"flash_button\":true}",
  "live_photos": "{\"capture\":true,\"viewing\":true,\"catch_up\":true,\"widget_looping_mode\":\"never\"}",
  "ai_filters_enabled": "true",
  "ai_filters_free": "true",
  "all_filters_free": "true",
  "free_filters_enabled": "true",
  "unlocked_filters": "true",
  "sheet_filters_selectable": "true",
  "camera_filter_sheet_selection_enabled": "true",
  "dismiss_filter_sheet_on_select": "true",
  "filter_selection_enabled": "true",
  "gold_active": "true",
  "gold_user": "true",
  "is_gold_user": "true",
  "user_is_gold": "true",
  "filter_paywall_enabled": "false",
  "camera_filter_paywall_enabled": "false",
  "filter_upsell_enabled": "false",
  "require_gold_for_filters": "false",
  "require_gold_for_filter": "false",
  "requires_gold_for_filters": "false",
  "requires_gold_for_filter": "false",
  "requires_gold_for_camera_filters": "false",
  "camera_filter_requires_gold": "false",
  "camera_filters_require_gold": "false",
  "ai_filter_requires_gold": "false",
  "ai_filters_require_gold": "false",
  "filter_requires_gold": "false",
  "filters_require_gold": "false",
  "filtered_image_requires_gold": "false",
  "filtered_images_require_gold": "false",
  "filter_gold_only": "false",
  "filters_gold_only": "false",
  "ai_filter_gold_only": "false",
  "ai_filters_gold_only": "false",
  "camera_filter_gold_only": "false",
  "camera_filters_gold_only": "false",
  "holiday_filters_gold_only": "false",
  "filtered_image_gold_only": "false",
  "filtered_images_gold_only": "false",
  "ai_moments_enabled": "true",
  "ai_moments_viewing_enabled": "true",
  "ai_moments_free_viewing": "true",
  "ai_viewing_requires_gold": "false",
  "lock_ai_moments_behind_gold": "false",
  "show_ai_gold_upsell": "false",
  "show_gold_upsell_on_view": "false",
  "unblur_ai_moments": "true",
  "unblur_gold_moments": "true",
  "ai_paywall_enabled": "false",
  "unlock_all_ai_styles": "true",
  "ai_camera_mode": "true",
  "camera_styles_enabled": "true",
  "cameraStylesEnabled": true,
  "camera_styles_premium": "false",
  "camera_style_gold_badge": "false",
  "camera_roll_video_trimming_enabled": "true",
  "ai_generation_daily_limit": "99999",
  "ai_free_generations_per_day": "99999",
  "locket_ai_generation_enabled": "true",
  "gold_moments_enabled": "true",
  "gold_moments_free_viewing": "true",
  "exclusive_moments_free": "true",
  "camera_roll_preview_enabled": "true",
  "camera_roll_video_enabled": "true",
  "camera_roll_video_upload_enabled": "true",
  "internal_camera_roll_video_upload_enabled": "true",
  "longer_camera_roll_videos_enabled": "true",
  "longer_videos": "true",
  "camera_roll_video_max_duration": "60.0",
  "camera_roll_max_duration": "60.0",
  "camera_roll_duration": "60.0",
  "max_video_duration": "60.0",
  "video_max_duration": "60.0",
  "video_trim_max_duration": "60.0",
  "trim_max_duration": "60.0",
  "gold_max_duration": "60.0",
  "goldMaxDuration": "60.0",
  "max_file_size": "104857600",
  "max_upload_bytes": "104857600",
  "max_size_bytes": "104857600",
  "max_video_file_size": "104857600",
  "camera_video_recording": "{\"default\":{\"maximum_duration\":60000,\"size\":1080,\"file_type\":\"mp4\",\"video_codec\":\"h265\"},\"gold\":{\"maximum_duration\":60000,\"size\":1080,\"file_type\":\"mp4\",\"video_codec\":\"h265\"}}",
  "android_camera_video_recording": "{\"default\":{\"maximum_duration\":60000,\"size\":1080,\"file_type\":\"mp4\",\"video_codec\":\"h265\"},\"gold\":{\"maximum_duration\":60000,\"size\":1080,\"file_type\":\"mp4\",\"video_codec\":\"h265\"}}",
  "photo_quality_balance": "quality",
  "android_photo_quality_balance": "quality",
  "video_quality_mbps": "2.5",
  "video_sound_enabled": "true",
  "microphone_enabled": "true",
  "camera_microphone_enabled": "true",
  "audio_session_deactivation_enabled": "true",
  "zoom_enabled": "true",
  "upload_main": "true",
  "upload_main_image_quality": "1.0",
  "upload_main_image_size": "2560",
  "upload_thumbnail_image_quality": "1.0",
  "upload_thumbnail_image_size": "2048",
  "upload_use_webp_thumbnail": "true",
  "android_upload_use_webp_thumbnail": "true",
  "max_friends_count": "999999",
  "friend_limit_mode": "0",
  "soft_friend_limit_threshold_count": "999999",
  "show_friend_limit_on_cam": "false",
  "signup_max_friends_count": "999999",
  "celebrity_inbox_limit": "999999",
  "friend_limit_geo_override": "{\"experiments\":{},\"area_code_overrides\":{}}",
  "friends_sheet_locket_count_config": "{\"items\":[{\"threshold\":0,\"icon_name\":\"heart\"},{\"threshold\":1,\"icon_name\":\"heart.fill\"},{\"threshold\":10,\"emoji\":\"🤍\"},{\"threshold\":100,\"emoji\":\"💛\"},{\"threshold\":500,\"emoji\":\"❤️‍🔥\"},{\"threshold\":1000,\"emoji\":\"🌟🫶🌟\"},{\"threshold\":2000,\"emoji\":\"✨💟✨\"},{\"threshold\":5000,\"emoji\":\"⚡️😵‍💫⚡\"},{\"threshold\":10000,\"emoji\":\"✨⚡️😱⚡✨\"}]}",
  "friend_locket_count_config": "{\"items\":[{\"threshold\":0,\"icon_name\":\"heart\"},{\"threshold\":1,\"icon_name\":\"heart.fill\"},{\"threshold\":10,\"emoji\":\"🤍\"},{\"threshold\":100,\"emoji\":\"💛\"},{\"threshold\":500,\"emoji\":\"❤️‍🔥\"},{\"threshold\":1000,\"emoji\":\"✨💗✨\"},{\"threshold\":2000,\"emoji\":\"✨️⭐️✨\"},{\"threshold\":5000,\"emoji\":\"✨💎✨\"},{\"threshold\":10000,\"emoji\":\"✨🔐💛✨\"}]}",
  "new_friends_monitoring_enabled": "true",
  "improved_friend_suggestions": "true",
  "show_friend_suggestions_by_default": "true",
  "emoji_friend_suggestions": "true",
  "prompt_contact_permissions_on_search": "true",
  "populate_phone_numbers_from_suggest_friends": "true",
  "hide_friends_enabled": "true",
  "hide_invite_links": "false",
  "hide_skip_contacts": "true",
  "show_all_contacts": "true",
  "show_invite_suggestions": "true",
  "show_no_friends_bottom_sheet": "false",
  "signup_allow_skip_add_friends": "true",
  "streak_config": "{\"minimum_recovery_count\":0,\"minimum_display_count\":0}",
  "moment_views_enabled": "true",
  "moment_views_v2": "true",
  "record_moment_views": "true",
  "notify_moment_views": "true",
  "get_moment_views_as_cloud_function": "true",
  "moment_reactions_v2": "true",
  "chat_reactions_enabled": "true",
  "conversation_reactions": "true",
  "typing_indicators_enabled": "true",
  "reply_prototype_enabled": "true",
  "messages_integration": "true",
  "conversations_enabled": "true",
  "fetch_moments_in_conversation": "true",
  "hide_chat_button": "false",
  "groups_enabled": "true",
  "send_to_self_only_mode": "always_enabled",
  "time_travel_rewind_v2_enabled": "true",
  "calendar_delete_moment_enabled": "true",
  "calendar_rewind_enabled": "false",
  "locket_yearbook_story_sharing_encouraged": "true",
  "rollcall_enabled": "true",
  "rollcall_comment_actions": "true",
  "rollcall_profile_button": "true",
  "rollcall_prompt_export_after_share": "true",
  "rollcall_confirm_skip_tagging": "false",
  "rollcall_tap_to_tag_enabled": "false",
  "widget_frame_event_max_images": "5",
  "android_widget_frame_event_enabled": "true",
  "widget_badge_enabled": "true",
  "widget_badge_v2": "true",
  "widget_stale_state_enabled": "false",
  "widget_last_sent_indicator": "false",
  "widget_sync_token_reload_mode": "clearTokenNever",
  "live_activity_onboarding": "true",
  "live_activity_onboarding_variant": "friending",
  "register_live_activity_push_to_start_token": "true",
  "live_activity_remove_stale_start_token": "true",
  "notification_preferences_live_activities": "true",
  "notification_preferences": "true",
  "notification_reply_body_visible": "true",
  "prompt_notification_permissions_after_friending": "true",
  "activity_bar_enabled": "true",
  "journal_activity_bar_enabled": "true",
  "journal_settings": "{\"debug_menu_enabled\":false,\"focus_animation\":true,\"compact_header\":true,\"friends_button\":true,\"reverse_scroll_direction\":false,\"streak_visualization\":true,\"streak_visualization_style\":\"gradient\",\"streak_header_minimum_count\":0,\"streak_visualization_minimum_count\":2,\"overlay_indicators\":{\"location\":true,\"music\":true,\"static_content\":true,\"weather\":true}}",
  "qr_code_config": "{\"profile_enabled\":true,\"scanning_enabled\":true}",
  "custom_profile_pics": "true",
  "profile_menu_v2_enabled": "true",
  "cdn_domain_replacements": "{\"firebasestorage.googleapis.com\":\"cdn.locketcamera.com\"}",
  "cdn_domain_replacements_video": "true",
  "storage_bucket": "gs://locket-img",
  "storage_bucket_video": "gs://locket-video",
  "image_cache_max_age_sec": "157680000",
  "image_cache_max_size": "400000000",
  "history_cache_age_days": "1000",
  "user_cache_max_age_sec": "691200",
  "friends_cache_max_age_sec": "2592000",
  "image_fetch_cache": "true",
  "image_cache_use_shared": "true",
  "use_doc_dir_for_image_cache": "true",
  "efficient_history_cache_invalidation": "true",
  "timestamp_based_history_fetches": "true",
  "get_latest_moment_v2": "true",
  "fetch_users_from_cloud_function": "true",
  "refresh_interval": "60",
  "firestore_refresh_v2": "true",
  "firestore_refresh_v3": "true",
  "keychain_access_retries": "true",
  "blocked_users_cached_sync_enabled": "true",
  "join_testflight_enabled": "true",
  "safety_center": "true",
  "help_center": "true",
  "support_v2": "true",
  "privacy_choices_setting": "true",
  "request_att_permission": "true",
  "invite_link_preview_variant": "4",
  "share_history_config": "{\"prompt_enabled\":false,\"fetching_enabled\":true}",
  "share_history_prompt_enabled": "false",
  "use_thumbnails_for_sharing": "true",
  "use_thumbnails_in_timeline": "true",
  "persist_onboarding_step": "true",
  "onboarding_contact_permission_step": "true",
  "overlay_navigator_enabled": "true",
  "overlays_v2_config": "{\"suggestions_enabled\":true}",
  "captions_enabled": "true"
};

// =============================================================================
// 🖼️ PHẦN 5: NẠP TOÀN BỘ KHUNG TỪ frames.json & PHÂN LOẠI ĐÚNG TỪNG LOẠI
// =============================================================================
function detectFrameMeta(id, item) {
  const lowerId = String(id || "").toLowerCase();
  const catText = String(item?.category || "").toLowerCase();

  let slots = 1;
  let mode = "single";

  if (lowerId.startsWith("pb_khung4_") || catText.includes("4 ảnh") || catText.includes("4 ô")) {
    slots = 4;
    mode = "photobooth_4";
  } else if (lowerId.startsWith("pb_khung3_") || catText.includes("3 ảnh") || catText.includes("3 ô")) {
    slots = 3;
    mode = "photobooth_3";
  } else if (lowerId.startsWith("pb_khung2_") || catText.includes("2 ảnh") || catText.includes("2 ô")) {
    slots = 2;
    mode = "photobooth_2";
  } else if (lowerId.startsWith("trend_") || catText.includes("trend")) {
    slots = 1;
    mode = "trend";
  }

  return {
    slots,
    photoCount: slots,
    slotCount: slots,
    mode,
    layoutType: slots > 1 ? `photobooth_${slots}` : (mode === "trend" ? "trend" : "single"),
    isPhotoBooth: slots > 1
  };
}

function normalizeFramesMap(rawData) {
  const result = {};
  if (!rawData || typeof rawData !== "object") return result;

  for (const [id, item] of Object.entries(rawData)) {
    if (!item || typeof item !== "object" || !item.url) continue;
    const meta = detectFrameMeta(id, item);

    result[id] = {
      id,
      name: item.name || id,
      category: item.category || "Frames",
      url: item.url,
      bg: item.bg || "#202020",
      slots: meta.slots,
      photoCount: meta.photoCount,
      slotCount: meta.slotCount,
      mode: meta.mode,
      layoutType: meta.layoutType,
      isPhotoBooth: meta.isPhotoBooth
    };
  }
  return result;
}

function loadCachedFrames() {
  try {
    const raw = typeof $persistentStore !== "undefined" ? $persistentStore.read(FRAME_CACHE_KEY) : null;
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (_) {
    return null;
  }
}

function saveCachedFrames(framesMap) {
  try {
    if (typeof $persistentStore !== "undefined") {
      $persistentStore.write(JSON.stringify(framesMap), FRAME_CACHE_KEY);
    }
  } catch (_) {}
}

function getRequestedFrameId() {
  try {
    if (typeof $request !== "undefined" && $request && $request.url) {
      const urlObj = new URL($request.url);
      const qId = urlObj.searchParams.get("frameId") || urlObj.searchParams.get("frame_id") || urlObj.searchParams.get("id");
      if (qId) return qId;
    }
  } catch (_) {}

  try {
    if (typeof $response !== "undefined" && $response && $response.body) {
      const bodyObj = JSON.parse($response.body);
      const bId = bodyObj?.frameId || bodyObj?.frame_id || bodyObj?.selectedFrameId;
      if (bId) return bId;
    }
  } catch (_) {}

  return "";
}

function buildFilterConfigFromFrames(framesMap, requestedId) {
  const allItems = Object.values(framesMap);
  let chosenId = requestedId;
  if (!chosenId && typeof $persistentStore !== "undefined") {
    chosenId = $persistentStore.read(SELECTED_FRAME_KEY) || "";
  }
  const activeItem = (chosenId && framesMap[chosenId]) ? framesMap[chosenId] : (allItems[0] || null);
  if (activeItem && typeof $persistentStore !== "undefined") {
    $persistentStore.write(activeItem.id, SELECTED_FRAME_KEY);
  }

  const groupedByCategory = {};
  const pickerIds = [];
  const filterObjects = [];

  for (const frame of allItems) {
    pickerIds.push(frame.id);
    if (!groupedByCategory[frame.category]) {
      groupedByCategory[frame.category] = [];
    }
    groupedByCategory[frame.category].push(frame.id);

    filterObjects.push({
      uid: frame.id,
      id: frame.id,
      name: frame.name,
      category: frame.category,
      prompt: frame.id,
      slots: frame.slots,
      slotCount: frame.slotCount,
      photoCount: frame.photoCount,
      photo_count: frame.photoCount,
      mode: frame.mode,
      layoutType: frame.layoutType,
      isPhotoBooth: frame.isPhotoBooth,
      is_photobooth: frame.isPhotoBooth,
      bg: frame.bg,
      tintColor: frame.bg,
      colors: [frame.bg, "#FFFFFF"],
      captureButtonColors: [frame.bg, "#FFFFFF"],
      style: "cutout",
      type: "normal",
      filterType: "cutout",
      overlay: true,
      url: frame.url,
      frameUrl: frame.url,
      frame_url: frame.url,
      imageUrl: frame.url,
      iconUrl: frame.url,
      overlayImageUrl: frame.url,
      overlayImageURL: frame.url,
      icon: {
        url: frame.url,
        iconUrl: frame.url,
        remoteImage: frame.url,
        sfSymbol: frame.isPhotoBooth ? "square.grid.2x2.fill" : "photo.fill",
        emoji: ""
      },
      outputUrl: null,
      productUrl: null,
      textColor: "#FFFFFF",
      referenceImages: [],
      requires_gold: false,
      requiresGold: false,
      is_gold: false,
      isGold: false,
      unlocked: true,
      is_unlocked: true,
      isUnlocked: true,
      free: true,
      allowsTryFilter: true,
      allows_try_filter: true,
      tryButtonEnabled: true,
      try_button_enabled: true
    });
  }

  const sheetGroups = Object.entries(groupedByCategory).map(([catName, ids], idx) => ({
    id: `group_teongweii_${idx}`,
    title: { en: catName, vi: catName, vn: catName },
    filterIds: ids,
    filter_ids: ids,
    requires_gold: false,
    requiresGold: false,
    is_gold: false,
    isGold: false,
    unlocked: true,
    is_unlocked: true,
    isUnlocked: true,
    free: true
  }));

  const currentWidgetFrame = {
    ...widgetFrameConfig,
    frameId: activeItem ? activeItem.id : "",
    name: activeItem ? activeItem.name : "",
    category: activeItem ? activeItem.category : "",
    url: activeItem ? activeItem.url : "",
    bg: activeItem ? activeItem.bg : "#202020",
    slots: activeItem ? activeItem.slots : 1,
    photoCount: activeItem ? activeItem.photoCount : 1,
    mode: activeItem ? activeItem.mode : "single"
  };

  const cfc = {
    showFilterButton: true,
    show_filter_button: true,
    allowsCustomFilters: true,
    allows_custom_filters: true,
    referenceImageAttachmentEnabled: true,
    reference_image_attachment_enabled: true,
    sheetEnabled: true,
    sheet_enabled: true,
    openSheetImmediately: false,
    open_sheet_immediately: false,
    pickerFilters: pickerIds,
    picker_filters: pickerIds,
    filterGroups: sheetGroups,
    filter_groups: sheetGroups,
    sheetFilters: sheetGroups,
    sheet_filters: sheetGroups,
    remoteFilters: filterObjects,
    remote_filters: filterObjects,
    filters: filterObjects,
    frames: framesMap,
    activeFrame: activeItem
  };

  return { cfc, currentWidgetFrame, framesMap, activeItem };
}

function finalizeResponse(framesMap) {
  const reqFrameId = getRequestedFrameId();
  const { cfc, currentWidgetFrame, activeItem } = buildFilterConfigFromFrames(framesMap, reqFrameId);

  remoteEntries["widget_frame_event"] = JSON.stringify(currentWidgetFrame);
  remoteEntries["camera_filter_config"] = JSON.stringify(cfc);
  remoteEntries["cameraFilterConfig"] = remoteEntries["camera_filter_config"];
  remoteEntries["celebrity_filter_config"] = JSON.stringify({
    celebrityUid: "truongphutrong_custom",
    cameraFilterConfig: cfc
  });
  remoteEntries["frames_catalog"] = JSON.stringify({
    total: Object.keys(framesMap).length,
    activeFrame: activeItem,
    frames: framesMap
  });

  [
    "camera_filters_enabled", "camera_filter_enabled", "camera_filter_sheet_enabled", "camera_filter_picker_enabled",
    "holiday_filters_enabled", "ai_filters_enabled", "ai_filters_free", "holiday_filters_free",
    "free_filters_enabled", "filter_selection_enabled", "camera_filter_sheet_selection_enabled", "sheet_filters_selectable",
    "dismiss_filter_sheet_on_select", "allows_custom_filters", "all_filters_free", "unlocked_filters", "is_us_user",
    "is_gold", "has_gold", "is_gold_user", "user_is_gold", "gold_user", "gold_active",
    "photobooth_enabled", "photo_booth_enabled", "photobooth_mode_enabled", "photobooth_free",
    "multi_photo_enabled", "multi_capture_enabled"
  ].forEach(function (k) { remoteEntries[k] = "true"; });

  [
    "camera_filter_gold_only", "camera_filters_gold_only", "holiday_filters_gold_only", "filter_gold_only", "filters_gold_only",
    "ai_filter_gold_only", "ai_filters_gold_only", "filter_paywall_enabled", "camera_filter_paywall_enabled", "filter_upsell_enabled",
    "require_gold_for_filters", "require_gold_for_filter", "requires_gold_for_filters", "requires_gold_for_filter",
    "requires_gold_for_camera_filters", "camera_filter_requires_gold", "camera_filters_require_gold", "ai_filter_requires_gold",
    "ai_filters_require_gold", "filter_requires_gold", "filters_require_gold", "filtered_image_requires_gold",
    "filtered_images_require_gold", "filtered_image_gold_only", "filtered_images_gold_only",
    "photobooth_requires_gold", "photobooth_gold_only"
  ].forEach(function (k) { remoteEntries[k] = "false"; });

  remoteEntries["country_code"] = "US";
  remoteEntries["region_code"] = "US";
  remoteEntries["camera_filter_max_count"] = String(Math.max(200, Object.keys(framesMap).length + 20));
  remoteEntries["max_camera_filters"] = remoteEntries["camera_filter_max_count"];
  remoteEntries["cache_ttl_seconds"] = "0";
  remoteEntries["client_cache_ttl_sec"] = "0";
  remoteEntries["feature_discovery_popup_config"] = JSON.stringify(popupConfig);
  remoteEntries["overlay_dynamic_captions"] = JSON.stringify(overlayDynamicCaptions);
  remoteEntries["overlay_items"] = JSON.stringify(overlayItems);

  Object.assign(obj.entries, remoteEntries);
  obj.entries["cache_ttl_seconds"] = "0";
  obj.entries["client_cache_ttl_sec"] = "0";
  obj.entries["minimum_fetch_interval_seconds"] = "0";

  obj["state"] = "UPDATE";
  obj["templateVersion"] = String(Date.now());
  obj["Attention"] = "Configured for Trương Phú Trọng (@truongphutrong) — github.com/teongweii/Locket-DN";

  $done({ body: JSON.stringify(obj) });
}

const cachedFrames = loadCachedFrames();
if (typeof $httpClient !== "undefined") {
  $httpClient.get({ url: FRAMES_SOURCE_URL, timeout: 5 }, function (err, resp, data) {
    if (!err && data) {
      try {
        const parsed = JSON.parse(data);
        const normalized = normalizeFramesMap(parsed);
        if (Object.keys(normalized).length > 0) {
          saveCachedFrames(normalized);
          return finalizeResponse(normalized);
        }
      } catch (_) {}
    }
    finalizeResponse(cachedFrames || {});
  });
} else {
  finalizeResponse(cachedFrames || {});
}
