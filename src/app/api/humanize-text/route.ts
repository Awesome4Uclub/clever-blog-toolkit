import { OpenAI } from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { content } = await req.json();

    if (!content) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 });
    }

    const systemPrompt = `당신은 자연스러운 한국어 문장을 구사하는 전문 에디터입니다.
사용자가 제공한 AI 생성 텍스트를 분석하여 '사람이 쓴 것 같은' 자연스러운 문체로 바꾸고(Humanizing), 어떤 AI 특유의 패턴들을 식별하고 제거했는지 요약해 주세요.

[분석 및 수정 규칙]
1. 형식적인 연결어 제거: "우선", "추가적으로", "결론적으로" 등을 자연스러운 구어나 부드러운 연결어로 변경.
2. 기계적인 문장 구조 변경: 동일한 어미 반복(~입니다, ~합니다)을 피하고 문장 길이를 다양하게 조절.
3. 명사형 종결 및 피동 표현 수정: "결정되었습니다", "수행 중입니다" 같은 딱딱한 표현을 능동적이고 친근한 표현으로 수정.
4. AI 특유의 '서론-본론-결론' 정형성 탈피: 독자에게 직접 말을 거는 듯한 통찰력 있는 도입부와 자연스러운 마무리.
5. 감정 및 경험 추가: 사람이 쓴 것처럼 적절한 추임새나 주관적인 뉘앙스 추가.

응답은 반드시 아래의 JSON 형식으로만 해주세요:
{
  "humanized": "최종 수정된 본문 내용",
  "removedPatterns": [
    "제거된 구체적인 AI 패턴 1 (예: 기계적인 접속사 '추가적으로' 사용)",
    "제거된 구체적인 AI 패턴 2 (예: 과도하게 딱딱한 피동형 어미 '~되었습니다')",
    "제거된 구체적인 AI 패턴 3"
  ]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `다음 텍스트를 휴머나이징하고 제거한 패턴을 분석해줘:\n\n${content}` }
      ],
      temperature: 0.7,
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    return NextResponse.json({ error: error.message || "Failed to humanize text" }, { status: 500 });
  }
}
