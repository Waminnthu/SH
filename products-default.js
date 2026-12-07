/* Built-in product list. Used only if Supabase is not set up or cannot be reached.
   Once Supabase is connected, edit products in admin.html instead. */
window.DEFAULT_PRODUCTS = [
  {
    "id": "netflix",
    "cat": "movie",
    "name": "Netflix",
    "badge": "4K Premium · Shared Profile",
    "letter": "N",
    "color": "#E50914",
    "tag": "POPULAR",
    "description": "UHD 4K + HDR, shared profile.",
    "note": "Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ",
    "plans": [
      {
        "duration": "1 Month",
        "price": "9,000"
      }
    ],
    "sort": 10,
    "active": true
  },
  {
    "id": "youtube-premium",
    "cat": "movie",
    "name": "YouTube Premium",
    "badge": "Ad-free",
    "letter": "▶",
    "color": "#FF0000",
    "tag": "",
    "description": "No ads, background play & YouTube Music.",
    "note": "Gmail ထဲကို Invite Mail ပို့ပေးမှာဖြစ်ပြီး Mail Accept ပြီးသုံးရုံပါဗျ။ အခက်အခဲရှိပါက Gmail Pass ပေးလို့အဆင်ပြေရင်တခါတည်းလုပ်ပေးပါတယ်ဗျ။",
    "plans": [
      {
        "duration": "3 Months",
        "price": "49,000"
      },
      {
        "duration": "12 Months",
        "price": "175,000"
      }
    ],
    "sort": 20,
    "active": true
  },
  {
    "id": "disney",
    "cat": "movie",
    "name": "Disney+",
    "badge": "Shared Access",
    "letter": "D",
    "color": "#113CCF",
    "tag": "",
    "description": "Marvel, Star Wars, Pixar & Disney originals.",
    "note": "Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ",
    "plans": [
      {
        "duration": "3 Months",
        "price": "25,000"
      }
    ],
    "sort": 30,
    "active": true
  },
  {
    "id": "hbo-max",
    "cat": "movie",
    "name": "HBO Max",
    "badge": "Premium TV",
    "letter": "H",
    "color": "#5A2BD8",
    "tag": "",
    "description": "HBO originals, blockbusters & Max exclusives.",
    "note": "Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ",
    "plans": [
      {
        "duration": "3 Months",
        "price": "24,500"
      }
    ],
    "sort": 40,
    "active": true
  },
  {
    "id": "hulu",
    "cat": "movie",
    "name": "Hulu",
    "badge": "On Demand",
    "letter": "h",
    "color": "#1CB86A",
    "tag": "",
    "description": "TV shows, movies & Hulu originals.",
    "note": "Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ",
    "plans": [
      {
        "duration": "3 Months",
        "price": "24,500"
      }
    ],
    "sort": 50,
    "active": true
  },
  {
    "id": "amazon-prime",
    "cat": "movie",
    "name": "Prime Video",
    "badge": "Amazon Prime",
    "letter": "P",
    "color": "#00A8E1",
    "tag": "",
    "description": "Amazon originals and Prime benefits.",
    "note": "Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ",
    "plans": [
      {
        "duration": "12 Months",
        "price": "29,000"
      }
    ],
    "sort": 60,
    "active": true
  },
  {
    "id": "spotify",
    "cat": "music",
    "name": "Spotify",
    "badge": "Budget Family",
    "letter": "S",
    "color": "#1DB954",
    "tag": "",
    "description": "Budget-friendly Spotify Premium.",
    "note": "",
    "plans": [
      {
        "duration": "3 Months",
        "price": "29,000"
      },
      {
        "duration": "6 Months",
        "price": "55,000"
      }
    ],
    "sort": 70,
    "active": true
  },
  {
    "id": "spotify-lifetime",
    "cat": "music",
    "name": "Spotify",
    "badge": "1 Year Warranty ✦",
    "letter": "S",
    "color": "#13843B",
    "tag": "BEST",
    "description": "Spotify Premium with one year warranty.",
    "note": "",
    "plans": [
      {
        "duration": "12 Months",
        "price": "98,000"
      }
    ],
    "sort": 80,
    "active": true
  },
  {
    "id": "apple-music",
    "cat": "music",
    "name": "Apple Music",
    "badge": "Family Plan",
    "letter": "♪",
    "color": "#FA2D55",
    "tag": "",
    "description": "Turkey region official plan. Invite sent to your Apple ID email.",
    "note": "",
    "plans": [
      {
        "duration": "3 Months",
        "price": "29,500"
      }
    ],
    "sort": 90,
    "active": true
  },
  {
    "id": "apple-music-individual",
    "cat": "music",
    "name": "Apple Music",
    "badge": "Individual",
    "letter": "♪",
    "color": "#D81B47",
    "tag": "",
    "description": "Turkey region official plan.",
    "note": "",
    "plans": [
      {
        "duration": "3 Months",
        "price": "40,000"
      },
      {
        "duration": "6 Months",
        "price": "72,000"
      },
      {
        "duration": "12 Months",
        "price": "120,000"
      }
    ],
    "sort": 100,
    "active": true
  },
  {
    "id": "tidal",
    "cat": "music",
    "name": "Tidal",
    "badge": "Hi-Fi Quality",
    "letter": "T",
    "color": "#111111",
    "tag": "",
    "description": "Master quality audio for audiophiles.",
    "note": "ဒီဘက်ကပေးတဲ့အကောင့်ဖြင့်ရရှိမှာဖြစ်ပြီး Password ချိန်းပြီးအသုံးပြုနိုင်ပါသည်",
    "plans": [
      {
        "duration": "3 Months",
        "price": "19,000"
      }
    ],
    "sort": 110,
    "active": true
  },
  {
    "id": "express-vpn",
    "cat": "vpn",
    "name": "ExpressVPN",
    "badge": "High Speed",
    "letter": "E",
    "color": "#DA3940",
    "tag": "",
    "description": "Lightning-fast speeds, 160+ server locations.",
    "note": "One Device ပဲ၀င်ရောက်အသုံးပြုပေးရပါမည်။",
    "plans": [
      {
        "duration": "1 Month",
        "price": "5,000"
      },
      {
        "duration": "3 Months",
        "price": "12,000"
      }
    ],
    "sort": 120,
    "active": true
  },
  {
    "id": "ipvanish",
    "cat": "vpn",
    "name": "IPVanish VPN",
    "badge": "Stable Connection",
    "letter": "I",
    "color": "#3A7D44",
    "tag": "",
    "description": "Secure and private browsing with dedicated servers.",
    "note": "One Device ပဲ၀င်ရောက်အသုံးပြုပေးရပါမည်။",
    "plans": [
      {
        "duration": "6 Months",
        "price": "19,900"
      }
    ],
    "sort": 130,
    "active": true
  },
  {
    "id": "icloud-storage",
    "cat": "cloud",
    "name": "iCloud",
    "badge": "50 GB Plan",
    "letter": "☁",
    "color": "#3693F3",
    "tag": "",
    "description": "US region iCloud storage.",
    "note": "",
    "plans": [
      {
        "duration": "5 Months",
        "price": "36,500"
      },
      {
        "duration": "12 Months",
        "price": "86,000"
      }
    ],
    "sort": 140,
    "active": true
  },
  {
    "id": "icloud-200",
    "cat": "cloud",
    "name": "iCloud",
    "badge": "200 GB Plan",
    "letter": "☁",
    "color": "#1F6FD1",
    "tag": "",
    "description": "US region iCloud storage.",
    "note": "",
    "plans": [
      {
        "duration": "5 Months",
        "price": "95,000"
      },
      {
        "duration": "12 Months",
        "price": "225,000"
      }
    ],
    "sort": 150,
    "active": true
  },
  {
    "id": "canva",
    "cat": "creative",
    "name": "Canva Pro",
    "badge": "Full Access",
    "letter": "C",
    "color": "#7D2AE8",
    "tag": "",
    "description": "ကိုယ်ပိုင်မေးလ်ဖြင့်ရရှိမှာဖြစ်ပြီး Private Account ဖြစ်ပါတယ်။",
    "note": "",
    "plans": [
      {
        "duration": "12 Months",
        "price": "27,000"
      }
    ],
    "sort": 160,
    "active": true
  },
  {
    "id": "capcut",
    "cat": "creative",
    "name": "CapCut Pro",
    "badge": "Pro Edition",
    "letter": "✂",
    "color": "#000000",
    "tag": "DEAL",
    "description": "ဒီဘက်ကပေးတဲ့မေးလ်ဖြင့်ရရှိမှာဖြစ်ပြီး Private Account ဖြစ်ပါတယ်။",
    "note": "",
    "plans": [
      {
        "duration": "1 Month",
        "price": "26,000"
      }
    ],
    "sort": 170,
    "active": true
  }
];
