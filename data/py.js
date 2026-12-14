/* DataLearn · percorso Python */
window.DL_PY=[
{id:"p1",t:"Variabili e tipi",d:"int, float, str, bool, None",th:[
"Una variabile è un nome che punta a un valore: <code>x = 5</code>. I tipi base sono <b>int</b> (interi), <b>float</b> (decimali), <b>str</b> (testo), <b>bool</b> (True/False) e <b>None</b> (nessun valore, come NULL in SQL).",
"Per convertire da un tipo all'altro: <code>int(\"42\")</code>, <code>float(\"3.5\")</code>, <code>str(10)</code>. Con <code>type(x)</code> vedi il tipo.",
{c:"rows = 1200\nprice = 9.99\ntable = \"sales\"\nis_loaded = False\nprint(type(price))"},
"In Python contano le maiuscole e l'indentazione (gli spazi a inizio riga)."],ex:[
{t:"mc",q:"Cosa restituisce type(3.0)?",m:1,o:["float","int","str","double"],a:0,x:"Il punto decimale lo rende un float, anche se il valore è intero."},
{t:"mc",q:"Cosa stampa?",c:'x = "5"\ny = 2\nprint(x * y)',m:1,o:["55","10","Errore","7"],a:0,x:"x è una stringa: moltiplicare una stringa per un intero la ripete. Per ottenere 10 serve int(x) * y."},
{t:"fl",q:"Converti la stringa in intero",c:'n = ___("42")',o:["int","integer","toInt","number"],a:0,x:"int() converte in intero. Leggendo dati da CSV o API ti capita continuamente."},
{t:"mc",q:"Quale valore rappresenta 'nessun valore', come NULL in SQL?",m:1,o:["None","null","NaN","empty"],a:0,x:"None è il nulla di Python. In pandas i mancanti numerici diventano spesso NaN, ma il concetto è quello."},
{t:"bk",q:"Calcola il prezzo IVA inclusa",w:["price_vat","=","price","*","1.22"],z:["==","+"],x:"Un solo = assegna, == confronta."},
{t:"mc",q:"Quanto valgono 7 // 2 e 7 / 2?",m:1,o:["3 e 3.5","3.5 e 3","3 e 3","Errore"],a:0,x:"// è la divisione intera, / restituisce sempre un float. % dà il resto (7 % 2 = 1)."}]},

{id:"p2",t:"Liste e cicli",d:"Indici, slicing, for, range",th:[
"Una <b>lista</b> è una sequenza ordinata: <code>cities = [\"Roma\", \"Milano\"]</code>. L'indice parte da 0, <code>[-1]</code> è l'ultimo elemento, <code>[1:3]</code> prende dall'indice 1 al 3 escluso.",
"Metodi utili: <code>append()</code>, <code>len()</code>, <code>sorted()</code>. Con <b>for</b> scorri gli elementi uno a uno; <code>range(n)</code> genera 0, 1, …, n-1.",
{c:"files = [\"jan.csv\", \"feb.csv\"]\nfiles.append(\"mar.csv\")\nfor f in files:\n    print(\"Carico\", f)\nprint(len(files))"}],ex:[
{t:"mc",q:"Cosa stampa?",c:"nums = [10, 20, 30, 40]\nprint(nums[1:3])",m:1,o:["[20, 30]","[10, 20, 30]","[20, 30, 40]","[10, 20]"],a:0,x:"Lo slicing include l'inizio ed esclude la fine: indici 1 e 2."},
{t:"bk",q:"Stampa ogni città della lista",w:["for","c","in","cities:","print(c)"],z:["while","each"],x:"Il ciclo for prende un elemento alla volta e lo mette in c. Nel codice vero print(c) va a capo e rientra di 4 spazi."},
{t:"fl",q:"Aggiungi Roma in fondo alla lista",c:'cities.___("Roma")',o:["append","add","push","insert"],a:0,x:"append aggiunge in coda. insert(i, x) richiede anche la posizione; add è dei set e push non esiste."},
{t:"mc",q:"Con nums = [3, 6, 9], quanto vale nums[-1]?",m:1,o:["9","3","Errore","[9]"],a:0,x:"Gli indici negativi contano dalla fine: -1 è l'ultimo elemento."},
{t:"mc",q:"Cosa stampa?",c:"total = 0\nfor n in [5, 10, 15]:\n    total += n\nprint(total)",m:1,o:["30","15","0","[5, 10, 15]"],a:0,x:"total += n è un modo breve per scrivere total = total + n. È un accumulatore, come un SUM."},
{t:"mc",q:"Quali numeri genera range(3)?",m:1,o:["0, 1, 2","1, 2, 3","0, 1, 2, 3","3"],a:0,x:"Parte da 0 e si ferma prima di 3."}]},

{id:"p3",t:"Dizionari",d:"Chiavi, valori, righe e JSON",th:[
"Un <b>dizionario</b> associa chiavi a valori: <code>row = {\"id\": 7, \"city\": \"Roma\"}</code>. Leggi con <code>row[\"city\"]</code>; se la chiave potrebbe mancare usa <code>row.get(\"city\", default)</code>.",
"Una lista di dizionari è come una tabella: ogni dizionario è una riga. È anche la forma tipica dei JSON che arrivano dalle API.",
{c:"row = {\"id\": 7, \"city\": \"Roma\"}\nrow[\"country\"] = \"IT\"\nfor key, value in row.items():\n    print(key, value)"}],ex:[
{t:"mc",q:"Cosa stampa?",c:'row = {"id": 7, "city": "Roma"}\nprint(row["city"])',m:1,o:["Roma","city","7","Errore"],a:0,x:"Fra parentesi quadre metti la chiave e ottieni il valore."},
{t:"fl",q:"Leggi country, con 'IT' se la chiave manca",c:'country = row.___("country", "IT")',o:["get","find","read","fetch"],a:0,x:"get non va in errore se la chiave non c'è: restituisce il valore predefinito, o None se non ne indichi uno."},
{t:"bk",q:"Scorri chiavi e valori",w:["for","k,","v","in","row.items():"],z:["row.keys():","each"],x:"items() restituisce coppie (chiave, valore); keys() solo le chiavi."},
{t:"mc",q:"Cosa succede con row[\"email\"] se la chiave non esiste?",o:["KeyError","Restituisce None","Restituisce una stringa vuota","Crea la chiave"],a:0,x:"Con le parentesi quadre una chiave mancante dà errore; con .get() no."},
{t:"mc",q:"Cosa ricorda una lista di dizionari come [{\"id\": 1}, {\"id\": 2}]?",o:["Le righe di una tabella, o un JSON da API","Una colonna","Una funzione","Un file CSV binario"],a:0,x:"Puoi passarla direttamente a pd.DataFrame(lista) e ottenere una tabella."},
{t:"mc",q:"Cosa stampa?",c:'counts = {}\nfor c in ["a", "b", "a"]:\n    counts[c] = counts.get(c, 0) + 1\nprint(counts)',m:1,o:["{'a': 2, 'b': 1}","{'a': 1, 'b': 1}","['a', 'b']","Errore"],a:0,x:"È un conteggio per chiave, l'equivalente di GROUP BY con COUNT(*)."}]},

{id:"p4",t:"Condizioni e funzioni",d:"if, elif, def, return",th:[
"<b>if</b> / <b>elif</b> / <b>else</b> eseguono codice diverso a seconda di una condizione. Si combinano con <code>and</code>, <code>or</code>, <code>not</code>, <code>in</code>.",
"Con <b>def</b> crei una funzione: un blocco riutilizzabile che riceve parametri e restituisce un valore con <b>return</b>. I parametri possono avere un valore predefinito.",
{c:"def classify(amount, threshold=1000):\n    if amount >= threshold:\n        return \"big\"\n    elif amount >= 100:\n        return \"medium\"\n    return \"small\"\n\nprint(classify(250))"},
"Sono falsi 0, \"\", [], {} e None: un if su questi valori non entra."],ex:[
{t:"bk",q:"Funzione che restituisce il prezzo IVA inclusa",w:["def","vat(price):","return","price * 1.22"],z:["print","function"],x:"def nome(parametri): e poi return con il risultato. Nel codice vero il return va a capo e rientra."},
{t:"mc",q:"Cosa stampa?",c:'def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 70:\n        return "B"\n    return "C"\n\nprint(grade(75))',m:1,o:["B","A","C","None"],a:0,x:"75 non arriva a 90 ma è almeno 70: entra nell'elif. Un return esce subito dalla funzione."},
{t:"fl",q:"Controlla se lo stato è uno dei due ammessi",c:'if status ___ ["paid", "shipped"]:\n    print("ok")',o:["in","==","IN","contains"],a:0,x:"in controlla l'appartenenza a una lista: è l'IN di SQL, ma in minuscolo."},
{t:"mc",q:"Cosa restituisce una funzione senza return?",m:1,o:["None","0","Errore","Una stringa vuota"],a:0,x:"Restituisce sempre qualcosa: se manca return, è None."},
{t:"mc",q:"Quale schema usa load(\"sales\")?",c:'def load(table, schema="dbo"):\n    return schema + "." + table',m:1,o:["dbo","sales","None","Errore: manca un argomento"],a:0,x:"Il parametro schema ha un valore predefinito, quindi puoi ometterlo: il risultato è 'dbo.sales'."},
{t:"mc",q:"Cosa stampa?",c:'rows = 0\nif rows:\n    print("dati")\nelse:\n    print("vuoto")',m:1,o:["vuoto","dati","Errore","Niente"],a:0,x:"0 è falso. Lo schema if rows: si usa spesso per controllare che un caricamento abbia prodotto righe."}]},

{id:"p5",t:"Stringhe e date",d:"f-string, split, datetime",th:[
"Le <b>f-string</b> inseriscono variabili nel testo: <code>f\"Caricate {n} righe\"</code>. Metodi utili: <code>strip()</code>, <code>lower()</code>, <code>upper()</code>, <code>split(\",\")</code>, <code>replace()</code>, <code>startswith()</code>, <code>endswith()</code>.",
"Per le date si usa il modulo <b>datetime</b>: <code>strptime</code> converte un testo in data (string parse time), <code>strftime</code> fa il contrario. <code>timedelta</code> somma giorni o ore.",
{c:"from datetime import datetime, timedelta\n\nd = datetime.strptime(\"2026-01-31\", \"%Y-%m-%d\")\nnext_day = d + timedelta(days=1)\nprint(next_day.strftime(\"%d/%m/%Y\"))"}],ex:[
{t:"fl",q:"Inserisci n nel messaggio",c:'msg = ___"Caricate {n} righe"',o:["f","s","r","b"],a:0,x:"La f davanti alle virgolette attiva la sostituzione di ciò che sta fra graffe. r serve per le stringhe 'raw' (utile per i percorsi Windows)."},
{t:"mc",q:"Cosa restituisce \"a,b,c\".split(\",\")?",m:1,o:["['a', 'b', 'c']","'abc'","('a', 'b', 'c')","['a,b,c']"],a:0,x:"split spezza la stringa in una lista. L'operazione inversa è \",\".join(lista)."},
{t:"mc",q:"Cosa restituisce \"  Roma \".strip().upper()?",m:1,o:["'ROMA'","'  ROMA '","'Roma'","Errore"],a:0,x:"I metodi si possono concatenare: prima toglie gli spazi ai lati, poi mette in maiuscolo. È un passaggio tipico di pulizia."},
{t:"bk",q:"Converti il testo s in data",w:["d","=","datetime.strptime(s,",'"%Y-%m-%d")'],z:["datetime.strftime(s,","date("],x:"strptime legge (parse) un testo con il formato indicato; strftime scrive una data come testo."},
{t:"mc",q:"Quanto vale date(2026, 1, 31) + timedelta(days=1)?",m:1,o:["date(2026, 2, 1)","date(2026, 1, 32)","Errore","date(2026, 1, 1)"],a:0,x:"timedelta gestisce da solo fine mese e anni bisestili."},
{t:"mc",q:"Cosa restituisce \"sales_2026.csv\".endswith(\".csv\")?",m:1,o:["True","False","'.csv'","Errore"],a:0,x:"Restituisce un booleano, comodo per filtrare i file di una cartella."}]},

{id:"p6",t:"pandas: le basi",d:"DataFrame, colonne, filtri",th:[
"<b>pandas</b> è la libreria per lavorare con tabelle in Python. Un <b>DataFrame</b> è una tabella, una <b>Series</b> una singola colonna.",
"<code>df[\"col\"]</code> prende una colonna (Series), <code>df[[\"a\", \"b\"]]</code> più colonne (DataFrame). I filtri usano maschere booleane; per combinarle servono <code>&amp;</code> e <code>|</code>, con le parentesi.",
{c:"import pandas as pd\n\ndf = pd.read_csv(\"orders.csv\")\nprint(df.shape)\nbig_paid = df[(df[\"amount\"] > 100) & (df[\"status\"] == \"paid\")]\nbig_paid[[\"order_id\", \"amount\"]].head()"},
"<code>df.loc[condizione, colonne]</code> filtra righe e sceglie colonne in un colpo solo."],ex:[
{t:"bk",q:"Leggi il file sales.csv in un DataFrame",w:["df","=","pd.read_csv(",'"sales.csv")'],z:["pd.open(","read("],x:"Esistono anche read_excel, read_parquet e read_json; in Fabric spesso leggerai tabelle Delta con Spark."},
{t:"mc",q:"df.shape restituisce (1000, 8). Cosa significa?",o:["1.000 righe e 8 colonne","8 righe e 1.000 colonne","1.000 valori nulli","8 file letti"],a:0,x:"shape è una coppia (righe, colonne): il primo controllo da fare dopo una lettura."},
{t:"fl",q:"Ordini pagati E sopra i 100 €",c:'paid_big = df[(df["status"] == "paid") ___ (df["amount"] > 100)]',o:["&","and","&&","AND"],a:0,x:"Su intere colonne servono & (e) e | (o). and dà errore perché non sa trasformare una colonna intera in un solo True o False."},
{t:"mc",q:"Che differenza c'è tra df[[\"name\", \"city\"]] e df[\"name\"]?",o:["Il primo è un DataFrame con 2 colonne, il secondo una Series","Nessuna","Il primo dà errore","Il secondo restituisce l'indice"],a:0,x:"Doppie parentesi: lista di colonne, quindi DataFrame. Singole: una colonna, quindi Series."},
{t:"mc",q:"Qual è l'equivalente di SELECT name FROM customers WHERE city = 'Roma'?",m:1,o:['df.loc[df["city"] == "Roma", "name"]','df.select("name").where(city="Roma")','df["name"] == "Roma"','df.loc["Roma", "name"]'],a:0,x:"loc[righe, colonne]: le righe con una condizione, le colonne per nome."},
{t:"mc",q:"Perché servono le parentesi in (df.a > 1) & (df.b < 5)?",o:["& ha precedenza più alta di > e <","Per stile, non cambiano nulla","Perché pandas le richiede sempre","Per convertire in booleano"],a:0,x:"Senza parentesi Python calcola prima 1 & df.b, e il confronto che ne risulta va in errore."}]},

{id:"p7",t:"pandas: aggregare e unire",d:"groupby, agg, merge, sort",th:[
"<code>groupby</code> + funzione è il GROUP BY di pandas. Con <code>agg</code> calcoli più metriche con nomi a scelta. <code>reset_index()</code> riporta la chiave di gruppo a colonna normale.",
"<code>pd.merge(a, b, on=\"key\", how=\"left\")</code> è la JOIN: how può essere \"inner\", \"left\", \"right\" o \"outer\".",
{c:"summary = (orders\n    .groupby(\"customer_id\")\n    .agg(total=(\"amount\", \"sum\"),\n         n_orders=(\"order_id\", \"count\"))\n    .reset_index()\n    .sort_values(\"total\", ascending=False))\n\nfull = pd.merge(summary, customers, on=\"customer_id\", how=\"left\")"}],ex:[
{t:"bk",q:"Totale importi per città",w:["df",'.groupby("city")','["amount"]',".sum()"],z:[".count()",'.group("city")'],j:"",x:"Raggruppa, scegli la colonna, aggrega: equivale a SELECT city, SUM(amount) … GROUP BY city."},
{t:"fl",q:"Tieni tutti gli ordini, anche quelli senza cliente in anagrafica",c:'full = pd.merge(orders, customers,\n                on="customer_id", how=___)',o:['"left"','"inner"','"outer"','"cross"'],a:0,x:"orders è a sinistra: con 'left' nessun ordine si perde, e i dati cliente mancanti diventano NaN."},
{t:"mc",q:"A cosa equivale df[\"city\"].value_counts()?",o:["SELECT city, COUNT(*) … GROUP BY city ORDER BY COUNT(*) DESC","SELECT COUNT(DISTINCT city)","SELECT DISTINCT city","SELECT SUM(city)"],a:0,x:"Conta le occorrenze di ogni valore e le ordina dalla più frequente. Utilissima per esplorare."},
{t:"mc",q:"Cosa produce .agg(total=(\"amount\", \"sum\"), n=(\"order_id\", \"count\"))?",o:["Una riga per gruppo con le colonne total e n","Due DataFrame separati","Una sola riga totale","Un errore"],a:0,x:"È la named aggregation: ogni argomento è nome_colonna=(colonna_sorgente, funzione)."},
{t:"mc",q:"Dopo un groupby, city è diventata l'indice. Come la riporti a colonna?",m:1,o:["reset_index()","set_index()","to_column()","drop_index()"],a:0,x:"Puoi anche usare groupby(..., as_index=False) per non spostarla nell'indice."},
{t:"fl",q:"Ordina dal più grande al più piccolo",c:'df.sort_values("amount", ascending=___)',o:["False","True",'"desc"',"0"],a:0,x:"Il predefinito è crescente; ascending=False lo inverte."}]},

{id:"p8",t:"pandas: pulire i dati",d:"NaN, duplicati, tipi, date",th:[
"Valori mancanti: <code>isna()</code> li trova, <code>fillna()</code> li sostituisce, <code>dropna()</code> elimina le righe che li contengono.",
"Duplicati: <code>drop_duplicates(subset=[…], keep=\"last\")</code>. Tipi: <code>astype()</code>, <code>pd.to_datetime()</code>, <code>pd.to_numeric(errors=\"coerce\")</code>. Testo: <code>.str.strip()</code>, <code>.str.lower()</code>.",
{c:"print(df.isna().sum())\ndf[\"city\"] = df[\"city\"].fillna(\"Unknown\").str.strip()\ndf[\"order_date\"] = pd.to_datetime(df[\"order_date\"])\ndf = df.drop_duplicates(subset=[\"order_id\"], keep=\"last\")"}],ex:[
{t:"mc",q:"Come conti i valori mancanti di ogni colonna?",m:1,o:["df.isna().sum()","df.count_nulls()","df.null()","len(df.isna())"],a:0,x:"isna() restituisce True/False per ogni cella; sum() conta i True colonna per colonna."},
{t:"fl",q:"Deduplica tenendo l'ultima riga per cliente",c:'df = df.drop_duplicates(subset=["customer_id"],\n                        keep=___)',o:['"last"','"first"',"False",'"max"'],a:0,x:"keep='last' tiene l'ultima occorrenza nell'ordine attuale: prima ordina per data di aggiornamento. Con keep=False elimini tutte le copie."},
{t:"bk",q:"Converti order_date in data",w:['df["order_date"]',"=","pd.to_datetime(",'df["order_date"])'],z:["pd.to_date(",".astype(date)"],x:"to_datetime riconosce molti formati; con format=\"%d/%m/%Y\" eviti ambiguità tra giorno e mese."},
{t:"mc",q:"df[\"city\"].fillna(\"Unknown\") equivale in SQL a…",m:1,o:["COALESCE(city, 'Unknown')","WHERE city IS NULL","NULLIF(city, 'Unknown')","DELETE WHERE city IS NULL"],a:0,x:"Sostituisce i mancanti con un valore predefinito, senza eliminare righe."},
{t:"mc",q:"Cosa fa df.dropna() senza argomenti?",o:["Elimina ogni riga con almeno un valore mancante, in qualsiasi colonna","Elimina le colonne vuote","Sostituisce i NaN con 0","Niente: modifica una copia"],a:0,x:"È drastico: spesso si usa dropna(subset=[\"col\"]) per guardare solo le colonne obbligatorie."},
{t:"mc",q:"Perché df[\"amount\"].astype(float) fallisce sul valore \"1.234,50\"?",o:["È in formato italiano: punto per le migliaia, virgola per i decimali","Perché è un numero troppo grande","Perché float non accetta decimali","Perché manca il simbolo €"],a:0,x:"Togli i punti e cambia la virgola in punto con .str.replace, oppure in read_csv usa decimal=\",\" e thousands=\".\"."}]},

{id:"p9",t:"Python nel lavoro coi dati",d:"Comprehension, JSON, file",th:[
"La <b>list comprehension</b> crea una lista in una riga: <code>[x * 2 for x in nums if x &gt; 0]</code>. Si legge così: prendi x*2, per ogni x di nums, se x &gt; 0.",
"<b>json</b>: <code>json.loads(testo)</code> converte da testo a dizionario, <code>json.dumps(obj)</code> il contrario. <b>with open(…) as f</b> apre un file e lo chiude da solo. <code>enumerate</code> e <code>zip</code> aiutano nei cicli.",
{c:"import json\n\nwith open(\"config.json\") as f:\n    config = json.load(f)\n\ntables = [t[\"name\"] for t in config[\"tables\"] if t[\"active\"]]\nfor i, name in enumerate(tables, start=1):\n    print(i, name)"}],ex:[
{t:"mc",q:"Cosa restituisce?",c:"[n * 2 for n in [1, 2, 3] if n > 1]",m:1,o:["[4, 6]","[2, 4, 6]","[1, 2, 3]","[2, 3]"],a:0,x:"Il filtro scarta 1; poi raddoppia 2 e 3."},
{t:"bk",q:"Lista dei nomi in maiuscolo",w:["[n.upper()","for","n","in","names]"],z:["if","each"],x:"Prima l'espressione, poi il for: [espressione for elemento in lista]."},
{t:"fl",q:"Da testo JSON a dizionario",c:"import json\ndata = json.___(text)",o:["loads","dumps","parse","read"],a:0,x:"loads = load string, da testo a oggetto. dumps fa il contrario. Senza la s, load e dump lavorano direttamente sui file."},
{t:"mc",q:"Perché si usa with open(…) as f:?",o:["Chiude il file automaticamente, anche se c'è un errore","È più veloce","Serve per i file grandi","Converte il file in UTF-8"],a:0,x:"È un context manager: all'uscita dal blocco libera la risorsa. Vale anche per le connessioni ai database."},
{t:"mc",q:"Cosa stampa?",c:'for i, col in enumerate(["id", "name"]):\n    print(i, col)',m:1,o:["0 id / 1 name","1 id / 2 name","id 0 / name 1","Errore"],a:0,x:"enumerate restituisce coppie (posizione, elemento) a partire da 0, oppure dal valore di start=…"},
{t:"mc",q:"Cosa restituisce dict(zip([\"a\", \"b\"], [1, 2]))?",m:1,o:["{'a': 1, 'b': 2}","[('a', 1), ('b', 2)]","{'a': 'b', 1: 2}","Errore"],a:0,x:"zip accoppia due liste elemento per elemento: utile per esempio per abbinare i nomi delle colonne ai valori."}]}
];

/* Unità 10: PySpark */
window.DL_PY.push({id:"p10",t:"PySpark per Fabric",d:"DataFrame Spark, trasformazioni, Delta",th:[
"Nei notebook di Fabric e Databricks lavori con <b>PySpark</b>: DataFrame simili a quelli di pandas, ma distribuiti su più macchine, quindi adatti anche a miliardi di righe.",
"Le <b>trasformazioni</b> (<code>filter</code>, <code>select</code>, <code>withColumn</code>, <code>groupBy</code>) sono <b>pigre</b>: Spark si limita a preparare un piano. Il calcolo parte solo con un'<b>azione</b> (<code>show</code>, <code>count</code>, <code>write</code>).",
{c:"from pyspark.sql import functions as F\n\ndf = spark.read.table(\"lakehouse.sales\")\nresult = (df\n    .filter(F.col(\"status\") == \"paid\")\n    .withColumn(\"year\", F.year(\"order_date\"))\n    .groupBy(\"year\")\n    .agg(F.sum(\"amount\").alias(\"revenue\")))\nresult.write.format(\"delta\").mode(\"overwrite\").saveAsTable(\"gold_revenue_by_year\")"},
"I DataFrame Spark sono <b>immutabili</b>: ogni trasformazione ne restituisce uno nuovo, quindi devi riassegnare il risultato (<code>df = df.filter(…)</code>)."],ex:[
{t:"mc",q:"Quando viene eseguito davvero questo codice?",c:'df2 = df.filter(F.col("amount") > 100)\ndf3 = df2.select("order_id", "amount")\nprint(df3.count())',m:1,o:["Alla riga con count()","Alla riga con filter","Alla riga con select","Riga per riga, in ordine"],a:0,x:"filter e select sono trasformazioni pigre. count() è un'azione: lì Spark ottimizza l'intero piano e lo esegue."},
{t:"fl",q:"Aggiungi la colonna amount_vat",c:'df = df.___("amount_vat", F.col("amount") * 1.22)',o:["withColumn","addColumn","assign","newColumn"],a:0,x:"withColumn(nome, espressione) aggiunge o sostituisce una colonna. In pandas l'equivalente è df[\"x\"] = … oppure assign."},
{t:"bk",q:"Ordini pagati con importo sopra 100",w:["df.filter(",'(F.col("status") == "paid")',"&",'(F.col("amount") > 100))'],z:["and","df.where(status)"],j:" ",x:"Come in pandas: & e |, con le parentesi. F.col indica una colonna del DataFrame."},
{t:"mc",q:"Cosa fa questo codice?",c:'df.groupBy("city").agg(F.count("*").alias("n"), F.avg("amount").alias("avg_amount"))',m:1,o:["Una riga per città con il numero di ordini e l'importo medio","Ordina per città","Conta le città distinte","Errore: in Spark agg non esiste"],a:0,x:"È il GROUP BY di Spark. Con .alias() dai un nome leggibile alle colonne calcolate."},
{t:"fl",q:"Salva come tabella Delta, sostituendo i dati esistenti",c:'df.write.format("delta").mode(___).saveAsTable("silver_orders")',o:['"overwrite"','"append"','"ignore"','"replace"'],a:0,x:"overwrite sostituisce, append aggiunge in coda. Con append un job rilanciato due volte duplica i dati."},
{t:"mc",q:"Perché non si fa df.toPandas() su una tabella da 500 milioni di righe?",o:["Porta tutti i dati in memoria su una sola macchina e la fa crollare","Perché pandas non legge Delta","È più lento da scrivere","Perché perde i nomi delle colonne"],a:0,x:"toPandas raccoglie tutto sul driver. Va bene su risultati piccoli, come un aggregato o un campione (df.limit(1000).toPandas())."},
{t:"bk",q:"Join tra ordini e clienti (left)",w:["orders.join(","customers,",'on="customer_id",','how="left")'],z:['how="cross")',"merge("],x:"In Spark si usa join, in pandas merge. Gli argomenti on e how hanno lo stesso significato."},
{t:"mc",q:"Che cosa offre il formato Delta rispetto a un semplice Parquet?",o:["Transazioni ACID, time travel e MERGE","Compressione migliore e basta","Niente: sono identici","Solo la lettura da Power BI"],a:0,x:"Delta aggiunge un log delle transazioni sopra i file Parquet: scritture affidabili, versioni consultabili e upsert con MERGE. È il formato standard dei Lakehouse di Fabric."},
{t:"fl",q:"Leggi una tabella del Lakehouse con SQL dentro il notebook",c:'df = spark.___("SELECT * FROM silver_orders WHERE amount > 100")',o:["sql","query","read_sql","execute"],a:0,x:"spark.sql() esegue Spark SQL e restituisce un DataFrame: puoi alternare SQL e Python come preferisci."},
{t:"mc",q:"Cosa restituisce df.count() dopo df.dropDuplicates([\"order_id\"])?",o:["Niente di diverso: senza riassegnare, df resta quello di prima","Il numero di righe senza duplicati","Un errore","Il numero di duplicati"],a:0,x:"I DataFrame sono immutabili: serve df = df.dropDuplicates([\"order_id\"]). È uno degli errori più comuni all'inizio."}]});

/* Esercizi in più per le unità 1-9 */
(function(){const MORE={
p1:[
{t:"mc",q:"Cosa stampa?",c:'a = 0.1 + 0.2\nprint(a == 0.3)',m:1,o:["False","True","Errore","0.3"],a:0,x:"I float hanno piccoli errori di rappresentazione (0.30000000000000004). Per i soldi si usa Decimal o si arrotonda con round()."},
{t:"fl",q:"Verifica se x è un intero",c:"print(___(x, int))",o:["isinstance","type","is_int","typeof"],a:0,x:"isinstance(x, int) restituisce True/False. type(x) == int funziona, ma non tiene conto delle sottoclassi."},
{t:"mc",q:"Quanto vale bool(\"False\")?",m:1,o:["True","False","Errore","None"],a:0,x:"Qualsiasi stringa non vuota è vera, anche \"False\". Quando leggi flag da CSV, confronta il testo: x == \"True\"."},
{t:"bk",q:"Assegna più variabili in una riga",w:["rows,","cols","=","1000,","8"],z:["==",";"],x:"Python spacchetta i valori a destra nelle variabili a sinistra. Lo vedrai spesso con rows, cols = df.shape."}],
p2:[
{t:"mc",q:"Cosa stampa?",c:"a = [1, 2]\nb = a\nb.append(3)\nprint(a)",m:1,o:["[1, 2, 3]","[1, 2]","Errore","[3]"],a:0,x:"b = a non copia la lista: entrambi i nomi puntano allo stesso oggetto. Per una copia usa a.copy() o list(a)."},
{t:"fl",q:"Ordina la lista senza modificarla",c:"ranked = ___(scores, reverse=True)",o:["sorted","sort","order","rank"],a:0,x:"sorted() restituisce una lista nuova, mentre lista.sort() modifica quella esistente e restituisce None."},
{t:"mc",q:"Cosa stampa?",c:"for i in range(5):\n    if i == 3:\n        break\n    print(i)",m:1,o:["0 1 2","0 1 2 3","0 1 2 4","3"],a:0,x:"break esce dal ciclo subito. continue invece salterebbe solo il giro corrente."},
{t:"bk",q:"Somma di tutti gli importi",w:["total","=","sum(","amounts)"],z:["count(","+="],x:"Ci sono funzioni già pronte: sum, min, max, len. Non serve scrivere il ciclo a mano."}],
p3:[
{t:"fl",q:"Controlla se la chiave esiste",c:'if "email" ___ row:\n    send(row["email"])',o:["in","has","exists","contains"],a:0,x:"in su un dizionario controlla le chiavi, non i valori."},
{t:"mc",q:"Cosa stampa?",c:'a = {"x": 1}\nb = {"x": 2, "y": 3}\nprint({**a, **b})',m:1,o:["{'x': 2, 'y': 3}","{'x': 1, 'y': 3}","Errore","{'x': [1, 2], 'y': 3}"],a:0,x:"Unisce i dizionari e, se una chiave si ripete, vince l'ultimo. Si usa per sovrascrivere una configurazione predefinita."},
{t:"mc",q:"Quale struttura usi per un elenco di ID senza duplicati, da controllare velocemente?",m:1,o:["set","list","dict","tuple"],a:0,x:"Un set non ammette duplicati e il controllo x in ids è istantaneo anche con milioni di elementi."},
{t:"bk",q:"Elenco delle chiavi in una lista",w:["cols","=","list(","row.keys())"],z:["row.values())","dict("],x:"keys() restituisce una vista; con list() ottieni una lista vera, ordinata come le chiavi sono state inserite."}],
p4:[
{t:"mc",q:"Cosa restituisce safe_div(10, 0)?",c:"def safe_div(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None",m:1,o:["None","0","Errore","inf"],a:0,x:"try/except intercetta l'errore previsto. Cattura eccezioni specifiche, non un except generico: altrimenti nascondi bug veri."},
{t:"fl",q:"Funzione anonima che raddoppia",c:"double = ___ x: x * 2",o:["lambda","def","fn","func"],a:0,x:"lambda crea piccole funzioni in una riga, comode come argomento: sorted(rows, key=lambda r: r[\"amount\"])."},
{t:"mc",q:"Cosa restituisce una funzione con return a, b?",m:1,o:["Una tupla (a, b)","Solo a","Una lista","Errore"],a:0,x:"Si spacchetta all'arrivo: rows, errors = validate(df)."},
{t:"bk",q:"Restituisci 'ok' se rows è maggiore di 0, altrimenti 'vuoto' (in una riga)",w:["status","=","\"ok\"","if rows > 0","else","\"vuoto\""],z:["elif","then"],x:"È l'espressione condizionale di Python: valore_se_vero if condizione else valore_se_falso."}],
p5:[
{t:"mc",q:"Cosa stampa?",c:'s = "fact_sales"\nprint(s[:4], s[5:])',m:1,o:["fact sales","fact_ _sales","fac sales","Errore"],a:0,x:"Lo slicing funziona anche sulle stringhe: [:4] prende i primi 4 caratteri, [5:] dal sesto in poi."},
{t:"fl",q:"Formatta il numero con 2 decimali",c:'print(f"Totale: {total___}")',o:[":.2f",".2",":2d","|2"],a:0,x:"Dopo i due punti dentro le graffe metti il formato: :.2f vuol dire 2 decimali. Con :, aggiungi il separatore delle migliaia."},
{t:"mc",q:"Cosa restituisce \"-\".join([\"2026\", \"03\", \"01\"])?",m:1,o:["'2026-03-01'","['2026-03-01']","'20260301'","Errore"],a:0,x:"join è l'opposto di split: unisce una lista di stringhe con il separatore indicato."},
{t:"bk",q:"Data di oggi in formato giorno/mese/anno",w:["date.today()",".strftime(",'"%d/%m/%Y")'],z:[".strptime(",'"%Y-%m-%d")'],j:"",x:"strftime scrive una data come testo (f = format). %d giorno, %m mese, %Y anno a 4 cifre."}],
p6:[
{t:"mc",q:"Cosa mostra df.dtypes?",o:["Il tipo di ogni colonna","Il numero di righe","I valori mancanti","Le prime righe"],a:0,x:"È il primo controllo dopo una lettura: una colonna di numeri letta come object (testo) è un campanello d'allarme."},
{t:"fl",q:"Righe con città Roma o Milano",c:'df[df["city"].___(["Roma", "Milano"])]',o:["isin","in","contains","between"],a:0,x:"isin è l'IN di pandas. Anche between esiste, per gli intervalli numerici o di date."},
{t:"bk",q:"Crea la colonna amount_vat",w:['df["amount_vat"]',"=",'df["amount"]',"*","1.22"],z:["==",".add("],x:"Le operazioni sono vettoriali: si applicano a tutta la colonna in una volta, senza cicli."},
{t:"mc",q:"Che differenza c'è tra df.loc[0] e df.iloc[0]?",o:["loc usa l'etichetta dell'indice, iloc la posizione","Sono identici","iloc è per le colonne","loc è più veloce"],a:0,x:"Dopo un filtro l'indice può partire da 57: allora df.iloc[0] è la prima riga, mentre df.loc[0] potrebbe non esistere."}],
p7:[
{t:"fl",q:"Tabella pivot: città sulle righe, anni sulle colonne",c:'df.___(index="city", columns="year",\n       values="amount", aggfunc="sum")',o:["pivot_table","pivot_sum","crosstab_sum","groupby"],a:0,x:"pivot_table aggrega e ruota in un passaggio. Per l'operazione inversa (da colonne a righe) si usa melt."},
{t:"mc",q:"Due DataFrame con le stesse colonne: come li impili uno sotto l'altro?",m:1,o:["pd.concat([df1, df2])","pd.merge(df1, df2)","df1 + df2","df1.join(df2)"],a:0,x:"concat è l'UNION ALL di pandas. Con ignore_index=True rifai l'indice da 0."},
{t:"mc",q:"Dopo un merge le righe sono aumentate. Perché?",o:["Chiavi duplicate nella tabella di destra (fan-out)","merge aggiunge sempre righe","Per i NaN","Per l'indice"],a:0,x:"Come in SQL. Con validate=\"many_to_one\" pandas va in errore se la destra ha chiavi duplicate: è un controllo di qualità gratuito."},
{t:"bk",q:"Numero di ordini per città, ordinato",w:["df",'["city"]',".value_counts()",".head(5)"],z:[".count()",".unique()"],j:"",x:"value_counts è già ordinato in modo decrescente. Con head(5) prendi la top 5."}],
p8:[
{t:"fl",q:"Converti in numero, trasformando in NaN i valori non validi",c:'df["amount"] = pd.to_numeric(df["amount"], errors=___)',o:['"coerce"','"ignore"','"raise"','"skip"'],a:0,x:"Con coerce i valori sporchi diventano NaN invece di bloccare tutto. Poi li conti con isna().sum() e decidi cosa farne."},
{t:"mc",q:"Cosa fa df.rename(columns={\"Cust ID\": \"customer_id\"})?",o:["Restituisce un DataFrame con la colonna rinominata","Rinomina il file","Modifica df sul posto","Elimina la colonna"],a:0,x:"Restituisce una copia: serve df = df.rename(...). Il formato snake_case per i nomi delle colonne evita tanti guai a valle."},
{t:"bk",q:"Togli gli spazi e metti in minuscolo le email",w:['df["email"]',"=",'df["email"]',".str.strip()",".str.lower()"],z:[".strip()",".lower()"],x:"Sulle colonne di testo i metodi stringa passano da .str. Senza, pandas cercherebbe un metodo del DataFrame."},
{t:"mc",q:"Come trovi le righe duplicate per order_id, prima di eliminarle?",m:1,o:['df[df.duplicated(subset=["order_id"], keep=False)]','df.drop_duplicates()','df["order_id"].unique()','df.isna()'],a:0,x:"Con keep=False vedi tutte le copie, anche la prima. Prima di eliminare un duplicato, guarda sempre di che tipo è."}],
p9:[
{t:"mc",q:"Cosa restituisce?",c:"{c: len(c) for c in [\"id\", \"name\"]}",m:1,o:["{'id': 2, 'name': 4}","[2, 4]","{'id', 'name'}","Errore"],a:0,x:"Esistono anche le dict comprehension: {chiave: valore for …}."},
{t:"fl",q:"Leggi un parametro dalle variabili d'ambiente",c:'import os\nserver = os.___("SQL_SERVER", "localhost")',o:["getenv","env","read","param"],a:0,x:"Password e indirizzi non si scrivono nel codice: si leggono dall'ambiente o da un key vault."},
{t:"mc",q:"Perché si usa logging invece di print negli script ETL?",o:["Livelli (INFO, ERROR), orario e destinazione configurabile","È più veloce","print non funziona negli script","Per colorare il testo"],a:0,x:"Con logging puoi spegnere i messaggi di debug in produzione e mandare gli errori a un file o a un sistema di monitoraggio."},
{t:"bk",q:"Tutti i file CSV della cartella data",w:["files = ","list(Path(\"data\")",".glob(","\"*.csv\"))"],z:["os.listdir(","\"*.xlsx\"))"],j:"",x:"pathlib è il modo moderno di gestire i percorsi; glob filtra i file con un modello."}]
};window.DL_PY.forEach(u=>{if(MORE[u.id])u.ex.push(...MORE[u.id])})})();
