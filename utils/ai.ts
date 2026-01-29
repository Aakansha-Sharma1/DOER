// Offline local AI utilities: spell correction and concern classification

type Priority = 'High' | 'Medium' | 'Low';

const TYPOS: Record<string, string> = {
  teh: 'the',
  recieve: 'receive',
  bulling: 'bullying',
  bullyy: 'bullying',
  bullyingg: 'bullying',
  dont: "don't",
  wont: "won't",
  occured: 'occurred',
  seperate: 'separate',
  techer: 'teacher',
  adress: 'address',
  wierd: 'weird',
  violance: 'violence',
  violant: 'violent',
  harrass: 'harass',
  harrassment: 'harassment',
  harrasment: 'harassment',
  discipine: 'discipline',
  threatend: 'threatened',
  wepon: 'weapon',
  knif: 'knife',
  injuri: 'injury',
  unsfae: 'unsafe',
  emergncy: 'emergency',
  misbehaviour: 'misbehavior',
  behavour: 'behavior',
  infrastucture: 'infrastructure',
};

const GROUPS = {
  SafetyMedical: [
    'unsafe','safety','bully','bullying','fight','weapon','knife','gun','injury','injured','bleeding',
    'threat','threaten','assault','abuse','panic','faint','emergency','security','breach','trauma','anxiety','distress',
    'unauthorized persons','blind spots','open gates'
  ],
  Behavioral: [
    'misconduct','rude','shouting','disrespect','outburst','quarrel','distracted','disruption','misbehavior','tone','repeat behavior','performance misconduct'
  ],
  Communication: [
    'miscommunication','disconnect','unclear','no response','delayed response','no follow up','unresponsive','missed updates','unclear instructions'
  ],
  Infrastructure: [
    'exposed wiring','broken furniture','classroom damage','fire alarm','malfunction','structural hazard','locked exits','severe damage'
  ],
  Academics: [
    'homework','grade','syllabus','exam','assignment','doubt','workload','performance','marks','emotional breakdown','non-response to submission','creative suggestion','teaching style'
  ],
  Transport: [
    'bus','route','late','skipped','delays','transport reliability','driver','stop','changes without notice','long wait times'
  ],
  Hygiene: [
    'unclean','dirty','washrooms','littered','pest','poor food','hygiene','meals','allergies','inappropriate meals'
  ],
} as const;

const WEIGHTS: Record<string, number> = {
  // High sensitivity
  unsafe: 12, safety: 10, bully: 12, bullying: 14, fight: 12, weapon: 16, knife: 16, gun: 18,
  injury: 12, injured: 12, bleeding: 14, threat: 12, threaten: 12, assault: 14, abuse: 14, panic: 12, faint: 12, emergency: 16, security: 10, breach: 12,
  trauma: 12, anxiety: 10, distress: 10, 'unauthorized persons': 14, 'blind spots': 12, 'open gates': 12,
  // Medium
  misconduct: 8, rude: 6, shouting: 8, disrespect: 7, outburst: 7, quarrel: 7, distracted: 6, disruption: 8, misbehavior: 8, tone: 5,
  'repeat behavior': 7, 'performance misconduct': 8,
  miscommunication: 8, disconnect: 6, unclear: 6, 'no response': 8, 'delayed response': 7, 'no follow up': 7, unresponsive: 7, 'missed updates': 6, 'unclear instructions': 6,
  // Infrastructure
  'exposed wiring': 12, 'broken furniture': 8, 'classroom damage': 8, 'fire alarm': 12, malfunction: 8, 'structural hazard': 12, 'locked exits': 12, 'severe damage': 10,
  // Academics
  homework: 5, grade: 6, syllabus: 5, exam: 6, assignment: 5, doubt: 5, workload: 6, performance: 6, marks: 6, 'emotional breakdown': 10, 'non-response to submission': 7, 'creative suggestion': 4, 'teaching style': 4,
  // Transport
  bus: 5, route: 5, late: 5, skipped: 8, delays: 6, 'transport reliability': 6, driver: 5, stop: 4, 'changes without notice': 6, 'long wait times': 6,
  // Hygiene/Nutrition
  unclean: 6, dirty: 5, washrooms: 6, littered: 5, pest: 6, 'poor food': 6, hygiene: 6, meals: 5, allergies: 6, 'inappropriate meals': 6
};

function norm(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function editDistance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[a.length][b.length];
}

function preserveCase(src: string, repl: string) {
  if (!src) return repl;
  if (src.toUpperCase() === src) return repl.toUpperCase();
  if (src[0] === src[0].toUpperCase()) return repl[0].toUpperCase() + repl.slice(1);
  return repl;
}

export function correctText(text: string): string {
  const pass = (t: string) =>
    t.replace(/\b([A-Za-z]+)\b/g, (m) => {
      const lower = m.toLowerCase();
      if (TYPOS[lower]) return preserveCase(m, TYPOS[lower]);
      // Fuzzy fix for key terms
      for (const k of Object.keys(WEIGHTS)) {
        if (editDistance(lower, k) <= 1) return preserveCase(m, k);
      }
      return m;
    });
  let out = text;
  for (let i = 0; i < 2; i++) {
    const next = pass(out);
    if (next === out) break;
    out = next;
  }
  return out;
}

export function classify(text: string): {
  priority: Priority;
  category: string;
  keywords: string[];
  confidence: number;
} {
  const cleaned = norm(text);
  if (!cleaned) return { priority: 'Low', category: 'General Inquiry', keywords: [], confidence: 60 };
  const tokens = cleaned.split(' ');

  const found: Record<string, number> = {};
  const add = (key: string, w: number) => {
    found[key] = (found[key] || 0) + w;
  };

  // Match single-word and phrase weights
  const phraseKeys = Object.keys(WEIGHTS).filter((k) => k.includes(' '));
  const textStr = ` ${cleaned} `;
  for (const pk of phraseKeys) {
    if (textStr.includes(` ${pk} `)) add(pk, WEIGHTS[pk]);
  }
  for (const t of tokens) {
    for (const k of Object.keys(WEIGHTS)) {
      if (!k.includes(' ')) {
        if (t === k || editDistance(t, k) <= 1) add(k, WEIGHTS[k]);
      }
    }
  }

  let score = Object.values(found).reduce((a, b) => a + b, 0);
  let category = 'General Inquiry';
  let bestCategoryScore = 0;
  for (const [cat, words] of Object.entries(GROUPS)) {
    const catScore = words.reduce((acc, w) => acc + (found[w] || 0), 0);
    // Category context boosting for Safety/Medical
    const boosted = cat === 'SafetyMedical' ? catScore + 4 : catScore;
    if (boosted > bestCategoryScore) {
      bestCategoryScore = boosted;
      category = cat === 'SafetyMedical' ? 'Safety/Medical'
               : cat === 'Behavioral' ? 'Behavioral'
               : cat === 'Communication' ? 'Communication'
               : cat === 'Infrastructure' ? 'Infrastructure'
               : cat === 'Academics' ? 'Academics'
               : cat === 'Transport' ? 'Transport'
               : cat === 'Hygiene' ? 'Hygiene'
               : 'General Inquiry';
    }
  }

  // Priority thresholds
  let priority: Priority = 'Low';
  if (score >= 20 || bestCategoryScore >= 14) priority = 'High';
  else if (score >= 8 || bestCategoryScore >= 8) priority = 'Medium';

  const keywords = Object.keys(found)
    .sort((a, b) => (found[b] || 0) - (found[a] || 0))
    .slice(0, 6);

  const confidenceBase = Math.min(100, 60 + Math.min(40, score));
  const confidence = Math.max(50, Math.round(confidenceBase));

  return { priority, category, keywords, confidence };
}
