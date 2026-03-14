import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("mode") || "monthly";
    const category = searchParams.get("category") || "all";
    
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    // Fetch real-time headlines to ground the AI's discovery in reality
    const categoryFeeds: Record<string, string[]> = {
      all: ["https://news.google.com/rss?hl=ko&gl=KR&ceid=KR:ko"],
      business: ["https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=ko&gl=KR&ceid=KR:ko"],
    };
    const rssUrls = categoryFeeds[category] || categoryFeeds.all;
    let allHeadlines: string[] = [];

    for (const url of rssUrls) {
      try {
        const res = await fetch(url, { next: { revalidate: 3600 } });
        if (res.ok) {
          const xml = await res.text();
          const items = xml.split("<item>").slice(1, 20);
          const headlines = items.map(item => {
            const titleMatch = item.match(/<title>(.*?)<\/title>/);
            return titleMatch ? titleMatch[1].split(" - ")[0].trim() : "";
          }).filter(t => t.length > 0);
          allHeadlines = [...allHeadlines, ...headlines];
        }
      } catch (e) {
        console.error("RSS fetch error:", e);
      }
    }

    let systemPrompt = "";
    if (mode === "golden") {
      systemPrompt = `You are a Naver SEO Expert specialized in "Golden Keywords" for Naver Blog.
      Analyze the provided real-time headlines and discover 5 "Golden Keywords" that are perfect for Naver bloggers.
      
      Golden Keywords (황금키워드) Selection Criteria:
      1. High Search Volume: High monthly search volume on Naver.
      2. Low Document Saturation: Very few quality blog posts in the Naver "View" or "Blog" section.
      3. Focus on "Naver Power Blog" potential: Topics that attract Naver users (info-rich, reviews, life-hacks).
      
      Instructions:
      - Return exactly 5 keywords.
      - score: Golden Score (70-100) representing Naver ranking ease.
      - volume: Naver Monthly Search Volume estimate (e.g., '12K+').
      - competition: Naver Blog competition level (e.g., '매우 낮음', '낮음').
      - reason: Why this is a "Golden" opportunity on Naver (e.g., '최신 트렌드 대비 문서수가 현저히 적음').
      - contentTip: Concrete strategy to rank in Naver's main search result (e.g., '이미지 15장 이상 및 정보성 위주의 고퀄리티 포스팅 권장').
      
      CRITICAL: Output MUST be in Korean.
      Return JSON: { "data": [ { "keyword": "...", "score": 92, "volume": "5K", "competition": "낮음", "reason": "...", "contentTip": "..." } ] }`;
    } else {
      systemPrompt = `You are a Naver Search Trend Analyst. Based on the provided headlines and the current month (${month}월), identify 10 trending themes specifically for the Naver search ecosystem.
      
      Instructions:
      - Return 10 monthly trend keywords popular among Naver users.
      - volume: Naver Daily Search estimate.
      - reason: Why this theme is gaining traction on Naver (Events, Viral topics, Seasonal needs).
      
      CRITICAL: Output MUST be in Korean.
      Return JSON: { "data": [ { "keyword": "...", "volume": "50K", "reason": "..." } ] }`;
    }

    const aiResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Naver SEO Target Context: ${allHeadlines.slice(0, 40).join("\n")}\n\nTask: Generate ${mode} keywords for Naver Search ${year}.${month}` }
      ],
      response_format: { type: "json_object" },
      temperature: 0.6,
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
