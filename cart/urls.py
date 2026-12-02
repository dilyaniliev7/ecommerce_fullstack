from django.urls import path
from . import views

app_name = "cart"

urlpatterns = [
    path("items/", views.CartItemsListCreateAPIView.as_view(), name="cart-items"),
]