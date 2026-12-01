import secrets

from django.utils import timezone

from pamaskoProj.db import endpoint, fetch_one, fetch_value
from pamaskoProj.validators import clean_text, fail

from .. import sql
from ..messages import TOO_MANY_PAMASKOS
from ..validators import clean_gift_type, clean_place_id

MAX_PAMASKOS = 100


@endpoint()
def create_pamasko(account_id, data):
    recipient_name = clean_text(data.get("recipient_name"), "Recipient's name", 40)
    sender_name = clean_text(data.get("sender_name"), "Your name", 40)
    message = clean_text(data.get("message"), "Message", 200)
    gift_type = clean_gift_type(data.get("gift_type"))
    place_id = clean_place_id(data.get("place_id"))

    sent = fetch_value(sql.COUNT_SENT, [account_id])

    if sent >= MAX_PAMASKOS:
        fail(TOO_MANY_PAMASKOS)

    pamasko = fetch_one(sql.INSERT_PAMASKO, [
        secrets.token_urlsafe(16),
        account_id,
        recipient_name,
        sender_name,
        message,
        gift_type,
        place_id,
        timezone.now(),
    ])

    return {"pamasko": pamasko}
