from django.db import models


class Service(models.Model):
    """A dental service that can be booked."""

    name = models.CharField(max_length=100, unique=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return self.name


class Appointment(models.Model):
    """A booking request submitted from the booking form."""

    class Status(models.TextChoices):
        PENDING = 'pending', 'Pending'
        CONFIRMED = 'confirmed', 'Confirmed'
        COMPLETED = 'completed', 'Completed'
        CANCELLED = 'cancelled', 'Cancelled'

    name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=30)
    service = models.CharField(max_length=100)
    date = models.DateField()
    time = models.CharField(max_length=10)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} - {self.service} on {self.date} at {self.time}'


class ContactMessage(models.Model):
    """A message submitted from the contact form."""

    name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} <{self.email}>'


class ContactInfo(models.Model):
    """Clinic details shown in the contact section (single record)."""

    opening_hours = models.CharField(max_length=120, default='Monday - Friday 08.00 - 18.00')
    address = models.CharField(max_length=200, default='100 S Main St, New York, NY')
    phone = models.CharField(max_length=30, default='+1 123 456 789')
    email = models.EmailField(default='contact@dentiacare.com')

    class Meta:
        verbose_name = 'Contact info'
        verbose_name_plural = 'Contact info'

    def __str__(self):
        return 'Contact info'
