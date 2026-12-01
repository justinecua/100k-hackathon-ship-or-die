from django.db import models
from django.db.models.functions import Lower


class Account(models.Model):
    account_id = models.AutoField(primary_key=True)
    username = models.CharField(max_length=30)
    email_address = models.EmailField(max_length=254)
    password = models.CharField(max_length=255)
    created_at = models.DateTimeField()

    class Meta:
        constraints = [
            models.UniqueConstraint(Lower("username"), name="account_username_unique"),
            models.UniqueConstraint(Lower("email_address"), name="account_email_unique"),
        ]

    def __str__(self):
        return self.username
