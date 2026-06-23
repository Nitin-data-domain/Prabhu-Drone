from django.utils import timezone
from rest_framework import views, status, response
from .models import Coupon
from .serializers import CouponSerializer


class CouponValidateView(views.APIView):
    def post(self, request):
        code = request.data.get('code')
        amount = float(request.data.get('amount', 0))

        if not code:
            return response.Response({'error': 'Coupon code is required'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            coupon = Coupon.objects.get(code__iexact=code, is_active=True)
        except Coupon.DoesNotExist:
            return response.Response({'error': 'Invalid coupon code'}, status=status.HTTP_400_BAD_REQUEST)

        now = timezone.now()
        if coupon.valid_from > now or coupon.valid_until < now:
            return response.Response({'error': 'Coupon has expired'}, status=status.HTTP_400_BAD_REQUEST)

        if coupon.times_used >= coupon.usage_limit:
            return response.Response({'error': 'Coupon usage limit reached'}, status=status.HTTP_400_BAD_REQUEST)

        if amount < coupon.min_order_amount:
            return response.Response({
                'error': f'Minimum order amount of ₹{coupon.min_order_amount} required to use this coupon'
            }, status=status.HTTP_400_BAD_REQUEST)

        serializer = CouponSerializer(coupon)
        return response.Response({
            'valid': True,
            'coupon': serializer.data
        })
