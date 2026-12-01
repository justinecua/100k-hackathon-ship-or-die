from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError

from pamaskoProj.validators import fail, require

MAX_PASSWORD_LENGTH = 128


def clean_new_password(value):
    require(value and isinstance(value, str), "Enter a password")
    if len(value) > MAX_PASSWORD_LENGTH:
        fail(f"Password must be {MAX_PASSWORD_LENGTH} characters or fewer")
    try:
        validate_password(value)
    except ValidationError as error:
        fail(error.messages[0])
    return value
