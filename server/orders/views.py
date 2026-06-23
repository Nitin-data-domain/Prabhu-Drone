from rest_framework import generics, permissions, response, status
from rest_framework.views import APIView
from .models import Order, OrderItem, OrderStatus
from .serializers import OrderSerializer
from cart.models import Cart


class OrderCreateView(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

    def perform_create(self, serializer):
        # Retrieve the user's cart
        user = self.request.user if self.request.user.is_authenticated else None
        if user:
            cart = Cart.objects.filter(user=user).first()
        else:
            session_key = self.request.session.session_key
            cart = Cart.objects.filter(session_key=session_key).first()

        if not cart or cart.items.count() == 0:
            raise serializers.ValidationError("Your cart is empty")

        subtotal = cart.total
        shipping_cost = 0 if subtotal > 5000 else 199
        tax = subtotal * 18 // 100
        total = subtotal + shipping_cost + tax

        order = serializer.save(
            user=user,
            subtotal=subtotal,
            shipping_cost=shipping_cost,
            tax=tax,
            total=total
        )

        # Create OrderItems from CartItems
        for item in cart.items.all():
            price = item.variant.price if item.variant else item.product.price
            OrderItem.objects.create(
                order=order,
                product=item.product,
                variant=item.variant,
                product_name=item.product.name,
                quantity=item.quantity,
                price=price
            )

        # Log initial status
        OrderStatus.objects.create(order=order, status='pending', note='Order has been placed.')

        # Clear cart
        cart.items.all().delete()


class OrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer

    def get_queryset(self):
        if self.request.user.is_authenticated:
            return Order.objects.filter(user=self.request.user)
        session_key = self.request.session.session_key
        # For guest orders, return empty unless they use tracking by order_id
        return Order.objects.none()


class OrderDetailView(generics.RetrieveAPIView):
    serializer_class = OrderSerializer

    def get_queryset(self):
        if self.request.user.is_authenticated:
            return Order.objects.filter(user=self.request.user)
        return Order.objects.all()

    def get_object(self):
        # Support retrieving either by pk or order_id
        queryset = self.get_queryset()
        lookup = self.kwargs.get('pk') or self.kwargs.get('order_id')
        if isinstance(lookup, str) and lookup.startswith('PD-'):
            return generics.get_object_or_404(queryset, order_id=lookup)
        return super().get_object()
