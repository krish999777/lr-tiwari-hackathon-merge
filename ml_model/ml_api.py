from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
from typing import Any

app = FastAPI()

model = joblib.load("model.pkl")

class DiabetesInput(BaseModel):
    pregnancies: Any
    glucose: Any
    bloodPressure: Any
    skinThickness: Any
    insulin: Any
    bmi: Any
    diabetesPedigreeFunction: Any
    age: Any

@app.post("/predict")
def predict(data: DiabetesInput):
    print("Received data:", data.dict())
    arr = np.array([[
        data.pregnancies,
        data.glucose,
        data.bloodPressure,
        data.skinThickness,
        data.insulin,
        data.bmi,
        data.diabetesPedigreeFunction,
        data.age
    ]])

    result = model.predict(arr)[0]
    return {"risk": int(result)}