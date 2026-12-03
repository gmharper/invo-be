import express from "express";

import { checkUserExistsController } from "../controllers/auth.controller.js";

export const authRouter = express.Router();

authRouter.route("/check-username")
    .get(checkUserExistsController)