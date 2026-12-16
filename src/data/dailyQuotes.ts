export interface DailyQuote {
  arab: string;
  translation: string;
  ref: string;
  tafsir: string;
}

export const DAILY_QUOTES: DailyQuote[] = [
  {
    arab: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translation: 'Sesungguhnya bersama kesulitan ada kemudahan.',
    ref: 'QS. Al-Insyirah : 6',
    tafsir:
      'Allah menegaskan dengan penuh kepastian bahwa setiap ujian dan kesempitan hidup selalu disertai jalan keluar dan kemudahan. Ayat ini menumbuhkan harapan agar hati tetap tenang, sabar, dan tidak berputus asa dalam menghadapi cobaan.',
  },
  {
    arab: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    translation: 'Ingatlah kepada-Ku, niscaya Aku ingat pula kepadamu. Bersyukurlah kepada-Ku, dan janganlah kamu mengingkari nikmat-Ku.',
    ref: 'QS. Al-Baqarah : 152',
    tafsir:
      'Mengingat Allah melalui sholat, dzikir, dan amal kebaikan adalah sumber ketenangan jiwa sekaligus sebab datangnya rahmat dan pertolongan-Nya. Bersyukur atas setiap karunia menjaga hati dari keluh kesah dan menambah keberkahan hidup.',
  },
  {
    arab: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    translation: 'Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.',
    ref: 'QS. Ar-Ra\'d : 28',
    tafsir:
      'Ketenteraman sejati tidak lahir dari banyaknya harta atau pujian manusia, melainkan dari kedekatan hati kepada Allah. Ketika lisan dan jiwa terbiasa berdzikir, kegelisahan perlahan reda digantikan rasa damai.',
  },
  {
    arab: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
    translation: 'Dan Dia bersama kamu di mana saja kamu berada.',
    ref: 'QS. Al-Hadid : 4',
    tafsir:
      'Ilmu dan pengawasan Allah meliputi seluruh hamba-Nya di setiap tempat dan keadaan. Kesadaran ini menenangkan orang yang beriman saat merasa sendiri sekaligus menjaga sikap agar senantiasa jujur dan berhati-hati.',
  },
  {
    arab: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    translation: 'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.',
    ref: 'QS. Al-Baqarah : 201',
    tafsir:
      'Doa sapu jagat ini merangkum seluruh kebutuhan manusia: kesehatan, rezeki halal, keluarga rukun, ilmu yang bermanfaat di dunia, serta ampunan dan kebahagiaan abadi di akhirat.',
  },
  {
    arab: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    translation: 'Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.',
    ref: 'QS. Al-Baqarah : 286',
    tafsir:
      'Setiap amanah dan ujian yang datang telah ditakar sempurna oleh Allah sesuai batas kekuatan hamba-Nya. Tidak ada beban yang melampaui daya tahan seseorang bila ia terus berikhtiar dan berserah diri.',
  },
  {
    arab: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    translation: 'Siapa yang bertawakal kepada Allah, niscaya Allah akan mencukupkan keperluannya.',
    ref: 'QS. At-Talaq : 3',
    tafsir:
      'Tawakal bukan berarti berdiam diri, melainkan menyempurnakan ikhtiar lalu menyerahkan hasil terbaik kepada Allah. Orang yang hatinya bersandar kuat kepada-Nya akan diberi kecukupan dan jalan keluar dari arah yang tidak disangka.',
  },
  {
    arab: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    translation: 'Sesungguhnya Allah beserta orang-orang yang sabar.',
    ref: 'QS. Al-Baqarah : 153',
    tafsir:
      'Kebersamaan Allah bersama orang yang sabar bermakna pertolongan, bimbingan, dan penjagaan khusus. Kesabaran dalam taat, menjauhi maksiat, dan menerima ujian menjadi kunci datangnya keberhasilan.',
  },
  {
    arab: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
    translation: 'Dan Kami tidak mengutus engkau (Muhammad), melainkan untuk menjadi rahmat bagi seluruh alam.',
    ref: 'QS. Al-Anbiya : 107',
    tafsir:
      'Kehadiran Rasulullah membawa kasih sayang, kedamaian, dan akhlak mulia bagi seluruh makhluk. Meneladani beliau berarti menghadirkan kebaikan dan manfaat bagi keluarga, tetangga, dan lingkungan sekitar.',
  },
  {
    arab: 'ادْعُونِي أَسْتَجِبْ لَكُمْ',
    translation: 'Berdoalah kepada-Ku, niscaya akan Aku perkenankan bagimu.',
    ref: 'QS. Ghafir : 60',
    tafsir:
      'Allah sendiri yang memerintahkan hamba-Nya untuk berdoa dan berjanji mengabulkannya. Doa adalah bukti kerendahan hati sekaligus pintu terbukanya pertolongan Allah di waktu yang paling tepat.',
  },
  {
    arab: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ',
    translation: 'Dan tolong-menolonglah kamu dalam mengerjakan kebajikan dan takwa.',
    ref: 'QS. Al-Ma\'idah : 2',
    tafsir:
      'Islam sangat menekankan semangat gotong royong dalam kebaikan, seperti memakmurkan masjid, membantu sesama yang kesulitan, dan menjaga kerukunan bermasyarakat.',
  },
  {
    arab: 'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ',
    translation: 'Sesungguhnya sholat itu mencegah dari perbuatan keji dan mungkar.',
    ref: 'QS. Al-Ankabut : 45',
    tafsir:
      'Sholat yang dikerjakan dengan khusyuk dan terjaga waktunya membentuk benteng moral yang kuat. Ia meluruskan perilaku, menghaluskan budi pekerti, dan menjauhkan seseorang dari perbuatan yang merugikan.',
  },
  {
    arab: 'وَبِالْوَالِدَيْنِ إِحْسَانًا',
    translation: 'Dan berbuat baiklah kepada kedua orang tua.',
    ref: 'QS. Al-Isra : 23',
    tafsir:
      'Berbakti kepada kedua orang tua dengan tutur kata lembut, kesabaran, dan doa yang tulus adalah amal yang sangat agung di sisi Allah serta menjadi sebab turunnya keberkahan dalam hidup.',
  },
  {
    arab: 'إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ',
    translation: 'Sesungguhnya yang paling mulia di antara kamu di sisi Allah ialah orang yang paling bertakwa.',
    ref: 'QS. Al-Hujurat : 13',
    tafsir:
      'Kemuliaan manusia tidak diukur dari kedudukan, rupa, atau kekayaan, melainkan dari ketakwaan, kejujuran, dan kebaikan hati. Ayat ini menumbuhkan sikap rendah hati dan saling menghormati.',
  },
  {
    arab: 'فَاسْتَبِقُوا الْخَيْرَاتِ',
    translation: 'Maka berlomba-lombalah kamu dalam berbuat kebaikan.',
    ref: 'QS. Al-Baqarah : 148',
    tafsir:
      'Setiap kesempatan berbuat baik adalah karunia berharga yang hendaknya segera dimanfaatkan tanpa ditunda. Semangat berlomba dalam kebaikan menghidupkan masyarakat yang peduli dan saling menguatkan.',
  },
  {
    arab: 'وَلَا تَيۡـَٔسُواْ مِن رَّوۡحِ ٱللَّهِ',
    translation: 'Dan janganlah kamu berputus asa dari rahmat Allah.',
    ref: 'QS. Yusuf : 87',
    tafsir:
      'Rahmat dan kasih sayang Allah jauh lebih luas daripada segala persoalan yang dihadapi manusia. Selama seseorang masih berharap dan berusaha, pintu perubahan menuju kebaikan selalu terbuka.',
  },
  {
    arab: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
    translation: 'Dan katakanlah, "Ya Tuhanku, tambahkanlah ilmu kepadaku."',
    ref: 'QS. Taha : 114',
    tafsir:
      'Ilmu yang bermanfaat menerangi langkah hidup dan membedakan antara yang benar dan keliru. Islam mendorong setiap muslim untuk terus belajar sepanjang hayat dengan hati yang tawadhu.',
  },
  {
    arab: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    translation: 'Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah nikmat kepadamu.',
    ref: 'QS. Ibrahim : 7',
    tafsir:
      'Rasa syukur menjaga hati tetap lapang dan membuka pintu bertambahnya keberkahan. Nikmat yang disyukuri bukan hanya terasa cukup, tetapi juga tumbuh menjadi manfaat bagi banyak orang.',
  },
  {
    arab: 'إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ',
    translation: 'Sesungguhnya Allah mencintai orang-orang yang berbuat baik.',
    ref: 'QS. Al-Baqarah : 195',
    tafsir:
      'Berbuat ihsan berarti memberikan yang terbaik dalam beribadah maupun bermuamalah dengan sesama. Kebaikan yang tulus tidak pernah sia-sia dan akan kembali kepada pelakunya dalam wujud keberkahan.',
  },
  {
    arab: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',
    translation: 'Dan sungguh, kelak Tuhanmu pasti memberikan karunia-Nya kepadamu sehingga engkau menjadi puas.',
    ref: 'QS. Ad-Duha : 5',
    tafsir:
      'Janji Allah adalah penghiburan yang hangat bagi hati yang lelah. Pertolongan dan karunia-Nya datang pada saat terbaik hingga menggantikan kesedihan dengan rasa lega dan syukur.',
  },
  {
    arab: 'مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً',
    translation: 'Siapa yang mengerjakan kebajikan dalam keadaan beriman, pasti akan Kami berikan kepadanya kehidupan yang baik.',
    ref: 'QS. An-Nahl : 97',
    tafsir:
      'Kehidupan yang baik (hayatan thayyibah) adalah hidup yang dipenuhi rasa cukup, ketenangan batin, dan keberkahan dalam amal. Iman dan amal shalih menjadi fondasi utama kebahagiaan tersebut.',
  },
  {
    arab: 'إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ',
    translation: 'Sesungguhnya orang-orang mukmin itu bersaudara, maka damaikanlah antara kedua saudaramu.',
    ref: 'QS. Al-Hujurat : 10',
    tafsir:
      'Persaudaraan iman melampaui perbedaan suku dan latar belakang. Menjaga kerukunan, saling memaafkan, dan mendamaikan perselisihan adalah ciri masyarakat muslim yang kuat.',
  },
  {
    arab: 'وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ',
    translation: 'Dan tetaplah memberi peringatan, karena sesungguhnya peringatan itu bermanfaat bagi orang-orang mukmin.',
    ref: 'QS. Adz-Dzariyat : 55',
    tafsir:
      'Hati manusia kadang lalai karena kesibukan dunia. Saling mengingatkan dalam kebaikan dan kesabaran dengan bahasa yang lembut akan menyegarkan kembali keimanan dan semangat beribadah.',
  },
  {
    arab: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً',
    translation: 'Ya Tuhan kami, janganlah Engkau condongkan hati kami kepada kesesatan setelah Engkau beri petunjuk kepada kami.',
    ref: 'QS. Ali Imran : 8',
    tafsir:
      'Doa yang sangat utama agar senantiasa diberi keteguhan iman (istiqamah). Hidayah adalah nikmat terbesar yang harus terus dijaga dengan doa, ilmu, dan lingkungan yang baik.',
  },
];

/**
 * Menghitung indeks kutipan yang berganti otomatis setiap 1 jam sekali.
 */
export function getHourlyQuoteIndex(now: Date = new Date()): number {
  const hourEpoch = Math.floor(now.getTime() / 3600000);
  return ((hourEpoch % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length;
}
