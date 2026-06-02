import { useState } from "react";

const units = [
  {
    id: 1,
    title: "Unit I: Introduction to AI & ML",
    color: "purple",
    topics: [
      {
        id: "u1t1",
        title: "Artificial Intelligence — Definition & Examples",
        marks: "2 / 7",
        type: "Theory + Application",
        core: `AI is the simulation of human intelligence by machines. It enables systems to learn, reason, perceive, and make decisions — tasks that normally require human cognition.`,
        why: `Every paper starts here. Prof expects you to go beyond the definition and connect AI to real engineering systems (smart grids, autonomous vehicles, healthcare diagnostics).`,
        profExpects: `For 2 marks: one clean sentence definition + one example. For 7 marks: definition → types (Narrow/General/Super) → working principle → 3 real-world examples with engineering context → diagram of AI hierarchy.`,
        answer: `Artificial Intelligence (AI) is a branch of computer science that builds systems capable of performing tasks requiring human intelligence — including learning, reasoning, problem-solving, perception, and natural language understanding.\n\nKey examples:\n• Healthcare: CNNs analyse MRI scans to detect tumours with pixel-level accuracy.\n• Autonomous vehicles: Deep neural networks process LiDAR + camera feeds for real-time path planning.\n• NLP: Transformer models (ChatGPT, Gemini) generate fluent, context-aware text.\n• Smart Grids: LSTM networks forecast power demand, preventing grid instability.`,
        diagram: "ai_hierarchy",
        numerical: null,
      },
      {
        id: "u1t2",
        title: "Narrow AI vs General AI vs Super AI",
        marks: "7 / 8",
        type: "Compare & Contrast",
        core: `Narrow AI (Weak AI): Does ONE specific task brilliantly but cannot transfer skills. General AI (AGI): Human-level cognitive flexibility across ALL domains — currently theoretical. Super AI (ASI): Surpasses all human intelligence — hypothetical, carries existential risk.`,
        why: `Appears in all 3 predicted papers. Prof wants real-world examples and a clear capability/limitation table.`,
        profExpects: `A 3-column comparison table (Capabilities | Limitations | Examples) + 2 real-world examples per type. Mention that no true AGI exists yet — current models are advanced Narrow AI.`,
        answer: `Narrow AI: Spam filters (Naive Bayes), recommendation engines (Netflix/Amazon), facial recognition. Operates ONLY in its training domain.\n\nGeneral AI: Theoretical system with human-level adaptability, abstract reasoning, and self-correction across any domain. No real system achieves this today — GPT-4 is still Narrow AI.\n\nSuper AI: Theoretical entity vastly exceeding human intellect in science, creativity, strategy. Raises major ethical/existential concerns.`,
        diagram: "ai_types",
        numerical: null,
      },
      {
        id: "u1t3",
        title: "Machine Learning — Definition & Milestones",
        marks: "2 / 7",
        type: "Theory + History",
        core: `ML is a subset of AI where algorithms automatically learn from data and improve performance without being explicitly programmed. Instead of rules → output, ML learns rules from data.`,
        why: `Foundation for all 5 units. Prof asks for milestones specifically — memorise the 5 key years.`,
        profExpects: `Definition + the 5 historical milestones in order. For 7 marks: milestones with brief impact of each.`,
        answer: `Key milestones:\n1952 — Arthur Samuel: Self-learning checkers program; coined "Machine Learning".\n1957 — Rosenblatt: Perceptron — first artificial neural network for binary classification.\n1986 — Hinton et al.: Backpropagation algorithm — enabled training of multi-layer networks.\n1995 — Cortes & Vapnik: Support Vector Machines; Breiman: Random Forests.\n2012 — AlexNet: Deep learning revolution; dominated ImageNet, surpassed hand-crafted features.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u1t4",
        title: "Supervised vs Unsupervised vs Reinforcement Learning",
        marks: "2 / 7 / 8",
        type: "Compare + Illustrate",
        core: `Supervised: Labeled data → learns mapping X→Y. Classification + Regression.\nUnsupervised: Unlabeled data → finds hidden patterns. Clustering + Association.\nReinforcement: Agent learns through reward/penalty in environment. Trial-and-error.`,
        why: `Appears in all 3 papers. This is the most-tested topic in Unit I. Prof wants examples + comparison table.`,
        profExpects: `A 3-way table (Data | Task | Algorithm | Example) + one paragraph per type with a concrete example. For 8 marks, add real-world engineering applications.`,
        answer: `Supervised: Email spam detection (labeled spam/not-spam). Algorithms: SVM, KNN, Decision Tree, Linear Regression.\n\nUnsupervised: Customer segmentation using K-Means — no labels, groups customers by purchase behavior. Algorithms: K-Means, DBSCAN, Apriori.\n\nReinforcement: Traffic signal control — agent (controller) learns optimal timing by receiving rewards (reduced wait time) and penalties (congestion). Algorithms: Q-Learning, DQN.`,
        diagram: "three_learning",
        numerical: null,
      },
      {
        id: "u1t5",
        title: "Training Phase vs Testing Phase",
        marks: "2 / 7",
        type: "Compare",
        core: `Training: Model sees labeled data, updates parameters, minimises loss function (e.g. MSE). Testing: Parameters FROZEN, model evaluated on unseen data to measure generalisation.`,
        why: `2-mark question in Paper 2. Essential to understand before Unit III.`,
        profExpects: `A comparison table + the workflow: Data Collection → Split (70/80% train, 20/30% test) → Training → Testing → Evaluation.`,
        answer: `Training Phase: Algorithm processes training set, adjusts weights/biases to minimise loss. Multiple iterations (epochs). Computationally heavy.\n\nTesting Phase: Frozen parameters, evaluated on unseen data. Unbiased proxy for real-world performance. Used to detect overfitting.\n\nKey metric: If training accuracy >> testing accuracy → overfitting. Use cross-validation to get reliable estimates.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u1t6",
        title: "Complete ML Process: Collection to Deployment",
        marks: "8",
        type: "Process / Workflow",
        core: `8-step lifecycle: Collect → Preprocess → Feature Engineer → Select Model → Train → Hyperparameter Tune → Evaluate → Deploy → Monitor`,
        why: `8-mark question in Paper 2. Prof wants the full pipeline with what happens at each step and the tools used.`,
        profExpects: `Numbered steps with 1-2 lines each. Mention Docker, REST APIs, cloud (AWS/Azure), and model monitoring/retraining.`,
        answer: `1. Data Collection: IoT sensors, databases, web scraping, APIs.\n2. Preprocessing: Handle missing values, remove duplicates, treat outliers, standardise formats.\n3. Feature Engineering: Normalisation, one-hot encoding, PCA for dimensionality reduction.\n4. Model Selection: Choose algorithm based on problem type (classification → SVM/DT; regression → Linear Regression).\n5. Training: Optimise parameters using training set.\n6. Hyperparameter Tuning: Grid Search / Random Search for learning rate, depth, etc.\n7. Evaluation: F1-Score, ROC-AUC, MAE on test set.\n8. Deployment: Containerise (Docker), expose via REST API on cloud.\n9. Monitoring: Detect data drift, retrain periodically.`,
        diagram: null,
        numerical: null,
      },
    ],
  },
  {
    id: 2,
    title: "Unit II: Data Preprocessing & Feature Engineering",
    color: "teal",
    topics: [
      {
        id: "u2t1",
        title: "Data Preprocessing — Overview & Pipeline",
        marks: "2 / 8",
        type: "Definition + Process",
        core: `Preprocessing transforms raw, messy data into a clean, structured format suitable for model training. It resolves: missing values, outliers, duplicates, inconsistent formats, and scale differences.`,
        why: `The foundation of every ML pipeline. Prof tests the complete pipeline for 8 marks.`,
        profExpects: `For 2 marks: definition. For 8 marks: full pipeline with 10 steps in order.`,
        answer: `Complete Preprocessing Pipeline:\n1. Data Collection\n2. Data Integration (merging sources)\n3. Data Cleaning (remove errors/duplicates)\n4. Handle Missing Values (imputation/deletion)\n5. Outlier Detection & Treatment (Z-score, IQR)\n6. Data Transformation\n7. Feature Selection/Extraction\n8. Encoding Categorical Variables (Label/One-Hot)\n9. Normalisation/Standardisation\n10. Train-Test Split`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u2t2",
        title: "Missing Values — Causes & Handling Techniques",
        marks: "2 / 7 / 8",
        type: "Definition + Techniques",
        core: `Missing values = absent data entries (NaN, NULL, blank). Caused by sensor dropout, incomplete surveys, data integration errors. Must be handled — they reduce accuracy and introduce bias.`,
        why: `Appears in all 3 papers. One of the most-repeated topics. Prof expects all 9 techniques.`,
        profExpects: `For 7 marks: list all techniques with one-line descriptions and when to use each. For 8 marks: add impact on model performance for key techniques.`,
        answer: `Techniques:\n1. Row Deletion: Remove records with missing values. Use only when <5% data is missing.\n2. Column Deletion: Remove features with too many missing values.\n3. Mean Imputation: Replace with column mean. Best for normally distributed data.\n4. Median Imputation: Replace with median. Better when outliers exist (skewed distribution).\n5. Mode Imputation: Replace with mode. Used for categorical data.\n6. Forward Fill: Use previous value. Used in time series data.\n7. Backward Fill: Use next value. Used in time series data.\n8. KNN Imputation: Average values from K nearest neighbors. High accuracy, high compute cost.\n9. Predictive Imputation: Train ML model to predict missing values.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u2t3",
        title: "Outliers — Causes, Impact, Detection",
        marks: "2 / 7 / 8",
        type: "Analysis",
        core: `Outliers are observations that deviate significantly from other data points. They distort statistical measures (mean, std dev), reduce model accuracy, and affect regression lines.`,
        why: `Appears in Papers 1, 2, 3. Prof tests causes + impact + detection methods together.`,
        profExpects: `3-part answer: Causes (4-5 points) → Impact (4-5 points) → Detection/Handling (Z-score + IQR methods).`,
        answer: `Causes: Data entry errors (misplaced decimals), measurement errors (faulty sensors), sampling errors, natural variability (unprecedented events).\n\nImpact: Skews mean and standard deviation. In Linear Regression — distorts trendline slope. In K-Means — pulls centroids away from true cluster centres. Leads to incorrect model conclusions.\n\nDetection:\n• Z-score: Z = (X - μ) / σ. Points with |Z| > 3 are outliers.\n• IQR: IQR = Q3 - Q1. Outliers = values below Q1 - 1.5×IQR or above Q3 + 1.5×IQR.\n\nHandling: Remove (if data entry error), transform (log scale), or cap (winsorisation).`,
        diagram: null,
        numerical: `Z-score example:\nData: [50, 52, 48, 51, 49, 1000]\nMean μ ≈ 208, σ ≈ 388\nFor 1000: Z = (1000 - 208) / 388 ≈ 2.04 → borderline outlier\nFor proper small dataset: Mean = 50, σ = 1.4\nFor 1000: Z = (1000 - 50)/1.4 = 678 → extreme outlier`,
      },
      {
        id: "u2t4",
        title: "Normalisation vs Standardisation",
        marks: "2 / 7",
        type: "Compare",
        core: `Normalisation (Min-Max): Scales to [0, 1]. Formula: X_norm = (X - X_min) / (X_max - X_min).\nStandardisation (Z-score): Centers at 0, std dev = 1. Formula: X_std = (X - μ) / σ.`,
        why: `2-mark question in Paper 2. Prof expects the formula + when to use each.`,
        profExpects: `Formula for both + comparison table + suitability: Neural networks → normalisation; PCA, SVM, LDA → standardisation.`,
        answer: `Normalisation: Bounded [0,1]. Sensitive to outliers (extreme value compresses rest). Best for: Neural networks, image processing (pixel values 0-255).\n\nStandardisation: Unbounded, mean=0, σ=1. Robust to outliers. Best for: PCA, LDA, SVM, statistical models.\n\nKey rule: If data has outliers → standardisation. If bounded input required → normalisation.`,
        diagram: null,
        numerical: `Example:\nData: [2, 4, 4, 4, 5, 5, 7, 9]\nMin=2, Max=9, μ=5, σ=2\n\nNormalisation of 9: (9-2)/(9-2) = 1.0\nNormalisation of 2: (2-2)/(9-2) = 0.0\n\nStandardisation of 9: (9-5)/2 = +2.0\nStandardisation of 2: (2-5)/2 = -1.5`,
      },
      {
        id: "u2t5",
        title: "Label Encoding vs One-Hot Encoding",
        marks: "2 / 7 / 8",
        type: "Compare + Analysis",
        core: `Label Encoding: Assigns integer to each category (Red→0, Green→1, Blue→2). Introduces false ordinal relationship. Use for ORDINAL data.\nOne-Hot Encoding: Creates N binary columns for N categories. No ordering. Use for NOMINAL data.`,
        why: `Appears in Papers 2 and 3. Prof tests the effect on model accuracy.`,
        profExpects: `Comparison table + example of when wrong encoding harms the model + the "curse of dimensionality" risk with high-cardinality one-hot encoding.`,
        answer: `Label Encoding problem: If City: Paris→1, Tokyo→2, Mumbai→3 — the model assumes Mumbai > Tokyo > Paris, which is WRONG for nominal data. Linear/distance-based algorithms will degrade.\n\nOne-Hot Encoding advantage: No false ordering. Each city gets its own binary column.\n\nOne-Hot risk: High cardinality (e.g. 500 zip codes) → 500 new columns → sparse matrix → "curse of dimensionality" → slow training, overfitting.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u2t6",
        title: "Feature Selection — Filter, Wrapper, Embedded",
        marks: "7 / 8",
        type: "Compare + Analyse",
        core: `Feature selection reduces the number of input variables to improve model performance and reduce overfitting.\nFilter: Statistical tests, model-independent. Wrapper: Uses model to evaluate subsets. Embedded: Built into model training (LASSO, Decision Trees).`,
        why: `Appears in Papers 1, 2, 3. One of the highest-weight Unit II topics.`,
        profExpects: `3-way comparison table (Model Dependency | Speed | Overfitting Risk | Feature Interactions) + examples for each.`,
        answer: `Filter Methods: Pearson Correlation, Chi-Square, ANOVA, Mutual Information. Fast, no overfitting risk, but ignores feature interactions.\n\nWrapper Methods: Forward Selection, Backward Elimination, RFE. Captures interactions but computationally expensive and prone to overfitting.\n\nEmbedded Methods: LASSO (L1 regularisation drives weights to zero), Decision Tree Gini importance. Fast, moderate overfitting risk, captures interactions.\n\nBest practice: Start with filter (quick baseline) → use embedded for final model.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u2t7",
        title: "PCA — Principal Component Analysis",
        marks: "7 / 8",
        type: "Algorithm + Analysis",
        core: `PCA is an unsupervised dimensionality reduction technique. It projects high-dimensional data onto a lower-dimensional space while retaining maximum variance. Key: finds orthogonal axes (Principal Components) along directions of maximum variance.`,
        why: `Appears in all 3 papers (PCA alone, PCA vs LDA, PCA for feature extraction). Must know the 5 steps and the math.`,
        profExpects: `5-step algorithm + the formula + "Elbow Plot" concept + advantages/limitations.`,
        answer: `Steps:\n1. Standardise: Z = (X - μ) / σ (mean=0, σ=1 for all features)\n2. Compute Covariance Matrix: Σ = (1/n) Z^T Z\n3. Eigen-Decomposition: ΣV = λV (eigenvectors = PC directions, eigenvalues = variance explained)\n4. Sort by eigenvalue (descending). Select top K components covering 95% variance.\n5. Project data onto K components.\n\nElbow Plot: Plot cumulative explained variance vs number of components. The "elbow" shows optimal K.\n\nAdvantages: Reduces noise, speeds training, removes correlated features.\nLimitations: Components are hard to interpret; sensitive to feature scaling.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u2t8",
        title: "PCA vs LDA",
        marks: "8",
        type: "Compare",
        core: `PCA: Unsupervised, maximises total variance, no class labels. LDA: Supervised, maximises class separation (between-class variance / within-class variance), uses class labels.`,
        why: `8-mark question in Paper 3. Prof expects a table + use case clarity.`,
        profExpects: `Comparison table (Learning | Objective | Output Dimensions | Use Case) + when to choose each.`,
        answer: `PCA: Use when you want compression/noise reduction without labels. Output: up to N components (N = features).\n\nLDA: Use when you want maximum class separability BEFORE a classifier. Output: at most C-1 dimensions (C = number of classes).\n\nExample: 3-class flower classification (Iris) → LDA gives max 2 discriminant components. PCA would give up to 4 (one per feature).`,
        diagram: null,
        numerical: null,
      },
    ],
  },
  {
    id: 3,
    title: "Unit III: Supervised Learning",
    color: "blue",
    topics: [
      {
        id: "u3t1",
        title: "Linear Regression",
        marks: "2 / 7",
        type: "Algorithm + Numerical",
        core: `Linear Regression models a linear relationship between dependent variable Y and independent variable(s) X. Equation: Y = β₀ + β₁X + ε. Parameters optimised by minimising MSE using Ordinary Least Squares or Gradient Descent.`,
        why: `2-mark definition in Paper 1. 7-mark explanation with example in Paper 2. Know the equation and MSE formula.`,
        profExpects: `Equation + MSE formula + diagram of scatter plot with line of best fit + example (power output from fuel input OR house price from area).`,
        answer: `Model: Y = β₀ + β₁X + ε\nwhere β₀ = intercept, β₁ = slope, ε = residual error.\n\nOptimisation: Minimise MSE = (1/n) Σ(Yᵢ - Ŷᵢ)²\nSolved by Ordinary Least Squares (closed form) or Gradient Descent (iterative).\n\nExample: Predicting power output (MW) from fuel input. More fuel → higher output, modelled by a straight line. Residuals are vertical distances from points to the line.`,
        diagram: null,
        numerical: `Given data points: (1,2), (2,4), (3,5), (4,4), (5,5)\nβ₁ = Σ(xᵢ - x̄)(yᵢ - ȳ) / Σ(xᵢ - x̄)²\nx̄ = 3, ȳ = 4\nNumerator = (1-3)(2-4)+(2-3)(4-4)+(3-3)(5-4)+(4-3)(4-4)+(5-3)(5-4) = 4+0+0+0+2 = 6\nDenominator = 4+1+0+1+4 = 10\nβ₁ = 6/10 = 0.6\nβ₀ = ȳ - β₁x̄ = 4 - 0.6×3 = 2.2\nModel: Y = 2.2 + 0.6X`,
      },
      {
        id: "u3t2",
        title: "Linear Regression vs Logistic Regression",
        marks: "7",
        type: "Compare",
        core: `Linear: Predicts continuous values. Output unbounded (-∞ to +∞). Uses MSE loss.\nLogistic: Predicts class probabilities (0 to 1). Uses sigmoid function. Uses Log Loss (Cross-Entropy).`,
        why: `7-mark question in Papers 1 and 2. Must know the sigmoid formula and when to use each.`,
        profExpects: `Comparison table (Output | Equation | Loss Function | Task | Example) + sigmoid formula.`,
        answer: `Logistic Regression equation: P = 1 / (1 + e^(-(β₀ + β₁X)))\n\nThe sigmoid function maps any real number to (0, 1) — interpreted as probability.\n\nDecision boundary: P ≥ 0.5 → class 1; P < 0.5 → class 0.\n\nLinear example: House price prediction (continuous output).\nLogistic example: Spam detection (binary output: spam/not-spam).`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u3t3",
        title: "Decision Tree, KNN, Naïve Bayes — Comparison",
        marks: "8",
        type: "Compare + Analyse",
        core: `Decision Tree: Recursive binary splits using Gini Impurity / Information Gain. Tree structure. Eager learner.\nKNN: Instance-based, lazy learner. Uses Euclidean distance. No training phase.\nNaïve Bayes: Probabilistic. Uses Bayes theorem. Assumes feature independence.`,
        why: `8-mark question in Paper 1. Prof expects the comparison table AND working principle of each.`,
        profExpects: `A 4-row comparison table + one paragraph on each algorithm's working + limitations.`,
        answer: `Decision Tree: Split on feature that minimises Gini = 1 - Σ(Pᵢ)². Prone to overfitting if unpruned. Fast inference (just follow tree path).\n\nKNN: For new point, compute Euclidean distances to all training points, take K nearest, majority vote for class. K=1 → overfitting; large K → underfitting. Sensitive to feature scaling.\n\nNaïve Bayes: P(C|X) = P(X|C)·P(C)/P(X). Assumes features are conditionally independent. Very fast, excellent for text classification (spam detection, sentiment analysis).`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u3t4",
        title: "Support Vector Machine (SVM)",
        marks: "2 / 8",
        type: "Algorithm + Kernel Analysis",
        core: `SVM finds the optimal hyperplane that maximises the margin between classes. Support vectors are the closest data points to the hyperplane. Kernel trick projects data to higher-dimensional space for non-linear separation.`,
        why: `2-mark definition in Paper 3. 8-mark kernel analysis in Paper 1. Prof loves the kernel trick explanation.`,
        profExpects: `Hyperplane + margin concept + 3 kernels (Linear, Polynomial, RBF) + diagram of kernel trick lifting 2D non-linear data to 3D linearly separable.`,
        answer: `Hyperplane: w·x + b = 0. Margin = 2/||w||. SVM maximises this margin.\n\nKernel functions:\n• Linear: K(x,y) = x·y — for linearly separable data.\n• Polynomial: K(x,y) = (x·y + c)^d — captures feature combinations up to degree d.\n• RBF/Gaussian: K(x,y) = exp(-γ||x-y||²) — maps to infinite-dimensional space; most powerful, best for complex boundaries.\n\nKernel trick: Instead of explicitly computing high-dimensional coordinates, compute the inner product in that space cheaply. Saves enormous computation.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u3t5",
        title: "Model Evaluation — Precision, Recall, F1, ROC-AUC",
        marks: "2 / 8",
        type: "Analysis + Formula",
        core: `Confusion Matrix: TP, TN, FP, FN.\nPrecision = TP/(TP+FP) — "Of all predicted positives, how many are truly positive?"\nRecall = TP/(TP+FN) — "Of all actual positives, how many did we find?"\nF1 = 2·(P·R)/(P+R) — harmonic mean, best for imbalanced datasets.\nROC-AUC: TPR vs FPR curve; AUC=1 perfect, AUC=0.5 random.`,
        why: `Appears in Papers 1, 2, 3. One of the most-tested Unit III topics.`,
        profExpects: `All 4 formulas + when to prioritise precision vs recall + AUC score interpretation.`,
        answer: `When to use which:\n• High Precision needed: When FP is costly (spam filter — don't flag legitimate email).\n• High Recall needed: When FN is costly (medical diagnosis — don't miss a disease; fault detection — don't miss a failure).\n• Imbalanced dataset: Accuracy is misleading → use F1-Score.\n\nROC-AUC: Evaluates model across ALL classification thresholds. Useful for comparing multiple models. AUC=0.9 → excellent; AUC=0.7 → acceptable; AUC=0.5 → no better than random.`,
        diagram: null,
        numerical: `Example:\nTP=50, FP=10, TN=30, FN=5\nPrecision = 50/(50+10) = 0.833\nRecall = 50/(50+5) = 0.909\nF1 = 2×(0.833×0.909)/(0.833+0.909) = 0.870\nAccuracy = (50+30)/(50+10+30+5) = 0.842`,
      },
      {
        id: "u3t6",
        title: "Cross-Validation",
        marks: "2 / 8",
        type: "Technique",
        core: `Cross-validation evaluates model performance by training on multiple data splits to get a reliable, unbiased estimate of generalisation ability. Most common: K-Fold CV — data split into K parts, trained K times each time using a different fold as test.`,
        why: `2-mark definition in Paper 2. 8-mark analysis in Paper 3.`,
        profExpects: `K-Fold explanation + why it reduces overfitting + Stratified K-Fold for imbalanced datasets.`,
        answer: `K-Fold CV steps:\n1. Split data into K equal folds (typically K=5 or 10).\n2. Train on K-1 folds, validate on remaining fold.\n3. Repeat K times, each time using a different fold as validation.\n4. Average K validation scores → reliable performance estimate.\n\nStratified K-Fold: Each fold maintains the same class proportion as the full dataset. Essential for imbalanced data (e.g. 5% defect rate).\n\nBenefit: Every data point is used for both training and validation across runs. Detects overfitting reliably.`,
        diagram: null,
        numerical: null,
      },
    ],
  },
  {
    id: 4,
    title: "Unit IV: Unsupervised & Reinforcement Learning",
    color: "coral",
    topics: [
      {
        id: "u4t1",
        title: "K-Means Clustering",
        marks: "2 / 7",
        type: "Algorithm",
        core: `K-Means partitions N data points into K clusters by minimising within-cluster sum of squared distances. Requires K to be specified in advance. Uses centroid-assignment-update loop until convergence.`,
        why: `Appears in all 3 papers. Prof expects the full algorithm + convergence condition.`,
        profExpects: `4-step algorithm + mathematical assignment formula + diagram of centroids shifting iteratively + applications.`,
        answer: `Algorithm:\n1. Initialise: Choose K random points as initial centroids.\n2. Assign: Each point assigned to nearest centroid using Euclidean distance: d = √Σ(xᵢ-yᵢ)²\n3. Update: New centroid = mean of all points in that cluster.\n4. Repeat 2-3 until centroids stop moving (convergence).\n\nApplications: Customer segmentation, image compression, document clustering.\n\nLimitation: Sensitive to outliers (they pull centroids), assumes spherical clusters, K must be pre-specified.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u4t2",
        title: "K-Means vs DBSCAN",
        marks: "7",
        type: "Compare",
        core: `K-Means: Centroid-based, needs K, assumes spherical clusters, sensitive to outliers.\nDBSCAN: Density-based, automatically finds K, handles arbitrary shapes, labels outliers as noise.`,
        why: `7-mark question in Papers 1 and 3. Prof wants the full comparison table + parameters of each.`,
        profExpects: `5-row comparison table + DBSCAN parameters (Epsilon, MinPts) explained + when to choose each.`,
        answer: `DBSCAN parameters:\n• Epsilon (ε): Neighbourhood radius — defines "density"\n• MinPts: Minimum points in ε-neighbourhood to form a core point.\n\nDBSCAN point types: Core point (≥ MinPts in ε-neighbourhood), Border point (in ε of a core point but not core itself), Noise point (isolated).\n\nChoose K-Means: Large dataset, spherical clusters, K is known.\nChoose DBSCAN: Arbitrary shapes, presence of outliers, K unknown.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u4t3",
        title: "Hierarchical Clustering",
        marks: "2 / 7",
        type: "Algorithm",
        core: `Hierarchical clustering builds a tree (dendrogram) of nested clusters. Agglomerative (bottom-up): start with N individual points, merge the closest pair at each step. Divisive (top-down): start with 1 cluster, split iteratively.`,
        why: `2-mark question in Paper 1. 7-mark explanation in Paper 2.`,
        profExpects: `Agglomerative algorithm steps + 3 linkage criteria + dendrogram concept + advantages/limitations.`,
        answer: `Agglomerative steps:\n1. Each point = its own cluster (N clusters).\n2. Compute pairwise distances.\n3. Merge two closest clusters.\n4. Repeat until 1 cluster remains.\n\nLinkage criteria:\n• Single: min distance between points of two clusters.\n• Complete: max distance between points of two clusters.\n• Ward's: minimise increase in total within-cluster variance (most robust).\n\nDendrogram: Cut at height h → determines number of clusters.\n\nAdvantage: No need to specify K. Easy visualisation.\nLimitation: O(n³) complexity — too slow for large datasets.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u4t4",
        title: "Apriori Algorithm & Association Rule Mining",
        marks: "2 / 7 / 8",
        type: "Algorithm + Analysis",
        core: `Association Rule Mining finds "if A then B" rules in transactional data. Metrics: Support = P(A∪B), Confidence = P(A∪B)/P(A), Lift = Confidence/P(B). Apriori uses the anti-monotone property: all subsets of a frequent itemset must be frequent.`,
        why: `Appears in Papers 1, 2, 3. Must know the Apriori steps AND its limitations for the 8-mark question.`,
        profExpects: `Algorithm steps + support/confidence formulas + limitations (multiple DB scans, candidate explosion) + comparison with FP-Growth.`,
        answer: `Apriori Algorithm:\n1. Scan DB → find frequent 1-itemsets (support ≥ min_support).\n2. Join frequent k-itemsets to generate (k+1)-itemset candidates.\n3. Prune: remove candidates where any subset is infrequent.\n4. Scan DB again to compute support for remaining candidates.\n5. Repeat until no new frequent itemsets found.\n6. Generate rules with confidence ≥ min_confidence.\n\nLimitations for large datasets:\n• Multiple full DB scans (N scans for N-length itemset) → I/O bottleneck.\n• Candidate explosion: exponential growth in candidate itemsets → memory failure.\n\nFP-Growth solves these: uses FP-Tree structure, requires only 2 DB scans.`,
        diagram: null,
        numerical: `Example: 5 transactions\n{Bread,Milk}, {Bread,Diapers,Beer}, {Milk,Diapers,Beer}, {Bread,Milk,Diapers}, {Bread,Milk,Diapers,Beer}\nMin support = 60% (3/5 transactions)\n\nSupport(Bread) = 4/5 = 0.8 ✓\nSupport(Milk) = 4/5 = 0.8 ✓\nSupport(Diapers) = 4/5 = 0.8 ✓\nSupport(Bread,Milk) = 3/5 = 0.6 ✓\n\nRule: Bread → Milk\nConfidence = Support(Bread,Milk)/Support(Bread) = 0.6/0.8 = 0.75 (75%)`,
      },
      {
        id: "u4t5",
        title: "Reinforcement Learning Framework",
        marks: "2 / 8",
        type: "Framework + Application",
        core: `RL: Agent learns optimal policy through trial-and-error in an environment. Components: Agent, Environment, State (S), Action (A), Reward (R). Goal: maximise cumulative long-term reward.`,
        why: `Appears in Papers 1, 2, 3. For 8 marks, Prof wants the RL loop diagram + a real-world application fully mapped.`,
        profExpects: `5 components defined + RL loop diagram + complete real-world mapping (Agent → Environment → State → Action → Reward) + Q-Learning mention.`,
        answer: `RL Loop: Agent observes State Sₜ → selects Action Aₜ (based on policy π) → Environment transitions to new State Sₜ₊₁ → returns Reward Rₜ → Agent updates policy to maximise Σγᵗ·Rₜ (discounted cumulative reward).\n\nReal-world example — Traffic Signal Control:\n• Agent: Signal controller software\n• Environment: Road intersection\n• State: Vehicle count, waiting time, traffic density\n• Action: Change light timing\n• Reward: +ve for reduced waiting time, -ve for congestion\n\nQ-Learning: Model-free RL algorithm. Q(S,A) = Q(S,A) + α[R + γ·max Q(S',A') - Q(S,A)]\nUpdate table Q(S,A) for every state-action pair.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u4t6",
        title: "t-SNE — Role in Data Visualisation",
        marks: "7",
        type: "Analysis",
        core: `t-SNE (t-Distributed Stochastic Neighbor Embedding) maps high-dimensional data to 2D/3D for visual exploration. Preserves LOCAL neighbourhood structure (unlike PCA which preserves global variance).`,
        why: `7-mark question in Papers 2 and 3.`,
        profExpects: `How it works + Gaussian in high-dim vs t-distribution in low-dim + why t-distribution prevents crowding + limitations.`,
        answer: `Mechanism:\n1. High-dim: compute similarity between points using Gaussian distribution → probabilities P(i|j).\n2. Low-dim: map to 2D, compute similarity using t-distribution → Q(i|j).\n3. Minimise KL divergence between P and Q using gradient descent.\n\nWhy t-distribution: Heavy tails prevent "crowding" — dissimilar points are pushed far apart in 2D space.\n\nUse cases: Visualising clusters in genomic data, image embeddings (MNIST), word embeddings.\n\nLimitations: Computationally expensive (O(n²)), non-deterministic (different layout each run), not suitable as input for downstream ML models.`,
        diagram: null,
        numerical: null,
      },
    ],
  },
  {
    id: 5,
    title: "Unit V: Deep Learning",
    color: "amber",
    topics: [
      {
        id: "u5t1",
        title: "Artificial Neural Network — Architecture",
        marks: "2 / 7",
        type: "Architecture",
        core: `ANN = interconnected neurons in layers. Input Layer (receives features) → Hidden Layers (extract features at increasing abstraction) → Output Layer (predictions). Neurons connected by weights (strength) and biases (threshold shift).`,
        why: `Part C compulsory question in Paper 1. 7 marks. Must know all components.`,
        profExpects: `3-layer architecture with names + what each layer does + role of weights, biases, activation functions + applications.`,
        answer: `Input Layer: Receives feature vector. No mathematical transformation. n neurons = n input features.\n\nHidden Layers: Apply: z = W·a + b, then a = g(z). Multiple hidden layers = "deep" network. Extracts hierarchical features: edges → shapes → objects (for images).\n\nOutput Layer: Classification → Softmax (multi-class probabilities). Regression → linear activation (continuous output). Binary classification → Sigmoid.\n\nWeights W: Scale the signal strength of connections.\nBias b: Shifts the activation threshold, allowing the neuron to activate even with zero input.\n\nApplications: Image recognition, speech processing, healthcare diagnostics, financial fraud detection.`,
        diagram: "ann_architecture",
        numerical: null,
      },
      {
        id: "u5t2",
        title: "Perceptron Model",
        marks: "2 / 7",
        type: "Model + Example",
        core: `Perceptron = simplest neural network. Supervised learning for binary classification. Computes weighted sum + bias, passes through step function. Learns by updating weights based on prediction errors.`,
        why: `2-mark definition in Paper 2. 7-mark working with example in Paper 3.`,
        profExpects: `Mathematical formulation + step function + AND gate example with weights and bias values.`,
        answer: `Formula: Z = Σ(wᵢ·xᵢ) + b\nOutput f(Z) = 1 if Z ≥ 0, else 0\n\nAND gate example (w₁=1, w₂=1, b=-1.5):\n• (0,0): Z = 0+0-1.5 = -1.5 → Output 0 ✓\n• (1,0): Z = 1+0-1.5 = -0.5 → Output 0 ✓\n• (0,1): Z = 0+1-1.5 = -0.5 → Output 0 ✓\n• (1,1): Z = 1+1-1.5 = +0.5 → Output 1 ✓\n\nLearning rule: w ← w + α·(y - ŷ)·x (update weights when prediction is wrong)\n\nLimitation: Can only classify linearly separable data (XOR problem requires multi-layer network).`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u5t3",
        title: "Forward Propagation",
        marks: "2 / 8",
        type: "Algorithm",
        core: `Forward propagation computes the network's prediction by passing data forward through all layers. At each layer l: z[l] = W[l]·a[l-1] + b[l], then a[l] = g(z[l]). The final layer's output â = prediction.`,
        why: `Part C compulsory in Papers 1, 2, 3. Must know the matrix notation.`,
        profExpects: `Step-by-step with formulas at each layer + what happens at input, hidden, output layers.`,
        answer: `For layer l:\nStep 1 — Linear transformation: z[l] = W[l]·a[l-1] + b[l]\nStep 2 — Non-linear activation: a[l] = g(z[l])\n\nFull forward pass:\na[0] = X (input features)\nz[1] = W[1]·a[0] + b[1]; a[1] = ReLU(z[1])\nz[2] = W[2]·a[1] + b[2]; a[2] = ReLU(z[2])\nz[L] = W[L]·a[L-1] + b[L]; ŷ = Sigmoid(z[L]) [for binary]\n\nPurpose: Generates prediction ŷ. Then loss is computed: L = -(y·log(ŷ) + (1-y)·log(1-ŷ))`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u5t4",
        title: "Backpropagation",
        marks: "2 / 7",
        type: "Algorithm",
        core: `Backpropagation uses the chain rule of calculus to compute gradients of the loss function with respect to every weight and bias, propagating errors from output layer backward to input layer. Then gradient descent updates parameters to reduce loss.`,
        why: `Part C in Paper 2. Must know the gradient equations.`,
        profExpects: `4-step algorithm with formulas + gradient descent update rule + why it enables deep network training.`,
        answer: `Steps:\n1. Forward pass → compute ŷ\n2. Compute loss: L = ½(ŷ - y)²\n3. Output layer gradient: δ[L] = ∂L/∂a[L] ⊙ g'(z[L])\n4. Hidden layer gradient (chain rule): δ[l] = (W[l+1])ᵀ·δ[l+1] ⊙ g'(z[l])\n5. Parameter gradients: ∂L/∂W[l] = δ[l]·(a[l-1])ᵀ\n6. Update: W[l] ← W[l] - α·(∂L/∂W[l])\n\nα = learning rate (controls step size).\n\nWhy it works: Chain rule lets us efficiently propagate error signal backward through any number of layers without redundant computation.`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u5t5",
        title: "Activation Functions — Comparison",
        marks: "8",
        type: "Compare + Analysis",
        core: `Activation functions introduce non-linearity. Without them, deep networks collapse to a single linear layer.\nSigmoid: (0,1), vanishing gradient issue.\nTanh: (-1,1), zero-centred, still vanishing gradient.\nReLU: max(0,x), fast, dead neuron problem.\nLeaky ReLU: small negative slope, fixes dead neurons.\nSoftmax: multi-class output probabilities.`,
        why: `Part C compulsory in Paper 2. 8-mark comparison. Must know formula + advantage + disadvantage for each.`,
        profExpects: `Table with Formula | Range | Advantage | Disadvantage + when to use each in which layer.`,
        answer: `Layer usage:\n• Hidden layers (default): ReLU — fast convergence, avoids vanishing gradient for positive inputs.\n• Hidden layers (alternative): Leaky ReLU — if dead neurons are observed.\n• Binary output: Sigmoid.\n• Multi-class output: Softmax.\n• Hidden layers (older networks): Tanh — better than Sigmoid as it's zero-centred.\n\nVanishing gradient: Sigmoid/Tanh saturate at extremes → gradients near zero → weights stop updating in early layers → network fails to learn.\n\nDead ReLU: Neuron outputs 0 for all inputs → gradient = 0 → never updates. Fixed by Leaky ReLU: f(x) = max(0.01x, x).`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u5t6",
        title: "Overfitting — Causes & Regularisation",
        marks: "7 / 8",
        type: "Analysis + Techniques",
        core: `Overfitting: Model memorises training data (noise included), fails on unseen data. Training accuracy >> Test accuracy.\nRegularisation: Techniques to prevent overfitting — L1, L2, Dropout, Early Stopping.`,
        why: `Appears in Papers 1, 2, 3. Part C question in Paper 2 (5 marks) and Paper 3 (8 marks).`,
        profExpects: `Causes + effects + 4 regularisation techniques with formulas and how each prevents overfitting.`,
        answer: `Causes of overfitting: (1) Too many layers/neurons. (2) Too little training data. (3) Too many epochs. (4) Noisy data. (5) No regularisation.\n\nRegularisation techniques:\n\nL2 (Weight Decay): L_reg = L + λ/2n·Σ||W||²\nAdds penalty for large weights → smoother decision boundaries.\n\nL1 (LASSO): L_reg = L + λ/n·Σ|W|\nDrives some weights to exactly 0 → sparse model → automatic feature selection.\n\nDropout: Randomly deactivate p% of neurons each training step. Forces redundant feature learning. p=0.2-0.5 typical.\n\nEarly Stopping: Monitor validation loss. Stop training when validation loss starts increasing (before overfitting begins).`,
        diagram: null,
        numerical: null,
      },
      {
        id: "u5t7",
        title: "Gradient Descent & Optimisers",
        marks: "8",
        type: "Algorithm + Variants",
        core: `Gradient Descent minimises loss by updating parameters in the direction of negative gradient. Variants: Batch GD (full dataset per update), SGD (one sample), Mini-Batch GD (best of both). Adam optimizer = adaptive learning rates + momentum.`,
        why: `Part C in Paper 3 (8 marks). Must know all 3 GD variants + Adam.`,
        profExpects: `3 GD variants compared + Adam formula + learning rate effect + diagram of ball rolling down loss surface.`,
        answer: `Batch GD: Uses full training set per update. Stable convergence but very slow for large datasets.\n\nSGD (Stochastic): Uses 1 sample per update. Fast but noisy/oscillating convergence.\n\nMini-Batch GD: Uses B samples (batch size = 32, 64, 128). Best trade-off — used in practice.\n\nUpdate rule: W ← W - α·∂L/∂W\n\nAdam Optimiser: Combines momentum (exponential moving average of gradients) + RMSProp (adaptive learning rates per parameter).\nVelocity: vₜ = β₁vₜ₋₁ + (1-β₁)gₜ\nAdaptive: sₜ = β₂sₜ₋₁ + (1-β₂)gₜ²\nUpdate: W ← W - α·v̂ₜ/(√ŝₜ + ε)\n\nLearning rate effect: Too high → overshoots minimum (diverges). Too low → very slow convergence. Adam adjusts per-parameter automatically.`,
        diagram: null,
        numerical: null,
      },
    ],
  },
];

const colorMap = {
  purple: { bg: "bg-purple-50", border: "border-purple-200", badge: "bg-purple-100 text-purple-800", header: "bg-purple-600", tab: "bg-purple-600 text-white" },
  teal: { bg: "bg-teal-50", border: "border-teal-200", badge: "bg-teal-100 text-teal-800", header: "bg-teal-600", tab: "bg-teal-600 text-white" },
  blue: { bg: "bg-blue-50", border: "border-blue-200", badge: "bg-blue-100 text-blue-800", header: "bg-blue-600", tab: "bg-blue-600 text-white" },
  coral: { bg: "bg-orange-50", border: "border-orange-200", badge: "bg-orange-100 text-orange-800", header: "bg-orange-600", tab: "bg-orange-600 text-white" },
  amber: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-100 text-amber-800", header: "bg-amber-600", tab: "bg-amber-600 text-white" },
};

function TopicCard({ topic, color }) {
  const [tab, setTab] = useState("core");
  const c = colorMap[color];
  const tabs = [
    { id: "core", label: "Core Concept" },
    { id: "answer", label: "Full Answer" },
    { id: "prof", label: "Prof Expects" },
    ...(topic.numerical ? [{ id: "num", label: "Numerical" }] : []),
  ];

  return (
    <div className={`rounded-xl border ${c.border} overflow-hidden mb-4 shadow-sm`}>
      <div className={`${c.header} px-4 py-3 flex items-start justify-between gap-3`}>
        <div>
          <p className="text-white font-medium text-sm">{topic.title}</p>
          <p className="text-white/70 text-xs mt-0.5">{topic.type}</p>
        </div>
        <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full whitespace-nowrap font-medium">{topic.marks} marks</span>
      </div>
      <div className="flex gap-1 px-3 pt-2 pb-0 border-b border-gray-100 flex-wrap">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`text-xs px-3 py-1.5 rounded-t font-medium transition-colors ${tab === t.id ? c.tab : "text-gray-500 hover:text-gray-700"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="p-4">
        {tab === "core" && (
          <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans leading-relaxed">{topic.core}</pre>
        )}
        {tab === "answer" && (
          <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans leading-relaxed">{topic.answer}</pre>
        )}
        {tab === "prof" && (
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">What the professor expects</p>
            <p className="text-sm text-gray-800 leading-relaxed">{topic.profExpects}</p>
          </div>
        )}
        {tab === "num" && topic.numerical && (
          <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans leading-relaxed bg-gray-50 rounded-lg p-3 border border-gray-200">{topic.numerical}</pre>
        )}
      </div>
    </div>
  );
}

function UnitSection({ unit, isActive, onClick }) {
  const c = colorMap[unit.color];
  return (
    <div className="mb-3">
      <button
        onClick={onClick}
        className={`w-full text-left px-4 py-3 rounded-xl border-2 ${isActive ? c.border + " " + c.bg : "border-gray-200 bg-white hover:bg-gray-50"} transition-all flex items-center justify-between`}
      >
        <div>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full mr-2 ${c.badge}`}>Unit {unit.id}</span>
          <span className="text-sm font-medium text-gray-800">{unit.title.replace(`Unit ${unit.id}: `, "")}</span>
        </div>
        <span className="text-gray-400 text-sm">{isActive ? "▲" : "▼"}</span>
      </button>
      {isActive && (
        <div className="mt-2">
          {unit.topics.map(topic => (
            <TopicCard key={topic.id} topic={topic} color={unit.color} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeUnit, setActiveUnit] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = searchQuery.trim().length > 1
    ? units.map(u => ({
        ...u,
        topics: u.topics.filter(t =>
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.core.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(u => u.topics.length > 0)
    : units;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "16px", fontFamily: "sans-serif" }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1a1a1a", margin: "0 0 4px" }}>AIML & Deep Learning — Complete Study Guide</h1>
        <p style={{ fontSize: 13, color: "#666", margin: 0 }}>Created by Gautam · NYEEM02 · Sandip University · Target: 95/100</p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
          {units.map(u => (
            <button
              key={u.id}
              onClick={() => { setActiveUnit(u.id); setSearchQuery(""); }}
              style={{
                padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 500, cursor: "pointer", border: "1.5px solid",
                background: activeUnit === u.id ? "#1a1a1a" : "#fff",
                color: activeUnit === u.id ? "#fff" : "#444",
                borderColor: activeUnit === u.id ? "#1a1a1a" : "#ddd"
              }}
            >
              Unit {u.id}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Search any topic, formula, or concept..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={{
            width: "100%", boxSizing: "border-box", padding: "10px 14px",
            border: "1.5px solid #ddd", borderRadius: 10, fontSize: 14, outline: "none",
            color: "#333", background: "#fafafa"
          }}
        />
      </div>

      {searchQuery.trim().length > 1 ? (
        filtered.length === 0 ? (
          <p style={{ color: "#888", textAlign: "center", marginTop: 40 }}>No topics found for "{searchQuery}"</p>
        ) : (
          filtered.map(unit => (
            <div key={unit.id}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#888", textTransform: "uppercase", marginBottom: 8 }}>{unit.title}</p>
              {unit.topics.map(topic => (
                <TopicCard key={topic.id} topic={topic} color={unit.color} />
              ))}
            </div>
          ))
        )
      ) : (
        units.map(unit => (
          <UnitSection
            key={unit.id}
            unit={unit}
            isActive={activeUnit === unit.id}
            onClick={() => setActiveUnit(activeUnit === unit.id ? null : unit.id)}
          />
        ))
      )}

      <div style={{ marginTop: 32, padding: "16px 20px", background: "#f9f9f9", borderRadius: 12, border: "1px solid #eee" }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: "#444", margin: "0 0 8px" }}>Exam Strategy — Predicted High-Weight Topics</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {[
            "Supervised vs Unsupervised vs RL (Unit I)",
            "Missing Value Techniques (Unit II)",
            "Precision, Recall, F1, ROC-AUC (Unit III)",
            "K-Means vs DBSCAN (Unit IV)",
            "Forward + Backpropagation (Unit V) — Part C",
            "PCA — Algorithm & Steps (Unit II)",
            "SVM + Kernel Trick (Unit III)",
            "Activation Functions Table (Unit V)",
          ].map((tip, i) => (
            <div key={i} style={{ fontSize: 12, color: "#555", padding: "6px 10px", background: "#fff", borderRadius: 8, border: "1px solid #e5e5e5" }}>
              ✓ {tip}
            </div>
          ))}
        </div>
      </div>
      <p style={{ fontSize: 11, color: "#bbb", textAlign: "center", marginTop: 16 }}>Created by Gautam</p>
    </div>
  );
}
