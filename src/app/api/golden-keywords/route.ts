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
      systemPrompt = `You are a Naver SEO Expert specializing in content for Korean solopreneurs, small business owners, and entrepreneurs.
      Your task is to provide 3 "Golden Keywords" for Naver Blog that strictly target this audience.
      
      Topic Domain (MUST stay within these topics):
      - 1인기업 / 1인 사업자 / 프리랜서
      - 소상공인 / 자영업자 / 가게 운영
      - 비즈니스 전략 / 창업 / 부업 / 수익화
      - 마케팅 (SNS, 블로그, 네이버 광고 등)
      - 세금 / 세무 / 사업자 신고
      - 온라인 판매 / 스마트스토어 / 쿠팡 / 위탁판매
      
      Golden Keywords (황금키워드) Logic:
      - Search Volume (검색량): High (Many business owners are looking for it on Naver).
      - Document Count (문서수): Low (Few blog posts in Naver View/Blog section).
      - Golden Score (황금지수): High Search Volume / Low Document Count ratio.
      
      Instructions:
      - Return exactly 3 RANDOM Golden Keywords from the business/solopreneur domain.
      - Each call should return a DIFFERENT set of 3 keywords (use randomness).
      - For each, provide: score (high), volume (Naver monthly estimate), competition ('매우 낮음' or '낮음'), reason (Why it's golden), and contentTip (Naver Blog SEO strategy for business owners).
      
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
