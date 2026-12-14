import express from "express";

export const tablesRouter = express.Router();

import {
    getTablesController,
    getTableController,
    postTableController,
    patchTableController,
    deleteTableController
} from "../controllers/table.controller.js";

tablesRouter.route("/")
    .get(getTablesController)
    .post(postTableController)

// /itemsData/:itemDataId
tablesRouter.route("/:tableId")
    .get(getTableController)
    .post((req, res) => { res.status(405).send("This endpoint does nothing! POST to the /tables endpoint or use PATCH instead") })
    .patch(patchTableController)
    .delete(deleteTableController);