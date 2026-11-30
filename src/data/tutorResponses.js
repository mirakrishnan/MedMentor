/* ============================================
   AI Tutor — offline response bank

   Answers are matched on the medical *topic* in
   the question first, then shaped by the intent
   (explain / quiz me / mnemonic / simplify).
   Previously any question containing "explain"
   returned a fixed answer about the kidneys.

   Swap `getTutorResponse` for a real LLM call to
   go live; the signature is already async-shaped.
   ============================================ */

/** Topic knowledge, keyed by the terms a student would actually type. */
export const TOPICS = [
  {
    id: 'heart',
    match: ['heart', 'cardiac', 'myocard', 'ventricle', 'atria', 'atrium', 'valve', 'ecg', 'ekg'],
    title: 'the heart',
    explain:
      'The heart is a four-chambered muscular pump. The two atria receive blood and the two ventricles eject it. The right side sends deoxygenated blood to the lungs; the left side drives oxygenated blood around the body, which is why its wall is roughly three times thicker.',
    detail:
      'One cardiac cycle is systole (contraction) followed by diastole (relaxation). Cardiac output = stroke volume × heart rate, around 5 L/min at rest. Preload is end-diastolic stretch, afterload is the pressure the ventricle must overcome to eject.',
    mnemonic:
      '**"Try Pulling My Aorta"** — Tricuspid → Pulmonary → Mitral → Aortic, the order blood meets the valves.',
    quiz: 'Which valve separates the left atrium from the left ventricle, and how many leaflets does it have?',
    pearl:
      'At rest diastole lasts longer than systole — which matters because the coronary arteries fill during diastole. That is why a fast heart rate can worsen ischaemia.',
  },
  {
    id: 'mi',
    match: ['heart attack', 'myocardial infarction', 'mi ', 'stemi', 'nstemi', 'acs', 'acute coronary', 'angina', 'ischaemi', 'ischemi', 'troponin'],
    title: 'myocardial infarction',
    explain:
      'A heart attack is myocardial infarction: a coronary artery is occluded, the muscle it supplies loses its blood supply, and those myocytes die. The usual mechanism is rupture of an atherosclerotic plaque, which exposes thrombogenic material and triggers a clot that blocks the vessel.',
    detail:
      'Unstable angina, NSTEMI and STEMI sit on one spectrum. Unstable angina is ischaemia without necrosis, so troponin is normal. NSTEMI has raised troponin with partial occlusion. STEMI is full-thickness ischaemia from complete occlusion, with ST elevation on ECG, and it is the one that goes straight for reperfusion — primary PCI within 90 minutes where available.',
    mnemonic:
      'Territory from the ECG leads — **"I See All Leads"**: **I**nferior = II, III, aVF (right coronary); **S**eptal = V1-V2; **A**nterior = V3-V4 (LAD); **L**ateral = I, aVL, V5-V6 (circumflex).',
    quiz: 'A patient has ST elevation in II, III and aVF. Which coronary artery is most likely occluded, and why should you be cautious with nitrates here?',
    pearl:
      'Troponin rises around 3-4 hours after onset, so a single early negative troponin does not exclude infarction — you need serial measurements. And in inferior MI, suspect right ventricular involvement: those patients are preload-dependent, so nitrates can drop their blood pressure sharply.',
  },
  {
    id: 'renal',
    match: ['kidney', 'renal', 'nephron', 'urine', 'glomerul', 'gfr', 'bladder', 'ureter', 'diuretic'],
    title: 'the kidneys',
    explain:
      'The kidneys maintain homeostasis by filtering blood. The nephron is the functional unit: the glomerulus filters, the proximal tubule reabsorbs about 65% of filtered sodium and all the glucose, the loop of Henle builds the medullary gradient, and the collecting duct does the final ADH-dependent water handling.',
    detail:
      'Normal GFR is roughly 125 mL/min — about 180 L filtered per day, of which over 99% is reabsorbed. Clearance = (urine concentration × urine flow) / plasma concentration.',
    mnemonic:
      'Renal hilum structures front to back: **"VAU"** — Vein, Artery, Ureter.',
    quiz: 'Loop diuretics such as furosemide act on which transporter, and in which nephron segment?',
    pearl:
      'Creatinine is secreted a little by the proximal tubule, so measured creatinine clearance runs slightly above true GFR.',
  },
  {
    id: 'respiratory',
    match: ['lung', 'respirat', 'alveol', 'breath', 'oxygen', 'bronch', 'pleura', 'trachea', 'asthma'],
    title: 'the respiratory system',
    explain:
      'Air travels trachea → bronchi → bronchioles → alveoli, where gas exchange happens across a membrane one cell thick. Type I pneumocytes cover most of the surface; type II cells make surfactant, which lowers surface tension and stops alveoli collapsing.',
    detail:
      'Inspiration is active: the diaphragm contracts and descends, thoracic volume rises, intrapleural pressure falls, and air flows in. Quiet expiration is passive elastic recoil.',
    mnemonic:
      'Aspirated material goes **right** — the right main bronchus is wider, shorter and more vertical.',
    quiz: 'Why does neonatal respiratory distress syndrome occur in premature infants?',
    pearl:
      'Only the parietal pleura carries pain fibres, which is why pleuritic pain is sharply localised while lung parenchyma itself is painless.',
  },
  {
    id: 'neuro',
    match: ['brain', 'neuro', 'nerve', 'neuron', 'synap', 'cranial', 'spinal', 'action potential', 'cerebell'],
    title: 'the nervous system',
    explain:
      'The nervous system splits into the CNS (brain and spinal cord) and the PNS (everything else). Afferent fibres carry sensation inward, efferent fibres carry commands outward, and the efferent side divides into somatic (voluntary, skeletal muscle) and autonomic (involuntary).',
    detail:
      'A neuron rests near −70 mV. At threshold, voltage-gated sodium channels open and the membrane shoots toward +30 mV; those channels then inactivate while potassium channels open to repolarise it.',
    mnemonic:
      '**SAME** — Sensory = Afferent, Motor = Efferent. For the cranial nerves: "Some Say Marry Money But My Brother Says Big Brains Matter Most."',
    quiz: 'A patient has spastic paralysis, hyperreflexia and an upgoing plantar. Upper or lower motor neuron lesion?',
    pearl:
      'Cerebellar signs are ipsilateral, because the cerebellar output pathways cross twice.',
  },
  {
    id: 'pharm',
    match: ['drug', 'pharma', 'antibiotic', 'dose', 'receptor', 'agonist', 'antagonist', 'beta-block', 'penicillin', 'half-life'],
    title: 'pharmacology',
    explain:
      'Pharmacokinetics is what the body does to the drug — absorption, distribution, metabolism, excretion. Pharmacodynamics is what the drug does to the body: receptor binding and the resulting dose–response relationship.',
    detail:
      'Potency is the dose needed for an effect (EC50, read off the x-axis). Efficacy is the maximum achievable effect (Emax, the y-axis). A competitive antagonist shifts the curve right but leaves Emax intact; a non-competitive one lowers Emax.',
    mnemonic:
      'ACE inhibitor effects — **CAPTOPRIL**: Cough, Angioedema, Proteinuria, Taste change, hypOtension, Pregnancy contraindication, Rash, Increased renin, Lowered potassium excretion.',
    quiz: 'Name four narrow-therapeutic-index drugs that need plasma level monitoring.',
    pearl:
      'It takes four to five half-lives to reach steady state — and the same again to wash out.',
  },
  {
    id: 'biochem',
    match: ['enzyme', 'glycoly', 'krebs', 'atp', 'metabol', 'dna', 'rna', 'protein', 'kinetic', 'michaelis'],
    title: 'biochemistry',
    explain:
      'Glycolysis converts one glucose into two pyruvate in the cytosol, netting 2 ATP and 2 NADH. Phosphofructokinase-1 is the rate-limiting step — activated by AMP, inhibited by ATP and citrate.',
    detail:
      'Km is the substrate concentration at half maximal velocity, so a low Km means high affinity. A competitive inhibitor raises apparent Km but leaves Vmax unchanged.',
    mnemonic:
      'Every nucleic acid polymerase synthesises **5′ to 3′**, reading the template 3′ to 5′. No exceptions.',
    quiz: 'Why can even-chain fatty acids not be converted into glucose?',
    pearl:
      'Thiamine (B1) deficiency stalls pyruvate dehydrogenase — the link between glycolysis and the citric acid cycle.',
  },
  {
    id: 'micro',
    match: ['bacteri', 'virus', 'viral', 'infect', 'immun', 'antibody', 'gram', 'fungal', 'pathogen', 'vaccine'],
    title: 'microbiology and immunology',
    explain:
      'Gram-positive organisms hold crystal violet in a thick peptidoglycan wall and look purple; Gram-negative ones have a thin wall plus an outer membrane and counterstain pink. That outer membrane also carries endotoxin.',
    detail:
      'Innate immunity is immediate and non-specific. Adaptive immunity is specific and remembers: B cells make antibody, CD4 T cells read MHC class II, CD8 T cells read MHC class I.',
    mnemonic:
      'Rule of eight — MHC **I × CD8 = 8**, MHC **II × CD4 = 8**.',
    quiz: 'A high IgM with low IgG against a pathogen suggests what about the timing of infection?',
    pearl:
      'Deficiency of complement C5–C9 predisposes specifically to recurrent Neisseria infection.',
  },
  {
    id: 'pathology',
    match: ['patholog', 'inflamm', 'necrosis', 'apopto', 'tumor', 'tumour', 'cancer', 'neoplas', 'oedema', 'edema', 'thromb'],
    title: 'pathology',
    explain:
      'Acute inflammation is neutrophil-driven and shows the five cardinal signs: redness, heat, swelling, pain and loss of function. Chronic inflammation shifts to lymphocytes, plasma cells and macrophages.',
    detail:
      'Apoptosis is ATP-dependent, affects single cells and provokes no inflammation. Necrosis is the opposite on every count — energy-depleted, affects groups of cells, and is intensely inflammatory.',
    mnemonic:
      'Virchow triad for thrombosis: **endothelial injury, abnormal flow, hypercoagulability**.',
    quiz: 'Ischaemia causes coagulative necrosis nearly everywhere. Which organ is the exception, and what pattern does it show?',
    pearl:
      'Caseous necrosis is the hallmark of tuberculosis; fibrinoid necrosis points to vasculitis.',
  },
];

/** Find the topic a question is about, or null. */
function detectTopic(text) {
  const q = text.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const topic of TOPICS) {
    // Longest matching term wins, so "heart attack" resolves to the
    // infarction topic rather than the general heart-anatomy one.
    const score = topic.match.reduce(
      (n, term) => (q.includes(term) ? Math.max(n, term.length * 2) + term.length : n),
      0
    );
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  return best;
}

/** Work out what the student is asking for. */
function detectIntent(text) {
  const q = text.toLowerCase();
  if (/\bquiz|test me|question me|ask me\b/.test(q)) return 'quiz';
  if (/mnemonic|remember|memoris|memoriz/.test(q)) return 'mnemonic';
  if (/simpl|eli5|plain english|like i'?m five|basic/.test(q)) return 'simplify';
  if (/case|patient|clinical scenario|presents with/.test(q)) return 'case';
  if (/study plan|schedule|revision plan|plan for/.test(q)) return 'plan';
  return 'explain';
}

/**
 * Build a tutor reply for a question.
 *
 * @param {string} question
 * @returns {string} Markdown-ish HTML-safe text
 */
export function getTutorResponse(question = '') {
  const topic = detectTopic(question);
  const intent = detectIntent(question);

  if (!topic) {
    if (intent === 'plan') {
      return "Happy to build a study plan. Tell me the exam, how many weeks you have, and which subjects feel weakest — then I'll block it out session by session.";
    }
    return `I want to make sure I answer the right thing. Which system does "${question.trim().slice(0, 80)}" relate to — cardiovascular, respiratory, renal, neuro, pharmacology, biochemistry, micro or pathology? Name one and I'll go deep.`;
  }

  switch (intent) {
    case 'quiz':
      return `Let's test ${topic.title}.\n\n**${topic.quiz}**\n\nReply with your answer and I'll mark it and explain the reasoning.`;
    case 'mnemonic':
      return `A mnemonic for ${topic.title}:\n\n${topic.mnemonic}`;
    case 'simplify':
      return `${topic.explain}\n\nIn one line: ${topic.pearl}`;
    case 'case':
      return `Here's a case on ${topic.title}.\n\n${topic.pearl}\n\n**${topic.quiz}**\n\nTalk me through your reasoning and I'll tell you where it holds up.`;
    case 'plan':
      return `For ${topic.title}, I'd work in this order:\n\n1. ${topic.explain}\n2. ${topic.detail}\n3. Drill it with flashcards, then sit the quiz.\n\nWant me to schedule that across your week?`;
    default:
      return `${topic.explain}\n\n${topic.detail}\n\n**Clinical pearl:** ${topic.pearl}`;
  }
}
