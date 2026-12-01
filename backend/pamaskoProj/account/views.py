from rest_framework.response import Response

from . import queries
from .auth import PublicView, SignedInView
from .limits.clear_attempts import clear_attempts
from .limits.count_attempt import count_attempt
from .limits.get_client_ip import get_client_ip
from .limits.get_login_keys import get_login_keys
from .limits.limit_reached import limit_reached
from .messages import LOGIN_FAILED, TOO_MANY_LOGINS, TOO_MANY_REGISTRATIONS

LOGIN_WINDOW_S = 15 * 60
LOGIN_MAX_PER_NAME = 10
LOGIN_MAX_PER_IP = 50
REGISTER_WINDOW_S = 60 * 60
REGISTER_MAX_PER_IP = 20


class RegisterAccount(PublicView):
    def post(self, request):
        key = f"register:ip:{get_client_ip(request)}"
        if limit_reached(key, REGISTER_MAX_PER_IP):
            return Response({"error": TOO_MANY_REGISTRATIONS})

        count_attempt(key, REGISTER_WINDOW_S)
        return Response(queries.register_account(request.data))


class LoginAccount(PublicView):
    def post(self, request):
        name_key, ip_key = get_login_keys(request)
        if limit_reached(name_key, LOGIN_MAX_PER_NAME) or limit_reached(ip_key, LOGIN_MAX_PER_IP):
            return Response({"error": TOO_MANY_LOGINS})

        data = queries.login(request.data)
        if data.get("error") == LOGIN_FAILED:
            count_attempt(name_key, LOGIN_WINDOW_S)
            count_attempt(ip_key, LOGIN_WINDOW_S)
        elif "error" not in data:
            clear_attempts(name_key)
        return Response(data)


class LogoutAccount(PublicView):
    def post(self, request):
        return Response(queries.logout(request.data))


class RefreshAccessToken(PublicView):
    def post(self, request):
        return Response(queries.refresh_access_token(request.data))


class MyAccount(SignedInView):
    def post(self, request):
        return Response(queries.get_my_account(request.user.account_id))
