import { queryValidationSchema } from "../../schema/queryValidation.schema";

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