import { getTodayKey } from './dailySystem';
import type {
  DailyPatentChallengeDef,
  ParsedPrompt,
  PatentDifficulty,
  PatentEvaluationResult,
  SandboxAction,
  SaveProgress,
} from './types';

export const PATENT_DIFFICULTY_META: Record<
  PatentDifficulty,
  { label: string; badgeCls: string; borderCls: string }
> = {
  hard: {
    label: 'קשה',
    badgeCls: 'bg-[#fef3c7] text-[#92400e] border-[#f59e0b]',
    borderCls: 'border-[#f59e0b]',
  },
  expert: {
    label: 'מומחה',
    badgeCls: 'bg-[#fce7f3] text-[#9d174d] border-[#ec4899]',
    borderCls: 'border-[#ec4899]',
  },
  master: {
    label: 'אגדי ★',
    badgeCls: 'bg-[#f3e8ff] text-[#6b21a8] border-[#a855f7]',
    borderCls: 'border-[#a855f7]',
  },
};

export const SANDBOX_ACTION_LABELS: Record<SandboxAction, string> = {
  bounce: 'הקפץ',
  spin: 'סובב',
  test_water: 'בדיקת מים',
  test_fire: 'בדיקת אש',
};

export const SANDBOX_PATENT_POOL: DailyPatentChallengeDef[] = [
  // HARD TIER (+3 stars, +60 XP)
  {
    id: 'pat_abyss_anchor',
    title: 'עוגן המעמקים הכבד',
    difficulty: 'hard',
    riddle:
      'ספינת המחקר נסחפת מעל התהום הימית! תכננו מתקן בלימה מהסגסוגת האפורה-כסופה החזקה ביותר, עם תכונה שמצמידה אותו מיד לקרקעית — ואז בדקו אותו במים.',
    requiredObject: 'anchor',
    requiredMaterial: 'titanium',
    requiredTrait: 'heavy',
    requiredTest: 'test_water',
    rewardStars: 3,
    rewardXp: 60,
    hints: [
      'חפשו את החפץ שיורד אל הקרקעית ומחזיק ספינה במקום.',
      'חומר חדש ומתכתי במיוחד (טיטניום) עם התכונה "כבד".',
    ],
  },
  {
    id: 'pat_kinetic_trampoline',
    title: 'מקפצת הטורבו הכפולה',
    difficulty: 'hard',
    riddle:
      'פרומפטי צריך להגיע לירח המלאכותי בדילוג אחד! הרכיבו מתקן קפיצה מחומר אדמדם-גמיש שמיועד לבלימת זעזועים והעניקו לו יכולת זינוק מרבית — והקפיצו על הבמה!',
    requiredObject: 'trampoline',
    requiredMaterial: 'rubber',
    requiredTrait: 'bouncy',
    requiredTest: 'bounce',
    rewardStars: 3,
    rewardXp: 60,
    hints: [
      'זהו משטח שמקפיץ כל מה שנוחת עליו.',
      'שלבו חומר חדש "גומי" עם התכונה "קופצני", ולחצו "הקפץ".',
    ],
  },
  {
    id: 'pat_goliath_bridge',
    title: 'גשר הענקים המרווח',
    difficulty: 'hard',
    riddle:
      'שיירה של שלושה רובוטים ענקיים חייבת לחצות יחד זה לצד זה! בנו מעבר מוצק מהחומר הטבעי של ההרים עם פריסה מרבית לרוחב.',
    requiredObject: 'bridge',
    requiredMaterial: 'stone',
    requiredTrait: 'wide',
    rewardStars: 3,
    rewardXp: 60,
    hints: [
      'לא ארוך — הפעם השיירה צריכה מקום זה לצד זה!',
      'בחרו גשר, חומר "אבן" ותכונה "רחב".',
    ],
  },

  // EXPERT TIER (+4 stars, +80 XP)
  {
    id: 'pat_storm_tent',
    title: 'כיפת המסתור השקופה',
    difficulty: 'expert',
    riddle:
      'חוקרי הקוטב רוצים לראות את הזוהר הצפוני בלי שהרוח תעיף את המחנה! בנו מחסה שטח מחומר שקוף ועמיד לניפוץ שמוגן מפני משבי רוח עזים.',
    requiredObject: 'tent',
    requiredMaterial: 'tempered_glass',
    requiredTrait: 'windproof',
    rewardStars: 4,
    rewardXp: 80,
    hints: [
      'השתמשו במחנה הלינה החדש של עולם 8 (אוהל).',
      'שלבו "זכוכית מחוסמת" עם התכונה "עמיד לרוח".',
    ],
  },
  {
    id: 'pat_elastic_sail',
    title: 'מפרש הגלים האלסטי',
    difficulty: 'expert',
    riddle:
      'רוחות סוערות קורעות כל בד רגיל בנהר השוצף! תכננו לוכד רוח לשיט מחומר אלסטי עמיד למים שמתכופף בלי להיקרע — ואז הריצו בדיקת מים.',
    requiredObject: 'sail',
    requiredMaterial: 'rubber',
    requiredTrait: 'flexible',
    requiredTest: 'test_water',
    rewardStars: 4,
    rewardXp: 80,
    hints: [
      'חפשו את החפץ שלוכד את הרוח מעל המים (מפרש).',
      'שלבו "גומי" עם התכונה "גמיש", והריצו "בדיקת מים".',
    ],
  },
  {
    id: 'pat_magnet_beacon',
    title: 'מגדלור הקריסטל המסתובב',
    difficulty: 'expert',
    riddle:
      'חלליות אבודות בערפל צריכות אות אור עוצמתי מכל הכיוונים! בנו מקור תאורה מאבן גבישית סגולה עם הארה מרבית — ואז סובבו אותו 360 מעלות!',
    requiredObject: 'lantern',
    requiredMaterial: 'crystal',
    requiredTrait: 'glowing',
    requiredTest: 'spin',
    rewardStars: 4,
    rewardXp: 80,
    hints: [
      'פרומפטי צריך חפץ שמאיר בחושך (פנס).',
      'בחרו חומר "קריסטל" ותכונה "זוהר", ואז לחצו "סובב".',
    ],
  },
  {
    id: 'pat_typhoon_umbrella',
    title: 'מטריית הטייפון ההפוכה',
    difficulty: 'expert',
    riddle:
      'מבול כבד ומערבולות רוח מאיימים להפוך כל גגון! הרכיבו מגן גשם קלאסי מאריג קל וגמיש שמסרב להיכנע לסופה — ובדקו אותו בסיבוב מהיר!',
    requiredObject: 'umbrella',
    requiredMaterial: 'fabric',
    requiredTrait: 'windproof',
    requiredTest: 'spin',
    rewardStars: 4,
    rewardXp: 80,
    hints: [
      'זהו החפץ שמגן מפני גשם ומטאורים (מטרייה).',
      'חומר "בד" עם תכונה "עמיד לרוח", ולאחר מכן לחצו "סובב".',
    ],
  },

  // MASTER TIER (+5 stars, +100 XP)
  {
    id: 'pat_magma_elevator',
    title: 'המעלית התרמית של הליבה',
    difficulty: 'master',
    riddle:
      'משלחת של מדענים יורדת אל מעל נהר מגמה פעיל! תכננו מתקן הרמה אנכי מהמתכת החזקה ביותר במעבדה עם מעטפת שמונעת מעבר חום — ואז עמדו בבדיקת אש!',
    requiredObject: 'elevator',
    requiredMaterial: 'titanium',
    requiredTrait: 'insulated',
    requiredTest: 'test_fire',
    rewardStars: 5,
    rewardXp: 100,
    hints: [
      'חפשו את מתקן ההרמה החדש של עולם 8 (מעלית).',
      'שלבו "טיטניום" עם התכונה "מבודד", והריצו "בדיקת אש".',
    ],
  },
  {
    id: 'pat_thermal_shield',
    title: 'מגן הקרן הקפוא',
    difficulty: 'master',
    riddle:
      'לייזרי הגנה וגחלים לוהטות פוגעים בו-זמנית! בנו כיפת הגנה שקופה מחומר זכוכיתי משוריין שלא מתלקח מול להבות — והוכיחו עמידות בבדיקת אש!',
    requiredObject: 'shield',
    requiredMaterial: 'tempered_glass',
    requiredTrait: 'fireproof',
    requiredTest: 'test_fire',
    rewardStars: 5,
    rewardXp: 100,
    hints: [
      'הכיפה שמגנה מפני לייזר היא "מגן אנרגיה".',
      'בחרו "זכוכית מחוסמת" ותכונה "עמיד לאש", ואז לחצו "בדיקת אש".',
    ],
  },
  {
    id: 'pat_titan_rocket',
    title: 'טיל החום העל-קולי',
    difficulty: 'master',
    riddle:
      'משימת שיגור היסטורית אל קרבת השמש! בנו כלי טיס חללי מסגסוגת מתכת קלה ובלתי-ניתכת עם הגנה תרמית מלאה מפני להבות המנוע — ואשרו בבדיקת אש!',
    requiredObject: 'rocket',
    requiredMaterial: 'titanium',
    requiredTrait: 'fireproof',
    requiredTest: 'test_fire',
    rewardStars: 5,
    rewardXp: 100,
    hints: [
      'החפץ שממריא אל הכוכבים הוא "רקטה".',
      'שלבו "טיטניום" עם "עמיד לאש", והריצו "בדיקת אש".',
    ],
  },
];

function hashDate(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

/**
 * Deterministically picks 3 distinct daily patent challenges (1 Hard, 1 Expert, 1 Master)
 * so every day offers an exciting escalating trio in the Sandbox!
 */
export function getDailyPatentsForDate(dateKey: string = getTodayKey()): DailyPatentChallengeDef[] {
  const h = hashDate(`patents_${dateKey}`);
  const hardPool = SANDBOX_PATENT_POOL.filter((p) => p.difficulty === 'hard');
  const expertPool = SANDBOX_PATENT_POOL.filter((p) => p.difficulty === 'expert');
  const masterPool = SANDBOX_PATENT_POOL.filter((p) => p.difficulty === 'master');

  return [
    hardPool[h % hardPool.length],
    expertPool[(h >>> 4) % expertPool.length],
    masterPool[(h >>> 8) % masterPool.length],
  ];
}

export function evaluatePatentBlueprint(
  patent: DailyPatentChallengeDef,
  parsed: ParsedPrompt,
): PatentEvaluationResult {
  const objectOk = parsed.specifiedObject && parsed.object === patent.requiredObject;
  const materialOk = parsed.specifiedMaterial && parsed.material === patent.requiredMaterial;
  const traitOk =
    parsed.specifiedTrait &&
    (parsed.trait === patent.requiredTrait || parsed.allTraits.includes(patent.requiredTrait));

  const matchedCount = (objectOk ? 1 : 0) + (materialOk ? 1 : 0) + (traitOk ? 1 : 0);
  const blueprintMatched = objectOk && materialOk && traitOk;

  let feedbackText = '';
  if (blueprintMatched) {
    feedbackText = patent.requiredTest
      ? `הפטנט מדויק 3/3! כעת הריצו "${SANDBOX_ACTION_LABELS[patent.requiredTest]}" לאישור סופי!`
      : 'הפטנט הושלם בדיוק 3/3! פרס הכוכבים והמדבקות נשלח לארנק!';
  } else if (matchedCount === 2) {
    feedbackText = 'קרוב מאוד! 2 מתוך 3 רכיבים מדויקים — דייקו את הרכיב האחרון!';
  } else if (matchedCount === 1) {
    feedbackText = 'כיוון מעולה! 1 מתוך 3 רכיבים מתאים לפטנט. קראו את כתב החידה שוב!';
  } else {
    feedbackText = 'זה לא תואם את מפרט הפטנט (0/3). נסו חפץ, חומר ותכונה שונים או פתחו רמז!';
  }

  return {
    patentId: patent.id,
    objectOk,
    materialOk,
    traitOk,
    matchedCount,
    blueprintMatched,
    feedbackText,
  };
}

export function getPatentCompletionCountToday(
  progress: SaveProgress,
  todayKey: string = getTodayKey(),
): number {
  if (progress.daily.dateKey !== todayKey) return 0;
  const todayIds = new Set(getDailyPatentsForDate(todayKey).map((p) => p.id));
  return progress.daily.dailyPatentsCompleted.filter((id) => todayIds.has(id)).length;
}
