import express from "express";
const apiRouter = express.Router();

import getApi from "../controllers/api.controller.js";

import { usersRouter } from "./usersRouter.js";
import { inventoriesRouter } from "./inventoriesRouter.js";
import { itemsRouter } from "./itemsRouter.js";
import { machinesRouter } from "./machinesRouter.js";
import { workflowsRouter } from "./workflowsRouter.js";
import { insightsRouter } from "./insightsRouter.js";

import { historiesRouter } from "./historiesRouter.js";
import { commentsRouter } from "./commentsRouter.js";
import { preferencesRouter } from "./preferencesRouter.js";
import { dashboardTabsRouter } from "./dashboardTabsRouter.js";

import { tablesRouter } from "./tablesRouter.js";
import { itemDataRouter } from "./itemDataRouter.js";

import { syncRouter } from "./syncRouter.js";
import { authRouter } from "./authRouter.js";
import { chatRouter } from "./chatRouter.js";

apiRouter.use("/users", usersRouter);
apiRouter.use("/inventories", inventoriesRouter);
apiRouter.use("/items", itemsRouter);
apiRouter.use("/machines", machinesRouter);
apiRouter.use("/workflows", workflowsRouter);
apiRouter.use("/insights", insightsRouter)

apiRouter.use("/history", historiesRouter);
apiRouter.use("/comments", commentsRouter);
apiRouter.use("/preferences", preferencesRouter);
apiRouter.use("/dashboardTabs", dashboardTabsRouter);

apiRouter.use("/tables", tablesRouter);
apiRouter.use("/itemData", itemDataRouter);

apiRouter.use("/sync", syncRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/chat", chatRouter);

apiRouter.get("/", getApi);

export default apiRouter;
