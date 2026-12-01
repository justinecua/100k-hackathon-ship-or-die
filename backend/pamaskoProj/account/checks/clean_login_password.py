from pamaskoProj.validators import fail, require

from ..messages import LOGIN_FAILED, LOGIN_REQUIRED

MAX_PASSWORD_LENGTH = 128


def clean_login_password(value):
    require(value and isinstance(value, str), LOGIN_REQUIRED)
    if len(value) > MAX_PASSWORD_LENGTH:
        fail(LOGIN_FAILED)
    return value
