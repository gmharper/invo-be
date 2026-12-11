import express from "express";

import { getPromptController } from "../controllers/chat.controller.js"

export const chatRouter = express.Router();

chatRouter.route("/")
    .post(getPromptController)