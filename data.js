// Complete first-version sourced genealogy data basis + Mama's 27 Dec 2026 confirmations + Papa's 29 Dec 2026 notes + Papa's 31 Dec 2026 letter (Lokhorst and Tekelenburg lines).
// Strict rule: Fact (from primary records or explicitly marked Family) is never mixed with Historical Context.

const DA = id => "https://www.drentsarchief.nl/onderzoeken/genealogie/zoeken/deeds/" + id;
const KB = id => "https://resolver.kb.nl/resolve?urn=" + id;
const AG = id => "http://allegroningers.nl/zoeken-op-naam/deeds/" + id;
const OA = (a, id) => "https://www.openarchieven.nl/" + a + ":" + id + "/en";

window.FAMILY_DATA = (() => {
  const LV = {
    proven: "Proven",
    strong: "Strong",
    probable: "Probable",
    family: "Family",
    unproven: "Lead"
  };

  const SRC = {
    n1951: {
      t: "Emmer Courant, 23 Feb 1951: Burgerlijke Stand Coevorden (15–22 Feb)",
      u: KB("MMGEM01:163337023:mpeg21:a00065"),
      k: "newspaper",
      date: "23 Feb 1951",
      year: 1951,
      place: "Coevorden",
      archive: "Delpher · KB",
      q: "COEVORDEN, 15-22 Febr. Geboren: Willem Jan z v J de Vries en S J Lokhorst"
    },
    n1959: {
      t: "Nieuwsblad van het Noorden, Apr 1959: Death notice Hendrik Jan Dethmers (excluded lead)",
      u: KB("ddd:010678158:mpeg21:a0109"),
      k: "newspaper",
      date: "Apr 1959",
      year: 1959,
      place: "Haarlem / Veendam",
      archive: "Delpher · KB"
    },
    ag_b1907: {
      img: "assets/scans/ag_b1907.jpg",
      thumb: "assets/scans/thumbs/ag_b1907.jpg",
      t: "Birth deed, Wedde 1907: Jan Willem Dethmers",
      u: AG("3ca060df-82d1-c572-8e29-29cde0f2d172"),
      k: "deed",
      date: "10 Apr 1907",
      year: 1907,
      place: "Blijham, Wedde",
      archive: "AlleGroningers",
      q: "Child Jan Willem Dethmers, born 10-4-1907 Blijham gem. Wedde. Father Sijbolt Dethmers, 29 jaar, brievengaarder. Mother Grietje Kuilman."
    },
    ag_d1974: {
      img: "assets/scans/ag_d1974.jpg",
      thumb: "assets/scans/thumbs/ag_d1974.jpg",
      t: "Death record, Winschoten: Jan Willem Dethmers",
      u: AG("0ca4819c-1581-e3a9-2345-715bb0dbf98c"),
      k: "deed",
      date: "1 Jun 1974",
      year: 1974,
      place: "Winschoten",
      archive: "AlleGroningers",
      q: "nr. 173. Op een juni negentienhonderd vierenzeventig, te 18 uur, 40 minuten, is in de gemeente Winschoten overleden: Dethmers, Jan Willem, geboren te Wedde op 10 april 1907, wonende te Haarlem, gehuwd geweest met: Wissmann, Anna Margaretha, echtgenoot van: de Boer, Antje, zoon van: Dethmers, Sijbolt en van: Kuilman, Grietje. Deed drawn up 4 June 1974."
    },
    ag_b1904: {
      img: "assets/scans/ag_b1904.jpg",
      thumb: "assets/scans/thumbs/ag_b1904.jpg",
      t: "Birth deed, Wedde 1904: Aaltje Dethmers",
      u: AG("15f7d28e-05d8-3ab9-aa50-09a7e709f7df"),
      k: "deed",
      date: "9 Mar 1904",
      year: 1904,
      place: "Blijham, Wedde",
      archive: "AlleGroningers",
      q: "Father Sijbolt Dethmers, 26 jaar, brievengaarder. Mother Grietje Kuilman."
    },
    oa_m1935: {
      img: "assets/scans/oa_m1935.jpg",
      thumb: "assets/scans/thumbs/oa_m1935.jpg",
      t: "Marriage deed, Oisterwijk: Jules Joseph Marie Gimbrère & Aaltje Dethmers",
      u: OA("bhi", "84d26a6c-9356-41ac-cb83-93d905951dcf"),
      k: "deed",
      date: "31 Aug 1935",
      year: 1935,
      place: "Oisterwijk",
      archive: "Open Archieven · BHIC",
      q: "Groom Jules Joseph Marie Gimbrere, 49, born Tilburg; parents Alexander Mathias Gimbrere and Adriana Elisabeth Govers. Remark: widower of Othilie Bahlman, earlier widower of Elisabeth Hendrina Aghina. Bride Aaltje Dethmers, 31, born Wedde; parents Sijbolt Dethmers and Grietje Kuilman."
    },
    ag_m1901: {
      img: "assets/scans/ag_m1901.jpg",
      thumb: "assets/scans/thumbs/ag_m1901.jpg",
      t: "Marriage deed, Hoogezand: Sijbolt Dethmers & Grietje Kuilman",
      u: AG("d421dc9e-bbab-681c-5cfe-dee6029e6b1e"),
      k: "deed",
      date: "14 Nov 1901",
      year: 1901,
      place: "Hoogezand",
      archive: "AlleGroningers",
      q: "Groom Sijbolt Dethmers, 23, born Nieuw Scheemda, brievengaarder; parents Hessel Dethmers and Aaltje Derksema. Bride Grietje Kuilman, 25, born Windeweer gem. Hoogezand; parents Jan Willems Kuilman (also written Johannes Keuleman) and Aaltje van der Huizen."
    },
    ag_b1878: {
      img: "assets/scans/ag_b1878.jpg",
      thumb: "assets/scans/thumbs/ag_b1878.jpg",
      t: "Birth deed, Scheemda 1878: Sijbolt Dethmers",
      u: AG("f36025c4-ccba-850f-a53d-755b8d9950a0"),
      k: "deed",
      date: "5 Mar 1878",
      year: 1878,
      place: "Nieuw Scheemda",
      archive: "AlleGroningers",
      q: "Father Hessel Dethmers, 31 jaar, landbouwer. Mother Aaltje Derksema."
    },
    ag_d1953: {
      img: "assets/scans/ag_d1953.jpg",
      thumb: "assets/scans/thumbs/ag_d1953.jpg",
      t: "Death record (registered Groningen): Sijbolt Dethmers (aged 75)",
      u: AG("eaea2564-3860-730a-0b26-61178475f438"),
      k: "deed",
      date: "7 May 1953",
      year: 1953,
      place: "Amersfoort",
      archive: "AlleGroningers",
      q: "Born Scheemda. Parents Hessel Dethmers and Aaltje Derksema."
    },
    ag_d1938: {
      img: "assets/scans/ag_d1938.jpg",
      thumb: "assets/scans/thumbs/ag_d1938.jpg",
      t: "Death deed, Wedde: Grietje Kuilman (aged 62)",
      u: AG("4263e1ed-db98-8024-fbab-a710e166dce6"),
      k: "deed",
      date: "22 Apr 1938",
      year: 1938,
      place: "Wedde",
      archive: "AlleGroningers",
      q: "Born Hoogezand. Parents Jan Willems Kuilman and Aaltje van der Huizen."
    },
    ag_b1892: {
      img: "assets/scans/ag_b1892.jpg",
      thumb: "assets/scans/thumbs/ag_b1892.jpg",
      t: "Birth deed, Scheemda 1892: Diewer Katharina Dethmers",
      u: AG("c5c9628d-a18a-7d4f-a994-2e2673c25f36"),
      k: "deed",
      date: "7 Apr 1892",
      year: 1892,
      place: "Nieuw Scheemda",
      archive: "AlleGroningers",
      q: "Father Hessel Dethmers, 46 jaar, landbouwer. Mother Aaltje Derksema."
    },
    ag_m1919: {
      img: "assets/scans/ag_m1919.jpg",
      thumb: "assets/scans/thumbs/ag_m1919.jpg",
      t: "Marriage deed, Beerta: Hessel Jacob Schuth & Diewer Katharina Dethmers",
      u: AG("cd6954b1-5cc5-774e-c1d2-50bceafce0c7"),
      k: "deed",
      date: "20 Aug 1919",
      year: 1919,
      place: "Beerta",
      archive: "AlleGroningers",
      q: "Groom Hessel Jacob Schuth, 28, born Finsterwolde, bankdirecteur; parents Gerard Egbertus Schuth (gemeenteveldwachter) and Martje Plat. Bride Diewer Katharina Dethmers, 27, born Nieuw Scheemda, onderwijzeres (teacher); parents Hessel Dethmers and Aaltje Derksema."
    },
    ag_m1875: {
      img: "assets/scans/ag_m1875.jpg",
      thumb: "assets/scans/thumbs/ag_m1875.jpg",
      t: "Marriage deed, Beerta: Hessel Dethmers & Aaltje Derksema",
      u: AG("fef5948a-e296-8140-2899-20503120a4c2"),
      k: "deed",
      date: "30 Mar 1875",
      year: 1875,
      place: "Beerta",
      archive: "AlleGroningers",
      q: "Groom Hessel Dethmers, 28, born Nieuwolda, landbouwer; parents Sijbolt Hessels Dethmers (landbouwer) and Diever Jans Dethmers. Bride Aaltje Derksema, 22, born Beersterhogen gem. Beerta; parents Sieto Roberts Derksema and Harberdina Reinnink (landbouwersche)."
    },
    ag_d1892: {
      img: "assets/scans/ag_d1892.jpg",
      thumb: "assets/scans/thumbs/ag_d1892.jpg",
      t: "Death deed, Groningen 1892 nr 685: Aaltje Derksema (aged 39)",
      u: AG("f9dffb3e-076a-1f49-d543-c2eb4e5be877"),
      k: "deed",
      date: "17 Jul 1892",
      year: 1892,
      place: "Groningen",
      archive: "AlleGroningers",
      q: "Deceased Aaltje Derksema, 39 jaar, born Beerta; relation Hessel Dethmers. Parents Sieto Robert Derksema (landbouwer) and Harberdina Klaassens Reinink. Also transcribed in Beerta as 'elders overleden' (Beerta 1892 nr 53)."
    },
    ag_b1852: {
      img: "assets/scans/ag_b1852.jpg",
      thumb: "assets/scans/thumbs/ag_b1852.jpg",
      t: "Birth deed, Beerta 1852 nr 91: Aaltje Derksema",
      u: AG("465f39ed-7dec-2ee6-f2f8-9b742a18e7e7"),
      k: "deed",
      date: "24 Oct 1852",
      year: 1852,
      place: "Beersterhoogen, Beerta",
      archive: "AlleGroningers",
      q: "Child Aaltje Derksema, born 24-10-1852 Beersterhoogen gem. Beerta. Father Sieto Roberts Derksema, 49 jaar, landgebruiker. Mother Harberdina Reinnink."
    },
    olb_beerta: {
      t: "Gravestone register, Algemene Begraafplaats Beerta: grave of Hessel Sybolts Dethmers, Aaltje Derksema and Diewer Katharina Dethmers",
      u: "https://www.online-begraafplaatsen.nl/zerken.asp?command=showgraf&bgp=2408&grafid=1184555&char=D",
      k: "deed",
      date: "Gravestone",
      year: 1897,
      place: "Beerta",
      archive: "Online Begraafplaatsen · gravestone register",
      q: "Hessel Sybolts Dethmers 27-02-1847 to 27-08-1897 (Derksema). Aaltje Derksema 24-10-1852 to 17-07-1892 (Dethmers). Diewer Katharina Dethmers 07-04-1892 to 19-06-1984 (Schuth). All three listed under the same grave."
    },
    olb_blijham: {
      t: "Gravestone register, Algemene Begraafplaats Blijham (Oosteinde 31): Sijbolt Dethmers, Grietje Kuilman, Jan Willem Dethmers",
      u: "https://www.online-begraafplaatsen.nl/zerken.asp?bgp=1805&char=D&command=showpers",
      k: "deed",
      date: "Gravestone",
      year: 1974,
      place: "Blijham",
      archive: "Online Begraafplaatsen · gravestone register",
      q: "Sijbolt Dethmers 05-03-1878 to 07-05-1953 (Kuilman). Grietje Kuilman 16-11-1875 to 22-04-1938 (Dethmers). Jan Willem Dethmers 10-04-1907 to 01-06-1974 (Boer)."
    },
    ag_d1897: {
      img: "assets/scans/ag_d1897.jpg",
      thumb: "assets/scans/thumbs/ag_d1897.jpg",
      t: "Death deed, Beerta: Hessel Dethmers (aged 50)",
      u: AG("02a11454-d2ae-e3c9-463e-94cf5caa9bdd"),
      k: "deed",
      date: "27 Aug 1897",
      year: 1897,
      place: "Beerta",
      archive: "AlleGroningers",
      q: "Born Nieuwolda, logementhouder (innkeeper). Parents Sijbolt Hessels Dethmers and Diever Jans Dethmers. Partner Aaltje Derksema."
    },
    oa_vl1921: {
      t: "Population register Vlissingen (1921–1938): Alke de Boer household",
      u: OA("zar", "162DF4C3-9145-4A87-8A55-7CA618B71B65"),
      k: "deed",
      date: "1921–1938",
      year: 1921,
      place: "Vlissingen",
      archive: "Zeeuws Archief",
      q: "Alke de Boer, born 13-12-1891 Vlieland. Neeltje Johanna van Leeuwen, born 12-09-1897. Children: Antje, born 07-10-1917 Velsen; Willem, born 09-08-1919 Den Helder; Alke, born 23-01-1922 Den Helder; Neeltje Johanna, born 21-09-1923; Johanna, born 01-12-1936 Vlissingen."
    },
    oa_m1917: {
      t: "Marriage deed, Velsen: Alke de Boer & Neeltje Johanna van Leeuwen",
      u: OA("nha", "67A2A5C0-104D-4C4B-93BC-FE9143DAC4A4"),
      k: "deed",
      date: "1 Mar 1917",
      year: 1917,
      place: "Velsen",
      archive: "Noord-Hollands Archief",
      q: "Groom Alke de Boer, 25, born Vlieland, loodsleerling (apprentice pilot); parents Jan de Boer (loods, pilot) and Antje Bruin. Bride Neeltje Johanna van Leeuwen, 19, born Den Helder; parents Willem van Leeuwen and Johanna de Groot."
    },
    oa_m1942: {
      t: "Marriage deed, Amsterdam: Jan Hendrik Augustus Molleman & Antje de Boer",
      u: OA("nha", "13A3A7AD-E25E-4684-ABEC-B1AE642A4924"),
      k: "deed",
      date: "23 Jun 1942",
      year: 1942,
      place: "Amsterdam",
      archive: "Noord-Hollands Archief",
      q: "Groom Jan Hendrik Augustus Molleman, 31, born Amsterdam, slager (butcher); parents Dirk Molleman (slager) and Geertruida Vreeken. Bride Antje de Boer, 24, born Velsen; parents Alke de Boer (rijksloods) and Neeltje Johanna van Leeuwen. Remark: divorce 25-02-1950."
    },
    oa_m1942b: {
      t: "Marriage deed, Amsterdam: Pieter Velthuijsen & Neeltje Johanna de Boer",
      u: OA("nha", "4C9C3078-43D3-46FE-AE95-6CAD9B8CE67C"),
      k: "deed",
      date: "10 Nov 1942",
      year: 1942,
      place: "Amsterdam",
      archive: "Noord-Hollands Archief",
      q: "Bride Neeltje Johanna de Boer, 19, born Velsen; parents Alke de Boer (loods) and Neeltje Johanna van Leeuwen. Groom Pieter Velthuijsen, 25, scheepsbouwer, born Oostzaan."
    },
    oa_d1952: {
      t: "Death record, Egmond aan Zee: Neeltje Johanna van Leeuwen (aged 55)",
      u: OA("nha", "A53B4677-ABC1-4C77-A38F-4C885FB4F5DC"),
      k: "deed",
      date: "30 Sep 1952",
      year: 1952,
      place: "Egmond aan Zee",
      archive: "Noord-Hollands Archief",
      q: "Born Den Helder. Partner Alke de Boer. Parents Willem van Leeuwen and Johanna de Groot."
    },
    na_leer1: {
      t: "Rode Kruis Arbeidsinzet (inv. 565), Kreis Leer: List of Dutch nationals",
      u: "https://www.nationaalarchief.nl/onderzoeken/index/nt00475/AE764814",
      k: "deed",
      date: "4 Jun 1945",
      year: 1945,
      place: "Leer, East Frisia",
      archive: "Nationaal Archief",
      q: "Dethmers | Jan Willem | Kraftf. [Kraftfahrer, driver] | 10.4.07 | Welve [misreading of Wedde] | Niederlande | Leer | Aug.Str. 21 | gemeldet am 4.6.45"
    },
    na_leer2: {
      t: "Rode Kruis Arbeidsinzet (inv. 565), Kreis Leer: Second copy of list",
      u: "https://www.nationaalarchief.nl/onderzoeken/index/nt00475/AE764778",
      k: "deed",
      date: "1945–1946",
      year: 1945,
      place: "Leer, East Frisia",
      archive: "Nationaal Archief"
    },
    na_asch: {
      t: "Rode Kruis Arbeidsinzet (inv. 426), Kreis Aschendorf-Hümmling: Health insurance list",
      u: "https://www.nationaalarchief.nl/onderzoeken/index/nt00475/AE489117",
      k: "deed",
      date: "1944–1945",
      year: 1944,
      place: "Papenburg / Aschendorf",
      archive: "Nationaal Archief",
      q: "Arbeitgeber [employer]: Landratsamt, Aschendorf. 547 | Dethmers | Jan | 10.4.07 | Holländer | Austrittstag [date left]: -"
    },
    cabr: {
      t: "Oorlog voor de Rechter (CABR name list, 2.09.09): Jan Willem Dethmers",
      u: "https://oorlogvoorderechter.nl/verdachte/?id=386876",
      k: "deed",
      date: "Post-1945",
      year: 1946,
      place: "Groningen / Leer",
      archive: "Nationaal Archief · CABR",
      q: "Jan Willem Dethmers is onderzocht. De zaak is afgehandeld door een speciale openbaar aanklager. Geboren Wedde, 10 april 1907. Woonplaats Leer (DE). Inventarisnummer 110957 (dossier 710), gescand. Betrokken instelling: Procureur-Fiscaal te Groningen."
    },
    hga1913: {
      t: "Haags Gemeentearchief, population register (gezinskaarten 1913–1939): Jan Willem Dethmers",
      u: "https://hdl.handle.net/21.12124/B153BC0B23B547CA8D7C9FBAD2AF9876",
      k: "deed",
      date: "1913–1939",
      year: 1930,
      place: "The Hague",
      archive: "Haags Gemeentearchief"
    },
    n1923: {
      t: "Winschoter Courant, 21 Apr 1923: Agenda of Wedde council",
      u: KB("MMRHCG03:163457046:mpeg21:a00030"),
      k: "newspaper",
      date: "21 Apr 1923",
      year: 1923,
      place: "Wedde",
      archive: "Delpher · KB",
      q: "Eedsaflegging S. Dethmers, benoemd Gemeente Ontvanger"
    },
    n1941: {
      t: "Winschoter Courant, 16 Jan 1941: Police court report",
      u: KB("MMRHCG03:163510007:mpeg21:a00086"),
      k: "newspaper",
      date: "16 Jan 1941",
      year: 1941,
      place: "Wedde",
      archive: "Delpher · KB",
      q: "Hij had de gemeente-ontvanger van Wedde, de heer S. Dethmers beleedigd, omdat deze hem een dwangbevel had gezonden, wegens het niet voldoen der hondenbelasting."
    },
    n1928: {
      t: "Het Centrum, 23 Nov 1928: University exams Groningen",
      u: KB("ddd:010002712:mpeg21:a0043"),
      k: "newspaper",
      date: "23 Nov 1928",
      year: 1928,
      place: "Groningen",
      archive: "Delpher · KB",
      q: "bevorderd tot arts ... mej. A. Dethmers geboren te Wedde."
    },
    n1929: {
      t: "Overijsselsch Dagblad, 16 Apr 1929: Hellendoorn appointment",
      u: KB("MMKB23:003553034:mpeg21:a00026"),
      k: "newspaper",
      date: "16 Apr 1929",
      year: 1929,
      place: "Hellendoorn",
      archive: "Delpher · KB",
      q: "Tot arts aan het Volkssanatorium alhier is benoemd mej. A. Dethmers te Groningen."
    },
    na_ctx: {
      t: "Nationaal Archief: Searching Dutch forced labourers (Arbeidsinzet) in WWII",
      u: "https://www.nationaalarchief.nl/onderzoeken/nieuws/zelf-zoeken-naar-nederlandse-tewerkgestelden-uit-de-tweede-wereldoorlog",
      k: "context",
      archive: "Nationaal Archief"
    },
    b1918: {
      img: "assets/scans/b1918.jpg",
      thumb: "assets/scans/thumbs/b1918.jpg",
      t: "Birth deed, Smilde 1918 nr 23: Jacob de Vries",
      u: DA("fa177cc6-a86e-f862-ca68-a29eb9732aa0"),
      k: "deed",
      date: "19 Feb 1918",
      year: 1918,
      place: "Kloosterveen, Smilde",
      archive: "Drents Archief",
      q: "Nr. 23. On 19 February 1918 Willem de Vries, 39, landbouwer, living in Smilde, declared that his wife Wijbigje Meinders, without occupation, gave birth that day at 5 in the morning in Kloosterveen, in this municipality, to a boy named Jacob."
    },
    m1915: {
      img: "assets/scans/m1915.jpg",
      thumb: "assets/scans/thumbs/m1915.jpg",
      t: "Marriage deed, Smilde 1915 nr 37: Willem de Vries & Wijbigje Meinders",
      u: DA("9ef8b3d6-9c0e-45b9-84c3-a73f10692a04"),
      k: "deed",
      date: "10 Dec 1915",
      year: 1915,
      place: "Smilde",
      archive: "Drents Archief",
      q: "Groom Willem de Vries, landbouwer, 37, born Smilde; parents Klaas de Vries (deceased) and Eva Katrina Bakker. Bride Wijbigje Meinders, 20, born Smilde; parents Jacob Meinders and Margje Popken, both deceased; guardian of the bride Johannes Ossel."
    },
    d1930: {
      img: "assets/scans/d1930.jpg",
      thumb: "assets/scans/thumbs/d1930.jpg",
      t: "Death deed, Smilde 1930 nr 53: Willem de Vries",
      u: DA("ffa9060d-3628-4268-be36-ec59cfcac754"),
      k: "deed",
      date: "3 Nov 1930",
      year: 1930,
      place: "Smilde",
      archive: "Drents Archief",
      q: "Deceased Willem de Vries, 52, arbeider, born Smilde, husband of Wijbigje Meinders; son of Klaas de Vries and Eva Katrina Bakker."
    },
    bev_smilde: {
      t: "Population registers Smilde: Jacob de Vries (b. 19-02-1918)",
      u: DA("47f85bc0-a4f7-4423-b4a8-52338c22c105"),
      k: "deed",
      date: "1918–1939",
      year: 1918,
      place: "Smilde",
      archive: "Drents Archief",
      q: "Jacob de Vries, born 19-02-1918, entered in the Smilde population registers, volume 7-I (1900–1921) and volume 8 (1920–1939)."
    },
    s1916: { t: "Birth deed, Smilde 1916 nr 75: Eva Katrina de Vries", u: DA("f0dc7547-4c17-17a9-e561-7b9737d8bd61"), k: "deed", date: "12 May 1916", year: 1916, place: "Bovensmilde", archive: "Drents Archief", q: "Child Eva Katrina de Vries, born 12-05-1916 Bovensmilde. Father Willem de Vries, landbouwer, 37. Mother Wijbigje Meinders." },
    s1919: { t: "Birth deed, Smilde 1919 nr 93: Margje de Vries", u: DA("23765870-70e2-991b-f0b8-3328704cc768"), k: "deed", date: "10 May 1919", year: 1919, place: "Smilde", archive: "Drents Archief", q: "Child Margje de Vries, born 10-05-1919 Smilde. Father Willem de Vries, landbouwer, 40. Mother Wijbigje Meinders." },
    s1920: { t: "Birth deed, Smilde 1920 nr 215: Klaas de Vries", u: DA("3ffbdc17-ad90-2551-e38c-5242c2e4f7c0"), k: "deed", date: "2 Dec 1920", year: 1920, place: "Smilde", archive: "Drents Archief", q: "Child Klaas de Vries, born 02-12-1920 Smilde. Father Willem de Vries, landbouwer, 42. Mother Wijbigje Meinders." },
    s1922: { t: "Birth deed, Smilde 1922 nr 135: Gerrit de Vries", u: DA("fb51f67c-497e-b6d7-e41c-06442606375b"), k: "deed", date: "9 Jul 1922", year: 1922, place: "Smilde", archive: "Drents Archief", q: "Child Gerrit de Vries, born 09-07-1922 Smilde. Father Willem de Vries, landbouwer, 43. Mother Wijbigje Meinders." },
    s1924: { t: "Birth deed, Smilde 1924 nr 70: Pieter de Vries", u: DA("7bdf241f-8895-faad-ffca-4596809722d2"), k: "deed", date: "15 Apr 1924", year: 1924, place: "Bovensmilde", archive: "Drents Archief", q: "Child Pieter de Vries, born 15-04-1924 Bovensmilde. Father Willem de Vries, arbeider, 45. Mother Wijbigje Meinders." },
    m1942s: { t: "Marriage deed, Smilde 1942 nr 35: Jan van der Wijk & Eva Katrina de Vries", u: DA("059b67d7-10ef-a978-dc15-2ae3f7b509f8"), k: "deed", date: "18 Jun 1942", year: 1942, place: "Smilde", archive: "Drents Archief", q: "Groom Jan van der Wijk, timmerman, 23, born Opsterland. Bride Eva Katrina de Vries, 26, born Smilde; father Willem de Vries (deceased); mother Wijbigje Meinders, brugafdraaister." },
    m1944r: { t: "Marriage deed, Rolde 1944 nr 5: Klaas de Vries & Ogiena Haandrikman", u: DA("8548bb7d-979e-9864-42f1-7721cf1f5d23"), k: "deed", date: "18 Mar 1944", year: 1944, place: "Rolde", archive: "Drents Archief", q: "Groom Klaas de Vries, landarbeider, 23, born Smilde; father Willem de Vries (deceased); mother Wijbigje Meinders. Bride Ogiena Haandrikman, 24, born Rolde." },
    m1950s: { t: "Marriage deed, Smilde 1950 nr 3: Albert van Dalen & Angenis de Vries", u: DA("0707cc8c-dcf7-7e0f-cece-db84feb78091"), k: "deed", date: "19 Jan 1950", year: 1950, place: "Smilde", archive: "Drents Archief", q: "Groom Albert van Dalen, landarbeider, 23, born Beilen. Bride Angenis de Vries, dienstbode, 19, born Smilde; father Willem de Vries (deceased); mother Wijbigje Meinders." },
    b1879: {
      img: "assets/scans/b1879.jpg",
      thumb: "assets/scans/thumbs/b1879.jpg",
      t: "Birth deed, Anloo 1879: Reinier Lokhorst",
      u: DA("904aee55-2bac-4c63-8339-5dacb1067c8f"),
      k: "deed",
      date: "6 Jan 1879",
      year: 1879,
      place: "Eext, Anloo",
      archive: "Drents Archief",
      q: "Father Willem Lokhorst, 27, tolgaarder. Mother Sophia Bruining."
    },
    m1875: {
      img: "assets/scans/m1875.jpg",
      thumb: "assets/scans/thumbs/m1875.jpg",
      t: "Marriage deed, Anloo: Jan Willem Lokhorst & Sophia Bruining",
      u: DA("d8b0c402-3fe7-4750-95c9-650a956fe33a"),
      k: "deed",
      date: "21 Aug 1875",
      year: 1875,
      place: "Anloo",
      archive: "Drents Archief",
      q: "Groom Jan Willem Lokhorst, boerenknecht, 24, born Oldebroek; parents Reinder Lokhorst and Wijnandina Hendriks. Bride Sophia Bruining, arbeidster, 21, born Anloo; parents Frederik Christiaans Bruining and Jakobje Stel."
    },
    d1931: {
      img: "assets/scans/d1931.jpg",
      thumb: "assets/scans/thumbs/d1931.jpg",
      t: "Death deed, Zuidlaren: Jan Willem Lokhorst (aged 80)",
      u: DA("4359f7c0-8a44-c12d-fcae-dda4cc788b23"),
      k: "deed",
      date: "11 Feb 1931",
      year: 1931,
      place: "Schuilingsoord, Zuidlaren",
      archive: "Drents Archief"
    },
    d1943: {
      img: "assets/scans/d1943.jpg",
      thumb: "assets/scans/thumbs/d1943.jpg",
      t: "Death deed, Zuidlaren: Sophia Bruining (aged 88)",
      u: DA("575bf006-b04b-5993-53b1-63781deb26fe"),
      k: "deed",
      date: "5 Mar 1943",
      year: 1943,
      place: "Schuilingsoord, Zuidlaren",
      archive: "Drents Archief"
    },
    b1894: {
      img: "assets/scans/b1894.jpg",
      thumb: "assets/scans/thumbs/b1894.jpg",
      t: "Birth deed, Smilde 1894 nr 157: Wijbigje Meinders",
      u: DA("e5d7f2a1-e6dd-4d5e-b1d4-38b074068479"),
      k: "deed",
      date: "24 Dec 1894",
      year: 1894,
      place: "Hoogersmilde, Smilde",
      archive: "Drents Archief",
      q: "Child Wijbigje Meinders, girl, born 24-12-1894 in Hoogersmilde. Father Jacob Meinders, 38, landbouwer. Mother Margje Popken, without occupation. Deed dated 27-12-1894."
    },
    bev_wdv: {
      t: "Population register Smilde: Willem de Vries (b. 04-10-1878)",
      u: DA("3142fa4f-c671-412e-a417-01150d85dd05"),
      k: "deed",
      date: "4 Oct 1878",
      year: 1878,
      place: "Smilde",
      archive: "Drents Archief",
      q: "Willem de Vries, born 04-10-1878, entered in the Smilde population register."
    },
    m1921: {
      img: "assets/scans/m1921.jpg",
      thumb: "assets/scans/thumbs/m1921.jpg",
      t: "Marriage deed, Amsterdam 1921 nr 704: Jan Willem Lokhorst & Bougiena Tekelenburg",
      u: OA("nha", "3729107A-22DC-4BF7-B6D5-C7F4662D0023"),
      k: "deed",
      date: "17 Aug 1921",
      year: 1921,
      place: "Amsterdam",
      archive: "Noord-Hollands Archief",
      q: "17 August 1921, Amsterdam. Jan Willem Lokhorst, werkman, born in the municipality of Zuidlaren, living in Amsterdam, 33, son of Jan Willem Lokhorst, werkman, and Sophia Bruining, without occupation, both living in Zuidlaren. Bougiena Tekelenburg, without occupation, born in the municipality of Groningen, living in Amsterdam, 27, daughter of Adriaan Hinderikus Tekelenburg, deceased, and Johanna Aggenieta van Stroe, without occupation, living in Groningen. The bride's mother consented by authentic deed. Witnesses: Jan Frederik Budding, brother-in-law of the bride, diamantslijper (diamond polisher), 48, and Johan Houthuijzen, without occupation, 72, both of Amsterdam. Signed J.W. Lokhorst and B. Tekelenburg."
    },
    b1887: {
      img: "assets/scans/b1887.jpg",
      thumb: "assets/scans/thumbs/b1887.jpg",
      t: "Birth deed, Zuidlaren 1887 nr 53: Jan Willem Lokhorst",
      u: DA("1879943b-9921-4410-8f17-28e7a870f697"),
      k: "deed",
      date: "4 Dec 1887",
      year: 1887,
      place: "Zuidlaren",
      archive: "Drents Archief",
      q: "Child Jan Willem Lokhorst, boy, born 04-12-1887 in Zuidlaren. Father Jan Willem Lokhorst, 36, tolpachter. Mother Sophia Bruining, without occupation."
    },
    b1890: {
      img: "assets/scans/b1890.jpg",
      thumb: "assets/scans/thumbs/b1890.jpg",
      t: "Birth deed, Zuidlaren 1890 nr 57: Jacoba Lokhorst",
      u: DA("8e0d76d3-83f2-4944-8368-25522490f2ee"),
      k: "deed",
      date: "28 Oct 1890",
      year: 1890,
      place: "Zuidlaren",
      archive: "Drents Archief",
      q: "Child Jacoba Lokhorst, girl, born 28-10-1890 in Zuidlaren. Father Jan Willem Lokhorst, tolpachter. Mother Sophia Bruining, without occupation."
    },
    b1881: {
      img: "assets/scans/b1881.jpg",
      thumb: "assets/scans/thumbs/b1881.jpg",
      t: "Birth deed, Anloo 1881 nr 106: Hinderika Lokhorst",
      u: DA("9f4ca520-6eb8-4e2f-8ab1-73e14dc168aa"),
      k: "deed",
      date: "20 Nov 1881",
      year: 1881,
      place: "Eext, Anloo",
      archive: "Drents Archief",
      q: "Child Hinderika Lokhorst, girl, born 20-11-1881 in Eext (Anloo). Father Jan Willem Lokhorst, 30, arbeider. Mother Sophia Bruining, without occupation."
    },
    d1881w: { t: "Death deed, Anloo 1881: Wijnandina Lokhorst (twin of Hinderika)", u: DA("3fc451ec-c5aa-4828-9552-2c80e5ee4ce6"), k: "deed", date: "22 Nov 1881", year: 1881, place: "Anloo", archive: "Drents Archief", q: "Wijnandina Lokhorst, born 20-11-1881 in Eext (birth deed c8163e0b), died 22-11-1881. Father Jan Willem Lokhorst, mother Sophia Bruining." },
    d1886w: { t: "Death deed, Anloo 1886: Willem Lokhorst (infant)", u: DA("92b28283-b580-4739-af2c-caf8fb5473ad"), k: "deed", date: "22 Feb 1886", year: 1886, place: "Annen, Anloo", archive: "Drents Archief", q: "Willem Lokhorst, born 05-01-1886 in Annen (birth deed 5b72f3ff), died 22-02-1886 in Annen. Father Jan Willem Lokhorst, mother Sophia Bruining." },
    d1971: {
      img: "assets/scans/d1971.jpg",
      thumb: "assets/scans/thumbs/d1971.jpg",
      t: "Death deed, Zuidlaren 1971 nr 128: Hinderika Lokhorst",
      u: DA("bf64a765-e2d7-1c47-a65d-77cefa81fa8d"),
      k: "deed",
      date: "21 Jul 1971",
      year: 1971,
      place: "Zuidlaren",
      archive: "Drents Archief",
      q: "Deceased Hinderika Lokhorst, born 20-11-1881 in Anloo, died 21-07-1971 in Zuidlaren. Father Jan Willem Lokhorst, mother Sophia Bruining. The index names no spouse."
    },
    b1893: {
      img: "assets/scans/b1893.jpg",
      thumb: "assets/scans/thumbs/b1893.jpg",
      t: "Birth deed, Groningen 1893 nr 1417: Bougiena Tekelenburg",
      u: AG("90022db9-2426-1ad6-b190-935094dc0908"),
      k: "deed",
      date: "27 Oct 1893",
      year: 1893,
      place: "Groningen",
      archive: "AlleGroningers",
      q: "Child Bougiena Tekelenburg, girl, born 27-10-1893 in Groningen. Father Adriaan Hinderikus Tekelenburg, 43, smid. Mother Johanna Aggenieta van Stroe. Deed dated 30-10-1893."
    },
    m1877: {
      img: "assets/scans/m1877.jpg",
      thumb: "assets/scans/thumbs/m1877.jpg",
      t: "Marriage deed, Groningen 1877 nr 170: Adriaan Hinderikus Tekelenburg & Johanna Aggenieta van Stroe",
      u: AG("25d48498-5ed1-f6e5-aee7-160542e8ec14"),
      k: "deed",
      date: "20 May 1877",
      year: 1877,
      place: "Groningen",
      archive: "AlleGroningers",
      q: "Groom Adriaan Hinderikus Tekelenburg, bediende, 26, born Groningen 17-10-1850; parents Hinderikus Tekelenburg, arbeider, and Lucretia Edens. Bride Johanna Aggenieta van Stroe, 23, born Groningen 31-08-1853; parents Seebo van Stroe, tuinier, and Annechien Bolhuis."
    },
    d1912: {
      img: "assets/scans/d1912.jpg",
      thumb: "assets/scans/thumbs/d1912.jpg",
      t: "Death deed, Haren 1912 nr 9: Adriaan Hendericus Tekelenburg",
      u: AG("3ebc62e3-9b33-bdd3-c041-f2c8d1911431"),
      k: "deed",
      date: "3 Mar 1912",
      year: 1912,
      place: "Haren",
      archive: "AlleGroningers",
      q: "Deceased Adriaan Hendericus Tekelenburg, 61, smidsknecht, born Groningen, living in Groningen; husband of Johanna Aggenieta van Stroe; parents Hendericus Tekelenburg and Lucretia Edens."
    },
    d1941: {
      img: "assets/scans/d1941.jpg",
      thumb: "assets/scans/thumbs/d1941.jpg",
      t: "Death deed, Groningen 1941 nr 1819: Johanna Aggenieta van Stroe",
      u: AG("c4931ecf-11bc-583f-a72f-faa62ee2175e"),
      k: "deed",
      date: "9 Dec 1941",
      year: 1941,
      place: "Groningen",
      archive: "AlleGroningers",
      q: "Deceased Johanna Aggenieta van Stroe, 88, born Groningen. Spouse named: Adriaan Hinderikus Tekelenburg. Parents Seebo van Stroe and Annechien Bolhuis."
    },
    tek_sibs: { t: "Groningen births index: children of Adriaan Hinderikus Tekelenburg & Johanna Aggenieta van Stroe", u: "https://www.openarchieven.nl/search.php?name=Tekelenburg+%26+van+Stroe", k: "deed", date: "1878–1893", year: 1878, place: "Groningen", archive: "AlleGroningers via Open Archieven", q: "Daughters indexed with these parents: Lucretia Annegina (18-05-1878), Annegien (16-02-1880), Trientje (12-11-1881), Susanna Engelina (14-12-1883), Johanna Aggenieta (07-10-1886), Anna (29-01-1889), Fennechien (04-06-1891), Bougiena (27-10-1893). Johanna Aggenieta married again in Amsterdam on 20-07-1916." },
    tew1922: { t: "Amsterdam City Archives, Tewerkgestelden 1940–1945: Willem Lokhorst (b. 18-07-1922)", u: OA("saa", "5871918e-c34c-4ecf-9484-c8f76793d4d1"), k: "deed", date: "1943", year: 1943, place: "Amsterdam", archive: "Stadsarchief Amsterdam", q: "Willem Lokhorst, born 18-07-1922, in the Amsterdam register of people put to work in 1940–1945. Departure date 01-10-1943. Marked as deceased." },
    w_zuidlaren: { t: "Wikipedia (nl): Zuidlaren", u: "https://nl.wikipedia.org/wiki/Zuidlaren", k: "context", archive: "Reference" },
    w_smilde: { t: "Wikipedia (nl): Smilde", u: "https://nl.wikipedia.org/wiki/Smilde", k: "context", archive: "Reference" },
    w_blijham: { t: "Wikipedia (nl): Blijham", u: "https://nl.wikipedia.org/wiki/Blijham", k: "context", archive: "Reference" },
    w_ijmuiden: { t: "Wikipedia (nl): IJmuiden", u: "https://nl.wikipedia.org/wiki/IJmuiden", k: "context", archive: "Reference" },
    w_crisis: { t: "Wikipedia (nl): Landbouwcrisis (1878–1895)", u: "https://nl.wikipedia.org/wiki/Landbouwcrisis_(1878-1895)", k: "context", archive: "Reference" },
    w_coev: { t: "Wikipedia (nl): Coevorden (stad)", u: "https://nl.wikipedia.org/wiki/Coevorden_(stad)", k: "context", archive: "Reference" }
  };

  // Branches: 0 = de Vries/Meinders (sand), 1 = Lokhorst (sage), 2 = Dethmers/Kuilman (slate), 3 = de Boer/van Leeuwen (rose)
  const P = {
    veerle: {
      n: "Veerle Sophie Aysinghe de Vries",
      short: "Veerle de Vries",
      years: "b. 1991",
      d: "b. 18 Aug 1991, Venlo",
      rel: "You",
      branch: -1,
      p: "family",
      living: true,
      f: [
        ["Born 18 August 1991 in Venlo (provided by you).", []]
      ],
      events: [
        { date: "18 Aug 1991", place: "Venlo", title: "Born in Venlo", text: "Born in Venlo, Limburg (provided by you).", srcs: [] }
      ],
      parents: ["willemjan", "margriet"]
    },
    willemjan: {
      n: "Willem Jan de Vries",
      short: "Willem Jan",
      years: "b. 1951",
      d: "b. 14 Feb 1951, Coevorden",
      rel: "Father",
      branch: 0,
      p: "strong",
      lp: "family",
      living: true,
      f: [
        ["Birth registered in Coevorden in the week 15–22 February 1951, son of J. de Vries and S.J. Lokhorst. Your date of 14 February falls in that week.", ["n1951"]],
        ["Your father. He gives his parents as Jaap (Jacob) de Vries, born 19 February 1918 in Smilde, and Sophia Johanna Agnieta Lokhorst, born July 1923 in Amsterdam.", []]
      ],
      events: [
        { date: "14 Feb 1951", place: "Coevorden", title: "Born in Coevorden", text: "Listed in the Emmer Courant civil-register column for 15–22 February 1951 as 'Willem Jan z v J de Vries en S J Lokhorst'.", srcs: ["n1951"] }
      ],
      why: "Strong: the civil-register column of the Emmer Courant names a boy Willem Jan born in Coevorden that week to J. de Vries and S.J. Lokhorst. The birth deed itself stays closed until 2052.",
      sib: "Brother (told by you): Jan Willem de Vries, born in Coevorden, a little younger (no newspaper notice found yet).",
      parents: ["jdevries", "sjl"]
    },
    margriet: {
      n: "Margriet Alida Sijboldine Dethmers",
      short: "Margriet",
      years: "b. 1959",
      d: "b. 22 May 1959, Haarlem",
      rel: "Mother",
      branch: 2,
      p: "family",
      lp: "family",
      living: true,
      f: [
        ["Born 22 May 1959 in Haarlem (provided by you and by her).", []],
        ["Daughter of Jan Willem Dethmers and Antje de Boer (told by her). Born while her mother was still formally married to Fafiani, and later legitimised by her own father; she holds the papers.", []]
      ],
      events: [
        { date: "22 May 1959", place: "Haarlem", title: "Born in Haarlem", text: "Born in Haarlem, daughter of Jan Willem Dethmers and Antje de Boer. Formally born during the Fafiani marriage and later legitimised by her own father (family papers).", srcs: [] }
      ],
      why: "Recorded as she gave it. Her birth deed stays closed until 2060. Supporting evidence: the 1974 death record of Jan Willem Dethmers names his wife as Antje de Boer, and her middle name Sijboldine echoes her grandfather Sijbolt Dethmers.",
      sib: "Half-sisters (told by her): Frieda and Joke, born during Antje's marriage to Molleman; Hettie, born during the marriage to Fafiani; and on her father's side Grietje (born around 1948, since deceased), daughter of Anna Margaretha Wissmann.",
      parents: ["jwd", "antje"]
    },
    jdevries: {
      n: "Jacob de Vries",
      short: "Jacob",
      years: "b. 1918",
      d: "b. 19 Feb 1918, Kloosterveen (Smilde)",
      rel: "Paternal grandfather",
      branch: 0,
      p: "proven",
      lp: "family",
      f: [
        ["Born 19 February 1918 at 5 in the morning in Kloosterveen, in the municipality of Smilde, son of landbouwer (farmer) Willem de Vries, 39, and Wijbigje Meinders.", ["b1918"]],
        ["Your father calls him Jaap, the usual short form of Jacob, and gives exactly this date and place.", []],
        ["Listed in the Smilde population registers for 1900–1921 and 1920–1939.", ["bev_smilde"]],
        ["His father died in Smilde in November 1930, when Jacob was 12.", ["d1930"]],
        ["Named as 'J de Vries', father of Willem Jan, in the Coevorden birth column of February 1951.", ["n1951"]]
      ],
      events: [
        { date: "19 Feb 1918", place: "Kloosterveen, Smilde", title: "Born in Kloosterveen", text: "Second child of farmer Willem de Vries and Wijbigje Meinders. His father registered the birth the same day.", srcs: ["b1918"] },
        { date: "3 Nov 1930", place: "Smilde", title: "Father Willem dies", text: "Willem de Vries died aged 52, leaving Wijbigje with seven children.", srcs: ["d1930"] },
        { date: "Feb 1951", place: "Coevorden", title: "Son Willem Jan born", text: "Listed as 'J de Vries' with S.J. Lokhorst at the birth of Willem Jan.", srcs: ["n1951"] }
      ],
      why: "His birth is proven by the Smilde deed, which matches the date and place your father gave. The link to Willem Jan rests on your father's word and the 1951 notice. His marriage to Sophia Johanna Agnieta Lokhorst has not been found in the online indexes yet.",
      sib: "Siblings (Smilde deeds): Eva Katrina (b. 1916, married carpenter Jan van der Wijk in 1942), Margje (b. 1919), Klaas (b. 1920, married Ogiena Haandrikman in Rolde in 1944), Gerrit (b. 1922), Pieter (b. 1924) and Angenis (b. about 1930, married Albert van Dalen in 1950).",
      parents: ["wdv", "wmeinders"]
    },
    sjl: {
      n: "Sophia Johanna Agnieta Lokhorst",
      short: "Sophia J.A.",
      years: "b. 1923",
      d: "b. 21 or 22 Jul 1923, Amsterdam",
      rel: "Paternal grandmother",
      branch: 1,
      p: "family",
      lp: "strong",
      f: [
        ["Your father gives her full name as Sophia Johanna Agnieta Lokhorst, born in Amsterdam in July 1923. His first note says 21 July and his letter says 22 July. Her birth deed is not in the online indexes yet, so the exact day stays open.", []],
        ["Your father names her parents as Willem Lokhorst and Boukje (or Bougina) Tekelenburg. On 17 August 1921 Jan Willem Lokhorst married Bougiena Tekelenburg in Amsterdam, less than two years before she was born.", ["m1921"]],
        ["Her three first names repeat both grandmothers named in that marriage deed: Sophia Bruining, the groom's mother, and Johanna Aggenieta van Stroe, the bride's mother.", ["m1921"]],
        ["'S J Lokhorst' is named as mother of Willem Jan de Vries, Coevorden 1951.", ["n1951"]],
        ["Lead, not proven: a Willem Lokhorst born 18 July 1922 is listed in the Amsterdam register of people put to work during the war, with a departure date of 1 October 1943. He may be her older brother; your father can tell.", ["tew1922"]]
      ],
      events: [
        { date: "Jul 1923", place: "Amsterdam", title: "Born in Amsterdam", text: "Date and place from your father (21 or 22 July).", srcs: [] },
        { date: "Feb 1951", place: "Coevorden", title: "Son Willem Jan born", text: "Named as 'S J Lokhorst', mother of Willem Jan, in the Emmer Courant.", srcs: ["n1951"] }
      ],
      why: "Family, with strong support from the records. Your father names her parents, the 1921 Amsterdam marriage deed shows a couple with exactly those names, and her first names repeat both grandmothers. Her own Amsterdam birth deed would make it proven.",
      parents: ["jwlj", "bteke"]
    },
    jwd: {
      n: "Jan Willem Dethmers",
      short: "Jan Willem",
      years: "1907–1974",
      d: "10 Apr 1907 Blijham – 1 Jun 1974 Winschoten",
      rel: "Maternal grandfather",
      branch: 2,
      p: "proven",
      lp: "family",
      f: [
        ["Born 10 April 1907 in Blijham (municipality Wedde), son of Sijbolt Dethmers, brievengaarder, and Grietje Kuilman.", ["ag_b1907"]],
        ["Registered in The Hague (family cards 1913–1939).", ["hga1913"]],
        ["Wartime Germany: listed on the Kreis Aschendorf-Hümmling (Papenburg) health-insurance list as 'Dethmers, Jan, 10.4.07, Holländer', employer Landratsamt Aschendorf.", ["na_asch"]],
        ["In Leer (East Frisia) on a 1945–1946 list of Dutch nationals: driver (Kraftfahrer), Augustenstraße 21, registered there on 4 June 1945.", ["na_leer1", "na_leer2"]],
        ["First marriage to Anna Margaretha Wissmann, a German woman, named in his 1974 death record. From Margriet: they had a daughter, Grietje, born around 1948 (since deceased), and the marriage was dissolved under pressure from his father Sijbolt.", ["ag_d1974"]],
        ["After the war he was investigated under the special courts system (CABR, inv. 110957, dossier 710, handled by the Procureur-Fiscaal in Groningen). File contents have not been read.", ["cabr"]],
        ["Died 1 June 1974 at 18:40 in the municipality of Winschoten, while living in Haarlem. The deed calls him husband of Antje de Boer and says he had earlier been married to Anna Margaretha Wissmann (gehuwd geweest met).", ["ag_d1974"]],
        ["Buried in the Algemene Begraafplaats in Blijham, the village where he was born; the gravestone register gives 10-04-1907 to 01-06-1974 with the name Boer.", ["olb_blijham"]]
      ],
      events: [
        { date: "10 Apr 1907", place: "Blijham, Wedde", title: "Born in Blijham", text: "Son of local postmaster (brievengaarder) Sijbolt Dethmers and Grietje Kuilman.", srcs: ["ag_b1907"] },
        { date: "1913–1939", place: "The Hague", title: "Registered in The Hague", text: "Appears in the Haags Gemeentearchief family cards (gezinskaarten).", srcs: ["hga1913"] },
        { date: "1944–1945", place: "Papenburg / Aschendorf", title: "Health-insurance list across the border", text: "Listed by the Allgemeine Ortskrankenkasse for Kreis Aschendorf-Hümmling under employer Landratsamt Aschendorf.", srcs: ["na_asch"] },
        { date: "4 Jun 1945", place: "Leer, East Frisia", title: "Registered in Leer as driver", text: "On the Red Cross Dutch nationals list as Kraftfahrer at Augustenstraße 21.", srcs: ["na_leer1", "na_leer2"] },
        { date: "Post-1945", place: "Groningen / Leer", title: "CABR investigation file opened", text: "Public name index confirms an investigation handled by the special prosecutor in Groningen (inv. 110957, dossier 710). Reason and outcome remain unread in the archive reading room.", srcs: ["cabr"] },
        { date: "c. 1948", place: "Germany / Netherlands", title: "First marriage & daughter Grietje", text: "Married Anna Margaretha Wissmann (named on his 1974 death index). Family note: daughter Grietje born around 1948 (since deceased); marriage dissolved under pressure from Sijbolt.", srcs: ["ag_d1974"] },
        { date: "1 Jun 1974", place: "Winschoten", title: "Died in Winschoten", text: "Death record confirms parents Sijbolt Dethmers and Grietje Kuilman, and names his wife Antje de Boer.", srcs: ["ag_d1974"] }
      ],
      why: "His own life is proven. That he is Margriet's father comes from her, with legitimation papers in the family; the 1974 record naming Antje de Boer as his wife supports it. The German lists match his exact birth date (10.4.07) and show where he worked and lived, though not how or when he arrived. The CABR index notes he was investigated; this site makes no claim about why or the outcome because the file has not been read.",
      sib: "Sister: Aaltje Dethmers (b. 9 Mar 1904 Blijham), qualified as a doctor in Groningen in 1928 and appointed physician at the Volkssanatorium in Hellendoorn in 1929 [newspapers]; remembered as a lung specialist. Married widower Jules Joseph Marie Gimbrère in Oisterwijk in 1935 [proven]. Family note (27 Dec 2026): children included Marguérite (deceased) and Jules.",
      parents: ["sijbolt", "grietjek"]
    },
    antje: {
      n: "Antje de Boer",
      short: "Antje de Boer",
      years: "b. 1917",
      d: "b. 7 Oct 1917, Velsen (IJmuiden)",
      rel: "Maternal grandmother",
      branch: 3,
      p: "proven",
      lp: "family",
      f: [
        ["Born 7 October 1917 in Velsen, eldest child of Alke de Boer and Neeltje Johanna van Leeuwen; recorded in the Vlissingen population register (1921–1938).", ["oa_vl1921"]],
        ["Married Jan Hendrik Augustus Molleman, an Amsterdam butcher, in Amsterdam on 23 June 1942, aged 24. Divorced 25 February 1950.", ["oa_m1942"]],
        ["Later married to a Fafiani (told by Margriet; post-1951 marriages are closed). Named as wife of Jan Willem Dethmers at his death in 1974.", ["ag_d1974"]],
        ["Family note: her four daughters (Frieda, Joke, Hettie, and Margriet) spent time in a children's home in Egmond.", []]
      ],
      events: [
        { date: "7 Oct 1917", place: "Velsen / IJmuiden", title: "Born in Velsen", text: "Eldest child of apprentice pilot Alke de Boer and Neeltje Johanna van Leeuwen.", srcs: ["oa_vl1921"] },
        { date: "1921–1938", place: "Vlissingen", title: "Grew up in Vlissingen", text: "Recorded in the Vlissingen population register with her parents and four younger siblings.", srcs: ["oa_vl1921"] },
        { date: "23 Jun 1942", place: "Amsterdam", title: "Married Jan Hendrik Augustus Molleman", text: "Married Amsterdam butcher J.H.A. Molleman at age 24. Margin note records divorce on 25 February 1950.", srcs: ["oa_m1942"] },
        { date: "1 Jun 1974", place: "Winschoten", title: "Named as wife of Jan Willem Dethmers", text: "Recorded as echtgenote on Jan Willem Dethmers's death record in Winschoten.", srcs: ["ag_d1974"] }
      ],
      why: "Proven identity: birth date (7 Oct 1917) and parents come directly from the Vlissingen register and her 1942 marriage deed. Link to Margriet is family-reported.",
      sib: "Siblings (proven, Vlissingen register): Willem 'Wim' (b. 1919 Den Helder), Alke (b. 1922 Den Helder), Neeltje Johanna 'Nel' (b. 1923 Velsen, married shipbuilder Pieter Velthuijsen in Amsterdam, Nov 1942), and Johanna 'Jopie' (b. 1936 Vlissingen, living in America).",
      parents: ["alke", "neeltje"]
    },
    sijbolt: {
      n: "Sijbolt Dethmers",
      short: "Sijbolt",
      years: "1878–1953",
      d: "5 Mar 1878 Nieuw Scheemda – 7 May 1953 Amersfoort",
      rel: "Great-grandfather",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 5 March 1878 in Nieuw Scheemda, son of Hessel Dethmers (landbouwer) and Aaltje Derksema.", ["ag_b1878"]],
        ["Brievengaarder (local post office keeper) when he married Grietje Kuilman in Hoogezand on 14 November 1901, aged 23.", ["ag_m1901"]],
        ["Still brievengaarder in Blijham at the births of Aaltje (1904) and Jan Willem (1907).", ["ag_b1904", "ag_b1907"]],
        ["'S. Dethmers' was sworn in as gemeente-ontvanger (municipal tax collector) of Wedde in April 1923 and still held the post in January 1941.", ["n1923", "n1941"]],
        ["Died 7 May 1953 in Amersfoort, aged 75.", ["ag_d1953"]],
        ["Buried in Blijham (Algemene Begraafplaats), with the name Kuilman on the register.", ["olb_blijham"]],
        ["His mother Aaltje died in July 1892, three months after the birth of his sister Diewer. Sijbolt was 14.", ["ag_d1892", "ag_b1892"]]
      ],
      events: [
        { date: "5 Mar 1878", place: "Nieuw Scheemda", title: "Born in Nieuw Scheemda", text: "Son of farmer Hessel Dethmers and Aaltje Derksema.", srcs: ["ag_b1878"] },
        { date: "14 Nov 1901", place: "Hoogezand", title: "Married Grietje Kuilman", text: "Working as a brievengaarder at age 23, he married Grietje Kuilman of Windeweer.", srcs: ["ag_m1901"] },
        { date: "1904–1907", place: "Blijham, Wedde", title: "Local postmaster in Blijham", text: "Children Aaltje (1904) and Jan Willem (1907) were born in Blijham.", srcs: ["ag_b1904", "ag_b1907"] },
        { date: "Apr 1923 – Jan 1941", place: "Wedde", title: "Municipal tax collector of Wedde", text: "Winschoter Courant notes the swearing-in of S. Dethmers as gemeente-ontvanger in 1923, and a 1941 police court report confirms he still held the office.", srcs: ["n1923", "n1941"] },
        { date: "7 May 1953", place: "Amersfoort", title: "Died in Amersfoort", text: "Passed away at age 75; registered in Groningen archives.", srcs: ["ag_d1953"] }
      ],
      why: "Proven father of Jan Willem: named in his birth and death records. Newspapers print only the initial 'S.', strongly corroborated by Margriet's family memory of him as gemeente-ontvanger.",
      sib: "Sister: Diewer Katharina Dethmers ('tante Diewer', b. 7 Apr 1892 Nieuw Scheemda), teacher, married bank director Hessel Jacob Schuth in Beerta on 20 Aug 1919 [proven]. She died 19 Jun 1984 and lies in the grave of her parents in Beerta [gravestone register]; Margriet remembers she died in Assen (place not yet in a source). Probable sister: Harberdiena Geertruida Dethmers (3 Dec 1876 – 25 Sep 1947, buried Beerta, married name Hoek); her birth index names mother Aaltje Derksema. Family confirmation (27 Dec 2026): Margriet confirmed Hessel Schuth was her husband and the author of the family's poetry booklet.",
      parents: ["hessel", "aaltjed"]
    },
    grietjek: {
      n: "Grietje Kuilman",
      short: "Grietje Kuilman",
      years: "1875–1938",
      d: "16 Nov 1875 Windeweer – 22 Apr 1938 Wedde",
      rel: "Great-grandmother",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [
        ["Born in Windeweer (Hoogezand), 25 at her marriage in 1901, daughter of Jan Willems Kuilman and Aaltje van der Huizen.", ["ag_m1901"]],
        ["Died 22 April 1938 in Wedde, aged 62.", ["ag_d1938"]],
        ["Buried in Blijham; the gravestone register gives her birth date as 16 November 1875.", ["olb_blijham"]]
      ],
      events: [
        { date: "14 Nov 1901", place: "Hoogezand", title: "Married Sijbolt Dethmers", text: "Married brievengaarder Sijbolt Dethmers at age 25.", srcs: ["ag_m1901"] },
        { date: "22 Apr 1938", place: "Wedde", title: "Died in Wedde", text: "Passed away in Wedde at age 62.", srcs: ["ag_d1938"] }
      ],
      why: "Proven mother of Jan Willem: named in his 1907 birth deed and 1974 death record.",
      parents: ["jwk", "avdh"]
    },
    alke: {
      n: "Alke de Boer",
      short: "Alke de Boer",
      years: "b. 1891",
      d: "b. 13 Dec 1891, Vlieland",
      rel: "Great-grandfather",
      branch: 3,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 13 December 1891 on Vlieland, son of pilot Jan de Boer and Antje Bruin.", ["oa_vl1921", "oa_m1917"]],
        ["Loodsleerling (apprentice pilot), 25, when he married Neeltje Johanna van Leeuwen in Velsen on 1 March 1917.", ["oa_m1917"]],
        ["Lived in Vlissingen (1921–1938) with his family. Listed as loods and rijksloods (state sea pilot) in 1942.", ["oa_vl1921", "oa_m1942", "oa_m1942b"]],
        ["Named as surviving partner at Neeltje Johanna's death in Egmond aan Zee, 1952.", ["oa_d1952"]]
      ],
      events: [
        { date: "13 Dec 1891", place: "Vlieland", title: "Born on Vlieland", text: "Born on the Wadden island of Vlieland to sea pilot Jan de Boer and Antje Bruin.", srcs: ["oa_vl1921", "oa_m1917"] },
        { date: "1 Mar 1917", place: "Velsen", title: "Married Neeltje Johanna van Leeuwen", text: "Apprentice sea pilot (loodsleerling) aged 25 at his marriage in Velsen.", srcs: ["oa_m1917"] },
        { date: "1921–1938", place: "Vlissingen", title: "Stationed in Vlissingen", text: "Household registered in Vlissingen; later described as rijksloods (state sea pilot) in 1942.", srcs: ["oa_vl1921", "oa_m1942"] }
      ],
      why: "Proven father of Antje: Vlissingen population register and her 1942 marriage deed.",
      parents: ["jdb", "abruin"]
    },
    neeltje: {
      n: "Neeltje Johanna van Leeuwen",
      short: "Neeltje van Leeuwen",
      years: "1897–1952",
      d: "12 Sep 1897 Den Helder – 30 Sep 1952 Egmond aan Zee",
      rel: "Great-grandmother",
      branch: 3,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 12 September 1897 in Den Helder, daughter of Willem van Leeuwen and Johanna de Groot.", ["oa_vl1921", "oa_m1917"]],
        ["Married Alke de Boer in Velsen on 1 March 1917, aged 19.", ["oa_m1917"]],
        ["Died 30 September 1952 in Egmond aan Zee, aged 55.", ["oa_d1952"]]
      ],
      events: [
        { date: "12 Sep 1897", place: "Den Helder", title: "Born in Den Helder", text: "Daughter of Willem van Leeuwen and Johanna de Groot.", srcs: ["oa_vl1921", "oa_m1917"] },
        { date: "1 Mar 1917", place: "Velsen", title: "Married Alke de Boer", text: "Married at age 19 in Velsen.", srcs: ["oa_m1917"] },
        { date: "30 Sep 1952", place: "Egmond aan Zee", title: "Died in Egmond aan Zee", text: "Passed away at age 55.", srcs: ["oa_d1952"] }
      ],
      why: "Proven mother of Antje. Remembered by Margriet as 'oma van Leeuwen'.",
      sib: "Sister (family note, 27 Dec 2026): Marie van Leeuwen, who married Jan Koningstein. They are the parents of Margriet's cousins Maarten (deceased), Jan, Marieke, and Geert Koningstein of Haarlem.",
      parents: ["wvl", "jdg"]
    },
    hessel: {
      n: "Hessel Dethmers",
      short: "Hessel",
      years: "1847–1897",
      d: "27 Feb 1847 Nieuwolda – 27 Aug 1897 Beerta",
      rel: "2nd great-grandfather",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [
        ["Landbouwer (farmer), 28, born Nieuwolda, when he married Aaltje Derksema in Beerta on 30 March 1875.", ["ag_m1875"]],
        ["Landbouwer at the births of Sijbolt (1878) and Diewer Katharina (1892) in Nieuw Scheemda.", ["ag_b1878", "ag_b1892"]],
        ["Widowed in July 1892 when Aaltje died in Groningen, leaving him with the newborn Diewer.", ["ag_d1892"]],
        ["Died 27 August 1897 in Beerta, aged 50, described as logementhouder (innkeeper).", ["ag_d1897"]],
        ["Gravestone in Beerta reads Hessel Sybolts Dethmers, 27-02-1847 to 27-08-1897, in the same grave as Aaltje and Diewer.", ["olb_beerta"]]
      ],
      events: [
        { date: "30 Mar 1875", place: "Beerta", title: "Married Aaltje Derksema", text: "Farmer aged 28 from Nieuwolda marrying a farmer's daughter from Beersterhogen.", srcs: ["ag_m1875"] },
        { date: "27 Aug 1897", place: "Beerta", title: "Died in Beerta at age 50", text: "Described in his death deed as logementhouder (innkeeper).", srcs: ["ag_d1897"] }
      ],
      why: "Proven father of Sijbolt: named in Sijbolt's birth, marriage, and death records.",
      parents: ["sijbolths", "dieverjans"]
    },
    aaltjed: {
      n: "Aaltje Derksema",
      short: "Aaltje Derksema",
      years: "1852–1892",
      d: "24 Oct 1852 Beersterhogen (Beerta) – 17 Jul 1892 Groningen",
      rel: "2nd great-grandmother",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 24 October 1852 in Beersterhoogen (Beerta), daughter of Sieto Roberts Derksema, landgebruiker, and Harberdina Reinnink.", ["ag_b1852", "ag_m1875"]],
        ["Mother of Sijbolt (1878) and Diewer Katharina (1892).", ["ag_b1878", "ag_b1892"]],
        ["Died 17 July 1892 in the city of Groningen, aged 39, three months after Diewer was born. The deed names Hessel Dethmers as her husband.", ["ag_d1892"]],
        ["Buried in Beerta, in one grave with Hessel and Diewer.", ["olb_beerta"]]
      ],
      events: [
        { date: "24 Oct 1852", place: "Beersterhoogen, Beerta", title: "Born in Beersterhoogen", text: "Daughter of landgebruiker Sieto Roberts Derksema and Harberdina Reinnink.", srcs: ["ag_b1852"] },
        { date: "30 Mar 1875", place: "Beerta", title: "Married Hessel Dethmers", text: "Married at age 22 in Beerta.", srcs: ["ag_m1875"] },
        { date: "17 Jul 1892", place: "Groningen", title: "Died in Groningen at 39", text: "Died in the city of Groningen three months after the birth of Diewer; buried in Beerta.", srcs: ["ag_d1892", "olb_beerta"] }
      ],
      why: "Proven mother of Sijbolt. Her 1892 death deed names Hessel Dethmers and her parents, matching the 1875 marriage deed.",
      parents: ["sieto", "harberdina"]
    },
    jwk: {
      n: "Jan Willems Kuilman",
      short: "J.W. Kuilman",
      years: "fl. 1901",
      d: "named 1901, 1938",
      rel: "2nd great-grandfather",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [["Named as father of the bride in 1901 (also written Johannes Keuleman) and in Grietje's death record of 1938.", ["ag_m1901", "ag_d1938"]]],
      events: [{ date: "1901", place: "Hoogezand", title: "Named in daughter Grietje's marriage deed", text: "Also recorded under the variant Johannes Keuleman.", srcs: ["ag_m1901"] }],
      why: "Name only. His given names return in his grandson Jan Willem Dethmers (1907).",
      parents: []
    },
    avdh: {
      n: "Aaltje van der Huizen",
      short: "A. v.d. Huizen",
      years: "fl. 1901",
      d: "named 1901, 1938",
      rel: "2nd great-grandmother",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the bride in 1901 and in Grietje's death record of 1938.", ["ag_m1901", "ag_d1938"]]],
      events: [{ date: "1901", place: "Hoogezand", title: "Named in daughter Grietje's marriage deed", text: "Mother of Grietje Kuilman.", srcs: ["ag_m1901"] }],
      why: "Name only. Her given name returns in her granddaughter Aaltje Dethmers (1904).",
      parents: []
    },
    jdb: {
      n: "Jan de Boer",
      short: "Jan de Boer",
      years: "fl. 1917",
      d: "named 1917 (loods)",
      rel: "2nd great-grandfather",
      branch: 3,
      p: "proven",
      lp: "proven",
      f: [["Loods (sea pilot), named as father of the groom in 1917.", ["oa_m1917"]]],
      events: [{ date: "1 Mar 1917", place: "Velsen", title: "Named as sea pilot in son Alke's marriage deed", text: "Sea pilot (loods) like his son Alke.", srcs: ["oa_m1917"] }],
      why: "Name and occupation only. Sea pilot like his son.",
      parents: []
    },
    abruin: {
      n: "Antje Bruin",
      short: "Antje Bruin",
      years: "fl. 1917",
      d: "named 1917",
      rel: "2nd great-grandmother",
      branch: 3,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the groom in 1917.", ["oa_m1917"]]],
      events: [{ date: "1 Mar 1917", place: "Velsen", title: "Named in son Alke's marriage deed", text: "Her first name was passed down to granddaughter Antje (1917).", srcs: ["oa_m1917"] }],
      why: "Name only. Her first name was given to granddaughter Antje (1917).",
      parents: []
    },
    wvl: {
      n: "Willem van Leeuwen",
      short: "W. van Leeuwen",
      years: "fl. 1917",
      d: "named 1917, 1952",
      rel: "2nd great-grandfather",
      branch: 3,
      p: "proven",
      lp: "proven",
      f: [["Named as father of the bride in 1917 and in Neeltje Johanna's 1952 death record.", ["oa_m1917", "oa_d1952"]]],
      events: [{ date: "1 Mar 1917", place: "Den Helder", title: "Named in daughter Neeltje's marriage deed", text: "Father of Neeltje Johanna van Leeuwen and (per family) Marie van Leeuwen.", srcs: ["oa_m1917", "oa_d1952"] }],
      why: "Name only. His name returns in grandson Willem 'Wim' de Boer (1919).",
      parents: []
    },
    jdg: {
      n: "Johanna de Groot",
      short: "J. de Groot",
      years: "fl. 1917",
      d: "named 1917, 1952",
      rel: "2nd great-grandmother",
      branch: 3,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the bride in 1917 and in Neeltje Johanna's 1952 death record.", ["oa_m1917", "oa_d1952"]]],
      events: [{ date: "1 Mar 1917", place: "Den Helder", title: "Named in daughter Neeltje's marriage deed", text: "Her name returns in granddaughter Johanna 'Jopie' de Boer (1936).", srcs: ["oa_m1917", "oa_d1952"] }],
      why: "Name only. Her name returns in granddaughter Johanna 'Jopie' de Boer (1936).",
      parents: []
    },
    sijbolths: {
      n: "Sijbolt Hessels Dethmers",
      short: "S.H. Dethmers",
      years: "fl. 1875",
      d: "named 1875, 1897 (landbouwer)",
      rel: "3rd great-grandfather",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [["Landbouwer (farmer), named as father of the groom in 1875 and in Hessel's 1897 death record.", ["ag_m1875", "ag_d1897"]]],
      events: [{ date: "30 Mar 1875", place: "Beerta", title: "Named as farmer in son Hessel's marriage deed", text: "His name passed to grandson Sijbolt (1878) and to Margriet's middle name Sijboldine.", srcs: ["ag_m1875", "ag_d1897"] }],
      why: "Name and occupation only.",
      parents: []
    },
    dieverjans: {
      n: "Diever Jans Dethmers",
      short: "D.J. Dethmers",
      years: "fl. 1875",
      d: "named 1875, 1897",
      rel: "3rd great-grandmother",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the groom in 1875 and in Hessel's 1897 death record.", ["ag_m1875", "ag_d1897"]]],
      events: [{ date: "30 Mar 1875", place: "Beerta", title: "Named in son Hessel's marriage deed", text: "Her first name returns in granddaughter Diewer Katharina ('tante Diewer').", srcs: ["ag_m1875", "ag_d1897"] }],
      why: "Name only.",
      parents: []
    },
    sieto: {
      n: "Sieto Roberts Derksema",
      short: "S.R. Derksema",
      years: "fl. 1875",
      d: "named 1875",
      rel: "3rd great-grandfather",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [["Named as father of the bride in 1875.", ["ag_m1875"]]],
      events: [{ date: "30 Mar 1875", place: "Beerta", title: "Named in daughter Aaltje's marriage deed", text: "Father of Aaltje Derksema.", srcs: ["ag_m1875"] }],
      why: "Name only.",
      parents: []
    },
    harberdina: {
      n: "Harberdina Reinnink",
      short: "H. Reinnink",
      years: "fl. 1875",
      d: "named 1875 (landbouwersche)",
      rel: "3rd great-grandmother",
      branch: 2,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the bride in 1875, landbouwersche (farmer's wife / female farmer).", ["ag_m1875"]]],
      events: [{ date: "30 Mar 1875", place: "Beerta", title: "Named in daughter Aaltje's marriage deed", text: "Listed as landbouwersche.", srcs: ["ag_m1875"] }],
      why: "Name only.",
      parents: []
    },
    wdv: {
      n: "Willem de Vries",
      short: "Willem",
      years: "1878–1930",
      d: "4 Oct 1878 Smilde – 3 Nov 1930 Smilde",
      rel: "Great-grandfather",
      branch: 0,
      p: "proven",
      f: [
        ["Born 4 October 1878 in Smilde, son of Klaas de Vries and Eva Katrina Bakker. Your father gives this date, and the Smilde population register has the same birth date. His ages at marriage (37) and death (52) fit.", ["bev_wdv", "m1915", "d1930"]],
        ["Landbouwer (farmer) from 1915 to 1922; arbeider (labourer) by 1924 and at his death.", ["m1915", "b1918", "s1922", "s1924", "d1930"]],
        ["Married Wijbigje Meinders in Smilde on 10 December 1915.", ["m1915"]],
        ["Died in Smilde on 3 November 1930, aged 52.", ["d1930"]]
      ],
      events: [
        { date: "10 Dec 1915", place: "Smilde", title: "Married Wijbigje Meinders", text: "A 37-year-old farmer marrying a 20-year-old orphan, with her guardian Johannes Ossel named in the deed.", srcs: ["m1915"] },
        { date: "1916–1924", place: "Smilde & Bovensmilde", title: "Six children registered", text: "Eva Katrina, Jacob, Margje, Klaas, Gerrit and Pieter. By Pieter's birth in 1924 Willem is a labourer.", srcs: ["s1916", "b1918", "s1919", "s1920", "s1922", "s1924"] },
        { date: "3 Nov 1930", place: "Smilde", title: "Died in Smilde", text: "Died aged 52, an arbeider.", srcs: ["d1930"] }
      ],
      why: "Proven: named as father in Jacob's birth deed, and his own marriage and death deeds give his parents. His 1878 birth deed is not in the online index; the population register gives the date.",
      parents: ["klaasdv", "ekbakker"]
    },
    wmeinders: {
      n: "Wijbigje Meinders",
      short: "Wijbigje",
      years: "1894–1985",
      d: "24 Dec 1894 Hoogersmilde – Nov 1985 Smilde",
      rel: "Great-grandmother",
      branch: 0,
      p: "proven",
      f: [
        ["Born 24 December 1894 in Hoogersmilde, in the municipality of Smilde, daughter of Jacob Meinders, 38, landbouwer, and Margje Popken. Your father gives the same date.", ["b1894"]],
        ["Both parents had died by the time she married at 20, so the marriage deed names a guardian, Johannes Ossel.", ["m1915"]],
        ["Mother of seven children born between 1916 and about 1930. Widowed in November 1930.", ["s1916", "b1918", "s1919", "s1920", "s1922", "s1924", "m1942s", "m1944r", "m1950s", "d1930"]],
        ["In June 1942 she was working as a brugafdraaister (bridge operator).", ["m1942s"]],
        ["Died in Smilde in November 1985, according to your father. Death records that recent are not public yet.", []]
      ],
      events: [
        { date: "24 Dec 1894", place: "Hoogersmilde", title: "Born in Hoogersmilde", text: "Daughter of farmer Jacob Meinders and Margje Popken.", srcs: ["b1894"] },
        { date: "10 Dec 1915", place: "Smilde", title: "Married Willem de Vries", text: "Married at 20; both her parents were dead.", srcs: ["m1915"] },
        { date: "3 Nov 1930", place: "Smilde", title: "Widowed", text: "Willem died, leaving her with seven children, the youngest a baby or not yet born.", srcs: ["d1930", "m1950s"] },
        { date: "18 Jun 1942", place: "Smilde", title: "Bridge operator", text: "Listed as brugafdraaister at the marriage of her daughter Eva Katrina.", srcs: ["m1942s"] },
        { date: "Nov 1985", place: "Smilde", title: "Died in Smilde", text: "Month and place from your father.", srcs: [] }
      ],
      why: "Proven: named as mother in Jacob's birth deed and in all her children's deeds.",
      parents: ["jmeinders", "mpopken"]
    },
    klaasdv: {
      n: "Klaas de Vries",
      short: "Klaas",
      years: "d. before 1915",
      d: "Smilde; died before Dec 1915",
      rel: "2nd great-grandfather",
      branch: 0,
      p: "proven",
      f: [["Named as father of Willem de Vries; already deceased in December 1915.", ["m1915", "d1930"]]],
      events: [],
      why: "Named in his son's marriage and death deeds. His own records have not been searched yet.",
      parents: []
    },
    ekbakker: {
      n: "Eva Katrina Bakker",
      short: "Eva Katrina",
      years: "fl. 1915",
      d: "Smilde; alive Dec 1915",
      rel: "2nd great-grandmother",
      branch: 0,
      p: "proven",
      f: [["Named as mother of Willem de Vries; alive and without occupation in December 1915. Her granddaughter Eva Katrina (1916) carries her name.", ["m1915", "s1916"]]],
      events: [],
      why: "Named in her son's marriage and death deeds. Her own records have not been searched yet.",
      parents: []
    },
    jmeinders: {
      n: "Jacob Meinders",
      short: "Jacob",
      years: "c. 1856 – before 1915",
      d: "Smilde; died before Dec 1915",
      rel: "2nd great-grandfather",
      branch: 0,
      p: "proven",
      f: [["Landbouwer (farmer), 38, at the birth of his daughter Wijbigje in Hoogersmilde in December 1894; already deceased in December 1915. His grandson Jacob (1918), your grandfather, carries his name.", ["b1894", "m1915", "b1918"]]],
      events: [],
      why: "Named in his daughter's birth and marriage deeds. Your father has a family tree of the Meinders side that may take this line further.",
      parents: []
    },
    mpopken: {
      n: "Margje Popken",
      short: "Margje",
      years: "d. before 1915",
      d: "Smilde; died before Dec 1915",
      rel: "2nd great-grandmother",
      branch: 0,
      p: "proven",
      f: [["Named as mother of Wijbigje Meinders; already deceased in December 1915. Her granddaughter Margje (1919) carries her name.", ["m1915", "s1919"]]],
      events: [],
      why: "Named in her daughter's marriage deed. Her own records have not been searched yet.",
      parents: []
    },
    jwlj: {
      n: "Jan Willem Lokhorst",
      short: "Willem Lokhorst",
      years: "b. 1887",
      d: "b. 4 Dec 1887, Zuidlaren",
      rel: "Great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 4 December 1887 in Zuidlaren, son of Jan Willem Lokhorst, 36, tolpachter (leaseholder of a road toll), and Sophia Bruining.", ["b1887"]],
        ["Married Bougiena Tekelenburg in Amsterdam on 17 August 1921. He was 33, a werkman (labourer) living in Amsterdam; his parents still lived in Zuidlaren.", ["m1921"]],
        ["Your father knows him as Willem Lokhorst, his mother's father.", []]
      ],
      events: [
        { date: "4 Dec 1887", place: "Zuidlaren", title: "Born in Zuidlaren", text: "Son of toll keeper Jan Willem Lokhorst and Sophia Bruining.", srcs: ["b1887"] },
        { date: "17 Aug 1921", place: "Amsterdam", title: "Married Bougiena Tekelenburg", text: "A labourer of 33 from Zuidlaren marrying a 27-year-old from Groningen, both living in Amsterdam.", srcs: ["m1921"] }
      ],
      why: "Proven: his Zuidlaren birth deed and his Amsterdam marriage deed name the same parents. The link to your grandmother rests on your father's word, and the names match exactly.",
      sib: "Brothers and sisters (Anloo and Zuidlaren deeds): Reinier (b. 1879 Eext), Hinderika (1881–1971, died in Zuidlaren) and her twin Wijnandina (died two days old), Willem (b. January 1886 in Annen, died seven weeks old) and Jacoba (b. 1890 Zuidlaren). Your father remembers two unmarried sisters in Zuidlaren, one called Jacoba or Coba. Reinier's daughter Sophia Jakoba (b. 1917 Annen) is the woman this site first mistook for your grandmother.",
      parents: ["jwl", "sb"]
    },
    bteke: {
      n: "Bougiena Tekelenburg",
      short: "Bougiena",
      years: "b. 1893",
      d: "b. 27 Oct 1893, Groningen",
      rel: "Great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 27 October 1893 in Groningen, daughter of Adriaan Hinderikus Tekelenburg, 43, smid (blacksmith), and Johanna Aggenieta van Stroe.", ["b1893"]],
        ["Your father remembers her as Boukje (or Bougina) Lokhorst-Tekelenburg, with her birthday on 27 October. The birth deed gives that same day.", ["b1893"]],
        ["Married Jan Willem Lokhorst in Amsterdam on 17 August 1921, aged 27 and living in Amsterdam. Her father had died; her mother, living in Groningen, gave written consent. Her brother-in-law, diamond polisher Jan Frederik Budding, was a witness.", ["m1921"]],
        ["The Groningen births index lists eight daughters of her parents between 1878 and 1893. Bougiena is the youngest found.", ["tek_sibs"]]
      ],
      events: [
        { date: "27 Oct 1893", place: "Groningen", title: "Born in Groningen", text: "Daughter of blacksmith Adriaan Hinderikus Tekelenburg.", srcs: ["b1893"] },
        { date: "17 Aug 1921", place: "Amsterdam", title: "Married Jan Willem Lokhorst", text: "Signed the register as B. Tekelenburg.", srcs: ["m1921"] }
      ],
      why: "Proven: her birth deed and marriage deed name the same parents, and the birthday matches what your father remembers.",
      sib: "Sisters (Groningen births index): Lucretia Annegina (1878), Annegien (1880), Trientje (1881), Susanna Engelina (1883), Johanna Aggenieta (1886, married in Amsterdam in 1916), Anna (1889) and Fennechien (1891).",
      parents: ["atek", "jvs"]
    },
    atek: {
      n: "Adriaan Hinderikus Tekelenburg",
      short: "Adriaan",
      years: "1850–1912",
      d: "17 Oct 1850 Groningen – 3 Mar 1912 Haren",
      rel: "2nd great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 17 October 1850 in Groningen, son of Hinderikus Tekelenburg, arbeider, and Lucretia Edens.", ["m1877"]],
        ["Bediende (servant or clerk), 26, when he married Johanna Aggenieta van Stroe in Groningen on 20 May 1877.", ["m1877"]],
        ["Smid (blacksmith), 43, at the birth of his daughter Bougiena in 1893.", ["b1893"]],
        ["Died 3 March 1912 in Haren, aged 61, a smidsknecht (blacksmith's hand) living in Groningen. The death deed spells his name Adriaan Hendericus and his father's name Hendericus.", ["d1912"]]
      ],
      events: [
        { date: "20 May 1877", place: "Groningen", title: "Married Johanna Aggenieta van Stroe", text: "Both born in the city of Groningen.", srcs: ["m1877"] },
        { date: "3 Mar 1912", place: "Haren", title: "Died at 61", text: "A blacksmith's hand, still living in Groningen.", srcs: ["d1912"] }
      ],
      why: "Proven: his marriage, his daughter's birth and his death deed agree on his wife and parents, and the 1921 deed confirms he had died.",
      parents: ["htek", "ledens"]
    },
    jvs: {
      n: "Johanna Aggenieta van Stroe",
      short: "Johanna Aggenieta",
      years: "1853–1941",
      d: "31 Aug 1853 Groningen – 9 Dec 1941 Groningen",
      rel: "2nd great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 31 August 1853 in Groningen, daughter of Seebo van Stroe, tuinier (gardener), and Annechien Bolhuis. Married Adriaan Hinderikus Tekelenburg at 23.", ["m1877"]],
        ["A widow living in Groningen in 1921, when she gave written consent for Bougiena's marriage in Amsterdam.", ["m1921"]],
        ["Died in Groningen on 9 December 1941, aged 88.", ["d1941"]]
      ],
      events: [
        { date: "20 May 1877", place: "Groningen", title: "Married Adriaan Hinderikus Tekelenburg", text: "Daughter of a gardener.", srcs: ["m1877"] },
        { date: "9 Dec 1941", place: "Groningen", title: "Died at 88", text: "Died in the city where she was born.", srcs: ["d1941"] }
      ],
      why: "Proven: her marriage and death deeds name the same parents. Her first names return in her granddaughter Sophia Johanna Agnieta.",
      parents: ["svs", "abol"]
    },
    htek: { n: "Hinderikus Tekelenburg", short: "Hinderikus", years: "fl. 1877", d: "named 1877", rel: "3rd great-grandfather", branch: 1, p: "proven", lp: "proven", f: [["Named as father of the groom, an arbeider, in the 1877 marriage deed; written Hendericus in his son's 1912 death deed.", ["m1877", "d1912"]]], events: [], why: "Name only; no dates searched yet.", parents: [] },
    ledens: { n: "Lucretia Edens", short: "Lucretia", years: "fl. 1877", d: "named 1877", rel: "3rd great-grandmother", branch: 1, p: "proven", lp: "proven", f: [["Named as mother of the groom in the 1877 marriage deed and in her son's 1912 death deed.", ["m1877", "d1912"]]], events: [], why: "Name only; no dates searched yet.", parents: [] },
    svs: { n: "Seebo van Stroe", short: "Seebo", years: "fl. 1877", d: "named 1877", rel: "3rd great-grandfather", branch: 1, p: "proven", lp: "proven", f: [["Named as father of the bride, a tuinier (gardener), in the 1877 marriage deed and in his daughter's 1941 death deed.", ["m1877", "d1941"]]], events: [], why: "Name only; no dates searched yet.", parents: [] },
    abol: { n: "Annechien Bolhuis", short: "Annechien", years: "fl. 1877", d: "named 1877", rel: "3rd great-grandmother", branch: 1, p: "proven", lp: "proven", f: [["Named as mother of the bride in the 1877 marriage deed and in her daughter's 1941 death deed.", ["m1877", "d1941"]]], events: [], why: "Name only; no dates searched yet.", parents: [] },
    jwl: {
      n: "Jan Willem Lokhorst",
      short: "Jan Willem",
      years: "c.1851–1931",
      d: "c. 1851 Oldebroek – 11 Feb 1931 Schuilingsoord",
      rel: "2nd great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Boerenknecht (farmhand), 24, born in Oldebroek (Gelderland), when he married Sophia Bruining in Anloo on 21 August 1875.", ["m1875"]],
        ["Tolgaarder (toll keeper) in 1879 at the birth of his son Reinier in Eext (written there as 'Willem').", ["b1879"]],
        ["Arbeider in 1881 at the birth of the twins Hinderika and Wijnandina in Eext.", ["b1881"]],
        ["Tolpachter (leaseholder of a road toll) in Zuidlaren at the births of Jan Willem in 1887 and Jacoba in 1890.", ["b1887", "b1890"]],
        ["Werkman, living in Zuidlaren with Sophia, at his son Jan Willem's marriage in Amsterdam in 1921.", ["m1921"]],
        ["Died 11 February 1931 at Schuilingsoord (Zuidlaren), aged 80.", ["d1931"]]
      ],
      events: [
        { date: "21 Aug 1875", place: "Anloo", title: "Married Sophia Bruining", text: "Farmhand from Oldebroek, Gelderland marrying local labourer Sophia Bruining.", srcs: ["m1875"] },
        { date: "6 Jan 1879", place: "Eext, Anloo", title: "Toll keeper in Eext", text: "Recorded as tolgaarder (under the short name Willem) when son Reinier was born.", srcs: ["b1879"] },
        { date: "11 Feb 1931", place: "Schuilingsoord, Zuidlaren", title: "Died at age 80", text: "Died at Schuilingsoord in Zuidlaren.", srcs: ["d1931"] }
      ],
      why: "Proven father of your great-grandfather Jan Willem: named with Sophia Bruining in his 1887 birth deed and in his 1921 marriage deed.",
      sib: "Probable brother (unproven): Jacob Willem Lokhorst, born about 1847 in Zevenaar, married in Anloo in 1874.",
      parents: ["rl", "wh"]
    },
    sb: {
      n: "Sophia Bruining",
      short: "Sophia Bruining",
      years: "c.1854–1943",
      d: "c. 1854 Anloo – 5 Mar 1943 Schuilingsoord",
      rel: "2nd great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Arbeidster (labourer), 21, born in Anloo, when she married Jan Willem Lokhorst on 21 August 1875.", ["m1875"]],
        ["Died 5 March 1943 at Schuilingsoord (Zuidlaren), aged 88.", ["d1943"]]
      ],
      events: [
        { date: "21 Aug 1875", place: "Anloo", title: "Married Jan Willem Lokhorst", text: "Labourer aged 21 born in Anloo.", srcs: ["m1875"] },
        { date: "5 Mar 1943", place: "Schuilingsoord, Zuidlaren", title: "Died at age 88", text: "Passed away in Schuilingsoord during the Second World War.", srcs: ["d1943"] }
      ],
      why: "Proven mother of your great-grandfather Jan Willem: named in his 1887 birth deed and 1921 marriage deed. Her given name Sophia returns in two granddaughters, your grandmother Sophia Johanna Agnieta (1923) and her cousin Sophia Jakoba (1917), and in your middle name Sophie.",
      parents: ["fcb", "js"]
    },
    rl: {
      n: "Reinder Lokhorst",
      short: "Reinder Lokhorst",
      years: "fl. 1875",
      d: "named 1875",
      rel: "3rd great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [["Named as father of the groom in the 1875 marriage deed.", ["m1875"]]],
      events: [{ date: "21 Aug 1875", place: "Oldebroek / Anloo", title: "Named in son Jan Willem's marriage deed", text: "Father of Jan Willem Lokhorst.", srcs: ["m1875"] }],
      why: "Name only; no dates found yet.",
      parents: []
    },
    wh: {
      n: "Wijnandina Hendriks",
      short: "W. Hendriks",
      years: "fl. 1875",
      d: "named 1875",
      rel: "3rd great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the groom in the 1875 marriage deed.", ["m1875"]]],
      events: [{ date: "21 Aug 1875", place: "Oldebroek / Anloo", title: "Named in son Jan Willem's marriage deed", text: "Spelled 'Wijnandina Catharina Hendriksen' in the record of probable brother Jacob Willem.", srcs: ["m1875"] }],
      why: "Name only.",
      parents: []
    },
    fcb: {
      n: "Frederik Christiaans Bruining",
      short: "F.C. Bruining",
      years: "fl. 1875",
      d: "named 1875",
      rel: "3rd great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [["Named as father of the bride in the 1875 marriage deed.", ["m1875"]]],
      events: [{ date: "21 Aug 1875", place: "Anloo", title: "Named in daughter Sophia's marriage deed", text: "Father of Sophia Bruining.", srcs: ["m1875"] }],
      why: "Name only; no dates found yet.",
      parents: []
    },
    js: {
      n: "Jakobje Stel",
      short: "Jakobje Stel",
      years: "fl. 1875",
      d: "named 1875",
      rel: "3rd great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the bride in the 1875 marriage deed.", ["m1875"]]],
      events: [{ date: "21 Aug 1875", place: "Anloo", title: "Named in daughter Sophia's marriage deed", text: "Mother of Sophia Bruining.", srcs: ["m1875"] }],
      why: "Name only.",
      parents: []
    }
  };

  const STORIES = [
    {
      id: "dethmers",
      year: 1901,
      h: "The Dethmers line: farmers of the Oldambt, a post office in Blijham",
      sub: "Your mother's father's side, 1840s–1974",
      people: ["hessel", "aaltjed", "sijbolt", "grietjek", "jwd"],
      leadSrc: "ag_b1907",
      fact: [
        ["Hessel Dethmers, born about 1847 in Nieuwolda, son of farmer Sijbolt Hessels Dethmers and Diever Jans Dethmers, was a landbouwer (farmer). He married Aaltje Derksema, a farmer's daughter from Beersterhogen, in Beerta in 1875.", ["ag_m1875"]],
        ["Their children Sijbolt (1878) and Diewer Katharina (1892) were born in Nieuw Scheemda; Hessel was a farmer both times. When he died in Beerta in 1897, aged 50, he was described as an innkeeper.", ["ag_b1878", "ag_b1892", "ag_d1897"]],
        ["Sijbolt became a brievengaarder, running a small local post office. He married Grietje Kuilman from Windeweer in 1901, and their children Aaltje (1904) and Jan Willem (1907) were born in Blijham.", ["ag_m1901", "ag_b1904", "ag_b1907"]],
        ["From 1923 to at least 1941, 'S. Dethmers' served as gemeente-ontvanger (municipal tax collector) of Wedde.", ["n1923", "n1941"]],
        ["Diewer Katharina became a teacher and married bank director Hessel Jacob Schuth in Beerta in 1919. Your mother confirmed on 27 Dec 2026 that he wrote the family's poetry booklet.", ["ag_m1919"]],
        ["Aaltje qualified as a doctor in Groningen in 1928, became physician at the Volkssanatorium in Hellendoorn in 1929, and married Jules Gimbrère, a widower from Tilburg, in Oisterwijk in 1935.", ["n1928", "n1929", "oa_m1935"]],
        ["Grietje died in Wedde in 1938, Sijbolt in Amersfoort in 1953, and Jan Willem in Winschoten in 1974.", ["ag_d1938", "ag_d1953", "ag_d1974"]],
        ["Family memory describes the Dethmers as wealthy herenboeren and recalls a book on Westerwolde families. The records confirm farmers in the generations before Sijbolt; the exact wealth and book remain to be verified.", []]
      ],
      ctx: [
        ["Blijham was a strongly agricultural village sitting on an old horseshoe-shaped sand ridge running through Wedde and Vriescheloo to Bellingwolde, right on the border between small-scale Westerwolde and the broad clay farmland of the Oldambt and Reiderland.", ["w_blijham"]],
        ["Originally a peat-reclamation village, Blijham joined Westerwolde after the Dollard floods as part of the lordship of Bellingwolde and Blijham, with its own local court and judge.", ["w_blijham"]],
        ["Hessel's farming years overlap with the 1878–1895 agricultural crisis across Western Europe. No record states how it affected his household.", ["w_crisis"]]
      ]
    },
    {
      id: "deboer",
      year: 1917,
      h: "The de Boer line: a family of sea pilots",
      sub: "Your mother's mother's side, Vlieland to Vlissingen",
      people: ["jdb", "abruin", "alke", "neeltje", "antje"],
      leadSrc: "oa_m1917",
      fact: [
        ["Alke de Boer was born on Vlieland in 1891, son of sea pilot Jan de Boer and Antje Bruin. In 1917 he was an apprentice pilot (loodsleerling) when he married Neeltje Johanna van Leeuwen of Den Helder in Velsen.", ["oa_m1917", "oa_vl1921"]],
        ["Their eldest, Antje, was born in Velsen in October 1917. Willem (1919) and Alke (1922) were born in Den Helder. From 1921 to 1938 the household lived in Vlissingen, where Johanna was born in 1936.", ["oa_vl1921"]],
        ["By 1942 Alke was a rijksloods (state sea pilot). That year two daughters married in Amsterdam: Antje in June and Neeltje Johanna in November.", ["oa_m1942", "oa_m1942b"]],
        ["Neeltje Johanna van Leeuwen died in Egmond aan Zee in 1952, aged 55. On 27 Dec 2026 your mother confirmed that Neeltje's sister Marie married Jan Koningstein, connecting the Haarlem Koningstein cousins.", ["oa_d1952"]]
      ],
      ctx: [
        ["IJmuiden (municipality Velsen) only came into existence when the North Sea Canal opened on 1 November 1876, dug from 1865 onward by thousands of workers from across the Netherlands, Flanders, and Germany.", ["w_ijmuiden"]]
      ]
    },
    {
      id: "antje",
      year: 1942,
      h: "Antje de Boer: Amsterdam, Haarlem, Winschoten",
      sub: "Your mother's mother, 1917 onward",
      people: ["antje", "margriet", "jwd"],
      leadSrc: "oa_m1942",
      fact: [
        ["Antje married Jan Hendrik Augustus Molleman, an Amsterdam butcher, on 23 June 1942. The marriage ended in divorce on 25 February 1950.", ["oa_m1942"]],
        ["From your mother: Frieda and Joke were born during the Molleman marriage, and Hettie and Margriet during the later marriage to Fafiani. Margriet was later legitimised by her biological father, Jan Willem Dethmers. The four daughters spent time in a children's home in Egmond.", []],
        ["When Jan Willem Dethmers died in Winschoten in 1974, his death record named Antje de Boer as his wife.", ["ag_d1974"]]
      ],
      ctx: [
        ["No separate reference pages were opened for post-war Amsterdam or Egmond, so no historical context commentary is added for this chapter.", []]
      ]
    },
    {
      id: "germany",
      year: 1945,
      h: "Jan Willem Dethmers in Germany",
      sub: "Wartime and post-war records across the border, 1944–1948",
      people: ["jwd", "sijbolt"],
      leadSrc: "na_leer1",
      fact: [
        ["The health-insurance office of Kreis Aschendorf-Hümmling (Papenburg), just across the border from Groningen, listed 'Dethmers, Jan', born 10.4.07, Dutch, employed by Landratsamt Aschendorf. No departure date was entered.", ["na_asch"]],
        ["A 1945–1946 list of Dutch nationals in Leer (East Frisia) records him as a driver (Kraftfahrer) at Augustenstraße 21, registered on 4 June 1945.", ["na_leer1", "na_leer2"]],
        ["He was married to Anna Margaretha Wissmann, a German woman named on his 1974 death index. Family note: they had a daughter Grietje around 1948 (since deceased), and Sijbolt pressed for the marriage to be dissolved.", ["ag_d1974"]],
        ["After the war a CABR file was opened on him (Nationaal Archief 2.09.09, inv. 110957, dossier 710, handled by the Procureur-Fiscaal in Groningen). Its contents have not been read.", ["cabr"]],
        ["Your mother remembers his stay in Germany as Arbeitseinsatz and recalls family papers about it.", []]
      ],
      ctx: [
        ["During WWII hundreds of thousands of Dutch citizens were sent to work in Germany under the Arbeitseinsatz. Initially targeting the unemployed, from May 1943 all men aged 18 to 35 had to register, followed by roundups later in the war.", ["na_ctx"]],
        ["After liberation, the Dutch Red Cross assembled tracing lists from German employers, municipalities, camps, prisons, and health funds. Those lists include both forced labourers and Dutch nationals living in Germany for other reasons.", ["na_ctx"]]
      ]
    },
    {
      id: "devries",
      year: 1915,
      h: "The de Vries line: Smilde",
      sub: "Willem de Vries and Wijbigje Meinders, 1915–1951",
      people: ["wdv", "wmeinders", "jdevries", "sjl", "willemjan"],
      leadSrc: "b1918",
      fact: [
        ["Willem de Vries, a 37-year-old farmer from Smilde, married 20-year-old Wijbigje Meinders on 10 December 1915. Her parents, Jacob Meinders and Margje Popken, had both died, and the deed names her guardian, Johannes Ossel.", ["m1915"]],
        ["Seven children followed: Eva Katrina (1916), Jacob (1918), Margje (1919), Klaas (1920), Gerrit (1922), Pieter (1924) and Angenis (about 1930). The first four carry the names of their four grandparents.", ["s1916", "b1918", "s1919", "s1920", "s1922", "s1924", "m1950s"]],
        ["Jacob, your grandfather, was born at 5 in the morning on 19 February 1918 in Kloosterveen, in the municipality of Smilde.", ["b1918"]],
        ["By 1924 Willem was listed as a labourer. He died in Smilde on 3 November 1930, aged 52. In 1942 Wijbigje was working as a brugafdraaister (bridge operator).", ["s1924", "d1930", "m1942s"]],
        ["Willem was born on 4 October 1878 and Wijbigje on 24 December 1894, the dates your father gives. He also remembers that Wijbigje died in Smilde in November 1985.", ["bev_wdv", "b1894"]],
        ["In February 1951 a son, Willem Jan, was registered in Coevorden to J. de Vries and S.J. Lokhorst. Your father gives his parents as Jaap (Jacob) de Vries, born 19 February 1918 in Smilde, and Sophia Johanna Agnieta Lokhorst, born July 1923 in Amsterdam.", ["n1951"]],
        ["Where and when Jacob and Sophia married, and how a girl from Amsterdam came to Drenthe, is not in any record found yet.", []]
      ],
      ctx: [
        ["Smilde lies on both sides of the Drentsche Hoofdvaart, south-southwest of Assen. It is a ribbon village (lintdorp) about 15.5 kilometres long, made up of Bovensmilde, Smilde, Hijkersmilde and Hoogersmilde.", ["w_smilde"]],
        ["Peat digging in the Smilde fens started around 1630, and the Drentsche Hoofdvaart canal through Smilde to Assen was completed between 1767 and 1771.", ["w_smilde"]],
        ["Coevorden is a historic border fortress town on the route from Groningen to Münster, with rail links to Zwolle, Emmen, and Bad Bentheim.", ["w_coev"]]
      ]
    },
    {
      id: "lokhorst",
      year: 1921,
      h: "The Lokhorst line: Zuidlaren, Groningen, Amsterdam",
      sub: "Jan Willem Lokhorst and Bougiena Tekelenburg, 1875–1923",
      people: ["jwl", "sb", "jwlj", "atek", "jvs", "bteke", "sjl"],
      leadSrc: "m1921",
      fact: [
        ["Jan Willem Lokhorst, a farmhand from Oldebroek in Gelderland, married Sophia Bruining in Anloo on 21 August 1875. In 1887 and 1890 he was a tolpachter in Zuidlaren. The couple still lived in Zuidlaren in 1921, and both died in Schuilingsoord, Zuidlaren, in 1931 and 1943.", ["m1875", "b1887", "b1890", "m1921", "d1931", "d1943"]],
        ["Their children were Reinier (1879), the twins Hinderika and Wijnandina (1881; Wijnandina died at two days), Willem (1886, died at seven weeks), Jan Willem (1887) and Jacoba (1890). Hinderika died in Zuidlaren in 1971.", ["b1879", "b1881", "d1881w", "d1886w", "b1887", "b1890", "d1971"]],
        ["In Groningen, Adriaan Hinderikus Tekelenburg married Johanna Aggenieta van Stroe on 20 May 1877. He worked as a blacksmith, and their daughter Bougiena was born on 27 October 1893. Adriaan died in 1912.", ["m1877", "b1893", "d1912"]],
        ["By 1921 both Jan Willem and Bougiena were living in Amsterdam. They married there on 17 August 1921: he was a labourer of 33, she was 27. Her brother-in-law, diamond polisher Jan Frederik Budding, signed as a witness.", ["m1921"]],
        ["Their daughter, your grandmother Sophia Johanna Agnieta, was born in Amsterdam in July 1923, according to your father. Her first names repeat both grandmothers, Sophia Bruining and Johanna Aggenieta van Stroe.", ["m1921"]],
        ["Your father remembers that his grandfather Willem had two unmarried sisters in Zuidlaren, one called Jacoba or Coba. The deeds show two sisters who grew up: Hinderika (1881–1971) and Jacoba (b. 1890).", ["b1881", "d1971", "b1890"]],
        ["How Sophia came from Amsterdam to Drenthe and met Jacob de Vries is not in any record found yet.", []]
      ],
      ctx: [
        ["Zuidlaren lies on the Hondsrug, 16 kilometres southeast of the city of Groningen and 14 kilometres northeast of Assen. Schuilingsoord was once a separate village and is now a district of Zuidlaren.", ["w_zuidlaren"]],
        ["The Zuidlaardermarkt, held every year on the third Tuesday of October, began as a horse market and is known as Europe's largest autumn horse fair.", ["w_zuidlaren"]]
      ]
    }
  ];

  // Real geographic coordinates for the Netherlands & NW Germany
  const PLACES = [
    { id: "smilde", name: "Smilde & Kloosterveen", region: "Drenthe", lat: 52.9536, lon: 6.4500, span: "1878–1950", people: ["jdevries", "wdv", "wmeinders", "klaasdv", "ekbakker", "jmeinders", "mpopken"] },
    { id: "zuidlaren", name: "Zuidlaren & Schuilingsoord", region: "Drenthe", lat: 53.0942, lon: 6.6844, span: "1887–1971", people: ["jwl", "sb", "jwlj"] },
    { id: "eext", name: "Eext & Annen (Anloo)", region: "Drenthe", lat: 53.0186, lon: 6.7339, span: "1875–1886", people: ["jwl", "sb"] },
    { id: "groningen", name: "Groningen (city)", region: "Groningen", lat: 53.2194, lon: 6.5665, span: "1850–1941", people: ["atek", "jvs", "bteke"] },
    { id: "coevorden", name: "Coevorden", region: "Drenthe", lat: 52.6614, lon: 6.7405, span: "1951", people: ["willemjan", "jdevries", "sjl"] },
    { id: "blijham", name: "Blijham & Wedde", region: "Groningen", lat: 53.1061, lon: 7.0928, span: "1904–1941", people: ["sijbolt", "grietjek", "jwd"] },
    { id: "nieuwscheemda", name: "Nieuw Scheemda", region: "Groningen", lat: 53.2089, lon: 6.9539, span: "1878–1892", people: ["sijbolt", "hessel", "aaltjed"] },
    { id: "nieuwolda", name: "Nieuwolda", region: "Groningen", lat: 53.2414, lon: 6.9767, span: "c. 1847", people: ["hessel", "sijbolths", "dieverjans"] },
    { id: "beerta", name: "Beerta & Beersterhogen", region: "Groningen", lat: 53.1708, lon: 7.0933, span: "1875–1919", people: ["hessel", "aaltjed", "sijbolths", "dieverjans", "sieto", "harberdina"] },
    { id: "hoogezand", name: "Windeweer & Hoogezand", region: "Groningen", lat: 53.1167, lon: 6.7667, span: "1876–1901", people: ["grietjek", "sijbolt", "jwk", "avdh"] },
    { id: "winschoten", name: "Winschoten", region: "Groningen", lat: 53.1444, lon: 7.0347, span: "1974", people: ["jwd", "antje"] },
    { id: "papenburg", name: "Papenburg / Aschendorf", region: "Lower Saxony, Germany", lat: 53.0667, lon: 7.3833, span: "1944–1945", people: ["jwd"] },
    { id: "leer", name: "Leer", region: "East Frisia, Germany", lat: 53.2309, lon: 7.4525, span: "1945–1946", people: ["jwd"] },
    { id: "amersfoort", name: "Amersfoort", region: "Utrecht", lat: 52.1561, lon: 5.3878, span: "1953", people: ["sijbolt"] },
    { id: "thehague", name: "The Hague", region: "Zuid-Holland", lat: 52.0705, lon: 4.3007, span: "1913–1939", people: ["jwd"] },
    { id: "haarlem", name: "Haarlem", region: "Noord-Holland", lat: 52.3874, lon: 4.6462, span: "1959", people: ["margriet"] },
    { id: "velsen", name: "Velsen & IJmuiden", region: "Noord-Holland", lat: 52.4608, lon: 4.6186, span: "1917", people: ["alke", "neeltje", "antje", "jdb", "abruin"] },
    { id: "egmond", name: "Egmond aan Zee", region: "Noord-Holland", lat: 52.6178, lon: 4.6231, span: "1952", people: ["neeltje", "alke", "antje"] },
    { id: "amsterdam", name: "Amsterdam", region: "Noord-Holland", lat: 52.3676, lon: 4.9041, span: "1921–1950", people: ["jwlj", "bteke", "sjl", "antje"] },
    { id: "denhelder", name: "Den Helder", region: "Noord-Holland", lat: 52.9563, lon: 4.7608, span: "1897–1922", people: ["neeltje", "wvl", "jdg", "alke"] },
    { id: "vlieland", name: "Vlieland", region: "Friesland", lat: 53.2967, lon: 5.0667, span: "1891", people: ["alke", "jdb", "abruin"] },
    { id: "vlissingen", name: "Vlissingen", region: "Zeeland", lat: 51.4425, lon: 3.5736, span: "1921–1938", people: ["alke", "neeltje", "antje"] },
    { id: "venlo", name: "Venlo", region: "Limburg", lat: 51.3704, lon: 6.1724, span: "1991", people: ["veerle"] }
  ];

  const QUESTIONS = [
    { num: 1, status: "answered", q: "Was your father's mother called Sophia (Sophie, Fie) Lokhorst, born 27 December 1917 in Annen?", why: "Answered by your father on 29 Dec 2026: no. His mother is Sophia Johanna Agnieta Lokhorst, born July 1923 in Amsterdam. Sophia Jakoba of Annen turned out to be her first cousin: their fathers, Reinier and Jan Willem Lokhorst, were brothers." },
    { num: 2, status: "answered", q: "Did your father have two older half-sisters, Aaltje and Zwaantje Hooites (born 1940 and 1941)?", why: "No longer applies. They were daughters of Sophia Jakoba of Annen, who is not your father's mother." },
    { num: 3, status: "answered", q: "What was grandfather de Vries's first name (the 'J.'), when and where was he born, and what was his work?", why: "Answered by your father on 29 Dec 2026: J. de Vries, born 19 February 1918 in Smilde. The Smilde birth deed gives his name as Jacob, son of Willem de Vries and Wijbigje Meinders. His work is still unknown." },
    { num: 4, status: "answered", q: "What do the initials S.J.A. stand for, and who were her parents?", why: "Answered by your father: Sophia Johanna Agnieta Lokhorst, daughter of Willem Lokhorst and Boukje (Bougina) Tekelenburg. Their 1921 Amsterdam marriage deed names the generation before: Jan Willem Lokhorst and Sophia Bruining of Zuidlaren, and Adriaan Hinderikus Tekelenburg and Johanna Aggenieta van Stroe of Groningen." },
    { num: 5, status: "open", q: "When and where did Jacob (Jaap) de Vries and Sophia Lokhorst marry, and what was Jacob's work?", why: "A marriage around 1950 would now be public, but none is indexed online yet. A place and year let us order the deed." },
    { num: 6, status: "open", q: "Where did the de Vries family live in the 1950s and 1960s? Coevorden town, or a nearby village like Schoonebeek or Dalen?", why: "Identifies which population register and local newspapers to search next." },
    { num: 7, status: "answered", q: "Was tante Diewer married to bank director Hessel Jacob Schuth, and did he write the poetry booklet?", why: "Confirmed by your mother on 27 Dec 2026: Diewer Katharina Dethmers married Hessel Schuth (whom she fondly called her 'engel'), and he wrote the poetry booklet." },
    { num: 8, status: "answered", q: "How are the Koningsteins (Maarten, Jan, Marieke, Geert) from Haarlem related?", why: "Answered by your mother on 27 Dec 2026: Jan Koningstein married Marie, the sister of oma Neeltje Johanna van Leeuwen." },
    { num: 9, status: "open", q: "For your mother or Jane: the Fafiani husband's first name, marriage year, and the title of the Westerwolde families book.", why: "Marriages after 1951 are closed to the public, so Fafiani details must come from family papers. The Westerwolde book could extend the Dethmers line further back." },
    { num: 10, status: "open", q: "Photographs of the old Dethmers family tree, Sijbolt's letter, and Jan Willem's Germany papers.", why: "Your mother plans to look them up. They will let us verify dates and workplaces against primary records." },
    { num: 11, status: "open", q: "Family decision: whether to view Jan Willem Dethmers's scanned CABR file (Nationaal Archief 2.09.09, inv. 110957, dossier 710).", why: "Only viewable in person by reservation at a Dutch archive reading room (e.g. Haarlem, The Hague, Groningen, Assen). The file itself is the only source for why he was investigated and the outcome." },
    { num: 12, status: "open", q: "Was your father's mother born on 21 or 22 July 1923?", why: "His first note says 21 July and his letter says 22 July. Her Amsterdam birth deed is not in the online indexes yet. A birth certificate, marriage booklet (trouwboekje) or birthday calendar would settle it." },
    { num: 13, status: "open", q: "Did your father's mother have an older brother Willem, born 18 July 1922 in Amsterdam?", why: "A Willem Lokhorst with that birth date is in Amsterdam's register of people put to work during the war, with a departure date of 1 October 1943. If he was her brother, he belongs in the tree." },
    { num: 14, status: "open", q: "Was the second unmarried sister in Zuidlaren called Hinderika?", why: "The deeds show two sisters of Jan Willem Lokhorst who reached adulthood: Hinderika (1881–1971, died in Zuidlaren) and Jacoba (b. 1890). Your father remembers Jacoba or Coba and one more." },
    { num: 15, status: "open", q: "Could your father share the Meinders family tree he has?", why: "He writes that he has a whole tree for the Meinders side. It can take Wijbigje's line past her parents Jacob Meinders and Margje Popken, and every name in it can be checked against the deeds." }
  ];

  const HOMONYMS = [
    { name: "Sophia Jakoba Lokhorst (b. 27 Dec 1917, Annen), m. butcher Geert Hooites 1939", reason: "Earlier shown as your father's mother, because the 1951 notice gives only the initials S.J. Your father's mother is Sophia Johanna Agnieta, born 1923 in Amsterdam. The two women are first cousins: Sophia Jakoba's father Reinier was a brother of your great-grandfather Jan Willem Lokhorst, and both girls carry the name of their grandmother Sophia Bruining. Reinier's wife Aaltje Beukinga and her family are not your ancestors." },
    { name: "Jacob Willem Lokhorst (m. Grietje Zandvoort, Anloo 1874)", reason: "Possibly a brother of your 2nd great-grandfather Jan Willem Lokhorst (unproven). Not a direct ancestor." },
    { name: "Wijbigje Meinders (b. 3 Sep 1901 Hijkersmilde, m. Diever 1923, d. Diever 1966)", reason: "Same name, born in the same municipality. Your great-grandmother is the Wijbigje born 24 December 1894 in Hoogersmilde, the date your father gives." },
    { name: "Sophia Maria Lokhorst (bride, Amsterdam, 2 Oct 1923)", reason: "Same city and year as your grandmother's birth, but a bride in 1923, daughter of Willem Frederik Lokhorst. A different family." },
    { name: "Sofia Jacoba Lokhorst (1887 Rijswijk, Gelderland – 1971 Rhenen)", reason: "Same first names, wrong generation and region (Geldermalsen, Maurik). Too old to be the mother of a child born in 1951." },
    { name: "Jacob de Vries, other men of that name in Drenthe (Dwingeloo, Coevorden, Noordlaren)", reason: "Excluded. Only the Smilde birth deed matches the date your father gave, 19 February 1918." },
    { name: "Trijntje Weenink-Dethmers (Haarlem, 1959 notice)", reason: "Unknown to your mother. Your mother's Dethmers line runs through Blijham and Nieuw Scheemda; no link found." },
    { name: "Piet Dethmers & Topy Glerum (Heemstede 1937); Mrs Dethmers (Haarlem 1955)", reason: "Unknown to your mother. Dropped as leads." },
    { name: "The Blijham Dethmers family: Abel J. (1769–1849), Jakob Abels (1817–1895), Abel Jakobs (1853–1907, m. Imke Edzes), Hillechien (1881–1947)", reason: "Buried in the same Blijham cemetery as Sijbolt and Jan Willem, so an earlier ChatGPT search put them in the line. The deeds say otherwise: Sijbolt's father Hessel was born in Nieuwolda, son of Sijbolt Hessels Dethmers and Diever Jans Dethmers. No link to this Abel/Jakob branch has been found." },
    { name: "Sybolt Reempts Dethmers (1675–1745, Meeden)", reason: "Named in an online tree as an early Dethmers of Meeden. The repeating names Sybolt and Hessel make a link plausible, but no deed connects him to Sijbolt Hessels Dethmers yet. Kept as a lead only." },
    { name: "Two men named Jan Willem: Jan Willem de Vries & Jan Willem Dethmers", reason: "Different individuals on opposite sides of the family; shared Dutch naming coincidence." },
    { name: "Other 'Jan Willem de Vries' mentions in Drenthe (1947–1958)", reason: "No Coevorden birth notice found naming uncle Jan Willem with parents J. de Vries and S.J. Lokhorst. Unrelated namesakes excluded." }
  ];

  return { LV, SRC, P, STORIES, PLACES, QUESTIONS, HOMONYMS };
})();
