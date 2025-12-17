import warnings
warnings.filterwarnings("ignore")

from flask import Flask, request, jsonify
from flask_cors import CORS
from model import predict_task
import sys

app = Flask(__name__)
CORS(app)

@app.post("/predict")
def predict():
    try:
        data = request.get_json()
        description = data.get("description")
        
        if not description:
            return jsonify({"error": "Description is required"}), 400
        
        print("\n" + "="*60)
        print(f"📝 NEW PREDICTION REQUEST")
        print("="*60)
        print(f"Task Description: {description}")
        print("-"*60)
        sys.stdout.flush()
        
        priority, status = predict_task(description)
        
        print("-"*60)
        print(f"✅ FINAL RESULT:")
        print(f"   Priority: {priority.upper()}")
        print(f"   Status: {status.upper()}")
        print("="*60 + "\n")
        sys.stdout.flush()
        
        return jsonify({
            "priority": priority,
            "status": status,
            "description": description
        })
    except Exception as e:
        print(f"\n❌ ERROR: {e}\n")
        sys.stdout.flush()
        return jsonify({"error": str(e)}), 500

@app.get("/health")
def health():
    return jsonify({"status": "healthy", "ai": "gemini-pro"})

if __name__ == "__main__":
    print("\n" + "="*60)
    print("🤖 AI SERVICE STARTING")
    print("="*60)
    print(f"🌐 Server: http://localhost:7000")
    print(f"📍 Endpoint: POST http://localhost:7000/predict")
    print(f"🔧 AI Model: Gemini Pro")
    print("="*60 + "\n")
    sys.stdout.flush()
    
    app.run(port=9000, debug=False, use_reloader=False)