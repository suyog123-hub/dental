from datetime import date, timedelta

from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Appointment, ContactInfo, ContactMessage, Service


class ServiceApiTests(APITestCase):
    def test_lists_active_services(self):
        Service.objects.create(name='Test Service A')
        Service.objects.create(name='Hidden Service', is_active=False)

        res = self.client.get(reverse('service-list'))

        self.assertEqual(res.status_code, status.HTTP_200_OK)
        names = [item['name'] for item in res.data]
        self.assertIn('Test Service A', names)
        self.assertNotIn('Hidden Service', names)


class AppointmentApiTests(APITestCase):
    def payload(self, **overrides):
        data = {
            'name': 'Test Patient',
            'email': 'patient@example.com',
            'phone': '1234567890',
            'service': 'General Dentistry',
            'date': str(date.today() + timedelta(days=3)),
            'time': '10:00',
            'message': 'First visit',
        }
        data.update(overrides)
        return data

    def test_creates_appointment(self):
        res = self.client.post(reverse('appointment-create'), self.payload(), format='json')

        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Appointment.objects.count(), 1)
        appointment = Appointment.objects.get()
        self.assertEqual(appointment.status, Appointment.Status.PENDING)
        self.assertEqual(appointment.name, 'Test Patient')

    def test_rejects_past_date(self):
        res = self.client.post(
            reverse('appointment-create'), self.payload(date='2020-01-01'), format='json'
        )

        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('date', res.data)
        self.assertEqual(Appointment.objects.count(), 0)

    def test_rejects_missing_fields(self):
        res = self.client.post(reverse('appointment-create'), {'name': 'Only Name'}, format='json')

        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)
        for field in ('email', 'phone', 'service', 'date', 'time'):
            self.assertIn(field, res.data)


class ContactMessageApiTests(APITestCase):
    def test_creates_message(self):
        res = self.client.post(
            reverse('contact-create'),
            {'name': 'Jane', 'email': 'jane@example.com', 'phone': '999', 'message': 'Hello'},
            format='json',
        )

        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertFalse(ContactMessage.objects.get().is_read)

    def test_rejects_invalid_email(self):
        res = self.client.post(
            reverse('contact-create'),
            {'name': 'Jane', 'email': 'not-an-email', 'message': 'Hello'},
            format='json',
        )

        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('email', res.data)


class ContactInfoApiTests(APITestCase):
    def test_returns_defaults_when_empty(self):
        res = self.client.get(reverse('contact-info'))

        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data['address'], '100 S Main St, New York, NY')
        self.assertEqual(ContactInfo.objects.count(), 1)

    def test_returns_stored_info(self):
        ContactInfo.objects.create(pk=1, phone='+1 555 000 111')

        res = self.client.get(reverse('contact-info'))

        self.assertEqual(res.data['phone'], '+1 555 000 111')
