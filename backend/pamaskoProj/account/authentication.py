from rest_framework.authentication import BaseAuthentication, get_authorization_header
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import AccessToken

from .queries import get_account_by_id


class AuthedAccount:
    is_authenticated = True

    def __init__(self, account_id):
        self.account_id = account_id


class AccountJWTAuthentication(BaseAuthentication):
    keyword = "Bearer"

    def authenticate(self, request):
        header = get_authorization_header(request).split()
        if not header or header[0].lower() != self.keyword.lower().encode():
            return None
        if len(header) != 2:
            raise AuthenticationFailed("Malformed Authorization header")

        try:
            token = AccessToken(header[1].decode())
        except (TokenError, UnicodeDecodeError):
            raise AuthenticationFailed("Invalid or expired token")

        account = get_account_by_id(token.get("account_id"))
        if not account:
            raise AuthenticationFailed("Account no longer exists")
        if token.get("pwv") != account["password_fingerprint"]:
            raise AuthenticationFailed("Logged out after a password change")

        return AuthedAccount(account["account_id"]), token

    def authenticate_header(self, request):
        return self.keyword
