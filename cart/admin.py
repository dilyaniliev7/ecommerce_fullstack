from django.contrib import admin
from .models import Cart, CartItem

admin.site.register(Cart)
@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ["id", "product__id", "color__id", "variant__id"]