import {useEffect, useRef, useState, ChangeEvent, FormEvent} from 'react';
import {ChevronLeft, ChevronRight, ImagePlus, Trash2, X} from 'lucide-react';
import {MemoryPhoto} from '../types/keepsake';
import {compressImageFile, getRelativeReadableDate} from '../data/defaultKeepsake';
import {ArchivalImage} from './ArchivalImage';

interface MemoryGalleryProps {
  memories: MemoryPhoto[];
  onAddMemory: (memory: Omit<MemoryPhoto, 'id' | 'figureNumber'>) => void;
  onRemoveMemory: (id: string) => void;
}

export function MemoryGallery({memories, onAddMemory, onRemoveMemory}: MemoryGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoDate, setPhotoDate] = useState('');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [previewDataUrl, setPreviewDataUrl] = useState<string>('');
  const [uploadError, setUploadError] = useState<string>('');
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, memories.length]);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setIsCompressing(true);
    try {
      const compressed = await compressImageFile(file, 1100, 0.8);
      setPreviewDataUrl(compressed);
    } catch {
      setUploadError('Could not load that image. Please try a JPG or PNG file.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleUploadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!previewDataUrl || !photoTitle.trim()) {
      setUploadError('Please choose a photo and give this memory a title.');
      return;
    }
    onAddMemory({
      title: photoTitle.trim(),
      dateLabel:
        photoDate.trim() ||
        new Date().toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}),
      location: photoLocation.trim() || 'Together',
      caption: photoCaption.trim() || 'A favorite moment kept here forever.',
      imageUrl: previewDataUrl,
      aspect: 'standard',
    });
    setPhotoTitle('');
    setPhotoDate('');
    setPhotoLocation('');
    setPhotoCaption('');
    setPreviewDataUrl('');
    setUploadError('');
    setShowUploadModal(false);
  };

  const activePhoto = activeIndex !== null ? memories[activeIndex] : null;

  return (
    <section
      id="memories"
      className="border-y border-[#E4DDD4] bg-[#F2EFEA]/65 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#8C2336]">Chapter 02 · Visual Keepsakes</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1E1918] lg:text-4xl">
              Moments worth framing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#665B57]">
              Select any photograph to open it in full view, or upload your own photos from your phone to make this gallery completely yours.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowUploadModal(true)}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-md border border-[#D8CFC4] bg-white px-4 py-2 text-sm font-medium text-[#1E1918] whitespace-nowrap shrink-0 transition-colors hover:border-[#8C2336] hover:text-[#8C2336] sm:self-auto"
          >
            <ImagePlus className="h-4 w-4" />
            <span>Add a Photo</span>
          </button>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {memories.map((memory, idx) => {
            // Bento proportions for the first 4 items, clean 6-col rhythm for additions
            let spanClass = 'md:col-span-6';
            let aspectClass = 'aspect-[4/3]';
            if (idx === 0) {
              spanClass = 'md:col-span-7';
              aspectClass = 'aspect-[4/3]';
            } else if (idx === 1) {
              spanClass = 'md:col-span-5';
              aspectClass = 'aspect-[4/3] md:aspect-[3/4] md:h-full';
            } else if (idx === 2) {
              spanClass = 'md:col-span-7';
              aspectClass = 'aspect-[4/3]';
            } else if (idx === 3) {
              spanClass = 'md:col-span-5';
              aspectClass = 'aspect-square md:aspect-[4/3]';
            }

            return (
              <figure key={memory.id} className={`group flex flex-col ${spanClass}`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-full overflow-hidden rounded-xl border border-[#E4DDD4] bg-white text-left focus-visible:ring-2 focus-visible:ring-[#8C2336] ${aspectClass}`}
                >
                  <ArchivalImage
                    src={memory.imageUrl}
                    alt={`${memory.title} — ${memory.caption}`}
                    fallbackTitle={memory.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <p className="text-xs font-medium text-white/90">View full frame</p>
                  </div>
                </button>

                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-serif text-xl font-medium text-[#1E1918]">
                      {memory.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#665B57]">
                      <span>{memory.figureNumber}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{memory.dateLabel}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{memory.location}</span>
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141110]/95 p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-[#FAF8F5] lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex flex-1 items-center justify-center bg-[#1E1918] min-h-[280px] max-h-[60vh] lg:max-h-[85vh]">
              <ArchivalImage
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                fallbackTitle={activePhoto.title}
                className="max-h-full max-w-full object-contain"
              />
              {memories.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + memories.length) % memories.length)
                    }
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() => setActiveIndex((activeIndex + 1) % memories.length)}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex w-full flex-col justify-between p-6 lg:w-80 lg:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#8C2336]">
                    {activePhoto.figureNumber} of {String(memories.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    onClick={() => setActiveIndex(null)}
                    className="flex h-10 w-10 items-center justify-center rounded-md text-[#665B57] transition-colors hover:bg-[#F2EFEA] hover:text-[#1E1918]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-medium text-[#1E1918]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-xs text-[#8C807B]">
                  {activePhoto.dateLabel} · {activePhoto.location}
                </p>
                <p className="mt-5 font-serif text-lg italic leading-relaxed text-[#665B57]">
                  “{activePhoto.caption}”
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#E4DDD4] pt-4">
                <span className="text-xs text-[#8C807B]">Use arrow keys to browse</span>
                {memories.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      onRemoveMemory(activePhoto.id);
                      setActiveIndex(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#665B57] transition-colors hover:text-[#8C2336]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {showUploadModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add a memory photograph"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141110]/70 p-4"
          onClick={() => setShowUploadModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-[#E4DDD4] bg-[#FAF8F5] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium text-[#1E1918]">
                Frame a new photograph
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowUploadModal(false)}
                className="flex h-10 w-10 items-center justify-center rounded-md text-[#665B57] hover:bg-[#F2EFEA] hover:text-[#1E1918]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="mt-5 space-y-4">
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#C9BFB3] bg-white px-4 py-6 text-center transition-colors hover:border-[#8C2336]"
                >
                  {previewDataUrl ? (
                    <img
                      src={previewDataUrl}
                      alt="Selected preview"
                      className="max-h-44 rounded-md object-cover"
                    />
                  ) : (
                    <>
                      <ImagePlus className="h-6 w-6 text-[#8C2336]" strokeWidth={1.5} />
                      <span className="mt-2 text-sm font-medium text-[#1E1918]">
                        {isCompressing ? 'Preparing photograph...' : 'Choose a photo from your device'}
                      </span>
                      <span className="mt-1 text-xs text-[#8C807B]">
                        Saved privately in your browser
                      </span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <label htmlFor="mem-title" className="block text-xs font-medium text-[#665B57]">
                  Title
                </label>
                <input
                  id="mem-title"
                  type="text"
                  required
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="Rainy Sunday Bookstore"
                  className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="mem-date" className="block text-xs font-medium text-[#665B57]">
                    Date
                  </label>
                  <input
                    id="mem-date"
                    type="text"
                    value={photoDate}
                    onChange={(e) => setPhotoDate(e.target.value)}
                    placeholder={getRelativeReadableDate(0)}
                    className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="mem-loc" className="block text-xs font-medium text-[#665B57]">
                    Location
                  </label>
                  <input
                    id="mem-loc"
                    type="text"
                    value={photoLocation}
                    onChange={(e) => setPhotoLocation(e.target.value)}
                    placeholder="Downtown"
                    className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mem-caption" className="block text-xs font-medium text-[#665B57]">
                  Caption
                </label>
                <textarea
                  id="mem-caption"
                  rows={2}
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder="Write what made this moment special..."
                  className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-white px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                />
              </div>

              {uploadError && (
                <p role="alert" className="text-xs font-medium text-[#8C2336]">
                  {uploadError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="min-h-[40px] rounded-md px-4 py-2 text-sm font-medium text-[#665B57] hover:text-[#1E1918]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCompressing}
                  className="min-h-[40px] rounded-md bg-[#8C2336] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#701A2A] disabled:opacity-50"
                >
                  Add to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
