// Complete first-version sourced genealogy data basis + Mama's 27 Dec 2026 confirmations.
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
    b1917: {
      img: "assets/scans/b1917.jpg",
      thumb: "assets/scans/thumbs/b1917.jpg",
      t: "Birth deed, Anloo 1917 nr 140: Sophia Jakoba Lokhorst",
      u: DA("c600b3fd-cbee-b21c-c7a6-7bb24959c506"),
      k: "deed",
      date: "27 Dec 1917",
      year: 1917,
      place: "Annen, Anloo",
      archive: "Drents Archief",
      q: "Child Sophia Jakoba Lokhorst, born 27-12-1917 Annen. Father Reinier Lokhorst, arbeider, 38. Mother Aaltje Beukinga."
    },
    bev: {
      img: "assets/scans/bev.jpg",
      thumb: "assets/scans/thumbs/bev.jpg",
      t: "Population register (bevolkingsregister) Anloo: Lokhorst household",
      u: DA("7079965e-96a6-4561-8723-f32d49cff929"),
      k: "deed",
      date: "c. 1917–1939",
      year: 1917,
      place: "Anloo",
      archive: "Drents Archief"
    },
    m1939: {
      img: "assets/scans/m1939.jpg",
      thumb: "assets/scans/thumbs/m1939.jpg",
      t: "Marriage deed, Anloo: Geert Hooites & Sophia Jakoba Lokhorst",
      u: DA("6d9af761-e524-ac35-5a6e-c4a989a1f8a8"),
      k: "deed",
      date: "10 May 1939",
      year: 1939,
      place: "Anloo",
      archive: "Drents Archief",
      q: "Groom Geert Hooites, slager, 28, born Slochteren, son of Hendrik Hooites (deceased) and Zwaantje Deuntje. Bride Sophia Jakoba Lokhorst, dienstbode, 21, living in Anloo. Bride's father Reinier Lokhorst, landarbeider."
    },
    bHooites: {
      img: "assets/scans/bHooites.jpg",
      thumb: "assets/scans/thumbs/bHooites.jpg",
      t: "Birth deed, Slochteren: Geert Hooites",
      u: "http://allegroningers.nl/zoeken-op-naam/deeds/b26866bf-e9af-f29f-1c0c-25d594427cc2",
      k: "deed",
      date: "25 Dec 1910",
      year: 1910,
      place: "Slochteren",
      archive: "AlleGroningers"
    },
    n1940: {
      t: "De Noord-Ooster, 20 Feb 1940: Civil register Anloo (Aaltje Hooites)",
      u: KB("MMVEEN01:000086022:mpeg21:a0036"),
      k: "newspaper",
      date: "20 Feb 1940",
      year: 1940,
      place: "Anloo",
      archive: "Delpher · KB"
    },
    n1941: {
      t: "De Noord-Ooster, 7 Oct 1941: Civil register (Zwaantje Hooites)",
      u: KB("MMVEEN01:000083498:mpeg21:a0052"),
      k: "newspaper",
      date: "7 Oct 1941",
      year: 1941,
      place: "Anloo",
      archive: "Delpher · KB"
    },
    n1941b: {
      t: "Agrarisch Nieuwsblad, 8 Oct 1941: Civil register Anloo",
      u: KB("ddd:010892710:mpeg21:a0046"),
      k: "newspaper",
      date: "8 Oct 1941",
      year: 1941,
      place: "Anloo",
      archive: "Delpher · KB",
      q: "BURGERLIJKE STANDEN ANLOO. Geb.: Zwaantje d/v G. Hooites en S J. Lokhorst."
    },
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
    m1904: {
      img: "assets/scans/m1904.jpg",
      thumb: "assets/scans/thumbs/m1904.jpg",
      t: "Marriage deed, Anloo: Reinier Lokhorst & Aaltje Beukinga",
      u: DA("1a5398cb-4563-4c0f-9e1a-2352c62107ba"),
      k: "deed",
      date: "12 Nov 1904",
      year: 1904,
      place: "Anloo",
      archive: "Drents Archief",
      q: "Groom Reinier Lokhorst, arbeider, 25, born Anloo; father Jan Willem Lokhorst, arbeider; earlier wife Grietje Elling (divorced). Bride Aaltje Beukinga; father Roelof Beukinga, winkelier; mother Grietje Geerts; earlier husband Bernard Klouwen (divorced). Note: recognition of 1 child."
    },
    d1965: {
      img: "assets/scans/d1965.jpg",
      thumb: "assets/scans/thumbs/d1965.jpg",
      t: "Death deed, Assen: Reinier Lokhorst (aged 86)",
      u: DA("9fca97ad-96b4-115d-0160-704652692c80"),
      k: "deed",
      date: "25 Aug 1965",
      year: 1965,
      place: "Assen",
      archive: "Drents Archief"
    },
    n1965: {
      t: "Nieuwsblad van het Noorden, 27 Aug 1965: Neighbours' death notice for R. Lokhorst",
      u: KB("ddd:010870011:mpeg21:a0231"),
      k: "newspaper",
      date: "27 Aug 1965",
      year: 1965,
      place: "Annen",
      archive: "Delpher · KB",
      q: "Placed by the neighbours, Annerstreek, Annen."
    },
    b1875: {
      img: "assets/scans/b1875.jpg",
      thumb: "assets/scans/thumbs/b1875.jpg",
      t: "Birth deed, Anloo 1875: Aaltje Beukinga",
      u: DA("5fcb73ea-0bd5-4a73-af8c-0958edee41d6"),
      k: "deed",
      date: "9 Jul 1875",
      year: 1875,
      place: "Annen, Anloo",
      archive: "Drents Archief",
      q: "Father Roelof Beukinga, arbeider, 42. Mother Grietje Geerts."
    },
    d1970: {
      img: "assets/scans/d1970.jpg",
      thumb: "assets/scans/thumbs/d1970.jpg",
      t: "Death deed, De Wijk: Aaltje Beukinga",
      u: DA("df8bf38e-4f46-fe99-f77d-048861537e4d"),
      k: "deed",
      date: "11 Apr 1970",
      year: 1970,
      place: "De Wijk",
      archive: "Drents Archief"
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
    m1870: {
      img: "assets/scans/m1870.jpg",
      thumb: "assets/scans/thumbs/m1870.jpg",
      t: "Marriage deed, Anloo: Roelof Beukinga & Grietje Geerts",
      u: DA("ced80974-0dc6-4a20-b008-10004b569cdf"),
      k: "deed",
      date: "14 May 1870",
      year: 1870,
      place: "Anloo",
      archive: "Drents Archief",
      q: "Groom Roelof Beukinga, arbeider, 37, born Anloo; parents Roelof Beukinga and Aaltien Kremer. Bride Grietje Geerts, dienstmaagd, 25, born Haren; parents Andries Geerts and Elisabet Baving."
    },
    d1916: {
      img: "assets/scans/d1916.jpg",
      thumb: "assets/scans/thumbs/d1916.jpg",
      t: "Death deed, Anloo: Roelof Beukinga (aged 83)",
      u: DA("cb24e9a7-321c-4c3b-80a6-7a7ab33fac6e"),
      k: "deed",
      date: "1 Dec 1916",
      year: 1916,
      place: "Anloo",
      archive: "Drents Archief"
    },
    d1926: {
      img: "assets/scans/d1926.jpg",
      thumb: "assets/scans/thumbs/d1926.jpg",
      t: "Death deed, Anloo: Grietje Geerts (aged 81)",
      u: DA("554b778f-c3e4-4335-aef4-4080ef01e528"),
      k: "deed",
      date: "29 Jun 1926",
      year: 1926,
      place: "Anloo",
      archive: "Drents Archief"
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
    w_blijham: { t: "Wikipedia (nl): Blijham", u: "https://nl.wikipedia.org/wiki/Blijham", k: "context", archive: "Reference" },
    w_ijmuiden: { t: "Wikipedia (nl): IJmuiden", u: "https://nl.wikipedia.org/wiki/IJmuiden", k: "context", archive: "Reference" },
    w_annen: { t: "Wikipedia (nl): Annen", u: "https://nl.wikipedia.org/wiki/Annen", k: "context", archive: "Reference" },
    w_esdorp: { t: "Wikipedia (nl): Esdorp", u: "https://nl.wikipedia.org/wiki/Esdorp", k: "context", archive: "Reference" },
    w_crisis: { t: "Wikipedia (nl): Landbouwcrisis (1878–1895)", u: "https://nl.wikipedia.org/wiki/Landbouwcrisis_(1878-1895)", k: "context", archive: "Reference" },
    w_dienst: { t: "Wikipedia (nl): Dienstbode", u: "https://nl.wikipedia.org/wiki/Dienstbode", k: "context", archive: "Reference" },
    w_amherst: { t: "Wikipedia (en): Operation Amherst", u: "https://en.wikipedia.org/wiki/Operation_Amherst", k: "context", archive: "Reference" },
    w_coev: { t: "Wikipedia (nl): Coevorden (stad)", u: "https://nl.wikipedia.org/wiki/Coevorden_(stad)", k: "context", archive: "Reference" }
  };

  // Branches: 0 = de Vries (sand), 1 = Lokhorst/Beukinga (sage), 2 = Dethmers/Kuilman (slate), 3 = de Boer/van Leeuwen (rose)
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
        ["Your father. Born in 1951, which matches your sense that he is older than 72.", []]
      ],
      events: [
        { date: "14 Feb 1951", place: "Coevorden", title: "Born in Coevorden", text: "Listed in the Emmer Courant civil-register column for 15–22 February 1951 as 'Willem Jan z v J de Vries en S J Lokhorst'.", srcs: ["n1951"] }
      ],
      why: "Strong: the civil-register column of the Emmer Courant names a boy Willem Jan born in Coevorden that week to J. de Vries and S.J. Lokhorst. The birth deed itself stays closed until 2052.",
      sib: "Brother (told by you): Jan Willem de Vries, born in Coevorden, a little younger (no newspaper notice found yet). Half-sisters, if the Sophia Jakoba Lokhorst match holds: Aaltje Hooites (b. 1940) and Zwaantje Hooites (b. 1941).",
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
      n: "J. de Vries",
      short: "J. de Vries",
      years: "fl. 1951",
      d: "Coevorden area, 1951",
      rel: "Paternal grandfather",
      branch: 0,
      p: "strong",
      lp: "strong",
      f: [
        ["Named as father of Willem Jan, Coevorden, February 1951. Only the initial J. is printed.", ["n1951"]],
        ["No pre-1951 de Vries × Lokhorst marriage is indexed in Coevorden or Anloo.", []]
      ],
      events: [
        { date: "Feb 1951", place: "Coevorden", title: "Named as father in Coevorden birth notice", text: "Listed only by initial 'J de Vries' alongside S.J. Lokhorst at the birth of Willem Jan.", srcs: ["n1951"] }
      ],
      why: "Strong as the father named in the 1951 newspaper notice. First name, birth date, and parents are unknown, so no further generation is added without family input.",
      parents: ["u1", "u2"]
    },
    sjl: {
      n: "Sophia Jakoba Lokhorst",
      short: "Sophia Jakoba",
      years: "b. 1917",
      d: "b. 27 Dec 1917, Annen",
      rel: "Paternal grandmother",
      branch: 1,
      p: "proven",
      lp: "probable",
      f: [
        ["Born 27 December 1917 in Annen (municipality Anloo), daughter of Reinier Lokhorst and Aaltje Beukinga.", ["b1917", "bev"]],
        ["Dienstbode (domestic servant), 21, living in Anloo, when she married butcher Geert Hooites on 10 May 1939.", ["m1939", "bHooites"]],
        ["Mother of Aaltje Hooites (born Feb 1940, Anloo) and Zwaantje Hooites (born Oct 1941, Anloo).", ["n1940", "n1941", "n1941b"]],
        ["'S J Lokhorst' is named as mother of Willem Jan de Vries, Coevorden 1951.", ["n1951"]]
      ],
      events: [
        { date: "27 Dec 1917", place: "Annen, Anloo", title: "Born in Annen", text: "Born in Annen to labourer Reinier Lokhorst (38) and Aaltje Beukinga.", srcs: ["b1917", "bev"] },
        { date: "10 May 1939", place: "Anloo", title: "Married Geert Hooites", text: "Working as a dienstbode (domestic servant) at 21, she married 28-year-old butcher Geert Hooites of Slochteren.", srcs: ["m1939", "bHooites"] },
        { date: "1940–1941", place: "Anloo", title: "Two daughters born in Anloo", text: "Civil notices record Aaltje (Feb 1940) and Zwaantje (Oct 1941), named after their grandmothers.", srcs: ["n1940", "n1941", "n1941b"] },
        { date: "Feb 1951", place: "Coevorden", title: "Probable link to Willem Jan de Vries", text: "The Emmer Courant names 'S J Lokhorst' as mother of Willem Jan in Coevorden. Still missing: how the Hooites marriage ended and a marriage record to J. de Vries.", srcs: ["n1951"] }
      ],
      why: "Her own life up to 1941 is proven. The link to Willem Jan is PROBABLE: the 1951 notice gives only the initials S.J., and she is the only S.J. Lokhorst of the right age found in Drenthe. Family confirmation settles this completely.",
      parents: ["reinier", "aaltje"]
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
    reinier: {
      n: "Reinier Lokhorst",
      short: "Reinier",
      years: "1879–1965",
      d: "6 Jan 1879 Eext – 25 Aug 1965 Assen",
      rel: "Great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 6 January 1879 in Eext (Anloo). Birth deed names father 'Willem Lokhorst, 27, tolgaarder' (toll keeper) and mother Sophia Bruining.", ["b1879"]],
        ["First marriage to Grietje Elling ended in divorce (noted in the 1904 deed).", ["m1904"]],
        ["Married Aaltje Beukinga in Anloo on 12 November 1904; labourer (arbeider), 25.", ["m1904"]],
        ["Arbeider (38) at Sophia Jakoba's birth in 1917; landarbeider (farm labourer) in 1939.", ["b1917", "m1939"]],
        ["Died 25 August 1965 in Assen, aged 86. Neighbours at Annerstreek, Annen placed a death notice.", ["d1965", "n1965"]]
      ],
      events: [
        { date: "6 Jan 1879", place: "Eext, Anloo", title: "Born in Eext", text: "Son of toll keeper (Jan) Willem Lokhorst and Sophia Bruining.", srcs: ["b1879"] },
        { date: "12 Nov 1904", place: "Anloo", title: "Married Aaltje Beukinga", text: "Second marriage for both after earlier divorces; deed records recognition of one child.", srcs: ["m1904"] },
        { date: "25 Aug 1965", place: "Assen", title: "Died at age 86", text: "Neighbours at Annerstreek, Annen placed a notice in Nieuwsblad van het Noorden.", srcs: ["d1965", "n1965"] }
      ],
      why: "Proven father of Sophia Jakoba: named in her birth deed and 1939 marriage deed.",
      parents: ["jwl", "sb"]
    },
    aaltje: {
      n: "Aaltje Beukinga",
      short: "Aaltje Beukinga",
      years: "1875–1970",
      d: "9 Jul 1875 Annen – 11 Apr 1970 De Wijk",
      rel: "Great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 9 July 1875 in Annen, daughter of Roelof Beukinga (arbeider, 42) and Grietje Geerts.", ["b1875"]],
        ["First marriage to Bernard Klouwen ended in divorce. Married Reinier Lokhorst on 12 November 1904; deed records recognition of one child.", ["m1904"]],
        ["Died 11 April 1970 in De Wijk.", ["d1970"]]
      ],
      events: [
        { date: "9 Jul 1875", place: "Annen, Anloo", title: "Born in Annen", text: "Daughter of Roelof Beukinga and Grietje Geerts.", srcs: ["b1875"] },
        { date: "12 Nov 1904", place: "Anloo", title: "Married Reinier Lokhorst", text: "Married after earlier divorce from Bernard Klouwen.", srcs: ["m1904"] },
        { date: "11 Apr 1970", place: "De Wijk", title: "Died in De Wijk", text: "Passed away at age 94.", srcs: ["d1970"] }
      ],
      why: "Proven mother of Sophia Jakoba: named in her 1917 birth deed.",
      parents: ["roelof", "grietje"]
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
        ["Arbeider in 1904.", ["m1904"]],
        ["Died 11 February 1931 at Schuilingsoord (Zuidlaren), aged 80.", ["d1931"]]
      ],
      events: [
        { date: "21 Aug 1875", place: "Anloo", title: "Married Sophia Bruining", text: "Farmhand from Oldebroek, Gelderland marrying local labourer Sophia Bruining.", srcs: ["m1875"] },
        { date: "6 Jan 1879", place: "Eext, Anloo", title: "Toll keeper in Eext", text: "Recorded as tolgaarder (under the short name Willem) when son Reinier was born.", srcs: ["b1879"] },
        { date: "11 Feb 1931", place: "Schuilingsoord, Zuidlaren", title: "Died at age 80", text: "Died at Schuilingsoord in Zuidlaren.", srcs: ["d1931"] }
      ],
      why: "Proven father of Reinier: same mother, Sophia Bruining, in the 1879 birth deed; named 'Jan Willem' in Reinier's 1904 marriage deed.",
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
      why: "Proven mother of Reinier. Her given name Sophia returns in her granddaughter Sophia Jakoba and your middle name Sophie.",
      parents: ["fcb", "js"]
    },
    roelof: {
      n: "Roelof Beukinga",
      short: "Roelof",
      years: "1833–1916",
      d: "12 Jan 1833 Anloo – 1 Dec 1916 Anloo",
      rel: "2nd great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Born 12 January 1833 in Anloo. Arbeider, 37, when he married Grietje Geerts on 14 May 1870.", ["m1870"]],
        ["Arbeider, 42, at Aaltje's birth in 1875; winkelier (shopkeeper) in 1904.", ["b1875", "m1904"]],
        ["Died 1 December 1916 in Anloo, aged 83.", ["d1916"]]
      ],
      events: [
        { date: "12 Jan 1833", place: "Anloo", title: "Born in Anloo", text: "Son of Roelof Beukinga sr. and Aaltien Kremer.", srcs: ["m1870"] },
        { date: "14 May 1870", place: "Anloo", title: "Married Grietje Geerts", text: "Labourer aged 37 marrying maidservant Grietje Geerts from Haren.", srcs: ["m1870"] },
        { date: "1 Dec 1916", place: "Anloo", title: "Died in Anloo at age 83", text: "By 1904 he had become a shopkeeper (winkelier).", srcs: ["m1904", "d1916"] }
      ],
      why: "Proven father of Aaltje: named in her 1875 birth deed and 1904 marriage deed.",
      parents: ["rbsr", "ak"]
    },
    grietje: {
      n: "Grietje Geerts",
      short: "Grietje Geerts",
      years: "c.1845–1926",
      d: "c. 1845 Haren – 29 Jun 1926 Anloo",
      rel: "2nd great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [
        ["Dienstmaagd (maidservant), 25, born in Haren, when she married Roelof Beukinga on 14 May 1870.", ["m1870"]],
        ["Died 29 June 1926 in Anloo, aged 81.", ["d1926"]]
      ],
      events: [
        { date: "14 May 1870", place: "Anloo", title: "Married Roelof Beukinga", text: "Maidservant from Haren, Groningen.", srcs: ["m1870"] },
        { date: "29 Jun 1926", place: "Anloo", title: "Died in Anloo at age 81", text: "Died in Anloo.", srcs: ["d1926"] }
      ],
      why: "Proven mother of Aaltje: named in her 1875 birth deed.",
      parents: ["ag", "eb"]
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
      events: [{ date: "21 Aug 1875", place: "Anloo", title: "Named in daughter Sophia's marriage deed", text: "Her name Jakobje is echoed in great-granddaughter Sophia Jakoba (1917).", srcs: ["m1875"] }],
      why: "Name only.",
      parents: []
    },
    rbsr: {
      n: "Roelof Beukinga (sr.)",
      short: "Roelof Beukinga sr.",
      years: "fl. 1870",
      d: "named 1870",
      rel: "3rd great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [["Named as father of the groom in the 1870 marriage deed.", ["m1870"]]],
      events: [{ date: "14 May 1870", place: "Anloo", title: "Named in son Roelof's marriage deed", text: "Father of Roelof Beukinga (1833–1916).", srcs: ["m1870"] }],
      why: "Name only; no dates found yet.",
      parents: []
    },
    ak: {
      n: "Aaltien Kremer",
      short: "Aaltien Kremer",
      years: "fl. 1870",
      d: "named 1870",
      rel: "3rd great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the groom in the 1870 marriage deed.", ["m1870"]]],
      events: [{ date: "14 May 1870", place: "Anloo", title: "Named in son Roelof's marriage deed", text: "Her name Aaltien returns in Aaltje Beukinga (1875) and Aaltje Hooites (1940).", srcs: ["m1870"] }],
      why: "Name only.",
      parents: []
    },
    ag: {
      n: "Andries Geerts",
      short: "Andries Geerts",
      years: "fl. 1870",
      d: "named 1870",
      rel: "3rd great-grandfather",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [["Named as father of the bride in the 1870 marriage deed.", ["m1870"]]],
      events: [{ date: "14 May 1870", place: "Haren", title: "Named in daughter Grietje's marriage deed", text: "Father of Grietje Geerts.", srcs: ["m1870"] }],
      why: "Name only; no dates found yet.",
      parents: []
    },
    eb: {
      n: "Elisabet Baving",
      short: "Elisabet Baving",
      years: "fl. 1870",
      d: "named 1870",
      rel: "3rd great-grandmother",
      branch: 1,
      p: "proven",
      lp: "proven",
      f: [["Named as mother of the bride in the 1870 marriage deed.", ["m1870"]]],
      events: [{ date: "14 May 1870", place: "Haren", title: "Named in daughter Grietje's marriage deed", text: "Mother of Grietje Geerts.", srcs: ["m1870"] }],
      why: "Name only; no dates found yet.",
      parents: []
    },
    u1: { unknown: true, n: "Father of J. de Vries", short: "Unknown", years: "?", d: "unknown", branch: 0, p: "unproven", parents: [] },
    u2: { unknown: true, n: "Mother of J. de Vries", short: "Unknown", years: "?", d: "unknown", branch: 0, p: "unproven", parents: [] }
  };

  const STORIES = [
    {
      id: "beukinga",
      year: 1870,
      h: "The Beukinga line: Annen",
      sub: "Roelof Beukinga and Grietje Geerts, 1833–1926",
      people: ["roelof", "grietje", "aaltje"],
      leadSrc: "m1870",
      fact: [
        ["Roelof Beukinga was born in Anloo in 1833, son of Roelof Beukinga and Aaltien Kremer. He married at 37, in 1870, to Grietje Geerts, a 25-year-old dienstmaagd (maidservant) from Haren, Groningen.", ["m1870"]],
        ["He was an arbeider (labourer) in 1870 and 1875, and is described as a winkelier (shopkeeper) in 1904.", ["m1870", "b1875", "m1904"]],
        ["Their daughter Aaltje was born in Annen in 1875. Roelof died in Anloo in 1916, aged 83; Grietje in 1926, aged 81.", ["b1875", "d1916", "d1926"]]
      ],
      ctx: [
        ["Annen lies on the Hondsrug, halfway between Zuidlaren and Gieten. Until 1998 it was the main village of the municipality of Anloo. Its grassy brink is described as the largest in Europe, and a hunebed (D9) stands inside the old village centre.", ["w_annen"]],
        ["The Western European agricultural crisis of 1878–1895 overlapped with the years when Roelof worked as a labourer and his children were young.", ["w_crisis"]]
      ]
    },
    {
      id: "lokhorst",
      year: 1875,
      h: "The Lokhorst line: from Oldebroek to the Hondsrug",
      sub: "Jan Willem Lokhorst and Sophia Bruining, 1875–1943",
      people: ["jwl", "sb", "reinier"],
      leadSrc: "m1875",
      fact: [
        ["Jan Willem Lokhorst was born about 1851 in Oldebroek, Gelderland. By 1875 he worked as a boerenknecht (farmhand) in Drenthe and married Sophia Bruining, an arbeidster born in Anloo, on 21 August 1875.", ["m1875"]],
        ["In January 1879, when their son Reinier was born in Eext, the father was a tolgaarder (toll keeper).", ["b1879"]],
        ["By 1904 he is listed as an arbeider. He died at Schuilingsoord (Zuidlaren) in 1931, aged 80; Sophia died there in 1943, aged 88.", ["m1904", "d1931", "d1943"]],
        ["Why he moved from Gelderland to Drenthe is not in any record found.", []]
      ],
      ctx: [
        ["Between 1878 and 1895 Western Europe went through an agricultural crisis as cheap North American grain pushed prices down. Large farmers mechanised to save wages, rural work shrank, and many moved to cities or emigrated.", ["w_crisis"]],
        ["Unlike most European states, the Dutch government kept import duties low and pushed farmers to modernise through research, education, and advice.", ["w_crisis"]],
        ["Drenthe villages were typically esdorpen: a village green (brink) beside shared arable fields (the es), placed between dry sandy ground and wet meadows.", ["w_esdorp"]]
      ]
    },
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
      id: "reinier_aaltje",
      year: 1904,
      h: "Reinier and Aaltje: two second chances",
      sub: "Reinier Lokhorst and Aaltje Beukinga, 1904–1970",
      people: ["reinier", "aaltje", "sjl"],
      leadSrc: "m1904",
      fact: [
        ["Both had been married before: Reinier to Grietje Elling, Aaltje to Bernard Klouwen. Both marriages ended in divorce. They married each other in Anloo on 12 November 1904; the deed records the recognition of one child.", ["m1904"]],
        ["Reinier was a labourer throughout his recorded working life: arbeider in 1904 and 1917, landarbeider in 1939.", ["m1904", "b1917", "m1939"]],
        ["Their daughter Sophia Jakoba was born in Annen on 27 December 1917.", ["b1917"]],
        ["Reinier died in Assen in 1965, aged 86; his neighbours at Annerstreek, Annen placed a death notice. Aaltje died in De Wijk in 1970.", ["d1965", "n1965", "d1970"]]
      ],
      ctx: [
        ["During the Second World War, on 7–8 April 1945, roughly 700 French SAS paratroopers dropped over north-western Drenthe in Operation Amherst to seize bridges and disrupt retreating German forces until Canadian troops arrived.", ["w_amherst"]]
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
      id: "sophia",
      year: 1939,
      h: "Sophia Jakoba: from Annen to Coevorden",
      sub: "The probable link to your father, 1939–1951",
      people: ["sjl", "willemjan", "jdevries"],
      leadSrc: "m1939",
      fact: [
        ["At 21, in 1939, Sophia Jakoba Lokhorst was a dienstbode living in Anloo. On 10 May 1939 she married Geert Hooites, a 28-year-old butcher born in Slochteren.", ["m1939", "bHooites"]],
        ["Two daughters followed in Anloo: Aaltje (February 1940) and Zwaantje (October 1941), carrying the names of their grandmothers.", ["n1940", "n1941", "m1939"]],
        ["In February 1951 a son, Willem Jan, was registered in Coevorden to J. de Vries and S.J. Lokhorst.", ["n1951"]],
        ["Still missing: how the Hooites marriage ended and a marriage record to J. de Vries. Until confirmed, the link from Sophia Jakoba to Willem Jan remains marked Probable.", []]
      ],
      ctx: [
        ["In the first half of the twentieth century a large share of Dutch working women served as live-in dienstboden (domestic servants), receiving board, lodging, and a modest wage. After 1950 household mechanisation and rising wages caused the occupation to vanish rapidly.", ["w_dienst"]],
        ["Coevorden is a historic border fortress town on the route from Groningen to Münster, with rail links to Zwolle, Emmen, and Bad Bentheim. After WWII Emmen expanded into the regional hub.", ["w_coev"]]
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
      year: 1951,
      h: "The de Vries line",
      sub: "Your paternal grandfather J. de Vries",
      people: ["jdevries", "willemjan", "veerle"],
      leadSrc: "n1951",
      fact: [
        ["The only public record found so far is the 23 February 1951 Emmer Courant birth column for Coevorden, which names him only as 'J de Vries'.", ["n1951"]],
        ["First name, birth date, parents, and occupation remain open until confirmed by family knowledge or a CBG persoonskaart.", []]
      ],
      ctx: [
        ["Because 'de Vries' is one of the most common surnames in the Netherlands, no earlier generation is linked until a given name and birth year establish identity without homonym risk.", ["w_coev"]]
      ]
    }
  ];

  // Real geographic coordinates for the Netherlands & NW Germany
  const PLACES = [
    { id: "annen", name: "Annen & Anloo", region: "Drenthe", lat: 53.0586, lon: 6.7219, span: "1833–1965", people: ["roelof", "grietje", "jwl", "sb", "reinier", "aaltje", "sjl", "rbsr", "ak", "fcb", "js"] },
    { id: "eext", name: "Eext", region: "Drenthe", lat: 53.0203, lon: 6.7336, span: "1879", people: ["reinier", "jwl", "sb"] },
    { id: "zuidlaren", name: "Schuilingsoord (Zuidlaren)", region: "Drenthe", lat: 53.0956, lon: 6.7167, span: "1931–1943", people: ["jwl", "sb"] },
    { id: "assen", name: "Assen", region: "Drenthe", lat: 52.9925, lon: 6.5649, span: "1965", people: ["reinier"] },
    { id: "dewijk", name: "De Wijk", region: "Drenthe", lat: 52.6719, lon: 6.2908, span: "1970", people: ["aaltje"] },
    { id: "coevorden", name: "Coevorden", region: "Drenthe", lat: 52.6614, lon: 6.7405, span: "1951", people: ["willemjan", "jdevries", "sjl"] },
    { id: "oldebroek", name: "Oldebroek", region: "Gelderland", lat: 52.4447, lon: 5.9103, span: "c. 1851", people: ["jwl", "rl", "wh"] },
    { id: "haren", name: "Haren", region: "Groningen", lat: 53.1731, lon: 6.6094, span: "c. 1845", people: ["grietje", "ag", "eb"] },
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
    { id: "amsterdam", name: "Amsterdam", region: "Noord-Holland", lat: 52.3676, lon: 4.9041, span: "1942–1950", people: ["antje"] },
    { id: "denhelder", name: "Den Helder", region: "Noord-Holland", lat: 52.9563, lon: 4.7608, span: "1897–1922", people: ["neeltje", "wvl", "jdg", "alke"] },
    { id: "vlieland", name: "Vlieland", region: "Friesland", lat: 53.2967, lon: 5.0667, span: "1891", people: ["alke", "jdb", "abruin"] },
    { id: "vlissingen", name: "Vlissingen", region: "Zeeland", lat: 51.4425, lon: 3.5736, span: "1921–1938", people: ["alke", "neeltje", "antje"] },
    { id: "venlo", name: "Venlo", region: "Limburg", lat: 51.3704, lon: 6.1724, span: "1991", people: ["veerle"] }
  ];

  const QUESTIONS = [
    { num: 1, status: "open", q: "Was your father's mother called Sophia (Sophie, Fie) Lokhorst, born 27 December 1917 in Annen?", why: "The 1951 notice names the mother only as 'S J Lokhorst'. One woman with those initials appears in Drenthe: Sophia Jakoba Lokhorst of Annen. A yes confirms the entire Lokhorst and Beukinga branch." },
    { num: 2, status: "open", q: "Did your father have two older half-sisters, Aaltje and Zwaantje Hooites (born 1940 and 1941)?", why: "Sophia Jakoba married butcher Geert Hooites in 1939. A yes confirms Question 1 immediately." },
    { num: 3, status: "open", q: "What was grandfather de Vries's first name (the 'J.'), when and where was he born, and what was his work?", why: "'De Vries' is one of the most common Dutch surnames. Without a first name and birth year it is impossible to isolate the right man." },
    { num: 4, status: "open", q: "Where did the de Vries family live in the 1950s and 1960s? Coevorden town, or a nearby village like Schoonebeek or Dalen?", why: "Identifies which population register and local newspapers to search next." },
    { num: 5, status: "answered", q: "Was tante Diewer married to bank director Hessel Jacob Schuth, and did he write the poetry booklet?", why: "Confirmed by your mother on 27 Dec 2026: Diewer Katharina Dethmers married Hessel Schuth (whom she fondly called her 'engel'), and he wrote the poetry booklet." },
    { num: 6, status: "answered", q: "How are the Koningsteins (Maarten, Jan, Marieke, Geert) from Haarlem related?", why: "Answered by your mother on 27 Dec 2026: Jan Koningstein married Marie, the sister of oma Neeltje Johanna van Leeuwen." },
    { num: 7, status: "open", q: "For your mother or Jane: the Fafiani husband's first name, marriage year, and the title of the Westerwolde families book.", why: "Marriages after 1951 are closed to the public, so Fafiani details must come from family papers. The Westerwolde book could extend the Dethmers line further back." },
    { num: 8, status: "open", q: "Photographs of the old Dethmers family tree, Sijbolt's letter, and Jan Willem's Germany papers.", why: "Your mother plans to look them up. They will let us verify dates and workplaces against primary records." },
    { num: 9, status: "open", q: "Family decision: whether to view Jan Willem Dethmers's scanned CABR file (Nationaal Archief 2.09.09, inv. 110957, dossier 710).", why: "Only viewable in person by reservation at a Dutch archive reading room (e.g. Haarlem, The Hague, Groningen, Assen). The file itself is the only source for why he was investigated and the outcome." }
  ];

  const HOMONYMS = [
    { name: "Jacob Willem Lokhorst (m. Grietje Zandvoort, Anloo 1874)", reason: "Different couple. Born about 1847 in Zevenaar, son of Reinier Lokhorst and Wijnandina Catharina Hendriksen. Likely a brother of ancestor Jan Willem Lokhorst, but outside the direct line and unproven." },
    { name: "Sofia Jacoba Lokhorst (1887 Rijswijk, Gelderland – 1971 Rhenen)", reason: "Same name, wrong generation and region (Geldermalsen, Maurik). Too old to be the mother of a child born in 1951." },
    { name: "Trijntje Weenink-Dethmers (Haarlem, 1959 notice)", reason: "Unknown to your mother. Your mother's Dethmers line runs through Blijham and Nieuw Scheemda; no link found." },
    { name: "Piet Dethmers & Topy Glerum (Heemstede 1937); Mrs Dethmers (Haarlem 1955)", reason: "Unknown to your mother. Dropped as leads." },
    { name: "The Blijham Dethmers family: Abel J. (1769–1849), Jakob Abels (1817–1895), Abel Jakobs (1853–1907, m. Imke Edzes), Hillechien (1881–1947)", reason: "Buried in the same Blijham cemetery as Sijbolt and Jan Willem, so an earlier ChatGPT search put them in the line. The deeds say otherwise: Sijbolt's father Hessel was born in Nieuwolda, son of Sijbolt Hessels Dethmers and Diever Jans Dethmers. No link to this Abel/Jakob branch has been found." },
    { name: "Sybolt Reempts Dethmers (1675–1745, Meeden)", reason: "Named in an online tree as an early Dethmers of Meeden. The repeating names Sybolt and Hessel make a link plausible, but no deed connects him to Sijbolt Hessels Dethmers yet. Kept as a lead only." },
    { name: "Two men named Jan Willem: Jan Willem de Vries & Jan Willem Dethmers", reason: "Different individuals on opposite sides of the family; shared Dutch naming coincidence." },
    { name: "Other 'Jan Willem de Vries' mentions in Drenthe (1947–1958)", reason: "No Coevorden birth notice found naming uncle Jan Willem with parents J. de Vries and S.J. Lokhorst. Unrelated namesakes excluded." }
  ];

  return { LV, SRC, P, STORIES, PLACES, QUESTIONS, HOMONYMS };
})();
