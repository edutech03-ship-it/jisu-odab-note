'use client';

const COUNTS = [1, 2, 3, 5, 7, 10];

interface Props {
  count: number;
  onCountChange: (n: number) => void;
}

export default function ProblemSettings({ count, onCountChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      {COUNTS.map((n) => {
        const isSelected = count === n;
        return (
          <button
            key={n}
            onClick={() => onCountChange(n)}
            className={`count-btn w-14 h-14 rounded-2xl font-bold text-lg cursor-pointer transition-all
              ${isSelected
                ? 'selected bg-sky-400 text-white shadow-lg'
                : 'bg-sky-100 text-sky-700 hover:bg-sky-200'
              }
            `}
          >
            {n}개
          </button>
        );
      })}
      <span className="text-gray-600 text-sm ml-2 flex items-center gap-1">
        선택: <span className="font-bold text-sky-600">{count}개</span>
      </span>
    </div>
  );
}
