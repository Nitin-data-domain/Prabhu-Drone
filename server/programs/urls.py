from django.urls import path
from .views import ProgramListView, ProgramDetailView

urlpatterns = [
    path('programs/', ProgramListView.as_view(), name='program-list'),
    path('programs/<pk>/', ProgramDetailView.as_view(), name='program-detail'),
]
