# Spotify Clone - PROGETTO SETTIMANA 11 - Mattia Pirrò

Quest'app è un clone di Spotify realizzato in React e Redux che permette di cercare brani, album e artisti, ascoltarne l'anteprima di 30 secondi e salvare i brani preferiti. La Home propone brani, album e artisti in base ai generi che si ascoltano di più.

I dati musicali arrivano dalle API di Deezer (tramite il proxy di Strive School), la biografia degli artisti da TheAudioDB.

## Funzionalità principali

- Ricerca di brani, album e artisti dalla barra di ricerca nella navbar, sempre visibile.
- Ordinamento dei risultati per rilevanza, titolo o durata.
- Home con gli ascoltati di recente, i preferiti e i suggerimenti per i 2 generi più ascoltati.
- Caroselli dinamici che mostrano 2, 3, 4 o 6 card in base alla larghezza dello schermo.
- Pagina album con tracklist e pagina artista con brani popolari, album consigliati e biografia.
- Player completo: play/pausa, brano precedente e successivo, riproduzione casuale, ripeti a 3 stati, barra del tempo e volume.
- Il brano in riproduzione resta evidenziato in verde in tutta l'app.
- Preferiti, ascoltati di recente e stato del player salvati in localStorage, che restano anche dopo aver chiuso il browser.
- Pagina 404 per indirizzi inesistenti e ricerche senza risultati.
- Layout responsive, utilizzabile da desktop, tablet e smartphone.

## Pagine e routing

Il routing è gestito con React Router in `App.jsx`. Tutte le pagine sono dentro `Layout`, che contiene sidebar, navbar e player: cambiando pagina cambia solo il contenuto centrale, mentre la musica continua a suonare.

| Percorso | Componente | Cosa mostra |
| --- | --- | --- |
| `/` | `Home` | Ascoltati di recente, preferiti e righe consigliate |
| `/search?q=...` | `Search` | Risultati della ricerca: brani, album e artisti |
| `/preferiti` | `Favourites` | Tutti i brani preferiti |
| `/album/:id` | `AlbumDetails` | Dettaglio dell'album con la tracklist |
| `/artista/:id` | `ArtistDetails` | Dettaglio dell'artista |
| `*` | `NotFound` | Pagina 404 |

Le pagine album e artista usano l'id restituito da Deezer, così ogni album e ogni artista ha un proprio indirizzo, che si può ricaricare o condividere.

## Sezioni dell'app

### Sidebar

In alto il logo di Spotify, che riporta alla Home. Sotto i link Home e Preferiti, con un badge verde che indica quanti brani ci sono tra i preferiti.

La freccia accanto a Preferiti apre e chiude la lista degli ultimi 12 brani salvati: cliccando un brano parte la riproduzione, cliccando il cuore lo si toglie dai preferiti. Passando sopra un brano compare un'etichetta verde con titolo e artista completi, utile quando il nome è troppo lungo.

In fondo i bottoni Sign Up e Login, solo estetici.

Sotto i 936px la sidebar si nasconde e si apre dal bottone ☰ nella navbar, come menu laterale.

### Navbar

Le frecce Indietro e Avanti per muoversi nella cronologia e la barra di ricerca. La ricerca parte premendo Invio; con il campo vuoto si torna alla Home.

### Home

- **Ascoltati di recente**: gli ultimi 12 brani ascoltati, il più recente per primo.
- **I tuoi preferiti**: gli ultimi 12 brani salvati.
- **Brani, Album e Artisti** per i 2 generi più ascoltati. Il genere di ogni brano ascoltato viene ricavato dal suo album; se non c'è ancora nessun ascolto si usano Pop e Rock.

Ogni riga è un carosello con 2 bottoni per scorrere avanti e indietro.

### Cerca

Mostra fino a 12 brani, 12 album e 12 artisti trovati. I bottoni Rilevanza, Titolo e Durata ordinano i risultati: per ordinare gli album per durata l'app scarica la durata di ogni album solo quando serve. Se la ricerca non dà risultati compare la pagina 404.

### Preferiti

Titolo con una freccia per aprire e chiudere la lista, numero di brani e durata totale. I bottoni per riprodurre tutto, riprodurre in ordine casuale e svuotare i preferiti. La lista mostra copertina, titolo, artista e durata, con il brano salvato per ultimo in cima.

### Album

Copertina, titolo, artista, anno, numero di brani e durata totale. I bottoni play e shuffle, poi la tracklist completa: cliccando un brano parte la riproduzione dell'album da quel punto.

### Artista

- Foto, nome, genere e numero di ascoltatori, con i bottoni play e shuffle.
- **Brani popolari**: i 10 brani più ascoltati.
- **Album consigliati**: carosello con i 12 album più famosi dell'artista.
- **Scopri di più**: la biografia da TheAudioDB, in italiano quando disponibile, che si apre e chiude con una freccia.

### Player

Fisso in basso, sempre visibile:

- copertina, titolo e artista del brano, con il link alla pagina dell'artista;
- riproduzione casuale, brano precedente, play/pausa, brano successivo e ripeti (spento, tutta la lista, solo il brano);
- barra del tempo trascinabile, con il tempo trascorso e quello rimanente;
- volume con l'icona che cambia in base al livello e il muto.

Sugli schermi stretti il player passa a una versione compatta su una riga, con il volume in un piccolo menu verticale.

Le anteprime di Deezer scadono dopo circa 15 minuti: se il link è scaduto il player ne chiede uno nuovo prima di riprodurlo. Se un brano non ha anteprima, compare "Anteprima non disponibile" e si passa al successivo.

### Not Found

Illustrazione "404" verde, mostrata per gli indirizzi che non esistono e per le ricerche senza risultati.

## Gestione dello stato

Lo stato è gestito con Redux Toolkit in `src/redux/`:

| Slice | Cosa contiene |
| --- | --- |
| `favouritesSlice` | Brani preferiti, con i selettori per numero e durata totale |
| `searchSlice` | Risultati della ricerca e durate degli album |
| `homeSlice` | Brani dei generi mostrati in Home |
| `playerSlice` | Coda, brano attuale, play/pausa, ripeti, shuffle e volume |
| `recentSlice` | Ultimi 12 brani ascoltati con il loro genere |
| `queryApi` | Chiamate con RTK Query per album, artista, brani popolari, album dell'artista e biografia |

Lo store salva preferiti, ascoltati di recente e player in localStorage a ogni modifica e li ricarica all'avvio. Il player riparte sempre in pausa.

## Struttura del progetto

```text
src/
├── api/
│   ├── config.js            # URL delle API e controllo delle risposte
│   └── helpers.js           # funzioni di supporto: album, artisti, generi, ordinamento, durate
├── assets/                  # logo di Spotify e illustrazione 404
├── components/
│   ├── Album.jsx            # card dell'album
│   ├── Alert.jsx            # messaggio di errore
│   ├── Artist.jsx           # card dell'artista
│   ├── CarouselRow.jsx      # carosello dinamico di brani, album o artisti
│   ├── FavouriteButton.jsx  # cuore per aggiungere o togliere dai preferiti
│   ├── Layout.jsx           # sidebar, navbar, contenuto e player
│   ├── Navbar.jsx           # frecce, ricerca e menu laterale
│   ├── Player.jsx           # player audio
│   ├── SearchBar.jsx        # barra di ricerca
│   ├── Sidebar.jsx          # sidebar fissa
│   ├── SidebarContent.jsx   # logo, link e lista dei preferiti
│   ├── Spinner.jsx          # caricamento
│   ├── Track.jsx            # card del brano
│   └── TrackRow.jsx         # riga del brano nelle liste
├── pages/
│   ├── AlbumDetails.jsx     # dettaglio album
│   ├── ArtistDetails.jsx    # dettaglio artista
│   ├── Favourites.jsx       # brani preferiti
│   ├── Home.jsx             # pagina iniziale
│   ├── NotFound.jsx         # pagina 404
│   └── Search.jsx           # risultati della ricerca
├── redux/
│   ├── favouritesSlice.js   # preferiti
│   ├── homeSlice.js         # generi della Home
│   ├── playerSlice.js       # stato del player
│   ├── queryApi.js          # chiamate RTK Query
│   ├── recentSlice.js       # ascoltati di recente
│   ├── searchSlice.js       # ricerca
│   └── store.js             # store e salvataggio in localStorage
├── App.jsx                  # routing
├── index.css                # stili personalizzati (colori, hover, player, responsive)
└── main.jsx                 # punto di ingresso
```

## Tecnologie

- React
- Vite
- React Router
- Redux Toolkit e React Redux
- RTK Query
- Bootstrap e React Bootstrap
- React Bootstrap Icons
- Deezer API
- TheAudioDB
