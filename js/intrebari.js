// Intrebarile din test. "corect" e pozitia raspunsului bun in lista de variante (se numara de la 0).

const intrebari = [
  {
    intrebare: 'Care împărat roman a cucerit Dacia lui Decebal?',
    variante: [
      'Domițian',
      'Traian',
      'Aurelian',
      'Hadrian',
    ],
    corect: 1,
    explicatie: 'Traian a condus ambele războaie, 101–102 și 105–106.',
  },
  {
    intrebare: 'Burebista și Decebal au luptat împreună împotriva romanilor.',
    variante: [
      'Adevărat',
      'Fals',
    ],
    corect: 1,
    explicatie: 'Fals. Între ei sunt circa 130 de ani: Burebista a murit în jurul anului 44 î.Hr., iar Decebal a devenit rege în 87 d.Hr.',
  },
  {
    intrebare: 'În ce ani a avut loc primul război daco-roman?',
    variante: [
      '86–89',
      '101–102',
      '105–106',
      '271–275',
    ],
    corect: 1,
    explicatie: 'Primul război: 101–102. Al doilea: 105–106.',
  },
  {
    intrebare: 'Unde se afla capitala lui Decebal?',
    variante: [
      'Ulpia Traiana Sarmizegetusa',
      'Apulum',
      'Sarmizegetusa Regia',
      'Drobeta',
    ],
    corect: 2,
    explicatie: 'Sarmizegetusa Regia, în Munții Orăștiei. Ulpia Traiana Sarmizegetusa este orașul roman construit după cucerire.',
  },
  {
    intrebare: 'Ce motiv al războiului îl dă chiar istoricul antic Cassius Dio?',
    variante: [
      'Aurul din Munții Apuseni',
      'Banii plătiți anual dacilor și puterea tot mai mare a lui Decebal',
      'O ceartă între Traian și Burebista',
      'Construirea podului de la Drobeta',
    ],
    corect: 1,
    explicatie: 'Dio spune că Traian era nemulțumit de banii plătiți dacilor și de puterea lui Decebal. Rolul aurului este dezbătut.',
  },
  {
    intrebare: 'Ce cerea pacea din 102?',
    variante: [
      'Ca Roma să plătească dacilor',
      'Ca Dacia să devină imediat provincie',
      'Ca dacii să predea armele și meșterii și să-și dărâme cetățile',
      'Ca Decebal să plece la Roma',
    ],
    corect: 2,
    explicatie: 'Decebal rămânea rege, dar preda armele, mașinile de război și meșterii și își dărâma cetățile.',
  },
  {
    intrebare: 'Ce a construit Apolodor din Damasc la Drobeta?',
    variante: [
      'Un pod peste Dunăre',
      'Columna lui Traian',
      'Un sanctuar circular',
      'Monumentul de la Adamclisi',
    ],
    corect: 0,
    explicatie: 'Podul de la Drobeta: 20 de pile de piatră, arce de lemn, circa 1 135 m lungime.',
  },
  {
    intrebare: 'Columna lui Traian este o cronică neutră a războaielor.',
    variante: [
      'Adevărat',
      'Fals',
    ],
    corect: 1,
    explicatie: 'Fals. Columna a fost făcută de învingători ca să-l laude pe Traian. Este propagandă romană.',
  },
  {
    intrebare: 'Romanii au cucerit tot teritoriul locuit de daci.',
    variante: [
      'Adevărat',
      'Fals',
    ],
    corect: 1,
    explicatie: 'Fals. Provincia cuprindea Banatul, Oltenia și Transilvania. Dacii liberi, de exemplu carpii, au rămas în afara ei.',
  },
  {
    intrebare: 'Cine a retras armata și administrația romană din Dacia, pe la 271–275?',
    variante: [
      'Traian',
      'Decebal',
      'Aurelian',
      'Domițian',
    ],
    corect: 2,
    explicatie: 'Împăratul Aurelian. Câți oameni au rămas la nord de Dunăre este încă discutat.',
  },
];

// serverul foloseste acelasi fisier ca sa calculeze scorul
if (typeof module !== 'undefined') {
  module.exports = intrebari;
}
