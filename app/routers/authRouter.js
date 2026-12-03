import express from "express";

import { checkUserExistsController } from "../controllers/auth.controller";

export const authRouter = express.Router();

authRouter.route("/check-username")
    .get(checkUserExistsController)