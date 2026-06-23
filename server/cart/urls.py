from django.urls import path
from .views import CartDetailView, CartItemAddView, CartItemUpdateView, CartItemRemoveView, CartClearView

urlpatterns = [
    path('cart/', CartDetailView.as_view(), name='cart-detail'),
    path('cart/add/', CartItemAddView.as_view(), name='cart-add'),
    path('cart/item/<int:pk>/', CartItemUpdateView.as_view(), name='cart-update'),
    path('cart/item/<int:pk>/remove/', CartItemRemoveView.as_view(), name='cart-remove'),
    path('cart/clear/', CartClearView.as_view(), name='cart-clear'),
]
