from django.urls import path
from .views import WishlistDetailView, WishlistToggleView

urlpatterns = [
    path('wishlist/', WishlistDetailView.as_view(), name='wishlist-detail'),
    path('wishlist/toggle/', WishlistToggleView.as_view(), name='wishlist-toggle'),
]
