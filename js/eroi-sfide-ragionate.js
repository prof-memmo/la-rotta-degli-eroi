// La Rotta degli Eroi — Moduli Ragionati 100% Automatici (additivi)
// 1. Domande di situazione nei Quiz  2. Difendi il tuo Eroe (2 passi)
// 3. Filo Rosso & Intruso            4. Versi (bonus significato) & Cloze parole-chiave

window.EROI_SITUAZIONI_QUIZ = [
  {
    area: 'inizio',
    q: "Un gruppo di ragazzi vuole raccontare le origini di un fenomeno naturale senza usare libri di scienze, ma creando una storia sacra e simbolica. Quale forma narrativa dell'antichità sta ricreando?",
    options: [
      "Il Mito, racconto sacro che spiega le origini del mondo e della natura attraverso l'immaginazione",
      "La cronaca giornalistica moderna",
      "Il trattato di geometria",
      "Il regolamento sportivo"
    ],
    a: 0,
    explain: "Nell'antichità il Mito rispondeva alle grandi domande sull'origine del cosmo, delle stagioni e dell'uomo."
  },
  {
    area: 'inizio',
    q: "Perché gli aedi dell'antica Grecia cantavano i poemi epici accompagnandosi con la cetra e usando formule ripetute come gli epiteti?",
    options: [
      "Perché il ritmo e le formule aiutavano la memoria durante la recitazione orale davanti al pubblico",
      "Perché era vietato usare frasi brevi",
      "Perché volevano nascondere la trama agli ascoltatori",
      "Solo per allungare la durata del banchetto"
    ],
    a: 0,
    explain: "L'epica nasce come tradizione orale: esametro, epiteti e patronimici sostenevano la memoria dell'aedo e coinvolgevano chi ascoltava."
  },
  {
    area: 'mitologia',
    q: "Nel mito di Prometeo, il Titano dona il fuoco agli esseri umani pur sapendo di andare incontro a una dura punizione. Quale valore simbolico rappresenta il fuoco?",
    options: [
      "La conoscenza, la tecnica e la capacità umana di costruire civiltà",
      "Il desiderio di distruggere la natura",
      "La ricchezza d'oro custodita nei palazzi",
      "La dimenticanza del passato"
    ],
    a: 0,
    explain: "Il fuoco di Prometeo è il simbolo dell'ingegno, delle arti e del progresso che rende l'uomo autonomo."
  },
  {
    area: 'mitologia',
    q: "Dedalo raccomanda al figlio Icaro di volare a mezza altezza, né troppo vicino al mare né troppo vicino al sole. Quale insegnamento trasmette questo mito?",
    options: [
      "Il valore della misura e dell'equilibrio, evitando sia la paura eccessiva sia la superbia",
      "L'invito a non provare mai a costruire nulla di nuovo",
      "L'idea che il sole non sciolga la cera",
      "La superiorità della fretta sulla prudenza"
    ],
    a: 0,
    explain: "Il mito di Dedalo e Icaro celebra l'ingegno unito alla saggezza del limite ('giusto mezzo')."
  },
  {
    area: 'iliade',
    q: "Prima di tornare sul campo di battaglia, Ettore si toglie l'elmo lucente perché spaventa il figlioletto Astianatte. Che cosa rivela questo gesto del carattere di Ettore?",
    options: [
      "La sua profonda umanità di padre e difensore della famiglia, oltre il ruolo di guerriero",
      "Il desiderio di abbandonare la difesa di Troia",
      "La scarsa cura per la propria armatura",
      "L'intenzione di passare dalla parte degli Achei"
    ],
    a: 0,
    explain: "Nell'Iliade Ettore incarna l'eroe civile che combatte per responsabilità verso la sua città e i suoi affetti."
  },
  {
    area: 'iliade',
    q: "Nel finale dell'Iliade, l'anziano re Priamo si presenta disarmato nella tenda di Achille per chiedere il corpo del figlio Ettore, e i due piangono insieme. Quale grande tema emerge?",
    options: [
      "La compassione e la comune fragilità umana, capaci di superare perfino l'ira e la rivalità",
      "La firma di un trattato commerciale tra Troia e Sparta",
      "Un nuovo duello notturno tra i due eroi",
      "L'indifferenza di Achille verso il dolore degli altri"
    ],
    a: 0,
    explain: "L'incontro tra Priamo e Achille è uno dei vertici umani dell'Iliade: il dolore condiviso restituisce pietà all'eroe."
  },
  {
    area: 'odissea',
    q: "Davanti al ciclope Polifemo, Ulisse non usa la forza bruta ma si presenta come 'Nessuno' e prepara un piano ingegnoso. Quale qualità eroica inaugura l'Odissea?",
    options: [
      "La 'metis': l'intelligenza pratica, l'astuzia e la capacità di adattarsi agli imprevisti",
      "La sola forza fisica superiore a quella dei giganti",
      "La rinuncia al viaggio di ritorno",
      "Il rifiuto di ascoltare i propri compagni"
    ],
    a: 0,
    explain: "Ulisse è l'eroe 'dal multiforme ingegno': la sua vera arma è la mente pronta e curiosa."
  },
  {
    area: 'odissea',
    q: "Nell'episodio delle Sirene, Ulisse si fa legare all'albero maestro e tappa con la cera le orecchie dei compagni. Che cosa dimostra questa scelta?",
    options: [
      "Sa unire la sete di conoscenza alla prudenza e alla responsabilità verso l'equipaggio",
      "Non ha alcun interesse per il canto delle Sirene",
      "Vuole mettere in pericolo i propri marinai",
      "Crede che la nave possa navigare da sola"
    ],
    a: 0,
    explain: "Ulisse desidera conoscere ma conosce anche i propri limiti: protegge i compagni e si affida a una precauzione intelligente."
  },
  {
    area: 'odissea',
    q: "Per anni Penelope tesse la tela di giorno e la disfa di notte pur di prendere tempo con i Proci. Quale tratto la rende una protagonista degna di Ulisse?",
    options: [
      "La pazienza intelligente, la fedeltà e la capacità di resistere con astuzia",
      "La scarsa abilità nei lavori di tessitura",
      "Il desiderio di lasciare Itaca al più presto",
      "La dimenticanza del marito partito per Troia"
    ],
    a: 0,
    explain: "Penelope condivide con Ulisse la stessa intelligenza strategica e la fedeltà agli affetti."
  },
  {
    area: 'eneide',
    q: "Mentre Troia brucia, Enea porta sulle spalle l'anziano padre Anchise, tiene per mano il figlio Ascanio e salva i Penati. Quale valore romano incarna questa immagine?",
    options: [
      "La 'pietas': il rispetto profondo verso la famiglia, le radici, gli dei e il proprio dovere",
      "Il desiderio di partire da solo senza legami",
      "L'astuzia comica tipica delle commedie",
      "La ricerca di tesori materiali"
    ],
    a: 0,
    explain: "Enea mette insieme passato (Anchise), futuro (Ascanio) e missione collettiva: è il modello della pietas virgiliana."
  },
  {
    area: 'eneide',
    q: "Perché Enea decide di lasciare Cartagine e la regina Didone pur provando un sentimento profondo?",
    options: [
      "Perché antepone la responsabilità verso il proprio popolo e la missione affidatagli dal fato ai desideri personali",
      "Perché non sopportava il clima del Mediterraneo",
      "Perché voleva tornare subito a ricostruire Troia",
      "Perché aveva dimenticato il nome della sua flotta"
    ],
    a: 0,
    explain: "Nell'Eneide il sacrificio personale per il bene futuro della comunità è il cuore dell'eroismo di Enea."
  },
  {
    area: 'carolingio',
    q: "A Roncisvalle, l'amico Oliviero invita Orlando a suonare il corno per chiamare i rinforzi, mentre Orlando esita a lungo. Quale contrasto emerge tra i due paladini?",
    options: [
      "La saggezza prudente di Oliviero messa a confronto con l'orgoglio eroico di Orlando",
      "La rivalità per diventare re di Francia",
      "Il rifiuto di Oliviero di restare accanto all'amico",
      "Un malinteso sul funzionamento dell'olifante"
    ],
    a: 0,
    explain: "'Orlando è prode e Oliviero è saggio': la Chanson de Roland unisce valore militare, lealtà e amicizia."
  },
  {
    area: 'bretone',
    q: "Perché alla corte di Re Artù i cavalieri siedono attorno a una Tavola Rotonda anziché a un tavolo rettangolare con un posto d'onore in cima?",
    options: [
      "Per simboleggiare l'uguaglianza, la lealtà reciproca e la dignità condivisa tra tutti i cavalieri",
      "Perché la sala del castello era troppo stretta",
      "Per impedire ai cavalieri di parlare tra loro",
      "Solo per una scelta estetica senza significato"
    ],
    a: 0,
    explain: "La Tavola Rotonda è il simbolo cavalleresco della parità, del rispetto e della fraternità tra i compagni d'impresa."
  },
  {
    area: 'nibelunghi',
    q: "Nel Ciclo dei Nibelunghi, una sola foglia caduta sulla spalla lascia a Sigfrido un unico punto vulnerabile. Che cosa ricorda questo dettaglio simile al tallone di Achille?",
    options: [
      "Che nessun eroe è invincibile: ogni grande forza convive con una fragilità umana",
      "Che le foreste del Nord erano prive di alberi",
      "Che l'armatura non serviva in battaglia",
      "Che Sigfrido non partecipava mai ai viaggi"
    ],
    a: 0,
    explain: "Tanto nell'epica greca quanto in quella germanica, il punto vulnerabile ricorda la condizione umana dell'eroe."
  }
];

window.EROI_DIFENDI_DATA = [
  {
    id: 'ed_1', area: 'odissea', heroName: 'Ulisse',
    tema: "Intelligenza e prontezza davanti agli imprevisti",
    contesto: "L'assemblea degli eroi assegna un premio speciale a chi sa superare le prove più difficili con l'ingegno anziché con la sola forza.",
    passo1: {
      domanda: "Quale tesi difende al meglio Ulisse?",
      opzioni: [
        "Usa creatività, ascolto e strategia per proteggere i compagni e trovare vie d'uscita anche nelle situazioni disperate",
        "Risolve ogni ostacolo affidandosi esclusivamente alla forza fisica",
        "Rinuncia subito al ritorno verso casa appena incontra una tempesta",
        "Evita qualsiasi incontro con popoli e terre sconosciute"
      ],
      a: 0
    },
    passo2: {
      domanda: "Quale episodio dell'Odissea conferma questa difesa?",
      opzioni: [
        "Lo stratagemma del nome 'Nessuno' nella grotta di Polifemo e la cera nelle orecchie contro le Sirene",
        "Il duello sotto le mura di Troia contro Patroclo",
        "La fuga da Troia con il padre Anchise sulle spalle",
        "L'estrazione della spada dalla roccia"
      ],
      a: 0
    },
    sintesi: "Ulisse è l'eroe 'polytropos' (dal multiforme ingegno): la sua forza è l'intelligenza messa al servizio del ritorno."
  },
  {
    id: 'ed_2', area: 'iliade', heroName: 'Ettore',
    tema: "Responsabilità verso la famiglia e la città",
    contesto: "Si premia l'eroe che non cerca solo gloria personale, ma combatte per proteggere chi ama e la propria comunità.",
    passo1: {
      domanda: "Quale tesi difende Ettore?",
      opzioni: [
        "Resta fedele al proprio dovere di difensore di Troia pur mostrando tenerezza, paura umana e amore per moglie e figlio",
        "Abbandona la città per intraprendere un viaggio di piacere",
        "Cerca la guerra per puro desiderio di conquista",
        "Rifiuta qualunque legame affettivo con la propria famiglia"
      ],
      a: 0
    },
    passo2: {
      domanda: "Quale scena celebre dell'Iliade prova questa tesi?",
      opzioni: [
        "L'incontro alle Porte Scee con Andromaca e il piccolo Astianatte, quando si toglie l'elmo per non spaventare il figlio",
        "L'inganno del Cavallo di legno",
        "Il soggiorno sull'isola della maga Circe",
        "Il suono dell'olifante a Roncisvalle"
      ],
      a: 0
    },
    sintesi: "Ettore incarna un eroismo profondamente umano: coraggioso in battaglia, tenero e responsabile negli affetti."
  },
  {
    id: 'ed_3', area: 'eneide', heroName: 'Enea',
    tema: "Rispetto delle radici e sguardo al futuro",
    contesto: "La giuria premia l'eroe capace di custodire la memoria del passato mentre costruisce un futuro nuovo per il proprio popolo.",
    passo1: {
      domanda: "Quale tesi difende Enea?",
      opzioni: [
        "Incarna la 'pietas': si prende cura degli anziani, dei figli e della missione comune anche a costo di grandi sacrifici personali",
        "Pensa soltanto al proprio interesse immediato dimenticando i compagni",
        "Rifiuta di assumersi la guida dei superstiti di Troia",
        "Usa solo l'ironia per evitare le responsabilità"
      ],
      a: 0
    },
    passo2: {
      domanda: "Quale immagine dell'Eneide sostiene questa difesa?",
      opzioni: [
        "La fuga da Troia in fiamme portando il padre Anchise sulle spalle e tenendo per mano il figlio Ascanio",
        "La tela tessuta e disfatta ogni notte a Itaca",
        "La costruzione delle ali di cera nel labirinto",
        "La seduta dei cavalieri alla Tavola Rotonda"
      ],
      a: 0
    },
    sintesi: "Enea unisce memoria, senso del dovere e coraggio paziente nel lungo viaggio verso il Lazio."
  },
  {
    id: 'ed_4', area: 'odissea', heroName: 'Penelope',
    tema: "Costanza, intelligenza e dignità",
    contesto: "Si cerca una figura epica che dimostri che l'eroismo non appartiene solo ai campi di battaglia, ma anche alla resistenza quotidiana.",
    passo1: {
      domanda: "Quale tesi difende Penelope?",
      opzioni: [
        "Con pazienza, ingegno e fermezza difende la propria libertà di scelta e protegge la sua casa per vent'anni",
        "Si arrende subito alle richieste dei Proci",
        "Parte su una nave alla guida di un esercito",
        "Dimentica il legame con Itaca e con la famiglia"
      ],
      a: 0
    },
    passo2: {
      domanda: "Quale stratagemma dell'Odissea conferma questa difesa?",
      opzioni: [
        "L'inganno della tela di Laerte, tessuta di giorno e disfatta di notte, e la prova dell'arco",
        "L'uso del cavallo di legno davanti alle mura di Troia",
        "Il dono del fuoco agli esseri umani",
        "Il giuramento alla Tavola Rotonda"
      ],
      a: 0
    },
    sintesi: "Penelope è protagonista attiva dell'Odissea: la sua intelligenza silenziosa rispecchia quella di Ulisse."
  },
  {
    id: 'ed_5', area: 'mitologia', heroName: 'Prometeo',
    tema: "Coraggio al servizio della conoscenza",
    contesto: "La classe assegna il bonus al personaggio del mito che ha permesso agli esseri umani di crescere e diventare autonomi.",
    passo1: {
      domanda: "Quale tesi sostiene Prometeo?",
      opzioni: [
        "Affronta un sacrificio personale pur di donare agli esseri umani il fuoco, simbolo di ingegno, arti e civiltà",
        "Tiene segrete tutte le scoperte per impedire all'uomo di imparare",
        "Agisce solo per ottenere il trono dell'Olimpo",
        "Distrugge gli strumenti creati dagli artigiani"
      ],
      a: 0
    },
    passo2: {
      domanda: "Quale episodio mitologico conferma questa difesa?",
      opzioni: [
        "Il dono del fuoco rubato agli dei per riscaldare e istruire gli uomini",
        "La sfida di canto delle Sirene",
        "Il duello tra Achille ed Ettore",
        "La ricerca del Santo Graal"
      ],
      a: 0
    },
    sintesi: "Prometeo rimane nei secoli il simbolo dell'intelligenza solidale e della fiducia nelle capacità umane."
  },
  {
    id: 'ed_6', area: 'bretone', heroName: 'Re Artù',
    tema: "Guida leale e valore dell'uguaglianza",
    contesto: "Il premio va al sovrano leggendario che ha promosso rispetto reciproco e spirito di squadra tra i propri compagni.",
    passo1: {
      domanda: "Quale tesi difende Re Artù?",
      opzioni: [
        "Promuove un ideale di cavalleria fondato su lealtà, giustizia e pari dignità tra tutti i membri della sua corte",
        "Impone decisioni solitarie senza mai ascoltare i cavalieri",
        "Sceglie i suoi compagni solo in base alla ricchezza",
        "Vieta ogni missione di aiuto verso i più deboli"
      ],
      a: 0
    },
    passo2: {
      domanda: "Quale simbolo del Ciclo Bretone prova questa difesa?",
      opzioni: [
        "La Tavola Rotonda di Camelot, dove nessun cavaliere occupa un posto superiore agli altri",
        "Il Cavallo di Troia",
        "La grotta del ciclope Polifemo",
        "Il labirinto di Creta"
      ],
      a: 0
    },
    sintesi: "Con Camelot e la Tavola Rotonda, Re Artù diventa il modello epico della leadership giusta e condivisa."
  },
  {
    id: 'ed_7', area: 'carolingio', heroName: 'Orlando e Oliviero',
    tema: "Amicizia fedele e coraggio condiviso",
    contesto: "La giuria premia la coppia di eroi che sa restare unita fino all'ultimo istante pur avendo caratteri diversi.",
    passo1: {
      domanda: "Quale tesi difende Orlando e Oliviero?",
      opzioni: [
        "Mostrano come coraggio impetuoso e saggezza prudente possano unirsi nella fedeltà incrollabile dell'amicizia",
        "Abbandonano la retroguardia appena vedono arrivare il nemico",
        "Evitano di collaborare per tutto il poema",
        "Preferiscono i tornei di corte al dovere verso Carlo Magno"
      ],
      a: 0
    },
    passo2: {
      domanda: "Quale episodio della Chanson de Roland conferma questa difesa?",
      opzioni: [
        "La difesa eroica al passo di Roncisvalle e il suono finale dell'olifante",
        "Il viaggio di Ulisse nell'Ade",
        "La fuga di Dedalo da Creta",
        "L'incontro tra Priamo e Achille"
      ],
      a: 0
    },
    sintesi: "A Roncisvalle l'amicizia e la fedeltà agli ideali cavallereschi diventano il cuore della Chanson de Roland."
  },
  {
    id: 'ed_8', area: 'iliade', heroName: 'Achille',
    tema: "Superare l'ira per riscoprire la pietà",
    contesto: "Si premia l'eroe capace di compiere un vero cambiamento interiore, passando dalla rabbia all'empatia.",
    passo1: {
      domanda: "Quale tesi difende Achille nel finale dell'Iliade?",
      opzioni: [
        "Pur essendo il guerriero più forte e segnato dall'ira, sa commuoversi davanti al dolore di un padre anziano e compiere un gesto di pietà",
        "Resta chiuso nel rancore fino all'ultima riga del poema",
        "Non prova alcun legame di amicizia durante la guerra",
        "Rifiuta di restituire il corpo di Ettore anche dopo l'incontro con Priamo"
      ],
      a: 0
    },
    passo2: {
      domanda: "Quale episodio dell'Iliade conferma questa trasformazione?",
      opzioni: [
        "L'accoglienza riservata al re Priamo nella sua tenda e la restituzione onorevole del corpo di Ettore",
        "L'astuzia usata contro il ciclope Polifemo",
        "La costruzione delle mura di Roma",
        "La ricerca della spada Excalibur"
      ],
      a: 0
    },
    sintesi: "Il pianto condiviso con Priamo mostra la grandezza umana di Achille ben oltre la sola forza delle armi."
  }
];

window.EROI_CONNESSIONI_DATA = [
  {
    id: 'ec_1', tipo: 'filo',
    autori: ['Achille', 'Sigfrido'],
    domanda: "Quale filo rosso simbolico lega Achille (Iliade) e Sigfrido (Nibelunghi)?",
    opzioni: [
      "Entrambi sono eroi quasi invincibili ma segnati da un unico punto vulnerabile che ricorda la fragilità umana",
      "Entrambi sono i fondatori della città di Roma",
      "Entrambi navigano per dieci anni nel Mediterraneo",
      "Entrambi siedono alla Tavola Rotonda di Camelot"
    ],
    a: 0,
    spiegazione: "Il tallone di Achille e la spalla di Sigfrido mostrano che anche gli eroi più potenti restano umani."
  },
  {
    id: 'ec_2', tipo: 'filo',
    autori: ['Ulisse', 'Enea'],
    domanda: "Che cosa accomuna i grandi viaggi di Ulisse (Odissea) ed Enea (Eneide)?",
    opzioni: [
      "Entrambi attraversano il Mediterraneo dopo la guerra di Troia affrontando prove che mettono alla prova carattere e fedeltà alla meta",
      "Entrambi vogliono tornare sull'isola di Itaca",
      "Entrambi sono paladini di Carlo Magno",
      "Entrambi non incontrano mai tempeste né ostacoli"
    ],
    a: 0,
    spiegazione: "Ulisse viaggia per ritrovare casa (nostos), Enea per fondare una nuova patria: per entrambi il viaggio è una prova di crescita."
  },
  {
    id: 'ec_3', tipo: 'filo',
    autori: ['Dedalo', 'Ulisse'],
    domanda: "Quale qualità fondamentale accomuna Dedalo e Ulisse?",
    opzioni: [
      "L'ingegno creativo e la capacità di usare la mente per superare ostacoli apparentemente insormontabili",
      "L'uso esclusivo della forza fisica in battaglia",
      "L'appartenenza al Ciclo Carolingio",
      "Il rifiuto di progettare soluzioni nuove"
    ],
    a: 0,
    spiegazione: "Sia Dedalo (architetto del labirinto e delle ali) sia Ulisse celebrano l'intelligenza pratica dell'uomo."
  },
  {
    id: 'ec_4', tipo: 'filo',
    autori: ['Ettore', 'Enea'],
    domanda: "Quale valore profondo avvicina Ettore (Iliade) ed Enea (Eneide)?",
    opzioni: [
      "Il forte senso di responsabilità verso la famiglia, gli anziani e la comunità di Troia",
      "Il gusto per gli scherzi comici",
      "L'appartenenza alla corte di Re Artù",
      "Il desiderio di lasciare i propri cari per cercare avventure solitarie"
    ],
    a: 0,
    spiegazione: "Entrambi gli eroi troiani mettono la cura della famiglia e della patria al centro delle proprie scelte."
  },
  {
    id: 'ec_5', tipo: 'intruso',
    autori: ['Achille', 'Ettore', 'Patroclo', 'Re Artù'],
    domanda: "Tre di questi eroi sono protagonisti dell'Iliade. Chi è l'intruso medievale?",
    opzioni: ['Re Artù', 'Achille', 'Ettore', 'Patroclo'],
    a: 0,
    spiegazione: "Re Artù è il sovrano leggendario del Ciclo Bretone medievale, mentre gli altri tre appartengono all'Iliade."
  },
  {
    id: 'ec_6', tipo: 'intruso',
    autori: ['Ulisse', 'Penelope', 'Telemaco', 'Orlando'],
    domanda: "Tre di questi personaggi appartengono alla famiglia di Itaca nell'Odissea. Chi è l'intruso?",
    opzioni: ['Orlando', 'Ulisse', 'Penelope', 'Telemaco'],
    a: 0,
    spiegazione: "Orlando è il celebre paladino del Ciclo Carolingio (Chanson de Roland)."
  },
  {
    id: 'ec_7', tipo: 'intruso',
    autori: ['Enea', 'Anchise', 'Didone', 'Polifemo'],
    domanda: "Tre di questi personaggi sono centrali nell'Eneide di Virgilio. Chi è l'intruso celebre soprattutto nell'Odissea?",
    opzioni: ['Polifemo', 'Enea', 'Anchise', 'Didone'],
    a: 0,
    spiegazione: "Polifemo è il ciclope affrontato con astuzia da Ulisse nell'Odissea."
  },
  {
    id: 'ec_8', tipo: 'intruso',
    autori: ['Iliade', 'Odissea', 'Eneide', 'Chanson de Roland'],
    domanda: "Tre di questi sono i grandi poemi dell'epica classica greco-latina. Chi è l'intruso dell'epica medievale?",
    opzioni: ['Chanson de Roland', 'Iliade', 'Odissea', 'Eneide'],
    a: 0,
    spiegazione: "La Chanson de Roland appartiene all'epica medievale in lingua d'oïl (Ciclo Carolingio)."
  }
];

window.EROI_VERSI_BONUS = {
  'ili': {
    domanda: "Quale tema dominante emerge nei versi dell'Iliade che hai appena ricomposto?",
    opzioni: [
      "L'intensità delle passioni eroiche, tra ira, onore, dolore e responsabilità verso i compagni",
      "Un viaggio di esplorazione commerciale nel Nord Europa",
      "Una commedia leggera ambientata in città",
      "Un trattato sulle leggi della Repubblica"
    ],
    a: 0,
    explain: "L'Iliade esplora tanto il valore in battaglia quanto il prezzo umano della guerra e della compassione."
  },
  'od': {
    domanda: "Quale valore centrale illumina i versi dell'Odissea appena ordinati?",
    opzioni: [
      "La sete di conoscenza unita alla nostalgia di casa e all'ingegno capace di superare ogni prova",
      "L'esaltazione della guerra senza fine",
      "Il rifiuto di ogni curiosità verso il mondo",
      "La vita immobile dentro una fortezza"
    ],
    a: 0,
    explain: "L'Odissea celebra la mente pronta di Ulisse e il desiderio profondo di tornare ai propri affetti."
  },
  'en': {
    domanda: "Quale ideale guida i versi dell'Eneide che hai appena ricomposto?",
    opzioni: [
      "La 'pietas': il dovere verso la famiglia, le radici e la missione di fondare una nuova patria",
      "La ricerca di divertimento spensierato",
      "L'abbandono dei compagni di viaggio",
      "La satira comica dei cavalieri"
    ],
    a: 0,
    explain: "Virgilio unisce malinconia per la patria perduta e coraggio nel costruire il futuro."
  },
  '_default': {
    domanda: "Quale funzione aveva la parola poetica nell'epica e nel mito che hai appena ricomposto?",
    opzioni: [
      "Custodire la memoria collettiva, trasmettere valori e dare voce alle grandi domande dell'umanità",
      "Servire solo come elenco di date senza significato",
      "Impedire al pubblico di ricordare le storie",
      "Sostituire il dialogo tra le persone"
    ],
    a: 0,
    explain: "Attraverso ritmo e immagini, mito ed epica tramandano valori, scelte umane e memoria condivisa."
  }
};

window.EROI_CLOZE_SIGNIFICATO = {
  'quiz_inizio': [
    {
      text: "L'epica antica si tramandava a voce grazie agli ___ , custodendo la ___ e i valori della comunità.",
      blanks: ["aedi", "memoria"],
      source: "Funzione dell'Epica (Parole-chiave)"
    }
  ],
  'ili_achille': [
    {
      text: "Nell'Iliade Ettore combatte per senso di ___ verso la sua città, mentre Achille riscopre la ___ incontrando Priamo.",
      blanks: ["responsabilità", "pietà"],
      source: "Valori dell'Iliade (Parole-chiave)"
    }
  ],
  'od_viaggio': [
    {
      text: "Nell'Odissea Ulisse supera le prove grazie all'___ e resta sempre guidato dal desiderio di ___ a Itaca.",
      blanks: ["ingegno", "tornare"],
      source: "Valori dell'Odissea (Parole-chiave)"
    }
  ],
  'en_enea': [
    {
      text: "Enea incarna la ___ : protegge il padre e il figlio per costruire una nuova ___ per il suo popolo.",
      blanks: ["pietas", "patria"],
      source: "Valori dell'Eneide (Parole-chiave)"
    }
  ]
};
