import secrets

from django.contrib.auth.hashers import make_password
from django.core.cache import cache
from django.test import TransactionTestCase, override_settings
from django.utils import timezone
from rest_framework.test import APIClient

from account.models import Account
from account.services.issue_tokens import issue_tokens
from pamasko import messages
from pamasko.models import Pamasko

LOCMEM_CACHE = {"default": {"BACKEND": "django.core.cache.backends.locmem.LocMemCache"}}
PAMASKO = {
    "recipient_name": "Niña",
    "sender_name": "Tita Baby",
    "message": "Maligayang Pasko! 🎄\nIngat palagi.",
    "gift_type": "parol",
    "place_id": "belen-church",
}


@override_settings(CACHES=LOCMEM_CACHE)
class PamaskoTests(TransactionTestCase):
    def setUp(self):
        cache.clear()
        self.client = APIClient()
        self.ana = self.make_account("ana")
        self.ben = self.make_account("ben")

    def make_account(self, username):
        password_hash = make_password(secrets.token_urlsafe(16))
        account = Account.objects.create(
            username=username,
            email_address=f"{username}@example.com",
            password=password_hash,
            created_at=timezone.now(),
        )
        account.access = issue_tokens(account.account_id, password_hash)["access"]
        return account

    def post(self, path, body=None, account=None):
        headers = {"HTTP_AUTHORIZATION": f"Bearer {account.access}"} if account else {}
        return self.client.post(f"/api/{path}/", body or {}, format="json", **headers)

    def create(self, account=None, **changes):
        return self.post("create-pamasko", {**PAMASKO, **changes}, account or self.ana).json()

    def test_create_find_and_open(self):
        created = self.create()["pamasko"]
        self.assertEqual({key: created[key] for key in PAMASKO}, PAMASKO)
        self.assertEqual(len(created["code"]), 22)
        self.assertIsNone(created["opened_at"])

        found = self.post("find-pamasko", {"code": created["code"]}).json()["pamasko"]
        self.assertEqual(
            set(found), {"code", "recipient_name", "sender_name", "gift_type", "place_id"}
        )
        self.assertIsNone(Pamasko.objects.get().opened_at)

        opened = self.post("open-pamasko", {"code": created["code"]}).json()["pamasko"]
        self.assertEqual(opened["message"], PAMASKO["message"])
        self.assertNotIn("account_id", opened)

    def test_reopening_keeps_the_first_opened_time(self):
        code = self.create()["pamasko"]["code"]
        self.post("open-pamasko", {"code": code})
        first = Pamasko.objects.get().opened_at
        self.post("open-pamasko", {"code": code})
        self.assertIsNotNone(first)
        self.assertEqual(Pamasko.objects.get().opened_at, first)

    def test_create_rejects_bad_input(self):
        cases = [
            {"recipient_name": " "},
            {"recipient_name": "a" * 41},
            {"sender_name": ""},
            {"sender_name": ["Ana"]},
            {"message": ""},
            {"message": "a" * 201},
            {"message": "a\x00b"},
            {"gift_type": "money"},
            {"gift_type": ["box"]},
            {"place_id": "Not a place"},
            {"place_id": "a" * 61},
            {"place_id": None},
        ]
        for changes in cases:
            with self.subTest(fields=list(changes)):
                result = self.create(**changes)
                self.assertIn("error", result)
                self.assertNotEqual(result["error"], "Something went wrong. Please try again.")
        self.assertFalse(Pamasko.objects.exists())

    def test_sender_comes_from_the_token(self):
        self.create(account_id=self.ben.account_id)
        self.assertEqual(Pamasko.objects.get().account_id, self.ana.account_id)

    def test_sent_list_is_private_and_newest_first(self):
        first = self.create()["pamasko"]["code"]
        second = self.create(message="Second")["pamasko"]["code"]
        self.create(account=self.ben)
        self.post("open-pamasko", {"code": first})
        sent = self.post("sent-pamaskos", account=self.ana).json()["pamaskos"]
        self.assertEqual([item["code"] for item in sent], [second, first])
        self.assertIsNone(sent[0]["opened_at"])
        self.assertIsNotNone(sent[1]["opened_at"])

    def test_only_the_sender_can_delete(self):
        code = self.create()["pamasko"]["code"]
        result = self.post("delete-pamasko", {"code": code}, self.ben).json()
        self.assertTrue(result["not_found"])
        self.assertTrue(Pamasko.objects.exists())
        result = self.post("delete-pamasko", {"code": code}, self.ana).json()
        self.assertEqual(result, {"message": "Pamasko deleted"})
        for path in ["find-pamasko", "open-pamasko"]:
            self.assertTrue(self.post(path, {"code": code}).json()["not_found"])

    def test_bad_codes_are_not_found(self):
        for code in [None, "", "short", "!" * 22, ["a"], "a" * 22, "' OR 1=1 --"]:
            for path in ["find-pamasko", "open-pamasko"]:
                with self.subTest(path=path, code=code):
                    self.assertEqual(
                        self.post(path, {"code": code}).json(),
                        {"error": messages.NOT_FOUND, "not_found": True},
                    )

    def test_sender_endpoints_need_login(self):
        for path in ["create-pamasko", "sent-pamaskos", "delete-pamasko"]:
            self.assertEqual(self.post(path, PAMASKO).status_code, 401)

    def test_sending_is_limited_per_account(self):
        for _ in range(30):
            self.assertIn("pamasko", self.create())
        self.assertEqual(self.create()["error"], messages.TOO_MANY_SENT)
        self.assertIn("pamasko", self.create(account=self.ben))

    def test_an_account_can_keep_100_pamaskos(self):
        Pamasko.objects.bulk_create(
            Pamasko(
                **PAMASKO,
                account=self.ana,
                code=secrets.token_urlsafe(16),
                created_at=timezone.now(),
            )
            for _ in range(100)
        )
        self.assertEqual(self.create()["error"], messages.TOO_MANY_PAMASKOS)
