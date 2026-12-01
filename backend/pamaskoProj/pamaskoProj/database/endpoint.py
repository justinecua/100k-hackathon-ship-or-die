import functools
import logging

from pamaskoProj.validators import GENERIC_ERROR, Invalid

logger = logging.getLogger(__name__)


def endpoint(message=GENERIC_ERROR):
    def wrap(fn):
        @functools.wraps(fn)
        def inner(*args, **kwargs):
            try:
                return fn(*args, **kwargs)
            except Invalid as error:
                return {"error": str(error), **error.extra}
            except Exception:
                logger.exception("%s failed", fn.__name__)
                return {"error": message}

        return inner

    return wrap
