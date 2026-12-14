import express from "express";

export const itemDataRouter = express.Router();

import {
    getItemsDataController,
    getItemDataController,
    postItemDataController,
    patchItemDataController,
    deleteItemDataController
} from "../controllers/itemData.controller.js";

itemDataRouter.route("/")
    .get(getItemsDataController)
    .post(postItemDataController)

// /itemsData/:itemDataId
itemDataRouter.route("/:itemDataId")
    .get(getItemDataController)
    .post((req, res) => { res.status(405).send("This endpoint does nothing! POST to the /itemData endpoint or use PATCH instead") })
    .patch(patchItemDataController)
    .delete(deleteItemDataController);