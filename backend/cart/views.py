from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Cart, CartItem
from products.models import Product
from .serializers import CartItemSerializer
from rest_framework import status

class AddToCartView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        product_id = request.data.get("product_id")
        product = Product.objects.get(id=product_id)

        cart, _ = Cart.objects.get_or_create(user=request.user)

        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product
        )

        if not created:
            item.quantity += 1
            item.save()

        return Response({"message": "Added to cart"})


class ViewCartView(APIView):
    permission_classes = [IsAuthenticated]
    

    def get(self, request):
        cart, _ = Cart.objects.get_or_create(user=request.user)
        serializer = CartItemSerializer(cart.items.all(), many=True)
        return Response(serializer.data)


class RemoveCartItemView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        item_id = request.data.get("item_id")
        CartItem.objects.filter(id=item_id).delete()
        return Response({"message": "Item removed"})

class UpdateQuantityView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        item_id = request.data.get("item_id")
        action = request.data.get("action")  # "increase" | "decrease"

        try:
            item = CartItem.objects.get(
                id=item_id,
                cart__user=request.user
            )

            if action == "increase":
                item.quantity += 1
                item.save()

            elif action == "decrease":
                if item.quantity > 1:
                    item.quantity -= 1
                    item.save()
                else:
                    item.delete()  # remove if qty = 1

            return Response({"success": True})

        except CartItem.DoesNotExist:
            return Response(
                {"error": "Item not found"},
                status=status.HTTP_404_NOT_FOUND
            )