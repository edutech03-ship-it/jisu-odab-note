import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const SYSTEM_PROMPT = `당신은 대한민국 중학교 과목 전문 교사입니다. 업로드된 시험 문제 이미지를 분석하고 유사 문제를 생성합니다.
반드시 JSON 형식으로만 응답하고, JSON 외의 텍스트는 절대 포함하지 마세요.`;

function buildUserPrompt(subject: string, count: number): string {
  return `이 이미지는 중학교 ${subject} 과목 시험 문제입니다.

다음 순서로 작업을 수행하고 JSON으로 응답해주세요:

1. 이 문제의 단원명과 주제를 파악하세요 (topic)
2. 관련 핵심 개념 5~8개를 정리하세요 (concepts)
3. 난이도를 "상", "중", "하" 중 하나로 평가하세요 (difficulty)
4. 이 문제와 유사한 새로운 문제 ${count}개를 만들어주세요 (problems)
   - 객관식이면 ①②③④⑤ 선택지 포함
   - 각 문제에 정답과 해설을 포함
5. 이 단원의 핵심 개념 빈칸 채우기 문제를 정확히 10개 만들어주세요 (fillInBlank)
   - 형식: "(  ) 안에 알맞은 말을 쓰시오. [문장 내용]" 형태로 작성

다음 JSON 형식으로만 응답하세요:
{
  "topic": "단원명 - 세부 주제",
  "concepts": ["개념1", "개념2", "개념3", "개념4", "개념5"],
  "difficulty": "상 또는 중 또는 하",
  "problems": [
    {
      "question": "문제 내용을 구체적으로 작성하세요.",
      "choices": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "② 정답 선택지",
      "explanation": "이 문제의 정답이 ②인 이유를 설명하세요."
    }
  ],
  "fillInBlank": [
    {
      "sentence": "(  ) 안에 알맞은 말을 쓰시오. 예시 문장에서 (  )은/는 중요한 개념입니다.",
      "answer": "정답 단어"
    }
  ]
}`;
}

export async function POST(req: NextRequest) {
  try {
    const { image, subject, count } = await req.json();

    if (!image || !subject || !count) {
      return NextResponse.json({ error: '필수 데이터가 없습니다.' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API 키가 설정되지 않았습니다. .env.local 파일을 확인해주세요.' },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const base64Data = image.includes(',') ? image.split(',')[1] : image;
    const mimeType = image.includes('data:') ? image.split(';')[0].replace('data:', '') : 'image/jpeg';

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64Data}`,
                detail: 'high',
              },
            },
            {
              type: 'text',
              text: buildUserPrompt(subject, count),
            },
          ],
        },
      ],
      max_tokens: 4000,
      temperature: 0.7,
    });

    const content = response.choices[0]?.message?.content ?? '';

    const jsonMatch =
      content.match(/```json\s*([\s\S]*?)\s*```/) ||
      content.match(/```\s*([\s\S]*?)\s*```/) ||
      content.match(/(\{[\s\S]*\})/);

    const jsonStr = jsonMatch ? jsonMatch[1] : content;

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(jsonStr);
    } catch {
      return NextResponse.json(
        { error: 'AI 응답을 파싱하는 데 실패했습니다. 다시 시도해주세요.' },
        { status: 500 }
      );
    }

    return NextResponse.json(parsed);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
