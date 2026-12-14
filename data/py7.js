/* DataLeveling · Regno Azzurro (Python) · Isola VII · pandas (piani 31-35) */
const LIRA={name:"Maestra Lira",img:"pmaestro7"};

/* file di esempio creati prima di ogni controllo automatico */
const PD_SET=`import warnings; warnings.filterwarnings("ignore")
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
open("orders_raw.csv", "w", encoding="utf-8").write("""order_id,customer,city,amount,status
101, anna ,Roma,40,paid
102,Bruno,milano,120,shipped
102,Bruno,milano,120,shipped
103,Anna,Roma,,paid
104,Carla,Napoli,80,cancelled
105,Dario,MILANO,n/d,paid
""")
`;

/* ---------- Piano 31 · Peschiera · DataFrame e lettura ---------- */
const Q31=mkFloor(31,"Peschiera","pandas: il DataFrame",LIRA,
"Una peschiera di vasche ordinate in righe e colonne, dove ogni pesce ha il suo posto. Qui entri nel mondo di pandas.",
mkBoss("Il Pescatore di Griglie","pboss31","«Le mie reti hanno righe e colonne. Sai dirmi cosa c'è in ogni maglia?»","«Getto le reti ovunque! Quante righe? Quali colonne?»","«Hai letto ogni maglia della rete. Passa.»","«La tua rete era bucata. Torna.»","Rete del Pescatore"),
[
{h:"Perché pandas",say:"Sono Lira. Alla Peschiera i dati stanno in tabelle.",p:["Finora hai gestito i dati con liste e dizionari, scrivendo a mano ogni ciclo. <b>pandas</b> è la libreria che porta in Python le <b>tabelle</b>: righe, colonne con un nome, operazioni su intere colonne in una riga.","Si usa per esplorare dati, pulirli, fare piccoli e medi ETL. Si installa con <code>pip install pandas</code> e si importa quasi sempre come <code>import pandas as pd</code>. Per dati enormi c'è PySpark, che vedrai nelle prossime isole: le idee sono molto simili."]},
{h:"Il DataFrame",say:"La vasca principale.",p:["Un <b>DataFrame</b> è una tabella. Si può creare da un dizionario in cui ogni chiave è una colonna e ogni valore la lista dei suoi valori.","A sinistra pandas mostra l'<b>indice</b>: l'etichetta di ogni riga, di solito 0, 1, 2…"],code:'import pandas as pd\n\ndf = pd.DataFrame({\n    "city": ["Roma", "Milano", "Napoli"],\n    "amount": [40, 120, 80],\n})\nprint(df)',out:"     city  amount\n0    Roma      40\n1  Milano     120\n2  Napoli      80"},
{h:"Leggere un CSV",say:"Riempire le vasche dal mare.",p:["<code>pd.read_csv(\"orders.csv\")</code> legge un CSV in un DataFrame, già con i numeri convertiti. Con <code>sep=\";\"</code> si cambia separatore.","<code>df.head(n)</code> mostra le prime n righe, <code>df.shape</code> è la coppia (righe, colonne), <code>df.columns</code> i nomi delle colonne."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint(df.shape)\nprint(df.columns.tolist())\nprint(df[["order_id", "city", "amount"]].head(3))',out:"(5, 6)\n['order_id', 'customer', 'city', 'amount', 'status', 'order_date']\n   order_id    city  amount\n0       101    Roma      40\n1       102  Milano     120\n2       103    Roma      60"},
{h:"Lavorare sulle colonne",say:"Una colonna è una fila di pesci.",p:["<code>df[\"amount\"]</code> è una sola colonna, chiamata <b>Series</b>. <code>df[[\"city\", \"amount\"]]</code>, con due parentesi, è un DataFrame con quelle colonne.","Le operazioni valgono per tutta la colonna, senza cicli: <code>.sum()</code>, <code>.mean()</code>, <code>.max()</code>, <code>df[\"amount\"] * 1.22</code>. <code>.tolist()</code> trasforma una Series in lista."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint(df["amount"].sum(), df["amount"].mean(), df["amount"].max())\nprint((df["amount"] * 2).tolist())',out:"335 67.0 120\n[80, 240, 120, 160, 70]"},
{h:"Contare i valori",say:"Quanti pesci per specie?",p:["<code>.value_counts()</code> conta quante volte compare ogni valore di una colonna, dal più frequente. <code>.unique()</code> dà i valori distinti, <code>.nunique()</code> quanti sono."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint(df["city"].value_counts())\nprint(df["customer"].nunique())',out:"city\nRoma      2\nMilano    2\nNapoli    1\nName: count, dtype: int64\n4"},
{h:"Errori tipici",say:"Il Pescatore inganna chi conta male.",p:["<b>Una parentesi sola per più colonne</b>: <code>df[\"city\", \"amount\"]</code> dà KeyError; servono due parentesi.","<b>Separatore sbagliato</b>: tutto finisce in una colonna sola.","<b>head non modifica</b>: <code>df.head(3)</code> restituisce una tabella nuova, df resta intero.","<b>Cicli su righe</b>: in pandas si lavora sulle colonne intere, è più semplice e molto più veloce."]}
],[
{z:1,t:"mc",q:"Che cos'è un DataFrame?",o:["Una tabella con righe e colonne con un nome","Una lista di numeri","Un file CSV","Un dizionario di stringhe"],a:0,x:"La struttura base di pandas."},
{z:1,t:"mc",q:"Con quale nome si importa di solito pandas?",m:1,o:["import pandas as pd","import pandas as pa","from pandas import *","import pd"],a:0,x:"pd è una convenzione."},
{z:1,t:"mc",q:"Che cosa restituisce df.shape?",o:["La coppia (righe, colonne)","Il numero di colonne","I nomi delle colonne","Le prime righe"],a:0,x:"Una tupla."},
{z:1,t:"mc",q:"Che cos'è df[\"amount\"]?",o:["Una sola colonna, una Series","Un DataFrame","Una lista","Un numero"],a:0,x:"Una Series."},
{z:1,t:"mc",q:"Che cosa fa df.head(3)?",o:["Restituisce le prime 3 righe","Cancella le righe dopo la terza","Restituisce 3 colonne","Ordina la tabella"],a:0,x:"df non viene modificato."},
{z:2,t:"fl",q:"Leggi il CSV",c:'df = pd.___("orders.csv")',o:["read_csv","open","load_csv","csv"],a:0,x:"pd.read_csv."},
{z:2,t:"fl",q:"Somma della colonna",c:'total = df["amount"].___()',o:["sum","total","add","count"],a:0,x:".sum()."},
{z:2,t:"bk",q:"Componi: solo le colonne città e importo",w:["df[","[\"city\", \"amount\"]","]"],z2:['"city", "amount"',"df."],x:"Due parentesi."},
{z:2,t:"fl",q:"Quante volte compare ogni città",c:'print(df["city"].___())',o:["value_counts","count","unique","sum"],a:0,x:"value_counts."},
{z:2,t:"or",q:"Metti in ordine: importo medio degli ordini",w:["import pandas as pd",'df = pd.read_csv("orders.csv")','print(df["amount"].mean())'],x:"Stampa 67.0."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(len(df), df["city"].nunique())',o:["5 3","5 5","3 5","Errore"],a:0,x:"5 righe, 3 città diverse."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3]})\nprint((df["a"] * 10).tolist())',o:["[10, 20, 30]","[1, 2, 3, 1, 2, 3]","60","Errore"],a:0,x:"L'operazione vale per ogni valore."},
{z:3,t:"mc",q:"Che cosa succede?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df["city", "amount"])',o:["KeyError: per più colonne servono due parentesi","Stampa le due colonne","Stampa solo city","Niente"],a:0,x:"df[[\"city\", \"amount\"]]."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df["city"].value_counts().index[0])',o:["Roma","Milano","Napoli","Errore"],a:0,x:"Roma e Milano hanno 2 ordini; Roma compare per prima."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nsmall = df.head(2)\nprint(len(df), len(small))',o:["5 2","2 2","5 5","Errore"],a:0,x:"head non modifica df."}
],[
{t:"fl",q:"Completa",c:'import pandas as ___',o:["pd","pa","pnd","df"],a:0,x:"pd."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.shape)',o:["(5, 6)","(6, 5)","5","Errore"],a:0,x:"5 righe e 6 colonne."},
{t:"mc",q:"Che cosa trasforma una Series in lista?",o:[".tolist()",".list()","list[]",".values()"],a:0,x:".tolist()."},
{t:"bk",q:"Componi: crea un DataFrame con una colonna",w:["pd.DataFrame(",'{"x": [1, 2]}',")"],z2:["pd.Table(","[1, 2]"],x:"Un dizionario di liste."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df["amount"].max())',o:["120","335","35","Errore"],a:0,x:"Il massimo della colonna."},
{t:"mc",q:"Che cos'è l'indice di un DataFrame?",o:["L'etichetta di ogni riga","Il nome della tabella","La prima colonna del CSV","Il numero di colonne"],a:0,x:"Di solito 0, 1, 2…"},
{t:"mc",q:"Che cosa conviene fare in pandas invece dei cicli sulle righe?",o:["Operazioni su colonne intere","Usare while","Convertire tutto in stringhe","Niente"],a:0,x:"Più semplice e più veloce."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df["status"].value_counts()["paid"])',o:["3","1","5","Errore"],a:0,x:"Tre ordini pagati."},
{t:"mc",q:"Trova l'errore",c:'import pandas as pd\ndf = pd.read_csv("export_excel.csv")\nprint(df.shape)  # stampa (120, 1)',o:["Una sola colonna: il file usa ; e serve sep=\";\"","head mancante","Il file è vuoto","Non ci sono errori"],a:0,norun:1,x:"Tutte le colonne sono finite in una."},
{t:"or",q:"Metti in ordine: totale con l'IVA",w:["import pandas as pd",'df = pd.read_csv("orders.csv")','gross = df["amount"] * 1.22',"print(round(gross.sum(), 2))"],x:"Un'operazione sulla colonna, poi la somma."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(sorted(df["city"].unique().tolist()))',o:["['Milano', 'Napoli', 'Roma']","['Roma', 'Milano', 'Napoli']","3","Errore"],a:0,x:"Valori distinti, ordinati."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.DataFrame({"q": [2, 3], "p": [10, 5]})\nprint((df["q"] * df["p"]).sum())',o:["35","20","15","Errore"],a:0,x:"Le colonne si moltiplicano riga per riga: 20 + 15."},
{t:"mc",q:"Hai 2 milioni di righe in un CSV e ti serve il totale degli importi. Quale codice?",m:1,o:['pd.read_csv(f)["amount"].sum()',"Un for su ogni riga con csv.reader","df.head()[\"amount\"].sum()","len(pd.read_csv(f))"],a:0,x:"Un'operazione sulla colonna."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df[["city", "amount"]].shape)',o:["(5, 2)","(2, 5)","(5, 6)","Errore"],a:0,x:"Le stesse righe, due colonne."}
]);
Q31.pyset=PD_SET;

/* ---------- Piano 32 · Setaccio · filtri, loc e iloc ---------- */
const Q32=mkFloor(32,"Setaccio","Filtri, loc e iloc",LIRA,
"Una cascata di setacci d'argento che lasciano passare solo ciò che serve. Qui si impara a scegliere righe e colonne.",
mkBoss("L'Airone Selettivo","pboss32","«Io pesco solo ciò che voglio, e lascio il resto. Sai scegliere come me?»","«Ora le condizioni si moltiplicano! E, o, non…»","«Hai setacciato ogni riga. Passa.»","«Il tuo setaccio ha lasciato passare tutto. Torna.»","Piuma dell'Airone"),
[
{h:"Filtri con condizioni",say:"Al Setaccio si tiene solo ciò che serve.",p:["Un confronto su una colonna, come <code>df[\"amount\"] &gt; 50</code>, dà una Series di True e False, una per riga: si chiama <b>maschera</b>.","Mettendo la maschera tra parentesi quadre, <code>df[maschera]</code>, restano solo le righe True. È il WHERE di SQL."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint((df["amount"] > 50).tolist())\nprint(df[df["amount"] > 50][["order_id", "amount"]])',out:"[False, True, True, True, False]\n   order_id  amount\n1       102     120\n2       103      60\n3       104      80"},
{h:"Più condizioni",say:"Setacci uno sopra l'altro.",p:["Le condizioni si combinano con <code>&amp;</code> (e), <code>|</code> (o) e <code>~</code> (non), <b>ognuna tra parentesi</b>. Le parole and e or qui non funzionano.","<code>.isin([...])</code> controlla l'appartenenza a un elenco, come IN di SQL."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nmask = (df["city"] == "Milano") & (df["status"] == "paid")\nprint(df[mask]["order_id"].tolist())\nprint(df[df["city"].isin(["Roma", "Napoli"])]["order_id"].tolist())\nprint(df[~(df["status"] == "paid")]["order_id"].tolist())',out:"[105]\n[101, 103, 104]\n[102, 104]"},
{h:"loc: per etichetta",say:"Scegli righe e colonne insieme.",p:["<code>df.loc[righe, colonne]</code> seleziona per <b>etichetta</b>: le righe con una maschera o con i valori dell'indice, le colonne per nome.","È il modo consigliato per filtrare e scegliere colonne in un colpo solo, e per <b>modificare</b> valori."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint(df.loc[df["city"] == "Roma", ["order_id", "amount"]])\ndf.loc[df["status"] == "cancelled", "amount"] = 0\nprint(df["amount"].tolist())',out:"   order_id  amount\n0       101      40\n2       103      60\n[40, 120, 60, 0, 35]"},
{h:"iloc: per posizione",say:"Contare le vasche dall'inizio.",p:["<code>df.iloc[righe, colonne]</code> seleziona per <b>posizione</b>, con i numeri e le fette che conosci dalle liste: <code>df.iloc[0]</code> è la prima riga, <code>df.iloc[:2, :3]</code> le prime 2 righe e 3 colonne, <code>df.iloc[-1]</code> l'ultima."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint(df.iloc[0]["customer"], df.iloc[-1]["customer"])\nprint(df.iloc[1:3, 0:3])',out:"Anna Dario\n   order_id customer    city\n1       102    Bruno  Milano\n2       103     Anna    Roma"},
{h:"Ordinare e nuove colonne",say:"Mettere in fila il pescato.",p:["<code>df.sort_values(\"amount\", ascending=False)</code> ordina; con una lista di colonne ordina per più criteri. <code>df[\"nuova\"] = espressione</code> aggiunge una colonna.","Dopo un filtro l'indice conserva le etichette originali: <code>reset_index(drop=True)</code> lo rinumera da 0."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\ndf["vat"] = df["amount"] * 0.22\ntop = df.sort_values("amount", ascending=False).head(2)\nprint(top[["order_id", "amount", "vat"]])\nprint(top.reset_index(drop=True).index.tolist())',out:"   order_id  amount   vat\n1       102     120  26.4\n3       104      80  17.6\n[0, 1]"},
{h:"Errori tipici",say:"L'Airone punge chi sbaglia i simboli.",p:["<b>and/or al posto di &amp;/|</b>: ValueError.","<b>Parentesi mancanti</b>: <code>df[\"a\"] &gt; 1 &amp; df[\"b\"] &lt; 2</code> viene letto nel modo sbagliato.","<b>Modificare un filtro a catena</b>: <code>df[df[\"x\"] &gt; 0][\"y\"] = 1</code> non cambia df; usa <code>df.loc[maschera, \"y\"] = 1</code>.","<b>Confondere loc e iloc</b>: dopo un filtro l'etichetta 3 non è la posizione 3."]}
],[
{z:1,t:"mc",q:"Che cosa restituisce df[\"amount\"] > 50?",o:["Una Series di True e False","Le righe sopra 50","Un numero","Un errore"],a:0,x:"Una maschera."},
{z:1,t:"mc",q:"Quale simbolo combina due condizioni con «e» in pandas?",m:1,o:["&","and","&&","+"],a:0,x:"Con le parentesi attorno a ogni condizione."},
{z:1,t:"mc",q:"Che differenza c'è tra loc e iloc?",o:["loc usa le etichette, iloc le posizioni","Nessuna","iloc usa i nomi","loc è più veloce"],a:0,x:"Etichette contro numeri di posizione."},
{z:1,t:"mc",q:"Che cosa fa ~ davanti a una maschera?",o:["La inverte","La ripete","La somma","La cancella"],a:0,x:"Non."},
{z:1,t:"mc",q:"A che cosa corrisponde .isin([...])?",o:["A IN di SQL","A LIKE","A BETWEEN","A JOIN"],a:0,x:"Appartenenza a un elenco."},
{z:2,t:"fl",q:"Ordini sopra 100",c:'big = df[df["amount"] ___ 100]',o:[">","=>","&","in"],a:0,x:"Un confronto."},
{z:2,t:"fl",q:"Roma oppure Napoli",c:'mask = (df["city"] == "Roma") ___ (df["city"] == "Napoli")',o:["|","or","||","+"],a:0,x:"|."},
{z:2,t:"bk",q:"Componi: id e importo degli ordini pagati",w:["df.loc[",'df["status"] == "paid",','["order_id", "amount"]',"]"],z2:["df.iloc[",'"paid"'],x:"Maschera, poi colonne."},
{z:2,t:"fl",q:"La prima riga per posizione",c:'first = df.___[0]',o:["iloc","loc","row","at"],a:0,x:"iloc."},
{z:2,t:"or",q:"Metti in ordine: i 2 ordini più grandi",w:["import pandas as pd",'df = pd.read_csv("orders.csv")','top = df.sort_values("amount", ascending=False).head(2)','print(top["order_id"].tolist())'],x:"Stampa [102, 104]."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df[(df["amount"] >= 40) & (df["amount"] <= 80)]["order_id"].tolist())',o:["[101, 103, 104]","[103, 104]","[101, 102, 103, 104]","Errore"],a:0,x:"Un BETWEEN: 40, 60 e 80."},
{z:3,t:"mc",q:"Che cosa succede?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df[(df["amount"] > 50) and (df["city"] == "Roma")])',o:["ValueError: con le Series si usa &, non and","Stampa l'ordine 103","Stampa una tabella vuota","Niente"],a:0,x:"and vuole un solo True o False."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nroma = df[df["city"] == "Roma"]\nprint(roma.index.tolist(), roma.iloc[1]["order_id"])',o:["[0, 2] 103","[0, 1] 103","[0, 2] 101","Errore"],a:0,x:"Le etichette restano 0 e 2; la posizione 1 è la seconda riga."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\ndf.loc[df["city"] == "Milano", "amount"] = df["amount"] * 2\nprint(df["amount"].sum())',o:["490","335","645","Errore"],a:0,x:"Raddoppiano solo 120 e 35: 335 + 155."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.sort_values(["city", "amount"])["order_id"].tolist())',o:["[105, 102, 104, 101, 103]","[102, 105, 104, 103, 101]","[101, 102, 103, 104, 105]","Errore"],a:0,x:"Per città, poi per importo crescente."}
],[
{t:"fl",q:"Completa",c:'paid = df[df["status"] ___ "paid"]',o:["==","=","is","eq"],a:0,x:"=="},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(len(df[df["city"] == "Milano"]))',o:["2","1","5","Errore"],a:0,x:"Due ordini."},
{t:"mc",q:"Che cosa fa reset_index(drop=True)?",o:["Rinumera le righe da 0","Cancella le righe","Ordina","Toglie una colonna"],a:0,x:"Dopo un filtro."},
{t:"bk",q:"Componi: l'ultima riga",w:["df",".iloc","[-1]"],z2:[".loc","[last]"],x:"Posizione -1."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.iloc[2]["city"])',o:["Roma","Milano","Napoli","Errore"],a:0,x:"La terza riga è l'ordine 103."},
{t:"mc",q:"Come si aggiunge una colonna?",o:["df[\"nuova\"] = espressione","df.add(\"nuova\")","df + \"nuova\"","df.append(\"nuova\")"],a:0,x:"Assegnazione."},
{t:"mc",q:"Che cosa ordina sort_values(\"amount\", ascending=False)?",o:["Dal più grande al più piccolo","Dal più piccolo","Per nome","Niente"],a:0,x:"Decrescente."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.loc[~df["city"].isin(["Roma"]), "amount"].sum())',o:["235","100","335","Errore"],a:0,x:"Tutti tranne Roma: 120 + 80 + 35."},
{t:"mc",q:"Trova l'errore",c:'df[df["status"] == "cancelled"]["amount"] = 0',o:["Modifica una copia: df non cambia. Serve df.loc[maschera, \"amount\"] = 0","== va scritto =","Manca iloc","Non ci sono errori"],a:0,norun:1,x:"Assegnazione a catena."},
{t:"or",q:"Metti in ordine: importo netto per gli ordini pagati di Roma",w:['mask = (df["city"] == "Roma") & (df["status"] == "paid")','net = df.loc[mask, "amount"] / 1.22',"print(round(net.sum(), 2))"],x:"Maschera, loc, calcolo."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nf = df[df["amount"] > 50]\nprint(f.loc[3, "customer"], f.iloc[0]["customer"])',o:["Carla Bruno","Carla Anna","Dario Bruno","Errore"],a:0,x:"L'etichetta 3 è l'ordine 104; la prima posizione del filtro è l'ordine 102."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\ndf["big"] = df["amount"] > 50\nprint(df["big"].sum())',o:["3","2","5","Errore"],a:0,x:"True conta come 1: tre ordini sopra 50."},
{t:"mc",q:"Vuoi gli ordini pagati oppure sopra 100. Quale maschera?",m:1,o:['(df["status"] == "paid") | (df["amount"] > 100)','df["status"] == "paid" | df["amount"] > 100','(df["status"] == "paid") or (df["amount"] > 100)','(df["status"] == "paid") & (df["amount"] > 100)'],a:0,x:"| con le parentesi."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.iloc[:2, -1].tolist())',o:["['2026-03-01', '2026-03-01']","[101, 102]","['Anna', 'Bruno']","Errore"],a:0,x:"Prime due righe, ultima colonna: le date."}
]);
Q32.pyset=PD_SET;

/* ---------- Piano 33 · Lavatoio · pulizia dei dati ---------- */
const Q33=mkFloor(33,"Lavatoio","Pulizia dei dati",LIRA,
"Un antico lavatoio di pietra dove l'acqua corrente porta via fango e alghe. Qui si impara a pulire i dati sporchi.",
mkBoss("La Lavandaia delle Nebbie","pboss33","«I tuoi dati sono pieni di macchie. Credi davvero di saperli lavare?»","«Ora sporco tutto di nuovo! Spazi, doppioni, buchi!»","«I tuoi dati brillano come l'acqua di sorgente. Passa.»","«Hai lasciato le macchie. Torna.»","Sapone di Nebbia"),
[
{h:"Dati sporchi",say:"Al Lavatoio niente arriva pulito.",p:["I dati veri sono sempre sporchi: valori mancanti, righe doppie, spazi in più, maiuscole a caso, numeri scritti come testo («n/d»). Prima di qualsiasi calcolo vanno puliti, altrimenti i totali mentono.","Il file <code>orders_raw.csv</code> li ha tutti."],code:'import pandas as pd\n\nraw = pd.read_csv("orders_raw.csv")\nprint(raw)',out:"   order_id customer    city amount     status\n0       101    anna     Roma     40       paid\n1       102    Bruno  milano    120    shipped\n2       102    Bruno  milano    120    shipped\n3       103     Anna    Roma    NaN       paid\n4       104    Carla  Napoli     80  cancelled\n5       105    Dario  MILANO    n/d       paid"},
{h:"Valori mancanti",say:"Le macchie invisibili.",p:["Un valore mancante in pandas è <code>NaN</code>. <code>.isna()</code> dà la maschera dei mancanti; <code>.isna().sum()</code> li conta colonna per colonna.","<code>.dropna(subset=[...])</code> toglie le righe con mancanti in quelle colonne; <code>.fillna(valore)</code> li sostituisce. Scegli con giudizio: riempire un importo con 0 cambia la media."],code:'import pandas as pd\n\nraw = pd.read_csv("orders_raw.csv")\nprint(raw.isna().sum().tolist())\nprint(len(raw.dropna(subset=["amount"])))',out:"[0, 0, 0, 1, 0]\n5"},
{h:"Doppioni",say:"Lo stesso panno lavato due volte.",p:["<code>.duplicated()</code> segna le righe identiche a una precedente; <code>.drop_duplicates()</code> le toglie. Con <code>subset=[\"order_id\"]</code> si guarda solo la chiave."],code:'import pandas as pd\n\nraw = pd.read_csv("orders_raw.csv")\nprint(raw.duplicated().sum())\nprint(raw.drop_duplicates(subset=["order_id"])["order_id"].tolist())',out:"1\n[101, 102, 103, 104, 105]"},
{h:"Testo pulito",say:"Via gli spazi e le maiuscole a caso.",p:["Con <code>.str</code> si applicano i metodi delle stringhe a tutta la colonna: <code>.str.strip()</code>, <code>.str.lower()</code>, <code>.str.title()</code> (iniziale maiuscola), <code>.str.contains(\"x\")</code>.","Senza pulizia, «milano» e «MILANO» sono due città diverse."],code:'import pandas as pd\n\nraw = pd.read_csv("orders_raw.csv")\nraw["city"] = raw["city"].str.strip().str.title()\nraw["customer"] = raw["customer"].str.strip().str.title()\nprint(raw["city"].unique().tolist(), raw["customer"].unique().tolist())',out:"['Roma', 'Milano', 'Napoli'] ['Anna', 'Bruno', 'Carla', 'Dario']"},
{h:"Tipi giusti",say:"Ogni cosa nella sua vasca.",p:["Se una colonna numerica contiene un testo come «n/d», pandas la legge come testo. <code>pd.to_numeric(col, errors=\"coerce\")</code> converte e trasforma in NaN ciò che non è un numero.","<code>.astype(int)</code> cambia tipo quando i valori sono già puliti; <code>pd.to_datetime(col)</code> converte le date."],code:'import pandas as pd\n\nraw = pd.read_csv("orders_raw.csv")\nraw["amount"] = pd.to_numeric(raw["amount"], errors="coerce")\nprint(raw["amount"].tolist())\nprint(raw["amount"].sum(), raw["amount"].isna().sum())',out:"[40.0, 120.0, 120.0, nan, 80.0, nan]\n360.0 2"},
{h:"Errori tipici",say:"La Lavandaia rimette le macchie a chi si distrae.",p:["<b>Dimenticare di salvare</b>: <code>df.dropna()</code> restituisce una tabella nuova; df resta sporco se non riassegni.","<b>fillna(0) su tutto</b>: nasconde i problemi e falsa le medie.","<b>astype su valori sporchi</b>: ValueError; prima to_numeric.","<b>Pulire dopo aver contato</b>: doppioni e maiuscole vanno sistemati prima di raggruppare."]}
],[
{z:1,t:"mc",q:"Come si chiama un valore mancante in pandas?",m:1,o:["NaN","null","None sempre","0"],a:0,x:"Not a Number."},
{z:1,t:"mc",q:"Che cosa fa .isna().sum()?",o:["Conta i mancanti per colonna","Somma i valori","Toglie i mancanti","Riempie i mancanti"],a:0,x:"True conta 1."},
{z:1,t:"mc",q:"Che cosa fa drop_duplicates()?",o:["Toglie le righe doppie","Toglie i mancanti","Raddoppia le righe","Ordina"],a:0,x:"Doppioni."},
{z:1,t:"mc",q:"Perché pulire maiuscole e spazi nelle città?",o:["Altrimenti «milano» e «MILANO» contano come città diverse","Per velocità","Per ordinare","Non serve"],a:0,x:"I raggruppamenti sbaglierebbero."},
{z:1,t:"mc",q:"Che cosa fa errors=\"coerce\" in pd.to_numeric?",o:["Trasforma in NaN ciò che non è un numero","Dà errore","Cancella la colonna","Converte in testo"],a:0,x:"Così «n/d» diventa NaN."},
{z:2,t:"fl",q:"Togli le righe senza importo",c:'df = df.___(subset=["amount"])',o:["dropna","fillna","isna","drop_duplicates"],a:0,x:"dropna."},
{z:2,t:"fl",q:"Togli gli spazi in tutta la colonna",c:'df["city"] = df["city"].str.___()',o:["strip","trim","clean","lower"],a:0,x:".str.strip()."},
{z:2,t:"bk",q:"Componi: un doppione per ogni order_id al massimo",w:["df = df.drop_duplicates(",'subset=["order_id"]',")"],z2:["df.unique(",'["order_id"] ='],x:"subset sulla chiave."},
{z:2,t:"fl",q:"Riempi i mancanti con 0",c:'df["qty"] = df["qty"].___(0)',o:["fillna","dropna","replace_na","isna"],a:0,x:"fillna."},
{z:2,t:"or",q:"Metti in ordine: pulisci la colonna degli importi",w:["import pandas as pd",'raw = pd.read_csv("orders_raw.csv")','raw["amount"] = pd.to_numeric(raw["amount"], errors="coerce")','raw = raw.dropna(subset=["amount"])'],x:"Prima la conversione, poi via i mancanti."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\nraw = pd.read_csv("orders_raw.csv")\nprint(len(raw), len(raw.drop_duplicates()))',o:["6 5","6 6","5 5","Errore"],a:0,x:"Una riga doppia."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\nraw = pd.read_csv("orders_raw.csv")\nprint(raw["city"].str.lower().nunique(), raw["city"].nunique())',o:["3 4","3 3","4 4","Errore"],a:0,x:"Senza pulizia Roma, milano, Napoli e MILANO sono 4 valori diversi."},
{z:3,t:"mc",q:"Che cosa succede?",c:'import pandas as pd\nraw = pd.read_csv("orders_raw.csv")\nraw["amount"] = raw["amount"].astype(float)',o:["ValueError: «n/d» non si converte in numero","Converte tutto","Trasforma n/d in NaN","Niente"],a:0,x:"Serve to_numeric con errors=\"coerce\"."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.DataFrame({"a": [10, None, 30]})\nprint(df["a"].mean(), df["a"].fillna(0).mean())',o:["20.0 13.333333333333334","13.333333333333334 20.0","20.0 20.0","Errore"],a:0,x:"mean ignora i NaN; riempiendo con 0 la media scende."},
{z:3,t:"mc",q:"Trova l'errore",c:'df = pd.read_csv("orders_raw.csv")\ndf.drop_duplicates()\nprint(len(df))',o:["drop_duplicates restituisce una tabella nuova: va riassegnata","drop_duplicates vuole subset","len non funziona","Non ci sono errori"],a:0,norun:1,x:"df = df.drop_duplicates()."}
],[
{t:"fl",q:"Completa: conta i mancanti",c:'print(df.___().sum())',o:["isna","dropna","fillna","null"],a:0,x:"isna."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ns = pd.Series([" a", "B "])\nprint(s.str.strip().str.lower().tolist())',o:["['a', 'b']","[' a', 'b ']","['A', 'B']","Errore"],a:0,x:"strip poi lower."},
{t:"mc",q:"Che cosa fa .str.title()?",o:["Mette la prima lettera maiuscola","Tutto maiuscolo","Tutto minuscolo","Toglie gli spazi"],a:0,x:"milano → Milano."},
{t:"bk",q:"Componi: converti le date",w:['df["order_date"]',"=",'pd.to_datetime(df["order_date"])'],z2:['df["order_date"].date()',"astype(date)"],x:"pd.to_datetime."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ns = pd.Series(["5", "x", "7"])\nprint(pd.to_numeric(s, errors="coerce").sum())',o:["12.0","12","Errore","57"],a:0,x:"x diventa NaN e viene ignorato."},
{t:"mc",q:"Perché non riempire sempre i mancanti con 0?",o:["Falsa medie e conteggi","È lento","Non si può","Cancella la colonna"],a:0,x:"Un importo sconosciuto non è zero."},
{t:"mc",q:"Che cosa conta duplicated().sum()?",o:["Le righe identiche a una precedente","Tutte le righe","I mancanti","Le colonne"],a:0,x:"I doppioni."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\nraw = pd.read_csv("orders_raw.csv")\nraw = raw.drop_duplicates()\nraw["city"] = raw["city"].str.title()\nraw["amount"] = pd.to_numeric(raw["amount"], errors="coerce")\nprint(raw[raw["city"] == "Milano"]["amount"].sum())',o:["120.0","240.0","155.0","Errore"],a:0,x:"Dopo i doppioni resta un 120; l'altro ordine di Milano ha n/d."},
{t:"mc",q:"Trova l'errore",c:'raw["city"] = raw["city"].title()',o:["Sulle Series i metodi delle stringhe passano da .str: .str.title()","title va in maiuscolo","Manca strip","Non ci sono errori"],a:0,norun:1,x:"AttributeError."},
{t:"or",q:"Metti in ordine: la pulizia completa",w:['raw = pd.read_csv("orders_raw.csv")','raw = raw.drop_duplicates(subset=["order_id"])','raw["city"] = raw["city"].str.strip().str.title()','raw["amount"] = pd.to_numeric(raw["amount"], errors="coerce")','clean = raw.dropna(subset=["amount"])'],x:"Doppioni, testo, tipi, mancanti."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\nraw = pd.read_csv("orders_raw.csv")\nraw["amount"] = pd.to_numeric(raw["amount"], errors="coerce")\nprint(raw["amount"].isna().sum(), raw.dropna().shape[0])',o:["2 4","1 5","2 6","Errore"],a:0,x:"Un vuoto e un n/d: restano 4 righe."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ns = pd.Series([1.0, 2.0, 3.0])\nprint(s.astype(int).tolist())',o:["[1, 2, 3]","[1.0, 2.0, 3.0]","['1', '2', '3']","Errore"],a:0,x:"Valori puliti: astype funziona."},
{t:"mc",q:"In un report, i clienti senza email vanno contati a parte. Che cosa usi?",m:1,o:['df["email"].isna().sum()','df["email"].fillna("").count()','df.dropna()','len(df)'],a:0,x:"Contare i mancanti, senza nasconderli."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\nraw = pd.read_csv("orders_raw.csv")\nprint(raw["customer"].str.contains("nna").sum())',o:["2","1","0","Errore"],a:0,x:"« anna » e «Anna» contengono nna."}
]);
Q33.pyset=PD_SET;

/* ---------- Piano 34 · Branco · groupby ---------- */
const Q34=mkFloor(34,"Branco","Raggruppare con groupby",LIRA,
"Acque limpide dove i pesci nuotano in banchi della stessa specie. Qui si impara a raggruppare e riassumere.",
mkBoss("Il Banco d'Argento","pboss34","«Siamo mille, ma ci muoviamo come uno solo. Sai contarci per gruppo?»","«Ci dividiamo e ci riuniamo! Quanti in ogni gruppo, adesso?»","«Hai contato ogni banco. Passa.»","«Hai perso il conto dei banchi. Torna.»","Scaglia d'Argento"),
[
{h:"groupby",say:"Al Branco ogni pesce sta con i suoi simili.",p:["<code>df.groupby(\"city\")[\"amount\"].sum()</code> divide le righe in gruppi per città e somma gli importi di ogni gruppo. È il GROUP BY di SQL, e fa in una riga quello che al piano 23 hai fatto con un dizionario.","Il risultato è una Series con le città come indice."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint(df.groupby("city")["amount"].sum())',out:"city\nMilano    155\nNapoli     80\nRoma      100\nName: amount, dtype: int64"},
{h:"Funzioni di aggregazione",say:"Misurare ogni banco.",p:["Oltre a sum: <code>mean</code>, <code>min</code>, <code>max</code>, <code>count</code> (valori non mancanti), <code>nunique</code> (distinti), <code>size()</code> (righe del gruppo)."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint(df.groupby("city")["amount"].mean().to_dict())\nprint(df.groupby("city").size().to_dict())',out:"{'Milano': 77.5, 'Napoli': 80.0, 'Roma': 50.0}\n{'Milano': 2, 'Napoli': 1, 'Roma': 2}"},
{h:"Più aggregazioni con agg",say:"Più misure in un colpo solo.",p:["Con <code>.agg()</code> e gli argomenti per nome scegli il nome di ogni colonna di risultato: <code>nome=(\"colonna\", \"funzione\")</code>.","<code>.reset_index()</code> trasforma l'indice dei gruppi in una colonna normale: torni ad avere una tabella piatta."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nsummary = df.groupby("city").agg(\n    orders=("order_id", "count"),\n    total=("amount", "sum"),\n    best=("amount", "max"),\n).reset_index()\nprint(summary)',out:"     city  orders  total  best\n0  Milano       2    155   120\n1  Napoli       1     80    80\n2    Roma       2    100    60"},
{h:"Più colonne di gruppo",say:"Banchi dentro i banchi.",p:["Con una lista di colonne si raggruppa per tutte: <code>df.groupby([\"city\", \"status\"])</code>. Ogni combinazione esistente diventa un gruppo."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nprint(df.groupby(["city", "status"])["amount"].sum().reset_index())',out:"     city     status  amount\n0  Milano       paid      35\n1  Milano    shipped     120\n2  Napoli  cancelled      80\n3    Roma       paid     100"},
{h:"Filtrare i gruppi",say:"Solo i banchi più grandi.",p:["Dopo l'aggregazione il risultato è una tabella normale: la filtri come sempre. È l'equivalente di HAVING.","E puoi ordinarlo: le città dal totale più alto."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\ns = df.groupby("city", as_index=False)["amount"].sum()\nprint(s[s["amount"] > 90].sort_values("amount", ascending=False))',out:"     city  amount\n0  Milano     155\n2    Roma     100"},
{h:"Errori tipici",say:"Il Banco confonde chi conta male.",p:["<b>count contro size</b>: count salta i mancanti, size conta tutte le righe.","<b>Dimenticare reset_index</b> e poi cercare la colonna city che è finita nell'indice.","<b>Raggruppare dati sporchi</b>: «Roma» e «roma » diventano due gruppi.","<b>Aggregare la colonna sbagliata</b>: la somma degli id non significa niente."]}
],[
{z:1,t:"mc",q:"A che cosa corrisponde groupby in SQL?",o:["GROUP BY","WHERE","ORDER BY","JOIN"],a:0,x:"Raggruppare."},
{z:1,t:"mc",q:"Che differenza c'è tra count e size?",o:["count salta i mancanti, size conta tutte le righe","Nessuna","size salta i mancanti","count conta le colonne"],a:0,x:"Attenzione ai NaN."},
{z:1,t:"mc",q:"Che cosa fa reset_index() dopo un groupby?",o:["Riporta i gruppi da indice a colonna","Cancella i gruppi","Ordina","Toglie i mancanti"],a:0,x:"Una tabella piatta."},
{z:1,t:"mc",q:"Come si filtrano i gruppi dopo l'aggregazione?",o:["Con una maschera sul risultato, come HAVING","Con WHERE","Non si può","Con iloc"],a:0,x:"Il risultato è una tabella normale."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.groupby("city")["amount"].sum()["Roma"])',o:["100","40","60","Errore"],a:0,x:"40 + 60."},
{z:2,t:"fl",q:"Totale per città",c:'df.___("city")["amount"].sum()',o:["groupby","group","group_by","by"],a:0,x:"groupby."},
{z:2,t:"fl",q:"Numero di righe per gruppo",c:'df.groupby("status").___()',o:["size","len","count_rows","shape"],a:0,x:"size."},
{z:2,t:"bk",q:"Componi: totale con un nome scelto",w:['df.groupby("city").agg(','total=("amount", "sum")',")"],z2:['total="amount"','sum("amount")'],x:"nome=(colonna, funzione)."},
{z:2,t:"fl",q:"Città e stato insieme",c:'df.groupby(___)["amount"].sum()',o:['["city", "status"]','"city", "status"','("city" + "status")','"city status"'],a:0,x:"Una lista."},
{z:2,t:"or",q:"Metti in ordine: le città con più di un ordine",w:['counts = df.groupby("city", as_index=False).size()','big = counts[counts["size"] > 1]','print(big["city"].tolist())'],x:"Stampa ['Milano', 'Roma']."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.groupby("customer")["order_id"].count().max())',o:["2","1","5","Errore"],a:0,x:"Anna ha 2 ordini."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.DataFrame({"g": ["a", "a", "b"], "v": [1, None, 3]})\nprint(df.groupby("g")["v"].count().tolist(), df.groupby("g").size().tolist())',o:["[1, 1] [2, 1]","[2, 1] [2, 1]","[1, 1] [1, 1]","Errore"],a:0,x:"count salta il mancante."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\ns = df.groupby("status")["amount"].sum()\nprint(s.sort_values(ascending=False).index[0], s.max())',o:["paid 135","shipped 120","cancelled 80","Errore"],a:0,x:"Gli ordini pagati sommano 40 + 60 + 35 = 135, più dell'unico spedito da 120. Ordinando in modo decrescente, la prima etichetta è quella del massimo."},
{z:3,t:"mc",q:"Trova l'errore",c:'s = df.groupby("city")["amount"].sum()\nprint(s["city"])',o:["Le città sono nell'indice, non in una colonna: serve reset_index()","sum va prima","groupby vuole una lista","Non ci sono errori"],a:0,norun:1,x:"KeyError: city."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nr = df.groupby("city").agg(n=("customer", "nunique")).reset_index()\nprint(r["n"].tolist())',o:["[2, 1, 1]","[2, 1, 2]","[1, 1, 1]","Errore"],a:0,x:"Milano: Bruno e Dario; Napoli: Carla; Roma: solo Anna."}
],[
{t:"fl",q:"Completa",c:'df.groupby("city")["amount"].___()',o:["mean","avg","average","media"],a:0,x:"mean."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.groupby("city").size()["Milano"])',o:["2","1","155","Errore"],a:0,x:"Due righe."},
{t:"mc",q:"Che cosa fa as_index=False in groupby?",o:["Tiene le colonne di gruppo come colonne normali","Cancella l'indice","Ordina","Toglie i doppioni"],a:0,x:"Come fare reset_index."},
{t:"bk",q:"Componi: totale per cliente come tabella piatta",w:['df.groupby("customer")','["amount"].sum()',".reset_index()"],z2:[".index()",'["customer"]'],x:"reset_index alla fine."},
{t:"mc",q:"Che cosa calcola nunique in un groupby?",o:["Quanti valori distinti in ogni gruppo","Quante righe","La somma","Il primo valore"],a:0,x:"Come COUNT(DISTINCT)."},
{t:"mc",q:"Perché pulire i dati prima di raggruppare?",o:["Altrimenti varianti dello stesso valore diventano gruppi diversi","Per velocità","groupby lo richiede","Non serve"],a:0,x:"«Roma» e «roma »."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(len(df.groupby(["city", "status"]).size()))',o:["4","3","5","Errore"],a:0,x:"Combinazioni esistenti: Milano-paid, Milano-shipped, Napoli-cancelled, Roma-paid."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nr = df[df["status"] != "cancelled"].groupby("city", as_index=False)["amount"].sum()\nprint(r.sort_values("amount")["city"].tolist())',o:["['Roma', 'Milano']","['Milano', 'Roma']","['Napoli', 'Roma', 'Milano']","Errore"],a:0,x:"Prima il filtro (WHERE), poi i gruppi: Napoli sparisce."},
{t:"mc",q:"Trova l'errore",c:'r = df.groupby("city")["order_id"].sum()',o:["Sommare gli id non ha senso: per contare gli ordini serve count o size","groupby vuole as_index","sum non esiste","Non ci sono errori"],a:0,x:"Una somma che non significa niente."},
{t:"or",q:"Metti in ordine: totale e media per città, dal totale più alto",w:['r = df.groupby("city").agg(','    total=("amount", "sum"),','    avg=("amount", "mean"),',').reset_index()','print(r.sort_values("total", ascending=False))'],x:"Più misure con agg."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nr = df.groupby("order_date").agg(n=("order_id", "count"), tot=("amount", "sum"))\nprint(r[r["n"] > 1]["tot"].tolist())',o:["[160, 115]","[160]","[40, 120]","Errore"],a:0,x:"Le date con due ordini: 1 e 3 marzo."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nshare = df.groupby("city")["amount"].sum() / df["amount"].sum()\nprint(round(share["Milano"], 2))',o:["0.46","0.36","0.24","Errore"],a:0,x:"155 su 335."},
{t:"mc",q:"Vuoi il numero di clienti diversi per città. Quale espressione?",m:1,o:['df.groupby("city")["customer"].nunique()','df.groupby("city")["customer"].count()','df.groupby("city").size()','df["customer"].nunique()'],a:0,x:"Distinti per gruppo."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\nr = df.groupby("customer").agg(tot=("amount", "sum"), n=("amount", "count"))\nprint(r.loc["Anna"].tolist())',o:["[100, 2]","[2, 100]","[40, 1]","Errore"],a:0,x:"Una colonna per ogni misura, nell'ordine scritto."}
]);
Q34.pyset=PD_SET;

/* ---------- Piano 35 · Confluenza · merge, concat e pivot ---------- */
const Q35=mkFloor(35,"Confluenza","merge, concat e pivot_table",LIRA,
"Il punto dove due fiumi si incontrano e le loro acque si mescolano. Qui si impara a unire e rimodellare le tabelle.",
mkBoss("Il Signore della Confluenza","pboss35","«Due fiumi, una sola foce. Sai come unire le acque senza perderne una goccia?»","«Faccio straripare i fiumi! Righe doppie, chiavi mancanti!»","«Hai unito i fiumi alla perfezione. L'isola è tua.»","«Le tue acque si sono perse. Torna.»","Tridente della Confluenza"),
[
{h:"merge: il JOIN di pandas",say:"Alla Confluenza le tabelle si incontrano.",p:["<code>pd.merge(a, b, on=\"chiave\")</code> unisce due tabelle sulle righe con la stessa chiave, come un JOIN di SQL. Senza altro, è un INNER JOIN: restano solo le chiavi presenti in entrambe."],code:'import pandas as pd\n\norders = pd.read_csv("orders.csv")\ncust = pd.read_csv("customers.csv")\nm = pd.merge(orders, cust, on="customer")\nprint(m[["order_id", "customer", "segment"]])',out:"   order_id customer segment\n0       101     Anna    gold\n1       102    Bruno  silver\n2       103     Anna    gold\n3       104    Carla    gold"},
{h:"Tipi di merge",say:"Ogni fiume può portare acque diverse.",p:["<code>how=</code> sceglie il tipo: <code>\"inner\"</code> (predefinito), <code>\"left\"</code> (tutte le righe di sinistra), <code>\"right\"</code>, <code>\"outer\"</code> (tutte da entrambe). Dove manca la corrispondenza compare NaN.","Con <code>indicator=True</code> una colonna <code>_merge</code> dice da quale lato viene ogni riga: utile per trovare chi non ha corrispondenza."],code:'import pandas as pd\n\norders = pd.read_csv("orders.csv")\ncust = pd.read_csv("customers.csv")\nm = pd.merge(orders, cust, on="customer", how="left")\nprint(m[["order_id", "customer", "segment"]])\no = pd.merge(orders, cust, on="customer", how="outer", indicator=True)\nprint(o["_merge"].value_counts().to_dict())',out:"   order_id customer segment\n0       101     Anna    gold\n1       102    Bruno  silver\n2       103     Anna    gold\n3       104    Carla    gold\n4       105    Dario     NaN\n{'both': 4, 'left_only': 1, 'right_only': 1}"},
{h:"Chiavi con nomi diversi",say:"Lo stesso fiume con due nomi.",p:["Se la chiave ha nomi diversi nelle due tabelle: <code>left_on=\"cliente\", right_on=\"customer\"</code>.","Occhio ai <b>doppioni nella chiave</b> di destra: ogni riga di sinistra si moltiplica per ogni corrispondenza, e i totali crescono senza motivo."]},
{h:"concat: impilare",say:"Fiumi che scorrono uno dopo l'altro.",p:["<code>pd.concat([a, b])</code> mette le righe di b sotto quelle di a, allineando le colonne per nome: è l'UNION ALL. Si usa per unire i file di più giorni. <code>ignore_index=True</code> rinumera le righe."],code:'import pandas as pd\n\nmarch = pd.read_csv("orders.csv")\napril = pd.DataFrame({"order_id": [106], "customer": ["Elena"], "city": ["Bari"], "amount": [15], "status": ["paid"], "order_date": ["2026-04-01"]})\nall_orders = pd.concat([march, april], ignore_index=True)\nprint(all_orders.shape, all_orders["order_id"].tolist())',out:"(6, 6) [101, 102, 103, 104, 105, 106]"},
{h:"pivot_table: rimodellare",say:"Le acque si dispongono a griglia.",p:["<code>df.pivot_table(index=..., columns=..., values=..., aggfunc=\"sum\", fill_value=0)</code> crea una tabella incrociata: righe da una colonna, colonne dai valori di un'altra, celle aggregate. È la matrice di un report."],code:'import pandas as pd\n\ndf = pd.read_csv("orders.csv")\np = df.pivot_table(index="city", columns="status", values="amount", aggfunc="sum", fill_value=0)\nprint(p)',out:"status  cancelled  paid  shipped\ncity                            \nMilano          0    35      120\nNapoli         80     0        0\nRoma            0   100        0"},
{h:"Errori tipici",say:"Il Signore della Confluenza fa straripare chi sbaglia.",p:["<b>Doppioni nella chiave</b>: righe moltiplicate e totali gonfiati. Controlla prima con <code>duplicated()</code>.","<b>inner quando serviva left</b>: righe sparite in silenzio.","<b>Chiavi di tipo diverso</b>: 101 numero e \"101\" testo non si uniscono.","<b>concat con colonne diverse</b>: le colonne mancanti si riempiono di NaN."]}
],[
{z:1,t:"mc",q:"A che cosa corrisponde merge in SQL?",o:["JOIN","UNION","GROUP BY","WHERE"],a:0,x:"Unione su una chiave."},
{z:1,t:"mc",q:"Qual è il tipo di merge predefinito?",m:1,o:["inner","left","outer","right"],a:0,x:"Solo le chiavi in entrambe."},
{z:1,t:"mc",q:"A che cosa corrisponde pd.concat su righe?",o:["UNION ALL","JOIN","GROUP BY","DISTINCT"],a:0,x:"Impila."},
{z:1,t:"mc",q:"Che cosa compare dove un left merge non trova corrispondenza?",o:["NaN","0","Una stringa vuota","La riga viene tolta"],a:0,x:"Come NULL."},
{z:1,t:"mc",q:"Che cosa crea pivot_table?",o:["Una tabella incrociata con celle aggregate","Un grafico","Un JOIN","Un CSV"],a:0,x:"Righe, colonne e valori."},
{z:2,t:"fl",q:"Tieni tutti gli ordini",c:'m = pd.merge(orders, cust, on="customer", ___="left")',o:["how","type","join","mode"],a:0,x:"how."},
{z:2,t:"fl",q:"Impila le tabelle e rinumera",c:'all_rows = pd.concat([a, b], ___=True)',o:["ignore_index","reset","drop","renumber"],a:0,x:"ignore_index."},
{z:2,t:"bk",q:"Componi: unisci su chiavi con nomi diversi",w:["pd.merge(a, b,",'left_on="cliente",','right_on="customer")'],z2:['on="cliente"',"how=right_on"],x:"left_on e right_on."},
{z:2,t:"fl",q:"Riempi le celle vuote della pivot",c:'df.pivot_table(index="city", columns="status", values="amount", aggfunc="sum", ___=0)',o:["fill_value","fillna","default","empty"],a:0,x:"fill_value."},
{z:2,t:"or",q:"Metti in ordine: ordini senza cliente in anagrafica",w:['m = pd.merge(orders, cust, on="customer", how="left")','missing = m[m["segment"].isna()]','print(missing["customer"].tolist())'],x:"Stampa ['Dario']."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\norders = pd.read_csv("orders.csv")\ncust = pd.read_csv("customers.csv")\nprint(len(pd.merge(orders, cust, on="customer")), len(pd.merge(orders, cust, on="customer", how="left")))',o:["4 5","5 5","4 4","Errore"],a:0,x:"Dario non è in anagrafica: l'inner lo perde."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\norders = pd.read_csv("orders.csv")\ncust = pd.read_csv("customers.csv")\nm = pd.merge(orders, cust, on="customer", how="outer")\nprint(len(m), m["order_id"].isna().sum())',o:["6 1","5 0","6 0","Errore"],a:0,x:"Franco non ha ordini: una riga in più con order_id mancante."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\na = pd.DataFrame({"k": [1, 2], "v": [10, 20]})\nb = pd.DataFrame({"k": [1, 1, 2], "t": ["x", "y", "z"]})\nm = pd.merge(a, b, on="k")\nprint(len(m), m["v"].sum())',o:["3 40","2 30","3 30","Errore"],a:0,x:"La chiave 1 è doppia a destra: la riga 10 si duplica."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\na = pd.DataFrame({"x": [1]})\nb = pd.DataFrame({"y": [2]})\nprint(pd.concat([a, b], ignore_index=True).isna().sum().sum())',o:["2","0","1","Errore"],a:0,x:"Colonne diverse: ogni riga ha un buco nell'altra colonna."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\np = df.pivot_table(index="city", columns="status", values="amount", aggfunc="sum", fill_value=0)\nprint(p.loc["Milano", "paid"], p.loc["Roma", "shipped"])',o:["35 0","120 0","155 0","Errore"],a:0,x:"Cella per Milano/paid; Roma non ha spediti."}
],[
{t:"fl",q:"Completa",c:'m = pd.___(orders, cust, on="customer")',o:["merge","join_df","concat","union"],a:0,x:"merge."},
{t:"mc",q:"Che cosa tiene un merge con how=\"outer\"?",o:["Tutte le righe di entrambe le tabelle","Solo le comuni","Solo la sinistra","Solo la destra"],a:0,x:"FULL OUTER JOIN."},
{t:"mc",q:"A che cosa serve indicator=True?",o:["A sapere da quale lato viene ogni riga","A ordinare","A togliere i doppioni","A rinominare"],a:0,x:"Colonna _merge."},
{t:"bk",q:"Componi: impila marzo e aprile",w:["pd.concat(","[march, april]",")"],z2:["march + april","pd.merge("],x:"Una lista di tabelle."},
{t:"mc",q:"Che cosa succede se la chiave è doppia nella tabella di destra?",o:["Le righe di sinistra si moltiplicano","Errore","Le doppie spariscono","Niente"],a:0,x:"Totali gonfiati."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ncust = pd.read_csv("customers.csv")\nprint(cust["customer"].duplicated().sum())',o:["0","1","4","Errore"],a:0,x:"Chiave pulita: si può unire tranquilli."},
{t:"mc",q:"101 come numero e \"101\" come testo si uniscono in un merge?",o:["No: i tipi della chiave devono coincidere","Sì, sempre","Solo con how=\"left\"","Solo con concat"],a:0,x:"Converti prima la chiave."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\norders = pd.read_csv("orders.csv")\ncust = pd.read_csv("customers.csv")\nm = pd.merge(orders, cust, on="customer", how="left")\nprint(m.groupby("segment")["amount"].sum().to_dict())',o:["{'gold': 180, 'silver': 120}","{'gold': 180, 'silver': 155}","{'gold': 100, 'silver': 120}","Errore"],a:0,x:"Dario non ha segmento: groupby salta i gruppi mancanti."},
{t:"mc",q:"Trova l'errore",c:'m = pd.merge(orders, prices, on="sku")\nprint(m["amount"].sum())  # più alto del totale vero',o:["prices ha sku doppi: le righe si sono moltiplicate","merge vuole how","sum è sbagliato","Non ci sono errori"],a:0,norun:1,x:"Controlla prices[\"sku\"].duplicated().sum()."},
{t:"or",q:"Metti in ordine: unisci i file di tutti i giorni",w:["from pathlib import Path","import pandas as pd",'parts = [pd.read_csv(p) for p in Path("daily").glob("*.csv")]',"all_orders = pd.concat(parts, ignore_index=True)"],x:"pathlib + concat."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\norders = pd.read_csv("orders.csv")\ncust = pd.read_csv("customers.csv")\no = pd.merge(orders, cust, on="customer", how="outer", indicator=True)\nprint(sorted(o.loc[o["_merge"] != "both", "customer"].tolist()))',o:["['Dario', 'Franco']","['Franco']","['Dario']","Errore"],a:0,x:"Dario solo negli ordini, Franco solo in anagrafica."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\ndf = pd.read_csv("orders.csv")\np = df.pivot_table(index="order_date", values="amount", aggfunc="sum")\nprint(p["amount"].tolist())',o:["[160, 60, 115]","[40, 120, 60, 80, 35]","[335]","Errore"],a:0,x:"Una riga per data."},
{t:"mc",q:"Vuoi tutti i clienti dell'anagrafica con il loro totale, anche se zero. Quale merge?",m:1,o:['pd.merge(cust, totals, on="customer", how="left")','pd.merge(cust, totals, on="customer")','pd.merge(totals, cust, on="customer", how="left")','pd.concat([cust, totals])'],a:0,x:"L'anagrafica a sinistra, con left."},
{t:"mc",q:"Che cosa stampa?",c:'import pandas as pd\na = pd.DataFrame({"id": [1, 2]})\nb = pd.DataFrame({"id": ["1", "2"]})\ntry:\n    print(len(pd.merge(a, b, on="id")))\nexcept ValueError:\n    print("tipi diversi")',o:["tipi diversi","2","0","Errore"],a:0,x:"pandas rifiuta di unire numeri e testo."}
]);
Q35.pyset=PD_SET;

PYFLOORS.push(Q31,Q32,Q33,Q34,Q35);
