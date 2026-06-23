"""
DRF Views for Leads app.
POST /api/leads/    — submit a new admission inquiry (public)
"""
from rest_framework import generics, status
from rest_framework.response import Response
from .models import Lead
from .serializers import LeadCreateSerializer


class LeadCreateView(generics.CreateAPIView):
    """
    Public endpoint for submitting admission inquiries from the website.
    Returns HTTP 201 on success.
    """

    queryset = Lead.objects.all()
    serializer_class = LeadCreateSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {'detail': 'Your inquiry has been received. We will contact you within 24 hours.'},
            status=status.HTTP_201_CREATED,
        )
