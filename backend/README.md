# Pamasko Map backend

Django + PostgreSQL API with raw SQL. It uses the same structure as goodFood, with one function per file. To set it up, see the main `README.md`.

## Files in an app

| File | What goes in it |
|---|---|
| `urls.py` | The endpoints. Their order sets the order in the files below. |
| `views.py` | Thin DRF views: pass the request to a function from `queries.py` and return its dict. Attempt limits are also checked here. |
| `queries.py` | Re-exports the functions that views and authentication use from `services/`. |
| `services/` | One endpoint function or helper per file. |
| `sql.py` | Every raw SQL query, as a named constant. |
| `validators.py` | Re-exports the input checks (`clean_*`) from `checks/`. |
| `checks/` | One input check per file. |
| `models.py`, `migrations/` | Database tables. App code doesn't use the Django ORM for queries. |
| `tests.py` | Tests for the app. |

`account/` also has `auth.py` (`PublicView` and `SignedInView`), `authentication.py` (login tokens) and `limits/` (attempt limits, also used by `pamasko/`). Both apps keep their error messages in `messages.py`.

Shared by every app:

- `pamaskoProj/db.py`: `fetch_one`, `fetch_all`, `fetch_value`, `fail_duplicate`, `@endpoint`
- `pamaskoProj/validators.py`: `Invalid`, `fail`, `require`, `clean_text`
- `pamaskoProj/parsers.py`: only accepts JSON objects

## Endpoints

All of these use `POST` and JSON, except the health check.

| Path | Body | Success response |
|---|---|---|
| `/api/register/` | `username`, `email_address`, `password` | `access`, `refresh`, `user` |
| `/api/login/` | `username` (username or email), `password` | `access`, `refresh`, `user` |
| `/api/logout/` | `refresh` | `message` |
| `/api/refresh-token/` | `refresh` | `access` |
| `/api/my-account/` | None; send `Authorization: Bearer <access>` | `user` |
| `/api/create-pamasko/` (login needed) | `recipient_name`, `sender_name`, `message`, `gift_type`, `place_id` | `pamasko` |
| `/api/sent-pamaskos/` (login needed) | None | `pamaskos`, newest first |
| `/api/delete-pamasko/` (login needed) | `code` | `message` |
| `/api/find-pamasko/` | `code` | `pamasko`, without its message |
| `/api/open-pamasko/` | `code` | `pamasko`, with its message |
| `GET /api/health/` | None | `ok` |

Validation and login errors return `{"error": "..."}` with status 200. `session_ended: true` means the user must log in again. `not_found: true` means the pamasko code is wrong or the pamasko was deleted. Missing or invalid access tokens return 401 and bodies that aren't JSON objects return 400; both put the message in `detail`.

## Pamasko rules

- Names can have up to 40 characters and messages up to 200. `gift_type` is `box`, `ampao` or `parol`. Places are stored in the frontend, so the backend only checks the format of `place_id`.
- Each pamasko has a random 22-character code. Anyone with the code can open it, so it's private only as long as the link is.
- Opening a pamasko saves the first time it was opened. This doesn't prove who opened it, and senders who open their own link also count.
- Only the sender can list or delete their pamasko. Each account can send 30 an hour and keep up to 100.

## The flow of every endpoint function

1. **Input.** Check every value with a `clean_*` function.
2. **Load.** Read what the rules need, using queries from `sql.py`.
3. **Rules.** Call `fail("message")` for every "no".
4. **Write.** Put more than one statement inside `transaction.atomic()`.
5. **After commit.** Send emails, clear caches and so on.
6. **Return.** Return the success dict last.

Skip any step that isn't needed. Every function a view calls has `@endpoint()`, which turns `fail()` into `{"error": ...}`. It logs any other error and returns a general message. Use `fn(data)` for public endpoints, and `fn(account_id, data)` or `fn(account_id)` for signed-in ones. The account ID always comes from the login token.

Pass values to SQL as `%s` parameters. Never put them into the SQL string. Don't add comments.

## Tests

With Docker running, in `backend/`:

```sh
docker compose up -d --wait
cd pamaskoProj
env/bin/python manage.py test account pamasko --noinput
```

## Before going live

- Use new secrets, set `DEBUG=False`, and set `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS` to the live addresses.
- Use HTTPS for both the site and the API, and a production server instead of `runserver`.
- Set `REDIS_URL` so all server processes share the attempt limits.
- Behind a proxy, set `CLIENT_IP_HEADER` to a header the proxy always replaces (for Cloudflare, `HTTP_CF_CONNECTING_IP`), and block direct access to the API. Otherwise, people could fake their IP address.
- Run `manage.py flushexpiredtokens` daily to remove expired tokens.
- Add a privacy notice, and a way to report harmful messages.
- Add email verification and password reset. Both need an email service.
