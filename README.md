# Verifica — Planetario Orione

Il Planetario Orione vuole un piccolo backend: un'**API REST** per gli spettacoli e le prenotazioni, protetta con i **token JWT**, e una **pagina web** pubblica con il programma. Il vostro progetto verrà provato con dei **test automatici**: rispettate **alla lettera** percorsi, nomi dei campi, status code e testi indicati qui sotto.

---

## 1. Requisiti tecnici

- Node.js con **Express 5**.
- Database **SQLite**: `node:sqlite`, `better-sqlite3` o TypeORM, a scelta.
- Token con **jsonwebtoken**.
- Validazione dell'input con **zod**.
- Pagina con **EJS**, file statici dalla cartella `public/`.
- Configurazione dalle variabili d'ambiente `PORT` (predefinita **3000**) e `JWT_SECRET`. Nel progetto mettete un file `.env.example`:

  ```env
  PORT=3000
  JWT_SECRET=orione-segreto-di-prova-2026
  ```

- `npm install` **e poi** `npm start` **devono bastare** per avviare il server (`start` con `node`, non con nodemon).
- **All'avvio il database si crea da solo** se non esiste: tabelle e dati di esempio del file `seme.sql` (allegato) quando le tabelle sono vuote. Prima della correzione il file del database verrà cancellato.
- Organizzate il codice a livelli, come la Biblioteca: `routes/`, `repositories/` (o `services/`), `middleware/`, `views/`.

---

## 2. I dati

| Tabella | Colonne |
|---|---|
| `spettacoli` | `id` (intero, chiave primaria), `titolo` (testo, **unico**), `relatore` (testo), `pubblico` (`bambini`, `famiglie` o `esperti`), `posti` (intero da 1 a 80) |
| `utenti` | `id`, `nome`, `email` (**unica**), `ruolo` (`visitatore` o `operatore`) |
| `prenotazioni` | `id`, `utente_id` → `utenti`, `spettacolo_id` → `spettacoli`; la coppia (`utente_id`, `spettacolo_id`) è **unica** |

I **posti liberi** di uno spettacolo sono `posti` meno il numero delle sue prenotazioni.

Gli utenti sono solo quelli di `seme.sql`: non ci sono registrazione e login. Chi chiama l'API si presenta con un **token JWT** firmato con `JWT_SECRET` (algoritmo HS256), che nel payload ha `sub` (l'id dell'utente) e `ruolo`, per esempio `{ "sub": 1, "ruolo": "visitatore" }`. Per le vostre prove usate i token del file `token.txt` (allegato):

| Utente | `sub` | `ruolo` |
|---|---|---|
| Sofia Ricci | 1 | `visitatore` |
| Luca Esposito | 2 | `visitatore` |
| Biglietteria | 5 | `operatore` |

---

## 3. L'API

**Uno spettacolo** si restituisce sempre così:

```json
{ "id": 1, "titolo": "Viaggio sulla Luna", "relatore": "Elisa Marchi", "pubblico": "famiglie", "posti": 20, "posti_liberi": 18 }
```

**Gli errori** sono sempre JSON con il campo `errore`. Per i dati non validi (400) c'è anche `dettagli`, con un elemento per ogni campo sbagliato (`campo` è il nome del campo):

```json
{ "errore": "Dati non validi", "dettagli": [{ "campo": "posti", "messaggio": "..." }] }
```

| Richiesta | Accesso | Risposta |
|---|---|---|
| `GET /api/spettacoli` | | 200 un array con gli spettacoli |
| `GET /api/spettacoli/:id` | | 200 lo spettacolo |
| `POST /api/spettacoli` | operatore | 201 lo spettacolo creato |
| `DELETE /api/spettacoli/:id` | operatore | 204 |
| `POST /api/prenotazioni` | token | 201 `{ id, utente_id, spettacolo_id }` |

### `GET /api/spettacoli` e `GET /api/spettacoli/:id`

- L'elenco è un array con tutti gli spettacoli **ordinati per titolo**.
- Con `?pubblico=bambini` (o `famiglie`, `esperti`) solo gli spettacoli per quel pubblico. Un valore diverso → **400**.
- Spettacolo inesistente → **404**. `id` che non è un intero positivo (es. `/api/spettacoli/abc`) → **400**.

### `POST /api/spettacoli` e `DELETE /api/spettacoli/:id` (solo operatori)

- Body: `titolo` (da 1 a 60 caratteri), `relatore` (da 1 a 60), `pubblico`, `posti` (intero da 1 a 80), tutti obbligatori.
- Campi non previsti (es. `"id": 99`) → **400**. Titolo già usato da un altro spettacolo → **409**.
- `DELETE`: **204**; spettacolo inesistente → **404**.

### `POST /api/prenotazioni` (serve un token)

- Body: solo `spettacolo_id` (intero positivo). Chi prenota è l'utente del **token**: non arriva dal body.
- Spettacolo inesistente → **400**.
- L'utente ha già prenotato quello spettacolo → **409**. Lo spettacolo non ha posti liberi → **409**.

---

## 4. Sicurezza

1. **Token.** Le richieste con *token* o *operatore* nella tabella richiedono l'header `Authorization: Bearer <token>`. Senza header, con un token malformato, scaduto o firmato con un altro segreto → **401** `{ errore }`. Il segreto si legge dalla configurazione, non si scrive nel codice.
2. **Ruoli.** Le richieste con *operatore* fatte con il token di un visitatore → **403** `{ errore }`.
3. **CORS.** L'API accetta richieste dal browser solo dal frontend `http://localhost:5500` (pacchetto `cors`).
4. **Niente `X-Powered-By`** (`app.disable('x-powered-by')`).
5. **Errori.** Un gestore centralizzato: le risposte non contengono mai stack trace. JSON malformato nel body → **400** `{ errore }` in JSON. Rotte `/api/...` inesistenti → **404** `{ errore }` in JSON.
6. **Validazione con zod** di body, `:id` e `pubblico`; **query parametrizzate**; nella pagina EJS i dati si stampano con `<%= %>`.

---

## 5. La pagina web (EJS)

- `GET /`: titolo "Il programma" e una tabella con **tutti** gli spettacoli ordinati per titolo: titolo, relatore, pubblico e posti liberi, oppure il testo `esaurito` quando non ce ne sono.
- Un foglio di stile `public/stile.css`, servito all'indirizzo `/stile.css` e collegato nella pagina.

---

## 6. Consegna

- Uno zip della cartella del progetto chiamato `cognome-nome.zip`, **senza** `node_modules` e senza il file del database.
- Dentro: `package.json` (con le dipendenze e lo script `start`), `.env.example` e tutto il codice.
- Prima di consegnare, provate: estraete lo zip in una cartella nuova, `npm install`, `npm start`.

> **Consiglio:** procedete in quest'ordine. Prima il server che parte con il database, poi gli spettacoli in lettura, poi il middleware del token e gli spettacoli in scrittura, poi le prenotazioni e infine la pagina. Provate ogni rotta mentre la scrivete (Bruno, REST Client o curl): un server che non parte non si può provare.

---

## Allegato: `seme.sql`

```sql
INSERT INTO spettacoli (id, titolo, relatore, pubblico, posti) VALUES
  (1, 'Viaggio sulla Luna',   'Elisa Marchi',  'famiglie', 20),
  (2, 'Buchi neri',           'Tommaso Greco', 'esperti',  15),
  (3, 'Il cielo dei bambini', 'Laura Fontana', 'bambini',   3),
  (4, 'Le stelle di Orione',  'Marco Serra',   'famiglie', 25),
  (5, 'Aurore boreali',       'Giada Rinaldi', 'esperti',  10);

INSERT INTO utenti (id, nome, email, ruolo) VALUES
  (1, 'Sofia Ricci',   'sofia.ricci@example.com',     'visitatore'),
  (2, 'Luca Esposito', 'luca.esposito@example.com',   'visitatore'),
  (3, 'Marta Gallo',   'marta.gallo@example.com',     'visitatore'),
  (4, 'Andrea Costa',  'andrea.costa@example.com',    'visitatore'),
  (5, 'Biglietteria',  'biglietteria@orione.example', 'operatore');

INSERT INTO prenotazioni (id, utente_id, spettacolo_id) VALUES
  (1, 1, 1), (2, 2, 1),
  (3, 2, 3), (4, 3, 3), (5, 4, 3),
  (6, 3, 2),
  (7, 1, 5);
```
