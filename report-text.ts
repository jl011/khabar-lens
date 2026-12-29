// Longer text sections from the project report, shown on the Report page.

export const abstract =
  "Misinformation spreads quickly through smartphones and messaging services, yet most automated detectors analyse only English text and explain little. This project develops a text-based system that classifies English and Hindi news as real or fake. It adds a binary classification head to the multilingual XLM-RoBERTa model, uses SHAP to highlight the words that influence each prediction, and presents results in a Streamlit interface as probability estimates. On held-out CONSTRAINT 2021 data, the model achieved 97.80% accuracy for English and 96.81% for Hindi, ahead of the classical, neural and other transformer baselines. Transfer from English to Hindi without Hindi training reached only 51.42% Macro-F1, showing that labelled target-language data remains essential. The system helps users inspect the basis of a prediction, but it does not replace fact-checking.";

export const keywords = [
  "Misinformation detection",
  "Cross-lingual NLP",
  "XLM-RoBERTa",
  "Interpretable AI",
  "SHAP",
  "Hindi text classification",
];

export const background = [
  "Smartphones and messaging services have largely eroded fact-checking processes. Sensationalist, often mis-contextualised headlines and statements can be disseminated to wide audiences before fact checkers flag them. In response, natural language processing has moved towards neural sequential encoding and multilingual transformer networks.",
  "This work focuses on a targeted engineering problem: distinguishing authentic from fake news in both English and Hindi, and identifying the key words underpinning the model’s classifications. It combines an XLM-RoBERTa multilingual core with SHAP for local word-level analysis, uses CONSTRAINT 2021 as the supervised reference point and Streamlit for exploratory visualisation. Image tampering, web source mining and social network graph analysis are deliberately excluded to keep the comparison tightly controlled.",
  "It is also important to set suitable expectations. A classifier can recognise whether an input is similar to the ‘real’ or ‘fake’ items in its training data. Comprehensive automated fact-checking would also need entity recognition, document search, source consensus and reason-then-validate steps. This system is therefore an aide to a fact-verifier, not a fully automated one.",
];

export const problem = [
  {
    title: "Understanding the users’ challenges",
    body: "Hundreds of millions of people in India access news in Hindi, yet Hindi misinformation datasets lag well behind those for English. Genuine social media content also mixes Devanagari characters, romanised text and English. Work on MuRIL showed that English models cannot simply be adapted to Indian-language data.",
  },
  {
    title: "Shortcomings in current systems",
    body: "People are reluctant to use ‘black box’ classifiers. If a classifier labels a true article as false without justification, people immediately doubt its reliability. Word-level justifications let both users and system creators analyse the basis for a decision.",
  },
  {
    title: "The core challenge",
    body: "Readers need to judge English and Hindi news text and see why a classifier reached its decision: accurate classification in both languages, results reported separately for each language, word-level explanations for each prediction, and results presented as probability estimates, not certainties.",
  },
  {
    title: "Closing the gap",
    body: "The solution combines a shared multilingual encoder (XLM-RoBERTa) with a binary classification head, SHAP-based word-level attribution, and an interactive interface.",
  },
];

export const aim =
  "The aim of the project is to develop a Cross-Lingual Fake News Detection System: an explainable text classification system that distinguishes authentic from fake news in English and Hindi. The main technology is XLM-RoBERTa with a binary classification head. The data is the CONSTRAINT 2021 corpus, divided into stratified 70/15/15 training, validation and test sets. For safe use, the interface presents each result as a probability estimate and avoids terms such as ‘Verified True’.";

export const scopeIncludes = [
  "Binary classification of English and Hindi news text",
  "Word-level explanation of predictions",
  "Comparison with lexical, neural and multilingual transformer baselines",
];

export const scopeAvoids = [
  "Image tampering analysis, web source mining and social media network graph analysis",
  "Checking statements against external information sources",
];

export const targetUsers = [
  "Readers of English and Hindi news",
  "Fact checkers who need an aid for screening text",
  "Developers and researchers analysing model decisions",
];

export const literature = [
  {
    title: "Benchmarks and neural models",
    body: "LIAR offered about 12,800 short political statements annotated by PolitiFact, and FakeNewsNet linked articles with social media responses and publishers — informative, but social graph data degrades as profiles are removed and API access is revoked. CNNs and LSTMs learnt n-gram and sequential patterns automatically. BERT introduced deep two-way pre-training and simple fine-tuning, RoBERTa improved the recipe, and XLM-RoBERTa was trained on over 2 TB of CommonCrawl data across 100 languages, outperforming mBERT on multilingual tasks. CONSTRAINT 2021 provides around 10,700 annotated English COVID-19 posts alongside a Hindi set, where BERT-type models topped the ranking.",
  },
  {
    title: "Post-hoc explanations",
    body: "An overall confidence score seldom convinces a doubter; people want to know which tokens were seen as problematic. LIME perturbs the text and fits a local linear approximation — model-agnostic but computationally heavy and unstable across runs. SHAP, rooted in cooperative game theory, measures each token’s incremental impact from a reference point. SHAP is the primary method here, with LIME optionally used to corroborate. Highlighting a word such as ‘shocking’ shows what drove the model; it does not confirm a statement is false.",
  },
  {
    title: "Future trends (2024–2026)",
    body: "Recent surveys highlight three trends: improved cross-lingual encoding, text-image integration and built-in explainability, while benchmark quality and support for under-resourced languages remain problems. Multi-agent cross-lingual systems source English evidence for non-English claims, and research on LLM-generated text warns that editing, translating and rephrasing blur the line between human and machine text.",
  },
  {
    title: "Traditional detection systems",
    body: "Early classifiers used handcrafted features — word and character n-grams, parts of speech, punctuation and sentiment — with Naive Bayes, Logistic Regression and SVM. They train quickly and linear coefficients are easy to read, so they are kept as baselines: if an expensive transformer cannot clearly beat Logistic Regression or SVM with TF-IDF on the same split, its cost is not justified. Lexical models struggle with new domains and languages.",
  },
  {
    title: "Cross-lingual misinformation detection",
    body: "Misinformation is often translated: English rumours reappear in Hindi with new names and expressions. English-based detectors cannot easily handle Hindi because script, syntax and the amount of annotated data all change at once. Cross-lingual learning maps languages into a common space so English data can inform Hindi predictions, but performance must still be measured on the target language. English and Hindi results are therefore always analysed separately.",
  },
  {
    title: "Hindi and code-mixing",
    body: "Real-world Hindi posts mix Devanagari and roman characters and are code-mixed with English. General tokenisers split such text into long strings of sub-words that are hard to read. MuRIL addressed this by pre-training on Indian languages, bilingual and romanised data, and outperformed mBERT on Indian-language tasks. As no base model dominates for all forms of Hindi, standard benchmarks are used, with a small manually labelled Hinglish set as an additional stress test.",
  },
  {
    title: "Corpus issues",
    body: "A supervised model is limited by its training data. Models trained on pandemic posts may simply learn disease vocabulary; those trained on PolitiFact statements fixate on political names. Labels such as ‘fake’, ‘satire’, ‘misleading’ and ‘unconfirmed’ mean different things in different sources, so external datasets are kept as separate test bodies rather than merged, and duplicates and translated versions of the same rumour are removed.",
  },
  {
    title: "Relevance to the project",
    body: "This work is an analysis and composition study, not a new model. Its novelty lies in combining XLM-R, SHAP and careful evaluation into one English-Hindi workflow, comparing XLM-R with lexical and neural baselines on the same data partitions, and examining under-represented languages together with the robustness of explanations.",
  },
];

export const functionalRequirements = [
  "Accept English or Hindi news text",
  "Predict the class and its probability",
  "Highlight the words influencing the prediction",
];

export const nonFunctionalRequirements: [string, string][] = [
  ["Usability", "Results and influencing words are readable in a web interface"],
  ["Performance and reliability", "Inputs limited to 128 tokens; random seed fixed at 42"],
  ["Scalability", "More Indian languages can be added later"],
];

export const feasibility: string[][] = [
  ["Technical", "Trained on a Google Colab NVIDIA Tesla T4 GPU; total training time 1,381.2 s across all models."],
  ["Economic", "Uses a Google Colab GPU."],
  ["Operational", "The interface shows the class, probability and influencing words."],
];

export const architectureLayers = [
  ["Data layer", "CONSTRAINT 2021 English and Hindi corpora"],
  ["Pre-processing layer", "Unicode and space fixes, leakage filters, XLM-R SentencePiece"],
  ["Model layer", "XLM-RoBERTa encoder + binary classification head"],
  ["Explanation layer", "SHAP (LIME optional), sub-word to word aggregation"],
  ["Presentation layer", "App, evaluation metrics, confusion matrices"],
] as const;

export const sequenceSteps = [
  ["User → App", "Enter news text"],
  ["App → Pre-processor / Tokeniser", "Send text"],
  ["Tokeniser → XLM-R classifier", "Token IDs"],
  ["Classifier → App", "Class and probability"],
  ["App → SHAP explainer", "Request explanation"],
  ["SHAP explainer → Classifier", "Score perturbed inputs"],
  ["SHAP explainer → App", "Word-level SHAP values"],
  ["App → User", "Prediction with highlights"],
] as const;

export const activitySteps = [
  "Start",
  "Enter news text",
  "Pre-process and tokenise",
  "Classify with XLM-R",
  "Compute SHAP values and merge into words",
  "Display class, probability and highlighted words",
  "Check another text? Yes → back to entering text. No → End",
];

export const useCases = [
  "Enter English or Hindi text",
  "View predicted class and probability",
  "Inspect word-level SHAP highlights",
];

export const trainingRegimes = [
  ["Monolingual", "Train and test in English and Hindi individually to find the monolingual maxima."],
  ["Bilingual", "Train on English and Hindi together; test each language individually."],
  ["Zero-shot cross-lingual", "Train only in English and test in Hindi without any Hindi-specific training."],
] as const;

export const operationalSummary = [
  "Ingest and filter the data",
  "Clean and tokenise the text",
  "Encode and classify with XLM-R",
  "Explain with SHAP and display the result",
];

export const conclusion = [
  "This work introduces and assesses an end-to-end, text-only approach to English-Hindi fake news recognition, with XLM-RoBERTa for multilingual encoding, SHAP for per-word importance and an interactive app for visualisation. Compared with lexical, neural and multilingual transformer approaches on stratified 70/15/15 partitions after de-duplication, with English and Hindi analysed separately, XLM-R achieves Macro-F1 scores of 97.79% (English) and 96.79% (Hindi). Training both languages in one encoder gives almost the same results as training each alone.",
  "However, English-to-Hindi zero-shot transfer only manages a Macro-F1 of 51.42%, so labelled target-language data continues to be crucial. The long-term direction is to build further capabilities on a verified English-Hindi text baseline.",
];
