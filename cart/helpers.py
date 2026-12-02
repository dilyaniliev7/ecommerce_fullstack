from .models import Cart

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
