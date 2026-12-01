import logging

from django.core.cache import cache

logger = logging.getLogger(__name__)


def limit_reached(key, maximum):
    try:
        return cache.get(key, 0) >= maximum
    except Exception:
        logger.exception("Could not check an attempt limit")
        return False
