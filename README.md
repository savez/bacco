# Bacco

<p align="center">
  <img src="docs/banner.png" alt="Bacco — il tuo registro di vini e birre, offline e privato" width="100%" />
</p>

**Italiano** · [English](README.en.md)

[![CI](https://github.com/savez/bacco/actions/workflows/ci.yml/badge.svg)](https://github.com/savez/bacco/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/savez/bacco?label=release)](https://github.com/savez/bacco/releases)
[![App](https://img.shields.io/website?url=https%3A%2F%2Fbacco-8in8.onrender.com&label=app&up_message=online&down_message=offline)](https://bacco-8in8.onrender.com)
[![Sito](https://img.shields.io/badge/sito-bacco.smzstudio.it-C9607F)](https://bacco.smzstudio.it/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3-42b883)](https://vuejs.org/)
[![PWA](https://img.shields.io/badge/PWA-installabile-5A0FC8)](https://web.dev/progressive-web-apps/)

**Bacco** è una PWA per tenere il registro personale dei vini e delle birre che bevi:
foto, punteggio, analisi organolettica, abbinamento, luogo e ricordi. Funziona offline e
**i tuoi dati restano sul tuo telefono**: niente account, niente server, niente tracciamento.

🌐 **Sito del progetto**: <https://bacco.smzstudio.it/>

🍷 **App**: <https://bacco-8in8.onrender.com>

<p align="center">
  <img src="docs/screenshots/registro-dark.png" alt="Registro delle bottiglie, tema scuro" width="24%" />
  <img src="docs/screenshots/dettaglio-dark.png" alt="Dettaglio di una bottiglia" width="24%" />
  <img src="docs/screenshots/condividi-dark.png" alt="Card da condividere" width="24%" />
  <img src="docs/screenshots/registro-light.png" alt="Registro delle bottiglie, tema chiaro" width="24%" />
</p>

## Cosa fa

- 🍾 **Registra una bottiglia in due passi**: *Cos'è* (foto, tipo, nome…) e poi *Cantina o
  assaggio*, con un contatore delle bottiglie che metti in cantina.
- 📷 **Foto** scattate dall'app o scelte dalla galleria.
- 🍇 **Scheda completa**: sottocategoria (Rosso, Bianco, IPA, Stout…), denominazione
  (DOCG, DOC, IGT, IGP), annata, gradazione, analisi organolettica, abbinamento, note.
- 🍷 **Vitigno** del vino: si sceglie da un elenco di vitigni comuni (a bacca nera e bianca) o,
  con *Altro…*, si scrive a mano; compare nell'elenco e si trova con la ricerca.
- ✏️ **Elenchi personalizzabili**: ciò che scrivi con *Altro…* (vitigno, tipologia, denominazione,
  aromi, abbinamenti) resta nel menu per le prossime bottiglie. In **Impostazioni → Elenchi**
  aggiungi, rinomini ed elimini le tue voci; quelle predefinite restano fisse.
- 🏷️ **Contrassegno di Stato**: il codice della fascetta dei vini DOC e DOCG
  (es. ADK007842971), da verificare con l'app ufficiale *Trust your wine* del Poligrafico.
- ⭐ **Punteggio da 1 a 5** con le bottiglie al posto delle stelle e una descrizione per ogni livello.
- 🗂️ **Registro** con ricerca e filtri per tipo, anno e mese.
- 🍷 **Cantina personale**: Diario, Cantina e Wishlist sono tre schede della Home, ognuna con il
  suo numero; nella Cantina ogni bottiglia ha il suo pulsante **Stappa**, e al primo stappo
  Bacco ti chiede com'è. Registro movimenti (entrate, uscite, rettifiche) e "Correggi quantità".
- 📝 **Wishlist** dei vini e delle birre da provare: nome, produttore, annata, chi te l'ha
  consigliato e il link alla scheda tecnica. Quando lo assaggi, **L'ho provato** apre la
  registrazione già compilata e lo toglie dalla lista.
- 🏷️ **Note organolettiche**: aromi diversi per vino e birra e abbinamenti, scelti da un menu che
  aggiunge una voce alla volta (con *Altro…* per le voci nuove), più il testo libero; la ricerca
  trova anche "tannico" o "pizza".
- 🗺️ **Mappa** dei luoghi dove hai bevuto (solo se acconsenti alla posizione).
- 📤 **Card da condividere** sui social, in stile "ho bevuto".
- 💾 **Backup** in JSON (con le foto) e export CSV per i fogli di calcolo, con promemoria ogni 30 giorni.
- 📱 **Installabile** sulla schermata Home e utilizzabile offline.
- 🌗 **Tema chiaro e scuro**, accessibile (WCAG AA), pensato prima di tutto per il telefono.

<p align="center">
  <img src="docs/screenshots/cantina-dark.png" alt="Filtro In cantina con bottiglie da assaggiare" width="32%" />
  <img src="docs/screenshots/assaggio-dark.png" alt="Assaggio con punteggio e chip degli aromi" width="32%" />
  <img src="docs/screenshots/movimenti-dark.png" alt="Scheda con la cantina e il registro movimenti" width="32%" />
</p>

## Privacy

- Nessun login e nessun server: tutto vive nell'IndexedDB del browser.
- Nessun dato del registro esce dal dispositivo, se non con un backup o una condivisione fatti da te.
- Le uniche richieste di rete sono in sola lettura verso servizi pubblici:
  le tessere di OpenStreetMap per la mappa
  (che riceve solo il codice).
- Fotocamera e posizione vengono chieste solo quando le usi, mai all'avvio.

Dettagli in [SECURITY.md](SECURITY.md).

## Installazione come app

- **Android / Chrome**: menu ⋮ → *Installa app*
- **iPhone / Safari**: Condividi → *Aggiungi alla schermata Home*
- **Desktop**: icona di installazione nella barra degli indirizzi

L'app controlla da sola se c'è una nuova versione; in **Impostazioni → Versione** puoi
cercarla e installarla subito con *Cerca aggiornamenti*.

## Sviluppo

Serve solo **Docker** (con `docker compose`): Node 24 gira nei container.

```bash
git clone https://github.com/savez/bacco.git
cd bacco
docker compose up dev            # http://localhost:5173
```

| Comando                                   | Cosa fa                                                |
| ----------------------------------------- | ------------------------------------------------------ |
| `docker compose up dev`                   | Server di sviluppo con ricaricamento automatico        |
| `docker compose exec dev npm run lint`    | ESLint                                                 |
| `docker compose exec dev npm test`        | Test Vitest                                            |
| `docker compose exec dev npm run build`   | Build di produzione in `dist/`                         |
| `docker compose up --build web`           | PWA di produzione con nginx su :8080 (HTTP) e :8443 (HTTPS) |

Per provarla dal telefono in rete locale (HTTPS con certificato `mkcert`) vedi
[CONTRIBUTING.md](CONTRIBUTING.md#provare-dal-telefono).

**Stack**: Vue 3, Vue Router, Tailwind CSS 4, Dexie (IndexedDB), vite-plugin-pwa (Workbox),
Leaflet, Vitest.

## Deploy

La PWA è un sito statico pubblicato su [Render](https://render.com) dal
[blueprint](render.yaml): ogni push su `main` la aggiorna. Le release sono generate da
[release-please](https://github.com/googleapis/release-please) a partire dai
[Conventional Commits](https://www.conventionalcommits.org/it/).

## Contribuire

Leggi [CONTRIBUTING.md](CONTRIBUTING.md). Bug e idee →
[issue](https://github.com/savez/bacco/issues/new/choose); vulnerabilità →
[segnalazione privata](https://github.com/savez/bacco/security/advisories/new).

## Sostieni il progetto

Se Bacco ti piace, [offrimi una birra o un vino](https://buymeacoffee.com/goeokwihgz) 🍺🍷

## Licenza

[MIT](LICENSE) © Saverio Menin.
mappe © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
