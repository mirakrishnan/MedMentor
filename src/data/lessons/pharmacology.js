/* Pharmacology lessons. */

export const pharmacologyLessons = [
  {
    id: 'pharmacology-pharmacokinetics',
    subjectId: 'pharmacology',
    order: 1,
    title: 'Pharmacokinetics: ADME',
    description: 'What the body does to a drug: absorption, distribution, metabolism, excretion and half-life.',
    difficulty: 'intermediate',
    xpReward: 55,
    practice: ['pharmacology/pharmacokinetics'],
    objectives: [
      'Describe each stage of ADME and the factors that change it.',
      'Explain first-pass metabolism and bioavailability.',
      'Use half-life to predict time to steady state and washout.',
      'Distinguish first-order from zero-order elimination, and loading from maintenance doses.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Kinetics vs dynamics',
        content: `**Pharmacokinetics** is what the body does to the drug: how it gets in, where it goes, how it is changed and how it leaves. **Pharmacodynamics** is what the drug does to the body. Kinetics decides the concentration at the site of action; dynamics decides the effect of that concentration.`,
      },
      {
        type: 'steps',
        title: 'ADME',
        items: [
          { label: 'Absorption', detail: 'Movement from the site of administration into the blood. Oral drugs must survive stomach acid and cross the gut wall. Bioavailability is the fraction reaching the systemic circulation unchanged — 100% for IV by definition.' },
          { label: 'Distribution', detail: 'Movement from blood into tissues. Lipid-soluble drugs spread widely; highly protein-bound drugs stay largely in plasma.' },
          { label: 'Metabolism', detail: 'Chemical change, mostly in the liver. Phase I (oxidation, largely by cytochrome P450) then phase II (conjugation, e.g. with glucuronide or glutathione) usually make a drug more water-soluble.' },
          { label: 'Excretion', detail: 'Removal, mostly by the kidneys in urine, some in bile. Reduced kidney function means renally cleared drugs accumulate.' },
        ],
      },
      {
        type: 'keypoint',
        title: 'First-pass metabolism',
        content: `Drugs absorbed from the gut travel in the **portal vein to the liver** before reaching the rest of the body. The liver can metabolise a large share on that first pass. Oral morphine and GTN lose much of their dose this way — which is why GTN is given **sublingually**, bypassing the portal circulation.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Cytochrome P450 interactions',
        content: `Because so many drugs share CYP enzymes, one drug can change another's levels. **Inducers** (rifampicin, carbamazepine, phenytoin, St John's wort) speed metabolism, so other drugs fall — oral contraceptives can fail. **Inhibitors** (clarithromycin, fluconazole, grapefruit juice) slow it, so drugs such as warfarin and statins accumulate.`,
      },
      {
        type: 'text',
        title: 'Distribution and the loading dose',
        content: `**Volume of distribution (Vd)** relates the amount of drug in the body to its plasma concentration. It is not a real volume. A **large Vd** means most of the drug has left the plasma for tissues — so dialysis removes little of it in overdose.

To reach a target concentration quickly, you give a **loading dose**, set by **Vd** (loading dose = Vd × target concentration). The **maintenance dose** replaces what is eliminated, so it is set by **clearance**. Kidney impairment lowers clearance, so it changes the maintenance dose, not the loading dose.`,
      },
      {
        type: 'keypoint',
        title: 'Half-life and steady state',
        content: `Half-life is the time for plasma concentration to fall by half. On regular dosing, a drug reaches about **94–97% of steady state after 4–5 half-lives** — and takes the same time to wash out after stopping. A drug with a 36-hour half-life (digoxin) takes about a week to settle, which is why it is sometimes loaded.`,
      },
      {
        type: 'table',
        title: 'First-order vs zero-order',
        headers: ['', 'First-order', 'Zero-order'],
        rows: [
          ['What is removed', 'A constant fraction per unit time', 'A constant amount per unit time'],
          ['Why', 'Enzymes are far from saturated', 'Enzymes are saturated'],
          ['Half-life', 'Constant', 'Not constant — rises with dose'],
          ['Examples', 'Most drugs', 'Ethanol; phenytoin and aspirin at high doses'],
        ],
      },
      {
        type: 'case',
        title: 'Apply it: paracetamol overdose',
        vignette: 'Paracetamol is normally conjugated safely. A small fraction is made by CYP450 into a toxic metabolite, NAPQI, which glutathione neutralises. A patient takes 40 tablets.',
        question: 'Why does the liver fail, and how does the antidote work?',
        answer: 'The safe conjugation pathways saturate, so more drug is shunted to NAPQI, and glutathione runs out. Unneutralised NAPQI kills liver cells. N-acetylcysteine replenishes glutathione and works best within 8 hours of ingestion.',
      },
      {
        type: 'common-mistake',
        title: 'Loading dose and kidney failure',
        content: `Students often reduce the loading dose in renal impairment. The loading dose depends on Vd, which kidney failure does not change much. It is the **maintenance** dose, set by clearance, that must be reduced.`,
      },
    ],
    summary: [
      'Kinetics = what the body does to the drug (ADME); dynamics = what the drug does to the body.',
      'First-pass metabolism happens in the liver; sublingual and IV routes bypass it.',
      'CYP450 inducers lower other drug levels; inhibitors raise them.',
      'Steady state takes 4–5 half-lives.',
      'Loading dose ∝ Vd; maintenance dose ∝ clearance.',
      'Zero-order = constant amount removed (saturated enzymes).',
    ],
    relatedLessons: ['pharmacology-pharmacodynamics'],
  },

  {
    id: 'pharmacology-antibiotics',
    subjectId: 'pharmacology',
    order: 2,
    title: 'Antibiotic Classes & Mechanisms',
    description: 'Where each class attacks the bacterium, and the side effects and limits you must know.',
    difficulty: 'advanced',
    xpReward: 70,
    practice: ['microbiology/antimicrobials'],
    objectives: [
      'Group antibiotics by their bacterial target.',
      'Explain why some drugs cannot reach Gram-negative bacteria.',
      'Name the key toxicity of each major class.',
      'Distinguish bactericidal and bacteriostatic action.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Selective toxicity',
        content: `Antibiotics work by hitting structures bacteria have and we don't, or have in a different form: the **peptidoglycan cell wall**, the **70S ribosome** (ours is 80S), **DNA gyrase**, and the **folate synthesis** pathway (we take folate from our diet instead).

**Bactericidal** drugs kill bacteria; **bacteriostatic** drugs stop them growing and rely on the immune system to finish the job. For endocarditis, meningitis or a neutropenic patient, you want a bactericidal drug.`,
      },
      {
        type: 'table',
        title: 'Targets and classes',
        headers: ['Target', 'Class', 'Examples', 'Watch for'],
        rows: [
          ['Cell wall', 'Beta-lactams', 'Penicillins, cephalosporins, carbapenems', 'Allergy (rash to anaphylaxis)'],
          ['Cell wall', 'Glycopeptides', 'Vancomycin', 'Nephrotoxicity; flushing (vancomycin infusion reaction) if infused fast'],
          ['30S ribosome', 'Aminoglycosides', 'Gentamicin', 'Nephro- and ototoxicity — monitor levels'],
          ['30S ribosome', 'Tetracyclines', 'Doxycycline', 'Tooth staining, bone effects — avoid in under-8s and pregnancy'],
          ['50S ribosome', 'Macrolides', 'Clarithromycin, azithromycin', 'QT prolongation; CYP450 inhibition'],
          ['DNA gyrase', 'Fluoroquinolones', 'Ciprofloxacin', 'Tendon rupture, QT prolongation'],
          ['Folate synthesis', 'Sulphonamides, trimethoprim', 'Co-trimoxazole', 'Rash; hyperkalaemia with trimethoprim'],
        ],
      },
      {
        type: 'keypoint',
        title: 'How beta-lactams kill',
        content: `Beta-lactams bind **penicillin-binding proteins**, the transpeptidases that cross-link peptidoglycan. Without cross-links, a growing bacterium's wall weakens and it bursts under its own osmotic pressure. They act on **dividing** bacteria — so combining them with a bacteriostatic drug that stops division can blunt their effect.`,
      },
      {
        type: 'text',
        title: 'The Gram-negative barrier',
        content: `Gram-negative bacteria have an **outer membrane** outside their thin peptidoglycan. Large molecules cannot cross it. **Vancomycin** is too big, so it works almost only against Gram-positive organisms, including MRSA and *C. difficile* (given orally for the latter, where it stays in the gut).

Some Gram-negatives also make **beta-lactamases** that destroy penicillins. Pairing a penicillin with a beta-lactamase inhibitor — amoxicillin with clavulanic acid (co-amoxiclav), piperacillin with tazobactam — protects it.`,
      },
      {
        type: 'keypoint',
        title: 'Why dosing schedules differ',
        content: `**Beta-lactams kill by time**: what matters is how long the level stays above the minimum inhibitory concentration, so they are dosed frequently. **Aminoglycosides kill by concentration**: a high peak kills fastest and they keep suppressing growth after levels fall, so they are given once daily — which also lowers their toxicity.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Why MRSA shrugs off co-amoxiclav',
        content: `MRSA does not destroy beta-lactams; it carries the **mecA** gene for an altered penicillin-binding protein, **PBP2a**, which beta-lactams cannot bind. A beta-lactamase inhibitor therefore adds nothing. MRSA needs vancomycin, teicoplanin, linezolid or similar.`,
      },
      {
        type: 'mnemonic',
        title: 'Ribosome subunits',
        content: `**"Buy AT 30, CCEL (sell) at 50"** — **A**minoglycosides and **T**etracyclines act on the 30S subunit; **C**hloramphenicol, **C**lindamycin, **E**rythromycin (and the other macrolides) and **L**inezolid on the 50S.`,
      },
      {
        type: 'text',
        title: 'Choosing well',
        content: `Take **cultures before the first dose** where you safely can — once antibiotics are in, cultures may never grow. Start **empirically** with the narrowest drug likely to cover the probable organism for that site and setting, following local guidelines, then **narrow** once sensitivities return.

Broad-spectrum drugs wipe out normal gut flora, letting *Clostridioides difficile* overgrow and cause severe colitis. Unnecessary breadth also selects for resistance across the whole hospital, not just in your patient.`,
      },
      {
        type: 'mnemonic',
        title: 'C. difficile risk: the 4 Cs',
        content: `**Clindamycin, Cephalosporins, Co-amoxiclav, Ciprofloxacin** (and other quinolones) carry the highest risk of *C. difficile* infection.`,
      },
      {
        type: 'common-mistake',
        title: '"Gentamicin covers everything serious"',
        content: `Aminoglycosides need oxygen-dependent transport to enter bacteria, so they are **ineffective against anaerobes**. They are mainly used for serious Gram-negative infection, often in combination.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A 6-year-old has a chest infection. A colleague suggests doxycycline because the child had a rash with amoxicillin.',
        question: 'Why is doxycycline a poor choice here?',
        answer: 'Tetracyclines bind calcium in developing teeth and bone, causing permanent staining, so they are generally avoided under 8 years. A macrolide such as clarithromycin is the usual alternative in penicillin allergy.',
      },
    ],
    summary: [
      'Cell wall: beta-lactams, vancomycin. 30S: aminoglycosides, tetracyclines. 50S: macrolides. DNA gyrase: fluoroquinolones.',
      'Beta-lactams bind penicillin-binding proteins and act on dividing bacteria.',
      'Vancomycin cannot cross the Gram-negative outer membrane.',
      'MRSA = mecA → PBP2a; beta-lactamase inhibitors do not help.',
      'Aminoglycosides: nephro/ototoxic, useless against anaerobes. Tetracyclines: avoid under 8.',
    ],
    relatedLessons: ['microbiology-bacteria', 'microbiology-antimicrobial-resistance'],
  },

  {
    id: 'pharmacology-pharmacodynamics',
    subjectId: 'pharmacology',
    order: 3,
    title: 'Pharmacodynamics: Receptors & Dose-Response',
    description: 'Agonists, antagonists, potency, efficacy and the therapeutic index.',
    difficulty: 'intermediate',
    xpReward: 50,
    practice: ['pharmacology/pharmacodynamics'],
    objectives: [
      'Define affinity, efficacy and potency, and read them off a dose-response curve.',
      'Distinguish competitive and irreversible antagonists by their effect on the curve.',
      'Explain how a partial agonist can behave as an antagonist.',
      'Explain the therapeutic index and why some drugs need monitoring.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Binding and response',
        content: `Most drugs act on **receptors**. Two properties describe a drug at a receptor. **Affinity** is how readily it binds. **Efficacy** (intrinsic activity) is how well it activates the receptor once bound.

An **agonist** has both affinity and efficacy. An **antagonist** has affinity but **no efficacy**: it occupies the receptor and does nothing, blocking agonists from acting. A **partial agonist** has affinity but only partial efficacy — even with every receptor occupied it produces less than a full response.`,
      },
      {
        type: 'keypoint',
        title: 'Potency vs efficacy',
        content: `On a log dose-response curve, **potency** is the curve's position left or right: a more potent drug achieves its effect at a lower dose. **Efficacy** is the height of the plateau: the maximum effect achievable. Potency is rarely what matters clinically — a less potent drug simply needs a bigger dose. Efficacy sets what a drug can ever achieve.`,
      },
      {
        type: 'table',
        title: 'Antagonists and the curve',
        headers: ['Type', 'Binding', 'Effect on agonist curve', 'Overcome by more agonist?'],
        rows: [
          ['Competitive (reversible)', 'Same site, reversibly', 'Shifts right; maximum unchanged', 'Yes — surmountable'],
          ['Irreversible / non-competitive', 'Permanently, or at another site', 'Maximum reduced', 'No — insurmountable'],
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Naloxone',
        content: `**Naloxone** is a competitive antagonist at opioid receptors, the antidote for opioid overdose. Because it is competitive, enough of it displaces the opioid. But its half-life is shorter than that of many opioids, so a patient can wake and then slip back into respiratory depression as it wears off — repeat doses or an infusion may be needed.`,
      },
      {
        type: 'text',
        title: 'Partial agonists acting as antagonists',
        content: `Put a partial agonist alongside a full agonist and it competes for the same receptors. Every receptor it occupies gives only a partial response, so the **total effect falls** — it acts functionally as an antagonist.

**Buprenorphine**, a partial opioid agonist, shows both faces. Alone it gives enough effect to treat dependence, with a ceiling on respiratory depression that makes it safer than methadone. Given to someone with full agonists on board, it can precipitate withdrawal.`,
      },
      {
        type: 'keypoint',
        title: 'Therapeutic index',
        content: `The **therapeutic index** compares the toxic dose with the effective dose. A wide index means a generous safety margin. A **narrow** index means the effective and toxic doses are close, so small changes in level — from an interaction, kidney function or dose error — cause harm. Narrow-index drugs are monitored: **warfarin** (INR), **digoxin, lithium, phenytoin, gentamicin and vancomycin** (blood levels).`,
      },
      {
        type: 'common-mistake',
        title: '"More potent means better"',
        content: `A drug active at 1 mg is not superior to one active at 100 mg; you just give 100 mg. When choosing between drugs, compare efficacy, safety and the therapeutic index, not potency.`,
      },
      {
        type: 'text',
        title: 'Tolerance',
        content: `Repeated exposure can reduce a drug's effect. Receptors may be **desensitised** quickly (as with beta-agonist overuse in asthma) or **downregulated** over days to weeks. Tolerance is why opioid doses creep up, and why some drugs, such as nitrates, need a drug-free period each day to stay effective.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A patient is found unresponsive with pinpoint pupils and slow breathing. They wake after naloxone, then 40 minutes later become drowsy again.',
        question: 'What has happened?',
        answer: 'Naloxone\'s effect has worn off before the opioid has been cleared. As naloxone is a competitive antagonist with a short half-life, the opioid reoccupies the receptors. A repeat dose or infusion is needed, with monitoring.',
      },
    ],
    summary: [
      'Affinity = binding; efficacy = activation. Antagonists have affinity but no efficacy.',
      'Potency = position of the curve; efficacy = height of the plateau.',
      'Competitive antagonist: right shift, same maximum. Irreversible: lower maximum.',
      'A partial agonist acts as an antagonist in the presence of a full agonist.',
      'Narrow therapeutic index → monitor (warfarin, digoxin, lithium, gentamicin).',
    ],
    relatedLessons: ['pharmacology-pharmacokinetics', 'pharmacology-autonomic-drugs'],
  },

  {
    id: 'pharmacology-autonomic-drugs',
    subjectId: 'pharmacology',
    order: 4,
    title: 'Autonomic Pharmacology',
    description: 'Cholinergic and adrenergic receptors, the drugs that act on them, and their toxidromes.',
    difficulty: 'advanced',
    xpReward: 65,
    practice: ['pharmacology/autonomic'],
    objectives: [
      'Name the neurotransmitter and receptor at each autonomic synapse.',
      'Predict the effects of stimulating or blocking each adrenergic receptor.',
      'Recognise the cholinergic and anticholinergic toxidromes.',
      'Explain the treatment of organophosphate poisoning.',
    ],
    sections: [
      {
        type: 'text',
        title: 'The wiring',
        content: `Both autonomic divisions use two neurons. At **every autonomic ganglion** the first neuron releases **acetylcholine** onto **nicotinic** receptors.

At the target organ they differ. **Parasympathetic** neurons release acetylcholine onto **muscarinic** receptors. **Sympathetic** neurons release **noradrenaline** onto adrenergic receptors — except at sweat glands, which are sympathetic but use acetylcholine. The adrenal medulla is a modified ganglion that releases adrenaline straight into the blood.`,
      },
      {
        type: 'table',
        title: 'Adrenergic receptors',
        headers: ['Receptor', 'Main location', 'Effect of stimulation'],
        rows: [
          ['α1', 'Vascular smooth muscle', 'Vasoconstriction, raised blood pressure'],
          ['α2', 'Presynaptic nerve terminals', 'Reduces noradrenaline release'],
          ['β1', 'Heart', 'Increased rate and force of contraction; renin release'],
          ['β2', 'Bronchial and vascular smooth muscle', 'Bronchodilation, vasodilation in muscle'],
        ],
      },
      {
        type: 'mnemonic',
        title: 'β1 vs β2',
        content: `**"One heart, two lungs."** β1 receptors act mainly on the heart; β2 mainly on the lungs.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Beta blockers and asthma',
        content: `Salbutamol relieves asthma by stimulating **β2** receptors. A **non-selective** beta blocker such as propranolol blocks β2 as well as β1, removing that bronchodilator tone and possibly triggering severe bronchospasm. If a beta blocker is essential in someone with asthma, a cardioselective (β1) agent such as bisoprolol is used with caution.`,
      },
      {
        type: 'keypoint',
        title: 'Adrenaline in anaphylaxis',
        content: `Adrenaline is the first drug in anaphylaxis because it acts on every receptor the reaction attacks: **α1** constriction restores blood pressure and reduces swelling, **β1** supports the heart, and **β2** relaxes the bronchi and stabilises mast cells. In adults it is given **intramuscularly, 0.5 mg (0.5 mL of 1 mg/mL), into the anterolateral thigh**, repeated after 5 minutes if there is no improvement. Antihistamines and steroids are secondary; they do not treat airway or circulatory compromise.`,
      },
      {
        type: 'table',
        title: 'Two toxidromes',
        headers: ['', 'Cholinergic excess', 'Anticholinergic'],
        rows: [
          ['Cause', 'Organophosphates, nerve agents', 'Atropine, tricyclic overdose, antihistamines'],
          ['Heart', 'Bradycardia', 'Tachycardia'],
          ['Pupils', 'Constricted', 'Dilated'],
          ['Secretions', 'Salivation, sweating, bronchorrhoea', 'Dry mouth, dry skin'],
          ['Other', 'Diarrhoea, urination, muscle twitching', 'Hot, flushed, confused, urinary retention'],
        ],
      },
      {
        type: 'text',
        title: 'Muscarinic drugs you will prescribe',
        content: `Blocking muscarinic receptors is useful in its own right. **Ipratropium** and **tiotropium**, inhaled, dilate the airways in COPD. **Hyoscine** dries secretions in end-of-life care and prevents motion sickness. **Atropine** treats symptomatic bradycardia. Going the other way, **pilocarpine**, a muscarinic agonist, constricts the pupil and opens drainage in glaucoma.`,
      },
      {
        type: 'mnemonic',
        title: 'Remembering the toxidromes',
        content: `Cholinergic: **SLUDGE** — Salivation, Lacrimation, Urination, Defecation, GI upset, Emesis. Anticholinergic: **"Dry as a bone, red as a beet, hot as a hare, blind as a bat, mad as a hatter."**`,
      },
      {
        type: 'text',
        title: 'Organophosphate poisoning',
        content: `Organophosphates inhibit **acetylcholinesterase**, so acetylcholine accumulates at every cholinergic synapse: muscarinic effects (SLUDGE, bradycardia, bronchorrhoea) and nicotinic effects (twitching, then weakness and paralysis).

Treatment is **atropine**, given repeatedly until secretions dry, which blocks the muscarinic effects; and **pralidoxime**, which reactivates acetylcholinesterase if given before the enzyme–poison bond "ages" and becomes permanent. Atropine does nothing for nicotinic weakness — pralidoxime is aimed at that.`,
      },
      {
        type: 'common-mistake',
        title: 'Judging atropine by the pupils or heart rate',
        content: `In organophosphate poisoning, the end-point of atropine is **dry lungs** — clear chest, no bronchorrhoea. Waiting for the pupils to dilate leads to dangerous overdosing.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A farm worker is brought in drooling, sweating, with pinpoint pupils, a heart rate of 44 and a wet, crackly chest. His muscles are twitching.',
        question: 'What is the diagnosis, and what two drugs are given?',
        answer: 'Organophosphate poisoning causing cholinergic excess. Atropine to block the muscarinic effects, titrated to a dry chest, and pralidoxime to reactivate acetylcholinesterase.',
      },
    ],
    summary: [
      'All autonomic ganglia: acetylcholine on nicotinic receptors.',
      'Parasympathetic target: ACh on muscarinic. Sympathetic target: noradrenaline on adrenergic.',
      'β1 = heart; β2 = bronchodilation ("one heart, two lungs").',
      'Non-selective beta blockers can trigger bronchospasm in asthma.',
      'Atropine: tachycardia, dry mouth, dilated pupils.',
      'Organophosphates: atropine (titrate to dry chest) + pralidoxime.',
    ],
    relatedLessons: ['pharmacology-pharmacodynamics', 'anatomy-nervous-system'],
  },

  {
    id: 'pharmacology-cardiovascular-drugs',
    subjectId: 'pharmacology',
    order: 5,
    title: 'Cardiovascular Drug Classes',
    description: 'ACE inhibitors, beta blockers, statins, antiplatelets, anticoagulants and digoxin.',
    difficulty: 'advanced',
    xpReward: 70,
    practice: ['pharmacology/therapeutics'],
    objectives: [
      'Explain the mechanism and main side effect of each major cardiovascular class.',
      'Explain why ACE inhibitors cause cough and ARBs do not.',
      'Distinguish antiplatelet from anticoagulant drugs and know how each is reversed.',
      'Explain why potassium matters for digoxin.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Organising the drugs',
        content: `Most cardiovascular drugs do one of four things: lower blood pressure, reduce the heart's workload, prevent clots, or lower cholesterol. Learning each class by its **mechanism** lets you predict its side effects instead of memorising lists.`,
      },
      {
        type: 'table',
        title: 'The main classes',
        headers: ['Class', 'Example', 'Mechanism', 'Key side effect'],
        rows: [
          ['ACE inhibitor', 'Ramipril', 'Blocks conversion of angiotensin I to II', 'Dry cough, hyperkalaemia, angioedema'],
          ['ARB', 'Losartan', 'Blocks the angiotensin II receptor', 'Hyperkalaemia; no cough'],
          ['Beta blocker', 'Bisoprolol', 'Blocks β1: slower, less forceful heart', 'Bradycardia, fatigue, bronchospasm if non-selective'],
          ['Calcium channel blocker', 'Amlodipine', 'Relaxes arteriolar smooth muscle', 'Ankle swelling, flushing'],
          ['Statin', 'Atorvastatin', 'Inhibits HMG-CoA reductase', 'Muscle aches; rarely myositis'],
          ['Loop diuretic', 'Furosemide', 'Blocks Na⁺/K⁺/2Cl⁻ in the loop of Henle', 'Hypokalaemia, dehydration'],
        ],
      },
      {
        type: 'keypoint',
        title: 'The ACE inhibitor cough',
        content: `ACE has a second job: it breaks down **bradykinin**. Block ACE and bradykinin accumulates, irritating the airway and causing a dry, persistent cough in up to 1 in 10 patients — and, rarely, angioedema. **ARBs** block angiotensin II at its receptor instead, leaving ACE and bradykinin alone, so they are the usual switch.`,
      },
      {
        type: 'text',
        title: 'How statins work',
        content: `Statins inhibit **HMG-CoA reductase**, the rate-limiting enzyme of cholesterol synthesis in the liver. With less cholesterol made inside, liver cells put more **LDL receptors** on their surface and pull LDL out of the blood. Cholesterol synthesis peaks at night, so short-acting statins such as simvastatin are taken in the evening.`,
      },
      {
        type: 'table',
        title: 'Antiplatelets vs anticoagulants',
        headers: ['', 'Antiplatelet', 'Anticoagulant'],
        rows: [
          ['Targets', 'Platelets', 'Clotting factors'],
          ['Best for', 'Arterial clots (MI, stroke)', 'Venous clots, atrial fibrillation'],
          ['Example', 'Aspirin — irreversibly acetylates COX-1', 'Warfarin — blocks vitamin K–dependent factors II, VII, IX, X'],
          ['Reversal', 'None specific; effect lasts the platelet\'s life (7–10 days)', 'Warfarin: vitamin K (plus prothrombin complex in emergencies). Heparin: protamine'],
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Why aspirin lasts a week',
        content: `Aspirin **irreversibly** acetylates COX-1, stopping platelets making thromboxane A2. Platelets have no nucleus, so they cannot make new enzyme: each affected platelet is out of action for its whole 7–10 day life. That is why aspirin is often stopped about a week before major surgery.`,
      },
      {
        type: 'keypoint',
        title: 'Digoxin and potassium',
        content: `Digoxin inhibits the **Na⁺/K⁺ ATPase** in heart muscle, raising intracellular calcium and contraction force, and slows conduction through the AV node. Digoxin and potassium **compete** for the same site on the pump, so **low potassium** lets more digoxin bind and toxicity follows — nausea, visual disturbance (yellow-green vision) and arrhythmias. Loop diuretics, which lower potassium, are a classic precipitant.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Starting an ACE inhibitor safely',
        content: `Angiotensin II keeps the efferent arteriole constricted to hold up filtration pressure, so blocking it can lower GFR. Check **creatinine and potassium before starting and 1–2 weeks after**. A small rise in creatinine (up to about 30%) is expected; more suggests renal artery stenosis. ACE inhibitors are **contraindicated in pregnancy**.`,
      },
      {
        type: 'common-mistake',
        title: 'NSAIDs in heart failure',
        content: `NSAIDs such as ibuprofen cause sodium and water retention and can blunt diuretics and ACE inhibitors, worsening heart failure and kidney function. They are generally avoided in heart failure.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A man on digoxin for atrial fibrillation is started on furosemide for ankle swelling. Two weeks later he is nauseated and his ECG shows new ventricular ectopics.',
        question: 'What links the two drugs?',
        answer: 'Furosemide has lowered his potassium. With less potassium competing at the Na⁺/K⁺ ATPase, more digoxin binds, causing toxicity even at an unchanged dose.',
      },
    ],
    summary: [
      'ACE inhibitors: cough from bradykinin; switch to an ARB.',
      'Statins inhibit HMG-CoA reductase and upregulate LDL receptors.',
      'Aspirin irreversibly acetylates COX-1 — effect lasts the platelet\'s life.',
      'Warfarin is reversed by vitamin K; heparin by protamine.',
      'Hypokalaemia increases digoxin toxicity.',
      'Avoid NSAIDs in heart failure.',
    ],
    relatedLessons: ['physiology-cardiac-cycle', 'pharmacology-autonomic-drugs'],
  },
];
