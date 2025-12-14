from flask import Flask, jsonify
import requests
import os

app = Flask(__name__)

# The hostname for the backend will be the Kubernetes Service name.
# Port 3000 is the targetPort exposed by the Express Service.
BACKEND_HOST = os.environ.get("BACKEND_SERVICE_HOST", "localhost")
BACKEND_PORT = os.environ.get("BACKEND_SERVICE_PORT", "3000")
BACKEND_URL = f"http://{BACKEND_HOST}:{BACKEND_PORT}/api/data"

@app.route('/')
def home():
    try:
        # Call the Express backend service
        response = requests.get(BACKEND_URL)
        response.raise_for_status()
        backend_data = response.json()
        message = f"Frontend (Flask) connected to Backend (Express). Message: {backend_data['message']}"
    except requests.exceptions.RequestException as e:
        message = f"Error connecting to backend at {BACKEND_URL}: {e}"

    return f"""
    <h1>Flask Frontend</h1>
    <p>{message}</p>
    <p>Backend Service URL: {BACKEND_URL}</p>
    """

@app.route('/healthz')
def healthz():
    return jsonify(status="ok"), 200

if __name__ == '__main__':
    # Use Gunicorn or a production WSGI server in the container, but flask run for local testing
    app.run(host='0.0.0.0', port=5000)