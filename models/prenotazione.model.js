// import
const { EntitySchema } = require("typeorm");

// schema prenotazioni
const PrenotazioneSchema = new EntitySchema({
    name: "Prenotazione",
    tableName: "prenotazioni",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true
        }
    },
    relations: {
        utenti: {
            target: "Utente",
            type: "many-to-one",
            joinColumn: {
                name: "utente_id"
            }
        },
        spettacoli: {
            target: "Spettacolo",
            type: "many-to-one",
            joinColumn: { name: "spettacolo_id" },
            onDelete: "CASCADE"
        }
    },
    uniques: [
        {
            name: "prenotazione_univoca",
            columns: ["utenti", "spettacoli"],
        },
    ],
});

// export
module.exports = { PrenotazioneSchema }