from rest_framework_simplejwt.tokens import RefreshToken

from .password_fingerprint import password_fingerprint


def issue_tokens(account_id, password_hash):
    refresh = RefreshToken()
    refresh["account_id"] = account_id
    refresh["pwv"] = password_fingerprint(password_hash)
    return {"access": str(refresh.access_token), "refresh": str(refresh)}
