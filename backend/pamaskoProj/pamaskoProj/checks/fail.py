from .invalid import Invalid


def fail(message, **extra):
    raise Invalid(message, **extra)
