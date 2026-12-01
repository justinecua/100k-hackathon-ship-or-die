from django.http import JsonResponse

from . import sql
from .db import fetch_value


def health(request):
    try:
        fetch_value(sql.HEALTH_CHECK)
    except Exception:
        return JsonResponse({"ok": False}, status=503)
    return JsonResponse({"ok": True})
