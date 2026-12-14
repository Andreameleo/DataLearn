/* DataLeveling · Regno Azzurro (Python) · Isola VI · Le API (piani 26-30) */
const FAUSTO={name:"Maestro Fausto",img:"pmaestro6"};

/* API finta del regno, usata solo dal controllo automatico delle risposte */
const PORTO_MOCK=`import sys, types, json as _j, os as _os, time as _t
from urllib.parse import urlencode as _ue
_t.sleep = lambda s: None
_os.environ["PORTO_TOKEN"] = "segreto"
_rq = types.ModuleType("requests")
class RequestException(Exception): pass
class HTTPError(RequestException): pass
class Timeout(RequestException): pass
class ConnectionError(RequestException): pass
_ex = types.ModuleType("requests.exceptions")
for _c in (RequestException, HTTPError, Timeout, ConnectionError):
    setattr(_rq, _c.__name__, _c); setattr(_ex, _c.__name__, _c)
_rq.exceptions = _ex
_O = [{"id": 101, "city": "Roma", "amount": 40, "status": "paid"},
      {"id": 102, "city": "Milano", "amount": 120, "status": "shipped"},
      {"id": 103, "city": "Roma", "amount": 60, "status": "paid"},
      {"id": 104, "city": "Napoli", "amount": 80, "status": "cancelled"},
      {"id": 105, "city": "Milano", "amount": 35, "status": "paid"}]
_C = {7: {"id": 7, "name": "Anna", "address": {"city": "Roma", "zip": "00100"},
          "orders": [{"id": 101, "items": [{"sku": "A", "qty": 2, "price": 10.0}, {"sku": "B", "qty": 1, "price": 20.0}]},
                     {"id": 103, "items": [{"sku": "C", "qty": 3, "price": 20.0}]}]},
      8: {"id": 8, "name": "Bruno", "orders": []}}
_flaky = {"n": 0}
class _R:
    def __init__(s, code, body, url):
        s.status_code = code; s._b = body; s.url = url; s.ok = code < 400
        s.text = _j.dumps(body); s.headers = {"Content-Type": "application/json"}
    def json(s): return _j.loads(s.text)
    def raise_for_status(s):
        if s.status_code >= 400: raise _rq.HTTPError(f"{s.status_code} Error for url: {s.url}")
_B = "https://api.porto.example/v1"
def _route(method, url, params=None, headers=None, json=None, timeout=None):
    params = dict(params or {}); headers = dict(headers or {})
    full = url + ("?" + _ue(params) if params else "")
    if not url.startswith(_B): raise _rq.ConnectionError("host non raggiungibile")
    p = url[len(_B):]
    if p == "/slow":
        raise _rq.Timeout("read timeout")
    if p == "/flaky":
        _flaky["n"] += 1
        return _R(503, {"error": "busy"}, full) if _flaky["n"] < 3 else _R(200, {"ok": True}, full)
    if p == "/me":
        if headers.get("Authorization") != "Bearer segreto": return _R(401, {"error": "unauthorized"}, full)
        return _R(200, {"user": "andrea"}, full)
    if p == "/orders" and method == "POST":
        return _R(201, dict({"id": 106}, **(json or {})), full)
    if p == "/orders":
        rows = [o for o in _O if all(str(o.get(k)) == str(v) for k, v in params.items() if k in ("city", "status"))]
        page = int(params.get("page", 1)); size = int(params.get("size", 2))
        chunk = rows[(page - 1) * size: page * size]
        nxt = page + 1 if page * size < len(rows) else None
        return _R(200, {"page": page, "size": size, "total": len(rows), "next": nxt, "data": chunk}, full)
    if p.startswith("/orders/"):
        oid = int(p.split("/")[2])
        for o in _O:
            if o["id"] == oid: return _R(200, o, full)
        return _R(404, {"error": "not found"}, full)
    if p.startswith("/customers/"):
        cid = int(p.split("/")[2])
        if cid in _C: return _R(200, _C[cid], full)
        return _R(404, {"error": "not found"}, full)
    return _R(404, {"error": "not found"}, full)
_rq.get = lambda url, **kw: _route("GET", url, **kw)
_rq.post = lambda url, **kw: _route("POST", url, **kw)
class Session:
    def __init__(s): s.headers = {}
    def get(s, url, **kw):
        h = dict(s.headers); h.update(kw.pop("headers", {}) or {})
        return _route("GET", url, headers=h, **kw)
_rq.Session = Session
sys.modules["requests"] = _rq; sys.modules["requests.exceptions"] = _ex
del Session, RequestException, HTTPError, Timeout, ConnectionError
`;

/* ---------- Piano 26 · Faro · HTTP e requests ---------- */
const Q26=mkFloor(26,"Faro","Le API web: HTTP e requests",FAUSTO,
"Un faro che manda segnali alle navi lontane e riceve le loro risposte. Qui si impara a chiedere dati a un servizio web.",
mkBoss("Il Messaggero delle Onde","pboss26","«Porto messaggi da un capo all'altro del mare. Ma sai leggere la risposta che ti consegno?»","«Mando segnali da ogni direzione! Quale codice ti ho risposto?»","«Hai capito il linguaggio del faro. Passa.»","«Hai letto male il segnale. Torna.»","Lanterna del Faro"),
[
{h:"Che cos'è un'API web",say:"Sono Fausto. Al Faro si parla con chi sta lontano.",p:["Un'<b>API web</b> è un servizio che risponde a richieste inviate via internet, di solito con dati in <b>JSON</b>. Tu sei il <b>client</b> che chiede, il servizio è il <b>server</b> che risponde.","Nei progetti di dati le API sono una delle fonti più comuni: gestionali, CRM, meteo, pagamenti. Una pipeline le interroga, raccoglie i dati e li salva in un archivio."]},
{h:"Richiesta e risposta",say:"Ogni segnale ha una forma precisa.",p:["Una richiesta HTTP ha un <b>metodo</b> (<code>GET</code> per leggere, <code>POST</code> per creare) e un <b>URL</b>: un indirizzo base più un <b>endpoint</b>, come <code>/orders/101</code>.","La risposta ha un <b>codice di stato</b> (com'è andata) e un <b>corpo</b> (i dati). In questa isola useremo l'API del porto, <code>https://api.porto.example/v1</code>."]},
{h:"requests.get",say:"Accendi la lanterna.",p:["<code>requests</code> è la libreria più usata per le API. Non è nella libreria standard: si installa con <code>pip install requests</code>.","<code>requests.get(url)</code> invia la richiesta e restituisce una risposta: <code>.status_code</code> è il codice, <code>.json()</code> trasforma il corpo in oggetti Python, come json.loads."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nr = requests.get(BASE + "/orders/101")\nprint(r.status_code)\nprint(r.json())',out:"200\n{'id': 101, 'city': 'Roma', 'amount': 40, 'status': 'paid'}"},
{h:"I codici di stato",say:"Il colore del segnale dice com'è andata.",p:["<b>2xx</b> tutto bene (200 OK, 201 creato). <b>4xx</b> errore di chi chiede (404 non trovato, 401 non autorizzato, 400 richiesta sbagliata). <b>5xx</b> errore del server (500, 503 occupato).","<code>r.ok</code> è True quando il codice è sotto 400. Controlla sempre il codice prima di usare i dati."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nr = requests.get(BASE + "/orders/999")\nprint(r.status_code, r.ok)\nprint(r.json())',out:"404 False\n{'error': 'not found'}"},
{h:"Dalla risposta ai dati",say:"Il segnale va tradotto.",p:["<code>r</code> è la risposta, non i dati: i dati sono in <code>r.json()</code>. <code>r.text</code> contiene il corpo come testo grezzo.","Da lì in poi è Python normale: dizionari, liste, cicli, come per i file JSON."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nr = requests.get(BASE + "/orders/102")\nif r.status_code == 200:\n    order = r.json()\n    print(f"{order[\'city\']}: {order[\'amount\']} euro")',out:"Milano: 120 euro"},
{h:"Errori tipici",say:"Il Messaggero inganna chi non legge bene.",p:["<b>Usare r come se fossero i dati</b>: <code>r[\"id\"]</code> non funziona, serve <code>r.json()[\"id\"]</code>.","<b>json senza parentesi</b>: <code>r.json</code> è il metodo, non i dati.","<b>Non controllare il codice</b>: un 404 ha comunque un corpo JSON, ma è un messaggio di errore.","<b>URL sbagliati</b>: una barra mancante tra base ed endpoint."]}
],[
{z:1,t:"mc",q:"Che cos'è un'API web?",o:["Un servizio che risponde a richieste via internet, di solito con JSON","Un file Excel","Un modulo della libreria standard","Un database locale"],a:0,x:"Il client chiede, il server risponde."},
{z:1,t:"mc",q:"Quale metodo HTTP si usa per leggere dati?",m:1,o:["GET","POST","PUT","DELETE"],a:0,x:"GET."},
{z:1,t:"mc",q:"Che cosa significa il codice 404?",o:["Risorsa non trovata","Tutto bene","Errore del server","Creato"],a:0,x:"4xx: errore di chi chiede."},
{z:1,t:"mc",q:"Che cosa restituisce r.json()?",o:["Il corpo della risposta come oggetti Python","Il codice di stato","L'URL","Il testo grezzo"],a:0,x:"Come json.loads sul corpo."},
{z:1,t:"mc",q:"Quale famiglia di codici indica un errore del server?",m:1,o:["5xx","2xx","4xx","3xx"],a:0,x:"Per esempio 500 e 503."},
{z:2,t:"fl",q:"Invia una richiesta GET",c:'r = requests.___(BASE + "/orders/101")',o:["get","post","read","open"],a:0,x:"requests.get."},
{z:2,t:"fl",q:"Leggi il codice di stato",c:'print(r.___)',o:["status_code","code","status","ok()"],a:0,x:"status_code."},
{z:2,t:"bk",q:"Componi: i dati della risposta",w:["order","=","r.json()"],z2:["r.json","r.data"],x:"Con le parentesi."},
{z:2,t:"fl",q:"Procedi solo se è andata bene",c:'if r.___:\n    data = r.json()',o:["ok","good","200","fine"],a:0,x:"r.ok è True sotto 400."},
{z:2,t:"or",q:"Metti in ordine: stampa la città dell'ordine 103",w:["import requests",'BASE = "https://api.porto.example/v1"','r = requests.get(BASE + "/orders/103")','print(r.json()["city"])'],x:"Stampa Roma."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders/104")\nprint(r.json()["status"])',o:["cancelled","paid","200","Errore"],a:0,x:"Il campo status dell'ordine 104."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders/500")\nprint(r.ok, "error" in r.json())',o:["False True","True False","False False","Errore"],a:0,x:"404: la risposta contiene un messaggio di errore."},
{z:3,t:"mc",q:"Trova l'errore",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders/101")\nprint(r["amount"])',o:["r è la risposta: serve r.json()[\"amount\"]","Manca status_code","get vuole due argomenti","Non ci sono errori"],a:0,norun:1,x:"TypeError: la risposta non è un dizionario."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nBASE = "https://api.porto.example/v1"\ntotal = 0\nfor oid in [101, 102, 999]:\n    r = requests.get(f"{BASE}/orders/{oid}")\n    if r.ok:\n        total += r.json()["amount"]\nprint(total)',o:["160","160.0","Errore","0"],a:0,x:"Il 999 non esiste e viene saltato."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders/101")\nprint(type(r.text).__name__, type(r.json()).__name__)',o:["str dict","dict dict","str str","Errore"],a:0,x:"text è il testo grezzo, json() lo traduce."}
],[
{t:"fl",q:"Completa",c:'import ___\nr = requests.get(url)',o:["requests","http","web","api"],a:0,x:"requests."},
{t:"mc",q:"Che cosa significa 200?",o:["Tutto bene","Non trovato","Errore del server","Non autorizzato"],a:0,x:"OK."},
{t:"mc",q:"Come si installa requests?",o:["pip install requests","Non serve: è nella libreria standard","import install requests","Si scarica da un CSV"],a:0,x:"È una libreria esterna."},
{t:"bk",q:"Componi l'URL dell'ordine 105",w:["BASE","+",'"/orders/105"'],z2:['"orders/105"',"/"],x:"Con la barra davanti all'endpoint."},
{t:"mc",q:"Che cosa vale r.ok con un codice 503?",o:["False","True","None","503"],a:0,x:"Sotto 400 è True."},
{t:"mc",q:"Che cosa contiene r.text?",o:["Il corpo come testo grezzo","I dati come dizionario","Il codice","L'URL"],a:0,x:"Per i dati: r.json()."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nprint(requests.get("https://api.porto.example/v1/orders/101").status_code)',o:["200","404","101","Errore"],a:0,x:"L'ordine esiste."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import requests\nBASE = "https://api.porto.example/v1"\ncities = set()\nfor oid in range(101, 106):\n    cities.add(requests.get(f"{BASE}/orders/{oid}").json()["city"])\nprint(len(cities))',o:["3","5","2","Errore"],a:0,x:"Roma, Milano, Napoli."},
{t:"mc",q:"Trova l'errore",c:'import requests\nBASE = "https://api.porto.example/v1"\nr = requests.get(BASE + "orders/101")',o:["Manca la barra: l'URL diventa .../v1orders/101","get vuole il metodo","BASE va tra parentesi","Non ci sono errori"],a:0,x:"Un errore frequentissimo."},
{t:"or",q:"Metti in ordine: raccogli gli importi degli ordini esistenti",w:["amounts = []","for oid in [101, 102, 999]:",'    r = requests.get(f"{BASE}/orders/{oid}")',"    if r.status_code == 200:",'        amounts.append(r.json()["amount"])'],x:"Si usa il corpo solo se la risposta è 200."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders/999")\nbody = r.json()\nprint(body.get("amount", 0))',o:["0","None","Errore","404"],a:0,x:"Il corpo di un 404 è un messaggio di errore: niente amount."},
{t:"mc",q:"Ricevi un 401. Che cosa significa?",o:["Non sei autorizzato: serve un'autenticazione","Il server è guasto","La risorsa è stata creata","Tutto bene"],a:0,x:"4xx: il problema è nella richiesta."},
{t:"mc",q:"Ricevi un 503. Qual è la reazione più sensata?",o:["Riprovare più tardi: il server è occupato","Correggere l'URL","Cambiare il metodo in POST","Ignorare e usare i dati"],a:0,x:"5xx: problema del server, spesso temporaneo."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nBASE = "https://api.porto.example/v1"\nrows = [requests.get(f"{BASE}/orders/{i}").json() for i in (101, 103)]\nprint(sum(o["amount"] for o in rows if o["city"] == "Roma"))',o:["100","40","60","Errore"],a:0,x:"Entrambi gli ordini sono di Roma."}
]);
Q26.pyset=PORTO_MOCK;

/* ---------- Piano 27 · Molo · parametri, intestazioni e POST ---------- */
const Q27=mkFloor(27,"Molo","Parametri, intestazioni e POST",FAUSTO,
"Il molo dove ogni nave dichiara merci, destinazione e bandiera prima di salpare. Qui si impara a dare dettagli alle richieste.",
mkBoss("La Sirena dei Parametri","pboss27","«Canto per chi sa cosa chiedere. Una parola sbagliata e il mare ti risponde a vuoto.»","«Ora cambio filtri a ogni strofa! Chiedi bene o affonda!»","«Hai chiesto esattamente ciò che volevi. Passa.»","«La tua richiesta si è persa nel canto. Torna.»","Conchiglia della Sirena"),
[
{h:"I parametri di ricerca",say:"Al Molo si chiede con precisione.",p:["Molte API accettano <b>parametri</b> nell'URL dopo un punto di domanda: <code>/orders?city=Roma&amp;page=2</code>. Servono per filtrare, scegliere la pagina, ordinare.","Con requests non li scrivi a mano: passi un dizionario a <code>params=</code> e la libreria costruisce l'URL, gestendo spazi e caratteri speciali. <code>r.url</code> mostra l'URL finale."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nr = requests.get(BASE + "/orders", params={"city": "Roma", "status": "paid"})\nprint(r.url)',out:"https://api.porto.example/v1/orders?city=Roma&status=paid"},
{h:"Risposte a elenco",say:"Le merci arrivano a pacchi.",p:["Gli endpoint che restituiscono elenchi spesso avvolgono i dati in un oggetto con informazioni in più: qui <code>data</code> è la lista degli ordini, <code>total</code> quanti sono in tutto, <code>next</code> la pagina successiva.","L'API del porto restituisce 2 ordini per volta (il parametro <code>size</code>). Il resto lo vedremo al piano della Marea."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nbody = requests.get(BASE + "/orders", params={"city": "Roma"}).json()\nprint(body["total"], [o["id"] for o in body["data"]])',out:"2 [101, 103]"},
{h:"Le intestazioni",say:"La bandiera della nave.",p:["Le <b>intestazioni</b> (headers) sono informazioni che accompagnano la richiesta: che formato accetti, chi sei, la lingua. Si passano con <code>headers=</code>, un dizionario.","Anche la risposta ha le sue: <code>r.headers</code>, per esempio il tipo di contenuto."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nr = requests.get(BASE + "/orders/101", headers={"Accept": "application/json"})\nprint(r.headers["Content-Type"])',out:"application/json"},
{h:"POST: inviare dati",say:"Non solo ricevere: anche consegnare.",p:["Con <code>requests.post(url, json=dati)</code> invii un oggetto Python, che requests trasforma in JSON. Si usa per <b>creare</b> qualcosa sul server: la risposta tipica è <b>201</b> con l'oggetto creato.","Gli altri metodi: <code>PUT</code>/<code>PATCH</code> per aggiornare, <code>DELETE</code> per cancellare."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nr = requests.post(BASE + "/orders", json={"city": "Bari", "amount": 15})\nprint(r.status_code, r.json())',out:"201 {'id': 106, 'city': 'Bari', 'amount': 15}"},
{h:"params o json?",say:"Ogni cosa al suo posto sulla nave.",p:["<code>params=</code> finisce nell'URL: si usa per filtrare e scegliere cosa leggere, quasi sempre con GET.","<code>json=</code> finisce nel corpo della richiesta: si usa per inviare dati da salvare, con POST o PUT."]},
{h:"Errori tipici",say:"La Sirena confonde chi mescola i canali.",p:["<b>Costruire l'URL a mano</b> con f-string e caratteri speciali: spazi e accenti rompono l'URL.","<b>params al posto di json</b> in una POST, o il contrario.","<b>Nomi dei parametri sbagliati</b>: l'API li ignora in silenzio e restituisce tutto.","<b>Dimenticare che l'elenco è in data</b>: <code>body[0]</code> non funziona se il corpo è un oggetto."]}
],[
{z:1,t:"mc",q:"A che cosa servono i parametri di ricerca?",o:["A filtrare o scegliere i dati da ricevere","A cambiare il server","A inviare file","A chiudere la connessione"],a:0,x:"Finiscono nell'URL dopo ?."},
{z:1,t:"mc",q:"Che cosa fa params= in requests.get?",o:["Costruisce i parametri nell'URL da un dizionario","Invia i dati nel corpo","Imposta le intestazioni","Cambia il metodo"],a:0,x:"Gestisce anche i caratteri speciali."},
{z:1,t:"mc",q:"Con quale metodo si crea qualcosa sul server?",m:1,o:["POST","GET","HEAD","OPTIONS"],a:0,x:"La risposta tipica è 201."},
{z:1,t:"mc",q:"Che cosa significa 201?",o:["Creato","Non trovato","Errore del server","Non autorizzato"],a:0,x:"Una risorsa nuova."},
{z:1,t:"mc",q:"Che cosa sono le intestazioni (headers)?",o:["Informazioni che accompagnano richiesta e risposta","Il corpo dei dati","I parametri dell'URL","Il codice di stato"],a:0,x:"Formato, identità, lingua…"},
{z:2,t:"fl",q:"Filtra gli ordini di Milano",c:'r = requests.get(BASE + "/orders", ___={"city": "Milano"})',o:["params","json","headers","data"],a:0,x:"params."},
{z:2,t:"fl",q:"Invia il nuovo ordine nel corpo",c:'r = requests.post(BASE + "/orders", ___={"city": "Bari", "amount": 15})',o:["json","params","headers","url"],a:0,x:"json."},
{z:2,t:"bk",q:"Componi: chiedi la risposta in JSON",w:["requests.get(","url,",'headers={"Accept": "application/json"}',")"],z2:['params="json"','json="Accept"'],x:"Un'intestazione."},
{z:2,t:"fl",q:"Gli ordini sono nella chiave data",c:'body = r.json()\nfor o in body[___]:\n    print(o["id"])',o:['"data"','"orders"',"0",'"next"'],a:0,x:"L'elenco è avvolto in un oggetto."},
{z:2,t:"or",q:"Metti in ordine: crea un ordine e stampa il suo id",w:["import requests",'BASE = "https://api.porto.example/v1"','r = requests.post(BASE + "/orders", json={"city": "Bari", "amount": 15})',"if r.status_code == 201:",'    print(r.json()["id"])'],x:"Stampa 106."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders", params={"status": "paid"})\nprint(r.json()["total"])',o:["3","2","5","Errore"],a:0,x:"101, 103 e 105 sono pagati."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders", params={"city": "Reggio Calabria"})\nprint(r.url.split("?")[1])',o:["city=Reggio+Calabria","city=Reggio Calabria","city=Reggio%20Calabria&","Errore"],a:0,x:"params codifica lo spazio al posto tuo."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nbody = requests.get("https://api.porto.example/v1/orders", params={"city": "Milano"}).json()\nprint(sum(o["amount"] for o in body["data"]))',o:["155","120","35","Errore"],a:0,x:"I due ordini di Milano stanno in una pagina."},
{z:3,t:"mc",q:"Trova l'errore",c:'import requests\nbody = requests.get("https://api.porto.example/v1/orders").json()\nprint(body[0]["id"])',o:["Il corpo è un oggetto: gli ordini sono in body[\"data\"]","get vuole params","json va senza parentesi","Non ci sono errori"],a:0,norun:1,x:"KeyError: 0."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders", params={"citta": "Roma"})\nprint(r.json()["total"])',o:["5","2","0","Errore"],a:0,x:"Il parametro ha un nome sbagliato: l'API lo ignora e restituisce tutto."}
],[
{t:"fl",q:"Completa",c:'r = requests.___(BASE + "/orders", json=new_order)',o:["post","get","send","put_json"],a:0,x:"post."},
{t:"mc",q:"Dove finisce il contenuto di json= in una POST?",o:["Nel corpo della richiesta","Nell'URL","Nelle intestazioni","Nella risposta"],a:0,x:"Il corpo."},
{t:"mc",q:"Che cosa mostra r.url?",o:["L'URL finale con i parametri","Il corpo","Il codice","Le intestazioni"],a:0,x:"Utile per controllare la richiesta."},
{t:"bk",q:"Componi: pagina 2 degli ordini di Roma",w:["params=",'{"city": "Roma",','"page": 2}'],z2:['json={"page": 2}','"page=2"'],x:"Un dizionario di parametri."},
{t:"mc",q:"Quale metodo si usa per cancellare?",o:["DELETE","GET","POST","REMOVE"],a:0,x:"DELETE."},
{t:"mc",q:"Perché non costruire l'URL con i parametri a mano?",o:["Spazi e caratteri speciali vanno codificati, e params lo fa da solo","È vietato","È più lento","requests non lo accetta"],a:0,x:"Meno errori."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.post("https://api.porto.example/v1/orders", json={"city": "Bari"})\nprint(r.status_code)',o:["201","200","404","Errore"],a:0,x:"Creato."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import requests\nbody = requests.get("https://api.porto.example/v1/orders", params={"city": "Roma", "status": "paid"}).json()\nprint(body["total"], body["next"])',o:["2 None","2 2","3 None","Errore"],a:0,x:"Due ordini: entrano in una pagina, quindi non c'è una pagina successiva."},
{t:"mc",q:"Trova l'errore",c:'import requests\nr = requests.post("https://api.porto.example/v1/orders", params={"city": "Bari", "amount": 15})',o:["I dati da creare vanno nel corpo con json=, non nell'URL con params=","post non esiste","Manca headers","Non ci sono errori"],a:0,x:"params è per filtrare, json per inviare."},
{t:"or",q:"Metti in ordine: gli id degli ordini cancellati",w:["import requests",'BASE = "https://api.porto.example/v1"','body = requests.get(BASE + "/orders", params={"status": "cancelled"}).json()','print([o["id"] for o in body["data"]])'],x:"Stampa [104]."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders", params={"page": 3})\nprint([o["id"] for o in r.json()["data"]])',o:["[105]","[105, 106]","[]","Errore"],a:0,x:"Pagina 3 da 2 ordini: resta solo il quinto."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders", params={"size": 10})\nbody = r.json()\nprint(len(body["data"]), body["next"])',o:["5 None","2 2","10 None","Errore"],a:0,x:"Con pagine da 10 tutti gli ordini stanno in una."},
{t:"mc",q:"Vuoi gli ordini pagati di Napoli. Quale chiamata?",m:1,o:['requests.get(BASE + "/orders", params={"city": "Napoli", "status": "paid"})','requests.post(BASE + "/orders", json={"city": "Napoli"})','requests.get(BASE + "/orders/Napoli/paid")','requests.get(BASE + "/orders", headers={"city": "Napoli"})'],a:0,x:"Filtri con params in una GET."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nnew = {"city": "Bari", "amount": 15}\nr = requests.post("https://api.porto.example/v1/orders", json=new)\ncreated = r.json()\nprint(created["id"], created["amount"] == new["amount"])',o:["106 True","106 False","201 True","Errore"],a:0,x:"Il server restituisce l'oggetto creato con il suo nuovo id."}
]);
Q27.pyset=PORTO_MOCK;

/* ---------- Piano 28 · Groviglio · JSON annidato dalle API ---------- */
const Q28=mkFloor(28,"Groviglio","JSON annidato dalle API",FAUSTO,
"Un intrico di alghe e cime dove ogni corda si lega a un'altra. Qui si impara a sbrogliare le risposte annidate delle API.",
mkBoss("Il Kraken Annidato","pboss28","«I miei tentacoli si avvolgono uno nell'altro. Riuscirai a seguirne uno fino alla punta?»","«Ora mi annodo ancora di più! Livelli su livelli!»","«Hai sciolto ogni nodo. Passa.»","«Sei rimasto impigliato nei miei tentacoli. Torna.»","Ventosa del Kraken"),
[
{h:"Risposte annidate",say:"Al Groviglio niente è piatto.",p:["Le API reali restituiscono oggetti dentro oggetti: un cliente con il suo indirizzo e i suoi ordini, ogni ordine con le sue righe. È lo stesso JSON annidato del piano del Corallo, ma arriva da un servizio."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nc = requests.get(BASE + "/customers/7").json()\nprint(list(c.keys()))\nprint(c["address"])',out:"['id', 'name', 'address', 'orders']\n{'city': 'Roma', 'zip': '00100'}"},
{h:"Navigare i livelli",say:"Segui un tentacolo alla volta.",p:["Si scende un livello alla volta, alternando chiavi (per gli oggetti) e indici (per le liste). Quando ti perdi, stampa le chiavi del livello in cui sei."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nc = requests.get(BASE + "/customers/7").json()\nprint(c["address"]["city"])\nprint(c["orders"][0]["items"][1]["sku"])\nprint(len(c["orders"][1]["items"]))',out:"Roma\nB\n1"},
{h:"Appiattire in righe",say:"Dal groviglio a una fila ordinata.",p:["Per una tabella serve una riga per ogni elemento del livello più profondo, portandosi dietro i campi dei livelli sopra. Qui: una riga per articolo, con cliente e ordine.","Si fa con due cicli annidati o una comprehension con due for."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nc = requests.get(BASE + "/customers/7").json()\nrows = []\nfor o in c["orders"]:\n    for it in o["items"]:\n        rows.append({"customer": c["name"], "order_id": o["id"], "sku": it["sku"], "qty": it["qty"]})\nfor r in rows:\n    print(r)',out:"{'customer': 'Anna', 'order_id': 101, 'sku': 'A', 'qty': 2}\n{'customer': 'Anna', 'order_id': 101, 'sku': 'B', 'qty': 1}\n{'customer': 'Anna', 'order_id': 103, 'sku': 'C', 'qty': 3}"},
{h:"Campi facoltativi",say:"Non tutti i tentacoli sono uguali.",p:["Non tutti gli oggetti hanno tutti i campi: qui il cliente 8 non ha indirizzo e non ha ordini. Accedere con le parentesi quadre dà KeyError.","Usa <code>.get</code> con un valore di ripiego a ogni livello: un dizionario vuoto per gli oggetti, una lista vuota per gli elenchi."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nc = requests.get(BASE + "/customers/8").json()\nprint(c.get("address", {}).get("city", "n/d"))\nprint(len(c.get("orders", [])))',out:"n/d\n0"},
{h:"Calcoli sui dati annidati",say:"Contare ciò che hai sbrogliato.",p:["Una volta appiattiti, i dati si aggregano come sempre: totali per ordine, conteggi, dizionari di somme. È il passo prima di salvarli in un CSV o in una tabella."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nc = requests.get(BASE + "/customers/7").json()\ntotals = {o["id"]: sum(i["qty"] * i["price"] for i in o["items"]) for o in c["orders"]}\nprint(totals)',out:"{101: 40.0, 103: 60.0}"},
{h:"Errori tipici",say:"Il Kraken stringe chi sbaglia livello.",p:["<b>Saltare un livello</b>: <code>c[\"items\"]</code> non esiste, gli articoli sono dentro ogni ordine.","<b>Indice al posto di chiave</b> o viceversa: le liste vogliono numeri, gli oggetti nomi.","<b>Perdere i campi dei livelli sopra</b> appiattendo: la riga di un articolo deve sapere a quale ordine appartiene.","<b>Parentesi quadre su campi facoltativi</b>: KeyError appena un oggetto ne è privo."]}
],[
{z:1,t:"mc",q:"Come si scende di un livello in un oggetto JSON?",o:["Con il nome della chiave","Con un indice numerico","Con un punto","Con un for obbligatorio"],a:0,x:"Le liste invece vogliono un indice."},
{z:1,t:"mc",q:"Che cosa significa appiattire una risposta annidata?",o:["Ottenere una riga per ogni elemento del livello più profondo","Togliere tutti i campi","Ordinare le chiavi","Comprimere il JSON"],a:0,x:"Portandosi dietro i campi dei livelli sopra."},
{z:1,t:"mc",q:"Che cosa usare per un campo che a volte manca?",m:1,o:[".get con un valore di ripiego","Le parentesi quadre","Un indice","del"],a:0,x:"Evita il KeyError."},
{z:1,t:"mc",q:"Qual è un buon ripiego per un elenco che può mancare?",o:["Una lista vuota []","None","0","Una stringa vuota"],a:0,x:"Così un for semplicemente non gira."},
{z:1,t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nprint(c["name"])',o:["Anna","7","Bruno","Errore"],a:0,x:"Un campo al primo livello."},
{z:2,t:"fl",q:"Il CAP del cliente",c:'print(c["address"][___])',o:['"zip"',"0",'"city"',"zip"],a:0,x:"Una chiave, tra virgolette."},
{z:2,t:"fl",q:"Il primo ordine del cliente",c:'first = c["orders"][___]',o:["0","1",'"first"','"0"'],a:0,x:"Le liste partono da 0."},
{z:2,t:"bk",q:"Componi: la quantità del primo articolo del primo ordine",w:['c["orders"][0]','["items"][0]','["qty"]'],z2:['["qty"][0]','c["items"]'],x:"Chiave, indice, chiave, indice, chiave."},
{z:2,t:"fl",q:"Città del cliente anche se manca l'indirizzo",c:'city = c.get("address", ___).get("city")',o:["{}","[]","None","0"],a:0,x:"Un dizionario vuoto, che ha anche lui .get."},
{z:2,t:"or",q:"Metti in ordine: una riga per articolo",w:["rows = []",'for o in c["orders"]:','    for it in o["items"]:','        rows.append({"order_id": o["id"], "sku": it["sku"]})'],x:"Due cicli annidati."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nprint(sum(len(o["items"]) for o in c["orders"]))',o:["3","2","1","Errore"],a:0,x:"2 articoli nel primo ordine, 1 nel secondo."},
{z:3,t:"mc",q:"Che cosa succede?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/8").json()\nprint(c["address"]["city"])',o:["KeyError: il cliente 8 non ha address","Stampa None","Stampa n/d","Stampa Roma"],a:0,x:"Serviva .get."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nprint([i["sku"] for o in c["orders"] for i in o["items"] if i["qty"] >= 2])',o:["['A', 'C']","['A', 'B', 'C']","['C']","Errore"],a:0,x:"Una comprehension con due for e un filtro."},
{z:3,t:"mc",q:"Trova l'errore",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nfor it in c["items"]:\n    print(it["sku"])',o:["Gli articoli sono dentro ogni ordine: c[\"items\"] non esiste","Manca .json","sku va in maiuscolo","Non ci sono errori"],a:0,norun:1,x:"Si è saltato il livello orders."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nprint(max(c["orders"], key=lambda o: len(o["items"]))["id"])',o:["101","103","2","Errore"],a:0,x:"L'ordine con più articoli."}
],[
{t:"fl",q:"Completa: la città dell'indirizzo",c:'print(c["address"]___)',o:['["city"]',".city","[0]",'("city")'],a:0,x:"Una chiave."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nprint(len(c["orders"]))',o:["2","3","1","Errore"],a:0,x:"Due ordini."},
{t:"mc",q:"Le liste JSON si navigano con…",o:["Indici numerici","Nomi di chiave","Punti","Parentesi tonde"],a:0,x:"[0], [1]…"},
{t:"bk",q:"Componi: gli ordini anche se mancano",w:["orders","=",'c.get("orders", [])'],z2:['c["orders"]','c.get("orders")[0]'],x:"Una lista vuota di ripiego."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/8").json()\nprint(c.get("address", {}).get("zip", "-"))',o:["-","None","Errore","00100"],a:0,x:"Il ripiego a entrambi i livelli."},
{t:"mc",q:"Appiattendo gli articoli, perché tenere anche l'id dell'ordine?",o:["Per sapere a quale ordine appartiene ogni riga","Non serve","Per ordinarli","Per contarli"],a:0,x:"Altrimenti si perde il collegamento."},
{t:"mc",q:"Quando ti perdi in un JSON annidato, che cosa conviene stampare?",o:["Le chiavi del livello in cui sei","Tutto il file","Il codice di stato","Niente"],a:0,x:"list(x.keys())."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nqty = {}\nfor o in c["orders"]:\n    for i in o["items"]:\n        qty[i["sku"]] = qty.get(i["sku"], 0) + i["qty"]\nprint(qty)',o:["{'A': 2, 'B': 1, 'C': 3}","{'A': 2, 'B': 1}","[2, 1, 3]","Errore"],a:0,x:"Quantità per articolo."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nprint(sum(i["qty"] * i["price"] for o in c["orders"] for i in o["items"]))',o:["100.0","60.0","6","Errore"],a:0,x:"Il valore di tutto ciò che Anna ha comprato."},
{t:"or",q:"Metti in ordine: totale per cliente, anche senza ordini",w:["totals = {}","for cid in [7, 8]:",'    c = requests.get(f"{BASE}/customers/{cid}").json()','    totals[c["name"]] = sum(i["qty"] * i["price"] for o in c.get("orders", []) for i in o["items"])',"print(totals)"],x:"Stampa {'Anna': 100.0, 'Bruno': 0}."},
{t:"mc",q:"Trova l'errore",c:'rows = []\nfor o in c["orders"]:\n    for it in o["items"]:\n        rows.append({"sku": it["sku"], "qty": it["qty"]})',o:["Le righe non sanno a quale ordine e cliente appartengono","Il for annidato non è valido","append vuole una lista","Non ci sono errori"],a:0,x:"Mancano order_id e customer: dopo non si possono più ricollegare."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nBASE = "https://api.porto.example/v1"\nnames = []\nfor cid in [7, 8, 9]:\n    r = requests.get(f"{BASE}/customers/{cid}")\n    if r.ok:\n        names.append(r.json()["name"])\nprint(names)',o:["['Anna', 'Bruno']","['Anna', 'Bruno', None]","['Anna']","Errore"],a:0,x:"Il cliente 9 non esiste: 404."},
{t:"mc",q:"Ogni ordine ha una lista items che può anche mancare. Quale ciclo è sicuro?",m:1,o:['for it in o.get("items", []):','for it in o["items"]:','for it in o.get("items"):','for it in o.items:'],a:0,x:"La lista vuota di ripiego evita sia KeyError sia il ciclo su None."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nc = requests.get("https://api.porto.example/v1/customers/7").json()\nflat = {"name": c["name"], "city": c["address"]["city"], "n_orders": len(c["orders"])}\nprint(flat)',o:["{'name': 'Anna', 'city': 'Roma', 'n_orders': 2}","{'name': 'Anna', 'address': {'city': 'Roma'}, 'n_orders': 2}","{'name': 'Anna', 'city': 'Roma'}","Errore"],a:0,x:"Una riga piatta per cliente."}
]);
Q28.pyset=PORTO_MOCK;

/* ---------- Piano 29 · Marea · paginazione, errori e tentativi ---------- */
const Q29=mkFloor(29,"Marea","Paginazione, timeout e tentativi",FAUSTO,
"Una spiaggia dove la marea porta i tesori un'onda alla volta, e a volte si ritira senza preavviso. Qui si impara a raccogliere tutto, anche quando il servizio fa i capricci.",
mkBoss("La Medusa delle Pagine","pboss29","«Ti mostro una pagina alla volta. Quante ne servono per vedere tutto il mare?»","«Ora mi ritiro e riapparo! Il servizio è occupato… o no?»","«Hai raccolto ogni onda senza perderne una. Passa.»","«Ti sei fermato alla prima pagina. Torna.»","Velo della Medusa"),
[
{h:"La paginazione",say:"Alla Marea i dati arrivano a ondate.",p:["Le API non restituiscono mai milioni di righe in una volta: le dividono in <b>pagine</b>. Per avere tutto bisogna chiedere la pagina 1, poi la 2, e così via finché il servizio dice che non ce ne sono altre.","Ogni API lo segnala a modo suo: un campo <code>next</code>, un numero totale di pagine, un cursore. Qui <code>next</code> è il numero della pagina successiva, o None alla fine."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nall_orders = []\npage = 1\nwhile page is not None:\n    body = requests.get(BASE + "/orders", params={"page": page}).json()\n    all_orders.extend(body["data"])\n    page = body["next"]\nprint(len(all_orders), [o["id"] for o in all_orders])',out:"5 [101, 102, 103, 104, 105]"},
{h:"raise_for_status",say:"Una medusa non va ignorata.",p:["<code>r.raise_for_status()</code> non fa niente se la risposta è andata bene, ma solleva un <code>HTTPError</code> se il codice è 4xx o 5xx. Così un errore non passa inosservato e il programma non prosegue con dati sbagliati."],code:'import requests\n\nr = requests.get("https://api.porto.example/v1/orders/999")\ntry:\n    r.raise_for_status()\nexcept requests.HTTPError as e:\n    print("errore:", e)',out:"errore: 404 Error for url: https://api.porto.example/v1/orders/999"},
{h:"timeout",say:"Non aspettare in eterno la marea.",p:["Senza <code>timeout=</code>, se il server non risponde il programma può restare bloccato per sempre. Metti sempre un limite in secondi: se scade, requests solleva <code>Timeout</code>."],code:'import requests\n\ntry:\n    requests.get("https://api.porto.example/v1/slow", timeout=5)\nexcept requests.Timeout:\n    print("troppo lento, salto")',out:"troppo lento, salto"},
{h:"Riprovare",say:"La marea torna sempre.",p:["Alcuni errori sono <b>temporanei</b>: 503 (occupato), 429 (troppe richieste), un timeout. Ha senso riprovare qualche volta, con una pausa (<code>time.sleep</code>) che cresce a ogni tentativo.","Gli errori 4xx come 404 o 401 invece non si risolvono riprovando: vanno gestiti."],code:'import requests, time\n\nfor attempt in range(1, 5):\n    r = requests.get("https://api.porto.example/v1/flaky", timeout=10)\n    if r.status_code != 503:\n        break\n    time.sleep(2 ** attempt)\nprint(attempt, r.status_code)',out:"3 200"},
{h:"Essere gentili con il servizio",say:"Il mare va rispettato.",p:["Le API limitano il numero di richieste: se esageri ricevi <b>429</b>. Chiedi pagine grandi quando l'API lo permette, invece di tante pagine piccole, e non lanciare richieste a raffica.","In una pipeline vera tutto questo (pagine, tentativi, timeout) va in una funzione riusabile, così ogni chiamata è protetta allo stesso modo."]},
{h:"Errori tipici",say:"La Medusa punge chi si fida della prima onda.",p:["<b>Leggere solo la prima pagina</b> e credere di avere tutto.","<b>Ciclo infinito</b>: dimenticare di aggiornare la pagina nel while.","<b>Niente timeout</b>: il programma si blocca senza dire niente.","<b>Riprovare all'infinito</b>, o riprovare su errori che non sono temporanei."]}
],[
{z:1,t:"mc",q:"Perché le API dividono i risultati in pagine?",o:["Per non mandare troppi dati in una volta","Per sicurezza","Perché JSON non regge le liste lunghe","Per ordinarli"],a:0,x:"Bisogna chiedere tutte le pagine."},
{z:1,t:"mc",q:"Che cosa fa r.raise_for_status() con un codice 200?",o:["Niente","Solleva un errore","Restituisce i dati","Riprova"],a:0,x:"Solleva solo con 4xx e 5xx."},
{z:1,t:"mc",q:"Perché indicare sempre timeout=?",o:["Per non restare bloccati se il server non risponde","Per andare più veloci","Per riprovare","Per avere più pagine"],a:0,x:"Altrimenti si può aspettare per sempre."},
{z:1,t:"mc",q:"Quale errore ha senso riprovare?",m:1,o:["503 servizio occupato","404 non trovato","401 non autorizzato","400 richiesta sbagliata"],a:0,x:"È temporaneo."},
{z:1,t:"mc",q:"Che cosa significa 429?",o:["Troppe richieste: rallenta","Non trovato","Creato","Errore di sintassi"],a:0,x:"Hai superato il limite."},
{z:2,t:"fl",q:"Fallisci subito se la risposta è un errore",c:'r = requests.get(url, timeout=10)\nr.___()',o:["raise_for_status","check","status_code","ok"],a:0,x:"raise_for_status."},
{z:2,t:"fl",q:"Al massimo 10 secondi di attesa",c:'r = requests.get(url, ___=10)',o:["timeout","wait","limit","sleep"],a:0,x:"timeout."},
{z:2,t:"bk",q:"Componi: passa alla pagina successiva",w:["page","=",'body["next"]'],z2:["page += body","body.next"],x:"Il servizio dice qual è."},
{z:2,t:"fl",q:"Aggiungi tutti gli ordini della pagina alla lista",c:'all_orders.___(body["data"])',o:["extend","append","add","join"],a:0,x:"extend aggiunge gli elementi; append aggiungerebbe la lista intera come un elemento."},
{z:2,t:"or",q:"Metti in ordine: leggi tutte le pagine",w:["page = 1","while page is not None:",'    body = requests.get(BASE + "/orders", params={"page": page}, timeout=10).json()','    rows.extend(body["data"])','    page = body["next"]'],x:"Finché next non è None."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nbody = requests.get("https://api.porto.example/v1/orders").json()\nprint(len(body["data"]), body["total"])',o:["2 5","5 5","2 2","Errore"],a:0,x:"La prima pagina contiene solo 2 dei 5 ordini."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'pages = []\nall_rows = []\nfor data in [[1, 2], [3]]:\n    pages.append(data)\n    all_rows.extend(data)\nprint(pages, all_rows)',o:["[[1, 2], [3]] [1, 2, 3]","[1, 2, 3] [1, 2, 3]","[[1, 2], [3]] [[1, 2], [3]]","Errore"],a:0,x:"append aggiunge un elemento, extend tutti gli elementi."},
{z:3,t:"mc",q:"Che cosa succede?",c:'import requests\nr = requests.get("https://api.porto.example/v1/orders/999", timeout=5)\nr.raise_for_status()\nprint("ok")',o:["HTTPError: 404","Stampa ok","Timeout","Stampa None"],a:0,x:"Il 404 diventa un'eccezione."},
{z:3,t:"mc",q:"Trova l'errore",c:'page = 1\nwhile page is not None:\n    body = requests.get(BASE + "/orders", params={"page": page}).json()\n    rows.extend(body["data"])',o:["page non viene mai aggiornata: ciclo infinito","extend non esiste","while non accetta is not","Non ci sono errori"],a:0,norun:1,x:"Manca page = body[\"next\"]."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nrows, page = [], 1\nwhile page:\n    body = requests.get("https://api.porto.example/v1/orders", params={"page": page, "size": 3}, timeout=5).json()\n    rows += body["data"]\n    page = body["next"]\nprint(len(rows), sum(o["amount"] for o in rows))',o:["5 335","3 220","5 300","Errore"],a:0,x:"Due pagine da 3: tutti e cinque gli ordini."}
],[
{t:"fl",q:"Completa",c:'try:\n    r.raise_for_status()\nexcept requests.___ as e:\n    print(e)',o:["HTTPError","Timeout","KeyError","StatusError"],a:0,x:"HTTPError."},
{t:"mc",q:"Che cosa solleva requests quando il timeout scade?",o:["Timeout","HTTPError","KeyError","Niente"],a:0,x:"requests.Timeout."},
{t:"mc",q:"Che cosa conviene fare tra un tentativo e l'altro?",o:["Una pausa che cresce","Niente, subito di nuovo","Cambiare URL","Cambiare metodo"],a:0,x:"time.sleep, sempre più lunga."},
{t:"bk",q:"Componi: un tentativo con limite di tempo",w:["r = requests.get(","url,","timeout=10",")"],z2:["sleep=10","retry=3"],x:"timeout."},
{t:"mc",q:"Ricevi un 404. Riprovare serve?",o:["No: la risorsa non c'è","Sì, sempre","Sì, dieci volte","Solo con POST"],a:0,x:"Non è un errore temporaneo."},
{t:"mc",q:"Che cosa segnala il campo next dell'API del porto?",o:["Il numero della pagina successiva, o None","Il prossimo ordine","Il codice di stato","Il timeout"],a:0,x:"Alla fine vale None."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nprint(requests.get("https://api.porto.example/v1/orders", params={"page": 2}).json()["next"])',o:["3","None","2","Errore"],a:0,x:"Dopo la pagina 2 c'è la 3."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import requests, time\ntries = 0\nwhile True:\n    tries += 1\n    r = requests.get("https://api.porto.example/v1/flaky", timeout=5)\n    if r.ok or tries == 5:\n        break\n    time.sleep(1)\nprint(tries, r.json())',o:["3 {'ok': True}","1 {'error': 'busy'}","5 {'ok': True}","Errore"],a:0,x:"Due 503, poi la risposta buona al terzo tentativo."},
{t:"mc",q:"Trova l'errore",c:'while True:\n    r = requests.get(url, timeout=5)\n    if r.ok:\n        break',o:["Se il servizio non torna mai, riprova all'infinito senza pause","timeout non va messo","break non funziona nel while","Non ci sono errori"],a:0,x:"Serve un numero massimo di tentativi e una pausa."},
{t:"or",q:"Metti in ordine: una funzione che riprova fino a 3 volte",w:["def get_json(url):","    for attempt in range(3):","        r = requests.get(url, timeout=10)","        if r.status_code not in (429, 503):","            r.raise_for_status()","            return r.json()","        time.sleep(2 ** attempt)",'    raise RuntimeError("servizio non disponibile")'],x:"Riprova solo sugli errori temporanei."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\ntry:\n    requests.get("https://api.porto.example/v1/slow", timeout=3)\n    print("ok")\nexcept requests.HTTPError:\n    print("http")\nexcept requests.Timeout:\n    print("lento")',o:["lento","http","ok","Errore"],a:0,x:"Scatta il Timeout."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nBASE = "https://api.porto.example/v1"\nfound, missing = [], []\nfor oid in [101, 999, 105]:\n    r = requests.get(f"{BASE}/orders/{oid}", timeout=5)\n    try:\n        r.raise_for_status()\n        found.append(oid)\n    except requests.HTTPError:\n        missing.append(oid)\nprint(found, missing)',o:["[101, 105] [999]","[101, 999, 105] []","[] [999]","Errore"],a:0,x:"Gli errori vengono separati senza fermare il ciclo."},
{t:"mc",q:"Devi scaricare 50.000 ordini e l'API accetta size fino a 1000. Che cosa conviene?",o:["Pagine da 1000: meno richieste","Pagine da 2: più sicure","Una richiesta per ordine","Non usare la paginazione"],a:0,x:"Meno richieste, meno rischio di 429."},
{t:"mc",q:"Che cosa stampa?",c:'import requests\nids, page = [], 1\nwhile page is not None:\n    body = requests.get("https://api.porto.example/v1/orders", params={"page": page, "city": "Milano", "size": 1}, timeout=5).json()\n    ids.extend(o["id"] for o in body["data"])\n    page = body["next"]\nprint(ids)',o:["[102, 105]","[102]","[105]","Errore"],a:0,x:"Una pagina per ordine, filtrata per Milano."}
]);
Q29.pyset=PORTO_MOCK;

/* ---------- Piano 30 · Sigillo · token e variabili d'ambiente ---------- */
const Q30=mkFloor(30,"Sigillo","Token, sessioni e variabili d'ambiente",FAUSTO,
"Il forziere del porto, chiuso da un sigillo che solo chi possiede la chiave può aprire. Qui si impara ad autenticarsi senza lasciare la chiave in giro.",
mkBoss("Il Leviatano dei Sigilli","pboss30","«Custodisco i dati del regno. Mostrami il tuo sigillo… ma non lasciarlo dove tutti possono vederlo.»","«Ti strappo il sigillo! L'hai nascosto bene?»","«La chiave è al sicuro e il forziere è aperto. L'isola è tua.»","«Hai lasciato la chiave in bella vista. Torna.»","Sigillo del Leviatano"),
[
{h:"Autenticarsi",say:"Al Sigillo non entra chiunque.",p:["Molte API rispondono solo a chi si identifica con una <b>chiave</b> o un <b>token</b>: una stringa segreta che il servizio ti assegna. Senza, la risposta è <b>401</b>.","Il modo più comune è un'intestazione: <code>Authorization: Bearer &lt;token&gt;</code>."],code:'import requests\n\nBASE = "https://api.porto.example/v1"\nprint(requests.get(BASE + "/me").status_code)\nr = requests.get(BASE + "/me", headers={"Authorization": "Bearer segreto"})\nprint(r.status_code, r.json())',out:"401\n200 {'user': 'andrea'}"},
{h:"Mai il token nel codice",say:"La chiave non si lascia sulla porta.",p:["Il codice finisce in un repository, viene condiviso, copiato nelle chat. Un token scritto lì è un token pubblicato: chiunque lo legga può usare l'API al posto tuo.","Il token va <b>fuori dal codice</b> e il programma lo legge quando gira."]},
{h:"Le variabili d'ambiente",say:"Il nascondiglio della chiave.",p:["Le <b>variabili d'ambiente</b> sono valori impostati fuori dal programma: nel terminale, nelle impostazioni della pipeline, in un servizio di segreti del cloud. Python le legge dal modulo <code>os</code>.","<code>os.environ[\"NOME\"]</code> dà KeyError se manca; <code>os.getenv(\"NOME\", ripiego)</code> restituisce il ripiego (o None)."],code:'import os\n\ntoken = os.environ["PORTO_TOKEN"]\nprint(len(token) > 0)\nprint(os.getenv("NON_ESISTE", "assente"))',out:"True\nassente"},
{h:"Le sessioni",say:"Un sigillo valido per tutto il viaggio.",p:["<code>requests.Session()</code> crea una sessione: le intestazioni impostate una volta in <code>s.headers</code> valgono per tutte le richieste fatte con <code>s.get</code>. Il codice è più pulito e le connessioni vengono riutilizzate."],code:'import os, requests\n\nBASE = "https://api.porto.example/v1"\ns = requests.Session()\ns.headers["Authorization"] = "Bearer " + os.environ["PORTO_TOKEN"]\nprint(s.get(BASE + "/me", timeout=10).json()["user"])',out:"andrea"},
{h:"Un client completo",say:"Tutto ciò che hai imparato sull'isola.",p:["Mettendo insieme l'isola: token dall'ambiente, sessione, timeout, raise_for_status, paginazione. È la forma di un vero estrattore di dati da API, pronto per essere usato in una pipeline."],code:'import os, requests\n\nBASE = "https://api.porto.example/v1"\ns = requests.Session()\ns.headers["Authorization"] = "Bearer " + os.environ["PORTO_TOKEN"]\n\ndef fetch_all(path, **filters):\n    rows, page = [], 1\n    while page is not None:\n        r = s.get(BASE + path, params={**filters, "page": page}, timeout=10)\n        r.raise_for_status()\n        body = r.json()\n        rows.extend(body["data"])\n        page = body["next"]\n    return rows\n\nprint([o["id"] for o in fetch_all("/orders", status="paid")])',out:"[101, 103, 105]"},
{h:"Errori tipici",say:"Il Leviatano aspetta le chiavi dimenticate.",p:["<b>Token scritto nel codice</b> e caricato nel repository.","<b>Stampare il token</b> nei log per controllarlo.","<b>Variabile non impostata</b>: <code>os.environ</code> dà KeyError; meglio un messaggio chiaro.","<b>Dimenticare \"Bearer \"</b> con lo spazio davanti al token: il servizio risponde 401."]}
],[
{z:1,t:"mc",q:"Che cosa significa 401?",o:["Non autorizzato: manca o è sbagliata l'autenticazione","Non trovato","Creato","Server occupato"],a:0,x:"Serve un token valido."},
{z:1,t:"mc",q:"Perché non scrivere il token nel codice?",o:["Il codice viene condiviso: il token diventerebbe pubblico","È più lento","Python non lo permette","Il token scade"],a:0,x:"Il token va tenuto fuori dal codice."},
{z:1,t:"mc",q:"Dove si tiene di solito un token?",m:1,o:["In una variabile d'ambiente o in un servizio di segreti","In una variabile nel codice","In un commento","Nel nome del file"],a:0,x:"Fuori dal programma."},
{z:1,t:"mc",q:"Che cosa fa os.getenv(\"X\", \"no\") se X non esiste?",o:["Restituisce \"no\"","Dà KeyError","Restituisce \"X\"","Crea la variabile"],a:0,x:"Il ripiego."},
{z:1,t:"mc",q:"A che cosa serve requests.Session()?",o:["A riusare intestazioni e connessioni per più richieste","A salvare i dati","A creare un token","A fare richieste più grandi"],a:0,x:"Imposti le intestazioni una volta."},
{z:2,t:"fl",q:"Leggi il token dall'ambiente",c:'import os\ntoken = os.___["PORTO_TOKEN"]',o:["environ","env","getenv","vars"],a:0,x:"os.environ."},
{z:2,t:"fl",q:"Formato dell'intestazione",c:'headers = {"Authorization": ___ + token}',o:['"Bearer "','"Bearer"','"Token:"','"Key "'],a:0,x:"Con lo spazio."},
{z:2,t:"bk",q:"Componi: il token per tutta la sessione",w:['s.headers["Authorization"]',"=",'"Bearer " + token'],z2:["s.token","headers ="],x:"Una volta per tutte le richieste."},
{z:2,t:"fl",q:"Un valore di ripiego se manca la variabile",c:'region = os.___("PORTO_REGION", "eu")',o:["getenv","environ","get","env"],a:0,x:"getenv."},
{z:2,t:"or",q:"Metti in ordine: chiama /me con la sessione",w:["import os, requests","s = requests.Session()",'s.headers["Authorization"] = "Bearer " + os.environ["PORTO_TOKEN"]','print(s.get(BASE + "/me", timeout=10).status_code)'],x:"Stampa 200."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import requests\nr = requests.get("https://api.porto.example/v1/me", headers={"Authorization": "Bearer sbagliato"})\nprint(r.status_code)',o:["401","200","404","Errore"],a:0,x:"Il token non è valido."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import os, requests\nr = requests.get("https://api.porto.example/v1/me", headers={"Authorization": "Bearer" + os.environ["PORTO_TOKEN"]})\nprint(r.status_code)',o:["401","200","Errore","None"],a:0,x:"Manca lo spazio: diventa Bearersegreto."},
{z:3,t:"mc",q:"Che cosa succede?",c:'import os\nprint(os.environ["CHIAVE_MAI_IMPOSTATA"])',o:["KeyError","Stampa None","Stampa una stringa vuota","Niente"],a:0,x:"environ si comporta come un dizionario."},
{z:3,t:"mc",q:"Trova l'errore",c:'TOKEN = "a8f3c2e9b7d1"\nr = requests.get(url, headers={"Authorization": "Bearer " + TOKEN}, timeout=10)',o:["Il token è scritto nel codice: va letto da una variabile d'ambiente","Manca la sessione","timeout non serve","Non ci sono errori"],a:0,norun:1,x:"Finirebbe nel repository."},
{z:3,t:"mc",q:"Che cosa stampa?",c:'import os\ntoken = os.getenv("TOKEN_ASSENTE")\nif token is None:\n    print("imposta TOKEN_ASSENTE prima di avviare")\nelse:\n    print("ok")',o:["imposta TOKEN_ASSENTE prima di avviare","ok","None","Errore"],a:0,x:"Un messaggio chiaro invece di un errore oscuro."}
],[
{t:"fl",q:"Completa",c:'import ___\ntoken = os.environ["PORTO_TOKEN"]',o:["os","env","sys","requests"],a:0,x:"Il modulo os."},
{t:"mc",q:"Come si invia di solito un token?",o:["In un'intestazione Authorization","Nell'URL in chiaro","Nel nome del file","In un commento"],a:0,x:"Authorization: Bearer …"},
{t:"mc",q:"Che cosa fa os.environ[\"X\"] se X non esiste?",o:["KeyError","Restituisce None","Restituisce \"\"","Crea X"],a:0,x:"Per un ripiego: os.getenv."},
{t:"bk",q:"Componi: crea una sessione",w:["s","=","requests.Session()"],z2:["requests.session","Session.new()"],x:"Con la S maiuscola e le parentesi."},
{t:"mc",q:"Perché non stampare il token nei log?",o:["I log vengono letti da molte persone e conservati","Rallenta il programma","Il token si cancella","Non è possibile"],a:0,x:"Sarebbe un altro modo di pubblicarlo."},
{t:"mc",q:"Che cosa stampa?",c:'import os\nprint(os.getenv("NIENTE"))',o:["None","KeyError","NIENTE","Errore"],a:0,x:"Senza ripiego, None."},
{t:"mc",q:"Le intestazioni impostate in s.headers valgono…",o:["Per tutte le richieste fatte con la sessione","Solo per la prima","Per tutte le richieste del computer","Per nessuna"],a:0,x:"È lo scopo della sessione."}
],[
{t:"mc",q:"Che cosa stampa?",c:'import os, requests\ns = requests.Session()\ns.headers["Authorization"] = "Bearer " + os.environ["PORTO_TOKEN"]\nr1 = s.get("https://api.porto.example/v1/me", timeout=5)\nr2 = requests.get("https://api.porto.example/v1/me", timeout=5)\nprint(r1.status_code, r2.status_code)',o:["200 401","200 200","401 401","Errore"],a:0,x:"Solo la sessione porta il token: requests.get no."},
{t:"mc",q:"Trova l'errore",c:'import os\ntoken = os.environ["PORTO_TOKEN"]\nprint("uso il token", token)',o:["Il token finisce sullo schermo e nei log","environ va scritto getenv","Manca requests","Non ci sono errori"],a:0,norun:1,x:"Mai stampare segreti: al massimo se è presente o no."},
{t:"or",q:"Metti in ordine: leggi il token con un messaggio chiaro se manca",w:["import os",'token = os.getenv("PORTO_TOKEN")',"if not token:",'    raise RuntimeError("variabile PORTO_TOKEN non impostata")','headers = {"Authorization": "Bearer " + token}'],x:"Si fallisce subito, con una spiegazione."},
{t:"mc",q:"Che cosa stampa?",c:'import os, requests\nBASE = "https://api.porto.example/v1"\ns = requests.Session()\ns.headers["Authorization"] = "Bearer " + os.environ["PORTO_TOKEN"]\nr = s.get(BASE + "/me", headers={"Authorization": "Bearer altro"}, timeout=5)\nprint(r.status_code)',o:["401","200","Errore","None"],a:0,x:"L'intestazione passata nella singola richiesta sostituisce quella della sessione."},
{t:"mc",q:"Che cosa stampa?",c:'import os, requests\ns = requests.Session()\ns.headers["Authorization"] = "Bearer " + os.environ["PORTO_TOKEN"]\nrows, page = [], 1\nwhile page is not None:\n    r = s.get("https://api.porto.example/v1/orders", params={"page": page}, timeout=10)\n    r.raise_for_status()\n    rows += r.json()["data"]\n    page = r.json()["next"]\nprint(sum(o["amount"] for o in rows if o["status"] == "paid"))',o:["135","335","100","Errore"],a:0,x:"40 + 60 + 35: un estrattore completo."},
{t:"mc",q:"In una pipeline nel cloud, dove conviene tenere il token?",o:["In un servizio di gestione dei segreti, letto all'avvio","In un notebook condiviso","In un file di testo nel repository","Nel nome della tabella"],a:0,x:"Per esempio un archivio di segreti come Key Vault."},
{t:"mc",q:"Il servizio risponde 401 anche se il token è giusto. Causa più probabile?",m:1,o:['Manca lo spazio dopo "Bearer"',"Il timeout è troppo basso","La pagina è sbagliata","Il JSON è annidato"],a:0,x:"\"Bearersegreto\" non è un'intestazione valida."}
]);
Q30.pyset=PORTO_MOCK;

PYFLOORS.push(Q26,Q27,Q28,Q29,Q30);
