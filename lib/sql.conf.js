// import
const { readFileSync } = require("node:fs");
const path = require("node:path");

// percorso del seed
const SEED = path.join(__dirname, "..", "seeds", "seme.sql");

async function PopolaDatabase(dataSource) {
    await dataSource.transaction(async (manager) => {
        const spettacoli = await manager.count("Spettacolo");
        const utenti = await manager.count("Utente");
        const prenotazioni = await manager.count("Prenotazione");

        if (spettacoli !== 0 || utenti !== 0 || prenotazioni !== 0) {
            return console.log("Database già popolato");
        }

        const sql = readFileSync(SEED, "utf-8");

        const istruzioni = sql
            .split(";")
            .map((istruzione) => istruzione.trim())
            .filter(Boolean);

        for (const istruzione of istruzioni) {
            await manager.query(istruzione);
        }
    });
}

// export 
module.exports = { PopolaDatabase }