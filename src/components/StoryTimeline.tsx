import {useState, FormEvent} from 'react';
import {ChevronDown, ChevronUp, Plus} from 'lucide-react';
import {StoryChapter} from '../types/keepsake';
import {getRelativeReadableDate} from '../data/defaultKeepsake';

interface StoryTimelineProps {
  chapters: StoryChapter[];
  herName: string;
  onAddChapter: (chapter: Omit<StoryChapter, 'id' | 'number'>) => void;
}

export function StoryTimeline({chapters, herName, onAddChapter}: StoryTimelineProps) {
  const [expandedId, setExpandedId] = useState<string | null>(chapters[0]?.id ?? null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [dateLabel, setDateLabel] = useState('');
  const [location, setLocation] = useState('');
  const [summary, setSummary] = useState('');
  const [detailNote, setDetailNote] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    onAddChapter({
      title: title.trim(),
      dateLabel: dateLabel.trim() || 'A Favorite Day',
      location: location.trim() || 'Together',
      summary: summary.trim(),
      detailNote: detailNote.trim() || summary.trim(),
    });
    setTitle('');
    setDateLabel('');
    setLocation('');
    setSummary('');
    setDetailNote('');
    setShowAddForm(false);
  };

  return (
    <section id="our-story" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Rail */}
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-[#8C2336]">Chapter 01 · Our Timeline</p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1E1918] lg:text-4xl">
            How our story began
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#665B57]">
            The moments that turned a first hello with {herName} into my favorite chapter. Select any moment to read the memory behind it.
          </p>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="mt-7 inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D8CFC4] bg-white px-4 py-2 text-sm font-medium text-[#1E1918] whitespace-nowrap transition-colors hover:border-[#8C2336] hover:text-[#8C2336]"
          >
            <Plus className="h-4 w-4" />
            <span>{showAddForm ? 'Cancel' : 'Add a Milestone'}</span>
          </button>
        </div>

        {/* Right Editorial Index List */}
        <div className="lg:col-span-8">
          {showAddForm && (
            <form
              onSubmit={handleSubmit}
              className="mb-8 rounded-xl border border-[#E4DDD4] bg-white p-6"
            >
              <h3 className="font-serif text-xl font-medium text-[#1E1918]">
                Record a new chapter
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ch-title" className="block text-xs font-medium text-[#665B57]">
                    Milestone title
                  </label>
                  <input
                    id="ch-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Our First Road Trip"
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1E1918] placeholder:text-[#8C807B] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ch-date" className="block text-xs font-medium text-[#665B57]">
                    Date
                  </label>
                  <input
                    id="ch-date"
                    type="text"
                    value={dateLabel}
                    onChange={(e) => setDateLabel(e.target.value)}
                    placeholder={getRelativeReadableDate(0)}
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1E1918] placeholder:text-[#8C807B] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ch-location" className="block text-xs font-medium text-[#665B57]">
                    Place
                  </label>
                  <input
                    id="ch-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Coastal Highway & Harbor Café"
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1E1918] placeholder:text-[#8C807B] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ch-summary" className="block text-xs font-medium text-[#665B57]">
                    Short summary
                  </label>
                  <input
                    id="ch-summary"
                    type="text"
                    required
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Singing along to old records with the windows down."
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1E1918] placeholder:text-[#8C807B] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ch-note" className="block text-xs font-medium text-[#665B57]">
                    Personal memory note
                  </label>
                  <textarea
                    id="ch-note"
                    rows={3}
                    value={detailNote}
                    onChange={(e) => setDetailNote(e.target.value)}
                    placeholder="Write the little detail you never want to forget..."
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1E1918] placeholder:text-[#8C807B] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="min-h-[40px] rounded-md px-4 py-2 text-sm font-medium text-[#665B57] hover:text-[#1E1918]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-md bg-[#8C2336] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#701A2A]"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-[#E4DDD4] border-y border-[#E4DDD4]">
            {chapters.map((chapter) => {
              const isExpanded = expandedId === chapter.id;
              return (
                <article key={chapter.id} className="py-6 first:pt-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : chapter.id)}
                    aria-expanded={isExpanded}
                    className="group flex w-full items-start justify-between gap-6 text-left"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-serif text-xl text-[#8C2336] tabular-nums">
                        {chapter.number}.
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl font-medium text-[#1E1918] transition-colors group-hover:text-[#8C2336]">
                          {chapter.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#8C807B]">
                          <span>{chapter.dateLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{chapter.location}</span>
                        </div>
                        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#665B57]">
                          {chapter.summary}
                        </p>
                      </div>
                    </div>

                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#665B57] transition-colors group-hover:bg-[#F2EFEA] group-hover:text-[#1E1918]">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="mt-4 ml-10 rounded-lg bg-[#F2EFEA] px-5 py-4">
                      <p className="font-serif text-lg italic leading-relaxed text-[#1E1918]">
                        “{chapter.detailNote}”
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
