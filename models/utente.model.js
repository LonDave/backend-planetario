// import
const { EntitySchema } = require("typeorm");

// schema dell'utente
const UtenteSchema = new EntitySchema({
    name: "Utente",
    tableName: "utenti",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true
        },
        nome: {
            type: String,
            nullable: false
        },
        email: {
            type: String,
            unique: true,
            nullable: false
        },
        ruolo: {                //-> gestito dopo con zod
            type: String,
            nullable: false
        }
    },
    relations: {
        prenotazioni: {
            target: "Prenotazione",
            type: "one-to-many",
            inverseSide: "utenti"
        }
    }
});

// export
module.exports = { UtenteSchema };