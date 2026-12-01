from .checks.clean_text import clean_text
from .checks.fail import fail
from .checks.invalid import Invalid
from .checks.require import require

GENERIC_ERROR = "Something went wrong. Please try again."

__all__ = ["GENERIC_ERROR", "Invalid", "clean_text", "fail", "require"]
