from rest_framework import generics, permissions
from .models import StockRecord, StockMovement
from .serializers import StockRecordSerializer, StockMovementSerializer


class StockRecordListView(generics.ListCreateAPIView):
    queryset = StockRecord.objects.all().select_related('product', 'variant')
    serializer_class = StockRecordSerializer
    permission_classes = [permissions.IsAdminUser]


class StockMovementListView(generics.ListCreateAPIView):
    queryset = StockMovement.objects.all()
    serializer_class = StockMovementSerializer
    permission_classes = [permissions.IsAdminUser]
