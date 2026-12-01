import logging

from django.core.cache import cache

logger = logging.getLogger(__name__)


def clear_attempts(key):
    try:
        cache.delete(key)
    except Exception:
        logger.exception("Could not clear an attempt limit")
