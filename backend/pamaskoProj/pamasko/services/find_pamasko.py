from pamaskoProj.db import endpoint, fetch_one
from pamaskoProj.validators import fail

from .. import sql
from ..messages import NOT_FOUND
from ..validators import clean_code


@endpoint()
def find_pamasko(data):
    code = clean_code(data.get("code"))

    pamasko = fetch_one(sql.FIND_PAMASKO, [code])

    if not pamasko:
        fail(NOT_FOUND, not_found=True)

    return {"pamasko": pamasko}
