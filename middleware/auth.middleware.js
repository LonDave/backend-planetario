// import
const jwt = require("jsonwebtoken");
const { HttpError } = require("../lib/http.error");

// verifica il token JWT e salva il payload
const autentica = (req, res, next) => {
    const header = req.headers.authorization;
    
    if (!header || !header.startsWith("Bearer ")) {
        throw new HttpError(401, "Token mancante");
    };

    const token = header.slice(7);              //-> toglie Bearer

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    } catch {
        throw new HttpError(401, "Token non valido o scaduto");
    };
    next();
};

// consente l'accesso solo agli operatori
const soloOperatore = (req, res, next) => {
    if (req.user.ruolo !== "operatore") {
        throw new HttpError(403, "Accesso riservato agli operatori");
    }
    next();
};

// export
module.exports = { autentica, soloOperatore }