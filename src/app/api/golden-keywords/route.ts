import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// In-memory cache: keyed by "YYYY-M" so it auto-expires each month
const monthlyCache: Map<string, { keywords: any[] }> = new Map();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("mode") || "monthly";
    
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    const cacheKey = `${year}-${month}`;

    // For 'monthly' mode, serve from cache if same month
    if (mode === "monthly" && monthlyCache.has(cacheKey)) {
      const cached = monthlyCache.get(cacheKey)!;
      return NextResponse.json({ date: `${year}.${month}`, mode, keywords: cached.keywords });
    }

    let systemPrompt = "";
    if (mode === "golden") {
      systemPrompt = `You are a Naver SEO Expert. Your task is to provide 3 "Golden Keywords" for Naver Blog in ${month}월.
      
      Golden Keywords (황금키워드) Logic:
      - Search Volume (검색량): High (People are looking for it).
      - Document Count (문서수): Low (Few blog posts in Naver View/Blog section).
      - Golden Score (황금지수): High Search Volume / Low Document Count.
      
      Instructions:
      - Return exactly 3 random Golden Keywords suitable for Naver Blog.
      - These should be independent of current news (focus on steady niches or latent interests).
      - For each, provide: score (high), volume (Naver monthly estimate), competition ('매우 낮음' or '낮음'), reason (Why it's golden), and contentTip (SEO strategy).
      
      CRITICAL: Output MUST be in Korean.
      Return JSON: { "data": [ { "keyword": "...", "score": 95, "volume": "8K", "competition": "매우 낮음", "reason": "...", "contentTip": "..." } ] }`;
    } else {
      systemPrompt = `You are a Seasonal Trend Analyst. Identify 10 keywords that are historically popular in Korea during ${month}월.
      
      Focus on:
      - Recurring seasonal interests (Spring, White Day, Graduation, Spring Fashion, Health, etc.).
      - NOT news-based. Focus on what people search for every ${month}월.
      
      Instructions:
      - Return 10 seasonal trend keywords.
      - Each must have: volume (Naver monthly estimate), reason (The seasonal trigger).
      
      CRITICAL: Output MUST be in Korean.
      Return JSON: { "data": [ { "keyword": "...", "volume": "30K+", "reason": "..." } ] }`;
    }

    const aiResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Generate ${mode} keywords for Naver ${year}.${month}` }
      ],
      response_format: { type: "json_object" },
      temperature: 0.8, // More variety for random discovery
    });

    const aiData = JSON.parse(aiResponse.choices[0].message.content || '{"data":[]}');
    const keywords = aiData.data || [];

    // Store in cache for 'monthly' mode; clear stale month keys first
    if (mode === "monthly") {
      monthlyCache.clear(); // Remove previous months (memory-safe)
      monthlyCache.set(cacheKey, { keywords });
    }
    
    return NextResponse.json({
      date: `${year}.${month}`,
      mode,
      keywords
    });

  } catch (error: any) {
    console.error("Golden Keyword API Error:", error);
    return NextResponse.json({ error: "Failed to fetch golden keywords" }, { status: 500 });
  }
}
