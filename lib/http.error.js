
// classe di errore che estende la classe Error
class HttpError extends Error {
    constructor(status, message, dettagli) {
        super(message)
        this.name = "HttpError";
        this.statusCode = status;
        this.dettagli = dettagli;
    }
}

// trasforma errore di zod in 400 con i dettagli
const erroreValidazione = (zodError) => new HttpError(
    400,
    "Dati non validi",
    zodError.issues.map((i) => ({
        campo: i.path.length ? i.path.join(".") : (i.keys ?? []).join(", "),
        messaggio: i.message
    }))
);

// export
module.exports = { HttpError, erroreValidazione }