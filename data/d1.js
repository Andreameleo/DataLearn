/* DataLeveling · Torre Cremisi · Distretto I (piani 1-5).
   Regola: ogni piano usa solo concetti spiegati in quel piano o nei precedenti. */
const TB={
cust:{n:"customers",c:["customer_id","name","city","age"],r:[[1,"Anna","Roma",34],[2,"Bruno","Milano",27],[3,"Carla","Roma",45],[4,"Dario","Napoli",19],[5,"Elena","Torino",52]]},
prod:{n:"products",c:["product_id","name","category","price","stock"],r:[[10,"Tazza","Casa",8.5,120],[11,"Zaino","Viaggio",40,15],[12,"Lampada","Casa",24,0],[13,"Borraccia","Viaggio",12,60],[14,"Cuscino","Casa",18,35]]},
contact:{n:"customers",c:["customer_id","name","city","phone"],r:[[1,"Anna","Roma","333 111"],[2,"Bruno","Milano",null],[3,"Carla",null,"347 222"],[4,"Dario","Napoli",null],[5,"Elena","Torino","320 333"]]}
};
const ILDA={name:"Maestra Ilda",img:"ilda"};

/* ---------- Piano 2 · Vagliora · WHERE ---------- */
const P2={n:2,city:"Vagliora",topic:"WHERE e confronti",cityImg:"vagliora",maestro:ILDA,
intro:"La città dei canali e delle grandi chiuse: qui l'acqua passa solo dove la lasci passare. Si impara a scegliere le righe con WHERE.",
boss:{name:"La Sentinella del Vaglio",img:"boss_vaglio",intro:"«Solo ciò che supera il mio vaglio può passare. Vediamo se sai filtrare, viandante.»",rage:"«Le mie maglie si stringono! Ora passa solo chi è perfetto!»",win:"«Hai filtrato bene. Il passo è tuo.»",lose:"«Hai lasciato passare troppo… o troppo poco. Torna quando saprai scegliere.»",trophy:"Sigillo del Vaglio"},
th:[
{h:"Cosa fa",say:"A Primaluce hai scelto le colonne. Qui sceglierai le righe.",p:["SELECT decide <b>quali colonne</b> vedi; <b>WHERE</b> decide <b>quali righe</b>. Scrivi una condizione, e nel risultato restano solo le righe per cui quella condizione è vera.","WHERE si scrive <b>dopo FROM</b>."],code:"SELECT name, city\nFROM customers\nWHERE city = 'Roma';",tbl:{c:["name","city"],r:[["Anna","Roma"],["Carla","Roma"]]}},
{h:"Perché esiste",say:"Raramente ti servono tutte le righe.",p:["Una tabella può avere milioni di righe, ma una domanda vera riguarda quasi sempre una parte: i clienti di una città, i prodotti esauriti, gli ordini sopra una certa cifra.","Con WHERE è il database a scartare le righe che non ti servono: ricevi meno dati, prima, e la risposta è esattamente quella che cercavi."]},
{h:"Gli operatori di confronto",say:"Sei simboli, e con loro puoi chiedere quasi tutto.",p:["<code>=</code> uguale · <code>&lt;&gt;</code> diverso (si può scrivere anche <code>!=</code>) · <code>&gt;</code> maggiore · <code>&lt;</code> minore · <code>&gt;=</code> maggiore o uguale · <code>&lt;=</code> minore o uguale.","In SQL l'uguaglianza si scrive con un solo <code>=</code>, non con <code>==</code>."],code:"SELECT name, price\nFROM products\nWHERE price >= 20;",tbl:{c:["name","price"],r:[["Zaino",40],["Lampada",24]]}},
{h:"Testo e numeri",say:"Il testo va tra apici. Sempre.",p:["I <b>numeri</b> si scrivono così come sono: <code>price &gt; 20</code>.","Il <b>testo</b> va tra <b>apici singoli</b>: <code>city = 'Roma'</code>. Senza apici, il database penserebbe che Roma sia il nome di una colonna.","Scrivi il valore esattamente come compare nei dati: <code>'Roma'</code> non è <code>'Roma '</code> con uno spazio in fondo."]},
{h:"Come la legge il database",say:"Ricordi? Il database parte da FROM.",p:["L'ordine di lavoro è <b>FROM → WHERE → SELECT</b>: prima trova la tabella, poi tiene solo le righe giuste, infine costruisce le colonne del risultato.","Da qui due conseguenze. Puoi filtrare anche su una colonna che non mostri (<code>SELECT name … WHERE stock = 0</code>). E non puoi usare in WHERE un alias inventato in SELECT, perché quando WHERE lavora quell'alias non esiste ancora: se ti serve, ripeti il calcolo."],code:"SELECT name, price * 1.22 AS price_vat\nFROM products\nWHERE price * 1.22 > 30;"},
{h:"Errori tipici",say:"Ecco le trappole del vaglio.",p:["<b>Apici dimenticati</b>: <code>city = Roma</code> dà errore, perché Roma viene letto come una colonna.","<b>Apici doppi</b>: in SQL Server <code>\"Roma\"</code> è un nome di colonna, non un testo. Per il testo usa sempre apici singoli.","<b>Alias in WHERE</b>: <code>WHERE price_vat &gt; 30</code> non funziona se price_vat è un alias della stessa query.","<b>Operatori inventati</b>: <code>=&gt;</code> e <code>=&lt;</code> non esistono; si scrive <code>&gt;=</code> e <code>&lt;=</code>."]},
{h:"Esempio guidato",say:"Leggiamola insieme.",p:["Il magazzino vuole l'elenco dei prodotti esauriti."],code:"SELECT name,\n       stock\nFROM shop.sales.products\nWHERE stock = 0;",anno:[["SELECT name, stock","le colonne da mostrare"],["FROM …products","la tabella, con il nome completo"],["WHERE stock = 0","tiene solo le righe con stock uguale a zero"]],tbl:{c:["name","stock"],r:[["Lampada",0]]}}
],
lab:[
{z:1,t:"mc",q:"Che cosa sceglie WHERE?",o:["Le righe da tenere","Le colonne da mostrare","La tabella da leggere","Il nome delle colonne"],a:0,x:"SELECT sceglie le colonne, WHERE le righe."},
{z:1,t:"mc",q:"Che cosa restituisce questa query?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE city = 'Roma';",o:["Anna e Carla","Solo Anna","Tutti i clienti","Nessuna riga"],a:0,x:"Restano le righe con city uguale a 'Roma': Anna e Carla."},
{z:1,t:"mc",q:"Quale operatore significa 'diverso da'?",m:1,o:["<>","><","=!","=="],a:0,x:"<> (o anche !=) vuol dire diverso."},
{z:1,t:"mc",q:"Dove si scrive WHERE?",o:["Dopo FROM","Prima di SELECT","Tra SELECT e FROM","Dove vuoi"],a:0,x:"L'ordine di scrittura è SELECT … FROM … WHERE …"},
{z:1,t:"mc",q:"Quante righe restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE price >= 24;",o:["2","1","3","5"],a:0,x:">= include anche il 24: Zaino (40) e Lampada (24)."},
{z:2,t:"bk",q:"Componi la query: nomi dei clienti con più di 30 anni",w:["SELECT","name","FROM","customers","WHERE","age",">","30"],z2:["<","=="],x:"WHERE con un confronto numerico: niente apici."},
{z:2,t:"fl",q:"Prodotti esauriti",c:"SELECT name\nFROM products\nWHERE stock ___ 0;",o:["=","==","IS",":="],a:0,x:"In SQL l'uguaglianza è un solo =."},
{z:2,t:"fl",q:"Clienti che non sono di Milano",c:"SELECT name\nFROM customers\nWHERE city ___ 'Milano';",o:["<>","><","=!","=<"],a:0,x:"<> vuol dire diverso da."},
{z:2,t:"bk",q:"Componi la query: nome e prezzo dei prodotti della categoria Casa",w:["SELECT","name, price","FROM","products","WHERE","category","=","'Casa'"],z2:["Casa","\"Casa\""],x:"Il testo va tra apici singoli."},
{z:2,t:"fl",q:"Prodotti che con l'IVA superano i 30 €",c:"SELECT name\nFROM products\nWHERE price * 1.22 ___ 30;",o:[">","<","=","<>"],a:0,x:"In WHERE puoi anche fare calcoli e confrontarne il risultato."},
{z:3,t:"mc",q:"Trova l'errore",c:"SELECT name\nFROM customers\nWHERE city = Roma;",o:["Riga 3: Roma va tra apici singoli","Riga 1: manca la virgola","Riga 3: si scrive ==","Non ci sono errori"],a:0,x:"Senza apici il database cerca una colonna chiamata Roma, e dà errore."},
{z:3,t:"mc",q:"Trova l'errore",c:"SELECT name, price * 1.22 AS price_vat\nFROM products\nWHERE price_vat > 30;",o:["Riga 3: l'alias price_vat non esiste ancora quando lavora WHERE","Riga 1: il calcolo non è permesso","Riga 2: manca lo schema","Non ci sono errori"],a:0,x:"WHERE viene prima di SELECT: ripeti il calcolo, WHERE price * 1.22 > 30."},
{z:3,t:"mc",q:"Vuoi nome e città dei clienti con meno di 30 anni. Quale query?",m:1,o:["SELECT name, city FROM customers WHERE age < 30;","SELECT name, city, age < 30 FROM customers;","SELECT name, city FROM customers WHERE age > 30;","SELECT age < 30 FROM customers;"],a:0,x:"La condizione va in WHERE; in SELECT restano le colonne da mostrare."},
{z:3,t:"mc",q:"Quante righe restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE stock <> 0;",o:["4","1","5","0"],a:0,x:"Solo la Lampada ha stock 0: le altre 4 restano."},
{z:3,t:"mc",q:"Cosa restituisce questa query?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE stock > 50;",o:["Tazza e Borraccia","Un errore: stock non è nella SELECT","Tutti i prodotti","Solo la Tazza"],a:0,x:"Puoi filtrare su una colonna che non mostri: WHERE lavora prima di SELECT."}
],
b1:[
{t:"mc",q:"Quale parola filtra le righe?",m:1,o:["WHERE","SELECT","FROM","AS"],a:0,x:"WHERE tiene solo le righe che rispettano la condizione."},
{t:"fl",q:"Trova lo Zaino",c:"SELECT *\nFROM products\nWHERE name ___ 'Zaino';",o:["=","==","EQ","<>"],a:0,x:"Un solo uguale."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE age >= 45;",o:["Carla ed Elena","Solo Elena","Carla, Elena e Anna","Nessuno"],a:0,x:">= 45 include Carla (45) ed Elena (52)."},
{t:"bk",q:"Componi la query: tutto sui prodotti sotto i 20 €",w:["SELECT","*","FROM","products","WHERE","price","<","20"],z2:[">","'20'"],x:"Confronto numerico, senza apici."},
{t:"mc",q:"Quante righe restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE price <> 24;",o:["4","1","5","0"],a:0,x:"Tutti tranne la Lampada."},
{t:"mc",q:"Qual è l'ordine giusto di scrittura?",m:1,o:["SELECT … FROM … WHERE …","SELECT … WHERE … FROM …","WHERE … SELECT … FROM …","FROM … SELECT … WHERE …"],a:0,x:"SELECT, FROM, WHERE."},
{t:"fl",q:"Prodotti della categoria Viaggio",c:"SELECT name\nFROM products\nWHERE category = ___;",o:["'Viaggio'","Viaggio","\"Viaggio\"","[Viaggio]"],a:0,x:"Testo tra apici singoli. Le parentesi quadre e gli apici doppi indicano nomi di colonne."}
],
b2:[
{t:"mc",q:"Trova l'errore",c:"SELECT name\nFROM products\nWHERE price => 20;",o:["Riga 3: si scrive >=","Riga 1: manca *","Riga 2: manca lo schema","Non ci sono errori"],a:0,x:"Gli operatori sono >= e <=, con l'uguale in fondo."},
{t:"mc",q:"Trova l'errore",c:"SELECT name\nWHERE price > 20\nFROM products;",o:["WHERE va scritto dopo FROM","Manca la virgola dopo name","20 va tra apici","Non ci sono errori"],a:0,x:"Ordine di scrittura: SELECT, FROM, WHERE."},
{t:"mc",q:"Che cosa succede?",c:"SELECT name, stock AS qty\nFROM products\nWHERE qty = 0;",o:["Errore: in WHERE l'alias qty non esiste ancora","Restituisce la Lampada","Restituisce tutti i prodotti","Restituisce zero righe senza errori"],a:0,x:"WHERE lavora prima di SELECT: usa stock, non qty."},
{t:"mc",q:"In SQL Server, cosa succede con WHERE city = \"Roma\"?",o:["\"Roma\" viene letto come nome di colonna: errore","Funziona come 'Roma'","Trova le città che contengono Roma","Restituisce tutte le righe"],a:0,x:"Gli apici doppi indicano nomi di oggetti. Per il testo servono gli apici singoli."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE price * stock > 1000;",o:["Solo la Tazza","Tazza e Borraccia","Nessuna riga","Errore: non si calcola in WHERE"],a:0,x:"Valore in magazzino: Tazza 1.020, Zaino 600, Lampada 0, Borraccia 720, Cuscino 630."},
{t:"or",q:"Metti in ordine le righe",w:["SELECT name,","       price","FROM shop.sales.products","WHERE price > 20;"],x:"SELECT, FROM, WHERE."},
{t:"mc",q:"Quale query trova i prodotti che NON sono della categoria Casa?",m:1,o:["SELECT name FROM products WHERE category <> 'Casa';","SELECT name FROM products WHERE category = 'Casa';","SELECT name FROM products WHERE category <> Casa;","SELECT name <> 'Casa' FROM products;"],a:0,x:"<> con il testo tra apici."}
]};

/* ---------- Piano 3 · Crocevia · AND, OR, NOT ---------- */
const P3={n:3,city:"Crocevia",topic:"AND, OR, NOT e parentesi",cityImg:"crocevia",maestro:ILDA,
intro:"La città dei mille incroci: ogni via si unisce o si separa da un'altra. Qui si impara a combinare più condizioni.",
boss:{name:"Il Giudice Bicefalo",img:"boss_giudice",intro:"«Una testa dice E, l'altra dice O. Sai capire quale parla per prima?»",rage:"«Ora parliamo insieme! Districati, se ci riesci!»",win:"«Le nostre due voci ti danno ragione. Passa.»",lose:"«Hai confuso le nostre voci. Torna quando saprai chi parla prima.»",trophy:"Sigillo del Giudice"},
th:[
{h:"Più condizioni insieme",say:"Le domande vere hanno quasi sempre più di una condizione.",p:["Con <b>AND</b> una riga resta solo se <b>tutte</b> le condizioni sono vere. Con <b>OR</b> basta che <b>almeno una</b> sia vera."],code:"SELECT name\nFROM customers\nWHERE city = 'Roma'\n  AND age > 40;",tbl:{c:["name"],r:[["Carla"]]}},
{h:"NOT",say:"A volte è più facile dire cosa non vuoi.",p:["<b>NOT</b> rovescia una condizione: vero diventa falso e falso diventa vero.","<code>NOT city = 'Roma'</code> vale come <code>city &lt;&gt; 'Roma'</code>. <code>NOT age &gt; 30</code> vale come <code>age &lt;= 30</code>."]},
{h:"Chi viene prima",say:"Ecco il segreto del Giudice: le sue due teste non parlano insieme.",p:["Quando mescoli AND e OR, il database valuta <b>prima NOT, poi AND, poi OR</b>, come in matematica la moltiplicazione viene prima della somma.","<code>a OR b AND c</code> si legge <code>a OR (b AND c)</code>. Se intendevi altro, usa le <b>parentesi</b>: con loro decidi tu l'ordine, e la query diventa anche più leggibile."],code:"-- clienti di Roma o Milano, ma solo sopra i 30 anni\nSELECT name\nFROM customers\nWHERE (city = 'Roma' OR city = 'Milano')\n  AND age > 30;"},
{h:"La tabella di verità",say:"Tienila a mente: vale per ogni condizione.",p:["Riassunto di come si combinano vero (V) e falso (F)."],tbl:{c:["A","B","A AND B","A OR B"],r:[["V","V","V","V"],["V","F","F","V"],["F","V","F","V"],["F","F","F","F"]]}},
{h:"Dalla frase alla query",say:"L'italiano inganna. SQL no.",p:["In italiano diciamo \"i clienti di Roma <i>e</i> di Milano\", ma intendiamo chi è di Roma <b>oppure</b> di Milano: nessun cliente vive in due città insieme. In SQL serve <b>OR</b>.","Prima di scrivere, chiediti: <i>una riga deve rispettare tutte le condizioni (AND) o ne basta una (OR)?</i>"]},
{h:"Esempio guidato",say:"Leggiamola insieme.",p:["Il negozio vuole i prodotti di casa con poca scorta, oppure qualsiasi prodotto esaurito."],code:"SELECT name, category, stock\nFROM products\nWHERE (category = 'Casa' AND stock < 40)\n   OR stock = 0;",anno:[["(category = 'Casa' AND stock < 40)","prodotti di casa con meno di 40 pezzi"],["OR stock = 0","oppure qualsiasi prodotto esaurito"],["parentesi","rendono chiaro cosa va insieme"]],tbl:{c:["name","category","stock"],r:[["Lampada","Casa",0],["Cuscino","Casa",35]]}}
],
lab:[
{z:1,t:"mc",q:"Con AND, quando resta una riga?",o:["Quando tutte le condizioni sono vere","Quando almeno una è vera","Quando tutte sono false","Sempre"],a:0,x:"AND richiede che siano vere tutte."},
{z:1,t:"mc",q:"Che cosa restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE city = 'Roma'\n  AND age > 40;",o:["Carla","Anna e Carla","Anna","Nessuno"],a:0,x:"Di Roma sono Anna (34) e Carla (45), ma sopra i 40 c'è solo Carla."},
{z:1,t:"mc",q:"Che cosa restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE city = 'Roma'\n   OR age < 20;",o:["Anna, Carla e Dario","Solo Dario","Anna e Carla","Tutti"],a:0,x:"Basta una condizione vera: Anna e Carla per la città, Dario per l'età."},
{z:1,t:"mc",q:"NOT age > 30 equivale a…",m:1,o:["age <= 30","age < 30","age >= 30","age <> 30"],a:0,x:"Il contrario di 'maggiore di 30' è 'minore o uguale a 30'."},
{z:1,t:"mc",q:"Tra AND e OR, quale viene valutato prima?",o:["AND","OR","Quello scritto per primo","Nessuno dei due: insieme"],a:0,x:"Prima NOT, poi AND, poi OR."},
{z:2,t:"bk",q:"Componi il filtro: prodotti di Casa sotto i 20 €",w:["WHERE","category = 'Casa'","AND","price < 20"],z2:["OR","price > 20"],x:"Due condizioni che devono valere entrambe: AND."},
{z:2,t:"fl",q:"Clienti di Roma o di Torino",c:"SELECT name\nFROM customers\nWHERE city = 'Roma' ___ city = 'Torino';",o:["OR","AND","NOT","+"],a:0,x:"Un cliente vive in una sola città: serve OR."},
{z:2,t:"fl",q:"Prodotti che non sono di Viaggio",c:"SELECT name\nFROM products\nWHERE ___ category = 'Viaggio';",o:["NOT","NO","<>","!"],a:0,x:"NOT rovescia la condizione."},
{z:2,t:"bk",q:"Componi il filtro: clienti di Roma o Milano con più di 30 anni",w:["WHERE","(city = 'Roma'","OR","city = 'Milano')","AND","age > 30"],z2:["age < 30","NOT"],x:"Le parentesi tengono insieme le due città."},
{z:2,t:"fl",q:"Prodotti esauriti oppure sotto i 10 €",c:"SELECT name\nFROM products\nWHERE stock = 0 ___ price < 10;",o:["OR","AND","NOT","IS"],a:0,x:"Basta una delle due condizioni: OR."},
{z:3,t:"mc",q:"Che cosa restituisce davvero?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE city = 'Roma'\n   OR city = 'Milano' AND age > 30;",o:["Anna e Carla","Anna, Bruno e Carla","Solo Carla","Nessuno"],a:0,x:"AND viene prima: è Roma OR (Milano AND age > 30). Bruno ha 27 anni, quindi restano solo Anna e Carla."},
{z:3,t:"mc",q:"Ti chiedono 'i clienti di Roma e di Milano'. Cosa c'è che non va?",c:"SELECT name\nFROM customers\nWHERE city = 'Roma'\n  AND city = 'Milano';",o:["Restituisce zero righe: serve OR","Mancano le parentesi","Va scritto NOT","Non ci sono problemi"],a:0,x:"Una riga non può avere due città insieme. In italiano 'e' qui vuol dire 'oppure'."},
{z:3,t:"mc",q:"NOT (city = 'Roma' OR city = 'Milano') equivale a…",m:1,o:["city <> 'Roma' AND city <> 'Milano'","city <> 'Roma' OR city <> 'Milano'","city = 'Roma' AND city = 'Milano'","city <> 'Roma'"],a:0,x:"'Né Roma né Milano': diverso da Roma E diverso da Milano."},
{z:3,t:"or",q:"Metti in ordine le righe",w:["SELECT name","FROM customers","WHERE (city = 'Roma' OR city = 'Napoli')","  AND age < 40;"],x:"Prima le parentesi con le città, poi la condizione sull'età."},
{z:3,t:"mc",q:"'Prodotti di Casa con più di 30 pezzi, oppure qualsiasi prodotto sopra i 35 €'. Quale filtro?",m:1,o:["WHERE (category = 'Casa' AND stock > 30) OR price > 35","WHERE category = 'Casa' AND (stock > 30 OR price > 35)","WHERE category = 'Casa' OR stock > 30 OR price > 35","WHERE category = 'Casa' AND stock > 30 AND price > 35"],a:0,x:"'Oppure qualsiasi prodotto' sta fuori dalle parentesi: vale anche per i prodotti non di Casa."}
],
b1:[
{t:"mc",q:"Che cosa restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE category = 'Viaggio'\n  AND stock > 20;",o:["Borraccia","Zaino e Borraccia","Zaino","Nessuno"],a:0,x:"Lo Zaino ha solo 15 pezzi."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE price > 30\n   OR stock = 0;",o:["Zaino e Lampada","Solo lo Zaino","Solo la Lampada","Nessuno"],a:0,x:"Zaino per il prezzo, Lampada perché esaurita."},
{t:"fl",q:"Clienti che non hanno più di 30 anni",c:"SELECT name\nFROM customers\nWHERE ___ age > 30;",o:["NOT","NO","!","NONE"],a:0,x:"NOT rovescia la condizione."},
{t:"bk",q:"Componi il filtro: clienti di Roma con più di 40 anni",w:["WHERE","city = 'Roma'","AND","age > 40"],z2:["OR","age < 40"],x:"Due condizioni insieme: AND."},
{t:"mc",q:"Con OR, quando resta una riga?",o:["Quando almeno una condizione è vera","Solo se sono vere tutte","Solo se sono false tutte","Mai"],a:0,x:"OR è soddisfatto da una sola condizione vera."},
{t:"mc",q:"NOT price < 20 equivale a…",m:1,o:["price >= 20","price > 20","price <= 20","price <> 20"],a:0,x:"Il contrario di 'minore di 20' è 'maggiore o uguale a 20'."},
{t:"mc",q:"Quante righe restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE age > 20\n  AND age < 50;",o:["3","2","5","1"],a:0,x:"Anna (34), Bruno (27), Carla (45). Dario ha 19 anni ed Elena 52."}
],
b2:[
{t:"mc",q:"Che cosa restituisce davvero?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE category = 'Viaggio'\n   OR category = 'Casa' AND price > 20;",o:["Zaino, Lampada e Borraccia","Zaino e Lampada","Solo la Lampada","Tutti i prodotti"],a:0,x:"Si legge Viaggio OR (Casa AND price > 20): tutti i prodotti da viaggio più la Lampada."},
{t:"mc",q:"Che cosa c'è che non va?",c:"SELECT name\nFROM products\nWHERE category = 'Casa'\n  AND category = 'Viaggio';",o:["Zero righe: una riga non ha due categorie","Mancano le parentesi","Manca NOT","Niente"],a:0,x:"Serve OR."},
{t:"mc",q:"NOT (price > 20 AND stock > 20) equivale a…",m:1,o:["price <= 20 OR stock <= 20","price <= 20 AND stock <= 20","price > 20 OR stock > 20","price < 20 AND stock < 20"],a:0,x:"Il contrario di 'entrambe vere' è 'almeno una falsa'."},
{t:"mc",q:"'Clienti di Roma sotto i 40 anni, oppure clienti di Napoli'. Quale filtro?",m:1,o:["WHERE (city = 'Roma' AND age < 40) OR city = 'Napoli'","WHERE city = 'Roma' AND (age < 40 OR city = 'Napoli')","WHERE city = 'Roma' OR city = 'Napoli' AND age < 40","WHERE city = 'Roma' AND city = 'Napoli' AND age < 40"],a:0,x:"Il limite d'età vale solo per Roma: va tra parentesi con la città."},
{t:"mc",q:"Trova l'errore",c:"SELECT name\nFROM customers\nWHERE NOT city 'Roma';",o:["Riga 3: manca l'operatore =","Riga 3: NOT va in fondo","Riga 1: manca *","Non ci sono errori"],a:0,x:"Si scrive NOT city = 'Roma'."},
{t:"or",q:"Metti in ordine le righe",w:["SELECT name","FROM products","WHERE (price < 10 OR price > 30)","  AND stock > 0;"],x:"Prima la fascia di prezzo tra parentesi, poi la disponibilità."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE NOT (city = 'Roma' OR age > 50);",o:["Bruno e Dario","Bruno, Dario ed Elena","Anna e Carla","Elena"],a:0,x:"Esclude chi è di Roma (Anna, Carla) e chi ha più di 50 anni (Elena)."}
]};

/* ---------- Piano 4 · Soglia · IN, BETWEEN, LIKE ---------- */
const P4={n:4,city:"Soglia",topic:"IN, BETWEEN e LIKE",cityImg:"soglia",maestro:ILDA,
intro:"La città degli archi e delle porte di ogni misura. Qui si impara a filtrare per elenchi, intervalli e modelli di testo.",
boss:{name:"Lo Spettro dei Modelli",img:"boss_spettro",intro:"«Io sono ovunque e in nessun luogo… percentuale, trattino basso… mi riconosci?»",rage:"«I miei simboli si moltiplicano! Ogni carattere conta!»",win:"«Hai letto i miei modelli. Svanisco… per ora.»",lose:"«Ti sei perso tra i miei simboli. Torna quando saprai leggerli.»",trophy:"Sigillo dello Spettro"},
th:[
{h:"IN: una lista di valori",say:"Quando gli OR diventano tanti, c'è una scorciatoia.",p:["<code>city IN ('Roma', 'Milano', 'Napoli')</code> vuol dire <code>city = 'Roma' OR city = 'Milano' OR city = 'Napoli'</code>, ma è più corto e leggibile.","<b>NOT IN</b> fa il contrario: tiene le righe il cui valore non è nella lista. I valori di testo vanno sempre tra apici, e la lista sempre tra parentesi."],code:"SELECT name, city\nFROM customers\nWHERE city IN ('Roma', 'Torino');",tbl:{c:["name","city"],r:[["Anna","Roma"],["Carla","Roma"],["Elena","Torino"]]}},
{h:"BETWEEN: un intervallo",say:"Dalla soglia più bassa a quella più alta.",p:["<code>price BETWEEN 10 AND 20</code> vuol dire <code>price &gt;= 10 AND price &lt;= 20</code>: <b>gli estremi sono inclusi</b>.","Il valore più basso va scritto per primo. <code>BETWEEN 20 AND 10</code> non dà errore, ma non trova nessuna riga. Esiste anche <b>NOT BETWEEN</b>."]},
{h:"LIKE: i modelli di testo",say:"Ecco i simboli dello Spettro.",p:["LIKE confronta il testo con un <b>modello</b>, in cui due simboli fanno da jolly:","<code>%</code> vale <b>qualsiasi sequenza</b> di caratteri, anche nessuno. <code>_</code> vale <b>esattamente un carattere</b>."],tbl:{c:["modello","significa","esempi"],r:[["'A%'","inizia con A","Anna"],["'%a'","finisce con a","Anna, Carla, Elena"],["'%ar%'","contiene ar","Carla, Dario"],["'_a%'","seconda lettera a","Carla, Dario"],["'____'","esattamente 4 caratteri","Anna"]]}},
{h:"Combinare e negare",say:"Questi strumenti si uniscono a quelli di Crocevia.",p:["IN, BETWEEN e LIKE sono condizioni come le altre: si combinano con AND, OR e NOT, con le stesse regole di precedenza.","<b>NOT LIKE</b> tiene le righe che non corrispondono al modello: <code>name NOT LIKE 'A%'</code>."],code:"SELECT name\nFROM customers\nWHERE city IN ('Roma', 'Napoli')\n  AND name LIKE '%a';"},
{h:"Errori tipici",say:"Lo Spettro adora queste distrazioni.",p:["<b>LIKE senza jolly</b>: <code>name LIKE 'Zaino'</code> funziona come <code>name = 'Zaino'</code>.","<b>Jolly con =</b>: <code>name = 'A%'</code> cerca proprio il testo 'A%', con il simbolo percentuale dentro.","<b>BETWEEN rovesciato</b>: prima il valore più basso.","<b>Parentesi dimenticate</b> dopo IN: <code>city IN 'Roma', 'Milano'</code> dà errore."]},
{h:"Esempio guidato",say:"Leggiamola insieme.",p:["Promozione: prodotti tra 10 e 30 €, il cui nome contiene la lettera a."],code:"SELECT name, price\nFROM products\nWHERE price BETWEEN 10 AND 30\n  AND name LIKE '%a%';",anno:[["BETWEEN 10 AND 30","prezzi da 10 a 30, estremi inclusi"],["LIKE '%a%'","il nome contiene una a in qualunque posizione"],["AND","devono valere entrambe"]],tbl:{c:["name","price"],r:[["Lampada",24],["Borraccia",12]]}}
],
lab:[
{z:1,t:"mc",q:"city IN ('Roma', 'Milano') equivale a…",m:1,o:["city = 'Roma' OR city = 'Milano'","city = 'Roma' AND city = 'Milano'","city LIKE 'Roma%'","city BETWEEN 'Roma' AND 'Milano'"],a:0,x:"IN è una scorciatoia per più uguaglianze unite da OR."},
{z:1,t:"mc",q:"Che cosa restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE city IN ('Roma', 'Torino');",o:["Anna, Carla ed Elena","Anna e Carla","Elena","Nessuno"],a:0,x:"Due clienti di Roma e una di Torino."},
{z:1,t:"mc",q:"price BETWEEN 20 AND 40 include i prodotti da 20 € e da 40 €?",o:["Sì, gli estremi sono inclusi","No, sono esclusi","Solo il 20","Solo il 40"],a:0,x:"BETWEEN equivale a >= e <=."},
{z:1,t:"mc",q:"Quale nome trova name LIKE 'C%'?",tbl:TB.cust,o:["Carla","Anna","Bruno","Nessuno"],a:0,x:"'C%' vuol dire 'inizia con C'."},
{z:1,t:"mc",q:"In LIKE, che cosa vale il simbolo _?",o:["Esattamente un carattere","Qualsiasi sequenza di caratteri","Uno spazio","Niente"],a:0,x:"_ vale un carattere, % qualsiasi sequenza."},
{z:2,t:"bk",q:"Componi il filtro: clienti di Roma o Milano, usando IN",w:["WHERE","city","IN","('Roma',","'Milano')"],z2:["=","BETWEEN"],x:"La lista va tra parentesi, i testi tra apici."},
{z:2,t:"fl",q:"Prodotti tra 10 e 20 €",c:"SELECT name\nFROM products\nWHERE price ___ 10 AND 20;",o:["BETWEEN","IN","LIKE","FROM"],a:0,x:"BETWEEN per gli intervalli."},
{z:2,t:"fl",q:"Clienti il cui nome finisce con la lettera a",c:"SELECT name\nFROM customers\nWHERE name LIKE ___;",o:["'%a'","'a%'","'_a'","'a'"],a:0,x:"% prima della a: qualsiasi cosa, poi una a finale."},
{z:2,t:"bk",q:"Componi il filtro: clienti fuori dalla fascia 20-40 anni",w:["WHERE","age","NOT BETWEEN","20","AND","40"],z2:["IN","OR"],x:"NOT BETWEEN tiene chi è sotto i 20 o sopra i 40."},
{z:2,t:"fl",q:"Prodotti il cui nome contiene 'ra'",c:"SELECT name\nFROM products\nWHERE name LIKE ___;",o:["'%ra%'","'ra%'","'%ra'","'_ra_'"],a:0,x:"% da entrambi i lati: 'ra' in qualsiasi posizione. Trova la Borraccia."},
{z:3,t:"mc",q:"Quante righe restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE price BETWEEN 12 AND 24;",o:["3","2","1","4"],a:0,x:"Borraccia (12) e Lampada (24) sono inclusi, più il Cuscino (18)."},
{z:3,t:"mc",q:"Perché questa query non trova nulla?",c:"SELECT name\nFROM products\nWHERE price BETWEEN 40 AND 10;",o:["Il valore più basso va scritto per primo","BETWEEN non funziona con i prezzi","Mancano gli apici","Manca NOT"],a:0,x:"BETWEEN 40 AND 10 vuol dire price >= 40 AND price <= 10: impossibile."},
{z:3,t:"mc",q:"name LIKE 'Zaino' equivale a…",m:1,o:["name = 'Zaino'","name LIKE '%Zaino%'","name IN ('Zaino', '%')","Nessuna riga"],a:0,x:"Senza jolly LIKE confronta il testo esatto."},
{z:3,t:"mc",q:"Che cosa restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE name LIKE '_a%';",o:["Carla e Dario","Anna","Anna, Carla e Dario","Nessuno"],a:0,x:"Seconda lettera a: C-a-rla e D-a-rio. Anna ha la a in prima e quarta posizione."},
{z:3,t:"mc",q:"I codici prodotto sono come 'X12' o 'Y07'. Come trovi quelli di 3 caratteri che iniziano per X?",m:1,o:["code LIKE 'X__'","code LIKE 'X%'","code = 'X__'","code LIKE 'X_'"],a:0,x:"X più due _ = esattamente 3 caratteri. 'X%' troverebbe anche codici più lunghi."}
],
b1:[
{t:"fl",q:"Clienti di Napoli o Torino",c:"SELECT name\nFROM customers\nWHERE city ___ ('Napoli', 'Torino');",o:["IN","BETWEEN","LIKE","="],a:0,x:"IN per una lista di valori."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE category NOT IN ('Casa');",o:["Zaino e Borraccia","Tazza, Lampada e Cuscino","Tutti","Nessuno"],a:0,x:"Restano i prodotti non di Casa."},
{t:"mc",q:"Quante righe restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE age BETWEEN 27 AND 45;",o:["3","1","2","5"],a:0,x:"Anna (34), Bruno (27), Carla (45): estremi inclusi."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE name LIKE '%o';",o:["Bruno e Dario","Solo Bruno","Anna ed Elena","Nessuno"],a:0,x:"'%o' vuol dire 'finisce con o'."},
{t:"bk",q:"Componi il filtro: clienti il cui nome inizia per B",w:["WHERE","name","LIKE","'B%'"],z2:["'%B'","="],x:"Il jolly va dopo la lettera iniziale."},
{t:"mc",q:"Quanti caratteri esatti cerca il modello '___'?",o:["3","1","Qualsiasi numero","0"],a:0,x:"Ogni _ vale un carattere."},
{t:"mc",q:"Quale filtro è scritto correttamente?",m:1,o:["WHERE city IN ('Roma', 'Milano')","WHERE city IN (Roma, Milano)","WHERE city IN 'Roma', 'Milano'","WHERE city IN ['Roma', 'Milano']"],a:0,x:"Parentesi tonde e testi tra apici."}
],
b2:[
{t:"mc",q:"Quante righe restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE name LIKE '%a';",o:["3","2","4","1"],a:0,x:"Anna, Carla ed Elena finiscono con a."},
{t:"mc",q:"Trova l'errore",c:"SELECT name\nFROM customers\nWHERE city IN 'Roma', 'Milano';",o:["Riga 3: mancano le parentesi attorno alla lista","Riga 3: si usa BETWEEN","Riga 1: manca *","Non ci sono errori"],a:0,x:"La lista di IN va sempre tra parentesi."},
{t:"mc",q:"price NOT BETWEEN 10 AND 20 equivale a…",m:1,o:["price < 10 OR price > 20","price < 10 AND price > 20","price <= 10 OR price >= 20","price > 10 AND price < 20"],a:0,x:"Fuori dall'intervallo: sotto il minimo oppure sopra il massimo."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.prod,c:"SELECT name\nFROM products\nWHERE name LIKE '%a%'\n  AND price > 15;",o:["Zaino e Lampada","Tazza, Zaino e Lampada","Zaino, Lampada e Borraccia","Solo lo Zaino"],a:0,x:"Contengono una a: Tazza, Zaino, Lampada, Borraccia. Sopra i 15 €: Zaino e Lampada."},
{t:"mc",q:"Che cosa trova WHERE name = 'A%'?",o:["Solo un nome scritto proprio 'A%': quasi certamente nessuno","I nomi che iniziano per A","Tutti i nomi","Un errore"],a:0,x:"Con = il simbolo % non è un jolly: i jolly funzionano solo con LIKE."},
{t:"or",q:"Metti in ordine le righe",w:["SELECT name","FROM customers","WHERE city IN ('Roma', 'Napoli')","  AND name LIKE '%a';"],x:"SELECT, FROM, poi il filtro sulla lista di città e sul modello del nome."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.cust,c:"SELECT name\nFROM customers\nWHERE city IN ('Roma', 'Milano', 'Napoli')\n  AND (name LIKE 'A%' OR name LIKE 'D%');",o:["Anna e Dario","Anna","Anna, Dario ed Elena","Nessuno"],a:0,x:"Città giuste: Anna, Bruno, Carla, Dario. Nome che inizia per A o D: Anna e Dario."}
]};

/* ---------- Piano 5 · Vuotaterra · NULL ---------- */
const P5={n:5,city:"Vuotaterra",topic:"NULL e lo sconosciuto",cityImg:"vuotaterra",maestro:ILDA,
intro:"Una città avvolta nella nebbia, dove le case svaniscono nel nulla. Qui si impara a trattare ciò che non c'è: il valore NULL.",
boss:{name:"Il Nulla",img:"boss_nulla",intro:"«Io non sono zero. Non sono vuoto. Non sono niente che tu conosca… Prova a trovarmi.»",rage:"«Ogni tuo confronto con me svanisce nello sconosciuto!»",win:"«Mi hai visto davvero. Pochi ci riescono.»",lose:"«Mi hai cercato con l'uguale… e non mi hai trovato. Torna.»",trophy:"Sigillo del Nulla"},
th:[
{h:"Cos'è NULL",say:"Benvenuto nella nebbia. Qui alcune cose semplicemente non ci sono.",p:["<b>NULL</b> indica che un valore <b>manca</b>: non è stato inserito, non si conosce, o non ha senso per quella riga.","NULL <b>non è zero</b> e <b>non è un testo vuoto</b>. 0 è un numero, '' è un testo di lunghezza zero: sono valori veri. NULL invece è l'assenza di un valore."],tbl:{c:["name","city","phone"],r:[["Anna","Roma","333 111"],["Bruno","Milano","NULL"],["Carla","NULL","347 222"]]}},
{h:"IS NULL e IS NOT NULL",say:"C'è un solo modo per trovare ciò che manca.",p:["Per cercare i valori mancanti si usa <b>IS NULL</b>; per escluderli <b>IS NOT NULL</b>."],code:"SELECT name\nFROM customers\nWHERE phone IS NULL;",tbl:{c:["name"],r:[["Bruno"],["Dario"]]}},
{h:"Perché = NULL non funziona",say:"Qui cade chiunque, almeno una volta.",p:["Un confronto con NULL non è né vero né falso: è <b>sconosciuto</b>. Se non so quanti anni hai, non posso dire se hai più di 30 anni.","WHERE tiene solo le righe con condizione <b>vera</b>. Quindi <code>phone = NULL</code> non trova mai niente, e nemmeno <code>phone &lt;&gt; NULL</code>: sono sempre sconosciuti."]},
{h:"La logica a tre valori",say:"Vero, falso… e sconosciuto.",p:["Con lo sconosciuto (?) le regole di AND, OR e NOT si allargano così:"],tbl:{c:["espressione","risultato"],r:[["? AND vero","?"],["? AND falso","falso"],["? OR vero","vero"],["? OR falso","?"],["NOT ?","?"]]}},
{h:"NULL nei calcoli e nei filtri",say:"Il Nulla contagia tutto ciò che tocca.",p:["Ogni calcolo con un NULL dà NULL: <code>10 + NULL</code> è NULL, <code>price * NULL</code> è NULL.","Attenzione ai filtri con 'diverso': <code>city &lt;&gt; 'Roma'</code> <b>esclude anche le righe con city NULL</b>, perché per loro il confronto è sconosciuto. Se le vuoi, aggiungi <code>OR city IS NULL</code>.","E con NOT IN: se la lista contiene un NULL, <code>id NOT IN (2, NULL)</code> non trova <b>nessuna</b> riga."]},
{h:"Esempio guidato",say:"Leggiamola insieme.",p:["Il servizio clienti vuole chi non è di Roma, compresi i clienti di cui non sappiamo la città."],code:"SELECT name, city\nFROM customers\nWHERE city <> 'Roma'\n   OR city IS NULL;",anno:[["city <> 'Roma'","tutti quelli con una città diversa da Roma"],["OR city IS NULL","più quelli senza città, che altrimenti sparirebbero"]],tbl:{c:["name","city"],r:[["Bruno","Milano"],["Carla","NULL"],["Dario","Napoli"],["Elena","Torino"]]}}
],
lab:[
{z:1,t:"mc",q:"Che cosa indica NULL?",o:["Che il valore manca","Il numero zero","Un testo vuoto","Un errore"],a:0,x:"NULL è l'assenza di un valore."},
{z:1,t:"mc",q:"Come trovi i clienti senza telefono?",m:1,o:["WHERE phone IS NULL","WHERE phone = NULL","WHERE phone = 0","WHERE phone = ''"],a:0,x:"Solo IS NULL trova i valori mancanti."},
{z:1,t:"mc",q:"NULL è uguale a 0?",o:["No: 0 è un valore, NULL è l'assenza di valore","Sì","Solo nelle colonne numeriche","Solo in SQL Server"],a:0,x:"0 è un numero vero e proprio."},
{z:1,t:"mc",q:"Che cosa restituisce?",tbl:TB.contact,c:"SELECT name\nFROM customers\nWHERE phone IS NOT NULL;",o:["Anna, Carla ed Elena","Bruno e Dario","Tutti","Nessuno"],a:0,x:"Hanno un telefono Anna, Carla ed Elena."},
{z:1,t:"mc",q:"Quanto vale 10 + NULL?",o:["NULL","10","0","Errore"],a:0,x:"Ogni calcolo con NULL dà NULL."},
{z:2,t:"fl",q:"Clienti di cui non sappiamo la città",c:"SELECT name\nFROM customers\nWHERE city ___ NULL;",o:["IS","=","==","LIKE"],a:0,x:"Con NULL si usa IS, mai =."},
{z:2,t:"bk",q:"Componi il filtro: clienti che hanno un telefono",w:["WHERE","phone","IS NOT","NULL"],z2:["<>","="],x:"IS NOT NULL esclude i mancanti."},
{z:2,t:"fl",q:"Clienti con telefono e città entrambi presenti",c:"SELECT name\nFROM customers\nWHERE phone IS NOT NULL\n  ___ city IS NOT NULL;",o:["AND","OR","NOT","IS"],a:0,x:"Devono valere entrambe: AND."},
{z:2,t:"bk",q:"Componi la query: nomi dei clienti senza città",w:["SELECT","name","FROM","customers","WHERE","city","IS NULL"],z2:["= NULL","<> NULL"],x:"IS NULL, mai = NULL."},
{z:2,t:"fl",q:"Clienti con il telefono",c:"SELECT name\nFROM customers\nWHERE phone IS ___ NULL;",o:["NOT","NO","<>","!"],a:0,x:"IS NOT NULL."},
{z:3,t:"mc",q:"Che cosa restituisce? Attenzione a Carla.",tbl:TB.contact,c:"SELECT name\nFROM customers\nWHERE city <> 'Roma';",o:["Bruno, Dario ed Elena","Bruno, Carla, Dario ed Elena","Anna","Tutti"],a:0,x:"Per Carla la città è NULL: il confronto è sconosciuto e la riga sparisce."},
{z:3,t:"mc",q:"Perché questa query non trova nessuno, anche se Bruno non ha il telefono?",c:"SELECT name\nFROM customers\nWHERE phone = NULL;",o:["Il confronto con NULL è sempre sconosciuto: serve IS NULL","NULL va tra apici","Manca NOT","Bruno ha il telefono"],a:0,x:"= NULL non è mai vero."},
{z:3,t:"mc",q:"Quanto vale 'sconosciuto OR vero'?",o:["Vero","Sconosciuto","Falso","Errore"],a:0,x:"Con OR basta una condizione vera, qualunque sia l'altra."},
{z:3,t:"mc",q:"Che cosa restituisce?",tbl:TB.contact,c:"SELECT name\nFROM customers\nWHERE customer_id NOT IN (2, NULL);",o:["Nessuna riga","Tutti tranne Bruno","Solo Bruno","Tutti"],a:0,x:"Per ogni riga, 'diverso da NULL' è sconosciuto, quindi nessuna condizione risulta vera."},
{z:3,t:"mc",q:"Alcuni prodotti hanno discount NULL. Cosa vale price - discount per loro?",o:["NULL","Il prezzo pieno","0","Errore"],a:0,x:"Un calcolo con NULL dà NULL: il prezzo finale risulta mancante, non pieno."}
],
b1:[
{t:"mc",q:"Che differenza c'è tra '' e NULL?",o:["'' è un testo vuoto (un valore), NULL è l'assenza di valore","Nessuna","NULL è un testo vuoto","'' è un errore"],a:0,x:"Un testo vuoto esiste; NULL vuol dire che manca proprio."},
{t:"fl",q:"Clienti senza telefono",c:"SELECT name\nFROM customers\nWHERE phone ___;",o:["IS NULL","= NULL","= ''","NULL"],a:0,x:"IS NULL."},
{t:"mc",q:"Quante righe restituisce?",tbl:TB.contact,c:"SELECT name\nFROM customers\nWHERE city IS NULL;",o:["1","0","2","5"],a:0,x:"Solo Carla non ha la città."},
{t:"bk",q:"Componi il filtro: clienti con la città indicata",w:["WHERE","city","IS NOT","NULL"],z2:["<>","!="],x:"IS NOT NULL."},
{t:"mc",q:"Quanto vale NOT sconosciuto?",o:["Sconosciuto","Vero","Falso","Errore"],a:0,x:"Il contrario di 'non lo so' resta 'non lo so'."},
{t:"mc",q:"Cosa restituisce WHERE phone = NULL?",o:["Zero righe, sempre","Le righe senza telefono","Tutte le righe","Un errore"],a:0,x:"Il confronto con = NULL non è mai vero."},
{t:"mc",q:"Quanto vale 5 * NULL?",o:["NULL","0","5","Errore"],a:0,x:"Qualsiasi calcolo con NULL dà NULL."}
],
b2:[
{t:"mc",q:"Che cosa restituisce?",tbl:TB.contact,c:"SELECT name\nFROM customers\nWHERE city <> 'Milano';",o:["Anna, Dario ed Elena","Anna, Carla, Dario ed Elena","Bruno","Tutti"],a:0,x:"Carla ha la città NULL e sparisce dal risultato."},
{t:"mc",q:"Che cosa restituisce?",tbl:TB.contact,c:"SELECT name\nFROM customers\nWHERE city = 'Roma'\n   OR phone IS NULL;",o:["Anna, Bruno e Dario","Anna","Bruno e Dario","Anna e Carla"],a:0,x:"Anna per la città, Bruno e Dario perché non hanno il telefono."},
{t:"mc",q:"Che cosa trova WHERE NOT city = NULL?",o:["Nessuna riga: NOT sconosciuto resta sconosciuto","Le righe con la città","Le righe senza città","Tutte le righe"],a:0,x:"Il NOT non salva un confronto con NULL. Si scrive city IS NOT NULL."},
{t:"mc",q:"Vuoi i clienti non di Roma, compresi quelli senza città. Quale filtro?",m:1,o:["WHERE city <> 'Roma' OR city IS NULL","WHERE city <> 'Roma'","WHERE city <> 'Roma' AND city IS NULL","WHERE city = NULL OR city <> 'Roma' AND city IS NOT NULL"],a:0,x:"<> da solo esclude i NULL: vanno aggiunti con OR."},
{t:"mc",q:"Quante righe restituisce WHERE customer_id NOT IN (1, NULL)?",tbl:TB.contact,o:["Nessuna","4","1","5"],a:0,x:"Un NULL nella lista di NOT IN rende il confronto sempre sconosciuto."},
{t:"or",q:"Metti in ordine le righe",w:["SELECT name, phone","FROM customers","WHERE phone IS NULL","   OR city IS NULL;"],x:"Clienti a cui manca il telefono oppure la città."},
{t:"mc",q:"Quale query trova i clienti a cui mancano sia telefono sia città?",m:1,o:["WHERE phone IS NULL AND city IS NULL","WHERE phone AND city IS NULL","WHERE phone = NULL AND city = NULL","WHERE (phone, city) IS NULL"],a:0,x:"Ogni colonna ha il suo IS NULL, uniti da AND."}
]};
