/* Naeinaa — external recitations.
   Every recording here is a real MP3 hosted by Hoda Al-Quran, played from their
   server. Nothing is stored in this repository. To add a recording, add an entry
   to RECITATIONS; the player and the pages read from this list only. */
window.AUDIO = {
  base: 'https://media.hodaalquran.com/audio/quran/outer/ahmed_nuainea/',
  hostAr: 'مكتبة هدى القرآن الصوتية',
  hostEn: 'the Hoda Al-Quran audio library',
  hostUrl: 'https://www.hodaalquran.com/media/cat/57'
};

window.RECITATIONS = [
  { id: 'yusuf', file: '012.mp3', surahs: [12], ar: 'يوسف', en: 'Yusuf',
    rangeAr: 'من الآية ١ إلى ٣١', rangeEn: 'Verses 1-31', dur: 4002 },
  { id: 'maryam', file: '019.mp3', surahs: [19], ar: 'مريم', en: 'Maryam',
    rangeAr: 'السورة كاملة', rangeEn: 'The full surah', dur: 1161 },
  { id: 'hajj-muminun', file: '022-023-079-096.mp3', surahs: [22, 23, 79, 96],
    ar: 'الحج والمؤمنون والنازعات والعلق', en: 'Al-Hajj, Al-Mu\'minun, An-Nazi\'at, Al-\'Alaq',
    rangeAr: 'الحج ٧٣–٧٨ · المؤمنون ١–٢٢ · النازعات ٢٦–٤١ · العلق ١–٨',
    rangeEn: 'Al-Hajj 73-78 · Al-Mu\'minun 1-22 · An-Nazi\'at 26-41 · Al-\'Alaq 1-8', dur: 2678 },
  { id: 'shuara', file: '026.mp3', surahs: [26], ar: 'الشعراء', en: 'Ash-Shu\'ara',
    rangeAr: 'السورة كاملة', rangeEn: 'The full surah', dur: 1706 },
  { id: 'ankabut', file: '029.mp3', surahs: [29], ar: 'العنكبوت', en: 'Al-\'Ankabut',
    rangeAr: 'من الآية ٢ إلى ٢٥', rangeEn: 'Verses 2-25', dur: 1466 },
  { id: 'ahzab', file: '033.mp3', surahs: [33], ar: 'الأحزاب', en: 'Al-Ahzab',
    rangeAr: 'من الآية ٢١ إلى ٣٥', rangeEn: 'Verses 21-35', dur: 1304 },
  { id: 'zumar-rahman', file: '039-055.mp3', surahs: [39, 55], ar: 'الزمر والرحمن', en: 'Az-Zumar & Ar-Rahman',
    rangeAr: 'الزمر والرحمن', rangeEn: 'Az-Zumar and Ar-Rahman', dur: 1752 },
  { id: 'fussilat', file: '041.mp3', surahs: [41], ar: 'فصلت', en: 'Fussilat',
    rangeAr: 'السورة كاملة', rangeEn: 'The full surah', dur: 1823 }
];
