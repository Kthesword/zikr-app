export type CategoryId = 'salat' | 'morning' | 'evening' | 'sleep';

export type Dhikr = {
  id: string;
  arabic: string;
  meaning: string;
  count: number;
  note?: string;
  noteAr?: string;
  source?: string;
};

export type Category = {
  id: CategoryId;
  title: string;
  arabicTitle: string;
  tagline: string;
  icon: string; // MaterialCommunityIcons name
  colors: [string, string, string]; // background gradient (top -> bottom)
  accent: string; // strong accent used for counter & sidebar
  ink: string; // primary text color on the background
  items: Dhikr[];
};

/* ---------- shared texts ---------- */

const AYAT_AL_KURSI =
  'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ';

const IKHLAS =
  'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ';

const FALAQ =
  'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ';

const NAS =
  'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ';

const TAHLIL =
  'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ';

const kursi = (id: string, note?: string): Dhikr => ({
  id,
  arabic: AYAT_AL_KURSI,
  meaning: 'Ayat al-Kursi (Al-Baqarah 2:255).',
  count: 1,
  note,
  source: 'An-Nasa’i',
});

const quls = (prefix: string, count: number, note?: string, noteAr?: string): Dhikr[] => [
  { id: `${prefix}-ikhlas`, arabic: IKHLAS, meaning: 'Surah Al-Ikhlas.', count, note, noteAr, source: 'Abu Dawud, At-Tirmidhi' },
  { id: `${prefix}-falaq`, arabic: FALAQ, meaning: 'Surah Al-Falaq.', count, note, noteAr, source: 'Abu Dawud, At-Tirmidhi' },
  { id: `${prefix}-nas`, arabic: NAS, meaning: 'Surah An-Nas.', count, note, noteAr, source: 'Abu Dawud, At-Tirmidhi' },
];

/* ---------- categories ---------- */

const salat: Category = {
  id: 'salat',
  title: 'Salat',
  arabicTitle: 'أذكار الصلاة',
  tagline: 'After every prayer',
  icon: 'mosque',
  colors: ['#0FA34A', '#067A35', '#023D1B'],
  accent: '#B8FF5C',
  ink: '#FFFFFF',
  items: [
    {
      id: 'salat-istighfar',
      arabic: 'أَسْتَغْفِرُ اللَّهَ',
      meaning: 'I seek the forgiveness of Allah.',
      count: 3,
      source: 'Muslim',
    },
    {
      id: 'salat-salam',
      arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
      meaning: 'O Allah, You are Peace and from You is peace. Blessed are You, O Owner of majesty and honour.',
      count: 1,
      source: 'Muslim',
    },
    {
      id: 'salat-la-mania',
      arabic:
        TAHLIL +
        '، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
      meaning:
        'None has the right to be worshipped but Allah alone… O Allah, none can withhold what You give, none can give what You withhold, and the wealth of the wealthy avails nothing against You.',
      count: 1,
      source: 'Al-Bukhari, Muslim',
    },
    {
      id: 'salat-la-hawla',
      arabic:
        TAHLIL +
        '، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَٰهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ',
      meaning:
        'There is no might nor power except with Allah. We worship none but Him. His is the favour, the bounty and the excellent praise…',
      count: 1,
      source: 'Muslim',
    },
    { id: 'salat-subhanallah', arabic: 'سُبْحَانَ اللَّهِ', meaning: 'Glory be to Allah.', count: 33, source: 'Muslim' },
    { id: 'salat-alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', meaning: 'All praise is for Allah.', count: 33, source: 'Muslim' },
    { id: 'salat-allahuakbar', arabic: 'اللَّهُ أَكْبَرُ', meaning: 'Allah is the Greatest.', count: 33, source: 'Muslim' },
    {
      id: 'salat-tahlil-100',
      arabic: TAHLIL,
      meaning: 'Completes the hundred. None has the right to be worshipped but Allah alone, without partner…',
      count: 1,
      source: 'Muslim',
    },
    kursi('salat-kursi'),
    ...quls('salat', 1, 'Three times each after Fajr and Maghrib.', 'ثلاث مرات بعد صلاتي الفجر والمغرب.'),
    {
      id: 'salat-aini',
      arabic: 'اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
      meaning: 'O Allah, help me to remember You, thank You, and worship You well.',
      count: 1,
      source: 'Abu Dawud, An-Nasa’i',
    },
    {
      id: 'salat-fajr-maghrib',
      arabic:
        'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      meaning: '…He gives life and causes death, and He is over all things competent.',
      count: 10,
      note: 'After Fajr and Maghrib.',
      noteAr: 'بعد صلاتي الفجر والمغرب.',
      source: 'At-Tirmidhi',
    },
  ],
};

const morning: Category = {
  id: 'morning',
  title: 'Morning',
  arabicTitle: 'أذكار الصباح',
  tagline: 'After Fajr prayer',
  icon: 'weather-sunset-up',
  colors: ['#FFB300', '#FF6A00', '#C2185B'],
  accent: '#FFF3B0',
  ink: '#FFFFFF',
  items: [
    kursi('morning-kursi'),
    ...quls('morning', 3),
    {
      id: 'morning-asbahna',
      arabic:
        'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
      meaning:
        'We have reached the morning and the dominion belongs to Allah… My Lord, I ask You for the good of this day and what follows it, and seek refuge in You from its evil and what follows it…',
      count: 1,
      source: 'Muslim',
    },
    {
      id: 'morning-bika',
      arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
      meaning: 'O Allah, by You we reach the morning and the evening, by You we live and die, and to You is the resurrection.',
      count: 1,
      source: 'At-Tirmidhi',
    },
    {
      id: 'morning-sayyid',
      arabic:
        'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
      meaning: 'Sayyid al-Istighfar — the master supplication for forgiveness.',
      count: 1,
      source: 'Al-Bukhari',
    },
    {
      id: 'morning-fitrah',
      arabic:
        'أَصْبَحْنَا عَلَىٰ فِطْرَةِ الْإِسْلَامِ، وَعَلَىٰ كَلِمَةِ الْإِخْلَاصِ، وَعَلَىٰ دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَىٰ مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
      meaning: 'We have reached the morning upon the natural religion of Islam, the word of sincerity, the religion of our Prophet ﷺ and the way of our father Ibrahim…',
      count: 1,
      source: 'Ahmad',
    },
    {
      id: 'morning-afini',
      arabic:
        'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَٰهَ إِلَّا أَنْتَ',
      meaning: 'O Allah, grant me well-being in my body, hearing and sight… I seek refuge in You from disbelief, poverty and the punishment of the grave.',
      count: 3,
      source: 'Abu Dawud',
    },
    {
      id: 'morning-hasbiya',
      arabic: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
      meaning: 'Allah is sufficient for me; none has the right to be worshipped but Him. Upon Him I rely, and He is Lord of the Mighty Throne.',
      count: 7,
      source: 'Abu Dawud',
    },
    {
      id: 'morning-bismillah',
      arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ',
      meaning: 'In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.',
      count: 3,
      source: 'Abu Dawud, At-Tirmidhi',
    },
    {
      id: 'morning-raditu',
      arabic: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا',
      meaning: 'I am pleased with Allah as Lord, Islam as religion and Muhammad ﷺ as Prophet.',
      count: 3,
      source: 'Abu Dawud, At-Tirmidhi',
    },
    {
      id: 'morning-ya-hayy',
      arabic: 'يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ',
      meaning: 'O Ever-Living, O Sustainer, by Your mercy I seek help: set right all my affairs and do not leave me to myself even for the blink of an eye.',
      count: 1,
      source: 'Al-Hakim',
    },
    {
      id: 'morning-adada',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ',
      meaning: 'Glory and praise be to Allah — as many as His creation, as pleases Him, the weight of His Throne and the ink of His words.',
      count: 3,
      source: 'Muslim',
    },
    {
      id: 'morning-ilman',
      arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
      meaning: 'O Allah, I ask You for beneficial knowledge, good provision and accepted deeds.',
      count: 1,
      source: 'Ibn Majah',
    },
    { id: 'morning-tahlil', arabic: TAHLIL, meaning: 'None has the right to be worshipped but Allah alone, without partner…', count: 10, source: 'An-Nasa’i' },
    {
      id: 'morning-subhan-100',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      meaning: 'Glory and praise be to Allah.',
      count: 100,
      source: 'Muslim',
    },
  ],
};

const evening: Category = {
  id: 'evening',
  title: 'Evening',
  arabicTitle: 'أذكار المساء',
  tagline: 'After Asr prayer',
  icon: 'weather-sunset-down',
  colors: ['#FF4E8A', '#8E24D9', '#2A0A5E'],
  accent: '#FFC7E5',
  ink: '#FFFFFF',
  items: [
    kursi('evening-kursi'),
    ...quls('evening', 3),
    {
      id: 'evening-amsayna',
      arabic:
        'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
      meaning:
        'We have reached the evening and the dominion belongs to Allah… My Lord, I ask You for the good of this night and what follows it, and seek refuge in You from its evil and what follows it…',
      count: 1,
      source: 'Muslim',
    },
    {
      id: 'evening-bika',
      arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
      meaning: 'O Allah, by You we reach the evening and the morning, by You we live and die, and to You is the final return.',
      count: 1,
      source: 'At-Tirmidhi',
    },
    {
      id: 'evening-sayyid',
      arabic:
        'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
      meaning: 'Sayyid al-Istighfar — the master supplication for forgiveness.',
      count: 1,
      source: 'Al-Bukhari',
    },
    {
      id: 'evening-fitrah',
      arabic:
        'أَمْسَيْنَا عَلَىٰ فِطْرَةِ الْإِسْلَامِ، وَعَلَىٰ كَلِمَةِ الْإِخْلَاصِ، وَعَلَىٰ دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَىٰ مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
      meaning: 'We have reached the evening upon the natural religion of Islam, the word of sincerity, the religion of our Prophet ﷺ and the way of our father Ibrahim…',
      count: 1,
      source: 'Ahmad',
    },
    {
      id: 'evening-afini',
      arabic:
        'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَٰهَ إِلَّا أَنْتَ',
      meaning: 'O Allah, grant me well-being in my body, hearing and sight… I seek refuge in You from disbelief, poverty and the punishment of the grave.',
      count: 3,
      source: 'Abu Dawud',
    },
    {
      id: 'evening-hasbiya',
      arabic: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
      meaning: 'Allah is sufficient for me; none has the right to be worshipped but Him. Upon Him I rely, and He is Lord of the Mighty Throne.',
      count: 7,
      source: 'Abu Dawud',
    },
    {
      id: 'evening-bismillah',
      arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ',
      meaning: 'In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.',
      count: 3,
      source: 'Abu Dawud, At-Tirmidhi',
    },
    {
      id: 'evening-raditu',
      arabic: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا',
      meaning: 'I am pleased with Allah as Lord, Islam as religion and Muhammad ﷺ as Prophet.',
      count: 3,
      source: 'Abu Dawud, At-Tirmidhi',
    },
    {
      id: 'evening-kalimat',
      arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      meaning: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
      count: 3,
      source: 'Muslim',
    },
    {
      id: 'evening-ya-hayy',
      arabic: 'يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ',
      meaning: 'O Ever-Living, O Sustainer, by Your mercy I seek help: set right all my affairs and do not leave me to myself even for the blink of an eye.',
      count: 1,
      source: 'Al-Hakim',
    },
    { id: 'evening-tahlil', arabic: TAHLIL, meaning: 'None has the right to be worshipped but Allah alone, without partner…', count: 10, source: 'An-Nasa’i' },
    {
      id: 'evening-subhan-100',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      meaning: 'Glory and praise be to Allah.',
      count: 100,
      source: 'Muslim',
    },
  ],
};

const sleep: Category = {
  id: 'sleep',
  title: 'Sleep',
  arabicTitle: 'أذكار النوم',
  tagline: 'Before you sleep',
  icon: 'weather-night',
  colors: ['#1E3A8A', '#0B1446', '#03050F'],
  accent: '#7FD1FF',
  ink: '#FFFFFF',
  items: [
    ...quls(
      'sleep',
      3,
      'Cup the hands, blow into them, recite, then wipe over the body — three times.',
      'يجمع كفّيه وينفث فيهما ويقرأ، ثم يمسح بهما ما استطاع من جسده — ثلاث مرات.',
    ),
    kursi('sleep-kursi'),
    {
      id: 'sleep-baqarah',
      arabic:
        'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
      meaning: 'The last two verses of Al-Baqarah (2:285–286).',
      count: 1,
      source: 'Al-Bukhari, Muslim',
    },
    {
      id: 'sleep-bismika-rabbi',
      arabic:
        'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
      meaning: 'In Your name, my Lord, I lie down and by You I rise. If You take my soul, have mercy on it; if You release it, protect it as You protect Your righteous servants.',
      count: 1,
      source: 'Al-Bukhari, Muslim',
    },
    {
      id: 'sleep-qini',
      arabic: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
      meaning: 'O Allah, protect me from Your punishment on the Day You resurrect Your servants.',
      count: 3,
      source: 'Abu Dawud, At-Tirmidhi',
    },
    {
      id: 'sleep-aslamtu',
      arabic:
        'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ',
      meaning: 'O Allah, I submit myself to You, entrust my affairs to You, turn my face to You and rely on You… I believe in Your Book which You revealed and Your Prophet whom You sent.',
      count: 1,
      note: 'Make it the last thing you say.',
      noteAr: 'اجعلها آخر ما تقول.',
      source: 'Al-Bukhari, Muslim',
    },
    {
      id: 'sleep-atamana',
      arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ',
      meaning: 'Praise be to Allah who fed us, gave us drink, sufficed us and sheltered us — how many have none to suffice or shelter them.',
      count: 1,
      source: 'Muslim',
    },
    { id: 'sleep-subhanallah', arabic: 'سُبْحَانَ اللَّهِ', meaning: 'Glory be to Allah.', count: 33, source: 'Al-Bukhari, Muslim' },
    { id: 'sleep-alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', meaning: 'All praise is for Allah.', count: 33, source: 'Al-Bukhari, Muslim' },
    { id: 'sleep-allahuakbar', arabic: 'اللَّهُ أَكْبَرُ', meaning: 'Allah is the Greatest.', count: 34, source: 'Al-Bukhari, Muslim' },
    {
      id: 'sleep-bismika',
      arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
      meaning: 'In Your name, O Allah, I die and I live.',
      count: 1,
      source: 'Al-Bukhari',
    },
  ],
};

export const CATEGORIES: Category[] = [salat, morning, evening, sleep];

export const getCategory = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;

/** Pick a sensible default from the time of day. */
export function categoryForNow(date = new Date()): CategoryId {
  const h = date.getHours();
  if (h >= 4 && h < 12) return 'morning';
  if (h >= 15 && h < 20) return 'evening';
  if (h >= 21 || h < 4) return 'sleep';
  return 'salat';
}
