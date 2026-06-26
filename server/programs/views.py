"""
DRF Views for Programs app.
GET  /api/programs/              — list all active programs (public)
GET  /api/programs/<id>/         — retrieve a single program (public)
POST /api/programs/admin/        — create a program (admin)
PUT  /api/programs/admin/<id>/   — update a program (admin)
DELETE /api/programs/admin/<id>/ — delete a program (admin)
"""
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Program
from .serializers import ProgramSerializer, ProgramWriteSerializer


class ProgramListView(generics.ListAPIView):
    """
    Returns all active training programs ordered by base_price ascending.
    Supports optional ?type=certificate|school query param for filtering.
    No authentication required — public endpoint.
    """

    serializer_class = ProgramSerializer

    def get_queryset(self):
        qs = Program.objects.filter(is_active=True).order_by('base_price')
        program_type = self.request.query_params.get('type')
        if program_type in ('certificate', 'school'):
            qs = qs.filter(program_type=program_type)
        return qs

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


class ProgramAdminListCreateView(APIView):
    """
    Admin endpoint for listing ALL programs (including inactive) and creating new ones.
    """

    def get(self, request):
        """List all programs (active and inactive) for admin management."""
        qs = Program.objects.all().order_by('base_price')
        program_type = request.query_params.get('type')
        if program_type in ('certificate', 'school'):
            qs = qs.filter(program_type=program_type)
        serializer = ProgramWriteSerializer(qs, many=True)
        return Response(serializer.data)

    def post(self, request):
        """Create a new program."""
        serializer = ProgramWriteSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ProgramAdminDetailView(APIView):
    """
    Admin endpoint for updating or deleting a single program.
    """

    def get_object(self, pk):
        try:
            return Program.objects.get(pk=pk)
        except Program.DoesNotExist:
            return None

    def put(self, request, pk):
        """Update an existing program."""
        program = self.get_object(pk)
        if not program:
            return Response({'error': 'Not found'}, status=status.HTTP_404_NOT_FOUND)
        serializer = ProgramWriteSerializer(program, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        """Delete a program."""
        program = self.get_object(pk)
        if not program:
            return Response({'error': 'Not found'}, status=status.HTTP_404_NOT_FOUND)
        program.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
