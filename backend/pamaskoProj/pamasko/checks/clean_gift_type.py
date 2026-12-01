from pamaskoProj.validators import fail

GIFT_TYPES = ("box", "ampao", "parol")


def clean_gift_type(value):
    if value not in GIFT_TYPES:
        fail("Choose a gift")
    return value
