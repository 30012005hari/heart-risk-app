from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

app = Flask(__name__)
CORS(app)

model = joblib.load("model/heart_model.pkl")

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    try:
        input_data = [
            float(data.get('age', 0)),
            float(data.get('sex', 0)),
            float(data.get('cp', 0)),
            float(data.get('trestbps', 0)),
            float(data.get('chol', 0)),
            float(data.get('fbs', 0)),
            float(data.get('restecg', 0)),
            float(data.get('thalach', 0)),
            float(data.get('exang', 0)),
            float(data.get('oldpeak', 0)),
            float(data.get('slope', 0)),
            float(data.get('ca', 0)),
            float(data.get('thal', 0))
        ]

        prediction = model.predict_proba([input_data])[0][1] * 100
        response = {
            'risk': round(prediction, 2),
            'tips': [
                "Avoid smoking and alcohol",
                "Include 30 mins of exercise daily",
                "Monitor BP regularly",
                "Watch for chest pain, short breath",
                "Consult doctor if symptoms persist"
            ],
            'emergency_signs': [
                "Sudden chest pain",
                "Pain spreading to arm/neck",
                "Fainting or dizziness",
                "Shortness of breath"
            ],
            'doctor_suggestion': {
                'name': 'Dr. Asha Reddy',
                'speciality': 'Cardiologist',
                'location': 'Vizag Heart Clinic',
                'contact': '+91-9876543210'
            }
        }

        return jsonify(response)

    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
