import z from "zod";
import mongoose, { model, Mongoose, Schema } from "mongoose";
import { ObjectIdSchema } from "./z.js";

// ZOD
const InsightPanelSchema = z.object({
    selectedItem: z.string().nullable().optional(),
    path: z.array(z.string()).optional(),
    graph: z.string().nullable().optional()
});

export const defaultInsightPanel = {
    selectedItem: null,
    path: [],
    graph: null
};

export const InsightZSchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    description: z.string().nullable().optional(),
    view: z.number().min(0).max(1).optional(),
    panels: z.array(InsightPanelSchema).optional(),
    author: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().default(new Date())
});

// MONGOOSE
export const InsightMSchema = new mongoose.Schema({
    _id: { type:Schema.Types.ObjectId, required:true },
    name: String,
    description: String,
    view: { type:Number, default:0 },
    panels: [{
        selectedItem: String,
        path: [String]
    }],

    author: { type:Schema.Types.ObjectId, ref:"User", required:true },
    createdAt: { type:Date, required:true },
    updatedAt: { type:Date, default: new Date(), required:true }
});

export const Insight = model("Insight", InsightMSchema);