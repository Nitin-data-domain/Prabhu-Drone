"""
Lead model — captures admission inquiry submissions from the website.
"""
from django.db import models


class Lead(models.Model):
    """
    Represents an admission inquiry submitted by a prospective student.
    Managed via Django Admin with full CRUD and status workflow.
    """

    STATUS_CHOICES = [
        ('new', 'New'),
        ('contacted', 'Contacted'),
        ('enrolled', 'Enrolled'),
        ('not_interested', 'Not Interested'),
        ('follow_up', 'Follow-Up Pending'),
    ]

    PROGRAM_CHOICES = [
        ('7day', '7-Day Certificate Program'),
        ('15day', '15-Day Certificate Program'),
        ('diploma', 'Diploma in UAV Engineering'),
        ('other', 'Other / General Inquiry'),
    ]

    applicant_name = models.CharField(max_length=150, verbose_name='Applicant Name')
    email = models.EmailField(verbose_name='Email Address')
    phone = models.CharField(max_length=15, verbose_name='Mobile Number')
    selected_program = models.CharField(
        max_length=20,
        choices=PROGRAM_CHOICES,
        default='other',
        verbose_name='Program of Interest',
    )
    message = models.TextField(blank=True, verbose_name='Additional Message')
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='new',
        verbose_name='Lead Status',
        db_index=True,
    )
    notes = models.TextField(
        blank=True,
        verbose_name='Internal Notes',
        help_text='Private staff notes — not visible to applicants.',
    )
    submitted_at = models.DateTimeField(auto_now_add=True, verbose_name='Submitted At')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Last Updated')

    class Meta:
        ordering = ['-submitted_at']
        verbose_name = 'Admission Lead'
        verbose_name_plural = 'Admission Leads'

    def __str__(self):
        return f'{self.applicant_name} — {self.get_selected_program_display()} [{self.get_status_display()}]'
