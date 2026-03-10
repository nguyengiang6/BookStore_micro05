from django.urls import path
from app.views import CartListCreate

urlpatterns = [
    path('cart/', CartListCreate.as_view()),
]