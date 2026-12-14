import { getItemsData, getItemData } from "../../models/itemData.model.js";

// SCHEMA
import { ObjectIdSchema } from "../../schema/z.js";
import { queryValidationSchema } from "../../schema/queryValidation.schema.js";
import { AppError } from "../../schema/AppError.js";

export async function getItemsDataService(query) {
    const parsed = queryValidationSchema.safeParse(query);

    if (!parsed.success) {
        throw new AppError("Invalid query.", 400, parsed.error.format());
    };

    const validSorts = ['_id', 'name', 'author', 'createdAt', 'updatedAt'];
    if (!validSorts.includes(parsed.data.sort)) {
        throw new AppError("Invalid sort query.", 400, null);
    };

    return getItemsData({ ...parsed.data })
        .then((data) => {
            if (!data || !data.itemsData) throw new AppError("404: Not found", 404, null);
            
            return data;
        });
};

export async function getItemDataService(itemDataId) {
    const parsedId = ObjectIdSchema.safeParse(itemDataId);

    if (!parsedId.success) {
        throw new AppError("Invalid itemData ID.", 400, parsedId.error.format());
    };

    return getItemData(parsedId.data)
        .then((itemData) => {
            if (!itemData) throw new AppError("404: Not found", 404, null);

            return itemData;
        });
};