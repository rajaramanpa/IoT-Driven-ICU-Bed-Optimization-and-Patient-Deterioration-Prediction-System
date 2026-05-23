import joblib
import numpy as np

# Load model once when file is imported
model = joblib.load("ml/model.pkl")

def predict_risk(features):
    features_array = np.array(features).reshape(1, -1)

    risk_prob = model.predict_proba(features_array)[0][1]

    if risk_prob < 0.3:
        level = "LOW"
    elif risk_prob < 0.6:
        level = "MEDIUM"
    else:
        level = "HIGH"

    return float(risk_prob), level
