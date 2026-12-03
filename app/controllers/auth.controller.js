import { checkUserExists } from "../models/auth.model.js";
import { loginService } from "../service/auth/auth.service.js";

import { AppError } from "../schema/AppError.js";

export async function checkUserExistsController(req, res, next) {
    const { input } = req.query;

    return checkUserExists(input)
        .then((response) => {
            if (response === null || response === undefined) return res.status(404).send({ err_msg: "404: Not Found" });

            return res.status(200).send(response);
        })
        .catch((err) => {
            if (err instanceof AppError) {
                return res.status(err.status).json({
                    reason: err.reason,
                    details: err.details
                });
            };

            next(err);
        })
};

export async function loginController(req, res, next) {
    console.log(req.body)
    const { input, password } = req.body

    await loginService(input, password)
        .then((response) => {
            if (!response) return res.status(404).send({ err_msg: "404: Not Found" });

            return res.status(200).send(response);
        })
        .catch((err) => {
            next(err)
        })
};