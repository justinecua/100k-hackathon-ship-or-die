from django.contrib.auth.hashers import make_password
from django.db import IntegrityError
from django.utils import timezone

from pamaskoProj.db import endpoint, fail_duplicate, fetch_one, fetch_value
from pamaskoProj.validators import fail

from .. import sql
from ..messages import EMAIL_TAKEN, USERNAME_TAKEN
from ..validators import clean_email, clean_new_password, clean_username
from .issue_tokens import issue_tokens


@endpoint()
def register_account(data):
    username = clean_username(data.get("username"))
    email = clean_email(data.get("email_address"))
    password = clean_new_password(data.get("password"))

    username_taken = fetch_value(sql.USERNAME_EXISTS, [username])
    email_taken = fetch_value(sql.EMAIL_EXISTS, [email])

    if username_taken:
        fail(USERNAME_TAKEN)
    if email_taken:
        fail(EMAIL_TAKEN)

    password_hash = make_password(password)
    try:
        user = fetch_one(sql.INSERT_ACCOUNT, [username, email, password_hash, timezone.now()])
    except IntegrityError as error:
        fail_duplicate(error, {
            "account_username_unique": USERNAME_TAKEN,
            "account_email_unique": EMAIL_TAKEN,
        })

    return {**issue_tokens(user["account_id"], password_hash), "user": user}
