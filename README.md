# BeachFlow 🌊

<p align="center">
  <img src="docs/images/beachflow_banner.png" alt="BeachFlow Banner" width="100%">
</p>

> **La tua giornata in spiaggia, tracciata in modo smart.** 
> BeachFlow è l'app definitiva per gli operatori balneari, bagnini e staff degli stabilimenti che vogliono gestire i propri turni, tenere traccia delle ore lavorate (e dei guadagni!) e timbrare il cartellino in un lampo con la tecnologia NFC. Tutto in tempo reale, reattivo e sincronizzato sul cloud.

---

## 🔥 Funzionalità Principali

### 🌅 1. Shoreline (La Dashboard)
La tua schermata principale. Da qui puoi avviare o mettere in pausa il tuo turno con un solo tocco. 
* **Meteo & GPS Real-time**: L'applicazione rileva automaticamente la tua posizione tramite geolocalizzazione per mostrarti la temperatura attuale, le condizioni meteo e la pressione atmosferica direttamente sulla tua spiaggia!
* **Shift Status**: Monitora se sei in servizio, in pausa o fuori turno.

### 📅 2. Gestione Intelligente dei Turni
Pianifica e adatta i tuoi orari settimanali in pochi secondi:
* Imposta l'orario standard di inizio e fine turno (es. turno estivo).
* Seleziona i tuoi giorni lavorativi attivi della settimana.
* Calcolo automatico della durata del turno per aiutarti a pianificare la giornata.

### 💰 3. Tracciamento Ore e Soldi (Stats & Logs)
Niente più foglietti di carta persi o calcoli a mente a fine mese!
* **Storico Mensile e Settimanale**: Visualizza un calendario chiaro con i tuoi turni effettivi.
* **Resoconto Finanziario**: Monitora le ore totali lavorate, i turni pagati e quelli ancora da saldare.
* **Analisi dei trend**: Tieni sempre sott'occhio quanto stai guadagnando mese per mese.

### ⚡ 4. Timbratura Smart NFC
Dimentica i vecchi badge. BeachFlow supporta la lettura e scrittura NFC nativa direttamente dal browser del tuo smartphone!
* **Associa un Braccialetto o Badge**: Registra i tuoi tag NFC (come braccialetti impermeabili o tessere).
* **Timbra al volo**: Avvicina il telefono al chip NFC per registrare l'inizio o la fine del turno istantaneamente.
* **Storico dei dispositivi**: Gestisci e associa più tag NFC al tuo profilo.

<p align="center">
  <img src="docs/images/nfc_wristband_scan.png" alt="NFC Smart Scan" width="80%">
</p>

### 📝 5. Diario di Bordo (Note, Foto e Audio)
Ogni giornata in spiaggia è diversa. Con il pannello dei dettagli giornalieri puoi:
* Salvare note testuali rapide su com'è andata la giornata.
* Allegare immagini (es. foto di eventi o segnalazioni).
* Registrare note vocali rapide per non perdere nessun dettaglio operativo.

---

## 🛠️ Stack Tecnologico
* **Frontend**: React + TypeScript + Vite per un'interfaccia ultra-veloce e fluida.
* **Stile**: CSS nativo moderno con animazioni curate tramite `motion/react`.
* **Database & Cloud**: Firebase (Auth e Firestore) per sincronizzare i dati istantaneamente su qualsiasi dispositivo.
* **Hardware Integration**: Web NFC API (`NDEFReader`) per la scansione dei tag direttamente dal browser.
* **Weather API**: Integrazione geolocalizzata per aggiornamenti meteo in tempo reale.

---

## 🚀 Come Iniziare

### Prerequisiti
Assicurati di avere installato [Node.js](https://nodejs.org/).

### Setup Locale
1. Clona la repository o scarica i file.
2. Installa le dipendenze:
   ```bash
   npm install
   ```
3. Configura le variabili d'ambiente creando un file `.env.local` e inserendo le tue chiavi Firebase e API:
   ```env
   # Esempio
   VITE_FIREBASE_API_KEY=tua_api_key
   VITE_FIREBASE_AUTH_DOMAIN=tuo_auth_domain
   VITE_FIREBASE_PROJECT_ID=tuo_project_id
   VITE_FIREBASE_STORAGE_BUCKET=tuo_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=tuo_sender_id
   VITE_FIREBASE_APP_ID=tuo_app_id
   ```
4. Avvia l'applicazione in modalità sviluppo:
   ```bash
   npm run dev
   ```
5. Apri l'indirizzo mostrato nel terminale (solitamente `http://localhost:5173`) sul tuo browser!

---
*Sviluppato con 🌊 e ☀️ per rendere il lavoro in spiaggia più semplice ed efficiente.*