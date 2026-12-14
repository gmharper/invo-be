import z from "zod";
import mongoose, { model, Schema } from "mongoose";
import { ObjectIdSchema } from "./z.js";

// ZOD
const ItemDataPropsSchema = z.object({
    view: z.string().optional(),
    show_path: z.boolean().optional()
});

export const defaultItemDataProps = {
    view: 'json',
    show_path: true
};

export const ItemDataZSchema = z.object({
    _id: ObjectIdSchema.optional(),
    props: ItemDataPropsSchema.optional(),
    value: z.object().nullable().optional(),
    author: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().default(new Date())
});


// MONGOOSE
export const ItemDataMSchema = new mongoose.Schema({
    _id: { type:Schema.Types.ObjectId, required:true },
    props: {
        'view': String,
        'show_path': Boolean
    },
    value: Schema.Types.Mixed,
    author: { type:Schema.Types.ObjectId, required:true },
    createdAt: { type:Date, required:true },
    updatedAt: { type:Date, default: new Date(), required:true }
});

export const ItemData = model("ItemData", ItemDataMSchema, "itemData");
