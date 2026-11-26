// import
const { Router } = require("express");
const { autentica, soloOperatore } = require("../middleware/auth.middleware");
const {
    tuttiSpettacoliController,
    spettacoloByIDController,
    creaSpettacoloController,
    delSpettacoloController
} = require("../controllers/spettacoli.controller");

// creazione router
const router = new Router();

// rotte
router.get("/", tuttiSpettacoliController);
router.get("/:id", spettacoloByIDController);
router.post("/", autentica, soloOperatore, creaSpettacoloController);
router.delete("/:id", autentica, soloOperatore, delSpettacoloController);

// export
module.exports = { routerSpettacoli: router }