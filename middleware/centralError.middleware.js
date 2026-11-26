// import
const { HttpError } = require("../lib/http.error");

// middleware personalizzato per il catch all degli errori nel server.js
const httpErrorMiddleware = (err, req, res, next) => {

    if (err instanceof HttpError) {
        const corpo = { errore: err.message }

        if (err.dettagli) corpo.dettagli = err.dettagli;
        return res.status(err.statusCode).json(corpo);
    };

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ errore: "JSON non valido" });
    };

    console.log(err);
    res.status(500).json({ errore: "Errore interno del server" });
};

// export
module.exports = {
    httpErrorMiddleware
}