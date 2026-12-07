import { deleteTable } from "../../models/table.model.js";

// SCHEMA
import { ObjectIdSchema } from "../../schema/z.js";
import { AppError } from "../../schema/AppError.js";

export async function deleteTableService(tableId) {
    const parsedId = ObjectIdSchema.safeParse(tableId);

    if (!parsedId.success) {
        throw new AppError("Invalid table ID.", 400, parsedId.error.format());
    };

    const id = parsedId.data;
    let table;

    return deleteTable(id)
        .then((response) => {
            if (!response) return;
            
            table = response;
        })
        .then(() => {
            return table;
        });
};