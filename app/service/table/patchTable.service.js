import { patchTable } from "../../models/table.model.js";

import { TableZSchema } from "../../schema/itemTable.schema.js";

// SCHEMA
import { ObjectIdSchema } from "../../schema/z.js";
import { AppError } from "../../schema/AppError.js";

export async function patchTableService(tableId, patch) {
    const parsedId = ObjectIdSchema.safeParse(tableId);

    if (!parsedId.success) {
        throw new AppError("Invalid item ID.", 400, parsedId.error.format());
    };

    const parsed = TableZSchema.parse(patch);

    const blacklist = [
        "_id", "author", "createdAt"
    ];

    blacklist.forEach((key) => {
        delete parsed[key];
    });

    return patchTable(parsedId.data, parsed)
        .then((table) => {
            if (!table) throw new AppError("404: Not found", 404, null);
            
            return table;
        });
};