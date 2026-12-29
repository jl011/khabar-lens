// Figures and tables from the project report "Cross-Lingual Transformer-Based
// Multilingual Fake News Detection with Explainable AI".

export const project = {
  title: "Cross-Lingual Transformer-Based Multilingual Fake News Detection with Explainable AI",
  author: "Jai Lakshmi",
  rollNo: "2304921690031",
  supervisor: "Dr. Aishwarya, Assistant Professor",
  institute: "KCC Institute of Technology and Management, Greater Noida",
  university: "Dr A P J Abdul Kalam Technical University, Lucknow",
  session: "2026–2027",
};

export const pipelineStages = [
  {
    name: "Data ingestion",
    summary: "Imports corpora and applies filters.",
    points: ["Import English and Hindi corpora", "Retain source tags", "Apply duplicate and leakage filters"],
  },
  {
    name: "Cleaning and tokenisation",
    summary: "Prepares text for the model.",
    points: ["Fix Unicode and extra space issues", "Preserve case and punctuation", "Tokenise with XLM-R SentencePiece"],
  },
  {
    name: "Encoder and classifier",
    summary: "Classifies text as real or fake.",
    points: ["Encode tokens with XLM-RoBERTa", "Apply a binary linear head", "Output class probabilities"],
  },
  {
    name: "Attribution layer",
    summary: "Explains each prediction.",
    points: ["Compute token-level SHAP scores", "Merge subwords into whole words", "Optionally validate with LIME"],
  },
  {
    name: "Evaluation and app",
    summary: "Reports metrics and displays results.",
    points: ["Report English and Hindi scores separately", "Produce confusion matrices", "Show live word highlights"],
  },
];

export const objectives = [
  "A modular five-stage English and Hindi misinformation classification workflow using XLM-R to assess cross-lingual generalisability.",
  "A SHAP-based explainable AI tool (with LIME as an additional validation method) which merges sub-word units to emphasise full words.",
  "A like-for-like comparison of lexical (Naive Bayes, TF-IDF + Logistic Regression, SVM), neural (CNN, LSTM, CNN-LSTM) and multilingual transformer (mBERT, MuRIL) models.",
  "A rigorous methodology: stratified 70/15/15 allocation, near-duplicate and translation-overlap removal, parallel English and Hindi reporting and manual investigation of explanation consistency.",
];

export const advantages: [string, string][] = [
  ["Largely analyse only English text", "Handles English and Hindi with one encoder (XLM-R)"],
  ["Give little information about the decision", "Highlights influential words using SHAP"],
  ["Combined scores can hide weak Hindi performance", "Reports English and Hindi separately"],
  ["Lexical features give limited contextual transfer", "Uses contextual multilingual representations"],
  ["Outputs may be read as certain verdicts", "Presents results as probability estimates"],
  ["Subword tokens are hard to read", "Subwords merged into whole words"],
  ["Data leakage can inflate scores", "Duplicate, translation and boilerplate filtering"],
  ["Faults are hard to isolate in one script", "Five independent, separately analysable stages"],
];

export const researchGaps = [
  ["Cross-lingual disparity", "English detectors still outperform those for most Indian languages, and consolidated accuracy figures obscure poor Hindi performance."],
  ["Opacity", "Models give a yes/no result but rarely identify the relevant tokens."],
  ["Topic specialisation", "Models trained on one theme lean on topic-specific vocabulary and lose accuracy elsewhere."],
  ["Formal and informal Hindi", "Conventional Hindi benchmarks do not consider romanised or code-mixed Hinglish."],
  ["Classification versus fact-checking", "A statistical classifier judges similarity to labelled training text; it does not compare statements with external sources."],
] as const;

export const modelOverview: string[][] = [
  ["Naive Bayes", "Sparse lexical", "Fast, simple baseline", "Feature independence assumption", "Baseline"],
  ["TF-IDF + LogReg", "Weighted lexical", "Readable linear weights", "No contextual transfer", "Lexical baseline"],
  ["SVM", "Sparse lexical", "Strong classical baseline", "No multilingual pretraining", "Baseline"],
  ["CNN", "Local n-gram filters", "Captures local phrase patterns", "Limited long-range context", "Neural baseline"],
  ["LSTM", "Sequential states", "Models word order", "Weak cross-lingual transfer", "Neural baseline"],
  ["CNN-LSTM", "Local + sequential", "Combines phrase and order cues", "Needs task-specific training", "Neural comparison"],
  ["BERT", "Contextual transformer", "Strong monolingual encoder", "Monolingual only", "Reference"],
  ["RoBERTa", "Optimized transformer", "Improved pretraining recipe", "Not India-specific", "Reference"],
  ["mBERT", "Multilingual transformer", "Shared 104-language space", "Uneven low-resource quality", "Comparison"],
  ["XLM-R", "Large multilingual", "Strong cross-lingual transfer", "Compute and XAI cost", "Primary backbone"],
  ["MuRIL", "Indian-language", "Handles Hindi + transliteration", "Requires task fine-tuning", "Alternative"],
  ["LIME", "Local surrogate", "Model-agnostic", "Unstable across runs", "Optional XAI"],
  ["SHAP", "Additive attribution", "Principled Shapley values", "Slow on long sequences", "Primary XAI"],
];

export const datasets: string[][] = [
  ["CONSTRAINT 2021", "English (~10,700 posts) & Hindi task", "Social-media COVID-19 fake news and Hindi hostile posts", "Primary benchmark (70/15/15 split)"],
  ["Hindi Fake-News Corpus (2025)", "Hindi (6,724 articles)", "Independent Hindi news collection", "External Hindi domain-transfer test"],
  ["FakeNewsNet", "English (text + social)", "News articles with propagation metadata", "Optional external text-only test"],
  ["LIAR", "English (~12,800 statements)", "Multi-class political claims from PolitiFact", "Historical reference (different labels)"],
  ["Manual Hinglish Set (optional)", "Code-mixed Hindi-English", "Small manually labelled social-media set", "Separate code-mixing stress test"],
];

export const partitions: string[][] = [
  ["English Train (70%)", "8,560", "5,938", "3,098 / 2,840", "128"],
  ["English Val (15%)", "8,560", "1,273", "664 / 609", "128"],
  ["English Test (15%)", "8,560", "1,273", "664 / 609", "128"],
  ["Hindi Train (70%)", "8,180", "5,695", "3,029 / 2,666", "128"],
  ["Hindi Val (15%)", "8,180", "1,220", "649 / 571", "128"],
  ["Hindi Test (15%)", "8,180", "1,221", "650 / 571", "128"],
];

export const leakageChecks = [
  ["Near-duplicate filtering", "Social media data often contains similar posts which differ only in URL, reference or hashtag. Filtering them stops models being rewarded for rote learning."],
  ["Translation overlap filtering", "If an English version of a rumour is in the English training set and also appears in the Hindi test set, zero-shot transfer looks unnaturally good. Overlapping translations are removed."],
  ["Boilerplate filtering", "Headings such as “Fact Check:” easily become lazy markers. Removing boilerplate makes the model analyse the statement itself."],
] as const;

export type ModelResult = {
  model: string;
  family: "Classical" | "Neural" | "Transformer";
  enAcc: number;
  enF1: number;
  hiAcc: number;
  hiF1: number;
  trainTime: number;
  primary?: true;
};

export const modelResults: ModelResult[] = [
  { model: "Naive Bayes", family: "Classical", enAcc: 90.34, enF1: 90.22, hiAcc: 89.43, hiF1: 89.41, trainTime: 2.22 },
  { model: "TF-IDF + LogReg", family: "Classical", enAcc: 92.14, enF1: 92.11, hiAcc: 93.37, hiF1: 93.35, trainTime: 0.99 },
  { model: "SVM", family: "Classical", enAcc: 93.48, enF1: 93.46, hiAcc: 94.19, hiF1: 94.17, trainTime: 0.65 },
  { model: "CNN-LSTM", family: "Neural", enAcc: 52.32, enF1: 34.64, hiAcc: 85.42, hiF1: 85.24, trainTime: 11.1 },
  { model: "mBERT", family: "Transformer", enAcc: 97.64, enF1: 97.64, hiAcc: 96.72, hiF1: 96.71, trainTime: 320.2 },
  { model: "XLM-R (Primary)", family: "Transformer", enAcc: 97.8, enF1: 97.79, hiAcc: 96.81, hiF1: 96.79, trainTime: 351.4, primary: true },
  { model: "MuRIL (Optional)", family: "Transformer", enAcc: 97.09, enF1: 97.09, hiAcc: 96.72, hiF1: 96.71, trainTime: 340.5 },
];

export type Regime = { name: string; tp: number; tn: number; fp: number; fn: number; macroF1: number };

export const regimes: Regime[] = [
  { name: "Monolingual (English)", tp: 588, tn: 657, fp: 7, fn: 21, macroF1: 97.79 },
  { name: "Monolingual (Hindi)", tp: 547, tn: 635, fp: 15, fn: 24, macroF1: 96.79 },
  { name: "Joint Bilingual (English)", tp: 588, tn: 654, fp: 10, fn: 21, macroF1: 97.56 },
  { name: "Joint Bilingual (Hindi)", tp: 544, tn: 636, fp: 14, fn: 27, macroF1: 96.62 },
  { name: "Zero-Shot (EN → HI)", tp: 563, tn: 137, fp: 513, fn: 8, macroF1: 51.42 },
];

export const evaluationDimensions: string[][] = [
  ["In-domain classification", "Accuracy, Precision, Recall, F1, Macro-F1, Confusion Matrix", "Measure overall and class-wise performance"],
  ["Language-wise breakdown", "Separate English and Hindi scores; monolingual, bilingual, zero-shot runs", "Verify cross-lingual transfer without aggregate masking"],
  ["External / domain transfer", "Evaluation on held-out external corpus (e.g. 2025 Hindi set)", "Test robustness beyond COVID-19 vocabulary"],
  ["Qualitative XAI audit", "Manual review of SHAP highlights on TP, TN, FP, FN samples", "Catch dataset shortcuts vs. plausible linguistic cues"],
  ["Explanation stability", "Minor, meaning-preserving edits to input text", "Check whether top SHAP words stay consistent"],
];

export const shapExamples = [
  {
    kind: "False Positive (Real)",
    snippet: "Brazil's President Jair Bolsonaro tests positive for COVID-19. Brazil has 1.6M confirmed c...",
    predTrue: "Predicted Fake · Actually Real",
    words: [
      { word: "Brazil", score: 0.098 },
      { word: "death", score: 0.089 },
      { word: "virus", score: 0.081 },
      { word: "confirm", score: -0.087 },
      { word: "https", score: -0.08 },
      { word: "cases", score: -0.057 },
    ],
  },
  {
    kind: "False Negative (Fake)",
    snippet: "#Kidney Transplant using lymphocyte depleting induction & standard maintenance immunosu...",
    predTrue: "Predicted Real · Actually Fake",
    words: [
      { word: "pande", score: 0.068 },
      { word: "#", score: 0.059 },
      { word: "lymph", score: 0.048 },
      { word: "height", score: -0.093 },
      { word: "standard", score: -0.075 },
      { word: "maintenance", score: -0.067 },
    ],
  },
];

export const limits = [
  ["Domain adaptation", "A model trained on CONSTRAINT 2021 is likely to absorb pandemic-related terms, so it may do worse on political and economic misinformation."],
  ["Spoken and code-switched Hindi", "Devanagari and romanised Hinglish are heavily tokenised; India-specific encoders such as MuRIL are likely to handle messy social-media Hindi better than XLM-R."],
  ["No access to external information", "Without reference to outside sources, a text classifier cannot confirm the truth of novel but realistic misinformation."],
  ["Text-only", "Visuals, deceptive video previews, source reliability and retweet activity are left out so that text can be analysed in isolation."],
] as const;

export const futureScope = [
  ["Code-mixed Hinglish studies", "Ablation studies on code-mixed Hinglish data using both MuRIL and IndicBERT."],
  ["More Indian languages", "Extend the same workflow to further Indian languages."],
  ["Information retrieval", "Combine the classifier with a separate information retrieval component."],
  ["Image encoding", "Add image encoding to analyse visual content."],
  ["Source graph encoding", "Use information about how content spreads."],
] as const;

export const training = {
  hardware: "Google Colab, NVIDIA Tesla T4 GPU",
  seed: 42,
  maxTokens: 128,
  epochs: 3,
  batchSize: 16,
  learningRate: "2 × 10⁻⁵",
  weightDecay: 0.01,
  xlmrTime: "705.5 s",
  totalTime: "1,381.2 s",
  dedup: "76 near-identical English and 44 near-identical Hindi posts removed (English 8,560 → 8,484; Hindi 8,180 → 8,136).",
};

export const references = [
  "K. Shu, A. Sliva, S. Wang, J. Tang, and H. Liu, “Fake news detection on social media: A data mining perspective,” ACM SIGKDD Explorations Newslett., vol. 19, no. 1, pp. 22–36, 2017.",
  "B. Guo et al., “How close is ChatGPT to human experts? Comparison corpus, evaluation, and detection,” arXiv:2301.07597, 2023.",
  "P. Patwa et al., “Overview of CONSTRAINT 2021 shared tasks: Detecting English COVID-19 fake news and Hindi hostile posts,” Springer, 2021, pp. 42–53.",
  "R. Jadhav, V. Meshram, A. Bhosle, K. Patil, S. Dash, and S. Jadhav, “Explainable multilingual and multimodal fake-news detection: Toward robust and trustworthy AI for combating misinformation,” Frontiers Artif. Intell., 2025.",
  "“Claim detection for automated fact-checking: A survey on monolingual, multilingual and cross-lingual research,” Natural Lang. Process. J., vol. 7, Art. no. 100066, 2024.",
  "S. Khanuja et al., “MuRIL: Multilingual representations for Indian languages,” arXiv:2103.10730, 2021.",
  "A. B. Athira, S. D. Madhu Kumar, and A. M. Chacko, “A systematic survey on explainable AI applied to fake news detection,” Eng. Appl. Artif. Intell., vol. 122, Art. no. 106087, 2023.",
  "A. Conneau et al., “Unsupervised cross-lingual representation learning at scale,” in Proc. ACL, 2020, pp. 8440–8451.",
  "P. Patwa et al., “Fighting an infodemic: COVID-19 fake news dataset,” CONSTRAINT resource paper, 2020.",
  "S. M. Lundberg and S.-I. Lee, “A unified approach to interpreting model predictions,” in Adv. Neural Inf. Process. Syst., vol. 30, 2017.",
  "M. T. Ribeiro, S. Singh, and C. Guestrin, “‘Why should I trust you?’: Explaining the predictions of any classifier,” in Proc. KDD, 2016, pp. 1135–1144.",
  "W. Y. Wang, “‘Liar, liar pants on fire’: A new benchmark dataset for fake news detection,” in Proc. ACL, 2017.",
  "K. Shu, D. Mahudeswaran, S. Wang, D. Lee, and H. Liu, “FakeNewsNet: A data repository with news content, social context and dynamic information for studying fake news on social media,” arXiv:1809.01286, 2018.",
  "K. Shu, S. Wang, and H. Liu, “Exploiting tri-relationship for fake news detection,” arXiv:1712.07709, 2017.",
  "J. Devlin, M.-W. Chang, K. Lee, and K. Toutanova, “BERT: Pre-training of deep bidirectional transformers for language understanding,” in Proc. NAACL-HLT, 2019.",
  "Y. Liu et al., “RoBERTa: A robustly optimized BERT pretraining approach,” arXiv:1907.11692, 2019.",
  "A. Glazkova, M. Glazkov, and T. Trifonov, “Fine-tuning of pre-trained transformer models for fake news detection,” CONSTRAINT@AAAI, 2021.",
  "“Fake news detection in Indian languages: A case study with Hindi using CNN-LSTM,” Procedia Comput. Sci., vol. 259, pp. 150–160, 2025.",
  "A. Kukkar and G. Kaur, “AEC: A novel adaptive ensemble classifier with LIME and SHAP-based interpretability for fake news detection,” Expert Syst. Appl., vol. 281, Art. no. 127751, 2025.",
  "“Artificial intelligence-based fake news detection methods in social media: A comprehensive survey and future directions,” IEEE RCSM, 2025/2026.",
  "J. Lv, Y. Gao, L. Li, L. Shi, et al., “Multi-modal fake news detection: A comprehensive survey on deep learning technology, advances, and challenges,” J. King Saud Univ. - Comput. Inf. Sci., 2025.",
  "B. R. Irnawan, Y. Suzuki, N. Tomuro, and F. Fukumoto, “Multi-agent cross-lingual veracity assessment for explainable fake news detection,” in Findings IJCNLP-AACL, 2025, pp. 2195–2213.",
  "X. Yang, W. Cheng, L. Petzold, W. Y. Wang, and H. Chen, “A survey on LLM-generated text detection: Necessity, methods, and future directions,” Comput. Linguistics, 2023.",
  "S. Wu and M. Dredze, “Do explicit alignments robustly improve multilingual encoders?” in Proc. EMNLP, 2020, pp. 4471–4482.",
  "T. Dhamecha et al., “Role of language relatedness in multilingual fine-tuning of language models: A case study in Indo-Aryan languages,” in Proc. EMNLP, 2021.",
  "R. Patil et al., “Vyākarana: A colorless green benchmark for syntactic evaluation in Indic languages,” in Multilingual Representation Learn. Workshop, 2021, pp. 153–165.",
  "S. Aggarwal, S. Kumar, and R. Mamidi, “Efficient multilingual text classification for Indian languages,” in Proc. RANLP, 2021, pp. 19–25.",
];
