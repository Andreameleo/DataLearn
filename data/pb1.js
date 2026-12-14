/* DataLeveling · Regno d'Oro (Power BI) · Isola I · Le Fondamenta (piani 1-5) */
var PBFLOORS=[];
const AURELIA={name:"Maestra Aurelia",img:"gmaestro1"};

/* dati di esempio del regno, usati in molti esercizi */
const G_VEND={n:"Vendite",c:["OrderID","Date","ProductKey","City","Qty","Amount"],r:[[101,"2025-01-15",1,"Roma",3,24],[102,"2025-01-20",2,"Milano",1,45],[103,"2025-02-03",3,"Roma",2,60],[104,"2025-02-10",4,"Napoli",4,60],[105,"2025-03-05",2,"Roma",2,90],[106,"2026-01-12",1,"Milano",5,40],[107,"2026-02-08",3,"Napoli",1,30],[108,"2026-03-01",2,"Roma",1,45]]};
const G_PROD={n:"Prodotti",c:["ProductKey","Product","Category","Price"],r:[[1,"Tazza","Casa",8],[2,"Zaino","Viaggio",45],[3,"Lampada","Casa",30],[4,"Borraccia","Viaggio",15]]};
/* gli stessi dati in Python, per controllare in automatico i calcoli delle risposte */
const GPYD=`V=[(101,'2025-01-15',1,'Roma',3,24),(102,'2025-01-20',2,'Milano',1,45),(103,'2025-02-03',3,'Roma',2,60),(104,'2025-02-10',4,'Napoli',4,60),(105,'2025-03-05',2,'Roma',2,90),(106,'2026-01-12',1,'Milano',5,40),(107,'2026-02-08',3,'Napoli',1,30),(108,'2026-03-01',2,'Roma',1,45)]
P={1:('Tazza','Casa',8),2:('Zaino','Viaggio',45),3:('Lampada','Casa',30),4:('Borraccia','Viaggio',15)}
`;

/* ---------- Piano 1 · Dune · che cos'è Power BI ---------- */
const B1=mkFloor(1,"Dune","Che cos'è Power BI",AURELIA,
"Un mare di dune dorate che cambiano forma col vento: chi sa leggerle trova sempre la strada. Qui inizia il cammino nel Regno d'Oro.",
mkBoss("Il Nomade delle Dune","gboss1","«Tutti vedono sabbia. Io vedo strade, oasi, pericoli. Sai leggere quello che hai davanti?»","«Il vento cambia le dune! Riconosci ancora i pezzi del regno?»","«Sai leggere le dune. Passa.»","«Ti sei perso nella sabbia. Torna.»","Bussola di Sabbia"),
[
{h:"A che cosa serve",say:"Sono Aurelia. Nel Regno d'Oro i dati diventano decisioni.",p:["<b>Power BI</b> è lo strumento di Microsoft per trasformare dati grezzi in <b>report</b> interattivi: grafici, tabelle, numeri chiave che chi decide può filtrare e esplorare da solo.","Con SQL e Python prepari i dati; con Power BI li fai <b>vedere</b> e capire. È uno degli strumenti più usati nelle aziende per la business intelligence."]},
{h:"Il flusso di lavoro",say:"Quattro tappe, sempre le stesse.",p:["<b>1. Ottenere i dati</b> da file, database, servizi.","<b>2. Trasformarli</b> con <b>Power Query</b>: pulire, unire, rimodellare.","<b>3. Modellarli</b>: collegare le tabelle tra loro e scrivere i calcoli con il linguaggio <b>DAX</b>.","<b>4. Visualizzarli</b> in un report, e pubblicarlo perché altri lo usino."]},
{h:"Desktop e Service",say:"Due tende nello stesso accampamento.",p:["<b>Power BI Desktop</b> è il programma gratuito per Windows in cui si costruisce: si collegano i dati, si crea il modello, si disegna il report.","Il <b>servizio Power BI</b> (Power BI Service) è il sito web in cui si <b>pubblica</b>: lì i report si condividono, si aggiornano in automatico e si leggono anche dal telefono."]},
{h:"Le tre viste di Desktop",say:"Tre finestre sullo stesso tesoro.",p:["A sinistra in Desktop ci sono le viste principali: <b>Report</b> (la tela dove metti i grafici), <b>Tabella</b> (i dati riga per riga) e <b>Modello</b> (le tabelle e i loro collegamenti).","Power Query si apre in una finestra a parte, con il pulsante <b>Trasforma dati</b>."]},
{h:"Il report",say:"Una mappa che risponde alle domande.",p:["Un report è fatto di <b>pagine</b>, e ogni pagina di <b>oggetti visivi</b> (visual): grafici a barre, linee, schede con un numero, tabelle, mappe.","La forza di Power BI è l'<b>interattività</b>: cliccando su una barra, gli altri grafici della pagina si filtrano su quel valore."]},
{h:"Errori tipici",say:"Il Nomade confonde chi salta le tappe.",p:["<b>Pulire i dati nel report</b> invece che in Power Query: il lavoro va fatto prima, una volta sola.","<b>Confondere Desktop e Service</b>: si costruisce in Desktop, si condivide nel Service.","<b>Mettere tutto in una pagina</b>: un report chiaro risponde a poche domande per pagina."]}
],[
{z:1,t:"mc",q:"A che cosa serve Power BI?",o:["A trasformare dati in report interattivi","A scrivere programmi","A creare database","A fare fogli di calcolo"],a:0,x:"Business intelligence."},
{z:1,t:"mc",q:"Dove si costruisce un report?",m:1,o:["In Power BI Desktop","Nel servizio Power BI","In Power Query","In Excel"],a:0,x:"Il Service serve a pubblicare e condividere."},
{z:1,t:"mc",q:"Che cosa fa Power Query?",o:["Pulisce, unisce e rimodella i dati","Disegna i grafici","Condivide i report","Scrive formule DAX"],a:0,x:"La tappa di trasformazione."},
{z:1,t:"mc",q:"Che cos'è DAX?",o:["Il linguaggio dei calcoli nel modello","Un tipo di grafico","Un file di dati","Il nome del servizio"],a:0,x:"Lo vedrai a fondo più avanti."},
{z:1,t:"mc",q:"Che cosa succede cliccando una barra di un grafico in un report?",o:["Gli altri grafici della pagina si filtrano su quel valore","Il report si chiude","Si apre Power Query","Niente"],a:0,x:"Interattività."},
{z:2,t:"fl",q:"Il sito in cui si pubblicano i report",c:'Power BI ___',o:["Service","Desktop","Query","Studio"],a:0,x:"Servizio Power BI."},
{z:2,t:"fl",q:"Il pulsante che apre Power Query",c:'___ dati',o:["Trasforma","Pubblica","Aggiorna","Modella"],a:0,x:"Trasforma dati."},
{z:2,t:"or",q:"Metti in ordine il flusso di lavoro",w:["Ottenere i dati","Trasformarli in Power Query","Modellarli e scrivere i calcoli","Visualizzarli e pubblicare"],x:"Le quattro tappe."},
{z:2,t:"bk",q:"Componi: le tre viste principali di Desktop",w:["Report,","Tabella,","Modello"],z2:["Service,","Query,"],x:"Report, Tabella, Modello."},
{z:2,t:"fl",q:"In quale vista vedi le tabelle e i loro collegamenti?",c:'Vista ___',o:["Modello","Report","Tabella","Service"],a:0,x:"Modello."},
{z:3,t:"mc",q:"Un collega vuole guardare il tuo report dal telefono. Dove deve essere?",o:["Pubblicato nel servizio Power BI","Solo sul tuo computer in Desktop","In Power Query","In un file CSV"],a:0,x:"Il Service rende il report accessibile."},
{z:3,t:"mc",q:"I nomi delle città hanno spazi e maiuscole a caso. Dove si sistemano?",o:["In Power Query, prima del modello","Nel titolo del grafico","Nel servizio","A mano in ogni visual"],a:0,x:"Una volta sola, all'inizio."},
{z:3,t:"mc",q:"Che cosa vedi nella vista Tabella?",o:["I dati riga per riga","I grafici","I collegamenti tra tabelle","Le pagine pubblicate"],a:0,x:"Per controllare i valori."},
{z:3,t:"mc",q:"Qual è il compito di SQL e Python rispetto a Power BI, in molti progetti?",o:["Preparare i dati che Power BI poi visualizza","Sostituire i report","Disegnare grafici","Nessuno"],a:0,x:"Lavorano insieme."},
{z:3,t:"mc",q:"Un report ha 25 grafici in una pagina sola. Qual è il problema?",o:["È difficile da leggere: meglio poche domande per pagina","È troppo lento da pubblicare","Power BI non lo permette","Nessuno"],a:0,x:"Chiarezza prima di tutto."}
],[
{t:"fl",q:"Completa",c:'Power ___ Desktop',o:["BI","Query","Apps","Data"],a:0,x:"Power BI Desktop."},
{t:"mc",q:"Che cos'è un visual?",o:["Un oggetto visivo del report, come un grafico","Una tabella del database","Una formula","Un file"],a:0,x:"Grafici, schede, tabelle."},
{t:"mc",q:"Di che cosa è fatto un report?",o:["Di pagine con oggetti visivi","Di query SQL","Di file CSV","Di tabelle pivot di Excel"],a:0,x:"Pagine e visual."},
{t:"bk",q:"Componi: dove si costruisce e dove si condivide",w:["Desktop per costruire,","Service per condividere"],z2:["Query per condividere,","Excel per costruire,"],x:"Desktop e Service."},
{t:"mc",q:"Power BI Desktop è…",o:["Un programma gratuito per Windows","Un sito web a pagamento","Un'estensione di Excel","Un linguaggio"],a:0,x:"Gratuito."},
{t:"mc",q:"In quale tappa si collegano le tabelle tra loro?",o:["Nella modellazione","Nell'ottenimento dei dati","Nella pubblicazione","In nessuna"],a:0,x:"Vista Modello."},
{t:"mc",q:"Che cosa permette il servizio Power BI?",o:["Condividere i report e aggiornarli in automatico","Solo stampare","Scrivere codice Python","Niente"],a:0,x:"Pubblicazione e condivisione."}
],[
{t:"or",q:"Metti in ordine: dal file vendite al report condiviso",w:["Collegare il file vendite in Desktop","Pulire le colonne in Power Query","Collegare le vendite ai prodotti nella vista Modello","Creare i grafici nella vista Report","Pubblicare nel servizio"],x:"Il flusso completo."},
{t:"mc",q:"Hai creato un grafico ma i dati hanno date scritte come testo. Qual è la tappa giusta per correggerle?",o:["Power Query","Il servizio","Il titolo del grafico","Il colore delle barre"],a:0,x:"Trasformazione."},
{t:"mc",q:"Perché un report interattivo è più utile di un'immagine statica?",o:["Chi lo legge può filtrare ed esplorare da solo","È più colorato","Pesa meno","Non lo è"],a:0,x:"Risponde a domande nuove."},
{t:"mc",q:"Qual è la differenza tra un report e i dati di partenza?",o:["Il report mostra i dati in forma visiva e riassunta","Nessuna","Il report contiene più righe","I dati sono già grafici"],a:0,x:"Dati grezzi contro informazione."},
{t:"mc",q:"Vuoi vedere se una colonna contiene valori vuoti. Quale vista usi?",m:1,o:["Tabella","Report","Modello","Nessuna"],a:0,x:"I dati riga per riga."},
{t:"mc",q:"Un collega modifica il report direttamente nel Service e tu in Desktop. Rischio?",o:["Due versioni diverse dello stesso report","Nessuno","Il report si cancella","Power BI unisce da solo le modifiche"],a:0,x:"Meglio una sola fonte: il file di Desktop."},
{t:"mc",q:"Chi usa davvero un report?",o:["Chi deve prendere decisioni con i dati","Solo chi lo costruisce","Solo i programmatori","Nessuno"],a:0,x:"Il report è per i lettori."}
]);

/* ---------- Piano 2 · Pozzo · ottenere i dati ---------- */
const B2=mkFloor(2,"Pozzo","Ottenere i dati",AURELIA,
"Un pozzo nel deserto, l'unica acqua per giorni di cammino. Qui si impara da dove arrivano i dati e come portarli in Power BI.",
mkBoss("Il Guardiano del Pozzo","gboss2","«Ogni secchio che cali porta su acqua diversa. Sai da quale fonte attingere?»","«Il pozzo si divide in cento fonti! Quale scegli?»","«Hai attinto dalla fonte giusta. Passa.»","«Hai tirato su solo sabbia. Torna.»","Secchio d'Oro"),
[
{h:"Le fonti",say:"Al Pozzo ogni fonte ha la sua acqua.",p:["Con <b>Recupera dati</b> (Get data) Power BI si collega a centinaia di fonti: file Excel e CSV, cartelle, database SQL Server, servizi web, SharePoint, Lakehouse e altre piattaforme cloud.","Ogni fonte diventa una o più <b>tabelle</b> nel modello."]},
{h:"Lo strumento di navigazione",say:"Scegliere il secchio giusto.",p:["Quando una fonte contiene più oggetti (fogli di Excel, tabelle di un database), si apre lo <b>strumento di navigazione</b>: scegli le tabelle che servono e vedi un'anteprima.","Poi hai due pulsanti: <b>Carica</b> porta i dati così come sono; <b>Trasforma dati</b> apre prima Power Query per sistemarli. Quasi sempre conviene il secondo."]},
{h:"Importazione",say:"Portare l'acqua a casa.",p:["La modalità più comune è <b>Importa</b>: i dati vengono copiati dentro il file di Power BI, compressi. I report sono velocissimi.","Lo svantaggio: i dati sono fermi al momento dell'ultimo <b>aggiornamento</b>. Per vedere quelli nuovi si aggiorna (a mano in Desktop, in automatico nel Service)."]},
{h:"DirectQuery",say:"Bere direttamente dalla fonte.",p:["In modalità <b>DirectQuery</b> i dati restano nella fonte: ogni volta che un grafico si disegna, Power BI interroga il database.","Vantaggi: dati sempre aggiornati, nessun limite di dimensione del file. Svantaggi: report più lenti e alcune trasformazioni non disponibili. Si sceglie quando i dati sono enormi o devono essere in tempo reale."]},
{h:"Il file .pbix",say:"La borraccia che porti con te.",p:["Il lavoro in Desktop si salva in un file <b>.pbix</b>: contiene le query, il modello, i dati importati e il report.","Con l'importazione un .pbix può diventare grande; meglio portare solo le colonne e le righe che servono."]},
{h:"Errori tipici",say:"Il Guardiano fa cadere i secchi ai distratti.",p:["<b>Caricare tutto</b> senza passare da Trasforma dati.","<b>Portare colonne inutili</b>: file più pesante e modello confuso.","<b>Aspettarsi dati nuovi senza aggiornare</b> in modalità Importa.","<b>Scegliere DirectQuery senza motivo</b>: report più lenti."]}
],[
{z:1,t:"mc",q:"Con quale comando ci si collega a una fonte?",o:["Recupera dati","Pubblica","Trasforma colonne","Nuova pagina"],a:0,x:"Get data."},
{z:1,t:"mc",q:"Che cosa fa la modalità Importa?",o:["Copia i dati dentro il file di Power BI","Lascia i dati nella fonte","Cancella la fonte","Crea un database"],a:0,x:"Veloce, ma fermo all'ultimo aggiornamento."},
{z:1,t:"mc",q:"In DirectQuery dove restano i dati?",o:["Nella fonte","Nel file .pbix","Nel telefono","In Excel"],a:0,x:"Ogni visual interroga la fonte."},
{z:1,t:"mc",q:"Quale estensione ha il file di Power BI Desktop?",m:1,o:[".pbix",".xlsx",".pbi",".csv"],a:0,x:".pbix."},
{z:1,t:"mc",q:"Nello strumento di navigazione, quale pulsante conviene quasi sempre?",o:["Trasforma dati","Carica","Annulla","Pubblica"],a:0,x:"Prima si sistemano i dati."},
{z:2,t:"fl",q:"La modalità con dati sempre aggiornati",c:'Direct___',o:["Query","Import","Load","Link"],a:0,x:"DirectQuery."},
{z:2,t:"fl",q:"Per vedere i dati nuovi in modalità Importa serve un…",c:'___ dei dati',o:["aggiornamento","salvataggio","filtro","grafico"],a:0,x:"Aggiornamento."},
{z:2,t:"or",q:"Metti in ordine: collegare un file Excel",w:["Recupera dati, poi Excel","Scegliere il file","Selezionare i fogli nello strumento di navigazione","Trasforma dati"],x:"Fonte, file, oggetti, trasformazione."},
{z:2,t:"bk",q:"Componi: vantaggi della modalità Importa",w:["Report veloci,","dati compressi nel file"],z2:["dati sempre in tempo reale,","nessun aggiornamento"],x:"Importa è veloce."},
{z:2,t:"fl",q:"Che cosa contiene il .pbix oltre al report?",c:'Query, modello e ___ importati',o:["dati","utenti","server","password"],a:0,x:"Tutto insieme."},
{z:3,t:"mc",q:"Il database ha 3 miliardi di righe aggiornate ogni minuto. Quale modalità conviene valutare?",o:["DirectQuery","Importa","Copia in Excel","Nessuna"],a:0,x:"Dati enormi o in tempo reale."},
{z:3,t:"mc",q:"Hai importato le vendite ieri. Oggi nel database ci sono nuovi ordini. Il report li mostra?",o:["No, finché non aggiorni","Sì, sempre","Solo i nuovi","Solo nel telefono"],a:0,x:"Importa è una fotografia."},
{z:3,t:"mc",q:"Il file .pbix pesa 2 GB e contiene 80 colonne di cui ne usi 10. Che cosa fai?",o:["Rimuovi le colonne inutili in Power Query","Passi a DirectQuery","Lo comprimi in zip","Niente"],a:0,x:"Meno colonne, file più leggero."},
{z:3,t:"mc",q:"Perché un report in DirectQuery è spesso più lento?",o:["Ogni visual interroga la fonte quando si disegna","Perché i dati sono compressi","Perché usa Excel","Non lo è mai"],a:0,x:"Le query vanno al database."},
{z:3,t:"mc",q:"Hai cliccato Carica e le date sono testo. Che cosa avresti dovuto fare?",o:["Trasforma dati, per sistemare i tipi prima","Pubblicare","Aggiungere un grafico","Niente"],a:0,x:"Puoi sempre riaprire Power Query, ma conviene partire da lì."}
],[
{t:"fl",q:"Completa",c:'___ dati → Excel',o:["Recupera","Pubblica","Trasforma","Ordina"],a:0,x:"Recupera dati."},
{t:"mc",q:"Quale modalità rende i report più veloci?",o:["Importa","DirectQuery","Entrambe uguali","Nessuna"],a:0,x:"I dati sono già in memoria."},
{t:"mc",q:"Che cosa mostra lo strumento di navigazione?",o:["Gli oggetti della fonte con un'anteprima","Il report","Il modello","Le formule"],a:0,x:"Per scegliere le tabelle."},
{t:"bk",q:"Componi: svantaggi di DirectQuery",w:["report più lenti,","alcune trasformazioni non disponibili"],z2:["dati vecchi,","file enorme"],x:"Il prezzo dei dati in tempo reale."},
{t:"mc",q:"Si può collegare Power BI a un database SQL Server?",o:["Sì","No","Solo tramite Excel","Solo in DirectQuery"],a:0,x:"È una delle fonti più comuni."},
{t:"mc",q:"Chi aggiorna i dati in automatico dopo la pubblicazione?",o:["Il servizio Power BI","Desktop","Power Query da solo","Nessuno"],a:0,x:"Aggiornamenti programmati nel Service."},
{t:"mc",q:"Che cosa diventa ogni oggetto scelto da una fonte?",o:["Una tabella del modello","Una pagina","Un grafico","Un file"],a:0,x:"Una tabella."}
],[
{t:"mc",q:"Il report deve mostrare i dati dell'ultimo minuto e il database è veloce. Scelta?",o:["DirectQuery","Importa con aggiornamento settimanale","Un CSV esportato","Excel"],a:0,x:"Tempo reale."},
{t:"mc",q:"Il report deve essere velocissimo e i dati cambiano una volta al giorno. Scelta?",o:["Importa con aggiornamento giornaliero","DirectQuery","Nessuna delle due","Ricrearlo ogni giorno"],a:0,x:"Il caso più comune."},
{t:"or",q:"Metti in ordine: da un CSV a una tabella pulita",w:["Recupera dati, Testo/CSV","Scegliere il file","Trasforma dati","Sistemare tipi e colonne","Chiudi e applica"],x:"Chiudi e applica porta le query nel modello."},
{t:"mc",q:"Un collega apre il tuo .pbix senza accesso al database. Che cosa vede in modalità Importa?",o:["I dati dell'ultimo aggiornamento, ma non può aggiornarli","Niente","Dati sempre aggiornati","Un errore all'apertura"],a:0,x:"I dati sono dentro il file."},
{t:"mc",q:"Perché portare solo le righe necessarie (per esempio gli ultimi 3 anni)?",o:["File più leggero e aggiornamenti più veloci","È obbligatorio","Per avere più colonne","Non serve"],a:0,x:"Meno dati, meno lavoro."},
{t:"mc",q:"Che cosa fa il pulsante Chiudi e applica in Power Query?",m:1,o:["Applica le trasformazioni e carica i dati nel modello","Chiude Power BI","Pubblica","Cancella le query"],a:0,x:"Si torna a Desktop con i dati sistemati."},
{t:"mc",q:"Il tuo .pbix importa un file da una cartella del tuo computer. Che cosa succede nel Service se sposti il file?",o:["L'aggiornamento fallisce: la fonte non si trova più","Niente","Il Service lo ritrova da solo","Il report si cancella"],a:0,x:"Le fonti devono restare raggiungibili."}
]);

/* ---------- Piano 3 · Carovana · i primi visual ---------- */
const B3=mkFloor(3,"Carovana","I primi visual",AURELIA,
"Una lunga carovana di cammelli carichi di merci colorate: ognuno porta qualcosa di diverso. Qui si impara a scegliere e costruire i grafici.",
mkBoss("Il Capocarovana","gboss3","«Ogni cammello porta un carico diverso. Sai dire quale grafico mostra meglio il mio tesoro?»","«La carovana si allunga! Barre, linee, torte, tutto insieme!»","«Hai caricato ogni cammello nel modo giusto. Passa.»","«Il tuo carico è caduto nella sabbia. Torna.»","Sella del Capocarovana"),
[
{h:"Costruire un visual",say:"Alla Carovana ogni carico ha la sua forma.",p:["Nella vista Report si sceglie un tipo di oggetto visivo dal riquadro <b>Visualizzazioni</b> e si trascinano i campi dal riquadro <b>Dati</b> nei suoi contenitori: <b>Asse</b> (le categorie), <b>Valori</b> (i numeri), <b>Legenda</b> (una seconda suddivisione).","Power BI <b>somma</b> i numeri da solo: trascinando Amount con City sull'asse ottieni il totale per città."],tbl:{c:["City","Somma di Amount"],r:[["Milano",85],["Napoli",90],["Roma",219]]}},
{h:"Barre e colonne",say:"Il cammello più affidabile.",p:["Il grafico a <b>barre</b> (orizzontali) o a <b>colonne</b> (verticali) confronta categorie: vendite per città, per prodotto. È la scelta giusta nella maggior parte dei casi.","Le barre orizzontali sono comode quando i nomi delle categorie sono lunghi."]},
{h:"Linee",say:"La strada nel tempo.",p:["Il grafico a <b>linee</b> mostra l'andamento nel <b>tempo</b>: mese per mese, giorno per giorno. L'occhio segue la direzione: sale, scende, stagionalità.","Sull'asse va una data o un periodo, non categorie senza ordine."]},
{h:"Scheda e tabella",say:"Il numero che conta.",p:["La <b>scheda</b> (card) mostra un solo numero grande: il totale delle vendite, il numero di clienti. È il primo colpo d'occhio di un report.","La <b>tabella</b> e la <b>matrice</b> mostrano i valori precisi; la matrice ha righe e colonne, come una tabella pivot."]},
{h:"Torte e ciambelle",say:"Il carico da maneggiare con cura.",p:["Il grafico a <b>torta</b> o a <b>ciambella</b> mostra le parti di un intero. Funziona solo con <b>poche categorie</b> (2-4): con molte fette l'occhio non riesce a confrontarle.","Per confrontare valori, le barre sono quasi sempre più chiare."]},
{h:"Errori tipici",say:"Il Capocarovana sbanda con i carichi sbagliati.",p:["<b>Torte con troppe fette</b>.","<b>Linee per categorie</b> senza ordine (città): la linea suggerisce un andamento che non esiste.","<b>Riassunto sbagliato</b>: un codice numerico (OrderID) che Power BI somma come se fosse un importo.","<b>Troppi colori</b>: confondono invece di aiutare."]}
],[
{z:1,t:"mc",q:"Quale visual mostra meglio l'andamento delle vendite mese per mese?",o:["Grafico a linee","Torta","Scheda","Mappa"],a:0,x:"Il tempo va sull'asse di una linea."},
{z:1,t:"mc",q:"Quale visual confronta le vendite tra città?",m:1,o:["Grafico a barre o colonne","Grafico a linee","Scheda","Torta con 20 fette"],a:0,x:"Il confronto tra categorie."},
{z:1,t:"mc",q:"Che cosa mostra una scheda (card)?",o:["Un solo numero grande","Un andamento","Una tabella","Una mappa"],a:0,x:"Il colpo d'occhio."},
{z:1,t:"mc",q:"Quando una torta funziona?",o:["Con poche categorie, 2-4","Con molte categorie","Con le date","Mai"],a:0,x:"Le fette devono essere poche."},
{z:1,t:"mc",q:"Che cosa fa Power BI con un campo numerico trascinato nei Valori?",o:["Lo somma per categoria","Lo cancella","Lo ordina","Lo trasforma in testo"],a:0,x:"Il riassunto predefinito è la somma."},
{z:2,t:"fl",q:"Il riquadro con i tipi di grafico",c:'Riquadro ___',o:["Visualizzazioni","Dati","Filtri","Modello"],a:0,x:"Visualizzazioni."},
{z:2,t:"fl",q:"Il contenitore delle categorie",c:'Campo nell\'___',o:["Asse","Valori","Titolo","Filtro"],a:0,x:"Asse."},
{z:2,t:"bk",q:"Componi: vendite per città",w:["City nell'Asse,","Amount nei Valori"],z2:["Amount nell'Asse,","City nei Valori"],x:"Categorie sull'asse, numeri nei valori."},
{z:2,t:"fl",q:"Il visual con righe e colonne come una tabella pivot",c:'___',o:["Matrice","Scheda","Torta","Linea"],a:0,x:"Matrice."},
{z:2,t:"or",q:"Metti in ordine: un grafico delle vendite per prodotto",w:["Scegliere il grafico a barre","Trascinare Product nell'Asse","Trascinare Amount nei Valori","Ordinare dal valore più alto"],x:"Ordinato si legge meglio."},
{z:3,t:"mc",q:"Con la tabella Vendite, City sull'asse e Amount nei valori: quanto vale la barra di Roma?",tbl:G_VEND,o:["219","174","4","90"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[3]=='Roma'))",x:"24 + 60 + 90 + 45."},
{z:3,t:"mc",q:"Hai messo OrderID nei Valori e la scheda mostra 836. Che cosa è successo?",tbl:G_VEND,o:["Power BI ha sommato i codici: OrderID non va sommato","È il numero di ordini","È il totale delle vendite","È un errore di Power BI"],a:0,x:"Per contare gli ordini serve un conteggio, non una somma."},
{z:3,t:"mc",q:"Un grafico a linee ha le città sull'asse. Problema?",o:["La linea suggerisce un andamento tra città che non esiste","Nessuno","Le linee non accettano testo","È troppo lento"],a:0,x:"Le categorie senza ordine vanno in barre."},
{z:3,t:"mc",q:"Vuoi mostrare il totale delle vendite in cima al report. Quale visual?",o:["Scheda","Torta","Linea","Mappa"],a:0,x:"Un numero solo."},
{z:3,t:"mc",q:"Con la tabella Vendite, quale città ha la barra più corta in un grafico per somma di Amount?",tbl:G_VEND,o:["Milano","Napoli","Roma","Sono uguali"],a:0,py:GPYD+"from collections import Counter\nc=Counter()\nfor r in V:c[r[3]]+=r[5]\nprint(min(c,key=c.get))",x:"Milano 85, Napoli 90, Roma 219."}
],[
{t:"fl",q:"Completa",c:'Grafico a ___ per l\'andamento nel tempo',o:["linee","torta","scheda","matrice"],a:0,x:"Linee."},
{t:"mc",q:"Il riassunto predefinito di un numero nei Valori è…",o:["La somma","La media","Il conteggio","Il massimo"],a:0,x:"Somma."},
{t:"mc",q:"A che cosa serve la Legenda?",o:["A una seconda suddivisione, con colori diversi","A dare un titolo","A filtrare","A ordinare"],a:0,x:"Per esempio categoria dentro ogni città."},
{t:"bk",q:"Componi: quando usare le barre orizzontali",w:["quando i nomi","delle categorie","sono lunghi"],z2:["quando ci sono date","sempre"],x:"Si leggono meglio."},
{t:"mc",q:"Con la tabella Vendite, quanto mostra una scheda con la somma di Qty?",tbl:G_VEND,o:["19","8","394","17"],a:0,py:GPYD+"print(sum(r[4] for r in V))",x:"3+1+2+4+2+5+1+1."},
{t:"mc",q:"Qual è il visual più usato per confrontare categorie?",o:["Barre o colonne","Torta","Linea","Imbuto"],a:0,x:"Il più chiaro."},
{t:"mc",q:"Che cosa mostrano tabella e matrice?",o:["I valori precisi","Solo le tendenze","Un numero solo","Immagini"],a:0,x:"Per leggere i dettagli."}
],[
{t:"mc",q:"Con la tabella Vendite: grafico a colonne con City sull'asse e somma di Amount. Ordinando dal più alto, qual è la seconda colonna?",tbl:G_VEND,o:["Napoli","Milano","Roma","Nessuna"],a:0,py:GPYD+"from collections import Counter\nc=Counter()\nfor r in V:c[r[3]]+=r[5]\nprint(sorted(c,key=c.get,reverse=True)[1])",x:"Roma 219, Napoli 90, Milano 85."},
{t:"mc",q:"Un report mostra una torta con 15 prodotti. Che cosa proponi?",o:["Un grafico a barre ordinato","Una torta più grande","Una ciambella","Più colori"],a:0,x:"Le barre si confrontano meglio."},
{t:"or",q:"Metti in ordine: una pagina chiara per la direzione",w:["Schede con i numeri chiave in alto","Grafico a linee dell'andamento","Barre per il confronto tra città","Tabella con i dettagli in fondo"],x:"Dal generale al dettaglio."},
{t:"mc",q:"Vuoi le vendite per nome di prodotto, ma Vendite ha solo ProductKey. Che cosa serve?",tbl:G_VEND,o:["Collegare Vendite a una tabella Prodotti","Scrivere i nomi a mano","Usare una torta","Niente"],a:0,x:"Lo vedrai nel piano del modello: le tabelle si collegano."},
{t:"mc",q:"Che cosa succede se trascini City sia nell'Asse sia nella Legenda?",o:["Ogni barra ha un solo colore: la legenda non aggiunge niente","Errore","Il grafico si svuota","Somma due volte"],a:0,x:"La legenda serve per una seconda suddivisione diversa."},
{t:"mc",q:"Vuoi vedere vendite per città e, dentro ogni città, per anno. Quale visual?",m:1,o:["Matrice con City nelle righe e anno nelle colonne","Scheda","Torta","Linea con le città"],a:0,x:"Due dimensioni incrociate."},
{t:"mc",q:"Con la tabella Vendite, quale riassunto di Amount dà 49,25?",tbl:G_VEND,o:["Media","Somma","Conteggio","Massimo"],a:0,x:"394 / 8. I riassunti si cambiano dal menu del campo nei Valori."}
]);

/* ---------- Piano 4 · Crivello · filtri e slicer ---------- */
const B4=mkFloor(4,"Crivello","Filtri e slicer",AURELIA,
"Grandi crivelli d'oro setacciano la sabbia del fiume e lasciano solo le pepite. Qui si impara a far scegliere ai lettori i dati da vedere.",
mkBoss("Il Cercatore di Pepite","gboss4","«Io tengo solo l'oro e lascio la sabbia. Sai setacciare come me?»","«Ora setaccio a più livelli! Pagina, report, visual… chi filtra chi?»","«Hai trovato tutte le pepite. Passa.»","«Ti è rimasta solo sabbia in mano. Torna.»","Pepita del Cercatore"),
[
{h:"Il riquadro Filtri",say:"Al Crivello si sceglie che cosa resta.",p:["Il riquadro <b>Filtri</b> ha tre livelli: filtri <b>su questo visual</b> (valgono per un solo grafico), <b>su questa pagina</b> (per tutti i grafici della pagina), <b>su tutte le pagine</b> (per l'intero report).","Chi costruisce il report li imposta; chi legge può vederli e, se lasciati modificabili, cambiarli."]},
{h:"Gli slicer",say:"Il setaccio in mano al lettore.",p:["Uno <b>slicer</b> è un filtro messo sulla pagina come oggetto visivo: un elenco di caselle, un menu a tendina, un intervallo di date. Chi legge clicca e tutta la pagina si aggiorna.","È il modo più chiaro per dire al lettore: «puoi scegliere tu città, anno, categoria»."]},
{h:"Interazioni tra visual",say:"Un crivello che muove gli altri.",p:["Cliccare su un elemento di un grafico filtra (o evidenzia) gli altri grafici della pagina: è il <b>filtro incrociato</b> dei visual.","Con <b>Modifica interazioni</b> (scheda Formato) decidi, per ogni coppia di visual, se il clic filtra, evidenzia o non fa niente."]},
{h:"Filtri sui valori",say:"Tenere solo le pepite più grandi.",p:["Nel riquadro Filtri, oltre a scegliere valori da un elenco, puoi filtrare per condizione (Amount maggiore di 50) o tenere i <b>primi N</b>: i 5 prodotti più venduti.","Il filtro primi N è comodo per le classifiche, senza calcoli."]},
{h:"Più filtri insieme",say:"Setacci uno sopra l'altro.",p:["I filtri si sommano: se la pagina filtra l'anno 2025 e lo slicer sceglie Roma, i grafici mostrano Roma nel 2025.","Quando un numero sembra sbagliato, la prima cosa da controllare è quali filtri sono attivi: sul visual, sulla pagina, sul report, e gli slicer."]},
{h:"Errori tipici",say:"Il Cercatore trattiene la sabbia ai distratti.",p:["<b>Filtri nascosti</b> che il lettore non vede: numeri che non tornano.","<b>Troppi slicer</b>: la pagina diventa un pannello di controllo.","<b>Interazioni lasciate a caso</b>: una scheda del totale generale che cambia quando clicchi un grafico.","<b>Filtrare a livello di report</b> qualcosa che serviva solo a una pagina."]}
],[
{z:1,t:"mc",q:"Quali sono i tre livelli del riquadro Filtri?",o:["Visual, pagina, tutte le pagine","Riga, colonna, tabella","Desktop, Service, telefono","Anno, mese, giorno"],a:0,x:"Dal più stretto al più largo."},
{z:1,t:"mc",q:"Che cos'è uno slicer?",o:["Un filtro sulla pagina che il lettore usa cliccando","Un tipo di grafico a torta","Una formula","Una tabella"],a:0,x:"Filtro visibile."},
{z:1,t:"mc",q:"Che cosa fa il clic su una barra di un grafico, di solito?",o:["Filtra o evidenzia gli altri visual della pagina","Cancella la barra","Apre Power Query","Niente"],a:0,x:"Filtro incrociato."},
{z:1,t:"mc",q:"Dove si decide che un clic non deve filtrare un certo visual?",m:1,o:["Modifica interazioni","Recupera dati","Vista Modello","Power Query"],a:0,x:"Scheda Formato."},
{z:1,t:"mc",q:"Come si mostrano solo i 5 prodotti più venduti senza calcoli?",o:["Filtro primi N","Torta","Scheda","Slicer di date"],a:0,x:"Top N."},
{z:2,t:"fl",q:"Il filtro che vale solo per un grafico",c:'Filtri su questo ___',o:["visual","report","modello","server"],a:0,x:"Visual."},
{z:2,t:"fl",q:"Il comando per controllare chi filtra chi",c:'Modifica ___',o:["interazioni","query","relazioni","pagine"],a:0,x:"Interazioni."},
{z:2,t:"bk",q:"Componi: un filtro per condizione",w:["Amount","è maggiore di","50"],z2:["somma di","primi N"],x:"Filtro sui valori."},
{z:2,t:"fl",q:"Lo slicer adatto alle date",c:'Uno slicer a ___',o:["intervallo","torta","scheda","matrice"],a:0,x:"Intervallo di date."},
{z:2,t:"or",q:"Metti in ordine: aggiungere uno slicer per città",w:["Scegliere il visual Filtro dei dati (slicer)","Trascinare City nel campo","Scegliere lo stile elenco o menu a tendina","Posizionarlo in alto nella pagina"],x:"Visibile e comodo."},
{z:3,t:"mc",q:"Con la tabella Vendite, la pagina filtra l'anno 2025 e lo slicer sceglie Roma. Che cosa mostra la scheda con la somma di Amount?",tbl:G_VEND,o:["174","219","279","45"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[3]=='Roma' and r[1][:4]=='2025'))",x:"I filtri si sommano: 24 + 60 + 90."},
{z:3,t:"mc",q:"Con la tabella Vendite, un filtro sul visual tiene Amount maggiore di 50. Quante righe restano?",tbl:G_VEND,o:["3","4","5","2"],a:0,py:GPYD+"print(sum(1 for r in V if r[5]>50))",x:"60, 60 e 90."},
{z:3,t:"mc",q:"La scheda del totale generale cambia quando clicchi una città sul grafico. Vuoi che resti fissa. Che cosa fai?",o:["In Modifica interazioni imposti Nessuno tra il grafico e la scheda","Togli lo slicer","Cancelli il grafico","Pubblichi il report"],a:0,x:"Interazione disattivata."},
{z:3,t:"mc",q:"Un utente dice che il totale non torna con il gestionale. Primo controllo?",o:["Quali filtri sono attivi su visual, pagina, report e slicer","Il colore del grafico","La versione di Windows","Il titolo"],a:0,x:"I filtri nascosti sono il primo sospetto."},
{z:3,t:"mc",q:"Hai messo un filtro anno 2025 «su tutte le pagine», ma la pagina dell'andamento pluriennale ora mostra un solo anno. Errore?",o:["Il filtro andava messo solo sulle pagine che servivano","Il grafico a linee è sbagliato","Manca uno slicer","Nessuno"],a:0,x:"Il livello del filtro conta."}
],[
{t:"fl",q:"Completa",c:'Un filtro su tutte le ___',o:["pagine","righe","tabelle","colonne"],a:0,x:"Vale per l'intero report."},
{t:"mc",q:"I filtri attivi su pagina e slicer…",o:["Si sommano","Si annullano","Vale solo l'ultimo","Danno errore"],a:0,x:"Valgono entrambi."},
{t:"mc",q:"Chi usa gli slicer?",o:["Il lettore del report","Solo chi costruisce","Solo il Service","Nessuno"],a:0,x:"Per esplorare da solo."},
{t:"bk",q:"Componi: le scelte di un'interazione",w:["Filtra,","Evidenzia,","Nessuno"],z2:["Cancella,","Somma,"],x:"Tre possibilità."},
{t:"mc",q:"Con la tabella Vendite, uno slicer sceglie Napoli. Quante righe considera il report?",tbl:G_VEND,o:["2","3","1","8"],a:0,py:GPYD+"print(sum(1 for r in V if r[3]=='Napoli'))",x:"104 e 107."},
{t:"mc",q:"Perché troppi slicer sono un problema?",o:["La pagina diventa confusa e i filtri difficili da seguire","Sono lenti da pubblicare","Power BI ne vieta più di due","Non lo sono"],a:0,x:"Pochi, quelli che servono."},
{t:"mc",q:"Che cosa evidenzia l'interazione Evidenzia?",o:["La parte del valore che riguarda la selezione, lasciando visibile il resto","Il titolo","Solo i colori","Niente"],a:0,x:"Il resto resta in trasparenza."}
],[
{t:"mc",q:"Con la tabella Vendite: filtro di pagina City = Roma, filtro sul visual Qty ≥ 2. Somma di Amount nel visual?",tbl:G_VEND,o:["174","219","84","90"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[3]=='Roma' and r[4]>=2))",x:"101 (3), 103 (2), 105 (2): 24 + 60 + 90."},
{t:"mc",q:"Con la tabella Vendite, filtro primi 2 città per somma di Amount. Quali restano?",tbl:G_VEND,o:["Roma e Napoli","Roma e Milano","Milano e Napoli","Solo Roma"],a:0,py:GPYD+"from collections import Counter\nc=Counter()\nfor r in V:c[r[3]]+=r[5]\nprint(' e '.join(sorted(c,key=c.get,reverse=True)[:2]))",x:"219 e 90."},
{t:"or",q:"Metti in ordine: verificare un numero che non torna",w:["Guardare gli slicer della pagina","Aprire il riquadro Filtri","Controllare i filtri sul visual","Controllare i filtri su pagina e report","Confrontare con la fonte"],x:"Dal visibile al nascosto."},
{t:"mc",q:"Vuoi che lo slicer dell'anno valga su tre pagine diverse. Che cosa usi?",o:["La sincronizzazione degli slicer tra pagine","Tre filtri sul visual","Una torta","Niente: non si può"],a:0,x:"Sincronizza filtri dei dati, dalla scheda Visualizza."},
{t:"mc",q:"Uno slicer di Category e un grafico per City: clicchi Casa. Che cosa succede al grafico?",o:["Mostra le vendite per città dei soli prodotti Casa","Non cambia","Diventa vuoto","Mostra solo le categorie"],a:0,x:"Lo slicer filtra tutta la pagina."},
{t:"mc",q:"Un report per i manager di zona: ognuno deve poter scegliere la sua città. Soluzione più semplice in questa fase?",m:1,o:["Uno slicer per città ben visibile","Una pagina per città","Una torta","Un filtro nascosto"],a:0,x:"Più avanti vedrai anche come limitare i dati per utente."},
{t:"mc",q:"Con la tabella Vendite, slicer di date dal 2026-01-01 al 2026-12-31. Quanto vale la scheda con la somma di Amount?",tbl:G_VEND,o:["115","279","394","45"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[1][:4]=='2026'))",x:"40 + 30 + 45."}
]);

/* ---------- Piano 5 · Bazar · il primo report ---------- */
const B5=mkFloor(5,"Bazar","Il primo report",AURELIA,
"Un bazar affollato di tende colorate: i mercanti migliori sanno mostrare la merce in modo che il cliente trovi subito ciò che cerca. Qui si costruisce il primo report.",
mkBoss("Il Mercante del Bazar","gboss5","«Il mio banco è il più ordinato del bazar. Il tuo report saprà vendere le sue idee?»","«Ora il bazar si affolla! Mille clienti, mille domande!»","«Il tuo banco è il più visitato. L'isola è tua.»","«Nessuno si è fermato al tuo banco. Torna.»","Lampada del Bazar"),
[
{h:"Partire dalle domande",say:"Al Bazar si vende ciò che il cliente cerca.",p:["Un buon report non nasce dai dati, ma dalle <b>domande</b> di chi lo userà: «quanto abbiamo venduto?», «dove va meglio?», «come sta andando rispetto all'anno scorso?».","Ogni pagina risponde a poche domande collegate; ogni grafico a una domanda precisa."]},
{h:"La disposizione",say:"Il banco ordinato.",p:["Si legge da sinistra a destra e dall'alto in basso. In alto i <b>numeri chiave</b> (schede), al centro i grafici principali, in basso i dettagli (tabelle).","Allinea i visual a una griglia, lascia spazio tra loro, usa dimensioni coerenti: l'ordine fa sembrare affidabili anche i numeri."]},
{h:"Titoli e formati",say:"L'insegna del banco.",p:["Ogni visual ha un <b>titolo</b> che dice cosa mostra («Vendite per città, 2025»), non il nome tecnico del campo («Somma di Amount»).","Formatta i numeri: valuta con il simbolo €, migliaia separate, pochi decimali. Un numero leggibile è un numero usato."]},
{h:"Colori",say:"I tessuti del bazar.",p:["Usa pochi colori, sempre con lo stesso significato: un colore principale per i dati, uno per mettere in evidenza ciò che conta. Il <b>tema</b> del report (scheda Visualizza) li imposta per tutte le pagine.","Il rosso e il verde insieme sono difficili da distinguere per molte persone: non affidare a loro soli un'informazione importante."]},
{h:"Pagine e navigazione",say:"Le corsie del bazar.",p:["Dai alle pagine nomi chiari («Panoramica», «Prodotti», «Città»). Le schede delle pagine in basso sono la prima navigazione; più avanti vedrai anche pulsanti e altri modi per guidare il lettore.","Una pagina di <b>panoramica</b> con i numeri principali è il punto di partenza ideale."]},
{h:"Errori tipici",say:"Il Mercante perde clienti per i dettagli.",p:["<b>Titoli tecnici</b> come «Somma di Amount».","<b>Numeri non formattati</b>: 1234567,891.","<b>Pagine sovraffollate</b> e senza ordine.","<b>Colori a caso</b> che cambiano significato da un grafico all'altro."]}
],[
{z:1,t:"mc",q:"Da dove si parte per progettare un report?",o:["Dalle domande di chi lo userà","Dai colori","Dal numero di grafici","Dal tema"],a:0,x:"Le domande guidano tutto."},
{z:1,t:"mc",q:"Dove vanno di solito i numeri chiave in una pagina?",o:["In alto","In basso","Al centro piccoli","In un'altra pagina"],a:0,x:"Si legge dall'alto."},
{z:1,t:"mc",q:"Quale titolo è migliore per un grafico?",m:1,o:["Vendite per città, 2025","Somma di Amount per City","Grafico 1","Visual"],a:0,x:"Dice cosa mostra."},
{z:1,t:"mc",q:"Perché formattare i numeri come valuta e migliaia?",o:["Si leggono subito","È obbligatorio","Rende il file più leggero","Non serve"],a:0,x:"Leggibilità."},
{z:1,t:"mc",q:"Che cosa imposta il tema del report?",o:["I colori e gli stili di tutte le pagine","I dati","I filtri","Le relazioni"],a:0,x:"Coerenza grafica."},
{z:2,t:"fl",q:"La pagina con i numeri principali",c:'Pagina di ___',o:["panoramica","dettaglio","errore","backup"],a:0,x:"Il punto di partenza."},
{z:2,t:"fl",q:"Il visual dei numeri chiave",c:'Le ___ in alto',o:["schede","torte","mappe","linee"],a:0,x:"Schede."},
{z:2,t:"or",q:"Metti in ordine la pagina dall'alto in basso",w:["Schede con i totali","Grafico dell'andamento e confronto tra città","Tabella con i dettagli"],x:"Dal generale al particolare."},
{z:2,t:"bk",q:"Componi un buon titolo",w:["Vendite mensili,","Roma,","2025"],z2:["Somma di Amount","Visual 3"],x:"Cosa, dove, quando."},
{z:2,t:"fl",q:"Quanti colori principali conviene usare?",c:'___ colori, sempre con lo stesso significato',o:["Pochi","Molti","Venti","Tutti"],a:0,x:"Pochi."},
{z:3,t:"mc",q:"Il direttore chiede: «dove vendiamo di più?». Quale visual metti al centro?",o:["Barre per città ordinate dal valore più alto","Torta con le date","Tabella di tutte le righe","Una mappa senza valori"],a:0,x:"Il confronto ordinato risponde subito."},
{z:3,t:"mc",q:"In una pagina il verde indica crescita, in un'altra il verde indica la categoria Casa. Problema?",o:["Lo stesso colore cambia significato e confonde","Nessuno","Troppi pochi colori","I temi lo vietano"],a:0,x:"Un colore, un significato."},
{z:3,t:"mc",q:"Una scheda mostra 394,000000. Che cosa sistemi?",o:["Il formato: valuta, senza decimali inutili","Il dato","Il filtro","Il tipo di grafico"],a:0,x:"394 €."},
{z:3,t:"mc",q:"Un report ha le pagine «Pagina 1», «Pagina 2», «Pagina 3». Che cosa migliori?",o:["Nomi che dicono cosa contiene ogni pagina","Il numero di grafici","I colori","Niente"],a:0,x:"Panoramica, Prodotti, Città."},
{z:3,t:"mc",q:"Un'informazione importante è mostrata solo con rosso e verde. Rischio?",o:["Molte persone non distinguono bene questi colori","Nessuno","Il report è più lento","Il tema la cancella"],a:0,x:"Aggiungi etichette o forme."}
],[
{t:"fl",q:"Completa",c:'Si legge da sinistra a destra e dall\'___ in basso',o:["alto","interno","esterno","centro"],a:0,x:"Alto."},
{t:"mc",q:"Che cosa fa sembrare più affidabile un report?",o:["Ordine: visual allineati e spaziati","Tanti colori","Tanti grafici","Font diversi"],a:0,x:"L'ordine conta."},
{t:"mc",q:"Dove si imposta il tema?",o:["Scheda Visualizza","Power Query","Vista Modello","Service"],a:0,x:"Visualizza, Temi."},
{t:"bk",q:"Componi l'ordine della pagina",w:["numeri chiave,","grafici principali,","dettagli"],z2:["colori,","filtri nascosti,"],x:"Dall'alto in basso."},
{t:"mc",q:"Ogni grafico dovrebbe rispondere a…",o:["Una domanda precisa","Tutte le domande","Nessuna domanda","Due domande diverse"],a:0,x:"Una alla volta."},
{t:"mc",q:"Perché una pagina di panoramica?",o:["Dà subito il quadro generale e fa da punto di partenza","Serve per i dati grezzi","È obbligatoria","Non serve"],a:0,x:"Il primo colpo d'occhio."},
{t:"mc",q:"Il titolo «Somma di Amount per City» è…",o:["Un nome tecnico: meglio un titolo che spieghi","Perfetto","Obbligatorio","Un errore di dati"],a:0,x:"Scrivi per il lettore."}
],[
{t:"or",q:"Metti in ordine: costruire il primo report delle vendite",w:["Raccogliere le domande dei lettori","Preparare i dati in Power Query","Creare le schede dei numeri chiave","Aggiungere i grafici che rispondono alle domande","Sistemare titoli, formati e colori","Pubblicare e chiedere un parere"],x:"Il ciclo completo."},
{t:"mc",q:"Con la tabella Vendite, la scheda «Vendite totali» in formato valuta senza decimali mostra…",tbl:G_VEND,o:["394 €","394,00","3.940 €","49 €"],a:0,py:GPYD+"print(f'{sum(r[5] for r in V)} €')",x:"La somma di Amount, formattata."},
{t:"mc",q:"Il manager guarda il report sul telefono. Che cosa conviene preparare?",o:["Il layout per dispositivi mobili, con i visual principali","Un PDF","Più pagine","Nulla"],a:0,x:"Vista per dispositivi mobili, in Desktop."},
{t:"mc",q:"Un grafico ha l'asse che parte da 80 invece che da 0, e due barre da 85 e 90 sembrano una il doppio dell'altra. Problema?",o:["L'asse non da zero esagera le differenze nelle barre","Nessuno","Il colore","Il titolo"],a:0,x:"Le barre partono da zero."},
{t:"mc",q:"Due pagine mostrano la stessa cosa con grafici diversi. Che cosa fai?",o:["Ne tengo una sola, la più chiara","Le tengo entrambe","Ne aggiungo una terza","Cambio i colori"],a:0,x:"Meno è meglio."},
{t:"mc",q:"Che cosa chiedi ai lettori dopo la prima pubblicazione?",m:1,o:["Se il report risponde alle loro domande","Quale colore preferiscono","Quanti grafici vogliono","Niente"],a:0,x:"Un report migliora con l'uso."},
{t:"mc",q:"Ultima domanda dell'isola: qual è il compito di un report?",o:["Aiutare qualcuno a capire e decidere","Mostrare tutti i dati possibili","Essere colorato","Usare tutti i tipi di grafico"],a:0,x:"Dati al servizio delle decisioni."}
]);

PBFLOORS.push(B1,B2,B3,B4,B5);
