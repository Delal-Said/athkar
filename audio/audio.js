// Inspelat ljud för varje dhikr (id i data.js → fil i den här mappen).
// Källa: Hisn al-Muslims officiella ljud (hisnmuslim.com), hämtat via det öppna
// projektet Islamic-Pro-azkar-API (MIT-licens, se LICENSE-Islamic-Pro-azkar-API.txt).
// Filerna är omkodade till mono 64 kbit/s, och uppläsarens angivelse av antal gånger
// (t.ex. "ثلاث مرات") i slutet är bortklippt. bika-m.mp3 är kvällsversionen ur samma inspelning.
// ikhlas/falaq/nas är delade ur en gemensam inspelning vid pauserna före varje basmala.
//
// Inspelningarna läser morgonversionen. För ad'iyah där kvällsversionen har andra ord
// (t.ex. أمسينا i stället för أصبحنا) visas en kort förklaring på kvällen.
window.AUDIO = {
  // Natt (före sömnen). hander = al-Ikhlas, al-Falaq och an-Nas efter varandra.
  // baqara och n-mulk: Saad al-Ghamdis recitation, vers för vers ur projektet
  // semarketir/quranjson (MIT-licens), ihopsatta per kort. tasbih/tahmid/takbir: Hisn al-Muslim 106, uppdelad och utan uppräknade antal.
  hander: "hander.mp3", "n-kursi": "kursi.mp3", baqara: "baqara.mp3",
  "n-mulk": "n-mulk.mp3",
  janbi: "janbi.mp3", khalaqta: "khalaqta.mp3", qini: "qini.mp3", amutu: "amutu.mp3",
  tasbih: "tasbih.mp3", tahmid: "tahmid.mp3", takbir: "takbir.mp3", rabba: "rabba.mp3", atamana: "atamana.mp3", "n-alim": "alim.mp3", aslamtu: "aslamtu.mp3",

  kursi: "kursi.mp3",
  ikhlas: "ikhlas.mp3",
  falaq: "falaq.mp3",
  nas: "nas.mp3",
  mulk: "mulk.mp3",
  bika: { s: "bika.mp3", m: "bika-m.mp3" },
  istighfar: "istighfar.mp3",
  ushhiduk: "ushhiduk.mp3",
  nima: "nima.mp3",
  afini: "afini.mp3",
  hasbi: "hasbi.mp3",
  afw: "afw.mp3",
  alim: "alim.mp3",
  bismillah: "bismillah.mp3",
  raditu: "raditu.mp3",
  hayy: "hayy.mp3",
  khayr: "khayr.mp3",
  fitra: "fitra.mp3",
  subhan100: "subhan100.mp3",
  tahlil: "tahlil.mp3",
  adada: "adada.mp3",
  ilm: "ilm.mp3",
  tawba: "tawba.mp3",
  kalimat: "kalimat.mp3",
  salat: "salat.mp3"
};

// Visas under ljudknappen i vissa fall.
window.AUDIO_NOTES = {
  all: {},
  m: {
    mulk: "Inspelningen är morgonversionen. På kvällen säger du أَمْسَيْنَا وَأَمْسَى (amsayna wa amsa) och هَذِهِ اللَّيْلَةِ (denna natt), som i texten ovan.",
    ushhiduk: "Inspelningen är morgonversionen. På kvällen säger du أَمْسَيْتُ (amsaytu) i stället för أَصْبَحْتُ.",
    nima: "Inspelningen är morgonversionen. På kvällen säger du أَمْسَى (amsa) i stället för أَصْبَحَ.",
    khayr: "Inspelningen är morgonversionen. På kvällen säger du أَمْسَيْنَا och هَذِهِ اللَّيْلَةِ (denna natt), som i texten ovan.",
    fitra: "Inspelningen är morgonversionen. På kvällen säger du أَمْسَيْنَا (amsayna) i stället för أَصْبَحْنَا."
  }
};
