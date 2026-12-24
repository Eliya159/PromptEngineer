import { getRankInfo } from './progressionSystem';
import type {
  AgeMode,
  DailyPatentChallengeDef,
  EvaluationResult,
  PromptyColorId,
  SaveProgress,
  ShopItem,
  StickerDef,
} from './types';

export const PROMPTY_COLOR_THEMES: Record<
  PromptyColorId,
  { bodyHex: number; accentHex: number; shellHex: number; label: string }
> = {
  classic: {
    bodyHex: 0x2563eb,
    accentHex: 0xf59e0b,
    shellHex: 0xf8fafc,
    label: 'כחול קלאסי',
  },
  fire: {
    bodyHex: 0xdc2626,
    accentHex: 0xfacc15,
    shellHex: 0xfff7ed,
    label: 'אדום אש',
  },
  turbo: {
    bodyHex: 0x059669,
    accentHex: 0xf97316,
    shellHex: 0xecfdf5,
    label: 'ירוק טורבו',
  },
  ocean: {
    bodyHex: 0x0284c7,
    accentHex: 0x2dd4bf,
    shellHex: 0xe0f2fe,
    label: 'טורקיז מעמקים',
  },
  jungle: {
    bodyHex: 0x15803d,
    accentHex: 0xfacc15,
    shellHex: 0xecfccb,
    label: 'ירוק ג׳ונגל',
  },
  galaxy: {
    bodyHex: 0x7c3aed,
    accentHex: 0x38bdf8,
    shellHex: 0xf5f3ff,
    label: 'סגול גלקסיה',
  },
  cyber_pink: {
    bodyHex: 0xdb2777,
    accentHex: 0x22d3ee,
    shellHex: 0xfdf2f8,
    label: 'ניאון סייבר',
  },
  titanium: {
    bodyHex: 0x475569,
    accentHex: 0x38bdf8,
    shellHex: 0xe2e8f0,
    label: 'כסף טיטניום',
  },
  royal: {
    bodyHex: 0xd97706,
    accentHex: 0x1e3a8a,
    shellHex: 0xfefce8,
    label: 'זהב מלכותי',
  },
  rainbow: {
    bodyHex: 0x9333ea,
    accentHex: 0xf43f5e,
    shellHex: 0xfef08a,
    label: 'קשת הולוגרפית',
  },
};

export const SHOP_ITEMS: ShopItem[] = [
  // ---- HATS & ACCESSORIES (13 items: free + 2..14 stars) ----
  {
    id: 'hat_none',
    kind: 'hat',
    value: 'none',
    label: 'ללא אביזר',
    description: 'המראה המקורי והקלאסי של פרומפטי',
    cost: 0,
    swatchHex: '#94a3b8',
  },
  {
    id: 'hat_sunglasses',
    kind: 'hat',
    value: 'sunglasses',
    label: 'משקפי שמש',
    description: 'משקפי קול כפולים מעל המסך',
    cost: 2,
    swatchHex: '#0f172a',
  },
  {
    id: 'hat_chef',
    kind: 'hat',
    value: 'chef',
    label: 'כובע שף',
    description: 'מושלם לבניית גשרי ג׳לי ומתכוני AI',
    cost: 3,
    swatchHex: '#ffffff',
  },
  {
    id: 'hat_snorkel',
    kind: 'hat',
    value: 'snorkel',
    label: 'משקפת צלילה',
    description: 'משקפת ושנורקל מוכנים לממלכת המעמקים',
    cost: 3,
    swatchHex: '#06b6d4',
  },
  {
    id: 'hat_bunny',
    kind: 'hat',
    value: 'bunny',
    label: 'אוזני ארנב',
    description: 'אוזניים קופצניות במיוחד לטרמפולינות',
    cost: 4,
    swatchHex: '#f472b6',
  },
  {
    id: 'hat_leaf_crown',
    kind: 'hat',
    value: 'leaf_crown',
    label: 'זר עלי ג׳ונגל',
    description: 'זר ירוק טרופי עם פרח מוזהב',
    cost: 4,
    swatchHex: '#22c55e',
  },
  {
    id: 'hat_wizard',
    kind: 'hat',
    value: 'wizard',
    label: 'כובע קוסם',
    description: 'כובע מחודד כחול עם כוכבים נוצצים',
    cost: 5,
    swatchHex: '#4f46e5',
  },
  {
    id: 'hat_pirate',
    kind: 'hat',
    value: 'pirate',
    label: 'כובע פיראט',
    description: 'כובע קפטן ימים עם עיטור זהב',
    cost: 6,
    swatchHex: '#1e293b',
  },
  {
    id: 'hat_headphones',
    kind: 'hat',
    value: 'headphones',
    label: 'אוזניות גיימינג',
    description: 'אוזניות סייבר מוארות למוזיקה ברקע',
    cost: 7,
    swatchHex: '#ec4899',
  },
  {
    id: 'hat_astronaut',
    kind: 'hat',
    value: 'astronaut',
    label: 'קסדת חלל',
    description: 'כיפת חלל שקופה למסעות קוסמיים',
    cost: 8,
    swatchHex: '#38bdf8',
  },
  {
    id: 'hat_cyber_visor',
    kind: 'hat',
    value: 'cyber_visor',
    label: 'משקף סייבר',
    description: 'משקף ניאון עתידני מעיר הסייבר',
    cost: 9,
    swatchHex: '#22d3ee',
  },
  {
    id: 'hat_crown',
    kind: 'hat',
    value: 'crown',
    label: 'כתר זהב',
    description: 'לאדריכלי פרומפטים מלכותיים במיוחד',
    cost: 11,
    swatchHex: '#facc15',
  },
  {
    id: 'hat_jetpack',
    kind: 'hat',
    value: 'jetpack',
    label: 'כנפי סילון',
    description: 'תרמיל סילון כפול עם להבות טורבו בגב',
    cost: 14,
    swatchHex: '#f97316',
  },

  // ---- ARMOR COLORS (10 items: free + 3..12 stars) ----
  {
    id: 'color_classic',
    kind: 'color',
    value: 'classic',
    label: 'כחול קלאסי',
    description: 'הצבע הרשמי של מעבדת הפרומפטים',
    cost: 0,
    swatchHex: '#2563eb',
  },
  {
    id: 'color_fire',
    kind: 'color',
    value: 'fire',
    label: 'אדום אש',
    description: 'שריון אדום-צהוב לוהט למסלול הלבה',
    cost: 3,
    swatchHex: '#dc2626',
  },
  {
    id: 'color_turbo',
    kind: 'color',
    value: 'turbo',
    label: 'ירוק טורבו',
    description: 'גוף אזמרגד מהיר עם עיטורי כתום',
    cost: 3,
    swatchHex: '#059669',
  },
  {
    id: 'color_ocean',
    kind: 'color',
    value: 'ocean',
    label: 'טורקיז מעמקים',
    description: 'גווני אלמוג וים עמוק מעולם 5',
    cost: 4,
    swatchHex: '#0284c7',
  },
  {
    id: 'color_jungle',
    kind: 'color',
    value: 'jungle',
    label: 'ירוק ג׳ונגל',
    description: 'ירוק טרופי עם נגיעות שמש זהובות',
    cost: 4,
    swatchHex: '#15803d',
  },
  {
    id: 'color_galaxy',
    kind: 'color',
    value: 'galaxy',
    label: 'סגול גלקסיה',
    description: 'סגול חללי עם נצנוץ תכלת קוסמי',
    cost: 5,
    swatchHex: '#7c3aed',
  },
  {
    id: 'color_cyber_pink',
    kind: 'color',
    value: 'cyber_pink',
    label: 'ניאון סייבר',
    description: 'ורוד-ציאן עתידני ממגדלי עיר הסייבר',
    cost: 6,
    swatchHex: '#db2777',
  },
  {
    id: 'color_titanium',
    kind: 'color',
    value: 'titanium',
    label: 'כסף טיטניום',
    description: 'מתכת מלוטשת עם פסי תכלת נקיים',
    cost: 7,
    swatchHex: '#64748b',
  },
  {
    id: 'color_royal',
    kind: 'color',
    value: 'royal',
    label: 'זהב מלכותי',
    description: 'ציפוי זהב מבהיק לכוכבי על',
    cost: 8,
    swatchHex: '#d97706',
  },
  {
    id: 'color_rainbow',
    kind: 'color',
    value: 'rainbow',
    label: 'קשת הולוגרפית',
    description: 'שילוב סגול-זהב-ורוד נדיר במיוחד!',
    cost: 12,
    swatchHex: '#a855f7',
  },

  // ---- 3D HOVERING ROBOTIC PETS (6 items: free + 6..15 stars) ----
  {
    id: 'pet_none',
    kind: 'pet',
    value: 'none',
    label: 'ללא מלווה',
    description: 'פרומפטי יוצא למשימה לבדו',
    cost: 0,
    swatchHex: '#94a3b8',
  },
  {
    id: 'pet_mini_drone',
    kind: 'pet',
    value: 'mini_drone',
    label: 'רחפן מיני',
    description: 'רחפן קטן וחמוד שמרחף לצד פרומפטי',
    cost: 6,
    swatchHex: '#38bdf8',
  },
  {
    id: 'pet_robo_fish',
    kind: 'pet',
    value: 'robo_fish',
    label: 'דג-בוט מעמקים',
    description: 'דג רובוטי טורקיזי ששוחה באוויר',
    cost: 8,
    swatchHex: '#14b8a6',
  },
  {
    id: 'pet_firefly_bot',
    kind: 'pet',
    value: 'firefly_bot',
    label: 'גחלילית ג׳ונגל',
    description: 'גחלילית מכנית זוהרת עם כנפיים מרפרפות',
    cost: 10,
    swatchHex: '#84cc16',
  },
  {
    id: 'pet_cyber_cat',
    kind: 'pet',
    value: 'cyber_cat',
    label: 'חתול סייבר',
    description: 'חתלתול רובוטי סגול-ציאן מרחף!',
    cost: 12,
    swatchHex: '#ec4899',
  },
  {
    id: 'pet_cosmic_star',
    kind: 'pet',
    value: 'cosmic_star',
    label: 'כוכב קוסמי',
    description: 'כוכב-בוט מוזהב מוקף טבעת אור אגדית',
    cost: 15,
    swatchHex: '#f59e0b',
  },

  // ---- 3D PARTICLE TRAILS (5 items: free + 4..10 stars) ----
  {
    id: 'trail_none',
    kind: 'trail',
    value: 'none',
    label: 'ללא שובל',
    description: 'תנועה נקייה בלי אפקט שובל',
    cost: 0,
    swatchHex: '#94a3b8',
  },
  {
    id: 'trail_gold_stars',
    kind: 'trail',
    value: 'gold_stars',
    label: 'כוכבים מוזהבים',
    description: 'ניצוצות זהב נוצצים בעקבות פרומפטי',
    cost: 4,
    swatchHex: '#facc15',
  },
  {
    id: 'trail_fire_sparks',
    kind: 'trail',
    value: 'fire_sparks',
    label: 'ניצוצות אש',
    description: 'גיצים לוהטים של טורבו כתום-אדום',
    cost: 6,
    swatchHex: '#f97316',
  },
  {
    id: 'trail_cyber_cyan',
    kind: 'trail',
    value: 'cyber_cyan',
    label: 'שובל סייבר',
    description: 'גלי אנרגיה בציאן וסגול עתידני',
    cost: 8,
    swatchHex: '#06b6d4',
  },
  {
    id: 'trail_rainbow',
    kind: 'trail',
    value: 'rainbow',
    label: 'שובל קשת',
    description: 'קשת צבעונית חגיגית שזורחת בכל צעד!',
    cost: 10,
    swatchHex: '#a855f7',
  },
];

export const STICKERS: StickerDef[] = [
  // ---- 10 Funny failure & experiment stickers ----
  {
    id: 'jelly_chef',
    title: 'שף הפודינג',
    category: 'funny',
    description: "הקפצתם את פרומפטי לשמיים עם חפץ מג'לי!",
    hint: "נסו לבנות משהו מג'לי בשלב כלשהו",
    bonusStars: 1,
    accentColor: '#ec4899',
  },
  {
    id: 'origami_artist',
    title: 'אמן אוריגמי',
    category: 'funny',
    description: 'יצירת הנייר התקפלה או נקרעה לקונפטי מצחיק!',
    hint: 'נסו לבנות חפץ מנייר באחד האתגרים',
    bonusStars: 1,
    accentColor: '#64748b',
  },
  {
    id: 'ice_skater',
    title: 'מחליק אולימפי',
    category: 'funny',
    description: 'פרומפטי עשה החלקה מפוארת על חפץ מקרח!',
    hint: 'נסו לבנות גשר או סולם מקרח',
    bonusStars: 1,
    accentColor: '#06b6d4',
  },
  {
    id: 'tiny_titanic',
    title: 'טיטאניק זעירה',
    category: 'funny',
    description: 'גיליתם שסירה מברזל או אבן שוקעת במים!',
    hint: 'נסו לבנות סירה מחומר כבד בשלב נהר',
    bonusStars: 1,
    accentColor: '#0284c7',
  },
  {
    id: 'melted_puddle',
    title: 'שלולית קרח',
    category: 'funny',
    description: 'החום הפך את יצירת הקרח לשלולית מים!',
    hint: 'נסו לבנות מקרח ליד פנס זוהר, לבה או מטאורים',
    bonusStars: 1,
    accentColor: '#38bdf8',
  },
  {
    id: 'ai_guesser',
    title: 'מבלבל ה-AI',
    category: 'funny',
    description: 'שלחתם פרומפט חסר פרטים וגרמתם ל-AI לנחש!',
    hint: 'שלחו הוראה בלי חומר או בלי תכונה כדי לראות מה ה-AI מנחש',
    bonusStars: 1,
    accentColor: '#f59e0b',
  },
  {
    id: 'short_bridge',
    title: 'גשר ננסי!',
    category: 'funny',
    description: 'הגשר או הסולם יצאו קצרצרים מדי ונגמרו באמצע!',
    hint: 'נסו לבנות גשר או סולם קצר באחד השלבים',
    bonusStars: 1,
    accentColor: '#f97316',
  },
  {
    id: 'wind_umbrella',
    title: 'מטרייה הפוכה',
    category: 'funny',
    description: 'הרוח העזה הפכה את המטרייה כלפי השמיים!',
    hint: 'נסו לבנות מטרייה חלשה או קלה בשלב סופה',
    bonusStars: 1,
    accentColor: '#8b5cf6',
  },
  {
    id: 'burned_wood',
    title: 'מדורה מפתיעה',
    category: 'funny',
    description: 'העץ או הבד התחממו ליד הלבה או המנוע והעלו עשן מצחיק!',
    hint: 'נסו לבנות מעץ או בד ליד לבה, מטאורים או רקטה',
    bonusStars: 1,
    accentColor: '#dc2626',
  },
  {
    id: 'heavy_chute',
    title: 'מצנח מלבנים',
    category: 'funny',
    description: 'גיליתם שמצנח כבד מדי בכלל לא נפתח באוויר!',
    hint: 'נסו לבנות מצנח מברזל, אבן או עץ בשלב דאייה',
    bonusStars: 1,
    accentColor: '#0ea5e9',
  },

  // ---- 18 Mastery, World, Shop, Rank & Speedrun stickers ----
  {
    id: 'perfect_3star',
    title: 'דיוק של 100%',
    category: 'mastery',
    description: 'השלמתם שלב עם פרומפט מדויק לחלוטין (חפץ, חומר ותכונה)!',
    hint: 'השלימו שלב עם חפץ, חומר ותכונה מדויקים',
    bonusStars: 1,
    accentColor: '#eab308',
  },
  {
    id: 'free_writer',
    title: 'כותב חופשי',
    category: 'mastery',
    description: 'פתרתם שלב בעזרת כתיבת פרומפט חופשי בעברית!',
    hint: 'עברו למצב מתקדמים (ד׳–ו׳) ופתרו שלב בהקלדה',
    bonusStars: 1,
    accentColor: '#2563eb',
  },
  {
    id: 'river_captain',
    title: 'רב-חובל הנהר',
    category: 'mastery',
    description: 'חציתם את נהר המפלים בסירה צפה מעץ!',
    hint: 'השלימו את שלב 6 — נהר המפלים',
    bonusStars: 1,
    accentColor: '#0891b2',
  },
  {
    id: 'combo_architect',
    title: 'אדריכל כפול',
    category: 'mastery',
    description: 'פתרתם שלב שילוב עם פרומפט ארוך של 2 חפצים!',
    hint: 'השלימו שלב שילוב (×2) כמו שלב 7 — תהום המגדל',
    bonusStars: 1,
    accentColor: '#4f46e5',
  },
  {
    id: 'triple_master',
    title: 'מאסטר הפרומפט הארוך',
    category: 'mastery',
    description: 'השלמתם אתגר גמר משולש עם 3 חפצים בפרומפט אחד!',
    hint: 'השלימו אחד משלבי הגמר המשולשים (שלב 12, 24, 36, 48, 60, 72, 84 או 96)',
    bonusStars: 2,
    accentColor: '#f59e0b',
  },
  {
    id: 'world1_champ',
    title: 'כובש הארכיפלג',
    category: 'mastery',
    description: 'סיימתם את כל עולם 1 — ארכיפלג היסודות!',
    hint: 'השלימו את שלב 12 — גמר ארכיפלג היסודות',
    bonusStars: 1,
    accentColor: '#2563eb',
  },
  {
    id: 'ice_explorer',
    title: 'חוקר ממלכת הקרח',
    category: 'mastery',
    description: 'השלמתם את אתגרי עולם הקרח והרוחות!',
    hint: 'השלימו את שלב 24 — גמר ממלכת הקרח',
    bonusStars: 1,
    accentColor: '#06b6d4',
  },
  {
    id: 'lava_jumper',
    title: 'קופץ הלבה',
    category: 'mastery',
    description: 'זינקתם באומץ מעל לוע הלבה הבוער!',
    hint: 'השלימו את שלב 25 — לוע הלבה',
    bonusStars: 1,
    accentColor: '#ea580c',
  },
  {
    id: 'storm_breaker',
    title: 'שובר הסופות',
    category: 'mastery',
    description: 'התגברתם על סופת המטאורים בעזרת מטרייה עמידה!',
    hint: 'השלימו את שלב 26 — סופת המטאורים',
    bonusStars: 1,
    accentColor: '#7c3aed',
  },
  {
    id: 'space_commander',
    title: 'מפקד תחנת החלל',
    category: 'mastery',
    description: 'השלמתם את כל תחנת החלל הקוסמית!',
    hint: 'השלימו את שלב 48 — גמר הגלקסיה הגדול',
    bonusStars: 2,
    accentColor: '#6366f1',
  },
  {
    id: 'ocean_diver',
    title: 'צוללן המעמקים',
    category: 'mastery',
    description: 'כבשתם את ממלכת המעמקים ושוניות האלמוגים!',
    hint: 'השלימו את שלב 60 — גמר ממלכת המעמקים',
    bonusStars: 2,
    accentColor: '#0284c7',
  },
  {
    id: 'jungle_explorer',
    title: 'חוקר הג׳ונגל הפראי',
    category: 'mastery',
    description: 'עברתם את כל צמרות ומקדשי עולם 6!',
    hint: 'השלימו את שלב 72 — גמר הג׳ונגל הפראי',
    bonusStars: 2,
    accentColor: '#15803d',
  },
  {
    id: 'cyber_legend',
    title: 'אגדת עיר הסייבר',
    category: 'mastery',
    description: 'כבשתם את כל מגדלי עיר הסייבר העתידנית!',
    hint: 'השלימו את שלב 84 — גמר עיר הסייבר האגדי',
    bonusStars: 2,
    accentColor: '#db2777',
  },
  {
    id: 'wind_tamer',
    title: 'מאלף הסופות',
    category: 'mastery',
    description: 'עמדתם בהצלחה מול משבי רוח חזקים עם עוגן או אוהל עמיד לרוח!',
    hint: 'השלימו שלב עם רוח חזקה בעזרת עוגן, אוהל או מפרש',
    bonusStars: 1,
    accentColor: '#0d9488',
  },
  {
    id: 'lift_engineer',
    title: 'מהנדס המעליות',
    category: 'mastery',
    description: 'חציתם נהר לבה רותח בבטחה בעזרת מעלית מבודדת!',
    hint: 'השלימו שלב באמצעות מעלית מעל נהר לבה',
    bonusStars: 1,
    accentColor: '#4f46e5',
  },
  {
    id: 'storm_master',
    title: 'אלוף 8 העולמות!',
    category: 'mastery',
    description: 'הישג-על! השלמתם את כל 96 השלבים בכל 8 העולמות!',
    hint: 'השלימו את שלב 96 — גמר ממלכת הסופות האגדי',
    bonusStars: 3,
    accentColor: '#0f766e',
  },
  {
    id: 'sandbox_inventor',
    title: 'מדען ארגז החול',
    category: 'mastery',
    description: 'המצאתם יצירה מטורפת במעבדת ארגז החול החופשית!',
    hint: 'היכנסו לארגז החול ובנו שם יצירה חופשית',
    bonusStars: 1,
    accentColor: '#10b981',
  },
  {
    id: 'speedrun_racer',
    title: 'רץ הבזק',
    category: 'mastery',
    description: 'סיימתם בהצלחה אתגר מהירות של 3 שלבים ברצף!',
    hint: 'השלימו אתגר מהירות אחד (מדליית ארד, כסף או זהב)',
    bonusStars: 1,
    accentColor: '#f59e0b',
  },
  {
    id: 'speedrun_gold',
    title: 'שיאן מהירות בזהב',
    category: 'mastery',
    description: 'זכיתם במדליית זהב באתגר המהירות במהירות שיא!',
    hint: 'השיגו מדליית זהב באחד ממסלולי אתגר המהירות',
    bonusStars: 2,
    accentColor: '#d97706',
  },
  {
    id: 'pet_friend',
    title: 'חבר רובוטי',
    category: 'mastery',
    description: 'אימצתם חיית מחמד רובוטית מרחפת בחנות פרומפטי!',
    hint: 'רכשו חיית מחמד רובוטית אחת בחנות',
    bonusStars: 1,
    accentColor: '#14b8a6',
  },
  {
    id: 'rank_master',
    title: 'מהנדס בדרגה גבוהה',
    category: 'mastery',
    description: 'הגעתם לדרגה 4 (מהנדס שילובים) ומעלה במד ה-XP!',
    hint: 'צברו 480 נקודות XP מהשלבים, המשימות ואתגר המהירות',
    bonusStars: 1,
    accentColor: '#7c3aed',
  },
  // 4 RARE Daily Sandbox Patent Stickers
  {
    id: 'patent_spark',
    title: 'חלוץ הפטנטים',
    category: 'rare',
    description: 'מדבקה נדירה! פיצחתם את אתגר הפטנט היומי הראשון שלכם בארגז החול!',
    hint: 'השלימו אתגר פטנט יומי אחד בארגז החול',
    bonusStars: 2,
    accentColor: '#a855f7',
  },
  {
    id: 'patent_alchemist',
    title: 'אלכימאי החומרים',
    category: 'rare',
    description: 'מדבקה נדירה! פיצחתם פטנט ברמת מומחה או אגדי בעזרת חומר מדויק!',
    hint: 'השלימו אתגר פטנט ברמת מומחה/אגדי או 3 פטנטים בסך הכול',
    bonusStars: 3,
    accentColor: '#ec4899',
  },
  {
    id: 'patent_tester',
    title: 'מבחן המעבדה',
    category: 'rare',
    description: 'מדבקה נדירה! בניתם פטנט מדויק והעברתם אותו בהצלחה בבדיקה הפיזיקלית!',
    hint: 'השלימו אתגר פטנט שדורש הרצת בדיקה חיה (מים/אש/קפיצה/סיבוב)',
    bonusStars: 2,
    accentColor: '#06b6d4',
  },
  {
    id: 'patent_grandmaster',
    title: 'גאון הפטנטים האגדי',
    category: 'rare',
    description: 'מדבקה אגדית! השלמתם את כל 3 אתגרי הפטנט היומיים בארגז החול ביום אחד!',
    hint: 'השלימו את כל 3 אתגרי הפטנט של היום בארגז החול (3/3)',
    bonusStars: 5,
    accentColor: '#f59e0b',
  },
];

export function evaluateNewStickersForAttempt(
  progress: SaveProgress,
  result: EvaluationResult,
  ageMode: AgeMode,
): StickerDef[] {
  const already = new Set(progress.unlockedStickers);
  const newlyUnlocked: StickerDef[] = [];

  const grant = (id: string) => {
    if (already.has(id)) return;
    const def = STICKERS.find((s) => s.id === id);
    if (def) {
      already.add(id);
      newlyUnlocked.push(def);
    }
  };

  const anyGuessed =
    result.parsed.guessedSummary.length > 0 ||
    result.stepResults.some((sr) => sr.parsed.guessedSummary.length > 0);
  if (anyGuessed) {
    grant('ai_guesser');
  }

  if (!result.passed) {
    const outcomes = new Set([result.outcome, ...result.stepResults.map((s) => s.outcome)]);
    if (outcomes.has('fail_jelly_bounce')) grant('jelly_chef');
    if (outcomes.has('fail_paper_collapse')) grant('origami_artist');
    if (outcomes.has('fail_ice_slip') || outcomes.has('fail_shatter')) grant('ice_skater');
    if (outcomes.has('fail_sink')) grant('tiny_titanic');
    if (outcomes.has('fail_ice_melt')) grant('melted_puddle');
    if (outcomes.has('fail_too_short')) grant('short_bridge');
    if (outcomes.has('fail_wind_flip')) grant('wind_umbrella');
    if (outcomes.has('fail_burn')) grant('burned_wood');
    if (outcomes.has('fail_heavy_parachute')) grant('heavy_chute');
  } else {
    if (result.isPerfectPrecision) grant('perfect_3star');
    if (ageMode === 'advanced') grant('free_writer');
    if (result.levelId === 6) grant('river_captain');
    if (result.levelId === 12) grant('world1_champ');
    if (result.levelId === 24) grant('ice_explorer');
    if (result.levelId === 25) grant('lava_jumper');
    if (result.levelId === 26) grant('storm_breaker');
    if (result.levelId === 48) grant('space_commander');
    if (result.levelId === 60) grant('ocean_diver');
    if (result.levelId === 72) grant('jungle_explorer');
    if (result.levelId === 84) grant('cyber_legend');
    if (result.levelId === 96) grant('storm_master');
    if (result.stepResults.some((s) => s.requiredObject === 'anchor' || s.requiredObject === 'sail' || s.requiredObject === 'tent')) {
      grant('wind_tamer');
    }
    if (result.stepResults.some((s) => s.requiredObject === 'elevator')) {
      grant('lift_engineer');
    }
    if (result.stepResults.length >= 2) grant('combo_architect');
    if (result.stepResults.length >= 3) grant('triple_master');
  }

  // Check meta-progress stickers as well (rank, pets, speedrun)
  for (const st of evaluateMetaStickers(progress, already)) {
    newlyUnlocked.push(st);
  }

  return newlyUnlocked;
}

export function evaluateMetaStickers(
  progress: SaveProgress,
  alreadyOverride?: Set<string>,
): StickerDef[] {
  const already = alreadyOverride ?? new Set(progress.unlockedStickers);
  const out: StickerDef[] = [];

  const grant = (id: string) => {
    if (already.has(id)) return;
    const def = STICKERS.find((s) => s.id === id);
    if (def) {
      already.add(id);
      out.push(def);
    }
  };

  const hasPet = progress.ownedItems.some((id) => id.startsWith('pet_') && id !== 'pet_none');
  if (hasPet) grant('pet_friend');

  const totalSpeedruns =
    progress.speedrunMedals.gold + progress.speedrunMedals.silver + progress.speedrunMedals.bronze;
  if (totalSpeedruns >= 1) grant('speedrun_racer');
  if (progress.speedrunMedals.gold >= 1) grant('speedrun_gold');

  if (getRankInfo(progress.xp).current.level >= 4) grant('rank_master');

  return out;
}

export function evaluatePatentStickers(
  progress: SaveProgress,
  patent: DailyPatentChallengeDef,
  completedTodayCount: number,
): StickerDef[] {
  const already = new Set(progress.unlockedStickers);
  const out: StickerDef[] = [];

  const grant = (id: string) => {
    if (already.has(id)) return;
    const def = STICKERS.find((s) => s.id === id);
    if (def) {
      already.add(id);
      out.push(def);
    }
  };

  if ((progress.totalPatentsSolved ?? 0) >= 1) grant('patent_spark');
  if (patent.difficulty !== 'hard' || (progress.totalPatentsSolved ?? 0) >= 3) {
    grant('patent_alchemist');
  }
  if (Boolean(patent.requiredTest)) grant('patent_tester');
  if (completedTodayCount >= 3) grant('patent_grandmaster');

  // Also check if XP from the patent crossed Rank 4!
  for (const st of evaluateMetaStickers(progress, already)) {
    out.push(st);
  }

  return out;
}
