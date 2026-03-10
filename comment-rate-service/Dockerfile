FROM python:3.10

WORKDIR /app

COPY . .

RUN pip install -r requirements.txt

CMD ["python", "comment_rate_service/manage.py", "runserver", "0.0.0.0:8000"]