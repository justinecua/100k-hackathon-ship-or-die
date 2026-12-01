from pamaskoProj.db import endpoint, fetch_value
from pamaskoProj.validators import fail

from .. import sql
from ..messages import NOT_FOUND
from ..validators import clean_code


@endpoint()
def delete_pamasko(account_id, data):
    code = clean_code(data.get("code"))

    deleted = fetch_value(sql.DELETE_PAMASKO, [code, account_id])
    if not deleted:
        fail(NOT_FOUND, not_found=True)

    return {"message": "Pamasko deleted"}
