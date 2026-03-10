from django.urls import path
from app.views import OrderListCreate

urlpatterns = [
    path('orders/', OrderListCreate.as_view()),
]