import re

from pamaskoProj.validators import fail

from ..messages import NOT_FOUND

CODE_PATTERN = re.compile(r"[A-Za-z0-9_-]{22}")


def clean_code(value):
    if not isinstance(value, str) or not CODE_PATTERN.fullmatch(value):
        fail(NOT_FOUND, not_found=True)
    return value
