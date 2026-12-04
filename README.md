# Corsa alla Spada e Palio in 3D

Un'esperienza interattiva che ricostruisce in 3D il percorso della Corsa alla Spada e Palio di Camerino. L'idea è aiutare chi non conosce Camerino a capire com'è la corsa, seguirne il percorso e avvicinarsi alle emozioni della festa. La ricostruzione vuole anche coinvolgere i ragazzi attraverso un'esperienza da esplorare, non solo da leggere.

La scena è una ricostruzione visiva e didattica, non una riproduzione storica esatta. Il percorso e le informazioni sono accompagnati dalle fonti; i modelli 3D sono illustrativi e possono differire dagli edifici reali.

## Avvio in locale

Servono Python 3 e un browser con supporto WebGL. Non occorrono installazioni di pacchetti o una procedura di build. Avvia un server HTTP dalla cartella del progetto:

```powershell
py -m http.server 3005
```

Apri <http://localhost:3005/>. In alternativa, apri direttamente <http://localhost:3005/walk.html>. Per fermare il server, premi `Ctrl+C` nel terminale.

È necessario servirlo via HTTP, non aprire `walk.html` direttamente come file, perché la pagina usa JavaScript modules.

## Tecnologie

- HTML, CSS e JavaScript con ES modules.
- Three.js 0.160.0, GLTFLoader e Meshopt per la scena 3D e i modelli GLB.
- Leaflet 1.9.4 per la mappa del percorso.
- JSON statico per il tracciato, le tappe, i banner e le relative informazioni.
- Audio, immagini, video e modelli locali inclusi nel progetto.
- Python 3 `http.server` solo per servire i file in locale.

## Connessioni esterne

Per visualizzare la pagina serve una connessione internet: Three.js e Leaflet vengono scaricati dalle CDN jsDelivr e cdnjs; i caratteri da Google Fonts; le immagini della mappa dai server standard di OpenStreetMap. I video di YouTube si caricano solo quando vengono aperti.

Il chatbot è disattivato. Questa versione non include chiavi API e la pagina della Corsa non invia richieste a Supabase.

## File principali

- `walk.html`: esperienza interattiva.
- `data/walk.json`: percorso, tappe, informazioni e contenuti dei banner.
- `models/`, `img/`, `audio/`, `video/`: asset usati dalla scena.
- `assets/css/site.css`: stili condivisi.
- `assets/js/walk-core.js` e `assets/js/fx.js`: componenti e interazioni dell'interfaccia.

Fonti e crediti per testi, immagini, video, mappa e modelli sono riportati nella pagina.
