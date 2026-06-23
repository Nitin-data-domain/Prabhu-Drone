from django.contrib import admin
from .models import Order, OrderItem, OrderStatus

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ['subtotal']

class OrderStatusInline(admin.TabularInline):
    model = OrderStatus
    extra = 0

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['order_id', 'shipping_name', 'total', 'status', 'payment_method', 'created_at']
    list_filter = ['status', 'payment_method', 'payment_status']
    search_fields = ['order_id', 'shipping_name', 'shipping_email']
    readonly_fields = ['order_id']
    inlines = [OrderItemInline, OrderStatusInline]
