import { getTable } from "../../models/table.model.js";

// SCHEMA
import { ObjectIdSchema } from "../../schema/z.js";
import { AppError } from "../../schema/AppError.js";

export async function getTableService(tableId) {
    const parsedId = ObjectIdSchema.safeParse(tableId);

    if (!parsedId.success) {
        throw new AppError("Invalid table ID.", 400, parsedId.error.format());
    };

    return getTable(parsedId.data)
        .then((table) => {
            if (!table) throw new AppError("404: Not found", 404, null);

            return table;
        });
};