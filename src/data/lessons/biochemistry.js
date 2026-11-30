/* Biochemistry lessons. */

export const biochemistryLessons = [
  {
    id: 'biochemistry-enzymes',
    subjectId: 'biochemistry',
    order: 1,
    title: 'Enzyme Kinetics & Regulation',
    description: 'How enzymes speed reactions, Michaelis–Menten kinetics, inhibition and regulation.',
    difficulty: 'advanced',
    xpReward: 75,
    practice: ['biochemistry/enzymes'],
    objectives: [
      'Explain how an enzyme lowers activation energy without changing equilibrium.',
      'Define Km and Vmax and interpret them.',
      'Distinguish competitive, non-competitive and irreversible inhibition by their effect on Km and Vmax.',
      'Describe how enzymes are regulated, and why temperature and pH matter.',
    ],
    sections: [
      {
        type: 'text',
        title: 'What an enzyme does',
        content: `An enzyme is a biological catalyst, almost always a protein. It speeds a reaction by **lowering the activation energy** — the energy barrier that molecules must cross to react — mainly by binding and stabilising the **transition state**. It does **not** change the equilibrium of the reaction or how much energy is released; it only gets there faster, and it is not used up.

The **active site** is a pocket whose shape and chemistry fit the substrate. Binding is not a rigid lock and key: the enzyme changes shape slightly as the substrate binds (**induced fit**), bringing catalytic groups into position.`,
      },
      {
        type: 'keypoint',
        title: 'Coenzymes come from vitamins',
        content: `Many enzymes need a non-protein helper, a **cofactor**. Metal ions (zinc, iron, magnesium) are cofactors; organic cofactors are **coenzymes**, most derived from vitamins: **NAD⁺** from niacin (B3), **FAD** from riboflavin (B2), **thiamine pyrophosphate** from B1, **coenzyme A** from pantothenate (B5). That is why vitamin deficiencies cause metabolic disease.`,
      },
      {
        type: 'text',
        title: 'Michaelis–Menten kinetics',
        content: `As substrate concentration rises, reaction rate rises — steeply at first, then levelling off as every enzyme molecule becomes busy. The plateau is **Vmax**, the maximum rate, which depends on how much enzyme is present.

**Km** is the substrate concentration that gives **half Vmax**. It is a measure of affinity, inversely: a **low Km** means the enzyme reaches half speed at low substrate concentrations, so it has **high affinity**; a **high Km** means **low affinity**. Hexokinase (low Km) works even when glucose is scarce; glucokinase in the liver (high Km) works mainly after a meal, when glucose is plentiful.`,
      },
      {
        type: 'table',
        title: 'Types of inhibition',
        headers: ['Type', 'Binds', 'Km', 'Vmax', 'Overcome by more substrate?'],
        rows: [
          ['Competitive', 'Active site', 'Raised (apparent)', 'Unchanged', 'Yes'],
          ['Non-competitive', 'Elsewhere, to enzyme or complex', 'Unchanged', 'Lowered', 'No'],
          ['Irreversible', 'Covalently, often at active site', '—', 'Lowered (enzyme destroyed)', 'No'],
        ],
      },
      {
        type: 'keypoint',
        title: 'Why competitive inhibition leaves Vmax alone',
        content: `A competitive inhibitor and the substrate compete for the same site. Flood the system with substrate and it outcompetes the inhibitor, so the enzyme can still reach full speed — **Vmax is unchanged** — but you need more substrate to get there, so **apparent Km rises**. A non-competitive inhibitor binds elsewhere and effectively removes enzyme from use, so no amount of substrate restores Vmax.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Drugs are often enzyme inhibitors',
        content: `**Statins** competitively inhibit HMG-CoA reductase. **Methotrexate** competitively inhibits dihydrofolate reductase. **Aspirin** irreversibly acetylates cyclooxygenase. **Organophosphates** irreversibly inhibit acetylcholinesterase. Knowing the type of inhibition tells you whether its effect wears off as the drug clears, or only as new enzyme is made.`,
      },
      {
        type: 'text',
        title: 'Regulation',
        content: `Cells control flux through a pathway mostly at its **rate-limiting step**. **Allosteric** enzymes have a separate regulatory site; a molecule binding there changes the enzyme's shape and activity. This enables **feedback inhibition**, where a pathway's end-product switches off an early enzyme — ATP and citrate inhibit phosphofructokinase-1, for example.

Enzymes are also switched on and off by **covalent modification** (phosphorylation by kinases, often triggered by hormones), by changes in the **amount** of enzyme made, and by activating inactive precursors (**zymogens**) such as trypsinogen.`,
      },
      {
        type: 'common-mistake',
        title: 'Temperature and pH',
        content: `Rate rises with temperature only up to a point. Above about 40–45 °C most human enzymes **denature**: the weak bonds holding their shape break, the active site deforms and activity is lost, usually for good. Each enzyme also has an optimum pH — pepsin works best around pH 2 in the stomach, trypsin around pH 8 in the small intestine.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'In an experiment, adding drug X to an enzyme raises the substrate concentration needed for half-maximal rate from 2 mM to 8 mM, but at very high substrate the enzyme still reaches its original maximum rate.',
        question: 'What type of inhibitor is drug X?',
        answer: 'Competitive. Apparent Km has risen (2 → 8 mM) while Vmax is unchanged, because excess substrate can outcompete the inhibitor at the active site.',
      },
    ],
    summary: [
      'Enzymes lower activation energy; they do not change equilibrium.',
      'Coenzymes are mostly vitamin-derived (NAD⁺ from B3, FAD from B2).',
      'Km = substrate concentration at ½ Vmax; high Km = low affinity.',
      'Competitive: Km ↑, Vmax unchanged. Non-competitive: Km unchanged, Vmax ↓.',
      'Allosteric regulation enables feedback inhibition.',
      'Most enzymes denature above ~40–45 °C.',
    ],
    relatedLessons: ['biochemistry-metabolism', 'pharmacology-pharmacodynamics'],
  },

  {
    id: 'biochemistry-metabolism',
    subjectId: 'biochemistry',
    order: 2,
    title: 'Glycolysis & Cellular Respiration',
    description: 'From glucose to ATP: glycolysis, the link reaction, the Krebs cycle and oxidative phosphorylation.',
    difficulty: 'intermediate',
    xpReward: 55,
    practice: ['biochemistry/metabolism'],
    objectives: [
      'State where each stage of glucose oxidation happens and what it yields.',
      'Name the rate-limiting enzyme of glycolysis and its regulators.',
      'Explain what happens to pyruvate with and without oxygen.',
      'Explain how the electron transport chain makes ATP, and why thiamine matters.',
    ],
    sections: [
      {
        type: 'steps',
        title: 'Four stages, two places',
        items: [
          { label: 'Glycolysis — cytoplasm', detail: 'Glucose (6 carbons) is split into two pyruvate (3 carbons each). No oxygen needed. Net yield: 2 ATP and 2 NADH.' },
          { label: 'Link reaction — mitochondrial matrix', detail: 'Pyruvate dehydrogenase converts each pyruvate to acetyl-CoA, releasing CO₂ and making NADH. Needs thiamine (B1).' },
          { label: 'Krebs (citric acid) cycle — matrix', detail: 'Acetyl-CoA is oxidised to CO₂. Per glucose: 6 NADH, 2 FADH₂, 2 GTP/ATP. Little ATP directly — its job is loading electron carriers.' },
          { label: 'Oxidative phosphorylation — inner mitochondrial membrane', detail: 'NADH and FADH₂ give up electrons to the electron transport chain. This is where most ATP is made — and the only stage that needs oxygen directly.' },
        ],
      },
      {
        type: 'text',
        title: 'Glycolysis in a little more detail',
        content: `Glycolysis spends 2 ATP early on, to trap glucose in the cell (as glucose-6-phosphate) and to commit it, then makes 4 ATP later — a **net of 2**. The committed, **rate-limiting step** is catalysed by **phosphofructokinase-1 (PFK-1)**.

PFK-1 is the cell's energy sensor. It is **inhibited** by plentiful **ATP and citrate** — signs that the cell has energy to spare — and **activated** by **AMP** (energy is low) and **fructose-2,6-bisphosphate**, which insulin increases in the liver.`,
      },
      {
        type: 'keypoint',
        title: 'Pyruvate\'s fork in the road',
        content: `With oxygen, pyruvate enters the mitochondria and is fully oxidised. **Without oxygen** — sprinting muscle, red cells with no mitochondria, shocked tissue — pyruvate is converted to **lactate** by lactate dehydrogenase. That step regenerates **NAD⁺**, which glycolysis needs to keep running. Anaerobic glycolysis is fast but makes only 2 ATP per glucose.`,
      },
      {
        type: 'text',
        title: 'Oxidative phosphorylation',
        content: `The electron transport chain passes electrons from NADH and FADH₂ along a series of complexes in the **inner mitochondrial membrane**, finally to **oxygen**, forming water. The energy released pumps protons from the matrix into the intermembrane space, building a **proton gradient**.

Protons flow back through **ATP synthase**, which uses that flow to make ATP — **chemiosmosis**. Altogether one glucose yields about **30–32 ATP**, a little lower than older textbook figures of 36–38 once the cost of transporting molecules into the mitochondria is counted.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Thiamine before glucose',
        content: `Pyruvate dehydrogenase needs **thiamine (B1)**. In thiamine deficiency — common in alcohol dependence and malnutrition — giving glucose pushes more pyruvate toward an enzyme that cannot handle it, and can precipitate **Wernicke's encephalopathy** (confusion, unsteady gait, eye movement problems). Give thiamine before or with glucose. Severe deficiency also causes beriberi.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Lactic acidosis',
        content: `When tissues are starved of oxygen — sepsis, shock, a dead bowel — lactate production soars. A raised blood lactate is a marker of tissue hypoperfusion and is used to judge the severity of sepsis.`,
      },
      {
        type: 'text',
        title: 'Making glucose: gluconeogenesis',
        content: `When glucose runs short between meals, the **liver** (and, to a lesser extent, the kidney) makes new glucose from lactate, glycerol and amino acids. It is not glycolysis in reverse: the three irreversible steps of glycolysis are bypassed by different enzymes. Muscle cannot release glucose because it lacks **glucose-6-phosphatase**, so muscle glycogen fuels only the muscle itself.`,
      },
      {
        type: 'common-mistake',
        title: '"The Krebs cycle makes most of the ATP"',
        content: `It makes very little directly. Its job is to strip electrons onto NADH and FADH₂. Most ATP is made by oxidative phosphorylation, which is why mitochondrial poisons such as cyanide (which blocks complex IV) are so rapidly fatal.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A malnourished man with alcohol dependence is admitted with low blood sugar. He is given a glucose drip, and becomes confused, with unsteady walking and abnormal eye movements.',
        question: 'What has happened?',
        answer: 'Wernicke\'s encephalopathy. He was thiamine-deficient; glucose increased the demand on thiamine-dependent pyruvate dehydrogenase. Thiamine should be given before or with glucose.',
      },
    ],
    summary: [
      'Glycolysis is cytoplasmic and nets 2 ATP; PFK-1 is rate-limiting.',
      'ATP and citrate inhibit PFK-1; AMP and fructose-2,6-bisphosphate activate it.',
      'Without oxygen, pyruvate → lactate to regenerate NAD⁺.',
      'The proton gradient is built across the inner mitochondrial membrane.',
      'One glucose ≈ 30–32 ATP.',
      'Thiamine before glucose; gluconeogenesis occurs mainly in the liver.',
    ],
    relatedLessons: ['biochemistry-enzymes', 'biochemistry-metabolism-integration'],
  },

  {
    id: 'biochemistry-dna-replication',
    subjectId: 'biochemistry',
    order: 3,
    title: 'DNA Replication, Transcription & Translation',
    description: 'The central dogma: copying DNA, making RNA, building protein, and how mutations change it.',
    difficulty: 'intermediate',
    xpReward: 60,
    practice: ['biochemistry/molecular-biology'],
    objectives: [
      'Describe the enzymes of DNA replication and why the lagging strand is discontinuous.',
      'Explain how a gene is transcribed and its RNA processed.',
      'Describe translation and the genetic code.',
      'Classify point mutations by their effect on protein.',
    ],
    sections: [
      {
        type: 'text',
        title: 'The central dogma',
        content: `Genetic information flows **DNA → RNA → protein**. DNA is copied (replication), a gene's DNA is copied into RNA (transcription), and RNA is read to build protein (translation). The main exception is **reverse transcriptase**, used by retroviruses such as HIV, which writes RNA back into DNA.

DNA pairs **A with T** and **G with C**. RNA uses **uracil instead of thymine**, so in RNA **A pairs with U**.`,
      },
      {
        type: 'table',
        title: 'The replication machinery',
        headers: ['Enzyme', 'Job'],
        rows: [
          ['Helicase', 'Unwinds the double helix at the replication fork'],
          ['Topoisomerase', 'Relieves the supercoiling that unwinding creates ahead of the fork (bacterial DNA gyrase is the fluoroquinolone target)'],
          ['Primase', 'Lays down a short RNA primer, because DNA polymerase cannot start from nothing'],
          ['DNA polymerase', 'Adds nucleotides 5′ → 3′ and proofreads'],
          ['DNA ligase', 'Seals the gaps between fragments'],
        ],
      },
      {
        type: 'keypoint',
        title: 'Leading and lagging strands',
        content: `DNA polymerase can only build in the **5′ → 3′** direction. The two strands of DNA run in opposite directions, so one strand — the **leading strand** — is made continuously toward the fork. The other, the **lagging strand**, has to be made backwards in short pieces, **Okazaki fragments**, each started by its own primer. The primers are then replaced with DNA and **DNA ligase** joins the fragments.`,
      },
      {
        type: 'text',
        title: 'Transcription and processing',
        content: `**RNA polymerase** binds a gene's promoter and copies one DNA strand into messenger RNA (mRNA). In our cells, the first copy is processed before it leaves the nucleus: a **5′ cap** and a **poly-A tail** are added, protecting the message and helping it be read, and the **introns** — non-coding stretches — are cut out by **splicing**, joining the **exons** that code for protein.

**Alternative splicing**, keeping different combinations of exons, lets a single gene make several related proteins. It is one reason humans make far more proteins than we have genes.`,
      },
      {
        type: 'text',
        title: 'Translation',
        content: `At the **ribosome**, mRNA is read in triplets, **codons**. Each transfer RNA carries one amino acid and has an anticodon that pairs with its codon. Translation starts at **AUG** (methionine) and ends at one of three **stop codons** (UAA, UAG, UGA), which code for no amino acid.

The code is **redundant**: 61 codons encode only 20 amino acids, so most amino acids have several codons — usually differing in the third base. That redundancy is why some mutations change nothing.`,
      },
      {
        type: 'table',
        title: 'Point mutations',
        headers: ['Type', 'What changes', 'Example'],
        rows: [
          ['Silent', 'A codon changes to another for the same amino acid', 'No effect on the protein'],
          ['Missense', 'One amino acid swapped for another', 'Sickle cell disease: glutamate → valine in β-globin'],
          ['Nonsense', 'A codon becomes a stop codon', 'Truncated protein, often non-functional'],
          ['Frameshift', 'Insertion or deletion not a multiple of 3', 'Every downstream codon scrambled; some Duchenne cases'],
        ],
      },
      {
        type: 'clinical-pearl',
        title: 'Why some boys have milder muscular dystrophy',
        content: `Duchenne and Becker muscular dystrophy both affect the dystrophin gene. Duchenne usually results from a **frameshift** deletion, so no useful protein is made. Becker deletions usually keep the reading frame **in step**, producing a shortened but partly working protein — hence a milder course.`,
      },
      {
        type: 'common-mistake',
        title: 'Introns vs exons',
        content: `**Ex**ons are **ex**pressed — they stay in the final mRNA. **In**trons are **in** the way and are removed. Both are transcribed; only exons are translated.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A single base change converts the codon UAC (tyrosine) to UAA in the middle of a gene.',
        question: 'What type of mutation is this, and what is the likely effect?',
        answer: 'A nonsense mutation. UAA is a stop codon, so translation ends early and a truncated, usually non-functional protein is made.',
      },
    ],
    summary: [
      'DNA → RNA → protein; reverse transcriptase is the exception.',
      'In RNA, adenine pairs with uracil.',
      'Helicase unwinds; primase primes; polymerase builds 5′ → 3′; ligase joins Okazaki fragments.',
      'Introns are spliced out; exons are kept.',
      'Translation starts at AUG; three stop codons.',
      'Missense = amino acid swap; nonsense = early stop; frameshift = scrambled downstream.',
    ],
    relatedLessons: ['biochemistry-enzymes', 'pathology-neoplasia'],
  },

  {
    id: 'biochemistry-signal-transduction',
    subjectId: 'biochemistry',
    order: 4,
    title: 'Signal Transduction & Second Messengers',
    description: 'How hormones and transmitters change what a cell does: receptor types and second messengers.',
    difficulty: 'advanced',
    xpReward: 60,
    practice: ['biochemistry/signal-transduction'],
    objectives: [
      'Name the four main receptor types and their speed of action.',
      'Trace the Gs, Gi and Gq pathways to their second messengers.',
      'Explain how insulin and steroid receptors signal.',
      'Explain how nitric oxide and sildenafil act through cGMP.',
    ],
    sections: [
      {
        type: 'text',
        title: 'From outside to inside',
        content: `Most signalling molecules cannot cross the cell membrane. They bind a **receptor** on the surface, which relays the message inward, often through **second messengers** — small molecules such as **cAMP, cGMP, IP₃, DAG and calcium** that spread the signal through the cell and amplify it. One hormone molecule can lead to thousands of altered enzyme molecules.`,
      },
      {
        type: 'table',
        title: 'The four receptor families',
        headers: ['Type', 'How it signals', 'Speed', 'Examples'],
        rows: [
          ['Ligand-gated ion channel', 'Binding opens a channel', 'Milliseconds', 'Nicotinic ACh receptor, GABA-A'],
          ['G protein–coupled', 'Activates a G protein, which acts on enzymes or channels', 'Seconds', 'Adrenergic, muscarinic, opioid receptors'],
          ['Enzyme-linked (tyrosine kinase)', 'Receptor phosphorylates itself and targets', 'Minutes', 'Insulin receptor, growth factor receptors'],
          ['Intracellular (nuclear)', 'Hormone–receptor complex binds DNA', 'Hours', 'Steroid and thyroid hormones'],
        ],
      },
      {
        type: 'steps',
        title: 'The three main G proteins',
        items: [
          { label: 'Gs — stimulatory', detail: 'Activates adenylyl cyclase → cAMP rises → protein kinase A is activated. Example: β1 receptors in the heart.' },
          { label: 'Gi — inhibitory', detail: 'Inhibits adenylyl cyclase → cAMP falls. Examples: α2 and M2 receptors.' },
          { label: 'Gq', detail: 'Activates phospholipase C, which splits PIP₂ into IP₃ (releases calcium from the endoplasmic reticulum) and DAG (activates protein kinase C). Example: α1 receptors, causing vasoconstriction.' },
        ],
      },
      {
        type: 'mnemonic',
        title: 'Which receptors use which G protein',
        content: `**"QISS and QIQ till you're SIQ of SQS"** — a common memory aid running through the receptors in order (α1 Gq, α2 Gi, β1 Gs, β2 Gs; M1 Gq, M2 Gi, M3 Gq; D1 Gs, D2 Gi; H1 Gq, H2 Gs; V1 Gq, V2 Gs). Most students learn the adrenergic ones first: **α1 = q, α2 = i, β = s**.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Cholera hijacks Gs',
        content: `Cholera toxin modifies the Gs protein in gut cells so it is **stuck on**. cAMP stays high, chloride channels pour chloride into the gut lumen, and water follows — causing litres of watery diarrhoea a day. Oral rehydration works because sodium–glucose transport in the gut is left intact.`,
      },
      {
        type: 'text',
        title: 'Insulin and steroids',
        content: `The **insulin receptor** is a **receptor tyrosine kinase**. Insulin binding makes the receptor phosphorylate itself and then insulin receptor substrate (IRS) proteins, setting off cascades that move **GLUT4** glucose transporters to the surface of muscle and fat cells and switch on storage pathways.

**Steroid hormones** are lipid-soluble, so they cross the membrane and bind receptors **inside** the cell. The hormone–receptor complex acts as a **transcription factor**, switching genes on or off. Effects therefore take hours, which is why steroids given for asthma or allergy do not act immediately.`,
      },
      {
        type: 'keypoint',
        title: 'Nitric oxide and cGMP',
        content: `**Nitric oxide**, a gas made by endothelial cells, diffuses into smooth muscle and activates **guanylyl cyclase**, raising **cGMP**, which relaxes the muscle and dilates vessels. **Nitrates** such as GTN release NO. **Sildenafil** blocks phosphodiesterase-5, the enzyme that breaks cGMP down, prolonging the effect — which is why combining sildenafil with nitrates can drop blood pressure dangerously.`,
      },
      {
        type: 'common-mistake',
        title: 'α1 does not use cAMP',
        content: `It is tempting to assume all adrenergic receptors work through cAMP. Only β receptors do (Gs, raising it). α1 uses Gq and calcium; α2 uses Gi and lowers cAMP.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A man with angina who takes GTN spray asks if he can use sildenafil.',
        question: 'Why is the combination dangerous?',
        answer: 'GTN raises cGMP by releasing nitric oxide; sildenafil stops cGMP being broken down. Together they cause excessive vasodilation and potentially severe hypotension.',
      },
    ],
    summary: [
      'Second messengers: cAMP, cGMP, IP₃, DAG, calcium.',
      'Gs ↑ cAMP; Gi ↓ cAMP; Gq → phospholipase C → IP₃ + DAG.',
      'α1 = Gq, α2 = Gi, β = Gs.',
      'Insulin receptor = tyrosine kinase; steroids = intracellular receptors altering transcription.',
      'NO → guanylyl cyclase → cGMP; sildenafil + nitrates is dangerous.',
    ],
    relatedLessons: ['physiology-endocrine', 'pharmacology-autonomic-drugs'],
  },

  {
    id: 'biochemistry-metabolism-integration',
    subjectId: 'biochemistry',
    order: 5,
    title: 'Integrated Metabolism: Fed & Fasting States',
    description: 'How insulin and glucagon switch the body between storing fuel and using it, from meal to starvation.',
    difficulty: 'advanced',
    xpReward: 70,
    practice: ['biochemistry/metabolism', 'physiology/endocrine'],
    objectives: [
      'Describe what the liver, muscle, fat and brain do in the fed state.',
      'Describe how the body keeps glucose up during a fast and in prolonged starvation.',
      'Explain how ketone bodies are made and used.',
      'Explain the metabolic picture of diabetic ketoacidosis.',
    ],
    sections: [
      {
        type: 'text',
        title: 'One switch: the insulin–glucagon ratio',
        content: `Whole-body metabolism is largely set by the ratio of **insulin to glucagon**. After a meal, insulin is high: the body **stores** fuel. Between meals and in fasting, glucagon dominates: the body **releases** stored fuel. Each organ responds in its own way, but the logic is always the same — keep the brain supplied with glucose.`,
      },
      {
        type: 'table',
        title: 'Fed vs fasting, organ by organ',
        headers: ['Organ', 'Fed (insulin high)', 'Fasting (glucagon high)'],
        rows: [
          ['Liver', 'Takes up glucose; makes glycogen and fat', 'Breaks down glycogen; makes new glucose (gluconeogenesis); makes ketones'],
          ['Muscle', 'Takes up glucose via GLUT4; makes glycogen and protein', 'Uses fatty acids; releases amino acids'],
          ['Adipose tissue', 'Takes up glucose and fat; stores triglyceride', 'Breaks down triglyceride (lipolysis), releasing fatty acids and glycerol'],
          ['Brain', 'Uses glucose', 'Uses glucose; switches partly to ketones after a few days'],
        ],
      },
      {
        type: 'steps',
        title: 'From last meal to starvation',
        items: [
          { label: '0–4 hours: fed', detail: 'Glucose from the meal is used and stored.' },
          { label: '4–24 hours: early fasting', detail: 'Liver glycogen keeps blood glucose up. Stores last roughly a day.' },
          { label: '1–3 days', detail: 'Gluconeogenesis takes over, using amino acids from muscle, glycerol from fat and lactate. Fatty acids fuel most tissues.' },
          { label: 'Beyond a few days', detail: 'The liver makes large amounts of ketones. The brain adapts to use them for much of its energy, sparing muscle protein.' },
        ],
      },
      {
        type: 'keypoint',
        title: 'Ketone bodies',
        content: `When fatty acids pour into the liver faster than the Krebs cycle can handle their acetyl-CoA, the liver turns it into **ketone bodies** — acetoacetate and β-hydroxybutyrate (acetone forms spontaneously and is breathed out). Other tissues, including the brain in prolonged fasting, convert them back to acetyl-CoA for fuel. The liver itself cannot use them.`,
      },
      {
        type: 'text',
        title: 'Why fat cannot become glucose',
        content: `Fatty acids are broken down to acetyl-CoA, and in humans **acetyl-CoA cannot be turned back into glucose** — the pyruvate dehydrogenase step is irreversible. Only the small **glycerol** backbone of fat can feed gluconeogenesis. That is why prolonged fasting draws on muscle protein for glucose, and why the shift to ketones matters so much for preserving muscle.`,
      },
      {
        type: 'clinical-pearl',
        title: 'Diabetic ketoacidosis',
        content: `In type 1 diabetes without insulin, the body behaves as if it were starving even with glucose sky-high. Unopposed glucagon drives gluconeogenesis and lipolysis; the liver floods the blood with **ketones**, causing a **metabolic acidosis**. High glucose spills into the urine, dragging water with it, so patients become severely **dehydrated**. Treatment is fluids, insulin and careful potassium replacement — insulin drives potassium into cells, so levels can fall dangerously.`,
      },
      {
        type: 'common-mistake',
        title: '"High glucose means the cells have plenty of fuel"',
        content: `In DKA the blood is full of glucose but the cells cannot take it in without insulin. Fat and muscle sense starvation and break down. The problem is the missing signal, not the missing fuel.`,
      },
      {
        type: 'text',
        title: 'Exercise',
        content: `During exercise adrenaline and glucagon rise and insulin falls, mobilising glycogen and fat even in the fed state. Muscle contraction also moves GLUT4 to the surface **without insulin**, which is why exercise lowers blood glucose and improves insulin sensitivity in type 2 diabetes.`,
      },
      {
        type: 'case',
        title: 'Apply it',
        vignette: 'A 19-year-old with type 1 diabetes stopped her insulin during a stomach bug. She is drowsy, breathing deeply and fast, and her breath smells fruity. Glucose is 28 mmol/L.',
        question: 'Explain the deep breathing and the smell.',
        answer: 'Diabetic ketoacidosis. Ketones cause a metabolic acidosis, and deep rapid (Kussmaul) breathing blows off CO₂ to compensate. The fruity smell is acetone.',
      },
    ],
    summary: [
      'Insulin high = store; glucagon high = release.',
      'Liver glycogen lasts about a day; then gluconeogenesis.',
      'Fatty acids cannot make glucose; glycerol can.',
      'Ketones are made by the liver and used by other tissues, including the brain in prolonged fasting.',
      'DKA: no insulin → lipolysis, ketones, acidosis, dehydration.',
      'Exercise moves GLUT4 to the surface without insulin.',
    ],
    relatedLessons: ['biochemistry-metabolism', 'physiology-endocrine'],
  },
];
