// import
const { AppDataSource } = require("../config/typeorm.conf");
const { HttpError } = require("../lib/http.error");

// funzione che permette di eseguire dopo l'initialize
const repoSpettacoli = () => AppDataSource.getRepository("Spettacolo");

// formato di risposta richiesto dalla traccia
const formatta = (s) => ({
    id: s.id,
    titolo: s.titolo,
    relatore: s.relatore,
    pubblico: s.pubblico,
    posti: s.posti,
    posti_liberi: s.posti - s.prenotazioni.length
});

// tutti gli spettacoli
const tuttiSpettacoliService = async (filtri = {}) => {
    const spettacoli = await repoSpettacoli().find({
        where: filtri,
        order: { titolo: "ASC" },
        relations: { prenotazioni: true }
    });
    return spettacoli.map(formatta);
};

// spettacolo per id (null se non esiste)
const spettacoloByIDServices = async (id) => {
    const spettacolo = await repoSpettacoli().findOne({
        where: { id },
        relations: { prenotazioni: true }
    });
    return spettacolo ? formatta(spettacolo) : null;
};

const creaSpettacoloService = async (body) => {
    const esistente = await repoSpettacoli().findOneBy({ titolo: body.titolo });

    if (esistente) {
        throw new HttpError(409, "Titolo già esistente");
    };

    const salvato = await repoSpettacoli().save(repoSpettacoli().create(body));
    return formatta({ ...salvato, prenotazioni: [] });          //-> appena creato: 0 prenotazioni
};

const eliminaSpettacoloService = async (id) => {
    return repoSpettacoli().delete({ id });
};

// export
module.exports = {
    tuttiSpettacoliService,
    spettacoloByIDServices,
    creaSpettacoloService,
    eliminaSpettacoloService
}