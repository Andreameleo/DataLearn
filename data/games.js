/* DataLearn · giochi. Ogni capitolo si sblocca con l'unità indicata in req e risolvendo il capitolo precedente */
window.DL_GAMES=[
/* ===== Giallo fantasy ===== */
{id:"giallo",t:"Il furto della Corona di Valdoro",sub:"Giallo fantasy · trovi il ladro",c:"#7a4fd6",cd:"#55339f",
art:'<rect width="600" height="220" fill="#3b2275"/><circle cx="510" cy="52" r="28" fill="#f4e9c8"/><circle cx="498" cy="46" r="28" fill="#3b2275"/><g fill="#2a1757"><rect x="60" y="70" width="70" height="150"/><rect x="52" y="56" width="16" height="20"/><rect x="77" y="56" width="16" height="20"/><rect x="102" y="56" width="16" height="20"/><rect x="122" y="56" width="16" height="20"/><rect x="0" y="160" width="600" height="60"/><rect x="420" y="110" width="50" height="110"/><polygon points="415,110 445,70 475,110"/></g><rect x="88" y="100" width="14" height="22" rx="7" fill="#ffc800"/><rect x="436" y="140" width="10" height="16" rx="5" fill="#ffc800" opacity=".7"/><g transform="translate(220 62)"><path d="M0 92 L-6 22 L34 56 L80 0 L126 56 L166 22 L160 92 Z" fill="#ffc800" stroke="#d99a00" stroke-width="5" stroke-linejoin="round"/><rect x="-2" y="88" width="164" height="22" rx="6" fill="#e0a800"/><circle cx="80" cy="60" r="12" fill="#ff4b4b"/><circle cx="34" cy="70" r="8" fill="#1cb0f6"/><circle cx="126" cy="70" r="8" fill="#58cc02"/></g><g fill="#fff"><circle cx="190" cy="40" r="2"/><circle cx="330" cy="28" r="1.6"/><circle cx="560" cy="120" r="2"/><circle cx="30" cy="30" r="1.6"/><circle cx="400" cy="60" r="1.4"/></g>',
ch:[
{id:"m1",t:"La notte del furto",req:"s2",lang:"sql",story:[
"Nella notte del 13 di Brumaio la <b>Corona di Valdoro</b> è sparita dalla Torre dei Tesori. La runa d'allarme si è accesa alle <b>23:10</b>.",
"<span class=who>Capitano Brina:</span> «Tu sei l'archivista. Il Registro Incantato annota ogni passaggio dalle porte della città. Trovami chi è entrato nella torre prima dell'allarme.»",
"Tabella: <code>gate_log(resident_id, gate, entry_time, exit_time)</code>. Gli orari sono testi come '22:05'."],
ex:{t:"fl",q:"Chi è passato dalla porta della torre tra le 22:00 e le 23:10?",c:"SELECT resident_id, entry_time, exit_time\nFROM gate_log\nWHERE gate = 'tower'\n  ___ entry_time BETWEEN '22:00' AND '23:10';",o:["AND","OR","WHERE","HAVING"],a:0,x:"Devono valere entrambe le condizioni, quindi AND. Con OR otterresti tutti i passaggi dalla torre più tutti quelli in quella fascia oraria, da qualsiasi porta."},
res:{c:["resident_id","entry_time","exit_time"],r:[[31,"22:05",null],[12,"22:14","22:41"],[27,"22:30","22:52"],[44,"22:58",null]]},
clue:"Quattro visitatori, ma il registro conosce solo numeri. Servono dei nomi."},

{id:"m2",t:"Volti e nomi",req:"s5",lang:"sql",story:[
"L'anagrafe di Valdoro è nella tabella <code>residents(resident_id, name, race, guild)</code>.",
"<span class=who>Capitano Brina:</span> «Numeri, numeri… Io arresto persone, archivista. Collega i due registri.»"],
ex:{t:"mc",q:"Cosa va al posto del commento per ottenere nome e gilda?",c:"SELECT r.name, r.guild, g.entry_time\nFROM gate_log g\n-- ?\nWHERE g.gate = 'tower'\n  AND g.entry_time BETWEEN '22:00' AND '23:10';",m:1,o:["JOIN residents r ON r.resident_id = g.resident_id","JOIN residents r ON r.name = g.gate","JOIN residents r","UNION residents r"],a:0,x:"La chiave in comune è resident_id. Senza ON la JOIN non è valida, e UNION impila righe invece di affiancarle."},
res:{c:["name","guild","entry_time"],r:[["Bram Fosco","Guardia della Torre","22:05"],["Orin Pietrafonda","Gilda dei Fabbri","22:14"],["Lyra Ventosa","Gilda dei Cartografi","22:30"],["Sefi Malacorda","Gilda dei Menestrelli","22:58"]]},
clue:"Una guardia, un fabbro nanico, una cartografa elfica e una menestrella. Orin e Lyra sono usciti prima delle 23:10. Bram e Sefi non risultano mai usciti."},

{id:"m3",t:"Alibi al Drago Ubriaco",req:"p6",lang:"py",story:[
"<span class=who>Capitano Brina:</span> «Orin e Lyra sono usciti presto, ma potrebbero essere rientrati da una finestra. L'oste del Drago Ubriaco tiene i conti su pergamene: le ho fatte copiare in un file.»",
"Hai caricato le pergamene in un DataFrame <code>tabs</code> con le colonne name, time e item."],
ex:{t:"fl",q:"Chi era in taverna tra le 23:00 e le 23:20?",c:'at_tavern = tabs[(tabs["time"] >= "23:00")\n                 ___ (tabs["time"] <= "23:20")]',o:["&","and","|","+"],a:0,x:"Servono entrambe le condizioni, quindi &, e ognuna tra parentesi. Con | ogni riga soddisfa almeno una delle due condizioni, quindi otterresti tutto il registro."},
res:{c:["name","time","item"],r:[["Orin Pietrafonda","23:04","birra scura ×3"],["Lyra Ventosa","23:06","idromele"],["Orin Pietrafonda","23:15","birra scura ×2"],["Lyra Ventosa","23:18","stufato"]]},
clue:"Quando la runa si è accesa, Orin e Lyra erano dall'altra parte della città a cenare. Restano Bram e Sefi."},

{id:"m4",t:"Le voci del cortile",req:"s4",lang:"sql",story:[
"Le guardie hanno raccolto le testimonianze di chi era al castello. Tabella: <code>statements(witness, about, place, time)</code>.",
"<span class=who>Capitano Brina:</span> «Voglio sapere di chi parlano i testimoni, e quante volte.»"],
ex:{t:"bk",q:"Conta quante testimonianze riguardano ciascun sospettato",w:["SELECT","about,","COUNT(*) AS mentions","FROM","statements","GROUP BY","about"],z:["WHERE","ORDER"],x:"Una riga per sospettato, con il numero di testimonianze che lo riguardano."},
res:{c:["about","mentions"],r:[["Sefi Malacorda",3],["Bram Fosco",1]]},
clue:"Tre testimoni hanno sentito il liuto di Sefi nel cortile dalle 23:00 alle 23:30: suonava alla festa del Capitano. Su Bram c'è una sola frase: «Era al suo posto di guardia, come sempre.» Una sola voce, però."},

{id:"m5",t:"Il giro di ronda",req:"s8",lang:"sql",story:[
"Le guardie timbrano un sigillo a ogni punto di controllo, circa ogni 10 minuti. Tabella: <code>guard_rounds(guard_id, checkpoint, scan_time)</code>, dove scan_time è un orario.",
"<span class=who>Capitano Brina:</span> «Bram è il mio uomo più fidato. Dimostrami che ha fatto il suo giro.»"],
ex:{t:"mc",q:"Quale espressione calcola i minuti passati dal sigillo precedente della stessa guardia?",m:1,o:["DATEDIFF(minute, LAG(scan_time) OVER (PARTITION BY guard_id ORDER BY scan_time), scan_time)","DATEDIFF(minute, LEAD(scan_time) OVER (PARTITION BY guard_id ORDER BY scan_time), scan_time)","DATEDIFF(minute, LAG(scan_time) OVER (ORDER BY guard_id), scan_time)","DATEDIFF(minute, MIN(scan_time), scan_time) GROUP BY guard_id"],a:0,x:"LAG prende la riga precedente; PARTITION BY guard_id evita di confrontare sigilli di guardie diverse; ORDER BY scan_time stabilisce cosa vuol dire 'precedente'."},
res:{c:["guard_id","checkpoint","scan_time","gap_min"],r:[[31,"Scalone","22:40",10],[31,"Bastione","22:50",10],[31,"Ponte","23:31",41],[31,"Scalone","23:41",10]]},
clue:"Tra le 22:50 e le 23:31 Bram non ha timbrato nessun sigillo: 41 minuti di buio, proprio intorno all'allarme."},

{id:"m6",t:"La chiave della cripta",req:"p9",lang:"py",story:[
"La porta della cripta registra ogni chiave che la apre. Il tesoriere ti consegna il registro come lista di dizionari.",
"<span class=who>Tesoriere Aldo:</span> «Le chiavi sono tre: la mia, quella del Capitano e quella della guardia di turno.»"],
ex:{t:"mc",q:"Cosa stampa?",c:'vault_log = [\n    {"key": "K-07", "time": "21:15"},\n    {"key": "K-31", "time": "23:08"},\n    {"key": "K-12", "time": "23:52"},\n]\nkeys_at_alarm = [e["key"] for e in vault_log\n                 if "23:00" <= e["time"] <= "23:10"]\nprint(keys_at_alarm)',m:1,o:["['K-31']","['K-07', 'K-31']","['K-31', 'K-12']","[]"],a:0,x:"Solo l'apertura delle 23:08 cade nella finestra. Python permette confronti concatenati come a <= x <= b."},
res:{c:["key","owner","note"],r:[["K-07","Tesoriere Aldo","apertura di routine"],["K-31","Bram Fosco","guardia di turno"],["K-12","Capitano Brina","ispezione dopo l'allarme"]]},
clue:"Alle 23:08, due minuti prima dell'allarme, la cripta è stata aperta con la chiave K-31."},

{id:"m7",t:"L'accusa",req:null,lang:"sql",story:[
"Il Capitano raduna tutti nella sala grande. Hai davanti i risultati di ogni interrogazione al registro.",
"<span class=who>Capitano Brina:</span> «Archivista, a te la parola. Chi ha preso la Corona di Valdoro?»"],
ex:{t:"mc",q:"Chi è il colpevole?",o:["Bram Fosco, la guardia","Sefi Malacorda, la menestrella","Orin Pietrafonda, il fabbro","Lyra Ventosa, la cartografa"],a:0,x:"Orin e Lyra erano in taverna. Sefi aveva tre testimoni in cortile. Bram ha un buco di 41 minuti nella ronda, non è mai uscito dalla torre e la sua chiave ha aperto la cripta alle 23:08."},
res:null,
clue:"Bram crolla: la Corona era nascosta nella rastrelliera delle armature, in attesa che si calmassero le acque. Caso risolto, archivista."}
]},

/* ===== Calcio: l'allenatore-analista ===== */
{id:"calcio",t:"Il derby di Valfiume",sub:"Calcio · prepari la partita con i dati",c:"#1e9e5a",cd:"#13703f",
art:'<rect width="600" height="220" fill="#1e9e5a"/><g fill="#22ad63"><rect x="0" width="75" height="220"/><rect x="150" width="75" height="220"/><rect x="300" width="75" height="220"/><rect x="450" width="75" height="220"/></g><g fill="none" stroke="#fff" stroke-width="4" opacity=".85"><rect x="20" y="20" width="560" height="180"/><line x1="300" y1="20" x2="300" y2="200"/><circle cx="300" cy="110" r="38"/><rect x="20" y="60" width="70" height="100"/><rect x="510" y="60" width="70" height="100"/></g><g stroke="#ffc800" stroke-width="6" fill="none" stroke-linecap="round"><path d="M150 160 Q220 90 300 110"/><path d="M300 110 Q380 60 470 95"/></g><path d="M470 95 l-18 -4 l10 16z" fill="#ffc800"/><circle cx="300" cy="110" r="16" fill="#fff" stroke="#222" stroke-width="3"/><path d="M300 99 l6 5 -2 7 h-8 l-2 -7z" fill="#222"/><g fill="#e5484d"><circle cx="150" cy="160" r="10"/><circle cx="230" cy="70" r="10"/></g><g fill="#2f7de1"><circle cx="420" cy="140" r="10"/><circle cx="380" cy="60" r="10"/></g>',
ch:[
{id:"fc1",t:"Il tallone d'Achille",req:"s4",lang:"sql",story:[
"Sei l'allenatore dell'<b>Atletico Valfiume</b>. Domenica c'è il derby contro il <b>Real Montecalvo</b> e il presidente vuole una sola cosa: vincere.",
"<span class=who>Vice allenatore Gigi:</span> «Mister, prima di guardare loro guardiamo noi. Abbiamo preso 23 gol: quando li prendiamo?»",
"Tabella: <code>goals_conceded(match_id, minute, minute_band)</code>."],
ex:{t:"bk",q:"Conta i gol subiti per fascia di minuti",w:["SELECT","minute_band,","COUNT(*) AS goals","FROM","goals_conceded","GROUP BY","minute_band"],z:["WHERE","SUM(minute)"],x:"Una riga per fascia con il numero di gol: un classico GROUP BY con COUNT(*)."},
res:{c:["minute_band","goals"],r:[["0-30",3],["31-60",4],["61-75",5],["76-90",11]]},
clue:"Quasi metà dei gol (11 su 23) li prendiamo nell'ultimo quarto d'ora: le gambe cedono. I cambi vanno fatti prima, non all'80'."},
{id:"fc2",t:"Da dove attaccano",req:"p6",lang:"py",story:[
"Il match analyst ti manda un CSV con tutti i tiri del Montecalvo nelle ultime 10 partite. Lo carichi in un DataFrame <code>shots</code> con le colonne player, zone e side.",
"<span class=who>Gigi:</span> «Voglio sapere da che parte entrano in area.»"],
ex:{t:"fl",q:"Tiri dall'area di rigore arrivati dalla fascia sinistra",c:'left_box = shots[(shots["zone"] == "box")\n                 ___ (shots["side"] == "left")]\nleft_box["player"].value_counts()',o:["&","and","|","+"],a:0,x:"Servono entrambe le condizioni, quindi &, con le parentesi attorno a ciascuna. value_counts() conta i tiri per giocatore."},
res:{c:["player","shots_from_left_box"],r:[["Okafor",14],["Rivas",6],["Bellandi",4]]},
clue:"Il 64% dei loro tiri in area nasce a sinistra, quasi tutti dai piedi dell'esterno Okafor. Il nostro terzino destro domenica non deve sganciarsi: resta su di lui."},
{id:"fc3",t:"Il cervello della squadra",req:"bi6",lang:"dax",story:[
"Hai importato i dati di passaggio in Power BI. Ora ti serve una misura per capire chi regge il gioco del Montecalvo.",
"Nel modello hai già le misure <code>[Passes]</code> e <code>[Passes Completed]</code>."],
ex:{t:"fl",q:"Misura della precisione nei passaggi",c:"Pass Accuracy =\n___([Passes Completed], [Passes])",o:["DIVIDE","SUM","CALCULATE","AVERAGE"],a:0,x:"Una percentuale è una divisione: DIVIDE gestisce anche i giocatori senza passaggi, senza errori."},
res:{c:["player","role","passes_per_match","pass_accuracy"],r:[["Ferri","regista",68,"91%"],["Okafor","esterno sx",31,"78%"],["Bellandi","punta",19,"74%"]]},
clue:"Tutto passa da Ferri: 68 passaggi a partita con il 91% di precisione. Se gli togli tempo e spazio, il Montecalvo si spegne."},
{id:"fc4",t:"La forma recente",req:"s8",lang:"sql",story:[
"<span class=who>Gigi:</span> «Il Montecalvo è partito fortissimo, ma ultimamente…»",
"Tabella: <code>opponent_matches(match_date, points, conceded_first_20)</code>, una riga per partita."],
ex:{t:"mc",q:"Quale espressione calcola la media punti sulle ultime 5 partite?",m:1,o:["AVG(points) OVER (ORDER BY match_date ROWS BETWEEN 4 PRECEDING AND CURRENT ROW)","AVG(points) OVER (ORDER BY match_date ROWS BETWEEN 5 PRECEDING AND CURRENT ROW)","AVG(points) GROUP BY match_date","SUM(points) OVER (PARTITION BY match_date) / 5"],a:0,x:"4 partite precedenti + quella corrente = 5. Con 5 PRECEDING la media sarebbe su 6 partite."},
res:{c:["match_date","points","avg_last_5","conceded_first_20"],r:[["2026-10-05",3,"2.4","no"],["2026-10-19",0,"1.8","sì"],["2026-10-26",1,"1.6","no"],["2026-11-09",0,"1.2","sì"],["2026-11-23",0,"1.0","sì"]]},
clue:"La loro media è crollata da 2,4 a 1,0 punti. E nelle tre sconfitte hanno sempre preso gol nei primi 20 minuti: quando li aggredisci presto, vanno in crisi."},
{id:"fc5",t:"La formazione",req:null,lang:"sql",story:[
"Sabato sera. La lavagna tattica è davanti a te e la squadra aspetta le tue indicazioni.",
"<span class=who>Gigi:</span> «Mister, che si fa?»"],
ex:{t:"mc",q:"Qual è il piano partita giusto?",o:["Pressing alto su Ferri dal primo minuto, terzino destro bloccato su Okafor, tre cambi entro il 65'","Difesa bassa e contropiede, cambi all'80'","Terzino destro sempre in avanti per costringere Okafor a difendere","Marcatura a uomo su Bellandi, nessun cambio"],a:0,x:"Ogni scelta viene dai dati: aggredire presto (loro vanno in crisi nei primi 20'), chiudere Ferri (91% dei passaggi), coprire la fascia di Okafor (64% dei tiri) e cambiare prima del calo (11 gol presi dopo il 75')."},
res:null,
clue:"Al 12' il pressing su Ferri porta al recupero palla e all'1-0. Okafor non tocca quasi palla, e i cambi al 60' tengono il ritmo fino alla fine: 2-1. Il presidente ti chiede i dati anche per la prossima partita."}]},

/* ===== Spazio: la base su Marte ===== */
{id:"marte",t:"Allarme su Ares-7",sub:"Spazio · salvi una base su Marte",c:"#d4552b",cd:"#9c3816",
art:'<rect width="600" height="220" fill="#1b1340"/><g fill="#fff"><circle cx="60" cy="30" r="2"/><circle cx="140" cy="70" r="1.5"/><circle cx="250" cy="25" r="2"/><circle cx="420" cy="45" r="1.5"/><circle cx="540" cy="20" r="2"/><circle cx="350" cy="80" r="1.3"/></g><circle cx="500" cy="60" r="26" fill="#f2c811" opacity=".9"/><path d="M0 160 Q120 130 240 150 T600 140 V220 H0z" fill="#d4552b"/><path d="M0 185 Q150 165 300 180 T600 175 V220 H0z" fill="#b8431d"/><path d="M200 160 a70 55 0 0 1 140 0z" fill="#e8edf3"/><path d="M200 160 a70 55 0 0 1 140 0z" fill="none" stroke="#9aa7b4" stroke-width="4"/><g stroke="#9aa7b4" stroke-width="3"><line x1="270" y1="105" x2="270" y2="160"/><line x1="215" y1="135" x2="325" y2="135"/></g><rect x="360" y="138" width="80" height="24" rx="6" fill="#e8edf3" stroke="#9aa7b4" stroke-width="3"/><line x1="440" y1="150" x2="470" y2="150" stroke="#9aa7b4" stroke-width="5"/><g fill="#2f7de1"><rect x="470" y="128" width="46" height="18" rx="2"/><rect x="470" y="150" width="46" height="18" rx="2"/></g><circle cx="300" cy="128" r="7" fill="#e5484d"/><g fill="#58cc02"><path d="M230 158 q6 -18 12 0z"/><path d="M248 158 q6 -22 12 0z"/></g>',
ch:[
{id:"mr1",t:"Allarme ossigeno",req:"s2",lang:"sql",story:[
"Sei l'ingegnere dei dati della base <b>Ares-7</b>, su Marte. Alle 06:31 scatta un allarme generico: «Atmosfera fuori norma». Non dice dove.",
"<span class=who>Comandante Okoye:</span> «Trova il modulo con il problema. Sotto il 19,5% di ossigeno l'aria non è più sicura.»",
"Tabella: <code>readings(module, o2_pct, read_time)</code>."],
ex:{t:"fl",q:"Letture con ossigeno sotto la soglia di sicurezza",c:"SELECT module, o2_pct, read_time\nFROM readings\nWHERE o2_pct ___ 19.5\nORDER BY read_time;",o:["<",">","=","LIKE"],a:0,x:"Vuoi le letture sotto la soglia, quindi <. Con ORDER BY read_time vedi anche come evolve la situazione."},
res:{c:["module","o2_pct","read_time"],r:[["serra","18.9","06:10"],["serra","18.4","06:20"],["serra","17.9","06:30"]]},
clue:"Il problema è solo nella serra, e l'ossigeno scende di mezzo punto ogni 10 minuti."},
{id:"mr2",t:"Chi c'è in serra?",req:"s5",lang:"sql",story:[
"<span class=who>Comandante Okoye:</span> «Prima le persone. Chi c'è là dentro?»",
"Tabelle: <code>crew(crew_id, name, role)</code> e <code>module_log(crew_id, module, entered_at, left_at)</code>."],
ex:{t:"mc",q:"Cosa va al posto del commento per avere i nomi?",c:"SELECT c.name, c.role, l.entered_at\nFROM module_log l\n-- ?\nWHERE l.module = 'serra'\n  AND l.left_at IS NULL;",m:1,o:["JOIN crew c ON c.crew_id = l.crew_id","JOIN crew c ON c.name = l.module","JOIN crew c","UNION crew c"],a:0,x:"La chiave comune è crew_id. Con left_at IS NULL prendi solo chi è entrato e non è ancora uscito."},
res:{c:["name","role","entered_at"],r:[["Dr. Iwata","botanica","05:50"],["Ing. Rossi","manutenzione","06:05"]]},
clue:"In serra ci sono due persone. A questo ritmo la soglia critica del 16% arriva in circa 40 minuti."},
{id:"mr3",t:"Energia da dirottare",req:"p3",lang:"py",story:[
"Per far lavorare al massimo i filtri dell'aria servono kilowatt in più. Il computer di bordo ti dà i consumi in un dizionario.",
"<span class=who>Ing. Rossi (via radio):</span> «Habitat e serra non si toccano!»"],
ex:{t:"mc",q:"Cosa stampa?",c:'power = {"lab": 42, "serra": 18, "habitat": 30, "comms": 10}\nspare = {k: v for k, v in power.items()\n         if k not in ("habitat", "serra")}\nprint(sum(spare.values()))',m:1,o:["52","100","42","82"],a:0,x:"La dict comprehension tiene solo lab (42) e comms (10). Somma: 52."},
res:{c:["module","kw","sacrificabile"],r:[["lab","42","sì"],["comms","10","no: collegamento con la Terra"]]},
clue:"Le comunicazioni devono restare accese, quindi puoi dirottare i 42 kW del laboratorio verso i filtri dell'aria."},
{id:"mr4",t:"La falla",req:"p7",lang:"py",story:[
"Bisogna trovare il punto da cui esce l'aria. I sensori di pressione dei pannelli della serra sono in un DataFrame <code>df</code> con le colonne panel e pressure (bar).",
"Un pannello integro sta stabile intorno a 1,00 bar."],
ex:{t:"bk",q:"Pressione minima registrata per ogni pannello",w:["df",".groupby(\"panel\")","[\"pressure\"]",".min()"],z:[".max()",".group(\"panel\")"],j:"",x:"groupby, poi la colonna, poi l'aggregazione. min() fa emergere il pannello che perde pressione."},
res:{c:["panel","min_pressure"],r:[["S-1","0.99"],["S-2","1.00"],["S-3","0.71"],["S-4","0.98"]]},
clue:"Il pannello S-3 è sceso a 0,71 bar: la falla è lì."},
{id:"mr5",t:"La decisione",req:null,lang:"sql",story:[
"Ora hai tutto: dov'è il problema, chi è in pericolo, quanta energia puoi usare e dove si trova la falla.",
"<span class=who>Comandante Okoye:</span> «Ingegnere, a te la parola.»"],
ex:{t:"mc",q:"Che ordine dai?",o:["Evacuare la serra, sigillare il pannello S-3 e dirottare i 42 kW del laboratorio sui filtri","Dirottare l'energia delle comunicazioni sui filtri","Aspettare e continuare a monitorare","Spegnere l'habitat per risparmiare energia"],a:0,x:"Prima le persone (Iwata e Rossi fuori), poi la causa (S-3), poi la mitigazione con l'energia che si può davvero sacrificare (lab, non comms)."},
res:null,
clue:"Iwata e Rossi escono alle 06:52. S-3 viene sigillato e in un'ora l'ossigeno torna al 20,9%. Le piante si salvano tutte, e Houston ti chiede il report."}]},

/* ===== F1: il muretto box ===== */
{id:"f1",t:"Muretto box",sub:"F1 · decidi la strategia gomme",c:"#3b4046",cd:"#1f2326",
art:'<rect width="600" height="220" fill="#3b4046"/><rect y="150" width="600" height="70" fill="#2b2f33"/><g fill="#fff"><rect x="0" y="146" width="40" height="8"/><rect x="80" y="146" width="40" height="8"/><rect x="160" y="146" width="40" height="8"/><rect x="240" y="146" width="40" height="8"/><rect x="320" y="146" width="40" height="8"/><rect x="400" y="146" width="40" height="8"/><rect x="480" y="146" width="40" height="8"/><rect x="560" y="146" width="40" height="8"/></g><g fill="#e5484d"><rect x="40" y="146" width="40" height="8"/><rect x="120" y="146" width="40" height="8"/><rect x="200" y="146" width="40" height="8"/><rect x="280" y="146" width="40" height="8"/><rect x="360" y="146" width="40" height="8"/><rect x="440" y="146" width="40" height="8"/><rect x="520" y="146" width="40" height="8"/></g><g transform="translate(170 96)"><path d="M0 34 L30 20 L120 16 L170 24 L210 26 L214 36 L0 40z" fill="#e5484d"/><rect x="196" y="14" width="20" height="8" fill="#e5484d"/><rect x="-6" y="14" width="10" height="22" fill="#e5484d"/><path d="M92 16 q10 -12 24 0z" fill="#1f2326"/><circle cx="40" cy="40" r="15" fill="#111"/><circle cx="40" cy="40" r="6" fill="#f2c811"/><circle cx="178" cy="40" r="15" fill="#111"/><circle cx="178" cy="40" r="6" fill="#f2c811"/></g><g transform="translate(470 30)"><rect x="0" y="0" width="4" height="90" fill="#ddd"/><g><rect x="4" y="0" width="60" height="40" fill="#fff"/><g fill="#111"><rect x="4" y="0" width="15" height="10"/><rect x="34" y="0" width="15" height="10"/><rect x="19" y="10" width="15" height="10"/><rect x="49" y="10" width="15" height="10"/><rect x="4" y="20" width="15" height="10"/><rect x="34" y="20" width="15" height="10"/><rect x="19" y="30" width="15" height="10"/><rect x="49" y="30" width="15" height="10"/></g></g></g>',
ch:[
{id:"gp1",t:"Le qualifiche",req:"s3",lang:"sql",story:[
"Sei lo stratega della <b>Scuderia Corsa</b> al Gran Premio di Valmonte: 52 giri. Il tuo pilota è <b>Moretti</b>.",
"<span class=who>Team principal:</span> «Prima di tutto: da dove partiamo?»",
"Tabella: <code>quali_laps(driver, lap_time)</code>, con il miglior giro di ogni pilota."],
ex:{t:"bk",q:"I tre tempi migliori della qualifica",w:["SELECT","TOP 3","driver, lap_time","FROM","quali_laps","ORDER BY","lap_time ASC"],z:["lap_time DESC","LIMIT"],x:"Il tempo più basso è il migliore, quindi l'ordine è crescente (ASC). TOP 3 prende il podio."},
res:{c:["driver","lap_time"],r:[["Vega","1:21.402"],["Moretti","1:21.455"],["Lindqvist","1:21.530"]]},
clue:"Moretti parte secondo, a 53 millesimi dalla pole. Si gioca tutto sulla strategia."},
{id:"gp2",t:"Telemetria in testo",req:"p5",lang:"py",story:[
"Durante la gara la telemetria arriva come testo, per esempio <code>\"1:24.512\"</code>. Per fare i conti servono secondi."],
ex:{t:"mc",q:"Cosa stampa?",c:'t = "1:24.512"\nm, s = t.split(":")\nprint(int(m) * 60 + float(s))',m:1,o:["84.512","124.512","1.24512","Errore"],a:0,x:"split divide in '1' e '24.512': 1 minuto vale 60 secondi, più 24,512 = 84,512."},
res:{c:["lap","lap_text","seconds"],r:[[14,"1:24.430","84.430"],[15,"1:24.512","84.512"],[16,"1:24.620","84.620"]]},
clue:"Ora i giri sono in secondi. Si vede già che il tempo sale a ogni giro: le gomme si stanno consumando."},
{id:"gp3",t:"Il degrado",req:"s8",lang:"sql",story:[
"Moretti è al giro 17 con le gomme medie. Devi capire quanto perde a ogni giro.",
"Tabella: <code>race_laps(stint, lap, lap_seconds)</code>."],
ex:{t:"mc",q:"Quale espressione calcola quanto è più lento ogni giro rispetto al precedente?",m:1,o:["lap_seconds - LAG(lap_seconds) OVER (PARTITION BY stint ORDER BY lap)","lap_seconds - LEAD(lap_seconds) OVER (PARTITION BY stint ORDER BY lap)","lap_seconds - AVG(lap_seconds) GROUP BY stint","LAG(lap) - lap_seconds"],a:0,x:"LAG prende il giro precedente dello stesso stint. Positivo = più lento."},
res:{c:["lap","lap_seconds","delta"],r:[[15,"84.512","+0.08"],[16,"84.620","+0.11"],[17,"84.860","+0.24"],[18,"85.270","+0.41"]]},
clue:"Dal giro 17 le medie crollano: il degrado raddoppia a ogni giro. Tra due giri Moretti perderà più di mezzo secondo a tornata."},
{id:"gp4",t:"Gomme a confronto",req:"bi6",lang:"dax",story:[
"In Power BI hai i dati delle prove libere per mescola. Ti serve il tempo medio sul giro di ognuna.",
"Tabella <code>Laps</code> con le colonne Compound e Seconds."],
ex:{t:"fl",q:"Misura del tempo medio sul giro",c:"Avg Lap = ___(Laps[Seconds])",o:["AVERAGE","AVG","MEAN","AVERAGEX"],a:0,x:"AVERAGE fa la media di una colonna. AVERAGEX servirebbe per un'espressione riga per riga."},
res:{c:["compound","avg_lap","durata_giri"],r:[["Soft","84.1","~10"],["Medium","84.6","~18"],["Hard","85.1","~35"]]},
clue:"Mancano 35 giri: le dure ne durano circa 35, le soft 10 e richiederebbero un'altra sosta. Un pit stop costa 22 secondi."},
{id:"gp5",t:"La chiamata",req:null,lang:"sql",story:[
"Giro 17. Vega è davanti di 1,2 secondi e Moretti chiede in radio: «Box o resto fuori?»",
"Hai 5 secondi per decidere."],
ex:{t:"mc",q:"Che strategia chiami?",o:["Box al giro 18 per le dure, fino alla fine","Restare fuori fino al giro 30","Box per le soft subito","Due soste con le medie"],a:0,x:"Le medie sono al limite (degrado che raddoppia). Le dure durano 35 giri, esattamente quelli che mancano: una sola sosta da 22 secondi. Le soft o due soste costano un pit stop in più."},
res:null,
clue:"Rientro al giro 18. Vega resta fuori e al giro 24 le sue medie crollano: Moretti lo passa col vantaggio della gomma fresca e vince a Valmonte. Al muretto ti abbracciano tutti."}]},

/* ===== Colpo in banca ===== */
{id:"banca",t:"Il colpo di Valmonte",sub:"Heist · pianifichi un colpo (per finta)",c:"#24345c",cd:"#121c38",
art:'<rect width="600" height="220" fill="#24345c"/><rect x="0" y="180" width="600" height="40" fill="#1a2747"/><circle cx="300" cy="110" r="82" fill="#8a96ad"/><circle cx="300" cy="110" r="70" fill="#5d6b87"/><circle cx="300" cy="110" r="70" fill="none" stroke="#3c4a66" stroke-width="6" stroke-dasharray="10 8"/><g stroke="#d9dee8" stroke-width="8" stroke-linecap="round"><line x1="300" y1="70" x2="300" y2="150"/><line x1="260" y1="110" x2="340" y2="110"/><line x1="272" y1="82" x2="328" y2="138"/><line x1="328" y1="82" x2="272" y2="138"/></g><circle cx="300" cy="110" r="16" fill="#f2c811"/><g fill="#f2c811" stroke="#c49f00" stroke-width="2"><path d="M430 180 l10 -22 h50 l10 22z"/><path d="M450 158 l10 -22 h50 l10 22z"/><path d="M470 180 l10 -22 h50 l10 22z"/></g><g fill="#e5484d"><path d="M80 60 l40 0 l-20 30z" opacity=".25"/></g><g stroke="#e5484d" stroke-width="2" opacity=".55"><line x1="0" y1="60" x2="600" y2="40"/><line x1="0" y1="120" x2="600" y2="150"/></g><rect x="60" y="40" width="44" height="26" rx="4" fill="#3c4a66"/><circle cx="100" cy="53" r="6" fill="#e5484d"/>',
ch:[
{id:"hb1",t:"I turni di guardia",req:"s4",lang:"sql",story:[
"Ti chiamano «il Contabile». La tua banda vuole entrare nel caveau della <b>Banca di Valmonte</b> senza che nessuno se ne accorga. Tu porti i dati.",
"<span class=who>La Volpe:</span> «Ho copiato il registro dei turni. Dimmi quando ci sono meno guardie.»",
"Tabella: <code>guard_shifts(guard, hour)</code>, una riga per guardia e ora di servizio."],
ex:{t:"bk",q:"Quante guardie ci sono in ogni ora, dalla meno coperta",w:["SELECT","hour, COUNT(*) AS guards","FROM","guard_shifts","GROUP BY","hour","ORDER BY","guards"],z:["guards DESC","WHERE"],x:"GROUP BY hour conta le guardie per ora; ORDER BY guards (crescente) mette in cima le ore più scoperte."},
res:{c:["hour","guards"],r:[["03:00",1],["04:00",1],["02:00",2],["05:00",2],["01:00",3]]},
clue:"Tra le 3 e le 5 c'è una guardia sola."},
{id:"hb2",t:"La regola del Contabile",req:"p4",lang:"py",story:[
"Una guardia sola non basta a decidere. Scrivi una funzione per valutare ogni finestra di tempo.",
"<span class=who>La Volpe:</span> «E le telecamere?»"],
ex:{t:"mc",q:"Cosa stampa?",c:'def window(guards, cameras_on):\n    if guards <= 1 and not cameras_on:\n        return "aperta"\n    elif guards <= 1:\n        return "rischiosa"\n    return "chiusa"\n\nprint(window(1, True))',m:1,o:["rischiosa","aperta","chiusa","None"],a:0,x:"guards <= 1 è vero, ma cameras_on è True: la prima condizione fallisce ed entra nell'elif."},
res:{c:["finestra","guardie","telecamere","esito"],r:[["03:00-05:00",1,"accese","rischiosa"]]},
clue:"Con le telecamere accese anche una sola guardia è troppo rischiosa. Serve un momento in cui le telecamere si fermano."},
{id:"hb3",t:"Le telecamere",req:"bi3",lang:"m",story:[
"Il log delle telecamere è un file Excel con una colonna per telecamera (Cam1, Cam2, Cam3, Cam4) e una riga ogni 15 minuti, con il valore online o offline.",
"Per contare i minuti offline di ogni telecamera lo carichi in Power Query."],
ex:{t:"mc",q:"Quale trasformazione ti serve per analizzarlo bene?",o:["Annulla pivot sulle colonne Cam1-Cam4","Pivot","Merge con la tabella guardie","Riempi in basso"],a:0,x:"Con l'unpivot ottieni le colonne Camera e Stato: a quel punto basta un Raggruppa per Camera filtrando 'offline'."},
res:{c:["camera","zona","offline"],r:[["Cam1","ingresso","0 min"],["Cam2","sportelli","0 min"],["Cam3","caveau","15 min ogni notte, 03:30-03:45"],["Cam4","parcheggio","0 min"]]},
clue:"Ogni notte alle 03:30 la telecamera del caveau va offline per 15 minuti: è il backup automatico del sistema."},
{id:"hb4",t:"La porta dimenticata",req:"s7",lang:"sql",story:[
"Resta da capire da dove entrare. Ogni porta deve fare un test dell'allarme al mese.",
"Tabelle: <code>doors(door_id, name)</code> e <code>alarm_tests(door_id, test_date)</code>. Oggi è il 14 dicembre 2026."],
ex:{t:"fl",q:"Porte senza test dell'allarme nell'ultimo mese",c:"SELECT d.door_id, d.name\nFROM doors d\nWHERE ___ (\n  SELECT 1 FROM alarm_tests t\n  WHERE t.door_id = d.door_id\n    AND t.test_date >= '2026-11-14');",o:["NOT EXISTS","NOT IN","EXISTS","IS NULL"],a:0,x:"NOT EXISTS restituisce le porte per cui la sottoquery non trova nemmeno un test recente. È anche immune alla trappola dei NULL di NOT IN."},
res:{c:["door_id","name","ultimo_test"],r:[["B2","porta di servizio, lato caveau","2026-06-02"]]},
clue:"La porta di servizio B2 non viene testata da giugno: il suo allarme potrebbe non funzionare."},
{id:"hb5",t:"Il piano",req:null,lang:"sql",story:[
"La banda è riunita attorno al tavolo. Tutti guardano te.",
"<span class=who>La Volpe:</span> «Allora, Contabile: quando e da dove?»"],
ex:{t:"mc",q:"Qual è il piano?",o:["Porta B2 alle 03:35, durante il backup delle telecamere, con una guardia sola in servizio","Ingresso principale alle 03:00","Porta B2 alle 02:00","Parcheggio alle 04:30"],a:0,x:"Solo alle 03:35 si sovrappongono le tre condizioni: una guardia, Cam3 offline (03:30-03:45) e la porta con l'allarme non testato."},
res:null,
clue:"Colpo di scena: la Volpe si toglie il cappello. È la direttrice della sicurezza della banca, e tu sei stato assunto per un test di penetrazione. Il tuo report vale oro: ora c'è una seconda guardia di notte, i backup delle telecamere sono sfalsati e la porta B2 si testa ogni mese."}]},

/* ===== Ristorante in crisi ===== */
{id:"ristorante",t:"Salva la trattoria",sub:"Business · rimetti in sesto un locale",c:"#c2410c",cd:"#8a2d07",
art:'<rect width="600" height="220" fill="#fbe8d3"/><g fill="#e5484d"><rect x="0" y="130" width="600" height="90"/></g><g fill="#fff" opacity=".9"><rect x="0" y="130" width="30" height="30"/><rect x="60" y="130" width="30" height="30"/><rect x="120" y="130" width="30" height="30"/><rect x="180" y="130" width="30" height="30"/><rect x="240" y="130" width="30" height="30"/><rect x="300" y="130" width="30" height="30"/><rect x="360" y="130" width="30" height="30"/><rect x="420" y="130" width="30" height="30"/><rect x="480" y="130" width="30" height="30"/><rect x="540" y="130" width="30" height="30"/><rect x="30" y="160" width="30" height="30"/><rect x="90" y="160" width="30" height="30"/><rect x="150" y="160" width="30" height="30"/><rect x="210" y="160" width="30" height="30"/><rect x="270" y="160" width="30" height="30"/><rect x="330" y="160" width="30" height="30"/><rect x="390" y="160" width="30" height="30"/><rect x="450" y="160" width="30" height="30"/><rect x="510" y="160" width="30" height="30"/><rect x="570" y="160" width="30" height="30"/><rect x="0" y="190" width="30" height="30"/><rect x="60" y="190" width="30" height="30"/><rect x="120" y="190" width="30" height="30"/><rect x="180" y="190" width="30" height="30"/><rect x="240" y="190" width="30" height="30"/><rect x="300" y="190" width="30" height="30"/><rect x="360" y="190" width="30" height="30"/><rect x="420" y="190" width="30" height="30"/><rect x="480" y="190" width="30" height="30"/><rect x="540" y="190" width="30" height="30"/></g><ellipse cx="300" cy="135" rx="110" ry="30" fill="#fff" stroke="#d9cfc4" stroke-width="4"/><ellipse cx="300" cy="128" rx="62" ry="16" fill="#f2c811"/><g fill="#c2410c"><circle cx="280" cy="124" r="7"/><circle cx="312" cy="130" r="7"/><circle cx="300" cy="120" r="6"/></g><g fill="none" stroke="#b9aea3" stroke-width="5" stroke-linecap="round"><path d="M270 90 q-10 -15 0 -30 q10 -15 0 -30"/><path d="M300 92 q-10 -15 0 -30 q10 -15 0 -30"/><path d="M330 90 q-10 -15 0 -30 q10 -15 0 -30"/></g><g stroke="#8a96ad" stroke-width="6" stroke-linecap="round"><line x1="160" y1="100" x2="160" y2="160"/><line x1="440" y1="100" x2="440" y2="160"/></g>',
ch:[
{id:"rs1",t:"Quando entrano i soldi",req:"s6",lang:"sql",story:[
"<b>Nonna Pina</b> gestisce la trattoria di famiglia da quarant'anni, ma quest'anno i conti non tornano. Ti chiede aiuto.",
"<span class=who>Nonna Pina:</span> «Io so cucinare, non far di conto. Dimmi tu dove sbaglio.»",
"Tabella: <code>orders(order_id, order_date, amount)</code>, una settimana tipo."],
ex:{t:"mc",q:"Quale query dà l'incasso per giorno della settimana (T-SQL)?",m:1,o:["SELECT DATENAME(weekday, order_date) AS day, SUM(amount) AS revenue FROM orders GROUP BY DATENAME(weekday, order_date);","SELECT DATENAME(weekday, order_date) AS day, SUM(amount) AS revenue FROM orders GROUP BY day;","SELECT order_date, SUM(amount) FROM orders;","SELECT DATENAME(weekday) AS day, SUM(amount) FROM orders GROUP BY day;"],a:0,x:"In T-SQL il GROUP BY non vede gli alias: si ripete l'espressione. La terza opzione dà errore perché manca il GROUP BY."},
res:{c:["day","revenue"],r:[["martedì","420 €"],["mercoledì","380 €"],["giovedì","610 €"],["venerdì","1.840 €"],["sabato","2.350 €"],["domenica","1.960 €"]]},
clue:"Da martedì a giovedì la sala è quasi vuota: 1.410 € in tre giorni, contro i 6.150 € da venerdì a domenica."},
{id:"rs2",t:"I piatti che fanno perdere",req:"p7",lang:"py",story:[
"Hai unito il menu con il costo degli ingredienti in un DataFrame <code>menu</code>, con la colonna margin_pct (margine percentuale)."],
ex:{t:"fl",q:"I tre piatti con il margine più basso",c:'worst = menu.sort_values("margin_pct",\n                        ascending=___).head(3)',o:["True","False",'"asc"',"1"],a:0,x:"Margine più basso = ordine crescente, quindi ascending=True (che è anche il valore predefinito). head(3) prende i primi tre."},
res:{c:["dish","price","food_cost","margin_pct"],r:[["Tagliata al rosmarino","18 €","15,80 €","12%"],["Risotto ai porcini","14 €","11,50 €","18%"],["Frittura di mare","16 €","12,60 €","21%"]]},
clue:"La tagliata è il piatto più ordinato, ma alla Nonna resta il 12%. Più ne vende, meno guadagna rispetto agli altri piatti."},
{id:"rs3",t:"Il peso del weekend",req:"bi7",lang:"dax",story:[
"Porti i dati in Power BI per mostrare alla Nonna un grafico semplice. Ti serve una misura che sommi solo sabato e domenica.",
"Nel calendario c'è la colonna <code>Calendar[IsWeekend]</code>."],
ex:{t:"fl",q:"Incasso del weekend",c:"Weekend Revenue =\n___([Revenue], Calendar[IsWeekend] = TRUE())",o:["CALCULATE","FILTER","SUMX","RELATED"],a:0,x:"CALCULATE valuta [Revenue] con un filtro in più sul calendario."},
res:{c:["periodo","revenue","quota"],r:[["sabato e domenica","4.310 €","57%"],["altri giorni","3.250 €","43%"]]},
clue:"Più di metà dell'incasso arriva in due giorni. Ed è proprio nel weekend che la sala è sotto pressione."},
{id:"rs4",t:"Cosa dicono i clienti",req:"p5",lang:"py",story:[
"Hai raccolto 240 recensioni online. Prima di analizzarle tutte, provi il codice su cinque."],
ex:{t:"mc",q:"Cosa stampa?",c:'reviews = ["Servizio lento ma cibo ottimo",\n           "Carbonara divina!",\n           "Attesa lentissima il sabato",\n           "Tutto perfetto",\n           "Camerieri LENTI, peccato"]\nprint(sum("lent" in r.lower() for r in reviews))',m:1,o:["3","2","1","5"],a:0,x:"lower() rende uguale anche 'LENTI'; 'lent' è contenuto in lento, lentissima e lenti. Sommare dei True li conta come 1."},
res:{c:["parola","recensioni","di cui nel weekend"],r:[["lent*","61 (25%)",48]]},
clue:"Un cliente su quattro si lamenta della lentezza, quasi sempre nel weekend. Il cibo piace: il problema è il servizio."},
{id:"rs5",t:"Il piano per Nonna Pina",req:null,lang:"sql",story:[
"La Nonna ti versa un caffè e ti guarda dritto negli occhi.",
"<span class=who>Nonna Pina:</span> «Allora, giovanotto. Che faccio?»"],
ex:{t:"mc",q:"Cosa consigli?",o:["Ricalcolare il prezzo della tagliata, un cameriere in più nel weekend e un menu pranzo nei giorni feriali","Abbassare del 10% i prezzi di tutto il menu","Chiudere il sabato per riposare","Aggiungere piatti più elaborati"],a:0,x:"Ogni azione risponde a un dato: margine (tagliata al 12%), servizio lento nel weekend (48 recensioni su 61) e giorni feriali vuoti (1.410 € in tre giorni)."},
res:null,
clue:"Tre mesi dopo la tagliata costa 22 €, il sabato c'è Marco in più in sala e il menu pranzo da 13 € riempie il mercoledì. La Nonna ti ha appeso una foto in cucina."}]}

];
