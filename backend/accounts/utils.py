import random
from django.core.mail import send_mail
from .models import OTP

def send_otp(email):
    otp = str(random.randint(100000, 999999))
    OTP.objects.create(email=email, otp=otp)

    send_mail(
        'Your Login OTP',
        f'Your OTP is {otp}',
        'no-reply@jewellery.com',
        [email],
        fail_silently=False,
    )
