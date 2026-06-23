"""
DRF Views for Programs app.
GET /api/programs/          — list all active programs
GET /api/programs/<id>/     — retrieve a single program
"""
from rest_framework import generics
from rest_framework.response import Response
from .models import Program
from .serializers import ProgramSerializer


class ProgramListView(generics.ListAPIView):
    """
    Returns all active training programs ordered by base_price ascending.
    No authentication required — public endpoint.
    """

    serializer_class = ProgramSerializer

    def get_queryset(self):
        return Program.objects.filter(is_active=True).order_by('base_price')

    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        # Filter out None values (inactive programs caught in to_representation)
        data = [item for item in serializer.data if item is not None]
        return Response(data)


class ProgramDetailView(generics.RetrieveAPIView):
    """
    Returns a single active program by primary key.
    """

    serializer_class = ProgramSerializer
    queryset = Program.objects.filter(is_active=True)
