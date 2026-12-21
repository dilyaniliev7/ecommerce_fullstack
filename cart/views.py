from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.views import APIView
from django.db.models import Q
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
        shipping = sum(item.product.shipping_ammount * item.quantity for item in item)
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
            return Response({"detail":"Added to cart."}, status=201)
        else:
            if quantity:
                item.quantity = quantity
            else:
                item.quantity += 1

            item.save()
            return Response({"detail":"Items Updated"})


class CartItemUpdateAPIView(generics.RetrieveUpdateAPIView):
    permission_classes = [AllowAny]
    serializer_class = CartItemSerializer
    http_method_names = ["patch"]
    lookup_field = "id"

    def get_queryset(self):
        cart = get_cart(self.request)
        if not cart:
            return Response({"detail":"User or cart-id required"})

        return CartItem.objects.filter(cart=cart)


class CatItemDestroyAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        cart = get_cart(self.request)
        if not cart:
            return Response({"detail":"User or cart-id required"})

        cartItem_id = request.data.get("id")
        product_id = request.data.get("product_id")
        color_id = request.data.get("color_id", None)
        variant_id = request.data.get("variant_id", None)

        query_condition = Q(id=cartItem_id) | Q(product__id=product_id, color__id=color_id, variant__id=variant_id)

        cart_item = get_object_or_404(CartItem, query_condition, cart=cart)
        cart_item.delete()

        return Response({"details":"Item Removed."})