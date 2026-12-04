from django.urls import path
from . import views

app_name = "cart"

urlpatterns = [
    path("items/", views.CartItemsListCreateAPIView.as_view(), name="cart-items"),
    path("items/<str:id>", views.CartItemUpdateAPIView.as_view(), name="update-cart-items"),
    path("remove-items/", views.CatItemDestroyAPIView.as_view(), name="remove-cart-items"),
]