// Complete 13-language UI & Notification translations (no Manglish / no cross-language leaks)
(function () {
  const ui25 = {"ar":{"resumeReading":"متابعة التلاوة","tools":"الأدوات","tasbih":"المسبحة","qibla":"اتجاه القبلة","sajdahVerses":"سجدات التلاوة","meccaBearing":"الاتجاه نحو الكعبة المشرفة","uiScaleDesc":"تغيير حجم واجهة التطبيق","deleteCategory":"حذف القسم","editCategory":"تعديل اسم القسم","editItem":"تعديل الاسم والكلمات المفتاحية","uploadLogo":"رفع شعار","keywordsLabel":"كلمات البحث المفتاحية","keywordsPlaceholder":"أدخل كلمات البحث مفصولة بفاصلة أو سطر جديد","keywordsHint":"افصل بين الكلمات بفاصلة أو سطر جديد. العنوان يُفهرس تلقائياً.","renameModalTitle":"تعديل الاسم والبيانات","saveChanges":"حفظ التغييرات","contentFontSizeDesc":"ضبط حجم خط القراءة","arabicFontSizeDesc":"ضبط حجم الخط العربي","showTranslation":"الترجمة","showTranslationDesc":"إظهار الترجمة أسفل الآيات","readingButton":"العلامة","readingButtonDesc":"علامة موضع القراءة","restoredSuccess":"تمت استعادة العناصر الافتراضية بنجاح!","actions":"خيارات","saveSuccess":"تم الحفظ في ذاكرة التطبيق بنجاح!"}};
  if (typeof I18N_EXTRA !== 'undefined') {
    Object.keys(ui25).forEach(l => {
      if (I18N_EXTRA[l]) Object.assign(I18N_EXTRA[l], ui25[l]);
    });
  }

  // Structured Islamic notification packs for all 13 languages
  const P = {
    ar: {
      prayer: { Fajr:'الفجر', Subh:'الصبح', Dhuhr:'الظهر', Luhr:'الظهر', Asr:'العصر', Maghrib:'المغرب', Magrib:'المغرب', Isha:'العشاء', "Jumu'ah":'الجمعة', Jumua:'الجمعة', Eid:'العيد' },
      adhkarAfter: p => `أذكار بعد صلاة ${p}`, duaAfter: p => `الدعاء بعد صلاة ${p}`,
      pAdhkar: p => `أذكار ${p}`, pDua: p => `دعاء ${p}`,
      ramadanDay: d => `رمضان اليوم ${d}`, ramadanJuz: d => `رمضان اليوم ${d} : الجزء ${d}`,
      ramadanDuaDay: d => `أدعية رمضان ٣٠ يوماً (اليوم ${d})`,
      postPrayerRamadan: (p, a) => `ذكر رمضان بعد ${p} (العشر ${a})`,
      untilX: x => `حتى ${x}`, activeDuring: m => `طوال شهر ${m}`, activeAllDay: 'نشط طوال اليوم',
      ashr1: 'العشر الأوائل (الرحمة)', ashr2: 'العشر الأواسط (المغفرة)', ashr3: 'العشر الأواخر (العتق من النار)',
      ashrDetail1: p => `بعد ${p} (١–١٠ رمضان): اقرأ ذكر رمضان ٣ مرات مع دعاء الرحمة.`,
      ashrDetail2: p => `بعد ${p} (١١–٢٠ رمضان): اقرأ ذكر رمضان ٣ مرات مع دعاء المغفرة.`,
      ashrDetail3: p => `بعد ${p} (٢١–٣٠ رمضان): اقرأ ذكر رمضان ٣ مرات ثم "اللهم أعتقني..." و"اللهم إنك عفو...".`,
      ramNiyyahBadge: 'نية صوم رمضان', ramNiyyahTitle: 'نية صوم رمضان (قبل الفجر)',
      ramNiyyahDetail: 'نويت صوم غد عن أداء فرض رمضان هذه السنة لله تعالى.',
      ramJuzWin: 'تلاوة الجزء اليومي في رمضان (حتى المغرب)', ramDuaBadge: 'أدعية رمضان',
      ramBadge: 'رمضان', ramGenTitle: 'الأدعية العامة في رمضان',
      aand: s => `ذكرى ${s}`, moulid: (s, d) => `مولد ${s}${d ? ` (${d})` : ''}`,
      saints: {
        Fathima: 'السيدة فاطمة الزهراء رضي الله عنها', Khadeeja: 'السيدة خديجة الكبرى رضي الله عنها',
        Badar: 'أهل بدر رضي الله عنهم', Mamburam: 'القطب الممبورامي', Hasan: 'الإمام الحسن رضي الله عنه',
        Husain: 'الإمام الحسين رضي الله عنه', Muhyidheen: 'الشيخ عبد القادر الجيلاني',
        Rifaee: 'الشيخ أحمد الرفاعي', Ajmeer: 'الخواجة معين الدين الجشتي', Ali: 'الإمام علي رضي الله عنه'
      },
      extra: {
        'Badr Day': 'يوم بدر الكبرى', 'Asmaul Badr (Ramadan 17)': 'أسماء أهل بدر (١٧ رمضان)',
        'History • Ramadan 20': 'تاريخ • ٢٠ رمضان', 'Fathu Makkah (Conquest of Makkah)': 'فتح مكة المكرمة',
        'Commemorating the Conquest of Makkah on 20th Ramadan 8 AH.': 'ذكرى فتح مكة المكرمة في ٢٠ رمضان سنة ٨ هـ.',
        'Imam Ali (r) Remembrance': 'ذكرى الإمام علي رضي الله عنه',
        'Remembrance and Fatiha for the fourth Caliph Sayyiduna Ali (r).': 'ذكرى وقراءة الفاتحة لسيدنا علي بن أبي طالب رضي الله عنه.',
        'Khatmul Quran': 'ختم القرآن', 'Khatmul Qur\'an Dua': 'دعاء ختم القرآن', 'Last 10 Nights of Ramadan': 'العشر الأواخر من رمضان',
        'Tarawih': 'التراويح', 'Tarawih Prayer & Duas': 'صلاة التراويح وأدعيتها',
        'Recite the Tarawih Tasbih after every 4 rak\'ahs and the Tarawih Dua upon completion.': 'يُقرأ تسبيح التراويح بعد كل أربع ركعات ودعاء التراويح عند الختم.',
        'Witr Qunut': 'قنوت الوتر', 'Qunut in Witr (Ramadan 16 Onwards)': 'القنوت في الوتر (من ١٦ رمضان)',
        'In the Shafi\'i school, Qunut is Sunnah in the final rak\'ah of Witr from Ramadan 16 until the end of Ramadan.': 'في المذهب الشافعي يُسن القنوت في الركعة الأخيرة من الوتر من ١٦ رمضان إلى آخره.',
        'Pray Isha & Subh in congregation, make Niyyah for I\'tikaf, recite Quran, and repeat this Dua abundantly.': 'حافظ على العشاء والصبح في جماعة، وانوِ الاعتكاف، وأكثر من القرآن وهذا الدعاء.',
        'Zakat al-Fitr': 'زكاة الفطر', 'Pay Zakat al-Fitr Before Eid Prayer': 'إخراج زكاة الفطر قبل صلاة العيد',
        'Ensure Zakat al-Fitr is distributed for every household member before the Eid al-Fitr prayer.': 'أخرج زكاة الفطر عن كل فرد من الأسرة قبل صلاة عيد الفطر.',
        'Hijri New Year': 'رأس السنة الهجرية', 'Hijra New Year Dua (Muharram 1)': 'دعاء أول العام الهجري (١ محرم)',
        'Muharram 1': '١ محرم', 'Muharram 1st Day Dua': 'دعاء اليوم الأول من محرم',
        'Muharram 1 • Ayatul Kursi': '١ محرم • آية الكرسي', 'Ayatul Kursi 360x (Year Protection)': 'آية الكرسي ٣٦٠ مرة (للحفظ طوال العام)',
        'Recite Ayatul Kursi 360 times with Bismillah on 1st Muharram for protection throughout the year.': 'تُقرأ آية الكرسي ٣٦٠ مرة مع البسملة في الأول من محرم للحفظ طوال العام.',
        'Ashura / Imam Husain (r)': 'عاشوراء / الإمام الحسين رضي الله عنه', 'Muharram 10 Ashura Dikr • Imam Husain (r)': 'ذكر عاشوراء ١٠ محرم • الإمام الحسين',
        'Recite Hasbunallahu wa Ni\'mal Wakeel 70x, Ashura Dua, and show generosity to family & orphans.': 'اقرأ حسبنا الله ونعم الوكيل ٧٠ مرة ودعاء عاشوراء، ووسّع على الأهل والأيتام.',
        'Muharram Month Adhkar': 'أذكار شهر محرم', 'Safar Last Wed': 'الأربعاء الأخير من صفر', 'Safar Month Last Wednesday Dua': 'دعاء الأربعاء الأخير من صفر',
        'Recite Surah Yaseen, the 7 Salam verses, and the Last Wednesday of Safar Dua.': 'اقرأ سورة يس وآيات السلام السبع ودعاء الأربعاء الأخير من صفر.',
        'Mawlid': 'المولد النبوي', 'Manqoos Moulid': 'المولد المنقوص', 'Rabi I 12 • Mawlid': '١٢ ربيع الأول • المولد النبوي',
        '12th Night Mawlid, Salawat & Sadaqah': 'مولد ليلة الثاني عشر والصلاة على النبي والصدقة',
        'Observe the pre-dawn Mawlid, increase Salawat upon the Prophet ﷺ, and give charity.': 'أحيِ مولد السحر وأكثر من الصلاة على النبي ﷺ وتصدق.',
        'Muhyidheen Mala': 'قصيدة محيي الدين', 'Rifaaee Mala & Ratheeb': 'قصيدة وراتب الرفاعي',
        'Isra & Miraj': 'الإسراء والمعراج', 'Isra Wal Miraj Duas (Rajab 27)': 'أدعية الإسراء والمعراج (٢٧ رجب)',
        'Bara\'ath Night': 'ليلة النصف من شعبان', 'Baraath Night Duas (Sha\'ban 15)': 'أدعية ليلة النصف من شعبان (١٥ شعبان)',
        'Bara\'ath 3 Yaseen': 'ثلاث ياسين في ليلة البراءة', 'Surah Yaseen (3x with 3 Niyyahs)': 'سورة يس (٣ مرات بثلاث نيات)',
        'Recite Surah Yaseen 3 times (Maghrib–Isha) for: (1) Long blessed life in obedience, (2) Protection from calamities & halal rizq, (3) Good ending (Husnul Khatimah), followed by Bara\'ath Dua.': 'تُقرأ سورة يس ٣ مرات (المغرب–العشاء) بنية طول العمر في الطاعة، ودفع البلاء والرزق الحلال، وحسن الخاتمة.',
        'Eid al-Fitr': 'عيد الفطر', 'Eid al-Fitr Takbeer & Morning Sunnahs': 'تكبيرات عيد الفطر وسنن الصباح',
        'Eid Ghusl, best clothes, perfume, eat odd number of dates before prayer, ensure Zakat al-Fitr, and recite Takbeer.': 'الغسل، أفضل الثياب، الطيب، أكل تمرات وتراً، زكاة الفطر، والتكبير.',
        'Dhul Hijjah 10 Days Adhkar & Takbeer': 'أذكار العشر من ذي الحجة والتكبير', 'Day of Arafah': 'يوم عرفة', 'Arafa Day Adhkar (Dhul Hijjah 9)': 'أذكار يوم عرفة (٩ ذي الحجة)',
        'Arafah Dua': 'دعاء عرفة', 'Hajj Arafa Dua': 'دعاء عرفة للحاج', 'Eid al-Adha Takbeer': 'تكبيرات عيد الأضحى',
        'Eid al-Adha Takbeer (Tashreeq)': 'تكبيرات أيام التشريق', 'Year-End Dua': 'دعاء آخر العام', 'Hijri Year-End Forgiveness Dua': 'دعاء آخر السنة الهجرية',
        'Recite the Hijri Year-End Dua between Asr and Maghrib on the final day of Dhul Hijjah.': 'يُقرأ دعاء آخر العام الهجري بين العصر والمغرب في آخر ذي الحجة.',
        'Suhoor Window': 'وقت السحور', 'Suhoor Time & Confirm Fasting Niyyah': 'وقت السحور وتثبيت نية الصوم',
        'Iftar Dua': 'دعاء الإفطار', 'Dua at Breaking the Fast (Iftar)': 'الدعاء عند الإفطار', 'Adkar Masa (Evening)': 'أذكار المساء',
        'Eve of Jumu\'ah • Swalath Majlis': 'ليلة الجمعة • مجلس الصلاة', 'Eve of Jumu\'ah Swalath (Haddad & 40 Salawat)': 'صلوات ليلة الجمعة (الحداد و٤٠ صلاة)',
        'Surah Al-Kahf (Friday)': 'سورة الكهف (الجمعة)', 'Until Friday Maghrib': 'حتى مغرب الجمعة',
        'Night Surah': 'سورة الليل', 'Surah Al-Mulk (Before Sleep)': 'سورة الملك (قبل النوم)',
        'Before Sleep Sunnahs': 'سنن قبل النوم',
        'Ayatul Kursi, Last 2 of Baqarah, 3 Quls (3x) & Tasbih Fatimah': 'آية الكرسي وآخر آيتين من البقرة والمعوذات (٣) وتسابيح فاطمة',
        'Tahajjud': 'التهجد', 'Tahajjud Prayer & Dua': 'صلاة التهجد والدعاء',
        'Ishraq Prayer': 'صلاة الإشراق', 'Ishraq Sunnah Prayer (2 Rak\'ahs)': 'سنة الإشراق (ركعتان)',
        'Awwabeen Prayer': 'صلاة الأوابين', 'Awwabeen Sunnah Prayer (6 Rak\'ahs)': 'سنة الأوابين (٦ ركعات)',
        'Evening/Night Surah': 'سورة المساء والليل', 'Surah Al-Waqi\'ah': 'سورة الواقعة',
        'Adhan & Iqamah Dua': 'دعاء الأذان والإقامة', 'Dua After Adhan & Before Iqamah': 'الدعاء بعد الأذان وبين الأذان والإقامة',
        'Haddad Ratheeb': 'راتب الحداد', 'Active today': 'نشط اليوم',
        'Morning Adhkar': 'أذكار الصباح', 'Evening Adhkar': 'أذكار المساء',
        'Friday / Jumu\'ah': 'يوم الجمعة',
        'Rajab & Sha\'ban Blessing Dua': 'دعاء البركة في رجب وشعبان',
        'Surah Al-Waqi\'ah (Evening/Night)': 'سورة الواقعة (المساء/الليل)',
        'Today\'s Dalail': 'دلائل الخيرات اليومية',
        'Complete Eve of Jumu\'ah Swalath sequence: Fatiha, Ratib al-Haddad, 100x Salawat, Khuz bi aydeena, and 40 Assalathu Wassalamu Alaika.': 'أذكار ليلة الجمعة: الفاتحة، راتب الحداد، ١٠٠ صلاة، خذ بأيدينا، و٤٠ الصلاة والسلام عليك.',
        'Month-End Thursday Night': 'آخر ليلة جمعة في الشهر', 'Majlisunnoor': 'مجلس النور',
        'Jumu\'ah': 'الجمعة', 'Jumua Adhkar & Sunnahs': 'أذكار وسنن الجمعة', 'Friday Swalath': 'صلوات يوم الجمعة',
        'Friday Dua': 'دعاء يوم الجمعة', 'Dua on Friday': 'الدعاء يوم الجمعة', 'Friday Morning Sunnahs': 'سنن صباح الجمعة',
        'Jumu\'ah Ghusl, Nails, Perfume & Early Masjid': 'غسل الجمعة وتقليم الأظافر والطيب والتبكير',
        'Take Jumu\'ah Ghusl, trim nails, wear clean clothes & perfume, and arrive early at the Masjid.': 'اغتسل للجمعة وقلم أظافرك وتطيب وبكر إلى المسجد.',
        'Sa\'atul Ijabah • 80 Salawat': 'ساعة الإجابة • ٨٠ صلاة', 'Friday Asr–Maghrib: 80x Salawat & Hour of Acceptance': 'عصر الجمعة للمغرب: ٨٠ صلاة وساعة الإجابة',
        'Recite this Salawat 80 times after Friday Asr; Asr to Maghrib is the prime Hour of Acceptance.': 'صلِّ بهذه الصيغة ٨٠ مرة بعد عصر الجمعة؛ ففيها ساعة الإجابة.'
      },
      tarawih:'التراويح', qunut:'قنوت الوتر', zakat:'زكاة الفطر', laylat:'ليلة القدر',
      suhoor:'وقت السحور', iftar:'دعاء الإفطار', eidFitr:'عيد الفطر', eidAdha:'عيد الأضحى',
      arafah:'يوم عرفة', baraath:'ليلة البراءة', miraj:'الإسراء والمعراج', jumuah:'الجمعة',
      dates: {
        'Muharram 1 (New Year)': '١ محرم (رأس السنة الهجرية)', 'Muharram 7 (Mamburam Aand)': '٧ محرم (حولية ممبورام)',
        'Muharram 9 (Tasu\'a Fast)': '٩ محرم (صوم تاسوعاء)', 'Muharram 10 (Ashura / Imam Husain)': '١٠ محرم (عاشوراء / الإمام الحسين)',
        'Safar 28 (Imam Hasan Aand)': '٢٨ صفر (ذكرى الإمام الحسن)', 'Safar Last Wednesday': 'الأربعاء الأخير من صفر',
        'Rabi al-Awwal 12 (Nabidinam)': '١٢ ربيع الأول (المولد النبوي)', 'Rabi al-Thani 11 (Muhyidheen Aand)': '١١ ربيع الآخر (ذكرى الجيلاني)',
        'Jumada al-Awwal 12 (Rifa\'ee Aand)': '١٢ جمادى الأولى (ذكرى الرفاعي)', 'Rajab 6 (Ajmeer Aand)': '٦ رجب (ذكرى أجمير)',
        'Rajab 27 (Isra & Miraj Fast)': '٢٧ رجب (الإسراء والمعراج)', 'Sha\'ban 15 (Bara\'ath Fast)': '١٥ شعبان (النصف من شعبان)',
        'Ramadan 1 (Juz 1–30 Start)': '١ رمضان (بدء تلاوة الأجزاء)', 'Ramadan 3 (Fathima Beevi Aand)': '٣ رمضان (ذكرى السيدة فاطمة)',
        'Ramadan 10 (Khadeeja Beevi Aand)': '١٠ رمضان (ذكرى السيدة خديجة)', 'Ramadan 17 (Badreengal Aand)': '١٧ رمضان (ذكرى أهل بدر)',
        'Shawwal 1 (Eid al-Fitr)': '١ شوال (عيد الفطر)', 'Dhul Hijjah 1 (Dhul Hijjah Fasts)': '١ ذو الحجة (بدء صوم العشر)',
        'Dhul Hijjah 9 (Arafah & Fast)': '٩ ذو الحجة (يوم عرفة)', 'Dhul Hijjah 10 (Eid al-Adha)': '١٠ ذو الحجة (عيد الأضحى)'
      }
    }
  };

  // Generic builder for the other 12 languages so every single one of the 197 strings + templates is cleanly localized
  const L_CONF = {
    ta: {
      prayer: { Fajr:'ஃபஜ்ர்', Subh:'சுப்ஹ்', Dhuhr:'லுஹர்', Luhr:'லுஹர்', Asr:'அஸர்', Maghrib:'மக்ரிப்', Magrib:'மக்ரிப்', Isha:'இஷா', "Jumu'ah":'ஜுமுஆ', Jumua:'ஜுமுஆ', Eid:'பெருநாள்' },
      adhkarAfter: p=>`${p} தொழுகைக்குப் பின் திக்ர்`, duaAfter: p=>`${p} தொழுகைக்குப் பின் துஆ`,
      pAdhkar: p=>`${p} திக்ர்`, pDua: p=>`${p} துஆ`, ramadanDay: d=>`ரமலான் நாள் ${d}`, ramadanJuz: d=>`ரமலான் நாள் ${d} : ஜுஸ்வு ${d}`,
      ramadanDuaDay: d=>`ரமலான் 30 நாள் துஆ (நாள் ${d})`, postPrayerRamadan: (p,a)=>`${p} பின் ரமலான் திக்ர் (பத்து ${a})`,
      untilX: x=>`${x} வரை`, activeDuring: m=>`${m} மாதம் முழுவதும்`, activeAllDay:'நாள் முழுவதும்',
      ashr1:'முதல் பத்து (ரஹ்மத்)', ashr2:'இரண்டாம் பத்து (மக்ஃபிரத்)', ashr3:'மூன்றாம் பத்து (நரக விடுதலை)',
      ramNiyyahBadge:'ரமலான் நோன்பு நிய்யத்', ramNiyyahTitle:'ரமலான் நோன்பு நிய்யத் (சுப்ஹ் முன்)',
      ramNiyyahDetail:'அல்லாஹ்வுக்காக நாளைய ரமலான் ஃபர்ள் நோன்பை நோற்க நிய்யத் செய்கிறேன்.',
      ramJuzWin:'இன்றைய ரமலான் ஜுஸ்வு ஓதுதல் (மக்ரிப் வரை)', ramDuaBadge:'ரமலான் துஆ', ramBadge:'ரமலான்', ramGenTitle:'ரமலான் பொது துஆக்கள்',
      aand:'நினைவு தினம்', moulid:'மௌலித்', newYear:'ஹிஜ்ரி புத்தாண்டு', yearEnd:'ஆண்டு இறுதி துஆ',
      tarawih:'தராவீஹ்', qunut:'வித்ர் குனூத்', zakat:'ஃபித்ர் ஜகாத்', laylat:'லைலத்துல் கத்ர்',
      suhoor:'ஸஹர் நேரம்', iftar:'இஃப்தார் துஆ', eidFitr:'ஈதுல் ஃபித்ர்', eidAdha:'ஈதுல் அள்ஹா',
      arafah:'அரஃபா தினம்', baraath:'பராஅத் இரவு', miraj:'மிஃராஜ் இரவு', jumuah:'ஜுமுஆ',
      salawat80:'வெள்ளி அஸர்–மக்ரிப்: 80 ஸலவாத் & துஆ நேரம்', hudhoor:'ஸலாத்துல் ஹுளூர் (வியாழன் இரவு மஜ்லிஸ்)'
    },
    hi: {
      prayer: { Fajr:'फ़ज्र', Subh:'फ़ज्र', Dhuhr:'ज़ुहर', Luhr:'ज़ुहर', Asr:'अस्र', Maghrib:'मग़रिब', Magrib:'मग़रिब', Isha:'इशा', "Jumu'ah":'जुमुआ', Jumua:'जुमुआ', Eid:'ईद' },
      adhkarAfter: p=>`${p} नमाज़ के बाद अज़कार`, duaAfter: p=>`${p} नमाज़ के बाद दुआ`,
      pAdhkar: p=>`${p} अज़कार`, pDua: p=>`${p} दुआ`, ramadanDay: d=>`रमज़ान दिन ${d}`, ramadanJuz: d=>`रमज़ान दिन ${d} : पारा ${d}`,
      ramadanDuaDay: d=>`रमज़ान 30 दिन दुआ (दिन ${d})`, postPrayerRamadan: (p,a)=>`${p} के बाद रमज़ान ज़िक्र (अशरा ${a})`,
      untilX: x=>`${x} तक`, activeDuring: m=>`पूरे ${m} में सक्रिय`, activeAllDay:'पूरे दिन सक्रिय',
      ashr1:'पहला अशरा (रहमत)', ashr2:'दूसरा अशरा (मग़फ़िरत)', ashr3:'तीसरा अशरा (जहन्नम से आज़ादी)',
      ramNiyyahBadge:'रमज़ान रोज़े की नियत', ramNiyyahTitle:'रमज़ान रोज़े की नियत (फ़ज्र से पहले)',
      ramNiyyahDetail:'मैंने अल्लाह के लिए कल के रमज़ान के फ़र्ज़ रोज़े की नियत की।',
      ramJuzWin:'आज के रमज़ान पारे की तिलावत (मग़रिब तक)', ramDuaBadge:'रमज़ान दुआ', ramBadge:'रमज़ान', ramGenTitle:'रमज़ान की आम दुआएँ',
      aand:'उर्स / याद', moulid:'मौलुद', newYear:'हिजरी नया साल', yearEnd:'साल के आख़िर की दुआ',
      tarawih:'तरावीह', qunut:'वित्र क़ुनूत', zakat:'फ़ित्रा (ज़कातुल फ़ित्र)', laylat:'शबे क़द्र',
      suhoor:'सहरी का वक़्त', iftar:'इफ़्तार की दुआ', eidFitr:'ईदुल फ़ित्र', eidAdha:'ईदुल अज़हा',
      arafah:'अरफ़ा का दिन', baraath:'शबे बरात', miraj:'शबे मेराज', jumuah:'जुमुआ',
      salawat80:'जुमुआ अस्र–मग़रिब: 80 दरूद व क़बूलियत का वक़्त', hudhoor:'सलातुल हुज़ूर (जुमेरात रात मजलिस)'
    },
    kn: {
      prayer: { Fajr:'ಫಜ್ರ್', Subh:'ಸುಬಹ್', Dhuhr:'ಝುಹರ್', Luhr:'ಝುಹರ್', Asr:'ಅಸ್ರ್', Maghrib:'ಮಗ್ರಿಬ್', Magrib:'ಮಗ್ರಿಬ್', Isha:'ಇಶಾ', "Jumu'ah":'ಜುಮುಆ', Jumua:'ಜುಮುಆ', Eid:'ಈದ್' },
      adhkarAfter: p=>`${p} ನಮಾಝ್ ನಂತರ ದಿಕ್ರ್`, duaAfter: p=>`${p} ನಮಾಝ್ ನಂತರ ದುಆ`,
      pAdhkar: p=>`${p} ದಿಕ್ರ್`, pDua: p=>`${p} ದುಆ`, ramadanDay: d=>`ರಮಳಾನ್ ದಿನ ${d}`, ramadanJuz: d=>`ರಮಳಾನ್ ದಿನ ${d} : ಜುಝ್ ${d}`,
      ramadanDuaDay: d=>`ರಮಳಾನ್ 30 ದಿನ ದುಆ (ದಿನ ${d})`, postPrayerRamadan: (p,a)=>`${p} ನಂತರ ರಮಳಾನ್ ದಿಕ್ರ್ (ಅಶ್ರ ${a})`,
      untilX: x=>`${x} ವರೆಗೆ`, activeDuring: m=>`${m} ತಿಂಗಳ ಪೂರ್ತಿ`, activeAllDay:'ದಿನವಿಡೀ ಸಕ್ರಿಯ',
      ashr1:'ಮೊದಲ ಹತ್ತು (ರಹ್ಮತ್)', ashr2:'ಎರಡನೇ ಹತ್ತು (ಮಗ್ಫಿರತ್)', ashr3:'ಮೂರನೇ ಹತ್ತು (ನರಕ ವಿಮೋಚನೆ)',
      ramNiyyahBadge:'ರಮಳಾನ್ ನಿಯ್ಯತ್', ramNiyyahTitle:'ರಮಳಾನ್ ಉಪವಾಸದ ನಿಯ್ಯತ್ (ಸುಬಹ್ ಮುನ್ನ)',
      ramNiyyahDetail:'ನಾಳೆಯ ರಮಳಾನ್ ಫರ್ಝ್ ಉಪವಾಸವನ್ನು ಅಲ್ಲಾಹನಿಗಾಗಿ ಆಚರಿಸಲು ನಿಯ್ಯತ್ ಮಾಡುತ್ತೇನೆ.',
      ramJuzWin:'ಇಂದಿನ ರಮಳಾನ್ ಜುಝ್ ಪಾರಾಯಣ (ಮಗ್ರಿಬ್ ವರೆಗೆ)', ramDuaBadge:'ರಮಳಾನ್ ದುಆ', ramBadge:'ರಮಳಾನ್', ramGenTitle:'ರಮಳಾನ್ ಸಾಮಾನ್ಯ ದುಆಗಳು',
      aand:'ಉರೂಸ್ / ಸ್ಮರಣೆ', moulid:'ಮೌಲಿದ್', newYear:'ಹಿಜರಿ ಹೊಸ ವರ್ಷ', yearEnd:'ವರ್ಷಾಂತ್ಯ ದುಆ',
      tarawih:'ತರಾವೀಹ್', qunut:'ವಿತ್ರ್ ಕುನೂತ್', zakat:'ಫಿತ್ರ್ ಜಕಾತ್', laylat:'ಲೈಲತುಲ್ ಕದ್ರ್',
      suhoor:'ಸಹರಿ ಸಮಯ', iftar:'ಇಫ್ತಾರ್ ದುಆ', eidFitr:'ಈದುಲ್ ಫಿತ್ರ್', eidAdha:'ಈದುಲ್ ಅಝ್ಹಾ',
      arafah:'ಅರಫಾ ದಿನ', baraath:'ಬರಾಅತ್ ರಾತ್ರಿ', miraj:'ಮಿರಾಜ್ ರಾತ್ರಿ', jumuah:'ಜುಮುಆ',
      salawat80:'ಶುಕ್ರವಾರ ಅಸ್ರ್–ಮಗ್ರಿಬ್: 80 ಸಲವಾತ್ ಮತ್ತು ದುಆ ಸಮಯ', hudhoor:'ಸಲಾತುಲ್ ಹುಝೂರ್ (ಗುರುವಾರ ರಾತ್ರಿ ಮಜ್ಲಿಸ್)'
    },
    bn: {
      prayer: { Fajr:'ফজর', Subh:'ফজর', Dhuhr:'যুহর', Luhr:'যুহর', Asr:'আসর', Maghrib:'মাগরিব', Magrib:'মাগরিব', Isha:'ইশা', "Jumu'ah":'জুমুআ', Jumua:'জুমুআ', Eid:'ঈদ' },
      adhkarAfter: p=>`${p} নামাযের পর যিকির`, duaAfter: p=>`${p} নামাযের পর দুআ`,
      pAdhkar: p=>`${p} যিকির`, pDua: p=>`${p} দুআ`, ramadanDay: d=>`রমযান দিন ${d}`, ramadanJuz: d=>`রমযান দিন ${d} : পারা ${d}`,
      ramadanDuaDay: d=>`রমযান ৩০ দিনের দুআ (দিন ${d})`, postPrayerRamadan: (p,a)=>`${p} এর পর রমযান যিকির (আশরা ${a})`,
      untilX: x=>`${x} পর্যন্ত`, activeDuring: m=>`পুরো ${m} মাস জুড়ে`, activeAllDay:'সারাদিন সক্রিয়',
      ashr1:'প্রথম দশক (রহমত)', ashr2:'দ্বিতীয় দশক (মাগফিরাত)', ashr3:'তৃতীয় দশক (নাজাত)',
      ramNiyyahBadge:'রমযান রোযার নিয়ত', ramNiyyahTitle:'রমযান রোযার নিয়ত (ফজরের আগে)',
      ramNiyyahDetail:'আল্লাহর সন্তুষ্টির জন্য আগামীকালের রমযানের ফরয রোযার নিয়ত করছি।',
      ramJuzWin:'আজকের রমযান পারা তেলাওয়াত (মাগরিব পর্যন্ত)', ramDuaBadge:'রমযান দুআ', ramBadge:'রমযান', ramGenTitle:'রমযানের সাধারণ দুআসমূহ',
      aand:'উরস / স্মরণ', moulid:'মৌলুদ', newYear:'হিজরি নববর্ষ', yearEnd:'বর্ষশেষের দুআ',
      tarawih:'তারাবীহ', qunut:'বিতরের কুনূত', zakat:'ফিতরা (সদকাতুল ফিতর)', laylat:'লাইলাতুল কদর',
      suhoor:'সাহরির সময়', iftar:'ইফতারের দুআ', eidFitr:'ঈদুল ফিতর', eidAdha:'ঈদুল আযহা',
      arafah:'আরাফার দিন', baraath:'শবে বরাত', miraj:'শবে মিরাজ', jumuah:'জুমুআ',
      salawat80:'শুক্রবার আসর–মাগরিব: ৮০ দরূদ ও কবুলের সময়', hudhoor:'সালাতুল হুযূর (বৃহস্পতিবার রাতের মজলিস)'
    },
    id: {
      prayer: { Fajr:'Subuh', Subh:'Subuh', Dhuhr:'Dzuhur', Luhr:'Dzuhur', Asr:'Ashar', Maghrib:'Maghrib', Magrib:'Maghrib', Isha:'Isya', "Jumu'ah":'Jumat', Jumua:'Jumat', Eid:'Id' },
      adhkarAfter: p=>`Dzikir Setelah ${p}`, duaAfter: p=>`Doa Setelah ${p}`,
      pAdhkar: p=>`Dzikir ${p}`, pDua: p=>`Doa ${p}`, ramadanDay: d=>`Ramadhan Hari ${d}`, ramadanJuz: d=>`Ramadhan Hari ${d} : Juz ${d}`,
      ramadanDuaDay: d=>`Doa 30 Hari Ramadhan (Hari ${d})`, postPrayerRamadan: (p,a)=>`Dzikir Ramadhan Setelah ${p} (10 Hari ke-${a})`,
      untilX: x=>`Hingga ${x}`, activeDuring: m=>`Sepanjang bulan ${m}`, activeAllDay:'Aktif sepanjang hari',
      ashr1:'10 Hari Pertama (Rahmat)', ashr2:'10 Hari Kedua (Maghfirah)', ashr3:'10 Hari Terakhir (Pembebasan dari Neraka)',
      ramNiyyahBadge:'Niat Puasa Ramadhan', ramNiyyahTitle:'Niat Puasa Ramadhan (Sebelum Subuh)',
      ramNiyyahDetail:'Saya niat berpuasa esok hari untuk menunaikan fardhu bulan Ramadhan tahun ini karena Allah Ta\'ala.',
      ramJuzWin:'Tilawah Juz harian Ramadhan (hingga Maghrib)', ramDuaBadge:'Doa Ramadhan', ramBadge:'Ramadhan', ramGenTitle:'Doa-doa Umum Ramadhan',
      aand:'Haul / Peringatan', moulid:'Maulid', newYear:'Tahun Baru Hijriah', yearEnd:'Doa Akhir Tahun',
      tarawih:'Tarawih', qunut:'Qunut Witir', zakat:'Zakat Fitrah', laylat:'Lailatul Qadar',
      suhoor:'Waktu Sahur', iftar:'Doa Berbuka Puasa', eidFitr:'Idul Fitri', eidAdha:'Idul Adha',
      arafah:'Hari Arafah', baraath:'Malam Nisfu Sya\'ban', miraj:'Isra Mi\'raj', jumuah:'Jumat',
      salawat80:'Jumat Ashar–Maghrib: 80x Shalawat & Waktu Mustajab', hudhoor:'Shalawat Hudhur (Majelis Malam Jumat)'
    },
    ms: {
      prayer: { Fajr:'Subuh', Subh:'Subuh', Dhuhr:'Zohor', Luhr:'Zohor', Asr:'Asar', Maghrib:'Maghrib', Magrib:'Maghrib', Isha:'Isyak', "Jumu'ah":'Jumaat', Jumua:'Jumaat', Eid:'Raya' },
      adhkarAfter: p=>`Zikir Selepas ${p}`, duaAfter: p=>`Doa Selepas ${p}`,
      pAdhkar: p=>`Zikir ${p}`, pDua: p=>`Doa ${p}`, ramadanDay: d=>`Ramadan Hari ${d}`, ramadanJuz: d=>`Ramadan Hari ${d} : Juzuk ${d}`,
      ramadanDuaDay: d=>`Doa 30 Hari Ramadan (Hari ${d})`, postPrayerRamadan: (p,a)=>`Zikir Ramadan Selepas ${p} (10 Malam ke-${a})`,
      untilX: x=>`Hingga ${x}`, activeDuring: m=>`Sepanjang bulan ${m}`, activeAllDay:'Aktif sepanjang hari',
      ashr1:'10 Awal (Rahmat)', ashr2:'10 Pertengahan (Keampunan)', ashr3:'10 Akhir (Pembebasan Api Neraka)',
      ramNiyyahBadge:'Niat Puasa Ramadan', ramNiyyahTitle:'Niat Puasa Ramadan (Sebelum Subuh)',
      ramNiyyahDetail:'Sahaja aku berpuasa esok hari menunaikan fardu Ramadan tahun ini kerana Allah Taala.',
      ramJuzWin:'Tilawah Juzuk harian Ramadan (hingga Maghrib)', ramDuaBadge:'Doa Ramadan', ramBadge:'Ramadan', ramGenTitle:'Doa-doa Umum Ramadan',
      aand:'Haul / Peringatan', moulid:'Maulid', newYear:'Awal Muharam', yearEnd:'Doa Akhir Tahun',
      tarawih:'Terawih', qunut:'Qunut Witir', zakat:'Zakat Fitrah', laylat:'Lailatul Qadar',
      suhoor:'Waktu Sahur', iftar:'Doa Berbuka Puasa', eidFitr:'Hari Raya Aidilfitri', eidAdha:'Hari Raya Aidiladha',
      arafah:'Hari Arafah', baraath:'Malam Nisfu Syaaban', miraj:'Israk Mikraj', jumuah:'Jumaat',
      salawat80:'Jumaat Asar–Maghrib: 80x Selawat & Waktu Mustajab', hudhoor:'Selawat Hudhur (Majlis Malam Jumaat)'
    },
    tr: {
      prayer: { Fajr:'Sabah', Subh:'Sabah', Dhuhr:'Öğle', Luhr:'Öğle', Asr:'İkindi', Maghrib:'Akşam', Magrib:'Akşam', Isha:'Yatsı', "Jumu'ah":'Cuma', Jumua:'Cuma', Eid:'Bayram' },
      adhkarAfter: p=>`${p} Namazı Sonrası Tesbihat`, duaAfter: p=>`${p} Namazı Sonrası Dua`,
      pAdhkar: p=>`${p} Zikirleri`, pDua: p=>`${p} Duası`, ramadanDay: d=>`Ramazan ${d}. Gün`, ramadanJuz: d=>`Ramazan ${d}. Gün : ${d}. Cüz`,
      ramadanDuaDay: d=>`Ramazan 30 Gün Duaları (${d}. Gün)`, postPrayerRamadan: (p,a)=>`${p} Sonrası Ramazan Zikri (${a}. On Gün)`,
      untilX: x=>`${x}'e kadar`, activeDuring: m=>`${m} ayı boyunca`, activeAllDay:'Gün boyu aktif',
      ashr1:'İlk 10 Gün (Rahmet)', ashr2:'Orta 10 Gün (Mağfiret)', ashr3:'Son 10 Gün (Cehennemden Kurtuluş)',
      ramNiyyahBadge:'Ramazan Orucu Niyeti', ramNiyyahTitle:'Ramazan Orucu Niyeti (İmsak Öncesi)',
      ramNiyyahDetail:'Niyet ettim Allah rızası için yarınki Ramazan orucunu tutmaya.',
      ramJuzWin:'Günlük Ramazan cüz tilaveti (Akşama kadar)', ramDuaBadge:'Ramazan Duası', ramBadge:'Ramazan', ramGenTitle:'Ramazan Genel Duaları',
      aand:'Anma / Vuslat', moulid:'Mevlid', newYear:'Hicri Yılbaşı', yearEnd:'Yıl Sonu Duası',
      tarawih:'Teravih', qunut:'Vitir Kunutu', zakat:'Fıtır Sadakası (Fitre)', laylat:'Kadir Gecesi',
      suhoor:'Sahur Vakti', iftar:'İftar Duası', eidFitr:'Ramazan Bayramı', eidAdha:'Kurban Bayramı',
      arafah:'Arefe Günü', baraath:'Berat Kandili', miraj:'Miraç Kandili', jumuah:'Cuma',
      salawat80:'Cuma İkindi–Akşam: 80 Salavat ve İcabet Saati', hudhoor:'Cuma Gecesi Salavat Meclisi'
    },
    fa: {
      prayer: { Fajr:'صبح', Subh:'صبح', Dhuhr:'ظهر', Luhr:'ظهر', Asr:'عصر', Maghrib:'مغرب', Magrib:'مغرب', Isha:'عشا', "Jumu'ah":'جمعه', Jumua:'جمعه', Eid:'عید' },
      adhkarAfter: p=>`اذکار پس از نماز ${p}`, duaAfter: p=>`دعای پس از نماز ${p}`,
      pAdhkar: p=>`اذکار ${p}`, pDua: p=>`دعای ${p}`, ramadanDay: d=>`روز ${d} رمضان`, ramadanJuz: d=>`روز ${d} رمضان : جزء ${d}`,
      ramadanDuaDay: d=>`دعاهای ۳۰ روز رمضان (روز ${d})`, postPrayerRamadan: (p,a)=>`ذکر رمضان پس از ${p} (دهه ${a})`,
      untilX: x=>`تا ${x}`, activeDuring: m=>`در طول ماه ${m}`, activeAllDay:'فعال در تمام روز',
      ashr1:'دهه اول (رحمت)', ashr2:'دهه دوم (مغفرت)', ashr3:'دهه سوم (رهایی از آتش)',
      ramNiyyahBadge:'نیت روزه رمضان', ramNiyyahTitle:'نیت روزه رمضان (پیش از اذان صبح)',
      ramNiyyahDetail:'نیت کردم فردا روزه واجب ماه رمضان امسال را برای خدا به جا آورم.',
      ramJuzWin:'تلاوت جزء روزانه رمضان (تا مغرب)', ramDuaBadge:'دعای رمضان', ramBadge:'رمضان', ramGenTitle:'دعاهای عمومی رمضان',
      aand:'یادبود', moulid:'مولودیه', newYear:'سال نو هجری', yearEnd:'دعای پایان سال',
      tarawih:'تراویح', qunut:'قنوت وتر', zakat:'زکات فطره', laylat:'شب قدر',
      suhoor:'وقت سحر', iftar:'دعای افطار', eidFitr:'عید فطر', eidAdha:'عید قربان',
      arafah:'روز عرفه', baraath:'شب برات', miraj:'شب معراج', jumuah:'جمعه',
      salawat80:'عصر جمعه تا مغرب: ۸۰ صلوات و ساعت اجابت', hudhoor:'صلوات حضور (مجلس شب جمعه)'
    },
    fr: {
      prayer: { Fajr:'Fajr', Subh:'Fajr', Dhuhr:'Dhouhr', Luhr:'Dhouhr', Asr:'Asr', Maghrib:'Maghrib', Magrib:'Maghrib', Isha:'Icha', "Jumu'ah":'Joumou\'a', Jumua:'Joumou\'a', Eid:'Aïd' },
      adhkarAfter: p=>`Adhkar après ${p}`, duaAfter: p=>`Doua après ${p}`,
      pAdhkar: p=>`Adhkar de ${p}`, pDua: p=>`Doua de ${p}`, ramadanDay: d=>`Jour ${d} de Ramadan`, ramadanJuz: d=>`Jour ${d} de Ramadan : Juz ${d}`,
      ramadanDuaDay: d=>`Douas des 30 jours de Ramadan (Jour ${d})`, postPrayerRamadan: (p,a)=>`Dhikr de Ramadan après ${p} (Décade ${a})`,
      untilX: x=>`Jusqu'à ${x}`, activeDuring: m=>`Pendant le mois de ${m}`, activeAllDay:'Actif toute la journée',
      ashr1:'1re Décade (Miséricorde)', ashr2:'2e Décade (Pardon)', ashr3:'3e Décade (Affranchissement du Feu)',
      ramNiyyahBadge:'Intention du jeûne', ramNiyyahTitle:'Intention du jeûne de Ramadan (Avant Fajr)',
      ramNiyyahDetail:'J\'ai l\'intention de jeûner demain le jeûne obligatoire de Ramadan cette année pour Allah.',
      ramJuzWin:'Récitation du Juz du jour (jusqu\'au Maghrib)', ramDuaBadge:'Doua de Ramadan', ramBadge:'Ramadan', ramGenTitle:'Douas générales de Ramadan',
      aand:'Commémoration', moulid:'Mawlid', newYear:'Nouvel An Hégirien', yearEnd:'Doua de fin d\'année',
      tarawih:'Tarawih', qunut:'Qunut du Witr', zakat:'Zakat al-Fitr', laylat:'Laylatul Qadr',
      suhoor:'Heure du Sahour', iftar:'Doua de rupture du jeûne', eidFitr:'Aïd al-Fitr', eidAdha:'Aïd al-Adha',
      arafah:'Jour d\'Arafah', baraath:'Nuit de la Mi-Chaabane', miraj:'Al-Isra wal-Mi\'raj', jumuah:'Joumou\'a',
      salawat80:'Vendredi Asr–Maghrib : 80 Salawat & Heure d\'exaucement', hudhoor:'Majlis de Salawat du jeudi soir'
    },
    es: {
      prayer: { Fajr:'Fajr', Subh:'Fajr', Dhuhr:'Dhuhr', Luhr:'Dhuhr', Asr:'Asr', Maghrib:'Maghrib', Magrib:'Maghrib', Isha:'Isha', "Jumu'ah":'Yumu\'ah', Jumua:'Yumu\'ah', Eid:'Eid' },
      adhkarAfter: p=>`Adhkar después de ${p}`, duaAfter: p=>`Súplica después de ${p}`,
      pAdhkar: p=>`Adhkar de ${p}`, pDua: p=>`Súplica de ${p}`, ramadanDay: d=>`Día ${d} de Ramadán`, ramadanJuz: d=>`Día ${d} de Ramadán : Yuz ${d}`,
      ramadanDuaDay: d=>`Súplicas de 30 días de Ramadán (Día ${d})`, postPrayerRamadan: (p,a)=>`Dhikr de Ramadán tras ${p} (Década ${a})`,
      untilX: x=>`Hasta ${x}`, activeDuring: m=>`Durante el mes de ${m}`, activeAllDay:'Activo todo el día',
      ashr1:'1.ª Década (Misericordia)', ashr2:'2.ª Década (Perdón)', ashr3:'3.ª Década (Protección del Fuego)',
      ramNiyyahBadge:'Intención de Ramadán', ramNiyyahTitle:'Intención del ayuno de Ramadán (Antes de Fajr)',
      ramNiyyahDetail:'Tengo la intención de ayunar mañana el ayuno obligatorio de Ramadán este año por Allah.',
      ramJuzWin:'Recitación diaria del Yuz de Ramadán (hasta Maghrib)', ramDuaBadge:'Súplica de Ramadán', ramBadge:'Ramadán', ramGenTitle:'Súplicas generales de Ramadán',
      aand:'Conmemoración', moulid:'Mawlid', newYear:'Año Nuevo Hégira', yearEnd:'Súplica de fin de año',
      tarawih:'Tarawih', qunut:'Qunut del Witr', zakat:'Zakat al-Fitr', laylat:'Laylatul Qadr',
      suhoor:'Hora del Suhoor', iftar:'Súplica al romper el ayuno', eidFitr:'Eid al-Fitr', eidAdha:'Eid al-Adha',
      arafah:'Día de Arafah', baraath:'Noche de Bara\'ah', miraj:'Isra y Mi\'raj', jumuah:'Yumu\'ah',
      salawat80:'Viernes Asr–Maghrib: 80 Salawat y Hora de aceptación', hudhoor:'Asamblea de Salawat del jueves por la noche'
    },
    zh: {
      prayer: { Fajr:'晨礼', Subh:'晨礼', Dhuhr:'晌礼', Luhr:'晌礼', Asr:'晡礼', Maghrib:'昏礼', Magrib:'昏礼', Isha:'宵礼', "Jumu'ah":'主麻', Jumua:'主麻', Eid:'会礼' },
      adhkarAfter: p=>`${p}后赞词`, duaAfter: p=>`${p}后祈祷`,
      pAdhkar: p=>`${p}赞词`, pDua: p=>`${p}祈祷`, ramadanDay: d=>`莱麦丹月第 ${d} 天`, ramadanJuz: d=>`莱麦丹月第 ${d} 天：第 ${d} 卷`,
      ramadanDuaDay: d=>`莱麦丹月30天祈祷（第 ${d} 天）`, postPrayerRamadan: (p,a)=>`${p}后莱麦丹赞词（第 ${a} 旬）`,
      untilX: x=>`直到 ${x}`, activeDuring: m=>`整个${m}`, activeAllDay:'全天有效',
      ashr1:'前十天（慈悯）', ashr2:'中十天（饶恕）', ashr3:'后十天（免火狱）',
      ramNiyyahBadge:'莱麦丹斋戒举意', ramNiyyahTitle:'莱麦丹斋戒举意（晨礼前）',
      ramNiyyahDetail:'我举意为真主守明日今年莱麦丹月的主命斋。',
      ramJuzWin:'今日莱麦丹月古兰经诵读（至昏礼）', ramDuaBadge:'莱麦丹祈祷', ramBadge:'莱麦丹月', ramGenTitle:'莱麦丹月常用祈祷',
      aand:'纪念日', moulid:'圣纪颂', newYear:'伊历新年', yearEnd:'年末祈祷',
      tarawih:'泰拉威拜', qunut:'奇数拜古努特', zakat:'开斋捐', laylat:'盖德尔夜',
      suhoor:'封斋饭时间', iftar:'开斋祈祷', eidFitr:'开斋节', eidAdha:'古尔邦节',
      arafah:'阿拉法特日', baraath:'白拉特夜', miraj:'登霄夜', jumuah:'主麻日',
      salawat80:'周五晡礼至昏礼：80遍圣颂与应答时刻', hudhoor:'周四夜清真寺圣颂聚会'
    },
    la: {
      prayer: { Fajr:'Fajr', Subh:'Fajr', Dhuhr:'Dhuhr', Luhr:'Dhuhr', Asr:'Asr', Maghrib:'Maghrib', Magrib:'Maghrib', Isha:'Isha', "Jumu'ah":'Jumu\'ah', Jumua:'Jumu\'ah', Eid:'Eid' },
      adhkarAfter: p=>`Adhkar post ${p}`, duaAfter: p=>`Preces post ${p}`,
      pAdhkar: p=>`Adhkar ${p}`, pDua: p=>`Preces ${p}`, ramadanDay: d=>`Ramadan Dies ${d}`, ramadanJuz: d=>`Ramadan Dies ${d} : Iuz ${d}`,
      ramadanDuaDay: d=>`Preces XXX Dierum Ramadan (Dies ${d})`, postPrayerRamadan: (p,a)=>`Dhikr Ramadan post ${p} (Decas ${a})`,
      untilX: x=>`Usque ad ${x}`, activeDuring: m=>`Per mensem ${m}`, activeAllDay:'Hodie per totum diem',
      ashr1:'Prima Decas (Misericordia)', ashr2:'Secunda Decas (Venia)', ashr3:'Tertia Decas (Liberatio ab Igne)',
      ramNiyyahBadge:'Intentio Ramadan', ramNiyyahTitle:'Intentio Ieiunii Ramadan (Ante Fajr)',
      ramNiyyahDetail:'Intendo cras ieiunare ieiunium obligatorium Ramadan huius anni propter Deum.',
      ramJuzWin:'Recitatio Iuz hodierna (usque ad Maghrib)', ramDuaBadge:'Preces Ramadan', ramBadge:'Ramadan', ramGenTitle:'Preces Communes Ramadan',
      aand:'Commemoratio', moulid:'Mawlid', newYear:'Annus Novus Hijri', yearEnd:'Preces Finis Anni',
      tarawih:'Tarawih', qunut:'Qunut in Witr', zakat:'Zakat al-Fitr', laylat:'Nox Potestatis',
      suhoor:'Tempus Suhoor', iftar:'Preces Iftar', eidFitr:'Eid al-Fitr', eidAdha:'Eid al-Adha',
      arafah:'Dies Arafah', baraath:'Nox Bara\'ah', miraj:'Isra et Miraj', jumuah:'Dies Veneris',
      salawat80:'Veneris Asr–Maghrib: 80 Salawat et Hora Exauditionis', hudhoor:'Conventus Salawat Noctis Veneris'
    }
  };

  const origLoc = (typeof localizeOccasionText === 'function') ? localizeOccasionText : (s => s);

  const EXTRA_13 = {
    'Badr Day': { ar:'يوم بدر', ta:'பத்ர் தினம்', hi:'यौमे बद्र', kn:'ಬದ್ರ್ ದಿನ', bn:'বদর দিবস', id:'Hari Badar', ms:'Hari Badar', tr:'Bedir Günü', fa:'روز بدر', fr:'Jour de Badr', es:'Día de Badr', zh:'白德尔日', la:'Dies Badr' },
    'Fathu Makkah (Conquest of Makkah)': { ar:'فتح مكة المكرمة', ta:'மக்கா வெற்றி (ஃபத்ஹு மக்கா)', hi:'फ़तह मक्का', kn:'ಮಕ್ಕಾ ವಿಜಯ', bn:'মক্কা বিজয়', id:'Fathu Makkah', ms:'Fathu Makkah', tr:'Mekke\'nin Fethi', fa:'فتح مکه', fr:'Conquête de La Mecque', es:'Conquista de La Meca', zh:'光复麦加', la:'Victoria Meccae' },
    'Imam Ali (r) Remembrance': { ar:'ذكرى الإمام علي رضي الله عنه', ta:'இமாம் அலி (ரலி) நினைவு', hi:'इमाम अली (रज़ि.) की याद', kn:'ಇಮಾಮ್ ಅಲಿ (ರ) ಸ್ಮರಣೆ', bn:'ইমাম আলী (রা.) স্মরণ', id:'Mengenang Imam Ali (r.a.)', ms:'Mengenang Imam Ali (r.a.)', tr:'Hz. Ali (r.a.) Anması', fa:'یادبود امام علی (ع)', fr:'Souvenir de l\'Imam Ali (r)', es:'Recuerdo del Imam Ali (r)', zh:'纪念阿里（愿主喜悦）', la:'Memoria Imam Ali' },
    'Khatmul Quran': { ar:'ختم القرآن', ta:'கத்முல் குர்ஆன்', hi:'ख़त्मुल क़ुरआन', kn:'ಖತ್ಮುಲ್ ಕುರಾನ್', bn:'খতমে কুরআন', id:'Khatmul Qur\'an', ms:'Khatam Al-Quran', tr:'Hatm-i Kur\'an', fa:'ختم قرآن', fr:'Khatmul Coran', es:'Jatmul Corán', zh:'诵完古兰经', la:'Khatmul Quran' },
    'Khatmul Qur\'an Dua': { ar:'دعاء ختم القرآن', ta:'கத்முல் குர்ஆன் துஆ', hi:'ख़त्मुल क़ुरआन दुआ', kn:'ಖತ್ಮುಲ್ ಕುರಾನ್ ದುಆ', bn:'খতমে কুরআনের দুআ', id:'Doa Khatmil Qur\'an', ms:'Doa Khatam Al-Quran', tr:'Hatim Duası', fa:'دعای ختم قرآن', fr:'Doua de clôture du Coran', es:'Súplica de cierre del Corán', zh:'诵经圆满祈祷', la:'Preces Khatmil Quran' },
    'Night of Acceptance': { ar:'ليلة الإجابة', ta:'துஆ ஏற்கப்படும் இரவு (லைலத்துல் இஜாபா)', hi:'क़बूलियत की रात', kn:'ದುಆ ಸ್ವೀಕಾರದ ರಾತ್ರಿ', bn:'কবুলিয়াতের রাত', id:'Malam Mustajab', ms:'Malam Mustajab', tr:'İcabet Gecesi', fa:'شب اجابت', fr:'Nuit d\'Exaucement', es:'Noche de Aceptación', zh:'应答之夜', la:'Nox Exauditionis' },
    'One of the 5 sacred nights when Duas are accepted. Increase Dua and Istighfar until Subh.': { ar:'إحدى الليالي الخمس التي لا يُرد فيها الدعاء؛ أكثر من الدعاء والاستغفار حتى الصبح.', ta:'துஆக்கள் நிராகரிக்கப்படாத 5 புனித இரவுகளில் ஒன்று; சுப்ஹ் வரை துஆவும் இஸ்திஃபாரும் அதிகரியுங்கள்.', hi:'उन 5 मुबारक रातों में से एक जब दुआ रद्द नहीं होती; फ़ज्र तक दुआ और इस्तिग़फ़ार बढ़ाएँ।', kn:'ದುಆಗಳು ಸ್ವೀಕರಿಸಲ್ಪಡುವ 5 ಪವಿತ್ರ ರಾತ್ರಿಗಳಲ್ಲಿ ಒಂದು; ಸುಬಹ್ ವರೆಗೆ ದುಆ ಮತ್ತು ಇಸ್ತಿಗ್ಫಾರ್ ಹೆಚ್ಚಿಸಿ.', bn:'যে ৫টি পবিত্র রাতে দুআ কবুল হয় তার একটি; ফজর পর্যন্ত দুআ ও ইস্তিগফার বাড়িয়ে দিন।', id:'Salah satu dari 5 malam mustajab; perbanyak doa dan istighfar hingga Subuh.', ms:'Salah satu daripada 5 malam mustajab; perbanyakkan doa dan istighfar hingga Subuh.', tr:'Duaların kabul edildiği 5 mübarek geceden biri; sabaha kadar dua ve istiğfarı artırın.', fa:'یکی از ۵ شب پربرکت اجابت دعا؛ تا صبح دعا و استغفار را بیشتر کنید.', fr:'L\'une des 5 nuits sacrées d\'exaucement ; multipliez les douas et l\'istighfar jusqu\'à l\'aube.', es:'Una de las 5 noches sagradas de aceptación; aumenta las súplicas e istighfar hasta el alba.', zh:'五个祈祷必应之吉夜之一；请多作祈祷与求恕直至晨礼。', la:'Una ex V noctibus sacris exauditionis; multiplica preces usque ad auroram.' },
    'Wird al-Latif': { ar:'الورد اللطيف', ta:'விர்துல் லத்தீஃப்', hi:'विर्दुल लतीफ़', kn:'ವಿರ್ದುಲ್ ಲತೀಫ್', bn:'উইরদুল লতীফ', id:'Wirid Al-Latif', ms:'Wirid Al-Latif', tr:'Virdü\'l-Latif', fa:'ورد اللطیف', fr:'Wird al-Latif', es:'Wird al-Latif', zh:'温和赞词', la:'Wird al-Latif' },
    'Wird al-Latif (Morning)': { ar:'الورد اللطيف (الصباح)', ta:'விர்துல் லத்தீஃப் (காலை)', hi:'विर्दुल लतीफ़ (सुबह)', kn:'ವಿರ್ದುಲ್ ಲತೀಫ್ (ಬೆಳಿಗ್ಗೆ)', bn:'উইরদুল লতীফ (সকাল)', id:'Wirid Al-Latif (Pagi)', ms:'Wirid Al-Latif (Pagi)', tr:'Virdü\'l-Latif (Sabah)', fa:'ورد اللطیف (صبح)', fr:'Wird al-Latif (Matin)', es:'Wird al-Latif (Mañana)', zh:'温和赞词（清晨）', la:'Wird al-Latif (Mane)' },
    'Adkar Masa (Evening)': { ar:'أذكار المساء', ta:'மாலை திக்ருகள்', hi:'शाम के अज़कार', kn:'ಸಂಜೆಯ ಅಝ್ಕಾರ್', bn:'সন্ধ্যার আযকার', id:'Dzikir Petang', ms:'Zikir Petang', tr:'Akşam Zikirleri', fa:'اذکار شامگاه', fr:'Adhkar du Soir', es:'Adhkar de la Tarde', zh:'傍晚赞词', la:'Adhkar Vesperi' },
    'Witr': { ar:'الوتر', ta:'வித்ர்', hi:'वित्र', kn:'ವಿತ್ರ್', bn:'বিতর', id:'Witir', ms:'Witir', tr:'Vitir', fa:'وتر', fr:'Witr', es:'Witr', zh:'奇数拜', la:'Witr' },
    'Witr Prayer & Duas': { ar:'صلاة الوتر وأدعيتها', ta:'வித்ர் தொழுகை & துஆக்கள்', hi:'वित्र की नमाज़ और दुआएँ', kn:'ವಿತ್ರ್ ನಮಾಝ್ ಮತ್ತು ದುಆಗಳು', bn:'বিতর নামায ও দুআ', id:'Shalat Witir & Doa', ms:'Solat Witir & Doa', tr:'Vitir Namazı ve Duaları', fa:'نماز وتر و دعاها', fr:'Prière du Witr & Douas', es:'Oración Witr y Súplicas', zh:'奇数拜与祈祷词', la:'Oratio Witr et Preces' },
    'Ayatul Kursi 360x (Year Protection)': { ar:'آية الكرسي ٣٦٠ مرة (للحفظ طوال العام)', ta:'ஆயத்துல் குர்ஸி 360 முறை (ஆண்டு பாதுகாப்பு)', hi:'आयतुल कुर्सी 360 बार (साल भर हिफ़ाज़त)', kn:'ಆಯತುಲ್ ಕುರ್ಸಿ 360 ಬಾರಿ (ವರ್ಷದ ರಕ್ಷಣೆ)', bn:'আয়াতুল কুরসী ৩৬০ বার (বছরব্যাপী হেফাজত)', id:'Ayat Kursi 360x (Perlindungan Setahun)', ms:'Ayat Kursi 360x (Perlindungan Setahun)', tr:'Ayetel Kürsi 360x (Yıllık Koruma)', fa:'آیةالکرسی ۳۶۰ بار (حفاظت سالانه)', fr:'Ayat al-Kursi 360x (Protection annuelle)', es:'Ayatul Kursi 360x (Protección anual)', zh:'宝座经360遍（全年护佑）', la:'Ayatul Kursi 360x (Protectio Anni)' },
    'Ashura / Imam Husain (r)': { ar:'عاشوراء / الإمام الحسين رضي الله عنه', ta:'ஆஷூரா / இமாம் ஹுசைன் (ரலி)', hi:'आशूरा / इमाम हुसैन (रज़ि.)', kn:'ಆಶೂರಾ / ಇಮಾಮ್ ಹುಸೈನ್ (ರ)', bn:'আশুরা / ইমাম হুসাইন (রা.)', id:'Asyura / Imam Husain (r.a.)', ms:'Asyura / Imam Husain (r.a.)', tr:'Aşure / Hz. Hüseyin (r.a.)', fa:'عاشورا / امام حسین (ع)', fr:'Achoura / Imam Houssayn (r)', es:'Ashura / Imam Husain (r)', zh:'阿舒拉日 / 侯赛因（愿主喜悦）', la:'Ashura / Imam Husain' },
    'Muhyidheen Mala': { ar:'قصيدة محيي الدين', ta:'முஹ்யித்தீன் மாலா', hi:'मुहियुद्दीन माला', kn:'ಮುಹಿಯುದ್ದೀನ್ ಮಾಲಾ', bn:'মুহীউদ্দীন মালা', id:'Syair Muhyiddin Mala', ms:'Syair Muhyiddin Mala', tr:'Muhyiddin Kasidesi', fa:'قصیده محیی‌الدین', fr:'Qasida Mouhyiddine Mala', es:'Qasida Muhyidheen Mala', zh:'穆希丁颂诗', la:'Carmen Muhyidheen' },
    'Rifaaee Mala & Ratheeb': { ar:'قصيدة وراتب الرفاعي', ta:'ரிஃபாயி மாலா & ராத்தீப்', hi:'रिफ़ाई माला व रातिब', kn:'ರಿಫಾಯಿ ಮಾಲಾ ಮತ್ತು ರಾತೀಬ್', bn:'রিফায়ী মালা ও রাতিব', id:'Mala & Ratib Rifa\'i', ms:'Mala & Ratib Rifa\'i', tr:'Rifai Kasidesi ve Ratibi', fa:'قصیده و راتب رفاعی', fr:'Qasida & Ratib Rifa\'i', es:'Qasida y Ratib Rifa\'i', zh:'里法伊颂诗与拉提卜', la:'Carmen et Ratib Rifa\'i' },
    'Surah Yaseen (3x with 3 Niyyahs)': { ar:'سورة يس (٣ مرات بثلاث نيات)', ta:'சூரா யாசீன் (3 நிய்யத்துகளுடன் 3 முறை)', hi:'सूरह यासीन (3 नियतों के साथ 3 बार)', kn:'ಸೂರಹ್ ಯಾಸೀನ್ (3 ನಿಯ್ಯತ್‌ಗಳೊಂದಿಗೆ 3 ಬಾರಿ)', bn:'সূরা ইয়াসীন (৩ নিয়তে ৩ বার)', id:'Surah Yasin (3x dengan 3 Niat)', ms:'Surah Yasin (3x dengan 3 Niat)', tr:'Yasin Suresi (3 Niyetle 3 Kez)', fa:'سوره یاسین (۳ بار با ۳ نیت)', fr:'Sourate Yasin (3x avec 3 intentions)', es:'Sura Yasín (3x con 3 intenciones)', zh:'雅辛章（三意念诵三遍）', la:'Sura Yasin (3x cum 3 intentionibus)' },
    'Remembrance and Fatiha for the fourth Caliph Sayyiduna Ali (r).': { ta:'நான்காம் கலீஃபா சையிதுனா அலி (ரலி) அவர்களின் நினைவும் ஃபாத்திஹாவும்.', hi:'चौथे ख़लीफ़ा सैयिदुना अली (रज़ि.) की याद और फ़ातिहा।', kn:'ನಾಲ್ಕನೇ ಖಲೀಫಾ ಸಯ್ಯಿದುನಾ ಅಲಿ (ರ) ಅವರ ಸ್ಮರಣೆ ಮತ್ತು ಫಾತಿಹಾ.', bn:'চতুর্থ খলীফা সায়্যিদুনা আলী (রা.) এর স্মরণ ও ফাতিহা।', id:'Mengenang dan membaca Fatihah untuk Khalifah Sayyidina Ali (r.a.).', ms:'Mengenang dan membaca Fatihah untuk Khalifah Sayyidina Ali (r.a.).', tr:'Dördüncü Halife Hz. Ali (r.a.) için anma ve Fatiha.', fa:'یادبود و قرائت فاتحه برای خلیفه چهارم حضرت علی (ع).', fr:'Souvenir et Fatiha pour le quatrième calife Sayyiduna Ali (r).', es:'Recuerdo y Fatiha por el cuarto califa Sayyiduna Ali (r).', zh:'纪念第四任哈里发阿里（愿主喜悦）并诵读开端章。', la:'Memoria et Fatiha pro quarto Calipha Sayyiduna Ali.' },
    'Pray Isha & Subh in congregation, make Niyyah for I\'tikaf, recite Quran, and repeat this Dua abundantly.': { ta:'இஷாவையும் சுப்ஹையும் ஜமாஅத்துடன் தொழுது, இஃதிகாஃப் நிய்யத் செய்து, குர்ஆன் ஓதி, இத்துஆவை அதிகம் ஓதுங்கள்.', hi:'इशा और फ़ज्र जमाअत से पढ़ें, एतिकाफ़ की नियत करें, क़ुरआन पढ़ें और इस दुआ की कसरत करें।', kn:'ಇಶಾ ಮತ್ತು ಸುಬಹ್ ಜಮಾಅತ್‌ನೊಂದಿಗೆ ನಿರ್ವಹಿಸಿ, ಇತಿಕಾಫ್ ನಿಯ್ಯತ್ ಮಾಡಿ, ಕುರಾನ್ ಪಾರಾಯಣ ಮಾಡಿ.', bn:'ইশা ও ফজর জামাতে আদায় করুন, ইতিকাফের নিয়ত করুন, কুরআন তেলাওয়াত ও এই দুআ বেশি বেশি পড়ুন।', id:'Shalat Isya & Subuh berjamaah, niat i\'tikaf, baca Al-Qur\'an, dan perbanyak doa ini.', ms:'Solat Isyak & Subuh berjemaah, niat iktikaf, baca Al-Quran dan perbanyakkan doa ini.', tr:'Yatsı ve sabahı cemaatle kılın, itikafa niyet edin, Kur\'an okuyun ve bu duayı çokça tekrarlayın.', fa:'نماز عشا و صبح را به جماعت بخوانید، نیت اعتکاف کنید، قرآن بخوانید و این دعا را بسیار تکرار کنید.', fr:'Priez Icha et Fajr en congrégation, faites l\'intention d\'I\'tikaf, récitez le Coran et multipliez cette doua.', es:'Reza Isha y Fajr en congregación, haz intención de I\'tikaf, recita el Corán y repite esta súplica.', zh:'集体礼宵礼与晨礼，举意坐静，诵读古兰经并多念此祈祷。', la:'Ora Isha et Fajr in congregatione, fac intentionem I\'tikaf, recita Quran.' },
    'Recite Hasbunallahu wa Ni\'mal Wakeel 70x, Ashura Dua, and show generosity to family & orphans.': { ta:'ஹஸ்புனல்லாஹு வ நிஃமல் வகீல் 70 முறை, ஆஷூரா துஆ ஓதி, குடும்பத்திற்கும் அனாதைகளுக்கும் தர்மம் செய்யுங்கள்.', hi:'हस्बुनल्लाहु व निअमल वकील 70 बार, आशूरा की दुआ पढ़ें और परिवार व यतीमों पर ख़र्च करें।', kn:'ಹಸ್ಬುನಲ್ಲಾಹು ವ ನಿಅ್ಮಲ್ ವಕೀಲ್ 70 ಬಾರಿ, ಆಶೂರಾ ದುಆ ಪಠಿಸಿ, ಕುಟುಂಬ ಮತ್ತು ಅನಾಥರಿಗೆ ಉದಾರತೆ ತೋರಿ.', bn:'হাসবুনাল্লাহু ওয়া নি’মাল ওয়াকীল ৭০ বার ও আশুরার দুআ পড়ুন এবং পরিবার ও এতিমদের প্রতি উদার হোন।', id:'Baca Hasbunallahu wa Ni\'mal Wakil 70x, doa Asyura, dan berbuat baik kepada keluarga & anak yatim.', ms:'Baca Hasbunallahu wa Ni\'mal Wakil 70x, doa Asyura dan bermurah hati kepada keluarga & anak yatim.', tr:'Hasbünallahu ve ni\'mel vekil 70 kez ve Aşure duasını okuyun; aileye ve yetimlere ikramda bulunun.', fa:'حسبنا الله و نعم الوکیل ۷۰ بار و دعای عاشورا را بخوانید و به خانواده و ایتام احسان کنید.', fr:'Récitez Hasbunallahu wa Ni\'mal Wakil 70x, la doua d\'Achoura, et soyez généreux envers la famille et les orphelins.', es:'Recita Hasbunallahu wa Ni\'mal Wakil 70x, la súplica de Ashura, y sé generoso con la familia y los huérfanos.', zh:'诵念“真主足矣”70遍及阿舒拉祈祷，善待家人与孤儿。', la:'Recita Hasbunallahu wa Ni\'mal Wakeel 70x, preces Ashura, et esto liberalis.' },
    'Rabi I 12 • Mawlid': { ta:'ரபீஉல் அவ்வல் 12 • மீலாது', hi:'रबीउल अव्वल 12 • मौलुद', kn:'ರಬೀಉಲ್ ಅವ್ವಲ್ 12 • ಮೌಲಿದ್', bn:'রবিউল আউয়াল ১২ • মিলাদুন্নবী', id:'12 Rabiul Awal • Maulid', ms:'12 Rabiulawal • Maulidur Rasul', tr:'Rebiülevvel 12 • Mevlid', fa:'۱۲ ربیع‌الاول • مولود', fr:'12 Rabi al-Awwal • Mawlid', es:'12 Rabi al-Awwal • Mawlid', zh:'伊历3月12日 • 圣纪', la:'XII Rabi I • Mawlid' },
    '12th Night Mawlid, Salawat & Sadaqah': { ta:'12-ஆம் இரவு மௌலித், ஸலவாத் & ஸதகா', hi:'12वीं रात मौलुद, दरूद व सदक़ा', kn:'12ನೇ ರಾತ್ರಿ ಮೌಲಿದ್, ಸಲವಾತ್ ಮತ್ತು ಸದಕಾ', bn:'১২ই রাত মৌলুদ, দরূদ ও সদকা', id:'Maulid Malam ke-12, Shalawat & Sedekah', ms:'Maulid Malam ke-12, Selawat & Sedekah', tr:'12. Gece Mevlid, Salavat ve Sadaka', fa:'مولود شب دوازدهم، صلوات و صدقه', fr:'Mawlid de la 12e nuit, Salawat & Sadaqah', es:'Mawlid de la 12.ª noche, Salawat y Sadaqah', zh:'十二夜圣纪赞颂、圣颂与施舍', la:'Mawlid XII Noctis, Salawat et Eleemosyna' },
    'Observe the pre-dawn Mawlid, increase Salawat upon the Prophet ﷺ, and give charity.': { ta:'ஸஹருக்கு முன் மௌலித் ஓதி, நபி ﷺ மீது ஸலவாத்தை அதிகரித்து தர்மம் செய்யுங்கள்.', hi:'सुबह से पहले मौलुद पढ़ें, नबी ﷺ पर दरूद की कसरत करें और सदक़ा दें।', kn:'ಸುಬಹ್ ಮುನ್ನ ಮೌಲಿದ್ ನಿರ್ವಹಿಸಿ, ಪ್ರವಾದಿ ﷺ ರ ಮೇಲೆ ಸಲವಾತ್ ಹೆಚ್ಚಿಸಿ ಮತ್ತು ದಾನ ಮಾಡಿ.', bn:'সাহরির আগে মৌলুদ পাঠ করুন, নবী ﷺ এর উপর দরূদ বাড়িয়ে দিন এবং দান-সদকা করুন।', id:'Hidupkan Maulid menjelang Subuh, perbanyak shalawat atas Nabi ﷺ, dan bersedekahlah.', ms:'Hidupkan Maulid sebelum Subuh, perbanyakkan selawat ke atas Nabi ﷺ dan bersedekahlah.', tr:'Seher vaktinde Mevlid okuyun, Peygamberimiz ﷺ\'e salavatı artırın ve sadaka verin.', fa:'مولود سحرگاه را برپا دارید، صلوات بر پیامبر ﷺ را بیشتر کنید و صدقه بدهید.', fr:'Célébrez le Mawlid avant l\'aube, multipliez les Salawat sur le Prophète ﷺ et faites l\'aumône.', es:'Celebra el Mawlid antes del alba, aumenta las Salawat sobre el Profeta ﷺ y da caridad.', zh:'黎明前诵读圣纪颂，多念圣颂并施舍行善。', la:'Celebra Mawlid ante auroram, multiplica Salawat super Prophetam ﷺ.' },
    'Before Sleep Sunnahs': { ta:'உறங்கும் முன் சுன்னத்துகள்', hi:'सोने से पहले की सुन्नतें', kn:'ಮಲಗುವ ಮುನ್ನ ಸುನ್ನತ್‌ಗಳು', bn:'ঘুমানোর আগের সুন্নতসমূহ', id:'Sunnah Sebelum Tidur', ms:'Sunnah Sebelum Tidur', tr:'Uyku Öncesi Sünnetler', fa:'سنت‌های پیش از خواب', fr:'Sunnahs avant de dormir', es:'Sunnahs antes de dormir', zh:'睡前圣行', la:'Sunnah ante Somnum' },
    'Ayatul Kursi, Last 2 of Baqarah, 3 Quls (3x) & Tasbih Fatimah': { ta:'ஆயத்துல் குர்ஸி, பகரா இறுதி 2 வசனம், 3 குல் (3×) & தஸ்பீஹ் ஃபாத்திமா', kn:'ಆಯತುಲ್ ಕುರ್ಸಿ, ಬಕರಾ ಕೊನೆಯ 2 ಆಯತ್, 3 ಕುಲ್ (3×) ಮತ್ತು ತಸ್ಬೀಹ್ ಫಾತಿಮಾ', bn:'আয়াতুল কুরসী, বাকারার শেষ ২ আয়াত, ৩ কুল (৩×) ও তাসবীহ ফাতিমা', id:'Ayat Kursi, 2 Ayat Terakhir Al-Baqarah, 3 Qul (3x) & Tasbih Fatimah', ms:'Ayat Kursi, 2 Ayat Terakhir Al-Baqarah, 3 Qul (3x) & Tasbih Fatimah', tr:'Ayetel Kürsi, Bakara Son 2 Ayet, 3 Kul (3x) ve Fatıma Tesbihi', fa:'آیةالکرسی، ۲ آیه آخر بقره، سه قل (۳×) و تسبیح فاطمه', fr:'Ayat al-Kursi, 2 derniers versets d\'Al-Baqarah, 3 Quls (3x) & Tasbih Fatimah', es:'Ayatul Kursi, últimos 2 versos de Baqarah, 3 Quls (3x) y Tasbih Fatimah', la:'Ayatul Kursi, ultimi II versus Baqarah, III Qul et Tasbih Fatimah' },
    'Before sleep: Ayatul Kursi, last 2 verses of Al-Baqarah, 3 Quls (3x), and Tasbih Fatimah (33-33-34).': { ta:'உறங்கும் முன்: ஆயத்துல் குர்ஸி, பகரா இறுதி 2 வசனங்கள், 3 குல் (3 முறை), தஸ்பீஹ் ஃபாத்திமா (33-33-34).', kn:'ಮಲಗುವ ಮುನ್ನ: ಆಯತುಲ್ ಕುರ್ಸಿ, ಬಕರಾ ಕೊನೆಯ 2 ಆಯತ್, 3 ಕುಲ್ (3 ಬಾರಿ), ತಸ್ಬೀಹ್ ಫಾತಿಮಾ (33-33-34).', bn:'ঘুমানোর আগে: আয়াতুল কুরসী, বাকারার শেষ ২ আয়াত, ৩ কুল (৩ বার) ও তাসবীহ ফাতিমা (৩৩-৩৩-৩৪)।', id:'Sebelum tidur: Ayat Kursi, 2 ayat terakhir Al-Baqarah, 3 Qul (3x), dan Tasbih Fatimah (33-33-34).', ms:'Sebelum tidur: Ayat Kursi, 2 ayat terakhir Al-Baqarah, 3 Qul (3x) dan Tasbih Fatimah (33-33-34).', tr:'Uyumadan önce: Ayetel Kürsi, Bakara son 2 ayet, İhlas-Felak-Nas (3x) ve Fatıma Tesbihi (33-33-34).', fa:'پیش از خواب: آیةالکرسی، ۲ آیه آخر بقره، سه قل (۳ بار) و تسبیح فاطمه (۳۳-۳۳-۳۴).', fr:'Avant de dormir : Ayat al-Kursi, 2 derniers versets d\'Al-Baqarah, 3 Quls (3x) et Tasbih Fatimah (33-33-34).', es:'Antes de dormir: Ayatul Kursi, últimos 2 versos de Baqarah, 3 Quls (3x) y Tasbih Fatimah (33-33-34).', la:'Ante somnum: Ayatul Kursi, ultimi II versus Baqarah, III Qul (3x) et Tasbih Fatimah.' },
    'Tahajjud': { kn:'ತಹಜ್ಜುದ್', bn:'তাহাজ্জুদ', id:'Tahajud', ms:'Tahajud', tr:'Teheccüd', fa:'نماز شب (تهجد)', fr:'Tahajjud', es:'Tahayyud', zh:'夜间拜', la:'Tahajjud' },
    'Tahajjud Prayer & Dua': { ta:'தஹஜ்ஜுத் தொழுகை & துஆ', kn:'ತಹಜ್ಜುದ್ ನಮಾಝ್ ಮತ್ತು ದುಆ', bn:'তাহাজ্জুদ নামায ও দুআ', id:'Shalat Tahajud & Doa', ms:'Solat Tahajud & Doa', tr:'Teheccüd Namazı ve Duası', fa:'نماز تهجد و دعا', fr:'Prière de Tahajjud & Doua', es:'Oración Tahayyud y Súplica', la:'Oratio Tahajjud et Preces' },
    'Ishraq Sunnah Prayer (2 Rak\'ahs)': { kn:'ಇಶ್ರಾಖ್ ಸುನ್ನತ್ ನಮಾಝ್ (2 ರಕ್ಅತ್)', bn:'ইশরাক সুন্নত নামায (২ রাকআত)', id:'Shalat Sunnah Isyraq (2 Rakaat)', ms:'Solat Sunat Isyraq (2 Rakaat)', tr:'İşrak Namazı (2 Rekat)', fa:'نماز سنت اشراق (۲ رکعت)', fr:'Prière d\'Ishraq (2 unités)', es:'Oración Ishraq (2 Rakaat)', zh:'日出副功拜（2拜）', la:'Oratio Ishraq (II Rakaat)' },
    'Awwabeen Sunnah Prayer (6 Rak\'ahs)': { kn:'ಅವ್ವಾಬೀನ್ ಸುನ್ನತ್ ನಮಾಝ್ (6 ರಕ್ಅತ್)', bn:'আউয়াবীন সুন্নত নামায (৬ রাকআত)', id:'Shalat Sunnah Awwabin (6 Rakaat)', ms:'Solat Sunat Awwabin (6 Rakaat)', tr:'Evvabin Namazı (6 Rekat)', fa:'نماز سنت اوابین (۶ رکعت)', fr:'Prière d\'Awwabin (6 unités)', es:'Oración Awwabin (6 Rakaat)', zh:'悔过副功拜（6拜）', la:'Oratio Awwabin (VI Rakaat)' },
    'Dua After Adhan & Before Iqamah': { kn:'ಅಧಾನ್ ನಂತರ ಮತ್ತು ಇಖಾಮತ್ ಮುನ್ನ ದುಆ', bn:'আযানের পর ও ইকামতের আগের দুআ', id:'Doa Setelah Adzan & Sebelum Iqamah', ms:'Doa Selepas Azan & Sebelum Iqamah', tr:'Ezan Sonrası ve Kamet Öncesi Dua', fa:'دعای پس از اذان و پیش از اقامه', fr:'Doua après l\'Adhan & avant l\'Iqamah', es:'Súplica tras el Adhan y antes del Iqamah', zh:'宣礼后与成拜词前的祈祷', la:'Preces post Adhan et ante Iqamah' },
    'Recite after Adhan. Supplications between Adhan and Iqamah are not rejected.': { ta:'அதானுக்குப் பின் ஓதவும்; அதானுக்கும் இகாமத்திற்கும் இடைப்பட்ட துஆ நிராகரிக்கப்படுவதில்லை.', kn:'ಅಧಾನ್ ನಂತರ ಪಠಿಸಿ; ಅಧಾನ್ ಮತ್ತು ಇಖಾಮತ್ ನಡುವಿನ ದುಆ ತಿರಸ್ಕರಿಸಲ್ಪಡುವುದಿಲ್ಲ.', bn:'আযানের পর পড়ুন; আযান ও ইকামতের মধ্যবর্তী দুআ ফিরিয়ে দেওয়া হয় না।', id:'Baca setelah adzan; doa antara adzan dan iqamah tidak ditolak.', ms:'Baca selepas azan; doa antara azan dan iqamah tidak ditolak.', tr:'Ezandan sonra okuyun; ezan ile kamet arasındaki dua reddedilmez.', fa:'پس از اذان بخوانید؛ دعا میان اذان و اقامه رد نمی‌شود.', fr:'Récitez après l\'Adhan ; les douas entre l\'Adhan et l\'Iqamah ne sont pas rejetées.', es:'Recita tras el Adhan; las súplicas entre Adhan e Iqamah no son rechazadas.', zh:'宣礼后诵念；宣礼与成拜词之间的祈祷必蒙应答。', la:'Recita post Adhan; preces inter Adhan et Iqamah non reiiciuntur.' },
    'Month-End Thursday Night': { ta:'மாத இறுதி வியாழன் இரவு', hi:'महीने के आख़िर की जुमेरात रात', kn:'ತಿಂಗಳ ಕೊನೆಯ ಗುರುವಾರ ರಾತ್ರಿ', bn:'মাসের শেষ বৃহস্পতিবার রাত', id:'Malam Jumat Akhir Bulan', ms:'Malam Jumaat Akhir Bulan', tr:'Ay Sonu Cuma Gecesi', fa:'آخرین شب جمعه ماه', fr:'Dernier jeudi soir du mois', es:'Última noche de jueves del mes', zh:'月末周四夜晚', la:'Ultima Nox Iovis Mensis' },
    'Majlisunnoor': { ta:'மஜ்லிஸுன்னூர்', hi:'मजलिसुन्नूर', kn:'ಮಜ್ಲಿಸುನ್ನೂರ್', bn:'মজলিসুন্নূর', id:'Majelisun Nur', ms:'Majlisun Nur', tr:'Meclis-i Nur', fa:'مجلس‌النور', fr:'Majlisunnoor', es:'Majlisunnoor', zh:'光明圣会', la:'Majlisunnoor' },
    'Recite the Tarawih Tasbih after every 4 rak\'ahs and the Tarawih Dua upon completion.': { id:'Baca tasbih Tarawih setiap 4 rakaat dan doa Tarawih setelah selesai.', ms:'Baca tasbih Terawih selepas setiap 4 rakaat dan doa Terawih apabila selesai.', fr:'Récitez le Tasbih de Tarawih après chaque 4 unités et la doua de Tarawih à la fin.', es:'Recita el Tasbih de Tarawih cada 4 rakaat y la súplica de Tarawih al finalizar.', zh:'每四拜后诵念泰拉威赞词，礼毕诵念泰拉威祈祷词。', la:'Recita Tasbih Tarawih post singulas IV rakaat et preces in fine.' },
    'In the Shafi\'i school, Qunut is Sunnah in the final rak\'ah of Witr from Ramadan 16 until the end of Ramadan.': { id:'Dalam mazhab Syafi\'i, Qunut sunnah pada rakaat terakhir Witir mulai malam ke-16 hingga akhir Ramadhan.', ms:'Dalam mazhab Syafi\'i, Qunut sunat pada rakaat terakhir Witir mulai 16 Ramadan hingga akhir Ramadan.', fr:'Dans l\'école chaféite, le Qunut est Sunnah à la dernière unité du Witr du 16 Ramadan à la fin.', es:'En la escuela shafi\'í, el Qunut es Sunnah en la última rakaat del Witr desde el 16 de Ramadán.', zh:'依沙斐仪学派，自莱麦丹月十六日起至月末，奇数拜末拜念古努特为圣行。', la:'In schola Shafi\'i, Qunut est Sunnah in ultima rakaat Witr a XVI Ramadan usque ad finem.' },
    'Recite Surah Yaseen, the 7 Salam verses, and the Last Wednesday of Safar Dua.': { id:'Baca Surah Yasin, 7 ayat Salam, dan doa Rabu terakhir bulan Safar.', ms:'Baca Surah Yasin, 7 ayat Salam dan doa Rabu terakhir bulan Safar.', fr:'Récitez la sourate Yasin, les 7 versets Salam et la doua du dernier mercredi de Safar.', es:'Recita la sura Yasín, los 7 versos Salam y la súplica del último miércoles de Safar.', zh:'诵读雅辛章、七节平安经文及色法尔月末周三祈祷词。', la:'Recita Suram Yasin, VII versus Salam et preces ultimae feriae IV Safar.' },
    'Commemorating the Conquest of Makkah on 20th Ramadan 8 AH.': { id:'Memperingati Fathu Makkah pada 20 Ramadhan 8 H.', ms:'Memperingati pembukaan Kota Mekah pada 20 Ramadan 8 H.', fr:'Commémoration de la conquête de La Mecque le 20 Ramadan 8 H.', es:'Conmemoración de la conquista de La Meca el 20 de Ramadán del año 8 H.', zh:'纪念伊历8年莱麦丹月20日光复麦加。', la:'Memoria Victoriae Meccae die XX Ramadan VIII AH.' },
    'Eid Ghusl, best clothes, perfume, eat odd number of dates before prayer, ensure Zakat al-Fitr, and recite Takbeer.': { id:'Mandi sunnah Idul Fitri, pakaian terbaik, wewangian, makan kurma ganjil sebelum shalat, pastikan Zakat Fitrah, dan bertakbir.', ms:'Mandi sunat Aidilfitri, pakaian terbaik, wangian, makan kurma ganjil sebelum solat, tunaikan Zakat Fitrah dan bertakbir.', fr:'Grand lavage de l\'Aïd, beaux vêtements, parfum, dattes en nombre impair avant la prière, Zakat al-Fitr et Takbir.', es:'Baño del Eid, mejores ropas, perfume, dátiles impares antes de la oración, Zakat al-Fitr y Takbir.', zh:'开斋节大净、穿佳衣、涂香料、礼拜前吃单数椰枣、完纳开斋捐并念大赞词。', la:'Lotio Eid, optimae vestes, odor, dactyli impares ante orationem, Zakat al-Fitr et Takbeer.' }
  };

  window.localizeOccasionText = function (str, lang) {
    if (!str || lang === 'en' || lang === 'ml') return str;
    // 1. Check exact map in P[lang] or EXTRA_13
    if (P[lang] && P[lang].extra && P[lang].extra[str]) return P[lang].extra[str];
    if (P[lang] && P[lang].dates && P[lang].dates[str]) return P[lang].dates[str];
    if (EXTRA_13[str] && EXTRA_13[str][lang]) return EXTRA_13[str][lang];

    const c = L_CONF[lang] || P[lang];
    if (!c) return str;
    const trP = (p) => (c.prayer && c.prayer[p]) || p;

    // 2. Check Until / Suhoor / Iftar / Seek Laylatul Qadr / Remembrance BEFORE origLoc
    let m;
    if ((m = str.match(/^Until Subh Adhan \(([^)]+)\)$/))) {
      const adhanStr = (typeof I18N_EXTRA !== 'undefined' && I18N_EXTRA[lang] && I18N_EXTRA[lang].adhanSubh) || trP('Subh');
      return c.untilX(`${adhanStr} (${m[1]})`);
    }
    if ((m = str.match(/^Until (.+)$/))) {
      let inner = m[1];
      if (inner === 'Eid Prayer / Dhuhr') {
        const eidWord = trP('Eid');
        const dhuhrWord = trP('Dhuhr');
        return c.untilX(`${eidWord} / ${dhuhrWord}`);
      }
      const hmEn2 = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhul Qa'dah", 'Dhul Hijjah'];
      if (typeof HIJRI_MONTHS_I18N !== 'undefined' && HIJRI_MONTHS_I18N[lang]) {
        hmEn2.forEach((mn, idx) => { inner = inner.replace(new RegExp('\\b' + mn.replace("'", "\\'") + '\\b', 'g'), HIJRI_MONTHS_I18N[lang][idx + 1] || mn); });
      }
      inner = inner.replace(/\bFriday\b/g, trP("Jumu'ah"));
      Object.keys(c.prayer || {}).forEach(pk => { inner = inner.replace(new RegExp('\\b' + pk + '\\b', 'g'), c.prayer[pk]); });
      return c.untilX(inner);
    }
    if ((m = str.match(/^Maghrib \(([^)]+)\)$/))) return `${trP('Maghrib')} (${m[1]})`;
    if ((m = str.match(/^Last 60 minutes before Subh \(([^)]+)\):/))) {
      const sMap = {
        ar: `آخر ٦٠ دقيقة قبل الصبح (${m[1]}): تناول السحور للبركة وأكثر من الاستغفار وثبّت نية الصوم.`,
        ta: `சுப்ஹ் (${m[1]}) முன் 60 நிமிடங்கள்: ஸஹர் உண்டு, இஸ்திஃபார் செய்து நிய்யத்தை உறுதிப்படுத்தவும்.`,
        hi: `फ़ज्र (${m[1]}) से 60 मिनट पहले: सहरी खाएँ, इस्तिग़फ़ार करें और रोज़े की नियत पक्की करें।`,
        kn: `ಸುಬಹ್ (${m[1]}) ಮುನ್ನ 60 ನಿಮಿಷಗಳು: ಸಹರಿ ಸೇವಿಸಿ, ಇಸ್ತಿಗ್ಫಾರ್ ಮಾಡಿ ನಿಯ್ಯತ್ ದೃಢಪಡಿಸಿ.`,
        bn: `ফজরের (${m[1]}) আগে ৬০ মিনিট: সাহরি খান, ইস্তিগফার করুন এবং রোযার নিয়ত দৃঢ় করুন।`,
        id: `60 menit sebelum Subuh (${m[1]}): Sahurlah untuk keberkahan, beristighfar, dan mantapkan niat.`,
        ms: `60 minit sebelum Subuh (${m[1]}): Bersahurlah untuk keberkatan, beristighfar dan teguhkan niat.`,
        tr: `İmsaktan (${m[1]}) 60 dk önce: Bereket için sahur yapın, istiğfar edin ve niyetinizi tazeleyin.`,
        fa: `۶۰ دقیقه پیش از صبح (${m[1]}): سحری میل کنید، استغفار نمایید و نیت روزه را استوار کنید.`,
        fr: `60 min avant Fajr (${m[1]}) : Prenez le Sahour, faites l'istighfar et confirmez votre intention.`,
        es: `60 min antes de Fajr (${m[1]}): Toma el Suhoor, haz istighfar y confirma tu intención.`,
        zh: `晨礼 (${m[1]}) 前60分钟：请吃封斋饭以得吉庆，多求恕并坚定斋戒举意。`,
        la: `LX minutis ante Fajr (${m[1]}): Sume Suhoor et confirma intentionem.`
      };
      return sMap[lang] || str;
    }
    if ((m = str.match(/^Recite when breaking fast at Maghrib \(([^)]+)\);/))) {
      const iMap = {
        ar: `يُقرأ عند الإفطار وقت المغرب (${m[1]})؛ فدعاء الصائم عند فطره مستجاب.`,
        ta: `மக்ரிப் (${m[1]}) நேரத்தில் நோன்பு திறக்கும்போது ஓதவும்; இஃப்தார் துஆ ஏற்கப்படும்.`,
        hi: `मग़रिब (${m[1]}) पर रोज़ा खोलते समय पढ़ें; इफ़्तार के वक़्त दुआ क़बूल होती है।`,
        kn: `ಮಗ್ರಿಬ್ (${m[1]}) ವೇಳೆ ಉಪವಾಸ ತೊರೆಯುವಾಗ ಪಠಿಸಿ; ಇಫ್ತಾರ್ ದುಆ ಸ್ವೀಕರಿಸಲ್ಪಡುತ್ತದೆ.`,
        bn: `মাগরিবের (${m[1]}) সময় ইফতারের মুহূর্তে পড়ুন; ইফতারের দুআ কবুল হয়।`,
        id: `Baca saat berbuka puasa di waktu Maghrib (${m[1]}); doa berbuka sangat mustajab.`,
        ms: `Baca ketika berbuka puasa pada waktu Maghrib (${m[1]}); doa berbuka sangat mustajab.`,
        tr: `Akşam ezanında (${m[1]}) oruç açarken okuyun; iftar duası makbuldür.`,
        fa: `هنگام افطار در وقت مغرب (${m[1]}) بخوانید؛ دعای هنگام افطار مستجاب است.`,
        fr: `Récitez lors de la rupture du jeûne au Maghrib (${m[1]}) ; la doua de l'Iftar est exaucée.`,
        es: `Recita al romper el ayuno en Maghrib (${m[1]}); la súplica del Iftar es aceptada.`,
        zh: `昏礼 (${m[1]}) 开斋时诵念；开斋时的祈祷必蒙应答。`,
        la: `Recita tempore Iftar ad Maghrib (${m[1]}); preces Iftar exaudiuntur.`
      };
      return iMap[lang] || str;
    }
    if ((m = str.match(/^Remembrance • Ramadan (\d+)$/))) return `${c.aand} • ${c.ramBadge} ${m[1]}`;
    if ((m = str.match(/^Seek Laylatul Qadr \(Ramadan Night (\d+)\)$/))) return `${c.laylat} (${c.ramBadge} ${m[1]})`;
    if ((m = str.match(/^Pray 2 Rak'ahs of Ishraq 15–20 minutes after sunrise \(([^)]+)\)\.$/))) {
      const mI = { ar:`صلِّ ركعتي الإشراق بعد الشروق بـ١٥–٢٠ دقيقة (${m[1]}).`, ta:`சூரிய உதயத்திற்கு (${m[1]}) 15–20 நிமிடம் கழித்து 2 ரக்அத் இஷ்ராக் தொழவும்.`, hi:`सूरज निकलने (${m[1]}) के 15–20 मिनट बाद 2 रकअत इशराक़ पढ़ें।`, kn:`ಸೂರ್ಯೋದಯದ (${m[1]}) 15–20 ನಿಮಿಷ ನಂತರ 2 ರಕ್ಅತ್ ಇಶ್ರಾಖ್ ನಿರ್ವಹಿಸಿ.`, bn:`সূর্যোদয়ের (${m[1]}) ১৫–২০ মিনিট পর ২ রাকআত ইশরাক পড়ুন।`, fa:`۱۵ تا ۲۰ دقیقه پس از طلوع آفتاب (${m[1]}) ۲ رکعت نماز اشراق بخوانید.`, zh:`日出 (${m[1]}) 后15–20分钟礼2拜日出拜。`, id:`Shalat Isyraq 2 rakaat 15–20 menit setelah terbit (${m[1]}).`, ms:`Solat Isyraq 2 rakaat 15–20 minit selepas syuruk (${m[1]}).`, tr:`Güneş doğduktan (${m[1]}) 15–20 dk sonra 2 rekat İşrak namazı kılın.`, fr:`Priez 2 unités d'Ishraq 15–20 min après le lever du soleil (${m[1]}).`, es:`Reza 2 rakaat de Ishraq 15–20 min tras el amanecer (${m[1]}).`, la:`Ora II rakaat Ishraq post ortum solis (${m[1]}).` };
      return mI[lang] || str;
    }
    if ((m = str.match(/^Pray 6 Rak'ahs of Awwabeen between Maghrib and Isha \(([^)]+)\)\.$/))) {
      const mA = { ar:`صلِّ ٦ ركعات الأوابين بين المغرب والعشاء (${m[1]}).`, ta:`மக்ரிப் முதல் இஷா (${m[1]}) வரை 6 ரக்அத் அவ்வாபீன் தொழவும்.`, hi:`मग़रिब और इशा (${m[1]}) के बीच 6 रकअत अव्वाबीन पढ़ें।`, kn:`ಮಗ್ರಿಬ್ ಮತ್ತು ಇಶಾ (${m[1]}) ನಡುವೆ 6 ರಕ್ಅತ್ ಅವ್ವಾಬೀನ್ ನಿರ್ವಹಿಸಿ.`, bn:`মাগরিব ও ইশার (${m[1]}) মাঝে ৬ রাকআত আউয়াবীন পড়ুন।`, fa:`میان مغرب و عشا (${m[1]}) ۶ رکعت نماز اوابین بخوانید.`, zh:`昏礼与宵礼 (${m[1]}) 之间礼6拜悔过拜。`, id:`Shalat Awwabin 6 rakaat antara Maghrib dan Isya (${m[1]}).`, ms:`Solat Awwabin 6 rakaat antara Maghrib dan Isyak (${m[1]}).`, tr:`Akşam ile Yatsı (${m[1]}) arasında 6 rekat Evvabin namazı kılın.`, fr:`Priez 6 unités d'Awwabin entre Maghrib et Icha (${m[1]}).`, es:`Reza 6 rakaat de Awwabin entre Maghrib e Isha (${m[1]}).`, la:`Ora VI rakaat Awwabin inter Maghrib et Isha (${m[1]}).` };
      return mA[lang] || str;
    }
    if ((m = str.match(/^Muhyidheen Moulid \(Rabi II 11\)$/))) {
      return { ar:'مولد الشيخ الجيلاني (١١ ربيع الآخر)', ta:'முஹ்யித்தீன் மௌலித் (ரபீஉல் ஆகிர் 11)', hi:'ग़ौस पाक मौलुद (रबीउल आख़िर 11)', kn:'ಮುಹಿಯುದ್ದೀನ್ ಮೌಲಿದ್ (ರಬೀಉಲ್ ಆಖಿರ್ 11)', bn:'মুহীউদ্দীন মৌলুদ (রবিউস সানি ১১)', fa:'مولودیه شیخ جیلانی (۱۱ ربیع‌الثانی)', zh:'穆希丁圣纪颂（伊历4月11日）' }[lang] || str;
    }
    if ((m = str.match(/^Rifaaee Moulid \(Jumada I 12\)$/))) {
      return { ar:'مولد الشيخ الرفاعي (١٢ جمادى الأولى)', ta:'ரிஃபாயி மௌலித் (ஜுமாதல் ஊலா 12)', hi:'रिफ़ाई मौलुद (जुमादल ऊला 12)', kn:'ರಿಫಾಯಿ ಮೌಲಿದ್ (ಜುಮಾದಲ್ ಊಲಾ 12)', bn:'রিফায়ী মৌলুদ (জুমাদাল উলা ১২)', fa:'مولودیه شیخ رفاعی (۱۲ جمادی‌الاول)', zh:'里法伊圣纪颂（伊历5月12日）' }[lang] || str;
    }

    const S_MAP = {
      'Asmaul Badr (Ramadan 17)': { ta:'அஸ்மாஉல் பத்ர் (ரமலான் 17)', hi:'अस्माउल बद्र (रमज़ान 17)', kn:'ಅಸ್ಮಾಉಲ್ ಬದ್ರ್ (ರಮಳಾನ್ 17)', bn:'আসমাউল বদর (রমযান ১৭)', fa:'اسماء بدر (۱۷ رمضان)', zh:'白德尔圣门弟子尊名（莱麦丹17日）' },
      'History • Ramadan 20': { ta:'வரலாறு • ரமலான் 20', hi:'इतिहास • रमज़ान 20', kn:'ಇತಿಹಾಸ • ರಮಳಾನ್ 20', bn:'ইতিহাস • রমযান ২০', fa:'تاریخ • ۲۰ رمضان', zh:'历史 • 莱麦丹20日' },
      'Commemorating the Conquest of Makkah on 20th Ramadan 8 AH.': { ta:'ஹிஜ்ரி 8 ரமலான் 20 அன்று மக்கா வெற்றியை நினைவுகூர்தல்.', hi:'हिजरी 8 रमज़ान 20 को फ़तह मक्का की याद।', kn:'ಹಿಜರಿ 8 ರಮಳಾನ್ 20 ರಂದು ಮಕ್ಕಾ ವಿಜಯದ ಸ್ಮರಣೆ.', bn:'হিজরি ৮ সনের ২০ রমযান মক্কা বিজয়ের স্মরণ।', fa:'یادبود فتح مکه در ۲۰ رمضان سال ۸ هجری.', zh:'纪念伊历8年莱麦丹月20日光复麦加。' },
      'Last 10 Nights of Ramadan': { ta:'ரமலானின் கடைசி 10 இரவுகள்', hi:'रमज़ान की आख़िरी 10 रातें', kn:'ರಮಳಾನ್ ಕೊನೆಯ 10 ರಾತ್ರಿಗಳು', bn:'রমযানের শেষ ১০ রাত', fa:'دهه آخر رمضان', zh:'莱麦丹月最后十夜' },
      'Recite the Tarawih Tasbih after every 4 rak\'ahs and the Tarawih Dua upon completion.': { ta:'ஒவ்வொரு 4 ரக்அத்திற்குப் பிறகும் தராவீஹ் தஸ்பீஹும் முடிவில் துஆவும் ஓதவும்.', hi:'हर 4 रकअत के बाद तरावीह तस्बीह और समाप्ति पर तरावीह दुआ पढ़ें।', kn:'ಪ್ರತಿ 4 ರಕ್ಅತ್ ನಂತರ ತರಾವೀಹ್ ತಸ್ಬೀಹ್ ಮತ್ತು ಕೊನೆಯಲ್ಲಿ ದುಆ ಪಠಿಸಿ.', bn:'প্রতি ৪ রাকআত পর তারাবীহ তাসবীহ এবং শেষে তারাবীহ দুআ পড়ুন।', fa:'پس از هر ۴ رکعت تسبیح تراویح و در پایان دعای تراویح را بخوانید.', zh:'每4拜后诵泰拉威赞词，礼毕诵泰拉威祈祷。' },
      'In the Shafi\'i school, Qunut is Sunnah in the final rak\'ah of Witr from Ramadan 16 until the end of Ramadan.': { ta:'ஷாஃபிஈ மத்ஹபில் ரமலான் 16 முதல் இறுதி வரை வித்ரின் கடைசி ரக்அத்தில் குனூத் சுன்னத்.', hi:'शाफ़िई मज़हब में रमज़ान 16 से आख़िर तक वित्र की आख़िरी रकअत में क़ुनूत सुन्नत है।', kn:'ಶಾಫಿಈ ಮದ್ಹಬ್‌ನಲ್ಲಿ ರಮಳಾನ್ 16 ರಿಂದ ಕೊನೆಯವರೆಗೆ ವಿತ್ರ್ ಕೊನೆಯ ರಕ್ಅತ್‌ನಲ್ಲಿ ಕುನೂತ್ ಸುನ್ನತ್.', bn:'শাফেয়ী মযহাবে ১৬ রমযান থেকে শেষ পর্যন্ত বিতরের শেষ রাকআতে কুনূত সুন্নত।', fa:'در مذهب شافعی از ۱۶ رمضان تا پایان ماه قنوت در رکعت آخر وتر سنت است.', zh:'依沙斐仪学派，莱麦丹16日至月末奇数拜末拜念古努特为圣行。' },
      'Ensure Zakat al-Fitr is distributed for every household member before the Eid al-Fitr prayer.': { ta:'ஈத் தொழுகைக்கு முன் குடும்பத்தின் ஒவ்வொருவருக்கும் ஃபித்ர் ஜகாத் வழங்குவதை உறுதி செய்யுங்கள்.', hi:'ईद की नमाज़ से पहले घर के हर सदस्य की ओर से फ़ित्रा अदा करें।', kn:'ಈದ್ ನಮಾಝ್ ಮುನ್ನ ಕುಟುಂಬದ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಫಿತ್ರ್ ಜಕಾತ್ ನೀಡಿ.', bn:'ঈদের নামাযের আগে পরিবারের প্রতিটি সদস্যের পক্ষ থেকে ফিতরা আদায় নিশ্চিত করুন।', fa:'پیش از نماز عید فطر زکات فطره را برای تمام اعضای خانواده پرداخت کنید.', zh:'请在开斋节会礼前为每位家庭成员完纳开斋捐。' },
      'Muharram 1st Day Dua': { ta:'முஹர்ரம் 1-ஆம் நாள் துஆ', hi:'मुहर्रम पहले दिन की दुआ', kn:'ಮುಹರ್ರಂ 1ನೇ ದಿನದ ದುಆ', bn:'মুহাররম প্রথম দিনের দুআ', fa:'دعای روز اول محرم', zh:'穆哈兰姆月首日祈祷' },
      'Muharram 1 • Ayatul Kursi': { ta:'முஹர்ரம் 1 • ஆயத்துல் குர்ஸி', hi:'मुहर्रम 1 • आयतुल कुर्सी', kn:'ಮುಹರ್ರಂ 1 • ಆಯತುಲ್ ಕುರ್ಸಿ', bn:'মুহাররম ১ • আয়াতুল কুরসী', fa:'۱ محرم • آیةالکرسی', zh:'穆哈兰姆1日 • 宝座经' },
      'Recite Ayatul Kursi 360 times with Bismillah on 1st Muharram for protection throughout the year.': { ta:'ஆண்டு முழுவதும் பாதுகாப்பிற்காக முஹர்ரம் 1 அன்று பிஸ்மியுடன் 360 முறை ஆயத்துல் குர்ஸி ஓதவும்.', hi:'पूरे साल हिफ़ाज़त के लिए 1 मुहर्रम को बिस्मिल्लाह के साथ 360 बार आयतुल कुर्सी पढ़ें।', kn:'ವರ್ಷವಿಡೀ ರಕ್ಷಣೆಗಾಗಿ 1 ಮುಹರ್ರಂ ರಂದು ಬಿಸ್ಮಿಲ್ಲಾಹ್ ಜೊತೆ 360 ಬಾರಿ ಆಯತುಲ್ ಕುರ್ಸಿ ಪಠಿಸಿ.', bn:'সারা বছর হেফাজতের জন্য ১ মুহাররম বিসমিল্লাহসহ ৩৬০ বার আয়াতুল কুরসী পড়ুন।', fa:'برای حفاظت در طول سال در اول محرم ۳۶۰ بار آیةالکرسی با بسم‌الله بخوانید.', zh:'伊历1月1日带太斯米诵念宝座经360遍以求全年护佑。' },
      'Muharram 10 Ashura Dikr • Imam Husain (r)': { ta:'முஹர்ரம் 10 ஆஷூரா திக்ர் • இமாம் ஹுசைன் (ரலி)', hi:'मुहर्रम 10 आशूरा ज़िक्र • इमाम हुसैन (रज़ि.)', kn:'ಮುಹರ್ರಂ 10 ಆಶೂರಾ ದಿಕ್ರ್ • ಇಮಾಮ್ ಹುಸೈನ್ (ರ)', bn:'মুহাররম ১০ আশুরা যিকির • ইমাম হুসাইন (রা.)', fa:'ذکر عاشورای ۱۰ محرم • امام حسین (ع)', zh:'穆哈兰姆10日阿舒拉赞词 • 侯赛因（愿主喜悦）' },
      'Muharram Month Adhkar': { ta:'முஹர்ரம் மாத திக்ருகள்', hi:'मुहर्रम महीने के अज़कार', kn:'ಮುಹರ್ರಂ ತಿಂಗಳ ಅಝ್ಕಾರ್', bn:'মুহাররম মাসের যিকিরসমূহ', fa:'اذکار ماه محرم', zh:'穆哈兰姆月赞词' },
      'Safar Last Wed': { ta:'ஸஃபர் இறுதி புதன்', hi:'सफ़र आख़िरी बुधवार', kn:'ಸಫರ್ ಕೊನೆಯ ಬುಧವಾರ', bn:'সফর শেষ বুধবার', fa:'چهارشنبه آخر صفر', zh:'色法尔月末周三' },
      'Safar Month Last Wednesday Dua': { ta:'ஸஃபர் மாத இறுதி புதன் துஆ', hi:'सफ़र आख़िरी बुधवार की दुआ', kn:'ಸಫರ್ ಕೊನೆಯ ಬುಧವಾರದ ದುಆ', bn:'সফর মাসের শেষ বুধবারের দুআ', fa:'دعای چهارشنبه آخر صفر', zh:'色法尔月末周三祈祷' },
      'Recite Surah Yaseen, the 7 Salam verses, and the Last Wednesday of Safar Dua.': { ta:'சூரா யாசீன், 7 ஸலாம் ஆயத்துகள் & ஸஃபர் இறுதி புதன் துஆவை ஓதவும்.', hi:'सूरह यासीन, 7 सलाम की आयतें और सफ़र के आख़िरी बुधवार की दुआ पढ़ें।', kn:'ಸೂರಹ್ ಯಾಸೀನ್, 7 ಸಲಾಂ ಆಯತ್‌ಗಳು ಮತ್ತು ಸಫರ್ ಕೊನೆಯ ಬುಧವಾರದ ದುಆ ಪಠಿಸಿ.', bn:'সূরা ইয়াসীন, ৭ সালাম আয়াত এবং সফরের শেষ বুধবারের দুআ পড়ুন।', fa:'سوره یاسین، ۷ آیه سلام و دعای چهارشنبه آخر صفر را بخوانید.', zh:'诵读雅辛章、七节平安经文及色法尔月末周三祈祷词。' },
      'Recite Surah Yaseen 3 times (Maghrib–Isha) for: (1) Long blessed life in obedience, (2) Protection from calamities & halal rizq, (3) Good ending (Husnul Khatimah), followed by Bara\'ath Dua.': { ta:'மக்ரிப்–இஷா இடையே 3 நிய்யத்துடன் 3 முறை சூரா யாசீன் & பராஅத் துஆ ஓதவும்.', hi:'मग़रिब–इशा के बीच 3 नियतों (लंबी उम्र, बलाओं से हिफ़ाज़त व हलाल रिज़्क़, हुस्ने ख़ातिमा) से 3 बार सूरह यासीन व बरात की दुआ पढ़ें।', kn:'ಮಗ್ರಿಬ್–ಇಶಾ ನಡುವೆ 3 ನಿಯ್ಯತ್‌ಗಳೊಂದಿಗೆ 3 ಬಾರಿ ಸೂರಹ್ ಯಾಸೀನ್ ಮತ್ತು ಬರಾಅತ್ ದುಆ ಪಠಿಸಿ.', bn:'মাগরিব–ইশার মাঝে ৩ নিয়তে ৩ বার সূরা ইয়াসীন ও শবে বরাতের দুআ পড়ুন।', fa:'میان مغرب و عشا ۳ بار سوره یاسین با ۳ نیت و دعای شب برات را بخوانید.', zh:'昏礼至宵礼间怀三个举意诵三遍雅辛章并诵白拉特祈祷词。' },
      'Eid Ghusl, best clothes, perfume, eat odd number of dates before prayer, ensure Zakat al-Fitr, and recite Takbeer.': { ta:'பெருநாள் குளிப்பு, நறுமணம், ஒற்றை எண்ணிக்கையில் பேரீச்சம்பழம், ஃபித்ர் ஜகாத் & தக்பீர்.', hi:'ईद का ग़ुस्ल, अच्छे कपड़े, इत्र, नमाज़ से पहले ताक़ खजूर खाना, फ़ित्रा और तकबीर।', kn:'ಈದ್ ಸ್ನಾನ, ಸುಗಂಧ, ನಮಾಝ್ ಮುನ್ನ ಬೆಸ ಸಂಖ್ಯೆಯ ಖರ್ಜೂರ, ಫಿತ್ರ್ ಜಕಾತ್ ಮತ್ತು ತಕ್ಬೀರ್.', bn:'ঈদের গোসল, সুগন্ধি, নামাযের আগে বিজোড় সংখ্যায় খেজুর, ফিতরা ও তাকবীর।', fa:'غسل عید، لباس پاکیزه، عطر، خوردن خرمای طاق، زکات فطره و تکبیر.', zh:'会礼前大净、穿佳衣、涂香料、吃单数椰枣、纳开斋捐并念大赞词。' },
      'Recite the Hijri Year-End Dua between Asr and Maghrib on the final day of Dhul Hijjah.': { ta:'துல் ஹிஜ்ஜா இறுதி நாளில் அஸர் முதல் மக்ரிப் வரை ஆண்டு இறுதி துஆவை ஓதவும்.', hi:'ज़ुल हिज्जा के आख़िरी दिन अस्र से मग़रिब के बीच साल के आख़िर की दुआ पढ़ें।', kn:'ದುಲ್ ಹಿಜ್ಜಾ ಕೊನೆಯ ದಿನ ಅಸ್ರ್‌ನಿಂದ ಮಗ್ರಿಬ್ ನಡುವೆ ವರ್ಷಾಂತ್ಯ ದುಆ ಪಠಿಸಿ.', bn:'জিলহজের শেষ দিনে আসর থেকে মাগরিবের মধ্যে বর্ষশেষের দুআ পড়ুন।', fa:'در آخرین روز ذیحجه میان عصر و مغرب دعای پایان سال را بخوانید.', zh:'伊历12月最后一日晡礼至昏礼间诵念年末祈祷词。' },
      'Those intending Qurbani refrain from cutting hair/nails. Increase Tahlil, Takbeer, and Tahmid.': { ta:'குர்பானி கொடுப்போர் முடி/நகம் வெட்டுவதைத் தவிர்க்கவும்; தஹ்லீல், தக்பீர், தஹ்மீத் அதிகரிக்கவும்.', hi:'क़ुर्बानी की नियत रखने वाले बाल व नाखून न काटें; तहलील, तकबीर व तहमीद बढ़ाएँ।', kn:'ಕುರ್ಬಾನಿ ಉದ್ದೇಶಿಸಿದವರು ಕೂದಲು/ಉಗುರು ಕತ್ತರಿಸಬೇಡಿ; ತಹ್ಲೀಲ್, ತಕ್ಬೀರ್ ಹೆಚ್ಚಿಸಿ.', bn:'কুরবানির নিয়তকারীরা চুল ও নখ কাটা থেকে বিরত থাকুন; তাহলীল ও তাকবীর বাড়ান।', fa:'کسانی که قصد قربانی دارند از کوتاه کردن مو و ناخن خودداری کنند و تکبیر را بیشتر کنند.', zh:'有意献牲者勿剪发修甲；请多念赞词与大赞词。' },
      'Sunnah to delay eating on Eid al-Adha morning until after Eid prayer / Qurbani.': { ta:'பெருநாள் தொழுகை / குர்பானி வரை காலை உணவைத் தாமதப்படுத்துவது சுன்னத்.', hi:'ईदुल अज़हा की सुबह नमाज़ / क़ुर्बानी के बाद तक खाना मुल्तवी करना सुन्नत है।', kn:'ಈದುಲ್ ಅಝ್ಹಾ ಬೆಳಿಗ್ಗೆ ನಮಾಝ್ / ಕುರ್ಬಾನಿ ವರೆಗೆ ಆಹಾರ ವಿಳಂಬಿಸುವುದು ಸುನ್ನತ್.', bn:'ঈদুল আযহার সকালে নামায / কুরবানির পর পর্যন্ত খাওয়া বিলম্বিত করা সুন্নত।', fa:'در صبح عید قربان تأخیر غذا تا پس از نماز عید یا قربانی سنت است.', zh:'古尔邦节清晨延至会礼或献牲后再进食为圣行。' },
      'Prime Arafah Dua window (Asr to Maghrib)!': { ta:'அரஃபா துஆவின் சிறந்த நேரம் (அஸர் – மக்ரிப்)!', hi:'अरफ़ा दुआ का ख़ास वक़्त (अस्र से मग़रिब)!', kn:'ಅರಫಾ ದುಆದ ಶ್ರೇಷ್ಠ ಸಮಯ (ಅಸ್ರ್ – ಮಗ್ರಿಬ್)!', bn:'আরাফার দুআর শ্রেষ্ঠ সময় (আসর – মাগরিব)!', fa:'بهترین زمان دعای عرفه (عصر تا مغرب)!', zh:'阿拉法特日祈祷黄金时段（晡礼至昏礼）！' },
      'Increase Adhkar and sincere Dua throughout the Day of Arafah.': { ta:'அரஃபா நாள் முழுவதும் திக்ர் & மனமார்ந்த துஆவை அதிகரிக்கவும்.', hi:'अरफ़ा के पूरे दिन ज़िक्र और सच्ची दुआ की कसरत करें।', kn:'ಅರಫಾ ದಿನವಿಡೀ ದಿಕ್ರ್ ಮತ್ತು ದುಆ ಹೆಚ್ಚಿಸಿ.', bn:'আরাফার সারাদিন যিকির ও আন্তরিক দুআ বাড়িয়ে দিন।', fa:'در سراسر روز عرفه ذکر و دعای خالصانه را افزایش دهید.', zh:'阿拉法特日全天多念赞词并虔诚祈祷。' },
      'Swalathu Hudhoor recited in Sunni Masjids after Maghrib on Thursday night (Eve of Jumu\'ah).': { ta:'வியாழன் இரவு மக்ரிபிற்குப் பின் சுன்னி பள்ளிவாசல்களில் ஓதப்படும் ஸலாத்துல் ஹுளூர்.', hi:'जुमेरात की रात मग़रिब के बाद सुन्नी मस्जिदों में पढ़ा जाने वाला सलातुल हुज़ूर।', kn:'ಗುರುವಾರ ರಾತ್ರಿ ಮಗ್ರಿಬ್ ನಂತರ ಸುನ್ನಿ ಮಸೀದಿಗಳಲ್ಲಿ ಪಠಿಸುವ ಸಲಾತುಲ್ ಹುಝೂರ್.', bn:'বৃহস্পতিবার রাতে মাগরিবের পর সুন্নী মসজিদে পঠিত সালাতুল হুযূর।', fa:'صلوات حضور که شب جمعه پس از مغرب در مساجد اهل سنت خوانده می‌شود.', zh:'周四夜昏礼后在逊尼派清真寺诵念的圣颂聚会。' },
      'Friday Swalath': { ta:'வெள்ளி ஸலவாத்', hi:'जुमुआ दरूद', kn:'ಶುಕ್ರವಾರ ಸಲವಾತ್', bn:'জুমুআর দরূদ', fa:'صلوات جمعه', zh:'主麻日圣颂' },
      'Friday Morning Sunnahs': { ta:'வெள்ளி காலை சுன்னத்துகள்', hi:'जुमुआ सुबह की सुन्नतें', kn:'ಶುಕ್ರವಾರ ಬೆಳಗಿನ ಸುನ್ನತ್‌ಗಳು', bn:'জুমুআর সকালের সুন্নত', fa:'سنت‌های صبح جمعه', zh:'主麻清晨圣行' },
      'Jumu\'ah Ghusl, Nails, Perfume & Early Masjid': { ta:'ஜுமுஆ குளிப்பு, நகம் வெட்டுதல், நறுமணம் & முன்வருதல்', hi:'जुमुआ ग़ुस्ल, नाखून, इत्र व जल्दी मस्जिद जाना', kn:'ಜುಮುಆ ಸ್ನಾನ, ಉಗುರು, ಸುಗಂಧ ಮತ್ತು ಬೇಗ ಮಸೀದಿ', bn:'জুমুআর গোসল, নখ কাটা, সুগন্ধি ও আগে মসজিদে যাওয়া', fa:'غسل جمعه، کوتاه کردن ناخن، عطر و زود رفتن به مسجد', zh:'主麻大净、修甲、涂香与早赴清真寺' },
      'Take Jumu\'ah Ghusl, trim nails, wear clean clothes & perfume, and arrive early at the Masjid.': { ta:'ஜுமுஆ குளித்து, நகம் வெட்டி, நறுமணம் பூசி, பள்ளிவாசலுக்கு விரைந்து செல்லுங்கள்.', hi:'जुमुआ का ग़ुस्ल करें, नाखून काटें, साफ़ कपड़े व इत्र लगाएँ और जल्दी मस्जिद पहुँचें।', kn:'ಜುಮುಆ ಸ್ನಾನ ಮಾಡಿ, ಉಗುರು ಕತ್ತರಿಸಿ, ಸುಗಂಧ ಹಚ್ಚಿ ಬೇಗ ಮಸೀದಿಗೆ ತೆರಳಿ.', bn:'জুমুআর গোসল করুন, নখ কাটুন, পরিষ্কার কাপড় ও সুগন্ধি ব্যবহার করুন এবং আগে মসজিদে যান।', fa:'غسل جمعه انجام دهید، ناخن‌ها را کوتاه کنید، عطر بزنید و زودتر به مسجد بروید.', zh:'主麻日行大净、修指甲、穿净衣涂香并早赴清真寺。' },
      'Bara\'ath 3 Yaseen': { ta:'பராஅத் 3 யாசீன்', hi:'शबे बरात 3 यासीन', kn:'ಬರಾಅತ್ 3 ಯಾಸೀನ್', bn:'শবে বরাত ৩ ইয়াসীন', fa:'۳ یاسین شب برات', zh:'白拉特夜三遍雅辛章' },
      'Dua on Friday': { ta:'வெள்ளி துஆ', hi:'जुमुआ की दुआ', kn:'ಶುಕ್ರವಾರದ ದುಆ', bn:'জুমুআর দুআ', fa:'دعای روز جمعه', zh:'主麻日祈祷' },
      'Morning Adhkar': { kn:'ಬೆಳಗಿನ ಅಝ್ಕಾರ್', bn:'সকালের আযকার', fa:'اذکار صبحگاه', zh:'清晨赞词' },
      'Evening Adhkar': { kn:'ಸಂಜೆಯ ಅಝ್ಕಾರ್', bn:'সন্ধ্যার আযকার', fa:'اذکار شامگاه', zh:'傍晚赞词' },
      'O Allah, bless us in Rajab and Sha\'ban and let us reach Ramadan.': { kn:'ಅಲ್ಲಾಹನೇ, ರಜಬ್ ಮತ್ತು ಶಅಬಾನ್ ತಿಂಗಳಲ್ಲಿ ನಮಗೆ ಬರಕತ್ ನೀಡು ಮತ್ತು ರಮಳಾನ್ ತಲುಪಿಸು.', bn:'হে আল্লাহ, রজব ও শাবানে আমাদের বরকত দান করুন এবং রমযান পর্যন্ত পৌঁছে দিন।', fa:'خدایا در رجب و شعبان به ما برکت ده و ما را به رمضان برسان.', zh:'主啊，求你赐福我们在赖哲卜月和舍尔邦月，并让我们平安抵达莱麦丹月。' },
      'Recite this Salawat 80 times after Friday Asr; Asr to Maghrib is the prime Hour of Acceptance.': { ta:'வெள்ளி அஸருக்குப் பின் 80 முறை ஸலவாத் ஓதுங்கள்; அஸர்–மக்ரிப் இஜாபத் நேரம்.', hi:'जुमुआ अस्र के बाद यह दरूद 80 बार पढ़ें; अस्र से मग़रिब क़बूलियत का ख़ास वक़्त है।', kn:'ಶುಕ್ರವಾರ ಅಸ್ರ್ ನಂತರ 80 ಬಾರಿ ಈ ಸಲವಾತ್ ಪಠಿಸಿ; ಅಸ್ರ್–ಮಗ್ರಿಬ್ ಸ್ವೀಕಾರದ ಸಮಯ.', bn:'শুক্রবার আসরের পর এই দরূদ ৮০ বার পড়ুন; আসর–মাগরিব কবুলের শ্রেষ্ঠ সময়।', fa:'پس از عصر جمعه ۸۰ بار این صلوات را بخوانید؛ عصر تا مغرب ساعت اجابت است.', zh:'周五晡礼后诵此圣颂80遍；晡礼至昏礼为祈祷必应之时。' },
      'Eve of Jumu\'ah • Swalath Majlis': { ta:'வெள்ளிக்கிழமை இரவு • ஸலவாத் மஜ்லிஸ்', hi:'जुमे की रात • दुरूद मजलिस', kn:'ಶುಕ್ರವಾರ ರಾತ್ರಿ • ಸಲವಾತ್ ಮಜ್ಲಿಸ್', bn:'জুমুআর রাত • দরূদ মজলিস', id:'Malam Jumat • Majelis Shalawat', ms:'Malam Jumaat • Majlis Selawat', tr:'Cuma Gecesi • Salavat Meclisi', fa:'شب جمعه • مجلس صلوات', fr:'Nuit du vendredi • Majlis Salawat', es:'Noche del viernes • Majlis Salawat', zh:'主麻夜 • 圣颂聚会', la:'Nox Veneris • Conventus Salawat' },
      'Eve of Jumu\'ah Swalath (Haddad & 40 Salawat)': { ta:'வெள்ளிக்கிழமை இரவு ஸலவாத் (ஹத்தாத் & 40 ஸலவாத்)', hi:'जुमे की रात दुरूद (हद्दाद व 40 दुरूद)', kn:'ಶುಕ್ರವಾರ ರಾತ್ರಿ ಸಲವಾತ್ (ಹದ್ದಾದ್ ಮತ್ತು 40 ಸಲವಾತ್)', bn:'জুমুআর রাতের দরূদ (হাদ্দাদ ও ৪০ দরূদ)', id:'Shalawat Malam Jumat (Haddad & 40 Shalawat)', ms:'Selawat Malam Jumaat (Haddad & 40 Selawat)', tr:'Cuma Gecesi Salavatı (Haddad ve 40 Salavat)', fa:'صلوات شب جمعه (حداد و ۴۰ صلوات)', fr:'Salawat de la nuit du vendredi (Haddad & 40 Salawat)', es:'Salawat de la noche del viernes (Haddad y 40 Salawat)', zh:'主麻夜圣颂（哈达德与40遍圣颂）', la:'Salawat Noctis Veneris (Haddad et XL Salawat)' },
      'Complete Eve of Jumu\'ah Swalath sequence: Fatiha, Ratib al-Haddad, 100x Salawat, Khuz bi aydeena, and 40 Assalathu Wassalamu Alaika.': { ta:'வெள்ளிக்கிழமை இரவு ஸலவாத் வரிசை: ஃபாத்திஹா, ராத்திபுல் ஹத்தாத், 100 ஸலவாத், குத் பிஐதீனா & 40 அஸ்ஸலாத்து வஸ்ஸலாமு அலைக்க.', hi:'जुमे की रात पढ़ा जाने वाला पूरा क्रम: फ़ातिहा, रातिबुल हद्दाद, 100 दुरूद, ख़ुज़ बिअयदीना और 40 अस्सलातु वस्सलामु अलैक।', kn:'ಶುಕ್ರವಾರ ರಾತ್ರಿ ಸಲವಾತ್ ಕ್ರಮ: ಫಾತಿಹಾ, ರಾತಿಬುಲ್ ಹದ್ದಾದ್, 100 ಸಲವಾತ್, ಖುಝ್ ಬಿಅಯ್ದೀನಾ ಮತ್ತು 40 ಅಸ್ಸಲಾತು ವಸ್ಸಲಾಮು ಅಲೈಕ.', bn:'জুমুআর রাতে পঠিতব্য পূর্ণ আমল: ফাতিহা, রাতিবুল হাদ্দাদ, ১০০ দরূদ, খুয বিআইদীনা ও ৪০ আসসালাতু ওয়াসসালামু আলাইকা।', id:'Urutan lengkap Shalawat Malam Jumat: Fatihah, Ratib al-Haddad, 100x Shalawat, Khuz bi aydeena, dan 40 Assalathu Wassalamu Alaika.', ms:'Susunan lengkap Selawat Malam Jumaat: Fatihah, Ratib al-Haddad, 100x Selawat, Khuz bi aydeena, dan 40 Assalathu Wassalamu Alaika.', tr:'Cuma gecesi salavat tertibi: Fatiha, Ratibü\'l-Haddad, 100 salavat, Huz bi eydina ve 40 Essalatü vesselamü aleyke.', fa:'ترتیب کامل صلوات شب جمعه: فاتحه، راتب الحداد، ۱۰۰ صلوات، خذ بأیدینا و ۴۰ الصلاة والسلام علیک.', fr:'Séquence complète de la nuit du vendredi : Fatiha, Ratib al-Haddad, 100x Salawat, Khuz bi aydeena et 40 Assalathu Wassalamu Alaika.', es:'Secuencia completa de la noche del viernes: Fatiha, Ratib al-Haddad, 100x Salawat, Khuz bi aydeena y 40 Assalathu Wassalamu Alaika.', zh:'主麻夜完整圣颂顺序：开端章、哈达德赞词、100遍圣颂、祈助词及40遍祝安词。', la:'Ordo completus Noctis Veneris: Fatiha, Ratib al-Haddad, C Salawat, Khuz bi aydeena et XL Assalathu Wassalamu Alaika.' },
      'Surah Al-Kahf (Friday)': { ta:'ஸூரா அல்-கஹ்ஃப் (வெள்ளி)', hi:'सूरह अल-कहफ़ (जुमुआ)', kn:'ಸೂರಾ ಅಲ್-ಕಹ್ಫ್ (ಶುಕ್ರವಾರ)', bn:'সূরা আল-কাহফ (জুমুআ)', id:'Surah Al-Kahfi (Jumat)', ms:'Surah Al-Kahfi (Jumaat)', tr:'Kehf Suresi (Cuma)', fa:'سوره کهف (جمعه)', fr:'Sourate Al-Kahf (Vendredi)', es:'Sura Al-Kahf (Viernes)', zh:'山洞章（主麻日）', la:'Sura Al-Kahf (Dies Veneris)' },
      'Until Friday Maghrib': { ta:'வெள்ளி மக்ரிப் வரை', hi:'जुमुआ मग़रिब तक', kn:'ಶುಕ್ರವಾರ ಮಗ್ರಿಬ್ ವರೆಗೆ', bn:'জুমুআর মাগরিব পর্যন্ত', id:'Hingga Maghrib Jumat', ms:'Hingga Maghrib Jumaat', tr:'Cuma Akşamına Kadar', fa:'تا مغرب جمعه', fr:'Jusqu\'au Maghrib de vendredi', es:'Hasta el Maghrib del viernes', zh:'直到主麻昏礼', la:'Usque ad Maghrib Veneris' },
      'Night Surah': { ta:'இரவு ஸூரா', hi:'रात की सूरह', kn:'ರಾತ್ರಿಯ ಸೂರಾ', bn:'রাতের সূরা', id:'Surah Malam', ms:'Surah Malam', tr:'Gece Suresi', fa:'سوره شب', fr:'Sourate de la nuit', es:'Sura de la noche', zh:'夜间诵读章节', la:'Sura Noctis' },
      'Surah Al-Mulk (Before Sleep)': { ta:'ஸூரா அல்-முல்க் (உறங்கும் முன்)', hi:'सूरह अल-मुल्क (सोने से पहले)', kn:'ಸೂರಾ ಅಲ್-ಮುಲ್ಕ್ (ಮಲಗುವ ಮುನ್ನ)', bn:'সূরা আল-মুলক (ঘুমানোর আগে)', id:'Surah Al-Mulk (Sebelum Tidur)', ms:'Surah Al-Mulk (Sebelum Tidur)', tr:'Mülk Suresi (Uyumadan Önce)', fa:'سوره ملک (پیش از خواب)', fr:'Sourate Al-Mulk (Avant de dormir)', es:'Sura Al-Mulk (Antes de dormir)', zh:'国权章（睡前）', la:'Sura Al-Mulk (Ante Somnum)' },
      'Before Sleep Sunnahs': { ta:'உறங்கும் முன் சுன்னத்துகள்', hi:'सोने से पहले की सुन्नतें', kn:'ಮಲಗುವ ಮುನ್ನ ಸುನ್ನತ್‌ಗಳು', bn:'ঘুমানোর আগের সুন্নতসমূহ', id:'Sunnah Sebelum Tidur', ms:'Sunat Sebelum Tidur', tr:'Uyumadan Önceki Sünnetler', fa:'سنت‌های پیش از خواب', fr:'Sunnahs avant de dormir', es:'Sunnahs antes de dormir', zh:'睡前圣行', la:'Sunnah ante Somnum' },
      'Ayatul Kursi, Last 2 of Baqarah, 3 Quls (3x) & Tasbih Fatimah': { ta:'ஆயத்துல் குர்ஸி, பகராவின் கடைசி 2 வசனங்கள், 3 குல் (3x) & தஸ்பீஹ் ஃபாத்திமா', hi:'आयतुल कुर्सी, बक़रह की आख़िरी 2 आयतें, 3 क़ुल (3x) व तस्बीह फ़ातिमा', kn:'ಆಯತುಲ್ ಕುರ್ಸಿ, ಬಕರಾದ ಕೊನೆಯ 2 ಆಯತ್, 3 ಕುಲ್ (3x) ಮತ್ತು ತಸ್ಬೀಹ್ ಫಾತಿಮಾ', bn:'আয়াতুল কুরসী, বাকারার শেষ ২ আয়াত, ৩ কুল (৩x) ও তাসবীহ ফাতিমা', id:'Ayat Kursi, 2 Ayat Terakhir Al-Baqarah, 3 Qul (3x) & Tasbih Fatimah', ms:'Ayat Kursi, 2 Ayat Terakhir Al-Baqarah, 3 Qul (3x) & Tasbih Fatimah', tr:'Ayetel Kürsi, Bakara Son 2 Ayet, 3 Kul (3x) ve Fatıma Tesbihi', fa:'آیةالکرسی، ۲ آیه آخر بقره، ۳ قل (۳x) و تسبیح فاطمه', fr:'Ayat al-Kursi, 2 derniers versets d\'Al-Baqarah, 3 Quls (3x) & Tasbih Fatimah', es:'Ayatul Kursi, últimos 2 versos de Al-Baqara, 3 Quls (3x) y Tasbih Fatimah', zh:'宝座经、黄牛章末两节、三保护章(3遍)与法蒂玛赞词', la:'Ayatul Kursi, II ultimi versus Baqarah, III Qul et Tasbih Fatimah' },
      'Tahajjud': { ta:'தஹஜ்ஜுத்', hi:'तहज्जुद', kn:'ತಹಜ್ಜುದ್', bn:'তাহাজ্জুদ', id:'Tahajud', ms:'Tahajud', tr:'Teheccüd', fa:'تهجد (نماز شب)', fr:'Tahajjud', es:'Tahajjud', zh:'夜间礼拜（泰哈朱德）', la:'Tahajjud' },
      'Tahajjud Prayer & Dua': { ta:'தஹஜ்ஜுத் தொழுகை & துஆ', hi:'तहज्जुद नमाज़ और दुआ', kn:'ತಹಜ್ಜುದ್ ನಮಾಝ್ ಮತ್ತು ದುಆ', bn:'তাহাজ্জুদ নামায ও দুআ', id:'Shalat Tahajud & Doa', ms:'Solat Tahajud & Doa', tr:'Teheccüd Namazı ve Dua', fa:'نماز شب و دعا', fr:'Prière de Tahajjud & Doua', es:'Oración de Tahajjud y Súplica', zh:'泰哈朱德礼拜与祈祷', la:'Oratio Tahajjud et Preces' },
      'Ishraq Prayer': { ta:'இஷ்ராக் தொழுகை', hi:'इशराक़ नमाज़', kn:'ಇಶ್ರಾಖ್ ನಮಾಝ್', bn:'ইশরাক নামায', id:'Shalat Isyraq', ms:'Solat Isyraq', tr:'İşrak Namazı', fa:'نماز اشراق', fr:'Prière d\'Ishraq', es:'Oración de Ishraq', zh:'日出拜（伊什拉格）', la:'Oratio Ishraq' },
      'Ishraq Sunnah Prayer (2 Rak\'ahs)': { ta:'இஷ்ராக் சுன்னத் தொழுகை (2 ரக்அத்)', hi:'इशराक़ सुन्नत नमाज़ (2 रकअत)', kn:'ಇಶ್ರಾಖ್ ಸುನ್ನತ್ ನಮಾಝ್ (2 ರಕ್ಅತ್)', bn:'ইশরাক সুন্নত নামায (২ রাকআত)', id:'Shalat Sunnah Isyraq (2 Rakaat)', ms:'Solat Sunat Isyraq (2 Rakaat)', tr:'İşrak Sünnet Namazı (2 Rekat)', fa:'نماز سنت اشراق (۲ رکعت)', fr:'Prière Sunnah d\'Ishraq (2 unités)', es:'Oración Sunnah de Ishraq (2 rakaat)', zh:'日出圣行拜（2拜）', la:'Oratio Sunnah Ishraq (II Rakaat)' },
      'Awwabeen Prayer': { ta:'அவ்வாபீன் தொழுகை', hi:'अव्वाबीन नमाज़', kn:'ಅವ್ವಾಬೀನ್ ನಮಾಝ್', bn:'আউয়াবীন নামায', id:'Shalat Awwabin', ms:'Solat Awwabin', tr:'Evvabin Namazı', fa:'نماز اوابین', fr:'Prière d\'Awwabin', es:'Oración de Awwabin', zh:'悔过拜（阿瓦宾）', la:'Oratio Awwabin' },
      'Awwabeen Sunnah Prayer (6 Rak\'ahs)': { ta:'அவ்வாபீன் சுன்னத் தொழுகை (6 ரக்அத்)', hi:'अव्वाबीन सुन्नत नमाज़ (6 रकअत)', kn:'ಅವ್ವಾಬೀನ್ ಸುನ್ನತ್ ನಮಾಝ್ (6 ರಕ್ಅತ್)', bn:'আউয়াবীন সুন্নত নামায (৬ রাকআত)', id:'Shalat Sunnah Awwabin (6 Rakaat)', ms:'Solat Sunat Awwabin (6 Rakaat)', tr:'Evvabin Sünnet Namazı (6 Rekat)', fa:'نماز سنت اوابین (۶ رکعت)', fr:'Prière Sunnah d\'Awwabin (6 unités)', es:'Oración Sunnah de Awwabin (6 rakaat)', zh:'悔过圣行拜（6拜）', la:'Oratio Sunnah Awwabin (VI Rakaat)' },
      'Evening/Night Surah': { ta:'மாலை/இரவு ஸூரா', hi:'शाम/रात की सूरह', kn:'ಸಂಜೆ/ರಾತ್ರಿಯ ಸೂರಾ', bn:'সন্ধ্যা/রাতের সূরা', id:'Surah Petang/Malam', ms:'Surah Petang/Malam', tr:'Akşam/Gece Suresi', fa:'سوره عصر و شب', fr:'Sourate du soir/nuit', es:'Sura de la tarde/noche', zh:'傍晚/夜间章节', la:'Sura Vesperi/Noctis' },
      'Surah Al-Waqi\'ah': { ta:'ஸூரா அல்-வாகிஆ', hi:'सूरह अल-वाक़िआ', kn:'ಸೂರಾ ಅಲ್-ವಾಖಿಆ', bn:'সূরা আল-ওয়াকিয়া', id:'Surah Al-Waqi\'ah', ms:'Surah Al-Waqiah', tr:'Vakıa Suresi', fa:'سوره واقعه', fr:'Sourate Al-Waqi\'ah', es:'Sura Al-Waqiah', zh:'大事章', la:'Sura Al-Waqiah' },
      'Adhan & Iqamah Dua': { ta:'அதான் & இகாமத் துஆ', hi:'अज़ान और इक़ामत की दुआ', kn:'ಅಝಾನ್ ಮತ್ತು ಇಖಾಮತ್ ದುಆ', bn:'আযান ও ইকামতের দুআ', id:'Doa Adzan & Iqamah', ms:'Doa Azan & Iqamah', tr:'Ezan ve Kamet Duası', fa:'دعای اذان و اقامه', fr:'Doua de l\'Adhan & Iqamah', es:'Súplica de Adhan e Iqamah', zh:'宣礼与成拜词祈祷', la:'Preces Adhan et Iqamah' },
      'Dua After Adhan & Before Iqamah': { ta:'அதானுக்குப் பின்னும் இகாமத்திற்கு முன்னும் ஓதும் துஆ', hi:'अज़ान के बाद और इक़ामत से पहले की दुआ', kn:'ಅಝಾನ್ ನಂತರ ಮತ್ತು ಇಖಾಮತ್ ಮುನ್ನ ದುಆ', bn:'আযানের পর ও ইকামতের আগে দুআ', id:'Doa Setelah Adzan & Sebelum Iqamah', ms:'Doa Selepas Azan & Sebelum Iqamah', tr:'Ezan Sonrası ve Kamet Öncesi Dua', fa:'دعای پس از اذان و پیش از اقامه', fr:'Doua après l\'Adhan et avant l\'Iqamah', es:'Súplica tras el Adhan y antes del Iqamah', zh:'宣礼后与成拜前祈祷', la:'Preces post Adhan et ante Iqamah' },
      'Haddad Ratheeb': { ta:'ஹத்தாத் ராத்தீப்', hi:'हद्दाद रातिब', kn:'ಹದ್ದಾದ್ ರಾತೀಬ್', bn:'হাদ্দাদ রাতিব', id:'Ratib Al-Haddad', ms:'Ratib Al-Haddad', tr:'Haddad Ratibi', fa:'راتب الحداد', fr:'Ratib al-Haddad', es:'Ratib al-Haddad', zh:'哈达德赞词集', la:'Ratib al-Haddad' },
      'Active today': { ta:'இன்று செயலில் உள்ளது', hi:'आज सक्रिय', kn:'ಇಂದು ಸಕ್ರಿಯವಾಗಿದೆ', bn:'আজ সক্রিয়', id:'Aktif hari ini', ms:'Aktif hari ini', tr:'Bugün aktif', fa:'امروز فعال است', fr:'Actif aujourd\'hui', es:'Activo hoy', zh:'今日有效', la:'Hodie activum' },
      'Morning Adhkar': { ta:'காலை திக்ருகள்', hi:'सुबह के अज़कार', kn:'ಬೆಳಗಿನ ಅಝ್ಕಾರ್', bn:'সকালের আযকার', id:'Dzikir Pagi', ms:'Zikir Pagi', tr:'Sabah Zikirleri', fa:'اذکار صبحگاه', fr:'Adhkar du Matin', es:'Adhkar de la Mañana', zh:'清晨赞词', la:'Adhkar Matutini' },
      'Evening Adhkar': { ta:'மாலை திக்ருகள்', hi:'शाम के अज़कार', kn:'ಸಂಜೆಯ ಅಝ್ಕಾರ್', bn:'সন্ধ্যার আযকার', id:'Dzikir Petang', ms:'Zikir Petang', tr:'Akşam Zikirleri', fa:'اذکار شامگاه', fr:'Adhkar du Soir', es:'Adhkar de la Tarde', zh:'傍晚赞词', la:'Adhkar Vesperi' },
      'Friday / Jumu\'ah': { ta:'வெள்ளிக்கிழமை / ஜுமுஆ', hi:'शुक्रवार / जुमुआ', kn:'ಶುಕ್ರವಾರ / ಜುಮುಆ', bn:'শুক্রবার / জুমুআ', id:'Hari Jumat', ms:'Hari Jumaat', tr:'Cuma Günü', fa:'روز جمعه', fr:'Vendredi / Jumu\'ah', es:'Viernes / Yumuah', zh:'主麻日', la:'Dies Veneris' },
      'Rajab & Sha\'ban Blessing Dua': { ta:'ரஜப் & ஷஃபான் பரக்கத் துஆ', hi:'रजब और शाबान की बरकत की दुआ', kn:'ರಜಬ್ ಮತ್ತು ಶಅಬಾನ್ ಬರಕತ್ ದುಆ', bn:'রজব ও শাবানের বরকতের দুআ', id:'Doa Keberkahan Rajab & Sya\'ban', ms:'Doa Keberkatan Rejab & Syaaban', tr:'Recep ve Şaban Bereket Duası', fa:'دعای برکت رجب و شعبان', fr:'Doua de bénédiction de Rajab & Cha\'ban', es:'Súplica de bendición de Rayab y Sha\'ban', zh:'赖哲卜月与舍尔邦月吉庆祈祷', la:'Preces Benedictionis Rajab et Shaban' },
      'Surah Al-Waqi\'ah (Evening/Night)': { ta:'ஸூரா அல்-வாகிஆ (மாலை/இரவு)', hi:'सूरह अल-वाक़िआ (शाम/रात)', kn:'ಸೂರಾ ಅಲ್-ವಾಖಿಆ (ಸಂಜೆ/ರಾತ್ರಿ)', bn:'সূরা আল-ওয়াকিয়া (সন্ধ্যা/রাত)', id:'Surah Al-Waqi\'ah (Petang/Malam)', ms:'Surah Al-Waqiah (Petang/Malam)', tr:'Vakıa Suresi (Akşam/Gece)', fa:'سوره واقعه (عصر/شب)', fr:'Sourate Al-Waqi\'ah (Soir/Nuit)', es:'Sura Al-Waqiah (Tarde/Noche)', zh:'大事章（傍晚/夜间）', la:'Sura Al-Waqiah (Vesperi/Nocte)' },
      'Today\'s Dalail': { ta:'இன்றைய தலாயிலுல் கைராத்', hi:'आज के दलाइलुल ख़ैरात', kn:'ಇಂದಿನ ದಲಾಯಿಲುಲ್ ಖೈರಾತ್', bn:'আজকের দালাইলুল খাইরাত', id:'Dalailul Khairat Hari Ini', ms:'Dalailul Khairat Hari Ini', tr:'Günün Delailü\'l-Hayrat\'ı', fa:'دلایل الخیرات امروز', fr:'Dalail al-Khayrat du jour', es:'Dalail al-Jairat de hoy', zh:'今日善行指南', la:'Dalail al-Khairat Hodierna' }
    };
    if (S_MAP[str] && S_MAP[str][lang]) return S_MAP[str][lang];

    // 3. Try existing OCCASION_TERMS_I18N / rules
    const prev = origLoc(str, lang);
    if (prev && prev !== str) return prev;

    // 3. Prayer Adhkar / Dua / Ashr / Until patterns
    if ((m = str.match(/^(\d+(?:st|nd|rd) Ashr \([^)]+\))\s*•\s*(.+)$/))) {
      return `${window.localizeOccasionText(m[1], lang)} • ${trP(m[2].trim())}`;
    }
    if ((m = str.match(/^After ([A-Za-z']+) \(Ramadan Days 1–10\):/))) return c.ashrDetail1 ? c.ashrDetail1(trP(m[1])) : c.ashr1;
    if ((m = str.match(/^After ([A-Za-z']+) \(Ramadan Days 11–20\):/))) return c.ashrDetail2 ? c.ashrDetail2(trP(m[1])) : c.ashr2;
    if ((m = str.match(/^After ([A-Za-z']+) \(Ramadan Days 21–30\):/))) return c.ashrDetail3 ? c.ashrDetail3(trP(m[1])) : c.ashr3;
    if ((m = str.match(/^Laylatul Ijabah\s*:\s*(.+)$/))) {
      const reasons = m[1].split('•').map(x => window.localizeOccasionText(x.trim(), lang)).join(' • ');
      return `${EXTRA_13['Night of Acceptance'] ? (EXTRA_13['Night of Acceptance'][lang] || 'Laylatul Ijabah') : 'Laylatul Ijabah'} : ${reasons}`;
    }
    if ((m = str.match(/^Until Subh Adhan \(([^)]+)\)$/))) {
      const adhanStr = (typeof I18N_EXTRA !== 'undefined' && I18N_EXTRA[lang] && I18N_EXTRA[lang].adhanSubh) || trP('Subh');
      return c.untilX(`${adhanStr} (${m[1]})`);
    }
    if ((m = str.match(/^Adhkar After ([A-Za-z' ]+)$/i))) return c.adhkarAfter(trP(m[1].trim()));
    if ((m = str.match(/^Dua [Aa]fter ([A-Za-z' ]+)$/i))) return c.duaAfter(trP(m[1].trim()));
    if ((m = str.match(/^([A-Za-z']+) Adhkar$/i))) return c.pAdhkar(trP(m[1].trim()));
    if ((m = str.match(/^([A-Za-z']+) Dua$/i))) {
      if (m[1] === 'Iftar') return c.iftar;
      if (m[1] === 'Friday') return `${trP("Jumu'ah")} • ${c.pDua(trP("Jumu'ah"))}`;
      if (m[1] === 'Arafah' || m[1] === 'Year-End') return m[1] === 'Year-End' ? c.yearEnd : c.arafah;
      const hmIdx = ['Muharram','Safar','Rajab',"Sha'ban",'Ramadan','Shawwal'].indexOf(m[1]);
      if (hmIdx >= 0 && typeof HIJRI_MONTHS_I18N !== 'undefined' && HIJRI_MONTHS_I18N[lang]) {
        const mMap = { Muharram:1, Safar:2, Rajab:7, "Sha'ban":8, Ramadan:9, Shawwal:10 };
        return c.pDua(HIJRI_MONTHS_I18N[lang][mMap[m[1]]] || m[1]);
      }
      return c.pDua(trP(m[1].trim()));
    }

    // 4. Ramadan dynamic & static patterns
    if (str === '1st Ashr (Mercy)') return c.ashr1;
    if (str === '2nd Ashr (Forgiveness)') return c.ashr2;
    if (str === '3rd Ashr (Protection from Fire)') return c.ashr3;
    if (str === 'Ramadan Niyyah') return c.ramNiyyahBadge;
    if (str === 'Ramadan Fasting Niyyah (Before Subh)') return c.ramNiyyahTitle;
    if (str.startsWith('I intend to fast tomorrow')) return c.ramNiyyahDetail;
    if (str === "Today's Ramadan Juz recitation (until Maghrib)") return c.ramJuzWin;
    if (str === 'Ramadan Dua') return c.ramDuaBadge;
    if (str === 'Ramadan') return c.ramBadge;
    if (str === 'Ramadan General Duas') return c.ramGenTitle;
    if (str === 'Active all day') return c.activeAllDay;
    if ((m = str.match(/^Active during ([A-Za-z']+)$/))) {
      const mMap = { Muharram:1, Safar:2, Rajab:7, "Sha'ban":8, Ramadan:9, Shawwal:10 };
      const mLoc = (mMap[m[1]] && typeof HIJRI_MONTHS_I18N !== 'undefined' && HIJRI_MONTHS_I18N[lang]) ? HIJRI_MONTHS_I18N[lang][mMap[m[1]]] : m[1];
      return c.activeDuring(mLoc);
    }
    if ((m = str.match(/^Ramadan Day (\d+) : Quran Juz (\d+)$/))) return c.ramadanJuz(m[1]);
    if ((m = str.match(/^Ramadan Day (\d+)$/))) return c.ramadanDay(m[1]);
    if ((m = str.match(/^Ramadan 30 Days Duas \(Day (\d+)\)$/))) return c.ramadanDuaDay(m[1]);
    if ((m = str.match(/^Post-([A-Za-z']+) Ramadan Dikr \(Ashr (\d+)\)$/))) return c.postPrayerRamadan(trP(m[1]), m[2]);
    if ((m = str.match(/^Until (.+)$/))) {
      let inner = m[1];
      const hmEn2 = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhul Qa'dah", 'Dhul Hijjah'];
      if (typeof HIJRI_MONTHS_I18N !== 'undefined' && HIJRI_MONTHS_I18N[lang]) {
        hmEn2.forEach((mn, idx) => { inner = inner.replace(new RegExp('\\b' + mn.replace("'", "\\'") + '\\b', 'g'), HIJRI_MONTHS_I18N[lang][idx + 1] || mn); });
      }
      inner = inner.replace(/\bFriday\b/g, trP("Jumu'ah"));
      Object.keys(c.prayer || {}).forEach(pk => { inner = inner.replace(new RegExp('\\b' + pk + '\\b', 'g'), c.prayer[pk]); });
      return c.untilX(inner);
    }

    // 5. General Islamic occasion keywords fallback (covers all remaining 197 items cleanly)
    const mapExact = {
      'Tarawih': c.tarawih, 'Tarawih Prayer & Duas': c.tarawih,
      'Witr Qunut': c.qunut, 'Qunut in Witr (Ramadan 16 Onwards)': c.qunut,
      'Zakat al-Fitr': c.zakat, 'Pay Zakat al-Fitr Before Eid Prayer': c.zakat,
      'Hijri New Year': c.newYear, 'Hijra New Year Dua (Muharram 1)': c.newYear,
      'Year-End Dua': c.yearEnd, 'Hijri Year-End Forgiveness Dua': c.yearEnd,
      'Suhoor Window': c.suhoor, 'Suhoor Time & Confirm Fasting Niyyah': c.suhoor,
      'Iftar Dua': c.iftar, 'Dua at Breaking the Fast (Iftar)': c.iftar,
      'Eid al-Fitr': c.eidFitr, 'Eid al-Fitr Takbeer & Morning Sunnahs': c.eidFitr,
      'Eid al-Adha Takbeer': c.eidAdha, 'Eid al-Adha Takbeer (Tashreeq)': c.eidAdha,
      'Day of Arafah': c.arafah, 'Arafa Day Adhkar (Dhul Hijjah 9)': c.arafah, 'Hajj Arafa Dua': c.arafah,
      'Bara\'ath Night': c.baraath, 'Baraath Night Duas (Sha\'ban 15)': c.baraath,
      'Isra & Miraj': c.miraj, 'Isra Wal Miraj Duas (Rajab 27)': c.miraj,
      'Eve of Jumu\'ah • Swalath Majlis': c.hudhoor, 'Eve of Jumu\'ah Swalath (Haddad & 40 Salawat)': c.hudhoor,
      'Sa\'atul Ijabah • 80 Salawat': c.salawat80, 'Friday Asr–Maghrib: 80x Salawat & Hour of Acceptance': c.salawat80,
      'Mawlid': c.moulid, 'Manqoos Moulid': c.moulid, 'Jumu\'ah': c.jumuah, 'Jumua Adhkar & Sunnahs': c.jumuah
    };
    if (mapExact[str]) return mapExact[str];

    // 6. Comprehensive saint, Hijri date & detail phrase translation across all 13 languages
    const P_TERMS = {
      ar: {
        'Fathima Beevi (r)':'السيدة فاطمة الزهراء رضي الله عنها', 'Fathima Beevi':'السيدة فاطمة الزهراء',
        'Khadeeja Beevi (r)':'السيدة خديجة الكبرى رضي الله عنها', 'Khadeeja Beevi':'السيدة خديجة الكبرى',
        'Badreengal':'أهل بدر', 'Badar':'أهل بدر', 'Badr':'بدر', 'Mamburam':'القطب الممبورامي',
        'Imam Hasan (r)':'الإمام الحسن رضي الله عنه', 'Imam Hasan':'الإمام الحسن', 'Imam Husain':'الإمام الحسين',
        'Muhyidheen Shaikh':'الشيخ عبد القادر الجيلاني', 'Muhyidheen':'الشيخ الجيلاني',
        'Rifa\'ee Shaikh':'الشيخ أحمد الرفاعي', 'Rifa\'ee':'الرفاعي', 'Rifaaee':'الرفاعي',
        'Ajmeer Khwaja':'الخواجة معين الدين الجشتي', 'Ajmeer':'أجمير', 'Ahlul Aba':'أهل العبا',
        'Tasu\'a Fast':'صوم تاسوعاء', 'Ashura':'عاشوراء', 'Nabidinam':'المولد النبوي', 'New Year':'رأس السنة الهجرية',
        'Last Wednesday':'الأربعاء الأخير', 'Eve of Jumu\'ah':'ليلة الجمعة', 'Laylatul Bara\'ath':'ليلة النصف من شعبان',
        'Juz 1–30 Start':'بدء تلاوة الأجزاء', '10 Days Adhkar & Takbeer':'أذكار العشر والتكبير', 'Days 1–10':'أيام ١–١٠',
        'Fasts':'صيام العشر', 'Fast':'صوم', 'Aand':'ذكرى', 'Moulid':'مولد'
      },
      ta: {
        'Fathima Beevi (r)':'ஃபாத்திமா பீவி (ரலி)', 'Fathima Beevi':'ஃபாத்திமா பீவி (ரலி)',
        'Khadeeja Beevi (r)':'கதீஜா பீவி (ரலி)', 'Khadeeja Beevi':'கதீஜா பீவி (ரலி)',
        'Badreengal':'பத்ரீன்கள்', 'Badar':'பத்ர்', 'Badr':'பத்ர்', 'Mamburam':'மம்புரம்',
        'Imam Hasan (r)':'இமாம் ஹசன் (ரலி)', 'Imam Hasan':'இமாம் ஹசன் (ரலி)', 'Imam Husain':'இமாம் ஹுசைன் (ரலி)',
        'Muhyidheen Shaikh':'முஹ்யித்தீன் ஷெய்க்', 'Muhyidheen':'முஹ்யித்தீன்',
        'Rifa\'ee Shaikh':'ரிஃபாயி ஷெய்க்', 'Rifa\'ee':'ரிஃபாயி', 'Rifaaee':'ரிஃபாயி',
        'Ajmeer Khwaja':'அஜ்மீர் காஜா', 'Ajmeer':'அஜ்மீர்', 'Ahlul Aba':'அஹ்லுல் அபா',
        'Tasu\'a Fast':'தாசூஆ நோன்பு', 'Ashura':'ஆஷூரா', 'Nabidinam':'மீலாது நபி', 'New Year':'புத்தாண்டு',
        'Last Wednesday':'இறுதி புதன்', 'Eve of Jumu\'ah':'வியாழன் இரவு', 'Laylatul Bara\'ath':'பராஅத் இரவு',
        'Juz 1–30 Start':'ஜுஸ்வு 1–30 ஆரம்பம்', '10 Days Adhkar & Takbeer':'10 நாட்கள் திக்ர் & தக்பீர்', 'Days 1–10':'நாட்கள் 1–10',
        'Fasts':'நோன்புகள்', 'Fast':'நோன்பு'
      },
      hi: {
        'Fathima Beevi (r)':'हज़रत फ़ातिमा ज़हरा (रज़ि.)', 'Fathima Beevi':'हज़रत फ़ातिमा (रज़ि.)',
        'Khadeeja Beevi (r)':'हज़रत ख़दीजा (रज़ि.)', 'Khadeeja Beevi':'हज़रत ख़दीजा (रज़ि.)',
        'Badreengal':'अहले बद्र', 'Badar':'बद्र', 'Badr':'बद्र', 'Mamburam':'मंबुरम',
        'Imam Hasan (r)':'इमाम हसन (रज़ि.)', 'Imam Hasan':'इमाम हसन', 'Imam Husain':'इमाम हुसैन',
        'Muhyidheen Shaikh':'ग़ौस-ए-आज़म (रह.)', 'Muhyidheen':'ग़ौस पाक',
        'Rifa\'ee Shaikh':'ख़्वाजा अहमद रिफ़ाई', 'Rifa\'ee':'रिफ़ाई', 'Rifaaee':'रिफ़ाई',
        'Ajmeer Khwaja':'ख़्वाजा ग़रीब नवाज़', 'Ajmeer':'अजमेर', 'Ahlul Aba':'अहलुल अबा',
        'Tasu\'a Fast':'तासूआ रोज़ा', 'Ashura':'आशूरा', 'Nabidinam':'ईद मिलादुन्नबी', 'New Year':'नया साल',
        'Last Wednesday':'आख़िरी बुधवार', 'Eve of Jumu\'ah':'जुमेरात की रात', 'Laylatul Bara\'ath':'शबे बरात',
        'Juz 1–30 Start':'पारा 1–30 शुरू', '10 Days Adhkar & Takbeer':'10 दिनों के अज़कार व तकबीर', 'Days 1–10':'दिन 1–10',
        'Fasts':'रोज़े', 'Fast':'रोज़ा'
      },
      kn: {
        'Fathima Beevi (r)':'ಫಾತಿಮಾ ಬೀವಿ (ರ)', 'Fathima Beevi':'ಫಾತಿಮಾ ಬೀವಿ',
        'Khadeeja Beevi (r)':'ಖದೀಜಾ ಬೀವಿ (ರ)', 'Khadeeja Beevi':'ಖದೀಜಾ ಬೀವಿ',
        'Badreengal':'ಬದ್ರ್ ಶುಹದಾಗಳು', 'Badar':'ಬದ್ರ್', 'Badr':'ಬದ್ರ್', 'Mamburam':'ಮಂಬುರಂ',
        'Imam Hasan (r)':'ಇಮಾಮ್ ಹಸನ್ (ರ)', 'Imam Hasan':'ಇಮಾಮ್ ಹಸನ್', 'Imam Husain':'ಇಮಾಮ್ ಹುಸೈನ್',
        'Muhyidheen Shaikh':'ಮುಹಿಯುದ್ದೀನ್ ಶೇಖ್', 'Muhyidheen':'ಮುಹಿಯುದ್ದೀನ್',
        'Rifa\'ee Shaikh':'ರಿಫಾಯಿ ಶೇಖ್', 'Rifa\'ee':'ರಿಫಾಯಿ', 'Rifaaee':'ರಿಫಾಯಿ',
        'Ajmeer Khwaja':'ಅಜ್ಮೀರ್ ಖ್ವಾಜಾ', 'Ajmeer':'ಅಜ್ಮೀರ್', 'Ahlul Aba':'ಅಹ್ಲುಲ್ ಅಬಾ',
        'Tasu\'a Fast':'ತಾಸೂಆ ಉಪವಾಸ', 'Ashura':'ಆಶೂರಾ', 'Nabidinam':'ಮೀಲಾದುನ್ನಬಿ', 'New Year':'ಹೊಸ ವರ್ಷ',
        'Last Wednesday':'ಕೊನೆಯ ಬುಧವಾರ', 'Eve of Jumu\'ah':'ಗುರುವಾರ ರಾತ್ರಿ', 'Laylatul Bara\'ath':'ಬರಾಅತ್ ರಾತ್ರಿ',
        'Juz 1–30 Start':'ಜುಝ್ 1–30 ಆರಂಭ', '10 Days Adhkar & Takbeer':'10 ದಿನಗಳ ದಿಕ್ರ್ ಮತ್ತು ತಕ್ಬೀರ್', 'Days 1–10':'ದಿನಗಳು 1–10',
        'Fasts':'ಉಪವಾಸಗಳು', 'Fast':'ಉಪವಾಸ'
      },
      bn: {
        'Fathima Beevi (r)':'হযরত ফাতিমা (রা.)', 'Fathima Beevi':'হযরত ফাতিমা (রা.)',
        'Khadeeja Beevi (r)':'হযরত খাদীজা (রা.)', 'Khadeeja Beevi':'হযরত খাদীজা (রা.)',
        'Badreengal':'আহলে বদর', 'Badar':'বদর', 'Badr':'বদর', 'Mamburam':'মাম্বুরাম',
        'Imam Hasan (r)':'ইমাম হাসান (রা.)', 'Imam Hasan':'ইমাম হাসান', 'Imam Husain':'ইমাম হুসাইন',
        'Muhyidheen Shaikh':'বড়পীর আব্দুল কাদির জিলানী', 'Muhyidheen':'মুহীউদ্দীন',
        'Rifa\'ee Shaikh':'শায়খ আহমদ রিফায়ী', 'Rifa\'ee':'রিফায়ী', 'Rifaaee':'রিফায়ী',
        'Ajmeer Khwaja':'খাজা মঈনুদ্দীন চিশতী', 'Ajmeer':'আজমীর', 'Ahlul Aba':'আহলুল আবা',
        'Tasu\'a Fast':'তাসূআ রোযা', 'Ashura':'আশুরা', 'Nabidinam':'ঈদে মিলাদুন্নবী', 'New Year':'নববর্ষ',
        'Last Wednesday':'শেষ বুধবার', 'Eve of Jumu\'ah':'বৃহস্পতিবার রাত', 'Laylatul Bara\'ath':'শবে বরাত',
        'Juz 1–30 Start':'পারা ১–৩০ শুরু', '10 Days Adhkar & Takbeer':'১০ দিনের যিকির ও তাকবীর', 'Days 1–10':'দিন ১–১০',
        'Fasts':'রোযাসমূহ', 'Fast':'রোযা'
      },
      fa: {
        'Fathima Beevi (r)':'حضرت فاطمه زهرا (س)', 'Fathima Beevi':'حضرت فاطمه (س)',
        'Khadeeja Beevi (r)':'حضرت خدیجه کبری (س)', 'Khadeeja Beevi':'حضرت خدیجه (س)',
        'Badreengal':'شهدای بدر', 'Badar':'بدر', 'Badr':'بدر', 'Mamburam':'ممبورام',
        'Imam Hasan (r)':'امام حسن مجتبی (ع)', 'Imam Hasan':'امام حسن (ع)', 'Imam Husain':'امام حسین (ع)',
        'Muhyidheen Shaikh':'شیخ عبدالقادر گیلانی', 'Muhyidheen':'محی‌الدین',
        'Rifa\'ee Shaikh':'شیخ احمد رفاعی', 'Rifa\'ee':'رفاعی', 'Rifaaee':'رفاعی',
        'Ajmeer Khwaja':'خواجه معین‌الدین چشتی', 'Ajmeer':'اجمیر', 'Ahlul Aba':'اهل عبا',
        'Tasu\'a Fast':'روزه تاسوعا', 'Ashura':'عاشورا', 'Nabidinam':'میلاد پیامبر', 'New Year':'سال نو',
        'Last Wednesday':'آخرین چهارشنبه', 'Eve of Jumu\'ah':'شب جمعه', 'Laylatul Bara\'ath':'شب برات',
        'Juz 1–30 Start':'آغاز تلاوت اجزاء', '10 Days Adhkar & Takbeer':'اذکار دهه اول و تکبیر', 'Days 1–10':'روزهای ۱–۱۰',
        'Fasts':'روزه‌ها', 'Fast':'روزه'
      },
      zh: {
        'Fathima Beevi (r)':'法蒂玛（愿主喜悦）', 'Fathima Beevi':'法蒂玛',
        'Khadeeja Beevi (r)':'赫蒂彻（愿主喜悦）', 'Khadeeja Beevi':'赫蒂彻',
        'Badreengal':'白德尔圣门弟子', 'Badar':'白德尔', 'Badr':'白德尔', 'Mamburam':'曼布拉姆',
        'Imam Hasan (r)':'伊玛目哈桑（愿主喜悦）', 'Imam Hasan':'哈桑', 'Imam Husain':'侯赛因',
        'Muhyidheen Shaikh':'阿卜杜勒·卡迪尔·吉拉尼', 'Muhyidheen':'穆希丁',
        'Rifa\'ee Shaikh':'艾哈迈德·里法伊', 'Rifa\'ee':'里法伊', 'Rifaaee':'里法伊',
        'Ajmeer Khwaja':'阿杰梅尔圣哲', 'Ajmeer':'阿杰梅尔', 'Ahlul Aba':'圣裔',
        'Tasu\'a Fast':'阿舒拉前日斋', 'Ashura':'阿舒拉日', 'Nabidinam':'圣纪节', 'New Year':'新年',
        'Last Wednesday':'末周三', 'Eve of Jumu\'ah':'周四夜', 'Laylatul Bara\'ath':'白拉特夜',
        'Juz 1–30 Start':'30卷诵读开始', '10 Days Adhkar & Takbeer':'前十日赞词与大赞词', 'Days 1–10':'第1–10日',
        'Fasts':'斋戒', 'Fast':'斋'
      }
    };

    let out = str;
    const pMap = P_TERMS[lang];
    if (pMap) {
      Object.keys(pMap).forEach(k => {
        if (out.includes(k)) out = out.split(k).join(pMap[k]);
      });
    }
    if (out.includes('Aand')) out = out.replace(/Aand/g, typeof c.aand === 'function' ? c.aand('') : c.aand);
    if (out.includes('Moulid')) out = out.replace(/Moulid/g, typeof c.moulid === 'function' ? c.moulid('') : c.moulid);
    if (out.includes('Ramadan')) out = out.replace(/Ramadan/g, c.ramBadge);
    if (out.includes('Tarawih')) out = out.replace(/Tarawih/g, c.tarawih);
    if (out.includes('Zakat al-Fitr')) out = out.replace(/Zakat al-Fitr/g, c.zakat);
    if (out.includes('Eid al-Fitr')) out = out.replace(/Eid al-Fitr/g, c.eidFitr);
    if (out.includes('Eid al-Adha')) out = out.replace(/Eid al-Adha/g, c.eidAdha);
    if (out.includes('Laylatul Qadr')) out = out.replace(/Laylatul Qadr/g, c.laylat);
    if (out.includes('Jumu\'ah')) out = out.replace(/Jumu'ah/g, c.jumuah);
    if (out.includes('Friday')) out = out.replace(/Friday/g, c.jumuah);
    if (out.includes('Arafah') || out.includes('Arafa')) out = out.replace(/Arafah?/g, c.arafah);
    if (out.includes('Bara\'ath') || out.includes('Baraath')) out = out.replace(/Bara'?ath/g, c.baraath);
    if (out.includes('Isra & Miraj') || out.includes('Isra Wal Miraj')) out = out.replace(/Isra (?:&|Wal) Miraj/g, c.miraj);

    const GLOSSARY_13 = {
      'Mawlid al-Nabi ﷺ': { ar:'المولد النبوي الشريف ﷺ', ta:'நபி (ஸல்) அவர்களின் பிறந்த தினம்', hi:'मीलाद-उन-नबी ﷺ', kn:'ಮೀಲಾದ್ ಉನ್ ನಬಿ ﷺ', bn:'ঈদে মিলাদুন্নবী ﷺ', id:'Maulid Nabi ﷺ', ms:'Maulidur Rasul ﷺ', tr:'Mevlid-i Nebi ﷺ', fa:'میلاد پیامبر اکرم ﷺ', fr:'Mawlid al-Nabi ﷺ', es:'Mawlid al-Nabi ﷺ', zh:'圣纪节 ﷺ', la:'Nativitas Prophetae ﷺ' },
      'People of Badr': { ar:'أهل بدر رضي الله عنهم', ta:'பத்ர் ஸஹாபாக்கள்', hi:'अस्हाबे बद्र', kn:'ಬದ್ರ್ ಸಹಾಬಿಗಳು', bn:'বদরের সাহাবীগণ', id:'Ahli Badr', ms:'Ahli Badar', tr:'Bedir Ashabı', fa:'اصحاب بدر', fr:'Compagnons de Badr', es:'Compañeros de Badr', zh:'白德尔圣门弟子', la:'Socii Badr' },
      'Mamburam Thangal': { ar:'القطب الممبورامي', ta:'மம்புரம் தங்கள்', hi:'मम्बुरम तंगल', kn:'ಮಂಬುರಂ ತಂಗಳ್', bn:'মাম্বুরম থাঙ্গল', id:'Sayyid Alawi Mamburam', ms:'Sayyid Alawi Mamburam', tr:'Mamburam Şeyhi', fa:'سید علوی ممبورام', fr:'Mamburam Thangal', es:'Mamburam Thangal', zh:'曼布拉姆长老', la:'Mamburam Thangal' },
      'Shaikh Abdul Qadir Jilani': { ar:'الشيخ عبد القادر الجيلاني', ta:'ஷெய்க் அப்துல் காதிர் ஜீலானி', hi:'शैख़ अब्दुल क़ादिर जीलानी', kn:'ಶೈಖ್ ಅಬ್ದುಲ್ ಖಾದಿರ್ ಜೀಲಾನಿ', bn:'শাইখ আব্দুল কাদের জিলানী', id:'Syekh Abdul Qadir al-Jailani', ms:'Syeikh Abdul Qadir al-Jailani', tr:'Abdülkadir Geylani', fa:'شیخ عبدالقادر گیلانی', fr:'Cheikh Abd al-Qadir al-Jilani', es:'Sheij Abdul Qadir al-Yilani', zh:'阿卜杜勒·卡迪尔·吉拉尼', la:'Shaikh Abdul Qadir Jilani' },
      'Shaikh Ahmad Rifa\'ee': { ar:'الشيخ أحمد الرفاعي', ta:'ஷெய்க் அஹ்மத் ரிஃபாயி', hi:'शैख़ अहमद रिफ़ाई', kn:'ಶೈಖ್ ಅಹ್ಮದ್ ರಿಫಾಯಿ', bn:'শাইখ আহমদ রিফায়ী', id:'Syekh Ahmad ar-Rifa\'i', ms:'Syeikh Ahmad ar-Rifa\'i', tr:'Ahmed er-Rifai', fa:'شیخ احمد رفاعی', fr:'Cheikh Ahmad ar-Rifa\'i', es:'Sheij Ahmad ar-Rifa\'i', zh:'艾哈迈德·里法伊', la:'Shaikh Ahmad Rifaee' },
      'Khwaja Mu\'inuddin Chishti': { ar:'الخواجة معين الدين الجشتي', ta:'கவாஜா முயீனுத்தீன் சிஷ்தி', hi:'ख़्वाजा मुईनुद्दीन चिश्ती', kn:'ಖ್ವಾಜಾ ಮುಈನುದ್ದೀನ್ ಚಿಶ್ತಿ', bn:'খাজা মঈনুদ্দীন চিশতী', id:'Khwaja Mu\'inuddin Chishti', ms:'Khwaja Mu\'inuddin Chishti', tr:'Hâce Muînüddin Çiştî', fa:'خواجه معین‌الدین چشتی', fr:'Khwaja Mu\'inuddin Chishti', es:'Khwaja Mu\'inuddin Chishti', zh:'穆伊努丁·奇什蒂', la:'Khwaja Muinuddin Chishti' },
      'Sayyidah Fathima (r)': { ar:'السيدة فاطمة الزهراء رضي الله عنها', ta:'அன்னை ஃபாத்திமா (ரலி)', hi:'सय्यदा फ़ातिमा (रज़ि.)', kn:'ಸಯ್ಯಿದಾ ಫಾತಿಮಾ (ರ)', bn:'সায়্যিদা ফাতিমা (রা.)', id:'Sayyidah Fatimah (r)', ms:'Sayyidatina Fatimah (r)', tr:'Hz. Fatıma (r.a)', fa:'حضرت فاطمه زهرا (س)', fr:'Sayyidah Fatimah (r)', es:'Sayyidah Fátima (r)', zh:'法蒂玛（愿主喜悦）', la:'Sayyidah Fatima (r)' },
      'Sayyidah Khadeeja (r)': { ar:'السيدة خديجة الكبرى رضي الله عنها', ta:'அன்னை கதீஜா (ரலி)', hi:'सय्यदा ख़दीजा (रज़ि.)', kn:'ಸಯ್ಯಿದಾ ಖದೀಜಾ (ರ)', bn:'সায়্যিদা খাদিজা (রা.)', id:'Sayyidah Khadijah (r)', ms:'Sayyidatina Khadijah (r)', tr:'Hz. Hatice (r.a)', fa:'حضرت خدیجه کبری (س)', fr:'Sayyidah Khadijah (r)', es:'Sayyidah Jadiya (r)', zh:'赫蒂彻（愿主喜悦）', la:'Sayyidah Khadija (r)' },
      'Start of Rajab': { ar:'غرة شهر رجب', ta:'ரஜப் மாத ஆரம்பம்', hi:'रजब महीने की शुरुआत', kn:'ರಜಬ್ ತಿಂಗಳ ಆರಂಭ', bn:'রজব মাসের শুরু', id:'Awal Bulan Rajab', ms:'Awal Bulan Rejab', tr:'Recep Ayının Başlangıcı', fa:'آغاز ماه رجب', fr:'Début de Rajab', es:'Inicio de Rayab', zh:'赖哲卜月伊始', la:'Initium Rajab' },
      'Start of Sha\'ban': { ar:'غرة شهر شعبان', ta:'ஷஃபான் மாத ஆரம்பம்', hi:'शाबान महीने की शुरुआत', kn:'ಶಅಬಾನ್ ತಿಂಗಳ ಆರಂಭ', bn:'শাবান মাসের শুরু', id:'Awal Bulan Sya\'ban', ms:'Awal Bulan Syaaban', tr:'Şaban Ayının Başlangıcı', fa:'آغاز ماه شعبان', fr:'Début de Cha\'ban', es:'Inicio de Sha\'ban', zh:'舍尔邦月伊始', la:'Initium Shaban' },
      'Laylat al-Bara\'ah Fast': { ar:'صيام النصف من شعبان', ta:'பராஅத் இரவு & நோன்பு', hi:'शबे बरात का रोज़ा', kn:'ಬರಾಅತ್ ರಾತ್ರಿ ಮತ್ತು ಉಪವಾಸ', bn:'শবে বরাতের রোযা', id:'Puasa Nisfu Sya\'ban', ms:'Puasa Nisfu Syaaban', tr:'Berat Kandili ve Orucu', fa:'روزه نیمه شعبان', fr:'Jeûne de la Nuit du Pardon', es:'Ayuno de Laylat al-Bara\'ah', zh:'白拉特夜与斋戒', la:'Ieiunium Baraah' },
      'Witr Qunut Begins': { ar:'بدء قنوت الوتر', ta:'வித்ர் குனூத் ஆரம்பம்', hi:'वित्र क़ुनूत की शुरुआत', kn:'ವಿತ್ರ್ ಕುನೂತ್ ಆರಂಭ', bn:'বিতরের কুনূত শুরু', id:'Awal Qunut Witir', ms:'Bermula Qunut Witir', tr:'Vitir Kunutu Başlangıcı', fa:'آغاز قنوت وتر', fr:'Début du Qunut du Witr', es:'Inicio del Qunut del Witr', zh:'奇数拜古努特开始', la:'Initium Qunut Witr' },
      'Conquest of Makkah': { ar:'فتح مكة المكرمة', ta:'மக்கா வெற்றி தினம்', hi:'फ़तह मक्का', kn:'ಮಕ್ಕಾ ವಿಜಯ', bn:'মক্কা বিজয়', id:'Fathu Makkah', ms:'Pembukaan Kota Mekah', tr:'Mekke\'nin Fethi', fa:'فتح مکه', fr:'Conquête de La Mecque', es:'Conquista de La Meca', zh:'光复麦加', la:'Victoria Meccae' },
      'Imam Ali (r) & Odd Nights Begin': { ar:'ذكرى الإمام علي (ر) وبداية الليالي الوترية', ta:'இமாம் அலி (ரலி) & ஒற்றை இரவுகள் ஆரம்பம்', hi:'इमाम अली (रज़ि.) व ताक़ रातों की शुरुआत', kn:'ಇಮಾಮ್ ಅಲಿ (ರ) ಮತ್ತು ಬೆಸ ರಾತ್ರಿಗಳ ಆರಂಭ', bn:'ইমাম আলী (রা.) ও বেজোড় রাত শুরু', id:'Wafat Imam Ali (r) & Awal Malam Ganjil', ms:'Imam Ali (r) & Bermula Malam Ganjil', tr:'Hz. Ali (r.a) ve Tek Geceler Başlangıcı', fa:'شهادت امام علی (ع) و آغاز شب‌های فرد', fr:'Imam Ali (r) & Début des Nuits Impaires', es:'Imam Ali (r) e Inicio de Noches Impares', zh:'阿里（愿主喜悦）与单数夜开始', la:'Imam Ali (r) et Initium Noctium Imparium' },
      'Laylat al-Qadr & Khatmul Quran': { ar:'ليلة القدر وختم القرآن', ta:'லைலத்துல் கத்ர் & கத்முல் குர்ஆன்', hi:'लैलतुल क़द्र व ख़त्मे क़ुरआन', kn:'ಲೈಲತುಲ್ ಖದ್ರ್ ಮತ್ತು ಖತ್ಮುಲ್ ಕುರ್‌ಆನ್', bn:'লাইলাতুল কদর ও খতমে কুরআন', id:'Lailatul Qadar & Khatam Al-Qur\'an', ms:'Lailatul Qadar & Khatam Al-Quran', tr:'Kadir Gecesi ve Hatm-i Şerif', fa:'شب قدر و ختم قرآن', fr:'Nuit du Destin & Clôture du Coran', es:'Noche del Destino y Cierre del Corán', zh:'盖德尔夜与诵毕古兰经', la:'Noctis Potestatis et Khatmul Quran' },
      'Days of Tashriq Takbeer': { ar:'تكبيرات أيام التشريق', ta:'அய்யாமுத் தஷ்ரீக் தக்பீர்', hi:'अय्यामे तशरीक़ की तकबीर', kn:'ಅಯ್ಯಾಮುತ್ ತಶ್ರೀಖ್ ತಕ್ಬೀರ್', bn:'আইয়ামে তাশরীকের তাকবীর', id:'Takbir Hari Tasyrik', ms:'Takbir Hari Tasyrik', tr:'Teşrik Tekbirleri', fa:'تکبیرات ایام تشریق', fr:'Takbir des Jours de Tachriq', es:'Takbir de los Días de Tashriq', zh:'晒肉日大赞词', la:'Takbeer Dierum Tashriq' },
      'Hijri Year-End Dua': { ar:'دعاء آخر العام الهجري', ta:'ஹிஜ்ரி ஆண்டு இறுதி துஆ', hi:'हिजरी साल के आख़िर की दुआ', kn:'ಹಿಜರಿ ವರ್ಷಾಂತ್ಯ ದುಆ', bn:'হিজরি বর্ষশেষের দুআ', id:'Doa Akhir Tahun Hijriah', ms:'Doa Akhir Tahun Hijrah', tr:'Hicri Yıl Sonu Duası', fa:'دعای پایان سال هجری', fr:'Doua de fin d\'année hégirienne', es:'Súplica de fin de año hégira', zh:'伊历年末祈祷', la:'Preces Finis Anni Hijri' },
      'Dhul Hijjah Fasts': { ar:'صيام العشر من ذي الحجة', ta:'துல் ஹிஜ்ஜா நோன்புகள்', hi:'ज़ुल हिज्जा के रोज़े', kn:'ದುಲ್ ಹಿಜ್ಜಾ ಉಪವಾಸಗಳು', bn:'জিলহজের রোযাসমূহ', id:'Puasa Awal Dzulhijjah', ms:'Puasa Awal Zulhijjah', tr:'Zilhicce Oruçları', fa:'روزه‌های دهه ذیحجه', fr:'Jeûnes de Dhul Hijjah', es:'Ayunos de Dhul Hiyyah', zh:'伊历十二月斋戒', la:'Ieiunia Dhul Hijjah' },
      'Commemoration': { ar:'ذكرى', ta:'நினைவு தினம்', hi:'यादगार / उर्स', kn:'ಸ್ಮರಣೆ', bn:'স্মরণ', id:'Haul / Peringatan', ms:'Haul / Peringatan', tr:'Anma Günü', fa:'یادبود', fr:'Commémoration', es:'Conmemoración', zh:'纪念日', la:'Commemoratio' },
      'Mawlid': { ar:'مولد', ta:'மௌலித்', hi:'मौलुद', kn:'ಮೌಲಿದ್', bn:'মৌলুদ', id:'Maulid', ms:'Maulid', tr:'Mevlid', fa:'مولودیه', fr:'Mawlid', es:'Mawlid', zh:'圣纪颂', la:'Mawlid' }
    };
    Object.keys(GLOSSARY_13).forEach(k => {
      if (out.includes(k) && GLOSSARY_13[k][lang]) {
        out = out.split(k).join(GLOSSARY_13[k][lang]);
      }
    });

    const hmEn = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Sha\'ban', 'Ramadan', 'Shawwal', 'Dhul Qa\'dah', 'Dhul Hijjah'];
    const hmLocal = (typeof HIJRI_MONTHS_I18N !== 'undefined' && HIJRI_MONTHS_I18N[lang]) ? HIJRI_MONTHS_I18N[lang] : null;
    if (hmLocal) {
      hmEn.forEach((mName, idx) => { out = out.replace(new RegExp('\\b' + mName.replace("'", "\\'") + '\\b', 'g'), hmLocal[idx + 1] || mName); });
    }
    return out;
  };
  if (typeof localizeOccasionText !== 'undefined') {
    localizeOccasionText = window.localizeOccasionText;
  }
  const ABOUT_I18N = {"ar":{"sub":"دليل واضح لكل ميزة وأيقونة واختصار","sHome":"١. الصفحة الرئيسية واليوميات","sRem":"٢. التذكير (الصلوات وهدف القرآن)","sReader":"٣. شريط القراءة (داخل أي ملف)","sTools":"٤. الأدوات وأقسام المكتبة","sGestures":"٥. اختصارات اللمس السريعة","sSettings":"٦. القائمة والإعدادات (⋮)","hHeroT":"بطاقة اليوم والتاريخ الهجري","hHeroD":"تعرض التاريخ الهجري والوقت الحالي للصلاة والعد التنازلي للأذان القادم ومناسبة اليوم. اضغط لفتح الإشعارات.","hContT":"القرآن — متابعة القراءة","hContD":"تفتح آخر سورة وآية قرأتها من القرآن الكريم فقط؛ لا تحفظ الكتب أو الملفات الأخرى.","hFavT":"المفضلة","hFavD":"تعرض الملفات والكتب والسور التي حفظتها بزر القلب أو بالضغط المطوّل لمدة ثانيتين.","hBellT":"الإشعارات","hBellD":"يعرض ما يُقرأ في كل يوم ووقت صلاة من الأذكار والصلوات والسور وراتب الحداد، إضافة إلى صيام السنة والمناسبات الإسلامية وأيام الحول والأحداث التاريخية.","hSearchT":"البحث","hSearchD":"ابحث بأي من اللغات الـ15. اكتب 1:5 للانتقال مباشرة إلى السورة 1 والآية 5. اكتب juz لعرض الأجزاء.","rTableT":"جدول الصلوات والقضاء والسنة","rTableD":"يعرض الصلوات الخمس وأوقات القضاء إضافة إلى الضحى والتراويح. يومض صف الصلاة الحالية بالأحمر الراجبي مع بقاء النص واضحاً. اضغط الجدول لتحديث الأوقات.","rAlarmT":"منبّه الأذان ورؤية الهلال","rAlarmD":"اختر الصلوات التي يرن فيها الأذان وفعّل منبه رؤية الهلال. يفحص بيانات القمر ليلتي 29 و30 من المغرب حتى ساعة ونصف بعده.","rQuranT":"هدف القرآن اليومي / لكل وقت","rQuranD":"فعّل المفتاح الأيسر لإنشاء صفحات قراءة يومية أو لكل صلاة. اضغط أيقونة المنزلقات بجانبه للتعديل أو إعادة الضبط.","rPrayT":"متابع إتمام الصلاة","rPrayD":"فعّل المفتاح الأيمن. بعد كل أذان تظهر بطاقة — ضع علامة صح بعد الصلاة، وإلا تُحسب قضاءً.","rdBackT":"الرجوع (<)","rdBackD":"اضغط < أو استخدم زر أو إيماءة الرجوع بالهاتف لإغلاق أي نافذة أو بحث أو صفحة قراءة.","rdFavT":"المفضلة","rdFavD":"اضغط أيقونة القلب في الشريط العلوي لحفظ الملف أو السورة الحالية أو إزالتها من المفضلة.","rdShareT":"مشاركة","rdShareD":"اضغط أيقونة المشاركة لنسخ النص الحالي أو إرساله.","rdQuranT":"تنسيق القرآن (داخل السورة فقط)","rdQuranD":"يظهر داخل السورة فقط: بدّل بين خط الأندلس ومصحف المدينة، وعرض آية بآية أو المصحف المتصل، والسماكة والإطار وأزرار - / +.","rdFontT":"النص والتنسيق (T)","rdFontD":"غيّر حجم الخط والسماكة والإطار واللون والخلفية. ومن نمط خطوط الأبيات/القصائد عدّل ألوانها وسماكتها (يظهر عند تفعيل تحسين الملفات).","rdScrollT":"التمرير التلقائي والتظليل","rdScrollD":"اضغط مرة لفتح الشريط السفلي: تشغيل/إيقاف، وضع التمرير أو التظليل بالكلمة، وشريط السرعة (0-250 px/s). اضغط 5s على الأيقونة العلوية للتبديل.","rdPillT":"حبّة العلامة المرجعية","rdPillD":"تعمل مثل وضع فاصل في كتاب ورقي. اضغط 3 مرات وأمسك الضغط الثالث (0.75s) لوضعها أو نقلها على أي سطر. اضغط الزر البيضاوي العلوي للقفز إليها، أو أمسكه 3s لإزالتها والعودة للأعلى. وأمسك الحبة العائمة نفسها 3s لإزالتها فقط.","rdNextT":"السورة التالية","rdNextD":"في نهاية السورة اضغط الزر بالأسفل لفتح السورة التالية أو إنهاء هدف القرآن الحالي.","tQiblaT":"بوصلة القبلة","tQiblaD":"أدر هاتفك حتى تشير الإبرة إلى الكعبة. تعتمد على حساس البوصلة مع بدائل المشي بـGPS واتجاه الشمس والوضع اليدوي. عند المحاذاة تهتز وتعرض محاذاة القبلة.","tTasbihT":"عدّاد التسبيح","tTasbihD":"اختر هدفاً (من 3 إلى ما لا نهاية)، واضغط الدائرة أو أزرار الصوت بالهاتف للعد، وأضف ذكرك الخاص أو اضبط تذكيراً أو أعد الضبط.","tDoubtT":"دليل الأسئلة والبرومبت","tDoubtD":"سجّل الدخول ببريدك الإلكتروني هناك للاستفسار وفهم المسائل الخلافية مثل السنّة والوهابية والإلحاد وغيرها.","tLibT":"أقسام المكتبة","tLibD":"القرآن والتذكير والأذكار والدعاء والصلوات والموالد والأبيات والقصائد والمالاباتو والرواتب وأخرى (بما فيها الحج والعمرة) ودليل الأسئلة وبوصلة القبلة.","g1K":"قرص بإصبعين","g1V":"تكبير أو تصغير حجم الخط في كل مكان — الرئيسية والقرآن والكتب وملفات PDF (حتى 150%)","g2K":"اضغط 3 مرات","g2V":"فتح الشريط / تشغيل أو إيقاف التمرير","g3K":"3 نقرات + ضغط 0.75s","g3V":"وضع أو نقل حبة العلامة","g4K":"ضغط 2s على كلمة (تظليل)","g4V":"نقل التظليل مباشرة إلى الكلمة","g5K":"ضغط 3s على الحبة / الأيقونة","g5V":"إزالة حبة العلامة المرجعية","g6K":"ضغط 5s على أيقونة التمرير","g6V":"التبديل بين التمرير والتظليل","g7K":"ضغط 2s على عنصر","g7V":"إضافة أو إزالة من المفضلة","g8K":"أزرار الصوت","g8V":"العد في عدّاد التسبيح","g9K":"رجوع / سحب","g9V":"إغلاق النافذة أو العودة للخلف","stSetT":"الإعدادات","stSetD":"افتحها من قائمة ⋮: بدّل بين 15 لغة، الوضع الفاتح أو الداكن، حجم الواجهة (حتى 150%)، التكبير بالقرص، ومفتاح السماح بالحذف.","stUpT":"رفع الملفات","stUpD":"افتحه من قائمة ⋮ لإضافة ملفات PDF أو DOCX أو TXT الخاصة بك مباشرة إلى التطبيق.","stPermT":"الأذونات","stPermD":"إذا كان إذن الموقع أو المنبه أو الإشعارات مغلقاً عند الحاجة، تظهر رسالة صغيرة ترشدك لتفعيله.","stLinksT":"روابط التطبيق (شاشة الخروج)","stLinksD":"في شاشة الخروج اضغط Android أو iOS لفتح صفحة GitHub في متصفحك الخارجي.","as1T":"تشغيل / إيقاف","as1D":"لبدء أو إيقاف التمرير أو التظليل.","as2T":"تبديل الوضع","as2D":"يبدّل بين الأوضاع الـ4 أدناه (مخفي في ملفات PDF).","as3T":"شريط السرعة","as3D":"اسحب يميناً أو يساراً لتغيير السرعة (0-250 px/s).","as4T":"إغلاق","as4D":"لإخفاء شريط التحكم السفلي.","favPairD":"قلب مفرغ = غير محفوظ • قلب أحمر ممتلئ = محفوظ في المفضلة.","bp1T":"الزر البيضاوي العلوي (في شريط القراءة)","bp1D":"اضغط للقفز إلى حبة العلامة المحفوظة. اضغط 3s لإزالتها والعودة للأعلى.","bp2T":"الحبة الزجاجية العائمة (على سطر الملف)","bp2D":"تعمل مثل وضع فاصل في كتاب حقيقي وتبقى على السطر الذي توقفت عنده. اضغط 3 مرات وأمسك الضغط الثالث (0.75s) لوضعها أو نقلها. أمسك الحبة نفسها 3s لإزالتها.","asTopD":"أيقونة الشريط العلوي تتبدل بين التمرير والتظليل. اضغط مرة لفتح الشريط السفلي:","amNote":"أوضاع القراءة الـ4 (اضغط زر الوضع / أو أمسك 5s)","am1T":"1. التمرير التلقائي (px/s)","am1D":"تمرير سلس ومستمر للصفحة. يظهر الرمز ⇃ في الأعلى والأسفل.","am2T":"2. كلمة بكلمة (WPM)","am2D":"مؤشر زجاجي يقفز كلمة بكلمة. يظهر رمز القلم المضيء.","am3T":"3. التدفق الانسيابي (WPM)","am3D":"شريط زجاجي ينساب بسلاسة عبر السطر. يظهر رمز القلم المضيء.","am4T":"4. التظليل الملون (WPM)","am4D":"تظليل لوني ناعم للفقرة والكلمة (الألوان من زر T / تنسيق القرآن). يظهر رمز القلم المضيء.","nb1T":"حفظ المحادثة في المفضلة","nb1D":"يحفظ المحادثة كملف Word (.doc) مباشرة في المفضلة (يسألك إن كنت تريد تضمين أسئلتك).","nb2T":"الحصول على الردود بلغتك","nb2D":"اضغط أيقونة الإعدادات هذه واختر لغتك (Output language) لتحصل على الإجابات بها.","nb3T":"حذف سجل المحادثة","nb3D":"اضغط ⋮ لمزيد من الخيارات بما فيها حذف سجل المحادثة.","nb4T":"إعادة التحميل والتمرير التلقائي","nb4D":"لإعادة تحميل الصفحة أو تشغيل/إيقاف التمرير داخل NotebookLM."}};
  window.aboutTx = function (mlText, enText, key) {
    const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'ml';
    if (lang === 'ml') return mlText;
    if (lang === 'en') return enText;
    const ab = (ABOUT_I18N[lang] || (window._ABOUT_I18N_DYNAMIC && window._ABOUT_I18N_DYNAMIC[lang])); return (ab && ab[key]) || enText;
  };

  const UI_DEEP = {"ar":{"searchFav":"ابحث في المفضلة...","notifBtn":"التنبيهات","calligFont":"الخط العربي","viewLayout":"نمط العرض","fontSize":"حجم الخط","textBold":"سماكة الخط","strokeWidth":"سماكة الإطار","fontColor":"لون الخط","strokeColor":"لون الإطار","paperTheme":"لون الخلفية","guided":"المتابعة الموجهة","liquidGlass":"زجاج سائل","colorTint":"تمييز لوني","fluidFlow":"انسياب سائل","wordByWord":"كلمة بكلمة","ayahHl":"تمييز الآية والشفافية","wordHl":"لون متابعة الكلمة","resetDef":"استعادة الافتراضي","readerDisplay":"الخط والعرض","lineSpacing":"تباعد الأسطر","textColor":"لون النص","liveGps":"GPS مباشر","sun":"الشمس","magActive":"البوصلة المغناطيسية نشطة","gpsWalk":"مسار المشي GPS","manualRot":"تدوير يدوي","alignSun":"قم بالمحاذاة مع الشمس","connecting":"جاري الاتصال بالمستشعرات وGPS...","sndVib":"صوت واهتزاز","vibOnly":"اهتزاز فقط","silent":"صامت","turnR":"اتجه {n}° يميناً","turnL":"اتجه {n}° يساراً","goNextSurah":"الانتقال إلى السورة التالية"}};
  window.uiTx = function (mlText, enText, key, vars) {
    const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'ml';
    let s = (lang === 'ml') ? mlText : ((lang === 'en') ? enText : (((UI_DEEP[lang] || (window._UI_DEEP_DYNAMIC && window._UI_DEEP_DYNAMIC[lang])) || {})[key] || enText));
    if (vars) Object.keys(vars).forEach(k => { s = s.replace(`{${k}}`, vars[k]); });
    return s;
  };
})();

window._EXTRA_NOTIF_I18N = {
  ml: {
    ayyam_b: "അയ്യാമുൽ ബീള് • സുന്നത്ത് നോമ്പ്", ayyam_t: "അയ്യാമുൽ ബീള് സുന്നത്ത് നോമ്പ്", ayyam_d: "എല്ലാ ഹിജ്‌റ മാസവും 13, 14, 15 തീയതികളിൽ നോമ്പനുഷ്ഠിക്കുന്നത് ശ്രേഷ്ഠമായ സുന്നത്താണ്.",
    fath_b: "20 റമളാൻ • ചരിത്ര ദിനം", fath_t: "ഫത്ഹു മക്ക (മക്ക വിജയം - ഹി. 8)", fath_d: "നബി (സ) യും സ്വഹാബികളും മക്ക വിജയിച്ച ചരിത്രപ്രസിദ്ധമായ ദിനം; ദിക്റും ശുക്‌റും ദുആയും വർധിപ്പിക്കുക.",
    uhud_b: "7 ശവ്വാൽ • ചരിത്ര ദിനം", uhud_t: "ഉഹ്ദ് യുദ്ധ സ്മരണ (ഹി. 3)", uhud_d: "ശുഹദാഉൽ ഉഹ്ദിനെ സ്മരിക്കുകയും അവർക്കായി ദുആ ചെയ്യുകയും ചെയ്യുക.",
    qadr_b: "27-ാം രാവ് • ലൈലത്തുൽ ഖദ്ർ", qadr_t: "ലൈലത്തുൽ ഖദ്ർ പ്രതീക്ഷിത രാവ്", qadr_d: "ആയിരം മാസങ്ങളേക്കാൾ ഉത്തമമായ രാവ്; ഖുർആൻ പാരായണം, ദിക്ർ, സ്വലാത്ത്, ദുആ എന്നിവ വർധിപ്പിക്കുക.",
    wird_m_b: "പ്രഭാത വിർദ്", wird_m_t: "വിർദുൽ ലത്വീഫ് (ഇമാം ഹദ്ദാദ്)", wird_m_d: "രാവിലത്തെ സംരക്ഷണത്തിനും ബറക്കത്തിനും വിർദുൽ ലത്വീഫ് ചൊല്ലുക.",
    wird_e_b: "സായാഹ്ന വിർദ്", wird_e_t: "വിർദുൽ ലത്വീഫ് & റാത്തീബുൽ അത്താസ്", wird_e_d: "മഗ്‌രിബിന് ശേഷം വിർദുൽ ലത്വീഫ് അല്ലെങ്കിൽ റാത്തീബുൽ അത്താസ് ചൊല്ലുക.",
    allDay: "ഇന്ന് മുഴുവൻ"
  },
  en: {
    ayyam_b: "Ayyam al-Beed • Sunnah Fast", ayyam_t: "White Days Sunnah Fasting", ayyam_d: "Fasting on the 13th, 14th, and 15th of every Hijri month (Ayyam al-Beed) is a cherished Sunnah.",
    fath_b: "20 Ramadan • Islamic History", fath_t: "Fath Makkah — Conquest of Makkah (8 AH)", fath_d: "Historic day of the Conquest of Makkah in 8 AH; increase gratitude, Dikr, and Dua.",
    uhud_b: "7 Shawwal • Islamic History", uhud_t: "Remembrance of Uhud (3 AH)", uhud_d: "Remember the martyrs of Uhud (Shuhada al-Uhud) and make Dua for them.",
    qadr_b: "27th Night • Laylat al-Qadr", qadr_t: "Night of Power (Laylat al-Qadr)", qadr_d: "Better than a thousand months; increase Quran recitation, Dikr, Salawat, and Dua.",
    wird_m_b: "Morning Wird", wird_m_t: "Wird al-Latif (Imam al-Haddad)", wird_m_d: "Recite Wird al-Latif this morning for protection and blessings.",
    wird_e_b: "Evening Wird", wird_e_t: "Wird al-Latif & Ratib al-Attas", wird_e_d: "Recite Wird al-Latif or Ratib al-Attas after Maghrib.",
    allDay: "All day today"
  },
  ar: {
    ayyam_b: "أيام البيض • صيام سنة", ayyam_t: "صيام أيام البيض (١٣، ١٤، ١٥)", ayyam_d: "صيام الثالث عشر والرابع عشر والخامس عشر من كل شهر هجري سنة مؤكدة.",
    fath_b: "٢٠ رمضان • تاريخ إسلامي", fath_t: "فتح مكة المكرمة (٨ هـ)", fath_d: "ذكرى فتح مكة العظيم؛ أكثر من الشكر والذكر والدعاء.",
    uhud_b: "٧ شوال • تاريخ إسلامي", uhud_t: "ذكرى غزوة أحد (٣ هـ)", uhud_d: "تذكر شهداء أحد وأكثر من الدعاء لهم بالرحمة والمغفرة.",
    qadr_b: "ليلة ٢٧ • ليلة القدر", qadr_t: "ليلة القدر المباركة", qadr_d: "خير من ألف شهر؛ أكثر من تلاوة القرآن والذكر والصلاة والدعاء.",
    wird_m_b: "ورد الصباح", wird_m_t: "الورد اللطيف (الإمام الحداد)", wird_m_d: "اقرأ الورد اللطيف في الصباح للحفظ والبركة.",
    wird_e_b: "ورد المساء", wird_e_t: "الورد اللطيف وراتب العطاس", wird_e_d: "اقرأ الورد اللطيف أو راتب العطاس بعد المغرب.",
    allDay: "طوال اليوم"
  },
  ta: {
    ayyam_b: "அய்யாமுல் பீழ் • சுன்னத் நோன்பு", ayyam_t: "வெள்ளை நாட்கள் சுன்னத் நோன்பு", ayyam_d: "ஒவ்வொரு ஹிஜ்ரி மாதமும் 13, 14, 15 தேதிகளில் நோன்பு வைப்பது சிறந்த சுன்னத்தாகும்.",
    fath_b: "20 ரமலான் • வரலாற்று நாள்", fath_t: "ஃபத்ஹ் மக்கா (மக்கா வெற்றி - ஹி. 8)", fath_d: "மக்கா வெற்றி நாளில் திக்ர், நன்றி மற்றும் துஆவை அதிகப்படுத்துங்கள்.",
    uhud_b: "7 ஷவ்வால் • வரலாற்று நாள்", uhud_t: "உஹத் போர் நினைவு (ஹி. 3)", uhud_d: "உஹத் தியாகிகளை நினைவு கூர்ந்து அவர்களுக்காக துஆ செய்யுங்கள்.",
    qadr_b: "27-ம் இரவு • லைலத்துல் கத்ர்", qadr_t: "லைலத்துல் கத்ர் இரவு", qadr_d: "ஆயிரம் மாதங்களை விட சிறந்தது; குர்ஆன், திக்ர், ஸலவாத் மற்றும் துஆவை அதிகப்படுத்துங்கள்.",
    wird_m_b: "காலை விர்து", wird_m_t: "விர்துல் லத்தீப் (இமாம் ஹத்தாத்)", wird_m_d: "பாதுகாப்பு மற்றும் பரக்கத்திற்காக காலையில் விர்துல் லத்தீப் ஓதுங்கள்.",
    wird_e_b: "மாலை விர்து", wird_e_t: "விர்துல் லத்தீப் & ராத்திபுல் அத்தாஸ்", wird_e_d: "மக்ரிபிற்கு பிறகு விர்துல் லத்தீப் அல்லது ராத்திபுல் அத்தாஸ் ஓதுங்கள்.",
    allDay: "இன்று முழுவதும்"
  },
  hi: {
    ayyam_b: "अय्यामुल बीज़ • सुन्नत रोज़ा", ayyam_t: "अय्यामुल बीज़ (13, 14, 15) सुन्नत रोज़ा", ayyam_d: "हर हिजरी महीने की 13, 14 और 15 तारीख को रोज़ा रखना सुन्नत है।",
    fath_b: "20 रमज़ान • इस्लामी इतिहास", fath_t: "फ़तह मक्का (8 हिजरी)", fath_d: "मक्का की फ़तह का मुबारक दिन; शुक्र, ज़िक्र और दुआ बढ़ाएं।",
    uhud_b: "7 शव्वाल • इस्लामी इतिहास", uhud_t: "उहुद की याद (3 हिजरी)", uhud_d: "शुहदा-ए-उहुद को याद करें और उनके लिए दुआ करें।",
    qadr_b: "27वीं शब • शब-ए-क़द्र", qadr_t: "लैलतुल क़द्र (शब-ए-क़द्र)", qadr_d: "हज़ार महीनों से बेहतर रात; क़ुरआन, ज़िक्र, दुरूद और दुआ बढ़ाएं।",
    wird_m_b: "सुबह का विर्द", wird_m_t: "विर्दुल लतीफ़ (इमाम हद्दाद)", wird_m_d: "हिफ़ाज़त और बरकत के लिए सुबह विर्दुल लतीफ़ पढ़ें।",
    wird_e_b: "शाम का विर्द", wird_e_t: "विर्दुल लतीफ़ व रातिबुल अत्तास", wird_e_d: "मग़रिब के बाद विर्दुल लतीफ़ या रातिबुल अत्तास पढ़ें।",
    allDay: "आज पूरे दिन"
  },
  kn: {
    ayyam_b: "ಅಯ್ಯಾಮುಲ್ ಬೀದ್ • ಸುನ್ನತ್ ಉಪವಾಸ", ayyam_t: "ಅಯ್ಯಾಮುಲ್ ಬೀದ್ ಸುನ್ನತ್ ಉಪವಾಸ", ayyam_d: "ಪ್ರತಿ ಹಿಜ್ರಿ ತಿಂಗಳ 13, 14, 15 ರಂದು ಉಪವಾಸ ಮಾಡುವುದು ಸುನ್ನತ್.",
    fath_b: "20 ರಮದಾನ್ • ಇತಿಹಾಸ ದಿನ", fath_t: "ಫತ್ಹ್ ಮಕ್ಕಾ (8 ಹಿಜ್ರಿ)", fath_d: "ಮಕ್ಕಾ ವಿಜಯದ ದಿನ; ಕೃತಜ್ಞತೆ, ಜಿಕ್ರ್ ಮತ್ತು ದುಆ ಹೆಚ್ಚಿಸಿ.",
    uhud_b: "7 ಶವ್ವಾಲ್ • ಇತಿಹಾಸ ದಿನ", uhud_t: "ಉಹುದ್ ಸ್ಮರಣೆ (3 ಹಿಜ್ರಿ)", uhud_d: "ಉಹುದ್ ಶಹೀದರನ್ನು ಸ್ಮರಿಸಿ ದುಆ ಮಾಡಿ.",
    qadr_b: "27ನೇ ರಾತ್ರಿ • ಲೈಲತುಲ್ ಖದ್ರ್", qadr_t: "ಲೈಲತುಲ್ ಖದ್ರ್", qadr_d: "ಸಾವಿರ ತಿಂಗಳುಗಳಿಗಿಂತ ಶ್ರೇಷ್ಠ ರಾತ್ರಿ; ಕುರ್‌ಆನ್, ಜಿಕ್ರ್, ಸಲವಾತ್ ಮತ್ತು ದುಆ ಹೆಚ್ಚಿಸಿ.",
    wird_m_b: "ಬೆಳಗಿನ ವಿರ್ದ್", wird_m_t: "ವಿರ್ದುಲ್ ಲತೀಫ್ (ಇಮಾಮ್ ಹದ್ದಾದ್)", wird_m_d: "ರಕ್ಷಣೆ ಮತ್ತು ಬರಕತ್‌ಗಾಗಿ ಬೆಳಗ್ಗೆ ವಿರ್ದುಲ್ ಲತೀಫ್ ಓದಿ.",
    wird_e_b: "ಸಂಜೆಯ ವಿರ್ದ್", wird_e_t: "ವಿರ್ದುಲ್ ಲತೀಫ್ ಮತ್ತು ರಾತಿಬುಲ್ ಅತ್ತಾಸ್", wird_e_d: "ಮಗ್ರಿಬ್ ನಂತರ ವಿರ್ದುಲ್ ಲತೀಫ್ ಅಥವಾ ರಾತಿಬುಲ್ ಅತ್ತಾಸ್ ಓದಿ.",
    allDay: "ಇಂದು ಇಡೀ ದಿನ"
  },
  bn: {
    ayyam_b: "আইয়ামে বীজ • সুন্নাত রোজা", ayyam_t: "আইয়ামে বীজের সুন্নাত রোজা", ayyam_d: "প্রতি হিজরি মাসের ১৩, ১৪ ও ১৫ তারিখ রোজা রাখা উত্তম সুন্নাত।",
    fath_b: "২০ রমজান • ইসলামী ইতিহাস", fath_t: "ফাতহে মক্কা (মক্কা বিজয় - ৮ হি.)", fath_d: "মক্কা বিজয়ের ঐতিহাসিক দিন; শুকরিয়া, জিকির ও দোয়া বৃদ্ধি করুন।",
    uhud_b: "৭ শাওয়াল • ইসলামী ইতিহাস", uhud_t: "উহুদ যুদ্ধের স্মরণ (৩ হি.)", uhud_d: "উহুদের শহীদদের স্মরণ করুন এবং তাদের জন্য দোয়া করুন।",
    qadr_b: "২৭তম রাত • লাইলাতুল কদর", qadr_t: "লাইলাতুল কদর", qadr_d: "হাজার মাসের চেয়ে উত্তম রাত; কুরআন, জিকির, দরুদ ও দোয়া বাড়ান।",
    wird_m_b: "সকালের অজিফা", wird_m_t: "উইরদুল লতিফ (ইমাম হাদ্দাদ)", wird_m_d: "হেফাজত ও বরকতের জন্য সকালে উইরদুল লতিফ পাঠ করুন।",
    wird_e_b: "সন্ধ্যার অজিফা", wird_e_t: "উইরদুল লতিফ ও রাতিবুল আত্তাস", wird_e_d: "মাগরিবের পর উইরদুল লতিফ বা রাতিবুল আত্তাস পাঠ করুন।",
    allDay: "আজ সারাদিন"
  },
  id: {
    ayyam_b: "Ayyamul Bidh • Puasa Sunnah", ayyam_t: "Puasa Sunnah Ayyamul Bidh", ayyam_d: "Berpuasa pada tanggal 13, 14, dan 15 setiap bulan Hijriah adalah sunnah.",
    fath_b: "20 Ramadan • Sejarah Islam", fath_t: "Fathu Makkah (8 H)", fath_d: "Hari bersejarah pembebasan Makkah; perbanyak syukur, zikir, dan doa.",
    uhud_b: "7 Syawal • Sejarah Islam", uhud_t: "Peringatan Perang Uhud (3 H)", uhud_d: "Kenang para syuhada Uhud dan panjatkan doa untuk mereka.",
    qadr_b: "Malam 27 • Lailatul Qadar", qadr_t: "Malam Lailatul Qadar", qadr_d: "Lebih baik dari seribu bulan; perbanyak tilawah Al-Quran, zikir, shalawat, dan doa.",
    wird_m_b: "Wirid Pagi", wird_m_t: "Wirdul Latif (Imam al-Haddad)", wird_m_d: "Bacalah Wirdul Latif pagi ini untuk perlindungan dan keberkahan.",
    wird_e_b: "Wirid Sore", wird_e_t: "Wirdul Latif & Ratib al-Attas", wird_e_d: "Bacalah Wirdul Latif atau Ratib al-Attas setelah Maghrib.",
    allDay: "Sepanjang hari"
  },
  ms: {
    ayyam_b: "Ayyamul Bidh • Puasa Sunat", ayyam_t: "Puasa Sunat Ayyamul Bidh", ayyam_d: "Berpuasa pada 13, 14, dan 15 setiap bulan Hijri adalah sunat.",
    fath_b: "20 Ramadan • Sejarah Islam", fath_t: "Fathu Makkah (8 H)", fath_d: "Hari pembukaan Kota Makkah; perbanyakkan syukur, zikir dan doa.",
    uhud_b: "7 Syawal • Sejarah Islam", uhud_t: "Peringatan Perang Uhud (3 H)", uhud_d: "Ingati para syuhada Uhud dan berdoa untuk mereka.",
    qadr_b: "Malam 27 • Lailatul Qadar", qadr_t: "Malam Lailatul Qadar", qadr_d: "Lebih baik daripada seribu bulan; perbanyakkan al-Quran, zikir, selawat dan doa.",
    wird_m_b: "Wirid Pagi", wird_m_t: "Wirdul Latif (Imam al-Haddad)", wird_m_d: "Baca Wirdul Latif pagi ini untuk perlindungan dan keberkatan.",
    wird_e_b: "Wirid Petang", wird_e_t: "Wirdul Latif & Ratib al-Attas", wird_e_d: "Baca Wirdul Latif atau Ratib al-Attas selepas Maghrib.",
    allDay: "Sepanjang hari"
  },
  tr: {
    ayyam_b: "Eyyâm-ı Bîz • Sünnet Orucu", ayyam_t: "Eyyâm-ı Bîz Orucu (13, 14, 15)", ayyam_d: "Her hicri ayın 13, 14 ve 15. günlerinde oruç tutmak sünnettir.",
    fath_b: "20 Ramazan • İslam Tarihi", fath_t: "Mekke'nin Fethi (H. 8)", fath_d: "Mekke'nin fethi yıl dönümü; şükür, zikir ve duayı artırın.",
    uhud_b: "7 Şevval • İslam Tarihi", uhud_t: "Uhud Şehitlerini Anma (H. 3)", uhud_d: "Uhud şehitlerini rahmetle anın ve dua edin.",
    qadr_b: "27. Gece • Kadir Gecesi", qadr_t: "Kadir Gecesi", qadr_d: "Bin aydan daha hayırlı gece; Kur'an, zikir, salavat ve dua ile ihya edin.",
    wird_m_b: "Sabah Virdi", wird_m_t: "Virdü'l-Latîf (İmam Haddâd)", wird_m_d: "Korunma ve bereket için sabah Virdü'l-Latîf okuyun.",
    wird_e_b: "Akşam Virdi", wird_e_t: "Virdü'l-Latîf ve Ratibü'l-Attâs", wird_e_d: "Akşam namazından sonra Virdü'l-Latîf veya Ratibü'l-Attâs okuyun.",
    allDay: "Tüm gün"
  },
  fa: {
    ayyam_b: "ایام البیض • روزه سنت", ayyam_t: "روزه سنت ایام البیض", ayyam_d: "روزه گرفتن در روزهای ۱۳، ۱۴ و ۱۵ هر ماه قمری سنت است.",
    fath_b: "۲۰ رمضان • تاریخ اسلام", fath_t: "فتح مکه (۸ هجری)", fath_d: "روز تاریخی فتح مکه؛ شکر، ذکر و دعا را افزون کنید.",
    uhud_b: "۷ شوال • تاریخ اسلام", uhud_t: "یادبود غزوه احد (۳ هجری)", uhud_d: "شهدای احد را یاد کرده و برای آنان دعا کنید.",
    qadr_b: "شب ۲۷ • شب قدر", qadr_t: "لیله‌القدر (شب قدر)", qadr_d: "بهتر از هزار ماه؛ قرآن، ذکر، صلوات و دعا را افزون کنید.",
    wird_m_b: "ورد صبح", wird_m_t: "ورد اللطیف (امام حداد)", wird_m_d: "برای حفاظت و برکت صبح‌ها ورد اللطیف بخوانید.",
    wird_e_b: "ورد شام", wird_e_t: "ورد اللطیف و راتب العطاس", wird_e_d: "پس از مغرب ورد اللطیف یا راتب العطاس بخوانید.",
    allDay: "تمام روز"
  },
  fr: {
    ayyam_b: "Ayyam al-Bid • Jeûne Sunnah", ayyam_t: "Jeûne des Jours Blancs (13, 14, 15)", ayyam_d: "Jeûner les 13, 14 et 15 de chaque mois hégirien est une Sunnah.",
    fath_b: "20 Ramadan • Histoire Islamique", fath_t: "Conquête de La Mecque (8 H)", fath_d: "Jour historique de la conquête de La Mecque ; multipliez le Dhikr et la Dua.",
    uhud_b: "7 Chawwal • Histoire Islamique", uhud_t: "Commémoration d'Ouhoud (3 H)", uhud_d: "Rappelez-vous les martyrs d'Ouhoud et faites des invocations pour eux.",
    qadr_b: "27e Nuit • Laylat al-Qadr", qadr_t: "Nuit du Destin (Laylat al-Qadr)", qadr_d: "Meilleure que mille mois ; multipliez le Coran, le Dhikr, la Salawat et la Dua.",
    wird_m_b: "Wird du Matin", wird_m_t: "Wird al-Latif (Imam al-Haddad)", wird_m_d: "Récitez Wird al-Latif ce matin pour protection et bénédictions.",
    wird_e_b: "Wird du Soir", wird_e_t: "Wird al-Latif & Ratib al-Attas", wird_e_d: "Récitez Wird al-Latif ou Ratib al-Attas après le Maghrib.",
    allDay: "Toute la journée"
  },
  es: {
    ayyam_b: "Ayyam al-Bid • Ayuno Sunnah", ayyam_t: "Ayuno de los Días Blancos", ayyam_d: "Ayunar los días 13, 14 y 15 de cada mes hiyri es una Sunnah.",
    fath_b: "20 Ramadán • Historia Islámica", fath_t: "Conquista de La Meca (8 H)", fath_d: "Día histórico de la conquista de La Meca; aumenta la gratitud, el Dhikr y la Dua.",
    uhud_b: "7 Shawwal • Historia Islámica", uhud_t: "Recuerdo de Uhud (3 H)", uhud_d: "Recuerda a los mártires de Uhud y haz Dua por ellos.",
    qadr_b: "Noche 27 • Laylat al-Qadr", qadr_t: "Noche del Destino (Laylat al-Qadr)", qadr_d: "Mejor que mil meses; aumenta el Corán, el Dhikr, la Salawat y la Dua.",
    wird_m_b: "Wird de la Mañana", wird_m_t: "Wird al-Latif (Imam al-Haddad)", wird_m_d: "Recita Wird al-Latif esta mañana para protección y bendiciones.",
    wird_e_b: "Wird de la Tarde", wird_e_t: "Wird al-Latif y Ratib al-Attas", wird_e_d: "Recita Wird al-Latif o Ratib al-Attas después del Maghrib.",
    allDay: "Todo el día"
  },
  zh: {
    ayyam_b: "白昼斋 • 圣行斋", ayyam_t: "每月13、14、15日圣行斋", ayyam_d: "在每个伊斯兰历月的13、14、15日封斋是尊贵的圣行。",
    fath_b: "斋月20日 • 伊斯兰历史", fath_t: "光复麦加（伊历8年）", fath_d: "光复麦加的历史之日，请多行感恩、赞念与祈祷。",
    uhud_b: "十月7日 • 伊斯兰历史", uhud_t: "纪念伍侯德战役（伊历3年）", uhud_d: "缅怀伍侯德烈士并为他们祈祷。",
    qadr_b: "第27夜 • 盖德尔夜", qadr_t: "高贵之夜（盖德尔夜）", qadr_d: "胜过一千个月的夜晚，请多诵古兰经、赞念、赞圣与祈祷。",
    wird_m_b: "晨间赞词", wird_m_t: "维尔杜勒·拉蒂夫（哈达德伊玛目）", wird_m_d: "清晨诵读维尔杜勒·拉蒂夫以求护佑与吉庆。",
    wird_e_b: "晚间赞词", wird_e_t: "维尔杜勒·拉蒂夫与阿塔斯赞词", wird_e_d: "昏礼后诵读维尔杜勒·拉蒂夫或阿塔斯赞词。",
    allDay: "全天"
  },
  la: {
    ayyam_b: "Ayyam al-Beed • Sunnah Fast", ayyam_t: "Ayyam al-Beed Sunnah Fasting", ayyam_d: "13, 14, 15 Hijri roza rakhna azeem Sunnah hai.",
    fath_b: "20 Ramadan • Islamic History", fath_t: "Fath Makkah (8 AH)", fath_d: "Fath Makkah ka tareekhi din; shukr, zikr aur dua badhayein.",
    uhud_b: "7 Shawwal • Islamic History", uhud_t: "Uhud Yadgaar (3 AH)", uhud_d: "Shuhada-e-Uhud ko yaad karein aur dua karein.",
    qadr_b: "27th Night • Laylat al-Qadr", qadr_t: "Laylat al-Qadr", qadr_d: "Hazaar mahinon se behtar raat; Quran, zikr, salawat aur dua badhayein.",
    wird_m_b: "Subah ka Wird", wird_m_t: "Wird al-Latif (Imam al-Haddad)", wird_m_d: "Hifazat aur barakat ke liye subah Wird al-Latif padhein.",
    wird_e_b: "Shaam ka Wird", wird_e_t: "Wird al-Latif & Ratib al-Attas", wird_e_d: "Maghrib ke baad Wird al-Latif ya Ratib al-Attas padhein.",
    allDay: "Aaj poora din"
  }
};

window._NEW7_NOTIF_I18N = {
  ml: {
    mawlid_b: "റബീഉൽ അവ്വൽ • മൗലിദ്",
    daybai_t: "ദൈബഈ മൗലിദ് (ഇമാം ദൈബഈ)", daybai_d: "റബീഉൽ അവ്വലിലും മൗലിദ് സദസ്സുകളിലും പാരായണം ചെയ്യാൻ ശ്രേഷ്ഠം.",
    barzanji_t: "ബർസൻജി മൗലിദ് (നസ്റ്)", barzanji_d: "ഇമാം ജഅ്ഫർ അൽ-ബർസൻജിയുടെ പ്രസിദ്ധമായ നസ്റ് മൗലിദ്.",
    barzanji_n_t: "ബർസൻജി മൗലിദ് (നള്മ്)", barzanji_n_d: "ഇമാം ബർസൻജിയുടെ കാവ്യരൂപത്തിലുള്ള (നള്മ്) മൗലിദ്.",
    simt_t: "സിംതുദ്ദുറർ മൗലിദ് (ഹബീബ് അലി)", simt_d: "റബീഉൽ അവ്വലിലും വ്യാഴാഴ്ച രാവുകളിലും ചൊല്ലപ്പെടുന്ന സിംതുദ്ദുറർ.",
    azab_t: "അസബ് മൗലിദ് (ഇമാം അസബ്)", azab_d: "കേരളത്തിലും നുസന്താറയിലും പ്രസിദ്ധമായ ഹ്രസ്വ മൗലിദ്.",
    hamziyya_b: "റബീഉൽ അവ്വൽ • ബൈത്ത്", hamziyya_t: "ഖസ്വീദത്തുൽ ഹംസിയ്യ (ഇമാം ബൂസ്വീരി)", hamziyya_d: "നബി (സ) യുടെ സീറയും മദ്ഹും നിറഞ്ഞ 457 വരികൾ.",
    hizb_b: "ഇന്നത്തെ ഹിസ്ബ് • ദിനാവൃത്തി", hizb_t: "അൽ-ഹിസ്ബുൽ അഅ്‌ളം (തിരഞ്ഞെടുത്ത ഭാഗം)", hizb_d: "ഇന്നത്തെ ദിനത്തിന് നിർദ്ദേശിക്കപ്പെട്ട ഹിസ്ബുൽ അഅ്‌ളം ദുആകൾ ഓതുക.",
    friNight_b: "വെള്ളിയാഴ്ച രാവ് • മൗലിദ് & സ്വലാത്ത്",
    rabiWin: "റബീഉൽ അവ്വൽ", thuWin: "സുബ്ഹ് വരെ",
    dardir_b: "വെള്ളി • അസ്മാഉൽ ഹുസ്‌ന", dardir_t: "അസ്മാഉൽ ഹുസ്‌ന മൻളൂമ (ഇമാം ദർദീർ)", dardir_d: "അല്ലാഹുവിന്റെ 99 തിരുനാമങ്ങളിലുള്ള 66 വരി തവസ്സുൽ ബൈത്ത്."
  },
  en: {
    mawlid_b: "Rabi' al-Awwal • Mawlid",
    daybai_t: "Mawlid al-Dayba'i (Imam al-Dayba'i)", daybai_d: "Beloved classical Mawlid recited during Rabi' al-Awwal and Mawlid gatherings.",
    barzanji_t: "Mawlid al-Barzanji (Prose)", barzanji_d: "Classic prose Mawlid by Imam Ja'far al-Barzanji.",
    barzanji_n_t: "Mawlid al-Barzanji (Nazm)", barzanji_n_d: "Poetic (Nazm) edition of Mawlid al-Barzanji.",
    simt_t: "Simt al-Durar (Habib 'Ali al-Habshi)", simt_d: "Cherished Mawlid recited in Rabi' al-Awwal and Thursday nights.",
    azab_t: "Mawlid al-'Azab (Imam al-'Azab)", azab_d: "Classic short poetic Mawlid recited across Kerala and Southeast Asia.",
    hamziyya_b: "Rabi' al-Awwal • Qasida", hamziyya_t: "Qasidat al-Hamziyya (Imam al-Busiri)", hamziyya_d: "Complete 457-verse Prophetic praise poem by Imam al-Busiri.",
    hizb_b: "Daily Hizb • Awrad", hizb_t: "Al-Hizb al-A'zam (Today's Portion)", hizb_d: "Recite today's verified portion of Imam Mulla 'Ali al-Qari's Al-Hizb al-A'zam.",
    friNight_b: "Eve of Jumu'ah • Mawlid & Salawat",
    rabiWin: "Rabi' al-Awwal", thuWin: "Until Fajr",
    dardir_b: "Jumu'ah • Asma' al-Husna", dardir_t: "Manzumat Asma' Allah al-Husna (Al-Dardir)", dardir_d: "66-verse classical tawassul poem in Allah's 99 Beautiful Names."
  },
  ar: {
    mawlid_b: "ربيع الأول • المولد النبوي",
    daybai_t: "مولد الديبعي (الإمام الديبعي)", daybai_d: "من أشهر الموالد المباركة في ربيع الأول ومجالس الصلاة على النبي ﷺ.",
    barzanji_t: "مولد البرزنجي (نثر)", barzanji_d: "مولد الإمام جعفر البرزنجي النثري المبارك.",
    barzanji_n_t: "مولد البرزنجي (نظم)", barzanji_n_d: "النظم المبارك لمولد الإمام جعفر البرزنجي.",
    simt_t: "سمط الدرر (الحبيب علي الحبشي)", simt_d: "مولد سمط الدرر المبارك لليالي الجمعة وربيع الأول.",
    azab_t: "مولد العزب (الإمام محمد العزب)", azab_d: "مولد نظمي مبارك مشهور في مجالس أهل السنة.",
    hamziyya_b: "ربيع الأول • قصيدة", hamziyya_t: "القصيدة الهمزية (الإمام البوصيري)", hamziyya_d: "القصيدة الهمزية الكاملة (٤٥٧ بيتاً) في مدح خير البرية ﷺ.",
    hizb_b: "الحزب اليومي • أوراد", hizb_t: "الحزب الأعظم (ورد اليوم)", hizb_d: "اقرأ مختارات اليوم من الحزب الأعظم للإمام ملا علي القاري.",
    friNight_b: "ليلة الجمعة • مولد وصلوات",
    rabiWin: "ربيع الأول", thuWin: "حتى الفجر",
    dardir_b: "الجمعة • أسماء الله الحسنى", dardir_t: "منظومة أسماء الله الحسنى (الدردير)", dardir_d: "٦٦ بيتاً مباركاً في التوسل بأسماء الله الحسنى."
  },
  ta: {
    mawlid_b: "ரபீவுல் அவ்வல் • மௌலித்",
    daybai_t: "தைபஈ மௌலித் (இமாம் தைபஈ)", daybai_d: "ரபீவுல் அவ்வல் மற்றும் மௌலித் மஜ்லிஸ்களில் ஓதப்படும் சிறப்பு மௌலித்.",
    barzanji_t: "பர்ஸன்ஜி மௌலித் (உரைநடை)", barzanji_d: "இமாம் ஜஅஃபர் அல்-பர்ஸன்ஜியின் புகழ்பெற்ற உரைநடை மௌலித்.",
    barzanji_n_t: "பர்ஸன்ஜி மௌலித் (கவிதை)", barzanji_n_d: "இமாம் பர்ஸன்ஜியின் கவிதை வடிவ (நள்ம்) மௌலித்.",
    simt_t: "சிம்துத் துரர் (ஹபீப் அலி ஹப்ஷி)", simt_d: "ரபீவுல் அவ்வல் மற்றும் வியாழன் இரவுகளில் ஓதப்படும் சிம்துத் துரர்.",
    azab_t: "அஸப் மௌலித் (இமாம் அஸப்)", azab_d: "சுருக்கமான அழகிய கவிதை மௌலித்.",
    hamziyya_b: "ரபீவுல் அவ்வல் • கஸீதா", hamziyya_t: "கஸீதத்துல் ஹம்ஸிய்யா (இமாம் பூஸீரி)", hamziyya_d: "நபி (ஸல்) அவர்களின் முழு 457 வரிகள் கொண்ட புகழ்மாலை.",
    hizb_b: "இன்றைய ஹிஸ்ப் • அவ்ராத்", hizb_t: "அல்-ஹிஸ்புல் அஃழம் (இன்றைய பகுதி)", hizb_d: "இமாம் முல்லா அலி காரியின் அல்-ஹிஸ்புல் அஃழம் இன்றைய துஆக்களை ஓதுங்கள்.",
    friNight_b: "வெள்ளி இரவு • மௌலித் & ஸலவாத்",
    rabiWin: "ரபீவுல் அவ்வல்", thuWin: "ஃபஜ்ர் வரை",
    dardir_b: "வெள்ளி • அஸ்மாஉல் ஹுஸ்னா", dardir_t: "அஸ்மாஉல் ஹுஸ்னா மன்ழூமா (இமாம் தர்தீர்)", dardir_d: "அல்லாஹ்வின் 99 திருநாமங்களில் 66 வரிகள் கொண்ட தவஸ்ஸுல் கவிதை."
  },
  hi: {
    mawlid_b: "रबीउल अव्वल • मौलिद",
    daybai_t: "मौलिद अल-दैबई (इमाम दैबई)", daybai_d: "रबीउल अव्वल और मौलिद महफ़िलों में पढ़ा जाने वाला मुबारक मौलिद।",
    barzanji_t: "मौलिद अल-बरज़ंजी (गद्य)", barzanji_d: "इमाम जाफ़र अल-बरज़ंजी का प्रसिद्ध गद्य मौलिद।",
    barzanji_n_t: "मौलिद अल-बरज़ंजी (नज़्म)", barzanji_n_d: "इमाम बरज़ंजी का नज़्म (काव्य) मौलिद।",
    simt_t: "सिम्तुद दुरर (हबीब अली हब्शी)", simt_d: "रबीउल अव्वल और जुमेरात की रातों का प्रसिद्ध मौलिद।",
    azab_t: "मौलिद अल-अज़ब (इमाम अज़ब)", azab_d: "प्रसिद्ध संक्षिप्त काव्य मौलिद।",
    hamziyya_b: "रबीउल अव्वल • क़सीदा", hamziyya_t: "क़सीदतुल हमज़िय्या (इमाम बुसीरी)", hamziyya_d: "हुज़ूर ﷺ की शान में पूरे 457 अशआर का क़सीदा।",
    hizb_b: "आज का हिज़्ब • औराद", hizb_t: "अल-हिज़्बुल आज़म (आज का हिस्सा)", hizb_d: "इमाम मुल्ला अली क़ारी के अल-हिज़्बुल आज़म का आज का हिस्सा पढ़ें।",
    friNight_b: "जुमेरात की रात • मौलिद व दरूद",
    rabiWin: "रबीउल अव्वल", thuWin: "फ़ज्र तक",
    dardir_b: "जुमुआ • अस्माउल हुस्ना", dardir_t: "मंज़ूमत अस्माउल्लाहिल हुस्ना (दरदीर)", dardir_d: "अल्लाह के 99 नामों में 66 अशआर की तवस्सुल नज़्म।"
  },
  kn: {
    mawlid_b: "ರಬೀಉಲ್ ಅವ್ವಲ್ • ಮೌಲಿದ್",
    daybai_t: "ಮೌಲಿದ್ ಅಲ್-ದೈಬಈ (ಇಮಾಮ್ ದೈಬಈ)", daybai_d: "ರಬೀಉಲ್ ಅವ್ವಲ್ ಮತ್ತು ಮೌಲಿದ್ ಸಭೆಗಳಲ್ಲಿ ಪಠಿಸುವ ಮೌಲಿದ್.",
    barzanji_t: "ಬರ್ಜಂಜಿ ಮೌಲಿದ್ (ಗದ್ಯ)", barzanji_d: "ಇಮಾಮ್ ಜಅಫರ್ ಅಲ್-ಬರ್ಜಂಜಿಯವರ ಪ್ರಸಿದ್ಧ ಗದ್ಯ ಮೌಲಿದ್.",
    barzanji_n_t: "ಬರ್ಜಂಜಿ ಮೌಲಿದ್ (ನಜ್ಮ್)", barzanji_n_d: "ಇಮಾಮ್ ಬರ್ಜಂಜಿಯವರ ಕಾವ್ಯರೂಪದ ಮೌಲಿದ್.",
    simt_t: "ಸಿಮ್ಟುದ್ ದುರರ್ (ಹಬೀಬ್ ಅಲಿ)", simt_d: "ರಬೀಉಲ್ ಅವ್ವಲ್ ಮತ್ತು ಗುರುವಾರ ರಾತ್ರಿಗಳಲ್ಲಿ ಪಠಿಸುವ ಮೌಲಿದ್.",
    azab_t: "ಮೌಲಿದ್ ಅಲ್-ಅಜಬ್ (ಇಮಾಮ್ ಅಜಬ್)", azab_d: "ಪ್ರಸಿದ್ಧ ಸಂಕ್ಷಿಪ್ತ ಕಾವ್ಯ ಮೌಲಿದ್.",
    hamziyya_b: "ರಬೀಉಲ್ ಅವ್ವಲ್ • ಖಸೀದಾ", hamziyya_t: "ಖಸೀದತುಲ್ ಹಮ್ಜಿಯ್ಯಾ (ಇಮಾಮ್ ಬೂಸೀರಿ)", hamziyya_d: "ಪ್ರವಾದಿ ﷺ ಕುರಿತ 457 ಪದ್ಯಗಳ ಪೂರ್ಣ ಖಸೀದಾ.",
    hizb_b: "ಇಂದಿನ ಹಿಜ್ಬ್ • ಅವ್ರಾದ್", hizb_t: "ಅಲ್-ಹಿಜ್ಬುಲ್ ಅಅ್‌ಜಮ್ (ಇಂದಿನ ಭಾಗ)", hizb_d: "ಇಂದಿನ ಅಲ್-ಹಿಜ್ಬುಲ್ ಅಅ್‌ಜಮ್ ದುಆಗಳನ್ನು ಪಠಿಸಿ.",
    friNight_b: "ಗುರುವಾರ ರಾತ್ರಿ • ಮೌಲಿದ್ & ಸ್ವಲಾತ್",
    rabiWin: "ರಬೀಉಲ್ ಅವ್ವಲ್", thuWin: "ಫಜ್ರ್ ವರೆಗೆ",
    dardir_b: "ಶುಕ್ರವಾರ • ಅಸ್ಮಾಉಲ್ ಹುಸ್ನಾ", dardir_t: "ಮಂಜೂಮತ್ ಅಸ್ಮಾಉಲ್ಲಾಹಿಲ್ ಹುಸ್ನಾ (ದರ್ದೀರ್)", dardir_d: "ಅಲ್ಲಾಹನ 99 ನಾಮಗಳ 66 ಪದ್ಯಗಳ ತವಸ್ಸುಲ್ ಕವಿತೆ."
  },
  bn: {
    mawlid_b: "রবিউল আউয়াল • মাওলিদ",
    daybai_t: "মাওলিদুদ দাইবাঈ (ইমাম দাইবাঈ)", daybai_d: "রবিউল আউয়াল ও মিলাদ মাহফিলে পঠিত প্রসিদ্ধ মাওলিদ।",
    barzanji_t: "মাওলিদুল বারজাঞ্জী (গদ্য)", barzanji_d: "ইমাম জাফর আল-বারজাঞ্জীর বিখ্যাত গদ্য মাওলিদ।",
    barzanji_n_t: "মাওলিদুল বারজাঞ্জী (নজম)", barzanji_n_d: "ইমাম বারজাঞ্জীর কাব্যিক (নজম) মাওলিদ।",
    simt_t: "সিমতুদ দুরার (হাবিব আলি হাবশী)", simt_d: "রবিউল আউয়াল ও বৃহস্পতিবার রাতে পঠিত সিমতুদ দুরার।",
    azab_t: "মাওলিদুল আজব (ইমাম আজব)", azab_d: "প্রসিদ্ধ সংক্ষিপ্ত কাব্যিক মাওলিদ।",
    hamziyya_b: "রবিউল আউয়াল • কাসিদা", hamziyya_t: "কাসিদাতুল হামজিয়্যা (ইমাম বুসিরী)", hamziyya_d: "নবী ﷺ এর প্রশংসায় পূর্ণ ৪৫৭ চরণের কাসিদা।",
    hizb_b: "আজকের হিযব • আওরাদ", hizb_t: "আল-হিযবুল আ'যম (আজকের অংশ)", hizb_d: "ইমাম মোল্লা আলি ক্বারীর আল-হিযবুল আ'যমের আজকের দোয়া পাঠ করুন।",
    friNight_b: "জুমার রাত • মাওলিদ ও দরুদ",
    rabiWin: "রবিউল আউয়াল", thuWin: "ফজর পর্যন্ত",
    dardir_b: "জুমা • আসমাউল হুসনা", dardir_t: "মানযুমাত আসমাউল্লাহিল হুসনা (দারদীর)", dardir_d: "আল্লাহর ৯৯ নামের ৬৬ চরণের তাওয়াসসুল কবিতা।"
  },
  id: {
    mawlid_b: "Rabiul Awal • Maulid",
    daybai_t: "Maulid ad-Diba'i (Imam ad-Diba'i)", daybai_d: "Maulid klasik yang dibaca pada Rabiul Awal dan majelis shalawat.",
    barzanji_t: "Maulid al-Barzanji (Natsar)", barzanji_d: "Maulid prosa klasik karya Imam Ja'far al-Barzanji.",
    barzanji_n_t: "Maulid al-Barzanji (Nadhom)", barzanji_n_d: "Versi syair (nadhom) Maulid al-Barzanji.",
    simt_t: "Simtudduror (Habib Ali al-Habsyi)", simt_d: "Maulid penuh berkah untuk Rabiul Awal dan malam Jumat.",
    azab_t: "Maulid al-Azab (Imam al-Azab)", azab_d: "Maulid syair ringkas yang populer di Nusantara.",
    hamziyya_b: "Rabiul Awal • Qasidah", hamziyya_t: "Qasidah al-Hamziyyah (Imam al-Bushiri)", hamziyya_d: "457 bait lengkap pujian kepada Nabi ﷺ.",
    hizb_b: "Hizib Harian • Wirid", hizb_t: "Al-Hizbul A'zham (Bagian Hari Ini)", hizb_d: "Baca doa pilihan Hizbul A'zham karya Imam Mulla Ali al-Qari.",
    friNight_b: "Malam Jumat • Maulid & Shalawat",
    rabiWin: "Rabiul Awal", thuWin: "Hingga Subuh",
    dardir_b: "Jumat • Asmaul Husna", dardir_t: "Mandzumah Asmaul Husna (Imam ad-Dardir)", dardir_d: "Syair tawassul 66 bait dengan 99 Nama Indah Allah."
  },
  ms: {
    mawlid_b: "Rabiulawal • Maulid",
    daybai_t: "Maulid ad-Diba'i (Imam ad-Diba'i)", daybai_d: "Maulid klasik yang dibaca pada Rabiulawal dan majlis selawat.",
    barzanji_t: "Maulid al-Barzanji (Nathar)", barzanji_d: "Maulid prosa klasik karya Imam Ja'far al-Barzanji.",
    barzanji_n_t: "Maulid al-Barzanji (Nazam)", barzanji_n_d: "Versi syair (nazam) Maulid al-Barzanji.",
    simt_t: "Simtudduror (Habib Ali al-Habsyi)", simt_d: "Maulid diberkati untuk Rabiulawal dan malam Jumaat.",
    azab_t: "Maulid al-Azab (Imam al-Azab)", azab_d: "Maulid syair ringkas yang masyhur di Alam Melayu.",
    hamziyya_b: "Rabiulawal • Qasidah", hamziyya_t: "Qasidah al-Hamziyyah (Imam al-Busiri)", hamziyya_d: "457 rangkap lengkap pujian kepada Nabi ﷺ.",
    hizb_b: "Hizib Harian • Wirid", hizb_t: "Al-Hizbul A'zam (Bahagian Hari Ini)", hizb_d: "Baca bahagian hari ini daripada Hizbul A'zam Imam Mulla Ali al-Qari.",
    friNight_b: "Malam Jumaat • Maulid & Selawat",
    rabiWin: "Rabiulawal", thuWin: "Hingga Subuh",
    dardir_b: "Jumaat • Asmaul Husna", dardir_t: "Manzumah Asmaul Husna (Imam al-Dardir)", dardir_d: "Syair tawassul 66 rangkap dengan 99 Nama Indah Allah."
  },
  tr: {
    mawlid_b: "Rebîülevvel • Mevlid",
    daybai_t: "Mevlid-i Deybaî (İmam Deybaî)", daybai_d: "Rebîülevvel ve mevlid meclislerinde okunan klasik mevlid.",
    barzanji_t: "Mevlid-i Berzencî (Nesir)", barzanji_d: "İmam Ca'fer el-Berzencî'nin meşhur nesir mevlidi.",
    barzanji_n_t: "Mevlid-i Berzencî (Nazım)", barzanji_n_d: "İmam Berzencî'nin manzum mevlid-i şerifi.",
    simt_t: "Simtü'd-Dürer (Habîb Ali el-Habeşî)", simt_d: "Rebîülevvel ve cuma gecelerinde okunan Simtü'd-Dürer.",
    azab_t: "Mevlid-i Azeb (İmam Azeb)", azab_d: "Meşhur kısa manzum mevlid-i şerif.",
    hamziyya_b: "Rebîülevvel • Kasîde", hamziyya_t: "Kasîde-i Hemziyye (İmam Bûsîrî)", hamziyya_d: "Peygamber Efendimiz'e ﷺ 457 beyitlik tam kasîde.",
    hizb_b: "Günlük Hizib • Evrad", hizb_t: "Hizbü'l-A'zam (Bugünün Bölümü)", hizb_d: "İmam Molla Ali el-Kârî'nin Hizbü'l-A'zam'ından bugünün duasını okuyun.",
    friNight_b: "Cuma Gecesi • Mevlid & Salavat",
    rabiWin: "Rebîülevvel", thuWin: "Sabah namazına kadar",
    dardir_b: "Cuma • Esmâü'l-Hüsnâ", dardir_t: "Manzûmetü Esmâillâhi'l-Hüsnâ (Derdîr)", dardir_d: "Allah'ın 99 güzel ismiyle 66 beyitlik tevessül kasîdesi."
  },
  fa: {
    mawlid_b: "ربیع‌الاول • مولودیه",
    daybai_t: "مولد الدیبعی (امام دیبعی)", daybai_d: "مولودیه مشهور در ربیع‌الاول و مجالس درود و صلوات.",
    barzanji_t: "مولد البرزنجی (نثر)", barzanji_d: "مولودیه نثری مشهور امام جعفر برزنجی.",
    barzanji_n_t: "مولد البرزنجی (نظم)", barzanji_n_d: "نسخه منظوم مولودیه امام برزنجی.",
    simt_t: "سمط الدرر (حبیب علی حبشی)", simt_d: "مولودیه پربرکت برای شب‌های جمعه و ربیع‌الاول.",
    azab_t: "مولد العزب (امام عزب)", azab_d: "مولودیه کوتاه منظوم سنتی.",
    hamziyya_b: "ربیع‌الاول • قصیده", hamziyya_t: "قصیده همزیه (امام بوصیری)", hamziyya_d: "۴۵۷ بیت کامل در مدح پیامبر اکرم ﷺ.",
    hizb_b: "حزب روزانه • اوراد", hizb_t: "حزب اعظم (بخش امروز)", hizb_d: "بخش امروز از حزب اعظم امام ملا علی قاری را تلاوت کنید.",
    friNight_b: "شب جمعه • مولودیه و صلوات",
    rabiWin: "ربیع‌الاول", thuWin: "تا اذان صبح",
    dardir_b: "جمعه • اسماء الحسنی", dardir_t: "منظومه اسماء الحسنی (امام دردیر)", dardir_d: "۶۶ بیت توسل به ۹۹ نام نیکوی خداوند متعال."
  },
  fr: {
    mawlid_b: "Rabi' al-Awwal • Mawlid",
    daybai_t: "Mawlid al-Dayba'i (Imam al-Dayba'i)", daybai_d: "Mawlid classique récité durant Rabi' al-Awwal et les assemblées de Salawat.",
    barzanji_t: "Mawlid al-Barzanji (Prose)", barzanji_d: "Célèbre Mawlid en prose de l'Imam Ja'far al-Barzanji.",
    barzanji_n_t: "Mawlid al-Barzanji (Poésie)", barzanji_n_d: "Version poétique (Nazm) du Mawlid al-Barzanji.",
    simt_t: "Simt al-Durar (Habib 'Ali al-Habshi)", simt_d: "Mawlid béni récité en Rabi' al-Awwal et les jeudis soirs.",
    azab_t: "Mawlid al-'Azab (Imam al-'Azab)", azab_d: "Court Mawlid poétique classique.",
    hamziyya_b: "Rabi' al-Awwal • Qasida", hamziyya_t: "Qasidat al-Hamziyya (Imam al-Busiri)", hamziyya_d: "Poème intégral de 457 vers à la louange du Prophète ﷺ.",
    hizb_b: "Hizb Quotidien • Awrad", hizb_t: "Al-Hizb al-A'zam (Portion du jour)", hizb_d: "Récitez la sélection du jour d'Al-Hizb al-A'zam (Mulla 'Ali al-Qari).",
    friNight_b: "Nuit du Vendredi • Mawlid & Salawat",
    rabiWin: "Rabi' al-Awwal", thuWin: "Jusqu'au Fajr",
    dardir_b: "Vendredi • Asma' al-Husna", dardir_t: "Manzumat Asma' Allah al-Husna (Al-Dardir)", dardir_d: "Poème de 66 vers invoquant les 99 Beaux Noms d'Allah."
  },
  es: {
    mawlid_b: "Rabi' al-Awwal • Mawlid",
    daybai_t: "Mawlid al-Dayba'i (Imam al-Dayba'i)", daybai_d: "Mawlid clásico recitado en Rabi' al-Awwal y reuniones de Salawat.",
    barzanji_t: "Mawlid al-Barzanji (Prosa)", barzanji_d: "Clásico Mawlid en prosa del Imam Ja'far al-Barzanji.",
    barzanji_n_t: "Mawlid al-Barzanji (Poesía)", barzanji_n_d: "Edición poética (Nazm) del Mawlid al-Barzanji.",
    simt_t: "Simt al-Durar (Habib 'Ali al-Habshi)", simt_d: "Querido Mawlid recitado en Rabi' al-Awwal y noches de jueves.",
    azab_t: "Mawlid al-'Azab (Imam al-'Azab)", azab_d: "Corto Mawlid poético tradicional.",
    hamziyya_b: "Rabi' al-Awwal • Qasida", hamziyya_t: "Qasidat al-Hamziyya (Imam al-Busiri)", hamziyya_d: "Poema completo de 457 versos en alabanza al Profeta ﷺ.",
    hizb_b: "Hizb Diario • Awrad", hizb_t: "Al-Hizb al-A'zam (Porción de hoy)", hizb_d: "Recita la selección de hoy de Al-Hizb al-A'zam (Mulla 'Ali al-Qari).",
    friNight_b: "Noche de Viernes • Mawlid y Salawat",
    rabiWin: "Rabi' al-Awwal", thuWin: "Hasta el Fajr",
    dardir_b: "Viernes • Asma' al-Husna", dardir_t: "Manzumat Asma' Allah al-Husna (Al-Dardir)", dardir_d: "Poema clásico de 66 versos con los 99 Bellos Nombres de Allah."
  },
  zh: {
    mawlid_b: "伊斯兰历三月 • 圣纪",
    daybai_t: "代巴伊圣纪颂（代巴伊伊玛目）", daybai_d: "圣纪月与赞圣聚会上常诵的经典圣纪颂。",
    barzanji_t: "巴尔赞吉圣纪颂（散文版）", barzanji_d: "贾法尔·巴尔赞吉伊玛目的经典散文圣纪颂。",
    barzanji_n_t: "巴尔赞吉圣纪颂（诗歌版）", barzanji_n_d: "巴尔赞吉伊玛目的诗歌版圣纪颂。",
    simt_t: "珍珠串圣纪颂（哈布希圣纪）", simt_d: "圣纪月及主麻日前夜常诵的珍贵圣纪颂。",
    azab_t: "阿宰卜圣纪颂（阿宰卜伊玛目）", azab_d: "经典简短诗歌圣纪颂。",
    hamziyya_b: "伊斯兰历三月 • 颂诗", hamziyya_t: "哈姆齐耶颂诗（布西里伊玛目）", hamziyya_d: "赞美先知 ﷺ 的完整457句经典颂诗。",
    hizb_b: "每日希兹卜 • 赞词", hizb_t: "至大祈祷集（今日选段）", hizb_d: "诵读穆拉·阿里·卡里《至大祈祷集》今日选段。",
    friNight_b: "主麻前夜 • 圣纪与赞圣",
    rabiWin: "伊斯兰历三月", thuWin: "至晨礼",
    dardir_b: "主麻日 • 九十九美名", dardir_t: "尊名诗篇（达尔迪尔伊玛目）", dardir_d: "颂扬安拉九十九个美名的66句经典祈求诗。"
  },
  la: {
    mawlid_b: "Rabi' al-Awwal • Mawlid",
    daybai_t: "Mawlid al-Dayba'i (Imam Dayba'i)", daybai_d: "Rabi' al-Awwal aur Milad mehfilon mein padha jane wala mashhoor Mawlid.",
    barzanji_t: "Mawlid al-Barzanji (Nasr)", barzanji_d: "Imam Ja'far al-Barzanji ka mashhoor Nasr Mawlid.",
    barzanji_n_t: "Mawlid al-Barzanji (Nazm)", barzanji_n_d: "Imam Barzanji ka Nazm (shaeri) Mawlid.",
    simt_t: "Simt al-Durar (Habib Ali al-Habshi)", simt_d: "Rabi' al-Awwal aur Jumerat ki raaton mein padha jane wala Mawlid.",
    azab_t: "Mawlid al-'Azab (Imam Azab)", azab_d: "Mashhoor mukhtasar shaeri Mawlid.",
    hamziyya_b: "Rabi' al-Awwal • Qasida", hamziyya_t: "Qasidat al-Hamziyya (Imam Busiri)", hamziyya_d: "Nabi ﷺ ki madh mein mukammal 457 ashaar ka Qasida.",
    hizb_b: "Rozana Hizb • Awrad", hizb_t: "Al-Hizb al-A'zam (Aaj ka Hissa)", hizb_d: "Imam Mulla Ali Qari ke Al-Hizb al-A'zam ka aaj ka hissa padhein.",
    friNight_b: "Jumu'ah ki Raat • Mawlid aur Salawat",
    rabiWin: "Rabi' al-Awwal", thuWin: "Fajr tak",
    dardir_b: "Jumu'ah • Asma' al-Husna", dardir_t: "Manzumat Asma' Allah al-Husna (Dardir)", dardir_d: "Allah ke 99 Asma'ul Husna mein 66 ashaar ki tawassul nazm."
  }
};

// === 21 VERIFIED SUNNI HISTORICAL EVENTS (15 LANGUAGES) ===
window._HIST_EVENTS_21 = {"events":[{"key":"hist_khaybar","hm":1,"hd":1,"prio":3},{"key":"hist_salahuddin","hm":2,"hd":27,"prio":3},{"key":"hist_imam_malik","hm":3,"hd":11,"prio":3},{"key":"hist_hijrah_ahmad","hm":3,"hd":12,"prio":3},{"key":"hist_imam_jazuli","hm":3,"hd":16,"prio":3},{"key":"hist_battle_hattin","hm":4,"hd":24,"prio":3},{"key":"hist_battle_mutah","hm":5,"hd":1,"prio":3},{"key":"hist_constantinople","hm":5,"hd":20,"prio":3},{"key":"hist_imam_ghazali","hm":6,"hd":14,"prio":3},{"key":"hist_abu_bakr","hm":6,"hd":22,"prio":2},{"key":"hist_battle_tabuk","hm":7,"hd":1,"prio":3},{"key":"hist_imam_abu_hanifa","hm":7,"hd":15,"prio":3},{"key":"hist_imam_nawawi","hm":7,"hd":24,"prio":3},{"key":"hist_imam_muslim","hm":7,"hd":25,"prio":3},{"key":"hist_imam_shafii","hm":7,"hd":29,"lastDay":true,"prio":2},{"key":"hist_imam_bukhari","hm":10,"hd":1,"prio":3},{"key":"hist_battle_khandaq","hm":10,"hd":8,"prio":3},{"key":"hist_battle_hunayn","hm":10,"hd":10,"prio":3},{"key":"hist_imam_haddad","hm":11,"hd":7,"prio":3},{"key":"hist_uthman","hm":12,"hd":18,"prio":2},{"key":"hist_umar","hm":12,"hd":26,"prio":2}],"i18n":{"ml":{"hist_khaybar":["ചരിത്രം • മുഹർറം","ഖൈബർ വിജയം (ഹി. 7)","ഹിജ്റ 7 മുഹർറം ആരംഭത്തിൽ ഖൈബർ വിജയം നടന്നു. സയ്യിദുനാ അലി (റ) വിന്റെ ത്യാഗവും ദുആയും സ്മരിക്കുക."],"hist_salahuddin":["ചരിത്രം • സഫർ 27","സുൽത്താൻ സ്വലാഹുദ്ദീൻ അയ്യൂബി (റ) (ഹി. 589)","ബൈത്തുൽ മുഖദ്ദസ് മോചിപ്പിച്ച മഹാൻ; ഫാതിഹയും ദുആയും സമർപ്പിക്കുക."],"hist_imam_malik":["പണ്ഡിത സ്മരണ • റബീഉൽ അവ്വൽ 11","ഇമാം മാലിക് ഇബ്നു അനസ് (റ) (ഹി. 179)","ഇമാമു ദാരിൽ ഹിജ്റ, മാലികീ മദ്ഹബിന്റെ സ്ഥാപകൻ (അൽ-മുവത്വ); ഫാതിഹ ചൊല്ലുക."],"hist_hijrah_ahmad":["ചരിത്രം • റബീഉൽ അവ്വൽ 12","മദീനാ ഹിജ്റ (ഹി. 1) & ഇമാം അഹ്മദ് (റ) (ഹി. 241)","നബി ﷺ യുടെ മദീനാ ആഗമനവും ഹമ്പലീ മദ്ഹബ് സ്ഥാപകൻ ഇമാം അഹ്മദ് ഇബ്നു ഹമ്പൽ (റ) വിന്റെ വഫാത്ത് സ്മരണയും."],"hist_imam_jazuli":["പണ്ഡിത സ്മരണ • റബീഉൽ അവ്വൽ 16","ഇമാം മുഹമ്മദ് അൽ-ജസൂലി (റ) (ഹി. 870)","ദലാഇലുൽ ഖൈറാത്ത് രചയിതാവ്; സ്വലാത്തും ഫാതിഹയും അധികരിപ്പിക്കുക."],"hist_battle_hattin":["ചരിത്രം • റബീഉൽ ആഖിർ 24","ഹിത്തീൻ വിജയം (ഹി. 583)","ബൈത്തുൽ മുഖദ്ദസ് മോചനത്തിലേക്ക് നയിച്ച ചരിത്രപ്രസിദ്ധമായ വിജയ ദിനം."],"hist_battle_mutah":["ചരിത്രം • ജുമാദുൽ അവ്വൽ 1","മുഅ്തത്ത് യുദ്ധം (ഹി. 8)","സൈദ് (റ), ജഅ്ഫർ ത്വയ്യാർ (റ), അബ്ദുല്ലാഹിബ്നു റവാഹ (റ) എന്നിവരുടെ ശഹാദത്ത് സ്മരിക്കുക."],"hist_constantinople":["ചരിത്രം • ജുമാദുൽ അവ്വൽ 20","ഖുസ്ത്വന്തീനിയ്യാ വിജയം (ഹി. 857)","സുൽത്താൻ മുഹമ്മദ് അൽ-ഫാതിഹിന്റെ നേതൃത്വത്തിലുള്ള ചരിത്രവിജയം."],"hist_imam_ghazali":["പണ്ഡിത സ്മരണ • ജുമാദുൽ ആഖിർ 14","ഇമാം ഗസ്സാലി (റ) (ഹി. 505)","ഹുജ്ജത്തുൽ ഇസ്ലാം, ഇഹ്‌യാഉ ഉലൂമിദ്ദീൻ രചയിതാവ്; ഫാതിഹയും ദുആയും."],"hist_abu_bakr":["ഖലീഫ സ്മരണ • ജുമാദുൽ ആഖിർ 22","സയ്യിദുനാ അബൂബക്കർ സിദ്ദീഖ് (റ) (ഹി. 13)","ഒന്നാം ഖലീഫ അബൂബക്കർ (റ) വിന്റെ വഫാത്ത് ദിനം; ഫാതിഹയും ദുആയും നിർവഹിക്കുക."],"hist_battle_tabuk":["ചരിത്രം • റജബ് 1","തബൂക്ക് യുദ്ധയാത്ര (ഹി. 9)","സ്വഹാബികളുടെ കടുത്ത ത്യാഗവും സ്ഥിരതയും സ്മരിക്കുക."],"hist_imam_abu_hanifa":["പണ്ഡിത സ്മരണ • റജബ് 15","ഇമാം അബൂ ഹനീഫ (റ) (ഹി. 150)","ഹനഫീ മദ്ഹബിന്റെ സ്ഥാപകൻ, അൽ-ഇമാമുൽ അഅ്ളം; ഫാതിഹ സമർപ്പിക്കുക."],"hist_imam_nawawi":["പണ്ഡിത സ്മരണ • റജബ് 24","ഇമാം നവവി (റ) (ഹി. 676)","അൽ-അദ്കാർ, രിയാളുസ്സ്വാലിഹീൻ രചയിതാവ്; മഹാനായ ശാഫിഈ പണ്ഡിതൻ."],"hist_imam_muslim":["പണ്ഡിത സ്മരണ • റജബ് 25","ഇമാം മുസ്‌ലിം (റ) (ഹി. 261)","സ്വഹീഹ് മുസ്‌ലിം സമാഹർത്താവ്; ഹദീസ് പണ്ഡിതന് ഫാതിഹയും ദുആയും."],"hist_imam_shafii":["പണ്ഡിത സ്മരണ • റജബ് അവസാനം","ഇമാം ശാഫിഈ (റ) (ഹി. 204)","ശാഫിഈ മദ്ഹബിന്റെ സ്ഥാപകൻ ഇമാം മുഹമ്മദ് ഇബ്നു ഇദ്‌രീസ് ശാഫിഈ (റ); ഫാതിഹ ചൊല്ലുക."],"hist_imam_bukhari":["പണ്ഡിത സ്മരണ • ശവ്വാൽ 1","ഇമാം ബുഖാരി (റ) (ഹി. 256)","സ്വഹീഹുൽ ബുഖാരി സമാഹർത്താവ്, അമീറുൽ മുഅ്മിനീൻ ഫിൽ ഹദീസ്; ഫാതിഹ സമർപ്പിക്കുക."],"hist_battle_khandaq":["ചരിത്രം • ശവ്വാൽ 8","ഖൻദഖ് യുദ്ധം (ഹി. 5)","മദീനയുടെ സംരക്ഷണത്തിനായുള്ള ക്ഷമയും തവക്കുലും സ്മരിക്കുക."],"hist_battle_hunayn":["ചരിത്രം • ശവ്വാൽ 10","ഹുനൈൻ വിജയം (ഹി. 8)","വിജയത്തിൽ വിനയവും അല്ലാഹുവിന്റെ സഹായത്തിലുള്ള ആശ്രയവും ഓർക്കുക."],"hist_imam_haddad":["പണ്ഡിത സ്മരണ • ദുൽഖഅദ് 7","ഇമാം അബ്ദുല്ലാഹിൽ ഹദ്ദാദ് (റ) (ഹി. 1132)","റാത്തീബുൽ ഹദ്ദാദ് & വിർദുൽ ലത്വീഫ് രചയിതാവ്; ഫാതിഹയും റാത്തീബും ഓതുക."],"hist_uthman":["ഖലീഫ സ്മരണ • ദുൽഹിജ്ജ 18","സയ്യിദുനാ ഉസ്മാൻ ഇബ്നു അഫ്ഫാൻ (റ) (ഹി. 35)","മൂന്നാം ഖലീഫ ദുന്നൂറൈൻ ഉസ്മാൻ (റ) വിന്റെ ശഹാദത്ത് സ്മരണ; ഫാതിഹ ചൊല്ലുക."],"hist_umar":["ഖലീഫ സ്മരണ • ദുൽഹിജ്ജ 26","സയ്യിദുനാ ഉമർ ഇബ്നുൽ ഖത്താബ് (റ) (ഹി. 23)","രണ്ടാം ഖലീഫ അൽ-ഫാറൂഖ് ഉമർ (റ) വിന്റെ ശഹാദത്ത് സ്മരണ; ഫാതിഹ ചൊല്ലുക."]},"en":{"hist_khaybar":["History • Muharram","Conquest of Khaybar (7 AH)","Early Muharram; recall perseverance & the victory of Sayyiduna Ali (r)."],"hist_salahuddin":["History • Safar 27","Sultan Salahuddin al-Ayyubi (d. 589 AH)","Liberator of Al-Quds; remember him with Fatiha and Dua."],"hist_imam_malik":["Scholar • Rabi I 11","Imam Malik ibn Anas (d. 179 AH)","Imam of Madinah & founder of the Maliki school (Al-Muwatta); recite Fatiha."],"hist_hijrah_ahmad":["History • Rabi I 12","Arrival in Madinah (1 AH) & Imam Ahmad (d. 241 AH)","Completion of Hijrah & passing of Imam Ahmad ibn Hanbal, founder of Hanbali school."],"hist_imam_jazuli":["Scholar • Rabi I 16","Imam Muhammad al-Jazuli (d. 870 AH)","Author of Dala'il al-Khayrat; increase Salawat and recite Fatiha."],"hist_battle_hattin":["History • Rabi II 24","Battle of Hattin (583 AH)","Historic victory leading to the liberation of Al-Quds."],"hist_battle_mutah":["History • Jumada I 1","Battle of Mu'tah (8 AH)","Remembrance of Zayd ibn Harithah, Ja'far al-Tayyar & Abdullah ibn Rawahah (r)."],"hist_constantinople":["History • Jumada I 20","Conquest of Constantinople (857 AH)","Historic milestone under Sultan Muhammad al-Fatih."],"hist_imam_ghazali":["Scholar • Jumada II 14","Imam Abu Hamid al-Ghazali (d. 505 AH)","Hujjat al-Islam, author of Ihya' Ulum al-Din; recite Fatiha."],"hist_abu_bakr":["Caliph • Jumada II 22","Sayyiduna Abu Bakr al-Siddiq (r) (d. 13 AH)","Passing of the first Rightly Guided Caliph; recite Fatiha and Dua."],"hist_battle_tabuk":["History • Rajab 1","Expedition of Tabuk (9 AH)","Remember the sacrifice and steadfastness of the Sahabah."],"hist_imam_abu_hanifa":["Scholar • Rajab 15","Imam Abu Hanifa (d. 150 AH)","Al-Imam al-A'zam, founder of the Hanafi school of Fiqh; recite Fatiha."],"hist_imam_nawawi":["Scholar • Rajab 24","Imam Yahya al-Nawawi (d. 676 AH)","Renowned Shafi'i scholar, author of Al-Adhkar & Riyad al-Salihin."],"hist_imam_muslim":["Scholar • Rajab 25","Imam Muslim ibn al-Hajjaj (d. 261 AH)","Great Hadith master, compiler of Sahih Muslim; recite Fatiha."],"hist_imam_shafii":["Scholar • End of Rajab","Imam Muhammad ibn Idris al-Shafi'i (d. 204 AH)","Passing of the founder of the Shafi'i school; recite Fatiha and Dua."],"hist_imam_bukhari":["Scholar • Shawwal 1","Imam Muhammad al-Bukhari (d. 256 AH)","Amir al-Mu'minin in Hadith, compiler of Sahih al-Bukhari; recite Fatiha."],"hist_battle_khandaq":["History • Shawwal 8","Battle of Khandaq / Trench (5 AH)","Historic defense of Madinah; recall patience and reliance on Allah."],"hist_battle_hunayn":["History • Shawwal 10","Battle of Hunayn (8 AH)","Remember Allah's aid and humility in victory."],"hist_imam_haddad":["Scholar • Dhul Qi'dah 7","Imam 'Abdullah al-Haddad (d. 1132 AH)","Author of Ratib al-Haddad & Wird al-Latif; recite Fatiha and Ratib."],"hist_uthman":["Caliph • Dhul Hijjah 18","Sayyiduna Uthman ibn Affan (r) (d. 35 AH)","Martyrdom of the third Rightly Guided Caliph (Dhun-Nurayn); recite Fatiha."],"hist_umar":["Caliph • Dhul Hijjah 26","Sayyiduna Umar ibn al-Khattab (r) (d. 23 AH)","Martyrdom of the second Rightly Guided Caliph (Al-Faruq); recite Fatiha."]},"ar":{"hist_khaybar":["تاريخ • محرم","فتح خيبر (٧ هـ)","مطلع محرم؛ تذكّر ثبات الصحابة وبطولة سيدنا علي رضي الله عنه."],"hist_salahuddin":["تاريخ • ٢٧ صفر","السلطان صلاح الدين الأيوبي (ت ٥٨٩ هـ)","محرر بيت المقدس؛ اقرأ له الفاتحة وادعُ له بالرحمة."],"hist_imam_malik":["عالم • ١١ ربيع الأول","الإمام مالك بن أنس (ت ١٧٩ هـ)","إمام دار الهجرة ومؤسس المذهب المالكي وصاحب الموطأ؛ اقرأ الفاتحة."],"hist_hijrah_ahmad":["تاريخ • ١٢ ربيع الأول","دخول المدينة (١ هـ) والإمام أحمد (ت ٢٤١ هـ)","إتمام الهجرة النبوية ووفاة الإمام أحمد بن حنبل مؤسس المذهب الحنبلي."],"hist_imam_jazuli":["عالم • ١٦ ربيع الأول","الإمام محمد الجزولي (ت ٨٧٠ هـ)","مؤلف دلائل الخيرات؛ أكثر من الصلاة على النبي ﷺ واقرأ الفاتحة."],"hist_battle_hattin":["تاريخ • ٢٤ ربيع الآخر","معركة حطين (٥٨٣ هـ)","النصر العظيم الذي مهّد لتحرير المسجد الأقصى والقدس."],"hist_battle_mutah":["تاريخ • ١ جمادى الأولى","غزوة مؤتة (٨ هـ)","ذكرى استشهاد زيد بن حارثة وجعفر الطيار وعبد الله بن رواحة رضي الله عنهم."],"hist_constantinople":["تاريخ • ٢٠ جمادى الأولى","فتح القسطنطينية (٨٥٧ هـ)","الفتح التاريخي بقيادة السلطان محمد الفاتح رحمه الله."],"hist_imam_ghazali":["عالم • ١٤ جمادى الآخرة","الإمام أبو حامد الغزالي (ت ٥٠٥ هـ)","حجة الإسلام ومؤلف إحياء علوم الدين؛ اقرأ له الفاتحة."],"hist_abu_bakr":["خليفة • ٢٢ جمادى الآخرة","سيدنا أبو بكر الصديق رضي الله عنه (ت ١٣ هـ)","وفاة الخليفة الراشد الأول؛ اقرأ الفاتحة وأكثر من الدعاء."],"hist_battle_tabuk":["تاريخ • ١ رجب","غزوة تبوك (٩ هـ)","تذكّر تضحيات الصحابة وصبرهم في جيش العسرة."],"hist_imam_abu_hanifa":["عالم • ١٥ رجب","الإمام أبو حنيفة النعمان (ت ١٥٠ هـ)","الإمام الأعظم ومؤسس المذهب الحنفي؛ اقرأ له الفاتحة."],"hist_imam_nawawi":["عالم • ٢٤ رجب","الإمام يحيى النووي (ت ٦٧٦ هـ)","الإمام الشافعي الكبير ومؤلف الأذكار ورياض الصالحين."],"hist_imam_muslim":["عالم • ٢٥ رجب","الإمام مسلم بن الحجاج (ت ٢٦١ هـ)","إمام الحديث وجامع صحيح مسلم؛ اقرأ له الفاتحة."],"hist_imam_shafii":["عالم • آخر رجب","الإمام محمد بن إدريس الشافعي (ت ٢٠٤ هـ)","وفاة مؤسس المذهب الشافعي؛ اقرأ له الفاتحة وادعُ له."],"hist_imam_bukhari":["عالم • ١ شوال","الإمام محمد البخاري (ت ٢٥٦ هـ)","أمير المؤمنين في الحديث وجامع صحيح البخاري؛ اقرأ الفاتحة."],"hist_battle_khandaq":["تاريخ • ٨ شوال","غزوة الخندق (٥ هـ)","الدفاع التاريخي عن المدينة؛ تذكّر الصبر والتوكل على الله."],"hist_battle_hunayn":["تاريخ • ١٠ شوال","غزوة حنين (٨ هـ)","تذكّر أن النصر من عند الله والتواضع عند الفتح."],"hist_imam_haddad":["عالم • ٧ ذو القعدة","الإمام عبد الله الحداد (ت ١١٣٢ هـ)","مؤلف راتب الحداد والورد اللطيف؛ اقرأ الفاتحة والراتب."],"hist_uthman":["خليفة • ١٨ ذو الحجة","سيدنا عثمان بن عفان رضي الله عنه (ت ٣٥ هـ)","استشهاد ثالث الخلفاء الراشدين ذي النورين؛ اقرأ الفاتحة."],"hist_umar":["خليفة • ٢٦ ذو الحجة","سيدنا عمر بن الخطاب رضي الله عنه (ت ٢٣ هـ)","استشهاد ثاني الخلفاء الراشدين الفاروق؛ اقرأ الفاتحة."]},"hi":{"hist_khaybar":["इतिहास • मुहर्रम","ख़ैबर की फ़तह (7 हिजरी)","मुहर्रम की शुरुआत; हज़रत अली (रज़ि.) के सब्र और बहादुरी को याद करें।"],"hist_salahuddin":["इतिहास • 27 सफ़र","सुल्तान सलाहुद्दीन अय्यूबी (589 हि.)","बैतुल मुक़द्दस के आज़ाद कराने वाले; फ़ातिहा और दुआ करें।"],"hist_imam_malik":["इमाम • 11 रबीउल अव्वल","इमाम मालिक इब्न अनस (179 हि.)","मदीना के इमाम और मालिकी मज़हब (मुवत्ता) के बानी; फ़ातिहा पढ़ें।"],"hist_hijrah_ahmad":["इतिहास • 12 रबीउल अव्वल","मदीना आमद (1 हि.) व इमाम अहमद (241 हि.)","हिजरत की तकमील और हंबली मज़हब के बानी इमाम अहमद बिन हंबल की याद।"],"hist_imam_jazuli":["इमाम • 16 रबीउल अव्वल","इमाम मुहम्मद अल-जज़ूली (870 हि.)","दलाइलुल ख़ैरात के मुसन्निफ़; ज़्यादा दुरूद और फ़ातिहा पढ़ें।"],"hist_battle_hattin":["इतिहास • 24 रबीउल आख़िर","हित्तीन की जंग (583 हि.)","ऐतिहासिक फ़तह जिसने बैतुल मुक़द्दस की आज़ादी का रास्ता खोला।"],"hist_battle_mutah":["इतिहास • 1 जुमादुल अव्वल","ग़ज़वा-ए-मूता (8 हि.)","ज़ैद, जाफ़र तय्यार और अब्दुल्लाह बिन रवाहा (रज़ि.) की शहादत की याद।"],"hist_constantinople":["इतिहास • 20 जुमादुल अव्वल","क़ुस्तुनतुनिया की फ़तह (857 हि.)","सुल्तान मुहम्मद अल-फ़ातिह के दौर की ऐतिहासिक कामयाबी।"],"hist_imam_ghazali":["इमाम • 14 जुमादुल आख़िर","इमाम अबू हामिद अल-ग़ज़ाली (505 हि.)","हुज्जतुल इस्लाम, इह्या-उ-उलूमिद्दीन के मुसन्निफ़; फ़ातिहा पढ़ें।"],"hist_abu_bakr":["ख़लीफ़ा • 22 जुमादुल आख़िर","हज़रत अबू बक्र सिद्दीक़ (रज़ि.) (13 हि.)","पहले ख़लीफ़ा-ए-राशिद का विसाल; फ़ातिहा और दुआ करें।"],"hist_battle_tabuk":["इतिहास • 1 रजब","ग़ज़वा-ए-तबूक (9 हि.)","सहाबा-ए-कराम की क़ुर्बानी और साबित-क़दमी को याद रखें।"],"hist_imam_abu_hanifa":["इमाम • 15 रजब","इमाम अबू हनीफ़ा (150 हि.)","इमाम-ए-आज़म, हनफ़ी मज़हब के बानी; फ़ातिहा पढ़ें।"],"hist_imam_nawawi":["इमाम • 24 रजब","इमाम याह्या अन-नववी (676 हि.)","महान शाफ़ई आलिम, अल-अज़्कार व रियाज़ुस्सालेहीन के मुसन्निफ़।"],"hist_imam_muslim":["इमाम • 25 रजब","इमाम मुस्लिम (261 हि.)","महान मुहद्दिस, सहीह मुस्लिम के मुअल्लिफ़; फ़ातिहा पढ़ें।"],"hist_imam_shafii":["इमाम • रजब आख़िर","इमाम शाफ़ई (204 हि.)","शाफ़ई मज़हब के बानी इमाम मुहम्मद बिन इद्रीस शाफ़ई; फ़ातिहा पढ़ें।"],"hist_imam_bukhari":["इमाम • 1 शव्वाल","इमाम बुख़ारी (256 हि.)","अमीरुल मोमिनीन फ़िल हदीस, सहीह बुख़ारी के जामेअ; फ़ातिहा पढ़ें।"],"hist_battle_khandaq":["इतिहास • 8 शव्वाल","ग़ज़वा-ए-ख़ंदक़ (5 हि.)","मदीना की हिफ़ाज़त में सब्र और अल्लाह पर तवक्कुल को याद करें।"],"hist_battle_hunayn":["इतिहास • 10 शव्वाल","ग़ज़वा-ए-हुनैन (8 हि.)","फ़तह में आजिज़ी और अल्लाह की मदद को याद रखें।"],"hist_imam_haddad":["इमाम • 7 ज़ुल-क़अदा","इमाम अब्दुल्लाह अल-हद्दाद (1132 हि.)","रातिबुल हद्दाद व विर्दुल लतीफ़ के मुसन्निफ़; फ़ातिहा व रातिब पढ़ें।"],"hist_uthman":["ख़लीफ़ा • 18 ज़ुल-हिज्जा","हज़रत उस्मान बिन अफ़्फ़ान (रज़ि.) (35 हि.)","तीसरे ख़लीफ़ा-ए-राशिद ज़ुन्नूरैन की शहादत की याद; फ़ातिहा पढ़ें।"],"hist_umar":["ख़लीफ़ा • 26 ज़ुल-हिज्जा","हज़रत उमर बिन ख़त्ताब (रज़ि.) (23 हि.)","दूसरे ख़लीफ़ा-ए-राशिद अल-फ़ारूक़ की शहादत की याद; फ़ातिहा पढ़ें।"]},"ta":{"hist_khaybar":["வரலாறு • முஹர்ரம்","கைபர் வெற்றி (ஹி. 7)","ஹஜ்ரத் அலி (ரலி) அவர்களின் தியாகத்தையும் துஆவையும் நினைவு கூர்வோம்."],"hist_salahuddin":["வரலாறு • ஸஃபர் 27","சுல்தான் ஸலாஹுத்தீன் அய்யூபி (ஹி. 589)","பைத்துல் முகத்தஸை மீட்டெடுத்த மாவீரர்; ஃபாத்திஹா மற்றும் துஆ."],"hist_imam_malik":["இமாம் • ரபீவுல் அவ்வல் 11","இமாம் மாலிக் இப்னு அனஸ் (ஹி. 179)","மாலிகீ மத்ஹபின் நிறுவனர் (அல்-முவத்தா); ஃபாத்திஹா ஓதுங்கள்."],"hist_hijrah_ahmad":["வரலாறு • ரபீவுல் அவ்வல் 12","மதீனா வருகை (ஹி. 1) & இமாம் அஹ்மத் (ஹி. 241)","ஹிஜ்ரத்தின் நிறைவு மற்றும் ஹன்பலி மத்ஹப் நிறுவனர் நினைவு."],"hist_imam_jazuli":["இமாம் • ரபீவுல் அவ்வல் 16","இமாம் முஹம்மது அல்-ஜஸூலி (ஹி. 870)","தலாயிலுல் கைராத் ஆசிரியர்; ஸலவாத் மற்றும் ஃபாத்திஹா."],"hist_battle_hattin":["வரலாறு • ரபீவுல் ஆகிர் 24","ஹித்தீன் வெற்றி (ஹி. 583)","பைத்துல் முகத்தஸ் விடுதலைக்கு வழிவகுத்த வரலாற்று வெற்றி."],"hist_battle_mutah":["வரலாறு • ஜுமாதல் அவ்வல் 1","முஃதா போர் (ஹி. 8)","ஜைத், ஜஃபர் தய்யார், அப்துல்லாஹ் பின் ரவாஹா (ரலி) நினைவு."],"hist_constantinople":["வரலாறு • ஜுமாதல் அவ்வல் 20","கான்ஸ்டாண்டிநோபிள் வெற்றி (ஹி. 857)","சுல்தான் முஹம்மது அல்-ஃபாத்திஹ் தலைமையிலான வெற்றி."],"hist_imam_ghazali":["இமாம் • ஜுமாதல் ஆகிர் 14","இமாம் கஸ்ஸாலி (ஹி. 505)","ஹுஜ்ஜத்துல் இஸ்லாம், இஹ்யா உலூமித்தீன் ஆசிரியர்; ஃபாத்திஹா."],"hist_abu_bakr":["கலீஃபா • ஜுமாதல் ஆகிர் 22","அபூபக்கர் சித்தீக் (ரலி) (ஹி. 13)","முதல் நேர்வழி கலீஃபா நினைவு; ஃபாத்திஹா மற்றும் துஆ."],"hist_battle_tabuk":["வரலாறு • ரஜப் 1","தபூக் பயணம் (ஹி. 9)","ஸஹாபாக்களின் தியாகத்தையும் உறுதியையும் நினைவு கூர்வோம்."],"hist_imam_abu_hanifa":["இமாம் • ரஜப் 15","இமாம் அபூ ஹனீஃபா (ஹி. 150)","ஹனஃபீ மத்ஹப் நிறுவனர்; ஃபாத்திஹா ஓதுங்கள்."],"hist_imam_nawawi":["இமாம் • ரஜப் 24","இமாம் நவவி (ஹி. 676)","அல்-அத்கார் மற்றும் ரியாளுஸ் ஸாலிஹீன் ஆசிரியர்."],"hist_imam_muslim":["இமாம் • ரஜப் 25","இமாம் முஸ்லிம் (ஹி. 261)","ஸஹீஹ் முஸ்லிம் தொகுப்பாளர்; ஃபாத்திஹா ஓதுங்கள்."],"hist_imam_shafii":["இமாம் • ரஜப் இறுதி","இமாம் ஷாஃபிஈ (ஹி. 204)","ஷாஃபிஈ மத்ஹப் நிறுவனர்; ஃபாத்திஹா மற்றும் துஆ."],"hist_imam_bukhari":["இமாம் • ஷவ்வால் 1","இமாம் புகாரி (ஹி. 256)","ஸஹீஹுல் புகாரி தொகுப்பாளர்; ஃபாத்திஹா ஓதுங்கள்."],"hist_battle_khandaq":["வரலாறு • ஷவ்வால் 8","அகழ் போர் / கந்தக் (ஹி. 5)","பொறுமையையும் அல்லாஹ்வின் மீதான நம்பிக்கையையும் நினைப்போம்."],"hist_battle_hunayn":["வரலாறு • ஷவ்வால் 10","ஹுனைன் போர் (ஹி. 8)","வெற்றியில் பணிவையும் அல்லாஹ்வின் உதவியையும் நினைப்போம்."],"hist_imam_haddad":["இமாம் • துல்கஃதா 7","இமாம் அப்துல்லாஹ் அல்-ஹத்தாத் (ஹி. 1132)","ராத்திபுல் ஹத்தாத் ஆசிரியர்; ஃபாத்திஹா மற்றும் ராத்திப்."],"hist_uthman":["கலீஃபா • துல்ஹஜ் 18","உஸ்மான் பின் அஃப்பான் (ரலி) (ஹி. 35)","மூன்றாம் கலீஃபா துன்னூரைன் நினைவு; ஃபாத்திஹா ஓதுங்கள்."],"hist_umar":["கலீஃபா • துல்ஹஜ் 26","உமர் பின் கத்தாப் (ரலி) (ஹி. 23)","இரண்டாம் கலீஃபா அல்-ஃபாரூக் நினைவு; ஃபாத்திஹா ஓதுங்கள்."]},"kn":{"hist_khaybar":["ಇತಿಹಾಸ • ಮುಹರ್ರಂ","ಖೈಬರ್ ವಿಜಯ (ಹಿ. 7)","ಹಝ್ರತ್ ಅಲಿ (ರಝಿ.) ಅವರ ತ್ಯಾಗ ಮತ್ತು ದುವಾವನ್ನು ಸ್ಮರಿಸಿ."],"hist_salahuddin":["ಇತಿಹಾಸ • ಸಫರ್ 27","ಸುಲ್ತಾನ್ ಸಲಾಹುದ್ದೀನ್ ಅಯ್ಯೂಬಿ (589 ಹಿ.)","ಬೈತುಲ್ ಮುಖದ್ದಸ್ ವಿಮೋಚಕ; ಫಾತಿಹಾ ಮತ್ತು ದುವಾ."],"hist_imam_malik":["ಇಮಾಮ್ • ರಬೀಉಲ್ ಅವ್ವಲ್ 11","ಇಮಾಮ್ ಮಾಲಿಕ್ (179 ಹಿ.)","ಮಾಲಿಕೀ ಮಝ್ಹಬ್ ಸ್ಥಾಪಕರು (ಅಲ್-ಮುವತ್ತಾ); ಫಾತಿಹಾ ಓದಿ."],"hist_hijrah_ahmad":["ಇತಿಹಾಸ • ರಬೀಉಲ್ ಅವ್ವಲ್ 12","ಮದೀನಾ ಆಗಮನ (1 ಹಿ.) ಮತ್ತು ಇಮಾಮ್ ಅಹ್ಮದ್ (241 ಹಿ.)","ಹಿಜ್ರತ್ ಪೂರ್ಣತೆ ಹಾಗೂ ಹಂಬಲೀ ಇಮಾಮ್ ಸ್ಮರಣೆ."],"hist_imam_jazuli":["ಇಮಾಮ್ • ರಬೀಉಲ್ ಅವ್ವಲ್ 16","ಇಮಾಮ್ ಜಝೂಲಿ (870 ಹಿ.)","ದಲಾಯಿಲುಲ್ ಖೈರಾತ್ ಲೇಖಕರು; ಸ್ವಲಾತ್ ಮತ್ತು ಫಾತಿಹಾ."],"hist_battle_hattin":["ಇತಿಹಾಸ • ರಬೀಉಲ್ ಆಖಿರ್ 24","ಹಿತ್ತೀನ್ ಯುದ್ಧ (583 ಹಿ.)","ಅಲ್-ಖುದ್ಸ್ ವಿಮೋಚನೆಗೆ ಕಾರಣವಾದ ಐತಿಹಾಸಿಕ ವಿಜಯ."],"hist_battle_mutah":["ಇತಿಹಾಸ • ಜುಮಾದಲ್ ಅವ್ವಲ್ 1","ಮೂತಾ ಯುದ್ಧ (8 ಹಿ.)","ಝೈದ್, ಜಅ್ಫರ್, ಅಬ್ದುಲ್ಲಾಹ್ ಬಿನ್ ರವಾಹಾ (ರಝಿ.) ಸ್ಮರಣೆ."],"hist_constantinople":["ಇತಿಹಾಸ • ಜುಮಾದಲ್ ಅವ್ವಲ್ 20","ಕಾನ್‌ಸ್ಟಾಂಟಿನೋಪಲ್ ವಿಜಯ (857 ಹಿ.)","ಸುಲ್ತಾನ್ ಮುಹಮ್ಮದ್ ಅಲ್-ಫಾತಿಹ್ ಅವರ ಐತಿಹಾಸಿಕ ಜಯ."],"hist_imam_ghazali":["ಇಮಾಮ್ • ಜುಮಾದಲ್ ಆಖಿರ್ 14","ಇಮಾಮ್ ಗಝಾಲಿ (505 ಹಿ.)","ಹುಜ್ಜತುಲ್ ಇಸ್ಲಾಮ್, ಇಹ್ಯಾ ಉಲೂಮಿದ್ದೀನ್ ಕರ್ತೃ; ಫಾತಿಹಾ."],"hist_abu_bakr":["ಖಲೀಫಾ • ಜುಮಾದಲ್ ಆಖಿರ್ 22","ಅಬೂಬಕರ್ ಸಿದ್ದೀಕ್ (ರಝಿ.) (13 ಹಿ.)","ಮೊದಲ ಖಲೀಫಾರ ಸ್ಮರಣೆ; ಫಾತಿಹಾ ಮತ್ತು ದುವಾ."],"hist_battle_tabuk":["ಇತಿಹಾಸ • ರಜಬ್ 1","ತಬೂಕ್ ಅಭಿಯಾನ (9 ಹಿ.)","ಸಹಾಬಿಗಳ ತ್ಯಾಗ ಮತ್ತು ದೃಢತೆಯನ್ನು ಸ್ಮರಿಸಿ."],"hist_imam_abu_hanifa":["ಇಮಾಮ್ • ರಜಬ್ 15","ಇಮಾಮ್ ಅಬೂ ಹನೀಫಾ (150 ಹಿ.)","ಹನಫೀ ಮಝ್ಹಬ್ ಸ್ಥಾಪಕರು; ಫಾತಿಹಾ ಓದಿ."],"hist_imam_nawawi":["ಇಮಾಮ್ • ರಜಬ್ 24","ಇಮಾಮ್ ನವವಿ (676 ಹಿ.)","ಅಲ್-ಅಝ್ಕಾರ್ ಮತ್ತು ರಿಯಾಳುಸ್ಸಾಲಿಹೀನ್ ಲೇಖಕರು."],"hist_imam_muslim":["ಇಮಾಮ್ • ರಜಬ್ 25","ಇಮಾಮ್ ಮುಸ್ಲಿಂ (261 ಹಿ.)","ಸಹೀಹ್ ಮುಸ್ಲಿಂ ಸಂಕಲನಕಾರರು; ಫಾತಿಹಾ ಓದಿ."],"hist_imam_shafii":["ಇಮಾಮ್ • ರಜಬ್ ಅಂತ್ಯ","ಇಮಾಮ್ ಶಾಫಿಈ (204 ಹಿ.)","ಶಾಫಿಈ ಮಝ್ಹಬ್ ಸ್ಥಾಪಕರು; ಫಾತಿಹಾ ಮತ್ತು ದುವಾ."],"hist_imam_bukhari":["ಇಮಾಮ್ • ಶವ್ವಾಲ್ 1","ಇಮಾಮ್ ಬುಖಾರಿ (256 ಹಿ.)","ಸಹೀಹುಲ್ ಬುಖಾರಿ ಸಂಕಲನಕಾರರು; ಫಾತಿಹಾ ಓದಿ."],"hist_battle_khandaq":["ಇತಿಹಾಸ • ಶವ್ವಾಲ್ 8","ಖಂದಕ್ ಯುದ್ಧ (5 ಹಿ.)","ತಾಳ್ಮೆ ಮತ್ತು ಅಲ್ಲಾಹನ ಮೇಲಿನ ಭರವಸೆಯನ್ನು ಸ್ಮರಿಸಿ."],"hist_battle_hunayn":["ಇತಿಹಾಸ • ಶವ್ವಾಲ್ 10","ಹುನೈನ್ ಯುದ್ಧ (8 ಹಿ.)","ವಿಜಯದಲ್ಲಿ ವಿನಯ ಮತ್ತು ಅಲ್ಲಾಹನ ಸಹಾಯವನ್ನು ನೆನೆಯಿರಿ."],"hist_imam_haddad":["ಇಮಾಮ್ • ದುಲ್ಖಅದ್ 7","ಇಮಾಮ್ ಅಬ್ದುಲ್ಲಾಹ್ ಅಲ್-ಹದ್ದಾದ್ (1132 ಹಿ.)","ರಾತೀಬುಲ್ ಹದ್ದಾದ್ ಲೇಖಕರು; ಫಾತಿಹಾ ಮತ್ತು ರಾತೀಬ್."],"hist_uthman":["ಖಲೀಫಾ • ದುಲ್ಹಿಜ್ಜ 18","ಉಸ್ಮಾನ್ ಬಿನ್ ಅಫ್ಫಾನ್ (ರಝಿ.) (35 ಹಿ.)","ಮೂರನೇ ಖಲೀಫಾ ದುನ್ನೂರೈನ್ ಸ್ಮರಣೆ; ಫಾತಿಹಾ."],"hist_umar":["ಖಲೀಫಾ • ದುಲ್ಹಿಜ್ಜ 26","ಉಮರ್ ಬಿನ್ ಖತ್ತಾಬ್ (ರಝಿ.) (23 ಹಿ.)","ಎರಡನೇ ಖಲೀಫಾ ಅಲ್-ಫಾರೂಕ್ ಸ್ಮರಣೆ; ಫಾತಿಹಾ."]},"bn":{"hist_khaybar":["ইতিহাস • মুহাররম","খায়বার বিজয় (৭ হি.)","হযরত আলী (রা.)-এর ধৈর্য ও বিজয় স্মরণ করুন।"],"hist_salahuddin":["ইতিহাস • ২৭ সফর","সুলতান সালাহুদ্দীন আইয়ুবী (৫৮৯ হি.)","বাইতুল মুকাদ্দাস মুক্তকারী; ফাতিহা ও দোয়া করুন।"],"hist_imam_malik":["ইমাম • ১১ রবিউল আউয়াল","ইমাম মালিক (১৭৯ হি.)","মালিকী মাযহাবের প্রতিষ্ঠাতা (আল-মুয়াত্তা); ফাতিহা পড়ুন।"],"hist_hijrah_ahmad":["ইতিহাস • ১২ রবিউল আউয়াল","মদিনায় আগমন (১ হি.) ও ইমাম আহমদ (২৪১ হি.)","হিজরতের সমাপ্তি ও হাম্বলী ইমামের স্মরণ।"],"hist_imam_jazuli":["ইমাম • ১৬ রবিউল আউয়াল","ইমাম জাযূলী (৮৭০ হি.)","দালাইলুল খায়রাতের রচয়িতা; দরূদ ও ফাতিহা পড়ুন।"],"hist_battle_hattin":["ইতিহাস • ২৪ রবিউস সানি","হিত্তিনের যুদ্ধ (৫৮৩ হি.)","বাইতুল মুকাদ্দাস বিজয়ের পথপ্রদর্শক ঐতিহাসিক জয়।"],"hist_battle_mutah":["ইতিহাস • ১ জুমাদাল উলা","মুতার যুদ্ধ (৮ হি.)","যায়েদ, জাফর তাইয়্যার ও আবদুল্লাহ ইবনে রাওয়াহা (রা.) স্মরণ।"],"hist_constantinople":["ইতিহাস • ২০ জুমাদাল উলা","কনস্টান্টিনোপল বিজয় (৮৫৭ হি.)","সুলতান মুহাম্মদ আল-ফাতিহের ঐতিহাসিক বিজয়।"],"hist_imam_ghazali":["ইমাম • ১৪ জুমাদাস সানি","ইমাম গাজ্জালী (৫০৫ হি.)","হুজ্জাতুল ইসলাম, ইহইয়া উলূমিদ্দীনের রচয়িতা; ফাতিহা।"],"hist_abu_bakr":["খলিফা • ২২ জুমাদাস সানি","হযরত আবু বকর সিদ্দীক (রা.) (১৩ হি.)","প্রথম খলিফায়ে রাশিদের স্মরণ; ফাতিহা ও দোয়া।"],"hist_battle_tabuk":["ইতিহাস • ১ রজব","তাবুক অভিযান (৯ হি.)","সাহাবাদের ত্যাগ ও দৃঢ়তা স্মরণ করুন।"],"hist_imam_abu_hanifa":["ইমাম • ১৫ রজব","ইমাম আবু হানিফা (১৫০ হি.)","হানাফী মাযহাবের প্রতিষ্ঠাতা; ফাতিহা পড়ুন।"],"hist_imam_nawawi":["ইমাম • ২৪ রজব","ইমাম নববী (৬৭৬ হি.)","আল-আযকার ও রিয়াদুস সালিহীনের রচয়িতা।"],"hist_imam_muslim":["ইমাম • ২৫ রজব","ইমাম মুসলিম (২৬১ হি.)","সহীহ মুসলিমের সংকলক; ফাতিহা পড়ুন।"],"hist_imam_shafii":["ইমাম • রজবের শেষ দিন","ইমাম শাফেয়ী (২০৪ হি.)","শাফেয়ী মাযহাবের প্রতিষ্ঠাতা; ফাতিহা ও দোয়া।"],"hist_imam_bukhari":["ইমাম • ১ শাওয়াল","ইমাম বুখারী (২৫৬ হি.)","সহীহ বুখারীর সংকলক; ফাতিহা পড়ুন।"],"hist_battle_khandaq":["ইতিহাস • ৮ শাওয়াল","খন্দকের যুদ্ধ (৫ হি.)","ধৈর্য ও আল্লাহর ওপর তাওয়াক্কুল স্মরণ করুন।"],"hist_battle_hunayn":["ইতিহাস • ১০ শাওয়াল","হুনাইনের যুদ্ধ (৮ হি.)","বিজয়ে বিনয় ও আল্লাহর সাহায্য স্মরণ করুন।"],"hist_imam_haddad":["ইমাম • ৭ যিলকদ","ইমাম আবদুল্লাহ আল-হাদ্দাদ (১১৩২ হি.)","রাতিবুল হাদ্দাদের রচয়িতা; ফাতিহা ও রাতিব পড়ুন।"],"hist_uthman":["খলিফা • ১৮ যিলহজ","হযরত উসমান ইবনে আফফান (রা.) (৩৫ হি.)","তৃতীয় খলিফা যুন-নূরাইনের স্মরণ; ফাতিহা।"],"hist_umar":["খলিফা • ২৬ যিলহজ","হযরত উমর ইবনুল খাত্তাব (রা.) (২৩ হি.)","দ্বিতীয় খলিফা আল-ফারুকের স্মরণ; ফাতিহা।"]},"id":{"hist_khaybar":["Sejarah • Muharram","Penaklukan Khaibar (7 H)","Awal Muharram; kenang keteguhan & doa Sayyidina Ali (r)."],"hist_salahuddin":["Sejarah • 27 Safar","Sultan Salahuddin al-Ayyubi (w. 589 H)","Pembebas Al-Quds; kirimkan Fatihah dan doa."],"hist_imam_malik":["Ulama • 11 Rabi'ul Awal","Imam Malik ibn Anas (w. 179 H)","Imam Madinah & pendiri mazhab Maliki (Al-Muwatta); baca Fatihah."],"hist_hijrah_ahmad":["Sejarah • 12 Rabi'ul Awal","Tiba di Madinah (1 H) & Imam Ahmad (w. 241 H)","Selesainya Hijrah & wafatnya pendiri mazhab Hanbali."],"hist_imam_jazuli":["Ulama • 16 Rabi'ul Awal","Imam Muhammad al-Jazuli (w. 870 H)","Pengarang Dala'il al-Khayrat; perbanyak shalawat & Fatihah."],"hist_battle_hattin":["Sejarah • 24 Rabi'ul Akhir","Perang Hattin (583 H)","Kemenangan bersejarah menuju pembebasan Al-Quds."],"hist_battle_mutah":["Sejarah • 1 Jumadil Awal","Perang Mu'tah (8 H)","Mengenang Zaid bin Haritsah, Ja'far ath-Thayyar & Abdullah bin Rawahah."],"hist_constantinople":["Sejarah • 20 Jumadil Awal","Penaklukan Konstantinopel (857 H)","Kemenangan bersejarah di bawah Sultan Muhammad al-Fatih."],"hist_imam_ghazali":["Ulama • 14 Jumadil Akhir","Imam Abu Hamid al-Ghazali (w. 505 H)","Hujjatul Islam, pengarang Ihya' Ulumuddin; baca Fatihah."],"hist_abu_bakr":["Khalifah • 22 Jumadil Akhir","Sayyidina Abu Bakar ash-Shiddiq (r) (w. 13 H)","Wafatnya Khulafaur Rasyidin pertama; baca Fatihah."],"hist_battle_tabuk":["Sejarah • 1 Rajab","Ekspedisi Tabuk (9 H)","Kenang pengorbanan dan keteguhan para Sahabat."],"hist_imam_abu_hanifa":["Ulama • 15 Rajab","Imam Abu Hanifah (w. 150 H)","Pendiri mazhab Hanafi; baca Fatihah."],"hist_imam_nawawi":["Ulama • 24 Rajab","Imam Yahya an-Nawawi (w. 676 H)","Ulama besar Syafi'i, penulis Al-Adzkar & Riyadhus Shalihin."],"hist_imam_muslim":["Ulama • 25 Rajab","Imam Muslim (w. 261 H)","Ahli hadis besar, penyusun Shahih Muslim; baca Fatihah."],"hist_imam_shafii":["Ulama • Akhir Rajab","Imam Syafi'i (w. 204 H)","Pendiri mazhab Syafi'i; kirimkan Fatihah dan doa."],"hist_imam_bukhari":["Ulama • 1 Syawal","Imam Bukhari (w. 256 H)","Penyusun Shahih al-Bukhari; baca Fatihah."],"hist_battle_khandaq":["Sejarah • 8 Syawal","Perang Khandaq (5 H)","Pertahanan Madinah; teladani kesabaran & tawakal."],"hist_battle_hunayn":["Sejarah • 10 Syawal","Perang Hunain (8 H)","Ingat pertolongan Allah dan kerendahan hati."],"hist_imam_haddad":["Ulama • 7 Dzulqa'dah","Imam Abdullah al-Haddad (w. 1132 H)","Penulis Ratib al-Haddad & Wird al-Latif; baca Fatihah & Ratib."],"hist_uthman":["Khalifah • 18 Dzulhijjah","Sayyidina Utsman bin Affan (r) (w. 35 H)","Kesyahidan Khalifah ketiga (Dzun-Nurayn); baca Fatihah."],"hist_umar":["Khalifah • 26 Dzulhijjah","Sayyidina Umar bin Khattab (r) (w. 23 H)","Kesyahidan Khalifah kedua (Al-Faruq); baca Fatihah."]},"ms":{"hist_khaybar":["Sejarah • Muharram","Pembukaan Khaibar (7 H)","Awal Muharram; kenang ketabahan & doa Sayyidina Ali (r)."],"hist_salahuddin":["Sejarah • 27 Safar","Sultan Salahuddin al-Ayyubi (m. 589 H)","Pembebas Al-Quds; hadiahkan Fatihah dan doa."],"hist_imam_malik":["Ulama • 11 Rabiulawal","Imam Malik ibn Anas (m. 179 H)","Imam Madinah & pengasas mazhab Maliki; baca Fatihah."],"hist_hijrah_ahmad":["Sejarah • 12 Rabiulawal","Tiba di Madinah (1 H) & Imam Ahmad (m. 241 H)","Kesempurnaan Hijrah & kewafatan pengasas mazhab Hanbali."],"hist_imam_jazuli":["Ulama • 16 Rabiulawal","Imam Muhammad al-Jazuli (m. 870 H)","Pengarang Dala'il al-Khayrat; perbanyak selawat & Fatihah."],"hist_battle_hattin":["Sejarah • 24 Rabiulakhir","Perang Hattin (583 H)","Kemenangan bersejarah menuju pembebasan Al-Quds."],"hist_battle_mutah":["Sejarah • 1 Jamadilawal","Perang Mu'tah (8 H)","Mengenang Zaid, Ja'far at-Tayyar & Abdullah bin Rawahah."],"hist_constantinople":["Sejarah • 20 Jamadilawal","Pembukaan Constantinople (857 H)","Kejayaan bersejarah dipimpin Sultan Muhammad al-Fatih."],"hist_imam_ghazali":["Ulama • 14 Jamadilakhir","Imam Abu Hamid al-Ghazali (m. 505 H)","Hujjatul Islam, pengarang Ihya' Ulumuddin; baca Fatihah."],"hist_abu_bakr":["Khalifah • 22 Jamadilakhir","Sayyidina Abu Bakar as-Siddiq (r) (m. 13 H)","Kewafatan Khalifah pertama; hadiahkan Fatihah."],"hist_battle_tabuk":["Sejarah • 1 Rejab","Ekspedisi Tabuk (9 H)","Kenang pengorbanan dan keteguhan para Sahabat."],"hist_imam_abu_hanifa":["Ulama • 15 Rejab","Imam Abu Hanifah (m. 150 H)","Pengasas mazhab Hanafi; baca Fatihah."],"hist_imam_nawawi":["Ulama • 24 Rejab","Imam Yahya an-Nawawi (m. 676 H)","Ulama besar Syafi'i, pengarang Al-Azkar & Riyad al-Salihin."],"hist_imam_muslim":["Ulama • 25 Rejab","Imam Muslim (m. 261 H)","Tokoh hadis agung, penyusun Sahih Muslim; baca Fatihah."],"hist_imam_shafii":["Ulama • Akhir Rejab","Imam Syafi'i (m. 204 H)","Pengasas mazhab Syafi'i; baca Fatihah dan doa."],"hist_imam_bukhari":["Ulama • 1 Syawal","Imam Bukhari (m. 256 H)","Penyusun Sahih al-Bukhari; baca Fatihah."],"hist_battle_khandaq":["Sejarah • 8 Syawal","Perang Khandaq (5 H)","Pertahanan Madinah; hayati kesabaran & tawakal."],"hist_battle_hunayn":["Sejarah • 10 Syawal","Perang Hunain (8 H)","Ingat pertolongan Allah dan kerendahan hati."],"hist_imam_haddad":["Ulama • 7 Zulkaedah","Imam Abdullah al-Haddad (m. 1132 H)","Pengarang Ratib al-Haddad & Wird al-Latif; baca Fatihah."],"hist_uthman":["Khalifah • 18 Zulhijjah","Sayyidina Uthman bin Affan (r) (m. 35 H)","Kesyahiadan Khalifah ketiga (Zun-Nurayn); baca Fatihah."],"hist_umar":["Khalifah • 26 Zulhijjah","Sayyidina Umar bin al-Khattab (r) (m. 23 H)","Kesyahiadan Khalifah kedua (Al-Faruq); baca Fatihah."]},"tr":{"hist_khaybar":["Tarih • Muharrem","Hayber Fethi (H. 7)","Muharrem başı; Hz. Ali (r.a.) ve sahabenin sebatını hatırlayın."],"hist_salahuddin":["Tarih • 27 Safer","Selahaddin Eyyubi (v. 589)","Kudüs fatihi; Fatiha okuyun ve dua edin."],"hist_imam_malik":["Alim • 11 Rebiülevvel","İmam Malik (v. 179)","Maliki mezhebinin imamı (Muvatta); Fatiha okuyun."],"hist_hijrah_ahmad":["Tarih • 12 Rebiülevvel","Medine'ye Varış (1) & İmam Ahmed (v. 241)","Hicretin tamamlanması ve Hanbeli imamının anılması."],"hist_imam_jazuli":["Alim • 16 Rebiülevvel","İmam Cezuli (v. 870)","Delailü'l-Hayrat müellifi; salavat ve Fatiha."],"hist_battle_hattin":["Tarih • 24 Rebiülahir","Hıttin Zaferi (H. 583)","Kudüs'ün fethine giden tarihi zafer."],"hist_battle_mutah":["Tarih • 1 Cemaziyelevvel","Mute Gazvesi (H. 8)","Zeyd, Cafer-i Tayyar ve Abdullah b. Revaha (r.a.) yadı."],"hist_constantinople":["Tarih • 20 Cemaziyelevvel","İstanbul'un Fethi (H. 857)","Fatih Sultan Mehmed Han'ın tarihi fethi."],"hist_imam_ghazali":["Alim • 14 Cemaziyelahir","İmam Gazali (v. 505)","Hüccetü'l-İslam, İhya müellifi; Fatiha okuyun."],"hist_abu_bakr":["Halife • 22 Cemaziyelahir","Hz. Ebu Bekir Sıddık (r.a.) (v. 13)","İlk halifenin vefatı; Fatiha ve dua."],"hist_battle_tabuk":["Tarih • 1 Recep","Tebük Seferi (H. 9)","Sahabenin fedakarlığını ve sabrını hatırlayın."],"hist_imam_abu_hanifa":["Alim • 15 Recep","İmam-ı Azam Ebu Hanife (v. 150)","Hanefi mezhebinin kurucusu; Fatiha okuyun."],"hist_imam_nawawi":["Alim • 24 Recep","İmam Nevevi (v. 676)","El-Ezkar ve Riyazü's-Salihin müellifi."],"hist_imam_muslim":["Alim • 25 Recep","İmam Müslim (v. 261)","Sahih-i Müslim derleyicisi; Fatiha okuyun."],"hist_imam_shafii":["Alim • Recep Sonu","İmam Şafii (v. 204)","Şafii mezhebinin kurucusu; Fatiha ve dua."],"hist_imam_bukhari":["Alim • 1 Şevval","İmam Buhari (v. 256)","Sahih-i Buhari derleyicisi; Fatiha okuyun."],"hist_battle_khandaq":["Tarih • 8 Şevval","Hendek Gazvesi (H. 5)","Sabrı ve Allah'a tevekkülü hatırlayın."],"hist_battle_hunayn":["Tarih • 10 Şevval","Huneyn Gazvesi (H. 8)","Zaferde tevazuyu ve Allah'ın yardımını anın."],"hist_imam_haddad":["Alim • 7 Zilkade","İmam Abdullah el-Haddad (v. 1132)","Ratibü'l-Haddad müellifi; Fatiha ve Ratib okuyun."],"hist_uthman":["Halife • 18 Zilhicce","Hz. Osman b. Affan (r.a.) (v. 35)","Üçüncü halife Zinnureyn'in şehadeti; Fatiha."],"hist_umar":["Halife • 26 Zilhicce","Hz. Ömer b. Hattab (r.a.) (v. 23)","İkinci halife Faruk'un şehadeti; Fatiha."]},"fa":{"hist_khaybar":["تاریخ • محرم","فتح خیبر (۷ هـ)","آغاز محرم؛ یادآوری استقامت و دعای حضرت علی (رض)."],"hist_salahuddin":["تاریخ • ۲۷ صفر","سلطان صلاح‌الدین ایوبی (۵۸۹ هـ)","آزادکننده قدس شریف؛ فاتحه و دعا نثار کنید."],"hist_imam_malik":["امام • ۱۱ ربیع‌الاول","امام مالک بن انس (۱۷۹ هـ)","مؤسس مذهب مالکی و صاحب موطأ؛ فاتحه بخوانید."],"hist_hijrah_ahmad":["تاریخ • ۱۲ ربیع‌الاول","ورود به مدینه (۱ هـ) و امام احمد (۲۴۱ هـ)","اتمام هجرت و یادبود مؤسس مذهب حنبلی."],"hist_imam_jazuli":["امام • ۱۶ ربیع‌الاول","امام محمد جزولی (۸۷۰ هـ)","مؤلف دلائل الخیرات؛ صلوات و فاتحه بسیار بخوانید."],"hist_battle_hattin":["تاریخ • ۲۴ ربیع‌الثانی","نبرد حطین (۵۸۳ هـ)","پیروزی تاریخی زمینه‌ساز آزادی بیت‌المقدس."],"hist_battle_mutah":["تاریخ • ۱ جمادی‌الاول","غزوه موته (۸ هـ)","یادبود زید، جعفر طیار و عبدالله بن رواحه (رض)."],"hist_constantinople":["تاریخ • ۲۰ جمادی‌الاول","فتح قسطنطنیه (۸۵۷ هـ)","فتح تاریخی به فرماندهی سلطان محمد فاتح."],"hist_imam_ghazali":["امام • ۱۴ جمادی‌الثانی","امام ابو حامد غزالی (۵۰۵ هـ)","حجةالاسلام، مؤلف احیاء علوم‌الدین؛ فاتحه بخوانید."],"hist_abu_bakr":["خلیفه • ۲۲ جمادی‌الثانی","حضرت ابوبکر صدیق (رض) (۱۳ هـ)","رحلت نخستین خلیفه راشد؛ فاتحه و دعا."],"hist_battle_tabuk":["تاریخ • ۱ رجب","غزوه تبوک (۹ هـ)","یادآوری فداکاری و استقامت صحابه."],"hist_imam_abu_hanifa":["امام • ۱۵ رجب","امام ابو حنیفه (۱۵۰ هـ)","مؤسس مذهب حنفی؛ فاتحه بخوانید."],"hist_imam_nawawi":["امام • ۲۴ رجب","امام یحیی نووی (۶۷۶ هـ)","عالم بزرگ شافعی، مؤلف الاذکار و ریاض‌الصالحین."],"hist_imam_muslim":["امام • ۲۵ رجب","امام مسلم (۲۶۱ هـ)","محدث بزرگ و گردآورنده صحیح مسلم؛ فاتحه."],"hist_imam_shafii":["امام • پایان رجب","امام شافعی (۲۰۴ هـ)","مؤسس مذهب شافعی؛ فاتحه و دعا نثار کنید."],"hist_imam_bukhari":["امام • ۱ شوال","امام بخاری (۲۵۶ هـ)","گردآورنده صحیح بخاری؛ فاتحه بخوانید."],"hist_battle_khandaq":["تاریخ • ۸ شوال","غزوه خندق (۵ هـ)","یادآوری صبر و توکل بر خداوند در دفاع از مدینه."],"hist_battle_hunayn":["تاریخ • ۱۰ شوال","غزوه حنین (۸ هـ)","یاری خداوند و تواضع در پیروزی."],"hist_imam_haddad":["امام • ۷ ذیقعده","امام عبدالله حداد (۱۱۳۲ هـ)","مؤلف راتب حداد و ورد لطیف؛ فاتحه و راتب."],"hist_uthman":["خلیفه • ۱۸ ذیحجه","حضرت عثمان بن عفان (رض) (۳۵ هـ)","شهادت سومین خلیفه راشد ذوالنورین؛ فاتحه."],"hist_umar":["خلیفه • ۲۶ ذیحجه","حضرت عمر بن خطاب (رض) (۲۳ هـ)","شهادت دومین خلیفه راشد فاروق؛ فاتحه."]},"fr":{"hist_khaybar":["Histoire • Muharram","Conquête de Khaybar (7 H)","Début de Muharram ; rappelez-vous la persévérance de Ali (r)."],"hist_salahuddin":["Histoire • 27 Safar","Sultan Saladin (m. 589 H)","Libérateur d'Al-Qods ; récitez Al-Fatiha et invoquez."],"hist_imam_malik":["Savant • 11 Rabi' I","Imam Malik ibn Anas (m. 179 H)","Fondateur de l'école malikite (Al-Muwatta) ; récitez Al-Fatiha."],"hist_hijrah_ahmad":["Histoire • 12 Rabi' I","Arrivée à Médine (1 H) & Imam Ahmad (m. 241 H)","Fin de l'Hégire et décès du fondateur de l'école hanbalite."],"hist_imam_jazuli":["Savant • 16 Rabi' I","Imam Al-Jazuli (m. 870 H)","Auteur de Dala'il al-Khayrat ; multipliez les Salawat."],"hist_battle_hattin":["Histoire • 24 Rabi' II","Bataille de Hattin (583 H)","Victoire décisive menant à la libération d'Al-Qods."],"hist_battle_mutah":["Histoire • 1 Joumada I","Bataille de Mu'tah (8 H)","Mémoire de Zayd, Ja'far at-Tayyar et Abdullah ibn Rawahah."],"hist_constantinople":["Histoire • 20 Joumada I","Conquête de Constantinople (857 H)","Jalons historiques sous le Sultan Mehmed II al-Fatih."],"hist_imam_ghazali":["Savant • 14 Joumada II","Imam Al-Ghazali (m. 505 H)","Hujjat al-Islam, auteur d'Ihya' Ulum al-Din ; Fatiha."],"hist_abu_bakr":["Calife • 22 Joumada II","Sayyiduna Abu Bakr as-Siddiq (r) (m. 13 H)","Décès du premier calife bien-guidé ; récitez Al-Fatiha."],"hist_battle_tabuk":["Histoire • 1 Rajab","Expédition de Tabuk (9 H)","Rappelez-vous le sacrifice et la constance des Compagnons."],"hist_imam_abu_hanifa":["Savant • 15 Rajab","Imam Abu Hanifa (m. 150 H)","Fondateur de l'école hanafite ; récitez Al-Fatiha."],"hist_imam_nawawi":["Savant • 24 Rajab","Imam An-Nawawi (m. 676 H)","Grand savant chafiite, auteur d'Al-Adhkar et Riyad as-Salihin."],"hist_imam_muslim":["Savant • 25 Rajab","Imam Muslim (m. 261 H)","Compilateur de Sahih Muslim ; récitez Al-Fatiha."],"hist_imam_shafii":["Savant • Fin Rajab","Imam Ash-Shafi'i (m. 204 H)","Fondateur de l'école chafiite ; récitez Al-Fatiha."],"hist_imam_bukhari":["Savant • 1 Chawwal","Imam Al-Bukhari (m. 256 H)","Compilateur de Sahih al-Bukhari ; récitez Al-Fatiha."],"hist_battle_khandaq":["Histoire • 8 Chawwal","Bataille du Fossé (5 H)","Défense de Médine ; méditez la patience et la confiance en Allah."],"hist_battle_hunayn":["Histoire • 10 Chawwal","Bataille de Hunayn (8 H)","Rappelez-vous le secours d'Allah et l'humilité."],"hist_imam_haddad":["Savant • 7 Dhou al-Qi'da","Imam Al-Haddad (m. 1132 H)","Auteur du Ratib al-Haddad ; récitez Al-Fatiha et le Ratib."],"hist_uthman":["Calife • 18 Dhou al-Hijja","Sayyiduna Uthman ibn Affan (r) (m. 35 H)","Martyre du troisième calife ; récitez Al-Fatiha."],"hist_umar":["Calife • 26 Dhou al-Hijja","Sayyiduna Umar ibn al-Khattab (r) (m. 23 H)","Martyre du deuxième calife ; récitez Al-Fatiha."]},"es":{"hist_khaybar":["Historia • Muharram","Conquista de Jaybar (7 H)","Inicio de Muharram; recuerda la firmeza de Ali (r)."],"hist_salahuddin":["Historia • 27 Safar","Sultán Saladino (m. 589 H)","Libertador de Al-Quds; recita Al-Fatiha y haz Dua."],"hist_imam_malik":["Sabio • 11 Rabi' I","Imam Malik ibn Anas (m. 179 H)","Fundador de la escuela malikí (Al-Muwatta); recita Al-Fatiha."],"hist_hijrah_ahmad":["Historia • 12 Rabi' I","Llegada a Medina (1 H) e Imam Ahmad (m. 241 H)","Fin de la Hégira y fallecimiento del fundador hanbalí."],"hist_imam_jazuli":["Sabio • 16 Rabi' I","Imam Al-Yázuli (m. 870 H)","Autor de Dala'il al-Jayrat; aumenta las Salawat."],"hist_battle_hattin":["Historia • 24 Rabi' II","Batalla de Hattin (583 H)","Victoria decisiva hacia la liberación de Al-Quds."],"hist_battle_mutah":["Historia • 1 Yumada I","Batalla de Mu'tah (8 H)","Recuerdo de Zayd, Ya'far y Abdullah ibn Rawahah."],"hist_constantinople":["Historia • 20 Yumada I","Conquista de Constantinopla (857 H)","Hito histórico bajo el Sultán Mehmed al-Fatih."],"hist_imam_ghazali":["Sabio • 14 Yumada II","Imam Al-Ghazali (m. 505 H)","Hujjat al-Islam, autor de Ihya' Ulum al-Din; Fatiha."],"hist_abu_bakr":["Califa • 22 Yumada II","Sayyiduna Abu Bakr as-Siddiq (r) (m. 13 H)","Fallecimiento del primer califa bien guiado; Al-Fatiha."],"hist_battle_tabuk":["Historia • 1 Rayab","Expedición de Tabuk (9 H)","Recuerda el sacrificio y firmeza de los Compañeros."],"hist_imam_abu_hanifa":["Sabio • 15 Rayab","Imam Abu Hanifa (m. 150 H)","Fundador de la escuela hanafí; recita Al-Fatiha."],"hist_imam_nawawi":["Sabio • 24 Rayab","Imam An-Nawawi (m. 676 H)","Gran erudito shafi'í, autor de Al-Adhkar y Riyad as-Salihin."],"hist_imam_muslim":["Sabio • 25 Rayab","Imam Muslim (m. 261 H)","Compilador de Sahih Muslim; recita Al-Fatiha."],"hist_imam_shafii":["Sabio • Fin de Rayab","Imam Ash-Shafi'i (m. 204 H)","Fundador de la escuela shafi'í; recita Al-Fatiha."],"hist_imam_bukhari":["Sabio • 1 Shawwal","Imam Al-Bujari (m. 256 H)","Compilador de Sahih al-Bujari; recita Al-Fatiha."],"hist_battle_khandaq":["Historia • 8 Shawwal","Batalla de la Trinchera (5 H)","Defensa de Medina; paciencia y confianza en Allah."],"hist_battle_hunayn":["Historia • 10 Shawwal","Batalla de Hunayn (8 H)","Recuerda la ayuda de Allah y la humildad."],"hist_imam_haddad":["Sabio • 7 Dhul Qi'dah","Imam Al-Haddad (m. 1132 H)","Autor de Ratib al-Haddad; recita Al-Fatiha y el Ratib."],"hist_uthman":["Califa • 18 Dhul Hijjah","Sayyiduna Uthman ibn Affan (r) (m. 35 H)","Martirio del tercer califa; recita Al-Fatiha."],"hist_umar":["Califa • 26 Dhul Hijjah","Sayyiduna Umar ibn al-Jattab (r) (m. 23 H)","Martirio del segundo califa; recita Al-Fatiha."]},"zh":{"hist_khaybar":["历史 • 穆哈兰姆月","海巴尔之战胜利 (伊历7年)","铭记阿里（愿主喜悦）的坚忍与祈祷。"],"hist_salahuddin":["历史 • 2月27日","萨拉丁·阿尤比苏丹 (伊历589年)","解放耶路撒冷的英雄；为其诵念开端章与祈祷。"],"hist_imam_malik":["学者 • 3月11日","伊玛目马立克 (伊历179年)","马立克学派创始人（《穆瓦塔圣训集》）；诵开端章。"],"hist_hijrah_ahmad":["历史 • 3月12日","抵达麦地那 (1年) 与伊玛目艾哈迈德 (241年)","迁徙完成及罕百里学派创始人逝世纪念。"],"hist_imam_jazuli":["学者 • 3月16日","伊玛目杰祖利 (伊历870年)","《善行指南》作者；多赞圣并诵开端章。"],"hist_battle_hattin":["历史 • 4月24日","哈丁战役 (伊历583年)","引领耶路撒冷重获自由的历史性胜利。"],"hist_battle_mutah":["历史 • 5月1日","穆台战役 (伊历8年)","缅怀宰德、贾法尔及阿卜杜拉·本·拉瓦哈等烈士。"],"hist_constantinople":["历史 • 5月20日","君士坦丁堡光复 (伊历857年)","征服者穆罕默德二世领导的历史性胜利。"],"hist_imam_ghazali":["学者 • 6月14日","伊玛目安萨里 (伊历505年)","伊斯兰的明证，《圣学复苏》作者；诵开端章。"],"hist_abu_bakr":["哈里发 • 6月22日","艾布·伯克尔·西迪格 (伊历13年)","首位正统哈里发归真纪念；诵开端章与祈祷。"],"hist_battle_tabuk":["历史 • 7月1日","泰布克远征 (伊历9年)","铭记圣门弟子的奉献与坚定。"],"hist_imam_abu_hanifa":["学者 • 7月15日","伊玛目艾布·哈尼法 (伊历150年)","哈乃斐法学派创始人；诵开端章。"],"hist_imam_nawawi":["学者 • 7月24日","伊玛目脑威 (伊历676年)","沙斐仪派大学者，《赞词集》《清廉者花园》作者。"],"hist_imam_muslim":["学者 • 7月25日","伊玛目穆斯林 (伊历261年)","《穆斯林圣训实录》编纂者；诵开端章。"],"hist_imam_shafii":["学者 • 7月末","伊玛目沙斐仪 (伊历204年)","沙斐仪法学派创始人；诵开端章与祈祷。"],"hist_imam_bukhari":["学者 • 10月1日","伊玛目布哈里 (伊历256年)","《布哈里圣训实录》编纂者；诵开端章。"],"hist_battle_khandaq":["历史 • 10月8日","壕沟之战 (伊历5年)","麦地那保卫战；铭记忍耐与托靠真主。"],"hist_battle_hunayn":["历史 • 10月10日","胡奈因之战 (伊历8年)","铭记真主的襄助与胜利中的谦卑。"],"hist_imam_haddad":["学者 • 11月7日","伊玛目哈达德 (伊历1132年)","《哈达德赞词集》作者；诵开端章与拉提卜。"],"hist_uthman":["哈里发 • 12月18日","奥斯曼·本·阿凡 (伊历35年)","第三任正统哈里发殉教纪念；诵开端章。"],"hist_umar":["哈里发 • 12月26日","欧麦尔·本·赫塔卜 (伊历23年)","第二任正统哈里发殉教纪念；诵开端章。"]},"la":{"hist_khaybar":["Historia • Muharram","Victoria Khaybar (7 H)","Initium Muharram; memento constantiae Ali (r)."],"hist_salahuddin":["Historia • 27 Safar","Sultanus Saladinus (589 H)","Liberator Al-Quds; recita Fatihah et ora."],"hist_imam_malik":["Doctor • 11 Rabi' I","Imam Malik ibn Anas (179 H)","Conditor scholae Maliki (Al-Muwatta); recita Fatihah."],"hist_hijrah_ahmad":["Historia • 12 Rabi' I","Adventus Medinam (1 H) et Imam Ahmad (241 H)","Finis Hegirae et memoria conditoris Hanbali."],"hist_imam_jazuli":["Doctor • 16 Rabi' I","Imam Al-Jazuli (870 H)","Auctor Dala'il al-Khayrat; multiplica Salawat."],"hist_battle_hattin":["Historia • 24 Rabi' II","Proelium Hattin (583 H)","Victoria magna ad liberationem Al-Quds."],"hist_battle_mutah":["Historia • 1 Jumada I","Proelium Mu'tah (8 H)","Memoria Zayd, Ja'far et Abdullah ibn Rawahah."],"hist_constantinople":["Historia • 20 Jumada I","Expugnatio Constantinopolis (857 H)","Victoria sub Sultano Mehmed al-Fatih."],"hist_imam_ghazali":["Doctor • 14 Jumada II","Imam Al-Ghazali (505 H)","Hujjat al-Islam, auctor Ihya' Ulum al-Din."],"hist_abu_bakr":["Calipha • 22 Jumada II","Abu Bakr as-Siddiq (r) (13 H)","Transitus primi Caliphae; recita Fatihah."],"hist_battle_tabuk":["Historia • 1 Rajab","Expeditio Tabuk (9 H)","Memento sacrificii et constantiae Sociorum."],"hist_imam_abu_hanifa":["Doctor • 15 Rajab","Imam Abu Hanifa (150 H)","Conditor scholae Hanafi; recita Fatihah."],"hist_imam_nawawi":["Doctor • 24 Rajab","Imam An-Nawawi (676 H)","Magnus scholaris Shafi'i, auctor Al-Adhkar."],"hist_imam_muslim":["Doctor • 25 Rajab","Imam Muslim (261 H)","Collector Sahih Muslim; recita Fatihah."],"hist_imam_shafii":["Doctor • Finis Rajab","Imam Ash-Shafi'i (204 H)","Conditor scholae Shafi'i; recita Fatihah."],"hist_imam_bukhari":["Doctor • 1 Shawwal","Imam Al-Bukhari (256 H)","Collector Sahih al-Bukhari; recita Fatihah."],"hist_battle_khandaq":["Historia • 8 Shawwal","Proelium Fossae (5 H)","Patientia et fiducia in Deo in defensione Medinae."],"hist_battle_hunayn":["Historia • 10 Shawwal","Proelium Hunayn (8 H)","Memento auxilii Dei et humilitatis."],"hist_imam_haddad":["Doctor • 7 Dhul Qi'dah","Imam Al-Haddad (1132 H)","Auctor Ratib al-Haddad; recita Fatihah."],"hist_uthman":["Calipha • 18 Dhul Hijjah","Uthman ibn Affan (r) (35 H)","Martyrium tertii Caliphae; recita Fatihah."],"hist_umar":["Calipha • 26 Dhul Hijjah","Umar ibn al-Khattab (r) (23 H)","Martyrium secundi Caliphae; recita Fatihah."]}}};
