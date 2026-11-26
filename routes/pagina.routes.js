// import
const { Router } = require("express");
const { tuttiSpettacoliService } = require("../services/spettacoli.services");

// creazione router
const router = new Router();

// pagina del programma
router.get("/", async (req, res) => {
    const spettacoli = await tuttiSpettacoliService();         //-> già ordinati per titolo
    res.render("programma", { spettacoli });
});

// export
module.exports = { routerPagina: router }