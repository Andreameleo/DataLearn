/* DataLeveling · Regno d'Oro (Power BI) · Isola II · Power Query I (piani 6-10) */
const TOPAZIO={name:"Maestro Topazio",img:"gmaestro2"};
const G_RAW={n:"VenditeGrezze",c:["Data","Città","Prodotto","Importo"],r:[["15/01/2025"," roma","Tazza","24"],["20/01/2025","MILANO","Zaino","45"],["03/02/2025","Roma ","Lampada","n/d"],["","","",""],["10/02/2025","napoli","Borraccia","60"],["20/01/2025","MILANO","Zaino","45"]]};
const G_WIDE={n:"BudgetMesi",c:["City","Gen","Feb","Mar"],r:[["Roma",100,120,90],["Milano",80,70,110],["Napoli",60,65,50]]};

/* ---------- Piano 6 · Alambicco · l'editor di Power Query ---------- */
const B6=mkFloor(6,"Alambicco","L'editor di Power Query",TOPAZIO,
"Un laboratorio di alchimisti pieno di alambicchi: ogni passaggio distilla i dati e li rende più puri. Qui si entra in Power Query.",
mkBoss("L'Alchimista d'Ambra","gboss6","«Ogni goccia passa da un alambicco all'altro. Sai ripercorrere tutti i passaggi?»","«Rovescio l'ordine degli alambicchi! Che cosa esce adesso?»","«La tua distillazione è perfetta. Passa.»","«Hai mescolato tutto. Torna.»","Ampolla d'Ambra"),
[
{h:"Perché Power Query",say:"Sono Topazio. All'Alambicco i dati si purificano.",p:["Power Query è il motore di <b>preparazione dei dati</b> di Power BI (lo stesso che trovi in Excel e in Fabric). Ogni operazione che fai con i menu viene <b>registrata</b> come un passaggio.","Così la pulizia si ripete da sola a ogni aggiornamento: arriva un file nuovo con gli stessi problemi, e Power Query lo sistema allo stesso modo."]},
{h:"L'editor",say:"Il banco dell'alchimista.",p:["Si apre con <b>Trasforma dati</b>. A sinistra il riquadro <b>Query</b> (una per tabella), al centro l'<b>anteprima</b> dei dati, a destra le <b>Impostazioni query</b> con il nome della query e i <b>Passaggi applicati</b>.","In alto la barra multifunzione: schede Home, Trasforma, Aggiungi colonna, Visualizza."]},
{h:"Passaggi applicati",say:"La ricetta, passo dopo passo.",p:["Ogni azione (rimuovi colonna, cambia tipo, filtra) aggiunge un passaggio all'elenco. Cliccando un passaggio vedi i dati <b>com'erano a quel punto</b>.","Si possono rinominare, cancellare (la X) o modificare (l'ingranaggio). L'ordine conta: cancellare un passaggio a metà può rompere quelli successivi che lo usavano."]},
{h:"La barra della formula",say:"La formula segreta.",p:["Ogni passaggio è scritto nel linguaggio di Power Query, chiamato <b>M</b>; la barra della formula (da attivare in Visualizza) mostra il codice del passaggio selezionato, per esempio <code>Table.RemoveColumns(Origine, {\"Note\"})</code>.","All'inizio non serve scriverlo a mano: i menu lo generano per te. Leggerlo però aiuta a capire cosa succede."]},
{h:"La profilazione delle colonne",say:"Guardare il liquido controluce.",p:["In Visualizza puoi attivare <b>Qualità colonna</b> (percentuale di valori validi, errori, vuoti), <b>Distribuzione colonna</b> (valori distinti e univoci) e <b>Profilo colonna</b> (statistiche).","Attenzione: per impostazione la profilazione guarda solo le <b>prime 1000 righe</b>; dalla barra di stato in basso puoi passare all'intero set di dati."]},
{h:"Errori tipici",say:"L'Alchimista fa esplodere gli alambicchi dei distratti.",p:["<b>Cancellare un passaggio a metà</b> e rompere quelli dopo.","<b>Passaggi con nomi generici</b> («Colonna rimossa 3»): rinominali, così la ricetta si legge.","<b>Fidarsi della profilazione</b> sulle prime 1000 righe per dati grandi.","<b>Fare le cose a mano</b> fuori da Power Query: non si ripetono all'aggiornamento."]}
],[
{z:1,t:"mc",q:"Come si apre l'editor di Power Query?",o:["Con Trasforma dati","Con Pubblica","Con Nuova pagina","Con Recupera dati e Carica"],a:0,x:"Trasforma dati."},
{z:1,t:"mc",q:"Che cosa registra Power Query?",o:["Ogni operazione come un passaggio","Solo l'ultima operazione","I clic sul report","Niente"],a:0,x:"Passaggi applicati."},
{z:1,t:"mc",q:"Perché la registrazione dei passaggi è preziosa?",o:["La pulizia si ripete da sola a ogni aggiornamento","Rende il file più piccolo","Colora i dati","Non lo è"],a:0,x:"Automazione."},
{z:1,t:"mc",q:"Come si chiama il linguaggio di Power Query?",m:1,o:["M","DAX","SQL","Python"],a:0,x:"M."},
{z:1,t:"mc",q:"Quante righe guarda la profilazione per impostazione?",o:["Le prime 1000","Tutte","Le prime 100","Le ultime 1000"],a:0,x:"Si può cambiare dalla barra di stato."},
{z:2,t:"fl",q:"L'elenco a destra con la ricetta",c:'Passaggi ___',o:["applicati","salvati","pubblicati","nascosti"],a:0,x:"Passaggi applicati."},
{z:2,t:"fl",q:"La percentuale di valori validi, errori e vuoti",c:'___ colonna',o:["Qualità","Profilo","Tipo","Nome"],a:0,x:"Qualità colonna."},
{z:2,t:"bk",q:"Componi le tre zone dell'editor",w:["Query a sinistra,","anteprima al centro,","passaggi a destra"],z2:["grafici in alto,","DAX in basso,"],x:"Il banco dell'alchimista."},
{z:2,t:"fl",q:"La scheda per attivare la barra della formula",c:'Scheda ___',o:["Visualizza","Home","Inserisci","Modello"],a:0,x:"Visualizza."},
{z:2,t:"or",q:"Metti in ordine: correggere un passaggio vecchio",w:["Cliccare il passaggio nell'elenco","Guardare i dati a quel punto","Aprire l'ingranaggio del passaggio","Cambiare l'impostazione","Controllare che i passaggi dopo funzionino ancora"],x:"I passaggi dopo dipendono da quelli prima."},
{z:3,t:"mc",q:"Hai cancellato il passaggio «Intestazioni alzate». Il passaggio dopo cerca la colonna «Importo» e dà errore. Perché?",o:["Senza quel passaggio le colonne si chiamano Column1, Column2…","Power Query è guasto","Importo è stato cancellato dalla fonte","Nessun motivo"],a:0,x:"I passaggi dopo usavano i nomi creati da quello cancellato."},
{z:3,t:"mc",q:"La qualità colonna dice 100% valida, ma all'aggiornamento compaiono errori. Spiegazione probabile?",o:["La profilazione guardava solo le prime 1000 righe","Power BI sbaglia sempre","Il file è vuoto","Nessuna"],a:0,x:"Passa alla profilazione sull'intero set di dati."},
{z:3,t:"mc",q:"Hai corretto a mano dei valori nella vista Tabella di Desktop. Che cosa succede al prossimo aggiornamento?",o:["Non si può: in modalità Importa la vista Tabella non si modifica a mano; le correzioni vanno in Power Query","Le correzioni restano","Il report si cancella","Power BI chiede conferma"],a:0,x:"I dati si correggono nei passaggi."},
{z:3,t:"mc",q:"Dove vedi quanti valori distinti ha una colonna?",o:["Distribuzione colonna","Qualità colonna","Barra della formula","Riquadro Query"],a:0,x:"Distinti e univoci."},
{z:3,t:"mc",q:"Un passaggio si chiama «Colonne rimosse 4». Che cosa conviene?",o:["Rinominarlo con cosa fa, per esempio «Tolte colonne note»","Lasciarlo","Cancellarlo","Duplicarlo"],a:0,x:"La ricetta deve essere leggibile."}
],[
{t:"fl",q:"Completa",c:'Impostazioni ___ (a destra)',o:["query","report","modello","pagina"],a:0,x:"Impostazioni query."},
{t:"mc",q:"Che cosa vedi cliccando un passaggio intermedio?",o:["I dati com'erano a quel punto","Il report","Il codice DAX","Niente"],a:0,x:"Una macchina del tempo."},
{t:"mc",q:"Che cosa genera i passaggi in M?",o:["I menu dell'editor","Solo chi scrive codice","Il Service","Excel"],a:0,x:"Non serve scrivere M a mano all'inizio."},
{t:"bk",q:"Componi: le tre opzioni di profilazione",w:["Qualità,","Distribuzione,","Profilo"],z2:["Colore,","Tema,"],x:"Scheda Visualizza."},
{t:"mc",q:"Dove si trova Power Query oltre che in Power BI?",o:["In Excel e in Fabric","Solo in Power BI","In Word","Da nessuna parte"],a:0,x:"Lo stesso motore."},
{t:"mc",q:"Che cosa significa l'icona dell'ingranaggio accanto a un passaggio?",o:["Si possono modificare le sue impostazioni","Il passaggio ha un errore","Il passaggio è nascosto","Va cancellato"],a:0,x:"Modifica."},
{t:"mc",q:"Ogni query di solito diventa…",o:["Una tabella del modello","Una pagina","Un grafico","Un file"],a:0,x:"Una tabella."}
],[
{t:"mc",q:"Un collega ti passa un report in cui le città sono state corrette in Excel prima di ogni caricamento. Che cosa proponi?",o:["Fare la correzione in Power Query, così si ripete da sola","Continuare in Excel","Correggere nel report","Niente"],a:0,x:"Automatizzare la pulizia."},
{t:"or",q:"Metti in ordine: una prima ricetta di pulizia",w:["Origine","Intestazioni alzate","Tipo modificato","Colonne rimosse","Righe filtrate"],x:"L'ordine tipico."},
{t:"mc",q:"Sposti il passaggio «Colonne rimosse» prima di «Intestazioni alzate». Che cosa rischi?",o:["Il passaggio cerca nomi di colonna che ancora non esistono","Niente","Più velocità","Il file si cancella"],a:0,x:"L'ordine dei passaggi conta."},
{t:"mc",q:"Che cosa mostra la barra della formula per un passaggio che rimuove la colonna Note?",o:['Table.RemoveColumns(Origine, {"Note"})',"DELETE COLUMN Note","SUM(Note)","Note = null"],a:0,x:"Codice M generato dai menu."},
{t:"mc",q:"La distribuzione colonna di OrderID dice 1000 distinti, 990 univoci. Che cosa significa?",o:["Alcuni OrderID compaiono più volte: possibili doppioni","Tutto in ordine","Mancano 10 colonne","Errore di Power BI"],a:0,x:"Univoci = valori che compaiono una volta sola."},
{t:"mc",q:"Perché conviene guardare i dati prima di cominciare a pulire?",m:1,o:["Per capire quali problemi ci sono davvero","Per perdere tempo","Non serve","Per cambiare tema"],a:0,x:"Profilazione prima di tutto."},
{t:"mc",q:"Un file nuovo arriva ogni giorno con gli stessi problemi. Che cosa fai ogni giorno con Power Query, una volta costruita la ricetta?",o:["Solo aggiorni","Rifai tutti i passaggi","Correggi a mano","Ricrei il report"],a:0,x:"La ricetta si riapplica."}
]);

/* ---------- Piano 7 · Zecca · i tipi di dati ---------- */
const B7=mkFloor(7,"Zecca","I tipi di dati",TOPAZIO,
"La zecca del regno, dove ogni moneta deve avere il conio giusto. Qui si impara a dare il tipo corretto a ogni colonna.",
mkBoss("Il Maestro di Conio","gboss7","«Una moneta col conio sbagliato non vale niente. Sai riconoscere il valore di ogni colonna?»","«Ora mescolo i conii! Date americane, numeri di testo, decimali con la virgola!»","«Ogni moneta ha il suo conio. Passa.»","«Hai coniato monete false. Torna.»","Conio d'Oro"),
[
{h:"Perché i tipi contano",say:"Alla Zecca ogni moneta ha il suo conio.",p:["Ogni colonna in Power Query ha un <b>tipo</b>, indicato da un'icona nell'intestazione. Il tipo decide cosa puoi fare: sommare i numeri, raggruppare le date per mese, confrontare testi.","Un importo letto come testo non si somma; una data letta come testo non si ordina per giorno."]},
{h:"I tipi principali",say:"I conii del regno.",p:["<b>Testo</b> (ABC), <b>Numero intero</b> (123), <b>Numero decimale</b> (1.2), <b>Numero decimale fisso</b> (per gli importi, 4 decimali esatti), <b>Data</b>, <b>Data/ora</b>, <b>Ora</b>, <b>Vero/Falso</b>.","L'icona <b>ABC123</b> indica un tipo non ancora deciso (qualsiasi): da evitare nelle tabelle finali."]},
{h:"Il rilevamento automatico",say:"Il conio automatico non è infallibile.",p:["Power Query prova a indovinare i tipi e aggiunge un passaggio <b>Tipo modificato</b>. Spesso indovina, ma va controllato: un codice postale come 00100 diventa il numero 100, un codice prodotto 0042 perde gli zeri.","I codici si tengono come <b>testo</b>, anche se contengono solo cifre: non si sommano."]},
{h:"Le impostazioni locali",say:"Monete di paesi diversi.",p:["«03/02/2025» è il 3 febbraio in Italia e il 2 marzo negli Stati Uniti; «1.234» è mille duecentotrentaquattro in Italia e uno virgola qualcosa in inglese.","Con <b>Modifica tipo → Usando impostazioni locali</b> dici a Power Query in che formato è scritta la colonna (per esempio Italiano)."]},
{h:"Gli errori di conversione",say:"Le monete che non passano il conio.",p:["Se un valore non si converte (\"n/d\" in una colonna numerica), la cella diventa <b>Error</b>. La qualità colonna li conta.","Puoi <b>Rimuovere gli errori</b> (toglie le righe) o <b>Sostituire gli errori</b> con un valore, per esempio null. Prima però chiediti se l'errore nasconde un problema della fonte."]},
{h:"Errori tipici",say:"Il Maestro di Conio punisce i falsari.",p:["<b>Codici come numeri</b>: zeri iniziali persi.","<b>Date con il formato del paese sbagliato</b>: giorni e mesi scambiati, senza errori visibili.","<b>Tipo qualsiasi (ABC123)</b> lasciato nelle tabelle.","<b>Togliere le righe con errori</b> senza capire perché sono sbagliate."]}
],[
{z:1,t:"mc",q:"Che icona ha il tipo Testo?",o:["ABC","123","1.2","ABC123"],a:0,x:"ABC."},
{z:1,t:"mc",q:"Che cosa indica l'icona ABC123?",o:["Tipo non ancora deciso","Testo","Numero","Data"],a:0,x:"Qualsiasi: da evitare."},
{z:1,t:"mc",q:"Quale tipo per un codice postale come 00100?",m:1,o:["Testo","Numero intero","Numero decimale","Data"],a:0,x:"Altrimenti perde gli zeri."},
{z:1,t:"mc",q:"Che cosa succede a un valore che non si converte nel tipo scelto?",o:["La cella diventa Error","Diventa zero","Viene cancellata la colonna","Niente"],a:0,x:"Errore di conversione."},
{z:1,t:"mc",q:"Quale tipo è pensato per gli importi in valuta?",o:["Numero decimale fisso","Testo","Vero/Falso","Ora"],a:0,x:"Decimali esatti."},
{z:2,t:"fl",q:"Il passaggio aggiunto dal rilevamento automatico",c:'Tipo ___',o:["modificato","rilevato","salvato","finale"],a:0,x:"Tipo modificato."},
{z:2,t:"fl",q:"Date italiane in una colonna testo",c:'Modifica tipo → Usando ___ locali',o:["impostazioni","formule","date","lingue"],a:0,x:"Impostazioni locali."},
{z:2,t:"bk",q:"Componi: che cosa fare con gli errori",w:["Rimuovi errori","oppure","Sostituisci errori"],z2:["Ignora per sempre","Trasforma in testo"],x:"Le due opzioni."},
{z:2,t:"fl",q:"Il tipo con una data e un'ora",c:'Data/___',o:["ora","giorno","anno","testo"],a:0,x:"Data/ora."},
{z:2,t:"or",q:"Metti in ordine: sistemare i tipi di VenditeGrezze",w:["Data: Data, con impostazioni locali Italiano","Città: Testo","Prodotto: Testo","Importo: Numero decimale fisso"],x:"Un tipo per colonna."},
{z:3,t:"mc",q:"«03/02/2025» letto con impostazioni americane diventa…",o:["2 marzo 2025","3 febbraio 2025","Errore","3 marzo 2025"],a:0,x:"Mese prima del giorno."},
{z:3,t:"mc",q:"In VenditeGrezze, quante celle di Importo diventano Error convertendo in numero (le righe vuote diventano null)?",tbl:G_RAW,o:["1","2","0","6"],a:0,x:"Solo «n/d». Le celle vuote diventano null, non errori."},
{z:3,t:"mc",q:"Il codice prodotto «0042» diventa 42. Che cosa è successo?",o:["La colonna è stata convertita in numero","Power Query ha un errore","Il file era sbagliato","Niente"],a:0,x:"Rimettila come testo."},
{z:3,t:"mc",q:"Una colonna di importi è di tipo Testo. Che cosa succede trascinandola nei Valori di un grafico?",o:["Non si somma: viene contata","Si somma comunque","Diventa una data","Errore di pubblicazione"],a:0,x:"Il tipo decide le operazioni."},
{z:3,t:"mc",q:"«1.234» con impostazioni locali inglesi diventa…",o:["1,234 (uno virgola due tre quattro)","1234","Errore","1234000"],a:0,x:"In inglese il punto è il separatore decimale."}
],[
{t:"fl",q:"Completa",c:'Il tipo ___/Falso',o:["Vero","Sì","Uno","Testo"],a:0,x:"Vero/Falso."},
{t:"mc",q:"Che icona ha il Numero intero?",o:["123","1.2","ABC","$"],a:0,x:"123."},
{t:"mc",q:"Dove si vede il tipo di una colonna in Power Query?",o:["Nell'icona dell'intestazione","Nel titolo del report","Nel Service","In DAX"],a:0,x:"L'icona."},
{t:"bk",q:"Componi: i codici vanno tenuti come",w:["testo,","perché","non si sommano"],z2:["numero,","data,"],x:"Anche se sono cifre."},
{t:"mc",q:"Il rilevamento automatico dei tipi è…",o:["Utile ma da controllare","Sempre perfetto","Sempre sbagliato","Disattivabile solo nel Service"],a:0,x:"Controlla sempre."},
{t:"mc",q:"Che cosa conta Qualità colonna?",o:["Valori validi, errori e vuoti","I distinti","La somma","Il tipo"],a:0,x:"Qualità."},
{t:"mc",q:"Perché le date devono avere il tipo Data?",o:["Per ordinarle e raggrupparle per mese e anno","Per colorarle","Per sommarle","Non serve"],a:0,x:"Il tempo funziona solo con le date."}
],[
{t:"mc",q:"Due file arrivano uno con date italiane e uno con date americane, nella stessa query. Che cosa fai?",o:["Converto ciascun file con le sue impostazioni locali prima di unirli","Uso le impostazioni del mio computer","Le lascio testo","Tolgo le date"],a:0,x:"Ogni fonte con il suo formato."},
{t:"mc",q:"Sostituisci gli errori di Importo con 0. Rischio?",o:["Gli importi sconosciuti diventano zero e falsano medie e totali","Nessuno","Il report è più lento","La colonna diventa testo"],a:0,x:"Meglio null, e capire la causa."},
{t:"or",q:"Metti in ordine: gestire gli errori di conversione",w:["Convertire la colonna nel tipo giusto","Guardare Qualità colonna","Ispezionare le righe con errore","Correggere la causa o sostituire con null"],x:"Prima capire, poi correggere."},
{t:"mc",q:"La colonna data ha l'icona Data/ora ma tutte le ore sono 00:00. Che cosa conviene?",o:["Convertirla in Data","Lasciarla","Convertirla in testo","Sommarla"],a:0,x:"Un tipo più semplice e un modello più leggero."},
{t:"mc",q:"Una data «31/12/2025» letta con impostazioni americane dà…",o:["Error: non esiste il mese 31","31 dicembre 2025","12 dicembre 2025","1 gennaio 2026"],a:0,x:"Almeno qui l'errore è visibile; con 03/02 no."},
{t:"mc",q:"Perché è più pericoloso «03/02/2025» di «31/12/2025» con il formato sbagliato?",m:1,o:["Si converte senza errori ma con la data sbagliata","Dà più errori","È più lento","Non è più pericoloso"],a:0,x:"L'errore silenzioso è il peggiore."},
{t:"mc",q:"Il tipo Numero decimale per gli importi dà a volte 0,30000000000000004. Quale tipo evita il problema?",o:["Numero decimale fisso","Testo","Numero intero","Data"],a:0,x:"Decimali esatti per la valuta."}
]);

/* ---------- Piano 8 · Vaglio · pulire i dati ---------- */
const B8=mkFloor(8,"Vaglio","Pulire righe e testi",TOPAZIO,
"Un'aia dorata dove il grano viene vagliato dalla pula al vento del deserto. Qui si impara a togliere lo sporco dai dati.",
mkBoss("Lo Spirito della Pula","gboss8","«Sono la polvere nei tuoi dati: spazi, doppioni, righe vuote. Credi di potermi soffiare via?»","«Mi moltiplico! Maiuscole, spazi, righe fantasma ovunque!»","«Il tuo grano è pulito. Passa.»","«La pula ti ha coperto. Torna.»","Vaglio Dorato"),
[
{h:"Righe da togliere",say:"Al Vaglio si separa il grano dalla pula.",p:["Nella scheda Home, <b>Rimuovi righe</b> toglie le prime N righe (titoli sopra la tabella), le righe vuote, i <b>duplicati</b> (sulle colonne selezionate) o le righe con errori.","Con la freccia nell'intestazione di una colonna filtri le righe, come in Excel: il filtro diventa un passaggio."]},
{h:"Intestazioni",say:"Mettere l'etichetta ai sacchi.",p:["Se i nomi delle colonne sono finiti nella prima riga di dati, <b>Usa la prima riga come intestazione</b> li riporta su (passaggio «Intestazioni alzate»).","Rinomina le colonne con nomi chiari e coerenti: sono i nomi che vedrai nei campi del report."]},
{h:"Testi puliti",say:"Il grano senza polvere.",p:["Nella scheda Trasforma, <b>Formato</b>: <b>Taglia</b> toglie gli spazi all'inizio e alla fine, <b>Pulisci</b> toglie i caratteri non stampabili, <b>Lettere minuscole</b>/<b>maiuscole</b>, <b>Iniziali maiuscole</b>.","Senza pulizia, «Roma», « roma» e «ROMA » sono tre città diverse."]},
{h:"Sostituire e dividere",say:"Separare i chicchi attaccati.",p:["<b>Sostituisci valori</b> cambia un valore con un altro in tutta la colonna (genera <code>Table.ReplaceValue</code>).","<b>Dividi colonna</b> per delimitatore separa testi come «Rossi, Anna» in due colonne; per numero di caratteri taglia codici a lunghezza fissa."]},
{h:"Riempi",say:"I sacchi senza etichetta.",p:["Nei file fatti a mano spesso un valore compare solo nella prima riga di un gruppo, e sotto le celle sono vuote. <b>Riempi → Verso il basso</b> copia il valore nelle celle vuote sotto, fino al valore successivo."],tbl:{c:["Region","Store"],r:[["Nord","Milano"],["null","Torino"],["Sud","Napoli"],["null","Bari"]]}},
{h:"Errori tipici",say:"Lo Spirito della Pula si nasconde nei dettagli.",p:["<b>Togliere i duplicati</b> su tutte le colonne quando la chiave era una sola, o il contrario.","<b>Dimenticare Taglia</b> prima di confrontare testi.","<b>Sostituire valori parziali</b> senza accorgersene: «Ro» dentro «Roma».","<b>Filtrare valori</b> scelti dall'elenco a mano: se domani arriva una città nuova, il filtro la esclude."]}
],[
{z:1,t:"mc",q:"Che cosa fa Taglia?",o:["Toglie gli spazi all'inizio e alla fine","Taglia la colonna a metà","Toglie le righe vuote","Accorcia i numeri"],a:0,x:"Trim."},
{z:1,t:"mc",q:"Che cosa fa Usa la prima riga come intestazione?",o:["Trasforma la prima riga nei nomi delle colonne","Cancella la prima riga","Ordina","Duplica la riga"],a:0,x:"Intestazioni alzate."},
{z:1,t:"mc",q:"A che cosa serve Riempi verso il basso?",m:1,o:["Copiare un valore nelle celle vuote sotto di lui","Ordinare","Togliere i vuoti","Sommare"],a:0,x:"Per i file con valori solo nella prima riga del gruppo."},
{z:1,t:"mc",q:"Dove si trova Rimuovi righe?",o:["Nella scheda Home","Nel report","Nel Service","Nella vista Modello"],a:0,x:"Home."},
{z:1,t:"mc",q:"Che cosa fa Dividi colonna per delimitatore?",o:["Separa un testo in più colonne usando un carattere","Divide i numeri","Divide la tabella in due","Cancella la colonna"],a:0,x:"Per esempio la virgola."},
{z:2,t:"fl",q:"La funzione M generata da Sostituisci valori",c:'Table.___',o:["ReplaceValue","Substitute","Change","SetValue"],a:0,x:"Table.ReplaceValue."},
{z:2,t:"fl",q:"Roma, roma e ROMA diventano uguali con",c:'Taglia, poi ___ maiuscole',o:["Iniziali","Tutte","Nessuna","Prime"],a:0,x:"Iniziali maiuscole."},
{z:2,t:"bk",q:"Componi: le righe che Rimuovi righe può togliere",w:["prime N,","vuote,","duplicate,","con errori"],z2:["colorate,","pubblicate,"],x:"Le opzioni principali."},
{z:2,t:"fl",q:"Dividere «Rossi, Anna» in cognome e nome",c:'Dividi colonna per ___',o:["delimitatore","numero","data","tipo"],a:0,x:"La virgola."},
{z:2,t:"or",q:"Metti in ordine: pulire la colonna Città di VenditeGrezze",w:["Taglia","Iniziali maiuscole","Controllare i valori distinti","Rimuovere le righe vuote"],x:"Spazi, maiuscole, verifica."},
{z:3,t:"mc",q:"In VenditeGrezze, dopo Taglia e Iniziali maiuscole sulla città (righe vuote escluse), quante città distinte restano?",tbl:G_RAW,o:["3","5","4","6"],a:0,py:"r=[' roma','MILANO','Roma ','napoli','MILANO'];print(len({x.strip().title() for x in r}))",x:"Roma, Milano, Napoli."},
{z:3,t:"mc",q:"In VenditeGrezze, quante righe restano dopo Rimuovi righe vuote e Rimuovi duplicati (su tutte le colonne)?",tbl:G_RAW,o:["4","5","6","3"],a:0,x:"Via la riga vuota e il secondo 20/01 Milano Zaino."},
{z:3,t:"mc",q:"Hai rimosso i duplicati sulla sola colonna Città. Che cosa è successo?",o:["Resta un solo ordine per città: hai perso righe vere","Niente di grave","Sono spariti solo i doppioni veri","Errore"],a:0,x:"I duplicati si cercano sulla chiave giusta."},
{z:3,t:"mc",q:"Sostituisci «Ro» con «Roma» nella colonna Città. Che cosa succede a «Roma»?",o:["Diventa «Romama»: la sostituzione era su parte del testo","Resta Roma","Diventa vuota","Errore"],a:0,x:"Usa l'opzione per la corrispondenza dell'intero contenuto della cella."},
{z:3,t:"mc",q:"Con Riempi verso il basso sulla colonna Region della tabella d'esempio, che regione ha Bari?",o:["Sud","Nord","null","Bari"],a:0,x:"Il valore sopra più vicino."}
],[
{t:"fl",q:"Completa",c:'Riempi → Verso il ___',o:["basso","alto","lato","fondo"],a:0,x:"Basso."},
{t:"mc",q:"Che cosa toglie Pulisci?",o:["I caratteri non stampabili","Gli spazi","I duplicati","Le colonne"],a:0,x:"Caratteri invisibili."},
{t:"mc",q:"Il filtro dalla freccia dell'intestazione diventa…",o:["Un passaggio","Un grafico","Uno slicer","Una relazione"],a:0,x:"Come tutto in Power Query."},
{t:"bk",q:"Componi: rinomina con nomi",w:["chiari","e","coerenti"],z2:["casuali","lunghissimi"],x:"Sono i nomi del report."},
{t:"mc",q:"Perché i testi vanno puliti prima di raggruppare?",o:["Altrimenti varianti dello stesso valore diventano gruppi diversi","Per velocità","Per i colori","Non serve"],a:0,x:"Roma e roma."},
{t:"mc",q:"Rimuovi prime righe serve quando…",o:["Il file ha titoli o note sopra la tabella","Ci sono doppioni","Le date sono sbagliate","Mai"],a:0,x:"File esportati da gestionali."},
{t:"mc",q:"In VenditeGrezze, quante righe vuote ci sono?",tbl:G_RAW,o:["1","0","2","3"],a:0,x:"La quarta."}
],[
{t:"mc",q:"Filtri la colonna Città scegliendo a mano Roma, Milano e Napoli. Domani arriva Bari. Che cosa succede?",o:["Bari viene esclusa senza avvisi","Bari viene inclusa","Errore","Il filtro si cancella"],a:0,x:"Meglio filtrare ciò che vuoi escludere, o con una condizione."},
{t:"or",q:"Metti in ordine: un file Excel fatto a mano",w:["Rimuovere le prime righe con il titolo","Usare la prima riga come intestazione","Riempire verso il basso la colonna Regione","Taglia e iniziali maiuscole sui testi","Rimuovere le righe vuote"],x:"Dalla struttura al contenuto."},
{t:"mc",q:"La colonna «Cliente» contiene «Rossi, Anna». Dividi per virgola. Che cosa resta all'inizio della seconda colonna?",o:["Uno spazio: « Anna», da togliere con Taglia","Niente","La virgola","Rossi"],a:0,x:"Dopo la virgola c'era uno spazio."},
{t:"mc",q:"Doppioni: gli ordini hanno OrderID ripetuti con date di aggiornamento diverse. Rimuovi duplicati su OrderID. Quale riga resta?",o:["La prima che compare: conviene ordinare prima per data decrescente","Sempre la più recente","Una a caso tra tutte","Nessuna"],a:0,x:"Rimuovi duplicati tiene la prima occorrenza."},
{t:"mc",q:"Che cosa serve per togliere i trattini dai codici «AB-12-CD»?",o:["Sostituisci valori «-» con niente","Dividi colonna","Taglia","Riempi"],a:0,x:"Una sostituzione."},
{t:"mc",q:"Hai pulito tutto, ma alcuni nomi sembrano uguali e restano distinti. Causa probabile?",m:1,o:["Caratteri invisibili: serve Pulisci","Power Query sbaglia","Sono davvero diversi","Il tipo"],a:0,x:"Spazi non interrompibili e simili."},
{t:"mc",q:"Ultima domanda del Vaglio: dove si fa la pulizia dei dati?",o:["In Power Query, una volta, ripetuta a ogni aggiornamento","Nel report","Nel Service","Nella fonte a mano ogni giorno"],a:0,x:"La ricetta lavora per te."}
]);

/* ---------- Piano 9 · Intaglio · colonne personalizzate e condizionali ---------- */
const B9=mkFloor(9,"Intaglio","Colonne personalizzate e condizionali",TOPAZIO,
"La bottega degli intagliatori d'avorio e d'oro, dove ogni pezzo grezzo diventa un oggetto nuovo. Qui si impara a creare colonne nuove.",
mkBoss("L'Intagliatore Cieco","gboss9","«Non vedo il legno, ma so cosa diventerà. Sai immaginare la colonna che ancora non esiste?»","«Intaglio regole su regole! Se, altrimenti, altrimenti ancora!»","«Il tuo intaglio è perfetto. Passa.»","«Ti è scivolato lo scalpello. Torna.»","Scalpello d'Oro"),
[
{h:"Aggiungi colonna",say:"All'Intaglio si crea dal grezzo.",p:["La scheda <b>Aggiungi colonna</b> crea colonne nuove a partire da quelle esistenti, senza toccare le originali. È il posto giusto per prezzi con IVA, fasce, codici composti, anno estratto da una data."]},
{h:"Colonna personalizzata",say:"Lo scalpello libero.",p:["<b>Colonna personalizzata</b> apre una finestra con un nome e una <b>formula</b> in linguaggio M. Le colonne si scrivono tra parentesi quadre: <code>[Qty] * [Price]</code>.","Il testo si unisce con <code>&amp;</code>: <code>[City] &amp; \" - \" &amp; [Product]</code>. Per unire un numero a un testo va convertito: <code>Text.From([Qty])</code>."],code:'// nome: Totale\n[Qty] * [Price]\n\n// nome: Etichetta\n[City] & " - " & [Product]'},
{h:"Le condizioni in M",say:"Se il legno è duro…",p:["Nelle formule si scrivono condizioni con <code>if … then … else</code>, tutto in minuscolo. Le condizioni si combinano con <code>and</code>, <code>or</code>, <code>not</code>.","Per più casi si annidano: <code>if [Amount] &gt;= 100 then \"Alto\" else if [Amount] &gt;= 50 then \"Medio\" else \"Basso\"</code>."],code:'// nome: Fascia\nif [Amount] >= 100 then "Alto"\nelse if [Amount] >= 50 then "Medio"\nelse "Basso"'},
{h:"Colonna condizionale",say:"Lo stampo già pronto.",p:["<b>Colonna condizionale</b> fa la stessa cosa con una finestra guidata: righe «Se colonna … operatore … valore … allora output», e un valore «Altrimenti». Power Query scrive l'if per te.","Le regole si controllano <b>in ordine</b>: vince la prima vera."]},
{h:"Altri attrezzi",say:"Gli scalpelli piccoli.",p:["<b>Colonna da esempi</b>: scrivi il risultato voluto per un paio di righe e Power Query indovina la formula.","Sui testi, <b>Estrai</b> (primi caratteri, lunghezza, testo tra delimitatori); sulle date, <b>Data → Anno</b>, <b>Mese</b>, <b>Nome giorno</b>. <b>Duplica colonna</b> per lavorare su una copia."]},
{h:"Errori tipici",say:"L'Intagliatore rovina i pezzi dei frettolosi.",p:["<b>IF maiuscolo</b> o <b>=</b> al posto di then: in M si scrive if then else, minuscolo.","<b>Unire testo e numero</b> con &amp; senza Text.From: errore.","<b>Ordine delle regole</b>: «&gt;= 50» prima di «&gt;= 100» e nessuno diventa Alto.","<b>Colonne nuove senza tipo</b>: dopo una colonna personalizzata il tipo è ABC123; impostalo."]}
],[
{z:1,t:"mc",q:"Quale scheda crea colonne nuove?",o:["Aggiungi colonna","Home","Trasforma","Visualizza"],a:0,x:"Le originali restano."},
{z:1,t:"mc",q:"Come si scrive una colonna in una formula di Power Query?",m:1,o:["[Qty]","Qty()","\"Qty\"","{Qty}"],a:0,x:"Tra parentesi quadre."},
{z:1,t:"mc",q:"Con quale simbolo si uniscono testi in M?",o:["&","+",".","||"],a:0,x:"&."},
{z:1,t:"mc",q:"Come si scrive una condizione in M?",o:["if … then … else","IF(…; …; …)","CASE WHEN","? :"],a:0,x:"Minuscolo."},
{z:1,t:"mc",q:"In una colonna condizionale, quale regola vince?",o:["La prima vera, in ordine","L'ultima","Quella con il valore più alto","Tutte"],a:0,x:"In ordine."},
{z:2,t:"fl",q:"Il totale di ogni riga",c:'[Qty] ___ [Price]',o:["*","&","x","+"],a:0,x:"Moltiplicazione."},
{z:2,t:"fl",q:"Unisci città e prodotto",c:'[City] ___ " - " & [Product]',o:["&","+","and",","],a:0,x:"&."},
{z:2,t:"bk",q:"Componi la fascia",w:['if [Amount] >= 50','then "Alto"','else "Basso"'],z2:['IF([Amount] >= 50)','= "Alto"'],x:"if then else."},
{z:2,t:"fl",q:"Un numero dentro un testo",c:'"Pezzi: " & ___([Qty])',o:["Text.From","Number.From","String","ToText"],a:0,x:"Text.From."},
{z:2,t:"or",q:"Metti in ordine: una colonna personalizzata pronta per il report",w:["Aggiungi colonna → Colonna personalizzata","Scrivere nome e formula","Controllare il risultato nell'anteprima","Impostare il tipo della nuova colonna"],x:"Il tipo non va dimenticato."},
{z:3,t:"mc",q:"Con la tabella Vendite, quale Fascia ottiene l'ordine 104 con la formula della lezione (≥100 Alto, ≥50 Medio, altrimenti Basso)?",tbl:G_VEND,o:["Medio","Alto","Basso","Errore"],a:0,x:"Amount 60."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanti ordini sono «Basso» con la stessa formula?",tbl:G_VEND,o:["5","3","4","6"],a:0,py:GPYD+"print(sum(1 for r in V if r[5]<50))",x:"24, 45, 40, 30 e 45 sono sotto 50."},
{z:3,t:"mc",q:"Che cosa succede?",c:'"Qty: " & [Qty]',o:["Errore: non si può unire un testo a un numero con &","Qty: 3","3","Qty:"],a:0,x:"Serve Text.From([Qty])."},
{z:3,t:"mc",q:"Le regole della colonna condizionale sono: «se Amount ≥ 50 allora Medio», poi «se Amount ≥ 100 allora Alto». Che fascia ha 120?",o:["Medio","Alto","Basso","Errore"],a:0,x:"Vince la prima vera: l'ordine delle regole è sbagliato."},
{z:3,t:"mc",q:"Vuoi il mese da una colonna Data senza scrivere formule. Che cosa usi?",o:["Aggiungi colonna → Data → Mese","Colonna personalizzata con IF","Dividi colonna","Riempi"],a:0,x:"Gli attrezzi delle date."}
],[
{t:"fl",q:"Completa",c:'if [City] = "Roma" ___ "Centro" else "Altro"',o:["then","then:","=>","do"],a:0,x:"then."},
{t:"mc",q:"Che cosa fa Colonna da esempi?",o:["Indovina la formula dai risultati che scrivi","Copia una colonna","Cancella esempi","Crea grafici"],a:0,x:"Scrivi, lui capisce."},
{t:"mc",q:"Che tipo ha una colonna personalizzata appena creata?",o:["Qualsiasi (ABC123), da impostare","Testo","Numero","Data"],a:0,x:"Imposta il tipo."},
{t:"bk",q:"Componi: due condizioni insieme",w:['if [City] = "Roma"','and [Amount] > 50','then "Sì" else "No"'],z2:["&& [Amount] > 50","AND([Amount])"],x:"and minuscolo."},
{t:"mc",q:"Le colonne originali dopo Aggiungi colonna…",o:["Restano","Spariscono","Vengono rinominate","Cambiano tipo"],a:0,x:"Si aggiunge, non si sostituisce."},
{t:"mc",q:"Come si scrive «diverso» in una condizione M?",o:["<>","!=","=/=","NOT ="],a:0,x:"<>."},
{t:"mc",q:"Che cosa estrae Data → Anno?",o:["L'anno della data","Il mese","Il giorno","L'ora"],a:0,x:"Anno."}
],[
{t:"mc",q:"Con la tabella Vendite e la colonna personalizzata if [City] = \"Roma\" and [Qty] >= 2 then \"Top\" else \"Altro\", quanti «Top»?",tbl:G_VEND,o:["3","4","2","1"],a:0,py:GPYD+"print(sum(1 for r in V if r[3]=='Roma' and r[4]>=2))",x:"101, 103, 105."},
{t:"mc",q:"Trova l'errore",c:'IF [Amount] > 100 THEN "Alto" ELSE "Basso"',o:["In M le parole chiave sono minuscole: if then else","Mancano le parentesi","Amount va tra virgolette","Non ci sono errori"],a:0,x:"M distingue maiuscole e minuscole."},
{t:"or",q:"Metti in ordine la formula delle fasce",w:['if [Amount] >= 100 then "Alto"','else if [Amount] >= 50 then "Medio"','else "Basso"'],x:"Dalla più restrittiva."},
{t:"mc",q:"Che cosa restituisce [City] & \" (\" & Text.From([Qty]) & \")\" per l'ordine 101 della tabella Vendite?",tbl:G_VEND,o:["Roma (3)","Roma(3)","Roma 3","Errore"],a:0,x:"Testo unito con lo spazio scritto nella formula."},
{t:"mc",q:"Vuoi la fascia per gli importi ma alcuni Amount sono null. Che cosa restituisce if [Amount] >= 50 then \"Alto\" else \"Basso\" per un null?",o:["Un errore: il confronto con null non dà vero o falso. Gestisci prima il null con if [Amount] = null then …","Basso","Alto","Zero"],a:0,x:"Il null va controllato per primo."},
{t:"mc",q:"Hai bisogno della stessa colonna «Fascia» in Power Query e in molti report. Dove conviene calcolarla?",m:1,o:["In Power Query o meglio ancora nella fonte, una volta sola","In ogni grafico","A mano","Nel titolo"],a:0,x:"Più a monte è, più si riusa."},
{t:"mc",q:"Ultima domanda dell'Intaglio: la colonna Totale = [Qty] * [Price] serve per l'ordine 105 della tabella Vendite (Zaino, 45). Quanto vale?",tbl:G_VEND,o:["90","45","47","2"],a:0,x:"2 × 45."}
]);

/* ---------- Piano 10 · Telaio · unpivot e pivot ---------- */
const B10=mkFloor(10,"Telaio","Unpivot e pivot",TOPAZIO,
"Un grande telaio dove fili orizzontali e verticali si scambiano di posto per formare l'arazzo. Qui si impara a rimodellare le tabelle.",
mkBoss("La Tessitrice del Deserto","gboss10","«Le mie trame cambiano verso a piacere. Sai riconoscere quale forma serve al regno?»","«Ora intreccio tutto! Righe in colonne, colonne in righe!»","«Il tuo arazzo è perfetto. L'isola è tua.»","«I tuoi fili si sono annodati. Torna.»","Spola d'Oro"),
[
{h:"Tabelle larghe e lunghe",say:"Al Telaio i fili cambiano verso.",p:["Una tabella <b>larga</b> ha i valori di una stessa grandezza sparsi in più colonne: un mese per colonna, un anno per colonna. È comoda da leggere in Excel, ma scomoda da analizzare.","Una tabella <b>lunga</b> ha una colonna per il mese e una per il valore: una riga per ogni combinazione. È la forma che Power BI vuole."],tbl:G_WIDE},
{h:"Unpivot",say:"Districare la trama.",p:["Seleziona le colonne che <b>restano</b> (qui City) e usa <b>Trasforma altre colonne in righe</b> (Unpivot other columns). Le colonne dei mesi diventano due: <b>Attributo</b> (il nome della vecchia colonna) e <b>Valore</b>.","Rinomina Attributo in Mese e Valore in Budget. Da 3 righe per 3 mesi si passa a 9 righe."],tbl:{c:["City","Attributo","Valore"],r:[["Roma","Gen",100],["Roma","Feb",120],["Roma","Mar",90],["Milano","Gen",80],["…","…","…"]]}},
{h:"Perché altre colonne",say:"Il telaio che regge il futuro.",p:["Conviene <b>Trasforma altre colonne in righe</b> invece di selezionare le colonne dei mesi: se il file del mese prossimo ha anche Apr, viene incluso da solo.","Selezionando i mesi a mano, Apr resterebbe una colonna a parte."]},
{h:"Pivot",say:"Rifare la trama nell'altro verso.",p:["<b>Colonna pivot</b> fa il contrario: i valori di una colonna diventano nomi di colonne, con un'aggregazione (somma, conteggio) per riempire le celle.","Si usa meno spesso in Power BI, perché i visual come la matrice fanno già il pivot in fase di visualizzazione."]},
{h:"Trasponi",say:"Girare l'arazzo.",p:["<b>Trasponi</b> scambia righe e colonne di tutta la tabella. Serve con i file in cui le intestazioni sono in verticale.","Dopo una trasposizione di solito servono Usa la prima riga come intestazione e il controllo dei tipi."]},
{h:"Errori tipici",say:"La Tessitrice annoda i fili ai distratti.",p:["<b>Lasciare i mesi in colonne</b>: per ogni mese serve un calcolo a parte, e i grafici nel tempo diventano impossibili.","<b>Unpivot delle colonne selezionate</b> quando ne arriveranno di nuove.","<b>Includere colonne descrittive</b> nell'unpivot: finiscono in Valore insieme ai numeri.","<b>Dimenticare di rinominare</b> Attributo e Valore."]}
],[
{z:1,t:"mc",q:"Quale forma di tabella preferisce Power BI?",o:["Lunga: una riga per combinazione","Larga: un mese per colonna","Non importa","Una tabella per mese"],a:0,x:"Lunga."},
{z:1,t:"mc",q:"Che cosa fa l'unpivot?",o:["Trasforma colonne in righe","Trasforma righe in colonne","Toglie colonne","Ordina"],a:0,x:"Trasforma colonne in righe."},
{z:1,t:"mc",q:"Quali colonne nascono da un unpivot?",m:1,o:["Attributo e Valore","Nome e Numero","Chiave e Totale","Mese e Anno"],a:0,x:"Da rinominare."},
{z:1,t:"mc",q:"Che cosa fa Colonna pivot?",o:["I valori di una colonna diventano nomi di colonne","Il contrario dell'aggiunta","Toglie righe","Divide il testo"],a:0,x:"L'opposto dell'unpivot."},
{z:1,t:"mc",q:"Che cosa fa Trasponi?",o:["Scambia righe e colonne di tutta la tabella","Ordina","Unisce tabelle","Raggruppa"],a:0,x:"Gira la tabella."},
{z:2,t:"fl",q:"Il comando consigliato",c:'Trasforma ___ colonne in righe',o:["altre","solo","tutte","nuove"],a:0,x:"Altre colonne."},
{z:2,t:"fl",q:"Rinomina Attributo in…",c:'Attributo → ___',o:["Mese","Valore","City","Totale"],a:0,x:"Il nome della grandezza."},
{z:2,t:"bk",q:"Componi: unpivot di BudgetMesi",w:["seleziona City,","Trasforma altre colonne in righe,","rinomina"],z2:["seleziona Gen,","Trasponi,"],x:"Si sceglie ciò che resta."},
{z:2,t:"fl",q:"Pivot: i valori di Mese diventano…",c:'nomi di ___',o:["colonne","righe","tabelle","query"],a:0,x:"Colonne."},
{z:2,t:"or",q:"Metti in ordine: sistemare BudgetMesi",w:["Selezionare City","Trasforma altre colonne in righe","Rinominare Attributo in Mese e Valore in Budget","Impostare i tipi"],x:"Unpivot completo."},
{z:3,t:"mc",q:"Quante righe ha BudgetMesi dopo l'unpivot dei mesi?",tbl:G_WIDE,o:["9","3","12","4"],a:0,x:"3 città × 3 mesi."},
{z:3,t:"mc",q:"Dopo l'unpivot, quanto vale la somma di Budget per Milano?",tbl:G_WIDE,o:["260","80","330","110"],a:0,py:"print(80+70+110)",x:"80 + 70 + 110."},
{z:3,t:"mc",q:"Il file del mese prossimo ha anche la colonna Apr. Avevi fatto unpivot selezionando Gen, Feb, Mar. Che cosa succede?",o:["Apr resta una colonna a parte, fuori dall'unpivot","Apr viene inclusa","Errore","Apr sparisce"],a:0,x:"Per questo si usa altre colonne."},
{z:3,t:"mc",q:"La tabella ha City, Regione e i mesi. Selezioni solo City e fai Trasforma altre colonne in righe. Problema?",o:["Anche Regione finisce in Attributo e Valore","Nessuno","I mesi spariscono","Errore"],a:0,x:"Seleziona tutte le colonne descrittive: City e Regione."},
{z:3,t:"mc",q:"Hai la tabella lunga Mese/City/Budget. Vuoi vedere i mesi in colonna nel report. Che cosa fai?",o:["Una matrice con Mese nelle colonne: niente pivot in Power Query","Un pivot in Power Query","Un unpivot","Niente: non si può"],a:0,x:"La matrice fa il pivot in visualizzazione."}
],[
{t:"fl",q:"Completa",c:'Colonna ___ (righe in colonne)',o:["pivot","unpivot","divisa","nuova"],a:0,x:"Pivot."},
{t:"mc",q:"Perché una tabella larga è scomoda in Power BI?",o:["Ogni mese è una colonna diversa: niente grafici nel tempo semplici","È più piccola","Non si importa","Non lo è"],a:0,x:"Serve una colonna Mese."},
{t:"mc",q:"Che cosa contiene la colonna Attributo dopo l'unpivot?",o:["I nomi delle vecchie colonne","I numeri","Le città","Niente"],a:0,x:"Gen, Feb, Mar."},
{t:"bk",q:"Componi: da larga a lunga",w:["una riga","per ogni","combinazione"],z2:["una colonna","per ogni mese"],x:"Forma lunga."},
{t:"mc",q:"Dopo Trasponi, che cosa serve spesso?",o:["Usa la prima riga come intestazione","Rimuovi tutto","Un grafico","Niente"],a:0,x:"Le intestazioni finiscono nella prima riga."},
{t:"mc",q:"Quante colonne ha BudgetMesi dopo l'unpivot?",tbl:G_WIDE,o:["3","4","2","9"],a:0,x:"City, Attributo, Valore."},
{t:"mc",q:"Chi fa il pivot in fase di visualizzazione?",o:["La matrice","La scheda","La torta","Lo slicer"],a:0,x:"Righe e colonne."}
],[
{t:"mc",q:"Dopo l'unpivot di BudgetMesi, quanto vale la somma di Budget per il mese Feb?",tbl:G_WIDE,o:["255","120","265","70"],a:0,py:"print(120+70+65)",x:"120 + 70 + 65."},
{t:"mc",q:"Trova l'errore: una tabella ha i mesi in colonne e per il totale annuo hai scritto Gen + Feb + Mar + … + Dic.",o:["Con l'unpivot basterebbe sommare una colonna, e i mesi nuovi entrerebbero da soli","Manca Text.From","La somma è sbagliata","Non ci sono errori"],a:0,x:"La forma lunga semplifica tutto."},
{t:"or",q:"Metti in ordine: un file con anni in colonne e intestazioni su due righe",w:["Rimuovere le righe sopra la tabella","Usa la prima riga come intestazione","Selezionare le colonne descrittive","Trasforma altre colonne in righe","Rinominare e impostare i tipi"],x:"Struttura, poi unpivot."},
{t:"mc",q:"Dopo l'unpivot, la colonna Mese contiene «Gen», «Feb»… e il grafico li ordina alfabeticamente (Feb, Gen, Mar). Perché?",o:["Sono testi: serve un ordine o una vera data","Power BI sbaglia","Manca un filtro","È giusto così"],a:0,x:"Vedrai come ordinare una colonna per un'altra nel piano del modello."},
{t:"mc",q:"Pivot di Mese con aggregazione Somma su una tabella lunga con due righe Roma-Gen (100 e 20). Che cosa c'è nella cella Roma/Gen?",o:["120","100","20","Errore"],a:0,x:"L'aggregazione somma i valori della stessa cella."},
{t:"mc",q:"Pivot senza aggregazione con due righe Roma-Gen. Che cosa succede?",m:1,o:["Errore nella cella: troppi valori da mettere in una","Tiene la prima","Somma","Tiene l'ultima"],a:0,x:"Senza aggregazione ogni cella deve avere un solo valore."},
{t:"mc",q:"Ultima domanda dell'isola: qual è la regola d'oro della forma dei dati per Power BI?",o:["Una colonna per grandezza, una riga per osservazione","Più colonne possibile","Un foglio per mese","Mai cambiare la forma"],a:0,x:"Dati in forma lunga."}
]);

PBFLOORS.push(B6,B7,B8,B9,B10);
