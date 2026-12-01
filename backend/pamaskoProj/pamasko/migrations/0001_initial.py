import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = [
        ('account', '0001_initial'),
    ]

    operations = [
        migrations.CreateModel(
            name='Pamasko',
            fields=[
                ('pamasko_id', models.BigAutoField(primary_key=True, serialize=False)),
                ('code', models.CharField(max_length=22, unique=True)),
                ('recipient_name', models.CharField(max_length=40)),
                ('sender_name', models.CharField(max_length=40)),
                ('message', models.CharField(max_length=200)),
                ('gift_type', models.CharField(max_length=20)),
                ('place_id', models.CharField(max_length=60)),
                ('created_at', models.DateTimeField()),
                ('opened_at', models.DateTimeField(null=True)),
                ('account', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, to='account.account')),
            ],
        ),
    ]
