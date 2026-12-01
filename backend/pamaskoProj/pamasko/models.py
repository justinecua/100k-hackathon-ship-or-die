from django.db import models

from account.models import Account


class Pamasko(models.Model):
    pamasko_id = models.BigAutoField(primary_key=True)
    code = models.CharField(max_length=22, unique=True)
    account = models.ForeignKey(Account, on_delete=models.CASCADE)
    recipient_name = models.CharField(max_length=40)
    sender_name = models.CharField(max_length=40)
    message = models.CharField(max_length=200)
    gift_type = models.CharField(max_length=20)
    place_id = models.CharField(max_length=60)
    created_at = models.DateTimeField()
    opened_at = models.DateTimeField(null=True)

    def __str__(self):
        return f"Pamasko {self.pamasko_id}"
