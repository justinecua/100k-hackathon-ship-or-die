USERNAME_EXISTS = "SELECT 1 FROM account_account WHERE LOWER(username) = LOWER(%s);"
EMAIL_EXISTS = "SELECT 1 FROM account_account WHERE LOWER(email_address) = LOWER(%s);"

INSERT_ACCOUNT = """
    INSERT INTO account_account (username, email_address, password, created_at)
    VALUES (%s, %s, %s, %s)
    RETURNING account_id, username, email_address;
"""

LOGIN_BY_USERNAME = """
    SELECT account_id, username, email_address, password
    FROM account_account
    WHERE LOWER(username) = LOWER(%s);
"""

LOGIN_BY_EMAIL = """
    SELECT account_id, username, email_address, password
    FROM account_account
    WHERE LOWER(email_address) = LOWER(%s);
"""

ACCOUNT_BY_ID = """
    SELECT account_id, username, email_address, password
    FROM account_account
    WHERE account_id = %s;
"""
