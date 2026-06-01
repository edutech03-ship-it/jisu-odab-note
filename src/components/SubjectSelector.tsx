'use client';

import { Subject } from '@/types';

const SUBJECTS: { name: Subject; emoji: string; bg: string; active: string }[] = [
  { name: '국어', emoji: '📖', bg: 'bg-rose-100',    active: 'bg-rose-400 text-white' },
  { name: '영어', emoji: '🌍', bg: 'bg-sky-100',     active: 'bg-sky-500 text-white' },
  { name: '수학', emoji: '📐', bg: 'bg-violet-100',  active: 'bg-violet-400 text-white' },
  { name: '역사', emoji: '🏛️', bg: 'bg-amber-100',  active: 'bg-amber-400 text-white' },
  { name: '과학', emoji: '🔬', bg: 'bg-emerald-100', active: 'bg-emerald-400 text-white' },
];

interface Props {
  selected: Subject | null;
  onSelect: (s: Subject) => void;
}

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
      {SUBJECTS.map(({ name, emoji, bg, active }) => {
        const isActive = selected === name;
        return (
          <button
            key={name}
            onClick={() => onSelect(name)}
            className={`subject-btn flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-base cursor-pointer
              ${isActive ? active : `${bg} text-gray-700`}
              ${!isActive ? 'hover:shadow-md' : 'active'}
            `}
          >
            <span className="text-xl">{emoji}</span>
            <span>{name}</span>
            {isActive && <span className="text-sm">✓</span>}
          </button>
        );
      })}
    </div>
  );
}
