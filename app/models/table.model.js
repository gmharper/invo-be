import { Table } from "../schema/itemTable.schema.js";

export async function getTables(props) {
    const total = await Table.countDocuments();

    const { sort, order, limit, p, author } = props;

    let query = Table.find(author ? { author } : {}).sort({ [sort]:order });

    if (!author) {
        query = query.skip(p * limit).limit(limit)
    };

    const tables = await query.lean()

    return {
        total,
        totalPages: Math.ceil(total / limit),
        tables
    };
};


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