from django.urls import path
from .views import (
    ProgramListView,
    ProgramDetailView,
    ProgramAdminListCreateView,
    ProgramAdminDetailView,
)

urlpatterns = [
    path('programs/', ProgramListView.as_view(), name='program-list'),
    path('programs/<pk>/', ProgramDetailView.as_view(), name='program-detail'),
    path('programs/admin/', ProgramAdminListCreateView.as_view(), name='program-admin-list'),
    path('programs/admin/<pk>/', ProgramAdminDetailView.as_view(), name='program-admin-detail'),
]
