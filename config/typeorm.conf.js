// import
const { DataSource } = require("typeorm");
const path = require("node:path");

// creazione datasoruce per il db
const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: path.join(__dirname, "..", "db", "planetario.sql"),       //-> percorso assoluto
    entities: [
        path.join(__dirname, "..", "models", "*.js")                    //-> percorso assoluto prende tutti i js
    ],
    synchronize: true,
    logging: ["error"]
});

// export
module.exports = { AppDataSource }