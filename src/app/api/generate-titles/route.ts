import { OpenAI } from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { primaryKeyword, secondaryKeyword, count, tone } = await req.json();

    if (!primaryKeyword) {
      return NextResponse.json({ error: "Primary keyword is required" }, { status: 400 });
    }

    const prompt = `
      SEO 전문가로서 블로그 제목을 생성해주세요.
      
      대상 키워드: ${primaryKeyword}
      보조 키워드: ${secondaryKeyword || "없음"}
      개수: ${count || 5}개
      톤앤매너: ${tone || "Professional"}
      언어: 한국어
      
      규칙:
      1. 클릭률(CTR)이 높은 매력적인 제목이어야 합니다.
      2. 주요 키워드는 반드시 포함되어야 합니다.
      3. 리스트 형식(7가지, TOP 10 등)이나 흥미를 유발하는 질문/충격적인 사실 형식을 섞어서 제안해주세요.
      4. 결과는 추가 설명 없이 제목 리스트만 한 줄씩 출력해주세요.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "당신은 세계 최고의 SEO 마케팅 전문가입니다." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
    });

    const content = response.choices[0].message.content || "";
    const titles = content.split("\n").filter(line => line.trim().length > 0).map(line => line.replace(/^\d+\.\s*/, "").trim());

    return NextResponse.json({ titles });
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate titles" }, { status: 500 });
  }
}
