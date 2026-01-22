from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Product, Category
from .serializers import ProductSerializer
from rest_framework.generics import RetrieveAPIView

class AllProductsView(APIView):
    def get(self, request):
        products = Product.objects.filter(is_available=True)
        serializer = ProductSerializer(
            products,
            many=True,
            context={"request": request}  # 🔥 REQUIRED
        )
        return Response(serializer.data)


class ProductsByCategoryView(APIView):
    def get(self, request, category):
        products = Product.objects.filter(
            category__name__iexact=category,
            is_available=True
        )
        serializer = ProductSerializer(
            products,
            many=True,
            context={"request": request}  # 🔥 REQUIRED
        )
        return Response(serializer.data)
    
class ProductDetailView(RetrieveAPIView):
    queryset = Product.objects.filter(is_available=True)
    serializer_class = ProductSerializer
