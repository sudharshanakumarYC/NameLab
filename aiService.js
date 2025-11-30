import dotenv from "dotenv";
dotenv.config();
import OpenAI from "openai";


const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1"
});

export async function generateNames(idea, style = "Modern", tone = "Neutral", count = 6) {
  const systemPrompt = `
You are a branding expert. You create short, unique, premium project names.
Return ONLY a JSON array of objects with:
[
  { "name": "", "tagline": "", "meaning": "" }
]
Names must be brandable, modern, short.
  `.trim();

  const userPrompt = `
Generate ${count} unique, premium project names for:
"${idea}"

Style: ${style}
Tone: ${tone}

Return ONLY JSON.
  `.trim();

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ],
    temperature: 0.85,
    max_tokens: 400
  });

  let text = response.choices[0].message.content;

  try {
    return JSON.parse(text);
  } catch (err) {
    const match = text.match(/\[[\s\S]*\]/);
    return JSON.parse(match[0]);
  }
}

