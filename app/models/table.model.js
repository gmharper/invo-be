import { Table } from "../schema/itemTable.schema.js";

export async function getTable(id) {
    const table = await Table.findOne({ _id:id })
        .lean();

    return table;
};


export async function postTable(table) {
    const result = await Table.insertOne({ ...table });

    return result.toObject();
};

export async function patchTable(id, patch) {
    const table = await Table.findOneAndUpdate(
        { _id:id }, 
        { $set:{...patch} }, 
        { returnDocument:'after' }
    );

    return table;
};


export async function clearTable(id) {

};


export async function deleteTable(id) {
    const table = await Table.findOneAndDelete({ _id:id });

    return table;
};