import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface HeaderProps {
  onOpenPersonalize: () => void;
}

const NAV_ITEMS = [
  {label: 'Our Story', href: '#our-story'},
  {label: 'Memories', href: '#memories'},
  {label: 'Love Letter', href: '#love-letter'},
  {label: 'Date Ideas', href: '#reasons-and-dates'},
];

export function Header({onOpenPersonalize}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DDD4] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#1E1918] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          Yours, Always
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#665B57]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#1E1918] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#8C2336] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPersonalize}
            className="min-h-[40px] rounded-md bg-[#8C2336] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#701A2A]"
          >
            Personalize
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-[#1E1918] hover:bg-[#F2EFEA]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#E4DDD4] bg-[#FAF8F5] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium text-[#1E1918] hover:text-[#8C2336]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
