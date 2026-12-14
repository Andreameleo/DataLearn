/* DataLeveling · Regno d'Oro (Power BI) · Isola III · Power Query II (piani 11-15) */
const DALIA={name:"Maestra Dalia",img:"gmaestro3"};
const G_V3={n:"Vendite",c:["OrderID","ProductKey","Qty"],r:[[101,1,3],[102,2,1],[103,3,2],[104,5,4]]};
const G_P3={n:"Prodotti",c:["ProductKey","Product"],r:[[1,"Tazza"],[2,"Zaino"],[3,"Lampada"],[4,"Borraccia"]]};
const G_GEN={n:"Gennaio",c:["OrderID","City","Amount"],r:[[101,"Roma",24],[102,"Milano",45]]};
const G_FEB={n:"Febbraio",c:["OrderID","City","Amount","Canale"],r:[[103,"Roma",60,"Web"],[104,"Napoli",60,"Negozio"]]};

/* ---------- Piano 11 · Innesto · unire query ---------- */
const B11=mkFloor(11,"Innesto","Unire query (merge)",DALIA,
"Un giardino nel deserto dove i giardinieri innestano rami d'oro su tronchi antichi. Qui si impara ad affiancare le colonne di due tabelle.",
mkBoss("Il Giardiniere degli Innesti","gboss11","«Due piante diventano una sola, se il taglio combacia. Sai dove tagliare?»","«Ora innesto alla cieca! Quali rami attecchiranno?»","«I tuoi innesti sono fioriti. Passa.»","«I tuoi rami sono seccati. Torna.»","Ramo Innestato"),
[
{h:"Unisci query",say:"Sono Dalia. All'Innesto due tabelle diventano una.",p:["<b>Unisci query</b> (Home) affianca a una tabella le colonne di un'altra, abbinando le righe con lo stesso valore in una <b>colonna chiave</b>: è il JOIN di SQL e il merge di pandas.","Si sceglie la tabella principale, la seconda tabella, si clicca la colonna chiave in entrambe e il <b>tipo di join</b>."]},
{h:"I tipi di join",say:"Ogni innesto ha la sua regola.",p:["<b>Esterno sinistro</b> (predefinito): tutte le righe della prima, con i dati della seconda dove c'è corrispondenza. <b>Interno</b>: solo le righe con corrispondenza. <b>Esterno completo</b>: tutte da entrambe.","<b>Anti sinistro</b>: solo le righe della prima <b>senza</b> corrispondenza, utilissimo per trovare chiavi mancanti. Esistono anche Esterno destro e Anti destro."]},
{h:"Espandere",say:"Far crescere il ramo innestato.",p:["Il merge aggiunge una colonna in cui ogni cella è una <b>tabella</b> (le righe corrispondenti). Con l'icona con le due frecce nell'intestazione la <b>espandi</b>: scegli quali colonne portare.","Togli la spunta da «Usa il nome della colonna originale come prefisso» se non vuoi nomi come Prodotti.Product."]},
{h:"Merge nel codice",say:"La formula dell'innesto.",p:["Il passaggio generato usa <code>Table.NestedJoin</code>: tabella, chiave, seconda tabella, chiave, nome della nuova colonna e tipo di join.","Le chiavi devono avere lo <b>stesso tipo</b> e valori coerenti: 101 numero e \"101\" testo non combaciano, «Roma» e «roma» nemmeno."],code:'Table.NestedJoin(Vendite, {"ProductKey"}, Prodotti, {"ProductKey"}, "Prodotti", JoinKind.LeftOuter)'},
{h:"Merge o modello?",say:"Non tutto va innestato.",p:["Unire tutto in un'unica grande tabella sembra comodo, ma ripete i dati (il nome del prodotto su milioni di righe). In Power BI di solito si tengono le tabelle separate e si <b>collegano nel modello</b>, come vedrai nell'isola del Modello.","Il merge serve quando devi davvero portare un'informazione in un'altra tabella: completare un codice, controllare chiavi mancanti, arricchire una tabella prima di raggrupparla."]},
{h:"Errori tipici",say:"Il Giardiniere taglia i rami sbagliati.",p:["<b>Chiavi con tipi diversi</b> o spazi in più: nessuna corrispondenza.","<b>Chiave duplicata nella seconda tabella</b>: le righe della prima si moltiplicano dopo l'espansione.","<b>Interno quando serviva Esterno sinistro</b>: righe sparite.","<b>Espandere tutte le colonne</b> per abitudine."]}
],[
{z:1,t:"mc",q:"A che cosa corrisponde Unisci query?",o:["Al JOIN di SQL","All'UNION","Al GROUP BY","Al filtro"],a:0,x:"Affianca colonne."},
{z:1,t:"mc",q:"Qual è il tipo di join predefinito?",m:1,o:["Esterno sinistro","Interno","Esterno completo","Anti sinistro"],a:0,x:"Tutte le righe della prima tabella."},
{z:1,t:"mc",q:"Che cosa tiene un Anti sinistro?",o:["Le righe della prima senza corrispondenza","Le righe con corrispondenza","Tutte","Nessuna"],a:0,x:"Per trovare le chiavi mancanti."},
{z:1,t:"mc",q:"Che cosa contiene la colonna aggiunta dal merge, prima di espanderla?",o:["Una tabella per ogni riga","Un numero","Un testo","Niente"],a:0,x:"Le righe corrispondenti."},
{z:1,t:"mc",q:"Che cosa serve perché due chiavi combacino?",o:["Stesso tipo e valori coerenti","Stesso nome di colonna","Stessa tabella","Niente"],a:0,x:"101 non è \"101\"."},
{z:2,t:"fl",q:"La funzione M del merge",c:'Table.___(Vendite, {"ProductKey"}, Prodotti, {"ProductKey"}, "Prodotti", JoinKind.LeftOuter)',o:["NestedJoin","Merge","Join","Combine"],a:0,x:"Table.NestedJoin."},
{z:2,t:"fl",q:"Solo le righe con corrispondenza",c:'JoinKind.___',o:["Inner","LeftOuter","FullOuter","LeftAnti"],a:0,x:"Interno."},
{z:2,t:"bk",q:"Componi: trovare le vendite con prodotti inesistenti",w:["Unisci Vendite con Prodotti,","chiave ProductKey,","Anti sinistro"],z2:["Interno,","Accoda,"],x:"Le chiavi senza corrispondenza."},
{z:2,t:"fl",q:"Dopo il merge, per portare Product nella tabella",c:'___ la colonna',o:["Espandi","Dividi","Riempi","Trasponi"],a:0,x:"L'icona con le frecce."},
{z:2,t:"or",q:"Metti in ordine: un merge",w:["Selezionare Vendite e Unisci query","Scegliere Prodotti come seconda tabella","Cliccare ProductKey in entrambe","Scegliere Esterno sinistro","Espandere la colonna Product"],x:"Il percorso completo."},
{z:3,t:"mc",q:"Vendite (Esterno sinistro) unita a Prodotti su ProductKey: quante righe ha il risultato?",tbl:G_V3,tbl2:G_P3,o:["4","3","5","8"],a:0,x:"Tutte le vendite; la 104 ha Product nullo."},
{z:3,t:"mc",q:"Stesso merge ma Interno: quante righe?",tbl:G_V3,tbl2:G_P3,o:["3","4","5","1"],a:0,x:"La 104 ha ProductKey 5, che non esiste."},
{z:3,t:"mc",q:"Stesso merge ma Anti sinistro: quale OrderID resta?",tbl:G_V3,tbl2:G_P3,o:["104","101","Nessuno","Tutti"],a:0,x:"L'unica senza prodotto."},
{z:3,t:"mc",q:"Prodotti ha due righe con ProductKey 2. Dopo un Esterno sinistro ed espansione, quante righe diventa l'ordine 102?",o:["2","1","0","Errore"],a:0,x:"Una per ogni corrispondenza."},
{z:3,t:"mc",q:"Il merge non trova nessuna corrispondenza, eppure i codici sembrano uguali. Causa probabile?",o:["Tipi diversi o spazi nelle chiavi","Troppe righe","Il join sbagliato","Power Query è lento"],a:0,x:"Controlla tipo e Taglia."}
],[
{t:"fl",q:"Completa",c:'Esterno ___ (tutte le righe da entrambe)',o:["completo","sinistro","interno","anti"],a:0,x:"Esterno completo."},
{t:"mc",q:"Dove si trova Unisci query?",o:["Scheda Home","Scheda Visualizza","Nel report","Nel Service"],a:0,x:"Home, gruppo Combina."},
{t:"mc",q:"Che cosa evita togliere la spunta del prefisso nell'espansione?",o:["Nomi come Prodotti.Product","Le righe nulle","I doppioni","Gli errori"],a:0,x:"Nomi più puliti."},
{t:"bk",q:"Componi: le chiavi devono avere",w:["lo stesso tipo","e","valori coerenti"],z2:["lo stesso colore","lo stesso nome della query"],x:"Altrimenti non combaciano."},
{t:"mc",q:"Perché spesso non conviene unire tutto in un'unica tabella?",o:["Ripete i dati: meglio collegare le tabelle nel modello","È vietato","Il report non lo legge","Non c'è un motivo"],a:0,x:"Lo vedrai nell'isola del Modello."},
{t:"mc",q:"Che cosa trovano i join Anti?",o:["Le righe senza corrispondenza","I doppioni","Gli errori di tipo","Le colonne vuote"],a:0,x:"Controlli di qualità."},
{t:"mc",q:"In un Esterno sinistro, che cosa hanno le colonne espanse per le righe senza corrispondenza?",o:["null","0","Il valore della riga prima","Errore"],a:0,x:"Nessun dato da portare."}
],[
{t:"mc",q:"Vendite unita a Prodotti con Esterno completo: quante righe?",tbl:G_V3,tbl2:G_P3,o:["5","4","3","8"],a:0,x:"Le 4 vendite più la Borraccia senza vendite."},
{t:"mc",q:"Trova l'errore: per sapere quali prodotti non sono mai stati venduti fai Prodotti Anti sinistro con Vendite, poi conti le righe… di Vendite.",o:["Le righe da contare sono quelle del risultato, cioè i prodotti senza vendite","Andava usato Interno","Andava usato Accoda","Non ci sono errori"],a:0,x:"Il risultato contiene i prodotti mai venduti: qui solo la Borraccia."},
{t:"or",q:"Metti in ordine: preparare chiavi sicure",w:["Impostare lo stesso tipo nelle due chiavi","Taglia e stesse maiuscole sui codici di testo","Controllare i duplicati nella seconda tabella","Fare il merge"],x:"Prima le chiavi, poi l'unione."},
{t:"mc",q:"Hai unito Vendite (1 milione di righe) a Prodotti solo per avere il nome del prodotto in ogni riga. Che cosa proponi?",o:["Tenere le tabelle separate e collegarle nel modello","Unire anche Clienti","Esportare in Excel","Niente"],a:0,x:"Il modello lo fa senza ripetere i dati."},
{t:"mc",q:"Che cosa fa JoinKind.LeftAnti?",o:["Tiene le righe della prima tabella senza corrispondenza","Tiene tutte le righe","Tiene le righe della seconda","Toglie i duplicati"],a:0,x:"Anti sinistro."},
{t:"mc",q:"Il merge è su due colonne (City e Year). Si può?",m:1,o:["Sì: si selezionano più colonne chiave nello stesso ordine","No, solo una","Solo con Accoda","Solo in DAX"],a:0,x:"Chiavi composte."},
{t:"mc",q:"Dopo l'espansione il numero di righe è cresciuto. Che cosa controlli per prima cosa?",o:["Duplicati di chiave nella seconda tabella","Il tipo di grafico","Il tema","I filtri del report"],a:0,x:"Le righe si moltiplicano per ogni corrispondenza."}
]);

/* ---------- Piano 12 · Caravanserraglio · accodare query ---------- */
const B12=mkFloor(12,"Caravanserraglio","Accodare query (append)",DALIA,
"Il caravanserraglio dove le carovane arrivano una dopo l'altra e scaricano le merci nello stesso cortile. Qui si impara a impilare tabelle.",
mkBoss("Il Custode del Caravanserraglio","gboss12","«Le carovane arrivano da ogni strada, con carichi diversi. Sai metterle in fila senza perdere niente?»","«Arrivano carovane con colonne mai viste! Che cosa fai adesso?»","«Il tuo cortile è in ordine. Passa.»","«Le carovane si sono scontrate. Torna.»","Chiave del Cortile"),
[
{h:"Accoda query",say:"Al Caravanserraglio le carovane si mettono in fila.",p:["<b>Accoda query</b> (Home) mette le righe di una tabella <b>sotto</b> quelle di un'altra: è l'UNION ALL di SQL e il concat di pandas. Serve per unire i dati di mesi, anni o filiali diverse con la stessa struttura.","Si possono accodare due tabelle o tre o più insieme."]},
{h:"Allineamento per nome",say:"Ogni merce nel suo posto.",p:["Le colonne vengono abbinate per <b>nome</b>, non per posizione. Se una tabella ha una colonna in più, nelle righe dell'altra quella colonna vale <b>null</b>.","Per questo i nomi devono essere identici: «Amount» e «Importo» diventano due colonne diverse, ognuna mezza vuota."],tbl:{c:["OrderID","City","Amount","Canale"],r:[[101,"Roma",24,"null"],[102,"Milano",45,"null"],[103,"Roma",60,"Web"],[104,"Napoli",60,"Negozio"]]}},
{h:"Accoda come nuova",say:"Un cortile nuovo per tutte.",p:["<b>Accoda query come nuova</b> crea una terza query con il risultato, lasciando intatte le originali. È la scelta più pulita: le tabelle di partenza restano consultabili.","Nel codice il passaggio usa <code>Table.Combine({Gennaio, Febbraio})</code>."]},
{h:"Le query di partenza",say:"Le carovane che non restano.",p:["Spesso le singole query mensili non servono nel report: tasto destro e togli la spunta a <b>Abilita caricamento</b>. Restano in Power Query come ingredienti, ma non diventano tabelle del modello.","Così il modello resta pulito: una sola tabella Vendite."]},
{h:"Accodare o unire",say:"In fila o affiancate?",p:["<b>Accoda</b>: stesse colonne, più righe (sotto). <b>Unisci</b>: stesse righe, più colonne (a fianco).","Domanda da farsi: le due tabelle descrivono la <b>stessa cosa</b> in periodi diversi (accoda) o <b>cose diverse</b> collegate da una chiave (unisci)?"]},
{h:"Errori tipici",say:"Il Custode chiude il cortile ai disordinati.",p:["<b>Nomi di colonna diversi</b> tra i file: colonne doppie mezze vuote.","<b>Tipi diversi</b> nella stessa colonna: date in una tabella e testo nell'altra.","<b>Caricare anche le query di partenza</b>: tabelle doppie nel modello.","<b>Accodare quando serviva unire</b>."]}
],[
{z:1,t:"mc",q:"A che cosa corrisponde Accoda query?",o:["UNION ALL","JOIN","GROUP BY","DISTINCT"],a:0,x:"Righe sotto."},
{z:1,t:"mc",q:"Come vengono abbinate le colonne nell'accodamento?",m:1,o:["Per nome","Per posizione","Per tipo","A caso"],a:0,x:"Per nome."},
{z:1,t:"mc",q:"Che cosa succede a una colonna presente solo in una tabella?",o:["Nelle righe dell'altra vale null","Viene cancellata","Errore","Viene copiata"],a:0,x:"null."},
{z:1,t:"mc",q:"Che cosa fa Accoda query come nuova?",o:["Crea una nuova query lasciando intatte le originali","Cancella le originali","Unisce le colonne","Pubblica"],a:0,x:"La scelta più pulita."},
{z:1,t:"mc",q:"Che cosa evita togliere Abilita caricamento alle query mensili?",o:["Tabelle doppie nel modello","Gli errori","Le righe nulle","Niente"],a:0,x:"Restano solo ingredienti."},
{z:2,t:"fl",q:"La funzione M dell'accodamento",c:'Table.___({Gennaio, Febbraio})',o:["Combine","NestedJoin","Append","Union"],a:0,x:"Table.Combine."},
{z:2,t:"fl",q:"Stesse colonne, più righe",c:'___ query',o:["Accoda","Unisci","Raggruppa","Trasponi"],a:0,x:"Accoda."},
{z:2,t:"bk",q:"Componi: accodare tre tabelle",w:["Accoda query come nuova,","tre o più tabelle,","Gen, Feb, Mar"],z2:["Unisci query,","due tabelle sole,"],x:"Si possono accodare più tabelle."},
{z:2,t:"fl",q:"Le query mensili non devono diventare tabelle",c:'Togli la spunta a Abilita ___',o:["caricamento","aggiornamento","filtro","modifica"],a:0,x:"Abilita caricamento."},
{z:2,t:"or",q:"Metti in ordine: unire i file di due mesi",w:["Controllare che le colonne abbiano gli stessi nomi","Controllare i tipi","Accoda query come nuova","Disabilitare il caricamento delle query mensili"],x:"Prima la coerenza."},
{z:3,t:"mc",q:"Accodando Gennaio e Febbraio, quante righe e quante colonne ha il risultato?",tbl:G_GEN,tbl2:G_FEB,o:["4 righe, 4 colonne","4 righe, 3 colonne","2 righe, 4 colonne","4 righe, 7 colonne"],a:0,x:"Canale entra come quarta colonna."},
{z:3,t:"mc",q:"Nel risultato, quanti valori null ha la colonna Canale?",tbl:G_GEN,tbl2:G_FEB,o:["2","0","1","4"],a:0,x:"Le due righe di Gennaio."},
{z:3,t:"mc",q:"Nel file di marzo la colonna si chiama «Importo» invece di «Amount». Che cosa succede accodando?",o:["Due colonne diverse, ognuna con null nelle righe dell'altra","Si uniscono da sole","Errore","Marzo viene ignorato"],a:0,x:"Rinomina prima di accodare."},
{z:3,t:"mc",q:"Vuoi aggiungere a Vendite il nome della città dalla tabella Negozi. Accoda o Unisci?",o:["Unisci: cose diverse collegate da una chiave","Accoda","Nessuna","Trasponi"],a:0,x:"Colonne a fianco."},
{z:3,t:"mc",q:"Accodando, la somma di Amount è…",tbl:G_GEN,tbl2:G_FEB,o:["189","129","69","105"],a:0,py:"print(24+45+60+60)",x:"24 + 45 + 60 + 60."}
],[
{t:"fl",q:"Completa",c:'Accoda query come ___',o:["nuova","copia","vecchia","prima"],a:0,x:"Come nuova."},
{t:"mc",q:"Accoda: le righe della seconda tabella vanno…",o:["Sotto quelle della prima","A fianco","Al posto della prima","In una nuova colonna"],a:0,x:"Sotto."},
{t:"mc",q:"Quando si accoda?",o:["Quando le tabelle descrivono la stessa cosa in periodi o luoghi diversi","Quando servono colonne nuove","Mai","Per filtrare"],a:0,x:"Stessa struttura."},
{t:"bk",q:"Componi: accoda contro unisci",w:["accoda: più righe,","unisci: più colonne"],z2:["accoda: più colonne,","unisci: meno righe"],x:"Sotto e a fianco."},
{t:"mc",q:"Dove si trova Accoda query?",o:["Scheda Home, gruppo Combina","Vista Modello","Riquadro Filtri","Service"],a:0,x:"Accanto a Unisci."},
{t:"mc",q:"Due tabelle hanno la data come testo in una e Data nell'altra. Rischio accodando?",o:["Una colonna con tipi misti","Nessuno","Errore immediato","Righe perse"],a:0,x:"Allinea i tipi prima."},
{t:"mc",q:"Una query con Abilita caricamento disattivato…",o:["Resta in Power Query ma non va nel modello","Viene cancellata","Viene pubblicata","Non si aggiorna"],a:0,x:"Un ingrediente."}
],[
{t:"mc",q:"Accodi Gennaio, Febbraio e una tabella Marzo identica a Gennaio (2 righe). Quante righe?",tbl:G_GEN,tbl2:G_FEB,o:["6","4","2","8"],a:0,x:"2 + 2 + 2."},
{t:"mc",q:"Trova l'errore: hai accodato Vendite2025 e Vendite2026, ma nel modello vedi tre tabelle con le vendite.",o:["Le due query di partenza sono ancora caricate: disabilita il caricamento","L'accodamento è sbagliato","Manca un merge","Non ci sono errori"],a:0,x:"Solo la tabella accodata va nel modello."},
{t:"or",q:"Metti in ordine: uniformare i file prima di accodare",w:["Rinominare le colonne con gli stessi nomi","Togliere le colonne che non servono","Impostare gli stessi tipi","Accoda query come nuova"],x:"Coerenza prima di tutto."},
{t:"mc",q:"Accodi due tabelle con le stesse colonne ma in ordine diverso. Risultato?",o:["Corretto: le colonne si abbinano per nome","Valori scambiati","Errore","Colonne doppie"],a:0,x:"Il nome conta, non la posizione."},
{t:"mc",q:"Ogni mese arriva un nuovo file. Accodare a mano una query per mese è scomodo. Che cosa vedrai al prossimo piano?",m:1,o:["Il connettore Cartella che combina tutti i file da solo","Una macro","Un merge","Un grafico"],a:0,x:"Combina file."},
{t:"mc",q:"Accodando Gennaio e Febbraio, quante righe hanno City = Roma?",tbl:G_GEN,tbl2:G_FEB,o:["2","1","3","4"],a:0,x:"101 e 103."},
{t:"mc",q:"Ultima domanda del Caravanserraglio: che cosa deve essere uguale tra le tabelle da accodare?",o:["Nomi e tipi delle colonne","Il numero di righe","Il nome della query","La fonte"],a:0,x:"La struttura."}
]);

/* ---------- Piano 13 · Granaio · raggruppare ---------- */
const B13=mkFloor(13,"Granaio","Raggruppa per",DALIA,
"I granai del regno, dove il raccolto di mille campi viene contato e riposto per qualità. Qui si impara a riassumere le righe.",
mkBoss("Il Conta-Sacchi","gboss13","«Ho contato ogni chicco di questo granaio. Sai dirmi quanti sacchi ci sono per ogni campo?»","«Ora divido per campo e per stagione! Somma, conta, media!»","«I tuoi conti tornano. Passa.»","«Hai sbagliato i conti del raccolto. Torna.»","Sacco d'Oro"),
[
{h:"Raggruppa per",say:"Al Granaio si contano i sacchi.",p:["<b>Raggruppa per</b> (Home o Trasforma) riduce le righe: una per ogni valore della colonna scelta, con un'aggregazione. È il GROUP BY di SQL.","Le operazioni: <b>Somma</b>, <b>Media</b>, <b>Mediana</b>, <b>Min</b>, <b>Max</b>, <b>Conta righe</b>, <b>Conteggio righe distinte</b>, <b>Tutte le righe</b>."]},
{h:"Base e avanzate",say:"Un sacco o tanti.",p:["In modalità <b>Base</b> si sceglie una colonna e una aggregazione. In <b>Avanzate</b> si raggruppa per più colonne (City e anno) e si creano più colonne di risultato insieme (totale, numero ordini, media).","Nel codice il passaggio usa <code>Table.Group</code>: non serve scriverlo, la finestra lo genera."]},
{h:"Un esempio",say:"Il raccolto contato.",p:["Raggruppando la tabella Vendite per City, con Somma di Amount e Conta righe, si ottiene una riga per città."],tbl:{c:["City","Totale","Ordini"],r:[["Roma",219,4],["Milano",85,2],["Napoli",90,2]]}},
{h:"Raggruppare o no?",say:"Quando tenere i chicchi sciolti.",p:["Raggruppare in Power Query <b>perde il dettaglio</b>: dopo non puoi più filtrare per prodotto o per giorno se non hai tenuto quelle colonne.","Di solito in Power BI si caricano i dati di dettaglio e si lasciano i totali ai visual e ai calcoli del modello. Si raggruppa in Power Query quando il dettaglio è enorme e non serve, o per preparare una tabella di riepilogo specifica."]},
{h:"Tutte le righe",say:"Il sacco che contiene altri sacchi.",p:["L'operazione <b>Tutte le righe</b> mette in ogni gruppo una tabella con le sue righe originali, come il merge. È utile per operazioni avanzate (l'ultima riga di ogni gruppo), che si completano espandendo."]},
{h:"Errori tipici",say:"Il Conta-Sacchi inganna chi conta male.",p:["<b>Raggruppare troppo presto</b> e perdere colonne necessarie.","<b>Conta righe</b> quando servivano i valori distinti (clienti diversi).","<b>Raggruppare dati sporchi</b>: «Roma» e «roma» in due gruppi.","<b>Dimenticare colonne di raggruppamento</b> in modalità avanzata."]}
],[
{z:1,t:"mc",q:"A che cosa corrisponde Raggruppa per?",o:["GROUP BY","JOIN","UNION","WHERE"],a:0,x:"Riduce le righe."},
{z:1,t:"mc",q:"Quale operazione conta i clienti diversi?",m:1,o:["Conteggio righe distinte","Conta righe","Somma","Max"],a:0,x:"Distinti."},
{z:1,t:"mc",q:"Che cosa permette la modalità Avanzate?",o:["Più colonne di gruppo e più aggregazioni","Solo una somma","Grafici","Merge"],a:0,x:"Più di tutto."},
{z:1,t:"mc",q:"Che cosa si perde raggruppando in Power Query?",o:["Il dettaglio delle righe","Le colonne di gruppo","Il tipo","Niente"],a:0,x:"Non si torna indietro."},
{z:1,t:"mc",q:"Che cosa contiene una colonna creata con Tutte le righe?",o:["Una tabella con le righe del gruppo","Un numero","Il primo valore","Niente"],a:0,x:"Da espandere."},
{z:2,t:"fl",q:"La funzione M del raggruppamento",c:'Table.___(Vendite, {"City"}, …)',o:["Group","GroupBy","Aggregate","Sum"],a:0,x:"Table.Group."},
{z:2,t:"fl",q:"Il numero di ordini per città",c:'Operazione: ___ righe',o:["Conta","Somma","Media","Tutte le"],a:0,x:"Conta righe."},
{z:2,t:"bk",q:"Componi: totale e ordini per città",w:["Raggruppa per City,","Totale = Somma di Amount,","Ordini = Conta righe"],z2:["Media di City,","Somma di OrderID,"],x:"Modalità avanzata."},
{z:2,t:"fl",q:"Per city e anno insieme",c:'Modalità ___',o:["Avanzate","Base","Semplice","Esperto"],a:0,x:"Avanzate."},
{z:2,t:"or",q:"Metti in ordine: un riepilogo pulito",w:["Pulire i testi della colonna di gruppo","Raggruppa per, modalità avanzata","Scegliere colonne e aggregazioni","Impostare i tipi del risultato"],x:"Pulizia prima del raggruppamento."},
{z:3,t:"mc",q:"Raggruppando la tabella Vendite per City con Media di Amount, quanto vale Napoli?",tbl:G_VEND,o:["45","90","60","30"],a:0,py:GPYD+"x=[r[5] for r in V if r[3]=='Napoli'];print(int(sum(x)/len(x)))",x:"(60 + 30) / 2."},
{z:3,t:"mc",q:"Raggruppando la tabella Vendite per ProductKey con Somma di Qty, quanto vale il prodotto 2?",tbl:G_VEND,o:["4","3","2","180"],a:0,py:GPYD+"print(sum(r[4] for r in V if r[2]==2))",x:"1 + 2 + 1."},
{z:3,t:"mc",q:"Raggruppando la tabella Vendite per City, quante righe ha il risultato?",tbl:G_VEND,o:["3","8","4","1"],a:0,x:"Una per città."},
{z:3,t:"mc",q:"Hai raggruppato le vendite per City prima di caricarle. Ora il manager vuole filtrare per prodotto. Problema?",o:["La colonna prodotto non c'è più: bisognava tenere il dettaglio","Nessuno","Basta uno slicer","Serve un merge"],a:0,x:"Il dettaglio perso non torna."},
{z:3,t:"mc",q:"Raggruppando la tabella Vendite per City con Conteggio righe distinte di ProductKey, quanto vale Roma?",tbl:G_VEND,o:["3","4","2","1"],a:0,py:GPYD+"print(len({r[2] for r in V if r[3]=='Roma'}))",x:"Prodotti 1, 3 e 2."}
],[
{t:"fl",q:"Completa",c:'Raggruppa ___',o:["per","con","in","da"],a:0,x:"Raggruppa per."},
{t:"mc",q:"In Power BI di solito si caricano…",o:["I dati di dettaglio, lasciando i totali ai visual e al modello","Solo i totali","Solo i grafici","Nessun dato"],a:0,x:"Il dettaglio è più flessibile."},
{t:"mc",q:"Che cosa calcola Max?",o:["Il valore più alto del gruppo","Il numero di righe","La media","Il primo valore"],a:0,x:"Massimo."},
{t:"bk",q:"Componi: quando raggruppare in Power Query",w:["quando il dettaglio","è enorme","e non serve"],z2:["sempre,","mai,"],x:"Con giudizio."},
{t:"mc",q:"Raggruppando per City e Anno la tabella Vendite, quante righe?",tbl:G_VEND,o:["6","3","5","8"],a:0,py:GPYD+"print(len({(r[3],r[1][:4]) for r in V}))",x:"Ogni città ha ordini in entrambi gli anni: 3 × 2."},
{t:"mc",q:"Perché pulire i testi prima di raggruppare?",o:["Varianti dello stesso valore diventano gruppi diversi","Per velocità","Per i colori","Non serve"],a:0,x:"Roma e roma."},
{t:"mc",q:"Raggruppando la tabella Vendite per City con Somma di Amount, quanto vale Milano?",tbl:G_VEND,o:["85","45","40","2"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[3]=='Milano'))",x:"45 + 40."}
],[
{t:"mc",q:"Con la tabella Vendite, raggruppa per City con Max di Amount: quale città ha il massimo più alto?",tbl:G_VEND,o:["Roma","Milano","Napoli","Pari"],a:0,x:"Roma 90, Napoli 60, Milano 45."},
{t:"mc",q:"Trova l'errore: per contare i clienti diversi per città hai usato Conta righe.",o:["Conta righe conta gli ordini: serve Conteggio righe distinte sul cliente","Serviva Somma","Serviva Media","Non ci sono errori"],a:0,x:"Righe e valori distinti sono cose diverse."},
{t:"or",q:"Metti in ordine: l'ultimo ordine di ogni cliente in Power Query",w:["Raggruppa per cliente con Max della data","Unisci il risultato con le vendite su cliente e data","Espandere le colonne dell'ordine","Controllare i casi con due ordini nello stesso giorno"],x:"Raggruppa e unisci."},
{t:"mc",q:"Con la tabella Vendite, raggruppa per anno (dalla data) con Somma di Amount: quanto vale il 2025?",tbl:G_VEND,o:["279","115","394","174"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[1][:4]=='2025'))",x:"24 + 45 + 60 + 60 + 90."},
{t:"mc",q:"Hai 500 milioni di righe di log e ti servono solo i totali giornalieri. Dove raggruppi?",m:1,o:["Il più a monte possibile: nella fonte o in Power Query","Nel report","Nel Service","Non raggruppi"],a:0,x:"Il dettaglio enorme che non serve si riduce subito."},
{t:"mc",q:"Con la tabella Vendite, raggruppa per City con Conta righe, poi filtra Conta > 2. Quante righe restano?",tbl:G_VEND,o:["1","2","3","0"],a:0,x:"Solo Roma ha 4 ordini."},
{t:"mc",q:"Ultima domanda del Granaio: che cosa produce Raggruppa per?",o:["Una riga per gruppo con le aggregazioni scelte","Un grafico","Una tabella più lunga","Una relazione"],a:0,x:"Il riepilogo."}
]);

/* ---------- Piano 14 · Astrolabio · parametri e cartelle ---------- */
const B14=mkFloor(14,"Astrolabio","Parametri e cartelle",DALIA,
"L'osservatorio degli astronomi, dove un solo strumento regolabile punta qualsiasi stella. Qui si impara a rendere le query flessibili.",
mkBoss("L'Astronomo Errante","gboss14","«Cambio una manopola e vedo un altro cielo. Le tue query sanno fare lo stesso?»","«Ogni notte un nuovo file cade dal cielo! Li prenderai tutti?»","«Il tuo strumento punta ogni stella. Passa.»","«Il tuo astrolabio è bloccato. Torna.»","Astrolabio d'Oro"),
[
{h:"I parametri",say:"All'Astrolabio basta girare una manopola.",p:["Un <b>parametro</b> è un valore con un nome che le query possono usare: il percorso di una cartella, il nome di un server, una data di inizio. Si crea con <b>Gestisci parametri → Nuovo parametro</b>, con nome, tipo e valore.","Invece di scrivere lo stesso percorso in dieci query, lo scrivi una volta nel parametro."]},
{h:"Usare un parametro",say:"La manopola collegata allo strumento.",p:["Nelle finestre di origine e nei filtri puoi scegliere un parametro al posto di un valore fisso. Nel codice compare con il suo nome, per esempio <code>Sql.Database(ServerName, \"Vendite\")</code>.","Quando cambi il valore del parametro, tutte le query che lo usano si adeguano."]},
{h:"Sviluppo e produzione",say:"Due cieli, uno strumento.",p:["Un uso classico: un parametro per il <b>server</b> o il <b>database</b>. In sviluppo punti al database di test, in produzione a quello vero, cambiando un solo valore.","Nel servizio Power BI i parametri del modello semantico si possono modificare dalle impostazioni, senza riaprire Desktop."]},
{h:"Il connettore Cartella",say:"Tutte le stelle di una costellazione.",p:["Recupera dati → <b>Cartella</b> legge tutti i file di una cartella. Con <b>Combina file</b> Power Query usa un file di esempio per capire la struttura, applica gli stessi passaggi a tutti e li accoda.","Ogni mese basta mettere il nuovo file nella cartella e aggiornare. La colonna <b>Source.Name</b> dice da quale file viene ogni riga."]},
{h:"Le query di supporto",say:"Gli ingranaggi nascosti.",p:["Combina file crea un gruppo di query di supporto: un <b>file di esempio</b>, una <b>funzione</b> e la query <b>Trasforma file di esempio</b>.","Per cambiare la pulizia di tutti i file si modifica <b>Trasforma file di esempio</b>: le modifiche valgono per ogni file della cartella."]},
{h:"Errori tipici",say:"L'Astronomo si perde tra le stelle.",p:["<b>Percorsi scritti a mano</b> in molte query invece di un parametro.","<b>File estranei nella cartella</b> (un vecchio file, un file temporaneo): filtrali per estensione o nome.","<b>File con struttura diversa</b> dall'esempio: colonne mancanti o errori.","<b>Modificare la query finale</b> invece di Trasforma file di esempio."]}
],[
{z:1,t:"mc",q:"Che cos'è un parametro in Power Query?",o:["Un valore con un nome riusabile dalle query","Un tipo di grafico","Una colonna","Un filtro del report"],a:0,x:"Una manopola."},
{z:1,t:"mc",q:"Dove si crea un parametro?",m:1,o:["Gestisci parametri","Vista Modello","Riquadro Filtri","Service"],a:0,x:"Home → Gestisci parametri."},
{z:1,t:"mc",q:"Che cosa fa Combina file?",o:["Applica gli stessi passaggi a tutti i file della cartella e li accoda","Unisce le colonne","Cancella i file","Comprime la cartella"],a:0,x:"Un file d'esempio per tutti."},
{z:1,t:"mc",q:"Che cosa contiene Source.Name?",o:["Il nome del file di origine di ogni riga","Il nome della query","Il nome del server","Niente"],a:0,x:"Utile per sapere il mese."},
{z:1,t:"mc",q:"Quale query modifichi per cambiare la pulizia di tutti i file?",o:["Trasforma file di esempio","La query finale","Il file di esempio","Nessuna"],a:0,x:"Vale per ogni file."},
{z:2,t:"fl",q:"Il connettore per tutti i file",c:'Recupera dati → ___',o:["Cartella","Excel","Web","SQL"],a:0,x:"Cartella."},
{z:2,t:"fl",q:"Il nome del server in un parametro",c:'Sql.Database(___, "Vendite")',o:["ServerName","\"ServerName\"","[ServerName]","#ServerName"],a:0,x:"Il nome del parametro, senza virgolette."},
{z:2,t:"bk",q:"Componi: un nuovo parametro",w:["nome DataInizio,","tipo Data,","valore 01/01/2025"],z2:["tipo Grafico,","colonna Data,"],x:"Nome, tipo, valore."},
{z:2,t:"fl",q:"Il file usato per capire la struttura",c:'File di ___',o:["esempio","prova","base","origine"],a:0,x:"File di esempio."},
{z:2,t:"or",q:"Metti in ordine: caricare tutti i file mensili",w:["Recupera dati → Cartella","Scegliere la cartella","Combina file e scegliere il file di esempio","Sistemare Trasforma file di esempio","Chiudi e applica"],x:"Una volta per tutte."},
{z:3,t:"mc",q:"Nella cartella ci sono 12 file mensili con 100 righe ciascuno. Quante righe dopo Combina file?",o:["1200","100","12","1212"],a:0,x:"Tutti accodati."},
{z:3,t:"mc",q:"Nella cartella c'è anche un file «note.txt». Che cosa succede combinando?",o:["Errore o righe strane: va filtrato per estensione","Viene ignorato da solo","Diventa una colonna","Niente"],a:0,x:"Filtra Extension = .xlsx o .csv."},
{z:3,t:"mc",q:"Dieci query leggono dallo stesso server di test. Devi passare a produzione. Senza parametro?",o:["Modifichi dieci origini a mano","Cambi un valore","Pubblichi","Niente"],a:0,x:"Con un parametro: un valore."},
{z:3,t:"mc",q:"Il file di aprile ha una colonna in meno degli altri. Che cosa succede?",o:["Errori o null in quella colonna per le righe di aprile","Aprile viene ignorato","Gli altri file si adeguano","Niente"],a:0,x:"Le strutture devono essere coerenti."},
{z:3,t:"mc",q:"Vuoi caricare solo le vendite dopo una certa data, regolabile. Che cosa usi?",o:["Un parametro di tipo Data nel filtro","Un grafico","Un merge","Un raggruppamento"],a:0,x:"Una manopola per il filtro."}
],[
{t:"fl",q:"Completa",c:'Gestisci ___',o:["parametri","query","righe","pagine"],a:0,x:"Gestisci parametri."},
{t:"mc",q:"Cambiando il valore di un parametro…",o:["Tutte le query che lo usano si adeguano","Solo una query cambia","Niente","Il report si cancella"],a:0,x:"Per questo si usa."},
{t:"mc",q:"Un uso classico dei parametri è…",o:["Passare dal database di test a quello di produzione","Colorare i grafici","Ordinare le colonne","Scrivere DAX"],a:0,x:"Sviluppo e produzione."},
{t:"bk",q:"Componi: le query di supporto di Combina file",w:["file di esempio,","funzione,","Trasforma file di esempio"],z2:["grafico di esempio,","slicer,"],x:"Il gruppo creato."},
{t:"mc",q:"Ogni mese arriva un file nuovo nella cartella. Che cosa fai?",o:["Aggiorni","Rifai la query","Accodi a mano","Ricrei il report"],a:0,x:"Il resto è automatico."},
{t:"mc",q:"Dove si possono modificare i parametri dopo la pubblicazione?",o:["Nelle impostazioni del modello semantico nel Service","Solo in Desktop","Da nessuna parte","Nel report"],a:0,x:"Senza riaprire Desktop."},
{t:"mc",q:"Perché tenere Source.Name?",o:["Per sapere da quale file viene ogni riga","Per ordinare","Per i colori","Non serve"],a:0,x:"Tracciabilità."}
],[
{t:"mc",q:"Trova l'errore: hai sistemato i tipi nella query finale combinata, ma i file nuovi hanno ancora i tipi sbagliati in alcune colonne.",o:["Andava modificata Trasforma file di esempio","Servono più file","Va cambiato il file di esempio","Non ci sono errori"],a:0,x:"La pulizia comune vive lì."},
{t:"or",q:"Metti in ordine: rendere il report pronto per la produzione",w:["Creare i parametri Server e Database","Usarli nelle origini al posto dei valori fissi","Provare con il database di test","Pubblicare","Impostare i valori di produzione nel Service"],x:"Un solo punto da cambiare."},
{t:"mc",q:"Vuoi la colonna Mese dai nomi dei file «vendite_2026-03.csv». Da dove la ricavi?",m:1,o:["Da Source.Name, estraendo il testo","Dalla data di modifica del file","Dal parametro","Non si può"],a:0,x:"Il nome del file porta l'informazione."},
{t:"mc",q:"Nella cartella finiscono anche i file temporanei «~$vendite.xlsx» di Excel aperto. Che cosa fai?",o:["Filtri i nomi che iniziano con ~$ prima di combinare","Niente","Chiudi Power BI","Cambi cartella ogni giorno"],a:0,x:"File da escludere."},
{t:"mc",q:"Un parametro di tipo Testo contiene un percorso. Il collega che apre il .pbix ha la cartella altrove. Che cosa cambia?",o:["Solo il valore del parametro","Tutte le query","Il modello","Niente: non si può"],a:0,x:"Un punto solo."},
{t:"mc",q:"Combini 12 file e uno ha l'intestazione su due righe. Che cosa succede?",o:["Le righe di quel file saranno sbagliate: i file devono avere la stessa struttura","Power Query lo sistema da solo","Viene ignorato","Niente"],a:0,x:"Struttura coerente."},
{t:"mc",q:"Ultima domanda dell'Astrolabio: che cosa rende flessibile una query?",o:["Parametri e connettori che leggono tutto ciò che arriva","Valori scritti a mano","Più colonne","Più grafici"],a:0,x:"Meno modifiche manuali."}
]);

/* ---------- Piano 15 · Papiro · il linguaggio M ---------- */
const B15=mkFloor(15,"Papiro","Il linguaggio M e il query folding",DALIA,
"Una biblioteca di papiri dove ogni ricetta del regno è scritta riga per riga. Qui si impara a leggere il codice dietro i passaggi.",
mkBoss("Lo Scriba del Papiro","gboss15","«Ogni tuo clic è stato scritto su questo papiro. Sai leggerlo, riga per riga?»","«Ora il papiro si allunga! Let, in, each, ovunque!»","«Sai leggere i papiri antichi. L'isola è tua.»","«Il papiro si è sbriciolato nelle tue mani. Torna.»","Papiro Dorato"),
[
{h:"L'editor avanzato",say:"Al Papiro si legge la ricetta intera.",p:["Home → <b>Editor avanzato</b> mostra il codice M completo della query. Ogni passaggio applicato è una riga.","Non serve diventare esperti di M: saperlo leggere basta per capire una query, correggerla e copiare una ricetta da una query all'altra."]},
{h:"let e in",say:"La struttura del papiro.",p:["Una query M è un blocco <code>let … in</code>. Dentro <code>let</code> ci sono i passaggi, ognuno con un nome, separati da virgole; ogni passaggio usa il precedente. Dopo <code>in</code> c'è il nome del passaggio restituito, di solito l'ultimo.","I nomi con spazi si scrivono come <code>#\"Colonne rimosse\"</code>."],code:'let\n    Origine = Csv.Document(File.Contents("vendite.csv")),\n    #"Intestazioni alzate" = Table.PromoteHeaders(Origine),\n    #"Tipo modificato" = Table.TransformColumnTypes(#"Intestazioni alzate", {{"Amount", type number}}),\n    #"Righe filtrate" = Table.SelectRows(#"Tipo modificato", each [Amount] > 0)\nin\n    #"Righe filtrate"'},
{h:"each",say:"La parola che si ripete ovunque.",p:["<code>each [Amount] &gt; 0</code> è una piccola <b>funzione</b> applicata a ogni riga: «per ogni riga, Amount è maggiore di zero?». È una scorciatoia per <code>(_) =&gt; _[Amount] &gt; 0</code>.","La trovi nei filtri, nelle colonne personalizzate, nei raggruppamenti: è come la lambda di Python."]},
{h:"Il query folding",say:"Far lavorare la fonte.",p:["Con le fonti che lo supportano (i database), Power Query prova a tradurre i passaggi in una <b>query nella lingua della fonte</b> (per esempio SQL) e farla eseguire lì: è il <b>query folding</b>. Filtri e colonne rimosse vengono applicati dal database, che restituisce solo ciò che serve.","Tasto destro su un passaggio → <b>Visualizza query nativa</b>: se è attivo, quel passaggio viene ancora eseguito dalla fonte."]},
{h:"Mantenere il folding",say:"Non spezzare il filo.",p:["Alcuni passaggi interrompono il folding (molte colonne personalizzate complesse, operazioni che la fonte non sa fare): da lì in poi tutto viene fatto da Power Query, sui dati già scaricati.","Regola pratica: <b>filtri e rimozione di colonne all'inizio</b>, trasformazioni complesse dopo. Con file CSV ed Excel il folding non esiste: il problema non si pone."]},
{h:"Errori tipici",say:"Lo Scriba confonde chi legge in fretta.",p:["<b>Virgola mancante</b> tra due passaggi, o virgola in più prima di in.","<b>Riferirsi al passaggio sbagliato</b>: ogni passaggio deve usare il precedente.","<b>M distingue maiuscole e minuscole</b>: table.selectrows non esiste.","<b>Spezzare il folding</b> all'inizio con un database di milioni di righe."]}
],[
{z:1,t:"mc",q:"Dove si legge tutto il codice M di una query?",o:["Editor avanzato","Barra della formula","Vista Report","Service"],a:0,x:"Home → Editor avanzato."},
{z:1,t:"mc",q:"Che cosa c'è dopo in in una query M?",o:["Il passaggio restituito, di solito l'ultimo","Il primo passaggio","Il nome della query","Niente"],a:0,x:"Il risultato."},
{z:1,t:"mc",q:"Che cosa significa each [Amount] > 0?",m:1,o:["Per ogni riga, Amount è maggiore di zero?","Somma tutti gli Amount","Il primo Amount","Errore"],a:0,x:"Una funzione per ogni riga."},
{z:1,t:"mc",q:"Che cos'è il query folding?",o:["Tradurre i passaggi nella lingua della fonte ed eseguirli lì","Piegare le colonne","Comprimere il file","Un tipo di join"],a:0,x:"Il database lavora per te."},
{z:1,t:"mc",q:"Come si scrive un nome di passaggio con spazi?",o:['#"Colonne rimosse"','[Colonne rimosse]','"Colonne rimosse"','Colonne_rimosse'],a:0,x:"#\"…\"."},
{z:2,t:"fl",q:"La struttura di una query",c:'___\n    Origine = …,\n    Passo2 = …\nin\n    Passo2',o:["let","begin","query","with"],a:0,x:"let."},
{z:2,t:"fl",q:"Il filtro per riga",c:'Table.SelectRows(Origine, ___ [City] = "Roma")',o:["each","for","where","if"],a:0,x:"each."},
{z:2,t:"bk",q:"Componi: un passaggio che filtra",w:['#"Righe filtrate" =','Table.SelectRows(#"Tipo modificato",','each [Amount] > 0)'],z2:["WHERE Amount > 0","each Amount > 0"],x:"Nome, funzione, condizione."},
{z:2,t:"fl",q:"Per vedere se un passaggio è ancora eseguito dalla fonte",c:'Visualizza query ___',o:["nativa","avanzata","finale","sorgente"],a:0,x:"Visualizza query nativa."},
{z:2,t:"or",q:"Metti in ordine una query M",w:["let","    Origine = …,",'    #"Tipo modificato" = …(Origine, …),','    #"Righe filtrate" = …(#"Tipo modificato", …)',"in",'    #"Righe filtrate"'],x:"Ogni passaggio usa il precedente."},
{z:3,t:"mc",q:"Trova l'errore",c:'let\n    Origine = Excel.Workbook(File.Contents("v.xlsx")),\n    Foglio = Origine{0}[Data]\n    Intestazioni = Table.PromoteHeaders(Foglio)\nin\n    Intestazioni',o:["Manca la virgola dopo il passaggio Foglio","in è sbagliato","Origine{0} non esiste","Non ci sono errori"],a:0,x:"I passaggi sono separati da virgole."},
{z:3,t:"mc",q:"Trova l'errore",c:'let\n    Origine = Sql.Database("srv", "db"),\n    Filtrate = Table.SelectRows(Origine, each [Year] = 2026),\n    Colonne = Table.RemoveColumns(Origine, {"Note"})\nin\n    Colonne',o:["Colonne usa Origine invece di Filtrate: il filtro viene perso","Manca each","in è sbagliato","Non ci sono errori"],a:0,x:"Ogni passaggio deve usare il precedente."},
{z:3,t:"mc",q:"Con un database da 100 milioni di righe, dove metti il filtro sull'anno?",o:["All'inizio, così il database lo esegue e manda solo le righe utili","Alla fine","Nel report","Non serve"],a:0,x:"Folding."},
{z:3,t:"mc",q:"Visualizza query nativa è grigio su un passaggio. Che cosa significa?",o:["Da quel passaggio il folding si è interrotto (o la fonte non lo supporta)","La query è sbagliata","Il passaggio è vuoto","Niente"],a:0,x:"Da lì lavora Power Query."},
{z:3,t:"mc",q:"Il folding conta per un file CSV?",o:["No: un file non esegue query, lo legge Power Query","Sì, sempre","Solo con i filtri","Solo nel Service"],a:0,x:"Solo con fonti che sanno eseguire query."}
],[
{t:"fl",q:"Completa",c:'let\n    …\n___\n    #"Ultimo passaggio"',o:["in","return","end","out"],a:0,x:"in."},
{t:"mc",q:"A che cosa assomiglia each in Python?",o:["A una lambda","A un for","A un import","A una classe"],a:0,x:"Una piccola funzione."},
{t:"mc",q:"M distingue maiuscole e minuscole?",o:["Sì","No","Solo nei nomi delle colonne","Solo in let"],a:0,x:"Table.SelectRows, non table.selectrows."},
{t:"bk",q:"Componi: la regola pratica del folding",w:["filtri e colonne rimosse","all'inizio,","trasformazioni complesse dopo"],z2:["grafici all'inizio,","filtri alla fine,"],x:"Lascia lavorare la fonte."},
{t:"mc",q:"Ogni passaggio di una query M usa di solito…",o:["Il passaggio precedente","Il primo","L'ultimo","Nessuno"],a:0,x:"Una catena."},
{t:"mc",q:"Perché saper leggere M è utile anche senza scriverlo?",o:["Per capire, correggere e copiare le ricette","Non serve","Per i colori","Per pubblicare"],a:0,x:"Leggere basta."},
{t:"mc",q:"each [Amount] > 0 è una scorciatoia per…",o:["(_) => _[Amount] > 0","SUM(Amount)","Amount > 0 per la prima riga","Niente"],a:0,x:"Una funzione con un parametro _."}
],[
{t:"mc",q:"Che cosa restituisce questa query, se Origine ha 10 righe di cui 4 con Amount ≤ 0?",c:'let\n    Origine = Vendite,\n    Positivi = Table.SelectRows(Origine, each [Amount] > 0)\nin\n    Origine',o:["Tutte le 10 righe: dopo in c'è Origine","6 righe","4 righe","Errore"],a:0,x:"Conta il passaggio scritto dopo in."},
{t:"mc",q:"Trova l'errore",c:'Table.SelectRows(Origine, each [City] == "Roma")',o:["In M l'uguaglianza si scrive con un solo =","each è sbagliato","Mancano le parentesi quadre","Non ci sono errori"],a:0,x:"= per confrontare."},
{t:"or",q:"Metti in ordine i passaggi per un buon folding su SQL Server",w:["Origine dal database","Filtrare l'anno","Rimuovere le colonne inutili","Colonne personalizzate complesse","Unire con un file Excel"],x:"Ciò che la fonte sa fare, prima."},
{t:"mc",q:"Copi l'Editor avanzato di una query e lo incolli in una query vuota. Che cosa ottieni?",m:1,o:["La stessa ricetta, pronta da adattare","Un errore sempre","Un grafico","Niente"],a:0,x:"Le ricette si condividono così."},
{t:"mc",q:"Un passaggio Table.AddColumn(… each [Qty] * [Price]) che cosa crea?",o:["Una colonna con Qty per Price di ogni riga","Una somma totale","Un filtro","Un errore"],a:0,x:"each per ogni riga."},
{t:"mc",q:"Unisci una tabella SQL con un file Excel all'inizio della query. Effetto sul folding?",o:["Si interrompe: la fonte SQL non conosce il file","Nessuno","Migliora","Il file viene caricato nel database"],a:0,x:"Fonti diverse non si piegano insieme."},
{t:"mc",q:"Ultima domanda del Papiro: che cosa sono i passaggi applicati?",o:["Righe di codice M dentro un blocco let … in","Grafici","Formule DAX","Filtri del report"],a:0,x:"Ogni clic è una riga."}
]);

PBFLOORS.push(B11,B12,B13,B14,B15);
