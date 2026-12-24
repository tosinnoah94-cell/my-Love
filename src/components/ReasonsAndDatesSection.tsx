import {useMemo, useState, FormEvent} from 'react';
import {Check, ChevronLeft, ChevronRight, Heart, Plus, Shuffle} from 'lucide-react';
import {DateIdea, LoveReason, ReasonCategory} from '../types/keepsake';

interface ReasonsAndDatesSectionProps {
  herName: string;
  reasons: LoveReason[];
  dateIdeas: DateIdea[];
  onToggleReasonFavorite: (id: string) => void;
  onAddReason: (text: string, category: ReasonCategory) => void;
  onToggleDateCompleted: (id: string) => void;
  onAddDateIdea: (title: string, mood: string, note: string) => void;
}

const CATEGORIES: Array<'All' | ReasonCategory> = ['All', 'Little Things', 'Your Smile', 'Us'];

export function ReasonsAndDatesSection({
  herName,
  reasons,
  dateIdeas,
  onToggleReasonFavorite,
  onAddReason,
  onToggleDateCompleted,
  onAddDateIdea,
}: ReasonsAndDatesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ReasonCategory>('All');
  const [reasonIndex, setReasonIndex] = useState(0);
  const [showAddReason, setShowAddReason] = useState(false);
  const [newReasonText, setNewReasonText] = useState('');
  const [newReasonCat, setNewReasonCat] = useState<ReasonCategory>('Little Things');

  const [pickedDateId, setPickedDateId] = useState<string | null>(null);
  const [showAddDate, setShowAddDate] = useState(false);
  const [newDateTitle, setNewDateTitle] = useState('');
  const [newDateMood, setNewDateMood] = useState('');
  const [newDateNote, setNewDateNote] = useState('');

  const filteredReasons = useMemo(() => {
    if (selectedCategory === 'All') return reasons;
    return reasons.filter((r) => r.category === selectedCategory);
  }, [reasons, selectedCategory]);

  const safeIndex = filteredReasons.length > 0 ? reasonIndex % filteredReasons.length : 0;
  const currentReason = filteredReasons[safeIndex] ?? null;

  const handleCategoryChange = (cat: 'All' | ReasonCategory) => {
    setSelectedCategory(cat);
    setReasonIndex(0);
  };

  const handleShuffleReason = () => {
    if (filteredReasons.length <= 1) return;
    let next = Math.floor(Math.random() * filteredReasons.length);
    if (next === safeIndex) {
      next = (safeIndex + 1) % filteredReasons.length;
    }
    setReasonIndex(next);
  };

  const handleAddReasonSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newReasonText.trim()) return;
    onAddReason(newReasonText.trim(), newReasonCat);
    setNewReasonText('');
    setShowAddReason(false);
    setSelectedCategory('All');
    setReasonIndex(reasons.length);
  };

  const handlePickDate = () => {
    const upcoming = dateIdeas.filter((d) => !d.completed);
    const pool = upcoming.length > 0 ? upcoming : dateIdeas;
    if (pool.length === 0) return;
    const candidates = pool.length > 1 ? pool.filter((d) => d.id !== pickedDateId) : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    setPickedDateId(chosen.id);
  };

  const handleAddDateSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newDateTitle.trim()) return;
    onAddDateIdea(
      newDateTitle.trim(),
      newDateMood.trim() || 'Whenever we want',
      newDateNote.trim() || 'Just the two of us.'
    );
    setNewDateTitle('');
    setNewDateMood('');
    setNewDateNote('');
    setShowAddDate(false);
  };

  const pickedDate = dateIdeas.find((d) => d.id === pickedDateId) ?? null;
  const completedCount = dateIdeas.filter((d) => d.completed).length;

  return (
    <section
      id="reasons-and-dates"
      className="border-t border-[#E4DDD4] bg-[#F2EFEA]/65 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Reasons I Adore You */}
          <div className="flex flex-col lg:col-span-6">
            <p className="text-xs font-medium text-[#8C2336]">Chapter 04 · Small Truths</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1E1918] lg:text-4xl">
              Things I already like about you, {herName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#665B57]">
              Flip through anytime you want a smile, or add new ones as we go.
            </p>

            {/* Segmented Interactive Category Filter */}
            <div
              role="tablist"
              aria-label="Filter reasons by category"
              className="mt-6 inline-flex flex-wrap gap-1 self-start rounded-lg bg-[#E9E3DA] p-1"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(cat)}
                    className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-[#1E1918] shadow-xs'
                        : 'text-[#665B57] hover:text-[#1E1918]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Reason Card */}
            <div className="mt-6 flex min-h-[260px] flex-col justify-between rounded-xl border border-[#E4DDD4] bg-white p-7 sm:p-9">
              {currentReason ? (
                <>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-[#8C807B] tabular-nums">
                      Card {String(safeIndex + 1).padStart(2, '0')} of{' '}
                      {String(filteredReasons.length).padStart(2, '0')} · {currentReason.category}
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleReasonFavorite(currentReason.id)}
                      aria-label={
                        currentReason.favorited ? 'Remove from favorites' : 'Save as favorite'
                      }
                      aria-pressed={currentReason.favorited}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        currentReason.favorited
                          ? 'bg-[#F7ECEE] text-[#8C2336]'
                          : 'text-[#665B57] hover:bg-[#F2EFEA] hover:text-[#1E1918]'
                      }`}
                    >
                      <Heart
                        className="h-4 w-4"
                        fill={currentReason.favorited ? 'currentColor' : 'none'}
                      />
                      <span>{currentReason.favorited ? 'Favorite' : 'Save'}</span>
                    </button>
                  </div>

                  <p className="my-8 font-serif text-2xl font-medium leading-snug text-[#1E1918] sm:text-3xl">
                    “{currentReason.text}”
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DDD4] pt-5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous reason"
                        onClick={() =>
                          setReasonIndex(
                            (safeIndex - 1 + filteredReasons.length) % filteredReasons.length
                          )
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DDD4] text-[#1E1918] transition-colors hover:border-[#8C2336] hover:text-[#8C2336]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next reason"
                        onClick={() => setReasonIndex((safeIndex + 1) % filteredReasons.length)}
                        className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DDD4] text-[#1E1918] transition-colors hover:border-[#8C2336] hover:text-[#8C2336]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleShuffleReason}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#8C2336] px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#701A2A]"
                    >
                      <Shuffle className="h-4 w-4" />
                      <span>Draw Another</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <p className="font-serif text-xl text-[#665B57]">No reasons in this category yet.</p>
                </div>
              )}
            </div>

            {/* Add Reason Inline Control */}
            <div className="mt-4">
              {!showAddReason ? (
                <button
                  type="button"
                  onClick={() => setShowAddReason(true)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#665B57] transition-colors hover:text-[#8C2336]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add another reason</span>
                </button>
              ) : (
                <form
                  onSubmit={handleAddReasonSubmit}
                  className="rounded-xl border border-[#E4DDD4] bg-white p-5"
                >
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="new-reason" className="block text-xs font-medium text-[#665B57]">
                        New reason
                      </label>
                      <input
                        id="new-reason"
                        type="text"
                        required
                        value={newReasonText}
                        onChange={(e) => setNewReasonText(e.target.value)}
                        placeholder="How you hum quietly while making tea..."
                        className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <select
                        aria-label="Reason category"
                        value={newReasonCat}
                        onChange={(e) => setNewReasonCat(e.target.value as ReasonCategory)}
                        className="rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                      >
                        <option value="Little Things">Little Things</option>
                        <option value="Your Smile">Your Smile</option>
                        <option value="Us">Us</option>
                      </select>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddReason(false)}
                          className="min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium text-[#665B57] hover:text-[#1E1918]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="min-h-[38px] rounded-md bg-[#8C2336] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#701A2A]"
                        >
                          Save Reason
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Our Date Night Jar */}
          <div className="flex flex-col lg:col-span-6">
            <p className="text-xs font-medium text-[#8C2336]">Chapter 05 · What Comes Next</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1E1918] lg:text-4xl">
              Our date night jar
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#665B57]">
              Can’t decide what to do this weekend? Let the jar pick our next evening, and check them off as we go.
            </p>

            {/* Primary Draw Action + Status */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePickDate}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1E1918] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#8C2336]"
              >
                <Shuffle className="h-4 w-4" />
                <span>Pick Tonight’s Date</span>
              </button>

              <span className="text-xs text-[#665B57] tabular-nums">
                {completedCount} of {dateIdeas.length} done together
              </span>
            </div>

            {/* Highlighted Picked Date */}
            {pickedDate && (
              <div className="animate-letter-reveal mt-5 rounded-xl border border-[#8C2336]/30 bg-[#F7ECEE] p-5">
                <p className="text-xs font-medium text-[#8C2336]">
                  Selected for our next date · {pickedDate.mood}
                </p>
                <p className="mt-1.5 font-serif text-2xl font-medium text-[#1E1918]">
                  {pickedDate.title}
                </p>
                <p className="mt-1 text-sm text-[#665B57]">{pickedDate.note}</p>
              </div>
            )}

            {/* Curated Date List */}
            <div className="mt-6 divide-y divide-[#E4DDD4] rounded-xl border border-[#E4DDD4] bg-white">
              {dateIdeas.map((idea) => {
                const isPicked = idea.id === pickedDateId;
                return (
                  <div
                    key={idea.id}
                    className={`flex items-start gap-4 px-5 py-4 transition-colors ${
                      isPicked ? 'bg-[#F7ECEE]/45' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleDateCompleted(idea.id)}
                      aria-label={
                        idea.completed
                          ? `Mark "${idea.title}" as upcoming`
                          : `Mark "${idea.title}" as done together`
                      }
                      aria-pressed={idea.completed}
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        idea.completed
                          ? 'border-[#8C2336] bg-[#8C2336] text-white'
                          : 'border-[#C9BFB3] bg-white text-transparent hover:border-[#8C2336]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p
                          className={`font-serif text-lg font-medium ${
                            idea.completed ? 'text-[#8C807B] line-through' : 'text-[#1E1918]'
                          }`}
                        >
                          {idea.title}
                        </p>
                        <span className="text-xs text-[#8C807B]">
                          {idea.completed && idea.completedAt
                            ? `Done · ${idea.completedAt}`
                            : idea.mood}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#665B57]">{idea.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Date Idea Inline Control */}
            <div className="mt-4">
              {!showAddDate ? (
                <button
                  type="button"
                  onClick={() => setShowAddDate(true)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#665B57] transition-colors hover:text-[#8C2336]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add a date idea</span>
                </button>
              ) : (
                <form
                  onSubmit={handleAddDateSubmit}
                  className="rounded-xl border border-[#E4DDD4] bg-white p-5"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="date-title" className="block text-xs font-medium text-[#665B57]">
                        Date idea
                      </label>
                      <input
                        id="date-title"
                        type="text"
                        required
                        value={newDateTitle}
                        onChange={(e) => setNewDateTitle(e.target.value)}
                        placeholder="Pottery Class & Wine"
                        className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3 py-2 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="date-mood" className="block text-xs font-medium text-[#665B57]">
                        When / Vibe
                      </label>
                      <input
                        id="date-mood"
                        type="text"
                        value={newDateMood}
                        onChange={(e) => setNewDateMood(e.target.value)}
                        placeholder="Saturday afternoon"
                        className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3 py-2 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="date-note" className="block text-xs font-medium text-[#665B57]">
                        Little detail
                      </label>
                      <input
                        id="date-note"
                        type="text"
                        value={newDateNote}
                        onChange={(e) => setNewDateNote(e.target.value)}
                        placeholder="Make mugs for each other's morning coffee."
                        className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3 py-2 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddDate(false)}
                      className="min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium text-[#665B57] hover:text-[#1E1918]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="min-h-[38px] rounded-md bg-[#8C2336] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#701A2A]"
                    >
                      Add to Jar
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
