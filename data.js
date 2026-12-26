// Morgon- och kvällsathkar enligt Hisn al-Muslim (Sa'id al-Qahtani).
// ar / sv: { s: morgon, m: kväll } – om bara "a" anges gäller samma text båda gångerna.
// only: "s" = bara morgon, "m" = bara kväll, "n" = bara natten (före sömnen).
// scroll: långa Koran-texter visas vers för vers i ett scrollbart kort, översättningen bakom en knapp.
// nextPart: knappen heter "Nästa del" och bläddrar direkt vidare (sura i flera delar).
// svHidden: översättningen visas bakom knappen "Visa översättning" (för långa Koran-texter).
// how: kort instruktion som visas ovanför den arabiska texten.
// audio: lägg ljudfiler i audio/ med namnet <id>-s.mp3 / <id>-m.mp3 (eller <id>.mp3 om samma).

window.ADHKAR = [
  {
    id: "kursi",
    title: "Ayat al-Kursi",
    count: 1,
    ar: { a: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\n﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ ۝٢٥٥﴾" },
    sv: { a: "Jag söker skydd hos Allah mot den förbannade Satan.\nGud – ingen är värd dyrkan utom han, den Levande, alltings Upprätthållare. Varken slummer eller sömn drabbar honom. Allt i himlarna och på jorden tillhör honom. Vem kan medla hos honom utan hans tillåtelse? Han känner till allt som har skett i deras förflutna och allt som ska ske i deras framtid. De kan inte omfatta något av hans kunskap, annat än det han själv vill göra tillgängligt. Hans fotpall omsluter himlarna och jorden, och det tynger honom inte att bevara dem. Han är den Höge, den Väldige. (Koranen 2:255)" },
    scroll: {"head": ["أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", "Jag söker skydd hos Allah mot den förbannade Satan."], "verses": [["اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ", 255, "Gud – ingen är värd dyrkan utom han, den Levande, alltings Upprätthållare. Varken slummer eller sömn drabbar honom. Allt i himlarna och på jorden tillhör honom. Vem kan medla hos honom utan hans tillåtelse? Han känner till allt som har skett i deras förflutna och allt som ska ske i deras framtid. De kan inte omfatta något av hans kunskap, annat än det han själv vill göra tillgängligt. Hans fotpall omsluter himlarna och jorden, och det tynger honom inte att bevara dem. Han är den Höge, den Väldige."]], "ref": "Koranen 2:255"},
    fadl: "Den som läser Ayat al-Kursi på morgonen är skyddad mot jinner tills det blir kväll. Den som läser den på kvällen är skyddad tills det blir morgon.",
    source: "al-Hakim (1/562), an-Nasa'i i 'Amal al-Yawm wal-Layla. Bedömd som autentisk av al-Albani (Sahih at-Targhib 662). Svensk översättning av versen: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "ikhlas",
    title: "Surat al-Ikhlas",
    count: 3,
    ar: { a: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝١ اللَّهُ الصَّمَدُ ۝٢ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝٣ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ۝٤﴾" },
    sv: { a: "I Allahs namn, den Nåderike, den Barmhärtige.\nSäg: ”Han är Gud, den Ende. Gud är den Suveräne [som alla varelser behöver]. Han har varken fött eller blivit född, och ingen är hans like.” (Koranen 112)" },
    fadl: "Profeten ﷺ sa: Läs al-Ikhlas, al-Falaq och an-Nas tre gånger på morgonen och kvällen – de räcker för dig mot allt.",
    source: "Abu Dawud 5082, at-Tirmidhi 3575. Svensk översättning av suran: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "falaq",
    title: "Surat al-Falaq",
    count: 3,
    ar: { a: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝١ مِن شَرِّ مَا خَلَقَ ۝٢ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝٣ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝٤ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝٥﴾" },
    sv: { a: "I Allahs namn, den Nåderike, den Barmhärtige.\nSäg: ”Jag söker skydd hos morgonljusets Herre, mot det onda i det han har skapat, och mot det onda i nattens mörker när det tätnar, och mot det onda hos de som blåser på knutar [för att binda en besvärjelse], och mot den avundsjukes ondska, när avunden griper honom.” (Koranen 113)" },
    fadl: "Tillsammans med al-Ikhlas och an-Nas: läs dem tre gånger morgon och kväll – de räcker för dig mot allt.",
    source: "Abu Dawud 5082, at-Tirmidhi 3575. Svensk översättning av suran: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "nas",
    title: "Surat an-Nas",
    count: 3,
    ar: { a: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝١ مَلِكِ النَّاسِ ۝٢ إِلَٰهِ النَّاسِ ۝٣ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝٤ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝٥ مِنَ الْجِنَّةِ وَالنَّاسِ ۝٦﴾" },
    sv: { a: "I Allahs namn, den Nåderike, den Barmhärtige.\nSäg: ”Jag söker skydd hos människornas Herre, människornas Konung, människornas Gud; mot viskarens ondska – han som drar sig undan, och som ingjuter [onda] tankar i människors bröst, vare sig han hör till jinnerna eller människorna.” (Koranen 114)" },
    fadl: "Tillsammans med al-Ikhlas och al-Falaq: läs dem tre gånger morgon och kväll – de räcker för dig mot allt.",
    source: "Abu Dawud 5082, at-Tirmidhi 3575. Svensk översättning av suran: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "mulk",
    title: "Kungadömet tillhör Allah",
    count: 1,
    ar: {
      s: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
      m: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ"
    },
    sv: {
      s: "Vi har nått morgonen, och hela kungadömet tillhör Allah. All lovprisning tillhör Allah. Det finns ingen gud värd dyrkan förutom Allah, den Ende, utan någon partner. Kungadömet och lovprisningen är Hans, och Han kan göra allt. Min Herre, jag ber Dig om det goda i denna dag och det goda som kommer efter den, och jag söker skydd hos Dig mot det onda i denna dag och det onda som kommer efter den. Min Herre, skydda mig mot lättja och mot ålderdomens svårigheter. Min Herre, skydda mig mot straffet i Elden och straffet i graven.",
      m: "Vi har nått kvällen, och hela kungadömet tillhör Allah. All lovprisning tillhör Allah. Det finns ingen gud värd dyrkan förutom Allah, den Ende, utan någon partner. Kungadömet och lovprisningen är Hans, och Han kan göra allt. Min Herre, jag ber Dig om det goda i denna natt och det goda som kommer efter den, och jag söker skydd hos Dig mot det onda i denna natt och det onda som kommer efter den. Min Herre, skydda mig mot lättja och mot ålderdomens svårigheter. Min Herre, skydda mig mot straffet i Elden och straffet i graven."
    },
    fadl: "Profeten ﷺ sa själv dessa ord varje morgon och kväll. Du ber om dagens (eller nattens) godhet och om skydd mot lättja, ålderdomens svårigheter, Elden och gravens straff – allt i en enda du'a.",
    source: "Muslim 2723."
  },
  {
    id: "bika",
    title: "Allt sker genom Dig",
    count: 1,
    ar: {
      s: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
      m: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ"
    },
    sv: {
      s: "O Allah, genom Dig når vi morgonen och genom Dig når vi kvällen. Genom Dig lever vi och genom Dig dör vi, och till Dig ska vi uppväckas.",
      m: "O Allah, genom Dig når vi kvällen och genom Dig når vi morgonen. Genom Dig lever vi och genom Dig dör vi, och till Dig är vår återkomst."
    },
    fadl: "Profeten ﷺ lärde sina följeslagare att börja och avsluta dagen med dessa ord. De påminner dig om att varje morgon och kväll är en gåva från Allah.",
    source: "at-Tirmidhi 3391, Abu Dawud 5068."
  },
  {
    id: "istighfar",
    title: "Den bästa förlåtelsebönen",
    count: 1,
    ar: { a: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ" },
    sv: { a: "O Allah, Du är min Herre. Det finns ingen gud värd dyrkan förutom Du. Du skapade mig och jag är Din tjänare. Jag håller fast vid Ditt förbund och Ditt löfte så gott jag kan. Jag söker skydd hos Dig mot det onda jag har gjort. Jag erkänner allt gott Du har gett mig, och jag erkänner mina synder – så förlåt mig, för ingen förlåter synder utom Du." },
    fadl: "Profeten ﷺ kallade den här du'an den bästa formen av att be om förlåtelse. Den som säger den på dagen med full övertygelse och dör samma dag innan kvällen hör till Paradisets folk. Den som säger den på natten och dör innan morgonen hör till Paradisets folk.",
    source: "al-Bukhari 6306."
  },
  {
    id: "ushhiduk",
    title: "Jag tar Dig till vittne",
    count: 4,
    ar: {
      s: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
      m: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ"
    },
    sv: {
      s: "O Allah, denna morgon tar jag Dig till vittne, och jag tar dem som bär Din tron, Dina änglar och hela Din skapelse till vittnen: att Du är Allah, att det inte finns någon gud värd dyrkan förutom Du, den Ende utan partner, och att Muhammad är Din tjänare och Ditt sändebud.",
      m: "O Allah, denna kväll tar jag Dig till vittne, och jag tar dem som bär Din tron, Dina änglar och hela Din skapelse till vittnen: att Du är Allah, att det inte finns någon gud värd dyrkan förutom Du, den Ende utan partner, och att Muhammad är Din tjänare och Ditt sändebud."
    },
    fadl: "I hadithen står det att den som säger den en gång får en fjärdedel av sig befriad från Elden, och den som säger den fyra gånger blir helt befriad från Elden.",
    source: "Abu Dawud 5069."
  },
  {
    id: "nima",
    title: "All välsignelse kommer från Dig",
    count: 1,
    ar: {
      s: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
      m: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ"
    },
    sv: {
      s: "O Allah, all välsignelse som jag eller någon annan i Din skapelse har denna morgon kommer från Dig ensam, utan partner. Därför är all lovprisning och all tacksamhet Din.",
      m: "O Allah, all välsignelse som jag eller någon annan i Din skapelse har denna kväll kommer från Dig ensam, utan partner. Därför är all lovprisning och all tacksamhet Din."
    },
    fadl: "Den som säger den på morgonen har tackat Allah för hela sin dag. Den som säger den på kvällen har tackat Allah för hela sin natt.",
    source: "Abu Dawud 5073."
  },
  {
    id: "afini",
    title: "Hälsa i kropp, hörsel och syn",
    count: 3,
    ar: { a: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ" },
    sv: { a: "O Allah, ge mig hälsa i min kropp. O Allah, ge mig hälsa i min hörsel. O Allah, ge mig hälsa i min syn. Det finns ingen gud värd dyrkan förutom Du. O Allah, jag söker skydd hos Dig mot otro och fattigdom, och jag söker skydd hos Dig mot gravens straff. Det finns ingen gud värd dyrkan förutom Du." },
    fadl: "Profeten ﷺ sa denna du'a tre gånger varje morgon och kväll. Du ber om hälsa för kroppen och skydd för både detta liv och nästa.",
    source: "Abu Dawud 5090, Ahmad."
  },
  {
    id: "hasbi",
    title: "Allah räcker för mig",
    count: 7,
    ar: { a: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ" },
    sv: { a: "Allah räcker för mig. Det finns ingen gud värd dyrkan förutom Han. På Honom litar jag, och Han är Herre över den väldiga tronen." },
    fadl: "Den som säger detta sju gånger på morgonen och på kvällen – Allah räcker för honom i allt som oroar honom, i detta liv och i nästa.",
    source: "Abu Dawud 5081."
  },
  {
    id: "afw",
    title: "Förlåtelse och skydd från alla håll",
    count: 1,
    ar: { a: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي" },
    sv: { a: "O Allah, jag ber Dig om förlåtelse och trygghet i detta liv och i nästa. O Allah, jag ber Dig om förlåtelse och trygghet i min religion, mitt liv, min familj och mina ägodelar. O Allah, dölj mina brister och lugna min rädsla. O Allah, skydda mig framifrån, bakifrån, från höger, från vänster och ovanifrån, och jag söker skydd i Din storhet mot att drabbas oväntat underifrån." },
    fadl: "Profeten ﷺ slutade aldrig säga denna du'a, varken på morgonen eller på kvällen. Den ger skydd från alla håll.",
    source: "Abu Dawud 5074, Ibn Majah 3871."
  },
  {
    id: "alim",
    title: "Du som vet det dolda",
    count: 1,
    ar: { a: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ" },
    sv: { a: "O Allah, Du som vet både det dolda och det synliga, som skapade himlarna och jorden, Herre och Ägare av allting. Jag vittnar om att det inte finns någon gud värd dyrkan förutom Du. Jag söker skydd hos Dig mot det onda i mig själv, mot det onda från Satan och hans lockelser, och mot att jag gör något ont mot mig själv eller mot en annan muslim." },
    fadl: "Profeten ﷺ lärde Abu Bakr att säga detta på morgonen, på kvällen och när han går och lägger sig. Det skyddar dig mot det onda inom dig och utifrån.",
    source: "at-Tirmidhi 3392, Abu Dawud 5067."
  },
  {
    id: "bismillah",
    title: "I Allahs namn – inget kan skada",
    count: 3,
    ar: { a: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ" },
    sv: { a: "I Allahs namn – med Hans namn kan ingenting skada, varken på jorden eller i himlen. Han är den som hör allt och vet allt." },
    fadl: "Den som säger detta tre gånger på morgonen drabbas inte av plötslig olycka förrän kvällen, och den som säger det tre gånger på kvällen drabbas inte förrän morgonen. Ingenting kommer att skada honom.",
    source: "Abu Dawud 5088, at-Tirmidhi 3388."
  },
  {
    id: "raditu",
    title: "Jag är nöjd med Allah",
    count: 3,
    ar: { a: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا" },
    sv: { a: "Jag är nöjd med Allah som min Herre, med islam som min religion och med Muhammad ﷺ som min profet." },
    fadl: "Den som säger detta tre gånger på morgonen och kvällen – det är en rättighet på Allah att göra honom nöjd på Domedagen.",
    source: "Abu Dawud 5072, Ahmad 18967."
  },
  {
    id: "hayy",
    title: "Lämna mig inte åt mig själv",
    count: 1,
    ar: { a: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ" },
    sv: { a: "O Du Levande, Du som håller allt uppe – genom Din barmhärtighet ber jag om hjälp. Gör alla mina angelägenheter bra, och lämna mig inte åt mig själv ens ett ögonblick." },
    fadl: "Profeten ﷺ gav sin dotter Fatima detta råd: säg det på morgonen och kvällen. En du'a för den som känner sig svag eller orolig.",
    source: "al-Hakim (1/545), an-Nasa'i. Bedömd som hasan av al-Albani (Sahih at-Targhib 661)."
  },
  {
    id: "khayr",
    title: "Be om det goda",
    count: 1,
    ar: {
      s: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ",
      m: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ: فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا"
    },
    sv: {
      s: "Vi har nått morgonen, och kungadömet tillhör Allah, världarnas Herre. O Allah, jag ber Dig om det goda i denna dag: dess framgång, hjälp, ljus, välsignelse och vägledning. Och jag söker skydd hos Dig mot det onda i den och det onda som kommer efter den.",
      m: "Vi har nått kvällen, och kungadömet tillhör Allah, världarnas Herre. O Allah, jag ber Dig om det goda i denna natt: dess framgång, hjälp, ljus, välsignelse och vägledning. Och jag söker skydd hos Dig mot det onda i den och det onda som kommer efter den."
    },
    fadl: "Profeten ﷺ lärde ut denna du'a för morgonen och kvällen. Du ber om fem saker på en gång: framgång, hjälp, ljus, välsignelse och vägledning.",
    source: "Abu Dawud 5084."
  },
  {
    id: "fitra",
    title: "Islams rena natur",
    count: 1,
    ar: {
      s: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
      m: "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ"
    },
    sv: {
      s: "Vi har nått morgonen med islams rena natur, med den uppriktiga trosbekännelsen, på vår profet Muhammads ﷺ religion och på vår fader Ibrahims väg. Han var uppriktig och muslim, och han satte aldrig någon vid Allahs sida.",
      m: "Vi har nått kvällen med islams rena natur, med den uppriktiga trosbekännelsen, på vår profet Muhammads ﷺ religion och på vår fader Ibrahims väg. Han var uppriktig och muslim, och han satte aldrig någon vid Allahs sida."
    },
    fadl: "Profeten ﷺ förnyade sin tro med dessa ord varje morgon och kväll. Det är ett sätt att börja och avsluta dagen med att bekräfta vem du är.",
    source: "Ahmad 15360."
  },
  {
    id: "subhan100",
    title: "Ära och lovprisning till Allah",
    count: 100,
    ar: { a: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ" },
    sv: { a: "Ära vare Allah, och all lovprisning tillhör Honom." },
    fadl: "Den som säger detta hundra gånger på morgonen och kvällen – ingen kommer på Domedagen med något bättre, utom den som har sagt lika mycket eller mer. I en annan hadith: den som säger det hundra gånger om dagen får sina synder förlåtna, även om de är lika många som havets skum.",
    source: "Muslim 2692, al-Bukhari 6405."
  },
  {
    id: "tahlil",
    title: "Det finns ingen gud värd dyrkan förutom Allah",
    count: 10,
    ar: { a: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ" },
    sv: { a: "Det finns ingen gud värd dyrkan förutom Allah, den Ende, utan partner. Kungadömet och lovprisningen är Hans, och Han kan göra allt." },
    fadl: "Den som säger detta tio gånger får belöning som om han befriat fyra slavar av Ismails ättlingar. Den som säger det hundra gånger om dagen får belöning som för tio befriade slavar, hundra goda gärningar skrivs för honom, hundra synder raderas, och han är skyddad mot Satan hela den dagen.",
    source: "Muslim 2693, al-Bukhari 3293, Muslim 2691."
  },
  {
    id: "adada",
    title: "Lika många som Hans skapelse",
    count: 3,
    only: "s",
    ar: { a: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ" },
    sv: { a: "Ära vare Allah och all lovprisning tillhör Honom – lika många gånger som Hans skapelse, så mycket som behagar Honom, lika tungt som Hans tron och lika mycket som bläcket till Hans ord." },
    fadl: "Profeten ﷺ sa till Juwayriya, som hade suttit och gjort dhikr sedan fajr: Jag har sagt fyra ord tre gånger som, om de vägdes mot allt du sagt sedan i morse, skulle väga tyngre.",
    source: "Muslim 2726."
  },
  {
    id: "ilm",
    title: "Kunskap, försörjning och goda gärningar",
    count: 1,
    only: "s",
    ar: { a: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا" },
    sv: { a: "O Allah, jag ber Dig om nyttig kunskap, god och tillåten försörjning och gärningar som Du godtar." },
    fadl: "Profeten ﷺ sa denna du'a efter fajr-bönen. Tre saker som gör dagen välsignad: kunskap, försörjning och gärningar som blir accepterade.",
    source: "Ibn Majah 925, Ahmad."
  },
  {
    id: "kalimat",
    title: "Skydd i Allahs fullkomliga ord",
    count: 3,
    only: "m",
    ar: { a: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ" },
    sv: { a: "Jag söker skydd i Allahs fullkomliga ord mot det onda i det Han har skapat." },
    fadl: "En man kom till Profeten ﷺ efter att ha blivit stucken av en skorpion. Profeten ﷺ sa: Om du hade sagt dessa ord på kvällen hade den inte skadat dig. Den som säger dem på kvällen skadas inte av något den natten.",
    source: "Muslim 2709, at-Tirmidhi 3604."
  },
  {
    id: "tawba",
    title: "Förlåtelse och ånger",
    count: 100,
    ar: { a: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ" },
    sv: { a: "Jag ber Allah om förlåtelse och vänder mig till Honom i ånger." },
    fadl: "Profeten ﷺ sa: Jag ber Allah om förlåtelse och ångrar mig inför Honom hundra gånger om dagen. Om Profeten ﷺ, vars synder var förlåtna, gjorde det – hur mycket mer behöver vi det.",
    source: "Muslim 2702, al-Bukhari 6307."
  },
  {
    id: "salat",
    title: "Välsignelser över Profeten ﷺ",
    count: 10,
    ar: { a: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ" },
    sv: { a: "O Allah, sänd Din välsignelse och Din frid över vår profet Muhammad." },
    fadl: "Profeten ﷺ sa: Den som ber om välsignelser över mig tio gånger på morgonen och tio gånger på kvällen får min förbön på Domedagen. Och den som ber om välsignelse över honom en gång – Allah välsignar honom tio gånger.",
    source: "at-Tabarani. Bedömd som hasan av al-Albani (Sahih at-Targhib 656). Muslim 408."
  },
  // ---- Natt: före sömnen (only: "n") ----
  {
    id: "hander",
    title: "Blås i händerna och stryk över kroppen",
    count: 3,
    only: "n",
    how: "Håll ihop händerna med handflatorna uppåt och blås lätt i dem. Läs de tre suraerna och stryk sedan händerna över så mycket av kroppen du når – börja med huvudet och ansiktet och fortsätt nedåt.",
    ar: { a: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝١ اللَّهُ الصَّمَدُ ۝٢ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝٣ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ۝٤﴾\n﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝١ مِن شَرِّ مَا خَلَقَ ۝٢ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝٣ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝٤ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝٥﴾\n﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝١ مَلِكِ النَّاسِ ۝٢ إِلَٰهِ النَّاسِ ۝٣ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝٤ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝٥ مِنَ الْجِنَّةِ وَالنَّاسِ ۝٦﴾" },
    sv: { a: "Säg: ”Han är Gud, den Ende. Gud är den Suveräne [som alla varelser behöver]. Han har varken fött eller blivit född, och ingen är hans like.” (Koranen 112)\nSäg: ”Jag söker skydd hos morgonljusets Herre, mot det onda i det han har skapat, och mot det onda i nattens mörker när det tätnar, och mot det onda hos de som blåser på knutar [för att binda en besvärjelse], och mot den avundsjukes ondska, när avunden griper honom.” (Koranen 113)\nSäg: ”Jag söker skydd hos människornas Herre, människornas Konung, människornas Gud; mot viskarens ondska – han som drar sig undan, och som ingjuter [onda] tankar i människors bröst, vare sig han hör till jinnerna eller människorna.” (Koranen 114)" },
    fadl: "Varje kväll när Profeten ﷺ gick och lade sig samlade han händerna, blåste lätt i dem och läste al-Ikhlas, al-Falaq och an-Nas. Sedan strök han händerna över så mycket av kroppen han kunde, och det gjorde han tre gånger.",
    source: "al-Bukhari 5017, Muslim 2192. Svensk översättning av suraerna: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "n-kursi",
    title: "Ayat al-Kursi",
    count: 1,
    only: "n",
    ar: { a: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\n﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ ۝٢٥٥﴾" },
    sv: { a: "Jag söker skydd hos Allah mot den förbannade Satan.\nGud – ingen är värd dyrkan utom han, den Levande, alltings Upprätthållare. Varken slummer eller sömn drabbar honom. Allt i himlarna och på jorden tillhör honom. Vem kan medla hos honom utan hans tillåtelse? Han känner till allt som har skett i deras förflutna och allt som ska ske i deras framtid. De kan inte omfatta något av hans kunskap, annat än det han själv vill göra tillgängligt. Hans fotpall omsluter himlarna och jorden, och det tynger honom inte att bevara dem. Han är den Höge, den Väldige. (Koranen 2:255)" },
    scroll: {"head": ["أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", "Jag söker skydd hos Allah mot den förbannade Satan."], "verses": [["اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ", 255, "Gud – ingen är värd dyrkan utom han, den Levande, alltings Upprätthållare. Varken slummer eller sömn drabbar honom. Allt i himlarna och på jorden tillhör honom. Vem kan medla hos honom utan hans tillåtelse? Han känner till allt som har skett i deras förflutna och allt som ska ske i deras framtid. De kan inte omfatta något av hans kunskap, annat än det han själv vill göra tillgängligt. Hans fotpall omsluter himlarna och jorden, och det tynger honom inte att bevara dem. Han är den Höge, den Väldige."]], "ref": "Koranen 2:255"},
    fadl: "Den som läser Ayat al-Kursi när han lägger sig har en beskyddare från Allah hela natten, och ingen shaytan kommer nära honom förrän det blir morgon.",
    source: "al-Bukhari 2311. Svensk översättning av versen: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "baqara",
    title: "De två sista verserna i al-Baqara",
    count: 1,
    only: "n",
    ar: { a: "﴿ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيۡهِ مِن رَّبِّهِۦ وَٱلۡمُؤۡمِنُونَۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَـٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيۡنَ أَحَدٖ مِّن رُّسُلِهِۦۚ وَقَالُواْ سَمِعۡنَا وَأَطَعۡنَاۖ غُفۡرَانَكَ رَبَّنَا وَإِلَيۡكَ ٱلۡمَصِيرُ ۝٢٨٥ لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ۝٢٨٦﴾" },
    sv: { a: "Sändebudet tror på det som har uppenbarats för honom från hans Herre, och de troende tror likaså. Alla tror de på Gud, hans änglar, hans skrifter och hans sändebud, [och de säger:] ”Vi gör ingen åtskillnad mellan något av hans sändebud.” Och de säger: ”Vi hör och vi lyder. Förlåt oss, Herre, du är slutmålet för allas färd!” Gud ålägger ingen människa mer än vad hon förmår. Hon ska belönas för det goda hon gjort och hållas till svars för det dåliga. ”Herre! Ställ oss inte till svars om vi glömmer eller begår misstag. Herre! Lägg inte på oss en sådan börda som du lade på våra föregångare. Herre! Ålägg oss inte sådant som ligger bortom vår förmåga. Ha överseende med oss, förlåt oss och förbarma dig över oss. Du är vår Beskyddare så ge oss seger över det otrogna folket!” (Koranen 2:285–286)" },
    scroll: {"verses": [["ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيۡهِ مِن رَّبِّهِۦ وَٱلۡمُؤۡمِنُونَۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَـٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيۡنَ أَحَدٖ مِّن رُّسُلِهِۦۚ وَقَالُواْ سَمِعۡنَا وَأَطَعۡنَاۖ غُفۡرَانَكَ رَبَّنَا وَإِلَيۡكَ ٱلۡمَصِيرُ", 285, "Sändebudet tror på det som har uppenbarats för honom från hans Herre, och de troende tror likaså. Alla tror de på Gud, hans änglar, hans skrifter och hans sändebud, [och de säger:] ”Vi gör ingen åtskillnad mellan något av hans sändebud.” Och de säger: ”Vi hör och vi lyder. Förlåt oss, Herre, du är slutmålet för allas färd!”"], ["لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ", 286, "Gud ålägger ingen människa mer än vad hon förmår. Hon ska belönas för det goda hon gjort och hållas till svars för det dåliga. ”Herre! Ställ oss inte till svars om vi glömmer eller begår misstag. Herre! Lägg inte på oss en sådan börda som du lade på våra föregångare. Herre! Ålägg oss inte sådant som ligger bortom vår förmåga. Ha överseende med oss, förlåt oss och förbarma dig över oss. Du är vår Beskyddare så ge oss seger över det otrogna folket!”"]], "ref": "Koranen 2:285–286"},
    fadl: "Profeten ﷺ sa: Den som läser de två sista verserna i Surat al-Baqara på natten – de räcker för honom.",
    source: "al-Bukhari 5009, Muslim 807. Svensk översättning av verserna: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "n-mulk",
    title: "Surat al-Mulk",
    count: 1,
    only: "n",
    ar: { a: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n﴿تَبَٰرَكَ ٱلَّذِي بِيَدِهِ ٱلۡمُلۡكُ وَهُوَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٌ ۝١ ٱلَّذِي خَلَقَ ٱلۡمَوۡتَ وَٱلۡحَيَوٰةَ لِيَبۡلُوَكُمۡ أَيُّكُمۡ أَحۡسَنُ عَمَلٗاۚ وَهُوَ ٱلۡعَزِيزُ ٱلۡغَفُورُ ۝٢ ٱلَّذِي خَلَقَ سَبۡعَ سَمَٰوَٰتٖ طِبَاقٗاۖ مَّا تَرَىٰ فِي خَلۡقِ ٱلرَّحۡمَٰنِ مِن تَفَٰوُتٖۖ فَٱرۡجِعِ ٱلۡبَصَرَ هَلۡ تَرَىٰ مِن فُطُورٖ ۝٣ ثُمَّ ٱرۡجِعِ ٱلۡبَصَرَ كَرَّتَيۡنِ يَنقَلِبۡ إِلَيۡكَ ٱلۡبَصَرُ خَاسِئٗا وَهُوَ حَسِيرٞ ۝٤ وَلَقَدۡ زَيَّنَّا ٱلسَّمَآءَ ٱلدُّنۡيَا بِمَصَٰبِيحَ وَجَعَلۡنَٰهَا رُجُومٗا لِّلشَّيَٰطِينِۖ وَأَعۡتَدۡنَا لَهُمۡ عَذَابَ ٱلسَّعِيرِ ۝٥ وَلِلَّذِينَ كَفَرُواْ بِرَبِّهِمۡ عَذَابُ جَهَنَّمَۖ وَبِئۡسَ ٱلۡمَصِيرُ ۝٦ إِذَآ أُلۡقُواْ فِيهَا سَمِعُواْ لَهَا شَهِيقٗا وَهِيَ تَفُورُ ۝٧ تَكَادُ تَمَيَّزُ مِنَ ٱلۡغَيۡظِۖ كُلَّمَآ أُلۡقِيَ فِيهَا فَوۡجٞ سَأَلَهُمۡ خَزَنَتُهَآ أَلَمۡ يَأۡتِكُمۡ نَذِيرٞ ۝٨ قَالُواْ بَلَىٰ قَدۡ جَآءَنَا نَذِيرٞ فَكَذَّبۡنَا وَقُلۡنَا مَا نَزَّلَ ٱللَّهُ مِن شَيۡءٍ إِنۡ أَنتُمۡ إِلَّا فِي ضَلَٰلٖ كَبِيرٖ ۝٩ وَقَالُواْ لَوۡ كُنَّا نَسۡمَعُ أَوۡ نَعۡقِلُ مَا كُنَّا فِيٓ أَصۡحَٰبِ ٱلسَّعِيرِ ۝١٠ فَٱعۡتَرَفُواْ بِذَنۢبِهِمۡ فَسُحۡقٗا لِّأَصۡحَٰبِ ٱلسَّعِيرِ ۝١١ إِنَّ ٱلَّذِينَ يَخۡشَوۡنَ رَبَّهُم بِٱلۡغَيۡبِ لَهُم مَّغۡفِرَةٞ وَأَجۡرٞ كَبِيرٞ ۝١٢ وَأَسِرُّواْ قَوۡلَكُمۡ أَوِ ٱجۡهَرُواْ بِهِۦٓۖ إِنَّهُۥ عَلِيمُۢ بِذَاتِ ٱلصُّدُورِ ۝١٣ أَلَا يَعۡلَمُ مَنۡ خَلَقَ وَهُوَ ٱللَّطِيفُ ٱلۡخَبِيرُ ۝١٤ هُوَ ٱلَّذِي جَعَلَ لَكُمُ ٱلۡأَرۡضَ ذَلُولٗا فَٱمۡشُواْ فِي مَنَاكِبِهَا وَكُلُواْ مِن رِّزۡقِهِۦۖ وَإِلَيۡهِ ٱلنُّشُورُ ۝١٥ ءَأَمِنتُم مَّن فِي ٱلسَّمَآءِ أَن يَخۡسِفَ بِكُمُ ٱلۡأَرۡضَ فَإِذَا هِيَ تَمُورُ ۝١٦ أَمۡ أَمِنتُم مَّن فِي ٱلسَّمَآءِ أَن يُرۡسِلَ عَلَيۡكُمۡ حَاصِبٗاۖ فَسَتَعۡلَمُونَ كَيۡفَ نَذِيرِ ۝١٧ وَلَقَدۡ كَذَّبَ ٱلَّذِينَ مِن قَبۡلِهِمۡ فَكَيۡفَ كَانَ نَكِيرِ ۝١٨ أَوَلَمۡ يَرَوۡاْ إِلَى ٱلطَّيۡرِ فَوۡقَهُمۡ صَـٰٓفَّـٰتٖ وَيَقۡبِضۡنَۚ مَا يُمۡسِكُهُنَّ إِلَّا ٱلرَّحۡمَٰنُۚ إِنَّهُۥ بِكُلِّ شَيۡءِۭ بَصِيرٌ ۝١٩ أَمَّنۡ هَٰذَا ٱلَّذِي هُوَ جُندٞ لَّكُمۡ يَنصُرُكُم مِّن دُونِ ٱلرَّحۡمَٰنِۚ إِنِ ٱلۡكَٰفِرُونَ إِلَّا فِي غُرُورٍ ۝٢٠ أَمَّنۡ هَٰذَا ٱلَّذِي يَرۡزُقُكُمۡ إِنۡ أَمۡسَكَ رِزۡقَهُۥۚ بَل لَّجُّواْ فِي عُتُوّٖ وَنُفُورٍ ۝٢١ أَفَمَن يَمۡشِي مُكِبًّا عَلَىٰ وَجۡهِهِۦٓ أَهۡدَىٰٓ أَمَّن يَمۡشِي سَوِيًّا عَلَىٰ صِرَٰطٖ مُّسۡتَقِيمٖ ۝٢٢ قُلۡ هُوَ ٱلَّذِيٓ أَنشَأَكُمۡ وَجَعَلَ لَكُمُ ٱلسَّمۡعَ وَٱلۡأَبۡصَٰرَ وَٱلۡأَفۡـِٔدَةَۚ قَلِيلٗا مَّا تَشۡكُرُونَ ۝٢٣ قُلۡ هُوَ ٱلَّذِي ذَرَأَكُمۡ فِي ٱلۡأَرۡضِ وَإِلَيۡهِ تُحۡشَرُونَ ۝٢٤ وَيَقُولُونَ مَتَىٰ هَٰذَا ٱلۡوَعۡدُ إِن كُنتُمۡ صَٰدِقِينَ ۝٢٥ قُلۡ إِنَّمَا ٱلۡعِلۡمُ عِندَ ٱللَّهِ وَإِنَّمَآ أَنَا۠ نَذِيرٞ مُّبِينٞ ۝٢٦ فَلَمَّا رَأَوۡهُ زُلۡفَةٗ سِيٓـَٔتۡ وُجُوهُ ٱلَّذِينَ كَفَرُواْ وَقِيلَ هَٰذَا ٱلَّذِي كُنتُم بِهِۦ تَدَّعُونَ ۝٢٧ قُلۡ أَرَءَيۡتُمۡ إِنۡ أَهۡلَكَنِيَ ٱللَّهُ وَمَن مَّعِيَ أَوۡ رَحِمَنَا فَمَن يُجِيرُ ٱلۡكَٰفِرِينَ مِنۡ عَذَابٍ أَلِيمٖ ۝٢٨ قُلۡ هُوَ ٱلرَّحۡمَٰنُ ءَامَنَّا بِهِۦ وَعَلَيۡهِ تَوَكَّلۡنَاۖ فَسَتَعۡلَمُونَ مَنۡ هُوَ فِي ضَلَٰلٖ مُّبِينٖ ۝٢٩ قُلۡ أَرَءَيۡتُمۡ إِنۡ أَصۡبَحَ مَآؤُكُمۡ غَوۡرٗا فَمَن يَأۡتِيكُم بِمَآءٖ مَّعِينِۭ ۝٣٠﴾" },
    sv: { a: "1. Upphöjd är han från vilken all välsignelse kommer – han som har herraväldet i sin hand, och han har makt över allt.\n2. Han är den som gav upphov till döden och livet för att pröva er [och uppenbara] vem av er som är bäst i sina gärningar. Han är den Allsmäktige, den ständigt Förlåtande.\n3. Han har skapat sju himlar i skikt – inte minsta brist kan du se i den Nåderikes verk. Lyft blicken: ser du någon spricka?\n4. Se efter igen, gång på gång – din blick kommer att vända tillbaka, kuvad och försvagad.\n5. Vi har smyckat den lägsta himlen med lysande ljus som vi gjort till projektiler mot djävlarna. För dem har vi berett ett straff i den flammande elden.\n6. För de som vägrar tro på sin Herre väntar straffet i helvetet – vilket eländigt slut!\n7. När de kastas in dit hör de dess rytanden medan det sjuder [av ilska].\n8. Det är nära att slitas sönder av raseri. Varje gång en skara kastas in frågar väktarna: ”Kom det ingen varnare till er?”\n9. De svarar: ”Jo, en varnare kom till oss, men vi kallade honom lögnare och sa: ’Gud har inte uppenbarat något, ni är fullständigt vilse!’”\n10. Och de säger: ”Om vi bara hade lyssnat eller använt vårt förnuft hade vi nu inte hört till den flammande eldens folk!”\n11. Och där medger de sin skuld – så bort då med den flammande eldens folk!\n12. För de som fruktar sin Herre även när ingen [annan människa] ser dem väntar förlåtelse och en storslagen belöning.\n13. Dölj era ord eller säg dem öppet – han vet ändå vad som döljs i människans inre.\n14. Skulle han som har skapat allt inte veta? Han är den Insiktsfulle, den väl Medvetne!\n15. Det är han som har gjort jorden foglig för er, så färdas över dess vidder och ät av hans försörjning; till honom är er slutliga återkomst.\n16. Kan ni vara säkra på att han som är ovanför himlen inte låter jorden sluka er – och genast sätter den i skakning?\n17. Och kan ni vara säkra på att han som är ovanför himlen inte sänder en storm av stenar mot er? Då skulle ni inse allvaret i min varning!\n18. Även de som levde före dem förnekade tron, och hur strängt blev inte mitt fördömande av dem!\n19. Har de inte sett fåglarna ovanför sig, hur de breder ut sina vingar och drar in dem? Ingen annan än den Nåderike håller dem uppe; han har förvisso full insikt i allting.\n20. Vem är den [som skulle kunna vara som en] krigshär för er, som kan skydda er mot den Nåderikes [straff]? Nej, de otrogna är bedragna [av sina egna föreställningar].\n21. Vem kan försörja er om han håller tillbaka sin försörjning? Ändå framhärdar de i sitt trotsiga högmod och motstånd [mot sanningen]!\n22. Är den som hasar fram med ansiktet mot marken bättre ledd än den som går stadigt upprätt på en rak väg?\n23. Säg: ”Det är han som har skapat er och gett er hörsel, syn och ett hjärta, men ni visar nästan ingen tacksamhet!”\n24. Säg: ”Det är han som har låtit er spridas ut på jorden, och till honom ska ni samlas åter.”\n25. Och de frågar: ”När blir detta löfte verklighet, om det ni säger är sant?”\n26. Säg: ”Endast Gud vet det – min uppgift är bara att varna er tydligt.”\n27. När de ser [straffet] på nära håll, förmörkas de otrognas ansikten, och det ska sägas: ”Detta är vad ni så ivrigt brukade be om!”\n28. Säg: ”Berätta för mig: Om Gud förgör mig och mina anhängare eller om han förbarmar sig över oss, vem ska då skydda de otrogna från ett plågsamt straff?”\n29. Säg: ”Han är den Nåderike; vi tror på honom och på honom förlitar vi oss. Ni ska snart inse vem som är i klar villfarelse.”\n30. Säg: ”Berätta för mig: om ert vatten plötsligt sjönk undan, vem skulle då kunna ge er friskt, rinnande vatten?”\n(Koranen 67)" },
    scroll: {"head": ["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", "I Allahs namn, den Nåderike, den Barmhärtige."], "verses": [["تَبَٰرَكَ ٱلَّذِي بِيَدِهِ ٱلۡمُلۡكُ وَهُوَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٌ", 1, "Upphöjd är han från vilken all välsignelse kommer – han som har herraväldet i sin hand, och han har makt över allt."], ["ٱلَّذِي خَلَقَ ٱلۡمَوۡتَ وَٱلۡحَيَوٰةَ لِيَبۡلُوَكُمۡ أَيُّكُمۡ أَحۡسَنُ عَمَلٗاۚ وَهُوَ ٱلۡعَزِيزُ ٱلۡغَفُورُ", 2, "Han är den som gav upphov till döden och livet för att pröva er [och uppenbara] vem av er som är bäst i sina gärningar. Han är den Allsmäktige, den ständigt Förlåtande."], ["ٱلَّذِي خَلَقَ سَبۡعَ سَمَٰوَٰتٖ طِبَاقٗاۖ مَّا تَرَىٰ فِي خَلۡقِ ٱلرَّحۡمَٰنِ مِن تَفَٰوُتٖۖ فَٱرۡجِعِ ٱلۡبَصَرَ هَلۡ تَرَىٰ مِن فُطُورٖ", 3, "Han har skapat sju himlar i skikt – inte minsta brist kan du se i den Nåderikes verk. Lyft blicken: ser du någon spricka?"], ["ثُمَّ ٱرۡجِعِ ٱلۡبَصَرَ كَرَّتَيۡنِ يَنقَلِبۡ إِلَيۡكَ ٱلۡبَصَرُ خَاسِئٗا وَهُوَ حَسِيرٞ", 4, "Se efter igen, gång på gång – din blick kommer att vända tillbaka, kuvad och försvagad."], ["وَلَقَدۡ زَيَّنَّا ٱلسَّمَآءَ ٱلدُّنۡيَا بِمَصَٰبِيحَ وَجَعَلۡنَٰهَا رُجُومٗا لِّلشَّيَٰطِينِۖ وَأَعۡتَدۡنَا لَهُمۡ عَذَابَ ٱلسَّعِيرِ", 5, "Vi har smyckat den lägsta himlen med lysande ljus som vi gjort till projektiler mot djävlarna. För dem har vi berett ett straff i den flammande elden."], ["وَلِلَّذِينَ كَفَرُواْ بِرَبِّهِمۡ عَذَابُ جَهَنَّمَۖ وَبِئۡسَ ٱلۡمَصِيرُ", 6, "För de som vägrar tro på sin Herre väntar straffet i helvetet – vilket eländigt slut!"], ["إِذَآ أُلۡقُواْ فِيهَا سَمِعُواْ لَهَا شَهِيقٗا وَهِيَ تَفُورُ", 7, "När de kastas in dit hör de dess rytanden medan det sjuder [av ilska]."], ["تَكَادُ تَمَيَّزُ مِنَ ٱلۡغَيۡظِۖ كُلَّمَآ أُلۡقِيَ فِيهَا فَوۡجٞ سَأَلَهُمۡ خَزَنَتُهَآ أَلَمۡ يَأۡتِكُمۡ نَذِيرٞ", 8, "Det är nära att slitas sönder av raseri. Varje gång en skara kastas in frågar väktarna: ”Kom det ingen varnare till er?”"], ["قَالُواْ بَلَىٰ قَدۡ جَآءَنَا نَذِيرٞ فَكَذَّبۡنَا وَقُلۡنَا مَا نَزَّلَ ٱللَّهُ مِن شَيۡءٍ إِنۡ أَنتُمۡ إِلَّا فِي ضَلَٰلٖ كَبِيرٖ", 9, "De svarar: ”Jo, en varnare kom till oss, men vi kallade honom lögnare och sa: ’Gud har inte uppenbarat något, ni är fullständigt vilse!’”"], ["وَقَالُواْ لَوۡ كُنَّا نَسۡمَعُ أَوۡ نَعۡقِلُ مَا كُنَّا فِيٓ أَصۡحَٰبِ ٱلسَّعِيرِ", 10, "Och de säger: ”Om vi bara hade lyssnat eller använt vårt förnuft hade vi nu inte hört till den flammande eldens folk!”"], ["فَٱعۡتَرَفُواْ بِذَنۢبِهِمۡ فَسُحۡقٗا لِّأَصۡحَٰبِ ٱلسَّعِيرِ", 11, "Och där medger de sin skuld – så bort då med den flammande eldens folk!"], ["إِنَّ ٱلَّذِينَ يَخۡشَوۡنَ رَبَّهُم بِٱلۡغَيۡبِ لَهُم مَّغۡفِرَةٞ وَأَجۡرٞ كَبِيرٞ", 12, "För de som fruktar sin Herre även när ingen [annan människa] ser dem väntar förlåtelse och en storslagen belöning."], ["وَأَسِرُّواْ قَوۡلَكُمۡ أَوِ ٱجۡهَرُواْ بِهِۦٓۖ إِنَّهُۥ عَلِيمُۢ بِذَاتِ ٱلصُّدُورِ", 13, "Dölj era ord eller säg dem öppet – han vet ändå vad som döljs i människans inre."], ["أَلَا يَعۡلَمُ مَنۡ خَلَقَ وَهُوَ ٱللَّطِيفُ ٱلۡخَبِيرُ", 14, "Skulle han som har skapat allt inte veta? Han är den Insiktsfulle, den väl Medvetne!"], ["هُوَ ٱلَّذِي جَعَلَ لَكُمُ ٱلۡأَرۡضَ ذَلُولٗا فَٱمۡشُواْ فِي مَنَاكِبِهَا وَكُلُواْ مِن رِّزۡقِهِۦۖ وَإِلَيۡهِ ٱلنُّشُورُ", 15, "Det är han som har gjort jorden foglig för er, så färdas över dess vidder och ät av hans försörjning; till honom är er slutliga återkomst."], ["ءَأَمِنتُم مَّن فِي ٱلسَّمَآءِ أَن يَخۡسِفَ بِكُمُ ٱلۡأَرۡضَ فَإِذَا هِيَ تَمُورُ", 16, "Kan ni vara säkra på att han som är ovanför himlen inte låter jorden sluka er – och genast sätter den i skakning?"], ["أَمۡ أَمِنتُم مَّن فِي ٱلسَّمَآءِ أَن يُرۡسِلَ عَلَيۡكُمۡ حَاصِبٗاۖ فَسَتَعۡلَمُونَ كَيۡفَ نَذِيرِ", 17, "Och kan ni vara säkra på att han som är ovanför himlen inte sänder en storm av stenar mot er? Då skulle ni inse allvaret i min varning!"], ["وَلَقَدۡ كَذَّبَ ٱلَّذِينَ مِن قَبۡلِهِمۡ فَكَيۡفَ كَانَ نَكِيرِ", 18, "Även de som levde före dem förnekade tron, och hur strängt blev inte mitt fördömande av dem!"], ["أَوَلَمۡ يَرَوۡاْ إِلَى ٱلطَّيۡرِ فَوۡقَهُمۡ صَـٰٓفَّـٰتٖ وَيَقۡبِضۡنَۚ مَا يُمۡسِكُهُنَّ إِلَّا ٱلرَّحۡمَٰنُۚ إِنَّهُۥ بِكُلِّ شَيۡءِۭ بَصِيرٌ", 19, "Har de inte sett fåglarna ovanför sig, hur de breder ut sina vingar och drar in dem? Ingen annan än den Nåderike håller dem uppe; han har förvisso full insikt i allting."], ["أَمَّنۡ هَٰذَا ٱلَّذِي هُوَ جُندٞ لَّكُمۡ يَنصُرُكُم مِّن دُونِ ٱلرَّحۡمَٰنِۚ إِنِ ٱلۡكَٰفِرُونَ إِلَّا فِي غُرُورٍ", 20, "Vem är den [som skulle kunna vara som en] krigshär för er, som kan skydda er mot den Nåderikes [straff]? Nej, de otrogna är bedragna [av sina egna föreställningar]."], ["أَمَّنۡ هَٰذَا ٱلَّذِي يَرۡزُقُكُمۡ إِنۡ أَمۡسَكَ رِزۡقَهُۥۚ بَل لَّجُّواْ فِي عُتُوّٖ وَنُفُورٍ", 21, "Vem kan försörja er om han håller tillbaka sin försörjning? Ändå framhärdar de i sitt trotsiga högmod och motstånd [mot sanningen]!"], ["أَفَمَن يَمۡشِي مُكِبًّا عَلَىٰ وَجۡهِهِۦٓ أَهۡدَىٰٓ أَمَّن يَمۡشِي سَوِيًّا عَلَىٰ صِرَٰطٖ مُّسۡتَقِيمٖ", 22, "Är den som hasar fram med ansiktet mot marken bättre ledd än den som går stadigt upprätt på en rak väg?"], ["قُلۡ هُوَ ٱلَّذِيٓ أَنشَأَكُمۡ وَجَعَلَ لَكُمُ ٱلسَّمۡعَ وَٱلۡأَبۡصَٰرَ وَٱلۡأَفۡـِٔدَةَۚ قَلِيلٗا مَّا تَشۡكُرُونَ", 23, "Säg: ”Det är han som har skapat er och gett er hörsel, syn och ett hjärta, men ni visar nästan ingen tacksamhet!”"], ["قُلۡ هُوَ ٱلَّذِي ذَرَأَكُمۡ فِي ٱلۡأَرۡضِ وَإِلَيۡهِ تُحۡشَرُونَ", 24, "Säg: ”Det är han som har låtit er spridas ut på jorden, och till honom ska ni samlas åter.”"], ["وَيَقُولُونَ مَتَىٰ هَٰذَا ٱلۡوَعۡدُ إِن كُنتُمۡ صَٰدِقِينَ", 25, "Och de frågar: ”När blir detta löfte verklighet, om det ni säger är sant?”"], ["قُلۡ إِنَّمَا ٱلۡعِلۡمُ عِندَ ٱللَّهِ وَإِنَّمَآ أَنَا۠ نَذِيرٞ مُّبِينٞ", 26, "Säg: ”Endast Gud vet det – min uppgift är bara att varna er tydligt.”"], ["فَلَمَّا رَأَوۡهُ زُلۡفَةٗ سِيٓـَٔتۡ وُجُوهُ ٱلَّذِينَ كَفَرُواْ وَقِيلَ هَٰذَا ٱلَّذِي كُنتُم بِهِۦ تَدَّعُونَ", 27, "När de ser [straffet] på nära håll, förmörkas de otrognas ansikten, och det ska sägas: ”Detta är vad ni så ivrigt brukade be om!”"], ["قُلۡ أَرَءَيۡتُمۡ إِنۡ أَهۡلَكَنِيَ ٱللَّهُ وَمَن مَّعِيَ أَوۡ رَحِمَنَا فَمَن يُجِيرُ ٱلۡكَٰفِرِينَ مِنۡ عَذَابٍ أَلِيمٖ", 28, "Säg: ”Berätta för mig: Om Gud förgör mig och mina anhängare eller om han förbarmar sig över oss, vem ska då skydda de otrogna från ett plågsamt straff?”"], ["قُلۡ هُوَ ٱلرَّحۡمَٰنُ ءَامَنَّا بِهِۦ وَعَلَيۡهِ تَوَكَّلۡنَاۖ فَسَتَعۡلَمُونَ مَنۡ هُوَ فِي ضَلَٰلٖ مُّبِينٖ", 29, "Säg: ”Han är den Nåderike; vi tror på honom och på honom förlitar vi oss. Ni ska snart inse vem som är i klar villfarelse.”"], ["قُلۡ أَرَءَيۡتُمۡ إِنۡ أَصۡبَحَ مَآؤُكُمۡ غَوۡرٗا فَمَن يَأۡتِيكُم بِمَآءٖ مَّعِينِۭ", 30, "Säg: ”Berätta för mig: om ert vatten plötsligt sjönk undan, vem skulle då kunna ge er friskt, rinnande vatten?”"]], "ref": "Koranen 67"},
    fadl: "Profeten ﷺ sa: En sura i Koranen med trettio verser bad för en man tills han blev förlåten – Tabaraka alladhi biyadihi al-mulk. Profeten ﷺ brukade inte sova förrän han hade läst den.",
    source: "at-Tirmidhi 2891 och 2892, Abu Dawud 1400. Svensk översättning av suran: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "janbi",
    title: "Jag lägger mig i Ditt namn",
    count: 1,
    only: "n",
    ar: { a: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ" },
    sv: { a: "I Ditt namn, min Herre, lägger jag mig ner, och genom Dig reser jag mig. Om Du tar min själ i natt, ha då barmhärtighet med den. Och om Du låter den leva vidare, skydda den då så som Du skyddar Dina rättfärdiga tjänare." },
    fadl: "Profeten ﷺ lärde ut denna du'a att säga när man har lagt sig på sin bädd.",
    source: "al-Bukhari 6320, Muslim 2714."
  },
  {
    id: "khalaqta",
    title: "Min själ tillhör Dig",
    count: 1,
    only: "n",
    ar: { a: "اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ" },
    sv: { a: "O Allah, Du har skapat min själ och Du tar den tillbaka. Dess död och dess liv tillhör Dig. Om Du låter den leva, skydda den då, och om Du låter den dö, förlåt den då. O Allah, jag ber Dig om välbefinnande." },
    fadl: "Ibn 'Umar lärde ut denna du'a att säga när man lägger sig och berättade att han hade hört den från Profeten ﷺ.",
    source: "Muslim 2712."
  },
  {
    id: "qini",
    title: "Skydda mig från Ditt straff",
    count: 3,
    only: "n",
    how: "Lägg dig på höger sida och lägg höger hand under kinden.",
    ar: { a: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ" },
    sv: { a: "O Allah, skydda mig från Ditt straff den dag Du uppväcker Dina tjänare." },
    fadl: "När Profeten ﷺ ville sova lade han sin högra hand under kinden och sa detta tre gånger.",
    source: "Abu Dawud 5045, at-Tirmidhi 3398."
  },
  {
    id: "amutu",
    title: "I Ditt namn dör jag och lever jag",
    count: 1,
    only: "n",
    ar: { a: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا" },
    sv: { a: "I Ditt namn, o Allah, dör jag och lever jag." },
    fadl: "Profeten ﷺ sa detta när han lade sig för att sova. Sömnen är som en liten död, och man lämnar natten i Allahs händer.",
    source: "al-Bukhari 6324."
  },
  {
    id: "tasbih",
    title: "Ära vare Allah",
    count: 33,
    only: "n",
    ar: { a: "سُبْحَانَ اللَّهِ" },
    sv: { a: "Ära vare Allah." },
    fadl: "Fatima och Ali bad Profeten ﷺ om en tjänare. Han lärde dem i stället att säga detta när de gick och lade sig, och sa att det var bättre för dem än en tjänare.",
    source: "al-Bukhari 3705, Muslim 2727."
  },
  {
    id: "tahmid",
    title: "All lovprisning tillhör Allah",
    count: 33,
    only: "n",
    ar: { a: "الْحَمْدُ لِلَّهِ" },
    sv: { a: "All lovprisning tillhör Allah." },
    fadl: "Fatima och Ali bad Profeten ﷺ om en tjänare. Han lärde dem i stället att säga detta när de gick och lade sig, och sa att det var bättre för dem än en tjänare.",
    source: "al-Bukhari 3705, Muslim 2727."
  },
  {
    id: "takbir",
    title: "Allah är störst",
    count: 34,
    only: "n",
    ar: { a: "اللَّهُ أَكْبَرُ" },
    sv: { a: "Allah är störst." },
    fadl: "Fatima och Ali bad Profeten ﷺ om en tjänare. Han lärde dem i stället att säga detta när de gick och lade sig, och sa att det var bättre för dem än en tjänare.",
    source: "al-Bukhari 3705, Muslim 2727."
  },
  {
    id: "rabba",
    title: "Du är den Förste och den Siste",
    count: 1,
    only: "n",
    ar: { a: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْأَرْضِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ، اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ" },
    sv: { a: "O Allah, de sju himlarnas Herre, jordens Herre och den väldiga tronens Herre – vår Herre och allting Herre. Du som får kornet och kärnan att gro, och som sände ner Toran, Evangeliet och Koranen. Jag söker skydd hos Dig mot det onda i allt som Du håller i Din hand. O Allah, Du är den Förste – det finns inget före Dig. Du är den Siste – det finns inget efter Dig. Du är den Högste – det finns inget över Dig. Du är den Närmaste – det finns inget bortom Dig. Betala våra skulder åt oss och rädda oss från fattigdom." },
    fadl: "Profeten ﷺ lärde sina följeslagare att säga detta när de lade sig på höger sida för att sova.",
    source: "Muslim 2713."
  },
  {
    id: "atamana",
    title: "Tack för mat, dryck och ett hem",
    count: 1,
    only: "n",
    ar: { a: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ" },
    sv: { a: "All lovprisning tillhör Allah, som har gett oss mat och dryck, som har gett oss det vi behöver och gett oss ett hem. Hur många finns det inte som saknar någon som sörjer för dem och ger dem tak över huvudet." },
    fadl: "Profeten ﷺ sa detta när han gick och lade sig – en stund av tacksamhet för det man så lätt tar för givet.",
    source: "Muslim 2715."
  },
  {
    id: "n-alim",
    title: "Du som vet det dolda",
    count: 1,
    only: "n",
    ar: { a: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ" },
    sv: { a: "O Allah, Du som vet både det dolda och det synliga, som skapade himlarna och jorden, Herre och Ägare av allting. Jag vittnar om att det inte finns någon gud värd dyrkan förutom Du. Jag söker skydd hos Dig mot det onda i mig själv, mot det onda från Satan och hans lockelser, och mot att jag gör något ont mot mig själv eller mot en annan muslim." },
    fadl: "Profeten ﷺ lärde Abu Bakr att säga detta på morgonen, på kvällen och när han går och lägger sig.",
    source: "at-Tirmidhi 3392, Abu Dawud 5067."
  },
  {
    id: "aslamtu",
    title: "Jag överlämnar mig till Dig",
    count: 1,
    only: "n",
    how: "Säg detta som det sista innan du somnar.",
    ar: { a: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ" },
    sv: { a: "O Allah, jag överlämnar mig själv till Dig, jag lämnar mina angelägenheter åt Dig, jag vänder mitt ansikte mot Dig och jag lutar min rygg mot Dig – med hopp och fruktan inför Dig. Det finns ingen tillflykt och ingen räddning från Dig utom hos Dig. Jag tror på Din Bok som Du har sänt ner och på Din profet som Du har sänt." },
    fadl: "Profeten ﷺ sa: Om du säger detta som det sista innan du somnar och dör samma natt, då dör du på fitra – den rena naturen.",
    source: "al-Bukhari 247, Muslim 2710."
  }
];
