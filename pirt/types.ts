export enum ChapterId {
  INTRO = 'intro',
  GOV = 'gov',
  VOID = 'void',
  HAKI = 'haki',
  HIERARCHY = 'hierarchy',
  OPPRESSION = 'oppression',
  TECH = 'tech',
  TRANSURFING = 'transurfing',
  REVOLUTION = 'revolution',
}

export interface DeepIntel {
  content: string;
  sources: { title: string; url: string }[];
}

export interface Chapter {
  id: ChapterId;
  title: string;
  subtitle: string;
  description: string;
  content: string; // Full text from PDF
  imageUrl: string;
  locked: boolean;
  tags: string[]; // New field for filtering
  deepIntel?: DeepIntel; // Pre-loaded intelligence
  gallery?: string[]; // Photographic evidence
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface DecodedPoneglyph {
  hiddenAgenda: string;
  liberationStrategy: string;
  rebelResponse: string;
}

export interface DailyMission {
  title: string;
  mindsetShift: string; // Transurfing/Lore reframe
  proposition: string; // Phase 1: The Hypothesis
  execution: string; // Phase 2: 2-7 Day action
  analysis: string; // Phase 3: Scale or Kill criteria
  microSteps: string[]; // Deconstructed steps
  difficulty: 'Rookie' | 'Supernova' | 'Yonko';
}

export interface DeepDiveResult {
  content: string;
  sources: { title: string; url: string }[];
  visualUrl?: string;
}

export type HakiType = 'Observation' | 'Armament' | 'Conqueror';

export interface DevilFruit {
  name: string;
  type: 'Paramecia' | 'Zoan' | 'Logia';
  meaning: string;
  icon: string;
}

export interface BreathingQuote {
  character: string;
  opQuote: string; // One Piece Quote
  realityQuote: string; // Transurfing/Reality Shifting Quote
  hakiType: HakiType;
}