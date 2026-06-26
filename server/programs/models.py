"""
Program model — stores UAV training course data.
Managed via Django Admin and served via DRF API.
"""
from django.db import models


class Program(models.Model):
    """
    Represents a UAV training program offered by Prabhu Drone R&D.
    """

    LEVEL_CHOICES = [
        ('foundation', 'Foundation'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ]

    PROGRAM_TYPE_CHOICES = [
        ('certificate', 'Certificate Program'),
        ('school', 'School Training'),
    ]

    title = models.CharField(max_length=200, verbose_name='Program Title')
    program_type = models.CharField(
        max_length=20, choices=PROGRAM_TYPE_CHOICES, default='certificate',
        verbose_name='Program Type',
        help_text='Choose whether this is a Certificate Program or School Training program'
    )
    duration = models.CharField(max_length=50, verbose_name='Duration (e.g. 7 Days)')
    duration_hours = models.CharField(
        max_length=50, blank=True, verbose_name='Contact Hours (e.g. 56 Hours)'
    )
    level = models.CharField(
        max_length=20, choices=LEVEL_CHOICES, default='foundation', verbose_name='Difficulty Level'
    )
    description = models.TextField(verbose_name='Program Description')
    highlights = models.JSONField(
        default=list,
        blank=True,
        verbose_name='Curriculum Highlights (JSON list)',
        help_text='Enter as a JSON list of strings: ["Topic 1", "Topic 2"]',
    )
    base_price = models.DecimalField(
        max_digits=10, decimal_places=2, verbose_name='Base Price (INR)'
    )
    badge = models.CharField(
        max_length=100, blank=True, verbose_name='Badge Label (e.g. Professional Track)'
    )
    badge_color = models.CharField(
        max_length=20, default='#00b4d8', verbose_name='Badge Color (hex)',
        help_text='Hex color code for the program card badge'
    )
    seats = models.PositiveIntegerField(default=15, verbose_name='Total Seats')
    enrolled = models.PositiveIntegerField(default=0, verbose_name='Enrolled Students')
    next_batch = models.CharField(
        max_length=100, blank=True, verbose_name='Next Batch Date',
        help_text='e.g. July 5, 2026'
    )
    is_featured = models.BooleanField(default=False, verbose_name='Featured Program')
    is_active = models.BooleanField(default=True, verbose_name='Published')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['base_price']
        verbose_name = 'Training Program'
        verbose_name_plural = 'Training Programs'

    def __str__(self):
        return f'{self.title} ({self.duration})'
