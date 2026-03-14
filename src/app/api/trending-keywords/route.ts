import { NextResponse } from "next/server";

export async function GET() {
  // Mock data for Trending Keywords (Simulating high-traffic SEO trends)
  const trendingKeywords = [
    { rank: 1, keyword: "AI 부업", target: "side-hustle", change: "up", volume: "High" },
    { rank: 2, keyword: "챗GPT 활용법", target: "ai-tips", change: "up", volume: "High" },
    { rank: 3, keyword: "블로그 수익화", target: "monetization", change: "stable", volume: "High" },
    { rank: 4, keyword: "퍼스널 브랜딩", target: "branding", change: "up", volume: "Medium" },
    { rank: 5, keyword: "디지털 노마드", target: "digital-nomad", change: "down", volume: "Medium" },
    { rank: 6, keyword: "유튜브 알고리즘", target: "youtube", change: "up", volume: "High" },
    { rank: 7, keyword: "지식 창업", target: "knowledge-biz", change: "stable", volume: "Medium" },
    { rank: 8, keyword: "1인 마케팅", target: "marketing", change: "up", volume: "Medium" },
    { rank: 9, keyword: "인스타그램 릴스", target: "social-media", change: "up", volume: "High" },
    { rank: 10, keyword: "자동화 수익", target: "automation", change: "stable", volume: "Medium" },
    { rank: 11, keyword: "노코드 툴", target: "nocode", change: "up", volume: "Low" },
    { rank: 12, keyword: "스마트스토어", target: "e-commerce", change: "down", volume: "High" },
    { rank: 13, keyword: "온라인 강의", target: "course", change: "stable", volume: "Medium" },
    { rank: 14, keyword: "재택근무 알바", target: "remote-job", change: "up", volume: "Medium" },
    { rank: 15, keyword: "전자책 출판", target: "ebook", change: "stable", volume: "Low" },
    { rank: 16, keyword: "미드저니 프롬프트", target: "ai-art", change: "up", volume: "Low" },
    { rank: 17, keyword: "커뮤니티 비즈니스", target: "community", change: "stable", volume: "Low" },
    { rank: 18, keyword: "뉴스레터 구독", target: "newsletter", change: "up", volume: "Medium" },
    { rank: 19, keyword: "경제적 자유", target: "fire-movement", change: "down", volume: "Medium" },
    { rank: 20, keyword: "워케이션", target: "workation", change: "stable", volume: "Low" },
  ];

  return NextResponse.json({
    date: new Date().toISOString().split('T')[0],
    keywords: trendingKeywords
  });
}
