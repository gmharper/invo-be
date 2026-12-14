import {
    getTablesService,
    getTableService,
    postTableService,
    patchTableService,
    deleteTableService
} from "../service/index.js"

import { AppError } from "../schema/AppError.js";

export async function getTablesController(req, res, next) {
    const query = req.query;

    return getTablesService(query)
        .then((response) => {
            if (!response || !response.tables) return res.status(404);

            const { total, totalPages, tables } = response;

            return res.status(200).json({
                total, totalPages,
                tables
            });
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        });
};


export async function getTableController(req, res, next) {
    const { tableId } = req.params;

    return getTableService(tableId)
        .then((table) => {
            if (!table) return res.status(404);

            return res.status(200).json({ table });
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        });
};

export async function postTableController(req, res, next) {
    const table = req.body;


};

export async function patchTableController(req, res, next) {
    const { tableId } = req.params;
    const patch = req.body;
};

export async function deleteTableController(req, res, next) {
    const { tableId } = req.params;

    return deleteTableService(tableId)
        .then((table) => {
            if (!table) return res.status(404).send({ err_msg: "404: Not Found" })

            return res.status(201).json({
                msg: "Table deleted successfully!",
                table
            });
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        });
};