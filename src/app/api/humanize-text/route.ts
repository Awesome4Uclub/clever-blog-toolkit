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

    const prompt = `
      다음은 AI가 생성한 한국어 블로그 글의 일부입니다. 
      이 글을 '사람이 직접 쓴 것 같은' 자연스럽고 따뜻한 느낌으로 다시 작성해주세요 (Humanizing).
      
      [AI 이미지 제거 및 휴머나이징 규칙]
      1. "우선", "그리고", "추가적으로", "결론적으로" 같은 지나치게 형식적인 연결어 사용을 줄이거나 더 자연스럽게(예: "먼저", "또 하나는", "마지막으로") 바꿔주세요.
      2. 문장 구조를 다양하게 만들어주세요 (단문과 복문을 적절히 혼합).
      3. 독자에게 직접 이야기하는 듯한 말투(~해요, ~인 것 같아요)를 섞어서 친근함을 더해주세요.
      4. 적절한 감탄사나 경험적 추임새(사실 저도, 알고 보면 등)를 한두 군데 추가해주세요.
      5. 원문이 긴 경우 적절히 문단을 나누어 가독성을 높여주세요.
      
      본문:
      ${content}
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "당신은 자연스러운 한국어 문장을 구사하는 전문 에디터입니다." },
        { role: "user", content: prompt }
      ],
      temperature: 0.8,
    });

    const humanized = response.choices[0].message.content || "";

    return NextResponse.json({ humanized });
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    return NextResponse.json({ error: error.message || "Failed to humanize text" }, { status: 500 });
  }
}
