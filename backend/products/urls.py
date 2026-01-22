from django.urls import path
from .views import (
    AllProductsView,
    ProductsByCategoryView,
    ProductDetailView
)

urlpatterns = [
    path("", AllProductsView.as_view()),

    # ✅ PRODUCT DETAIL (ID)
    path("<int:pk>/", ProductDetailView.as_view()),

    # ✅ CATEGORY (STRING)
    path("category/<str:category>/", ProductsByCategoryView.as_view()),
]
