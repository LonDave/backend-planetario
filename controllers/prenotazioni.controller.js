// import
const { z } = require("zod");
const { HttpError, erroreValidazione } = require("../lib/http.error");
const { creaPrenotazioneService } = require("../services/prenotazioni.service");

const prenotazioneSchema = z.object({
    spettacolo_id: z.number().int().positive()
}).strict();

// crea prenotazione
const creaPrenotazioneController = async (req, res) => {
    const risultato = z.safeParse(prenotazioneSchema, req.body);

    if (!risultato.success) {
        throw erroreValidazione(risultato.error);
    };

    const prenotazione = await creaPrenotazioneService({ utente_id: req.user.sub, spettacolo_id: risultato.data.spettacolo_id })
    res.status(201).json(prenotazione);
};

// export
module.exports = { creaPrenotazioneController }