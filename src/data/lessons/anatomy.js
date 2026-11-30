/* Anatomy lessons.
   Section types: text, keypoint, clinical-pearl, mnemonic, common-mistake,
   table, steps, case. **bold** is rendered; everything else is plain text. */

export const anatomyLessons = [
  {
    id: 'anatomy-heart',
    subjectId: 'anatomy',
    order: 1,
    title: 'The Heart: Structure & Function',
    description: 'Chambers, valves, coronary supply and the surface anatomy you will be examined on.',
    difficulty: 'intermediate',
    xpReward: 50,
    practice: ['anatomy/cardiovascular'],
    objectives: [
      'Trace blood through all four chambers and four valves in order.',
      'Explain why the left ventricle is thicker than the right.',
      'Name the coronary artery supplying each region, and predict which wall an occlusion infarcts.',
      'Locate the apex beat and the main auscultation points on the chest wall.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Position and orientation',
        content: `The heart sits in the **middle mediastinum**, enclosed in the pericardium, with about two-thirds of its mass to the left of the midline. It is rotated so that the **right ventricle forms most of the anterior surface** and the left ventricle forms the apex and most of the inferior-left border. This rotation matters clinically: a penetrating wound just left of the sternum is most likely to enter the right ventricle, not the left.

The **base** of the heart (its posterior surface, mostly left atrium) faces backwards toward the oesophagus — which is why an enlarged left atrium in mitral stenosis can compress the oesophagus and cause difficulty swallowing, and why transoesophageal echo gives such a clear view of it.`,
      },
      {
        type: 'steps',
        title: 'The path of blood',
        intro: 'Two pumps in series. Each step below passes through a valve that stops backflow.',
        items: [
          { label: 'Right atrium', detail: 'Receives deoxygenated blood from the superior and inferior venae cavae and the coronary sinus.' },
          { label: 'Tricuspid valve → right ventricle', detail: 'Three leaflets, anchored by chordae tendineae to papillary muscles that tense during systole so the leaflets do not evert.' },
          { label: 'Pulmonary valve → pulmonary trunk', detail: 'To the lungs at low pressure, roughly 25/10 mmHg.' },
          { label: 'Left atrium', detail: 'Receives oxygenated blood from four pulmonary veins.' },
          { label: 'Mitral valve → left ventricle', detail: 'The only valve with two leaflets (hence "bicuspid").' },
          { label: 'Aortic valve → aorta', detail: 'Out to the whole body at roughly 120/80 mmHg. The coronary arteries arise just above this valve.' },
        ],
      },
      {
        type: 'mnemonic',
        title: 'Valve order',
        content: `**"Try Pulling My Aorta"** — Tricuspid, Pulmonary, Mitral, Aortic: the order blood meets them.`,
      },
      {
        type: 'keypoint',
        title: 'Why the left ventricle is three times thicker',
        content: `Wall thickness follows workload. The left ventricle must generate about **120 mmHg** to drive blood through the high-resistance systemic circulation; the right ventricle needs only about **25 mmHg** for the low-resistance lungs. Muscle that works harder hypertrophies, so the LV wall is roughly 10–15 mm against 3–5 mm on the right. Both ventricles still eject the **same volume** each beat — if they did not, blood would pool in one circuit within minutes.`,
      },
      {
        type: 'table',
        title: 'Coronary arteries and what they supply',
        headers: ['Artery', 'Main territory', 'Occlusion typically causes'],
        rows: [
          ['Left anterior descending (LAD)', 'Anterior LV wall, anterior two-thirds of septum, apex', 'Anterior MI — the largest, most dangerous territory ("widow-maker")'],
          ['Left circumflex', 'Lateral and posterior LV wall', 'Lateral MI'],
          ['Right coronary (RCA)', 'Right ventricle, inferior LV wall, SA node (~60%), AV node (~80%)', 'Inferior MI, often with bradycardia or heart block'],
        ],
        caption: 'Venous blood from the myocardium drains through the coronary sinus into the right atrium.',
      },
      {
        type: 'clinical-pearl',
        title: 'Why inferior MIs slow the heart',
        content: `Because the RCA usually supplies both the SA and AV nodes, an inferior MI commonly presents with **sinus bradycardia or AV block**. When you see ST elevation in leads II, III and aVF with a slow rate, think RCA.`,
      },
      {
        type: 'text',
        title: 'Surface anatomy you will use',
        content: `The **apex beat** is normally felt in the **5th intercostal space in the midclavicular line**. Displacement laterally or downward suggests a dilated left ventricle.

Each valve is best heard not over itself but downstream, where its sound is carried: aortic at the **2nd right intercostal space**, pulmonary at the **2nd left**, tricuspid at the **left lower sternal edge**, mitral at the **apex**.`,
      },
      {
        type: 'text',
        title: 'Fetal remnants',
        content: `Before birth, the **ductus arteriosus** shunts blood from the pulmonary trunk to the aorta, bypassing the unexpanded lungs. It closes after birth and becomes the **ligamentum arteriosum**. The left recurrent laryngeal nerve hooks beneath it, which is why an aortic arch aneurysm can present with a hoarse voice. The **foramen ovale** between the atria closes to leave the fossa ovalis.`,
      },
      {
        type: 'common-mistake',
        title: 'Mitral vs tricuspid',
        content: `Students swap them under pressure. Anchor it once: **tri-cuspid is on the right** (both contain "r" and "i"), the mitral is on the left and has two cusps, like a bishop's mitre seen side-on.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A 62-year-old man has crushing chest pain. His ECG shows ST elevation in leads V1–V4. His heart rate is 92.',
        question: 'Which coronary artery is most likely occluded, and which part of the heart is at risk?',
        answer: 'The left anterior descending artery. V1–V4 look at the anterior wall and septum, the LAD\'s territory. This is the largest territory, so prompt reperfusion matters most here.',
      },
    ],
    summary: [
      'Blood path: RA → tricuspid → RV → pulmonary → lungs → LA → mitral → LV → aortic.',
      'LV wall ≈ 3× RV wall because it pumps against systemic, not pulmonary, resistance.',
      'LAD = anterior wall and septum; RCA = inferior wall plus SA/AV nodes; circumflex = lateral wall.',
      'Coronary sinus drains into the right atrium.',
      'Apex beat: 5th intercostal space, midclavicular line.',
      'Ductus arteriosus → ligamentum arteriosum.',
    ],
    relatedLessons: ['anatomy-blood-vessels', 'physiology-cardiac-cycle'],
  },

  {
    id: 'anatomy-blood-vessels',
    subjectId: 'anatomy',
    order: 2,
    title: 'Blood Vessels: Arteries, Veins, & Capillaries',
    description: 'How vessel structure matches function, from the aorta to the capillary bed and back.',
    difficulty: 'beginner',
    xpReward: 30,
    practice: ['anatomy/cardiovascular'],
    objectives: [
      'Describe the three layers of a vessel wall and how they differ between arteries and veins.',
      'Explain why arterioles, not the aorta, control blood pressure.',
      'Describe the forces that move fluid across a capillary wall.',
      'Explain how veins return blood to the heart against gravity.',
    ],
    sections: [
      {
        type: 'text',
        title: 'One circuit, two directions',
        content: `Arteries carry blood **away from the heart**; veins carry it **toward the heart**. Oxygen content does not define them: the pulmonary arteries carry deoxygenated blood and the pulmonary veins carry oxygenated blood. If you remember direction rather than colour, you will never be caught out.

Between them sits the **capillary bed**, where all exchange happens. Everything else in the vascular system exists to deliver blood to capillaries at the right pressure and to bring it back.`,
      },
      {
        type: 'table',
        title: 'Vessel wall structure',
        headers: ['Layer', 'Made of', 'In arteries', 'In veins'],
        rows: [
          ['Tunica intima', 'Endothelium on a basement membrane', 'Smooth lining; damage here starts atherosclerosis', 'Forms valves in limb veins'],
          ['Tunica media', 'Smooth muscle and elastic tissue', 'Thick — resists and regulates pressure', 'Thin'],
          ['Tunica adventitia', 'Connective tissue', 'Moderate', 'The thickest layer'],
        ],
      },
      {
        type: 'steps',
        title: 'From the heart outward',
        items: [
          { label: 'Elastic arteries (aorta)', detail: 'Stretch during systole and recoil in diastole, turning pulsatile ejection into continuous flow — the "Windkessel" effect.' },
          { label: 'Muscular arteries', detail: 'Distribute blood to organs; their smooth muscle adjusts flow to each region.' },
          { label: 'Arterioles', detail: 'The resistance vessels. Small changes in their radius change resistance enormously, so they set blood pressure and decide which beds are perfused.' },
          { label: 'Capillaries', detail: 'A single layer of endothelium; the only place gas and nutrient exchange occurs.' },
          { label: 'Venules and veins', detail: 'Thin-walled and distensible, they hold about two-thirds of the blood volume at any moment.' },
        ],
      },
      {
        type: 'keypoint',
        title: 'Why radius dominates resistance',
        content: `Resistance to flow is proportional to **1 / radius⁴** (Poiseuille). Halve an arteriole's radius and its resistance rises **sixteenfold**. That is why arterioles, not large arteries, are the control point for blood pressure — and why drugs that relax arteriolar smooth muscle lower it so effectively.`,
      },
      {
        type: 'text',
        title: 'Capillary exchange: Starling forces',
        content: `Two pressures act across the capillary wall. **Hydrostatic pressure** pushes fluid out; **oncotic pressure** from plasma proteins, chiefly albumin, pulls it back in. At the arterial end hydrostatic pressure wins and fluid leaves; along the capillary it falls, and most fluid is drawn back. The small net excess is collected by the **lymphatics**.

Oedema is what happens when this balance fails: raised venous pressure in heart failure, low albumin in liver disease or nephrotic syndrome, leaky capillaries in inflammation, or blocked lymphatics.`,
      },
      {
        type: 'text',
        title: 'Getting blood back uphill',
        content: `Venous pressure in the legs is too low to lift blood to the heart unaided. Three mechanisms help: **one-way valves** that stop backflow, the **skeletal muscle pump** squeezing deep veins when the calves contract, and the **respiratory pump**, as falling thoracic pressure on inspiration draws blood toward the chest.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Immobility and clots',
        content: `Remove the muscle pump — a long flight, bed rest after surgery — and blood stagnates in the deep leg veins. That **stasis** is one arm of Virchow's triad and the reason post-operative patients are mobilised early and given thromboprophylaxis.`,
      },
      {
        type: 'mnemonic',
        title: 'Direction, not colour',
        content: `**A for Artery, A for Away.** Arteries go away from the heart, whatever their oxygen content.`,
      },
      {
        type: 'common-mistake',
        title: '"Arteries carry oxygenated blood"',
        content: `True for the systemic circuit only. Exam questions on the pulmonary circulation are designed to catch this. Define vessels by direction.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A woman with liver cirrhosis has swollen ankles and fluid in her abdomen. Her blood pressure is normal. Her serum albumin is very low.',
        question: 'Which Starling force has changed, and why does fluid accumulate?',
        answer: 'Plasma oncotic pressure has fallen because the failing liver makes too little albumin. Less fluid is drawn back into the capillaries, so it accumulates in the tissues and peritoneal cavity.',
      },
    ],
    summary: [
      'Arteries go away from the heart, veins toward it — defined by direction, not oxygen.',
      'Arteries have a thick tunica media; veins have a thick adventitia and, in the limbs, valves.',
      'Arterioles set blood pressure: resistance ∝ 1/r⁴.',
      'Capillaries are the only exchange site; hydrostatic pressure pushes out, oncotic pressure pulls in.',
      'Veins hold about two-thirds of the blood; valves and the muscle pump return it.',
    ],
    relatedLessons: ['anatomy-heart', 'pathology-hemodynamics'],
  },

  {
    id: 'anatomy-nervous-system',
    subjectId: 'anatomy',
    order: 3,
    title: 'Organisation of the Nervous System',
    description: 'CNS and PNS, the lobes of the brain, cranial nerves and the long tracts that cross.',
    difficulty: 'beginner',
    xpReward: 35,
    practice: ['anatomy/neuroanatomy'],
    objectives: [
      'Distinguish the central and peripheral nervous systems and their subdivisions.',
      'Name the functions of each cerebral lobe and the two language areas.',
      'List the twelve cranial nerves in order.',
      'Explain where motor and sensory tracts cross, and why that decides which side a lesion affects.',
    ],
    sections: [
      {
        type: 'text',
        title: 'The two divisions',
        content: `The **central nervous system (CNS)** is the brain and spinal cord. Everything outside it — the 12 pairs of cranial nerves, 31 pairs of spinal nerves and their branches — is the **peripheral nervous system (PNS)**.

The PNS is split by function. The **somatic** system controls skeletal muscle and carries conscious sensation. The **autonomic** system controls smooth muscle, cardiac muscle and glands, and has sympathetic and parasympathetic divisions that usually oppose each other.`,
      },
      {
        type: 'table',
        title: 'The cerebral lobes',
        headers: ['Lobe', 'Key functions', 'Damage causes'],
        rows: [
          ['Frontal', 'Planning, personality, voluntary movement (precentral gyrus), expressive speech (Broca\'s area)', 'Disinhibition, contralateral weakness, non-fluent aphasia'],
          ['Parietal', 'Somatic sensation (postcentral gyrus), spatial awareness', 'Contralateral sensory loss, neglect (usually right parietal)'],
          ['Temporal', 'Hearing, memory (hippocampus), language comprehension (Wernicke\'s area)', 'Memory loss, fluent aphasia with poor comprehension'],
          ['Occipital', 'Vision (primary visual cortex around the calcarine sulcus)', 'Contralateral visual field loss'],
        ],
      },
      {
        type: 'keypoint',
        title: 'Broca vs Wernicke',
        content: `**Broca's aphasia** (inferior frontal gyrus) is expressive: speech is slow, effortful and broken, but comprehension is largely preserved, and patients know something is wrong. **Wernicke's aphasia** (superior temporal gyrus) is receptive: speech flows fluently but makes little sense, comprehension is poor, and patients are often unaware. Both are usually in the left, dominant, hemisphere.`,
      },
      {
        type: 'mnemonic',
        title: 'The twelve cranial nerves',
        content: `**"Oh Oh Oh To Touch And Feel Very Good Velvet, AH!"** — Olfactory (I), Optic (II), Oculomotor (III), Trochlear (IV), Trigeminal (V), Abducens (VI), Facial (VII), Vestibulocochlear (VIII), Glossopharyngeal (IX), Vagus (X), Accessory (XI), Hypoglossal (XII).`,
      },
      {
        type: 'clinical-pearl',
        title: 'The pupillary light reflex',
        content: `Shine a light in one eye and both pupils constrict. The **afferent** limb is the optic nerve (II); the **efferent** limb is the parasympathetic fibres of the oculomotor nerve (III). A blown, unreactive pupil after head injury suggests CN III is being compressed — an emergency sign of raised intracranial pressure.`,
      },
      {
        type: 'text',
        title: 'Tracts that cross',
        content: `Long tracts decussate, which is why the left brain controls the right body. **Where** they cross is what lets you localise a lesion.

The **corticospinal tract** (voluntary movement) crosses at the **medullary pyramids**. A lesion above the medulla causes weakness on the opposite side; below it, on the same side.

The **dorsal columns** (fine touch, vibration, proprioception) ascend on the same side and cross in the medulla. The **spinothalamic tract** (pain and temperature) crosses within one or two segments of entering the cord. So a hemisection of the cord — Brown-Séquard syndrome — gives same-side weakness and loss of vibration sense, but opposite-side loss of pain and temperature.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Where to do a lumbar puncture',
        content: `In adults the spinal cord ends at about **L1–L2**, as the conus medullaris. Below that, the canal contains only nerve roots (the cauda equina), which float aside from a needle. Lumbar puncture is therefore done at **L3–L4 or L4–L5**, found by the line joining the iliac crests (about L4).`,
      },
      {
        type: 'common-mistake',
        title: '"All sensation crosses at the same level"',
        content: `It doesn't. Pain and temperature cross almost immediately in the cord; fine touch and proprioception cross only in the medulla. Mixing these up is the commonest error in spinal cord lesion questions.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'After a stroke, a right-handed woman understands everything said to her but struggles to get words out. Her right arm is weak.',
        question: 'Which area of the brain is affected?',
        answer: 'The left inferior frontal lobe — Broca\'s area plus the adjacent motor cortex. Non-fluent speech with intact comprehension is Broca\'s aphasia, and the right arm weakness fits a left hemisphere lesion above the pyramidal decussation.',
      },
    ],
    summary: [
      'CNS = brain + spinal cord; PNS = 12 cranial + 31 spinal nerve pairs.',
      'Occipital lobe = vision; Broca (frontal) = expressive speech; Wernicke (temporal) = comprehension.',
      'Pupillary light reflex: afferent CN II, efferent CN III.',
      'Corticospinal tract crosses at the medullary pyramids.',
      'Spinothalamic (pain, temperature) crosses early in the cord; dorsal columns cross in the medulla.',
      'Adult cord ends at L1–L2; lumbar puncture at L3–L4 or below.',
    ],
    relatedLessons: ['physiology-action-potential', 'pharmacology-autonomic-drugs'],
  },

  {
    id: 'anatomy-musculoskeletal',
    subjectId: 'anatomy',
    order: 4,
    title: 'Bone, Joints & Skeletal Muscle',
    description: 'The skeleton, joint types, the rotator cuff, the knee ligaments and the nerves most often injured.',
    difficulty: 'beginner',
    xpReward: 40,
    practice: ['anatomy/musculoskeletal'],
    objectives: [
      'Classify joints by structure and movement.',
      'Name the rotator cuff muscles and the one most often torn.',
      'Describe what each cruciate ligament prevents and how it is tested.',
      'Predict the deficit from injury to the axillary, radial and median nerves.',
    ],
    sections: [
      {
        type: 'text',
        title: 'The skeleton',
        content: `The adult skeleton has **206 bones**; a newborn has around 270, and several fuse during growth. The **femur** is the longest and strongest. Bone is a living tissue: osteoblasts lay down matrix, osteoclasts resorb it, and the balance between them is set by mechanical load and by hormones such as parathyroid hormone, calcitriol and oestrogen.

Long bones grow in length at the **epiphyseal (growth) plates**. A fracture through a growth plate in a child can stop that bone growing, which is why these injuries are taken seriously.`,
      },
      {
        type: 'table',
        title: 'Types of joint',
        headers: ['Type', 'Movement', 'Examples'],
        rows: [
          ['Fibrous', 'Almost none', 'Skull sutures'],
          ['Cartilaginous', 'Slight', 'Intervertebral discs, pubic symphysis'],
          ['Synovial — hinge', 'One plane (flexion/extension)', 'Elbow, knee (with slight rotation)'],
          ['Synovial — ball and socket', 'All planes', 'Shoulder, hip'],
          ['Synovial — pivot', 'Rotation', 'Atlanto-axial joint, proximal radio-ulnar joint'],
        ],
      },
      {
        type: 'keypoint',
        title: 'The shoulder trades stability for range',
        content: `The glenohumeral joint has a shallow socket, so it moves through more range than any other joint — and dislocates more often. Stability comes largely from muscle: the **rotator cuff** holds the humeral head into the glenoid.`,
      },
      {
        type: 'mnemonic',
        title: 'Rotator cuff: SITS',
        content: `**S**upraspinatus (initiates abduction), **I**nfraspinatus and **T**eres minor (external rotation), **S**ubscapularis (internal rotation). Supraspinatus is the most commonly torn, because its tendon passes under the acromion and is pinched there.`,
      },
      {
        type: 'text',
        title: 'The knee',
        content: `The knee is mainly a hinge, stabilised by four ligaments. The **anterior cruciate ligament (ACL)** stops the tibia sliding forward on the femur; the **posterior cruciate (PCL)** stops it sliding back. The medial and lateral collateral ligaments resist sideways stress.

The ACL is classically torn by a twisting, non-contact injury — landing awkwardly or pivoting — often with a pop and rapid swelling from bleeding into the joint. It is tested with the **anterior drawer** and **Lachman** tests, both of which look for excess forward movement of the tibia.`,
      },
      {
        type: 'table',
        title: 'Nerves at risk — and what you see',
        headers: ['Nerve', 'Classic injury', 'Deficit'],
        rows: [
          ['Axillary', 'Anterior shoulder dislocation; fracture of the surgical neck of the humerus', 'Weak deltoid (abduction), numb patch over the lateral shoulder ("regimental badge")'],
          ['Radial', 'Mid-shaft humeral fracture (nerve runs in the spiral groove)', 'Wrist drop'],
          ['Median', 'Compression in the carpal tunnel', 'Tingling in the thumb, index, middle and half of ring finger; thenar wasting'],
          ['Ulnar', 'Elbow injury (medial epicondyle)', 'Claw hand, weak finger abduction'],
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Check the nerve before you reduce',
        content: `Always test and document axillary nerve function — sensation over the lateral shoulder — **before** reducing a dislocated shoulder, and again after. Otherwise you cannot tell whether a deficit was caused by the injury or by the reduction.`,
      },
      {
        type: 'common-mistake',
        title: 'Which cruciate does what',
        content: `The name gives it away: each cruciate is named for where it attaches on the **tibia**. The anterior cruciate attaches anteriorly on the tibia and stops the tibia moving **anteriorly**.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A man falls onto his outstretched arm and fractures the middle of his humerus. Afterwards he cannot lift his wrist.',
        question: 'Which nerve is injured, and why at this site?',
        answer: 'The radial nerve. It winds around the back of the humeral shaft in the spiral groove, so a mid-shaft fracture puts it at risk. It supplies the wrist extensors, hence wrist drop.',
      },
    ],
    summary: [
      '206 bones in the adult; femur is the longest.',
      'Knee = hinge; shoulder and hip = ball and socket.',
      'Rotator cuff = SITS; supraspinatus tears most often.',
      'ACL stops anterior tibial translation (anterior drawer, Lachman).',
      'Axillary nerve — shoulder dislocation; radial — mid-shaft humerus (wrist drop); median — carpal tunnel.',
    ],
    relatedLessons: ['anatomy-nervous-system'],
  },

  {
    id: 'anatomy-renal-structure',
    subjectId: 'anatomy',
    order: 5,
    title: 'Kidney & Urinary Tract Anatomy',
    description: 'Where the kidneys sit, their internal structure, the nephron, and the course of the ureter.',
    difficulty: 'intermediate',
    xpReward: 45,
    practice: ['physiology/renal', 'anatomy/thorax-abdomen'],
    objectives: [
      'Describe the position and relations of the kidneys.',
      'Identify cortex, medulla, pyramids and calyces, and say what happens in each.',
      'Name the parts of the nephron in order.',
      'Locate the three places where kidney stones usually get stuck.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Position and relations',
        content: `The kidneys are **retroperitoneal**, lying on the posterior abdominal wall from roughly **T12 to L3**. The right kidney sits slightly lower than the left because the liver occupies the space above it. Each is surrounded by perirenal fat and fascia, and topped by an adrenal gland.

Because they lie against the diaphragm, the kidneys move down 2–3 cm on deep inspiration — which is how a lower pole can sometimes be felt in a thin patient. The 12th rib crosses the back of each kidney, so a fracture there can injure it.`,
      },
      {
        type: 'text',
        title: 'Inside the kidney',
        content: `Cut a kidney in half and you see an outer **cortex** and an inner **medulla** made of 8–18 cone-shaped **pyramids**. The glomeruli sit in the cortex. The loops of Henle and collecting ducts run down through the pyramids, where a rising salt gradient lets the kidney concentrate urine.

Each pyramid drains through its tip, the papilla, into a **minor calyx**. Minor calyces join into major calyces, which join to form the **renal pelvis**, which narrows into the ureter at the hilum. The renal artery, vein and pelvis all enter or leave at the hilum.`,
      },
      {
        type: 'steps',
        title: 'The nephron, in order',
        intro: 'About a million per kidney. Follow the filtrate:',
        items: [
          { label: 'Glomerulus and Bowman\'s capsule', detail: 'Blood is filtered; cells and large proteins stay behind.' },
          { label: 'Proximal convoluted tubule', detail: 'Reabsorbs about two-thirds of filtered sodium and water, and nearly all glucose and amino acids.' },
          { label: 'Loop of Henle', detail: 'Builds the salt gradient in the medulla. The thick ascending limb pumps out salt but is impermeable to water.' },
          { label: 'Distal convoluted tubule', detail: 'Fine-tunes sodium and calcium; site of action of thiazide diuretics.' },
          { label: 'Collecting duct', detail: 'Water reabsorption controlled by ADH; sodium and potassium handling controlled by aldosterone.' },
        ],
      },
      {
        type: 'keypoint',
        title: 'The juxtaglomerular apparatus',
        content: `Where the distal tubule touches its own glomerulus, two cell types meet. **Macula densa** cells sense the salt content of the tubular fluid. **Juxtaglomerular (granular) cells** in the afferent arteriole release **renin** when perfusion pressure or salt delivery falls, starting the renin–angiotensin–aldosterone system.`,
      },
      {
        type: 'text',
        title: 'The ureter and its narrow points',
        content: `Each ureter is about 25 cm long. It runs down on psoas, crosses the pelvic brim over the bifurcation of the common iliac artery, and enters the bladder obliquely. That oblique path acts as a valve: as the bladder fills, it squeezes the ureter shut and prevents reflux.

The ureter narrows at three points where stones lodge: the **pelviureteric junction**, where it **crosses the pelvic brim**, and the **vesicoureteric junction** (the narrowest).`,
      },
      {
        type: 'clinical-pearl',
        title: 'Loin to groin',
        content: `Ureteric colic is felt along the course of the ureter, from the loin toward the groin, because the ureter's pain fibres enter the cord at T11–L2. As a stone moves down, the pain moves with it.`,
      },
      {
        type: 'common-mistake',
        title: '"The kidneys are in the abdomen like the gut"',
        content: `They are behind the peritoneum, not within it. That is why renal pain is felt in the back and flank, and why the kidneys can be reached surgically from behind without opening the peritoneal cavity.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A man has severe pain from his left loin to his groin, and blood in his urine. A CT scan shows a 5 mm stone at the narrowest point of the ureter.',
        question: 'Where exactly is the stone?',
        answer: 'At the vesicoureteric junction, where the ureter enters the bladder. It is the narrowest of the three constrictions.',
      },
    ],
    summary: [
      'Kidneys are retroperitoneal at T12–L3; the right sits lower.',
      'Cortex holds glomeruli; medulla holds pyramids with loops and collecting ducts.',
      'Nephron: glomerulus → PCT → loop of Henle → DCT → collecting duct.',
      'JG cells release renin; the macula densa senses tubular salt.',
      'Stones lodge at the PUJ, the pelvic brim and the VUJ (narrowest).',
    ],
    relatedLessons: ['physiology-renal-filtration'],
  },
];
