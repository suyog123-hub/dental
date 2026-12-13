from django.urls import path

from . import views

urlpatterns = [
    path('services/', views.ServiceListView.as_view(), name='service-list'),
    path('appointments/', views.AppointmentCreateView.as_view(), name='appointment-create'),
    path('contact/', views.ContactMessageCreateView.as_view(), name='contact-create'),
    path('contact-info/', views.ContactInfoView.as_view(), name='contact-info'),
]
