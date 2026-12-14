import { 
    getItemsDataService,
    getItemDataService,
    postItemDataService,
    patchItemDataService,
    deleteItemDataService,
} from "../service/index.js";

import { AppError } from "../schema/AppError.js";

export async function getItemsDataController(req, res, next) {
    const query = req.query;

    return getItemsDataService(query)
        .then((response) => {
            if (!response || !response.itemsData) return res.status(404);

            const { total, totalPages, itemsData } = response;

            return res.status(200).json({
                total, totalPages,
                itemsData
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

export async function getItemDataController(req, res, next) {
    const { itemDataId } = req.params;

    return getItemDataService(itemDataId)
        .then((itemData) => {
            if (!itemData) return res.status(404);

            return res.status(200).json({ itemData });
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

export async function postItemDataController(req, res, next) {

};

export async function patchItemDataController(req, res, next) {

};

export async function deleteItemDataController(req, res, next) {
    const { itemDataId } = req.params;

    return deleteItemDataService(itemDataId)
        .then((itemData) => {
            if (!itemData) return res.status(404).send({ err_msg: "404: Not Found" })

            return res.status(201).json({
                msg: "Item Data deleted successfully!",
                itemData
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