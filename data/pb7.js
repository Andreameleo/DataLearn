/* DataLeveling · Regno d'Oro (Power BI) · Isola VII · DAX III (piani 31-35) */
const MERIDIA={name:"Maestra Meridia",img:"gmaestro7"};
const G_MESI={n:"Vendite per mese",c:["Mese","2025","2026"],r:[["Gen",69,40],["Feb",120,30],["Mar",90,45]]};
const MPY=`M={(2025,1):69,(2025,2):120,(2025,3):90,(2026,1):40,(2026,2):30,(2026,3):45}
`;

/* ---------- Piano 31 · Solstizio · da inizio anno ---------- */
const B31=mkFloor(31,"Solstizio","Da inizio anno: TOTALYTD",MERIDIA,
"Il tempio del solstizio, dove la luce del sole entra da una fessura e avanza giorno dopo giorno sul pavimento d'oro. Qui si impara a sommare il tempo che passa.",
mkBoss("Il Sacerdote del Solstizio","gboss31","«Ogni giorno la luce avanza un poco, e non torna mai indietro fino al nuovo anno. Sai dire dove arriva oggi?»","«Ora sposto l'inizio dell'anno! Luglio, aprile, quando voglio!»","«La tua luce avanza senza errori. Passa.»","«La tua luce si è spenta. Torna.»","Raggio del Solstizio"),
[
{h:"La time intelligence",say:"Sono Meridia. Al Solstizio il tempo si accumula.",p:["DAX ha funzioni dedicate al tempo, dette di <b>time intelligence</b>: da inizio anno, anno precedente, ultimi tre mesi. Funzionano grazie alla <b>tabella delle date</b> contrassegnata del piano dello Gnomone, con tutti i giorni senza buchi.","Negli esercizi di questa isola usiamo le vendite per mese qui sotto (dalla tabella Vendite) e una tabella Date collegata."],tbl:G_MESI},
{h:"TOTALYTD",say:"La luce che avanza.",p:["<code>TOTALYTD(espressione, Date[Date])</code> calcola l'espressione dal 1 gennaio fino all'ultima data del contesto: il totale <b>progressivo da inizio anno</b> (YTD).","In un grafico per mese, ogni mese mostra la somma da gennaio fino a quel mese; il nuovo anno riparte da capo."],code:'Vendite YTD = TOTALYTD([Vendite Totali], Date[Date])',tbl:{c:["Mese","Vendite","Vendite YTD"],r:[["Gen 2025",69,69],["Feb 2025",120,189],["Mar 2025",90,279],["Gen 2026",40,40],["Feb 2026",30,70],["Mar 2026",45,115]]}},
{h:"DATESYTD con CALCULATE",say:"Lo stesso raggio, un'altra lente.",p:["TOTALYTD è una scorciatoia: equivale a <code>CALCULATE([Vendite Totali], DATESYTD(Date[Date]))</code>. DATESYTD restituisce le date da inizio anno fino alla data del contesto, usate come filtro.","La forma con CALCULATE permette di aggiungere altri filtri nella stessa misura."],code:'Vendite YTD = CALCULATE([Vendite Totali], DATESYTD(Date[Date]))'},
{h:"Trimestre, mese, anno fiscale",say:"Solstizi diversi.",p:["Esistono anche <code>TOTALQTD</code> (da inizio trimestre) e <code>TOTALMTD</code> (da inizio mese).","Per un <b>anno fiscale</b> che non inizia a gennaio si indica la data di fine anno come testo: <code>TOTALYTD([Vendite Totali], Date[Date], \"06-30\")</code> per un anno da luglio a giugno."]},
{h:"Il totale di una YTD",say:"Dove arriva la luce nel totale.",p:["Nella riga del totale di una matrice per mese dell'anno 2025, Vendite YTD mostra il totale dell'anno intero (279): l'ultima data del contesto è il 31 dicembre.","Nei mesi futuri senza vendite, la YTD continua a mostrare il valore raggiunto: lo vedrai sistemare nel piano dell'Equinozio."]},
{h:"Errori tipici",say:"Il Sacerdote oscura chi sbaglia il calendario.",p:["<b>Usare la colonna data dei fatti</b> invece di Date[Date]: risultati incompleti.","<b>Tabella delle date non contrassegnata</b> o con buchi.","<b>Dimenticare l'anno fiscale</b> quando l'azienda non chiude a dicembre.","<b>Sommare le YTD</b> dei mesi: si ottiene un numero senza senso."]}
],[
{z:1,t:"mc",q:"Che cosa calcola TOTALYTD?",o:["Il totale da inizio anno fino alla data del contesto","Il totale dell'anno precedente","Il totale del mese","La media annua"],a:0,x:"Year to date."},
{z:1,t:"mc",q:"Che cosa serve perché la time intelligence funzioni?",m:1,o:["Una tabella delle date continua e contrassegnata","Un grafico a linee","Uno slicer","Power Query"],a:0,x:"Il calendario del modello."},
{z:1,t:"mc",q:"A che cosa equivale TOTALYTD([Vendite Totali], Date[Date])?",o:["CALCULATE([Vendite Totali], DATESYTD(Date[Date]))","SUM(Vendite[Amount])","[Vendite Totali] * 12","AVERAGE"],a:0,x:"Una scorciatoia."},
{z:1,t:"mc",q:"Che cosa calcola TOTALQTD?",o:["Il totale da inizio trimestre","Da inizio anno","Da inizio mese","Il trimestre precedente"],a:0,x:"Quarter to date."},
{z:1,t:"mc",q:"Come si indica un anno fiscale che finisce il 30 giugno?",o:['Con il terzo argomento "06-30"',"Non si può","Con un filtro","Con un'altra tabella"],a:0,x:"La data di fine anno."},
{z:2,t:"fl",q:"Le vendite da inizio anno",c:'Vendite YTD = ___([Vendite Totali], Date[Date])',o:["TOTALYTD","YEARTODATE","SUMYTD","YTD"],a:0,x:"TOTALYTD."},
{z:2,t:"fl",q:"Lo stesso con CALCULATE",c:'CALCULATE([Vendite Totali], ___(Date[Date]))',o:["DATESYTD","TOTALYTD","DATES","YEAR"],a:0,x:"DATESYTD."},
{z:2,t:"bk",q:"Componi l'YTD fiscale",w:["TOTALYTD([Vendite Totali],","Date[Date],",'"06-30")'],z2:['"30-06")',"Vendite[Date],"],x:"Mese e giorno di fine anno."},
{z:2,t:"fl",q:"Da inizio mese",c:'TOTAL___([Vendite Totali], Date[Date])',o:["MTD","QTD","YTD","DAY"],a:0,x:"TOTALMTD."},
{z:2,t:"or",q:"Metti in ordine: un grafico dell'YTD",w:["Avere la tabella Date contrassegnata e collegata","Scrivere Vendite YTD con TOTALYTD","Mettere il mese di Date sull'asse","Mettere Vendite YTD nei valori"],x:"Il calendario prima di tutto."},
{z:3,t:"mc",q:"Con le vendite per mese, quanto vale Vendite YTD a febbraio 2025?",tbl:G_MESI,o:["189","120","69","279"],a:0,py:MPY+"print(M[(2025,1)]+M[(2025,2)])",x:"69 + 120."},
{z:3,t:"mc",q:"E a febbraio 2026?",tbl:G_MESI,o:["70","30","189","259"],a:0,py:MPY+"print(M[(2026,1)]+M[(2026,2)])",x:"L'anno nuovo riparte da gennaio: 40 + 30."},
{z:3,t:"mc",q:"Con le vendite per mese, in un anno fiscale che inizia ad aprile, quanto vale la YTD fiscale a marzo 2026?",tbl:G_MESI,o:["115","205","394","45"],a:0,py:MPY+"print(M[(2026,1)]+M[(2026,2)]+M[(2026,3)])",x:"Da aprile 2025 a marzo 2026: solo gennaio, febbraio e marzo 2026 hanno vendite"},
{z:3,t:"mc",q:"Trova l'errore",c:'Vendite YTD = TOTALYTD([Vendite Totali], Vendite[Date])',o:["Va usata la colonna della tabella delle date: Date[Date]","TOTALYTD è sbagliato","Manca DIVIDE","Non ci sono errori"],a:0,x:"La colonna dei fatti ha buchi."},
{z:3,t:"mc",q:"Sommi a mano le Vendite YTD dei tre mesi del 2025. Che cosa ottieni?",tbl:G_MESI,o:["537, un numero senza senso","279","394","189"],a:0,x:"69 + 189 + 279: le YTD non si sommano."}
],[
{t:"fl",q:"Completa",c:'Vendite QTD = TOTAL___([Vendite Totali], Date[Date])',o:["QTD","YTD","MTD","Q"],a:0,x:"TOTALQTD."},
{t:"mc",q:"Che cosa significa YTD?",o:["Da inizio anno","Anno precedente","Fine anno","Media annua"],a:0,x:"Year to date."},
{t:"mc",q:"Che cosa restituisce DATESYTD?",o:["Le date da inizio anno fino alla data del contesto","Un numero","Il primo giorno","L'anno"],a:0,x:"Una tabella di date."},
{t:"bk",q:"Componi: YTD con un filtro in più",w:["CALCULATE([Vendite Totali],","DATESYTD(Date[Date]),",'Prodotti[Category] = "Casa")'],z2:["TOTALYTD(Date),","SUM(Casa)"],x:"La forma con CALCULATE."},
{t:"mc",q:"Con le vendite per mese, quanto vale Vendite YTD a marzo 2025?",tbl:G_MESI,o:["279","90","189","394"],a:0,x:"69 + 120 + 90."},
{t:"mc",q:"Da dove si prende la colonna data per la time intelligence?",o:["Dalla tabella delle date","Dalla tabella dei fatti","Da Power Query","Dal Service"],a:0,x:"Date[Date]."},
{t:"mc",q:"Le YTD dei mesi si possono sommare?",o:["No","Sì","Solo a dicembre","Solo nel Service"],a:0,x:"Sono già progressive."}
],[
{t:"mc",q:"Con le vendite per mese, quanto vale TOTALQTD a marzo 2026 (il primo trimestre)?",tbl:G_MESI,o:["115","45","279","70"],a:0,x:"Gennaio, febbraio, marzo 2026."},
{t:"mc",q:"Trova l'errore: Vendite YTD mostra lo stesso numero del mese, senza accumulare.",o:["Sull'asse è stata usata la data dei fatti, non quella della tabella delle date","TOTALYTD è sbagliato","Serve DIVIDE","Non ci sono errori"],a:0,x:"Il filtro deve arrivare da Date."},
{t:"or",q:"Metti in ordine i valori di Vendite YTD nel 2026",w:["Gen 2026: 40","Feb 2026: 70","Mar 2026: 115"],x:"La luce avanza."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, quanto vale CALCULATE([Vendite Totali], DATESYTD(Date[Date]), Prodotti[Category] = \"Viaggio\") a marzo 2025?",tbl:G_VEND,tbl2:G_PROD,o:["195","279","135","90"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[1][:4]=='2025' and P[r[2]][1]=='Viaggio'))",x:"Zaino 45 e 90, Borraccia 60."},
{t:"mc",q:"Che cosa mostra Vendite YTD nella riga del totale dell'anno 2026?",tbl:G_MESI,m:1,o:["115: il totale da inizio anno fino a fine anno","70","40","394"],a:0,x:"L'ultima data del contesto è il 31 dicembre."},
{t:"mc",q:"L'azienda chiude l'anno il 31 marzo. Che terzo argomento metti in TOTALYTD?",o:['"03-31"','"31-03"','"04-01"','"12-31"'],a:0,x:"Mese-giorno di fine anno."},
{t:"mc",q:"Ultima domanda del Solstizio: perché la YTD riparte a gennaio?",o:["Accumula dall'inizio dell'anno della data del contesto","Per un errore","Perché finiscono le vendite","Non riparte"],a:0,x:"Ogni anno il suo cammino."}
]);

/* ---------- Piano 32 · Eclisse · l'anno precedente ---------- */
const B32=mkFloor(32,"Eclisse","Periodo precedente: SAMEPERIODLASTYEAR e DATEADD",MERIDIA,
"Una piana dove, durante l'eclisse, l'ombra di un anno fa si sovrappone alla luce di oggi. Qui si impara a confrontare i periodi.",
mkBoss("L'Ombra dell'Eclisse","gboss32","«Io sono ciò che eri un anno fa. Riesci a guardarmi senza confondermi con il presente?»","«Ora sposto il tempo avanti e indietro! Un mese, un anno, un trimestre!»","«Hai visto passato e presente insieme. Passa.»","«Ti sei perso nell'ombra. Torna.»","Disco dell'Eclisse"),
[
{h:"Confrontare con il passato",say:"All'Eclisse passato e presente si incontrano.",p:["Un numero da solo dice poco: 45 di vendite a marzo è tanto o poco? Il confronto più usato è con lo <b>stesso periodo dell'anno precedente</b>.","DAX lo fa spostando le date del contesto all'indietro, dentro CALCULATE."]},
{h:"SAMEPERIODLASTYEAR",say:"L'ombra di un anno fa.",p:["<code>SAMEPERIODLASTYEAR(Date[Date])</code> restituisce le date del contesto spostate indietro di un anno. Dentro CALCULATE, la misura viene calcolata su quelle date."],code:'Vendite AP = CALCULATE([Vendite Totali], SAMEPERIODLASTYEAR(Date[Date]))',tbl:{c:["Mese","Vendite","Vendite AP"],r:[["Gen 2026",40,69],["Feb 2026",30,120],["Mar 2026",45,90]]}},
{h:"DATEADD",say:"Spostare il tempo a piacere.",p:["<code>DATEADD(Date[Date], -1, MONTH)</code> sposta le date di un numero di intervalli a scelta: <code>DAY</code>, <code>MONTH</code>, <code>QUARTER</code>, <code>YEAR</code>. Con -1 YEAR equivale a SAMEPERIODLASTYEAR.","Con -1 MONTH ottieni il mese precedente: utile per confronti mese su mese."],code:'Vendite Mese Prec = CALCULATE([Vendite Totali], DATEADD(Date[Date], -1, MONTH))'},
{h:"Combinare con YTD",say:"L'ombra che avanza.",p:["Le funzioni si combinano: la YTD dell'anno precedente è la misura YTD calcolata sulle date spostate di un anno.","Così si confronta «da inizio anno a oggi» con «lo stesso pezzo di anno, l'anno scorso»."],code:'Vendite YTD AP = CALCULATE([Vendite YTD], SAMEPERIODLASTYEAR(Date[Date]))'},
{h:"Quando il passato non c'è",say:"Un'ombra senza corpo.",p:["Per il primo anno dei dati, Vendite AP è vuota: non ci sono vendite un anno prima. I visual mostrano la cella vuota, ed è giusto così.","Per lo stesso motivo un prodotto nuovo non ha valore AP: i calcoli di crescita dovranno tenerne conto (DIVIDE aiuta)."]},
{h:"Errori tipici",say:"L'Ombra inganna chi non guarda bene.",p:["<b>Usare le date dei fatti</b> invece della tabella delle date.","<b>Confrontare anni interi</b> con anni in corso: marzo 2026 YTD contro tutto il 2025.","<b>Segno sbagliato</b> in DATEADD: +1 va avanti.","<b>Aspettarsi un valore AP</b> per il primo anno."]}
],[
{z:1,t:"mc",q:"Che cosa restituisce SAMEPERIODLASTYEAR(Date[Date])?",o:["Le date del contesto spostate indietro di un anno","Il totale dell'anno scorso sempre","L'anno corrente","Un numero"],a:0,x:"Da usare in CALCULATE."},
{z:1,t:"mc",q:"Che cosa fa DATEADD(Date[Date], -1, MONTH)?",m:1,o:["Sposta le date indietro di un mese","Avanti di un mese","Aggiunge un mese di dati","Toglie un mese"],a:0,x:"Il mese precedente."},
{z:1,t:"mc",q:"Quale valore ha Vendite AP nel primo anno dei dati?",o:["Vuoto","Zero","Uguale all'anno corrente","Errore"],a:0,x:"Non c'è passato."},
{z:1,t:"mc",q:"DATEADD(Date[Date], -1, YEAR) equivale a…",o:["SAMEPERIODLASTYEAR(Date[Date])","DATESYTD","TOTALYTD","Niente"],a:0,x:"Stesso spostamento."},
{z:1,t:"mc",q:"Dove si usano le funzioni che spostano le date?",o:["Come filtro dentro CALCULATE","Nei titoli","In Power Query","Negli slicer"],a:0,x:"Restituiscono date."},
{z:2,t:"fl",q:"Le vendite dell'anno precedente",c:'CALCULATE([Vendite Totali], ___(Date[Date]))',o:["SAMEPERIODLASTYEAR","LASTYEAR","PREVIOUS","DATESYTD"],a:0,x:"SAMEPERIODLASTYEAR."},
{z:2,t:"fl",q:"Il trimestre precedente",c:'DATEADD(Date[Date], -1, ___)',o:["QUARTER","MONTH","YEAR","DAY"],a:0,x:"QUARTER."},
{z:2,t:"bk",q:"Componi la YTD dell'anno scorso",w:["CALCULATE([Vendite YTD],","SAMEPERIODLASTYEAR(","Date[Date]))"],z2:["DATEADD(+1,","Vendite[Date]))"],x:"YTD sulle date spostate."},
{z:2,t:"fl",q:"Due anni fa",c:'DATEADD(Date[Date], ___, YEAR)',o:["-2","2","-1","0"],a:0,x:"Il segno meno va indietro."},
{z:2,t:"or",q:"Metti in ordine: confronto mese su mese",w:["Vendite Totali = SUM(Vendite[Amount])","Vendite Mese Prec = CALCULATE([Vendite Totali], DATEADD(Date[Date], -1, MONTH))","Differenza = [Vendite Totali] - [Vendite Mese Prec]"],x:"Presente meno passato."},
{z:3,t:"mc",q:"Con le vendite per mese, quanto vale Vendite AP a febbraio 2026?",tbl:G_MESI,o:["120","30","69","189"],a:0,py:MPY+"print(M[(2025,2)])",x:"Febbraio 2025."},
{z:3,t:"mc",q:"Con le vendite per mese, quanto vale Vendite Mese Prec a marzo 2026?",tbl:G_MESI,o:["30","90","45","40"],a:0,py:MPY+"print(M[(2026,2)])",x:"Febbraio 2026."},
{z:3,t:"mc",q:"E Vendite Mese Prec a gennaio 2026?",tbl:G_MESI,o:["Vuoto: a dicembre 2025 non ci sono vendite","90","69","40"],a:0,x:"Il mese prima è dicembre 2025."},
{z:3,t:"mc",q:"Con le vendite per mese, quanto vale Vendite YTD AP a febbraio 2026?",tbl:G_MESI,o:["189","70","120","279"],a:0,py:MPY+"print(M[(2025,1)]+M[(2025,2)])",x:"Gennaio-febbraio 2025."},
{z:3,t:"mc",q:"Con le vendite per mese, quanto vale Vendite AP nel totale dell'anno 2026?",tbl:G_MESI,o:["279","115","394","Vuoto"],a:0,x:"Tutto il 2025."}
],[
{t:"fl",q:"Completa",c:'DATEADD(Date[Date], -1, ___)  // mese precedente',o:["MONTH","YEAR","DAY","WEEK"],a:0,x:"MONTH."},
{t:"mc",q:"Che cosa significa AP?",o:["Anno precedente","Aggregato parziale","Anno prossimo","Altro periodo"],a:0,x:"Il confronto classico."},
{t:"mc",q:"Con +1 in DATEADD le date vanno…",o:["Avanti","Indietro","Ferme","A caso"],a:0,x:"Il segno conta."},
{t:"bk",q:"Componi il mese precedente",w:["CALCULATE([Vendite Totali],","DATEADD(Date[Date],","-1, MONTH))"],z2:["+1, MONTH))","SAMEPERIOD(MONTH))"],x:"Indietro di un mese."},
{t:"mc",q:"Con le vendite per mese, quanto vale Vendite AP a gennaio 2025?",tbl:G_MESI,o:["Vuoto","69","40","0"],a:0,x:"Primo anno dei dati."},
{t:"mc",q:"Perché confrontare con lo stesso periodo dell'anno prima e non con il mese prima?",o:["Elimina gli effetti della stagionalità","È più facile","È obbligatorio","Non c'è differenza"],a:0,x:"Marzo con marzo."},
{t:"mc",q:"Che cosa serve per SAMEPERIODLASTYEAR, oltre alla misura?",o:["La colonna data della tabella delle date","Uno slicer","Un grafico a linee","Niente"],a:0,x:"Date[Date]."}
],[
{t:"mc",q:"Con le vendite per mese, quanto vale [Vendite Totali] - [Vendite AP] a marzo 2026?",tbl:G_MESI,o:["-45","45","135","-90"],a:0,py:MPY+"print(M[(2026,3)]-M[(2025,3)])",x:"45 - 90."},
{t:"mc",q:"Trova l'errore: Vendite AP = CALCULATE([Vendite Totali], DATEADD(Date[Date], 1, YEAR))",o:["Il segno è positivo: sposta in avanti, all'anno successivo","DATEADD è sbagliato","Manca TOTALYTD","Non ci sono errori"],a:0,x:"Indietro è -1."},
{t:"or",q:"Metti in ordine: un report anno su anno",w:["Tabella Date contrassegnata","Vendite Totali","Vendite AP con SAMEPERIODLASTYEAR","Grafico per mese con le due misure","Differenza e crescita al prossimo piano"],x:"Passo dopo passo."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, in un grafico per Category a marzo 2026, quanto vale Vendite AP per Viaggio?",tbl:G_VEND,tbl2:G_PROD,o:["90","45","0","135"],a:0,py:GPYD+"print(sum(r[5] for r in V if r[1][:7]=='2025-03' and P[r[2]][1]=='Viaggio'))",x:"Marzo 2025: lo Zaino dell'ordine 105."},
{t:"mc",q:"Un prodotto lanciato nel 2026 in una tabella con Vendite e Vendite AP. Che cosa vedi nella colonna AP?",m:1,o:["Vuoto","Zero","Un errore","Le vendite 2026"],a:0,x:"Non c'era l'anno prima."},
{t:"mc",q:"Con le vendite per mese, quanto vale CALCULATE([Vendite Totali], DATEADD(Date[Date], -12, MONTH)) a gennaio 2026?",tbl:G_MESI,o:["69","40","120","Vuoto"],a:0,x:"Dodici mesi prima: gennaio 2025."},
{t:"mc",q:"Ultima domanda dell'Eclisse: che cosa fanno SAMEPERIODLASTYEAR e DATEADD?",o:["Spostano le date del contesto, per calcolare la misura in un altro periodo","Cambiano i dati","Creano tabelle nuove","Ordinano"],a:0,x:"Il tempo si sposta, la misura resta."}
]);

/* ---------- Piano 33 · Equinozio · crescita e medie mobili ---------- */
const B33=mkFloor(33,"Equinozio","Crescita e periodi mobili",MERIDIA,
"Il giardino dell'equinozio, dove giorno e notte hanno la stessa durata e si può misurare con precisione quanto cambia la luce. Qui si impara a misurare la crescita e le tendenze.",
mkBoss("Il Guardiano dell'Equilibrio","gboss33","«Tra oggi e un anno fa, quanto è cambiato il regno? E la tendenza, al di là di un mese fortunato?»","«Ora i mesi oscillano! Su, giù, su… qual è la vera direzione?»","«Hai misurato l'equilibrio del tempo. Passa.»","«Hai perso l'equilibrio. Torna.»","Bilancia dell'Equinozio"),
[
{h:"La crescita anno su anno",say:"All'Equinozio si misura il cambiamento.",p:["La <b>crescita anno su anno</b> (YoY) è la variazione percentuale rispetto all'anno precedente: (attuale - precedente) / precedente. Con le misure del piano dell'Eclisse e DIVIDE è una formula di tre righe."],code:'Crescita YoY =\nVAR Attuale = [Vendite Totali]\nVAR Precedente = [Vendite AP]\nRETURN\n    DIVIDE(Attuale - Precedente, Precedente)',tbl:{c:["Mese","Vendite","Vendite AP","Crescita YoY"],r:[["Gen 2026",40,69,"-42,0%"],["Feb 2026",30,120,"-75,0%"],["Mar 2026",45,90,"-50,0%"]]}},
{h:"I periodi mobili",say:"La tendenza oltre le oscillazioni.",p:["Un mese da solo oscilla. Un <b>totale mobile</b> (gli ultimi 3 o 12 mesi, ricalcolati per ogni mese) mostra la tendenza.","<code>DATESINPERIOD(Date[Date], data_finale, -3, MONTH)</code> restituisce le date dei 3 mesi che finiscono alla data indicata; con <code>MAX(Date[Date])</code> la data finale è l'ultima del contesto."],code:'Vendite 3 Mesi =\nCALCULATE(\n    [Vendite Totali],\n    DATESINPERIOD(Date[Date], MAX(Date[Date]), -3, MONTH)\n)'},
{h:"Media mobile",say:"Smussare le onde.",p:["La media mobile mensile è il totale mobile diviso per il numero di mesi. Per gli ultimi 12 mesi, DIVIDE([Vendite 12 Mesi], 12) dà un valore medio che elimina la stagionalità.","Nel grafico a linee, la media mobile accanto ai valori mensili racconta la direzione vera."]},
{h:"Fermarsi all'ultimo dato",say:"Non illuminare il futuro.",p:["Le misure di tempo continuano a mostrare valori anche nei mesi futuri senza vendite (la YTD resta piatta, il totale mobile scende). Spesso si nasconde il risultato oltre l'ultima data con dati.","Un modo: calcolare l'ultima data di vendita e restituire vuoto quando il contesto la supera, con un IF."],code:'Vendite YTD Fino a Oggi =\nVAR Ultima = CALCULATE(MAX(Vendite[Date]), ALL(Vendite))\nRETURN\n    IF(MIN(Date[Date]) <= Ultima, [Vendite YTD])'},
{h:"Leggere bene la crescita",say:"L'equilibrio dei numeri.",p:["Una crescita del 100% su una base piccola (da 10 a 20) vale meno di un 10% su una base enorme. Mostra sempre anche i valori assoluti, o la differenza in euro, accanto alla percentuale.","Con DIVIDE, una base vuota (prodotto nuovo) dà vuoto, non un infinito."]},
{h:"Errori tipici",say:"Il Guardiano sbilancia chi corre.",p:["<b>Percentuali senza valori assoluti</b>.","<b>Divisione con /</b> sui prodotti nuovi.","<b>Totali mobili che includono mesi futuri vuoti</b>.","<b>Confrontare la YTD con l'anno intero precedente</b> invece che con la YTD AP."]}
],[
{z:1,t:"mc",q:"Come si calcola la crescita anno su anno?",o:["(attuale - precedente) / precedente","attuale / precedente","attuale - precedente","precedente / attuale"],a:0,x:"Con DIVIDE."},
{z:1,t:"mc",q:"Che cosa mostra un totale mobile a 3 mesi?",m:1,o:["Il totale degli ultimi 3 mesi, ricalcolato per ogni mese","Il totale dei primi 3 mesi","Il totale dell'anno","La media"],a:0,x:"Una finestra che scorre."},
{z:1,t:"mc",q:"Che cosa restituisce DATESINPERIOD?",o:["Le date di un periodo che finisce alla data indicata","Un numero","L'ultima data","L'anno"],a:0,x:"Una tabella di date."},
{z:1,t:"mc",q:"Perché usare una media mobile?",o:["Per vedere la tendenza al di là delle oscillazioni","Per avere più dati","Per i colori","Non serve"],a:0,x:"Smussa la stagionalità."},
{z:1,t:"mc",q:"Che cosa mostrare accanto a una crescita percentuale?",o:["I valori assoluti o la differenza","Niente","Un'altra percentuale","Il colore"],a:0,x:"Il contesto della base."},
{z:2,t:"fl",q:"Gli ultimi 12 mesi",c:'DATESINPERIOD(Date[Date], MAX(Date[Date]), ___, MONTH)',o:["-12","12","-1","-365"],a:0,x:"Indietro di 12 mesi."},
{z:2,t:"fl",q:"La crescita sicura",c:'___([Vendite Totali] - [Vendite AP], [Vendite AP])',o:["DIVIDE","SUM","CALCULATE","IF"],a:0,x:"DIVIDE."},
{z:2,t:"bk",q:"Componi il totale mobile",w:["CALCULATE([Vendite Totali],","DATESINPERIOD(Date[Date],","MAX(Date[Date]), -3, MONTH))"],z2:["DATESYTD(Date[Date]))","+3, MONTH))"],x:"Tre mesi fino all'ultima data."},
{z:2,t:"fl",q:"La media mobile a 12 mesi",c:'DIVIDE([Vendite 12 Mesi], ___)',o:["12","3","1","365"],a:0,x:"Il numero di mesi."},
{z:2,t:"or",q:"Metti in ordine le misure della crescita",w:["Vendite Totali","Vendite AP","Differenza = [Vendite Totali] - [Vendite AP]","Crescita YoY = DIVIDE([Differenza], [Vendite AP])"],x:"Dalle basi alla percentuale."},
{z:3,t:"mc",q:"Con le vendite per mese, quanto vale Crescita YoY a gennaio 2026?",tbl:G_MESI,o:["-42,0%","42,0%","-29","-72,5%"],a:0,py:MPY+"print(str(round((M[(2026,1)]-M[(2025,1)])/M[(2025,1)]*100,1)).replace('.',',')+'%')",x:"(40 - 69) / 69."},
{z:3,t:"mc",q:"Con le vendite per mese, quanto vale Vendite 3 Mesi a marzo 2026?",tbl:G_MESI,o:["115","45","279","210"],a:0,py:MPY+"print(M[(2026,1)]+M[(2026,2)]+M[(2026,3)])",x:"Gennaio, febbraio, marzo 2026."},
{z:3,t:"mc",q:"E Vendite 3 Mesi a gennaio 2026?",tbl:G_MESI,o:["40","130","115","Vuoto"],a:0,x:"Novembre e dicembre 2025 non hanno vendite: resta 40."},
{z:3,t:"mc",q:"E Vendite 3 Mesi a marzo 2025?",tbl:G_MESI,o:["279","90","210","394"],a:0,x:"Gennaio-marzo 2025."},
{z:3,t:"mc",q:"Con le vendite per mese, quanto vale la crescita della YTD a marzo 2026 rispetto alla YTD AP?",tbl:G_MESI,o:["-58,8%","-50,0%","58,8%","-41,2%"],a:0,py:MPY+"a=40+30+45;b=69+120+90;print(str(round((a-b)/b*100,1)).replace('.',',')+'%')",x:"(115 - 279) / 279."}
],[
{t:"fl",q:"Completa",c:'Crescita YoY = DIVIDE([Vendite Totali] - [Vendite AP], ___)',o:["[Vendite AP]","[Vendite Totali]","100","1"],a:0,x:"Rispetto al passato."},
{t:"mc",q:"Che cosa fa MAX(Date[Date]) in DATESINPERIOD?",o:["Indica l'ultima data del contesto come fine del periodo","Il massimo delle vendite","La data di oggi","Niente"],a:0,x:"La fine della finestra."},
{t:"mc",q:"Che cosa restituisce Crescita YoY per un prodotto senza vendite l'anno prima?",o:["Vuoto, grazie a DIVIDE","Infinito","Zero","100%"],a:0,x:"Niente percentuali assurde."},
{t:"bk",q:"Componi la differenza",w:["Differenza =","[Vendite Totali]","- [Vendite AP]"],z2:["/ [Vendite AP]","SUM([Vendite AP])"],x:"In euro."},
{t:"mc",q:"Con le vendite per mese, Crescita YoY a febbraio 2026 vale…",tbl:G_MESI,o:["-75,0%","75,0%","-90","-25,0%"],a:0,x:"(30 - 120) / 120."},
{t:"mc",q:"Perché nascondere i valori dopo l'ultima data con dati?",o:["Evitare YTD piatte e totali mobili che scendono nei mesi futuri","Per velocità","È obbligatorio","Non serve"],a:0,x:"Grafici onesti."},
{t:"mc",q:"Una crescita del 100% da 10 a 20 vale…",o:["Meno di quanto sembri: la base è piccola","Moltissimo","Niente","Sempre tanto"],a:0,x:"Guarda gli assoluti."}
],[
{t:"mc",q:"Con le vendite per mese, quanto vale Vendite 3 Mesi a febbraio 2026?",tbl:G_MESI,o:["70","160","30","115"],a:0,x:"Dicembre 2025 (vuoto), gennaio e febbraio 2026."},
{t:"mc",q:"Trova l'errore: per la crescita della YTD si confronta [Vendite YTD] con [Vendite AP] di tutto l'anno scorso.",o:["Va confrontata con la YTD dell'anno precedente, allo stesso punto dell'anno","Va usato /","Manca DATESINPERIOD","Non ci sono errori"],a:0,x:"Stesso pezzo di anno."},
{t:"or",q:"Metti in ordine: un grafico della tendenza",w:["Vendite Totali per mese","Vendite 12 Mesi con DATESINPERIOD","Media Mobile = DIVIDE([Vendite 12 Mesi], 12)","Grafico a linee con Vendite e Media Mobile"],x:"Valori e tendenza insieme."},
{t:"mc",q:"Nella misura Vendite YTD Fino a Oggi, che cosa restituisce IF quando la condizione è falsa e non c'è un terzo argomento?",o:["Vuoto","Zero","Errore","La YTD"],a:0,x:"Il mese futuro resta vuoto."},
{t:"mc",q:"Con le vendite per mese, qual è la crescita YoY peggiore tra i tre mesi del 2026?",tbl:G_MESI,m:1,o:["Febbraio","Gennaio","Marzo","Uguali"],a:0,x:"-75%."},
{t:"mc",q:"Con le vendite per mese, quanto vale la media mobile a 3 mesi a marzo 2026 (Vendite 3 Mesi / 3)?",tbl:G_MESI,o:["38,33…","45","115","15"],a:0,x:"115 / 3."},
{t:"mc",q:"Ultima domanda dell'Equinozio: che cosa racconta una media mobile che un singolo mese non dice?",o:["La direzione della tendenza","Il valore esatto del mese","Il colore","Niente"],a:0,x:"La vera direzione."}
]);

/* ---------- Piano 34 · Arena · classifiche ---------- */
const B34=mkFloor(34,"Arena","Classifiche: RANKX e TOPN",MERIDIA,
"Una grande arena di sabbia dorata, dove i campioni si sfidano per il primo posto. Qui si impara a mettere in classifica.",
mkBoss("Il Campione dell'Arena","gboss34","«Nell'arena conta una sola cosa: il posto in classifica. Sai dire chi è primo, e chi è fuori?»","«Ora i campioni pareggiano! Chi è secondo, chi è terzo?»","«Hai incoronato il campione giusto. Passa.»","«Sei stato eliminato al primo turno. Torna.»","Corona dell'Arena"),
[
{h:"RANKX",say:"All'Arena tutti hanno un posto.",p:["<code>RANKX(tabella, espressione)</code> calcola la posizione in classifica: valuta l'espressione per ogni riga della tabella e dice in che posto si trova il valore del contesto corrente. Per impostazione il più grande è primo.","La tabella è quasi sempre l'elenco <b>completo</b> degli elementi da confrontare, con ALL, perché nella riga di un prodotto il contesto vede solo quel prodotto."],code:'Posizione Prodotto = RANKX(ALL(Prodotti[Product]), [Vendite Totali])',tbl:{c:["Product","Vendite Totali","Posizione"],r:[["Zaino",180,1],["Lampada",90,2],["Tazza",64,3],["Borraccia",60,4]]}},
{h:"Perché ALL",say:"Tutti i campioni nell'arena.",p:["Senza ALL, nella riga dello Zaino la tabella Prodotti[Product] contiene solo lo Zaino: è primo su uno. Ogni prodotto risulterebbe 1.","Con ALLSELECTED al posto di ALL la classifica tiene conto degli slicer: posizione tra i prodotti selezionati."]},
{h:"Pareggi e ordine",say:"Quando due campioni pareggiano.",p:["RANKX ha argomenti facoltativi: il quarto è l'ordine (<code>DESC</code> predefinito, <code>ASC</code> per mettere primo il più piccolo), il quinto gestisce i pareggi: <code>Skip</code> (1, 1, 3, predefinito) o <code>Dense</code> (1, 1, 2).","Come rank e dense_rank di SQL e PySpark."]},
{h:"TOPN",say:"Solo i migliori.",p:["<code>TOPN(n, tabella, espressione)</code> restituisce le prime n righe della tabella secondo l'espressione. Dentro CALCULATE, calcola la misura solo su di loro."],code:'Vendite Top 2 Prodotti =\nCALCULATE(\n    [Vendite Totali],\n    TOPN(2, ALL(Prodotti[Product]), [Vendite Totali])\n)',out:"270"},
{h:"Classifiche nei report",say:"Il podio sul tabellone.",p:["Per mostrare solo i primi N in un visual spesso basta il <b>filtro primi N</b> del riquadro Filtri (piano del Crivello). RANKX serve quando la posizione deve comparire come numero, essere usata in altri calcoli o in formattazioni condizionali.","Una classifica «Altri» (i primi 5 e poi tutti gli altri insieme) richiede tecniche più avanzate, basate su queste stesse funzioni."]},
{h:"Errori tipici",say:"Il Campione elimina chi sbaglia la classifica.",p:["<b>RANKX senza ALL</b>: tutti primi.","<b>Classifica sulla colonna sbagliata</b>: ALL(Vendite[City]) per classificare prodotti.","<b>Dimenticare i pareggi</b>.","<b>TOPN senza ordine chiaro</b>: con pareggi all'ultimo posto può restituire più di n righe."]}
],[
{z:1,t:"mc",q:"Che cosa calcola RANKX?",o:["La posizione in classifica","La somma","La media","Il primo valore"],a:0,x:"Rank."},
{z:1,t:"mc",q:"Perché si usa ALL nel primo argomento di RANKX?",m:1,o:["Per confrontare con l'elenco completo, non solo con l'elemento del contesto","Per velocità","Per i colori","Non serve"],a:0,x:"Senza ALL tutti sono primi."},
{z:1,t:"mc",q:"Qual è l'ordine predefinito di RANKX?",o:["Il valore più grande è primo","Il più piccolo è primo","Alfabetico","Casuale"],a:0,x:"DESC."},
{z:1,t:"mc",q:"Che cosa restituisce TOPN?",o:["Le prime n righe di una tabella secondo un'espressione","Un numero","La posizione","Il massimo"],a:0,x:"Una tabella."},
{z:1,t:"mc",q:"Con il pareggio Dense, due primi a pari merito e poi uno: le posizioni sono…",o:["1, 1, 2","1, 1, 3","1, 2, 3","2, 2, 3"],a:0,x:"Senza salti."},
{z:2,t:"fl",q:"La posizione del prodotto",c:'___(ALL(Prodotti[Product]), [Vendite Totali])',o:["RANKX","TOPN","RANK","ORDER"],a:0,x:"RANKX."},
{z:2,t:"fl",q:"I primi 3 prodotti",c:'___(3, ALL(Prodotti[Product]), [Vendite Totali])',o:["TOPN","RANKX","FIRST","TOP"],a:0,x:"TOPN."},
{z:2,t:"bk",q:"Componi la classifica dal più piccolo",w:["RANKX(ALL(Prodotti[Product]),","[Vendite Totali], ,","ASC)"],z2:["DESC)","ALL)"],x:"Il quarto argomento."},
{z:2,t:"fl",q:"Classifica tra i prodotti selezionati",c:'RANKX(___(Prodotti[Product]), [Vendite Totali])',o:["ALLSELECTED","ALL","VALUES","FILTER"],a:0,x:"Rispetta gli slicer."},
{z:2,t:"or",q:"Metti in ordine: il totale dei primi 2 prodotti",w:["Vendite Totali = SUM(Vendite[Amount])","Top2 = TOPN(2, ALL(Prodotti[Product]), [Vendite Totali])","CALCULATE([Vendite Totali], Top2) dentro una misura con VAR"],x:"Tabella dei migliori, poi la misura su di loro."},
{z:3,t:"mc",q:"Con le tabelle Vendite e Prodotti, quale posizione ha la Tazza?",tbl:G_VEND,tbl2:G_PROD,o:["3","2","4","1"],a:0,py:GPYD+"from collections import Counter\nc=Counter()\nfor r in V:c[P[r[2]][0]]+=r[5]\nprint(sorted(c.values(),reverse=True).index(c['Tazza'])+1)",x:"Zaino 180, Lampada 90, Tazza 64, Borraccia 60."},
{z:3,t:"mc",q:"Che cosa mostra RANKX(Prodotti[Product], [Vendite Totali]), senza ALL, in una tabella per prodotto?",o:["1 per ogni prodotto","La classifica giusta","Vuoto","Errore"],a:0,x:"Ogni riga vede solo sé stessa."},
{z:3,t:"mc",q:"Con le tabelle Vendite e Prodotti, quanto vale Vendite Top 2 Prodotti?",tbl:G_VEND,tbl2:G_PROD,o:["270","180","244","394"],a:0,x:"180 + 90."},
{z:3,t:"mc",q:"Con le tabelle Vendite e Prodotti e uno slicer City = Roma, che posizione ha la Lampada con ALLSELECTED?",tbl:G_VEND,tbl2:G_PROD,o:["2","1","3","4"],a:0,py:GPYD+"from collections import Counter\nc=Counter()\nfor r in V:\n  if r[3]=='Roma':c[P[r[2]][0]]+=r[5]\nprint(sorted(c.values(),reverse=True).index(c['Lampada'])+1)",x:"A Roma: Zaino 135, Lampada 60, Tazza 24."},
{z:3,t:"mc",q:"Con le città della tabella Vendite, quale posizione ha Milano in RANKX(ALL(Vendite[City]), [Vendite Totali], , ASC)?",tbl:G_VEND,o:["1","3","2","Vuoto"],a:0,x:"In ordine crescente, il più piccolo (85) è primo."}
],[
{t:"fl",q:"Completa",c:'RANKX(ALL(Prodotti[Product]), [Vendite Totali], , DESC, ___)',o:["Dense","Skip","Tie","Next"],a:0,x:"Senza salti."},
{t:"mc",q:"Con il pareggio Skip (predefinito), due secondi a pari merito: il successivo è…",o:["Quarto","Terzo","Secondo","Primo"],a:0,x:"1, 2, 2, 4."},
{t:"mc",q:"Per mostrare solo i 5 migliori in un grafico, senza numeri di posizione, che cosa basta?",o:["Il filtro primi N","RANKX","TOPN","Una colonna calcolata"],a:0,x:"Niente DAX."},
{t:"bk",q:"Componi la posizione della città",w:["RANKX(","ALL(Vendite[City]),","[Vendite Totali])"],z2:["Vendite[City],","SUM(City))"],x:"Con ALL."},
{t:"mc",q:"Con la tabella Vendite, quale città è prima in RANKX per Vendite Totali?",tbl:G_VEND,o:["Roma","Napoli","Milano","Pari"],a:0,x:"219."},
{t:"mc",q:"TOPN dentro CALCULATE serve a…",o:["Calcolare la misura solo sui primi n elementi","Ordinare il visual","Filtrare il report","Contare"],a:0,x:"Un filtro con i migliori."},
{t:"mc",q:"RANKX e dense_rank di SQL…",o:["Fanno la stessa cosa con l'opzione Dense","Non c'entrano","Sono opposti","Funzionano solo su date"],a:0,x:"Le classifiche sono ovunque."}
],[
{t:"mc",q:"Con le tabelle Vendite e Prodotti, quanto vale CALCULATE([Vendite Totali], TOPN(1, ALL(Prodotti[Category]), [Vendite Totali]))?",tbl:G_VEND,tbl2:G_PROD,o:["240","154","394","180"],a:0,x:"Viaggio è la categoria migliore."},
{t:"mc",q:"Trova l'errore",c:'Posizione = RANKX(ALL(Vendite[City]), [Vendite Totali])  // in una tabella per Product',o:["Classifica le città, non i prodotti: serve ALL(Prodotti[Product])","RANKX è sbagliato","Manca ASC","Non ci sono errori"],a:0,x:"La tabella deve contenere gli elementi da confrontare."},
{t:"or",q:"Metti in ordine: evidenziare in rosso i 2 prodotti peggiori",w:["Posizione Asc = RANKX(ALL(Prodotti[Product]), [Vendite Totali], , ASC)","Formattazione condizionale sulla colonna Vendite","Regola: rosso se Posizione Asc <= 2","Controllare con un esempio"],x:"RANKX nelle formattazioni."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, quali prodotti sono rossi con quella regola?",tbl:G_VEND,tbl2:G_PROD,o:["Borraccia e Tazza","Zaino e Lampada","Tazza e Lampada","Solo Borraccia"],a:0,x:"60 e 64."},
{t:"mc",q:"Due prodotti hanno entrambi 100 di vendite e sono i migliori. Con il pareggio predefinito, che posizione ha il terzo?",m:1,o:["3","2","1","4"],a:0,x:"Skip: 1, 1, 3."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, quale quota delle vendite fanno i Top 2 prodotti?",tbl:G_VEND,tbl2:G_PROD,o:["68,5%","45,7%","50%","31,5%"],a:0,py:"print(str(round(270/394*100,1)).replace('.',',')+'%')",x:"270 / 394."},
{t:"mc",q:"Ultima domanda dell'Arena: qual è l'errore più comune con RANKX?",o:["Dimenticare ALL e ottenere tutti primi","Usare DESC","Usare una misura","Usarlo in una tabella"],a:0,x:"Tutti nell'arena."}
]);

/* ---------- Piano 35 · Quadrivio · SWITCH e SELECTEDVALUE ---------- */
const B35=mkFloor(35,"Quadrivio","SWITCH, SELECTEDVALUE e misure dinamiche",MERIDIA,
"Un crocevia di quattro strade nel deserto, dove un viaggiatore sceglie la direzione e tutto il paesaggio cambia. Qui si impara a far scegliere al lettore che cosa calcolare.",
mkBoss("La Sentinella del Quadrivio","gboss35","«Quattro strade, quattro destini. Il lettore sceglie la strada: la tua misura sa seguirlo?»","«Ora il lettore sceglie due strade insieme! E adesso, dove vai?»","«Hai guidato ogni viaggiatore. L'isola è tua.»","«Hai preso la strada sbagliata. Torna.»","Pietra del Quadrivio"),
[
{h:"SWITCH",say:"Al Quadrivio ogni strada ha la sua risposta.",p:["<code>SWITCH(espressione, valore1, risultato1, valore2, risultato2, …, altrimenti)</code> confronta l'espressione con una serie di valori e restituisce il risultato del primo che coincide; l'ultimo argomento è il valore se nessuno coincide.","È più leggibile di tanti IF annidati."],code:'Fascia Città =\nSWITCH(\n    SELECTEDVALUE(Vendite[City]),\n    "Roma", "Capitale",\n    "Milano", "Nord",\n    "Altro"\n)'},
{h:"SWITCH(TRUE(), …)",say:"La strada delle condizioni.",p:["Per controllare condizioni invece di valori si scrive <code>SWITCH(TRUE(), condizione1, risultato1, condizione2, risultato2, …)</code>: vince la prima condizione vera. È il modo pulito di fare fasce su una misura."],code:'Livello =\nSWITCH(\n    TRUE(),\n    [Vendite Totali] >= 200, "Oro",\n    [Vendite Totali] >= 80, "Argento",\n    "Bronzo"\n)'},
{h:"SELECTEDVALUE e HASONEVALUE",say:"Che strada ha scelto il viaggiatore?",p:["<code>SELECTEDVALUE(colonna, alternativa)</code> restituisce il valore della colonna se nel contesto ce n'è <b>uno solo</b>; altrimenti l'alternativa (o vuoto). È il modo di sapere che cosa ha scelto il lettore in uno slicer.","<code>HASONEVALUE(colonna)</code> dice solo se il valore è uno (vero o falso)."],code:'Titolo = "Vendite di " & SELECTEDVALUE(Vendite[City], "tutte le città")'},
{h:"La misura dinamica",say:"Il lettore sceglie la strada.",p:["Una tabella <b>scollegata</b> (senza relazioni) con i nomi delle metriche, Metrica[Nome] = Vendite, Ordini, Quantità, messa in uno slicer, permette al lettore di scegliere che cosa vedere. Una misura legge la scelta con SELECTEDVALUE e con SWITCH restituisce la misura giusta.","Oggi Power BI offre anche i <b>parametri dei campi</b>, che fanno la stessa cosa senza scrivere SWITCH; capire questa tecnica però aiuta a capire anche quelli."],code:'Metrica Scelta =\nSWITCH(\n    SELECTEDVALUE(Metrica[Nome]),\n    "Vendite", [Vendite Totali],\n    "Ordini", COUNTROWS(Vendite),\n    "Quantità", SUM(Vendite[Qty])\n)'},
{h:"Titoli dinamici",say:"Il cartello che cambia.",p:["Anche i titoli dei visual possono essere misure: nelle impostazioni del titolo, il pulsante fx permette di scegliere una misura di testo. «Vendite di Roma» quando il lettore sceglie Roma, «Vendite di tutte le città» altrimenti.","Il lettore capisce sempre che cosa sta guardando."]},
{h:"Errori tipici",say:"La Sentinella confonde chi non controlla.",p:["<b>Ordine delle condizioni</b> in SWITCH(TRUE()): la più restrittiva va prima.","<b>SELECTEDVALUE senza alternativa</b>: vuoto quando sono scelti più valori.","<b>Tabella delle metriche collegata</b> al modello: deve restare scollegata.","<b>Valori scritti diversamente</b> nello slicer e in SWITCH: «Quantita» non è «Quantità»."]}
],[
{z:1,t:"mc",q:"Che cosa fa SWITCH?",o:["Restituisce il risultato del primo valore che coincide","Somma","Ordina","Filtra il report"],a:0,x:"Una serie di casi."},
{z:1,t:"mc",q:"Che cosa restituisce SELECTEDVALUE quando nel contesto ci sono più valori?",m:1,o:["L'alternativa indicata, o vuoto","Il primo","L'ultimo","Errore"],a:0,x:"Uno solo, altrimenti l'alternativa."},
{z:1,t:"mc",q:"A che cosa serve SWITCH(TRUE(), …)?",o:["A controllare condizioni in ordine","A sommare","A ordinare","A creare tabelle"],a:0,x:"Fasce sulle misure."},
{z:1,t:"mc",q:"Che cosa restituisce HASONEVALUE?",o:["Vero o falso: c'è un solo valore nel contesto?","Il valore","Il numero di valori","Una tabella"],a:0,x:"Un controllo."},
{z:1,t:"mc",q:"Come deve essere la tabella delle metriche per una misura dinamica?",o:["Scollegata dal modello","Collegata a Vendite","Uguale a Vendite","Nascosta"],a:0,x:"Serve solo allo slicer."},
{z:2,t:"fl",q:"La città scelta, o un testo",c:'___(Vendite[City], "tutte le città")',o:["SELECTEDVALUE","VALUES","HASONEVALUE","FIRST"],a:0,x:"SELECTEDVALUE."},
{z:2,t:"fl",q:"Condizioni in ordine",c:'SWITCH(___, [Vendite Totali] >= 200, "Oro", "Altro")',o:["TRUE()","FALSE()","1","[Vendite Totali]"],a:0,x:"TRUE()."},
{z:2,t:"bk",q:"Componi il titolo dinamico",w:['"Vendite di " &','SELECTEDVALUE(Vendite[City],','"tutte le città")'],z2:["+ Vendite[City]","VALUES(City)"],x:"Testo e scelta."},
{z:2,t:"fl",q:"La misura scelta dal lettore",c:'SWITCH(SELECTEDVALUE(Metrica[Nome]), "Vendite", ___, "Ordini", COUNTROWS(Vendite))',o:["[Vendite Totali]","\"Vendite\"","Vendite","SUM"],a:0,x:"La misura."},
{z:2,t:"or",q:"Metti in ordine: una misura dinamica",w:["Creare la tabella Metrica con i nomi","Lasciarla scollegata","Metterla in uno slicer","Scrivere Metrica Scelta con SWITCH e SELECTEDVALUE","Usare Metrica Scelta nel grafico"],x:"Il lettore sceglie."},
{z:3,t:"mc",q:"Con la tabella Vendite, in un grafico per City, che cosa mostra Livello per Napoli?",tbl:G_VEND,o:["Argento","Oro","Bronzo","Vuoto"],a:0,x:"90: maggiore di 80, minore di 200."},
{z:3,t:"mc",q:"E per Milano?",tbl:G_VEND,o:["Argento","Bronzo","Oro","Vuoto"],a:0,x:"85 supera 80."},
{z:3,t:"mc",q:"Con uno slicer su Roma e Milano insieme, che cosa mostra Titolo?",o:["Vendite di tutte le città","Vendite di Roma","Vendite di Roma, Milano","Errore"],a:0,x:"Due valori: l'alternativa."},
{z:3,t:"mc",q:"Con la tabella Vendite e lo slicer Metrica su «Quantità», quanto vale Metrica Scelta per Roma?",tbl:G_VEND,o:["8","219","4","19"],a:0,py:GPYD+"print(sum(r[4] for r in V if r[3]=='Roma'))",x:"SUM(Vendite[Qty]) per Roma."},
{z:3,t:"mc",q:"Trova l'errore",c:'Livello =\nSWITCH(TRUE(),\n    [Vendite Totali] >= 80, "Argento",\n    [Vendite Totali] >= 200, "Oro",\n    "Bronzo")',o:["L'ordine: chi supera 200 supera anche 80 e diventa Argento","SWITCH è sbagliato","Manca SELECTEDVALUE","Non ci sono errori"],a:0,x:"La più restrittiva va prima."}
],[
{t:"fl",q:"Completa",c:'SWITCH(SELECTEDVALUE(Vendite[City]), "Roma", "Capitale", ___)',o:['"Altro"',"ELSE","DEFAULT","OTHERWISE"],a:0,x:"L'ultimo argomento è l'altrimenti."},
{t:"mc",q:"Che cosa restituisce SELECTEDVALUE senza alternativa se sono scelti più valori?",o:["Vuoto","Il primo","Errore","Zero"],a:0,x:"Vuoto."},
{t:"mc",q:"Dove si collega una misura di testo al titolo di un visual?",o:["Con il pulsante fx nelle impostazioni del titolo","In Power Query","Nel modello","Non si può"],a:0,x:"Formattazione con una misura."},
{t:"bk",q:"Componi: il controllo di valore unico",w:["IF(HASONEVALUE(Vendite[City]),","[Vendite Totali])"],z2:["IF(SELECTEDVALUE(),","SUM(City))"],x:"Solo con una città."},
{t:"mc",q:"Che cosa offre oggi Power BI per la stessa idea della misura dinamica?",o:["I parametri dei campi","Le colonne calcolate","I temi","Niente"],a:0,x:"Senza scrivere SWITCH."},
{t:"mc",q:"Con la tabella Vendite, in un grafico per City, Livello per Roma vale…",tbl:G_VEND,o:["Oro","Argento","Bronzo","Vuoto"],a:0,x:"219."},
{t:"mc",q:"Perché la tabella Metrica deve restare scollegata?",o:["Altrimenti filtrerebbe i dati invece di scegliere la misura","Per velocità","Per i colori","Non deve"],a:0,x:"Serve solo come scelta."}
],[
{t:"mc",q:"Con la tabella Vendite e lo slicer Metrica su «Ordini», quanto vale Metrica Scelta in una scheda senza altri filtri?",tbl:G_VEND,o:["8","394","19","3"],a:0,x:"COUNTROWS(Vendite)."},
{t:"mc",q:"Trova l'errore: lo slicer Metrica ha il valore «Quantita» ma in SWITCH è scritto «Quantità». Che cosa mostra la misura scegliendo Quantita?",o:["Vuoto: nessun valore coincide e non c'è altrimenti","La quantità","Le vendite","Errore"],a:0,x:"I testi devono coincidere."},
{t:"or",q:"Metti in ordine i casi di SWITCH(TRUE()) per le fasce di sconto",w:["[Vendite Totali] >= 1000, 0.15","[Vendite Totali] >= 500, 0.10","[Vendite Totali] >= 100, 0.05","0"],x:"Dalla più restrittiva."},
{t:"mc",q:"Con le tabelle Vendite e Prodotti, in una tabella per Product, quanti prodotti sono «Bronzo» con la misura Livello?",tbl:G_VEND,tbl2:G_PROD,o:["2","1","3","0"],a:0,py:GPYD+"from collections import Counter\nc=Counter()\nfor r in V:c[r[2]]+=r[5]\nprint(sum(1 for v in c.values() if v<80))",x:"Tazza 64 e Borraccia 60."},
{t:"mc",q:"Che cosa mostra Fascia Città nella riga del totale di una tabella per città?",m:1,o:["Altro: nel totale non c'è una città sola","Capitale","Nord","Errore"],a:0,x:"SELECTEDVALUE dà vuoto, che non coincide con nessun caso."},
{t:"mc",q:"Vuoi mostrare la quota di una città solo quando ne è scelta una, e vuoto altrimenti. Che cosa usi?",o:["IF(HASONEVALUE(Vendite[City]), [Quota Città])","SWITCH senza condizioni","TOPN","RANKX"],a:0,x:"Il controllo del valore unico."},
{t:"mc",q:"Ultima domanda dell'isola: che cosa permettono SWITCH e SELECTEDVALUE insieme?",o:["Misure e testi che cambiano in base alle scelte del lettore","Nuove relazioni","Pulizia dei dati","Pubblicare"],a:0,x:"Report che seguono il lettore."}
]);

PBFLOORS.push(B31,B32,B33,B34,B35);
