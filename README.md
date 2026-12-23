# Adhkar – Morgon & Kväll

En enkel webbapp för mobilen med **Adhkar al-Sabah** (morgon) och **Adhkar al-Masa** (kväll) enligt *Hisn al-Muslim*.

- Arabisk text med svensk översättning på lättläst svenska
- Ljudknapp vid varje dhikr
- Räknare (1, 3, 4, 7, 10, 100 gånger) som nollställs automatiskt varje dag
- Knappen **Belöning** visar vad Profeten ﷺ sa om varje dhikr, med källa
- Påminnelser via telefonens kalender (.ics-fil, dagliga notiser)
- Fungerar utan internet när den har lagts till på hemskärmen
- Ljust tema på morgonen, mörkt på kvällen

## Filer

| Fil | Innehåll |
|---|---|
| `index.html` | Sidan och utseendet |
| `app.js` | Räknare, ljud, påminnelser, inställningar |
| `data.js` | Alla adhkar: arabiska, svenska, antal, belöning, källa |
| `audio/` | Ljudfiler (se `audio/audio.js`) |
| `sw.js` | Gör appen tillgänglig offline |

## Ljud

Inspelningarna kommer från Hisn al-Muslims officiella ljudsamling (hisnmuslim.com), hämtade via det öppna projektet [Islamic-Pro-azkar-API](https://github.com/YousefAsalya/Islamic-Pro-azkar-API) (MIT-licens, se `audio/LICENSE-Islamic-Pro-azkar-API.txt`). De är omkodade till mono 64 kbit/s.

Inspelningarna läser morgonversionen. På kvällen visar appen vilka ord som skiljer sig. Kopplingen mellan dhikr och fil finns i `audio/audio.js`. Vill du byta en inspelning: lägg den nya filen i `audio/`, ändra filnamnet i `audio/audio.js` och höj versionen i `sw.js`.

## Typsnitt

Arabiska texten visas med Amiri (SIL Open Font License, se `fonts/OFL-Amiri.txt`).


## Natt (före sömnen)

En valbar nattflik (Inställningar → Visa nattflik) med adhkar före sömnen enligt Hisn al-Muslim, al-Baqara 2:285–286 och Surat al-Mulk i ett scrollbart kort.

- Ljud för adhkar före sömnen: Hisn al-Muslim via Islamic-Pro-azkar-API (MIT).
- Recitation av al-Baqara och al-Mulk: Saad al-Ghamdi via semarketir/quranjson (MIT), se audio/LICENSE-quranjson.txt.
- Arabisk Koran-text (uthmani): QuranEnc.com via npm-paketet quran-json (CC BY-SA 4.0).
- Nattens ljud laddas ner för offlinebruk först när nattfliken slås på.
