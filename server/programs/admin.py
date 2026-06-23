"""
Admin configuration for the Programs app.
Provides a professional data management interface for UAV course catalog.
"""
from django.contrib import admin
from .models import Program


@admin.register(Program)
class ProgramAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'duration',
        'level',
        'base_price',
        'is_featured',
        'is_active',
        'updated_at',
    )
    list_filter = ('level', 'is_featured', 'is_active')
    search_fields = ('title', 'description', 'badge')
    list_editable = ('is_featured', 'is_active')
    ordering = ('base_price',)
    readonly_fields = ('created_at', 'updated_at')
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'duration', 'duration_hours', 'level', 'is_active'),
        }),
        ('Content', {
            'fields': ('description', 'highlights'),
        }),
        ('Pricing and Branding', {
            'fields': ('base_price', 'badge', 'badge_color', 'is_featured'),
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',),
        }),
    )
    list_per_page = 20

    def get_queryset(self, request):
        return super().get_queryset(request)
