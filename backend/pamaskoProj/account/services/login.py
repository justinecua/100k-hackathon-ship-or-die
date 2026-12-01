from django.contrib.auth.hashers import check_password

from pamaskoProj.db import endpoint
from pamaskoProj.validators import fail

from ..messages import LOGIN_FAILED
from ..validators import clean_login_name, clean_login_password
from .find_login_account import find_login_account
from .issue_tokens import issue_tokens


@endpoint()
def login(data):
    identifier = clean_login_name(data.get("username"))
    password = clean_login_password(data.get("password"))

    user = find_login_account(identifier)

    if not user or not check_password(password, user["password"]):
        fail(LOGIN_FAILED)

    password_hash = user.pop("password")
    return {**issue_tokens(user["account_id"], password_hash), "user": user}
