/* DataLeveling · Torre Cremisi · Distretto III · Le Trasmutazioni (piani 11-15) */
const RUNA={name:"Maestra Runa",img:"maestro_d3"};
TB.raw={n:"raw_orders",c:["order_id","amount_txt","qty_txt"],r:[[101,"40.50","2"],[102,"120","1"],[103,"n/d","3"],[104,"35,00","1"],[105,"80","due"]]};
TB.ppl={n:"contacts",c:["contact_id","full_name","email","code"],r:[[1,"Anna Rossi","Anna.Rossi@Mail.IT","IT-RM-001"],[2,"BRUNO VERDI","bruno.verdi@mail.it","IT-MI-002"],[3,"Carla Neri","carla@mail.it","IT-RM-003"]]};
TB.ship={n:"shipments",c:["order_id","order_date","ship_date"],r:[[101,"2026-03-02","2026-03-05"],[102,"2026-03-15","2026-03-16"],[103,"2026-03-28","2026-04-04"],[104,"2026-04-20",null]]};
TB.reach={n:"contacts",c:["customer_id","name","mobile","landline","city"],r:[[1,"Anna","333 111","06 555","Roma"],[2,"Bruno",null,"02 777","Milano"],[3,"Carla","347 222",null,null],[4,"Dario",null,null,"Napoli"]]};

/* ---------- Piano 11 · Fucina · tipi di dato, CAST e TRY_CAST ---------- */
const P11=mkFloor(11,"Fucina","Tipi di dato, CAST e TRY_CAST",RUNA,
"La città dei fabbri alchimisti, dove ogni metallo può diventare un altro. Qui si impara che ogni valore ha un tipo, e come trasformarlo.",
mkBoss("Il Mutaforma","boss_mutaforma","«Sono un numero? Sono un testo? Sono quello che credi tu… finché non sbagli.»","«Cambio forma a ogni colpo! Riconoscimi, se puoi!»","«Hai visto la mia vera forma. Passa.»","«Mi hai scambiato per un altro. Torna.»","Lingotto del Mutaforma"),
[
{h:"Ogni valore ha un tipo",say:"Sono Runa. Nella mia fucina niente è ciò che sembra finché non ne conosci il tipo.",p:["Ogni colonna ha un <b>tipo di dato</b>, che dice che genere di valori può contenere. I più usati in SQL Server:"],tbl:{c:["tipo","contiene","esempio"],r:[["INT","numeri interi","42"],["DECIMAL(10,2)","decimali esatti: 10 cifre, 2 dopo il punto","40.50"],["VARCHAR(50)","testo fino a 50 caratteri","'Roma'"],["NVARCHAR(50)","testo con qualunque alfabeto","N'Αθήνα'"],["DATE","una data","'2026-03-02'"],["DATETIME2","data e ora","'2026-03-02 14:30'"],["BIT","0 o 1 (vero o falso)","1"]]}},
{h:"Perché contano",say:"Il tipo decide cosa puoi farci.",p:["Il tipo decide <b>quali operazioni</b> funzionano e <b>come si ordina</b>: già al piano 6 hai visto che '100' viene prima di '20' se è testo.","Nel lavoro sui dati capita di continuo: file CSV, Excel e sistemi esterni spesso consegnano <b>tutto come testo</b>. Prima di sommare, confrontare o ordinare bisogna convertire nel tipo giusto."]},
{h:"CAST: trasformare",say:"Il primo incantesimo della fucina.",p:["<code>CAST(valore AS tipo)</code> converte un valore in un altro tipo. Se la conversione è impossibile, la query <b>si ferma con un errore</b>, anche se il valore sbagliato è uno solo su un milione."],code:"SELECT CAST('40.50' AS DECIMAL(10,2)) AS amount,\n       CAST(101 AS VARCHAR(10)) AS order_code;",tbl:{c:["amount","order_code"],r:[["40.50","'101'"]]}},
{h:"TRY_CAST: provare",say:"Un fabbro prudente prova il metallo prima di forgiarlo.",p:["<code>TRY_CAST(valore AS tipo)</code> fa lo stesso, ma se la conversione fallisce restituisce <b>NULL</b> invece dell'errore.","È perfetto per trovare i valori sporchi: le righe dove il testo c'è ma TRY_CAST dà NULL sono quelle da sistemare. Nota che '35,00' fallisce: in SQL il separatore decimale è il <b>punto</b>."],code:"SELECT order_id, amount_txt\nFROM raw_orders\nWHERE TRY_CAST(amount_txt AS DECIMAL(10,2)) IS NULL;",tbl:{c:["order_id","amount_txt"],r:[[103,"n/d"],[104,"35,00"]]}},
{h:"La divisione intera",say:"La trappola più antica della fucina.",p:["Se dividi due <b>INT</b>, il risultato è un INT: la parte decimale viene tagliata. <code>7 / 2</code> fa <b>3</b>; <code>7 / 2.0</code> fa 3.5, perché basta un decimale per avere un risultato decimale.","Anche <b>AVG su una colonna INT</b> restituisce un intero: la media di 120 e 35 dà 77, non 77.5. Per avere i decimali converti prima: <code>AVG(CAST(amount AS DECIMAL(10,2)))</code>."]},
{h:"Errori tipici",say:"Le scintille bruciano chi è distratto.",p:["<b>CAST su dati sporchi</b>: basta un 'n/d' per bloccare tutto. Prima controlla con TRY_CAST.","<b>DECIMAL senza precisione</b>: <code>DECIMAL</code> da solo vale DECIMAL(18,0), cioè <b>senza decimali</b>: 40.50 diventa 41.","<b>Conversione nascosta</b>: se confronti una colonna di testo con un numero, SQL Server prova a convertire il testo in numero e si ferma al primo valore non numerico.","<b>Divisione tra interi</b>: controlla sempre il tipo prima di dividere o fare medie."]}
],[
{z:1,t:"mc",q:"Quale tipo usi per un importo come 40.50?",o:["DECIMAL(10,2)","INT","VARCHAR(10)","BIT"],a:0,x:"DECIMAL conserva i decimali in modo esatto."},
{z:1,t:"mc",q:"Che cosa fa CAST?",o:["Converte un valore in un altro tipo","Arrotonda un numero","Cambia il tipo della colonna nella tabella","Toglie i NULL"],a:0,x:"Converte nel risultato; la tabella non cambia."},
{z:1,t:"mc",q:"Che cosa restituisce TRY_CAST se la conversione fallisce?",o:["NULL","Un errore","0","Il valore originale"],a:0,x:"È la differenza con CAST, che invece si ferma."},
{z:1,t:"mc",q:"Quanto vale 7 / 2 tra due INT?",o:["3","3.5","4","Errore"],a:0,x:"Tra interi la parte decimale viene tagliata."},
{z:1,t:"mc",q:"Quale tipo contiene solo 0 o 1?",o:["BIT","INT","DATE","DECIMAL(1,0)"],a:0,x:"BIT si usa per i sì/no."},
{z:2,t:"fl",q:"Converti il testo in decimale",c:"SELECT CAST(amount_txt AS ___)\nFROM raw_orders;",o:["DECIMAL(10,2)","DECIMAL(10;2)","NUMBER","FLOAT TEXT"],a:0,x:"DECIMAL(cifre totali, cifre decimali)."},
{z:2,t:"bk",q:"Componi l'espressione: converti qty_txt in intero senza rischiare errori",w:["TRY_CAST(","qty_txt","AS","INT",")"],z2:["CAST(","TO"],x:"TRY_CAST(qty_txt AS INT)."},
{z:2,t:"fl",q:"Trova le righe con importi non convertibili",c:"SELECT order_id\nFROM raw_orders\nWHERE TRY_CAST(amount_txt AS DECIMAL(10,2)) ___;",o:["IS NULL","= NULL","= 0","IS EMPTY"],a:0,x:"TRY_CAST dà NULL dove la conversione fallisce; e con NULL si usa IS NULL."},
{z:2,t:"fl",q:"Fai in modo che la divisione dia 3.5",c:"SELECT 7 / ___;",o:["2.0","2","INT 2","'2'"],a:0,x:"Basta un decimale per un risultato decimale."},
{z:2,t:"bk",q:"Componi la media con i decimali",w:["AVG(","CAST(","amount","AS","DECIMAL(10,2)","))"],z2:["INT","TRY("],x:"Prima converti, poi fai la media."},
{z:3,t:"mc",q:"Che cosa succede?",tbl:TB.raw,c:"SELECT CAST(amount_txt AS DECIMAL(10,2))\nFROM raw_orders;",o:["Errore: 'n/d' non si converte","5 righe, con NULL per 'n/d'","Salta la riga 103","Converte 'n/d' in 0"],a:0,x:"CAST si ferma al primo valore impossibile. Serve TRY_CAST."},
{z:3,t:"mc",q:"Quante righe restituisce?",tbl:TB.raw,c:"SELECT order_id\nFROM raw_orders\nWHERE TRY_CAST(qty_txt AS INT) IS NULL;",o:["1","2","0","5"],a:0,x:"Solo 'due' (ordine 105) non è un numero."},
{z:3,t:"mc",q:"Che cosa restituisce TRY_CAST('35,00' AS DECIMAL(10,2))?",o:["NULL","35.00","3500","Errore"],a:0,x:"In SQL il separatore decimale è il punto: la virgola fa fallire la conversione."},
{z:3,t:"mc",q:"Che cosa restituisce CAST(40.50 AS DECIMAL)?",o:["41","40.50","40","Errore"],a:0,x:"DECIMAL senza precisione è DECIMAL(18,0): niente decimali, e il valore viene arrotondato."},
{z:3,t:"mc",q:"Gli importi di Milano sono 120 e 35, colonna INT. Quanto vale AVG(amount) per Milano?",o:["77","77.5","78","155"],a:0,x:"Su una colonna INT anche la media è intera: il .5 viene tagliato."}
],[
{t:"mc",q:"Quale tipo usi per un nome di città?",o:["VARCHAR(50)","INT","DECIMAL(10,2)","BIT"],a:0,x:"Il testo va in VARCHAR (o NVARCHAR per ogni alfabeto)."},
{t:"fl",q:"Converti senza rischiare errori",c:"SELECT ___(qty_txt AS INT)\nFROM raw_orders;",o:["TRY_CAST","CAST","SAFE","CONVERT_OR"],a:0,x:"TRY_CAST restituisce NULL se fallisce."},
{t:"mc",q:"Quanto vale 9 / 4 tra due INT?",o:["2","2.25","3","Errore"],a:0,x:"La parte decimale viene tagliata."},
{t:"mc",q:"Che cosa restituisce TRY_CAST('120' AS INT)?",o:["120","NULL","'120'","Errore"],a:0,x:"'120' è un numero valido."},
{t:"mc",q:"Che cosa restituisce TRY_CAST('n/d' AS INT)?",o:["NULL","0","Errore","'n/d'"],a:0,x:"Conversione impossibile: NULL."},
{t:"bk",q:"Componi l'espressione: converti l'ID in testo",w:["CAST(","order_id","AS","VARCHAR(10)",")"],z2:["TRY","INT"],x:"CAST(order_id AS VARCHAR(10))."},
{t:"mc",q:"Perché i dati da un CSV vanno spesso convertiti?",o:["Arrivano tutti come testo","Sono sempre sbagliati","Il CSV non ha righe","SQL non legge i CSV"],a:0,x:"Prima di calcolare bisogna dare a ogni colonna il suo tipo."}
],[
{t:"mc",q:"Quante righe restituisce?",tbl:TB.raw,c:"SELECT order_id\nFROM raw_orders\nWHERE TRY_CAST(amount_txt AS DECIMAL(10,2)) > 50;",o:["2","3","1","5"],a:0,x:"Convertibili: 40.50, 120, 80. Sopra 50: 102 e 105."},
{t:"mc",q:"Trova l'errore",c:"SELECT order_id\nFROM raw_orders\nWHERE TRY_CAST(qty_txt AS INT) = NULL;",o:["Con NULL serve IS NULL","TRY_CAST non va in WHERE","INT va tra virgolette","Non ci sono errori"],a:0,x:"= NULL non è mai vero."},
{t:"mc",q:"Quanto vale?",c:"SELECT SUM(TRY_CAST(amount_txt AS DECIMAL(10,2)))\nFROM raw_orders;",tbl:TB.raw,o:["240.50","275.50","NULL","Errore"],a:0,x:"40.50 + 120 + 80; i NULL vengono ignorati da SUM."},
{t:"or",q:"Metti in ordine: i valori non convertibili, ordinati per ID",w:["SELECT order_id, amount_txt","FROM raw_orders","WHERE TRY_CAST(amount_txt AS DECIMAL(10,2)) IS NULL","ORDER BY order_id;"],x:"Il classico controllo di qualità su una tabella grezza."},
{t:"mc",q:"Vuoi la media esatta di una colonna INT. Quale espressione?",m:1,o:["AVG(CAST(amount AS DECIMAL(10,2)))","CAST(AVG(amount) AS DECIMAL(10,2))","AVG(amount) / 1","AVG(amount AS DECIMAL)"],a:0,x:"Converti prima della media: dopo, i decimali sono già persi."},
{t:"mc",q:"Che cosa restituisce CAST(7 AS DECIMAL(10,2)) / 2?",o:["3.5","3","4","Errore"],a:0,x:"Basta che un lato sia decimale."},
{t:"mc",q:"Che cosa restituisce TRY_CAST('2.5' AS INT)?",o:["NULL","2","3","2.5"],a:0,x:"'2.5' non è scritto come intero: la conversione da testo a INT fallisce."}
]);

/* ---------- Piano 12 · Filatoio · funzioni sul testo ---------- */
const P12=mkFloor(12,"Filatoio","Funzioni sul testo",RUNA,
"La città delle filande, dove il filo si taglia, si unisce e si ritinge. Qui si impara a lavorare il testo.",
mkBoss("La Tessitrice","boss_tessitrice","«Ogni parola è un filo. Io li annodo, tu sai scioglierli?»","«Ora la mia tela si stringe! Taglia il filo giusto!»","«Hai sciolto ogni nodo. Passa.»","«Ti sei impigliato nella mia tela. Torna.»","Fuso della Tessitrice"),
[
{h:"Perché lavorare il testo",say:"Il testo arriva sempre un po' sfilacciato.",p:["Nomi scritti in maiuscolo o minuscolo, spazi in più, codici da spezzare, email da cui ricavare il dominio: le <b>funzioni sul testo</b> servono a pulire e a ricavare informazioni da colonne di testo.","Ogni funzione restituisce un valore nuovo nel risultato; la tabella non cambia."]},
{h:"Lunghezza, maiuscole, spazi",say:"I primi tre attrezzi del filatoio.",p:["<code>LEN(s)</code> conta i caratteri, ma <b>non conta gli spazi finali</b>.","<code>UPPER(s)</code> e <code>LOWER(s)</code> mettono tutto in maiuscolo o minuscolo.","<code>TRIM(s)</code> toglie gli spazi all'inizio e alla fine (<code>LTRIM</code> solo a sinistra, <code>RTRIM</code> solo a destra)."],code:"SELECT LOWER(email) AS email_clean,\n       UPPER(full_name) AS name_upper\nFROM contacts;"},
{h:"Tagliare il filo",say:"Prendi solo il pezzo che ti serve.",p:["<code>LEFT(s, n)</code> e <code>RIGHT(s, n)</code> prendono i primi o gli ultimi n caratteri.","<code>SUBSTRING(s, inizio, lunghezza)</code> prende un pezzo in mezzo. In SQL si conta <b>da 1</b>, non da 0.","<code>CHARINDEX(cerca, s)</code> dice in che posizione si trova un testo dentro un altro (0 se non c'è)."],code:"SELECT code,\n       LEFT(code, 2) AS country,\n       SUBSTRING(code, 4, 2) AS province,\n       RIGHT(code, 3) AS num\nFROM contacts;",tbl:{c:["code","country","province","num"],r:[["IT-RM-001","IT","RM","001"],["IT-MI-002","IT","MI","002"],["IT-RM-003","IT","RM","003"]]}},
{h:"Unire e sostituire",say:"Due fili diventano uno.",p:["<code>CONCAT(a, b, …)</code> unisce più testi; se uno è NULL lo tratta come testo vuoto. Con l'operatore <code>+</code> invece, <b>un NULL rende NULL tutto</b>.","<code>REPLACE(s, vecchio, nuovo)</code> sostituisce ogni occorrenza di un testo."],code:"SELECT CONCAT(full_name, ' <', email, '>') AS label,\n       REPLACE(code, '-', '') AS code_compact\nFROM contacts;"},
{h:"Combinarle",say:"Il vero mestiere è annodare le funzioni.",p:["Le funzioni si possono mettere una dentro l'altra. Per prendere la parte di un'email prima della @: trovi la posizione della @ con CHARINDEX e prendi i caratteri a sinistra, uno in meno."],code:"SELECT email,\n       LEFT(email, CHARINDEX('@', email) - 1) AS username\nFROM contacts;",anno:[["CHARINDEX('@', email)","posizione della @: per carla@mail.it è 6"],["- 1","la @ non la vogliamo"],["LEFT(email, 5)","carla"]]},
{h:"Errori tipici",say:"Fili spezzati, nodi sbagliati.",p:["<b>Contare da 0</b>: SUBSTRING('IT-RM-001', 0, 2) non dà 'IT'. Si parte da 1.","<b>+ con NULL</b>: 'Tel ' + phone è NULL se phone è NULL. Con CONCAT no.","<b>Spazi invisibili</b>: 'Roma ' con uno spazio finale non è uguale a 'Roma' per un confronto con LIKE; un TRIM prima evita sorprese.","<b>LEN e gli spazi finali</b>: LEN('ab  ') vale 2."]}
],[
{z:1,t:"mc",q:"Che cosa fa UPPER?",o:["Mette il testo in maiuscolo","Toglie gli spazi","Conta i caratteri","Prende i primi caratteri"],a:0,x:"LOWER fa il contrario."},
{z:1,t:"mc",q:"Che cosa restituisce LEN('IT-RM-001')?",o:["9","8","7","10"],a:0,x:"Anche i trattini sono caratteri."},
{z:1,t:"mc",q:"Quale funzione toglie gli spazi all'inizio e alla fine?",m:1,o:["TRIM","LEN","CUT","STRIP"],a:0,x:"TRIM; LTRIM e RTRIM per un lato solo."},
{z:1,t:"mc",q:"Che cosa restituisce LEFT('IT-RM-001', 2)?",o:["IT","01","IT-","RM"],a:0,x:"I primi 2 caratteri."},
{z:1,t:"mc",q:"Da che numero si conta la posizione in SUBSTRING?",o:["1","0","-1","Dipende"],a:0,x:"In SQL il primo carattere è il numero 1."},
{z:2,t:"fl",q:"Email tutte in minuscolo",c:"SELECT ___(email)\nFROM contacts;",o:["LOWER","UPPER","SMALL","MIN"],a:0,x:"LOWER."},
{z:2,t:"fl",q:"Gli ultimi 3 caratteri del codice",c:"SELECT ___(code, 3)\nFROM contacts;",o:["RIGHT","LEFT","LEN","END"],a:0,x:"RIGHT(code, 3) dà 001, 002, 003."},
{z:2,t:"bk",q:"Componi l'espressione: la sigla di provincia (posizioni 4 e 5)",w:["SUBSTRING(","code,","4,","2",")"],z2:["3,","0,"],x:"Da posizione 4, lunghezza 2."},
{z:2,t:"fl",q:"Togli i trattini dal codice",c:"SELECT REPLACE(code, '-', ___)\nFROM contacts;",o:["''","NULL","' '","'-'"],a:0,x:"Sostituisci con un testo vuoto: ITRM001."},
{z:2,t:"bk",q:"Componi l'espressione: nome ed email uniti, anche se l'email fosse NULL",w:["CONCAT(","full_name,","' - ',","email",")"],z2:["+","LEN("],x:"CONCAT ignora i NULL; con + il risultato diventerebbe NULL."},
{z:3,t:"mc",q:"Che cosa restituisce?",c:"SELECT CHARINDEX('@', 'carla@mail.it');",o:["6","5","0","7"],a:0,x:"c-a-r-l-a sono 5 caratteri: la @ è il sesto."},
{z:3,t:"mc",q:"Che cosa restituisce?",c:"SELECT 'Tel: ' + NULL;",o:["NULL","Tel: ","Tel: NULL","Errore"],a:0,x:"Con + un NULL contagia tutto. CONCAT('Tel: ', NULL) darebbe 'Tel: '."},
{z:3,t:"mc",q:"Che cosa restituisce?",tbl:TB.ppl,c:"SELECT LEFT(email, CHARINDEX('@', email) - 1)\nFROM contacts\nWHERE contact_id = 2;",o:["bruno.verdi","bruno","bruno.verdi@","mail.it"],a:0,x:"Tutto quello che sta prima della @."},
{z:3,t:"mc",q:"Che cosa restituisce LEN('ab  ') (con due spazi finali)?",o:["2","4","3","Errore"],a:0,x:"LEN non conta gli spazi finali."},
{z:3,t:"mc",q:"Quante righe restituisce?",tbl:TB.ppl,c:"SELECT contact_id\nFROM contacts\nWHERE SUBSTRING(code, 4, 2) = 'RM';",o:["2","1","3","0"],a:0,x:"IT-RM-001 e IT-RM-003."}
],[
{t:"fl",q:"I primi 2 caratteri del codice",c:"SELECT ___(code, 2)\nFROM contacts;",o:["LEFT","RIGHT","TOP","FIRST"],a:0,x:"LEFT."},
{t:"mc",q:"Che cosa restituisce LOWER('Roma')?",o:["roma","ROMA","Roma","R"],a:0,x:"Tutto minuscolo."},
{t:"mc",q:"Che cosa restituisce REPLACE('a-b-c', '-', '')?",o:["abc","a b c","a-b-c","Errore"],a:0,x:"Ogni trattino sparisce."},
{t:"mc",q:"Che cosa restituisce CONCAT('A', NULL, 'B')?",o:["AB","NULL","A B","ANULLB"],a:0,x:"CONCAT tratta il NULL come testo vuoto."},
{t:"bk",q:"Componi l'espressione: nome senza spazi ai lati e in maiuscolo",w:["UPPER(","TRIM(","full_name","))"],z2:["LEN(","LEFT("],x:"Le funzioni si annidano: prima TRIM, poi UPPER."},
{t:"mc",q:"Che cosa restituisce SUBSTRING('IT-MI-002', 4, 2)?",o:["MI","-M","I-","002"],a:0,x:"Dal quarto carattere, due caratteri."},
{t:"mc",q:"Che cosa restituisce CHARINDEX('x', 'roma')?",o:["0","NULL","-1","Errore"],a:0,x:"Se il testo non c'è, CHARINDEX restituisce 0."}
],[
{t:"mc",q:"Che cosa restituisce?",tbl:TB.ppl,c:"SELECT RIGHT(email, LEN(email) - CHARINDEX('@', email))\nFROM contacts\nWHERE contact_id = 3;",o:["mail.it","@mail.it","carla","ail.it"],a:0,x:"LEN 13, @ in posizione 6: gli ultimi 7 caratteri, cioè il dominio."},
{t:"mc",q:"Trova l'errore",c:"SELECT SUBSTRING(code, 0, 2) AS country\nFROM contacts;",o:["Si conta da 1: così esce solo 'I'","SUBSTRING vuole 2 argomenti","Manca l'alias","Non ci sono errori"],a:0,x:"Partendo da 0, la 'posizione 0' non esiste e resta solo un carattere. Serve SUBSTRING(code, 1, 2)."},
{t:"or",q:"Metti in ordine: i contatti romani con il nome in maiuscolo",w:["SELECT UPPER(full_name) AS name_upper","FROM contacts","WHERE SUBSTRING(code, 4, 2) = 'RM'","ORDER BY name_upper;"],x:"Funzioni nella SELECT e nella WHERE."},
{t:"mc",q:"Che cosa restituisce LEN(TRIM('  Anna  '))?",o:["4","6","8","2"],a:0,x:"TRIM lascia 'Anna'."},
{t:"mc",q:"Vuoi un'etichetta 'nome (città)' anche quando la città è NULL. Quale espressione?",m:1,o:["CONCAT(name, ' (', city, ')')","name + ' (' + city + ')'","name, city","REPLACE(name, city)"],a:0,x:"Con + le righe senza città diventerebbero NULL."},
{t:"mc",q:"Quante righe restituisce?",tbl:TB.ppl,c:"SELECT contact_id\nFROM contacts\nWHERE LEFT(code, 5) = 'IT-RM';",o:["2","3","1","0"],a:0,x:"IT-RM-001 e IT-RM-003."},
{t:"mc",q:"Che cosa restituisce LEFT('Anna Rossi', CHARINDEX(' ', 'Anna Rossi') - 1)?",o:["Anna","Anna ","Rossi","A"],a:0,x:"Lo spazio è in posizione 5: i primi 4 caratteri."}
]);

/* ---------- Piano 13 · Meridiana · date ---------- */
const P13=mkFloor(13,"Meridiana","Le date",RUNA,
"La città degli orologi solari, dove il tempo si misura, si somma e si sottrae. Qui si impara a lavorare con le date.",
mkBoss("Il Cronofago","boss_cronofago","«Io mangio i giorni, viandante. Quanti me ne hai lasciati?»","«Il tempo accelera! Ogni secondo è mio!»","«Hai misurato bene il tempo. Passa.»","«Il tempo ti è sfuggito. Torna.»","Clessidra del Cronofago"),
[
{h:"Perché le date sono speciali",say:"Il tempo non si somma come le monete.",p:["Quasi ogni analisi ha una data dentro: vendite del mese, giorni di consegna, clienti attivi nell'ultimo anno. Le date hanno regole loro: mesi di lunghezze diverse, anni bisestili, ore e minuti.","Per scrivere una data usa il formato <b>'AAAA-MM-GG'</b>, per esempio <code>'2026-03-02'</code>: è l'unico che il database legge sempre allo stesso modo, qualunque sia la lingua."]},
{h:"Oggi e le parti di una data",say:"Prima di tutto, che giorno è.",p:["<code>GETDATE()</code> restituisce data e ora attuali; <code>CAST(GETDATE() AS DATE)</code> solo la data.","<code>YEAR(d)</code>, <code>MONTH(d)</code> e <code>DAY(d)</code> estraggono anno, mese e giorno. <code>DATEPART(weekday, d)</code> e simili estraggono altre parti."],code:"SELECT order_id,\n       YEAR(order_date) AS y,\n       MONTH(order_date) AS m\nFROM shipments;",tbl:{c:["order_id","y","m"],r:[[101,2026,3],[102,2026,3],[103,2026,3],[104,2026,4]]}},
{h:"Sommare e misurare",say:"Il cuore della meridiana.",p:["<code>DATEADD(unità, n, d)</code> aggiunge (o toglie, con n negativo) giorni, mesi, anni: <code>DATEADD(day, 7, order_date)</code>.","<code>DATEDIFF(unità, inizio, fine)</code> misura la distanza tra due date. Attenzione: conta quanti <b>confini</b> di quell'unità attraversi. Tra il 31 dicembre e il 1° gennaio c'è 1 anno di differenza.","<code>EOMONTH(d)</code> restituisce l'ultimo giorno del mese."],code:"SELECT order_id,\n       DATEDIFF(day, order_date, ship_date) AS days_to_ship\nFROM shipments;",tbl:{c:["order_id","days_to_ship"],r:[[101,3],[102,1],[103,7],[104,"NULL"]]}},
{h:"Filtrare un periodo",say:"Il modo sicuro per prendere un mese intero.",p:["Per prendere marzo 2026 il modo più sicuro è un <b>intervallo mezzo aperto</b>: dal primo giorno del mese incluso al primo del mese dopo escluso.","Funziona anche quando la colonna contiene l'ora. Con <code>BETWEEN '2026-03-01' AND '2026-03-31'</code> invece perderesti tutto quello che è successo il 31 marzo dopo mezzanotte."],code:"SELECT order_id\nFROM shipments\nWHERE order_date >= '2026-03-01'\n  AND order_date < '2026-04-01';"},
{h:"Raggruppare nel tempo",say:"Le date diventano gruppi.",p:["Per un riepilogo mensile si raggruppa per anno e mese. Ricorda che in GROUP BY va ripetuta l'espressione."],code:"SELECT YEAR(order_date) AS y,\n       MONTH(order_date) AS m,\n       COUNT(*) AS n_orders\nFROM shipments\nGROUP BY YEAR(order_date), MONTH(order_date);",tbl:{c:["y","m","n_orders"],r:[[2026,3,3],[2026,4,1]]}},
{h:"Errori tipici",say:"Il Cronofago divora i distratti.",p:["<b>Formato ambiguo</b>: '03/04/2026' è il 3 aprile o il 4 marzo? Usa 'AAAA-MM-GG'.","<b>Raggruppare solo per mese</b>: marzo 2025 e marzo 2026 finiscono nello stesso gruppo.","<b>DATEDIFF e i confini</b>: DATEDIFF(month, '2026-03-31', '2026-04-01') vale 1 anche se passa un giorno.","<b>Fine mese con DATEADD</b>: DATEADD(month, 1, '2026-01-31') dà il 28 febbraio."]}
],[
{z:1,t:"mc",q:"Quale formato di data è sicuro?",o:["'2026-03-02'","'02/03/2026'","'3/2/26'","'2 marzo 2026'"],a:0,x:"AAAA-MM-GG viene letto sempre allo stesso modo."},
{z:1,t:"mc",q:"Che cosa restituisce GETDATE()?",o:["Data e ora attuali","Solo l'anno","La data di creazione della tabella","La prima data della tabella"],a:0,x:"Con CAST(… AS DATE) tieni solo la data."},
{z:1,t:"mc",q:"Che cosa restituisce MONTH('2026-04-20')?",o:["4","20","2026","Aprile"],a:0,x:"Il numero del mese."},
{z:1,t:"mc",q:"Che cosa fa DATEADD?",o:["Aggiunge o toglie tempo a una data","Misura la distanza tra due date","Estrae l'anno","Formatta la data"],a:0,x:"DATEADD(unità, n, data)."},
{z:1,t:"mc",q:"Che cosa restituisce EOMONTH('2026-02-10')?",o:["2026-02-28","2026-02-29","2026-03-01","2026-02-10"],a:0,x:"L'ultimo giorno di febbraio 2026 (non bisestile)."},
{z:2,t:"fl",q:"I giorni tra ordine e spedizione",c:"SELECT ___(day, order_date, ship_date)\nFROM shipments;",o:["DATEDIFF","DATEADD","DAY","EOMONTH"],a:0,x:"DATEDIFF misura la distanza."},
{z:2,t:"fl",q:"La data di scadenza: 30 giorni dopo l'ordine",c:"SELECT DATEADD(day, ___, order_date)\nFROM shipments;",o:["30","-30","'30'","day"],a:0,x:"Numero positivo per andare avanti."},
{z:2,t:"bk",q:"Componi il filtro per tutto marzo 2026",w:["WHERE","order_date >= '2026-03-01'","AND","order_date < '2026-04-01'"],z2:["order_date <= '2026-03-31'","OR"],x:"Intervallo mezzo aperto: il primo del mese dopo escluso."},
{z:2,t:"fl",q:"Solo la data di oggi, senza l'ora",c:"SELECT CAST(GETDATE() AS ___);",o:["DATE","INT","VARCHAR(4)","DAY"],a:0,x:"Il CAST a DATE toglie l'ora."},
{z:2,t:"bk",q:"Componi il raggruppamento mensile",w:["GROUP BY","YEAR(order_date),","MONTH(order_date)"],z2:["m","DAY(order_date)"],x:"Anno e mese, ripetendo le espressioni."},
{z:3,t:"mc",q:"Che cosa restituisce?",c:"SELECT DATEDIFF(year, '2025-12-31', '2026-01-01');",o:["1","0","1 giorno","Errore"],a:0,x:"DATEDIFF conta i confini attraversati: un capodanno, quindi 1."},
{z:3,t:"mc",q:"Che cosa restituisce?",c:"SELECT DATEADD(month, 1, '2026-01-31');",o:["2026-02-28","2026-03-03","2026-02-31","Errore"],a:0,x:"Se il giorno non esiste nel mese di arrivo, si va all'ultimo giorno del mese."},
{z:3,t:"mc",q:"Perché questo filtro è rischioso se order_date contiene anche l'ora?",c:"WHERE order_date BETWEEN '2026-03-01' AND '2026-03-31'",o:["Perde gli ordini del 31 marzo dopo mezzanotte","Prende anche aprile","Dà errore","Non è rischioso"],a:0,x:"'2026-03-31' vale 31 marzo alle 00:00."},
{z:3,t:"mc",q:"Qual è il problema di GROUP BY MONTH(order_date) su più anni?",o:["Mesi uguali di anni diversi finiscono insieme","Dà errore","Non conta i NULL","Nessuno"],a:0,x:"Raggruppa sempre anche per anno."},
{z:3,t:"mc",q:"Quante righe restituisce?",tbl:TB.ship,c:"SELECT order_id\nFROM shipments\nWHERE DATEDIFF(day, order_date, ship_date) > 2;",o:["2","3","1","4"],a:0,x:"101 (3) e 103 (7). Il 104 ha ship_date NULL: il confronto non è vero."}
],[
{t:"mc",q:"Che cosa restituisce YEAR('2026-03-02')?",o:["2026","3","2","26"],a:0,x:"L'anno."},
{t:"fl",q:"Il mese dell'ordine",c:"SELECT ___(order_date)\nFROM shipments;",o:["MONTH","DAY","DATEADD","EOMONTH"],a:0,x:"MONTH."},
{t:"mc",q:"Che cosa restituisce?",c:"SELECT DATEADD(day, 7, '2026-03-28');",o:["2026-04-04","2026-03-35","2026-04-07","2026-03-21"],a:0,x:"Marzo ha 31 giorni: 28 + 7 sconfina al 4 aprile."},
{t:"mc",q:"Che cosa restituisce DATEDIFF(day, '2026-03-02', '2026-03-05')?",o:["3","4","2","-3"],a:0,x:"Fine meno inizio."},
{t:"mc",q:"Quante spedizioni ha marzo 2026?",tbl:TB.ship,o:["3","4","2","1"],a:0,x:"Gli ordini 101, 102 e 103 hanno order_date a marzo."},
{t:"bk",q:"Componi l'espressione: l'ultimo giorno del mese dell'ordine",w:["EOMONTH(","order_date",")"],z2:["MONTH(","DATEADD("],x:"EOMONTH."},
{t:"mc",q:"Che cosa restituisce DATEDIFF(day, '2026-03-05', '2026-03-02')?",o:["-3","3","0","Errore"],a:0,x:"Se la fine viene prima dell'inizio, il risultato è negativo."}
],[
{t:"mc",q:"Che cosa restituisce?",c:"SELECT DATEDIFF(month, '2026-03-31', '2026-04-01');",o:["1","0","1 giorno","Errore"],a:0,x:"Attraversa un confine di mese."},
{t:"mc",q:"Che cosa restituisce la query?",tbl:TB.ship,c:"SELECT MAX(DATEDIFF(day, order_date, ship_date))\nFROM shipments;",o:["7","3","NULL","4"],a:0,x:"3, 1, 7 e NULL: il massimo ignora il NULL."},
{t:"or",q:"Metti in ordine: ordini per mese del 2026",w:["SELECT MONTH(order_date) AS m, COUNT(*) AS n","FROM shipments","WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'","GROUP BY MONTH(order_date)","ORDER BY m;"],x:"Il filtro sull'anno rende sicuro il raggruppamento per mese."},
{t:"mc",q:"Trova l'errore",c:"SELECT order_id\nFROM shipments\nWHERE order_date >= '2026-03-01'\n  AND order_date <= '2026-04-01';",o:["Prende anche il 1° aprile","DATE non si confronta","Manca BETWEEN","Non ci sono errori"],a:0,x:"Il primo del mese dopo va escluso: < invece di <=."},
{t:"mc",q:"Quale espressione dà il primo giorno del mese successivo?",m:1,o:["DATEADD(day, 1, EOMONTH(order_date))","EOMONTH(order_date) + 1 mese","DATEADD(month, 1, order_date)","MONTH(order_date) + 1"],a:0,x:"Fine mese più un giorno. DATEADD(month, 1, …) dal 15 dà il 15 del mese dopo."},
{t:"mc",q:"Quante righe restituisce?",tbl:TB.ship,c:"SELECT order_id\nFROM shipments\nWHERE MONTH(ship_date) <> MONTH(order_date);",o:["1","2","0","3"],a:0,x:"Solo il 103 parte a marzo e arriva ad aprile; per il 104 il confronto con NULL non è vero."},
{t:"mc",q:"Vuoi gli ordini senza spedizione. Quale filtro?",m:1,o:["WHERE ship_date IS NULL","WHERE ship_date = NULL","WHERE DATEDIFF(day, order_date, ship_date) = 0","WHERE ship_date = ''"],a:0,x:"Il dato mancante è NULL: risulta il 104."}
]);

/* ---------- Piano 14 · Diramata · CASE WHEN ---------- */
const P14=mkFloor(14,"Diramata","CASE WHEN",RUNA,
"La città dei mille bivi, dove ogni strada porta a un destino diverso. Qui si impara a far decidere alla query.",
mkBoss("L'Oracolo","boss_oracolo","«Per ogni domanda ho una risposta… ma solo la prima che si avvera conta.»","«I miei volti si moltiplicano! Quale strada prendi?»","«Hai scelto la strada giusta a ogni bivio. Passa.»","«Hai sbagliato strada. Torna.»","Occhio dell'Oracolo"),
[
{h:"Cosa fa CASE",say:"A Diramata ogni riga sceglie la sua strada.",p:["<b>CASE</b> è l'«se… allora… altrimenti» di SQL. Valuta le condizioni <b>in ordine</b> e restituisce il valore della <b>prima vera</b>; se nessuna è vera, il valore di ELSE."],code:"SELECT order_id, amount,\n       CASE\n         WHEN amount >= 100 THEN 'large'\n         WHEN amount >= 50 THEN 'medium'\n         ELSE 'small'\n       END AS size\nFROM orders;",tbl:{c:["order_id","amount","size"],r:[[101,40,"small"],[102,120,"large"],[103,60,"medium"],[104,25,"small"],[105,80,"medium"],[106,35,"small"],[107,90,"medium"],[108,"NULL","small"]]}},
{h:"Perché esiste",say:"I dati grezzi raramente parlano la lingua di chi li legge.",p:["CASE serve a <b>classificare</b> (fasce di importo, di età), a <b>tradurre</b> codici in etichette leggibili e a costruire colonne nuove con regole di business. È una delle istruzioni più usate in assoluto nei report."]},
{h:"Due forme",say:"Una forma lunga, una corta.",p:["La forma <b>con condizioni</b>, quella vista sopra, accetta qualunque confronto.","La forma <b>semplice</b> confronta una sola colonna con dei valori:"],code:"SELECT order_id,\n       CASE status\n         WHEN 'paid' THEN 'Pagato'\n         WHEN 'shipped' THEN 'Spedito'\n         ELSE 'Annullato'\n       END AS status_it\nFROM orders;"},
{h:"Le trappole del bivio",say:"Ogni bivio nasconde una trappola.",p:["<b>L'ordine conta</b>: se scrivi prima <code>WHEN amount &gt;= 50</code> e poi <code>WHEN amount &gt;= 100</code>, il 120 si ferma alla prima e diventa 'medium'.","<b>Senza ELSE</b>, i casi non previsti diventano NULL.","<b>NULL non soddisfa nessuna condizione</b>: l'ordine 108, con amount NULL, finisce in ELSE ed è 'small'. Se non è quello che vuoi, aggiungi per primo <code>WHEN amount IS NULL THEN 'unknown'</code>."]},
{h:"CASE dentro le aggregazioni",say:"Il trucco preferito degli analisti.",p:["Mettendo CASE dentro SUM o COUNT conti solo le righe che ti interessano, e puoi avere più conteggi diversi nella stessa riga. COUNT conta i valori non NULL: un CASE senza ELSE restituisce NULL dove la condizione è falsa."],code:"SELECT city,\n       COUNT(*) AS n_orders,\n       SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid_total,\n       COUNT(CASE WHEN status = 'cancelled' THEN 1 END) AS n_cancelled\nFROM orders\nGROUP BY city;",tbl:{c:["city","n_orders","paid_total","n_cancelled"],r:[["Milano",2,155,0],["Napoli",1,0,1],["Roma",4,65,1],["Torino",1,0,0]]}},
{h:"Errori tipici",say:"L'Oracolo ride di chi dimentica END.",p:["<b>END dimenticato</b>: ogni CASE si chiude con END.","<b>Tipi diversi</b>: tutti i THEN dovrebbero restituire lo stesso tipo. Mescolare testo e numeri porta a errori di conversione.","<b>Ordine delle condizioni</b>: dalla più stretta alla più larga.","<b>Alias del CASE in GROUP BY</b>: in SQL Server va ripetuta l'intera espressione CASE."]}
],[
{z:1,t:"mc",q:"Che cosa restituisce CASE se più condizioni sono vere?",o:["Il valore della prima vera","L'ultima vera","Tutte","Un errore"],a:0,x:"Le condizioni si valutano in ordine."},
{z:1,t:"mc",q:"Senza ELSE, un caso non previsto diventa…",o:["NULL","0","Un errore","Il primo THEN"],a:0,x:"ELSE è facoltativo, ma senza ELSE arriva NULL."},
{z:1,t:"mc",q:"Con quale parola si chiude un CASE?",m:1,o:["END","STOP","CLOSE","ELSE"],a:0,x:"CASE … END."},
{z:1,t:"mc",q:"Con il CASE della teoria (large/medium/small), come viene classificato l'ordine 103 da 60?",o:["medium","large","small","NULL"],a:0,x:"60 non è ≥ 100 ma è ≥ 50."},
{z:1,t:"mc",q:"Con il CASE della teoria, come viene classificato l'ordine 108 con amount NULL?",o:["small","NULL","medium","Errore"],a:0,x:"NULL non soddisfa nessuna condizione e finisce in ELSE."},
{z:2,t:"fl",q:"Completa il CASE",c:"SELECT CASE WHEN age >= 40 THEN 'senior' ___ 'junior' END\nFROM customers;",o:["ELSE","WHEN","THEN","OR"],a:0,x:"ELSE per tutti gli altri casi."},
{z:2,t:"bk",q:"Componi il CASE: 'yes' se lo stock è zero, altrimenti 'no'",w:["CASE","WHEN stock = 0","THEN 'yes'","ELSE 'no'","END"],z2:["IF","THEN 'no'"],x:"CASE WHEN … THEN … ELSE … END."},
{z:2,t:"fl",q:"Forma semplice",c:"SELECT CASE ___\n         WHEN 'paid' THEN 'Pagato'\n         ELSE 'Altro'\n       END\nFROM orders;",o:["status","WHEN","amount","THEN"],a:0,x:"Dopo CASE la colonna da confrontare."},
{z:2,t:"fl",q:"Totale dei soli ordini pagati",c:"SELECT SUM(CASE WHEN status = 'paid' THEN amount ___ 0 END)\nFROM orders;",o:["ELSE","THEN","WHEN","OR"],a:0,x:"220: gli altri contano 0."},
{z:2,t:"bk",q:"Componi l'espressione: quanti ordini Viaggio",w:["COUNT(","CASE WHEN category = 'Viaggio'","THEN 1","END",")"],z2:["ELSE 1","SUM("],x:"Senza ELSE le altre righe sono NULL e COUNT non le conta: 4."},
{z:3,t:"mc",q:"Che cosa c'è di sbagliato?",c:"CASE\n  WHEN amount >= 50 THEN 'medium'\n  WHEN amount >= 100 THEN 'large'\n  ELSE 'small'\nEND",o:["Il 120 diventa 'medium': la seconda condizione non viene mai raggiunta","Manca END","ELSE va prima","Niente"],a:0,x:"Le condizioni vanno dalla più stretta alla più larga."},
{z:3,t:"mc",q:"Quanto vale?",tbl:TB.ord,c:"SELECT COUNT(CASE WHEN amount >= 50 THEN 1 END)\nFROM orders;",o:["4","5","8","3"],a:0,x:"102, 103, 105 e 107."},
{z:3,t:"mc",q:"Quanto vale paid_total per Roma?",tbl:TB.ord,c:"SELECT city,\n       SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid_total\nFROM orders\nGROUP BY city;",o:["65","125","40","25"],a:0,x:"Pagati di Roma: 101 (40) e 104 (25)."},
{z:3,t:"mc",q:"Quante righe sono 'small'?",tbl:TB.ord,c:"SELECT CASE WHEN amount IS NULL THEN 'unknown'\n            WHEN amount >= 50 THEN 'big'\n            ELSE 'small' END\nFROM orders;",o:["3","4","5","2"],a:0,x:"101, 104, 106. Il 108 ora è 'unknown'."},
{z:3,t:"mc",q:"Trova l'errore",c:"SELECT CASE WHEN amount > 100 THEN 'large'\n            ELSE 0 END\nFROM orders;",o:["I THEN e l'ELSE restituiscono tipi diversi","Manca WHEN","END è di troppo","Non ci sono errori"],a:0,x:"Testo e numero insieme: SQL Server prova a convertire 'large' in numero e dà errore."}
],[
{t:"fl",q:"Completa",c:"SELECT CASE WHEN amount > 50 ___ 'high' ELSE 'low' END\nFROM orders;",o:["THEN","ELSE","DO","IS"],a:0,x:"WHEN condizione THEN valore."},
{t:"mc",q:"Che cosa restituisce CASE WHEN 1 = 2 THEN 'a' END?",o:["NULL","'a'","Errore","''"],a:0,x:"Nessuna condizione vera e nessun ELSE."},
{t:"mc",q:"Con CASE WHEN age < 30 THEN 'young' ELSE 'adult' END, quanti 'young' ci sono?",tbl:TB.cust,o:["2","1","3","5"],a:0,x:"Bruno (27) e Dario (19)."},
{t:"bk",q:"Componi: 'Casa' diventa 'Home', il resto 'Other'",w:["CASE category","WHEN 'Casa'","THEN 'Home'","ELSE 'Other'","END"],z2:["IF","WHEN category ="],x:"Forma semplice."},
{t:"mc",q:"Dove si può usare CASE?",o:["In SELECT, WHERE, ORDER BY e dentro le aggregazioni","Solo in SELECT","Solo in WHERE","Solo con GROUP BY"],a:0,x:"È un'espressione: va ovunque andrebbe un valore."},
{t:"mc",q:"Quanto vale?",tbl:TB.ord,c:"SELECT SUM(CASE WHEN category = 'Casa' THEN 1 ELSE 0 END)\nFROM orders;",o:["4","180","8","2"],a:0,x:"Conta le righe Casa: 101, 104, 105, 106."},
{t:"mc",q:"Perché l'ordine dei WHEN conta?",o:["Vince la prima condizione vera","Vince l'ultima","Il database li riordina","Non conta"],a:0,x:"Valutazione in ordine, ci si ferma alla prima vera."}
],[
{t:"mc",q:"Quanto vale n_cancelled per Roma?",tbl:TB.ord,c:"SELECT city,\n       COUNT(CASE WHEN status = 'cancelled' THEN 1 END) AS n_cancelled\nFROM orders\nGROUP BY city;",o:["1","0","2","4"],a:0,x:"Solo l'ordine 108."},
{t:"mc",q:"Che cosa restituisce la prima riga?",tbl:TB.ord,c:"SELECT TOP 1 status\nFROM orders\nGROUP BY status\nORDER BY CASE status WHEN 'cancelled' THEN 1\n                     WHEN 'shipped' THEN 2\n                     ELSE 3 END;",o:["cancelled","paid","shipped","NULL"],a:0,x:"CASE in ORDER BY crea un ordine personalizzato."},
{t:"or",q:"Metti in ordine il CASE",w:["CASE","  WHEN amount IS NULL THEN 'unknown'","  WHEN amount >= 100 THEN 'large'","  ELSE 'regular'","END"],x:"I NULL per primi, poi dal più stretto."},
{t:"mc",q:"Quanto vale?",tbl:TB.ord,c:"SELECT SUM(CASE WHEN city = 'Roma' THEN amount END)\nFROM orders;",o:["125","NULL","165","0"],a:0,x:"Per le altre città il CASE dà NULL e SUM lo ignora."},
{t:"mc",q:"Vuoi il totale per categoria con una colonna per città, Roma e Milano. Quale SELECT?",m:1,o:["SELECT category, SUM(CASE WHEN city = 'Roma' THEN amount ELSE 0 END) AS roma, SUM(CASE WHEN city = 'Milano' THEN amount ELSE 0 END) AS milano FROM orders GROUP BY category;","SELECT category, city, SUM(amount) FROM orders GROUP BY category;","SELECT CASE city WHEN 'Roma' THEN SUM(amount) END FROM orders;","SELECT category, SUM(amount) WHEN city = 'Roma' FROM orders GROUP BY category;"],a:0,x:"Un SUM con CASE per ogni colonna: si chiama 'pivot' manuale."},
{t:"mc",q:"Con quel pivot, quanto vale roma per la categoria Viaggio?",tbl:TB.ord,o:["60","125","0","NULL"],a:0,x:"Viaggio a Roma: 103 vale 60; il 108 ha amount NULL, il CASE restituisce NULL e SUM lo ignora."},
{t:"mc",q:"In SQL Server, puoi scrivere GROUP BY size se size è l'alias di un CASE?",o:["No, devi ripetere il CASE","Sì","Solo con ELSE","Solo con TOP"],a:0,x:"Come per ogni alias: GROUP BY viene prima di SELECT."}
]);

/* ---------- Piano 15 · Colmavuoto · COALESCE, NULLIF, ISNULL ---------- */
const P15=mkFloor(15,"Colmavuoto","COALESCE, NULLIF e ISNULL",RUNA,
"Una città costruita sopra le crepe, dove ogni buco va riempito. Qui si impara a gestire i valori mancanti senza farsi ingannare.",
mkBoss("La Dama delle Lacune","boss_dama","«Ciò che manca è mio. Sai riempire i miei vuoti senza cadervi dentro?»","«I vuoti si allargano! Ogni crepa diventa un abisso!»","«Hai colmato ogni vuoto. Il distretto è tuo.»","«Sei caduto in una lacuna. Torna.»","Velo della Dama"),
[
{h:"Riempire i vuoti",say:"Al piano 5 hai conosciuto il NULL. Qui impari a domarlo.",p:["<code>COALESCE(a, b, c, …)</code> restituisce il <b>primo valore non NULL</b> della lista. Serve a dare un valore di ripiego quando un dato manca."],code:"SELECT name,\n       COALESCE(mobile, landline, 'no number') AS phone\nFROM contacts;",tbl:{c:["name","phone"],r:[["Anna","333 111"],["Bruno","02 777"],["Carla","347 222"],["Dario","no number"]]}},
{h:"Perché esiste",say:"I report non possono avere buchi.",p:["Nei dati reali i valori mancanti sono ovunque. Lasciati come NULL rompono le concatenazioni con +, i confronti e i totali (una SUM su nessuna riga restituisce NULL, non 0).","Con COALESCE decidi tu che cosa mostrare: un valore di un'altra colonna, uno 0, un testo come 'n/d'."]},
{h:"ISNULL: la versione corta",say:"Un attrezzo di SQL Server.",p:["<code>ISNULL(a, b)</code> restituisce b se a è NULL. Accetta <b>solo due argomenti</b> ed esiste solo in SQL Server; COALESCE è standard e ne accetta quanti vuoi.","Attenzione: ISNULL usa il <b>tipo del primo argomento</b>. Se la colonna è VARCHAR(3), <code>ISNULL(col, 'unknown')</code> restituisce 'unk'. COALESCE non ha questo problema."]},
{h:"NULLIF: creare un vuoto",say:"A volte il vuoto lo crei tu, apposta.",p:["<code>NULLIF(a, b)</code> restituisce <b>NULL se a è uguale a b</b>, altrimenti a. Sembra strano, ma ha due usi preziosi:","<b>Evitare la divisione per zero</b>: <code>price / NULLIF(stock, 0)</code> dà NULL invece di un errore.","<b>Trasformare finti valori in NULL</b>: <code>NULLIF(city, '')</code> tratta le stringhe vuote come dati mancanti."],code:"SELECT name,\n       price / NULLIF(stock, 0) AS price_per_unit\nFROM products;"},
{h:"Insieme alle aggregazioni",say:"Dove il vuoto si nasconde meglio.",p:["SUM su un insieme vuoto dà NULL: <code>COALESCE(SUM(amount), 0)</code> dà 0.","Riempire i NULL cambia i conteggi: <code>COUNT(amount)</code> vale 7, <code>COUNT(COALESCE(amount, 0))</code> vale 8. Prima di riempire chiediti se il valore mancante è davvero uno zero."]},
{h:"Errori tipici",say:"La Dama ti aspetta in ogni crepa.",p:["<b>Riempire a sproposito</b>: un importo mancante non è per forza 0; cambiare NULL in 0 abbassa le medie.","<b>ISNULL che tronca</b>: controlla il tipo del primo argomento.","<b>Ordine degli argomenti</b>: COALESCE prende il primo non NULL; metti per primo il valore preferito.","<b>Divisione per zero</b>: proteggi sempre il denominatore con NULLIF."]}
],[
{z:1,t:"mc",q:"Che cosa restituisce COALESCE?",o:["Il primo valore non NULL","L'ultimo valore","La somma dei valori","NULL se ce n'è uno"],a:0,x:"Scorre la lista da sinistra."},
{z:1,t:"mc",q:"Che cosa restituisce COALESCE(NULL, NULL, 'x')?",o:["'x'","NULL","Errore","''"],a:0,x:"Il primo non NULL."},
{z:1,t:"mc",q:"Che cosa restituisce NULLIF(5, 5)?",o:["NULL","5","0","Errore"],a:0,x:"I due valori sono uguali."},
{z:1,t:"mc",q:"Quanti argomenti accetta ISNULL?",o:["2","Quanti vuoi","1","3"],a:0,x:"Per più alternative usa COALESCE."},
{z:1,t:"mc",q:"Che cosa restituisce NULLIF(5, 0)?",o:["5","NULL","0","Errore"],a:0,x:"I valori sono diversi: resta il primo."},
{z:2,t:"fl",q:"Il cellulare, oppure il fisso",c:"SELECT ___(mobile, landline)\nFROM contacts;",o:["COALESCE","NULLIF","CONCAT","MAX"],a:0,x:"Il primo non NULL tra i due."},
{z:2,t:"bk",q:"Componi l'espressione: prezzo per pezzo, senza dividere per zero",w:["price","/","NULLIF(","stock,","0",")"],z2:["COALESCE(","ISNULL("],x:"Se stock è 0 il denominatore diventa NULL."},
{z:2,t:"fl",q:"Il totale di Firenze, 0 se non ci sono ordini",c:"SELECT ___(SUM(amount), 0)\nFROM orders\nWHERE city = 'Firenze';",o:["COALESCE","NULLIF","COUNT","CAST"],a:0,x:"SUM senza righe dà NULL."},
{z:2,t:"fl",q:"Le città vuote diventano NULL",c:"SELECT NULLIF(city, ___)\nFROM contacts;",o:["''","NULL","' '","0"],a:0,x:"Stringa vuota → NULL."},
{z:2,t:"bk",q:"Componi: telefono di contatto con tre alternative",w:["COALESCE(","mobile,","landline,","'no number'",")"],z2:["ISNULL(","NULLIF("],x:"Solo COALESCE accetta più di due argomenti."},
{z:3,t:"mc",q:"Che cosa restituisce per Dario?",tbl:TB.reach,c:"SELECT COALESCE(mobile, landline, 'no number')\nFROM contacts\nWHERE name = 'Dario';",o:["no number","NULL","02 777","Errore"],a:0,x:"Mobile e fisso mancano entrambi."},
{z:3,t:"mc",q:"Che cosa restituisce?",tbl:TB.prod,c:"SELECT price / NULLIF(stock, 0)\nFROM products\nWHERE name = 'Lampada';",o:["NULL","Errore","0","24"],a:0,x:"Lo stock della Lampada è 0: NULLIF lo trasforma in NULL e la divisione dà NULL."},
{z:3,t:"mc",q:"La colonna code è VARCHAR(3). Che cosa restituisce ISNULL(code, 'unknown') dove code è NULL?",o:["'unk'","'unknown'","NULL","Errore"],a:0,x:"ISNULL prende il tipo del primo argomento. COALESCE darebbe 'unknown'."},
{z:3,t:"mc",q:"Quanto vale?",tbl:TB.ord,c:"SELECT COUNT(COALESCE(amount, 0))\nFROM orders;",o:["8","7","450","0"],a:0,x:"Riempito il NULL, ogni riga ha un valore."},
{z:3,t:"mc",q:"Perché AVG(COALESCE(amount, 0)) può essere sbagliato?",o:["Tratta l'importo mancante come 0 e abbassa la media","Dà errore","Ignora tutti i valori","Non cambia nulla"],a:0,x:"Un valore mancante non è uno zero: riempi solo se ha senso."}
],[
{t:"fl",q:"Città, oppure 'n/d'",c:"SELECT ___(city, 'n/d')\nFROM contacts;",o:["COALESCE","NULLIF","LEN","CONCAT"],a:0,x:"Con due argomenti andrebbe bene anche ISNULL."},
{t:"mc",q:"Che cosa restituisce COALESCE('a', NULL)?",o:["'a'","NULL","Errore","'aNULL'"],a:0,x:"Il primo è già non NULL."},
{t:"mc",q:"A cosa serve NULLIF(stock, 0) in una divisione?",o:["A evitare l'errore di divisione per zero","A sommare lo stock","A togliere i NULL","A contare"],a:0,x:"Dividere per NULL dà NULL, non errore."},
{t:"mc",q:"Che cosa restituisce per Bruno?",tbl:TB.reach,c:"SELECT COALESCE(mobile, landline)\nFROM contacts\nWHERE name = 'Bruno';",o:["02 777","NULL","333 111","Errore"],a:0,x:"Il mobile manca, c'è il fisso."},
{t:"bk",q:"Componi: ISNULL che mette 0 negli importi mancanti",w:["ISNULL(","amount,","0",")"],z2:["NULLIF(","''"],x:"ISNULL(amount, 0)."},
{t:"mc",q:"Quale funzione è standard SQL e accetta molti argomenti?",o:["COALESCE","ISNULL","NULLIF","LEN"],a:0,x:"ISNULL è specifica di SQL Server."},
{t:"mc",q:"Che cosa restituisce SUM(amount) se nessuna riga passa il WHERE?",o:["NULL","0","Errore","Nessuna riga"],a:0,x:"Per avere 0 serve COALESCE."}
],[
{t:"mc",q:"Che cosa restituisce per Carla?",tbl:TB.reach,c:"SELECT CONCAT(name, ' - ', COALESCE(city, 'n/d'))\nFROM contacts\nWHERE name = 'Carla';",o:["Carla - n/d","Carla - ","NULL","Carla"],a:0,x:"La città manca e viene sostituita."},
{t:"mc",q:"Quante righe hanno phone = 'no number'?",tbl:TB.reach,c:"SELECT COALESCE(mobile, landline, 'no number') AS phone\nFROM contacts;",o:["1","2","0","3"],a:0,x:"Solo Dario."},
{t:"or",q:"Metti in ordine: totale per città senza buchi",w:["SELECT COALESCE(city, 'n/d') AS city,","       COALESCE(SUM(amount), 0) AS total","FROM orders","GROUP BY COALESCE(city, 'n/d');"],x:"In GROUP BY si ripete l'espressione."},
{t:"mc",q:"Che cosa restituisce?",c:"SELECT COALESCE(NULLIF('', ''), 'empty');",o:["'empty'","''","NULL","Errore"],a:0,x:"NULLIF trasforma la stringa vuota in NULL, poi COALESCE la sostituisce."},
{t:"mc",q:"Trova l'errore",c:"SELECT ISNULL(mobile, landline, 'no number')\nFROM contacts;",o:["ISNULL accetta solo 2 argomenti","Manca END","mobile va tra virgolette","Non ci sono errori"],a:0,x:"Con tre alternative serve COALESCE."},
{t:"mc",q:"Quanto vale?",tbl:TB.prod,c:"SELECT COUNT(price / NULLIF(stock, 0))\nFROM products;",o:["4","5","0","Errore"],a:0,x:"La Lampada dà NULL e COUNT non la conta."},
{t:"mc",q:"Vuoi la percentuale di ordini annullati per città, senza errori. Quale espressione?",m:1,o:["100.0 * COUNT(CASE WHEN status = 'cancelled' THEN 1 END) / NULLIF(COUNT(*), 0)","COUNT(status = 'cancelled') / COUNT(*)","100 * COUNT(*) / COUNT(*)","NULLIF(COUNT(*), 'cancelled')"],a:0,x:"CASE per contare, 100.0 per i decimali, NULLIF per proteggere il denominatore: tutto il distretto in una riga."}
]);
