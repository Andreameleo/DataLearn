/* DataLeveling · Regno Azzurro (Python) · Isola II · Il Flusso (piani 6-10) */
const RIVO={name:"Maestro Rivo",img:"pmaestro2"};

/* ---------- Piano 6 · Spartiacque · if, elif, else ---------- */
const Q6=mkFloor(6,"Spartiacque","if, elif ed else",RIVO,
"Il crinale dove ogni goccia sceglie da che parte scendere. Qui si impara a far prendere decisioni al programma.",
mkBoss("La Naiade del Bivio","pboss6","«Ogni goccia sceglie la sua strada. Tu sai dove andrà la tua?»","«Le acque si dividono in mille rivoli! Scegli quello giusto!»","«Hai guidato ogni goccia al mare. Passa.»","«La corrente ti ha portato fuori strada. Torna.»","Goccia della Naiade"),
[
{h:"if: fare qualcosa solo se…",say:"Sono Rivo. Allo Spartiacque l'acqua decide, e ora anche il tuo codice.",p:["<code>if condizione:</code> esegue le righe sotto <b>solo se</b> la condizione è vera.","Le righe che dipendono dall'if sono <b>rientrate</b> di 4 spazi: in Python il rientro (indentazione) non è estetica, è <b>parte della sintassi</b>. Dopo la condizione servono i <b>due punti</b>."],code:'amount = 120\nif amount > 100:\n    print("Ordine grande")\nprint("Fine")',out:"Ordine grande\nFine"},
{h:"else: altrimenti",say:"Se l'acqua non va a destra, va a sinistra.",p:["<code>else:</code> indica cosa fare quando la condizione è <b>falsa</b>. Non ha una condizione sua."],code:'stock = 0\nif stock > 0:\n    print("Disponibile")\nelse:\n    print("Esaurito")',out:"Esaurito"},
{h:"elif: più strade",say:"Alcuni crinali hanno più di due versanti.",p:["<code>elif</code> (else if) aggiunge altre condizioni. Python le controlla <b>in ordine</b> ed esegue solo il blocco della <b>prima vera</b>; se nessuna è vera, l'else.","È la stessa logica di classificazione che si usa per creare fasce: importi piccoli, medi, grandi."],code:'amount = 60\nif amount >= 100:\n    size = "large"\nelif amount >= 50:\n    size = "medium"\nelse:\n    size = "small"\nprint(size)',out:"medium"},
{h:"Condizioni composte",say:"Unisci le condizioni come unisci i torrenti.",p:["Nella condizione puoi usare tutto ciò che hai visto al piano 5: confronti, <code>and</code>, <code>or</code>, <code>not</code>.","Un if si può anche mettere dentro un altro (if annidati), ma spesso una condizione composta è più leggibile."],code:'age = 25\ncity = "Roma"\nif age >= 18 and city == "Roma":\n    print("Invito all\'evento di Roma")',out:"Invito all'evento di Roma"},
{h:"Valori «veri» nelle condizioni",say:"Anche il vuoto ha un'opinione.",p:["Nella condizione puoi mettere un valore qualsiasi: Python lo tratta come <code>bool(valore)</code>. Così <code>if name:</code> è vero solo se la stringa non è vuota."],code:'name = ""\nif name:\n    print("Ciao", name)\nelse:\n    print("Nome mancante")',out:"Nome mancante"},
{h:"Errori tipici",say:"La Naiade sviava i distratti.",p:["<b>Due punti dimenticati</b>: <code>if x > 5</code> senza <code>:</code> dà errore.","<b>Rientro sbagliato</b>: una riga non rientrata non fa più parte dell'if.","<b>= al posto di ==</b> nella condizione: errore di sintassi.","<b>Ordine degli elif</b>: dalla condizione più stretta alla più larga, come in un CASE."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'x = 8\nif x > 5:\n    print("grande")',o:["grande","Niente","x","Errore"],a:0,x:"La condizione è vera."},
{z:1,t:"mc",q:"Che cosa serve alla fine della riga con if?",m:1,o:[":",";","{","then"],a:0,x:"if condizione:"},
{z:1,t:"mc",q:"Che cosa stampa?",c:'x = 2\nif x > 5:\n    print("A")\nelse:\n    print("B")',o:["B","A","A e B","Niente"],a:0,x:"La condizione è falsa: si esegue l'else."},
{z:1,t:"mc",q:"Come capisce Python quali righe appartengono all'if?",o:["Dal rientro (indentazione)","Dalle parentesi graffe","Dal punto e virgola","Dalla parola end"],a:0,x:"Il rientro fa parte della sintassi."},
{z:1,t:"mc",q:"Se più condizioni if/elif sono vere, quale blocco viene eseguito?",o:["Solo quello della prima vera","Tutti","L'ultimo","Nessuno"],a:0,x:"Le condizioni si controllano in ordine."},
{z:2,t:"fl",q:"Completa: l'alternativa",c:'if stock > 0:\n    print("Disponibile")\n___:\n    print("Esaurito")',o:["else","elif","then","if not"],a:0,x:"else non ha condizione."},
{z:2,t:"fl",q:"Una seconda condizione",c:'if score >= 90:\n    print("A")\n___ score >= 70:\n    print("B")',o:["elif","else if","elseif","or"],a:0,x:"In Python si scrive elif."},
{z:2,t:"bk",q:"Componi l'inizio: se l'età è almeno 18",w:["if","age",">=","18",":"],z2:["=>","then"],x:"if age >= 18:"},
{z:2,t:"or",q:"Metti in ordine il codice che stampa small",w:["amount = 30","if amount >= 50:",'    print("big")',"else:",'    print("small")'],x:"30 non arriva a 50."},
{z:2,t:"fl",q:"Esegui solo se la stringa non è vuota",c:'if ___:\n    print(name)',o:["name","name == True","name = \"\"","not name"],a:0,x:"Una stringa non vuota è vera."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'amount = 120\nif amount >= 50:\n    print("medium")\nelif amount >= 100:\n    print("large")',o:["medium","large","medium e large","Niente"],a:0,x:"La prima condizione vera vince: l'ordine degli elif è sbagliato."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'x = 3\nif x > 5:\n    print("A")\nprint("B")',o:["B","A","A B","Niente"],a:0,x:"print(\"B\") non è rientrato: si esegue sempre."},
{z:3,t:"mc",q:"Trova l'errore",c:'x = 10\nif x = 10:\n    print("dieci")',o:["Nella condizione serve ==, non =","Mancano le virgolette su 10","print va rientrato di 2 spazi","Non ci sono errori"],a:0,x:"= assegna, == confronta."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'city = "Milano"\nage = 30\nif city == "Roma" or age > 25:\n    print("ok")\nelse:\n    print("no")',o:["ok","no","Niente","Errore"],a:0,x:"Basta che una condizione sia vera."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'qty = 0\nif qty:\n    print("ci sono pezzi")\nelse:\n    print("vuoto")',o:["vuoto","ci sono pezzi","0","Errore"],a:0,x:"Lo zero è falso."}
],[
{t:"fl",q:"Completa",c:'if x > 0___\n    print("positivo")',o:[":",";",",","."],a:0,x:"I due punti."},
{t:"mc",q:"Che cosa stampa?",c:'x = 0\nif x > 0:\n    print("positivo")\nelif x == 0:\n    print("zero")\nelse:\n    print("negativo")',o:["zero","positivo","negativo","Niente"],a:0,x:"La seconda condizione è vera."},
{t:"mc",q:"Quanti spazi di rientro si usano di solito in Python?",o:["4","1","8","Nessuno"],a:0,x:"Quattro spazi è la convenzione."},
{t:"bk",q:"Componi: altrimenti stampa no",w:["else:",'    print("no")'],z2:["else if:","elif:"],x:"else senza condizione."},
{t:"mc",q:"Che cosa stampa?",c:'name = "Anna"\nif name:\n    print("ok")',o:["ok","Niente","Anna","Errore"],a:0,x:"Una stringa non vuota è vera."},
{t:"mc",q:"Quante volte può comparire else in un if?",o:["Al massimo una, in fondo","Quante vuoi","Solo all'inizio","Mai"],a:0,x:"Gli elif possono essere tanti, l'else uno solo."},
{t:"mc",q:"Che cosa stampa?",c:'t = 35\nif t > 30:\n    print("caldo")\nelse:\n    print("ok")',o:["caldo","ok","35","Errore"],a:0,x:"35 è maggiore di 30."}
],[
{t:"mc",q:"Che cosa stampa?",c:'score = 75\nif score >= 90:\n    grade = "A"\nelif score >= 70:\n    grade = "B"\nelif score >= 50:\n    grade = "C"\nelse:\n    grade = "D"\nprint(grade)',o:["B","C","A","D"],a:0,x:"75 non arriva a 90 ma supera 70."},
{t:"mc",q:"Trova l'errore",c:'x = 5\nif x > 3\n    print("ok")',o:["Mancano i due punti dopo la condizione","print va scritto in maiuscolo","3 va tra virgolette","Non ci sono errori"],a:0,x:"if x > 3:"},
{t:"or",q:"Metti in ordine: stampa Esaurito se lo stock è zero",w:["stock = 0","if stock == 0:",'    print("Esaurito")',"else:",'    print("Disponibile")'],x:"Condizione, blocco vero, else, blocco falso."},
{t:"mc",q:"Che cosa stampa?",c:'x = 7\nif x % 2 == 0:\n    print("pari")\nelse:\n    print("dispari")',o:["dispari","pari","1","Errore"],a:0,x:"7 % 2 vale 1."},
{t:"mc",q:"Che cosa stampa?",c:'a = 5\nb = 5\nif a > b:\n    print("a")\nelif a < b:\n    print("b")\nprint("fine")',o:["fine","a\nfine","b\nfine","Niente"],a:0,x:"Nessuna condizione è vera, e non c'è else: si stampa solo fine."},
{t:"mc",q:"Vuoi stampare large per importi da 100 in su, medium da 50 a 99, small sotto. Quale ordine di condizioni è giusto?",o:[">= 100, poi >= 50, poi else",">= 50, poi >= 100, poi else","< 50, poi >= 100, poi >= 50","L'ordine non conta"],a:0,x:"Dalla condizione più stretta alla più larga."},
{t:"mc",q:"Che cosa stampa?",c:'code = "IT-RM"\nif code.startswith("IT") and len(code) == 5:\n    print("valido")\nelse:\n    print("no")',o:["valido","no","IT","Errore"],a:0,x:"startswith dice se il testo comincia con IT: qui sì, e la lunghezza è 5."}
]);

/* ---------- Piano 7 · Mulinello · for e range ---------- */
const Q7=mkFloor(7,"Mulinello","Il ciclo for e range",RIVO,
"Un villaggio di mulini ad acqua che girano senza sosta, giro dopo giro. Qui si impara a ripetere un'azione.",
mkBoss("Il Mulinello Eterno","pboss7","«Giro, giro, giro… quante volte ho girato? Tu lo sai?»","«Ora giro all'impazzata! Conta i miei giri!»","«Hai contato ogni giro. Passa.»","«Ti ho fatto girare la testa. Torna.»","Pala del Mulinello"),
[
{h:"Ripetere con for",say:"Al Mulinello ogni pala passa sotto l'acqua, una alla volta.",p:["Il ciclo <code>for</code> ripete un blocco <b>per ogni elemento</b> di una sequenza. A ogni giro la variabile del ciclo prende il valore successivo.","Una stringa è una sequenza di caratteri, quindi si può percorrere lettera per lettera."],code:'for letter in "SQL":\n    print(letter)',out:"S\nQ\nL"},
{h:"range: contare",say:"Quante volte deve girare il mulino?",p:["<code>range(n)</code> produce i numeri da <b>0 a n-1</b>. <code>range(a, b)</code> va da a a b-1. <code>range(a, b, passo)</code> salta di passo in passo.","Come nelle fette delle stringhe, la fine è <b>esclusa</b>."],code:'for i in range(3):\n    print("giro", i)\nfor n in range(10, 31, 10):\n    print(n)',out:"giro 0\ngiro 1\ngiro 2\n10\n20\n30"},
{h:"Percorrere i pezzi di un testo",say:"Una riga di dati, pezzo dopo pezzo.",p:["Puoi ciclare sul risultato di <code>.split()</code>: a ogni giro hai un pezzo della riga. È il primo passo per leggere dati separati da virgole o punti e virgola."],code:'line = "Roma;Milano;Napoli"\nfor city in line.split(";"):\n    print(city.upper())',out:"ROMA\nMILANO\nNAPOLI"},
{h:"for e if insieme",say:"Ogni giro può prendere una decisione.",p:["Dentro il ciclo puoi usare tutto ciò che sai, if compreso. Il blocco dell'if è rientrato una volta in più."],code:'for n in range(1, 7):\n    if n % 2 == 0:\n        print(n, "pari")',out:"2 pari\n4 pari\n6 pari"},
{h:"Attrezzi del ciclo",say:"Due piccoli attrezzi che userai spesso.",p:["<code>print(x, end=\"\")</code> stampa senza andare a capo: <code>end</code> dice cosa mettere alla fine al posto dell'a capo, per esempio uno spazio con <code>end=\" \"</code>.","<code>pass</code> è un'istruzione che <b>non fa niente</b>: serve quando la sintassi richiede un blocco ma non hai niente da metterci."],code:'for c in "abc":\n    print(c, end="-")\nprint()',out:"a-b-c-"},
{h:"Errori tipici",say:"Il Mulinello fa girare la testa.",p:["<b>Aspettarsi che range(5) arrivi a 5</b>: si ferma a 4.","<b>Due punti dimenticati</b> dopo il for.","<b>Rientro sbagliato</b>: la riga non rientrata si esegue una volta sola, dopo il ciclo.","<b>Usare la variabile del ciclo fuori</b>: dopo il ciclo vale l'ultimo valore, che spesso non è quello che pensi."]}
],[
{z:1,t:"mc",q:"Che cosa stampa?",c:'for i in range(3):\n    print(i)',o:["0\n1\n2","1\n2\n3","0\n1\n2\n3","3"],a:0,x:"range(3) produce 0, 1, 2."},
{z:1,t:"mc",q:"Quante volte gira questo ciclo?",c:'for i in range(5):\n    print("x")',o:["5","4","6","1"],a:0,x:"Cinque valori: da 0 a 4."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'for c in "ab":\n    print(c)',o:["a\nb","ab","a b","Errore"],a:0,x:"Un carattere per giro."},
{z:1,t:"mc",q:"Che cosa produce range(2, 5)?",o:["2, 3, 4","2, 3, 4, 5","3, 4, 5","2 e 5"],a:0,x:"La fine è esclusa."},
{z:1,t:"mc",q:"Che cosa fa la variabile del ciclo a ogni giro?",o:["Prende l'elemento successivo della sequenza","Resta sempre uguale","Conta gli errori","Si azzera"],a:0,x:"È il valore del giro corrente."},
{z:2,t:"fl",q:"Ripeti 4 volte",c:'for i in ___(4):\n    print(i)',o:["range","len","repeat","times"],a:0,x:"range(4)."},
{z:2,t:"fl",q:"I numeri 1, 2, 3",c:'for n in range(___):\n    print(n)',o:["1, 4","1, 3","0, 3","1, 3, 1"],a:0,x:"Da 1 a 4 escluso."},
{z:2,t:"bk",q:"Componi l'inizio del ciclo sulle città",w:["for","city","in","line.split(\";\")",":"],z2:["of","each"],x:"for elemento in sequenza:"},
{z:2,t:"fl",q:"I numeri pari da 0 a 8",c:'for n in range(0, 9, ___):\n    print(n)',o:["2","1","9","0"],a:0,x:"Il terzo argomento è il passo."},
{z:2,t:"or",q:"Metti in ordine: stampa le lettere in maiuscolo",w:['word = "dati"',"for c in word:","    print(c.upper())"],x:"Ciclo e corpo rientrato."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'for i in range(3):\n    print(i)\nprint("fine")',o:["0\n1\n2\nfine","0\nfine\n1\nfine\n2\nfine","fine","0\n1\n2"],a:0,x:"print(\"fine\") non è rientrato: si esegue dopo il ciclo."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'for n in range(10, 0, -3):\n    print(n)',o:["10\n7\n4\n1","10\n7\n4","9\n6\n3","Niente"],a:0,x:"Un passo negativo conta all'indietro, finché non si arriva a 0 (escluso)."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'for n in range(1, 6):\n    if n % 2 == 1:\n        print(n)',o:["1\n3\n5","2\n4","1\n2\n3\n4\n5","1\n3"],a:0,x:"Solo i dispari."},
{z:3,t:"mc",q:"Trova l'errore",c:'for i in range(3)\n    print(i)',o:["Mancano i due punti","range vuole due argomenti","print va scritto prima","Non ci sono errori"],a:0,x:"for i in range(3):"},
{z:3,t:"mc",q:"Che cosa stampa?",c:'for i in range(3):\n    pass\nprint(i)',o:["2","3","0","Errore"],a:0,x:"Dopo il ciclo la variabile vale l'ultimo valore. pass è un'istruzione che non fa niente."}
],[
{t:"fl",q:"Completa",c:'for letter ___ "ciao":\n    print(letter)',o:["in","of","from","on"],a:0,x:"for … in …"},
{t:"mc",q:"Che cosa stampa?",c:'for i in range(1, 4):\n    print(i * 10)',o:["10\n20\n30","0\n10\n20","10\n20\n30\n40","1\n2\n3"],a:0,x:"1, 2, 3 per dieci."},
{t:"mc",q:"Che cosa produce range(4)?",o:["0, 1, 2, 3","1, 2, 3, 4","0, 1, 2, 3, 4","4"],a:0,x:"Da 0 a n-1."},
{t:"bk",q:"Componi: per ogni i da 0 a 9",w:["for","i","in","range(10)",":"],z2:["range(9)","range(1, 9)"],x:"range(10) dà 0…9."},
{t:"mc",q:"Che cosa stampa?",c:'for c in "Hi":\n    print(c * 2)',o:["HH\nii","Hi\nHi","HHii","Errore"],a:0,x:"Ogni carattere ripetuto due volte."},
{t:"mc",q:"Come si capisce cosa ripete il for?",o:["Dalle righe rientrate sotto","Da una riga end","Dalle parentesi","Ripete tutto il file"],a:0,x:"Il rientro."},
{t:"mc",q:"Quante volte gira for n in range(2, 10, 2)?",o:["4","5","8","10"],a:0,x:"2, 4, 6, 8."}
],[
{t:"mc",q:"Che cosa stampa?",c:'line = "a;b;c"\nfor part in line.split(";"):\n    print(part, end="")',o:["abc","a\nb\nc","a;b;c","a b c"],a:0,x:"end=\"\" dice a print di non andare a capo: i pezzi finiscono sulla stessa riga."},
{t:"mc",q:"Trova l'errore",c:'for n in range(3):\nprint(n)',o:["print non è rientrato: il ciclo è vuoto","range va scritto Range","Manca else","Non ci sono errori"],a:0,x:"Il corpo del for deve essere rientrato."},
{t:"or",q:"Metti in ordine: stampa solo le città che iniziano per M",w:['line = "Roma,Milano,Monza"','for city in line.split(","):','    if city.startswith("M"):',"        print(city)"],x:"for, poi if dentro, poi print dentro l'if."},
{t:"mc",q:"Che cosa stampa?",c:'for i in range(2):\n    for c in "ab":\n        print(i, c)',o:["0 a\n0 b\n1 a\n1 b","0 a\n1 b","a 0\nb 1","0 a\n1 a\n0 b\n1 b"],a:0,x:"Per ogni i, il ciclo interno percorre tutta la stringa."},
{t:"mc",q:"Che cosa stampa?",c:'for n in range(5, 0, -1):\n    print(n, end=" ")',o:["5 4 3 2 1 ","5 4 3 2 1 0 ","0 1 2 3 4 5 ","Niente"],a:0,x:"Conto alla rovescia: lo 0 è escluso."},
{t:"mc",q:"Vuoi stampare i numeri da 1 a 100 compresi. Quale range?",m:1,o:["range(1, 101)","range(1, 100)","range(100)","range(0, 100)"],a:0,x:"La fine è esclusa: serve 101."},
{t:"mc",q:"Che cosa stampa?",c:'for c in "Data":\n    if c in "aeiou":\n        print(c)',o:["a\na","D\nt","a","Data"],a:0,x:"in controlla se un carattere è contenuto in una stringa: le vocali di Data sono due a."}
]);

/* ---------- Piano 8 · Risacca · il ciclo while ---------- */
const Q8=mkFloor(8,"Risacca","Il ciclo while",RIVO,
"Una spiaggia dove le onde tornano e ritornano finché la marea non cambia. Qui si impara a ripetere finché una condizione è vera.",
mkBoss("Il Leviatano della Risacca","pboss8","«Le mie onde non finiscono mai… a meno che tu non sappia quando fermarle.»","«La marea sale! Ripeto all'infinito!»","«Hai fermato la marea al momento giusto. Passa.»","«Sei rimasto intrappolato tra le onde. Torna.»","Scaglia del Leviatano"),
[
{h:"while: finché",say:"Alla Risacca le onde tornano finché la marea è alta.",p:["<code>while condizione:</code> ripete il blocco <b>finché</b> la condizione è vera. A ogni giro la condizione viene ricontrollata.","Si usa quando <b>non sai in anticipo</b> quante volte ripetere: finché ci sono pagine da scaricare, finché un valore non supera una soglia."],code:'n = 1\nwhile n <= 3:\n    print(n)\n    n += 1',out:"1\n2\n3"},
{h:"Il ciclo deve finire",say:"Ogni marea deve calare.",p:["Dentro il ciclo qualcosa deve <b>cambiare</b> la condizione, altrimenti il while gira <b>per sempre</b> (ciclo infinito) e il programma non termina.","Lo schema tipico: una variabile di partenza, la condizione, l'aggiornamento in fondo al blocco."]},
{h:"for o while?",say:"Due onde diverse per due mari diversi.",p:["<b>for</b>: quando percorri una sequenza o sai quante volte ripetere.","<b>while</b>: quando ripeti finché succede qualcosa, senza sapere quante volte.","Esempio: quanti anni servono perché un capitale di 1000 al 10% superi 2000? Non lo sai prima: while."],code:'capital = 1000\nyears = 0\nwhile capital < 2000:\n    capital *= 1.10\n    years += 1\nprint(years)',out:"8"},
{h:"Contare all'indietro",say:"Anche le onde si ritirano.",p:["La variabile può scendere invece di salire. Attenzione alla condizione: <code>while n > 0</code> si ferma prima dello zero, <code>while n >= 0</code> lo include."],code:'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Via!")',out:"3\n2\n1\nVia!"},
{h:"Errori tipici",say:"Il Leviatano ama i cicli senza fine.",p:["<b>Aggiornamento dimenticato</b>: <code>n += 1</code> mancante, ciclo infinito.","<b>Aggiornamento fuori dal blocco</b>: se non è rientrato, si esegue solo dopo il ciclo, cioè mai.","<b>Condizione già falsa</b>: il blocco non viene eseguito nemmeno una volta.","<b>Errore di uno</b>: &lt; o &lt;= cambiano il numero di giri."]}
],[
{z:1,t:"mc",q:"Che cosa fa while?",o:["Ripete finché la condizione è vera","Ripete un numero fisso di volte","Esegue una volta sola","Ferma il programma"],a:0,x:"La condizione si ricontrolla a ogni giro."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'n = 0\nwhile n < 2:\n    print(n)\n    n += 1',o:["0\n1","0\n1\n2","1\n2","Niente"],a:0,x:"Si ferma quando n arriva a 2."},
{z:1,t:"mc",q:"Che cosa succede se dentro il while niente cambia la condizione?",o:["Il ciclo non finisce mai","Si ferma dopo 10 giri","Python lo salta","Dà subito errore"],a:0,x:"È un ciclo infinito."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'n = 5\nwhile n < 3:\n    print(n)\nprint("fine")',o:["fine","5\nfine","Niente","Ciclo infinito"],a:0,x:"La condizione è falsa da subito: il blocco non si esegue."},
{z:1,t:"mc",q:"Quando conviene while invece di for?",o:["Quando non sai quante volte ripetere","Quando percorri una stringa","Sempre","Mai"],a:0,x:"Ripeti finché succede qualcosa."},
{z:2,t:"fl",q:"Ripeti finché n è minore di 10",c:'___ n < 10:\n    n += 1',o:["while","for","if","until"],a:0,x:"while."},
{z:2,t:"fl",q:"Fai avanzare il ciclo",c:'i = 0\nwhile i < 3:\n    print(i)\n    i ___ 1',o:["+=","=","==","-="],a:0,x:"Senza aggiornamento il ciclo non finisce."},
{z:2,t:"or",q:"Metti in ordine: conto alla rovescia da 3",w:["n = 3","while n > 0:","    print(n)","    n -= 1"],x:"Partenza, condizione, corpo, aggiornamento."},
{z:2,t:"bk",q:"Componi la condizione: finché il capitale è sotto 2000",w:["while","capital","<","2000",":"],z2:["if","until"],x:"while capital < 2000:"},
{z:2,t:"fl",q:"Includi anche lo zero nel conto alla rovescia",c:'n = 2\nwhile n ___ 0:\n    print(n)\n    n -= 1',o:[">=",">","<","=="],a:0,x:"Con >= il ciclo stampa anche 0."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'n = 1\nwhile n < 20:\n    n *= 2\nprint(n)',o:["32","16","20","64"],a:0,x:"1, 2, 4, 8, 16, 32: il ciclo si ferma quando n non è più sotto 20."},
{z:3,t:"mc",q:"Trova l'errore",c:'i = 0\nwhile i < 3:\n    print(i)\ni += 1',o:["i += 1 non è rientrato: ciclo infinito","while vuole range","print va dopo","Non ci sono errori"],a:0,x:"L'aggiornamento deve stare dentro il blocco."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'stock = 10\ndays = 0\nwhile stock > 0:\n    stock -= 3\n    days += 1\nprint(days, stock)',o:["4 -2","3 1","4 0","3 -2"],a:0,x:"10, 7, 4, 1, -2: quattro giorni, e lo stock va sotto zero."},
{z:3,t:"mc",q:"Quante volte stampa?",c:'n = 0\nwhile n <= 4:\n    print(n)\n    n += 2',o:["3","2","5","4"],a:0,x:"0, 2, 4."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'word = "data"\ni = 0\nwhile i < len(word):\n    print(word[i].upper(), end="")\n    i += 1',o:["DATA","D\nA\nT\nA","data","Errore"],a:0,x:"Un indice che avanza percorre la stringa; end=\"\" tiene tutto sulla stessa riga."}
],[
{t:"fl",q:"Completa",c:'while n > 0___\n    n -= 1',o:[":",";","do","then"],a:0,x:"I due punti."},
{t:"mc",q:"Che cosa stampa?",c:'n = 3\nwhile n > 0:\n    n -= 1\nprint(n)',o:["0","1","-1","3"],a:0,x:"Il ciclo si ferma quando n arriva a 0."},
{t:"mc",q:"Che cosa succede?",c:'n = 1\nwhile n > 0:\n    print("ciao")',o:["Ciclo infinito: n non cambia mai","Stampa ciao una volta","Errore subito","Niente"],a:0,norun:1,x:"Manca l'aggiornamento."},
{t:"bk",q:"Componi: aumenta il contatore di uno",w:["count","+=","1"],z2:["=+","++"],x:"count += 1."},
{t:"mc",q:"Che cosa stampa?",c:'x = 10\nwhile x > 7:\n    x -= 1\n    print(x)',o:["9\n8\n7","10\n9\n8","9\n8","8\n7"],a:0,x:"Si stampa dopo aver tolto 1."},
{t:"mc",q:"Che cosa serve sempre in un while ben scritto?",o:["Qualcosa che prima o poi rende falsa la condizione","Un range","Un if","Una stringa"],a:0,x:"Altrimenti non finisce."},
{t:"mc",q:"Che cosa stampa?",c:'n = 0\nwhile n < 0:\n    n += 1\nprint(n)',o:["0","1","-1","Errore"],a:0,x:"La condizione è falsa da subito."}
],[
{t:"mc",q:"Che cosa stampa?",c:'capital = 100\nyears = 0\nwhile capital < 150:\n    capital += 20\n    years += 1\nprint(years, capital)',o:["3 160","2 140","3 150","4 180"],a:0,x:"100, 120, 140, 160: tre anni."},
{t:"mc",q:"Trova l'errore",c:'n = 5\nwhile n > 0:\n    print(n)\n    n += 1',o:["n cresce invece di scendere: ciclo infinito","Mancano i due punti","print va prima del while","Non ci sono errori"],a:0,x:"Serve n -= 1."},
{t:"or",q:"Metti in ordine: quante volte raddoppiare 1 per superare 100",w:["n = 1","steps = 0","while n <= 100:","    n *= 2","    steps += 1","print(steps)"],x:"Risultato: 7 (128)."},
{t:"mc",q:"Che cosa stampa il codice della domanda precedente?",o:["7","6","8","100"],a:0,x:"1, 2, 4, 8, 16, 32, 64, 128: sette raddoppi."},
{t:"mc",q:"Che cosa stampa?",c:'n = 10\nwhile n > 0:\n    n -= 4\nprint(n)',o:["-2","2","0","-4"],a:0,x:"10, 6, 2, -2."},
{t:"mc",q:"Vuoi ripetere finché il testo letto non è vuoto. Quale condizione?",m:1,o:["while text:","while text == \"\":","while not text:","while len(text) == 0:"],a:0,x:"Una stringa non vuota è vera."},
{t:"mc",q:"Che cosa stampa?",c:'i = 0\ntotal = 0\nwhile i < 4:\n    total += i\n    i += 1\nprint(total)',o:["6","10","4","3"],a:0,x:"0 + 1 + 2 + 3."}
]);

/* ---------- Piano 9 · Diga · break, continue ed else dei cicli ---------- */
const Q9=mkFloor(9,"Diga","break, continue ed else dei cicli",RIVO,
"Una grande diga di ghiaccio che apre e chiude le paratie a comando. Qui si impara a fermare un ciclo o a saltare un giro.",
mkBoss("Il Custode della Diga","pboss9","«Io decido quando l'acqua passa e quando si ferma. E tu?»","«Apro tutte le paratie! Fermami, se ci riesci!»","«Hai governato la diga. Passa.»","«L'acqua ti ha travolto. Torna.»","Chiave della Diga"),
[
{h:"break: fermati",say:"Alla Diga si chiudono le paratie al momento giusto.",p:["<code>break</code> <b>interrompe</b> subito il ciclo, for o while, e il programma continua dopo il ciclo.","Si usa quando hai trovato quello che cercavi e non serve continuare."],code:'for n in range(1, 10):\n    if n * n > 20:\n        print("primo:", n)\n        break',out:"primo: 5"},
{h:"continue: salta il giro",say:"A volte una sola goccia va lasciata passare.",p:["<code>continue</code> salta <b>il resto del giro</b> corrente e passa al successivo.","È comodo per ignorare valori da scartare, come righe vuote o dati non validi."],code:'line = "Roma,,Milano,"\nfor city in line.split(","):\n    if city == "":\n        continue\n    print(city)',out:"Roma\nMilano"},
{h:"while True con break",say:"Il trucco del guardiano.",p:["Uno schema frequente: <code>while True:</code> ripete per sempre, e un <code>break</code> dentro decide quando uscire. È utile quando la condizione di uscita si capisce solo a metà del giro."],code:'n = 0\nwhile True:\n    n += 7\n    if n % 5 == 0:\n        break\nprint(n)',out:"35"},
{h:"else dei cicli",say:"Il segreto che pochi conoscono.",p:["Un ciclo può avere un <code>else</code>: si esegue se il ciclo è finito <b>senza break</b>. Serve per dire «ho cercato tutto e non ho trovato»."],code:'for c in "SQL":\n    if c == "X":\n        print("trovata")\n        break\nelse:\n    print("non trovata")',out:"non trovata"},
{h:"Errori tipici",say:"La Diga non perdona gli sbadati.",p:["<b>break dentro due cicli</b>: esce solo da quello più interno.","<b>continue prima dell'aggiornamento in un while</b>: se <code>n += 1</code> è dopo il continue, il ciclo non avanza più.","<b>else allineato male</b>: l'else del ciclo va allineato al for, non all'if."]}
],[
{z:1,t:"mc",q:"Che cosa fa break?",o:["Esce subito dal ciclo","Salta al giro successivo","Ferma il programma","Ricomincia il ciclo"],a:0,x:"Il programma prosegue dopo il ciclo."},
{z:1,t:"mc",q:"Che cosa fa continue?",o:["Salta il resto del giro e passa al successivo","Esce dal ciclo","Ripete lo stesso giro","Niente"],a:0,x:"Il ciclo continua dal giro dopo."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'for i in range(5):\n    if i == 2:\n        break\n    print(i)',o:["0\n1","0\n1\n2","0\n1\n3\n4","2"],a:0,x:"Al 2 il ciclo si interrompe prima di stampare."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'for i in range(4):\n    if i == 2:\n        continue\n    print(i)',o:["0\n1\n3","0\n1","0\n1\n2\n3","3"],a:0,x:"Il 2 viene saltato."},
{z:1,t:"mc",q:"Quando si esegue l'else di un for?",o:["Quando il ciclo finisce senza break","Quando c'è un break","A ogni giro","Mai"],a:0,x:"«Ho cercato tutto e non ho trovato»."},
{z:2,t:"fl",q:"Esci dal ciclo quando trovi la città",c:'for city in cities.split(","):\n    if city == "Roma":\n        ___',o:["break","continue","stop","exit"],a:0,x:"break."},
{z:2,t:"fl",q:"Salta i pezzi vuoti",c:'for p in line.split(";"):\n    if p == "":\n        ___\n    print(p)',o:["continue","break","pass","skip"],a:0,x:"continue."},
{z:2,t:"bk",q:"Componi l'inizio di un ciclo infinito",w:["while","True",":"],z2:["true","1:"],x:"while True:"},
{z:2,t:"or",q:"Metti in ordine: cerca la Z e dì se non c'è",w:['for c in "SQL":','    if c == "Z":','        print("trovata")',"        break","else:",'    print("assente")'],x:"L'else si allinea al for."},
{z:2,t:"fl",q:"Fermati al primo multiplo di 4 maggiore di 10",c:'n = 10\nwhile True:\n    n += 1\n    if n % 4 == 0:\n        ___\nprint(n)',o:["break","continue","n += 4","exit"],a:0,x:"Stampa 12."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'n = 0\nwhile n < 10:\n    n += 3\n    if n == 6:\n        continue\n    print(n)',o:["3\n9\n12","3\n6\n9","3\n9","3\n6\n9\n12"],a:0,x:"Il 6 viene saltato; il ciclo prosegue finché n è sotto 10, poi stampa anche 12."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'for i in range(2):\n    for j in range(3):\n        if j == 1:\n            break\n        print(i, j)',o:["0 0\n1 0","0 0","0 0\n0 1\n1 0\n1 1","Niente"],a:0,x:"break esce solo dal ciclo interno: il ciclo esterno continua."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'for c in "Data":\n    if c == "t":\n        print("trovata")\n        break\nelse:\n    print("assente")',o:["trovata","assente","trovata\nassente","Niente"],a:0,x:"Con il break l'else non si esegue."},
{z:3,t:"mc",q:"Trova l'errore",c:'i = 0\nwhile i < 5:\n    if i == 2:\n        continue\n    print(i)\n    i += 1',o:["Al 2 continue salta l'aggiornamento: ciclo infinito","continue non si usa nel while","Mancano i due punti","Non ci sono errori"],a:0,norun:1,x:"i resta 2 per sempre. L'aggiornamento va prima del continue."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'line = "12,x,7,,5"\ntotal = 0\nfor p in line.split(","):\n    if p == "" or p == "x":\n        continue\n    total += int(p)\nprint(total)',o:["24","19","12","Errore"],a:0,x:"Si sommano solo 12, 7 e 5."}
],[
{t:"fl",q:"Completa",c:'for i in range(10):\n    if i == 3:\n        ___\n    print(i)',o:["break","stop","end","exit()"],a:0,x:"Stampa 0, 1, 2."},
{t:"mc",q:"Che cosa stampa?",c:'for c in "abc":\n    if c == "b":\n        continue\n    print(c)',o:["a\nc","a","a\nb\nc","b"],a:0,x:"La b è saltata."},
{t:"mc",q:"Da quanti cicli esce break se ci sono due cicli uno dentro l'altro?",o:["Solo da quello in cui si trova","Da tutti e due","Dal più esterno","Da nessuno"],a:0,x:"Il più interno."},
{t:"bk",q:"Componi: se il valore è negativo, salta il giro",w:["if","value < 0",":","continue"],z2:["break","value =< 0"],x:"continue."},
{t:"mc",q:"Che cosa stampa?",c:'for i in range(3):\n    pass\nelse:\n    print("finito")',o:["finito","Niente","0\n1\n2","Errore"],a:0,x:"Nessun break: l'else si esegue."},
{t:"mc",q:"Che cosa fa while True da solo, senza break?",o:["Gira per sempre","Gira una volta","Dà errore","Non parte"],a:0,x:"Serve un break per uscire."},
{t:"mc",q:"Che cosa stampa?",c:'n = 0\nwhile True:\n    n += 1\n    if n == 3:\n        break\nprint(n)',o:["3","2","4","Ciclo infinito"],a:0,x:"Esce quando n vale 3."}
],[
{t:"mc",q:"Che cosa stampa?",c:'for n in range(2, 20):\n    if n % 7 == 0:\n        print(n)\n        break\nelse:\n    print("nessuno")',o:["7","7\n14","nessuno","7\nnessuno"],a:0,x:"Il primo multiplo di 7 è 7, poi break."},
{t:"mc",q:"Trova l'errore",c:'for c in "abc":\n    if c == "b":\n        print("ok")\n        break\n    else:\n        print("no")',o:["L'else è allineato all'if, non al for: stampa no a ogni giro diverso da b","break non si usa nel for","Mancano i due punti","Non ci sono errori"],a:0,x:"Per l'else del ciclo va allineato al for."},
{t:"or",q:"Metti in ordine: somma i numeri della riga ignorando i testi vuoti",w:["total = 0",'for p in "4,,6".split(","):','    if p == "":',"        continue","    total += int(p)","print(total)"],x:"Risultato: 10."},
{t:"mc",q:"Che cosa stampa?",c:'n = 1\nwhile True:\n    n *= 3\n    if n > 50:\n        break\nprint(n)',o:["81","27","54","243"],a:0,x:"3, 9, 27, 81."},
{t:"mc",q:"Che cosa stampa?",c:'for i in range(3):\n    for j in range(3):\n        if j > i:\n            break\n        print(i, j, end=" ")',o:["0 0 1 0 1 1 2 0 2 1 2 2 ","0 0 1 1 2 2 ","0 0 0 1 0 2 ","Niente"],a:0,x:"Per ogni i il ciclo interno si ferma quando j supera i."},
{t:"mc",q:"Vuoi controllare se in un codice c'è almeno una cifra e dirlo una volta sola. Quale schema?",o:["for con break quando trovi la cifra ed else per il caso «nessuna»","while infinito senza break","continue su ogni carattere","Un if fuori dal ciclo"],a:0,x:"for … break … else."},
{t:"mc",q:"Che cosa stampa?",c:'line = "ok,ok,ERR,ok"\npos = 0\nfor p in line.split(","):\n    if p == "ERR":\n        print("errore alla posizione", pos)\n        break\n    pos += 1',o:["errore alla posizione 2","errore alla posizione 3","Niente","errore alla posizione 1"],a:0,x:"Il contatore parte da 0: ERR è il terzo pezzo, posizione 2."}
]);

/* ---------- Piano 10 · Gorgo · cicli annidati e accumulatori ---------- */
const Q10=mkFloor(10,"Gorgo","Cicli annidati e accumulatori",RIVO,
"Un vortice al centro del lago dove le correnti girano una dentro l'altra. Qui si impara a raccogliere risultati mentre si cicla.",
mkBoss("Il Kraken del Gorgo","pboss10","«I miei tentacoli girano uno dentro l'altro. Sai contare tutte le volte che ti stringo?»","«Il gorgo si stringe! Ogni giro ne contiene un altro!»","«Hai contato ogni spira. L'isola è tua.»","«Il gorgo ti ha inghiottito. Torna.»","Tentacolo del Kraken"),
[
{h:"Gli accumulatori",say:"Al Gorgo ogni giro porta qualcosa a riva.",p:["Un <b>accumulatore</b> è una variabile che <b>parte da un valore iniziale</b> prima del ciclo e viene aggiornata a ogni giro: una somma, un conteggio, un massimo, un testo che cresce.","È lo schema base di ogni elaborazione di dati: leggi le righe una per una e aggiorni i totali."],code:'line = "40,120,60,25"\ntotal = 0\ncount = 0\nfor p in line.split(","):\n    total += int(p)\n    count += 1\nprint(total, count, total / count)',out:"245 4 61.25"},
{h:"Massimo e minimo a mano",say:"Il pesce più grande del gorgo.",p:["Per trovare il massimo: parti dal primo valore e a ogni giro, se il valore corrente è più grande, lo tieni. Più avanti userai funzioni già pronte, ma la logica è questa."],code:'values = "40,120,60,25".split(",")\nbest = int(values[0])\nfor p in values:\n    if int(p) > best:\n        best = int(p)\nprint(best)',out:"120"},
{h:"Contare con una condizione",say:"Non tutti i pesci finiscono nella rete.",p:["Spesso si conta solo ciò che rispetta una condizione: l'accumulatore cresce solo dentro l'if. È l'equivalente in Python di <code>COUNT(CASE WHEN … THEN 1 END)</code>."],code:'statuses = "paid,shipped,paid,cancelled,paid"\npaid = 0\nfor s in statuses.split(","):\n    if s == "paid":\n        paid += 1\nprint(paid)',out:"3"},
{h:"Cicli annidati",say:"Correnti dentro correnti.",p:["Un ciclo dentro un altro: per <b>ogni</b> giro del ciclo esterno, il ciclo interno fa <b>tutti</b> i suoi giri. Con 3 giri esterni e 4 interni il corpo interno si esegue 12 volte.","Si usano per combinazioni, griglie e tabelle (come un CROSS JOIN)."],code:'for row in range(1, 4):\n    line = ""\n    for col in range(1, 4):\n        line += str(row * col) + " "\n    print(line)',out:"1 2 3 \n2 4 6 \n3 6 9 "},
{h:"Errori tipici",say:"Il Kraken stringe chi sbaglia il punto di partenza.",p:["<b>Accumulatore dentro il ciclo</b>: se scrivi <code>total = 0</code> dentro il for, si azzera a ogni giro.","<b>Partire da 0 per un minimo</b>: con valori positivi il minimo resterebbe 0. Parti dal primo valore.","<b>Dividere per zero</b> nella media quando non ci sono righe.","<b>Testo non convertito</b>: i pezzi di split sono stringhe, vanno convertiti con int o float."]}
],[
{z:1,t:"mc",q:"Che cos'è un accumulatore?",o:["Una variabile aggiornata a ogni giro di un ciclo","Un ciclo dentro un altro","Un tipo di stringa","Un errore"],a:0,x:"Somme, conteggi, massimi."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)',o:["6","3","10","4"],a:0,x:"1 + 2 + 3."},
{z:1,t:"mc",q:"Quante volte si esegue print?",c:'for a in range(2):\n    for b in range(3):\n        print(a, b)',o:["6","5","3","2"],a:0,x:"2 × 3."},
{z:1,t:"mc",q:"Dove si inizializza un accumulatore?",o:["Prima del ciclo","Dentro il ciclo","Dopo il ciclo","Non serve"],a:0,x:"Altrimenti si azzera a ogni giro."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'count = 0\nfor c in "banana":\n    if c == "a":\n        count += 1\nprint(count)',o:["3","2","6","1"],a:0,x:"Tre a."},
{z:2,t:"fl",q:"Inizializza la somma",c:'total = ___\nfor p in "1,2,3".split(","):\n    total += int(p)',o:["0","\"\"","1","None"],a:0,x:"Una somma parte da 0."},
{z:2,t:"fl",q:"Converti ogni pezzo prima di sommare",c:'for p in line.split(","):\n    total += ___(p)',o:["int","str","len","bool"],a:0,x:"I pezzi di split sono stringhe."},
{z:2,t:"bk",q:"Componi: conta solo gli ordini pagati",w:['if s == "paid":',"    paid += 1"],z2:["paid = 0","paid = 1"],x:"L'accumulatore cresce dentro l'if."},
{z:2,t:"or",q:"Metti in ordine: media dei valori della riga",w:['line = "2,4,6"',"total = 0","count = 0",'for p in line.split(","):',"    total += int(p)","    count += 1","print(total / count)"],x:"Risultato: 4.0."},
{z:2,t:"fl",q:"Costruisci un testo che cresce",c:'result = ""\nfor c in "abc":\n    result ___ c.upper()\nprint(result)',o:["+=","=","*=","-="],a:0,x:"Stampa ABC."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'for p in "5,9,3".split(","):\n    total = 0\n    total += int(p)\nprint(total)',o:["3","17","0","9"],a:0,x:"total si azzera a ogni giro: resta solo l'ultimo valore."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'best = 0\nfor p in "-5,-2,-9".split(","):\n    if int(p) > best:\n        best = int(p)\nprint(best)',o:["0","-2","-5","-9"],a:0,x:"Partendo da 0 nessun valore negativo lo supera: bisognava partire dal primo valore."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'n = 0\nfor i in range(3):\n    for j in range(i):\n        n += 1\nprint(n)',o:["3","9","6","0"],a:0,x:"i = 0: 0 giri; i = 1: 1 giro; i = 2: 2 giri."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'line = "paid:40,paid:25,cancelled:80"\ntotal = 0\nfor item in line.split(","):\n    status = item.split(":")[0]\n    amount = int(item.split(":")[1])\n    if status == "paid":\n        total += amount\nprint(total)',o:["65","145","40","80"],a:0,x:"Si sommano solo gli importi pagati: 40 + 25."},
{z:3,t:"mc",q:"Trova l'errore",c:'line = ""\ntotal = 0\ncount = 0\nfor p in line.split(","):\n    if p == "":\n        continue\n    total += int(p)\n    count += 1\nprint(total / count)',o:["Nessun valore valido: count resta 0 e la divisione dà ZeroDivisionError","continue non è ammesso","total va inizializzato a 1","Non ci sono errori"],a:0,x:"Prima di dividere va controllato che count sia maggiore di 0."}
],[
{t:"fl",q:"Completa: conta i giri",c:'count = 0\nfor i in range(5):\n    count ___ 1',o:["+=","=","==","-="],a:0,x:"count += 1."},
{t:"mc",q:"Che cosa stampa?",c:'total = 0\nfor p in "10,20".split(","):\n    total += int(p)\nprint(total)',o:["30","1020","2","Errore"],a:0,x:"10 + 20."},
{t:"mc",q:"Quante volte si esegue il corpo interno con 4 giri esterni e 5 interni?",o:["20","9","5","4"],a:0,x:"4 × 5."},
{t:"bk",q:"Componi: aggiungi l'importo alla somma",w:["total","+=","int(p)"],z2:["=","str(p)"],x:"Accumulare dopo aver convertito."},
{t:"mc",q:"Che cosa stampa?",c:'s = ""\nfor i in range(3):\n    s += str(i)\nprint(s)',o:["012","3","0 1 2","Errore"],a:0,x:"Un testo che cresce."},
{t:"mc",q:"Che cosa stampa?",c:'big = 0\nfor p in "3,8,5".split(","):\n    if int(p) > 4:\n        big += 1\nprint(big)',o:["2","1","3","13"],a:0,x:"8 e 5."},
{t:"mc",q:"Perché per il massimo conviene partire dal primo valore e non da 0?",o:["Se i valori sono tutti negativi, 0 resterebbe il massimo","Perché 0 non è un numero","È più veloce","Non conviene"],a:0,x:"Il punto di partenza deve essere un valore reale."}
],[
{t:"mc",q:"Che cosa stampa?",c:'orders = "Roma:40,Milano:120,Roma:60"\nroma = 0\nfor o in orders.split(","):\n    city = o.split(":")[0]\n    if city == "Roma":\n        roma += int(o.split(":")[1])\nprint(roma)',o:["100","220","40","60"],a:0,x:"Somma degli importi di Roma: 40 + 60."},
{t:"mc",q:"Trova l'errore",c:'low = 0\nfor p in "40,25,60".split(","):\n    if int(p) < low:\n        low = int(p)\nprint(low)',o:["Partendo da 0 il minimo di valori positivi resta 0","< va scritto <=","split vuole ;","Non ci sono errori"],a:0,x:"Bisogna partire dal primo valore."},
{t:"or",q:"Metti in ordine: conta le coppie (riga, colonna) con somma pari",w:["count = 0","for r in range(3):","    for c in range(3):","        if (r + c) % 2 == 0:","            count += 1","print(count)"],x:"Risultato: 5."},
{t:"mc",q:"Che cosa stampa il codice della domanda precedente?",o:["5","4","9","3"],a:0,x:"(0,0) (0,2) (1,1) (2,0) (2,2)."},
{t:"mc",q:"Che cosa stampa?",c:'text = "a1b22c333"\ndigits = 0\nletters = 0\nfor ch in text:\n    if ch.isdigit():\n        digits += 1\n    else:\n        letters += 1\nprint(digits, letters)',o:["6 3","3 6","9 0","3 3"],a:0,x:"isdigit dice se un carattere è una cifra: sei cifre e tre lettere."},
{t:"mc",q:"Vuoi la media degli importi pagati di una riga «stato:importo». Che cosa ti serve?",o:["Due accumulatori, somma e conteggio, aggiornati solo per paid","Un solo accumulatore inizializzato dentro il ciclo","Un ciclo annidato","Un while True senza break"],a:0,x:"Somma e conteggio, poi una divisione controllata."},
{t:"mc",q:"Che cosa stampa?",c:'total = 0\nfor i in range(1, 4):\n    for j in range(1, 4):\n        if i == j:\n            total += i * j\nprint(total)',o:["14","36","6","9"],a:0,x:"1 + 4 + 9: solo la diagonale."}
]);

PYFLOORS.push(Q6,Q7,Q8,Q9,Q10);
