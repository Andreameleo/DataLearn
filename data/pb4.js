/* DataLeveling · Regno d'Oro (Power BI) · Isola IV · Il Modello (piani 16-20) */
const ORONTE={name:"Maestro Oronte",img:"gmaestro4"};

/* ---------- Piano 16 · Stella · lo schema a stella ---------- */
const B16=mkFloor(16,"Stella","Lo schema a stella",ORONTE,
"Un osservatorio sotto un cielo limpidissimo, dove una stella centrale è circondata da costellazioni. Qui si impara la forma giusta di un modello.",
mkBoss("L'Astro Centrale","gboss16","«Tutto ruota intorno a me, e ogni costellazione mi illumina. Sai riconoscere chi è il centro e chi il contorno?»","«Ora mescolo le costellazioni! Chi è fatto e chi è dimensione?»","«Il tuo cielo è in ordine. Passa.»","«Le tue stelle sono cadute. Torna.»","Frammento di Stella"),
[
{h:"Fatti e dimensioni",say:"Sono Oronte. Alla Stella ogni tabella ha il suo ruolo.",p:["In un modello ci sono due tipi di tabelle. Le <b>tabelle dei fatti</b> registrano eventi da misurare: vendite, ordini, movimenti. Hanno molte righe, numeri (Qty, Amount) e chiavi verso le altre tabelle.","Le <b>tabelle delle dimensioni</b> descrivono il contesto: prodotti, clienti, negozi, date. Hanno meno righe, una per elemento, e testi con cui filtrare e raggruppare (Category, City)."]},
{h:"Lo schema a stella",say:"Una stella al centro, le punte intorno.",p:["Nello <b>schema a stella</b> la tabella dei fatti sta al centro e ogni dimensione è collegata direttamente a lei, con una chiave: Vendite al centro, Prodotti, Clienti, Date intorno.","È la forma consigliata per Power BI: semplice da capire, veloce da calcolare, con i filtri che scorrono in modo prevedibile dalle dimensioni ai fatti."]},
{h:"Un esempio",say:"La nostra costellazione.",p:["Vendite (fatti) con ProductKey e Date; Prodotti (dimensione) con ProductKey, Product, Category, Price; una dimensione Date con Date, Anno, Mese (il calendario, che costruirai al piano dello Gnomone).","Nei visual si usano le colonne delle dimensioni per raggruppare (Category) e i numeri dei fatti per calcolare (Amount)."],tbl:G_PROD},
{h:"Tabella unica o fiocco di neve",say:"Le forme da evitare.",p:["Una <b>tabella unica</b> con tutto dentro (vendite, nome prodotto, categoria, città) ripete le descrizioni su ogni riga ed è scomoda quando arrivano nuove fonti.","Il <b>fiocco di neve</b> spezza le dimensioni in catene (Prodotti → Sottocategorie → Categorie): più tabelle, più collegamenti, filtri più lenti. In Power BI di solito si appiattiscono queste catene in una sola dimensione, con un merge in Power Query."]},
{h:"Le chiavi",say:"I raggi che uniscono le stelle.",p:["Ogni dimensione ha una <b>chiave</b> univoca (ProductKey): una riga per valore. La tabella dei fatti contiene la stessa chiave, ripetuta tante volte quante sono le vendite di quel prodotto.","Meglio chiavi numeriche e stabili che testi: occupano meno spazio e non cambiano se cambia un nome."]},
{h:"Errori tipici",say:"L'Astro Centrale acceca chi sbaglia forma.",p:["<b>Una tabella sola</b> per tutto.","<b>Dimensioni con chiavi duplicate</b>: due righe per lo stesso prodotto.","<b>Numeri da sommare nelle dimensioni</b> invece che nei fatti.","<b>Collegare tra loro due tabelle dei fatti</b> direttamente: si collegano tramite le dimensioni comuni."]}
],[
{z:1,t:"mc",q:"Che cosa contiene una tabella dei fatti?",o:["Eventi da misurare, con numeri e chiavi","Solo descrizioni","Solo date","I grafici"],a:0,x:"Vendite, ordini, movimenti."},
{z:1,t:"mc",q:"Che cosa contiene una tabella delle dimensioni?",o:["Descrizioni del contesto, una riga per elemento","Milioni di eventi","Solo numeri","Formule"],a:0,x:"Prodotti, clienti, date."},
{z:1,t:"mc",q:"Che cosa c'è al centro di uno schema a stella?",m:1,o:["La tabella dei fatti","La dimensione Date","La tabella dei prodotti","Il report"],a:0,x:"I fatti al centro."},
{z:1,t:"mc",q:"Perché lo schema a stella è consigliato?",o:["È semplice, veloce e con filtri prevedibili","È obbligatorio","Ha meno tabelle di tutti","Per i colori"],a:0,x:"Forma ideale per Power BI."},
{z:1,t:"mc",q:"Che cosa deve avere una dimensione?",o:["Una chiave univoca, una riga per valore","Più righe per elemento","Nessuna chiave","Solo numeri"],a:0,x:"ProductKey unico."},
{z:2,t:"fl",q:"La tabella Prodotti è una tabella delle…",c:'tabella delle ___',o:["dimensioni","dei fatti","date","colonne"],a:0,x:"Dimensioni."},
{z:2,t:"fl",q:"La tabella Vendite è una tabella…",c:'tabella ___ fatti',o:["dei","delle","di","con i"],a:0,x:"Dei fatti."},
{z:2,t:"bk",q:"Componi lo schema",w:["Vendite al centro,","Prodotti, Clienti e Date","intorno"],z2:["Prodotti al centro,","una tabella sola"],x:"Schema a stella."},
{z:2,t:"fl",q:"La forma con dimensioni spezzate in catene",c:'Fiocco di ___',o:["neve","stella","sabbia","ghiaccio"],a:0,x:"Snowflake."},
{z:2,t:"or",q:"Metti in ordine: dal file unico a una stella",w:["Separare le colonne dei prodotti in una query Prodotti","Togliere i duplicati di ProductKey","Lasciare in Vendite solo chiavi e numeri","Collegare Prodotti a Vendite nel modello"],x:"Dimensione, poi fatti, poi collegamento."},
{z:3,t:"mc",q:"Price sta nella tabella Prodotti, Qty in Vendite. Dove sta Amount, l'importo di ogni vendita?",tbl:G_VEND,tbl2:G_PROD,o:["In Vendite: è un numero dell'evento","In Prodotti","In una tabella a parte","Nel report"],a:0,x:"I numeri da sommare stanno nei fatti."},
{z:3,t:"mc",q:"La tabella Prodotti ha due righe con ProductKey 2 (Zaino e Zaino blu). Problema?",o:["La chiave non è più univoca: il collegamento con Vendite è ambiguo","Nessuno","Più prodotti, più vendite","Il report è più bello"],a:0,x:"Una riga per chiave."},
{z:3,t:"mc",q:"Hai Vendite e Resi, due tabelle dei fatti. Come si collegano?",o:["Ognuna alle dimensioni comuni (Prodotti, Date), non tra loro","Direttamente tra loro","Con un merge in una sola tabella","Non si collegano"],a:0,x:"Le dimensioni fanno da ponte."},
{z:3,t:"mc",q:"Il modello ha Prodotti → Sottocategorie → Categorie. Che cosa proponi?",o:["Appiattire in una sola dimensione Prodotti con sottocategoria e categoria","Aggiungere altre catene","Unire tutto a Vendite","Niente"],a:0,x:"Da fiocco di neve a stella."},
{z:3,t:"mc",q:"Perché la chiave numerica ProductKey è meglio del nome del prodotto come chiave?",o:["Occupa meno spazio e non cambia se cambia il nome","È più bella","Si somma","Non è meglio"],a:0,x:"Stabile e leggera."}
],[
{t:"fl",q:"Completa",c:'Schema a ___',o:["stella","fiocco","tabella","rete"],a:0,x:"Stella."},
{t:"mc",q:"Quale tabella ha di solito più righe?",o:["Quella dei fatti","Quella dei prodotti","Quella delle categorie","Sono uguali"],a:0,x:"Un evento per riga."},
{t:"mc",q:"Con quali colonne si raggruppa nei visual?",o:["Con le colonne testuali delle dimensioni","Con le chiavi","Con gli importi","Con niente"],a:0,x:"Category, City…"},
{t:"bk",q:"Componi: una dimensione ha",w:["una chiave univoca","e","descrizioni"],z2:["molti importi","e nessuna chiave"],x:"Prodotti."},
{t:"mc",q:"Quante righe ha la tabella Prodotti per ogni prodotto?",tbl:G_PROD,o:["Una","Una per vendita","Due","Dipende"],a:0,x:"Una per chiave."},
{t:"mc",q:"Che cosa ripete una tabella unica con tutto dentro?",o:["Le descrizioni su ogni riga","Niente","Solo le date","Solo le chiavi"],a:0,x:"Spreco e confusione."},
{t:"mc",q:"Una tabella dei clienti è…",o:["Una dimensione","Una tabella dei fatti","Un grafico","Un filtro del report"],a:0,x:"Descrive il contesto."}
],[
{t:"mc",q:"Quante volte compare ProductKey 2 nella tabella Vendite?",tbl:G_VEND,o:["3","1","2","4"],a:0,py:GPYD+"print(sum(1 for r in V if r[2]==2))",x:"102, 105, 108: la chiave si ripete nei fatti."},
{t:"mc",q:"Trova l'errore: la tabella Prodotti contiene anche la colonna Qty venduta del mese.",o:["I numeri degli eventi stanno nei fatti, non nelle dimensioni","Qty va in Date","Manca la chiave","Non ci sono errori"],a:0,x:"La dimensione descrive, i fatti misurano."},
{t:"or",q:"Metti in ordine: progettare il modello delle vendite",w:["Individuare l'evento da misurare: la vendita","Individuare il contesto: prodotto, cliente, data, negozio","Creare una dimensione per ogni contesto con chiave univoca","Lasciare nei fatti chiavi e numeri","Collegare ogni dimensione ai fatti"],x:"Dalle domande alla stella."},
{t:"mc",q:"Il manager chiede vendite per categoria. Da quale tabella prendi Category e da quale Amount?",m:1,o:["Category da Prodotti, Amount da Vendite","Entrambi da Vendite","Entrambi da Prodotti","Da Date"],a:0,x:"Il collegamento fa il resto."},
{t:"mc",q:"Una dimensione Negozi ha la colonna Città. Un'altra dimensione Clienti ha anch'essa Città. Problema?",o:["No: ogni dimensione descrive il suo contesto (città del negozio e del cliente)","Sì, vanno unite","Sì, è un fiocco di neve","Errore"],a:0,x:"Contesti diversi."},
{t:"mc",q:"Perché i filtri scorrono in modo prevedibile in una stella?",o:["Ogni dimensione filtra direttamente i fatti","Perché ci sono pochi grafici","Per il tema","Non scorrono"],a:0,x:"Un solo passo."},
{t:"mc",q:"Ultima domanda della Stella: in quale vista di Desktop vedi la stella?",o:["Vista Modello","Vista Report","Power Query","Service"],a:0,x:"Le tabelle e i collegamenti."}
]);

/* ---------- Piano 17 · Nodo · relazioni e cardinalità ---------- */
const B17=mkFloor(17,"Nodo","Relazioni e cardinalità",ORONTE,
"Un mercato di corde e nodi, dove i mercanti legano le merci con nodi che non si sciolgono mai. Qui si impara a collegare le tabelle.",
mkBoss("Il Mercante dei Nodi","gboss17","«Ogni nodo lega due cose: una sola da un lato, molte dall'altro. Sai fare il nodo giusto?»","«Ora annodo tutto con tutto! Uno, molti, molti!»","«I tuoi nodi reggono. Passa.»","«Il tuo nodo si è sciolto. Torna.»","Corda Dorata"),
[
{h:"Creare una relazione",say:"Al Nodo le tabelle si legano.",p:["Nella vista <b>Modello</b> si trascina la colonna chiave di una tabella sulla colonna corrispondente dell'altra (ProductKey su ProductKey). Compare una linea: la <b>relazione</b>.","Power BI spesso le rileva da solo al caricamento, ma vanno sempre controllate."]},
{h:"La cardinalità",say:"Uno da un lato, molti dall'altro.",p:["La <b>cardinalità</b> dice quante righe corrispondono da ogni lato. La più comune è <b>uno-a-molti</b> (1:*): una riga in Prodotti, molte righe in Vendite. Sulla linea vedi 1 dal lato della dimensione e * dal lato dei fatti.","Visto dall'altra parte è <b>molti-a-uno</b> (*:1): è la stessa relazione."]},
{h:"Altre cardinalità",say:"I nodi rari.",p:["<b>Uno-a-uno</b> (1:1): una riga per lato. Spesso significa che le due tabelle potrebbero essere una sola.","<b>Molti-a-molti</b> (*:*): chiavi ripetute da entrambi i lati. Esiste ma va usata con cautela: i risultati sono meno intuitivi. Spesso indica che manca una dimensione in mezzo."]},
{h:"Chiavi mancanti",say:"Il nodo che non trova la corda.",p:["Se una vendita ha un ProductKey che non esiste in Prodotti, la relazione non si rompe: nei visual quella vendita compare sotto una voce <b>(Vuoto)</b>.","Il totale resta giusto, ma una riga «(Vuoto)» in un grafico è il segnale che le chiavi vanno controllate (con un Anti sinistro in Power Query, per esempio)."]},
{h:"Relazioni attive e inattive",say:"Il nodo di riserva.",p:["Tra due tabelle può esserci <b>una sola relazione attiva</b> alla volta (linea continua). Se Vendite ha due date (ordine e spedizione) collegate alla stessa dimensione Date, una delle due relazioni è <b>inattiva</b> (linea tratteggiata).","Quella inattiva si usa solo quando un calcolo la richiama esplicitamente, come vedrai con DAX."]},
{h:"Errori tipici",say:"Il Mercante scioglie i nodi fatti male.",p:["<b>Molti-a-molti</b> creato perché la dimensione aveva duplicati: correggi la dimensione.","<b>Relazioni rilevate in automatico</b> e mai controllate.","<b>Chiavi di tipo diverso</b>: la relazione non si crea.","<b>Ignorare la voce (Vuoto)</b> nei grafici."]}
],[
{z:1,t:"mc",q:"Dove si creano le relazioni?",o:["Nella vista Modello","Nella vista Report","Nel Service","In Excel"],a:0,x:"Trascinando le chiavi."},
{z:1,t:"mc",q:"Qual è la cardinalità più comune tra Prodotti e Vendite?",m:1,o:["Uno-a-molti","Uno-a-uno","Molti-a-molti","Nessuna"],a:0,x:"1 prodotto, * vendite."},
{z:1,t:"mc",q:"Da quale lato della relazione c'è l'1?",o:["Dal lato della dimensione","Dal lato dei fatti","Da entrambi","Da nessuno"],a:0,x:"Prodotti ha una riga per chiave."},
{z:1,t:"mc",q:"Che cosa indica una linea tratteggiata tra due tabelle?",o:["Una relazione inattiva","Una relazione rotta","Un filtro","Un errore"],a:0,x:"Di riserva."},
{z:1,t:"mc",q:"Che cosa compare nei visual per le vendite con una chiave senza corrispondenza?",o:["(Vuoto)","Errore","Niente: spariscono","Zero"],a:0,x:"Un segnale da controllare."},
{z:2,t:"fl",q:"Il simbolo dal lato dei fatti",c:'1 dal lato di Prodotti, ___ dal lato di Vendite',o:["*","1","0","∞∞"],a:0,x:"Molti."},
{z:2,t:"fl",q:"Tra due tabelle può esserci una sola relazione…",c:'una sola relazione ___',o:["attiva","inattiva","nascosta","doppia"],a:0,x:"Attiva."},
{z:2,t:"bk",q:"Componi: creare la relazione",w:["trascina ProductKey di Prodotti","su","ProductKey di Vendite"],z2:["su Amount di Vendite","su City di Vendite"],x:"Chiave su chiave."},
{z:2,t:"fl",q:"Una riga per lato",c:'Cardinalità uno-a-___',o:["uno","molti","zero","tutti"],a:0,x:"1:1."},
{z:2,t:"or",q:"Metti in ordine: controllare le relazioni dopo il caricamento",w:["Aprire la vista Modello","Controllare che ogni linea colleghi le chiavi giuste","Controllare cardinalità uno-a-molti","Controllare che non compaia (Vuoto) nei visual"],x:"Mai fidarsi del rilevamento automatico."},
{z:3,t:"mc",q:"Nel modello d'esempio dell'isola Power Query II, Vendite ha un ordine con ProductKey 5 che non esiste in Prodotti. In un grafico delle vendite per prodotto, sotto quale voce compare?",o:["(Vuoto)","Borraccia","Non compare","Errore"],a:0,x:"La chiave non trova il prodotto."},
{z:3,t:"mc",q:"Power BI propone una relazione molti-a-molti tra Prodotti e Vendite. Causa probabile?",o:["Prodotti ha ProductKey duplicati","Vendite ha troppe righe","È normale","Manca un grafico"],a:0,x:"Correggi i duplicati della dimensione."},
{z:3,t:"mc",q:"Vendite ha OrderDate e ShipDate, entrambe collegate alla tabella Date. Quante relazioni attive?",o:["Una","Due","Nessuna","Tre"],a:0,x:"L'altra è inattiva."},
{z:3,t:"mc",q:"Non riesci a creare la relazione tra ProductKey (testo) in Vendite e ProductKey (numero) in Prodotti. Che cosa fai?",o:["Allinei i tipi in Power Query","Usi molti-a-molti","Cambi grafico","Niente"],a:0,x:"Stesso tipo."},
{z:3,t:"mc",q:"Due tabelle in relazione uno-a-uno, con le stesse righe. Che cosa ti suggerisce?",o:["Probabilmente possono diventare una sola tabella","Va bene così sempre","Serve un molti-a-molti","Errore"],a:0,x:"Raramente serve 1:1."}
],[
{t:"fl",q:"Completa",c:'Cardinalità ___-a-molti',o:["uno","molti","zero","due"],a:0,x:"Uno-a-molti."},
{t:"mc",q:"Che cosa dice la cardinalità?",o:["Quante righe corrispondono da ogni lato","Il tipo di grafico","Il colore","Il numero di tabelle"],a:0,x:"1 o *."},
{t:"mc",q:"Molti-a-uno è…",o:["La stessa relazione vista dall'altra parte","Un'altra cosa","Un errore","Un tipo di grafico"],a:0,x:"*:1 = 1:* rovesciata."},
{t:"bk",q:"Componi: la voce (Vuoto) indica",w:["chiavi nei fatti","senza corrispondenza","nella dimensione"],z2:["un grafico sbagliato","troppi colori"],x:"Da controllare."},
{t:"mc",q:"Quando serve davvero una relazione molti-a-molti?",o:["Raramente, e con cautela","Sempre","Mai, è vietata","Per le date"],a:0,x:"Spesso manca una dimensione in mezzo."},
{t:"mc",q:"Le relazioni rilevate in automatico vanno…",o:["Controllate","Ignorate","Cancellate sempre","Pubblicate"],a:0,x:"Non sempre giuste."},
{t:"mc",q:"Con la voce (Vuoto) nel grafico, il totale generale è…",o:["Giusto, ma una parte non è attribuita a un prodotto","Sbagliato","Zero","Doppio"],a:0,x:"Le vendite ci sono, il prodotto no."}
],[
{t:"mc",q:"Con le tabelle Vendite e Prodotti, quanto vale la barra «Viaggio» in un grafico delle vendite per Category?",tbl:G_VEND,tbl2:G_PROD,o:["240","154","394","180"],a:0,py:GPYD+"print(sum(r[5] for r in V if P[r[2]][1]=='Viaggio'))",x:"Zaino (45+90+45) e Borraccia (60)."},
{t:"mc",q:"E la barra «Casa»?",tbl:G_VEND,tbl2:G_PROD,o:["154","240","84","60"],a:0,py:GPYD+"print(sum(r[5] for r in V if P[r[2]][1]=='Casa'))",x:"Tazza (24+40) e Lampada (60+30)."},
{t:"or",q:"Metti in ordine: risolvere un molti-a-molti indesiderato",w:["Accorgersi della relazione *:*","Controllare i duplicati della chiave nella dimensione","Togliere i duplicati in Power Query","Ricreare la relazione come uno-a-molti"],x:"La causa sta nella dimensione."},
{t:"mc",q:"Hai una tabella Budget per Category e mese, e Prodotti ha molte righe per Category. Che relazione c'è tra Budget e Prodotti su Category?",m:1,o:["Molti-a-molti: Category si ripete in entrambe; meglio una dimensione Categorie","Uno-a-molti","Uno-a-uno","Nessuna possibile"],a:0,x:"Una dimensione in mezzo risolve."},
{t:"mc",q:"Vuoi analizzare le vendite per data di spedizione, ma la relazione con ShipDate è inattiva. Che cosa servirà?",o:["Un calcolo che attivi quella relazione (lo vedrai con DAX)","Cancellare la tabella Date","Un merge","Niente: non si può"],a:0,x:"USERELATIONSHIP, più avanti."},
{t:"mc",q:"Trova l'errore: la relazione è stata creata da Vendite.OrderID a Prodotti.ProductKey.",o:["Colonne sbagliate: la chiave è ProductKey in entrambe","La cardinalità","Il colore","Non ci sono errori"],a:0,x:"Power BI a volte indovina male."},
{t:"mc",q:"Ultima domanda del Nodo: che cosa permette una relazione?",o:["Usare colonne di una tabella per filtrare e raggruppare i numeri di un'altra","Copiare le colonne","Unire i file","Creare grafici"],a:0,x:"Il cuore del modello."}
]);

/* ---------- Piano 18 · Canale · la direzione del filtro ---------- */
const B18=mkFloor(18,"Canale","La direzione del filtro",ORONTE,
"Una rete di canali d'irrigazione dove l'acqua scorre in un solo verso, dai bacini ai campi. Qui si impara in che direzione viaggiano i filtri.",
mkBoss("Il Signore delle Chiuse","gboss18","«L'acqua scorre dove voglio io. Sai dire dove arriverà il tuo filtro?»","«Apro tutte le chiuse! L'acqua va in ogni direzione!»","«Hai guidato l'acqua nei campi giusti. Passa.»","«Hai allagato il regno. Torna.»","Chiusa d'Oro"),
[
{h:"I filtri viaggiano",say:"Al Canale l'acqua ha un verso.",p:["Quando scegli «Casa» in uno slicer di Category, il filtro parte da Prodotti, attraversa la relazione e arriva a Vendite: i grafici mostrano solo le vendite dei prodotti Casa.","Il verso in cui un filtro può attraversare una relazione si chiama <b>direzione del filtro incrociato</b>, e si vede come una freccia sulla linea."]},
{h:"Direzione singola",say:"Dai bacini ai campi.",p:["Per impostazione, in una relazione uno-a-molti la direzione è <b>singola</b>: dal lato 1 (dimensione) al lato * (fatti). Prodotti filtra Vendite, non il contrario.","È il comportamento giusto quasi sempre: le dimensioni filtrano, i fatti vengono filtrati."]},
{h:"Che cosa non succede",say:"L'acqua non risale.",p:["Con la direzione singola, un filtro su una colonna di Vendite (City = Napoli) non riduce l'elenco dei prodotti in uno slicer di Prodotti: lo slicer mostra ancora tutti i prodotti, anche quelli mai venduti a Napoli.","Per lo stesso motivo, due dimensioni non si filtrano tra loro direttamente: il filtro di Prodotti arriva a Vendite, ma da Vendite non risale a Clienti."]},
{h:"Direzione bidirezionale",say:"Aprire tutte le chiuse.",p:["Impostando la direzione <b>Entrambe</b> (bidirezionale), il filtro attraversa la relazione nei due versi. Lo slicer dei prodotti mostrerebbe solo quelli venduti a Napoli.","Ha un costo: modelli più lenti e, con più relazioni bidirezionali, <b>percorsi ambigui</b> che Power BI non accetta o che danno risultati sorprendenti. Si usa solo quando serve davvero, e in modo mirato."]},
{h:"L'alternativa per gli slicer",say:"Un canale stretto invece di un'inondazione.",p:["Per far mostrare a uno slicer solo i valori che hanno dati, spesso basta un <b>filtro sul visual dello slicer</b>: tieni solo gli elementi in cui le vendite non sono vuote.","Così il modello resta con direzioni singole e lo slicer si comporta come vuoi."]},
{h:"Errori tipici",say:"Il Signore delle Chiuse allaga chi apre tutto.",p:["<b>Mettere tutte le relazioni bidirezionali</b> «per sicurezza».","<b>Aspettarsi che due dimensioni si filtrino</b> direttamente.","<b>Ignorare la freccia</b> sulla linea quando un filtro non funziona.","<b>Risolvere con il bidirezionale</b> ciò che si risolve con un filtro sul visual."]}
],[
{z:1,t:"mc",q:"In una relazione uno-a-molti con direzione singola, chi filtra chi?",m:1,o:["La dimensione filtra i fatti","I fatti filtrano la dimensione","Si filtrano a vicenda","Nessuno"],a:0,x:"Dal lato 1 al lato *."},
{z:1,t:"mc",q:"Come si vede la direzione del filtro nel modello?",o:["Una freccia sulla linea della relazione","Un colore della tabella","Un'icona nel report","Non si vede"],a:0,x:"La freccia."},
{z:1,t:"mc",q:"Che cosa significa direzione bidirezionale?",o:["Il filtro attraversa la relazione nei due versi","Due relazioni","Il filtro non passa","Un errore"],a:0,x:"Entrambe."},
{z:1,t:"mc",q:"Qual è il rischio delle relazioni bidirezionali?",o:["Modelli più lenti e percorsi ambigui","Nessuno","Meno righe","Colori sbagliati"],a:0,x:"Da usare con cautela."},
{z:1,t:"mc",q:"Due dimensioni collegate alla stessa tabella dei fatti si filtrano tra loro direttamente?",o:["No, con direzioni singole","Sì, sempre","Solo le date","Solo nel Service"],a:0,x:"Il filtro arriva ai fatti e si ferma."},
{z:2,t:"fl",q:"La direzione predefinita",c:'Direzione ___',o:["singola","doppia","inversa","nessuna"],a:0,x:"Singola."},
{z:2,t:"fl",q:"Il nome dell'opzione nei due versi",c:'Direzione del filtro incrociato: ___',o:["Entrambe","Tutte","Doppia","Inversa"],a:0,x:"Entrambe."},
{z:2,t:"bk",q:"Componi: il percorso del filtro Category = Casa",w:["da Prodotti","attraverso la relazione","a Vendite"],z2:["da Vendite a Prodotti","da Clienti a Prodotti"],x:"Dalla dimensione ai fatti."},
{z:2,t:"fl",q:"Lo slicer mostra solo prodotti con vendite usando un",c:'filtro sul ___ dello slicer',o:["visual","modello","report intero","Service"],a:0,x:"Senza bidirezionale."},
{z:2,t:"or",q:"Metti in ordine: un filtro che non funziona",w:["Controllare la relazione tra le tabelle","Guardare la freccia della direzione","Capire da quale tabella parte il filtro","Scegliere la soluzione più semplice: spesso un filtro sul visual"],x:"Seguire l'acqua."},
{z:3,t:"mc",q:"Con le tabelle Vendite e Prodotti, slicer City = Napoli (colonna di Vendite), direzione singola. Quanti prodotti mostra uno slicer di Product?",tbl:G_VEND,tbl2:G_PROD,o:["4: tutti, perché il filtro non risale a Prodotti","2","1","0"],a:0,x:"Il filtro non attraversa la relazione all'indietro."},
{z:3,t:"mc",q:"Stessa situazione ma relazione bidirezionale. Quanti prodotti mostra lo slicer?",tbl:G_VEND,tbl2:G_PROD,o:["2","4","1","0"],a:0,py:GPYD+"print(len({r[2] for r in V if r[3]=='Napoli'}))",x:"Borraccia e Lampada sono stati venduti a Napoli."},
{z:3,t:"mc",q:"Con le tabelle Vendite e Prodotti, slicer Category = Casa. Quanto vale la scheda con la somma di Amount?",tbl:G_VEND,tbl2:G_PROD,o:["154","240","394","90"],a:0,py:GPYD+"print(sum(r[5] for r in V if P[r[2]][1]=='Casa'))",x:"Il filtro scende da Prodotti a Vendite: 24 + 60 + 40 + 30."},
{z:3,t:"mc",q:"Un collega ha reso bidirezionali tutte le relazioni e ora Power BI segnala un'ambiguità. Che cosa proponi?",o:["Tornare a direzioni singole e aprire solo dove serve davvero","Aggiungere altre relazioni","Cancellare le dimensioni","Niente"],a:0,x:"Percorsi ambigui."},
{z:3,t:"mc",q:"Uno slicer di Clienti e uno di Prodotti: scegliendo un cliente, lo slicer dei prodotti non cambia. È un errore?",o:["No: con direzioni singole le dimensioni non si filtrano tra loro","Sì, sempre","Sì, manca un grafico","Sì, va pubblicato"],a:0,x:"Il filtro arriva a Vendite e si ferma."}
],[
{t:"fl",q:"Completa",c:'Le dimensioni ___, i fatti vengono filtrati',o:["filtrano","sommano","nascondono","contano"],a:0,x:"La regola."},
{t:"mc",q:"Che cosa conviene fare con le relazioni bidirezionali?",o:["Usarle solo quando servono davvero","Metterle ovunque","Vietarle","Pubblicarle"],a:0,x:"In modo mirato."},
{t:"mc",q:"Uno slicer di Category filtra un grafico di Vendite?",o:["Sì, attraverso la relazione","No","Solo bidirezionale","Solo nel Service"],a:0,x:"Il verso naturale."},
{t:"bk",q:"Componi: l'alternativa al bidirezionale per uno slicer",w:["filtro sul visual dello slicer:","vendite","non vuote"],z2:["relazione doppia","nessun filtro"],x:"Semplice e leggero."},
{t:"mc",q:"Che cosa succede alle prestazioni con molte relazioni bidirezionali?",o:["Peggiorano","Migliorano","Non cambiano","Il file si cancella"],a:0,x:"Più percorsi da valutare."},
{t:"mc",q:"Dove si cambia la direzione del filtro?",o:["Nelle proprietà della relazione","Nel grafico","In Power Query","Nel tema"],a:0,x:"Doppio clic sulla linea."},
{t:"mc",q:"Con direzione singola, un filtro su Vendite riduce le righe di Prodotti?",o:["No","Sì","Solo per le date","A volte"],a:0,x:"Non risale."}
],[
{t:"mc",q:"Con le tabelle Vendite e Prodotti: slicer Category = Viaggio e slicer City = Roma. Somma di Amount?",tbl:G_VEND,tbl2:G_PROD,o:["135","219","240","90"],a:0,py:GPYD+"print(sum(r[5] for r in V if P[r[2]][1]=='Viaggio' and r[3]=='Roma'))",x:"Zaino a Roma: 90 + 45. I filtri si sommano su Vendite."},
{t:"mc",q:"Trova l'errore: per far mostrare allo slicer dei clienti solo quelli del prodotto scelto, un collega rende bidirezionali Clienti–Vendite e Prodotti–Vendite.",o:["Funziona ma appesantisce e rischia ambiguità: bastava un filtro sul visual dello slicer","È la soluzione migliore","Andava un merge","Non ci sono errori"],a:0,x:"Prima la soluzione più semplice."},
{t:"or",q:"Metti in ordine il viaggio del filtro «Anno = 2026» da una tabella Date",w:["Lo slicer filtra la tabella Date","Il filtro attraversa la relazione Date → Vendite","Restano le vendite del 2026","I visual mostrano solo quei totali"],x:"Dalla dimensione ai fatti."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, direzione singola, slicer City = Milano: quali prodotti hanno vendite non vuote in una tabella con Product e somma di Amount?",tbl:G_VEND,tbl2:G_PROD,o:["Tazza e Zaino","Tutti e 4","Zaino","Lampada e Borraccia"],a:0,py:GPYD+"print(' e '.join(P[k][0] for k in sorted({r[2] for r in V if r[3]=='Milano'})))",x:"Nella tabella i prodotti senza vendite si nascondono da soli: niente bidirezionale."},
{t:"mc",q:"Perché nel caso precedente la tabella mostra solo due prodotti anche con direzione singola?",m:1,o:["I visual nascondono le righe in cui tutti i valori sono vuoti","La relazione è bidirezionale","Manca un filtro","È un errore"],a:0,x:"A differenza di uno slicer senza valori."},
{t:"mc",q:"Quando può avere senso una relazione bidirezionale?",o:["In casi mirati, per esempio una relazione molti-a-molti con una tabella ponte","Sempre","Mai","Per le date"],a:0,x:"Casi particolari."},
{t:"mc",q:"Ultima domanda del Canale: dove scorre il filtro di default?",o:["Dal lato uno al lato molti","Dal lato molti al lato uno","In tutte le direzioni","Da nessuna parte"],a:0,x:"Dalle dimensioni ai fatti."}
]);

/* ---------- Piano 19 · Gnomone · la tabella delle date ---------- */
const B19=mkFloor(19,"Gnomone","La tabella delle date",ORONTE,
"Una grande meridiana nel cuore del deserto: l'ombra dello gnomone segna ogni ora e ogni giorno dell'anno. Qui si impara a dare un calendario al modello.",
mkBoss("Il Custode della Meridiana","gboss19","«Il sole non salta nessun giorno. La tua tabella sì?»","«Ora il tempo si confonde! Mesi senza ordine, anni senza giorni!»","«La tua meridiana segna l'ora giusta. Passa.»","«La tua ombra ha perso il sole. Torna.»","Gnomone d'Oro"),
[
{h:"Perché una tabella delle date",say:"Allo Gnomone il tempo ha la sua tabella.",p:["Quasi ogni report analizza il tempo: per anno, mese, trimestre, confronti con l'anno precedente. Serve una <b>tabella delle date</b>: una dimensione con <b>una riga per ogni giorno</b>, senza buchi, e colonne come Anno, Mese, Trimestre, Giorno della settimana.","Si collega con una relazione uno-a-molti alla colonna data dei fatti."]},
{h:"Continua, senza buchi",say:"Il sole non salta i giorni.",p:["La tabella deve coprire tutti i giorni dal primo all'ultimo anno dei dati, anche quelli senza vendite. I calcoli sul tempo che vedrai con DAX (da inizio anno, anno precedente) funzionano solo con un calendario continuo.","Di solito si parte dal 1 gennaio del primo anno e si arriva al 31 dicembre dell'ultimo."]},
{h:"Crearla",say:"Disegnare la meridiana.",p:["Si può creare in Power Query, o in DAX con una tabella calcolata (scheda Modellazione → Nuova tabella): <code>CALENDAR(data_inizio, data_fine)</code> restituisce una colonna Date con tutti i giorni.","Poi si aggiungono le colonne utili (Anno, Mese, Nome mese, Trimestre), per esempio in Power Query con Data → Anno, Mese."],code:'Date = CALENDAR(DATE(2025, 1, 1), DATE(2026, 12, 31))'},
{h:"Contrassegna come tabella delle date",say:"Il sigillo del calendario.",p:["Selezionata la tabella, <b>Contrassegna come tabella delle date</b> e scegli la colonna Date. Power BI controlla che sia continua e senza duplicati, e la usa per i calcoli sul tempo.","Una tabella delle date fatta così può servire a tutto il modello: vendite, budget, resi, ognuna collegata alla stessa tabella."]},
{h:"Data/ora automatica",say:"Il calendario fantasma.",p:["Per impostazione Power BI crea una tabella delle date nascosta per <b>ogni</b> colonna data del modello (opzione Data/ora automatica). È comodo nei piccoli progetti, ma moltiplica le tabelle e non si condivide tra le tabelle dei fatti.","Con una tabella delle date tua, conviene disattivarla nelle opzioni (File → Opzioni → Caricamento dati)."]},
{h:"Errori tipici",say:"Il Custode oscura chi sbaglia il tempo.",p:["<b>Date con l'ora</b> nella tabella dei fatti: 15/01 10:30 non combacia con 15/01 della tabella delle date. Converti in Data.","<b>Calendario con buchi</b>: solo i giorni con vendite.","<b>Usare le colonne data dei fatti</b> nei visual invece di quelle della tabella delle date.","<b>Lasciare Data/ora automatica</b> in un modello grande."]}
],[
{z:1,t:"mc",q:"Quante righe ha una tabella delle date per ogni giorno?",o:["Una","Una per vendita","Una per mese","Dipende"],a:0,x:"Una riga per giorno."},
{z:1,t:"mc",q:"Perché il calendario deve essere continuo?",o:["I calcoli sul tempo funzionano solo senza buchi","Per i colori","Per avere più righe","Non serve"],a:0,x:"Da inizio anno, anno precedente…"},
{z:1,t:"mc",q:"Che cosa restituisce CALENDAR(inizio, fine)?",m:1,o:["Una tabella con una riga per ogni giorno nell'intervallo","Un numero","Il primo giorno","Un grafico"],a:0,x:"La colonna Date."},
{z:1,t:"mc",q:"Che cosa fa Contrassegna come tabella delle date?",o:["Dice a Power BI di usarla per i calcoli sul tempo, dopo aver controllato che sia valida","La cancella","La nasconde","La pubblica"],a:0,x:"Il sigillo."},
{z:1,t:"mc",q:"Che cosa crea l'opzione Data/ora automatica?",o:["Una tabella delle date nascosta per ogni colonna data","Una relazione","Un grafico","Niente"],a:0,x:"Comoda ma pesante."},
{z:2,t:"fl",q:"Completa la tabella calcolata",c:'Date = ___(DATE(2025, 1, 1), DATE(2026, 12, 31))',o:["CALENDAR","DATES","RANGE","DAYS"],a:0,x:"CALENDAR."},
{z:2,t:"fl",q:"Il comando per il sigillo",c:'___ come tabella delle date',o:["Contrassegna","Pubblica","Imposta","Salva"],a:0,x:"Contrassegna."},
{z:2,t:"bk",q:"Componi: le colonne utili della tabella delle date",w:["Anno,","Mese,","Trimestre,","Nome giorno"],z2:["Amount,","ProductKey,"],x:"Attributi del tempo."},
{z:2,t:"fl",q:"La relazione tra Date e Vendite",c:'uno-a-___',o:["molti","uno","zero","due"],a:0,x:"Un giorno, molte vendite."},
{z:2,t:"or",q:"Metti in ordine: una tabella delle date",w:["Creare la tabella con tutti i giorni","Aggiungere Anno, Mese, Trimestre","Contrassegnarla come tabella delle date","Collegarla alla data delle vendite","Disattivare Data/ora automatica"],x:"Il calendario del modello."},
{z:3,t:"mc",q:"Quante righe ha CALENDAR(DATE(2025, 1, 1), DATE(2026, 12, 31))?",o:["730","731","365","24"],a:0,py:"import datetime as d;print((d.date(2026,12,31)-d.date(2025,1,1)).days+1)",x:"365 + 365: nessuno dei due anni è bisestile."},
{z:3,t:"mc",q:"La colonna Date delle vendite contiene anche l'ora. Che cosa succede alla relazione con la tabella delle date?",o:["Le date con un'ora diversa da mezzanotte non combaciano","Funziona sempre","Errore all'apertura","Le ore vengono tolte da sole"],a:0,x:"Converti in Data in Power Query."},
{z:3,t:"mc",q:"La tua tabella delle date contiene solo i giorni con vendite. Problema?",o:["Ha buchi: i calcoli sul tempo non sono affidabili","Nessuno","È più veloce","Serve un grafico"],a:0,x:"Continua, sempre."},
{z:3,t:"mc",q:"Hai Vendite e Budget, entrambe con una colonna data. Quante tabelle delle date ti servono?",o:["Una, collegata a entrambe","Due","Nessuna","Una per anno"],a:0,x:"Una dimensione condivisa."},
{z:3,t:"mc",q:"Nel grafico usi l'anno preso dalla colonna Date di Vendite invece che dalla tabella delle date. Che cosa perdi?",o:["I filtri condivisi con le altre tabelle e i calcoli sul tempo","Niente","I colori","Le relazioni"],a:0,x:"Usa sempre la tabella delle date."}
],[
{t:"fl",q:"Completa",c:'File → Opzioni → disattiva Data/ora ___',o:["automatica","manuale","nascosta","doppia"],a:0,x:"Data/ora automatica."},
{t:"mc",q:"La tabella delle date è…",o:["Una dimensione","Una tabella dei fatti","Un grafico","Un parametro"],a:0,x:"Descrive il tempo."},
{t:"mc",q:"Da quale giorno conviene far partire il calendario?",o:["Dal 1 gennaio del primo anno dei dati","Dal primo giorno con vendite","Da oggi","Da un giorno a caso"],a:0,x:"Anni interi."},
{t:"bk",q:"Componi: requisiti di una tabella delle date",w:["una riga per giorno,","senza buchi,","senza duplicati"],z2:["solo i giorni con vendite,","con l'ora,"],x:"Valida per Power BI."},
{t:"mc",q:"Dove si crea una tabella calcolata con CALENDAR?",o:["Modellazione → Nuova tabella","Power Query","Service","Riquadro Filtri"],a:0,x:"Nuova tabella."},
{t:"mc",q:"Che problema ha Data/ora automatica in un modello grande?",o:["Moltiplica le tabelle nascoste e non si condivide","Nessuno","È lenta a pubblicare","Cancella le date"],a:0,x:"Meglio una tabella delle date tua."},
{t:"mc",q:"Quale tipo deve avere la colonna data dei fatti per collegarsi bene?",o:["Data","Data/ora","Testo","Numero"],a:0,x:"Senza ora."}
],[
{t:"mc",q:"Con la tabella Vendite collegata alla tabella delle date, quanto vale la barra di febbraio 2025 in un grafico per mese?",tbl:G_VEND,o:["120","60","150","30"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[1][:7]=='2025-02'))",x:"103 e 104: 60 + 60."},
{t:"mc",q:"Trova l'errore",c:'Date = CALENDAR(DATE(2025, 1, 1), DATE(2025, 12, 31))',o:["Le vendite arrivano al 2026: il calendario deve coprire anche quell'anno","CALENDAR è sbagliato","DATE vuole il testo","Non ci sono errori"],a:0,x:"Tutti gli anni dei dati."},
{t:"or",q:"Metti in ordine: sistemare un modello senza calendario",w:["Convertire in Data la colonna data delle vendite","Creare la tabella delle date continua","Aggiungere le colonne Anno e Mese","Contrassegnarla e collegarla","Usare le sue colonne nei visual"],x:"Dalle chiavi al report."},
{t:"mc",q:"Con la tabella Vendite e la tabella delle date, slicer Anno = 2026: quante vendite restano?",tbl:G_VEND,o:["3","5","8","2"],a:0,py:GPYD+"print(sum(1 for r in V if r[1][:4]=='2026'))",x:"106, 107, 108."},
{t:"mc",q:"Vuoi analizzare per anno fiscale da luglio a giugno. Dove aggiungi la colonna?",m:1,o:["Nella tabella delle date, come attributo","In ogni tabella dei fatti","Nel titolo del grafico","Non si può"],a:0,x:"Il calendario porta tutti gli attributi del tempo."},
{t:"mc",q:"La tabella delle date ha due righe per il 15/01/2025. Che cosa succede contrassegnandola?",o:["Power BI la rifiuta: le date devono essere univoche","Niente","Diventa molti-a-molti","Viene accettata"],a:0,x:"Una riga per giorno."},
{t:"mc",q:"Ultima domanda dello Gnomone: perché i calcoli sul tempo hanno bisogno di una tabella delle date?",o:["Lavorano su un calendario continuo, non sulle date sparse dei fatti","Per i colori","Per i titoli","Non ne hanno bisogno"],a:0,x:"Lo vedrai nell'isola DAX III."}
]);

/* ---------- Piano 20 · Ziggurat · gerarchie e rifinitura del modello ---------- */
const B20=mkFloor(20,"Ziggurat","Gerarchie e rifinitura del modello",ORONTE,
"Un'antica ziggurat a gradoni, dove si sale un livello alla volta fino alla cima. Qui si impara a dare ordine al modello per chi lo userà.",
mkBoss("Il Sacerdote della Ziggurat","gboss20","«Sette gradoni, sette livelli di dettaglio. Sai salire e scendere senza perderti?»","«Ora i gradini cambiano ordine! Gennaio dopo aprile, mesi in disordine!»","«Sei arrivato in cima alla ziggurat. L'isola è tua.»","«Sei scivolato dai gradini. Torna.»","Tavoletta della Ziggurat"),
[
{h:"Le gerarchie",say:"Alla Ziggurat si sale un gradino alla volta.",p:["Una <b>gerarchia</b> è un elenco ordinato di colonne della stessa dimensione, dal generale al particolare: Anno → Trimestre → Mese → Giorno, oppure Category → Product.","Si crea nella vista Modello o dal riquadro Dati (tasto destro sulla colonna → Crea gerarchia), poi si aggiungono i livelli."]},
{h:"Drill down nei visual",say:"Scendere i gradoni.",p:["Mettendo una gerarchia sull'asse di un grafico, compaiono le frecce di <b>drill down</b>: dal totale per anno si scende ai mesi di un anno, poi ai giorni.","«Espandi al livello successivo» mostra tutti i mesi di tutti gli anni insieme. Il lettore esplora senza bisogno di pagine diverse."]},
{h:"Ordina per colonna",say:"Ogni gradino al suo posto.",p:["Una colonna di testo come Nome mese («Gen», «Feb», «Mar») si ordina alfabeticamente: Apr, Ago, Dic… Per l'ordine giusto si usa <b>Ordina per colonna</b>: si sceglie una colonna numerica (Numero mese) che decide l'ordine.","Lo stesso vale per i giorni della settimana o per fasce come «Basso, Medio, Alto»."]},
{h:"Nascondere e organizzare",say:"Il santuario in ordine.",p:["Le chiavi (ProductKey) e le colonne tecniche non servono a chi costruisce i visual: <b>Nascondi nella visualizzazione report</b>. Il riquadro Dati resta pulito e nessuno trascina per errore una chiave.","Con le <b>cartelle di visualizzazione</b> raggruppi campi correlati; nomi chiari e coerenti aiutano tutti."]},
{h:"Formati e categorie",say:"Le iscrizioni sui gradoni.",p:["Il formato (valuta, percentuale, migliaia) si imposta una volta sulla colonna nel modello e vale per tutti i visual.","La <b>categoria dati</b> dice a Power BI che una colonna è una Città, un Paese, un URL: così le mappe la riconoscono. Il <b>riepilogo predefinito</b> «Non riepilogare» evita che un anno o un codice venga sommato."]},
{h:"Errori tipici",say:"Il Sacerdote fa cadere chi sale in fretta.",p:["<b>Mesi in ordine alfabetico</b>: manca Ordina per colonna.","<b>Chiavi visibili</b> nel riquadro Dati.","<b>Anni sommati</b> (2025 + 2026 = 4051): imposta Non riepilogare.","<b>Formati diversi</b> per lo stesso numero in ogni visual: impostali nel modello."]}
],[
{z:1,t:"mc",q:"Che cos'è una gerarchia?",o:["Un elenco ordinato di colonne dal generale al particolare","Una tabella","Una relazione","Un filtro"],a:0,x:"Anno → Mese → Giorno."},
{z:1,t:"mc",q:"A che cosa serve il drill down?",o:["A scendere di livello nella gerarchia dentro un visual","A cancellare dati","A pubblicare","A filtrare il report intero"],a:0,x:"Dal totale al dettaglio."},
{z:1,t:"mc",q:"Perché i mesi escono in ordine alfabetico?",m:1,o:["Sono testo: serve Ordina per colonna con il numero del mese","Power BI sbaglia","Manca la gerarchia","Per il tema"],a:0,x:"Ordina per colonna."},
{z:1,t:"mc",q:"Perché nascondere le chiavi nella visualizzazione report?",o:["Il riquadro Dati resta pulito e nessuno le usa per errore","Per cancellarle","Per velocità","Non serve"],a:0,x:"Servono solo alle relazioni."},
{z:1,t:"mc",q:"Che cosa evita il riepilogo Non riepilogare su Anno?",o:["Che gli anni vengano sommati","Che si vedano","Che si filtrino","Niente"],a:0,x:"2025 + 2026 non ha senso."},
{z:2,t:"fl",q:"Il comando per l'ordine dei mesi",c:'___ per colonna',o:["Ordina","Filtra","Raggruppa","Nascondi"],a:0,x:"Ordina per colonna."},
{z:2,t:"fl",q:"La gerarchia del tempo",c:'Anno → Trimestre → ___ → Giorno',o:["Mese","Settimana","Ora","Decennio"],a:0,x:"Mese."},
{z:2,t:"bk",q:"Componi la gerarchia dei prodotti",w:["Category","→","Product"],z2:["Amount →","ProductKey →"],x:"Dal generale al particolare."},
{z:2,t:"fl",q:"Per far riconoscere le città alle mappe",c:'Categoria ___: Città',o:["dati","colore","filtro","tabella"],a:0,x:"Categoria dati."},
{z:2,t:"or",q:"Metti in ordine: rifinire la tabella Prodotti",w:["Nascondere ProductKey","Impostare Price in formato valuta","Creare la gerarchia Category → Product","Controllare i nomi dei campi"],x:"Per chi userà il modello."},
{z:3,t:"mc",q:"Il grafico mostra i mesi così: Ago, Apr, Dic, Feb… Che cosa manca?",o:["Ordina per colonna su Nome mese con Numero mese","Una gerarchia","Un filtro","Una relazione"],a:0,x:"Ordine alfabetico."},
{z:3,t:"mc",q:"Una scheda mostra 4051 con il campo Anno. Che cosa è successo?",o:["Ha sommato 2025 e 2026: Anno va impostato su Non riepilogare","È il numero di vendite","È un errore dei dati","È giusto"],a:0,x:"Gli anni non si sommano."},
{z:3,t:"mc",q:"Con la tabella Vendite e una gerarchia Anno → Mese, fai drill down sul 2026. Quanti mesi compaiono?",tbl:G_VEND,o:["3","12","1","2"],a:0,py:GPYD+"print(len({r[1][:7] for r in V if r[1][:4]=='2026'}))",x:"Gennaio, febbraio, marzo: solo i mesi con valori."},
{z:3,t:"mc",q:"Ordina per colonna dà errore: «più valori di Numero mese per lo stesso Nome mese». Causa?",o:["Nella colonna d'ordine c'è un valore diverso per lo stesso nome","Mancano mesi","Il tipo","Niente"],a:0,x:"A ogni nome deve corrispondere un solo numero."},
{z:3,t:"mc",q:"Hai impostato il formato valuta su Amount nel modello. I visual già creati…",o:["Mostrano tutti il formato valuta","Restano come prima","Vanno ricreati","Danno errore"],a:0,x:"Il formato del modello vale ovunque, salvo eccezioni sul visual."}
],[
{t:"fl",q:"Completa",c:'Nascondi nella visualizzazione ___',o:["report","modello","query","Service"],a:0,x:"Report."},
{t:"mc",q:"Dove si imposta il formato una volta per tutti i visual?",o:["Sulla colonna nel modello","In ogni grafico","In Power Query sempre","Nel Service"],a:0,x:"Nel modello."},
{t:"mc",q:"Che cosa fa Espandi al livello successivo?",o:["Mostra il livello sotto per tutti gli elementi insieme","Cancella un livello","Ordina","Filtra"],a:0,x:"Tutti i mesi di tutti gli anni."},
{t:"bk",q:"Componi: ordinare le fasce",w:["Fascia","ordinata per","NumeroFascia"],z2:["ordinata per nome","Amount"],x:"Basso, Medio, Alto nel giusto ordine."},
{t:"mc",q:"A che cosa servono le cartelle di visualizzazione?",o:["A raggruppare campi correlati nel riquadro Dati","A salvare file","A creare tabelle","A pubblicare"],a:0,x:"Ordine."},
{t:"mc",q:"Una gerarchia contiene colonne…",o:["Della stessa dimensione","Di tabelle qualsiasi","Solo numeriche","Solo chiavi"],a:0,x:"Per esempio della tabella delle date."},
{t:"mc",q:"Che cosa succede a una colonna nascosta?",o:["Esiste ancora e funziona nelle relazioni, ma non si vede nel riquadro Dati","Viene cancellata","Non si aggiorna","Diventa testo"],a:0,x:"Solo nascosta."}
],[
{t:"or",q:"Metti in ordine: preparare la tabella delle date per i lettori",w:["Aggiungere Numero mese e Nome mese","Ordina Nome mese per Numero mese","Creare la gerarchia Anno → Trimestre → Mese → Giorno","Impostare Anno su Non riepilogare","Nascondere le colonne tecniche"],x:"Calendario pronto all'uso."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, drill down su Category = Viaggio. Quanto vale la barra Borraccia?",tbl:G_VEND,tbl2:G_PROD,o:["60","180","240","15"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[2]==4))",x:"Una sola vendita: 104."},
{t:"mc",q:"Trova l'errore: Nome giorno (Lun, Mar, Mer…) è ordinato per Numero giorno, ma il grafico parte da Dom.",o:["Il numero usato parte dalla domenica: va scelta la numerazione con il lunedì = 1","Manca la gerarchia","Serve un filtro","Non ci sono errori"],a:0,x:"La colonna d'ordine decide tutto."},
{t:"mc",q:"Un collega costruisce visual dal tuo modello e trascina spesso ProductKey invece di Product. Soluzione?",m:1,o:["Nascondere ProductKey","Rinominarla","Cancellarla","Spiegarglielo ogni volta"],a:0,x:"Il modello guida chi lo usa."},
{t:"mc",q:"Il modello ha 300 colonne visibili. Che cosa migliori?",o:["Nascondi quelle tecniche, organizza in cartelle, rinomina in modo chiaro","Niente","Aggiungi colonne","Cambia tema"],a:0,x:"Un modello è un prodotto per altri."},
{t:"mc",q:"Con la tabella Vendite e la gerarchia Anno → Mese, quanto vale la barra del 2025 prima del drill down?",tbl:G_VEND,o:["279","115","394","174"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[1][:4]=='2025'))",x:"Il primo livello."},
{t:"mc",q:"Ultima domanda della Ziggurat: per chi si rifinisce un modello?",o:["Per chi costruirà e leggerà i report","Per Power BI","Per il Service","Per nessuno"],a:0,x:"Un buon modello si usa senza spiegazioni."}
]);

PBFLOORS.push(B16,B17,B18,B19,B20);
