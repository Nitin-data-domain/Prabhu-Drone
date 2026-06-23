"""
DRF Serializers for Leads app.
"""
from rest_framework import serializers
from .models import Lead


class LeadCreateSerializer(serializers.ModelSerializer):
    """
    Write-only serializer for POST /api/leads/

    Accepts the admission inquiry from the React frontend.
    Enforces input validation server-side as a second layer
    (client-side validation runs first in the browser).
    """

    applicant_name = serializers.CharField(
        min_length=2,
        max_length=150,
        error_messages={
            'min_length': 'Full name must be at least 2 characters.',
            'max_length': 'Full name must not exceed 150 characters.',
            'blank': 'Full name is required.',
        },
    )
    email = serializers.EmailField(
        error_messages={'invalid': 'Provide a valid email address.', 'blank': 'Email is required.'}
    )
    phone = serializers.RegexField(
        regex=r'^[6-9]\d{9}$',
        error_messages={
            'invalid': 'Enter a valid 10-digit Indian mobile number starting with 6–9.',
            'blank': 'Mobile number is required.',
        },
    )
    selected_program = serializers.ChoiceField(choices=Lead.PROGRAM_CHOICES)
    message = serializers.CharField(required=False, allow_blank=True, max_length=2000)

    class Meta:
        model = Lead
        fields = ['applicant_name', 'email', 'phone', 'selected_program', 'message']

    def create(self, validated_data):
        """Create a new lead with default status 'new'."""
        return Lead.objects.create(status='new', **validated_data)


class LeadReadSerializer(serializers.ModelSerializer):
    """
    Read serializer for admin/internal use — exposes full lead data
    including status, notes, and timestamps.
    """

    status_display = serializers.CharField(source='get_status_display', read_only=True)
    program_display = serializers.CharField(source='get_selected_program_display', read_only=True)

    class Meta:
        model = Lead
        fields = [
            'id',
            'applicant_name',
            'email',
            'phone',
            'selected_program',
            'program_display',
            'message',
            'status',
            'status_display',
            'notes',
            'submitted_at',
            'updated_at',
        ]
        read_only_fields = ['submitted_at', 'updated_at', 'status_display', 'program_display']
