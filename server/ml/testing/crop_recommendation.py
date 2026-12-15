import joblib
import pandas as pd
import os

from pathlib import Path

os.chdir(Path.cwd())

model = joblib.load('../model/crop_recommendation_model.joblib')
scaler = joblib.load('../model/crop_recommendation_scaler.joblib')

test_data = pd.DataFrame([
    # Sample 1: High rainfall & humidity -> expects rice
    {"N": 90, "P": 42, "K": 43, "temperature": 20.88, "humidity": 82.00, "ph": 6.50, "rainfall": 202.94},
    
    # Sample 2: High N, moderate rainfall -> expects cotton or maize
    {"N": 118, "P": 46, "K": 20, "temperature": 23.50, "humidity": 80.20, "ph": 6.80, "rainfall": 80.50},
    
    # Sample 3: Very high K & P, cool temperature -> expects apple or grapes (or closest remaining crop)
    {"N": 24, "P": 128, "K": 196, "temperature": 22.75, "humidity": 90.69, "ph": 5.52, "rainfall": 110.43},

    # Sample 4: High N, moderate-high rainfall, mild temp -> expects coffee
    {"N": 105, "P": 25, "K": 30, "temperature": 25.50, "humidity": 58.00, "ph": 6.80, "rainfall": 158.00},

    # Sample 5: Low humidity, high P & K, cool-mild temp -> expects chickpea
    {"N": 40, "P": 72, "K": 80, "temperature": 18.80, "humidity": 16.50, "ph": 7.30, "rainfall": 80.00},

    # Sample 6: High N, very high humidity, low rainfall -> expects muskmelon or watermelon
    {"N": 100, "P": 18, "K": 50, "temperature": 28.50, "humidity": 92.00, "ph": 6.35, "rainfall": 24.50},

    # Sample 7: High N & P, warm & humid, moderate rainfall -> expects banana
    {"N": 100, "P": 75, "K": 50, "temperature": 27.30, "humidity": 80.30, "ph": 6.00, "rainfall": 105.00},

    # Sample 8: Very low N & P, high humidity, moderate rainfall -> expects orange
    {"N": 20, "P": 15, "K": 10, "temperature": 22.70, "humidity": 92.10, "ph": 7.00, "rainfall": 110.50},

    # Sample 9: Low N & P, very high humidity & rainfall -> expects coconut
    {"N": 22, "P": 16, "K": 30, "temperature": 27.40, "humidity": 94.80, "ph": 5.95, "rainfall": 175.60},

    # Sample 10: Low N, high P, low rainfall & humidity -> expects lentil
    {"N": 18, "P": 68, "K": 19, "temperature": 24.50, "humidity": 64.00, "ph": 6.90, "rainfall": 45.00}
])

test_data = test_data[model.feature_names_in_]
test_data_scaled = pd.DataFrame(scaler.transform(test_data), columns=model.feature_names_in_)

predictions = model.predict(test_data_scaled)
probabilities = model.predict_proba(test_data_scaled)

for i, crop in enumerate(predictions):
    confidence = probabilities[i].max() * 100
    print(f"Sample {i+1}: {crop} ({confidence:.1f}% confidence)")