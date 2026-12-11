import { AppError } from "../schema/AppError.js";
import { getPromptService } from "../service/chat/getPrompt.service.js";

export async function getPromptController(req, res, next) {
    const { input, prompt } = req.body;

    await getPromptService(input, prompt)
        .then((response) => {
            if (!response) return res.status(404).send({ err_msg: "404: Not Found" });

            return res.status(200).send(response);
        })
        .catch((err) => {
            next(err)
        })
};