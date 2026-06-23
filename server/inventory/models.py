from django.db import models


class StockRecord(models.Model):
    product = models.OneToOneField('products.Product', on_delete=models.CASCADE, related_name='stock')
    variant = models.ForeignKey('products.ProductVariant', on_delete=models.CASCADE, null=True, blank=True, related_name='stock')
    quantity = models.IntegerField(default=0)
    low_stock_threshold = models.IntegerField(default=5)
    sku = models.CharField(max_length=50, unique=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def is_low_stock(self):
        return self.quantity <= self.low_stock_threshold

    @property
    def in_stock(self):
        return self.quantity > 0

    def __str__(self):
        return f'{self.product.name} - {self.quantity} units'


class StockMovement(models.Model):
    TYPE_CHOICES = [
        ('in', 'Stock In'),
        ('out', 'Stock Out'),
        ('adjustment', 'Adjustment'),
        ('return', 'Return'),
    ]

    stock_record = models.ForeignKey(StockRecord, on_delete=models.CASCADE, related_name='movements')
    movement_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    quantity = models.IntegerField()
    reason = models.CharField(max_length=200, blank=True)
    reference = models.CharField(max_length=50, blank=True, help_text='Order ID or reference')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.get_movement_type_display()}: {self.quantity} units'
