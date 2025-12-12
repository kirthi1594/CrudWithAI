from flask import Flask, request, jsonify
from model import predict_task

app = Flask(__name__)

@app.post("/predict")
def predict():
    data = request.get_json()
    description = data.get("description")
    priority, status = predict_task(description)
    return jsonify({"priority": priority, "status": status})

if __name__ == "__main__":
    app.run(port=7000)