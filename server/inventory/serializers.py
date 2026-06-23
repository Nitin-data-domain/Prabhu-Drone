from rest_framework import serializers
from .models import StockRecord, StockMovement
from products.serializers import ProductListSerializer, ProductVariantSerializer


class StockRecordSerializer(serializers.ModelSerializer):
    product = ProductListSerializer(read_only=True)
    variant = ProductVariantSerializer(read_only=True)

    class Meta:
        model = StockRecord
        fields = ['id', 'product', 'variant', 'quantity', 'low_stock_threshold', 'sku', 'is_low_stock', 'in_stock', 'updated_at']


class StockMovementSerializer(serializers.ModelSerializer):
    class Meta:
        model = StockMovement
        fields = '__all__'
