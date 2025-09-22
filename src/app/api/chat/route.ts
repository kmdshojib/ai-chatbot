import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPEN_API_KEY
})
export async function POST(request: Request) {
    try {
        const { messages } = await request.json();

        const compleationMessage = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: messages }],
        })
        return Response.json({
            response: compleationMessage.choices[0].message.content
        });
    } catch (error) {
        return Response.json({ error: "Faild to process your request!" }, { status: 500 });
    }
}