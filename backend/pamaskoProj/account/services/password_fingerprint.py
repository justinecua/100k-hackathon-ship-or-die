import hashlib


def password_fingerprint(password_hash):
    return hashlib.sha256(password_hash.encode()).hexdigest()[:16]
