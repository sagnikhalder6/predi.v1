# Predi: An Intelligent Medical Prediction System

Predi is a machine learning-powered web application that analyses user-reported symptoms and predicts the most likely medical condition. Along with the prediction it shows a confidence level, alternative conditions, location-specific health warnings and recommended precautions.


> Predi is a preliminary health assessment tool and should not replace professional medical consultation.

---

## Why Predi

Access to medical services is still a critical challenge worldwide. Millions of people wait for care because of geographical, economic and logistical barriers. Predi offers an accessible first assessment that bridges the gap between the onset of symptoms and professional consultation.

---

## Features

- Demographic input: name, age, gender and location.
- Symptom input through dropdown menus, free-text input and multi-select checkboxes.
- Symptom preprocessing: text normalisation, mapping of colloquial descriptions to medical terms, and creation of binary feature vectors.
- Four supervised learning models running in parallel, with predictions generated within milliseconds.
- Prediction aggregation using weighted averaging and consensus analysis.
- Confidence score for the prediction.
- Primary prediction plus alternative conditions.
- Location-aware warnings that account for seasonal patterns and demographic vulnerabilities.
- Disease descriptions and actionable precautions from structured knowledge bases.
- User options after each result: new assessment, modify symptoms, or exit.

---

## Machine Learning Models

| Model | Role |
|---|---|
| Support Vector Machine (SVM) | Handles high-dimensional medical data by finding optimal hyperplanes that separate disease classes. Reached 100% accuracy on testing data with RFE feature selection. |
| Decision Tree | Creates hierarchical classification rules based on symptom presence, giving transparent decision pathways. |
| Gradient Boosting | Combines weak learners iteratively to build a high-performance ensemble model. |
| Naive Bayes | Calculates the conditional probability of each disease given the observed symptoms. |

The multi-algorithm ensemble achieves a testing accuracy of 97-100%.

---

## System Architecture

Predi uses a three-tier architecture:

1. Presentation layer: HTML5, CSS3 and JavaScript with a responsive interface.
2. Application layer: the Flask web framework.
3. Data layer: trained machine learning models and disease databases.

The system runs on localhost (127.0.0.1:5000). Flask's lightweight design and Python's machine learning libraries allow efficient processing and model integration.

---

## Data Preparation

The preprocessing pipeline consists of:

- Data cleaning: handling null values and label-encoding categorical symptoms.
- Feature engineering: identifying symptom correlations.
- Feature selection: Recursive Feature Elimination (RFE) with a Random Forest estimator, which reduces 132 symptoms to the 95 most diagnostically significant features. This improves model efficiency while maintaining accuracy.

---

## Training and Validation

- The dataset is split 50/50 for training and testing.
- The training data is further split 70/30 for model training and hyperparameter validation.
- Cross-validation and grid search optimisation provide robust performance and guard against overfitting.

---

## Prediction Confidence

Confidence scores are calculated from:

- model agreement
- probability margins
- symptom coverage
- historical accuracy

Example output: Common Cold is predicted with 16% confidence, with alternatives (Influenza, Malaria, Migraine) at equal confidence. This reflects the diagnostic complexity of overlapping symptoms and indicates moderate uncertainty.

---

## Medical Knowledge Integration

Disease descriptions and precautionary measures come from two structured databases:

- `symptom_description.csv`
- `symptom_precaution.csv`

For Common Cold, for example, Predi suggests "Rest & fluids" and "Over-the-counter decongestants or paracetamol".

---

## Location-Aware Warnings

Predi uses geographical intelligence to give region-specific alerts. For Kolkata, West Bengal, it warns:

> "Colder season - watch for cold/flu symptoms; elderly and infants are higher risk."

---

## How Predi Works

```
START
  -> User accesses interface
  -> Input demographics (name, age, gender, location)
  -> Symptom input interface: user selects / enters symptoms
  -> Symptom preprocessing (normalisation, mapping, feature vector creation)
  -> Feature selection (RFE-selected 95 features)
  -> Parallel model execution (SVM, Decision Tree, Gradient Boosting, Naive Bayes)
  -> Prediction aggregation (consensus analysis, confidence calculation)
  -> Context enhancement (location warnings, disease info, precautions)
  -> Display results (primary prediction, alternatives, warnings, precautions)
  -> User options (new assessment / modify symptoms / exit)
END
```

### Key process components

- **User input:** collects demographics (example: age 58, gender male, location Kolkata) and symptoms.
- **Symptom preprocessing:** normalises text, maps colloquial descriptions to medical terms and creates binary feature vectors.
- **Parallel execution:** all four models run simultaneously.
- **Aggregation:** combines model outputs using weighted averaging and consensus analysis to produce confidence scores.
- **Context enhancement:** retrieves location-specific warnings (for example seasonal risks for Kolkata) and condition-specific precautions from the knowledge bases.
- **Result presentation:** shows the primary prediction with its confidence, alternative conditions, regional warnings and actionable precautions in a user-friendly format.

---

## Applications

- **Primary care triage:** helps users judge symptom urgency and tell serious conditions from minor ailments suitable for self-care, reducing unnecessary emergency visits.
- **Rural healthcare access:** gives preliminary assessments to geographically isolated populations without convenient medical access.
- **Health education:** educates users through detailed descriptions and differential diagnoses, increasing health literacy and awareness of regional health risks.
- **Telemedicine support:** provides structured symptom analysis and preliminary assessments, improving appointment efficiency and patient preparation.
- **Chronic disease management:** helps patients distinguish disease flare-ups from unrelated acute illnesses and recognise when new symptoms need professional evaluation.

---

## Limitations

- Relies on user-reported symptoms.
- Shows moderate confidence in complex cases where symptoms overlap.
- Is a preliminary screening tool, not a diagnostic one. Final diagnosis and treatment must come from a medical professional.

---

## Future Work

- Expand disease coverage.
- Integrate data from wearable devices.
- Add multi-language support.
- Develop mobile applications.

---

## Keywords

Medical prediction system, machine learning, healthcare accessibility, symptom analysis, Flask application

---

## References

1. Gupta, A., & Gupta, M. (2022). Prediction of diseases using different machine learning approaches. 2022 3rd International Conference on Intelligent Engineering and Management (ICIEM), 712-717.
2. Kumar, K. L., & Reddy, B. E. (2021). Heart disease detection system using gradient boosting technique. 2021 International Conference on Computing Sciences (ICCS), 228-233.
3. Nixon, C., O'Barr, B., & Gu, K. (2024). DiagnoBot: A medical chatbot. Proceedings of the 57th Hawaii International Conference on System Sciences, 5216-5224.
4. Sisodia, D. S., & Agrawal, R. (2020). Data imputation-based learning models for prediction of diabetes. 2020 International Conference on Decision Aid Sciences and Application (DASA), 966-970.

---

## Disclaimer

Predi is a preliminary health assessment tool and should not replace professional medical consultation.