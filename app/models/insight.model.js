import { Insight } from "../schema/insight.schema.js";

export async function getInsights(props) {
    const total = await Insight.countDocuments();

    const { sort, order, limit, p, author } = props;

    let query = Insight.find(author ? { author } : {}).sort({ [sort]:order });

    if (!author) {
        query = query.skip(p * limit).limit(limit)
    };

    const insights = await query.lean()

    return {
        total,
        totalPages: Math.ceil(total / limit),
        insights
    };
};


export async function getInsight(id) {
    const insight = await Insight.findOne({ _id:id })
        .lean();

    return insight;
};


export async function postInsight(insight) {
    const result = await Insight.insertOne({ ...insight });

    return result.toObject();
};

export async function patchInsight(id, patch) {
    const insight = await Insight.findOneAndUpdate(
        { _id:id }, 
        { $set:{...patch} }, 
        { returnDocument:'after' }
    );

    return insight;
};


export async function clearInsight(id) {

};


export async function deleteInsight(id) {
    const insight = await Insight.findOneAndDelete({ _id:id });

    return insight;
};