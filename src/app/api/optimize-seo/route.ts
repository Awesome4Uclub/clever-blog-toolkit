import { OpenAI } from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { keyword, title, content } = await req.json();

    if (!keyword) {
      return NextResponse.json({ error: "Keyword is required" }, { status: 400 });
    }

    const systemPrompt = `You are a professional SEO Specialist and Content Optimizer. 
Your goal is to rewrite the provided blog title and content to achieve a high SEO score (85-90/100) based on specific metrics.

SEO Rules to follow (CRITICAL):
1. Keyword Placement: The keyword "${keyword}" MUST appear in the title and the very first paragraph of the content.
2. Keyword Density: Use the exactly keyword "${keyword}" naturally throughout. Aim for a 1.5% to 2.5% density. 
3. Content Length: Expand the content significantly to at least 800-1000 words. This is crucial for a high score.
4. Structure: Use exactly 3 subheadings using markdown "## " syntax (e.g., ## Subheading Name) at the start of a new line. Space out headings evenly.
5. Quality: Maintain a natural, engaging, and professional Korean tone. Avoid repetitive phrasing.
6. Output Format: Return only the optimized title and content in JSON format.

Input Title: ${title || "Untitled"}
Input Content: ${content || ""}

Respond ONLY with valid JSON in the following format:
{
  "optimizedTitle": "...",
  "optimizedContent": "..."
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Please optimize this blog post for the keyword: ${keyword}` }
      ],
      temperature: 0.7,
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(completion.choices[0].message.content || "{}");

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Error optimizing SEO:", error);
    return NextResponse.json({ error: "Failed to optimize content." }, { status: 500 });
  }
}
