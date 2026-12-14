import { getTables, getTable } from "../../models/table.model.js";

// SCHEMA
import { ObjectIdSchema } from "../../schema/z.js";
import { queryValidationSchema } from "../../schema/queryValidation.schema.js";
import { AppError } from "../../schema/AppError.js";

export async function getTablesService(query) {
    const parsed = queryValidationSchema.safeParse(query);

    if (!parsed.success) {
        throw new AppError("Invalid query.", 400, parsed.error.format());
    };

    const validSorts = ['_id', 'name', 'author', 'createdAt', 'updatedAt'];
    if (!validSorts.includes(parsed.data.sort)) {
        throw new AppError("Invalid sort query.", 400, null);
    };

    return getTables({ ...parsed.data })
        .then((data) => {
            if (!data || !data.tables) throw new AppError("404: Not found", 404, null);
            
            return data;
        });
};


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