from django.core.exceptions import ValidationError
from django.core.validators import validate_email

from pamaskoProj.validators import clean_text, fail


def clean_email(value):
    email = clean_text(value, "Email", 254).lower()
    try:
        validate_email(email)
    except ValidationError:
        fail("Enter a valid email address")
    return email
