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
    _id: ObjectIdSchema,
    props: ItemDataPropsSchema.optional(),
    value: z.object().nullable().optional()
});


// MONGOOSE
export const ItemDataMSchema = new mongoose.Schema({
    _id: { type:Schema.Types.ObjectId, required:true },
    props: {
        'view': String,
        'show_path': Boolean
    },
    value: Schema.Types.Mixed
});

export const ItemData = model("ItemData", ItemDataMSchema, "itemData");
