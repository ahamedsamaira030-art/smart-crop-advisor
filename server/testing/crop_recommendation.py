import joblib
import pandas as pd
import os

from pathlib import Path

os.chdir(Path.cwd())

model = joblib.load('../model/crop_recommendation_model.joblib')
scaler = joblib.load('../model/crop_recommendation_scaler.joblib')

test_data = pd.DataFrame([
    #Sample 1: High rainfall & humidity -> expects rice
    {"N": 90, "P": 42, "K": 43, "temperature": 20.88, "humidity": 82.00, "ph": 6.50, "rainfall": 202.94},
    
    #Sample 2: High N, moderate rainfall -> expects cotton or maize
    {"N": 118, "P": 46, "K": 20, "temperature": 23.50, "humidity": 80.20, "ph": 6.80, "rainfall": 80.50},
    
    #Sample 3: Very high K & P, cool temperature -> expects apple or grapes
    {"N": 24, "P": 128, "K": 196, "temperature": 22.75, "humidity": 90.69, "ph": 5.52, "rainfall": 110.43}
])

test_data = test_data[model.feature_names_in_]
test_data_scaled = pd.DataFrame(scaler.transform(test_data), columns=model.feature_names_in_)

predictions = model.predict(test_data_scaled)
probabilities = model.predict_proba(test_data_scaled)

for i, crop in enumerate(predictions):
    confidence = probabilities[i].max() * 100
    print(f"Sample {i+1}: {crop} ({confidence:.1f}% confidence)")