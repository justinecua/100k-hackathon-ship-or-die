from pamaskoProj.db import fetch_one

from .. import sql
from .password_fingerprint import password_fingerprint


def get_account_by_id(account_id):
    account = fetch_one(sql.ACCOUNT_BY_ID, [account_id])
    if account:
        account["password_fingerprint"] = password_fingerprint(account.pop("password"))
    return account
