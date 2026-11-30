/* Microbiology and immunology lessons. */

export const microbiologyLessons = [
  {
    id: 'microbiology-bacteria',
    subjectId: 'microbiology',
    order: 1,
    title: 'Bacterial Structure & Classification',
    description: 'The bacterial cell, Gram staining, shapes, key identification tests and how bacteria cause disease.',
    difficulty: 'beginner',
    xpReward: 40,
    practice: ['microbiology/bacteriology'],
    objectives: [
      'Explain how the Gram stain works and what it reveals about the cell wall.',
      'Classify common pathogens by Gram reaction and shape.',
      'Use simple tests to separate staphylococci and streptococci.',
      'Distinguish endotoxins from exotoxins, with examples.',
    ],
    sections: [
      {
        type: 'text',
        title: 'The bacterial cell',
        content: `Bacteria are prokaryotes: no nucleus, no membrane-bound organelles, a single circular chromosome, often extra DNA in **plasmids**, and smaller **70S ribosomes**. Outside the cell membrane most have a **peptidoglycan cell wall**, which gives shape and resists osmotic bursting. Some add a **capsule**, which helps them evade phagocytosis, **flagella** for movement, and **pili** for attachment and for passing plasmids to other bacteria.`,
      },
      {
        type: 'steps',
        title: 'The Gram stain',
        intro: 'A four-step stain that sorts bacteria by their wall.',
        items: [
          { label: 'Crystal violet', detail: 'Stains every cell purple.' },
          { label: 'Iodine', detail: 'Fixes the dye in a complex inside the cell.' },
          { label: 'Alcohol or acetone', detail: 'Washes the dye out of thin-walled cells. Thick peptidoglycan holds it in.' },
          { label: 'Safranin counterstain', detail: 'Stains the now-colourless cells pink.' },
        ],
      },
      {
        type: 'keypoint',
        title: 'Gram-positive vs Gram-negative',
        content: `**Gram-positive** bacteria have a **thick peptidoglycan** wall that retains crystal violet: they stain **purple**. **Gram-negative** bacteria have a **thin** peptidoglycan layer surrounded by an **outer membrane** containing **lipopolysaccharide (LPS)**: they lose the violet and stain **pink**. The outer membrane also keeps out some antibiotics, such as vancomycin.`,
      },
      {
        type: 'table',
        title: 'Common pathogens by Gram stain and shape',
        headers: ['', 'Cocci (spheres)', 'Bacilli (rods)'],
        rows: [
          ['Gram-positive', 'Staphylococcus (clusters), Streptococcus (chains or pairs)', 'Clostridium, Listeria, Bacillus'],
          ['Gram-negative', 'Neisseria (diplococci)', 'E. coli, Klebsiella, Pseudomonas, Salmonella, Haemophilus'],
        ],
        caption: 'Mycobacteria have a waxy, mycolic acid–rich wall that does not Gram stain well; they are identified with the Ziehl–Neelsen (acid-fast) stain.',
      },
      {
        type: 'text',
        title: 'Separating the cocci',
        content: `The **catalase test** separates staphylococci (positive — bubbles with hydrogen peroxide) from streptococci (negative).

Among staphylococci, the **coagulase test** picks out *Staphylococcus aureus* (positive) from *S. epidermidis* and *S. saprophyticus* (negative). *S. aureus* causes boils, wound infection, osteomyelitis, endocarditis and sepsis; *S. epidermidis* infects lines and prosthetic devices.

Streptococci are grouped by how they **haemolyse** blood agar. *S. pneumoniae* — the commonest cause of community-acquired pneumonia — is alpha-haemolytic (partial, green). *S. pyogenes* (group A) is beta-haemolytic (complete, clear) and causes tonsillitis, cellulitis and necrotising fasciitis.`,
      },
      {
        type: 'table',
        title: 'Endotoxin vs exotoxin',
        headers: ['', 'Endotoxin', 'Exotoxin'],
        rows: [
          ['What it is', 'Lipid A of LPS, part of the Gram-negative outer membrane', 'A protein secreted by the bacterium'],
          ['Produced by', 'Gram-negatives only', 'Gram-positives and Gram-negatives'],
          ['Effect', 'Fever, septic shock, DIC — via massive cytokine release', 'Specific and often very potent'],
          ['Examples', 'Meningococcal sepsis, E. coli sepsis', 'Cholera, tetanus, botulinum, diphtheria toxins'],
        ],
      },
      {
        type: 'keypoint',
        title: 'Spores survive alcohol',
        content: `*Clostridium* and *Bacillus* can form **spores** — dormant, heavily protected forms that survive heat, drying and disinfectants for months. **Alcohol hand gel does not kill spores**, so on a ward with *C. difficile* diarrhoea, staff wash with **soap and water**, which removes them physically.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Two neurotoxins, opposite effects',
        content: `**Tetanus toxin** blocks release of the inhibitory transmitters **glycine and GABA** in the spinal cord, causing **spastic** paralysis — lockjaw, arched back. **Botulinum toxin** blocks **acetylcholine** release at the neuromuscular junction, causing **flaccid** paralysis. Same toxin family, different target, opposite picture.`,
      },
      {
        type: 'common-mistake',
        title: 'Purple or pink?',
        content: `Students swap them. Link "positive" with the colour that **stays** — the first dye, purple. Gram-negatives lose it and need the pink counterstain to be seen at all.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'Blood cultures from a man with fever and a new heart murmur grow Gram-positive cocci in clusters. They are catalase-positive and coagulase-positive.',
        question: 'What is the organism?',
        answer: 'Staphylococcus aureus. Gram-positive cocci in clusters are staphylococci; coagulase positivity identifies S. aureus — a common cause of endocarditis.',
      },
    ],
    summary: [
      'Gram-positive: thick peptidoglycan, purple. Gram-negative: thin wall + LPS outer membrane, pink.',
      'Mycobacteria need the Ziehl–Neelsen (acid-fast) stain.',
      'Catalase: staph +, strep −. Coagulase: S. aureus +.',
      'S. pneumoniae is the commonest cause of community-acquired pneumonia.',
      'Endotoxin = lipid A of Gram-negatives; exotoxins are secreted proteins.',
      'Tetanus: spastic (blocks glycine/GABA). Botulism: flaccid (blocks ACh).',
    ],
    relatedLessons: ['pharmacology-antibiotics', 'microbiology-antimicrobial-resistance'],
  },

  {
    id: 'microbiology-viruses',
    subjectId: 'microbiology',
    order: 2,
    title: 'Virology: Structure & Replication',
    description: 'What a virus is, how it replicates, latency, antigenic change and the viruses you must know.',
    difficulty: 'intermediate',
    xpReward: 50,
    practice: ['microbiology/virology'],
    objectives: [
      'Describe the structure of a virus and its replication cycle.',
      'Classify key viruses by nucleic acid and explain why it matters.',
      'Explain latency, using herpesviruses.',
      'Distinguish antigenic drift from antigenic shift.',
    ],
    sections: [
      {
        type: 'text',
        title: 'What a virus is',
        content: `A virus is genetic material — **DNA or RNA, never both** — in a protein coat (the **capsid**), sometimes wrapped in a lipid **envelope** taken from the host cell. It has no metabolism of its own and can replicate only inside a living cell, using the cell's machinery. Enveloped viruses are more fragile — soap and alcohol destroy the envelope — which is why handwashing works so well against them.`,
      },
      {
        type: 'steps',
        title: 'The replication cycle',
        items: [
          { label: 'Attachment', detail: 'A viral protein binds a specific host receptor. This decides which cells it can infect — HIV gp120 binds CD4.' },
          { label: 'Entry and uncoating', detail: 'The virus enters by fusion or endocytosis and releases its genome.' },
          { label: 'Replication', detail: 'The genome is copied and viral proteins are made. DNA viruses mostly replicate in the nucleus; most RNA viruses in the cytoplasm.' },
          { label: 'Assembly', detail: 'New capsids form around new genomes.' },
          { label: 'Release', detail: 'By bursting the cell (lysis) or by budding, which wraps the virus in host membrane.' },
        ],
      },
      {
        type: 'table',
        title: 'Viruses to know',
        headers: ['Virus', 'Genome', 'Key facts'],
        rows: [
          ['Herpes simplex, varicella zoster, EBV, CMV', 'DNA', 'Lifelong latency; reactivation'],
          ['Hepatitis B', 'DNA', 'Blood and sexual spread; can become chronic'],
          ['HIV', 'RNA (retrovirus)', 'Reverse transcriptase and integrase; infects CD4+ T cells'],
          ['Influenza', 'RNA, segmented', 'Drift and shift'],
          ['Hepatitis A and E', 'RNA', 'Faecal–oral; no chronic carriage (except E in the immunosuppressed)'],
          ['Hepatitis C', 'RNA', 'Blood-borne; often chronic; now curable with direct-acting antivirals'],
          ['Rhinovirus', 'RNA', 'Commonest cause of the common cold; many serotypes'],
        ],
      },
      {
        type: 'keypoint',
        title: 'Retroviruses write backwards',
        content: `HIV carries RNA but uses **reverse transcriptase** to make a DNA copy, which **integrase** then splices into the host chromosome. Once integrated it is permanent, which is why HIV cannot currently be cured — only suppressed. Antiretroviral drugs target reverse transcriptase, integrase and protease. Reverse transcriptase makes many errors, so the virus mutates rapidly and drugs are combined to prevent resistance.`,
      },
      {
        type: 'text',
        title: 'Latency',
        content: `Herpesviruses never fully leave. After the first infection they persist in a **dormant (latent)** state, their genome kept quietly in certain cells, and can **reactivate** later — often when immunity dips. Herpes simplex hides in sensory ganglia and returns as cold sores. **Varicella zoster** causes chickenpox, lies dormant in **dorsal root ganglia**, and can reactivate decades later as **shingles** in the area of skin supplied by that nerve.`,
      },
      {
        type: 'keypoint',
        title: 'Antigenic drift vs shift',
        content: `Influenza's surface proteins, haemagglutinin and neuraminidase, keep changing. **Drift** is the slow accumulation of point mutations — enough to need a new vaccine each year, causing seasonal epidemics. **Shift** is the abrupt **reassortment** of whole genome segments, for example between a bird and a human strain infecting the same pig. It produces a new subtype to which almost no one is immune, and can cause a **pandemic**.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Treating shingles early',
        content: `Antivirals such as aciclovir work best within **72 hours** of the rash appearing. Shingles near the eye (the ophthalmic branch of the trigeminal nerve) — especially a rash on the tip of the nose — needs urgent assessment, as it can threaten sight.`,
      },
      {
        type: 'common-mistake',
        title: 'Antibiotics for colds',
        content: `Viruses have no cell wall, ribosomes of their own or bacterial enzymes, so antibiotics do nothing against them. Prescribing them for viral infections only adds side effects and resistance.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A 72-year-old woman has a painful, blistering rash in a band around one side of her chest, not crossing the midline. She had chickenpox as a child.',
        question: 'Explain the rash.',
        answer: 'Shingles: varicella zoster, latent in a dorsal root ganglion since childhood, has reactivated. The rash follows the dermatome supplied by that nerve, so it stays on one side.',
      },
    ],
    summary: [
      'Viruses carry DNA or RNA, never both, and replicate only inside cells.',
      'Attachment to a specific receptor sets which cells are infected.',
      'HIV: RNA retrovirus; reverse transcriptase + integrase; infects CD4+ cells.',
      'Herpesviruses are DNA viruses with lifelong latency (VZV → shingles).',
      'Hepatitis A is faecal–oral; B and C are blood-borne.',
      'Drift = point mutations (yearly vaccine); shift = reassortment (pandemics).',
    ],
    relatedLessons: ['microbiology-immune-response'],
  },

  {
    id: 'microbiology-immune-response',
    subjectId: 'microbiology',
    order: 3,
    title: 'Innate & Adaptive Immunity',
    description: 'The two arms of immunity, antibody classes, MHC, T cells and complement.',
    difficulty: 'intermediate',
    xpReward: 55,
    practice: ['microbiology/immunology'],
    objectives: [
      'Contrast innate and adaptive immunity.',
      'Describe the role of each antibody class.',
      'Explain MHC class I and II and which T cells they talk to.',
      'Describe the three outcomes of complement activation.',
    ],
    sections: [
      {
        type: 'table',
        title: 'Two arms',
        headers: ['', 'Innate', 'Adaptive'],
        rows: [
          ['Speed', 'Minutes to hours', 'Days (first exposure)'],
          ['Specificity', 'Recognises broad patterns shared by many microbes', 'Specific to one antigen'],
          ['Memory', 'None', 'Yes — faster, stronger second response'],
          ['Components', 'Skin, mucosa, neutrophils, macrophages, NK cells, complement', 'B cells, antibodies, T cells'],
        ],
      },
      {
        type: 'text',
        title: 'Innate immunity',
        content: `The first defences are barriers: skin, mucus, stomach acid, and the normal bacteria that crowd out pathogens. Behind them, innate cells recognise molecular **patterns** common to microbes — bacterial cell wall components, viral double-stranded RNA — through pattern-recognition receptors such as the **Toll-like receptors**. Neutrophils and macrophages engulf and kill; **natural killer cells** destroy virus-infected and tumour cells that have stopped displaying MHC class I.

Innate immunity also **starts** the adaptive response: dendritic cells pick up antigen, travel to lymph nodes and present it to T cells.`,
      },
      {
        type: 'table',
        title: 'Antibody classes',
        headers: ['Class', 'Role', 'Note'],
        rows: [
          ['IgG', 'Main antibody of the secondary response; opsonises, activates complement', 'Most abundant in serum; the only class to cross the placenta'],
          ['IgM', 'First antibody made in a primary response', 'Pentamer; a positive IgM suggests recent infection'],
          ['IgA', 'Protects mucosal surfaces', 'Dimer in secretions and breast milk'],
          ['IgE', 'Defence against parasites; allergy', 'Binds mast cells — type I hypersensitivity'],
          ['IgD', 'B cell antigen receptor', 'Little in serum'],
        ],
      },
      {
        type: 'keypoint',
        title: 'MHC: the rule of 8',
        content: `**MHC class I** sits on **every nucleated cell** and displays fragments of proteins made **inside** the cell — including viral proteins. It is checked by **CD8⁺ cytotoxic T cells**, which kill infected cells. **MHC class II** is found on **antigen-presenting cells** (dendritic cells, macrophages, B cells) and displays fragments of material taken in from **outside**. It is checked by **CD4⁺ helper T cells**. The numbers multiply to 8: **MHC I × CD8 = 8; MHC II × CD4 = 8**.`,
      },
      {
        type: 'text',
        title: 'B cells and T cells working together',
        content: `**Helper T cells (CD4⁺)** are the coordinators. Once activated, they release cytokines that help **B cells** turn into antibody-secreting **plasma cells** and **switch class** from IgM to IgG, IgA or IgE; and they activate macrophages and cytotoxic T cells. This is why loss of CD4⁺ cells in HIV cripples so much of the immune system at once.

After an infection clears, long-lived **memory** B and T cells remain, so a second encounter brings a faster, larger, IgG-dominated response. Vaccination exploits exactly this.`,
      },
      {
        type: 'steps',
        title: 'What complement does',
        intro: 'A cascade of plasma proteins, activated by antibody (classical pathway) or directly by microbes (alternative and lectin pathways).',
        items: [
          { label: 'Opsonisation', detail: 'C3b coats microbes so phagocytes can grip and engulf them.' },
          { label: 'Inflammation and chemotaxis', detail: 'C3a and C5a increase permeability and attract neutrophils.' },
          { label: 'Lysis', detail: 'C5b–C9 assemble into the membrane attack complex, punching holes in the microbe.' },
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Complement and Neisseria',
        content: `People lacking the late complement components (C5–C9) cannot form the membrane attack complex, and are prone to recurrent **Neisseria** infections, including meningococcal disease. The same risk applies to patients on drugs that block C5.`,
      },
      {
        type: 'common-mistake',
        title: 'IgM first, IgG most',
        content: `IgM is made **first**; IgG is the most **abundant**. A rising IgG, or IgG without IgM, points to a past infection or immunity, while IgM points to a recent one.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A pregnant woman\'s blood shows rubella IgG but no IgM. Her midwife asks whether the baby is at risk.',
        question: 'How should this be interpreted?',
        answer: 'IgG without IgM indicates past infection or vaccination — she is immune, not recently infected. Her IgG also crosses the placenta, protecting the baby in early life.',
      },
    ],
    summary: [
      'Innate: fast, pattern-based, no memory. Adaptive: slower, specific, memory.',
      'IgG: most abundant, crosses placenta. IgM: first made. IgA: mucosal. IgE: allergy, parasites.',
      'MHC I → CD8⁺ (all nucleated cells); MHC II → CD4⁺ (antigen-presenting cells).',
      'CD4⁺ helper T cells drive class switching and coordinate the response.',
      'Complement: opsonisation (C3b), inflammation (C3a, C5a), lysis (C5b–C9).',
    ],
    relatedLessons: ['pathology-immunopathology', 'pathology-inflammation'],
  },

  {
    id: 'microbiology-fungi-parasites',
    subjectId: 'microbiology',
    order: 4,
    title: 'Fungi & Parasites',
    description: 'Yeasts, moulds and the antifungals that target them; protozoa, helminths and malaria.',
    difficulty: 'intermediate',
    xpReward: 50,
    practice: ['microbiology/fungi-parasites'],
    objectives: [
      'Distinguish yeasts from moulds and name the main pathogens of each.',
      'Explain why ergosterol is the key antifungal target.',
      'Distinguish protozoa from helminths and their immune responses.',
      'Describe the malaria life cycle and why some species relapse.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Fungi are eukaryotes',
        content: `Fungi are eukaryotes, like us, so finding drugs that harm them but not us is harder than with bacteria. They exist as **yeasts** (single cells that bud — *Candida*, *Cryptococcus*) or **moulds** (branching filaments, hyphae — *Aspergillus*, the dermatophytes). Most serious fungal infections happen when immunity is weakened: after chemotherapy, with HIV, on steroids, or in intensive care.`,
      },
      {
        type: 'table',
        title: 'Fungi you must know',
        headers: ['Organism', 'Disease', 'Who gets it'],
        rows: [
          ['Candida albicans', 'Oral thrush, vaginal thrush, line infection, candidaemia', 'After antibiotics; diabetes; steroid inhalers; lines and ICU'],
          ['Aspergillus fumigatus', 'Invasive aspergillosis; aspergilloma in old lung cavities; ABPA in asthma', 'Severe neutropenia; previous TB cavities'],
          ['Cryptococcus neoformans', 'Meningitis', 'Advanced HIV (low CD4)'],
          ['Pneumocystis jirovecii', 'Pneumonia', 'HIV with CD4 < 200; on high-dose steroids'],
          ['Dermatophytes (Trichophyton)', 'Ringworm, athlete\'s foot, nail infection', 'Anyone'],
        ],
      },
      {
        type: 'keypoint',
        title: 'Ergosterol: the fungal weak spot',
        content: `Fungal membranes use **ergosterol** where ours use cholesterol. **Azoles** (fluconazole, itraconazole) block ergosterol synthesis. **Polyenes** (amphotericin B, nystatin) bind ergosterol and punch holes in the membrane. **Echinocandins** (caspofungin) attack the fungal **cell wall**, which human cells lack entirely. Azoles inhibit human CYP450 enzymes too, so check for interactions — for example with warfarin.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Cryptococcal meningitis',
        content: `In advanced HIV, a headache with fever may be cryptococcal meningitis. The organism's thick polysaccharide capsule shows as a clear halo against **India ink** in cerebrospinal fluid; antigen testing is now more sensitive. Raised CSF pressure is common and is relieved by repeated lumbar punctures.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Preventing Pneumocystis pneumonia',
        content: `*Pneumocystis* pneumonia causes breathlessness and falling oxygen on exertion in people with a **CD4 count below 200** or on prolonged high-dose steroids. It is treated, and in those at risk prevented, with **co-trimoxazole** — one of the most effective preventive measures in HIV care.`,
      },
      {
        type: 'table',
        title: 'Protozoa vs helminths',
        headers: ['', 'Protozoa', 'Helminths (worms)'],
        rows: [
          ['Size', 'Single-celled', 'Multicellular, often visible'],
          ['Multiply in the host?', 'Yes', 'Usually not — numbers reflect exposure'],
          ['Typical blood finding', 'Often no eosinophilia', 'Eosinophilia, raised IgE'],
          ['Examples', 'Plasmodium, Giardia, Toxoplasma, Entamoeba', 'Roundworms, tapeworms, Schistosoma'],
        ],
      },
      {
        type: 'text',
        title: 'Malaria',
        content: `Malaria is caused by *Plasmodium*, spread by the bite of the female ***Anopheles*** mosquito. Injected sporozoites first infect the **liver**, multiply, then burst out to infect **red blood cells**, where cycles of multiplication and rupture cause the fevers.

***P. falciparum*** causes the most severe disease: infected red cells stick to small vessel walls, causing cerebral malaria, kidney failure and severe anaemia. Any fever in a traveller returning from a malarial area is malaria until proven otherwise — test with **thick and thin blood films** (three sets if negative) or rapid antigen tests.`,
      },
      {
        type: 'keypoint',
        title: 'Why vivax and ovale come back',
        content: `*P. vivax* and *P. ovale* can leave **dormant forms, hypnozoites, in the liver**, which reactivate months later. Treating the blood stage alone leaves them behind, so **primaquine** (or tafenoquine) is added to clear them — after checking **G6PD** status, because these drugs can cause severe haemolysis in G6PD deficiency.`,
      },
      {
        type: 'common-mistake',
        title: '"No fever now, so not malaria"',
        content: `Malaria fevers can be irregular, and falciparum may not show the textbook 48-hour pattern at all. A single negative film does not rule it out either. Repeat the films.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A man treated for vivax malaria after a trip to India returns 5 months later with fever again. He has not travelled since.',
        question: 'Why has the infection returned, and what was missed?',
        answer: 'Relapse from liver hypnozoites. Blood-stage treatment alone does not clear them; he also needed primaquine or tafenoquine after G6PD testing.',
      },
    ],
    summary: [
      'Yeasts: Candida, Cryptococcus. Moulds: Aspergillus, dermatophytes.',
      'Azoles block ergosterol synthesis; polyenes bind it; echinocandins hit the cell wall.',
      'Cryptococcal meningitis in advanced HIV; India ink or antigen test.',
      'Helminths cause eosinophilia; protozoa usually do not.',
      'Malaria: female Anopheles; falciparum is most severe.',
      'Vivax and ovale relapse from hypnozoites — add primaquine after G6PD testing.',
    ],
    relatedLessons: ['microbiology-bacteria', 'microbiology-immune-response'],
  },

  {
    id: 'microbiology-antimicrobial-resistance',
    subjectId: 'microbiology',
    order: 5,
    title: 'Antimicrobial Resistance',
    description: 'How bacteria resist antibiotics, how resistance spreads, and the organisms that worry hospitals most.',
    difficulty: 'advanced',
    xpReward: 55,
    practice: ['microbiology/antimicrobials'],
    objectives: [
      'Name the four main mechanisms of resistance with an example of each.',
      'Explain how resistance spreads between bacteria.',
      'Describe MRSA, ESBL producers and carbapenemase producers.',
      'Explain the principles of antimicrobial stewardship.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Resistance is evolution, fast',
        content: `Bacteria divide every 20 minutes in good conditions, so any mutation that helps survive an antibiotic spreads quickly once that antibiotic is around. Every course of antibiotics, necessary or not, **selects** for the resistant bacteria already present in the gut, skin and airway — in the patient and, through spread, in everyone around them.`,
      },
      {
        type: 'table',
        title: 'Four ways to resist',
        headers: ['Mechanism', 'How', 'Example'],
        rows: [
          ['Destroy the drug', 'Enzymes inactivate it', 'Beta-lactamases, ESBLs and carbapenemases breaking beta-lactams'],
          ['Change the target', 'The drug can no longer bind', 'MRSA: mecA → PBP2a; VRE: altered cell wall precursor'],
          ['Keep it out', 'Reduced entry through porins', 'Pseudomonas losing porins → carbapenem resistance'],
          ['Pump it out', 'Efflux pumps', 'Tetracycline and fluoroquinolone resistance'],
        ],
      },
      {
        type: 'keypoint',
        title: 'Intrinsic vs acquired',
        content: `Some resistance is **intrinsic** — built into the species: vancomycin cannot cross any Gram-negative outer membrane, and aminoglycosides cannot enter anaerobes. Other resistance is **acquired** by a strain that was once sensitive, through mutation or new genes. Only acquired resistance is changed by how we prescribe, which is why stewardship matters.`,
      },
      {
        type: 'keypoint',
        title: 'How resistance spreads',
        content: `Resistance arises by **mutation**, but spreads far faster by **horizontal gene transfer** — passing genes between bacteria, even between species. **Conjugation** passes **plasmids** directly through a pilus; plasmids often carry several resistance genes at once, so one antibiotic can select for resistance to many. **Transformation** (taking up free DNA) and **transduction** (DNA carried by bacteriophages) add to it.`,
      },
      {
        type: 'text',
        title: 'Organisms that worry hospitals',
        content: `**MRSA** (methicillin-resistant *S. aureus*) has an altered penicillin-binding protein, so all beta-lactams fail; treatment is with vancomycin, teicoplanin or linezolid. Patients are screened and decolonised before surgery.

**ESBL producers** — extended-spectrum beta-lactamase-producing *E. coli* and *Klebsiella* — destroy penicillins and most cephalosporins. Carbapenems usually still work.

**Carbapenemase producers (CPE)** destroy carbapenems too, leaving very few options. Their spread is a major public health concern, and affected patients are isolated.

***C. difficile*** is not itself a resistance problem of the same kind, but it thrives when broad-spectrum antibiotics clear the competing gut flora.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Why vancomycin misses Gram-negatives',
        content: `Vancomycin is a large molecule. It cannot cross the **Gram-negative outer membrane** to reach its target, so it is useful almost only against Gram-positive bacteria. That makes it the drug for MRSA, but useless for an ESBL *E. coli*.`,
      },
      {
        type: 'steps',
        title: 'Stewardship in practice',
        intro: 'What each prescriber can do:',
        items: [
          { label: 'Diagnose first', detail: 'Is this bacterial at all? Take cultures before starting where you safely can.' },
          { label: 'Start right', detail: 'Use local guidelines for the likely organism; avoid needless broad-spectrum drugs.' },
          { label: 'Review at 48–72 hours', detail: 'With culture results: stop, switch to oral, or narrow the spectrum.' },
          { label: 'Set a duration', detail: 'Shorter courses are as effective for many infections; document a stop date.' },
          { label: 'Prevent spread', detail: 'Hand hygiene and isolation stop resistant organisms moving between patients.' },
        ],
      },
      {
        type: 'common-mistake',
        title: '"Finish the course to prevent resistance"',
        content: `The old advice to always complete a long course is not well supported. Longer exposure selects for more resistance in the body's normal bacteria. The aim is the **shortest effective** course, which for many infections is shorter than traditional durations.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A patient with a urinary infection grows E. coli resistant to amoxicillin, co-amoxiclav and ceftriaxone, but sensitive to meropenem. The lab reports it as an ESBL producer.',
        question: 'What mechanism explains the resistance pattern?',
        answer: 'An extended-spectrum beta-lactamase destroys penicillins and cephalosporins, even with clavulanate added. Carbapenems such as meropenem resist ESBLs, so they still work.',
      },
    ],
    summary: [
      'Four mechanisms: destroy the drug, change the target, keep it out, pump it out.',
      'Plasmids spread resistance by conjugation, often to several drugs at once.',
      'MRSA = PBP2a (mecA); treat with vancomycin, teicoplanin or linezolid.',
      'ESBLs destroy penicillins and cephalosporins; carbapenemases destroy carbapenems too.',
      'Vancomycin cannot cross the Gram-negative outer membrane.',
      'Stewardship: culture, guideline choice, review at 48–72 h, shortest effective course.',
    ],
    relatedLessons: ['pharmacology-antibiotics', 'microbiology-bacteria'],
  },
];
