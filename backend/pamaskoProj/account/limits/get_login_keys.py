import hashlib

from .get_client_ip import get_client_ip


def get_login_keys(request):
    name = str(request.data.get("username") or "").strip().lower()
    name_hash = hashlib.sha256(name.encode(errors="replace")).hexdigest()
    return f"login-fail:name:{name_hash}", f"login-fail:ip:{get_client_ip(request)}"
