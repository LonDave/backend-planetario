const express = require("express");
const cors = require("cors");
const dotEnv = require("dotenv");
const { join } = require("node:path");
const { AppDataSource } = require("./config/typeorm.conf");
const { PopolaDatabase } = require("./lib/sql.conf");
const { routerPagina } = require("./routes/pagina.routes");
const { routerSpettacoli } = require("./routes/spettacoli.routes");
const { routerPrenotazioni } = require("./routes/prenotazioni.routes");
const { httpErrorMiddleware } = require(".//middleware/centralError.middleware");

// conf variabili ambiente
dotEnv.config({
    path: join(__dirname, ".env")
});

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.disable("x-powered-by");
app.set("view engine", "ejs");
app.set("views", join(__dirname, "views"));


AppDataSource.initialize()
    .then(async () => {
        await PopolaDatabase(AppDataSource);                //-> funzione per popolare il db

        // CORS solo da questa origine
        app.use(cors({ origin: ["http://localhost:5500"] }));

        // serve /stile.css 
        app.use(express.static(join(__dirname, "public")));

        // middleware per leggere il body
        app.use(express.json())

        // montaggio rotte
        app.use("/", routerPagina)                      //-> rotta pubblica
        app.use("/api/spettacoli", routerSpettacoli);
        app.use("/api/prenotazioni", routerPrenotazioni);

        app.use("/api", (req, res) => {
            res.status(404).json({ errore: "Risorsa non trovata" });
        });

        // gestore centrale degli errori
        app.use(httpErrorMiddleware);

        app.listen(PORT, () => {
            console.log(`Server live on port: ${PORT}`);
        })
    })
    .catch(err => {
        console.log(err);
        process.exit(1)
    })