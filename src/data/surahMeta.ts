export interface SurahMeta {
  number: number;
  name: string;
  arabic: string;
  meaning: string;
  ayahs: number;
  revelation: 'Makkiyah' | 'Madaniyah';
  page: number;
}

export const JUZ_START_PAGES: { juz: number; page: number; label: string }[] = [
  { juz: 1, page: 1, label: 'Al-Fatihah 1' },
  { juz: 2, page: 22, label: 'Al-Baqarah 142' },
  { juz: 3, page: 42, label: 'Al-Baqarah 253' },
  { juz: 4, page: 62, label: 'Ali \'Imran 93' },
  { juz: 5, page: 82, label: 'An-Nisa\' 24' },
  { juz: 6, page: 102, label: 'An-Nisa\' 148' },
  { juz: 7, page: 121, label: 'Al-Ma\'idah 82' },
  { juz: 8, page: 142, label: 'Al-An\'am 111' },
  { juz: 9, page: 162, label: 'Al-A\'raf 88' },
  { juz: 10, page: 182, label: 'Al-Anfal 41' },
  { juz: 11, page: 201, label: 'At-Tawbah 93' },
  { juz: 12, page: 222, label: 'Hud 6' },
  { juz: 13, page: 242, label: 'Yusuf 53' },
  { juz: 14, page: 262, label: 'Al-Hijr 1' },
  { juz: 15, page: 282, label: 'Al-Isra\' 1' },
  { juz: 16, page: 302, label: 'Al-Kahf 75' },
  { juz: 17, page: 322, label: 'Al-Anbiya\' 1' },
  { juz: 18, page: 342, label: 'Al-Mu\'minun 1' },
  { juz: 19, page: 362, label: 'Al-Furqan 21' },
  { juz: 20, page: 382, label: 'An-Naml 56' },
  { juz: 21, page: 402, label: 'Al-\'Ankabut 46' },
  { juz: 22, page: 422, label: 'Al-Ahzab 31' },
  { juz: 23, page: 442, label: 'Ya Sin 28' },
  { juz: 24, page: 462, label: 'Az-Zumar 32' },
  { juz: 25, page: 482, label: 'Fussilat 47' },
  { juz: 26, page: 502, label: 'Al-Ahqaf 1' },
  { juz: 27, page: 522, label: 'Adz-Dzariyat 31' },
  { juz: 28, page: 542, label: 'Al-Mujadalah 1' },
  { juz: 29, page: 562, label: 'Al-Mulk 1' },
  { juz: 30, page: 582, label: 'An-Naba\' 1' },
];

export const SURAH_META: SurahMeta[] = [
  { number: 1, name: 'Al-Fatihah', arabic: 'الفاتحة', meaning: 'Pembukaan', ayahs: 7, revelation: 'Makkiyah', page: 1 },
  { number: 2, name: 'Al-Baqarah', arabic: 'البقرة', meaning: 'Sapi Betina', ayahs: 286, revelation: 'Madaniyah', page: 2 },
  { number: 3, name: 'Ali \'Imran', arabic: 'آل عمران', meaning: 'Keluarga Imran', ayahs: 200, revelation: 'Madaniyah', page: 50 },
  { number: 4, name: 'An-Nisa\'', arabic: 'النساء', meaning: 'Wanita', ayahs: 176, revelation: 'Madaniyah', page: 77 },
  { number: 5, name: 'Al-Ma\'idah', arabic: 'المائدة', meaning: 'Jamuan', ayahs: 120, revelation: 'Madaniyah', page: 106 },
  { number: 6, name: 'Al-An\'am', arabic: 'الأنعام', meaning: 'Binatang Ternak', ayahs: 165, revelation: 'Makkiyah', page: 128 },
  { number: 7, name: 'Al-A\'raf', arabic: 'الأعراف', meaning: 'Tempat Tertinggi', ayahs: 206, revelation: 'Makkiyah', page: 151 },
  { number: 8, name: 'Al-Anfal', arabic: 'الأنفال', meaning: 'Rampasan Perang', ayahs: 75, revelation: 'Madaniyah', page: 177 },
  { number: 9, name: 'At-Tawbah', arabic: 'التوبة', meaning: 'Pengampunan', ayahs: 129, revelation: 'Madaniyah', page: 187 },
  { number: 10, name: 'Yunus', arabic: 'يونس', meaning: 'Nabi Yunus', ayahs: 109, revelation: 'Makkiyah', page: 208 },
  { number: 11, name: 'Hud', arabic: 'هود', meaning: 'Nabi Hud', ayahs: 123, revelation: 'Makkiyah', page: 221 },
  { number: 12, name: 'Yusuf', arabic: 'يوسف', meaning: 'Nabi Yusuf', ayahs: 111, revelation: 'Makkiyah', page: 235 },
  { number: 13, name: 'Ar-Ra\'d', arabic: 'الرعد', meaning: 'Guruh', ayahs: 43, revelation: 'Madaniyah', page: 249 },
  { number: 14, name: 'Ibrahim', arabic: 'إبراهيم', meaning: 'Nabi Ibrahim', ayahs: 52, revelation: 'Makkiyah', page: 255 },
  { number: 15, name: 'Al-Hijr', arabic: 'الحجر', meaning: 'Gunung Al-Hijr', ayahs: 99, revelation: 'Makkiyah', page: 262 },
  { number: 16, name: 'An-Nahl', arabic: 'النحل', meaning: 'Lebah', ayahs: 128, revelation: 'Makkiyah', page: 267 },
  { number: 17, name: 'Al-Isra\'', arabic: 'الإسراء', meaning: 'Perjalanan Malam', ayahs: 111, revelation: 'Makkiyah', page: 282 },
  { number: 18, name: 'Al-Kahf', arabic: 'الكهف', meaning: 'Penghuni Gua', ayahs: 110, revelation: 'Makkiyah', page: 293 },
  { number: 19, name: 'Maryam', arabic: 'مريم', meaning: 'Maryam', ayahs: 98, revelation: 'Makkiyah', page: 305 },
  { number: 20, name: 'Taha', arabic: 'طه', meaning: 'Taha', ayahs: 135, revelation: 'Makkiyah', page: 312 },
  { number: 21, name: 'Al-Anbiya\'', arabic: 'الأنبياء', meaning: 'Para Nabi', ayahs: 112, revelation: 'Makkiyah', page: 322 },
  { number: 22, name: 'Al-Hajj', arabic: 'الحج', meaning: 'Haji', ayahs: 78, revelation: 'Madaniyah', page: 332 },
  { number: 23, name: 'Al-Mu\'minun', arabic: 'المؤمنون', meaning: 'Orang Mukmin', ayahs: 118, revelation: 'Makkiyah', page: 342 },
  { number: 24, name: 'An-Nur', arabic: 'النور', meaning: 'Cahaya', ayahs: 64, revelation: 'Madaniyah', page: 350 },
  { number: 25, name: 'Al-Furqan', arabic: 'الفرقان', meaning: 'Pembeda', ayahs: 77, revelation: 'Makkiyah', page: 359 },
  { number: 26, name: 'Asy-Syu\'ara\'', arabic: 'الشعراء', meaning: 'Penyair', ayahs: 227, revelation: 'Makkiyah', page: 367 },
  { number: 27, name: 'An-Naml', arabic: 'النمل', meaning: 'Semut', ayahs: 93, revelation: 'Makkiyah', page: 377 },
  { number: 28, name: 'Al-Qasas', arabic: 'القصص', meaning: 'Kisah-Kisah', ayahs: 88, revelation: 'Makkiyah', page: 385 },
  { number: 29, name: 'Al-\'Ankabut', arabic: 'العنكبوت', meaning: 'Laba-Laba', ayahs: 69, revelation: 'Makkiyah', page: 396 },
  { number: 30, name: 'Ar-Rum', arabic: 'الروم', meaning: 'Bangsa Romawi', ayahs: 60, revelation: 'Makkiyah', page: 404 },
  { number: 31, name: 'Luqman', arabic: 'لقمان', meaning: 'Luqman', ayahs: 34, revelation: 'Makkiyah', page: 411 },
  { number: 32, name: 'As-Sajdah', arabic: 'السجدة', meaning: 'Sujud', ayahs: 30, revelation: 'Makkiyah', page: 415 },
  { number: 33, name: 'Al-Ahzab', arabic: 'الأحزاب', meaning: 'Golongan Bersekutu', ayahs: 73, revelation: 'Madaniyah', page: 418 },
  { number: 34, name: 'Saba\'', arabic: 'سبأ', meaning: 'Kaum Saba\'', ayahs: 54, revelation: 'Makkiyah', page: 428 },
  { number: 35, name: 'Fatir', arabic: 'فاطر', meaning: 'Pencipta', ayahs: 45, revelation: 'Makkiyah', page: 434 },
  { number: 36, name: 'Ya Sin', arabic: 'يس', meaning: 'Yasin', ayahs: 83, revelation: 'Makkiyah', page: 440 },
  { number: 37, name: 'As-Saffat', arabic: 'الصافات', meaning: 'Barisan-Barisan', ayahs: 182, revelation: 'Makkiyah', page: 446 },
  { number: 38, name: 'Sad', arabic: 'ص', meaning: 'Shad', ayahs: 88, revelation: 'Makkiyah', page: 453 },
  { number: 39, name: 'Az-Zumar', arabic: 'الزمر', meaning: 'Rombongan', ayahs: 75, revelation: 'Makkiyah', page: 458 },
  { number: 40, name: 'Ghafir', arabic: 'غافر', meaning: 'Yang Mengampuni', ayahs: 85, revelation: 'Makkiyah', page: 467 },
  { number: 41, name: 'Fussilat', arabic: 'فصلت', meaning: 'Yang Dijelaskan', ayahs: 54, revelation: 'Makkiyah', page: 477 },
  { number: 42, name: 'Asy-Syura', arabic: 'الشورى', meaning: 'Musyawarah', ayahs: 53, revelation: 'Makkiyah', page: 483 },
  { number: 43, name: 'Az-Zukhruf', arabic: 'الزخرف', meaning: 'Perhiasan', ayahs: 89, revelation: 'Makkiyah', page: 489 },
  { number: 44, name: 'Ad-Dukhan', arabic: 'الدخان', meaning: 'Kabut', ayahs: 59, revelation: 'Makkiyah', page: 496 },
  { number: 45, name: 'Al-Jasiyah', arabic: 'الجاثية', meaning: 'Yang Berlutut', ayahs: 37, revelation: 'Makkiyah', page: 499 },
  { number: 46, name: 'Al-Ahqaf', arabic: 'الأحقاف', meaning: 'Bukit Pasir', ayahs: 35, revelation: 'Makkiyah', page: 502 },
  { number: 47, name: 'Muhammad', arabic: 'محمد', meaning: 'Nabi Muhammad', ayahs: 38, revelation: 'Madaniyah', page: 507 },
  { number: 48, name: 'Al-Fath', arabic: 'الفتح', meaning: 'Kemenangan', ayahs: 29, revelation: 'Madaniyah', page: 511 },
  { number: 49, name: 'Al-Hujurat', arabic: 'الحجرات', meaning: 'Kamar-Kamar', ayahs: 18, revelation: 'Madaniyah', page: 515 },
  { number: 50, name: 'Qaf', arabic: 'ق', meaning: 'Qaf', ayahs: 45, revelation: 'Makkiyah', page: 518 },
  { number: 51, name: 'Adz-Dzariyat', arabic: 'الذاريات', meaning: 'Angin yang Menerbangkan', ayahs: 60, revelation: 'Makkiyah', page: 520 },
  { number: 52, name: 'At-Tur', arabic: 'الطور', meaning: 'Bukit Tursina', ayahs: 49, revelation: 'Makkiyah', page: 523 },
  { number: 53, name: 'An-Najm', arabic: 'النجم', meaning: 'Bintang', ayahs: 62, revelation: 'Makkiyah', page: 526 },
  { number: 54, name: 'Al-Qamar', arabic: 'القمر', meaning: 'Bulan', ayahs: 55, revelation: 'Makkiyah', page: 528 },
  { number: 55, name: 'Ar-Rahman', arabic: 'الرحمن', meaning: 'Yang Maha Pemurah', ayahs: 78, revelation: 'Madaniyah', page: 531 },
  { number: 56, name: 'Al-Waqi\'ah', arabic: 'الواقعة', meaning: 'Hari Kiamat', ayahs: 96, revelation: 'Makkiyah', page: 534 },
  { number: 57, name: 'Al-Hadid', arabic: 'الحديد', meaning: 'Besi', ayahs: 29, revelation: 'Madaniyah', page: 537 },
  { number: 58, name: 'Al-Mujadalah', arabic: 'المجادلة', meaning: 'Wanita yang Mengajukan Gugatan', ayahs: 22, revelation: 'Madaniyah', page: 542 },
  { number: 59, name: 'Al-Hasyr', arabic: 'الحشر', meaning: 'Pengusiran', ayahs: 24, revelation: 'Madaniyah', page: 545 },
  { number: 60, name: 'Al-Mumtahanah', arabic: 'الممتحنة', meaning: 'Wanita yang Diuji', ayahs: 13, revelation: 'Madaniyah', page: 549 },
  { number: 61, name: 'As-Saff', arabic: 'الصف', meaning: 'Barisan', ayahs: 14, revelation: 'Madaniyah', page: 551 },
  { number: 62, name: 'Al-Jumu\'ah', arabic: 'الجمعة', meaning: 'Hari Jumat', ayahs: 11, revelation: 'Madaniyah', page: 553 },
  { number: 63, name: 'Al-Munafiqun', arabic: 'المنافقون', meaning: 'Orang Munafik', ayahs: 11, revelation: 'Madaniyah', page: 554 },
  { number: 64, name: 'At-Taghabun', arabic: 'التغابن', meaning: 'Hari Ditampakkan Kesalahan', ayahs: 18, revelation: 'Madaniyah', page: 556 },
  { number: 65, name: 'At-Talaq', arabic: 'الطلاق', meaning: 'Talak', ayahs: 12, revelation: 'Madaniyah', page: 558 },
  { number: 66, name: 'At-Tahrim', arabic: 'التحريم', meaning: 'Mengharamkan', ayahs: 12, revelation: 'Madaniyah', page: 560 },
  { number: 67, name: 'Al-Mulk', arabic: 'الملك', meaning: 'Kerajaan', ayahs: 30, revelation: 'Makkiyah', page: 562 },
  { number: 68, name: 'Al-Qalam', arabic: 'القلم', meaning: 'Pena', ayahs: 52, revelation: 'Makkiyah', page: 564 },
  { number: 69, name: 'Al-Haqqah', arabic: 'الحاقة', meaning: 'Hari Kiamat', ayahs: 52, revelation: 'Makkiyah', page: 566 },
  { number: 70, name: 'Al-Ma\'arij', arabic: 'المعارج', meaning: 'Tempat Naik', ayahs: 44, revelation: 'Makkiyah', page: 568 },
  { number: 71, name: 'Nuh', arabic: 'نوح', meaning: 'Nabi Nuh', ayahs: 28, revelation: 'Makkiyah', page: 570 },
  { number: 72, name: 'Al-Jinn', arabic: 'الجن', meaning: 'Jin', ayahs: 28, revelation: 'Makkiyah', page: 572 },
  { number: 73, name: 'Al-Muzzammil', arabic: 'المزمل', meaning: 'Yang Berselimut', ayahs: 20, revelation: 'Makkiyah', page: 574 },
  { number: 74, name: 'Al-Muddassir', arabic: 'المدثر', meaning: 'Yang Berkemul', ayahs: 56, revelation: 'Makkiyah', page: 575 },
  { number: 75, name: 'Al-Qiyamah', arabic: 'القيامة', meaning: 'Hari Kiamat', ayahs: 40, revelation: 'Makkiyah', page: 577 },
  { number: 76, name: 'Al-Insan', arabic: 'الإنسان', meaning: 'Manusia', ayahs: 31, revelation: 'Madaniyah', page: 578 },
  { number: 77, name: 'Al-Mursalat', arabic: 'المرسلات', meaning: 'Malaikat yang Diutus', ayahs: 50, revelation: 'Makkiyah', page: 580 },
  { number: 78, name: 'An-Naba\'', arabic: 'النبأ', meaning: 'Berita Besar', ayahs: 40, revelation: 'Makkiyah', page: 582 },
  { number: 79, name: 'An-Nazi\'at', arabic: 'النازعات', meaning: 'Malaikat Pencabut', ayahs: 46, revelation: 'Makkiyah', page: 583 },
  { number: 80, name: '\'Abasa', arabic: 'عبس', meaning: 'Ia Bermuka Masam', ayahs: 42, revelation: 'Makkiyah', page: 585 },
  { number: 81, name: 'At-Takwir', arabic: 'التكوير', meaning: 'Menggulung', ayahs: 29, revelation: 'Makkiyah', page: 586 },
  { number: 82, name: 'Al-Infitar', arabic: 'الانفطار', meaning: 'Terbelah', ayahs: 19, revelation: 'Makkiyah', page: 587 },
  { number: 83, name: 'Al-Mutaffifin', arabic: 'المطففين', meaning: 'Orang-Orang Curang', ayahs: 36, revelation: 'Makkiyah', page: 587 },
  { number: 84, name: 'Al-Insyiqaq', arabic: 'الانشقاق', meaning: 'Terbelah', ayahs: 25, revelation: 'Makkiyah', page: 589 },
  { number: 85, name: 'Al-Buruj', arabic: 'البروج', meaning: 'Gugusan Bintang', ayahs: 22, revelation: 'Makkiyah', page: 590 },
  { number: 86, name: 'At-Tariq', arabic: 'الطارق', meaning: 'Yang Datang di Malam Hari', ayahs: 17, revelation: 'Makkiyah', page: 591 },
  { number: 87, name: 'Al-A\'la', arabic: 'الأعلى', meaning: 'Yang Paling Tinggi', ayahs: 19, revelation: 'Makkiyah', page: 591 },
  { number: 88, name: 'Al-Ghasyiyah', arabic: 'الغاشية', meaning: 'Hari Pembalasan', ayahs: 26, revelation: 'Makkiyah', page: 592 },
  { number: 89, name: 'Al-Fajr', arabic: 'الفجر', meaning: 'Fajar', ayahs: 30, revelation: 'Makkiyah', page: 593 },
  { number: 90, name: 'Al-Balad', arabic: 'البلد', meaning: 'Negeri', ayahs: 20, revelation: 'Makkiyah', page: 594 },
  { number: 91, name: 'Asy-Syams', arabic: 'الشمس', meaning: 'Matahari', ayahs: 15, revelation: 'Makkiyah', page: 595 },
  { number: 92, name: 'Al-Lail', arabic: 'الليل', meaning: 'Malam', ayahs: 21, revelation: 'Makkiyah', page: 595 },
  { number: 93, name: 'Ad-Duha', arabic: 'الضحى', meaning: 'Waktu Dhuha', ayahs: 11, revelation: 'Makkiyah', page: 596 },
  { number: 94, name: 'Asy-Syarh', arabic: 'الشرح', meaning: 'Kelapangan', ayahs: 8, revelation: 'Makkiyah', page: 596 },
  { number: 95, name: 'At-Tin', arabic: 'التين', meaning: 'Buah Tin', ayahs: 8, revelation: 'Makkiyah', page: 597 },
  { number: 96, name: 'Al-\'Alaq', arabic: 'العلق', meaning: 'Segumpal Darah', ayahs: 19, revelation: 'Makkiyah', page: 597 },
  { number: 97, name: 'Al-Qadr', arabic: 'القدر', meaning: 'Kemuliaan', ayahs: 5, revelation: 'Makkiyah', page: 598 },
  { number: 98, name: 'Al-Bayyinah', arabic: 'البينة', meaning: 'Bukti Nyata', ayahs: 8, revelation: 'Madaniyah', page: 598 },
  { number: 99, name: 'Az-Zalzalah', arabic: 'الزلزلة', meaning: 'Kegoncangan', ayahs: 8, revelation: 'Madaniyah', page: 599 },
  { number: 100, name: 'Al-\'Adiyat', arabic: 'العاديات', meaning: 'Kuda Perang yang Berlari', ayahs: 11, revelation: 'Makkiyah', page: 599 },
  { number: 101, name: 'Al-Qari\'ah', arabic: 'القارعة', meaning: 'Hari Kiamat', ayahs: 11, revelation: 'Makkiyah', page: 600 },
  { number: 102, name: 'At-Takasur', arabic: 'التكاثر', meaning: 'Bermegah-Megahan', ayahs: 8, revelation: 'Makkiyah', page: 600 },
  { number: 103, name: 'Al-\'Asr', arabic: 'العصر', meaning: 'Masa', ayahs: 3, revelation: 'Makkiyah', page: 601 },
  { number: 104, name: 'Al-Humazah', arabic: 'الهمزة', meaning: 'Pengumpat', ayahs: 9, revelation: 'Makkiyah', page: 601 },
  { number: 105, name: 'Al-Fil', arabic: 'الفيل', meaning: 'Gajah', ayahs: 5, revelation: 'Makkiyah', page: 601 },
  { number: 106, name: 'Quraisy', arabic: 'قريش', meaning: 'Suku Quraisy', ayahs: 4, revelation: 'Makkiyah', page: 602 },
  { number: 107, name: 'Al-Ma\'un', arabic: 'الماعون', meaning: 'Barang Berguna', ayahs: 7, revelation: 'Makkiyah', page: 602 },
  { number: 108, name: 'Al-Kausar', arabic: 'الكوثر', meaning: 'Nikmat yang Banyak', ayahs: 3, revelation: 'Makkiyah', page: 602 },
  { number: 109, name: 'Al-Kafirun', arabic: 'الكافرون', meaning: 'Orang-Orang Kafir', ayahs: 6, revelation: 'Makkiyah', page: 603 },
  { number: 110, name: 'An-Nasr', arabic: 'النصر', meaning: 'Pertolongan', ayahs: 3, revelation: 'Madaniyah', page: 603 },
  { number: 111, name: 'Al-Lahab', arabic: 'المسد', meaning: 'Gejolak Api', ayahs: 5, revelation: 'Makkiyah', page: 603 },
  { number: 112, name: 'Al-Ikhlas', arabic: 'الإخلاص', meaning: 'Ikhlas', ayahs: 4, revelation: 'Makkiyah', page: 604 },
  { number: 113, name: 'Al-Falaq', arabic: 'الفلق', meaning: 'Waktu Subuh', ayahs: 5, revelation: 'Makkiyah', page: 604 },
  { number: 114, name: 'An-Nas', arabic: 'الناس', meaning: 'Manusia', ayahs: 6, revelation: 'Makkiyah', page: 604 },
];

export function getJuzForPage(page: number): number {
  let result = 1;
  for (const item of JUZ_START_PAGES) {
    if (page >= item.page) result = item.juz;
  }
  return result;
}

export function getSurahForPage(page: number): SurahMeta {
  let result = SURAH_META[0];
  for (const s of SURAH_META) {
    if (page >= s.page) result = s;
  }
  return result;
}

export function toArabicIndicDigits(num: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num)
    .split('')
    .map((ch) => digits[Number(ch)] ?? ch)
    .join('');
}
