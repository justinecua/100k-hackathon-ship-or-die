import logging

from django.core.cache import cache

logger = logging.getLogger(__name__)


def count_attempt(key, window):
    try:
        cache.add(key, 0, window)
        cache.incr(key)
    except Exception:
        logger.exception("Could not count an attempt")
