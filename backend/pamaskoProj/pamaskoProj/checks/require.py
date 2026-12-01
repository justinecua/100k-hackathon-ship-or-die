from .fail import fail


def require(value, message):
    if not value:
        fail(message)
    return value
