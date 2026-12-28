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
            'about.p1': 'Jestem adiunktem w Szkole Głównej Gospodarstwa Wiejskiego w Warszawie (SGGW). Zajmuję się hydrologią, zasobami wodnymi i modelowaniem środowiskowym. Doktorat z wyróżnieniem uzyskałem w SGGW, studia magisterskie ukończyłem na Uniwersytecie Teherańskim, a inżynierskie na Uniwersytecie w Tebrizie. Odbyłem staże naukowe w PIK, UFZ, IRPI-CNR i na Wolnym Uniwersytecie Berlińskim.',
            'about.p2': 'Łączę modele procesowe (SWAT, SWAT+, SWAT-MODFLOW) z uczeniem maszynowym, obserwacjami satelitarnymi i projekcjami klimatycznymi, aby zrozumieć, jak zmiany klimatu wpływają na przepływy rzeczne, susze, wilgotność gleby, transport biogenów i plony w zlewniach rolniczych i transgranicznych. Moje ostatnie prace dotyczą dynamicznego zarządzania rolnictwem, retencji wody opartej na przyrodzie, dynamiki torfowisk i rachunkowości wodnej, z myślą o praktycznych decyzjach dotyczących adaptacji i gospodarowania w zlewniach.',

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
            's1.h': 'Modele procesowe',
            's2.h': 'Modele oparte na danych',
            's3.h': 'Dane klimatyczne i satelitarne',
            's4.h': 'Susze i ekstrema',
            's5.h': 'Programowanie',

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

            'nav.software': 'Oprogramowanie',
            'find.eyebrow': 'Co wynika z badań',
            'find.title': 'Najważniejsze wyniki',
            'f1.h': 'Stałe kalendarze upraw zniekształcają ocenę skutków zmian klimatu',
            'f1.c': 'SWAT+ z regułowym zarządzaniem polami, jedna zlewnia w Niemczech, trzy scenariusze klimatu na koniec stulecia',
            'f1.a': 'Plon kukurydzy na kiszonkę: reguły dynamiczne wobec stałego kalendarza',
            'f1.av': '+28 do +48%',
            'f1.b': 'Azotany w spływie pod pszenicą ozimą: reguły dynamiczne wobec okresu bazowego',
            'f1.bv': '−49 do −87%',
            'f2.h': 'Retencja ogranicza ryzyko powodzi bardziej niż ryzyko suszy',
            'f2.c': 'Zestawy działań retencyjnych opracowane z interesariuszami w pięciu europejskich zlewniach rolniczych, SWAT+',
            'f2.a': 'Kulminacje wezbrań i odpływ zanieczyszczeń',
            'f2.av': 'Spadek we wszystkich pięciu',
            'f2.b': 'Przepływy niskie i czas trwania suszy',
            'f2.bv': 'Ograniczona poprawa',
            'f3.h': 'Projekcje wskazują na nasilenie ulewnych opadów w dorzeczach Wisły i Odry',
            'f3.c': 'Projekcje EURO-CORDEX na lata 2006–2100, scenariusz wysokich emisji RCP8.5',
            'f3.a': 'Dni z silnym opadem oraz maksymalny opad 1- i 5-dniowy',
            'f3.av': 'Istotny wzrost',
            'f3.b': 'Długość okresów suchych i mokrych',
            'f3.bv': 'Niepewna',
            'f4.h': 'Wskaźniki suszy zwiększają wiarygodność regionalnych modeli plonów',
            'f4.c': 'Pszenica i burak cukrowy w województwach Polski, model statystyczny ABSOLUT',
            'f4.a': 'Pszenica: dane pogodowe i wskaźniki suszy',
            'f4.av': 'Lepiej niż sama pogoda',
            'f4.b': 'Burak cukrowy: sam wskaźnik wilgotności gleby',
            'f4.bv': 'Lepiej niż z danymi pogodowymi',
            's2.p': 'Sieci neuronowe, maszyny wektorów nośnych, statystyczne modele plonów',
            's3.p': 'EURO-CORDEX, PERSIANN, satelitarna wilgotność gleby, reanalizy',
            's6.h': 'GIS',
            'map.eyebrow': 'Geografia',
            'map.title': 'Gdzie pracuję',
            'map.note': 'Obszary badań, staże naukowe i miejsca realizacji projektów. Wybierz punkt, aby zobaczyć szczegóły.',
            'map.europe': 'Europa Środkowa i kraje bałtyckie',
            'map.iranCap': 'Iran',
            'map.kStudy': 'Obszar badań (liczba artykułów)',
            'map.kStay': 'Staż naukowy',
            'map.kProject': 'Miejsce projektu',
            'map.kHome': 'Macierzysta uczelnia',
            'map.poland': 'Polska i Europa Środkowa',
            'map.biebrza': 'Dolina Biebrzy, Polska',
            'map.karkheh': 'Dorzecze Karche, Iran',
            'map.dez': 'Dorzecze Dez, Iran',
            'map.maharlu': 'Zlewnia jeziora Maharlu, Iran',
            'map.nwiran': 'Północno-zachodni Iran',
            'map.iran': 'Iran, pozostałe badania',
            'map.warsaw': 'Warszawa',
            'map.berlin': 'Berlin i Poczdam',
            'map.leipzig': 'Lipsk',
            'map.perugia': 'Perugia',
            'map.lithuania': 'Litwa',
            'map.papers': 'Artykuły: {n}',
            'map.show': 'Pokaż na liście',
            'map.warsaw.d': 'Szkoła Główna Gospodarstwa Wiejskiego w Warszawie (SGGW), od 2020',
            'map.berlin.d': 'PIK, Poczdam (wiosna/lato 2023) · Wolny Uniwersytet Berliński (lato 2025)',
            'map.leipzig.d': 'Centrum Badań Środowiskowych im. Helmholtza – UFZ (jesień 2023 – jesień 2025)',
            'map.perugia.d': 'IRPI-CNR (wiosna/lato 2022)',
            'map.lithuania.d': 'Zintegrowane zarządzanie wodami na Litwie (LIFE SIP Vanduo)',
            'sw.eyebrow': 'Otwarte oprogramowanie',
            'sw.title': 'Oprogramowanie',
            'sw.site': 'Strona',
            'sw.1': 'Pakiet R i aplikacja Shiny do symulacji terminów siewu, dojrzewania i zbioru upraw na podstawie dobowej temperatury, dla klimatu historycznego i przyszłego.',
            'sw.2': 'Pakiet R do regionalnego modelowania plonów na podstawie miesięcznych danych pogodowych, z uwzględnieniem łącznego wpływu upału i suszy oraz walidacji chronologicznej.',
            'sw.3': 'Samodzielny pakiet dla systemu Windows do przygotowania, sprawdzania, kalibracji i oceny modeli SWAT+ z ustalonymi wersjami pakietów R.',
            'pt.years': 'Liczba artykułów w roku; wybierz rok, aby filtrować',
            'pt.search': 'Szukaj tytułu, autora lub czasopisma',
            'pt.topics': 'Tematy',
            'pt.models': 'SWAT i modele procesowe',
            'pt.drought': 'Susze i niżówki',
            'pt.climate': 'Zmiany klimatu i ekstrema',
            'pt.crops': 'Uprawy i rolnictwo',
            'pt.satellite': 'Dane satelitarne i siatkowe',
            'pt.water': 'Gospodarka wodna',
            'pt.peat': 'Torfowiska i kras',
            'pt.reset': 'Wyczyść filtry',
            'pt.all': 'Pobierz wszystkie (BibTeX)',
            'pt.copy': 'Kopiuj BibTeX',
            'pt.copied': 'Skopiowano',
            'pt.failed': 'Nie udało się skopiować',
            'pt.count': 'Artykuły: {n} z {total}',
            'pt.none': 'Brak pasujących artykułów',

            'pubs.eyebrow': 'Wybrane prace',
            'pubs.title': 'Wybrane publikacje',
            'pubs.note': 'Najnowsze wybrane prace spośród 35 publikacji w czasopismach.',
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
            'chip.2': 'SWAT، SWAT+‎ و مدل‌سازی هیدرولوژیکی',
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
            'about.p1': 'استادیار دانشگاه علوم زیستی ورشو (SGGW) هستم و در زمینه هیدرولوژی، منابع آب و مدل‌سازی محیط زیستی کار می‌کنم. دکتری را با درجه ممتاز از SGGW، کارشناسی ارشد را از دانشگاه تهران و کارشناسی را از دانشگاه تبریز گرفته‌ام و در PIK، UFZ، IRPI-CNR و دانشگاه آزاد برلین فرصت پژوهشی گذرانده‌ام.',
            'about.p2': 'مدل‌های فرآیندمحور (SWAT، SWAT+‎ و SWAT-MODFLOW) را با یادگیری ماشین، مشاهدات ماهواره‌ای و پیش‌نگری‌های اقلیمی ترکیب می‌کنم تا روشن شود تغییر اقلیم جریان رودخانه، خشکسالی، رطوبت خاک، انتقال مواد مغذی و عملکرد محصول را در حوضه‌های کشاورزی و فرامرزی چگونه تغییر می‌دهد. کارهای اخیرم به مدیریت پویای کشاورزی، نگهداشت طبیعت‌محور آب، پویایی تورب‌زارها و حسابداری آب می‌پردازد و هدف آن پشتیبانی از تصمیم‌های عملی در سازگاری و مدیریت حوضه است.',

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
            's1.h': 'مدل‌های فرآیندمحور',
            's2.h': 'مدل‌های داده‌محور',
            's3.h': 'داده‌های اقلیمی و ماهواره‌ای',
            's4.h': 'خشکسالی و رویدادهای حدی',
            's5.h': 'برنامه‌نویسی',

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

            'nav.software': 'نرم‌افزار',
            'find.eyebrow': 'پژوهش‌ها چه نشان می‌دهند',
            'find.title': 'یافته‌های کلیدی',
            'f1.h': 'تقویم زراعی ثابت برآورد اثرات اقلیم را منحرف می‌کند',
            'f1.c': 'مدل SWAT+‎ با مدیریت قاعده‌محور مزرعه، یک حوضه در آلمان، سه اقلیم پایان قرن',
            'f1.a': 'عملکرد ذرت سیلویی، قواعد پویا نسبت به تقویم ثابت',
            'f1.av': '۲۸ تا ۴۸ درصد بیشتر',
            'f1.b': 'نیترات رواناب در گندم زمستانه، قواعد پویا نسبت به دوره پایه',
            'f1.bv': '۴۹ تا ۸۷ درصد کمتر',
            'f2.h': 'نگهداشت آب خطر سیلاب را بیش از خطر خشکسالی کم می‌کند',
            'f2.c': 'بسته‌های نگهداشت آب طراحی‌شده با ذی‌نفعان در پنج حوضه کشاورزی اروپا، SWAT+‎',
            'f2.a': 'اوج سیلاب و خروج آلاینده‌ها',
            'f2.av': 'کاهش در هر پنج حوضه',
            'f2.b': 'جریان‌های کم و مدت خشکسالی',
            'f2.bv': 'بهبود محدود',
            'f3.h': 'پیش‌نگری‌ها از تشدید بارش‌های سنگین در حوضه‌های ویستولا و اودر خبر می‌دهند',
            'f3.c': 'پیش‌نگری‌های EURO-CORDEX برای ۲۰۰۶ تا ۲۱۰۰ در سناریوی پرانتشار RCP8.5',
            'f3.a': 'روزهای بارش سنگین و بیشینه بارش یک‌روزه و پنج‌روزه',
            'f3.av': 'افزایش معنادار',
            'f3.b': 'طول دوره‌های خشک و تر',
            'f3.bv': 'نامطمئن',
            'f4.h': 'شاخص‌های خشکسالی مدل‌های منطقه‌ای عملکرد محصول را قابل‌اعتمادتر می‌کنند',
            'f4.c': 'گندم و چغندرقند در استان‌های لهستان، مدل آماری ABSOLUT',
            'f4.a': 'گندم: داده هواشناسی همراه با شاخص خشکسالی',
            'f4.av': 'بهتر از داده هواشناسی تنها',
            'f4.b': 'چغندرقند: شاخص رطوبت خاک به‌تنهایی',
            'f4.bv': 'بهتر از ترکیب با داده هواشناسی',
            's2.p': 'شبکه عصبی، ماشین بردار پشتیبان، مدل‌های آماری عملکرد محصول',
            's3.p': 'EURO-CORDEX، PERSIANN، رطوبت خاک ماهواره‌ای، بازتحلیل‌ها',
            's6.h': 'سامانه اطلاعات جغرافیایی',
            'map.eyebrow': 'جغرافیا',
            'map.title': 'محل پژوهش‌های من',
            'map.note': 'مناطق مطالعه، فرصت‌های پژوهشی و محل پروژه‌ها. برای جزئیات یک نقطه را انتخاب کنید.',
            'map.europe': 'اروپای مرکزی و بالتیک',
            'map.iranCap': 'ایران',
            'map.kStudy': 'منطقه مطالعه (تعداد مقاله)',
            'map.kStay': 'فرصت پژوهشی',
            'map.kProject': 'محل پروژه',
            'map.kHome': 'دانشگاه محل کار',
            'map.poland': 'لهستان و اروپای مرکزی',
            'map.biebrza': 'دره بیبژا، لهستان',
            'map.karkheh': 'حوضه کرخه، ایران',
            'map.dez': 'حوضه دز، ایران',
            'map.maharlu': 'حوضه مهارلو، ایران',
            'map.nwiran': 'شمال‌غرب ایران',
            'map.iran': 'ایران، سایر مطالعات',
            'map.warsaw': 'ورشو',
            'map.berlin': 'برلین و پوتسدام',
            'map.leipzig': 'لایپزیگ',
            'map.perugia': 'پروجا',
            'map.lithuania': 'لیتوانی',
            'map.papers': '{n} مقاله',
            'map.show': 'نمایش در فهرست',
            'map.warsaw.d': 'دانشگاه علوم زیستی ورشو (SGGW)، از ۲۰۲۰',
            'map.berlin.d': 'مؤسسه PIK، پوتسدام (بهار/تابستان ۲۰۲۳) · دانشگاه آزاد برلین (تابستان ۲۰۲۵)',
            'map.leipzig.d': 'مرکز پژوهش‌های محیط زیستی هلمهولتز، UFZ (پاییز ۲۰۲۳ تا پاییز ۲۰۲۵)',
            'map.perugia.d': 'مؤسسه IRPI-CNR (بهار/تابستان ۲۰۲۲)',
            'map.lithuania.d': 'مدیریت یکپارچه آب در لیتوانی (LIFE SIP Vanduo)',
            'sw.eyebrow': 'متن‌باز',
            'sw.title': 'نرم‌افزار',
            'sw.site': 'وب‌سایت',
            'sw.1': 'بسته R و برنامه Shiny برای شبیه‌سازی تاریخ کاشت، رسیدگی و برداشت محصول از دمای روزانه، در اقلیم گذشته و آینده.',
            'sw.2': 'بسته R برای مدل‌سازی منطقه‌ای عملکرد محصول از داده‌های ماهانه هواشناسی، همراه با اثر هم‌زمان گرما و خشکی و اعتبارسنجی زمانی.',
            'sw.3': 'مجموعه مستقل ویندوز برای آماده‌سازی، بررسی، واسنجی و ارزیابی مدل‌های SWAT+‎ با نسخه‌های ثابت بسته‌های R.',
            'pt.years': 'تعداد مقاله در هر سال؛ برای فیلتر، سال را انتخاب کنید',
            'pt.search': 'جست‌وجوی عنوان، نویسنده یا مجله',
            'pt.topics': 'موضوع‌ها',
            'pt.models': 'SWAT و مدل‌های فرآیندمحور',
            'pt.drought': 'خشکسالی و کم‌آبی رودخانه',
            'pt.climate': 'تغییر اقلیم و رویدادهای حدی',
            'pt.crops': 'محصولات و کشاورزی',
            'pt.satellite': 'داده‌های ماهواره‌ای و شبکه‌ای',
            'pt.water': 'مدیریت آب',
            'pt.peat': 'تورب‌زار و کارست',
            'pt.reset': 'پاک کردن فیلترها',
            'pt.all': 'دریافت همه (BibTeX)',
            'pt.copy': 'کپی BibTeX',
            'pt.copied': 'کپی شد',
            'pt.failed': 'کپی نشد',
            'pt.count': '{n} مقاله از {total}',
            'pt.none': 'مقاله‌ای پیدا نشد',

            'pubs.eyebrow': 'آثار منتخب',
            'pubs.title': 'مقالات منتخب',
            'pubs.note': 'گزیده‌ای از تازه‌ترین آثار از میان ۳۵ مقاله منتشرشده در مجلات.',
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
    var attrOriginals = new WeakMap();

    // Lets other scripts look up a string; empty in English, where the caller's own text is used
    window.siteText = function (key) { return (T[document.documentElement.lang] || {})[key]; };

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

        // data-i18n-attr="attribute:key,attribute:key" translates attributes such as placeholder
        document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
            if (!attrOriginals.has(el)) attrOriginals.set(el, {});
            var saved = attrOriginals.get(el);
            el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
                var name = pair.split(':')[0], value = dict[pair.split(':')[1]];
                if (!(name in saved)) saved[name] = el.getAttribute(name);
                el.setAttribute(name, value != null ? value : saved[name]);
            });
        });

        var root = document.documentElement;
        root.lang = lang;
        root.dir = lang === 'fa' ? 'rtl' : 'ltr';

        document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
        });

        try { window.localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
        document.dispatchEvent(new Event('site:lang'));
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
            btn.addEventListener('click', function () { apply(btn.getAttribute('data-lang')); });
        });
        apply(initialLang());
    });
})();
