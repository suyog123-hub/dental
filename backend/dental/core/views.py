from rest_framework import generics
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Appointment, ContactInfo, ContactMessage, Service
from .serializers import (
    AppointmentSerializer,
    ContactInfoSerializer,
    ContactMessageSerializer,
    ServiceSerializer,
)


@api_view(['GET'])
def health(request):
    """Simple health check used by uptime monitors."""
    return Response({'status': 'ok'})


class ServiceListView(generics.ListAPIView):
    """Active services available in the booking form."""

    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer


class AppointmentCreateView(generics.CreateAPIView):
    """Create a booking request."""

    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer


class ContactMessageCreateView(generics.CreateAPIView):
    """Store a message sent from the contact form."""

    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer


class ContactInfoView(APIView):
    """Clinic contact details shown in the contact section."""

    def get(self, request):
        info, _ = ContactInfo.objects.get_or_create(pk=1)
        return Response(ContactInfoSerializer(info).data)
