# Stage 1: Build the Python environment
FROM python:3.9-slim

# Set the working directory
WORKDIR /app

# Copy dependency files and install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application code
COPY . .

# Expose the port (Flask/Gunicorn default)
EXPOSE 5000

# Start Gunicorn (a production WSGI server)
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]