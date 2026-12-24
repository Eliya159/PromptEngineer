import { MATERIAL_LABELS, OBJECT_LABELS, TRAIT_LABELS } from './levels';
import type {
  ParsedPrompt,
  PromptMaterial,
  PromptObject,
  PromptTrait,
} from './types';

const OBJECT_SYNONYMS: Record<PromptObject, string[]> = {
  bridge: ['גשר', 'גשרון', 'גשרים', 'מעבר', 'קורה', 'רמפה', 'שביל', 'מעברה', 'גשרית'],
  ladder: ['סולם', 'סולמות', 'מדרגות', 'מדרגה', 'שלבים', 'סולמית', 'טיפוס'],
  weight: [
    'משקולת',
    'משקולות',
    'משקל',
    'סלע',
    'קוביה',
    'קובייה',
    'בלוק',
    'אבןגדולה',
    'סדן',
    'פטיש',
  ],
  wall: ['חומה', 'חומות', 'קיר', 'קירות', 'מחסום', 'גדר', 'חומת', 'מבצר', 'מגןאבן'],
  lantern: [
    'פנס',
    'פנסים',
    'מנורה',
    'לפיד',
    'נר',
    'אור',
    'זרקור',
    'עששית',
    'תאורה',
    'נורה',
    'מגדלור',
  ],
  boat: ['סירה', 'סירות', 'אונייה', 'אוניה', 'אניה', 'ספינה', 'רפסודה', 'קיאק', 'משוט', 'שיט'],
  trampoline: [
    'טרמפולינה',
    'טרמפולינות',
    'מקפצה',
    'קפיץ',
    'קפיצים',
    'משגר',
    'מזרון',
    'קפיצה',
  ],
  umbrella: [
    'מטרייה',
    'מטריה',
    'מטריות',
    'שמשייה',
    'שמשיה',
    'גג',
    'גגון',
    'סככה',
    'כיפה',
    'מטריית',
  ],
  parachute: ['מצנח', 'מצנחים', 'מצנחית', 'גלשן', 'דאון', 'צניחה', 'כנפיים'],
  magnet: ['מגנט', 'מגנטים', 'אבןשואבת', 'מושך'],
  shield: ['מגן', 'שריון', 'כיפתכוח', 'מגןאנרגיה', 'בועה', 'מחסוםכוח'],
  rocket: ['רקטה', 'רקטות', 'טיל', 'חללית', 'מעבורת', 'מנוע', 'משגרת'],
  anchor: ['עוגן', 'עוגנים', 'מעגן', 'משקולתים'],
  sail: ['מפרש', 'מפרשים', 'מפרשית', 'תורן'],
  tent: ['אוהל', 'אוהלים', 'מאהל', 'מחסה', 'ביתן'],
  elevator: ['מעלית', 'מעליות', 'מנוף', 'רמפהמעלה', 'הרמה'],
};

const MATERIAL_SYNONYMS: Record<PromptMaterial, string[]> = {
  jelly: ['גלי', 'ג׳לי', "ג'לי", 'גליי', 'פודינג', 'מרשמלו', 'קצפת', 'רך'],
  paper: ['נייר', 'ניירות', 'קרטון', 'דף', 'ניר', 'אוריגמי', 'עיתון'],
  wood: ['עץ', 'עצים', 'קרש', 'קרשים', 'בולעץ', 'עץמלא', 'במבוק', 'דיקט'],
  stone: ['אבן', 'אבנים', 'סלע', 'בטון', 'לבנים', 'לבנה', 'שיש', 'גרניט', 'צוק', 'בזלת'],
  iron: ['ברזל', 'מתכת', 'פלדה', 'נחושת', 'אלומיניום', 'כסף', 'זהב', 'ברזלים', 'מתכתי'],
  ice: ['קרח', 'קפוא', 'קפואה', 'שלג', 'ברד', 'קרחון'],
  fabric: ['בד', 'בדים', 'אריג', 'ניילון', 'כותנה', 'משי', 'פשתן', 'יריעה', 'צמר'],
  crystal: ['קריסטל', 'קריסטלים', 'גביש', 'יהלום', 'בדולח', 'אבןחן', 'קריסטלי', 'אנרגיה'],
  titanium: ['טיטניום', 'טיטאנים', 'סגסוגת', 'פלדתעל'],
  rubber: ['גומי', 'גומייה', 'צמיג', 'אלסטיק'],
  tempered_glass: ['זכוכית', 'מחוסמת', 'זכוכיתמחוסמת', 'פלקסי', 'שקוף'],
};

const TRAIT_SYNONYMS: Record<PromptTrait, string[]> = {
  short: ['קצר', 'קצרה', 'קצרצר', 'קטן', 'קטנה', 'נמוך', 'נמוכה', 'זעיר', 'זעירה', 'פיצי'],
  long: ['ארוך', 'ארוכה', 'ארוכים', 'ענק', 'ענקית', 'מוארך', 'מוארכת', 'נמתח'],
  tall: ['גבוה', 'גבוהה', 'גבוהים', 'רם', 'רמה', 'תמיר', 'מתנשא', 'שמיימי'],
  heavy: ['כבד', 'כבדה', 'כבדים', 'מסיבי', 'מסיבית', 'עצום', 'עצומה', 'שוקל'],
  light: ['קל', 'קלה', 'קליל', 'קלילה', 'נוצה', 'אוורירי', 'אוורירית', 'דק', 'דקה'],
  glowing: [
    'זוהר',
    'זוהרת',
    'מאיר',
    'מאירה',
    'דולק',
    'דולקת',
    'בוהק',
    'בוהקת',
    'בהיר',
    'בהירה',
    'מואר',
    'מוארת',
    'נוצץ',
    'נוצצת',
    'לוהט',
    'מדליק',
  ],
  strong: [
    'חזק',
    'חזקה',
    'חזקים',
    'יציב',
    'יציבה',
    'עמיד',
    'עמידה',
    'קשיח',
    'קשיחה',
    'משוריין',
    'משוריינת',
    'איתן',
    'איתנה',
    'עבה',
    'מחוזק',
    'מחוזקת',
    'בטוח',
    'בטוחה',
  ],
  floating: ['צף', 'צפה', 'צפים', 'משייט', 'משייטת', 'שט', 'שטה', 'מרחף', 'מרחפת', 'דואה', 'ימי', 'ימית'],
  bouncy: [
    'קופצני',
    'קופצנית',
    'קופץ',
    'קופצת',
    'אלסטי',
    'אלסטית',
    'מקפיץ',
    'מקפיצה',
    'קפיצי',
    'קפיצית',
  ],
  fireproof: [
    'חסין',
    'חסינה',
    'חום',
    'אש',
    'לבה',
    'תרמי',
    'תרמית',
    'ממוגן',
    'ממוגנת',
    'מטאורים',
  ],
  wide: ['רחב', 'רחבה', 'רחבים', 'פרוס', 'פרוסה', 'גדול', 'גדולה', 'מרווח', 'מרווחת'],
  magnetic: ['מגנטי', 'מגנטית', 'מגנטיים', 'חשמלי', 'חשמלית', 'מושך', 'מושכת', 'שואב', 'טעון', 'טעונה'],
  windproof: ['רוח', 'סופה', 'מעוגן', 'מעוגנת', 'נגדרוח', 'אטום'],
  insulated: ['מבודד', 'מבודדת', 'מבודדים', 'בידוד', 'אטוםלחום'],
  flexible: ['גמיש', 'גמישה', 'גמישים', 'מתקפל', 'מתכופף', 'נמתחת'],
};

// Multi-word Hebrew phrase detectors
const MULTI_WORD_OBJECTS: { phrase: string; obj: PromptObject }[] = [
  { phrase: 'מגן אנרגיה', obj: 'shield' },
  { phrase: 'מגן כוח', obj: 'shield' },
  { phrase: 'כיפת אנרגיה', obj: 'shield' },
  { phrase: 'כיפת כוח', obj: 'shield' },
  { phrase: 'אבן שואבת', obj: 'magnet' },
];

const MULTI_WORD_TRAITS: { phrase: string; trait: PromptTrait }[] = [
  { phrase: 'עמיד לחום', trait: 'fireproof' },
  { phrase: 'עמידה לחום', trait: 'fireproof' },
  { phrase: 'עמיד לאש', trait: 'fireproof' },
  { phrase: 'עמידה לאש', trait: 'fireproof' },
  { phrase: 'נגד אש', trait: 'fireproof' },
  { phrase: 'נגד חום', trait: 'fireproof' },
  { phrase: 'נגד מטאורים', trait: 'fireproof' },
  { phrase: 'לא נשרף', trait: 'fireproof' },
  { phrase: 'לא נשרפת', trait: 'fireproof' },
  { phrase: 'חסין אש', trait: 'fireproof' },
  { phrase: 'חסינת אש', trait: 'fireproof' },
  { phrase: 'צף על מים', trait: 'floating' },
  { phrase: 'צפה על מים', trait: 'floating' },
  { phrase: 'צף במים', trait: 'floating' },
  { phrase: 'צפה במים', trait: 'floating' },
  { phrase: 'קופץ גבוה', trait: 'bouncy' },
  { phrase: 'קופצת גבוה', trait: 'bouncy' },
  { phrase: 'עמיד לרוח', trait: 'windproof' },
  { phrase: 'עמידה לרוח', trait: 'windproof' },
  { phrase: 'נגד רוח', trait: 'windproof' },
  { phrase: 'חסין רוח', trait: 'windproof' },
  { phrase: 'חסינת רוח', trait: 'windproof' },
  { phrase: 'נגד סופה', trait: 'windproof' },
  { phrase: 'מבודד חום', trait: 'insulated' },
  { phrase: 'מבודדת חום', trait: 'insulated' },
  { phrase: 'מבודד אש', trait: 'insulated' },
  { phrase: 'מבודדת אש', trait: 'insulated' },
  { phrase: 'מבודד קור', trait: 'insulated' },
  { phrase: 'מבודדת קור', trait: 'insulated' },
];

const MULTI_WORD_MATERIALS: { phrase: string; mat: PromptMaterial }[] = [
  { phrase: 'זכוכית מחוסמת', mat: 'tempered_glass' },
  { phrase: 'זכוכית חזקה', mat: 'tempered_glass' },
  { phrase: 'זכוכית עמידה', mat: 'tempered_glass' },
];

const DOUBLE_PREFIXES = ['וה', 'מה', 'בה', 'לה', 'שה', 'כה', 'ומ', 'וב', 'ול', 'וכ', 'וש', 'שמ', 'שב', 'של'];
const SINGLE_PREFIXES = ['ה', 'ב', 'ל', 'מ', 'ו', 'כ', 'ש'];

export function normalizeHebrewToken(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\u0591-\u05C7]/g, '')
    .replace(/['"`׳״.,!?;:()[\]{}\-–—_/\\+]/g, '')
    .trim();
}

export function tokenizeHebrew(input: string): string[] {
  const cleaned = input
    .replace(/[\u0591-\u05C7]/g, '')
    .replace(/[.,!?;:()[\]{}\-–—_/\\+]+/g, ' ');
  return cleaned
    .split(/\s+/)
    .map(normalizeHebrewToken)
    .filter((tok) => tok.length > 0);
}

export function generateStemCandidates(token: string): string[] {
  const candidates = new Set<string>([token]);

  if (token.length >= 4) {
    for (const dp of DOUBLE_PREFIXES) {
      if (token.startsWith(dp) && token.length - dp.length >= 2) {
        candidates.add(token.slice(dp.length));
      }
    }
  }
  if (token.length >= 3) {
    for (const sp of SINGLE_PREFIXES) {
      if (token.startsWith(sp) && token.length - sp.length >= 2) {
        candidates.add(token.slice(sp.length));
      }
    }
  }
  return Array.from(candidates);
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

const PROMPT_STOP_WORDS = new Set([
  'תבנה',
  'תבני',
  'בנה',
  'בני',
  'תיצור',
  'תיצרי',
  'צור',
  'צרי',
  'תעשה',
  'תעשי',
  'תכין',
  'תכיני',
  'הכן',
  'בבקשה',
  'לי',
  'לנו',
  'את',
  'עם',
  'של',
  'על',
  'אל',
  'גם',
  'וגם',
  'ואז',
  'כדי',
  'שהוא',
  'שהיא',
  'יהיה',
  'תהיה',
  'מאוד',
]);

function hasRawExactMatch(token: string, dictionary: Record<string, string[]>): boolean {
  if (PROMPT_STOP_WORDS.has(token)) return false;
  const norm = normalizeHebrewToken(token);
  for (const syns of Object.values(dictionary)) {
    for (const syn of syns) {
      if (norm === normalizeHebrewToken(syn)) return true;
    }
  }
  return false;
}

function hasExactStemMatch(token: string, dictionary: Record<string, string[]>): boolean {
  if (PROMPT_STOP_WORDS.has(token)) return false;
  const stems = generateStemCandidates(token);
  for (const stem of stems) {
    for (const syns of Object.values(dictionary)) {
      for (const syn of syns) {
        if (stem === normalizeHebrewToken(syn)) return true;
      }
    }
  }
  return false;
}

function matchExactTokenToCategory<T extends string>(
  token: string,
  dictionary: Record<T, string[]>,
): T | null {
  if (PROMPT_STOP_WORDS.has(token)) return null;
  const norm = normalizeHebrewToken(token);
  // First check raw unstripped token exact match (so "כבד" matches heavy, never stripped to "בד" fabric)
  for (const [key, syns] of Object.entries(dictionary) as [T, string[]][]) {
    for (const syn of syns) {
      if (norm === normalizeHebrewToken(syn)) {
        return key;
      }
    }
  }
  // If raw token already exactly belongs to ANY dictionary, do NOT strip prefixes to match another category!
  if (
    hasRawExactMatch(token, OBJECT_SYNONYMS) ||
    hasRawExactMatch(token, MATERIAL_SYNONYMS) ||
    hasRawExactMatch(token, TRAIT_SYNONYMS)
  ) {
    return null;
  }
  const stems = generateStemCandidates(token);
  for (const stem of stems) {
    for (const [key, syns] of Object.entries(dictionary) as [T, string[]][]) {
      for (const syn of syns) {
        if (stem === normalizeHebrewToken(syn)) {
          return key;
        }
      }
    }
  }
  return null;
}

function matchFuzzyTokenToCategory<T extends string>(
  token: string,
  dictionary: Record<T, string[]>,
): T | null {
  if (PROMPT_STOP_WORDS.has(token)) return null;
  // Never let a token that exactly matches another category (e.g. "גמיש" trait vs "גביש" crystal) fuzzy-collide!
  if (
    hasExactStemMatch(token, OBJECT_SYNONYMS) ||
    hasExactStemMatch(token, MATERIAL_SYNONYMS) ||
    hasExactStemMatch(token, TRAIT_SYNONYMS)
  ) {
    return null;
  }
  const stems = generateStemCandidates(token);
  let bestKey: T | null = null;
  let bestDist = 99;
  for (const stem of stems) {
    if (stem.length < 4) continue;
    for (const [key, syns] of Object.entries(dictionary) as [T, string[]][]) {
      for (const syn of syns) {
        const cleanSyn = normalizeHebrewToken(syn);
        if (cleanSyn.length < 4) continue;
        const dist = levenshtein(stem, cleanSyn);
        const maxAllowed = cleanSyn.length >= 6 ? 2 : 1;
        if (dist <= maxAllowed && dist < bestDist) {
          bestDist = dist;
          bestKey = key;
        }
      }
    }
  }
  return bestKey;
}

function matchSingleTokenToCategory<T extends string>(
  token: string,
  dictionary: Record<T, string[]>,
): T | null {
  return (
    matchExactTokenToCategory(token, dictionary) ??
    matchFuzzyTokenToCategory(token, dictionary)
  );
}

function matchCategory<T extends string>(
  tokens: string[],
  dictionary: Record<T, string[]>,
): T[] {
  const matched: T[] = [];
  const addUnique = (k: T) => {
    if (!matched.includes(k)) matched.push(k);
  };

  // Pass 1: exact matches across ALL tokens first
  for (const tok of tokens) {
    const exact = matchExactTokenToCategory(tok, dictionary);
    if (exact) addUnique(exact);
  }
  // Pass 2: fuzzy typo matches only for tokens not claimed by an exact match elsewhere
  for (const tok of tokens) {
    const fuzzy = matchFuzzyTokenToCategory(tok, dictionary);
    if (fuzzy) addUnique(fuzzy);
  }
  return matched;
}

/**
 * Splits a long compound Hebrew prompt into individual object clauses!
 * Handles:
 *  - Explicit separators: commas, '+', ';', newlines, "וגם", "ואז", "ואחרי זה", "ואחר כך", "בנוסף", "ולאחר מכן"
 *  - Implicit Hebrew conjunction 'ו' directly attached to a second object (e.g. "גשר ארוך מברזל וסולם גבוה מעץ")
 */
export function splitHebrewClauses(rawText: string): string[] {
  const normalized = rawText
    .replace(/[\u0591-\u05C7]/g, '')
    .replace(/\s+(?:וגם|ואז|ואחרי זה|ואחר כך|ולאחר מכן|בנוסף|ובנוסף)\s+/g, ' , ')
    .replace(/[;+\n]+/g, ' , ');

  const roughChunks = normalized
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const finalClauses: string[] = [];

  for (const chunk of roughChunks) {
    const words = chunk.split(/\s+/).filter((w) => w.length > 0);
    // Find word indices where a NEW object starts inside this chunk
    const objectWordPositions: { idx: number; obj: PromptObject }[] = [];

    for (let i = 0; i < words.length; i++) {
      const cleanCur = normalizeHebrewToken(words[i]);
      const cleanNext = i + 1 < words.length ? normalizeHebrewToken(words[i + 1]) : '';
      const pair = cleanNext ? `${cleanCur} ${cleanNext}` : '';

      // Check 2-word object phrases first (e.g. "מגן אנרגיה", "ומגן אנרגיה")
      const strippedCur =
        cleanCur.startsWith('ו') && cleanCur.length >= 3 ? cleanCur.slice(1) : cleanCur;
      const strippedPair = cleanNext ? `${strippedCur} ${cleanNext}` : '';

      let matchedObj: PromptObject | null = null;
      for (const mwo of MULTI_WORD_OBJECTS) {
        if (pair === mwo.phrase || strippedPair === mwo.phrase) {
          matchedObj = mwo.obj;
          break;
        }
      }

      if (!matchedObj) {
        // Avoid misidentifying material words like "אבן" or "אנרגיה" as objects if they are pure materials
        // Notice: "סלע" can be weight OR stone, so only split on clear object tokens
        const maybeObj = matchSingleTokenToCategory(cleanCur, OBJECT_SYNONYMS);
        const maybeMat = matchSingleTokenToCategory(cleanCur, MATERIAL_SYNONYMS);
        if (maybeObj && (!maybeMat || cleanCur === 'מגנט' || cleanCur === 'ומגנט')) {
          matchedObj = maybeObj;
        }
      }

      if (matchedObj) {
        // Avoid pushing consecutive tokens of the same object (e.g. "מגן אנרגיה")
        const prev = objectWordPositions[objectWordPositions.length - 1];
        if (!prev || prev.obj !== matchedObj) {
          objectWordPositions.push({ idx: i, obj: matchedObj });
        }
      }
    }

    if (objectWordPositions.length <= 1) {
      finalClauses.push(chunk);
    } else {
      // Slice the chunk at each subsequent object's start index!
      for (let p = 0; p < objectWordPositions.length; p++) {
        const startIdx = p === 0 ? 0 : objectWordPositions[p].idx;
        const endIdx =
          p + 1 < objectWordPositions.length ? objectWordPositions[p + 1].idx : words.length;
        const sub = words.slice(startIdx, endIdx).join(' ').trim();
        if (sub.length > 0) finalClauses.push(sub);
      }
    }
  }

  return finalClauses.length > 0 ? finalClauses : [rawText.trim()].filter(Boolean);
}

/**
 * Counts distinct objects mentioned in a live free-text prompt (used for non-spoiling Advanced Mode feedback).
 */
export function countDetectedObjectsInPrompt(rawText: string): PromptObject[] {
  const clauses = splitHebrewClauses(rawText);
  const found: PromptObject[] = [];
  for (const cl of clauses) {
    const parsed = parseHebrewPrompt(cl, 0);
    if (parsed.specifiedObject && !found.includes(parsed.object)) {
      found.push(parsed.object);
    }
  }
  return found;
}

function pickFunnyDefaultObject(requiredObject?: PromptObject): PromptObject {
  const funnyMap: Record<PromptObject, PromptObject> = {
    bridge: 'weight',
    ladder: 'bridge',
    weight: 'lantern',
    wall: 'ladder',
    lantern: 'bridge',
    boat: 'weight',
    trampoline: 'lantern',
    umbrella: 'boat',
    parachute: 'weight',
    magnet: 'umbrella',
    shield: 'ladder',
    rocket: 'boat',
    anchor: 'parachute',
    sail: 'weight',
    tent: 'ladder',
    elevator: 'boat',
  };
  return requiredObject ? funnyMap[requiredObject] : 'bridge';
}

function pickFunnyDefaultMaterial(requiredObject?: PromptObject): PromptMaterial {
  if (!requiredObject) return 'jelly';
  switch (requiredObject) {
    case 'bridge':
    case 'ladder':
    case 'shield':
      return 'jelly';
    case 'weight':
    case 'wall':
    case 'umbrella':
    case 'rocket':
    case 'tent':
      return 'paper';
    case 'lantern':
    case 'trampoline':
    case 'elevator':
      return 'ice';
    case 'boat':
    case 'parachute':
    case 'sail':
      return 'iron';
    case 'magnet':
    case 'anchor':
      return 'wood';
  }
}

function pickFunnyDefaultTrait(requiredObject?: PromptObject): PromptTrait {
  if (!requiredObject) return 'short';
  switch (requiredObject) {
    case 'weight':
    case 'umbrella':
    case 'rocket':
    case 'anchor':
    case 'tent':
      return 'light';
    case 'boat':
    case 'trampoline':
    case 'parachute':
    case 'sail':
      return 'heavy';
    default:
      return 'short';
  }
}

export function parseHebrewPrompt(
  rawText: string,
  levelIdOrStep = 0,
  preferredValidTraits?: PromptTrait[],
  expectedObject?: PromptObject,
): ParsedPrompt {
  const tokens = tokenizeHebrew(rawText);
  const normalizedJoined = tokens.join(' ');

  // Multi-word object detection first ("מגן אנרגיה", "מגן כוח", etc.)
  const matchedObjects: PromptObject[] = [];
  for (const mwo of MULTI_WORD_OBJECTS) {
    if (normalizedJoined.includes(mwo.phrase) && !matchedObjects.includes(mwo.obj)) {
      matchedObjects.push(mwo.obj);
    }
  }
  for (const o of matchCategory<PromptObject>(tokens, OBJECT_SYNONYMS)) {
    if (!matchedObjects.includes(o)) matchedObjects.push(o);
  }

  // Avoid treating "אנרגיה" in "מגן אנרגיה" as crystal material unless crystal was also explicitly mentioned
  const tokensForMaterial = tokens.filter((tok, idx) => {
    if (tok === 'אנרגיה' && idx > 0) {
      const prevStems = generateStemCandidates(tokens[idx - 1]);
      if (prevStems.includes('מגן') || prevStems.includes('כיפת')) return false;
    }
    return true;
  });

  const matchedMaterials: PromptMaterial[] = [];
  for (const mwm of MULTI_WORD_MATERIALS) {
    if (normalizedJoined.includes(mwm.phrase) && !matchedMaterials.includes(mwm.mat)) {
      matchedMaterials.push(mwm.mat);
    }
  }
  for (const m of matchCategory<PromptMaterial>(tokensForMaterial, MATERIAL_SYNONYMS)) {
    if (!matchedMaterials.includes(m)) matchedMaterials.push(m);
  }

  const matchedTraits: PromptTrait[] = [];

  for (const mw of MULTI_WORD_TRAITS) {
    if (normalizedJoined.includes(mw.phrase) && !matchedTraits.includes(mw.trait)) {
      matchedTraits.push(mw.trait);
    }
  }
  for (const t of matchCategory<PromptTrait>(tokens, TRAIT_SYNONYMS)) {
    if (!matchedTraits.includes(t)) matchedTraits.push(t);
  }

  const specifiedObject = matchedObjects.length > 0;
  const specifiedMaterial = matchedMaterials.length > 0;
  const specifiedTrait = matchedTraits.length > 0;

  // Pick funniest default based on expectedObject (or level fallback)
  const fallbackObj = expectedObject ?? (levelIdOrStep > 0 ? undefined : undefined);

  const object: PromptObject = specifiedObject
    ? matchedObjects[0]
    : pickFunnyDefaultObject(fallbackObj);
  const material: PromptMaterial = specifiedMaterial
    ? matchedMaterials[0]
    : pickFunnyDefaultMaterial(fallbackObj);

  let trait: PromptTrait;
  if (specifiedTrait) {
    const preferred = preferredValidTraits
      ? matchedTraits.find((t) => preferredValidTraits.includes(t))
      : undefined;
    trait = preferred ?? matchedTraits[0];
  } else {
    trait = pickFunnyDefaultTrait(fallbackObj);
  }

  const guessedSummary: string[] = [];
  if (!specifiedObject) {
    guessedSummary.push(`לא ציינתם איזה חפץ ליצור, אז ה-AI ניחש ${OBJECT_LABELS[object]}!`);
  }
  if (!specifiedMaterial) {
    guessedSummary.push(`לא ציינתם מאיזה חומר, אז ה-AI ניחש ${MATERIAL_LABELS[material]}!`);
  }
  if (!specifiedTrait) {
    guessedSummary.push(`לא ציינתם גודל או תכונה, אז ה-AI ניחש "${TRAIT_LABELS[trait]}"!`);
  }

  const specificityScore =
    (specifiedObject ? 1 : 0) + (specifiedMaterial ? 1 : 0) + (specifiedTrait ? 1 : 0);

  return {
    rawText,
    object,
    material,
    trait,
    allTraits: specifiedTrait ? matchedTraits : [trait],
    specifiedObject,
    specifiedMaterial,
    specifiedTrait,
    guessedSummary,
    specificityScore,
  };
}
