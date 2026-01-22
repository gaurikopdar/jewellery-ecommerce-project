from django.urls import path
from .views import CreateOrderView, OrderDetailView, MyOrdersView

urlpatterns = [
    path("create/", CreateOrderView.as_view()),
     path("<int:pk>/", OrderDetailView.as_view()),
     path("my-orders/", MyOrdersView.as_view()),
]
