import {KeepsakeData} from '../types/keepsake';

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_couple_golden_hour_1798145824022.jpg',
  coffee: '/src/assets/images/memory_coffee_morning_1798145822474.jpg',
  evening: '/src/assets/images/memory_evening_walk_1798145824149.jpg',
  picnic: '/src/assets/images/memory_seaside_picnic_1798145823368.jpg',
  flowers: '/src/assets/images/memory_floral_keepsake_1798145824550.jpg',
} as const;

export const STORAGE_KEY = 'yours_always_keepsake_v4';

export function getLocalIsoDate(daysAgo = 0): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getRelativeReadableDate(daysAgo = 0): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function createDefaultKeepsake(): KeepsakeData {
  return {
    herName: 'Anjola',
    myName: 'Tosin',
    startedDate: getLocalIsoDate(0),
    firstMetPlace: 'On campus',
    heroHeadline: 'I am really glad I finally made my move, Anjola.',
    heroLead:
      'I spent a while admiring you from afar before Oluwadunmininu finally passed your number along. Meeting you in person today proved it was worth every second—and I meant it when I said you will not regret trusting me on this one.',
    heroPhotoUrl: GENERATED_IMAGES.hero,
    heroPhotoCaption: 'Day one with you—and I am already thinking about how to top today.',
    letterGreeting: 'Hey Anjola,',
    letterParagraphs: [
      'I know we literally just started, so I want to keep this simple and honest. Before Oluwadunmininu forwarded your number, I had already been noticing you around campus for a while. Spending real time with you today instead of just texting felt easy, warm, and completely worth it.',
      'You gave me your full warning label last night—playful, a little stubborn, a handful, and someone who likes disturbing people’s peace sometimes. Good thing I don’t get tired easily. Even if you somehow watch Terrifier and Talk to Me alone in the dark without flinching, I am ready to match your energy.',
      'Hearing you say you were glad I made my move and that today left a good impression on both of us honestly made my whole week. You told me you’re trusting me on this one, so I am going to keep showing up, keep making you smile, and do my best to top today.',
    ],
    letterSignOff: 'Always,',
    letterPostscript:
      'P.S. Snacks are on me for horror movie night—and remember, your word is that my secret is safe with you if I jump first.',
    chapters: [
      {
        id: 'ch-1',
        number: '01',
        title: 'Admiring From Afar',
        dateLabel: getRelativeReadableDate(2),
        location: 'Around Campus',
        summary: 'Seeing you around campus and finally getting your number through Oluwadunmininu.',
        detailNote:
          'The very first chat started off a little rocky, I won’t lie—I almost overthought it. Really glad we kept talking past that first night.',
      },
      {
        id: 'ch-2',
        number: '02',
        title: 'Meeting “Mrs. Horror”',
        dateLabel: getRelativeReadableDate(1),
        location: 'Late-Night Chat',
        summary: 'Finding out you watch Terrifier and Talk to Me alone in the dark—and getting your official warning label.',
        detailNote:
          'Playful, a little stubborn, can be a handful, and loves disturbing people’s peace. Honestly, that banter until past 10 PM is when I knew you were going to be fun to be around.',
      },
      {
        id: 'ch-3',
        number: '03',
        title: 'Day One — Making It Official',
        dateLabel: getRelativeReadableDate(0),
        location: 'In Person on Campus',
        summary: 'Finally hanging out in real life instead of just texting, and hearing you say today was definitely worth it.',
        detailNote:
          'You said you were glad I made my move and that you’re trusting me to top today. I am holding myself to that promise.',
      },
      {
        id: 'ch-4',
        number: '04',
        title: 'Let’s See Where This Takes Us',
        dateLabel: 'Today & Onward',
        location: 'Right Here',
        summary: 'More quiet hangouts with no rush, horror movie nights, good music, and matching your pace every step of the way.',
        detailNote:
          'We are just getting started, Anjola. We can keep adding every new chapter right here as we go.',
      },
    ],
    memories: [
      {
        id: 'mem-1',
        figureNumber: 'Fig. 01',
        title: 'Slow Morning Coffee',
        dateLabel: getRelativeReadableDate(0),
        location: 'Saved for our next hangout',
        caption: 'Swap this out with our first real photo together anytime—just click Add a Photo.',
        imageUrl: GENERATED_IMAGES.coffee,
        aspect: 'wide',
      },
      {
        id: 'mem-2',
        figureNumber: 'Fig. 02',
        title: 'Evening Walk After Dusk',
        dateLabel: getRelativeReadableDate(1),
        location: 'Talking past 10 PM',
        caption: 'For the late-night chats that turned a shy hello into real laughs.',
        imageUrl: GENERATED_IMAGES.evening,
        aspect: 'tall',
      },
      {
        id: 'mem-3',
        figureNumber: 'Fig. 03',
        title: 'No-Rush Afternoon',
        dateLabel: getRelativeReadableDate(0),
        location: 'Day One',
        caption: 'Those quiet moments together where we do not even have to rush to leave.',
        imageUrl: GENERATED_IMAGES.picnic,
        aspect: 'standard',
      },
      {
        id: 'mem-4',
        figureNumber: 'Fig. 04',
        title: 'For You, Anjola',
        dateLabel: getRelativeReadableDate(0),
        location: 'From Tosin',
        caption: 'A small reminder that today really did leave a good impression on me too.',
        imageUrl: GENERATED_IMAGES.flowers,
        aspect: 'square',
      },
    ],
    reasons: [
      {
        id: 'r-1',
        text: 'How you somehow watch Terrifier and Talk to Me alone in the dark without flinching.',
        category: 'Little Things',
        favorited: true,
      },
      {
        id: 'r-2',
        text: 'Your playful energy—you keep me on my toes without even trying.',
        category: 'Us',
        favorited: true,
      },
      {
        id: 'r-3',
        text: 'The way you smiled when we finally spent real time together in person today.',
        category: 'Your Smile',
        favorited: true,
      },
      {
        id: 'r-4',
        text: 'Your honest warning label: playful, a little stubborn, and a handful—and I still want round two.',
        category: 'Little Things',
        favorited: false,
      },
      {
        id: 'r-5',
        text: 'How easy and natural it felt just being around you today with zero awkwardness.',
        category: 'Us',
        favorited: true,
      },
      {
        id: 'r-6',
        text: 'That you match my banter and keep every conversation fun.',
        category: 'Us',
        favorited: false,
      },
      {
        id: 'r-7',
        text: 'That you like disturbing people’s peace—I honestly don’t mind if it’s mine.',
        category: 'Little Things',
        favorited: false,
      },
      {
        id: 'r-8',
        text: 'That you trusted me enough to say “let’s see where this takes us.”',
        category: 'Your Smile',
        favorited: true,
      },
    ],
    dateIdeas: [
      {
        id: 'd-1',
        title: 'Horror Movie Night (Mrs. Horror’s Pick)',
        mood: 'Movie night',
        note: 'Snacks are on me. You pick the movie, and you cannot judge me if I flinch first.',
        completed: false,
      },
      {
        id: 'd-2',
        title: 'Round Two — Topping Today',
        mood: 'Next hangout',
        note: 'You said you’re trusting me on this one. Leave the plan to me.',
        completed: false,
      },
      {
        id: 'd-3',
        title: 'Quiet Hangout With Nowhere to Rush',
        mood: 'After class',
        note: 'Just spending real time together in person instead of texting.',
        completed: false,
      },
      {
        id: 'd-4',
        title: 'Playlist Swap & Evening Walk',
        mood: 'Chill evening',
        note: 'Put me on to your favorite songs and let’s grab something good to eat.',
        completed: false,
      },
      {
        id: 'd-5',
        title: 'See Who Gets Tired First',
        mood: 'Weekend night',
        note: 'Good food, late laughs, and testing out that high energy you warned me about.',
        completed: false,
      },
      {
        id: 'd-6',
        title: 'Our First Real Hangout Together',
        mood: 'Day One',
        note: 'The afternoon that made us both say today was definitely worth it.',
        completed: true,
        completedAt: getRelativeReadableDate(0),
      },
    ],
    replies: [],
  };
}

export const DEFAULT_KEEPSAKE: KeepsakeData = createDefaultKeepsake();

// Shareable payload (text-only fields so URL stays concise and fast)
interface ShareablePayload {
  h?: string; // herName
  m?: string; // myName
  d?: string; // startedDate
  p?: string; // firstMetPlace
  hl?: string; // heroHeadline
  ld?: string; // heroLead
  lg?: string; // letterGreeting
  lp?: string[]; // letterParagraphs
  ls?: string; // letterSignOff
  ps?: string; // letterPostscript
}

export function encodeShareableHash(data: KeepsakeData): string {
  const payload: ShareablePayload = {
    h: data.herName,
    m: data.myName,
    d: data.startedDate,
    p: data.firstMetPlace,
    hl: data.heroHeadline,
    ld: data.heroLead,
    lg: data.letterGreeting,
    lp: data.letterParagraphs,
    ls: data.letterSignOff,
    ps: data.letterPostscript,
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return '#gift=' + encodeURIComponent(btoa(binary));
}

export function decodeShareableHash(hash: string): Partial<KeepsakeData> | null {
  try {
    if (!hash.startsWith('#gift=')) return null;
    const encoded = decodeURIComponent(hash.slice(6));
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const payload = JSON.parse(json) as ShareablePayload;
    const partial: Partial<KeepsakeData> = {};
    if (typeof payload.h === 'string' && payload.h.trim()) partial.herName = payload.h;
    if (typeof payload.m === 'string' && payload.m.trim()) partial.myName = payload.m;
    if (typeof payload.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(payload.d)) partial.startedDate = payload.d;
    if (typeof payload.p === 'string') partial.firstMetPlace = payload.p;
    if (typeof payload.hl === 'string') partial.heroHeadline = payload.hl;
    if (typeof payload.ld === 'string') partial.heroLead = payload.ld;
    if (typeof payload.lg === 'string') partial.letterGreeting = payload.lg;
    if (Array.isArray(payload.lp) && payload.lp.every((x) => typeof x === 'string')) {
      partial.letterParagraphs = payload.lp;
    }
    if (typeof payload.ls === 'string') partial.letterSignOff = payload.ls;
    if (typeof payload.ps === 'string') partial.letterPostscript = payload.ps;
    return partial;
  } catch {
    return null;
  }
}

export function loadKeepsake(): KeepsakeData {
  const defaults = createDefaultKeepsake();
  let base: KeepsakeData = defaults;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<KeepsakeData>;
      base = {
        ...defaults,
        ...parsed,
        chapters: Array.isArray(parsed.chapters) ? parsed.chapters : defaults.chapters,
        memories: Array.isArray(parsed.memories) ? parsed.memories : defaults.memories,
        reasons: Array.isArray(parsed.reasons) ? parsed.reasons : defaults.reasons,
        dateIdeas: Array.isArray(parsed.dateIdeas) ? parsed.dateIdeas : defaults.dateIdeas,
        replies: Array.isArray(parsed.replies) ? parsed.replies : defaults.replies,
      };
    }
  } catch {
    base = defaults;
  }

  if (typeof window !== 'undefined' && window.location.hash.startsWith('#gift=')) {
    const fromHash = decodeShareableHash(window.location.hash);
    if (fromHash) {
      return {...base, ...fromHash};
    }
  }

  return base;
}

export function saveKeepsake(data: KeepsakeData): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function compressImageFile(file: File, maxDimension = 1200, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format'));
      img.onload = () => {
        let {width, height} = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function formatReadableDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}
