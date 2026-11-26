// import
const { z } = require("zod");

// creazione schema generale per ID
const schemaByID = z.object({
    id: z.coerce.number().int().positive()
}).strict();

// export
module.exports = { schemaByID }