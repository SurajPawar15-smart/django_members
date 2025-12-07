from django.db import models

# Create your models here.
class Member(models.Model):
    name = models.CharField(max_length=100)
    surname = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)  # better limit
    email = models.EmailField(unique=True)   # optional but recommended
    address = models.CharField(max_length=200)
    photo = models.ImageField(upload_to='members_profile/', blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)  # when added
    updated_at = models.DateTimeField(auto_now=True)      # when updated

    def __str__(self):
        return f"{self.name} {self.surname}"
