from rest_framework.views import APIView
from rest_framework.response import Response
from .models import User, OTP
from .utils import send_otp
from rest_framework_simplejwt.tokens import RefreshToken

def get_tokens(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


class SendOTPView(APIView):
    def post(self, request):
        email = request.data.get('email')

        if not email:
            return Response({'error': 'Email is required'}, status=400)

        send_otp(email)
        return Response({'message': 'OTP sent successfully'})


class VerifyOTPView(APIView):
    def post(self, request):
        email = request.data.get("email")
        otp = request.data.get("otp")

        if OTP.objects.filter(email=email, otp=otp).exists():
            user, created = User.objects.get_or_create(email=email)

            refresh = RefreshToken.for_user(user)

            return Response({
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            })

        return Response({"error": "Invalid OTP"}, status=400)