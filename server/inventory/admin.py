from django.contrib import admin
from .models import StockRecord, StockMovement

class StockMovementInline(admin.TabularInline):
    model = StockMovement
    extra = 0

@admin.register(StockRecord)
class StockRecordAdmin(admin.ModelAdmin):
    list_display = ['product', 'sku', 'quantity', 'low_stock_threshold', 'is_low_stock']
    list_filter = ['quantity']
    inlines = [StockMovementInline]
