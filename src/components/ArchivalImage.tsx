import {useState} from 'react';
import {Heart} from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ArchivalImage({src, alt, fallbackTitle, className = ''}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EFEA] via-[#EBE5DC] to-[#E4DCD2] p-8 text-center text-[#665B57] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Heart className="mb-3 h-6 w-6 text-[#8C2336]/60" strokeWidth={1.5} />
        <p className="font-serif text-lg italic text-[#1E1918]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
