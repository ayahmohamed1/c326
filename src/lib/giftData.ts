// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The first birthday message (supports \n for line breaks)
  message2?: string;      // The second message before the second song
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color
  photos?: string[];      // Optional: list of photos for the memories screen
  passcode?: string;      // Optional: password protection for the gift
  songTitle?: string;     // Title of the song on the music player
  songArtist?: string;    // Artist of the song
  songCover?: string;     // Cover image for the song card
  songSrc?: string;       // Audio file path
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const giftData: Record<string, GiftData> = {

  // ----------------------------------------------------------
  // CUSTOMER: Ayah & وليدك
  // Link: yourdomain.com/gift/ayah or yourdomain.com/gift/aya
  // ----------------------------------------------------------
  aya: {
    name: "",                                        // اسم مستلم الهدية
    senderName: "",                                 // التوقيع في آخر الرسالة (اختياري)
    envelopeImage: "/images/envelope-aya.png",           // صورة الظرف
    birthdayImage: "/images/birthday-aya.png",           // صورة الهدية النهائية
    accentColor: "#9ca3af",                              // اللون الرصاصي
    musicUrl: "",                                        // رابط الموسيقى هنا
    passcode: "Love",                                    // الباسورد لفتح الهدية
    photos: [
      "/images/pic1.jpg",
      "/images/pic2.jpg",
      "/images/pic3.jpg",
      "/images/pic4.jpg"
    ],
    songTitle: "Our Special Song",                       // اسم الأغنية
    songArtist: "For You",                               // اسم المغنية / الفنان
    songCover: "/images/pic5.jpg",                       // صورة غلاف الأغنية
    songSrc: "/audio/song.mp3",                          // مسار ملف الأغنية
    // الرسالة
    message: `I am incredibly lucky to have you in my life and I love you more than words can ever express You are the most important person in my entire life I know I have hurt you many times and I never meant to but I have never loved anyone in my life the way I love you I have imagined my entire future with you and you are the only person I want to share the rest of my life with You are the most beautiful girl my eyes have ever seen I am truly sorry for everything that has ever gone wrong between us and I promise to always make it up to you and give you all the love and happiness you deserve I love you so much Roudy ❣️❣️❣️❣️❣️❣️`,
  },
  ayah: {
    name: "you",
    senderName: "",
    envelopeImage: "/images/envelope-aya.png",
    birthdayImage: "/images/birthday-aya.png",
    accentColor: "#9ca3af",
    musicUrl: "",
    passcode: "Love",
    photos: [
      "/images/pic1.jpg",
      "/images/pic2.jpg",
      "/images/pic3.jpg",
      "/images/pic4.jpg"
    ],
    songTitle: "Our Special Song",
    songArtist: "For You",
    songCover: "/images/pic5.jpg",
    songSrc: "/audio/song.mp3",
    message: `I am incredibly lucky to have you in my life and I love you more than words can ever express You are the most important person in my entire life I know I have hurt you many times and I never meant to but I have never loved anyone in my life the way I love you I have imagined my entire future with you and you are the only person I want to share the rest of my life with You are the most beautiful girl my eyes have ever seen I am truly sorry for everything that has ever gone wrong between us and I promise to always make it up to you and give you all the love and happiness you deserve I love you so much Roudy ❣️❣️❣️❣️❣️❣️`,
  },

};

export default giftData;
