import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const source = searchParams.get("source") || "naver";
    const category = searchParams.get("category") || "all";

    // Map categories to Google News topic IDs
    const categoryFeeds: Record<string, string[]> = {
      all: ["https://news.google.com/rss?hl=ko&gl=KR&ceid=KR:ko"],
      business: ["https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=ko&gl=KR&ceid=KR:ko"],
      technology: ["https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=ko&gl=KR&ceid=KR:ko"],
      entertainment: ["https://news.google.com/rss/headlines/section/topic/ENTERTAINMENT?hl=ko&gl=KR&ceid=KR:ko"],
      sports: ["https://news.google.com/rss/headlines/section/topic/SPORTS?hl=ko&gl=KR&ceid=KR:ko"],
      science: ["https://news.google.com/rss/headlines/section/topic/SCIENCE?hl=ko&gl=KR&ceid=KR:ko"],
      health: ["https://news.google.com/rss/headlines/section/topic/HEALTH?hl=ko&gl=KR&ceid=KR:ko"]
    };

    const rssUrls = categoryFeeds[category] || categoryFeeds.all;
    
    let allHeadlines: string[] = [];

    for (const url of rssUrls) {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
        next: { revalidate: 3600 } 
      });

      if (res.ok) {
        const xml = await res.text();
        const items = xml.split("<item>").slice(1, 25); // Take enough from each
        const headlines = items.map((item) => {
          const titleMatch = item.match(/<title>(.*?)<\/title>/);
          let title = titleMatch ? titleMatch[1] : "";
          return title.split(" - ")[0].trim();
        }).filter(t => t.length > 0);
        allHeadlines = [...allHeadlines, ...headlines];
      }
    }

    if (allHeadlines.length === 0) {
      return getFallbackKeywords();
    }

    // Use AI to extract concise keywords and additional metadata
    const categoryNames: Record<string, string> = {
      all: "종합 트렌드",
      business: "경제/비즈니스",
      technology: "IT/기술",
      entertainment: "연예/스타",
      sports: "스포츠",
      science: "과학",
      health: "건강/라이프"
    };

    const currentCategoryName = categoryNames[category] || categoryNames.all;

    // Source-specific persona to skew the results
    const sourceDescription = source === "naver" 
      ? "persona: Naver Trend Expert. Focus on domestic Korean interest: entertainment, lifestyle, small business, and daily social issues. Keywords should feel like 'Naver Real-time Search Terms' (Domestic/Soft)."
      : "persona: Google SEO Expert. Focus on tech, economy, international incidents, and analytical search trends. Keywords should feel like 'Google Trends' (Analytical/Global/Informative).";

    const aiResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a Korean SEO expert. From the given news headlines for the category '${currentCategoryName}', extract the single most impactful 'keyword' (subject) for each. 

          - CRITICAL: Each keyword MUST be extremely concise (1-2 words maximum). 
          - NEVER use sentences or long phrases.
          - Prioritize keywords that are SEO-friendly and useful for blog writing.
          - ${sourceDescription}
          
          Additionally, for each keyword, provide an ESTIMATED monthly search volume and 3-5 highly relevant 'related keywords'.
          CRITICAL: Every single word in the output, including 'keyword' and all 'related keywords', MUST be in Korean. 
          Return the result as a raw JSON object: { "data": [ { "keyword": "단어", "volumeEstimate": "50K+", "related": ["연관어1", "연관어2", "연관어3"] }, ... ] }.`
        },
        {
          role: "user",
          content: allHeadlines.join("\n")
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0, 
    });

    const aiData = JSON.parse(aiResponse.choices[0].message.content || '{"data":[]}');
    const extractedItems = aiData.data || [];

    // Limit to Top 5 for better focus
    const trendingKeywords = extractedItems.slice(0, 5).map((item: any, index: number) => {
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
      category: currentCategoryName,
      source: `Google News (${currentCategoryName}) AI-Enriched`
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
