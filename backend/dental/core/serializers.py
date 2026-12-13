from datetime import date

from rest_framework import serializers

from .models import Appointment, ContactInfo, ContactMessage, Service


class AppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = [
            'id',
            'name',
            'email',
            'phone',
            'service',
            'date',
            'time',
            'message',
            'status',
            'created_at',
        ]
        read_only_fields = ['id', 'status', 'created_at']

    def validate_date(self, value):
        if value < date.today():
            raise serializers.ValidationError('Please choose a date in the future.')
        return value


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'phone', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ['id', 'name']


class ContactInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactInfo
        fields = ['opening_hours', 'address', 'phone', 'email']
