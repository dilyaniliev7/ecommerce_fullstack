from django.db import models
from django.contrib.auth import get_user_model
from products.models import Product, Variant, Color
import uuid

User = get_user_model()

class Cart(modesl.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    cart_id = models.CharField(max_length=512, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ["cart_id", "user"]


    def save(self, *args, **kwargs):
        if not self.user and not self.cart_id:
            self.cart_id = str(uuid.uuid4)

        if self.user and (self.cart_id or self.cart_id.strip() == ""):
            self.cart_id = ""

        return super().save(*args, **kwargs)

    def __str__(self):
        return self.user.email if self.user else self.cart_id

class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    variant = models.ForeignKey(Variant, on_delete=models.SET_NULL, null=True)
    color = models.ForeignKey(Color, on_delete=models.SET_NULL, null=True)

    quantity = models.PositiveIntegerField(default=1)

    @property
    def title(self):
        return self.product.title

    @property
    def price(self):
        return self.product.price

    @property
    def total_price(self):
        return self.product.price * self.quantity

    @property
    def image(self):
        image = self.product.image
        if self.color and self.color.image:
            image = self.color.image
        return image

    class Meta:
        unique_together = ["cart", "product", "variant", "color"]


    def __str__(self):
        return f"{self.cart} - {self.title}"