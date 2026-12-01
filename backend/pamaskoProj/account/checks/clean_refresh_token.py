from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken

from pamaskoProj.validators import fail, require

from ..messages import INVALID_TOKEN


def clean_refresh_token(value):
    require(value and isinstance(value, str), INVALID_TOKEN)
    try:
        return RefreshToken(value)
    except TokenError:
        fail(INVALID_TOKEN, session_ended=True)
