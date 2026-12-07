import { getItemData } from "../../models/itemData.model.js";

// SCHEMA
import { ObjectIdSchema } from "../../schema/z.js";
import { AppError } from "../../schema/AppError.js";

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