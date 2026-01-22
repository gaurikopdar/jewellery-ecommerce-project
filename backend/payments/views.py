from decimal import Decimal, InvalidOperation
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from .models import Payment
from orders.models import Order
from cart.models import Cart, CartItem   # ✅ FIXED IMPORT


class CreatePayment(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        order_id = request.data.get("order_id")
        amount = request.data.get("amount")

        if not order_id or not amount:
            return Response(
                {"error": "order_id and amount are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            order = Order.objects.get(id=order_id, user=request.user)
        except Order.DoesNotExist:
            return Response(
                {"error": "Order not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        payment = Payment.objects.create(
            user=request.user,
            order=order,
            amount=amount,
            status="PENDING"
        )

        return Response(
            {
                "payment_id": payment.id,
                "amount": payment.amount
            },
            status=status.HTTP_201_CREATED
        )


# from decimal import Decimal, InvalidOperation
# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework.permissions import IsAuthenticated
# from rest_framework import status

# from orders.models import Order


# from decimal import Decimal, InvalidOperation
# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework.permissions import IsAuthenticated
# from rest_framework import status
# from orders.models import Order


from decimal import Decimal, InvalidOperation
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from orders.models import Order
from cart.models import Cart, CartItem


class VerifyPayment(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        order_id = request.data.get("order_id")
        paypal_order_id = request.data.get("paypal_order_id")
        amount_inr = request.data.get("amount_inr")

        if not order_id or not paypal_order_id or amount_inr is None:
            return Response(
                {"error": "Missing payment data"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            amount_inr = Decimal(str(amount_inr))
        except InvalidOperation:
            return Response(
                {"error": "Invalid amount format"},
                status=status.HTTP_400_BAD_REQUEST
            )

        order = Order.objects.filter(
            id=order_id,
            user=request.user
        ).first()

        if not order:
            return Response(
                {"error": "Order not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        # ✅ Amount verification
        if abs(order.total_amount - amount_inr) > Decimal("0.01"):
            return Response(
                {"error": "Amount mismatch"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # ✅ Mark order as paid
        order.is_paid = True
        order.payment_id = paypal_order_id
        order.status = "PAID"
        order.save()

        # 🔥🔥🔥 CLEAR CART AFTER PAYMENT 🔥🔥🔥
        cart = Cart.objects.filter(user=request.user).first()
        if cart:
            CartItem.objects.filter(cart=cart).delete()

        return Response(
            {"message": "Payment verified & cart cleared"},
            status=status.HTTP_200_OK
        )
