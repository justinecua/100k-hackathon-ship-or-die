from pamaskoProj.validators import clean_text, require

from ..messages import LOGIN_REQUIRED


def clean_login_name(value):
    require(value, LOGIN_REQUIRED)
    return clean_text(value, "Username or email", 254)
