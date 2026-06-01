'use client';

import { AnalysisResult, Subject, Difficulty } from '@/types';

const DIFFICULTY_STARS: Record<Difficulty, { stars: string; color: string; label: string }> = {
  '상': { stars: '★★★', color: 'text-red-500',     label: '어려워요' },
  '중': { stars: '★★☆', color: 'text-amber-500',   label: '보통이에요' },
  '하': { stars: '★☆☆', color: 'text-emerald-500', label: '쉬워요' },
};

const SUBJECT_COLOR: Record<string, string> = {
  '국어': 'bg-rose-500',
  '영어': 'bg-sky-500',
  '수학': 'bg-violet-500',
  '과학': 'bg-emerald-500',
  '역사': 'bg-amber-500',
};

interface Props {
  result: AnalysisResult;
  subject: Subject;
}

export default function ResultDisplay({ result, subject }: Props) {
  const diff = DIFFICULTY_STARS[result.difficulty];

  return (
    <div className="space-y-6 fade-in-up">
      {/* 주제 + 난이도 */}
      <div className="result-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`${SUBJECT_COLOR[subject]} text-white text-sm font-bold px-3 py-1 rounded-full`}>
                {subject}
              </span>
              <span className="text-gray-600 text-sm">주제 분석</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">📚 {result.topic}</h3>
          </div>
          <div className="text-center bg-sky-50 rounded-2xl px-5 py-3">
            <p className="text-xs text-gray-600 mb-1">난이도</p>
            <p className={`text-2xl font-bold ${diff.color}`}>{diff.stars}</p>
            <p className={`text-sm font-semibold ${diff.color}`}>{result.difficulty} · {diff.label}</p>
          </div>
        </div>

        {/* 핵심 개념 */}
        <div>
          <p className="text-sm font-semibold text-sky-700 mb-2">🔑 핵심 개념</p>
          <div className="flex flex-wrap gap-2">
            {result.concepts.map((c, i) => (
              <span
                key={i}
                className="bg-gradient-to-r from-sky-100 to-blue-100 text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium border border-sky-200"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 유사 문제 */}
      <div className="result-card p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
          <span className="bg-sky-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">📝</span>
          유사 문제 {result.problems.length}개
        </h3>
        <div className="space-y-5">
          {result.problems.map((problem, idx) => (
            <div key={idx} className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-5 border border-sky-100">
              <div className="flex items-start gap-3 mb-3">
                <span className="bg-sky-400 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-gray-900 font-medium leading-relaxed">{problem.question}</p>
              </div>

              {problem.choices && problem.choices.length > 0 && (
                <div className="ml-10 space-y-1.5 mb-3">
                  {problem.choices.map((choice, ci) => {
                    const isAnswer = problem.answer.includes(choice.substring(0, 3)) ||
                                     choice.trim() === problem.answer.trim();
                    return (
                      <div
                        key={ci}
                        className={`text-sm px-3 py-1.5 rounded-lg ${
                          isAnswer
                            ? 'bg-sky-200 text-sky-900 font-semibold border border-sky-300'
                            : 'text-gray-700'
                        }`}
                      >
                        {choice}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="ml-10 space-y-1">
                <div className="flex items-start gap-2">
                  <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">정답</span>
                  <span className="text-sm text-gray-800 font-semibold">{problem.answer}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">해설</span>
                  <span className="text-sm text-gray-700 leading-relaxed">{problem.explanation}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 빈칸 채우기 */}
      <div className="result-card p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
          <span className="bg-teal-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">✏️</span>
          핵심 개념 빈칸 채우기 ({result.fillInBlank.length}문제)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {result.fillInBlank.map((item, idx) => (
            <div key={idx} className="bg-gradient-to-br from-teal-50 to-sky-50 rounded-2xl p-4 border border-teal-100">
              <div className="flex items-start gap-2 mb-3">
                <span className="bg-teal-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {idx + 1}
                </span>
                <p className="text-gray-800 text-sm leading-relaxed">{item.sentence}</p>
              </div>
              <div className="ml-8 flex items-center gap-2">
                <span className="text-xs font-bold text-teal-700 bg-teal-100 px-2 py-0.5 rounded-full">정답</span>
                <span className="text-sm font-bold text-teal-800">{item.answer}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 하단 */}
      <div className="text-center py-6">
        <p className="text-sky-600 text-sm font-medium">📘 공부 열심히 해요! 지수 파이팅! ✨</p>
      </div>
    </div>
  );
}
