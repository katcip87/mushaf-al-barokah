export interface BarzanjiParagraph {
  arab: string;
  latin?: string;
  translation: string;
}

export interface BarzanjiSection {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  openingArabic?: string;
  openingLatin?: string;
  openingTranslation?: string;
  hasResponse?: boolean;
  responseArabic?: string;
  responseTranslation?: string;
  paragraphs: BarzanjiParagraph[];
}

const TATIRAH_ARAB =
  'عَطِّرِ اللّٰهُمَّ قَبْرَهُ الْكَرِيْمَ، بِعَرْفٍ شَذِيٍّ مِنْ صَلَاةٍ وَتَسْلِيْمٍ. ﴿اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ﴾';

const TATIRAH_TRANS =
  'Ya Allah, harumkanlah makamnya yang mulia dengan aroma semerbak dari shalawat dan salam. Ya Allah, limpahkanlah shalawat, salam, dan keberkahan atasnya.';

export const BARZANJI_SECTIONS: BarzanjiSection[] = [
  {
    id: 'rawi-1',
    order: 1,
    title: 'Rawi 1 · Pembukaan (Abtadi\'ul Imla\')',
    subtitle: 'Muqaddimah, pujian kepada Allah, dan shalawat atas Nur Muhammad SAW',
    openingArabic: '﴿الْجَنَّةُ وَنَعِيْمُهَا سَعْدٌ لِمَنْ يُصَلِّيْ وَيُسَلِّمُ وَيُبَارِكُ عَلَيْهِ﴾',
    openingLatin: 'Al-jannatu wa na\'iimuhaa sa\'dun liman yushallii wa yusallimu wa yubaariku \'alaih.',
    openingTranslation:
      'Surga dan segala kenikmatannya adalah kebahagiaan bagi orang yang bershalawat, memohon keselamatan, dan keberkahan atas Nabi Muhammad SAW.',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ. أَبْتَدِئُ الْإِمْلَاءَ بِاسْمِ الذَّاتِ الْعَلِيَّةِ. مُسْتَدِرًّا فَيْضَ الْبَرَكَاتِ عَلَى مَا أَنَالَهُ وَأَوْلَاهُ. وَأُثَنِّيْ بِحَمْدٍ مَوَارِدُهُ سَائِغَةٌ هَنِيَّةٌ. مُمْتَطِيًا مِنَ الشُّكْرِ الْجَمِيْلِ مَطَايَاهُ.',
        latin:
          'Bismillaahir-rahmaanir-rahiim. Abtadi\'ul imlaa\'a bismidz-dzaatil \'aliyyah, mustadirran faydlal barakaati \'alaa maa anaalahu wa aulaah. Wa utsannii bihamdin mawaariduhu saa\'ighatun haniyyah, mumtathiyan minasy-syukril jamiili mathaayaah.',
        translation:
          'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Saya memulai penulisan ini dengan nama Dzat Yang Maha Tinggi, seraya memohon curahan keberkahan atas segala karunia yang telah dilimpahkan dan dianugerahkan-Nya. Saya iringi pula dengan pujian yang sumbernya segar lagi menyenangkan, sembari mengendarai kendaraan syukur yang indah.',
      },
      {
        arab: 'وَأُصَلِّيْ وَأُسَلِّمُ عَلَى النُّوْرِ الْمَوْصُوْفِ بِالتَّقَدُّمِ وَالْأَوَّلِيَّةِ. اَلْمُنْتَقِلِ فِي الْغُرَرِ الْكَرِيْمَةِ وَالْجِبَاهِ. وَأَسْتَمْنِحُ اللهَ تَعَالَى رِضْوَانًا يَخُصُّ الْعِتْرَةَ الطَّاهِرَةَ النَّبَوِيَّةَ. وَيَعُمُّ الصَّحَابَةَ وَالْأَتْبَاعَ وَمَنْ وَالَاهُ.',
        latin:
          'Wa ushallii wa usallimu \'alan-nuuril maushuufi bit-taqaddumi wal awwaliyyah, al-muntaqili fil ghuraril kariimati wal jibaah. Wa astamnihullaaha ta\'aalaa ridlwaanan yakhushshul \'itrath-thaahiratan-nabawiyyah, wa ya\'ummush-shahaabata wal atbaa\'a wa man waalaah.',
        translation:
          'Saya memohonkan shalawat dan salam atas cahaya (Nabi Muhammad) yang disifati dengan keterdahuluan dan keawalan, yang berpindah-pindah dalam dahi dan keturunan yang mulia. Saya memohon kepada Allah Ta\'ala keridhaan yang khusus bagi keluarga Nabi yang suci, serta merata kepada para sahabat, para pengikut, dan siapa saja yang mencintainya.',
      },
      {
        arab: 'وَأَسْتَجْدِيْهِ هِدَايَةً لِسُلُوْكِ السُّبُلِ الْوَاضِحَةِ الْجَلِيَّةِ. وَحِفْظًا مِنَ الْغَوَايَةِ فِيْ خِطَطِ الْخَطَاءِ وَخُطَاهُ. وَأَنْشُرُ مِنْ قِصَّةِ الْمَوْلِدِ النَّبَوِيِّ بُرُوْدًا حِسَانًا عَبْقَرِيَّةً. نَاظِمًا مِنَ النَّسَبِ الشَّرِيْفِ عِقْدًا تُحَلَّى الْمَسَامِعُ بِحُلَاهُ. وَأَسْتَعِيْنُ بِحَوْلِ اللهِ تَعَالَى وَقُوَّتِهِ الْقَوِيَّةِ. فَإِنَّهُ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ.',
        latin:
          'Wa astajdiihi hidaayatan lisuluukis-subulil waadlihatil jaliyyah, wa hifzhan minal ghawaayati fii khithathil khatha\'i wa khuthaah. Wa ansyuru min qishshatil maulidin-nabawiyyi buruudan hisaanan \'abqariyyah, naazhiman minan-nasabisy-syariifi \'iqdan tuhallal masaami\'u bihulaah. Wa asta\'iinu bihaulillaahi ta\'aalaa wa quwwatihil qawiyyah, fa innahu laa haula wa laa quwwata illaa billaah.',
        translation:
          'Saya memohon kepada-Nya petunjuk untuk menempuh jalan-jalan yang terang lagi jelas, serta perlindungan dari kesesatan pada jalur dan langkah kekeliruan. Saya bentangkan kisah kelahiran Nabi bagaikan kain indah penuh pesona, merangkai silsilah nasabnya yang mulia menjadi untaian permata yang menghiasi pendengaran. Saya memohon pertolongan dengan daya dan kekuatan Allah Ta\'ala Yang Maha Kuat, karena sesungguhnya tiada daya dan tiada kekuatan melainkan dengan pertolongan Allah.',
      },
    ],
  },
  {
    id: 'rawi-2',
    order: 2,
    title: 'Rawi 2 · Nasab Mulia Rasulullah SAW',
    subtitle: 'Silsilah keturunan suci Nabi Muhammad SAW hingga Adnan dan Nabi Ismail AS',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَبَعْدُ فَأَقُوْلُ هُوَ سَيِّدُنَا مُحَمَّدُ بْنُ عَبْدِ اللهِ بْنِ عَبْدِ الْمُطَّلِبِ وَاسْمُهُ شَيْبَةُ الْحَمْدِ حُمِدَتْ خِصَالُهُ السَّنِيَّةُ. اِبْنِ هَاشِمٍ وَاسْمُهُ عَمْرُو بْنُ عَبْدِ مَنَافٍ وَاسْمُهُ الْمُغِيْرَةُ الَّذِيْ يَنْتَمِي الْاِرْتِقَاءُ لِعُلْيَاهُ. اِبْنِ قُصَيٍّ وَاسْمُهُ مُجَمِّعٌ سُمِّيَ بِقُصَيٍّ لِتَقَاصِيْهِ فِيْ بِلَادِ قُضَاعَةَ الْقَصِيَّةِ. إِلَى أَنْ أَعَادَهُ اللهُ تَعَالَى إِلَى الْحَرَمِ الْمُحْتَرَمِ فَحَمَى حِمَاهُ.',
        latin:
          'Wa ba\'du fa aquulu huwa sayyidunaa Muhammadubnu \'Abdillaahibni \'Abdil Muththalibi wasmuhu Syaibatul Hamdi humidat khishaaluhus-saniyyah, ibni Haasyimin wasmuhu \'Amrubnu \'Abdi Manaafin wasmuhul Mughiiratulladzii yantamil irtiqaa\'u li\'ulyaah. Ibni Qushayyin wasmuhu Mujammi\'un summiya bi Qushayyin litaqaashiihi fii bilaadi Qudlaa\'atal qashiyyah, ilaa an a\'aadahullaahu ta\'aalaa ilal haramil muhtarami fahamaa himaah.',
        translation:
          'Sesudah itu saya berkata: Beliau adalah junjungan kita Nabi Muhammad bin Abdullah bin Abdul Muthalib (yang bernama Syaibatul Hamd karena terpuji sifat-sifatnya yang luhur), bin Hasyim (bernama Amr) bin Abdi Manaf (bernama Al-Mughirah yang ketinggian martabat disandarkan kepadanya), bin Qushay (bernama Mujammi\', digelar Qushay karena pernah tinggal jauh di negeri Qudha\'ah hingga Allah mengembalikannya ke Tanah Haram lalu ia menjaga kehormatannya).',
      },
      {
        arab: 'اِبْنِ كِلَابٍ وَاسْمُهُ حَكِيْمُ بْنُ مُرَّةَ بْنِ كَعْبِ بْنِ لُؤَيِّ بْنِ غَالِبِ بْنِ فِهْرٍ وَاسْمُهُ قُرَيْشٌ وَإِلَيْهِ تُنْسَبُ الْبُطُوْنُ الْقُرَشِيَّةُ. وَمَا فَوْقَهُ كِنَانِيٌّ كَمَا جَنَحَ إِلَيْهِ الْكَثِيْرُ وَارْتَضَاهُ. اِبْنِ مَالِكِ بْنِ النَّضْرِ بْنِ كِنَانَةَ بْنِ خُزَيْمَةَ بْنِ مُدْرِكَةَ بْنِ إِلْيَاسَ وَهُوَ أَوَّلُ مَنْ أَهْدَى الْبُدْنَ إِلَى الرِّحَابِ الْحَرَمِيَّةِ. وَسُمِعَ فِيْ صُلْبِهِ النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ ذَكَرَ اللهَ تَعَالَى وَلَبَّاهُ. اِبْنِ مُضَرَ بْنِ نِزَارِ بْنِ مَعَدِّ بْنِ عَدْنَانَ وَهٰذَا سِلْكٌ نَظَّمَتْ فَرَائِدَهُ بَنَانُ السُّنَّةِ السَّنِيَّةِ. وَرَفْعُهُ إِلَى الْخَلِيْلِ إِبْرَاهِيْمَ أَمْسَكَ عَنْهُ الشَّارِعُ وَأَبَاهُ. وَعَدْنَانُ بِلَا رَيْبٍ عِنْدَ ذَوِي الْعُلُوْمِ النَّسَبِيَّةِ. إِلَى الذَّبِيْحِ إِسْمَاعِيْلَ نِسْبَتُهُ وَمُنْتَمَاهُ.',
        latin:
          'Ibni Kilaabin wasmuhu Hakiimubnu Murratabni Ka\'bibni Lu\'ayyibni Ghaalibibni Fihrin wasmuhu Quraisyun wa ilaihi tunsabul buthuunul qurasyiyyah, wa maa fauqahu Kinaaniyyun kamaa janaha ilaihil katsiiru wartadlaah. Ibni Maalikibnin-Nadlribni Kinaanatabni Khuzaimatabni Mudrikatabni Ilyaasa wa huwa awwalu man ahdal budna ilar-rihaabil haramiyyah, wa sumi\'a fii shulbihin-nabiyyu shallallaahu \'alaihi wa sallama dzakarallaaha ta\'aalaa wa labbaah. Ibni Mudlarabni Nizaaribni Ma\'addibni \'Adnaan, wa haadzaa silkun nazhzhamat faraa\'idahu banaanus-sunnatis-saniyyah, wa raf\'uhu ilal khaliili Ibraahiima amsaka \'anhusy-syaari\'u wa abaah. Wa \'Adnaanu bilaa raibin \'inda dzawil \'uluumin-nasabiyyah, iladz-dzabiihi Ismaa\'iila nisbatuhu wa muntamaah.',
        translation:
          'Bin Kilab (bernama Hakim) bin Murrah bin Ka\'ab bin Lu\'ay bin Ghalib bin Fihr (bernama Quraisy, kepadanyalah dinisbatkan seluruh kabilah Quraisy, sedangkan di atasnya adalah keturunan Kinanah menurut pendapat mayoritas ulama), bin Malik bin An-Nadhr bin Kinanah bin Khuzaimah bin Mudrikah bin Ilyas (orang pertama yang menghadiahkan unta kurban ke Tanah Haram, dan dari sulbinya terdengar Nabi SAW berdzikir dan bertalbiyah kepada Allah), bin Mudhar bin Nizar bin Ma\'ad bin Adnan. Inilah untaian nasab yang disusun oleh sunnah yang mulia; sementara penyebutan nama-nama di atasnya hingga Nabi Ibrahim AS dihentikan oleh Nabi SAW. Namun tanpa keraguan di kalangan ahli nasab, Adnan bersambung keturunannya hingga Nabi Ismail AS yang dikurbankan.',
      },
      {
        arab: 'فَأَعْظِمْ بِهِ مِنْ عِقْدٍ تَأَلَّقَتْ كَوَاكِبُهُ الدُّرِّيَّةُ. وَكَيْفَ لَا وَالسَّيِّدُ الْأَكْرَمُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَاسِطَتُهُ الْمُنْتَقَاهُ. نَسَبٌ تَحْسِبُ الْعُلَا بِحُلَاهُ ۞ قَلَّدَتْهَا نُجُوْمَهَا الْجَوْزَاءُ. حَبَّذَا عِقْدُ سُؤْدَدٍ وَفَخَارٍ ۞ أَنْتَ فِيْهِ الْيَتِيْمَةُ الْعَصْمَاءُ. وَأَكْرِمْ بِهِ مِنْ نَسَبٍ طَهَّرَهُ اللهُ تَعَالَى مِنْ سِفَاحِ الْجَاهِلِيَّةِ. أَوْرَدَ الزَّيْنُ الْعِرَاقِيُّ وَارِدَهُ فِيْ مَوْرِدِهِ الْهَنِيِّ وَرَوَاهُ. حَفِظَ الْإِلٰهُ كَرَامَةً لِمُحَمَّدٍ ۞ آبَاءَهُ الْأَمْجَادَ صَوْنًا لِاسْمِهِ. تَرَكُوا السِّفَاحَ فَلَمْ يُصِبْهُمْ عَارُهُ ۞ مِنْ آدَمٍ وَإِلَى أَبِيْهِ وَأُمِّهِ.',
        latin:
          'Fa a\'zhim bihi min \'iqdin ta\'allaqat kawaakibuhud-durriyyah, wa kaifa laa was-sayyidul akramu shallallaahu \'alaihi wa sallama waasithatuhul muntaqaah. Nasabun tahsibul \'ulaa bihulaahu, qalladat-haa nujuumahal jauzaa\'u. Habbadzaa \'iqdu su\'dadin wa fakhaarin, anta fiihil yatiimatul \'ashmaa\'u. Wa akrim bihi min nasabin thahharahullaahu ta\'aalaa min sifaahil jaahiliyyah, auradaz-Zainul \'Iraaqiyyu waaridahu fii mauridihil haniyyi wa rawaah. Hafizhal ilaahu karaamatan li Muhammadin, aabaa\'ahul amjaada shaunan lismihi. Tarakus-sifaaha falam yushibhum \'aaruhu, min Aadama wa ilaa abiihi wa ummihi.',
        translation:
          'Alangkah agungnya untaian nasab yang gemerlapan bagaikan bintang-bintang berkilau, terlebih lagi karena Junjungan Yang Paling Mulia SAW menjadi permata tengahnya yang terpilih. Nasab mulia yang keluhurannya bagaikan kalung bintang Jauza; alangkah indahnya untaian kemuliaan dan kebanggaan yang di dalamnya engkau adalah mutiara tunggal yang suci. Allah telah menyucikan nasab itu dari perbuatan keji zaman jahiliyah sebagaimana diriwayatkan Al-Hafizh Zainuddin Al-Iraqi. Allah menjaga para leluhur beliau yang mulia demi kehormatan nama Muhammad; mereka terjaga dari perbuatan nista sejak Nabi Adam AS hingga ayahanda dan ibunda beliau.',
      },
    ],
  },
  {
    id: 'rawi-3',
    order: 3,
    title: 'Rawi 3 · Nur Muhammad & Kehamilan Sayyidah Aminah',
    subtitle: 'Berpindahnya cahaya kenabian ke rahim suci Sayyidah Aminah Az-Zuhriyah',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَلَمَّا أَرَادَ اللهُ تَعَالَى إِبْرَازَ حَقِيْقَتِهِ الْمُحَمَّدِيَّةِ. وَإِظْهَارَهُ جِسْمًا وَرُوْحًا بِصُوْرَتِهِ وَمَعْنَاهُ. نَقَلَهُ إِلَى مَقَرِّهِ مِنْ صَدَفَةِ آمِنَةَ الزُّهْرِيَّةِ. وَخَصَّهَا الْقَرِيْبُ الْمُجِيْبُ بِأَنْ تَكُوْنَ أُمًّا لِمُصْطَفَاهُ. وَنُوْدِيَ فِي السَّمَاوَاتِ وَالْأَرْضِ بِحَمْلِهَا لِأَنْوَارِهِ الذَّاتِيَّةِ. وَصَبَا كُلُّ صَبٍّ لِهُبُوْبِ نَسِيْمِ صَبَاهُ.',
        latin:
          'Wa lammaa araadallaahu ta\'aalaa ibraaza haqiiqatihl muhammadiyyah, wa izhhaarahu jisman wa ruuhan bishuuratihi wa ma\'naah. Naqalahu ilaa maqarrihi min shadafati Aaminataz-Zuhriyyah, wa khashshahal qariibul mujiibu bi an takuuna umman limushthafaah. Wa nuudiya fis-samaawaati wal ardli bihamlihaa li anwaarihidz-dzaatiyyah, wa shabaa kullu shabbin lihubuubi nasiimi shabaah.',
        translation:
          'Tatkala Allah Ta\'ala berkehendak menampakkan hakikat Muhammad serta mewujudkannya secara jasmani dan ruhani dalam rupa dan maknanya, Dia memindahkan cahaya itu ke tempat menetapnya di rahim suci Aminah Az-Zuhriyah. Allah Yang Maha Dekat lagi Maha Mengabulkan mengistimewakannya menjadi ibu bagi kekasih pilihan-Nya. Diserukanlah di seluruh langit dan bumi tentang kehamilannya yang mengandung cahaya dzatiyah beliau, sehingga setiap hati yang rindu pun terpaut oleh hembusan angin sejuk kedatangannya.',
      },
      {
        arab: 'وَكُسِيَتِ الْأَرْضُ بَعْدَ طُوْلِ جَدْبِهَا مِنَ النَّبَاتِ حُلَلًا سُنْدُسِيَّةً. وَأَيْنَعَتِ الثِّمَارُ وَأَدْنَى الشَّجَرُ لِلْجَانِيْ جَنَاهُ. وَنَطَقَتْ بِحَمْلِهِ كُلُّ دَابَّةٍ لِقُرَيْشٍ بِفِصَاحِ الْأَلْسُنِ الْعَرَبِيَّةِ. وَخَرَّتِ الْأَسِرَّةُ وَالْأَصْنَامُ عَلَى الْوُجُوْهِ وَالْأَفْوَاهِ. وَتَبَاشَرَتْ وُحُوْشُ الْمَشَارِقِ وَالْمَغَارِبِ وَدَوَابُّهَا الْبَحْرِيَّةُ. وَاحْتَسَتِ الْعَوَالِمُ مِنَ السُّرُوْرِ كَأْسَ حُمَيَّاهُ.',
        latin:
          'Wa kusiyatil ardlu ba\'da thuuli jadbihaa minan-nabaati hulalan sundusiyyah, wa aina\'atits-tsimaaru wa adnasy-syajaru liljaanii janaah. Wa nathaqat bihamlihi kullu daabbatin li Quraisyin bifishaahil alsunil \'arabiyyah, wa kharratil asirratu wal ashnaamu \'alal wujuuhi wal afwaah. Wa tabaasyarat wuhuusyul masyaariqi wal maghaaribi wa dawaabbuhal bahriyyah, wahtasatil \'awaalimu minas-suruuri ka\'sa humayyaah.',
        translation:
          'Bumi yang lama kering tandus pun dihiasi pakaian hijau nan subur dari tumbuh-tumbuhan; buah-buahan menjadi masak dan dahan pepohonan merendah mendekati pemetiknya. Segala hewan ternak milik Quraisy berbicara dengan bahasa Arab yang fasih mengabarkan kehamilannya, sedangkan singgasana dan berhala-berhala tersungkur jatuh di atas wajah dan mulutnya. Satwa-satwa di timur dan barat serta penghuni lautan saling memberi kabar gembira, dan seluruh alam meneguk piala kebahagiaan.',
      },
      {
        arab: 'وَبَشَّرَتِ الْجِنُّ بِإِظْلَالِ زَمَنِهِ وَانْتُهِكَتِ الْكَهَانَةُ وَرَهِبَتِ الرَّهْبَانِيَّةُ. وَلَهِجَ بِخَبَرِهِ كُلُّ حَبْرٍ خَبِيْرٍ وَفِيْ حُلَى حُسْنِهِ تَاهَ. وَأُوْتِيَتْ أُمُّهُ فِي الْمَنَامِ فَقِيْلَ لَهَا إِنَّكِ قَدْ حَمَلْتِ بِسَيِّدِ الْعَالَمِيْنَ وَخَيْرِ الْبَرِيَّةِ. وَسَمِّيْهِ إِذَا وَضَعْتِيْهِ مُحَمَّدًا لِأَنَّهُ سَتُحْمَدُ عُقْبَاهُ.',
        latin:
          'Wa basysyaratil jinnu bi izhlaali zamanihi wantuhikatil kahaanatu wa rahibatir-rahbaaniyyah, wa lahija bikhabarihi kullu habrin khabiirin wa fii hulaa husnihi taah. Wa uutiyat ummuhu fil manaami faqiila lahaa innaki qad hamalti bisayyidil \'aalamiina wa khairil bariyyah, wa sammiihi idzaa wadla\'tiihi Muhammadan li annahu satuhmadu \'uqbaah.',
        translation:
          'Bangsa jin mengabarkan dekatnya zaman kedatangan beliau, praktik perdukunan pun sirna dan para rahib menjadi gentar. Setiap pendeta yang berilmu senantiasa memperbincangkan berita kedatangannya dan terpana oleh keluhuran sifatnya. Ibunda beliau didatangi dalam mimpi lalu dikatakan kepadanya: "Sungguh engkau telah mengandung penghulu seluruh alam dan sebaik-baik makhluk; berilah ia nama Muhammad ketika engkau melahirkannya, karena sungguh akan terpuji kesudahannya."',
      },
    ],
  },
  {
    id: 'rawi-4',
    order: 4,
    title: 'Rawi 4 · Masa Kandungan & Detik Kelahiran Nabi SAW',
    subtitle: 'Wafatnya Sayyid Abdullah di Madinah hingga kelahiran Sang Cahaya Semesta',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَلَمَّا تَمَّ مِنْ حَمْلِهِ شَهْرَانِ عَلَى مَشْهُوْرِ الْأَقْوَالِ الْمَرْوِيَّةِ. تُوُفِّيَ بِالْمَدِيْنَةِ الْمُنَوَّرَةِ أَبُوْهُ عَبْدُ اللهِ. وَكَانَ قَدِ اجْتَازَ بِأَخْوَالِهِ بَنِيْ عَدِيٍّ مِنَ الطَّائِفَةِ النَّجَّارِيَّةِ. وَمَكَثَ فِيْهِمْ شَهْرًا سَقِيْمًا يُعَانُوْنَ سُقْمَهُ وَشَكْوَاهُ.',
        latin:
          'Wa lammaa tamma min hamlihi syahraani \'alaa masyhuuril aqwaalil marwiyyah, tuwuffiya bil Madiinatil Munawwarati abuuhu \'Abdullaah. Wa kaana qadijtaaza bi akhwaalihi Banii \'Adiyyin minath-thaa\'ifatin-najjaariyyah, wa makatsa fiihim syahran saqiiman yu\'aanuuna suqmahu wa syakwaah.',
        translation:
          'Tatkala usia kandungan beliau genap dua bulan menurut pendapat yang paling masyhur, wafatlah ayahandanya Abdullah di Madinah Al-Munawwarah. Sebelumnya beliau singgah di tempat paman-pamannya dari Bani Adi golongan An-Najjar, lalu bermukim di sana selama sebulan dalam keadaan sakit sementara mereka merawat sakit dan keluhannya.',
      },
      {
        arab: 'وَلَمَّا تَمَّ مِنْ حَمْلِهِ عَلَى الرَّاجِحِ تِسْعَةُ أَشْهُرٍ قَمَرِيَّةٍ. وَآنَ لِلزَّمَانِ أَنْ يَنْجَلِيَ عَنْهُ صَدَاهُ. حَضَرَ أُمَّهُ لَيْلَةَ مَوْلِدِهِ الشَّرِيْفِ آسِيَةُ وَمَرْيَمُ فِيْ نِسْوَةٍ مِنَ الْحَظِيْرَةِ الْقُدْسِيَّةِ. وَأَخَذَهَا الْمَخَاضُ فَوَلَدَتْهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ نُوْرًا يَتَلَأْلَأُ سَنَاهُ.',
        latin:
          'Wa lammaa tamma min hamlihi \'alar-raajihi tis\'atu asyhurin qamariyyah, wa aana liz-zamaani an yanjaliya \'anhu shadaah. Hadlara ummahu lailata maulidihisy-syariifi Aasiyatu wa Maryamu fii niswatin minal hazhiiratil qudsiyyah, wa akhadzahal makhaadlu fawaladathu shallallaahu \'alaihi wa sallama nuuran yatala\'la\'u sanaah.',
        translation:
          'Dan tatkala sempurna masa kandungannya selama sembilan bulan qamariyah menurut pendapat yang kuat, serta tiba saatnya zaman dibersihkan dari karat kegelapannya, hadirlah mendampingi ibunda beliau pada malam kelahirannya yang mulia: Sayyidah Asiyah dan Sayyidah Maryam bersama rombongan wanita suci dari surga. Maka ibunda beliau merasakan tanda persalinan, lalu lahirlah Nabi SAW memancarkan cahaya yang gemerlapan sinarnya.',
      },
      {
        arab: 'وَمُحَيًّا كَالشَّمْسِ مِنْكَ مُضِيْءٌ ۞ أَسْفَرَتْ عَنْهُ لَيْلَةٌ غَرَّاءُ. لَيْلَةُ الْمَوْلِدِ الَّذِيْ كَانَ لِلدِّيْنِ ۞ سُرُوْرٌ بِيَوْمِهِ وَازْدِهَاءُ. يَوْمَ نَالَتْ بِوَضْعِهِ ابْنَةُ وَهْبٍ ۞ مِنْ فَخَارٍ مَا لَمْ تَنَلْهُ النِّسَاءُ. وَأَتَتْ قَوْمَهَا بِأَفْضَلَ مِمَّا ۞ حَمَلَتْ قَبْلُ مَرْيَمُ الْعَذْرَاءُ. مَوْلِدٌ كَانَ مِنْهُ فِيْ طَالِعِ الْكُفْرِ ۞ وَبَالٌ عَلَيْهِمُ وَوَبَاءُ. وَتَوَالَتْ بُشْرَى الْهَوَاتِفِ أَنْ قَدْ ۞ وُلِدَ الْمُصْطَفَى وَحَقَّ الْهَنَاءُ.',
        latin:
          'Wa muhayyan kasy-syamsi minka mudlii\'un, asfarat \'anhu lailatun gharraa\'u. Lailatul maulidil-ladzii kaana lid-diini, suruurun biyaumihi wazdihaa\'u. Yauma naalat biwadl\'ihibnatu Wahbin, min fakhaarin maa lam tanalhun-nisaa\'u. Wa atat qaumahaa bi afdlala mimmaa, hamalat qablu Maryamul \'adzraa\'u. Maulidun kaana minhu fii thaali\'il kufri, wabaalun \'alaihimu wa wabaa\'u. Wa tawaalat busyral hawaatifi an qad, wulidal Mushthafaa wa haqqal hanaa\'u.',
        translation:
          'Wajahmu yang bersinar terang laksana matahari menyinari malam yang cemerlang. Malam kelahiran yang menjadi kebahagiaan dan kejayaan bagi agama Allah. Hari ketika putri Wahab (Aminah) memperoleh kemuliaan dengan melahirkannya yang belum pernah diraih wanita mana pun, dan ia membawa kepada kaumnya putra yang lebih utama daripada yang pernah dikandung Maryam Al-Adzra\'. Kelahiran yang menjadi malapetaka bagi kekufuran, sementara suara-suara gaib silih berganti mengabarkan: "Sungguh telah lahir Al-Musthafa dan sempurnalah kebahagiaan."',
      },
    ],
  },
  {
    id: 'mahalul-qiyam',
    order: 5,
    title: 'Mahalul Qiyam · Yaa Nabi Salaam \'Alaika',
    subtitle: 'Berdiri takzim menyambut kelahiran Baginda Nabi Muhammad SAW (setelah Rawi 4)',
    paragraphs: [
      {
        arab: 'يَا نَبِيْ سَلَامٌ عَلَيْكَ ۞ يَا رَسُوْلُ سَلَامٌ عَلَيْكَ ۞ يَا حَبِيْبُ سَلَامٌ عَلَيْكَ ۞ صَلَوَاتُ اللهِ عَلَيْكَ',
        latin:
          'Yaa Nabii salaamun \'alaika, Yaa Rasuulu salaamun \'alaika, Yaa Habiibu salaamun \'alaika, Shalawaatullaahi \'alaika.',
        translation:
          'Wahai Nabi, salam sejahtera bagimu. Wahai Rasul, salam sejahtera bagimu. Wahai Kekasih Allah, salam sejahtera bagimu. Shalawat Allah tercurah atasmu.',
      },
      {
        arab: 'أَشْرَقَ الْبَدْرُ عَلَيْنَا ۞ فَاخْتَفَتْ مِنْهُ الْبُدُوْرُ ۞ مِثْلَ حُسْنِكَ مَا رَأَيْنَا ۞ قَطُّ يَا وَجْهَ السُّرُوْرِ',
        latin:
          'Asyraqal badru \'alainaa, fakhtafat minhul buduur. Mitsla husnika maa ra\'ainaa, qaththu yaa wajhas-suruur.',
        translation:
          'Telah terbit bulan purnama menyinari kami, maka reduplah seluruh purnama yang lain karenanya. Belum pernah kami melihat keindahan seperti dirimu, wahai wajah yang membawa kebahagiaan.',
      },
      {
        arab: 'أَنْتَ شَمْسٌ أَنْتَ بَدْرٌ ۞ أَنْتَ نُوْرٌ فَوْقَ نُوْرٍ ۞ أَنْتَ إِكْسِيْرٌ وَغَالِيْ ۞ أَنْتَ مِصْبَاحُ الصُّدُوْرِ',
        latin:
          'Anta syamsun anta badrun, anta nuurun fauqa nuurin. Anta iksiirun wa ghaalii, anta mishbaahush-shuduur.',
        translation:
          'Engkau laksana matahari, engkau laksana bulan purnama, engkau cahaya di atas cahaya. Engkau laksana emas murni nan berharga, engkau pelita bagi sanubari.',
      },
      {
        arab: 'يَا حَبِيْبِيْ يَا مُحَمَّدُ ۞ يَا عَرُوْسَ الْخَافِقَيْنِ ۞ يَا مُؤَيَّدُ يَا مُمَجَّدُ ۞ يَا إِمَامَ الْقِبْلَتَيْنِ',
        latin:
          'Yaa Habiibii yaa Muhammad, yaa \'aruusal khaafiqain. Yaa mu\'ayyadu yaa mumajjad, yaa imaamal qiblatain.',
        translation:
          'Wahai kekasihku, wahai Muhammad, wahai pengantin Timur dan Barat. Wahai yang dikuatkan dan diagungkan, wahai imam dua kiblat.',
      },
      {
        arab: 'مَنْ رَأَى وَجْهَكَ يَسْعَدْ ۞ يَا كَرِيْمَ الْوَالِدَيْنِ ۞ حَوْضُكَ الصَّافِي الْمُبَرَّدُ ۞ وِرْدُنَا يَوْمَ النُّشُوْرِ',
        latin:
          'Man ra\'aa wajhaka yas\'ad, yaa kariimal waalidain. Haudlukash-shaafil mubarrad, wirdunaa yauman-nusyuur.',
        translation:
          'Barang siapa memandang wajahmu niscaya berbahagia, wahai pemilik kedua orang tua yang mulia. Telagamu yang jernih lagi sejuk menjadi tempat minum kami di hari kebangkitan.',
      },
      {
        arab: 'مَا رَأَيْنَا الْعِيْسَ حَنَّتْ ۞ بِالسُّرَى إِلَّا إِلَيْكَ ۞ وَالْغَمَامَةْ قَدْ أَظَلَّتْ ۞ وَالْمَلَا صَلَّوْا عَلَيْكَ',
        latin:
          'Maa ra\'ainal \'iisa hannat, bis-suraa illaa ilaika. Wal ghamaamah qad azhallat, wal malaa shallau \'alaika.',
        translation:
          'Belum pernah kami melihat unta berjalan malam dengan rindu melainkan tertuju kepadamu. Awan telah memayungimu dan seluruh makhluk bershalawat kepadamu.',
      },
      {
        arab: 'مَرْحَبًا يَا نُوْرَ الْعَيْنِ ۞ مَرْحَبًا جَدَّ الْحُسَيْنِ ۞ مَرْحَبًا مَرْحَبًا ۞ يَا نُوْرَ الْعَيْنِ ۞ صَلَّى اللهُ عَلَى مُحَمَّدٍ ۞ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ',
        latin:
          'Marhaban yaa nuural \'ain, marhaban jaddal Husain. Marhaban marhaban, yaa nuural \'ain. Shallallaahu \'alaa Muhammad, shallallaahu \'alaihi wa sallam.',
        translation:
          'Selamat datang wahai cahaya mata, selamat datang wahai kakek Sayyidina Husain. Selamat datang wahai cahaya mata. Semoga Allah melimpahkan shalawat dan salam atas Nabi Muhammad.',
      },
    ],
  },
  {
    id: 'rawi-5',
    order: 6,
    title: 'Rawi 5 · Keadaan Mulia Saat Kelahiran Nabi SAW',
    subtitle: 'Lahir bersih terkhitan dan dibawa Sayyid Abdul Muthalib ke dalam Ka\'bah',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَبَرَزَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَاضِعًا يَدَيْهِ عَلَى الْأَرْضِ رَافِعًا رَأْسَهُ إِلَى السَّمَاءِ الْعَلِيَّةِ. مُوْمِيًا بِذٰلِكَ الرَّفْعِ إِلَى سُؤْدَدِهِ وَعُلَاهُ. وَمُشِيْرًا إِلَى رِفْعَةِ قَدْرِهِ عَلَى سَائِرِ الْبَرِيَّةِ. وَأَنَّهُ الْحَبِيْبُ الَّذِيْ حَسُنَتْ طِبَاعُهُ وَسَجَايَاهُ.',
        latin:
          'Wa baraza shallallaahu \'alaihi wa sallama waadli\'an yadaihi \'alal ardli raafi\'an ra\'sahu ilas-samaa\'il \'aliyyah, muumiyan bidzaalikar-raf\'i ilaa su\'dadihi wa \'ulaah. Wa musyiiran ilaa rif\'ati qadrihi \'alaa saa\'iril bariyyah, wa annahul habiibul-ladzii hasunat thibaa\'uhu wa sajaayaah.',
        translation:
          'Beliau SAW lahir ke dunia seraya meletakkan kedua tangannya di bumi dan mengangkat kepalanya ke langit yang tinggi, mengisyaratkan dengan pengangkatan itu akan keluhuran dan kemuliaan derajatnya di atas segenap makhluk, serta menandakan bahwa beliau adalah kekasih Allah yang sempurna tabiat dan perangainya.',
      },
      {
        arab: 'وَدَعَتْ أُمُّهُ عَبْدَ الْمُطَّلِبِ وَهُوَ يَطُوْفُ بِهَاتِيْكَ الْبَنِيَّةِ. فَأَقْبَلَ مُسْرِعًا وَنَظَرَ إِلَيْهِ وَبَلَغَ مِنَ السُّرُوْرِ مُنَاهُ. وَأَدْخَلَهُ الْكَعْبَةَ الْغَرَّاءَ وَقَامَ يَدْعُوْ بِخُلُوْصِ النِّيَّةِ. وَيَشْكُرُ اللهَ تَعَالَى عَلَى مَا مَنَّ بِهِ عَلَيْهِ وَأَعْطَاهُ.',
        latin:
          'Wa da\'at ummuhu \'Abdal Muththalibi wa huwa yathuufu bihaatiikal baniyyah, fa aqbala musri\'an wa nazhara ilaihi wa balagha minas-suruuri munaah. Wa adkhalahul ka\'batal gharraa\'a wa qaama yad\'uu bikhuluushin-niyyah, wa yasykurullaaha ta\'aalaa \'alaa maa manna bihi \'alaihi wa a\'thaah.',
        translation:
          'Ibunda beliau memanggil Abdul Muthalib yang saat itu sedang berthawaf di sekitar Ka\'bah. Ia pun segera datang, memandang sang cucu, dan meluaplah kebahagiaan di hatinya. Ia membawa beliau masuk ke dalam Ka\'bah yang mulia, lalu berdiri berdoa dengan niat yang tulus dan bersyukur kepada Allah Ta\'ala atas karunia yang dianugerahkan kepadanya.',
      },
      {
        arab: 'وَوُلِدَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ نَظِيْفًا مَخْتُوْنًا مَقْطُوْعَ السُّرِّ بِيَدِ الْقُدْرَةِ الْإِلٰهِيَّةِ. طَيِّبًا دَهِيْنًا مَكْحُوْلَةً بِكُحْلِ الْعِنَايَةِ عَيْنَاهُ. وَقِيْلَ خَتَنَهُ جَدُّهُ بَعْدَ سَبْعِ لَيَالٍ سَوِيَّةٍ. وَأَوْلَمَ وَأَطْعَمَ وَسَمَّاهُ مُحَمَّدًا وَأَكْرَمَ مَثْوَاهُ.',
        latin:
          'Wa wulida shallallaahu \'alaihi wa sallama nazhiifan makhtuunan maqthuu\'as-surri biyadil qudratil ilaahiyyah, thayyiban dahiinan makhuulatan bikuhlil \'inaayati \'ainaah. Wa qiila khatanahu jadduhu ba\'da sab\'i layaalin sawiyyah, wa aulama wa ath\'ama wa sammaahu Muhammadan wa akrama matswaah.',
        translation:
          'Nabi SAW dilahirkan dalam keadaan bersih, telah terkhitan, dan terpotong tali pusarnya dengan kekuasaan Allah; harum, berminyak lembut, dan bercelak kedua matanya dengan celak pertolongan Ilahi. Menurut riwayat lain, kakeknya mengkhitankannya setelah tujuh malam sempurna, mengadakan jamuan makan, memberinya nama Muhammad, serta memuliakan kedudukannya.',
      },
    ],
  },
  {
    id: 'rawi-6',
    order: 7,
    title: 'Rawi 6 · Tanda-Tanda Ajaib Saat Kelahiran',
    subtitle: 'Irhash kenabian: penjagaan langit, retaknya istana Kisra, dan padamnya api Majusi',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَظَهَرَ عِنْدَ وِلَادَتِهِ خَوَارِقُ وَغَرَائِبُ غَيْبِيَّةٌ. إِرْهَاصًا لِنُبُوَّتِهِ وَإِعْلَامًا بِأَنَّهُ مُخْتَارُ اللهِ تَعَالَى وَمُجْتَبَاهُ. فَزِيْدَتِ السَّمَاءُ حِفْظًا وَرُدَّ عَنْهَا الْمَرَدَةُ وَذَوُو النُّفُوْسِ الشَّيْطَانِيَّةِ. وَرَجَمَتْ رُجُوْمُ النَّيِّرَاتِ كُلَّ رَجِيْمٍ فِيْ حَالِ مَرْقَاهُ. وَتَدَلَّتْ إِلَيْهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ الْأَنْجُمُ الزُّهْرِيَّةُ. وَاسْتَنَارَتْ بِنُوْرِهَا وِهَادُ الْحَرَمِ وَرُبَاهُ.',
        latin:
          'Wa zhahara \'inda wilaadatihi khawaariqu wa gharaa\'ibu ghaibiyyah, irhaashan linubuwwatihi wa i\'laaman bi annahu mukhtaarullaahi ta\'aalaa wa mujtabaah. Faziidatis-samaa\'u hifzhan wa rudda \'anhal maradatu wa dzawun-nufuusisy-syaithaaniyyah, wa rajamat rujuuman-nayyiraati kulla rajiimin fii haali marqaah. Wa tadallat ilaihi shallallaahu \'alaihi wa sallamal anjumuz-zuhriyyah, wastanarat binuurihaa wihaadul harami wa rubaah.',
        translation:
          'Pada saat kelahirannya tampak berbagai kejadian luar biasa dan keajaiban gaib sebagai tanda pendahuluan kenabiannya dan pemberitahuan bahwa beliau adalah manusia pilihan Allah Ta\'ala. Penjagaan langit diperketat, para jin pembangkang dan setan dihalau, serta panah-panah bintang yang bercahaya melempari setiap setan yang mencoba naik mencuri berita. Bintang-bintang yang berkilauan pun merunduk mendekat kepadanya hingga lembah dan perbukitan Tanah Haram bermandikan cahaya.',
      },
      {
        arab: 'وَخَرَجَ مَعَهُ نُوْرٌ أَضَاءَتْ لَهُ قُصُوْرُ الشَّامِ الْقَيْصَرِيَّةُ. فَرَآهَا مَنْ بِبِطَاحِ مَكَّةَ دَارُهُ وَمَغْنَاهُ. وَانْصَدَعَ الْإِيْوَانُ بِالْمَدَائِنِ الْكِسْرَوِيَّةِ. الَّذِيْ رَفَعَ أَنُوْشِرْوَانُ سَمْكَهُ وَسَوَّاهُ. وَسَقَطَ أَرْبَعَ عَشْرَةَ مِنْ شُرُفَاتِهِ الْعُلْوِيَّةِ. وَكُسِرَ مُلْكُ كِسْرَى لِهَوْلِ مَا أَصَابَهُ وَعَرَاهُ.',
        latin:
          'Wa kharaja ma\'ahu nuurun adlaa\'at lahu qushuurusy-Syaamil qaishariyyah, fara\'aahaa man bibithaahi Makkata daaruhu wa maghnaah. Wanshada\'al iiwaanu bil Madaa\'inil kisrawiyyah, alladzii rafa\'a Anuusyirwaanu samkahu wa sawwaah. Wa saqatha arba\'a \'asyrata min syurufaatihil \'ulwiyyah, wa kusira mulku Kisraa lihauli maa ashaabahu wa \'araah.',
        translation:
          'Bersamaan dengan kelahirannya memancar cahaya yang menerangi istana-istana Romawi di negeri Syam hingga tampak oleh penduduk lembah Makkah. Istana megah Kisra di Mada\'in yang dibangun tinggi oleh Anusyirwan pun terbelah, empat belas menara atasnya runtuh, dan kekuasaan Kisra terguncang hebat oleh peristiwa dahsyat yang menimpanya.',
      },
      {
        arab: 'وَخَمَدَتِ النِّيْرَانُ الْمَعْبُوْدَةُ بِالْمَمَالِكِ الْفَارِسِيَّةِ. لِطُلُوْعِ بَدْرِهِ الْمُنِيْرِ وَإِشْرَاقِ مُحَيَّاهُ. وَغَاضَتْ بُحَيْرَةُ سَاوَةَ وَكَانَتْ بَيْنَ هَمَذَانَ وَقُمَّ مِنَ الْبِلَادِ الْعَجَمِيَّةِ. وَجَفَّتْ إِذْ كَفَّ وَاكِفُ مَوْجِهَا الثَّجَّاجِ يَنْبُوْعُ هَاتِيْكَ الْمِيَاهِ. وَفَاضَ وَادِيْ سَمَاوَةَ وَهِيَ مَفَازَةٌ فِيْ فَلَاةٍ وَبَرِيَّةٍ. لَمْ يَكُنْ بِهَا قَبْلُ مَاءٌ يَنْقَعُ لِلظَّمْآنِ اللَّهَاةَ. وَكَانَ مَوْلِدُهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ بِالْمَوْضِعِ الْمَعْرُوْفِ بِالْعِرَاصِ الْمَكِّيَّةِ. وَالْبَلَدِ الَّذِيْ لَا يُعْضَدُ شَجَرُهُ وَلَا يُخْتَلَى خَلَاهُ. وَاخْتُلِفَ فِيْ عَامِ وِلَادَتِهِ وَفِيْ شَهْرِهَا وَفِيْ يَوْمِهَا عَلَى أَقْوَالٍ لِلْعُلَمَاءِ مَرْوِيَّةٍ. وَالرَّاجِحُ أَنَّهَا قُبَيْلَ فَجْرِ يَوْمِ الْإِثْنَيْنِ ثَانِيْ عَشَرَ شَهْرِ رَبِيْعٍ الْأَوَّلِ مِنْ عَامِ الْفِيْلِ الَّذِيْ صَدَّهُ اللهُ عَنِ الْحَرَمِ وَحَمَاهُ.',
        latin:
          'Wa khamadatin-niiraanul ma\'buudatu bil mamaalikil faarisiyyah, lithuluu\'i badrihil muniiri wa isyraaqi muhayyaah. Wa ghaadlat buhairatu Saawata wa kaanat baina Hamadzaana wa Qumma minal bilaadil \'ajamiyyah, wa jaffat idz kaffa waakifu maujihatstsajjaaji yanbuu\'u haatiikal miyaah. Wa faadla waadii Samaawata wa hiya mafaazatun fii falaatin wa bariyyah, lam yakun bihaa qablu maa\'un yanqa\'u lizh-zham\'aanil lahaah. Wa kaana mauliduhu shallallaahu \'alaihi wa sallama bil maudli\'il ma\'ruufi bil \'iraashil makkiyyah, wal baladil-ladzii laa yu\'dladu syajaruhu wa laa yukhtalaa khalaah. Wakhtulifa fii \'aami wilaadatihi wa fii syahrihaa wa fii yaumihaa \'alaa aqwaalin lil \'ulamaa\'i marwiyyah, war-raajihu annahaa qubaila fajri yaumil itsnaini tsaanii \'asyara syahri Rabii\'il Awwali min \'aamil fiilil-ladzii shaddahullaahu \'anil harami wa hamaah.',
        translation:
          'Api sesembahan kaum Majusi di kerajaan Persia padam karena terbitnya purnama beliau yang terang dan bersinarnya wajah beliau. Danau Sawah di antara Hamadzan dan Qum menjadi kering surut, sementara lembah Samawah yang sebelumnya padang pasir gersang tak berair tiba-tiba meluap mengalirkan air. Beliau dilahirkan di kota Makkah yang mulia, negeri suci yang pepohonannya tak boleh ditebang dan rerumputannya tak boleh dicabut. Meski terdapat perbedaan riwayat di kalangan ulama, pendapat yang paling kuat menyatakan beliau lahir menjelang fajar hari Senin tanggal 12 Rabiul Awal Tahun Gajah, tahun ketika Allah menghalau pasukan bergajah dan melindungi Tanah Haram.',
      },
    ],
  },
  {
    id: 'rawi-7',
    order: 8,
    title: 'Rawi 7 · Masa Persusuan: Tsuwaibah & Halimah As-Sa\'diyah',
    subtitle: 'Keberkahan melimpah di rumah Halimah As-Sa\'diyah di perkampungan Bani Sa\'ad',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَأَرْضَعَتْهُ أُمُّهُ أَيَّامًا ثُمَّ أَرْضَعَتْهُ ثُوَيْبَةُ الْأَسْلَمِيَّةُ. اَلَّتِيْ أَعْتَقَهَا أَبُوْ لَهَبٍ حِيْنَ وَافَتْهُ عِنْدَ مِيْلَادِهِ عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ بِبُشْرَاهُ. فَأَرْضَعَتْهُ مَعَ ابْنِهَا مَسْرُوْحٍ وَأَبِيْ سَلَمَةَ وَهِيَ بِهِ حَفِيَّةٌ. وَأَرْضَعَتْ قَبْلَهُ حَمْزَةَ الَّذِيْ حُمِدَ فِيْ نُصْرَةِ الدِّيْنِ سُرَاهُ. وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يَبْعَثُ إِلَيْهَا مِنَ الْمَدِيْنَةِ بِصِلَةٍ وَكِسْوَةٍ هِيَ بِهَا حَرِيَّةٌ. إِلَى أَنْ أَوْرَدَ هَيْكَلَهَا رَائِدُ الْمَنُوْنِ الضَّرِيْحَ وَوَارَاهُ. قِيْلَ عَلَى دِيْنِ قَوْمِهَا الْفِئَةِ الْجَاهِلِيَّةِ. وَقِيْلَ أَسْلَمَتْ أَثْبَتَ الْخِلَافَ ابْنُ مَنْدَهْ وَحَكَاهُ.',
        latin:
          'Wa ardla\'athu ummuhu ayyaaman tsumma ardla\'athu Tsuwaibatul Aslamiyyah, allatii a\'taqahaa Abuu Lahabin hiina waafathu \'inda miilaadihi \'alaihish-shalaatu was-salaamu bibusyraah. Fa ardla\'athu ma\'abnihaa Masruuhin wa Abii Salamata wa hiya bihi hafiyyah, wa ardla\'at qablahu Hamzatal-ladzii humida fii nushratid-diini suraah. Wa kaana shallallaahu \'alaihi wa sallama yab\'atsu ilaihaa minal Madiinati bishilatin wa kiswatin hiya bihaa hariyyah, ilaa an aurada haikalahaa raa\'idul manuunidl-dlariiha wa waaraah. Qiila \'alaa diini qaumihal fi\'atil jaahiliyyah, wa qiila aslamat atsbatal khilaafa Ibnu Mandah wa hakaah.',
        translation:
          'Ibunda beliau menyusuinya beberapa hari, kemudian beliau disusui oleh Tsuwaibah Al-Aslamiyah, budak wanita yang dimerdekakan Abu Lahab saat menyampaikan kabar gembira kelahiran Nabi SAW. Tsuwaibah menyusui beliau dengan penuh kasih sayang bersama putranya Masruh dan Abu Salamah; sebelumnya ia juga menyusui Hamzah yang terpuji jasanya dalam membela agama. Kelak dari Madinah, Rasulullah SAW senantiasa mengirimkan santunan dan pakaian kepadanya hingga ajal menjemputnya. Sebagian riwayat menyebut ia wafat pada agama kaumnya, sementara riwayat lain menyatakan ia masuk Islam sebagaimana dicatat Ibnu Mandah.',
      },
      {
        arab: 'ثُمَّ أَرْضَعَتْهُ الْفَتَاةُ حَلِيْمَةُ السَّعْدِيَّةُ. وَكَانَ قَدْ رَدَّ كُلٌّ مِنَ الْقَوْمِ ثَدْيَهَا لِفَقْرِهَا وَأَبَاهُ. فَأَخْصَبَ عَيْشُهَا بَعْدَ الْمَحْلِ قَبْلَ الْعَشِيَّةِ. وَدَرَّ ثَدْيَاهَا بِدُرِّ دَرٍّ لَبَنَهُ الْيَمِيْنُ مِنْهُمَا وَلَبَنَ الْآخَرُ أَخَاهُ. وَأَصْبَحَتْ بَعْدَ الْهُزَالِ وَالْفَقْرِ غَنِيَّةً. وَسَمِنَتِ الشَّارِفُ لَدَيْهَا وَالشِّيَاهُ. وَانْجَابَ عَنْ جَانِبِهَا كُلُّ مُلِمَّةٍ وَرَزِيَّةٍ. وَطَرَّزَ السَّعْدُ بُرْدَ عَيْشِهَا الْهَنِيِّ وَوَشَاهُ.',
        latin:
          'Tsumma ardla\'athul fataatu Haliimatus-Sa\'diyyah, wa kaana qad radda kullun minal qaumi tsadyahaa lifaqrihaa wa abaah. Fa akhshaba \'aisyuhaa ba\'dal mahli qablal \'asyiyyah, wa darra tsadyaahaa bidurri darrin labanahul yamiinu minhumaa wa labanal aakharu akhaah. Wa ashbahat ba\'dal huzaali wal faqri ghaniyyah, wa saminatisy-syaarifu ladaihaa wasy-syiyaah. Wanjaaba \'an jaanibihaa kullu mulimmatin wa raziyyah, wa tharrazas-sa\'du burda \'aisyihal haniyyi wa wasyaah.',
        translation:
          'Kemudian beliau disusui oleh Halimah As-Sa\'diyah, yang sebelumnya setiap keluarga menolak menitipkan bayinya kepadanya karena kemiskinannya. Seketika kehidupannya menjadi makmur sebelum sore tiba setelah lama dilanda paceklik. Air susunya mengalir deras mengenyangkan beliau dari sebelah kanan dan saudara sesusuannya dari sebelah kiri. Ia pun menjadi berkecukupan setelah sebelumnya kurus dan miskin; unta tua serta kambing-kambingnya menjadi gemuk. Segala kesusahan dan musibah lenyap darinya, dan kebahagiaan menghiasi kehidupan tenteramnya.',
      },
    ],
  },
  {
    id: 'rawi-8',
    order: 9,
    title: 'Rawi 8 · Tumbuh Kembang & Pembelahan Dada',
    subtitle: 'Pertumbuhan istimewa dan penyucian hati mulia oleh dua malaikat',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يَشِبُّ فِي الْيَوْمِ شَبَابَ الصَّبِيِّ فِي الشَّهْرِ بِعِنَايَةٍ رَبَّانِيَّةٍ. فَقَامَ عَلَى قَدَمَيْهِ فِيْ ثَلَاثٍ وَمَشَى فِيْ خَمْسٍ وَقَوِيَتْ فِيْ تِسْعٍ مِنَ الشُّهُوْرِ بِفَصِيْحِ النُّطْقِ قُوَاهُ. وَشَقَّ الْمَلَكَانِ صَدْرَهُ الشَّرِيْفَ لَدَيْهَا وَأَخْرَجَا مِنْهُ عَلَقَةً دَمَوِيَّةً. وَأَزَالَا مِنْهُ حَظَّ الشَّيْطَانِ وَبِالثَّلْجِ غَسَلَاهُ.',
        latin:
          'Wa kaana shallallaahu \'alaihi wa sallama yasyibbu fil yaumi syabaabash-shabiyyi fisy-syahri bi \'inaayatin rabbaaniyyah, faqaama \'alaa qadamaihi fii tsalaatsin wa masyaa fii khamsin wa qawiyat fii tis\'in minasy-syuhuuri bifashiihin-nuthqi quwaah. Wa syaqqal malakaani shadrahusy-syariifa ladaihaa wa akhrajaa minhu \'alaqatan damawiyyah, wa azaalaa minhu hazhzhasy-syaithaani wa bits-tsalji ghasalaah.',
        translation:
          'Rasulullah SAW tumbuh dalam sehari seperti pertumbuhan anak lain dalam sebulan berkat pemeliharaan Allah. Beliau sudah dapat berdiri pada usia tiga bulan, berjalan pada usia lima bulan, dan pada usia sembilan bulan kekuatan fisiknya telah kokoh disertai tutur kata yang fasih. Ketika masih dalam asuhan Halimah, dua malaikat membelah dada beliau yang mulia, mengeluarkan segumpal darah hitam darinya, menghilangkan bagian setan, lalu mencucinya dengan air salju.',
      },
      {
        arab: 'وَمَلَآهُ حِكْمَةً وَمَعَانِيَ إِيْمَانِيَّةً. ثُمَّ خَاطَاهُ وَبِخَاتَمِ النُّبُوَّةِ خَتَمَاهُ. وَوَزَنَاهُ فَرَجَحَ بِأَلْفٍ مِنْ أُمَّتِهِ الْخَيْرِيَّةِ. وَنَشَأَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ عَلَى أَكْمَلِ الْأَوْصَافِ مِنْ حَالِ صِبَاهُ. ثُمَّ رَدَّتْهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ إِلَى أُمِّهِ وَهِيَ بِهِ غَيْرُ سَخِيَّةٍ. حَذَرًا مِنْ أَنْ يُصَابَ بِمُصَابِ حَادِثٍ تَخْشَاهُ. وَوَفَدَتْ عَلَيْهِ حَلِيْمَةُ فِيْ أَيَّامِ خَدِيْجَةَ السَّيِّدَةِ الْوَضِيَّةِ. فَحَبَاهَا مِنْ حِبَائِهِ الْوَافِرِ بِحِبَاهُ. وَقَدِمَتْ عَلَيْهِ يَوْمَ حُنَيْنٍ فَقَامَ إِلَيْهَا وَأَخَذَتْهُ الْأَرْيَحِيَّةُ. وَبَسَطَ لَهَا مِنْ رِدَائِهِ الشَّرِيْفِ بِسَاطَ بِرِّهِ وَنَدَاهُ. وَالصَّحِيْحُ أَنَّهَا أَسْلَمَتْ مَعَ زَوْجِهَا وَالْبَنِيْنَ وَالذُّرِّيَّةِ. وَقَدْ عَدَّهُمَا فِي الصَّحَابَةِ جَمْعٌ مِنْ ثِقَاتِ الرُّوَاةِ.',
        latin:
          'Wa mala\'aahu hikmatan wa ma\'aaniya iimaaniyyah, tsumma khaathaahu wa bikhaatamin-nubuwwati khatamaah. Wa wazanaahu farajaha bi alfin min ummatihil khairiyyah, wa nasya\'a shallallaahu \'alaihi wa sallama \'alaa akmalil aushaafi min haali shibaah. Tsumma raddathu shallallaahu \'alaihi wa sallama ilaa ummihi wa hiya bihi ghairu sakhiyyah, hadzaran min an yushaaba bimushaabi haaditsin takhsyaah. Wa wafadat \'alaihi Haliimatu fii ayyaami Khadiijatas-sayyidatil wadliyyah, fahabaahaa min hibaa\'ihil waafiri bihibaah. Wa qadimat \'alaihi yauma Hunainin faqaama ilaihaa wa akhadzathul aryahiyyah, wa basatha lahaa min ridaa\'ihisy-syariifi bisaatha birrihi wa nadaah. Wash-shahiihu annahaa aslamat ma\'a zaujihaa wal baniina wadz-dzurriyyah, wa qad \'addahumaa fish-shahaabati jam\'un min tsiqaatir-ruwaah.',
        translation:
          'Kedua malaikat itu memenuhi dadanya dengan hikmah dan hakikat keimanan, lalu menjahitnya kembali dan mengecapnya dengan stempel kenabian. Mereka menimbang beliau dan bobotnya lebih berat daripada seribu orang pilihan dari umatnya. Beliau pun tumbuh sejak masa kecil dengan sifat-sifat paling sempurna. Kemudian Halimah mengembalikan beliau kepada ibundanya meski berat hati, karena khawatir beliau tertimpa hal yang tak diinginkan. Kelak Halimah berkunjung pada masa pernikahan beliau dengan Sayyidah Khadijah dan menerima hadiah melimpah; pada Perang Hunain ia datang lagi dan Nabi SAW bangkit menghormatinya serta membentangkan selendang mulia untuk tempat duduknya. Menurut riwayat yang sahih, Halimah bersama suami dan anak keturunannya memeluk Islam dan digolongkan para sahabat oleh ulama hadits terpercaya.',
      },
    ],
  },
  {
    id: 'rawi-9',
    order: 10,
    title: 'Rawi 9 · Wafatnya Ibunda & Pengasuhan Kakek serta Paman',
    subtitle: 'Ziarah ke Madinah, wafatnya Sayyidah Aminah di Abwa\', asuhan Abdul Muthalib & Abu Thalib',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَلَمَّا بَلَغَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَرْبَعَ سِنِيْنَ خَرَجَتْ بِهِ أُمُّهُ إِلَى الْمَدِيْنَةِ النَّبَوِيَّةِ. ثُمَّ عَادَتْ فَوَافَتْهَا بِالْأَبْوَاءِ أَوْ بِشِعْبِ الْحَجُوْنِ الْوَفَاةُ. وَحَمَلَتْهُ حَاضِنَتُهُ أُمُّ أَيْمَنَ الْحَبَشِيَّةُ. اَلَّتِيْ زَوَّجَهَا بَعْدُ مِنْ زَيْدِ بْنِ حَارِثَةَ مَوْلَاهُ. وَأَدْخَلَتْهُ عَلَى جَدِّهِ عَبْدِ الْمُطَّلِبِ فَضَمَّهُ إِلَيْهِ وَرَقَّ لَهُ وَأَعْلَى رُقِيَّهُ. وَقَالَ إِنَّ لِابْنِيْ هٰذَا لَشَأْنًا عَظِيْمًا فَبَخٍ بَخٍ لِمَنْ وَقَّرَهُ وَوَالَاهُ.',
        latin:
          'Wa lammaa balagha shallallaahu \'alaihi wa sallama arba\'a siniina kharajat bihi ummuhu ilal Madiinatin-nabawiyyah, tsumma \'aadat fawaafathaa bil Abwaa\'i au bisyi\'bil Hajuunil wafaah. Wa hamalathu haadlinatuhu Ummu Aimanal Habasyiyyah, allatii zawwajahaa ba\'du min Zaidibni Haaritsata maulaah. Wa adkhalathu \'alaa jaddihi \'Abdil Muththalibi fadlammahu ilaihi wa raqqa lahu wa a\'laa ruqiyyah, wa qaala inna libnii haadzaa lasya\'nan \'azhiiman fabakhin bakhin liman waqqarahu wa waalaah.',
        translation:
          'Ketika usia Nabi SAW mencapai empat (atau enam) tahun, ibundanya mengajak beliau berziarah ke Madinah Al-Munawwarah. Dalam perjalanan pulang, ajal menjemput ibundanya di Abwa\' (atau di lembah Hajun). Pengasuh beliau, Ummu Aiman Al-Habasyiyah—yang kelak dinikahkan Nabi dengan Zaid bin Haritsah—membawa beliau pulang ke Makkah dan menyerahkannya kepada kakeknya Abdul Muthalib. Sang kakek memeluknya penuh kasih, meninggikan kedudukannya, dan berkata: "Sungguh cucuku ini kelak memiliki kedudukan yang sangat agung; sungguh beruntung siapa yang memuliakan dan mencintainya."',
      },
      {
        arab: 'وَلَمْ تَشْكُ فِيْ صِبَاهُ جُوْعًا وَلَا عَطَشًا قَطُّ نَفْسُهُ الْأَبِيَّةُ. وَكَثِيْرًا مَا غَدَا فَاغْتَذَى بِمَاءِ زَمْزَمَ فَأَشْبَعَهُ وَأَرْوَاهُ. وَلَمَّا أَنَاخَتْ بِفِنَاءِ جَدِّهِ عَبْدِ الْمُطَّلِبِ مَطَايَا الْمَنِيَّةِ. كَفَلَهُ عَمُّهُ أَبُوْ طَالِبٍ شَقِيْقُ أَبِيْهِ عَبْدِ اللهِ. فَقَامَ بِكَفَالَتِهِ بِعَزْمٍ قَوِيٍّ وَهِمَّةٍ وَحَمِيَّةٍ. وَقَدَّمَهُ عَلَى النَّفْسِ وَالْبَنِيْنَ وَرَبَّاهُ.',
        latin:
          'Wa lam tasyku fii shibaahu juu\'an wa laa \'athasyan qaththu nafsuhul abiyyah, wa katsiiran maa ghadaa faghtadzaa bimaa\'i Zamzama fa asyba\'ahu wa arwaah. Wa lammaa anaakhat bifinaa\'i jaddihi \'Abdil Muththalibi mathaayal maniyyah, kafalahu \'ammuhu Abuu Thaalibin syaqiiqu abiihi \'Abdillaah. Faqaama bikafaalatihi bi \'azmin qawiyyin wa himmatin wa hamiyyah, wa qaddamahu \'alan-nafsi wal baniina wa rabbaah.',
        translation:
          'Semasa kecil, jiwa beliau yang mulia tidak pernah mengeluhkan lapar maupun dahaga; sering kali di pagi hari beliau cukup meminum air Zamzam hingga merasa kenyang dan segar. Tatkala maut datang menjemput kakeknya Abdul Muthalib (saat Nabi berusia delapan tahun), pengasuhan beliau diemban oleh pamannya Abu Thalib, saudara kandung ayahandanya Abdullah. Abu Thalib mengasuhnya dengan tekad kuat, perhatian besar, dan pembelaan tulus, bahkan mengutamakannya di atas diri dan anak-anaknya sendiri.',
      },
    ],
  },
  {
    id: 'rawi-10',
    order: 11,
    title: 'Rawi 10 · Perjalanan ke Syam & Rahib Buhaira',
    subtitle: 'Usia 12 tahun menemani Abu Thalib ke Syam dan pengakuan Rahib Buhaira',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَلَمَّا بَلَغَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ اثْنَتَيْ عَشْرَةَ سَنَةً رَحَلَ بِهِ عَمُّهُ أَبُوْ طَالِبٍ إِلَى الْبِلَادِ الشَّامِيَّةِ. وَعَرَفَهُ الرَّاهِبُ بَحِيْرَا بِمَا حَازَهُ مِنْ وَصْفِ النُّبُوَّةِ وَحَوَاهُ. وَقَالَ إِنِّيْ أَرَاهُ سَيِّدَ الْعَالَمِيْنَ وَرَسُوْلَ اللهِ وَنَبِيَّهُ. قَدْ سَجَدَ لَهُ الشَّجَرُ وَالْحَجَرُ وَلَا يَسْجُدَانِ إِلَّا لِنَبِيٍّ أَوَّاهٍ.',
        latin:
          'Wa lammaa balagha shallallaahu \'alaihi wa sallamatsnatai \'asyrata sanatan rahala bihi \'ammuhu Abuu Thaalibin ilal bilaadisy-Syaamiyyah, wa \'arafahur-raahibu Bahiiraa bimaa haazahu min washfin-nubuwwati wa hawaah. Wa qaala innii araahu sayyidal \'aalamiina wa rasuulallaahi wa nabiyyah, qad sajada lahusy-syajaru wal hajaru wa laa yasjudaani illaa linabiyyin awwaah.',
        translation:
          'Ketika usia Nabi SAW mencapai dua belas tahun, pamannya Abu Thalib mengajaknya berdagang menuju negeri Syam. Di sana Rahib Buhaira mengenali beliau melalui tanda-tanda kenabian yang melekat pada dirinya, lalu berkata: "Sungguh aku melihatnya sebagai penghulu semesta alam, utusan dan nabi Allah. Pepohonan dan bebatuan telah bersujud kepadanya, padahal keduanya tidak bersujud kecuali kepada seorang nabi yang lembut hatinya."',
      },
      {
        arab: 'وَإِنَّا لَنَجِدُ نَعْتَهُ فِي الْكُتُبِ الْقَدِيْمَةِ السَّمَاوِيَّةِ. وَبَيْنَ كَتِفَيْهِ خَاتَمُ النُّبُوَّةِ قَدْ عَمَّهُ النُّوْرُ وَعَلَاهُ. وَأَمَرَ عَمَّهُ بِرَدِّهِ إِلَى مَكَّةَ تَخَوُّفًا عَلَيْهِ مِنْ أَهْلِ دِيْنِ الْيَهُوْدِيَّةِ. فَرَجَعَ بِهِ وَلَمْ يُجَاوِزْ مِنَ الشَّامِ الْمُقَدَّسِ بُصْرَاهُ.',
        latin:
          'Wa innaa lanajidu na\'tahu fil kutubil qadiimatis-samaawiyyah, wa baina katifaihi khaatamun-nubuwwati qad \'ammahun-nuuru wa \'alaah. Wa amara \'ammahu biraddihi ilaa Makkata takhawwufan \'alaihi min ahli diinil yahuudiyyah, faraja\'a bihi wa lam yujaawiz minasy-Syaamil muqaddasi Bushraah.',
        translation:
          '"Sesungguhnya kami benar-benar mendapati sifat-sifatnya dalam kitab-kitab suci terdahulu, dan di antara kedua bahunya terdapat stempel kenabian yang diliputi dan dimahkotai cahaya." Rahib Buhaira pun berpesan kepada Abu Thalib agar segera memulangkannya ke Makkah karena khawatir ia diganggu orang-orang yang dengki. Maka Abu Thalib membawanya pulang dan tidak melampaui kota Bushra di wilayah Syam.',
      },
    ],
  },
  {
    id: 'rawi-11',
    order: 12,
    title: 'Rawi 11 · Usia 25 Tahun & Pernikahan dengan Sayyidah Khadijah',
    subtitle: 'Berdagang ke Bushra bersama Maisarah, Rahib Nasthura, dan akad nikah penuh berkah',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَلَمَّا بَلَغَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ خَمْسًا وَعِشْرِيْنَ سَنَةً سَافَرَ إِلَى بُصْرَى فِيْ تِجَارَةٍ لِخَدِيْجَةَ الْفَتِيَّةِ. وَمَعَهُ غُلَامُهَا مَيْسَرَةُ يَخْدِمُهُ وَيَقُوْمُ بِمَا عَنَاهُ. فَنَزَلَ تَحْتَ شَجَرَةٍ لَدَى صَوْمَعَةِ نَسْطُوْرَا رَاهِبِ النَّصْرَانِيَّةِ. فَعَرَفَهُ إِذْ مَالَ إِلَيْهِ ظِلُّهَا الْوَارِفُ وَآوَاهُ. وَقَالَ مَا نَزَلَ تَحْتَ هٰذِهِ الشَّجَرَةِ قَطُّ إِلَّا نَبِيٌّ ذُوْ صِفَاتٍ نَقِيَّةٍ. وَرَسُوْلٌ قَدْ خَصَّهُ اللهُ تَعَالَى بِالْفَضَائِلِ وَحَبَاهُ. ثُمَّ قَالَ لِمَيْسَرَةَ أَفِيْ عَيْنَيْهِ حُمْرَةٌ اِسْتِظْهَارًا لِلْعَلَامَةِ الْخَفِيَّةِ. فَأَجَابَهُ بِنَعَمْ فَحَقَّ لَدَيْهِ مَا ظَنَّهُ فِيْهِ وَتَوَخَّاهُ. وَقَالَ لِمَيْسَرَةَ لَا تُفَارِقْهُ وَكُنْ مَعَهُ بِصِدْقِ عَزْمٍ وَحُسْنِ طَوِيَّةٍ. فَإِنَّهُ مِمَّنْ أَكْرَمَهُ اللهُ تَعَالَى بِالنُّبُوَّةِ وَاجْتَبَاهُ.',
        latin:
          'Wa lammaa balagha shallallaahu \'alaihi wa sallama khamsan wa \'isyriina sanatan saafara ilaa Bushraa fii tijaaratin li Khadiijatal fatiyyah, wa ma\'ahu ghulaamuhaa Maisaratu yakhdimuhu wa yaquumu bimaa \'anaah. Fanazala tahta syajaratin ladaa shauma\'ati Nasthuuraa raahibin-nashraaniyyah, fa\'arafahu idz maala ilaihi zhilluhal waarifu wa aawaah. Wa qaala maa nazala tahta haadzihisy-syajarati qaththu illaa nabiyyun dzuu shifaatin naqiyyah, wa rasuulun qad khashshahullaahu ta\'aalaa bil fadlaa\'ili wa habaah. Tsumma qaala li Maisarata afii \'ainaihi humratun istizhhaaran lil \'alaamatil khafiyyah, fa ajaabahu bina\'am fahaqqa ladaihi maa zhannahu fiihi wa tawakhkhaah. Wa qaala li Maisarata laa tufaariqhu wa kun ma\'ahu bishidqi \'azmin wa husni thawiyyah, fa innahu mimman akramahullaahu ta\'aalaa bin-nubuwwati wajtabaah.',
        translation:
          'Ketika usia Nabi SAW mencapai dua puluh lima tahun, beliau berangkat menuju Bushra membawa barang dagangan milik Khadijah yang mulia, ditemani pelayannya Maisarah yang melayaninya dengan baik. Beliau berteduh di bawah sebatang pohon dekat biara Rahib Nasthura; sang rahib langsung mengenalinya saat naungan pohon itu condong menaungi beliau. Nasthura berkata: "Tak pernah seorang pun berteduh di bawah pohon ini kecuali seorang nabi yang suci sifatnya dan rasul pilihan Allah." Lalu ia bertanya kepada Maisarah apakah ada semburat merah di mata beliau; Maisarah menjawab ya, sehingga makin yakinlah sang rahib dan berpesan agar Maisarah tidak berpisah dari beliau dengan tulus hati.',
      },
      {
        arab: 'ثُمَّ عَادَ إِلَى مَكَّةَ فَرَأَتْهُ خَدِيْجَةُ مُقْبِلًا وَهِيَ بَيْنَ نِسْوَةٍ فِيْ عُلِّيَّةٍ. وَمَلَكَانِ عَلَى رَأْسِهِ الشَّرِيْفِ مِنْ وَهَجِ الشَّمْسِ قَدْ أَظَلَّاهُ. وَأَخْبَرَهَا مَيْسَرَةُ بِأَنَّهُ رَأَى ذٰلِكَ فِي السَّفَرِ كُلِّهِ وَبِمَا قَالَ لَهُ الرَّاهِبُ وَأَوْدَعَهُ لَدَيْهِ مِنَ الْوَصِيَّةِ. وَضَاعَفَ اللهُ فِيْ تِلْكَ التِّجَارَةِ رِبْحَهَا وَنَمَّاهُ. فَبَانَ لِخَدِيْجَةَ بِمَا رَأَتْ وَمَا عَلِمَتْ أَنَّهُ رَسُوْلُ اللهِ تَعَالَى إِلَى الْبَرِيَّةِ. الَّذِيْ خَصَّهُ اللهُ تَعَالَى بِقُرْبِهِ وَاصْطَفَاهُ. فَخَطَبَتْهُ لِنَفْسِهَا لِتَشُمَّ مِنَ الْإِيْمَانِ بِهِ طِيْبَ رَيَّاهُ. فَأَخْبَرَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَعْمَامَهُ بِمَا دَعَتْهُ إِلَيْهِ هٰذِهِ الْبَرَّةُ التَّقِيَّةُ. فَرَغِبُوْا فِيْهَا لِفَضْلٍ وَدِيْنٍ وَجَمَالٍ وَمَالٍ وَحَسَبٍ وَنَسَبٍ كُلٌّ مِنَ الْقَوْمِ يَهْوَاهُ. وَخَطَبَ أَبُوْ طَالِبٍ وَأَثْنَى عَلَيْهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ بَعْدَ أَنْ حَمِدَ اللهَ بِمَحَامِدَ سَنِيَّةٍ. وَقَالَ هُوَ وَاللهِ بَعْدُ لَهُ نَبَأٌ عَظِيْمٌ يُحْمَدُ فِيْهِ مَسْرَاهُ. فَزَوَّجَهَا مِنْهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَبُوْهَا وَقِيْلَ عَمُّهَا وَقِيْلَ أَخُوْهَا لِسَابِقِ سَعَادَتِهَا الْأَزَلِيَّةِ. وَأَوْلَادُهُ كُلُّهُمْ مِنْهَا إِلَّا الَّذِيْ بِاسْمِ الْخَلِيْلِ سَمَّاهُ.',
        latin:
          'Tsumma \'aada ilaa Makkata fara\'athu Khadiijatu muqbilan wa hiya baina niswatin fii \'ulliyyah, wa malakaani \'alaa ra\'sihisy-syariifi min wahajisy-syamsi qad azhallaah. Wa akhbarahaa Maisaratu bi annahu ra\'aa dzaalika fis-safari kullihi wa bimaa qaala lahur-raahibu wa auda\'ahu ladaihi minal washiyyah, wa dlaa\'afallaahu fii tilkat-tijaarati ribhahaa wa nammaah. Fabaana li Khadiijata bimaa ra\'at wa maa \'alimat annahu rasuulullaahi ta\'aalaa ilal bariyyah, alladzii khashshahullaahu ta\'aalaa biqurbihi washthafaah. Fakhathabathu linafsihaa litasyumma minal iimaani bihi thiiba rayyaah, fa akhbara shallallaahu \'alaihi wa sallama a\'maamahu bimaa da\'athu ilaihi haadzihil barratut-taqiyyah, faraghibuu fiihaa lifadllin wa diinin wa jamaalin wa maalin wa hasabin wa nasabin kullun minal qaumi yahwaah. Wa khathaba Abuu Thaalibin wa atsnaa \'alaihi shallallaahu \'alaihi wa sallama ba\'da an hamidallaaha bimahaamida saniyyah, wa qaala huwa wallaahi ba\'du lahu naba\'un \'azhiimun yuhmadu fiihi masraah. Fazawwajahaa minhu shallallaahu \'alaihi wa sallama abuuhaa wa qiila \'ammuhaa wa qiila akhuuhaa lisaabiqi sa\'aadatihal azaliyyah, wa aulaaduhu kulluhum minhaa illal-ladzii bismil khaliili sammaah.',
        translation:
          'Saat beliau kembali ke Makkah, Khadijah yang berada di lantai atas bersama para wanita melihat dua malaikat menaungi kepala mulia beliau dari terik matahari. Maisarah menuturkan seluruh kisah perjalanan dan pesan sang rahib, sementara Allah melipatgandakan keuntungan niaga itu. Khadijah pun yakin bahwa beliaulah utusan Allah yang terpilih, lalu ia meminang beliau untuk dirinya. Nabi SAW menyampaikan hal itu kepada paman-pamannya dan mereka menyetujuinya karena keutamaan, agama, kecantikan, harta, dan kemuliaan nasab Khadijah. Abu Thalib menyampaikan khutbah nikah seraya memuji Allah dan berkata: "Demi Allah, kelak ia memiliki berita besar yang terpuji perjalanannya." Maka wali Khadijah menikahkan keduanya. Seluruh putra-putri Nabi SAW lahir dari rahim Khadijah, kecuali Ibrahim yang lahir dari Mariyah Al-Qibthiyah.',
      },
    ],
  },
  {
    id: 'rawi-12',
    order: 13,
    title: 'Rawi 12 · Usia 35 Tahun & Peletakan Hajar Aswad',
    subtitle: 'Kebijaksanaan Rasulullah SAW mendamaikan kabilah Quraisy saat renovasi Ka\'bah',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَلَمَّا بَلَغَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ خَمْسًا وَثَلَاثِيْنَ سَنَةً بَنَتْ قُرَيْشٌ الْكَعْبَةَ لِانْصِدَاعِهَا بِالسُّيُوْلِ الْأَبْطَحِيَّةِ. وَتَنَازَعُوْا فِيْ رَفْعِ الْحَجَرِ الْأَسْوَدِ فَكُلٌّ أَرَادَ رَفْعَهُ وَرَجَاهُ. وَعَظُمَ الْقِيْلُ وَالْقَالُ وَتَحَالَفُوْا عَلَى الْقِتَالِ وَقَوِيَتِ الْعَصَبِيَّةُ. ثُمَّ تَدَاعَوْا إِلَى الْإِنْصَافِ وَفَوَّضُوا الْأَمْرَ إِلَى ذِيْ رَأْيٍ صَائِبٍ وَأَنَاةٍ.',
        latin:
          'Wa lammaa balagha shallallaahu \'alaihi wa sallama khamsan wa tsalaatsiina sanatan banat Quraisyul Ka\'bata linshidaa\'ihaa bis-suyuulil abthahiyyah, wa tanaaza\'uu fii raf\'il hajaril aswadi fakullun araada raf\'ahu wa rajaah. Wa \'azhumal qiilu wal qaalu wa tahaalafuu \'alal qitaali wa qawiyatil \'ashabiyyah, tsumma tadaa\'au ilal inshaafi wa fawwadlul amra ilaa dzii ra\'yin shaa\'ibin wa anaah.',
        translation:
          'Ketika usia Nabi SAW mencapai tiga puluh lima tahun, kaum Quraisy merenovasi Ka\'bah yang retak diterjang banjir lembah Makkah. Mereka berselisih tajam mengenai siapa yang berhak mengangkat dan meletakkan Hajar Aswad hingga hampir terjadi pertumpahan darah akibat fanatisme kabilah. Kemudian mereka bersepakat mencari jalan keadilan dan menyerahkan keputusan kepada seorang tokoh yang bijak dan tenang.',
      },
      {
        arab: 'فَحَكَمَ بِتَحْكِيْمِ أَوَّلِ دَاخِلٍ مِنْ بَابِ السَّدَانَةِ الشَّيْبِيَّةِ. فَكَانَ النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَوَّلَ دَاخِلٍ فَقَالُوْا هٰذَا الْأَمِيْنُ وَكُلُّنَا نَقْبَلُهُ وَنَرْضَاهُ. فَأَخْبَرُوْهُ بِأَنَّهُمْ رَضُوْهُ أَنْ يَكُوْنَ صَاحِبَ الْحُكْمِ فِيْ هٰذَا الْمُلِمِّ وَوَلِيَّهُ. فَوَضَعَ الْحَجَرَ فِيْ ثَوْبٍ ثُمَّ أَمَرَ أَنْ تَرْفَعَهُ الْقَبَائِلُ جَمِيْعًا إِلَى مُرْتَقَاهُ. فَرَفَعُوْهُ إِلَى مَقَرِّهِ مِنْ رُكْنِ هَاتِيْكَ الْبَنِيَّةِ. وَوَضَعَهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ بِيَدِهِ الشَّرِيْفَةِ فِيْ مَوْضِعِهِ الْآنَ وَبَنَاهُ.',
        latin:
          'Fahakama bitahkiimi awwali daakhilin min baabis-sadaanatisy-syaibiyyah, fakaanan-nabiyyu shallallaahu \'alaihi wa sallama awwala daakhilin faqaaluu haadzal Amiinu wa kullunaa naqbaluhu wa nardlaah. Fa akhbaruhu bi annahum radluuhu an yakuuna shaahibal hukmi fii haadzal mulimmi wa waliyyah, fawadla\'al hajara fii tsaubin tsumma amara an tarfa\'ahul qabaa\'ilu jamii\'an ilaa murtaqaah. Farafa\'uuhu ilaa maqarrihi min rukni haatiikal baniyyah, wa wadla\'ahu shallallaahu \'alaihi wa sallama biyadihisy-syariifati fii maudli\'ihil aana wa banaah.',
        translation:
          'Tokoh itu memutuskan agar penengahnya adalah orang yang pertama kali masuk melalui pintu Bani Syaibah. Ternyata Nabi SAW-lah yang pertama kali masuk, maka mereka berseru gembira: "Dialah Al-Amin (Yang Terpercaya), kami semua menerima dan ridha kepadanya!" Beliau lalu meletakkan Hajar Aswad di atas sehelai kain, kemudian meminta seluruh perwakilan kabilah mengangkat tepi kain itu bersama-sama. Setelah sampai di sudut bangunan Ka\'bah, beliau sendiri yang mengambil dan meletakkannya dengan tangan mulianya di tempatnya hingga sekarang.',
      },
    ],
  },
  {
    id: 'rawi-13',
    order: 14,
    title: 'Rawi 13 · Usia 40 Tahun & Turunnya Wahyu Pertama',
    subtitle: 'Pengutusan Rasulullah SAW sebagai rahmat seluruh alam dan wahyu di Gua Hira\'',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَلَمَّا كَمُلَ لَهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَرْبَعُوْنَ سَنَةً عَلَى أَوْفَقِ الْأَقْوَالِ لِذَوِي الْعَالِمِيَّةِ. بَعَثَهُ اللهُ تَعَالَى لِلْعَالَمِيْنَ بَشِيْرًا وَنَذِيْرًا فَعَمَّهُمْ بِرُحْمَاهُ. وَبُدِئَ إِلَى تَمَامِ سِتَّةِ أَشْهُرٍ بِالرُّؤْيَا الصَّادِقَةِ الْجَلِيَّةِ. فَكَانَ لَا يَرَى رُؤْيَا إِلَّا جَاءَتْ مِثْلَ فَلَقِ صُبْحٍ أَضَاءَ سَنَاهُ. وَحُبِّبَ إِلَيْهِ الْخَلَاءُ فَكَانَ يَتَعَبَّدُ بِحِرَاءَ اللَّيَالِيَ الْعَدَدِيَّةَ. إِلَى أَنْ أَتَاهُ فِيْهِ صَرِيْحُ الْحَقِّ وَوَافَاهُ.',
        latin:
          'Wa lammaa kamula lahu shallallaahu \'alaihi wa sallama arba\'uuna sanatan \'alaa aufaqil aqwaali lidzawil \'aalimiyyah, ba\'atsahullaahu ta\'aalaa lil \'aalamiina basyiiran wa nadziiran fa \'ammahum biruhmaah. Wa budi\'a ilaa tamaami sittati asyhurin bir-ru\'yash-shaadiqatil jaliyyah, fakaana laa yaraa ru\'yaa illaa jaa\'at mitsla falaqi shubhin adlaa\'a sanaah. Wa hubbiba ilaihil khalaa\'u fakaana yata\'abbadu bi Hiraa\'al layaaliyal \'adadiyyah, ilaa an ataahu fiihi shariihul haqqi wa waafaah.',
        translation:
          'Tatkala usia Nabi SAW genap empat puluh tahun menurut pendapat ulama yang paling tepat, Allah Ta\'ala mengutus beliau bagi semesta alam sebagai pembawa kabar gembira dan pemberi peringatan, sehingga rahmat-Nya meliputi seluruh alam. Permulaan wahyu selama enam bulan berupa mimpi yang benar lagi jelas; setiap mimpi yang beliau lihat selalu terwujud nyata bagaikan cahaya fajar subuh. Beliau pun dibuat gemar menyendiri beribadah di Gua Hira\' selama beberapa malam hingga kebenaran yang terang datang menjumpainya.',
      },
      {
        arab: 'وَذٰلِكَ فِيْ يَوْمِ الْإِثْنَيْنِ لِسَبْعَ عَشْرَةَ خَلَتْ مِنْ شَهْرِ اللَّيْلَةِ الْقَدْرِيَّةِ. وَثَمَّ أَقْوَالٌ لِسَبْعٍ أَوْ لِأَرْبَعٍ وَعِشْرِيْنَ مِنْهُ أَوْ لِثَمَانٍ خَلَتْ مِنْ شَهْرِ مَوْلِدِهِ الَّذِيْ بَدَا فِيْهِ بَدْرُ مُحَيَّاهُ. فَقَالَ لَهُ اقْرَأْ فَأَبَى فَقَالَ مَا أَنَا بِقَارِئٍ فَغَطَّهُ غَطَّةً قَوِيَّةً. ثُمَّ قَالَ لَهُ اقْرَأْ فَقَالَ مَا أَنَا بِقَارِئٍ فَغَطَّهُ الثَّانِيَةَ حَتَّى بَلَغَ مِنْهُ الْجَهْدُ وَغَطَّاهُ. ثُمَّ قَالَ لَهُ اقْرَأْ فَقَالَ مَا أَنَا بِقَارِئٍ فَغَطَّهُ الثَّالِثَةَ لِيَتَوَجَّهَ إِلَى مَا سَيُلْقَى إِلَيْهِ بِجَمْعِيَّةٍ. وَيُقَابِلَهُ بِجِدٍّ وَاجْتِهَادٍ وَيَتَلَقَّاهُ. ثُمَّ فَتَرَ الْوَحْيُ ثَلَاثَ سِنِيْنَ أَوْ ثَلَاثِيْنَ شَهْرًا لِيَشْتَاقَ إِلَى انْتِشَاقِ تِلْكَ النَّفَحَاتِ الشَّذِيَّةِ. ثُمَّ أُنْزِلَتْ عَلَيْهِ ﴿يَا أَيُّهَا الْمُدَّثِّرُ﴾ فَجَاءَهُ جِبْرِيْلُ بِهَا وَنَادَاهُ. وَكَانَ لِنُبُوَّتِهِ فِيْ تَقَدُّمِ ﴿اقْرَأْ بِاسْمِ رَبِّكَ﴾ شَاهِدٌ عَلَى أَنَّ لَهَا السَّابِقِيَّةَ. وَالتَّقَدُّمَ عَلَى رِسَالَتِهِ إِلَى مَنْ دَعَاهُ.',
        latin:
          'Wa dzaalika fii yaumil itsnaini lisab\'a \'asyrata khalat min syahril lailatil qadriyyah, wa tsamma aqwaalun lisab\'in au li arba\'in wa \'isyriina minhu au litsamaanin khalat min syahri maulidihil-ladzii badaa fiihi badru muhayyaah. Faqaala lahuqra\' fa abaa faqaala maa ana biqaari\'in faghaththahu ghaththatan qawiyyah, tsumma qaala lahuqra\' faqaala maa ana biqaari\'in faghaththahuts-tsaaniyata hattaa balagha minhul jahdu wa ghaththaah, tsumma qaala lahuqra\' faqaala maa ana biqaari\'in faghaththahuts-tsaalitsata liyatawajjaha ilaa maa sayulqaa ilaihi bijam\'iyyah, wa yuqaabilahu bijiddin wajtihaadin wa yatalaqqaah. Tsumma fataral wahyu tsalaatsa siniina au tsalaatsiina syahran liyasytaaqa ilantisyakhi tilkan-nafahaatisy-syadziyyah. Tsumma unzilat \'alaihi "Yaa ayyuhal muddatstsir" fajaa\'ahu Jibriilu bihaa wa naadaah. Wa kaana linubuwwatihi fii taqaddumi "Iqra\' bismi rabbika" syaahidun \'alaa anna lahas-saabiqiyyah, wat-taqadduma \'alaa risaalatihi ilaa man da\'aah.',
        translation:
          'Peristiwa itu terjadi pada hari Senin tanggal 17 Ramadhan (dan terdapat beberapa riwayat tanggal lainnya). Malaikat Jibril berkata kepadanya: "Bacalah!" Beliau menjawab: "Aku tidak dapat membaca." Jibril pun mendekapnya kuat hingga tiga kali agar beliau menghimpun segenap perhatian menerima wahyu agung itu, lalu turunlah ayat *Iqra\' bismi rabbika*. Setelah itu wahyu sempat terhenti sementara agar tumbuh kerinduan mendalam terhadap hembusan wahyu tersebut, hingga turunlah ayat *Yaa ayyuhal muddatstsir* yang menandai pengutusan risalah beliau kepada umat manusia.',
      },
    ],
  },
  {
    id: 'rawi-14',
    order: 15,
    title: 'Rawi 14 · Generasi Pertama Islam & Tahun Kesedihan',
    subtitle: 'Para Assabiqunal Awwalun, dakwah Makkah, wafat Abu Thalib & Khadijah, serta perjalanan ke Tha\'if',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَأَوَّلُ مَنْ آمَنَ بِهِ مِنَ الرِّجَالِ أَبُوْ بَكْرٍ صَاحِبُ الْغَارِ وَالصِّدِّيْقِيَّةِ. وَمِنَ الصِّبْيَانِ عَلِيٌّ وَمِنَ النِّسَاءِ خَدِيْجَةُ الَّتِيْ ثَبَّتَ اللهُ بِهَا قَلْبَهُ وَوَقَاهُ. وَمِنَ الْمَوَالِيْ زَيْدُ بْنُ حَارِثَةَ وَمِنَ الْأَرِقَّاءِ بِلَالٌ الَّذِيْ عَذَّبَهُ فِي اللهِ أُمَيَّةُ. وَأَوْلَاهُ مَوْلَاهُ أَبُوْ بَكْرٍ مِنَ الْعِتْقِ مَا أَوْلَاهُ. ثُمَّ أَسْلَمَ عُثْمَانُ وَسَعْدٌ وَسَعِيْدٌ وَطَلْحَةُ وَابْنُ عَوْفٍ وَابْنُ عَمَّتِهِ صَفِيَّةُ. وَغَيْرُهُمْ مِمَّنْ أَنْهَلَهُ الصِّدِّيْقُ رَحِيْقَ التَّصْدِيْقِ وَسَقَاهُ.',
        latin:
          'Wa awwalu man aamana bihi minar-rijaali Abuu Bakrin shaahibul ghaari wash-shiddiiqiyyah, wa minash-shibyaani \'Aliyyun wa minan-nisaa\'i Khadiijatul-latii tsabbataallaahu bihaa qalbahu wa waqaah. Wa minal mawaalii Zaidubnu Haaritsata wa minal ariqqaa\'i Bilaalul-ladzii \'adzdzabahu fillaahi Umayyah, wa aulaahu maulaahu Abuu Bakrin minal \'itqi maa aulaah. Tsumma aslama \'Utsmaanu wa Sa\'dun wa Sa\'iidun wa Thalhatu wabnu \'Aufin wabnu \'ammatihi Shafiyyah, wa ghairuhum mimman anhalahush-Shiddiiqu rahiiqat-tashdiiqi wa saqaah.',
        translation:
          'Orang yang pertama kali beriman kepada beliau dari kalangan laki-laki dewasa adalah Abu Bakar, sahabat di gua dan penyandang gelar Ash-Shiddiq; dari kalangan anak-anak adalah Ali bin Abi Thalib; dari kalangan wanita adalah Khadijah yang dengannya Allah meneguhkan hati Nabi; dari kalangan budak merdeka adalah Zaid bin Haritsah; dan dari kalangan hamba sahaya adalah Bilal yang disiksa Umayyah di jalan Allah lalu dibebaskan oleh Abu Bakar. Kemudian masuk Islam pula Utsman, Sa\'ad, Sa\'id, Thalhah, Abdurrahman bin Auf, Zubair putra bibinya Shafiyah, serta sahabat-sahabat lainnya.',
      },
      {
        arab: 'وَمَا زَالَتْ عِبَادَتُهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَأَصْحَابِهِ مَخْفِيَّةً. حَتَّى أُنْزِلَ عَلَيْهِ ﴿فَاصْدَعْ بِمَا تُؤْمَرُ﴾ فَجَهَرَ بِدُعَاءِ الْخَلْقِ إِلَى اللهِ. وَلَمْ يَبْعُدْ مِنْهُ قَوْمُهُ حَتَّى عَابَ آلِهَتَهُمْ وَأَمَرَ بِرَفْضِ مَا سِوَى الْوَحْدَانِيَّةِ. فَتَجَرَّؤُوْا عَلَى مُبَارَزَتِهِ بِالْعَدَاوَةِ وَأَذَاهُ. وَاشْتَدَّ عَلَى الْمُسْلِمِيْنَ الْبَلَاءُ فَهَاجَرُوْا فِيْ سَنَةِ خَمْسٍ إِلَى النَّاحِيَةِ النَّجَاشِيَّةِ. وَحَدِبَ عَلَيْهِ عَمُّهُ أَبُوْ طَالِبٍ فَهَابَهُ كُلٌّ مِنَ الْقَوْمِ وَتَحَامَاهُ.',
        latin:
          'Wa maa zaalat \'ibaadatuhu shallallaahu \'alaihi wa sallama wa ashhaabihi makhfiyyah, hattaa unzila \'alaihi "Fashda\' bimaa tu\'maru" fajahara bidu\'aa\'il khalqi ilallaah. Wa lam yab\'ud minhu qaumuhu hattaa \'aaba aalihatahum wa amara birafdli maa siwal wahdaaniyyah, fatajarra\'uu \'alaa mubaarazatihi bil \'adaawati wa adzaah. Wasytadda \'alal muslimiinal balaa\'u fahaajaruu fii sanati khamsin ilan-naahiyatin-Najaasyiyyah, wa hadiba \'alaihi \'ammuhu Abuu Thaalibin fahaabahu kullun minal qaumi wa tahaamaah.',
        translation:
          'Ibadah Nabi SAW dan para sahabatnya awalnya dilakukan secara sembunyi-sembunyi hingga turun firman Allah: "Sampaikanlah secara terang-terangan segala yang diperintahkan kepadamu," maka beliau pun menyeru manusia kepada Allah secara terbuka. Kaum Quraisy mulai memusuhi dan menyakiti beliau tatkala beliau mencela berhala-berhala mereka dan menyerukan tauhid. Ujian berat menimpa kaum Muslimin hingga pada tahun kelima kenabian mereka berhijrah ke negeri Najasyi (Habasyah), sementara Abu Thalib terus membela Nabi sehingga kaum Quraisy segan kepadanya.',
      },
      {
        arab: 'وَفُرِضَ عَلَيْهِ قِيَامُ بَعْضٍ مِنَ السَّاعَاتِ اللَّيْلِيَّةِ. ثُمَّ نُسِخَ بِقَوْلِهِ تَعَالَى ﴿فَاقْرَءُوْا مَا تَيَسَّرَ مِنْهُ﴾ وَفَرَضَ عَلَيْهِ رَكْعَتَيْنِ بِالْغَدَاةِ وَرَكْعَتَيْنِ بِالْعَشِيَّةِ. ثُمَّ نُسِخَ بِإِيْجَابِ الصَّلَوَاتِ الْخَمْسِ فِيْ لَيْلَةِ مَسْرَاهُ. وَمَاتَ أَبُوْ طَالِبٍ فِيْ نِصْفِ شَوَّالٍ مِنْ عَاشِرِ الْبَعْثَةِ وَعَظُمَتْ بِمَوْتِهِ الرَّزِيَّةُ. وَتَلَتْهُ خَدِيْجَةُ بَعْدَ ثَلَاثَةِ أَيَّامٍ وَشُدَّ الْبَلَاءُ عَلَى الْمُسْلِمِيْنَ عُرَاهُ. وَأَوْقَعَتْ قُرَيْشٌ بِهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ كُلَّ أَذِيَّةٍ. وَأَمَّ الطَّائِفَ يَدْعُوْ ثَقِيْفًا فَلَمْ يُحْسِنُوْا بِالْإِجَابَةِ قِرَاهُ. وَأَغْرَوْا بِهِ السُّفَهَاءَ وَالْعَبِيْدَ فَسَبُّوْهُ بِأَلْسِنَةٍ بَذِيَّةٍ. وَرَمَوْهُ بِالْحِجَارَةِ حَتَّى خُضِبَتْ بِالدِّمَاءِ نَعْلَاهُ. ثُمَّ عَادَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ إِلَى مَكَّةَ حَزِيْنًا فَسَأَلَهُ مَلَكُ الْجِبَالِ فِيْ إِهْلَاكِ أَهْلِهَا ذَوِي الْعَصَبِيَّةِ. فَقَالَ إِنِّيْ أَرْجُوْ أَنْ يُخْرِجَ اللهُ مِنْ أَصْلَابِهِمْ مَنْ يَتَوَلَّاهُ.',
        latin:
          'Wa furidla \'alaihi qiyaamu ba\'dlin minas-saa\'aatil lailiyyah, tsumma nusikha biqaulihi ta\'aalaa "Faqra\'uu maa tayassara minhu", wa faradla \'alaihi rak\'ataini bil ghadaati wa rak\'ataini bil \'asyiyyah, tsumma nusikha bi iijaabish-shalawaatil khamsi fii lailati masraah. Wa maata Abuu Thaalibin fii nishfi Syawwaalin min \'aasyiril ba\'tsati wa \'azhumat bimautihir-raziyyah, wa talathu Khadiijatu ba\'da tsalaatsati ayyaamin wa syuddal balaa\'u \'alal muslimiina \'uraah. Wa auqa\'at Quraisyun bihi shallallaahu \'alaihi wa sallama kulla adziyyah, wa ammath-Thaa\'ifa yad\'uu Tsaqiifan falam yuhsinuu bil ijaabati qiraah. Wa aghrau bihis-sufahaa\'a wal \'abiida fasabbuuhu bi alsinatin badziyyah, wa ramauhu bil hijaarati hattaa khudlibat bid-dimaa\'i na\'laah. Tsumma \'aada shallallaahu \'alaihi wa sallama ilaa Makkata haziinan fasa\'alahu malakul jibaali fii ihlaaki ahlihaa dzawil \'ashabiyyah, faqaala innii arjuu an yukhrijallaahu min ashlaabihim man yatawallaah.',
        translation:
          'Pada pertengahan Syawal tahun kesepuluh kenabian, wafatlah Abu Thalib dan berselang tiga hari kemudian wafat pula Sayyidah Khadijah RA sehingga makin beratlah cobaan kaum Muslimin dan gangguan Quraisy. Beliau lalu berangkat ke Tha\'if menyeru Bani Tsaqif, namun mereka menolak dan menghasut orang-orang bodoh melempari beliau dengan batu hingga kedua terompah beliau berlumuran darah. Dalam perjalanan kembali ke Makkah dengan hati duka, malaikat penjaga gunung menawarkan untuk menghancurkan penduduk Tha\'if, namun beliau yang penuh kasih bersabda: "Sungguh aku berharap Allah mengeluarkan dari keturunan mereka generasi yang menyembah dan mengesakan Allah."',
      },
    ],
  },
  {
    id: 'rawi-15',
    order: 16,
    title: 'Rawi 15 · Peristiwa Agung Isra\' Mi\'raj',
    subtitle: 'Perjalanan malam ke Masjidil Aqsha, naik ke Sidratul Muntaha, dan kewajiban shalat lima waktu',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'ثُمَّ أُسْرِيَ بِرُوْحِهِ وَجَسَدِهِ يَقَظَةً مِنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى وَرِحَابِهِ الْقُدْسِيَّةِ. وَعُرِجَ بِهِ إِلَى السَّمَاوَاتِ فَرَأَى آدَمَ فِي الْأُوْلَى وَقَدْ جَلَّلَهُ الْوَقَارُ وَعَلَاهُ. وَرَأَى فِي الثَّانِيَةِ عِيْسَى ابْنَ مَرْيَمَ الْبَتُوْلِ الْبَرَّةِ التَّقِيَّةِ. وَابْنَ خَالَتِهِ يَحْيَى الَّذِيْ أُوْتِيَ الْحُكْمَ فِيْ حَالِ صِبَاهُ. وَرَأَى فِي الثَّالِثَةِ يُوْسُفَ بِصُوْرَتِهِ الْجَمَالِيَّةِ. وَفِي الرَّابِعَةِ إِدْرِيْسَ الَّذِيْ رَفَعَ اللهُ مَكَانَهُ وَأَعْلَاهُ. وَفِي الْخَامِسَةِ هَارُوْنَ الْمُحَبَّبَ فِي الْأُمَّةِ الْإِسْرَائِيْلِيَّةِ. وَفِي السَّادِسَةِ مُوْسَى الَّذِيْ كَلَّمَهُ اللهُ تَعَالَى وَنَاجَاهُ. وَفِي السَّابِعَةِ إِبْرَاهِيْمَ الَّذِيْ جَاءَ رَبَّهُ بِسَلَامَةِ الْقَلْبِ وَالطَّوِيَّةِ. وَحَفِظَهُ اللهُ مِنْ نَارِ نُمْرُوْدَ وَعَافَاهُ.',
        latin:
          'Tsumma usriya biruuhihi wa jasadihi yaqazhatan minal Masjidil Haraami ilal Masjidil Aqshaa wa rihaabihil qudsiyyah, wa \'urija bihi ilas-samaawaati fara\'aa Aadama fil uulaa wa qad jallalahul waqaaru wa \'alaah. Wa ra\'aa fits-tsaaniyati \'Iisabna Maryamal batuulil barratit-taqiyyah, wabna khaalathi Yahyal-ladzii uutiyal hukma fii haali shibaah. Wa ra\'aa fits-tsaalitsati Yuusufa bishuuratihil jamaaliyyah, wa fir-raabi\'ati Idriisal-ladzii rafa\'allaahu makaanahu wa a\'laah. Wa fil khaamisati Haaruunal muhabbaba fil ummatil israa\'iiliyyah, wa fis-saadisati Muusal-ladzii kallamahullaahu ta\'aalaa wa naajaah. Wa fis-saabi\'ati Ibraahiimal-ladzii jaa\'a rabbahu bisalaamatil qalbi wath-thawiyyah, wa hafizhahullaahu min naari Numruuda wa \'aafaah.',
        translation:
          'Kemudian Nabi SAW diisra\'kan dengan ruh dan jasadnya dalam keadaan terjaga dari Masjidil Haram ke Masjidil Aqsha yang suci, lalu dimi\'rajkan menembus tujuh lapis langit. Di langit pertama beliau bertemu Nabi Adam AS yang diliputi kewibawaan; di langit kedua bertemu Nabi Isa putra Maryam dan sepupunya Nabi Yahya AS; di langit ketiga bertemu Nabi Yusuf AS yang tampan rupanya; di langit keempat bertemu Nabi Idris AS; di langit kelima bertemu Nabi Harun AS; di langit keenam bertemu Nabi Musa AS; dan di langit ketujuh bertemu Nabi Ibrahim AS yang datang kepada Tuhannya dengan hati yang bersih dan diselamatkan dari api Namrud.',
      },
      {
        arab: 'ثُمَّ رُفِعَ إِلَى سِدْرَةِ الْمُنْتَهَى إِلَى أَنْ سَمِعَ صَرِيْفَ الْأَقْلَامِ بِالْأُمُوْرِ الْمَقْضِيَّةِ. إِلَى مَقَامِ الْمُكَافَحَةِ الَّذِيْ قَرَّبَهُ اللهُ فِيْهِ وَأَدْنَاهُ. وَأَمَاطَ لَهُ حُجُبَ الْأَنْوَارِ الْجَلَالِيَّةِ. وَأَرَاهُ بِعَيْنَيْ رَأْسِهِ مِنْ حَضْرَةِ الرُّبُوْبِيَّةِ مَا أَرَاهُ. وَبَسَطَ لَهُ بُسُطَ الْإِدْلَالِ فِي الْمَجَالِي الذَّاتِيَّةِ. وَفَرَضَ عَلَيْهِ وَعَلَى أُمَّتِهِ خَمْسِيْنَ صَلَاةً ثُمَّ انْهَلَّ سَحَابُ الْفَضْلِ فَرُدَّتْ إِلَى خَمْسٍ عَمَلِيَّةٍ. وَلَهَا أَجْرُ الْخَمْسِيْنَ كَمَا شَاءَهُ فِي الْأَزَلِ وَقَضَاهُ. ثُمَّ عَادَ فِيْ لَيْلَتِهِ فَصَدَّقَهُ الصِّدِّيْقُ بِمَسْرَاهُ وَكُلُّ ذِيْ عَقْلٍ وَرَوِيَّةٍ. وَكَذَّبَتْهُ قُرَيْشٌ وَارْتَدَّ مَنْ أَضَلَّهُ الشَّيْطَانُ وَأَغْوَاهُ.',
        latin:
          'Tsumma rufi\'a ilaa Sidratil Muntahaa ilaa an sami\'a shariifal aqlaami bil umuuril maqdliyyah, ilaa maqaamil mukaafahatil-ladzii qarrabahullaahu fiihi wa adnaah. Wa amaatha lahu hujubal anwaaril jalaaliyyah, wa araahu bi \'ainai ra\'sihi min hadlratir-rubuubiyyati maa araah. Wa basatha lahu busuthal idlaali fil majaalidz-dzaatiyyah, wa faradla \'alaihi wa \'alaa ummatihi khamsiina shalaatan tsummanhalla sahaabul fadlli faruddat ilaa khamsin \'amaliyyah, wa lahaa ajrul khamsiina kamaa syaa\'ahu fil azali wa qadlaah. Tsumma \'aada fii lailatihi fashaddaqahush-Shiddiiqu bimasraahu wa kullu dzii \'aqlin wa rawiyyah, wa kadzdzabathu Quraisyun wartadda man adlallahusy-syaithaanu wa aghwaah.',
        translation:
          'Kemudian beliau diangkat menuju Sidratul Muntaha hingga mendengar goresan pena takdir, mencapai maqam kedekatan tertinggi di sisi Allah yang menyingkapkan tabir cahaya keagungan-Nya. Allah mewajibkan atas beliau dan umatnya lima puluh kali shalat, lalu curahan karunia Allah meringankannya menjadi lima waktu dalam pelaksanaan namun tetap berpahala lima puluh sebagaimana ketetapan-Nya sejak azali. Beliau kembali ke Makkah pada malam itu juga; Abu Bakar Ash-Shiddiq serta orang-orang berakal jernih segera membenarkannya, sedangkan Quraisy mendustakannya.',
      },
    ],
  },
  {
    id: 'rawi-16',
    order: 17,
    title: 'Rawi 16 · Dakwah Kabilah & Bai\'at Aqabah',
    subtitle: 'Masuk Islamnya kaum Anshar di musim haji dan rencana jahat kaum Quraisy',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'ثُمَّ عَرَضَ نَفْسَهُ عَلَى الْقَبَائِلِ بِأَنَّهُ رَسُوْلُ اللهِ فِي الْأَيَّامِ الْمَوْسِمِيَّةِ. فَآمَنَ بِهِ سِتَّةٌ مِنَ الْأَنْصَارِ اخْتَصَّهُمُ اللهُ بِرِضَاهُ. وَحَجَّ مِنْهُمْ فِي الْقَابِلِ اثْنَا عَشَرَ رَجُلًا وَبَايَعُوْهُ بَيْعَةً حَقِّيَّةً. ثُمَّ انْصَرَفُوْا فَظَهَرَ الْإِسْلَامُ بِالْمَدِيْنَةِ فَكَانَتْ مَعْقِلَهُ وَمَأْوَاهُ.',
        latin:
          'Tsumma \'aradla nafsahu \'alal qabaa\'ili bi annahu rasuulullaahi fil ayyaamil mausimiyyah, fa aamana bihi sittatun minal Anshaarikhtashshahumullaahu biridlaah. Wa hajja minhum fil qaabilitsnaa \'asyara rajulan wa baaya\'uuhu bai\'atan haqqiyyah, tsumman-sharafuu fazhaharal Islaamu bil Madiinati fakaanat ma\'qilahu wa ma\'waah.',
        translation:
          'Kemudian Rasulullah SAW memperkenalkan dirinya sebagai utusan Allah kepada kabilah-kabilah yang datang pada musim haji. Enam orang dari kaum Anshar (Madinah) pun beriman kepada beliau karena dipilih Allah meraih ridha-Nya. Pada musim haji tahun berikutnya datang dua belas orang dari mereka untuk berbai\'at dengan janji setia yang tulus; sekembalinya mereka, Islam pun tersebar luas di Madinah hingga kota itu menjadi benteng dan tempat berlindung beliau.',
      },
      {
        arab: 'وَقَدِمَ عَلَيْهِ فِي الْعَامِ الثَّالِثِ سَبْعُوْنَ أَوْ وَثَلَاثَةٌ أَوْ وَخَمْسَةٌ وَامْرَأَتَانِ مِنَ الْقَبَائِلِ الْأَوْسِيَّةِ وَالْخَزْرَجِيَّةِ. فَبَايَعُوْهُ وَأَمَّرَ عَلَيْهِمُ اثْنَيْ عَشَرَ نَقِيْبًا جَحَاجِحَةً سُرَاةً. وَهَاجَرَ إِلَيْهِمْ مِنْ مَكَّةَ ذَوُو الْمِلَّةِ الْإِسْلَامِيَّةِ. وَفَارَقُوا الْأَوْطَانَ رَغْبَةً فِيْمَا أُعِدَّ لِمَنْ هَجَرَ الْكُفْرَ وَنَأَى. وَخَافَتْ قُرَيْشٌ أَنْ يَلْحَقَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ بِهِمْ عَلَى الْفَوْرِيَّةِ. فَائْتَمَرُوْا بِقَتْلِهِ فَحَفِظَهُ اللهُ مِنْ كَيْدِهِمْ وَنَجَّاهُ.',
        latin:
          'Wa qadima \'alaihi fil \'aamits-tsaalitsi sab\'uuna au wa tsalaatsatun au wa khamsatun wamra\'ataani minal qabaa\'ilil Ausiyyati wal Khazrajiyyah, fabaaya\'uuhu wa ammara \'alaihimutsnai \'asyara naqiiban jahaajihatan suraah. Wa haajara ilaihim min Makkata dzawul millatil islaamiyyah, wa faaraqul authaana raghbatan fiimaa u\'idda liman hajaral kufra wa na\'aa. Wa khaafat Quraisyun an yalhaqa shallallaahu \'alaihi wa sallama bihim \'alal fauriyyah, fa\'tamaruu biqatlihi fahafizhahullaahu min kaidihim wa najjaah.',
        translation:
          'Pada tahun ketiga datanglah tujuh puluh tiga (atau tujuh puluh lima) lelaki dan dua wanita dari suku Aus dan Khazraj untuk berbai\'at; beliau mengangkat dua belas pemimpin (naqib) terhormat dari mereka. Kaum Muslimin dari Makkah pun mulai berhijrah meninggalkan kampung halaman demi mengharap balasan Allah. Kaum Quraisy khawatir Nabi SAW segera menyusul mereka, lalu bersekongkol hendak membunuh beliau; namun Allah melindungi dan menyelamatkan beliau dari tipu daya mereka.',
      },
    ],
  },
  {
    id: 'rawi-17',
    order: 18,
    title: 'Rawi 17 · Hijrah ke Madinah & Kisah Ummu Ma\'bad',
    subtitle: 'Gua Tsur, Suraqah bin Malik, mukjizat susu kambing Ummu Ma\'bad, hingga tiba di Madinah',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَأُذِنَ لَهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ فِي الْهِجْرَةِ فَرَقَبَهُ الْمُشْرِكُوْنَ لِيُوْرِدُوْهُ بِزَعْمِهِمْ حِيَاضَ الْمَنِيَّةِ. فَخَرَجَ عَلَيْهِمْ وَنَثَرَ عَلَى رُؤُوْسِهِمُ التُّرَابَ وَحَثَاهُ. وَأَمَّ غَارَ ثَوْرٍ وَفَازَ الصِّدِّيْقُ بِالْمَعِيَّةِ. وَأَقَامَا فِيْهِ ثَلَاثًا تَحْمِي الْحَمَائِمُ وَالْعَنَاكِبُ حِمَاهُ. ثُمَّ خَرَجَا مِنْهُ لَيْلَةَ الْإِثْنَيْنِ وَهُوَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ عَلَى خَيْرِ مَطِيَّةٍ. وَتَعَرَّضَ لَهُ سُرَاقَةُ فَابْتَهَلَ فِيْهِ إِلَى اللهِ تَعَالَى وَدَعَاهُ. فَسَاخَتْ قَوَائِمُ يَعْبُوْبِهِ فِي الْأَرْضِ الصُّلْبَةِ الْقَوِيَّةِ. وَسَأَلَهُ الْأَمَانَ فَمَنَحَهُ إِيَّاهُ.',
        latin:
          'Wa udzina lahu shallallaahu \'alaihi wa sallama fil hijrati faraqabahul musyrikuuna liyuuriduuhu biza\'mihim hiyaadlal maniyyah, fakharaja \'alaihim wa natsara \'alaa ru\'uusihimut-turaaba wa hatsaah. Wa amma ghaara Tsaurin wafaazash-Shiddiiqu bil ma\'iyyah, wa aqaamaa fiihi tsalaatsan tahmil hamaa\'imu wal \'anaakibu himaah. Tsumma kharajaa minhu lailatal itsnaini wa huwa shallallaahu \'alaihi wa sallama \'alaa khairi mathiyyah, wa ta\'arradla lahu Suraaqatu fabtahala fiihi ilallaahi ta\'aalaa wa da\'aah. Fasaakhat qawaa\'imu ya\'buubihi fil ardlisy-shulbatil qawiyyah, wa sa\'alahul amaana famanahahu iyyaah.',
        translation:
          'Allah pun mengizinkan beliau berhijrah. Kaum musyrikin mengepung rumah beliau hendak mencelakakannya, namun beliau keluar melewati mereka seraya menaburkan pasir di atas kepala mereka tanpa terlihat. Beliau menuju Gua Tsur ditemani Abu Bakar Ash-Shiddiq dan bermukim di sana tiga malam sementara burung merpati dan sarang laba-laba menjaga pintunya. Keduanya berangkat pada malam Senin; di tengah jalan Suraqah bin Malik mengejarnya, lalu Nabi berdoa hingga kaki kuda Suraqah terperosok ke tanah keras. Suraqah memohon keamanan dan Nabi memberikannya.',
      },
      {
        arab: 'وَمَرَّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ بِقُدَيْدٍ عَلَى أُمِّ مَعْبَدٍ الْخُزَاعِيَّةِ. وَأَرَادَ ابْتِيَاعَ لَحْمٍ أَوْ لَبَنٍ مِنْهَا فَلَمْ يَكُنْ شَيْءٌ مِنْ ذٰلِكَ خِبَاؤُهَا قَدْ حَوَاهُ. فَنَظَرَ إِلَى شَاةٍ فِي الْبَيْتِ خَلَّفَهَا الْجَهْدُ عَنِ الرَّعِيَّةِ. فَاسْتَأْذَنَهَا فِيْ حَلْبِهَا فَأَذِنَتْ وَقَالَتْ لَوْ كَانَ بِهَا حَلْبٌ لَأَصَبْنَاهُ. فَمَسَحَ الضَّرْعَ مِنْهَا وَدَعَا اللهَ مَوْلَاهُ وَوَلِيَّهُ. فَدَرَّتْ فَحَلَبَ وَسَقَى كُلًّا مِنَ الْقَوْمِ وَأَرْوَاهُ. ثُمَّ حَلَبَ وَمَلَأَ الْإِنَاءَ وَغَادَرَهُ لَدَيْهَا آيَةً جَلِيَّةً. فَجَاءَ أَبُوْ مَعْبَدٍ وَرَأَى اللَّبَنَ فَذَهَبَ بِهِ الْعَجَبُ إِلَى أَقْصَاهُ. قَالَ أَنَّى لَكِ هٰذَا وَلَا حَلُوْبَ فِي الْبَيْتِ تَبِضُّ بِقَطْرَةٍ لَبَنِيَّةٍ. فَقَالَتْ مَرَّ بِنَا رَجُلٌ مُبَارَكٌ كَذَا وَكَذَا جُثْمَانُهُ وَمَعْنَاهُ. فَقَالَ هٰذَا صَاحِبُ قُرَيْشٍ وَأَقْسَمَ بِكُلِّ أَلِيَّةٍ. بِأَنَّهُ لَوْ رَآهُ لَآمَنَ بِهِ وَاتَّبَعَهُ وَأَدْنَاهُ.',
        latin:
          'Wa marra shallallaahu \'alaihi wa sallama bi Qudaidin \'alaa Ummi Ma\'badil Khuzaa\'iyyah, wa araadabtiyaa\'a lahmin au labanin minhaa falam yakun syai\'un min dzaalika khibaa\'uhaa qad hawaah. Fanazhara ilaa syaatin fil baiti khallafahal jahdu \'anir-ra\'iyyah, fasta\'dzanahaa fii halbihaa fa adzinat wa qaalat lau kaana bihaa halbun la ashabnaah. Famasahadl-dlar\'a minhaa wa da\'allaaha maulaahu wa waliyyah, fadarrat fahalaba wa saqaa kullan minal qaumi wa arwaah. Tsumma halaba wa mala\'al inaa\'a wa ghaadarahu ladaihaa aayatan jaliyyah, fajaa\'a Abuu Ma\'badin wa ra\'al labana fadzahaba bihil \'ajabu ilaa aqshaah. Qaala annaa laki haadzaa wa laa haluuba fil baiti tabidldlu biqathratin labaniyyah, faqaalat marra binaa rajulun mubaarakun kadzaa wa kadzaa jutsmaanuhu wa ma\'naah. Faqaala haadzaa shaahibu Quraisyin wa aqsama bikulli aliyyah, bi annahu lau ra\'aahu la aamana bihi wattaba\'ahu wa adnaah.',
        translation:
          'Di Qudaid, beliau singgah di kemah Ummu Ma\'bad Al-Khuza\'iyah untuk membeli daging atau susu, namun tidak ada sedikit pun persediaan. Nabi melihat seekor kambing kurus yang tertinggal dari gembalaan karena lemah, lalu memohon izin memerahnya. Setelah beliau mengusap ambingnya dan berdoa kepada Allah, memancarlah susu dengan deras sehingga seluruh rombongan minum sampai puas, lalu beliau memenuhi wadah dan meninggalkannya sebagai tanda mukjizat. Ketika Abu Ma\'bad pulang dan takjub melihat susu itu, istrinya menggambarkan sosok lelaki penuh berkah yang baru saja lewat; Abu Ma\'bad pun bersumpah bahwa dialah tokoh Quraisy yang dicari dan andai bertemu pasti ia akan beriman dan mengikutinya.',
      },
      {
        arab: 'وَقَدِمَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ الْمَدِيْنَةَ يَوْمَ الْإِثْنَيْنِ ثَانِيْ عَشَرَ شَهْرِ رَبِيْعٍ الْأَوَّلِ وَأَشْرَقَتْ بِهِ أَرْجَاؤُهَا الزَّكِيَّةُ. وَتَلَقَّاهُ الْأَنْصَارُ وَنَزَلَ بِقُبَاءَ وَأَسَّسَ مَسْجِدَهَا عَلَى تَقْوَاهُ.',
        latin:
          'Wa qadima shallallaahu \'alaihi wa sallamal Madiinata yaumal itsnaini tsaanii \'asyara syahri Rabii\'il Awwali wa asyraqat bihi arjaa\'uhaz-zakiyyah, wa talaqqahul Anshaaru wa nazala bi Qubaa\'a wa assasa masjidahaa \'alaa taqwaah.',
        translation:
          'Rasulullah SAW tiba di Madinah pada hari Senin tanggal 12 Rabiul Awal sehingga seluruh penjuru kota itu bersinar terang oleh kehadiran beliau. Kaum Anshar menyambutnya dengan penuh sukacita; beliau singgah di Quba\' dan mendirikan masjidnya di atas landasan ketakwaan.',
      },
    ],
  },
  {
    id: 'rawi-18',
    order: 19,
    title: 'Rawi 18 · Kesempurnaan Rupa & Sifat Jasmani Nabi SAW',
    subtitle: 'Keindahan fisik, wajah laksana purnama, dan harumnya semerbak Rasulullah SAW',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَكْمَلَ النَّاسِ خَلْقًا وَخُلُقًا ذَا ذَاتٍ وَصِفَاتٍ سَنِيَّةٍ. مَرْبُوْعَ الْقَامَةِ أَبْيَضَ اللَّوْنِ مُشْرَبًا بِحُمْرَةٍ وَاسِعَ الْعَيْنَيْنِ أَكْحَلَهُمَا أَهْدَبَ الْأَشْفَارِ قَدْ مُنِحَ الزَّجَجَ حَاجِبَاهُ. مُفَلَّجَ الْأَسْنَانِ وَاسِعَ الْفَمِ حَسَنَهُ وَاسِعَ الْجَبِيْنِ ذَا جَبْهَةٍ هِلَالِيَّةٍ. سَهْلَ الْخَدَّيْنِ يُرَى فِيْ أَنْفِهِ بَعْضُ احْدِيْدَابٍ حَسَنَ الْعِرْنِيْنِ أَقْنَاهُ.',
        latin:
          'Wa kaana shallallaahu \'alaihi wa sallama akmalan-naasi khalqan wa khuluqan dzaa dzaatin wa shifaatin saniyyah, marbuu\'al qaamati abyadlal launi musyraban bihumratin waasi\'al \'ainaini akhalahumaa ahdabal asyfaari qad munihaz-zajaja haajibaah. Mufallajal asnaani waasi\'al fami hasanahu waasi\'al jabiini dzaa jabhatin hilaaliyyah, sahlal khaddaini yuraa fii anfihi ba\'dluhdiidaabin hasanal \'irniini aqnaah.',
        translation:
          'Rasulullah SAW adalah manusia yang paling sempurna rupa dan akhlaknya, memiliki pribadi serta sifat-sifat yang luhur. Tubuhnya sedang nan proporsional, kulitnya putih bersih kemerah-merahan, matanya lebar indah bercelak alami, bulu matanya lentik, dan alisnya melengkung tipis rapi. Giginya tersusun indah sedikit renggang, mulutnya proporsional, dahinya lebar cemerlang bagai bulan sabit, pipinya halus, dan hidungnya mancung elok.',
      },
      {
        arab: 'بَعِيْدَ مَا بَيْنَ الْمَنْكِبَيْنِ سَبْطَ الْكَفَّيْنِ ضَخْمَ الْكَرَادِيْسِ قَلِيْلَ لَحْمِ الْعَقِبِ كَثَّ اللِّحْيَةِ عَظِيْمَ الرَّأْسِ شَعْرُهُ إِلَى الشَّحْمَةِ الْأُذُنِيَّةِ. وَبَيْنَ كَتِفَيْهِ خَاتَمُ النُّبُوَّةِ قَدْ عَمَّهُ النُّوْرُ وَعَلَاهُ. وَعَرَقُهُ كَاللُّؤْلُؤِ وَعَرْفُهُ أَطْيَبُ مِنَ النَّفَحَاتِ الْمِسْكِيَّةِ. وَيَتَكَفَّأُ فِيْ مِشْيَتِهِ كَأَنَّمَا يَنْحَطُّ مِنْ صَبَبٍ ارْتَقَاهُ.',
        latin:
          'Ba\'iida maa bainal mankibaini sabthal kaffaini dlakhmal karaadiisi qaliila lahmil \'aqibi katstsal lihyati \'azhiimar-ra\'si sya\'ruhu ilasy-syahmatil udzuniyyah, wa baina katifaihi khaatamun-nubuwwati qad \'ammahun-nuuru wa \'alaah. Wa \'araquhu kal-lu\'lu\'i wa \'arfuhu athyabu minan-nafahaatil miskiyyah, wa yatakaffa\'u fii misyyatihi ka annamaa yanhaththu min shababinirtaqaah.',
        translation:
          'Bidang kedua bahunya lebar, telapak tangannya lembut penuh berkah, persendiannya kokoh, tumitnya ramping, janggutnya lebat rapi, kepalanya besar berwibawa, rambutnya mencapai cuping telinga, dan di antara kedua bahunya terdapat stempel kenabian yang diliputi cahaya. Keringatnya berkilau laksana mutiara, aromanya lebih harum daripada semerbak minyak kasturi, dan langkah jalannya tegap tenang bagaikan menuruni jalan landai.',
      },
      {
        arab: 'وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يُصَافِحُ الْمُصَافِحَ بِيَدِهِ الشَّرِيْفَةِ فَيَجِدُ مِنْهَا سَائِرَ الْيَوْمِ رَائِحَةً عَبْهَرِيَّةً. وَيَضَعُهَا عَلَى رَأْسِ الصَّبِيِّ فَيُعْرَفُ مَسُّهُ لَهُ مِنْ بَيْنِ الصِّبْيَانِ وَيُدْرَاهُ. يَتَلَأْلَأُ وَجْهُهُ الشَّرِيْفُ تَلَأْلُؤَ الْقَمَرِ فِي اللَّيْلَةِ الْبَدْرِيَّةِ. يَقُوْلُ نَاعِتُهُ لَمْ أَرَ قَبْلَهُ وَلَا بَعْدَهُ مِثْلَهُ وَلَا بَشَرٌ يَرَاهُ.',
        latin:
          'Wa kaana shallallaahu \'alaihi wa sallama yushaafihul mushaafiha biyadihisy-syariifati fayajidu minhaa saa\'iral yaumi raa\'ihatan \'abhariyyah, wa yadla\'uhaa \'alaa ra\'sish-shabiyyi fayu\'rafu massuhu lahu min bainish-shibyaani wa yudraah. Yatala\'la\'u wajhuhusy-syariifu tala\'lu\'al qamari fil lailatil badriyyah, yaquulu naa\'ituhu lam ara qablahu wa laa ba\'dahu mitslahu wa laa basyarun yaraah.',
        translation:
          'Apabila beliau berjabat tangan dengan seseorang, harum semerbak wangi bunga abhar melekat di tangan orang itu sepanjang hari. Apabila beliau mengusap kepala seorang anak, anak itu dikenali di antara anak-anak lain karena wanginya usapan tangan beliau. Wajah mulianya bersinar gemerlapan laksana bulan purnama; siapa pun yang mensifatinya berkata: "Belum pernah aku melihat orang seperti beliau, baik sebelum maupun sesudahnya."',
      },
    ],
  },
  {
    id: 'rawi-19',
    order: 20,
    title: 'Rawi 19 · Akhlak Mulia, Tawadhu\' & Penutup Kisah',
    subtitle: 'Keteladanan kesederhanaan, kasih sayang terhadap fakir miskin, dan penutup riwayat',
    hasResponse: true,
    responseArabic: TATIRAH_ARAB,
    responseTranslation: TATIRAH_TRANS,
    paragraphs: [
      {
        arab: 'وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ شَدِيْدَ الْحَيَاءِ وَالتَّوَاضُعِ يَخْصِفُ نَعْلَهُ وَيَرْقَعُ ثَوْبَهُ وَيَحْلُبُ شَاتَهُ وَيَسِيْرُ فِيْ خِدْمَةِ أَهْلِهِ بِسِيْرَةٍ سَرِيَّةٍ. وَيُحِبُّ الْفُقَرَاءَ وَالْمَسَاكِيْنَ وَيَجْلِسُ مَعَهُمْ وَيَعُوْدُ مَرْضَاهُمْ وَيُشَيِّعُ جَنَائِزَهُمْ وَلَا يَحْقِرُ فَقِيْرًا أَدْقَعَهُ الْفَقْرُ وَأَشْوَاهُ. وَيَقْبَلُ الْمَعْذِرَةَ وَلَا يُقَابِلُ أَحَدًا بِمَا يَكْرَهُ وَيَمْشِيْ مَعَ الْأَرْمَلَةِ وَذَوِي الْعُبُوْدِيَّةِ.',
        latin:
          'Wa kaana shallallaahu \'alaihi wa sallama syadiidal hayaa\'i wat-tawaadlu\'i yakhshifu na\'lahu wa yarqa\'u tsaubahu wa yahlubu syaatahu wa yasiiru fii khidmati ahlihi bisiiratin sariyyah. Wa yuhibbul fuqaraa\'a wal masaakiina wa yajlisu ma\'ahum wa ya\'uudu mardlaahum wa yusyayyi\'u janaa\'izahum wa laa yahqiru faqiiran adqa\'ahul faqru wa asywaah. Wa yaqbalul ma\'dzirata wa laa yuqaabilu ahadan bimaa yakrahu wa yamsyii ma\'al armalati wa dzawil \'ubuudiyyah.',
        translation:
          'Rasulullah SAW amat pemalu lagi rendah hati; beliau menjahit sendiri sandalnya, menambal bajunya, memerah susu kambingnya, dan melayani keperluan keluarganya dengan perilaku mulia. Beliau mencintai kaum fakir miskin, duduk bersama mereka, menjenguk yang sakit, mengantar jenazah mereka, dan tidak pernah meremehkan orang miskin yang dihimpit kefakiran. Beliau selalu menerima permintaan maaf, tidak pernah menyakiti hati siapa pun, serta bersedia berjalan memenuhi kebutuhan para janda dan hamba sahaya.',
      },
      {
        arab: 'وَلَا يَهَابُ الْمُلُوْكَ وَيَغْضَبُ لِلهِ تَعَالَى وَيَرْضَى لِرِضَاهُ. وَيَمْشِيْ خَلْفَ أَصْحَابِهِ وَيَقُوْلُ خَلُّوْا ظَهْرِيْ لِلْمَلَائِكَةِ الرُّوْحَانِيَّةِ. وَيَرْكَبُ الْبَعِيْرَ وَالْفَرَسَ وَالْبَغْلَةَ وَحِمَارًا بَعْضُ الْمُلُوْكِ إِلَيْهِ أَهْدَاهُ. وَيَعْصِبُ عَلَى بَطْنِهِ الْحَجَرَ مِنَ الْجُوْعِ وَقَدْ أُوْتِيَ مَفَاتِيْحَ الْخَزَائِنِ الْأَرْضِيَّةِ. وَرَاوَدَتْهُ الْجِبَالُ بِأَنْ تَكُوْنَ لَهُ ذَهَبًا فَأَبَاهُ.',
        latin:
          'Wa laa yahaabul muluuka wa yaghdlubu lillaahi ta\'aalaa wa yardlaa liridlaah. Wa yamsyii khalfa ashhaabihi wa yaquulu khalluu zhahrii lil malaa\'ikatir-ruuhaaniyyah. Wa yarkabul ba\'iira wal farasa wal baghlata wa himaaran ba\'dlul muluuki ilaihi ahdaah. Wa ya\'shibu \'alaa bathnihil hajara minal juu\'i wa qad uutiya mafaatiihal khazaa\'inil ardliyyah, wa raawadathul jibaalu bi an takuuna lahu dzahaban fa abaah.',
        translation:
          'Beliau tidak gentar menghadapi para raja; beliau hanya marah karena Allah dan ridha demi keridhaan-Nya. Beliau berjalan di belakang para sahabatnya seraya bersabda: "Biarkan belakangku untuk para malaikat ruhaniyah." Beliau menunggang unta, kuda, baghal, maupun keledai hadiah para raja. Beliau mengikatkan batu pada perutnya karena lapar, padahal kunci-kunci perbendaharaan bumi telah dianugerahkan kepadanya, bahkan gunung-gunung menawarkan diri menjadi emas untuknya namun beliau menolaknya.',
      },
      {
        arab: 'وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يُقِلُّ اللَّغْوَ وَيَبْدَأُ مَنْ لَقِيَهُ بِالسَّلَامِ وَيُطِيْلُ الصَّلَاةَ وَيَقْصُرُ الْخُطَبَ الْجُمُعِيَّةَ. وَيَتَأَلَّفُ أَهْلَ الشَّرَفِ وَيُكْرِمُ أَهْلَ الْفَضْلِ وَيَمْزَحُ وَلَا يَقُوْلُ إِلَّا حَقًّا يُحِبُّهُ اللهُ تَعَالَى وَيَرْضَاهُ. وَهٰهُنَا وَقَفَ بِنَا جَوَادُ الْمَقَالِ عَنِ الْاِطِّرَادِ فِي الْحَلْبَةِ الْبَيَانِيَّةِ. وَبَلَغَ ظَاعِنُ الْإِمْلَاءِ فِيْ فَدَافِدِ الْإِيْضَاحِ مُنْتَهَاهُ.',
        latin:
          'Wa kaana shallallaahu \'alaihi wa sallama yuqillul laghwa wa yabda\'u man laqiyahu bis-salaami wa yuthiilush-shalaata wa yaqshurul khuthabal jumu\'iyyah. Wa yata\'allafu ahlasy-syarafi wa yukrimu ahlal fadlli wa yamzahu wa laa yaquulu illaa haqqan yuhibbuhullaahu ta\'aalaa wa yardlaah. Wa haahunaa waqafa binaa jawaadul maqaali \'anil iththiraadi fil halbatil bayaaniyyah, wa balagha zhaa\'inul imlaa\'i fii fadaafidil iidlaahi muntahaah.',
        translation:
          'Rasulullah SAW menjauhi perkataan sia-sia, selalu mendahului memberi salam kepada siapa saja yang dijumpainya, memanjangkan shalat, dan meringkas khutbah Jumat. Beliau merangkul orang-orang terhormat, memuliakan ahli ilmu, dan sesekali bercanda namun tidak pernah mengucapkan kecuali kebenaran yang dicintai dan diridhai Allah Ta\'ala. Sampai di sinilah kuda pacu uraian kata berhenti melaju di arena penjelasan, dan perjalanan penulisan kisah mulia ini telah mencapai penghujungnya.',
      },
    ],
  },
  {
    id: 'doa-maulid',
    order: 21,
    title: 'Doa Penutup Maulid Al-Barzanji',
    subtitle: 'Doa munajat Sayyid Ja\'far al-Barzanji memohon rahmat, keberkahan, dan syafaat Nabi SAW',
    paragraphs: [
      {
        arab: 'اَللّٰهُمَّ يَا بَاسِطَ الْيَدَيْنِ بِالْعَطِيَّةِ. يَا مَنْ إِذَا رُفِعَتْ إِلَيْهِ أَكُفُّ الْعَبْدِ كَفَاهُ. يَا مَنْ تَنَزَّهَ فِيْ ذَاتِهِ وَصِفَاتِهِ الْأَحَدِيَّةِ. عَنْ أَنْ يَكُوْنَ لَهُ فِيْهَا نَظَائِرُ وَأَشْبَاهُ. يَا مَنْ تَفَرَّدَ بِالْبَقَاءِ وَالْقِدَمِ وَالْأَزَلِيَّةِ. يَا مَنْ لَا يُرْجَى غَيْرُهُ وَلَا يُعَوَّلُ عَلَى سِوَاهُ. يَا مَنِ اسْتَنَدَ الْأَنَامُ إِلَى قُدْرَتِهِ الْقَيُّوْمِيَّةِ. وَأَرْشَدَ بِفَضْلِهِ مَنِ اسْتَرْشَدَهُ وَاسْتَهْدَاهُ.',
        latin:
          'Allaahumma yaa baasithal yadaini bil \'athiyyah, yaa man idzaa rufi\'at ilaihi akufful \'abdi kafaah. Yaa man tanazzaha fii dzaatihi wa shifaatihil ahadiyyah, \'an an yakuuna lahu fiihaa nazhaa\'iru wa asybaah. Yaa man tafarrada bil baqaa\'i wal qidami wal azaliyyah, yaa man laa yurjaa ghairuhu wa laa yu\'awwalu \'alaa siwaah. Yaa manistanadal anaamu ilaa qudratihil qayyuumiyyah, wa arsyada bifadllihi manistarsyadahu wastahdaah.',
        translation:
          'Ya Allah, wahai Dzat Yang membentangkan kedua tangan-Nya dengan karunia pemberian. Wahai Dzat yang apabila diangkat kepada-Nya telapak tangan seorang hamba, niscaya Dia mencukupinya. Wahai Dzat Yang Maha Suci dalam Dzat dan sifat keesaan-Nya dari segala tandingan dan keserupaan. Wahai Dzat Yang Maha Tunggal dalam kekekalan, keawalan, dan keazalian; tiada yang diharapkan selain-Nya dan tiada tempat bersandar selain kepada-Nya. Wahai Dzat yang seluruh makhluk bertumpu pada kekuasaan-Nya Yang Maha Berdiri Sendiri, dan Dia memberi petunjuk dengan karunia-Nya kepada siapa saja yang memohon bimbingan-Nya.',
      },
      {
        arab: 'نَسْأَلُكَ اللّٰهُمَّ بِأَنْوَارِكَ الْقُدْسِيَّةِ الَّتِيْ أَزَاحَتْ مِنْ ظُلُمَاتِ الشَّكِّ دُجَاهُ. وَنَتَوَسَّلُ إِلَيْكَ بِشَرَفِ الذَّاتِ الْمُحَمَّدِيَّةِ وَمَنْ هُوَ آخِرُ الْأَنْبِيَاءِ بِصُوْرَتِهِ وَأَوَّلُهُمْ بِمَعْنَاهُ. وَبِآلِهِ كَوَاكِبِ أَمْنِ الْبَرِيَّةِ وَسَفِيْنَةِ السَّلَامَةِ وَالنَّجَاةِ. وَبِأَصْحَابِهِ أُوْلِي الْهِدَايَةِ وَالْأَفْضَلِيَّةِ الَّذِيْنَ بَذَلُوْا نُفُوْسَهُمْ لِلهِ يَبْتَغُوْنَ فَضْلًا مِنَ اللهِ. وَبِحَمَلَةِ شَرِيْعَتِهِ أُوْلِي الْمَنَاقِبِ وَالْخُصُوْصِيَّةِ الَّذِيْنَ اسْتَبْشَرُوْا بِنِعْمَةٍ مِنَ اللهِ وَفَضْلٍ وَاللهُ ذُوْ فَضْلٍ عَظِيْمٍ.',
        latin:
          'Nas\'alukallaahumma bi anwaarikal qudsiyyatil-latii azaahat min zhulumaatisy-syakki dujaah. Wa natawassalu ilaika bisyarafidz-dzaatil muhammadiyyati wa man huwa aakhirul anbiyaa\'i bishuuratihi wa awwaluhum bima\'naah. Wa bi aalihi kawaakibi amnil bariyyati wa safiinatis-salaamati wan-najaah. Wa bi ashhaabihi uulil hidaayati wal afdlaliyyatil-ladziina badzaluu nufuusahum lillaahi yabtaghuuna fadllan minallaah. Wa bihamalati syarii\'atihi uulil manaaqibi wal khushuushiyyatil-ladziinastabsyaruu bini\'matin minallaahi wa fadllin wallaahu dzuu fadllin \'azhiim.',
        translation:
          'Kami memohon kepada-Mu ya Allah dengan cahaya-cahaya-Mu yang suci yang melenyapkan pekatnya kegelapan keraguan. Kami bertawasul kepada-Mu dengan kemuliaan pribadi Nabi Muhammad, penutup para nabi secara jasmani dan yang pertama secara hakikat; dengan keluarganya yang bagaikan bintang pengaman semesta dan bahtera keselamatan; dengan para sahabatnya pemilik hidayah dan keutamaan yang mengorbankan jiwa demi mencari karunia Allah; serta dengan para ulama pembawa syariatnya yang mulia.',
      },
      {
        arab: 'أَنْ تُوَفِّقَنَا فِي الْأَقْوَالِ وَالْأَعْمَالِ لِإِخْلَاصِ النِّيَّةِ. وَتُنْجِحَ لِكُلٍّ مِنَ الْحَاضِرِيْنَ وَالْحَاضِرَاتِ مَطْلَبَهُ وَمُنَاهُ. وَتُخَلِّصَنَا مِنْ أَسْرِ الشَّهَوَاتِ وَالْأَدْوَاءِ الْقَلْبِيَّةِ. وَتُحَقِّقَ لَنَا مِنَ الْآمَالِ مَا بِكَ ظَنَنَّاهُ. وَتَكْفِيَنَا كُلَّ مُدْلَهِمَّةٍ وَبَلِيَّةٍ. وَلَا تَجْعَلْنَا مِمَّنْ أَهْوَاهُ هَوَاهُ. وَتُدْنِيَ لَنَا مِنْ حُسْنِ الْيَقِيْنِ قُطُوْفًا دَانِيَةً جَنِيَّةً. وَتَمْحُوَ عَنَّا كُلَّ ذَنْبٍ جَنَيْنَاهُ. وَتَسْتُرَ لِكُلٍّ مِنَّا عَيْبَهُ وَعَجْزَهُ وَحَصْرَهُ وَعِيَّهُ. وَتُسَهِّلَ لَنَا مِنْ صَالِحِ الْأَعْمَالِ مَا عَزَّ ذُرَاهُ.',
        latin:
          'An tuwaffiqanaa fil aqwaali wal a\'maali li ikhlaashin-niyyah, wa tunjiha likullin minal haadliriina wal haadliraati mathlabahu wa munaah. Wa tukhallishanaa min asrisy-syahawaati wal adwaa\'il qalbiyyah, wa tuhaqqiqa lanaa minal aamaali maa bika zhanannaah. Wa takfiyanaa kulla mudlahimmatin wa baliyyah, wa laa taj\'alnaa mimman ahwaahu hawaah. Wa tudniya lanaa min husnil yaqiini quthuufan daaniyatan janiyyah, wa tamhuwa \'annaa kulla dzanbin janainaah. Wa tastura likullin minnaa \'aibahu wa \'ajzahu wa hashrahu wa \'iyyah, wa tusahhila lanaa min shaalihil a\'maali maa \'azza dzuraah.',
        translation:
          'Berikanlah kami taufik dalam ucapan dan perbuatan untuk mengikhlaskan niat; kabulkanlah hajat dan cita-cita setiap hadirin dan hadirat; bebaskanlah kami dari belenggu hawa nafsu dan penyakit hati; wujudkanlah harapan baik kami kepada-Mu; lindungilah kami dari segala bencana dan cobaan; jangan jadikan kami termasuk orang yang dijerumuskan hawa nafsunya; dekatkanlah buah keyakinan yang indah; hapuskanlah segala dosa yang telah kami perbuat; tutupilah aib dan kelemahan kami; serta mudahkanlah kami meraih amal-amal shalih yang luhur.',
      },
      {
        arab: 'وَتَعُمَّ جَمْعَنَا هٰذَا مِنْ خَزَائِنِ مِنْحِكَ السَّنِيَّةِ. بِرَحْمَةٍ وَمَغْفِرَةٍ وَتُدِيْمَ عَمَّنْ سِوَاكَ غِنَاهُ. اَللّٰهُمَّ إِنَّكَ جَعَلْتَ لِكُلِّ سَائِلٍ مَقَامًا وَمَزِيَّةً. وَلِكُلِّ رَاجٍ مَا أَمَّلَهُ فِيْكَ وَرَجَاهُ. وَقَدْ سَأَلْنَاكَ رَاجِيْنَ مَوَاهِبَكَ اللَّدُنِّيَّةَ. فَحَقِّقْ لَنَا مَا مِنْكَ رَجَوْنَاهُ. اَللّٰهُمَّ آمِنِ الرَّوْعَاتِ وَأَصْلِحِ الرُّعَاةَ وَالرَّعِيَّةَ. وَأَعْظِمِ الْأَجْرَ لِمَنْ جَعَلَ هٰذَا الْخَيْرَ فِيْ هٰذَا الْيَوْمِ وَأَجْرَاهُ. اَللّٰهُمَّ اجْعَلْ هٰذِهِ الْبَلْدَةَ وَسَائِرَ بِلَادِ الْإِسْلَامِ آمِنَةً رَخِيَّةً. وَاسْقِنَا غَيْثًا يَعُمُّ انْسِيَابُ سَيْبِهِ السَّبْسَبَ وَرُبَاهُ. وَاغْفِرْ لِنَاسِجِ هٰذِهِ الْبُرُوْدِ الْمُحَبَّرَةِ الْمَوْلِدِيَّةِ. سَيِّدِنَا جَعْفَرٍ مَنْ إِلَى الْبَرْزَنْجِيِّ نِسْبَتُهُ وَمُنْتَمَاهُ. وَحَقِّقْ لَهُ الْفَوْزَ بِقُرْبِكَ وَالرَّجَاءَ وَالْأُمْنِيَّةَ. وَاجْعَلْ مَعَ الْمُقَرَّبِيْنَ مَقِيْلَهُ وَسُكْنَاهُ. وَاسْتُرْ لَهُ عَيْبَهُ وَعَجْزَهُ وَحَصْرَهُ وَعِيَّهُ. وَكَاتِبَهَا وَقَارِئَهَا وَمَنْ أَصَاغَ إِلَيْهَا سَمْعَهُ وَأَصْغَاهُ.',
        latin:
          'Wa ta\'umma jam\'anaa haadzaa min khazaa\'ini minhikas-saniyyah, birahmatin wa maghfiratin wa tudiima \'amman siwaaka ghinaah. Allaahumma innaka ja\'alta likulli saa\'ilin maqaaman wa maziyyah, wa likulli raajin maa ammalahu fiika wa rajaah, wa qad sa\'alnaaka raajiina mawaahibakal ladunniyyah, fahaqqiq lanaa maa minka rajaunaah. Allaahumma aaminir-rau\'aati wa ashlihir-ru\'aata war-ra\'iyyah, wa a\'zhimil ajra liman ja\'ala haadzal khaira fii haadzal yaumi wa ajraah. Allaahummaj\'al haadzihil baldata wa saa\'ira bilaadil Islaami aaminatan rakhiyyah, wasqinaa ghaitsan ya\'ummunsiyaabu saibihis-sabsaba wa rubaah. Waghfir linaasiji haadzihil buruudil muhabbaratil maulidiyyah, sayyidinaa Ja\'farin man ilal Barzanjiyyi nisbatuhu wa muntamaah, wa haqqiq lahul fauza biqurbika war-rajaa\'a wal umniyyah, waj\'al ma\'al muqarrabiina maqiilahu wa suknaah, wastur lahu \'aibahu wa \'ajzahu wa hashrahu wa \'iyyah, wa kaatibahaa wa qaari\'ahaa wa man ashaagha ilaihaa sam\'ahu wa ashghaah.',
        translation:
          'Limpahkanlah kepada perkumpulan kami ini rahmat dan ampunan dari perbendaharaan anugerah-Mu yang luhur. Ya Allah, amankanlah segala ketakutan, perbaikilah para pemimpin dan rakyat, serta lipatgandakan pahala bagi siapa yang menyelenggarakan kebaikan majelis ini. Jadikanlah negeri ini dan seluruh negeri kaum Muslimin aman sentosa lagi makmur, dan turunkanlah hujan rahmat yang menyuburkan. Ampunilah penyusun kitab maulid ini, junjungan kami Sayyid Ja\'far al-Barzanji; wujudkanlah keberuntungannya dekat di sisi-Mu bersama hamba-hamba yang didekatkan, serta ampuni dan tutupi kekurangan penulisnya, pembacanya, dan siapa pun yang menyimak dengan khusyuk.',
      },
      {
        arab: 'اَللّٰهُمَّ وَصَلِّ وَسَلِّمْ عَلَى أَوَّلِ قَابِلٍ لِلتَّجَلِّيْ مِنَ الْحَقِيْقَةِ الْكُلِّيَّةِ. وَعَلَى آلِهِ وَصَحْبِهِ وَمَنْ نَصَرَهُ وَوَالَاهُ. مَا شُنِّفَتِ الْآذَانُ مِنْ وَصْفِهِ الدُّرِّيِّ بِأَقْرَاطٍ جَوْهَرِيَّةٍ. وَتَحَلَّتْ صُدُوْرُ الْمَحَافِلِ الْمُنِيْفَةِ بِعُقُوْدِ حُلَاهُ. وَأَفْضَلُ الصَّلَاةِ وَأَتَمُّ التَّسْلِيْمِ عَلَى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ خَاتَمِ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ. وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِيْنَ. سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ. وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ. وَالْحَمْدُ لِلهِ رَبِّ الْعَالَمِيْنَ.',
        latin:
          'Allaahumma wa shalli wa sallim \'alaa awwali qaabilin lit-tajallii minal haqiiqatil kulliyyah, wa \'alaa aalihi wa shahbihi wa man nasharahu wa waalaah, maa syunnifatil aadzaanu min washfihid-durriyyi bi aqraathin jauhariyyah, wa tahallat shuduurul mahaafilil muniifati bi \'uquudi hulaah. Wa afdlalush-shalaati wa atammut-tasliimi \'alaa sayyidinaa wa maulaanaa Muhammadin khaatamil anbiyaa\'i wal mursaliin, wa \'alaa aalihi wa shahbihi ajma\'iin. Subhaana rabbika rabbil \'izzati \'ammaa yashifuun, wa salaamun \'alal mursaliin, wal hamdu lillaahi rabbil \'aalamiin.',
        translation:
          'Ya Allah, limpahkanlah shalawat dan salam atas makhluk pertama yang menerima tajalli hakikat semesta, beserta keluarga, sahabat, pembela, dan pencintanya, selama telinga masih dihiasi untaian kisah sifat-sifat mulianya yang berkilau dan majelis-majelis agung dihiasi perhiasan sanjungannya. Semoga shalawat paling utama dan salam paling sempurna tercurah atas junjungan kami Nabi Muhammad penutup para nabi dan rasul, beserta seluruh keluarga dan sahabatnya. Maha Suci Tuhanmu Yang Memiliki keperkasaan dari apa yang mereka sifatkan. Kesejahteraan terlimpah atas para rasul, dan segala puji bagi Allah Tuhan semesta alam.',
      },
    ],
  },
];
