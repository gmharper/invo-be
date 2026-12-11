// MODELS
import { postInsight } from "../../models/insight.model.js";

// SCHEMA
import { InsightZSchema } from "../../schema/insight.schema.js";
import { AppError } from "../../schema/AppError.js";
import { ObjectId } from "mongodb";

export async function postInsightService(insight) {
    const parsed = InsightZSchema.safeParse(insight);
    
    if (!parsed.success) {
        throw new AppError("Error parsing posted insight.", 400, parsed.error.format());
    };

    let createdInsight = { ...parsed.data };

    return postInsight(createdInsight)
        .then((data) => {
            if (!data) return;
            
            return createdInsight;
        })
};