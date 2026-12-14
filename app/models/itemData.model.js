import { ItemData } from "../schema/itemData.schema.js";

export async function getItemsData(props) {
    const total = await ItemData.countDocuments();

    const { sort, order, limit, p, author } = props;

    let query = ItemData.find(author ? { author } : {}).sort({ [sort]:order });

    if (!author) {
        query = query.skip(p * limit).limit(limit)
    };

    const itemsData = await query.lean()

    return {
        total,
        totalPages: Math.ceil(total / limit),
        itemsData
    };
};


export async function getItemData(id) {
    const itemData = await ItemData.findOne({ _id:id })
        .lean();

    return itemData;
};


export async function postItemData(itemData) {
    const result = await ItemData.insertOne({ ...itemData });

    return result.toObject();
};

export async function patchItemData(id, patch) {
    const itemData = await ItemData.findOneAndUpdate(
        { _id:id }, 
        { $set:{...patch} }, 
        { returnDocument:'after' }
    );

    return itemData;
};


export async function clearItemData(id) {

};


export async function deleteItemData(id) {
    const itemData = await ItemData.findOneAndDelete({ _id:id });

    return itemData;
};