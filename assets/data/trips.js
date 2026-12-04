const DAYS = [
  {
    day: 1,
    date: "Fri Dec 25",
    title: "Chennai → Bengaluru",
    tag: "🎄 Christmas",
    km: 345,
    hrs: "6-7h",
    color: "#ff6b35",
    via: ["Ambur", "Krishnagiri"],
    coords: [
      [13.08, 80.27],
      [13.0, 80.1],
      [12.95, 79.94],
      [12.97, 79.72],
      [12.78, 79.32],
      [12.63, 78.73],
      [12.52, 78.21],
      [12.73, 77.82],
      [12.97, 77.59]
    ],
    pins: [
      { ll: [13.08, 80.27], e: "🏁", t: "Chennai – Start" },
      { ll: [12.97, 79.72], e: "🍳", t: "Ambur – Breakfast" },
      { ll: [12.52, 78.21], e: "☕", t: "Krishnagiri – Tea" },
      { ll: [12.97, 77.59], e: "🏨", t: "Bengaluru – Stay" }
    ],
    schedule: [
      { t: "05:00", w: "Start from Chennai", tag: "ride" },
      { t: "08:00", w: "Ambur – Star Biryani breakfast", tag: "food" },
      { t: "10:30", w: "Krishnagiri – tea break", tag: "food" },
      { t: "12:30", w: "Reach Bengaluru, check in", tag: "stay" },
      { t: "Evening", w: "Christmas night – explore Church St / Brigade Rd", tag: "activity" }
    ],
    food: [
      "Ambur – Star Biryani (mutton biryani)",
      "Krishnagiri – filter coffee + snacks",
      "Bengaluru – Church St / Koramangala dinner"
    ],
    stay: "Bengaluru",
    bookings: [{ id: "b1-stay", label: "Bengaluru Stay (Night 1)", name: "", ref: "", ok: false }],
    gmaps:
      "https://www.google.com/maps/dir/Chennai/Ambur,+Tamil+Nadu/Krishnagiri,+Tamil+Nadu/Bengaluru"
  },
  {
    day: 2,
    date: "Sat Dec 26",
    title: "Bengaluru → Madikeri",
    tag: "Coorg Entry",
    km: 260,
    hrs: "5-6h",
    color: "#ffd166",
    via: ["Maddur", "Bylakuppe"],
    coords: [
      [12.97, 77.59],
      [12.8, 77.28],
      [12.58, 77.05],
      [12.45, 76.8],
      [12.3, 76.65],
      [12.09, 76.39],
      [12.16, 76.1],
      [12.26, 75.9],
      [12.42, 75.74]
    ],
    pins: [
      { ll: [12.97, 77.59], e: "🏁", t: "Bengaluru – Start" },
      { ll: [12.58, 77.05], e: "🥟", t: "Maddur – Maddur Vade" },
      { ll: [12.09, 76.39], e: "🏯", t: "Bylakuppe – Tibetan Lunch" },
      { ll: [12.42, 75.74], e: "🏨", t: "Madikeri – Stay" }
    ],
    schedule: [
      { t: "08:30", w: "Leave Bengaluru", tag: "ride" },
      { t: "10:00", w: "Maddur – famous Maddur Vade stop", tag: "food" },
      { t: "12:30", w: "Bylakuppe – Tibetan monastery + momos lunch", tag: "food" },
      { t: "15:00", w: "Reach Madikeri, check in", tag: "stay" },
      { t: "17:30", w: "Raja's Seat sunset viewpoint (optional)", tag: "activity" },
      { t: "20:00", w: "Madikeri town dinner – Coorg chicken curry", tag: "food" }
    ],
    food: [
      "Maddur – Maddur Vade at highway stop",
      "Bylakuppe – Tibetan momos & thukpa",
      "Madikeri – Coorg chicken curry, akki roti"
    ],
    stay: "Madikeri",
    bookings: [
      { id: "b2-stay", label: "Madikeri Stay (Night 2 & 3)", name: "", ref: "", ok: false }
    ],
    gmaps:
      "https://www.google.com/maps/dir/Bengaluru/Maddur,+Karnataka/Bylakuppe,+Karnataka/Madikeri,+Karnataka"
  },
  {
    day: 3,
    date: "Sun Dec 27",
    title: "Coorg Explorer",
    tag: "No Luggage Day",
    km: 130,
    hrs: "3-4h riding",
    color: "#06d6a0",
    via: ["Mandalpatti", "Dubare"],
    coords: [
      [12.42, 75.74],
      [12.38, 75.65],
      [12.42, 75.68],
      [12.48, 75.98],
      [12.42, 75.74]
    ],
    pins: [
      { ll: [12.42, 75.74], e: "🏨", t: "Madikeri – Base" },
      { ll: [12.38, 75.65], e: "⛰️", t: "Mandalpatti – Jeep Ride" },
      { ll: [12.48, 75.98], e: "🚣", t: "Dubare – Rafting" },
      { ll: [12.42, 75.68], e: "🌊", t: "Abbey Falls" }
    ],
    schedule: [
      { t: "08:00", w: "Breakfast at stay", tag: "food" },
      { t: "09:00", w: "Mandalpatti jeep ride – misty peaks", tag: "activity" },
      { t: "11:30", w: "Abbey Falls – quick stop", tag: "activity" },
      { t: "13:00", w: "Lunch in Madikeri / Kushalnagar", tag: "food" },
      { t: "14:30", w: "Dubare elephant camp – rafting on Kaveri", tag: "activity" },
      { t: "17:00", w: "Back to Madikeri", tag: "ride" },
      { t: "20:00", w: "Bonfire + dinner at homestay", tag: "stay" }
    ],
    food: [
      "Homestay breakfast",
      "Kushalnagar lunch – local Coorg cuisine",
      "Homestay dinner + bonfire"
    ],
    stay: "Madikeri (same room)",
    bookings: [{ id: "b3-raft", label: "Dubare Rafting (Dec 27)", name: "", ref: "", ok: false }],
    gmaps:
      "https://www.google.com/maps/dir/Madikeri/Mandalpatti+Viewpoint/Abbey+Falls/Dubare+Elephant+Camp/Madikeri"
  },
  {
    day: 4,
    date: "Mon Dec 28",
    title: "Madikeri → Mangaluru",
    tag: "🛣️ Sampaje Ghat",
    km: 140,
    hrs: "3-4h",
    color: "#118ab2",
    via: ["Sampaje", "Sullia", "Panambur"],
    coords: [
      [12.42, 75.74],
      [12.48, 75.65],
      [12.53, 75.58],
      [12.57, 75.56],
      [12.56, 75.39],
      [12.6, 75.2],
      [12.7, 75.0],
      [12.83, 74.84],
      [12.87, 74.8]
    ],
    pins: [
      { ll: [12.42, 75.74], e: "🏁", t: "Madikeri – Start" },
      { ll: [12.57, 75.56], e: "🛣️", t: "Sampaje Ghat" },
      { ll: [12.56, 75.39], e: "☕", t: "Sullia – Tea" },
      { ll: [12.87, 74.8], e: "🌅", t: "Panambur – Sunset" },
      { ll: [12.83, 74.84], e: "🏨", t: "Mangaluru – Stay" }
    ],
    schedule: [
      { t: "09:00", w: "Leave Madikeri – Sampaje Ghat starts", tag: "ride" },
      { t: "10:30", w: "Sampaje hairpins – photo stops", tag: "activity" },
      { t: "11:30", w: "Sullia – tea + snacks", tag: "food" },
      { t: "13:00", w: "Reach Mangaluru, check in", tag: "stay" },
      { t: "14:00", w: "Seafood lunch – Machali / Gajalee", tag: "food" },
      { t: "17:00", w: "Panambur Beach – sunset ride", tag: "activity" },
      { t: "20:00", w: "Dinner – fish thali / Mangalorean chicken ghee roast", tag: "food" }
    ],
    food: [
      "Sullia – filter coffee + banana chips",
      "Mangaluru – Machali seafood lunch",
      "Panambur area – fish thali / chicken ghee roast dinner"
    ],
    stay: "Mangaluru",
    bookings: [{ id: "b4-stay", label: "Mangaluru Stay (Night 4)", name: "", ref: "", ok: false }],
    gmaps: "https://www.google.com/maps/dir/Madikeri/Sampaje+Ghat/Sullia/Panambur+Beach/Mangaluru"
  },
  {
    day: 5,
    date: "Tue Dec 29",
    title: "Mangaluru → Sakleshpur",
    tag: "🛣️ Charmadi Ghat",
    km: 185,
    hrs: "4-5h",
    color: "#9b5de5",
    via: ["Ujire", "Charmadi", "Mudigere"],
    coords: [
      [12.87, 74.8],
      [12.9, 74.95],
      [12.95, 75.12],
      [13.0, 75.22],
      [13.08, 75.37],
      [13.1, 75.5],
      [13.12, 75.64],
      [13.05, 75.72],
      [12.94, 75.78]
    ],
    pins: [
      { ll: [12.87, 74.8], e: "🏁", t: "Mangaluru – Start" },
      { ll: [12.95, 75.12], e: "🍳", t: "Ujire – Breakfast" },
      { ll: [13.08, 75.37], e: "🛣️", t: "Charmadi Ghat" },
      { ll: [13.12, 75.64], e: "🍽️", t: "Mudigere – Lunch" },
      { ll: [12.94, 75.78], e: "🏨", t: "Sakleshpur – Stay" }
    ],
    schedule: [
      { t: "08:30", w: "Leave Mangaluru", tag: "ride" },
      { t: "09:30", w: "Ujire – breakfast stop", tag: "food" },
      { t: "10:30", w: "Charmadi Ghat – 30+ hairpins, dense forest", tag: "ride" },
      { t: "12:30", w: "Mudigere – lunch break", tag: "food" },
      { t: "14:30", w: "Reach Sakleshpur, check in", tag: "stay" },
      { t: "16:00", w: "Coffee estate walk / relax", tag: "activity" },
      { t: "20:00", w: "Dinner at homestay", tag: "food" }
    ],
    food: [
      "Ujire – South Indian breakfast",
      "Mudigere – local meals",
      "Sakleshpur – homestay dinner (estate food)"
    ],
    stay: "Sakleshpur",
    bookings: [
      { id: "b5-stay", label: "Sakleshpur Stay (Night 5 & 6)", name: "", ref: "", ok: false }
    ],
    gmaps:
      "https://www.google.com/maps/dir/Mangaluru/Ujire,+Karnataka/Charmadi+Ghat/Mudigere,+Karnataka/Sakleshpur,+Karnataka"
  },
  {
    day: 6,
    date: "Wed Dec 30",
    title: "Sakleshpur Explorer",
    tag: "No Luggage Day",
    km: 90,
    hrs: "2-3h riding",
    color: "#f15bb5",
    via: ["Manjarabad", "Bisle", "Hemavathi"],
    coords: [
      [12.94, 75.78],
      [12.92, 75.77],
      [12.72, 75.68],
      [12.85, 75.95],
      [12.94, 75.78]
    ],
    pins: [
      { ll: [12.94, 75.78], e: "🏨", t: "Sakleshpur – Base" },
      { ll: [12.92, 75.77], e: "🏰", t: "Manjarabad Fort" },
      { ll: [12.72, 75.68], e: "🌄", t: "Bisle Viewpoint" },
      { ll: [12.85, 75.95], e: "🌊", t: "Hemavathi Backwaters" }
    ],
    schedule: [
      { t: "08:00", w: "Breakfast at homestay", tag: "food" },
      { t: "09:00", w: "Manjarabad Fort – star-shaped Tipu fort", tag: "activity" },
      { t: "11:00", w: "Ride to Bisle – ghat road through forests", tag: "ride" },
      { t: "12:00", w: "Bisle Viewpoint – Western Ghats panorama", tag: "activity" },
      { t: "13:30", w: "Lunch en route", tag: "food" },
      { t: "15:00", w: "Hemavathi backwaters – chill", tag: "activity" },
      { t: "17:00", w: "Back to Sakleshpur", tag: "ride" },
      { t: "20:00", w: "Bonfire + dinner – pre-NYE vibes", tag: "stay" }
    ],
    food: ["Homestay breakfast", "Local lunch", "Homestay bonfire dinner"],
    stay: "Sakleshpur (same room)",
    bookings: [],
    gmaps:
      "https://www.google.com/maps/dir/Sakleshpur/Manjarabad+Fort/Bisle+Viewpoint/Hemavathi+Dam/Sakleshpur"
  },
  {
    day: 7,
    date: "Thu Dec 31",
    title: "Sakleshpur → Bengaluru",
    tag: "🎆 NYE",
    km: 225,
    hrs: "4-5h",
    color: "#ef476f",
    via: ["Hassan", "Kunigal"],
    coords: [
      [12.94, 75.78],
      [12.98, 75.95],
      [13.01, 76.1],
      [13.0, 76.4],
      [13.0, 76.7],
      [13.02, 77.04],
      [13.0, 77.3],
      [12.97, 77.59]
    ],
    pins: [
      { ll: [12.94, 75.78], e: "🏁", t: "Sakleshpur – Start" },
      { ll: [13.01, 76.1], e: "🍽️", t: "Hassan – Lunch" },
      { ll: [13.02, 77.04], e: "☕", t: "Kunigal – Tea" },
      { ll: [12.97, 77.59], e: "🎆", t: "Bengaluru – NYE" }
    ],
    schedule: [
      { t: "09:00", w: "Leave Sakleshpur", tag: "ride" },
      { t: "10:30", w: "Hassan – brunch stop", tag: "food" },
      { t: "13:00", w: "Kunigal – tea break", tag: "food" },
      { t: "15:00", w: "Reach Bengaluru, check in, freshen up", tag: "stay" },
      { t: "19:00", w: "NYE dinner – Indiranagar / Koramangala", tag: "food" },
      { t: "22:00", w: "NYE party – cabs only, no riding 🍻", tag: "activity" }
    ],
    food: ["Hassan – local meals / dosa", "Kunigal – filter coffee", "Bengaluru – NYE dinner out"],
    stay: "Bengaluru",
    bookings: [
      { id: "b7-stay", label: "Bengaluru Stay (Night 7)", name: "", ref: "", ok: false },
      { id: "b7-nye", label: "NYE Party / Dinner Reservation", name: "", ref: "", ok: false }
    ],
    gmaps:
      "https://www.google.com/maps/dir/Sakleshpur/Hassan,+Karnataka/Kunigal,+Karnataka/Bengaluru"
  },
  {
    day: 8,
    date: "Fri Jan 1",
    title: "Bengaluru → Chennai",
    tag: "🏠 Home",
    km: 345,
    hrs: "6-7h",
    color: "#aaa",
    via: ["Krishnagiri", "Ambur"],
    coords: [
      [12.97, 77.59],
      [12.73, 77.82],
      [12.52, 78.21],
      [12.63, 78.73],
      [12.78, 79.32],
      [12.97, 79.72],
      [13.0, 80.1],
      [13.08, 80.27]
    ],
    pins: [
      { ll: [12.97, 77.59], e: "🏁", t: "Bengaluru – Start" },
      { ll: [12.52, 78.21], e: "🍳", t: "Krishnagiri – Brunch" },
      { ll: [12.97, 79.72], e: "🍽️", t: "Ambur – Lunch" },
      { ll: [13.08, 80.27], e: "🏠", t: "Chennai – Home" }
    ],
    schedule: [
      { t: "08:00", w: "Leave Bengaluru (easy start, hangover recovery)", tag: "ride" },
      { t: "10:00", w: "Krishnagiri – brunch", tag: "food" },
      { t: "12:30", w: "Ambur – biryani lunch", tag: "food" },
      { t: "15:00", w: "Reach Chennai 🏠", tag: "stay" }
    ],
    food: ["Krishnagiri – brunch", "Ambur – mutton biryani for the road"],
    stay: "Home 🏠",
    bookings: [],
    gmaps:
      "https://www.google.com/maps/dir/Bengaluru/Krishnagiri,+Tamil+Nadu/Ambur,+Tamil+Nadu/Chennai"
  }
];

const MAP_EMBEDS = [
  {
    label: "Full Trip",
    routes: [
      {
        label: "Days 1–6 · Chennai to Sakleshpur",
        src: "https://www.google.com/maps/embed?pb=!1m52!1m12!1m3!1d800000!2d77.5!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m37!3e0!4m5!1s0x3a5265ea4f7d3361%3A0x6e61a70b6571e!2sChennai!3m2!1d13.0826802!2d80.2707184!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!4m5!1s0x3ba5398065640531%3A0x8e498d4696c1a3c8!2sBylakuppe!3m2!1d12.0944!2d76.3867!4m5!1s0x3ba4982b720be1c7%3A0x480de89b82498710!2sMadikeri!3m2!1d12.4209!2d75.7382!4m5!1s0x3ba35f26a9e6975f%3A0xa44087e28d16a!2sMangaluru!3m2!1d12.9141!2d74.856!4m5!1s0x3baf30d0f7c8419d%3A0x68e17f39effc7!2sSakleshpur!3m2!1d12.9405!2d75.7847!5e0!3m2!1sen!2sin!4v1"
      },
      {
        label: "Days 7–8 · Sakleshpur to Bengaluru to Chennai",
        src: "https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d600000!2d77.5!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e0!4m5!1s0x3baf30d0f7c8419d%3A0x68e17f39effc7!2sSakleshpur!3m2!1d12.9405!2d75.7847!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!4m5!1s0x3a5265ea4f7d3361%3A0x6e61a70b6571e!2sChennai!3m2!1d13.0826802!2d80.2707184!5e0!3m2!1sen!2sin!4v1"
      }
    ]
  },
  {
    label: "D1: CHE→BLR",
    src: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d500000!2d78.9!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3a5265ea4f7d3361%3A0x6e61a70b6571e!2sChennai!3m2!1d13.0826802!2d80.2707184!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D2: BLR→Madikeri",
    src: "https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d400000!2d76.5!3d12.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e0!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!4m5!1s0x3ba5398065640531%3A0x8e498d4696c1a3c8!2sBylakuppe!3m2!1d12.0944!2d76.3867!4m5!1s0x3ba4982b720be1c7%3A0x480de89b82498710!2sMadikeri!3m2!1d12.4209!2d75.7382!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D3: Coorg",
    src: "https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d100000!2d75.75!3d12.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e0!4m5!1s0x3ba4982b720be1c7%3A0x480de89b82498710!2sMadikeri!3m2!1d12.4209!2d75.7382!4m5!1s0x3ba4933e8c99b041%3A0x2e18a65d12527e82!2sMandalpatti+Viewpoint!3m2!1d12.3833!2d75.6505!4m5!1s0x3ba503e1a1424b35%3A0xe5a3e7a158cf7cae!2sDubare+Elephant+Camp!3m2!1d12.4537!2d75.9709!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D4: Sampaje",
    src: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d200000!2d75.3!3d12.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3ba4982b720be1c7%3A0x480de89b82498710!2sMadikeri!3m2!1d12.4209!2d75.7382!4m5!1s0x3ba35f26a9e6975f%3A0xa44087e28d16a!2sMangaluru!3m2!1d12.9141!2d74.856!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D5: Charmadi",
    src: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d200000!2d75.3!3d12.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3ba35f26a9e6975f%3A0xa44087e28d16a!2sMangaluru!3m2!1d12.9141!2d74.856!4m5!1s0x3baf30d0f7c8419d%3A0x68e17f39effc7!2sSakleshpur!3m2!1d12.9405!2d75.7847!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D6: Sakleshpur",
    src: "https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d100000!2d75.75!3d12.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e0!4m5!1s0x3baf30d0f7c8419d%3A0x68e17f39effc7!2sSakleshpur!3m2!1d12.9405!2d75.7847!4m5!1s0x3baf2e4fc97a8639%3A0xbff3b2f789e4a68c!2sManjarabad+Fort!3m2!1d12.9221!2d75.7682!4m5!1s0x3ba51b6ed18e17bb%3A0x5cd0cbb33b4fa0d7!2sBisle+Ghat+Viewpoint!3m2!1d12.7148!2d75.6826!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D7: NYE→BLR",
    src: "https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d300000!2d76.6!3d12.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e0!4m5!1s0x3baf30d0f7c8419d%3A0x68e17f39effc7!2sSakleshpur!3m2!1d12.9405!2d75.7847!4m5!1s0x3bae4e4cfae88eef%3A0x374f288085a04f59!2sHassan!3m2!1d13.0068!2d76.0996!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D8: BLR→CHE",
    src: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d500000!2d78.9!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!4m5!1s0x3a5265ea4f7d3361%3A0x6e61a70b6571e!2sChennai!3m2!1d13.0826802!2d80.2707184!5e0!3m2!1sen!2sin!4v1"
  }
];

const CHECKS = [
  "Helmet (ISI) + visor",
  "Riding jacket + knee guards",
  "Riding gloves",
  "Rain coat / poncho",
  "Bungee cords / straps",
  "Tank bag / saddle bag",
  "Phone mount + charger",
  "Power bank (20000mAh)",
  "First aid kit",
  "Toolkit + puncture kit",
  "Spare key",
  "Documents (DL, RC, insurance)",
  "2 T-shirts + 1 shirt",
  "2 shorts / track pants",
  "Underwear + socks",
  "Flip flops",
  "Sunscreen + lip balm",
  "Sunglasses",
  "Torch / headlamp",
  "Bluetooth earpiece (for nav)",
  "Cash (₹5000+)",
  "UPI backup",
  "Cold cream / moisturizer",
  "Towel (quick dry)"
];

const waText = `🏍️ *COFFEE, COAST & CURVES* 🏍️
━━━━━━━━━━━━━━━━━━

📅 Dec 25 (Fri) → Jan 1 (Thu)
👥 4 Riders · ~1,720 km · 7 Nights
🛣️ Ghats: Sampaje + Charmadi + Bisle

*THE ROUTE:*
Chennai → Bengaluru → Bylakuppe → Madikeri → Sampaje → Mangaluru → Charmadi → Sakleshpur → Hassan → Bengaluru → Chennai

*DAY-WISE:*
D1 🎄 Chennai → Bengaluru (345 km)
D2 🏯 Bengaluru → Madikeri via Bylakuppe (260 km)
D3 ⛰️ Coorg: Mandalpatti + Dubare rafting (130 km)
D4 🛣️ Madikeri → Mangaluru via Sampaje (140 km)
D5 🛣️ Mangaluru → Sakleshpur via Charmadi (185 km)
D6 🏰 Sakleshpur: Fort + Bisle + Hemavathi (90 km)
D7 🎆 Sakleshpur → Bengaluru – NYE! (225 km)
D8 🏠 Bengaluru → Chennai (345 km)

*STAYS (7 Nights):*
🏨 Bengaluru × 2 (D1 + D7)
🏨 Madikeri × 2 (D2 + D3)
🏨 Mangaluru × 1 (D4)
🏨 Sakleshpur × 2 (D5 + D6)

*BOOK:*
🎟️ Dubare Rafting – Dec 27

No riding on NYE night 🍻🚕

LFG boys! 🔥`;

/*
 * Trip registry
 * -------------
 * The UI reads one normalized trip object instead of depending on the
 * individual constants above. Add future trips to this array using the same
 * shape, then change CURRENT_TRIP_ID when that trip becomes active.
 */
const TRIPS = [
  {
    id: "coffee-coast-curves-2026",
    status: "current",
    title: "Coffee, Coast & Curves",
    tagline: "Take the long road. Stop for coffee.",
    dates: {
      start: "2026-12-25",
      end: "2027-01-01",
      label: "Dec 25 – Jan 1"
    },
    origin: "Chennai",
    destination: "Chennai",
    metrics: {
      distanceKm: 1720,
      days: 8,
      nights: 7,
      riders: 4,
      bikes: 4,
      ghats: 3
    },
    budget: {
      defaultMileage: 35,
      petrolPrice: 102,
      stayPerNight: 2500,
      foodPerDayPerPerson: 800
    },
    bikes: [
      { name: "KTM Duke 390", mileage: 22 },
      { name: "Kawasaki Ninja 300", mileage: 22 },
      { name: "Honda CB300F", mileage: 30 },
      { name: "Royal Enfield Himalayan 411", mileage: 30 }
    ],
    days: DAYS,
    maps: MAP_EMBEDS,
    checklist: CHECKS,
    shareText: waText
  }
];

const CURRENT_TRIP_ID = "coffee-coast-curves-2026";
const currentTrip = TRIPS.find((trip) => trip.id === CURRENT_TRIP_ID);

if (!currentTrip) {
  throw new Error(`Trip "${CURRENT_TRIP_ID}" was not found in TRIPS.`);
}
