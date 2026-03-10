from django.urls import path
from app.views import PaymentView

urlpatterns = [
    path('payments/', PaymentView.as_view()),
]