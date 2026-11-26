// import
const { Router } = require("express");
const { autentica } = require("../middleware/auth.middleware");
const { creaPrenotazioneController } = require("../controllers/prenotazioni.controller");

// creazione router
const router = new Router();

// rotte
router.post("/", autentica, creaPrenotazioneController);

// export
module.exports = { routerPrenotazioni: router }
