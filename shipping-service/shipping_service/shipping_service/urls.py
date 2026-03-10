from django.urls import path
from app.views import ShippingView

urlpatterns = [
    path('shipping/', ShippingView.as_view()),
]