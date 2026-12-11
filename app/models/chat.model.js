import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function getPrompt(input) {
    const response = await openai.responses.create({
        model: "gpt-4o",
        input: input,
    });

    console.log(response)

    return response.output_text;
};