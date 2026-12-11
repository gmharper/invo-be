import express from "express";

export const insightsRouter = express.Router();

import {
  getInsightsController,
  getInsightController,
  postInsightController,
  patchInsightController,
  deleteInsightController
} from "../controllers/insight.controller.js";

// /items
insightsRouter.route("/")
  .get(getInsightsController)
  .post(postInsightController)
  .patch((req, res) => { res.status(405).send("This endpoint does nothing!") })
  .delete((req, res) => { res.status(405).send("This endpoint does nothing!") })

// /items/:itemId
insightsRouter.route("/:insightId")
  .get(getInsightController)
  .post((req, res) => { res.status(405).send("This endpoint does nothing! POST to the /insights endpoint or use PATCH instead") })
  .patch(patchInsightController)
  .delete(deleteInsightController);