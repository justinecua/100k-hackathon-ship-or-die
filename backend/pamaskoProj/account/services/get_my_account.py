from pamaskoProj.db import endpoint
from pamaskoProj.validators import require

from .get_account_by_id import get_account_by_id


@endpoint()
def get_my_account(account_id):
    account = require(get_account_by_id(account_id), "Account not found")

    account.pop("password_fingerprint")
    return {"user": account}
