import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib
import os

# For reproducibility
np.random.seed(42)

size = 3000

# Generate synthetic vitals
data = pd.DataFrame({
    "heart_rate": np.random.normal(90, 20, size),
    "spo2": np.random.normal(95, 3, size),
    "resp_rate": np.random.normal(18, 5, size),
    "bp_sys": np.random.normal(120, 20, size),
    "hrv": np.random.normal(50, 15, size),
    "age": np.random.randint(20, 90, size),
    "comorbidity_score": np.random.randint(0, 5, size)
})

# Define deterioration rule (label creation)
data["risk"] = np.where(
    (data["spo2"] < 92) |
    (data["heart_rate"] > 110) |
    (data["bp_sys"] < 90) |
    (data["hrv"] < 30),
    1, 0
)

X = data.drop("risk", axis=1)
y = data["risk"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
model = RandomForestClassifier(n_estimators=200, random_state=42)
model.fit(X_train, y_train)

# Evaluate
preds = model.predict(X_test)
accuracy = accuracy_score(y_test, preds)

print(f"Model Accuracy: {accuracy:.2f}")

# Save model
os.makedirs("ml", exist_ok=True)
joblib.dump(model, "ml/model.pkl")

print("Model saved as ml/model.pkl")
