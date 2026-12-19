// Category: instrumente (map, chronology, people, glossary, ancient sources, final test)
import { mapSVG, PLACES, esc } from '../render.js';

const mapKeys = ['regia', 'costesti', 'piatra', 'tapae', 'viminacium', 'drobeta', 'ulpia', 'apulum', 'potaissa', 'napoca', 'porolissum', 'rosia', 'romula', 'adamclisi'];
const mapLinks = { regia: 'sarmizegetusa-regia.html', costesti: 'cetatile-din-muntii-orastiei.html', piatra: 'cetatile-din-muntii-orastiei.html', tapae: 'primul-razboi.html', viminacium: 'primul-razboi.html', drobeta: 'podul-de-la-drobeta.html', ulpia: 'orasele-daciei-romane.html', apulum: 'orasele-daciei-romane.html', potaissa: 'orasele-daciei-romane.html', napoca: 'orasele-daciei-romane.html', porolissum: 'orasele-daciei-romane.html', rosia: 'alburnus-maior.html', romula: 'orasele-daciei-romane.html', adamclisi: 'tropaeum-traiani.html' };
const mapData = Object.fromEntries(mapKeys.map((k) => [k, { name: PLACES[k].name, note: PLACES[k].note, link: mapLinks[k] }]));

// ---- big timeline (era: daci | razboi | provincie)
export const TL = [
  ['c. 82 î.Hr.', 'daci', 'Burebista devine rege', 'Burebista unește triburile geto-dacice într-un regat mare, sprijinit de marele preot Deceneu.', 'burebista'],
  ['44 î.Hr.', 'daci', 'Moartea lui Burebista', 'Burebista este ucis cam în același an cu Iulius Cezar. Regatul se împarte în mai multe părți.', 'burebista'],
  ['85/86', 'razboi', 'Dacii atacă Moesia', 'Dacii trec Dunărea. Guvernatorul Moesiei, Oppius Sabinus, este ucis.', 'razboiul-lui-domitian'],
  ['86/87', 'razboi', 'Înfrângerea lui Fuscus', 'Prefectul pretoriului Cornelius Fuscus intră în Dacia și este învins și ucis. Romanii pierd un steag de legiune.', 'razboiul-lui-domitian'],
  ['87', 'daci', 'Decebal devine rege', 'Decebal preia conducerea dacilor, cu capitala la Sarmizegetusa Regia.', 'decebal'],
  ['88', 'razboi', 'Prima bătălie de la Tapae', 'Generalul Tettius Iulianus îi învinge pe daci la Tapae.', 'razboiul-lui-domitian'],
  ['89', 'razboi', 'Pacea lui Domițian', 'Decebal devine rege clientelar al Romei și primește bani și meșteri.', 'razboiul-lui-domitian'],
  ['98', 'razboi', 'Traian devine împărat', 'Traian urmează la conducere după moartea lui Nerva.', 'traian'],
  ['101', 'razboi', 'Începe primul război', 'Armata romană trece Dunărea pe poduri de vase. Bătălia grea de la Tapae.', 'primul-razboi'],
  ['101–102', 'razboi', 'Atacul din iarnă', 'Dacii și roxolanii atacă Moesia. Romanii câștigă, iar locul va fi marcat de monumentul de la Adamclisi.', 'primul-razboi'],
  ['102', 'razboi', 'Pacea din 102', 'Decebal predă armele și meșterii, dărâmă cetăți și pierde teritorii.', 'primul-razboi'],
  ['c. 103–105', 'razboi', 'Podul de la Drobeta', 'Apolodor din Damasc construiește podul peste Dunăre.', 'podul-de-la-drobeta'],
  ['105', 'razboi', 'Începe al doilea război', 'Senatul îl declară pe Decebal dușman al Romei. Traian pornește din nou spre Dacia.', 'al-doilea-razboi'],
  ['106', 'razboi', 'Cade Sarmizegetusa Regia', 'Capitala dacică este cucerită. Decebal își ia viața ca să nu fie prins.', 'al-doilea-razboi'],
  ['106', 'provincie', 'Se naște provincia Dacia', 'O parte din teritoriul dacilor devine provincie romană.', 'provincia-dacia'],
  ['c. 106–110', 'provincie', 'Ulpia Traiana Sarmizegetusa', 'Este fondată prima colonie romană, capitala provinciei.', 'orasele-daciei-romane'],
  ['109', 'provincie', 'Tropaeum Traiani', 'La Adamclisi este inaugurat monumentul victoriei.', 'tropaeum-traiani'],
  ['113', 'provincie', 'Columna lui Traian', 'La Roma este inaugurată Columna, care povestește războaiele în imagini.', 'columna-lui-traian'],
  ['117', 'provincie', 'Moartea lui Traian', 'Traian moare în Cilicia. Urmașul său, Hadrian, păstrează Dacia.', 'traian'],
  ['c. 271–275', 'provincie', 'Retragerea aureliană', 'Împăratul Aurelian retrage armata și administrația la sud de Dunăre.', 'retragerea-aureliana'],
];
const tlBig = () => `<div data-btl><div class="btl__f" role="group" aria-label="Filtrează cronologia">
  <button type="button" data-era="all" aria-pressed="true">Toate</button><button type="button" data-era="daci" aria-pressed="false">Regatul dac</button><button type="button" data-era="razboi" aria-pressed="false">Războaie</button><button type="button" data-era="provincie" aria-pressed="false">Dacia romană</button></div>
  <ol class="btl">${TL.map(([y, e, t, d, l]) => `<li data-era="${e}"><span class="btl__y">${esc(y)}</span><span class="btl__t"><b>${esc(t)}</b>${esc(d)} ${l ? `<a href="${l}.html">Citește</a>` : ''}</span></li>`).join('')}</ol></div>`;

// ---- shared sources (all URLs come from research/A–D)
const DIO67 = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/67*.html';
const DIO68 = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/68*.html';
const STRABO = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/7C*.html';
const HDT = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Herodotus/4d*.html';
const LIVIUS_DACIA = 'https://www.livius.org/articles/place/dacia/roman-dacia';

// ---- who's who: [side, name, role · dates, text, page slug or '']
const PPL = [
  ['dac', 'Zalmoxis', 'zeu · după Herodot (sec. V î.Hr.)', 'Geții credeau că, după moarte, merg la Zalmoxis. Strabon spune că fusese întâi preot și abia apoi a fost socotit zeu.', 'religia-dacilor'],
  ['dac', 'Burebista', 'rege · c. 82–44 î.Hr.', 'A unit triburile geto-dacice într-un regat mare. Iulius Cezar pregătea un război împotriva lui, dar amândoi au căzut în 44 î.Hr.', 'burebista'],
  ['dac', 'Deceneu', 'mare preot · sec. I î.Hr.', 'Sfătuitorul lui Burebista. Strabon spune că i-a convins pe geți să-și taie viile și să trăiască fără vin.', 'religia-dacilor'],
  ['dac', 'Diurpaneus / Duras', 'conducători daci · 85–87', 'Diurpaneus a condus atacul în Moesia din iarna 85/86. Nu se știe sigur dacă el și Duras erau același om. Pe la 87, vechiul rege i-a lăsat tronul lui Decebal.', 'razboiul-lui-domitian'],
  ['dac', 'Decebal', 'rege · c. 87–106', 'Ultimul rege al dacilor liberi. Chiar dușmanul lui, Cassius Dio, îl numește un comandant priceput. În 106 și-a luat viața ca să nu fie prins.', 'decebal'],
  ['dac', 'Diegis', 'sol al lui Decebal · 89', 'A mers în locul regelui la pacea cu Domițian. Împăratul i-a pus pe cap o diademă regală. Lucrările moderne îl numesc fratele lui Decebal.', 'razboiul-lui-domitian'],
  ['dac', 'Vezinas', 'al doilea după Decebal · 88', 'După Cassius Dio, la Tapae s-a prefăcut mort ca să scape. Noaptea a fugit.', 'razboiul-lui-domitian'],
  ['dac', 'Bicilis', 'însoțitor al lui Decebal · 106', 'Prins de romani, a arătat unde ascunsese Decebal comoara, sub albia râului Sargetia. Povestea vine de la Cassius Dio.', 'al-doilea-razboi'],
  ['roman', 'Domițian', 'împărat · războiul dacic 85–89', 'A venit pe Dunăre, dar, după Dio, a stat într-un oraș din Moesia. A făcut pace cu Decebal și a ținut un triumf de care s-a râs.', 'razboiul-lui-domitian'],
  ['roman', 'Oppius Sabinus', 'guvernatorul Moesiei · ucis în 85/86', 'Fost consul. A fost ucis când dacii au trecut Dunărea. Iordanes spune că i-au tăiat capul.', 'razboiul-lui-domitian'],
  ['roman', 'Cornelius Fuscus', 'prefectul pretoriului · ucis în 86/87', 'A trecut Dunărea cu o armată mare și a fost învins și ucis. Romanii au pierdut atunci un steag, regăsit de Traian în 102.', 'razboiul-lui-domitian'],
  ['roman', 'Tettius Iulianus', 'general · 88', 'Și-a pus soldații să-și scrie numele pe scuturi, ca să se vadă cine e viteaz. I-a învins pe daci la Tapae.', 'razboiul-lui-domitian'],
  ['roman', 'Traian', 'împărat · 98–117', 'Primul împărat născut în afara Italiei, la Italica, în Hispania. A purtat cele două războaie dacice și a făcut din Dacia provincie romană.', 'traian'],
  ['roman', 'Longinus', 'comandant roman · 105', 'Decebal l-a chemat la discuții și l-a luat prizonier. Ca să nu fie folosit la șantaj, Longinus s-a otrăvit.', 'al-doilea-razboi'],
  ['roman', 'Tiberius Claudius Maximus', 'călăreț · 106', 'A dus capul lui Decebal la Traian. Scena e sculptată pe piatra lui de mormânt, găsită în 1965 în Grecia.', 'decebal'],
  ['roman', 'Apolodor din Damasc', 'arhitect și inginer · podul 103–105', 'A construit podul de la Drobeta și Forul lui Traian din Roma. Probabil a proiectat și Columna.', 'apolodor'],
  ['roman', 'Terentius Scaurianus', 'guvernator · primii ani ai provinciei', 'Unul dintre primii guvernatori ai Daciei. Numele lui apare pe inscripția de întemeiere a coloniei Ulpia Traiana Sarmizegetusa.', 'orasele-daciei-romane'],
  ['roman', 'Hadrian', 'împărat · din 117', 'Urmașul lui Traian. A păstrat Dacia, dar a împărțit-o în provincii mai mici. Dio spune că a scos partea de lemn a podului de la Drobeta.', 'provincia-dacia'],
  ['roman', 'Aurelian', 'împărat · 270–275', 'A retras armata și administrația la sud de Dunăre, pe la 271–275. Acolo a apărut o nouă provincie numită tot Dacia.', 'retragerea-aureliana'],
  ['roman', 'Cassius Dio', 'istoric și senator · sec. III', 'A scris în greacă o istorie a Romei, cea mai bogată povestire a războaielor dacice. Partea despre Traian ne-a ajuns doar ca rezumat.', 'surse-antice'],
];
const pplHTML = () => `<ul class="ppl">${PPL.map(([s, n, r, t, l]) => `<li data-side="${s}"><b>${n}</b><small>${r}</small><p>${t}${l ? ` <a href="${l}.html">Citește</a>` : ''}</p></li>`).join('')}</ul>`;

// ---- glossary: [term, definition (HTML), page slug]
const GLS = [
  ['auxiliar', 'Soldat din trupele auxiliare, de obicei fără cetățenie romană. Auxiliarii luptau des în prima linie: arcași sirieni, prăștiași și alții.', 'armata-romana'],
  ['Bastarni', 'Popor germanic. După unele lucrări, au luptat alături de daci în iarna 101–102.', 'armata-dacica'],
  ['castru', 'Tabără militară romană, înconjurată de șanț și val. Multe orașe ale Daciei romane au crescut lângă castre.', 'armata-romana'],
  ['colonie', 'Cel mai înalt rang al unui oraș roman. Ulpia Traiana Sarmizegetusa a fost o colonie de veterani.', 'orasele-daciei-romane'],
  ['comati', '„Pletoșii”: dacii de rând, care umblau cu capul descoperit și cu părul lung.', 'viata-dacilor'],
  ['Dacicus', '„Învingătorul dacilor”, titlu primit de Traian după primul război, în 102.', 'traian'],
  ['-dava', 'Terminație a multor nume de așezări dacice. Însemna „așezare” sau „cetate”.', 'viata-dacilor'],
  ['denar', 'Monedă romană de argint. Dacii foloseau denari și făceau copii foarte bune după ei.', 'monedele-dacilor'],
  ['draco', 'Stindardul dacilor: un cap de lup din metal și un corp de șarpe din pânză, care șuiera în vânt.', 'draco'],
  ['epitomă', 'Rezumatul unei cărți mai lungi. Cărțile lui Cassius Dio despre războaiele dacice ne-au ajuns în epitoma călugărului bizantin Ioan Xifilinul.', 'surse-antice'],
  ['falx', 'Arma tipică a dacilor (în română, falce): o lamă curbă, ascuțită pe partea interioară. Varianta mare se ținea cu ambele mâini.', 'armata-dacica'],
  ['for', 'Piața centrală a unui oraș roman. Forul lui Traian din Roma a fost plătit din prada războaielor dacice.', 'columna-lui-traian'],
  ['friză', 'Bandă lungă de sculpturi. Friza Columnei lui Traian are 190–200 m și aproximativ 155 de scene.', 'columna-lui-traian'],
  ['gladius', 'Sabia scurtă a legionarului roman.', 'armata-romana'],
  ['ius Italicum', 'Cel mai mare privilegiu al unui oraș de provincie: locuitorii erau tratați ca și cum ar fi trăit în Italia.', 'orasele-daciei-romane'],
  ['Kogaionon', 'Muntele sfânt al geților, după Strabon. Nu se știe unde era.', 'religia-dacilor'],
  ['legiune', 'Mare unitate a armatei romane, formată din cetățeni romani. Legiunea a XIII-a Gemina a stat la Apulum (Alba Iulia).', 'armata-romana'],
  ['libert', 'Fost sclav, eliberat de stăpân. Prin libertul său, Longinus a primit otrava cu care s-a sinucis.', 'al-doilea-razboi'],
  ['limes', 'Granița fortificată a Imperiului: un lanț de castre, turnuri de pază și valuri de pământ.', 'provincia-dacia'],
  ['Mars Ultor', '„Marte Răzbunătorul”, zeul roman al războiului. Monumentul de la Adamclisi i-a fost dedicat lui.', 'tropaeum-traiani'],
  ['matriță', 'Ștanța cu care se băteau monedele. La Tilișca s-au găsit 14 matrițe dacice, plus una în 2025.', 'monedele-dacilor'],
  ['metopă', 'Panou de piatră sculptat. Tropaeum Traiani avea 54 de metope; 48 se păstrează în muzeul de la Adamclisi.', 'tropaeum-traiani'],
  ['municipiu', 'Oraș roman cu drepturi proprii. Multe orașe din Dacia au fost întâi municipii, apoi colonii, ca Napoca.', 'orasele-daciei-romane'],
  ['murus dacicus', 'Zidul dacic: două fețe din blocuri de piatră, umplute cu pământ și pietre și legate cu bârne de lemn.', 'cetatile-din-muntii-orastiei'],
  ['pileati', '„Cei cu căciulă”: nobilii daci, care purtau o căciulă de pâslă.', 'viata-dacilor'],
  ['pilum', 'Sulița de aruncat a legionarului roman.', 'armata-romana'],
  ['pretorieni', 'Garda personală a împăratului. Cornelius Fuscus, comandantul lor, a murit în Dacia.', 'armata-romana'],
  ['procurator', 'Funcționar al împăratului. Minele de aur din Dacia erau conduse de un <em>procurator aurariarum</em>, cu sediul la Ampelum (Zlatna).', 'alburnus-maior'],
  ['propagandă', 'Mesaj făcut ca să laude o parte și să convingă oamenii. Columna lui Traian este artă de propagandă, nu o fotografie a războiului.', 'columna-lui-traian'],
  ['provincie', 'Teritoriu cucerit, condus de un guvernator trimis de Roma. Dacia a devenit provincie în 106.', 'provincia-dacia'],
  ['rege clientelar', 'Rege care își păstra tronul, dar trebuia să țină cu Roma. Așa a devenit Decebal după pacea din 89.', 'razboiul-lui-domitian'],
  ['romanizare', 'Procesul lung prin care oamenii preiau limba latină și obiceiurile romane.', 'nasterea-limbii-romane'],
  ['Roxolani', 'Popor de sarmați, aliat cu dacii. În iarna 101–102 au trecut împreună Dunărea înghețată.', 'armata-dacica'],
  ['sanctuar', 'Loc sfânt, pentru rugăciuni și ritualuri. La Sarmizegetusa Regia există sanctuare rotunde și dreptunghiulare.', 'religia-dacilor'],
  ['Senat', 'Adunarea celor mai importanți oameni din Roma. În 105, Senatul l-a declarat pe Decebal dușman al Romei.', 'al-doilea-razboi'],
  ['sica', 'Falcea scurtă, ținută într-o singură mână.', 'armata-dacica'],
  ['stater', 'Monedă de aur. Cei mai cunoscuți sunt staterii cu inscripția grecească KOSON.', 'monedele-dacilor'],
  ['tarabostes', 'Numele dat nobililor daci de istoricul Iordanes.', 'armata-dacica'],
  ['tăblițe cerate', 'Tăblițe de lemn acoperite cu ceară, pe care se scria cu un bețișor ascuțit. La Alburnus Maior s-au găsit aproximativ 25, din anii 131–167.', 'alburnus-maior'],
  ['testudo', '„Broasca țestoasă”: formație în care legionarii își lipeau scuturile deasupra și în jurul lor.', 'armata-romana'],
  ['Tres Daciae', '„Cele trei Dacii”: numele dat celor trei provincii în care a fost împărțită Dacia romană.', 'provincia-dacia'],
  ['triumf', 'Parada de victorie a unui general la Roma. Traian a sărbătorit un triumf după pacea din 102.', 'primul-razboi'],
  ['veteran', 'Fost soldat, lăsat la vatră după anii de serviciu. Prima colonie din Dacia a fost întemeiată pentru veterani.', 'orasele-daciei-romane'],
].sort((x, y) => x[0].replace(/^-/, '').localeCompare(y[0].replace(/^-/, ''), 'ro'));
const glsHTML = () => `<input class="gls__f" type="search" placeholder="Caută un termen…" aria-label="Caută în glosar"><dl class="gls">${GLS.map(([t, d, l]) => `<div><dt>${t}</dt><dd>${d} <a href="${l}.html">Citește</a></dd></div>`).join('')}</dl>`;

export const unelte = [
  {
    slug: 'harta', cat: 'unelte', art: 'map', title: 'Harta interactivă',
    kicker: 'Instrument · 14 locuri', h1: 'Dacia pe <em>hartă</em>',
    summary: 'Unde erau cetățile dacice, podul, orașele romane și minele de aur. Apasă pe fiecare punct.',
    tags: ['hartă', 'harta', 'locuri', 'geografie', 'orase'],
    lede: 'Războaiele daco-romane s-au purtat pe un teritoriu pe care îl poți recunoaște și azi pe harta României și a Serbiei. Apasă pe un punct ca să afli ce era acolo.',
    sections: [
      { id: 'harta-int', h: 'Harta', html: `<div class="map" data-map>${mapSVG(mapKeys)}<div class="map__info" aria-live="polite"></div><script type="application/json">${JSON.stringify(mapData).replace(/</g, '\\u003c')}</script></div><p class="note">Harta e simplificată: râurile, munții și granița provinciei sunt desenate aproximativ. Linia punctată arată provincia romană Dacia după 106.</p>` },
      { id: 'cum-citesti', h: 'Cum citești harta', html: `<p>Linia aurie groasă este <strong>Dunărea</strong>. La sud de ea se afla provincia romană <strong>Moesia</strong>, iar la nord trăiau dacii. Banda maro închis arată arcul <strong>Carpaților</strong>.</p><p>Punctul roșu este <strong>Sarmizegetusa Regia</strong>, capitala lui Decebal, ascunsă în Munții Orăștiei. Romanii au atacat-o venind dinspre Dunăre, prin trecătoarea de la <strong>Tapae</strong>.</p><p>După 106, romanii au construit orașe noi: <strong>Ulpia Traiana Sarmizegetusa</strong>, capitala provinciei, apoi <strong>Apulum</strong>, <strong>Napoca</strong>, <strong>Potaissa</strong> și altele. Multe orașe din România de azi s-au ridicat pe locul lor.</p>` },
      { id: 'azi', h: 'Unde sunt azi', html: `<ul><li><strong>Apulum</strong> este azi Alba Iulia.</li><li><strong>Napoca</strong> este azi Cluj-Napoca, care și-a păstrat numele roman.</li><li><strong>Potaissa</strong> este azi Turda.</li><li><strong>Drobeta</strong> este azi Drobeta-Turnu Severin.</li><li><strong>Alburnus Maior</strong> este azi Roșia Montană.</li><li><strong>Tropaeum Traiani</strong> se află lângă satul Adamclisi, în județul Constanța.</li><li><strong>Viminacium</strong> se află lângă Kostolac, în Serbia.</li></ul>` },
    ],
    recap: ['Dunărea era granița dintre Imperiul Roman (Moesia) și daci.', 'Capitala dacică se afla în Munții Orăștiei.', 'Multe orașe de azi au nume și origini romane: Cluj-Napoca, Alba Iulia, Turda.'],
    quiz: [
      { q: 'Ce oraș de azi se află pe locul vechiului Apulum?', options: ['Cluj-Napoca', 'Alba Iulia', 'Turda'], a: 1, why: 'Apulum, tabăra Legiunii a XIII-a Gemina, este azi Alba Iulia.' },
      { q: 'Ce râu despărțea Dacia de provincia Moesia?', options: ['Mureșul', 'Oltul', 'Dunărea'], a: 2, why: 'Dunărea era granița de nord a Imperiului în această regiune.' },
    ],
    related: ['cronologie', 'orasele-daciei-romane', 'cetatile-din-muntii-orastiei'],
    sources: [
      ['UNESCO, Dacian Fortresses of the Orastie Mountains', 'https://whc.unesco.org/en/list/906'],
      ['LEIZA, Roman Towns in Dacia', 'https://www1.leiza.de/transformation/romania/civitates/textengl.htm'],
      ['Encyclopaedia Britannica, „Dacia”', 'https://www.britannica.com/place/Dacia'],
    ],
  },
  {
    slug: 'cronologie', cat: 'unelte', art: 'timeline', title: 'Cronologia mare',
    kicker: `Instrument · ${TL.length} repere`, h1: 'Istoria pe o <em>linie</em>',
    summary: 'De la Burebista la retragerea aureliană: toate datele importante, pe care le poți filtra după epocă.',
    tags: ['cronologie', 'date', 'ani', 'timeline', 'repere', 'linia timpului'],
    lede: 'Peste trei sute de ani de istorie încap pe o singură pagină. Alege o epocă și urmărește cum s-a ajuns de la regatul lui Burebista la provincia romană Dacia.',
    stats: [['repere în cronologie', String(TL.length)], ['ani acoperiți (aprox.)', '350'], ['epoci', '3']],
    sections: [
      { id: 'linia', h: 'Cronologia', html: tlBig() },
      { id: 'cum-folosesti', h: 'Cum să folosești cronologia', html: `<p>Apasă pe butoanele de sus ca să vezi o singură epocă: <strong>Regatul dac</strong>, <strong>Războaie</strong> sau <strong>Dacia romană</strong>. Butonul <strong>Toate</strong> le arată din nou pe toate.</p><p>Fiecare rând are un an, un titlu și o explicație scurtă. Linkul <strong>Citește</strong> te duce la pagina cu toată povestea.</p><ul><li><strong>î.Hr.</strong> înseamnă „înainte de Hristos”. Anii fără semn sunt după Hristos.</li><li><strong>c.</strong> (circa) înseamnă „aproximativ”.</li><li>Un an scris cu bară, ca <strong>86/87</strong>, arată că sursele nu dau anul exact sau că fapta s-a petrecut iarna, între cei doi ani.</li></ul>` },
    ],
    facts: ['Între moartea lui Burebista (44 î.Hr.) și războiul lui Domițian (85–89) au trecut aproape 130 de ani.', 'Provincia Dacia a durat ceva mai mult de 160 de ani, din 106 până pe la 271–275.'],
    recap: ['Regatul dac: Burebista (c. 82–44 î.Hr.), apoi Decebal (din c. 87).', 'Războaie: Domițian (85–89), Traian (101–102 și 105–106).', 'Dacia romană: din 106 până la retragerea aureliană (c. 271–275).'],
    quiz: [
      { q: 'Ce s-a întâmplat în anul 106?', options: ['A căzut Sarmizegetusa Regia, iar Dacia a devenit provincie', 'A fost inaugurată Columna lui Traian', 'A murit Burebista'], a: 0, why: 'Columna a fost inaugurată în 113, iar Burebista a murit în 44 î.Hr.' },
      { q: 'Care dintre aceste evenimente s-a petrecut primul?', options: ['Podul de la Drobeta', 'Moartea lui Burebista', 'Retragerea aureliană'], a: 1, why: 'Burebista a murit în 44 î.Hr., cu peste o sută de ani înaintea podului (c. 103–105).' },
    ],
    debate: '<p>Unii ani nu sunt siguri. Fuscus a fost învins în 86 sau în 87, pacea cu Domițian s-a încheiat în 88 sau în 89, iar retragerea aureliană este datată între 271 și 275. Începutul domniei lui Burebista (c. 82 î.Hr.) este o reconstituire modernă.</p>',
    related: ['harta', 'personaje', 'primul-razboi', 'al-doilea-razboi'],
    sources: [
      ['Cassius Dio, Istoria romană, cartea 68 (LacusCurtius)', DIO68],
      ['Livius.org, „Trajan”', 'https://www.livius.org/articles/person/trajan/'],
      ['Livius.org, „Roman Dacia”', LIVIUS_DACIA],
      ['Eutropius, Breviarium 9.15 (Dickinson College Commentaries)', 'https://dcc.dickinson.edu/node/29612'],
    ],
  },
  {
    slug: 'personaje', cat: 'unelte', art: 'people', title: 'Personaje: cine e cine',
    kicker: `Instrument · ${PPL.length} de personaje`, h1: 'Oamenii din <em>poveste</em>',
    summary: 'Regi, preoți, împărați, generali, un arhitect și un istoric: cine a fost fiecare, pe scurt.',
    tags: ['personaje', 'oameni', 'regi', 'imparati', 'generali', 'cine e cine', 'decebal', 'traian', 'burebista'],
    lede: 'Războaiele daco-romane au mulți eroi și multe nume ciudate. Aici îi găsești pe toți, pe scurt: cu chenar auriu dacii, cu chenar roșu romanii.',
    stats: [['personaje daci', String(PPL.filter((p) => p[0] === 'dac').length)], ['personaje romane', String(PPL.filter((p) => p[0] === 'roman').length)]],
    sections: [
      { id: 'cine-e-cine', h: 'Cine e cine', html: `<p>Personajele sunt așezate în ordinea în care apar în poveste. Datele cu „c.” sunt aproximative.</p>${pplHTML()}` },
      { id: 'cum-stim', h: 'De unde le știm numele', html: `<p>Cele mai multe nume vin de la autori romani și greci, mai ales de la <strong>Cassius Dio</strong>. Dacii nu ne-au lăsat cărți. Câteva nume au fost găsite pe pietre: Burebista apare într-o inscripție grecească de la Dionysopolis, iar Tiberius Claudius Maximus pe propria piatră de mormânt. Află mai multe pe pagina <a href="surse-antice.html">De unde știm</a>.</p>` },
    ],
    facts: ['Pe piatra de mormânt a lui Tiberius Claudius Maximus apare chiar scena în care ajunge la Decebal.', 'Despre Zalmoxis, Herodot nu știa dacă fusese om sau zeu.'],
    recap: ['Regii daci cei mai importanți: Burebista și Decebal.', 'Împărații romani: Domițian, Traian, Hadrian, Aurelian.', 'Multe lucruri despre ei le știm doar de la Cassius Dio.'],
    quiz: [
      { q: 'Cine a dus capul lui Decebal la Traian?', options: ['Longinus', 'Tiberius Claudius Maximus', 'Tettius Iulianus'], a: 1, why: 'Faptul este sculptat pe piatra lui de mormânt, găsită în Grecia în 1965.' },
      { q: 'Cine a fost Deceneu?', options: ['Marele preot și sfătuitorul lui Burebista', 'Fratele lui Traian', 'Un general roman'], a: 0, why: 'Strabon spune că i-a convins pe geți să renunțe la vin.' },
      { q: 'Ce împărat a retras armata romană din Dacia?', options: ['Hadrian', 'Domițian', 'Aurelian'], a: 2, why: 'Aurelian a retras armata și administrația pe la 271–275.' },
    ],
    debate: '<p>Nu se știe sigur cine a condus dacii înainte de 87. Diurpaneus și Duras ar putea fi același om, iar unii cercetători au crezut chiar că Diurpaneus era Decebal. Nici faptul că Diegis era fratele lui Decebal nu este sigur.</p>',
    related: ['decebal', 'traian', 'burebista', 'apolodor'],
    sources: [
      ['Cassius Dio, Istoria romană, cartea 67 (LacusCurtius)', DIO67],
      ['Cassius Dio, Istoria romană, cartea 68 (LacusCurtius)', DIO68],
      ['Strabon, Geografia 7.3 (LacusCurtius)', STRABO],
      ['A. Mócsy, „The Dacian Kingdom”, History of Transylvania', 'https://mek.oszk.hu/03400/03407/html/10.html'],
      ['M. P. Speidel, „The Captor of Decebalus”, Journal of Roman Studies 60 (1970)', 'https://cambridge.org/core/journals/journal-of-roman-studies/article/captor-of-decebalus-a-new-inscription-from-philippi/B9D4549A499EC3627C2C3A9419DC6370'],
    ],
  },
  {
    slug: 'glosar', cat: 'unelte', art: 'letters', title: 'Glosar',
    kicker: `Instrument · ${GLS.length} de termeni`, h1: 'Cuvintele <em>istoriei</em>',
    summary: 'Castru, falx, metopă, rege clientelar: toți termenii grei de pe site, explicați pe scurt.',
    tags: ['glosar', 'dictionar', 'termeni', 'cuvinte', 'definitii', 'explicatii'],
    lede: 'Ai dat peste un cuvânt pe care nu-l știi? Scrie-l în căsuța de mai jos. Fiecare termen are o explicație scurtă și un link spre pagina unde apare.',
    stats: [['termeni explicați', String(GLS.length)]],
    sections: [
      { id: 'termeni', h: 'Termeni de la A la Z', html: glsHTML() },
      { id: 'sfat', h: 'Un sfat', html: `<p>Mulți termeni sunt latinești, pentru că așa îi foloseau romanii: <em>limes</em>, <em>testudo</em>, <em>ius Italicum</em>. Alții sunt nume puse de autori antici, ca <em>pileati</em> și <em>comati</em>. Când un termen nu e în listă, caută-l în pagina din care ai venit.</p>` },
    ],
    recap: ['Termenii militari romani: legiune, auxiliar, castru, testudo, limes.', 'Termenii dacici: falx, draco, pileati, comati, murus dacicus.', 'Termenii despre orașe: colonie, municipiu, ius Italicum.'],
    quiz: [
      { q: 'Ce era un castru?', options: ['O tabără militară romană', 'O monedă dacică', 'Un zeu roman'], a: 0, why: 'Castrul era înconjurat de șanț și val. Multe orașe au crescut lângă castre.' },
      { q: 'Ce înseamnă „rege clientelar”?', options: ['Un rege care face comerț', 'Un rege care își păstrează tronul, dar ține cu Roma', 'Un rege ales de popor'], a: 1, why: 'Așa a devenit Decebal după pacea din 89.' },
    ],
    related: ['armata-romana', 'armata-dacica', 'orasele-daciei-romane'],
    sources: [
      ['Cassius Dio, Istoria romană, cartea 68 (LacusCurtius)', DIO68],
      ['LEIZA, Roman Towns in Dacia', 'https://www1.leiza.de/transformation/romania/civitates/textengl.htm'],
      ['Livius.org, „Roman Dacia”', LIVIUS_DACIA],
    ],
  },
  {
    slug: 'surse-antice', cat: 'unelte', art: 'scroll', title: 'Sursele antice: de unde știm?',
    kicker: 'Instrument · istoricii și pietrele', h1: 'De unde <em>știm</em>?',
    summary: 'Herodot, Strabon, Cassius Dio, cartea pierdută a lui Traian, Columna și arheologii: cine ne spune povestea și cât îl putem crede.',
    tags: ['surse', 'izvoare', 'herodot', 'strabon', 'cassius dio', 'dacica', 'pliniu', 'eutropius', 'iordanes', 'arheologie', 'daicoviciu'],
    lede: 'Dacii nu ne-au lăsat cărți. Aproape tot ce știm vine de la dușmanii lor, de la imagini făcute ca să laude Roma și de la ce scot arheologii din pământ. Un istoric bun le verifică pe toate.',
    stats: [['cuvinte păstrate din cartea lui Traian', '5'], ['ani între Dio și rezumatul lui Xifilinul (aprox.)', '900'], ['metope la Adamclisi', '54']],
    sections: [
      { id: 'herodot', h: 'Herodot', html: `<p>Istoricul grec <strong>Herodot</strong> a scris în secolul al V-lea î.Hr., cu aproape 600 de ani înainte de Traian. În <em>Istorii</em> (cartea a IV-a), el spune că geții sunt „cei mai viteji și cei mai drepți dintre traci” și că se cred nemuritori. Tot el povestește despre zeul <a href="religia-dacilor.html">Zalmoxis</a> și despre solul trimis la zeu.</p><p>Herodot scria din auzite, de la grecii de la Marea Neagră. Uneori spune singur că nu crede o poveste.</p>` },
      { id: 'strabon', h: 'Strabon', html: `<p>Geograful grec <strong>Strabon</strong> (<em>Geografia</em>, cartea a VII-a) este principala sursă despre <a href="burebista.html">Burebista</a> și marele preot Deceneu. El spune că dacii și geții vorbeau aceeași limbă și pomenește muntele sfânt Kogaionon.</p><p>Strabon scrie că geții și dacii puteau strânge odinioară 200&nbsp;000 de oameni, dar pe vremea lui doar vreo 40&nbsp;000. Istoricii moderni se îndoiesc de aceste cifre.</p>` },
      { id: 'dio', h: 'Cassius Dio', html: `<p><strong>Cassius Dio</strong> a fost un senator roman care scria în greacă, la începutul secolului al III-lea. <em>Istoria romană</em> a lui este cea mai bogată povestire a războaielor dacice: ciuperca cu mesaj, bandajele lui Traian, condițiile păcii, podul, moartea lui Decebal și comoara din râul Sargetia.</p><p>Problema: cărțile despre aceste războaie nu ni s-au păstrat întregi. Le cunoaștem dintr-un rezumat (o <em>epitomă</em>) făcut în secolul al XI-lea de călugărul bizantin <strong>Ioan Xifilinul</strong>, la aproape 900 de ani după Dio. Multe amănunte s-au pierdut. Chiar editorul modern al textului se îndoiește de povestea comorii.</p>` },
      { id: 'dacica', h: 'Cartea pierdută a lui Traian', html: `<p>Traian a scris el însuși o carte despre război, <em>Dacica</em>, după modelul însemnărilor lui Iulius Cezar. Cartea s-a pierdut. A rămas o singură frază, citată de gramaticul <strong>Priscian</strong>:</p><p><em>inde Berzobim, deinde Aizi processimus</em>, adică „de acolo am înaintat la Berzobis, apoi la Aizis”.</p><p>Atât: cinci cuvinte dintr-o carte întreagă.</p>` },
      { id: 'getica', h: 'Getica lui Criton', html: `<p><strong>Criton din Heracleea</strong> era medicul-șef al lui Traian în timpul campaniei. A scris o carte despre geți și daci, <em>Getica</em>, și ea pierdută.</p><p>Un autor de mai târziu, Ioannes Lydus, îi atribuie lui Criton cifre uriașe pentru prada lui Traian: 5 milioane de livre de aur și 10 milioane de livre de argint. Istoricii cred că e o greșeală de copiere. <a href="aurul-dacilor.html">Aurul dacilor</a> rămâne o poveste cu multe cifre nesigure.</p>` },
      { id: 'pliniu', h: 'Scrisoarea lui Pliniu', html: `<p><strong>Pliniu cel Tânăr</strong> i-a scris pe la 107 prietenului său Caninius Rufus (<em>Scrisori</em> 8.4). Îl îndemna să scrie un poem despre războiul dacic, cu râuri abătute din albie, poduri noi, tabere pe munți abrupți și un rege alungat din palat și din viață.</p><p>Pliniu glumea că numele barbare nu vor încăpea în versurile grecești. Poemul lui Caninius nu s-a păstrat.</p>` },
      { id: 'eutropius', h: 'Eutropius', html: `<p><strong>Eutropius</strong> a scris în secolul al IV-lea o istorie foarte scurtă a Romei, <em>Breviarium</em>. El spune că noua provincie avea un contur de un milion de pași (aproximativ 1&nbsp;480 km) și că Senatul îl ura pe fiecare împărat nou să fie „mai norocos decât Augustus, mai bun decât Traian”.</p><p>Tot Eutropius povestește <a href="retragerea-aureliana.html">retragerea aureliană</a>: Aurelian a renunțat la provincie și i-a mutat pe romani în Moesia, la sud de Dunăre.</p>` },
      { id: 'iordanes', h: 'Iordanes', html: `<p><strong>Iordanes</strong> a scris în anul 551 <em>Getica</em>, o istorie a goților. Pentru că îi încurcă pe <strong>geți</strong> cu <strong>goții</strong>, a pus în carte și povești despre Burebista, Deceneu și Zalmoxis.</p><p>Unele informații sunt utile, de exemplu numele de <em>tarabostes</em> pentru nobilii daci. Altele, ca lecțiile de astronomie ale lui Deceneu, sunt privite cu multă rezervă.</p>` },
      { id: 'imagini', h: 'Imaginile: Columna și Adamclisi', html: `<p><a href="columna-lui-traian.html">Columna lui Traian</a> (113) este cea mai mare „carte în imagini” despre război. Dar este <strong>artă de propagandă</strong>: personajele urmează tipare fixe, iar fiecare scenă combină mai multe momente.</p><p>La <a href="tropaeum-traiani.html">Adamclisi</a>, cele 54 de metope au un stil simplu, „provincial”. Aici legionarii poartă zale sau armură din solzi, nu armura din plăci de pe Columnă. Cercetătorii discută care dintre cele două monumente e mai aproape de realitate.</p>` },
      { id: 'arheologie', h: 'Arheologia', html: `<p>Pământul păstrează ce cărțile au uitat. <strong>Constantin Daicoviciu</strong> (1898–1973), profesor la Cluj, a condus din anii 1950 săpături sistematice în cetățile din Munții Orăștiei, inclusiv la <a href="sarmizegetusa-regia.html">Sarmizegetusa Regia</a>. Acolo s-a găsit, în 1954–1955, vasul cu ștampila DECEBALVS PER SCORILO.</p><p>Fiul lui, <strong>Hadrian Daicoviciu</strong> (1932–1984), a scris despre cetăți și despre Ulpia Traiana. El a popularizat și teoria unui calendar dacic de 360 de zile, pe care cercetările mai noi au contestat-o. Și arheologii pot greși, iar alți arheologi îi corectează.</p><p>Alte descoperiri au completat textele: piatra de mormânt a lui Tiberius Claudius Maximus (găsită în 1965) și <a href="alburnus-maior.html">tăblițele cerate</a> de la Alburnus Maior.</p>` },
      { id: 'verifica', h: 'Cum verifici o sursă', html: `<ol><li><strong>Cine a scris?</strong> Era roman, grec sau dac? Era de partea cuiva?</li><li><strong>Când a scris?</strong> Cât de departe era de evenimente?</li><li><strong>De unde știa?</strong> A văzut cu ochii lui, a auzit de la alții sau a copiat?</li><li><strong>Ne-a ajuns întreagă?</strong> Sau doar un rezumat ori un citat?</li><li><strong>Mai spune cineva la fel?</strong> O altă sursă sau o descoperire arheologică confirmă?</li><li><strong>Ce voia să obțină?</strong> Să informeze, să laude sau să distreze?</li></ol>` },
    ],
    quote: { text: 'Războiul dacic este un subiect nou și bogat: fapte adevărate care se citesc ca o poveste.', ref: 'Pliniu cel Tânăr, Scrisori 8.4 (rezumat)' },
    facts: ['Din cartea lui Traian despre război s-au păstrat doar cinci cuvinte latinești.', 'Ce citim azi din Cassius Dio despre războaie este mai ales un rezumat făcut cu aproape 900 de ani mai târziu.', 'Pliniu glumea că numele regelui dac era prea aspru ca să încapă într-un poem.'],
    recap: ['Herodot și Strabon sunt cele mai vechi surse despre geți.', 'Cassius Dio povestește războaiele, dar îl avem doar în rezumat.', 'Cărțile lui Traian și Criton s-au pierdut.', 'Iordanes încurcă geții cu goții.', 'Columna și Adamclisi sunt propagandă; arheologia ajută la verificare.'],
    quiz: [
      { q: 'Cum ne-a ajuns istoria lui Cassius Dio despre războaiele dacice?', options: ['Întreagă, în original', 'Ca rezumat făcut de un călugăr bizantin', 'Pictată pe Columnă'], a: 1, why: 'Rezumatul (epitoma) a fost făcut în secolul al XI-lea de Ioan Xifilinul.' },
      { q: 'Ce s-a păstrat din cartea Dacica a lui Traian?', options: ['Nimic', 'O singură frază, citată de Priscian', 'Toată cartea'], a: 1, why: '„inde Berzobim, deinde Aizi processimus”: de acolo am înaintat la Berzobis, apoi la Aizis.' },
      { q: 'De ce trebuie citit Iordanes cu grijă?', options: ['Pentru că îi încurcă pe geți cu goții', 'Pentru că a scris în dacă', 'Pentru că a fost dac'], a: 0, why: 'El scria o istorie a goților și a amestecat poveștile celor două popoare.' },
    ],
    debate: '<p>Aproape toate sursele scrise sunt romane sau grecești. Nu avem nicio relatare scrisă de un dac, așa că le cunoaștem doar „din afară”.</p>',
    related: ['columna-lui-traian', 'tropaeum-traiani', 'religia-dacilor', 'decebal'],
    sources: [
      ['Herodot, Istorii 4.93–96 (LacusCurtius)', HDT],
      ['Strabon, Geografia 7.3 (LacusCurtius)', STRABO],
      ['Cassius Dio, Istoria romană, cartea 68 (LacusCurtius)', DIO68],
      ['Pliniu cel Tânăr, Scrisori 8.4 (romanletters.org)', 'https://romanletters.org/letters/pliny_younger/8004/'],
      ['Eutropius, Breviarium 8 (The Latin Library)', 'https://www.thelatinlibrary.com/eutropius/eutropius8.shtml'],
      ['Iordanes, Getica (Project Gutenberg)', 'https://www.gutenberg.org/cache/epub/14809/pg14809.html'],
      ['Wikipedia, „Dacica” și „Criton of Heraclea” (surse secundare)', 'https://en.wikipedia.org/wiki/Dacica'],
      ['J. C. N. Coulston, despre Columna lui Traian (PDF)', 'https://a-r-m-e-s.org/wp-content/uploads/2023/09/476-031-044-Coulston.pdf'],
      ['Wikipedia, „Constantin Daicoviciu” (sursă secundară)', 'https://en.wikipedia.org/wiki/Constantin_Daicoviciu'],
    ],
  },
  {
    slug: 'test-final', cat: 'unelte', art: 'draco', title: 'Testul final',
    kicker: 'Instrument · 15 întrebări', h1: 'Testul <em>final</em>',
    summary: 'Cincisprezece întrebări din tot site-ul: regi, războaie, monumente, armate și Dacia romană.',
    tags: ['test', 'quiz', 'intrebari', 'verificare', 'recapitulare', 'evaluare'],
    lede: 'Ai citit paginile? Verifică ce ai reținut. Fiecare răspuns vine cu o explicație scurtă.',
    stats: [['întrebări', '15'], ['teme', '6']],
    sections: [
      { id: 'inainte', h: 'Înainte să începi', html: `<p>Întrebările acoperă tot site-ul. Dacă nu știi un răspuns, recitește pagina potrivită:</p><ul><li>Oamenii: <a href="burebista.html">Burebista</a>, <a href="decebal.html">Decebal</a>, <a href="traian.html">Traian</a>, <a href="apolodor.html">Apolodor din Damasc</a>.</li><li>Războaiele: <a href="razboiul-lui-domitian.html">războiul lui Domițian</a>, <a href="primul-razboi.html">primul război</a>, <a href="al-doilea-razboi.html">al doilea război</a>.</li><li>Locurile: <a href="podul-de-la-drobeta.html">podul de la Drobeta</a>, <a href="columna-lui-traian.html">Columna</a>, <a href="tropaeum-traiani.html">Tropaeum Traiani</a>.</li><li>Armatele: <a href="armata-dacica.html">armata dacică</a>, <a href="draco.html">stindardul draco</a>.</li><li>Lumea dacilor: <a href="religia-dacilor.html">religia</a>.</li><li>Dacia romană: <a href="orasele-daciei-romane.html">orașele</a>, <a href="alburnus-maior.html">Alburnus Maior</a>, <a href="retragerea-aureliana.html">retragerea aureliană</a>, <a href="nasterea-limbii-romane.html">limba română</a>.</li></ul><p>Pentru date, folosește <a href="cronologie.html">cronologia</a>, iar pentru cuvinte grele, <a href="glosar.html">glosarul</a>.</p>` },
    ],
    recap: ['Ține minte anii-cheie: 89, 101–102, 105–106, 113, c. 271–275.', 'Leagă fiecare monument de locul lui: Columna la Roma, Tropaeum Traiani la Adamclisi, podul la Drobeta.'],
    quiz: [
      { q: 'Cine a unit triburile geto-dacice într-un regat mare, în secolul I î.Hr.?', options: ['Decebal', 'Burebista', 'Deceneu'], a: 1, why: 'Burebista a domnit cam între 82 și 44 î.Hr., ajutat de marele preot Deceneu.' },
      { q: 'Ce autor antic a scris cel mai vechi despre zeul Zalmoxis?', options: ['Herodot', 'Cassius Dio', 'Eutropius'], a: 0, why: 'Herodot a scris în secolul al V-lea î.Hr.' },
      { q: 'Ce a devenit Decebal prin pacea cu Domițian din 89?', options: ['Prizonier al Romei', 'Rege clientelar al Romei', 'Guvernator al Moesiei'], a: 1, why: 'Își păstra tronul și primea bani și meșteri, dar trebuia să țină cu Roma.' },
      { q: 'Ce general roman i-a învins pe daci la Tapae, în 88?', options: ['Cornelius Fuscus', 'Tettius Iulianus', 'Oppius Sabinus'], a: 1, why: 'Fuscus și Sabinus fuseseră uciși mai înainte de daci.' },
      { q: 'În ce ani au avut loc cele două războaie ale lui Traian cu dacii?', options: ['85–89 și 101–102', '101–102 și 105–106', '105–106 și 271–275'], a: 1, why: 'Al doilea război s-a încheiat în 106, cu cucerirea Daciei.' },
      { q: 'Cine a construit podul peste Dunăre de la Drobeta?', options: ['Apolodor din Damasc', 'Hadrian', 'Tiberius Claudius Maximus'], a: 0, why: 'Podul a fost construit pe la 103–105 și stătea pe 20 de pile de piatră.' },
      { q: 'Ce s-a întâmplat cu Decebal în 106?', options: ['A fugit la sarmați', 'Și-a luat viața ca să nu fie prins', 'A trăit ca prizonier la Roma'], a: 1, why: 'Capul lui a fost dus apoi la Traian și trimis la Roma.' },
      { q: 'Ce armă dacică avea lama curbă, ascuțită pe partea interioară?', options: ['Gladius', 'Pilum', 'Falx'], a: 2, why: 'Gladius și pilum erau armele legionarilor romani.' },
      { q: 'Ce era draco?', options: ['Un stindard cu cap de lup și corp de șarpe din pânză', 'Un zeu dac', 'O cetate dacică'], a: 0, why: 'Când bătea vântul, stindardul șuiera.' },
      { q: 'Ce povestește friza Columnei lui Traian, inaugurată în 113?', options: ['Viața lui Burebista', 'Cele două războaie dacice ale lui Traian', 'Retragerea aureliană'], a: 1, why: 'Columna este artă de propagandă care laudă victoria lui Traian.' },
      { q: 'Cui i-a fost dedicat monumentul Tropaeum Traiani de la Adamclisi?', options: ['Lui Zalmoxis', 'Lui Mars Ultor, „Marte Răzbunătorul”', 'Lui Decebal'], a: 1, why: 'A fost terminat pe la 109 și avea 54 de metope.' },
      { q: 'Care a fost primul oraș și prima capitală a provinciei Dacia?', options: ['Ulpia Traiana Sarmizegetusa', 'Apulum', 'Napoca'], a: 0, why: 'A fost o colonie de veterani; mai târziu sediul guvernatorului s-a mutat la Apulum.' },
      { q: 'Ce s-a găsit în vechile galerii de la Alburnus Maior (Roșia Montană)?', options: ['Statui de aur', 'Tăblițe cerate cu contracte și vânzări', 'Matrițe de monede'], a: 1, why: 'Aproximativ 25 de tăblițe, din anii 131–167.' },
      { q: 'Ce împărat a retras armata și administrația romană la sud de Dunăre?', options: ['Hadrian', 'Aurelian', 'Traian'], a: 1, why: 'Retragerea aureliană este datată pe la 271–275.' },
      { q: 'Din ce cuvânt latinesc vine românescul „biserică”?', options: ['ecclesia', 'basilica', 'familia'], a: 1, why: 'Româna este una dintre puținele limbi romanice care păstrează cuvântul basilica.' },
    ],
    related: ['cronologie', 'personaje', 'glosar'],
    sources: [
      ['Cassius Dio, Istoria romană, cărțile 67–68 (LacusCurtius)', DIO68],
      ['Herodot, Istorii 4.93–96 (LacusCurtius)', HDT],
      ['Livius.org, „Roman Dacia”', LIVIUS_DACIA],
    ],
  },
];
export { esc };
