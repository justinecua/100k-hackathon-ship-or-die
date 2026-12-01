import re

from pamaskoProj.validators import fail

PLACE_ID_PATTERN = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")


def clean_place_id(value):
    if not isinstance(value, str) or len(value) > 60 or not PLACE_ID_PATTERN.fullmatch(value):
        fail("Choose a hiding place")
    return value
