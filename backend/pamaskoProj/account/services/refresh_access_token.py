from pamaskoProj.db import endpoint
from pamaskoProj.validators import fail

from ..messages import INVALID_TOKEN
from ..validators import clean_refresh_token
from .get_account_by_id import get_account_by_id


@endpoint()
def refresh_access_token(data):
    token = clean_refresh_token(data.get("refresh"))

    account = get_account_by_id(token.get("account_id"))

    if not account or token.get("pwv") != account["password_fingerprint"]:
        fail(INVALID_TOKEN, session_ended=True)

    return {"access": str(token.access_token)}
