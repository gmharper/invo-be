// MODELS
import { getInsights, getInsight } from "../../models/insight.model.js";

// SCHEMA
import { queryValidationSchema } from "../../schema/queryValidation.schema.js";
import { ObjectIdSchema } from "../../schema/z.js";
import { AppError } from "../../schema/AppError.js";

export async function getInsightsService(query) {
    const parsed = queryValidationSchema.safeParse(query);

    if (!parsed.success) {
        throw new AppError("Invalid query.", 400, parsed.error.format());
    };

    const validSorts = ['_id', 'name', 'author', 'createdAt', 'updatedAt'];
    if (!validSorts.includes(parsed.data.sort)) {
        throw new AppError("Invalid sort query.", 400, null);
    };

    return getInsights({ ...parsed.data })
        .then((data) => {
            if (!data || !data.insights) throw new AppError("404: Not found", 404, null);
            
            return data;
        });
};

export async function getInsightService(insightId) {
    const parsedId = ObjectIdSchema.safeParse(insightId);
    if (!parsedId.success) {
        throw new AppError("Invalid insight ID.", 400, parsedId.error.format());
    };

    return getInsight(parsedId.data)
        .then((insight) => {
            if (!insight) throw new AppError("404: Not found", 404, null);

            return insight;
        });
};