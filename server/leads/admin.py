"""
Admin configuration for the Leads app.
Provides a complete admission lead management interface.
"""
from django.contrib import admin
from django.utils.html import format_html
from .models import Lead


STATUS_COLORS = {
    'new': '#00b4d8',
    'contacted': '#f59e0b',
    'enrolled': '#10b981',
    'not_interested': '#ef4444',
    'follow_up': '#8b5cf6',
}


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = (
        'applicant_name',
        'email',
        'phone',
        'selected_program',
        'colored_status',
        'submitted_at',
        'updated_at',
    )
    list_filter = ('status', 'selected_program', 'submitted_at')
    search_fields = ('applicant_name', 'email', 'phone', 'message')
    ordering = ('-submitted_at',)
    readonly_fields = ('submitted_at', 'updated_at')
    list_per_page = 25
    date_hierarchy = 'submitted_at'
    actions = ['mark_contacted', 'mark_enrolled', 'mark_follow_up', 'mark_not_interested']

    fieldsets = (
        ('Applicant Details', {
            'fields': ('applicant_name', 'email', 'phone'),
        }),
        ('Inquiry Details', {
            'fields': ('selected_program', 'message'),
        }),
        ('Lead Management', {
            'fields': ('status', 'notes'),
            'description': 'Update the status and add internal notes for tracking.'
        }),
        ('Timestamps', {
            'fields': ('submitted_at', 'updated_at'),
            'classes': ('collapse',),
        }),
    )

    @admin.display(description='Status')
    def colored_status(self, obj):
        color = STATUS_COLORS.get(obj.status, '#94a3b8')
        label = obj.get_status_display()
        return format_html(
            '<span style="'
            'background-color:{color}22;'
            'color:{color};'
            'border:1px solid {color}44;'
            'padding:2px 10px;'
            'border-radius:20px;'
            'font-size:11px;'
            'font-weight:600;'
            'letter-spacing:0.05em;'
            '">{label}</span>',
            color=color,
            label=label,
        )

    @admin.action(description='Mark selected leads as Contacted')
    def mark_contacted(self, request, queryset):
        updated = queryset.update(status='contacted')
        self.message_user(request, f'{updated} lead(s) marked as Contacted.')

    @admin.action(description='Mark selected leads as Enrolled')
    def mark_enrolled(self, request, queryset):
        updated = queryset.update(status='enrolled')
        self.message_user(request, f'{updated} lead(s) marked as Enrolled.')

    @admin.action(description='Mark selected leads as Follow-Up Pending')
    def mark_follow_up(self, request, queryset):
        updated = queryset.update(status='follow_up')
        self.message_user(request, f'{updated} lead(s) marked as Follow-Up Pending.')

    @admin.action(description='Mark selected leads as Not Interested')
    def mark_not_interested(self, request, queryset):
        updated = queryset.update(status='not_interested')
        self.message_user(request, f'{updated} lead(s) marked as Not Interested.')
