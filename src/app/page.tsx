'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUpload from '@/components/ImageUpload';
import ProblemSettings from '@/components/ProblemSettings';
import ResultDisplay from '@/components/ResultDisplay';
import { Subject, AnalysisResult } from '@/types';

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [image, setImage] = useState<string>('');
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canGenerate = !!subject && !!image && !loading;

  const handleGenerate = async () => {
    if (!canGenerate) {
      if (!subject) { setError('과목을 먼저 선택해주세요!'); return; }
      if (!image)   { setError('문제 사진을 올려주세요! 📸'); return; }
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, subject, count }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? '문제 생성에 실패했습니다.');
      setResult(data);
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-10">

        {/* 헤더 */}
        <header className="text-center mb-10">
          <div className="text-7xl mb-4 float-1 inline-block">📘</div>
          <h1
            className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text mb-3"
            style={{ backgroundImage: 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 50%, #38BDF8 100%)' }}
          >
            지수의 오답노트
          </h1>
          <p className="text-sky-700 text-sm font-medium">
            문제 사진을 올리면 AI가 비슷한 유형의 문제를 만들어줘요!
          </p>
        </header>

        {/* Step 1 - 과목 선택 */}
        <section className="bg-white/60 backdrop-blur-md rounded-3xl p-6 mb-4 shadow-sm border border-white/80">
          <h2 className="text-sm font-bold text-sky-700 mb-4 flex items-center gap-2">
            <span className="bg-sky-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">1</span>
            과목 선택
          </h2>
          <SubjectSelector selected={subject} onSelect={setSubject} />
        </section>

        {/* Step 2 - 사진 업로드 */}
        <section className="bg-white/60 backdrop-blur-md rounded-3xl p-6 mb-4 shadow-sm border border-white/80">
          <h2 className="text-sm font-bold text-sky-700 mb-4 flex items-center gap-2">
            <span className="bg-sky-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">2</span>
            문제 사진 업로드
          </h2>
          <ImageUpload onUpload={setImage} uploaded={image} />
        </section>

        {/* Step 3 - 문제 개수 */}
        <section className="bg-white/60 backdrop-blur-md rounded-3xl p-6 mb-8 shadow-sm border border-white/80">
          <h2 className="text-sm font-bold text-sky-700 mb-4 flex items-center gap-2">
            <span className="bg-sky-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">3</span>
            생성할 문제 개수
          </h2>
          <ProblemSettings count={count} onCountChange={setCount} />
        </section>

        {/* 생성 버튼 */}
        <div className="text-center mb-10">
          {error && (
            <div className="mb-4 bg-red-50/80 border border-red-200 text-red-600 rounded-2xl px-5 py-3 text-sm inline-flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}
          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className="generate-btn text-white font-black text-xl py-5 px-14 rounded-full shadow-xl cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-3">
                <span className="inline-block w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                AI가 문제 만드는 중...
              </span>
            ) : (
              <span>📝 문제 생성하기</span>
            )}
          </button>
          {loading && (
            <p className="text-sky-600 text-sm mt-3 animate-pulse">
              AI가 열심히 문제를 만들고 있어요! 잠깐만요...
            </p>
          )}
        </div>

        {/* 결과 */}
        {result && (
          <div id="result-section">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-sky-300 to-transparent" />
              <span className="text-sky-600 font-bold text-sm px-3 bg-white/75 rounded-full py-1 border border-sky-200">
                🎉 문제가 완성됐어요!
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-sky-300 to-transparent" />
            </div>
            <ResultDisplay result={result} subject={subject!} />
          </div>
        )}

      </div>
    </main>
  );
}
