/*
 * Language tabs (EN / PL / FA).
 * English lives in the HTML itself; this file holds the Polish and Persian versions.
 * Any element with data-i18n="key" is translated; a missing key falls back to English.
 * Citations in the publication lists are intentionally left in English.
 * The choice is remembered (localStorage) and can be forced with ?lang=pl or ?lang=fa.
 */
(function () {
    'use strict';

    var T = {
        pl: {
            'meta.title': 'Mohammad Reza Eini – Hydrologia | Inżynieria Środowiska',
            'meta.pubsTitle': 'Wszystkie publikacje | Mohammad Reza Eini',

            'hero.eyebrow': 'Hydrologia i odporność klimatyczna',
            'hero.subtitle': 'Adiunkt, doktor inżynierii środowiska | Szkoła Główna Gospodarstwa Wiejskiego w Warszawie',
            'hero.contact': 'Kontakt',
            'hero.cv': 'Pobierz CV',
            'chip.1': 'Modelowanie adaptacji do zmian klimatu',
            'chip.2': 'SWAT, SWAT+ i modelowanie hydrologiczne',
            'chip.3': 'Wielkoskalowe modelowanie hydrologiczne',
            'chip.4': 'Ocena hydrologiczna na podstawie danych satelitarnych',
            'chip.5': 'Teledetekcja i sztuczna inteligencja',

            'nav.about': 'O mnie',
            'nav.research': 'Badania',
            'nav.education': 'Wykształcenie',
            'nav.skills': 'Umiejętności',
            'nav.projects': 'Projekty',
            'nav.selected': 'Wybrane publikacje',
            'nav.full': 'Wszystkie publikacje',
            'nav.teaching': 'Dydaktyka',

            'profile.title': 'Profil',
            'profile.desc': 'Łączę modelowanie procesowe, teledetekcję i metody oparte na danych, aby chronić zasoby wodne.',
            'profile.inst': 'Instytut Inżynierii Środowiska SGGW',
            'profile.city': 'Warszawa, Polska',
            'profile.phd': 'Doktorat z wyróżnieniem',
            'profile.cvLabel': 'Aktualne CV',
            'profile.cvBtn': 'Zobacz i pobierz',

            'about.eyebrow': 'Wprowadzenie',
            'about.title': 'O mnie',
            'about.p1': 'Jestem dr Mohammad Reza Eini, adiunkt w Szkole Głównej Gospodarstwa Wiejskiego w Warszawie (SGGW). Specjalizuję się w inżynierii środowiska i gospodarce zasobami wodnymi. Moja praca jest poświęcona wzmacnianiu globalnego bezpieczeństwa wodnego i zdrowia planety w warunkach zmieniającego się klimatu. Ukończyłem studia inżynierskie na Uniwersytecie w Tebrizie, magisterskie na Uniwersytecie Teherańskim oraz doktorat z wyróżnieniem w SGGW, co daje mi solidne, interdyscyplinarne podstawy w hydrologii, klimatologii i zaawansowanym modelowaniu środowiskowym.',
            'about.p2': 'Moje badania koncentrują się na rozwijaniu odpornego na zmiany klimatu modelowania zasobów wodnych, rolnictwa i ekosystemów poprzez integrację procesowych modeli hydrologicznych, symulacji agrohydrologicznych, teledetekcji oraz metod sztucznej inteligencji i analizy danych. Szczególnie interesuje mnie zwiększanie wiarygodności modeli takich jak SWAT, SWAT+ i SWAT-MODFLOW w ocenie wpływu zmian klimatu na przepływy rzeczne, susze, plony, wilgotność gleby, retencję wody, transport biogenów i usługi ekosystemowe w zlewniach rolniczych i transgranicznych.',
            'about.p3': 'Głównym wątkiem mojej pracy jest rozwój hybrydowych ram modelowania, które łączą fizyczny opis procesów hydrologicznych i rolniczych z uczeniem maszynowym, obserwacjami satelitarnymi i projekcjami klimatycznymi. Ostatnio moje badania objęły również dynamiczne zarządzanie rolnictwem w warunkach zmian klimatu, wielkoskalową ocenę jakości wód, ograniczanie ładunków biogenów, rozwiązania oparte na przyrodzie, dynamikę torfowisk oraz rachunkowość wodną na potrzeby zrównoważonego zarządzania zlewniami.',
            'about.p4': 'Dzięki międzynarodowej współpracy i stażom naukowym w takich instytucjach jak PIK, UFZ, IRPI-CNR i Wolny Uniwersytet Berliński moje badania wspierają podejmowanie decyzji opartych na dowodach w zakresie adaptacji do zmian klimatu, zrównoważonego gospodarowania zasobami wodnymi, odporności rolnictwa i zdrowia planety.',

            'research.eyebrow': 'Obszary badań',
            'research.title': 'Zainteresowania badawcze',
            'pill.1': 'Zaawansowane modelowanie hydrologiczne',
            'pill.2': 'Uczenie maszynowe i modele oparte na danych',
            'pill.3': 'Wpływ zmian klimatu i adaptacja',
            'pill.4': 'Teledetekcja i analiza dużych zbiorów danych',
            'pill.5': 'Zarządzanie wodą i polityka wodna',
            'r.h1': 'Modele procesowe i AI',
            'r.l1': 'Symulacje zlewni z użyciem SWAT i SWAT-MODFLOW, ze szczególnym uwzględnieniem hydrologii obszarów krasowych i torfowisk.',
            'r.l2': 'Metody AI (ANN, SVM) połączone z danymi satelitarnymi do prognozowania susz i powodzi.',
            'r.h2': 'Adaptacja do zmian klimatu',
            'r.l3': 'Ocena zjawisk ekstremalnych i ich wpływu na dostępność wody oraz produktywność upraw.',
            'r.l4': 'Budowanie scenariuszy wspierających zarządzanie adaptacyjne i ograniczanie ryzyka.',
            'r.h3': 'Gospodarka wodna',
            'r.l5': 'Rachunkowość wodna w skali zlewni i ramy polityki dla zrównoważonej alokacji wody.',
            'r.l6': 'Społeczno-ekonomiczne spojrzenie na źródła utrzymania na obszarach wiejskich, usługi ekosystemowe i bezpieczeństwo żywnościowe.',
            'r.h4': 'Teledetekcja i polityka',
            'r.l7': 'Satelitarne dane o opadach, wilgotności gleby i ewapotranspiracji do doprecyzowania bilansu wodnego.',
            'r.l8': 'Współtworzenie z interesariuszami narzędzi naukowych wspierających adaptację do zmian klimatu.',

            'edu.eyebrow': 'Ścieżka akademicka',
            'edu.title': 'Wykształcenie',
            'edu.phd.title': 'Doktorat (z wyróżnieniem) – inżynieria środowiska, górnictwo i energetyka',
            'edu.phd.where': 'Szkoła Główna Gospodarstwa Wiejskiego w Warszawie – SGGW (paź. 2020 – wrz. 2024)',
            'edu.phd.thesis': 'Rozprawa: Zwiększanie dokładności modeli procesowych i opartych na danych w prognozowaniu susz.',
            'edu.msc.title': 'Studia magisterskie – inżynieria zasobów wodnych',
            'edu.msc.where': 'Uniwersytet Teherański – Kolegium Aburaihan (paź. 2015 – wrz. 2017)',
            'edu.msc.thesis': 'Praca magisterska: Opracowanie kompleksowego modelu zlewni krasowej do szacowania składowych bilansu wodnego.',
            'edu.bsc.title': 'Studia inżynierskie – inżynieria wodna',
            'edu.bsc.where': 'Uniwersytet w Tebrizie (paź. 2011 – cze. 2015)',

            'skills.eyebrow': 'Warsztat',
            'skills.title': 'Umiejętności techniczne',
            's1.h': 'Modelowanie',
            's1.p': 'Procesowe i oparte na danych modele hydrologiczne',
            's2.h': 'Programowanie',
            's3.h': 'Oprogramowanie',
            's4.h': 'Pisanie naukowe',
            's4.p': 'Recenzowane artykuły i projekty badawcze',
            's5.h': 'Dane',
            's5.p': 'Gromadzenie, czyszczenie i zarządzanie złożonymi zbiorami danych',

            'fel.eyebrow': 'Współpraca międzynarodowa',
            'fel.title': 'Staże naukowe',
            'fel.1': 'Instytut Badawczy Ochrony Geohydrologicznej IRPI-CNR, Perugia, Włochy (wiosna/lato 2022)',
            'fel.2': 'Poczdamski Instytut Badań nad Wpływem Klimatu – PIK, Poczdam, Niemcy (wiosna/lato 2023)',
            'fel.3': 'Wolny Uniwersytet Berliński – FUB, Berlin, Niemcy (lato 2025)',
            'fel.4': 'Centrum Badań Środowiskowych im. Helmholtza – UFZ, Lipsk, Niemcy (jesień 2023 – jesień 2025)',

            'proj.eyebrow': 'Projekty w toku',
            'proj.title': 'Projekty',
            'proj.current': 'Obecne',
            'proj.previous': 'Zakończone',
            'proj.link': 'Strona projektu',
            'proj.1': 'NORDBALT-ECOSAFE: Ograniczanie ładunków biogenów w bezpiecznych granicach ekologicznych dla regionu nordycko-bałtyckiego – Horyzont Europa',
            'proj.2': 'Zintegrowane zarządzanie wodami na Litwie (LIFE22-IPE-LT-LIFE SIP Vanduo) – CINEA',
            'proj.3': 'Adaptacyjna rachunkowość wodna na rzecz zrównoważonego zarządzania transgranicznymi zlewniami Europy Środkowej (AWA)',
            'proj.4': 'DryAPS: Modelowanie hybrydowe łączące AI, modele procesowe i dane satelitarne',
            'proj.5': 'Zintegrowane modelowanie hydrologicznych i rolniczych aspektów susz w dorzeczu Odry w warunkach zmieniającego się klimatu (2020–2024)',

            'teach.eyebrow': 'Dydaktyka',
            'teach.title': 'Doświadczenie dydaktyczne',
            'teach.1': '<strong>Szkoła Główna Gospodarstwa Wiejskiego w Warszawie</strong> (od 2020): Zmiany klimatu a zasoby wodne; Modelowanie hydrologiczne terenów zurbanizowanych; Metody nauki o danych; Modelowanie hydrologiczne',
            'teach.2': '<strong>Uniwersytet Ale-Taha, Teheran, Iran</strong> (2017–2020): Zaawansowana hydrologia inżynierska, Modele matematyczne w hydrologii, Hydrologia wód podziemnych, Hydrologia stosowana',

            'pubs.eyebrow': 'Wybrane prace',
            'pubs.title': 'Wybrane publikacje',
            'pubs.note': 'Najnowsze wybrane prace spośród ponad 36 recenzowanych artykułów.',
            'pubs.all': 'Zobacz pełną listę publikacji',

            'season.label': 'Pora roku na ilustracji',
            'season.spring': 'Wiosna',
            'season.summer': 'Lato',
            'season.autumn': 'Jesień',
            'season.winter': 'Zima',
            'season.pause': 'Zatrzymaj animację',
            'season.play': 'Odtwórz animację',

            'fp.role': 'Adiunkt, SGGW',
            'fp.back': '← Powrót do strony głównej',
            'fp.eyebrow': 'Dorobek naukowy',
            'fp.h1': 'Pełna lista publikacji',
            'fp.note': 'Artykuły opublikowane, przyjęte do druku i w recenzji.',
            'fp.published': 'Artykuły opublikowane i przyjęte do druku',
            'fp.review': 'Manuskrypty w recenzji',
            'fp.home': 'Strona główna'
        },

        fa: {
            'meta.title': 'محمدرضا عینی – هیدرولوژی | مهندسی محیط زیست',
            'meta.pubsTitle': 'فهرست کامل مقالات | محمدرضا عینی',

            'hero.eyebrow': 'هیدرولوژی و تاب‌آوری اقلیمی',
            'hero.name': 'محمدرضا عینی',
            'hero.subtitle': 'استادیار، دکتری مهندسی محیط زیست | دانشگاه علوم زیستی ورشو (SGGW)',
            'hero.contact': 'تماس',
            'hero.cv': 'دریافت رزومه',
            'chip.1': 'مدل‌سازی سازگاری با تغییر اقلیم',
            'chip.2': 'SWAT، SWAT+ و مدل‌سازی هیدرولوژیکی',
            'chip.3': 'مدل‌سازی هیدرولوژیکی در مقیاس بزرگ',
            'chip.4': 'ارزیابی‌های هیدرولوژیکی مبتنی بر ماهواره',
            'chip.5': 'سنجش از دور و هوش مصنوعی',

            'nav.about': 'درباره من',
            'nav.research': 'پژوهش',
            'nav.education': 'تحصیلات',
            'nav.skills': 'مهارت‌ها',
            'nav.projects': 'پروژه‌ها',
            'nav.selected': 'مقالات منتخب',
            'nav.full': 'فهرست کامل مقالات',
            'nav.teaching': 'تدریس',

            'profile.title': 'نمایه',
            'profile.desc': 'تلفیق مدل‌سازی فرآیندمحور، سنجش از دور و روش‌های داده‌محور برای حفاظت از منابع آب.',
            'profile.inst': 'مؤسسه مهندسی محیط زیست SGGW',
            'profile.city': 'ورشو، لهستان',
            'profile.phd': 'دکتری با درجه ممتاز',
            'profile.cvLabel': 'آخرین رزومه',
            'profile.cvBtn': 'مشاهده و دریافت',

            'about.eyebrow': 'مرور کلی',
            'about.title': 'درباره من',
            'about.p1': 'من دکتر محمدرضا عینی، استادیار دانشگاه علوم زیستی ورشو (SGGW) با تخصص در مهندسی محیط زیست و منابع آب هستم. فعالیت حرفه‌ای من به ارتقای امنیت آبی جهانی و سلامت سیاره در شرایط تغییر اقلیم اختصاص دارد. کارشناسی خود را از دانشگاه تبریز، کارشناسی ارشد را از دانشگاه تهران و دکتری را با درجه ممتاز از SGGW دریافت کرده‌ام؛ پیشینه‌ای که پایه‌ای میان‌رشته‌ای و استوار در هیدرولوژی، علوم اقلیم و مدل‌سازی پیشرفته محیط زیستی برایم فراهم کرده است.',
            'about.p2': 'پژوهش‌های من بر توسعه مدل‌سازی تاب‌آور در برابر تغییر اقلیم برای آب، کشاورزی و اکوسیستم‌ها از طریق تلفیق مدل‌های هیدرولوژیکی فرآیندمحور، شبیه‌سازی‌های آگروهیدرولوژیکی، سنجش از دور و روش‌های هوش مصنوعی و داده‌محور متمرکز است. به‌طور ویژه به بهبود قابلیت اطمینان مدل‌هایی مانند SWAT، SWAT+ و SWAT-MODFLOW برای ارزیابی اثرات تغییر اقلیم بر جریان رودخانه، خشکسالی، عملکرد محصول، رطوبت خاک، ذخیره آب، انتقال مواد مغذی و خدمات اکوسیستمی در حوضه‌های کشاورزی و فرامرزی علاقه‌مندم.',
            'about.p3': 'محور اصلی کار من توسعه چارچوب‌های مدل‌سازی ترکیبی است که بازنمایی فیزیکی فرآیندهای هیدرولوژیکی و کشاورزی را با یادگیری ماشین، مشاهدات ماهواره‌ای و پیش‌نگری‌های اقلیمی تلفیق می‌کند. پژوهش‌های اخیر من به مدیریت پویای کشاورزی در شرایط تغییر اقلیم، ارزیابی کیفیت آب در مقیاس بزرگ، کاهش بار مواد مغذی، راهکارهای طبیعت‌محور، پویایی تورب‌زارها و حسابداری آب برای مدیریت پایدار حوضه گسترش یافته است.',
            'about.p4': 'از طریق همکاری‌ها و فرصت‌های پژوهشی بین‌المللی با مؤسساتی مانند PIK، UFZ، IRPI-CNR و دانشگاه آزاد برلین، پژوهش‌های من در پی پشتیبانی از تصمیم‌گیری مبتنی بر شواهد برای سازگاری با تغییر اقلیم، مدیریت پایدار منابع آب، تاب‌آوری کشاورزی و سلامت سیاره است.',

            'research.eyebrow': 'حوزه‌های تمرکز',
            'research.title': 'علایق پژوهشی',
            'pill.1': 'مدل‌سازی پیشرفته هیدرولوژیکی',
            'pill.2': 'یادگیری ماشین و مدل‌های داده‌محور',
            'pill.3': 'اثرات تغییر اقلیم و سازگاری',
            'pill.4': 'سنجش از دور و تحلیل کلان‌داده',
            'pill.5': 'حکمرانی آب و مشارکت در سیاست‌گذاری',
            'r.h1': 'مدل‌های فرآیندمحور و هوش مصنوعی',
            'r.l1': 'شبیه‌سازی حوضه‌های آبریز با SWAT و SWAT-MODFLOW با تأکید بر هیدرولوژی مناطق کارستی و تورب‌زارها.',
            'r.l2': 'روش‌های هوش مصنوعی (ANN، SVM) در تلفیق با داده‌های ماهواره‌ای برای پیش‌بینی خشکسالی و سیلاب.',
            'r.h2': 'سازگاری با تغییر اقلیم',
            'r.l3': 'ارزیابی رویدادهای حدی و اثر آن‌ها بر دسترسی به آب و بهره‌وری محصولات.',
            'r.l4': 'سناریوسازی برای هدایت مدیریت تطبیقی و کاهش ریسک.',
            'r.h3': 'مدیریت آب',
            'r.l5': 'حسابداری آب در مقیاس حوضه و چارچوب‌های سیاستی برای تخصیص پایدار.',
            'r.l6': 'نگاه اجتماعی-اقتصادی به معیشت روستایی، خدمات اکوسیستمی و امنیت غذایی.',
            'r.h4': 'سنجش از دور و سیاست‌گذاری',
            'r.l7': 'بارش، رطوبت خاک و تبخیر-تعرق ماهواره‌ای برای بهبود برآورد بیلان آب.',
            'r.l8': 'طراحی مشارکتی ابزارهای علمی با ذی‌نفعان برای سازگاری با تغییر اقلیم.',

            'edu.eyebrow': 'مسیر تحصیلی',
            'edu.title': 'تحصیلات',
            'edu.phd.title': 'دکتری (با درجه ممتاز) مهندسی محیط زیست، معدن و انرژی',
            'edu.phd.where': 'دانشگاه علوم زیستی ورشو – SGGW (اکتبر ۲۰۲۰ – سپتامبر ۲۰۲۴)',
            'edu.phd.thesis': 'رساله: افزایش دقت مدل‌های فرآیندمحور و داده‌محور در پیش‌بینی خشکسالی.',
            'edu.msc.title': 'کارشناسی ارشد مهندسی منابع آب',
            'edu.msc.where': 'دانشگاه تهران – پردیس ابوریحان (اکتبر ۲۰۱۵ – سپتامبر ۲۰۱۷)',
            'edu.msc.thesis': 'پایان‌نامه: توسعه مدل جامع حوضه آبریز کارستی برای برآورد مؤلفه‌های بیلان آب.',
            'edu.bsc.title': 'کارشناسی مهندسی آب',
            'edu.bsc.where': 'دانشگاه تبریز (اکتبر ۲۰۱۱ – ژوئن ۲۰۱۵)',

            'skills.eyebrow': 'جعبه‌ابزار',
            'skills.title': 'مهارت‌های فنی',
            's1.h': 'مدل‌سازی',
            's1.p': 'مدل‌های هیدرولوژیکی فرآیندمحور و داده‌محور',
            's2.h': 'برنامه‌نویسی',
            's3.h': 'نرم‌افزارها',
            's4.h': 'نگارش علمی',
            's4.p': 'مقالات داوری‌شده و پروژه‌های پژوهشی',
            's5.h': 'داده',
            's5.p': 'گردآوری، پاک‌سازی و مدیریت مجموعه‌داده‌های پیچیده',

            'fel.eyebrow': 'فعالیت بین‌المللی',
            'fel.title': 'فرصت‌های پژوهشی',
            'fel.1': 'مؤسسه پژوهشی حفاظت زمین‌-آب‌شناختی، IRPI-CNR، پروجا، ایتالیا (بهار/تابستان ۲۰۲۲)',
            'fel.2': 'مؤسسه پژوهش اثرات اقلیمی پوتسدام – PIK، پوتسدام، آلمان (بهار/تابستان ۲۰۲۳)',
            'fel.3': 'دانشگاه آزاد برلین – FUB، برلین، آلمان (تابستان ۲۰۲۵)',
            'fel.4': 'مرکز پژوهش‌های محیط زیستی هلمهولتز – UFZ، لایپزیگ، آلمان (پاییز ۲۰۲۳ – پاییز ۲۰۲۵)',

            'proj.eyebrow': 'اثرگذاری در عمل',
            'proj.title': 'پروژه‌ها',
            'proj.current': 'جاری',
            'proj.previous': 'پیشین',
            'proj.link': 'پیوند پروژه',
            'proj.1': 'NORDBALT-ECOSAFE: کاهش بار مواد مغذی در محدوده‌های ایمن اکولوژیک برای منطقه نوردیک-بالتیک – برنامه افق اروپا',
            'proj.2': 'مدیریت یکپارچه آب در لیتوانی (LIFE22-IPE-LT-LIFE SIP Vanduo) – CINEA',
            'proj.3': 'حسابداری تطبیقی آب برای مدیریت پایدار حوضه‌های رودخانه‌ای فرامرزی اروپای مرکزی (AWA)',
            'proj.4': 'DryAPS: مدل‌سازی ترکیبی با هوش مصنوعی، مدل‌های فرآیندمحور و ماهواره‌ها',
            'proj.5': 'مدل‌سازی یکپارچه جنبه‌های هیدرولوژیکی و کشاورزی خشکسالی در حوضه رودخانه اودر در شرایط تغییر اقلیم (۲۰۲۰–۲۰۲۴)',

            'teach.eyebrow': 'آموزش',
            'teach.title': 'سوابق تدریس',
            'teach.1': '<strong>دانشگاه علوم زیستی ورشو</strong> (۲۰۲۰ تاکنون): تغییر اقلیم و منابع آب؛ مدل‌سازی هیدرولوژی شهری؛ روش‌های علم داده؛ مدل‌سازی هیدرولوژیکی',
            'teach.2': '<strong>دانشگاه آل‌طه، تهران، ایران</strong> (۲۰۱۷–۲۰۲۰): هیدرولوژی مهندسی پیشرفته، مدل‌های ریاضی در هیدرولوژی، هیدرولوژی آب‌های زیرزمینی، هیدرولوژی کاربردی',

            'pubs.eyebrow': 'آثار منتخب',
            'pubs.title': 'مقالات منتخب',
            'pubs.note': 'گزیده‌ای از تازه‌ترین آثار از میان بیش از ۳۶ مقاله داوری‌شده.',
            'pubs.all': 'مشاهده فهرست کامل مقالات',

            'season.label': 'فصل نمایش‌داده‌شده در منظره',
            'season.spring': 'بهار',
            'season.summer': 'تابستان',
            'season.autumn': 'پاییز',
            'season.winter': 'زمستان',
            'season.pause': 'توقف پویانمایی',
            'season.play': 'پخش پویانمایی',

            'fp.role': 'استادیار، SGGW',
            'fp.back': '→ بازگشت به صفحه اصلی',
            'fp.eyebrow': 'دستاوردهای علمی',
            'fp.h1': 'فهرست کامل مقالات',
            'fp.note': 'مقالات منتشرشده، پذیرفته‌شده و در دست داوری.',
            'fp.published': 'مقالات منتشرشده و پذیرفته‌شده',
            'fp.review': 'مقالات در دست داوری',
            'fp.home': 'صفحه اصلی'
        }
    };

    var SUPPORTED = ['en', 'pl', 'fa'];
    var originals = new WeakMap();

    function initialLang() {
        var fromUrl = new URLSearchParams(window.location.search).get('lang');
        if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
        try {
            var saved = window.localStorage.getItem('lang');
            if (SUPPORTED.indexOf(saved) !== -1) return saved;
        } catch (e) { /* storage blocked: fall back to English */ }
        return 'en';
    }

    function apply(lang) {
        var dict = T[lang] || {};
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            if (!originals.has(el)) originals.set(el, el.innerHTML);
            var value = dict[el.getAttribute('data-i18n')];
            el.innerHTML = (lang !== 'en' && value != null) ? value : originals.get(el);
        });

        var root = document.documentElement;
        root.lang = lang;
        root.dir = lang === 'fa' ? 'rtl' : 'ltr';

        document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
        });

        try { window.localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
            btn.addEventListener('click', function () { apply(btn.getAttribute('data-lang')); });
        });
        apply(initialLang());
    });
})();
