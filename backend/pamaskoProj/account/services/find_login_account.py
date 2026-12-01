from pamaskoProj.db import fetch_one

from .. import sql


def find_login_account(identifier):
    query = sql.LOGIN_BY_EMAIL if "@" in identifier else sql.LOGIN_BY_USERNAME
    return fetch_one(query, [identifier])
