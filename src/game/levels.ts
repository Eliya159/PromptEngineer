import type {
  BlockOption,
  BlockSlotSelection,
  LevelConfig,
  LevelStepSpec,
  PromptMaterial,
  PromptObject,
  PromptTrait,
  WorldConfig,
  WorldId,
} from './types';

export const WORLDS: WorldConfig[] = [
  {
    id: 1,
    title: 'ארכיפלג היסודות',
    subtitle: 'איים מרחפים שטופי שמש',
    description: 'למדו לבנות גשרים, סולמות, חומות וסירות — וחברו ביניהם לפרומפטים ארוכים!',
    accentHex: '#2563eb',
    skyTop: 0x5ab9ff,
    skyBottom: 0xd6f1ff,
    islandTopHex: 0x4ade80,
    islandBottomHex: 0xc07a4b,
    ambientEffect: 'clouds',
    startLevelId: 1,
    endLevelId: 12,
    featuredObjects: ['bridge', 'ladder', 'weight', 'wall', 'lantern', 'boat'],
  },
  {
    id: 2,
    title: 'ממלכת הקרח והרוחות',
    subtitle: 'קרחונים, שלג וזוהר צפוני',
    description: 'גלו מצנחי בד ומגנטים חזקים, והתגברו על קרחונים חלקלקים ורוחות קפואות!',
    accentHex: '#0891b2',
    skyTop: 0x1e40af,
    skyBottom: 0x67e8f9,
    islandTopHex: 0xe0f2fe,
    islandBottomHex: 0x64748b,
    ambientEffect: 'snow',
    startLevelId: 13,
    endLevelId: 24,
    featuredObjects: ['parachute', 'magnet', 'ladder', 'bridge', 'boat', 'umbrella'],
  },
  {
    id: 3,
    title: 'קניון הלבה והמטאורים',
    subtitle: 'הרי געש, אש וסופות שמיים',
    description: 'שלבו טרמפולינות קופצניות, מטריות ומגני אנרגיה מול לבה רותחת ומטאורים!',
    accentHex: '#ea580c',
    skyTop: 0x7c2d12,
    skyBottom: 0xfb923c,
    islandTopHex: 0x57534e,
    islandBottomHex: 0x292524,
    ambientEffect: 'embers',
    startLevelId: 25,
    endLevelId: 36,
    featuredObjects: ['trampoline', 'umbrella', 'shield', 'wall', 'bridge', 'weight'],
  },
  {
    id: 4,
    title: 'תחנת החלל הקוסמית',
    subtitle: 'אסטרואידים, לייזר ושיגורי רקטות',
    description: 'שגרו רקטות בין אסטרואידים, הפעילו מגני קריסטל ושלטו בפרומפטים משולשים!',
    accentHex: '#7c3aed',
    skyTop: 0x0f172a,
    skyBottom: 0x4c1d95,
    islandTopHex: 0x6366f1,
    islandBottomHex: 0x1e1b4b,
    ambientEffect: 'stars',
    startLevelId: 37,
    endLevelId: 48,
    featuredObjects: ['rocket', 'shield', 'magnet', 'parachute', 'lantern', 'trampoline'],
  },
  {
    id: 5,
    title: 'ממלכת המעמקים',
    subtitle: 'שוניות אלמוגים, בועות ושערים תת-ימיים',
    description: 'צללו לשוניות האלמוגים! שלבו סירות, מגני אנרגיה, פנסים ומגנטים במעמקי האוקיינוס!',
    accentHex: '#0284c7',
    skyTop: 0x0c4a6e,
    skyBottom: 0x2dd4bf,
    islandTopHex: 0xfde68a,
    islandBottomHex: 0x0f766e,
    ambientEffect: 'bubbles',
    startLevelId: 49,
    endLevelId: 60,
    featuredObjects: ['boat', 'lantern', 'shield', 'magnet', 'bridge', 'trampoline'],
  },
  {
    id: 6,
    title: 'הג׳ונגל הפראי',
    subtitle: 'חופות ענק, מפלים ומקדשים עתיקים',
    description: 'טפסו מעל צמרות הג׳ונגל, דאו במצנחי בד וזנקו בטרמפולינות מעל מפלים שוצפים!',
    accentHex: '#15803d',
    skyTop: 0x065f46,
    skyBottom: 0xa7f3d0,
    islandTopHex: 0x22c55e,
    islandBottomHex: 0x713f12,
    ambientEffect: 'leaves',
    startLevelId: 61,
    endLevelId: 72,
    featuredObjects: ['ladder', 'parachute', 'boat', 'wall', 'trampoline', 'weight'],
  },
  {
    id: 7,
    title: 'עיר הסייבר',
    subtitle: 'מגדלי ניאון, לייזרים ושיגורים עתידניים',
    description: 'שלטו בפרומפטים משולשים עם רקטות, מגני קריסטל ומגנטים מעל עיר העתיד!',
    accentHex: '#db2777',
    skyTop: 0x1e1b4b,
    skyBottom: 0x0ea5e9,
    islandTopHex: 0x38bdf8,
    islandBottomHex: 0x1e293b,
    ambientEffect: 'cyber',
    startLevelId: 73,
    endLevelId: 84,
    featuredObjects: ['rocket', 'shield', 'magnet', 'trampoline', 'bridge', 'lantern'],
  },
  {
    id: 8,
    title: 'ממלכת הסופות והטבע',
    subtitle: 'משבי רוח, נהרות לבה וזרמים שוצפים',
    description: 'התמודדו עם מכשולי סביבה דינמיים! השתמשו בעוגן, מפרש, אוהל, מעלית, טיטניום, גומי וזכוכית מחוסמת!',
    accentHex: '#0d9488',
    skyTop: 0x1e3a5f,
    skyBottom: 0x64b5f6,
    islandTopHex: 0x10b981,
    islandBottomHex: 0x475569,
    ambientEffect: 'storm',
    startLevelId: 85,
    endLevelId: 96,
    featuredObjects: ['anchor', 'sail', 'tent', 'elevator', 'bridge', 'boat'],
  },
];

export const OBJECT_OPTIONS: BlockOption<PromptObject>[] = [
  { id: 'bridge', label: 'גשר', accentColor: '#2563eb', bgTint: '#eff6ff', shortHint: 'לחצות תהום' },
  { id: 'ladder', label: 'סולם', accentColor: '#0284c7', bgTint: '#f0f9ff', shortHint: 'לטפס למעלה' },
  { id: 'weight', label: 'משקולת', accentColor: '#4f46e5', bgTint: '#eef2ff', shortHint: 'ללחוץ בכוח' },
  { id: 'wall', label: 'חומה', accentColor: '#7c3aed', bgTint: '#f5f3ff', shortHint: 'לחסום סלעים' },
  { id: 'lantern', label: 'פנס', accentColor: '#d97706', bgTint: '#fffbeb', shortHint: 'להאיר בחושך' },
  { id: 'boat', label: 'סירה', accentColor: '#0891b2', bgTint: '#ecfeff', shortHint: 'לשוט בנהר' },
  { id: 'trampoline', label: 'טרמפולינה', accentColor: '#db2777', bgTint: '#fdf2f8', shortHint: 'לזנק רחוק' },
  { id: 'umbrella', label: 'מטרייה', accentColor: '#9333ea', bgTint: '#faf5ff', shortHint: 'להגן מלמעלה' },
  { id: 'parachute', label: 'מצנח', accentColor: '#0ea5e9', bgTint: '#f0f9ff', shortHint: 'לדאות למטה' },
  { id: 'magnet', label: 'מגנט', accentColor: '#e11d48', bgTint: '#fff1f2', shortHint: 'למשוך מתכת' },
  { id: 'shield', label: 'מגן אנרגיה', accentColor: '#06b6d4', bgTint: '#ecfeff', shortHint: 'כיפת הגנה' },
  { id: 'rocket', label: 'רקטה', accentColor: '#ea580c', bgTint: '#fff7ed', shortHint: 'להמריא גבוה' },
  { id: 'anchor', label: 'עוגן', accentColor: '#334155', bgTint: '#f1f5f9', shortHint: 'להחזיק ברוח' },
  { id: 'sail', label: 'מפרש', accentColor: '#0284c7', bgTint: '#e0f2fe', shortHint: 'לתפוס רוח' },
  { id: 'tent', label: 'אוהל', accentColor: '#0d9488', bgTint: '#f0fdfa', shortHint: 'מחסה מסופה' },
  { id: 'elevator', label: 'מעלית', accentColor: '#4f46e5', bgTint: '#eef2ff', shortHint: 'לעלות מעל לבה' },
];

export const MATERIAL_OPTIONS: BlockOption<PromptMaterial>[] = [
  { id: 'jelly', label: "ג'לי", accentColor: '#ec4899', bgTint: '#fdf2f8', shortHint: 'קופצני ורועד' },
  { id: 'paper', label: 'נייר', accentColor: '#64748b', bgTint: '#f8fafc', shortHint: 'דק וקל מאוד' },
  { id: 'wood', label: 'עץ', accentColor: '#b45309', bgTint: '#fef3c7', shortHint: 'טבעי וצף' },
  { id: 'stone', label: 'אבן', accentColor: '#475569', bgTint: '#f1f5f9', shortHint: 'כבד וקשיח' },
  { id: 'iron', label: 'ברזל', accentColor: '#1e293b', bgTint: '#e2e8f0', shortHint: 'חזק ועמיד' },
  { id: 'ice', label: 'קרח', accentColor: '#0891b2', bgTint: '#ecfeff', shortHint: 'חלקלק ונמס' },
  { id: 'fabric', label: 'בד', accentColor: '#0284c7', bgTint: '#e0f2fe', shortHint: 'רך ודואה' },
  { id: 'crystal', label: 'קריסטל', accentColor: '#7c3aed', bgTint: '#f3e8ff', shortHint: 'מוליך אנרגיה' },
  { id: 'titanium', label: 'טיטניום', accentColor: '#0f172a', bgTint: '#e2e8f0', shortHint: 'חזק וחסין חום' },
  { id: 'rubber', label: 'גומי', accentColor: '#be123c', bgTint: '#fff1f2', shortHint: 'גמיש וצף' },
  { id: 'tempered_glass', label: 'זכוכית מחוסמת', accentColor: '#0369a1', bgTint: '#e0f2fe', shortHint: 'שקופה ועמידה' },
];

export const TRAIT_OPTIONS: BlockOption<PromptTrait>[] = [
  { id: 'short', label: 'קצר', accentColor: '#ea580c', bgTint: '#fff7ed', shortHint: 'קטן וקצרצר' },
  { id: 'long', label: 'ארוך', accentColor: '#059669', bgTint: '#ecfdf5', shortHint: 'מגיע רחוק' },
  { id: 'tall', label: 'גבוה', accentColor: '#0d9488', bgTint: '#f0fdfa', shortHint: 'מטפס לגובה' },
  { id: 'heavy', label: 'כבד', accentColor: '#4338ca', bgTint: '#eef2ff', shortHint: 'משקל ענק' },
  { id: 'light', label: 'קל', accentColor: '#0284c7', bgTint: '#f0f9ff', shortHint: 'כמו נוצה' },
  { id: 'glowing', label: 'זוהר', accentColor: '#ca8a04', bgTint: '#fefce8', shortHint: 'מפיץ אור חזק' },
  { id: 'strong', label: 'חזק', accentColor: '#dc2626', bgTint: '#fef2f2', shortHint: 'עמיד ומחוזק' },
  { id: 'floating', label: 'צף', accentColor: '#0284c7', bgTint: '#e0f2fe', shortHint: 'צף על המים' },
  { id: 'bouncy', label: 'קופצני', accentColor: '#db2777', bgTint: '#fce7f3', shortHint: 'משגר לשמיים' },
  { id: 'fireproof', label: 'עמיד לחום', accentColor: '#ea580c', bgTint: '#ffedd5', shortHint: 'נגד אש וחום' },
  { id: 'wide', label: 'רחב', accentColor: '#0891b2', bgTint: '#ecfeff', shortHint: 'פרוס וגדול' },
  { id: 'magnetic', label: 'מגנטי', accentColor: '#e11d48', bgTint: '#ffe4e6', shortHint: 'מושך מתכת' },
  { id: 'windproof', label: 'עמיד לרוח', accentColor: '#0d9488', bgTint: '#ccfbf1', shortHint: 'יציב בסערה' },
  { id: 'insulated', label: 'מבודד', accentColor: '#4f46e5', bgTint: '#e0e7ff', shortHint: 'נגד חום וסופה' },
  { id: 'flexible', label: 'גמיש', accentColor: '#16a34a', bgTint: '#dcfce7', shortHint: 'מתכופף ברוח' },
];

export const OBJECT_LABELS: Record<PromptObject, string> = {
  bridge: 'גשר',
  ladder: 'סולם',
  weight: 'משקולת',
  wall: 'חומה',
  lantern: 'פנס',
  boat: 'סירה',
  trampoline: 'טרמפולינה',
  umbrella: 'מטרייה',
  parachute: 'מצנח',
  magnet: 'מגנט',
  shield: 'מגן אנרגיה',
  rocket: 'רקטה',
  anchor: 'עוגן',
  sail: 'מפרש',
  tent: 'אוהל',
  elevator: 'מעלית',
};

export const MATERIAL_LABELS: Record<PromptMaterial, string> = {
  jelly: "ג'לי",
  paper: 'נייר',
  wood: 'עץ',
  stone: 'אבן',
  iron: 'ברזל',
  ice: 'קרח',
  fabric: 'בד',
  crystal: 'קריסטל',
  titanium: 'טיטניום',
  rubber: 'גומי',
  tempered_glass: 'זכוכית מחוסמת',
};

export const TRAIT_LABELS: Record<PromptTrait, string> = {
  short: 'קצר',
  long: 'ארוך',
  tall: 'גבוה',
  heavy: 'כבד',
  light: 'קל',
  glowing: 'זוהר',
  strong: 'חזק',
  floating: 'צף',
  bouncy: 'קופצני',
  fireproof: 'עמיד לחום',
  wide: 'רחב',
  magnetic: 'מגנטי',
  windproof: 'עמיד לרוח',
  insulated: 'מבודד',
  flexible: 'גמיש',
};

// Reusable step blueprint factories so all 48 stages stay crisp, consistent, and expressive
const S = {
  bridge: (label = 'חציית התהום', fire = false): LevelStepSpec => ({
    label,
    requiredObject: 'bridge',
    validMaterials: fire
      ? ['iron', 'stone', 'titanium']
      : ['wood', 'stone', 'iron', 'crystal', 'titanium'],
    validTraits: fire
      ? ['long', 'strong', 'fireproof', 'insulated', 'windproof']
      : ['long', 'strong', 'wide', 'windproof'],
    hazard: fire ? 'lava' : 'gap',
    dynamicHazards: fire ? ['lava_river'] : undefined,
  }),
  ladder: (label = 'טיפוס לצוק'): LevelStepSpec => ({
    label,
    requiredObject: 'ladder',
    validMaterials: ['wood', 'iron', 'stone', 'crystal', 'titanium'],
    validTraits: ['tall', 'long', 'strong', 'windproof'],
    hazard: 'cliff',
  }),
  weight: (label = 'לחיצה על הלחצן'): LevelStepSpec => ({
    label,
    requiredObject: 'weight',
    validMaterials: ['iron', 'stone', 'titanium'],
    validTraits: ['heavy', 'strong'],
    hazard: 'button',
  }),
  wall: (label = 'חסימת סלעים'): LevelStepSpec => ({
    label,
    requiredObject: 'wall',
    validMaterials: ['stone', 'iron', 'crystal', 'titanium', 'tempered_glass'],
    validTraits: ['strong', 'tall', 'heavy', 'wide', 'windproof'],
    hazard: 'boulder',
  }),
  lantern: (label = 'הארת החושך'): LevelStepSpec => ({
    label,
    requiredObject: 'lantern',
    validMaterials: ['iron', 'stone', 'wood', 'crystal', 'titanium', 'tempered_glass'],
    validTraits: ['glowing'],
    hazard: 'dark',
  }),
  boat: (label = 'חציית הנהר'): LevelStepSpec => ({
    label,
    requiredObject: 'boat',
    validMaterials: ['wood', 'rubber'],
    validTraits: ['floating', 'strong', 'long', 'wide', 'flexible'],
    hazard: 'water',
    dynamicHazards: ['water_river'],
  }),
  trampoline: (label = 'זינוק מעל המכשול', lava = true): LevelStepSpec => ({
    label,
    requiredObject: 'trampoline',
    validMaterials: lava
      ? ['iron', 'wood', 'crystal', 'titanium']
      : ['iron', 'wood', 'fabric', 'crystal', 'rubber', 'titanium'],
    validTraits: ['bouncy', 'fireproof', 'strong', 'flexible'],
    hazard: lava ? 'lava' : 'gap',
    dynamicHazards: lava ? ['lava_river'] : undefined,
  }),
  umbrella: (label = 'הגנה מלמעלה', fire = true): LevelStepSpec => ({
    label,
    requiredObject: 'umbrella',
    validMaterials: fire
      ? ['iron', 'stone', 'crystal', 'titanium', 'tempered_glass']
      : ['iron', 'stone', 'wood', 'fabric', 'titanium', 'tempered_glass'],
    validTraits: fire
      ? ['fireproof', 'strong', 'heavy', 'wide', 'insulated']
      : ['strong', 'wide', 'heavy', 'windproof'],
    hazard: fire ? 'meteors' : 'wind_drop',
    dynamicHazards: fire ? ['lava_river'] : ['wind_gust'],
  }),
  parachute: (label = 'דאייה בטוחה למטה'): LevelStepSpec => ({
    label,
    requiredObject: 'parachute',
    validMaterials: ['fabric', 'rubber'],
    validTraits: ['wide', 'light', 'floating', 'flexible'],
    hazard: 'wind_drop',
    dynamicHazards: ['wind_gust'],
  }),
  magnet: (label = 'משיכת שער המתכת'): LevelStepSpec => ({
    label,
    requiredObject: 'magnet',
    validMaterials: ['iron', 'crystal', 'titanium'],
    validTraits: ['magnetic', 'strong'],
    hazard: 'magnet_gate',
  }),
  shield: (label = 'הפעלת מגן אנרגיה'): LevelStepSpec => ({
    label,
    requiredObject: 'shield',
    validMaterials: ['crystal', 'iron', 'titanium', 'tempered_glass'],
    validTraits: ['strong', 'glowing', 'fireproof', 'wide', 'magnetic', 'insulated', 'windproof'],
    hazard: 'laser',
  }),
  rocket: (label = 'שיגור לגובה'): LevelStepSpec => ({
    label,
    requiredObject: 'rocket',
    validMaterials: ['iron', 'crystal', 'titanium'],
    validTraits: ['strong', 'fireproof', 'tall', 'glowing', 'insulated'],
    hazard: 'space_launch',
  }),
  anchor: (label = 'עיגון מול הסופה'): LevelStepSpec => ({
    label,
    requiredObject: 'anchor',
    validMaterials: ['titanium', 'iron', 'stone'],
    validTraits: ['heavy', 'windproof', 'strong'],
    hazard: 'wind_storm',
    dynamicHazards: ['wind_gust'],
  }),
  sail: (label = 'שייט ברוח חזקה'): LevelStepSpec => ({
    label,
    requiredObject: 'sail',
    validMaterials: ['fabric', 'rubber'],
    validTraits: ['flexible', 'wide', 'light', 'floating'],
    hazard: 'river_current',
    dynamicHazards: ['wind_gust', 'water_river'],
  }),
  tent: (label = 'מחסה מסופת אש ורוח', lava = false): LevelStepSpec => ({
    label,
    requiredObject: 'tent',
    validMaterials: lava
      ? ['titanium', 'iron', 'tempered_glass']
      : ['titanium', 'iron', 'tempered_glass', 'fabric', 'rubber'],
    validTraits: lava
      ? ['insulated', 'fireproof', 'windproof', 'strong']
      : ['windproof', 'insulated', 'strong', 'flexible', 'wide'],
    hazard: lava ? 'lava_lift' : 'wind_storm',
    dynamicHazards: lava ? ['wind_gust', 'lava_river'] : ['wind_gust'],
  }),
  elevator: (label = 'מעלית מעל נהר לבה', lava = true): LevelStepSpec => ({
    label,
    requiredObject: 'elevator',
    validMaterials: lava
      ? ['titanium', 'iron', 'stone', 'tempered_glass']
      : ['titanium', 'iron', 'stone', 'wood', 'tempered_glass'],
    validTraits: lava
      ? ['insulated', 'fireproof', 'strong', 'tall']
      : ['strong', 'tall', 'windproof', 'insulated'],
    hazard: lava ? 'lava_lift' : 'cliff',
    dynamicHazards: lava ? ['lava_river'] : ['wind_gust'],
  }),
};

interface LevelSeed {
  id: number;
  worldId: WorldId;
  stageInWorld: number;
  title: string;
  subtitle: string;
  goalText: string;
  steps: LevelStepSpec[];
  hints: [string, string, string];
  lessonTitle: string;
  lessonBody: string;
  sampleGoodPrompt: string;
  themeSkyTop?: number;
  themeSkyBottom?: number;
  isDarkCave?: boolean;
  isVolcano?: boolean;
  isStorm?: boolean;
  isIce?: boolean;
  isSpace?: boolean;
  isOcean?: boolean;
  isJungle?: boolean;
  isCyber?: boolean;
  isNatureStorm?: boolean;
}

function makeLevel(seed: LevelSeed): LevelConfig {
  const world = WORLDS.find((w) => w.id === seed.worldId) ?? WORLDS[0];
  const first = seed.steps[0];
  return {
    id: seed.id,
    worldId: seed.worldId,
    stageInWorld: seed.stageInWorld,
    title: seed.title,
    subtitle: seed.subtitle,
    goalText: seed.goalText,
    steps: seed.steps,
    requiredObject: first.requiredObject,
    validMaterials: first.validMaterials,
    validTraits: first.validTraits,
    hints: seed.hints,
    lessonTitle: seed.lessonTitle,
    lessonBody: seed.lessonBody,
    sampleGoodPrompt: seed.sampleGoodPrompt,
    themeSkyTop: seed.themeSkyTop ?? world.skyTop,
    themeSkyBottom: seed.themeSkyBottom ?? world.skyBottom,
    isDarkCave: seed.isDarkCave,
    isVolcano: seed.isVolcano ?? seed.worldId === 3,
    isStorm: seed.isStorm,
    isIce: seed.isIce ?? seed.worldId === 2,
    isSpace: seed.isSpace ?? seed.worldId === 4,
    isOcean: seed.isOcean ?? seed.worldId === 5,
    isJungle: seed.isJungle ?? seed.worldId === 6,
    isCyber: seed.isCyber ?? seed.worldId === 7,
    isNatureStorm: seed.isNatureStorm ?? seed.worldId === 8,
  };
}

export const LEVELS: LevelConfig[] = [
  // =========================================================================
  // WORLD 1: ארכיפלג היסודות (Stages 1–12)
  // =========================================================================
  makeLevel({
    id: 1,
    worldId: 1,
    stageInWorld: 1,
    title: 'גשר מעל התהום',
    subtitle: 'אי התהום',
    goalText: 'עזרו לפרומפטי לחצות את התהום הרחבה אל דגל הכוכב!',
    steps: [S.bridge()],
    hints: [
      'כדי לחצות בין שני איים מעל תהום, איזה חפץ צריך לבנות?',
      'התהום רחבה מאוד! צריך גשר ארוך (או חזק) שלא יקרוס.',
      'נסו לבקש: "גשר ארוך מברזל" או "גשר ארוך מעץ".',
    ],
    lessonTitle: 'דיוק בגודל ובחומר!',
    lessonBody:
      'כשמבקשים מ-AI רק "גשר", הוא עלול לנחש חומר מצחיק או אורך קצר מדי. הוספת חומר (עץ/אבן/ברזל) ואורך (ארוך) נותנת תוצאה מושלמת!',
    sampleGoodPrompt: 'צור גשר ארוך מברזל',
  }),
  makeLevel({
    id: 2,
    worldId: 1,
    stageInWorld: 2,
    title: 'המגדל הגבוה',
    subtitle: 'צוק העננים',
    goalText: 'פרומפטי צריך לטפס לראש הצוק הגבוה כדי להגיע לכוכב!',
    steps: [S.ladder()],
    hints: [
      'איך אפשר לטפס למעלה על קיר צוק תלול?',
      'סולם קצר לא יגיע לקצה הצוק! צריך סולם גבוה מחומר יציב.',
      'נסו לבקש: "סולם גבוה מעץ" או "סולם גבוה מברזל".',
    ],
    lessonTitle: 'תכונות מתאימות למשימה!',
    lessonBody:
      'בחירת המילה המדויקת ("גבוה") וחומר שלא מחליק ולא מתקפל גורמת ל-AI לבנות בדיוק את הכלי שמתאים לגובה הצוק.',
    sampleGoodPrompt: 'צור סולם גבוה מעץ',
    themeSkyTop: 0x4ca6ff,
    themeSkyBottom: 0xffe4c4,
  }),
  makeLevel({
    id: 3,
    worldId: 1,
    stageInWorld: 3,
    title: 'לחצן הענק',
    subtitle: 'שער המכניקה',
    goalText: 'הניחו חפץ כבד על הלחצן האדום כדי לפתוח את שער האנרגיה!',
    steps: [S.weight()],
    hints: [
      'פרומפטי קל מדי כדי להשאיר את הלחצן האדום לחוץ למטה...',
      'איזה חפץ נועד ללחוץ בכובד, ומאיזה חומר כבד כדאי להכין אותו?',
      'נסו לבקש: "משקולת כבדה מברזל" או "משקולת כבדה מאבן".',
    ],
    lessonTitle: 'הקשר בין חומר לתכונה!',
    lessonBody:
      "גם אם מבקשים משקולת, משקולת מנייר או מג'לי לא תעבוד! הנדסת פרומפטים טובה משלבת חפץ + חומר מתאים + תכונה מחזקת.",
    sampleGoodPrompt: 'צור משקולת כבדה מברזל',
  }),
  makeLevel({
    id: 4,
    worldId: 1,
    stageInWorld: 4,
    title: 'תותח הסלעים',
    subtitle: 'מבצר הרוחות',
    goalText: 'תותח יורה אבנים על השביל! בנו מגן יציב שיחסום אותן.',
    steps: [S.wall()],
    hints: [
      'כדי לעצור אבנים עפות, צריך מבנה רחב שחוסם את השביל.',
      'נייר נקרע וקרח מתנפץ! איזה חומר קשיח ואיזו תכונה יחזיקו מעמד?',
      'נסו לבקש: "חומה חזקה מאבן" או "חומה גבוהה מברזל".',
    ],
    lessonTitle: 'חשיבה על עמידות!',
    lessonBody:
      'ל-AI אין היגיון משלו לגבי סלעים עפים — אתם המהנדסים שצריכים להגדיר חומה חזקה מאבן או ברזל שתעמוד בפגיעה!',
    sampleGoodPrompt: 'צור חומה חזקה מאבן',
    themeSkyTop: 0x76b0ff,
    themeSkyBottom: 0xfde2c4,
  }),
  makeLevel({
    id: 5,
    worldId: 1,
    stageInWorld: 5,
    title: 'המערה האפלה',
    subtitle: 'אי הקריסטל הלילי',
    goalText: 'המערה חשוכה לגמרי ופרומפטי לא רואה את הדרך! האירי/האר את השביל!',
    steps: [S.lantern()],
    hints: [
      'בחושך מוחלט צריך חפץ שמפיץ אור כדי לחשוף את השביל.',
      'זהירות! פנס בלי המילה "זוהר" יגיע כבוי, ופנס מקרח יימס מהחום!',
      'נסו לבקש: "פנס זוהר מברזל" או "פנס זוהר מאבן".',
    ],
    lessonTitle: 'אל תשכחו את הפעולה החשובה!',
    lessonBody:
      'ה-AI מבצע רק את מה שביקשתם: פנס בלי "זוהר" מגיע כבוי! תמיד בדקו שהוספתם את התכונה שמפעילה את החפץ.',
    sampleGoodPrompt: 'צור פנס זוהר מברזל',
    themeSkyTop: 0x162447,
    themeSkyBottom: 0x324a78,
    isDarkCave: true,
  }),
  makeLevel({
    id: 6,
    worldId: 1,
    stageInWorld: 6,
    title: 'נהר המפלים',
    subtitle: 'אי המים הסוער',
    goalText: 'נהר גועש חוסם את המעבר! בנו כלי שיט צף שיישא את פרומפטי לגדה השנייה.',
    steps: [S.boat()],
    hints: [
      'איזה כלי תחבורה מתאים לחצות נהר מים סוער?',
      'אבן וברזל כבדים מדי ושוקעים! איזה חומר טבעי צף נהדר על המים?',
      'נסו לבקש: "סירה צפה מעץ" או "סירה חזקה מעץ".',
    ],
    lessonTitle: 'התאמת חומר לסביבת מים!',
    lessonBody:
      'בניגוד לשלבים קודמים שבהם ברזל ואבן ניצחו — במים הם שוקעים! פרומפט חכם מתאים את החומר לתנאי הסביבה.',
    sampleGoodPrompt: 'צור סירה צפה מעץ',
    themeSkyTop: 0x38bdf8,
    themeSkyBottom: 0xbae6fd,
  }),
  // World 1 Combo Stages (×2)
  makeLevel({
    id: 7,
    worldId: 1,
    stageInWorld: 7,
    title: 'תהום המגדל (שילוב ×2)',
    subtitle: 'גשר + סולם בפרומפט ארוך',
    goalText: 'שני מכשולים ברצף! בנו גם גשר מעל התהום וגם סולם לטיפוס לצוק בפרומפט אחד ארוך!',
    steps: [S.bridge('חציית התהום בגשר'), S.ladder('טיפוס לצוק בסולם')],
    hints: [
      'הפעם צריך שני חפצים באותו פרומפט: גם גשר וגם סולם!',
      'במצב צעירים השתמשו בלשוניות "חלק 1" ו"חלק 2". במתקדמים חברו עם המילה "וגם".',
      'נסו: "צור גשר ארוך מברזל וגם סולם גבוה מעץ".',
    ],
    lessonTitle: 'פרומפט ארוך מרובה-שלבים!',
    lessonBody:
      'כדי לפתור בעיה עם שני שלבים, מפרקים אותה ומנסחים פרומפט ארוך וברור שמפרט כל חפץ, חומר ותכונה בנפרד!',
    sampleGoodPrompt: 'צור גשר ארוך מברזל וגם סולם גבוה מעץ',
  }),
  makeLevel({
    id: 8,
    worldId: 1,
    stageInWorld: 8,
    title: 'נהר המערה החשוך (×2)',
    subtitle: 'פנס + סירה בפרומפט ארוך',
    goalText: 'נהר תת-קרקעי חשוך! בנו גם פנס זוהר וגם סירה צפה מעץ כדי לראות ולשוט בבטחה.',
    steps: [S.lantern('הארת המערה בפנס'), S.boat('שיט בנהר בסירה')],
    hints: [
      'במערה החשוכה עם הנהר צריך שני דברים: אור וכלי שיט!',
      'זכרו: פנס חייב להיות "זוהר", וסירה חייבת להיות מ"עץ" ו"צפה".',
      'נסו: "צור פנס זוהר מברזל וגם סירה צפה מעץ".',
    ],
    lessonTitle: 'הפרדת חומרים בפרומפט ארוך!',
    lessonBody:
      'שימו לב איזה חכם הפרומפט שלכם: ברזל לפנס ועץ לסירה! בפרומפט ארוך מתאימים לכל חלק את החומר שלו.',
    sampleGoodPrompt: 'צור פנס זוהר מברזל וגם סירה צפה מעץ',
    themeSkyTop: 0x162447,
    themeSkyBottom: 0x2c4a75,
    isDarkCave: true,
  }),
  makeLevel({
    id: 9,
    worldId: 1,
    stageInWorld: 9,
    title: 'מבצר הלחצן (שילוב ×2)',
    subtitle: 'חומה + משקולת בפרומפט ארוך',
    goalText: 'גם תותח סלעים וגם שער נעול! חסמו את האבנים בחומה ולחצו על הלחצן במשקולת כבדה.',
    steps: [S.wall('עצירת הסלעים בחומה'), S.weight('פתיחת השער במשקולת')],
    hints: [
      'לעצירת הסלעים צריך חומה, ולפתיחת השער צריך משקולת כבדה.',
      'בחרו אבן או ברזל לחומה ולמשקולת עם תכונות "חזק" ו"כבד".',
      'נסו: "צור חומה חזקה מאבן וגם משקולת כבדה מברזל".',
    ],
    lessonTitle: 'שילוב הגנה ומנגנון!',
    lessonBody:
      'שילוב שתי פעולות שונות (הגנה + הפעלת מנגנון) במשפט אחד מדויק חוסך ל-AI ניחושים מיותרים.',
    sampleGoodPrompt: 'צור חומה חזקה מאבן וגם משקולת כבדה מברזל',
  }),
  makeLevel({
    id: 10,
    worldId: 1,
    stageInWorld: 10,
    title: 'גשר הלילה (שילוב ×2)',
    subtitle: 'פנס + גשר בפרומפט ארוך',
    goalText: 'תהום רחבה בתוך מערה אפלה! האירו את הדרך בפנס זוהר ובנו גשר ארוך לחצייה.',
    steps: [S.lantern('הארת התהום בפנס'), S.bridge('חציית התהום בגשר')],
    hints: [
      'בלי אור לא רואים את התהום, ובלי גשר אי אפשר לעבור אותה!',
      'ציינו "פנס זוהר" (מברזל/אבן) ו"גשר ארוך" (מברזל/עץ/אבן).',
      'נסו: "צור פנס זוהר מאבן וגם גשר ארוך מעץ".',
    ],
    lessonTitle: 'תכנון צעד אחר צעד!',
    lessonBody:
      'כשמתכננים מסלול ארוך, חושבים על כל סיכון בדרך — גם ראות וגם מעבר — וכותבים את שניהם בפרומפט.',
    sampleGoodPrompt: 'צור פנס זוהר מאבן וגם גשר ארוך מעץ',
    themeSkyTop: 0x1a2748,
    themeSkyBottom: 0x3b5998,
    isDarkCave: true,
  }),
  makeLevel({
    id: 11,
    worldId: 1,
    stageInWorld: 11,
    title: 'מפלי המגדל (שילוב ×2)',
    subtitle: 'סירה + סולם בפרומפט ארוך',
    goalText: 'שוטו בנהר הגועש בסירה צפה ואז טפסו על הצוק הגבוה בסולם יציב!',
    steps: [S.boat('שיט בנהר בסירה'), S.ladder('טיפוס לצוק בסולם')],
    hints: [
      'קודם חוצים נהר מים ואחר כך מטפסים על צוק גבוה!',
      'לנהר צריך סירה צפה מעץ, ולצוק צריך סולם גבוה מעץ או מברזל.',
      'נסו: "צור סירה צפה מעץ וגם סולם גבוה מברזל".',
    ],
    lessonTitle: 'מעבר בין מים ליבשה!',
    lessonBody:
      'כל חלק במסלול דורש כלי תחבורה אחר — הפרומפט הארוך שלכם מלמד את ה-AI בדיוק מה להציב בכל נקודה!',
    sampleGoodPrompt: 'צור סירה צפה מעץ וגם סולם גבוה מברזל',
  }),
  makeLevel({
    id: 12,
    worldId: 1,
    stageInWorld: 12,
    title: 'גמר ארכיפלג היסודות (×3!)',
    subtitle: 'אתגר משולש: גשר + משקולת + סולם',
    goalText: 'אתגר גמר משולש! חצו תהום בגשר, פתחו שער עם משקולת כבדה וטפסו לצוק בסולם — הכל בפרומפט אחד ארוך!',
    steps: [
      S.bridge('חלק 1: גשר מעל התהום'),
      S.weight('חלק 2: משקולת ללחצן'),
      S.ladder('חלק 3: סולם לצוק'),
    ],
    hints: [
      'באתגר הגמר יש 3 חלקים: גשר + משקולת + סולם!',
      'במצב צעירים עברו בין 3 הלשוניות (חלק 1, חלק 2, חלק 3).',
      'נסו: "צור גשר ארוך מברזל, משקולת כבדה מאבן וגם סולם גבוה מעץ".',
    ],
    lessonTitle: 'אלופי ארכיפלג היסודות!',
    lessonBody:
      'וואו! הרכבתם פרומפט משולש מדויק להפליא — אתם מוכנים להמריא לעולם 2: ממלכת הקרח והרוחות!',
    sampleGoodPrompt: 'צור גשר ארוך מברזל, משקולת כבדה מאבן וגם סולם גבוה מעץ',
  }),

  // =========================================================================
  // WORLD 2: ממלכת הקרח והרוחות (Stages 13–24)
  // =========================================================================
  makeLevel({
    id: 13,
    worldId: 2,
    stageInWorld: 1,
    title: 'צוק הקרחון (חדש: מצנח!)',
    subtitle: 'דאייה בטוחה למטה',
    goalText: 'פרומפטי עומד על קרחון גבוה וצריך לדאות למטה אל האי! בנו מצנח רחב מבד.',
    steps: [S.parachute()],
    hints: [
      'כדי לצנוח ברכות מגובה רב למטה, איזה חפץ חדש נוסף למשחק?',
      'מצנח מברזל או אבן יפול כמו לבנה! איזה חומר רך וקל ("בד") מתאים למצנח "רחב" או "קל"?',
      'נסו: "צור מצנח רחב מבד" או "צור מצנח קל מבד".',
    ],
    lessonTitle: 'חפץ חדש + חומר קל!',
    lessonBody:
      'למצנח צריך חומר קל וגמיש כמו בד ותכונה שפורסת אותו ברוח ("רחב" או "קל") — אחרת פרומפטי נוחת מהר מדי!',
    sampleGoodPrompt: 'צור מצנח רחב מבד',
  }),
  makeLevel({
    id: 14,
    worldId: 2,
    stageInWorld: 2,
    title: 'שער המתכת הקפוא (חדש: מגנט!)',
    subtitle: 'משיכת מפתח מרחוק',
    goalText: 'הגשר המתרומם תקוע מעבר לקרחון! בנו מגנט חזק שימשוך את מנגנון המתכת!',
    steps: [S.magnet()],
    hints: [
      'איזה חפץ חדש מושך אליו מתכת מרחוק?',
      'מגנט צריך להיות מחומר מתאים (ברזל או קריסטל) ועם התכונה "מגנטי" או "חזק"!',
      'נסו: "צור מגנט מגנטי מברזל" או "צור מגנט חזק מקריסטל".',
    ],
    lessonTitle: 'כוח מגנטי בפרומפט!',
    lessonBody:
      'מגנט מעץ או מבד לא ימשוך כלום — בחירת חומר מוליך (ברזל/קריסטל) + תכונה מגנטית מפעילה את הכוח!',
    sampleGoodPrompt: 'צור מגנט מגנטי מברזל',
  }),
  makeLevel({
    id: 15,
    worldId: 2,
    stageInWorld: 3,
    title: 'גשר הקרחון החלקלק',
    subtitle: 'אל תבנו מקרח על קרח!',
    goalText: 'בקע עמוק בין שני קרחונים! בנו גשר יציב שלא מחליק ולא מתפרק בקור.',
    steps: [S.bridge()],
    hints: [
      'זהירות ממלכודת עולם הקרח — גשר מקרח יהיה חלקלק מדי!',
      'בחרו גשר ארוך מעץ, אבן, ברזל או קריסטל.',
      'נסו: "צור גשר ארוך מעץ" או "צור גשר חזק מברזל".',
    ],
    lessonTitle: 'הימנעות ממלכודות סביבה!',
    lessonBody:
      'גם בעולם קרח, קרח הוא חומר חלקלק להליכה! תמיד חושבים על החיכוך והיציבות של החומר.',
    sampleGoodPrompt: 'צור גשר ארוך מעץ',
  }),
  makeLevel({
    id: 16,
    worldId: 2,
    stageInWorld: 4,
    title: 'סופת הברד הצפונית',
    subtitle: 'רוח עזה וגבישי ברד',
    goalText: 'רוח מקפיאה וברד כבד! בנו מטרייה חזקה ורחבה שלא תתהפך ברוח.',
    steps: [S.umbrella('הגנה מהברד והרוח', false)],
    hints: [
      'איזה חפץ מגן על פרומפטי מברד שנופל מלמעלה?',
      'מטרייה קלה או מנייר תתהפך ברוח! בחרו מטרייה חזקה או רחבה מברזל, אבן או בד עמיד.',
      'נסו: "צור מטרייה חזקה מברזל" או "צור מטרייה רחבה מעץ".',
    ],
    lessonTitle: 'עמידות מול רוח עזה!',
    lessonBody:
      'כשיש רוח חזקה, תכונת "קל" עלולה להכשיל את המשימה — ציינו "חזק", "כבד" או "רחב"!',
    sampleGoodPrompt: 'צור מטרייה חזקה מברזל',
    isStorm: true,
  }),
  makeLevel({
    id: 17,
    worldId: 2,
    stageInWorld: 5,
    title: 'מערת הזוהר הצפוני',
    subtitle: 'חשכת הקרחון',
    goalText: 'מנהרת קרח חשוכה! האירו אותה בפנס זוהר (זהירות: אל תבנו מקרח שיימס!).',
    steps: [S.lantern()],
    hints: [
      'כדי לראות בחושך צריך פנס זוהר.',
      'קריסטל, ברזל או אבן מושלמים לפנס זוהר — אבל קרח נמס מהחום של הנורה!',
      'נסו: "צור פנס זוהר מקריסטל".',
    ],
    lessonTitle: 'קריסטל מוליך אור!',
    lessonBody:
      'חומר הקריסטל החדש נהדר לפנסים זוהרים ולמכשירים מתקדמים — הוא לא נמס ולא מחליק!',
    sampleGoodPrompt: 'צור פנס זוהר מקריסטל',
    themeSkyTop: 0x0f172a,
    themeSkyBottom: 0x155e75,
    isDarkCave: true,
  }),
  makeLevel({
    id: 18,
    worldId: 2,
    stageInWorld: 6,
    title: 'פיורד המים הקפואים',
    subtitle: 'שיט בין קרחונים',
    goalText: 'נהר קרחוני רחב! בנו סירה צפה מעץ שתישא את פרומפטי בין הקרחונים.',
    steps: [S.boat()],
    hints: [
      'כדי לשוט בפיורד צריך סירה צפה.',
      'איזה חומר טבעי צף על פני המים ולא שוקע כמו ברזל או אבן?',
      'נסו: "צור סירה צפה מעץ".',
    ],
    lessonTitle: 'ציפה במים קפואים!',
    lessonBody:
      'גם בממלכת הקרח, חוק הציפה נשאר זהה: סירת עץ צפה בעוד מתכות ואבן שוקעות לקרקעית.',
    sampleGoodPrompt: 'צור סירה צפה מעץ',
  }),
  // World 2 Combo Stages (×2)
  makeLevel({
    id: 19,
    worldId: 2,
    stageInWorld: 7,
    title: 'טיפוס וצניחה (שילוב ×2)',
    subtitle: 'סולם + מצנח בפרומפט ארוך',
    goalText: 'טפסו לראש פסגת הקרח בסולם גבוה ואז צנחו אל הכוכב במצנח רחב מבד!',
    steps: [S.ladder('טיפוס לפסגה בסולם'), S.parachute('צניחה אל הכוכב במצנח')],
    hints: [
      'צריך שני חפצים: סולם לטיפוס למעלה ומצנח לדאייה למטה!',
      'סולם מעץ/ברזל ("גבוה") וגם מצנח מ"בד" ("רחב" או "קל").',
      'נסו: "צור סולם גבוה מברזל וגם מצנח רחב מבד".',
    ],
    lessonTitle: 'למעלה ולמטה בפרומפט אחד!',
    lessonBody:
      'כל חלק במסע דורש תכונות מנוגדות — סולם קשיח לעלייה ומצנח בד קליל לירידה!',
    sampleGoodPrompt: 'צור סולם גבוה מברזל וגם מצנח רחב מבד',
  }),
  makeLevel({
    id: 20,
    worldId: 2,
    stageInWorld: 8,
    title: 'המגנט והתהום (שילוב ×2)',
    subtitle: 'מגנט + גשר בפרומפט ארוך',
    goalText: 'משכו את שער המתכת עם מגנט חזק ואז חצו את בקע הקרחון בגשר ארוך!',
    steps: [S.magnet('פתיחת שער במגנט'), S.bridge('חציית הבקע בגשר')],
    hints: [
      'שלב 1: מגנט מגנטי מברזל או קריסטל. שלב 2: גשר ארוך!',
      'חברו את שני החפצים במשפט אחד עם "וגם".',
      'נסו: "צור מגנט מגנטי מברזל וגם גשר ארוך מעץ".',
    ],
    lessonTitle: 'שרשרת פעולות הנדסיות!',
    lessonBody:
      'פתחתם מנגנון מרחוק ובניתם גשר מעבר בהוראה אחת — בדיוק כך מהנדסים בונים זרימת עבודה עם AI.',
    sampleGoodPrompt: 'צור מגנט מגנטי מברזל וגם גשר ארוך מעץ',
  }),
  makeLevel({
    id: 21,
    worldId: 2,
    stageInWorld: 9,
    title: 'צניחת לילה (שילוב ×2)',
    subtitle: 'פנס + מצנח בפרומפט ארוך',
    goalText: 'צוק קפוא בחשכת הלילה! האירו את אזור הנחיתה בפנס זוהר וצנחו במצנח רחב מבד.',
    steps: [S.lantern('הארת הצוק בפנס'), S.parachute('דאייה במצנח')],
    hints: [
      'אי אפשר לצנוח בחושך מוחלט! צריך גם פנס זוהר וגם מצנח מבד.',
      'זכרו: פנס זוהר מקריסטל/ברזל + מצנח רחב מבד.',
      'נסו: "צור פנס זוהר מקריסטל וגם מצנח רחב מבד".',
    ],
    lessonTitle: 'ראות ובטיחות יחד!',
    lessonBody:
      'ציון מדויק של שני כלים משלימים מבטיח שפרומפטי גם יראה את המטרה וגם ינחת עליה בבטחה.',
    sampleGoodPrompt: 'צור פנס זוהר מקריסטל וגם מצנח רחב מבד',
    themeSkyTop: 0x0f172a,
    themeSkyBottom: 0x1e3a8a,
    isDarkCave: true,
  }),
  makeLevel({
    id: 22,
    worldId: 2,
    stageInWorld: 10,
    title: 'חומת הקרח והמגנט (×2)',
    subtitle: 'חומה + מגנט בפרומפט ארוך',
    goalText: 'תותח שלג יורה כדורי קרח ליד שער מתכת! בנו חומה חזקה ומגנט מגנטי.',
    steps: [S.wall('חסימת התותח בחומה'), S.magnet('משיכת השער במגנט')],
    hints: [
      'חומה חזקה מאבן/ברזל עוצרת את הירי, ומגנט מגנטי פותח את השער!',
      'ודאו שהזכרתם גם חומה וגם מגנט בפרומפט.',
      'נסו: "צור חומה חזקה מאבן וגם מגנט מגנטי מברזל".',
    ],
    lessonTitle: 'הגנה תוך כדי פעולה!',
    lessonBody:
      'פירוק אתגר מורכב לשני חלקים ברורים הופך פרומפט ארוך לפשוט ומדויק.',
    sampleGoodPrompt: 'צור חומה חזקה מאבן וגם מגנט מגנטי מברזל',
  }),
  makeLevel({
    id: 23,
    worldId: 2,
    stageInWorld: 11,
    title: 'שיט בסופת ברד (שילוב ×2)',
    subtitle: 'סירה + מטרייה בפרומפט ארוך',
    goalText: 'פיורד סוער תחת ברד כבד! בנו גם סירה צפה מעץ וגם מטרייה חזקה להגנה מלמעלה.',
    steps: [S.boat('חציית הפיורד בסירה'), S.umbrella('הגנה מהברד במטרייה', false)],
    hints: [
      'צריך כלי שיט למים (סירה צפה מעץ) ומגן לראש (מטרייה חזקה)!',
      'זכרו להתאים עץ לסירה וברזל/אבן/בד חזק למטרייה.',
      'נסו: "צור סירה צפה מעץ וגם מטרייה חזקה מברזל".',
    ],
    lessonTitle: 'שילוב תנאי מים ומזג אוויר!',
    lessonBody:
      'כששתי סכנות פועלות יחד (מים + ברד), הפרומפט הארוך מכסה את שתיהן במכה אחת!',
    sampleGoodPrompt: 'צור סירה צפה מעץ וגם מטרייה חזקה מברזל',
    isStorm: true,
  }),
  makeLevel({
    id: 24,
    worldId: 2,
    stageInWorld: 12,
    title: 'גמר ממלכת הקרח (×3!)',
    subtitle: 'אתגר משולש: סולם + מצנח + מגנט',
    goalText: 'אתגר הגמר של עולם הקרח! טפסו בסולם, צנחו במצנח מבד ומשכו את שער הגמר במגנט — בפרומפט אחד ארוך!',
    steps: [
      S.ladder('חלק 1: סולם לפסגה'),
      S.parachute('חלק 2: מצנח לצניחה'),
      S.magnet('חלק 3: מגנט לשער'),
    ],
    hints: [
      'שלושה חלקים ברצף: סולם + מצנח + מגנט!',
      'התאימו לכל חפץ חומר נכון: סולם מברזל/עץ, מצנח מבד, מגנט מברזל/קריסטל.',
      'נסו: "צור סולם גבוה מעץ, מצנח רחב מבד וגם מגנט מגנטי מברזל".',
    ],
    lessonTitle: 'כובשי ממלכת הקרח והרוחות!',
    lessonBody:
      'שלטתם בשלושה חפצים וחומרים שונים במשפט אחד! עכשיו מחממים מנועים לעולם 3: קניון הלבה!',
    sampleGoodPrompt: 'צור סולם גבוה מעץ, מצנח רחב מבד וגם מגנט מגנטי מברזל',
  }),

  // =========================================================================
  // WORLD 3: קניון הלבה והמטאורים (Stages 25–36)
  // =========================================================================
  makeLevel({
    id: 25,
    worldId: 3,
    stageInWorld: 1,
    title: 'לוע הלבה',
    subtitle: 'קניון האש',
    goalText: 'נהר לבה רותח לפנינו! בנו טרמפולינה קופצנית שתשגר את פרומפטי גבוה מעל הלבה.',
    steps: [S.trampoline('זינוק מעל הלבה', true)],
    hints: [
      'איזה חפץ מאפשר לזנק גבוה ורחוק מעל קניון לבה?',
      'צריך טרמפולינה קופצנית ממסגרת ברזל, עץ או קריסטל — אבן קשיחה מדי וקרח נמס!',
      'נסו: "צור טרמפולינה קופצנית מברזל".',
    ],
    lessonTitle: 'תכונת קפיצה ליד חום!',
    lessonBody:
      'מעל לבה רותחת צריך גם תכונת פעולה ("קופצני") וגם חומר שלא נמס — פירוט האילוץ מציל את פרומפטי!',
    sampleGoodPrompt: 'צור טרמפולינה קופצנית מברזל',
  }),
  makeLevel({
    id: 26,
    worldId: 3,
    stageInWorld: 2,
    title: 'סופת המטאורים',
    subtitle: 'פסגת הגיצים',
    goalText: 'גשם גיצי אש ורוח עזה! בנו מטרייה עמידה לחום מברזל או מאבן.',
    steps: [S.umbrella('הגנה ממטאורים', true)],
    hints: [
      'איזה חפץ מגן על הראש ממטאורים שיורדים מהשמיים?',
      'עץ ונייר נשרפים, קרח נמס! בחרו ברזל, אבן או קריסטל עם "עמיד לחום" או "חזק".',
      'נסו: "צור מטרייה עמידה לחום מברזל".',
    ],
    lessonTitle: 'התמודדות עם חום קיצוני!',
    lessonBody:
      'בעולם הלבה חומרים דליקים כמו עץ ונייר כבר לא בטוחים מול אש — בוחרים חומרים חסיני חום!',
    sampleGoodPrompt: 'צור מטרייה עמידה לחום מברזל',
    isStorm: true,
  }),
  makeLevel({
    id: 27,
    worldId: 3,
    stageInWorld: 3,
    title: 'כיפת האש (חדש: מגן אנרגיה!)',
    subtitle: 'קרני גייזר לוהטות',
    goalText: 'גייזרים לוהטים יורים מכל כיוון! הפעילו מגן אנרגיה חזק מקריסטל או ברזל!',
    steps: [S.shield()],
    hints: [
      'איזה חפץ חדש יוצר כיפת הגנה שלמה סביב פרומפטי?',
      'מגן אנרגיה עובד רק עם חומר מוליך חזק (קריסטל או ברזל) ותכונה כמו "חזק", "זוהר" או "עמיד לחום".',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל" או "צור מגן אנרגיה חזק מברזל".',
    ],
    lessonTitle: 'הפעלת מגן אנרגיה!',
    lessonBody:
      'מגן אנרגיה מקריסטל או ברזל עוטף את פרומפטי בהגנה של 360 מעלות מול סכנות מתקדמות!',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל',
  }),
  makeLevel({
    id: 28,
    worldId: 3,
    stageInWorld: 4,
    title: 'גשר הבזלת הלוהט',
    subtitle: 'חציית עמק הלבה',
    goalText: 'תהום לבה רחבה! זהירות: גשר מעץ יישרף! בנו גשר ארוך ועמיד מברזל או מאבן.',
    steps: [S.bridge('חציית נהר הלבה בגשר', true)],
    hints: [
      'צריך גשר ארוך מעל הלבה — אבל עץ נשרף בחום הזה!',
      'בחרו ברזל או אבן עם תכונה "ארוך", "חזק" או "עמיד לחום".',
      'נסו: "צור גשר ארוך מברזל" או "צור גשר עמיד לחום מאבן".',
    ],
    lessonTitle: 'אילוץ סביבתי מחמיר!',
    lessonBody:
      'בעולם 1 גשר עץ הספיק, אבל מעל לבה הוא נשרף! מהנדס פרומפטים מעולה בודק תמיד את הסביבה החדשה.',
    sampleGoodPrompt: 'צור גשר עמיד לחום מברזל',
  }),
  makeLevel({
    id: 29,
    worldId: 3,
    stageInWorld: 5,
    title: 'תותח הבזלת',
    subtitle: 'מבצר הר הגעש',
    goalText: 'תותח געשי יורה סלעי לבה! עצרו אותם בעזרת חומה חזקה מאבן, ברזל או קריסטל.',
    steps: [S.wall()],
    hints: [
      'כדי לעצור סלעים עפים צריך חומה עבה וחזקה.',
      'בחרו אבן, ברזל או קריסטל עם "חזק", "גבוה" או "כבד".',
      'נסו: "צור חומה חזקה מאבן".',
    ],
    lessonTitle: 'יציבות מול עוצמה!',
    lessonBody:
      'ציון מדויק של חומר קשיח ותכונת חוזק מבטיח שהמבנה ישרוד גם תחת אש כבדה.',
    sampleGoodPrompt: 'צור חומה חזקה מאבן',
  }),
  makeLevel({
    id: 30,
    worldId: 3,
    stageInWorld: 6,
    title: 'מפתח הר הגעש',
    subtitle: 'שער הברזל הלוהט',
    goalText: 'שער הפלדה תקוע מעבר לזרם הלבה! משכו את הידית מרחוק בעזרת מגנט חזק.',
    steps: [S.magnet()],
    hints: [
      'השער עשוי מתכת ואי אפשר להתקרב ללבה — מה מושך מתכת מרחוק?',
      'בנו מגנט מגנטי או חזק מברזל או קריסטל!',
      'נסו: "צור מגנט מגנטי מברזל".',
    ],
    lessonTitle: 'פתרון בעיה מרחוק!',
    lessonBody:
      'לפעמים לא צריך לחצות את הסכנה — מספיק להגדיר ל-AI כלי שפועל מרחוק בדיוק מרבי.',
    sampleGoodPrompt: 'צור מגנט מגנטי מברזל',
  }),
  // World 3 Combo Stages (×2)
  makeLevel({
    id: 31,
    worldId: 3,
    stageInWorld: 7,
    title: 'מבצר הלבה (שילוב ×2)',
    subtitle: 'חומה + טרמפולינה בפרומפט ארוך',
    goalText: 'תותח סלעים יורה לפני לוע הלבה! בנו חומה חזקה שתגן עליכם וגם טרמפולינה קופצנית לזינוק!',
    steps: [S.wall('חסימת התותח בחומה'), S.trampoline('זינוק מעל הלבה בטרמפולינה', true)],
    hints: [
      'שני שלבים: חומה חזקה (מאבן/ברזל) + טרמפולינה קופצנית (מברזל/עץ/קריסטל)!',
      'חברו את שני החפצים במשפט אחד עם "וגם".',
      'נסו: "צור חומה חזקה מאבן וגם טרמפולינה קופצנית מברזל".',
    ],
    lessonTitle: 'שילוב הגנה וזינוק!',
    lessonBody:
      'מעולה! עצרתם את הסלעים בחומה והזנקתם את פרומפטי מעל הלבה בפרומפט משולב אחד!',
    sampleGoodPrompt: 'צור חומה חזקה מאבן וגם טרמפולינה קופצנית מברזל',
  }),
  makeLevel({
    id: 32,
    worldId: 3,
    stageInWorld: 8,
    title: 'מגן וגשר האש (שילוב ×2)',
    subtitle: 'מגן אנרגיה + גשר בפרומפט ארוך',
    goalText: 'גייזרי אש מעל תהום לבה! הפעילו מגן אנרגיה זוהר ובנו גשר ארוך מברזל או אבן.',
    steps: [S.shield('הגנה במגן אנרגיה'), S.bridge('חציית הלבה בגשר', true)],
    hints: [
      'צריך מגן אנרגיה (מקריסטל/ברזל) וגם גשר עמיד (מברזל/אבן — לא עץ!).',
      'ציינו תכונות ברורות לכל אחד מהם.',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל וגם גשר ארוך מברזל".',
    ],
    lessonTitle: 'התאמת שני כלים לסביבת אש!',
    lessonBody:
      'שמרתם על בטיחות מלאה גם מול אש מהצדדים וגם מעל לבה מתחת לרגליים!',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל וגם גשר ארוך מברזל',
  }),
  makeLevel({
    id: 33,
    worldId: 3,
    stageInWorld: 9,
    title: 'זינוק תחת מטאורים (×2)',
    subtitle: 'מטרייה + טרמפולינה בפרומפט ארוך',
    goalText: 'גם מטאורים מהשמיים וגם לבה למטה! בנו מטרייה עמידה לחום וגם טרמפולינה קופצנית!',
    steps: [S.umbrella('הגנה ממטאורים במטרייה', true), S.trampoline('זינוק מעל הלבה', true)],
    hints: [
      'למטאורים צריך מטרייה עמידה לחום מברזל/אבן, וללבה צריך טרמפולינה קופצנית!',
      'כתבו את שני החפצים במשפט אחד עם "וגם".',
      'נסו: "צור מטרייה עמידה לחום מברזל וגם טרמפולינה קופצנית מברזל".',
    ],
    lessonTitle: 'שליטה בשמיים ובקרקע!',
    lessonBody:
      'הפרומפט הארוך שלכם נתן ל-AI הוראות מדויקות גם להגנה מלמעלה וגם לדילוג מלמטה!',
    sampleGoodPrompt: 'צור מטרייה עמידה לחום מברזל וגם טרמפולינה קופצנית מברזל',
    isStorm: true,
  }),
  makeLevel({
    id: 34,
    worldId: 3,
    stageInWorld: 10,
    title: 'שער הסופה (שילוב ×2)',
    subtitle: 'משקולת + מטרייה בפרומפט ארוך',
    goalText: 'לחצן ענק תחת גשם מטאורים! בנו משקולת כבדה לשער ומטרייה עמידה לחום לראש!',
    steps: [S.weight('לחיצה על הלחצן במשקולת'), S.umbrella('הגנה מהמטאורים במטרייה', true)],
    hints: [
      'צריך משקולת כבדה (מברזל/אבן) וגם מטרייה עמידה לחום (מברזל/אבן).',
      'זכרו לשלב את שניהם באותו פרומפט!',
      'נסו: "צור משקולת כבדה מאבן וגם מטרייה עמידה לחום מברזל".',
    ],
    lessonTitle: 'דיוק בשני חפצים כבדים!',
    lessonBody:
      'לפעמים שני חלקי הפרומפט צריכים חומרים קשיחים אך תכונות שונות ("כבד" מול "עמיד לחום").',
    sampleGoodPrompt: 'צור משקולת כבדה מאבן וגם מטרייה עמידה לחום מברזל',
    isStorm: true,
  }),
  makeLevel({
    id: 35,
    worldId: 3,
    stageInWorld: 11,
    title: 'מגנט הקריסטל (שילוב ×2)',
    subtitle: 'מגנט + מגן אנרגיה בפרומפט ארוך',
    goalText: 'שער מתכת מוקף בגייזרי לבה! הפעילו מגן אנרגיה זוהר ומשכו את השער במגנט מגנטי.',
    steps: [S.shield('הגנה במגן אנרגיה'), S.magnet('משיכת השער במגנט')],
    hints: [
      'מגן אנרגיה מקריסטל/ברזל וגם מגנט מגנטי מברזל/קריסטל!',
      'וודאו שלכל חפץ יש תכונה מתאימה ("זוהר"/"חזק" + "מגנטי").',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל וגם מגנט מגנטי מברזל".',
    ],
    lessonTitle: 'שילוב טכנולוגיות מתקדמות!',
    lessonBody:
      'אתם כבר כותבים פרומפטים מדעיים מורכבים שמשלבים מגנים ושדות מגנטיים!',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל וגם מגנט מגנטי מברזל',
  }),
  makeLevel({
    id: 36,
    worldId: 3,
    stageInWorld: 12,
    title: 'גמר קניון הלבה (×3!)',
    subtitle: 'אתגר משולש: גשר + משקולת + מטרייה',
    goalText: 'אתגר גמר משולש בעולם הלבה! חצו לבה בגשר עמיד, פתחו שער במשקולת כבדה והתגוננו ממטאורים במטרייה!',
    steps: [
      S.bridge('חלק 1: גשר עמיד מעל הלבה', true),
      S.weight('חלק 2: משקולת כבדה ללחצן'),
      S.umbrella('חלק 3: מטרייה עמידה למטאורים', true),
    ],
    hints: [
      'שלושה חלקים עמידים לחום: גשר מברזל/אבן + משקולת כבדה + מטרייה עמידה לחום!',
      'זהירות: עץ נשרף מעל הלבה ובסופת המטאורים — בחרו ברזל או אבן!',
      'נסו: "צור גשר ארוך מברזל, משקולת כבדה מאבן וגם מטרייה עמידה לחום מברזל".',
    ],
    lessonTitle: 'שליטי קניון הלבה והמטאורים!',
    lessonBody:
      'אלופים! עברתם את כל סכנות הלבה והמטאורים בפרומפט משולש — נפתח עולם 4: תחנת החלל הקוסמית!',
    sampleGoodPrompt: 'צור גשר ארוך מברזל, משקולת כבדה מאבן וגם מטרייה עמידה לחום מברזל',
    isStorm: true,
  }),

  // =========================================================================
  // WORLD 4: תחנת החלל הקוסמית (Stages 37–48)
  // =========================================================================
  makeLevel({
    id: 37,
    worldId: 4,
    stageInWorld: 1,
    title: 'כן השיגור (חדש: רקטה!)',
    subtitle: 'המראה לאסטרואיד העליון',
    goalText: 'רציף החלל מרחף גבוה בשמי הכוכבים! בנו רקטה חזקה מברזל או קריסטל להמראה!',
    steps: [S.rocket()],
    hints: [
      'איזה חפץ חדש ממריא ישר אל החלל?',
      'רקטה חייבת להיות מחומר חזק ועמיד לחום (ברזל או קריסטל) עם "חזק", "עמיד לחום" או "גבוה".',
      'נסו: "צור רקטה חזקה מברזל" או "צור רקטה עמידה לחום מקריסטל".',
    ],
    lessonTitle: 'שיגור עם פרומפט חללי!',
    lessonBody:
      'כדי לשגר רקטה אמיתית צריך חומר עמיד ללחץ ולחום (ברזל/קריסטל) ותכונת כוח מתאימה!',
    sampleGoodPrompt: 'צור רקטה חזקה מברזל',
  }),
  makeLevel({
    id: 38,
    worldId: 4,
    stageInWorld: 2,
    title: 'סופת האסטרואידים',
    subtitle: 'קרני לייזר בחלל',
    goalText: 'קרני לייזר ואבני חלל חוצות את הרציף! הפעילו מגן אנרגיה זוהר מקריסטל או ברזל.',
    steps: [S.shield()],
    hints: [
      'איזה חפץ יוצר כיפת הגנה מול לייזר בחלל?',
      'בחרו מגן אנרגיה מקריסטל או ברזל עם "זוהר", "חזק" או "רחב".',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל".',
    ],
    lessonTitle: 'הגנת אנרגיה קוסמית!',
    lessonBody:
      'קריסטל מוליך אנרגיה מושלמת לכיפות מגן בתחנת החלל.',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל',
  }),
  makeLevel({
    id: 39,
    worldId: 4,
    stageInWorld: 3,
    title: 'מודול הלוויין התקוע',
    subtitle: 'כוח משיכה בחלל',
    goalText: 'שער תחנת החלל מרחף רחוק! משכו את לוח המתכת אליכם עם מגנט מגנטי.',
    steps: [S.magnet()],
    hints: [
      'איך מושכים חלק מתכת באפס-כבידה?',
      'בנו מגנט מגנטי או חזק מברזל או קריסטל!',
      'נסו: "צור מגנט מגנטי מקריסטל".',
    ],
    lessonTitle: 'מגנטיות בחלל העמוק!',
    lessonBody:
      'מגנט מקריסטל או ברזל מושך מנגנוני מתכת גם כשאי אפשר ללכת אליהם.',
    sampleGoodPrompt: 'צור מגנט מגנטי מקריסטל',
  }),
  makeLevel({
    id: 40,
    worldId: 4,
    stageInWorld: 4,
    title: 'הצד האפל של הירח',
    subtitle: 'אסטרואיד חשוך',
    goalText: 'המסלול בצד האפל של הירח חשוך לגמרי! האירו אותו בפנס זוהר מקריסטל או ברזל.',
    steps: [S.lantern()],
    hints: [
      'בחושך מוחלט בחלל צריך פנס זוהר!',
      'אל תשכחו לציין את התכונה "זוהר" כדי שהפנס ידלוק.',
      'נסו: "צור פנס זוהר מקריסטל".',
    ],
    lessonTitle: 'דיוק בתכונת ההפעלה!',
    lessonBody:
      'גם בחלל העמוק, תכונת "זוהר" היא המתג שמדליק את התאורה של פרומפטי.',
    sampleGoodPrompt: 'צור פנס זוהר מקריסטל',
    themeSkyTop: 0x050816,
    themeSkyBottom: 0x1e1b4b,
    isDarkCave: true,
  }),
  makeLevel({
    id: 41,
    worldId: 4,
    stageInWorld: 5,
    title: 'קפיצת הירח',
    subtitle: 'מכתש עמוק',
    goalText: 'מכתש ירח עמוק לפנינו! בנו טרמפולינה קופצנית שתשגר את פרומפטי לצד השני!',
    steps: [S.trampoline('קפיצה מעל מכתש הירח', false)],
    hints: [
      'איזה חפץ משגר בקפיצה ענקית מעל מכתש?',
      'בנו טרמפולינה קופצנית מברזל, קריסטל או עץ!',
      'נסו: "צור טרמפולינה קופצנית מקריסטל".',
    ],
    lessonTitle: 'ניצול כוח הקפיצה!',
    lessonBody:
      'במכתש חלל בלי לבה יש חופש רחב יותר בבחירת החומרים — אבל תכונת "קופצני" עדיין חיונית!',
    sampleGoodPrompt: 'צור טרמפולינה קופצנית מקריסטל',
  }),
  makeLevel({
    id: 42,
    worldId: 4,
    stageInWorld: 6,
    title: 'נחיתה על האסטרואיד',
    subtitle: 'ירידה מבוססת אטמוספרה',
    goalText: 'פרומפטי צריך לצנוח ממסוף החלל אל האסטרואיד למטה! בנו מצנח רחב מבד.',
    steps: [S.parachute()],
    hints: [
      'כדי לנחות בעדינות מגובה רב צריך מצנח!',
      'בחרו חומר "בד" ותכונה "רחב" או "קל".',
      'נסו: "צור מצנח רחב מבד".',
    ],
    lessonTitle: 'נחיתה חכמה בחלל!',
    lessonBody:
      'גם בתחנת החלל, חומר הבד הקל והרחב מנצח את המתכות הכבדות במשימת נחיתה רכה.',
    sampleGoodPrompt: 'צור מצנח רחב מבד',
  }),
  // World 4 Combo Stages (×2)
  makeLevel({
    id: 43,
    worldId: 4,
    stageInWorld: 7,
    title: 'שיגור ונחיתה (שילוב ×2)',
    subtitle: 'רקטה + מצנח בפרומפט ארוך',
    goalText: 'המריאו אל האסטרואיד הגבוה ברקטה חזקה ואז נחתו ברכות עם מצנח רחב מבד!',
    steps: [S.rocket('המראה ברקטה'), S.parachute('נחיתה במצנח')],
    hints: [
      'חלק 1: רקטה חזקה (מברזל/קריסטל). חלק 2: מצנח רחב (מבד)!',
      'חברו את שני החפצים במשפט אחד ארוך עם "וגם".',
      'נסו: "צור רקטה חזקה מברזל וגם מצנח רחב מבד".',
    ],
    lessonTitle: 'משימת חלל מלאה!',
    lessonBody:
      'בדיוק כמו מהנדסי נאס״א — תכננתם גם שיגור מברזל וגם נחיתה רכה מבד בהוראה אחת!',
    sampleGoodPrompt: 'צור רקטה חזקה מברזל וגם מצנח רחב מבד',
  }),
  makeLevel({
    id: 44,
    worldId: 4,
    stageInWorld: 8,
    title: 'מגן השיגור (שילוב ×2)',
    subtitle: 'מגן אנרגיה + רקטה בפרומפט ארוך',
    goalText: 'לייזרים חוסמים את כן השיגור! הפעילו מגן אנרגיה זוהר ואז המריאו ברקטה חזקה!',
    steps: [S.shield('הגנה מלייזרים במגן אנרגיה'), S.rocket('המראה ברקטה')],
    hints: [
      'צריך מגן אנרגיה (מקריסטל/ברזל) וגם רקטה (מברזל/קריסטל)!',
      'זכרו תכונות מתאימות כמו "זוהר" ו"חזק" או "עמיד לחום".',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל וגם רקטה חזקה מברזל".',
    ],
    lessonTitle: 'שילוב הגנה ושיגור!',
    lessonBody:
      'הפרדה מדויקת בין כלי ההגנה לכלי ההמראה יוצרת פתרון חללי מושלם.',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל וגם רקטה חזקה מברזל',
  }),
  makeLevel({
    id: 45,
    worldId: 4,
    stageInWorld: 9,
    title: 'גשר הלוויין (שילוב ×2)',
    subtitle: 'גשר + מגנט בפרומפט ארוך',
    goalText: 'חצו את פער האסטרואידים בגשר ארוך ומשכו את שער הלוויין בעזרת מגנט מגנטי!',
    steps: [S.bridge('חציית האסטרואידים בגשר'), S.magnet('פתיחת שער הלוויין במגנט')],
    hints: [
      'חלק 1: גשר ארוך (מקריסטל/ברזל/עץ). חלק 2: מגנט מגנטי (מברזל/קריסטל)!',
      'כתבו את שני החפצים במשפט אחד עם "וגם".',
      'נסו: "צור גשר ארוך מקריסטל וגם מגנט מגנטי מברזל".',
    ],
    lessonTitle: 'חיבור מסלול ומנגנון!',
    lessonBody:
      'כשמציינים במדויק את שני החפצים, ה-AI בונה את שניהם בדיוק במקומות הנכונים.',
    sampleGoodPrompt: 'צור גשר ארוך מקריסטל וגם מגנט מגנטי מברזל',
  }),
  makeLevel({
    id: 46,
    worldId: 4,
    stageInWorld: 10,
    title: 'שיגור בחשכת החלל (×2)',
    subtitle: 'פנס + רקטה בפרומפט ארוך',
    goalText: 'כן שיגור חשוך בקצה הגלקסיה! האירו אותו בפנס זוהר והמריאו ברקטה עמידה!',
    steps: [S.lantern('הארת כן השיגור בפנס'), S.rocket('המראה ברקטה')],
    hints: [
      'בנו גם פנס זוהר (מקריסטל/ברזל) וגם רקטה חזקה (מברזל/קריסטל).',
      'אל תשכחו לציין "זוהר" לפנס ו"חזק"/"עמיד לחום" לרקטה!',
      'נסו: "צור פנס זוהר מקריסטל וגם רקטה חזקה מברזל".',
    ],
    lessonTitle: 'תאורה לפני המראה!',
    lessonBody:
      'פרומפט ארוך טוב מוודא שכל תנאי מוקדם (אור!) מתקיים לפני הפעולה הגדולה.',
    sampleGoodPrompt: 'צור פנס זוהר מקריסטל וגם רקטה חזקה מברזל',
    themeSkyTop: 0x050816,
    themeSkyBottom: 0x2e1065,
    isDarkCave: true,
  }),
  makeLevel({
    id: 47,
    worldId: 4,
    stageInWorld: 11,
    title: 'זינוק קוסמי מוגן (×2)',
    subtitle: 'מגן אנרגיה + טרמפולינה בפרומפט ארוך',
    goalText: 'לייזרים מעל מכתש ירח! הפעילו מגן אנרגיה זוהר וזנקו רחוק עם טרמפולינה קופצנית!',
    steps: [S.shield('הגנה מלייזרים במגן אנרגיה'), S.trampoline('זינוק מעל המכתש', false)],
    hints: [
      'מגן אנרגיה (מקריסטל/ברזל) + טרמפולינה קופצנית (מברזל/קריסטל/עץ)!',
      'חברו אותם במשפט אחד עם "וגם".',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל וגם טרמפולינה קופצנית מברזל".',
    ],
    lessonTitle: 'אקרובטיקה קוסמית מדויקת!',
    lessonBody:
      'עוד שלב אחד בלבד לפני גמר הגלקסיה המשולש — אתם כבר מקצועני פרומפטים!',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל וגם טרמפולינה קופצנית מברזל',
  }),
  makeLevel({
    id: 48,
    worldId: 4,
    stageInWorld: 12,
    title: 'גמר הגלקסיה הגדול (×3!)',
    subtitle: 'אתגר העל: מגן אנרגיה + מגנט + רקטה',
    goalText: 'האתגר האולטימטיבי! חסמו לייזרים במגן אנרגיה, פתחו שער חלל במגנט והמריאו אל כוכב הניצחון ברקטה — הכל בפרומפט אחד ארוך!',
    steps: [
      S.shield('חלק 1: מגן אנרגיה ללייזר'),
      S.magnet('חלק 2: מגנט לשער החלל'),
      S.rocket('חלק 3: רקטה לשיגור'),
    ],
    hints: [
      'שלושה חלקים חלליים: מגן אנרגיה + מגנט + רקטה!',
      'בחרו קריסטל או ברזל עם תכונות "זוהר", "מגנטי" ו"חזק"/"עמיד לחום".',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל, מגנט מגנטי מברזל וגם רקטה חזקה מברזל".',
    ],
    lessonTitle: 'אלופי תחנת החלל הקוסמית!',
    lessonBody:
      'וואו! סיימתם את כל תחנת החלל בהצלחה — עכשיו צוללים לעולם 5: ממלכת המעמקים והאלמוגים!',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל, מגנט מגנטי מברזל וגם רקטה חזקה מברזל',
  }),

  // =========================================================================
  // WORLD 5: ממלכת המעמקים והאלמוגים (Stages 49–60)
  // =========================================================================
  makeLevel({
    id: 49,
    worldId: 5,
    stageInWorld: 1,
    title: 'לגונת האלמוגים',
    subtitle: 'שיט בין שוניות זוהרות',
    goalText: 'זרמי האוקיינוס מפרידים בין שוניות האלמוגים! בנו סירה צפה מעץ כדי לחצות בשלום.',
    steps: [S.boat('שיט בלגונת האלמוגים')],
    hints: [
      'בממלכת המעמקים יש נהר רחב — איזה חפץ שט על המים?',
      'זכרו: ברזל ואבן שוקעים במים! בחרו חומר "עץ" עם תכונה "צף".',
      'נסו: "צור סירה צפה מעץ".',
    ],
    lessonTitle: 'פתיחת ממלכת המעמקים!',
    lessonBody:
      'ברוכים הבאים לעולם 5! סירת עץ צפה לוקחת את פרומפטי בבטחה מעל הלגונה הטורקיזית.',
    sampleGoodPrompt: 'צור סירה צפה מעץ',
  }),
  makeLevel({
    id: 50,
    worldId: 5,
    stageInWorld: 2,
    title: 'תהום המצולות החשוכה',
    subtitle: 'אור בקרקעית הים',
    goalText: 'המערה התת-ימית חשוכה לגמרי! בנו פנס זוהר מקריסטל או מברזל כדי לחשוף את השביל.',
    steps: [S.lantern('הארת מערת המצולות')],
    hints: [
      'כדי להאיר את קרקעית האוקיינוס צריך פנס זוהר!',
      'בחרו קריסטל או ברזל עם התכונה "זוהר" (קרח יימס מהנורה!).',
      'נסו: "צור פנס זוהר מקריסטל".',
    ],
    lessonTitle: 'אור קריסטל במעמקים!',
    lessonBody:
      'פנס זוהר מקריסטל מאיר גם את המעמקים החשוכים ביותר בלי להישבר או להחליק.',
    sampleGoodPrompt: 'צור פנס זוהר מקריסטל',
    themeSkyTop: 0x082f49,
    themeSkyBottom: 0x0f766e,
    isDarkCave: true,
  }),
  makeLevel({
    id: 51,
    worldId: 5,
    stageInWorld: 3,
    title: 'שער הספינה הטבועה',
    subtitle: 'תיבת מתכת עתיקה',
    goalText: 'שער המתכת של הספינה הטבועה סגור! משכו את הידית מרחוק בעזרת מגנט מגנטי.',
    steps: [S.magnet('פתיחת שער הספינה במגנט')],
    hints: [
      'איזה חפץ מושך אליו מתכת גם דרך המים?',
      'בחרו מגנט מברזל או מקריסטל עם התכונה "מגנטי" או "חזק".',
      'נסו: "צור מגנט מגנטי מברזל".',
    ],
    lessonTitle: 'כוח מגנטי תת-ימי!',
    lessonBody:
      'כוח מגנטי עובד מצוין גם מתחת למים כשמגדירים ל-AI במדויק חומר מוליך ותכונה מגנטית!',
    sampleGoodPrompt: 'צור מגנט מגנטי מברזל',
  }),
  makeLevel({
    id: 52,
    worldId: 5,
    stageInWorld: 4,
    title: 'כיפת לחץ המצולות',
    subtitle: 'קרני מדוזה חשמליות',
    goalText: 'מדוזות חשמליות שולחות קרני אנרגיה! הפעילו מגן אנרגיה זוהר מקריסטל או ברזל.',
    steps: [S.shield('הגנה מקרני המדוזות')],
    hints: [
      'צריך כיפת הגנה של 360 מעלות סביב פרומפטי!',
      'בנו מגן אנרגיה מקריסטל או מברזל עם "זוהר" או "חזק".',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל".',
    ],
    lessonTitle: 'שדה אנרגיה במצולות!',
    lessonBody:
      'מגן האנרגיה מגן על פרומפטי מכל כיוון מול ברקים ולייזרים ימיים.',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל',
  }),
  makeLevel({
    id: 53,
    worldId: 5,
    stageInWorld: 5,
    title: 'גשר השונית הארוך',
    subtitle: 'חיבור שני איי אלמוג',
    goalText: 'בקע עמוק בין שני איי אלמוג! בנו גשר ארוך וחזק מקריסטל, ברזל או עץ.',
    steps: [S.bridge('חציית בקע האלמוגים')],
    hints: [
      'כדי לעבור בין שני איי השונית צריך גשר ארוך!',
      'בחרו חומר יציב כמו קריסטל, ברזל, עץ או אבן עם "ארוך" או "חזק".',
      'נסו: "צור גשר ארוך מקריסטל".',
    ],
    lessonTitle: 'גישור מדויק מעל המצולות!',
    lessonBody:
      'ציון מדויק של אורך וחומר מאפשר לפרומפטי לעבור מעל תהום המצולות בלי היסוס.',
    sampleGoodPrompt: 'צור גשר ארוך מקריסטל',
  }),
  makeLevel({
    id: 54,
    worldId: 5,
    stageInWorld: 6,
    title: 'זינוק שונית הבועות',
    subtitle: 'קפיצה מעל זרם חזק',
    goalText: 'זרם תת-ימי סוער! בנו טרמפולינה קופצנית שתשגר את פרומפטי מעליו אל הדגל.',
    steps: [S.trampoline('זינוק מעל הזרם', false)],
    hints: [
      'כדי לדלג בגובה רב מעל המכשול, איזה חפץ קופצני צריך?',
      'בחרו טרמפולינה קופצנית מברזל, קריסטל או עץ!',
      'נסו: "צור טרמפולינה קופצנית מקריסטל".',
    ],
    lessonTitle: 'תנופה קופצנית מדויקת!',
    lessonBody:
      'שילוב חפץ הקפיצה עם התכונה "קופצני" וחומר גמיש-יציב משגר את פרומפטי בדיוק למטרה.',
    sampleGoodPrompt: 'צור טרמפולינה קופצנית מקריסטל',
  }),
  makeLevel({
    id: 55,
    worldId: 5,
    stageInWorld: 7,
    title: 'שיט באפלת המעמקים (×2)',
    subtitle: 'פנס + סירה בפרומפט ארוך',
    goalText: 'לגונה תת-קרקעית חשוכה! בנו גם פנס זוהר מקריסטל וגם סירה צפה מעץ בפרומפט אחד.',
    steps: [S.lantern('הארת הלגונה בפנס'), S.boat('שיט בלגונה בסירה')],
    hints: [
      'שני חלקים: פנס זוהר (קריסטל/ברזל) + סירה צפה (עץ)!',
      'חברו אותם במשפט אחד עם המילה "וגם".',
      'נסו: "צור פנס זוהר מקריסטל וגם סירה צפה מעץ".',
    ],
    lessonTitle: 'ניווט חכם במעמקים!',
    lessonBody:
      'שילבתם כלי ראות (פנס קריסטל) וכלי שיט (סירת עץ) בפרומפט ארוך אחד ומדויק!',
    sampleGoodPrompt: 'צור פנס זוהר מקריסטל וגם סירה צפה מעץ',
    themeSkyTop: 0x082f49,
    themeSkyBottom: 0x115e59,
    isDarkCave: true,
  }),
  makeLevel({
    id: 56,
    worldId: 5,
    stageInWorld: 8,
    title: 'שער השונית המוגן (×2)',
    subtitle: 'מגן אנרגיה + מגנט בפרומפט ארוך',
    goalText: 'קרני מדוזה חוסמות את הדרך אל שער הספינה! הפעילו מגן אנרגיה ומשכו את השער במגנט.',
    steps: [S.shield('הגנה במגן אנרגיה'), S.magnet('פתיחת השער במגנט')],
    hints: [
      'שלב 1: מגן אנרגיה זוהר מקריסטל/ברזל. שלב 2: מגנט מגנטי מברזל/קריסטל!',
      'ודאו שכללתם את שני החפצים באותו פרומפט.',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל וגם מגנט מגנטי מברזל".',
    ],
    lessonTitle: 'הגנה ומשיכה בו-זמנית!',
    lessonBody:
      'בניית שתי מערכות טכנולוגיות בהוראה אחת מראה שליטה מלאה בפירוט ל-AI.',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל וגם מגנט מגנטי מברזל',
  }),
  makeLevel({
    id: 57,
    worldId: 5,
    stageInWorld: 9,
    title: 'מגדל האלמוגים (שילוב ×2)',
    subtitle: 'סירה + סולם בפרומפט ארוך',
    goalText: 'שוטו מעל הלגונה בסירה צפה ואז טפסו על שונית הענק בעזרת סולם גבוה!',
    steps: [S.boat('שיט בלגונה בסירה'), S.ladder('טיפוס לשונית בסולם')],
    hints: [
      'צריך סירה צפה מעץ לנהר + סולם גבוה מעץ או מברזל לטיפוס!',
      'חברו את שני החפצים בעזרת "וגם".',
      'נסו: "צור סירה צפה מעץ וגם סולם גבוה מברזל".',
    ],
    lessonTitle: 'מעבר מים-גובה חלק!',
    lessonBody:
      'שני שלבים שונים לחלוטין מתחברים במסע אחד כשמנסחים כל חלק במדויק.',
    sampleGoodPrompt: 'צור סירה צפה מעץ וגם סולם גבוה מברזל',
  }),
  makeLevel({
    id: 58,
    worldId: 5,
    stageInWorld: 10,
    title: 'מבצר הצדפה (שילוב ×2)',
    subtitle: 'חומה + משקולת בפרומפט ארוך',
    goalText: 'זרם סלעי ים מתגלגל לעבר כפתור הפתיחה! בנו חומה חזקה והניחו משקולת כבדה.',
    steps: [S.wall('עצירת הסלעים בחומה'), S.weight('לחיצה על הלחצן במשקולת')],
    hints: [
      'חומה חזקה מאבן/ברזל + משקולת כבדה מברזל/אבן!',
      'שני החפצים דורשים חומרים קשיחים וכבדים.',
      'נסו: "צור חומה חזקה מאבן וגם משקולת כבדה מברזל".',
    ],
    lessonTitle: 'עוצמה כפולה במצולות!',
    lessonBody:
      'שילוב חומרים כבדים וחזקים מאפשר לשלוט גם בהגנה וגם בהפעלת לחצנים כבדים.',
    sampleGoodPrompt: 'צור חומה חזקה מאבן וגם משקולת כבדה מברזל',
  }),
  makeLevel({
    id: 59,
    worldId: 5,
    stageInWorld: 11,
    title: 'קפיצת השונית (שילוב ×2)',
    subtitle: 'גשר + טרמפולינה בפרומפט ארוך',
    goalText: 'חצו את בקע האלמוגים בגשר ארוך ואז זנקו מעל המערבולת בעזרת טרמפולינה קופצנית!',
    steps: [S.bridge('חציית הבקע בגשר'), S.trampoline('זינוק מעל המערבולת', false)],
    hints: [
      'חלק 1: גשר ארוך (ברזל/קריסטל/עץ). חלק 2: טרמפולינה קופצנית!',
      'חברו את שני החפצים במשפט אחד.',
      'נסו: "צור גשר ארוך מברזל וגם טרמפולינה קופצנית מקריסטל".',
    ],
    lessonTitle: 'אדריכלות ימית משולבת!',
    lessonBody:
      'עוד צעד אחד לסיום ממלכת המעמקים — התכוננו לגמר המשולש!',
    sampleGoodPrompt: 'צור גשר ארוך מברזל וגם טרמפולינה קופצנית מקריסטל',
  }),
  makeLevel({
    id: 60,
    worldId: 5,
    stageInWorld: 12,
    title: 'גמר ממלכת המעמקים (×3!)',
    subtitle: 'אתגר משולש: סירה + מגן אנרגיה + מגנט',
    goalText: 'גמר המעמקים! שוטו בסירה צפה מעץ, התגוננו במגן אנרגיה ופתחו את שער האוצר במגנט!',
    steps: [
      S.boat('חלק 1: סירה בלגונה'),
      S.shield('חלק 2: מגן אנרגיה'),
      S.magnet('חלק 3: מגנט לשער'),
    ],
    hints: [
      '3 חלקים ברצף: סירה (עץ) + מגן אנרגיה (קריסטל/ברזל) + מגנט (ברזל/קריסטל)!',
      'ודאו שלכל חפץ יש את התכונה המדויקת שלו.',
      'נסו: "צור סירה צפה מעץ, מגן אנרגיה זוהר מקריסטל וגם מגנט מגנטי מברזל".',
    ],
    lessonTitle: 'שליטי ממלכת המעמקים!',
    lessonBody:
      'מדהים! כבשתם את שוניות האלמוגים — עכשיו עולים לפני השטח אל עולם 6: הג׳ונגל הפראי!',
    sampleGoodPrompt: 'צור סירה צפה מעץ, מגן אנרגיה זוהר מקריסטל וגם מגנט מגנטי מברזל',
  }),

  // =========================================================================
  // WORLD 6: הג׳ונגל הפראי והעננים (Stages 61–72)
  // =========================================================================
  makeLevel({
    id: 61,
    worldId: 6,
    stageInWorld: 1,
    title: 'עץ הענק של הג׳ונגל',
    subtitle: 'טיפוס אל צמרות העצים',
    goalText: 'כוכב הג׳ונגל מסתתר בראש עץ ענק! בנו סולם גבוה מעץ או מברזל כדי לטפס למעלה.',
    steps: [S.ladder('טיפוס לעץ הענק')],
    hints: [
      'כדי לעלות לצמרת העץ הגבוהה צריך סולם גבוה!',
      'בחרו סולם מעץ, ברזל, אבן או קריסטל עם "גבוה" או "ארוך".',
      'נסו: "צור סולם גבוה מעץ".',
    ],
    lessonTitle: 'ברוכים הבאים לג׳ונגל הפראי!',
    lessonBody:
      'בג׳ונגל יש צמרות גבוהות ומפלים סוערים — סולם גבוה פותח את ההרפתקה!',
    sampleGoodPrompt: 'צור סולם גבוה מעץ',
  }),
  makeLevel({
    id: 62,
    worldId: 6,
    stageInWorld: 2,
    title: 'דאייה מעל החופה',
    subtitle: 'קפיצה מראש העץ',
    goalText: 'פרומפטי עומד בצמרת הג׳ונגל וצריך לנחות ברכות על האי התחתון! בנו מצנח רחב מבד.',
    steps: [S.parachute('דאייה מעל הג׳ונגל')],
    hints: [
      'איזה חפץ מאפשר לדאות ברכות מצמרת גבוהה?',
      'מצנח חייב להיות מ"בד" ועם תכונה "רחב" או "קל"!',
      'נסו: "צור מצנח רחב מבד".',
    ],
    lessonTitle: 'דאייה חכמה בין צמרות!',
    lessonBody:
      'בחירת בד רחב מאפשרת לפרומפטי לרחף בעדינות מעל עצי הג׳ונגל.',
    sampleGoodPrompt: 'צור מצנח רחב מבד',
  }),
  makeLevel({
    id: 63,
    worldId: 6,
    stageInWorld: 3,
    title: 'נהר האמזונס הפראי',
    subtitle: 'שיט במפלי היער',
    goalText: 'נהר ג׳ונגל רחב זורם בין המקדשים! בנו סירה צפה מעץ כדי להגיע לגדה השנייה.',
    steps: [S.boat('שיט בנהר הג׳ונגל')],
    hints: [
      'כדי לחצות את הנהר צריך סירה צפה!',
      'בחרו עץ (שצף!) ולא ברזל או אבן ששוקעים.',
      'נסו: "צור סירה צפה מעץ".',
    ],
    lessonTitle: 'שיט טבעי ביער הגשם!',
    lessonBody:
      'העץ צף בקלות על פני המים הסוערים ומביא את פרומפטי אל המקדש העתיק.',
    sampleGoodPrompt: 'צור סירה צפה מעץ',
  }),
  makeLevel({
    id: 64,
    worldId: 6,
    stageInWorld: 4,
    title: 'מלכודת המקדש העתיק',
    subtitle: 'סלע מתגלגל מהמקדש',
    goalText: 'אבני מקדש ענקיות מתגלגלות לכיוונכם! עצרו אותן עם חומה חזקה מאבן או מברזל.',
    steps: [S.wall('עצירת סלעי המקדש')],
    hints: [
      'כדי לעצור סלעים מתגלגלים צריך חומה עמידה וחזקה!',
      'בחרו אבן, ברזל או קריסטל עם "חזק", "גבוה" או "כבד".',
      'נסו: "צור חומה חזקה מאבן".',
    ],
    lessonTitle: 'מגן עתיק במקדש!',
    lessonBody:
      'חומה מסיבית מאבן עומדת איתנה מול סלעי המקדש ושומרת על פרומפטי בטוח.',
    sampleGoodPrompt: 'צור חומה חזקה מאבן',
  }),
  makeLevel({
    id: 65,
    worldId: 6,
    stageInWorld: 5,
    title: 'דלת האוצר הסודית',
    subtitle: 'לחצן האבן במקדש',
    goalText: 'לחצן אבן ענק פותח את דלת האוצר! הניחו עליו משקולת כבדה מאבן או מברזל.',
    steps: [S.weight('הפעלת לחצן המקדש')],
    hints: [
      'איזה חפץ מפעיל לחצן כבד במיוחד?',
      'בחרו משקולת כבדה מאבן או מברזל (עם התכונה "כבד" או "חזק").',
      'נסו: "צור משקולת כבדה מאבן".',
    ],
    lessonTitle: 'דיוק במסת החומר!',
    lessonBody:
      'התאמת חומר כבד עם תכונת "כבד" מפעילה את המנגנון העתיק בניסיון הראשון.',
    sampleGoodPrompt: 'צור משקולת כבדה מאבן',
  }),
  makeLevel({
    id: 66,
    worldId: 6,
    stageInWorld: 6,
    title: 'סופת הטרופיקים',
    subtitle: 'גשם סוחף ורוח עזה',
    goalText: 'סופה טרופית מפילה אגוזי קוקוס ורוח חזקה! בנו מטרייה חזקה מברזל, עץ או אבן.',
    steps: [S.umbrella('הגנה מהסופה הטרופית', false)],
    hints: [
      'צריך מטרייה עמידה שתגן מלמעלה ולא תתהפך ברוח!',
      'בחרו מטרייה חזקה או רחבה מברזל, אבן או עץ.',
      'נסו: "צור מטרייה חזקה מברזל".',
    ],
    lessonTitle: 'התמודדות עם סופת ג׳ונגל!',
    lessonBody:
      'מטרייה חזקה ויציבה מגנה על פרומפטי גם תחת רוחות טרופיות עזות.',
    sampleGoodPrompt: 'צור מטרייה חזקה מברזל',
    isStorm: true,
  }),
  makeLevel({
    id: 67,
    worldId: 6,
    stageInWorld: 7,
    title: 'צמרת וצניחה (שילוב ×2)',
    subtitle: 'סולם + מצנח בפרומפט ארוך',
    goalText: 'טפסו לראש עץ הג׳ונגל בסולם גבוה וצנחו אל האי השני במצנח רחב מבד!',
    steps: [S.ladder('טיפוס לצמרת בסולם'), S.parachute('דאייה במצנח')],
    hints: [
      'שני חלקים: סולם גבוה (עץ/ברזל) + מצנח רחב (בד)!',
      'חברו אותם יחד בעזרת המילה "וגם".',
      'נסו: "צור סולם גבוה מעץ וגם מצנח רחב מבד".',
    ],
    lessonTitle: 'מסע בין צמרות הג׳ונגל!',
    lessonBody:
      'תכנון עלייה וירידה בפרומפט אחד הוא סימן של אדריכל פרומפטים מיומן!',
    sampleGoodPrompt: 'צור סולם גבוה מעץ וגם מצנח רחב מבד',
  }),
  makeLevel({
    id: 68,
    worldId: 6,
    stageInWorld: 8,
    title: 'נהר המקדש החשוך (×2)',
    subtitle: 'פנס + סירה בפרומפט ארוך',
    goalText: 'מנהרת נהר אפלה מתחת למקדש! האירו אותה בפנס זוהר ושטו בה בסירה צפה מעץ.',
    steps: [S.lantern('הארת מנהרת המקדש'), S.boat('שיט בנהר המקדש')],
    hints: [
      'בנו גם פנס זוהר (ברזל/אבן/קריסטל) וגם סירה צפה מעץ!',
      'ודאו שציינתם "זוהר" לפנס ו"צפה" לסירה.',
      'נסו: "צור פנס זוהר מאבן וגם סירה צפה מעץ".',
    ],
    lessonTitle: 'חקר מקדשים אפלים!',
    lessonBody:
      'שילוב אור וכלי שיט במשפט אחד מבטיח ניווט מושלם גם מתחת לאדמה.',
    sampleGoodPrompt: 'צור פנס זוהר מאבן וגם סירה צפה מעץ',
    themeSkyTop: 0x052e16,
    themeSkyBottom: 0x166534,
    isDarkCave: true,
  }),
  makeLevel({
    id: 69,
    worldId: 6,
    stageInWorld: 9,
    title: 'קניון הגפנים (שילוב ×2)',
    subtitle: 'גשר + טרמפולינה בפרומפט ארוך',
    goalText: 'חצו את התהום הראשונה בגשר ארוך וזנקו מעל המפל השני בעזרת טרמפולינה קופצנית!',
    steps: [S.bridge('חציית התהום בגשר'), S.trampoline('זינוק מעל המפל', false)],
    hints: [
      'חלק 1: גשר ארוך (עץ/ברזל/אבן). חלק 2: טרמפולינה קופצנית!',
      'חברו את שני החפצים במשפט אחד עם "וגם".',
      'נסו: "צור גשר ארוך מעץ וגם טרמפולינה קופצנית מברזל".',
    ],
    lessonTitle: 'שילוב גשר וזינוק!',
    lessonBody:
      'כשהפרומפט ברור ומפורט, ה-AI בונה את כל מסלול המכשולים בבת אחת!',
    sampleGoodPrompt: 'צור גשר ארוך מעץ וגם טרמפולינה קופצנית מברזל',
  }),
  makeLevel({
    id: 70,
    worldId: 6,
    stageInWorld: 10,
    title: 'סופת הנהר הטרופית (×2)',
    subtitle: 'סירה + מטרייה בפרומפט ארוך',
    goalText: 'שיט בנהר הג׳ונגל תחת סופה טרופית! בנו סירה צפה מעץ וגם מטרייה חזקה להגנה.',
    steps: [S.boat('שיט בנהר בסירה'), S.umbrella('הגנה מהסופה במטרייה', false)],
    hints: [
      'צריך סירה צפה מעץ למים ומטרייה חזקה (מברזל/אבן/עץ) לראש!',
      'כתבו את שניהם באותו פרומפט עם "וגם".',
      'נסו: "צור סירה צפה מעץ וגם מטרייה חזקה מברזל".',
    ],
    lessonTitle: 'מוכנות למזג אוויר פראי!',
    lessonBody:
      'כיסוי כפול למים ולסופה במשפט אחד מונע הפתעות לא רצויות.',
    sampleGoodPrompt: 'צור סירה צפה מעץ וגם מטרייה חזקה מברזל',
    isStorm: true,
  }),
  makeLevel({
    id: 71,
    worldId: 6,
    stageInWorld: 11,
    title: 'שומרי המקדש (שילוב ×2)',
    subtitle: 'חומה + משקולת בפרומפט ארוך',
    goalText: 'עצרו את סלעי המקדש עם חומה חזקה ופתחו את הדלת האחרונה עם משקולת כבדה!',
    steps: [S.wall('חסימת סלעי המקדש'), S.weight('פתיחת דלת המקדש')],
    hints: [
      'חומה חזקה (מאבן/ברזל) + משקולת כבדה (מברזל/אבן)!',
      'ודאו שכתבתם את שתי התכונות במפורש.',
      'נסו: "צור חומה חזקה מאבן וגם משקולת כבדה מברזל".',
    ],
    lessonTitle: 'שער הסיום של הג׳ונגל!',
    lessonBody:
      'מוכנים? השלב הבא הוא הגמר המשולש של הג׳ונגל הפראי!',
    sampleGoodPrompt: 'צור חומה חזקה מאבן וגם משקולת כבדה מברזל',
  }),
  makeLevel({
    id: 72,
    worldId: 6,
    stageInWorld: 12,
    title: 'גמר הג׳ונגל הפראי (×3!)',
    subtitle: 'אתגר משולש: סירה + סולם + מצנח',
    goalText: 'גמר הג׳ונגל! שוטו בנהר בסירה צפה, טפסו על צוק המקדש בסולם גבוה וצנחו במצנח רחב מבד!',
    steps: [
      S.boat('חלק 1: סירה בנהר'),
      S.ladder('חלק 2: סולם לצוק'),
      S.parachute('חלק 3: מצנח לצניחה'),
    ],
    hints: [
      '3 חלקים ברצף: סירה (עץ) + סולם (עץ/ברזל) + מצנח (בד)!',
      'במצב צעירים עברו בין כל 3 הלשוניות.',
      'נסו: "צור סירה צפה מעץ, סולם גבוה מברזל וגם מצנח רחב מבד".',
    ],
    lessonTitle: 'חוקרי-העל של הג׳ונגל!',
    lessonBody:
      'אלופים!! כבשתם את הג׳ונגל הפראי — עכשיו ממריאים אל העולם השביעי והאחרון: עיר הסייבר!',
    sampleGoodPrompt: 'צור סירה צפה מעץ, סולם גבוה מברזל וגם מצנח רחב מבד',
  }),

  // =========================================================================
  // WORLD 7: עיר הסייבר העתידנית (Stages 73–84)
  // =========================================================================
  makeLevel({
    id: 73,
    worldId: 7,
    stageInWorld: 1,
    title: 'שער הלייזר של הסייבר',
    subtitle: 'הגנת אנרגיה עתידנית',
    goalText: 'קרני לייזר ניאון חוסמות את גשר העיר! הפעילו מגן אנרגיה זוהר מקריסטל או ברזל.',
    steps: [S.shield('חציית שערי הלייזר')],
    hints: [
      'כדי לעבור דרך קרני לייזר צריך מגן אנרגיה!',
      'בחרו קריסטל או ברזל עם תכונות "זוהר" או "חזק".',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל".',
    ],
    lessonTitle: 'ברוכים הבאים לעיר הסייבר!',
    lessonBody:
      'בעולם 7 הטכנולוגיה בשיאה — מגני אנרגיה, מגנטים ורקטות עתידניות עומדים לרשותכם!',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל',
  }),
  makeLevel({
    id: 74,
    worldId: 7,
    stageInWorld: 2,
    title: 'מגדל השיגור המהיר',
    subtitle: 'המראה מעל גורדי השחקים',
    goalText: 'גורד השחקים הבא גבוה בעננים! בנו רקטה חזקה מברזל או מקריסטל והמריאו אליו!',
    steps: [S.rocket('שיגור מעל גורדי השחקים')],
    hints: [
      'כדי לטוס ישר אל ראש המגדל העתידני צריך רקטה!',
      'בחרו ברזל או קריסטל עם "חזק", "עמיד לחום" או "זוהר".',
      'נסו: "צור רקטה חזקה מקריסטל".',
    ],
    lessonTitle: 'המראה בין מגדלי הסייבר!',
    lessonBody:
      'רקטת קריסטל חזקה מטיסה את פרומפטי אל פסגת עיר העתיד במהירות האור!',
    sampleGoodPrompt: 'צור רקטה חזקה מקריסטל',
  }),
  makeLevel({
    id: 75,
    worldId: 7,
    stageInWorld: 3,
    title: 'כספת המגנט העירונית',
    subtitle: 'מנגנון נעילה חכם',
    goalText: 'שער המתכת של מרכז השליטה נעול! פתחו אותו מרחוק בעזרת מגנט מגנטי מברזל או קריסטל.',
    steps: [S.magnet('פתיחת כספת הסייבר')],
    hints: [
      'איזה חפץ מושך מנעול מתכת מרחוק?',
      'בנו מגנט מגנטי או חזק מברזל או קריסטל!',
      'נסו: "צור מגנט מגנטי מקריסטל".',
    ],
    lessonTitle: 'שליטה מגנטית מדויקת!',
    lessonBody:
      'מגנט קריסטלי מכוון בדיוק אל מרכז השליטה ופותח את המעבר.',
    sampleGoodPrompt: 'צור מגנט מגנטי מקריסטל',
  }),
  makeLevel({
    id: 76,
    worldId: 7,
    stageInWorld: 4,
    title: 'אוטוסטרדת הניאון',
    subtitle: 'גשר בין גורדי שחקים',
    goalText: 'מרווח אדיר בין שני מגדלי סייבר! בנו גשר ארוך וחזק מקריסטל או מברזל.',
    steps: [S.bridge('חציית פער המגדלים')],
    hints: [
      'צריך גשר ארוך שיחבר בין המגדלים!',
      'בחרו קריסטל, ברזל, אבן או עץ עם "ארוך" או "חזק".',
      'נסו: "צור גשר ארוך מקריסטל".',
    ],
    lessonTitle: 'גשר עתידני מרחף!',
    lessonBody:
      'גשר קריסטל ארוך מחבר בין שני חלקי העיר ביציבות מוחלטת.',
    sampleGoodPrompt: 'צור גשר ארוך מקריסטל',
  }),
  makeLevel({
    id: 77,
    worldId: 7,
    stageInWorld: 5,
    title: 'הפסקת חשמל בסייבר',
    subtitle: 'רובע השרתים החשוך',
    goalText: 'הפסקת חשמל ברובע השרתים! בנו פנס זוהר מקריסטל או ברזל כדי להחזיר את האור.',
    steps: [S.lantern('הארת רובע השרתים')],
    hints: [
      'בחושך מוחלט צריך פנס זוהר!',
      'זכרו להוסיף את התכונה "זוהר" לפנס (מקריסטל או ברזל).',
      'נסו: "צור פנס זוהר מקריסטל".',
    ],
    lessonTitle: 'אור חירום ברובע הסייבר!',
    lessonBody:
      'גם בעיר העתידנית ביותר, פנס זוהר מדויק פותר הפסקת חשמל ברגע.',
    sampleGoodPrompt: 'צור פנס זוהר מקריסטל',
    themeSkyTop: 0x090d1f,
    themeSkyBottom: 0x1e293b,
    isDarkCave: true,
  }),
  makeLevel({
    id: 78,
    worldId: 7,
    stageInWorld: 6,
    title: 'מקפצת הניאון',
    subtitle: 'זינוק מעל כור החום',
    goalText: 'כור האנרגיה מפיץ חום אדיר למטה! בנו טרמפולינה קופצנית מברזל או מקריסטל וזנקו מעליו!',
    steps: [S.trampoline('זינוק מעל כור החום', true)],
    hints: [
      'איזה חפץ משגר את פרומפטי בקשת גבוהה מעל חום הכור?',
      'בחרו טרמפולינה קופצנית מברזל או מקריסטל!',
      'נסו: "צור טרמפולינה קופצנית מברזל".',
    ],
    lessonTitle: 'זינוק חסין חום!',
    lessonBody:
      'טרמפולינה קופצנית מברזל משגרת את פרומפטי הרחק מעל הכור הלוהט.',
    sampleGoodPrompt: 'צור טרמפולינה קופצנית מברזל',
  }),
  makeLevel({
    id: 79,
    worldId: 7,
    stageInWorld: 7,
    title: 'מגדלי הלייזר (שילוב ×2)',
    subtitle: 'מגן אנרגיה + רקטה בפרומפט ארוך',
    goalText: 'עברו דרך שערי הלייזר בעזרת מגן אנרגיה והמריאו לראש המגדל ברקטה חזקה!',
    steps: [S.shield('הגנה מלייזרים במגן אנרגיה'), S.rocket('שיגור למגדל ברקטה')],
    hints: [
      'שני חלקים: מגן אנרגיה (קריסטל/ברזל) + רקטה (ברזל/קריסטל)!',
      'ציינו "זוהר" למגן ו"חזק" או "עמיד לחום" לרקטה.',
      'נסו: "צור מגן אנרגיה זוהר מקריסטל וגם רקטה חזקה מברזל".',
    ],
    lessonTitle: 'קומבו טכנולוגי מושלם!',
    lessonBody:
      'הפעלתם שתי מערכות סייבר מתקדמות בהוראה אחת ארוכה ומדויקת.',
    sampleGoodPrompt: 'צור מגן אנרגיה זוהר מקריסטל וגם רקטה חזקה מברזל',
  }),
  makeLevel({
    id: 80,
    worldId: 7,
    stageInWorld: 8,
    title: 'גשר השרתים האפל (×2)',
    subtitle: 'פנס + גשר בפרומפט ארוך',
    goalText: 'הפסקת חשמל מעל פער בין מגדלים! האירו את השביל בפנס זוהר ובנו גשר ארוך.',
    steps: [S.lantern('הארת הגשר בפנס'), S.bridge('חציית המגדלים בגשר')],
    hints: [
      'חלק 1: פנס זוהר (קריסטל/ברזל). חלק 2: גשר ארוך (קריסטל/ברזל)!',
      'חברו אותם במשפט אחד עם "וגם".',
      'נסו: "צור פנס זוהר מקריסטל וגם גשר ארוך מברזל".',
    ],
    lessonTitle: 'אור ומעבר בלב הסייבר!',
    lessonBody:
      'שילוב תאורה ותשתית בפרומפט אחד פותר אתגרי חושך ומרחק במקביל.',
    sampleGoodPrompt: 'צור פנס זוהר מקריסטל וגם גשר ארוך מברזל',
    themeSkyTop: 0x090d1f,
    themeSkyBottom: 0x1e3a5f,
    isDarkCave: true,
  }),
  makeLevel({
    id: 81,
    worldId: 7,
    stageInWorld: 9,
    title: 'שער המגנט והקפיצה (×2)',
    subtitle: 'מגנט + טרמפולינה בפרומפט ארוך',
    goalText: 'משכו את שער הסייבר במגנט מגנטי ואז זנקו מעל התהום בטרמפולינה קופצנית!',
    steps: [S.magnet('פתיחת השער במגנט'), S.trampoline('זינוק מעל התהום', false)],
    hints: [
      'מגנט מגנטי (ברזל/קריסטל) + טרמפולינה קופצנית (ברזל/קריסטל)!',
      'כתבו את שניהם באותו משפט.',
      'נסו: "צור מגנט מגנטי מברזל וגם טרמפולינה קופצנית מקריסטל".',
    ],
    lessonTitle: 'זריזות ודיוק הנדסי!',
    lessonBody:
      'שני מנגנונים שונים פועלים בהרמוניה מושלמת כשכל חלק מנוסח בבהירות.',
    sampleGoodPrompt: 'צור מגנט מגנטי מברזל וגם טרמפולינה קופצנית מקריסטל',
  }),
  makeLevel({
    id: 82,
    worldId: 7,
    stageInWorld: 10,
    title: 'צניחת גורד השחקים (×2)',
    subtitle: 'רקטה + מצנח בפרומפט ארוך',
    goalText: 'המריאו אל פסגת מגדל הניאון ברקטה חזקה וצנחו אל תחנת הדגל במצנח רחב מבד!',
    steps: [S.rocket('המראה לפסגה ברקטה'), S.parachute('נחיתה רכה במצנח')],
    hints: [
      'חלק 1: רקטה חזקה (ברזל/קריסטל). חלק 2: מצנח רחב (בד)!',
      'שימו לב לחומרים המנוגדים: ברזל לרקטה ובד למצנח.',
      'נסו: "צור רקטה חזקה מברזל וגם מצנח רחב מבד".',
    ],
    lessonTitle: 'המראה ונחיתה בסטייל!',
    lessonBody:
      'ניגוד חומרים מושלם במשפט אחד — ברזל להמראה עוצמתית ובד קליל לנחיתה רכה!',
    sampleGoodPrompt: 'צור רקטה חזקה מברזל וגם מצנח רחב מבד',
  }),
  makeLevel({
    id: 83,
    worldId: 7,
    stageInWorld: 11,
    title: 'מבצר הסייבר הכפול (×2)',
    subtitle: 'חומה + מגן אנרגיה בפרומפט ארוך',
    goalText: 'הגנה כפולה לפני הגמר! חסמו כדורי מתכת בחומה חזקה והדפו לייזרים במגן אנרגיה זוהר!',
    steps: [S.wall('עצירת ירי בחומה'), S.shield('הדיפת לייזרים במגן אנרגיה')],
    hints: [
      'חומה חזקה (מאבן/ברזל/קריסטל) + מגן אנרגיה זוהר (מקריסטל/ברזל)!',
      'עוד שלב אחד לגמר הגדול של כל 84 השלבים!',
      'נסו: "צור חומה חזקה מאבן וגם מגן אנרגיה זוהר מקריסטל".',
    ],
    lessonTitle: 'שכבות הגנה מתקדמות!',
    lessonBody:
      'הגעתם עד שלב 83! עכשיו מחכה לכם הגמר האגדי של כל 7 העולמות!',
    sampleGoodPrompt: 'צור חומה חזקה מאבן וגם מגן אנרגיה זוהר מקריסטל',
  }),
  makeLevel({
    id: 84,
    worldId: 7,
    stageInWorld: 12,
    title: 'גמר עיר הסייבר האגדי (×3!)',
    subtitle: 'אתגר-העל: גשר + מגן אנרגיה + רקטה',
    goalText: 'הגמר האגדי של 84 השלבים! חצו בגשר קריסטל, התגוננו במגן אנרגיה והמריאו ברקטה אל כוכב האלופים — בפרומפט אחד ארוך!',
    steps: [
      S.bridge('חלק 1: גשר בין מגדלים'),
      S.shield('חלק 2: מגן אנרגיה ללייזר'),
      S.rocket('חלק 3: רקטה לשיגור העל'),
    ],
    hints: [
      'שלושה חלקים אגדיים: גשר ארוך + מגן אנרגיה זוהר + רקטה חזקה!',
      'השתמשו בקריסטל ובברזל עם התכונות "ארוך", "זוהר" ו"חזק"/"עמיד לחום".',
      'נסו: "צור גשר ארוך מקריסטל, מגן אנרגיה זוהר מקריסטל וגם רקטה חזקה מברזל".',
    ],
    lessonTitle: 'מהנדסי-העל של כל 7 העולמות!',
    lessonBody:
      'הישג היסטורי!! השלמתם את כל 84 השלבים בכל 7 העולמות — מהארכיפלג ועד עיר הסייבר. אתם מאסטרים אמיתיים בהנדסת פרומפטים!',
    sampleGoodPrompt: 'צור גשר ארוך מקריסטל, מגן אנרגיה זוהר מקריסטל וגם רקטה חזקה מברזל',
  }),

  // =========================================================================
  // WORLD 8: ממלכת הסופות והטבע (Stages 85–96 — Dynamic Hazards & New Tools!)
  // =========================================================================
  makeLevel({
    id: 85,
    worldId: 8,
    stageInWorld: 1,
    title: 'צוק משבי הרוח',
    subtitle: 'רוח חזקה מעל התהום',
    goalText: 'משבי רוח סוערים מעיפים כל חפץ קל! בנו עוגן כבד ועמיד לרוח כדי להישאר יציבים!',
    steps: [S.anchor('עיגון מול משב הרוח')],
    hints: [
      'מול רוח חזקה צריך חפץ שיישאר דבוק לקרקע — נסו "עוגן"!',
      'בחרו חומר כבד (טיטניום/ברזל/אבן) ותכונה "עמיד לרוח" או "כבד".',
      'נסו: "צור עוגן עמיד לרוח מטיטניום" או "צור עוגן כבד מברזל".',
    ],
    lessonTitle: 'התנגדות לרוח עם עוגן!',
    lessonBody:
      'כשמופיעה התרעת "רוח חזקה", חומרים קלים כמו נייר או עץ עפים הצידה. שילוב של חפץ יציב (עוגן) עם טיטניום ותכונת "עמיד לרוח" עוצר את הסופה!',
    sampleGoodPrompt: 'צור עוגן עמיד לרוח מטיטניום',
  }),
  makeLevel({
    id: 86,
    worldId: 8,
    stageInWorld: 2,
    title: 'מעבר המפרש השוצף',
    subtitle: 'רוח חזקה + זרם מים',
    goalText: 'הנהר כאן גועש אבל הרוח נושבת בכיוון הנכון! בנו מפרש גמיש ורחב כדי לרתום את משב הרוח ולחצות!',
    steps: [S.sail('שייט במפרש מול הזרם')],
    hints: [
      'כשהרוח נושבת קדימה, אפשר לנצל אותה עם "מפרש"!',
      'מפרש חייב להיות מחומר גמיש וקל כמו בד או גומי, עם "גמיש" או "רחב".',
      'נסו: "צור מפרש גמיש מבד" או "צור מפרש רחב מגומי".',
    ],
    lessonTitle: 'לרתום את כוח הטבע!',
    lessonBody:
      'לא תמיד צריך להילחם בסופה — עם מפרש גמיש מבד או גומי, הרוח הופכת למנוע שדוחף אתכם מעל זרם המים!',
    sampleGoodPrompt: 'צור מפרש גמיש מבד',
  }),
  makeLevel({
    id: 87,
    worldId: 8,
    stageInWorld: 3,
    title: 'מחנה הסופה השקופה',
    subtitle: 'רוח חזקה וסחף',
    goalText: 'משבי רוח פולסאטיביים מצליפים באי! הקימו אוהל עמיד לרוח ומבודד מזכוכית מחוסמת או מטיטניום!',
    steps: [S.tent('הקמת אוהל עמיד בסופה', false)],
    hints: [
      'צריך מחסה יציב מול הסופה — נסו "אוהל"!',
      'בחרו זכוכית מחוסמת, טיטניום או ברזל עם "עמיד לרוח" או "מבודד".',
      'נסו: "צור אוהל עמיד לרוח מזכוכית מחוסמת".',
    ],
    lessonTitle: 'זכוכית מחוסמת מול סערות!',
    lessonBody:
      'זכוכית מחוסמת שקופה לחלוטין אבל חזקה פי כמה מזכוכית רגילה. יחד עם התכונה "עמיד לרוח" היא יוצרת מחסה בטוח ונוף פנורמי!',
    sampleGoodPrompt: 'צור אוהל עמיד לרוח מזכוכית מחוסמת',
  }),
  makeLevel({
    id: 88,
    worldId: 8,
    stageInWorld: 4,
    title: 'מעלית קניון הלבה',
    subtitle: 'נהר לבה רותח',
    goalText: 'נהר לבה לוהט חוסם את העלייה אל הצוק! בנו מעלית מבודדת ועמידה לחום מטיטניום!',
    steps: [S.elevator('העפלה במעלית מעל לבה', true)],
    hints: [
      'כדי לעלות לגובה מעל נהר לבה, בנו "מעלית"!',
      'בחרו טיטניום, ברזל, אבן או זכוכית מחוסמת עם "מבודד" או "עמיד לחום".',
      'נסו: "צור מעלית מבודדת מטיטניום".',
    ],
    lessonTitle: 'בידוד תרמי מעל לבה!',
    lessonBody:
      'מעל נהרות לבה, רק חפץ שמוגדר כ"מבודד" או "עמיד לחום" ממתכת חזקה כמו טיטניום שורד את גל החום ומרים אתכם בבטחה!',
    sampleGoodPrompt: 'צור מעלית מבודדת מטיטניום',
  }),
  makeLevel({
    id: 89,
    worldId: 8,
    stageInWorld: 5,
    title: 'רפטינג הגומי המהיר',
    subtitle: 'זרם מים חזק',
    goalText: 'הנהר כאן שוצף עם גלי קצף! בנו סירה גמישה וצפה מגומי שתעמוד בזעזועי הזרם!',
    steps: [S.boat('שייט ברפטינג גומי')],
    hints: [
      'בזרם חזק כדאי לבנות "סירה" מחומר שצף וסופג מכות.',
      'גומי חדש הצטרף לחומרים! הוא צף וגמיש במיוחד.',
      'נסו: "צור סירה גמישה מגומי" או "צור סירה צפה מעץ".',
    ],
    lessonTitle: 'יתרונות הגומי במים גועשים!',
    lessonBody:
      'חומר "גומי" שונה לגמרי מג׳לי — הוא גמיש, צף וסופג חבטות בלי להיקרע, בדיוק כמו סירת רפטינג אמיתית!',
    sampleGoodPrompt: 'צור סירה גמישה מגומי',
  }),
  makeLevel({
    id: 90,
    worldId: 8,
    stageInWorld: 6,
    title: 'שמורת הלבה והרוח',
    subtitle: 'רוח חזקה + נהר לבה',
    goalText: 'משבי רוח חמים מעל נהר לבה! הקימו אוהל מבודד מטיטניום שגם עוצר רוח וגם הודף את חום הלבה!',
    steps: [S.tent('אוהל מבודד מול רוח ולבה', true)],
    hints: [
      'כאן יש גם רוח וגם לבה — צריך "אוהל" עמיד לחום ולרוח!',
      'בחרו טיטניום, ברזל או זכוכית מחוסמת עם "מבודד" או "עמיד לחום".',
      'נסו: "צור אוהל מבודד מטיטניום".',
    ],
    lessonTitle: 'התאמה לשני איומים במקביל!',
    lessonBody:
      'כשמופיעים שני מכשולי סביבה ביחד (רוח + לבה), הנדסת פרומפט טובה בוחרת חומר ותכונה שפוטרים את שניהם באותה הוראה.',
    sampleGoodPrompt: 'צור אוהל מבודד מטיטניום',
  }),
  makeLevel({
    id: 91,
    worldId: 8,
    stageInWorld: 7,
    title: 'מעגן המפרש (×2)',
    subtitle: 'עוגן + מפרש בפרומפט ארוך',
    goalText: 'שלבו עיגון חזק מול משבי הרוח ואז הפליגו מעל הזרם עם מפרש גמיש — בפרומפט אחד!',
    steps: [
      S.anchor('עיגון ברוח הסוערת'),
      S.sail('הפלגה בזרם עם מפרש'),
    ],
    hints: [
      'חלק 1: עוגן עמיד לרוח מטיטניום. חלק 2: מפרש גמיש מבד!',
      'חברו את שני החפצים החדשים עם "וגם".',
      'נסו: "צור עוגן עמיד לרוח מטיטניום וגם מפרש גמיש מבד".',
    ],
    lessonTitle: 'יציבות ותנועה במשפט אחד!',
    lessonBody:
      'בפרומפטים משולבים אפשר לשלב ניגודים חכמים: עוגן כבד שמונע תזוזה, ומפרש קליל וגמיש שמניע אתכם קדימה!',
    sampleGoodPrompt: 'צור עוגן עמיד לרוח מטיטניום וגם מפרש גמיש מבד',
  }),
  makeLevel({
    id: 92,
    worldId: 8,
    stageInWorld: 8,
    title: 'מעלית הלוע והגשר (×2)',
    subtitle: 'גשר לבה + מעלית מבודדת',
    goalText: 'חצו נהר לבה בגשר טיטניום עמיד לחום והתרוממו אל הרמה הגבוהה במעלית מבודדת!',
    steps: [
      S.bridge('גשר עמיד מעל נהר לבה', true),
      S.elevator('מעלית מבודדת אל הפסגה', true),
    ],
    hints: [
      'חלק 1: גשר עמיד לחום מטיטניום/ברזל. חלק 2: מעלית מבודדת מטיטניום!',
      'שני האתגרים דורשים עמידות מלאה לחום הלבה.',
      'נסו: "צור גשר עמיד לחום מטיטניום וגם מעלית מבודדת מטיטניום".',
    ],
    lessonTitle: 'הנדסת על בחום קיצוני!',
    lessonBody:
      'שני חפצים שונים מעל נהר לבה: כשמציינים בבירור טיטניום ותכונות הגנה תרמית, אף חלק לא נמס!',
    sampleGoodPrompt: 'צור גשר עמיד לחום מטיטניום וגם מעלית מבודדת מטיטניום',
  }),
  makeLevel({
    id: 93,
    worldId: 8,
    stageInWorld: 9,
    title: 'מחסה הסופה והרפטינג (×2)',
    subtitle: 'אוהל + סירת גומי',
    goalText: 'הסתתרו מהרוח באוהל מזכוכית מחוסמת ואז צלחו את נהר הקצף בסירה גמישה מגומי!',
    steps: [
      S.tent('אוהל זכוכית מחוסמת מול רוח', false),
      S.boat('סירה גמישה בזרם המים'),
    ],
    hints: [
      'חלק 1: אוהל עמיד לרוח מזכוכית מחוסמת. חלק 2: סירה גמישה מגומי!',
      'השתמשו בשני חומרים חדשים באותו פרומפט.',
      'נסו: "צור אוהל עמיד לרוח מזכוכית מחוסמת וגם סירה גמישה מגומי".',
    ],
    lessonTitle: 'בחירת חומר מדויקת לכל שלב!',
    lessonBody:
      'זכוכית מחוסמת עומדת ברוחות חזקות ביבשה, וגומי גמיש מרחף על גלי המים — לכל חומר יש תפקיד ברור.',
    sampleGoodPrompt: 'צור אוהל עמיד לרוח מזכוכית מחוסמת וגם סירה גמישה מגומי',
  }),
  makeLevel({
    id: 94,
    worldId: 8,
    stageInWorld: 10,
    title: 'מגדל הרוח והחשמל (×2)',
    subtitle: 'עוגן + מגן זכוכית מחוסמת',
    goalText: 'עגנו את הרציף בעוגן כבד מטיטניום והדפו לייזר סערה במגן אנרגיה מזכוכית מחוסמת!',
    steps: [
      S.anchor('עיגון ברוח סוערת'),
      S.shield('מגן אנרגיה מול לייזר'),
    ],
    hints: [
      'חלק 1: עוגן כבד מטיטניום. חלק 2: מגן אנרגיה חזק מזכוכית מחוסמת!',
      'אל תשכחו לציין את החומר והתכונה עבור כל אחד.',
      'נסו: "צור עוגן כבד מטיטניום וגם מגן אנרגיה זוהר מזכוכית מחוסמת".',
    ],
    lessonTitle: 'הגנה כפולה מול רוח ואנרגיה!',
    lessonBody:
      'פיצול ברור של פרומפט ארוך מאפשר ל-AI לייצר גם עוגן מאסיבי וגם מגן אופטי שקוף ללא טעויות.',
    sampleGoodPrompt: 'צור עוגן כבד מטיטניום וגם מגן אנרגיה זוהר מזכוכית מחוסמת',
  }),
  makeLevel({
    id: 95,
    worldId: 8,
    stageInWorld: 11,
    title: 'מבחן שלושת הכוחות (×2)',
    subtitle: 'מפרש + מעלית מעל לבה',
    goalText: 'עוד שלב אחד לגמר כל 96 השלבים! הפליגו במפרש גמיש והמשיכו במעלית מבודדת מעל הלבה!',
    steps: [
      S.sail('שייט בזרם המים'),
      S.elevator('מעלית מעל נהר לבה', true),
    ],
    hints: [
      'מפרש גמיש (בד/גומי) + מעלית מבודדת (טיטניום/ברזל)!',
      'זכרו לשלב את המילה "וגם" בין שני המשפטים.',
      'נסו: "צור מפרש גמיש מבד וגם מעלית מבודדת מטיטניום".',
    ],
    lessonTitle: 'מעבר חד ממים ללבה!',
    lessonBody:
      'מעברים פתאומיים בין סביבות דורשים התאמה מלאה של החפץ, החומר והתכונה לכל צעד בנפרד.',
    sampleGoodPrompt: 'צור מפרש גמיש מבד וגם מעלית מבודדת מטיטניום',
  }),
  makeLevel({
    id: 96,
    worldId: 8,
    stageInWorld: 12,
    title: 'גמר ממלכת הסופות האגדי (×3!)',
    subtitle: 'אתגר-העל הסופי: עוגן + מפרש + מעלית',
    goalText: 'הגמר האולטימטיבי של כל 96 השלבים! עצרו רוח בעוגן טיטניום, הפליגו במפרש גמיש ועלו מעל הלבה במעלית מבודדת!',
    steps: [
      S.anchor('חלק 1: עוגן מול רוח'),
      S.sail('חלק 2: מפרש בזרם'),
      S.elevator('חלק 3: מעלית מעל לבה', true),
    ],
    hints: [
      'שלושת החפצים של עולם 8: עוגן עמיד לרוח + מפרש גמיש + מעלית מבודדת!',
      'השתמשו בטיטניום, בד וטיטניום עם פסיק ו-"וגם".',
      'נסו: "צור עוגן עמיד לרוח מטיטניום, מפרש גמיש מבד וגם מעלית מבודדת מטיטניום".',
    ],
    lessonTitle: 'אדריכלי-העל של כל 8 העולמות!',
    lessonBody:
      'הישג שיא!! השלמתם את כל 96 השלבים ב-8 עולמות מלאים — כולל משבי רוח, נהרות לבה וזרמי מים. אתם אלופי הנדסת פרומפטים!',
    sampleGoodPrompt: 'צור עוגן עמיד לרוח מטיטניום, מפרש גמיש מבד וגם מעלית מבודדת מטיטניום',
  }),
];

export function getWorldForLevel(levelId: number): WorldConfig {
  const lvl = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
  return WORLDS.find((w) => w.id === lvl.worldId) ?? WORLDS[0];
}

export function getLevelsByWorld(worldId: WorldId): LevelConfig[] {
  return LEVELS.filter((l) => l.worldId === worldId);
}

const FEMININE_OBJECTS = new Set<PromptObject>([
  'weight',
  'wall',
  'boat',
  'trampoline',
  'umbrella',
  'rocket',
  'elevator',
]);

const FEM_TRAITS: Record<PromptTrait, string> = {
  short: 'קצרה',
  long: 'ארוכה',
  tall: 'גבוהה',
  heavy: 'כבדה',
  light: 'קלה',
  glowing: 'זוהרת',
  strong: 'חזקה',
  floating: 'צפה',
  bouncy: 'קופצנית',
  fireproof: 'עמידה לחום',
  wide: 'רחבה',
  magnetic: 'מגנטית',
  windproof: 'עמידה לרוח',
  insulated: 'מבודדת',
  flexible: 'גמישה',
};

export function assembleClauseWithoutVerb(
  object: PromptObject | null,
  material: PromptMaterial | null,
  trait: PromptTrait | null,
): string {
  const parts: string[] = [];
  if (object) {
    parts.push(OBJECT_LABELS[object]);
  }
  if (trait) {
    const isFeminine = object ? FEMININE_OBJECTS.has(object) : false;
    parts.push(isFeminine ? FEM_TRAITS[trait] : TRAIT_LABELS[trait]);
  }
  if (material) {
    parts.push(`מ${MATERIAL_LABELS[material]}`);
  }
  return parts.join(' ');
}

export function assembleBlockPrompt(
  object: PromptObject | null,
  material: PromptMaterial | null,
  trait: PromptTrait | null,
): string {
  const clause = assembleClauseWithoutVerb(object, material, trait);
  return clause ? `צור ${clause}` : '';
}

export function assembleMultiBlockPrompt(slots: BlockSlotSelection[]): string {
  const clauses = slots
    .map((slot) => assembleClauseWithoutVerb(slot.object, slot.material, slot.trait))
    .filter((c) => c.length > 0);
  if (clauses.length === 0) return '';
  if (clauses.length === 1) return `צור ${clauses[0]}`;
  if (clauses.length === 2) return `צור ${clauses[0]} וגם ${clauses[1]}`;
  return `צור ${clauses.slice(0, -1).join(', ')} וגם ${clauses[clauses.length - 1]}`;
}
