import { AppError } from "../../schema/AppError.js";
import { queryValidationSchema } from "../../schema/queryValidation.schema.js";

import { getPrompt } from "../../models/chat.model.js";

export async function getPromptService(input, prompt) {
    if (!prompt || (typeof(prompt)!=="string") || prompt==="") {
        throw new AppError("Invalid prompt.", 400, {})
    };
    
    if (!input || (typeof(input) !== "string") || input==="" ) {
        throw new AppError("Invalid input.", 400, {});
    };

    let fullPrompt = ""
    fullPrompt = input +", " +prompt;

    const output = await getPrompt(fullPrompt);

    return {
        success: true,
        output
    };
};