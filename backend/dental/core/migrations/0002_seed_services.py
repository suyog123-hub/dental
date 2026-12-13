from django.db import migrations

SERVICES = [
    'General Dentistry',
    'Cosmetic Dentistry',
    'Pediatric Dentistry',
    'Restorative Dentistry',
    'Preventive Dentistry',
    'Orthodontics',
]


def seed_services(apps, schema_editor):
    Service = apps.get_model('core', 'Service')
    for order, name in enumerate(SERVICES):
        Service.objects.get_or_create(name=name, defaults={'order': order})


def unseed_services(apps, schema_editor):
    Service = apps.get_model('core', 'Service')
    Service.objects.filter(name__in=SERVICES).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('core', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(seed_services, unseed_services),
    ]
