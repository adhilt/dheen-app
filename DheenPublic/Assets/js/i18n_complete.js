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

  const ABOUT_I18N = {"ar":{"sub":"دليل الأزرار والإيماءات والميزات","s1":"١. الأزرار والاختصارات","s2":"٢. الإيماءات واللمس","s3":"٣. القرآن والبحث والتقويم","t1":"التمرير التلقائي والتمييز","b1":"اضغط مرة واحدة على زر التمرير التلقائي أو التمييز في الأعلى لفتح الشريط السفلي (تشغيل/إيقاف، تغيير الوضع، ومستوى السرعة 0–250). اضغط مطولاً 5 ثوانٍ لتبديل الوضع مباشرة.","t2":"زر العلامة والشارة الزجاجية","b2":"• لوضع العلامة: انقر 3 مرات مع التثبيت 0.75 ثانية في الموضع المطلوب.<br>• للانتقال للعلامة: اضغط مرة على الزر البيضاوي في الأعلى.<br>• لإزالة العلامة والعودة للبداية: اضغط مطولاً 3 ثوانٍ على الزر البيضاوي أو العلامة.","t3":"الخطوط والألوان والعرض","p3":"الأسطر الملونة PDF","b3":"استخدم زر الخط (أو زر الإعدادات في المصحف) لتغيير حجم الخط وتباعد الأسطر وألوان الخلفية والتمييز والأسطر الملونة؛ تُحفظ التغييرات تلقائياً.","t4":"المفضلة والمشاركة والرفع والتعديل والحذف","b4":"• المفضلة: اضغط مطولاً ثانيتين على أي بطاقة أو اضغط أيقونة القلب داخل القارئ.<br>• المشاركة: عبر زر المشاركة.<br>• الرفع: أضف ملفات PDF وDOCX وTXT من القائمة.<br>• التعديل/الحذف: فعّلها من الإعدادات.","t5":"جميع إيماءات اللمس","b5":"• التكبير بإصبعين مع ثبات السطر.<br>• النقر 3 مرات مع التثبيت 0.75 ثانية لوضع العلامة.<br>• النقر 3 مرات لفتح شريط التمرير التلقائي.<br>• الضغط ثانيتين على كلمة في وضع التمييز للانتقال إليها.<br>• زر الرجوع يغلق النوافذ بالترتيب.","t6":"ميزات القرآن والبحث والتقويم","b6":"• خطوط المصحف (الأندلس والمدينة) مع عرض آية بآية أو مصحف متصل.<br>• البحث المباشر مثل 1:5 للانتقال للآية فوراً.<br>• جرس التنبيهات يعرض أوقات الصلوات والأذكار والهجري."}};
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
