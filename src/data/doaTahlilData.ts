export interface DoaTahlilStep {
  id: string;
  order: number;
  title: string;
  repeatLabel?: string;
  repeatTarget?: number;
  arab: string;
  latin: string;
  translation: string;
}

export type TahlilStep = DoaTahlilStep;

/**
 * 1. Do'a Khatam Al-Qur'an Lengkap (Du'a-u Khatmil Qur'an — Mushaf Menara Kudus / NU Online)
 */
export const DOA_KHATAM_QURAN: DoaTahlilStep[] = [
  {
    "id": "khatam-1",
    "order": 1,
    "title": "Pembukaan Doa & Mohon Hidayah Khatam Al-Qur'an",
    "arab": "اَللّٰهُمَّ رَبَّنَا يَارَبَّنَا تَقَبَّلْ مِنَّآ إِنَّكَ أَنْتَ السَّمِيْعُ الْعَلِيْمُ. وَتُبْ عَلَيْنَا يَا مَوْلَانَآ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيْمُ. وَاهْدِنِيْ وَاهْدِنَا وَوَفِّقْنَا إِلَى الْحَقِّ وَإِلَى طَرِيْقٍ مُسْتَقِيْمٍ بِبَرَكَةِ خَتْمِ الْقُرْأٓنِ الْعَظِيْمِ. وَبِحُرْمَةِ حَبِيْبِكَ وَرَسُوْلِكَ الْكَرِيْمِ. وَاعْفُ عَنَّا يَاكَرِيْمُ وَاعْفُ عَنَّا يَارَحِيْمُ. وَاغْفِرْلَنَا ذُنُوْبَنَا بِفَضْلِكَ وَكَرَمِكَ يَآأَكْرَمَ اْلأَكْرَمِيْنَ وَيَآأَرْحَمَ الرَّحِمِيْنَ",
    "latin": "Allâhumma rabbanâ ya rabbanâ taqabbal minnâ innaka antas-samî‘ul-‘alîm. Wa tub ‘alainâ yâ maulânâ innaka antat-tawwâbur raḫîm. Wahdinî wahdinâ wawaffiq ilal-ḫaqqo wa ilâ tharîqim mustaqîm bi barakati khatmil qurânil ‘adhîm. Wa bi ḫurmati ḫabîbika wa rasûlikal-karîm. Wa-‘fu ‘annâ yâ karîmu wa-‘fu ‘annâ yâ raḫîmu. Wa-ghfir lanâ dzunûbanâ bi fadl-lika wa karamika yâ arḫamar raḫimîn.",
    "translation": "Ya Allah, Tuhan kami. Ya Tuhan kami, terimalah amalan kami, sesungguhnya Engkaulah Yang Maha Mendengar lagi Maha Mengetahui. Terimalah taubat kami, wahai Tuan kami, sesungguhnya Engkaulah Yang Maha Penerima Taubat lagi Maha Penyayang. Berilah petunjuk kepadaku, serta berilah hidayah dan taufik kepada kami menuju jalan yang haq dan jalan yang lurus dengan perantara berkah khatam Al-Qur’an yang agung, juga dengan perantara kemuliaan kekasih dan utusan-Mu yang terhormat. Maafkan kami, wahai Yang Maha Pemurah; maafkan kami, wahai Yang Maha Penyayang. Ampuni dosa-dosa kami dengan perantara Keutamaan dan Kepemurahan-Mu, wahai Yang Maha Pemurah dari semua pemurah dan Maha Penyayang dari semua penyayang."
  },
  {
    "id": "khatam-2",
    "order": 2,
    "title": "Hiasan, Kemuliaan & Syafaat Al-Qur'an",
    "arab": "اَللّٰهُمَّ زَيِّنَّا بِزِيْنَةِ خَتْـمِ الْقُرْأٓنِ. وَأَكْرِمْنَا بِكَرَامَــةِ خَتْمِ الْقُرْأٓنِ. وَشَرِّفْنَا بِشَرَافَةِ خَتْمِ الْقُرْأٓنِ. وَأَلْبِسْنَا بِخِلْعَةِ خَتْمِ الْقُرْأٓنِ. وَأَدْخِلْنَا الْجَنَّةَ مَعَ الْقُرْأٓنِ. وَعَافِنَا مِنْ كُلِّ بَلَآءِ الدُّنْيَا وَعَذَابِ الْأٓخِرَةِ بِحُرْمَةِ خَتْمِ الْقُرْأٓنِ. وَارْحَمْ جَمِيْعَ أُمَّةِ مُحَمَّـدٍ بِحُرْمَةِ خَتْمِ الْقُرْأٓنِ. اَللّٰهُمَّ اجْعَلِ الْقُرْأٓنَ لَنَا فِي الدُّنْيَا قَرِيْنًا. وَفِي الْقَبْرِ مُوْنِسًا. وَفِي الْقِيَامَةِ شَفِيْعًا. وَعَلَى الصِّرَاطِ نُوْرًا. وَإِلَى الْجَنَّةِ رَفِيْقًا. وَمِنَ النَّارِ سِتْرًا وَحِجَابًا. وَإِلَى الْخَيْرَاتِ كُلِّهَا دَلِيْلاً وَإِمَامًا. بِفَضْلِكَ وَجُوْدِكَ وَكَرَمِكَ يَآاَرْحَمَ الرَّاحِمِيْنَ",
    "latin": "Allâhumma zayyinnâ bi zînati khatmil-qur’ân, wa akrimnâ bi karâmati khatmil-qur’ân, wa syarrifnâ bi syarâfati khatmil-qur’ân, wa albisnâ bi khil‘ati khatmil-qur’ân, wa adkhilnâl-jannata ma‘al-qur’ân, wa ‘âfinâ min kulli balâ-id-dun-yâ wa ‘adzâbil-âkhirah bi ḫurmati khatmil-qur’ân. Wa-rham jamî‘a ummati muḫammadin bi ḫurmati khatmil-qur’ân. Allâhumma-j‘alil-qur’âna lanâ fid dun-yâ qarînân, wa fil-qabri mûnisân, wa fil qiyâmati syafî‘ân, wa ‘alâsh-shirâthi nûrân, wa ilal-jannati rafîqân, wa minan-nâri sitrân wa ḫijâbân, wa ilal-khairâti kullihâ dalîlân wa imâmân, wa bi fadl-lika wa jûdika wa karamika yâ arḫamar râḫimîn.",
    "translation": "Ya Allah, hiasilah kami dengan hiasan khatam Al-Qur’an. Muliakanlah kami dengan kemuliaan khatam Al-Qur’an. Berilah kami kehormataan dengan kehormatan khatam Al-Qur’an. Berilah kami pakaian dengan pakaian khatam Al-Qur’an. Masukkan kami ke surga bersama Al-Qur’an. Lindungi kami dari setiap bala dunia dan siksa akhirat dengan perantara khatam Al-Qur’an. Dan berilah rahmat kepada seluruh umat Nabi Muhammad dengan perantara khatam Al-Qur’an. Ya Allah, jadikanlah Al-Qur’an sebagai teman kami di dunia, sebagai penyejuk di dalam kubur, sebagai syafaat di hari kiamat, sebagai cahaya di atas shirath, sebagai kawan menuju surga, sebagai pelindung dan pembatas dari neraka, sebagai bukti dan imam terhadap semua kebaikan. dengan perantara Keutamaan, Kedermawanan, dan Kepemurahan-Mu, wahai Yang Maha Penyayang dari semua penyayang."
  },
  {
    "id": "khatam-3",
    "order": 3,
    "title": "Keberkahan Setiap Huruf & Keselamatan Umat",
    "arab": "اَللّٰهُمَّ ارْزُقْنَا بِكُلِّ حَرْفٍ مِنَ الْقُرْأٓنِ حَلاَوَةً. وَبِكُلِّ كَلِمَةٍ كَرَامَةً. وَبِكُلِّ أٓيَةٍ سَعَادَةً. وَبِكُلِّ سُوْرَةٍ سَلاَمَةً. وَبِكُلِّ جُزْءٍ جَزَآءً. وصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِهِ أَجْمَعِيْنَ الطَّيِّبِيْنَ الطَّاهِرِيْنَ. اَللّٰهُمَّ انْصُرْ سُلْطَانَنَا سُلْطَانَ الْمُسْلِمِيْنَ. وَانْصُرْ وُزَرَآءَهُ وَوُكَلآءَهُ وَعَسَاكِرَهُ إِلَى يَوْمِ الدِّيْنِ. وَاكْتُبِ السَّلاَمَةَ وَالْعَافِيَةَ عَلَيْنَا وَعَلَى الْحُجَّاجِ وَالْغُزَاةِ وَالْمُسَافِرِيْنَ وَالْمُقِيْمِيْنَ. فِيْ بَرِّكَ وَبَحْرِكَ مِنْ أُمَّةِ مُحَمَّـدٍ أَجْمَعِيْنَ",
    "latin": "Allâhummar-zuqnâ bi kulli ḫarfin minal-qur’âni ḫalâwah, wa bikulli kalimatin karâmah, wa bikulli âyatin sa‘âdah, wa bikulli sûratin salâmah, wa bikulli juz-in jazâ-ân, wa shallallahu ‘alâ sayyidinâ muḫammadin wa âlihi ajma‘în at-thayyibîn att-thâhirîn. Allâhumma-nshur sulthânanâ sulthânal muslimîn wa-nshur wuzarâ-ahu wa ‘asâkirahu ilâ yamid dîn, wa-ktubis salâmata wal ‘âfiyata ‘alainâ wa ‘alâl hujjâji wal ghuzâti wal musâfirîna wal muqîmîna fî barrika wa bahrika min ummati uhammadin ajma‘în.",
    "translation": "Ya Allah, berikanlah kami hasil manis dengan perantara setiap huruf dalam Al-Qur’an, berikanlah kemuliaan dengan perantara setiap kata dalam Al-Qur’an, berikanlah kebahagiaan dengan perantara setiap ayat dalam Al-Qur’an, berilah keselamatan dengan perantara setiap surat dalam Al-Qur’an, dan berilah balasan dengan perantara setiap juz dalam Al-Qur’an. Semoga Allah melimpahkan rahmat ta‘dhim kepada Nabi Muhammad beserta keluarganya yang suci lagi bersih. Ya Allah, berilah pertolongan kepada pemimpin kami, yakni pemimpin kaum muslimin. Berilah pertolongan kepada menteri-menteri, wakil-wakil, dan tentara-tentara muslim hingga hari akhir. Dan tetapkanlah keselamatan dan kesehatan kepada kami dan kepada orang-orang yang beribadah haji, kepada orang-orang yang berjihad (di jalan Allah), kepada para musafir, dan kepada seluruh umat Nabi Muhammad yang tinggal di darat maupun di laut-Mu."
  },
  {
    "id": "khatam-4",
    "order": 4,
    "title": "Hadiah Pahala Tilawah & Penutup Doa Khatam",
    "arab": "اَللّٰهُمَّ بَلِّغْ ثَوَابَ مَا قَرَأْنَاهُ وَنُوْرَ مَا تَلَوْنَاهُ لِرُوْحِ نَبِيِّنَا مُحَمَّـدٍ صَلَّى اللهُ تَعَالَى عَلَيْهِ وَسَلَّمَ. وِلِأَرْوَاحِ أَوْلَادِهِ وَأَزْوَاجِهِ وَأَصْحَابِهِ رِضْوَانُ اللهِ تَعَالَى عَلَيْهِمْ أَجْمَعِيْنَ. وَلِأَرْوَاحِ أٓبَآئِنَا وَأُمَّهاتِنَا وَأَبْنَآئِنَا وَبَنَاتِنَا وَإِخْوَانِنَا وَأَخَوَاتِنَا وَأَصْدِقَآئِنَا وَأُسْتَاذِنَا وَأَقْرِبَآئِنَا وَمَشَايِخِنَا وَلِمَنْ لَهُ حَقٌّ عَلَيْنَا وِلِأَرْوَاحِ جَمِيْعِ الْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ. وَالْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ. اَلْأَحْيَآءِ مِنْهُمْ وَالْأَمْوَاتِ بِرَحْمَتِكَ يَآأَرْحَمَ الرَّاحِمِيْنَ. جَزَى اللهُ عَنَّا مُحَمَّـدًا صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ مَاهُوَ أَهْلُهُ. سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ. وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ. وَالْحَمْدُ ِللّٰهِ رَبِّ الْعَالِمِيْنَ. آمِيْنَ",
    "latin": "Allâhumma balligh tsawâba mâ qara’nâhu wa nûra mâ talaunâhu li rûḫi nabiyyinâ muḫammadin shallallâhu ta’âlâ ‘alaihi wasallam, wa li arwâḫi aulâdihi wa azwâjihi wa ash-ḫâbihi ridlwânullâhi ta‘âlâ ‘alaihim ajma‘în, wa li arwâḫi âbâ-inâ wa ummahâtinâ wa abnâ-inâ wa banâtinâ wa ikhwâninâ wa akhawâtinâ wa asdiqâ-inâ wa ustâdzinâ wa aqribâ-inâ wa masyâyikhinâ wa liman lahu ḫaqqun ‘alainâ wa li arwâhi jamî‘il mu’minîna wal mu’minâti wal muslimîna wal muslimâti, al-aḫyâ-i minhum wal amwâti bi raḫmatika yâ arḫamar râḫimîn. Jaza-llâhu ‘annâ muḫammadan shallallahu ‘alaihi wa sallam mâ huwa ahluhu. Subḫâna rabbika rabbil ‘izzati ‘ammâ yashifûn, wa salâmun ‘alal mursalîn wal hamdulillâhi rabbil ‘âlamîn. Âmîn...",
    "translation": "Ya Allah, sampaikanlah pahala bacaan Al-Qur’an kami dan sampaikanlah cahaya lantunkan Al-Qur’an kami kepada ruh Nabi kita Nabi Muhammad ﷺ, dan juga kepada ruh anak-anak, istri-istri, dan sahabat-sahabat beliau—semoga Allah meridhai mereka semuanya. Dan juga kepada ruh-ruh bapak-bapak kami, ibu-ibu kami, putra-putra kami, putri-putri kami, saudara-saudara kami, saudari-saudari kami, teman-teman kami, guru-guru kami, kerabat-kerabat kami, syekh-syekh kami, orang-orang yang memiliki hak atas kami, dan juga kepada seluruh mukmin dan mukminat, muslim dan muslimat, baik yang masih hidup ataupun yang sudah meninggal, dengan perantara rahmat-Mu, wahai Yang Maha Penyayang dari semua penyayang. Semoga Allah memberikan balasan kebaikan kepada Nabi Muhammad ﷺ atas jasa-jasa beliau kepada kita dengan balasan yang layak beliau terima. Mahasuci Tuhanmu Yang Maha Mulia dari apa yang mereka sifatkan. Kesejahteraan semoga dilimpahkan atas para rasul. Segala puji bagi Allah Tuhan seluruh alam. Amin..."
  }
];

/**
 * 2. Wirid & Doa Ba'da Sholat Fardhu Lengkap (NU Online)
 */
export const DOA_BADA_SHOLAT: DoaTahlilStep[] = [
  {
    "id": "sholat-istighfar-3x",
    "order": 1,
    "title": "Istighfar Pembuka",
    "repeatLabel": "Dibaca 3×",
    "repeatTarget": 3,
    "arab": "أَسْتَغْفِرُ اللهَ الْعَظِـيْمَ لِيْ وَلِوَالِدَيَّ وَلِأَصْحَابِ الْحُقُوْقِ عَلَيَّ وَلِجَمِيْعِ الْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ وَالْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ ×٣",
    "latin": "Astaghfirullâh al-`adhîm lî wa liwâlidayya wa li ash ḫâbil-huquq `alayya walijami`il-mu’minîna wal-mu’minâti wal-muslimîna wal-muslimâti al-aḫyâ’i wal-amwât(i) 3x",
    "translation": "Aku memohon ampunan kepada Allah yang Mahaagung, untuk diriku sendiri, kedua orang tuaku, sahabat-sahabat yang aku masih memiliki hak atasku, semua kaum mukmin dan muslim, baik yang ‎masih hidup ataupun yang telah wafat."
  },
  {
    "id": "sholat-tahlil-3x",
    "order": 2,
    "title": "Tahlil & Pujian Tauhid",
    "repeatLabel": "Dibaca 3×",
    "repeatTarget": 3,
    "arab": "لَاإِلٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِيْ وَيُمِيْتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ ×٣",
    "latin": "Lâ ilâha illallâhu waḫdahu lâ syarîka lah(u), lahul-mulku wa lahul-ḫamdu yuḫyî wayumîtu wa huwa ‘ala kulli syai’in qadîr(un) 3x",
    "translation": "Tiada Tuhan yang haq disembah kecuali Allah semata, tiada sekutu baginya. Hanya milik-Nya segala kerajaan dan hanya milik-Nya segala puji, Dzat yang menghidupkan dan yang mematikan. Dialah Dzat yang kuasa atas segala sesuatu."
  },
  {
    "id": "sholat-antas-salam",
    "order": 3,
    "title": "Doa Keselamatan (Allahumma Antas-Salam)",
    "arab": "اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ وَإِلَيْكَ يَعُوْدُ السَّلَامُ فَحَيِّنَا رَبَّنَا بِالسَّلَامِ وَأَدْخِلْنَا الْـجَنَّةَ دَارَ السَّلَامِ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ يَا ذَاالْـجَلَالِ وَاْلإِكْرَامِ",
    "latin": "Allâhumma antas-salâm(u) wa minkas-salam(u) wa ilaika ya`udus-salâm(u) faḫayyinâ rabbanâ bis-salam(i) wa adkhilnâl-jannata dâras-salam(i) tabârakta rabbanâ wa ta`alaita yâ dzal-jalâli wal-ikram(i)",
    "translation": "Ya Allah Engkaulah Dzat yang memberi keselamatan (kesejahteraan), dari-Mu keselamatan (kesejahteraan) datang, dan kepadamu segala keselamatan (kesejahteraan) itu kembali. Maka hidupkanlah kami ya Allah dengan selamat (sejahtera), masukkan kami ke dalam surga rumah keselamatan (kesejahteraan), Engkaulah Dzat yang Mahasuci, wahai Tuhan kami, dan Engkaulah Dzat yang Mahaluhur, wahai Tuhan yang memiliki keagungan dan kemuliaan."
  },
  {
    "id": "sholat-fatihah",
    "order": 4,
    "title": "Surah Al-Fatihah",
    "arab": "أَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ. بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَۙ، الرَّحْمٰنِ الرَّحِيْمِۙ، مٰلِكِ يَوْمِ الدِّيْنِۗ، اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُۗ، اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَۙ، صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ ەۙ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ. اٰمِيْن",
    "latin": "A`ûdzu billahi minasy-syaithânir-rajîm(i). Bismillâhir-raḫmânir-raḫîm(i). Al-ḫamdulillâhi rabbil-`âlamîn(a). Arraḫmânir-raḫîm. Mâliki yaumid-dîn(i). Iyyâka na`budu wa iyyâka nasta`în(u). Ihdinash-shirâtal-mustqîm(a). Shirâtal-ladzîna an`amta `alaihim ghairil-maghdûbi `alaihim wa lâdl-dlâllîn(a). âmîn",
    "translation": "Aku berlindung kepada Allah dari setan yang terlontar. Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Segala puji bagi Allah, Tuhan semesta alam. Yang maha pengasih lagi maha penyayang. Yang menguasai hari pembalasan. Hanya kepada-Mu kami menyembah. Hanya kepada-Mu pula kami memohon pertolongan. Tunjukkanlah kami ke jalan yang lurus, yaitu jalan orang-orang yang telah Kauanugerahi nikmat kepada mereka, bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat. Amin."
  },
  {
    "id": "sholat-wa-ilaahukum",
    "order": 5,
    "title": "Al-Baqarah Ayat 163",
    "arab": "وَإِلٰهُكُمْ إِلٰهٌ وَاحِدٌ لَا إِلٰهَ إِلَّا هُوَ الرَّحْمٰنُ الرَّحِيْمُ",
    "latin": "Wa ilâhukum ilahun wâḫidun lâ ilâha illa huwar-raḫmânur-raḫîm(u)",
    "translation": "Tuhanmu adalah Tuhan Yang Mahatunggal. Tiada tuhan selain Dia yang Maha Pengasih lagi Maha Penyayang."
  },
  {
    "id": "sholat-ayat-kursi",
    "order": 6,
    "title": "Ayat Kursi (Al-Baqarah Ayat 255)",
    "arab": "اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّوْمُ ەۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗٓ اِلَّا بِاِذْنِهٖۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖٓ اِلَّا بِمَا شَاۤءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ",
    "latin": "Allâhu lâ ilâha illa huwal-ḫayyul-qayyûmu lâ ta’khudzuhu sinatun wa lânaum(un). Lahu mâ fis-samâwâti wa mâ fil-ardl(i) man dzal-ladzî yasyfa`u `indahu illâ bi idznih(i). ya`lamu mâ baina aidîhim wa mâ khalfahum wa lâ yuḫîthûna bi syai’in min `ilmihi illâ bimâ syâ’a. wasi`a kursiyyuhus-samâwâti wal-ardla wa lâ ya’ûduhu ḫifdhuhumâ wa huwal-`aliyyul-`adhim",
    "translation": "Allah, tidak ada tuhan selain Dia. Yang Mahahidup, Yang terus menerus mengurus (makhluk-Nya), tidak mengantuk dan tidak tidur. Milik-Nya apa yang ada di langit dan apa yang ada di bumi. Tidak ada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan mereka dan apa yang di belakang mereka, dan mereka tidak mengetahui sesuatu apa pun tentang ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi. Dan Dia tidak merasa berat memelihara keduanya, dan Dia Mahatinggi, Mahabesar."
  },
  {
    "id": "sholat-syahidallah",
    "order": 7,
    "title": "Ali Imran Ayat 18–19 & 26–27",
    "arab": "شَهِدَ اللهُ أَنَّهُ لَا إِلٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ، لَا إِلٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ، إِنَّ الدِّينَ عِنْدَ اللّٰهِ الْإِسْلَامُ، قُلِ اللّٰهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ، بِيَدِكَ الْخَيْرُ، إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ. تُوْلِجُ اللَّيْلَ فِي النَّهَارِ وَتُوْلِجُ النَّهَارَ فِي اللَّيْلِ، وَتُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَتُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ، وَتَرْزُقُ مَنْ تَشَاءُ بِغَيْرِ حِسَابٍ",
    "latin": "Syahidallâhu annahu lâ ilâha illâ huwa wal-mala’ikatu wa ûlûl ilmi qâiman bil-qisth(i). lâ ilâha illâ huwal-`azizul hakîm(u). innad-dîna `indallâhil-islam(u). Qulillâhumma mâlikal-mulki tu’tîl-mulka man tasyâ’u wa tanzi`ul-mulka mimman tasyâ’u watu`izzu man tasyâ’u wa tudzillu man tasyâ’u biyadikal-khair(u). innaka `alâ kulli syai’in qadîr(un). Tûlijul-laila fin-nahâri wa tûlijun-nahâra fil-laili, wa tukhrijul-hayya minal-mayyiti wa tukhrijul-mayyita minal-hayyi, wa tarzuqu man tasyâ’u bighairi hisâb(in).",
    "translation": "Allah menyatakan bahwasanya tidak ada Tuhan melainkan Dia (yang berhak disembah), Yang menegakkan keadilan. Para Malaikat dan orang-orang yang berilmu (juga menyatakan yang demikian itu). Tak ada Tuhan melainkan Dia (yang berhak disembah), Yang Maha Perkasa lagi Maha Bijaksana. Sesungguhnya agama di sisi Allah ialah Islam. Wahai Tuhan pemilik kekuasaan, Engkau berikan kekuasaan kepada siapa pun yang Engkau kehendaki, dan Engkau cabut kekuasaan dari siapa pun yang Engkau kehendaki. Engkau muliakan siapa pun yang Engkau kehendaki dan Engkau hinakan siapa pun yang Engkau kehendaki. Di tangan Engkaulah segala kebajikan. Sungguh, Engkau Mahakuasa atas segala sesuatu. Engkau masukkan malam ke dalam siang dan Engkau masukkan siang ke dalam malam. Dan Engkau keluarkan yang hidup dari yang mati, dan Engkau keluarkan yang mati dari yang hidup. Dan Engkau berikan rezeki kepada siapa yang Engkau kehendaki tanpa perhitungan."
  },
  {
    "id": "sholat-tasbih-33x",
    "order": 8,
    "title": "Tasbih",
    "repeatLabel": "Dibaca 33×",
    "repeatTarget": 33,
    "arab": "سُبْحَانَ اللهِ",
    "latin": "Subḫânallâh(i).",
    "translation": "Mahasuci Allah (dibaca 33 kali)."
  },
  {
    "id": "sholat-tahmid-33x",
    "order": 9,
    "title": "Tahmid",
    "repeatLabel": "Dibaca 33×",
    "repeatTarget": 33,
    "arab": "اَلْحَمْدُ لِلّٰهِ",
    "latin": "Al-ḫamdulillâh(i).",
    "translation": "Segala puji bagi Allah (dibaca 33 kali)."
  },
  {
    "id": "sholat-takbir-33x",
    "order": 10,
    "title": "Takbir",
    "repeatLabel": "Dibaca 33×",
    "repeatTarget": 33,
    "arab": "اَللهُ أَكْبَرُ",
    "latin": "Allâhu akbar(u).",
    "translation": "Allah Mahabesar (dibaca 33 kali)."
  },
  {
    "id": "sholat-takbir-penutup",
    "order": 11,
    "title": "Takbir, Tahmid & Tahlil Penyempurna",
    "arab": "اَللهُ أَكْبَرُ كَبِيْرًا وَالْحَمْدُ لِلّٰهِ كَثِيْرًا وَسُبْحَانَ اللهِ بُكْرَةً وَأَصِيْلًا، لَاإِلٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِيْ وَيُمِيْتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ، لَاحَوْلَ وَلَاقُوَّةَ إِلَّابِاللهِ الْعَلِـيِّ الْعَظِيْمِ",
    "latin": "Allâhu akbaru kabîran wal-hamdulillâhi katsîran wa subhânallâhi bukratan wa ashîla(n). lâ ilâha illâhu wahdahu lâ syarîka lah(u). lahul-mulku walahul-hamdu yuhyî wa yumîtu wa huwa `ala kulli syai’in qadîr(un). Lâ haula wa lâ quwwata illâ billâhil-`aliyyil-adhîm(i)",
    "translation": "Allah Mahabesar dengan segala kebesaran, segala puji bagi Allah dengan pujian yang banyak, Mahasuci Allah, baik waktu pagi maupun sore. Tiada Tuhan yang haq disembah kecuali Allah semata, tiada sekutu baginya. Hanya milikinya segala kerajaan dan hanya milikinya segala puji, Dzat yang menghidupkan dan yang mematikan. Dialah Dzat yang kuasa atas segala sesuatu. Tiada daya upaya dan kekuatan kecuali atas pertolongan Allah yang Mahatinggi dan Mahaagung."
  },
  {
    "id": "sholat-laa-maania",
    "order": 12,
    "title": "Doa Penyerahan Diri (Allahumma Laa Maani'a)",
    "arab": "اَللّٰهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا هَادِيَ لِمَا أَضْلَلْتَ، وَلَا مُبَدِّلَ لِمَا حَكَمْتَ، وَلَا رَآدَّ لِمَا قَضَيْتَ، وَلَا يَنْفَعُ ذَاالْجَدِّ مِنْكَ الْجَدُّ، لَاإِلٰهَ إِلَّا أَنْتَ",
    "latin": "Allâhumma lâ mâni`a limâ a`thaita, wa lâ mu`tiya limâ mana`ta, wa lâ hâdiya limâ adl-lalta, wa lâ mubaddila limâ hakamta, wa lâ râdda limâ qadaita, wa lâ yanfa`u dzal-jaddi minkal-jad(u), lâ ilâha illâ anta",
    "translation": "Ya Allah tidak ada orang yang dapat mencegah apa yang Engkau berikan, dan tidak ada yang memberikan apa saja yang Engkau cegah, tidak ada yang bisa memberi petunjuk kepada apa saja yang Engkau sesatkan, tidak ada yang bisa mengganti apa yang Engkau putuskan, dan tidak ada yang menolak apa yang telah Engkau tentukan, dan tidak memberi manfaat kekayaan dan kemuliaan kepada pemiliknya, dari-Mulah segala kekayaan dan kemuliaan. Tidak ada tuhan selain Engkau."
  },
  {
    "id": "sholat-shalawat",
    "order": 13,
    "title": "Shalawat Nabi Ummiyyi",
    "arab": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ عَبْدِكَ وَرَسُوْلِكَ النَّبِيِّ الْأُمِّـيِّ وَعَلى اٰلِهِ وَصَحْبِهِ وَسَلِّمْ",
    "latin": "Allâhumma shalli `ala sayyidinâ Muhammadin `abdika wa rasûlikan-nabiyyil-ummiyyi wa `ala âlihi wa shahbihi wa sallam",
    "translation": "Ya Allah, limpahkanlah rahmat dan keselamatan kepada junjungan kami Nabi Muhammad ﷺ, sebagai hamba dan utusan-Mu yang ummi, beserta keluarga dan sahabatnya"
  },
  {
    "id": "sholat-hasbunallah",
    "order": 14,
    "title": "Hasbunallah & Hauqalah",
    "arab": "وَحَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ، لَاحَوْلَ وَلَاقُوَّةَ إِلَّابِاللهِ الْعَلِيِّ الْعَظِيْمِ",
    "latin": "Wa hasbunâllâhu wa ni`mal wakîl(u), lâ haula wa lâ quwwata illâ billâhil-`aliyyil `adhîm(i)",
    "translation": "Cukuplah Allah menjadi penolong kami dan Allah adalah sebaik-baik yang diserahi. Tiada daya dan tiada kekuatan melainkan dengan pertolongan Allah yang Mahatinggi dan Mahaagung."
  },
  {
    "id": "sholat-istighfar-akhir",
    "order": 15,
    "title": "Istighfar Penutup Wirid",
    "arab": "أَسْتَغْفِرُ اللهَ الْعَظِـيْمَ",
    "latin": "Astaghfirullâh al-`adhîm(i)",
    "translation": "Aku memohon ampun kepada Allah yang Mahaagung."
  },
  {
    "id": "sholat-doa-pembuka",
    "order": 16,
    "title": "Doa Ba'da Sholat · Tahmid & Shalawat Munjiyat",
    "arab": "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ. الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ حَمْدًا يُّوَافِيْ نِعَمَهُ وَ يُكَافِئُ مَزِيْدَهُ يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ. اللّٰهُمَّ صَلِّ وسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَ آلِ سَيِّدِنَا مُحَمَّدٍ اَللّٰهُمَّ صَلِّ وَسَلِّمْ عَلٰى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِيْنَا بِهَا مِنْ جَمِيْعِ الْأَهْوَالِ وَالْآفَاتِ وَتَقْضِيْ لَنَا بِهَا مِنْ جَمِيعِ الْحَاجَاتِ وَتُطَهِّرُنَا بِهَا مِنْ جَمِيْعِ السَيِّئَاتِ وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيْعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ",
    "latin": "Bismillâhir-rahmânir-rahîm(i). Al-ḫamdulillâhi rabbil-`âlamîn(a), ḫamdan yuwâfî ni`amahu wa yukâfi’u mazîdahu yâ rabbanâ lakal-ḫamdu kamâ yanbaghî lijalâli wajhika wa `adhimi sulthânik(a). Allâhumma shalli wa sallim `ala sayyidinâ Muḫammadin wa âlihi sayyidinâ Muḫammad(in). Allâhumma shalli wa sallim `ala sayyidinâ Muḫammadin shalâtan tunjînâ bihâ min jamî`il-ahwâli wal-âfâti wa taqdî lanâ bihâ min jamî’il-ḫâjâti wa tuthahhirunâ bihâ min jamî`is-sayyi’ati wa tarfa`unâ bihâ `indaka a`lad-darajâti wa tuballighunâ bihâ aqshal-ghâyâti min jamî`il-khairâti fil-ḫayâti wa ba`dal-mamât(i).",
    "translation": "Dengan nama Allah yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam, dengan pujian yang sesuai dengan nikmatnya dan memungkinkan ditambah nikmatnya. Wahai Tuhan kami, hanya bagi-Mu segala puji, sebagaimana yang patut bagi keagungan-Mu dan kebesaran kekuasaan-Mu. Ya Allah, limpahkanlah rahmat kepada junjungan kami Baginda Muhammad, yang dengan shalawat itu Engkau selamatkan kami dari semua keadaan yang menakutkan dan dari semua cobaan, Engkau penuhi semua kebutuhan kami, Engkau bersihkan kami dari segala kejelekan, Engkau angkat kami ke derajat paling tinggi, dan Engkau sampaikan kami kepada tujuan yang paling sempurna dari semua kebaikan, ketika hidup dan setelah mati."
  },
  {
    "id": "sholat-doa-selamat",
    "order": 17,
    "title": "Doa Mohon Keselamatan Dunia & Akhirat",
    "arab": "اَللّٰهُمَّ إِنَّا نَسْأَلُكَ سَلَامَةً فِي الدِّيْنِ، وَعَافِيَةً فِي الْجَسَدِ، وَزِيَادَةً فِي الْعِلْمِ، وَبَرَكَةً فِي الرِّزْقِ، وَتَوْبَةً قَبْلَ الْمَوْتِ، وَرَحْمَةً عِنْدَ الْمَوْتِ، وَمَغْفِرَةً بَعْدَ الْمَوْتِ. اَللّٰهُمَّ هَوِّنْ عَلَيْنَا فِيْ سَكَرَاتِ الْمَوْتِ، وَالنَّجَاةَ مِنَ النَّارِ، وَالْعَفْوَ عِنْدَ الْحِسَابِ",
    "latin": "Allâhumma innâ nas’aluka salâmatan fid-dîn, wa ‘âfiyatan fil-jasad, wa ziyâdatan fil-‘ilm, wa barakatan fir-rizq, wa taubatan qablal-maut, wa raḫmatan ‘indal-maut, wa maghfiratan ba‘dal-maut. Allâhumma hawwin ‘alainâ fî sakarâtil-maut, wan-najâta minan-nâr, wal-‘afwa ‘indal-ḫisâb.",
    "translation": "Ya Allah, sesungguhnya kami memohon kepada-Mu keselamatan dalam agama, kesehatan jasmani, tambahan ilmu, keberkahan rezeki, taubat sebelum mati, rahmat ketika mati, dan ampunan setelah mati. Ya Allah, mudahkanlah kami dalam menghadapi sakaratul maut, selamatkanlah kami dari api neraka, dan berilah ampunan saat hisab."
  },
  {
    "id": "sholat-doa-utama",
    "order": 18,
    "title": "Doa Ba'da Sholat · Mohon Kelembutan, Kebaikan & Ampunan",
    "arab": "اَللّٰهُمَّ إِنَّا نَسْأَلُكَ اللُّطْفَ فِيْمَا جَرَتْ بِهِ الْمَقَادِيْرُ. اَللّٰهُمَّ إِنَّا نَسْأَلُكَ مِنْ خَيْرِ مَا سَأَلَكَ مِنْهُ سَيِّدُنَا مُحَـمَّدٌ عَبْدُكَ وَرَسُوْلُكَ. وَنَعُوْذُ بِكَ مِنْ شَرِّ مَا اسْتَعَاذَكَ مِنْهُ سَيِّدُنَا وَنَبِيُّنَا مُحَـمَّدٌ عَبْدُكَ وَرَسُوْلُكَ. اَللّٰهُمَّ إِنَّا نَسْأَلُكَ مُوْجِبَاتِ رَحْمَتِكَ وَعَزَائِمَ مَغْفِرَتِكَ وَالسَّلَامَةَ مِنْ كُلِّ إِثْمٍ وَالْغَنِيْمَةَ مِنْ كُلِّ بِرٍّ وَالْفَوْزَ بِالْجَنَّةِ وَالنَّجَاةَ مِنَ النَّارِ وَالْعَفْوَ عِنْدَ الْحِسَابِ. رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ. رَبَّنَا اغْفِرْ لَنَا وَلِوَالِدِيْنَا كَمَا رَبَّوْنَا صِغَارًا، وَلِجَمِيْعِ الْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ وَالْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ. رَبَّنَا اٰتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْاٰخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ. وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَسَلَّمَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ",
    "latin": "Allâḫumma innâ nas’alukal-luthfa fîmâ jarat bihil-maqâdîru. Allâhumma innâ nas’aluka min khairi mâ sa’alaka minhu sayyidinâ Muḫammadun `abduka wa rasûluka. Allâhumma innâ nas’aluka mûjibâti raḫmatikâ wa `azâ’ima maghfiratika was-salâmata min kulli itsmin wal-ghanîmata min kulli birrin wal-fauza bil-jannati wan-najâta minan-nâri wal-`afwa `indal-ḫisâb(i). rabbanâ lâ tuzigh qulûbanâ ba`da idz hadaitanâ wa hab lanâ min ladunka raḫmatan innaka antal-wahhâb(u). rabbanâgh-fir lanâ wa liwâlidînâ kamâ rabbaunâ shighâra(n). wa lijamî`il-mu’minîna wal-mu’minâti wal-muslimîna wal-muslimâtil-ahyâ’i minhum wal-amwâti. Rabbanâ âtinâ fid-dunyâ ḫasanatan wa fil-âkhirati ḫasanatanwa qinâ `adzaban-nâri. Wa shallallâhu `ala sayyidinâ Muḫammadin wa `ala âlihi wa shaḫbihi wa sallama wal-ḫamdulillâhi rabbil-`âlamîn(a).",
    "translation": "Ya Allah, sesungguhnya kami memohon kepada-Mu kelembutan dalam segala ketentuan takdir yang berlaku. Ya Allah, kami memohon kepada-Mu segala kebaikan yang diminta oleh junjungan kami Nabi Muhammad, hamba dan utusan-Mu, dan kami berlindung kepada-Mu dari segala keburukan yang beliau mohonkan perlindungan darinya. Ya Allah, kami memohon kepada-Mu sebab-sebab turunnya rahmat-Mu, keteguhan ampunan-Mu, keselamatan dari segala dosa, keberuntungan dalam setiap kebaikan, kemenangan masuk surga, keselamatan dari neraka, dan ampunan saat hisab. Ya Tuhan kami, janganlah Engkau condongkan hati kami kepada kesesatan setelah Engkau beri petunjuk kepada kami, dan karuniakanlah kepada kami rahmat dari sisi-Mu, sesungguhnya Engkau Maha Pemberi. Ya Tuhan kami, ampunilah kami dan kedua orang tua kami sebagaimana mereka mendidik kami di waktu kecil, serta seluruh kaum mukminin dan mukminat, muslimin dan muslimat, baik yang masih hidup maupun yang telah wafat. Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta peliharalah kami dari siksa neraka. Semoga shalawat dan salam tercurah atas junjungan kami Nabi Muhammad beserta keluarga dan sahabatnya. Segala puji bagi Allah Tuhan semesta alam."
  }
];

/**
 * 3. Susunan Tahlil Lengkap & Doa Arwah (NU Online)
 */
export const TAHLIL_STEPS: DoaTahlilStep[] = [
  {
    "id": "tahlil-1",
    "order": 1,
    "title": "Pengantar Al-Fatihah (Kepada Nabi Muhammad SAW)",
    "arab": "إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى سَيِّدِنَا مُحمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَاٰلِهِ وَأَزْوَاجِهِ وَأَوْلَادِهِ وَذُرِّيَّاتِهِ الْفَــاتِحَةُ",
    "latin": "Ila ḫadlratin-nabiyyil-musthafâ sayyidinâ Muḫammadin shallallahu ‘alaihi wa sallama wa âlihi wa azwâjihi wa awlâdihi wa dzurriyyâtihi al-fâtiḫah",
    "translation": "Kepada yang terhormat Nabi Muhammad ﷺ, segenap keluarga, istri-istrinya, anak-anaknya, dan keturunannya. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah…"
  },
  {
    "id": "tahlil-2",
    "order": 2,
    "title": "Pengantar Al-Fatihah (Para Nabi, Wali & Syekh Abdul Qadir)",
    "arab": "ثُمَّ إِلَى حَضْرَةِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْمُصَنِّفِيْنَ الْمُخْلِصِيْنَ وَجَمِيْعِ الْمَلَائِكَةِ الْمُقَرَّبِيْنَ، خُصُوْصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجِيْلَانِي وَخُصُوْصًا إِلَى مُؤَسِّسِيْ جَمْعِيَّةِ نَهْضَةِ الْعُلَمَاءِ الْفَــاتِحَةُ",
    "latin": "Tsumma ilâ ḫadlrati ikhwânihi minal-anbiya’i wal-mursalîn wal-auliya’i wasy-syuhadâ’i wash-shâlihîn wash-shaḫâbati wat tâbi‘în wal-‘ulamâ’il-‘âmilîn wal-mushannifînal-mukhlishîn wa jamî‘il-malâikatil-muqarrabîn, khusûshan ilâ sayyidinâsy-syaikh ‘abdil qâdir al-jîlânî wa khushûshan ilâ muassisî jam‘iyyah Nahdlatil Ulama, al-fâtiḫah",
    "translation": "Lalu kepada segenap saudara beliau dari kalangan pada nabi, rasul, wali, syuhada, orang-orang saleh, sahabat, tabi‘in, ulama al-amilin (yang mengamalkan ilmunya), ulama penulis yang ikhlas, semua malaikat Muqarrabin, terkhusus kepada Syekh Abdul Qadir al-Jilani dan para pendiri organisasi Nahdlatul Ulama. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah."
  },
  {
    "id": "tahlil-3",
    "order": 3,
    "title": "Pengantar Al-Fatihah (Seluruh Ahli Kubur & Orang Tua)",
    "arab": "ثُمَّ إِلَى جَمِيْعِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا بَرِّهَا وَبَحْرِهَا خُصُوْصًا إِلَى اٰبَائِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا وَمَشَايِخِنَا وَمَشَايِخِ مَشَايِخِنَا وَأَسَاتِذَةِ أَسَاتِذَتِنَا وَلِمَنْ أَحْسَنَ إِلَيْنَا وَلِمَنِ اجْتَمَعْنَا هٰهُنَا بِسَبَبِهِ الْفَاتِحَةُ",
    "latin": "Tsumma ilâ jamî‘i ahlil-qubûri minal-muslimîna wal-muslimâti wal-mu’minîna wal-mu’minâti min masyâriqil-ardli ilâ maghâribihâ barrihâ wa baḫrihâ khushushan ilâ abâ’inâ wa ummahâtinâ wa ajdâdinâ wa jaddâtina wa masyâkhinâ wa masyâyikhi masyâyikhinâ wa asâtidzati asâtidzatinâ wa liman aḫsana ilainâ wa liman ijtama‘nâ hâhunâ bisababihi, al-fâtiḫah",
    "translation": "Kemudian kepada semua ahli kubur Muslimin, Muslimat, Mukminin, Mukminat dari Timur ke Barat, baik di laut dan di darat, khususnya bapak kami, ibu kami, kakek kami, nenek kami, guru kami, pengajar dari guru kami, mereka yang telah berbuat baik kepada kami, dan bagi ahli kubur/arwah yang menjadi sebab kami berkumpul di sini. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah."
  },
  {
    "id": "tahlil-4",
    "order": 4,
    "title": "Pengantar Al-Fatihah (Khusus Ahli Kubur yang Didoakan)",
    "arab": "ثُمَّ إِلَى جَمِيْعِ أهْلِ الْقُبُوْرِ مِمَّنْ ذُكِرَتْ أَسْمَاؤُهُ فِيْ هٰذِهِ الرِّسَالَةِ حَضْرَةِ رُوْحِ … وَحَضْرَةِ رُوْحِ … وَحَضْرَةِ رُوْحِ … رَحِمَهُمُ اللهُ وَغَفَرَهُمْ، الْفَاتِحَةُ",
    "latin": "Tsumma ilâ jamî‘i ahlil-qubûri mimman dzukirot asmâ’uhu fi hâdzihir risâlati, ḫadlrati rûhi…, wa ḫadlrati rûhi…, wa ḫadlrati rûhi…, roḫimahumullâhu wa ghafarahum, al-fâtiḫah",
    "translation": "Kemudian kepada semua ahli kubur, yang namanya disebutkan dalam risalah ini. Kepada…, dan kepada…, dan kepada…. Semoga Allah merahmati dan mengampuni mereka. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah."
  },
  {
    "id": "tahlil-5",
    "order": 5,
    "title": "Surah Al-Ikhlas",
    "repeatLabel": "Dibaca 3×",
    "repeatTarget": 3,
    "arab": "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ قُلْ هُوَ اللّٰهُ اَحَدٌۚ، اَللّٰهُ الصَّمَدُۚ، لَمْ يَلِدْ وَلَمْ يُوْلَدْۙ، وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَـــــدٌ ×٣",
    "latin": "Bismillâhir-raḫmânir-raḫîm(i), Qul huwallâhu aḫad, Allâhush-shamad, lam yalid wa lam yûlad, wa lam yakul lahû kufuwan aḫad 3x",
    "translation": "Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Katakanlah (Muhammad), “Dialah Allah, Yang Maha Esa. Allah tempat meminta segala sesuatu. (Allah) tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.” (3 kali)."
  },
  {
    "id": "tahlil-6",
    "order": 6,
    "title": "Tahlil & Takbir",
    "arab": "لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ",
    "latin": "Lâ ilâha illâllâhu wallâhu akbar",
    "translation": "Tiada tuhan yang layak disembah kecuali Allah. Allah maha besar."
  },
  {
    "id": "tahlil-7",
    "order": 7,
    "title": "Surah Al-Falaq",
    "arab": "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِۙ، مِنْ شَرِّ مَـــا خَلَقَۙ، وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ، وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِۙ، وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ",
    "latin": "Bismillâhir-raḫmânir-raḫîm(i), Qul a‘udzu bi rabbil-falaq, min syarri mâ khalaq, wa min syarri ghâsiqin idzâ waqab, wa min syarrin-naffâtsâti fîl-‘uqad, wa min syarri ḫâsidin idzâ ḫasad",
    "translation": "Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Katakanlah, “Aku berlindung kepada Tuhan yang menguasai subuh (fajar), dari kejahatan (makhluk yang) Dia ciptakan, dan dari kejahatan malam apabila telah gelap gulita, dan dari kejahatan (perempuan-perempuan) penyihir yang meniup pada buhul-buhul (talinya), dan dari kejahatan orang yang dengki apabila dia dengki.”"
  },
  {
    "id": "tahlil-8",
    "order": 8,
    "title": "Tahlil & Takbir",
    "arab": "لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ",
    "latin": "Lâ ilâha illâllâhu wallâhu akbar",
    "translation": "Tiada tuhan yang layak disembah kecuali Allah. Allah maha besar."
  },
  {
    "id": "tahlil-9",
    "order": 9,
    "title": "Surah An-Nas",
    "arab": "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ قُلْ اَعُوْذُ بِرَبِّ النَّاسِۙ، مَلِكِ النَّـــاسِۙ، اِلٰهِ النَّاسِۙ، مِنْ شَرِّ الْوَسْوَاسِ ەۙ الْخَنَّاسِۖ، الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِۙ، مِنَ الْجِنَّةِ وَالنَّــاسِ",
    "latin": "Bismillâhir-raḫmânir-raḫîm(i), Qul a‘udzû bi rabbin-nâs, malikin-nâs, ilahin-nâs, min syarril-waswâsil khannâs, alladzi yuwaswisu fî shudûrin-nâs, minal-jinnati wan-nâs.",
    "translation": "Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Katakanlah, “Aku berlindung kepada Tuhannya manusia, raja manusia, sembahan manusia, dari kejahatan (bisikan) setan yang bersembunyi, yang membisikkan (kejahatan) ke dalam dada manusia, dari (golongan) jin dan manusia.”"
  },
  {
    "id": "tahlil-10",
    "order": 10,
    "title": "Tahlil & Takbir",
    "arab": "لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ",
    "latin": "Lâ ilâha illâllâhu wa Allâhu Akbar",
    "translation": "Tiada tuhan yang layak disembah kecuali Allah. Allah maha besar."
  },
  {
    "id": "tahlil-11",
    "order": 11,
    "title": "Surah Al-Fatihah",
    "arab": "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَۙ، الرَّحْمٰنِ الرَّحِيْمِۙ، مٰلِكِ يَوْمِ الدِّيْنِۗ، اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُۗ، اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَۙ، صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ ەۙ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ",
    "latin": "Bismillâhir-raḫmânir-raḫîm(i), al-ḫamdu lillâhi rabbil-‘âlamîn, Ar-raḫmânir-raḫîm, mâliki yaumid-dîn, iyyâka na‘budu wa iyyâka nasta‘în, ihdinâsh-shirâthal-mustaqîm, shirâtal ladzîna an‘amta ‘alaihim ghairil-maghdlûbi ‘alaihim wa lâdl-dlâllîn. Âmîn",
    "translation": "Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Segala puji bagi Allah, Tuhan semesta alam. Yang maha pengasih lagi maha penyayang. Yang menguasai hari pembalasan. Hanya kepada-Mu kami menyembah. Hanya kepada-Mu pula kami memohon pertolongan. Tunjukkanlah kami ke jalan yang lurus, yaitu jalan orang-orang yang telah Kauanugerahi nikmat kepada mereka, bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat. Semoga Kaukabulkan permohonan kami."
  },
  {
    "id": "tahlil-12",
    "order": 12,
    "title": "Awal Surah Al-Baqarah (Ayat 1–5)",
    "arab": "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، الۤــــــمّۤۚ، ذٰلِكَ الْكِتٰبُ لَا رَيْبَۛ فِيْهِۛ هُدًى لِّلْمُتَّقِيْنَۙ، الَّذِيْنَ يُؤْمِنُوْنَ بِالْغَيْبِ وَيُقِيْمُوْنَ الصَّلٰوةَ وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُوْنَۙ، وَالَّذِيْنَ يُؤْمِنُوْنَ بِمَآ اُنْزِلَ اِلَيْكَ وَمَآ اُنْزِلَ مِنْ قَبْلِكَ ۚ وَبِالْاٰخِرَةِ هُمْ يُوْقِنُوْنَۗ، اُولٰۤىِٕكَ عَلٰى هُدًى مِّنْ رَّبِّهِمْۙ وَاُولٰۤىِٕكَ هُمُ الْمُفْلِحُوْنَ",
    "latin": "Bismillâhir-rahmânir-rahîm(i), Alif Lâm Mîm, dzâlikal-kitâbu lâ raiba fîhi, hudal-lilmuttaqîn, al-ladzîna yu’minûna bil-ghaibi wa yuqîmûnash-shalâta wa mimmâ razaqnâhum yunfiqûn, wal-ladzîna yu’minûna bimâ unzila ilaika wa mâ unzila min qablika, wa bil-âkhirati hum yûqinûn, ulâ’ika ‘alâ hudam mir rabbihim wa ulâ’ika humul-mufliḫûn.",
    "translation": "Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Alif lam mim. Demikian itu kitab ini tidak ada keraguan padanya. Sebagai petunjuk bagi mereka yang bertakwa. Yaitu mereka yang beriman kepada yang ghaib, yang mendirikan shalat, dan menafkahkan sebagian rezeki yang kami anugerahkan kepada mereka. Dan mereka yang beriman kepada kitab Al-Qur’an yang telah diturunkan kepadamu (Muhammad ﷺ) dan kitab-kitab yang telah diturunkan sebelumnya, serta mereka yakin akan adanya kehidupan akhirat. Mereka itulah yang tetap mendapat petunjuk dari tuhannya. Merekalah orang orang yang beruntung."
  },
  {
    "id": "tahlil-13",
    "order": 13,
    "title": "Surah Al-Baqarah Ayat 163",
    "arab": "وَإِلٰهُكُمْ إِلٰهٌ وَّاحِدٌ لَا إِلٰهَ إِلَّا هُوَ الرَّحْمٰنُ الرَّحِيمُ",
    "latin": "Wa ilâhukum ilâhuw wâḫidul lâ ilâha illa Huwar-raḫmânur-raḫîm.",
    "translation": "Artinya, “Dan Tuhan kalian adalah Tuhan yang maha esa. Tiada tuhan yang layak disembah kecuali Dia yang maha pengasih lagi maha penyayang.”"
  },
  {
    "id": "tahlil-14",
    "order": 14,
    "title": "Ayat Kursi (Al-Baqarah Ayat 255)",
    "arab": "اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّوْمُ ەۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗٓ اِلَّا بِاِذْنِهٖۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖٓ اِلَّا بِمَا شَاۤءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ",
    "latin": "Allahu lâ ilâha illa huwal-ḫayyul-qayyûm(u). Lâ ta’khudzuhû sinatuw wa lâ naûm(u). Lahû mâ fis-samâwâti wa mâ fil-ardl. Man dzal ladzî yasyfa’u ‘indahû illâ bi idznih(i). Ya’lamu mâ baina aidîhim wa mâ khalfahum. Wa lâ yuḫithûna bi syai’in min ‘ilmihî illâ bimâ syâ’a wasi’a kursiyyuhus-samawâti wal-ardl. Wa lâ ya’ûduhu ḫifdhuhumâ wahuwal-‘aliyyul-adhîm.",
    "translation": "Allah, tiada yang layak disembah kecuali Dia yang hidup kekal lagi berdiri sendiri. Tidak mengantuk dan tidak tidur. Milik-Nya apa yang ada di langit dan di bumi. Tiada yang dapat memberikan syafaat di sisi-Nya kecuali dengan izin-Nya. Dia mengetahui apa yang ada di hadapan dan di belakang mereka. Mereka tidak mengetahui sesuatu dari ilmu-Nya kecuali apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dia tidak merasa berat menjaga keduanya. Dia maha tinggi lagi maha agung."
  },
  {
    "id": "tahlil-15",
    "order": 15,
    "title": "Akhir Surah Al-Baqarah (Ayat 284–286)",
    "arab": "لِلّٰهِ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ وَاِنْ تُبْدُوْا مَا فِيْٓ اَنْفُسِكُمْ اَوْ تُخْفُوْهُ يُحَاسِبْكُمْ بِهِ اللّٰهُۗ فَيَغْفِرُ لِمَنْ يَّشَاۤءُ وَيُعَذِّبُ مَنْ يَّشَاۤءُۗ وَاللّٰهُ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ، اٰمَنَ الرَّسُوْلُ بِمَآ اُنْزِلَ اِلَيْهِ مِنْ رَّبِّهٖ وَالْمُؤْمِنُوْنَۗ كُلٌّ اٰمَنَ بِاللّٰهِ وَمَلٰۤىِٕكَتِهٖ وَكُتُبِهٖ وَرُسُلِهٖۗ لَا نُفَرِّقُ بَيْنَ اَحَدٍ مِّنْ رُّسُلِهٖۗ وَقَالُوْا سَمِعْنَا وَاَطَعْنَا غُفْرَانَكَ رَبَّنَا وَاِلَيْكَ الْمَصِيْرُ، لَا يُكَلِّفُ اللّٰهُ نَفْسًا اِلَّا وُسْعَهَاۗ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْۗ رَبَّنَا لَا تُؤَاخِذْنَآ اِنْ نَّسِيْنَآ اَوْ اَخْطَأْنَاۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَآ اِصْرًا كَمَا حَمَلْتَهٗ عَلَى الَّذِيْنَ مِنْ قَبْلِنَاۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهٖۚ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ×٧ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    "latin": "Lillâhi mâ fis-samawâti wa mâ fil-ardli, wa in tubdû mâ fî anfusikum au tukhfûhu yuḫâsibkum bihillah. Fayaghfiru limay yasyâ’u wa yu‘adzdzibu may yasyâ’u. Wallahu ‘alâ kulli syai’in qadîr. Âmanar-rasûlu bimâ unzila ilaihi mir rabbihi wal-mu’minûn(a), kullun âmana billâhi wa malâ’ikatihi wa kutubihi wa rusulih(i). Lâ nufarriqu baina aḫadim mir-rusulihi wa qâlû sami‘nâ wa atha‘nâ gufrânaka rabbanâ wa ilaikal-mashîr. La yukallifullâhu nafsan illâ wus‘ahâ lahâ mâ kasabat wa ‘alaihâ mâk tasabat. Rabbanâ la tu’akhidhnâ in nasînâ au akhtha’na rabbanâ walâ taḫmil alainâ ishran kamâ ḫamaltahu ‘alal-ladzinâ min qablinâ rabbanâ wa lâ tuḫammilnâ mâ lâ thâqata lanâ bihi wa‘fu ‘annâ waghfir lanâ warḫamnâ 7x Anta maulânâ fanshurnâ ‘alal qaumil kâfirîn.",
    "translation": "Hanya milik Allah segala yang ada di langit dan yang ada di bumi. Jika kamu menyatakan atau merahasiakan apa saja yang di hatimu, maka kamu dengan itu semua tetap akan diperhitungkan oleh Allah. Dia akan mengampuni dan menyiksa orang yang dikehendaki. Allah maha kuasa atas segala sesuatu. Rasulullah dan orang-orang yang beriman mempercayai apa saja yang diturunkan kepadanya dari Tuhannya. Semuanya beriman kepada Allah, para malaikat-Nya, kitab-kitab-Nya, dan kepada para utusan-Nya. ‘Kami tidak membeda-bedakan seorang rasul dari lainnya.’ Mereka berkata, ‘Kami mendengar dan kami menaati. Ampunan-Mu, wahai Tuhan kami, yang kami harapkan. Hanya kepada-Mu tempat kembali.’ Allah tidak membebani seseorang kecuali dengan kemampuannya. Ia mendapat balasan atas apa yang dia perbuat dan siksaan dari apa yang dia lakukan. ‘Tuhan kami, janganlah Kau siksa kami jika kami terlupa atau salah. Tuhan kami, jangan Kau tanggungkan pada kami dengan beban berat sebagaimana Kaubebankan kaum sebelum kami. Jangan pula Kaubebankan pada kami sesuatu yang kami tidak mampu. Ampunilah kami. Kasihanilah kami. Kau pemimpin kami. Tolonglah kami menghadapi golongan kafir."
  },
  {
    "id": "tahlil-16",
    "order": 16,
    "title": "Permohonan Rahmat (Irhamna Yaa Arhamar Raahimiin)",
    "repeatLabel": "Dibaca 7×",
    "repeatTarget": 7,
    "arab": "ارْحَمْنَا، يَا أَرْحَمَ الرَّاحِمِيْنَ ×٧",
    "latin": "Irḫamnâ yâ arḫamar-râḫimîn 7x",
    "translation": "Kasihani kami, wahai Tuhan yang maha kasih (7 kali)."
  },
  {
    "id": "tahlil-17",
    "order": 17,
    "title": "Surah Hud Ayat 73",
    "arab": "رَحْمَةُ اللهِ وَبَرَكَاتُهُ عَلَيْكُمْ أَهْلَ الْبَيْتِ إِنَّهُ حَمِيْدٌ مَّجِيْدٌ",
    "latin": "Raḫmatul-lâhi wa barakâtuhu ‘alaikum ahlal-baiti innahu ḫamîdun majîd",
    "translation": "Dan rahmat Allah serta berkah-Nya (kami harapkan) melimpah di atas kamu sekalian wahai ahlul bait. Sungguh Dia maha terpuji lagi maha pemurah."
  },
  {
    "id": "tahlil-18",
    "order": 18,
    "title": "Surah Al-Ahzab Ayat 33",
    "arab": "إِنَّمَا يُريِدُ اللهُ لِيُذْهِبَ عَنْكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيْرًا",
    "latin": "Innamâ yurîdullâhu liyudzhiba ‘ankumur-rijsa ahlal-baiti wa yuthahhira kum tathhîra",
    "translation": "Sungguh Allah berkehendak menghilangkan segala kotoran padamu, wahai ahlul bait, dan menyucikanmu sebersih-bersihnya."
  },
  {
    "id": "tahlil-19",
    "order": 19,
    "title": "Surah Al-Ahzab Ayat 56",
    "arab": "إِنَّ اللهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ، يَا أَيُّهَا الَّذِيْنَ أٰمَنُوْا صَلُّوْا عَلَيْهِ وَسَلِّمُوْا تَسْلِيْمًا",
    "latin": "Innallâha wa malâ’ikatahu yushallûna ‘alan-nabiyyi yâ ayyuhal-ladzina âmanû shallû ‘alaihi wa sallimû taslîmâ",
    "translation": "Sungguh Allah dan para malaikat-Nya bershalawat untuk nabi. Wahai orang-orang yang beriman, bacalah shalawat untuknya dan ucapkanlah salam penghormatan kepadanya."
  },
  {
    "id": "tahlil-20",
    "order": 20,
    "title": "Shalawat Afdhalash-Shalaah (Nuuril Hudaa)",
    "arab": "اَللّٰهُمَّ صَلِّ أَفْضَلَ الصَّلَاةِ عَلَى أَسْعَدِ مَخْلُوْقَاتِكَ نُوْرِ الْهُدَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَسَلِّمْ، عَدَدَ مَعْلُوْمَاتِكَ وَمِدَادَ كَلِمَاتِكَ كُلَّمَا ذَكَرَكَ الذَّاكِرُوْنَ وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُوْنَ",
    "latin": "Allâhumma shalli afdlalash-shalâti ‘alâ as‘adi makhlûqôtika nûril-hudâ sayyidinâ Muḫammadin wa ‘alâ âlihi wa shaḫbihi wa sallim, ‘adada ma‘lûmâtika wa midâda kalimâtika kullamâ dzakaradz dzâkirûna wa ghafala ‘an dzikrikal ghâfilûn",
    "translation": "Ya Allah, tambahkanlah rahmat dan kesejahteraan untuk makhluk paling bahagia, cahaya petunjuk, pemimpin dan tuan kami, Nabi Muhammad ﷺ, serta keluarganya, sebanyak pengetahuan-Mu dan sebanyak tinta kalimat-kalimat-Mu pada saat dzikir orang-orang yang ingat dan pada saat lengah orang-orang yang lalai berzikir kepada-Mu."
  },
  {
    "id": "tahlil-21",
    "order": 21,
    "title": "Shalawat Afdhalash-Shalaah (Syamsidl-Dluhaa)",
    "arab": "اَللّٰهُمَّ صَلِّ أَفْضَلَ الصَّلَاةِ عَلَى أَسْعَدِ مَخْلُوْقَاتِكَ شَمْسِ الضُّحَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَسَلِّمْ، عَدَدَ مَعْلُوْمَاتِكَ وَمِدَادَ كَلِمَاتِكَ كُلَّمَا ذَكَرَكَ الذَّاكِرُوْنَ وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُوْنَ",
    "latin": "Allâhumma shalli afdlalash shalati ‘alâ as‘adi makhlûqôtika syamsidl dluḫâ sayyidinâ Muḫammadin wa ‘alâ âlihi wa shaḫbihi wa sallim, ‘adada ma‘lûmâtika wa midâda kalimâtika kullamâ dzakaradz dzâkirûna wa ghafala ‘an dzikrikal ghâfilûn",
    "translation": "Ya Allah, tambahkanlah rahmat dan kesejahteraan untuk makhluk paling bahagia, matahari dhuha, pemimpin dan tuan kami, Nabi Muhammad ﷺ, serta keluarganya, sebanyak pengetahuan-Mu dan sebanyak tinta kalimat-kalimat-Mu pada saat dzikir orang-orang yang ingat dan pada saat lengah orang-orang yang lalai berzikir kepada-Mu."
  },
  {
    "id": "tahlil-22",
    "order": 22,
    "title": "Shalawat Afdhalash-Shalaah (Badrid-Dujaa)",
    "arab": "اَللّٰهُمَّ صَلِّ أَفْضَلَ الصَّلَاةِ عَلَى أَسْعَدِ مَخْلُوْقَاتِكَ بَدْرِ الدُّجَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَسَلِّمْ، عَدَدَ مَعْلُوْمَاتِكَ وَمِدَادَ كَلِمَاتِكَ كُلَّمَا ذَكَرَكَ الذَّاكِرُوْنَ وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُوْنَ",
    "latin": "Allâhumma shalli afdlalash-shalati ‘alâ as‘adi makhlûqôtika badrid-dujâ sayyidinâ Muḫammadin wa ‘alâ âlihi wa shaḫbihi wa sallim, ‘adada ma‘lûmâtika wa midâda kalimâtika kullamâ dzakaradz-dzâkirûna wa ghafala ‘an dzikrikal-ghâfilûn",
    "translation": "Ya Allah, tambahkanlah rahmat dan kesejahteraan untuk makhluk paling bahagia, purnama kegelapan, pemimpin dan tuan kami, Nabi Muhammad ﷺ, serta keluarganya, sebanyak pengetahuan-Mu dan sebanyak tinta kalimat-kalimat-Mu pada saat dzikir orang-orang yang ingat dan pada saat lengah orang-orang yang lalai berzikir kepada-Mu."
  },
  {
    "id": "tahlil-23",
    "order": 23,
    "title": "Ridha Allah atas Para Sahabat Nabi",
    "arab": "وَسَلِّمْ وَرَضِيَ اللهُ تَعَالَى عَنْ سَادَاتِنَا أَصْحَابِ رَسُوْلِ اللهِ أَجْمَعِيْنَ",
    "latin": "Wa sallim wa radliyallahu ta‘âla ‘an sâdâtinâ ash-ḫabi rasulillah ajma‘în",
    "translation": "Semoga Allah yang maha suci dan tinggi meridhai seluruh sahabat Rasulullah."
  },
  {
    "id": "tahlil-24",
    "order": 24,
    "title": "Hasbunallah wa Ni'mal Wakiil",
    "arab": "حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ، نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيْرُ",
    "latin": "Ḫasbunâllâhu wa ni‘mal wakîl, ni‘mal maula w ani‘man nashîr",
    "translation": "Cukup Allah bagi kami. Dia sebaik-baik wakil (Surat Ali Imran ayat 173). Dia sebaik-baik pemimpin dan penolong (Surat Al-Anfal ayat 40)."
  },
  {
    "id": "tahlil-25",
    "order": 25,
    "title": "Kalimat Hauqalah",
    "arab": "وَلَاحَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ العَلِيِّ الْعَظِيْمِ",
    "latin": "Wa lâ ḫaula wa lâ quwwata illâ billâhil ‘aliyyil-‘adhim",
    "translation": "Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah yang maha tinggi dan agung."
  },
  {
    "id": "tahlil-26",
    "order": 26,
    "title": "Istighfar",
    "repeatLabel": "Dibaca 3×",
    "repeatTarget": 3,
    "arab": "أَسْتَغْفِرُ اللهَ الْعَـــظِيْمَ ×٣",
    "latin": "Astaghfirullâhal-‘adhîm 3 x",
    "translation": "Saya mohon ampun kepada Allah yang maha agung (3 kali)."
  },
  {
    "id": "tahlil-27",
    "order": 27,
    "title": "Pengantar Tahlil (Afdhaludz-Dzikri)",
    "arab": "أَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ لَا إِلٰهَ إِلَّا اللهُ، حَيٌّ مَوْجُوْدٌ",
    "latin": "Afdlaludz dzikri fa‘lam annahu lâ ilâha illallâhu ḫayyun maujûd(un)",
    "translation": "Sebaik-baik dzikir–ketahuilah–adalah lafal ‘Lâ ilâha illallâh’, tiada tuhan selain Allah, Dzat yang Mahahidup dan Wujud."
  },
  {
    "id": "tahlil-28",
    "order": 28,
    "title": "Tahlil (Hayyun Ma'buud)",
    "arab": "لَا إِلٰهَ إِلَّا اللهُ، حَيٌّ مَعْبُوْدٌ",
    "latin": "La ilâha illâllâhu ḫayyun ma‘bûd",
    "translation": "Tiada tuhan selain Allah, Dzat yang mahahidup dan disembah.”"
  },
  {
    "id": "tahlil-29",
    "order": 29,
    "title": "Tahlil (Hayyun Baaqin)",
    "arab": "لَاَ إِلٰهَ إِلَّا اللهُ، حَيٌّ بَاقٍ",
    "latin": "La ilâha illâllâhu ḫayyun bâq",
    "translation": "Tiada tuhan selain Allah, Dzat yang Mahahidup dan kekal."
  },
  {
    "id": "tahlil-30",
    "order": 30,
    "title": "Dzikir Tahlil (Laa Ilaaha Illallaah)",
    "repeatLabel": "Dibaca 100×",
    "repeatTarget": 100,
    "arab": "لَا إِلٰهَ إِلَّا اللهُ ×١٠٠",
    "latin": "La ilâha illâllâh 100x",
    "translation": "Tiada tuhan selain Allah (100 kali)."
  },
  {
    "id": "tahlil-31",
    "order": 31,
    "title": "Shalawat Nabi",
    "repeatLabel": "Dibaca 2×",
    "repeatTarget": 2,
    "arab": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ اَللّٰهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ ×٢",
    "latin": "Allâhumma shalli ‘alâ sayyidinâ Muḫammadin, Allâhumma shalli ‘alaihi wa sallim",
    "translation": "Ya Allah, limpahkan rahmat takzim dan keselamatan kepada pemimpin kami, Nabi Muhammad (2 kali)."
  },
  {
    "id": "tahlil-32",
    "order": 32,
    "title": "Tasbih ('Adada Maa Khalaqallaah)",
    "repeatLabel": "Dibaca 7×",
    "repeatTarget": 7,
    "arab": "سُبْحَــانَ اللهِ عَدَدَ مَـــا خَلَقَ اللهُ ×٧",
    "latin": "Subḫânallâhi ‘adada mâ khalaqallâhu",
    "translation": "Mahasuci Allah sebanyak makhluk yang Allah ciptakan (7 kali)."
  },
  {
    "id": "tahlil-33",
    "order": 33,
    "title": "Tasbih (Subhaanallaahi wa Bihamdihi)",
    "repeatLabel": "Dibaca 33×",
    "repeatTarget": 33,
    "arab": "سُبحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيْمِ ×٣٣",
    "latin": "Subḫânallâhi wa biḫamdihi subḫânallâhil ‘adhîm",
    "translation": "Mahasuci Allah dengan segala pujian untuk-Nya. Mahasuci Allah yang Mahaagung (33 kali)"
  },
  {
    "id": "tahlil-34",
    "order": 34,
    "title": "Shalawat Habibika",
    "repeatLabel": "Dibaca 2×",
    "repeatTarget": 2,
    "arab": "اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَسَلِّمْ ×٢",
    "latin": "Allâhumma shalli ‘alâ ḫabîbika sayyidinâ Muḫammadin wa âlihi wa shaḫbihi wa sallim 2x",
    "translation": "Ya Allah, limpahkan rahmat takzim dan keselamatan kepada kekasih-Mu, pemimpin kami, Nabi Muhammad, berikut keluarga dan sahabatnya (2 kali)."
  },
  {
    "id": "tahlil-35",
    "order": 35,
    "title": "Shalawat Penutup Dzikir",
    "arab": "اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ أَجْمَعِيْنَ",
    "latin": "Allâhumma shalli ‘alâ ḫabîbika sayyidinâ Muḫammadin wa ‘alâ âlihi wa shaḫbihi wa bârik wa sallim ajma‘în",
    "translation": "Ya Allah, limpahkanlah rahmat kepada kekasih-Mu, pemimpin kami, Nabi Muhammad, berikut keluarga dan sahabatnya. Limpahkanlah pula berkah dan keselamatan kepada mereka semua."
  },
  {
    "id": "tahlil-36",
    "order": 36,
    "title": "Doa Tahlil · Pembukaan, Tahmid & Shalawat",
    "arab": "أَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ، بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ، الْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ، حَمْدَ الشَّاكِرِيْنَ حَمْدَ النَّاعِمِيْنَ، حَمْدًا يُّوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ، اللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَّعَلَى اٰلِ سَيِّدِنَا مُحِمَّدٍ",
    "latin": "A‘ûdzubillâhi minasy-syaithâr-rajîm, bismillâhir-raḫmânir-raḫîm, al-ḫamdulillâhi rabbil-‘alamîn, ḫamdasy syâkirin, ḫamdan nâ‘imîn, ḫamdan yuwâfî ni‘amahu wa yukâfî’u mazîdah(u), yâ rabbanâ lakal-ḫamdu kamâ yanbaghî lijalâli wajhika wa ‘adhîmi sulthânika, allâhumma shalli ‘alâ sayyidinâ Muḫammadin wa ‘alâ âli sayyidinâ Muḫammadin.",
    "translation": "Aku berlindung diri kepada Engkau dari setan yang di rajam. Dengan nama Allah yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan seru sekalian alam, sebagaimana orang-orang yang bersyukur dan orang yang memperoleh nikmat sama memuji, dengan pujian yang sesuai dengan nikmatnya dan memungkinkan di tambah nikmatnya. Tuhan kami, hanya Engkau segala puji, sebagaimana yang patut terhadap kemuliaan Engkau dan keagungan Engkau. Ya Allah tambahkanlah kesejahteraan dan keselamatan kepada penghulu kami Nabi Muhammad dan kepada keluarganya."
  },
  {
    "id": "tahlil-37",
    "order": 37,
    "title": "Doa Tahlil · Hadiah Pahala Bacaan kepada Ahli Kubur",
    "arab": "اَللّٰهُمَّ تَقَبَّلْ وَأَوْصِلْ ثَوَابَ مَا قَرَاْنَاهُ مِنَ الْقُرْآنِ الْعَظِيْمِ وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا وَمَا صَلَّيْنَا عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى حَضَرَةِ حَبِيْبِنَا وَشَفِيْعِنَا وَقُرَّةِ أَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى جَمِيْعِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْمُصَنِّفِيْنَ الْمُخْلِصِيْنَ وَجَمِيْعِ الْمُجَاهِدِيْنَ فِي سَبِيْلِ اللهِ رَبِّ الْعَلَمِيْنَ وَالْمَلَائِكَةِ الْمُقَرَّبِيْن، خُصُوْصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجِيْلَانِيّ، ثُمَّ إِلَى أَرْوَاحِ جَمِيْعِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ وَمَغَارِبِهَا بَرِّهَا وَبَحْرِهَا خُصُوْصًا إِلَى آبَائِنَا وَاُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا، وَنَخَصُّ خَصُوْصًا إِلَى مَنِ اجْتَمَعْنَا هٰهُنَا بِسَبَبِهِ وَلِأَجْلِهِ",
    "latin": "Allâhumma taqabbal wa aushil tsawâba mâ qara’nâhu minal-qur’anil-‘adhîmi wa mâ hallalnâ wamâ sabbaḫnâ wamâstaghfarnâ wamâ shallainâ ‘alâ sayyidinâ Muḫammadin shallallâhu ‘alaihi wa sallamâ hadiyyatan wâshilatan wa raḫmatan nâzilatan wa barakatan syâmilatan ilâ ḫadlrati ḫabîbinâ wa syafî‘nâ wa qurrati a‘yuninâ sayyidinâ wa maulana Muḫammadin shallallâhu ‘alaihi wa sallamâ, wa ilâ jamî‘i ikhwânihi minal-anbiyâ’i wal mursalîna wal-auliyâ’i wasy-syuhadâ’i wash-shaliḫina wash-shaḫâbati wat-tâbi‘înâ wal-‘ulamâ’il-‘âmilîna wal-mushannifînal-mukhlashîna wa jamî‘il-mujâhidînâ fî sabîlillâhi rabbil-‘âlamîna wal-malâ’ikatil-muqarrabîna, khusûshan ilâ sayyidinâsy-Syaikhi Abdil Qâdir al-Jîlâni, tsumma ilâ arwâhi jami‘i ahlil-qubûri minal-muslimînâ wal-muslimâti wal-mu’minînâ wal-mu’minâti min masyâriqil-ardli wa maghâribihâ barrihâ wa baḫrihâ khusushan ilâ âbâ’inâ wa ummahâtinâ wa ajdâdinâ wa jaddâtinâ, wa nakhushshu khusûshan ilâ man ijtama‘nâ hahunâ bisababihi wa liajlihi.",
    "translation": "Ya Allah, terimalah dan sampaikanlah pahala ayat-ayat Quranul ‘adhim yang telah kami baca, tahlil kami, tasbih dan istighfar kami, dan bacaan shalawat kami kepada penghulu kami Nabi Muhammad dan kepada keluarganya. Sebagai hadiah yang bisa sampai, rahmat yang turun, dan berkah yang cukup kepada kekasih kami, penolong dan buah mata kami, penghulu dan pemimpin kami, yaitu Nabi Muhammad ﷺ, kepada semua temannya dari para Nabi dan para Utusan, kepada para wali, pahlawan yang gugur (Syuhada), orang-orang yang salih, para sahabat, dan tabi’in (para pengikutnya); kepada para ulama yang mengamalkan ilmunya, para pengarang yang ikhlas, kepada semua pejuang di jalan Allah (membela agama-Nya), Allah raja seru sekalian alam; dan kepada para Malaikat muqarrabin, terutama Syekh Abdul Qadir al-Jilani, kemudian kepada ahli kubur, muslim yang laki-laki dan yang perempuan, mukmin yang laki-laki dan yang perempuan, dari dunia timur dan barat di darat dan di laut, terutama lagi kepada bapak-bapak kami, ibu-ibu kami, nenek-nenek kami yang laki-laki dan yang perempuan, lebih terutama lagi kepada orang yang menyebabkan kami sekalian berkumpul di sini dan untuk keperluannya."
  },
  {
    "id": "tahlil-38",
    "order": 38,
    "title": "Doa Tahlil · Permohonan Ampunan & Rahmat Ahli Kubur",
    "arab": "اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ، اَللّٰهُمَّ أَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلَى أَهْلِ الْقُبُوْرِ مِنْ أَهْلِ لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَّسُوْلُ اللهِ",
    "latin": "Allâhummaghfirlahum warḫamhum wa ‘âfihim wa‘fu ‘anhum, allâhumma anzilir-raḫmata wal-maghfirata ‘alâ ahlil-qubûri min ahli lâ ilâha illallâhu muḫammadur-rasûlullahi",
    "translation": "Ya Allah ampunilah mereka, kasihanilah mereka, dan maafkanlah mereka. Ya Allah turunkanlah rahmat, dan ampunan kepada ahlul kubur yang ahli mengucapkan “Laa ilaaha illaallah, Muhammadur rasulullah” (Tidak ada tuhan selain Allah, Muhammad Utusan Allah)."
  },
  {
    "id": "tahlil-39",
    "order": 39,
    "title": "Doa Tahlil · Doa Kebaikan Dunia Akhirat & Penutup",
    "arab": "رَبَّنَا أَرِنَا الْحَقَّ حَقًّا وَّارْزُقْنَا اتِّبَاعَهُ، وَأَرِنَا الْبَاطِلَ بَاطِلًا وَّارْزُقْنَا اجْتِنَابَهُ، رَبَّنَا اٰتِنَا فِي الدُّنْيَا حَسَنَةً وَّفِي الْآخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ، سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَلَمِيْنَ، اَلْفَاتِحَة",
    "latin": "Rabbanâ arinâl-ḫaqqa ḫaqqan warzuqnât-tibâ‘ah, wa arinâl-bâthila bâthilan warzuqnâj tinâbah. Rabbanâ âtinâ fid-dunyâ ḫasanatan wa fil-âkhirati ḫasanatan wa qinâ ‘adzaban-nâr. Subḫâna rabbika rabbil-‘izzati ‘ammâ yashifun, wa salamun ‘alal-mursalîn, wal-ḫamdulillâhi rabbil-‘âlamîn. Al-fâtiḫah..",
    "translation": "Tuhan kami, tunjukkanlah kami kebenaran dengan jelas, jadikanlah kami pengikutnya, tunjukkanlah kami perkara batil dengan jelas, dan jadikanlah kami menjauhinya. Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat, dan jagalah kami dari siksa api neraka, Maha Suci Tuhanku, tuhan yang bersih dari sifat yang di berikan oleh orang-orang kafir, semoga keselamatan tetap melimpahkan kepada para Utusannya dan segala puji bagi Allah Tuhan seru sekalian Alam. Al Fatihah."
  }
];
