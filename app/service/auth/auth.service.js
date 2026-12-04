import { AppError } from "../../schema/AppError.js";
import { queryValidationSchema } from "../../schema/queryValidation.schema.js";
import { User } from "../../schema/user.schema.js";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function checkUserExistsService(query) {
    const parsed = queryValidationSchema.safeParse(query);

    if (!parsed.success) {
        throw new AppError("Invalid query.", 400, parsed.error.format());
    };

    return getUsers({ ...parsed.data })
        .then((data) => {
            if (!data || !data.users) throw new AppError("404: Not found", 404, null);

            return data;
        });
};


export async function loginService(input, password) {
    const user = await User.findOne({
        $or: [
            { username: input },
            { email: input },
        ],
    })
        .select("+passwordHash")
        .lean()

    if (!user) throw new AppError("Invalid username/email", 400);

    const passwordMatches = await bcrypt.compare(
        password,
        user.passwordHash
    );

    if (!passwordMatches) {
        throw new AppError("Invalid password", 400);
        return { 
            success: false,
            user: null
        }
    };

    return {
        success: true,
        user
    };
};