from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('programs.urls')),
    path('api/', include('leads.urls')),
    path('api/', include('products.urls')),
    path('api/', include('cart.urls')),
    path('api/', include('orders.urls')),
    path('api/', include('accounts.urls')),
    path('api/', include('wishlist.urls')),
    path('api/', include('coupons.urls')),
    path('api/', include('blog.urls')),
    path('api/', include('inventory.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# Admin panel customisation
admin.site.site_header = 'Prabhu Drone R&D — Admin Portal'
admin.site.site_title = 'Prabhu Drone Admin'
admin.site.index_title = 'Management Dashboard'
