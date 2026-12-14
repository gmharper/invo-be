import z from "zod";
import mongoose, { model, Schema } from "mongoose";

import { ObjectIdSchema } from "./z.js";

// ZOD
const TablePropsSchema = z.object({
    view: z.enum(['table', 'entries', 'json']),
    format: z.enum(['plain', 'formatted']),
    sort: z.number().nullable(),
    sort_direction: z.string().nullable(),
    focused_cell: z.string().nullable(),
    selected: z.array(z.string())
});

const CellSchema = z.object({
    ref: z.array([z.string(), z.string()]).optional(),
    cell_color: z.string().optional(),
    font: z.string().optional(),
    font_color: z.string().optional(),
    bold: z.boolean().optional(),
    italic: z.boolean().optional(),
    underline: z.boolean().optional(),
    linethrough: z.boolean().optional(),
    value: z.any().nullable().optional(),
    comment: z.string().nullable().optional()
});

const RowSchema = z.object({
    height: z.number().optional()
});

const ColumnSchema = z.object({
    id: z.string().nullable(),
    width: z.number().optional()
});

export const TableZSchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    props: TablePropsSchema.optional(),
    rows: z.array(RowSchema).optional(),
    columns: z.array(ColumnSchema).optional(),
    cells: z.array(z.array(CellSchema)).optional(),
    entries: z.array(z.array(z.any())).optional(),
    author: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().default(new Date())
});

// MONGOOSE
export const TableMSchema = new mongoose.Schema({
    _id: { type:Schema.Types.ObjectId, required:true },
    name: String,
    props: {
        view: { type:String, enum:["table", "entries", "json"], default:"table" },
        format: { type:String, enum:["plain", "formatted"], default:"formatted" },
        sort: { type:Number, default:null },
        sort_direction: { type:String, enum: ["ascending", "descending"], default:"ascending" },
        focused_cell: { type:String, default:null },
        selected: [String]
    },
    rows: [{ id:String, height:{ type:Number, default:60 }}],
    columns: [{ id:String, width:{ type:Number, default:60 }}],
    cells: [[{
        cell_color: { type:String, default:null },
        font: { type:String, default:null },
        font_color: { type:String, default:null },
        bold: { type:Boolean, default:false },
        italic: { type:Boolean, default:false },
        underline: { type:Boolean, default:false },
        linethrough: { type:Boolean, default:false },
        comment: { type:String, default:null },
    }]],
    entries: [[Schema.Types.Mixed]],
    author: { type:Schema.Types.ObjectId, required:true },
    createdAt: { type:Date, required:true },
    updatedAt: { type:Date, default: new Date(), required:true }
});

export const Table = model("Table", TableMSchema);