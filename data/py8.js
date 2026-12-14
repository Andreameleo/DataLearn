/* DataLeveling · Regno Azzurro (Python) · Isola VIII · PySpark I (piani 36-40) */
const LAMPO={name:"Maestro Lampo",img:"pmaestro8"};

/* setup del controllo automatico: spark esiste già, come in un notebook */
const SPARK_SET=`#SPARK
open("orders.csv", "w", encoding="utf-8").write("""order_id,customer,city,amount,status,order_date
101,Anna,Roma,40,paid,2026-03-01
102,Bruno,Milano,120,shipped,2026-03-01
103,Anna,Roma,60,paid,2026-03-02
104,Carla,Napoli,80,cancelled,2026-03-03
105,Dario,Milano,35,paid,2026-03-03
""")
open("customers.csv", "w", encoding="utf-8").write("""customer,segment,since
Anna,gold,2021
Bruno,silver,2023
Carla,gold,2020
Franco,silver,2024
""")
from pyspark.sql import functions as F
orders = spark.read.csv("orders.csv", header=True, inferSchema=True)
customers = spark.read.csv("customers.csv", header=True, inferSchema=True)
`;

/* ---------- Piano 36 · Nembo · Spark, SparkSession e DataFrame ---------- */
const Q36=mkFloor(36,"Nembo","PySpark: SparkSession e DataFrame",LAMPO,
"Una città sospesa tra nuvole cariche di pioggia, dove migliaia di gocce cadono insieme. Qui inizia il cammino nel calcolo distribuito.",
mkBoss("Il Gigante delle Nubi","pboss36","«Una sola goccia non è niente. Milioni di gocce insieme sono una tempesta. Sai comandarle?»","«Mi divido in mille nuvole! Riuscirai a contarle tutte?»","«Hai imparato a guidare la pioggia. Passa.»","«Le tue gocce si sono disperse. Torna.»","Goccia del Nembo"),
[
{h:"Perché Spark",say:"Sono Lampo. Al Nembo un computer solo non basta.",p:["pandas lavora sulla memoria di un solo computer: con centinaia di milioni di righe non ce la fa. <b>Apache Spark</b> divide i dati in pezzi (<b>partizioni</b>) e li elabora in parallelo su più macchine: un <b>cluster</b>.","Un processo, il <b>driver</b>, coordina il lavoro; gli <b>executor</b> lo eseguono sulle partizioni. <b>PySpark</b> è il modo di usare Spark da Python. È il motore di Microsoft Fabric, Databricks e Synapse."]},
{h:"La SparkSession",say:"La porta d'ingresso della tempesta.",p:["Tutto passa da un oggetto <code>SparkSession</code>, di solito chiamato <code>spark</code>. Nei notebook di Fabric e Databricks esiste già; in un programma tuo si crea con <code>SparkSession.builder.getOrCreate()</code>.","Negli esercizi di questa isola <code>spark</code> c'è già, come in un notebook, e le tabelle <code>orders</code> e <code>customers</code> sono già caricate."],code:'from pyspark.sql import SparkSession\n\nspark = SparkSession.builder.appName("porto").getOrCreate()\nprint(type(spark).__name__)',out:"SparkSession"},
{h:"Leggere un CSV",say:"Raccogliere la pioggia.",p:["<code>spark.read.csv(percorso, header=True, inferSchema=True)</code> legge un CSV in un <b>DataFrame</b> di Spark. header usa la prima riga per i nomi; inferSchema prova a indovinare i tipi.","<code>df.show()</code> stampa le prime righe a tabella, <code>df.count()</code> conta le righe, <code>df.columns</code> dà i nomi delle colonne."],code:'df = spark.read.csv("orders.csv", header=True, inferSchema=True)\ndf.show()\nprint(df.count(), df.columns)',out:"+--------+--------+------+------+---------+----------+\n|order_id|customer|  city|amount|   status|order_date|\n+--------+--------+------+------+---------+----------+\n|     101|    Anna|  Roma|    40|     paid|2026-03-01|\n|     102|   Bruno|Milano|   120|  shipped|2026-03-01|\n|     103|    Anna|  Roma|    60|     paid|2026-03-02|\n|     104|   Carla|Napoli|    80|cancelled|2026-03-03|\n|     105|   Dario|Milano|    35|     paid|2026-03-03|\n+--------+--------+------+------+---------+----------+\n\n5 ['order_id', 'customer', 'city', 'amount', 'status', 'order_date']"},
{h:"Lo schema",say:"Ogni nuvola ha la sua forma.",p:["Lo <b>schema</b> è l'elenco di colonne con il loro tipo e se ammettono valori nulli. <code>df.printSchema()</code> lo mostra.","Con dati grandi conviene <b>dichiarare</b> lo schema invece di farlo indovinare: è più veloce (Spark non deve leggere i dati due volte) e più sicuro. Si scrive come testo: <code>\"order_id INT, city STRING\"</code>."],code:'df = spark.read.csv("orders.csv", header=True, inferSchema=True)\ndf.printSchema()',out:"root\n |-- order_id: integer (nullable = true)\n |-- customer: string (nullable = true)\n |-- city: string (nullable = true)\n |-- amount: integer (nullable = true)\n |-- status: string (nullable = true)\n |-- order_date: date (nullable = true)"},
{h:"Creare un DataFrame",say:"Una nuvola fatta a mano.",p:["Per prove e test, <code>spark.createDataFrame(righe, schema)</code> crea un DataFrame da una lista di tuple. Lo schema può essere una lista di nomi o il testo con i tipi.","Ogni riga di un DataFrame di Spark è un oggetto <code>Row</code>: <code>df.first()</code> restituisce la prima, e i campi si leggono come in un dizionario."],code:'df = spark.createDataFrame(\n    [(1, "Roma", 40.0), (2, "Milano", 120.0)],\n    "id INT, city STRING, amount DOUBLE",\n)\ndf.show()\nrow = df.first()\nprint(row["city"], row["amount"])',out:"+---+------+------+\n| id|  city|amount|\n+---+------+------+\n|  1|  Roma|  40.0|\n|  2|Milano| 120.0|\n+---+------+------+\n\nRoma 40.0"},
{h:"Errori tipici",say:"Il Gigante confonde chi pensa da pandas.",p:["<b>Dimenticare header=True</b>: la riga dei nomi diventa una riga di dati e le colonne si chiamano _c0, _c1…","<b>Senza inferSchema né schema</b>: tutte le colonne sono testo.","<b>Pensare che show modifichi qualcosa</b>: mostra solo le prime 20 righe.","<b>Usare un DataFrame Spark come uno pandas</b>: <code>df[\"amount\"].sum()</code> non funziona, servono le funzioni di Spark che vedrai nei prossimi piani."]}
],[
{z:1,t:"mc",q:"Perché usare Spark invece di pandas?",o:["Per elaborare dati troppo grandi per un solo computer","Perché è più semplice","Perché non serve Python","Per i file piccoli"],a:0,x:"Calcolo distribuito su un cluster."},
{z:1,t:"mc",q:"Che cosa fa il driver?",o:["Coordina il lavoro","Esegue i calcoli sulle partizioni","Salva i file","Legge solo i CSV"],a:0,x:"Gli executor eseguono."},
{z:1,t:"mc",q:"Che cos'è una partizione?",o:["Un pezzo dei dati elaborato in parallelo","Una colonna","Un file di log","Un tipo di dato"],a:0,x:"Spark divide i dati in partizioni."},
{z:1,t:"mc",q:"Che cosa fa header=True in spark.read.csv?",o:["Usa la prima riga come nomi delle colonne","Indovina i tipi","Salta il file","Mostra le righe"],a:0,x:"Senza, le colonne si chiamano _c0, _c1…"},
{z:1,t:"mc",q:"Dove trovi spark già pronto?",m:1,o:["Nei notebook di Fabric e Databricks","In ogni script Python","Nel modulo csv","In pandas"],a:0,x:"Altrimenti SparkSession.builder.getOrCreate()."},
{z:2,t:"fl",q:"Leggi il CSV con i nomi delle colonne",c:'df = spark.read.csv("orders.csv", ___=True, inferSchema=True)',o:["header","names","columns","title"],a:0,x:"header."},
{z:2,t:"fl",q:"Mostra lo schema",c:'df.___()',o:["printSchema","schema","show","describe"],a:0,x:"printSchema."},
{z:2,t:"bk",q:"Componi: crea la sessione",w:["spark =","SparkSession.builder",".getOrCreate()"],z2:["SparkSession()",".start()"],x:"builder e getOrCreate."},
{z:2,t:"fl",q:"Numero di righe",c:'print(df.___())',o:["count","len","size","rows"],a:0,x:"count."},
{z:2,t:"or",q:"Metti in ordine: crea un DataFrame di prova e mostralo",w:['rows = [(1, "Roma"), (2, "Bari")]','df = spark.createDataFrame(rows, "id INT, city STRING")',"df.show()"],x:"Righe e schema."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(orders.count(), len(orders.columns))',o:["5 6","6 5","5 5","Errore"],a:0,x:"5 ordini, 6 colonne."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = spark.read.csv("orders.csv")\nprint(df.columns[:2], df.count())',o:["['_c0', '_c1'] 6","['order_id', 'customer'] 5","['_c0', '_c1'] 5","Errore"],a:0,x:"Senza header la riga dei nomi è un dato: 6 righe."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = spark.read.csv("orders.csv", header=True)\nprint(dict(df.dtypes)["amount"])',o:["string","int","double","Errore"],a:0,x:"Senza inferSchema né schema, tutto è testo. dtypes elenca le coppie (colonna, tipo)."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = spark.createDataFrame([(1, "a"), (2, "b")], ["id", "x"])\nprint(df.first()["x"])',o:["a","b","1","Errore"],a:0,x:"La prima riga."},
{z:3,t:"mc",q:"Che cosa succede?",c:'print(orders["amount"].sum())',o:["Errore: le colonne di Spark non hanno sum come pandas","Stampa 335","Stampa 5","Stampa None"],a:0,norun:1,x:"Servono le funzioni di aggregazione di Spark."}
],[
{t:"fl",q:"Completa",c:'df = spark.read.___("orders.csv", header=True, inferSchema=True)',o:["csv","read_csv","load_csv","file"],a:0,x:"spark.read.csv."},
{t:"mc",q:"Che cosa mostra df.show() senza argomenti?",o:["Le prime 20 righe","Tutte le righe","Lo schema","Il numero di righe"],a:0,x:"20 per impostazione."},
{t:"mc",q:"Perché dichiarare lo schema con dati grandi?",o:["È più veloce e più sicuro che farlo indovinare","È obbligatorio","Riduce le righe","Cambia i nomi"],a:0,x:"Niente doppia lettura."},
{t:"bk",q:"Componi uno schema come testo",w:['"order_id INT,','city STRING,','amount DOUBLE"'],z2:["INT order_id","city: str"],x:"nome TIPO, separati da virgola."},
{t:"mc",q:"Che cosa restituisce df.first()?",o:["Un oggetto Row con la prima riga","Un DataFrame","Una lista","Un numero"],a:0,x:"I campi si leggono per nome."},
{t:"mc",q:"Su quale motore si basano i notebook di Fabric?",o:["Spark","pandas","Excel","SQLite"],a:0,x:"Spark."},
{t:"mc",q:"Che cosa stampa?",c:'print(customers.count())',o:["4","5","3","Errore"],a:0,x:"Quattro clienti."}
],[
{t:"mc",q:"Che cosa stampa?",c:'df = spark.createDataFrame([(1, 2.5)], "a INT, b DOUBLE")\nprint(df.dtypes)',o:["[('a', 'int'), ('b', 'double')]","['a', 'b']","[('a', 'INT'), ('b', 'DOUBLE')]","Errore"],a:0,x:"dtypes: coppie nome e tipo."},
{t:"mc",q:"Trova l'errore",c:'df = spark.read.csv("orders.csv", inferSchema=True)\ndf.printSchema()',o:["Manca header=True: i nomi diventano _c0, _c1… e la riga dei nomi resta tra i dati","inferSchema va scritto infer","printSchema vuole argomenti","Non ci sono errori"],a:0,norun:1,x:"La prima riga è un dato."},
{t:"or",q:"Metti in ordine: leggi con uno schema dichiarato",w:['schema = "order_id INT, customer STRING, city STRING, amount INT, status STRING, order_date DATE"','df = spark.read.csv("orders.csv", header=True, schema=schema)',"df.printSchema()"],x:"Niente inferSchema: i tipi li decidi tu."},
{t:"mc",q:"Che cosa stampa?",c:'schema = "order_id INT, customer STRING, city STRING, amount DOUBLE, status STRING, order_date STRING"\ndf = spark.read.csv("orders.csv", header=True, schema=schema)\nprint(df.first()["amount"], df.first()["order_date"])',o:["40.0 2026-03-01","40 2026-03-01","40.0 None","Errore"],a:0,x:"amount dichiarato DOUBLE, la data come testo."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.first()["customer"], orders.first().city)',o:["Anna Roma","Anna Anna","Roma Roma","Errore"],a:0,x:"I campi di una Row si leggono anche come attributi."},
{t:"mc",q:"Hai un CSV da 200 GB in un archivio cloud. Che cosa usi?",m:1,o:["Spark con lo schema dichiarato","pandas.read_csv","Un for con il modulo csv","Excel"],a:0,x:"Distribuito, senza indovinare i tipi."},
{t:"mc",q:"Che cosa stampa?",c:'df = spark.createDataFrame([("a",), ("b",), ("c",)], "x STRING")\nprint(df.count(), df.columns)',o:["3 ['x']","1 ['x']","3 ['a', 'b', 'c']","Errore"],a:0,x:"Tre righe da una colonna. La virgola rende ognuna una tupla."}
]);
Q36.pyset=SPARK_SET;

/* ---------- Piano 37 · Grandine · select, withColumn e ordinamento ---------- */
const Q37=mkFloor(37,"Grandine","select, withColumn e orderBy",LAMPO,
"Una valle dove la grandine cade in chicchi perfetti, ognuno scolpito diversamente. Qui si impara a scegliere e trasformare le colonne.",
mkBoss("La Regina della Grandine","pboss37","«Ogni chicco che cade porta un nuovo valore. Sai calcolarlo prima che tocchi terra?»","«Ora cade la grandine più fitta! Colonne nuove a ogni istante!»","«Hai scolpito ogni chicco. Passa.»","«I tuoi chicchi si sono sciolti. Torna.»","Chicco di Cristallo"),
[
{h:"functions e col",say:"Alla Grandine ogni colonna si lavora con gli attrezzi di Spark.",p:["Le funzioni di Spark stanno nel modulo <code>pyspark.sql.functions</code>, importato quasi sempre come <code>F</code>. <code>F.col(\"amount\")</code> indica una colonna; con le colonne si fanno calcoli: <code>F.col(\"amount\") * 1.22</code>.","Il calcolo non viene eseguito subito: è una descrizione che Spark applica a tutte le righe, in parallelo. Negli esercizi F è già importato."]},
{h:"select",say:"Scegliere i chicchi.",p:["<code>df.select(...)</code> restituisce un nuovo DataFrame con le colonne indicate: per nome o come espressioni. <code>.alias(\"nome\")</code> dà un nome a una colonna calcolata. È la SELECT di SQL."],code:'from pyspark.sql import functions as F\n\norders.select(\n    "order_id",\n    "city",\n    F.round(F.col("amount") * 1.22, 2).alias("gross"),\n).show()',out:"+--------+------+-----+\n|order_id|  city|gross|\n+--------+------+-----+\n|     101|  Roma| 48.8|\n|     102|Milano|146.4|\n|     103|  Roma| 73.2|\n|     104|Napoli| 97.6|\n|     105|Milano| 42.7|\n+--------+------+-----+"},
{h:"withColumn",say:"Aggiungere un chicco alla collana.",p:["<code>df.withColumn(\"nome\", espressione)</code> restituisce un nuovo DataFrame con una colonna aggiunta (o sostituita, se il nome esiste già).","<code>F.lit(valore)</code> crea una colonna con un valore fisso, per esempio una fonte o una data di caricamento."],code:'from pyspark.sql import functions as F\n\ndf = (orders\n      .withColumn("vat", F.col("amount") * 0.22)\n      .withColumn("source", F.lit("porto"))\n      .select("order_id", "amount", "vat", "source"))\ndf.show(3)',out:"+--------+------+----+------+\n|order_id|amount| vat|source|\n+--------+------+----+------+\n|     101|    40| 8.8| porto|\n|     102|   120|26.4| porto|\n|     103|    60|13.2| porto|\n+--------+------+----+------+\nonly showing top 3 rows"},
{h:"Immutabilità",say:"Il chicco originale resta intatto.",p:["I DataFrame di Spark sono <b>immutabili</b>: ogni select o withColumn restituisce un DataFrame <b>nuovo</b>, l'originale non cambia. Se non riassegni il risultato, la modifica si perde.","Per questo si scrivono catene di trasformazioni, una per riga, tra parentesi."]},
{h:"Rinominare, togliere, ordinare",say:"Mettere in fila la grandine.",p:["<code>withColumnRenamed(\"vecchio\", \"nuovo\")</code> rinomina, <code>drop(\"col\")</code> toglie una colonna.","<code>orderBy(\"amount\")</code> ordina; per il decrescente <code>F.col(\"amount\").desc()</code>. <code>limit(n)</code> tiene le prime n righe."],code:'from pyspark.sql import functions as F\n\n(orders\n .withColumnRenamed("amount", "total")\n .drop("order_date", "status")\n .orderBy(F.col("total").desc())\n .limit(3)\n .show())',out:"+--------+--------+------+-----+\n|order_id|customer|  city|total|\n+--------+--------+------+-----+\n|     102|   Bruno|Milano|  120|\n|     104|   Carla|Napoli|   80|\n|     103|    Anna|  Roma|   60|\n+--------+--------+------+-----+"},
{h:"Errori tipici",say:"La Regina fa sciogliere chi si distrae.",p:["<b>Non riassegnare</b>: <code>df.withColumn(...)</code> da solo non cambia df.","<b>Un numero al posto di una colonna</b>: <code>withColumn(\"x\", 1)</code> dà errore, serve <code>F.lit(1)</code>.","<b>Nome di colonna sbagliato</b>: AnalysisException, con l'elenco delle colonne che esistono.","<b>Troppe withColumn in un ciclo</b>: con decine di colonne conviene un unico select."]}
],[
{z:1,t:"mc",q:"Con quale nome si importa di solito pyspark.sql.functions?",m:1,o:["F","fn","spark","sf"],a:0,x:"from pyspark.sql import functions as F."},
{z:1,t:"mc",q:"Che cosa fa withColumn?",o:["Restituisce un DataFrame con una colonna aggiunta o sostituita","Modifica df sul posto","Toglie una colonna","Rinomina il DataFrame"],a:0,x:"Un DataFrame nuovo."},
{z:1,t:"mc",q:"A che cosa serve F.lit?",o:["A creare una colonna con un valore fisso","A leggere un file","A filtrare","A ordinare"],a:0,x:"lit come literal."},
{z:1,t:"mc",q:"Che cosa significa che i DataFrame di Spark sono immutabili?",o:["Ogni trasformazione ne crea uno nuovo","Non si possono leggere","Non si possono salvare","Hanno sempre le stesse colonne"],a:0,x:"L'originale non cambia."},
{z:1,t:"mc",q:"Come si ordina in modo decrescente?",o:["orderBy(F.col(\"amount\").desc())","orderBy(\"amount\", reverse=True)","sort_values(\"amount\")","orderBy(-\"amount\")"],a:0,x:".desc()."},
{z:2,t:"fl",q:"Aggiungi la colonna con l'IVA",c:'df = df.___("vat", F.col("amount") * 0.22)',o:["withColumn","addColumn","select","column"],a:0,x:"withColumn."},
{z:2,t:"fl",q:"Dai un nome alla colonna calcolata",c:'orders.select((F.col("amount") * 2).___("double"))',o:["alias","name","as","rename"],a:0,x:".alias."},
{z:2,t:"bk",q:"Componi: una colonna fissa con la fonte",w:['.withColumn("source",','F.lit("api")',")"],z2:['"api")','F.col("api")'],x:"F.lit."},
{z:2,t:"fl",q:"Rinomina la colonna",c:'df = df.___("amount", "total")',o:["withColumnRenamed","rename","alias","withColumn"],a:0,x:"withColumnRenamed."},
{z:2,t:"or",q:"Metti in ordine: i 2 ordini più grandi, solo id e importo",w:["(orders",' .select("order_id", "amount")',' .orderBy(F.col("amount").desc())'," .limit(2)"," .show())"],x:"Una catena di trasformazioni."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = orders.withColumn("double", F.col("amount") * 2)\nprint(len(orders.columns), len(df.columns))',o:["6 7","7 7","6 6","Errore"],a:0,x:"orders non cambia."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'orders.withColumn("x", F.lit(1))\nprint("x" in orders.columns)',o:["False","True","Errore","None"],a:0,x:"Il risultato non è stato riassegnato."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = orders.orderBy(F.col("amount").desc()).select("customer")\nprint(df.first()["customer"])',o:["Bruno","Anna","Dario","Errore"],a:0,x:"L'importo più alto è il 120 di Bruno."},
{z:3,t:"mc",q:"Che cosa succede?",c:'orders.select("amout").show()',o:["AnalysisException: la colonna amout non esiste","Mostra una colonna vuota","Mostra amount","Niente"],a:0,x:"Il messaggio suggerisce le colonne vere."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = orders.withColumn("amount", F.col("amount") + 10)\nprint(df.orderBy("amount").first()["amount"], len(df.columns))',o:["45 6","35 7","45 7","Errore"],a:0,x:"Stesso nome: la colonna viene sostituita, non aggiunta."}
],[
{t:"fl",q:"Completa",c:'from pyspark.sql import functions as ___',o:["F","f","fn","func"],a:0,x:"F."},
{t:"mc",q:"Che cosa indica F.col(\"city\")?",o:["La colonna city","Il valore \"city\"","Una nuova tabella","Un filtro"],a:0,x:"Un riferimento a colonna."},
{t:"mc",q:"Che cosa fa drop(\"status\")?",o:["Restituisce un DataFrame senza la colonna status","Cancella le righe","Cancella il file","Svuota la colonna"],a:0,x:"Toglie una colonna."},
{t:"bk",q:"Componi: le prime 3 righe",w:["df",".limit(3)",".show()"],z2:[".head",".first(3)"],x:"limit poi show."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.select("city", "amount").columns)',o:["['city', 'amount']","['amount', 'city']","['city']","Errore"],a:0,x:"Le colonne scelte, in ordine."},
{t:"mc",q:"withColumn(\"x\", 1) dà errore. Perché?",o:["Serve una colonna: F.lit(1)","1 non è un nome valido","x esiste già","withColumn non accetta numeri nel nome"],a:0,x:"Un valore fisso va avvolto in lit."},
{t:"mc",q:"A che cosa corrisponde select in SQL?",o:["SELECT","WHERE","GROUP BY","FROM"],a:0,x:"Scelta delle colonne."}
],[
{t:"mc",q:"Che cosa stampa?",c:'df = (orders\n      .withColumn("net", F.col("amount") / 1.25)\n      .withColumn("net", F.round("net", 1)))\nprint(df.orderBy("order_id").first()["net"])',o:["32.0","40.0","32","Errore"],a:0,x:"40 / 1.25 = 32.0, poi arrotondato a un decimale."},
{t:"mc",q:"Trova l'errore",c:'df = orders\ndf.withColumn("vat", F.col("amount") * 0.22)\ndf.select("vat").show()',o:["Il withColumn non è stato riassegnato: vat non esiste","F.col va tra virgolette","select vuole una lista","Non ci sono errori"],a:0,norun:1,x:"AnalysisException su vat."},
{t:"or",q:"Metti in ordine: prepara la tabella per il report",w:["report = (orders",'    .withColumnRenamed("amount", "total")','    .withColumn("loaded_by", F.lit("pipeline"))','    .drop("order_date")','    .orderBy("order_id"))'],x:"Rinomina, aggiungi, togli, ordina."},
{t:"mc",q:"Che cosa stampa?",c:'df = orders.select("order_id", (F.col("amount") > 50).alias("big"))\nprint(df.orderBy("order_id").first()["big"], df.columns)',o:["False ['order_id', 'big']","True ['order_id', 'big']","False ['order_id', 'amount']","Errore"],a:0,x:"Un confronto è anche lui una colonna, di vero o falso."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.orderBy("city", F.col("amount").desc()).first()["order_id"])',o:["102","105","101","Errore"],a:0,x:"Milano viene prima; tra i due di Milano, l'importo più alto è il 102."},
{t:"mc",q:"Devi aggiungere 40 colonne calcolate. Che cosa conviene?",m:1,o:["Un unico select con tutte le espressioni","40 withColumn in un ciclo","40 DataFrame separati","Convertire in pandas"],a:0,x:"Molte withColumn appesantiscono il piano di Spark."},
{t:"mc",q:"Che cosa stampa?",c:'df = spark.createDataFrame([(3, 4)], "a INT, b INT")\nprint(df.select((F.col("a") * F.col("b")).alias("p")).first()["p"])',o:["12","7","34","Errore"],a:0,x:"Le colonne si moltiplicano riga per riga."}
]);
Q37.pyset=SPARK_SET;

/* ---------- Piano 38 · Burrasca · filter e when ---------- */
const Q38=mkFloor(38,"Burrasca","filter, when e otherwise",LAMPO,
"Un porto battuto dalla burrasca, dove solo le navi giuste possono entrare. Qui si impara a filtrare righe e a scrivere condizioni.",
mkBoss("Il Corsaro della Burrasca","pboss38","«Decido io chi entra in porto. Conosci le mie condizioni?»","«Ora cambio le regole! Se, altrimenti, altrimenti ancora!»","«Hai superato ogni posto di blocco. Passa.»","«La tua nave è rimasta fuori. Torna.»","Bandiera del Corsaro"),
[
{h:"filter",say:"Alla Burrasca entrano solo le navi giuste.",p:["<code>df.filter(condizione)</code> tiene le righe per cui la condizione è vera: è il WHERE. <code>where</code> è un sinonimo.","Le condizioni si combinano come in pandas: <code>&amp;</code>, <code>|</code>, <code>~</code>, ognuna tra parentesi."],code:'from pyspark.sql import functions as F\n\n(orders\n .filter((F.col("amount") > 50) & (F.col("status") != "cancelled"))\n .select("order_id", "city", "amount")\n .show())',out:"+--------+------+------+\n|order_id|  city|amount|\n+--------+------+------+\n|     102|Milano|   120|\n|     103|  Roma|    60|\n+--------+------+------+"},
{h:"isin, between, like",say:"Altri posti di blocco.",p:["<code>F.col(\"city\").isin(\"Roma\", \"Napoli\")</code> è IN; <code>.between(40, 80)</code> è BETWEEN (estremi inclusi); <code>.like(\"Mi%\")</code> e <code>.startswith(\"Mi\")</code> confrontano il testo.","Si può anche scrivere la condizione come testo SQL: <code>df.filter(\"amount &gt; 50\")</code>."],code:'from pyspark.sql import functions as F\n\nprint(orders.filter(F.col("city").isin("Roma", "Napoli")).count())\nprint(orders.filter(F.col("amount").between(40, 80)).count())\nprint(orders.filter("city LIKE \'Mi%\'").count())',out:"3\n3\n2"},
{h:"when e otherwise",say:"Se il vento gira…",p:["<code>F.when(condizione, valore)</code> è il CASE WHEN di SQL: più when in catena controllano le condizioni in ordine, e <code>.otherwise(valore)</code> dà il valore se nessuna è vera. Senza otherwise, il risultato è nullo.","Si usa dentro withColumn o select."],code:'from pyspark.sql import functions as F\n\ndf = orders.withColumn(\n    "size",\n    F.when(F.col("amount") >= 100, "large")\n     .when(F.col("amount") >= 50, "medium")\n     .otherwise("small"),\n)\ndf.select("order_id", "amount", "size").orderBy("order_id").show()',out:"+--------+------+------+\n|order_id|amount|  size|\n+--------+------+------+\n|     101|    40| small|\n|     102|   120| large|\n|     103|    60|medium|\n|     104|    80|medium|\n|     105|    35| small|\n+--------+------+------+"},
{h:"distinct e dropDuplicates",say:"Una sola volta per nave.",p:["<code>distinct()</code> toglie le righe identiche; <code>dropDuplicates([\"col\"])</code> tiene una riga per ogni valore delle colonne indicate.","Spesso si combina con select: <code>df.select(\"city\").distinct()</code> sono le città diverse."],code:'print(orders.select("city").distinct().count())\nprint(orders.dropDuplicates(["customer"]).count())',out:"3\n4"},
{h:"Errori tipici",say:"Il Corsaro affonda chi sbaglia rotta.",p:["<b>and e or</b> al posto di &amp; e |: errore.","<b>Parentesi mancanti</b> attorno alle condizioni.","<b>when senza otherwise</b>: le righe che non rientrano diventano nulle.","<b>Ordine dei when</b>: vince la prima condizione vera, quindi le più restrittive vanno prima."]}
],[
{z:1,t:"mc",q:"A che cosa corrisponde filter in SQL?",o:["WHERE","SELECT","GROUP BY","CASE WHEN"],a:0,x:"where è un sinonimo."},
{z:1,t:"mc",q:"A che cosa corrisponde F.when … otherwise?",o:["CASE WHEN … ELSE","WHERE","IF EXISTS","JOIN"],a:0,x:"Condizioni in ordine."},
{z:1,t:"mc",q:"Che cosa vale una riga che non soddisfa nessun when, senza otherwise?",m:1,o:["Null","0","Una stringa vuota","Errore"],a:0,x:"Meglio mettere sempre otherwise."},
{z:1,t:"mc",q:"Gli estremi di between sono inclusi?",o:["Sì","No","Solo il primo","Solo il secondo"],a:0,x:"Come in SQL."},
{z:1,t:"mc",q:"Che cosa fa distinct()?",o:["Toglie le righe identiche","Ordina","Conta","Filtra i nulli"],a:0,x:"Righe uniche."},
{z:2,t:"fl",q:"Solo gli ordini pagati",c:'paid = orders.___(F.col("status") == "paid")',o:["filter","select","when","where_not"],a:0,x:"filter."},
{z:2,t:"fl",q:"Il valore di ripiego",c:'F.when(F.col("amount") > 100, "big").___("normal")',o:["otherwise","else_","default","elif"],a:0,x:"otherwise."},
{z:2,t:"bk",q:"Componi: Roma o Napoli",w:['F.col("city")',".isin(",'"Roma", "Napoli"',")"],z2:[".in(",'== ["Roma", "Napoli"]'],x:"isin."},
{z:2,t:"fl",q:"Una riga per cliente",c:'one = orders.___(["customer"])',o:["dropDuplicates","distinct","unique","removeDuplicates"],a:0,x:"dropDuplicates con le colonne."},
{z:2,t:"or",q:"Metti in ordine: etichetta gli ordini",w:["df = orders.withColumn(",'    "flag",','    F.when(F.col("status") == "cancelled", "ko")','     .otherwise("ok"),',")"],x:"Un CASE WHEN."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(orders.filter((F.col("city") == "Milano") | (F.col("amount") < 50)).count())',o:["3","2","4","Errore"],a:0,x:"102, 105 di Milano e 101 sotto 50."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = orders.withColumn("t", F.when(F.col("amount") > 100, "big"))\nprint(df.filter(F.col("t").isNull()).count())',o:["4","1","0","Errore"],a:0,x:"Senza otherwise, quattro righe restano nulle."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = orders.withColumn("s", F.when(F.col("amount") >= 50, "M").when(F.col("amount") >= 100, "L").otherwise("S"))\nprint(df.filter(F.col("s") == "L").count())',o:["0","1","2","Errore"],a:0,x:"Il 120 entra già nel primo when: L non arriva mai. Le condizioni più restrittive vanno prima."},
{z:3,t:"mc",q:"Che cosa succede?",c:'orders.filter(F.col("amount") > 50 and F.col("city") == "Roma").show()',o:["PySparkValueError: con le colonne si usa &, non and","Mostra l'ordine 103","Mostra tutto","Niente"],a:0,x:"and non vale per le colonne di Spark."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(orders.filter(~F.col("status").isin("paid", "shipped")).first()["order_id"])',o:["104","101","102","Errore"],a:0,x:"Né pagato né spedito: l'annullato."}
],[
{t:"fl",q:"Completa",c:'big = orders.filter(F.col("amount") ___ 100)',o:[">",">>","=>","gt"],a:0,x:">."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.filter(F.col("status") == "paid").count())',o:["3","2","5","Errore"],a:0,x:"Tre pagati."},
{t:"mc",q:"Quale simbolo vale «o» tra due condizioni?",o:["|","or","||","+"],a:0,x:"Tra parentesi."},
{t:"bk",q:"Componi: importi da 40 a 80",w:['F.col("amount")',".between(","40, 80",")"],z2:[".range(","40 to 80"],x:"between."},
{t:"mc",q:"Che cosa fa where?",o:["Lo stesso di filter","Seleziona colonne","Raggruppa","Ordina"],a:0,x:"Sinonimo."},
{t:"mc",q:"Si può filtrare con un testo SQL?",o:["Sì: df.filter(\"amount > 50\")","No","Solo con spark.sql","Solo con when"],a:0,x:"Anche così."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.select("status").distinct().count())',o:["3","5","2","Errore"],a:0,x:"paid, shipped, cancelled."}
],[
{t:"mc",q:"Che cosa stampa?",c:'df = orders.withColumn("bucket", F.when(F.col("amount") < 50, "low").when(F.col("amount") < 100, "mid").otherwise("high"))\nprint(df.filter(F.col("bucket") == "mid").select("order_id").orderBy("order_id").first()[0])',o:["103","104","101","Errore"],a:0,x:"60 e 80 sono mid; il primo per id è 103. Una Row si legge anche per posizione."},
{t:"mc",q:"Trova l'errore",c:'df = orders.withColumn("vip", F.when(F.col("amount") > 100, True))\nprint(df.filter(F.col("vip") == False).count())',o:["Senza otherwise le altre righe sono nulle, non False: il conteggio è 0","when non accetta True","filter vuole and","Non ci sono errori"],a:0,x:"Null non è uguale a False."},
{t:"or",q:"Metti in ordine: città distinte con ordini pagati",w:["(orders",' .filter(F.col("status") == "paid")',' .select("city")'," .distinct()",' .orderBy("city")'," .show())"],x:"Filtra, scegli, togli i doppioni."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.filter(F.col("customer").startswith("A") & (F.col("amount") > 50)).count())',o:["1","2","0","Errore"],a:0,x:"Solo il 103 di Anna supera 50."},
{t:"mc",q:"Che cosa stampa?",c:'df = orders.withColumn("disc", F.when(F.col("city") == "Roma", F.col("amount") * 0.9).otherwise(F.col("amount")))\nprint(df.filter(F.col("city") == "Roma").select("disc").orderBy("disc").first()[0])',o:["36.0","40","54.0","Errore"],a:0,x:"when può restituire anche un'espressione: 40 × 0.9."},
{t:"mc",q:"Vuoi scartare gli ordini annullati e quelli sotto 10. Quale filtro?",m:1,o:['(F.col("status") != "cancelled") & (F.col("amount") >= 10)','(F.col("status") != "cancelled") | (F.col("amount") >= 10)','F.col("status") != "cancelled" & F.col("amount") >= 10','(F.col("status") == "cancelled") & (F.col("amount") < 10)'],a:0,x:"Entrambe le condizioni, con &."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.dropDuplicates(["city", "status"]).count())',o:["4","3","5","Errore"],a:0,x:"Combinazioni diverse di città e stato."}
]);
Q38.pyset=SPARK_SET;

/* ---------- Piano 39 · Ciclone · groupBy e agg ---------- */
const Q39=mkFloor(39,"Ciclone","groupBy e agg",LAMPO,
"Il cuore di un ciclone, dove venti da ogni direzione si riuniscono in un solo vortice. Qui si impara ad aggregare in Spark.",
mkBoss("L'Occhio del Ciclone","pboss39","«Tutto gira intorno a me e si raccoglie nel mio centro. Sai dire quanto pesa ogni vortice?»","«Il vento cambia! Nuovi gruppi, nuove somme!»","«Hai misurato ogni vortice. Passa.»","«Il ciclone ti ha travolto. Torna.»","Occhio di Tempesta"),
[
{h:"groupBy e agg",say:"Al Ciclone tutto si raccoglie.",p:["<code>df.groupBy(\"city\").agg(...)</code> raggruppa e calcola le aggregazioni indicate, ognuna con il suo alias. Le funzioni sono in F: <code>F.sum</code>, <code>F.avg</code>, <code>F.min</code>, <code>F.max</code>, <code>F.count</code>, <code>F.countDistinct</code>.","Il risultato non ha un ordine garantito: per mostrarlo ordinato serve orderBy."],code:'from pyspark.sql import functions as F\n\n(orders\n .groupBy("city")\n .agg(\n     F.count("*").alias("orders"),\n     F.sum("amount").alias("total"),\n     F.round(F.avg("amount"), 1).alias("avg"),\n )\n .orderBy("city")\n .show())',out:"+------+------+-----+----+\n|  city|orders|total| avg|\n+------+------+-----+----+\n|Milano|     2|  155|77.5|\n|Napoli|     1|   80|80.0|\n|  Roma|     2|  100|50.0|\n+------+------+-----+----+"},
{h:"Più colonne e conteggi",say:"Vortici dentro i vortici.",p:["Si può raggruppare per più colonne: <code>groupBy(\"city\", \"status\")</code>.","<code>F.count(\"*\")</code> conta le righe; <code>F.count(\"col\")</code> salta i nulli; <code>F.countDistinct(\"col\")</code> conta i valori diversi. Per un conteggio veloce c'è anche <code>.count()</code> dopo groupBy."],code:'from pyspark.sql import functions as F\n\norders.groupBy("city", "status").count().orderBy("city", "status").show()\nprint(orders.agg(F.countDistinct("customer")).first()[0])',out:"+------+---------+-----+\n|  city|   status|count|\n+------+---------+-----+\n|Milano|     paid|    1|\n|Milano|  shipped|    1|\n|Napoli|cancelled|    1|\n|  Roma|     paid|    2|\n+------+---------+-----+\n\n4"},
{h:"Aggregare tutta la tabella",say:"Il ciclone intero.",p:["<code>df.agg(...)</code> senza groupBy aggrega l'intera tabella in una riga: totali generali. Il risultato è un DataFrame di una riga; <code>.first()</code> lo porta in Python."],code:'from pyspark.sql import functions as F\n\nrow = orders.agg(F.sum("amount").alias("tot"), F.max("amount").alias("top")).first()\nprint(row["tot"], row["top"])',out:"335 120"},
{h:"HAVING e ordine",say:"Solo i vortici più forti.",p:["Dopo groupBy e agg il risultato è un DataFrame normale: un filter sopra è l'HAVING di SQL. Si ordina con orderBy, anche in modo decrescente."],code:'from pyspark.sql import functions as F\n\n(orders\n .filter(F.col("status") != "cancelled")\n .groupBy("customer")\n .agg(F.sum("amount").alias("spent"))\n .filter(F.col("spent") >= 50)\n .orderBy(F.col("spent").desc())\n .show())',out:"+--------+-----+\n|customer|spent|\n+--------+-----+\n|   Bruno|  120|\n|    Anna|  100|\n+--------+-----+"},
{h:"Errori tipici",say:"L'Occhio inghiotte chi si confonde.",p:["<b>Dimenticare l'alias</b>: la colonna si chiama <code>sum(amount)</code>, scomoda da usare dopo.","<b>Aspettarsi un ordine</b> senza orderBy.","<b>filter prima o dopo</b>: prima di groupBy è WHERE (sulle righe), dopo è HAVING (sui gruppi).","<b>sum di Python al posto di F.sum</b>: dentro agg servono le funzioni di Spark."]}
],[
{z:1,t:"mc",q:"A che cosa corrisponde un filter dopo groupBy e agg?",o:["HAVING","WHERE","ORDER BY","SELECT"],a:0,x:"Filtra i gruppi."},
{z:1,t:"mc",q:"Che cosa conta F.countDistinct(\"customer\")?",o:["I clienti diversi","Tutte le righe","I nulli","Le colonne"],a:0,x:"COUNT(DISTINCT)."},
{z:1,t:"mc",q:"Il risultato di un groupBy è ordinato?",o:["No: serve orderBy","Sì, sempre","Solo per i numeri","Solo con alias"],a:0,x:"Nessun ordine garantito."},
{z:1,t:"mc",q:"Che cosa fa df.agg(...) senza groupBy?",o:["Aggrega tutta la tabella in una riga","Errore","Raggruppa per la prima colonna","Niente"],a:0,x:"Totali generali."},
{z:1,t:"mc",q:"Che differenza c'è tra F.count(\"*\") e F.count(\"col\")?",m:1,o:["count(\"col\") salta i nulli","Nessuna","count(\"*\") salta i nulli","count(\"col\") conta le colonne"],a:0,x:"Come in SQL."},
{z:2,t:"fl",q:"Raggruppa per città",c:'orders.___("city").agg(F.sum("amount"))',o:["groupBy","groupby","group","by"],a:0,x:"groupBy, con la B maiuscola."},
{z:2,t:"fl",q:"Dai un nome al totale",c:'.agg(F.sum("amount").___("total"))',o:["alias","name","as_","rename"],a:0,x:"alias."},
{z:2,t:"bk",q:"Componi: media arrotondata a 2 decimali",w:["F.round(",'F.avg("amount"),',"2)"],z2:["round(",'F.mean"amount"'],x:"F.round attorno a F.avg."},
{z:2,t:"fl",q:"Totale generale in Python",c:'tot = orders.agg(F.sum("amount")).___()[0]',o:["first","show","count","sum"],a:0,x:"first porta la riga in Python."},
{z:2,t:"or",q:"Metti in ordine: le città con almeno 2 ordini",w:["(orders",' .groupBy("city")',' .agg(F.count("*").alias("n"))',' .filter(F.col("n") >= 2)',' .orderBy("city")'," .show())"],x:"groupBy, agg, HAVING."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(orders.agg(F.sum("amount")).first()[0])',o:["335","5","120","Errore"],a:0,x:"La somma di tutti gli importi."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(orders.groupBy("city").agg(F.sum("amount")).columns)',o:["['city', 'sum(amount)']","['city', 'amount']","['city', 'total']","Errore"],a:0,x:"Senza alias il nome è scomodo."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'r = orders.groupBy("customer").agg(F.count("*").alias("n")).filter(F.col("n") > 1)\nprint(r.count(), r.first()["customer"])',o:["1 Anna","2 Anna","1 Bruno","Errore"],a:0,x:"Solo Anna ha due ordini."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'r = orders.groupBy("city").agg(F.max("amount").alias("m")).orderBy(F.col("m").desc())\nprint(r.first()["city"], r.first()["m"])',o:["Milano 120","Napoli 80","Roma 60","Errore"],a:0,x:"Il massimo per città, dal più alto."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'df = spark.createDataFrame([("a", 1), ("a", None), ("b", 3)], "g STRING, v INT")\nr = df.groupBy("g").agg(F.count("*").alias("rows"), F.count("v").alias("vals")).orderBy("g")\nprint(r.first()["rows"], r.first()["vals"])',o:["2 1","2 2","1 1","Errore"],a:0,x:"Il gruppo a ha 2 righe ma un solo valore non nullo."}
],[
{t:"fl",q:"Completa",c:'orders.groupBy("city").agg(F.___("amount").alias("avg"))',o:["avg","mean_","average","media"],a:0,x:"F.avg."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.groupBy("status").count().count())',o:["3","5","1","Errore"],a:0,x:"Tre gruppi."},
{t:"mc",q:"Dove va un filtro sulle singole righe?",o:["Prima di groupBy","Dopo agg","Dentro alias","In orderBy"],a:0,x:"È un WHERE."},
{t:"bk",q:"Componi: conta righe per città",w:["orders",'.groupBy("city")',".count()"],z2:[".size()",'.count("city")'],x:"count dopo groupBy."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.agg(F.min("amount")).first()[0])',o:["35","40","120","Errore"],a:0,x:"Il minimo."},
{t:"mc",q:"Perché usare alias nelle aggregazioni?",o:["Per avere nomi di colonna comodi da usare dopo","È obbligatorio","Velocizza","Ordina"],a:0,x:"Altrimenti sum(amount)."},
{t:"mc",q:"Dentro agg si può usare sum di Python?",o:["No, servono le funzioni di F","Sì","Solo con numeri interi","Solo con alias"],a:0,x:"F.sum."}
],[
{t:"mc",q:"Che cosa stampa?",c:'r = (orders.filter(F.col("status") == "paid")\n     .groupBy("city").agg(F.sum("amount").alias("t"))\n     .orderBy("t"))\nprint([row["city"] for row in r.take(2)])',o:["['Milano', 'Roma']","['Roma', 'Milano']","['Milano']","Errore"],a:0,x:"Pagati: Milano 35, Roma 100. take(n) porta in Python le prime n righe."},
{t:"mc",q:"Trova l'errore",c:'r = orders.groupBy("city").agg(F.sum("amount"))\nr.filter(F.col("total") > 100).show()',o:["La colonna si chiama sum(amount): mancava .alias(\"total\")","groupBy vuole una lista","filter non va dopo agg","Non ci sono errori"],a:0,norun:1,x:"AnalysisException su total."},
{t:"or",q:"Metti in ordine: riepilogo per città e stato",w:["(orders",' .groupBy("city", "status")',' .agg(F.sum("amount").alias("total"), F.count("*").alias("n"))',' .orderBy("city", "status")'," .show())"],x:"Più colonne di gruppo, più misure."},
{t:"mc",q:"Che cosa stampa?",c:'r = orders.groupBy("order_date").agg(F.countDistinct("city").alias("c")).filter(F.col("c") > 1)\nprint(r.count())',o:["2","1","3","Errore"],a:0,x:"1 marzo (Roma, Milano) e 3 marzo (Napoli, Milano)."},
{t:"mc",q:"Che cosa stampa?",c:'row = orders.agg(F.sum("amount").alias("s"), F.count("*").alias("n")).first()\nprint(row["s"] / row["n"])',o:["67.0","67","335","Errore"],a:0,x:"Somma e conteggio portati in Python, poi divisi."},
{t:"mc",q:"Vuoi il numero di clienti diversi per città, solo per gli ordini pagati. Quale catena?",m:1,o:['orders.filter(F.col("status") == "paid").groupBy("city").agg(F.countDistinct("customer"))','orders.groupBy("city").agg(F.countDistinct("customer")).filter(F.col("status") == "paid")','orders.groupBy("city").count()','orders.filter(F.col("status") == "paid").agg(F.countDistinct("city"))'],a:0,x:"Il filtro sulle righe va prima."},
{t:"mc",q:"Che cosa stampa?",c:'r = orders.groupBy("customer").agg(F.sum("amount").alias("s")).orderBy(F.col("s").desc(), "customer")\nprint([x["customer"] for x in r.take(3)])',o:["['Bruno', 'Anna', 'Carla']","['Anna', 'Bruno', 'Carla']","['Bruno', 'Carla', 'Anna']","Errore"],a:0,x:"Bruno 120, Anna 100, Carla 80."}
]);
Q39.pyset=SPARK_SET;

/* ---------- Piano 40 · Tempesta · join e union ---------- */
const Q40=mkFloor(40,"Tempesta","join e union",LAMPO,
"Il punto dove due tempeste si scontrano e diventano una sola. Qui si impara a unire DataFrame.",
mkBoss("Il Drago delle Tempeste","pboss40","«Unisco i venti di due mondi. Sai quali gocce sopravvivono all'incontro?»","«Le tempeste si moltiplicano! Chi resta, chi sparisce?»","«Hai domato l'incontro delle tempeste. L'isola è tua.»","«Le tue tempeste si sono annullate. Torna.»","Artiglio del Drago"),
[
{h:"join",say:"Alla Tempesta i DataFrame si incontrano.",p:["<code>a.join(b, on=\"chiave\", how=\"inner\")</code> unisce due DataFrame, come merge in pandas e JOIN in SQL. how può essere <code>\"inner\"</code>, <code>\"left\"</code>, <code>\"right\"</code>, <code>\"full\"</code>.","Con <code>on</code> come nome (o lista di nomi) la chiave compare una volta sola nel risultato."],code:'m = orders.join(customers, on="customer", how="left")\nm.select("order_id", "customer", "segment").orderBy("order_id").show()',out:"+--------+--------+-------+\n|order_id|customer|segment|\n+--------+--------+-------+\n|     101|    Anna|   gold|\n|     102|   Bruno| silver|\n|     103|    Anna|   gold|\n|     104|   Carla|   gold|\n|     105|   Dario|   NULL|\n+--------+--------+-------+"},
{h:"semi e anti",say:"Chi c'è e chi manca.",p:["Due join speciali tengono <b>solo le colonne di sinistra</b>: <code>how=\"left_semi\"</code> tiene le righe che hanno corrispondenza (come EXISTS), <code>how=\"left_anti\"</code> quelle che <b>non</b> ce l'hanno (come NOT EXISTS).","Il left_anti è prezioso nei controlli di qualità: ordini senza cliente, chiavi mancanti."],code:'orders.join(customers, "customer", "left_anti").select("order_id", "customer").show()\ncustomers.join(orders, "customer", "left_semi").select("customer").orderBy("customer").show()',out:"+--------+--------+\n|order_id|customer|\n+--------+--------+\n|     105|   Dario|\n+--------+--------+\n\n+--------+\n|customer|\n+--------+\n|    Anna|\n|   Bruno|\n|   Carla|\n+--------+"},
{h:"Chiavi con nomi diversi",say:"Due venti, due nomi.",p:["Se la chiave ha nomi diversi, la condizione si scrive con le colonne: <code>a.join(b, a[\"cliente\"] == b[\"customer\"], \"left\")</code>. In questo caso entrambe le colonne restano nel risultato, e conviene toglierne una.","Attenzione alle colonne con lo stesso nome nelle due tabelle: dopo il join sono ambigue. Rinominale prima."]},
{h:"union",say:"Tempeste in fila.",p:["<code>a.unionByName(b)</code> mette le righe di b sotto quelle di a, abbinando le colonne <b>per nome</b>: è UNION ALL. <code>union</code> invece abbina per posizione, ed è pericoloso se l'ordine cambia.","Con <code>allowMissingColumns=True</code> le colonne mancanti diventano nulle."],code:'new = spark.createDataFrame(\n    [("Bari", 106, 15)], "city STRING, order_id INT, amount INT")\nall_rows = orders.select("order_id", "city", "amount").unionByName(new)\nprint(all_rows.count())\nall_rows.orderBy(F.col("order_id").desc()).show(2)',out:"6\n+--------+------+------+\n|order_id|  city|amount|\n+--------+------+------+\n|     106|  Bari|    15|\n|     105|Milano|    35|\n+--------+------+------+\nonly showing top 2 rows"},
{h:"Righe che si moltiplicano",say:"Il drago a più teste.",p:["Come in pandas, se la chiave è <b>duplicata</b> a destra, ogni riga di sinistra si moltiplica. Prima di un join controlla che la tabella di dimensione abbia chiavi uniche: <code>df.groupBy(\"k\").count().filter(\"count &gt; 1\")</code>."]},
{h:"Errori tipici",say:"Il Drago divora chi unisce male.",p:["<b>inner al posto di left</b>: righe sparite in silenzio.","<b>Chiavi duplicate</b>: totali gonfiati.","<b>union per posizione</b> con colonne in ordine diverso: valori nelle colonne sbagliate.","<b>Colonne ambigue</b> dopo un join con nomi uguali: AnalysisException."]}
],[
{z:1,t:"mc",q:"Qual è il join predefinito?",m:1,o:["inner","left","full","left_anti"],a:0,x:"Come in SQL."},
{z:1,t:"mc",q:"Che cosa tiene un left_anti join?",o:["Le righe di sinistra senza corrispondenza","Le righe con corrispondenza","Tutte le righe","Le righe di destra"],a:0,x:"NOT EXISTS."},
{z:1,t:"mc",q:"Che cosa tiene un left_semi join?",o:["Le righe di sinistra con corrispondenza, solo le loro colonne","Tutte le colonne di entrambe","Le righe senza corrispondenza","Le righe di destra"],a:0,x:"EXISTS."},
{z:1,t:"mc",q:"Che differenza c'è tra union e unionByName?",o:["union abbina per posizione, unionByName per nome","Nessuna","union toglie i doppioni","unionByName ordina"],a:0,x:"Per nome è più sicuro."},
{z:1,t:"mc",q:"Che cosa succede se la chiave è duplicata nella tabella di destra?",o:["Le righe di sinistra si moltiplicano","Errore","Spariscono","Niente"],a:0,x:"Come in pandas."},
{z:2,t:"fl",q:"Tieni tutti gli ordini",c:'m = orders.join(customers, "customer", ___)',o:['"left"','"inner"','"semi"','"anti"'],a:0,x:"left."},
{z:2,t:"fl",q:"Ordini senza cliente in anagrafica",c:'missing = orders.join(customers, "customer", "___")',o:["left_anti","left_semi","outer","right"],a:0,x:"left_anti."},
{z:2,t:"bk",q:"Componi: join su chiavi con nomi diversi",w:["a.join(b,",'a["cliente"] == b["customer"],','"left")'],z2:['on="cliente"','a.cliente = b.customer'],x:"Una condizione tra colonne."},
{z:2,t:"fl",q:"Impila per nome",c:'all_rows = march.___(april)',o:["unionByName","union_all","concat","append"],a:0,x:"unionByName."},
{z:2,t:"or",q:"Metti in ordine: controlla le chiavi doppie prima del join",w:["dups = (customers",' .groupBy("customer")'," .count()",' .filter(F.col("count") > 1))',"print(dups.count())"],x:"Deve stampare 0."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(orders.join(customers, "customer").count(), orders.join(customers, "customer", "left").count())',o:["4 5","5 5","4 4","Errore"],a:0,x:"Dario non è tra i clienti."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(customers.join(orders, "customer", "left_anti").first()["customer"])',o:["Franco","Dario","Anna","Errore"],a:0,x:"Franco non ha ordini."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(orders.join(customers, "customer", "full").count())',o:["6","5","4","Errore"],a:0,x:"Tutti gli ordini più Franco."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'print(len(orders.join(customers, "customer", "left_semi").columns))',o:["6","8","9","Errore"],a:0,x:"Il semi join tiene solo le colonne di sinistra."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'a = spark.createDataFrame([(1, "x")], "id INT, v STRING")\nb = spark.createDataFrame([("y", 2)], "v STRING, id INT")\nprint(a.unionByName(b).orderBy("id").first()["v"])',o:["x","y","Errore","None"],a:0,x:"Per nome: le colonne si abbinano bene. id 1 ha v = x."}
],[
{t:"fl",q:"Completa",c:'m = orders.___(customers, on="customer", how="inner")',o:["join","merge","union","link"],a:0,x:"join."},
{t:"mc",q:"Che cosa stampa?",c:'print(orders.join(customers, "customer", "left_anti").count())',o:["1","0","2","Errore"],a:0,x:"Solo l'ordine di Dario."},
{t:"mc",q:"Che cosa tiene how=\"full\"?",o:["Tutte le righe di entrambe","Solo le comuni","Solo la sinistra","Niente"],a:0,x:"FULL OUTER JOIN."},
{t:"bk",q:"Componi: clienti che hanno almeno un ordine",w:["customers.join(","orders,",'"customer",','"left_semi")'],z2:['"left_anti")','"inner",'],x:"left_semi."},
{t:"mc",q:"Perché preferire unionByName?",o:["Abbina le colonne per nome anche se l'ordine è diverso","È più veloce","Toglie i doppioni","Ordina"],a:0,x:"union usa la posizione."},
{t:"mc",q:"Con on=\"customer\", quante colonne customer ha il risultato?",o:["Una","Due","Nessuna","Dipende"],a:0,x:"La chiave compare una volta."},
{t:"mc",q:"Che cosa stampa?",c:'print(len(orders.join(customers, "customer").columns))',o:["8","9","6","Errore"],a:0,x:"6 + 3 - 1 chiave comune."}
],[
{t:"mc",q:"Che cosa stampa?",c:'m = orders.join(customers, "customer", "left")\nr = m.groupBy("segment").agg(F.sum("amount").alias("t")).orderBy("segment")\nprint([(x["segment"], x["t"]) for x in r.take(3)])',o:["[(None, 35), ('gold', 180), ('silver', 120)]","[('gold', 180), ('silver', 120)]","[('gold', 180), ('silver', 155)]","Errore"],a:0,x:"A differenza di pandas, Spark tiene il gruppo dei nulli; orderBy mette i nulli per primi."},
{t:"mc",q:"Trova l'errore",c:'all_rows = march.union(april)  # april ha le colonne in un altro ordine',o:["union abbina per posizione: i valori finiscono nelle colonne sbagliate","union non esiste","Serve how","Non ci sono errori"],a:0,x:"unionByName."},
{t:"or",q:"Metti in ordine: ordini con il segmento, solo clienti noti",w:["report = (orders",' .join(customers, "customer", "inner")',' .select("order_id", "customer", "segment", "amount")',' .orderBy("order_id"))'],x:"inner esclude chi non è in anagrafica."},
{t:"mc",q:"Che cosa stampa?",c:'prices = spark.createDataFrame([("Roma", 1), ("Roma", 2)], "city STRING, zone INT")\nprint(orders.join(prices, "city").count())',o:["4","2","5","Errore"],a:0,x:"Roma è doppia a destra: i 2 ordini di Roma diventano 4 righe."},
{t:"mc",q:"Che cosa stampa?",c:'a = spark.createDataFrame([(1, "x")], "id INT, v STRING")\nb = spark.createDataFrame([(2,)], "id INT")\nr = a.unionByName(b, allowMissingColumns=True).orderBy("id")\nprint(r.count(), r.take(2)[1]["v"])',o:["2 None","2 x","1 None","Errore"],a:0,x:"La colonna mancante diventa nulla."},
{t:"mc",q:"Vuoi controllare che ogni ordine abbia un cliente in anagrafica. Quale codice deve stampare 0?",m:1,o:['orders.join(customers, "customer", "left_anti").count()','orders.join(customers, "customer", "left_semi").count()','orders.join(customers, "customer").count()','customers.join(orders, "customer", "left_anti").count()'],a:0,x:"Gli ordini senza corrispondenza."},
{t:"mc",q:"Che cosa stampa?",c:'c2 = customers.withColumnRenamed("customer", "name")\nm = orders.join(c2, orders["customer"] == c2["name"], "inner")\nprint("customer" in m.columns, "name" in m.columns)',o:["True True","True False","False True","Errore"],a:0,x:"Con una condizione tra colonne restano entrambe."}
]);
Q40.pyset=SPARK_SET;

PYFLOORS.push(Q36,Q37,Q38,Q39,Q40);
