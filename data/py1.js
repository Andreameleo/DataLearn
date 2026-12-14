/* DataLeveling · Regno Azzurro (Python) · Isola I · Le Basi (piani 1-5) */
var PYFLOORS=[];
const BRINA={name:"Maestra Brina",img:"pmaestro1"};

/* ---------- Piano 1 · Approdo · print, variabili e commenti ---------- */
const Q1=mkFloor(1,"Approdo","print, variabili e commenti",BRINA,
"Il primo molo del Regno Azzurro, dove le navi arrivano tra lastre di ghiaccio. Qui si scrive la prima riga di Python e si impara a dare un nome ai valori.",
mkBoss("La Sirena dell'Eco","pboss1","«Ripeto tutto quello che mi dici… ma solo se lo dici nel modo giusto.»","«Ora canto più forte! Sai ancora cosa stai stampando?»","«La tua voce è chiara. Il molo è tuo.»","«Le tue parole si sono perse tra le onde. Torna.»","Conchiglia della Sirena"),
[
{h:"Che cos'è Python",say:"Benvenuto nel Regno Azzurro. Sono Brina, e qui l'acqua scorre come il codice: una riga dopo l'altra.",p:["<b>Python</b> è un linguaggio di programmazione: scrivi istruzioni e il computer le esegue <b>dall'alto in basso</b>, una riga alla volta.","Nel mondo dei dati è ovunque: pulire file, chiamare servizi web, analizzare tabelle, elaborare miliardi di righe. Tutto parte dalle basi di questa isola."]},
{h:"print: far parlare il programma",say:"La prima magia: far uscire un messaggio.",p:["<code>print(...)</code> scrive sullo schermo quello che metti tra le parentesi. Il testo va tra virgolette, doppie o singole.","Puoi stampare più cose separate da virgole: Python le unisce con uno spazio."],code:'print("Ciao, Regno Azzurro!")\nprint("Piano", 1)',out:"Ciao, Regno Azzurro!\nPiano 1"},
{h:"Le variabili",say:"Ogni valore merita un nome.",p:["Una <b>variabile</b> è un nome che punta a un valore. Si crea con <code>=</code>: a sinistra il nome, a destra il valore.","Il nome si sceglie liberamente: lettere, numeri e trattino basso, senza spazi e senza cominciare con un numero. Per convenzione si scrive in minuscolo, come <code>order_count</code>.","Una variabile si può riassegnare: da quel momento vale il valore nuovo."],code:'city = "Roma"\norders = 3\nprint(city, orders)\norders = 5\nprint(orders)',out:"Roma 3\n5"},
{h:"I commenti",say:"Le note a margine sono per gli umani, non per la macchina.",p:["Tutto ciò che segue <code>#</code> su una riga è un <b>commento</b>: Python lo ignora. Serve a spiegare il perché di un pezzo di codice."],code:'# totale degli ordini di oggi\ntotal = 120  # in euro\nprint(total)',out:"120"},
{h:"Maiuscole e ordine contano",say:"Python è preciso come il ghiaccio.",p:["<code>Total</code> e <code>total</code> sono <b>due variabili diverse</b>: Python distingue maiuscole e minuscole.","Una variabile si può usare solo <b>dopo</b> averla creata. Se scrivi <code>print(price)</code> prima di <code>price = 10</code>, ottieni un errore <code>NameError</code>."]},
{h:"Errori tipici",say:"Anche le onde più calme nascondono scogli.",p:["<b>Virgolette dimenticate</b>: <code>print(Ciao)</code> cerca una variabile chiamata Ciao, non il testo.","<b>Spazi nel nome</b>: <code>order count = 3</code> dà errore.","<b>Usare una variabile prima di crearla</b>: <code>NameError</code>.","<b>Confondere = con un confronto</b>: <code>=</code> assegna un valore, non controlla se due cose sono uguali (lo vedrai più avanti)."]}
],[
{z:1,t:"mc",q:"Che cosa fa print(\"Ciao\")?",o:["Scrive Ciao sullo schermo","Crea una variabile Ciao","Salva Ciao in un file","Niente"],a:0,x:"print mostra il valore tra parentesi."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'x = 7\nprint(x)',o:["7","x","print(x)","Errore"],a:0,x:"Si stampa il valore a cui punta il nome x."},
{z:1,t:"mc",q:"Quale nome di variabile è valido?",o:["order_count","order count","2orders","order-count"],a:0,x:"Niente spazi, niente trattini, non si inizia con un numero."},
{z:1,t:"mc",q:"Che cosa fa il simbolo # ?",o:["Inizia un commento, che Python ignora","Crea un numero","Stampa la riga","Divide due numeri"],a:0,x:"Il resto della riga è solo una nota."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print("Piano", 3)',o:["Piano 3","Piano3","\"Piano\", 3","Errore"],a:0,x:"Più valori separati da virgola vengono stampati con uno spazio in mezzo."},
{z:2,t:"fl",q:"Stampa il testo Benvenuto",c:'___("Benvenuto")',o:["print","echo","write","show"],a:0,x:"In Python si usa print."},
{z:2,t:"bk",q:"Componi l'istruzione: crea la variabile city con il valore \"Napoli\"",w:["city","=",'"Napoli"'],z2:["==","Napoli"],x:"Nome, uguale, valore. Il testo va tra virgolette."},
{z:2,t:"fl",q:"Completa: crea la variabile e stampala",c:'price = 12\nprint(___)',o:["price","\"price\"","12price","Price"],a:0,x:"Senza virgolette: è il nome della variabile."},
{z:2,t:"bk",q:"Componi la riga con un commento alla fine",w:["total = 40","# euro"],z2:["// euro","-- euro"],x:"In Python i commenti cominciano con #."},
{z:2,t:"or",q:"Metti in ordine le righe per stampare 9",w:["orders = 4","orders = 9","print(orders)"],x:"Le righe si eseguono dall'alto: l'ultima assegnazione prima di print vince."},
{z:3,t:"mc",q:"Trova l'errore",c:'print(Ciao)',o:["Mancano le virgolette: Python cerca una variabile Ciao","print va scritto in maiuscolo","Manca il punto e virgola","Non ci sono errori"],a:0,x:"Il testo va tra virgolette: print(\"Ciao\")."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'a = 3\nb = a\na = 10\nprint(b)',o:["3","10","a","Errore"],a:0,x:"b ha preso il valore 3 quando è stata creata; cambiare a dopo non la modifica."},
{z:3,t:"mc",q:"Che cosa succede?",c:'print(price)\nprice = 10',o:["NameError: price non esiste ancora","Stampa 10","Stampa 0","Stampa price"],a:0,x:"Le righe si eseguono in ordine: alla prima riga price non è ancora stata creata."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'Total = 5\ntotal = 8\nprint(Total)',o:["5","8","13","Errore"],a:0,x:"Total e total sono due variabili diverse."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'city = "Roma"\nprint("city")',o:["city","Roma","\"Roma\"","Errore"],a:0,x:"Con le virgolette stampi il testo city, non la variabile."}
],[
{t:"fl",q:"Completa",c:'name = "Anna"\n___(name)',o:["print","say","echo","out"],a:0,x:"print."},
{t:"mc",q:"Che cosa stampa?",c:'n = 2\nn = 5\nprint(n)',o:["5","2","7","Errore"],a:0,x:"Vale l'ultima assegnazione."},
{t:"mc",q:"Con quale simbolo si crea una variabile?",m:1,o:["=","==",":","->"],a:0,x:"nome = valore."},
{t:"mc",q:"Python esegue le righe…",o:["Dall'alto in basso, una alla volta","Tutte insieme","Dal basso in alto","In ordine alfabetico"],a:0,x:"Per questo l'ordine conta."},
{t:"bk",q:"Componi: stampa il valore della variabile total",w:["print(","total",")"],z2:['"total"',"print"],x:"print(total)."},
{t:"mc",q:"Che cosa stampa?",c:'# print("A")\nprint("B")',o:["B","A","A e B","Niente"],a:0,x:"La prima riga è un commento."},
{t:"mc",q:"Quale nome di variabile segue la convenzione Python?",o:["order_count","OrderCount","ORDERCOUNT","orderCount"],a:0,x:"Minuscolo con trattino basso."}
],[
{t:"mc",q:"Che cosa stampa?",c:'x = 1\ny = x\nx = 2\nprint(x, y)',o:["2 1","2 2","1 1","1 2"],a:0,x:"y conserva il valore che x aveva quando è stata assegnata."},
{t:"mc",q:"Trova l'errore",c:'order count = 3\nprint(order count)',o:["Gli spazi non sono ammessi nei nomi","print vuole le virgolette","3 va tra virgolette","Non ci sono errori"],a:0,x:"Si scrive order_count."},
{t:"or",q:"Metti in ordine per stampare Roma 2",w:['city = "Roma"',"visits = 1","visits = 2","print(city, visits)"],x:"Prima si creano i valori, poi si stampano."},
{t:"mc",q:"Che cosa stampa?",c:'msg = "Ciao"\nmsg = "Addio"\nprint("msg", msg)',o:["msg Addio","Ciao Addio","msg msg","Addio Addio"],a:0,x:"Il primo è un testo, il secondo la variabile."},
{t:"mc",q:"Che cosa stampa?",c:'print("A", "B", "C")',o:["A B C","ABC","A,B,C","\"A\" \"B\" \"C\""],a:0,x:"Separati da uno spazio."},
{t:"mc",q:"Che cosa succede?",c:'Price = 10\nprint(price)',o:["NameError: price non esiste","Stampa 10","Stampa Price","Stampa 0"],a:0,x:"Maiuscole e minuscole contano."},
{t:"mc",q:"Perché scrivere commenti nel codice?",o:["Per spiegare il perché di un pezzo di codice a chi lo legge","Per renderlo più veloce","Perché Python li esegue","Per creare variabili"],a:0,x:"Python li ignora: sono per le persone."}
]);

/* ---------- Piano 2 · Contafondo · numeri e operatori ---------- */
const Q2=mkFloor(2,"Contafondo","Numeri e operatori",BRINA,
"Un porto di pescatori che contano reti e pesci tutto il giorno. Qui si impara a fare i conti con Python.",
mkBoss("Il Granchio dei Resti","pboss2","«Divido tutto in parti uguali… e quello che avanza lo tengo io!»","«Ora divido più in fretta! Sai ancora quanto avanza?»","«Hai contato fino all'ultima conchiglia. Passa.»","«I tuoi conti fanno acqua. Torna.»","Chela del Granchio"),
[
{h:"Interi e decimali",say:"Al Contafondo ogni pesce si conta.",p:["Python ha due tipi di numeri principali: gli <b>interi</b> (<code>int</code>), come <code>42</code>, e i <b>decimali</b> (<code>float</code>), come <code>3.5</code>. Il separatore decimale è il <b>punto</b>, mai la virgola.","Nei dati capita sempre: quantità intere, prezzi decimali."],code:'quantity = 3\nprice = 2.5\nprint(quantity * price)',out:"7.5"},
{h:"Gli operatori",say:"Gli attrezzi del pescatore.",p:["<code>+</code> somma, <code>-</code> sottrae, <code>*</code> moltiplica, <code>/</code> divide e restituisce <b>sempre un decimale</b>.","<code>//</code> è la divisione intera (scarta i decimali), <code>%</code> dà il <b>resto</b>, <code>**</code> è la potenza."],code:'print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)',out:"3.5\n3\n1\n8"},
{h:"Precedenza e parentesi",say:"Prima le reti grandi, poi le piccole.",p:["Come in matematica: prima <code>**</code>, poi <code>*</code> <code>/</code> <code>//</code> <code>%</code>, infine <code>+</code> e <code>-</code>. Le <b>parentesi</b> cambiano l'ordine."],code:'print(2 + 3 * 4)\nprint((2 + 3) * 4)',out:"14\n20"},
{h:"Aggiornare una variabile",say:"Il secchio si riempie un pesce alla volta.",p:["Per aumentare una variabile si scrive <code>total = total + 5</code>, oppure in forma breve <code>total += 5</code>. Esistono anche <code>-=</code>, <code>*=</code> e <code>/=</code>.","È lo schema dei contatori, che userai ovunque: righe lette, errori trovati, importi sommati."],code:'total = 10\ntotal += 5\ntotal -= 3\nprint(total)',out:"12"},
{h:"Dove servono % e //",say:"Il resto non è mai uno scarto.",p:["<code>% 2</code> dice se un numero è pari (resto 0) o dispari (resto 1).","<code>//</code> e <code>%</code> insieme convertono unità: 135 minuti sono <code>135 // 60</code> ore e <code>135 % 60</code> minuti."],code:'minutes = 135\nprint(minutes // 60, minutes % 60)',out:"2 15"},
{h:"Errori tipici",say:"Il Granchio si nutre di distrazioni.",p:["<b>Virgola al posto del punto</b>: <code>2,5</code> non è due e mezzo.","<b>Aspettarsi un intero da /</b>: <code>10 / 2</code> dà <code>5.0</code>.","<b>Dimenticare le parentesi</b>: <code>a + b / 2</code> non è la media di a e b.","<b>Dividere per zero</b>: <code>ZeroDivisionError</code>."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(10 / 2)',o:["5.0","5","2","Errore"],a:0,x:"La divisione con / restituisce sempre un decimale."},
{z:1,t:"mc",q:"Quale operatore dà il resto di una divisione?",m:1,o:["%","//","/","**"],a:0,x:"7 % 2 vale 1."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(2 ** 4)',o:["16","8","6","24"],a:0,x:"Potenza: 2×2×2×2."},
{z:1,t:"mc",q:"Come si scrive due e mezzo in Python?",m:1,o:["2.5","2,5","2½","2:5"],a:0,x:"Il separatore decimale è il punto."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(9 // 4)',o:["2","2.25","1","3"],a:0,x:"Divisione intera: la parte decimale viene scartata."},
{z:2,t:"fl",q:"Aggiungi 5 al totale",c:'total = 10\ntotal ___ 5',o:["+=","=+","==","++"],a:0,x:"total += 5 equivale a total = total + 5."},
{z:2,t:"fl",q:"La media di a e b",c:'a = 4\nb = 8\nprint(___)',o:["(a + b) / 2","a + b / 2","a + (b / 2)","a + b // 2"],a:0,x:"Servono le parentesi: prima la somma, poi la divisione."},
{z:2,t:"bk",q:"Componi: le ore intere contenute in 200 minuti",w:["print(","200","//","60",")"],z2:["%","/"],x:"200 // 60 vale 3."},
{z:2,t:"fl",q:"Pari o dispari: il resto della divisione per 2",c:'n = 17\nprint(n ___ 2)',o:["%","//","/","**"],a:0,x:"17 % 2 vale 1: dispari."},
{z:2,t:"or",q:"Metti in ordine per stampare 18",w:["price = 6","qty = 3","total = price * qty","print(total)"],x:"6 × 3."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(2 + 3 * 4 - 1)',o:["13","19","15","9"],a:0,x:"Prima 3 × 4 = 12, poi 2 + 12 - 1."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'x = 5\nx *= 2\nx -= 3\nprint(x)',o:["7","10","2","13"],a:0,x:"5 × 2 = 10, meno 3."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'seconds = 3725\nprint(seconds // 3600, seconds % 3600 // 60)',o:["1 2","1 62","2 1","1 5"],a:0,x:"3725 secondi: 1 ora (3600) e restano 125 secondi, cioè 2 minuti."},
{z:3,t:"mc",q:"Trova l'errore",c:'avg = 10 + 20 / 2\nprint(avg)',o:["Mancano le parentesi: stampa 20.0 invece di 15.0","/ va scritto //","avg è un nome non valido","Non ci sono errori"],a:0,x:"Per la media: (10 + 20) / 2."},
{z:3,t:"mc",q:"Che cosa succede?",c:'print(5 / 0)',o:["ZeroDivisionError","Stampa 0","Stampa infinito","Stampa 5"],a:0,x:"Dividere per zero è un errore."}
],[
{t:"mc",q:"Che cosa stampa?",c:'print(7 % 3)',o:["1","2","2.33","0"],a:0,x:"7 = 3 × 2 + 1."},
{t:"fl",q:"Moltiplica la quantità per il prezzo",c:'print(qty ___ price)',o:["*","x","·","**"],a:0,x:"In Python si moltiplica con *."},
{t:"mc",q:"Che cosa stampa?",c:'print((1 + 2) * 3)',o:["9","7","6","12"],a:0,x:"Prima la parentesi."},
{t:"mc",q:"Che cosa stampa?",c:'n = 3\nn += 4\nprint(n)',o:["7","4","34","3"],a:0,x:"3 + 4."},
{t:"bk",q:"Componi: il quadrato di 9",w:["print(","9","**","2",")"],z2:["*2","^"],x:"9 ** 2 vale 81."},
{t:"mc",q:"Che cosa stampa?",c:'print(8 / 4)',o:["2.0","2","0.5","Errore"],a:0,x:"/ dà sempre un decimale."},
{t:"mc",q:"Quale operatore scarta i decimali della divisione?",m:1,o:["//","/","%","**"],a:0,x:"La divisione intera."}
],[
{t:"mc",q:"Che cosa stampa?",c:'print(10 - 2 ** 3 // 3)',o:["8","2","6","0"],a:0,x:"2 ** 3 = 8, 8 // 3 = 2, 10 - 2 = 8."},
{t:"mc",q:"Che cosa stampa?",c:'total = 0\ntotal += 5\ntotal += 5\ntotal *= 3\nprint(total)',o:["30","15","25","10"],a:0,x:"(0 + 5 + 5) × 3."},
{t:"or",q:"Metti in ordine per stampare 2 30",w:["minutes = 150","hours = minutes // 60","rest = minutes % 60","print(hours, rest)"],x:"150 minuti sono 2 ore e 30 minuti."},
{t:"mc",q:"Trova l'errore",c:'price = 2,5\nprint(price * 2)',o:["2,5 non è un decimale: va scritto 2.5","* va scritto x","price è un nome riservato","Non ci sono errori"],a:0,x:"Il separatore decimale è il punto."},
{t:"mc",q:"Che cosa stampa?",c:'print(17 // 5, 17 % 5)',o:["3 2","3.4 2","2 3","3 0"],a:0,x:"17 = 5 × 3 + 2."},
{t:"mc",q:"Vuoi sapere se n è divisibile per 3. Quale espressione vale 0 quando lo è?",m:1,o:["n % 3","n // 3","n / 3","n ** 3"],a:0,x:"Il resto è 0 quando la divisione è esatta."},
{t:"mc",q:"Che cosa stampa?",c:'a = 7\nb = 2\nprint(a / b, a // b)',o:["3.5 3","3 3","3.5 3.5","3.5 1"],a:0,x:"/ decimale, // intera."}
]);

/* ---------- Piano 3 · Filanera · stringhe ---------- */
const Q3=mkFloor(3,"Filanera","Le stringhe",BRINA,
"Un villaggio dove si intrecciano reti di parole, lettera dopo lettera. Qui si impara a lavorare con il testo.",
mkBoss("La Murena delle Parole","pboss3","«Mi infilo tra le lettere e le mescolo. Sai ancora contarle?»","«Mi avvolgo attorno a ogni parola! Tagliala, se ci riesci!»","«Hai sciolto ogni nodo di lettere. Passa.»","«Ti sei impigliato nelle parole. Torna.»","Squama della Murena"),
[
{h:"Che cos'è una stringa",say:"A Filanera le parole sono reti.",p:["Una <b>stringa</b> (<code>str</code>) è un testo: una sequenza di caratteri tra virgolette doppie o singole. <code>\"Roma\"</code> e <code>'Roma'</code> sono la stessa stringa.","Nei dati il testo è ovunque: nomi, città, codici, email. Saperlo maneggiare è fondamentale."]},
{h:"Unire e ripetere",say:"Due fili diventano uno.",p:["<code>+</code> tra due stringhe le <b>unisce</b>; <code>*</code> per un intero le <b>ripete</b>.","Attenzione: non puoi sommare una stringa e un numero. <code>\"Piano \" + 3</code> dà errore; vedrai al piano 5 come convertire."],code:'name = "Anna"\nprint("Ciao " + name)\nprint("=" * 5)',out:"Ciao Anna\n====="},
{h:"Lunghezza e posizioni",say:"Ogni lettera ha il suo posto nella rete.",p:["<code>len(s)</code> restituisce il numero di caratteri.","Ogni carattere ha una <b>posizione</b> (indice) che parte da <b>0</b>: <code>s[0]</code> è il primo. Gli indici negativi contano dalla fine: <code>s[-1]</code> è l'ultimo."],code:'code = "IT-RM-001"\nprint(len(code))\nprint(code[0], code[-1])',out:"9\nI 1"},
{h:"Le fette (slicing)",say:"Taglia solo il pezzo di rete che ti serve.",p:["<code>s[inizio:fine]</code> prende i caratteri dalla posizione <b>inizio inclusa</b> alla posizione <b>fine esclusa</b>.","Se ometti l'inizio parte da 0; se ometti la fine arriva in fondo. <code>s[-3:]</code> sono gli ultimi tre caratteri."],code:'code = "IT-RM-001"\nprint(code[0:2])\nprint(code[3:5])\nprint(code[-3:])',out:"IT\nRM\n001"},
{h:"Le stringhe non si modificano",say:"Una rete intrecciata non si cambia: se ne fa una nuova.",p:["Le stringhe sono <b>immutabili</b>: <code>s[0] = \"X\"</code> dà errore. Per cambiare un testo si crea una stringa nuova, per esempio unendo pezzi: <code>\"X\" + s[1:]</code>."]},
{h:"Errori tipici",say:"La Murena aspetta chi conta male.",p:["<b>Contare da 1</b>: il primo carattere è <code>s[0]</code>.","<b>Fine inclusa</b>: <code>s[0:2]</code> prende due caratteri, le posizioni 0 e 1.","<b>Indice fuori dalla stringa</b>: <code>\"abc\"[5]</code> dà <code>IndexError</code>.","<b>Sommare testo e numero</b>: <code>TypeError</code>."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(len("Python"))',o:["6","5","7","Errore"],a:0,x:"P-y-t-h-o-n: sei caratteri."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'s = "Roma"\nprint(s[0])',o:["R","o","Roma","Errore"],a:0,x:"Gli indici partono da 0."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'s = "Roma"\nprint(s[-1])',o:["a","R","m","Errore"],a:0,x:"-1 è l'ultimo carattere."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print("ab" + "cd")',o:["abcd","ab cd","ab+cd","Errore"],a:0,x:"+ unisce le stringhe senza spazi."},
{z:1,t:"mc",q:"Le stringhe in Python si possono modificare carattere per carattere?",o:["No, sono immutabili","Sì, con s[0] = \"X\"","Solo se sono corte","Solo le maiuscole"],a:0,x:"Si crea una stringa nuova."},
{z:2,t:"fl",q:"Il numero di caratteri di name",c:'print(___(name))',o:["len","size","count","length"],a:0,x:"len restituisce la lunghezza."},
{z:2,t:"fl",q:"I primi due caratteri del codice",c:'code = "IT-RM-001"\nprint(code[___])',o:["0:2","1:2","0:1","1:3"],a:0,x:"Dalla posizione 0 alla 2 esclusa."},
{z:2,t:"bk",q:"Componi: stampa gli ultimi 3 caratteri di code",w:["print(","code","[-3:]",")"],z2:["[3:]","[-3]"],x:"code[-3:] prende gli ultimi tre."},
{z:2,t:"fl",q:"Una riga di 10 trattini",c:'print("-" ___ 10)',o:["*","+","**","x"],a:0,x:"Stringa per intero la ripete."},
{z:2,t:"bk",q:"Componi: saluta la variabile name",w:["print(",'"Ciao "',"+","name",")"],z2:['"name"',"-"],x:"Unione con +."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'s = "IT-MI-002"\nprint(s[3:5])',o:["MI","-M","I-","MI-"],a:0,x:"Posizioni 3 e 4."},
{z:3,t:"mc",q:"Che cosa succede?",c:'print("Piano " + 3)',o:["TypeError: non si somma testo e numero","Stampa Piano 3","Stampa Piano3","Stampa 3"],a:0,x:"Servirà convertire il numero in testo (piano 5)."},
{z:3,t:"mc",q:"Che cosa succede?",c:'s = "abc"\nprint(s[3])',o:["IndexError: la posizione 3 non esiste","Stampa c","Stampa una stringa vuota","Stampa abc"],a:0,x:"Le posizioni valide sono 0, 1 e 2."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'s = "Python"\nprint(s[:3] + s[-1])',o:["Pytn","Pyto","Pythn","Pyn"],a:0,x:"Pyt più l'ultimo carattere n."},
{z:3,t:"mc",q:"Trova l'errore",c:'s = "roma"\ns[0] = "R"\nprint(s)',o:["Le stringhe non si modificano: va creata una stringa nuova","R va tra apici singoli","s[0] non esiste","Non ci sono errori"],a:0,x:"Si scrive per esempio s = \"R\" + s[1:]."}
],[
{t:"fl",q:"Il primo carattere",c:'print(s[___])',o:["0","1","-0","first"],a:0,x:"Si parte da 0."},
{t:"mc",q:"Che cosa stampa?",c:'print("ha" * 3)',o:["hahaha","ha3","ha ha ha","Errore"],a:0,x:"Ripetizione."},
{t:"mc",q:"Che cosa stampa?",c:'print(len("a b"))',o:["3","2","1","Errore"],a:0,x:"Anche lo spazio è un carattere."},
{t:"mc",q:"Che cosa stampa?",c:'s = "Napoli"\nprint(s[2:])',o:["poli","apoli","Na","pol"],a:0,x:"Dalla posizione 2 fino in fondo."},
{t:"bk",q:"Componi: stampa l'ultimo carattere di s",w:["print(","s[-1]",")"],z2:["s[1]","s[len]"],x:"-1 è l'ultimo."},
{t:"mc",q:"Che cosa stampa?",c:'a = "Data"\nb = "Leveling"\nprint(a + b)',o:["DataLeveling","Data Leveling","a + b","Errore"],a:0,x:"Nessuno spazio aggiunto."},
{t:"mc",q:"In s[1:4], quali posizioni si prendono?",o:["1, 2 e 3","1, 2, 3 e 4","2, 3 e 4","Solo 1 e 4"],a:0,x:"La fine è esclusa."}
],[
{t:"mc",q:"Che cosa stampa?",c:'s = "2026-03-15"\nprint(s[5:7])',o:["03","15","-0","3-"],a:0,x:"Le posizioni 5 e 6 contengono il mese."},
{t:"mc",q:"Che cosa stampa?",c:'s = "abcdef"\nprint(s[1:-1])',o:["bcde","bcdef","abcde","cde"],a:0,x:"Dal secondo al penultimo."},
{t:"or",q:"Metti in ordine per stampare R-Roma",w:['city = "Roma"',"first = city[0]",'label = first + "-" + city',"print(label)"],x:"Si costruisce una stringa nuova unendo pezzi."},
{t:"mc",q:"Che cosa stampa?",c:'s = "Python"\nprint(len(s[2:]))',o:["4","2","6","3"],a:0,x:"s[2:] è thon: quattro caratteri."},
{t:"mc",q:"Trova l'errore",c:'name = "Anna"\nprint(name[4])',o:["IndexError: Anna ha posizioni da 0 a 3","4 va tra virgolette","name va in maiuscolo","Non ci sono errori"],a:0,x:"len è 4, ma l'ultimo indice è 3."},
{t:"mc",q:"Vuoi la stringa s senza il primo carattere. Quale espressione?",m:1,o:["s[1:]","s[:1]","s[0:]","s[-1:]"],a:0,x:"Dalla posizione 1 in poi."},
{t:"mc",q:"Che cosa stampa?",c:'s = "ciao"\nprint(s[0] * 2 + s[-1])',o:["cco","cio","ccao","co"],a:0,x:"cc più o."}
]);

/* ---------- Piano 4 · Specchiavalle · f-string e metodi delle stringhe ---------- */
const Q4=mkFloor(4,"Specchiavalle","f-string e metodi delle stringhe",BRINA,
"Un lago così limpido che ogni parola si riflette due volte. Qui si impara a formattare e ripulire il testo.",
mkBoss("Il Polpo dei Mille Formati","pboss4","«Con otto tentacoli scrivo ogni parola in otto modi diversi. Sai riconoscerli tutti?»","«Inchiostro ovunque! Ripulisci il testo, se ne sei capace!»","«Hai messo in ordine ogni parola. Passa.»","«Sei sommerso dall'inchiostro. Torna.»","Inchiostro del Polpo"),
[
{h:"Le f-string",say:"Allo Specchiavalle le parole si compongono come riflessi.",p:["Una <b>f-string</b> è una stringa con una <code>f</code> davanti: tutto ciò che scrivi tra <b>graffe</b> <code>{}</code> viene calcolato e inserito nel testo.","È il modo più chiaro per costruire messaggi con numeri e variabili, senza convertire niente a mano."],code:'name = "Anna"\norders = 3\nprint(f"{name} ha {orders} ordini")\nprint(f"Totale: {orders * 2}")',out:"Anna ha 3 ordini\nTotale: 6"},
{h:"Formattare i numeri",say:"Ogni riflesso ha la sua forma.",p:["Dopo il valore puoi indicare un <b>formato</b> con i due punti. <code>{x:.2f}</code> mostra il numero con 2 decimali, <code>{x:,}</code> aggiunge il separatore delle migliaia."],code:'price = 3.14159\nprint(f"{price:.2f}")\nprint(f"{1250000:,}")',out:"3.14\n1,250,000"},
{h:"I metodi delle stringhe",say:"Ogni stringa porta con sé i suoi attrezzi.",p:["Un <b>metodo</b> si chiama con il punto: <code>testo.metodo()</code>. Restituisce una <b>stringa nuova</b>, quella originale non cambia.","<code>.upper()</code> e <code>.lower()</code> cambiano maiuscole e minuscole; <code>.strip()</code> toglie gli spazi all'inizio e alla fine; <code>.replace(a, b)</code> sostituisce."],code:'raw = "  Anna Rossi  "\nprint(raw.strip().upper())\nprint("IT-RM-001".replace("-", ""))',out:"ANNA ROSSI\nITRM001"},
{h:"Spezzare e ricomporre",say:"Una rete si scioglie e si rifà.",p:["<code>.split(sep)</code> divide una stringa in pezzi usando il separatore e restituisce una <b>lista</b>: i pezzi in fila, tra parentesi quadre. Le liste le studierai all'isola III; per ora ti basta sapere che, come per le stringhe, <code>parts[0]</code> è il primo pezzo, <code>parts[1]</code> il secondo e così via.","<code>sep.join(pezzi)</code> fa il contrario: unisce i pezzi mettendo il separatore in mezzo."],code:'line = "Roma;Milano;Napoli"\nparts = line.split(";")\nprint(parts)\nprint(" | ".join(parts))',out:"['Roma', 'Milano', 'Napoli']\nRoma | Milano | Napoli"},
{h:"Cercare nel testo",say:"Guarda bene dentro il riflesso.",p:["<code>.count(x)</code> conta quante volte compare x; <code>.find(x)</code> dà la posizione della prima occorrenza, o -1 se non c'è."],code:'email = "anna@mail.it"\nprint(email.find("@"))\nprint(email.count("a"))',out:"4\n3"},
{h:"Errori tipici",say:"Il Polpo confonde i distratti.",p:["<b>f dimenticata</b>: <code>\"Ciao {name}\"</code> stampa le graffe così come sono.","<b>Pensare che il metodo modifichi la stringa</b>: <code>s.upper()</code> da solo non cambia s; serve <code>s = s.upper()</code>.","<b>Parentesi dimenticate</b>: <code>s.upper</code> senza () non esegue il metodo.","<b>Separatore sbagliato in split</b>: se il file usa ; e tu dividi con , ottieni un pezzo solo."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'n = 5\nprint(f"Piano {n}")',o:["Piano 5","Piano {n}","Piano n","Errore"],a:0,x:"Nelle f-string le graffe vengono sostituite dal valore."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print("roma".upper())',o:["ROMA","Roma","roma","Errore"],a:0,x:"upper mette tutto in maiuscolo."},
{z:1,t:"mc",q:"Che cosa fa .strip()?",o:["Toglie gli spazi all'inizio e alla fine","Toglie tutti gli spazi","Divide la stringa","Mette in minuscolo"],a:0,x:"Gli spazi interni restano."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(f"{2.5678:.2f}")',o:["2.57","2.56","2.5678","2.6"],a:0,x:"Due decimali, con arrotondamento."},
{z:1,t:"mc",q:"Che cosa restituisce .split()?",o:["Una lista di pezzi","Una stringa più corta","Un numero","Niente"],a:0,x:"I pezzi tra parentesi quadre."},
{z:2,t:"fl",q:"Inserisci il nome nel messaggio",c:'name = "Bruno"\nprint(___"Ciao {name}")',o:["f","s","%","$"],a:0,x:"La f davanti alle virgolette."},
{z:2,t:"fl",q:"Togli gli spazi ai lati",c:'raw = "  Roma "\nprint(raw.___())',o:["strip","trim","clean","cut"],a:0,x:"In Python si chiama strip."},
{z:2,t:"bk",q:"Componi: dividi la riga usando la virgola",w:["parts","=","line.split(",'","',")"],z2:['";"',"line.join("],x:"line.split(\",\")."},
{z:2,t:"fl",q:"Mostra il prezzo con due decimali",c:'print(f"{price:___}")',o:[".2f","2.f","2d",".2"],a:0,x:"Il formato .2f."},
{z:2,t:"bk",q:"Componi: unisci i pezzi con un trattino",w:['"-"',".join(","parts",")"],z2:["parts.join(",".split("],x:"Il separatore viene prima di .join."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'s = "anna"\ns.upper()\nprint(s)',o:["anna","ANNA","Anna","Errore"],a:0,x:"upper restituisce una stringa nuova, ma non è stata salvata."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'name = "Carla"\nprint("Ciao {name}")',o:["Ciao {name}","Ciao Carla","Ciao name","Errore"],a:0,x:"Manca la f davanti alle virgolette."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print("a,b;c".split(","))',o:["['a', 'b;c']","['a', 'b', 'c']","['a,b;c']","a b;c"],a:0,x:"Si divide solo sulla virgola."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'email = "bruno.verdi@mail.it"\nprint(email[:email.find("@")])',o:["bruno.verdi","bruno","mail.it","@mail.it"],a:0,x:"find trova la @ e la fetta prende tutto prima."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'s = "  Data Leveling "\nprint(len(s.strip()))',o:["13","16","12","15"],a:0,x:"Data Leveling: 13 caratteri, spazio interno compreso."}
],[
{t:"fl",q:"Metti in minuscolo",c:'print("ROMA".___())',o:["lower","down","small","min"],a:0,x:"lower."},
{t:"mc",q:"Che cosa stampa?",c:'print("a-b-c".replace("-", "/"))',o:["a/b/c","a-b-c","abc","a/b-c"],a:0,x:"replace sostituisce tutte le occorrenze."},
{t:"mc",q:"Che cosa stampa?",c:'x = 4\nprint(f"{x} al quadrato fa {x ** 2}")',o:["4 al quadrato fa 16","x al quadrato fa x ** 2","4 al quadrato fa 8","Errore"],a:0,x:"Nelle graffe si può scrivere un'espressione."},
{t:"mc",q:"Che cosa stampa?",c:'print("banana".count("a"))',o:["3","2","1","6"],a:0,x:"Tre a."},
{t:"bk",q:"Componi: il nome ripulito e in maiuscolo",w:["name",".strip()",".upper()"],z2:[".trim()","upper"],x:"I metodi si possono concatenare."},
{t:"mc",q:"Che cosa restituisce \"abc\".find(\"z\")?",o:["-1","0","Una stringa vuota","Errore"],a:0,x:"-1 quando il testo non c'è."},
{t:"mc",q:"Che cosa stampa?",c:'print(f"{1500000:,}")',o:["1,500,000","1.500.000","1500000","1,5M"],a:0,x:"Il formato , aggiunge le virgole delle migliaia."}
],[
{t:"mc",q:"Che cosa stampa?",c:'line = "Anna;Roma;34"\nparts = line.split(";")\nprint(parts[1])',o:["Roma","Anna","34","['Roma']"],a:0,x:"Il secondo pezzo ha indice 1."},
{t:"mc",q:"Trova l'errore",c:'city = " roma "\ncity.strip()\nprint(city.upper())',o:["strip non è stato salvato: stampa ' ROMA '","upper va prima di strip","strip vuole un argomento","Non ci sono errori"],a:0,x:"Serve city = city.strip()."},
{t:"or",q:"Metti in ordine per stampare ANNA ROSSI",w:['raw = "  anna rossi "',"clean = raw.strip()","label = clean.upper()","print(label)"],x:"Prima si pulisce, poi si trasforma."},
{t:"mc",q:"Che cosa stampa?",c:'parts = ["2026", "03", "15"]\nprint("/".join(parts))',o:["2026/03/15","2026-03-15","['2026/03/15']","20260315"],a:0,x:"join mette il separatore tra i pezzi."},
{t:"mc",q:"Che cosa stampa?",c:'total = 1234.5\nprint(f"Totale: {total:,.2f} €")',o:["Totale: 1,234.50 €","Totale: 1234.5 €","Totale: 1.234,50 €","Totale: {total} €"],a:0,x:"Migliaia con la virgola e due decimali."},
{t:"mc",q:"Vuoi il dominio di un'email (dopo la @). Quale espressione?",m:1,o:["email.split(\"@\")[1]","email.split(\"@\")[0]","email.find(\"@\")","email.replace(\"@\", \"\")"],a:0,x:"Il secondo pezzo dopo la divisione."},
{t:"mc",q:"Che cosa stampa?",c:'code = "it-rm-001"\nprint(code.upper().replace("-", "")[:4])',o:["ITRM","itrm","IT-R","ITRM001"],a:0,x:"ITRM001 e poi i primi quattro caratteri."}
]);

/* ---------- Piano 5 · Disgelo · booleani, confronti e conversioni ---------- */
const Q5=mkFloor(5,"Disgelo","Booleani, confronti e conversioni",BRINA,
"Il punto dove il ghiaccio diventa acqua e ogni cosa cambia forma. Qui si impara il vero e il falso, e come trasformare un tipo in un altro.",
mkBoss("Il Guardiano del Disgelo","pboss5","«Ghiaccio o acqua? Vero o falso? Ogni cosa cambia forma davanti a me.»","«Il disgelo accelera! Riconosci ancora i tipi?»","«Hai visto la vera forma di ogni valore. L'isola è tua.»","«Ti sei sciolto nel dubbio. Torna.»","Cristallo del Disgelo"),
[
{h:"Vero e falso",say:"Al Disgelo ogni domanda ha solo due risposte.",p:["Il tipo <b>bool</b> ha solo due valori: <code>True</code> e <code>False</code> (con la maiuscola).","I <b>confronti</b> restituiscono un bool: <code>==</code> uguale, <code>!=</code> diverso, <code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code>. Non confondere <code>==</code> (confronto) con <code>=</code> (assegnazione)."],code:'age = 34\nprint(age >= 18)\nprint(age == 30)',out:"True\nFalse"},
{h:"and, or, not",say:"Due condizioni possono unirsi o escludersi.",p:["<code>and</code> è vero se <b>entrambe</b> le condizioni sono vere; <code>or</code> se <b>almeno una</b> lo è; <code>not</code> inverte.","Il confronto si può anche concatenare: <code>18 &lt;= age &lt;= 65</code>."],code:'age = 34\ncity = "Roma"\nprint(age > 30 and city == "Roma")\nprint(not age > 30)\nprint(18 <= age <= 65)',out:"True\nFalse\nTrue"},
{h:"Il tipo di un valore",say:"Prima di trasformare, guarda che cosa hai in mano.",p:["<code>type(x)</code> dice di che tipo è un valore: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>.","È importante perché i dati che arrivano da file e servizi web sono spesso <b>testo</b>, anche quando sembrano numeri."],code:'print(type(42))\nprint(type("42"))',out:"<class 'int'>\n<class 'str'>"},
{h:"Le conversioni",say:"Il ghiaccio diventa acqua, il testo diventa numero.",p:["<code>int(x)</code>, <code>float(x)</code>, <code>str(x)</code> e <code>bool(x)</code> convertono un valore nel tipo indicato.","<code>int(\"42\")</code> funziona, <code>int(\"4.5\")</code> e <code>int(\"n/d\")</code> danno <code>ValueError</code>. <code>int(4.9)</code> tronca a 4."],code:'qty = "3"\nprice = "2.5"\nprint(int(qty) * float(price))\nprint("Piano " + str(5))',out:"7.5\nPiano 5"},
{h:"Vero e falso nascosti",say:"Anche i valori vuoti hanno un'opinione.",p:["Con <code>bool(x)</code>: lo zero, la stringa vuota <code>\"\"</code> e <code>None</code> (il valore che significa «niente») sono <b>falsi</b>; quasi tutto il resto è vero.","Attenzione: <code>bool(\"False\")</code> è <code>True</code>, perché è una stringa non vuota."],code:'print(bool(0), bool(""), bool("False"))',out:"False False True"},
{h:"Domande sul testo",say:"Anche il testo sa rispondere sì o no.",p:["Alcuni metodi delle stringhe rispondono con un bool: <code>.startswith(x)</code> e <code>.endswith(x)</code> dicono se il testo comincia o finisce con x; <code>.isdigit()</code> dice se è fatto solo di cifre.","L'operatore <code>in</code> dice se un testo è contenuto in un altro."],code:'code = "IT-RM-001"\nprint(code.startswith("IT"), code.endswith("9"))\nprint("RM" in code, "42".isdigit())',out:"True False\nTrue True"},
{h:"Errori tipici",say:"Il Guardiano tende tranelli ai frettolosi.",p:["<b>= al posto di ==</b>: <code>x = 5</code> assegna, <code>x == 5</code> confronta.","<b>Confrontare testo e numero</b>: <code>\"5\" == 5</code> è False.","<b>true minuscolo</b>: in Python si scrive <code>True</code>.","<b>Convertire testo non numerico</b>: <code>int(\"3 pezzi\")</code> dà <code>ValueError</code>."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(5 > 3)',o:["True","False","5","Errore"],a:0,x:"Il confronto restituisce un bool."},
{z:1,t:"mc",q:"Quale operatore controlla se due valori sono uguali?",m:1,o:["==","=","===","!="],a:0,x:"= assegna, == confronta."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(type(3.0))',o:["<class 'float'>","<class 'int'>","<class 'str'>","3.0"],a:0,x:"Con il punto è un float."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(int("42") + 1)',o:["43","421","42","Errore"],a:0,x:"Prima si converte il testo in numero."},
{z:1,t:"mc",q:"Quando è vera la condizione a and b?",o:["Quando sono vere entrambe","Quando ne è vera almeno una","Quando sono false entrambe","Sempre"],a:0,x:"or basta che una sia vera."},
{z:2,t:"fl",q:"Controlla che la città sia diversa da Roma",c:'print(city ___ "Roma")',o:["!=","<>","=!","not"],a:0,x:"In Python diverso si scrive !=."},
{z:2,t:"fl",q:"Converti il testo in decimale",c:'price = ___("2.5")',o:["float","int","str","decimal"],a:0,x:"float(\"2.5\") vale 2.5."},
{z:2,t:"bk",q:"Componi: l'età è tra 18 e 65 compresi",w:["18 <=","age","<= 65"],z2:["=< 65","18 =>"],x:"I confronti si possono concatenare."},
{z:2,t:"fl",q:"Costruisci il testo Piano 7",c:'n = 7\nprint("Piano " + ___(n))',o:["str","int","text","f"],a:0,x:"Per unire testo e numero serve str."},
{z:2,t:"bk",q:"Componi: è maggiorenne e vive a Roma",w:["age >= 18","and",'city == "Roma"'],z2:["or","&&"],x:"In Python si scrive and."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print("5" == 5)',o:["False","True","Errore","5"],a:0,x:"Testo e numero non sono uguali."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(int(4.9))',o:["4","5","4.9","Errore"],a:0,x:"int tronca, non arrotonda."},
{z:3,t:"mc",q:"Che cosa succede?",c:'print(int("4.5"))',o:["ValueError","Stampa 4","Stampa 4.5","Stampa 5"],a:0,x:"Il testo 4.5 non è un intero. Si può fare int(float(\"4.5\"))."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(bool("False"))',o:["True","False","Errore","None"],a:0,x:"Una stringa non vuota è vera, qualunque cosa contenga."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'x = 10\nprint(x > 5 or x < 0 and x == 3)',o:["True","False","Errore","10"],a:0,x:"and viene valutato prima di or: x > 5 or False, cioè True."}
],[
{t:"mc",q:"Che cosa stampa?",c:'print(3 != 3)',o:["False","True","3","Errore"],a:0,x:"3 è uguale a 3."},
{t:"fl",q:"Converti in intero",c:'n = ___("12")',o:["int","float","str","bool"],a:0,x:"int(\"12\")."},
{t:"mc",q:"Che cosa stampa?",c:'print(not True)',o:["False","True","None","Errore"],a:0,x:"not inverte."},
{t:"mc",q:"Che cosa stampa?",c:'print(type("3"))',o:["<class 'str'>","<class 'int'>","3","Errore"],a:0,x:"Tra virgolette è testo."},
{t:"bk",q:"Componi: x è positivo oppure uguale a zero",w:["x > 0","or","x == 0"],z2:["and","x = 0"],x:"Basta che una sia vera."},
{t:"mc",q:"Che cosa stampa?",c:'print(bool(0))',o:["False","True","0","Errore"],a:0,x:"Lo zero è falso."},
{t:"mc",q:"Come si scrive il valore vero in Python?",m:1,o:["True","true","TRUE","1true"],a:0,x:"Con la maiuscola."}
],[
{t:"mc",q:"Che cosa stampa?",c:'qty = "4"\nprice = 2.5\nprint(int(qty) * price)',o:["10.0","10","4444","Errore"],a:0,x:"4 × 2.5 è un decimale."},
{t:"mc",q:"Trova l'errore",c:'total = "10"\nprint(total + 5)',o:["Si somma una stringa a un numero: serve int(total)","5 va tra virgolette","total è un nome riservato","Non ci sono errori"],a:0,x:"TypeError: va convertito il testo."},
{t:"or",q:"Metti in ordine per stampare Totale: 7.5",w:['raw = "3"',"qty = int(raw)","total = qty * 2.5",'print("Totale: " + str(total))'],x:"Testo → numero → calcolo → testo."},
{t:"mc",q:"Che cosa stampa?",c:'age = 17\nprint(age >= 18 or age == 17)',o:["True","False","Errore","17"],a:0,x:"La seconda condizione è vera."},
{t:"mc",q:"Che cosa stampa?",c:'print(int(float("4.5")))',o:["4","4.5","5","Errore"],a:0,x:"Prima il decimale, poi il troncamento."},
{t:"mc",q:"Che cosa stampa?",c:'print(bool(""), bool(" "))',o:["False True","False False","True True","True False"],a:0,x:"Una stringa con uno spazio non è vuota."},
{t:"mc",q:"Quale espressione è vera solo se x NON è tra 1 e 10?",m:1,o:["not 1 <= x <= 10","1 <= x <= 10","x != 1 and x != 10","not x"],a:0,x:"not inverte l'intero intervallo."}
]);

PYFLOORS.push(Q1,Q2,Q3,Q4,Q5);
