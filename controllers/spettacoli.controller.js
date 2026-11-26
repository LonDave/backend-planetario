// import 
const { z } = require("zod");
const { HttpError, erroreValidazione } = require("../lib/http.error");
const { schemaByID } = require("../lib/schemaById.filter");
const {
    tuttiSpettacoliService,
    spettacoloByIDServices,
    creaSpettacoloService,
    eliminaSpettacoloService
} = require("../services/spettacoli.services");

const PUBBLICO = ["bambini", "famiglie", "esperti"];

// body del post, tutti i campi obbligatori
const spettacoliSchema = z.object({
    titolo: z.string().min(1, "Inserire un titolo").max(60, "Massimo 60 caratteri"),
    relatore: z.string().min(1, "Inserire un relatore").max(60, "Massimo 60 caratteri"),
    pubblico: z.enum(PUBBLICO, "Pubblico non valido"),
    posti: z.number().int("I posti devono essere un intero").min(1, "Minimo uno").max(80, "Massimo 80")
}).strict();

// query della lista: solo il filtro pubblico, facoltativo
const filtroSchema = z.object({
    pubblico: z.enum(PUBBLICO, "Pubblico non valido").optional()
});

// prende tutti gli spettacoli
const tuttiSpettacoliController = async (req, res) => {
    const risultato = z.safeParse(filtroSchema, req.query);

    if (!risultato.success) {
        throw erroreValidazione(risultato.error);
    };

    const spettacoli = await tuttiSpettacoliService(risultato.data);
    res.status(200).json(spettacoli)
};

// prende lo spettacolo per ID
const spettacoloByIDController = async (req, res) => {
    const risultato = z.safeParse(schemaByID, req.params);

    if (!risultato.success) {
        throw erroreValidazione(risultato.error);
    };

    const spettacolo = await spettacoloByIDServices(risultato.data.id);

    if (!spettacolo) {
        throw new HttpError(404, "Spettacolo non trovato");
    };

    res.status(200).json(spettacolo);
};

// crea lo spettacolo
const creaSpettacoloController = async (req, res) => {
    const risultato = z.safeParse(spettacoliSchema, req.body);

    if (!risultato.success) {
        throw erroreValidazione(risultato.error);
    };

    const spettacolo = await creaSpettacoloService(risultato.data);
    res.status(201).json(spettacolo);
};

const delSpettacoloController = async (req, res) => {
    const risultato = z.safeParse(schemaByID, req.params);

    if (!risultato.success) {
        throw erroreValidazione(risultato.error);
    };

    const spettacolo = await spettacoloByIDServices(risultato.data.id);

    if (!spettacolo) {
        throw new HttpError(404, "Spettacolo non esistente");
    };

    await eliminaSpettacoloService(risultato.data.id);
    res.sendStatus(204);
};

// export
module.exports = {
    tuttiSpettacoliController,
    spettacoloByIDController,
    creaSpettacoloController,
    delSpettacoloController
}