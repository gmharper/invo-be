import { deleteItemData } from "../../models/itemData.model.js";

// SCHEMA
import { ObjectIdSchema } from "../../schema/z.js";
import { AppError } from "../../schema/AppError.js";

export async function deleteItemDataService(itemDataId) {
    const parsedId = ObjectIdSchema.safeParse(itemDataId);

    if (!parsedId.success) {
        throw new AppError("Invalid itemData ID.", 400, parsedId.error.format());
    };

    const id = parsedId.data;
    let itemData;

    return deleteItemData(id)
        .then((response) => {
            if (!response) return;
            
            itemData = response;

            // update item
        })
        .then(() => {
            return itemData;
        });
};