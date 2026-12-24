import { parseHebrewPrompt, splitHebrewClauses } from './hebrewParser';
import { LEVELS, MATERIAL_LABELS, OBJECT_LABELS, TRAIT_LABELS } from './levels';
import type {
  EvaluationResult,
  LevelConfig,
  LevelStepSpec,
  OutcomeKind,
  ParsedPrompt,
  PromptObject,
  StepEvaluationResult,
} from './types';

function checkPerfectPrecision(avgSpecificity: number, attemptCount: number): boolean {
  return avgSpecificity >= 2.8 && attemptCount <= 3;
}

const OBJECT_HINT_BY_TYPE: Record<PromptObject, string> = {
  bridge: 'כדי לחצות תהום צריך "גשר".',
  ladder: 'כדי לטפס על צוק צריך "סולם".',
  weight: 'כדי ללחוץ על כפתור ענק צריך "משקולת".',
  wall: 'כדי לחסום סלעים עפים צריך "חומה".',
  lantern: 'כדי להאיר אזור חשוך צריך "פנס".',
  boat: 'כדי לחצות נהר מים צריך "סירה".',
  trampoline: 'כדי לזנק מעל תהום או לבה צריך "טרמפולינה".',
  umbrella: 'כדי להתגונן ממטאורים או ברד מלמעלה צריך "מטרייה".',
  parachute: 'כדי לדאות ברכות מצוק גבוה צריך "מצנח".',
  magnet: 'כדי למשוך שער מתכת מרחוק צריך "מגנט".',
  shield: 'כדי להתגונן מלייזרים ואש מכל כיוון צריך "מגן אנרגיה".',
  rocket: 'כדי להמריא אל רציף חלל גבוה צריך "רקטה".',
  anchor: 'כדי להישאר יציבים ברוח חזקה או בזרם מים צריך "עוגן".',
  sail: 'כדי לנצל משב רוח ולשוט מעל נהר שוצף צריך "מפרש".',
  tent: 'כדי להתגונן מסופת רוח ומגשם אש צריך "אוהל".',
  elevator: 'כדי להתרומם מעל צוק או נהר לבה צריך "מעלית".',
};

function evaluateSingleStep(
  step: LevelStepSpec,
  stepIndex: number,
  parsed: ParsedPrompt,
  missing: boolean,
): StepEvaluationResult {
  const understoodTitle = missing
    ? `חסר: ${OBJECT_LABELS[step.requiredObject]}`
    : `${OBJECT_LABELS[parsed.object]} · ${MATERIAL_LABELS[parsed.material]} · ${TRAIT_LABELS[parsed.trait]}`;

  const makeRes = (
    passed: boolean,
    outcome: OutcomeKind,
    reaction: string,
    tip: string,
  ): StepEvaluationResult => ({
    stepIndex,
    stepLabel: step.label,
    requiredObject: step.requiredObject,
    passed,
    missing,
    outcome,
    parsed,
    understoodTitle,
    reaction,
    tip,
  });

  if (missing) {
    return makeRes(
      false,
      'fail_missing_step',
      `פרומפטי הגיע אל "${step.label}", אבל שכחתם לכלול ${OBJECT_LABELS[step.requiredObject]} בפרומפט הארוך!`,
      `הוסיפו לפרומפט גם ${OBJECT_LABELS[step.requiredObject]} (עם חומר ותכונה מתאימים) בעזרת "וגם" או לשוניות הבלוקים.`,
    );
  }

  // 1. Wrong object
  if (parsed.object !== step.requiredObject) {
    return makeRes(
      false,
      'fail_wrong_object',
      `ה-AI הדפיס ${OBJECT_LABELS[parsed.object]} במקום ${OBJECT_LABELS[step.requiredObject]} — זה לא עוזר ב"${step.label}"!`,
      parsed.guessedSummary[0] ?? OBJECT_HINT_BY_TYPE[step.requiredObject],
    );
  }

  // 2. Hilarious universal materials (Jelly / Paper / Ice)
  if (parsed.material === 'jelly') {
    return makeRes(
      false,
      'fail_jelly_bounce',
      `בוינג! ה${OBJECT_LABELS[parsed.object]} מג׳לי רועד כמו פודינג ורוד והקפיץ את פרומפטי לשמיים!`,
      parsed.guessedSummary[0] ?? 'ג׳לי רך וקופצני מדי — בחרו חומר אמיתי שמתאים למשימה!',
    );
  }

  const dyn = step.dynamicHazards ?? [];
  const hasWindGust = dyn.includes('wind_gust') || step.hazard === 'wind_storm';
  const hasLavaRiver =
    dyn.includes('lava_river') || step.hazard === 'lava' || step.hazard === 'lava_lift';
  const hasWaterRiver =
    dyn.includes('water_river') || step.hazard === 'water' || step.hazard === 'river_current';

  if (parsed.material === 'paper') {
    if (step.hazard === 'river_current') {
      return makeRes(
        false,
        'fail_swept_by_current',
        `בלופ! זרם המים השוצף ספג וקרע את ה${OBJECT_LABELS[parsed.object]} מנייר בשנייה!`,
        'בזרם מים חזק בחרו חומר עמיד וגמיש כמו בד או גומי!',
      );
    }
    if (step.hazard === 'wind_storm' || (hasWindGust && step.requiredObject !== 'parachute')) {
      return makeRes(
        false,
        'fail_blown_away',
        `וווווש! משב הרוח החזק העיף את ה${OBJECT_LABELS[parsed.object]} מנייר אל מעבר לאי!`,
        'מול סופת רוח בחרו חומר חזק/כבד (טיטניום, ברזל, אבן או בד עמיד) עם תכונה "עמיד לרוח"!',
      );
    }
    return makeRes(
      false,
      'fail_paper_collapse',
      `קראק! ה${OBJECT_LABELS[parsed.object]} מנייר התקפל לאוריגמי והתעופף ברוח!`,
      parsed.guessedSummary[0] ?? 'נייר נקרע ומתקפל בקלות — בחרו חומר עמיד ומתאים יותר!',
    );
  }

  if (parsed.material === 'ice') {
    if (step.hazard === 'lava_lift') {
      return makeRes(
        false,
        'fail_lava_melt',
        `טססס! חום נהר הלבה המס את ה${OBJECT_LABELS[parsed.object]} מקרח מיד לשלולית!`,
        'מעל נהר לבה חייבים חומר מבודד וחזק: טיטניום, ברזל, אבן או קריסטל!',
      );
    }
    if (
      step.hazard === 'dark' ||
      step.hazard === 'lava' ||
      step.hazard === 'meteors' ||
      step.hazard === 'laser' ||
      step.hazard === 'space_launch'
    ) {
      return makeRes(
        false,
        'fail_ice_melt',
        `שלוק! ה${OBJECT_LABELS[parsed.object]} מקרח נמס מיד לשלולית מים מהחום!`,
        'ליד חום, אש או תאורה חמה — קרח נמס! בחרו חומר יציב כמו ברזל, אבן או קריסטל.',
      );
    }
    if (step.hazard === 'boulder') {
      return makeRes(
        false,
        'fail_shatter',
        "קראנץ'! הסלע מהתותח ניפץ את חומת הקרח לאלף פתיתי שלג!",
        'נגד סלעים צריך חומר קשיח שלא מתנפץ — כמו אבן, ברזל או קריסטל!',
      );
    }
    return makeRes(
      false,
      'fail_ice_slip',
      `ווייי! ה${OBJECT_LABELS[parsed.object]} מקרח חלקלק מדי — פרומפטי עשה החלקה מפוארת למטה!`,
      'קרח חלקלק מדי! בחרו חומר יציב שמתאים למשימה.',
    );
  }

  // 3. Specific material mismatches per object / dynamic environmental hazard
  if (!step.validMaterials.includes(parsed.material)) {
    const matName = MATERIAL_LABELS[parsed.material];
    // Dynamic lava river melting check takes dramatic priority (except rocket ignition fail_burn)
    if (
      hasLavaRiver &&
      step.hazard !== 'space_launch' &&
      (parsed.material === 'wood' || parsed.material === 'fabric' || parsed.material === 'rubber')
    ) {
      return makeRes(
        false,
        'fail_lava_melt',
        `טססס! גל החום של נהר הלבה המס את ה${OBJECT_LABELS[parsed.object]} מ${matName} מיד!`,
        'מעל נהר לבה חייבים חומר עמיד לחום: טיטניום, ברזל, אבן או קריסטל!',
      );
    }

    // Dynamic wind gust blowing away light/unsuited builds
    if (
      hasWindGust &&
      step.requiredObject !== 'parachute' &&
      step.requiredObject !== 'sail' &&
      (parsed.material === 'fabric' || parsed.material === 'wood')
    ) {
      return makeRes(
        false,
        'fail_blown_away',
        `וווווש! משב הרוח החזק תפס את ה${OBJECT_LABELS[parsed.object]} מ${matName} והעיף אותו הצידה!`,
        'מול סופת רוח בחרו חומר כבד/עמיד (טיטניום, ברזל, אבן או זכוכית מחוסמת) עם תכונה "עמיד לרוח" או "כבד"!',
      );
    }

    // Dynamic water river sweeping away or sinking unsuited builds
    if (
      hasWaterRiver &&
      step.requiredObject !== 'anchor' &&
      (parsed.material === 'iron' || parsed.material === 'stone' || parsed.material === 'titanium')
    ) {
      return makeRes(
        false,
        'fail_swept_by_current',
        `בלופ! זרם המים החזק הכריע את ה${OBJECT_LABELS[parsed.object]} הכבד מ${matName} וסחף אותו למצולות!`,
        'לזרם מים חזק בחרו חומר צף (עץ או גומי) או שלבו "מפרש"/"עוגן"!',
      );
    }

    switch (step.requiredObject) {
      case 'boat':
        return makeRes(
          false,
          'fail_swept_by_current',
          `בלופ בלופ! סירה מ${matName} לא מתאימה לזרם המים ושקעה לקרקעית!`,
          'למים צריך חומר שצף בקלות — בנו סירה מעץ או מגומי!',
        );
      case 'anchor':
        return makeRes(
          false,
          hasWindGust ? 'fail_blown_away' : 'fail_swept_by_current',
          `פלופ! עוגן מ${matName} קל מדי — הרוח והזרם סחפו אותו בשנייה!`,
          'לעוגן יציב בחרו טיטניום, ברזל או אבן יחד עם "כבד" או "עמיד לרוח"!',
        );
      case 'sail':
        return makeRes(
          false,
          hasWindGust ? 'fail_blown_away' : 'fail_swept_by_current',
          `פאף! מפרש מ${matName} קשיח או כבד מדי — הוא לא תופס את משב הרוח!`,
          'למפרש מצוין בחרו בד או גומי יחד עם "גמיש", "רחב" או "צף"!',
        );
      case 'tent':
        return makeRes(
          false,
          hasLavaRiver ? 'fail_lava_melt' : 'fail_blown_away',
          `קראק! אוהל מ${matName} לא עמד בעומס הסופה וקרס הצידה!`,
          'בנו אוהל מבודד ועמיד מטיטניום, זכוכית מחוסמת, ברזל או בד חזק!',
        );
      case 'elevator':
        return makeRes(
          false,
          hasLavaRiver ? 'fail_lava_melt' : 'fail_weak_wall',
          `חררק! מעלית מ${matName} לא עומדת בחום ובמשקל — היא נתקעה!`,
          'למעלית בטוחה בחרו טיטניום, ברזל, אבן או זכוכית מחוסמת עם "חזק" או "מבודד"!',
        );
      case 'parachute':
        return makeRes(
          false,
          'fail_heavy_parachute',
          `פלופ! מצנח מ${matName} כבד וקשיח מדי — הוא לא נפתח באוויר!`,
          'מצנח חייב להיות קל וגמיש — בחרו חומר "בד" עם תכונה "רחב", "קל" או "גמיש"!',
        );
      case 'magnet':
        return makeRes(
          false,
          'fail_no_magnet',
          `מגנט מ${matName} לא מוליך כוח מגנטי — השער אפילו לא רעד!`,
          'למגנט אמיתי צריך ברזל, טיטניום או קריסטל יחד עם "מגנטי" או "חזק"!',
        );
      case 'shield':
        return makeRes(
          false,
          'fail_shield_break',
          `זאפ! מגן מ${matName} לא הצליח להחזיק שדה אנרגיה ונסדק!`,
          'למגן אנרגיה צריך קריסטל, טיטניום, ברזל או זכוכית מחוסמת!',
        );
      case 'rocket':
        if (parsed.material === 'wood' || parsed.material === 'fabric' || parsed.material === 'rubber') {
          return makeRes(
            false,
            'fail_burn',
            `פוף! רקטה מ${matName} התחממה מהמנוע והעלתה ענן עשן מצחיק!`,
            'לרקטת חלל צריך חומר עמיד וחזק כמו טיטניום, ברזל או קריסטל!',
          );
        }
        return makeRes(
          false,
          'fail_no_flight',
          `רקטה מ${matName} כבדה ולא מתאימה לשיגור חלל — היא בקושי זזה!`,
          'בנו רקטה חזקה מברזל, מטיטניום או מקריסטל!',
        );
      case 'trampoline':
        return makeRes(
          false,
          'fail_no_bounce',
          `דונק! טרמפולינה מ${matName} לא קפיצית מספיק — פרומפטי לא זז סנטימטר!`,
          'לטרמפולינה קופצנית בחרו גומי, ברזל, עץ או קריסטל עם "קופצני" או "גמיש"!',
        );
      case 'umbrella':
        if (step.hazard === 'meteors' && (parsed.material === 'wood' || parsed.material === 'fabric')) {
          return makeRes(
            false,
            'fail_burn',
            `אוי! מטרייה מ${matName} התחממה מגיצי המטאורים והעלתה עשן מצחיק!`,
            'נגד גשם מטאורים צריך מטרייה עמידה לחום מברזל, טיטניום, אבן או קריסטל!',
          );
        }
        return makeRes(
          false,
          'fail_wind_flip',
          `ווווש! הרוח הפכה את המטרייה מ${matName} כלפי מעלה!`,
          'בחרו חומר יציב (ברזל, טיטניום, אבן או קריסטל) עם "חזק" או "עמיד לרוח"!',
        );
      case 'bridge':
        if (hasLavaRiver) {
          return makeRes(
            false,
            'fail_lava_melt',
            `אוי! גשר מ${matName} לא עמיד לחום הלבה והתחיל להנמס!`,
            'מעל נהר לבה צריך גשר חסין אש מטיטניום, ברזל או אבן!',
          );
        }
        return makeRes(
          false,
          'fail_paper_collapse',
          `גשר מ${matName} רך מדי לתהום הזו — פרומפטי שקע ישר למטה!`,
          'לגשר יציב בחרו עץ, אבן, ברזל, טיטניום או קריסטל!',
        );
      case 'weight':
        return makeRes(
          false,
          'fail_too_light',
          `משקולת מ${matName} קלה מדי ללחצן הענק הזה!`,
          'בחרו חומר כבד במיוחד (ברזל, טיטניום או אבן) עם התכונה "כבד"!',
        );
      case 'wall':
        return makeRes(
          false,
          'fail_weak_wall',
          `הסלע הכבד שבר את חומת ה${matName}!`,
          'לעצירת סלעים צריך חומה מאבן, ברזל, טיטניום או זכוכית מחוסמת!',
        );
      default:
        return makeRes(
          false,
          'fail_weak_wall',
          `${OBJECT_LABELS[parsed.object]} מ${matName} לא מתאים למשימה הזו!`,
          'חשבו איזה חומר במציאות עמיד ומתאים למשימה הזו.',
        );
    }
  }

  // 4. Trait check
  const hasValidTrait = parsed.allTraits.some((t) => step.validTraits.includes(t));
  if (!hasValidTrait) {
    switch (step.requiredObject) {
      case 'lantern':
        return makeRes(
          false,
          'fail_no_light',
          'ה-AI בנה פנס מעולה — אבל שכחתם לבקש שיהיה "זוהר"! הוא הגיע כבוי לגמרי!',
          'הוסיפו את התכונה "זוהר" כדי להדליק את הפנס!',
        );
      case 'weight':
        return makeRes(
          false,
          'fail_too_light',
          'ה-AI יצר משקולת קטנטנה או קלה שלא מצליחה ללחוץ על הלחצן הענק!',
          'הוסיפו את התכונה "כבד" (או "חזק") למשקולת!',
        );
      case 'wall':
        return makeRes(
          false,
          'fail_weak_wall',
          'ה-AI בנה חומה נמוכה מדי — הסלעים פשוט קופצים מעליה!',
          'הוסיפו "חזק", "גבוה" או "כבד" כדי לבנות חומת מבצר!',
        );
      case 'boat':
        return makeRes(
          false,
          'fail_sink',
          'הסירה לא הייתה מותאמת למים (כבדה או קטנה מדי) והתמלאה מים!',
          'הוסיפו "צף" (או "חזק" / "ארוך") לסירת העץ!',
        );
      case 'trampoline':
        return makeRes(
          false,
          'fail_no_bounce',
          'דונק! הטרמפולינה לא הייתה קופצנית מספיק — פרומפטי קפץ במקום!',
          'הוסיפו את התכונה "קופצני" (או "עמיד לחום" / "חזק")!',
        );
      case 'umbrella':
        return makeRes(
          false,
          'fail_wind_flip',
          'ווווש! הרוח הסוערת הפכה את המטרייה הקטנה כלפי מעלה!',
          'הוסיפו "עמיד לחום", "חזק" או "רחב" כדי שהמטרייה תחזיק מעמד!',
        );
      case 'parachute':
        return makeRes(
          false,
          'fail_heavy_parachute',
          'המצנח יצא קטן או כבד מדי — הוא לא תפס מספיק רוח לדאייה!',
          'הוסיפו את התכונה "רחב", "קל" או "צף" למצנח הבד!',
        );
      case 'magnet':
        return makeRes(
          false,
          'fail_no_magnet',
          'המגנט יצא חלש וכבוי — שער המתכת בכלל לא זז!',
          'הוסיפו את התכונה "מגנטי" (או "חזק") כדי להפעיל את המשיכה!',
        );
      case 'shield':
        return makeRes(
          false,
          'fail_shield_break',
          'מגן האנרגיה היה חלש מדי ונסדק ברגע הפגיעה!',
          'הוסיפו "זוהר", "חזק", "עמיד לחום" או "רחב" כדי לטעון את המגן!',
        );
      case 'rocket':
        return makeRes(
          false,
          'fail_no_flight',
          'פפפט! הרקטה רעדה על כן השיגור אבל לא היה לה מספיק כוח להמריא!',
          'הוסיפו "חזק", "עמיד לחום", "גבוה" או "זוהר" לרקטה!',
        );
      case 'anchor':
        return makeRes(
          false,
          hasWindGust ? 'fail_blown_away' : 'fail_swept_by_current',
          'העוגן לא היה כבד או עמיד לרוח — משב הסופה הזיז אותו בקלות!',
          'הוסיפו "עמיד לרוח", "כבד" או "חזק" לעוגן!',
        );
      case 'sail':
        return makeRes(
          false,
          hasWindGust ? 'fail_blown_away' : 'fail_swept_by_current',
          'המפרש לא היה גמיש או רחב מספיק — הרוח עברה מעליו בלי לדחוף קדימה!',
          'הוסיפו "גמיש", "רחב", "צף" או "קל" למפרש!',
        );
      case 'tent':
        return makeRes(
          false,
          hasLavaRiver ? 'fail_lava_melt' : 'fail_blown_away',
          'האוהל לא היה מבודד או עמיד לרוח — הסערה דחפה אותו הצידה!',
          'הוסיפו "עמיד לרוח", "מבודד", "עמיד לחום" או "חזק" לאוהל!',
        );
      case 'elevator':
        return makeRes(
          false,
          hasLavaRiver ? 'fail_lava_melt' : 'fail_too_short',
          'המעלית לא הוגדרה עם הגנה מתאימה או גובה מספיק כדי להגיע לרציף!',
          'הוסיפו "מבודד", "עמיד לחום", "גבוה" או "חזק" למעלית!',
        );
      case 'bridge':
        return makeRes(
          false,
          hasWindGust ? 'fail_blown_away' : hasLavaRiver ? 'fail_lava_melt' : 'fail_too_short',
          hasWindGust
            ? 'ווווש! הגשר לא היה עמיד לרוח והתנדנד הצידה!'
            : 'אוי! הגשר יצא קצרצר מדי ונגמר באמצע התהום!',
          hasWindGust
            ? 'הוסיפו "עמיד לרוח", "ארוך" או "חזק" כדי שהגשר לא יזוז!'
            : 'ציינו במפורש "ארוך" (או "חזק") כדי שהגשר יגיע עד האי השני!',
        );
      case 'ladder':
      default:
        return makeRes(
          false,
          'fail_too_short',
          'אוי! הסולם יצא ננסי וקצר מדי — פרומפטי הגיע רק לחצי הצוק!',
          'ציינו במפורש "גבוה" (או "ארוך") כדי שהסולם יגיע לראש הצוק!',
        );
    }
  }

  // 5. Step passed!
  return makeRes(
    true,
    'success',
    `מעולה! ${OBJECT_LABELS[parsed.object]} ${TRAIT_LABELS[parsed.trait]} מ${MATERIAL_LABELS[parsed.material]} עבד מושלם!`,
    '',
  );
}

export function evaluatePromptForLevel(
  levelId: number,
  rawText: string,
  attemptCount = 1,
): EvaluationResult {
  const level: LevelConfig = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];

  // Single-step level path
  if (level.steps.length === 1) {
    const step = level.steps[0];
    const parsed = parseHebrewPrompt(rawText, level.id, step.validTraits, step.requiredObject);
    const sr = evaluateSingleStep(step, 0, parsed, false);

    const isPerfectPrecision = sr.passed && checkPerfectPrecision(parsed.specificityScore, attemptCount);
    return {
      levelId: level.id,
      passed: sr.passed,
      outcome: sr.outcome,
      stars: sr.passed ? 1 : 0,
      isPerfectPrecision,
      aiUnderstoodTitle: sr.understoodTitle,
      aiReaction: sr.passed ? getVictoryHeadline(level) : sr.reaction,
      educationalTip: sr.passed ? level.lessonBody : sr.tip,
      parsed,
      stepResults: [sr],
      failedStepIndex: sr.passed ? -1 : 0,
    };
  }

  // Multi-step compound prompt path (×2 or ×3!) — order-free matching!
  const clauses = splitHebrewClauses(rawText);
  const parsedClauses = clauses.map((cl) => ({
    clause: cl,
    parsed: parseHebrewPrompt(cl, level.id),
    used: false,
  }));

  const assigned: (ParsedPrompt | null)[] = level.steps.map(() => null);

  // Pass 1: exact object match (order-independent!)
  level.steps.forEach((step, idx) => {
    const match = parsedClauses.find(
      (pc) => !pc.used && pc.parsed.specifiedObject && pc.parsed.object === step.requiredObject,
    );
    if (match) {
      match.used = true;
      // Re-parse with this step's preferred traits & expected object so multi-trait phrases pick the best valid trait!
      assigned[idx] = parseHebrewPrompt(
        match.clause,
        level.id,
        step.validTraits,
        step.requiredObject,
      );
    }
  });

  // Pass 2: assign any remaining unused clause to first unassigned step
  level.steps.forEach((step, idx) => {
    if (assigned[idx]) return;
    const unused = parsedClauses.find((pc) => !pc.used);
    if (unused) {
      unused.used = true;
      assigned[idx] = parseHebrewPrompt(
        unused.clause,
        level.id,
        step.validTraits,
        step.requiredObject,
      );
    }
  });

  // Evaluate every step
  const stepResults: StepEvaluationResult[] = level.steps.map((step, idx) => {
    const assignedParsed = assigned[idx];
    if (!assignedParsed) {
      const dummy = parseHebrewPrompt('', level.id, step.validTraits, step.requiredObject);
      return evaluateSingleStep(step, idx, dummy, true);
    }
    return evaluateSingleStep(step, idx, assignedParsed, false);
  });

  const failedStepIndex = stepResults.findIndex((sr) => !sr.passed);
  const allPassed = failedStepIndex === -1;

  const avgSpec =
    stepResults.reduce((acc, sr) => acc + (sr.missing ? 0 : sr.parsed.specificityScore), 0) /
    stepResults.length;
  const roundedSpec = Math.round(avgSpec);

  const primaryParsed: ParsedPrompt = {
    ...(allPassed ? stepResults[0].parsed : stepResults[failedStepIndex].parsed),
    rawText,
    specificityScore: roundedSpec,
  };

  const understoodSummary = stepResults
    .map((sr, i) => `חלק ${i + 1}: ${sr.understoodTitle}`)
    .join('  |  ');

  if (allPassed) {
    return {
      levelId: level.id,
      passed: true,
      outcome: 'success',
      stars: 1,
      isPerfectPrecision: checkPerfectPrecision(avgSpec, attemptCount),
      aiUnderstoodTitle: understoodSummary,
      aiReaction: getVictoryHeadline(level),
      educationalTip: level.lessonBody,
      parsed: primaryParsed,
      stepResults,
      failedStepIndex: -1,
    };
  }

  const failing = stepResults[failedStepIndex];
  const passedCount = stepResults.filter((s) => s.passed).length;
  const partialPrefix =
    passedCount > 0 ? `חלק מהפרומפט עבד נהדר (${passedCount}/${stepResults.length})! אבל ` : '';

  return {
    levelId: level.id,
    passed: false,
    outcome: failing.outcome,
    stars: 0,
    isPerfectPrecision: false,
    aiUnderstoodTitle: understoodSummary,
    aiReaction: `${partialPrefix}${failing.reaction}`,
    educationalTip: failing.tip,
    parsed: primaryParsed,
    stepResults,
    failedStepIndex,
  };
}

function getVictoryHeadline(level: LevelConfig): string {
  if (level.steps.length === 3) {
    return `וואו!! הפרומפט המשולש עבד ב-100% — פרומפטי עבר את כל 3 המכשולים של "${level.title}"!`;
  }
  if (level.steps.length === 2) {
    return `מדהים! הפרומפט הארוך שלכם חיבר את שני החפצים בצורה מושלמת!`;
  }
  return `כל הכבוד! ה-${OBJECT_LABELS[level.requiredObject]} עבד בדיוק כמו שביקשתם ופרומפטי הגיע לכוכב!`;
}
