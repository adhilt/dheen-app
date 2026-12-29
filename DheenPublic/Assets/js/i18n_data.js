// Dheen App — 15-Language Engine (Core ml/en/ar inline; 12 languages compressed in lang/bundle_<lang>.json.gz)
const SUPPORTED_LANGUAGES = [{"code":"ml","label":"മലയാളം","rtl":false},{"code":"en","label":"English","rtl":false},{"code":"ar","label":"العربية","rtl":true},{"code":"ta","label":"தமிழ்","rtl":false},{"code":"hi","label":"हिन्दी","rtl":false},{"code":"kn","label":"ಕನ್ನಡ","rtl":false},{"code":"bn","label":"বাংলা","rtl":false},{"code":"id","label":"Indonesia","rtl":false},{"code":"ms","label":"Melayu","rtl":false},{"code":"tr","label":"Türkçe","rtl":false},{"code":"fa","label":"فارسی","rtl":true},{"code":"fr","label":"Français","rtl":false},{"code":"es","label":"Español","rtl":false},{"code":"zh","label":"中文","rtl":false},{"code":"la","label":"Latina","rtl":false}];
const HIJRI_MONTHS_I18N = {"ml":["","മുഹർറം","സഫർ","റബീഉൽ അവ്വൽ","റബീഉൽ ആഖിർ","ജുമാദുൽ അവ്വൽ","ജുമാദുൽ ആഖിർ","റജബ്","ശഅ്ബാൻ","റമളാൻ","ശവ്വാൽ","ദുൽഖഅദ്","ദുൽഹിജ്ജ"],"en":["","Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Sha'ban","Ramadan","Shawwal","Dhul Qi'dah","Dhul Hijjah"],"ar":["","مُحَرَّم","صَفَر","رَبِيع الأَوَّل","رَبِيع الآخِر","جُمَادَى الأُولَى","جُمَادَى الآخِرَة","رَجَب","شَعْبَان","رَمَضَان","شَوَّال","ذُو القَعْدَة","ذُو الحِجَّة"]};
const I18N_EXTRA = {"ar":{"appName":"تطبيق دين","appSub":"القرآن الكريم • الأذكار • الأدعية • الموالد","home":"الأقسام","quran":"القرآن الكريم","dikr":"الأذكار","dua":"الأدعية","swalath":"الصلوات","moulid":"الموالد","baith":"الأبيات والقصائد","malapatt":"قصائد مالا","ratheeb":"الرواتب","hajj":"الحج والعمرة","others":"متفرقات","doubt":"العقيدة والشبهات","aqeedah":"العقيدة","qiblaFinder":"اتجاه القبلة","compass":"البوصلة","settings":"الإعدادات","about":"حول التطبيق","uploadBtn":"رفع ملف","share":"مشاركة","searchPlaceholder":"بحث...","searchSectionPlaceholder":"ابحث في هذا القسم...","continueReciting":"متابعة التلاوة","favourites":"المفضلة","resume":"استئناف","openItem":"فتح","surah":"سورة","ayah":"آية","juz":"جزء","surahs":"السور","ajzaa":"الأجزاء","tafsir":"التفسير","surahsCount":"١١٤ سورة","itemsUnit":"عنصر","counterTitle":"العداد","createPlus":"إضافة +","reset":"إعادة ضبط","target":"الهدف","cycles":"الأشواط المكتملة","unlimited":"بلا حد","tapToCount":"المس للعد أو اضغط زر الصوت","heading":"الاتجاه","distance":"المسافة","calibratingCompass":"جاري معايرة البوصلة...","qiblaAligned":"أنت متجه نحو القبلة","fontAndDisplay":"العرض والخطوط","theme":"الوضع الداكن","language":"اللغة","languageDesc":"اختر لغة التطبيق","uiScale":"حجم الواجهة","back":"رجوع","itemsCount":"عنصر","liveNotif":"إشعار المواقيت المباشر","liveNotifDesc":"عرض التاريخ الهجري والأذان والأذكار في شريط الإشعارات","notifTitle":"أذكار وأدعية اليوم الخاصة","prayerCol":"الصلاة","adhanCol":"الأذان","qazaCol":"انتهاء الوقت","prayerFajr":"الفجر","prayerDhuhr":"الظهر","prayerJumuah":"الجمعة","prayerAsr":"العصر","prayerMaghrib":"المغرب","prayerIsha":"العشاء","prayerLuha":"الضحى","prayerTarawih":"التراويح","rawatibBadge":"السنن الرواتب","beforeLabel":"قبلها","afterLabel":"بعدها","twoRakatsMuakkadah":"ركعتان (مؤكدة)","fourRakatsTwoMuakkadah":"٤ ركعات (٢ مؤكدة)","fourRakats":"٤ ركعات","twoRakats":"ركعتان","twoRakatsMuakkadahWitr":"ركعتان (مؤكدة) + الوتر","noneLabel":"لا يوجد","untilLabel":"حتى","adhanLabel":"أذان","nextAdhanLabel":"الأذان القادم","nowLabel":"الآن","upcomingDatesTitle":"المناسبات الهجرية القادمة","doubtHeader":"العقيدة • دليل الأسئلة","doubtScopeNotice":"يحتوي هذا المساعد البحثي على إجابات موثوقة من كتب أهل السنة والجماعة حول العقيدة، والإلحاد، ومسائل السنة والوهابية.","doubtPromptIntro":"عند كتابة أي سؤال، استخدم هذه الكلمات المفتاحية للحصول على:","doubtProofDesc":"يذكر اسم الكتاب والمجلد ورقم الصفحة كمرجع موثق بين قوسين مع الإجابة.","doubtDetailDesc":"يوضح معاني المصطلحات الشرعية والعربية الصعبة بين قوسين مباشرة.","doubtOnlyTag":"only (في نهاية السؤال)","doubtOnlyDesc":"يبدأ دراسة موسعة ومعمقة جداً للموضوع دون اختصار.","doubtContinueDesc":"بعد استخدام only، إذا ظهر رمز 👇 فاكْتُب continue فقط حتى يظهر End.","doubtHumanDesc":"يصيغ الإجابة بأسلوب بشري سلس دون نقاط أو عناوين.","doubtCharLimitFmt":"يحدد طول الإجابة بـ {n} حرفاً بدقة.","doubtDotsTag":".. (نقطتان)","doubtDotsDesc":"إذا وردت أفكار مخالفة للإسلام أو لأهل السنة والجماعة فستُعلَّم بهذه العلامة (..).","doubtContinueBtn":"متابعة • فتح المساعد البحثي","themeDesc":"التبديل بين الوضع الفاتح والداكن OLED","allowDelete":"تفعيل وضع الحذف","allowDeleteDesc":"إظهار أيقونة الحذف على الملفات","allowEdit":"تفعيل وضع تعديل الأسماء","allowEditDesc":"إظهار أيقونة القلم لتعديل أسماء الملفات والأقسام","fixWeirdFiles":"تحسين تنسيق الملفات","fixWeirdFilesDesc":"تنسيق النصوص القديمة بشكل مقروء ومرتب","restoreDefaults":"استعادة الملفات الافتراضية","restoreDefaultsDesc":"إعادة إظهار جميع الكتب والأدعية المحذوفة","contentFontSize":"حجم خط القراءة","arabicFontSize":"حجم الخط العربي","arabicFont":"الخط العربي","arabicFontDesc":"اختر خط المصحف والنصوص العربية","autoscroll":"التمرير التلقائي","speed":"السرعة","page":"صفحة","aboutTitle":"دليل التطبيق والميزات","uploadTitle":"رفع مستند جديد","uploadFilePrompt":"اضغط لاختيار ملف (PDF، DOCX، TXT...)","selectCategory":"اختر القسم","itemTitle":"اسم الملف","saveToApp":"حفظ في التطبيق","deleteItem":"حذف الملف","noItemsFound":"لم يتم العثور على نتائج","pdfLoading":"جاري التحميل...","notebookUrlTitle":"رابط NotebookLM (للاستفسار)","notebookUrlDesc":"رابط مخصص (اتركه فارغاً لاستخدام الدفتر الافتراضي)","notebookUrlPlaceholder":"الصق رابط الدفتر المخصص (اختياري)","clearBtn":"مسح","meccan":"مكية","medinan":"مدنية","verses":"آيات","juzLabel":"الجزء","quranTypoTitle":"إعدادات عرض المصحف والخطوط","englishNameLabel":"الاسم بالإنجليزية","malayalamNameLabel":"الاسم بالماليالامية","prayerSubhWindow":"وقت الصبح والصباح","prayerDhuhrWindow":"وقت الظهر","prayerAsrWindow":"وقت العصر","prayerMaghribWindow":"وقت المغرب","prayerIshaWindow":"وقت العشاء","adhanSubh":"أذان الصبح","adhanDhuhr":"أذان الظهر","adhanAsr":"أذان العصر","adhanMaghrib":"أذان المغرب","adhanIsha":"أذان العشاء","untilMidnight":"حتى منتصف الليل 12:00 ص","noFavouritesYet":"لا توجد مفضلات بعد","noFavouritesDesc":"اضغط مع الاستمرار ثانيتين على أي سورة أو تفسير أو كتاب لإضافته هنا","holdToRemove":"اضغط مع الاستمرار ثانيتين للإزالة","traditionalWork":"عمل تراثي أصيل","customUpload":"ملف مرفوع","holyQuranCommentary":"تفسير القرآن الكريم","booksAndDuas":"الكتب والأدعية","adhanJumua":"أذان الجمعة","tracker":"تذكير","trackerFull":"تذكير","trackerBadge":"يومي","generalFolder":"عام","foldersLabel":"مجلدات","quranRemLabel":"القرآن","quranRemHint":"أجزاء تلاوة القرآن اليومية أو حسب الوقت","prayerTrackLabel":"الصلاة","prayerTrackHint":"ضع علامة عند أداء الصلاة، وإلا تُحسب قضاءً","disabledHint":"فعّل المفتاح للبدء","allPrayersDone":"لا توجد صلوات متبقية","noQuranTargets":"لا توجد أجزاء متبقية","pendingQazaTag":"قضاء","prayerDoneToast":"تم تسجيل الصلاة","quranRemOnToast":"تم تفعيل تذكير القرآن","quranRemOffToast":"تم إيقاف تذكير القرآن","prayerTrackOnToast":"تم تفعيل متابعة الصلاة","prayerTrackOffToast":"تم إيقاف متابعة الصلاة","pageShort":"صفحة","dailyShort":"يومي","waqtShort":"وقت","trackerSetBtn":"ضبط","shortMonths":"يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر","tapToReciteShort":"اضغط للتلاوة","quranTargetDoneToast":"تم إنهاء الجزء وحذفه","quranAlarmEnabledLabel":"تفعيل التذكير","quranAlarmTurnOff":"إيقاف","quranAlarmResetNote":"إعادة الضبط تحذف الأجزاء المتبقية وتعيد الصفحة إلى 1 وتوقف التذكير.","azanMoonBtnTitle":"منبّه الأذان ورؤية الهلال","moonSightLabel":"رؤية الهلال","moonSightDesc":"تفعيل منبّه يشبه المكالمة عند إعلان رؤية هلال الشهر الجديد (حتى عند إغلاق التطبيق)","moonSightedTitle":"تمت رؤية الهلال!","moonSightBadge":"دين • رؤية الهلال","moonMonthStartedFmt":"بدأ شهر {m}","moonCheckRuleNote":"الفحص فقط في يومي 29 و30 من أذان المغرب حتى 1.5 ساعة بعده (كل 10 دقائق)؛ ولا فحص في غير ذلك.","moonOnShort":"الهلال مفعّل","moonOffShort":"مغلق","permOpenSettings":"فتح الإعدادات","permNotNow":"ليس الآن","permLocationTitle":"مطلوب إذن الموقع","permLocationMsg":"اسمح بالوصول إلى الموقع وشغّل GPS لحساب أوقات الأذان واتجاه القبلة بدقة.","permLocationOffMsg":"الموقع (GPS) مغلق على هاتفك. شغّله للحصول على أوقات الأذان والقبلة بدقة.","permNotifTitle":"مطلوب إذن الإشعارات","permNotifMsg":"اسمح بالإشعارات لتظهر تذكيرات الصلاة والأذكار والتنبيهات حتى عند إغلاق التطبيق.","permOverlayTitle":"مطلوب إذن الظهور فوق التطبيقات","permOverlayMsg":"فعّل «الظهور فوق التطبيقات الأخرى» ليظهر منبّه الأذان ورؤية الهلال على الشاشة.","permAlarmTitle":"مطلوب إذن المنبّه الدقيق","permAlarmMsg":"اسمح بـ «المنبّهات والتذكيرات» ليدق منبّه الأذان والهلال في الدقيقة الدقيقة.","baithLinesTitle":"نمط أبيات / أسطر القصيدة","baithRedColor":"لون السطر الأحمر","baithBlueColor":"لون السطر الأزرق","baithLineBoldness":"سمك أبيات / أسطر القصيدة","guidedReadingTitle":"متابع القراءة الموجهة","guidedStyleGlass":"زجاج سائل","guidedStyleColor":"تظليل لوني","guidedFlowFluid":"انسياب مستمر","guidedFlowWord":"كلمة بكلمة","guidedAyahHighlight":"لون وشفافية تظليل الآية","guidedParaHighlight":"لون وشفافية تظليل الفقرة","guidedWordFollower":"لون وشفافية متابع الكلمة","paperPitchBlack":"أسود داكن","paperDarkSlate":"رمادي داكن","paperNightDark":"داكن ليلي","paperWarmSepia":"سيبيا دافئ","paperMushafCream":"كريم المصحف","paperMintTeal":"نعناعي","paperQuranMint":"نعناعي قرآني","paperPureWhite":"أبيض نقي","viewAyahByAyah":"آية بآية","viewContinuousMushaf":"مصحف متصل","strokeNone":"بدون","weightBold":"عريض","weightNormal":"عادي","fixWeirdOnToast":"تم تفعيل تحسين الملفات","fixWeirdOffToast":"تمت استعادة العرض العادي للملفات"}};
const OCCASION_TERMS_I18N = {"ar":{},"hi":{},"ta":{},"kn":{},"bn":{},"id":{},"ms":{},"tr":{},"fa":{},"fr":{},"es":{},"zh":{},"la":{}};

window._SURAH_TITLES_I18N = window._SURAH_TITLES_I18N || {};
window._ITEM_TITLES_I18N = window._ITEM_TITLES_I18N || {};
window._ABOUT_I18N_DYNAMIC = window._ABOUT_I18N_DYNAMIC || {};
window._UI_DEEP_DYNAMIC = window._UI_DEEP_DYNAMIC || {};
window._LOADED_LANG_BUNDLES = { ml: true, en: true, ar: true };
window._LOADING_LANG_PROMISES = {};

async function ensureLanguageLoaded(lang) {
  if (!lang || window._LOADED_LANG_BUNDLES[lang]) return true;
  if (window._LOADING_LANG_PROMISES[lang]) return window._LOADING_LANG_PROMISES[lang];
  window._LOADING_LANG_PROMISES[lang] = (async () => {
    try {
      let text = null;
      if (typeof fetchBinaryBuffer === 'function' && typeof gunzipToText === 'function') {
        const buf = await fetchBinaryBuffer('lang/bundle_' + lang + '.json.gz');
        if (buf) text = await gunzipToText(buf);
      } else {
        const resp = await fetch('lang/bundle_' + lang + '.json.gz');
        if (resp.ok) {
          if (typeof DecompressionStream === 'function' && resp.body) {
            const ds = new DecompressionStream('gzip');
            text = await new Response(resp.body.pipeThrough(ds)).text();
          } else {
            text = new TextDecoder('utf-8').decode(await resp.arrayBuffer());
          }
        }
      }
      if (!text) return false;
      const b = JSON.parse(text);
      if (b.hijri) HIJRI_MONTHS_I18N[lang] = b.hijri;
      if (b.extra || b.ui25) {
        I18N_EXTRA[lang] = Object.assign({}, I18N_EXTRA[lang] || {}, b.extra || {}, b.ui25 || {});
      }
      if (b.occ) {
        Object.keys(b.occ).forEach(k => {
          if (!OCCASION_TERMS_I18N[k]) OCCASION_TERMS_I18N[k] = {};
          OCCASION_TERMS_I18N[k][lang] = b.occ[k];
        });
      }
      if (b.surahMeanings && window.SURAH_MEANINGS_I18N) {
        window.SURAH_MEANINGS_I18N[lang] = b.surahMeanings;
      }
      if (b.surahTitles) {
        window._SURAH_TITLES_I18N[lang] = b.surahTitles;
      }
      if (b.itemTitles) {
        window._ITEM_TITLES_I18N[lang] = b.itemTitles;
      }
      if (b.about) {
        window._ABOUT_I18N_DYNAMIC[lang] = b.about;
      }
      if (b.deep) {
        window._UI_DEEP_DYNAMIC[lang] = b.deep;
      }
      window._LOADED_LANG_BUNDLES[lang] = true;
      return true;
    } catch (e) {
      console.warn('ensureLanguageLoaded failed for ' + lang, e);
      return false;
    }
  })();
  return window._LOADING_LANG_PROMISES[lang];
}
window.ensureLanguageLoaded = ensureLanguageLoaded;

function tx(ml, en, key) {
  const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'ml';
  if (lang === 'ml') return ml;
  if (lang === 'en') return en;
  const pack = I18N_EXTRA[lang];
  if (pack && key && pack[key] !== undefined && pack[key] !== '') return pack[key];
  const itTbl = (typeof window !== 'undefined' && window._ISLAMIC_TOOLS_I18N) ? window._ISLAMIC_TOOLS_I18N : null;
  if (itTbl && key && itTbl[lang] && itTbl[lang][key] !== undefined && itTbl[lang][key] !== '') return itTbl[lang][key];
  return en;
}
window.tx = tx;

function localizeOccasionText(str, lang) {
  if (!str || lang === 'en' || lang === 'ml') return str;
  const pack = I18N_EXTRA[lang] || {};
  const map = OCCASION_TERMS_I18N[lang] || {};
  if (map[str]) return map[str];

  if (str === '2 Rak\'ahs (Mu\'akkadah)' && pack.twoRakatsMuakkadah) return pack.twoRakatsMuakkadah;
  if (str === '4 Rak\'ahs (2 Mu\'akkadah)' && pack.fourRakatsTwoMuakkadah) return pack.fourRakatsTwoMuakkadah;
  if (str === '4 Rak\'ahs' && pack.fourRakats) return pack.fourRakats;
  if (str === '2 Rak\'ahs' && pack.twoRakats) return pack.twoRakats;
  if (str === '2 Rak\'ahs (Mu\'akkadah) + Witr' && pack.twoRakatsMuakkadahWitr) return pack.twoRakatsMuakkadahWitr;
  if (str === 'None' && pack.noneLabel) return pack.noneLabel;
  if (str === 'Until 12:00 AM' && pack.untilMidnight) return pack.untilMidnight;

  const untilM = str.match(/^Until\s+([A-Za-z' ]+?)\s*\(([^)]+)\)$/);
  if (untilM) {
    const pNameRaw = untilM[1].trim();
    const tPart = untilM[2].trim();
    const pKeyMap = { Subh: 'prayerFajr', Fajr: 'prayerFajr', Dhuhr: 'prayerDhuhr', "Jumu'ah": 'prayerJumuah', Asr: 'prayerAsr', Maghrib: 'prayerMaghrib', Isha: 'prayerIsha' };
    const pTrans = (pKeyMap[pNameRaw] && pack[pKeyMap[pNameRaw]]) ? pack[pKeyMap[pNameRaw]] : pNameRaw;
    const uWord = pack.untilLabel || 'Until';
    const tIso = `\u2066(${tPart})\u2069`;
    return (lang === 'hi' || lang === 'ta' || lang === 'kn' || lang === 'bn' || lang === 'tr')
      ? `${pTrans} ${tIso} ${uWord}`
      : `${uWord} ${pTrans} ${tIso}`;
  }

  const rawM = str.match(/^Rawatib Sunnah\s*•\s*(.+)$/);
  if (rawM) {
    const pNameRaw = rawM[1].trim();
    const pKeyMap = { Subh: 'prayerFajr', Dhuhr: 'prayerDhuhr', Asr: 'prayerAsr', Maghrib: 'prayerMaghrib', Isha: 'prayerIsha' };
    const pTrans = (pKeyMap[pNameRaw] && pack[pKeyMap[pNameRaw]]) ? pack[pKeyMap[pNameRaw]] : pNameRaw;
    return `${pack.rawatibBadge || 'Sunnah Rawatib'} • ${pTrans}`;
  }

  const niyyahBeforeM = str.match(/^Niyyah before\s+([A-Za-z]+)\s*\(([^)]+)\)$/);
  if (niyyahBeforeM) {
    const tPart = niyyahBeforeM[2].trim();
    const pTrans = pack.prayerFajr || 'Subh';
    const tIso = `\u2066(${tPart})\u2069`;
    const niyyahWords = {
      ar: `النية قبل ${pTrans} ${tIso}`, hi: `${pTrans} ${tIso} से पहले नियत`, ta: `${pTrans} ${tIso} முன் நிய்யத்`,
      kn: `${pTrans} ${tIso} ಮುನ್ನ ನಿಯ್ಯತ್`, bn: `${pTrans} ${tIso} এর আগে নিয়ত`, id: `Niat sebelum ${pTrans} ${tIso}`,
      ms: `Niat sebelum ${pTrans} ${tIso}`, tr: `${pTrans} ${tIso} öncesi niyet`, fa: `نیت پیش از ${pTrans} ${tIso}`,
      fr: `Intention avant ${pTrans} ${tIso}`, es: `Intención antes de ${pTrans} ${tIso}`, zh: `${pTrans} ${tIso} 前举意`,
      la: `Intentio ante ${pTrans} ${tIso}`
    };
    return niyyahWords[lang] || str;
  }

  const fastMap = {
    ar: { today: 'اليوم:', tomorrow: 'غداً:', fast: 'صيام السنة', mon: 'صيام الإثنين', thu: 'صيام الخميس', white: 'صيام الأيام البيض' },
    hi: { today: 'आज:', tomorrow: 'कल:', fast: 'सुन्नत रोज़ा', mon: 'सोमवार का सुन्नत रोज़ा', thu: 'गुरुवार का सुन्नत रोज़ा', white: 'अय्यामुल बीज़ सुन्नत रोज़ा' },
    ta: { today: 'இன்று:', tomorrow: 'நாளை:', fast: 'சுன்னத் நோன்பு', mon: 'திங்கள் சுன்னத் நோன்பு', thu: 'வியாழன் சுன்னத் நோன்பு', white: 'அய்யாமுல் பீழ் சுன்னத் நோன்பு' },
    kn: { today: 'ಇಂದು:', tomorrow: 'ನಾಳೆ:', fast: 'ಸುನ್ನತ್ ಉಪವಾಸ', mon: 'ಸೋಮವಾರ ಸುನ್ನತ್ ಉಪವಾಸ', thu: 'ಗುರುವಾರ ಸುನ್ನತ್ ಉಪವಾಸ', white: 'ಅಯ್ಯಾಮುಲ್ ಬೀಝ್ ಉಪವಾಸ' },
    bn: { today: 'আজ:', tomorrow: 'আগামীকাল:', fast: 'সুন্নত রোযা', mon: 'সোমবারের সুন্নত রোযা', thu: 'বৃহস্পতিবারের সুন্নত রোযা', white: 'আইয়ামুল বীযের রোযা' },
    id: { today: 'Hari ini:', tomorrow: 'Besok:', fast: 'Puasa Sunnah', mon: 'Puasa Sunnah Senin', thu: 'Puasa Sunnah Kamis', white: 'Puasa Ayyamul Bidh' },
    ms: { today: 'Hari ini:', tomorrow: 'Esok:', fast: 'Puasa Sunat', mon: 'Puasa Sunat Isnin', thu: 'Puasa Sunat Khamis', white: 'Puasa Hari Putih' },
    tr: { today: 'Bugün:', tomorrow: 'Yarın:', fast: 'Sünnet Orucu', mon: 'Pazartesi Sünnet Orucu', thu: 'Perşembe Sünnet Orucu', white: 'Eyyam-ı Biyd Orucu' },
    fa: { today: 'امروز:', tomorrow: 'فردا:', fast: 'روزه سنت', mon: 'روزه سنت دوشنبه', thu: 'روزه سنت پنج‌شنبه', white: 'روزه ایام البیض' },
    fr: { today: 'Aujourd\'hui :', tomorrow: 'Demain :', fast: 'Jeûne Sunnah', mon: 'Jeûne Sunnah du lundi', thu: 'Jeûne Sunnah du jeudi', white: 'Jeûne des Jours Blancs' },
    es: { today: 'Hoy:', tomorrow: 'Mañana:', fast: 'Ayuno Sunnah', mon: 'Ayuno Sunnah del lunes', thu: 'Ayuno Sunnah del jueves', white: 'Ayuno de los Días Blancos' },
    zh: { today: '今日：', tomorrow: '明日：', fast: '圣行斋戒', mon: '周一圣行斋', thu: '周四圣行斋', white: '白昼三日圣行斋' },
    la: { today: 'Hodie:', tomorrow: 'Cras:', fast: 'Ieiunium Sunnah', mon: 'Ieiunium Lunae', thu: 'Ieiunium Iovis', white: 'Ieiunium Dierum Alborum' }
  };
  if (str.startsWith('Today:') || str.startsWith('Tomorrow:') || str.includes('Sunnah Fast')) {
    const fm = fastMap[lang];
    if (fm) {
      let fOut = str;
      fOut = fOut.replace(/^Today:\s*/, fm.today + ' ').replace(/^Tomorrow:\s*/, fm.tomorrow + ' ');
      fOut = fOut.replace(/Monday Sunnah Fast/g, fm.mon).replace(/Thursday Sunnah Fast/g, fm.thu);
      fOut = fOut.replace(/Ayyamul Beedh \([^)]+\) Sunnah Fast/g, fm.white);
      fOut = fOut.replace(/Sunnah Fast & Niyyah/g, map['Sunnah Fast & Niyyah'] || fm.fast).replace(/Sunnah Fast/g, fm.fast);
      const hmEn = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Sha\'ban', 'Ramadan', 'Shawwal', 'Dhul Qa\'dah', 'Dhul Hijjah'];
      const hmLocal = (typeof HIJRI_MONTHS_I18N !== 'undefined' && HIJRI_MONTHS_I18N[lang]) ? HIJRI_MONTHS_I18N[lang] : null;
      if (hmLocal) {
        hmEn.forEach((mName, idx) => { fOut = fOut.replace(new RegExp('\\b' + mName.replace("'", "\\'") + '\\b', 'g'), hmLocal[idx + 1] || mName); });
      }
      return fOut;
    }
  }

  // Dalailul Khairath - Weekday (all 13 languages)
  const dalM = str.match(/^Dalailul Khairath\s*-\s*(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)$/);
  if (dalM) {
    const days = {
      ar: { Sunday:'الأحد', Monday:'الإثنين', Tuesday:'الثلاثاء', Wednesday:'الأربعاء', Thursday:'الخميس', Friday:'الجمعة', Saturday:'السبت' },
      hi: { Sunday:'रविवार', Monday:'सोमवार', Tuesday:'मंगलवार', Wednesday:'बुधवार', Thursday:'गुरुवार', Friday:'शुक्रवार', Saturday:'शनिवार' },
      ta: { Sunday:'ஞாயிறு', Monday:'திங்கள்', Tuesday:'செவ்வாய்', Wednesday:'புதன்', Thursday:'வியாழன்', Friday:'வெள்ளி', Saturday:'சனி' },
      kn: { Sunday:'ಭಾನುವಾರ', Monday:'ಸೋಮವಾರ', Tuesday:'ಮಂಗಳವಾರ', Wednesday:'ಬುಧವಾರ', Thursday:'ಗುರುವಾರ', Friday:'ಶುಕ್ರವಾರ', Saturday:'ಶನಿ' },
      bn: { Sunday:'রবিবার', Monday:'সোমবার', Tuesday:'মঙ্গলবার', Wednesday:'বুধবার', Thursday:'বৃহস্পতিবার', Friday:'শুক্রবার', Saturday:'শনিবার' },
      id: { Sunday:'Minggu', Monday:'Senin', Tuesday:'Selasa', Wednesday:'Rabu', Thursday:'Kamis', Friday:'Jumat', Saturday:'Sabtu' },
      ms: { Sunday:'Ahad', Monday:'Isnin', Tuesday:'Selasa', Wednesday:'Rabu', Thursday:'Khamis', Friday:'Jumaat', Saturday:'Sabtu' },
      tr: { Sunday:'Pazar', Monday:'Pazartesi', Tuesday:'Salı', Wednesday:'Çarşamba', Thursday:'Perşembe', Friday:'Cuma', Saturday:'Cumartesi' },
      fa: { Sunday:'یکشنبه', Monday:'دوشنبه', Tuesday:'سه‌شنبه', Wednesday:'چهارشنبه', Thursday:'پنج‌شنبه', Friday:'جمعه', Saturday:'شنبه' },
      fr: { Sunday:'Dimanche', Monday:'Lundi', Tuesday:'Mardi', Wednesday:'Mercredi', Thursday:'Jeudi', Friday:'Vendredi', Saturday:'Samedi' },
      es: { Sunday:'Domingo', Monday:'Lunes', Tuesday:'Martes', Wednesday:'Miércoles', Thursday:'Jueves', Friday:'Viernes', Saturday:'Sábado' },
      zh: { Sunday:'周日', Monday:'周一', Tuesday:'周二', Wednesday:'周三', Thursday:'周四', Friday:'周五', Saturday:'周六' },
      la: { Sunday:'Dies Solis', Monday:'Dies Lunae', Tuesday:'Dies Martis', Wednesday:'Dies Mercurii', Thursday:'Dies Iovis', Friday:'Dies Veneris', Saturday:'Dies Saturni' }
    };
    const dWord = (days[lang] && days[lang][dalM[1]]) || dalM[1];
    const base = {
      ar:'دلائل الخيرات', hi:'दलाइलुल खैरात', ta:'தலாயிலுல் கைராத்', kn:'ದಲಾಯಿಲುಲ್ ಖೈರಾತ್',
      bn:'দালাইলুল খাইরাত', id:'Dalailul Khairat', ms:'Dalailul Khairat', tr:'Delailü\'l-Hayrat',
      fa:'دلائل الخیرات', fr:'Dalail al-Khayrat', es:'Dalail al-Jairat', zh:'达拉伊勒·海拉特', la:'Dalail al-Khayrat'
    }[lang] || 'Dalailul Khairath';
    return `${base} - ${dWord}`;
  }

  // Al-Hizb al-A'zam - Weekday (all 13 languages)
  const hizbM = str.match(/^Al-Hizb al-A'zam\s*-\s*(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)$/);
  if (hizbM) {
    const days = {
      ar: { Sunday:'الأحد', Monday:'الإثنين', Tuesday:'الثلاثاء', Wednesday:'الأربعاء', Thursday:'الخميس', Friday:'الجمعة', Saturday:'السبت' },
      hi: { Sunday:'रविवार', Monday:'सोमवार', Tuesday:'मंगलवार', Wednesday:'बुधवार', Thursday:'गुरुवार', Friday:'शुक्रवार', Saturday:'शनिवार' },
      ta: { Sunday:'ஞாயிறு', Monday:'திங்கள்', Tuesday:'செவ்வாய்', Wednesday:'புதன்', Thursday:'வியாழன்', Friday:'வெள்ளி', Saturday:'சனி' },
      kn: { Sunday:'ಭಾನುವಾರ', Monday:'ಸೋಮವಾರ', Tuesday:'ಮಂಗಳವಾರ', Wednesday:'ಬುಧವಾರ', Thursday:'ಗುರುವಾರ', Friday:'ಶುಕ್ರವಾರ', Saturday:'ಶನಿ' },
      bn: { Sunday:'রবিবার', Monday:'সোমবার', Tuesday:'মঙ্গলবার', Wednesday:'বুধবার', Thursday:'বৃহস্পতিবার', Friday:'শুক্রবার', Saturday:'শনিবার' },
      id: { Sunday:'Minggu', Monday:'Senin', Tuesday:'Selasa', Wednesday:'Rabu', Thursday:'Kamis', Friday:'Jumat', Saturday:'Sabtu' },
      ms: { Sunday:'Ahad', Monday:'Isnin', Tuesday:'Selasa', Wednesday:'Rabu', Thursday:'Khamis', Friday:'Jumaat', Saturday:'Sabtu' },
      tr: { Sunday:'Pazar', Monday:'Pazartesi', Tuesday:'Salı', Wednesday:'Çarşamba', Thursday:'Perşembe', Friday:'Cuma', Saturday:'Cumartesi' },
      fa: { Sunday:'یکشنبه', Monday:'دوشنبه', Tuesday:'سه‌شنبه', Wednesday:'چهارشنبه', Thursday:'پنج‌شنبه', Friday:'جمعه', Saturday:'شنبه' },
      fr: { Sunday:'Dimanche', Monday:'Lundi', Tuesday:'Mardi', Wednesday:'Mercredi', Thursday:'Jeudi', Friday:'Vendredi', Saturday:'Samedi' },
      es: { Sunday:'Domingo', Monday:'Lunes', Tuesday:'Martes', Wednesday:'Miércoles', Thursday:'Jueves', Friday:'Viernes', Saturday:'Sábado' },
      zh: { Sunday:'周日', Monday:'周一', Tuesday:'周二', Wednesday:'周三', Thursday:'周四', Friday:'周五', Saturday:'周六' },
      la: { Sunday:'Dies Solis', Monday:'Dies Lunae', Tuesday:'Dies Martis', Wednesday:'Dies Mercurii', Thursday:'Dies Iovis', Friday:'Dies Veneris', Saturday:'Dies Saturni' }
    };
    const dWord = (days[lang] && days[lang][hizbM[1]]) || hizbM[1];
    const base = {
      ar:'الحزب الأعظم', hi:'अल-हिज़्बुल आज़म', ta:'அல்-ஹிஸ்புல் அஃழம்', kn:'ಅಲ್-ಹಿಜ್ಬುಲ್ ಅಅ್‌ಜಮ್',
      bn:"আল-হিযবুল আ'যম", id:"Al-Hizbul A'zham", ms:"Al-Hizbul A'zam", tr:"Hizbü'l-A'zam",
      fa:'حزب اعظم', fr:"Al-Hizb al-A'zam", es:"Al-Hizb al-A'zam", zh:'至大祈祷集', la:'Al-Hizb al-Azam'
    }[lang] || "Al-Hizb al-A'zam";
    return `${base} - ${dWord}`;
  }

  // Monday / Thursday Deeds Presented (all 13 languages)
  const deedsBadgeM = str.match(/^(Monday|Thursday)\s*•\s*Deeds$/);
  if (deedsBadgeM) {
    const isMon = deedsBadgeM[1] === 'Monday';
    const b = {
      ar: isMon ? 'الإثنين • الأعمال' : 'الخميس • الأعمال',
      hi: isMon ? 'सोमवार • आमाल' : 'गुरुवार • आमाल',
      ta: isMon ? 'திங்கள் • அமல்கள்' : 'வியாழன் • அமல்கள்',
      kn: isMon ? 'ಸೋಮವಾರ • ಕರ್ಮಗಳು' : 'ಗುರುವಾರ • ಕರ್ಮಗಳು',
      bn: isMon ? 'সোমবার • আমল' : 'বৃহস্পতিবার • আমল',
      id: isMon ? 'Senin • Amal' : 'Kamis • Amal',
      ms: isMon ? 'Isnin • Amalan' : 'Khamis • Amalan',
      tr: isMon ? 'Pazartesi • Ameller' : 'Perşembe • Ameller',
      fa: isMon ? 'دوشنبه • اعمال' : 'پنج‌شنبه • اعمال',
      fr: isMon ? 'Lundi • Actes' : 'Jeudi • Actes',
      es: isMon ? 'Lunes • Obras' : 'Jueves • Obras',
      zh: isMon ? '周一 • 善功呈报' : '周四 • 善功呈报',
      la: isMon ? 'Lunae • Opera' : 'Iovis • Opera'
    }[lang];
    if (b) return b;
  }
  if (str === 'Monday: Deeds Presented to Allah' || str === 'Thursday: Deeds Presented to Allah') {
    const isMon = str.startsWith('Monday');
    const t = {
      ar: isMon ? 'الإثنين: تُعرض الأعمال على الله' : 'الخميس: تُعرض الأعمال على الله',
      hi: isMon ? 'सोमवार: अल्लाह के सामने आमाल की पेशी' : 'गुरुवार: अल्लाह के सामने आमाल की पेशी',
      ta: isMon ? 'திங்கள்: அமல்கள் அல்லாஹ்விடம் சமர்ப்பிக்கப்படும் நாள்' : 'வியாழன்: அமல்கள் அல்லாஹ்விடம் சமர்ப்பிக்கப்படும் நாள்',
      kn: isMon ? 'ಸೋಮವಾರ: ಕರ್ಮಗಳು ಅಲ್ಲಾಹನ ಮುಂದೆ ಹಾಜರಾಗುವ ದಿನ' : 'ಗುರುವಾರ: ಕರ್ಮಗಳು ಅಲ್ಲಾಹನ ಮುಂದೆ ಹಾಜರಾಗುವ ದಿನ',
      bn: isMon ? 'সোমবার: আল্লাহর দরবারে আমল পেশ করার দিন' : 'বৃহস্পতিবার: আল্লাহর দরবারে আমল পেশ করার দিন',
      id: isMon ? 'Senin: Hari Dipersembahkannya Amal kepada Allah' : 'Kamis: Hari Dipersembahkannya Amal kepada Allah',
      ms: isMon ? 'Isnin: Hari Amalan Dipersembahkan kepada Allah' : 'Khamis: Hari Amalan Dipersembahkan kepada Allah',
      tr: isMon ? 'Pazartesi: Amellerin Allah\'a Arz Edildiği Gün' : 'Perşembe: Amellerin Allah\'a Arz Edildiği Gün',
      fa: isMon ? 'دوشنبه: عرضه شدن اعمال به درگاه خداوند' : 'پنج‌شنبه: عرضه شدن اعمال به درگاه خداوند',
      fr: isMon ? 'Lundi : Présentation des actes à Allah' : 'Jeudi : Présentation des actes à Allah',
      es: isMon ? 'Lunes: Presentación de las obras ante Allah' : 'Jueves: Presentación de las obras ante Allah',
      zh: isMon ? '周一：善功呈报真主之日' : '周四：善功呈报真主之日',
      la: isMon ? 'Dies Lunae: Oblatio Operum Deo' : 'Dies Iovis: Oblatio Operum Deo'
    }[lang];
    if (t) return t;
  }
  if (str.startsWith('Deeds are presented to Allah on Mondays and Thursdays')) {
    const d = {
      ar: 'تُعرض الأعمال على الله يومي الإثنين والخميس؛ فأكثروا من الذكر والصلاة على النبي والاستغفار.',
      hi: 'सोमवार और गुरुवार को अल्लाह के सामने आमाल पेश किए जाते हैं; ज़िक्र, दरूद और इस्तिग़फ़ार बढ़ाएँ।',
      ta: 'திங்கள் மற்றும் வியாழன் அன்று அமல்கள் அல்லாஹ்விடம் சமர்ப்பிக்கப்படுகின்றன; திக்ர், ஸலவாத் மற்றும் இஸ்திஃபார் அதிகரியுங்கள்.',
      kn: 'ಸೋಮವಾರ ಮತ್ತು ಗುರುವಾರ ಕರ್ಮಗಳು ಅಲ್ಲಾಹನ ಮುಂದೆ ಹಾಜರಾಗುತ್ತವೆ; ಝಿಕ್ರ್, ಸಲವಾತ್ ಮತ್ತು ಇಸ್ತಿಗ್ಫಾರ್ ಹೆಚ್ಚಿಸಿ.',
      bn: 'সোম ও বৃহস্পতিবার আল্লাহর দরবারে আমল পেশ করা হয়; যিকির, দরূদ ও ইস্তিগফার বাড়িয়ে দিন।',
      id: 'Amal dipersembahkan kepada Allah pada hari Senin dan Kamis; perbanyak dzikir, shalawat, dan istighfar.',
      ms: 'Amalan dipersembahkan kepada Allah pada hari Isnin dan Khamis; perbanyakkan zikir, selawat dan istighfar.',
      tr: 'Ameller Pazartesi ve Perşembe günleri Allah\'a arz edilir; zikir, salavat ve istiğfarı artırın.',
      fa: 'اعمال در روزهای دوشنبه و پنج‌شنبه به درگاه خداوند عرضه می‌شود؛ ذکر، صلوات و استغفار را بیشتر کنید.',
      fr: 'Les actes sont présentés à Allah les lundis et jeudis ; multipliez le Dhikr, les Salawat et l\'Istighfar.',
      es: 'Las obras se presentan ante Allah los lunes y jueves; aumenta el Dhikr, Salawat e Istighfar.',
      zh: '每周一和周四善功将呈报真主；请多念赞词、圣颂与求恕词。',
      la: 'Opera Deo diebus Lunae et Iovis offeruntur; multiplica Dhikr, Salawat et Istighfar.'
    }[lang];
    if (d) return d;
  }

  let out = str;
  if (out.includes('Surah Al-Mulk')) out = out.replace('Surah Al-Mulk', `${pack.surah || 'Surah'} Al-Mulk`);
  if (out.includes('Surah Al-Waqi\'ah')) out = out.replace('Surah Al-Waqi\'ah', `${pack.surah || 'Surah'} Al-Waqi'ah`);
  if (out.includes('Surah Al-Kahf')) out = out.replace('Surah Al-Kahf', `${pack.surah || 'Surah'} Al-Kahf`);
  if (out.includes('(Before Sleep)') && pack.beforeLabel) out = out.replace('(Before Sleep)', `(${pack.beforeLabel})`);
  if (out.includes('Until ') && pack.untilLabel) out = out.replace(/^Until\s+/, `${pack.untilLabel} `);
  return out;
}

const DHEEN_EXT_I18N = {
  ml: {
    azanAlarm: "ബാങ്ക് അലാറം",
    azanAlarmDesc: "ഓരോ ബാങ്ക് സമയത്തും 1 മിനിറ്റ് തസ്ബീഹ് ശബ്ദ അലാറം മുഴക്കുക",
    fiqhMadhab: "ഫിഖ്ഹ് മദ്ഹബ് (യാത്ര & മാസപ്പിറവി)",
    fiqhMadhabDesc: "യാത്രയിലെ ഹിജ്റ തീയതി, ഈദ് & ഖളാഅ് നിയമങ്ങൾ",
    madhabShafii: "ശാഫിഈ", madhabHanafi: "ഹനഫി", madhabMaliki: "മാലികി", madhabHanbali: "ഹമ്പലി",
    eidTravelBadge: "ഈദ് രാവിലെ യാത്ര • ഇംസാക്",
    eidTravelTitle: "മറ്റൊരിടത്ത് ഈദ് ആഘോഷിച്ച ശേഷം ഇവിടെ എത്തി: മഗ്‌രിബ് വരെ ഇംസാക് പാലിക്കുക",
    eidTravelDetail: "മുൻ സ്ഥലത്ത് ഈദ് ആയതിനാൽ ഭക്ഷണം കഴിച്ചിട്ടുണ്ടെങ്കിൽ പുതിയ നോമ്പ് കരുതേണ്ടതില്ല; പക്ഷേ ഈ സ്ഥലത്തെ റമളാനിനോടുള്ള ആദരവായി മഗ്‌രിബ് വരെ ഇംസാക് പാലിക്കുക.",
    untilMaghrib: "മഗ്‌രിബ് വരെ",
    hanafiTravelBadge: "യാത്ര & ഫിഖ്ഹ് • ഹനഫി",
    hanafiImsakTitle: "30 നോമ്പ് പൂർത്തിയായി: പ്രാദേശിക മഗ്‌രിബ് വരെ ഇംസാക് പാലിക്കുക",
    hanafiTravelTitle: "യാത്രയിലെ നോമ്പ്: സുബ്ഹ്–മഗ്‌രിബ് ഈ സ്ഥലത്തെ സമയവും ഈദ് നാട്ടുകാരോടൊപ്പവും",
    hanafiTravelDetail: "ഹനഫി മദ്ഹബ് പ്രകാരം നിസ്കാര/നോമ്പ് സമയം നിലവിലെ സ്ഥലത്തെയും, പെരുന്നാൾ ഈ പ്രദേശത്തെ ആളുകളോടൊപ്പവും ആചരിക്കുക. ആകെ 28 നോമ്പേ ലഭിച്ചുള്ളൂവെങ്കിൽ ഈദിന് ശേഷം 1 നോമ്പ് ഖളാഅ് വീട്ടുക.",
    ramadanTravelRule: "റമളാൻ യാത്രാ നിയമം",
    shafiiTravelBadge: "സമസ്ത / ശാഫിഈ യാത്രാ നിയമം",
    shafiiContinueTitle: "പുതിയ സ്ഥലത്തെ ഈദ് വരെ നോമ്പ് തുടരുക (30/31 ആയാലും വാജിബ്)",
    shafiiFollowTitle: "പുതിയ സ്ഥലത്തെ മാസപ്പിറവിയും നോമ്പും ഈദും പിന്തുടരുക",
    shafiiTravelDetail: "ശാഫിഈ ഫിഖ്ഹ് (തുഹ്ഫ/ഫത്ഹുൽ മുഈൻ) പ്രകാരം എത്തിയ നാട്ടിലെ മാസപ്പിറവിയാണ് ബാധകം. 28 നോമ്പിൽ ഈദ് വന്നാൽ പെരുന്നാൾ ആഘോഷിച്ച ശേഷം 1 നോമ്പ് ഖളാഅ് വീട്ടുക; 30/31 ആയാൽ ഈദ് വരെ നോമ്പ് തുടരുക.",
    daysObserved: "നിരീക്ഷിച്ച ദിനങ്ങൾ: {n}",
    qadaBadge: "ഖളാഅ് നോമ്പ് ഓർമ്മപ്പെടുത്തൽ",
    qadaTitle: "യാത്ര കാരണം {n} നോമ്പേ ലഭിച്ചുള്ളൂ — 1 നോമ്പ് ഖളാഅ് വീട്ടുക",
    qadaDetail: "ചുരുങ്ങിയ മാസം 29 ദിവസമായതിനാൽ ഈദിന് (ശവ്വാൽ 1) ശേഷം 1 ദിവസം ഖളാഅ് നോമ്പ് നോൽക്കൽ നിർബന്ധമാണ്.",
    qadaWindow: "ശവ്വാൽ 2 മുതൽ",
    markQadaDone: "ഖളാഅ് നോമ്പ് പൂർത്തിയായി",
    apiWarnTitle: "ഓൺലൈൻ അപ്‌ഡേറ്റ് മുന്നറിയിപ്പ്",
    apiWarnDesc: "താഴെ പറയുന്ന ഓൺലൈൻ സേവനത്തിൽ നിന്ന് ഡാറ്റ ലഭിച്ചില്ല. നിലവിൽ ആപ്പിലെ ഓഫ്‌ലൈൻ/കേശ്ഡ് ഗണിതം വഴി കൃത്യമായി പ്രവർത്തിക്കുന്നുണ്ട്; പ്രശ്നം തുടർന്നാൽ ആപ്പ് അപ്‌ഡേറ്റ് ചെയ്യുക:", setupTitle: "Salve in Dheen", setupSub: "Elige linguam, scholam Fiqh, monitiones et horologium Adhan", setupStart: "Serva et Perge", azanAlarmPrayers: "Adhan Horologii", azanAlarmPrayersDesc: "Elige quibus Adhan horologium sonet", allPrayers: "Omnia V Adhan", selectedCount: "{n} electa", doneBtn: "Factum", setupTitle: "欢迎使用 Dheen", setupSub: "开始前请选择您的语言、教法学派、通知和宣礼闹钟", setupStart: "保存并继续", azanAlarmPrayers: "闹钟宣礼选择", azanAlarmPrayersDesc: "选择需要响铃提醒的宣礼礼拜", allPrayers: "全部5次宣礼", selectedCount: "已选 {n} 项", doneBtn: "完成", setupTitle: "Bienvenido a Dheen", setupSub: "Elige idioma, Madhab, notificaciones y alarma Adhan antes de empezar", setupStart: "Guardar y continuar", azanAlarmPrayers: "Adhans de alarma", azanAlarmPrayersDesc: "Elige para qué Adhans sonará la alarma", allPrayers: "Los 5 Adhans", selectedCount: "{n} seleccionados", doneBtn: "Listo", setupTitle: "Bienvenue sur Dheen", setupSub: "Choisissez votre langue, Madhab, notifications et alarme Adhan", setupStart: "Enregistrer et continuer", azanAlarmPrayers: "Adhans de l'alarme", azanAlarmPrayersDesc: "Sélectionnez les Adhans qui déclenchent l'alarme", allPrayers: "Les 5 Adhans", selectedCount: "{n} sélectionné(s)", doneBtn: "Terminé", setupTitle: "به اپلیکیشن دین خوش آمدید", setupSub: "پیش از شروع زبان، مذهب، اعلان‌ها و زنگ اذان را انتخاب کنید", setupStart: "ذخیره و ادامه", azanAlarmPrayers: "اذان‌های زنگ", azanAlarmPrayersDesc: "انتخاب کنید زنگ برای کدام اذان‌ها پخش شود", allPrayers: "هر ۵ اذان", selectedCount: "{n} انتخاب شد", doneBtn: "انجام شد", setupTitle: "Dheen Uygulamasına Hoş Geldiniz", setupSub: "Başlamadan önce dil, fıkıh mezhebi, bildirim ve ezan alarmını seçin", setupStart: "Kaydet ve Başla", azanAlarmPrayers: "Alarm Ezanları", azanAlarmPrayersDesc: "Hangi ezanlarda alarm çalacağını seçin", allPrayers: "Tüm 5 Ezan", selectedCount: "{n} seçildi", doneBtn: "Tamam", setupTitle: "Selamat Datang ke Dheen", setupSub: "Pilih bahasa, Mazhab Fiqh, notifikasi & penggera Azan sebelum bermula", setupStart: "Simpan & Teruskan", azanAlarmPrayers: "Azan Penggera", azanAlarmPrayersDesc: "Pilih Azan mana yang akan membunyikan penggera", allPrayers: "Semua 5 Azan", selectedCount: "{n} dipilih", doneBtn: "Selesai", setupTitle: "Selamat Datang di Dheen", setupSub: "Pilih bahasa, Mazhab Fikih, notifikasi & alarm Adzan sebelum mulai", setupStart: "Simpan & Lanjutkan", azanAlarmPrayers: "Adzan Alarm", azanAlarmPrayersDesc: "Pilih Adzan mana saja yang membunyikan alarm", allPrayers: "Semua 5 Adzan", selectedCount: "{n} dipilih", doneBtn: "Selesai", setupTitle: "দীন অ্যাপে স্বাগতম", setupSub: "শুরু করার আগে আপনার ভাষা, মাযহাব, নোটিফিকেশন ও অ্যালার্ম নির্বাচন করুন", setupStart: "সংরক্ষণ ও শুরু করুন", azanAlarmPrayers: "অ্যালার্ম আজানসমূহ", azanAlarmPrayersDesc: "কোন কোন আজানে অ্যালার্ম বাজবে তা বাছাই করুন", allPrayers: "সকল ৫ ওয়াক্ত", selectedCount: "{n}টি নির্বাচিত", doneBtn: "সম্পন্ন", setupTitle: "ದೀನ್ ಆ್ಯಪ್‌ಗೆ ಸ್ವಾಗತ", setupSub: "ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಭಾಷೆ, ಮಝ್ಹಬ್, ನೋಟಿಫಿಕೇಶನ್ ಮತ್ತು ಅಲಾರಂ ಆಯ್ಕೆಮಾಡಿ", setupStart: "ಉಳಿಸಿ & ಮುಂದುವರಿಸಿ", azanAlarmPrayers: "ಅಲಾರಂ ಅಝಾನ್‌ಗಳು", azanAlarmPrayersDesc: "ಯಾವ ಅಝಾನ್‌ಗಳಿಗೆ ಅಲಾರಂ ಬೇಕು ಎಂದು ಆರಿಸಿ", allPrayers: "ಎಲ್ಲಾ 5 ಅಝಾನ್‌ಗಳು", selectedCount: "{n} ಆಯ್ಕೆ", doneBtn: "ಮುಗಿಯಿತು", setupTitle: "दीन ऐप में आपका स्वागत है", setupSub: "शुरू करने से पहले अपनी भाषा, मज़हब, नोटिफिकेशन और अलार्म चुनें", setupStart: "सहेजें और आगे बढ़ें", azanAlarmPrayers: "अलार्म अज़ान चुनें", azanAlarmPrayersDesc: "चुनें कि किन अज़ानों पर अलार्म बजे", allPrayers: "सभी 5 अज़ान", selectedCount: "{n} चुने गए", doneBtn: "पूर्ण", setupTitle: "தீன் செயலிக்கு வரவேற்கிறோம்", setupSub: "தொடங்கும் முன் மொழி, மத்ஹப், அறிவிப்பு மற்றும் அலாரம் அமைக்கவும்", setupStart: "சேமித்து தொடரவும்", azanAlarmPrayers: "அலாரம் பாங்குகள்", azanAlarmPrayersDesc: "எந்த பாங்குகளுக்கு அலாரம் ஒலிக்க வேண்டும்", allPrayers: "அனைத்து 5 பாங்குகளும்", selectedCount: "{n} தேர்வு", doneBtn: "முடிந்தது", setupTitle: "مرحباً بك في تطبيق دين", setupSub: "اختر اللغة والمذهب الفقهي والإشعارات ومنبه الأذان للبدء", setupStart: "حفظ ومتابعة", azanAlarmPrayers: "صلوات المنبّه", azanAlarmPrayersDesc: "اختر الأذانات التي تريد تشغيل المنبّه لها", allPrayers: "جميع الصلوات الخمس", selectedCount: "تم اختيار {n}", doneBtn: "تم", setupTitle: "ദീൻ ആപ്പിലേക്ക് സ്വാഗതം", setupSub: "ആരംഭിക്കുന്നതിന് മുമ്പ് നിങ്ങളുടെ ഭാഷ, മദ്ഹബ്, നോട്ടിഫിക്കേഷൻ & അലാറം ക്രമീകരിക്കുക", setupStart: "തുടരുക • ആരംഭിക്കുക", azanAlarmPrayers: "അലാറം വേണ്ട വാങ്കുകൾ", azanAlarmPrayersDesc: "ഏതെല്ലാം നിസ്കാരങ്ങൾക്ക് അലാറം മുഴങ്ങണം", allPrayers: "എല്ലാ 5 വാങ്കുകളും", selectedCount: "{n} തിരഞ്ഞെടുത്തു", doneBtn: "പൂർത്തിയായി"
  },
  en: {
    azanAlarm: "Azan Alarm",
    azanAlarmDesc: "Ring peaceful Tasbih chime popup for 1 min at each Adhan time",
    fiqhMadhab: "Fiqh Madhab (Travel & Hilal)",
    fiqhMadhabDesc: "Governs travel Hijri date, Eid & Ramadan Qada rules",
    madhabShafii: "Shafi'i", madhabHanafi: "Hanafi", madhabMaliki: "Maliki", madhabHanbali: "Hanbali",
    eidTravelBadge: "Eid Morning Travel • Imsak",
    eidTravelTitle: "Arrived after Eid morning elsewhere: Observe Imsak until Maghrib",
    eidTravelDetail: "Since you already entered Eid morning before arriving here, refrain from eating/drinking (Imsak) out of respect until local Maghrib and join local Eid tomorrow.",
    untilMaghrib: "Until Maghrib",
    hanafiTravelBadge: "Travel Fiqh • Hanafi",
    hanafiImsakTitle: "30 Fasts Completed: Observe Imsak until local Maghrib",
    hanafiTravelTitle: "Ramadan Travel: Follow local Subh/Maghrib & celebrate Eid with local community",
    hanafiTravelDetail: "Under Hanafi fiqh, follow local Subh/Maghrib times and join the local community for Eid. If total fasts are 28, make up 1 Qada fast after Eid.",
    ramadanTravelRule: "Ramadan Travel Rule",
    shafiiTravelBadge: "Samastha / Shafi'i Travel",
    shafiiContinueTitle: "Continue fasting until local Eid (even if 30/31 days)",
    shafiiFollowTitle: "Follow destination crescent, Suhoor/Iftar & Eid",
    shafiiTravelDetail: "Under Shafi'i fiqh (Tuhfah/Fath al-Mu'in), follow the destination's sighting & Eid. If Eid falls at 28 fasts, fast 1 Qada day after Eid; if later, fast until local Eid.",
    daysObserved: "Days Observed: {n}",
    qadaBadge: "Ramadan Qada Reminder",
    qadaTitle: "Only {n} fasts observed due to travel — 1 Qada fast due",
    qadaDetail: "Since a lunar month is at least 29 days, 1 Qada fast is obligatory after Eid al-Fitr (from Shawwal 2 onwards).",
    qadaWindow: "From Shawwal 2",
    markQadaDone: "Mark Qada Completed",
    apiWarnTitle: "Online Service Warning",
    apiWarnDesc: "One or more external data services did not respond. Offline astronomical calculation / cached data is active; please update the app if this persists:", setupTitle: "Welcome to Dheen", setupSub: "Choose your language, Fiqh Madhab, notifications & Azan alarm before starting", setupStart: "Save & Continue", azanAlarmPrayers: "Alarm Adhans", azanAlarmPrayersDesc: "Select which Adhans should ring the alarm", allPrayers: "All 5 Adhans", selectedCount: "{n} selected", doneBtn: "Done"
  },
  ar: {
    azanAlarm: "منبّه الأذان",
    azanAlarmDesc: "تشغيل نغمة التسبيح الهادئة لمدة دقيقة عند كل أذان",
    fiqhMadhab: "المذهب الفقهي (السفر والهلال)",
    fiqhMadhabDesc: "يحدد أحكام الهلال وصيام السفر والقضاء",
    madhabShafii: "الشافعي", madhabHanafi: "الحنفي", madhabMaliki: "المالكي", madhabHanbali: "الحنبلي",
    eidTravelBadge: "سفر صباح العيد • إمساك",
    eidTravelTitle: "وصلت بعد صباح العيد في بلد آخر: أمسِك حتى المغرب",
    eidTravelDetail: "بما أنك أدركت صباح العيد قبل السفر، فأمسِك احتراماً لحرمة رمضان حتى مغرب هذا البلد وعِيد معهم غداً.",
    untilMaghrib: "حتى المغرب",
    hanafiTravelBadge: "فقه السفر • الحنفي",
    hanafiImsakTitle: "أتممت ٣٠ يوماً: أمسِك تشبهاً بالصائمين حتى المغرب",
    hanafiTravelTitle: "صيام السفر: اتّبع مواقيت البلد وعِيد مع أهله",
    hanafiTravelDetail: "في المذهب الحنفي، اتبع أوقات الفجر والمغرب في بلدك الحالي وعِيد مع أهله، وإن صمت ٢٨ يوماً فقط فاقضِ يوماً بعد العيد.",
    ramadanTravelRule: "أحكام صيام المسافر",
    shafiiTravelBadge: "الشافعي • أحكام السفر",
    shafiiContinueTitle: "استمر في الصيام حتى عيد هذا البلد (ولو بلغ ٣٠ أو ٣١)",
    shafiiFollowTitle: "اتّبع رؤية الهلال ومواقيت الصيام والعيد في هذا البلد",
    shafiiTravelDetail: "في المذهب الشافعي (التحفة/فتح المعين)، العبرة بموضع وجودك. إن جاء العيد على ٢٨ يوماً فاقضِ يوماً بعد العيد.",
    daysObserved: "الأيام المرصودة: {n}",
    qadaBadge: "تذكير بقضاء رمضان",
    qadaTitle: "صمت {n} يوماً فقط بسبب السفر — يجب قضاء يوم واحد",
    qadaDetail: "لأن الشهر القمري لا ينقص عن ٢٩ يوماً، يجب قضاء يوم واحد بعد عيد الفطر (من ٢ شوال).",
    qadaWindow: "من ٢ شوال",
    markQadaDone: "تم قضاء اليوم",
    apiWarnTitle: "تنبيه خدمة الإنترنت",
    apiWarnDesc: "تعذر الاتصال بإحدى الخدمات الخارجية؛ يعمل التطبيق حالياً بالحساب الفلكي المحلي والبيانات المحفوظة:"
  },
  ta: {
    azanAlarm: "பாங்கு அலாரம்", azanAlarmDesc: "ஒவ்வொரு பாங்கு நேரத்திலும் 1 நிமிடம் தஸ்பீஹ் ஓசை அலாரம்",
    fiqhMadhab: "ஃபிக்ஹ் மத்ஹப் (பயணம் & பிறை)", fiqhMadhabDesc: "பயண ஹிஜ்ரி தேதி, பெருநாள் & கழா விதிகள்",
    madhabShafii: "ஷாஃபிஈ", madhabHanafi: "ஹனஃபி", madhabMaliki: "மாலிகி", madhabHanbali: "ஹன்பலி",
    eidTravelBadge: "பெருநாள் காலை பயணம் • இம்ஸாக்", eidTravelTitle: "மற்ற இடத்தில் பெருநாள் ஆனபின் வந்தீர்கள்: மஃக்ரிப் வரை இம்ஸாக்",
    eidTravelDetail: "முந்தைய இடத்தில் பெருநாள் காலை ஆனதால் மஃக்ரிப் வரை உண்ணாமல் மரியாதையுடன் இருக்கவும்.", untilMaghrib: "மஃக்ரிப் வரை",
    hanafiTravelBadge: "பயண சட்டம் • ஹனஃபி", hanafiImsakTitle: "30 நோன்பு முடிந்தது: மஃக்ரிப் வரை இம்ஸாக்", hanafiTravelTitle: "உள்ளூர் நேரப்படி நோன்பு & பெருநாள்",
    hanafiTravelDetail: "உள்ளூர் ஃபஜ்ர்/மஃக்ரிப் நேரத்தையும் மக்களுடன் பெருநாளையும் பின்பற்றுங்கள்; 28 நோன்பு எனில் 1 கழா செய்யுங்கள்.", ramadanTravelRule: "ரமலான் பயண விதி",
    shafiiTravelBadge: "ஷாஃபிஈ பயண விதி", shafiiContinueTitle: "உள்ளூர் பெருநாள் வரை நோன்பு தொடரவும் (30/31 ஆனாலும்)", shafiiFollowTitle: "சேர்ந்த இடத்தின் பிறை & பெருநாளை பின்பற்றவும்",
    shafiiTravelDetail: "ஷாஃபிஈ மத்ஹப் படி சேர்ந்த இடத்தின் பிறையை பின்பற்றவும்; 28 நோன்பு எனில் பெருநாளுக்குப் பின் 1 கழா வைக்கவும்.", daysObserved: "நாட்கள்: {n}",
    qadaBadge: "கழா நோன்பு நினைவூட்டல்", qadaTitle: "பயணத்தால் {n} நோன்பே கிடைத்தது — 1 கழா நோன்பு கடமை",
    qadaDetail: "மாதம் குறைந்தது 29 நாட்கள் என்பதால் ஷவ்வால் 2 முதல் 1 கழா நோன்பு வைக்கவும்.", qadaWindow: "ஷவ்வால் 2 முதல்", markQadaDone: "கழா முடிந்தது",
    apiWarnTitle: "ஆன்லைன் சேவை எச்சரிக்கை", apiWarnDesc: "வெளி சேவை பதிலளிக்கவில்லை; ஆஃப்லைன் கணிப்பு செயலில் உள்ளது:"
  },
  hi: {
    azanAlarm: "अज़ान अलार्म", azanAlarmDesc: "हर अज़ान के समय 1 मिनट तक तस्बीह ध्वनि अलार्म बजाएं",
    fiqhMadhab: "फ़िक़्ह मज़हब (सफ़र व चांद)", fiqhMadhabDesc: "सफ़र में हिजरी तारीख़, ईद और क़ज़ा नियम",
    madhabShafii: "शाफ़ई", madhabHanafi: "हनफ़ी", madhabMaliki: "मालिकी", madhabHanbali: "हंबली",
    eidTravelBadge: "ईद की सुबह सफ़र • इम्साक", eidTravelTitle: "दूसरी जगह ईद के बाद पहुंचे: मग़रिब तक इम्साक करें",
    eidTravelDetail: "पिछली जगह ईद की सुबह हो चुकी थी, इसलिए स्थानीय मग़रिब तक खाने-पीने से रुकें।", untilMaghrib: "मग़रिब तक",
    hanafiTravelBadge: "सफ़र नियम • हनफ़ी", hanafiImsakTitle: "30 रोज़े पूरे: मग़रिब तक इम्साक करें", hanafiTravelTitle: "स्थानीय समय के अनुसार रोज़ा व ईद मनाएं",
    hanafiTravelDetail: "स्थानीय फ़ज्र/मग़रिब और ईद का पालन करें; 28 रोज़े होने पर ईद के बाद 1 क़ज़ा रखें।", ramadanTravelRule: "रमज़ान सफ़र नियम",
    shafiiTravelBadge: "शाफ़ई सफ़र नियम", shafiiContinueTitle: "स्थानीय ईद तक रोज़ा जारी रखें (चाहे 30/31 हों)", shafiiFollowTitle: "पहुंची हुई जगह के चांद और ईद का पालन करें",
    shafiiTravelDetail: "शाफ़ई फ़िक़्ह के अनुसार मौजूदा जगह का चांद लागू होगा; 28 रोज़े पर ईद आए तो 1 क़ज़ा रखें।", daysObserved: "दर्ज दिन: {n}",
    qadaBadge: "क़ज़ा रोज़ा याददहानी", qadaTitle: "सफ़र से {n} रोज़े ही हुए — 1 क़ज़ा रोज़ा वाजिब है",
    qadaDetail: "चांद का महीना कम से कम 29 दिन का होता है, इसलिए ईद के बाद 1 क़ज़ा रोज़ा रखें।", qadaWindow: "2 शव्वाल से", markQadaDone: "क़ज़ा पूरा हुआ",
    apiWarnTitle: "ऑनलाइन सेवा चेतावनी", apiWarnDesc: "बाहरी सेवा उपलब्ध नहीं हुई; ऑफ़लाइन खगोलीय गणना सक्रिय है:"
  },
  kn: {
    azanAlarm: "ಅಝಾನ್ ಅಲಾರಂ", azanAlarmDesc: "ಪ್ರತಿ ಅಝಾನ್ ಸಮಯದಲ್ಲಿ 1 ನಿಮಿಷ ತಸ್ಬೀಹ್ ಧ್ವನಿ ಅಲಾರಂ",
    fiqhMadhab: "ಫಿಖ್ಹ್ ಮಝ್ಹಬ್ (ಪ್ರಯಾಣ & ಚಂದ್ರದರ್ಶನ)", fiqhMadhabDesc: "ಪ್ರಯಾಣದ ಹಿಜರಿ ದಿನಾಂಕ, ಈದ್ ಮತ್ತು ಕಝಾ ನಿಯಮಗಳು",
    madhabShafii: "ಶಾಫಿಈ", madhabHanafi: "ಹನಫಿ", madhabMaliki: "ಮಾಲಿಕಿ", madhabHanbali: "ಹಂಬಲಿ",
    eidTravelBadge: "ಈದ್ ಬೆಳಗ್ಗೆ ಪ್ರಯಾಣ • ಇಮ್ಸಾಕ್", eidTravelTitle: "ಬೇರೆಡೆ ಈದ್ ಆದ ಬಳಿಕ ಬಂದಿರಿ: ಮಗ್‌ರಿಬ್ ವರೆಗೆ ಇಮ್ಸಾಕ್ ಪಾಲಿಸಿ",
    eidTravelDetail: "ಹಿಂದಿನ ಸ್ಥಳದಲ್ಲಿ ಈದ್ ಬೆಳಗ್ಗೆ ಆಗಿದ್ದರಿಂದ ಸ್ಥಳೀಯ ಮಗ್‌ರಿಬ್ ವರೆಗೆ ಆಹಾರ ಸೇವಿಸದೆ ಗೌರವಿಸಿ.", untilMaghrib: "ಮಗ್‌ರಿಬ್ ವರೆಗೆ",
    hanafiTravelBadge: "ಪ್ರಯಾಣ ನಿಯಮ • ಹನಫಿ", hanafiImsakTitle: "30 ಉಪವಾಸ ಪೂರ್ಣ: ಮಗ್‌ರಿಬ್ ವರೆಗೆ ಇಮ್ಸಾಕ್ ಪಾಲಿಸಿ", hanafiTravelTitle: "ಸ್ಥಳೀಯ ಸಮಯದಂತೆ ಉಪವಾಸ ಮತ್ತು ಈದ್ ಆಚರಿಸಿ",
    hanafiTravelDetail: "ಸ್ಥಳೀಯ ಸುಬಹ್/ಮಗ್‌ರಿಬ್ ಹಾಗೂ ಈದ್ ಅನುಸರಿಸಿ; 28 ದಿನವಾದರೆ ಈದ್ ನಂತರ 1 ಕಝಾ ಇಡಿ.", ramadanTravelRule: "ರಮಝಾನ್ ಪ್ರಯಾಣ ನಿಯಮ",
    shafiiTravelBadge: "ಶಾಫಿಈ ಪ್ರಯಾಣ ನಿಯಮ", shafiiContinueTitle: "ಸ್ಥಳೀಯ ಈದ್ ವರೆಗೆ ಉಪವಾಸ ಮುಂದುವರಿಸಿ (30/31 ಆದರೂ)", shafiiFollowTitle: "ತಲುಪಿದ ಸ್ಥಳದ ಚಂದ್ರದರ್ಶನ & ಈದ್ ಅನುಸರಿಸಿ",
    shafiiTravelDetail: "ಶಾಫಿಈ ಫಿಖ್ಹ್ ಪ್ರಕಾರ ನೀವು ಇರುವ ಸ್ಥಳದ ಚಂದ್ರದರ್ಶನವೇ ಅನ್ವಯ; 28 ಆದರೆ 1 ಕಝಾ ಮಾಡಿ.", daysObserved: "ದಿನಗಳು: {n}",
    qadaBadge: "ಕಝಾ ಉಪವಾಸ ಜ್ಞಾಪನೆ", qadaTitle: "ಪ್ರಯಾಣದಿಂದ {n} ಉಪವಾಸ ಮಾತ್ರ — 1 ಕಝಾ ಉಪವಾಸ ಬಾಕಿ",
    qadaDetail: "ಚಂದ್ರಮಾಸ ಕನಿಷ್ಠ 29 ದಿನಗಳಿರುವುದರಿಂದ ಶವ್ವಾಲ್ 2 ರಿಂದ 1 ಕಝಾ ಉಪವಾಸ ಇಡಿ.", qadaWindow: "ಶವ್ವಾಲ್ 2 ರಿಂದ", markQadaDone: "ಕಝಾ ಪೂರ್ಣಗೊಂಡಿದೆ",
    apiWarnTitle: "ಆನ್‌ಲೈನ್ ಸೇವಾ ಎಚ್ಚರಿಕೆ", apiWarnDesc: "ಬಾಹ್ಯ ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ; ಆಫ್‌ಲೈನ್ ಗಣನೆ ಸಕ್ರಿಯವಾಗಿದೆ:"
  },
  bn: {
    azanAlarm: "আজান অ্যালার্ম", azanAlarmDesc: "প্রতিটি আজানের সময় ১ মিনিট তাসবিহ ধ্বনি অ্যালার্ম",
    fiqhMadhab: "ফিকহ মাযহাব (সফর ও চাঁদ)", fiqhMadhabDesc: "সফরের হিজরি তারিখ, ঈদ ও কাযা নিয়ম",
    madhabShafii: "শাফেয়ী", madhabHanafi: "হানাফী", madhabMaliki: "মালেকী", madhabHanbali: "হাম্বলী",
    eidTravelBadge: "ঈদের সকালে সফর • ইমসাক", eidTravelTitle: "অন্যত্র ঈদের পর এসেছেন: মাগরিব পর্যন্ত ইমসাক পালন করুন",
    eidTravelDetail: "পূর্বের স্থানে ঈদের সকাল হয়ে যাওয়ায় স্থানীয় মাগরিব পর্যন্ত পানাহার থেকে বিরত থাকুন।", untilMaghrib: "মাগরিব পর্যন্ত",
    hanafiTravelBadge: "সফর বিধান • হানাফী", hanafiImsakTitle: "৩০ রোযা পূর্ণ: মাগরিব পর্যন্ত ইমসাক পালন করুন", hanafiTravelTitle: "স্থানীয় সময় অনুযায়ী রোযা ও ঈদ পালন করুন",
    hanafiTravelDetail: "স্থানীয় ফজর/মাগরিব ও ঈদ অনুসরণ করুন; ২৮ রোযা হলে ঈদের পর ১টি কাযা রাখুন।", ramadanTravelRule: "রমযান সফর বিধান",
    shafiiTravelBadge: "শাফেয়ী সফর বিধান", shafiiContinueTitle: "স্থানীয় ঈদ পর্যন্ত রোযা রাখুন (৩০/৩১ দিন হলেও)", shafiiFollowTitle: "নতুন স্থানের চাঁদ ও ঈদ অনুসরণ করুন",
    shafiiTravelDetail: "শাফেয়ী ফিকহ অনুযায়ী বর্তমান স্থানের চাঁদ প্রযোজ্য; ২৮ রোযায় ঈদ হলে ১টি কাযা রাখুন।", daysObserved: "পর্যবেক্ষিত দিন: {n}",
    qadaBadge: "কাযা রোযা স্মরণিকা", qadaTitle: "সফরের কারণে {n}টি রোযা হয়েছে — ১টি কাযা রোযা আদায় করুন",
    qadaDetail: "চান্দ্র মাস কমপক্ষে ২৯ দিনের হওয়ায় শাওয়াল ২ থেকে ১টি কাযা রোযা রাখা ফরয।", qadaWindow: "২ শাওয়াল থেকে", markQadaDone: "কাযা সম্পন্ন হয়েছে",
    apiWarnTitle: "অনলাইন সেবা সতর্কতা", apiWarnDesc: "বাহ্যিক সেবা পাওয়া যায়নি; অফলাইন জ্যোতির্বিজ্ঞান গণনা চালু আছে:"
  },
  id: {
    azanAlarm: "Alarm Adzan", azanAlarmDesc: "Bunyikan irama Tasbih selama 1 menit setiap waktu Adzan",
    fiqhMadhab: "Mazhab Fikih (Safar & Hilal)", fiqhMadhabDesc: "Aturan tanggal Hijriyah, Idul Fitri & Qadha saat safar",
    madhabShafii: "Syafi'i", madhabHanafi: "Hanafi", madhabMaliki: "Maliki", madhabHanbali: "Hanbali",
    eidTravelBadge: "Safar Pagi Id • Imsak", eidTravelTitle: "Tiba setelah pagi Id di tempat asal: Imsak hingga Maghrib",
    eidTravelDetail: "Tahan diri dari makan/minum (Imsak) demi menghormati Ramadhan hingga Maghrib setempat.", untilMaghrib: "Hingga Maghrib",
    hanafiTravelBadge: "Fikih Safar • Hanafi", hanafiImsakTitle: "30 Puasa Selesai: Imsak hingga Maghrib setempat", hanafiTravelTitle: "Ikuti waktu Subuh/Maghrib & Id masyarakat setempat",
    hanafiTravelDetail: "Ikuti jadwal setempat dan berhari raya bersama masyarakat; jika baru 28 hari, qadha 1 hari setelah Id.", ramadanTravelRule: "Aturan Safar Ramadhan",
    shafiiTravelBadge: "Fikih Safar Syafi'i", shafiiContinueTitle: "Lanjutkan puasa hingga Id setempat (walau 30/31 hari)", shafiiFollowTitle: "Ikuti rukyat hilal, imsak & Id tempat tujuan",
    shafiiTravelDetail: "Menurut mazhab Syafi'i, ikuti rukyat tempat Anda berada; jika Id di hari ke-28, qadha 1 hari setelah Id.", daysObserved: "Hari tercatat: {n}",
    qadaBadge: "Pengingat Qadha Ramadhan", qadaTitle: "Baru {n} hari puasa karena safar — wajib qadha 1 hari",
    qadaDetail: "Karena bulan hijriyah minimal 29 hari, qadha 1 hari wajib setelah Idul Fitri (mulai 2 Syawal).", qadaWindow: "Mulai 2 Syawal", markQadaDone: "Qadha Selesai",
    apiWarnTitle: "Peringatan Layanan Online", apiWarnDesc: "Layanan eksternal tidak merespons; perhitungan astronomi offline sedang aktif:"
  },
  ms: {
    azanAlarm: "Penggera Azan", azanAlarmDesc: "Bunyikan irama Tasbih selama 1 minit setiap waktu Azan",
    fiqhMadhab: "Mazhab Fiqh (Musafir & Hilal)", fiqhMadhabDesc: "Peraturan tarikh Hijrah, Aidilfitri & Qada semasa musafir",
    madhabShafii: "Syafi'i", madhabHanafi: "Hanafi", madhabMaliki: "Maliki", madhabHanbali: "Hanbali",
    eidTravelBadge: "Musafir Pagi Raya • Imsak", eidTravelTitle: "Tiba selepas pagi Raya di tempat asal: Imsak hingga Maghrib",
    eidTravelDetail: "Tahan diri daripada makan/minum (Imsak) menghormati Ramadan hingga Maghrib tempatan.", untilMaghrib: "Hingga Maghrib",
    hanafiTravelBadge: "Fiqh Musafir • Hanafi", hanafiImsakTitle: "30 Puasa Selesai: Imsak hingga Maghrib tempatan", hanafiTravelTitle: "Ikut waktu Subuh/Maghrib & Raya komuniti tempatan",
    hanafiTravelDetail: "Ikut waktu tempatan dan berhari raya bersama penduduk; jika 28 hari sahaja, qada 1 hari selepas Raya.", ramadanTravelRule: "Hukum Musafir Ramadan",
    shafiiTravelBadge: "Fiqh Musafir Syafi'i", shafiiContinueTitle: "Teruskan puasa hingga Raya tempatan (walau 30/31 hari)", shafiiFollowTitle: "Ikut anak bulan, sahur/iftar & Raya destinasi",
    shafiiTravelDetail: "Mengikut mazhab Syafi'i, ikut rukyah tempat anda berada; jika Raya pada hari ke-28, qada 1 hari.", daysObserved: "Hari direkod: {n}",
    qadaBadge: "Peringatan Qada Ramadan", qadaTitle: "Hanya {n} hari puasa kerana musafir — wajib qada 1 hari",
    qadaDetail: "Bulan hijrah sekurang-kurangnya 29 hari; wajib qada 1 hari selepas Aidilfitri (mulai 2 Syawal).", qadaWindow: "Mulai 2 Syawal", markQadaDone: "Qada Selesai",
    apiWarnTitle: "Amaran Perkhidmatan Dalam Talian", apiWarnDesc: "Perkhidmatan luar tidak menjawab; pengiraan astronomi luar talian aktif:"
  },
  tr: {
    azanAlarm: "Ezan Alarmı", azanAlarmDesc: "Her ezan vaktinde 1 dakika huzurlu Tesbih sesi çal",
    fiqhMadhab: "Fıkıh Mezhebi (Sefer & Hilal)", fiqhMadhabDesc: "Yolculukta Hicri tarih, Bayram ve Kaza kuralları",
    madhabShafii: "Şafii", madhabHanafi: "Hanefi", madhabMaliki: "Maliki", madhabHanbali: "Hanbeli",
    eidTravelBadge: "Bayram Sabahı Sefer • İmsak", eidTravelTitle: "Başka yerde bayram sonrası geldiniz: Akşama kadar imsak edin",
    eidTravelDetail: "Ramazan hürmetine yerel akşam ezanına kadar yeme içmeden kaçının.", untilMaghrib: "Akşama Kadar",
    hanafiTravelBadge: "Sefer Fıkhı • Hanefi", hanafiImsakTitle: "30 Gün Tamamlandı: Akşama kadar imsak edin", hanafiTravelTitle: "Yerel imsak/iftar ve bayrama uyun",
    hanafiTravelDetail: "Bulunduğunuz yerin vakitlerine ve bayramına uyun; 28 gün tuttuysanız bayramdan sonra 1 gün kaza edin.", ramadanTravelRule: "Ramazan Sefer Hükmü",
    shafiiTravelBadge: "Şafii Sefer Hükmü", shafiiContinueTitle: "Yerel bayrama kadar oruca devam edin (30/31 olsa da)", shafiiFollowTitle: "Gidilen yerin hilal ve bayramına uyun",
    shafiiTravelDetail: "Şafii fıkhına göre bulunduğunuz yerin hilaline uyulur; 28 günde bayram olursa 1 gün kaza gerekir.", daysObserved: "Gözlenen Gün: {n}",
    qadaBadge: "Ramazan Kaza Hatırlatması", qadaTitle: "Yolculuk nedeniyle {n} gün tutuldu — 1 gün kaza gerekli",
    qadaDetail: "Kameri ay en az 29 gün olduğundan bayramdan sonra 1 gün kaza orucu tutulmalıdır.", qadaWindow: "2 Şevval'den İtibaren", markQadaDone: "Kaza Tamamlandı",
    apiWarnTitle: "Çevrimiçi Servis Uyarısı", apiWarnDesc: "Harici servis yanıt vermedi; çevrimdışı astronomik hesaplama aktif:"
  },
  fa: {
    azanAlarm: "زنگ اذان", azanAlarmDesc: "پخش نوای آرام تسبیح به مدت ۱ دقیقه در هر اذان",
    fiqhMadhab: "مذهب فقهی (سفر و هلال)", fiqhMadhabDesc: "قوانین تاریخ هجری، عید و قضای روزه در سفر",
    madhabShafii: "شافعی", madhabHanafi: "حنفی", madhabMaliki: "مالکی", madhabHanbali: "حنبلی",
    eidTravelBadge: "سفر صبح عید • امساک", eidTravelTitle: "پس از صبح عید در شهر دیگر رسیدید: تا مغرب امساک کنید",
    eidTravelDetail: "به احترام رمضان شهر مقصد، تا مغرب محلی از خوردن و آشامیدن خودداری کنید.", untilMaghrib: "تا مغرب",
    hanafiTravelBadge: "فقه سفر • حنفی", hanafiImsakTitle: "۳۰ روز کامل شد: تا مغرب محلی امساک کنید", hanafiTravelTitle: "از اوقات شرعی و عید محل فعلی پیروی کنید",
    hanafiTravelDetail: "اوقات فجر/مغرب و عید محل فعلی را رعایت کنید؛ اگر ۲۸ روز روزه گرفته‌اید ۱ روز قضا کنید.", ramadanTravelRule: "حکم سفر رمضان",
    shafiiTravelBadge: "حکم سفر شافعی", shafiiContinueTitle: "تا عید محل فعلی روزه را ادامه دهید (حتی ۳۰/۳۱ روز)", shafiiFollowTitle: "از رؤیت هلال و عید مقصد پیروی کنید",
    shafiiTravelDetail: "در فقه شافعی هلال محل حضور معتبر است؛ اگر عید در روز ۲۸ باشد ۱ روز قضا کنید.", daysObserved: "روزهای ثبت‌شده: {n}",
    qadaBadge: "یادآوری قضای رمضان", qadaTitle: "به دلیل سفر فقط {n} روز روزه ثبت شد — ۱ روز قضا واجب است",
    qadaDetail: "چون ماه قمری حداقل ۲۹ روز است، پس از عید فطر ۱ روز قضای روزه بگیرید.", qadaWindow: "از ۲ شوال", markQadaDone: "قضا انجام شد",
    apiWarnTitle: "هشدار سرویس آنلاین", apiWarnDesc: "سرویس خارجی پاسخ نداد؛ محاسبه نجومی آفلاین فعال است:"
  },
  fr: {
    azanAlarm: "Alarme Adhan", azanAlarmDesc: "Sonnerie paisible du Tasbih pendant 1 min à chaque Adhan",
    fiqhMadhab: "Madhab Fiqh (Voyage & Hilal)", fiqhMadhabDesc: "Règles de date Hégirienne, Aïd et Qada en voyage",
    madhabShafii: "Shafi'i", madhabHanafi: "Hanafi", madhabMaliki: "Maliki", madhabHanbali: "Hanbali",
    eidTravelBadge: "Voyage matin de l'Aïd • Imsak", eidTravelTitle: "Arrivé après le matin de l'Aïd ailleurs : observez l'Imsak",
    eidTravelDetail: "Par respect pour le Ramadan local, abstenez-vous de manger/boire jusqu'au Maghrib local.", untilMaghrib: "Jusqu'au Maghrib",
    hanafiTravelBadge: "Fiqh Voyage • Hanafi", hanafiImsakTitle: "30 jours accomplis : observez l'Imsak jusqu'au Maghrib", hanafiTravelTitle: "Suivez les horaires locaux et l'Aïd avec la communauté",
    hanafiTravelDetail: "Suivez le Fajr/Maghrib local et l'Aïd local ; si 28 jours jeûnés, rattrapez 1 jour après l'Aïd.", ramadanTravelRule: "Règle de Voyage Ramadan",
    shafiiTravelBadge: "Voyage Shafi'i", shafiiContinueTitle: "Continuez à jeûner jusqu'à l'Aïd local (même 30/31 j.)", shafiiFollowTitle: "Suivez le croissant et l'Aïd de votre destination",
    shafiiTravelDetail: "Selon l'école Shafi'i, suivez la vision locale ; si l'Aïd arrive à 28 jours, faites 1 jour de Qada.", daysObserved: "Jours observés : {n}",
    qadaBadge: "Rappel Qada Ramadan", qadaTitle: "Seulement {n} jeûnes observés en voyage — 1 Qada dû",
    qadaDetail: "Un mois lunaire comptant au moins 29 jours, 1 jour de Qada est obligatoire après l'Aïd.", qadaWindow: "À partir du 2 Chawwal", markQadaDone: "Marquer Qada terminé",
    apiWarnTitle: "Alerte Service En Ligne", apiWarnDesc: "Un service externe ne répond pas ; le calcul astronomique hors ligne est actif :"
  },
  es: {
    azanAlarm: "Alarma Adhan", azanAlarmDesc: "Sonido tranquilo de Tasbih durante 1 min en cada Adhan",
    fiqhMadhab: "Madhab Fiqh (Viaje y Hilal)", fiqhMadhabDesc: "Reglas de fecha Hijri, Eid y Qada al viajar",
    madhabShafii: "Shafi'i", madhabHanafi: "Hanafi", madhabMaliki: "Maliki", madhabHanbali: "Hanbali",
    eidTravelBadge: "Viaje mañana de Eid • Imsak", eidTravelTitle: "Llegaste tras la mañana de Eid: guarda Imsak hasta el Magrib",
    eidTravelDetail: "Por respeto al Ramadán local, abstente de comer/beber hasta el Magrib local.", untilMaghrib: "Hasta el Magrib",
    hanafiTravelBadge: "Fiqh Viaje • Hanafi", hanafiImsakTitle: "30 ayunos cumplidos: guarda Imsak hasta el Magrib", hanafiTravelTitle: "Sigue los horarios locales y celebra el Eid con la comunidad",
    hanafiTravelDetail: "Sigue el Fajr/Magrib local y el Eid local; si ayunaste 28 días, recupera 1 día tras el Eid.", ramadanTravelRule: "Regla de Viaje Ramadán",
    shafiiTravelBadge: "Viaje Shafi'i", shafiiContinueTitle: "Continúa ayunando hasta el Eid local (incluso 30/31 días)", shafiiFollowTitle: "Sigue la luna creciente y el Eid del destino",
    shafiiTravelDetail: "Según el fiqh Shafi'i, sigue el avistamiento del destino; si el Eid llega en 28 días, haz 1 día de Qada.", daysObserved: "Días observados: {n}",
    qadaBadge: "Recordatorio de Qada", qadaTitle: "Solo {n} ayunos por viaje — 1 día de Qada pendiente",
    qadaDetail: "Como un mes lunar tiene al menos 29 días, debes recuperar 1 día tras el Eid.", qadaWindow: "Desde 2 Shawwal", markQadaDone: "Marcar Qada completado",
    apiWarnTitle: "Aviso de Servicio Online", apiWarnDesc: "Un servicio externo no respondió; el cálculo astronómico sin conexión está activo:"
  },
  zh: {
    azanAlarm: "宣礼闹钟", azanAlarmDesc: "每次宣礼时播放1分钟平和的赞珠声提醒",
    fiqhMadhab: "教法学派（旅行与新月）", fiqhMadhabDesc: "决定旅行中的伊历日期、开斋节与补斋规则",
    madhabShafii: "沙菲仪派", madhabHanafi: "哈乃斐派", madhabMaliki: "马立克派", madhabHanbali: "罕百里派",
    eidTravelBadge: "开斋节清晨旅行 • 守戒", eidTravelTitle: "在别处过节清晨后抵达：守戒至当地昏礼",
    eidTravelDetail: "出于对当地莱麦丹月的尊重，请禁食饮至当地昏礼。", untilMaghrib: "至昏礼",
    hanafiTravelBadge: "旅行教法 • 哈乃斐", hanafiImsakTitle: "已完成30天斋戒：守戒至当地昏礼", hanafiTravelTitle: "遵循当地晨昏时间并与当地共度开斋节",
    hanafiTravelDetail: "遵循当地晨礼/昏礼时间及开斋节；若仅斋戒28天，节后需补斋1天。", ramadanTravelRule: "莱麦丹旅行规则",
    shafiiTravelBadge: "沙菲仪旅行规则", shafiiContinueTitle: "继续斋戒至当地开斋节（即使达30/31天）", shafiiFollowTitle: "遵循目的地见月与开斋节日期",
    shafiiTravelDetail: "按沙菲仪派教法遵循目的地见月；若满28天即逢开斋节，节后须补斋1天。", daysObserved: "已记录天数：{n}",
    qadaBadge: "莱麦丹补斋提醒", qadaTitle: "因旅行仅斋戒{n}天 — 须补斋1天",
    qadaDetail: "太阴月至少29天，开斋节后（闪瓦鲁月2日起）须补斋1天。", qadaWindow: "闪瓦鲁月2日起", markQadaDone: "标记补斋完成",
    apiWarnTitle: "在线服务提示", apiWarnDesc: "外部服务未响应；当前已启用离线天文计算与缓存数据："
  },
  la: {
    azanAlarm: "Horologium Adhan", azanAlarmDesc: "Sonus Tasbih pacatus per 1 minutum ad omne Adhan",
    fiqhMadhab: "Schola Fiqh (Iter & Luna)", fiqhMadhabDesc: "Regulae itineris pro calendario Hijri, Eid et Qada",
    madhabShafii: "Shafi'i", madhabHanafi: "Hanafi", madhabMaliki: "Maliki", madhabHanbali: "Hanbali",
    eidTravelBadge: "Iter Mane Eid • Imsak", eidTravelTitle: "Advenisti post mane Eid alibi: serva Imsak usque ad Maghrib",
    eidTravelDetail: "Abstine a cibo et potu usque ad Maghrib loci ob reverentiam Ramadan.", untilMaghrib: "Usque ad Maghrib",
    hanafiTravelBadge: "Iter Fiqh • Hanafi", hanafiImsakTitle: "XXX ieiunia completa: serva Imsak usque ad Maghrib", hanafiTravelTitle: "Sequere tempus loci et Eid cum communitate",
    hanafiTravelDetail: "Sequere tempora loci; si XXVIII dies ieiunaveris, fac I diem Qada post Eid.", ramadanTravelRule: "Regula Itineris Ramadan",
    shafiiTravelBadge: "Iter Shafi'i", shafiiContinueTitle: "Perge ieiunare usque ad Eid loci (etiam XXX/XXXI dies)", shafiiFollowTitle: "Sequere novam lunam et Eid loci destinationis",
    shafiiTravelDetail: "Secundum Shafi'i, sequere lunam loci; si Eid ad XXVIII dies venit, fac I diem Qada.", daysObserved: "Dies observati: {n}",
    qadaBadge: "Monitio Qada Ramadan", qadaTitle: "Solum {n} dies ob iter — I dies Qada debitus",
    qadaDetail: "Quia mensis lunaris saltem XXIX dies habet, I dies Qada post Eid faciendus est.", qadaWindow: "A II Shawwal", markQadaDone: "Nota Qada Completum",
    apiWarnTitle: "Monitio Servitii Interretialis", apiWarnDesc: "Servitium externum non respondit; calculus astronomicus sine rete viget:"
  }
};

const SETTINGS_15_PATCH = {
  ml: { fiqhMadhab:'മദ്ഹബ്', fiqhMadhabDesc:'നിങ്ങളുടെ മദ്ഹബ് തിരഞ്ഞെടുക്കുക', azanModeLabel:'ബാങ്ക് സമയ രീതി', azanModeDesc:'സാധാരണ പള്ളി സമയം അല്ലെങ്കിൽ കൃത്യമായ GPS സമയം', azanModeMasjid:'സാധാരണ പള്ളി', azanModePrecise:'കൃത്യമായ GPS', azanAlarmPrayers:'അലാറം ബാങ്കുകൾ', azanAlarmPrayersDesc:'ഏതൊക്കെ ബാങ്കുകൾക്ക് അലാറം മുഴങ്ങണമെന്ന് തിരഞ്ഞെടുക്കുക', allFiveSelected:'5 ബാങ്കുകളും', selectedCount:'{n} തിരഞ്ഞെടുത്തു', doneBtn:'ശരി' },
  en: { upcomingDatesTitle:'Upcoming Hijri Key Dates', fiqhMadhab:'Madhhab', fiqhMadhabDesc:'Select your Fiqh Madhhab', azanModeLabel:'Adhan Timing Mode', azanModeDesc:'Normal Masjid timetable or Precise GPS calculation', azanModeMasjid:'Normal Masjid', azanModePrecise:'Precise GPS', azanAlarmPrayers:'Alarm Adhans', azanAlarmPrayersDesc:'Select which Adhans should ring the alarm', allFiveSelected:'All 5', selectedCount:'{n} selected', doneBtn:'Done' },
  ar: { fiqhMadhab:'المذهب', fiqhMadhabDesc:'اختر مذهبك الفقهي', azanModeLabel:'طريقة حساب الأذان', azanModeDesc:'توقيت المسجد المعتاد أو الحساب الدقيق عبر GPS', azanModeMasjid:'توقيت المسجد', azanModePrecise:'GPS الدقيق', azanAlarmPrayers:'صلوات المنبه', azanAlarmPrayersDesc:'اختر الصلوات التي يرن فيها منبه الأذان', allFiveSelected:'الصلوات الخمس', selectedCount:'تم اختيار {n}', doneBtn:'تم' },
  ta: { fiqhMadhab:'மத்ஹப்', fiqhMadhabDesc:'உங்கள் மத்ஹபைத் தேர்ந்தெடுக்கவும்', azanModeLabel:'அதான் நேர முறை', azanModeDesc:'சாதாரண மஸ்ஜித் நேரம் அல்லது துல்லியமான GPS நேரம்', azanModeMasjid:'சாதாரண மஸ்ஜித்', azanModePrecise:'துல்லிய GPS', azanAlarmPrayers:'அலாரம் அதான்கள்', azanAlarmPrayersDesc:'எந்த அதான்களுக்கு அலாரம் ஒலிக்க வேண்டும் எனத் தேர்ந்தெடுக்கவும்', allFiveSelected:'அனைத்து 5', selectedCount:'{n} தேர்வு', doneBtn:'முடிந்தது' },
  hi: { fiqhMadhab:'मज़हब', fiqhMadhabDesc:'अपना फ़िक़्ह मज़हब चुनें', azanModeLabel:'अज़ान समय विधि', azanModeDesc:'सामान्य मस्जिद समय या सटीक GPS गणना', azanModeMasjid:'सामान्य मस्जिद', azanModePrecise:'सटीक GPS', azanAlarmPrayers:'अलार्म अज़ान', azanAlarmPrayersDesc:'चुनें कि किन अज़ानों पर अलार्म बजे', allFiveSelected:'सभी 5', selectedCount:'{n} चयनित', doneBtn:'पूर्ण' },
  kn: { fiqhMadhab:'ಮದ್ಹಬ್', fiqhMadhabDesc:'ನಿಮ್ಮ ಫಿಖ್ಹ್ ಮದ್ಹಬ್ ಆಯ್ಕೆಮಾಡಿ', azanModeLabel:'ಅಝಾನ್ ಸಮಯ ವಿಧಾನ', azanModeDesc:'ಸಾಮಾನ್ಯ ಮಸೀದಿ ಸಮಯ ಅಥವಾ ನಿಖರ GPS ಲೆಕ್ಕಾಚಾರ', azanModeMasjid:'ಸಾಮಾನ್ಯ ಮಸೀದಿ', azanModePrecise:'ನಿಖರ GPS', azanAlarmPrayers:'ಅಲಾರಂ ಅಝಾನ್‌ಗಳು', azanAlarmPrayersDesc:'ಯಾವ ಅಝಾನ್‌ಗಳಿಗೆ ಅಲಾರಂ ಮೊಳಗಬೇಕು ಆಯ್ಕೆಮಾಡಿ', allFiveSelected:'ಎಲ್ಲಾ 5', selectedCount:'{n} ಆಯ್ಕೆ', doneBtn:'ಮುಗಿಯಿತು' },
  bn: { fiqhMadhab:'মযহাব', fiqhMadhabDesc:'আপনার ফিকহ মযহাব নির্বাচন করুন', azanModeLabel:'আযানের সময় পদ্ধতি', azanModeDesc:'সাধারণ মসজিদ সময়সূচি বা নির্ভুল GPS গণনা', azanModeMasjid:'সাধারণ মসজিদ', azanModePrecise:'নির্ভুল GPS', azanAlarmPrayers:'অ্যালার্ম আযান', azanAlarmPrayersDesc:'কোন আযানগুলোতে অ্যালার্ম বাজবে নির্বাচন করুন', allFiveSelected:'সব ৫টি', selectedCount:'{n}টি নির্বাচিত', doneBtn:'সম্পন্ন' },
  id: { fiqhMadhab:'Mazhab', fiqhMadhabDesc:'Pilih Mazhab Fiqih Anda', azanModeLabel:'Metode Waktu Adzan', azanModeDesc:'Jadwal Masjid normal atau perhitungan GPS presisi', azanModeMasjid:'Masjid Normal', azanModePrecise:'GPS Presisi', azanAlarmPrayers:'Alarm Adzan', azanAlarmPrayersDesc:'Pilih Adzan mana saja yang membunyikan alarm', allFiveSelected:'Semua 5', selectedCount:'{n} dipilih', doneBtn:'Selesai' },
  ms: { fiqhMadhab:'Mazhab', fiqhMadhabDesc:'Pilih Mazhab Fiqh anda', azanModeLabel:'Mod Waktu Azan', azanModeDesc:'Jadual Masjid biasa atau pengiraan GPS tepat', azanModeMasjid:'Masjid Biasa', azanModePrecise:'GPS Tepat', azanAlarmPrayers:'Penggera Azan', azanAlarmPrayersDesc:'Pilih Azan yang perlu membunyikan penggera', allFiveSelected:'Semua 5', selectedCount:'{n} dipilih', doneBtn:'Selesai' },
  tr: { fiqhMadhab:'Mezhep', fiqhMadhabDesc:'Fıkıh mezhebinizi seçin', azanModeLabel:'Ezan Vakti Modu', azanModeDesc:'Normal Mescid takvimi veya hassas GPS hesabı', azanModeMasjid:'Normal Mescid', azanModePrecise:'Hassas GPS', azanAlarmPrayers:'Ezan Alarmları', azanAlarmPrayersDesc:'Hangi ezanlarda alarm çalacağını seçin', allFiveSelected:'5 Vakit', selectedCount:'{n} seçildi', doneBtn:'Tamam' },
  fa: { fiqhMadhab:'مذهب', fiqhMadhabDesc:'مذهب فقهی خود را انتخاب کنید', azanModeLabel:'روش محاسبه اذان', azanModeDesc:'زمان‌بندی معمول مسجد یا محاسبه دقیق GPS', azanModeMasjid:'مسجد عادی', azanModePrecise:'GPS دقیق', azanAlarmPrayers:'اذان‌های هشدار', azanAlarmPrayersDesc:'انتخاب کنید زنگ هشدار برای کدام اذان‌ها پخش شود', allFiveSelected:'هر ۵ وقت', selectedCount:'{n} انتخاب شد', doneBtn:'تأیید' },
  fr: { fiqhMadhab:'Madhhab', fiqhMadhabDesc:'Sélectionnez votre école juridique', azanModeLabel:'Mode Horaire Adhan', azanModeDesc:'Calendrier normal de mosquée ou calcul GPS précis', azanModeMasjid:'Mosquée normale', azanModePrecise:'GPS précis', azanAlarmPrayers:'Adhans avec alarme', azanAlarmPrayersDesc:'Choisissez quels Adhans déclenchent l\'alarme', allFiveSelected:'Les 5', selectedCount:'{n} sélectionnés', doneBtn:'Terminé' },
  es: { fiqhMadhab:'Madhhab', fiqhMadhabDesc:'Selecciona tu escuela jurídica', azanModeLabel:'Modo de Horario Adhan', azanModeDesc:'Horario habitual de mezquita o cálculo GPS preciso', azanModeMasjid:'Mezquita normal', azanModePrecise:'GPS preciso', azanAlarmPrayers:'Adhans con alarma', azanAlarmPrayersDesc:'Elige qué Adhans activarán la alarma', allFiveSelected:'Los 5', selectedCount:'{n} seleccionados', doneBtn:'Listo' },
  zh: { fiqhMadhab:'教法学派', fiqhMadhabDesc:'选择您的教法学派', azanModeLabel:'宣礼时间模式', azanModeDesc:'常规清真寺时刻表或精确 GPS 计算', azanModeMasjid:'常规清真寺', azanModePrecise:'精确 GPS', azanAlarmPrayers:'闹钟宣礼', azanAlarmPrayersDesc:'选择哪些宣礼时间响起闹钟', allFiveSelected:'全部5次', selectedCount:'已选 {n} 项', doneBtn:'完成' },
  la: { fiqhMadhab:'Madhhab', fiqhMadhabDesc:'Elige scholam tuam iurisprudentiae', azanModeLabel:'Modus Temporis Adhan', azanModeDesc:'Tabula meschitae consueta vel calculus GPS exactus', azanModeMasjid:'Meschita Consueta', azanModePrecise:'GPS Exactus', azanAlarmPrayers:'Horologium Adhan', azanAlarmPrayersDesc:'Elige quae Adhan horologium excitent', allFiveSelected:'Omnes V', selectedCount:'{n} selecta', doneBtn:'Actum' }
};
Object.keys(SETTINGS_15_PATCH).forEach(l => {
  DHEEN_EXT_I18N[l] = Object.assign(DHEEN_EXT_I18N[l] || {}, SETTINGS_15_PATCH[l]);
});

const SETTINGS_ALL15_PATCH = {"ar": {"homeWidgetTitle": "أداة الشاشة الرئيسية", "homeWidgetDesc": "أضف أداة مواقيت الصلاة والأذكار الزجاجية إلى الشاشة الرئيسية", "homeWidgetAddBtn": "إضافة", "languageDesc": "اختر لغة التطبيق من بين 15 لغة"}, "en": {"languageDesc": "Choose your app language (15 languages)", "homeWidgetTitle": "Home Screen Widget", "homeWidgetDesc": "Add curved frosted-glass Sanctuary widget to Home Screen", "homeWidgetAddBtn": "Add"}, "ml": {"languageDesc": "ആപ്പിന്റെ ഭാഷ തിരഞ്ഞെടുക്കുക (15 ഭാഷകൾ)", "homeWidgetTitle": "ഹോം സ്‌ക്രീൻ വിഡ്‌ജറ്റ്", "homeWidgetDesc": "നിസ്കാര സമയവും ദിക്‌റുകളും ഹോം സ്‌ക്രീനിൽ വിഡ്‌ജറ്റായി ചേർക്കുക", "homeWidgetAddBtn": "ചേർക്കുക"}, "bn": {"settings": "সেটিংস", "theme": "ডার্ক থিম", "themeDesc": "হালকা ও গাঢ় OLED থিমের মধ্যে পরিবর্তন করুন", "language": "ভাষা", "languageDesc": "অ্যাপের ভাষা নির্বাচন করুন (১৫টি ভাষা)", "uiScale": "UI স্কেল", "allowDelete": "আইটেম মুছে ফেলা চালু করুন", "allowDeleteDesc": "ভুলবশত মুছে যাওয়া এড়াতে ডিলিট বাটন দেখান", "allowEdit": "নাম সম্পাদনা চালু করুন", "allowEditDesc": "ক্যাটাগরি, তালিকা ও আইটেমের নাম পরিবর্তন করুন", "fixWeirdFiles": "অগোছালো ফাইল সুন্দর করুন", "fixWeirdFilesDesc": "অনুচ্ছেদের লাইনের মাঝের বা শেষের অপ্রয়োজনীয় ফাঁকা ঠিক করে", "liveNotif": "লাইভ স্যাংচুয়ারি নোটিফিকেশন", "liveNotifDesc": "নোটিফিকেশন ও লকস্ক্রিনে লাইভ নামাজের সময় ও জিকির দেখান", "notebookUrlTitle": "NotebookLM লিংক (সংশয়)", "notebookUrlDesc": "কাস্টম নোটবুক লিংক (খালি রাখলে ডিফল্ট নোটবুক ব্যবহার হবে)", "notebookUrlPlaceholder": "কাস্টম নোটবুক লিংক পেস্ট করুন (ঐচ্ছিক)", "clearBtn": "মুছুন", "homeWidgetTitle": "হোম স্ক্রিন উইজেট", "homeWidgetDesc": "হোম স্ক্রিনে নামাজের সময় ও জিকির উইজেট যোগ করুন", "homeWidgetAddBtn": "যোগ করুন", "restoreDefaults": "মুছে ফেলা ডিফল্ট আইটেম ফিরিয়ে আনুন", "restoreDefaultsDesc": "আপনি মুছে ফেলা মূল ফাইলগুলো পুনরায় সক্রিয় করুন", "reset": "রিসেট"}, "hi": {"settings": "सेटिंग्स", "theme": "डार्क थीम", "themeDesc": "लाइट और OLED डार्क मोड के बीच बदलें", "language": "भाषा", "languageDesc": "ऐप की भाषा चुनें (15 भाषाएँ)", "uiScale": "UI आकार", "allowDelete": "आइटम हटाना सक्षम करें", "allowDeleteDesc": "ग़लती से हटने से बचाने के लिए डिलीट बटन दिखाएँ", "allowEdit": "नाम संपादन मोड सक्षम करें", "allowEditDesc": "पूरे ऐप में श्रेणियों, सूचियों और आइटमों के नाम बदलें", "fixWeirdFiles": "अजीब फ़ाइलों को व्यवस्थित करें", "fixWeirdFilesDesc": "पैराग्राफ़ की लाइनों के बीच या अंत के अनावश्यक गैप ठीक करें", "liveNotif": "लाइव सैंक्चुअरी नोटिफ़िकेशन", "liveNotifDesc": "नोटिफ़िकेशन और लॉक स्क्रीन पर लाइव नमाज़ समय व ज़िक्र दिखाएँ", "notebookUrlTitle": "NotebookLM लिंक (संशय)", "notebookUrlDesc": "कस्टम नोटबुक लिंक (खाली रखने पर डिफ़ॉल्ट नोटबुक खुलेगी)", "notebookUrlPlaceholder": "कस्टम नोटबुक लिंक पेस्ट करें (वैकल्पिक)", "clearBtn": "साफ़ करें", "homeWidgetTitle": "होम स्क्रीन विजेट", "homeWidgetDesc": "होम स्क्रीन पर नमाज़ समय और ज़िक्र विजेट जोड़ें", "homeWidgetAddBtn": "जोड़ें", "restoreDefaults": "हटाए गए डिफ़ॉल्ट आइटम वापस लाएँ", "restoreDefaultsDesc": "हटाए गए मूल आइटम दोबारा चालू करें", "reset": "रीसेट"}, "ta": {"settings": "அமைப்புகள்", "theme": "இருண்ட தீம்", "themeDesc": "வெளிச்ச மற்றும் OLED இருண்ட நிலைக்கு மாற்றவும்", "language": "மொழி", "languageDesc": "செயலியின் மொழியைத் தேர்ந்தெடுக்கவும் (15 மொழிகள்)", "uiScale": "UI அளவு", "allowDelete": "உருப்படி நீக்கத்தை அனுமதி", "allowDeleteDesc": "தவறுதலாக நீக்காமல் இருக்க நீக்கு பொத்தானைக் காட்டு", "allowEdit": "பெயர் திருத்தத்தை அனுமதி", "allowEditDesc": "வகைகள் மற்றும் உருப்படிகளின் பெயர்களை மாற்றவும்", "fixWeirdFiles": "சீரற்ற கோப்புகளை அழகாக்கு", "fixWeirdFilesDesc": "பத்திகளில் உள்ள தேவையற்ற இடைவெளிகளைச் சரிசெய்கிறது", "liveNotif": "நேரடி அறிவிப்பு", "liveNotifDesc": "அறிவிப்பு மற்றும் பூட்டுத்திரையில் தொழுகை நேரம் & திக்ர் காட்டு", "notebookUrlTitle": "NotebookLM இணைப்பு (சந்தேகம்)", "notebookUrlDesc": "தனிப்பயன் நோட்புக் இணைப்பு (காலியாக விட்டால் இயல்புநிலை திறக்கும்)", "notebookUrlPlaceholder": "தனிப்பயன் இணைப்பை ஒட்டவும் (விருப்பத்திற்குரியது)", "clearBtn": "அழி", "homeWidgetTitle": "முகப்புத் திரை விட்ஜெட்", "homeWidgetDesc": "முகப்புத் திரையில் தொழுகை நேரம் & திக்ர் விட்ஜெட்டைச் சேர்க்கவும்", "homeWidgetAddBtn": "சேர்", "restoreDefaults": "நீக்கிய இயல்புநிலை உருப்படிகளை மீட்டமை", "restoreDefaultsDesc": "நீக்கப்பட்ட அசல் உருப்படிகளை மீண்டும் இயக்கு", "reset": "மீட்டமை"}, "kn": {"settings": "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", "theme": "ಡಾರ್ಕ್ ಥೀಮ್", "themeDesc": "ಲೈಟ್ ಮತ್ತು OLED ಡಾರ್ಕ್ ಮೋಡ್ ನಡುವೆ ಬದಲಿಸಿ", "language": "ಭಾಷೆ", "languageDesc": "ಆ್ಯಪ್ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ (15 ಭಾಷೆಗಳು)", "uiScale": "UI ಗಾತ್ರ", "allowDelete": "ಐಟಂ ಅಳಿಸುವಿಕೆಯನ್ನು ಅನುಮತಿಸಿ", "allowDeleteDesc": "ಆಕಸ್ಮಿಕವಾಗಿ ಅಳಿಸದಂತೆ ಡಿಲೀಟ್ ಬಟನ್ ತೋರಿಸಿ", "allowEdit": "ಹೆಸರು ತಿದ್ದುಪಡಿ ಮೋಡ್", "allowEditDesc": "ವರ್ಗಗಳು, ಪಟ್ಟಿಗಳು ಮತ್ತು ಐಟಂಗಳ ಹೆಸರನ್ನು ಬದಲಿಸಿ", "fixWeirdFiles": "ವಿಚಿತ್ರ ಫೈಲ್‌ಗಳನ್ನು ಸರಿಪಡಿಸಿ", "fixWeirdFilesDesc": "ಪ್ಯಾರಾಗಳಲ್ಲಿನ ಅನಗತ್ಯ ಅಂತರಗಳನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ", "liveNotif": "ಲೈವ್ ನೋಟಿಫಿಕೇಶನ್", "liveNotifDesc": "ನೋಟಿಫಿಕೇಶನ್ ಮತ್ತು ಲಾಕ್‌ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ನಮಾಜ್ ಸಮಯ & ದಿಕ್ರ್ ತೋರಿಸಿ", "notebookUrlTitle": "NotebookLM ಲಿಂಕ್ (ಸಂಶಯ)", "notebookUrlDesc": "ಕಸ್ಟಮ್ ನೋಟ್‌ಬುಕ್ ಲಿಂಕ್ (ಖಾಲಿ ಬಿಟ್ಟರೆ ಡಿಫಾಲ್ಟ್ ಬಳಸುತ್ತದೆ)", "notebookUrlPlaceholder": "ಕಸ್ಟಮ್ ಲಿಂಕ್ ಅಂಟಿಸಿ (ಐಚ್ಛಿಕ)", "clearBtn": "ತೆರವುಗೊಳಿಸಿ", "homeWidgetTitle": "ಹೋಮ್ ಸ್ಕ್ರೀನ್ ವಿಜೆಟ್", "homeWidgetDesc": "ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ನಮಾಜ್ ಸಮಯ ಮತ್ತು ದಿಕ್ರ್ ವಿಜೆಟ್ ಸೇರಿಸಿ", "homeWidgetAddBtn": "ಸೇರಿಸಿ", "restoreDefaults": "ಅಳಿಸಿದ ಡಿಫಾಲ್ಟ್ ಐಟಂಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಿ", "restoreDefaultsDesc": "ನೀವು ಅಳಿಸಿದ ಮೂಲ ಐಟಂಗಳನ್ನು ಮತ್ತೆ ಸಕ್ರಿಯಗೊಳಿಸಿ", "reset": "ರೀಸೆಟ್"}, "id": {"settings": "Pengaturan", "theme": "Tema Gelap", "themeDesc": "Beralih antara mode terang dan gelap OLED", "language": "Bahasa", "languageDesc": "Pilih bahasa aplikasi (15 bahasa)", "uiScale": "Skala UI", "allowDelete": "Izinkan Hapus Item", "allowDeleteDesc": "Tampilkan tombol hapus untuk mencegah penghapusan tak sengaja", "allowEdit": "Aktifkan Mode Edit Nama", "allowEditDesc": "Ubah nama kategori, daftar, dan item di seluruh aplikasi", "fixWeirdFiles": "Rapikan File Bermasalah", "fixWeirdFilesDesc": "Memperbaiki celah aneh di tengah atau akhir baris paragraf", "liveNotif": "Notifikasi Langsung", "liveNotifDesc": "Tampilkan jadwal shalat & dzikir langsung di notifikasi dan layar kunci", "notebookUrlTitle": "URL NotebookLM (Tanya Jawab)", "notebookUrlDesc": "Tautan notebook kustom (kosongkan untuk notebook bawaan)", "notebookUrlPlaceholder": "Tempel tautan notebook kustom (opsional)", "clearBtn": "Hapus", "homeWidgetTitle": "Widget Layar Utama", "homeWidgetDesc": "Tambahkan widget jadwal shalat & dzikir ke layar utama", "homeWidgetAddBtn": "Tambah", "restoreDefaults": "Pulihkan Item Bawaan", "restoreDefaultsDesc": "Aktifkan kembali item bawaan yang pernah dihapus", "reset": "Reset"}, "ms": {"settings": "Tetapan", "theme": "Tema Gelap", "themeDesc": "Tukar antara mod cerah dan gelap OLED", "language": "Bahasa", "languageDesc": "Pilih bahasa aplikasi (15 bahasa)", "uiScale": "Skala UI", "allowDelete": "Benarkan Padam Item", "allowDeleteDesc": "Papar butang padam untuk elak terpadam tanpa sengaja", "allowEdit": "Aktifkan Mod Sunting Nama", "allowEditDesc": "Tukar nama kategori, senarai dan item di seluruh aplikasi", "fixWeirdFiles": "Cantikkan Fail Pelik", "fixWeirdFilesDesc": "Betulkan ruang kosong pelik di tengah atau hujung baris perenggan", "liveNotif": "Pemberitahuan Langsung", "liveNotifDesc": "Papar waktu solat & zikir langsung di pemberitahuan dan skrin kunci", "notebookUrlTitle": "URL NotebookLM (Kemusykilan)", "notebookUrlDesc": "Pautan notebook tersuai (biarkan kosong untuk guna asal)", "notebookUrlPlaceholder": "Tampal pautan notebook tersuai (pilihan)", "clearBtn": "Kosongkan", "homeWidgetTitle": "Widget Skrin Utama", "homeWidgetDesc": "Tambah widget waktu solat & zikir ke skrin utama", "homeWidgetAddBtn": "Tambah", "restoreDefaults": "Pulihkan Item Asal", "restoreDefaultsDesc": "Aktifkan semula item asal yang telah dipadam", "reset": "Tetap Semula"}, "tr": {"settings": "Ayarlar", "theme": "Karanlık Tema", "themeDesc": "Açık ve OLED karanlık mod arasında geçiş yapın", "language": "Dil", "languageDesc": "Uygulama dilini seçin (15 dil)", "uiScale": "Arayüz Ölçeği", "allowDelete": "Öğe Silmeyi Etkinleştir", "allowDeleteDesc": "Yanlışlıkla silmeyi önlemek için silme düğmesini göster", "allowEdit": "İsim Düzenleme Modu", "allowEditDesc": "Kategori, liste ve öğe adlarını değiştirin", "fixWeirdFiles": "Düzensiz Dosyaları Düzelt", "fixWeirdFilesDesc": "Paragraflardaki satır ortası ve sonu boşluklarını giderir", "liveNotif": "Canlı Bildirim", "liveNotifDesc": "Bildirim ve kilit ekranında canlı namaz vakti ve zikir göster", "notebookUrlTitle": "NotebookLM Bağlantısı (Soru)", "notebookUrlDesc": "Özel defter bağlantısı (varsayılan için boş bırakın)", "notebookUrlPlaceholder": "Özel defter bağlantısı yapıştırın (isteğe bağlı)", "clearBtn": "Temizle", "homeWidgetTitle": "Ana Ekran Widget'ı", "homeWidgetDesc": "Ana ekrana namaz vakti ve zikir widget'ı ekleyin", "homeWidgetAddBtn": "Ekle", "restoreDefaults": "Silinen Varsayılanları Geri Yükle", "restoreDefaultsDesc": "Sildiğiniz hazır öğeleri yeniden etkinleştirin", "reset": "Sıfırla"}, "fa": {"settings": "تنظیمات", "theme": "پوسته تیره", "themeDesc": "تغییر بین حالت روشن و تیره OLED", "language": "زبان", "languageDesc": "زبان برنامه را انتخاب کنید (۱۵ زبان)", "uiScale": "مقیاس رابط کاربری", "allowDelete": "فعال‌سازی حذف موارد", "allowDeleteDesc": "نمایش دکمه حذف برای جلوگیری از حذف تصادفی", "allowEdit": "حالت ویرایش نام‌ها", "allowEditDesc": "تغییر نام دسته‌ها، فهرست‌ها و موارد در برنامه", "fixWeirdFiles": "اصلاح فایل‌های نامرتب", "fixWeirdFilesDesc": "رفع فاصله‌های اضافی در میان یا انتهای خطوط پاراگراف", "liveNotif": "اعلان زنده اوقات", "liveNotifDesc": "نمایش زنده اوقات نماز و اذکار در اعلان و صفحه قفل", "notebookUrlTitle": "لینک NotebookLM (پرسش)", "notebookUrlDesc": "لینک دفترچه سفارشی (برای پیش‌فرض خالی بگذارید)", "notebookUrlPlaceholder": "لینک سفارشی را اینجا بچسبانید (اختیاری)", "clearBtn": "پاک کردن", "homeWidgetTitle": "ویجت صفحه اصلی", "homeWidgetDesc": "افزودن ویجت اوقات نماز و اذکار به صفحه اصلی", "homeWidgetAddBtn": "افزودن", "restoreDefaults": "بازیابی موارد پیش‌فرض حذف‌شده", "restoreDefaultsDesc": "فعال‌سازی دوباره موارد اصلی حذف‌شده", "reset": "بازنشانی"}, "fr": {"settings": "Réglages", "theme": "Thème sombre", "themeDesc": "Basculer entre le mode clair et le mode sombre OLED", "language": "Langue", "languageDesc": "Choisissez la langue de l’application (15 langues)", "uiScale": "Échelle de l’interface", "allowDelete": "Activer la suppression", "allowDeleteDesc": "Afficher le bouton supprimer pour éviter les suppressions accidentelles", "allowEdit": "Mode édition des noms", "allowEditDesc": "Renommer les catégories, listes et éléments", "fixWeirdFiles": "Corriger les fichiers irréguliers", "fixWeirdFilesDesc": "Corrige les espaces étranges au milieu ou en fin de ligne", "liveNotif": "Notification en direct", "liveNotifDesc": "Afficher les horaires de prière et dhikrs dans les notifications", "notebookUrlTitle": "URL NotebookLM (Questions)", "notebookUrlDesc": "Lien personnalisé (laisser vide pour le carnet par défaut)", "notebookUrlPlaceholder": "Coller un lien personnalisé (optionnel)", "clearBtn": "Effacer", "homeWidgetTitle": "Widget d’écran d’accueil", "homeWidgetDesc": "Ajouter le widget horaires de prière & dhikr à l’accueil", "homeWidgetAddBtn": "Ajouter", "restoreDefaults": "Restaurer les éléments par défaut", "restoreDefaultsDesc": "Réactiver les éléments d’origine supprimés", "reset": "Réinitialiser"}, "es": {"settings": "Ajustes", "theme": "Tema oscuro", "themeDesc": "Cambiar entre modo claro y oscuro OLED", "language": "Idioma", "languageDesc": "Elige el idioma de la aplicación (15 idiomas)", "uiScale": "Escala de interfaz", "allowDelete": "Permitir eliminar elementos", "allowDeleteDesc": "Mostrar el botón de eliminar para evitar borrados accidentales", "allowEdit": "Modo editar nombres", "allowEditDesc": "Renombrar categorías, listas y elementos", "fixWeirdFiles": "Mejorar archivos irregulares", "fixWeirdFilesDesc": "Corrige espacios extraños en medio o al final de las líneas", "liveNotif": "Notificación en vivo", "liveNotifDesc": "Mostrar horarios de oración y dhikr en notificaciones y pantalla bloqueada", "notebookUrlTitle": "URL de NotebookLM (Dudas)", "notebookUrlDesc": "Enlace personalizado (deja vacío para usar el cuaderno predeterminado)", "notebookUrlPlaceholder": "Pegar enlace personalizado (opcional)", "clearBtn": "Limpiar", "homeWidgetTitle": "Widget de pantalla de inicio", "homeWidgetDesc": "Añadir widget de oración y dhikr a la pantalla de inicio", "homeWidgetAddBtn": "Añadir", "restoreDefaults": "Restaurar elementos predeterminados", "restoreDefaultsDesc": "Reactivar los elementos originales eliminados", "reset": "Restablecer"}, "zh": {"settings": "设置", "theme": "深色主题", "themeDesc": "在浅色与 OLED 深色模式间切换", "language": "语言", "languageDesc": "选择应用语言（15 种语言）", "uiScale": "界面缩放", "allowDelete": "允许删除项目", "allowDeleteDesc": "显示删除按钮以防误删", "allowEdit": "名称编辑模式", "allowEditDesc": "重命名分类、列表和项目", "fixWeirdFiles": "美化异常排版文件", "fixWeirdFilesDesc": "修复段落行中或行尾的多余空隙", "liveNotif": "实时礼拜通知", "liveNotifDesc": "在通知栏与锁屏显示实时礼拜时间与赞念", "notebookUrlTitle": "NotebookLM 链接（答疑）", "notebookUrlDesc": "自定义笔记本链接（留空则使用默认笔记本）", "notebookUrlPlaceholder": "粘贴自定义链接（可选）", "clearBtn": "清除", "homeWidgetTitle": "主屏幕小组件", "homeWidgetDesc": "将礼拜时间与赞念小组件添加到主屏幕", "homeWidgetAddBtn": "添加", "restoreDefaults": "恢复已删默认项目", "restoreDefaultsDesc": "重新启用已删除的内置内容", "reset": "重置"}, "la": {"settings": "Configurationes", "theme": "Thema obscurum", "themeDesc": "Inter modum clarum et obscurum OLED muta", "language": "Lingua", "languageDesc": "Elige linguam applicationis (15 linguae)", "uiScale": "Scala UI", "allowDelete": "Permitte delere res", "allowDeleteDesc": "Ostende puga delendi ad errorem vitandum", "allowEdit": "Modus mutandi nomina", "allowEditDesc": "Nomina categoriarum et rerum muta", "fixWeirdFiles": "Corrigere fasciculos raros", "fixWeirdFilesDesc": "Spatia incommoda in lineis paragraphorum corrigit", "liveNotif": "Notificatio viva", "liveNotifDesc": "Ostende tempora orationum et dhikr in notificatione", "notebookUrlTitle": "Nexus NotebookLM (Dubia)", "notebookUrlDesc": "Nexus proprius (relinque vacuum pro ordinario)", "notebookUrlPlaceholder": "Insere nexum proprium (optional)", "clearBtn": "Purgare", "homeWidgetTitle": "Widget Paginae Primae", "homeWidgetDesc": "Adde widget temporum orationum et dhikr", "homeWidgetAddBtn": "Adde", "restoreDefaults": "Restitue res pristinas", "restoreDefaultsDesc": "Res originales deletas iterum activa", "reset": "Redde"}};
Object.keys(SETTINGS_ALL15_PATCH).forEach(l => {
  DHEEN_EXT_I18N[l] = Object.assign(DHEEN_EXT_I18N[l] || {}, SETTINGS_ALL15_PATCH[l]);
  if (typeof I18N_EXTRA !== 'undefined') {
    I18N_EXTRA[l] = Object.assign(I18N_EXTRA[l] || {}, SETTINGS_ALL15_PATCH[l]);
  }
});

function txExt(key, params) {
  const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'ml';
  const pack = DHEEN_EXT_I18N[lang] || DHEEN_EXT_I18N.en;
  const itTbl = (typeof window !== 'undefined' && window._ISLAMIC_TOOLS_I18N) ? window._ISLAMIC_TOOLS_I18N : null;
  let str = (pack && pack[key])
    || (itTbl && itTbl[lang] && itTbl[lang][key])
    || (DHEEN_EXT_I18N.en && DHEEN_EXT_I18N.en[key])
    || (itTbl && itTbl.en && itTbl.en[key])
    || key;
  if (params && typeof params === 'object') {
    for (const k of Object.keys(params)) {
      str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), String(params[k]));
    }
  }
  return str;
}
window.txExt = txExt;


