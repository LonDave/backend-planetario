// import
const { AppDataSource } = require("../config/typeorm.conf")
const { HttpError } = require("../lib/http.error")

// funzione che permette di eseguire dopo l'initialize  
const repoSpettacoli = () => AppDataSource.getRepository("Spettacolo");
const repoUtenti = () => AppDataSource.getRepository("Utente");
const repoPrenotazioni = () => AppDataSource.getRepository("Prenotazione");

// funzione per creare prenotazione
const creaPrenotazioneService = async ({ utente_id, spettacolo_id }) => {
    const spettacoloFind = await repoSpettacoli().findOneBy({ id: spettacolo_id });

    if (!spettacoloFind) {
        throw new HttpError(400, "Spettacolo inesistente");
    };

    const utenteFind = await repoUtenti().findOneBy({ id: utente_id });

    if (!utenteFind) {
        throw new HttpError(404, "Utente inesistente");
    };

    const giaPrenotato = await repoPrenotazioni().countBy({
        utenti: { id: utenteFind.id },
        spettacoli: { id: spettacoloFind.id }
    });

    if (giaPrenotato > 0) {
        throw new HttpError(409, "Prenotazione già presente")
    }

    const postiOccupati = await repoPrenotazioni().countBy({
        spettacoli: { id: spettacoloFind.id }

    });
    if (postiOccupati >= spettacoloFind.posti) {
        throw new HttpError(409, "Posti esauriti");
    };
    
    const prenotazione = repoPrenotazioni().create({ utenti: utenteFind, spettacoli: spettacoloFind });
    const salvata = await repoPrenotazioni().save(prenotazione);

    return {
        id: salvata.id,
        utente_id: utenteFind.id,
        spettacolo_id: spettacoloFind.id
    };
};

// export
module.exports = { creaPrenotazioneService }