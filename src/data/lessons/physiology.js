/* Physiology lessons. */

export const physiologyLessons = [
  {
    id: 'physiology-cardiac-cycle',
    subjectId: 'physiology',
    order: 1,
    title: 'The Cardiac Cycle & Cardiac Output',
    description: 'The four phases of one heartbeat, what the heart sounds mark, and what sets cardiac output.',
    difficulty: 'advanced',
    xpReward: 60,
    practice: ['physiology/cardiovascular'],
    objectives: [
      'Describe the four phases of the cardiac cycle and which valves are open in each.',
      'Explain what produces S1 and S2.',
      'Define preload, afterload and contractility, and apply the Frank–Starling relationship.',
      'Calculate cardiac output and ejection fraction.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Valves follow pressure',
        content: `The single idea that unlocks the cardiac cycle: **valves are passive**. A valve opens when the pressure behind it exceeds the pressure in front, and closes when that reverses. Nothing else opens or shuts them. If you know which chamber has the higher pressure at any moment, you know which valves are open.

For the left heart, the two pressures that matter are the **left atrium** (about 10 mmHg) and the **aorta** (80–120 mmHg). The left ventricle swings between them on every beat.`,
      },
      {
        type: 'steps',
        title: 'The four phases (left heart)',
        items: [
          { label: '1. Isovolumetric contraction — systole begins', detail: 'The ventricle starts contracting. Its pressure rises above the atrium, so the mitral valve closes — this is S1. Pressure is still below the aorta, so the aortic valve stays shut. Both valves closed: volume cannot change.' },
          { label: '2. Ventricular ejection', detail: 'Ventricular pressure exceeds aortic pressure; the aortic valve opens and blood is ejected. Volume falls from end-diastolic to end-systolic volume.' },
          { label: '3. Isovolumetric relaxation — diastole begins', detail: 'The ventricle relaxes and its pressure falls below the aorta; the aortic valve closes — this is S2. Pressure is still above the atrium, so the mitral valve stays shut. Both closed again.' },
          { label: '4. Ventricular filling', detail: 'Pressure falls below the atrium; the mitral valve opens and the ventricle fills — rapidly at first, then slowly, then topped up by atrial contraction (about 20% of filling at rest).' },
        ],
      },
      {
        type: 'keypoint',
        title: 'S1 and S2',
        content: `**S1** ("lub") is closure of the **atrioventricular valves** (mitral and tricuspid) at the start of systole. **S2** ("dub") is closure of the **semilunar valves** (aortic and pulmonary) at the start of diastole. Systole lies between S1 and S2; diastole between S2 and the next S1. Heart sounds are made by valves **closing**, never opening, in a healthy heart.`,
      },
      {
        type: 'common-mistake',
        title: 'Which phase is longer?',
        content: `At rest, **diastole is longer** — about two-thirds of the cycle. As heart rate rises, diastole shortens much more than systole. That matters because of the next point.`,
      },
      {
        type: 'clinical-pearl',
        title: 'The heart feeds itself in diastole',
        content: `During systole the contracting left ventricle squeezes its own intramyocardial vessels shut, so the LV is perfused mainly in **diastole**. Tachycardia steals diastolic time, reducing coronary flow just as demand rises — which is why a fast heart rate can provoke angina, and why beta blockers, by slowing the heart, relieve it.`,
      },
      {
        type: 'text',
        title: 'Cardiac output and what sets it',
        content: `**Cardiac output = stroke volume × heart rate**, about 70 mL × 70 bpm ≈ 5 L/min at rest. Stroke volume is set by three things:

**Preload** — how much the ventricle is stretched at the end of diastole (end-diastolic volume). More filling means more stretch.

**Afterload** — the pressure the ventricle must overcome to eject, largely aortic pressure. Higher afterload means less ejected.

**Contractility** — the intrinsic strength of contraction at any given stretch, raised by sympathetic stimulation and inotropes such as adrenaline or dobutamine.`,
      },
      {
        type: 'keypoint',
        title: 'The Frank–Starling relationship',
        content: `Within physiological limits, a ventricle that is filled more contracts more forcefully, because stretched sarcomeres generate more tension. This automatically matches output to input: if the right ventricle sends a little more blood to the lungs, the left receives more, stretches more and ejects more. No nerve or hormone is needed.`,
      },
      {
        type: 'table',
        title: 'Numbers worth knowing',
        headers: ['Measure', 'Formula', 'Typical value'],
        rows: [
          ['Stroke volume', 'EDV − ESV', '~70 mL'],
          ['Ejection fraction', 'SV ÷ EDV', '55–70%'],
          ['Cardiac output', 'SV × HR', '~5 L/min'],
          ['Mean arterial pressure', 'CO × total peripheral resistance', '~93 mmHg'],
        ],
      },
      {
        type: 'text',
        title: 'The baroreceptor reflex',
        content: `Stretch receptors in the **carotid sinus** and **aortic arch** report blood pressure continuously. If pressure falls — standing up, bleeding — they fire less, which removes inhibition of sympathetic outflow. Heart rate, contractility and vascular tone all rise, restoring pressure within seconds. It is a fast, short-term control; long-term pressure is set by the kidneys.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'An echocardiogram shows an end-diastolic volume of 150 mL and an end-systolic volume of 105 mL.',
        question: 'What are the stroke volume and ejection fraction, and is this normal?',
        answer: 'Stroke volume = 150 − 105 = 45 mL. Ejection fraction = 45 ÷ 150 = 30%. That is markedly reduced (normal is 55–70%), consistent with systolic heart failure.',
      },
    ],
    summary: [
      'Valves open and close only in response to pressure differences.',
      'Phases: isovolumetric contraction → ejection → isovolumetric relaxation → filling.',
      'S1 = AV valves close (start of systole); S2 = semilunar valves close (start of diastole).',
      'Diastole is longer at rest, and the LV is perfused in diastole.',
      'CO = SV × HR; EF = SV ÷ EDV.',
      'Frank–Starling: more filling → more forceful contraction.',
    ],
    relatedLessons: ['anatomy-heart', 'pharmacology-cardiovascular-drugs'],
  },

  {
    id: 'physiology-respiratory',
    subjectId: 'physiology',
    order: 2,
    title: 'Respiratory Physiology: Gas Exchange',
    description: 'Mechanics of breathing, lung volumes, what drives respiration, and how oxygen is carried.',
    difficulty: 'intermediate',
    xpReward: 50,
    practice: ['physiology/respiratory'],
    objectives: [
      'Explain how the diaphragm drives quiet breathing.',
      'Name the lung volumes and which one spirometry cannot measure.',
      'Explain why CO₂, not O₂, normally sets breathing rate.',
      'Interpret shifts in the oxygen–haemoglobin dissociation curve.',
    ],
    sections: [
      {
        type: 'text',
        title: 'How air moves',
        content: `Air flows from high to low pressure. To breathe in, the **diaphragm** contracts and flattens, enlarging the thorax; pressure inside the lungs falls below atmospheric and air flows in. The diaphragm does about 70% of the work of quiet breathing, helped by the external intercostals.

Quiet **expiration is passive**: the muscles relax and the elastic recoil of the lungs pushes air out. Only in exercise or airway obstruction do the internal intercostals and abdominal muscles join in.`,
      },
      {
        type: 'keypoint',
        title: 'Surfactant',
        content: `Water lining the alveoli has surface tension that pulls them inward. By the law of Laplace, smaller alveoli would collapse into larger ones. **Surfactant**, made by type II pneumocytes, lowers surface tension — and lowers it **more in small alveoli** as it concentrates when they shrink — so alveoli of different sizes stay open together. Premature babies lacking it develop respiratory distress syndrome.`,
      },
      {
        type: 'table',
        title: 'Lung volumes',
        headers: ['Volume', 'Meaning', 'Typical adult'],
        rows: [
          ['Tidal volume', 'Air moved in a normal breath', '~500 mL'],
          ['Vital capacity', 'Maximum breath out after maximum breath in', '~4.5 L'],
          ['Residual volume', 'Air left after maximal expiration', '~1.2 L'],
          ['Functional residual capacity', 'Air left after a normal breath out', '~2.5 L'],
        ],
        caption: 'Residual volume — and so FRC and total lung capacity — cannot be measured by spirometry, because that air never leaves the lungs. Helium dilution or body plethysmography is needed.',
      },
      {
        type: 'text',
        title: 'Dead space and matching',
        content: `Not every breath reaches exchanging alveoli. **Anatomical dead space** (~150 mL) is air in the conducting airways. **Alveolar dead space** is ventilated alveoli with no blood flow. Together they make **physiological dead space**. A pulmonary embolus increases it sharply: the lung is still ventilated, but the blocked vessel means that air exchanges nothing.

The lung protects matching with **hypoxic pulmonary vasoconstriction**: pulmonary arterioles supplying poorly ventilated alveoli constrict, diverting blood to better-ventilated areas. This is the opposite of the systemic response to hypoxia, where vessels dilate.`,
      },
      {
        type: 'keypoint',
        title: 'CO₂ drives breathing',
        content: `**Central chemoreceptors** in the medulla respond to arterial **CO₂** via the pH of cerebrospinal fluid; they set breathing minute by minute. Peripheral chemoreceptors in the carotid and aortic bodies respond to low **O₂**, but only strongly once PaO₂ falls below about 60 mmHg. In health, it is CO₂ you are breathing off, not O₂ you are hunting for, that sets the rate.`,
      },
      {
        type: 'text',
        title: 'Oxygen carriage',
        content: `About 98% of oxygen travels bound to **haemoglobin**. The dissociation curve is sigmoid: binding of each O₂ makes the next easier, so haemoglobin loads fully in the lungs and unloads steeply in the tissues.

A **right shift** means lower affinity — haemoglobin gives up oxygen more readily. It is caused by conditions in active tissue: **raised CO₂, acidosis, raised temperature and raised 2,3-BPG**. A left shift (higher affinity) occurs with fetal haemoglobin, alkalosis and carbon monoxide.`,
      },
      {
        type: 'mnemonic',
        title: 'Right shift',
        content: `**"CADET, face Right!"** — **C**O₂, **A**cid, **D**PG (2,3-BPG), **E**xercise, **T**emperature all shift the curve right.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Carbon monoxide fools the oximeter',
        content: `CO binds haemoglobin over 200 times more avidly than oxygen and shifts the curve left, trapping what oxygen remains. Standard pulse oximeters read carboxyhaemoglobin as oxyhaemoglobin, so a poisoned patient can show normal saturations. Measure carboxyhaemoglobin on a blood gas.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A patient suddenly becomes breathless after hip surgery. A CT scan confirms a large pulmonary embolus. Their ventilation is normal.',
        question: 'What has happened to dead space, and why does gas exchange worsen?',
        answer: 'Physiological dead space has increased. The alveoli beyond the blocked artery are still ventilated but no longer perfused, so the air reaching them takes no part in gas exchange.',
      },
    ],
    summary: [
      'The diaphragm drives quiet inspiration; quiet expiration is passive recoil.',
      'Surfactant lowers surface tension, more in small alveoli.',
      'Spirometry cannot measure residual volume.',
      'Physiological dead space = anatomical + alveolar; PE increases it.',
      'CO₂ via central chemoreceptors normally sets breathing.',
      'Right shift (CADET) = lower affinity = easier unloading.',
    ],
    relatedLessons: ['anatomy-heart'],
  },

  {
    id: 'physiology-action-potential',
    subjectId: 'physiology',
    order: 3,
    title: 'The Action Potential',
    description: 'Resting potential, the ion channels behind each phase, refractory periods and conduction speed.',
    difficulty: 'intermediate',
    xpReward: 50,
    practice: ['physiology/cell-physiology'],
    objectives: [
      'Explain how the resting membrane potential is set and maintained.',
      'Describe the ion movements in each phase of the action potential.',
      'Explain the absolute and relative refractory periods.',
      'Explain why myelinated axons conduct faster, and why potassium matters clinically.',
    ],
    sections: [
      {
        type: 'text',
        title: 'The resting potential',
        content: `A neuron at rest sits at about **−70 mV**, inside negative. Two things create this. The **Na⁺/K⁺ ATPase** pumps **3 Na⁺ out for every 2 K⁺ in**, building concentration gradients: potassium high inside, sodium high outside. And at rest the membrane is far more permeable to **potassium** than sodium, so K⁺ leaks out down its gradient, leaving the inside negative.

The resting potential therefore sits close to potassium's equilibrium potential (about −90 mV), pulled slightly less negative by a small sodium leak.`,
      },
      {
        type: 'steps',
        title: 'Phases of the action potential',
        items: [
          { label: 'Threshold', detail: 'A stimulus depolarises the membrane to about −55 mV, where enough voltage-gated Na⁺ channels open to make the process self-sustaining.' },
          { label: 'Depolarisation', detail: 'Na⁺ rushes in. Each opening channel depolarises the membrane further, opening more — a positive feedback loop. The membrane reaches about +30 mV.' },
          { label: 'Repolarisation', detail: 'Na⁺ channels inactivate, and slower voltage-gated K⁺ channels open. K⁺ leaves and the inside becomes negative again.' },
          { label: 'Hyperpolarisation', detail: 'K⁺ channels close slowly, so the membrane briefly overshoots below resting potential before settling back.' },
        ],
      },
      {
        type: 'keypoint',
        title: 'All or nothing',
        content: `Once threshold is reached the action potential fires at full size; below threshold it does not fire at all. A stronger stimulus does not make a bigger spike — it makes **more frequent** spikes. The nervous system codes intensity in frequency.`,
      },
      {
        type: 'text',
        title: 'Refractory periods',
        content: `During the **absolute refractory period**, no stimulus however strong can fire another action potential, because the sodium channels are **inactivated** — closed by their inactivation gate and unable to reopen until the membrane repolarises.

In the following **relative refractory period** some channels have recovered, but the membrane is hyperpolarised, so a stronger-than-usual stimulus is needed. Refractoriness keeps impulses travelling one way and caps how fast a neuron can fire.`,
      },
      {
        type: 'text',
        title: 'Conduction speed',
        content: `Two features speed conduction: a **wider axon** (less internal resistance) and **myelin**. Myelin insulates the axon so the current spreads quickly beneath it, and sodium channels are concentrated at the gaps — the **nodes of Ranvier**. The impulse effectively jumps from node to node: **saltatory conduction**. It is faster and uses less energy, because ions only cross the membrane at the nodes.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Demyelination',
        content: `In multiple sclerosis (CNS) and Guillain–Barré syndrome (PNS), myelin is lost. Conduction slows, becomes unreliable or fails altogether, producing weakness and sensory symptoms. Nerve conduction studies show the slowing directly.`,
      },
      {
        type: 'keypoint',
        title: 'Why potassium is dangerous',
        content: `Because the resting potential depends on the potassium gradient, serum K⁺ changes excitability directly. In **hyperkalaemia** the gradient is smaller, so resting potential rises toward threshold. At first tissue is more excitable; but sustained depolarisation **inactivates sodium channels**, and cells become unable to fire. In the heart this can end in arrest — which is why high potassium is treated as an emergency.`,
      },
      {
        type: 'common-mistake',
        title: '"Repolarisation is the pump at work"',
        content: `It is not. Repolarisation is K⁺ flowing out through channels, down its gradient. The Na⁺/K⁺ ATPase maintains the gradients over the long term; a single action potential moves far too few ions to change them noticeably.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A patient with kidney failure has a serum potassium of 7.2 mmol/L. Their ECG shows tall, peaked T waves and widening QRS complexes.',
        question: 'Why is this potassium level life-threatening?',
        answer: 'The raised potassium depolarises the resting membrane. Sustained depolarisation inactivates sodium channels, so cardiac cells conduct slowly and may stop firing, risking arrhythmia and cardiac arrest.',
      },
    ],
    summary: [
      'Resting potential ≈ −70 mV, set mainly by K⁺ leak; Na⁺/K⁺ ATPase moves 3 Na⁺ out, 2 K⁺ in.',
      'Depolarisation = Na⁺ influx; repolarisation = K⁺ efflux.',
      'Absolute refractory period = Na⁺ channels inactivated.',
      'Myelin + nodes of Ranvier = saltatory conduction.',
      'Hyperkalaemia depolarises cells, then inactivates Na⁺ channels.',
    ],
    relatedLessons: ['anatomy-nervous-system'],
  },

  {
    id: 'physiology-renal-filtration',
    subjectId: 'physiology',
    order: 4,
    title: 'Glomerular Filtration & Tubular Transport',
    description: 'How the kidney filters, what each segment reabsorbs, and the hormones that tune it.',
    difficulty: 'advanced',
    xpReward: 65,
    practice: ['physiology/renal'],
    objectives: [
      'Explain the forces driving glomerular filtration and how GFR is measured.',
      'State what each nephron segment reabsorbs.',
      'Describe the actions of ADH, aldosterone and the renin–angiotensin system.',
      'Predict where each diuretic class acts.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Filtration',
        content: `The glomerulus filters about **180 L of plasma a day**, of which only 1–2 L leave as urine. Filtration is driven by **glomerular capillary hydrostatic pressure**, opposed by plasma oncotic pressure and the pressure in Bowman's capsule. The filtration barrier — fenestrated endothelium, basement membrane and podocyte slits — holds back cells and most proteins, partly by size and partly by negative charge.

GFR is kept steady across a wide range of blood pressures by **autoregulation**: the afferent arteriole constricts when pressure rises (the myogenic response), and the macula densa signals it to constrict when too much salt reaches the distal tubule (tubuloglomerular feedback).`,
      },
      {
        type: 'keypoint',
        title: 'Measuring GFR',
        content: `A substance whose clearance equals GFR must be **freely filtered and neither reabsorbed nor secreted**. **Inulin** fits exactly, but needs an infusion. **Creatinine** is used in practice: it is produced at a steady rate from muscle and is freely filtered, though slightly secreted, so creatinine clearance slightly overestimates GFR.`,
      },
      {
        type: 'table',
        title: 'What each segment does',
        headers: ['Segment', 'Reabsorbs', 'Notes'],
        rows: [
          ['Proximal tubule', '~65% of Na⁺ and water; all glucose and amino acids; most bicarbonate', 'Isotonic reabsorption. Glucose appears in urine when its transporters saturate (blood glucose > ~10 mmol/L).'],
          ['Thick ascending limb', '~25% of Na⁺ via Na⁺/K⁺/2Cl⁻ cotransporter', 'Impermeable to water — dilutes the urine and builds the medullary gradient. Loop diuretics act here.'],
          ['Distal tubule', '~5% of Na⁺ via Na⁺/Cl⁻ cotransporter; Ca²⁺', 'Thiazide diuretics act here.'],
          ['Collecting duct', 'Na⁺ (aldosterone); water (ADH)', 'Final adjustment. Potassium-sparing diuretics act here.'],
        ],
      },
      {
        type: 'text',
        title: 'The hormones',
        content: `**ADH** (vasopressin), from the posterior pituitary, inserts **aquaporin-2** channels into collecting duct cells, letting water follow the medullary gradient out. Without it, urine stays dilute.

**Aldosterone**, from the adrenal cortex, acts on the collecting duct to **reabsorb sodium and secrete potassium** (and hydrogen ions). Water follows the sodium, raising blood volume.

**Renin**, from the juxtaglomerular cells, is released when renal perfusion falls, when less salt reaches the macula densa, or with sympathetic stimulation. It starts the cascade: angiotensinogen → angiotensin I → (via ACE, mostly in the lung) **angiotensin II**, which constricts arterioles, releases aldosterone and stimulates thirst and ADH.`,
      },
      {
        type: 'mnemonic',
        title: 'Diuretic sites, top to bottom',
        content: `Follow the tubule: **carbonic anhydrase inhibitors** (proximal) → **loop** diuretics (thick ascending limb) → **thiazides** (distal tubule) → **potassium-sparing** (collecting duct). The further along, the less sodium is left, so the weaker the effect — loops are the most powerful.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Diuretics and potassium',
        content: `Loops and thiazides deliver more sodium to the collecting duct, where it is exchanged for potassium — so both cause **hypokalaemia**. Potassium-sparing diuretics (spironolactone, amiloride) block that exchange and can cause **hyperkalaemia**, especially combined with ACE inhibitors.`,
      },
      {
        type: 'common-mistake',
        title: 'ADH vs aldosterone',
        content: `ADH moves **water alone**; aldosterone moves **sodium**, with water following. So ADH excess dilutes the blood (low sodium), while aldosterone excess expands volume with normal or high sodium and low potassium.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A patient started on furosemide for heart failure feels weak a week later. Their serum potassium is 2.9 mmol/L.',
        question: 'Explain the low potassium.',
        answer: 'Furosemide blocks sodium reabsorption in the thick ascending limb, so more sodium reaches the collecting duct. There, sodium is reabsorbed in exchange for potassium, which is lost in the urine.',
      },
    ],
    summary: [
      'GFR ~180 L/day; driven by glomerular hydrostatic pressure; kept steady by autoregulation.',
      'Inulin measures GFR exactly; creatinine approximates it.',
      'Proximal tubule reabsorbs ~65% of Na⁺ and water.',
      'ADH → aquaporins in the collecting duct; aldosterone → Na⁺ in, K⁺ out.',
      'JG cells release renin; angiotensin II constricts and releases aldosterone.',
      'Loops and thiazides cause hypokalaemia.',
    ],
    relatedLessons: ['anatomy-renal-structure', 'physiology-endocrine'],
  },

  {
    id: 'physiology-endocrine',
    subjectId: 'physiology',
    order: 5,
    title: 'Endocrine Control & Feedback Loops',
    description: 'The hypothalamic–pituitary axes, negative feedback, glucose, calcium and cortisol.',
    difficulty: 'intermediate',
    xpReward: 55,
    practice: ['physiology/endocrine'],
    objectives: [
      'Distinguish anterior and posterior pituitary hormones.',
      'Use negative feedback to tell primary from secondary endocrine disease.',
      'Describe how insulin, glucagon and PTH regulate glucose and calcium.',
      'Explain the diurnal rhythm of cortisol and why it matters for testing.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Two pituitaries in one',
        content: `The **anterior pituitary** is true gland tissue. The hypothalamus controls it with releasing hormones carried down a portal blood system. It makes **GH, prolactin, TSH, ACTH, FSH and LH**.

The **posterior pituitary** is an extension of the brain. Hypothalamic neurons make **ADH and oxytocin**, send them down their own axons, and release them directly from the posterior pituitary.`,
      },
      {
        type: 'mnemonic',
        title: 'Anterior pituitary hormones',
        content: `**"FLAT PEG"** — **F**SH, **L**H, **A**CTH, **T**SH, **P**rolactin, **E**ndorphins, **G**H. β-endorphin is cut from the same precursor (POMC) as ACTH.`,
      },
      {
        type: 'keypoint',
        title: 'Negative feedback is the diagnostic tool',
        content: `Each axis is a loop: hypothalamus → pituitary → gland → hormone, which then suppresses the hypothalamus and pituitary. That lets you locate the fault. In **primary** disease the gland fails, so its hormone is low and the pituitary hormone is **high** (feedback removed). In **secondary** disease the pituitary fails, so **both** are low.`,
      },
      {
        type: 'table',
        title: 'Reading the axis',
        headers: ['Picture', 'Gland hormone', 'Pituitary hormone', 'Example'],
        rows: [
          ['Primary hypothyroidism', 'Low T4', 'High TSH', 'Hashimoto\'s thyroiditis'],
          ['Secondary hypothyroidism', 'Low T4', 'Low or normal TSH', 'Pituitary tumour'],
          ['Primary adrenal insufficiency', 'Low cortisol', 'High ACTH', 'Addison\'s disease'],
          ['Secondary adrenal insufficiency', 'Low cortisol', 'Low ACTH', 'Stopping long-term steroids'],
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Telling Addison\'s from secondary failure',
        content: `In **primary** adrenal insufficiency, high ACTH (which shares a precursor with melanocyte-stimulating hormone) causes **hyperpigmentation**, and loss of the whole cortex removes aldosterone, causing **hyperkalaemia** and low sodium. In secondary failure, the renin–angiotensin system still drives aldosterone, so potassium is normal and there is no pigmentation.`,
      },
      {
        type: 'text',
        title: 'Glucose',
        content: `**Insulin**, from pancreatic beta cells, is the only hormone that **lowers** blood glucose. It moves glucose into muscle and fat (via GLUT4), and promotes storage as glycogen, fat and protein.

**Glucagon**, from alpha cells, raises glucose by breaking down liver glycogen and driving gluconeogenesis. Cortisol, adrenaline and growth hormone also raise glucose — the counter-regulatory hormones, which is why stress and steroids raise blood sugar.`,
      },
      {
        type: 'text',
        title: 'Calcium',
        content: `When serum calcium falls, the parathyroid glands release **PTH**. It raises calcium three ways: releasing calcium from **bone**, increasing calcium reabsorption in the **kidney**, and activating **vitamin D** in the kidney, which increases gut absorption. PTH also makes the kidney **excrete phosphate** — so it raises calcium while lowering phosphate.`,
      },
      {
        type: 'keypoint',
        title: 'Cortisol has a clock',
        content: `Cortisol follows a **diurnal rhythm**: highest in the early morning shortly after waking, lowest around midnight. A random afternoon cortisol is hard to interpret. To look for deficiency, measure it at **9 am** when it should be high; to look for excess (Cushing's), look for loss of the midnight low.`,
      },
      {
        type: 'common-mistake',
        title: '"A normal TSH rules out hypothyroidism"',
        content: `TSH is the best single screening test only because most thyroid disease is primary. In pituitary disease the TSH can be low or even normal while T4 is low — the pituitary is the thing that has failed, so it cannot raise TSH. If symptoms fit, or there is any reason to suspect pituitary disease, measure free T4 as well as TSH.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A tired, increasingly tanned woman has low blood pressure. Her sodium is 128 mmol/L and potassium 5.9 mmol/L. Her 9 am cortisol is low and her ACTH is very high.',
        question: 'Is this primary or secondary adrenal insufficiency?',
        answer: 'Primary (Addison\'s disease). Low cortisol with high ACTH means the adrenal gland itself has failed. Pigmentation from high ACTH and high potassium from lost aldosterone confirm it.',
      },
    ],
    summary: [
      'Anterior pituitary: FSH, LH, ACTH, TSH, prolactin, GH. Posterior: ADH, oxytocin.',
      'Primary failure: gland hormone low, pituitary hormone high. Secondary: both low.',
      'Insulin is the only hormone that lowers glucose.',
      'PTH raises calcium and lowers phosphate.',
      'Cortisol peaks in the early morning — test at 9 am.',
      'Addison\'s: pigmentation and hyperkalaemia.',
    ],
    relatedLessons: ['biochemistry-signal-transduction', 'biochemistry-metabolism-integration'],
  },
];
