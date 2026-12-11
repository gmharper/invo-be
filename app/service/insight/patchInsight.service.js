// MODELS
import { patchInsight } from "../../models/insight.model.js";

// SCHEMA
import { InsightZSchema } from "../../schema/insight.schema.js";
import { ObjectIdSchema } from "../../schema/z.js";
import { AppError } from "../../schema/AppError.js";

export async function patchInsightService(itemId, patch) {
    const parsedId = ObjectIdSchema.safeParse(itemId);

    if (!parsedId.success) {
        throw new AppError("Invalid insight ID.", 400, parsedId.error.format());
    };

    const parsed = InsightZSchema.parse(patch);

    const blacklist = [
        "_id", "permissions",
        "linkedFrom", "clonedFrom",
        "comments", "history", "author", "createdAt"
    ];

    blacklist.forEach((key) => {
        delete parsed[key];
    });

    return patchInsight(parsedId.data, parsed)
        .then((insight) => {
            if (!insight) throw new AppError("404: Not found", 404, null);
            
            return insight;
        });
};