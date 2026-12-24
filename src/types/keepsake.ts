export type ReasonCategory = 'Little Things' | 'Your Smile' | 'Us';

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  dateLabel: string;
  location: string;
  summary: string;
  detailNote: string;
}

export interface MemoryPhoto {
  id: string;
  figureNumber: string;
  title: string;
  dateLabel: string;
  location: string;
  caption: string;
  imageUrl: string;
  aspect: 'wide' | 'tall' | 'standard' | 'square';
}

export interface LoveReason {
  id: string;
  text: string;
  category: ReasonCategory;
  favorited: boolean;
}

export interface DateIdea {
  id: string;
  title: string;
  mood: string;
  note: string;
  completed: boolean;
  completedAt?: string;
}

export interface PartnerReply {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

export interface KeepsakeData {
  herName: string;
  myName: string;
  startedDate: string; // ISO YYYY-MM-DD
  firstMetPlace: string;
  heroHeadline: string;
  heroLead: string;
  heroPhotoUrl: string;
  heroPhotoCaption: string;
  letterGreeting: string;
  letterParagraphs: string[];
  letterSignOff: string;
  letterPostscript: string;
  chapters: StoryChapter[];
  memories: MemoryPhoto[];
  reasons: LoveReason[];
  dateIdeas: DateIdea[];
  replies: PartnerReply[];
}
