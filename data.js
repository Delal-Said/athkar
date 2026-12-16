// Morgon- och kvällsadhkar enligt Hisn al-Muslim (Sa'id al-Qahtani).
// ar / sv: { s: morgon, m: kväll } – om bara "a" anges gäller samma text båda gångerna.
// only: "s" = bara morgon, "m" = bara kväll.
// audio: lägg ljudfiler i audio/ med namnet <id>-s.mp3 / <id>-m.mp3 (eller <id>.mp3 om samma).

window.ADHKAR = [
  {
    id: "kursi",
    title: "Ayat al-Kursi",
    count: 1,
    ar: { a: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\n﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾" },
    sv: { a: "Jag söker skydd hos Allah mot den förbannade Satan.\nGud – ingen är värd dyrkan utom han, den Levande, alltings Upprätthållare. Varken slummer eller sömn drabbar honom. Allt i himlarna och på jorden tillhör honom. Vem kan medla hos honom utan hans tillåtelse? Han känner till allt som har skett i deras förflutna och allt som ska ske i deras framtid. De kan inte omfatta något av hans kunskap, annat än det han själv vill göra tillgängligt. Hans fotpall omsluter himlarna och jorden, och det tynger honom inte att bevara dem. Han är den Höge, den Väldige. (Koranen 2:255)" },
    fadl: "Den som läser Ayat al-Kursi på morgonen är skyddad mot jinner tills det blir kväll. Den som läser den på kvällen är skyddad tills det blir morgon.",
    source: "al-Hakim (1/562), an-Nasa'i i 'Amal al-Yawm wal-Layla. Bedömd som autentisk av al-Albani (Sahih at-Targhib 662). Svensk översättning av versen: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "ikhlas",
    title: "Surat al-Ikhlas",
    count: 3,
    ar: { a: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾" },
    sv: { a: "I Allahs namn, den Nåderike, den Barmhärtige.\nSäg: ”Han är Gud, den Ende. Gud är den Suveräne [som alla varelser behöver]. Han har varken fött eller blivit född, och ingen är hans like.” (Koranen 112)" },
    fadl: "Profeten ﷺ sa: Läs al-Ikhlas, al-Falaq och an-Nas tre gånger på morgonen och kvällen – de räcker för dig mot allt.",
    source: "Abu Dawud 5082, at-Tirmidhi 3575. Svensk översättning av suran: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "falaq",
    title: "Surat al-Falaq",
    count: 3,
    ar: { a: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾" },
    sv: { a: "I Allahs namn, den Nåderike, den Barmhärtige.\nSäg: ”Jag söker skydd hos morgonljusets Herre, mot det onda i det han har skapat, och mot det onda i nattens mörker när det tätnar, och mot det onda hos de som blåser på knutar [för att binda en besvärjelse], och mot den avundsjukes ondska, när avunden griper honom.” (Koranen 113)" },
    fadl: "Tillsammans med al-Ikhlas och an-Nas: läs dem tre gånger morgon och kväll – de räcker för dig mot allt.",
    source: "Abu Dawud 5082, at-Tirmidhi 3575. Svensk översättning av suran: Rowad-översättningen, QuranEnc.com, version 1.0.2."
  },
  {
    id: "nas",
    title: "Surat an-Nas",
    count: 3,
    ar: { a: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ﴾" },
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
      s: "O Allah, denna morgon tar jag Dig till vittne, och jag tar dem som bär Din tron, Dina änglar och hela Din skapelse till vittnen: att Du är Allah, att det inte finns någon gud utom Du, den Ende utan partner, och att Muhammad är Din tjänare och Ditt sändebud.",
      m: "O Allah, denna kväll tar jag Dig till vittne, och jag tar dem som bär Din tron, Dina änglar och hela Din skapelse till vittnen: att Du är Allah, att det inte finns någon gud utom Du, den Ende utan partner, och att Muhammad är Din tjänare och Ditt sändebud."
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
    sv: { a: "O Allah, Du som vet både det dolda och det synliga, som skapade himlarna och jorden, Herre och Ägare av allting. Jag vittnar om att det inte finns någon gud utom Du. Jag söker skydd hos Dig mot det onda i mig själv, mot det onda från Satan och hans lockelser, och mot att jag gör något ont mot mig själv eller mot en annan muslim." },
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
  }
];
