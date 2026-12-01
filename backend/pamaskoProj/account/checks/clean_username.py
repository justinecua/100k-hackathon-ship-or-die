import re

from pamaskoProj.validators import clean_text, fail

USERNAME_PATTERN = re.compile(r"[A-Za-z0-9_.]{3,30}")


def clean_username(value):
    username = clean_text(value, "Username", 30)
    if not USERNAME_PATTERN.fullmatch(username):
        fail("Username must be 3 to 30 letters, numbers, dots or underscores")
    return username
