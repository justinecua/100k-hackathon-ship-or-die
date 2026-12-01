from pamaskoProj.db import endpoint

from ..validators import clean_refresh_token


@endpoint()
def logout(data):
    token = clean_refresh_token(data.get("refresh"))

    token.blacklist()

    return {"message": "Logged out successfully"}
