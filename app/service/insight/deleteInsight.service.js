import { deleteInsight } from "../../models/insight.model.js";

// SCHEMA
import { ObjectIdSchema } from "../../schema/z.js";
import { AppError } from "../../schema/AppError.js";

export async function deleteInsightService(insightId) {
    const parsedId = ObjectIdSchema.safeParse(insightId);

    if (!parsedId.success) {
        throw new AppError("Invalid insight ID.", 400, parsedId.error.format());
    };

    const id = parsedId.data;
    let insight;

    return deleteInsight(id)
        .then((response) => {
            if (!response) return;
            
            insight = response;
        })
        .then(() => {
            return insight;
        });
};