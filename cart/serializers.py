from rest_framework import serializers
from .models import Cart, CartItem
from authentication.serializers import UserModelSerializer
from products.serializers import ProductSerializer, ColorSerializer, VariantSerializer

class CartSerializer(serializers.ModelSerializer):
    user = UserModelSerializer(read_only=True)

    class Meta:
        model = Cart
        fields = "__all__"


class CartItemSerializer(serializers.ModelSerializer):
    cart = CartSerializer(read_only=True)
    product = ProductSerializer(read_only=True)
    color = ColorSerializer(read_only=True)
    variant = VariantSerializer(read_only=True)
    title = serializers.CharField(read_only=True)
    price = serializers.DecimalField(read_only=True, decimal_places=2, max_digits=16)
    total_price = serializers.DecimalField(read_only=True, decimal_places=2, max_digits=16)
    image = serializers.FileField(read_only=True)

    class Meta:
        model = CartItem
        fields = "__all__"