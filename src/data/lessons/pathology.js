/* Pathology lessons. */

export const pathologyLessons = [
  {
    id: 'pathology-inflammation',
    subjectId: 'pathology',
    order: 1,
    title: 'Acute vs Chronic Inflammation',
    description: 'The vascular and cellular events of acute inflammation, its mediators, and how it becomes chronic.',
    difficulty: 'intermediate',
    xpReward: 45,
    practice: ['pathology/inflammation'],
    objectives: [
      'Explain each cardinal sign of acute inflammation from its underlying mechanism.',
      'Describe the sequence by which neutrophils leave the blood.',
      'Name the key mediators and what each does.',
      'Distinguish acute from chronic inflammation, and define a granuloma.',
    ],
    sections: [
      {
        type: 'text',
        title: 'What inflammation is for',
        content: `Inflammation is the body's response to injury or infection: it brings fluid, proteins and white cells to where they are needed, to eliminate the cause and clear dead tissue so repair can begin. It is protective — but the same machinery, switched on in the wrong place or for too long, causes much of human disease, from asthma to rheumatoid arthritis.`,
      },
      {
        type: 'table',
        title: 'The cardinal signs, explained',
        headers: ['Sign', 'Latin', 'Caused by'],
        rows: [
          ['Redness', 'Rubor', 'Arteriolar dilation increasing blood flow'],
          ['Heat', 'Calor', 'Increased blood flow; fever mediators'],
          ['Swelling', 'Tumor', 'Leaky venules letting protein-rich fluid (exudate) escape'],
          ['Pain', 'Dolor', 'Bradykinin and prostaglandins sensitising nerve endings'],
          ['Loss of function', 'Functio laesa', 'Pain and swelling together'],
        ],
      },
      {
        type: 'text',
        title: 'The vascular phase',
        content: `Within seconds, **histamine** released from mast cells dilates arterioles and makes post-capillary venules leaky — the wheal and flare of a nettle sting. Bradykinin, prostaglandins and leukotrienes sustain and extend the response.

Fluid leaves the vessels, carrying proteins such as fibrinogen. This **exudate** dilutes toxins, brings antibodies and complement, and lays down fibrin as a scaffold. Because blood left behind is concentrated and flows slowly, white cells drift to the vessel wall.`,
      },
      {
        type: 'steps',
        title: 'How neutrophils get to the tissue',
        intro: 'Neutrophils dominate the first 24–48 hours.',
        items: [
          { label: 'Margination and rolling', detail: 'Slowed flow pushes neutrophils to the wall, where selectins on the endothelium catch and release them so they roll.' },
          { label: 'Firm adhesion', detail: 'Chemokines activate neutrophil integrins, which bind tightly to adhesion molecules on the endothelium.' },
          { label: 'Transmigration', detail: 'Neutrophils squeeze between endothelial cells into the tissue.' },
          { label: 'Chemotaxis', detail: 'They crawl along chemical gradients — bacterial products, C5a, leukotriene B4 — toward the source.' },
          { label: 'Phagocytosis and killing', detail: 'They engulf microbes, especially those coated (opsonised) with antibody or C3b, and kill them with enzymes and reactive oxygen species.' },
        ],
      },
      {
        type: 'keypoint',
        title: 'Mediators that matter in exams',
        content: `**Histamine** — immediate vasodilation and permeability. **Prostaglandins** — vasodilation, pain and fever (the target of NSAIDs). **Leukotrienes** — bronchoconstriction and permeability; LTB4 attracts neutrophils. **IL-1 and TNF-α** — fever and the systemic acute-phase response, acting on the hypothalamus via prostaglandin E2. **C5a** — chemotaxis; **C3b** — opsonisation.`,
      },
      {
        type: 'text',
        title: 'Chronic inflammation',
        content: `When the cause persists — an infection the body cannot clear, a foreign body, autoimmunity — inflammation becomes **chronic**. The infiltrate changes to **macrophages, lymphocytes and plasma cells**, and tissue destruction and attempted repair (fibrosis, new vessels) go on at the same time.

A **granuloma** is a distinctive form: an organised collection of activated macrophages, called **epithelioid cells**, often with multinucleated giant cells, walling off something that cannot be destroyed. Causes include tuberculosis (classically with central **caseous necrosis**), sarcoidosis (non-caseating), Crohn's disease and some fungal infections.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Reading the blood count',
        content: `A raised neutrophil count points to acute bacterial infection. Raised lymphocytes suggest viral infection, raised eosinophils allergy or parasites. CRP, made by the liver under IL-6 stimulation, rises within hours and falls quickly, making it useful for tracking response to treatment.`,
      },
      {
        type: 'common-mistake',
        title: 'Pallor is not a sign',
        content: `Inflammation brings more blood, not less. A pale, cold area suggests reduced blood supply — ischaemia — which is a different process entirely.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A lymph node biopsy from a man with a long cough shows collections of epithelioid macrophages and giant cells surrounding areas of cheese-like necrosis.',
        question: 'What is this structure, and what is the most likely cause?',
        answer: 'Caseating granulomas. Central caseous necrosis within granulomas is characteristic of tuberculosis.',
      },
    ],
    summary: [
      'Cardinal signs: rubor, calor, tumor, dolor, functio laesa — pallor is not one.',
      'Histamine causes the immediate vasodilation and leak.',
      'Neutrophils arrive first: rolling → adhesion → transmigration → chemotaxis.',
      'IL-1 and TNF-α cause fever via prostaglandin E2.',
      'Chronic inflammation: macrophages, lymphocytes, plasma cells.',
      'Granuloma = organised epithelioid macrophages; caseating suggests TB.',
    ],
    relatedLessons: ['pathology-cell-injury', 'microbiology-immune-response'],
  },

  {
    id: 'pathology-neoplasia',
    subjectId: 'pathology',
    order: 2,
    title: 'Introduction to Neoplasia',
    description: 'Benign vs malignant, naming tumours, the genes behind cancer, spread, grade and stage.',
    difficulty: 'advanced',
    xpReward: 65,
    practice: ['pathology/neoplasia'],
    objectives: [
      'Distinguish benign from malignant tumours, and name a tumour from its tissue of origin.',
      'Explain the roles of oncogenes and tumour suppressor genes.',
      'Describe the routes of spread and which tumours favour each.',
      'Distinguish grade from stage.',
    ],
    sections: [
      {
        type: 'text',
        title: 'What a neoplasm is',
        content: `A **neoplasm** is an abnormal growth that continues after the stimulus that started it has gone, because its cells have escaped normal growth control. That autonomy is what separates it from hyperplasia, which stops when the stimulus is removed.`,
      },
      {
        type: 'table',
        title: 'Benign vs malignant',
        headers: ['Feature', 'Benign', 'Malignant'],
        rows: [
          ['Invasion', 'No — often encapsulated', 'Yes — through basement membrane'],
          ['Metastasis', 'Never', 'Possible'],
          ['Differentiation', 'Closely resembles the tissue of origin', 'Ranges from well to poorly differentiated'],
          ['Growth', 'Usually slow', 'Often rapid'],
        ],
        caption: 'Invasion and metastasis are the defining features. Size and speed are not.',
      },
      {
        type: 'keypoint',
        title: 'Naming tumours',
        content: `Benign tumours take **-oma**: adenoma (glandular epithelium), lipoma (fat), leiomyoma (smooth muscle). Malignant epithelial tumours are **carcinomas** — adenocarcinoma, squamous cell carcinoma. Malignant mesenchymal (connective tissue) tumours are **sarcomas** — liposarcoma, osteosarcoma. Some names break the rule: lymphoma, melanoma and mesothelioma are all malignant.`,
      },
      {
        type: 'text',
        title: 'The genes behind cancer',
        content: `Cancer is a genetic disease of cells, needing several mutations to accumulate. Two groups of genes matter most.

**Oncogenes** are mutated, overactive versions of normal growth-promoting genes (proto-oncogenes) — an accelerator stuck down. One mutated copy is enough. Examples: **RAS**, **HER2**, and **BCR-ABL**, made by the **t(9;22) Philadelphia translocation** in chronic myeloid leukaemia.

**Tumour suppressor genes** normally brake growth or trigger repair; cancer requires **both copies** to be lost — Knudson's "two-hit" hypothesis. **p53**, the "guardian of the genome", halts the cell cycle for DNA repair or triggers apoptosis; it is mutated in over half of human cancers. **RB** controls the G1–S checkpoint.`,
      },
      {
        type: 'clinical-pearl',
        title: 'A targeted therapy that changed outcomes',
        content: `The BCR-ABL protein is a constantly active tyrosine kinase. **Imatinib** blocks it specifically, turning chronic myeloid leukaemia from a fatal disease into one most patients live with long-term. It is the model for targeting the actual molecular driver of a cancer.`,
      },
      {
        type: 'steps',
        title: 'How cancers spread',
        items: [
          { label: 'Local invasion', detail: 'Into surrounding tissue, breaking through basement membrane.' },
          { label: 'Lymphatic', detail: 'Typical of carcinomas, first to regional lymph nodes — which is why nodes are sampled to stage breast and bowel cancer.' },
          { label: 'Haematogenous', detail: 'Typical of sarcomas. Spread follows venous drainage: gut tumours reach the liver via the portal vein; most others reach the lungs first.' },
          { label: 'Transcoelomic', detail: 'Across body cavities, such as ovarian cancer seeding the peritoneum.' },
        ],
      },
      {
        type: 'keypoint',
        title: 'Grade vs stage',
        content: `**Grade** describes the cells: how differentiated they look under the microscope. **Stage** describes the extent: tumour size, node involvement and metastasis (**TNM**). Stage generally predicts outcome better than grade, and it drives treatment decisions.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Tumour markers monitor, they rarely diagnose',
        content: `Markers such as **PSA** (prostate), **CA-125** (ovary), **CEA** (bowel) and **AFP** (liver, germ cell tumours) can be raised by benign conditions and normal in early cancer. Their main use is tracking a known cancer's response to treatment and detecting recurrence, not diagnosing it on their own.`,
      },
      {
        type: 'common-mistake',
        title: '"Benign means harmless"',
        content: `A benign tumour can still kill by where it is — a meningioma compressing the brainstem — or by what it secretes, such as a pituitary adenoma producing excess hormone.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A colon cancer is reported as "moderately differentiated", invading through the bowel wall, with 3 of 18 lymph nodes involved, and no distant spread.',
        question: 'Which parts of that report are grade and which are stage?',
        answer: '"Moderately differentiated" is the grade. Depth of invasion, nodal involvement (3/18) and no metastasis are the stage (T, N and M).',
      },
    ],
    summary: [
      'Malignancy is defined by invasion and metastasis.',
      'Carcinoma = epithelial; sarcoma = mesenchymal.',
      'Oncogenes need one hit (RAS, HER2, BCR-ABL); tumour suppressors need two (p53, RB).',
      'Philadelphia chromosome = t(9;22) = BCR-ABL in CML.',
      'Carcinomas spread via lymphatics; sarcomas via blood.',
      'Grade = differentiation; stage = extent (TNM).',
    ],
    relatedLessons: ['pathology-cell-injury', 'biochemistry-dna-replication'],
  },

  {
    id: 'pathology-cell-injury',
    subjectId: 'pathology',
    order: 3,
    title: 'Cell Injury, Necrosis & Apoptosis',
    description: 'How cells adapt, when injury becomes irreversible, the patterns of necrosis, and programmed death.',
    difficulty: 'intermediate',
    xpReward: 50,
    practice: ['pathology/cell-injury'],
    objectives: [
      'Define the four cellular adaptations with an example of each.',
      'Distinguish reversible from irreversible injury.',
      'Match each pattern of necrosis to its typical setting.',
      'Contrast necrosis with apoptosis.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Adaptation comes first',
        content: `Faced with stress, a cell first tries to adapt. If the stress exceeds what it can adapt to, it is injured; if the injury is severe or prolonged, it dies. Adaptations are reversible when the stress is removed.

Injury has a short list of causes worth knowing: **hypoxia** (the commonest), toxins and drugs, infection, immune reactions, physical injury (heat, cold, radiation, trauma), nutritional deficiency and genetic defects.`,
      },
      {
        type: 'table',
        title: 'The four adaptations',
        headers: ['Adaptation', 'Meaning', 'Example'],
        rows: [
          ['Hypertrophy', 'Cells get bigger', 'Left ventricle in hypertension — heart muscle cannot divide'],
          ['Hyperplasia', 'Cells increase in number', 'Endometrium under oestrogen'],
          ['Atrophy', 'Cells shrink', 'Muscle wasting after immobilisation'],
          ['Metaplasia', 'One mature cell type replaced by another', 'Barrett\'s oesophagus: squamous → glandular under acid reflux'],
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Metaplasia can be a step toward cancer',
        content: `Metaplasia is reversible, but the new epithelium can go on to develop **dysplasia** — disordered growth with abnormal cells — and then carcinoma. That is why Barrett's oesophagus is kept under endoscopic surveillance.`,
      },
      {
        type: 'text',
        title: 'Reversible and irreversible injury',
        content: `The commonest cause of injury is **hypoxia**. Without oxygen, the cell cannot make enough ATP; the Na⁺/K⁺ pump fails, sodium and water flood in and the cell **swells**. Fat may accumulate. Up to this point, restoring oxygen lets the cell recover.

Beyond a point the damage cannot be reversed. The markers are severe **membrane damage**, including lysosomal membranes, and changes in the **nucleus**: **pyknosis** (shrinking and condensing), **karyorrhexis** (fragmenting), **karyolysis** (fading away). Calcium floods in and activates destructive enzymes.`,
      },
      {
        type: 'keypoint',
        title: 'Reperfusion injury',
        content: `Restoring blood flow is essential, but it can add damage of its own. Returning oxygen generates **free radicals** in cells already weakened by ischaemia, and incoming neutrophils and calcium injure them further. This is part of why heart muscle can be lost even after a blocked artery is successfully reopened.`,
      },
      {
        type: 'table',
        title: 'Patterns of necrosis',
        headers: ['Pattern', 'Appearance', 'Typical setting'],
        rows: [
          ['Coagulative', 'Cell outlines preserved, nuclei lost', 'Infarcts of heart, kidney, spleen'],
          ['Liquefactive', 'Tissue digested to fluid', 'Brain infarcts; abscesses'],
          ['Caseous', 'Cheese-like, amorphous', 'Tuberculosis'],
          ['Fat necrosis', 'Chalky deposits (saponification)', 'Acute pancreatitis; breast trauma'],
          ['Fibrinoid', 'Pink, protein-rich vessel walls', 'Vasculitis, malignant hypertension'],
        ],
      },
      {
        type: 'keypoint',
        title: 'Why the brain liquefies',
        content: `Most organs show coagulative necrosis after infarction because their structural proteins are denatured, preserving the outline. The brain has little supporting connective tissue and abundant enzymes, so it digests itself into fluid instead — leaving a cavity after a stroke.`,
      },
      {
        type: 'table',
        title: 'Necrosis vs apoptosis',
        headers: ['', 'Necrosis', 'Apoptosis'],
        rows: [
          ['Cells affected', 'Groups', 'Single cells'],
          ['Cell size', 'Swells', 'Shrinks'],
          ['Membrane', 'Ruptures', 'Intact; buds into apoptotic bodies'],
          ['Inflammation', 'Yes', 'No'],
          ['Always pathological?', 'Yes', 'No — also normal (development, immune selection)'],
        ],
      },
      {
        type: 'text',
        title: 'Calcification',
        content: `Dead tissue often calcifies. **Dystrophic calcification** happens in damaged tissue while serum calcium is **normal** — in atheroma, damaged heart valves and old TB lesions. **Metastatic calcification** happens in normal tissue because serum calcium or phosphate is **raised**, as in hyperparathyroidism or kidney failure. The serum calcium tells you which one you are looking at.`,
      },
      {
        type: 'common-mistake',
        title: 'Hypertrophy vs hyperplasia',
        content: `Hypertrophy is bigger cells; hyperplasia is more cells. Tissues whose cells cannot divide, such as heart and skeletal muscle, can only hypertrophy.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A man has a stroke. Months later a scan shows a fluid-filled cavity where the infarct was.',
        question: 'What pattern of necrosis explains this?',
        answer: 'Liquefactive necrosis. Brain tissue, with little connective tissue and many enzymes, is digested to fluid and cleared, leaving a cyst-like cavity.',
      },
    ],
    summary: [
      'Hypertrophy = bigger; hyperplasia = more; atrophy = smaller; metaplasia = changed type.',
      'Reversible injury: swelling, fatty change.',
      'Irreversible: membrane damage and pyknosis, karyorrhexis, karyolysis.',
      'Coagulative = most infarcts; liquefactive = brain; caseous = TB; fat = pancreatitis.',
      'Apoptosis: single cells, shrinks, no inflammation.',
    ],
    relatedLessons: ['pathology-inflammation', 'pathology-hemodynamics'],
  },

  {
    id: 'pathology-hemodynamics',
    subjectId: 'pathology',
    order: 4,
    title: 'Haemodynamic Disorders & Thrombosis',
    description: 'Virchow\'s triad, thrombus vs embolus, infarction, and the types of shock.',
    difficulty: 'advanced',
    xpReward: 60,
    practice: ['pathology/haemodynamics'],
    objectives: [
      'Apply Virchow\'s triad to explain why clots form in particular patients.',
      'Distinguish a thrombus from an embolus, and arterial from venous clots.',
      'Explain red and white infarcts.',
      'Classify shock by its haemodynamic pattern.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Thrombus and embolus',
        content: `A **thrombus** is a clot formed **within a living blood vessel**, at the place it is found. An **embolus** is any mass carried in the blood to a distant site where it lodges. Most emboli are fragments of thrombus — a **thromboembolus** — but fat (after long-bone fracture), air and amniotic fluid can also embolise.`,
      },
      {
        type: 'keypoint',
        title: 'Virchow\'s triad',
        content: `Three factors predispose to thrombosis: **stasis** of blood (immobility, atrial fibrillation), **endothelial injury** (atherosclerosis, surgery, smoking) and **hypercoagulability** (pregnancy, cancer, the oral contraceptive pill, inherited conditions such as factor V Leiden). Most clots need more than one.`,
      },
      {
        type: 'table',
        title: 'Arterial vs venous thrombi',
        headers: ['', 'Arterial', 'Venous'],
        rows: [
          ['Main trigger', 'Endothelial injury (ruptured plaque)', 'Stasis'],
          ['Composition', 'Platelet-rich ("white")', 'Fibrin and red cell–rich ("red")'],
          ['Consequence', 'MI, stroke', 'Deep vein thrombosis, pulmonary embolism'],
          ['Prevention', 'Antiplatelets', 'Anticoagulants'],
        ],
      },
      {
        type: 'text',
        title: 'Where emboli go',
        content: `Emboli lodge where vessels become too narrow. A deep vein thrombus breaking off travels through the right heart into the **pulmonary arteries**. A very large one can straddle the bifurcation of the pulmonary trunk — a **saddle embolus** — causing sudden collapse or death.

Emboli from the left heart, often from atrial fibrillation, go to the systemic arteries: brain (stroke), gut, limbs. A clot from the venous side reaches the systemic arteries only through a hole in the heart such as a patent foramen ovale — a **paradoxical embolus**.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Fat embolism',
        content: `One to three days after a long-bone or pelvic fracture, fat globules can reach the lungs and brain. The classic triad is **breathlessness, confusion and a petechial rash** across the chest and armpits. Early fixation of femoral fractures reduces the risk.`,
      },
      {
        type: 'keypoint',
        title: 'Red and white infarcts',
        content: `An **infarct** is tissue death from loss of blood supply. In solid organs with a single blood supply — heart, kidney, spleen — the infarct is **pale (white)**. In loose tissues with a **dual** or rich collateral supply — **lung** and bowel — blood continues to seep into the dead area, giving a **red (haemorrhagic)** infarct.`,
      },
      {
        type: 'table',
        title: 'Types of shock',
        headers: ['Type', 'Cause', 'Cardiac output', 'Vascular resistance', 'Skin'],
        rows: [
          ['Hypovolaemic', 'Bleeding, fluid loss', 'Low', 'High', 'Cold, clammy'],
          ['Cardiogenic', 'Pump failure (large MI)', 'Low', 'High', 'Cold, clammy'],
          ['Septic (distributive)', 'Infection → vasodilation', 'Often high', 'Low', 'Warm early'],
          ['Anaphylactic (distributive)', 'Massive histamine release', 'Variable', 'Low', 'Flushed, urticarial'],
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Telling cardiogenic from hypovolaemic',
        content: `Both are cold and clammy with high resistance. The difference is the filling pressure: in hypovolaemia the neck veins are flat; in cardiogenic shock the jugular venous pressure is raised and the lungs may be wet, because the failing pump cannot move the blood it has. Giving large fluid boluses to a cardiogenic patient can make them worse.`,
      },
      {
        type: 'common-mistake',
        title: 'Every clot is not an embolus',
        content: `"Thrombus" and "embolus" are not synonyms. A clot that forms in a coronary artery on a ruptured plaque is a thrombosis; one that travels from the left atrium to the brain is an embolism. The distinction changes the treatment.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'Five days after a hip replacement, a woman develops a swollen calf, then sudden breathlessness and chest pain. She was in bed for most of those days.',
        question: 'What has happened, and which parts of Virchow\'s triad apply?',
        answer: 'A deep vein thrombosis has embolised to the lungs (pulmonary embolism). Stasis (immobility), endothelial injury (surgery near the leg veins) and post-operative hypercoagulability all contributed.',
      },
    ],
    summary: [
      'Thrombus forms in place; embolus travels.',
      'Virchow: stasis, endothelial injury, hypercoagulability.',
      'Arterial clots are platelet-rich (antiplatelets); venous clots fibrin-rich (anticoagulants).',
      'Saddle embolus lodges at the pulmonary trunk bifurcation.',
      'Lung and bowel infarcts are red; heart, kidney and spleen pale.',
      'Cardiogenic shock: low output, high resistance, raised JVP.',
    ],
    relatedLessons: ['pathology-cell-injury', 'anatomy-blood-vessels'],
  },

  {
    id: 'pathology-immunopathology',
    subjectId: 'pathology',
    order: 5,
    title: 'Hypersensitivity & Autoimmunity',
    description: 'The four hypersensitivity types, autoimmunity, and transplant rejection.',
    difficulty: 'advanced',
    xpReward: 60,
    practice: ['pathology/immunopathology'],
    objectives: [
      'Classify a reaction into hypersensitivity types I–IV by its mechanism.',
      'Give a classic example of each type.',
      'Explain how autoimmunity arises from failed tolerance.',
      'Distinguish hyperacute, acute and chronic transplant rejection.',
    ],
    sections: [
      {
        type: 'text',
        title: 'When the immune system causes the damage',
        content: `Hypersensitivity reactions are immune responses that harm the host. The **Gell and Coombs classification** sorts them by **mechanism**, not by the organ affected. Once you know the mechanism, you can predict the timing, the tests and the treatment.`,
      },
      {
        type: 'table',
        title: 'The four types',
        headers: ['Type', 'Mechanism', 'Timing', 'Examples'],
        rows: [
          ['I — Immediate', 'IgE on mast cells; allergen triggers degranulation', 'Minutes', 'Anaphylaxis, hay fever, allergic asthma'],
          ['II — Cytotoxic', 'IgG or IgM against antigens fixed on cells or tissue', 'Hours to days', 'Haemolytic transfusion reaction, Goodpasture\'s, Graves\'s, myasthenia gravis'],
          ['III — Immune complex', 'Antigen–antibody complexes deposit and activate complement', 'Hours to days', 'SLE, post-streptococcal glomerulonephritis, serum sickness'],
          ['IV — Delayed', 'T cells, not antibody', '48–72 hours', 'Tuberculin skin test, contact dermatitis, type 1 diabetes'],
        ],
      },
      {
        type: 'mnemonic',
        title: 'ACID',
        content: `**A**naphylactic (I), **C**ytotoxic (II), **I**mmune complex (III), **D**elayed (IV).`,
      },
      {
        type: 'keypoint',
        title: 'Type II vs type III',
        content: `Both involve IgG, which confuses students. The question is **where the antigen is**. In type II the antibody binds an antigen **fixed** in a tissue — Goodpasture's antibodies attack the basement membrane of the glomerulus and lung directly. In type III, antigen and antibody combine in the **blood** and the complexes lodge wherever filtration happens — glomeruli, joints, skin — so damage appears in many places at once.`,
      },
      {
        type: 'text',
        title: 'Autoimmunity',
        content: `Normally, lymphocytes that react strongly to self are deleted in the thymus and bone marrow (**central tolerance**), and any that escape are held in check by regulatory T cells and other controls (**peripheral tolerance**). **Autoimmune disease** arises when tolerance fails, from a mix of genetic susceptibility (notably HLA types) and environmental triggers, such as infections with molecules resembling self (**molecular mimicry**).

Autoimmune diseases can be organ-specific (type 1 diabetes, Hashimoto's thyroiditis) or systemic (SLE, rheumatoid arthritis), and they are more common in women.`,
      },
      {
        type: 'table',
        title: 'Autoantibodies used in diagnosis',
        headers: ['Antibody', 'Points to', 'Note'],
        rows: [
          ['ANA', 'SLE and other connective tissue diseases', 'Sensitive but not specific — common at low titre in healthy people'],
          ['Anti-dsDNA', 'SLE', 'Specific; levels track disease activity'],
          ['Anti-CCP', 'Rheumatoid arthritis', 'More specific than rheumatoid factor'],
          ['Anti-TSH receptor', 'Graves\'s disease', 'Stimulates the receptor — type II that switches a cell on'],
          ['Anti-TPO', 'Hashimoto\'s thyroiditis', 'Marks autoimmune thyroid destruction'],
        ],
      },
      {
        type: 'table',
        title: 'Transplant rejection',
        headers: ['Type', 'Timing', 'Mechanism'],
        rows: [
          ['Hyperacute', 'Minutes', 'Pre-formed recipient antibodies (e.g. ABO) attack donor endothelium — prevented by cross-matching'],
          ['Acute', 'Weeks to months', 'Mainly T cells against donor HLA — treatable with immunosuppression'],
          ['Chronic', 'Months to years', 'Slow vascular narrowing and fibrosis — the main cause of late graft loss'],
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Anaphylaxis needs adrenaline first',
        content: `Type I reactions can kill within minutes through airway swelling and circulatory collapse. Intramuscular **adrenaline** comes first; antihistamines treat only itching and hives. Mast cell tryptase taken soon after the reaction can confirm what happened.`,
      },
      {
        type: 'common-mistake',
        title: 'Type IV is not antibody-mediated',
        content: `Delayed hypersensitivity is entirely **T cell–mediated**. That is why it takes 2–3 days to develop — the time needed to recruit and activate sensitised T cells — and why the tuberculin test is read at 48–72 hours.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'Two weeks after a sore throat, a 9-year-old develops dark urine, puffy eyes and high blood pressure. Complement C3 is low.',
        question: 'Which hypersensitivity type is this?',
        answer: 'Type III. Post-streptococcal glomerulonephritis: immune complexes deposit in the glomeruli and activate complement, which is why C3 is consumed.',
      },
    ],
    summary: [
      'Type I = IgE, immediate (anaphylaxis). Type II = antibody vs fixed antigen (Goodpasture\'s).',
      'Type III = immune complexes, complement (SLE, post-streptococcal GN).',
      'Type IV = T cells, 48–72 h (tuberculin test, contact dermatitis).',
      'ACID: Anaphylactic, Cytotoxic, Immune complex, Delayed.',
      'Autoimmunity = failure of central or peripheral tolerance.',
      'Hyperacute rejection = pre-formed antibodies, within minutes.',
    ],
    relatedLessons: ['pathology-inflammation', 'microbiology-immune-response'],
  },
];
