from .fail import fail
from .require import require


def clean_text(value, label, max_length):
    text = value.strip() if isinstance(value, str) else ""
    require(text, f"{label} is required")
    if len(text) > max_length:
        fail(f"{label} must be {max_length} characters or fewer")
    if "\x00" in text:
        fail(f"{label} is invalid")
    return text
