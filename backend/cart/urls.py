from django.urls import path
from .views import AddToCartView, UpdateQuantityView, ViewCartView, RemoveCartItemView

urlpatterns = [
    path("add/", AddToCartView.as_view()),
    path("view/", ViewCartView.as_view()),
    path("remove/", RemoveCartItemView.as_view()),
    path("update-quantity/", UpdateQuantityView.as_view()),
]
