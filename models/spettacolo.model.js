// import
const { EntitySchema } = require("typeorm");

// schema dello spettacolo
const SpettacoloSchema = new EntitySchema({
    name: "Spettacolo",
    tableName: "spettacoli",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true
        },
        titolo: {
            type: String,
            unique: true,
            nullable: false
        },
        relatore: {
            type: String,
            nullable: false
        },
        pubblico: {             //-> gestito dopo con zod
            type: String,
            nullable: false
        },
        posti: {
            type: Number,
            nullable: false
        }
    },
    relations: {
        prenotazioni: {
            target: "Prenotazione",
            type: "one-to-many",
            inverseSide: "spettacoli"
        }
    }
});

// export
module.exports = { SpettacoloSchema };