from rest_framework import views, status, response, permissions
from .models import Wishlist, WishlistItem
from .serializers import WishlistSerializer
from products.models import Product


class WishlistDetailView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        wishlist, _ = Wishlist.objects.get_or_create(user=request.user)
        serializer = WishlistSerializer(wishlist)
        return response.Response(serializer.data)


class WishlistToggleView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        product_id = request.data.get('product_id')
        if not product_id:
            return response.Response({'error': 'Product ID required'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return response.Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)

        wishlist, _ = Wishlist.objects.get_or_create(user=request.user)
        item = WishlistItem.objects.filter(wishlist=wishlist, product=product)

        if item.exists():
            item.delete()
            added = False
        else:
            WishlistItem.objects.create(wishlist=wishlist, product=product)
            added = True

        serializer = WishlistSerializer(wishlist)
        return response.Response({
            'added': added,
            'wishlist': serializer.data
        })
