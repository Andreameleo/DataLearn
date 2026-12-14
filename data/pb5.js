/* DataLeveling · Regno d'Oro (Power BI) · Isola V · DAX I (piani 21-25) */
const CRISALIDE={name:"Maestra Crisalide",img:"gmaestro5"};
const G_RIGHE={n:"Righe",c:["Riga","Qty","Price"],r:[[1,2,10],[2,3,5],[3,1,20]]};

/* ---------- Piano 21 · Bilancino · colonne calcolate e misure ---------- */
const B21=mkFloor(21,"Bilancino","Colonne calcolate e misure",CRISALIDE,
"La bottega dell'orafo, dove un bilancino di precisione pesa l'oro grammo per grammo. Qui si impara il linguaggio dei calcoli: DAX.",
mkBoss("L'Orafo del Bilancino","gboss21","«Peso ogni grammo una volta, oppure peso tutto il tesoro quando me lo chiedi. Sai quale bilancia usare?»","«Ora pesano tutti insieme! Colonne, misure, righe, totali!»","«La tua bilancia è precisa. Passa.»","«Hai pesato male il tesoro. Torna.»","Bilancino d'Oro"),
[
{h:"DAX",say:"Sono Crisalide. Al Bilancino ogni calcolo ha il suo posto.",p:["<b>DAX</b> (Data Analysis Expressions) è il linguaggio delle formule del modello di Power BI. Somiglia alle formule di Excel, ma lavora su <b>tabelle e colonne</b>, non su celle.","Le colonne si scrivono come <code>Tabella[Colonna]</code>: <code>Vendite[Amount]</code>. Con DAX si creano due cose diverse: colonne calcolate e misure."]},
{h:"Le colonne calcolate",say:"Pesare ogni grammo, una volta.",p:["Una <b>colonna calcolata</b> (Modellazione → Nuova colonna) aggiunge una colonna a una tabella: la formula viene calcolata <b>riga per riga</b> all'aggiornamento dei dati e il risultato viene <b>salvato</b> nel modello.","Si usa quando serve un valore per ogni riga da usare come categoria o filtro: una fascia, un'etichetta."],code:'Fascia = IF(Vendite[Amount] >= 50, "Alto", "Basso")'},
{h:"Le misure",say:"Pesare il tesoro quando serve.",p:["Una <b>misura</b> (Modellazione → Nuova misura) è un calcolo che <b>aggrega</b> molte righe e viene eseguito <b>al momento</b>, ogni volta che un visual la mostra, tenendo conto dei filtri attivi. Non occupa spazio: il risultato non viene salvato.","La stessa misura dà il totale generale in una scheda, il totale di Roma in una barra, quello di gennaio in un altro grafico."],code:'Vendite Totali = SUM(Vendite[Amount])'},
{h:"Quale scegliere",say:"La bilancia giusta.",p:["<b>Misura</b> per tutto ciò che è un numero da mostrare nei Valori: totali, medie, percentuali, confronti. È la scelta giusta nella grande maggioranza dei casi.","<b>Colonna calcolata</b> solo quando serve un valore riga per riga da mettere sull'asse, in uno slicer o in un filtro. Ogni colonna calcolata rende il modello più pesante; se può essere fatta in Power Query o nella fonte, meglio lì."]},
{h:"Scrivere bene le misure",say:"Etichette chiare sul bilancino.",p:["Dai nomi leggibili (Vendite Totali, non Misura 1) e un formato. Una misura si riusa dentro altre misure scrivendo solo il nome tra parentesi quadre: <code>[Vendite Totali]</code>, senza tabella.","Molti raccolgono le misure in una tabella apposita, vuota, solo per tenerle in ordine.","Trascinare un campo nei Valori crea una misura <b>implicita</b> (Somma di Amount); scrivere la tua misura (esplicita) è più chiaro e riusabile."]},
{h:"Errori tipici",say:"L'Orafo pesa male per i frettolosi.",p:["<b>Colonne calcolate per i totali</b>: occupano spazio e non rispondono ai filtri come una misura.","<b>Colonna senza tabella</b>: in DAX si scrive Vendite[Amount]; [Amount] da solo indica una misura.","<b>Misure con nomi generici</b>.","<b>Calcolare in DAX</b> ciò che è più semplice in Power Query (pulizia, fasce fisse)."]}
],[
{z:1,t:"mc",q:"Che cos'è DAX?",o:["Il linguaggio delle formule del modello di Power BI","Il linguaggio di Power Query","Un tipo di grafico","Un database"],a:0,x:"Data Analysis Expressions."},
{z:1,t:"mc",q:"Quando viene calcolata una colonna calcolata?",m:1,o:["All'aggiornamento dei dati, riga per riga, e salvata","Ogni volta che un visual la mostra","Mai","Solo nel Service"],a:0,x:"È salvata nel modello."},
{z:1,t:"mc",q:"Quando viene calcolata una misura?",o:["Al momento, ogni volta che un visual la mostra, con i filtri attivi","All'aggiornamento","Una volta sola","Mai"],a:0,x:"Non è salvata."},
{z:1,t:"mc",q:"Come si scrive la colonna Amount della tabella Vendite in DAX?",o:["Vendite[Amount]","Vendite.Amount","[Vendite]Amount","Amount(Vendite)"],a:0,x:"Tabella[Colonna]."},
{z:1,t:"mc",q:"Che cosa conviene usare per un totale da mostrare nei Valori?",o:["Una misura","Una colonna calcolata","Una tabella","Un parametro"],a:0,x:"Quasi sempre misure."},
{z:2,t:"fl",q:"La misura del totale",c:'Vendite Totali = ___(Vendite[Amount])',o:["SUM","TOTAL","ADD","PLUS"],a:0,x:"SUM."},
{z:2,t:"fl",q:"Riusare una misura in un'altra",c:'Vendite IVA = ___ * 1.22',o:["[Vendite Totali]","Vendite[Vendite Totali]","SUM(Vendite Totali)","\"Vendite Totali\""],a:0,x:"Il nome della misura tra parentesi quadre."},
{z:2,t:"bk",q:"Componi una colonna calcolata",w:["Fascia =","IF(Vendite[Amount] >= 50,",'"Alto", "Basso")'],z2:["SUM(Vendite[Amount])","[Fascia]"],x:"Un valore per riga."},
{z:2,t:"fl",q:"Il comando per una misura",c:'Modellazione → Nuova ___',o:["misura","colonna","tabella","pagina"],a:0,x:"Nuova misura."},
{z:2,t:"or",q:"Metti in ordine: creare una misura pulita",w:["Selezionare la tabella in cui salvarla","Modellazione → Nuova misura","Scrivere nome e formula","Impostare il formato","Usarla in un visual"],x:"Nome, formula, formato."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanto vale Vendite Totali = SUM(Vendite[Amount]) in una scheda senza filtri?",tbl:G_VEND,o:["394","8","279","49,25"],a:0,py:GPYD+"print(sum(r[5] for r in V))",x:"La somma di tutti gli importi."},
{z:3,t:"mc",q:"La stessa misura in un grafico per City: quanto vale la barra di Milano?",tbl:G_VEND,o:["85","394","45","40"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[3]=='Milano'))",x:"La misura risponde ai filtri del visual."},
{z:3,t:"mc",q:"Con la colonna calcolata Fascia = IF(Vendite[Amount] >= 50, \"Alto\", \"Basso\"), quante righe sono «Alto»?",tbl:G_VEND,o:["3","5","4","2"],a:0,py:GPYD+"print(sum(1 for r in V if r[5]>=50))",x:"60, 60, 90."},
{z:3,t:"mc",q:"Un collega crea la colonna calcolata Totale = SUM(Vendite[Amount]) nella tabella Vendite. Che cosa contiene ogni riga?",tbl:G_VEND,o:["394: il totale di tutta la tabella, ripetuto","L'importo della riga","Zero","Errore"],a:0,x:"Per un totale serve una misura."},
{z:3,t:"mc",q:"Vuoi uno slicer con «Alto» e «Basso». Misura o colonna?",o:["Colonna (calcolata, o meglio in Power Query): serve un valore per riga","Misura","Nessuna delle due","Una tabella"],a:0,x:"Gli slicer usano colonne."}
],[
{t:"fl",q:"Completa",c:'Totale Qty = SUM(Vendite___)',o:["[Qty]",".Qty","(Qty)","{Qty}"],a:0,x:"Vendite[Qty]."},
{t:"mc",q:"Una misura occupa spazio nel modello?",o:["No, viene calcolata al momento","Sì, come una colonna","Solo con i filtri","Solo nel Service"],a:0,x:"Non è salvata."},
{t:"mc",q:"Che cos'è una misura implicita?",o:["Quella creata trascinando un campo nei Valori","Una misura nascosta","Una colonna","Un errore"],a:0,x:"Somma di Amount."},
{t:"bk",q:"Componi: dove si usano le colonne calcolate",w:["sull'asse,","negli slicer,","nei filtri"],z2:["nei totali,","nelle schede,"],x:"Valori riga per riga."},
{t:"mc",q:"[Vendite Totali] senza tabella indica…",o:["Una misura","Una colonna","Una tabella","Un errore"],a:0,x:"Le colonne vogliono la tabella."},
{t:"mc",q:"Dove conviene fare una fascia fissa se possibile?",o:["In Power Query o nella fonte","In una misura","Nel titolo","Nel Service"],a:0,x:"Il modello resta leggero."},
{t:"mc",q:"Perché raccogliere le misure in una tabella apposita?",o:["Per tenerle in ordine e trovarle subito","È obbligatorio","Per velocità","Per i colori"],a:0,x:"Organizzazione."}
],[
{t:"mc",q:"Con la tabella Vendite e Vendite IVA = [Vendite Totali] * 1.22, quanto vale la misura per Napoli?",tbl:G_VEND,o:["109,8","90","110","394"],a:0,py:GPYD+"print(str(round(sum(r[5] for r in V if r[3]=='Napoli')*1.22,1)).replace('.',','))",x:"90 × 1,22."},
{t:"mc",q:"Trova l'errore",c:'Vendite Totali = SUM([Amount])',o:["Manca la tabella: Vendite[Amount]","SUM è sbagliato","Manca il formato","Non ci sono errori"],a:0,x:"[Amount] da solo indicherebbe una misura."},
{t:"or",q:"Metti in ordine: misure che si appoggiano una sull'altra",w:["Vendite Totali = SUM(Vendite[Amount])","Qty Totale = SUM(Vendite[Qty])","Vendite IVA = [Vendite Totali] * 1.22"],x:"Le misure di base prima."},
{t:"mc",q:"Con la tabella Vendite, la misura Qty Totale = SUM(Vendite[Qty]) in un grafico per City: quanto vale Roma?",tbl:G_VEND,o:["8","4","219","3"],a:0,py:GPYD+"print(sum(r[4] for r in V if r[3]=='Roma'))",x:"3 + 2 + 2 + 1."},
{t:"mc",q:"Il modello ha 40 colonne calcolate con totali per mese, città e prodotto. Che cosa proponi?",o:["Sostituirle con poche misure: rispondono ai filtri","Aggiungerne altre","Lasciarle","Convertirle in testo"],a:0,x:"Le misure si adattano a ogni visual."},
{t:"mc",q:"Che cosa cambia tra la stessa misura in una scheda e in una barra di un grafico?",m:1,o:["I filtri: la scheda vede tutto, la barra solo la sua categoria","Niente","La formula","Il formato"],a:0,x:"La misura è una, i risultati dipendono dal visual."},
{t:"mc",q:"Ultima domanda del Bilancino: la regola d'oro?",o:["Misure per i numeri da mostrare, colonne solo per valori riga per riga","Sempre colonne","Sempre misure, anche per gli slicer","Né l'una né l'altra"],a:0,x:"Il cuore di DAX."}
]);

/* ---------- Piano 22 · Tesoro · le aggregazioni ---------- */
const B22=mkFloor(22,"Tesoro","Le aggregazioni",CRISALIDE,
"La stanza del tesoro del sultano, dove le monete vengono contate, pesate e divise per conio. Qui si impara a riassumere i numeri.",
mkBoss("Il Guardiano del Tesoro","gboss22","«Quante monete? Quanti conii diversi? Qual è la più pesante? Rispondi, o il tesoro resta chiuso.»","«Ora conto in mille modi! Righe, valori, distinti, vuoti!»","«Hai contato il tesoro alla perfezione. Passa.»","«I tuoi conti non tornano. Torna.»","Moneta del Sultano"),
[
{h:"Somme e medie",say:"Al Tesoro si contano le monete.",p:["Le funzioni di aggregazione prendono una colonna e la riducono a un numero, rispettando i filtri: <code>SUM</code> somma, <code>AVERAGE</code> fa la media, <code>MIN</code> e <code>MAX</code> danno il più piccolo e il più grande."],code:'Vendite Totali = SUM(Vendite[Amount])\nImporto Medio = AVERAGE(Vendite[Amount])\nOrdine Max = MAX(Vendite[Amount])',out:"394\n49,25\n90"},
{h:"Contare le righe",say:"Quante monete nel forziere.",p:["<code>COUNTROWS(Vendite)</code> conta le righe di una tabella: il numero di ordini. È il conteggio più usato e il più sicuro.","<code>COUNT(Vendite[Amount])</code> conta i valori non vuoti di una colonna; <code>COUNTBLANK</code> conta quelli vuoti."],code:'Ordini = COUNTROWS(Vendite)',out:"8"},
{h:"Contare i distinti",say:"Quanti conii diversi.",p:["<code>DISTINCTCOUNT(Vendite[City])</code> conta i valori <b>diversi</b> di una colonna: quante città hanno comprato, quanti clienti diversi, quanti prodotti venduti.","È diverso da COUNTROWS: un cliente con dieci ordini conta 10 righe ma 1 cliente distinto."],code:'Città Attive = DISTINCTCOUNT(Vendite[City])\nProdotti Venduti = DISTINCTCOUNT(Vendite[ProductKey])',out:"3\n4"},
{h:"Le misure rispondono ai filtri",say:"Lo stesso forziere, stanze diverse.",p:["In una matrice con City sulle righe, ogni cella ricalcola la misura sulle sole righe di quella città. La riga del <b>totale</b> non è la somma delle celle: è la misura calcolata su tutte le righe.","Per somme e conteggi coincide; per medie e distinti no: la media totale non è la media delle medie."],tbl:{c:["City","Ordini","Importo Medio"],r:[["Milano",2,"42,5"],["Napoli",2,"45"],["Roma",4,"54,75"],["Totale",8,"49,25"]]}},
{h:"Vuoti e zero",say:"Le monete che mancano.",p:["Se una misura non trova righe (una città senza vendite in un mese), restituisce <b>vuoto</b> (BLANK), non zero. I visual nascondono le righe in cui tutte le misure sono vuote.","È un comportamento utile: un grafico non si riempie di zeri inutili."]},
{h:"Errori tipici",say:"Il Guardiano chiude il forziere ai distratti.",p:["<b>COUNT su una colonna con vuoti</b> per contare gli ordini: meglio COUNTROWS.","<b>Sommare le medie</b> o fare la media delle medie.","<b>COUNTROWS quando servivano i distinti</b>.","<b>Aspettarsi zero</b> dove la misura dà vuoto."]}
],[
{z:1,t:"mc",q:"Che cosa conta COUNTROWS(Vendite)?",o:["Le righe della tabella Vendite","I valori distinti","Le colonne","Le tabelle"],a:0,x:"Il numero di ordini."},
{z:1,t:"mc",q:"Che cosa conta DISTINCTCOUNT(Vendite[City])?",m:1,o:["Le città diverse","Tutte le righe","Le righe vuote","Le vendite di Roma"],a:0,x:"Valori distinti."},
{z:1,t:"mc",q:"Che cosa restituisce una misura che non trova righe?",o:["Vuoto (BLANK)","Zero","Errore","-1"],a:0,x:"E il visual nasconde la riga."},
{z:1,t:"mc",q:"Che cosa fa AVERAGE(Vendite[Amount])?",o:["La media degli importi delle righe filtrate","La somma","Il conteggio","Il massimo"],a:0,x:"Media."},
{z:1,t:"mc",q:"La riga del totale di una matrice è…",o:["La misura calcolata su tutte le righe","La somma delle celle sempre","Il massimo","Vuota"],a:0,x:"Per le medie la differenza si vede."},
{z:2,t:"fl",q:"Il numero di ordini",c:'Ordini = ___(Vendite)',o:["COUNTROWS","COUNT","SUM","ROWS"],a:0,x:"COUNTROWS."},
{z:2,t:"fl",q:"I clienti diversi",c:'Clienti = ___(Vendite[CustomerID])',o:["DISTINCTCOUNT","COUNTROWS","COUNT","UNIQUE"],a:0,x:"DISTINCTCOUNT."},
{z:2,t:"bk",q:"Componi il valore massimo",w:["Ordine Max =","MAX(","Vendite[Amount])"],z2:["MAXIMUM(","Vendite.Amount)"],x:"MAX."},
{z:2,t:"fl",q:"I valori vuoti di una colonna",c:'Senza Importo = ___(Vendite[Amount])',o:["COUNTBLANK","COUNTEMPTY","BLANKS","ISBLANK"],a:0,x:"COUNTBLANK."},
{z:2,t:"or",q:"Metti in ordine: le schede della panoramica",w:["Vendite Totali = SUM(Vendite[Amount])","Ordini = COUNTROWS(Vendite)","Importo Medio = AVERAGE(Vendite[Amount])","Prodotti Venduti = DISTINCTCOUNT(Vendite[ProductKey])"],x:"Quattro misure di base."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanto vale Ordini = COUNTROWS(Vendite) per Roma?",tbl:G_VEND,o:["4","2","8","219"],a:0,py:GPYD+"print(sum(1 for r in V if r[3]=='Roma'))",x:"Quattro ordini."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanto vale DISTINCTCOUNT(Vendite[ProductKey]) per Roma?",tbl:G_VEND,o:["3","4","2","1"],a:0,py:GPYD+"print(len({r[2] for r in V if r[3]=='Roma'}))",x:"Prodotti 1, 3, 2."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanto vale MIN(Vendite[Amount]) nel 2026?",tbl:G_VEND,o:["30","24","45","40"],a:0,py:GPYD+"print(min(r[5] for r in V if r[1][:4]=='2026'))",x:"40, 30, 45."},
{z:3,t:"mc",q:"Nella matrice d'esempio, la media delle medie delle città sarebbe 47,4. Perché il totale dice 49,25?",o:["Il totale è la media su tutte le 8 righe, non la media delle medie","Errore di Power BI","Per l'arrotondamento","Perché manca un filtro"],a:0,x:"Roma pesa di più: ha 4 ordini."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanto vale AVERAGE(Vendite[Qty]) per Milano?",tbl:G_VEND,o:["3","6","2,5","1"],a:0,py:GPYD+"x=[r[4] for r in V if r[3]=='Milano'];print(int(sum(x)/len(x)))",x:"(1 + 5) / 2."}
],[
{t:"fl",q:"Completa",c:'Importo Medio = ___(Vendite[Amount])',o:["AVERAGE","MEAN","AVG","MEDIA"],a:0,x:"AVERAGE."},
{t:"mc",q:"Un cliente con 10 ordini conta quanto in DISTINCTCOUNT dei clienti?",o:["1","10","0","Dipende"],a:0,x:"Una volta sola."},
{t:"mc",q:"Che cosa conta COUNT(Vendite[Amount])?",o:["I valori non vuoti di Amount","Tutte le righe","I distinti","I vuoti"],a:0,x:"Salta i vuoti."},
{t:"bk",q:"Componi: le città con vendite",w:["Città Attive =","DISTINCTCOUNT(","Vendite[City])"],z2:["COUNTROWS(","SUM("],x:"Distinti."},
{t:"mc",q:"Con la tabella Vendite, quanto vale MAX(Vendite[Qty])?",tbl:G_VEND,o:["5","4","3","19"],a:0,py:GPYD+"print(max(r[4] for r in V))",x:"L'ordine 106."},
{t:"mc",q:"Perché i visual nascondono le righe con misure vuote?",o:["Per non riempirsi di righe senza dati","È un errore","Per i colori","Non lo fanno"],a:0,x:"Comportamento utile."},
{t:"mc",q:"Per contare gli ordini è più sicuro…",o:["COUNTROWS della tabella","COUNT di una colonna che può avere vuoti","SUM degli ID","MAX degli ID"],a:0,x:"Le righe ci sono sempre."}
],[
{t:"mc",q:"Con la tabella Vendite, in una matrice per anno, quanto vale DISTINCTCOUNT(Vendite[City]) per il 2026?",tbl:G_VEND,o:["3","2","1","8"],a:0,py:GPYD+"print(len({r[3] for r in V if r[1][:4]=='2026'}))",x:"Milano, Napoli, Roma."},
{t:"mc",q:"E quanto vale nella riga del totale?",tbl:G_VEND,o:["3","6","5","8"],a:0,x:"Le città distinte di tutte le righe: non 3 + 3."},
{t:"or",q:"Metti in ordine dal più piccolo al più grande, con la tabella Vendite",w:["DISTINCTCOUNT(Vendite[City]) = 3","COUNTROWS(Vendite) = 8","SUM(Vendite[Qty]) = 19","SUM(Vendite[Amount]) = 394"],x:"Quattro misure, quattro risposte."},
{t:"mc",q:"Trova l'errore: per contare i clienti diversi è stata scritta Clienti = COUNTROWS(Vendite).",o:["Conta gli ordini: serve DISTINCTCOUNT(Vendite[CustomerID])","Manca SUM","Va scritta come colonna","Non ci sono errori"],a:0,x:"Righe e distinti."},
{t:"mc",q:"Con la tabella Vendite, quanto vale AVERAGE(Vendite[Amount]) per Napoli nel 2026?",tbl:G_VEND,o:["30","45","60","Vuoto"],a:0,py:GPYD+"x=[r[5] for r in V if r[3]=='Napoli' and r[1][:4]=='2026'];print(sum(x)//len(x))",x:"Una sola vendita: 107."},
{t:"mc",q:"Una matrice Città × Mese mostra celle vuote. Il manager vuole degli zeri. Prima di forzarli che cosa chiedi?",m:1,o:["Se servono davvero: gli zeri rendono visibili tutte le combinazioni, anche quelle senza senso","Niente","Quale colore","Quale font"],a:0,x:"Il vuoto spesso è informazione."},
{t:"mc",q:"Ultima domanda del Tesoro: perché le misure di aggregazione sono «dinamiche»?",o:["Si ricalcolano sui filtri di ogni cella del visual","Cambiano formula","Si aggiornano da sole ogni ora","Non lo sono"],a:0,x:"Una formula, mille risposte."}
]);

/* ---------- Piano 23 · Riparto · operatori e DIVIDE ---------- */
const B23=mkFloor(23,"Riparto","Operatori, percentuali e DIVIDE",CRISALIDE,
"La sala del riparto, dove il bottino di ogni carovana viene diviso in parti giuste. Qui si impara a combinare le misure.",
mkBoss("Lo Spartitore","gboss23","«Ogni parte deve essere giusta, e nessuno può dividere per niente. Sai fare le parti?»","«Ora le carovane arrivano vuote! Dividi per zero, se ne hai il coraggio!»","«Le tue parti sono giuste. Passa.»","«Hai diviso male il bottino. Torna.»","Bilancia del Riparto"),
[
{h:"Misure con gli operatori",say:"Al Riparto ogni parte si calcola.",p:["Le misure si combinano con <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>. Conviene costruire prima le misure di base e poi quelle composte, che le riusano.","Ogni misura composta si ricalcola sui filtri, come quelle di base."],code:'Vendite Totali = SUM(Vendite[Amount])\nQty Totale = SUM(Vendite[Qty])\nPrezzo Medio = [Vendite Totali] / [Qty Totale]'},
{h:"DIVIDE",say:"Mai dividere per niente.",p:["Se il denominatore è zero o vuoto, la divisione con <code>/</code> può dare un risultato infinito o un errore. <code>DIVIDE(numeratore, denominatore)</code> restituisce vuoto in quei casi; con un terzo argomento scegli tu il valore alternativo.","È la regola: per le divisioni tra misure si usa sempre DIVIDE."],code:'Prezzo Medio = DIVIDE([Vendite Totali], [Qty Totale])\nCrescita = DIVIDE([Vendite 2026] - [Vendite 2025], [Vendite 2025], 0)'},
{h:"Le percentuali",say:"Le parti del bottino.",p:["Una percentuale è una divisione con il formato <b>Percentuale</b>: <code>DIVIDE([Ordini Grandi], [Ordini])</code> dà 0,375, che si mostra come 37,5%.","Non si moltiplica per 100 nella formula: ci pensa il formato. Così il valore resta utilizzabile in altri calcoli."]},
{h:"Margini e differenze",say:"Quanto resta nelle mani.",p:["Margine = Ricavi - Costi; Margine % = DIVIDE([Margine], [Ricavi]). Differenza tra due periodi o tra consuntivo e budget: misura meno misura.","Tutte rispondono ai filtri: lo stesso margine % funziona per prodotto, per città, per mese."]},
{h:"Rapporti e livelli",say:"Dividere al livello giusto.",p:["Il prezzo medio va calcolato come rapporto tra <b>totali</b>: DIVIDE(somma degli importi, somma delle quantità). La media dei prezzi delle singole righe è un'altra cosa (lo vedrai al prossimo piano).","Prima di scrivere un rapporto chiediti: al livello di un totale, che cosa voglio dividere per che cosa?"]},
{h:"Errori tipici",say:"Lo Spartitore inganna chi divide in fretta.",p:["<b>/ al posto di DIVIDE</b>: infiniti e celle strane quando il denominatore è vuoto.","<b>Moltiplicare per 100</b> e poi usare anche il formato percentuale: 3750%.","<b>Sommare percentuali</b> di righe diverse.","<b>Rapporti tra colonne</b> invece che tra misure: il calcolo va fatto sui totali."]}
],[
{z:1,t:"mc",q:"Che cosa restituisce DIVIDE(10, 0)?",o:["Vuoto","Infinito","Errore","Zero sempre"],a:0,x:"Senza terzo argomento, vuoto."},
{z:1,t:"mc",q:"A che cosa serve il terzo argomento di DIVIDE?",o:["Al valore da restituire se il denominatore è zero o vuoto","Al formato","Al filtro","A niente"],a:0,x:"Il valore alternativo."},
{z:1,t:"mc",q:"Come si mostra 0,375 come 37,5%?",m:1,o:["Con il formato Percentuale","Moltiplicando per 100","Dividendo per 100","Con un grafico"],a:0,x:"Il formato fa il lavoro."},
{z:1,t:"mc",q:"Le misure composte rispondono ai filtri?",o:["Sì, come quelle di base","No","Solo i totali","Solo nel Service"],a:0,x:"Si ricalcolano sempre."},
{z:1,t:"mc",q:"Come si calcola il prezzo medio dei totali?",o:["DIVIDE(somma importi, somma quantità)","Somma dei prezzi","Media dei prezzi","Importi per quantità"],a:0,x:"Rapporto tra totali."},
{z:2,t:"fl",q:"La divisione sicura",c:'Prezzo Medio = ___([Vendite Totali], [Qty Totale])',o:["DIVIDE","DIV","QUOTIENT","/"],a:0,x:"DIVIDE."},
{z:2,t:"fl",q:"Il margine",c:'Margine = [Ricavi] ___ [Costi]',o:["-","/","*","&"],a:0,x:"Differenza."},
{z:2,t:"bk",q:"Componi il margine percentuale",w:["Margine % =","DIVIDE([Margine],","[Ricavi])"],z2:["[Margine] / 100","* 100"],x:"Con il formato percentuale."},
{z:2,t:"fl",q:"Zero invece di vuoto",c:'DIVIDE([A], [B], ___)',o:["0","BLANK","\"zero\"","-"],a:0,x:"Il terzo argomento."},
{z:2,t:"or",q:"Metti in ordine le misure",w:["Vendite Totali = SUM(Vendite[Amount])","Qty Totale = SUM(Vendite[Qty])","Prezzo Medio = DIVIDE([Vendite Totali], [Qty Totale])"],x:"Prima le basi."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanto vale Prezzo Medio = DIVIDE([Vendite Totali], [Qty Totale]) per Roma?",tbl:G_VEND,o:["27,375","54,75","219","8"],a:0,py:GPYD+"a=sum(r[5] for r in V if r[3]=='Roma');q=sum(r[4] for r in V if r[3]=='Roma');print(str(a/q).replace('.',','))",x:"219 / 8."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanto vale DIVIDE([Vendite Totali], [Qty Totale]) per Milano?",tbl:G_VEND,o:["14,1666…: 85 / 6","42,5","85","6"],a:0,x:"Somma degli importi diviso somma delle quantità."},
{z:3,t:"mc",q:"Una misura Quota Roma = DIVIDE([Vendite Roma], [Vendite Totali]) con formato percentuale, senza filtri, con la tabella Vendite. Quanto mostra?",tbl:G_VEND,o:["55,6%","219%","0,556%","44,4%"],a:0,py:GPYD+"print(str(round(sum(r[5] for r in V if r[3]=='Roma')/sum(r[5] for r in V)*100,1)).replace('.',',')+'%')",x:"219 / 394."},
{z:3,t:"mc",q:"Trova l'errore",c:'Quota % = DIVIDE([Vendite Città], [Vendite Totali]) * 100',o:["Con il formato percentuale mostra 5560%: il * 100 è di troppo","DIVIDE è sbagliato","Manca il terzo argomento","Non ci sono errori"],a:0,x:"Il formato percentuale moltiplica già."},
{z:3,t:"mc",q:"Con [Vendite 2025] = 279 e [Vendite 2026] = 115, quanto vale DIVIDE([Vendite 2026] - [Vendite 2025], [Vendite 2025]) in percentuale?",o:["-58,8%","58,8%","-164%","41,2%"],a:0,py:"print(str(round((115-279)/279*100,1)).replace('.',',')+'%')",x:"(115 - 279) / 279."}
],[
{t:"fl",q:"Completa",c:'Margine % = DIVIDE([Margine], ___)',o:["[Ricavi]","[Costi]","100","[Margine]"],a:0,x:"Rispetto ai ricavi."},
{t:"mc",q:"Perché non moltiplicare per 100 nella formula?",o:["Il formato percentuale lo fa già e il valore resta utilizzabile","Perché è vietato","Per velocità","Non c'è motivo"],a:0,x:"Valori puliti."},
{t:"mc",q:"Che cosa succede con / se il denominatore è vuoto?",o:["Risultati infiniti o strani nelle celle","Vuoto","Zero","Niente"],a:0,x:"Usa DIVIDE."},
{t:"bk",q:"Componi la differenza con il budget",w:["Scostamento =","[Vendite Totali]","- [Budget]"],z2:["+ [Budget]","SUM([Budget])"],x:"Misura meno misura."},
{t:"mc",q:"Le percentuali di righe diverse si possono sommare?",o:["Di solito no: vanno ricalcolate sul totale","Sì, sempre","Solo se sono positive","Solo nel Service"],a:0,x:"Le percentuali non si sommano."},
{t:"mc",q:"Con la tabella Vendite, Prezzo Medio senza filtri vale circa…",tbl:G_VEND,o:["20,74","49,25","394","19"],a:0,py:GPYD+"print(str(round(sum(r[5] for r in V)/sum(r[4] for r in V),2)).replace('.',','))",x:"394 / 19."},
{t:"mc",q:"Le misure composte conviene costruirle…",o:["Riusando le misure di base","Ripetendo tutte le formule","In colonne calcolate","In Power Query"],a:0,x:"Una modifica vale ovunque."}
],[
{t:"mc",q:"Con la tabella Vendite: Ordini Grandi conta le righe con Amount ≥ 50 (3), Ordini = 8. Quanto vale DIVIDE([Ordini Grandi], [Ordini]) in percentuale?",tbl:G_VEND,o:["37,5%","3%","0,375%","62,5%"],a:0,x:"3 / 8."},
{t:"mc",q:"Trova l'errore",c:'Crescita = ([Vendite 2026] - [Vendite 2025]) / [Vendite 2025]',o:["Se Vendite 2025 è vuoto (un prodotto nuovo) la divisione non è sicura: serve DIVIDE","Il segno meno","Le parentesi","Non ci sono errori"],a:0,x:"I prodotti nuovi non hanno l'anno precedente."},
{t:"or",q:"Metti in ordine: costruire un margine percentuale",w:["Ricavi = SUM(Vendite[Amount])","Costi = SUM(Vendite[Cost])","Margine = [Ricavi] - [Costi]","Margine % = DIVIDE([Margine], [Ricavi])","Formato percentuale"],x:"Dalle basi al rapporto."},
{t:"mc",q:"Con la tabella Vendite, Prezzo Medio per Napoli?",tbl:G_VEND,o:["18","45","90","5"],a:0,py:GPYD+"a=sum(r[5] for r in V if r[3]=='Napoli');q=sum(r[4] for r in V if r[3]=='Napoli');print(int(a/q))",x:"90 / 5."},
{t:"mc",q:"In una matrice per città, la riga del totale di Prezzo Medio vale…",tbl:G_VEND,m:1,o:["394 / 19, non la media dei prezzi delle città","La somma dei prezzi delle città","La media dei prezzi delle città","Vuoto"],a:0,x:"La misura sul totale."},
{t:"mc",q:"Un prodotto nuovo non ha vendite nel 2025. Che cosa mostra Crescita = DIVIDE([Vendite 2026] - [Vendite 2025], [Vendite 2025])?",o:["Vuoto: niente percentuale assurda","Infinito","Zero","Errore"],a:0,x:"Il vantaggio di DIVIDE."},
{t:"mc",q:"Ultima domanda del Riparto: qual è la regola per le divisioni tra misure?",o:["Sempre DIVIDE","Sempre /","Sempre * 100","Mai dividere"],a:0,x:"Sicura e chiara."}
]);

/* ---------- Piano 24 · Miniera · gli iteratori ---------- */
const B24=mkFloor(24,"Miniera","Gli iteratori: SUMX e compagni",CRISALIDE,
"Una miniera d'oro scavata nella roccia, dove i minatori esaminano ogni pietra prima di mettere da parte l'oro. Qui si impara a calcolare riga per riga dentro una misura.",
mkBoss("Il Re dei Minatori","gboss24","«Io guardo ogni pietra, una per una. Tu sai scavare riga per riga, o prendi solo i totali?»","«Ora scavo più veloce! Ogni riga, ogni calcolo, poi la somma!»","«Hai estratto tutto l'oro. Passa.»","«Sei rimasto sepolto. Torna.»","Piccone d'Oro"),
[
{h:"Il limite di SUM",say:"Alla Miniera si guarda ogni pietra.",p:["<code>SUM</code> lavora su una colonna sola. Ma se la tabella ha Qty e Price e ti serve l'importo totale, non puoi fare SUM(Qty) * SUM(Price): sarebbe sbagliato.","Serve un calcolo <b>riga per riga</b> (Qty × Price in ogni riga) e poi la somma dei risultati."],tbl:G_RIGHE},
{h:"SUMX",say:"Scavare, poi sommare.",p:["Gli <b>iteratori</b> sono funzioni con la X finale che scorrono una tabella riga per riga: <code>SUMX(tabella, espressione)</code> calcola l'espressione per ogni riga e somma i risultati.","Con la tabella Righe: 2×10 + 3×5 + 1×20 = 55. Invece SUM(Qty) × SUM(Price) darebbe 6 × 35 = 210."],code:'Importo = SUMX(Righe, Righe[Qty] * Righe[Price])',out:"55"},
{h:"Gli altri iteratori",say:"Tanti attrezzi, lo stesso gesto.",p:["<code>AVERAGEX</code> fa la media dei risultati riga per riga, <code>MINX</code> e <code>MAXX</code> il più piccolo e il più grande, <code>COUNTX</code> conta i risultati non vuoti.","Esempio: il prezzo unitario medio <b>per ordine</b> è AVERAGEX delle divisioni di ogni riga, diverso dal rapporto tra totali del piano precedente."],code:'Prezzo Medio Ordini = AVERAGEX(Vendite, DIVIDE(Vendite[Amount], Vendite[Qty]))',out:"28,25"},
{h:"Iteratore o colonna calcolata",say:"Due strade per la stessa miniera.",p:["Potresti creare una colonna calcolata Importo = Qty × Price e poi SUM: funziona, ma la colonna viene salvata nel modello per ogni riga.","Con SUMX il calcolo avviene al momento, solo sulle righe filtrate, senza occupare spazio. Per i calcoli riga per riga dentro un totale, la scelta preferita è l'iteratore."]},
{h:"Rispettano i filtri",say:"Scavare solo nella vena giusta.",p:["Un iteratore scorre la tabella <b>già filtrata</b> dal visual: in una barra di Roma, SUMX guarda solo le righe di Roma.","Più righe ci sono, più lavoro fa; con le funzioni semplici dentro, Power BI è comunque molto veloce."]},
{h:"Errori tipici",say:"Il Re dei Minatori seppellisce i frettolosi.",p:["<b>SUM(Qty) * SUM(Price)</b>: moltiplica i totali, non le righe.","<b>Media dei rapporti e rapporto delle medie</b> confusi: AVERAGEX e DIVIDE dei totali danno risposte diverse a domande diverse.","<b>Colonne calcolate solo per sommarle</b>: meglio SUMX.","<b>Dimenticare la tabella</b> come primo argomento."]}
],[
{z:1,t:"mc",q:"Che cosa fa SUMX?",o:["Calcola un'espressione per ogni riga e somma i risultati","Somma una colonna","Conta le righe","Fa la media"],a:0,x:"Riga per riga, poi somma."},
{z:1,t:"mc",q:"Qual è il primo argomento di un iteratore?",m:1,o:["La tabella da scorrere","La colonna da sommare","Il formato","Il filtro"],a:0,x:"SUMX(tabella, espressione)."},
{z:1,t:"mc",q:"Perché SUM(Qty) * SUM(Price) è sbagliato per l'importo?",o:["Moltiplica i totali invece delle singole righe","È più lento","SUM non accetta Price","Non è sbagliato"],a:0,x:"Serve SUMX."},
{z:1,t:"mc",q:"Che cosa fa AVERAGEX?",o:["La media dei risultati calcolati riga per riga","La somma","Il conteggio","Il rapporto dei totali"],a:0,x:"Media riga per riga."},
{z:1,t:"mc",q:"Un iteratore in una barra di Roma guarda…",o:["Solo le righe di Roma","Tutte le righe","Nessuna riga","La prima riga"],a:0,x:"La tabella filtrata."},
{z:2,t:"fl",q:"Il totale dalle righe",c:'Importo = ___(Righe, Righe[Qty] * Righe[Price])',o:["SUMX","SUM","SUMROWS","TOTALX"],a:0,x:"SUMX."},
{z:2,t:"fl",q:"Il riga più grande calcolata",c:'Riga Max = ___(Righe, Righe[Qty] * Righe[Price])',o:["MAXX","MAX","TOPX","HIGHX"],a:0,x:"MAXX."},
{z:2,t:"bk",q:"Componi la media dei prezzi unitari per ordine",w:["AVERAGEX(Vendite,","DIVIDE(Vendite[Amount],","Vendite[Qty]))"],z2:["AVERAGE(Vendite,","SUM(Vendite[Qty]))"],x:"Un prezzo per riga, poi la media."},
{z:2,t:"fl",q:"Il risultato riga per riga si scrive nel…",c:'SUMX(tabella, ___)',o:["secondo argomento","primo argomento","terzo argomento","nome"],a:0,x:"L'espressione."},
{z:2,t:"or",q:"Metti in ordine il lavoro di SUMX",w:["Prendere la tabella filtrata","Calcolare l'espressione nella prima riga","Ripetere per ogni riga","Sommare tutti i risultati"],x:"Scavare, poi sommare."},
{z:3,t:"mc",q:"Con la tabella Righe, quanto vale SUMX(Righe, Righe[Qty] * Righe[Price])?",tbl:G_RIGHE,o:["55","210","35","6"],a:0,py:"print(2*10+3*5+1*20)",x:"20 + 15 + 20."},
{z:3,t:"mc",q:"Con la tabella Righe, quanto vale SUM(Righe[Qty]) * SUM(Righe[Price])?",tbl:G_RIGHE,o:["210","55","41","6"],a:0,py:"print((2+3+1)*(10+5+20))",x:"6 × 35: il numero sbagliato."},
{z:3,t:"mc",q:"Con la tabella Righe, quanto vale MAXX(Righe, Righe[Qty] * Righe[Price])?",tbl:G_RIGHE,o:["20","15","55","3"],a:0,x:"Righe 1 e 3 valgono 20."},
{z:3,t:"mc",q:"Con la tabella Vendite, quanto vale AVERAGEX(Vendite, DIVIDE(Vendite[Amount], Vendite[Qty])) per Roma?",tbl:G_VEND,o:["32","27,375","54,75","8"],a:0,py:GPYD+"x=[r[5]/r[4] for r in V if r[3]=='Roma'];print(str(sum(x)/len(x)).replace('.0','').replace('.',','))",x:"Prezzi 8, 30, 45, 45: media 32. Il rapporto tra totali era 27,375."},
{z:3,t:"mc",q:"Perché i due prezzi medi di Roma (32 e 27,375) sono diversi?",o:["Uno è la media dei prezzi degli ordini, l'altro il prezzo medio di ogni pezzo venduto","Uno dei due è sbagliato","Per l'arrotondamento","Non sono diversi"],a:0,x:"Domande diverse, risposte diverse."}
],[
{t:"fl",q:"Completa",c:'Media Righe = ___(Righe, Righe[Qty] * Righe[Price])',o:["AVERAGEX","AVERAGE","MEANX","AVGX"],a:0,x:"AVERAGEX."},
{t:"mc",q:"Gli iteratori si riconoscono da…",o:["La X finale","La Y finale","Le parentesi quadre","Il colore"],a:0,x:"SUMX, AVERAGEX, MAXX…"},
{t:"mc",q:"Vantaggio di SUMX rispetto a una colonna calcolata sommata?",o:["Non occupa spazio e calcola solo sulle righe filtrate","È più corto","Si vede nel riquadro Dati","Nessuno"],a:0,x:"Al momento."},
{t:"bk",q:"Componi l'iteratore che conta",w:["COUNTX(Righe,","Righe[Price])"],z2:["COUNT(Righe,","SUM(Righe)"],x:"Conta i risultati non vuoti."},
{t:"mc",q:"Con la tabella Righe, quanto vale MINX(Righe, Righe[Qty] * Righe[Price])?",tbl:G_RIGHE,o:["15","20","5","1"],a:0,x:"La riga 2: 3 × 5."},
{t:"mc",q:"SUMX con un'espressione che usa una sola colonna, come SUMX(Vendite, Vendite[Amount]), equivale a…",o:["SUM(Vendite[Amount])","COUNTROWS(Vendite)","AVERAGE","Niente"],a:0,x:"SUM è una scorciatoia."},
{t:"mc",q:"Quale domanda risponde il rapporto tra totali DIVIDE(SUM importi, SUM quantità)?",o:["Quanto costa in media ogni pezzo venduto","Quanto costa in media ogni ordine","Quanti ordini","Il prezzo massimo"],a:0,x:"Pesato sulle quantità."}
],[
{t:"mc",q:"Con la tabella Righe, quanto vale AVERAGEX(Righe, Righe[Qty] * Righe[Price])?",tbl:G_RIGHE,o:["18,33…","55","11,67","20"],a:0,x:"55 / 3 righe."},
{t:"mc",q:"Trova l'errore",c:'Importo = SUMX(Righe[Qty] * Righe[Price])',o:["Manca la tabella come primo argomento","SUMX non esiste","Serve DIVIDE","Non ci sono errori"],a:0,x:"SUMX(Righe, …)."},
{t:"or",q:"Metti in ordine: sconto per riga e totale",w:["Importo Lordo = SUMX(Righe, Righe[Qty] * Righe[Price])","Importo Netto = SUMX(Righe, Righe[Qty] * Righe[Price] * 0.9)","Sconto = [Importo Lordo] - [Importo Netto]"],x:"Iteratori e misure composte."},
{t:"mc",q:"Con la tabella Vendite, quanto vale AVERAGEX(Vendite, DIVIDE(Vendite[Amount], Vendite[Qty])) senza filtri?",tbl:G_VEND,o:["28,25","20,74","49,25","45"],a:0,py:GPYD+"x=[r[5]/r[4] for r in V];print(str(sum(x)/len(x)).replace('.',','))",x:"226 / 8."},
{t:"mc",q:"Il manager chiede «quanto spende in media un cliente per ordine». Quale misura?",m:1,o:["AVERAGE(Vendite[Amount]) o AVERAGEX sulle righe degli ordini","DIVIDE(SUM(Amount), SUM(Qty))","SUM(Amount)","MAX(Amount)"],a:0,x:"La media per ordine."},
{t:"mc",q:"Con la tabella Righe e uno sconto del 10%, quanto vale SUMX(Righe, Righe[Qty] * Righe[Price] * 0.9)?",tbl:G_RIGHE,o:["49,5","55","5,5","189"],a:0,py:"print(str(55*0.9).replace('.',','))",x:"55 × 0,9."},
{t:"mc",q:"Ultima domanda della Miniera: quando serve un iteratore?",o:["Quando il calcolo va fatto riga per riga prima di aggregare","Sempre","Mai","Solo per contare"],a:0,x:"Scavare, poi sommare."}
]);

/* ---------- Piano 25 · Sentiero · RELATED e RELATEDTABLE ---------- */
const B25=mkFloor(25,"Sentiero","RELATED e RELATEDTABLE",CRISALIDE,
"Un sentiero tra le dune che collega l'oasi dei mercanti a quella dei pastori. Qui si impara a usare in una tabella i valori di un'altra.",
mkBoss("La Guida delle Oasi","gboss25","«Conosco il sentiero da ogni oasi all'altra. Tu sai seguirlo nei due versi?»","«Ora i sentieri si moltiplicano! Da uno a molti, da molti a uno!»","«Conosci ogni sentiero del deserto. L'isola è tua.»","«Ti sei perso tra le dune. Torna.»","Mappa delle Oasi"),
[
{h:"Valori di un'altra tabella",say:"Al Sentiero le tabelle si parlano.",p:["Nei calcoli riga per riga (colonne calcolate e iteratori) a volte serve un valore che sta in un'altra tabella: il prezzo del prodotto per calcolare l'importo di una vendita.","Le relazioni del modello sono i sentieri: DAX li percorre con <code>RELATED</code> e <code>RELATEDTABLE</code>."]},
{h:"RELATED",say:"Dal lato molti al lato uno.",p:["<code>RELATED(Prodotti[Price])</code>, scritto per una riga di Vendite, segue la relazione verso Prodotti e restituisce il prezzo del <b>suo</b> prodotto. Funziona dal lato molti (fatti) verso il lato uno (dimensione), dove c'è un solo valore da prendere.","Si usa dentro una colonna calcolata o dentro un iteratore."],code:'Importo Calcolato = SUMX(Vendite, Vendite[Qty] * RELATED(Prodotti[Price]))',out:"394"},
{h:"RELATEDTABLE",say:"Dal lato uno al lato molti.",p:["Nell'altra direzione, da una riga di Prodotti, ci sono <b>molte</b> vendite: <code>RELATEDTABLE(Vendite)</code> restituisce la tabella delle vendite di quel prodotto.","Di solito si usa con una funzione che la riduce a un numero: <code>COUNTROWS(RELATEDTABLE(Vendite))</code> in una colonna calcolata di Prodotti conta le vendite di ogni prodotto."],code:'N Vendite = COUNTROWS(RELATEDTABLE(Vendite))',tbl:{c:["Product","N Vendite"],r:[["Tazza",2],["Zaino",3],["Lampada",2],["Borraccia",1]]}},
{h:"Serve sempre?",say:"Non ogni viaggio va fatto a piedi.",p:["Per mostrare le vendite per categoria <b>non</b> serve RELATED: basta mettere Prodotti[Category] nel visual e la misura nei valori, e la relazione filtra da sola.","RELATED serve quando il calcolo <b>riga per riga</b> ha bisogno di un valore dell'altra tabella: prezzo × quantità, costo standard, aliquota del paese."]},
{h:"Senza relazione non c'è sentiero",say:"Il sentiero deve esistere.",p:["RELATED funziona solo se esiste una relazione tra le due tabelle (attiva). Senza, la formula dà errore.","Se la chiave non trova corrispondenza (un ProductKey inesistente), RELATED restituisce vuoto per quella riga."]},
{h:"Errori tipici",say:"La Guida abbandona chi sbaglia direzione.",p:["<b>RELATED dal lato uno</b>: da Prodotti non si può prendere «la» vendita, sono molte. Serve RELATEDTABLE.","<b>RELATED in una misura senza iteratore</b>: fuori da un calcolo riga per riga non c'è una riga a cui riferirsi.","<b>Colonne calcolate con RELATED</b> solo per raggruppare: basta la relazione.","<b>Nessuna relazione</b> tra le tabelle."]}
],[
{z:1,t:"mc",q:"In che direzione lavora RELATED?",m:1,o:["Dal lato molti al lato uno","Dal lato uno al lato molti","In entrambe","Senza relazioni"],a:0,x:"Dai fatti alla dimensione."},
{z:1,t:"mc",q:"Che cosa restituisce RELATEDTABLE(Vendite) per una riga di Prodotti?",o:["La tabella delle vendite di quel prodotto","Un numero","Il prezzo","Niente"],a:0,x:"Molte righe."},
{z:1,t:"mc",q:"Dove si usa RELATED?",o:["In colonne calcolate e dentro gli iteratori","In Power Query","Nei titoli","Nei filtri del report"],a:0,x:"Dove c'è una riga."},
{z:1,t:"mc",q:"Che cosa serve perché RELATED funzioni?",o:["Una relazione attiva tra le tabelle","Un grafico","Un parametro","Niente"],a:0,x:"Il sentiero."},
{z:1,t:"mc",q:"Per mostrare le vendite per categoria serve RELATED?",o:["No: basta la colonna Category nel visual e la relazione","Sì, sempre","Solo con le date","Solo nel Service"],a:0,x:"La relazione filtra da sola."},
{z:2,t:"fl",q:"Il prezzo del prodotto della riga",c:'Vendite[Qty] * ___(Prodotti[Price])',o:["RELATED","RELATEDTABLE","LOOKUP","FROM"],a:0,x:"RELATED."},
{z:2,t:"fl",q:"Le vendite di un prodotto, contate",c:'COUNTROWS(___(Vendite))',o:["RELATEDTABLE","RELATED","FILTER","TABLE"],a:0,x:"RELATEDTABLE."},
{z:2,t:"bk",q:"Componi l'importo dalle quantità e dai prezzi",w:["SUMX(Vendite,","Vendite[Qty] *","RELATED(Prodotti[Price]))"],z2:["SUM(Prodotti[Price])","RELATEDTABLE(Prodotti)"],x:"Iteratore e RELATED."},
{z:2,t:"fl",q:"La categoria in una colonna calcolata di Vendite",c:'Categoria = ___(Prodotti[Category])',o:["RELATED","SUM","RELATEDTABLE","VALUES"],a:0,x:"Dal lato molti."},
{z:2,t:"or",q:"Metti in ordine: un importo che non esiste nei dati",w:["Controllare la relazione Prodotti → Vendite","Scrivere SUMX su Vendite","Moltiplicare Qty per RELATED(Prodotti[Price])","Usare la misura nei visual"],x:"Sentiero, iteratore, valore."},
{z:3,t:"mc",q:"Con le tabelle Vendite e Prodotti, quanto vale SUMX(Vendite, Vendite[Qty] * RELATED(Prodotti[Price])) per Roma?",tbl:G_VEND,tbl2:G_PROD,o:["219","8","45","174"],a:0,py:GPYD+"print(sum(r[4]*P[r[2]][2] for r in V if r[3]=='Roma'))",x:"3×8 + 2×30 + 2×45 + 1×45."},
{z:3,t:"mc",q:"Con le tabelle Vendite e Prodotti, la colonna N Vendite = COUNTROWS(RELATEDTABLE(Vendite)) vale quanto per lo Zaino?",tbl:G_VEND,tbl2:G_PROD,o:["3","1","2","4"],a:0,py:GPYD+"print(sum(1 for r in V if r[2]==2))",x:"102, 105, 108."},
{z:3,t:"mc",q:"Che cosa succede scrivendo in Prodotti la colonna Qta = RELATED(Vendite[Qty])?",o:["Errore: dal lato uno ci sono molte vendite, non una","Restituisce la prima vendita","Restituisce la somma","Funziona"],a:0,x:"Serve RELATEDTABLE e una riduzione, come SUMX."},
{z:3,t:"mc",q:"Con le tabelle Vendite e Prodotti, quanto vale in Prodotti la colonna Qta Venduta = SUMX(RELATEDTABLE(Vendite), Vendite[Qty]) per la Tazza?",tbl:G_VEND,tbl2:G_PROD,o:["8","2","5","3"],a:0,py:GPYD+"print(sum(r[4] for r in V if r[2]==1))",x:"3 + 5."},
{z:3,t:"mc",q:"Una vendita ha ProductKey 9, inesistente. Che cosa restituisce RELATED(Prodotti[Price]) in quella riga?",o:["Vuoto","Errore","Zero sempre","Il prezzo del prodotto 1"],a:0,x:"Nessuna corrispondenza."}
],[
{t:"fl",q:"Completa",c:'Categoria = ___(Prodotti[Category])  // colonna in Vendite',o:["RELATED","RELATEDTABLE","LOOKUP","SUM"],a:0,x:"RELATED."},
{t:"mc",q:"RELATEDTABLE si usa di solito insieme a…",o:["Una funzione che la riduce a un numero, come COUNTROWS o SUMX","Un grafico","Un filtro del report","Niente"],a:0,x:"Una tabella va ridotta."},
{t:"mc",q:"RELATED in una misura, fuori da un iteratore…",o:["Non ha una riga a cui riferirsi: errore","Funziona sempre","Restituisce il totale","Restituisce zero"],a:0,x:"Serve un calcolo riga per riga."},
{t:"bk",q:"Componi: contare le vendite di ogni prodotto",w:["N Vendite =","COUNTROWS(","RELATEDTABLE(Vendite))"],z2:["RELATED(Vendite))","SUM("],x:"Colonna in Prodotti."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, quanto vale N Vendite per la Borraccia?",tbl:G_VEND,tbl2:G_PROD,o:["1","2","4","0"],a:0,x:"Solo l'ordine 104."},
{t:"mc",q:"Che cosa segue RELATED?",o:["La relazione del modello","Un merge di Power Query","Il nome della colonna","L'ordine delle righe"],a:0,x:"Il sentiero."},
{t:"mc",q:"Per raggruppare le vendite per categoria in un grafico ti serve una colonna con RELATED?",o:["No","Sì","Solo con le misure","Solo con le date"],a:0,x:"La relazione basta."}
],[
{t:"mc",q:"Con le tabelle Vendite e Prodotti, quanto vale SUMX(Vendite, Vendite[Qty] * RELATED(Prodotti[Price])) per la categoria Casa?",tbl:G_VEND,tbl2:G_PROD,o:["154","240","84","90"],a:0,py:GPYD+"print(sum(r[4]*P[r[2]][2] for r in V if P[r[2]][1]=='Casa'))",x:"La relazione filtra, RELATED porta il prezzo."},
{t:"mc",q:"Trova l'errore",c:'Importo = Vendite[Qty] * RELATED(Prodotti[Price])  // come misura',o:["Una misura non ha una riga: serve SUMX(Vendite, …)","RELATED è sbagliato","Manca DIVIDE","Non ci sono errori"],a:0,x:"Fuori da un iteratore non c'è una riga corrente."},
{t:"or",q:"Metti in ordine: il costo totale con un costo standard per prodotto",w:["Prodotti ha la colonna StdCost","Relazione Prodotti → Vendite","Costo = SUMX(Vendite, Vendite[Qty] * RELATED(Prodotti[StdCost]))","Margine = [Vendite Totali] - [Costo]"],x:"Il valore della dimensione nel calcolo dei fatti."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, in Prodotti la colonna Incasso = SUMX(RELATEDTABLE(Vendite), Vendite[Amount]) per la Lampada vale…",tbl:G_VEND,tbl2:G_PROD,o:["90","60","30","2"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[2]==3))",x:"60 + 30."},
{t:"mc",q:"Hai creato in Vendite una colonna Categoria = RELATED(Prodotti[Category]) solo per fare un grafico per categoria. Che cosa proponi?",m:1,o:["Toglierla: Prodotti[Category] nel visual fa la stessa cosa","Tenerla sempre","Aggiungerne altre","Convertirla in misura"],a:0,x:"Il modello resta leggero."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, quale prodotto ha la colonna N Vendite più alta?",tbl:G_VEND,tbl2:G_PROD,o:["Zaino","Tazza","Lampada","Borraccia"],a:0,x:"Tre vendite."},
{t:"mc",q:"Ultima domanda dell'isola: che cosa unisce SUMX e RELATED?",o:["Un calcolo riga per riga che usa i valori della dimensione collegata","Un merge","Un filtro del report","Niente"],a:0,x:"Il cuore di DAX I."}
]);

PBFLOORS.push(B21,B22,B23,B24,B25);
