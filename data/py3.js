/* DataLeveling · Regno Azzurro (Python) · Isola III · Le Raccolte (piani 11-15) */
const PERLA={name:"Maestra Perla",img:"pmaestro3"};

/* ---------- Piano 11 · Collana · le liste ---------- */
const Q11=mkFloor(11,"Collana","Le liste",PERLA,
"Un villaggio di pescatori di perle, dove ogni cosa si infila in fila su un filo. Qui si impara a tenere tanti valori in un solo nome.",
mkBoss("La Medusa delle Liste","pboss11","«Ho cento filamenti, uno dopo l'altro. Sai dirmi cosa c'è in ognuno?»","«Mi allungo e mi accorcio! Il mio ordine cambia!»","«Hai infilato ogni perla al suo posto. Passa.»","«Ti sei aggrovigliato nei miei filamenti. Torna.»","Perla della Medusa"),
[
{h:"Che cos'è una lista",say:"Sono Perla. Qui ogni perla ha il suo posto sul filo.",p:["Una <b>lista</b> contiene più valori in fila, tra parentesi quadre e separati da virgole. Può contenere numeri, stringhe, anche tipi misti.","Funziona come le stringhe: <code>len</code>, indici da 0, indici negativi, fette. Con la differenza che una lista si può <b>modificare</b>."],code:'amounts = [40, 120, 60, 25]\nprint(len(amounts), amounts[0], amounts[-1])\nprint(amounts[1:3])',out:"4 40 25\n[120, 60]"},
{h:"Modificare una lista",say:"Una collana si allunga e si accorcia.",p:["<code>lst[i] = valore</code> sostituisce un elemento. <code>.append(x)</code> aggiunge in fondo, <code>.insert(i, x)</code> in una posizione, <code>.remove(x)</code> toglie il primo x trovato, <code>.pop()</code> toglie e restituisce l'ultimo.","Questi metodi <b>cambiano la lista stessa</b>: a differenza dei metodi delle stringhe, non serve riassegnare."],code:'cities = ["Roma", "Milano"]\ncities.append("Napoli")\ncities[0] = "Torino"\ncities.remove("Milano")\nprint(cities)',out:"['Torino', 'Napoli']"},
{h:"Calcoli su una lista",say:"Contare le perle senza sfilarle.",p:["<code>sum(lst)</code>, <code>min(lst)</code>, <code>max(lst)</code> fanno somma, minimo e massimo in un colpo solo, senza scrivere il ciclo dell'isola precedente.","<code>x in lst</code> dice se un valore è presente. <code>.sort()</code> ordina la lista sul posto; <code>.sort(reverse=True)</code> al contrario."],code:'amounts = [40, 120, 60, 25]\nprint(sum(amounts), min(amounts), max(amounts))\nprint(60 in amounts)\namounts.sort()\nprint(amounts)',out:"245 25 120\nTrue\n[25, 40, 60, 120]"},
{h:"Ciclare su una lista",say:"Una perla alla volta.",p:["Con <code>for</code> si percorre una lista come una stringa. Per costruire una lista nuova si parte da una lista vuota <code>[]</code> e si fa append a ogni giro: è l'accumulatore delle liste."],code:'amounts = [40, 120, 60, 25]\nbig = []\nfor a in amounts:\n    if a >= 50:\n        big.append(a)\nprint(big)',out:"[120, 60]"},
{h:"Due nomi, una lista",say:"Attento: una collana con due etichette è sempre la stessa collana.",p:["<code>b = a</code> non copia la lista: <code>a</code> e <code>b</code> sono <b>due nomi per la stessa lista</b>, e modificarne una cambia anche l'altra.","Per una copia vera si usa <code>a.copy()</code> oppure <code>a[:]</code>."],code:'a = [1, 2]\nb = a\nb.append(3)\nprint(a)\nc = a.copy()\nc.append(4)\nprint(a, c)',out:"[1, 2, 3]\n[1, 2, 3] [1, 2, 3, 4]"},
{h:"Errori tipici",say:"La Medusa aggroviglia chi si distrae.",p:["<b>Indice fuori dalla lista</b>: <code>IndexError</code>.","<b>Assegnare il risultato di sort o append</b>: <code>lst = lst.sort()</code> mette <code>None</code> in lst, perché questi metodi non restituiscono la lista.","<b>Copiare con =</b>: è la stessa lista.","<b>sum su testi</b>: <code>sum([\"1\", \"2\"])</code> dà errore; prima si convertono i valori."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'lst = [10, 20, 30]\nprint(lst[1])',o:["20","10","30","Errore"],a:0,x:"Gli indici partono da 0."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'lst = [5, 3, 8]\nprint(len(lst), max(lst))',o:["3 8","3 5","8 3","16 8"],a:0,x:"Tre elementi, il massimo è 8."},
{z:1,t:"mc",q:"Che cosa fa .append(x)?",o:["Aggiunge x in fondo alla lista","Toglie x","Ordina la lista","Crea una lista nuova"],a:0,x:"La lista si allunga di uno."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(sum([1, 2, 3, 4]))',o:["10","4","1234","Errore"],a:0,x:"Somma degli elementi."},
{z:1,t:"mc",q:"Una lista si può modificare dopo averla creata?",o:["Sì","No, come le stringhe","Solo con append","Solo se contiene numeri"],a:0,x:"È una delle differenze con le stringhe."},
{z:2,t:"fl",q:"Aggiungi Torino in fondo",c:'cities = ["Roma"]\ncities.___("Torino")',o:["append","add","push","insert"],a:0,x:"append."},
{z:2,t:"fl",q:"Il valore più piccolo",c:'print(___(amounts))',o:["min","low","small","first"],a:0,x:"min."},
{z:2,t:"bk",q:"Componi: crea una lista con 1, 2 e 3",w:["nums","=","[1, 2, 3]"],z2:["(1, 2, 3)","{1, 2, 3}"],x:"Le liste usano le parentesi quadre."},
{z:2,t:"fl",q:"Controlla se Roma è nella lista",c:'print("Roma" ___ cities)',o:["in","of","==","has"],a:0,x:"x in lista."},
{z:2,t:"or",q:"Metti in ordine: tieni solo i numeri pari",w:["nums = [1, 2, 3, 4]","even = []","for n in nums:","    if n % 2 == 0:","        even.append(n)","print(even)"],x:"Lista vuota, ciclo, append."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'a = [1, 2]\nb = a\nb.append(3)\nprint(a)',o:["[1, 2, 3]","[1, 2]","[3]","Errore"],a:0,x:"a e b sono la stessa lista."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'lst = [3, 1, 2]\nlst = lst.sort()\nprint(lst)',o:["None","[1, 2, 3]","[3, 1, 2]","Errore"],a:0,x:"sort ordina sul posto e restituisce None."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'lst = ["a", "b", "c", "d"]\nprint(lst[-2:])',o:["['c', 'd']","['d']","['b', 'c']","c d"],a:0,x:"Gli ultimi due."},
{z:3,t:"mc",q:"Che cosa succede?",c:'lst = [1, 2, 3]\nprint(lst[3])',o:["IndexError","Stampa 3","Stampa None","Stampa []"],a:0,x:"Gli indici validi sono 0, 1, 2."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'values = "4,10,6".split(",")\nnums = []\nfor v in values:\n    nums.append(int(v))\nprint(sum(nums) / len(nums))',o:["6.666666666666667","20","6","Errore"],a:0,x:"20 diviso 3."}
],[
{t:"fl",q:"Completa: l'ultimo elemento",c:'print(lst[___])',o:["-1","0","len","last"],a:0,x:"-1."},
{t:"mc",q:"Che cosa stampa?",c:'lst = [4, 2, 9]\nlst.sort()\nprint(lst)',o:["[2, 4, 9]","[9, 4, 2]","[4, 2, 9]","None"],a:0,x:"Ordinata sul posto."},
{t:"mc",q:"Che cosa stampa?",c:'lst = []\nlst.append("x")\nlst.append("y")\nprint(len(lst))',o:["2","0","1","Errore"],a:0,x:"Due append."},
{t:"bk",q:"Componi: togli Milano dalla lista",w:["cities",".remove(",'"Milano"',")"],z2:[".delete(",".pop("],x:"remove toglie il valore indicato."},
{t:"mc",q:"Che cosa stampa?",c:'print(3 in [1, 2, 3])',o:["True","False","3","Errore"],a:0,x:"Il 3 c'è."},
{t:"mc",q:"Come si fa una copia vera di una lista a?",m:1,o:["a.copy()","b = a","a.append()","a.sort()"],a:0,x:"Con = è la stessa lista."},
{t:"mc",q:"Che cosa stampa?",c:'lst = [10, 20, 30]\nlst[1] = 99\nprint(lst)',o:["[10, 99, 30]","[99, 20, 30]","[10, 20, 30]","Errore"],a:0,x:"Si sostituisce l'elemento in posizione 1."}
],[
{t:"mc",q:"Che cosa stampa?",c:'lst = [5, 1, 4]\nx = lst.pop()\nprint(x, lst)',o:["4 [5, 1]","5 [1, 4]","4 [5, 1, 4]","None [5, 1]"],a:0,x:"pop toglie e restituisce l'ultimo."},
{t:"mc",q:"Trova l'errore",c:'nums = [3, 1, 2]\nnums = nums.append(4)\nprint(nums)',o:["append restituisce None: nums diventa None","append vuole due argomenti","Le liste non si modificano","Non ci sono errori"],a:0,x:"append modifica la lista e non va assegnato."},
{t:"or",q:"Metti in ordine: importi sopra la media",w:["amounts = [40, 120, 60, 25]","avg = sum(amounts) / len(amounts)","above = []","for a in amounts:","    if a > avg:","        above.append(a)","print(above)"],x:"Risultato: [120]."},
{t:"mc",q:"Che cosa stampa il codice della domanda precedente?",o:["[120]","[120, 60]","[61.25]","[]"],a:0,x:"La media è 61.25: solo 120 la supera."},
{t:"mc",q:"Che cosa stampa?",c:'a = [1, 2, 3]\nb = a[:]\nb[0] = 100\nprint(a[0], b[0])',o:["1 100","100 100","1 1","Errore"],a:0,x:"a[:] crea una copia."},
{t:"mc",q:"Vuoi la lista ordinata dal più grande al più piccolo. Quale istruzione?",m:1,o:["lst.sort(reverse=True)","lst.sort(-1)","lst.reverse(sort)","lst = lst.sort()"],a:0,x:"reverse=True."},
{t:"mc",q:"Che cosa stampa?",c:'lst = ["b", "a", "b", "c"]\nlst.remove("b")\nprint(lst)',o:["['a', 'b', 'c']","['a', 'c']","['b', 'a', 'c']","Errore"],a:0,x:"remove toglie solo la prima occorrenza."}
]);

/* ---------- Piano 12 · Scoglio · tuple e unpacking ---------- */
const Q12=mkFloor(12,"Scoglio","Tuple e unpacking",PERLA,
"Uno scoglio battuto dalle onde da secoli, che non cambia mai forma. Qui si impara a usare raccolte che non si possono modificare e a spacchettarle.",
mkBoss("La Tartaruga Immutabile","pboss12","«Il mio guscio non cambia da mille anni. Prova a scalfirlo.»","«Mi chiudo nel guscio! Aprilo, se sai come!»","«Hai aperto il mio guscio nel modo giusto. Passa.»","«Hai provato a cambiare l'immutabile. Torna.»","Guscio della Tartaruga"),
[
{h:"Che cos'è una tupla",say:"Allo Scoglio le cose restano come sono.",p:["Una <b>tupla</b> è come una lista, ma tra parentesi tonde e <b>immutabile</b>: una volta creata non si può cambiare. Si leggono gli elementi con gli indici come nelle liste.","Si usa per gruppi di valori che vanno insieme e non devono cambiare: una coordinata, una riga di dati, una coppia chiave-valore."],code:'point = (41.9, 12.5)\nprint(point[0], len(point))',out:"41.9 2"},
{h:"Lo unpacking",say:"Apri il guscio e prendi ogni cosa per nome.",p:["Lo <b>unpacking</b> assegna ogni elemento di una sequenza a una variabile diversa, in una riga: <code>a, b = (1, 2)</code>. Il numero di nomi deve essere uguale al numero di elementi.","Funziona con tuple, liste e con il risultato di split. Se uno dei valori non ti serve, per convenzione lo si chiama <code>_</code>."],code:'city, amount = "Roma:40".split(":")\nprint(city, int(amount) * 2)\na, b = 1, 2\na, b = b, a\nprint(a, b)',out:"Roma 80\n2 1"},
{h:"enumerate: posizione e valore",say:"Ogni onda ha un numero.",p:["<code>enumerate(seq)</code> produce coppie (posizione, elemento). Con lo unpacking nel for ottieni entrambi a ogni giro, senza un contatore a mano."],code:'for i, city in enumerate(["Roma", "Milano"]):\n    print(i, city)',out:"0 Roma\n1 Milano"},
{h:"zip: camminare in parallelo",say:"Due correnti che scorrono insieme.",p:["<code>zip(a, b)</code> abbina gli elementi di due sequenze, a coppie, fermandosi alla più corta. Utile per unire colonne che arrivano separate."],code:'names = ["Anna", "Bruno"]\ncities = ["Roma", "Milano"]\nfor name, city in zip(names, cities):\n    print(f"{name} vive a {city}")',out:"Anna vive a Roma\nBruno vive a Milano"},
{h:"Liste di tuple",say:"Una scogliera di tanti scogli.",p:["Una lista di tuple è il modo più semplice per rappresentare una <b>tabella</b> in Python puro: ogni tupla è una riga. Con lo unpacking nel for leggi ogni colonna per nome."],code:'orders = [("Roma", 40), ("Milano", 120), ("Roma", 60)]\ntotal = 0\nfor city, amount in orders:\n    if city == "Roma":\n        total += amount\nprint(total)',out:"100"},
{h:"Errori tipici",say:"La Tartaruga si chiude davanti agli sbadati.",p:["<b>Modificare una tupla</b>: <code>t[0] = 5</code> dà <code>TypeError</code>.","<b>Unpacking con il numero sbagliato di nomi</b>: <code>a, b = (1, 2, 3)</code> dà <code>ValueError</code>.","<b>Tupla di un solo elemento</b>: si scrive <code>(5,)</code>; <code>(5)</code> è solo il numero 5.","<b>zip con lunghezze diverse</b>: gli elementi in più vengono ignorati senza avviso."]}
],[
{z:1,t:"mc",q:"Che differenza c'è tra lista e tupla?",o:["La tupla non si può modificare","La tupla non ha indici","La lista non si può modificare","Nessuna"],a:0,x:"La tupla è immutabile."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'t = (3, 7, 9)\nprint(t[1])',o:["7","3","9","Errore"],a:0,x:"Indici come nelle liste."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'a, b = (10, 20)\nprint(b)',o:["20","10","(10, 20)","Errore"],a:0,x:"Il secondo valore va in b."},
{z:1,t:"mc",q:"Che cosa produce enumerate([\"a\", \"b\"])?",o:["Le coppie (0, 'a') e (1, 'b')","Le lettere in maiuscolo","Il numero 2","Una lista vuota"],a:0,x:"Posizione e valore."},
{z:1,t:"mc",q:"Che cosa fa zip(a, b)?",o:["Abbina gli elementi di a e b a coppie","Comprime i dati","Unisce due liste in una sola","Ordina a e b"],a:0,x:"Si ferma alla sequenza più corta."},
{z:2,t:"fl",q:"Spacchetta la coppia",c:'name, age = ___\nprint(name)',o:['("Anna", 34)','"Anna"','["Anna"]','(34)'],a:0,x:"Due nomi, due valori."},
{z:2,t:"fl",q:"Scambia i valori di a e b",c:'a, b = ___',o:["b, a","a, b","b = a","(a)"],a:0,x:"a, b = b, a."},
{z:2,t:"bk",q:"Componi il for con posizione e valore",w:["for","i, city","in","enumerate(cities)",":"],z2:["zip(cities)","range(cities)"],x:"enumerate."},
{z:2,t:"fl",q:"Percorri nomi e città insieme",c:'for name, city in ___(names, cities):\n    print(name, city)',o:["zip","enumerate","range","join"],a:0,x:"zip abbina le due liste."},
{z:2,t:"or",q:"Metti in ordine: somma gli importi di una lista di tuple",w:['orders = [("Roma", 40), ("Milano", 120)]',"total = 0","for city, amount in orders:","    total += amount","print(total)"],x:"Risultato: 160."},
{z:3,t:"mc",q:"Che cosa succede?",c:'t = (1, 2, 3)\nt[0] = 10',o:["TypeError: le tuple non si modificano","Diventa (10, 2, 3)","IndexError","Niente"],a:0,x:"Immutabile."},
{z:3,t:"mc",q:"Che cosa succede?",c:'a, b = [1, 2, 3]',o:["ValueError: troppi valori da spacchettare","a = 1, b = 2","a = 1, b = [2, 3]","Niente"],a:0,x:"Il numero di nomi deve coincidere."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(type((5)), type((5,)))',o:["<class 'int'> <class 'tuple'>","<class 'tuple'> <class 'tuple'>","<class 'int'> <class 'int'>","Errore"],a:0,x:"Serve la virgola per una tupla di un elemento."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'for a, b in zip([1, 2, 3], ["x", "y"]):\n    print(a, b)',o:["1 x\n2 y","1 x\n2 y\n3 None","Errore","1 x"],a:0,x:"zip si ferma alla più corta."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'rows = [("Anna", "Roma"), ("Bruno", "Milano"), ("Carla", "Roma")]\nn = 0\nfor name, city in rows:\n    if city == "Roma":\n        n += 1\nprint(n)',o:["2","1","3","0"],a:0,x:"Anna e Carla."}
],[
{t:"fl",q:"Completa: crea una tupla",c:'point = ___',o:["(3, 4)","[3, 4]","{3, 4}","<3, 4>"],a:0,x:"Parentesi tonde."},
{t:"mc",q:"Che cosa stampa?",c:'x, y = 5, 8\nprint(x + y)',o:["13","58","Errore","(5, 8)"],a:0,x:"Unpacking di due valori."},
{t:"mc",q:"Che cosa stampa?",c:'for i, c in enumerate("ab"):\n    print(i, c)',o:["0 a\n1 b","1 a\n2 b","a 0\nb 1","Errore"],a:0,x:"enumerate parte da 0."},
{t:"bk",q:"Componi: dividi la riga in città e importo",w:["city, amount","=",'line.split(":")'],z2:["city =","line.join(\":\")"],x:"Unpacking del risultato di split."},
{t:"mc",q:"Che cosa stampa?",c:'t = (1, 2, 3)\nprint(len(t), t[-1])',o:["3 3","3 1","2 3","Errore"],a:0,x:"Come una lista."},
{t:"mc",q:"Perché usare una tupla invece di una lista?",o:["Per valori che non devono cambiare","Perché è più lunga","Perché accetta solo numeri","Non c'è motivo"],a:0,x:"L'immutabilità protegge i dati."},
{t:"mc",q:"Che cosa stampa?",c:'a, b = "AB"\nprint(b, a)',o:["B A","A B","AB","Errore"],a:0,x:"Anche una stringa si spacchetta carattere per carattere."}
],[
{t:"mc",q:"Che cosa stampa?",c:'names = ["Anna", "Bruno"]\nages = [34, 27]\nfor n, a in zip(names, ages):\n    if a < 30:\n        print(n)',o:["Bruno","Anna","Anna\nBruno","Niente"],a:0,x:"Solo Bruno ha meno di 30 anni."},
{t:"mc",q:"Trova l'errore",c:'point = (3, 4)\npoint.append(5)',o:["Le tuple non hanno append: sono immutabili","append vuole due argomenti","Mancano le parentesi quadre","Non ci sono errori"],a:0,x:"AttributeError."},
{t:"or",q:"Metti in ordine: trova la posizione del primo importo sopra 100",w:["amounts = [40, 120, 60]","for i, a in enumerate(amounts):","    if a > 100:","        print(i)","        break"],x:"Stampa 1."},
{t:"mc",q:"Che cosa stampa?",c:'rows = [("Roma", 40), ("Milano", 120), ("Roma", 60)]\nbest_city, best = rows[0]\nfor city, amount in rows:\n    if amount > best:\n        best_city, best = city, amount\nprint(best_city, best)',o:["Milano 120","Roma 60","Roma 40","Milano 40"],a:0,x:"Il massimo con il suo nome."},
{t:"mc",q:"Che cosa stampa?",c:'a, b, c = 1, 2, 3\na, c = c, a\nprint(a, b, c)',o:["3 2 1","1 2 3","3 2 3","Errore"],a:0,x:"Si scambiano a e c."},
{t:"mc",q:"Vuoi abbinare tre liste: nomi, città ed età. Quale istruzione?",m:1,o:["for n, c, a in zip(names, cities, ages):","for n, c, a in enumerate(names, cities, ages):","for n in names, cities, ages:","for (n, c, a) in names + cities + ages:"],a:0,x:"zip accetta più sequenze."},
{t:"mc",q:"Che cosa stampa?",c:'line = "Anna;Roma;34"\nname, city, age = line.split(";")\nprint(f"{name} ({int(age) + 1})")',o:["Anna (35)","Anna (341)","Anna (34)","Errore"],a:0,x:"age è un testo: si converte prima di sommare."}
]);

/* ---------- Piano 13 · Lessico · i dizionari ---------- */
const Q13=mkFloor(13,"Lessico","I dizionari",PERLA,
"Un'antica biblioteca sommersa dove ogni conchiglia porta un'etichetta. Qui si impara a cercare i valori per nome, non per posizione.",
mkBoss("Il Bibliotecario Abissale","pboss13","«Ogni cosa nel mio archivio ha un nome. Chiedimela per nome… se lo conosci.»","«Mescolo le etichette! Trova ancora la chiave giusta!»","«Hai trovato ogni conchiglia per nome. Passa.»","«Hai cercato una chiave che non esiste. Torna.»","Etichetta del Bibliotecario"),
[
{h:"Chiavi e valori",say:"Al Lessico ogni conchiglia ha un nome.",p:["Un <b>dizionario</b> associa <b>chiavi</b> a <b>valori</b>, tra graffe: <code>{\"name\": \"Anna\", \"city\": \"Roma\"}</code>. Si legge un valore con la sua chiave: <code>d[\"city\"]</code>.","È la struttura che userai di più con i dati: una riga di un file, un record JSON, una configurazione sono dizionari."],code:'customer = {"name": "Anna", "city": "Roma", "age": 34}\nprint(customer["city"], customer["age"])',out:"Roma 34"},
{h:"Aggiungere e modificare",say:"Nuove conchiglie, nuove etichette.",p:["<code>d[chiave] = valore</code> aggiunge la chiave se non c'è, o la sovrascrive se c'è. <code>del d[chiave]</code> la elimina.","Le chiavi sono <b>uniche</b>: la stessa chiave non può comparire due volte."],code:'d = {"name": "Anna"}\nd["city"] = "Roma"\nd["name"] = "Bruno"\nprint(d)',out:"{'name': 'Bruno', 'city': 'Roma'}"},
{h:"Leggere in sicurezza",say:"Non chiedere ciò che non esiste.",p:["<code>d[\"x\"]</code> con una chiave inesistente dà <code>KeyError</code>. <code>d.get(\"x\")</code> restituisce <code>None</code>, e <code>d.get(\"x\", valore)</code> un valore di ripiego.","<code>chiave in d</code> dice se la chiave esiste."],code:'d = {"name": "Anna"}\nprint(d.get("city"), d.get("city", "n/d"))\nprint("name" in d)',out:"None n/d\nTrue"},
{h:"Ciclare su un dizionario",say:"Sfoglia tutto l'archivio.",p:["<code>for k in d</code> percorre le chiavi. <code>d.items()</code> dà le coppie (chiave, valore), da spacchettare nel for; <code>d.keys()</code> e <code>d.values()</code> solo le chiavi o solo i valori."],code:'stock = {"Tazza": 120, "Zaino": 15}\nfor product, qty in stock.items():\n    print(product, qty)\nprint(sum(stock.values()))',out:"Tazza 120\nZaino 15\n135"},
{h:"Contare e raggruppare",say:"Il segreto dei bibliotecari.",p:["Lo schema più usato: un dizionario come <b>contatore</b> o come <b>somma per gruppo</b>. <code>counts[x] = counts.get(x, 0) + 1</code> funziona anche la prima volta che x compare.","È il GROUP BY di Python puro."],code:'orders = [("Roma", 40), ("Milano", 120), ("Roma", 60)]\ntotals = {}\nfor city, amount in orders:\n    totals[city] = totals.get(city, 0) + amount\nprint(totals)',out:"{'Roma': 100, 'Milano': 120}"},
{h:"Errori tipici",say:"Il Bibliotecario punisce chi sbaglia nome.",p:["<b>KeyError</b>: chiave assente; usa <code>.get</code> o controlla con <code>in</code>.","<b>Cercare per valore</b>: il dizionario cerca solo per chiave.","<b>Maiuscole nelle chiavi</b>: <code>\"City\"</code> e <code>\"city\"</code> sono chiavi diverse.","<b>Chiavi doppie</b> nella definizione: vale l'ultima."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'d = {"a": 1, "b": 2}\nprint(d["b"])',o:["2","1","b","Errore"],a:0,x:"Si legge per chiave."},
{z:1,t:"mc",q:"Con quali parentesi si crea un dizionario?",m:1,o:["{}","[]","()","<>"],a:0,x:"Graffe, con coppie chiave: valore."},
{z:1,t:"mc",q:"Che cosa restituisce d.get(\"x\") se la chiave x non c'è?",o:["None","KeyError","0","\"\""],a:0,x:"Nessun errore."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'d = {"a": 1}\nd["a"] = 5\nprint(d)',o:["{'a': 5}","{'a': 1}","{'a': 1, 'a': 5}","Errore"],a:0,x:"Le chiavi sono uniche: il valore viene sostituito."},
{z:1,t:"mc",q:"Che cosa dà d.items()?",o:["Le coppie (chiave, valore)","Solo le chiavi","Solo i valori","Il numero di chiavi"],a:0,x:"Da spacchettare nel for."},
{z:2,t:"fl",q:"Leggi la città con un valore di ripiego",c:'print(customer.___("city", "n/d"))',o:["get","find","read","key"],a:0,x:"get con il secondo argomento."},
{z:2,t:"fl",q:"Percorri chiavi e valori",c:'for k, v in stock.___():\n    print(k, v)',o:["items","values","keys","pairs"],a:0,x:"items."},
{z:2,t:"bk",q:"Componi: aggiungi la chiave city con valore Roma",w:["d[",'"city"',"]","=",'"Roma"'],z2:["d.add(","=="],x:"d[\"city\"] = \"Roma\"."},
{z:2,t:"fl",q:"Conta le città",c:'counts = {}\nfor c in cities:\n    counts[c] = counts.___(c, 0) + 1',o:["get","items","count","keys"],a:0,x:"Il contatore con get."},
{z:2,t:"or",q:"Metti in ordine: somma degli importi per città",w:['orders = [("Roma", 40), ("Roma", 60)]',"totals = {}","for city, amount in orders:","    totals[city] = totals.get(city, 0) + amount","print(totals)"],x:"Risultato: {'Roma': 100}."},
{z:3,t:"mc",q:"Che cosa succede?",c:'d = {"name": "Anna"}\nprint(d["city"])',o:["KeyError","Stampa None","Stampa una stringa vuota","Stampa n/d"],a:0,x:"La chiave non esiste."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'counts = {}\nfor s in ["paid", "shipped", "paid"]:\n    counts[s] = counts.get(s, 0) + 1\nprint(counts)',o:["{'paid': 2, 'shipped': 1}","{'paid': 1, 'shipped': 1}","{'paid': 2}","Errore"],a:0,x:"Il contatore per stato."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'d = {"a": 1, "a": 2}\nprint(d)',o:["{'a': 2}","{'a': 1}","{'a': 1, 'a': 2}","Errore"],a:0,x:"Chiave ripetuta: vale l'ultima."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'d = {"City": "Roma"}\nprint("city" in d)',o:["False","True","Roma","Errore"],a:0,x:"Le maiuscole contano."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'prices = {"Tazza": 8.5, "Zaino": 40}\nqty = {"Tazza": 2, "Zaino": 1}\ntotal = 0\nfor p in prices:\n    total += prices[p] * qty[p]\nprint(total)',o:["57.0","48.5","3","Errore"],a:0,x:"8.5 × 2 + 40 × 1."}
],[
{t:"fl",q:"Completa: leggi il valore della chiave age",c:'print(customer[___])',o:['"age"',"age","[age]","(age)"],a:0,x:"La chiave è una stringa."},
{t:"mc",q:"Che cosa stampa?",c:'d = {"x": 1, "y": 2}\nprint(len(d))',o:["2","4","1","Errore"],a:0,x:"Due chiavi."},
{t:"mc",q:"Che cosa stampa?",c:'d = {"x": 1}\nprint(d.get("y", 0))',o:["0","None","1","Errore"],a:0,x:"Il valore di ripiego."},
{t:"bk",q:"Componi: elimina la chiave city",w:["del","d[",'"city"',"]"],z2:["d.remove(","delete"],x:"del d[\"city\"]."},
{t:"mc",q:"Che cosa stampa?",c:'d = {"a": 3, "b": 4}\nprint(sum(d.values()))',o:["7","ab","2","Errore"],a:0,x:"Somma dei valori."},
{t:"mc",q:"Che cosa percorre for k in d?",o:["Le chiavi","I valori","Le coppie","Niente"],a:0,x:"Le chiavi."},
{t:"mc",q:"Che cosa stampa?",c:'d = {}\nd["n"] = 1\nd["n"] += 1\nprint(d["n"])',o:["2","1","11","Errore"],a:0,x:"Il valore si aggiorna come una variabile."}
],[
{t:"mc",q:"Che cosa stampa?",c:'orders = [("Roma", 40), ("Milano", 120), ("Roma", 60)]\ncount = {}\nfor city, _ in orders:\n    count[city] = count.get(city, 0) + 1\nprint(count["Roma"])',o:["2","100","1","Errore"],a:0,x:"_ è un nome per un valore che non serve: qui l'importo."},
{t:"mc",q:"Trova l'errore",c:'counts = {}\nfor s in ["a", "b", "a"]:\n    counts[s] += 1',o:["La prima volta la chiave non esiste: KeyError","+= non si usa con i dizionari","Mancano le parentesi","Non ci sono errori"],a:0,x:"Serve counts.get(s, 0) + 1."},
{t:"or",q:"Metti in ordine: la città con il totale più alto",w:["totals = {\"Roma\": 100, \"Milano\": 155}",'best = ""',"best_total = 0","for city, t in totals.items():","    if t > best_total:","        best, best_total = city, t","print(best)"],x:"Risultato: Milano."},
{t:"mc",q:"Che cosa stampa?",c:'customer = {"name": "Anna", "orders": [40, 60]}\nprint(sum(customer["orders"]))',o:["100","2","[40, 60]","Errore"],a:0,x:"Un valore può essere una lista."},
{t:"mc",q:"Che cosa stampa?",c:'stock = {"Tazza": 120, "Lampada": 0, "Zaino": 15}\nout = []\nfor p, q in stock.items():\n    if q == 0:\n        out.append(p)\nprint(out)',o:["['Lampada']","['Tazza', 'Zaino']","[0]","[]"],a:0,x:"I prodotti esauriti."},
{t:"mc",q:"Vuoi raggruppare gli ordini per città in liste: {\"Roma\": [40, 60], …}. Quali righe vanno nel ciclo?",m:1,o:["if city not in groups:\n    groups[city] = []\ngroups[city].append(amount)","groups[city].append(amount)","groups[city] = amount","groups.get(city).append(amount)"],a:0,x:"La prima volta la lista va creata; le altre righe darebbero KeyError, sovrascriverebbero o fallirebbero su None."},
{t:"mc",q:"Che cosa stampa?",c:'d = {"a": 1, "b": 2}\nfor k, v in d.items():\n    d[k] = v * 10\nprint(d)',o:["{'a': 10, 'b': 20}","{'a': 1, 'b': 2}","{'a10': 1}","Errore"],a:0,x:"Si possono cambiare i valori delle chiavi esistenti."}
]);

/* ---------- Piano 14 · Atollo · i set ---------- */
const Q14=mkFloor(14,"Atollo","I set",PERLA,
"Un anello di isolotti dove ogni pesce appare una sola volta. Qui si impara a togliere i doppioni e a confrontare insiemi.",
mkBoss("Lo Squalo dei Doppioni","pboss14","«Divoro ogni copia. Di ogni cosa ne lascio una sola.»","«Ora divoro anche gli insiemi! Cosa resta in comune?»","«Hai separato ogni pesce dal suo doppione. Passa.»","«Ti sei perso tra le copie. Torna.»","Dente dello Squalo"),
[
{h:"Che cos'è un set",say:"All'Atollo nessun pesce ha un gemello.",p:["Un <b>set</b> (insieme) contiene valori <b>senza doppioni</b> e <b>senza ordine</b>. Si crea con le graffe, <code>{1, 2, 3}</code>, o con <code>set(sequenza)</code>.","È il modo più rapido per togliere i duplicati, come un DISTINCT."],code:'cities = ["Roma", "Milano", "Roma", "Napoli", "Milano"]\nunique = set(cities)\nprint(len(cities), len(unique))',out:"5 3"},
{h:"Niente ordine, niente indici",say:"Un atollo non ha un primo e un ultimo.",p:["Un set non ha posizioni: <code>s[0]</code> dà errore. Lo stampi o lo percorri con for, ma l'ordine non è garantito.","Se ti serve una lista ordinata senza doppioni, converti e ordina: <code>lst = list(set(x))</code> e poi <code>lst.sort()</code>."],code:'u = list(set(["b", "a", "b"]))\nu.sort()\nprint(u)',out:"['a', 'b']"},
{h:"Aggiungere e cercare",say:"Il guardiano dell'atollo è velocissimo.",p:["<code>.add(x)</code> aggiunge (se x c'è già, non succede niente); <code>.discard(x)</code> toglie senza errori se manca.","<code>x in s</code> è molto <b>veloce</b> anche con milioni di elementi: per questo i set servono a controllare in fretta se un valore è già stato visto."],code:'seen = set()\nfor code in ["A1", "B2", "A1"]:\n    if code in seen:\n        print("doppione:", code)\n    seen.add(code)',out:"doppione: A1"},
{h:"Operazioni tra insiemi",say:"Due atolli, che cosa hanno in comune?",p:["<code>a | b</code> unione (tutti), <code>a &amp; b</code> intersezione (in comune), <code>a - b</code> differenza (in a ma non in b).","Sono gli stessi concetti di UNION, INTERSECT ed EXCEPT del Regno Cremisi, applicati in memoria."],code:'store = {"Roma", "Milano", "Napoli"}\nweb = {"Roma", "Torino", "Milano", "Bari"}\nprint(len(store | web), len(store & web))\nprint(store - web)',out:"5 2\n{'Napoli'}"},
{h:"Errori tipici",say:"Lo Squalo divora chi si fida dell'ordine.",p:["<b>{} vuote</b>: <code>{}</code> crea un dizionario vuoto, non un set. Il set vuoto è <code>set()</code>.","<b>Contare sull'ordine</b>: un set non lo mantiene.","<b>Indici</b>: <code>s[0]</code> dà <code>TypeError</code>.","<b>Perdere i conteggi</b>: un set ti dice quali valori ci sono, non quante volte comparivano."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'print(len(set([1, 1, 2, 2, 3])))',o:["3","5","2","Errore"],a:0,x:"I doppioni spariscono."},
{z:1,t:"mc",q:"Un set mantiene l'ordine degli elementi?",o:["No","Sì","Solo per i numeri","Solo se è piccolo"],a:0,x:"Non c'è un ordine garantito."},
{z:1,t:"mc",q:"Come si crea un set vuoto?",m:1,o:["set()","{}","[]","()"],a:0,x:"{} è un dizionario vuoto."},
{z:1,t:"mc",q:"Che cosa dà a & b?",o:["Gli elementi in comune","Tutti gli elementi","Quelli solo in a","Quelli solo in b"],a:0,x:"L'intersezione."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'s = {1, 2}\ns.add(2)\nprint(len(s))',o:["2","3","1","Errore"],a:0,x:"Il 2 c'era già."},
{z:2,t:"fl",q:"Togli i doppioni dalla lista",c:'unique = ___(cities)',o:["set","list","dict","sorted"],a:0,x:"set."},
{z:2,t:"fl",q:"Le città in entrambi i canali",c:'print(store ___ web)',o:["&","|","-","+"],a:0,x:"&."},
{z:2,t:"bk",q:"Componi: le città solo dei negozi",w:["store","-","web"],z2:["&","|"],x:"La differenza."},
{z:2,t:"fl",q:"Aggiungi il codice ai visti",c:'seen.___(code)',o:["add","append","insert","put"],a:0,x:"I set usano add."},
{z:2,t:"or",q:"Metti in ordine: trova i codici doppi",w:["seen = set()","for code in codes:","    if code in seen:",'        print("doppio:", code)',"    seen.add(code)"],x:"Controlla prima, poi aggiungi."},
{z:3,t:"mc",q:"Che cosa succede?",c:'s = {"a", "b"}\nprint(s[0])',o:["TypeError: i set non hanno indici","Stampa a","Stampa b","IndexError"],a:0,x:"Niente posizioni."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'d = {}\nprint(type(d))',o:["<class 'dict'>","<class 'set'>","<class 'list'>","Errore"],a:0,x:"Le graffe vuote sono un dizionario."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'a = {1, 2, 3}\nb = {3, 4}\nprint(len(a | b), len(a - b))',o:["4 2","5 2","4 1","3 2"],a:0,x:"Unione {1,2,3,4}; differenza {1,2}."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'emails = ["A@x.it", "a@x.it", "b@x.it"]\nclean = set()\nfor e in emails:\n    clean.add(e.lower())\nprint(len(clean))',o:["2","3","1","Errore"],a:0,x:"Normalizzando le maiuscole, A@x.it e a@x.it diventano uguali."},
{z:3,t:"mc",q:"Ti serve sapere quante volte compare ogni città. Basta un set?",o:["No: il set dice quali ci sono, non quante volte. Serve un dizionario contatore","Sì, con len","Sì, con &","Sì, con add"],a:0,x:"Il set perde i conteggi."}
],[
{t:"fl",q:"Completa: l'unione",c:'print(a ___ b)',o:["|","&","-","+"],a:0,x:"|."},
{t:"mc",q:"Che cosa stampa?",c:'print(3 in {1, 2, 3})',o:["True","False","3","Errore"],a:0,x:"Il 3 c'è."},
{t:"mc",q:"Che cosa stampa?",c:'s = set("banana")\nprint(len(s))',o:["3","6","2","Errore"],a:0,x:"b, a, n."},
{t:"bk",q:"Componi: crea un set con 1, 2 e 3",w:["s","=","{1, 2, 3}"],z2:["[1, 2, 3]","(1, 2, 3)"],x:"Graffe con valori senza due punti."},
{t:"mc",q:"Perché controllare x in un set è utile con tanti dati?",o:["È molto veloce anche con milioni di elementi","Ordina i dati","Conta i doppioni","Non è utile"],a:0,x:"La ricerca in un set è rapidissima."},
{t:"mc",q:"Che cosa fa .discard(x) se x non c'è?",o:["Niente, nessun errore","KeyError","Aggiunge x","Svuota il set"],a:0,x:"A differenza di remove."},
{t:"mc",q:"Che cosa stampa?",c:'a = {1, 2}\nb = {2, 3}\nprint(a & b)',o:["{2}","{1, 2, 3}","{1}","{3}"],a:0,x:"In comune c'è il 2."}
],[
{t:"mc",q:"Che cosa stampa?",c:'store = {"Roma", "Milano", "Napoli"}\nweb = {"Roma", "Torino"}\nprint(len(web - store), len(store & web))',o:["1 1","2 1","1 2","3 1"],a:0,x:"Solo web: Torino. In comune: Roma."},
{t:"mc",q:"Trova l'errore",c:'s = {}\ns.add("Roma")',o:["{} è un dizionario: non ha add. Serve set()","add va scritto append","Roma va tra apici","Non ci sono errori"],a:0,x:"AttributeError."},
{t:"or",q:"Metti in ordine: città uniche in ordine alfabetico",w:['cities = ["Roma", "Bari", "Roma"]',"unique = list(set(cities))","unique.sort()","print(unique)"],x:"Risultato: ['Bari', 'Roma']."},
{t:"mc",q:"Che cosa stampa?",c:'old = {"A1", "B2", "C3"}\nnew = {"B2", "C3", "D4"}\nprint(len(new - old), len(old - new))',o:["1 1","2 2","3 3","0 0"],a:0,x:"Nuovi: D4. Spariti: A1. Una riconciliazione in due righe."},
{t:"mc",q:"Che cosa stampa?",c:'words = "a b a c b a".split(" ")\nprint(len(words), len(set(words)))',o:["6 3","3 3","6 6","Errore"],a:0,x:"Sei parole, tre diverse."},
{t:"mc",q:"Vuoi sapere se due liste contengono esattamente gli stessi valori, ignorando ordine e doppioni. Quale espressione?",m:1,o:["set(a) == set(b)","a == b","len(a) == len(b)","a & b"],a:0,x:"Il confronto tra set ignora ordine e duplicati."},
{t:"mc",q:"Che cosa stampa?",c:'a = {1, 2, 3}\na.discard(5)\na.add(4)\nprint(sum(a))',o:["10","6","15","Errore"],a:0,x:"1 + 2 + 3 + 4."}
]);

/* ---------- Piano 15 · Retina · le comprehension ---------- */
const Q15=mkFloor(15,"Retina","Le comprehension",PERLA,
"Un porto dove le reti più fini catturano solo i pesci giusti, in un solo lancio. Qui si impara a costruire raccolte in una riga.",
mkBoss("La Regina delle Reti","pboss15","«Con un solo lancio prendo tutto ciò che voglio. Tu ne sei capace?»","«Le mie reti si moltiplicano! Filtra, trasforma, cattura!»","«Le tue reti sono perfette. L'isola è tua.»","«La tua rete era bucata. Torna.»","Rete della Regina"),
[
{h:"Una lista in una riga",say:"Alla Retina un solo lancio basta.",p:["Una <b>list comprehension</b> costruisce una lista nuova trasformando ogni elemento di una sequenza: <code>[espressione for x in sequenza]</code>.","Fa la stessa cosa del ciclo con lista vuota e append, ma in una riga e in modo più leggibile."],code:'amounts = [40, 120, 60]\ndoubled = [a * 2 for a in amounts]\nprint(doubled)',out:"[80, 240, 120]"},
{h:"Filtrare con if",say:"La rete trattiene solo i pesci giusti.",p:["Alla fine si può aggiungere un <code>if</code>: entrano solo gli elementi per cui la condizione è vera. <code>[x for x in seq if condizione]</code>."],code:'amounts = [40, 120, 60, 25]\nprint([a for a in amounts if a >= 50])',out:"[120, 60]"},
{h:"Trasformare con if ed else",say:"Ogni pesce, una sorte diversa.",p:["Per scegliere <b>il valore</b> in base a una condizione si mette l'if prima del for, con l'else: <code>[\"big\" if a &gt;= 100 else \"small\" for a in amounts]</code>.","Attenzione alla differenza: l'if <b>in fondo</b> filtra, l'if con else <b>davanti</b> trasforma."],code:'amounts = [40, 120]\nprint(["big" if a >= 100 else "small" for a in amounts])',out:"['small', 'big']"},
{h:"Dizionari e set in una riga",say:"Anche gli archivi e gli atolli si riempiono in un lancio.",p:["Con le graffe: <code>{k: v for …}</code> crea un dizionario, <code>{x for …}</code> un set.","Dentro <code>sum</code>, <code>min</code> e <code>max</code> puoi anche omettere le parentesi quadre: <code>sum(a for a in amounts if a > 0)</code>."],code:'names = ["anna", "bruno"]\nprint({n: len(n) for n in names})\nprint({c.upper() for c in "aab"})',out:"{'anna': 4, 'bruno': 5}\n{'A', 'B'}",norun:1},
{h:"Quando non usarle",say:"Una rete troppo complicata si strappa.",p:["Le comprehension sono ottime per trasformazioni e filtri semplici. Se servono più condizioni, più passaggi o effetti come print, un normale ciclo for è più leggibile.","Regola pratica: se non si legge in un colpo d'occhio, scrivi il ciclo."]},
{h:"Errori tipici",say:"La Regina cattura i distratti.",p:["<b>Confondere i due if</b>: <code>[x for x in s if c else y]</code> dà errore; l'if con else va prima del for.","<b>Parentesi sbagliate</b>: quadre per le liste, graffe per dizionari e set.","<b>Usarle per stampare</b>: <code>[print(x) for x in s]</code> funziona ma crea una lista inutile; usa un for.","<b>Troppo annidate</b>: illeggibili."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'print([x * 2 for x in [1, 2, 3]])',o:["[2, 4, 6]","[1, 2, 3]","[1, 2, 3, 1, 2, 3]","Errore"],a:0,x:"Ogni elemento raddoppiato."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'print([x for x in range(6) if x % 2 == 0])',o:["[0, 2, 4]","[2, 4, 6]","[1, 3, 5]","[0, 2, 4, 6]"],a:0,x:"Solo i pari da 0 a 5."},
{z:1,t:"mc",q:"Una list comprehension equivale a…",o:["Un ciclo for con una lista vuota e append","Un while","Un dizionario","Un set"],a:0,x:"Stesso risultato, una riga."},
{z:1,t:"mc",q:"Con quali parentesi si scrive una dict comprehension?",m:1,o:["{k: v for ...}","[k: v for ...]","(k: v for ...)","<k: v for ...>"],a:0,x:"Graffe con chiave: valore."},
{z:1,t:"mc",q:"Che cosa fa l'if alla fine di una comprehension?",o:["Filtra gli elementi","Trasforma i valori","Ordina la lista","Toglie i doppioni"],a:0,x:"Entrano solo quelli che rispettano la condizione."},
{z:2,t:"fl",q:"Le città in maiuscolo",c:'print([c.upper() ___ c in cities])',o:["for","in","if","each"],a:0,x:"[espressione for x in sequenza]."},
{z:2,t:"fl",q:"Solo gli importi positivi",c:'print([a for a in amounts ___ a > 0])',o:["if","when","where","and"],a:0,x:"if in fondo."},
{z:2,t:"bk",q:"Componi: le lunghezze delle parole",w:["[","len(w)","for w in words","]"],z2:["{","for len(w)"],x:"[len(w) for w in words]."},
{z:2,t:"fl",q:"Etichetta ogni importo",c:'print(["big" if a >= 100 ___ "small" for a in amounts])',o:["else","or","if","elif"],a:0,x:"if ... else davanti al for."},
{z:2,t:"bk",q:"Componi: dizionario nome → lunghezza",w:["{","n: len(n)","for n in names","}"],z2:["[","n, len(n)"],x:"{n: len(n) for n in names}."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'line = "3,x,7,,2"\nprint([int(p) for p in line.split(",") if p.isdigit()])',o:["[3, 7, 2]","[3, 7, 0, 2]","Errore","[3, 'x', 7, 2]"],a:0,x:"Il filtro scarta i pezzi non numerici, anche quelli vuoti."},
{z:3,t:"mc",q:"Che cosa succede?",c:'print([x for x in [1, 2] if x > 1 else 0])',o:["SyntaxError: l'if con else va prima del for","Stampa [0, 2]","Stampa [2]","Stampa [0]"],a:0,x:"L'if in fondo non accetta else."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'stock = {"Tazza": 120, "Lampada": 0, "Zaino": 15}\nprint([p for p, q in stock.items() if q < 20])',o:["['Lampada', 'Zaino']","['Tazza']","[0, 15]","Errore"],a:0,x:"Lo unpacking funziona anche qui."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print({x % 3 for x in range(10)})',o:["{0, 1, 2}","{0, 1, 2, 3}","[0, 1, 2]","Errore"],a:0,x:"Un set: i resti possibili sono tre."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'orders = [("Roma", 40), ("Milano", 120), ("Roma", 60)]\nprint(sum(a for c, a in orders if c == "Roma"))',o:["100","220","2","Errore"],a:0,x:"Senza parentesi quadre dentro sum funziona lo stesso: la somma degli importi di Roma."}
],[
{t:"fl",q:"Completa",c:'squares = [n ** 2 ___ n in range(4)]',o:["for","in","if","while"],a:0,x:"[0, 1, 4, 9]."},
{t:"mc",q:"Che cosa stampa?",c:'print([c for c in "abc"])',o:["['a', 'b', 'c']","['abc']","abc","Errore"],a:0,x:"Una lista di caratteri."},
{t:"mc",q:"Che cosa stampa?",c:'print([n for n in [5, 15, 25] if n > 10])',o:["[15, 25]","[5]","[5, 15, 25]","[]"],a:0,x:"Il filtro."},
{t:"bk",q:"Componi: i quadrati dei pari fino a 6",w:["[","n ** 2","for n in range(7)","if n % 2 == 0","]"],z2:["else 0","{"],x:"[0, 4, 16, 36]."},
{t:"mc",q:"Che cosa stampa?",c:'print({n: n * 10 for n in range(3)})',o:["{0: 0, 1: 10, 2: 20}","[0, 10, 20]","{0, 10, 20}","Errore"],a:0,x:"Un dizionario."},
{t:"mc",q:"Quando è meglio un ciclo for normale?",o:["Quando la logica ha più passaggi o deve stampare","Sempre","Mai","Quando la lista è corta"],a:0,x:"La leggibilità prima di tutto."},
{t:"mc",q:"Che cosa stampa?",c:'print(["pari" if n % 2 == 0 else "dispari" for n in [1, 2]])',o:["['dispari', 'pari']","['pari', 'dispari']","['pari']","Errore"],a:0,x:"if/else davanti trasforma ogni elemento."}
],[
{t:"mc",q:"Che cosa stampa?",c:'rows = ["Anna;Roma", "Bruno;Milano"]\nprint({r.split(";")[0]: r.split(";")[1] for r in rows})',o:["{'Anna': 'Roma', 'Bruno': 'Milano'}","['Anna', 'Bruno']","{'Roma': 'Anna'}","Errore"],a:0,x:"Una riga di testo diventa una coppia chiave-valore."},
{t:"mc",q:"Trova l'errore",c:'nums = [1, 2, 3]\ndoubled = {n * 2 for n in nums}\nprint(doubled[0])',o:["Le graffe creano un set, che non ha indici","n * 2 va tra parentesi","for va prima","Non ci sono errori"],a:0,x:"Per una lista servono le quadre."},
{t:"or",q:"Metti in ordine: totale degli importi validi di una riga",w:['line = "40,n/d,60,"',"values = [int(p) for p in line.split(\",\") if p.isdigit()]","print(sum(values))"],x:"Risultato: 100."},
{t:"mc",q:"Che cosa stampa?",c:'totals = {"Roma": 100, "Milano": 155, "Napoli": 80}\nprint({c: t for c, t in totals.items() if t >= 100})',o:["{'Roma': 100, 'Milano': 155}","{'Milano': 155}","['Roma', 'Milano']","Errore"],a:0,x:"Un filtro su un dizionario."},
{t:"mc",q:"Che cosa stampa?",c:'print([(r, c) for r in range(2) for c in "ab"])',o:["[(0, 'a'), (0, 'b'), (1, 'a'), (1, 'b')]","[(0, 'a'), (1, 'b')]","[(0, 1), ('a', 'b')]","Errore"],a:0,x:"Due for di seguito: come due cicli annidati."},
{t:"mc",q:"Vuoi le email in minuscolo e senza doppioni. Quale espressione?",m:1,o:["{e.lower() for e in emails}","[e.lower() for e in emails]","{e: lower for e in emails}","set(emails).lower()"],a:0,x:"Una set comprehension."},
{t:"mc",q:"Che cosa stampa?",c:'words = ["Roma", "milano", "Napoli"]\nprint(len([w for w in words if w[0] == w[0].upper()]))',o:["2","3","1","Errore"],a:0,x:"Una parola inizia con la maiuscola se la prima lettera è uguale alla sua versione upper: Roma e Napoli."}
]);

PYFLOORS.push(Q11,Q12,Q13,Q14,Q15);
