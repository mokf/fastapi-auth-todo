FROM python:3.9-slim

WORKDIR /app

# Встановлюємо залежності
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Копіюємо код
COPY . .

# Команда запуску (дублюється в docker-compose, але тут має бути як fallback)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]