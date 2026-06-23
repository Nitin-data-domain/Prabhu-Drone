from django.urls import path
from .views import StockRecordListView, StockMovementListView

urlpatterns = [
    path('inventory/stock/', StockRecordListView.as_view(), name='stock-list'),
    path('inventory/movements/', StockMovementListView.as_view(), name='stock-movements'),
]
