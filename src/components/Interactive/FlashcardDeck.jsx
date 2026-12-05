import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
  CheckCircle2,
  Brain,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function FlashcardDeck({ flashcards = [], unitTitle = '' }) {
  const [cards, setCards] = useState(flashcards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState({});

  useEffect(() => {
    setCards(flashcards);
    setCurrentIndex(0);
    setFlipped(false);
    setMastered({});
  }, [flashcards]);

  if (!cards.length) return null;

  const currentCard = cards[currentIndex];
  const masteredCount = Object.values(mastered).filter(Boolean).length;

  const handleNext = () => {
    setFlipped(false);
    setCurrentIndex((i) => (i + 1) % cards.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setCurrentIndex((i) => (i - 1 + cards.length) % cards.length);
  };

  const handleShuffle = () => {
    const copy = [...cards];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setCards(copy);
    setCurrentIndex(0);
    setFlipped(false);
  };

  const toggleMastered = () => {
    const cardKey = currentCard.id || currentCard.question;
    setMastered((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }));
  };

  const isMastered = Boolean(mastered[currentCard.id || currentCard.question]);

  return (
    <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Active-Recall Flashcards
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {unitTitle ? `${unitTitle} · ` : ''}
              Card {currentIndex + 1} of {cards.length} · {masteredCount} mastered
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle
          </button>
          <button
            type="button"
            onClick={toggleMastered}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              isMastered
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isMastered ? 'Mastered' : 'Mark Mastered'}
          </button>
        </div>
      </div>

      {/* 3D Flip Card */}
      <div
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            setFlipped((f) => !f);
          } else if (e.key === 'ArrowRight') {
            handleNext();
          } else if (e.key === 'ArrowLeft') {
            handlePrev();
          }
        }}
        className="perspective-1000 cursor-pointer select-none"
      >
        <div
          className={`relative min-h-[210px] w-full transition-transform duration-500 transform-style-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className="backface-hidden absolute inset-0 rounded-2xl border-2 border-teal-600/20 dark:border-teal-500/30 bg-gradient-to-br from-slate-50 to-teal-50/40 dark:from-slate-800/80 dark:to-teal-950/30 p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                Question · Click to Flip
              </span>
              {currentCard.tag && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {currentCard.tag}
                </span>
              )}
            </div>
            <div className="text-center text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed my-auto px-2">
              <FormattedText text={currentCard.question} />
            </div>
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <RotateCw className="w-3.5 h-3.5" />
              Tap or press Space to reveal answer
            </div>
          </div>

          {/* Back */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl border-2 border-emerald-600/30 dark:border-emerald-500/40 bg-gradient-to-br from-teal-700 to-emerald-800 text-white p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-100">
                Answer
              </span>
              <span className="text-[11px] text-teal-100/80">
                Click to flip back
              </span>
            </div>
            <div className="text-center text-sm sm:text-base font-medium leading-relaxed my-auto px-2">
              <FormattedText
                text={currentCard.answer}
                className="[&_strong]:text-amber-200 [&_em]:text-teal-100"
              />
            </div>
            <div className="text-center text-[11px] text-teal-100/80">
              Use ← / → arrows to navigate
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrev}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <div className="flex items-center gap-1.5">
          {cards.map((c, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Go to card ${idx + 1}`}
              onClick={() => {
                setFlipped(false);
                setCurrentIndex(idx);
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === currentIndex
                  ? 'w-6 bg-teal-600 dark:bg-teal-400'
                  : mastered[c.id || c.question]
                  ? 'w-2 bg-emerald-400'
                  : 'w-2 bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-colors cursor-pointer"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default FlashcardDeck;
