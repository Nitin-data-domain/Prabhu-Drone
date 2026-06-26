"""
DRF Serializers for Programs app.
"""
from rest_framework import serializers
from .models import Program


class ProgramSerializer(serializers.ModelSerializer):
    """
    Full serializer for the Program model.

    Fields exposed to the frontend:
    - id, title, program_type, duration, duration_hours, level, description,
      highlights, base_price (formatted), badge, badge_color, is_featured,
      seats, enrolled, next_batch

    The 'base_price' is serialized as a comma-formatted string
    to display cleanly in the React UI (e.g. "18,000").
    """

    base_price = serializers.SerializerMethodField()

    class Meta:
        model = Program
        fields = [
            'id',
            'title',
            'program_type',
            'duration',
            'duration_hours',
            'level',
            'description',
            'highlights',
            'base_price',
            'badge',
            'badge_color',
            'is_featured',
            'seats',
            'enrolled',
            'next_batch',
            'is_active',
        ]
        # Internal admin fields are excluded from the public API:
        # notes, created_at, updated_at

    def get_base_price(self, obj) -> str:
        """Return the price as a locale-style string without currency symbol."""
        if obj.base_price is None:
            return '0'
        return f'{int(obj.base_price):,}'

    def to_representation(self, instance):
        """Only serve active programs to the public API."""
        if not instance.is_active:
            return None
        return super().to_representation(instance)


class ProgramWriteSerializer(serializers.ModelSerializer):
    """
    Serializer for creating/updating programs via the admin API.
    Accepts raw base_price as a number.
    """

    class Meta:
        model = Program
        fields = [
            'id',
            'title',
            'program_type',
            'duration',
            'duration_hours',
            'level',
            'description',
            'highlights',
            'base_price',
            'badge',
            'badge_color',
            'is_featured',
            'is_active',
            'seats',
            'enrolled',
            'next_batch',
        ]


class ProgramListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for list endpoints — omits description and highlights.
    Use this when rendering a compact program index page.
    """

    base_price = serializers.SerializerMethodField()

    class Meta:
        model = Program
        fields = ['id', 'title', 'program_type', 'duration', 'level', 'base_price', 'badge', 'is_featured']

    def get_base_price(self, obj) -> str:
        return f'{int(obj.base_price):,}' if obj.base_price else '0'
