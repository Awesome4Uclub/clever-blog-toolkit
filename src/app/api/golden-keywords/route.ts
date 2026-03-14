import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("mode") || "monthly"; // 'monthly' or 'golden'
    
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    let systemPrompt = "";
    if (mode === "golden") {
      systemPrompt = `You are a High-ROI SEO Keyword Expert. Your goal is to find "Golden Keywords" for the Korean market in ${month}월 ${year}.
      
      "Golden Keywords" MUST satisfy:
      1. High Search Volume: People are actively looking for this.
      2. Low Competition: Very few high-quality blog posts exist.
      3. Specificity: Long-tail keywords that signal intent.
      
      Instructions:
      - Extract 5 unique Golden Keywords.
      - Each keyword must be concise (1-3 words).
      - Provide a "Golden Score" (1-100) where 100 is the perfect niche.
      - Estimates: searchVolume (e.g. '8.5K'), competition ('Low' or 'Very Low').
      - reason: Why it's golden (e.g., '검색량 대비 문서수가 압도적으로 적음').
      - contentTip: How to win this keyword (e.g., '전문적인 데이터 위주로 서술').
      
      CRITICAL: Output MUST be in Korean.
      Return JSON: { "data": [ { "keyword": "...", "score": 92, "volume": "5K", "competition": "Low", "reason": "...", "contentTip": "..." } ] }`;
    } else {
      systemPrompt = `You are a Seasonality Trend Analyst for the Korean web. 
      Identify the top 10 most searched topic categories/keywords for ${month}월 ${year}.
      
      Focus on:
      - Seasonality (Weather, Holidays, Tax Season, Graduation, etc.)
      - Recurring monthly interests.
      
      Instructions:
      - Return 10 curated monthly trend keywords.
      - For each, provide: searchVolume (estimate), trendReason (why people search this month).
      
      CRITICAL: Output MUST be in Korean.
      Return JSON: { "data": [ { "keyword": "...", "volume": "50K", "reason": "..." } ] }`;
    }

    const aiResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Generate keywords for ${year}년 ${month}월 (Mode: ${mode})` }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7, // Slightly higher for discovery variety
    });

    const aiData = JSON.parse(aiResponse.choices[0].message.content || '{"data":[]}');
    
    return NextResponse.json({
      date: `${year}.${month}`,
      mode,
      keywords: aiData.data || []
    });

  } catch (error: any) {
    console.error("Golden Keyword API Error:", error);
    return NextResponse.json({ error: "Failed to fetch golden keywords" }, { status: 500 });
  }
}
