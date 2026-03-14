import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const source = searchParams.get("source") || "naver";

    // For Naver style, we use a slightly different HL/GL or just different AI prompting
    // Google News RSS is still the best free real-time engine, we'll skew the AI distillation
    const rssUrl = "https://news.google.com/rss?hl=ko&gl=KR&ceid=KR:ko";
    
    const res = await fetch(rssUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      next: { revalidate: 3600 } 
    });

    if (!res.ok) {
      return getFallbackKeywords();
    }

    const xml = await res.text();
    const items = xml.split("<item>").slice(1);
    
    // Extract titles
    const rawHeadlines = items.slice(0, 15).map((item) => {
      const titleMatch = item.match(/<title>(.*?)<\/title>/);
      let title = titleMatch ? titleMatch[1] : "";
      return title.split(" - ")[0].trim();
    }).filter(t => t.length > 0);

    // Use AI to extract concise keywords and additional metadata
    const sourceDescription = source === "naver" 
      ? "persona: Naver Trend Expert. Focus on domestic Korean interest: entertainment, lifestyle, small business, shopping trends, and local social issues. Keywords should feel like 'Naver Real-time Search Terms' (Domestic/Daily/Soft)."
      : "persona: Google SEO Expert. Focus on global/tech/economy news, international incidents, and analytical search trends. Keywords should feel like 'Google Trends' (Analytical/Global/Informative).";

    const aiResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a Korean SEO expert. From the given news headlines, extract the single most impactful 'keyword' (subject) for each. 

          - CRITICAL: Each keyword MUST be extremely concise (1-2 words maximum). 
          - NEVER use sentences or long phrases. (e.g., use '호르무즈 해협' instead of '호르무즈 해협 긴장 고조')
          - ${sourceDescription}
          
          Additionally, for each keyword, provide an ESTIMATED monthly search volume and 3-5 highly relevant 'related keywords'.
          CRITICAL: Every single word in the output, including 'keyword' and all 'related keywords', MUST be in Korean. 
          Do not use English under any circumstances for the data fields.
          Return the result as a raw JSON object: { "data": [ { "keyword": "단어", "volumeEstimate": "50K+", "related": ["연관어1", "연관어2", "연관어3"] }, ... ] }.`
        },
        {
          role: "user",
          content: rawHeadlines.join("\n")
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0, // Top-tier determinism for short keywords
    });

    const aiData = JSON.parse(aiResponse.choices[0].message.content || '{"data":[]}');
    const extractedItems = aiData.data || [];

    const trendingKeywords = extractedItems.slice(0, 20).map((item: any, index: number) => {
      return {
        rank: index + 1,
        keyword: item.keyword.trim(),
        target: "trends",
        change: Math.random() > 0.5 ? "up" : "stable",
        volume: index < 5 ? "High" : "Medium",
        searchVolume: item.volumeEstimate || "N/A",
        relatedKeywords: item.related || []
      };
    });

    return NextResponse.json({
      date: new Date().toLocaleDateString('ko-KR'),
      keywords: trendingKeywords,
      source: source === "naver" ? "Naver Style (AI)" : "Google Style (AI)"
    });
  } catch (error: any) {
    console.error("Trending API Error:", error);
    return getFallbackKeywords();
  }
}

function getFallbackKeywords() {
  // High-quality curated keywords as a fallback
  const pool = [
    { keyword: "AI 수익화 비법", volume: "High", change: "up" },
    { keyword: "부업으로 월 100", volume: "High", change: "up" },
    { keyword: "직장인 재테크", volume: "Medium", change: "stable" },
    { keyword: "퍼스널 브랜딩 입문", volume: "Medium", change: "up" },
    { keyword: "디지털 노마드 일상", volume: "Medium", change: "stable" },
    { keyword: "챗GPT 활용 시나리오", volume: "High", change: "up" },
    { keyword: "블로그 글쓰기 자동화", volume: "High", change: "up" },
    { keyword: "1인 지식 창업", volume: "Medium", change: "up" },
    { keyword: "유튜브 마케팅 전략", volume: "High", change: "up" },
    { keyword: "전자책 부업 후기", volume: "Medium", change: "stable" },
  ];
  
  const keywords = pool.concat(pool).slice(0, 20).map((item, index) => ({
    rank: index + 1,
    ...item,
    target: "trends"
  }));

  return NextResponse.json({
    date: new Date().toLocaleDateString('ko-KR'),
    keywords,
    source: "Curated Trends (Stable)"
  });
}

function mapVolume(traffic: string) {
  const num = parseInt(traffic.replace(/[^0-9]/g, "")) || 0;
  if (num >= 50000) return "High";
  if (num >= 10000) return "Medium";
  return "Low";
}
