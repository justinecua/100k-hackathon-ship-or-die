from pamaskoProj.db import endpoint, fetch_all

from .. import sql


@endpoint()
def get_sent_pamaskos(account_id):
    pamaskos = fetch_all(sql.SENT_PAMASKOS, [account_id])

    return {"pamaskos": pamaskos}
