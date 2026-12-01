import secrets
from unittest.mock import patch

from django.contrib.auth.hashers import make_password
from django.core.cache import cache
from django.test import TransactionTestCase, override_settings
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import AccessToken

from account import messages, queries
from account.models import Account

TEST_PASSWORD = secrets.token_urlsafe(16)
WRONG_PASSWORD = secrets.token_urlsafe(16)
LOCMEM_CACHE = {"default": {"BACKEND": "django.core.cache.backends.locmem.LocMemCache"}}


@override_settings(CACHES=LOCMEM_CACHE, CLIENT_IP_HEADER="REMOTE_ADDR")
class AccountTests(TransactionTestCase):
    def setUp(self):
        cache.clear()
        self.client = APIClient()

    def post(self, path, body=None, **headers):
        return self.client.post(f"/api/{path}/", body or {}, format="json", **headers)

    def register(self, **changes):
        body = {"username": "Ana", "email_address": "Ana@Example.com", "password": TEST_PASSWORD}
        return self.post("register", {**body, **changes}).json()

    def my_account(self, access):
        return self.post("my-account", HTTP_AUTHORIZATION=f"Bearer {access}")

    def test_register_signs_in_and_hashes_the_password(self):
        result = self.register()
        account = Account.objects.get()
        self.assertEqual(result["user"], {
            "account_id": account.account_id,
            "username": "Ana",
            "email_address": "ana@example.com",
        })
        self.assertNotEqual(account.password, TEST_PASSWORD)
        self.assertEqual(self.my_account(result["access"]).json(), {"user": result["user"]})

    def test_register_rejects_bad_input(self):
        cases = [
            {"username": ""},
            {"username": "ab"},
            {"username": "ana@example.com"},
            {"username": ["ana"]},
            {"username": "ana\x00"},
            {"email_address": "not-an-email"},
            {"password": ""},
            {"password": TEST_PASSWORD[:7]},
            {"password": "".join(secrets.choice("0123456789") for _ in range(12))},
            {"password": TEST_PASSWORD * 10},
            {"password": 12345678},
        ]
        for changes in cases:
            with self.subTest(fields=list(changes)):
                result = self.register(**changes)
                self.assertIn("error", result)
                self.assertNotEqual(result["error"], "Something went wrong. Please try again.")
        self.assertFalse(Account.objects.exists())

    def test_duplicates_ignore_letter_case(self):
        self.register()
        result = self.register(username="ANA", email_address="other@example.com")
        self.assertEqual(result["error"], messages.USERNAME_TAKEN)
        result = self.register(username="other", email_address="ANA@example.com")
        self.assertEqual(result["error"], messages.EMAIL_TAKEN)

    def test_database_stops_simultaneous_duplicates(self):
        self.register()
        with patch("account.services.register_account.fetch_value", return_value=None):
            result = self.register(username="ANA", email_address="username@example.com")
            self.assertEqual(result["error"], messages.USERNAME_TAKEN)
            result = self.register(username="other")
            self.assertEqual(result["error"], messages.EMAIL_TAKEN)
        self.assertEqual(Account.objects.count(), 1)

    def test_login_with_username_or_email_in_any_case(self):
        user = self.register()["user"]
        for name in ["ana", "ANA", "ana@example.com", " ANA@EXAMPLE.COM "]:
            with self.subTest(name=name):
                result = self.post("login", {"username": name, "password": TEST_PASSWORD}).json()
                self.assertEqual(result["user"], user)
                self.assertNotIn("password", result["user"])

    def test_login_errors_do_not_reveal_accounts(self):
        self.register()
        for name in ["ana", "missing", "ana' OR 1=1 --"]:
            result = self.post("login", {"username": name, "password": WRONG_PASSWORD}).json()
            self.assertEqual(result, {"error": messages.LOGIN_FAILED})

    def test_login_is_limited_per_name(self):
        self.register()
        for _ in range(10):
            self.post("login", {"username": "ana", "password": WRONG_PASSWORD})
        result = self.post("login", {"username": "ana", "password": TEST_PASSWORD}).json()
        self.assertEqual(result["error"], messages.TOO_MANY_LOGINS)

    def test_registration_is_limited_and_ignores_fake_ip_headers(self):
        for number in range(20):
            self.post("register", {}, HTTP_X_FORWARDED_FOR=f"10.0.0.{number}")
        self.assertEqual(self.register()["error"], messages.TOO_MANY_REGISTRATIONS)

    def test_refresh_then_logout_ends_the_session(self):
        session = self.register()
        refreshed = self.post("refresh-token", {"refresh": session["refresh"]}).json()
        self.assertEqual(self.my_account(refreshed["access"]).status_code, 200)
        result = self.post("logout", {"refresh": session["refresh"]}).json()
        self.assertEqual(result, {"message": "Logged out successfully"})
        result = self.post("refresh-token", {"refresh": session["refresh"]}).json()
        self.assertTrue(result["session_ended"])

    def test_password_change_ends_old_sessions(self):
        session = self.register()
        Account.objects.update(password=make_password(WRONG_PASSWORD))
        self.assertEqual(self.my_account(session["access"]).status_code, 401)
        result = self.post("refresh-token", {"refresh": session["refresh"]}).json()
        self.assertTrue(result["session_ended"])

    def test_deleted_account_cannot_use_its_tokens(self):
        session = self.register()
        Account.objects.all().delete()
        self.assertEqual(self.my_account(session["access"]).status_code, 401)
        result = self.post("refresh-token", {"refresh": session["refresh"]}).json()
        self.assertTrue(result["session_ended"])

    def test_my_account_needs_a_valid_access_token(self):
        session = self.register()
        self.assertEqual(self.post("my-account").status_code, 401)
        for token in ["invalid", session["refresh"], str(AccessToken())]:
            self.assertEqual(self.my_account(token).status_code, 401)

    def test_account_always_comes_from_the_token(self):
        first = self.register()
        second = self.register(username="ben", email_address="ben@example.com")
        result = self.post(
            "my-account",
            {"account_id": second["user"]["account_id"]},
            HTTP_AUTHORIZATION=f"Bearer {first['access']}",
        ).json()
        self.assertEqual(result["user"], first["user"])

    def test_body_must_be_a_json_object(self):
        self.assertEqual(self.post("login", ["ana"]).status_code, 400)

    @patch("account.services.login.find_login_account", side_effect=RuntimeError("hidden detail"))
    def test_unexpected_errors_stay_private(self, _):
        with self.assertLogs("pamaskoProj.database.endpoint", level="ERROR"):
            result = queries.login({"username": "ana", "password": TEST_PASSWORD})
        self.assertEqual(result, {"error": "Something went wrong. Please try again."})

    def test_health_checks_the_database(self):
        self.assertEqual(self.client.get("/api/health/").json(), {"ok": True})
