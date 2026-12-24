import {formatReadableDate} from '../data/defaultKeepsake';

interface FooterProps {
  herName: string;
  myName: string;
  startedDate: string;
  onOpenPersonalize: () => void;
}

export function Footer({herName, myName, startedDate, onOpenPersonalize}: FooterProps) {
  return (
    <footer className="border-t border-[#E4DDD4] bg-[#FAF8F5]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-serif text-2xl font-medium text-[#1E1918]">
            For {herName}, from {myName}
          </p>
          <p className="mt-1 text-xs text-[#8C807B]">
            Yours, Always · Beginning {formatReadableDate(startedDate)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#665B57]">
          <a href="#top" className="transition-colors hover:text-[#1E1918]">
            Back to Top
          </a>
          <a href="#love-letter" className="transition-colors hover:text-[#1E1918]">
            Read Letter
          </a>
          <button
            type="button"
            onClick={onOpenPersonalize}
            className="font-medium text-[#8C2336] transition-colors hover:text-[#701A2A]"
          >
            Personalize
          </button>
        </div>
      </div>
    </footer>
  );
}
