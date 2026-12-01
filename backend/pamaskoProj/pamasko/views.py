from rest_framework.response import Response

from account.auth import PublicView, SignedInView
from account.limits.count_attempt import count_attempt
from account.limits.limit_reached import limit_reached

from . import queries
from .messages import TOO_MANY_SENT

SEND_WINDOW_S = 60 * 60
SEND_MAX_PER_ACCOUNT = 30


class CreatePamasko(SignedInView):
    def post(self, request):
        account_id = request.user.account_id
        key = f"create-pamasko:account:{account_id}"
        if limit_reached(key, SEND_MAX_PER_ACCOUNT):
            return Response({"error": TOO_MANY_SENT})

        data = queries.create_pamasko(account_id, request.data)
        if "error" not in data:
            count_attempt(key, SEND_WINDOW_S)
        return Response(data)


class SentPamaskos(SignedInView):
    def post(self, request):
        return Response(queries.get_sent_pamaskos(request.user.account_id))


class DeletePamasko(SignedInView):
    def post(self, request):
        return Response(queries.delete_pamasko(request.user.account_id, request.data))


class FindPamasko(PublicView):
    def post(self, request):
        return Response(queries.find_pamasko(request.data))


class OpenPamasko(PublicView):
    def post(self, request):
        return Response(queries.open_pamasko(request.data))
