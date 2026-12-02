from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .helpers import get_cart
from products.models import Product, Color, Variant
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemSerializer
from rest_framework.response import Response


class CartItemsListCreateAPIView(generics.ListCreateAPIView):
    permission_classes = [AllowAny]
    serializer_class = CartItemSerializer

    def get(self, request, *args, **kwargs):
        cart = get_cart(request)

        if not cart:
            return Response({"detail":"User or cart-id required"})

        items = cart.items.all().order_by("-pk")

        serializer = CartItemSerializer(items, many=True)

        sub_total = sum(item.price * item.quantity for item in items)
        shipping = 10
        total = sub_total + shipping

        return Response({"items": serializer.data, "summary":{"sub_total":sub_total, "shipping": shipping, "total":total}})


    def post(self, request, *args, **kwargs):
        cart = get_cart(request)
        if not cart:
            return Response({"detail":"User or cart-id required"})

        payload = request.data

        product_id = payload.get("product_id", None)
        color_id = payload.get("color_id", None)
        variant_id = payload.get("variant_id", None)
        quantity = payload.get("quantity", None)


        product = get_object_or_404(Product, id=product_id)

        color = None
        if Color.objects.filter(id=color_id).exists():
            color = Color.objects.filter(id=color_id).first()

        variant = None
        if Variant.objects.filter(id=variant_id).exists():
            variant = Variant.objects.filter(id=variant_id).first()


        item, created = CartItem.objects.get_or_create(product=product, cart=cart, color=color, variant=variant)

        if quantity:
            item.quantity = quantity

        if created:
            item.save()
            return Response({"detail":"Added to cart."})
        else:
            if quantity:
                item.quantity = quantity
            else:
                item.quantity += 1

            item.save()
            return Response({"detail":"Items Updated"})