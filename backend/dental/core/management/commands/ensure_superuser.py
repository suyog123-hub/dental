import os

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    """Create or update the admin superuser from environment variables.

    Used on Render (see render.yaml) so the Django admin is reachable after
    a deploy without opening a shell. Safe to run on every start:
    - does nothing when ADMIN_USERNAME / ADMIN_PASSWORD are not set
    - updates the existing user instead of failing
    """

    help = 'Create or update a superuser from ADMIN_USERNAME / ADMIN_EMAIL / ADMIN_PASSWORD.'

    def handle(self, *args, **options):
        username = os.environ.get('ADMIN_USERNAME', '').strip()
        password = os.environ.get('ADMIN_PASSWORD', '')
        email = os.environ.get('ADMIN_EMAIL', '').strip()

        if not username or not password:
            self.stdout.write('ADMIN_USERNAME/ADMIN_PASSWORD not set - skipping superuser setup.')
            return

        User = get_user_model()
        user, created = User.objects.get_or_create(
            username=username,
            defaults={'email': email},
        )
        user.email = email or user.email
        user.is_staff = True
        user.is_superuser = True
        user.set_password(password)
        user.save()

        action = 'Created' if created else 'Updated'
        self.stdout.write(f'{action} superuser {username!r}.')
