import express from "express";

import { checkUserExistsController, loginController } from "../controllers/auth.controller.js";

export const authRouter = express.Router();

authRouter.route("/check-username")
    .get(checkUserExistsController)

authRouter.route("/login")
    .post(loginController)