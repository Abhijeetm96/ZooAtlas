import React, { useState, useMemo, useEffect } from 'react';
import {
  Brain,
  Bookmark,
  CheckCircle2,
  Sparkles,
  Clock,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  RotateCw,
  ArrowRight,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { MnemonicCard } from '../Interactive/MnemonicCard';
import { GlossaryWorkspace } from '../Revision/GlossaryWorkspace';

export function RevisionCentre({
  units,
  mode = 'revision', // 'flashcards' | 'bookmarks' | 'revision'
  revisedTopics,
  bookmarks,
  recentTopics = [],
  flashcardRatings = {},
  onRateFlashcard,
  onSelectTopic,
}) {
  const [selectedUnitId, setSelectedUnitId] = useState('all');
  const [onlyDifficult, setOnlyDifficult] = useState(false);
  const [revisionView, setRevisionView] = useState('deck'); // 'deck' | 'glossary'

  const deck = useMemo(() => {
    const all = units.flatMap((u) =>
      (u.flashcards || []).map((fc) => ({
        ...fc,
        unitId: u.id,
        unitNumber: u.number,
      }))
    );
    return all.filter((c) => {
      if (selectedUnitId !== 'all' && c.unitId !== selectedUnitId) return false;
      if (onlyDifficult && flashcardRatings[c.id] !== 'difficult') return false;
      return true;
    });
  }, [units, selectedUnitId, onlyDifficult, flashcardRatings]);

  const [cards, setCards] = useState(deck);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setCards(deck);
    setIndex(0);
    setFlipped(false);
  }, [deck]);

  const currentCard = cards[index] || null;

  const revisedList = useMemo(() => {
    const list = [];
    for (const u of units) {
      for (const t of u.topics || []) {
        if (revisedTopics[t.id]) {
          list.push({ unit: u, topic: t });
        }
      }
    }
    return list;
  }, [units, revisedTopics]);

  const bookmarkedList = useMemo(() => {
    const list = [];
    for (const u of units) {
      for (const t of u.topics || []) {
        if (bookmarks[t.id]) {
          list.push({ unit: u, topic: t });
        }
      }
    }
    return list;
  }, [units, bookmarks]);

  const difficultCount = Object.values(flashcardRatings).filter(
    (r) => r === 'difficult'
  ).length;
  const easyCount = Object.values(flashcardRatings).filter(
    (r) => r === 'easy'
  ).length;

  const allMnemonics = useMemo(
    () =>
      units.flatMap((u) =>
        (u.mnemonics || []).map((m) => ({ ...m, unitNumber: u.number }))
      ),
    [units]
  );

  const handleShuffle = () => {
    const copy = [...cards];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setCards(copy);
    setIndex(0);
    setFlipped(false);
  };

  if (mode === 'bookmarks') {
    return (
      <div className="space-y-6">
        <header>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
            Zoology Atlas · Saved Topics
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#203B35] dark:text-white">
            Bookmarks
          </h1>
          <p className="text-sm text-[#657C72] dark:text-[#9DB3A8] mt-1">
            {bookmarkedList.length} bookmarked topic{bookmarkedList.length === 1 ? '' : 's'} for quick exam review.
          </p>
        </header>

        {bookmarkedList.length === 0 ? (
          <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-8 text-center space-y-2">
            <Bookmark className="w-8 h-8 text-[#657C72] mx-auto" />
            <div className="font-heading text-base font-bold text-[#203B35] dark:text-white">
              No bookmarks yet
            </div>
            <p className="text-xs text-[#657C72] dark:text-[#9DB3A8]">
              Open any topic page and click &ldquo;Bookmark&rdquo; to save it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookmarkedList.map(({ unit, topic }) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => onSelectTopic(unit.id, topic.id)}
                className="text-left rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 hover:border-[#40976D] transition-colors flex items-start justify-between gap-3 cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#40976D]">
                    Unit {unit.number} · {unit.shortTitle}
                  </span>
                  <div className="font-heading text-sm font-bold text-[#203B35] dark:text-white mt-1">
                    <FormattedText text={topic.title} />
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#40976D] shrink-0 mt-1" />
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
          Zoology Atlas · Active Recall
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#203B35] dark:text-white">
          {mode === 'flashcards' ? 'Flashcards Studio' : 'Revision Centre'}
        </h1>
        <p className="text-sm text-[#657C72] dark:text-[#9DB3A8] mt-1">
          Rate cards as Easy, Medium, or Difficult and review your revised topics, bookmarks, mnemonics, and scientific glossary.
        </p>

        <div className="mt-4 inline-flex rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-1">
          <button
            type="button"
            onClick={() => setRevisionView('deck')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              revisionView === 'deck'
                ? 'bg-[#123E33] text-white'
                : 'text-[#657C72] dark:text-[#9DB3A8]'
            }`}
          >
            Flashcards & Mnemonics
          </button>
          <button
            type="button"
            onClick={() => setRevisionView('glossary')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              revisionView === 'glossary'
                ? 'bg-[#123E33] text-white'
                : 'text-[#657C72] dark:text-[#9DB3A8]'
            }`}
          >
            Scientific Glossary
          </button>
        </div>
      </header>

      {revisionView === 'glossary' ? (
        <GlossaryWorkspace onOpenTopic={onSelectTopic} />
      ) : (
        <>

      {/* Flashcard Active Recall Studio */}
      <section className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Brain className="w-5 h-5 text-[#40976D]" />
            <div>
              <h2 className="font-heading text-base font-bold text-[#203B35] dark:text-white">
                Active-Recall Flashcards
              </h2>
              <p className="text-xs text-[#657C72] dark:text-[#9DB3A8]">
                {cards.length > 0 ? `Card ${index + 1} of ${cards.length}` : '0 cards'} · {easyCount} Easy · {difficultCount} Difficult
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedUnitId}
              onChange={(e) => setSelectedUnitId(e.target.value)}
              aria-label="Filter flashcards by unit"
              className="rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5] dark:bg-[#162B24] px-3 py-1.5 text-xs font-semibold text-[#203B35] dark:text-[#E6EFEA]"
            >
              <option value="all">All 8 Units</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  Unit {u.number}: {u.shortTitle}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setOnlyDifficult((d) => !d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                onlyDifficult
                  ? 'bg-[#DC2626] text-white border-[#DC2626]'
                  : 'bg-[#F5F7F5] dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] border-[#E0E7E1] dark:border-[#20382F]'
              }`}
            >
              Difficult Only ({difficultCount})
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E0E7E1] dark:border-[#20382F] text-[#203B35] dark:text-[#E6EFEA] cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </button>
          </div>
        </div>

        {currentCard ? (
          <>
            <div
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                } else if (e.key === 'ArrowRight') {
                  setFlipped(false);
                  setIndex((i) => (i + 1) % cards.length);
                } else if (e.key === 'ArrowLeft') {
                  setFlipped(false);
                  setIndex((i) => (i - 1 + cards.length) % cards.length);
                }
              }}
              className="perspective-1000 cursor-pointer select-none"
            >
              <div
                className={`relative min-h-[220px] w-full transition-transform duration-500 transform-style-3d ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                <div className="backface-hidden absolute inset-0 rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5] dark:bg-[#162B24] p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
                    <span>Unit {currentCard.unitNumber} · {currentCard.tag || 'Recall'}</span>
                    <span>Click or Space to flip</span>
                  </div>
                  <div className="text-center text-base sm:text-lg font-bold text-[#203B35] dark:text-white my-auto px-2">
                    <FormattedText text={currentCard.question} />
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-xs text-[#657C72] dark:text-[#9DB3A8]">
                    <RotateCw className="w-3.5 h-3.5" />
                    Reveal Answer
                  </div>
                </div>

                <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl bg-[#123E33] text-white p-6 flex flex-col justify-between">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#D8EDB9]">
                    Answer
                  </div>
                  <div className="text-center text-sm sm:text-base font-medium leading-relaxed my-auto px-2">
                    <FormattedText
                      text={currentCard.answer}
                      className="[&_strong]:text-[#D8EDB9] [&_em]:text-[#D8EDB9]"
                    />
                  </div>
                  <div className="text-center text-[11px] text-[#D8EDB9]/80">
                    Rate recall difficulty below
                  </div>
                </div>
              </div>
            </div>

            {/* Rating & Prev/Next */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                {[
                  { id: 'easy', label: 'Easy', cls: 'border-[#16A34A] text-[#16A34A] bg-emerald-50 dark:bg-emerald-950/30' },
                  { id: 'medium', label: 'Medium', cls: 'border-[#D97706] text-[#D97706] bg-amber-50 dark:bg-amber-950/30' },
                  { id: 'difficult', label: 'Difficult', cls: 'border-[#DC2626] text-[#DC2626] bg-rose-50 dark:bg-rose-950/30' },
                ].map((r) => {
                  const active = flashcardRatings[currentCard.id] === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onRateFlashcard?.(currentCard.id, r.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? r.cls
                          : 'border-[#E0E7E1] dark:border-[#20382F] text-[#657C72] dark:text-[#9DB3A8] hover:border-[#40976D]'
                      }`}
                    >
                      {r.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i - 1 + cards.length) % cards.length);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E0E7E1] dark:border-[#20382F] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i + 1) % cards.length);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#123E33] text-white cursor-pointer"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="py-8 text-center text-sm text-[#657C72]">
            No flashcards match this filter.
          </div>
        )}
      </section>

      {/* Revision Dashboard Summary (when in Revision Centre mode) */}
      {mode === 'revision' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 space-y-2">
              <div className="flex items-center gap-2 font-heading text-sm font-bold text-[#203B35] dark:text-white">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                Revised Topics ({revisedList.length})
              </div>
              {revisedList.length === 0 ? (
                <p className="text-xs text-[#657C72]">Mark topics as revised while studying.</p>
              ) : (
                <div className="space-y-1 max-h-40 overflow-y-auto">
                  {revisedList.map(({ unit, topic }) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onSelectTopic(unit.id, topic.id)}
                      className="w-full text-left text-xs text-[#40976D] hover:underline truncate block cursor-pointer"
                    >
                      U{unit.number}: <FormattedText text={topic.title} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 space-y-2">
              <div className="flex items-center gap-2 font-heading text-sm font-bold text-[#203B35] dark:text-white">
                <Bookmark className="w-4 h-4 text-[#40976D]" />
                Bookmarked ({bookmarkedList.length})
              </div>
              {bookmarkedList.length === 0 ? (
                <p className="text-xs text-[#657C72]">Bookmark topics for rapid final review.</p>
              ) : (
                <div className="space-y-1 max-h-40 overflow-y-auto">
                  {bookmarkedList.map(({ unit, topic }) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onSelectTopic(unit.id, topic.id)}
                      className="w-full text-left text-xs text-[#40976D] hover:underline truncate block cursor-pointer"
                    >
                      U{unit.number}: <FormattedText text={topic.title} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 space-y-2">
              <div className="flex items-center gap-2 font-heading text-sm font-bold text-[#203B35] dark:text-white">
                <Clock className="w-4 h-4 text-[#D97706]" />
                Recently Accessed ({recentTopics.length})
              </div>
              {recentTopics.length === 0 ? (
                <p className="text-xs text-[#657C72]">Your recent study history appears here.</p>
              ) : (
                <div className="space-y-1 max-h-40 overflow-y-auto">
                  {recentTopics.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onSelectTopic(item.unitId, item.topicId)}
                      className="w-full text-left text-xs text-[#40976D] hover:underline truncate block cursor-pointer"
                    >
                      U{item.unitNumber}: <FormattedText text={item.title} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* All Mnemonics */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              <h2 className="font-heading text-lg font-bold text-[#203B35] dark:text-white">
                All Memory Shortcuts &amp; Mnemonics ({allMnemonics.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allMnemonics.map((mn) => (
                <MnemonicCard key={mn.id} mnemonic={mn} />
              ))}
            </div>
          </div>
        </>
      )}
        </>
      )}
    </div>
  );
}

export default RevisionCentre;
