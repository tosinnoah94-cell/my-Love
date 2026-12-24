import {useState, FormEvent} from 'react';
import {MailOpen, Send} from 'lucide-react';
import {KeepsakeData, PartnerReply} from '../types/keepsake';
import {GENERATED_IMAGES, formatReadableDate} from '../data/defaultKeepsake';
import {ArchivalImage} from './ArchivalImage';

interface LoveLetterSectionProps {
  data: KeepsakeData;
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
  onAddReply: (reply: Omit<PartnerReply, 'id' | 'createdAt'>) => void;
}

export function LoveLetterSection({
  data,
  isOpen,
  onToggleOpen,
  onAddReply,
}: LoveLetterSectionProps) {
  const [replyAuthor, setReplyAuthor] = useState(data.herName);
  const [replyMessage, setReplyMessage] = useState('');
  const [showReplyBox, setShowReplyBox] = useState(false);

  const handleReplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!replyMessage.trim()) return;
    onAddReply({
      author: replyAuthor.trim() || data.herName,
      message: replyMessage.trim(),
    });
    setReplyMessage('');
    setShowReplyBox(false);
  };

  return (
    <section id="love-letter" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium text-[#8C2336]">Chapter 03 · A Personal Note</p>
        <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1E1918] lg:text-4xl">
          A note written just for you
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#665B57]">
          Nothing over the top—just what I wanted to tell you after today. Open the envelope to read it.
        </p>
      </div>

      {!isOpen ? (
        /* Sealed Archival Envelope */
        <div className="mx-auto mt-12 max-w-xl">
          <button
            type="button"
            onClick={() => onToggleOpen(true)}
            className="group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#DDD4C7] bg-[#F5F1EB] px-8 py-16 text-center transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C7B9A8] sm:py-20"
          >
            {/* Subtle envelope flap geometry via SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 220"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-0 h-40 w-full text-[#DDD4C7]"
            >
              <path
                d="M0 0 L300 165 L600 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>

            {/* Wax Seal */}
            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#8C2336] text-[#FAF8F5] shadow-sm transition-transform duration-200 group-hover:scale-105">
              <span className="font-serif text-2xl italic">
                {data.herName.charAt(0).toUpperCase()}
              </span>
            </div>

            <p className="relative z-10 mt-6 font-serif text-2xl font-medium text-[#1E1918]">
              For {data.herName}
            </p>
            <p className="relative z-10 mt-1 text-xs text-[#665B57]">
              From {data.myName} · Written with love
            </p>

            <span className="relative z-10 mt-8 inline-flex items-center gap-2 rounded-md bg-[#8C2336] px-5 py-2.5 text-sm font-medium text-white transition-colors group-hover:bg-[#701A2A]">
              <MailOpen className="h-4 w-4" />
              <span>Open Letter</span>
            </span>
          </button>
        </div>
      ) : (
        /* Unfolded Archival Letter Canvas */
        <div className="animate-letter-reveal mx-auto mt-12 max-w-3xl">
          <article className="rounded-xl border border-[#E4DDD4] bg-white px-7 py-10 sm:px-14 sm:py-14">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DDD4] pb-6">
              <div className="text-xs text-[#8C807B]">
                <span>To {data.herName}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Since {formatReadableDate(data.startedDate)}</span>
              </div>
              <button
                type="button"
                onClick={() => onToggleOpen(false)}
                className="text-xs font-medium text-[#665B57] underline-offset-4 hover:text-[#8C2336] hover:underline"
              >
                Fold Envelope
              </button>
            </div>

            <div className="mx-auto mt-10 max-w-prose">
              <p className="font-serif text-3xl font-medium italic text-[#1E1918]">
                {data.letterGreeting}
              </p>

              <div className="mt-7 space-y-6 text-[16px] leading-[1.85] text-[#2D2624]">
                {data.letterParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'editorial-dropcap' : ''}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-12 flex flex-col justify-between gap-8 border-t border-[#E4DDD4] pt-8 sm:flex-row sm:items-end">
                <div>
                  <p className="font-serif text-xl italic text-[#665B57]">{data.letterSignOff}</p>
                  <p className="mt-1 font-serif text-3xl font-medium text-[#1E1918]">
                    {data.myName}
                  </p>
                  {data.letterPostscript && (
                    <p className="mt-4 max-w-md font-serif text-base italic text-[#665B57]">
                      {data.letterPostscript}
                    </p>
                  )}
                </div>

                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E4DDD4]">
                  <ArchivalImage
                    src={GENERATED_IMAGES.flowers}
                    alt="Burgundy garden roses tied with ivory silk ribbon"
                    fallbackTitle="Roses"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </article>

          {/* Interactive Note Back for Her */}
          <div className="mt-6">
            {data.replies.length > 0 && (
              <div className="mb-4 space-y-3">
                {data.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="rounded-xl border border-[#E4DDD4] bg-[#F2EFEA]/70 px-6 py-5"
                  >
                    <p className="font-serif text-lg italic leading-relaxed text-[#1E1918]">
                      “{reply.message}”
                    </p>
                    <p className="mt-2 text-xs text-[#665B57]">
                      — {reply.author} · {reply.createdAt}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {!showReplyBox ? (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setReplyAuthor(data.herName);
                    setShowReplyBox(true);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D8CFC4] bg-white px-4 py-2 text-sm font-medium text-[#1E1918] transition-colors hover:border-[#8C2336] hover:text-[#8C2336]"
                >
                  <Send className="h-4 w-4" />
                  <span>Write a Note Back</span>
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleReplySubmit}
                className="rounded-xl border border-[#E4DDD4] bg-white p-6"
              >
                <h3 className="font-serif text-xl font-medium text-[#1E1918]">
                  Leave a reply on this page
                </h3>
                <div className="mt-4 space-y-3">
                  <div>
                    <label htmlFor="reply-author" className="block text-xs font-medium text-[#665B57]">
                      Your name
                    </label>
                    <input
                      id="reply-author"
                      type="text"
                      value={replyAuthor}
                      onChange={(e) => setReplyAuthor(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none sm:max-w-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="reply-msg" className="block text-xs font-medium text-[#665B57]">
                      Your note
                    </label>
                    <textarea
                      id="reply-msg"
                      rows={3}
                      required
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      placeholder="Write something sweet to keep right under the letter..."
                      className="mt-1 w-full rounded-md border border-[#E4DDD4] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1E1918] focus:border-[#8C2336] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowReplyBox(false)}
                    className="min-h-[40px] rounded-md px-4 py-2 text-sm font-medium text-[#665B57] hover:text-[#1E1918]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-md bg-[#8C2336] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#701A2A]"
                  >
                    Pin Note
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
