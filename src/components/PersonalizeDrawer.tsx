import {useEffect, useRef, useState, ChangeEvent, FormEvent} from 'react';
import {Check, Copy, ImagePlus, RotateCcw, X} from 'lucide-react';
import {KeepsakeData} from '../types/keepsake';
import {compressImageFile, encodeShareableHash} from '../data/defaultKeepsake';

interface PersonalizeDrawerProps {
  open: boolean;
  data: KeepsakeData;
  onClose: () => void;
  onSave: (updated: KeepsakeData) => void;
  onReset: () => void;
}

type DrawerTab = 'details' | 'letter' | 'share';

export function PersonalizeDrawer({
  open,
  data,
  onClose,
  onSave,
  onReset,
}: PersonalizeDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('details');
  const [herName, setHerName] = useState(data.herName);
  const [myName, setMyName] = useState(data.myName);
  const [startedDate, setStartedDate] = useState(data.startedDate);
  const [firstMetPlace, setFirstMetPlace] = useState(data.firstMetPlace);
  const [heroHeadline, setHeroHeadline] = useState(data.heroHeadline);
  const [heroLead, setHeroLead] = useState(data.heroLead);
  const [heroPhotoUrl, setHeroPhotoUrl] = useState(data.heroPhotoUrl);
  const [heroPhotoCaption, setHeroPhotoCaption] = useState(data.heroPhotoCaption);

  const [letterGreeting, setLetterGreeting] = useState(data.letterGreeting);
  const [letterBodyText, setLetterBodyText] = useState(data.letterParagraphs.join('\n\n'));
  const [letterSignOff, setLetterSignOff] = useState(data.letterSignOff);
  const [letterPostscript, setLetterPostscript] = useState(data.letterPostscript);

  const [copiedLink, setCopiedLink] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const heroInputRef = useRef<HTMLInputElement>(null);

  // Sync draft fields whenever drawer opens
  useEffect(() => {
    if (!open) return;
    setHerName(data.herName);
    setMyName(data.myName);
    setStartedDate(data.startedDate);
    setFirstMetPlace(data.firstMetPlace);
    setHeroHeadline(data.heroHeadline);
    setHeroLead(data.heroLead);
    setHeroPhotoUrl(data.heroPhotoUrl);
    setHeroPhotoCaption(data.heroPhotoCaption);
    setLetterGreeting(data.letterGreeting);
    setLetterBodyText(data.letterParagraphs.join('\n\n'));
    setLetterSignOff(data.letterSignOff);
    setLetterPostscript(data.letterPostscript);
    setConfirmReset(false);
    setCopiedLink(false);
    setSavedFeedback(false);
  }, [open, data]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const buildUpdatedData = (): KeepsakeData => {
    const paragraphs = letterBodyText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    return {
      ...data,
      herName: herName.trim() || data.herName,
      myName: myName.trim() || data.myName,
      startedDate: startedDate || data.startedDate,
      firstMetPlace: firstMetPlace.trim() || data.firstMetPlace,
      heroHeadline: heroHeadline.trim() || data.heroHeadline,
      heroLead: heroLead.trim() || data.heroLead,
      heroPhotoUrl: heroPhotoUrl || data.heroPhotoUrl,
      heroPhotoCaption: heroPhotoCaption.trim() || data.heroPhotoCaption,
      letterGreeting: letterGreeting.trim() || `My dearest ${herName.trim() || data.herName},`,
      letterParagraphs: paragraphs.length > 0 ? paragraphs : data.letterParagraphs,
      letterSignOff: letterSignOff.trim() || 'Always yours,',
      letterPostscript: letterPostscript.trim(),
    };
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const updated = buildUpdatedData();
    onSave(updated);
    setSavedFeedback(true);
    window.setTimeout(() => {
      setSavedFeedback(false);
      onClose();
    }, 450);
  };

  const handleHeroPhotoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoBusy(true);
    try {
      const compressed = await compressImageFile(file, 1400, 0.84);
      setHeroPhotoUrl(compressed);
    } finally {
      setPhotoBusy(false);
    }
  };

  const handleCopyShareLink = async () => {
    const updated = buildUpdatedData();
    onSave(updated);
    const hash = encodeShareableHash(updated);
    const baseUrl = window.location.origin + window.location.pathname;
    const fullUrl = `${baseUrl}${hash}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      // Fallback if clipboard API is restricted
      window.history.replaceState(null, '', hash);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalize your keepsake website"
      className="fixed inset-0 z-50 flex justify-end bg-[#141110]/55"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-[#FAF8F5] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E4DDD4] px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#1E1918]">
              Personalize This Gift
            </h2>
            <p className="mt-0.5 text-xs text-[#665B57]">
              Make every name, date, photo, and word uniquely yours.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalization panel"
            className="flex h-10 w-10 items-center justify-center rounded-md text-[#665B57] transition-colors hover:bg-[#F2EFEA] hover:text-[#1E1918]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="border-b border-[#E4DDD4] px-6 py-3">
          <div role="tablist" className="grid grid-cols-3 gap-1 rounded-lg bg-[#E9E3DA] p-1">
            {(
              [
                {id: 'details', label: 'Details & Photo'},
                {id: 'letter', label: 'Love Letter'},
                {id: 'share', label: 'Share Link'},
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-[#1E1918] shadow-xs'
                      : 'text-[#665B57] hover:text-[#1E1918]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSave} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {activeTab === 'details' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p-her" className="block text-xs font-medium text-[#665B57]">
                      Her name
                    </label>
                    <input
                      id="p-her"
                      type="text"
                      value={herName}
                      onChange={(e) => setHerName(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="p-me" className="block text-xs font-medium text-[#665B57]">
                      Your name
                    </label>
                    <input
                      id="p-me"
                      type="text"
                      value={myName}
                      onChange={(e) => setMyName(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p-date" className="block text-xs font-medium text-[#665B57]">
                      Day you started / first met
                    </label>
                    <input
                      id="p-date"
                      type="date"
                      value={startedDate}
                      onChange={(e) => setStartedDate(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="p-place" className="block text-xs font-medium text-[#665B57]">
                      Where you first met
                    </label>
                    <input
                      id="p-place"
                      type="text"
                      value={firstMetPlace}
                      onChange={(e) => setFirstMetPlace(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="p-headline" className="block text-xs font-medium text-[#665B57]">
                    Opening headline
                  </label>
                  <textarea
                    id="p-headline"
                    rows={2}
                    value={heroHeadline}
                    onChange={(e) => setHeroHeadline(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="p-lead" className="block text-xs font-medium text-[#665B57]">
                    Opening message
                  </label>
                  <textarea
                    id="p-lead"
                    rows={3}
                    value={heroLead}
                    onChange={(e) => setHeroLead(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>

                <div className="border-t border-[#E4DDD4] pt-5">
                  <p className="text-xs font-medium text-[#665B57]">Cover photograph</p>
                  <div className="mt-2 flex items-center gap-4">
                    <img
                      src={heroPhotoUrl}
                      alt="Cover preview"
                      className="h-20 w-28 rounded-md border border-[#E4DDD4] object-cover"
                    />
                    <div className="flex-1">
                      <input
                        ref={heroInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleHeroPhotoChange}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => heroInputRef.current?.click()}
                        disabled={photoBusy}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#D8CFC4] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1E1918] transition-colors hover:border-[#8C2336] hover:text-[#8C2336]"
                      >
                        <ImagePlus className="h-4 w-4" />
                        <span>{photoBusy ? 'Preparing...' : 'Replace Cover Photo'}</span>
                      </button>
                      <p className="mt-1.5 text-xs text-[#8C807B]">
                        Upload a photo of the two of you from your device.
                      </p>
                    </div>
                  </div>

                  <label htmlFor="p-caption" className="mt-4 block text-xs font-medium text-[#665B57]">
                    Cover photo caption
                  </label>
                  <input
                    id="p-caption"
                    type="text"
                    value={heroPhotoCaption}
                    onChange={(e) => setHeroPhotoCaption(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {activeTab === 'letter' && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="p-greeting" className="block text-xs font-medium text-[#665B57]">
                    Letter greeting
                  </label>
                  <input
                    id="p-greeting"
                    type="text"
                    value={letterGreeting}
                    onChange={(e) => setLetterGreeting(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="p-body" className="block text-xs font-medium text-[#665B57]">
                    Letter paragraphs (separate paragraphs with a blank line)
                  </label>
                  <textarea
                    id="p-body"
                    rows={10}
                    value={letterBodyText}
                    onChange={(e) => setLetterBodyText(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p-signoff" className="block text-xs font-medium text-[#665B57]">
                      Sign-off
                    </label>
                    <input
                      id="p-signoff"
                      type="text"
                      value={letterSignOff}
                      onChange={(e) => setLetterSignOff(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="p-ps" className="block text-xs font-medium text-[#665B57]">
                      Postscript (P.S.)
                    </label>
                    <input
                      id="p-ps"
                      type="text"
                      value={letterPostscript}
                      onChange={(e) => setLetterPostscript(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'share' && (
              <div className="space-y-6">
                <div className="rounded-xl border border-[#E4DDD4] bg-white p-5">
                  <h3 className="font-serif text-xl font-medium text-[#1E1918]">
                    Send her your personalized link
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#665B57]">
                    This creates a custom link containing your names, start date, opening message, and full love letter so she opens her personalized version right away.
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#8C2336] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#701A2A]"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Shareable Link</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-xl border border-[#E4DDD4] bg-white p-5">
                  <h3 className="font-serif text-xl font-medium text-[#1E1918]">
                    Start fresh
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#665B57]">
                    Restore the original sample text, timeline, photos, and date ideas on this device.
                  </p>

                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D8CFC4] px-4 py-2 text-sm font-medium text-[#665B57] transition-colors hover:border-[#8C2336] hover:text-[#8C2336]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Restore Sample Content</span>
                    </button>
                  ) : (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onReset();
                          setConfirmReset(false);
                          onClose();
                        }}
                        className="min-h-[40px] rounded-md bg-[#8C2336] px-4 py-2 text-sm font-medium text-white hover:bg-[#701A2A]"
                      >
                        Yes, Restore Sample
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="min-h-[40px] rounded-md px-3 py-2 text-sm font-medium text-[#665B57] hover:text-[#1E1918]"
                      >
                        Keep Mine
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Footer Actions */}
          <div className="flex items-center justify-between border-t border-[#E4DDD4] bg-[#FAF8F5] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-md px-4 py-2 text-sm font-medium text-[#665B57] hover:text-[#1E1918]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#8C2336] px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-[#701A2A]"
            >
              {savedFeedback ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Saved</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
