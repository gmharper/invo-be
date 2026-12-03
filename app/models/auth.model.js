import { User } from '../schema/user.schema.js';

export async function checkUserExists(input) {
    const userExists = await User.exists({
        $or: [
            { username:input },
            { email:input },
        ]
    });

    return Boolean(userExists);
};