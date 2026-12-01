COUNT_SENT = "SELECT COUNT(*) FROM pamasko_pamasko WHERE account_id = %s;"

INSERT_PAMASKO = """
    INSERT INTO pamasko_pamasko (
        code, account_id, recipient_name, sender_name,
        message, gift_type, place_id, created_at
    )
    VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
    RETURNING code, recipient_name, sender_name, message,
              gift_type, place_id, created_at, opened_at;
"""

SENT_PAMASKOS = """
    SELECT code, recipient_name, sender_name, message,
           gift_type, place_id, created_at, opened_at
    FROM pamasko_pamasko
    WHERE account_id = %s
    ORDER BY created_at DESC, pamasko_id DESC;
"""

DELETE_PAMASKO = """
    DELETE FROM pamasko_pamasko
    WHERE code = %s AND account_id = %s
    RETURNING code;
"""

FIND_PAMASKO = """
    SELECT code, recipient_name, sender_name, gift_type, place_id
    FROM pamasko_pamasko
    WHERE code = %s;
"""

OPEN_PAMASKO = """
    UPDATE pamasko_pamasko
    SET opened_at = COALESCE(opened_at, %s)
    WHERE code = %s
    RETURNING code, recipient_name, sender_name, message, gift_type, place_id;
"""
