from .models import Cart, CartItem
from django.db import transaction

def get_cart(request):
    user = request.user if request.user.is_authenticated else None

    cart_id = request.headers.get("cart-id")

    if user:
        cart, _ = Cart.objects.get_or_create(user=user)
    elif cart_id:
        cart, _ = Cart.objects.get_or_create(cart_id=card_id)
    else:
        return None

    return cart


@transaction.atomic
def merge_carts(user, cart_id):
    if not cart_id:
        return

    try:
        guest_cart = Cart.objects.select_related().get(cart_id=cart_id, user=None)
    except Cart.DoesNotExist:
        return

    user_cart, _ = Cart.objects.get_or_create(user=user)

    for item in guest_cart.items.all():
        existing_item = user_cart.items.filter(product=item.product, color=item.color, variant=item.variant).first()

        if existing_item:
            existing_item.quantity = min(item.product.stock_quantity, existing_item.quantity + item.quantity)
            existing_item.save()
        else:
            CartItem.objects.create(product=item.product, color=item.color, variant=item.variant, cart=user_cart)

    guest_cart.delete()

    return user_cart