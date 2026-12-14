/* Piano 1 · Primaluce · SELECT, FROM e alias.
   Regola: teoria ed esercizi usano solo concetti spiegati in questo piano. */
const T_CUST={n:"customers",c:["customer_id","name","city","email"],r:[[1,"Anna","Roma","anna@mail.it"],[2,"Bruno","Milano","bruno@mail.it"],[3,"Carla","Roma","carla@mail.it"],[4,"Dario","Napoli","dario@mail.it"]]};
const T_PROD={n:"products",c:["product_id","name","category","price"],r:[[10,"Tazza","Casa",8.5],[11,"Zaino","Viaggio",40],[12,"Lampada","Casa",24]]};
const T_ORD={n:"orders",c:["order_id","customer_id","quantity","unit_price"],r:[[100,1,2,8.5],[101,3,1,40],[102,2,3,24]]};

const THEORY=[
{h:"Cosa fa",say:"Benvenuto a Primaluce, viandante. Qui comincia ogni query.",p:[
"Una <b>query</b> è una domanda che fai al database. La più semplice ha due parti: <b>SELECT</b> dice <b>quali colonne</b> vuoi vedere, <b>FROM</b> dice <b>da quale tabella</b> prenderle.",
"Il risultato è una tabella nuova e temporanea, che vedi a schermo. La tabella originale non cambia: SELECT legge e basta, non modifica niente."],
code:"SELECT name, city\nFROM customers;",tbl:{c:["name","city"],r:[["Anna","Roma"],["Bruno","Milano"],["Carla","Roma"],["Dario","Napoli"]]}},
{h:"Perché esiste",say:"Le tabelle sono enormi. Tu prendi solo ciò che ti serve.",p:[
"Una tabella può avere decine di colonne e milioni di righe. Quasi mai ti servono tutte le colonne: per rispondere a una domanda ne bastano due o tre.",
"Con SELECT dici <i>cosa</i> vuoi, non <i>come</i> andarlo a prendere: è il database a decidere come leggere i dati nel modo più veloce. Per questo la stessa query funziona su una tabella da 10 righe e su una da un miliardo."]},
{h:"Tutte le colonne o solo alcune",say:"L'asterisco è comodo, ma un buon esploratore sa cosa cerca.",p:[
"Con l'asterisco <code>*</code> prendi <b>tutte le colonne</b>, nell'ordine in cui sono nella tabella. È utile la prima volta che guardi una tabella, per capire com'è fatta.",
"Se invece elenchi le colonne, escono <b>nell'ordine in cui le scrivi</b>. Quando sai cosa ti serve, elencarle è meglio: il database legge meno dati, e il risultato resta uguale anche se un giorno alla tabella vengono aggiunte colonne."],
code:"SELECT *\nFROM customers;\n\nSELECT city, name\nFROM customers;"},
{h:"Il nome completo di una tabella",say:"Chiama sempre le cose con il loro nome intero.",p:[
"Un database contiene molte tabelle, raggruppate in <b>schemi</b>: pensa a uno schema come a una cartella. Il nome completo di una tabella è <code>database.schema.tabella</code>, per esempio <code>shop.sales.orders</code>.",
"Può capitare che due tabelle abbiano lo stesso nome in schemi diversi, per esempio <code>raw.customers</code> (i dati così come arrivano) e <code>clean.customers</code> (i dati già sistemati). Se scrivi lo schema, sei sicuro di leggere quella giusta."],
code:"SELECT customer_id, name\nFROM clean.customers;"},
{h:"Gli alias",say:"Ogni cosa può avere un secondo nome. Anche le colonne.",p:[
"Con <b>AS</b> dai un nome nuovo, un <b>alias</b>, a una colonna nel risultato. La tabella non cambia: cambia solo l'intestazione di quella colonna.",
"AS si può anche omettere: <code>price unit_price</code> vuol dire lo stesso di <code>price AS unit_price</code>. Scriverlo però rende la query più chiara.",
"Anche le tabelle possono avere un alias: con <code>FROM customers AS c</code> poi puoi scrivere <code>c.name</code>, cioè 'la colonna name della tabella c'. Oggi sembra inutile, ma ai piani alti, quando le tabelle saranno più di una, ti servirà."],
code:"SELECT c.name AS customer_name,\n       c.city AS customer_city\nFROM customers AS c;"},
{h:"Calcoli nella SELECT",say:"Le colonne sono numeri: puoi farci i conti.",p:[
"In SELECT puoi anche <b>calcolare</b>: sommare (+), sottrarre (−), moltiplicare (*) e dividere (/) colonne e numeri. Il risultato è una colonna nuova, che esiste solo nel risultato.",
"A una colonna calcolata conviene sempre dare un alias, altrimenti nel risultato non ha un nome leggibile.",
"Una curiosità: se non leggi nessuna tabella, FROM si può omettere. <code>SELECT 2 * 21;</code> restituisce una riga con 42, comodo per provare un calcolo al volo."],
code:"SELECT order_id,\n       quantity * unit_price AS line_total\nFROM orders;",tbl:{c:["order_id","line_total"],r:[[100,17],[101,40],[102,72]]}},
{h:"Come la legge il database",say:"Si scrive SELECT per primo, ma il database parte da FROM.",p:[
"L'ordine in cui <b>scrivi</b> è SELECT, poi FROM. L'ordine in cui il database <b>lavora</b> è il contrario: prima trova la tabella (FROM), poi costruisce le colonne del risultato (SELECT).",
"Per questo un alias inventato in SELECT <b>non si può riusare nella stessa SELECT</b>: <code>SELECT price * 2 AS doppio, doppio + 1</code> dà errore, perché le colonne vengono costruite tutte insieme e 'doppio' non esiste ancora.",
"Le parole chiave non distinguono maiuscole e minuscole (<code>select</code> = <code>SELECT</code>), ma per convenzione si scrivono in maiuscolo. Il punto e virgola <code>;</code> chiude l'istruzione."]},
{h:"Errori tipici",say:"Ho visto molti avventurieri cadere qui. Non essere uno di loro.",p:[
"<b>Virgola dimenticata</b>: <code>SELECT name city</code> non dà errore! Siccome AS è facoltativo, il database legge city come alias di name e ti restituisce una colonna sola, chiamata city, piena di nomi.",
"<b>Virgola di troppo</b> prima di FROM (<code>SELECT name, city, FROM …</code>): questo invece è un errore, perché dopo la virgola il database si aspetta un'altra colonna.",
"<b>Nomi strani</b>: se una colonna ha uno spazio nel nome o si chiama come una parola di SQL (per esempio <code>order</code>), va scritta tra parentesi quadre: <code>[first name]</code>, <code>[order]</code>."]},
{h:"Esempio guidato",say:"Ora leggiamola insieme, riga per riga.",p:["Ti chiedono l'elenco dei prodotti con il prezzo IVA inclusa (22%), con intestazioni chiare."],
code:"SELECT p.product_id,\n       p.name AS product_name,\n       p.price * 1.22 AS price_with_vat\nFROM shop.sales.products AS p;",
anno:[["SELECT","scegli le colonne, separate da virgole"],["p.product_id","la colonna product_id della tabella p"],["AS product_name","nel risultato la colonna si chiamerà product_name"],["p.price * 1.22","un calcolo: il prezzo con l'IVA"],["FROM … AS p","nome completo della tabella, con l'alias p"]],
tbl:{c:["product_id","product_name","price_with_vat"],r:[[10,"Tazza",10.37],[11,"Zaino",48.8],[12,"Lampada",29.28]]}}
];

const LAB=[
/* Zona 1 · Ingresso: riconoscere */
{z:1,t:"mc",q:"Quale parte della query sceglie le colonne da mostrare?",m:1,o:["SELECT","FROM",";","Il nome della tabella"],a:0,x:"SELECT elenca le colonne; FROM indica la tabella da cui prenderle."},
{z:1,t:"mc",q:"Quale query restituisce tutte le colonne di customers?",m:1,o:["SELECT * FROM customers;","SELECT customers;","SELECT ALL FROM customers;","FROM customers SELECT *;"],a:0,x:"L'asterisco vuol dire 'tutte le colonne'. SELECT si scrive sempre prima di FROM."},
{z:1,t:"mc",q:"Che risultato dà questa query?",tbl:T_CUST,c:"SELECT name, city\nFROM customers;",o:["4 righe e 2 colonne: name e city","2 righe e 4 colonne","4 righe e 4 colonne","1 riga con i nomi delle colonne"],a:0,x:"Escono tutte le righe (4), ma solo le colonne che hai chiesto (2)."},
{z:1,t:"mc",q:"select name from customers; funziona come SELECT name FROM customers;?",o:["Sì: le parole chiave non distinguono maiuscole e minuscole","No: vanno scritte in maiuscolo","Solo se la tabella è in minuscolo","No: manca l'asterisco"],a:0,x:"Il maiuscolo è solo una convenzione per leggere meglio la query."},
{z:1,t:"mc",q:"In che ordine escono le colonne?",c:"SELECT city, name\nFROM customers;",o:["Prima city, poi name","Nell'ordine della tabella","In ordine alfabetico","In ordine casuale"],a:0,x:"Le colonne del risultato seguono l'ordine in cui le scrivi nella SELECT."},
{z:1,t:"mc",q:"In shop.sales.orders, cosa indicano le tre parti?",o:["Database, schema e tabella","Tabella, colonna e riga","Schema, tabella e colonna","Server, utente e tabella"],a:0,x:"database.schema.tabella: lo schema è come una cartella che raggruppa le tabelle."},
{z:1,t:"mc",q:"Cosa fa AS in questa query?",c:"SELECT price AS unit_price\nFROM products;",o:["Nel risultato la colonna si chiama unit_price","Rinomina per sempre la colonna nella tabella","Crea una nuova tabella unit_price","Copia price in un'altra colonna della tabella"],a:0,x:"L'alias cambia solo il nome nel risultato. La tabella products resta com'era."},
/* Zona 2 · Corridoi: costruire */
{z:2,t:"bk",q:"Componi la query: nome ed email dei clienti",w:["SELECT","name,","email","FROM","customers"],z2:["email,","city,"],x:"La virgola sta tra le colonne, non dopo l'ultima."},
{z:2,t:"fl",q:"Prendi tutte le colonne della tabella orders",c:"SELECT ___\nFROM orders;",o:["*","ALL","%","columns"],a:0,x:"* vuol dire tutte le colonne."},
{z:2,t:"bk",q:"Componi la query: order_id e quantity dalla tabella orders dello schema sales",w:["SELECT","order_id,","quantity","FROM","sales.orders"],z2:["orders.sales","*,"],x:"Prima lo schema, poi la tabella: sales.orders."},
{z:2,t:"fl",q:"Nel risultato la colonna price deve chiamarsi unit_price",c:"SELECT price ___ unit_price\nFROM products;",o:["AS","IS","TO","="],a:0,x:"AS assegna l'alias. Si potrebbe anche omettere, ma scritto è più chiaro."},
{z:2,t:"bk",q:"Componi la query: nome e prezzo IVA inclusa, con alias price_with_vat",w:["SELECT","name,","price * 1.22","AS","price_with_vat","FROM","products"],z2:["price + 22%","IS"],x:"Calcolo e alias: la colonna nuova esiste solo nel risultato."},
{z:2,t:"fl",q:"La colonna si chiama first name, con uno spazio. Come la scrivi?",c:"SELECT ___\nFROM customers;",o:["[first name]","first name","(first name)","first.name"],a:0,x:"I nomi con spazi vanno tra parentesi quadre. Senza, il database leggerebbe la colonna first con alias name."},
{z:2,t:"fl",q:"Fai un calcolo al volo senza leggere nessuna tabella",c:"___ 2 * 21;",o:["SELECT","FROM","CALC","RETURN"],a:0,x:"Se non leggi tabelle FROM si può omettere: il risultato è una riga con 42."},
/* Zona 3 · Sala profonda: applicare */
{z:3,t:"mc",q:"Trova l'errore",c:"SELECT name, city,\nFROM customers;",o:["Riga 1: la virgola dopo city non ci vuole","Riga 2: manca lo schema","Riga 1: manca l'asterisco","Non ci sono errori"],a:0,x:"Dopo l'ultima colonna il database si aspetta un'altra colonna, trova FROM e segnala un errore."},
{z:3,t:"mc",q:"Che cosa restituisce davvero questa query?",tbl:T_CUST,c:"SELECT name city\nFROM customers;",o:["Una sola colonna, chiamata city, che contiene i nomi","Due colonne, name e city","Un errore","La sola colonna city"],a:0,x:"Senza virgola, city diventa l'alias di name. Non c'è nessun errore, ma il risultato è sbagliato: per questo è l'errore più subdolo del piano."},
{z:3,t:"or",q:"Metti in ordine le righe della query",w:["SELECT c.customer_id,","       c.name AS customer_name","FROM shop.sales.customers","     AS c;"],x:"SELECT con le colonne, poi FROM con il nome completo e l'alias della tabella."},
{z:3,t:"mc",q:"Ti serve, per ogni riga d'ordine, il totale quantity × unit_price con il nome line_total. Quale query?",tbl:T_ORD,m:1,o:["SELECT order_id, quantity * unit_price AS line_total FROM orders;","SELECT order_id, line_total FROM orders;","SELECT order_id AS quantity * unit_price FROM orders;","SELECT quantity, unit_price FROM line_total;"],a:0,x:"line_total non esiste nella tabella: la crei tu con un calcolo e un alias."},
{z:3,t:"mc",q:"Esistono raw.customers (dati grezzi) e clean.customers (dati già sistemati). Ti servono i dati sistemati. Cosa scrivi?",m:1,o:["SELECT name FROM clean.customers;","SELECT name FROM customers;","SELECT name FROM raw.customers;","SELECT clean FROM customers;"],a:0,x:"Scrivendo lo schema sei sicuro di leggere la tabella giusta."},
{z:3,t:"mc",q:"In questa query, cosa indica c?",c:"SELECT c.name\nFROM customers AS c;",o:["È l'alias della tabella customers","È una colonna di customers","È lo schema","È un errore"],a:0,x:"c è un secondo nome per customers, e c.name vuol dire 'la colonna name di customers'."},
{z:3,t:"mc",q:"Una tabella ha 60 colonne e ti servono name e city. Perché elencarle invece di usare *?",o:["Il database legge meno dati e il risultato non cambia se alla tabella aggiungono colonne","Perché * non funziona con tabelle grandi","Perché * restituisce meno righe","Non c'è nessuna differenza"],a:0,x:"* va bene per esplorare. Quando sai cosa ti serve, elencare le colonne è più leggero e più stabile."}
];

const BOSS1=[
{t:"mc",q:"Quale query restituisce solo la colonna email?",m:1,o:["SELECT email FROM customers;","SELECT * FROM email;","FROM customers SELECT email;","SELECT customers.email.*;"],a:0,x:"SELECT colonna FROM tabella."},
{t:"fl",q:"Completa la query",c:"SELECT *\n___ shop.sales.orders;",o:["FROM","IN","AT","INTO"],a:0,x:"FROM introduce la tabella da leggere."},
{t:"mc",q:"Che risultato dà la query?",tbl:T_PROD,c:"SELECT *\nFROM products;",o:["3 righe e 4 colonne","3 righe e 1 colonna","4 righe e 3 colonne","1 riga e 4 colonne"],a:0,x:"* prende tutte le colonne (4) e tutte le righe (3)."},
{t:"bk",q:"Componi la query: product_id e price dai prodotti",w:["SELECT","product_id,","price","FROM","products"],z2:["price,","AS"],x:"Due colonne, una virgola in mezzo e nessuna dopo l'ultima."},
{t:"mc",q:"Quale colonna esce per prima?",c:"SELECT price, name\nFROM products;",o:["price","name","product_id","Dipende dalla tabella"],a:0,x:"L'ordine è quello della SELECT."},
{t:"mc",q:"Quante colonne restituisce questa query?",c:"SELECT name, name\nFROM customers;",o:["2, anche se uguali","1","Errore","4"],a:0,x:"Il database non toglie i doppioni: restituisce due colonne identiche."},
{t:"mc",q:"Cosa restituisce questa query?",tbl:T_PROD,c:"SELECT price unit_price\nFROM products;",o:["La colonna price, chiamata unit_price","Due colonne, price e unit_price","Un errore: manca AS","La colonna unit_price della tabella"],a:0,x:"AS è facoltativo: un nome scritto subito dopo una colonna è il suo alias."},
{t:"mc",q:"Che risultato dà la query?",tbl:T_ORD,c:"SELECT order_id,\n       quantity * unit_price AS line_total\nFROM orders;",o:["3 righe con order_id e line_total","3 righe con quantity e unit_price","1 riga con il totale di tutti gli ordini","Un errore: line_total non esiste"],a:0,x:"Il calcolo si fa riga per riga: ogni ordine ha il suo line_total."}
];
const BOSS2=[
{t:"mc",q:"Trova l'errore",c:"SELECT name, email\nFORM customers;",o:["Riga 2: FORM al posto di FROM","Riga 1: manca *","Riga 1: la virgola","Non ci sono errori"],a:0,x:"Un errore di battitura: il database non conosce FORM."},
{t:"mc",q:"Trova l'errore",c:"SELECT name; email\nFROM customers;",o:["Il ; dopo name chiude l'istruzione troppo presto","Manca lo schema","email va tra parentesi","Non ci sono errori"],a:0,x:"Il punto e virgola chiude l'istruzione: 'email FROM customers' resta da solo e non ha senso."},
{t:"mc",q:"Quante colonne restituisce, e come si chiamano?",c:"SELECT name email, city\nFROM customers;",o:["2: email (che contiene i nomi) e city","3: name, email e city","2: name e city","Errore"],a:0,x:"Manca la virgola tra name ed email, quindi email diventa l'alias di name."},
{t:"mc",q:"Cosa succede con questa query?",c:"SELECT price * 2 AS doppio,\n       doppio + 1 AS doppio_piu_uno\nFROM products;",o:["Errore: l'alias doppio non si può usare nella stessa SELECT","Due colonne calcolate correttamente","Una sola colonna","Restituisce doppio due volte"],a:0,x:"Le colonne della SELECT vengono costruite tutte insieme: quando si calcola doppio + 1, 'doppio' non esiste ancora. Va riscritto come price * 2 + 1."},
{t:"or",q:"Metti in ordine le righe",w:["SELECT p.name,","       p.price * 1.22 AS price_with_vat","FROM shop.sales.products","     AS p;"],x:"Colonne con calcolo e alias, poi la tabella con nome completo e alias."},
{t:"mc",q:"Quale di queste NON è una query valida?",m:1,o:["SELECT FROM customers;","SELECT 1;","SELECT * FROM customers;","SELECT name AS n FROM customers;"],a:0,x:"SELECT ha bisogno di almeno una colonna o un'espressione. SELECT 1 senza FROM è valida."},
{t:"mc",q:"Cosa restituisce SELECT *, name FROM customers;?",o:["Tutte le colonne, più name ripetuta in fondo","Solo name","Un errore","Tutte le colonne senza doppioni"],a:0,x:"* e colonne elencate si possono combinare."},
{t:"fl",q:"La colonna si chiama order, che è anche una parola di SQL",c:"SELECT ___\nFROM sales;",o:["[order]","order","'order'","(order)"],a:0,x:"Le parentesi quadre dicono al database 'questo è un nome, non una parola chiave'."}
];
/* Piano 1 nel nuovo formato: 7 lezioni, 15 prove, 7+7 domande al boss */
const P1=(()=>{
 const t=THEORY.map(x=>Object.assign({},x));
 t[0].p=t[0].p.concat(t[1].p);                 // "Perché esiste" dentro "Cosa fa"
 t[6]={h:"Come la legge il database ed errori tipici",say:t[6].say,p:t[6].p.concat(t[7].p)};
 const th=[t[0],t[2],t[3],t[4],t[5],t[6],t[8]];
 const lab=[0,1,2,5,6, 7,8,10,11,12, 14,15,16,17,19].map(i=>LAB[i]);
 const b1=BOSS1.filter((_,i)=>i!==1), b2=BOSS2.filter((_,i)=>i!==6);
 return {n:1,city:"Primaluce",topic:"SELECT, FROM e alias",cityImg:"primaluce",maestro:{name:"Maestra Ilda",img:"ilda"},
  intro:"Dove ogni query vede la luce. Qui si impara a scegliere le colonne con SELECT, a indicare la tabella con FROM e a dare nuovi nomi con gli alias.",
  boss:{name:"Il Custode delle Colonne",img:"custode",rageImg:"custode_furia",intro:"«Nessuno attraversa il Regno senza conoscere le colonne. Mostrami ciò che hai imparato… se ne sei capace.»",rage:"«Credi di aver vinto? Le mie colonne non crollano così facilmente!»",win:"«Va', viandante. Le colonne ti obbediscono.»",lose:"«Torna quando conoscerai davvero le colonne.»",trophy:"Sigillo del Custode"},
  th,lab,b1,b2};
})();
