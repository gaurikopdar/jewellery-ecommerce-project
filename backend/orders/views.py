from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from decimal import Decimal
from rest_framework.generics import RetrieveAPIView
from .serializers import OrderSerializer

from .models import Order, OrderItem
from cart.models import Cart, CartItem


class CreateOrderView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user

        try:
            cart = Cart.objects.get(user=user)
            cart_items = CartItem.objects.filter(cart=cart)

            if not cart_items.exists():
                return Response(
                    {"error": "Cart is empty"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # ✅ Calculate total amount FIRST
            total_amount = Decimal("0.00")
            for item in cart_items:
                total_amount += Decimal(str(item.product.price)) * item.quantity

            # ✅ Create Order with correct total_amount
            order = Order.objects.create(
                user=user,
                name=request.data.get("name"),
                phone=request.data.get("phone"),
                address=request.data.get("address"),
                city=request.data.get("city"),
                pincode=request.data.get("pincode"),
                total_amount=total_amount,   # 🔥 IMPORTANT FIX
                is_paid=False,
                status="PENDING"
            )

            # ✅ Create Order Items
            for item in cart_items:
                OrderItem.objects.create(
                    order=order,
                    product=item.product,
                    quantity=item.quantity,
                    price=item.product.price,
                )

            return Response(
                {
                    "order_id": order.id,
                    "total_amount": total_amount
                },
                status=status.HTTP_201_CREATED
            )

        except Cart.DoesNotExist:
            return Response(
                {"error": "Cart not found"},
                status=status.HTTP_400_BAD_REQUEST
            )
class OrderDetailView(RetrieveAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

class MyOrdersView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(user=request.user).order_by("-created_at")
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)