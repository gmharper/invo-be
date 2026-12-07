import { postTable } from "../../models/table.model.js";

// SCHEMA
import { ObjectId } from "mongodb";
import { TableZSchema } from "../../schema/itemTable.schema.js";
import { AppError } from "../../schema/AppError.js";

export async function postTableService(table) {
    const parsed = TableZSchema.safeParse(table);
    
    if (!parsed.success) {
        throw new AppError("Error parsing posted table.", 400, parsed.error.format());
    };

    const historyId = new ObjectId();
    parsed.data.history = historyId;
    let createdTable = { ...parsed.data };

    return postTable(createdTable)
        .then((data) => {
            if (!data) return;
            
            // return History.create({
            //     _id: historyId,
            //     refId: createdItem._id,
            //     type: "item",
            //     entries: [
            //         { author:createdItem.author, action:"ITEM_CREATED", body:"", timestamp:createdItem.createdAt }
            //     ],
            //     createdAt: createdItem.createdAt,
            //     updatedAt: createdItem.updatedAt
            // });
        })
        .then((history) => {
            return createdTable;
        })
};