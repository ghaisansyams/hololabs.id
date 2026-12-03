/**
 * The show as presented on hololabs.id: Registrasi first, then seven numbered
 * chapters ("babak"). Editable from the CMS (Konten Website -> Perjalanan); the
 * built-in photography of each chapter is fixed in code (see
 * components/home/experience-stage.tsx).
 */
export interface ExperienceStep {
  /** Chapter name, shown on the timeline and as the heading (e.g. "Video Projection Mapping"). */
  mood: string;
  /** Line under the heading (e.g. "Perkenalan Masuk Dunia Imersif"). */
  title: string;
  description: string;
  minutes: string;
  /** What the guest goes through, in order; shown as a little flow under the text. */
  flow: string[];
  /**
   * Photo shown with the chapter (a path in /public or an upload "/media/<id>").
   * "" keeps the built-in picture of the chapter (the AI assistant screen of Holo-Medis is drawn, not a photo).
   */
  image: string;
}

/*
 * Registrasi plus the seven chapters, in the order of the show (the "HoloLabs
 * Web Flow" list from the client). Video Projection Mapping, Holo-Medis, 3D
 * Printing and the DJ chapter reuse the texts of the HOLOLABS company profile;
 * the others are dummy wording and dummy photos until the client replaces them
 * from the CMS.
 */
export const experienceSteps: ExperienceStep[] = [
  {
    mood: "Registrasi",
    title: "Selamat Datang di HOLOLABS",
    description:
      "Kedatanganmu dimulai di pintu utama. Tunjukkan e-tiket ber-QR kepada petugas untuk check in, lalu kamu diarahkan masuk ke aula dan duduk di kursi sesuai nomor di tiketmu.",
    minutes: "",
    flow: ["Datang", "Scan QR", "Check in", "Masuk aula"],
    image: "/showroom/13.jpg",
  },
  {
    mood: "Video Projection Mapping",
    title: "Perkenalan Masuk Dunia Imersif",
    description:
      "Pertunjukan dibuka dengan proyeksi video yang dipetakan ke dinding aula dan membawamu mengikuti cerita visual tentang perjalanan hidup. Proyeksi di sekeliling ruangan, suara, dan tata cahaya bergerak bersama, jadi kamu ikut berada di dalam ceritanya.",
    minutes: "±15 menit",
    flow: ["Lihat", "Dengar", "Masuk ke cerita", "Rasakan"],
    image: "/experience/journey-of-life.jpg",
  },
  {
    mood: "Metahuman AI Assistant",
    title: "AI Assistant yang Hidup",
    description:
      "Kenalan dengan asisten AI berwujud manusia digital. Ia mendengar suaramu, menjawab pertanyaanmu, dan menanggapi dengan ekspresi dan gerakan, jadi mengobrol dengannya terasa seperti bertemu seseorang.",
    minutes: "",
    flow: [],
    image: "/experience/metahuman.jpg",
  },
  {
    mood: "Holo-Zero",
    title: "Menuju Rumah Pintar",
    description:
      "Lihat gambaran rumah masa depan lewat teknologi holografik. Dari satu antarmuka kamu mengatur lampu, suhu ruangan, keamanan, hiburan, dan suasana rumah, lalu melihat sendiri bagaimana semuanya merespons perintahmu.",
    minutes: "",
    flow: [],
    image: "/experience/smarthome.jpg",
  },
  {
    mood: "Holo-Medis",
    title: "Konsul Kesehatan, Gratis, Kapan Saja",
    description:
      "Asisten Kesehatan AI siap diajak berkonsultasi tanpa biaya dan kapan saja. Ceritakan keluhanmu lewat suara, dan asisten virtual berwujud avatar 3D ini mendengarkan, menjawab, lalu membantu mencatatnya sebelum kamu bertemu dokter.",
    minutes: "±15 menit",
    flow: ["Tanya", "Bicara", "Interaksi", "Temukan"],
    image: "",
  },
  {
    mood: "AI Command Center",
    title: "Ruang Kontrolmu Semakin Pintar",
    description:
      "Masuk ke ruang kendali yang kini dibantu AI. Dinding LED dari 8 TV dalam dua baris menampilkan konten visual, dan AI membantu memantau serta mengelolanya dari meja kerja panjang di tengah ruangan.",
    minutes: "",
    flow: [],
    image: "/showroom/40.jpg",
  },
  {
    mood: "3D Printing Showcase & Souvenir",
    title: "Ciptakan Karya, Wujudkan Imaji",
    description:
      "Dari dunia digital kembali ke dunia fisik. Kamu mengubah sebuah desain 3D sesuai seleramu, melihat printer membangunnya lapis demi lapis, lalu membawa pulang hasilnya sebagai suvenir.",
    minutes: "±15 menit",
    flow: ["Ide", "Desain 3D", "Kustomisasi", "Cetak", "Bawa pulang"],
    image: "/experience/print3d.jpg",
  },
  {
    mood: "Interactive DJ Visual Performance",
    title: "Rasakan Irama Diiringi Visual yang Hidup",
    description:
      "Musik dari DJ menjadi pemicu visual. Musik latar, proyeksi, dan visual yang bereaksi pada suara bertemu dalam satu pertunjukan langsung, dan visual di layar ikut bergerak mengikuti ketukan dan gerakan penonton. Di babak ini kamu ikut jadi bagian dari pertunjukan.",
    minutes: "±15 menit",
    flow: ["Musik", "Visual", "Interaksi", "Jadi bagian pertunjukan"],
    image: "/experience/dj.jpg",
  },
];

export interface VisitFact {
  value: string;
  label: string;
}

export const visitStats: VisitFact[] = [
  { value: "90'", label: "satu perjalanan utuh" },
  { value: "7", label: "babak pengalaman" },
  { value: "18", label: "kursi per pertunjukan" },
  { value: "Rp 100 rb", label: "per orang" },
];
